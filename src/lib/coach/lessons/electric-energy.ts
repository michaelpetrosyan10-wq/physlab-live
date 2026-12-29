/** Energy in electric fields: counting pairs, filling balls and capacitors, forces from energy, crystals and nuclei, and where the energy is. */
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, num, PEOPLE, raised, round } from "../write";

/** 1 / (4π ε₀) and ε₀ as the lesson writes them, and the energy of two charges e, 10⁻¹⁵ m apart, in MeV. */
const K = 9e9, E0 = 8.85e-12, EE = 1.44;

const mistakes: Mistake[] = [
  {
    id: "pairs-not-charges", habit: "part", name: "Counted charges instead of pairs",
    thinking: "It feels like each charge brings its own bit of energy, so you counted the charges. Most things do work that way: four apples weigh four times as much as one.",
    why: [
      "Put a single charge in empty space. There's nothing there to push or pull it, so bringing it in costs nothing. Only when a second one comes do you have a pair, and only then is there any energy.",
      "A third charge feels both of the others, so it brings two new pairs, and a fourth brings three. So one charge makes 0 pairs, two make 1, three make 3 and four make 6. The energy grows faster than the number of charges.",
    ],
    fix: "List the pairs: 1 with 2, 1 with 3, 2 with 3, and so on. Give each one its energy, then add them up.",
    always: "The energy is between two charges, so count the pairs, not the charges.",
  },
  {
    id: "the-half", habit: "adding", name: "Lost track of the half",
    thinking: "You know that a half shows up in electric energies, either because each pair has two ends or because a capacitor starts out empty. It's easy to lose that half along the way, or to take it once too often.",
    why: [
      "Suppose the left charge stays put and you bring in the right one, and that costs 2 joules. You could also have kept the right one and brought in the left one, again for 2 joules. But you only do one of the two, so there are 2 joules in all, not 4.",
      "When you add up charge times voltage, you ask every charge in turn, so you hear about each pair twice. That's when you take half. If you went through a list of pairs instead, nothing got counted twice and there's nothing to halve.",
    ],
    fix: "Say how you counted. From charge to charge, take half. From pair to pair, keep all of it.",
    always: "Going charge by charge, take half. Going pair by pair, keep it all.",
  },
  {
    id: "force-for-energy", habit: "names", name: "Used the force instead of the energy",
    thinking: "You used the square of the distance. That's Coulomb's law, the first thing everyone learns about charges, and the two formulas look almost the same.",
    why: [
      "The force is how hard the push is at one spot. The energy is the work for the whole trip in, from far away to that spot. Work is force times distance, so one of the two factors of r cancels.",
      "Take two charges that push with 1 newton when they're 1 meter apart. At 2 meters the push is down to a quarter, but half of the energy is still there. The push out there is weak, but there's still a long way to go.",
    ],
    fix: "For energy and voltage, divide by r once. For force and field, divide by r twice.",
    always: "Force goes as 1 over r squared, energy as 1 over r.",
  },
  {
    id: "sign-of-pair", habit: "direction", name: "Lost a minus sign, or added one",
    thinking: "The size wasn't the problem. A minus sign got lost along the way, or one ended up where it doesn't belong. The numbers look the same for plus and minus charges, so the sign is easy to miss.",
    why: [
      "Think of two magnets that snap together. You have to work to pull them apart, so they have less energy together than far apart. Far apart counts as zero, so together is below zero. A plus and a minus charge do the same.",
      "With two like charges it's the other way around. You had to push them together, and they fly apart when you let go, so their energy is above zero. The energy of a field never goes below zero, because it goes as E², and a square can't be negative.",
    ],
    fix: "Write down the sign of each pair before any numbers: like charges plus, opposite charges minus. The energy of a field is always plus.",
    always: "Like charges plus, opposite charges minus. Write the sign before the number.",
  },
  {
    id: "full-voltage", habit: "change", name: "Used the full voltage for all the charge",
    thinking: "Voltage is energy per coulomb, so charge times voltage should be the energy. And it is, if the voltage is there from the start, as it is with a battery.",
    why: [
      "A capacitor or a ball starts out empty. The first bit of charge comes in at zero volts and costs nothing, and only the last bit has to climb the full voltage. So on average it costs less.",
      "It's like stacking bricks. The first one just sits on the ground, and only the last one goes all the way to the top. So a tower of ten bricks takes about half the work of lifting all ten to the top.",
    ],
    fix: "Ask whether the voltage is there from the start or builds up along with the charge. Between two plates it rises evenly, so take half. For an evenly filled ball it's three fifths.",
    always: "If it starts out empty, it takes less than charge times the final voltage.",
  },
  {
    id: "own-field", habit: "viewpoint", name: "Let a thing push on itself",
    thinking: "You used all the field or all the charge that's there. That would be right for a small extra charge brought in from outside. But here, part of it belongs to the very thing you're looking at.",
    why: [
      "Sit in a basket and pull up on the handles. No matter how strong you are, you won't leave the ground. Nothing can lift itself, and no charge can push itself.",
      "Between two plates the field is E, and each plate makes half of it. If you took one plate away, the other would still have its own half around it, and it wouldn't go anywhere. What pulls on it is the half that the other plate makes.",
    ],
    fix: "Before you multiply, ask what makes the field. Only the part made by the other charges can push.",
    always: "Ask what makes the field. Only the other charges can push.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Mixed up how fast it grows",
    thinking: "You know that one thing changes along with the other, and the hard part is how fast. With prices and weights, twice as much gives twice as much, so that's what comes to mind first. It's easy to mix up whether something counts once, twice or three times, or whether you divide by it.",
    why: [
      "Charge a capacitor to 1 volt, and then to 2 volts. The second time it holds twice the charge, and that charge had to climb twice the voltage. Twice the amount at twice the price costs four times as much.",
      "Sizes are tricky too. Cut the volume of a ball in half and its radius is 0.79 of what it was, not half, because 0.79 × 0.79 × 0.79 is about a half. A ball with half the radius has only an eighth of the volume.",
    ],
    fix: "Find the power before you scale anything. Voltage, charge and field come in squared. For the distance between two charges, you just divide once.",
    always: "Double one thing, and count how many times it appears in the formula.",
  },
  {
    id: "wrong-fixed", habit: "limits", name: "Kept the wrong thing fixed",
    thinking: "When something moves, splits or gets connected, some things stay the same and others change along with it. You kept something fixed that really changes, or changed something that really stays.",
    why: [
      "Pull apart the plates of a capacitor that isn't connected to anything. No charge can get on or off, so Q stays and the voltage has to rise. In ½ Q² / C, C falls, so the energy goes up. With ½ C V² the energy seems to go down, but only if you forget that V has changed.",
      "With a battery connected it's the other way around. The battery keeps V the same, and charge comes and goes.",
    ],
    fix: "First ask what can't change here. If nothing is connected, it's Q. With a battery, it's V. Then use the formula that has that letter in it.",
    always: "Nothing connected: Q stays. Battery connected: V stays.",
  },
  {
    id: "battery-left-out", habit: "part", name: "Lost track of the battery's part",
    thinking: "There are three players here: the capacitor, the battery, and whatever moves the plates. One of them got left out, or one got what belongs to another. The battery is the easiest to forget, because it seems to just sit there and keep the voltage up.",
    why: [
      "A battery does work whenever charge leaves it, and it gets energy back when charge is pushed into it, like when you charge a phone. So it's a player too, just like the plates and your hand.",
      "When the voltage is fixed, it's even the biggest player. When the capacitance grows, the battery gives V² dC. Half of that stays in the capacitor, and the other half is the work of pulling the plates together. If you only look at the capacitor, you see just one half.",
    ],
    fix: "Make three columns: the capacitor, the battery, and the work of the hand or the force. Whatever one of them loses, the others have to gain.",
    always: "If energy seems to disappear, look for what you left out.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Answered a step on the way",
    thinking: "What you found is true, and it belongs to this problem. It's just not quite what the question asked for. After some work it's easy to take it for the answer.",
    why: [
      "Say you found that a capacitor holds 6 joules at the end. If the question is how much work you did, and it already held 2 joules at the start, then only 4 of the 6 came from you.",
      "The unit can help. A million volts per meter is a field, 0.5 MeV may be the cost of one pair, and 40 joules may be what one cubic meter holds. They're all good numbers, but none of them is the whole energy.",
    ],
    fix: "Say in words what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit, then read the question one more time.",
  },
  {
    id: "prefix-slip", habit: "units", name: "Lost a power of ten",
    thinking: "Micro, milli, centi and mega look harmless, because the numbers in front of them are small and friendly. One of those powers of ten got lost, or got left out when the number was squared.",
    why: [
      "A microfarad is a millionth of a farad. If you forget that, a camera flash with 100 µF at 300 volts would hold 4.5 million joules, as much as a glass of gasoline. It really holds 4.5 joules.",
      "Squares are the other trap. The square of 3 × 10⁶ is 9 × 10¹², not 9 × 10⁶, because 3 million times 3 million is 9 million million. The power of ten gets squared too.",
    ],
    fix: "Before you start, write every number in plain units: µ is 10⁻⁶, n is 10⁻⁹, m is 10⁻³, c is 10⁻². And when you square, square the power of ten too.",
    always: "Micro is 10⁻⁶, milli 10⁻³, centi 10⁻². Write it out first.",
  },
  {
    id: "nearest-only", habit: "part", name: "Counted only the nearest ones",
    thinking: "The nearest ones stand out in the picture, and that's where the push or pull is strongest. So it seems fair to leave out everything farther away.",
    why: [
      "In salt, an ion has 6 neighbors that attract it. If you count only those, you get 6 units of energy. But just behind them, 1.41 times as far away, there are 12 ions that repel. Once you count everybody, only 1.75 units are left.",
      "The electric push never ends. It fades slowly, and the farther out you go, the more charges there are. Only the strong force in a nucleus stops at the nearest neighbors. That's why a big nucleus is in trouble: each proton is held by a few and pushed by all.",
    ],
    fix: "With electric forces, count everything, near and far, each at its own distance.",
    always: "The electric force reaches everything, so count the far ones too.",
  },
  {
    id: "energies-add", habit: "adding", name: "Added the energies instead of the fields",
    thinking: "Energy is a plain number, and energies add up. So it seems that each charge brings its own amount of field energy, and that two of them together have the sum.",
    why: [
      "Put two plates with opposite charges face to face. Outside them the two fields cancel. With no field there's no energy, even though each plate alone would have filled that space with it.",
      "Take a field of 3 and a field of 4. Their squares are 9 and 16, which makes 25. If they point the same way, though, the field is 7 and the square is 49. If they point against each other, it's 1. Only at a right angle do you get 25.",
    ],
    fix: "Add the fields first, as arrows, and then square. The part 2 E₁ · E₂ is the energy the two have with each other.",
    always: "Add the fields as arrows first, then square.",
  },
  {
    id: "empty-is-empty", habit: "everyday", name: "Thought empty space holds nothing",
    thinking: "If there's no matter somewhere, it seems like nothing there could hold energy. Everything we know that stores it, like a battery, a spring or a tank of gas, is something you can touch.",
    why: [
      "Sunlight travels through empty space for eight minutes. When it leaves, the Sun has less energy, and when it arrives, your skin gets warm. In between, the energy wasn't in the Sun or in you. It was on its way, in the fields of the light.",
      "Pull two charged plates apart in a vacuum. You do work, and the only new thing you get is more empty space with a field in it. So that's where your work went.",
    ],
    fix: "Think of the field as something real. Wherever it is, it holds ½ ε₀ E² in each cubic meter.",
    always: "Where there's a field there's energy, even in empty space.",
  },
  {
    id: "far-is-most", habit: "picture", name: "Thought the far parts count most",
    thinking: "Space goes on without end, and the field never quite stops. So it seems that most of the energy should be far out, or even that this is what makes it infinite.",
    why: [
      "Take a charged ball with a radius of 1 cm. Half of its field energy is between 1 and 2 cm out, and four tenths is between 2 and 10 cm. Everything beyond that, all the way to the stars, has the last tenth.",
      "The shells do get bigger as you go out, as r². But the energy in each cubic meter fades as 1 over r⁴, and that wins. Going inward toward a point, it's the other way around: every time you halve the radius, the energy doubles.",
    ],
    fix: "Use the rule that the energy outside r goes as 1 over r. There's little far out and a lot close in.",
    always: "The field energy stays close to the charge. The rest of space holds very little.",
  },
  {
    id: "wrong-force", habit: "everyday", name: "Picked the wrong force",
    thinking: "Something has to hold the nucleus together, and gravity and electric attraction are the forces you know from everyday life. The strong force never shows up there, so it doesn't come to mind.",
    why: [
      "Gravity between two protons is weaker than their electric push by a factor with 36 zeros. Both get stronger in the same way as the protons get closer, so gravity never catches up.",
      "The electrons are in a cloud tens of thousands of times wider than the nucleus, and a cloud that pulls equally in all directions doesn't pull at all. In the Sun the electrons are torn off, and the nuclei stay together just fine.",
    ],
    fix: "For each force, ask how strong it is and how far it reaches. At 10⁻¹⁵ m, only the strong force can beat the electric push.",
    always: "Ask how strong a force is, and how far it reaches.",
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
    id: "pairs", name: "The energy is in the pairs",
    spot: "Several charges are at given places, and you want the energy of all of them, or the work it takes to add one or take one away.",
    teach: [
      "Say some people shake hands, everyone with everyone. Two people make one handshake, three make 3, and four make 6. Nobody can do it alone, so each handshake belongs to two people. Electric energy works like that. It doesn't belong to a charge, it belongs to a pair.",
      "Every pair has its price: multiply the two charges, divide by the distance, and multiply by 9 × 10⁹. At twice the distance it's half the price. For like charges the price is plus, because you had to push them together. For opposite charges it's minus, because they came together on their own, and you'd have to pay to separate them.",
      "Now go around and ask everyone how many hands they shook. If you add up the answers, you get twice the number of handshakes. Charge times voltage does the same. q₁ V₁ is the energy the first charge has with all the others, so if you add that up over all the charges, every pair is in there twice. That's why you take half.",
    ],
    see: {
      demo: { plot: "voltsum" },
      guess: "Set the left charge to +2 nC and the right one to −2 nC. What will it cost to bring a third charge of +1 nC to the middle? Look at the voltage there. Then set the right charge to +2 and ask again.",
      saw: "Between the opposite charges, the middle is at 0 V. Bringing the third charge there costs nothing, because its two pairs cancel. Between two plus charges the middle is at 1,800 V, and a billionth of a coulomb times 1,800 V is 1.8 millionths of a joule. That's the price of the two new pairs. The first two charges have their own pair energy the whole time.",
    },
    plan: [
      "List all the pairs. With n charges there are n × (n − 1) / 2 of them.",
      "Write down the sign of each pair: like charges plus, opposite charges minus.",
      "Work out the size of each pair, q₁ q₂ / (4π ε₀ r), using its own distance.",
      "Add them up with their signs. If you were given voltages, add up charge times voltage and take half.",
      "To add or remove one charge, count only the pairs that charge is in.",
    ],
    say: {
      ask: "When one charge sits at some voltage, its energy is just charge times voltage. So why do you take half when you add it up for all the charges?",
      points: ["Charge times voltage is the energy of one charge with all the others", "If you do it for every charge, you count each pair from both ends", "So the sum is twice the energy", "For just one charge, each of its pairs is counted once"],
      model: "Charge times voltage is what one charge has with all the others. If I only ask about that one, each of its pairs is counted once, so there's no half. But if I go around and add this up for all the charges, the pair of A and B comes in twice, once when I ask A and once when I ask B. So the whole sum is double, and I take half.",
    },
    step: "One after another",
    before: { lesson: "electrostatics", what: "voltage as the work per coulomb, and q / (4π ε₀ r) around one charge" },
    make: (r, level): Made | null => {
      const D = [5, 6, 8, 9, 10, 12, 15, 18, 20, 30];
      /** One pair in µJ, from nC and cm. */
      const pair = (a: number, b: number, cm: number) => round((0.9 * a * b) / cm, 8);
      if (level === 1) {
        if (r.chance(0.35)) {
          const n = r.int(3, 7), each = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]), pairs = (n * (n - 1)) / 2;
          const thing = r.pick(["balloons, all charged alike, hang close together", "equally charged ping-pong balls sit on thin glass rods", "strips of plastic, all rubbed with the same cloth, hang from one stick", "charged foam balls hang on threads from one hook"]);
          return {
            question: `${capital(["three", "four", "five", "six", "seven"][n - 3])} ${thing}. Someone has worked out that each pair of them has ${each} µJ on average. How much electric energy do they have all together?`,
            right: { value: pairs * each, why: `${n} charges make ${n} × ${n - 1} / 2 = ${pairs} pairs, and ${pairs} × ${each} = ${num(pairs * each)} µJ.` },
            wrong: [
              { value: n * each, why: `You multiplied by the ${n} charges. But the ${each} µJ belong to a pair, and there are ${pairs} pairs.`, mistake: "pairs-not-charges", work: [`${n} × ${each} = ${num(n * each)} µJ`] },
              { value: 2 * pairs * each, why: "You asked each one for its partners. That counts every pair twice, once from each end.", mistake: "the-half", work: [`${n} × ${n - 1} = ${n * (n - 1)}`, `${n * (n - 1)} × ${each} = ${num(2 * pairs * each)} µJ`] },
              { value: (n - 1) * each, why: `That's the energy one of them has with its ${n - 1} partners. The partners have pairs among themselves too.`, mistake: "stopped-early", work: [`${n - 1} × ${each} = ${num((n - 1) * each)} µJ`] },
            ],
            typed: { unit: "µJ", hint: "How many pairs can you make? The first one has some partners, the second has one new partner fewer, and so on." },
            solution: [`The energy belongs to pairs. The first one has ${n - 1} partners, the second has ${n - 2} new ${n === 3 ? "one" : "ones"}, and so on.`, `${Array.from({ length: n - 1 }, (_, i) => n - 1 - i).join(" + ")} = ${pairs} pairs.`, `${pairs} × ${each} = ${num(pairs * each)} µJ.`],
            sense: n === 3 ? "Three charges make just three pairs. From four on, there are more pairs than charges." : `There are more pairs than charges, so it must be more than ${n} × ${each}.`,
            proof: () => { let sum = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) sum += each; return sum; },
          };
        }
        const q1 = r.pick([5, 10, 15, 20, 25, 30, 40]), q2 = r.pick([10, 15, 20, 30, 40, 50]), d = r.pick(D), U = pair(q1, q2, d), apart = r.chance(0.45);
        const wrong: Made["wrong"] = [
          { value: (U * 100) / d, why: "You divided by the square of the distance. That gives the force between them, in millionths of a newton. For the energy you divide by the distance only once.", mistake: "force-for-energy", work: [`9 × 10⁹ × ${num(q1 * q2 * 1e-18)} / ${num(d / 100)}² = ${num((K * q1 * q2 * 1e-18) / (d / 100) ** 2)}`] },
          { value: U / 2, why: "You took half, but this is just one pair, and you only counted it once.", mistake: "the-half", work: [`½ × ${num(U)} = ${num(U / 2)} µJ`] },
          { value: 2 * U, why: "You counted the pair from both ends. But only one of the two balls had to be moved.", mistake: "the-half", work: [`${num(U)} + ${num(U)} = ${num(2 * U)} µJ`] },
        ];
        return {
          question: apart
            ? `Two small balls hang ${d} cm apart. One carries +${q1} nC and the other −${q2} nC. (nC is a billionth of a coulomb.) How much work does it take to carry them far away from each other?`
            : `Two small balls carry +${q1} nC and +${q2} nC. (nC is a billionth of a coulomb.) They're pushed together from far away until their centers are ${d} cm apart. How much work does that take?`,
          right: { value: U, why: `The pair has ${apart ? "−" : ""}${num(U)} µJ, which is 9 × 10⁹ times both charges, divided by ${num(d / 100)} m.${apart ? " To separate them, you have to pay that back." : ""}` },
          wrong, typed: { unit: "µJ", hint: "For one pair it's 9 × 10⁹ × q₁ × q₂ / r, in coulombs and meters. µJ is a millionth of a joule." },
          solution: [
            `There's one pair, so there's one energy: q₁ q₂ / (4π ε₀ r), and 1 / (4π ε₀) is 9 × 10⁹.`,
            `Multiply the charges: ${q1} × 10⁻⁹ × ${q2} × 10⁻⁹ = ${num(q1 * q2 * 1e-18)}. The distance is ${num(d / 100)} m.`,
            `9 × 10⁹ × ${num(q1 * q2 * 1e-18)} / ${num(d / 100)} = ${num(U * 1e-6)} J, which is ${num(U)} µJ.`,
            ...(apart ? [`They attract, so together they have −${num(U)} µJ, and far apart they have zero. So you have to put in ${num(U)} µJ.`] : []),
          ],
          sense: `A grain of rice weighs about 250 µN, so this energy would lift it about ${num((U / 250) * 100, 2)} cm.`,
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
          question: `Three small charged balls are at the corners of a triangle: A with ${signed(a)} nC, B with ${signed(b)} nC and C with ${signed(c)} nC. A and B are ${ab} cm apart, B and C ${bc} cm, and A and C ${ac} cm. How much electric energy do they have together?`,
          right: { text: `${num(sum)} µJ`, value: sum, why: `The three pairs have ${num(U[0])}, ${num(U[1])} and ${num(U[2])} µJ. With their signs, they add up to ${num(sum)} µJ.` },
          wrong: [
            { text: `${num(plain)} µJ`, value: plain, why: "You gave every pair a plus. But opposite charges come together on their own, so their pair counts as minus.", mistake: "sign-of-pair", work: [`${chain(U.map(Math.abs))} = ${num(plain)} µJ`] },
            { text: `${num(U[0] + U[1])} µJ`, value: U[0] + U[1], why: `The pair of A and C is missing. At ${ac} cm they're the farthest apart, but they still feel each other.`, mistake: "nearest-only", work: [`${chain([U[0], U[1]])} = ${num(U[0] + U[1])} µJ`] },
            { text: `${num(2 * sum)} µJ`, value: 2 * sum, why: "You asked each ball in turn for its energy with the others. That counts every pair from both ends.", mistake: "the-half", work: [`2 × ${bracket(sum)} = ${num(2 * sum)} µJ`] },
            { text: `${num(sum / 2)} µJ`, value: sum / 2, why: "You took half. That goes with charge times voltage, but in a list of pairs nothing is counted twice.", mistake: "the-half", work: [`½ × ${bracket(sum)} = ${num(sum / 2)} µJ`] },
          ],
          solution: [
            "Three charges make three pairs. Write the signs first and then the sizes, using 9 × 10⁹ × q₁ × q₂ / r.",
            ...([["A and B", a, b, ab, U[0]], ["B and C", b, c, bc, U[1]], ["A and C", a, c, ac, U[2]]] as const).map(([who, x, y, d, u]) => `${who} are ${kind(u)}: ${u < 0 ? "−" : ""}9 × 10⁹ × ${Math.abs(x)} × 10⁻⁹ × ${Math.abs(y)} × 10⁻⁹ / ${num(d / 100)} = ${num(u)} µJ.`),
            `All together: ${chain(U)} = ${num(sum)} µJ.`,
          ],
          sense: sum > 0 ? "It's above zero. Bringing these three together cost that much, and you'd get it back by taking them all apart again." : "It's below zero, so you'd have to pay that much to take the group apart.",
          proof: () => byVoltages([a, b, c], gap),
        };
        const volts = [(900 * b) / ab + (900 * c) / ac, (900 * a) / ab + (900 * c) / bc, (900 * a) / ac + (900 * b) / bc].map((v) => round(v, 8)), q = [a, b, c], qv = q.map((x, i) => round((x * volts[i]) / 1000, 8));
        if (volts.some((v) => Math.abs(v) < 1 || Math.abs(v) >= 1e5)) return null;
        const names = ["A", "B", "C"], loud = qv.reduce((s, u) => s + Math.abs(u), 0) / 2;
        return {
          question: `Three charged balls are fixed in place. For each one, someone has worked out the voltage that the other two make there. A carries ${signed(a)} nC and sits at ${num(volts[0], 5)} V, B carries ${signed(b)} nC and sits at ${num(volts[1], 5)} V, and C carries ${signed(c)} nC and sits at ${num(volts[2], 5)} V. How much electric energy do they have together?`,
          right: { text: `${num(sum)} µJ`, value: sum, why: `Charge times voltage gives ${qv.map((x) => num(x)).join(", ")} µJ. That counts each pair twice, so take half of the sum.` },
          wrong: [
            { text: `${num(2 * sum)} µJ`, value: 2 * sum, why: "The half is missing. The pair of A and B gets counted once for A and again for B.", mistake: "the-half", work: [`${chain(qv)} = ${num(2 * sum)} µJ`] },
            { text: `${num(loud)} µJ`, value: loud, why: "The minus signs got lost. If the charge and the voltage have opposite signs, you get a minus.", mistake: "sign-of-pair", work: [`½ × (${chain(qv.map(Math.abs))}) = ${num(loud)} µJ`] },
            { text: `${num(qv[0])} µJ`, value: qv[0], why: "That's the energy A has with the other two. It leaves out the pair of B and C.", mistake: "stopped-early", work: [`${num(a)} nC × ${bracket(volts[0], 5)} V = ${num(qv[0])} µJ`] },
          ],
          solution: [
            "A billionth of a coulomb at 1,000 V has a millionth of a joule, so nC times thousands of volts gives µJ.",
            ...names.map((n, i) => `${n}: ${num(q[i])} × ${bracket(volts[i] / 1000, 5)} = ${num(qv[i])} µJ with the other two.`),
            `The sum is ${chain(qv)} = ${num(2 * sum)} µJ, and it has every pair in it twice.`,
            `Half of that is ${num(sum)} µJ.`,
          ],
          sense: "You'd get the same number by counting pairs. We didn't need any distances here, because they're already in the voltages.",
          proof: () => [[a, b, ab], [b, c, bc], [a, c, ac]].reduce((s, [x, y, d]) => s + bringIn(x * 1e-9, y * 1e-9, d / 100) * 1e6, 0),
        };
      }
      if (r.chance(0.45)) {
        const work = -(U[1] + U[2]), both = Math.abs(U[1]) + Math.abs(U[2]);
        if (work < 0.1 * both) return null;
        const who = r.pick(PEOPLE);
        return {
          question: `Three small charged balls sit on glass rods: A with ${signed(a)} nC, B with ${signed(b)} nC and C with ${signed(c)} nC. A and B are ${ab} cm apart, B and C ${bc} cm, and A and C ${ac} cm. ${who} carries C far away, while A and B stay. How much work does this take?`,
          right: { value: work, why: `C is in two pairs. It has ${num(U[1])} µJ with B and ${num(U[2])} µJ with A, so ${num(-work)} µJ together. Far away that's zero, so it takes ${num(work)} µJ.` },
          wrong: [
            { value: -sum, why: "You took the energy of all three pairs. But A and B stay where they are, so their pair doesn't change.", mistake: "stopped-early", work: [`${chain(U)} = ${num(sum)} µJ`, `Work: ${num(-sum)} µJ`] },
            { value: -U[1], why: `You counted only B, the closer one. But A, ${ac} cm away, pushes or pulls too.`, mistake: "nearest-only", work: [`${num(-U[1])} µJ for the pair of B and C`] },
            { value: both, why: "You added both pairs as if they had the same sign. But one of the two balls holds C back and the other pushes it away.", mistake: "sign-of-pair", work: [`${num(Math.abs(U[1]))} + ${num(Math.abs(U[2]))} = ${num(both)} µJ`] },
            { value: work / 2, why: "You took half. That's for when you add up over all the charges. Here it's just one charge, so each of its pairs is counted once.", mistake: "the-half", work: [`½ × ${num(work)} = ${num(work / 2)} µJ`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "µJ", hint: "Only the pairs with C in them change. What's their energy now, and what is it when C is far away?" },
          solution: [
            "Ask what changes. The pair of A and B stays as it is, and only the two pairs with C in them go away.",
            `B and C are ${kind(U[1])}: ${U[1] < 0 ? "−" : ""}9 × 10⁹ × ${Math.abs(b)} × 10⁻⁹ × ${Math.abs(c)} × 10⁻⁹ / ${num(bc / 100)} = ${num(U[1])} µJ.`,
            `A and C are ${kind(U[2])}: ${U[2] < 0 ? "−" : ""}9 × 10⁹ × ${Math.abs(a)} × 10⁻⁹ × ${Math.abs(c)} × 10⁻⁹ / ${num(ac / 100)} = ${num(U[2])} µJ.`,
            `So C has ${chain([U[1], U[2]])} = ${num(-work)} µJ with the others now, and zero when it's far away.`,
            `To get from ${num(-work)} up to 0, you have to put in ${num(work)} µJ.`,
          ],
          sense: "The answer is above zero, so overall the other two are holding C back.",
          proof: () => byVoltages([a, b, 0], gap) - byVoltages([a, b, c], gap),
        };
      }
      const s = r.pick([5, 6, 9, 10, 12, 15]), q = r.pick([10, 20, 30, 40]), signs = r.pick([[1, 1, 1, 1], [1, -1, 1, -1], [1, 1, -1, -1]] as const), one = pair(q, q, s);
      const sides = [0, 1, 2, 3].reduce((n, i) => n + signs[i] * signs[(i + 1) % 4], 0), across = signs[0] * signs[2] + signs[1] * signs[3], total = one * (sides + across / Math.SQRT2);
      const far = one / Math.SQRT2, all = one * (4 + Math.SQRT2);
      const [thing, place] = r.pick([["small balls", "sit at"], ["metal balls", "are fixed at"], ["foam balls", "hang at"], ["ping-pong balls coated with metal paint", "sit on glass rods at"]] as const);
      return {
        question: `Four ${thing} ${place} the corners of a square with sides of ${s} cm. Going around, their charges are ${signs.map((x) => signed(x * q)).join(", ").replace(/, ([^,]*)$/, " and $1")} nC. How much electric energy do they have together?`,
        right: { text: `${num(total)} µJ`, value: total, why: `The pairs along the sides add up to ${num(sides * one)} µJ, and the two across the diagonals to ${num(across * far)} µJ.` },
        wrong: [
          { text: `${num(sides * one)} µJ`, value: sides * one, why: "You counted the four sides. But four charges make six pairs, and two of them are across the diagonals.", mistake: "nearest-only", work: [`Only the sides: ${num(sides * one)} µJ`] },
          { text: `${num(all)} µJ`, value: all, why: "You gave all six pairs a plus. But a pair with one plus and one minus counts as minus.", mistake: "sign-of-pair", work: [`4 × ${num(one)} + 2 × ${fine(far)} = ${num(all)} µJ`] },
          { text: `${num(2 * total)} µJ`, value: 2 * total, why: "You went from charge to charge and counted each one with its three partners. That counts every pair twice.", mistake: "the-half", work: [`4 charges with 3 partners each: ${num(2 * total)} µJ`] },
          { text: `${num(total / 2)} µJ`, value: total / 2, why: "You took half at the end. But in a list of six pairs, nothing is counted twice.", mistake: "the-half", work: [`½ × ${bracket(total, 4)} = ${num(total / 2)} µJ`] },
        ],
        solution: [
          "Four charges make 4 × 3 / 2 = 6 pairs, four along the sides and two across the diagonals.",
          `A pair along a side has a size of 9 × 10⁹ × (${q} × 10⁻⁹)² / ${num(s / 100)} = ${num(one)} µJ.`,
          `A diagonal is √2 = 1.414 times as long as a side, so a pair across it has ${num(one)} / 1.414 = ${fine(far)} µJ.`,
          sides === 4 ? `All the charges are alike, so every pair counts as plus: 4 × ${num(one)} + 2 × ${fine(far)} = ${num(total)} µJ.` : sides === -4 ? `All four sides connect opposite charges: −${num(4 * one)} µJ. Both diagonals connect like charges: +${num(2 * far)} µJ.` : `Two sides connect like charges and two connect opposite ones, so the sides cancel. Both diagonals connect opposite charges: −${num(2 * far)} µJ.`,
          ...(sides === 4 ? [] : [`Together that's ${num(total)} µJ.`]),
        ],
        sense: total > 0 ? "All four push each other away, so it has to be above zero." : sides === 0 ? "It's below zero, so it takes work to pull the square apart, but not much. All six pairs together have only 1.4 times what a single pair of neighbors has." : "The nearest neighbors attract and only the far ones repel, so it has to be below zero.",
        proof: () => byVoltages(signs.map((x) => x * q), (i, j) => ((j - i) % 2 ? s : s * Math.SQRT2)),
      };
    },
  },
  {
    id: "ball", name: "Charge packed into a ball",
    spot: "Charge fills a ball, like a cloud, a drop or a nucleus. Or you want to know what protons in a nucleus cost, or how much energy comes out when a nucleus splits.",
    teach: [
      "Imagine filling a small room with people who can't stand each other. The first ones walk right in, and the last ones have to push past everybody. With twice as many people, twice as many have to push in, and each one meets twice as much resistance, so it costs four times as much. And if the same crowd goes into a room half as wide, everyone is twice as close together, so it costs twice as much.",
      "That's what the formula (3/5) Q² / (4π ε₀ a) says. Q comes in squared, and you divide by the radius a once. The 3/5 is there because you build the ball in layers, and the early ones are cheap.",
      "In a nucleus the charges are protons. Two charges e have 1.44 MeV when they're 10⁻¹⁵ m apart. When the protons are spread evenly over a ball of radius a, each pair costs 6/5 of 1.44 MeV / a, with a counted in 10⁻¹⁵ m. A nucleus with Z protons has Z (Z − 1) / 2 of these pairs.",
      "Why does it hold together at all? The strong force is much stronger, but it only reaches the nearest neighbors, while the electric push reaches across the whole ball. So each new proton is held by a few and pushed by all, and a very large nucleus is close to flying apart. When it splits, it's the electric energy that comes out.",
    ],
    see: {
      demo: { plot: "nuclearreach" },
      guess: "Both forces are drawn as 1 at a distance of 1. Read them off at 2, about where the next neighbor is. Then go to 6, which is less than halfway across a uranium nucleus. Which of the two is still there?",
      saw: "At 2 the electric force has 25 percent left and the nuclear one has 12 percent, though of a much larger force. At 6 the electric push still has 2.8 percent, and the nuclear one doesn't even have a tenth of 1 percent. So far across a nucleus, a proton only feels the push.",
    },
    plan: [
      "Is it a whole ball, or are you counting pairs of protons?",
      "For a whole ball, use (3/5) Q² / (4π ε₀ a). For protons, it's the number of pairs times 6/5 of 1.44 MeV / a.",
      "To compare two balls, square the factor for the charge and divide by the factor for the radius.",
      "When a ball splits, the parts share its volume, so the radius shrinks only by the cube root.",
      "Look at the last sentence. Does it ask for what's left, or for what's released?",
    ],
    say: {
      ask: "Why can a small nucleus last forever, while a very large one falls apart?",
      points: ["The strong force holds only the nearest neighbors", "The electric push acts between all pairs of protons", "In a larger nucleus each proton has more others pushing it, but no more neighbors holding it", "So at some size the push wins"],
      model: "The strong force holds every particle in a nucleus, but only through the few that are right next to it, and that doesn't get any better in a larger nucleus. The electric push is weaker, but it reaches from one side to the other, so each proton is pushed by all the others. The more protons there are, the harder the push gets, while the hold stays the same. At some size the push wins.",
    },
    step: "Count the pairs of protons",
    before: { lesson: "kinds-of-force", what: "the strong force between protons and neutrons, and how short its range is" },
    make: (r, level): Made | null => {
      const fm = (x: number) => `${num(x)} × 10⁻¹⁵ m`;
      if (level === 1) {
        const kind = r.int(0, 9);
        if (kind < 2) {
          const [name, Z, A] = r.pick([["carbon", 6, 12], ["nitrogen", 7, 14], ["oxygen", 8, 16], ["neon", 10, 20], ["magnesium", 12, 24], ["silicon", 14, 28], ["sulfur", 16, 32], ["argon", 18, 40], ["calcium", 20, 40], ["iron", 26, 56]] as const), all = (Z * (Z - 1)) / 2;
          if (r.chance(0.5)) return {
            question: `${capital(an(name))} nucleus has ${Z} protons and ${A - Z} neutrons. The strong force ties each of them only to its nearest neighbors, a dozen at most. How many protons push on any one proton with the electric force?`,
            right: { value: Z - 1, why: `The electric push reaches across the whole nucleus, so all the others push. That's ${Z} − 1 = ${Z - 1}.` },
            wrong: [
              { value: all, why: `That's the number of pairs in the whole nucleus. But the question is about one proton and its partners.`, mistake: "stopped-early", work: [`${Z} × ${Z - 1} / 2 = ${all}`] },
              { value: Z, why: "You counted the proton itself, but it doesn't push on itself.", mistake: "own-field", work: [`All ${Z} protons push`] },
              { value: 12, why: "Twelve is about how many the strong force can tie to it. But the electric push doesn't stop at the neighbors.", mistake: "nearest-only", work: ["Only the ones that touch it: about 12"] },
            ].filter((w) => Z > 13 || w.value !== 12),
            typed: { unit: "protons", hint: "How far does the electric push reach? And which proton doesn't push?" },
            solution: ["Neutrons have no charge, so they don't push and don't feel a push.", "The electric force never ends, so in a nucleus every proton feels all the others.", `There are ${Z} protons. One of them is the one we're looking at, so ${Z - 1} push on it.`],
            sense: "It's held by a few neighbors and pushed by all the other protons. The more protons there are, the worse that gets.",
            proof: () => { let count = 0; for (let i = 0; i < Z; i++) for (let j = 0; j < i; j++) count += 2; return count / Z; },
          };
          return {
            question: `${capital(an(name))} nucleus has ${Z} protons and ${A - Z} neutrons. How many pairs of particles in it repel each other electrically?`,
            right: { value: all, why: `Only protons are charged, and ${Z} protons make ${Z} × ${Z - 1} / 2 = ${all} pairs.` },
            wrong: [
              { value: Z * (Z - 1), why: "You asked each proton for its partners. That counts every pair from both ends, so take half of it.", mistake: "the-half", work: [`${Z} × ${Z - 1} = ${Z * (Z - 1)}`] },
              { value: Z, why: `You counted the protons. But it takes two of them to push, so count the pairs.`, mistake: "pairs-not-charges", work: [`${Z} protons, ${Z} pushes`] },
              { value: (Z * Z) / 2, why: "You also let each proton make a pair with itself.", mistake: "own-field", work: [`${Z} × ${Z} / 2 = ${num((Z * Z) / 2)}`] },
            ],
            typed: { unit: "pairs", hint: "Which particles are charged? The first one has some partners, and the next has one new partner fewer." },
            solution: ["Neutrons have no charge, so only the protons count.", `Each of the ${Z} protons has ${Z - 1} partners. That makes ${Z} × ${Z - 1} = ${Z * (Z - 1)}, but it counts every pair from both ends.`, `So there are ${Z * (Z - 1)} / 2 = ${all} pairs.`],
            sense: `Six protons make 15 pairs. The number of pairs grows almost as the square of the number of protons.`,
            proof: () => { let sum = 0; for (let i = 1; i < Z; i++) sum += i; return sum; },
          };
        }
        if (kind < 5) {
          const d = r.pick([1.6, 1.8, 2, 2.4, 2.5, 3, 3.2, 3.6, 4, 4.5, 4.8, 5, 6, 7.2]), z = d < 3 ? 1 : r.pick(d < 4.5 ? [1, 2, 3] : [1, 2, 3, 6]), U = (EE * z) / d;
          const who = z === 1 ? "Two protons in a nucleus are" : `A proton comes close to the nucleus of ${{ 2: "helium", 3: "lithium", 6: "carbon" }[z]}, which has ${z} protons. Its distance from the center is`;
          return {
            question: `${who} ${fm(d)}${z === 1 ? " apart" : ""}. We know from salt that two charges e have 14.4 eV when they're 10⁻¹⁰ m apart. How much electric energy do these two have?`,
            right: { value: U, why: `At 10⁻¹⁵ m two charges e have 1.44 MeV. ${z > 1 ? `Here one of the charges is ${z} e, and the` : "The"} distance is ${num(d)} times that, so ${z > 1 ? `${z} × ` : ""}1.44 / ${num(d)} = ${num(U)} MeV.` },
            wrong: [
              { value: (EE * z) / (d * d), why: "You divided by the square of the distance. That's the rule for the force. For the energy you divide by the distance only once.", mistake: "force-for-energy", work: [`${z > 1 ? `${z} × ` : ""}1.44 / ${num(d)}² = ${num((EE * z) / (d * d))} MeV`] },
              { value: (14.4 * z) / d, why: "Going from 10⁻¹⁰ to 10⁻¹⁵ m is a factor of 100,000, not a million. So 14.4 eV becomes 1.44 MeV.", mistake: "prefix-slip", work: [`${z > 1 ? `${z} × ` : ""}14.4 / ${num(d)} = ${num((14.4 * z) / d)} MeV`] },
              { value: U / 2, why: "You took half, but this is just one pair, counted once.", mistake: "the-half", work: [`½ × ${num(U)} = ${num(U / 2)} MeV`] },
            ],
            typed: { unit: "MeV", hint: "The energy goes as one over the distance. How many times closer than 10⁻¹⁰ m are they? A million eV is an MeV." },
            solution: [`10⁻¹⁵ m is 100,000 times less than 10⁻¹⁰ m. The energy goes as one over the distance, so there two charges e have 14.4 × 100,000 = 1,440,000 eV, which is 1.44 MeV.`, `Here the distance is ${times(d)} as large${z > 1 ? `, and one of the charges is ${times(z)} as large` : ""}.`, `${z > 1 ? `${z} × ` : ""}1.44 / ${num(d)} = ${num(U)} MeV.`],
            sense: `Two neighbors in a salt crystal have about 5 eV. Here it's about ${num(U * 2e5, 1)} times as much, just because everything is so much closer together.`,
            proof: () => bringIn(1.6e-19 * z, 1.6e-19, d * 1e-15) / 1.6e-19 / 1e6,
          };
        }
        const U = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), k = r.pick([1, 2, 3, 4, 5]), m = r.pick([1, 2, 3, 4, 0.5]);
        if (k === 1 && m === 1) return null;
        const thing = r.pick(["A round cloud of charged dust", "A round cloud of electrons in a trap", "A foam ball, shot full of electrons,"]), size = m === 1 ? "in a ball of the same size" : m === 0.5 ? "in a ball twice as wide" : `in a ball with ${PART[m]} the radius`;
        return {
          question: `${thing} is filled evenly with charge and has ${U} µJ of electric energy. How much would ${k === 1 ? "the same charge" : `${times(k)} the charge`} have ${size}?`,
          right: { value: U * k * k * m, why: `The energy goes as Q² / a. ${k > 1 ? `The charge brings in a factor of ${k * k}. ` : ""}${m === 1 ? "The radius stays the same." : `The radius brings in a factor of ${num(m)}.`} ${U} × ${num(k * k * m)} = ${num(U * k * k * m)} µJ.` },
          wrong: [
            { value: U * k * m, why: "You let the energy grow in step with the charge. But more charge also pushes back harder, so it comes in squared.", mistake: "grows-evenly", work: [`${U} × ${k}${m === 1 ? "" : ` × ${num(m)}`} = ${num(U * k * m)} µJ`] },
            { value: U * k * k * m * m, why: "You used the square of the radius. That's how the force works, but the energy goes as one over the radius.", mistake: "force-for-energy", work: [`${U}${k === 1 ? "" : ` × ${k * k}`} × ${num(m * m)} = ${num(U * k * k * m * m)} µJ`] },
            { value: U * k * k, why: `You have the charge right, but the size of the ball changes too. In a ${m > 1 ? "smaller ball everything is closer together" : "wider ball everything is farther apart"}.`, mistake: "wrong-fixed", work: [`${U} × ${k * k} = ${num(U * k * k)} µJ`] },
            { value: (U * k * k) / m, why: `Closer together means more push, so ${m > 1 ? "a smaller ball costs more, not less" : "a larger ball costs less, not more"}.`, mistake: "grows-evenly", work: [`${num(U * k * k)} / ${num(m)} = ${num((U * k * k) / m)} µJ`] },
            { value: U * k ** 3 * m, why: "The charge comes in twice, not three times: once for the charge you bring in, and once for the charge that pushes back.", mistake: "grows-evenly", work: [`${U} × ${k ** 3}${m === 1 ? "" : ` × ${num(m)}`} = ${num(U * k ** 3 * m)} µJ`] },
          ],
          typed: { unit: "µJ", hint: "In (3/5) Q² / (4π ε₀ a), what happens when Q or a changes?" },
          solution: ["The energy of an evenly filled ball goes as Q² / a.", `${k === 1 ? "The charge is the same, so Q² doesn't change." : `${capital(times(k))} the charge gives ${k} × ${k} = ${k * k} times the energy, because there's more to bring in and more pushing back.`}`, `${m === 1 ? "The radius is the same." : m < 1 ? "At twice the radius everything is twice as far apart, which gives half the energy." : `${capital(PART[m])} the radius means everything is ${times(m)} as close together, which gives ${times(m)} the energy.`}`, `${U} × ${num(k * k * m)} = ${num(U * k * k * m)} µJ.`],
          sense: "More charge costs more, and so does a smaller ball.",
          proof: () => (U * snowball(k, 1 / m)) / snowball(1, 1),
        };
      }
      const third = (A: number, r0: number) => round(r0 * Math.cbrt(A), 2);
      if (level === 2) {
        if (r.chance(0.6)) {
          const [light, heavy, Z, A, measured] = r.pick(TWINS), a = third(A, r.pick([1.3, 1.35, 1.4])), one = (1.2 * EE) / a, dU = Z * one, whole = ((Z * (Z + 1)) / 2) * one;
          return {
            question: `${capital(heavy)} has ${Z + 1} protons and ${A - Z - 1} neutrons. Its twin ${light} has ${Z} protons and ${A - Z} neutrons. Treat both as evenly filled balls with a radius of ${fm(a)}. Count the pairs of protons: how much more electric energy does ${heavy} have?`,
            right: { value: dU, why: `The extra proton makes ${Z} more pairs. Each costs 6/5 × 1.44 / ${num(a)} = ${fine(one)} MeV, and ${Z} × ${fine(one)} = ${num(dU)} MeV.` },
            wrong: [
              { value: one, why: `That's what one pair costs. But one more proton makes more than one new pair, because it repels each of the ${Z} others.`, mistake: "pairs-not-charges", work: [`1 more proton, 1 × ${fine(one)} MeV`] },
              { value: dU / 2, why: "You used 3/5 for a pair. But in Q × Q each pair shows up twice, so a pair costs 6/5.", mistake: "the-half", work: [`${Z} × 3/5 × 1.44 / ${num(a)} = ${num(dU / 2)} MeV`] },
              { value: whole, why: `That's all the electric energy of ${heavy}. Most of it is there in ${light} too.`, mistake: "stopped-early", work: [`${Z + 1} × ${Z} / 2 = ${(Z * (Z + 1)) / 2} pairs`, `${(Z * (Z + 1)) / 2} × ${fine(one)} = ${num(whole)} MeV`] },
              { value: dU / a, why: "You divided by the radius twice. That's how it would work for a force.", mistake: "force-for-energy", work: [`6/5 × 1.44 / ${num(a)}² = ${fine(one / a)} MeV for one pair`, `${Z} × ${fine(one / a)} = ${num(dU / a)} MeV`] },
            ],
            typed: { unit: "MeV", hint: "How many new pairs does one more proton make? A pair spread over the ball costs 6/5 of 1.44 MeV / a, with a in 10⁻¹⁵ m." },
            solution: [
              `Only protons are charged. ${capital(light)} has ${Z} of them, and ${heavy} has one more. The new one repels each of the ${Z} others, which makes ${Z} more pairs.`,
              `Two charges e at a distance of a = ${fm(a)} have 1.44 / ${num(a)} = ${num(EE / a)} MeV.`,
              `Spread over the ball, a pair costs 6/5 of that: ${fine(one)} MeV.`,
              `${Z} × ${fine(one)} = ${num(dU)} MeV.`,
            ],
            sense: `The measured energies of the two nuclei give about ${num(measured)} MeV. ${Z < 5 ? "With so few protons, an evenly filled ball is a very rough picture, so we can't expect more." : "For such a rough picture, that's good."}`,
            proof: () => (snowball(Z + 1, a) - snowball(Z, a) - snowball(1, a)) * EE,
          };
        }
        const [name, Z, A] = r.pick([["calcium-40", 20, 40], ["iron-56", 26, 56], ["krypton-84", 36, 84], ["silver-107", 47, 107], ["tin-120", 50, 120], ["barium-138", 56, 138], ["gold-197", 79, 197], ["lead-208", 82, 208], ["uranium-238", 92, 238], ["plutonium-239", 94, 239]] as const), a = third(A, r.pick([1.2, 1.25, 1.3])), U = (0.6 * Z * Z * EE) / a;
        return {
          question: `The nucleus of ${name} has ${Z} protons and a radius of ${fm(a)}. Treat it as a ball filled evenly with charge. By the ball formula, how much electric energy does it have?`,
          right: { value: U, why: `(3/5) Q² / (4π ε₀ a) with Q = ${Z} e: 0.6 × ${Z}² × 1.44 / ${num(a)} = ${num(U)} MeV.` },
          wrong: [
            { value: (Z * Z * EE) / a, why: "You brought in all the charge at the full voltage of the finished ball. But the first layers come in for almost nothing, and that's where the 3/5 comes from.", mistake: "full-voltage", work: [`${Z}² × 1.44 / ${num(a)} = ${num((Z * Z * EE) / a)} MeV`] },
            { value: (0.6 * Z * EE) / a, why: `The charge comes in squared, because each of the ${Z} protons is pushed by all the others.`, mistake: "grows-evenly", work: [`0.6 × ${Z} × 1.44 / ${num(a)} = ${num((0.6 * Z * EE) / a)} MeV`] },
            { value: (0.6 * Z * Z * EE) / (a * a), why: "You divided by the square of the radius. That's for forces and fields. For an energy you divide by the radius only once.", mistake: "force-for-energy", work: [`0.6 × ${Z}² × 1.44 / ${num(a)}² = ${num((0.6 * Z * Z * EE) / (a * a))} MeV`] },
          ],
          typed: { unit: "MeV", hint: "Two charges e at 10⁻¹⁵ m have 1.44 MeV. Use the ball formula with Q = Z e." },
          solution: [
            "An evenly filled ball has (3/5) Q² / (4π ε₀ a). We can split that into pieces we know.",
            `Two charges e at a distance of ${fm(a)} have 1.44 / ${num(a)} = ${num(EE / a)} MeV.`,
            `The charge is ${Z} e, and it comes in squared: ${Z} × ${Z} = ${num(Z * Z)}.`,
            `0.6 × ${num(Z * Z)} × 1.44 / ${num(a)} = ${num(U)} MeV.`,
          ],
          sense: `That's ${num(U / A, 2)} MeV for each of the ${A} particles in the nucleus. Even after paying for all the pushing, the strong force holds each of them with about 8 MeV, so the nucleus stays together.`,
          proof: () => snowball(Z, a) * EE,
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([2, 3, 4, 5, 8, 10, 27, 64, 1000]), free = r.chance(0.45), left = 100 * n ** (-2 / 3), answer = free ? 100 - left : left;
        const thing = r.pick(["raindrop", "drop of oil", "drop of mercury", "drop of paint from a spray gun"]);
        return {
          question: `A charged ${thing} bursts into ${num(n)} equal round drops, which fly far apart. The energy of a charged drop goes as Q² over its radius. What percent of the electric energy is ${free ? "released" : "left in the drops"}?`,
          right: { value: answer, why: `Each drop has 1/${num(n)} of the charge and ${num(n ** (-1 / 3))} of the radius. Together, all ${num(n)} drops keep ${num(left)} percent${free ? `, so ${num(answer)} percent is released` : ""}.` },
          wrong: [
            { value: free ? left : 100 - left, why: free ? "That's what the drops keep. The question is about the rest." : "That's what gets released. The question is about what stays in the drops.", mistake: "stopped-early", work: [free ? `${num(left)} percent is left` : `100 − ${num(left)} = ${num(100 - left)}`] },
            { value: free ? 100 - 100 / n : 100 / n, why: "You split up the charge, but let each drop keep the old radius. The drops are smaller, so each one has more energy than that.", mistake: "wrong-fixed", work: [`Each: 1/${num(n)}² of the energy`, `All ${num(n)}: 1/${num(n)}, so ${num(100 / n)} percent is left${free ? ` and ${num(100 - 100 / n)} is released` : ""}`] },
            { value: free ? 100 - 100 * n ** (-5 / 3) : 100 * n ** (-5 / 3), why: `You counted just one drop. There are ${num(n)} of them, and each one keeps its energy.`, mistake: "stopped-early", work: [`One drop has ${num(100 * n ** (-5 / 3))} percent`, ...(free ? [`100 − ${num(100 * n ** (-5 / 3))} = ${num(100 - 100 * n ** (-5 / 3))}`] : [])] },
          ],
          typed: { unit: "%", hint: "How much charge does each drop get? They share the volume too. By what factor does the radius shrink?" },
          solution: [
            `The drops share the charge, so each one has 1/${num(n)} of it. Squared, that's 1/${num(n * n)}.`,
            `They share the volume too. Volume goes as the cube of the radius, so the radius shrinks to ${fine(n ** (-1 / 3))}, the cube root of 1/${num(n)}.`,
            `One drop has 1/${num(n * n)} ÷ ${fine(n ** (-1 / 3))} = ${fine(n ** (-5 / 3))} of the old energy.`,
            `All ${num(n)} drops: ${num(n)} × ${fine(n ** (-5 / 3))} = ${num(n ** (-2 / 3))}, so ${num(left)} percent is left${free ? `, and ${num(answer)} percent is released` : ""}.`,
          ],
          sense: "The drops push each other apart as they fly off, so some energy has to be released. The more drops there are, the more is released.",
          proof: () => { const s = Math.cbrt(1 / n), kept = (100 * n * snowball(1 / n, s)) / snowball(1, 1); return free ? 100 - kept : kept; },
        };
      }
      if (kind === 1) {
        const [name, Z, a0] = r.pick([["thorium-232", 90, 7.4], ["uranium-236", 92, 7.4], ["uranium-239", 92, 7.5], ["plutonium-240", 94, 7.5], ["curium-248", 96, 7.5], ["californium-252", 98, 7.6], ["fermium-256", 100, 7.6]] as const), a = round(a0 + r.pick([-0.1, 0, 0.1]), 2), n = r.pick([2, 2, 3]), U = (0.6 * Z * Z * EE) / a, left = n ** (-2 / 3), free = U * (1 - left);
        return {
          question: `A nucleus of ${name} has ${Z} protons and a radius of ${fm(a)}. It splits into ${n === 2 ? "two" : "three"} equal balls that fly far apart. By the ball formula, how much electric energy is released?`,
          right: { value: free, why: `The whole ball has 0.6 × ${Z}² × 1.44 / ${num(a)} = ${fine(U)} MeV. ${n === 2 ? "Both" : "All three"} parts together keep ${num(100 * left)} percent of it, so ${num(free)} MeV is released.` },
          wrong: [
            { value: U * left, why: "That's what the parts still have. What was released is the difference from before.", mistake: "stopped-early", work: [`${fine(U)} × ${fine(left)} = ${num(U * left)} MeV`] },
            { value: U * (1 - 1 / n), why: `You split up the charge but kept the radius of ${fm(a)}. The parts are smaller, so each one has more energy than that.`, mistake: "wrong-fixed", work: [`${n} × 1/${n * n} = 1/${n} is left`, `${fine(U)} × ${fine(1 - 1 / n)} = ${num(U * (1 - 1 / n))} MeV`] },
            { value: U, why: "That's all the electric energy at the start. But the parts are charged balls too, and they keep a good part of it.", mistake: "stopped-early", work: [`0.6 × ${Z}² × 1.44 / ${num(a)} = ${fine(U)} MeV`] },
            { value: (free * 5) / 3, why: "The 3/5 is missing. A ball is built up layer by layer, and the first layers cost very little.", mistake: "full-voltage", work: [`${Z}² × 1.44 / ${num(a)} = ${fine(U / 0.6)} MeV at the start`, `${fine(U / 0.6)} × ${fine(1 - left)} = ${num((free * 5) / 3)} MeV`] },
          ],
          typed: { unit: "MeV", hint: `Take the energy before minus the energy after. Each part has 1/${n} of the charge and of the volume, but not of the radius.` },
          solution: [
            `Before: 0.6 × ${Z}² × 1.44 / ${num(a)} = ${fine(U)} MeV.`,
            `Each part has 1/${n} of the charge, so 1/${n * n} of Q². It has 1/${n} of the volume, so its radius is ${fine(n ** (-1 / 3))} of the old one.`,
            `One part: 1/${n * n} ÷ ${fine(n ** (-1 / 3))} = ${fine(n ** (-5 / 3))} of the old energy. ${n === 2 ? "Both" : "All three"} together: ${fine(left)} of it.`,
            `Released: 1 − ${fine(left)} = ${fine(1 - left)}, and that fraction of the energy before is ${num(free)} MeV.`,
          ],
          sense: "Burning one atom of carbon gives 4 eV, and this is about a hundred million times more. Some of it gets used up again, because small balls have more surface.",
          proof: () => (snowball(Z, a) - n * snowball(Z / n, a * Math.cbrt(1 / n))) * EE,
        };
      }
      const [light, heavy, Z, A, measured] = r.pick(TWINS), dU = round(measured + r.pick([-0.1, 0, 0.1]), 2), a = (Z * 1.2 * EE) / dU;
      return {
        question: `Measurements say that ${heavy}, with ${Z + 1} protons, has ${num(dU)} MeV more electric energy than its twin ${light}, with ${Z} protons. Both have ${A} particles and nearly the same size. Treat both as evenly filled balls and count the pairs of protons. What radius does that give, in units of 10⁻¹⁵ m?`,
        right: { value: a, why: `The extra proton makes ${Z} more pairs, so one pair costs ${num(dU)} / ${Z} = ${fine(dU / Z)} MeV. That has to be 6/5 × 1.44 / a, so a = ${num(a)}.` },
        wrong: [
          { value: (1.2 * EE) / dU, why: `You gave all of it to one new pair. But the extra proton repels each of the ${Z} others.`, mistake: "pairs-not-charges", work: [`6/5 × 1.44 / ${num(dU)} = ${num((1.2 * EE) / dU)}`] },
          { value: a / 2, why: "You used 3/5 for one pair. But in Q × Q each pair shows up twice, so it costs 6/5.", mistake: "the-half", work: [`${Z} × 3/5 × 1.44 / ${num(dU)} = ${num(a / 2)}`] },
          { value: (Z * EE) / dU, why: "1.44 / a is the energy of two charges at a distance of a, which is only a step on the way. In the ball some pairs are closer and some are farther apart, and the close ones count for more. On average, a pair costs 6/5 of that.", mistake: "stopped-early", work: [`${Z} × 1.44 / ${num(dU)} = ${num((Z * EE) / dU)}`] },
          { value: Math.sqrt(a), why: "You worked with one over the square of the radius. But the energy goes as one over the radius.", mistake: "force-for-energy", work: [`a² = ${num(a)}, so a = ${num(Math.sqrt(a))}`] },
        ],
        typed: { unit: "× 10⁻¹⁵ m", hint: "How many more pairs of protons are there, and what does one of them cost? Then solve 6/5 × 1.44 / a for a." },
        solution: [
          `One more proton with ${Z} others makes ${Z} more pairs.`,
          `So one pair costs ${num(dU)} / ${Z} = ${fine(dU / Z)} MeV.`,
          `In an evenly filled ball a pair costs 6/5 × 1.44 / a = 1.728 / a MeV, with a in units of 10⁻¹⁵ m.`,
          `a = 1.728 / ${fine(dU / Z)} = ${num(a)}.`,
        ],
        sense: "So you can find the size of a nucleus from energies alone. Shooting electrons at it gives nearly the same size, just a little smaller.",
        proof: () => solve((x) => (snowball(Z + 1, x) - snowball(Z, x) - snowball(1, x)) * EE - dU, 0.5, 20),
      };
    },
  },
  {
    id: "capacitor-energy", name: "What a charged capacitor holds",
    spot: "A capacitor is charged, emptied, or connected to another one, and you want its energy, its voltage, or what it gives off.",
    teach: [
      "Imagine filling a tall glass through a hole in the bottom. The first water in doesn't have to climb, and the last has to be pushed all the way to the brim. On average it climbs half the height. A capacitor is like that glass, with charge for the water and voltage for the height.",
      "So the energy is all the charge times half the final voltage, ½ Q V. How much charge goes in for each volt is like the width of the glass, and that's the capacitance C. With Q = C V, the energy becomes ½ C V². The voltage is in there twice, because a fuller glass holds more water, and that water also gets lifted higher.",
      "Try it with small numbers. A capacitor of 2 farads at 3 volts holds 6 coulombs. At an average of 1.5 volts, that's 9 joules. At 6 volts it holds 12 coulombs at an average of 3 volts, which is 36 joules. So twice the voltage gives you four times the energy.",
    ],
    see: {
      demo: { plot: "capacitor" },
      guess: "Set 400 µF and 5 V, and read off the energy: 5.0 mJ. Say you want to store four times as much. You can either make the capacitance larger or raise the voltage. How far do you have to go with each one? Try the voltage first.",
      saw: "Raising the voltage from 5 to 10 V is enough: 20.0 mJ. With the capacitance you'd need four times as much, 1,600 µF, but the slider ends at 1,000, and that only gives you 12.5 mJ at 5 V. The voltage counts twice and the capacitance only once.",
    },
    plan: [
      "Write down what you know in farads, volts and coulombs. µF means 10⁻⁶ F.",
      "Pick the form that has the letters you know: ½ Q V, ½ C V² or ½ Q² / C.",
      "If the voltage drops but doesn't reach zero, take the energy before minus the energy after.",
      "If two capacitors are connected, their total charge stays the same. Use it to find the new voltage.",
    ],
    say: {
      ask: "A 10 volt battery puts 1 coulomb into a capacitor. That coulomb went through 10 volts, so why does the capacitor hold 5 joules and not 10?",
      points: ["The capacitor starts at zero volts", "The first bits of charge cross at almost no voltage, and the last at 10 volts", "On average it's 5 volts", "The other 5 joules turn into heat in the wire"],
      model: "The battery does give 10 joules, because for the battery every bit of charge goes through the full 10 volts. But the capacitor starts out empty, so the first bits of charge arrive at zero volts and only the last ones at 10. On average it's 5 volts, so 5 joules get stored. The other 5 joules turn into heat in the wire along the way.",
    },
    step: "Charge it bit by bit",
    before: { lesson: "dipoles", what: "what a capacitor is, and why its charge and voltage go up together" },
    make: (r, level): Made | null => {
      const [thing, farads, volts, small] = r.pick([
        ["The capacitor in a camera flash", [80, 100, 120, 150, 200], [200, 250, 300, 330], true], ["The capacitor in a heart defibrillator", [50, 80, 100, 120], [1000, 1500, 2000, 2500], true],
        ["A capacitor in a power supply", [220, 330, 470, 680], [50, 80, 100, 160, 320], true], ["A capacitor next to a car stereo", [0.5, 1, 1.5, 2], [12, 13, 14], false],
        ["The backup capacitor in a clock", [0.1, 0.22, 0.47, 1], [3, 5], false], ["A capacitor in a tram, which stores braking energy,", [20, 50, 60, 100], [48, 100, 125], false],
      ] as const);
      const shown = r.pick(farads), V = r.pick(volts), C = small ? shown * 1e-6 : shown, U = 0.5 * C * V * V, cap = `${num(shown)} ${small ? "µF" : "F"}`, inF = small ? `${num(shown)} × 10⁻⁶` : num(shown);
      const like = (e: number) => (e < 20 ? `That would lift an apple about ${num(e, 2)} m.` : e < 2000 ? `That would lift a 10 kg box about ${num(e / 98, 2)} m.` : `That would keep a 10 watt lamp on for about ${num(e / 600, 2)} minutes.`);
      if (level === 1) {
        if (r.chance(0.3)) {
          const Q = C * V, milli = Q < 1;
          return {
            question: `${thing} holds a charge of ${milli ? `${num(Q * 1000)} mC (thousandths of a coulomb)` : `${num(Q)} coulombs`} at ${num(V)} volts. How much energy is stored in it?`,
            right: { value: U, why: `On average the charge crossed at half the voltage: ½ × ${num(Q)} × ${num(V)} = ${num(U)} J.` },
            wrong: [
              { value: Q * V, why: "You let all the charge cross at the full voltage. But at the start there was no voltage at all.", mistake: "full-voltage", work: [`${num(Q)} × ${num(V)} = ${num(Q * V)} J`] },
              ...(milli ? [{ value: 500 * Q * V, why: "The charge is in thousandths of a coulomb. Change it to coulombs first.", mistake: "prefix-slip", work: [`½ × ${num(Q * 1000)} × ${num(V)} = ${num(500 * Q * V)}`] }] : []),
              { value: Q * V / 4, why: "One half is right, because of the average voltage. But all of the charge counts.", mistake: "the-half", work: [`½ × ½ × ${num(Q)} × ${num(V)} = ${num((Q * V) / 4)} J`] },
            ],
            typed: { unit: "J", hint: "Charge times voltage would be right if the voltage had been there from the start. What was it on average?" },
            solution: ["While the capacitor fills up, the voltage rises evenly from 0 to its final value.", `So on average, the charge crosses at ${num(V / 2)} volts.`, `${num(Q)} × ${num(V / 2)} = ${num(U)} J.`],
            sense: like(U), proof: () => area((q) => q / C, 0, Q),
          };
        }
        return {
          question: `${thing} has a capacitance of ${cap} and is charged to ${num(V)} volts. How much energy does it hold?`,
          right: { value: U, why: `½ C V² = ½ × ${inF} × ${num(V)}² = ${num(U)} J.` },
          wrong: [
            { value: 2 * U, why: "The half is missing. The first bits of charge crossed at almost no voltage, and only the last ones at full voltage.", mistake: "full-voltage", work: [`${inF} × ${num(V)}² = ${num(2 * U)} J`] },
            { value: 0.5 * C * V, why: "The voltage comes in squared: once for how much charge goes in, and once for how far it has to climb.", mistake: "grows-evenly", work: [`½ × ${inF} × ${num(V)} = ${num(0.5 * C * V)}`] },
            ...(small ? [{ value: U * 1e6, why: "The µ got lost. A microfarad is a millionth of a farad.", mistake: "prefix-slip", work: [`½ × ${num(shown)} × ${num(V)}² = ${num(U * 1e6)}`] }] : [{ value: C * V, why: "That's the charge in coulombs. To get the energy, you still have to multiply it by the average voltage.", mistake: "stopped-early", work: [`${num(shown)} × ${num(V)} = ${num(C * V)} C`] }]),
          ],
          typed: { unit: "J", hint: `½ C V², with C = ${small ? `${num(shown)} × 10⁻⁶` : num(shown)} F.` },
          solution: ["You know C and V, so use ½ C V².", ...(small ? [`${cap} is ${num(C)} F.`] : []), `V² is ${num(V)} × ${num(V)} = ${num(V * V)}.`, `½ × ${num(C)} × ${num(V * V)} = ${num(U)} J.`],
          sense: like(U), proof: () => fill(C, V),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const low = round(V * r.pick([0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), 3), out = 0.5 * C * (V * V - low * low);
          return {
            question: `${thing} has ${cap}. While it's being used, its voltage falls from ${num(V)} to ${num(low)} volts. How much energy has it given off?`,
            right: { value: out, why: `Before, it had ½ C × ${num(V)}² = ${num(U)} J, and afterward ½ C × ${num(low)}² = ${fine(0.5 * C * low * low)} J. The difference is ${fine(out)} J.` },
            wrong: [
              { value: 0.5 * C * (V - low) ** 2, why: "You squared the drop in voltage. But the first charge to leave does so at the high voltage. Work out both energies and then subtract.", mistake: "grows-evenly", work: [`${num(V)} − ${num(low)} = ${num(V - low)} V`, `½ × ${inF} × ${num(V - low)}² = ${num(0.5 * C * (V - low) ** 2)} J`] },
              { value: 0.5 * C * low * low, why: "That's what is still in it. The question asks how much has left.", mistake: "stopped-early", work: [`½ × ${inF} × ${num(low)}² = ${num(0.5 * C * low * low)} J`] },
              { value: U, why: `That would be everything it had. But at ${num(low)} volts there's still some energy left in it.`, mistake: "stopped-early", work: [`½ × ${inF} × ${num(V)}² = ${num(U)} J`] },
              { value: 2 * out, why: "The half is missing in both energies.", mistake: "full-voltage", work: [`${inF} × (${num(V)}² − ${num(low)}²) = ${num(2 * out)} J`] },
            ],
            typed: { unit: "J", hint: "How much energy does it have at the first voltage, and how much at the second?" },
            solution: [`Before: ½ × ${inF} × ${num(V)}² = ${num(U)} J.`, `After: ½ × ${inF} × ${num(low)}² = ${fine(0.5 * C * low * low)} J.`, `Given off: ½ × ${inF} × (${num(V * V)} − ${num(low * low, 5)}) = ${fine(out)} J.`],
            sense: `At ${num(100 * (low / V))} percent of the voltage, it still has ${num(100 * (low / V) ** 2)} percent of the energy.`,
            // The charge leaves bit by bit, each at the voltage of that moment.
            proof: () => area((q) => q / C, C * low, C * V),
          };
        }
        const want = U;
        return {
          question: `${thing} has ${cap}. It needs to hold ${num(want)} J. To how many volts do you have to charge it?`,
          right: { value: V, why: `From ½ C V² = U we get V² = 2 U / C = ${num(V * V)}, and the square root is ${num(V)} volts.` },
          wrong: [
            { value: V / Math.SQRT2, why: "The half got left out. With U = C V² the voltage comes out too low, and the capacitor would hold only half of what you want.", mistake: "full-voltage", work: [`V² = ${num(want)} / ${num(C)} = ${fine(want / C)}`, `V = ${num(V / Math.SQRT2)} V`] },
            { value: V * V, why: "That's the square of the voltage. You still have to take the square root.", mistake: "stopped-early", work: [`2 × ${num(want)} / ${num(C)} = ${num(V * V)}`] },
            { value: V / 2, why: "You halved where you should have doubled. ½ C V² = U means C V² = 2 U.", mistake: "the-half", work: [`V² = ½ × ${num(want)} / ${num(C)} = ${num((V * V) / 4)}`, `V = ${num(V / 2)} V`] },
          ],
          typed: { unit: "V", hint: "Start from U = ½ C V² and solve for V, step by step." },
          solution: [`½ C V² = ${num(want)} J, so C V² = ${num(2 * want)} J.`, `Divide by C = ${num(C)} F: V² = ${num(V * V)}.`, `The square root is ${num(V)}, so it takes ${num(V)} volts.`],
          sense: `Put it back in: ½ × ${inF} × ${num(V)}² = ${num(want)} J.`,
          proof: () => solve((v) => fill(C, v) - want, 0.1, 5000),
        };
      }
      if (r.chance(0.6)) {
        const c1 = r.pick([10, 20, 30, 40, 50, 60, 100]), c2 = r.pick([10, 20, 30, 40, 50, 60, 100, 150]), v = r.pick([10, 12, 20, 30, 40, 50, 60]), q = c1 * v, before = (0.5 * c1 * v * v) / 1000, now = q / (c1 + c2), after = (0.5 * q * now) / 1000, who = r.pick(PEOPLE);
        return {
          question: `${who} charges a ${c1} µF capacitor to ${v} volts, disconnects it from the battery, and connects its two wires to those of an empty ${c2} µF capacitor. How much energy do the two have together after that?`,
          right: { value: after, why: `The charge of ${num(q)} µC spreads over both. Together they're ${c1 + c2} µF, so the voltage drops to ${fine(now)} V, and ½ Q V = ${num(after)} mJ.` },
          wrong: [
            { value: before, why: "You kept the energy the same. But what can't change here is the charge. When it rushes over, some of the energy turns into heat and a spark.", mistake: "wrong-fixed", work: [`½ × ${c1} × 10⁻⁶ × ${v}² = ${num(before * 1e-3)} J`] },
            { value: (0.5 * (c1 + c2) * v * v) / 1000, why: `You kept the ${v} volts. But there's no battery to hold the voltage anymore, and the same charge now has to fill both.`, mistake: "wrong-fixed", work: [`½ × ${c1 + c2} × 10⁻⁶ × ${v}² = ${num(0.5 * (c1 + c2) * v * v * 1e-6)} J`] },
            { value: 2 * after, why: "The half is missing. A capacitor has ½ Q V.", mistake: "full-voltage", work: [`${num(q)} µC × ${fine(now)} V = ${num(2 * after)} mJ`] },
            { value: (0.5 * c1 * now * now) / 1000, why: "That's what the first one still has. But the second one has some too.", mistake: "stopped-early", work: [`½ × ${c1} × 10⁻⁶ × ${fine(now)}² = ${num(0.5 * c1 * now * now * 1e-6)} J`] },
          ],
          typed: { unit: "mJ", hint: "There's no battery connected, so what can't change? Use that to find the new voltage, and then the energy." },
          solution: [
            `There's no battery connected anymore, so the charge stays: Q = ${c1} µF × ${v} V = ${num(q)} µC.`,
            `Once they're connected, they have the same voltage and act like a single capacitor of ${c1} + ${c2} = ${c1 + c2} µF.`,
            `The new voltage is ${num(q)} / ${c1 + c2} = ${fine(now)} V.`,
            `The energy is ½ × ${num(q)} µC × ${fine(now)} V = ${num(after * 1000)} µJ, which is ${num(after)} mJ.`,
          ],
          sense: `Before, it was ${num(before)} mJ. The rest has turned into heat in the wires, no matter how good they are.`,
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
        question: `${thing} has ${cap} and is charged to ${num(V)} volts. Then it's emptied completely in ${shownTime === 1 ? "one thousandth of a second" : `${shownTime} ${words}`}. How many watts does it give on average during that time? (A watt is a joule per second.)`,
        right: { value: P, why: `It has ½ × ${inF} × ${num(V)}² = ${num(U)} J. Divided by ${num(time)} s, that's ${num(P)} W.` },
        wrong: [
          { value: 2 * P, why: "The half is missing. The voltage falls to zero as it empties, so on average it's only half.", mistake: "full-voltage", work: [`${inF} × ${num(V)}² = ${num(2 * U)} J`, `${num(2 * U)} / ${num(time)} = ${num(2 * P)} W`] },
          { value: U, why: "That's the energy in joules. Watts tell you how much of it comes out each second.", mistake: "stopped-early", work: [`½ × ${inF} × ${num(V)}² = ${num(U)}`] },
          ...(small ? [{ value: U / shownTime, why: `The time is in thousandths of a second. You divided by ${shownTime === 1 ? "one whole second" : `${shownTime} whole seconds`}.`, mistake: "prefix-slip", work: [`${num(U)} / ${shownTime} = ${num(U / shownTime)}`] }] : [{ value: U * time, why: "You multiplied by the time. But the longer it takes, the less comes out each second.", mistake: "grows-evenly", work: [`${num(U)} × ${num(time)} = ${num(U * time)}`] }]),
        ],
        typed: { unit: "W", hint: "First find the energy, ½ C V². Then divide it by the time in seconds." },
        solution: [`The energy is ½ × ${inF} × ${num(V)}² = ${num(U)} J.`, `It comes out in ${num(time)} s.`, `Watts are joules per second: ${num(U)} / ${num(time)} = ${num(P)} W.`],
        sense: P > 3700 ? "That's more than a wall outlet can give. A capacitor can't store much, but it can let go of it very fast." : P > 500 ? "For comparison, an electric kettle takes about 2,000 W. The capacitor gives this only for a moment." : "For comparison, a bright lamp takes about 10 W. The capacitor gives this only for a moment.",
        proof: () => { let left = C * V, given = 0; const bit = left / 2000; for (let i = 0; i < 2000; i++) { given += bit * ((left - bit / 2) / C); left -= bit; } return given / time; },
      };
    },
  },
  {
    id: "plates", name: "The force from a tiny movement",
    spot: "Two charged plates, or the parts of some charged machine, pull on each other. You know the energy or the field, and you want the force or the work of pulling them apart. No battery is connected.",
    teach: [
      "A cart is standing on a hilly road in thick fog. How hard does gravity push it along the road? You don't have to see the slope to find out. Let the cart roll down one meter and check how much of the energy from its height is gone. If that's 50 joules, the push was 50 newtons, because force is the change in energy divided by the distance.",
      "Now do the same with two charged plates that aren't connected to anything, and pull them apart by a millimeter. No charge can leave, so the field stays as strong as it was, and now it fills one more millimeter of space. So there's more energy, and it came from your work. That tells you the plates pull on each other, and with the same force at every gap.",
      "How hard is the pull? It's half of charge times field, ½ Q E. The half is there because each plate makes only half of the field between them, and no plate can pull on itself.",
      "This works even for shapes nobody could calculate. Measure the capacitance in two positions, work out ½ Q² / C for both, and divide the difference by the distance.",
    ],
    see: {
      demo: { plot: "slabpull" },
      guess: "Two charged plates aren't connected to anything. A slab of plastic slides in between them, and the graph shows how much energy is left. (Plastic raises the capacitance. We'll see why in a later lesson.) Does the slab get pulled in or pushed out? And where is the force stronger, at 0 or at 10 cm?",
      saw: "The energy goes down, so the field does work and pulls the slab in. Over the first centimeter it drops by 8 millionths of a joule. Divided by 0.01 m, that's about 0.8 mN, close to the 0.89 mN written below the graph. At 10 cm the curve is much flatter, and the pull is only 0.22 mN. The steeper the energy, the stronger the force.",
    },
    plan: [
      "Is anything connected? If not, the charge Q stays. Then use ½ Q² / C, or ½ Q E for two plates.",
      "For the force on a plate, use only the field that the other plate makes, which is half of E.",
      "For the work, take the energy after minus the energy before.",
      "To get a force from two measured positions, divide the change in energy by the distance.",
      "Check the direction: the force always points toward less energy.",
    ],
    say: {
      ask: "You pull two charged plates apart in empty space. Nothing gets hotter and nothing moves faster, so where did your work go?",
      points: ["The plates attract, so pulling them apart takes work", "The charge stays, so the field between them stays just as strong", "The field now fills more space", "The new space holds the energy that you put in"],
      model: "The plates have opposite charges, so they attract each other, and I have to work to separate them. No charge can leave, so the field between them stays just as strong. But now there's more space with a field in it, and every cubic meter of field holds energy. That new piece of field is where my work went. If I let the plates go back together, I get it back.",
    },
    step: "The pull between two plates",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const E = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5]), Q = r.pick([0.4, 0.5, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].filter((q) => q <= 7 * E)), F = 0.5 * Q * E, plates = r.pick(["Two large metal plates", "Two sheets of metal foil", "The two plates of a big capacitor", "Two flat metal trays, face to face,"]);
        if (r.chance(0.3)) {
          const k = r.pick([2, 3, 4, 5, 10]), wider = r.pick([2, 3, 4, 5]), f0 = r.pick([2, 3, 5, 6, 8, 10, 12, 20]), charge = r.chance(0.6);
          return {
            question: `${plates} carry opposite charges and pull on each other with ${f0} mN. ${charge ? `Then ${times(k)} as much charge is put on each, and the gap stays the same` : `Then the gap is made ${times(wider)} as wide, with nothing connected to them`}. How hard do they pull now? (The gap stays small compared with the plates.)`,
            right: charge ? { value: f0 * k * k, why: `The pull is ½ Q E. Both the charge and the field get ${times(k)} as large, so the pull gets ${k * k} times as large: ${num(f0 * k * k)} mN.` } : { value: f0, why: "The charge stays, and so does the field. So half of charge times field is the same as before." },
            wrong: charge
              ? [
                { value: f0 * k, why: `You let the charge grow but kept the field. The charge makes the field, though, so the field gets ${k} times as strong too.`, mistake: "wrong-fixed", work: [`${f0} × ${k} = ${num(f0 * k)} mN`] },
                { value: f0 * k ** 3, why: "The charge and the field both grow, but that's just two factors, not three.", mistake: "grows-evenly", work: [`${f0} × ${num(k ** 3)} = ${num(f0 * k ** 3)} mN`] },
              ]
              : [
                { value: f0 / (wider * wider), why: "That's the rule for two small charges. Two wide plates are different, because their field doesn't get weaker with distance. So it stays the same, and the pull does too.", mistake: "wrong-fixed", work: [`${f0} / ${wider}² = ${num(f0 / (wider * wider))} mN`] },
                { value: f0 / wider, why: "You kept the voltage and let the field get weaker. But there's no battery to hold the voltage. The charge stays, and so does the field.", mistake: "wrong-fixed", work: [`${f0} / ${wider} = ${num(f0 / wider)} mN`] },
                { value: f0 * wider, why: "That's how the energy grows. The force is how much it grows for each millimeter, and that stays the same.", mistake: "stopped-early", work: [`${f0} × ${wider} = ${num(f0 * wider)} mN`] },
              ],
            typed: { unit: "mN", hint: "The pull is ½ Q E, and E is the charge on each square meter over ε₀. What has changed?" },
            solution: charge
              ? ["The pull is half of charge times field, ½ Q E.", `The field is the charge on each square meter over ε₀, so ${times(k)} the charge also makes ${times(k)} the field.`, `${k} × ${k} = ${k * k}, and ${f0} × ${k * k} = ${num(f0 * k * k)} mN.`]
              : ["Nothing is connected, so the charge stays.", "The field between wide plates is the charge on each square meter over ε₀. The gap doesn't appear in that, so the field stays too.", `So the pull ½ Q E stays at ${f0} mN.`],
            sense: charge ? "There's more charge pulling and more charge being pulled, and both count." : "That's why the energy grows evenly with the gap: each extra millimeter costs the same amount of work.",
            // How fast ½ Q² x / (ε₀ A) grows with the gap, before and after, in units of the first charge.
            proof: () => { const q = charge ? k : 1, x = charge ? 1 : wider; return (f0 * slope((y) => 0.5 * q * q * y, x, 1e-4)) / slope((y) => 0.5 * y, 1, 1e-4); },
          };
        }
        if (r.chance(0.35)) return {
          question: `${plates} carry opposite charges and aren't connected to anything. The field between them is ${num(E)} million volts per meter, and they pull on each other with ${num(F)} N. How much charge is on each of them? Give it in µC, millionths of a coulomb.`,
          right: { value: Q, why: `The pull is half of charge times field, so Q = 2 × ${num(F)} / (${num(E)} × 10⁶) = ${num(Q)} × 10⁻⁶ C.` },
          wrong: [
            { value: Q / 2, why: "You used the full field for the pull. But the plate itself makes half of that field, and it can't pull on itself.", mistake: "own-field", work: [`${num(F)} / ${num(E)} = ${num(Q / 2)}`] },
            { value: Q / 4, why: "The half went in the wrong way around. The pull is ½ Q E, so Q is twice the pull, divided by the field.", mistake: "the-half", work: [`½ × ${num(F)} / ${num(E)} = ${num(Q / 4)}`] },
            { value: 2 * F * E, why: "You multiplied by the field. But with a stronger field, you'd need less charge for the same pull.", mistake: "grows-evenly", work: [`2 × ${num(F)} × ${num(E)} = ${num(2 * F * E)}`] },
          ],
          typed: { unit: "µC", hint: "The pull is half of charge times field. How much charge gives this pull?" },
          solution: ["Each plate feels only the field of the other one, which is half of the field between them.", `So F = ½ Q E, and Q = 2 F / E.`, `2 × ${num(F)} / (${num(E)} × 10⁶) = ${num(Q)} × 10⁻⁶ C, which is ${num(Q)} µC.`],
          sense: `Each square meter carries ε₀ E, here ${num(8.85 * E)} µC, so each plate has an area of ${num(Q / (8.85 * E), 2)} m². A sheet of writing paper has 0.06.`,
          proof: () => solve((q) => slope((x) => (0.5 * (q * 1e-6) ** 2 * x) / (q * 1e-6 / (E * 1e6)), 0.01, 1e-4) - F, 0.01, 50),
        };
        return {
          question: `${plates} carry +${num(Q)} µC and −${num(Q)} µC. The field between them is ${num(E)} million volts per meter. How hard does one plate pull on the other?`,
          right: { value: F, why: `Half of charge times field: ½ × ${num(Q)} × 10⁻⁶ × ${num(E)} × 10⁶ = ${num(F)} N.` },
          wrong: [
            { value: 2 * F, why: "You used the whole field between the plates. But the plate itself makes half of it, and no charge pulls on itself.", mistake: "own-field", work: [`${num(Q)} × 10⁻⁶ × ${num(E)} × 10⁶ = ${num(2 * F)} N`] },
            { value: 4 * F, why: "You counted the charges of both plates. The force on one plate is its own charge times the field that the other one makes.", mistake: "own-field", work: [`${num(2 * Q)} × 10⁻⁶ × ${num(E)} × 10⁶ = ${num(4 * F)} N`] },
            { value: F / 2, why: "You took the half twice. The field of one plate is half of E, and that already takes care of it.", mistake: "the-half", work: [`½ × ½ × ${num(Q)} × ${num(E)} = ${num(F / 2)} N`] },
          ],
          typed: { unit: "N", hint: "Which part of the field does a plate feel? It can't pull on itself." },
          solution: ["Between the plates the fields of both add up, and each makes half.", `A plate feels only the other one's half: ½ × ${num(E)} × 10⁶ = ${num(E * 5e5)} volts per meter.`, `Force is charge times field: ${num(Q)} × 10⁻⁶ × ${num(E * 5e5)} = ${num(F)} N.`],
          sense: `That's about the weight of ${num((F / g) * 1000, 2)} grams.`,
          // The energy ½ Q² x / (ε₀ A) of plates that give this field, and how fast it grows with the gap.
          proof: () => { const q = Q * 1e-6, eA = q / (E * 1e6); return slope((x) => (0.5 * q * q * x) / eA, 0.01, 1e-4); },
        };
      }
      if (level === 2) {
        const U = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), gap = r.pick([1, 2, 4, 5]), k = r.pick([1.5, 2, 2.5, 3, 4, 5]), to = gap * k, ask = r.pick(["energy", "work", "volts"] as const), V = r.pick([200, 300, 400, 500, 600, 800, 1000]);
        const start = `Two charged metal plates are ${gap} mm apart and aren't connected to anything.`;
        if (ask === "volts") return {
          question: `${start} The voltage between them is ${num(V)} volts. ${who} pulls them apart until the gap is ${num(to)} mm. What is the voltage now?`,
          right: { value: V * k, why: `The charge stays, so the field stays. The voltage is the field times the gap, and the gap is ${times(k)} as wide: ${num(V)} × ${num(k)} = ${num(V * k)} V.` },
          wrong: [
            { value: V, why: "Nothing holds the voltage here, because there's no battery. What can't change is the charge.", mistake: "wrong-fixed", work: [`still ${num(V)} V`] },
            { value: V / k, why: "It's true that the capacitance gets smaller. But with the same charge, that means more volts, because V = Q / C.", mistake: "wrong-fixed", work: [`${num(V)} / ${num(k)} = ${num(V / k)} V`] },
            { value: V * k * k, why: "The voltage grows in step with the gap, not with its square.", mistake: "grows-evenly", work: [`${num(V)} × ${num(k)}² = ${num(V * k * k)} V`] },
          ],
          typed: { unit: "V", hint: "What can't change when nothing is connected? What does that mean for the field, and then for the voltage?" },
          solution: ["Nothing is connected, so the charge on the plates stays.", "The field is the charge on each square meter over ε₀, so the field stays too.", `Voltage is field times gap. The gap grows from ${gap} to ${num(to)} mm, so it's ${times(k)} as wide.`, `${num(V)} × ${num(k)} = ${num(V * k)} V.`],
          sense: "The voltage has gone up, and you paid for that by pulling.",
          proof: () => { const field = V / (gap / 1000); return area(() => field, 0, to / 1000); },
        };
        const after = U * k, work = after - U, value = ask === "energy" ? after : work;
        return {
          question: `${start} They have ${U} mJ of electric energy. ${who} pulls them apart until the gap is ${num(to)} mm. ${ask === "energy" ? "How much energy do they have now?" : `How much work does ${who} do?`}`,
          right: { value, why: `The charge stays, and ½ Q² / C grows in step with the gap: ${U} × ${num(k)} = ${num(after)} mJ.${ask === "work" ? ` Of that, ${num(after)} − ${U} = ${num(work)} mJ is new.` : ""}` },
          wrong: [
            ...(ask === "energy" ? [{ value: work, why: `That's what ${who} put in. But the ${U} mJ from before is still there too.`, mistake: "stopped-early", work: [`${num(after)} − ${U} = ${num(work)} mJ`] }] : [{ value: after, why: `That's all the energy at the end. But ${U} mJ of it was there before.`, mistake: "stopped-early", work: [`${U} × ${num(k)} = ${num(after)} mJ`] }]),
            { value: ask === "energy" ? U / k : U - U / k, why: "You used ½ C V² and kept V the same. But with nothing connected, it's the charge that stays, and the voltage rises.", mistake: "wrong-fixed", work: [`C is ${smaller(k)}, ${U} / ${num(k)} = ${num(U / k)} mJ`, ...(ask === "work" ? [`${U} − ${num(U / k)} = ${num(U - U / k)} mJ`] : [])] },
            { value: ask === "energy" ? U * k * k : U * k * k - U, why: "The energy grows in step with the gap. The charge and the field haven't changed, so nothing comes in squared.", mistake: "grows-evenly", work: [`${U} × ${num(k)}² = ${num(U * k * k)} mJ`, ...(ask === "work" ? [`${num(U * k * k)} − ${U} = ${num(U * k * k - U)} mJ`] : [])] },
          ],
          typed: { unit: "mJ", hint: "The charge can't leave. Which of the three forms of the energy has the charge in it, and how does the capacitance change?" },
          solution: [
            "Nothing is connected, so the charge stays. Use the form ½ Q² / C.",
            `The gap gets ${times(k)} as wide, so the capacitance ε₀ A / x becomes ${smaller(k)}.`,
            `The energy gets ${times(k)} as large: ${U} × ${num(k)} = ${num(after)} mJ.`,
            ...(ask === "work" ? [`They started with ${U} mJ, so ${who} put in the difference, ${num(after)} − ${U} = ${num(work)} mJ.`] : []),
          ],
          sense: "The plates attract, so it has to take work to pull them apart, and the energy has to go up.",
          proof: () => { const pull = U / gap, done = area(() => pull, gap, to); return ask === "energy" ? U + done : done; },
        };
      }
      if (r.chance(0.5)) {
        const Q = r.pick([100, 150, 200, 250, 300, 400]), [c1, c2] = r.pick([[100, 80], [120, 100], [150, 120], [200, 160], [250, 200], [60, 50], [90, 75]] as const), dx = r.pick([0.5, 1, 2, 4]);
        const energy = (c: number) => (0.5 * Q * Q) / c, dU = energy(c2) - energy(c1), F = dU / dx, V = (Q * 1000) / c1;
        const machine = r.pick(["An odd-shaped machine has two charged metal parts, and one of them can slide", "Two charged metal combs with interlocking teeth can be pulled apart", "A brass ball hangs in a charged brass bowl and can be lifted out", "A charged metal rod sits inside a metal pipe and can be pulled out"]);
        return {
          question: `${machine}. Nobody can work out the field by hand, but the capacitance can be measured. It's ${c1} pF now, and ${c2} pF after a movement of ${num(dx)} mm. (pF is 10⁻¹² F.) The charge on each part is ${Q} nC, and nothing is connected. How large is the average force along the way, in mN?`,
          right: { value: F, why: `The energy ½ Q² / C grows from ${fine(energy(c1))} to ${fine(energy(c2))} µJ. That's ${fine(dU)} µJ more over ${num(dx)} mm, so the force is ${num(F)} mN.` },
          wrong: [
            { value: (0.5 * V * V * (c1 - c2) * 1e-6) / dx, why: `You used ½ C V² with the starting ${fine(V)} volts. But nothing holds the voltage here. The charge stays, and the voltage rises.`, mistake: "wrong-fixed", work: [`½ × ${fine(V)}² × ${c1 - c2} × 10⁻¹² = ${fine(0.5 * V * V * (c1 - c2) * 1e-12)} J`, `Divided by ${num(dx / 1000)} m: ${num((0.5 * V * V * (c1 - c2) * 1e-12 * 1000) / dx)} N`] },
            { value: 2 * F, why: "The half is missing. The energy of a capacitor is ½ Q² / C.", mistake: "full-voltage", work: [`Q² / C changes by ${fine(2 * dU)} µJ`, `${fine(2 * dU)} / ${num(dx)} = ${num(2 * F)} mN`] },
            { value: dU, why: "That's the change in energy, in µJ. Divide it by the distance to get the force.", mistake: "stopped-early", work: [`${fine(energy(c2))} − ${fine(energy(c1))} = ${fine(dU)}`] },
            { value: energy(c2) / dx, why: "You divided the whole energy by the distance. But the force only depends on how much the energy changes.", mistake: "stopped-early", work: [`${fine(energy(c2))} / ${num(dx)} = ${num(energy(c2) / dx)}`] },
          ],
          typed: { unit: "mN", hint: "The charge stays, so use ½ Q² / C, before and after. Then divide the change in energy by the distance. µJ per mm is mN." },
          solution: [
            "Nothing is connected, so the charge stays, and the energy is ½ Q² / C.",
            `Before: ½ × (${Q} × 10⁻⁹)² / (${c1} × 10⁻¹²) = ${fine(energy(c1) * 1e-6)} J, or ${fine(energy(c1))} µJ.`,
            `After: ½ × (${Q} × 10⁻⁹)² / (${c2} × 10⁻¹²) = ${fine(energy(c2) * 1e-6)} J, or ${fine(energy(c2))} µJ.`,
            `The energy grows by ${fine(dU)} µJ over ${num(dx)} mm.`,
            `Force is the change in energy over the distance: ${fine(dU * 1e-6)} / ${num(dx / 1000)} = ${num(F / 1000)} N, which is ${num(F)} mN.`,
          ],
          sense: "The energy grows as the parts move apart, so the force pulls them back together. Forces point toward less energy.",
          // The charge meets a voltage that has risen by Q/C₂ − Q/C₁. Fill both capacitors bit by bit and compare.
          proof: () => { const q = Q * 1e-9, f = (c: number) => fill(c * 1e-12, q / (c * 1e-12)); return ((f(c2) - f(c1)) / (dx * 1e-3)) * 1000; },
        };
      }
      const A = r.pick([0.01, 0.02, 0.03, 0.04, 0.05]), d = r.pick([2, 3, 4, 5, 6, 8]), m = r.pick([0.2, 0.5, 1, 2, 3, 5]), F = (m / 1000) * g, V = (d / 1000) * Math.sqrt((2 * F) / (E0 * A)), field = V / (d / 1000);
      if (field > 2.2e6 || V > 10000) return null;
      return {
        question: `${who} builds a balance that weighs volts. A level metal plate of ${num(A)} m² hangs from one arm, ${d} mm above a fixed plate of the same size. A voltage between the plates pulls the upper one down just as hard as a weight of ${num(m)} g pulls on the other arm. How many volts is it? Take ε₀ = 8.85 × 10⁻¹².`,
        right: { value: V, why: `The pull on the plate is ½ ε₀ E² A. It has to be ${num(m / 1000)} × 9.8 = ${num(F)} N, so E = ${fine(field)} volts per meter, and over ${d} mm that makes ${num(V)} V.` },
        wrong: [
          { value: V / Math.SQRT2, why: "You took charge times the whole field, Q E. But the plate feels only the half that the other plate makes.", mistake: "own-field", work: [`E² = F / (ε₀ A) = ${fine(F / (E0 * A))}`, `E × ${num(d / 1000)} = ${num(V / Math.SQRT2)} V`] },
          { value: V * Math.sqrt(1000), why: `You put the ${num(m)} g into the formula as if it were kilograms.`, mistake: "prefix-slip", work: [`F = ${num(m)} × 9.8 = ${num(m * g)} N`, `V = ${num(V * Math.sqrt(1000))} V`] },
          { value: V / Math.sqrt(g), why: `You used the mass of ${num(m)} g as a force. But weight is mass times 9.8.`, mistake: "stopped-early", work: [`F = ${num(m / 1000)}`, `V = ${num(V / Math.sqrt(g))} V`] },
        ],
        typed: { unit: "V", hint: "The pull is ½ Q E with Q = ε₀ E A, so it's ½ ε₀ E² A. Set that equal to the weight, find E, and then find the voltage across the gap." },
        solution: [
          `The weight pulls with ${num(m / 1000)} × 9.8 = ${num(F)} N, and the plate has to be pulled just as hard.`,
          "The pull on a plate is ½ Q E, and its charge is Q = ε₀ E A. So F = ½ ε₀ E² A.",
          `E² = 2 F / (ε₀ A) = 2 × ${num(F)} / (8.85 × 10⁻¹² × ${num(A)}) = ${fine(field * field)}.`,
          `E = ${fine(field)} volts per meter.`,
          `Over ${d} mm that's ${fine(field)} × ${num(d / 1000)} = ${num(V)} V.`,
        ],
        sense: "It takes that many volts to match the weight of a paper clip or a coin. Lord Kelvin measured voltages with a balance like this, and all it takes is a ruler and a set of weights.",
        // The energy of plates with the charge of v volts, and how fast it grows with the gap.
        proof: () => solve((v) => slope((x) => (0.5 * ((v * E0 * A) / (d / 1000)) ** 2 * x) / (E0 * A), d / 1000, 1e-6) - F, 1, 20000),
      };
    },
  },
  {
    id: "battery", name: "Count the battery too",
    spot: "Something electric moves while a battery is connected or the voltage is held fixed, like plates on a battery, a voltmeter with moving blades, or a touch screen.",
    teach: [
      "You're pushing a child on a swing while someone else is pulling. If you only look at how fast the child is going, you'll never find out how much work you did. It's the same with a battery. There are always two that put energy in or take it out: the battery, and whatever moves the plates.",
      "Let's try it with numbers. A 10 volt battery is connected to two plates, and they pull together until the capacitance has grown by 1 farad (huge, but easy to calculate with). That takes 10 more coulombs, and the battery lifts each one through 10 volts, so it gives 100 joules. The capacitor has gained ½ × 1 × 10² = 50 joules. The other 50 did the work of pulling the plates together.",
      "It always splits in half like that. That's why the force is ½ V² times how much the capacitance grows for each meter. If you pull the plates apart instead, everything runs in reverse, and both your work and the energy the capacitor loses go into the battery.",
      "V comes in squared. So the force doesn't care about the sign of the voltage, and three times the voltage gives nine times the force.",
    ],
    see: {
      demo: { plot: "capacitor" },
      guess: "Set 500 µF and 10 V, as if a battery held it there, and read off the charge and the energy. Now something gets pulled in, and the capacitance grows to 600 µF while the battery keeps the 10 V. Guess first: how much charge does the battery send, how much energy does that cost it, and how much more does the capacitor hold?",
      saw: "The charge goes from 5.0 to 6.0 mC. The battery moved this 1 mC through 10 V, so it gave 10 mJ. But the capacitor only went from 25.0 to 30.0 mJ, which is 5 more. The other 5 mJ don't show up on the graph, because they did the work of pulling the thing in. It's half and half at every voltage.",
    },
    plan: [
      "Ask what's held fixed. With a battery connected it's V, and with nothing connected it's Q.",
      "Find out how much the capacitance changes, dC.",
      "The battery gives V² dC, the capacitor gains ½ V² dC, and the force does ½ V² dC of work. If C gets smaller, all three run in reverse.",
      "For the force, divide ½ V² dC by the distance dx.",
      "If only the voltage changes, square its factor.",
    ],
    say: {
      ask: "You pull apart two plates that are connected to a battery. You do work, and yet the capacitor ends up with less energy. Where did it all go?",
      points: ["The capacitance falls while the voltage stays", "So charge has to leave the plates", "It's pushed back through the battery, against its voltage", "The battery gains your work and what the capacitor lost"],
      model: "When I pull the plates apart, the capacitance goes down. The battery holds the voltage, so now there's too much charge on the plates, and some of it gets pushed back into the battery. That charges the battery. It gets the work I did, and also the energy the capacitor lost. So nothing is missing, as long as I look at all three of us.",
    },
    step: "Count the battery too",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.6)) {
          const [phrase, noun, from] = r.pick([["the blades of an old voltmeter are twisted", "twist", [40, 50, 60, 80, 100, 120, 150, 200]], ["the plates of a capacitor pull on each other", "pull", [10, 20, 30, 40, 50, 60, 80, 100]], ["the two combs of a tiny motion sensor pull on each other", "pull", [1.5, 2, 3, 4, 5]], ["the thin foil of a loudspeaker is pulled toward a metal plate", "pull", [100, 150, 200, 250, 300]]] as const), v1 = r.pick(from), k = r.pick([2, 3, 4, 5, 6, 10]), thing = [phrase, noun] as const;
          if (r.chance(0.4)) return {
            question: `At ${v1} volts, ${thing[0]} with a certain strength. The voltage is changed, and in the same position the ${thing[1]} is ${k * k} times as strong. What is the voltage now?`,
            right: { value: v1 * k, why: `The ${thing[1]} goes as the square of the voltage. ${k * k} is ${k} squared, so the voltage is ${times(k)} as large: ${num(v1 * k)} V.` },
            wrong: [
              { value: v1 * k * k, why: `You let the ${thing[1]} grow in step with the voltage. But it goes as the square, so it takes much less voltage than that.`, mistake: "grows-evenly", work: [`${v1} × ${k * k} = ${num(v1 * k * k)} V`] },
              { value: k, why: `${k} is the factor. But the question asks for the voltage.`, mistake: "stopped-early", work: [`√${k * k} = ${k}`] },
              { value: (v1 * k * k) / 2, why: `Half of ${k * k} isn't its square root. What number times itself gives ${k * k}?`, mistake: "grows-evenly", work: [`${v1} × ${num((k * k) / 2)} = ${num((v1 * k * k) / 2)} V`] },
            ],
            typed: { unit: "V", hint: `The force is ½ V² times something that stays the same. What factor for V gives ${k * k} for V²?` },
            solution: ["In the same position only the voltage has changed, and it comes in squared.", `V² has grown by a factor of ${k * k}, so the voltage has grown by √${k * k} = ${k}.`, `${v1} × ${k} = ${num(v1 * k)} V.`],
            sense: "There's more charge on both sides, and each side pulls on the other. That's why it grows so fast.",
            proof: () => solve((v) => fill(1, v) / fill(1, v1) - k * k, 1, 5000),
          };
          return {
            question: `At ${v1} volts, ${thing[0]} with a certain strength. How many times as strong is the ${thing[1]} at ${num(v1 * k)} volts, in the same position?`,
            right: { value: k * k, why: `The voltage is ${times(k)} as large, and it comes in squared: ${k} × ${k} = ${k * k}.` },
            wrong: [
              { value: k, why: `You let it grow in step. But ${times(k)} the voltage also puts ${times(k)} the charge on each side, and both count.`, mistake: "grows-evenly", work: [`${num(v1 * k)} / ${v1} = ${k}`] },
              { value: 2 * k, why: `Squaring means ${k} times ${k}, not 2 times ${k}.`, mistake: "grows-evenly", work: [`2 × ${k} = ${2 * k}`] },
              { value: k ** 3, why: "There's a square in the formula, but no cube. The position hasn't changed, so nothing else counts.", mistake: "grows-evenly", work: [`${k} × ${k} × ${k} = ${num(k ** 3)}`] },
            ],
            typed: { unit: "times", hint: "How many times does the voltage appear in ½ V² dC/dx?" },
            solution: [`${num(v1 * k)} is ${times(k)} ${v1}.`, `The force goes as V², so it's ${k} × ${k} = ${k * k} times as strong.`],
            sense: "A square doesn't care about the sign. If you swap the two wires, the force is the same.",
            proof: () => fill(1, v1 * k) / fill(1, v1),
          };
        }
        const [story, volts] = r.pick([["Two metal plates are connected to", [9, 12, 24, 50, 100, 200]], ["The two parts of a pressure sensor are connected to", [3, 5, 9, 12, 24]], ["A tuning capacitor with movable blades is connected to", [9, 12, 24, 50, 100]]] as const), V = r.pick(volts), c1 = r.pick([40, 50, 60, 80, 100, 120, 200]), dC = r.pick([5, 10, 15, 20, 25, 30, 40, 60]);
        return {
          question: `${story} a battery of ${V} volts. As they move, the capacitance grows from ${c1} to ${c1 + dC} pF. (pF is 10⁻¹² F.) How much charge does the battery send onto the plates? Give it in pC, which is 10⁻¹² C.`,
          right: { value: V * dC, why: `The charge is C V, and V stays. So it grows by ${V} × ${dC} = ${num(V * dC)} pC.` },
          wrong: [
            { value: V * (c1 + dC), why: `That's all the charge on the plates at the end. But ${num(V * c1)} pC of it was there before.`, mistake: "stopped-early", work: [`${V} × ${c1 + dC} = ${num(V * (c1 + dC))} pC`] },
            { value: 0.5 * V * V * dC, why: "That's how much the energy of the capacitor grows. The charge has only one V in it.", mistake: "stopped-early", work: [`½ × ${V}² × ${dC} = ${num(0.5 * V * V * dC)}`] },
            { value: 0.5 * V * dC, why: "There's no half here. That goes with the energy. The charge is all of C V.", mistake: "the-half", work: [`½ × ${V} × ${dC} = ${num(0.5 * V * dC)} pC`] },
          ],
          typed: { unit: "pC", hint: "What stays fixed while the battery is connected? The charge is C V, before and after." },
          solution: [`The battery holds the voltage at ${V} V.`, `Before, the charge was ${c1} × ${V} = ${num(c1 * V)} pC. Afterward it's ${c1 + dC} × ${V} = ${num((c1 + dC) * V)} pC.`, `The difference came out of the battery: ${num(V * dC)} pC.`],
          sense: "More capacitance at the same voltage takes more charge. Small currents like this are how a sensor notices movement.",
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
            { value: half, why: `That's what the capacitor ${closer ? "gains. The supply also pays for the work of pulling the plates together" : "loses. The work done on the plates goes into the supply too"}.`, mistake: "battery-left-out", work: [`½ × ${num(V)}² × ${dC} × 10⁻¹² = ${num(half * 1e-6)} J`] },
            { value: held(to), why: "That's all the energy in the capacitor at the end. But the supply only deals with the charge that moves now.", mistake: "stopped-early", work: [`½ × ${to} × 10⁻¹² × ${num(V)}² = ${num(held(to) * 1e-6)} J`] },
          ]
          : ask === "hand"
            ? [
              { value: full, why: `That's what the supply ${closer ? "gives. Half of it stays in the capacitor" : "gets back. Half of that came out of the capacitor"}.`, mistake: "battery-left-out", work: [`${num(V)}² × ${dC} × 10⁻¹² = ${num(full * 1e-6)} J`] },
              { value: held(to), why: `That's what the capacitor holds at the end. The work depends on how much changed.`, mistake: "stopped-early", work: [`½ × ${to} × 10⁻¹² × ${num(V)}² = ${num(held(to) * 1e-6)} J`] },
              { value: half / 2, why: "One half is enough, and it's already in ½ V² dC.", mistake: "the-half", work: [`½ × ½ × ${num(V)}² × ${dC} × 10⁻¹² = ${num((half / 2) * 1e-6)} J`] },
            ]
            : [
              { value: full, why: "You left out the half. That's what the supply gives or gets, and the capacitor has only half of that.", mistake: "battery-left-out", work: [`${num(V)}² × ${dC} × 10⁻¹² = ${num(full * 1e-6)} J`] },
              { value: held(to), why: "That's what it holds at the end. The question asks how much that has changed.", mistake: "stopped-early", work: [`½ × ${to} × 10⁻¹² × ${num(V)}² = ${num(held(to) * 1e-6)} J`] },
              { value: half / V, why: "The voltage comes in squared.", mistake: "grows-evenly", work: [`½ × ${dC} × 10⁻¹² × ${num(V)} = ${num((half / V) * 1e-6)}`] },
            ];
        return {
          question: `Two plates stay connected to a supply that holds them at ${num(V)} volts. ${closer ? `Their own pull brings them closer together` : `${who} pulls them apart`}, and the capacitance goes from ${from} to ${to} pF. (pF is 10⁻¹² F.) ${question.replace("battery", "supply")} Give it in µJ.`,
          right: { value, why: `The capacitance changes by ${dC} pF. The supply's part is V² dC = ${num(full)} µJ. Half of that is the capacitor's part, and the other half is the work done.` },
          wrong, typed: { unit: "µJ", hint: "The voltage is fixed, so a charge of V dC moves. What's that times V? And who gets which half?" },
          solution: [
            `The voltage stays, and the capacitance changes by ${dC} pF. So a charge of V dC = ${num(V)} × ${dC} × 10⁻¹² = ${num(V * dC * 1e-12)} C ${closer ? "comes out of" : "goes back into"} the supply.`,
            `The supply ${closer ? "gives" : "gets"} charge times voltage: ${num(V * dC * 1e-12)} × ${num(V)} = ${num(full * 1e-6)} J, or ${num(full)} µJ.`,
            `The capacitor ${closer ? "gains" : "loses"} ½ V² dC = ${num(half)} µJ.`,
            closer ? `The rest, ${num(full)} − ${num(half)} = ${num(half)} µJ, is the work the pull does.` : `The rest, ${num(full)} − ${num(half)} = ${num(half)} µJ, is the work ${who} did.`,
          ],
          sense: closer ? "What the supply gives has to end up somewhere: half in the capacitor, half in moving the plates." : "The supply gets both the work of the hand and what the capacitor loses. Nothing is missing.",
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
          if (r.chance(0.5)) { const v = r.pick([500, 800, 1000, 1500, 2000]), s = r.pick([1, 2, 3, 4, 5, 8]); return [r.pick(["A metal plate slides sideways between two fixed plates", "A metal rod gets pulled into a metal pipe", "The movable plate of a small loudspeaker is close to a fixed one", "A set of metal blades slides between fixed ones"]), v, s, "mm", "mN", 0.5 * v * v * s * 1e-9 * 1e3] as const; }
          const v = r.pick([5, 10, 15, 20, 30]), s = r.pick([0.01, 0.02, 0.04, 0.05, 0.08]); return [r.pick(["In a phone, a tiny comb of silicon sits between the teeth of a fixed one", "A tiny comb of silicon pushes a mirror in a projector", "A tiny comb of silicon keeps a sensor swinging"]), v, s, "µm", "µN", 0.5 * v * v * s * 1e-6 * 1e6] as const;
        })();
        const per = unitIn === "mm" ? 1e-9 : 1e-6;
        return {
          question: `${thing}. For each ${unitIn} that it moves in, the capacitance grows by ${num(slopeC)} pF. (pF is 10⁻¹² F${unitIn === "µm" ? ", µm is 10⁻⁶ m" : ""}.) A supply holds the voltage at ${num(V)} V. How hard is it pulled in? Give it in ${unitOut}.`,
          right: { value: F, why: `½ V² dC/dx = ½ × ${num(V)}² × ${num(slopeC * per)} = ${num(F * (unitOut === "mN" ? 1e-3 : 1e-6))} N.` },
          wrong: [
            { value: 2 * F, why: "The supply gives V² dC. But half of that goes into the capacitor, and only the other half does the pulling.", mistake: "battery-left-out", work: [`${num(V)}² × ${num(slopeC * per)} = ${num(2 * F * (unitOut === "mN" ? 1e-3 : 1e-6))} N`] },
            { value: F / V, why: "The voltage comes in squared, because there's more charge on the parts and also a stronger field pulling on it.", mistake: "grows-evenly", work: [`½ × ${num(V)} × ${num(slopeC * per)} = ${num((F / V) * (unitOut === "mN" ? 1e-3 : 1e-6))}`] },
            { value: F / 1000, why: `The growth is for each ${unitIn}, not for each ${unitIn === "mm" ? "meter" : "mm"}. So it's a thousand times steeper than you took it to be, ${num(slopeC * per)} F for each meter.`, mistake: "prefix-slip", work: [`½ × ${num(V)}² × ${num((slopeC * per) / 1000)} = ${num((F / 1000) * (unitOut === "mN" ? 1e-3 : 1e-6))} N, which is ${num(F / 1000)} ${unitOut}`] },
          ],
          typed: { unit: unitOut, hint: `The force is ½ V² times how much C grows for each meter. If it's ${num(slopeC)} pF for each ${unitIn}, how many farads is that for each meter?` },
          solution: [
            "The voltage is held fixed, so the force is ½ V² dC/dx, and it points toward more capacitance.",
            `dC/dx is ${num(slopeC)} × 10⁻¹² F for ${unitIn === "mm" ? "10⁻³" : "10⁻⁶"} m, which is ${num(slopeC * per)} F for each meter.`,
            `½ × ${num(V)}² × ${num(slopeC * per)} = ${num(F * (unitOut === "mN" ? 1e-3 : 1e-6))} N, or ${num(F)} ${unitOut}.`,
          ],
          sense: unitOut === "mN" ? "A gram weighs about 10 mN. Electric pulls like this are weak, unless the parts are very small and very close." : "That's tiny. But the comb is thinner than a hair and weighs almost nothing.",
          // Count all three: what the supply gives over a small step, less what the capacitor gains.
          proof: () => { const dx = unitIn === "mm" ? 1e-5 : 1e-8, dC = slopeC * per * dx, c = 1e-10; return ((V * (V * (c + dC) - V * c) - (fill(c + dC, V) - fill(c, V))) / dx) * (unitOut === "mN" ? 1e3 : 1e6); },
        };
      }
      const U = r.pick([3, 4, 6, 8, 10, 12, 20, 24, 30]), k = r.pick([1.5, 2, 2.5, 3, 4, 5]), loose = U * (k - 1), held = U * (1 - 1 / k), first = r.chance(0.5);
      return {
        question: `Two charged plates have ${U} µJ. ${who} pulls them apart until the gap is ${times(k)} as wide. ${first ? "A battery stays connected the whole time and holds the voltage." : "The battery was disconnected before that."} How much work does ${who} do?`,
        right: { value: first ? held : loose, why: first ? `At a fixed voltage the capacitor drops to ${U} / ${num(k)} = ${num(U / k)} µJ. The work is as large as that loss, ${num(held)} µJ, and both go into the battery.` : `The charge stays, so the energy grows to ${U} × ${num(k)} = ${num(U * k)} µJ. Everything new came from the hand: ${num(loose)} µJ.` },
        wrong: [
          { value: first ? loose : held, why: first ? "That would be right without a battery. But here charge leaves the plates as they move apart, so they pull less and less." : "That would be right with a battery holding the voltage. But here the charge can't leave, and the pull stays as strong as at the start.", mistake: "wrong-fixed", work: [first ? `${U} × ${num(k)} − ${U} = ${num(loose)} µJ` : `${U} − ${U} / ${num(k)} = ${num(held)} µJ`] },
          { value: first ? U / k : U * k, why: "That's what the capacitor holds at the end. The question asks how much work was done.", mistake: "stopped-early", work: [first ? `${U} / ${num(k)} = ${num(U / k)} µJ` : `${U} × ${num(k)} = ${num(U * k)} µJ`] },
          { value: first ? 2 * held : loose / 2, why: first ? "That's what the battery gets. Half of it comes from the capacitor and the other half from the hand." : "There's no half here, because there's no battery to take the other part.", mistake: first ? "battery-left-out" : "the-half", work: [first ? `2 × ${num(held)} = ${num(2 * held)} µJ` : `½ × ${num(loose)} = ${num(loose / 2)} µJ`] },
        ],
        typed: { unit: "µJ", hint: first ? "V stays, so use ½ C V². How much does the capacitor lose? And how does the hand compare with the capacitor, when both pay into the battery?" : "Q stays, so use ½ Q² / C. There's nothing else here that could take or give energy." },
        solution: first
          ? [`The battery holds V, so use ½ C V². At ${times(k)} the distance the capacitance is 1/${num(k)} of what it was, and the energy falls to ${num(U / k)} µJ.`, `The capacitor loses ${U} − ${num(U / k)} = ${num(held)} µJ.`, "The charge that leaves carries V² dC into the battery, twice as much as the capacitor loses.", `The other half has to come from the hand: ${num(held)} µJ of work.`]
          : [`Nothing is connected, so Q stays, and the energy ½ Q² / C grows in step with the distance: ${U} × ${num(k)} = ${num(U * k)} µJ.`, "Only the hand can put energy in.", `So the work is ${num(U * k)} − ${U} = ${num(loose)} µJ.`],
        sense: first ? `Without the battery it would take more, ${num(loose)} µJ, because no charge could leave and the pull wouldn't get weaker.` : `With the battery connected it would take less, ${num(held)} µJ, because charge would leave and the pull would get weaker.`,
        // The pull at the start is U over the distance. With a battery it fades with the square of the distance, without one it stays.
        proof: () => area((x) => (first ? U / (x * x) : U), 1, k),
      };
    },
  },
  {
    id: "crystal", name: "Adding up a salt crystal",
    spot: "Ions are lined up in a row or a crystal, with plus and minus alternating, and you want to know what it takes to pull them apart.",
    teach: [
      "Imagine you're an ion in a crowd that's lined up like a chessboard. Right next to you are your friends, who pull you closer. Just behind them are people like yourself, who push you away, and behind those are friends again. How well are you held? Your nearest friends alone would hold you very tightly, but the ones behind them undo most of it, the next ones give some of it back, and so on forever.",
      "In salt, all of that together comes to 1.748 times the energy of one pair of neighbors. That number belongs to the pattern, not to salt itself. Any crystal that's stacked the same way has it, no matter which ions it's made of.",
      "So there are two steps. First find the energy of one pair of neighbors: 14.4 eV divided by their distance in units of 10⁻¹⁰ m. If each ion has two charges e, it's four times that. Then multiply by 1.748. That gives you the energy for a pair, one ion of each kind.",
      "The measured energy is about a tenth lower, because the electron clouds touch and push on each other. If that push has a steepness of n, it takes back 1/n.",
    ],
    see: {
      demo: { plot: "saltwell" },
      guess: "With a steepness of 9, it takes 7.96 eV to pull out a pair. Electric attraction alone would give 8.95. If the push were steeper, say 12, would the crystal hold together more tightly or less?",
      saw: "More tightly: 8.21 eV. A steeper push is like a harder wall. It only matters at the very last moment, so it takes back less, one twelfth instead of one ninth. A soft push with a steepness of 5 takes back a fifth, and only 7.16 eV is left. The lowest point stays at 2.81, because that distance was measured.",
    },
    plan: [
      "For one pair of neighbors, take 14.4 eV divided by the distance in 10⁻¹⁰ m. If each ion has two charges, multiply by 4.",
      "Is it about the whole crystal? Then multiply by 1.748, for each pair of ions.",
      "For a short row or a small patch, make a list. Attraction is plus, repulsion is minus, and you divide each one by its distance.",
      "If the push of the electron clouds has a steepness of n, take away 1/n.",
    ],
    say: {
      ask: "In salt, each ion has 6 opposite neighbors. So why isn't it held six times as tightly as in a single pair?",
      points: ["Behind the 6 neighbors are 12 ions of its own kind, only 1.41 times as far away", "They repel and undo most of the attraction", "Farther out it keeps going, attracting and repelling in turn", "In the end 1.748 is left"],
      model: "The 6 neighbors do pull on it, and they alone would give 6. But only a little farther away there are 12 ions of its own kind, and they push, which takes away more than 8. Then come 8 more that pull, and so on outward, with each layer working against the one before it. Once you count them all, 1.748 is left, a little less than the pull of two neighbors.",
    },
    step: "How to add up forever",
    make: (r, level): Made | null => {
      const [salt, d, z] = r.pick(SALTS), pair = (14.4 * z * z) / d, two = z === 2, ions = two ? "Each ion has two electrons too many or too few" : "Each ion has one electron too many or too few";
      const top = two ? "4 × 14.4" : "14.4", apart = `${num(d)} × 10⁻¹⁰ m`;
      const elec = (gap: number) => -bringIn(1.6e-19 * z, -1.6e-19 * z, d * gap * 1e-10) / 1.6e-19;
      if (level === 1) {
        const [gaps, where] = r.pick([[1, "Take two neighbors, a plus and a minus."], [1, "Take two neighbors, a plus and a minus."], [2, "Take a plus and the next plus along the same row, two gaps away."], [3, "Take a plus and the minus three gaps away along the same row."]] as const), U = pair / gaps, alike = gaps === 2;
        return {
          question: `In a crystal of ${salt}, neighbors are ${apart} apart. ${ions}. ${where} How many eV ${alike ? "would they release if they flew apart" : "does it take to pull just these two apart"}? Two charges e have 14.4 eV when they're 10⁻¹⁰ m apart.`,
          right: { value: U, why: `The energy goes as one over the distance: ${top} / ${gaps === 1 ? num(d) : `(${gaps} × ${num(d)})`} = ${fine(U)} eV.` },
          wrong: [
            { value: U / (d * gaps), why: "You divided by the square of the distance. That's the rule for the force. For the energy you divide by the distance only once.", mistake: "force-for-energy", work: [`${top} / ${num(d * gaps)}² = ${num(U / (d * gaps))} eV`] },
            ...(two ? [{ value: U / 4, why: "Here each ion has two charges e. Two times two makes the energy four times as large.", mistake: "stopped-early", work: [`14.4 / ${num(d * gaps)} = ${num(U / 4)} eV`] }, { value: U / 2, why: "You doubled it. But both ions have twice the charge, and 2 × 2 is 4.", mistake: "grows-evenly", work: [`2 × 14.4 / ${num(d * gaps)} = ${num(U / 2)} eV`] }] : []),
            ...(gaps > 1 ? [{ value: pair, why: `That's the energy of two neighbors. But these two are ${gaps} gaps apart.`, mistake: "nearest-only", work: [`${top} / ${num(d)} = ${fine(pair)} eV`] }] : []),
            { value: U / 2, why: "You took half, but this is just one pair, counted once.", mistake: "the-half", work: [`½ × ${fine(U)} = ${num(U / 2)} eV`] },
            { value: U * 1.748, why: "The 1.748 belongs to the whole crystal. But this is only about two ions.", mistake: "stopped-early", work: [`1.748 × ${fine(U)} = ${num(U * 1.748)} eV`] },
          ],
          typed: { unit: "eV", hint: `How many times farther apart than 10⁻¹⁰ m are they?${two ? " And how much larger do you get when you multiply the two charges?" : ""}` },
          solution: [
            "Two charges e have 14.4 eV when they're 10⁻¹⁰ m apart, and the energy goes as one over the distance.",
            ...(two ? ["Here each ion has a charge of 2 e. Multiplying the two gives 4 times as much, so use 4 × 14.4 = 57.6 eV."] : []),
            ...(gaps > 1 ? [`They're ${gaps} × ${num(d)} = ${num(gaps * d)} units apart.`] : []),
            `${num(14.4 * z * z)} / ${num(gaps * d)} = ${fine(U)} eV.`,
          ],
          sense: "One electron volt is what an electron gets from 1 volt. Batteries give a few volts because atoms and ions trade a few eV with each other.",
          proof: () => elec(gaps),
        };
      }
      const M = 1.748, whole = M * pair;
      if (level === 2) {
        if (r.chance(0.3)) {
          return {
            question: `By electric attraction alone, it takes ${fine(whole)} eV for each pair of ions to pull a crystal of ${salt} apart into single ions. It's stacked like table salt, where the number for the whole crystal is 1.748. ${ions}. How far apart are neighbors, in units of 10⁻¹⁰ m?`,
            right: { value: d, why: `The energy is 1.748 × ${top} / r, so r = 1.748 × ${top} / ${fine(whole)} = ${num(d)}.` },
            wrong: [
              { value: d / M, why: "You took it as the energy of a single pair of neighbors. But in the crystal, all the other ions count too.", mistake: "nearest-only", work: [`${top} / ${fine(whole)} = ${num(d / M)}`] },
              { value: d / 2, why: "You halved the energy of the crystal. But 1.748 is already for a pair, one ion of each kind.", mistake: "the-half", work: [`½ × 1.748 × ${top} / ${fine(whole)} = ${num(d / 2)}`] },
              ...(two ? [{ value: d / 4, why: "Each ion has two charges e, so at a distance of 1 a pair has 4 times 14.4 eV.", mistake: "stopped-early", work: [`1.748 × 14.4 / ${fine(whole)} = ${num(d / 4)}`] }] : [{ value: Math.sqrt(d), why: "You worked with one over the square of the distance. For energies it's one over the distance.", mistake: "force-for-energy", work: [`r² = ${num(d)}, so r = ${num(Math.sqrt(d))}`] }]),
            ],
            typed: { unit: "× 10⁻¹⁰ m", hint: "How do you get the energy from the distance? Write that down, and then solve it for the distance." },
            solution: [`One pair of neighbors at a distance r has ${top} / r eV${two ? ", because each ion has two charges" : ""}.`, `The whole crystal has 1.748 times that for each pair of ions: 1.748 × ${top} / r = ${fine(whole)} eV.`, `So r = 1.748 × ${num(14.4 * z * z)} / ${fine(whole)} = ${num(d)}.`],
            sense: "In crystals like this, neighbors are between 2 and 4 units apart, about the size of an atom.",
            proof: () => solve((x) => (cube(3) * bringIn(1.6e-19 * z, 1.6e-19 * z, x * 1e-10)) / 1.6e-19 - whole, 0.5, 10),
          };
        }
        const single = r.chance(0.35), U = single ? whole / 2 : whole;
        return {
          question: `${capital(salt)} is stacked like table salt, with neighbors ${apart} apart. ${ions}. By electric attraction alone, how many eV does it take to pull the crystal apart into single ions, ${single ? "counted for each single ion, plus or minus" : "for each pair of ions"}? For this pattern the number is 1.748.`,
          right: { value: U, why: `One pair of neighbors has ${top} / ${num(d)} = ${fine(pair)} eV. The whole crystal has 1.748 times that for each pair of ions: ${fine(whole)} eV.${single ? ` Two ions share that, so it's ${fine(U)} eV for each one.` : ""}` },
          wrong: [
            { value: pair, why: "That's one pair of neighbors by itself. In the crystal, each ion also feels all the others.", mistake: "nearest-only", work: [`${top} / ${num(d)} = ${fine(pair)} eV`] },
            single
              ? { value: whole, why: "That's what one ion has with all the others. If you add it up for all the ions, every pair is in there twice. So each ion gets half.", mistake: "the-half", work: [`1.748 × ${fine(pair)} = ${fine(whole)} eV`] }
              : { value: whole / 2, why: "You halved it. But 1.748 is already for a pair, one ion of each kind, so the half has been taken care of.", mistake: "the-half", work: [`½ × ${fine(whole)} = ${num(whole / 2)} eV`] },
            { value: 6 * pair, why: "You counted the 6 nearest neighbors. But just behind them are 12 ions that repel, and they take away most of it.", mistake: "nearest-only", work: [`6 × ${fine(pair)} = ${num(6 * pair)} eV`] },
            ...(two ? [{ value: U / 4, why: "Each ion has two charges e. Two times two makes every pair four times as strong.", mistake: "stopped-early", work: [`${single ? "½ × " : ""}1.748 × 14.4 / ${num(d)} = ${num(U / 4)} eV`] }] : [{ value: U / d, why: "You divided by the square of the distance. That's for forces.", mistake: "force-for-energy", work: [`${single ? "½ × " : ""}1.748 × 14.4 / ${num(d)}² = ${num(U / d)} eV`] }]),
          ],
          typed: { unit: "eV", hint: `Start with one pair of neighbors: 14.4 eV at 10⁻¹⁰ m, and less when they're farther apart.${two ? " Don't forget the double charges." : ""} Then use the number for the pattern.${single ? " And whose energy is that?" : ""}` },
          solution: [
            ...(two ? ["Each ion has a charge of 2 e, so at 10⁻¹⁰ m a pair has 4 × 14.4 = 57.6 eV."] : []),
            `One pair of neighbors: ${num(14.4 * z * z)} / ${num(d)} = ${fine(pair)} eV.`,
            "With all the other ions, near and far, it becomes 1.748 times as much. That number comes from the pattern, and the pattern is the same as in table salt.",
            `1.748 × ${fine(pair)} = ${fine(whole)} eV. That's what one ion has with all the others.`,
            single ? `Every pair belongs to two ions, so each one gets half: ${fine(U)} eV.` : "If you add that up over all the ions, every pair is in there twice. So each ion gets half of it, and a plus and a minus ion together get all of it.",
          ],
          sense: two ? "Double charges hold together about four times as strongly as single ones. That's why these crystals melt only at very high temperatures." : `For table salt it's ${single ? "4.48" : "8.95"} eV, with 2.81 units between neighbors. If they're closer you should get more, and if they're farther apart, less.`,
          // The neutral cubes of the lesson, ion by ion.
          proof: () => cube(3) * elec(1) * (single ? 0.5 : 1),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const n = r.pick([6, 7, 8, 9, 10, 12]), left = whole * (1 - 1 / n);
        return {
          question: `${capital(salt)} is stacked like table salt, with neighbors ${apart} apart. ${ions}. When their electron clouds touch, they push each other away, and the energy of that push goes as 1/r to the power ${n}. How many eV does it take, for each pair of ions, to pull the crystal apart?`,
          right: { value: left, why: `Electric attraction alone gives 1.748 × ${top} / ${num(d)} = ${fine(whole)} eV. The push takes back 1/${n} of it, so ${fine(left)} eV is left.` },
          wrong: [
            { value: whole * (1 + 1 / n), why: "You added the push. But it works against the attraction, so it makes the crystal easier to pull apart.", mistake: "sign-of-pair", work: [`${fine(whole)} + ${fine(whole / n)} = ${num(whole * (1 + 1 / n))} eV`] },
            { value: whole, why: "That's what electric attraction alone would give. But the clouds push back where they touch, so you have to take that away.", mistake: "stopped-early", work: [`1.748 × ${top} / ${num(d)} = ${fine(whole)} eV`] },
            { value: whole / n, why: "That's the energy of the push. What holds the crystal together is the rest.", mistake: "stopped-early", work: [`${fine(whole)} / ${n} = ${fine(whole / n)} eV`] },
            { value: left / 2, why: "You halved it one more time. But 1.748 is already for a pair, one ion of each kind.", mistake: "the-half", work: [`½ × ${fine(left)} = ${num(left / 2)} eV`] },
          ],
          typed: { unit: "eV", hint: `First use electric attraction alone. Then remember that at the lowest point, a tiny stretch changes both energies by equal amounts. The push changes ${n} times as fast.` },
          solution: [
            `Electric attraction alone: 1.748 × ${num(14.4 * z * z)} / ${num(d)} = ${fine(whole)} eV.`,
            `Imagine stretching every gap by 1 percent. The electric energy goes as 1/r, so it changes by 1 percent, and the energy of the push changes by ${n} percent of itself.`,
            "The ions sit where the total is lowest. A tiny stretch there changes nothing, so the two changes must be equally large.",
            `So the push has 1/${n} of ${fine(whole)} eV, or ${fine(whole / n)} eV.`,
            `That leaves ${fine(whole)} − ${fine(whole / n)} = ${fine(left)} eV.`,
          ],
          sense: `The steeper the push, the less it takes back. In real crystals, about a tenth is missing.`,
          // Find the strength of the push for which the lowest point lies at the measured distance, and read off the depth.
          proof: () => { const E = (x: number, b: number) => -whole / x + b / x ** n, b = solve((q) => slope((x) => E(x, q), 1), 0, whole); return -E(1, b); },
        };
      }
      if (kind === 1) {
        const n = r.int(3, 6), parts = Array.from({ length: n - 1 }, (_, i) => (i % 2 ? -1 : 1) * (n - 1 - i) / (i + 1)), sum = parts.reduce((s, p) => s + p, 0), U = sum * pair, loud = parts.reduce((s, p) => s + Math.abs(p), 0) * pair;
        const lines = parts.map((p, i) => `${n - 1 - i} ${n - 1 - i === 1 ? "pair" : "pairs"} at distance ${i + 1}, ${p > 0 ? "attracting" : "repelling"}: ${p > 0 ? "+" : "−"}${num(Math.abs(p))}`);
        return {
          question: `Cut a short row of ${n} ions out of a crystal of ${salt}: plus, minus, plus and so on, with gaps of ${apart}. ${ions}. By electric forces alone, how many eV does it take to pull this little row apart into single ions?`,
          right: { value: U, why: `In units of one pair of neighbors, the sum is ${fine(sum)}. One pair of neighbors has ${fine(pair)} eV, so it takes ${fine(sum)} × ${fine(pair)} = ${fine(U)} eV.` },
          wrong: [
            { value: (n - 1) * pair, why: `You counted the ${n - 1} pairs of neighbors. But the ions farther apart feel each other too, and the ones two gaps apart repel.`, mistake: "nearest-only", work: [`${n - 1} × ${fine(pair)} = ${num((n - 1) * pair)} eV`] },
            { value: loud, why: "You counted every pair as attracting. Ions of the same kind repel, so they make it easier to pull the row apart.", mistake: "sign-of-pair", work: [`All with a plus: ${num(loud)} eV`] },
            { value: 2 * U, why: "You asked each ion in turn for its energy with the others. That counts every pair twice.", mistake: "the-half", work: [`2 × ${fine(sum)} × ${fine(pair)} = ${num(2 * U)} eV`] },
            { value: 0.5 * n * 1.3863 * pair, why: "You used the number for a row that never ends. But in a short row, the ions at the ends have a neighbor on only one side.", mistake: "wrong-fixed", work: [`½ × ${n} × 1.386 × ${fine(pair)} = ${num(0.5 * n * 1.3863 * pair)} eV`] },
          ],
          typed: { unit: "eV", hint: `How many pairs are there at distance 1, at distance 2, and so on? Which of them attract? A row of ${n} has ${(n * (n - 1)) / 2} pairs.` },
          solution: [
            `One pair of neighbors has ${num(14.4 * z * z)} / ${num(d)} = ${fine(pair)} eV. We'll use that as the unit, and count attraction as plus.`,
            ...(lines.length <= 4 ? lines.map((l) => `${l}.`) : [`${lines.slice(0, 3).join(". ")}.`, `${lines.slice(3).join(". ")}.`]),
            `Together: ${chain(parts)} = ${fine(sum)}.`,
            `${fine(sum)} × ${fine(pair)} = ${fine(U)} eV.`,
          ].slice(0, 7),
          sense: `That's ${num(sum / n)} units for each ion. In a very long row it would be 0.693, because hardly any ions are at an end.`,
          proof: () => { let total = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) total += 0.5 * ((i + j) % 2 ? 1 : -1) * elec(Math.abs(i - j)); return total; },
        };
      }
      const flat = 2 - 1 / Math.SQRT2, U = flat * pair;
      return {
        question: `Think of a single flat layer of ${salt}, with plus and minus like a chessboard and neighbors ${apart} apart. ${ions}. Take the smallest neutral square around one ion. It cuts through the 4 nearest neighbors on its sides, so half of each counts, and through the 4 ions at its corners, so a quarter of each counts. How tightly does this square hold the ion in the middle, in eV?`,
        right: { value: U, why: `The sides give 4 × ½ = 2 at distance 1. The corners give 4 × ¼ = 1 at distance 1.414, and that one repels. 2 − 0.707 = 1.293, and times ${fine(pair)} eV that's ${fine(U)} eV.` },
        wrong: [
          { value: 2 * pair, why: "You counted only the nearest neighbors. But the ions at the corners are the same kind as the one in the middle, and they repel it.", mistake: "nearest-only", work: [`4 × ½ × ${fine(pair)} = ${num(2 * pair)} eV`] },
          { value: (4 - 4 / Math.SQRT2) * pair, why: "You counted all 8 ions in full. But only half of a side ion and a quarter of a corner ion are inside. Otherwise the square isn't neutral.", mistake: "stopped-early", work: [`4 − 4 / 1.414 = ${fine(4 - 4 / Math.SQRT2)}`, `${fine(4 - 4 / Math.SQRT2)} × ${fine(pair)} = ${num((4 - 4 / Math.SQRT2) * pair)} eV`] },
          { value: (2 + 1 / Math.SQRT2) * pair, why: "You counted the corners as attracting. But they're the same kind as the ion in the middle.", mistake: "sign-of-pair", work: [`2 + 0.707 = 2.707`, `2.707 × ${fine(pair)} = ${num((2 + 1 / Math.SQRT2) * pair)} eV`] },
        ],
        typed: { unit: "eV", hint: "How much charge is on the sides, and how far away is it? How much is at the corners? One of the two groups repels." },
        solution: [
          `One pair of neighbors has ${num(14.4 * z * z)} / ${num(d)} = ${fine(pair)} eV. We'll use that as the unit.`,
          "On the sides: 4 × ½ = 2 ions of the other kind at distance 1. They attract, so +2.",
          "At the corners: 4 × ¼ = 1 ion of the same kind at distance √2 = 1.414. It repels, so −0.707.",
          "The square is neutral, because 1 − 2 + 1 = 0. So whatever is outside doesn't change much.",
          `2 − 0.707 = 1.293, and 1.293 × ${fine(pair)} = ${fine(U)} eV.`,
        ],
        sense: "With larger squares the number settles at 1.616. A single row has 1.386 and the full crystal 1.748, so it makes sense that a layer is in between.",
        // Go around the square and add half and quarter ions one by one.
        proof: () => { let total = 0; for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) if (x || y) total += ((x + y) % 2 ? 1 : -1) * (x && y ? 0.25 : 0.5) * elec(Math.hypot(x, y)); return total; },
      };
    },
  },
  {
    id: "field-energy", name: "Energy in each cubic meter of field",
    spot: "You know the field and want the energy in some space, or you want to know how the energy changes when the field gets stronger or a second field is added.",
    teach: [
      "When you blow up a balloon, the energy is in the stretched rubber, everywhere in it. A field is like that. It isn't just a push waiting for a charge to come along. It's a state of space itself, like the stretch of the rubber, and it holds energy at every place.",
      "How much? For each cubic meter it's half of ε₀ times the square of the field, ½ ε₀ E². With 1 million volts per meter, that's ½ × 8.85 × 10⁻¹² × 10¹² = 4.4 joules in a cubic meter. That's not much, about what it takes to lift a full bottle of water half a meter. At twice the field you get four times as much.",
      "The square does something else too. Say two fields of the same strength meet. If they point the same way, the field is twice as strong, so the energy is four times that of one field, not two times. If they point against each other, there's no field and no energy at all. So add the fields as arrows first, and then square.",
    ],
    see: {
      demo: { plot: "twosheets" },
      guess: "One charged sheet alone makes a field of 0.5 on both sides. Now give the right sheet −1. The field between them doubles to 1. How many times as much energy is in each cubic meter there now? And what about outside?",
      saw: "Between the sheets there's four times as much, because the field comes in squared. Outside there's nothing left, because the two fields cancel. If the energies of the two sheets just added up, you'd have twice as much everywhere. Now try +1 and +1. There's no field between them, and all the energy is outside.",
    },
    plan: [
      "Find the field at the place you're looking at, in volts per meter. Between plates it's the voltage divided by the gap.",
      "If there are several fields, add them as arrows first.",
      "Square it, including the power of ten, and multiply by ½ ε₀. That's the energy in one cubic meter.",
      "Multiply by the volume in cubic meters.",
    ],
    say: {
      ask: "Two fields of the same strength meet at one place. Why can there be four times the energy of one field there, or none at all?",
      points: ["Fields add as arrows", "The energy goes as the square of the total field", "Same direction: twice the field, so four times the energy", "Opposite direction: no field, so no energy"],
      model: "Fields add like arrows, and the energy goes as the square of what you get. If both point the same way, the field is doubled, and two times two is four. If they point against each other, nothing is left, and zero squared is zero. Only when they're at a right angle do the energies just add up.",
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
            question: `${where}, a cubic meter of field would hold ${u} J. The field is made ${up ? `${times(k)} as strong` : k === 2 ? "half as strong" : `${k} times weaker`}. How much would a cubic meter hold then?`,
            right: { value: up ? u * k * k : u / (k * k), why: `The energy goes as E². ${up ? `${capital(times(k))} the field gives ${k * k} times the energy: ${u} × ${k * k}` : `A field ${k === 2 ? "half as strong" : `${k} times weaker`} gives 1/${k * k} of the energy: ${u} / ${k * k}`} = ${num(up ? u * k * k : u / (k * k))} J.` },
            wrong: [
              { value: up ? u * k : u / k, why: "You let the energy grow in step with the field. But it goes as the square of the field.", mistake: "grows-evenly", work: [up ? `${u} × ${k} = ${num(u * k)} J` : `${u} / ${k} = ${num(u / k)} J`] },
              { value: up ? u * k ** 3 : u / k ** 3, why: "The field comes in twice, not three times.", mistake: "grows-evenly", work: [up ? `${u} × ${num(k ** 3)} = ${num(u * k ** 3)} J` : `${u} / ${num(k ** 3)} = ${num(u / k ** 3)} J`] },
              { value: up ? u * 2 * k : u / (2 * k), why: `Squaring ${k} means ${k} × ${k}, not 2 × ${k}.`, mistake: "grows-evenly", work: [up ? `${u} × ${2 * k} = ${num(u * 2 * k)} J` : `${u} / ${2 * k} = ${num(u / (2 * k))} J`] },
            ],
            typed: { unit: "J", hint: "How many times does the field appear in ½ ε₀ E²?" },
            solution: ["In ½ ε₀ E² only the field changes, and it comes in squared.", `${k} × ${k} = ${k * k}, so there's ${up ? `${k * k} times as much` : `1/${k * k} of it`}: ${num(up ? u * k * k : u / (k * k))} J in each cubic meter.`],
            sense: "Twice the field means twice the charge at twice the voltage. That's where the square comes from.",
            proof: () => (u * byCharging(up ? k : 1 / k)) / byCharging(1),
          };
        }
        const [E, where] = r.pick([[1e5, "Inside a thundercloud"], [2e5, "Inside a thundercloud"], [3e5, "Inside a thundercloud, just before a flash,"], [5e5, "Between two plates in a laboratory"], [8e5, "Between two plates in a laboratory"], [1e6, "Near a high-voltage machine"], [1.5e6, "Near a high-voltage machine"], [2e6, "In the gap of a spark plug, before the spark,"], [2.5e6, "Near a sharp corner of a charged metal box"], [5e6, "In the vacuum of an X-ray tube"], [1e7, "In the vacuum of an X-ray tube"], [2e7, "In a vacuum gap that speeds up electrons"], [3e7, "In a vacuum gap that speeds up electrons"], [5e7, "In a vacuum switch, just before it breaks down,"]] as const), u = 0.5 * E0 * E * E;
        const power = Math.floor(Math.log10(E) + 1e-9), front = round(E / 10 ** power, 3);
        return {
          question: `${where} the field is ${num(E)} volts per meter. How much energy would each cubic meter of a field like that hold? Take ε₀ = ${eps}.`,
          right: { value: u, why: `½ ε₀ E² = ½ × ${eps} × ${fine(E * E)} = ${fine(u)} J.` },
          wrong: [
            { value: 2 * u, why: "The half is missing. The field was built up from zero, and the first bits of charge crossed at almost no voltage.", mistake: "the-half", work: [`${eps} × ${fine(E * E)} = ${fine(2 * u)} J`] },
            ...(front > 1 ? [{ value: u / front, why: `The ${num(front)} in front has to be squared, and so does the power of ten.`, mistake: "grows-evenly", work: [`½ × ${eps} × ${num(front * 10 ** (2 * power))} = ${num(u / front)} J`] }] : [{ value: u * 10, why: "That's one power of ten too many. Squaring doubles the power, so count the zeros of the field twice.", mistake: "prefix-slip", work: [`½ × ${eps} × ${num(E * E * 10)} = ${num(u * 10)} J`] }]),
            { value: u / 10 ** power, why: `The power of ten has to be squared too: 10${raised(power)} times 10${raised(power)} is 10${raised(2 * power)}.`, mistake: "prefix-slip", work: [`½ × ${eps} × ${num((E * E) / 10 ** power)} = ${num(u / 10 ** power)} J`] },
          ],
          typed: { unit: "J", hint: `Use ½ ε₀ E². Square ${num(E)} first. That doubles the power of ten.` },
          solution: ["Each cubic meter of field holds ½ ε₀ E².", `${num(E)} squared is ${fine(E * E)}.`, `½ × ${eps} × ${fine(E * E)} = ${fine(u)} J.`],
          sense: u < 100 ? "A cubic meter of gasoline holds about 30 billion joules. A field in air can't come anywhere near that." : "Without air it doesn't spark as soon, so the field can be much stronger. But it's still very little compared with any fuel.",
          proof: () => byCharging(E),
        };
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const A = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5]), d = r.pick([0.5, 1, 2, 3, 4, 5]), V = r.pick([200, 500, 800, 1000, 1500, 2000, 3000, 5000]), E = V / (d / 1000), u = 0.5 * E0 * E * E, vol = (A * d) / 1000, U = u * vol * 1e6;
          if (E > 2.5e6 || U < 0.05) return null;
          return {
            question: `Two metal plates of ${num(A)} m² are ${num(d)} mm apart in air, with ${num(V)} volts between them. How much energy is in the field between them? Give it in µJ, and take ε₀ = ${eps}.`,
            right: { value: U, why: `The field is ${fine(E)} volts per meter, so a cubic meter holds ${fine(u)} J. The space between the plates is ${num(vol)} m³, which gives ${num(U)} µJ.` },
            wrong: [
              { value: 2 * U, why: "The half is missing in ½ ε₀ E².", mistake: "the-half", work: [`${eps} × ${fine(E * E)} × ${num(vol)} = ${num(2 * U * 1e-6)} J`] },
              { value: u, why: "That's the energy in a whole cubic meter, in joules. But there's much less space between the plates.", mistake: "stopped-early", work: [`½ × ${eps} × ${fine(E * E)} = ${fine(u)}`] },
              { value: U / 1e6, why: "You divided the voltage by millimeters. But the field has to be in volts per meter.", mistake: "prefix-slip", work: [`${num(V)} / ${num(d)} = ${num(V / d)} instead of ${fine(E)}`, `With that the energy comes out as ${num(U / 1e6)} µJ`] },
            ],
            typed: { unit: "µJ", hint: "First find the field, volts over meters. Then find the energy in a cubic meter, ½ ε₀ E², and then the volume between the plates." },
            solution: [
              `The field is the voltage over the gap: ${num(V)} / ${num(d / 1000)} = ${fine(E)} volts per meter.`,
              `Each cubic meter holds ½ × ${eps} × ${fine(E * E)} = ${fine(u)} J.`,
              `The space between the plates is ${num(A)} × ${num(d / 1000)} = ${num(vol)} m³.`,
              `${fine(u)} × ${num(vol)} = ${num(U * 1e-6)} J, which is ${num(U)} µJ.`,
            ],
            sense: "Check it with ½ C V², where C = ε₀ A / d. You have to get the same, because it's the same energy.",
            proof: () => fill((E0 * A) / (d / 1000), V) * 1e6,
          };
        }
        const [E, km, thing] = [r.pick([5e4, 8e4, 1e5, 1.5e5, 2e5, 3e5]), r.pick([1, 2, 3, 4, 5, 8, 10, 20, 30]), r.pick(["a thundercloud", "a storm cell", "a cloud in an evening storm"])], u = 0.5 * E0 * E * E, U = (u * km * 1e9) / 1e6;
        // The strongest fields fill only a small part of a cloud.
        if (U > 1500) return null;
        return {
          question: `In ${km === 1 ? "1 cubic kilometer" : `${km} cubic kilometers`} of ${thing}, the field is about ${num(E)} volts per meter. How much electric energy is in there? Give it in MJ, millions of joules, and take ε₀ = ${eps}.`,
          right: { value: U, why: `Each cubic meter holds ½ ε₀ E² = ${fine(u)} J, and there are ${num(km * 1e9)} of them: ${num(U)} MJ.` },
          wrong: [
            { value: 2 * U, why: "The half is missing in ½ ε₀ E².", mistake: "the-half", work: [`${eps} × ${fine(E * E)} = ${fine(2 * u)} J in each cubic meter`, `${fine(2 * u)} × ${num(km * 1e9)} = ${num(2 * U * 1e6)} J`] },
            { value: U / 1e6, why: "You took a cubic kilometer to be 1,000 cubic meters. But it's 1,000 long, 1,000 wide and 1,000 high, which makes a thousand million.", mistake: "prefix-slip", work: [`${fine(u)} × ${num(km * 1000)} = ${num(u * km * 1000)} J`] },
            { value: u, why: "That's the energy in one cubic meter, in joules. But the cloud is much larger.", mistake: "stopped-early", work: [`½ × ${eps} × ${fine(E * E)} = ${fine(u)}`] },
          ],
          typed: { unit: "MJ", hint: "How much is in one cubic meter? And how many cubic meters are in a cubic kilometer?" },
          solution: [`Each cubic meter holds ½ × ${eps} × ${fine(E * E)} = ${fine(u)} J.`, "A cubic kilometer is 1,000 × 1,000 × 1,000 = 10⁹ cubic meters.", `${fine(u)} × ${num(km * 1e9)} = ${num(U * 1e6)} J, which is ${num(U)} MJ.`],
          sense: `A liter of gasoline holds about 30 MJ, so this is like ${num(U / 30, 2)} liters. What makes lightning violent isn't how much energy there is but how fast it comes out.`,
          proof: () => (byCharging(E) * km * 1e9) / 1e6,
        };
      }
      if (r.chance(0.55)) {
        const [a, b] = r.pick([[2, 1], [3, 1], [3, 2], [4, 1], [4, 3], [5, 1], [5, 2], [5, 3], [5, 4], [6, 1], [6, 2], [3, 3], [2, 2], [4, 4]] as const), c = r.pick([1, 1, 2, 3]), u1 = a * a * c, u2 = b * b * c, way = r.pick(["same", "against", "across"] as const);
        if (way === "against" && a === b) return null;
        const both = way === "same" ? (a + b) ** 2 * c : way === "against" ? (a - b) ** 2 * c : (a * a + b * b) * c, sum = u1 + u2;
        const place = r.pick(["In the space between two charged balls", "Near two charged plates", "Between the wires of a power line", "Beside two charged rods"]);
        const words = { same: "The two fields point the same way", against: "The two fields point against each other", across: "The two fields are at a right angle" }[way];
        return {
          question: `${place}, one charge alone would make a field with ${num(u1)} mJ in each cubic meter, and the other alone ${num(u2)} mJ. ${words} there. How much energy is in a cubic meter when both are present?`,
          right: { text: `${num(both)} mJ`, value: both, why: way === "across" ? `At a right angle, Pythagoras works for the fields, so the squares add up, and so do the energies: ${num(u1)} + ${num(u2)} = ${num(both)} mJ.` : `The fields are as √${num(u1 / c)} to √${num(u2 / c)}, or ${a} to ${b}. Together they make ${way === "same" ? a + b : a - b}, and squared that's ${num(both / c)}${c > 1 ? `, times ${c}` : ""}.` },
          wrong: [
            ...(way === "across" ? [{ text: `${num((a + b) ** 2 * c)} mJ`, value: (a + b) ** 2 * c, why: "You added the fields like plain numbers. That works only when both point the same way.", mistake: "energies-add", work: [`${a} + ${b} = ${a + b}`, `${a + b}² = ${(a + b) ** 2}`] }] : [{ text: `${num(sum)} mJ`, value: sum, why: "You added the energies. But it's the fields that add up first, and the energy goes as the square of the total.", mistake: "energies-add", work: [`${num(u1)} + ${num(u2)} = ${num(sum)} mJ`] }]),
            ...(way === "against" ? [{ text: `${num((a + b) ** 2 * c)} mJ`, value: (a + b) ** 2 * c, why: "You added the two fields. But they point against each other, so you have to subtract one.", mistake: "sign-of-pair", work: [`(${a} + ${b})² = ${(a + b) ** 2}`] }] : [{ text: `${num((a - b) ** 2 * c)} mJ`, value: (a - b) ** 2 * c, why: "You subtracted one field from the other. That's right only when they point against each other.", mistake: "sign-of-pair", work: [`(${a} − ${b})² = ${(a - b) ** 2}`] }]),
            { text: `${num(u1 - u2)} mJ`, value: u1 - u2, why: "You subtracted one energy from the other. Work with the fields first, and then square.", mistake: "energies-add", work: [`${num(u1)} − ${num(u2)} = ${num(u1 - u2)} mJ`] },
            { text: `${num(u1)} mJ`, value: u1, why: "You counted only the stronger field. But the weaker one changes the total too.", mistake: "nearest-only", work: [`Only the stronger one: ${num(u1)} mJ`] },
          ],
          solution: [
            "The energy goes as the square of the field, so the field goes as the square root of the energy.",
            `The two fields are as √${num(u1)} to √${num(u2)}, which is ${a} to ${b}.`,
            way === "same" ? `They point the same way, so they add up: ${a} + ${b} = ${a + b}.` : way === "against" ? `They point against each other, so ${a} − ${b} = ${a - b} is left.` : `They're at a right angle, so the total squared is ${a}² + ${b}² = ${a * a + b * b}.`,
            way === "across" ? `The energy is ${num(both)} mJ, the sum of the two. The part 2 E₁ · E₂ is zero at a right angle.` : `Squared: ${way === "same" ? a + b : a - b}² = ${num(both / c)}, where ${a}² = ${a * a} stands for ${num(u1)} mJ.${c > 1 ? ` So everything counts ${times(c)}:` : " So the energy is"} ${num(both)} mJ.`,
          ],
          sense: way === "same" ? "It's more than the sum. In other places the fields work against each other, and there it's less." : way === "against" ? "It's less than the sum. In other places the fields help each other, and there it's more." : "Only at a right angle can you just add the energies.",
          proof: () => { const [ex, ey] = way === "same" ? [a + b, 0] : way === "against" ? [a - b, 0] : [a, b]; return c * (area((q) => 2 * q, 0, Math.abs(ex)) + area((q) => 2 * q, 0, ey)); },
        };
      }
      const E = r.pick([5e5, 8e5, 1e6, 1.2e6, 1.5e6, 2e6, 2.5e6]), A = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 1.5, 2]), u = 0.5 * E0 * E * E, F = u * A;
      return {
        question: `Two charged metal plates of ${num(A)} m² face each other, with a field of ${num(E)} volts per meter between them. Use the energy in the field to find the pull on one plate. Take ε₀ = ${eps}.`,
        right: { value: F, why: `Pull a plate back by a small distance dx, and ${num(A)} × dx cubic meters fill up with field. Each cubic meter holds ${fine(u)} J, so the pull is ${fine(u)} × ${num(A)} = ${num(F)} N.` },
        wrong: [
          { value: 2 * F, why: "You used charge times the whole field, ε₀ E × E for each square meter. But the energy in the new space is only half of that, and so is the pull.", mistake: "own-field", work: [`${eps} × ${fine(E * E)} × ${num(A)} = ${num(2 * F)} N`] },
          { value: u, why: "That's the pull on one square meter. But this plate has a different size.", mistake: "stopped-early", work: [`½ × ${eps} × ${fine(E * E)} = ${fine(u)} N`] },
          { value: u / A, why: "A larger plate gets pulled harder, not less.", mistake: "grows-evenly", work: [`${fine(u)} / ${num(A)} = ${num(u / A)} N`] },
          { value: F / 2, why: "One half is enough, and it's already in ½ ε₀ E².", mistake: "the-half", work: [`½ × ${num(F)} = ${num(F / 2)} N`] },
        ],
        typed: { unit: "N", hint: "Imagine moving one plate back by dx. How much new space fills up with field, and how much does it hold?" },
        solution: [
          "Move the plate back by a tiny distance dx. No charge can leave, so the field stays the same.",
          `The new space is ${num(A)} × dx cubic meters, and each cubic meter holds ½ × ${eps} × ${fine(E * E)} = ${fine(u)} J.`,
          `So the energy grows by ${fine(u)} × ${num(A)} × dx. That came from your work, and work is force times dx.`,
          `The force is ${fine(u)} × ${num(A)} = ${num(F)} N.`,
        ],
        sense: `That's about the weight of ${num((F / g) * 1000, 2)} g. It's almost nothing compared with the ${num(101000 * A)} N of air pressing on each side of the plate.`,
        // Charge on the plate times the field of the other plate, which is the voltage slope made by one sheet.
        proof: () => { const Q = E0 * E * A; return Q * (E - Q / (2 * E0 * A)); },
      };
    },
  },
  {
    id: "where", name: "Where the energy is", concept: true,
    spot: "The question asks where the energy is, how much of it is near a charge, or why a point charge gives you infinity.",
    teach: [
      "Say you pay for something by card. For a moment the money has left your account but hasn't reached the store. Where is it? Somebody has to have it on the way. It's the same with energy. Light leaves the Sun and warms your skin eight minutes later, and on the way, the energy is in the field.",
      "When charges are at rest, you can't see the difference. You can count the energy in pairs of charges or spread it through the field, and the total is the same. But only the field still works when things move.",
      "Around a charged ball, the field energy stays close in. The energy outside a distance r goes as 1 / r. So half of it is farther out than twice the radius, and one tenth is farther out than ten times the radius.",
      "Now make the ball smaller. At half the radius the field energy is twice as large, and it goes on like that without end, so a true point would have an infinite amount. Counting pairs never shows this, because it leaves out the energy each charge has with itself. That part doesn't change when charges move around, so it drops out. But it's there, and nobody has completely gotten rid of it.",
    ],
    see: {
      demo: { plot: "selfenergy" },
      guess: "At radius 1 the energy is 0.5. How far do you have to shrink the ball to get ten times as much? And if you double the charge instead of shrinking the ball, how much do you get at radius 1?",
      saw: "You get ten times as much, 5, at a tenth of the radius. With twice the charge there's four times as much, 2, at radius 1. Toward the left the curve climbs without end. Out to the right it's flat and low, and that's why the far field holds so little.",
    },
    plan: [
      "Is it about the energy of the whole field, or only the part that changes when charges move?",
      "The fraction of the field energy outside r is the ball's radius divided by r. The rest is inside.",
      "The field energy is ½ ε₀ E² everywhere, and never below zero. A pair energy can be below zero, because it tells you how much less there is than when the charges are far apart.",
      "When something is on its way between charges, look for the energy in the field.",
    ],
    say: {
      ask: "The pair energy of a plus and a minus charge is negative, but the energy of a field can never be negative. How can both be true?",
      points: ["Each charge alone already has a field with plenty of energy", "The pair energy only counts what changes when the two come together", "Close together their fields cancel nearly everywhere outside", "So there's less field energy than before, but still more than zero"],
      model: "Each charge has its own field, and that holds energy even when the other charge is far away. Counting pairs leaves this part out. It only tells you how much changes when the two come together. A plus and a minus cancel each other's field in most of the space around them, so there's less field energy than before. The minus only says that it's less, and what's left is still above zero.",
    },
    step: "Trouble with a point",
    before: { lesson: "electromagnetic-radiation", what: "how shaking charges send out waves that travel on by themselves" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, sizes] = r.pick([["A metal ball", [2, 3, 4, 5, 6]], ["A round doorknob", [2, 3]], ["The metal dome on top of a machine that makes sparks", [10, 12, 15]], ["A steel marble on a glass rod", [1]]] as const), a = r.pick(sizes), k = r.pick([2, 3, 4, 5, 10]);
          const share = (n: number) => `${num(100 / n)} percent`;
          return {
            question: `${thing} has a radius of ${a} cm and carries some charge. How much of its field energy is farther than ${a * k} cm from the center?`,
            right: [share(k), `The energy outside goes as one over the distance. At ${times(k)} the radius, 1/${k} of it is still outside.`],
            wrong: [
              [share(k * k), "The field goes as one over the square of the distance. But the energy farther out goes as one over the distance.", "force-for-energy", [`1 / ${k}² = 1/${k * k}`]],
              ["Nearly all of it, because space goes on forever", "There's a lot of space out there, but the field in it is so weak that it holds very little.", "far-is-most"],
            ],
            solution: [`At the surface, ${a} cm from the center, all the energy is outside. The metal itself has no field in it.`, "The energy outside a distance r goes as 1 / r.", `${a * k} cm is ${times(k)} as far, so 1/${k} of the energy is beyond it, or ${share(k)}.`],
            sense: "The air close to a charged ball can crackle, but a few steps away you don't notice anything.",
            because: `Move the charge out to a ball with a radius of ${a * k} cm. The field beyond that stays the same, and a ball like that has 1/${k} of the energy, because its voltage is ${k} times lower.`,
          };
        },
        (r) => {
          const [thing, inside] = r.pick([["A metal ball stands on a glass rod and is charged", "the metal"], ["A satellite in empty space has picked up some charge", "its metal walls"], ["The dome of a machine that makes sparks is charged", "the metal of the dome"], ["A round tin can hangs on a dry thread and is charged", "the tin"]] as const);
          return {
            question: `${thing}. Where is the energy of its electric field?`,
            right: ["In the space around it, mostly close by", "The energy is where the field is. There's no field inside the metal, and far away it's very weak."],
            wrong: [[`In ${inside}, because the charge is there`, "The charge is there, but there's no field in the metal, so there's no field energy in it either.", "empty-is-empty"], ["Mostly far away, because there's so much more space", "The space grows as the square of the distance. But the energy in each cubic meter fades with the fourth power, and that wins.", "far-is-most"]],
            solution: ["Each cubic meter holds ½ ε₀ E², so ask where the field is.", "The field in the metal is zero.", "Around it, the field is strongest at the surface and fades as 1 / r². Half of the energy is already within twice the radius."],
            sense: "Sparks jump in the air around charged things, not inside them.",
            because: "Hold something with the opposite charge near it, and then pull it away. That takes work, and the work goes into the field between the two, even though nothing inside the metal has changed.",
          };
        },
        (r) => {
          const [what, from, to] = r.pick([["A laser on the Earth sends a short flash to a mirror on the Moon. The light takes 1.3 seconds", "the laser", "the mirror"], ["A flare on the Sun sends out a burst of light. It takes 8 minutes to reach us", "the Sun", "the Earth"], ["A space probe near Jupiter sends a radio signal home. It takes 40 minutes", "the antenna of the probe", "the dish on the Earth"], ["A lighthouse lamp flashes once. A ship sees it a ten-thousandth of a second later", "the lamp", "the ship"]] as const);
          return {
            question: `${what}. Where is the energy of the wave when half of that time has passed?`,
            right: ["On the way, in the fields of the wave", `It has left ${from} and hasn't reached ${to} yet. In between there's only the field.`],
            wrong: [[`Still in ${from}, until something catches it`, `${capital(from)} has less energy from the moment the wave leaves. It can't know whether anything will ever catch it.`, "empty-is-empty"], ["Nowhere for now. It shows up again on arrival", "Then there would be less energy in the world for a while. Nobody has ever seen energy take a break like that.", "empty-is-empty"]],
            solution: [`Once the wave has left, ${from} has less energy than before.`, `${capital(to)} hasn't received any yet.`, "Energy doesn't disappear in between. So it travels with the wave, ½ ε₀ E² in each cubic meter and just as much again in the magnetic field."],
            sense: "If you hold something dark in the beam anywhere on the way, it soaks up energy right there.",
            because: "Put a mirror anywhere on the way and the wave comes back, energy and all. So the energy must have been there at that time.",
          };
        },
        (r) => {
          const [place, near] = r.pick([["between a plus and a minus charge", "the minus charge"], ["around a salt ion with one electron too many", "the ion"], ["between the two plates of a capacitor", "the minus plate"], ["under a thundercloud with a negative lower side", "the cloud"]] as const);
          return {
            question: `Someone draws a map of the energy in each cubic meter of the field ${place}. Can any place on it have less than zero?`,
            right: ["No, nowhere", "The energy in a cubic meter is ½ ε₀ E², and a square is never below zero."],
            wrong: [[`Yes, close to ${near}`, "The charge is negative, and so is its voltage. But the field comes in squared, so the sign drops out.", "sign-of-pair"], ["Yes, wherever the field points backward", "The direction of the field doesn't matter once you square it. A field to the left holds as much as one to the right.", "sign-of-pair"]],
            solution: ["The energy in each cubic meter is ½ ε₀ E².", "E can point anywhere, and it can come from a plus or a minus charge. Its square is always zero or more.", "So the lowest value on the map is zero, where there's no field."],
            sense: "A spring is like that too. It holds energy whether you stretch it or squeeze it.",
            because: "To make a field where there wasn't one, you always have to pull charges apart, and that takes work. There's no field that pays you for making it.",
          };
        },
      ],
      2: [
        (r) => {
          const a = r.pick([2, 3, 4, 5, 6, 8]), [p, k] = r.pick([[50, 2], [75, 4], [80, 5], [90, 10], [95, 20]] as const);
          return {
            question: `A charged metal ball has a radius of ${a} cm. How far from its center do you have to go so that ${p} percent of the field energy is within that distance?`,
            right: [`${a * k} cm`, `Then ${100 - p} percent, or 1/${k} of all of it, is farther out. That happens at ${times(k)} the radius.`],
            wrong: [
              [`${num(a * Math.sqrt(k))} cm`, "You let the energy outside go as one over the square of the distance. But it goes as one over the distance.", "force-for-energy", [`√${k} = ${fine(Math.sqrt(k))}`, `${a} × ${fine(Math.sqrt(k))} = ${num(a * Math.sqrt(k))} cm`]],
              ...(p > 50 ? [[`${num((a * 100) / p)} cm`, `At that distance, ${p} percent is still outside. You need the place where ${p} percent is inside.`, "stopped-early", [`${a} × 100 / ${p} = ${num((a * 100) / p)} cm`]] as [string, string, string, string[]]] : []),
              ["You can't say, because the field goes on forever", "The field never ends, but its energy adds up to a fixed total. The far parts hold hardly anything.", "far-is-most"],
            ],
            solution: [`If ${p} percent is inside, ${100 - p} percent is outside. That's 1/${k} of all of it.`, "The energy outside a distance r goes as 1 / r, and at the surface that's all of it.", `So r has to be ${times(k)} the radius: ${k} × ${a} = ${a * k} cm.`],
            sense: "Half of the energy is within one more radius of the surface. But to catch the last few percent you have to go far.",
            because: `A ball with a radius of ${a * k} cm and the same charge has the same field outside, but its voltage and its energy are ${k} times smaller. So that's how much is beyond ${a * k} cm.`,
          };
        },
        (r) => {
          const [one, two] = r.pick([["A sodium ion and a chlorine ion", "far apart"], ["A plus and a minus charge", "a long way apart"], ["A drop with a plus charge and one with a minus charge", "far from each other"], ["A plus ball and an equally strong minus ball", "at opposite ends of a long hall"]] as const);
          return {
            question: `${one} are ${two} at first. Then they come close together and release energy. What has happened to the energy of the electric field?`,
            right: ["It got smaller, but it's still above zero", "From outside, the two fields nearly cancel now. That saves more energy than the strong field between them costs."],
            wrong: [["It became negative, like the pair energy", "The field energy is ½ ε₀ E² everywhere, and a square is never below zero. The pair energy only tells you how much less there is than before.", "sign-of-pair"], ["It hasn't changed: it's the energy of one field plus that of the other", "Each field alone is the same as before, but it's the fields that add up, not the energies. Where they work against each other, there's less.", "energies-add"], ["It got larger, because the field between them is stronger now", "It's true that the field is stronger between them. But in the much larger space around them, the two fields nearly cancel.", "nearest-only"]],
            solution: ["Far apart, each has its own field with its own energy, and both are above zero.", "Close together, the two fields add up as arrows. Between the charges they help each other, but all around they work against each other.", "Overall the field energy goes down, by exactly as much as was released. That's the pair energy.", "But the energy that's left is a sum of squares, so it stays above zero."],
            sense: "You can't take more energy out of a field than was put in when the charges were made.",
            because: "The released energy came from somewhere, and there's nothing else here but the field. So the field must have less now, and only an empty one would have zero.",
          };
        },
        (r) => {
          const k = r.pick([2, 3, 4, 5, 10]), thing = r.pick(["A small ball of metal", "A charged drop of mercury", "A ball of charged plasma", "A charged soap bubble"]);
          return {
            question: `${thing} carries a certain charge. Now imagine the same charge on one with 1/${k} of the radius. How much energy is in the field around it?`,
            right: [`${capital(times(k))} as much`, `The energy of the field goes as Q² / a. The charge is the same, and the radius is ${smaller(k)}.`],
            wrong: [[`${k * k} times as much`, `The field at the surface is ${k * k} times as strong. But the energy goes as one over the radius, not over its square.`, "force-for-energy", [`${k}² = ${k * k}`]], ["Just as much, because the charge is the same", "The charge is the same, but it's packed more tightly. The field now also fills space that used to be inside the larger ball, and that's where it's strongest.", "wrong-fixed"]],
            solution: ["Outside a charged ball, the field is the same as for a point, no matter what the radius is.", "So nothing changes far out. But a smaller ball leaves more room for the field close in.", `The sum over all shells is Q² / (8π ε₀ a). With 1/${k} of the radius, that's ${times(k)} as much.`],
            sense: "If you keep shrinking the radius, it never ends. That's the trouble with a point charge.",
            because: `The voltage of the smaller ball is ${times(k)} as high, and the energy is half of charge times voltage.`,
          };
        },
        (r) => {
          const n = r.pick([2, 3, 5, 10]), who = r.pick(PEOPLE);
          return {
            question: `${who} counts the energy of ${n} point charges pair by pair and gets a sensible number. Then ${who} adds up ½ ε₀ E² over all of space and gets infinity. Where does the difference come from?`,
            right: ["The energy each charge has with itself", "The field formula includes what it costs to make each charge. Counting pairs leaves that out."],
            wrong: [["The far parts of the field, since space never ends", "Far out, the energy adds up to very little. The trouble is right at the points.", "far-is-most"], ["A lost factor of ½ in one of the two ways", "A wrong half would make the result twice as large, or half as large. It can never make it infinite.", "the-half"]],
            solution: [`If you square the field of ${n} charges, you get two kinds of parts. Some belong to one charge alone, and the others to two charges together.`, "The parts for two charges together add up to exactly the pair energies.", "The parts for one charge alone go as 1 / a, where a is the radius of the charge. For a point a is zero, so this part is infinite."],
            sense: "As long as no charge is made or destroyed, the infinite part is the same before and after, so all the changes come out right.",
            because: "Give each charge a small but real radius. Then both ways give a finite number, and they differ by exactly the energy of the single balls, no matter where those are.",
          };
        },
        (r) => {
          const [x, y] = r.pick([["Two charged balls", "one of them is pushed closer to the other"], ["A plus ball and a minus ball", "the minus ball is pulled away"], ["Two ions", "they move apart"], ["Two charged drops", "the wind blows them toward each other"]] as const);
          return {
            question: `${x} have the fields E₁ and E₂, so the energy goes as E₁² + E₂² + 2 E₁ · E₂. Now ${y}. Which part of the energy changes?`,
            right: ["Only the one with 2 E₁ · E₂", "It's the only part with both of them in it. It's the pair energy."],
            wrong: [["All three parts", "E₁² is what the first charge would have all alone, added up over all of space. It moves along with the charge, but its sum stays the same.", "energies-add"], ["Only E₁² and E₂², since these are the energies of the two", "These two belong to each charge alone. They don't depend on how far away the other one is.", "energies-add"]],
            solution: ["Sort the parts by which charge is in them. E₁² has only the first charge in it, and E₂² only the second.", "If you move a charge, its own field moves along with it. Added up over all of space, its own energy stays the same.", "Both charges are in 2 E₁ · E₂. How well the two arrows line up depends on where the charges are, so this part changes."],
            sense: "Added up, this last part gives q₁ q₂ / (4π ε₀ r), and that has the distance r in it.",
            because: "Take the second charge away completely. The first part stays the same, and the last one is gone.",
          };
        },
      ],
      3: [
        (r) => {
          const [name, k] = r.pick([["muon", 207], ["tau", 3480], ["proton", 1836], ["W particle", 157000]] as const), a = 1.4e-15 / k;
          return {
            question: `If all the mass of an electron were the energy of its field, it would be a ball with a radius of 1.4 × 10⁻¹⁵ m. A ${name} has the same amount of charge and ${num(k)} times the mass. What radius would the same idea give for it?`,
            right: [`${num(a, 2)} m`, `The energy of the field goes as one over the radius. To get ${num(k)} times the energy, the ball has to be ${num(k)} times smaller.`],
            wrong: [
              [`${num(1.4e-15 * k, 2)} m`, "You let the radius grow with the mass, like for balls of clay. But here the energy comes from crowding the charge, so more energy means a smaller ball.", "grows-evenly", [`1.4 × 10⁻¹⁵ × ${num(k)} = ${num(1.4e-15 * k, 2)} m`]],
              [`${num(1.4e-15 / Math.sqrt(k), 2)} m`, "You worked with one over the square of the radius. That's how the field goes, but the energy goes as one over the radius.", "force-for-energy", [`1.4 × 10⁻¹⁵ / √${num(k)} = ${num(1.4e-15 / Math.sqrt(k), 2)} m`]],
              ["1.4 × 10⁻¹⁵ m, because the charge is the same", "With the same charge and the same radius, it would have the same energy too. But it has much more.", "wrong-fixed"],
            ],
            solution: ["The field energy of a charged ball goes as Q² / a.", `The charge is the same, so to get ${num(k)} times the energy you need 1/${num(k)} of the radius.`, `1.4 × 10⁻¹⁵ / ${num(k)} = ${num(a, 2)} m.`],
            sense: name === "proton" ? "A real proton has a radius of about 0.84 × 10⁻¹⁵ m, a thousand times larger. So its mass must come from something else." : "Experiments have looked at particles like this down to about 10⁻¹⁸ m and seen no size at all. So this idea doesn't work well for any of them.",
            because: `At 1.4 × 10⁻¹⁵ m, the field has the mass of one electron. Keep halving the radius, and the energy doubles each time, until you reach ${num(k)} electron masses.`,
          };
        },
        (r) => {
          const thing = r.pick(["Two balls have the same size and the same charge. One is made of metal, so its charge is on the surface. The other is made of plastic, and its charge fills it evenly", "A hollow ball has all its charge on the surface. A solid one of the same size has the same charge, spread evenly through it", "A cloud of charge fills a round space evenly. Then the same charge moves out to the edge and forms a thin shell with the same radius"]);
          const [full, shell] = thing.startsWith("Two") ? ["The plastic one", "The metal one"] : thing.startsWith("A hollow") ? ["The solid one", "The hollow one"] : ["The full cloud", "The shell"];
          return {
            question: `${thing}. Which has more field energy?`,
            right: [full, "Outside, both fields are the same. But the evenly filled one also has a field inside, so it has more."],
            wrong: [[shell, "The charges on the surface look crowded. But they're farther apart there than anywhere else in the ball, so this way costs the least.", "nearest-only"], ["Both the same, because the field outside is the same", "It's true that they're the same outside. But look inside, where one of them has a field and the other doesn't.", "stopped-early"]],
            solution: ["By Gauss's law, both have the same field outside. It has ½ of Q² / (4π ε₀ a).", "Inside a shell there's no field, so nothing gets added.", "Inside the evenly filled ball, the field grows from the center to the surface. That adds 1/10 of Q² / (4π ε₀ a).", "So it's 6/10 against 5/10, and the filled one has a fifth more."],
            sense: "Charge that's free to move goes to the surface by itself. Things move toward less energy, so the surface must be the cheaper place.",
            because: "Let the charges in the filled ball loose. They push each other outward until they reach the surface, and they do work along the way. So they had more energy before.",
          };
        },
        (r) => {
          const [what, gone] = r.pick([["A radio station is switched off", "A second later its last wave is 300,000 km away"], ["A lamp on the Moon is switched off", "Its last light still needs about a second to reach us"], ["A star has burned out", "Its last light has been on its way for years"], ["A radar transmitter has sent one pulse and is silent", "The pulse is still on its way to an airplane"]] as const);
          return {
            question: `${what}. ${gone}. A friend says, "Energy always belongs to charges." What does this case show?`,
            right: ["The energy is in the field, because the charges that sent it are quiet now", "The wave has energy it can give to a receiver, even though nothing around it is charged and its source is quiet."],
            wrong: [["The energy waits in the source until the wave is received", "The source paid when it sent the wave. It doesn't get anything back, and it can't tell whether anyone receives it.", "empty-is-empty"], ["For charges at rest both ways of counting agree, so the friend is right", "They do agree for charges at rest. But that's not what we have here, because the wave has left its charges behind.", "stopped-early"]],
            solution: ["For charges at rest, the sum over charges and the sum over the field are equal, so you can't tell which one is right.", "But here the charges have stopped, and the wave hasn't reached any new ones yet. A sum over charges would find nothing.", "And yet the wave can still make a current in a receiver later. That energy has to be somewhere now, and only the field is there."],
            sense: "The Sun warms us with light that left it eight minutes ago.",
            because: "Even if the wave never meets anything, it keeps traveling. The source lost the energy anyway, so the energy can't be waiting there.",
          };
        },
        (r) => {
          const system = r.pick(["two charged plates in a vacuum", "a charged ball in empty space", "a capacitor in a sealed box", "two charges held apart by a glass rod"]);
          return {
            question: `Take ${system}, with everything at rest. Is there anything, at least in principle, that could tell us whether the energy is in the charges or spread through the field?`,
            right: ["Yes, its gravity. Energy pulls on other things from wherever it is", "By E = m c², the energy has mass. Mass that's spread out pulls differently from the same mass packed into the charges."],
            wrong: [["No. The totals are equal, so the question has no meaning", "It's true that the totals are equal. But energy in a different place has a different pull of gravity, however tiny.", "stopped-early"], ["Yes, and it must be the charges, because the space between them is empty and has no weight", "The space isn't empty, because there's a field in it. And if the field has energy, it also has mass, with or without matter.", "empty-is-empty"]],
            solution: ["The two ways of counting give the same total, so nothing that depends on the total can decide.", "But gravity depends on where the mass is, and energy counts as mass.", "So a fine enough measurement of the pull of gravity all around it could decide. For charges in a lab, the effect is far too small to measure."],
            sense: "One joule has a mass of about 10⁻¹⁷ kilograms. No scale can weigh that yet.",
            because: "Imagine so much field energy that it bends light and the paths of planets. Then it does matter whether it's all in one spot or fills a wide space.",
          };
        },
        (r) => {
          const [k, small, large] = r.pick([[10, "10⁻¹⁶", "10⁻¹⁵"], [100, "10⁻¹⁷", "10⁻¹⁵"], [1000, "10⁻¹⁸", "10⁻¹⁵"], [1000, "10⁻¹⁷", "10⁻¹⁴"]] as const);
          return {
            question: `You add up the field energy around an electron from a distance of ${large} m outward. Then you start closer in, at ${small} m. How much do you get now, and what does that mean for a true point?`,
            right: [`${num(k)} times as much, and there's no limit for a point`, `The energy outside a distance a goes as 1 / a. If you start ${num(k)} times closer, you get ${num(k)} times as much, and it never settles.`],
            wrong: [["Hardly more, because most of the energy is far out", "It's the other way around. There's little far out, and starting closer keeps adding more and more.", "far-is-most"], [`${num(k * k)} times as much, and there's no limit for a point`, "The field there is that many times as strong. But the energy outside a goes as one over a, not over its square.", "force-for-energy", [`${num(k)}² = ${num(k * k)}`]]],
            solution: ["A shell of radius r has an energy that goes as dr / r².", "Added up from a outward, that makes 1 / a.", `From ${large} to ${small} m the distance gets ${num(k)} times smaller, so the energy gets ${num(k)} times larger.`, "There's no radius where this ends, so a true point would have infinite energy."],
            sense: "Quantum theory makes the infinity much milder and has a recipe for living with it, but it hasn't gotten rid of it.",
            because: `Imagine the charge on a tiny ball. Its voltage goes as 1 / a, so pushing the same charge onto a ball ${num(k)} times smaller costs ${num(k)} times as much.`,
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
        { value: 24, why: "You gave each of the four its 3 partners. That counts the pair of the first and the second twice, once from each end.", mistake: "the-half", work: ["4 × 3 = 12 partnerships", "12 × 2 = 24 J"] },
        { value: 6, why: "6 is the number of pairs, or the energy one charge has with its three partners. All the pairs together have more.", mistake: "stopped-early", work: ["3 + 2 + 1 = 6"] },
      ],
      solution: ["The energy belongs to pairs, so count them.", "Bring the charges in one at a time. The first makes no pair, the second makes 1, the third adds 2 new ones and the fourth adds 3.", "1 + 2 + 3 = 6 pairs.", "6 × 2 = 12 J."],
      sense: "This shape really exists. It's a pyramid with four corners and six equal edges, one for each pair.",
    },
    // A 100 µF capacitor is charged to 10 V.
    "1kym8sg": {
      idea: "capacitor-energy", level: 1,
      typed: [
        { value: 10, why: "The half is missing. The first bits of charge crossed at almost no voltage, and only the last ones at 10 volts.", mistake: "full-voltage", work: ["0.0001 × 10² = 0.01 J = 10 mJ"] },
        { value: 0.5, why: "The voltage comes in squared. It decides how much charge goes in, and also how far that charge has to climb.", mistake: "grows-evenly", work: ["½ × 0.0001 × 10 = 0.0005 J = 0.5 mJ"] },
        { value: 0.005, why: "That's right in joules. But the question asks for thousandths of a joule.", mistake: "prefix-slip", work: ["½ × 0.0001 × 100 = 0.005"] },
        { value: 5000, why: "The µ got lost. 100 µF is 0.0001 F, not 100 F.", mistake: "prefix-slip", work: ["½ × 100 × 10² = 5,000"] },
      ],
      solution: ["You know C and V, so use ½ C V².", "100 µF is 100 × 10⁻⁶ = 0.0001 F.", "½ × 0.0001 × 10² = 0.005 J.", "That's 5 thousandths of a joule, or 5 mJ."],
      sense: "You can check it another way. The charge is 0.0001 × 10 = 0.001 C, and it crossed at 5 volts on average, which gives 0.005 J again.",
    },
    // Two plates carry +2 µC and −2 µC, and the field between them is 1,000,000 volts per meter.
    m2q5gr: {
      idea: "plates", level: 1,
      typed: [
        { value: 2, why: "You used the whole field between the plates. But the plate itself makes half of it, and no charge pulls on itself.", mistake: "own-field", work: ["2 × 10⁻⁶ × 10⁶ = 2 N"] },
        { value: 0.5, why: "That's one half too many. The field of one plate is half of E, and that already takes care of it.", mistake: "the-half", work: ["½ × ½ × 2 = 0.5 N"] },
        { value: 1000000, why: "The µ got lost. 2 µC is 2 millionths of a coulomb.", mistake: "prefix-slip", work: ["½ × 2 × 10⁶ = 10⁶ N"] },
      ],
      solution: ["Between the plates the two fields add up, and each plate makes half of the 1,000,000 volts per meter.", "A plate feels only the field of the other one, 500,000 volts per meter.", "Force is charge times field: 2 × 10⁻⁶ × 500,000 = 1 N."],
      sense: "One newton is about the weight of a small apple. For such a strong field, not far from making a spark in air, that isn't much.",
    },
    // You pull the plates of a charged, disconnected capacitor farther apart.
    d27fcf: {
      idea: "plates", level: 2, options: [null, { mistake: "wrong-fixed", work: ["½ C V², and C gets smaller", "So the energy gets smaller"] }, { mistake: "wrong-fixed", work: ["Nothing is connected, so nothing can change"] }],
      solution: ["The plates have opposite charges, so they pull on each other. You're pulling against that, so you do work.", "Nothing is connected and nothing gets hot, so your work can only go into the electric energy. It goes up.", "The formula says the same. The charge stays, so use ½ Q² / C. The gap gets wider, C gets smaller, and the energy grows.", "You can also see it in the field. It stays as strong as before, but it fills more space."],
      sense: "Twice the gap gives twice the energy, and twice the voltage too, since the same field covers twice the distance.",
    },
    // Now the capacitor stays connected to a battery while you pull.
    "1ca8qoh": {
      idea: "battery", level: 2, options: [{ mistake: "battery-left-out", work: ["The capacitor has less than before", "I put work in", "So energy is gone"] }, null, { mistake: "battery-left-out", work: ["The energy of the capacitor falls as I pull", "So the plates must be pushing apart"] }],
      solution: ["The battery holds the voltage. As the plates move apart, the capacitance falls, so less charge fits on them.", "The charge that doesn't fit anymore gets pushed back through the battery, against its voltage. That charges the battery.", "The battery gets V² dC. Half of that is what the capacitor loses, and the other half is your work.", "The plates still have opposite charges, so they still attract. You did work, and the battery has it now."],
      sense: "If you let the plates pull together again, the battery gives it all back.",
    },
    // In such a meter the blades are twisted with a certain force at 200 volts.
    odx26u: {
      idea: "battery", level: 1,
      typed: [
        { value: 3, why: "You let the twist grow in step with the voltage. But three times the voltage also puts three times the charge on the blades.", mistake: "grows-evenly", work: ["600 / 200 = 3"] },
        { value: 6, why: "Squaring means 3 × 3, not 2 × 3.", mistake: "grows-evenly", work: ["2 × 3 = 6"] },
        { value: 27, why: "There's a square in ½ V² dC/dx, but no cube. The blades are in the same place, so nothing else counts.", mistake: "grows-evenly", work: ["3 × 3 × 3 = 27"] },
      ],
      solution: ["600 volts is 3 times 200 volts.", "The twist goes as V². The blades are in the same place, so the rest of the formula stays the same.", "3 × 3 = 9 times as strong."],
      sense: "There's three times the charge, and the field pushing on it is three times as strong. That's why a meter like this hardly moves at low voltages.",
    },
    // Potassium chloride, stacked like table salt, neighbors 3.15 × 10⁻¹⁰ m apart.
    yq3s4z: {
      idea: "crystal", level: 2,
      typed: [
        { value: 4.57, why: "That's one pair of neighbors by itself. In the crystal, each ion also feels all the others, near and far.", mistake: "nearest-only", work: ["14.4 / 3.15 = 4.57 eV"] },
        { value: 4, why: "You halved it. But 1.748 is already for a pair, one ion of each kind, so the half has been taken care of.", mistake: "the-half", work: ["½ × 1.748 × 4.57 = 4.0 eV"] },
        { value: 8.95, why: "That's the value for table salt, where neighbors are 2.81 apart. Here they're farther apart, so they hold each other less.", mistake: "wrong-fixed", work: ["1.748 × 5.12 = 8.95 eV"] },
        { value: 27.4, why: "You counted the 6 nearest neighbors. But just behind them are 12 ions that repel, and they take most of it away.", mistake: "nearest-only", work: ["6 × 4.57 = 27.4 eV"] },
        { value: 2.54, why: "You divided by the square of the distance. That's the rule for the force. For the energy you divide by the distance only once.", mistake: "force-for-energy", work: ["1.748 × 14.4 / 3.15² = 2.54 eV"] },
      ],
      solution: ["Two ions with one charge e each have 14.4 eV when they're 10⁻¹⁰ m apart. The energy goes as one over the distance.", "Here neighbors are 3.15 times as far apart: 14.4 / 3.15 = 4.57 eV.", "The pattern is the same as in table salt, so the whole crystal has 1.748 times that for each pair of ions.", "1.748 × 4.57 = 7.99 eV, about 8."],
      sense: "It's less than the 8.95 eV of table salt, because the ions are farther apart. The measured value is a little lower still, because the electron clouds push.",
    },
    // So how much more electric energy should carbon-11 have than boron-11?
    "1457du6": {
      idea: "ball", level: 2,
      typed: [
        { value: 0.56, why: "One more proton makes more than one new pair. The sixth proton repels each of the five others.", mistake: "pairs-not-charges", work: ["1 more proton, 1 × 0.56 MeV"] },
        { value: 8.4, why: "That's all the electric energy of carbon-11, with its 15 pairs. But boron-11 already has 10 of them.", mistake: "stopped-early", work: ["15 × 0.56 = 8.4 MeV"] },
        { value: 1.4, why: "You used 3/5 for one pair. But in Q × Q each pair shows up twice, so a pair costs 6/5.", mistake: "the-half", work: ["5 × 3/5 × 0.465 = 1.4 MeV"] },
        { value: 3.36, why: "You counted 6 new pairs. But the sixth proton doesn't repel itself.", mistake: "own-field", work: ["6 × 0.56 = 3.36 MeV"] },
      ],
      solution: ["Only protons are charged. Carbon-11 has 6 of them, which makes 5 + 4 + 3 + 2 + 1 = 15 pairs.", "Boron-11 has 5, which makes 10 pairs.", "So carbon-11 has 5 more pairs, the new proton with each of the five others.", "Each pair costs 0.56 MeV, and 5 × 0.56 = 2.8 MeV."],
      sense: "The measured energies give 2.76 MeV. For such a simple picture, that's very close.",
    },
    // Protons in a nucleus repel strongly. Why doesn't it fly apart?
    "11al94p": {
      idea: "ball", level: 1, options: [{ mistake: "wrong-force" }, null, { mistake: "wrong-force" }],
      solution: ["Something has to beat the electric push at a distance of about 10⁻¹⁵ m.", "Gravity between two protons is weaker than their electric push by a factor with 36 zeros. The electrons are far outside and pull equally in all directions.", "That leaves the strong nuclear force. Between neighbors, it's much stronger than the electric push.", "But it reaches only the nearest ones, while the push reaches across the whole nucleus. So it can't hold together a nucleus of any size."],
      sense: "That fits what we see: beyond lead, with its 82 protons, no nucleus lasts forever.",
    },
    // Air breaks down in a spark at about 3 million volts per meter.
    mr3pvu: {
      idea: "field-energy", level: 1,
      typed: [
        { value: 80, why: "The half is missing in ½ ε₀ E².", mistake: "the-half", work: ["8.85 × 10⁻¹² × 9 × 10¹² = 80 J"] },
        { value: 0.0000133, why: "The field has to be squared.", mistake: "grows-evenly", work: ["½ × 8.85 × 10⁻¹² × 3 × 10⁶ = 1.33 × 10⁻⁵"] },
        { value: 0.0000398, why: "You squared the 3 but not the power of ten. 10⁶ times 10⁶ is 10¹².", mistake: "prefix-slip", work: ["½ × 8.85 × 10⁻¹² × 9 × 10⁶ = 3.98 × 10⁻⁵"] },
        { value: 13.3, why: "The 3 in 3 × 10⁶ has to be squared too. That gives 9 × 10¹².", mistake: "grows-evenly", work: ["½ × 8.85 × 10⁻¹² × 3 × 10¹² = 13.3 J"] },
      ],
      solution: ["Each cubic meter of field holds ½ ε₀ E².", "The square of 3 × 10⁶ is 9 × 10¹².", "½ × 8.85 × 10⁻¹² × 9 × 10¹² = 39.8 J, about 40 J."],
      sense: "With 40 joules you can lift a 4 kg bag one meter. For a whole cubic meter at the strongest field air can take, that's very little.",
    },
    // Two ways of counting give the same total: energy in the charges, or energy spread through the field.
    zwwdwm: {
      idea: "where", level: 1, options: [{ mistake: "stopped-early", work: ["For charges at rest both totals are equal", "So nobody can ever tell"] }, { mistake: "empty-is-empty" }, null],
      solution: ["For charges at rest the two totals are equal, so they can't tell you.", "So look for a case where the energy isn't near any charges. Light is a case like that.", "When light leaves the Sun, the Sun has less energy. Eight minutes later it warms you. In between there are no charges with it, only a moving field.", "So the energy must be in the field. Counting it there always works, and the other way works only at rest."],
      sense: "Both ways give you the right total, but only one of them tells you where the energy is.",
    },
    // Take a metal ball of radius 5 cm with some charge on it.
    "1hrtwfe": {
      idea: "where", level: 2,
      typed: [
        { value: 15.8, why: "You let the energy outside go as one over the square of the distance, like the field does. But it goes as one over the distance.", mistake: "force-for-energy", work: ["√10 = 3.16", "5 × 3.16 = 15.8 cm"] },
        { value: 5.56, why: "At that distance, 90 percent is still outside. You need the place where 90 percent is inside.", mistake: "stopped-early", work: ["5 / 0.9 = 5.56 cm"] },
        { value: 45, why: "That's the distance from the surface of the ball. But the question counts from the center.", mistake: "stopped-early", work: ["50 − 5 = 45 cm"] },
        { value: 500, why: "Beyond 500 cm there's only one hundredth of the energy. You don't have to go that far.", mistake: "far-is-most", work: ["5 × 100 = 500 cm"] },
      ],
      solution: ["If 90 percent is inside, 10 percent is outside. That's one tenth.", "The field energy outside a radius r goes as 1 / r. Outside 5 cm it's all of it, because there's no field in the metal.", "One tenth is left when r is ten times as large: 10 × 5 = 50 cm."],
      sense: "Half of it is already within 10 cm. The field energy stays close to the ball.",
    },
    // When we counted pairs, no infinity turned up. Why does it turn up in the field?
    "1brc3zd": {
      idea: "where", level: 3, options: [null, { mistake: "the-half" }, { mistake: "far-is-most" }],
      solution: ["Write the square of the total field: E₁² + E₂² + 2 E₁ · E₂.", "The last part, added up over all of space, is the energy of the pair. That's all you get by counting pairs.", "The first two parts belong to each charge alone. They're the work of making that charge, and counting pairs leaves it out.", "For a ball of radius a, this part goes as 1 / a. For a true point a is zero, so there's no limit."],
      sense: "When charges only move, their own parts stay the same. That's why the infinity does no harm in ordinary problems.",
    },
  },
};
