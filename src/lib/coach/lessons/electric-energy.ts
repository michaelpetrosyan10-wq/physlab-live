/** Energy in electric fields: counting pairs, filling balls and capacitors, forces from energy, crystals and nuclei, and where the energy is. */
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, num, PEOPLE, raised, round } from "../write";

/** 1 / (4π ε₀) and ε₀ as the lesson writes them, and the energy of two charges e, 10⁻¹⁵ m apart, in MeV. */
const K = 9e9, E0 = 8.85e-12, EE = 1.44;

const mistakes: Mistake[] = [
  {
    id: "pairs-not-charges", habit: "part", name: "Counted charges instead of pairs",
    thinking: "Each charge seems to bring its own share of the energy, so you counted the charges. For most things that is how it works: four apples weigh four times as much as one.",
    why: [
      "Put one charge alone into empty space. It has nobody to push or to pull, so bringing it there costs nothing. When a second one comes, there is one pair, and only now there is energy.",
      "A third one feels both others, so it brings two new pairs. A fourth brings three. One charge makes 0 pairs, two make 1, three make 3, four make 6. The energy grows faster than the number of charges.",
    ],
    fix: "List the pairs: 1 with 2, 1 with 3, 2 with 3, and so on. Give each one its energy, and add.",
    always: "The energy sits between two charges. Count the pairs, not the charges.",
  },
  {
    id: "the-half", habit: "adding", name: "Lost track of the half",
    thinking: "You know that a half turns up in electric energies, because each pair has two ends, or because a capacitor fills from empty. It is easy to lose it on the way, or to take it once too often.",
    why: [
      "Hold two charges a little apart. Let the left one stay and bring in the right one. That costs, say, 2 joules. Or let the right one stay and bring in the left one. Again 2 joules. But you do only one of the two. There are 2 joules in all, not 4.",
      "Charge times voltage asks every charge in turn, so it hears of each pair twice. That is when you halve. If you went through the list of pairs, nothing was counted twice, and there is nothing to halve.",
    ],
    fix: "Say how you counted. Around all the charges: take half. Through the list of pairs: take it whole.",
    always: "Around the charges, take half. Through the pairs, take it whole.",
  },
  {
    id: "force-for-energy", habit: "names", name: "Took the force for the energy",
    thinking: "You let it go with the square of the distance. That is Coulomb's law, the first thing everyone learns about charges, and the two formulas look almost the same.",
    why: [
      "The force is the push at one place. The energy is the work of the whole way in, from far off to that place. A joule is a newton times a meter, so the energy has one meter less below the line than the force.",
      "Take two charges that push with 1 newton at a distance of 1 meter. At 2 meters they push with only a quarter of it, but half of the energy is still there. The push is weak out there, and the way that is left is long.",
    ],
    fix: "For energy and voltage divide by r once. For force and field divide by r twice.",
    always: "Force goes with 1 over r squared, energy with 1 over r.",
  },
  {
    id: "sign-of-pair", habit: "direction", name: "Lost a sign, or put in one too many",
    thinking: "The size was not the trouble. A minus sign got lost on the way, or one was put where none belongs. Plus charges and minus charges give the same numbers, so the sign is easy to overlook.",
    why: [
      "Take two magnets that snap together. You must work to pull them apart, so together they have less energy than far apart. Far apart counts as zero, so together is less than zero. A plus and a minus charge are the same.",
      "Two charges alike are the other way around. You had to push them together, and they fly apart when you let go. That is more than zero. The field has no such choice: its energy goes with E², and a square is never negative.",
    ],
    fix: "Write the sign of each pair before any number: alike is plus, opposite is minus. The energy of a field is always plus.",
    always: "Alike plus, opposite minus. Write the sign before the number.",
  },
  {
    id: "full-voltage", habit: "change", name: "Charged it all at full voltage",
    thinking: "Voltage is energy for each coulomb, so charge times voltage must be the energy. That is right when the voltage is there from the start, as with a battery.",
    why: [
      "A capacitor or a ball starts empty. The first bit of charge comes in at zero volts and costs nothing. Only the last bit has to climb the full voltage. So on average it is less.",
      "It is like stacking bricks. The first one lies on the ground and needs no lifting. The last one goes to the top. A tower of ten bricks costs about half of what it would cost to lift all ten to the top.",
    ],
    fix: "Ask whether the voltage is there from the start or grows with the charge. Between two plates it grows evenly, so take half. For an even ball it is three fifths.",
    always: "Filled from empty means less than charge times final voltage.",
  },
  {
    id: "own-field", habit: "viewpoint", name: "Let a thing push on itself",
    thinking: "You took all the field or all the charge that is there. That is the right rule for a small extra charge that comes in from outside. But here a part of it belongs to the very thing you are looking at.",
    why: [
      "Sit in a basket and pull up on its handles. However strong you are, you stay on the ground. Nothing can lift itself, and no charge can push itself.",
      "Between two plates the field is E, and each plate makes half of it. Take one plate away, and the other still has its own half of the field around it. Nothing pulls it anywhere. It is pulled only by the half that the other plate makes.",
    ],
    fix: "Before you multiply, ask who makes the field. Only the part made by the others can push.",
    always: "Ask who makes the field. Only the others can push.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Mixed up how fast it grows",
    thinking: "You know that one thing changes with the other. The hard part is how fast. Twice as much for twice as much is true of prices and weights, so it comes to mind first. And whether something counts once, twice or three times, or stands below the line, is easy to mix up.",
    why: [
      "Charge a capacitor to 1 volt, then to 2 volts. The second time there is twice the charge in it, and it had to climb twice the voltage. Twice the amount at twice the price is four times the cost.",
      "Sizes are tricky too. Cut the volume of a ball in half, and its radius is not half but 0.79 of what it was, for 0.79 × 0.79 × 0.79 is about a half. A ball of half the radius has only an eighth of the volume.",
    ],
    fix: "Find the power before you scale. Voltage, charge and field come in squared. The distance between two charges comes in once, below the line.",
    always: "Double one thing and count how often it stands in the formula.",
  },
  {
    id: "wrong-fixed", habit: "limits", name: "Held the wrong thing fixed",
    thinking: "When something moves, splits or gets connected, some quantities stay as they are and others change along with it. You kept one fixed that really changes, or changed one that really stays.",
    why: [
      "Pull apart the plates of a capacitor that hangs on nothing. No charge can get on or off, so Q stays, and the voltage has to grow. With ½ Q² / C you see it at once: C falls, so the energy rises. With ½ C V² it seems to fall, but only if you forget that V has changed.",
      "With a battery on the plates it is the other way around. The battery holds V, and the charge comes and goes.",
    ],
    fix: "Ask first what cannot change here. Nothing connected: Q stays. A battery: V stays. Then take the formula with the letter that stays.",
    always: "Nothing connected: Q stays. Battery connected: V stays.",
  },
  {
    id: "battery-left-out", habit: "part", name: "Lost track of the battery's part",
    thinking: "Three share in this bargain: the capacitor, the battery, and whatever moves the plates. One of them was left out, or one got the share of another. The battery is the easiest to lose, for it stands quietly beside the capacitor and only holds the voltage, or so it seems.",
    why: [
      "A battery does work whenever charge leaves it, and gets energy back when charge is pushed into it, as when you charge a phone. So it is a partner in the bargain, like the plates and your hand.",
      "At a fixed voltage it even has the largest part. When the capacitance grows, the battery gives V² dC. Half of that stays in the capacitor, and the other half does the work of drawing the plates together. Look at the capacitor alone, and you see just one half.",
    ],
    fix: "Make three columns: the capacitor, the battery, and the work of the hand or the force. What one of them loses, the others must gain.",
    always: "If energy seems to vanish, look for the partner you left out.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Answered a step on the way",
    thinking: "What you found is true, and it belongs to this problem. But it is not quite what was asked. After some work it is easy to take it for the answer.",
    why: [
      "Say you found that a capacitor holds 6 joules at the end. If the question is how much work you did, and it held 2 joules at the start, only 4 of the 6 came from you.",
      "The unit helps. A million volts per meter is a field, 0.5 MeV may be the cost of one pair, and 40 joules may belong to one cubic meter. Each of them is a good number. None of them is the whole energy.",
    ],
    fix: "Say in words what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "prefix-slip", habit: "units", name: "Lost a power of ten",
    thinking: "Micro, milli, centi and mega look harmless, and the numbers in front of them are small and friendly. One of these powers of ten got lost, or stayed outside when the number was squared.",
    why: [
      "A microfarad is a millionth of a farad. Leave that out, and a camera flash of 100 µF at 300 volts would hold 4.5 million joules, as much as a glass of gasoline. It holds 4.5 joules.",
      "Squares are the other trap. The square of 3 × 10⁶ is 9 × 10¹², not 9 × 10⁶, for 3 million times 3 million is 9 million million. The power of ten is squared as well.",
    ],
    fix: "Write every number in plain units before you begin: µ is 10⁻⁶, n is 10⁻⁹, m is 10⁻³, c is 10⁻². Square the power of ten too.",
    always: "Micro is 10⁻⁶, milli 10⁻³, centi 10⁻². Write it out first.",
  },
  {
    id: "nearest-only", habit: "part", name: "Looked only at the nearest",
    thinking: "The ones close by stand out in the picture, and there the push or pull is strongest. It seems fair to leave out what is farther away.",
    why: [
      "In salt an ion has 6 neighbors that attract. Count only them, and you get 6 units of energy. But just behind them, 1.41 times as far away, sit 12 ions that repel. When all are counted, 1.75 units are left.",
      "The electric push has no end. It fades slowly, and the farther out you go, the more charges there are. Only the strong force in a nucleus stops at the next neighbor. That is why a big nucleus is in trouble: a proton is held by a few and pushed by all.",
    ],
    fix: "For electric forces count everybody, near and far, each with its own distance.",
    always: "The electric force reaches everyone. Count the far ones too.",
  },
  {
    id: "energies-add", habit: "adding", name: "Added the energies instead of the fields",
    thinking: "Energy is a plain number, and energies add up. So each charge seems to bring its own amount of field energy, and two of them together seem to have the sum of the two.",
    why: [
      "Put two plates with opposite charges side by side. Outside, the two fields cancel exactly. There is no field any more, and so there is no energy, though each plate alone would have filled that space with it.",
      "Take numbers. A field of 3 and a field of 4 have the squares 9 and 16, together 25. If they point the same way, the field is 7 and the square is 49. If they point against each other, it is 1. Only at a right angle it is 25.",
    ],
    fix: "Add the fields first, as arrows. Then square. The part 2 E₁ · E₂ is the energy the two have with each other.",
    always: "First add the fields as arrows, then square.",
  },
  {
    id: "empty-is-empty", habit: "everyday", name: "Empty space holds nothing",
    thinking: "Where there is no matter, there seems to be nothing that could hold energy. Everything we know that stores it, a battery, a spring, a tank of fuel, is a thing you can touch.",
    why: [
      "Sunlight travels eight minutes through empty space. When it leaves, the Sun has less energy. When it arrives, your skin gets warm. In between, the energy was neither in the Sun nor in you. It was on the way, in the fields of the light.",
      "Pull two charged plates apart in a vacuum. You work, and the only new thing is more empty space with a field in it. That is where your work went.",
    ],
    fix: "Treat the field as a thing of its own. Wherever it is, it holds ½ ε₀ E² in each cubic meter.",
    always: "Where there is a field there is energy, with matter or without.",
  },
  {
    id: "far-is-most", habit: "picture", name: "Thought the far parts count most",
    thinking: "Space goes on without end, and the field never stops altogether. So the outside seems to hold most of the energy, or even to be the reason for an infinity.",
    why: [
      "Sort the energy around a charged ball of 1 cm. Between 1 and 2 cm lies one half. Between 2 and 10 cm lie four tenths. Everything beyond that, out to the stars, has the last tenth.",
      "The shells do get larger, as r². But the energy in each cubic meter fades as 1 over r⁴, and that wins. Go inward instead, toward a point, and it turns around: every halving of the radius doubles the energy.",
    ],
    fix: "Use the rule for what lies outside r: it goes as 1 over r. Far out there is little, close in there is much.",
    always: "The field energy sits close to the charge. The rest of space holds little.",
  },
  {
    id: "wrong-force", habit: "everyday", name: "Gave the job to the wrong force",
    thinking: "Something has to hold the nucleus together, and you know gravity and the electric pull from daily life. The strong force never shows itself there, so it does not come to mind.",
    why: [
      "Gravity between two protons is weaker than their electric push by a factor with 36 zeros. Both grow in the same way when the protons come closer, so gravity never catches up.",
      "The electrons are in a cloud tens of thousands of times wider than the nucleus. A cloud that pulls equally from all sides pulls nowhere. In the Sun the electrons are torn off, and the nuclei stay together just as well.",
    ],
    fix: "Ask of each force how strong it is and how far it reaches. At 10⁻¹⁵ m only the strong force can beat the electric push.",
    always: "Ask how strong a force is and how far it reaches.",
  },
];

/** The work that brings one charge up to another from far away, added up in strips that get wider with the distance. In coulombs, meters and joules. */
const bringIn = (q1: number, q2: number, r: number) => area((s) => (K * q1 * q2) / (r * Math.exp(s)), 0, 20, 400);
/** Half of charge times voltage, from charge to charge. Charges in nC, distances in cm, energy in µJ. */
const byVoltages = (charges: readonly number[], apart: (i: number, j: number) => number) =>
  charges.reduce((sum, q, i) => sum + charges.reduce((s, other, j) => (i === j ? s : s + 0.5 * bringIn(q * 1e-9, other * 1e-9, apart(i, j) / 100)), 0), 0) * 1e6;
/** What it costs to build a ball of charge like a snowball, layer by layer, in units of the energy of two charges 1 at the distance 1. */
const snowball = (charge: number, radius: number) => area((x) => ((charge * x ** 3) / radius ** 3) * ((3 * charge * x * x) / radius ** 3) / x, 0, radius);
/** What it costs to carry a charge across bit by bit, while the voltage grows. */
const fill = (farad: number, volt: number) => area((q) => q / farad, 0, farad * volt);
/** The energy of one ion with a crystal like salt, by the lesson's neutral cubes, counted in gaps out to n. */
const cubes: Record<number, number> = {};
function cube(n: number): number {
  if (cubes[n]) return cubes[n];
  let sum = 0;
  for (let x = -n; x <= n; x++) for (let y = -n; y <= n; y++) for (let z = -n; z <= n; z++) if (x || y || z) {
    const share = [x, y, z].reduce((s, c) => (Math.abs(c) === n ? s / 2 : s), 1);
    sum += ((x + y + z) % 2 ? share : -share) / Math.hypot(x, y, z);
  }
  return (cubes[n] = sum);
}

/** Numbers from the middle of a calculation keep one digit more, so that the sums come out as they are written. */
const fine = (n: number) => num(n, 4);
/** A number that follows a sign or a times: a minus gets brackets. */
const bracket = (n: number, digits = 3) => (n < 0 ? `(${num(n, digits)})` : num(n, digits));
/** "twice" and "3 times", "half as large" and "3 times smaller". */
const times = (k: number) => (k === 2 ? "twice" : `${num(k)} times`);
const smaller = (k: number) => (k === 2 ? "half as large" : `${num(k)} times smaller`);
const signed = (n: number) => (n > 0 ? `+${num(n)}` : num(n));
/** A sum as people write it: 60 − 45 + 36. */
const chain = (parts: readonly number[]) => parts.map((p, i) => (i ? `${p < 0 ? "−" : "+"} ${num(Math.abs(p))}` : num(p))).join(" ");
const PART: Record<number, string> = { 2: "half", 3: "a third of", 4: "a quarter of" };

/** Rock salt crystals: the distance of neighbors in 10⁻¹⁰ m, and the charge of each ion in units of e. */
const SALTS = [
  ["lithium fluoride", 2.01, 1], ["lithium chloride", 2.57, 1], ["lithium bromide", 2.75, 1], ["sodium fluoride", 2.31, 1], ["sodium bromide", 2.98, 1], ["sodium iodide", 3.23, 1],
  ["potassium fluoride", 2.67, 1], ["potassium bromide", 3.3, 1], ["potassium iodide", 3.53, 1], ["rubidium fluoride", 2.82, 1], ["rubidium chloride", 3.29, 1], ["rubidium iodide", 3.67, 1],
  ["silver chloride", 2.77, 1], ["silver bromide", 2.89, 1], ["magnesium oxide", 2.1, 2], ["calcium oxide", 2.4, 2], ["strontium oxide", 2.58, 2], ["barium oxide", 2.77, 2], ["nickel oxide", 2.09, 2], ["calcium sulfide", 2.85, 2],
] as const;

/** Twin nuclei: the lighter one with Z protons, its twin with one more, how many particles each has, and the electric difference that is measured, in MeV. */
const TWINS = [
  ["lithium-7", "beryllium-7", 3, 7, 1.6], ["carbon-13", "nitrogen-13", 6, 13, 3], ["nitrogen-15", "oxygen-15", 7, 15, 3.5], ["oxygen-17", "fluorine-17", 8, 17, 3.5],
  ["sodium-23", "magnesium-23", 11, 23, 4.8], ["aluminum-27", "silicon-27", 13, 27, 5.6], ["phosphorus-31", "sulfur-31", 15, 31, 6.2], ["calcium-41", "scandium-41", 20, 41, 7.3],
] as const;

const ideas: Idea[] = [
  {
    id: "pairs", name: "The energy sits in the pairs",
    spot: "Several charges sit at given places, and you are asked for the energy of all of them, or what it costs to add one or take one away.",
    teach: [
      "Let a few people shake hands, everyone with everyone. Two people make one handshake, three make 3, four make 6. Nobody can do it alone, and each handshake belongs to two people. Electric energy is like that. It does not belong to a charge. It belongs to a pair.",
      "Each pair has its price: multiply the two charges, divide by their distance, and multiply by 9 × 10⁹. Twice as far apart is half the price. For two charges alike the price is plus, because you had to push them together. For opposite charges it is minus, because they came by themselves and would cost you something to part.",
      "Now go around and ask each person: how many hands did you shake? Add up the answers, and you get twice the number of handshakes. That is what charge times voltage does. q₁ V₁ is the energy of the first charge with all the others. Sum that up over all charges, and each pair is in it twice. So take half.",
    ],
    see: {
      demo: { plot: "voltsum" },
      guess: "Set the left charge to +2 and the right one to −2 nC. Now a third charge of +1 nC is to be brought to the middle. What will that cost? Look at the voltage in the middle. Then set the right charge to +2 and ask again.",
      saw: "Between the opposite charges the middle is at 0 V. Bringing the third charge there costs nothing, for its two pairs cancel. Between two plus charges the middle is at 1,800 V, and a billionth of a coulomb times 1,800 V is 1.8 millionths of a joule. That is the price of two new pairs. The pair on the outside has its own energy all the time.",
    },
    plan: [
      "Make a list of all the pairs. With n charges there are n × (n − 1) / 2 of them.",
      "Write the sign of each pair: alike plus, opposite minus.",
      "Give each pair its size, q₁ q₂ / (4π ε₀ r), with its own distance.",
      "Add them up with their signs. If you were given voltages instead, add charge times voltage and take half.",
      "To add or remove one charge, count only the pairs that have this charge in them.",
    ],
    say: {
      ask: "Why do you take half of charge times voltage, when the energy of one charge in a voltage is charge times voltage without any half?",
      points: ["Charge times voltage gives the energy of one charge with all the others", "Doing it for every charge meets each pair from both ends", "So the sum is twice the energy", "For one charge in the voltage of others each pair is met once"],
      model: "Charge times voltage is what one charge has with all the others. If I ask only for that one, each of its pairs is counted once, and no half is needed. But if I go around and add this up for all the charges, the pair of A and B comes in twice, once when I ask A and once when I ask B. So the whole sum is double, and I take half.",
    },
    step: "One after another",
    before: { lesson: "electrostatics", what: "voltage, the work for each coulomb, and q / (4π ε₀ r) around one charge" },
    make: (r, level): Made | null => {
      const D = [5, 6, 8, 9, 10, 12, 15, 18, 20, 30];
      /** One pair in µJ, from nC and cm. */
      const pair = (a: number, b: number, cm: number) => round((0.9 * a * b) / cm, 8);
      if (level === 1) {
        if (r.chance(0.35)) {
          const n = r.int(3, 7), each = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), pairs = (n * (n - 1)) / 2;
          const thing = r.pick(["balloons, all charged alike, hang close together", "equally charged table tennis balls stand on thin glass rods", "strips of plastic, all rubbed with the same cloth, hang from one stick", "charged foam balls hang on threads from one hook"]);
          return {
            question: `${capital(["three", "four", "five", "six", "seven"][n - 3])} ${thing}. Someone has worked out that each pair of them holds ${each} µJ on average. How much electric energy do all of them hold together?`,
            right: { value: pairs * each, why: `${n} charges make ${n} × ${n - 1} / 2 = ${pairs} pairs, and ${pairs} × ${each} = ${num(pairs * each)} µJ.` },
            wrong: [
              { value: n * each, why: `You multiplied by the ${n} charges. The ${each} µJ belong to a pair, and there are ${pairs} pairs.`, mistake: "pairs-not-charges", work: [`${n} × ${each} = ${num(n * each)} µJ`] },
              { value: 2 * pairs * each, why: "You went around and asked each one for its partners. That meets every pair twice, once from each end.", mistake: "the-half", work: [`${n} × ${n - 1} = ${n * (n - 1)}`, `${n * (n - 1)} × ${each} = ${num(2 * pairs * each)} µJ`] },
              { value: (n - 1) * each, why: `That is the energy of one of them with its ${n - 1} partners. The partners also have pairs among themselves.`, mistake: "stopped-early", work: [`${n - 1} × ${each} = ${num((n - 1) * each)} µJ`] },
            ],
            typed: { unit: "µJ", hint: "How many pairs can you make? The first has some partners, the second has one new partner less, and so on." },
            solution: [`The energy belongs to pairs. The first has ${n - 1} partners, the second ${n - 2} new ${n === 3 ? "one" : "ones"}, and so on.`, `${Array.from({ length: n - 1 }, (_, i) => n - 1 - i).join(" + ")} = ${pairs} pairs.`, `${pairs} × ${each} = ${num(pairs * each)} µJ.`],
            sense: n === 3 ? "Three charges make just three pairs. From four on there are more pairs than charges." : `There are more pairs than charges, so it must be more than ${n} × ${each}.`,
            proof: () => { let sum = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) sum += each; return sum; },
          };
        }
        const q1 = r.pick([5, 10, 15, 20, 25, 30, 40]), q2 = r.pick([10, 15, 20, 30, 40, 50]), d = r.pick(D), U = pair(q1, q2, d), apart = r.chance(0.45);
        const wrong: Made["wrong"] = [
          { value: (U * 100) / d, why: "You divided by the square of the distance. That gives the force between them, in millionths of a newton. The energy has the distance only once below the line.", mistake: "force-for-energy", work: [`9 × 10⁹ × ${num(q1 * q2 * 1e-18)} / ${num(d / 100)}² = ${num((K * q1 * q2 * 1e-18) / (d / 100) ** 2)}`] },
          { value: U / 2, why: "You took half. But this is one pair, and it was counted once.", mistake: "the-half", work: [`½ × ${num(U)} = ${num(U / 2)} µJ`] },
          { value: 2 * U, why: "You counted the pair from both ends. Only one of the two balls had to be moved.", mistake: "the-half", work: [`${num(U)} + ${num(U)} = ${num(2 * U)} µJ`] },
        ];
        return {
          question: apart
            ? `Two small balls hang ${d} cm apart. One carries +${q1} nC and the other −${q2} nC. (nC is a billionth of a coulomb.) How much work does it take to carry them far away from each other?`
            : `Two small balls carry +${q1} nC and +${q2} nC. (nC is a billionth of a coulomb.) They are pushed together from far away, until their centers are ${d} cm apart. How much work does that take?`,
          right: { value: U, why: `The pair holds ${apart ? "−" : ""}${num(U)} µJ: 9 × 10⁹ times both charges, divided by ${num(d / 100)} m.${apart ? " You have to pay this back." : ""}` },
          wrong, typed: { unit: "µJ", hint: "One pair: 9 × 10⁹ × q₁ × q₂ / r, with coulombs and meters. µJ is a millionth of a joule." },
          solution: [
            `There is one pair, so there is one energy: q₁ q₂ / (4π ε₀ r), and 1 / (4π ε₀) is 9 × 10⁹.`,
            `The charges multiplied: ${q1} × 10⁻⁹ × ${q2} × 10⁻⁹ = ${num(q1 * q2 * 1e-18)}. The distance is ${num(d / 100)} m.`,
            `9 × 10⁹ × ${num(q1 * q2 * 1e-18)} / ${num(d / 100)} = ${num(U * 1e-6)} J, which is ${num(U)} µJ.`,
            ...(apart ? [`They attract, so together they have −${num(U)} µJ, and far apart zero. You must put in ${num(U)} µJ.`] : []),
          ],
          sense: `A grain of rice weighs about 250 µN. This energy would lift it by about ${num((U / 250) * 100, 2)} cm.`,
          proof: () => bringIn(q1 * 1e-9, q2 * 1e-9, d / 100) * 1e6,
        };
      }
      const charge = () => r.sign() * r.pick([10, 20, 30, 40]);
      const [ab, bc, ac] = r.some(D, 3).toSorted((a, b) => a - b), [a, b, c] = [charge(), charge(), charge()];
      if (ab + bc <= ac * 1.05) return null;
      const U = [pair(a, b, ab), pair(b, c, bc), pair(a, c, ac)], sum = U[0] + U[1] + U[2], gap = (i: number, j: number) => (i + j === 1 ? ab : i + j === 3 ? bc : ac);
      const plain = U.reduce((s, u) => s + Math.abs(u), 0);
      const kind = (u: number) => (u > 0 ? "alike" : "opposite");
      if (level === 2) {
        if (Math.abs(sum) < 0.08 * plain) return null;
        if (r.chance(0.5)) return {
          question: `Three small charged balls are at the corners of a triangle: A with ${signed(a)} nC, B with ${signed(b)} nC and C with ${signed(c)} nC. A and B are ${ab} cm apart, B and C ${bc} cm, A and C ${ac} cm. How much electric energy do they have together?`,
          right: { text: `${num(sum)} µJ`, value: sum, why: `The three pairs have ${num(U[0])}, ${num(U[1])} and ${num(U[2])} µJ. Added with their signs, that is ${num(sum)} µJ.` },
          wrong: [
            { text: `${num(plain)} µJ`, value: plain, why: "You gave every pair a plus. Opposite charges come together by themselves, so their pair counts as minus.", mistake: "sign-of-pair", work: [`${chain(U.map(Math.abs))} = ${num(plain)} µJ`] },
            { text: `${num(U[0] + U[1])} µJ`, value: U[0] + U[1], why: `The pair of A and C is missing. At ${ac} cm they are the farthest apart, and they still feel each other.`, mistake: "nearest-only", work: [`${chain([U[0], U[1]])} = ${num(U[0] + U[1])} µJ`] },
            { text: `${num(2 * sum)} µJ`, value: 2 * sum, why: "You asked each ball in turn for its energy with the others. That counts every pair from both ends.", mistake: "the-half", work: [`2 × ${bracket(sum)} = ${num(2 * sum)} µJ`] },
            { text: `${num(sum / 2)} µJ`, value: sum / 2, why: "You took half. That belongs to charge times voltage. In a list of pairs nothing is counted twice.", mistake: "the-half", work: [`½ × ${bracket(sum)} = ${num(sum / 2)} µJ`] },
          ],
          solution: [
            "Three charges make three pairs. Write the signs first, then the sizes, with 9 × 10⁹ × q₁ × q₂ / r.",
            ...([["A and B", a, b, ab, U[0]], ["B and C", b, c, bc, U[1]], ["A and C", a, c, ac, U[2]]] as const).map(([who, x, y, d, u]) => `${who} are ${kind(u)}: ${u < 0 ? "−" : ""}9 × 10⁹ × ${Math.abs(x)} × 10⁻⁹ × ${Math.abs(y)} × 10⁻⁹ / ${num(d / 100)} = ${num(u)} µJ.`),
            `All together: ${chain(U)} = ${num(sum)} µJ.`,
          ],
          sense: sum > 0 ? "It is above zero. Bringing these three together cost that much, and if you take them all apart again, you get it back." : "It is below zero, so you would have to pay that much to take the group apart.",
          proof: () => byVoltages([a, b, c], gap),
        };
        const volts = [(900 * b) / ab + (900 * c) / ac, (900 * a) / ab + (900 * c) / bc, (900 * a) / ac + (900 * b) / bc].map((v) => round(v, 8)), q = [a, b, c], qv = q.map((x, i) => round((x * volts[i]) / 1000, 8));
        if (volts.some((v) => Math.abs(v) < 1 || Math.abs(v) >= 1e5)) return null;
        const names = ["A", "B", "C"], loud = qv.reduce((s, u) => s + Math.abs(u), 0) / 2;
        return {
          question: `Three charged balls are fixed in place. At the place of each one, someone has worked out the voltage that the two others make there. A carries ${signed(a)} nC and sits at ${num(volts[0], 5)} V, B carries ${signed(b)} nC and sits at ${num(volts[1], 5)} V, C carries ${signed(c)} nC and sits at ${num(volts[2], 5)} V. How much electric energy do they have together?`,
          right: { text: `${num(sum)} µJ`, value: sum, why: `Charge times voltage gives ${qv.map((x) => num(x)).join(", ")} µJ. That counts each pair twice, so take half of the sum.` },
          wrong: [
            { text: `${num(2 * sum)} µJ`, value: 2 * sum, why: "The half is missing. The pair of A and B is in the line of A and again in the line of B.", mistake: "the-half", work: [`${chain(qv)} = ${num(2 * sum)} µJ`] },
            { text: `${num(loud)} µJ`, value: loud, why: "The minus signs got lost. A charge and a voltage of opposite signs give a minus.", mistake: "sign-of-pair", work: [`½ × (${chain(qv.map(Math.abs))}) = ${num(loud)} µJ`] },
            { text: `${num(qv[0])} µJ`, value: qv[0], why: "That is the energy of A with the two others. The pair of B and C is not in it.", mistake: "stopped-early", work: [`${num(a)} nC × ${bracket(volts[0], 5)} V = ${num(qv[0])} µJ`] },
          ],
          solution: [
            "A billionth of a coulomb at 1,000 V has a millionth of a joule. So nC times thousands of volts gives µJ.",
            ...names.map((n, i) => `${n}: ${num(q[i])} × ${bracket(volts[i] / 1000, 5)} = ${num(qv[i])} µJ with the two others.`),
            `The sum is ${chain(qv)} = ${num(2 * sum)} µJ. In it every pair stands twice.`,
            `Half of it is ${num(sum)} µJ.`,
          ],
          sense: "Count the pairs instead, and the same number comes out. No distance was needed here, for the voltages know them already.",
          proof: () => [[a, b, ab], [b, c, bc], [a, c, ac]].reduce((s, [x, y, d]) => s + bringIn(x * 1e-9, y * 1e-9, d / 100) * 1e6, 0),
        };
      }
      if (r.chance(0.45)) {
        const work = -(U[1] + U[2]), both = Math.abs(U[1]) + Math.abs(U[2]);
        if (work < 0.1 * both) return null;
        const who = r.pick(PEOPLE);
        return {
          question: `Three small charged balls stand on glass rods: A with ${signed(a)} nC, B with ${signed(b)} nC and C with ${signed(c)} nC. A and B are ${ab} cm apart, B and C ${bc} cm, A and C ${ac} cm. ${who} carries C far away, while A and B stay. How much work does this take?`,
          right: { value: work, why: `Two pairs contain C. With B it has ${num(U[1])} µJ, with A ${num(U[2])} µJ, together ${num(-work)} µJ. Far away this is zero, so ${num(work)} µJ have to be put in.` },
          wrong: [
            { value: -sum, why: "You took the energy of all three pairs. But A and B stay where they are, so their pair does not change.", mistake: "stopped-early", work: [`${chain(U)} = ${num(sum)} µJ`, `Work: ${num(-sum)} µJ`] },
            { value: -U[1], why: `You counted only the nearer neighbor B. The ball A, ${ac} cm away, pushes or pulls too.`, mistake: "nearest-only", work: [`${num(-U[1])} µJ for the pair of B and C`] },
            { value: both, why: "You added both pairs as if they had the same sign. One of the two balls holds C back, and the other pushes it out.", mistake: "sign-of-pair", work: [`${num(Math.abs(U[1]))} + ${num(Math.abs(U[2]))} = ${num(both)} µJ`] },
            { value: work / 2, why: "You took half. That is for the sum over all charges. Here you ask for one charge, and each of its pairs is counted once.", mistake: "the-half", work: [`½ × ${num(work)} = ${num(work / 2)} µJ`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "µJ", hint: "Only the pairs with C in them change. What is their energy now, and what is it when C is far away?" },
          solution: [
            "Look at what changes. The pair of A and B stays as it is. Only the two pairs with C in them go away.",
            `B and C are ${kind(U[1])}: ${U[1] < 0 ? "−" : ""}9 × 10⁹ × ${Math.abs(b)} × 10⁻⁹ × ${Math.abs(c)} × 10⁻⁹ / ${num(bc / 100)} = ${num(U[1])} µJ.`,
            `A and C are ${kind(U[2])}: ${U[2] < 0 ? "−" : ""}9 × 10⁹ × ${Math.abs(a)} × 10⁻⁹ × ${Math.abs(c)} × 10⁻⁹ / ${num(ac / 100)} = ${num(U[2])} µJ.`,
            `So C has ${chain([U[1], U[2]])} = ${num(-work)} µJ with the others now, and zero when it is far away.`,
            `To get from ${num(-work)} up to 0 you must put in ${num(work)} µJ.`,
          ],
          sense: "The answer is above zero, so on the whole the two others hold C back.",
          proof: () => byVoltages([a, b, 0], gap) - byVoltages([a, b, c], gap),
        };
      }
      const s = r.pick([5, 6, 9, 10, 12, 15]), q = r.pick([10, 20, 30, 40]), signs = r.pick([[1, 1, 1, 1], [1, -1, 1, -1], [1, 1, -1, -1]] as const), one = pair(q, q, s);
      const sides = [0, 1, 2, 3].reduce((n, i) => n + signs[i] * signs[(i + 1) % 4], 0), across = signs[0] * signs[2] + signs[1] * signs[3], total = one * (sides + across / Math.SQRT2);
      const far = one / Math.SQRT2, all = one * (4 + Math.SQRT2);
      const [thing, place] = r.pick([["small balls", "sit at"], ["metal balls", "are fixed at"], ["foam balls", "hang at"], ["table tennis balls with a coat of metal paint", "stand on glass rods at"]] as const);
      return {
        question: `Four ${thing} ${place} the corners of a square with sides of ${s} cm. Going around, their charges are ${signs.map((x) => signed(x * q)).join(", ").replace(/, ([^,]*)$/, " and $1")} nC. How much electric energy do they have together?`,
        right: { text: `${num(total)} µJ`, value: total, why: `Along the sides the pairs add up to ${num(sides * one)} µJ, and across the two diagonals to ${num(across * far)} µJ.` },
        wrong: [
          { text: `${num(sides * one)} µJ`, value: sides * one, why: "You counted the four sides. Four charges make six pairs, and two of them lie across the diagonals.", mistake: "nearest-only", work: [`Only the sides: ${num(sides * one)} µJ`] },
          { text: `${num(all)} µJ`, value: all, why: "You gave all six pairs a plus. Where a plus and a minus face each other, the pair counts as minus.", mistake: "sign-of-pair", work: [`4 × ${num(one)} + 2 × ${fine(far)} = ${num(all)} µJ`] },
          { text: `${num(2 * total)} µJ`, value: 2 * total, why: "You went from charge to charge and took each one with its three partners. That way each pair is met twice.", mistake: "the-half", work: [`4 charges with 3 partners each: ${num(2 * total)} µJ`] },
          { text: `${num(total / 2)} µJ`, value: total / 2, why: "You took half at the end. In a list of six pairs nothing is counted twice.", mistake: "the-half", work: [`½ × ${bracket(total, 4)} = ${num(total / 2)} µJ`] },
        ],
        solution: [
          "Four charges make 4 × 3 / 2 = 6 pairs: four along the sides, and two across the diagonals.",
          `A pair along a side has the size 9 × 10⁹ × (${q} × 10⁻⁹)² / ${num(s / 100)} = ${num(one)} µJ.`,
          `A diagonal is √2 = 1.414 times as long as a side, so a pair across it has ${num(one)} / 1.414 = ${fine(far)} µJ.`,
          sides === 4 ? `All pairs are alike, so all count as plus: 4 × ${num(one)} + 2 × ${fine(far)} = ${num(total)} µJ.` : sides === -4 ? `All four sides join opposite charges: −${num(4 * one)} µJ. Both diagonals join charges alike: +${num(2 * far)} µJ.` : `Two sides join charges alike and two join opposite ones, so the sides cancel. Both diagonals join opposite charges: −${num(2 * far)} µJ.`,
          ...(sides === 4 ? [] : [`Together that is ${num(total)} µJ.`]),
        ],
        sense: total > 0 ? "All four push each other away, so it must be above zero." : sides === 0 ? "It is below zero, so it costs work to take the square apart, but not much: all six pairs together have only 1.4 times what a single pair of neighbors has." : "The nearest neighbors attract and only the far ones repel, so it must be below zero.",
        proof: () => byVoltages(signs.map((x) => x * q), (i, j) => ((j - i) % 2 ? s : s * Math.SQRT2)),
      };
    },
  },
  {
    id: "ball", name: "Charge crowded into a ball",
    spot: "Charge fills a ball: a cloud, a drop, a nucleus. Or you are asked what protons in a nucleus cost, or what is set free when a nucleus splits.",
    teach: [
      "Think of filling a small room with people who cannot stand each other. The first ones come in without trouble. The last ones have to push past everybody. Now ask what changes the cost. Twice as many people means twice as many who push in, and each meets twice as much resistance: four times the cost. The same crowd in a room half as wide stands twice as close: twice the cost.",
      "That is the formula (3/5) Q² / (4π ε₀ a). Q comes in squared, the radius a once, below the line. The 3/5 comes from building in layers, for the early layers are cheap.",
      "In a nucleus the charges are protons. One pair of charges e has 1.44 MeV when it is 10⁻¹⁵ m apart. Spread evenly over a ball of radius a, a pair costs 6/5 of 1.44 MeV / a, with a counted in 10⁻¹⁵ m. A nucleus with Z protons has Z (Z − 1) / 2 such pairs.",
      "Why does it hold at all? The strong force is far stronger, but it reaches only the next neighbor. The electric push reaches across the whole ball. Each new proton is held by a few and pushed by all, so a very large nucleus is close to flying apart. When it splits, the electric energy is what comes out.",
    ],
    see: {
      demo: { plot: "nuclearreach" },
      guess: "Both forces are drawn as 1 at the distance 1. Read them off at 2, about where the next neighbor sits. Then go to 6, which is less than halfway across a uranium nucleus. Which of the two is left out there?",
      saw: "At 2 the electric force has 25 percent left and the nuclear one 12 percent, but of a much larger force. At 6 the electric push still has 2.8 percent, and the nuclear one not even a tenth of 1 percent. So far across a nucleus only the push is felt.",
    },
    plan: [
      "Is it a whole ball, or are you counting pairs of protons?",
      "A whole ball: (3/5) Q² / (4π ε₀ a). Protons: number of pairs times 6/5 of 1.44 MeV / a.",
      "To compare two balls, square the factor for the charge and divide by the factor for the radius.",
      "When a ball splits, its volume is shared out. The radius shrinks only by the third root.",
      "Look at the last sentence: is it what is left that is asked, or what is set free?",
    ],
    say: {
      ask: "Why can a small nucleus be stable for ever, while a very large one falls apart?",
      points: ["The strong force holds only the nearest neighbors", "The electric push acts between all pairs of protons", "In a larger nucleus each proton has more others pushing it, but no more neighbors holding it", "So at some size the push wins"],
      model: "Every particle in a nucleus is held by the strong force, but only by the few that sit right next to it. That does not get better in a larger nucleus. The electric push is weaker, but it reaches from one side to the other, so each proton is pushed by all the other protons. The more there are, the harder the push, while the hold stays the same. At some size the push wins.",
    },
    step: "Count the pairs of protons",
    before: { lesson: "kinds-of-force", what: "the strong force between protons and neutrons, and how short its reach is" },
    make: (r, level): Made | null => {
      const fm = (x: number) => `${num(x)} × 10⁻¹⁵ m`;
      if (level === 1) {
        const kind = r.int(0, 9);
        if (kind < 2) {
          const [name, Z, A] = r.pick([["carbon", 6, 12], ["nitrogen", 7, 14], ["oxygen", 8, 16], ["neon", 10, 20], ["magnesium", 12, 24], ["silicon", 14, 28], ["sulfur", 16, 32], ["argon", 18, 40], ["calcium", 20, 40], ["iron", 26, 56]] as const), all = (Z * (Z - 1)) / 2;
          if (r.chance(0.5)) return {
            question: `${capital(an(name))} nucleus has ${Z} protons and ${A - Z} neutrons. The strong force ties each of them only to its nearest neighbors, a dozen at most. How many protons push on one given proton with the electric force?`,
            right: { value: Z - 1, why: `The electric push reaches across the whole nucleus, so all the others push. That is ${Z} − 1 = ${Z - 1}.` },
            wrong: [
              { value: all, why: `That is the number of pairs in the whole nucleus. The question looks at one proton and its partners.`, mistake: "stopped-early", work: [`${Z} × ${Z - 1} / 2 = ${all}`] },
              { value: Z, why: "You counted the proton itself. It does not push on itself.", mistake: "own-field", work: [`All ${Z} protons push`] },
              { value: 12, why: "Twelve is about how many the strong force can tie to it. The electric push does not stop at the neighbors.", mistake: "nearest-only", work: ["Only the ones that touch it: about 12"] },
            ].filter((w) => Z > 13 || w.value !== 12),
            typed: { unit: "protons", hint: "How far does the electric push reach? And does anyone in there not push?" },
            solution: ["Neutrons have no charge, so they neither push nor feel a push.", "The electric force has no end. Across a nucleus every proton feels every other one.", `There are ${Z} protons. One of them is the one you look at, so ${Z - 1} push on it.`],
            sense: "It is held by a few neighbors and pushed by all the other protons. The more protons there are, the worse this gets.",
            proof: () => { let count = 0; for (let i = 0; i < Z; i++) for (let j = 0; j < i; j++) count += 2; return count / Z; },
          };
          return {
            question: `${capital(an(name))} nucleus has ${Z} protons and ${A - Z} neutrons. How many pairs of particles in it repel each other electrically?`,
            right: { value: all, why: `Only protons are charged, and ${Z} protons make ${Z} × ${Z - 1} / 2 = ${all} pairs.` },
            wrong: [
              { value: Z * (Z - 1), why: "You asked each proton for its partners. That counts every pair from both ends, so half of it is right.", mistake: "the-half", work: [`${Z} × ${Z - 1} = ${Z * (Z - 1)}`] },
              { value: Z, why: `You counted the protons. The push acts between two of them, so count the pairs.`, mistake: "pairs-not-charges", work: [`${Z} protons, ${Z} pushes`] },
              { value: (Z * Z) / 2, why: "You let each proton make a pair with itself as well.", mistake: "own-field", work: [`${Z} × ${Z} / 2 = ${num((Z * Z) / 2)}`] },
            ],
            typed: { unit: "pairs", hint: "Which particles are charged? The first one has some partners, the next has one new partner less." },
            solution: ["Neutrons have no charge, so only the protons count.", `Each of the ${Z} protons has ${Z - 1} partners. That makes ${Z} × ${Z - 1} = ${Z * (Z - 1)}, with every pair counted from both ends.`, `So there are ${Z * (Z - 1)} / 2 = ${all} pairs.`],
            sense: `Six protons make 15 pairs. The number grows almost with the square of the protons.`,
            proof: () => { let sum = 0; for (let i = 1; i < Z; i++) sum += i; return sum; },
          };
        }
        if (kind < 5) {
          const d = r.pick([1.6, 1.8, 2, 2.4, 2.5, 3, 3.2, 3.6, 4, 4.5, 4.8, 5, 6, 7.2]), z = d < 3 ? 1 : r.pick(d < 4.5 ? [1, 2, 3] : [1, 2, 3, 6]), U = (EE * z) / d;
          const who = z === 1 ? "Two protons in a nucleus are" : `A proton comes close to the nucleus of ${{ 2: "helium", 3: "lithium", 6: "carbon" }[z]}, which has ${z} protons. Its distance from the center is`;
          return {
            question: `${who} ${fm(d)}${z === 1 ? " apart" : ""}. From salt we know that two charges e have 14.4 eV when they are 10⁻¹⁰ m apart. How much electric energy do these two have?`,
            right: { value: U, why: `At 10⁻¹⁵ m two charges e have 1.44 MeV. ${z > 1 ? `Here one of the charges is ${z} e, and the` : "The"} distance is ${num(d)} times that, so ${z > 1 ? `${z} × ` : ""}1.44 / ${num(d)} = ${num(U)} MeV.` },
            wrong: [
              { value: (EE * z) / (d * d), why: "You divided by the square of the distance. That is the rule for the force. The energy has the distance only once below the line.", mistake: "force-for-energy", work: [`${z > 1 ? `${z} × ` : ""}1.44 / ${num(d)}² = ${num((EE * z) / (d * d))} MeV`] },
              { value: (14.4 * z) / d, why: "From 10⁻¹⁰ to 10⁻¹⁵ m is a factor of 100,000 and not a million. So 14.4 eV become 1.44 MeV.", mistake: "prefix-slip", work: [`${z > 1 ? `${z} × ` : ""}14.4 / ${num(d)} = ${num((14.4 * z) / d)} MeV`] },
              { value: U / 2, why: "You took half. This is one pair, counted once.", mistake: "the-half", work: [`½ × ${num(U)} = ${num(U / 2)} MeV`] },
            ],
            typed: { unit: "MeV", hint: "The energy goes as one over the distance. How many times closer than 10⁻¹⁰ m are they? A million eV is an MeV." },
            solution: [`10⁻¹⁵ m is 100,000 times less than 10⁻¹⁰ m. The energy goes as one over the distance, so there two charges e have 14.4 × 100,000 = 1,440,000 eV, which is 1.44 MeV.`, `Here the distance is ${times(d)} as large${z > 1 ? `, and one of the charges is ${times(z)} as large` : ""}.`, `${z > 1 ? `${z} × ` : ""}1.44 / ${num(d)} = ${num(U)} MeV.`],
            sense: `Two neighbors in a salt crystal have about 5 eV. Here it is about ${num(U * 2e5, 1)} times as much, because everything is so much closer.`,
            proof: () => bringIn(1.6e-19 * z, 1.6e-19, d * 1e-15) / 1.6e-19 / 1e6,
          };
        }
        const U = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), k = r.pick([1, 2, 3, 4, 5]), m = r.pick([1, 2, 3, 4, 0.5]);
        if (k === 1 && m === 1) return null;
        const thing = r.pick(["A round cloud of charged dust", "A round cloud of electrons in a trap", "A foam ball, shot full of electrons,"]), size = m === 1 ? "in a ball of the same size" : m === 0.5 ? "in a ball twice as wide" : `in a ball with ${PART[m]} the radius`;
        return {
          question: `${thing} is filled evenly with charge and holds ${U} µJ of electric energy. How much would ${k === 1 ? "the same charge" : `${times(k)} the charge`} hold ${size}?`,
          right: { value: U * k * k * m, why: `The energy goes as Q² / a. ${k > 1 ? `The charge brings a factor of ${k * k}. ` : ""}${m === 1 ? "The radius stays." : `The radius brings a factor of ${num(m)}.`} ${U} × ${num(k * k * m)} = ${num(U * k * k * m)} µJ.` },
          wrong: [
            { value: U * k * m, why: "You let the energy grow evenly with the charge. But more charge also pushes back harder, so it comes in squared.", mistake: "grows-evenly", work: [`${U} × ${k}${m === 1 ? "" : ` × ${num(m)}`} = ${num(U * k * m)} µJ`] },
            { value: U * k * k * m * m, why: "You used the square of the radius. That is how the force goes. The energy goes with one over the radius.", mistake: "force-for-energy", work: [`${U}${k === 1 ? "" : ` × ${k * k}`} × ${num(m * m)} = ${num(U * k * k * m * m)} µJ`] },
            { value: U * k * k, why: `The charge is right, but the size of the ball changes too. In a ${m > 1 ? "smaller ball everything sits closer" : "wider ball everything sits farther apart"}.`, mistake: "wrong-fixed", work: [`${U} × ${k * k} = ${num(U * k * k)} µJ`] },
            { value: (U * k * k) / m, why: `Closer together means more push, so ${m > 1 ? "a smaller ball costs more, not less" : "a larger ball costs less, not more"}.`, mistake: "grows-evenly", work: [`${num(U * k * k)} / ${num(m)} = ${num((U * k * k) / m)} µJ`] },
            { value: U * k ** 3 * m, why: "The charge comes in twice: once for the charge that is brought in, once for the charge that pushes back. Not three times.", mistake: "grows-evenly", work: [`${U} × ${k ** 3}${m === 1 ? "" : ` × ${num(m)}`} = ${num(U * k ** 3 * m)} µJ`] },
          ],
          typed: { unit: "µJ", hint: "In (3/5) Q² / (4π ε₀ a), what happens when Q or a changes?" },
          solution: ["The energy of an even ball goes as Q² / a.", `${k === 1 ? "The charge is the same, so Q² does not change." : `${capital(times(k))} the charge gives ${k} × ${k} = ${k * k} times the energy: more to bring in, and more that pushes back.`}`, `${m === 1 ? "The radius is the same." : m < 1 ? "Twice the radius means that everything is twice as far apart. That is half the energy." : `${capital(PART[m])} the radius means that everything is ${times(m)} as close. That is ${times(m)} the energy.`}`, `${U} × ${num(k * k * m)} = ${num(U * k * k * m)} µJ.`],
          sense: "More charge or a smaller ball must both cost more.",
          proof: () => (U * snowball(k, 1 / m)) / snowball(1, 1),
        };
      }
      const third = (A: number, r0: number) => round(r0 * Math.cbrt(A), 2);
      if (level === 2) {
        if (r.chance(0.6)) {
          const [light, heavy, Z, A, measured] = r.pick(TWINS), a = third(A, r.pick([1.3, 1.35, 1.4])), one = (1.2 * EE) / a, dU = Z * one, whole = ((Z * (Z + 1)) / 2) * one;
          return {
            question: `${capital(heavy)} has ${Z + 1} protons and ${A - Z - 1} neutrons. Its twin ${light} has ${Z} protons and ${A - Z} neutrons. Take both as even balls with a radius of ${fm(a)}. Count the pairs of protons: how much more electric energy does ${heavy} have?`,
            right: { value: dU, why: `The extra proton makes ${Z} more pairs. Each costs 6/5 × 1.44 / ${num(a)} = ${fine(one)} MeV, so ${Z} × ${fine(one)} = ${num(dU)} MeV.` },
            wrong: [
              { value: one, why: `That is the cost of one pair. One proton more does not make one pair more. It repels each of the ${Z} others.`, mistake: "pairs-not-charges", work: [`1 more proton, 1 × ${fine(one)} MeV`] },
              { value: dU / 2, why: "You used 3/5 for a pair. In Q × Q each pair turns up twice, so a pair costs 6/5.", mistake: "the-half", work: [`${Z} × 3/5 × 1.44 / ${num(a)} = ${num(dU / 2)} MeV`] },
              { value: whole, why: `That is all the electric energy of ${heavy}. Most of it is there in ${light} as well.`, mistake: "stopped-early", work: [`${Z + 1} × ${Z} / 2 = ${(Z * (Z + 1)) / 2} pairs`, `${(Z * (Z + 1)) / 2} × ${fine(one)} = ${num(whole)} MeV`] },
              { value: dU / a, why: "You divided by the radius twice. That would be the rule for a force.", mistake: "force-for-energy", work: [`6/5 × 1.44 / ${num(a)}² = ${fine(one / a)} MeV for one pair`, `${Z} × ${fine(one / a)} = ${num(dU / a)} MeV`] },
            ],
            typed: { unit: "MeV", hint: "How many new pairs does one more proton make? A pair spread over the ball costs 6/5 of 1.44 MeV / a, with a in 10⁻¹⁵ m." },
            solution: [
              `Only protons are charged. ${capital(light)} has ${Z} of them, ${heavy} one more. The new one repels each of the ${Z} others: ${Z} more pairs.`,
              `Two charges e at the distance a = ${fm(a)} have 1.44 / ${num(a)} = ${num(EE / a)} MeV.`,
              `Spread over the ball a pair costs 6/5 of that: ${fine(one)} MeV.`,
              `${Z} × ${fine(one)} = ${num(dU)} MeV.`,
            ],
            sense: `From the measured energies of the two nuclei one finds about ${num(measured)} MeV. ${Z < 5 ? "With so few protons an even ball is a very rough picture, so do not expect more." : "For such a rough picture that is good."}`,
            proof: () => (snowball(Z + 1, a) - snowball(Z, a) - snowball(1, a)) * EE,
          };
        }
        const [name, Z, A] = r.pick([["calcium-40", 20, 40], ["iron-56", 26, 56], ["krypton-84", 36, 84], ["silver-107", 47, 107], ["tin-120", 50, 120], ["barium-138", 56, 138], ["gold-197", 79, 197], ["lead-208", 82, 208], ["uranium-238", 92, 238], ["plutonium-239", 94, 239]] as const), a = third(A, r.pick([1.2, 1.25, 1.3])), U = (0.6 * Z * Z * EE) / a;
        return {
          question: `The nucleus of ${name} has ${Z} protons and a radius of ${fm(a)}. Take it as a ball that is filled evenly with charge. By the formula of the ball, how much electric energy does it hold?`,
          right: { value: U, why: `(3/5) Q² / (4π ε₀ a) with Q = ${Z} e: 0.6 × ${Z}² × 1.44 / ${num(a)} = ${num(U)} MeV.` },
          wrong: [
            { value: (Z * Z * EE) / a, why: "You brought in all the charge at the full voltage of the finished ball. The first layers come in almost for nothing. That is where the 3/5 comes from.", mistake: "full-voltage", work: [`${Z}² × 1.44 / ${num(a)} = ${num((Z * Z * EE) / a)} MeV`] },
            { value: (0.6 * Z * EE) / a, why: `The charge comes in squared. Each of the ${Z} protons has all the others against it.`, mistake: "grows-evenly", work: [`0.6 × ${Z} × 1.44 / ${num(a)} = ${num((0.6 * Z * EE) / a)} MeV`] },
            { value: (0.6 * Z * Z * EE) / (a * a), why: "You divided by the square of the radius. That is for forces and fields. An energy has the radius only once.", mistake: "force-for-energy", work: [`0.6 × ${Z}² × 1.44 / ${num(a)}² = ${num((0.6 * Z * Z * EE) / (a * a))} MeV`] },
          ],
          typed: { unit: "MeV", hint: "Two charges e at 10⁻¹⁵ m have 1.44 MeV. Use the formula of the ball with Q = Z e." },
          solution: [
            "An even ball holds (3/5) Q² / (4π ε₀ a). Take it apart into pieces that you know.",
            `Two charges e at a distance of ${fm(a)} have 1.44 / ${num(a)} = ${num(EE / a)} MeV.`,
            `The charge is ${Z} e, and it comes in squared: ${Z} × ${Z} = ${num(Z * Z)}.`,
            `0.6 × ${num(Z * Z)} × 1.44 / ${num(a)} = ${num(U)} MeV.`,
          ],
          sense: `For each of the ${A} particles in the nucleus that is ${num(U / A, 2)} MeV. The strong force holds each of them with about 8 MeV more than all pushes together, so the nucleus stays whole.`,
          proof: () => snowball(Z, a) * EE,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([2, 3, 4, 5, 8, 10, 27, 64, 1000]), free = r.chance(0.45), left = 100 * n ** (-2 / 3), answer = free ? 100 - left : left;
        const thing = r.pick(["raindrop", "drop of oil", "drop of mercury", "drop of paint from a spray gun"]);
        return {
          question: `A charged ${thing} bursts into ${num(n)} equal round drops, which fly far apart. The energy of a charged drop goes as Q² over its radius. What percent of the electric energy is ${free ? "set free" : "left in the drops"}?`,
          right: { value: answer, why: `Each drop has 1/${num(n)} of the charge and ${num(n ** (-1 / 3))} of the radius. All ${num(n)} drops together keep ${num(left)} percent${free ? `, so ${num(answer)} percent are set free` : ""}.` },
          wrong: [
            { value: free ? left : 100 - left, why: free ? "That is what the drops keep. The question is about the rest." : "That is what is set free. The question is about what stays in the drops.", mistake: "stopped-early", work: [free ? `${num(left)} percent are left` : `100 − ${num(left)} = ${num(100 - left)}`] },
            { value: free ? 100 - 100 / n : 100 / n, why: "You shared out the charge, but let each drop keep the old radius. The drops are smaller, and that makes the energy of each one larger.", mistake: "wrong-fixed", work: [`Each: 1/${num(n)}² of the energy`, `All ${num(n)}: 1/${num(n)}, so ${num(100 / n)} percent are left${free ? ` and ${num(100 - 100 / n)} set free` : ""}`] },
            { value: free ? 100 - 100 * n ** (-5 / 3) : 100 * n ** (-5 / 3), why: `You counted one drop. There are ${num(n)} of them, and each keeps its energy.`, mistake: "stopped-early", work: [`One drop has ${num(100 * n ** (-5 / 3))} percent`, ...(free ? [`100 − ${num(100 * n ** (-5 / 3))} = ${num(100 - 100 * n ** (-5 / 3))}`] : [])] },
          ],
          typed: { unit: "%", hint: "How much charge does each drop get? Its volume is shared too. By what factor does the radius shrink?" },
          solution: [
            `The charge is shared: each drop has 1/${num(n)} of it. Squared that is 1/${num(n * n)}.`,
            `The volume is shared too. It goes with the cube of the radius, so the radius shrinks to ${fine(n ** (-1 / 3))}, the third root of 1/${num(n)}.`,
            `One drop has 1/${num(n * n)} ÷ ${fine(n ** (-1 / 3))} = ${fine(n ** (-5 / 3))} of the old energy.`,
            `All ${num(n)} drops: ${num(n)} × ${fine(n ** (-5 / 3))} = ${num(n ** (-2 / 3))}, so ${num(left)} percent are left${free ? `, and ${num(answer)} percent are set free` : ""}.`,
          ],
          sense: "The drops push each other apart as they fly off, so some energy must be set free. The more drops there are, the more.",
          proof: () => { const s = Math.cbrt(1 / n), kept = (100 * n * snowball(1 / n, s)) / snowball(1, 1); return free ? 100 - kept : kept; },
        };
      }
      if (kind === 1) {
        const [name, Z, a0] = r.pick([["thorium-232", 90, 7.4], ["uranium-236", 92, 7.4], ["uranium-239", 92, 7.5], ["plutonium-240", 94, 7.5], ["curium-248", 96, 7.5], ["californium-252", 98, 7.6], ["fermium-256", 100, 7.6]] as const), a = round(a0 + r.pick([-0.1, 0, 0.1]), 2), n = r.pick([2, 2, 3]), U = (0.6 * Z * Z * EE) / a, left = n ** (-2 / 3), free = U * (1 - left);
        return {
          question: `A nucleus of ${name} has ${Z} protons and a radius of ${fm(a)}. It splits into ${n === 2 ? "two" : "three"} equal balls that fly far apart. By the ball formula, how much electric energy is set free?`,
          right: { value: free, why: `The whole ball has 0.6 × ${Z}² × 1.44 / ${num(a)} = ${fine(U)} MeV. ${n === 2 ? "Both" : "All three"} parts together keep ${num(100 * left)} percent of it, so ${num(free)} MeV are set free.` },
          wrong: [
            { value: U * left, why: "That is what the parts still have. What they had less than before is what was set free.", mistake: "stopped-early", work: [`${fine(U)} × ${fine(left)} = ${num(U * left)} MeV`] },
            { value: U * (1 - 1 / n), why: `You shared out the charge and kept the radius of ${fm(a)}. The parts are smaller, so each holds more than you gave it.`, mistake: "wrong-fixed", work: [`${n} × 1/${n * n} = 1/${n} is left`, `${fine(U)} × ${fine(1 - 1 / n)} = ${num(U * (1 - 1 / n))} MeV`] },
            { value: U, why: "That is all the electric energy at the start. The parts are charged balls too, and they keep a good share.", mistake: "stopped-early", work: [`0.6 × ${Z}² × 1.44 / ${num(a)} = ${fine(U)} MeV`] },
            { value: (free * 5) / 3, why: "The 3/5 is missing. A ball is built up layer by layer, and the first layers cost little.", mistake: "full-voltage", work: [`${Z}² × 1.44 / ${num(a)} = ${fine(U / 0.6)} MeV at the start`, `${fine(U / 0.6)} × ${fine(1 - left)} = ${num((free * 5) / 3)} MeV`] },
          ],
          typed: { unit: "MeV", hint: `Energy before minus energy after. Each part has 1/${n} of the charge and of the volume, but not of the radius.` },
          solution: [
            `Before: 0.6 × ${Z}² × 1.44 / ${num(a)} = ${fine(U)} MeV.`,
            `Each part has 1/${n} of the charge, so 1/${n * n} of Q². It has 1/${n} of the volume, so ${fine(n ** (-1 / 3))} of the radius.`,
            `One part: 1/${n * n} ÷ ${fine(n ** (-1 / 3))} = ${fine(n ** (-5 / 3))} of the old energy. ${n === 2 ? "Both" : "All three"} together: ${fine(left)} of it.`,
            `Set free: 1 − ${fine(left)} = ${fine(1 - left)}, and that share of the energy before is ${num(free)} MeV.`,
          ],
          sense: "Burning one atom of carbon gives 4 eV. Here it is about a hundred million times more. A part of it is used up again, because small balls have more surface.",
          proof: () => (snowball(Z, a) - n * snowball(Z / n, a * Math.cbrt(1 / n))) * EE,
        };
      }
      const [light, heavy, Z, A, measured] = r.pick(TWINS), dU = round(measured + r.pick([-0.1, 0, 0.1]), 2), a = (Z * 1.2 * EE) / dU;
      return {
        question: `Measurements say that ${heavy}, with ${Z + 1} protons, has ${num(dU)} MeV more electric energy than its twin ${light}, with ${Z} protons. Both have ${A} particles and nearly the same size. Take both as even balls and count the pairs of protons. What radius does that give? Count in units of 10⁻¹⁵ m.`,
        right: { value: a, why: `The extra proton makes ${Z} more pairs, so one pair costs ${num(dU)} / ${Z} = ${fine(dU / Z)} MeV. That is 6/5 × 1.44 / a, and so a = ${num(a)}.` },
        wrong: [
          { value: (1.2 * EE) / dU, why: `You put it all on one new pair. The extra proton repels each of the ${Z} others.`, mistake: "pairs-not-charges", work: [`6/5 × 1.44 / ${num(dU)} = ${num((1.2 * EE) / dU)}`] },
          { value: a / 2, why: "You used 3/5 for one pair. In Q × Q each pair stands twice, so it costs 6/5.", mistake: "the-half", work: [`${Z} × 3/5 × 1.44 / ${num(dU)} = ${num(a / 2)}`] },
          { value: (Z * EE) / dU, why: "1.44 / a is the energy of two charges at the distance a. That is only a step on the way. In the ball some pairs are closer and some farther apart, and the close ones count for more: on average a pair costs 6/5 of it.", mistake: "stopped-early", work: [`${Z} × 1.44 / ${num(dU)} = ${num((Z * EE) / dU)}`] },
          { value: Math.sqrt(a), why: "You worked with one over the square of the radius. The energy goes with one over the radius.", mistake: "force-for-energy", work: [`a² = ${num(a)}, so a = ${num(Math.sqrt(a))}`] },
        ],
        typed: { unit: "× 10⁻¹⁵ m", hint: "How many more pairs of protons are there? What does one of them cost? Then solve 6/5 × 1.44 / a for a." },
        solution: [
          `One more proton among ${Z} others makes ${Z} more pairs.`,
          `So one pair costs ${num(dU)} / ${Z} = ${fine(dU / Z)} MeV.`,
          `In an even ball a pair costs 6/5 × 1.44 / a = 1.728 / a MeV, with a in units of 10⁻¹⁵ m.`,
          `a = 1.728 / ${fine(dU / Z)} = ${num(a)}.`,
        ],
        sense: "In this way the size of a nucleus can be found from energies alone. Shooting electrons at it gives nearly the same, a little less.",
        proof: () => solve((x) => (snowball(Z + 1, x) - snowball(Z, x) - snowball(1, x)) * EE - dU, 0.5, 20),
      };
    },
  },
  {
    id: "capacitor-energy", name: "What a charged capacitor holds",
    spot: "A capacitor is charged, emptied, or joined to another one, and you are asked for its energy, its voltage, or what it gives off.",
    teach: [
      "Fill a tall glass with water from the bottom. The first drops need no lifting. The last ones have to be lifted to the brim. On average each drop is lifted to half the height. A capacitor is such a glass: charge is the water, and voltage is the height.",
      "So the energy is all the charge times half the final voltage, ½ Q V. How much charge goes in for each volt is the width of the glass, the capacitance C. With Q = C V this becomes ½ C V². The voltage stands there twice, because a higher glass holds more water, and that water is lifted higher too.",
      "Try it with small numbers. A capacitor of 2 farads at 3 volts holds 6 coulombs. At an average of 1.5 volts that is 9 joules. At 6 volts it holds 12 coulombs at an average of 3 volts, which is 36 joules. Twice the voltage, four times the energy.",
    ],
    see: {
      demo: { plot: "capacitor" },
      guess: "Set 400 µF and 5 V, and read off the energy: 5.0 mJ. You want to store four times as much. You may either make the capacitor larger or raise the voltage. What do you need in each case? Try the voltage first.",
      saw: "Raising the voltage from 5 to 10 V does it: 20.0 mJ. With the capacitance you would need four times as much, 1,600 µF. The slider ends at 1,000, and that gives only 12.5 mJ at 5 V. The voltage counts twice, the capacitance once.",
    },
    plan: [
      "Write down what you know, in farads, volts and coulombs. µF means 10⁻⁶ F.",
      "Choose the form with the letters you have: ½ Q V, ½ C V² or ½ Q² / C.",
      "If the voltage only drops and does not reach zero, take the energy before minus the energy after.",
      "If two capacitors are joined, the charge stays the same in all. Find the new voltage from it.",
    ],
    say: {
      ask: "A battery of 10 volts puts 1 coulomb into a capacitor. That coulomb went through 10 volts. Why does the capacitor hold 5 joules and not 10?",
      points: ["The capacitor starts at zero volts", "The first bits of charge cross at almost no voltage, the last at 10 volts", "On average it is 5 volts", "The other 5 joules turn into heat in the wire"],
      model: "The battery does give 10 joules, because for the battery every bit of charge goes through the full 10 volts. But the capacitor starts empty. The first bits of charge arrive at zero volts, and only the last ones at 10. On average it is 5 volts, so 5 joules are stored. The other 5 joules turn into heat in the wire on the way.",
    },
    step: "Charge it bit by bit",
    before: { lesson: "dipoles", what: "what a capacitor is, and why its charge and voltage go in step" },
    make: (r, level): Made | null => {
      const [thing, farads, volts, small] = r.pick([
        ["The capacitor of a camera flash", [80, 100, 120, 150, 200], [200, 250, 300, 330], true], ["The capacitor of a heart starter", [50, 80, 100, 120], [1000, 1500, 2000, 2500], true],
        ["A capacitor in a power supply", [220, 330, 470, 680], [50, 80, 100, 160, 320], true], ["A capacitor beside a car radio", [0.5, 1, 1.5, 2], [12, 13, 14], false],
        ["The backup capacitor of a clock", [0.1, 0.22, 0.47, 1], [3, 5], false], ["A capacitor in a tram, which stores the energy of braking,", [20, 50, 60, 100], [48, 100, 125], false],
      ] as const);
      const shown = r.pick(farads), V = r.pick(volts), C = small ? shown * 1e-6 : shown, U = 0.5 * C * V * V, cap = `${num(shown)} ${small ? "µF" : "F"}`, inF = small ? `${num(shown)} × 10⁻⁶` : num(shown);
      const like = (e: number) => (e < 20 ? `That would lift an apple by about ${num(e, 2)} m.` : e < 2000 ? `That would lift a 10 kg box by about ${num(e / 98, 2)} m.` : `That would keep a 10 watt lamp burning for about ${num(e / 600, 2)} minutes.`);
      if (level === 1) {
        if (r.chance(0.3)) {
          const Q = C * V, milli = Q < 1;
          return {
            question: `${thing} holds a charge of ${milli ? `${num(Q * 1000)} mC (thousandths of a coulomb)` : `${num(Q)} coulombs`} at ${num(V)} volts. How much energy is stored in it?`,
            right: { value: U, why: `On average the charge crossed at half the voltage: ½ × ${num(Q)} × ${num(V)} = ${num(U)} J.` },
            wrong: [
              { value: Q * V, why: "You let all the charge cross at the full voltage. At the beginning there was no voltage at all.", mistake: "full-voltage", work: [`${num(Q)} × ${num(V)} = ${num(Q * V)} J`] },
              ...(milli ? [{ value: 500 * Q * V, why: "The charge is in thousandths of a coulomb. Turn it into coulombs first.", mistake: "prefix-slip", work: [`½ × ${num(Q * 1000)} × ${num(V)} = ${num(500 * Q * V)}`] }] : []),
              { value: Q * V / 4, why: "One half is right, for the average voltage. The charge itself counts in full.", mistake: "the-half", work: [`½ × ½ × ${num(Q)} × ${num(V)} = ${num((Q * V) / 4)} J`] },
            ],
            typed: { unit: "J", hint: "Charge times voltage would be right if the voltage had been there from the start. What was it on average?" },
            solution: ["While it is filled, the voltage climbs evenly from 0 to its final value.", `So on average the charge crosses at ${num(V / 2)} volts.`, `${num(Q)} × ${num(V / 2)} = ${num(U)} J.`],
            sense: like(U), proof: () => area((q) => q / C, 0, Q),
          };
        }
        return {
          question: `${thing} has a capacitance of ${cap} and is charged to ${num(V)} volts. How much energy does it hold?`,
          right: { value: U, why: `½ C V² = ½ × ${inF} × ${num(V)}² = ${num(U)} J.` },
          wrong: [
            { value: 2 * U, why: "The half is missing. The first bits of charge crossed at almost no voltage, and only the last at the full one.", mistake: "full-voltage", work: [`${inF} × ${num(V)}² = ${num(2 * U)} J`] },
            { value: 0.5 * C * V, why: "The voltage comes in squared: once for how much charge goes in, and once for how high it is lifted.", mistake: "grows-evenly", work: [`½ × ${inF} × ${num(V)} = ${num(0.5 * C * V)}`] },
            ...(small ? [{ value: U * 1e6, why: "The µ got lost. A microfarad is a millionth of a farad.", mistake: "prefix-slip", work: [`½ × ${num(shown)} × ${num(V)}² = ${num(U * 1e6)}`] }] : [{ value: C * V, why: "That is the charge in coulombs. For the energy each coulomb still has to be multiplied by the average voltage.", mistake: "stopped-early", work: [`${num(shown)} × ${num(V)} = ${num(C * V)} C`] }]),
          ],
          typed: { unit: "J", hint: `½ C V², with C = ${small ? `${num(shown)} × 10⁻⁶` : num(shown)} F.` },
          solution: ["You know C and V, so take ½ C V².", ...(small ? [`${cap} is ${num(C)} F.`] : []), `V² is ${num(V)} × ${num(V)} = ${num(V * V)}.`, `½ × ${num(C)} × ${num(V * V)} = ${num(U)} J.`],
          sense: like(U), proof: () => fill(C, V),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const low = round(V * r.pick([0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), 3), out = 0.5 * C * (V * V - low * low);
          return {
            question: `${thing} has ${cap}. While it is used, its voltage falls from ${num(V)} to ${num(low)} volts. How much energy has it given off?`,
            right: { value: out, why: `Before it held ½ C × ${num(V)}² = ${num(U)} J, and after it ½ C × ${num(low)}² = ${fine(0.5 * C * low * low)} J. The difference is ${fine(out)} J.` },
            wrong: [
              { value: 0.5 * C * (V - low) ** 2, why: "You squared the drop of the voltage. But the charge that leaves first leaves at the high voltage. Work out both energies, then subtract.", mistake: "grows-evenly", work: [`${num(V)} − ${num(low)} = ${num(V - low)} V`, `½ × ${inF} × ${num(V - low)}² = ${num(0.5 * C * (V - low) ** 2)} J`] },
              { value: 0.5 * C * low * low, why: "That is what is still in it. Asked is what has left.", mistake: "stopped-early", work: [`½ × ${inF} × ${num(low)}² = ${num(0.5 * C * low * low)} J`] },
              { value: U, why: `That would be all it had. But at ${num(low)} volts there is still energy left in it.`, mistake: "stopped-early", work: [`½ × ${inF} × ${num(V)}² = ${num(U)} J`] },
              { value: 2 * out, why: "The half is missing in both energies.", mistake: "full-voltage", work: [`${inF} × (${num(V)}² − ${num(low)}²) = ${num(2 * out)} J`] },
            ],
            typed: { unit: "J", hint: "How much energy does it hold at the first voltage, and how much at the second?" },
            solution: [`Before: ½ × ${inF} × ${num(V)}² = ${num(U)} J.`, `After: ½ × ${inF} × ${num(low)}² = ${fine(0.5 * C * low * low)} J.`, `Given off: ½ × ${inF} × (${num(V * V)} − ${num(low * low, 5)}) = ${fine(out)} J.`],
            sense: `At ${num(100 * (low / V))} percent of the voltage it still has ${num(100 * (low / V) ** 2)} percent of the energy.`,
            // The charge leaves bit by bit, each at the voltage of that moment.
            proof: () => area((q) => q / C, C * low, C * V),
          };
        }
        const want = U;
        return {
          question: `${thing} has ${cap}. It should hold ${num(want)} J. To how many volts must it be charged?`,
          right: { value: V, why: `From ½ C V² = U it follows that V² = 2 U / C = ${num(V * V)}, and the root is ${num(V)} volts.` },
          wrong: [
            { value: V / Math.SQRT2, why: "The half was left out. With U = C V² the voltage comes out too low, and the capacitor would hold only half of what you want.", mistake: "full-voltage", work: [`V² = ${num(want)} / ${num(C)} = ${fine(want / C)}`, `V = ${num(V / Math.SQRT2)} V`] },
            { value: V * V, why: "That is the square of the voltage. The root is still missing.", mistake: "stopped-early", work: [`2 × ${num(want)} / ${num(C)} = ${num(V * V)}`] },
            { value: V / 2, why: "You halved where the formula asks you to double. ½ C V² = U means C V² = 2 U.", mistake: "the-half", work: [`V² = ½ × ${num(want)} / ${num(C)} = ${num((V * V) / 4)}`, `V = ${num(V / 2)} V`] },
          ],
          typed: { unit: "V", hint: "Start from U = ½ C V² and free V, step by step." },
          solution: [`½ C V² = ${num(want)} J, so C V² = ${num(2 * want)} J.`, `Divide by C = ${num(C)} F: V² = ${num(V * V)}.`, `The root of it is ${num(V)}, so ${num(V)} volts.`],
          sense: `Put it back in: ½ × ${inF} × ${num(V)}² = ${num(want)} J.`,
          proof: () => solve((v) => fill(C, v) - want, 0.1, 5000),
        };
      }
      if (r.chance(0.6)) {
        const c1 = r.pick([10, 20, 30, 40, 50, 60, 100]), c2 = r.pick([10, 20, 30, 40, 50, 60, 100, 150]), v = r.pick([10, 12, 20, 30, 40, 50, 60]), q = c1 * v, before = (0.5 * c1 * v * v) / 1000, now = q / (c1 + c2), after = (0.5 * q * now) / 1000, who = r.pick(PEOPLE);
        return {
          question: `${who} charges a ${c1} µF capacitor to ${v} volts, takes it off the battery, and joins its two wires to those of an empty ${c2} µF capacitor. How much energy do the two hold together after that?`,
          right: { value: after, why: `The charge of ${num(q)} µC spreads over both. Together they are ${c1 + c2} µF, so the voltage drops to ${fine(now)} V, and ½ Q V = ${num(after)} mJ.` },
          wrong: [
            { value: before, why: "You kept the energy as it was. What cannot change here is the charge. Some of the energy turns into heat and a spark when the charge rushes over.", mistake: "wrong-fixed", work: [`½ × ${c1} × 10⁻⁶ × ${v}² = ${num(before * 1e-3)} J`] },
            { value: (0.5 * (c1 + c2) * v * v) / 1000, why: `You kept the ${v} volts. But no battery holds them any more, and the same charge now has to fill both.`, mistake: "wrong-fixed", work: [`½ × ${c1 + c2} × 10⁻⁶ × ${v}² = ${num(0.5 * (c1 + c2) * v * v * 1e-6)} J`] },
            { value: 2 * after, why: "The half is missing. A capacitor holds ½ Q V.", mistake: "full-voltage", work: [`${num(q)} µC × ${fine(now)} V = ${num(2 * after)} mJ`] },
            { value: (0.5 * c1 * now * now) / 1000, why: "That is what the first one still has. The second one has its share too.", mistake: "stopped-early", work: [`½ × ${c1} × 10⁻⁶ × ${fine(now)}² = ${num(0.5 * c1 * now * now * 1e-6)} J`] },
          ],
          typed: { unit: "mJ", hint: "Nothing is connected, so what cannot change? With that, find the new voltage, and then the energy." },
          solution: [
            `No battery is connected any more, so the charge stays: Q = ${c1} µF × ${v} V = ${num(q)} µC.`,
            `Joined together they have the same voltage and act like one capacitor of ${c1} + ${c2} = ${c1 + c2} µF.`,
            `The new voltage is ${num(q)} / ${c1 + c2} = ${fine(now)} V.`,
            `The energy is ½ × ${num(q)} µC × ${fine(now)} V = ${num(after * 1000)} µJ, which is ${num(after)} mJ.`,
          ],
          sense: `Before it was ${num(before)} mJ. The rest has turned into heat in the wires, however good they are.`,
          // Let the charge run over bit by bit. What is lost on the way is each bit times the difference of the two voltages.
          proof: () => {
            const Q = q * 1e-6, a = c1 * 1e-6, b = c2 * 1e-6, over = solve((x) => (Q - x) / a - x / b, 0, Q);
            return (fill(a, v) - area((x) => (Q - x) / a - x / b, 0, over)) * 1000;
          },
        };
      }
      if (thing.includes("clock")) return null;
      const [time, words] = small ? [r.pick(thing.includes("heart") ? [4, 5, 8, 10, 20] : [1, 2, 4, 5, 8, 10]) / 1000, "thousandths of a second"] : [r.pick(thing.includes("tram") ? [5, 10, 20] : [2, 4, 5]), "seconds"], P = U / time, shownTime = small ? time * 1000 : time;
      return {
        question: `${thing} has ${cap} and is charged to ${num(V)} volts. Then it is emptied completely in ${shownTime === 1 ? "one thousandth of a second" : `${shownTime} ${words}`}. How many watts does it give on average during that time? (A watt is a joule in each second.)`,
        right: { value: P, why: `It holds ½ × ${inF} × ${num(V)}² = ${num(U)} J. Divided by ${num(time)} s that is ${num(P)} W.` },
        wrong: [
          { value: 2 * P, why: "The half is missing. While it empties, the voltage falls to zero, so on average it is only half.", mistake: "full-voltage", work: [`${inF} × ${num(V)}² = ${num(2 * U)} J`, `${num(2 * U)} / ${num(time)} = ${num(2 * P)} W`] },
          { value: U, why: "That is the energy in joules. Watts say how much of it comes in each second.", mistake: "stopped-early", work: [`½ × ${inF} × ${num(V)}² = ${num(U)}`] },
          ...(small ? [{ value: U / shownTime, why: `The time is in thousandths of a second. You divided by ${shownTime === 1 ? "one whole second" : `${shownTime} whole seconds`}.`, mistake: "prefix-slip", work: [`${num(U)} / ${shownTime} = ${num(U / shownTime)}`] }] : [{ value: U * time, why: "You multiplied by the time. The longer it takes, the less comes in each second.", mistake: "grows-evenly", work: [`${num(U)} × ${num(time)} = ${num(U * time)}`] }]),
        ],
        typed: { unit: "W", hint: "First the energy, ½ C V². Then share it out over the time, in seconds." },
        solution: [`The energy is ½ × ${inF} × ${num(V)}² = ${num(U)} J.`, `It comes out in ${num(time)} s.`, `Watts are joules in each second: ${num(U)} / ${num(time)} = ${num(P)} W.`],
        sense: P > 3700 ? "That is more than a wall socket can give. A capacitor cannot store much, but it can let go of it very fast." : P > 500 ? "A kettle takes about 2,000 W, for comparison. The capacitor gives this only for a moment." : "A bright lamp takes about 10 W, for comparison. The capacitor gives this only for a moment.",
        proof: () => { let left = C * V, given = 0; const bit = left / 2000; for (let i = 0; i < 2000; i++) { given += bit * ((left - bit / 2) / C); left -= bit; } return given / time; },
      };
    },
  },
  {
    id: "plates", name: "The force from a tiny movement",
    spot: "Two charged plates, or any charged machine, pull on each other. You know the energy or the field and want the force, or the work of pulling them apart. No battery is connected.",
    teach: [
      "A cart stands on a hilly road, in fog. How hard does gravity push it along? You need not see anything. Roll it one meter and see how much its energy has changed. If it lost 50 joules, the push was 50 newtons. Energy change divided by distance is force. That is all there is to it.",
      "Do the same with two charged plates that hang on nothing. Pull them apart by a millimeter. No charge can leave, so the field stays as strong as it was, and now it fills one more millimeter of space. The energy has grown, and you paid for it. So the plates pull on each other, and with the same force at every gap.",
      "How hard? Half of charge times field, ½ Q E. Half, because each plate makes only half of the field between them, and no plate can pull on itself.",
      "The trick works for shapes that nobody could calculate. Measure the capacitance in two positions, work out ½ Q² / C for both, and divide the difference by the distance.",
    ],
    see: {
      demo: { plot: "slabpull" },
      guess: "Two charged plates hang on nothing. A slab of plastic slides in between them, and the graph shows the energy that is left. (Plastic raises the capacitance. Why it does comes in a later lesson.) Is the slab pulled in or pushed out? And where is the pull stronger, at 0 or at 10 cm?",
      saw: "The energy falls, so the field does work and pulls the slab in. In the first centimeter it falls by 8 millionths of a joule. Divided by 0.01 m that is about 0.8 mN, close to the 0.89 mN that is written below. At 10 cm the curve is much flatter, and the pull is only 0.22 mN. The steeper the energy, the stronger the force.",
    },
    plan: [
      "Is anything connected? If not, the charge Q stays. Then use ½ Q² / C, or ½ Q E for two plates.",
      "For the force on a plate take only the field that the other plate makes, half of E.",
      "For the work, take the energy after minus the energy before.",
      "For a force from two measured positions, divide the change of energy by the distance.",
      "Check the direction: the force always points toward less energy.",
    ],
    say: {
      ask: "You pull two charged plates apart in empty space. Nothing gets hotter, nothing moves faster. Where did your work go?",
      points: ["The plates attract, so pulling them apart takes work", "The charge stays, so the field between them stays as strong", "The field now fills more space", "The new space holds the energy you put in"],
      model: "The plates carry opposite charges, so they hold on to each other, and I have to work to part them. No charge can leave, so the field between them stays just as strong. But now there is more space with field in it, and each cubic meter of field holds energy. That new piece of field is where my work is. If I let go, I get it back.",
    },
    step: "The pull between two plates",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const E = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5]), Q = r.pick([0.4, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].filter((q) => q <= 7 * E)), F = 0.5 * Q * E, plates = r.pick(["Two large metal plates", "Two sheets of metal foil", "The two plates of a big capacitor", "Two flat metal trays, face to face,"]);
        if (r.chance(0.3)) {
          const k = r.pick([2, 3, 4, 5, 10]), wider = r.pick([2, 3, 4, 5]), f0 = r.pick([2, 3, 5, 6, 8, 10, 12, 20]), charge = r.chance(0.6);
          return {
            question: `${plates} carry opposite charges and pull on each other with ${f0} mN. ${charge ? `Then ${times(k)} as much charge is put on each, and the gap stays as it is` : `Then the gap is made ${times(wider)} as wide, and nothing is connected to them`}. How hard do they pull now? (The gap stays small compared with the plates.)`,
            right: charge ? { value: f0 * k * k, why: `The pull is ½ Q E. Both the charge and the field become ${times(k)} as large, so the pull becomes ${k * k} times as large: ${num(f0 * k * k)} mN.` } : { value: f0, why: "The charge stays, and with it the field. So half of charge times field stays as it was." },
            wrong: charge
              ? [
                { value: f0 * k, why: `You let the charge grow and kept the field. But the field is made by the charge, and it grows ${k} times too.`, mistake: "wrong-fixed", work: [`${f0} × ${k} = ${num(f0 * k)} mN`] },
                { value: f0 * k ** 3, why: "Charge and field grow, and that is two factors. There is no third.", mistake: "grows-evenly", work: [`${f0} × ${num(k ** 3)} = ${num(f0 * k ** 3)} mN`] },
              ]
              : [
                { value: f0 / (wider * wider), why: "That is the rule for two small charges. Two wide plates are different: their field does not get weaker with the distance, so it stays, and the pull with it.", mistake: "wrong-fixed", work: [`${f0} / ${wider}² = ${num(f0 / (wider * wider))} mN`] },
                { value: f0 / wider, why: "You kept the voltage and let the field fade. But no battery holds the voltage. The charge stays, and so does the field.", mistake: "wrong-fixed", work: [`${f0} / ${wider} = ${num(f0 / wider)} mN`] },
                { value: f0 * wider, why: "The energy grows like that. The force is how much it grows for each millimeter, and that stays the same.", mistake: "stopped-early", work: [`${f0} × ${wider} = ${num(f0 * wider)} mN`] },
              ],
            typed: { unit: "mN", hint: "The pull is ½ Q E, and E is the charge on each square meter over ε₀. What has changed?" },
            solution: charge
              ? ["The pull is half of charge times field, ½ Q E.", `The field is the charge on each square meter over ε₀. So ${times(k)} the charge also makes ${times(k)} the field.`, `${k} × ${k} = ${k * k}, and ${f0} × ${k * k} = ${num(f0 * k * k)} mN.`]
              : ["Nothing is connected, so the charge stays.", "The field between wide plates is the charge on each square meter over ε₀. The gap is not in it, so it stays as well.", `So the pull ½ Q E stays at ${f0} mN.`],
            sense: charge ? "More charge that pulls, and more charge that is pulled. Both count." : "That is why the energy grows evenly with the gap: each further millimeter costs the same work.",
            // How fast ½ Q² x / (ε₀ A) grows with the gap, before and after, in units of the first charge.
            proof: () => { const q = charge ? k : 1, x = charge ? 1 : wider; return (f0 * slope((y) => 0.5 * q * q * y, x, 1e-4)) / slope((y) => 0.5 * y, 1, 1e-4); },
          };
        }
        if (r.chance(0.35)) return {
          question: `${plates} carry opposite charges and hang on nothing. The field between them is ${num(E)} million volts per meter, and they pull on each other with ${num(F)} N. How much charge is on each of them? Give it in µC, millionths of a coulomb.`,
          right: { value: Q, why: `The pull is half of charge times field, so Q = 2 × ${num(F)} / (${num(E)} × 10⁶) = ${num(Q)} × 10⁻⁶ C.` },
          wrong: [
            { value: Q / 2, why: "You used the full field for the pull. Half of that field is made by the plate itself, and it cannot pull itself.", mistake: "own-field", work: [`${num(F)} / ${num(E)} = ${num(Q / 2)}`] },
            { value: Q / 4, why: "The half went in the wrong way around. The pull is ½ Q E, so Q is twice the pull divided by the field.", mistake: "the-half", work: [`½ × ${num(F)} / ${num(E)} = ${num(Q / 4)}`] },
            { value: 2 * F * E, why: "You multiplied by the field. A stronger field would need less charge for the same pull.", mistake: "grows-evenly", work: [`2 × ${num(F)} × ${num(E)} = ${num(2 * F * E)}`] },
          ],
          typed: { unit: "µC", hint: "The pull is half of charge times field. Which charge gives this pull?" },
          solution: ["Each plate feels only the field of the other one, and that is half of the field between them.", `So F = ½ Q E, and Q = 2 F / E.`, `2 × ${num(F)} / (${num(E)} × 10⁶) = ${num(Q)} × 10⁻⁶ C, which is ${num(Q)} µC.`],
          sense: `Each square meter carries ε₀ E, here ${num(8.85 * E)} µC. So the plates have ${num(Q / (8.85 * E), 2)} m². A sheet of writing paper has 0.06.`,
          proof: () => solve((q) => slope((x) => (0.5 * (q * 1e-6) ** 2 * x) / (q * 1e-6 / (E * 1e6)), 0.01, 1e-4) - F, 0.01, 50),
        };
        return {
          question: `${plates} carry +${num(Q)} µC and −${num(Q)} µC. The field between them is ${num(E)} million volts per meter. How hard does one pull on the other?`,
          right: { value: F, why: `Half of charge times field: ½ × ${num(Q)} × 10⁻⁶ × ${num(E)} × 10⁶ = ${num(F)} N.` },
          wrong: [
            { value: 2 * F, why: "You used the whole field between the plates. Half of it is made by the plate itself, and no charge pulls itself.", mistake: "own-field", work: [`${num(Q)} × 10⁻⁶ × ${num(E)} × 10⁶ = ${num(2 * F)} N`] },
            { value: 4 * F, why: "You counted the charges of both plates. The force on one plate is its own charge times the field that the other one makes.", mistake: "own-field", work: [`${num(2 * Q)} × 10⁻⁶ × ${num(E)} × 10⁶ = ${num(4 * F)} N`] },
            { value: F / 2, why: "You took the half twice. The field of one plate is half of E, and with that the half is done.", mistake: "the-half", work: [`½ × ½ × ${num(Q)} × ${num(E)} = ${num(F / 2)} N`] },
          ],
          typed: { unit: "N", hint: "Which part of the field does a plate feel? It cannot pull on itself." },
          solution: ["Between the plates the fields of both add up. Each makes half.", `A plate feels only the half of the other one: ½ × ${num(E)} × 10⁶ = ${num(E * 5e5)} volts per meter.`, `Force is charge times field: ${num(Q)} × 10⁻⁶ × ${num(E * 5e5)} = ${num(F)} N.`],
          sense: `That is like the weight of ${num((F / g) * 1000, 2)} grams.`,
          // The energy ½ Q² x / (ε₀ A) of plates that give this field, and how fast it grows with the gap.
          proof: () => { const q = Q * 1e-6, eA = q / (E * 1e6); return slope((x) => (0.5 * q * q * x) / eA, 0.01, 1e-4); },
        };
      }
      if (level === 2) {
        const U = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), gap = r.pick([1, 2, 4, 5]), k = r.pick([1.5, 2, 2.5, 3, 4, 5]), to = gap * k, ask = r.pick(["energy", "work", "volts"] as const), V = r.pick([200, 300, 400, 500, 600, 800, 1000]);
        const start = `Two charged metal plates are ${gap} mm apart and are not connected to anything.`;
        if (ask === "volts") return {
          question: `${start} The voltage between them is ${num(V)} volts. ${who} pulls them apart until the gap is ${num(to)} mm. What is the voltage now?`,
          right: { value: V * k, why: `The charge stays, so the field stays. The voltage is field times gap, and the gap is ${times(k)} as wide: ${num(V)} × ${num(k)} = ${num(V * k)} V.` },
          wrong: [
            { value: V, why: "Nothing holds the voltage here, for there is no battery. What cannot change is the charge.", mistake: "wrong-fixed", work: [`still ${num(V)} V`] },
            { value: V / k, why: "The capacitance gets smaller. But with the same charge a smaller capacitance means more volts, for V = Q / C.", mistake: "wrong-fixed", work: [`${num(V)} / ${num(k)} = ${num(V / k)} V`] },
            { value: V * k * k, why: "The voltage goes in step with the gap, not with its square.", mistake: "grows-evenly", work: [`${num(V)} × ${num(k)}² = ${num(V * k * k)} V`] },
          ],
          typed: { unit: "V", hint: "What cannot change when nothing is connected? What does that mean for the field, and then for the voltage?" },
          solution: ["Nothing is connected, so the charge on the plates stays.", "The field is the charge on each square meter over ε₀. So the field stays as well.", `Voltage is field times gap. The gap grows from ${gap} to ${num(to)} mm, ${times(k)} as wide.`, `${num(V)} × ${num(k)} = ${num(V * k)} V.`],
          sense: "The voltage has gone up, and it was you who paid for it by pulling.",
          proof: () => { const field = V / (gap / 1000); return area(() => field, 0, to / 1000); },
        };
        const after = U * k, work = after - U, value = ask === "energy" ? after : work;
        return {
          question: `${start} They hold ${U} mJ of electric energy. ${who} pulls them apart until the gap is ${num(to)} mm. ${ask === "energy" ? "How much energy do they hold now?" : `How much work does ${who} do?`}`,
          right: { value, why: `The charge stays, and ½ Q² / C grows in step with the gap: ${U} × ${num(k)} = ${num(after)} mJ.${ask === "work" ? ` Of these ${num(after)} − ${U} = ${num(work)} mJ are new.` : ""}` },
          wrong: [
            ...(ask === "energy" ? [{ value: work, why: `That is what ${who} has put in. The ${U} mJ from before are still there too.`, mistake: "stopped-early", work: [`${num(after)} − ${U} = ${num(work)} mJ`] }] : [{ value: after, why: `That is all the energy at the end. ${U} mJ of it were there before.`, mistake: "stopped-early", work: [`${U} × ${num(k)} = ${num(after)} mJ`] }]),
            { value: ask === "energy" ? U / k : U - U / k, why: "You used ½ C V² and let V stay. With nothing connected, it is the charge that stays, and the voltage rises.", mistake: "wrong-fixed", work: [`C is ${smaller(k)}, ${U} / ${num(k)} = ${num(U / k)} mJ`, ...(ask === "work" ? [`${U} − ${num(U / k)} = ${num(U - U / k)} mJ`] : [])] },
            { value: ask === "energy" ? U * k * k : U * k * k - U, why: "The energy goes in step with the gap. Neither the charge nor the field has changed, so nothing comes in squared.", mistake: "grows-evenly", work: [`${U} × ${num(k)}² = ${num(U * k * k)} mJ`, ...(ask === "work" ? [`${num(U * k * k)} − ${U} = ${num(U * k * k - U)} mJ`] : [])] },
          ],
          typed: { unit: "mJ", hint: "The charge cannot leave. Which of the three forms of the energy has the charge in it, and how does the capacitance change?" },
          solution: [
            "Nothing is connected, so the charge stays. Take the form ½ Q² / C.",
            `The gap becomes ${times(k)} as wide, so the capacitance ε₀ A / x becomes ${smaller(k)}.`,
            `The energy becomes ${times(k)} as large: ${U} × ${num(k)} = ${num(after)} mJ.`,
            ...(ask === "work" ? [`Before there were ${U} mJ. ${who} has put in the difference, ${num(after)} − ${U} = ${num(work)} mJ.`] : []),
          ],
          sense: "The plates attract, so pulling them apart must cost work, and the energy must go up.",
          proof: () => { const pull = U / gap, done = area(() => pull, gap, to); return ask === "energy" ? U + done : done; },
        };
      }
      if (r.chance(0.5)) {
        const Q = r.pick([100, 150, 200, 250, 300, 400]), [c1, c2] = r.pick([[100, 80], [120, 100], [150, 120], [200, 160], [250, 200], [60, 50], [90, 75]] as const), dx = r.pick([0.5, 1, 2, 4]);
        const energy = (c: number) => (0.5 * Q * Q) / c, dU = energy(c2) - energy(c1), F = dU / dx, V = (Q * 1000) / c1;
        const machine = r.pick(["An odd-shaped machine has two charged metal parts, and one of them can slide", "Two charged metal combs, their teeth between each other, can be pulled apart", "A charged brass bowl has a brass ball hanging in it, which can be lifted out", "A charged metal rod stands in a metal pipe and can be drawn out"]);
        return {
          question: `${machine}. Nobody can work out the field by hand, but the capacitance can be measured: it is ${c1} pF now, and ${c2} pF after a movement of ${num(dx)} mm. (pF is 10⁻¹² F.) The charge on each part is ${Q} nC, and nothing is connected. How large is the average force along the way, in mN?`,
          right: { value: F, why: `The energy ½ Q² / C grows from ${fine(energy(c1))} to ${fine(energy(c2))} µJ. The difference of ${fine(dU)} µJ over ${num(dx)} mm is a force of ${num(F)} mN.` },
          wrong: [
            { value: (0.5 * V * V * (c1 - c2) * 1e-6) / dx, why: `You used ½ C V² with the ${fine(V)} volts of the start. But nothing holds the voltage here. The charge stays, and the voltage rises.`, mistake: "wrong-fixed", work: [`½ × ${fine(V)}² × ${c1 - c2} × 10⁻¹² = ${fine(0.5 * V * V * (c1 - c2) * 1e-12)} J`, `Divided by ${num(dx / 1000)} m: ${num((0.5 * V * V * (c1 - c2) * 1e-12 * 1000) / dx)} N`] },
            { value: 2 * F, why: "The half is missing. The energy of a capacitor is ½ Q² / C.", mistake: "full-voltage", work: [`Q² / C changes by ${fine(2 * dU)} µJ`, `${fine(2 * dU)} / ${num(dx)} = ${num(2 * F)} mN`] },
            { value: dU, why: "That is the change of the energy, in µJ. Divide it by the distance to get the force.", mistake: "stopped-early", work: [`${fine(energy(c2))} − ${fine(energy(c1))} = ${fine(dU)}`] },
            { value: energy(c2) / dx, why: "You divided the whole energy by the distance. Only the change of the energy tells about the force.", mistake: "stopped-early", work: [`${fine(energy(c2))} / ${num(dx)} = ${num(energy(c2) / dx)}`] },
          ],
          typed: { unit: "mN", hint: "The charge stays, so take ½ Q² / C, before and after. Then change of energy divided by distance. µJ per mm is mN." },
          solution: [
            "Nothing is connected, so the charge stays, and the energy is ½ Q² / C.",
            `Before: ½ × (${Q} × 10⁻⁹)² / (${c1} × 10⁻¹²) = ${fine(energy(c1) * 1e-6)} J, or ${fine(energy(c1))} µJ.`,
            `After: ½ × (${Q} × 10⁻⁹)² / (${c2} × 10⁻¹²) = ${fine(energy(c2) * 1e-6)} J, or ${fine(energy(c2))} µJ.`,
            `The energy grows by ${fine(dU)} µJ over ${num(dx)} mm.`,
            `Force is change of energy over distance: ${fine(dU * 1e-6)} / ${num(dx / 1000)} = ${num(F / 1000)} N, which is ${num(F)} mN.`,
          ],
          sense: "The energy grows as the parts move away, so the force pulls them back together. Forces point toward less energy.",
          // The charge meets a voltage that has risen by Q/C₂ − Q/C₁. Fill both capacitors bit by bit and compare.
          proof: () => { const q = Q * 1e-9, f = (c: number) => fill(c * 1e-12, q / (c * 1e-12)); return ((f(c2) - f(c1)) / (dx * 1e-3)) * 1000; },
        };
      }
      const A = r.pick([0.01, 0.02, 0.03, 0.04, 0.05]), d = r.pick([2, 3, 4, 5, 6, 8]), m = r.pick([0.2, 0.5, 1, 2, 3, 5]), F = (m / 1000) * g, V = (d / 1000) * Math.sqrt((2 * F) / (E0 * A)), field = V / (d / 1000);
      if (field > 2.2e6 || V > 10000) return null;
      return {
        question: `${who} builds a balance that weighs volts. A level metal plate of ${num(A)} m² hangs from one arm, ${d} mm above a fixed plate of the same size. A voltage between the plates pulls the upper one down just as hard as a weight of ${num(m)} g pulls on the other arm. How many volts are there? Take ε₀ = 8.85 × 10⁻¹².`,
        right: { value: V, why: `The pull on the plate is ½ ε₀ E² A. It must be ${num(m / 1000)} × 9.8 = ${num(F)} N, so E = ${fine(field)} volts per meter, and over ${d} mm that makes ${num(V)} V.` },
        wrong: [
          { value: V / Math.SQRT2, why: "You took charge times the whole field, Q E. The plate feels only the half of the field that the other plate makes.", mistake: "own-field", work: [`E² = F / (ε₀ A) = ${fine(F / (E0 * A))}`, `E × ${num(d / 1000)} = ${num(V / Math.SQRT2)} V`] },
          { value: V * Math.sqrt(1000), why: `You put the ${num(m)} g into the formula as kilograms.`, mistake: "prefix-slip", work: [`F = ${num(m)} × 9.8 = ${num(m * g)} N`, `V = ${num(V * Math.sqrt(1000))} V`] },
          { value: V / Math.sqrt(g), why: `You used the mass of ${num(m)} g as a force. A weight is mass times 9.8.`, mistake: "stopped-early", work: [`F = ${num(m / 1000)}`, `V = ${num(V / Math.sqrt(g))} V`] },
        ],
        typed: { unit: "V", hint: "The pull is ½ Q E with Q = ε₀ E A, so ½ ε₀ E² A. Set it equal to the weight, find E, and then the voltage across the gap." },
        solution: [
          `The weight pulls with ${num(m / 1000)} × 9.8 = ${num(F)} N. The plate must be pulled just as hard.`,
          "The pull on a plate is ½ Q E, and its charge is Q = ε₀ E A. So F = ½ ε₀ E² A.",
          `E² = 2 F / (ε₀ A) = 2 × ${num(F)} / (8.85 × 10⁻¹² × ${num(A)}) = ${fine(field * field)}.`,
          `E = ${fine(field)} volts per meter.`,
          `Over ${d} mm that is ${fine(field)} × ${num(d / 1000)} = ${num(V)} V.`,
        ],
        sense: "So many volts for the weight of a paper clip or a coin. Lord Kelvin measured voltages with such a balance, and all it needs is a ruler and a set of weights.",
        // The energy of plates with the charge of v volts, and how fast it grows with the gap.
        proof: () => solve((v) => slope((x) => (0.5 * ((v * E0 * A) / (d / 1000)) ** 2 * x) / (E0 * A), d / 1000, 1e-6) - F, 1, 20000),
      };
    },
  },
  {
    id: "battery", name: "Count the battery too",
    spot: "Something electric moves while a battery is connected, or the voltage is held fixed: plates on a battery, a voltmeter with moving blades, a touch screen.",
    teach: [
      "You push a child on a swing and at the same time someone else pulls. Look only at the child's speed, and you will never find out how much work you did. With a battery it is the same. There are always two who put energy in or take it out: the battery, and whatever moves the plates.",
      "Take numbers. A battery of 10 volts, and plates that draw together until the capacitance has grown by 1 farad (a huge one, for easy numbers). For that, 10 coulombs more must go onto the plates, and the battery lifts each through 10 volts: it gives 100 joules. The capacitor has gained ½ × 1 × 10² = 50 joules. The other 50 did the work of drawing the plates together.",
      "It is always half and half. That is why the force is ½ V² times the growth of the capacitance for each meter. Pull the plates apart instead, and everything runs backward: your work and the energy that the capacitor loses both go into the battery.",
      "V stands there squared. So the force does not care about the sign of the voltage, and three times the voltage gives nine times the force.",
    ],
    see: {
      demo: { plot: "capacitor" },
      guess: "Set 500 µF and 10 V, as if a battery held it, and read off charge and energy. Now something is pulled in, and the capacitance grows to 600 µF. The battery keeps the 10 V. Guess first: how much charge does it send, how much energy does that cost it, and how much more does the capacitor hold?",
      saw: "The charge goes from 5.0 to 6.0 mC. The battery moved this 1 mC through 10 V, so it gave 10 mJ. But the capacitor went only from 25.0 to 30.0 mJ, 5 more. The other 5 mJ are not on the graph. They did the work of pulling the thing in. Half and half, at every voltage.",
    },
    plan: [
      "Ask what is held fixed. Battery connected: V. Nothing connected: Q.",
      "Find by how much the capacitance changes, dC.",
      "The battery gives V² dC, the capacitor gains ½ V² dC, and the force does work of ½ V² dC. If C gets smaller, all three turn around.",
      "For the force divide ½ V² dC by the distance dx.",
      "If only the voltage changes, square its factor.",
    ],
    say: {
      ask: "You pull apart two plates that hang on a battery. You work, and yet the capacitor ends up with less energy. Where did it all go?",
      points: ["The capacitance falls while the voltage stays", "So charge has to leave the plates", "It is pushed back through the battery, against its voltage", "The battery gains your work and what the capacitor lost"],
      model: "When I pull the plates apart, the capacitance falls. The battery holds the voltage, so there is too much charge on the plates now, and some of it is pushed back into the battery. That charges the battery. It gets the work I did, and also the energy that the capacitor lost. Nothing is missing. I only have to look at all three of us.",
    },
    step: "Count the battery too",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.6)) {
          const [phrase, noun, from] = r.pick([["the blades of an old voltmeter are twisted", "twist", [40, 50, 60, 80, 100, 120, 150, 200]], ["the plates of a capacitor pull on each other", "pull", [10, 20, 30, 40, 50, 60, 80, 100]], ["the two combs of a tiny motion sensor pull on each other", "pull", [1.5, 2, 3, 4, 5]], ["the thin foil of a loudspeaker is pulled toward a metal plate", "pull", [100, 150, 200, 250, 300]]] as const), v1 = r.pick(from), k = r.pick([2, 3, 4, 5, 6, 10]), thing = [phrase, noun] as const;
          if (r.chance(0.4)) return {
            question: `At ${v1} volts ${thing[0]} with a certain strength. The voltage is changed, and in the same position the ${thing[1]} is ${k * k} times as strong. What is the voltage now?`,
            right: { value: v1 * k, why: `The ${thing[1]} goes with the square of the voltage. ${k * k} is ${k} squared, so the voltage is ${times(k)} as large: ${num(v1 * k)} V.` },
            wrong: [
              { value: v1 * k * k, why: `You let the ${thing[1]} grow evenly with the voltage. It goes with the square, so much less voltage is enough.`, mistake: "grows-evenly", work: [`${v1} × ${k * k} = ${num(v1 * k * k)} V`] },
              { value: k, why: `${k} is the factor. The question asks for the voltage.`, mistake: "stopped-early", work: [`√${k * k} = ${k}`] },
              { value: (v1 * k * k) / 2, why: `Half of ${k * k} is not its root. Which number, times itself, gives ${k * k}?`, mistake: "grows-evenly", work: [`${v1} × ${num((k * k) / 2)} = ${num((v1 * k * k) / 2)} V`] },
            ],
            typed: { unit: "V", hint: `The force is ½ V² times something that stays. Which factor for V gives ${k * k} for V²?` },
            solution: ["In the same position only the voltage has changed, and it comes in squared.", `The square has grown by ${k * k}, so the voltage has grown by √${k * k} = ${k}.`, `${v1} × ${k} = ${num(v1 * k)} V.`],
            sense: "More charge on both sides, and each pulls on the other. That is why it grows so fast.",
            proof: () => solve((v) => fill(1, v) / fill(1, v1) - k * k, 1, 5000),
          };
          return {
            question: `At ${v1} volts ${thing[0]} with a certain strength. How many times as strong is the ${thing[1]} at ${num(v1 * k)} volts, in the same position?`,
            right: { value: k * k, why: `The voltage is ${times(k)} as large, and it comes in squared: ${k} × ${k} = ${k * k}.` },
            wrong: [
              { value: k, why: `You let it grow evenly. But ${times(k)} the voltage brings ${times(k)} the charge onto each side, and both count.`, mistake: "grows-evenly", work: [`${num(v1 * k)} / ${v1} = ${k}`] },
              { value: 2 * k, why: `Squaring means ${k} times ${k}, not 2 times ${k}.`, mistake: "grows-evenly", work: [`2 × ${k} = ${2 * k}`] },
              { value: k ** 3, why: "There is one square in it, no cube. The position has not changed, so nothing else counts.", mistake: "grows-evenly", work: [`${k} × ${k} × ${k} = ${num(k ** 3)}`] },
            ],
            typed: { unit: "times", hint: "How often does the voltage stand in ½ V² dC/dx?" },
            solution: [`${num(v1 * k)} is ${times(k)} ${v1}.`, `The force goes with V². So it is ${k} × ${k} = ${k * k} times as strong.`],
            sense: "A square does not care about the sign. Swap the two wires, and the force is the same.",
            proof: () => fill(1, v1 * k) / fill(1, v1),
          };
        }
        const [story, volts] = r.pick([["Two metal plates hang on", [9, 12, 24, 50, 100, 200]], ["The two parts of a pressure sensor are connected to", [3, 5, 9, 12, 24]], ["A tuning capacitor with movable blades hangs on", [9, 12, 24, 50, 100]]] as const), V = r.pick(volts), c1 = r.pick([40, 50, 60, 80, 100, 120, 200]), dC = r.pick([5, 10, 15, 20, 25, 30, 40, 60]);
        return {
          question: `${story} a battery of ${V} volts. As they move, the capacitance grows from ${c1} to ${c1 + dC} pF. (pF is 10⁻¹² F.) How much charge does the battery send onto the plates? Give it in pC, which is 10⁻¹² C.`,
          right: { value: V * dC, why: `The charge is C V, and V stays. So it grows by ${V} × ${dC} = ${num(V * dC)} pC.` },
          wrong: [
            { value: V * (c1 + dC), why: `That is all the charge on the plates at the end. ${num(V * c1)} pC of it were there before.`, mistake: "stopped-early", work: [`${V} × ${c1 + dC} = ${num(V * (c1 + dC))} pC`] },
            { value: 0.5 * V * V * dC, why: "That is what the energy of the capacitor grows by. The charge has only one V in it.", mistake: "stopped-early", work: [`½ × ${V}² × ${dC} = ${num(0.5 * V * V * dC)}`] },
            { value: 0.5 * V * dC, why: "No half here. The half belongs to the energy. The charge is C V, all of it.", mistake: "the-half", work: [`½ × ${V} × ${dC} = ${num(0.5 * V * dC)} pC`] },
          ],
          typed: { unit: "pC", hint: "What stays fixed while the battery is connected? The charge is C V, before and after." },
          solution: [`The battery holds the voltage at ${V} V.`, `Before, the charge was ${c1} × ${V} = ${num(c1 * V)} pC. After, it is ${c1 + dC} × ${V} = ${num((c1 + dC) * V)} pC.`, `The difference has come out of the battery: ${num(V * dC)} pC.`],
          sense: "More capacitance at the same voltage takes more charge. Such a small current is how a sensor notices a movement.",
          proof: () => solve((q) => (c1 * V + q) / (c1 + dC) - V, 0, 1e6),
        };
      }
      if (level === 2) {
        const V = r.pick([100, 200, 300, 400, 500, 1000]), low = r.pick([50, 60, 80, 100, 150, 200]), dC = r.pick([10, 20, 30, 40, 50, 80, 100]), closer = r.chance(0.5), full = V * V * dC * 1e-6, half = full / 2, high = low + dC;
        const ask = r.pick(["battery", "hand", "capacitor"] as const), value = ask === "battery" ? full : half;
        const [from, to] = closer ? [low, high] : [high, low], held = (c: number) => 0.5 * c * V * V * 1e-6;
        const question = closer
          ? { battery: "How much energy does the battery give?", hand: "How much work does the pull of the plates do?", capacitor: "How much energy does the capacitor gain?" }[ask]
          : { battery: "How much energy does the battery get back?", hand: `How much work does ${who} do?`, capacitor: "How much energy does the capacitor lose?" }[ask];
        const wrong: Made["wrong"] = ask === "battery"
          ? [
            { value: half, why: `That is what the capacitor ${closer ? "gains. The supply also pays for the work that the plates do" : "loses. The work that was done on the plates goes into the supply as well"}.`, mistake: "battery-left-out", work: [`½ × ${num(V)}² × ${dC} × 10⁻¹² = ${num(half * 1e-6)} J`] },
            { value: held(to), why: "That is all the energy in the capacitor at the end. The supply deals only with the charge that moves now.", mistake: "stopped-early", work: [`½ × ${to} × 10⁻¹² × ${num(V)}² = ${num(held(to) * 1e-6)} J`] },
          ]
          : ask === "hand"
            ? [
              { value: full, why: `That is what the supply ${closer ? "gives. Half of it stays in the capacitor" : "gets back. Half of that came out of the capacitor"}.`, mistake: "battery-left-out", work: [`${num(V)}² × ${dC} × 10⁻¹² = ${num(full * 1e-6)} J`] },
              { value: held(to), why: `That is what the capacitor holds at the end. The work has to do with the change.`, mistake: "stopped-early", work: [`½ × ${to} × 10⁻¹² × ${num(V)}² = ${num(held(to) * 1e-6)} J`] },
              { value: half / 2, why: "One half is enough. It is in ½ V² dC already.", mistake: "the-half", work: [`½ × ½ × ${num(V)}² × ${dC} × 10⁻¹² = ${num((half / 2) * 1e-6)} J`] },
            ]
            : [
              { value: full, why: "You left out the half. That is what the supply deals with. The capacitor has only half of it.", mistake: "battery-left-out", work: [`${num(V)}² × ${dC} × 10⁻¹² = ${num(full * 1e-6)} J`] },
              { value: held(to), why: "That is what it holds at the end. The question is by how much that has changed.", mistake: "stopped-early", work: [`½ × ${to} × 10⁻¹² × ${num(V)}² = ${num(held(to) * 1e-6)} J`] },
              { value: half / V, why: "The voltage comes in squared.", mistake: "grows-evenly", work: [`½ × ${dC} × 10⁻¹² × ${num(V)} = ${num((half / V) * 1e-6)}`] },
            ];
        return {
          question: `Two plates stay connected to a supply that holds them at ${num(V)} volts. ${closer ? `Their own pull draws them closer together` : `${who} pulls them apart`}, and the capacitance goes from ${from} to ${to} pF. (pF is 10⁻¹² F.) ${question.replace("battery", "supply")} Give it in µJ.`,
          right: { value, why: `The capacitance changes by ${dC} pF. The supply deals with V² dC = ${num(full)} µJ, the capacitor with half of it, and the moving plates with the other half.` },
          wrong, typed: { unit: "µJ", hint: "The voltage is fixed. Which charge moves, V dC? What is that times V? And who gets which half?" },
          solution: [
            `The voltage stays, and the capacitance changes by ${dC} pF. So a charge of V dC = ${num(V)} × ${dC} × 10⁻¹² = ${num(V * dC * 1e-12)} C ${closer ? "comes out of" : "goes back into"} the supply.`,
            `The supply ${closer ? "gives" : "gets"} charge times voltage: ${num(V * dC * 1e-12)} × ${num(V)} = ${num(full * 1e-6)} J, or ${num(full)} µJ.`,
            `The capacitor ${closer ? "gains" : "loses"} ½ V² dC = ${num(half)} µJ.`,
            closer ? `The rest, ${num(full)} − ${num(half)} = ${num(half)} µJ, is the work that the pull does.` : `The rest, ${num(full)} − ${num(half)} = ${num(half)} µJ, is the work that ${who} has done.`,
          ],
          sense: closer ? "What the supply gives must turn up somewhere: half in the capacitor, half in the motion." : "The supply gets both, the work of the hand and what the capacitor loses. Nothing is missing.",
          // Follow the plates: force at each gap times the small step, and the charge that has to move.
          proof: () => {
            const eA = 1, gapOf = (c: number) => eA / (c * 1e-12), done = Math.abs(area((x) => (0.5 * V * V * eA) / (x * x), gapOf(high), gapOf(low))) * 1e6;
            if (ask === "hand") return done;
            const change = Math.abs(fill(to * 1e-12, V) - fill(from * 1e-12, V)) * 1e6;
            return ask === "capacitor" ? change : done + change;
          },
        };
      }
      if (r.chance(0.55)) {
        const [thing, V, slopeC, unitIn, unitOut, F] = (() => {
          if (r.chance(0.5)) { const v = r.pick([500, 800, 1000, 1500, 2000]), s = r.pick([1, 2, 3, 4, 5, 8]); return [r.pick(["A metal plate slides sideways between two fixed plates", "A metal rod is drawn into a metal pipe", "The movable plate of a loudspeaker for high notes sits near a fixed one", "A set of metal blades slides between fixed ones"]), v, s, "mm", "mN", 0.5 * v * v * s * 1e-9 * 1e3] as const; }
          const v = r.pick([5, 10, 15, 20, 30]), s = r.pick([0.01, 0.02, 0.04, 0.05, 0.08]); return [r.pick(["In a phone, a tiny comb of silicon sits between the teeth of a fixed one", "A tiny comb of silicon pushes a mirror in a projector", "A tiny comb of silicon keeps a sensor swinging"]), v, s, "µm", "µN", 0.5 * v * v * s * 1e-6 * 1e6] as const;
        })();
        const per = unitIn === "mm" ? 1e-9 : 1e-6;
        return {
          question: `${thing}. For each ${unitIn} that it moves in, the capacitance grows by ${num(slopeC)} pF. (pF is 10⁻¹² F${unitIn === "µm" ? ", µm is 10⁻⁶ m" : ""}.) A supply holds the voltage at ${num(V)} V. How hard is it pulled in? Give it in ${unitOut}.`,
          right: { value: F, why: `½ V² dC/dx = ½ × ${num(V)}² × ${num(slopeC * per)} = ${num(F * (unitOut === "mN" ? 1e-3 : 1e-6))} N.` },
          wrong: [
            { value: 2 * F, why: "The supply gives V² dC. But half of that goes into the capacitor, and only the other half pulls.", mistake: "battery-left-out", work: [`${num(V)}² × ${num(slopeC * per)} = ${num(2 * F * (unitOut === "mN" ? 1e-3 : 1e-6))} N`] },
            { value: F / V, why: "The voltage comes in squared: more charge on the parts, and a higher voltage that drives it.", mistake: "grows-evenly", work: [`½ × ${num(V)} × ${num(slopeC * per)} = ${num((F / V) * (unitOut === "mN" ? 1e-3 : 1e-6))}`] },
            { value: F / 1000, why: `The growth is for each ${unitIn}, not for each ${unitIn === "mm" ? "meter" : "mm"}. So it is a thousand times steeper than you took it, ${num(slopeC * per)} F for each meter.`, mistake: "prefix-slip", work: [`½ × ${num(V)}² × ${num((slopeC * per) / 1000)} = ${num((F / 1000) * (unitOut === "mN" ? 1e-3 : 1e-6))} N, which is ${num(F / 1000)} ${unitOut}`] },
          ],
          typed: { unit: unitOut, hint: `The force is ½ V² times the growth of C for each meter. How many farads for each meter are ${num(slopeC)} pF for each ${unitIn}?` },
          solution: [
            "The voltage is held fixed, so the force is ½ V² dC/dx, toward more capacitance.",
            `dC/dx is ${num(slopeC)} × 10⁻¹² F for ${unitIn === "mm" ? "10⁻³" : "10⁻⁶"} m, which is ${num(slopeC * per)} F for each meter.`,
            `½ × ${num(V)}² × ${num(slopeC * per)} = ${num(F * (unitOut === "mN" ? 1e-3 : 1e-6))} N, or ${num(F)} ${unitOut}.`,
          ],
          sense: unitOut === "mN" ? "A gram weighs about 10 mN. Electric pulls of this kind are weak, unless the parts are very small and very close." : "That is tiny. But the comb is thinner than a hair and weighs next to nothing.",
          // Count all three: what the supply gives over a small step, less what the capacitor gains.
          proof: () => { const dx = unitIn === "mm" ? 1e-5 : 1e-8, dC = slopeC * per * dx, c = 1e-10; return ((V * (V * (c + dC) - V * c) - (fill(c + dC, V) - fill(c, V))) / dx) * (unitOut === "mN" ? 1e3 : 1e6); },
        };
      }
      const U = r.pick([3, 4, 6, 8, 10, 12, 20, 24, 30]), k = r.pick([1.5, 2, 2.5, 3, 4, 5]), loose = U * (k - 1), held = U * (1 - 1 / k), first = r.chance(0.5);
      return {
        question: `Two charged plates hold ${U} µJ. ${who} pulls them to ${times(k)} their distance. ${first ? "All the time a battery stays connected and holds the voltage." : "The battery was taken off before that."} How much work does ${who} do?`,
        right: { value: first ? held : loose, why: first ? `At fixed voltage the capacitor drops to ${U} / ${num(k)} = ${num(U / k)} µJ. The work is as large as that loss, ${num(held)} µJ, and both go into the battery.` : `The charge stays, so the energy grows to ${U} × ${num(k)} = ${num(U * k)} µJ. All that is new came from the hand: ${num(loose)} µJ.` },
        wrong: [
          { value: first ? loose : held, why: first ? "That would be right without a battery. Here charge leaves the plates while they move apart, so they pull less and less." : "That would be right with a battery that holds the voltage. Here the charge cannot leave, and the pull stays as strong as at the start.", mistake: "wrong-fixed", work: [first ? `${U} × ${num(k)} − ${U} = ${num(loose)} µJ` : `${U} − ${U} / ${num(k)} = ${num(held)} µJ`] },
          { value: first ? U / k : U * k, why: "That is what the capacitor holds at the end. The question is how much work was done.", mistake: "stopped-early", work: [first ? `${U} / ${num(k)} = ${num(U / k)} µJ` : `${U} × ${num(k)} = ${num(U * k)} µJ`] },
          { value: first ? 2 * held : loose / 2, why: first ? "That is what the battery gets. Half of it comes from the capacitor, the other half from the hand." : "No half is needed here. There is no battery that could take the other part.", mistake: first ? "battery-left-out" : "the-half", work: [first ? `2 × ${num(held)} = ${num(2 * held)} µJ` : `½ × ${num(loose)} = ${num(loose / 2)} µJ`] },
        ],
        typed: { unit: "µJ", hint: first ? "V stays, so take ½ C V². What does the capacitor lose? And how are the hand and the capacitor related, when both pay into the battery?" : "Q stays, so take ½ Q² / C. Nobody else is there who could take or give energy." },
        solution: first
          ? [`The battery holds V, so take ½ C V². At ${times(k)} the distance the capacitance is 1/${num(k)}, and the energy falls to ${num(U / k)} µJ.`, `The capacitor loses ${U} − ${num(U / k)} = ${num(held)} µJ.`, "The charge that leaves carries V² dC into the battery, twice as much as the capacitor loses.", `The other half must come from the hand: ${num(held)} µJ of work.`]
          : [`Nothing is connected, so Q stays, and the energy ½ Q² / C grows in step with the distance: ${U} × ${num(k)} = ${num(U * k)} µJ.`, "Nobody but the hand can put energy in.", `So the work is ${num(U * k)} − ${U} = ${num(loose)} µJ.`],
        sense: first ? `Without the battery it would be more, ${num(loose)} µJ, for then no charge could leave and the pull would not get weaker.` : `With the battery connected it would be less, ${num(held)} µJ, for then charge would leave and the pull would get weaker.`,
        // The pull at the start is U over the distance. With a battery it fades with the square of the distance, without one it stays.
        proof: () => area((x) => (first ? U / (x * x) : U), 1, k),
      };
    },
  },
  {
    id: "crystal", name: "Adding up a salt crystal",
    spot: "Ions stand in rows or in a crystal, plus and minus in turn, and you are asked what it takes to pull them apart.",
    teach: [
      "Imagine you are an ion in a crowd that stands like a chessboard. Next to you stand your friends, who pull you closer. Right behind them stand people like yourself, who push you away. Behind those come friends again. How well are you held? Your friends alone would hold you very firmly. But the ones behind them undo most of it, the next ones give a part back, and so on, for ever.",
      "In salt all this together comes to 1.748 times the energy of one pair of neighbors. That number belongs to the pattern and not to the salt. Every crystal that is stacked like salt has it, whatever the ions are.",
      "So the work splits in two. First one pair of neighbors: 14.4 eV divided by their distance in units of 10⁻¹⁰ m. If each ion has two charges e, it is four times that. Then times 1.748. This is the energy for one ion of each kind together, a pair.",
      "What is measured is about a tenth less, because the electron clouds touch and push. If their push has the steepness n, it takes back 1/n.",
    ],
    see: {
      demo: { plot: "saltwell" },
      guess: "With a steepness of 9 it takes 7.96 eV to pull out a pair. Pure electricity would give 8.95. If the push were steeper, 12, would the crystal hold more or less firmly?",
      saw: "More firmly: 8.21 eV. A steeper push is like a harder wall. It matters only at the very last moment, and takes back less, one twelfth instead of one ninth. With a soft push of steepness 5 it takes back a fifth, and only 7.16 eV are left. The lowest point stays at 2.81, for that distance was measured.",
    },
    plan: [
      "One pair of neighbors: 14.4 eV divided by the distance in 10⁻¹⁰ m. Ions with two charges each: times 4.",
      "Does the whole crystal count? Then times 1.748, for each pair of ions.",
      "For a short row or a small patch make a list: attract plus, repel minus, each divided by its distance.",
      "If the push of the clouds has the steepness n, take away 1/n.",
    ],
    say: {
      ask: "In salt each ion has 6 opposite neighbors. Why is it not held six times as firmly as in a single pair?",
      points: ["Behind the 6 neighbors stand 12 ions of its own kind, only 1.41 times as far away", "They repel and undo most of the hold", "Farther out it goes on, attracting and repelling in turn", "In the end 1.748 is left"],
      model: "The 6 neighbors do pull it, and they alone would give 6. But only a little farther away there are 12 ions of its own kind, and they push. That takes away more than 8. Then come 8 more that pull, and so on outward. Each layer works against the one before it. When all of them are counted, 1.748 is left, a little less than the pull of two neighbors.",
    },
    step: "How to add up forever",
    make: (r, level): Made | null => {
      const [salt, d, z] = r.pick(SALTS), pair = (14.4 * z * z) / d, two = z === 2, ions = two ? "Each ion has two electrons too many or too few" : "Each ion has one electron too many or too few";
      const top = two ? "4 × 14.4" : "14.4", apart = `${num(d)} × 10⁻¹⁰ m`;
      const elec = (gap: number) => -bringIn(1.6e-19 * z, -1.6e-19 * z, d * gap * 1e-10) / 1.6e-19;
      if (level === 1) {
        const [gaps, where] = r.pick([[1, "Take two neighbors, a plus and a minus."], [1, "Take two neighbors, a plus and a minus."], [2, "Take a plus and the next plus along the same row, two gaps away."], [3, "Take a plus and the minus that is three gaps away along the same row."]] as const), U = pair / gaps, alike = gaps === 2;
        return {
          question: `In a crystal of ${salt} neighbors are ${apart} apart. ${ions}. ${where} How many eV ${alike ? "would they set free if they flew apart" : "does it take to pull just these two apart"}? Two charges e have 14.4 eV when they are 10⁻¹⁰ m apart.`,
          right: { value: U, why: `The energy goes as one over the distance: ${top} / ${gaps === 1 ? num(d) : `(${gaps} × ${num(d)})`} = ${fine(U)} eV.` },
          wrong: [
            { value: U / (d * gaps), why: "You divided by the square of the distance. That is the rule for the force. Energy has the distance only once.", mistake: "force-for-energy", work: [`${top} / ${num(d * gaps)}² = ${num(U / (d * gaps))} eV`] },
            ...(two ? [{ value: U / 4, why: "Here each ion has two charges e. Two times two makes the energy four times as large.", mistake: "stopped-early", work: [`14.4 / ${num(d * gaps)} = ${num(U / 4)} eV`] }, { value: U / 2, why: "You doubled it. But both ions have twice the charge, and 2 × 2 is 4.", mistake: "grows-evenly", work: [`2 × 14.4 / ${num(d * gaps)} = ${num(U / 2)} eV`] }] : []),
            ...(gaps > 1 ? [{ value: pair, why: `That is the energy of two neighbors. These two are ${gaps} gaps apart.`, mistake: "nearest-only", work: [`${top} / ${num(d)} = ${fine(pair)} eV`] }] : []),
            { value: U / 2, why: "You took half. This is one pair, counted once.", mistake: "the-half", work: [`½ × ${fine(U)} = ${num(U / 2)} eV`] },
            { value: U * 1.748, why: "The 1.748 belongs to the whole crystal. Here only two ions are asked for.", mistake: "stopped-early", work: [`1.748 × ${fine(U)} = ${num(U * 1.748)} eV`] },
          ],
          typed: { unit: "eV", hint: `How many times farther apart than 10⁻¹⁰ m are they?${two ? " And how much larger is the product of the two charges?" : ""}` },
          solution: [
            "Two charges e have 14.4 eV when they are 10⁻¹⁰ m apart, and the energy goes as one over the distance.",
            ...(two ? ["Here each ion has the charge 2 e. The product of the two is 4 times as large, so take 4 × 14.4 = 57.6 eV."] : []),
            ...(gaps > 1 ? [`They are ${gaps} × ${num(d)} = ${num(gaps * d)} units apart.`] : []),
            `${num(14.4 * z * z)} / ${num(gaps * d)} = ${fine(U)} eV.`,
          ],
          sense: "One electron volt is what an electron gets from 1 volt. Batteries give a few volts because atoms and ions trade a few eV.",
          proof: () => elec(gaps),
        };
      }
      const M = 1.748, whole = M * pair;
      if (level === 2) {
        if (r.chance(0.3)) {
          return {
            question: `By electricity alone it takes ${fine(whole)} eV for each pair of ions to pull a crystal of ${salt} apart into single ions. It is stacked like salt, where the number for the whole crystal is 1.748. ${ions}. How far apart are neighbors, in units of 10⁻¹⁰ m?`,
            right: { value: d, why: `The energy is 1.748 × ${top} / r. So r = 1.748 × ${top} / ${fine(whole)} = ${num(d)}.` },
            wrong: [
              { value: d / M, why: "You took it for the energy of a single pair of neighbors. In the crystal all the other ions count as well.", mistake: "nearest-only", work: [`${top} / ${fine(whole)} = ${num(d / M)}`] },
              { value: d / 2, why: "You halved the energy of the crystal. But 1.748 is already for one ion of each kind together.", mistake: "the-half", work: [`½ × 1.748 × ${top} / ${fine(whole)} = ${num(d / 2)}`] },
              ...(two ? [{ value: d / 4, why: "Each ion has two charges e, so a pair has 4 times 14.4 eV at the distance 1.", mistake: "stopped-early", work: [`1.748 × 14.4 / ${fine(whole)} = ${num(d / 4)}`] }] : [{ value: Math.sqrt(d), why: "You worked with one over the square of the distance. For energies it is one over the distance.", mistake: "force-for-energy", work: [`r² = ${num(d)}, so r = ${num(Math.sqrt(d))}`] }]),
            ],
            typed: { unit: "× 10⁻¹⁰ m", hint: "How do you get the energy from the distance? Write that down, and turn it around." },
            solution: [`One pair of neighbors at the distance r has ${top} / r eV${two ? ", since each ion has two charges" : ""}.`, `The whole crystal has 1.748 times that for each pair of ions: 1.748 × ${top} / r = ${fine(whole)} eV.`, `So r = 1.748 × ${num(14.4 * z * z)} / ${fine(whole)} = ${num(d)}.`],
            sense: "Neighbors in such crystals are between 2 and 4 units apart, about the size of an atom.",
            proof: () => solve((x) => (cube(3) * bringIn(1.6e-19 * z, 1.6e-19 * z, x * 1e-10)) / 1.6e-19 - whole, 0.5, 10),
          };
        }
        const single = r.chance(0.35), U = single ? whole / 2 : whole;
        return {
          question: `${capital(salt)} is stacked like table salt, with neighbors ${apart} apart. ${ions}. By electricity alone, how many eV does it take to pull the crystal apart into single ions, ${single ? "counted for each single ion, plus or minus" : "for each pair of ions"}? For this pattern the number is 1.748.`,
          right: { value: U, why: `One pair of neighbors has ${top} / ${num(d)} = ${fine(pair)} eV. The whole crystal has 1.748 times that for each pair of ions: ${fine(whole)} eV.${single ? ` Shared by the two, that is ${fine(U)} eV for each ion.` : ""}` },
          wrong: [
            { value: pair, why: "That is one pair of neighbors by itself. In the crystal each ion also feels all the others.", mistake: "nearest-only", work: [`${top} / ${num(d)} = ${fine(pair)} eV`] },
            single
              ? { value: whole, why: "That is what one ion has with all the others. Add it up for all ions, and every pair is in it twice. So one ion gets half.", mistake: "the-half", work: [`1.748 × ${fine(pair)} = ${fine(whole)} eV`] }
              : { value: whole / 2, why: "You halved it. The half has been taken already: 1.748 is for one ion of each kind together, so for a pair.", mistake: "the-half", work: [`½ × ${fine(whole)} = ${num(whole / 2)} eV`] },
            { value: 6 * pair, why: "You counted the 6 nearest neighbors. Just behind them stand 12 ions that repel, and they take away most of it.", mistake: "nearest-only", work: [`6 × ${fine(pair)} = ${num(6 * pair)} eV`] },
            ...(two ? [{ value: U / 4, why: "Each ion has two charges e. Two times two makes every pair four times as strong.", mistake: "stopped-early", work: [`${single ? "½ × " : ""}1.748 × 14.4 / ${num(d)} = ${num(U / 4)} eV`] }] : [{ value: U / d, why: "You divided by the square of the distance. That is for forces.", mistake: "force-for-energy", work: [`${single ? "½ × " : ""}1.748 × 14.4 / ${num(d)}² = ${num(U / d)} eV`] }]),
          ],
          typed: { unit: "eV", hint: `Start with one pair of neighbors: 14.4 eV at 10⁻¹⁰ m, less when they are farther apart.${two ? " Mind the double charges." : ""} Then the pattern.${single ? " And whose energy is that?" : ""}` },
          solution: [
            ...(two ? ["Each ion has the charge 2 e, so at 10⁻¹⁰ m a pair has 4 × 14.4 = 57.6 eV."] : []),
            `One pair of neighbors: ${num(14.4 * z * z)} / ${num(d)} = ${fine(pair)} eV.`,
            "All the other ions, near and far, turn this into 1.748 times as much. The number comes from the pattern, and the pattern is that of table salt.",
            `1.748 × ${fine(pair)} = ${fine(whole)} eV. That is what one ion has with all the others.`,
            single ? `Every partnership belongs to two ions, so each gets half: ${fine(U)} eV.` : "Sum that up over all ions and every partnership is in it twice. So half of it goes to each ion, and all of it to a plus and a minus ion together.",
          ],
          sense: two ? "Double charges bind about four times as firmly as single ones. That is why such crystals melt only at a very high temperature." : `For table salt it is ${single ? "4.48" : "8.95"} eV, with 2.81 units between neighbors. Closer neighbors must give more, wider ones less.`,
          // The neutral cubes of the lesson, ion by ion.
          proof: () => cube(3) * elec(1) * (single ? 0.5 : 1),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([6, 7, 8, 9, 10, 12]), left = whole * (1 - 1 / n);
        return {
          question: `${capital(salt)} is stacked like table salt, with neighbors ${apart} apart. ${ions}. When their electron clouds touch, they push each other away, and the energy of this push goes as 1/r to the power ${n}. How many eV does it take, for each pair of ions, to pull the crystal apart?`,
          right: { value: left, why: `Electricity alone gives 1.748 × ${top} / ${num(d)} = ${fine(whole)} eV. The push takes back 1/${n} of it, so ${fine(left)} eV are left.` },
          wrong: [
            { value: whole * (1 + 1 / n), why: "You added the push. It works against the electric hold, so it makes the crystal easier to take apart.", mistake: "sign-of-pair", work: [`${fine(whole)} + ${fine(whole / n)} = ${num(whole * (1 + 1 / n))} eV`] },
            { value: whole, why: "That is what electricity alone would give. The touching clouds push back, and that must be taken away.", mistake: "stopped-early", work: [`1.748 × ${top} / ${num(d)} = ${fine(whole)} eV`] },
            { value: whole / n, why: "That is the energy of the push. What holds the crystal is the rest.", mistake: "stopped-early", work: [`${fine(whole)} / ${n} = ${fine(whole / n)} eV`] },
            { value: left / 2, why: "You halved it once more. The 1.748 is for one ion of each kind together already.", mistake: "the-half", work: [`½ × ${fine(left)} = ${num(left / 2)} eV`] },
          ],
          typed: { unit: "eV", hint: `First by electricity alone. Then: at the lowest point a small stretch changes both energies equally much. The push changes ${n} times as quickly.` },
          solution: [
            `By electricity alone: 1.748 × ${num(14.4 * z * z)} / ${num(d)} = ${fine(whole)} eV.`,
            `Stretch every gap by 1 percent in your mind. The electric energy, 1/r, changes by 1 percent, and that of the push by ${n} percent of itself.`,
            "The ions sit where the total is lowest. There a tiny stretch changes nothing, so the two changes are equally large.",
            `So the push has 1/${n} of ${fine(whole)} eV, which is ${fine(whole / n)} eV.`,
            `What is left: ${fine(whole)} − ${fine(whole / n)} = ${fine(left)} eV.`,
          ],
          sense: `The steeper the push, the less it takes back. In measurements about a tenth is missing.`,
          // Find the strength of the push for which the lowest point lies at the measured distance, and read off the depth.
          proof: () => { const E = (x: number, b: number) => -whole / x + b / x ** n, b = solve((q) => slope((x) => E(x, q), 1), 0, whole); return -E(1, b); },
        };
      }
      if (kind === 1) {
        const n = r.int(3, 6), parts = Array.from({ length: n - 1 }, (_, i) => (i % 2 ? -1 : 1) * (n - 1 - i) / (i + 1)), sum = parts.reduce((s, p) => s + p, 0), U = sum * pair, loud = parts.reduce((s, p) => s + Math.abs(p), 0) * pair;
        const lines = parts.map((p, i) => `${n - 1 - i} ${n - 1 - i === 1 ? "pair" : "pairs"} at distance ${i + 1}, ${p > 0 ? "attracting" : "repelling"}: ${p > 0 ? "+" : "−"}${num(Math.abs(p))}`);
        return {
          question: `Cut a short row of ${n} ions out of a crystal of ${salt}: plus, minus, plus and so on, with gaps of ${apart}. ${ions}. By electricity alone, how many eV does it take to pull this little row apart into single ions?`,
          right: { value: U, why: `Counted in pairs of neighbors, the sum is ${fine(sum)}. One pair of neighbors has ${fine(pair)} eV, so ${fine(sum)} × ${fine(pair)} = ${fine(U)} eV.` },
          wrong: [
            { value: (n - 1) * pair, why: `You counted the ${n - 1} pairs of neighbors. The ions farther apart feel each other too, and the next but one repel.`, mistake: "nearest-only", work: [`${n - 1} × ${fine(pair)} = ${num((n - 1) * pair)} eV`] },
            { value: loud, why: "You counted every pair as attracting. Ions of the same kind repel, so they make it easier to pull the row apart.", mistake: "sign-of-pair", work: [`All with a plus: ${num(loud)} eV`] },
            { value: 2 * U, why: "You asked each ion in turn for its energy with the others. That counts every pair twice.", mistake: "the-half", work: [`2 × ${fine(sum)} × ${fine(pair)} = ${num(2 * U)} eV`] },
            { value: 0.5 * n * 1.3863 * pair, why: "You used the number for a row that never ends. In a short row the ions at the ends have neighbors on one side only.", mistake: "wrong-fixed", work: [`½ × ${n} × 1.386 × ${fine(pair)} = ${num(0.5 * n * 1.3863 * pair)} eV`] },
          ],
          typed: { unit: "eV", hint: `How many pairs are there at distance 1, at distance 2, and so on? Which of them attract? A row of ${n} has ${(n * (n - 1)) / 2} pairs.` },
          solution: [
            `One pair of neighbors has ${num(14.4 * z * z)} / ${num(d)} = ${fine(pair)} eV. Take that as the unit, and count what attracts as plus.`,
            ...(lines.length <= 4 ? lines.map((l) => `${l}.`) : [`${lines.slice(0, 3).join(". ")}.`, `${lines.slice(3).join(". ")}.`]),
            `Together: ${chain(parts)} = ${fine(sum)}.`,
            `${fine(sum)} × ${fine(pair)} = ${fine(U)} eV.`,
          ].slice(0, 7),
          sense: `For each ion that is ${num(sum / n)} units. In a very long row it would be 0.693, for there no ion sits at an end.`,
          proof: () => { let total = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) total += 0.5 * ((i + j) % 2 ? 1 : -1) * elec(Math.abs(i - j)); return total; },
        };
      }
      const flat = 2 - 1 / Math.SQRT2, U = flat * pair;
      return {
        question: `Think of a single flat layer of ${salt}, plus and minus like a chessboard, with neighbors ${apart} apart. ${ions}. Take the smallest neutral square around one ion: it is cut through the 4 nearest neighbors on its sides, so half of each counts, and through the 4 ions on its corners, so a quarter of each counts. How firmly does this square hold the ion in the middle, in eV?`,
        right: { value: U, why: `The sides give 4 × ½ = 2 at distance 1, and the corners 4 × ¼ = 1 at distance 1.414, which repels. 2 − 0.707 = 1.293, times ${fine(pair)} eV is ${fine(U)} eV.` },
        wrong: [
          { value: 2 * pair, why: "You counted only the nearest neighbors. The ions on the corners are of the same kind as the one in the middle, and they repel it.", mistake: "nearest-only", work: [`4 × ½ × ${fine(pair)} = ${num(2 * pair)} eV`] },
          { value: (4 - 4 / Math.SQRT2) * pair, why: "You counted all 8 ions in full. But only half of a side ion and a quarter of a corner ion lie inside. Otherwise the square is not neutral.", mistake: "stopped-early", work: [`4 − 4 / 1.414 = ${fine(4 - 4 / Math.SQRT2)}`, `${fine(4 - 4 / Math.SQRT2)} × ${fine(pair)} = ${num((4 - 4 / Math.SQRT2) * pair)} eV`] },
          { value: (2 + 1 / Math.SQRT2) * pair, why: "You counted the corners as attracting. They are of the same kind as the ion in the middle.", mistake: "sign-of-pair", work: [`2 + 0.707 = 2.707`, `2.707 × ${fine(pair)} = ${num((2 + 1 / Math.SQRT2) * pair)} eV`] },
        ],
        typed: { unit: "eV", hint: "How much charge sits on the sides, and how far away? How much on the corners? One of the two groups repels." },
        solution: [
          `One pair of neighbors has ${num(14.4 * z * z)} / ${num(d)} = ${fine(pair)} eV. That is the unit.`,
          "On the sides: 4 × ½ = 2 ions of the other kind at distance 1. They attract: +2.",
          "On the corners: 4 × ¼ = 1 ion of the same kind at distance √2 = 1.414. It repels: −0.707.",
          "The square is neutral, for 1 − 2 + 1 = 0. So what lies outside of it does not change much.",
          `2 − 0.707 = 1.293, and 1.293 × ${fine(pair)} = ${fine(U)} eV.`,
        ],
        sense: "With larger squares the number settles at 1.616. A row alone has 1.386 and the full crystal 1.748, so a layer must lie between them.",
        // Go around the square and add half and quarter ions one by one.
        proof: () => { let total = 0; for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) if (x || y) total += ((x + y) % 2 ? 1 : -1) * (x && y ? 0.25 : 0.5) * elec(Math.hypot(x, y)); return total; },
      };
    },
  },
  {
    id: "field-energy", name: "Energy in each cubic meter of field",
    spot: "You know the field and want the energy in a space, or how the energy changes when the field gets stronger or a second field is added.",
    teach: [
      "Blow up a balloon, and the energy sits in the stretched rubber, everywhere in it. A field is like that. It is not only a push waiting for a charge. It is a state of the space itself, like the stretch of the rubber, and it holds energy at every place.",
      "How much? Half the fixed number of electricity times the square of the field, for each cubic meter: ½ ε₀ E². With 1 million volts per meter that is ½ × 8.85 × 10⁻¹² × 10¹² = 4.4 joules in a cubic meter. That is little, about what it takes to lift a full bottle by half a meter. At twice the field it is four times as much.",
      "The square has a second effect. Let two fields of the same strength meet. If they point the same way, the field is twice as strong, and the energy four times that of one, not two times. If they point against each other, there is no field and no energy at all. So first add the fields as arrows. Then square.",
    ],
    see: {
      demo: { plot: "twosheets" },
      guess: "One charged sheet alone makes a field of 0.5 on both sides. Now give the right sheet −1. The field between them doubles to 1. How many times as much energy is now in each cubic meter there? And outside?",
      saw: "Between the sheets it is four times as much, for the field came in squared. Outside there is nothing left, because the two fields cancel. If the energies of the two sheets added up, there would be twice as much everywhere. Now try +1 and +1: the space between is empty, and all the energy is outside.",
    },
    plan: [
      "Find the field at the place you look at, in volts per meter. Between plates it is the voltage over the gap.",
      "If there are several fields, add them as arrows first.",
      "Square it, the power of ten too, and multiply by ½ ε₀. That is the energy in one cubic meter.",
      "Multiply by the volume in cubic meters.",
    ],
    say: {
      ask: "Two fields of the same strength meet at one place. Why can there be four times the energy of one field there, or none at all?",
      points: ["Fields add up as arrows", "The energy goes with the square of the total field", "Same direction: twice the field, so four times the energy", "Opposite direction: no field, so no energy"],
      model: "Fields add up like arrows, and the energy goes with the square of what comes out. If both point the same way, the field is doubled, and two times two is four. If they point against each other, nothing is left, and zero squared is zero. Only if they stand at a right angle do the energies add up. The energy that is missing at one place turns up at another.",
    },
    step: "Energy in each cubic meter",
    make: (r, level): Made | null => {
      const eps = "8.85 × 10⁻¹²";
      /** Two plates of 1 m², 1 m apart, with this field: charge them bit by bit. */
      const byCharging = (E: number) => fill(E0, E);
      if (level === 1) {
        if (r.chance(0.4)) {
          // Air sparks at about 40 J in a cubic meter. Only without air can it be more.
          const k = r.pick([2, 3, 4, 5, 6, 10]), up = r.chance(0.6), air = r.chance(0.4), u = r.pick(air ? (up ? [0.2, 0.3, 0.5, 1, 2, 4, 5] : [5, 10, 15, 20, 30]) : [2, 4, 5, 10, 20, 50, 100, 200]), where = r.pick(air ? ["Between two charged plates in air", "Close to a charged ball in dry air"] : ["Between two charged plates in a vacuum", "In a vacuum tube that speeds up electrons"]);
          if (air && up && u * k * k > 36) return null;
          return {
            question: `${where} a cubic meter of field would hold ${u} J. The field is made ${up ? `${times(k)} as strong` : k === 2 ? "half as strong" : `${k} times weaker`}. What would a cubic meter hold then?`,
            right: { value: up ? u * k * k : u / (k * k), why: `The energy goes with E². ${up ? `${capital(times(k))} the field gives ${k * k} times the energy: ${u} × ${k * k}` : `A field ${k === 2 ? "half as strong" : `${k} times weaker`} gives 1/${k * k} of the energy: ${u} / ${k * k}`} = ${num(up ? u * k * k : u / (k * k))} J.` },
            wrong: [
              { value: up ? u * k : u / k, why: "You let the energy go in step with the field. It goes with the square of the field.", mistake: "grows-evenly", work: [up ? `${u} × ${k} = ${num(u * k)} J` : `${u} / ${k} = ${num(u / k)} J`] },
              { value: up ? u * k ** 3 : u / k ** 3, why: "The field comes in twice, not three times.", mistake: "grows-evenly", work: [up ? `${u} × ${num(k ** 3)} = ${num(u * k ** 3)} J` : `${u} / ${num(k ** 3)} = ${num(u / k ** 3)} J`] },
              { value: up ? u * 2 * k : u / (2 * k), why: `Squaring ${k} means ${k} × ${k}, not 2 × ${k}.`, mistake: "grows-evenly", work: [up ? `${u} × ${2 * k} = ${num(u * 2 * k)} J` : `${u} / ${2 * k} = ${num(u / (2 * k))} J`] },
            ],
            typed: { unit: "J", hint: "How often does the field stand in ½ ε₀ E²?" },
            solution: ["In ½ ε₀ E² only the field changes, and it comes in squared.", `${k} × ${k} = ${k * k}, so there is ${up ? `${k * k} times as much` : `1/${k * k} of it`}: ${num(up ? u * k * k : u / (k * k))} J in each cubic meter.`],
            sense: "Twice the field is twice the charge at twice the voltage. That is where the square comes from.",
            proof: () => (u * byCharging(up ? k : 1 / k)) / byCharging(1),
          };
        }
        const [E, where] = r.pick([[1e5, "Inside a thundercloud"], [2e5, "Inside a thundercloud"], [3e5, "Inside a thundercloud, just before a flash,"], [5e5, "Between two plates in a laboratory"], [8e5, "Between two plates in a laboratory"], [1e6, "Near a high-voltage machine"], [1.5e6, "Near a high-voltage machine"], [2e6, "In the gap of a spark plug, before the spark,"], [2.5e6, "Near a sharp corner of a charged metal box"], [5e6, "In the vacuum of an X-ray tube"], [1e7, "In the vacuum of an X-ray tube"], [2e7, "In a vacuum gap that speeds up electrons"], [3e7, "In a vacuum gap that speeds up electrons"], [5e7, "In a vacuum switch, just before it breaks down,"]] as const), u = 0.5 * E0 * E * E;
        const power = Math.floor(Math.log10(E) + 1e-9), front = round(E / 10 ** power, 3);
        return {
          question: `${where} the field is ${num(E)} volts per meter. How much energy would each cubic meter of such a field hold? Take ε₀ = ${eps}.`,
          right: { value: u, why: `½ ε₀ E² = ½ × ${eps} × ${fine(E * E)} = ${fine(u)} J.` },
          wrong: [
            { value: 2 * u, why: "The half is missing. The field was built up from zero, and the first bits of charge crossed at almost no voltage.", mistake: "the-half", work: [`${eps} × ${fine(E * E)} = ${fine(2 * u)} J`] },
            ...(front > 1 ? [{ value: u / front, why: `The ${num(front)} in front has to be squared as well as the power of ten.`, mistake: "grows-evenly", work: [`½ × ${eps} × ${num(front * 10 ** (2 * power))} = ${num(u / front)} J`] }] : [{ value: u * 10, why: "One power of ten too many. Squaring doubles the power: count the zeros of the field twice.", mistake: "prefix-slip", work: [`½ × ${eps} × ${num(E * E * 10)} = ${num(u * 10)} J`] }]),
            { value: u / 10 ** power, why: `The power of ten has to be squared too: 10${raised(power)} times 10${raised(power)} is 10${raised(2 * power)}.`, mistake: "prefix-slip", work: [`½ × ${eps} × ${num((E * E) / 10 ** power)} = ${num(u / 10 ** power)} J`] },
          ],
          typed: { unit: "J", hint: `½ ε₀ E². Square ${num(E)} first. The power of ten is doubled.` },
          solution: ["Each cubic meter of field holds ½ ε₀ E².", `${num(E)} squared is ${fine(E * E)}.`, `½ × ${eps} × ${fine(E * E)} = ${fine(u)} J.`],
          sense: u < 100 ? "A cubic meter of gasoline holds about 30 billion joules. A field in air cannot come anywhere near that." : "Without air there is no spark so soon, and the field can be much stronger. It is still little next to any fuel.",
          proof: () => byCharging(E),
        };
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const A = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5]), d = r.pick([0.5, 1, 2, 3, 4, 5]), V = r.pick([200, 500, 800, 1000, 1500, 2000, 3000, 5000]), E = V / (d / 1000), u = 0.5 * E0 * E * E, vol = (A * d) / 1000, U = u * vol * 1e6;
          if (E > 2.5e6 || U < 0.05) return null;
          return {
            question: `Two metal plates of ${num(A)} m² are ${num(d)} mm apart in air, with ${num(V)} volts between them. How much energy is in the field between them? Give it in µJ, and take ε₀ = ${eps}.`,
            right: { value: U, why: `The field is ${fine(E)} volts per meter, so a cubic meter holds ${fine(u)} J. The space between the plates is ${num(vol)} m³, and that makes ${num(U)} µJ.` },
            wrong: [
              { value: 2 * U, why: "The half is missing in ½ ε₀ E².", mistake: "the-half", work: [`${eps} × ${fine(E * E)} × ${num(vol)} = ${num(2 * U * 1e-6)} J`] },
              { value: u, why: "That is the energy in a whole cubic meter, in joules. Between the plates there is much less space.", mistake: "stopped-early", work: [`½ × ${eps} × ${fine(E * E)} = ${fine(u)}`] },
              { value: U / 1e6, why: "You divided the voltage by millimeters. The field has to be in volts per meter.", mistake: "prefix-slip", work: [`${num(V)} / ${num(d)} = ${num(V / d)} instead of ${fine(E)}`, `With that the energy comes out as ${num(U / 1e6)} µJ`] },
            ],
            typed: { unit: "µJ", hint: "First the field: volts over meters. Then the energy in a cubic meter, ½ ε₀ E². Then the volume between the plates." },
            solution: [
              `The field is voltage over gap: ${num(V)} / ${num(d / 1000)} = ${fine(E)} volts per meter.`,
              `Each cubic meter holds ½ × ${eps} × ${fine(E * E)} = ${fine(u)} J.`,
              `The space between the plates is ${num(A)} × ${num(d / 1000)} = ${num(vol)} m³.`,
              `${fine(u)} × ${num(vol)} = ${num(U * 1e-6)} J, which is ${num(U)} µJ.`,
            ],
            sense: "Check it with ½ C V², where C = ε₀ A / d. It must give the same, for it is the same energy.",
            proof: () => fill((E0 * A) / (d / 1000), V) * 1e6,
          };
        }
        const [E, km, thing] = [r.pick([5e4, 8e4, 1e5, 1.5e5, 2e5, 3e5]), r.pick([1, 2, 3, 4, 5, 8, 10, 20, 30]), r.pick(["a thundercloud", "a storm cell", "a cloud in an evening storm"])], u = 0.5 * E0 * E * E, U = (u * km * 1e9) / 1e6;
        // The strongest fields fill only a small part of a cloud.
        if (U > 1500) return null;
        return {
          question: `In ${km === 1 ? "1 cubic kilometer" : `${km} cubic kilometers`} of ${thing} the field is about ${num(E)} volts per meter. How much electric energy is in there? Give it in MJ, millions of joules, and take ε₀ = ${eps}.`,
          right: { value: U, why: `Each cubic meter holds ½ ε₀ E² = ${fine(u)} J, and there are ${num(km * 1e9)} of them: ${num(U)} MJ.` },
          wrong: [
            { value: 2 * U, why: "The half is missing in ½ ε₀ E².", mistake: "the-half", work: [`${eps} × ${fine(E * E)} = ${fine(2 * u)} J in each cubic meter`, `${fine(2 * u)} × ${num(km * 1e9)} = ${num(2 * U * 1e6)} J`] },
            { value: U / 1e6, why: "You took a cubic kilometer for 1,000 cubic meters. It is 1,000 long, 1,000 wide and 1,000 high, a thousand million.", mistake: "prefix-slip", work: [`${fine(u)} × ${num(km * 1000)} = ${num(u * km * 1000)} J`] },
            { value: u, why: "That is the energy in one cubic meter, in joules. The cloud is much larger.", mistake: "stopped-early", work: [`½ × ${eps} × ${fine(E * E)} = ${fine(u)}`] },
          ],
          typed: { unit: "MJ", hint: "How much is in one cubic meter? And how many cubic meters are there in a cubic kilometer?" },
          solution: [`Each cubic meter holds ½ × ${eps} × ${fine(E * E)} = ${fine(u)} J.`, "A cubic kilometer is 1,000 × 1,000 × 1,000 = 10⁹ cubic meters.", `${fine(u)} × ${num(km * 1e9)} = ${num(U * 1e6)} J, which is ${num(U)} MJ.`],
          sense: `A liter of gasoline holds about 30 MJ, so this is like ${num(U / 30, 2)} liters. What makes lightning violent is not the amount but the hurry.`,
          proof: () => (byCharging(E) * km * 1e9) / 1e6,
        };
      }
      if (r.chance(0.55)) {
        const [a, b] = r.pick([[2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 1], [5, 2], [5, 3], [5, 4], [6, 1], [6, 2], [3, 3], [2, 2], [4, 4]] as const), c = r.pick([1, 1, 2, 3]), u1 = a * a * c, u2 = b * b * c, way = r.pick(["same", "against", "across"] as const);
        if (way === "against" && a === b) return null;
        const both = way === "same" ? (a + b) ** 2 * c : way === "against" ? (a - b) ** 2 * c : (a * a + b * b) * c, sum = u1 + u2;
        const place = r.pick(["In the space between two charged balls", "At a point near two charged plates", "At a point between the wires of a power line", "At a point beside two charged rods"]);
        const words = { same: "The two fields point the same way", against: "The two fields point against each other", across: "The two fields are at a right angle" }[way];
        return {
          question: `${place} one charge alone would make a field with ${num(u1)} mJ in each cubic meter, and the other alone ${num(u2)} mJ. ${words} there. How much energy is in a cubic meter when both are present?`,
          right: { text: `${num(both)} mJ`, value: both, why: way === "across" ? `At a right angle Pythagoras holds for the fields, so the squares add up, and with them the energies: ${num(u1)} + ${num(u2)} = ${num(both)} mJ.` : `The fields are as √${num(u1 / c)} to √${num(u2 / c)}, so ${a} to ${b}. Together they make ${way === "same" ? a + b : a - b}, and squared that is ${num(both / c)}${c > 1 ? `, times ${c}` : ""}.` },
          wrong: [
            ...(way === "across" ? [{ text: `${num((a + b) ** 2 * c)} mJ`, value: (a + b) ** 2 * c, why: "You added the fields as plain numbers. That holds only when both point the same way.", mistake: "energies-add", work: [`${a} + ${b} = ${a + b}`, `${a + b}² = ${(a + b) ** 2}`] }] : [{ text: `${num(sum)} mJ`, value: sum, why: "You added the energies. But the fields add up first, and the energy goes with the square of the total.", mistake: "energies-add", work: [`${num(u1)} + ${num(u2)} = ${num(sum)} mJ`] }]),
            ...(way === "against" ? [{ text: `${num((a + b) ** 2 * c)} mJ`, value: (a + b) ** 2 * c, why: "You let the two fields help each other. They point against each other, so one has to be taken away.", mistake: "sign-of-pair", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] }] : [{ text: `${num((a - b) ** 2 * c)} mJ`, value: (a - b) ** 2 * c, why: "You took one field from the other. That is right only when they point against each other.", mistake: "sign-of-pair", work: [`(${a} − ${b})² = ${(a - b) ** 2}`] }]),
            { text: `${num(u1 - u2)} mJ`, value: u1 - u2, why: "You took one energy from the other. Work with the fields first, then square.", mistake: "energies-add", work: [`${num(u1)} − ${num(u2)} = ${num(u1 - u2)} mJ`] },
            { text: `${num(u1)} mJ`, value: u1, why: "You counted only the stronger field. The weaker one changes the total too.", mistake: "nearest-only", work: [`Only the stronger one: ${num(u1)} mJ`] },
          ],
          solution: [
            "Energy goes with the square of the field. So the field goes with the root of the energy.",
            `The two fields are as √${num(u1)} to √${num(u2)}, which is ${a} to ${b}.`,
            way === "same" ? `They point the same way, so they add up: ${a} + ${b} = ${a + b}.` : way === "against" ? `They point against each other, so ${a} − ${b} = ${a - b} is left.` : `They are at a right angle, so the total squared is ${a}² + ${b}² = ${a * a + b * b}.`,
            way === "across" ? `The energy is ${num(both)} mJ, the sum of the two. The part 2 E₁ · E₂ is zero for a right angle.` : `Squared: ${way === "same" ? a + b : a - b}² = ${num(both / c)}, where ${a}² = ${a * a} stands for ${num(u1)} mJ.${c > 1 ? ` So take it ${times(c)}:` : " So the energy is"} ${num(both)} mJ.`,
          ],
          sense: way === "same" ? "It is more than the sum. At other places the fields work against each other, and there it is less." : way === "against" ? "It is less than the sum. At other places the fields help each other, and there it is more." : "This is the only case in which the energies can be added.",
          proof: () => { const [ex, ey] = way === "same" ? [a + b, 0] : way === "against" ? [a - b, 0] : [a, b]; return c * (area((q) => 2 * q, 0, Math.abs(ex)) + area((q) => 2 * q, 0, ey)); },
        };
      }
      const E = r.pick([5e5, 8e5, 1e6, 1.2e6, 1.5e6, 2e6, 2.5e6]), A = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 1.5, 2]), u = 0.5 * E0 * E * E, F = u * A;
      return {
        question: `Two charged metal plates of ${num(A)} m² face each other. The field between them is ${num(E)} volts per meter. Find the pull on one plate from the energy in the field. Take ε₀ = ${eps}.`,
        right: { value: F, why: `Pull a plate back by a small distance dx, and ${num(A)} × dx cubic meters fill with field. Each holds ${fine(u)} J, so the pull is ${fine(u)} × ${num(A)} = ${num(F)} N.` },
        wrong: [
          { value: 2 * F, why: "You used charge times the whole field, ε₀ E × E for each square meter. The energy in the new space is only half of that, and so is the pull.", mistake: "own-field", work: [`${eps} × ${fine(E * E)} × ${num(A)} = ${num(2 * F)} N`] },
          { value: u, why: "That is the pull on one square meter. This plate has another size.", mistake: "stopped-early", work: [`½ × ${eps} × ${fine(E * E)} = ${fine(u)} N`] },
          { value: u / A, why: "A larger plate is pulled harder, not less.", mistake: "grows-evenly", work: [`${fine(u)} / ${num(A)} = ${num(u / A)} N`] },
          { value: F / 2, why: "One half is enough. It is in ½ ε₀ E² already.", mistake: "the-half", work: [`½ × ${num(F)} = ${num(F / 2)} N`] },
        ],
        typed: { unit: "N", hint: "Move one plate back by dx in your mind. How much new space fills with field, and what does it hold?" },
        solution: [
          "Let the plate move back by a tiny distance dx. No charge leaves, so the field stays the same.",
          `The new space is ${num(A)} × dx cubic meters, and each cubic meter holds ½ × ${eps} × ${fine(E * E)} = ${fine(u)} J.`,
          `So the energy grows by ${fine(u)} × ${num(A)} × dx. Your work paid for that, and work is force times dx.`,
          `The force is ${fine(u)} × ${num(A)} = ${num(F)} N.`,
        ],
        sense: `That is like the weight of ${num((F / g) * 1000, 2)} g. Next to the ${num(101000 * A)} N with which the air presses on each side of the plate it is next to nothing.`,
        // Charge on the plate times the field of the other plate, which is the voltage slope made by one sheet.
        proof: () => { const Q = E0 * E * A; return Q * (E - Q / (2 * E0 * A)); },
      };
    },
  },
  {
    id: "where", name: "Where the energy is", concept: true,
    spot: "The question asks where the energy sits, how much of it lies near a charge, or why a point charge brings an infinity.",
    teach: [
      "You buy something and pay by card. For a moment the money has left your account and is not yet in the shop. Where is it? Somebody has to hold it on the way. With energy it is the same. Light leaves the Sun and warms your skin eight minutes later. On the way the energy is in the field.",
      "For charges at rest you cannot see the difference. You may put the energy into the pairs of charges or spread it through the field: the total is the same. The field is the story that also works when things move.",
      "Around a charged ball the field energy sits close in. What lies outside the distance r goes as 1 / r. Outside twice the radius there is one half, outside ten times the radius one tenth.",
      "Now make the ball smaller. At half the radius the field energy is twice as large, and so on without end. A true point would have an infinite amount. Counting pairs never shows this, because it leaves out the energy that each charge has with itself. When charges move about, that part does not change, so it drops out. But it is there, and nobody has got rid of it completely.",
    ],
    see: {
      demo: { plot: "selfenergy" },
      guess: "At radius 1 the energy is 0.5. How far do you have to shrink the ball to get ten times as much? And if you take twice the charge instead of a smaller ball, how much do you get at radius 1?",
      saw: "Ten times as much, 5, comes at a tenth of the radius. With twice the charge there is four times as much, 2, at radius 1. The curve climbs without end toward the left. Out to the right it is flat and low: that is why the far field holds so little.",
    },
    plan: [
      "Is it about the energy of the whole field, or only about the part that changes when charges move?",
      "Field energy outside a distance r: the starting radius divided by r. Inside of r is the rest.",
      "The field energy is ½ ε₀ E² everywhere, never below zero. A pair energy can be below zero: it says how much less there is than with the charges far apart.",
      "When something is on its way between charges, look for the energy in the field.",
    ],
    say: {
      ask: "The pair energy of a plus and a minus charge is negative. But the energy of a field can never be negative. How can both be true?",
      points: ["Each charge alone already has a field with plenty of energy", "The pair energy counts only what changes when the two come together", "Close together their fields cancel nearly everywhere outside", "So there is less field energy than before, but still more than zero"],
      model: "Each charge brings a field of its own, and that holds energy even when the other charge is far away. Counting pairs leaves this part out. It only tells how much changes when the two come together. A plus and a minus cancel each other's field in most of the space around them, so there is less field energy than before. Less than before is a minus. But what is left is still above zero.",
    },
    step: "Trouble with a point",
    before: { lesson: "electromagnetic-radiation", what: "how shaken charges send out waves that travel on by themselves" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, sizes] = r.pick([["A metal ball", [2, 3, 4, 5, 6]], ["A round doorknob", [2, 3]], ["The metal dome on top of a machine that makes sparks", [10, 12, 15]], ["A steel marble on a glass rod", [1]]] as const), a = r.pick(sizes), k = r.pick([2, 3, 4, 5, 10]);
          const share = (n: number) => `${num(100 / n)} percent`;
          return {
            question: `${thing} has a radius of ${a} cm and carries some charge. How much of its field energy lies farther than ${a * k} cm from the center?`,
            right: [share(k), `What lies outside goes as one over the distance. At ${times(k)} the radius it is 1/${k} of all.`],
            wrong: [
              [share(k * k), "The field goes with one over the square of the distance. The energy that lies farther out goes with one over the distance.", "force-for-energy", [`1 / ${k}² = 1/${k * k}`]],
              ["Nearly all of it, because space goes on without end", "There is a lot of space out there, but the field in it is so weak that it holds little.", "far-is-most"],
            ],
            solution: [`At the surface, ${a} cm from the center, all the energy lies outside. The metal itself has no field in it.`, "The energy outside a distance r goes as 1 / r.", `${a * k} cm is ${times(k)} as far, so 1/${k} of the energy lies beyond, ${share(k)}.`],
            sense: "Air close to a charged ball crackles, and a few steps away nothing is left to notice.",
            because: `Bring the charge out to a ball of ${a * k} cm radius. The field beyond that is the same, and such a ball holds 1/${k} of the energy, because the voltage on it is ${k} times lower.`,
          };
        },
        (r) => {
          const [thing, inside] = r.pick([["A metal ball stands on a glass rod and is charged", "the metal"], ["A satellite in empty space has picked up some charge", "its metal walls"], ["The dome of a machine that makes sparks is charged", "the metal of the dome"], ["A round tin can hangs on a dry thread and is charged", "the tin"]] as const);
          return {
            question: `${thing}. Where is the energy of its electric field?`,
            right: ["In the space around it, most of it close by", "The energy is where the field is. Inside the metal there is no field, and far away it is very weak."],
            wrong: [[`In ${inside}, because the charge sits there`, "The charge sits there, but there is no field in the metal, and so there is no field energy either.", "empty-is-empty"], ["Mostly far away, because there is so much more space", "The space grows as the square of the distance. But the energy in each cubic meter fades with the fourth power, and that wins.", "far-is-most"]],
            solution: ["Each cubic meter holds ½ ε₀ E². So ask where the field is.", "In the metal the field is zero.", "Around it the field is strongest at the surface and fades as 1 / r². Within twice the radius lies half of the energy already."],
            sense: "Sparks jump in the air around charged things, not inside them.",
            because: "Hold something with the opposite charge near it, and then pull it away. That costs work, and the work goes into the field between the two, though nothing inside the metal has changed.",
          };
        },
        (r) => {
          const [what, from, to] = r.pick([["A laser on the Earth sends a short flash to a mirror on the Moon. The light takes 1.3 seconds", "the laser", "the mirror"], ["A flare on the Sun sends out a burst of light. It takes 8 minutes to reach us", "the Sun", "the Earth"], ["A space probe near Jupiter sends a radio signal home. It takes 40 minutes", "the antenna of the probe", "the dish on the Earth"], ["A lighthouse lamp flashes once. A ship sees it a tenth of a thousandth of a second later", "the lamp", "the ship"]] as const);
          return {
            question: `${what}. Where is the energy of the wave when half of this time is over?`,
            right: ["On the way, in the fields of the wave", `It has left ${from} and has not reached ${to} yet. In between there is only the field.`],
            wrong: [[`Still in ${from}, until something catches it`, `${capital(from)} has less energy from the moment the wave has left. It cannot know whether anybody will catch it.`, "empty-is-empty"], ["Nowhere for the moment. It turns up again on arrival", "Then for a while there would be less energy in the world. Nobody has ever seen energy take such a break.", "empty-is-empty"]],
            solution: [`When the wave has left, ${from} has less energy than before.`, `${capital(to)} has not received any yet.`, "Energy does not vanish in between. So it travels with the wave, as ½ ε₀ E² in each cubic meter, and as much again in the magnetic field."],
            sense: "If you hold a sheet of paper into the beam anywhere on the way, it gets warm there.",
            because: "Put a mirror anywhere on the way and the wave comes back, energy and all. So the energy must have been at that place at that time.",
          };
        },
        (r) => {
          const [place, near] = r.pick([["between a plus and a minus charge", "the minus charge"], ["around a salt ion with one electron too many", "the ion"], ["between the two plates of a capacitor", "the minus plate"], ["under a thundercloud, whose lower side is negative", "the cloud"]] as const);
          return {
            question: `Someone draws a map of the energy in each cubic meter of the field ${place}. Can there be a place on it with less than zero?`,
            right: ["No, nowhere", "The energy in a cubic meter is ½ ε₀ E², and a square is never below zero."],
            wrong: [[`Yes, close to ${near}`, "The charge is negative, and so is its voltage. But the field comes in squared, and the sign drops out.", "sign-of-pair"], ["Yes, wherever the field points backward", "The direction of the field does not matter for its square. A field to the left holds as much as one to the right.", "sign-of-pair"]],
            solution: ["The energy in each cubic meter is ½ ε₀ E².", "E may point anywhere, and it may come from a plus or a minus charge. Its square is always zero or more.", "So the lowest value on the map is zero, where there is no field."],
            sense: "A stretched spring is the same. It holds energy whether you pull it or press it.",
            because: "To make a field where there was none, you always have to pull charges apart, and that costs work. No arrangement of field pays you for being made.",
          };
        },
      ],
      2: [
        (r) => {
          const a = r.pick([2, 3, 4, 5, 6, 8]), [p, k] = r.pick([[50, 2], [75, 4], [80, 5], [90, 10], [95, 20]] as const);
          return {
            question: `A charged metal ball has a radius of ${a} cm. How far from its center must you go, so that ${p} percent of the field energy lies within that distance?`,
            right: [`${a * k} cm`, `Then ${100 - p} percent, 1/${k} of all, lie farther out. That is so at ${times(k)} the radius.`],
            wrong: [
              [`${num(a * Math.sqrt(k))} cm`, "You let the energy outside go with one over the square of the distance. It goes with one over the distance.", "force-for-energy", [`√${k} = ${fine(Math.sqrt(k))}`, `${a} × ${fine(Math.sqrt(k))} = ${num(a * Math.sqrt(k))} cm`]],
              ...(p > 50 ? [[`${num((a * 100) / p)} cm`, `At that distance ${p} percent still lie outside. You need the place where ${p} percent are inside.`, "stopped-early", [`${a} × 100 / ${p} = ${num((a * 100) / p)} cm`]] as [string, string, string, string[]]] : []),
              ["It cannot be said, the field goes on for ever", "The field has no end, but its energy adds up to a fixed sum. The far parts hold hardly anything.", "far-is-most"],
            ],
            solution: [`If ${p} percent lie inside, ${100 - p} percent lie outside. That is 1/${k} of all.`, "The energy outside a distance r goes as 1 / r, and at the surface it is all of it.", `So r must be ${times(k)} the radius: ${k} × ${a} = ${a * k} cm.`],
            sense: "Half of the energy lies within one more radius of the surface. To catch the last few percent you must go far.",
            because: `A ball of ${a * k} cm radius with the same charge has the same field outside, and its voltage and its energy are ${k} times smaller. So that is what lies beyond ${a * k} cm.`,
          };
        },
        (r) => {
          const [one, two] = r.pick([["A sodium ion and a chlorine ion", "far apart"], ["A plus and a minus charge", "a long way apart"], ["A drop with a plus charge and one with a minus charge", "far from each other"], ["A plus ball and an equally strong minus ball", "at two ends of a long hall"]] as const);
          return {
            question: `${one} are first ${two}. Then they come close together, and they set free energy. What has happened to the energy of the electric field?`,
            right: ["It has become smaller, but it is still above zero", "Seen from outside the two fields nearly cancel now. That saves more than the strong field between them costs."],
            wrong: [["It has become negative, like the pair energy", "The field energy is ½ ε₀ E² everywhere, and a square is never below zero. The pair energy only says how much less there is than before.", "sign-of-pair"], ["It has not changed: it is the energy of the one field plus that of the other", "Each field alone would be the same as before, but it is the fields that add up, not the energies. Where they work against each other, there is less.", "energies-add"], ["It has become larger, because the field between them is stronger now", "Between them it is stronger, that is true. But in the much larger space around them the two fields nearly cancel.", "nearest-only"]],
            solution: ["Far apart each has its own field with its own energy. Both are above zero.", "Close together the two fields add up as arrows. Between the charges they help each other, all around they work against each other.", "On the whole the field energy goes down, by just as much as is set free. That is the pair energy.", "But the energy that is left is a sum of squares, so it stays above zero."],
            sense: "Nobody can take more energy out of a field than was put in when the charges were made.",
            because: "The energy that was set free came from somewhere, and nothing else is there but the field. So it must hold less now, and an empty field would hold zero.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 4, 5, 10]), thing = r.pick(["A small ball of metal", "A charged drop of mercury", "A ball of charged plasma", "A charged soap bubble"]);
          return {
            question: `${thing} carries a certain charge. Now think of the same charge on one with 1/${k} of the radius. How much energy is in the field around it?`,
            right: [`${capital(times(k))} as much`, `The energy of the field goes as Q² / a. The charge is the same, and the radius is ${smaller(k)}.`],
            wrong: [[`${k * k} times as much`, `The field at the surface is ${k * k} times as strong. But the energy goes with one over the radius, not over its square.`, "force-for-energy", [`${k}² = ${k * k}`]], ["Just as much, because the charge is the same", "The charge is the same, but it is more crowded. The field now also fills the space that was inside the larger ball, and there it is strongest.", "wrong-fixed"]],
            solution: ["Outside a charged ball the field is that of a point, whatever the radius.", "So nothing changes far out. But a smaller ball leaves more room for field close in.", `The sum over all shells is Q² / (8π ε₀ a). With 1/${k} of the radius that is ${times(k)} as much.`],
            sense: "Let the radius go on shrinking, and there is no end. That is the trouble with a point charge.",
            because: `The voltage of the smaller ball is ${times(k)} as high, and the energy is half of charge times voltage.`,
          };
        },
        (r) => {
          const n = r.pick([2, 3, 5, 10]), who = r.pick(PEOPLE);
          return {
            question: `${who} counts the energy of ${n} point charges pair by pair and gets a sensible number. Then ${who} adds up ½ ε₀ E² over all of space and gets infinity. What makes the difference?`,
            right: ["The energy that each charge has with itself", "The field formula counts what it costs to make each charge. Counting pairs leaves that out."],
            wrong: [["The far parts of the field, since space has no end", "Far out the energy adds up to very little. The trouble sits right at the points.", "far-is-most"], ["A lost factor of ½ in one of the two ways", "A wrong half would make the result twice as large, or half. It can never make an infinity.", "the-half"]],
            solution: [`The field of ${n} charges squared has two kinds of parts. Some belong to one charge alone, the others to two charges together.`, "The parts for two charges together add up to exactly the pair energies.", "The parts for one charge alone go as 1 / a, with a the radius of the charge. For a point a is zero, and this part is infinite."],
            sense: "As long as no charge is made or destroyed, the infinite part is the same before and after, so all changes come out right.",
            because: "Give each charge a small but real radius. Then both ways are finite, and they differ by just the energy of the single balls, wherever these are.",
          };
        },
        (r) => {
          const [x, y] = r.pick([["Two charged balls", "one of them is pushed closer to the other"], ["A plus ball and a minus ball", "the minus ball is pulled away"], ["Two ions", "they move apart"], ["Two charged drops", "the wind blows them toward each other"]] as const);
          return {
            question: `${x} have the fields E₁ and E₂, so the energy goes with E₁² + E₂² + 2 E₁ · E₂. Now ${y}. Which part of the energy changes?`,
            right: ["Only the one with 2 E₁ · E₂", "This is the only part in which both appear. It is the pair energy."],
            wrong: [["All three parts", "E₁² is what the first charge would have all alone, summed over all space. It moves along with the charge, and its sum stays the same.", "energies-add"], ["Only E₁² and E₂², since these are the energies of the two", "These two belong to each charge alone. They do not know how far away the other one is.", "energies-add"]],
            solution: ["Sort the parts by who appears in them. E₁² knows only the first charge, E₂² only the second.", "Move a charge, and its own field moves along with it. Added up over all space, its own energy stays the same.", "In 2 E₁ · E₂ both appear. How well the two arrows line up depends on where the charges are. This part changes."],
            sense: "Added up, this last part gives q₁ q₂ / (4π ε₀ r), and the distance r is in it.",
            because: "Take the second charge away altogether. The first part stays as it was, and the last one is gone.",
          };
        },
      ],
      3: [
        (r) => {
          const [name, k] = r.pick([["muon", 207], ["tau", 3480], ["proton", 1836], ["W particle", 157000]] as const), a = 1.4e-15 / k;
          return {
            question: `If all the mass of an electron were the energy of its field, it would be a ball of 1.4 × 10⁻¹⁵ m radius. A ${name} has the same amount of charge and ${num(k)} times the mass. What radius would the same idea give for it?`,
            right: [`${num(a, 2)} m`, `The energy of the field goes as one over the radius. ${num(k)} times the energy needs a ball ${num(k)} times smaller.`],
            wrong: [
              [`${num(1.4e-15 * k, 2)} m`, "You let the radius grow with the mass, as for balls of clay. Here the energy comes from crowding the charge, so more energy means a smaller ball.", "grows-evenly", [`1.4 × 10⁻¹⁵ × ${num(k)} = ${num(1.4e-15 * k, 2)} m`]],
              [`${num(1.4e-15 / Math.sqrt(k), 2)} m`, "You worked with one over the square of the radius. That is how the field goes. The energy goes with one over the radius.", "force-for-energy", [`1.4 × 10⁻¹⁵ / √${num(k)} = ${num(1.4e-15 / Math.sqrt(k), 2)} m`]],
              ["1.4 × 10⁻¹⁵ m, because the charge is the same", "With the same charge and the same radius it would also have the same energy. But it has much more.", "wrong-fixed"],
            ],
            solution: ["The field energy of a charged ball goes as Q² / a.", `The charge is the same, so ${num(k)} times the energy needs 1/${num(k)} of the radius.`, `1.4 × 10⁻¹⁵ / ${num(k)} = ${num(a, 2)} m.`],
            sense: name === "proton" ? "Measured protons are about 0.84 × 10⁻¹⁵ m in radius, a thousand times larger. So their mass must come from something else." : "Experiments have seen no size at all for such particles down to about 10⁻¹⁸ m. The idea does not work well for any of them.",
            because: `At 1.4 × 10⁻¹⁵ m the field holds the mass of one electron. Halve the radius again and again. Each time the energy doubles, until ${num(k)} electron masses are reached.`,
          };
        },
        (r) => {
          const thing = r.pick(["Two balls have the same size and the same charge. One is of metal, so its charge sits on the skin. The other is of plastic, and its charge fills it evenly", "A hollow ball carries all its charge on the skin. A solid one of the same size has the same charge, spread evenly through it", "A cloud of charge fills a round space evenly. Then the same charge moves out to the edge and forms a thin shell of the same radius"]);
          const [full, shell] = thing.startsWith("Two") ? ["The plastic one", "The metal one"] : thing.startsWith("A hollow") ? ["The solid one", "The hollow one"] : ["The full cloud", "The shell"];
          return {
            question: `${thing}. Which holds more field energy?`,
            right: [full, "Outside, both fields are the same. But the evenly filled one has a field inside as well, and that comes on top."],
            wrong: [[shell, "On the skin the charges look crowded. But they are farther apart there than anywhere else in the ball, so this is the cheapest way.", "nearest-only"], ["Both the same, because the field outside is the same", "Outside they are the same, that is true. Now look inside: one of them has a field there, the other has none.", "stopped-early"]],
            solution: ["By Gauss's law both have the same field outside. It holds ½ of Q² / (4π ε₀ a).", "Inside a shell there is no field, so nothing is added.", "Inside the even ball the field grows from the center to the skin. That adds 1/10 of Q² / (4π ε₀ a).", "So it is 6/10 against 5/10. The filled one holds a fifth more."],
            sense: "Charge that is free to move goes to the skin by itself. Things move toward less energy, so the skin must be the cheaper place.",
            because: "Let the charges of the filled ball loose. They push each other outward until they reach the skin, and they do work on the way. So they had more before.",
          };
        },
        (r) => {
          const [what, gone] = r.pick([["A radio station is switched off", "A second later its last wave is 300,000 km away"], ["A lamp on the Moon is switched off", "Its last light still needs about a second to reach us"], ["A star has burned out", "Its last light has been under way for years"], ["A radar transmitter has sent one pulse and is silent", "The pulse is still on its way to an airplane"]] as const);
          return {
            question: `${what}. ${gone}. A friend says: \"Energy always belongs to charges.\" What does this case show?`,
            right: ["The energy is in the field, since the charges that sent it have come to rest", "The wave carries energy that it can give to a receiver, though nothing around it is charged and its source is quiet."],
            wrong: [["The energy waits in the source until the wave is received", "The source paid when it sent the wave. It does not get anything back, and it does not feel whether someone receives it.", "empty-is-empty"], ["For charges at rest both ways of counting agree, so the friend is right", "They do agree for charges at rest. But this is not such a case. The wave has left its charges behind.", "stopped-early"]],
            solution: ["For charges at rest the sum over charges and the sum over the field are equal. Nobody can tell which is true.", "Here the charges have stopped, and no new ones are reached yet. A sum over charges would find nothing.", "Still the wave can make a current in a receiver later. That energy is somewhere now, and only the field is there."],
            sense: "The Sun warms us with light that left it eight minutes ago.",
            because: "If the wave meets nothing at all, it still travels on. The source lost the energy all the same, so it cannot be waiting there.",
          };
        },
        (r) => {
          const system = r.pick(["two charged plates in a vacuum", "a charged ball in empty space", "a capacitor in a sealed box", "two charges held apart by a glass rod"]);
          return {
            question: `Take ${system}, everything at rest. Is there anything, at least in principle, that could tell whether the energy is in the charges or spread through the field?`,
            right: ["Yes, its gravity. Energy pulls on other things from the place where it is", "By E = m c² the energy has a mass. Mass that is spread out pulls differently from the same mass packed into the charges."],
            wrong: [["No. The totals are equal, so the question has no meaning", "The totals are equal, that is true. But energy at another place would make another pull of gravity, however tiny.", "stopped-early"], ["Yes, and it must be the charges, for the space between them is empty and has nothing to weigh", "The space is not empty. There is a field in it, and if the field has energy, it also has mass, with matter or without.", "empty-is-empty"]],
            solution: ["The two ways of counting give the same total, so nothing that depends on the total can decide.", "But gravity asks where the mass is, and energy counts as mass.", "So a measurement of the pull of gravity all around it, fine enough, could decide. For charges in a laboratory the effect is far too small to measure."],
            sense: "One joule has the mass of about 10⁻¹⁷ kilograms. Nobody has a balance for that yet.",
            because: "Think of so much field that it bends light and the paths of planets. Then it does make a difference whether it all sits in one spot or fills a wide space.",
          };
        },
        (r) => {
          const [k, small, large] = r.pick([[10, "10⁻¹⁶", "10⁻¹⁵"], [100, "10⁻¹⁷", "10⁻¹⁵"], [1000, "10⁻¹⁸", "10⁻¹⁵"], [1000, "10⁻¹⁷", "10⁻¹⁴"]] as const);
          return {
            question: `Add up the field energy around an electron from the distance ${large} m outward. Then start closer in, at ${small} m. How much do you get now, and what does it mean for a true point?`,
            right: [`${num(k)} times as much, and for a point there is no limit`, `The energy outside a distance a goes as 1 / a. ${num(k)} times closer gives ${num(k)} times as much, and it never settles.`],
            wrong: [["Hardly more, because most of the energy is far out", "It is the other way around. Far out there is little. Each step inward adds more than all that was there before.", "far-is-most"], [`${num(k * k)} times as much, and for a point there is no limit`, "The field there is that many times as strong. But the energy outside a goes with one over a, not over its square.", "force-for-energy", [`${num(k)}² = ${num(k * k)}`]]],
            solution: ["A shell of radius r holds an energy that goes as dr / r².", "Added up from a outward that makes 1 / a.", `From ${large} to ${small} m the distance shrinks ${num(k)} times, so the energy grows ${num(k)} times.`, "There is no radius at which this ends, so a true point would hold an infinite energy."],
            sense: "Quantum theory makes the infinity much milder and has a recipe for living with it. It has not removed it.",
            because: `Think of the charge on a tiny ball. Its voltage goes as 1 / a, so pushing the same charge onto a ball ${num(k)} times smaller costs ${num(k)} times as much.`,
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "electric-energy", mistakes, ideas,
  questions: {
    // Four equal charges sit so that each is equally far from the three others. Each pair holds 2 joules.
    zbf8lt: {
      idea: "pairs", level: 1,
      typed: [
        { value: 8, why: "You multiplied by the four charges. But the 2 joules belong to a pair, and four charges make more than four pairs.", mistake: "pairs-not-charges", work: ["4 × 2 = 8 J"] },
        { value: 24, why: "You gave each of the four its 3 partners. That way the pair of the first and the second is counted twice, once from each end.", mistake: "the-half", work: ["4 × 3 = 12 partnerships", "12 × 2 = 24 J"] },
        { value: 6, why: "6 is the number of pairs, or the energy of one charge with its three partners. All pairs together have more.", mistake: "stopped-early", work: ["3 + 2 + 1 = 6"] },
      ],
      solution: ["The energy belongs to pairs, so count them.", "Bring the charges in one after another. The first finds nobody. The second makes 1 pair, the third 2 new ones, the fourth 3 new ones.", "1 + 2 + 3 = 6 pairs.", "6 × 2 = 12 J."],
      sense: "Such a group exists: four corners of a pyramid with equal sides. It has six edges, one for each pair.",
    },
    // A 100 µF capacitor is charged to 10 V.
    "1kym8sg": {
      idea: "capacitor-energy", level: 1,
      typed: [
        { value: 10, why: "The half is missing. The first bits of charge crossed at almost no voltage, and only the last ones at 10 volts.", mistake: "full-voltage", work: ["0.0001 × 10² = 0.01 J = 10 mJ"] },
        { value: 0.5, why: "The voltage comes in squared. It decides how much charge goes in, and also how high that charge has to climb.", mistake: "grows-evenly", work: ["½ × 0.0001 × 10 = 0.0005 J = 0.5 mJ"] },
        { value: 0.005, why: "That is right in joules. The question asks for thousandths of a joule.", mistake: "prefix-slip", work: ["½ × 0.0001 × 100 = 0.005"] },
        { value: 5000, why: "The µ got lost. 100 µF is 0.0001 F and not 100 F.", mistake: "prefix-slip", work: ["½ × 100 × 10² = 5,000"] },
      ],
      solution: ["You know C and V, so take ½ C V².", "100 µF are 100 × 10⁻⁶ = 0.0001 F.", "½ × 0.0001 × 10² = 0.005 J.", "That is 5 thousandths of a joule, 5 mJ."],
      sense: "The other way: the charge is 0.0001 × 10 = 0.001 C, and it crossed at 5 volts on average. That is 0.005 J again.",
    },
    // Two plates carry +2 µC and −2 µC, and the field between them is 1,000,000 volts per meter.
    m2q5gr: {
      idea: "plates", level: 1,
      typed: [
        { value: 2, why: "You used the whole field between the plates. Half of it is made by the plate itself, and no charge pulls itself.", mistake: "own-field", work: ["2 × 10⁻⁶ × 10⁶ = 2 N"] },
        { value: 0.5, why: "One half too many. The field of one plate is half of E. With that the half is done.", mistake: "the-half", work: ["½ × ½ × 2 = 0.5 N"] },
        { value: 1000000, why: "The µ got lost. 2 µC are 2 millionths of a coulomb.", mistake: "prefix-slip", work: ["½ × 2 × 10⁶ = 10⁶ N"] },
      ],
      solution: ["Between the plates the two fields add up. Each plate makes half of the 1,000,000 volts per meter.", "A plate feels only the field of the other one, 500,000 volts per meter.", "Force is charge times field: 2 × 10⁻⁶ × 500,000 = 1 N."],
      sense: "One newton is the weight of a small apple. For such a strong field, close to a spark in air, that is not much.",
    },
    // You pull the plates of a charged, disconnected capacitor farther apart.
    d27fcf: {
      idea: "plates", level: 2, options: [null, { mistake: "wrong-fixed", work: ["½ C V², and C gets smaller", "So the energy gets smaller"] }, { mistake: "wrong-fixed", work: ["Nothing is connected, so nothing can change"] }],
      solution: ["The plates carry opposite charges, so they pull on each other. You pull against that, so you do work.", "Nothing is connected and nothing gets hot, so your work can only go into the electric energy. It goes up.", "The formula says the same. The charge stays, so take ½ Q² / C. The gap gets wider, C gets smaller, and the energy grows.", "In the picture of the field: it stays as strong as before, but fills more space."],
      sense: "Twice the gap, twice the energy. And twice the voltage, for the same field over twice the distance.",
    },
    // Now the capacitor stays connected to a battery while you pull.
    "1ca8qoh": {
      idea: "battery", level: 2, options: [{ mistake: "battery-left-out", work: ["The capacitor has less than before", "I have put work in", "So energy is gone"] }, null, { mistake: "battery-left-out", work: ["The energy of the capacitor falls as I pull", "So the plates must be pushing apart"] }],
      solution: ["The battery holds the voltage. As the plates move apart, the capacitance falls, so less charge fits on them.", "The charge that has no room any more is pushed back through the battery, against its voltage. That charges the battery.", "It gets V² dC. Half of that is what the capacitor loses, and the other half is your work.", "The plates still have opposite charge, and they still attract. You did work, and the battery has it."],
      sense: "Let the plates draw together again, and the battery gives all of it back.",
    },
    // In such a meter the blades are twisted with a certain force at 200 volts.
    odx26u: {
      idea: "battery", level: 1,
      typed: [
        { value: 3, why: "You let the twist grow evenly with the voltage. But three times the voltage also brings three times the charge onto the blades.", mistake: "grows-evenly", work: ["600 / 200 = 3"] },
        { value: 6, why: "Squaring means 3 × 3, not 2 × 3.", mistake: "grows-evenly", work: ["2 × 3 = 6"] },
        { value: 27, why: "There is one square in ½ V² dC/dx, no cube. The blades are in the same place, so nothing else counts.", mistake: "grows-evenly", work: ["3 × 3 × 3 = 27"] },
      ],
      solution: ["600 volts are 3 times 200 volts.", "The twist goes with V². The blades are in the same place, so the rest of the formula stays the same.", "3 × 3 = 9 times as strong."],
      sense: "Three times the charge, pushed by a field three times as strong. That is why such a meter hardly moves at low voltages.",
    },
    // Potassium chloride, stacked like table salt, neighbors 3.15 × 10⁻¹⁰ m apart.
    yq3s4z: {
      idea: "crystal", level: 2,
      typed: [
        { value: 4.57, why: "That is one pair of neighbors by itself. In the crystal each ion also feels all the others, near and far.", mistake: "nearest-only", work: ["14.4 / 3.15 = 4.57 eV"] },
        { value: 4, why: "You halved it. The half has been taken already: 1.748 belongs to one ion of each kind together.", mistake: "the-half", work: ["½ × 1.748 × 4.57 = 4.0 eV"] },
        { value: 8.95, why: "That is the value for table salt, with 2.81 between neighbors. Here they are farther apart, so they hold each other less.", mistake: "wrong-fixed", work: ["1.748 × 5.12 = 8.95 eV"] },
        { value: 27.4, why: "You counted the 6 nearest neighbors. Just behind them stand 12 ions that repel and take most of it away.", mistake: "nearest-only", work: ["6 × 4.57 = 27.4 eV"] },
        { value: 2.54, why: "You divided by the square of the distance. That is the rule for the force. The energy has the distance once.", mistake: "force-for-energy", work: ["1.748 × 14.4 / 3.15² = 2.54 eV"] },
      ],
      solution: ["Two ions with one charge e each have 14.4 eV when they are 10⁻¹⁰ m apart. The energy goes as one over the distance.", "Here neighbors are 3.15 times as far apart: 14.4 / 3.15 = 4.57 eV.", "The pattern is that of table salt, so the whole crystal has 1.748 times that for each pair of ions.", "1.748 × 4.57 = 7.99 eV, about 8."],
      sense: "Less than the 8.95 eV of table salt, for the ions are farther apart. The measured value is about a tenth lower, because the electron clouds push.",
    },
    // So how much more electric energy should carbon-11 have than boron-11?
    "1457du6": {
      idea: "ball", level: 2,
      typed: [
        { value: 0.56, why: "One proton more does not make just one pair more. The sixth proton repels each of the five others.", mistake: "pairs-not-charges", work: ["1 more proton, 1 × 0.56 MeV"] },
        { value: 8.4, why: "That is all the electric energy of carbon-11, with its 15 pairs. Boron-11 already has 10 of them.", mistake: "stopped-early", work: ["15 × 0.56 = 8.4 MeV"] },
        { value: 1.4, why: "You used 3/5 for one pair. In Q × Q each pair turns up twice, so a pair costs 6/5.", mistake: "the-half", work: ["5 × 3/5 × 0.465 = 1.4 MeV"] },
        { value: 3.36, why: "You counted 6 new pairs. But the sixth proton does not repel itself.", mistake: "own-field", work: ["6 × 0.56 = 3.36 MeV"] },
      ],
      solution: ["Only protons are charged. Carbon-11 has 6 of them, which makes 5 + 4 + 3 + 2 + 1 = 15 pairs.", "Boron-11 has 5, which makes 10 pairs.", "So carbon-11 has 5 pairs more: the new proton with each of the five others.", "Each pair costs 0.56 MeV, and 5 × 0.56 = 2.8 MeV."],
      sense: "From the measured energies one gets 2.76 MeV. For such a simple picture that is very close.",
    },
    // Protons in a nucleus repel strongly. Why doesn't it fly apart?
    "11al94p": {
      idea: "ball", level: 1, options: [{ mistake: "wrong-force" }, null, { mistake: "wrong-force" }],
      solution: ["Something has to beat the electric push, at a distance of about 10⁻¹⁵ m.", "Gravity between two protons is weaker than their electric push by a factor with 36 zeros. The electrons are far outside and pull equally from all sides.", "What is left is the strong nuclear force. Between neighbors it is much stronger than the electric push.", "But it reaches only the nearest ones, while the push reaches across the whole nucleus. So it cannot hold together a nucleus of any size."],
      sense: "It fits what we see: beyond lead, with 82 protons, there is no nucleus that stays whole for ever.",
    },
    // Air breaks down in a spark at about 3 million volts per meter.
    mr3pvu: {
      idea: "field-energy", level: 1,
      typed: [
        { value: 80, why: "The half is missing in ½ ε₀ E².", mistake: "the-half", work: ["8.85 × 10⁻¹² × 9 × 10¹² = 80 J"] },
        { value: 0.0000133, why: "The field has to be squared.", mistake: "grows-evenly", work: ["½ × 8.85 × 10⁻¹² × 3 × 10⁶ = 1.33 × 10⁻⁵"] },
        { value: 0.0000398, why: "You squared the 3 but not the power of ten. 10⁶ times 10⁶ is 10¹².", mistake: "prefix-slip", work: ["½ × 8.85 × 10⁻¹² × 9 × 10⁶ = 3.98 × 10⁻⁵"] },
        { value: 13.3, why: "The 3 in 3 × 10⁶ has to be squared as well. That gives 9 × 10¹².", mistake: "grows-evenly", work: ["½ × 8.85 × 10⁻¹² × 3 × 10¹² = 13.3 J"] },
      ],
      solution: ["Each cubic meter of field holds ½ ε₀ E².", "The square of 3 × 10⁶ is 9 × 10¹².", "½ × 8.85 × 10⁻¹² × 9 × 10¹² = 39.8 J, about 40 J."],
      sense: "With 40 joules you can lift a 4 kg bag by one meter. For a whole cubic meter at the strongest field that air can stand, that is very little.",
    },
    // Two ways of counting give the same total: energy in the charges, or energy spread through the field.
    zwwdwm: {
      idea: "where", level: 1, options: [{ mistake: "stopped-early", work: ["For charges at rest both totals are equal", "So nobody can ever tell"] }, { mistake: "empty-is-empty" }, null],
      solution: ["For charges at rest the two totals are equal, so there you cannot tell.", "So look for a case where the charges are not near the energy. Light is such a case.", "It leaves the Sun, and the Sun has less energy. Eight minutes later it warms you. In between there are no charges with it, only a moving field.", "So the energy must be in the field. That way of counting works always, the other one only at rest."],
      sense: "Both ways are good for sums. Only one of them says where the energy is.",
    },
    // Take a metal ball of radius 5 cm with some charge on it.
    "1hrtwfe": {
      idea: "where", level: 2,
      typed: [
        { value: 15.8, why: "You let the energy outside go with one over the square of the distance, as the field does. It goes with one over the distance.", mistake: "force-for-energy", work: ["√10 = 3.16", "5 × 3.16 = 15.8 cm"] },
        { value: 5.56, why: "At that distance 90 percent still lie outside. You need the place where 90 percent are inside.", mistake: "stopped-early", work: ["5 / 0.9 = 5.56 cm"] },
        { value: 45, why: "That is the distance from the surface of the ball. The question counts from the center.", mistake: "stopped-early", work: ["50 − 5 = 45 cm"] },
        { value: 500, why: "Beyond 500 cm lies only one hundredth of the energy. So far out you need not go.", mistake: "far-is-most", work: ["5 × 100 = 500 cm"] },
      ],
      solution: ["If 90 percent lie inside, 10 percent lie outside. That is one tenth.", "The field energy outside a radius r goes as 1 / r. Outside 5 cm it is all of it, for in the metal there is no field.", "One tenth is left when r is ten times as large: 10 × 5 = 50 cm."],
      sense: "Half of it lies within 10 cm already. The field energy keeps close to the ball.",
    },
    // When we counted pairs, no infinity turned up. Why does it turn up in the field?
    "1brc3zd": {
      idea: "where", level: 3, options: [null, { mistake: "the-half" }, { mistake: "far-is-most" }],
      solution: ["Write the square of the total field: E₁² + E₂² + 2 E₁ · E₂.", "The last part, added up over all space, is the energy of the pair. That is all that counting pairs knows.", "The first two parts belong to each charge alone. They are the work of making that charge, and counting pairs leaves it out.", "For a ball of radius a this part goes as 1 / a. For a true point a is zero, and it has no limit."],
      sense: "When charges only move, their own parts stay the same. That is why the infinity does no harm in ordinary problems.",
    },
  },
};
