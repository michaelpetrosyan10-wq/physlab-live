/** The coach for "Pairs of charges". See README.md in the folder above. */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE } from "../write";

const mistakes: Mistake[] = [
  {
    id: "neutral-means-nothing", habit: "names", name: "Neutral means no electric force",
    thinking: "Plus and minus add up to zero, so it seems electricity can't play any part here. Then either nothing should happen, or there has to be some other reason, like how thick, heavy or sticky a thing is.",
    why: [
      "Rub a balloon on your hair and press it against a painted wall. It can hang there for minutes, even though the wall is neutral. So is the paper that a comb picks up.",
      "Adding up to zero tells you how much charge there is, but not where it sits. Two children of the same weight only balance a seesaw if they also sit equally far from the middle. In a neutral thing the plus can be on one side and the minus on the other, and then the closer one is felt more.",
    ],
    fix: "After \"is it neutral?\" ask a second question: where are the plus and the minus?",
    always: "Neutral tells you how much. Ask where it sits, too.",
  },
  {
    id: "fades-like-one", habit: "limits", name: "Used the rule for a single charge",
    thinking: "You've known the inverse square law since your first lesson on electricity, and for one single charge it's right. So that rule went into your calculation here, too. But a pair of charges, or a piece of metal, follows a rule of its own.",
    why: [
      "Take a pair with a gap of 1. Far away, the push and the pull almost cancel. At a distance of 10 they're 1/9.5² and 1/10.5², which differ by 0.00201. At 20 they differ by only 0.00025, and that's an eighth, not a quarter. Each one got weaker, and they also became more alike.",
      "Other shapes have their own rules. Between two wide plates the field doesn't fade at all. And if two metal balls are at the same voltage, the one with half the radius has twice the field, not four times.",
    ],
    fix: "One charge: voltage 1/r, field 1/r². A pair: voltage 1/r², field 1/r³. Two wide plates: the same field everywhere between them.",
    always: "Ask what's making the field before you square anything.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Used the wrong power",
    thinking: "There's a power in this rule, like a square or a cube, and you worked with a different one. Usually it's the simplest rule of all: double one thing, and the other doubles too, or drops to half. That's right so often that it comes naturally.",
    why: [
      "A pizza that's twice as wide gives you as much as four pizzas. A ball of dough that's twice as wide gives you as much as eight.",
      "This lesson is full of powers like that. At a given voltage the field at the surface of a ball goes as 1/a, the pull of an image as 1/h², the field of a dipole as 1/r³, and the dipole of a metal ball as a³. So \"twice as big\" tells you nothing until you know the power.",
    ],
    fix: "Find the power in the rule first. Then multiply that many times.",
    always: "First ask which power, then double.",
  },
  {
    id: "angle-left-out", habit: "part", name: "Forgot which side you're on",
    thinking: "One value is easy to remember, so you used it as if it held all the way around, say the value at the tip for a spot at the side. With a single charge that works, because every side is the same.",
    why: [
      "Walk around a dipole, always at the same distance. In front of the plus end the voltage is positive, and behind the minus end it's negative. So somewhere on the way it has to go through zero. That happens right at the side, where you're equally far from both charges.",
      "The field doesn't go to zero on that walk. But at the side it's only half as strong as at the tip, and it points a different way.",
    ],
    fix: "Draw the dipole's arrow and the line from the dipole to you. The angle between them is θ, and that's what goes into the rule.",
    always: "With a dipole, ask two things: how far, and at what angle.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "There were two of something, like bonds, pulls or parts of a field, so you added their sizes, the way you'd add two weights. When the arrows point the same way, that even works.",
    why: [
      "Say two dogs pull on your two hands with 100 N each. If they run side by side, you feel 200 N. If they run in opposite directions, the pulls cancel. If they pull at a right angle, you feel 141 N.",
      "Carbon dioxide shows the same thing. Each of its two bonds is a dipole, but they point in opposite directions, so the molecule as a whole isn't a dipole at all.",
    ],
    fix: "Draw the arrows tip to tail. Add only the parts that point the same way. At a right angle, use Pythagoras.",
    always: "Before you add two arrows, check the angle between them.",
  },
  {
    id: "field-or-voltage", habit: "names", name: "Mixed up field and voltage",
    thinking: "Field and voltage come from the same charges, and their formulas look a lot alike. So it's easy to work out one and call it the other, or to use the rule for one when you need the other.",
    why: [
      "A bird can sit on a wire at 10,000 volts and nothing happens to it, because there's hardly any difference between its two feet. The voltage is high, but the field along the wire is practically zero.",
      "Voltage tells you how high you are. The field tells you how steep it is there, in volts per meter. So going from voltage to field puts one more length on the bottom: 1/r becomes 1/r², and for a dipole 1/r² becomes 1/r³.",
    ],
    fix: "Look at the unit you want. For volts, use the voltage rule. For volts per meter, use the field rule.",
    always: "Volts say how high, volts per meter say how steep.",
  },
  {
    id: "strong-is-enough", habit: "cause", name: "A strong field is enough to pull",
    thinking: "A strong field pushes hard on a charge. So it seems it should drag a dipole or a neutral thing along too, and the stronger the field, the harder.",
    why: [
      "Picture two people pulling equally hard on the two ends of a rope. However strong they are, the rope goes nowhere. A dipole in an even field is like that rope. The field pulls its plus end one way and its minus end just as hard the other way.",
      "The rope only moves when one side pulls a little harder. So what counts is how much the field changes from one end to the other, not how strong it is.",
    ],
    fix: "Write down the force on each end, then subtract. What's left is p times the slope of the field.",
    always: "An even field turns a dipole. Only an uneven one pulls it.",
  },
  {
    id: "empty-has-no-rule", habit: "everyday", name: "Empty space has no rules",
    thinking: "If there's no charge somewhere, it seems there's no rule there either. Then the voltage could have a peak in that spot, or be almost anything, if the metal around it just had the right shape. And if somebody only guessed an answer, it seems you'd need another reason to believe it.",
    why: [
      "Stretch a rubber sheet over a bent wire frame. Nobody touches the middle, and still it can't do whatever it likes. It never bulges up on its own, and for each frame there's only one shape it can take.",
      "The voltage in empty space is like that, in all three directions. At every point it's the average of what's around it. Take two equal minus charges. Along the line between them, the voltage is highest halfway. But step sideways, away from both, and it rises even more.",
    ],
    fix: "Use the averaging rule: the voltage at the center of an empty ball is the average over its surface. An average can't be higher than everything that goes into it, or lower.",
    always: "In empty space, every voltage is the average of what's around it.",
  },
  {
    id: "distance-to-metal", habit: "viewpoint", name: "Used the distance to the metal",
    thinking: "The charge is pulled toward the metal, and you know how far away the metal is. So that's the distance you put into Coulomb's law. It's often the only one the question mentions.",
    why: [
      "Stand 1 m in front of a mirror. Your twin in there is 2 m away from you, not 1 m: one meter to the glass, and one more behind it. The image of a charge in a flat plate sits the same way.",
      "Coulomb's law needs the distance between two charges. The charge in the metal isn't in one spot. It's spread out, much of it far to the side, so it pulls less than you'd think. The image takes care of all that.",
    ],
    fix: "Draw the image first. Then measure from the charge to the image, never to the metal.",
    always: "Measure from the charge to its image, not to the metal.",
  },
  {
    id: "other-changes-too", habit: "part", name: "Let only one thing change",
    thinking: "You saw what was changed and followed it correctly. But something else quietly changes along with it, and you left that the way it was.",
    why: [
      "Print a photo twice as large, and the nose gets twice as long. Does the person have a long nose now? No, because everything else grew too. A metal ball in an even field is like that. Its dipole grows, but you're also farther from its center.",
      "Or switch the comb's charge from minus to plus. Then the electrons in the paper shift the other way too. Both signs flip, so the pull is still a pull.",
    ],
    fix: "Before you decide, write down everything the change affects, one thing at a time.",
    always: "When one thing changes, ask what changes with it.",
  },
  {
    id: "part-left-out", habit: "part", name: "Counted only a part",
    thinking: "One thing stands out, and you worked with that. The other is quiet and easy to miss: the old field that's still there, a second image, one more charge, or the second part of a field.",
    why: [
      "Two lamps light a table in front of a mirror. The table gets light from four places: from each lamp, and from each lamp's image in the mirror. Leave one out, and your total comes out too dark.",
      "It's the same with fields. A new charge doesn't replace what was there before. Everything adds up, each with its own direction.",
    ],
    fix: "List all the sources first: every charge, every image, and the field from outside. Then check them off as you add.",
    always: "Count the sources first, then add them all.",
  },
  {
    id: "strong-means-much", habit: "names", name: "Thought a strong field means a lot of charge",
    thinking: "Something strong is going on at a small or sharp spot: a glow, a spark, millions of volts per meter. So it seems a lot of charge must be sitting there, or that a lot can leak away through it.",
    why: [
      "Press your thumb on a cork board. Then press just as hard on a pin, and the pin goes in. It's the same force, only concentrated on a much smaller spot. Charge on a sharp tip is like that.",
      "Here it is in numbers. Connect a ball with a radius of 10 cm to one of 1 cm with a long wire. The small ball has ten times the field at its surface, but only a tenth of the charge.",
    ],
    fix: "Keep two questions apart: how much charge is there, and how tightly is it packed?",
    always: "A sharp point holds little charge, but it's tightly packed.",
  },
  {
    id: "powers-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "This lesson mixes picometers with meters, and it squares millionths of a coulomb. One small slip with a unit or a power of ten, and you have the right digits but the wrong size.",
    why: [
      "Take two plates 1 mm apart. If you put 1 into the formula instead of 0.001, the capacitance comes out a thousand times too small. All the digits are right, so nothing looks wrong.",
      "Squares are the worst. A plate of 10 cm by 10 cm has 0.1 × 0.1 = 0.01 m², not 0.1. And the square of 2 × 10⁻⁶ is 4 × 10⁻¹², because the power gets doubled as well.",
    ],
    fix: "Convert everything to meters and coulombs first. Then do the digits and the powers of ten separately. At the end, check which unit the question wants.",
    always: "Meters and coulombs first, and powers of ten on their own.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true, and you need it to get there. But it's a number from partway through, and after all that work it's easy to take it for the answer.",
    why: [
      "Say the question asks for a force, and you've found 3.6 cm, the place of an image. That's a length, and no length can be a force, however well you calculated it.",
      "Finding the image is only the first half. For the force you also need the image's charge and its distance from the real charge.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number, then read the last sentence of the question again.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and the right idea. Then something got divided the wrong way around, multiplied instead of divided, counted twice, or swapped with something else.",
    why: [
      "Ask what has to happen when one number gets huge. Plates with a huge area must hold more charge, and plates with a huge gap must hold less. If your formula says the opposite, it's upside down.",
      "The units can tell you too. A dipole moment is coulombs times meters. Divide it by coulombs, and you're left with meters. Divide the other way around, and what you get isn't a length at all.",
    ],
    fix: "Before you trust a formula, ask in words: if this gets bigger, should the answer get bigger or smaller?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "sign-lost", habit: "direction", name: "Lost a sign or a direction",
    thinking: "The sizes are right, but a direction or a minus sign got lost along the way. That happens easily, because on paper a push and a pull look exactly the same.",
    why: [
      "Imagine you're a small plus charge, in line with a plus and a minus charge. One pushes you away and the other pulls you in, so most of it cancels. If you add them instead, a neutral pair would act on you almost twice as hard as a single charge.",
      "Minus times minus matters too. A charge of −1 at the position −2 adds +2 to the dipole moment, just as a charge of +1 at the position +2 does.",
    ],
    fix: "Choose which direction is plus, and put a sign in front of every number before you add.",
    always: "Signs first, sizes second.",
  },
];

const K = 9e9, E0 = 8.85e-12, EPS = "8.85 × 10⁻¹²", SPARK = 3e6;
const cos = (deg: number) => Math.cos((deg * Math.PI) / 180), sin = (deg: number) => Math.sin((deg * Math.PI) / 180);
/** Whole numbers for the sides of a right triangle: across, up, and the long side. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15], [12, 16, 20], [16, 12, 20], [10, 24, 26], [24, 10, 26], [20, 15, 25], [15, 20, 25], [20, 21, 29], [18, 24, 30], [24, 18, 30]] as const;
/** Molecules of two atoms: dipole moment in 10⁻³⁰ C·m, and how far apart the atoms are in 10⁻¹² m. */
const TWO_ATOMS = [["hydrogen fluoride", 6.1, 92], ["hydrogen chloride", 3.7, 127], ["hydrogen bromide", 2.7, 141], ["hydrogen iodide", 1.5, 161], ["lithium hydride", 19.6, 160], ["lithium fluoride", 21.1, 156], ["sodium fluoride", 27.2, 193], ["sodium chloride", 30, 236], ["sodium bromide", 30.4, 250], ["potassium chloride", 34.3, 267], ["potassium bromide", 35.4, 282], ["cesium fluoride", 26.3, 235], ["silver chloride", 20.3, 228], ["chlorine fluoride", 3, 163]] as const;
/** Bent molecules: the middle atom, the outer ones, the angle between the bonds, and the dipole moment. */
const BENT = [["water", 105, 6.2], ["hydrogen sulfide", 92, 3.2], ["sulfur dioxide", 119, 5.4], ["ozone", 117, 1.8], ["oxygen difluoride", 103, 1]] as const;
/** The dipole moment that a lump of charges shows along a direction, read off from the voltage far in front of it and far behind it. */
const seenFrom = (lump: (readonly [q: number, x: number, y: number])[], deg: number) => {
  const R = 4000, at = (x: number, y: number) => lump.reduce((sum, [q, a, b]) => sum + q / Math.hypot(x - a, y - b), 0);
  return (R * R * (at(R * cos(deg), R * sin(deg)) - at(-R * cos(deg), -R * sin(deg)))) / 2;
};
/** A real pair of charges with a tiny gap, k = 1 and p = 1, seen at distance d and angle deg from its arrow: voltage, and the field away from it and around it. */
const realPair = (d: number, deg: number) => {
  const gap = d / 1000, [x, y] = [d * cos(deg), d * sin(deg)], ends = [[1 / gap, gap / 2], [-1 / gap, -gap / 2]];
  let volts = 0, ex = 0, ey = 0;
  for (const [q, a] of ends) { const s = Math.hypot(x - a, y); volts += q / s; ex += (q * (x - a)) / s ** 3; ey += (q * y) / s ** 3; }
  return { volts, along: ex, away: ex * cos(deg) + ey * sin(deg), around: ey * cos(deg) - ex * sin(deg), total: Math.hypot(ex, ey) };
};
const micro = (q: number) => `${num(q)} ${q === 1 ? "millionth" : "millionths"} of a coulomb`;
const bil = (q: number) => `${num(q)} ${q === 1 ? "billionth" : "billionths"} of a coulomb`;
const signed = (q: number) => (q < 0 ? `−${num(-q)}` : `+${num(q)}`);
/** A number below a fraction line. With a power of ten it goes in brackets. */
const below = (x: number, digits = 3) => (num(x, digits).includes("×") ? `(${num(x, digits)})` : num(x, digits));
const inBrackets = (x: number) => (x < 0 ? `(${num(x)})` : num(x));

const ideas: Idea[] = [
  {
    id: "dipole-moment", name: "How strong a dipole is",
    spot: "You're given or asked for a dipole moment, or several charges sit close together and add up to zero.",
    teach: [
      "Think of a seesaw. A heavy child close to the middle does as much as a light one far out, because what counts is weight times distance. A dipole works the same way: it's charge times gap, p = q d. Twice the charge with half the gap makes the same dipole, and from far away nobody can tell the two apart.",
      "With several charges along a ruler, go one by one. Multiply each charge, with its sign, by the mark where it sits, and add. Take +3 at 2 cm, −1 at 5 cm and −2 at 0. That makes 6 − 5 + 0 = 1. It's positive, so the arrow points toward the larger marks.",
      "But add up just the charges first. Here 3 − 1 − 2 = 0, so the lump is neutral, and its dipole moment is the first thing you notice from far away. If the total weren't zero, the lump would look like a single charge from there, and the dipole would hardly matter.",
      "If the charges aren't all on one line, each piece is an arrow. In a water molecule there's one from the oxygen to each hydrogen. Their sideways parts cancel, and only the parts along the middle line add up.",
    ],
    see: {
      demo: { widget: "dipolemap" },
      guess: "Set the radius of the ring to 1.4 and the gap to 0.1. At the tip you'll read 0.073. Now make the gap three times as wide, 0.3, with the same two charges. How strong will the field at the tip be?",
      saw: "0.224, which is three times as much. From far away only charge × gap counts. Now try a gap of 0.6. You get 0.480, a little more than twice that, because the gap is no longer small compared with the distance, so the simple rule is a bit off.",
    },
    plan: [
      "Add up the charges first. If the total isn't zero, the lump looks like one charge from far away. If it is zero, go on.",
      "Two charges: p = q × gap. More of them on a line: add charge × position, each with its sign.",
      "Not on one line: draw an arrow for each piece, and add only the parts that point the same way.",
      "Check the size. An electron's charge is 1.6 × 10⁻¹⁹ C and an atom is about 10⁻¹⁰ m wide, so molecules have a few times 10⁻³⁰ C·m, up to a few times 10⁻²⁹.",
    ],
    say: {
      ask: "Water and carbon dioxide both have two bonds, and each bond has a plus end and a minus end. So why is only water a dipole?",
      points: ["Each bond is a small arrow from minus to plus", "In carbon dioxide the two arrows point in opposite directions and cancel", "In water they're at an angle, so parts of them point the same way", "The shape decides, not the bonds"],
      model: "Each bond is a little arrow from its minus end to its plus end. In carbon dioxide the three atoms are in a straight line, so the two arrows point in opposite directions and cancel. Water is bent. Both its arrows lean toward the side where the hydrogens are, so those parts add up. The same kind of bonds can give you a dipole or not, depending on the shape.",
    },
    step: "Any lump, seen from far away",
    before: { lesson: "vectors", what: "how to add arrows, and how to find the part of an arrow that lies along a line" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const Q = r.pick([10, 15, 20, 25, 30, 40]), d = r.pick([3, 4, 5, 6, 7, 8]), p = Q * d;
          return {
            question: `A storm cloud has +${Q} coulombs near its top and −${Q} coulombs near its bottom, ${d} km apart. What is its dipole moment, in thousands of coulomb meters?`,
            right: { value: p, why: `p = q d = ${Q} × ${num(d * 1000)} = ${num(p * 1000)} C·m, which is ${num(p)} thousand.` },
            wrong: [
              { value: 2 * p, why: `You counted the charge at both ends. In p = q d, q is the charge at just one end, here ${Q} C.`, mistake: "upside-down", work: [`2 × ${Q} = ${2 * Q} C`, `${2 * Q} × ${num(d * 1000)} = ${num(2 * p * 1000)}`] },
              { value: p * 1000, why: "That's in coulomb meters, but the question asks for thousands of them.", mistake: "powers-of-ten", work: [`${Q} × ${num(d * 1000)} = ${num(p * 1000)} C·m`] },
              { value: Q / d, why: "You divided. But a wider gap makes the dipole stronger, not weaker.", mistake: "upside-down", work: [`${Q} / ${d} = ${num(Q / d)}`] },
            ],
            typed: { unit: "thousand C·m", hint: "p = q d, with the charge at one end and the gap in meters." },
            solution: ["The cloud has as much plus as minus, so in total it's neutral. What counts from far away is its dipole moment, p = q d.", `The charge at one end is ${Q} C, and the gap is ${d} km = ${num(d * 1000)} m.`, `p = ${Q} × ${num(d * 1000)} = ${num(p * 1000)} C·m, or ${num(p)} thousand.`],
            sense: "No molecule comes anywhere near that. A water molecule has 6.2 × 10⁻³⁰ C·m, because its charges and its gap are both tiny.",
            proof: () => seenFrom([[Q, 0, d / 2], [-Q, 0, -d / 2]], 90),
          };
        }
        const q = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), d = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), p = (q * d) / 100;
        const where = r.pick(["at the two ends of a thin glass rod", "on a plastic stick", "on a piece of foam", "on a thread"]);
        if (kind === 1) return {
          question: `Two small beads sit ${where}, ${d} cm apart. One carries +${q} nC and the other −${q} nC. (1 nC is a billionth of a coulomb.) What is their dipole moment, in nC·m?`,
          right: { value: p, why: `p = q d = ${q} nC × ${num(d / 100)} m = ${num(p)} nC·m.` },
          wrong: [
            { value: q * d, why: "You left the gap in centimeters, but the unit you're asked for has meters in it.", mistake: "powers-of-ten", work: [`${q} × ${d} = ${q * d}`] },
            { value: 2 * p, why: "You counted both charges. In p = q d, q is the charge at one end.", mistake: "upside-down", work: [`${2 * q} × ${num(d / 100)} = ${num(2 * p)}`] },
            { value: q / (d / 100), why: "You divided. But a wider gap makes the dipole stronger, so you have to multiply.", mistake: "upside-down", work: [`${q} / ${below(d / 100)} = ${num((q * 100) / d)}`] },
          ],
          typed: { unit: "nC·m", hint: "p = q d. Use the charge of one bead, and the gap in meters." },
          solution: ["The two charges are equal and opposite, so p is the charge of one bead times the gap.", `The gap is ${d} cm = ${num(d / 100)} m.`, `p = ${q} × ${num(d / 100)} = ${num(p)} nC·m. The arrow points from the minus bead to the plus bead.`],
          sense: "From far away, this number and the direction of the arrow are all you could find out about the two beads.",
          proof: () => seenFrom([[q, d / 2, 0], [-q, -d / 2, 0]], 0) / 100,
        };
        const n = r.pick([2, 3, 4, 5]), wide = d * n, q2 = q * n;
        return {
          question: `Two beads with +${q2} nC and −${q2} nC are ${d} cm apart. You want to swap them for two other beads that are ${wide} cm apart, without anyone far away noticing. How much charge does each of the new beads need, plus on one and minus on the other?`,
          right: { value: q, why: `From far away only q × d shows. It has to stay ${q2} × ${d} = ${q2 * d}, so the new charge is ${q2 * d} / ${wide} = ${q} nC.` },
          wrong: [
            { value: q2, why: "The same charge with a wider gap would make a stronger dipole.", mistake: "other-changes-too", work: [`The charge stays ${q2} nC`] },
            { value: q2 * n, why: "You went the wrong way. The wider gap helps, so you need less charge.", mistake: "upside-down", work: [`${q2} × ${n} = ${q2 * n}`] },
            { value: q2 / (n * n), why: "The gap only counts once, it isn't squared. This is the size of a dipole, not Coulomb's law.", mistake: "fades-like-one", work: [`${q2} / ${n}² = ${num(q2 / (n * n))}`] },
          ],
          typed: { unit: "nC", hint: "From far away, a pair only shows the product of its charge and its gap." },
          solution: ["From far away, all you can see of a pair is p = q d.", `At first that's ${q2} × ${d} = ${q2 * d}, in nC·cm.`, `The new pair has to give the same: q × ${wide} = ${q2 * d}, so q = ${q} nC.`],
          sense: `The gap is ${n} times as wide, so the charge can be ${n} times smaller.`,
          proof: () => solve((x) => seenFrom([[x, wide / 2, 0], [-x, -wide / 2, 0]], 0) - seenFrom([[q2, d / 2, 0], [-q2, -d / 2, 0]], 0), 0, 1000),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind < 2) {
          const [name, p, L] = r.pick(TWO_ATOMS), gap = (p / 1.6) * 10, share = (gap / L) * 100;
          if (kind === 0) return {
            question: `A molecule of ${name} has a dipole moment of ${num(p)} × 10⁻³⁰ C·m. If that came from one electron's charge, 1.6 × 10⁻¹⁹ C, at each end, how wide would the gap be? Give your answer in picometers (10⁻¹² m).`,
            right: { value: gap, why: `d = p / q = ${num(p)} × 10⁻³⁰ / (1.6 × 10⁻¹⁹) = ${num(gap * 1e-12)} m, which is ${num(gap, 4)} pm.` },
            wrong: [
              { value: p / 1.6, why: "The digits are right, but 10⁻³⁰ / 10⁻¹⁹ is 10⁻¹¹ m, and that's 10 picometers.", mistake: "powers-of-ten", work: [`${num(p)} / 1.6 = ${num(p / 1.6, 4)}`] },
              { value: gap / 2, why: "You counted the charge at both ends. In p = q d, q is the charge at one end.", mistake: "upside-down", work: [`2 × 1.6 = 3.2`, `${num(p)} × 10⁻³⁰ / (3.2 × 10⁻¹⁹) = ${num((gap / 2) * 1e-12)} m`] },
              { value: (1.6 / p) * 100, why: "The fraction is upside down. To be left with meters, you have to divide coulomb meters by coulombs.", mistake: "upside-down", work: [`1.6 / ${below(p)} = ${num(1.6 / p)}`] },
            ],
            typed: { unit: "pm", hint: "p = q d, so d = p / q. Do the digits and the powers of ten separately." },
            solution: ["p = q d, so the gap is d = p / q.", `Digits: ${num(p)} / 1.6 = ${num(p / 1.6, 4)}. Powers of ten: 10⁻³⁰ / 10⁻¹⁹ = 10⁻¹¹.`, `So d = ${num(p / 1.6, 4)} × 10⁻¹¹ m = ${num(gap, 4)} × 10⁻¹² m, or ${num(gap, 4)} pm.`],
            sense: `The two atoms are really ${L} pm apart. ${share > 60 ? "So the electron has moved over almost completely." : share > 30 ? "So the electron has only moved part of the way over." : "So the electrons have only shifted a little."}`,
            proof: () => solve((x) => seenFrom([[1.6, x / 200, 0], [-1.6, -x / 200, 0]], 0) - p / 10, 0, 1000),
          };
          return {
            question: `In a molecule of ${name} the two atoms are ${L} pm apart (1 pm is 10⁻¹² m), and the dipole moment is ${num(p)} × 10⁻³⁰ C·m. What percentage of one electron's charge, 1.6 × 10⁻¹⁹ C, has moved from one atom to the other?`,
            right: { value: share, why: `If a whole electron had moved, p would be 1.6 × 10⁻¹⁹ × ${L} × 10⁻¹² = ${num(1.6 * L * 0.1, 4)} × 10⁻³⁰ C·m. The real ${num(p)} is ${num(share)} percent of that.` },
            wrong: [
              { value: gap, why: `That's how wide the gap would be, in picometers, if a whole electron had moved. Compare it with the real ${L} pm.`, mistake: "stopped-early", work: [`${num(p)} × 10⁻³⁰ / (1.6 × 10⁻¹⁹) = ${num(gap * 1e-12, 4)} m, or ${num(gap, 4)} pm`] },
              { value: share / 100, why: "That's the share as a plain number. In percent it's a hundred times as large.", mistake: "powers-of-ten", work: [`${num(gap, 4)} / ${L} = ${num(share / 100)}`] },
              { value: 10000 / share, why: "The fraction is upside down. At most one whole electron moves over here, so it has to be under 100 percent.", mistake: "upside-down", work: [`${num(1.6 * L * 0.1, 4)} / ${below(p)} = ${num(100 / share)}`] },
            ],
            typed: { unit: "%", hint: "What would the dipole moment be if a whole electron had moved over? Compare the real one with that." },
            solution: [`First imagine that one whole electron had moved over. Then p would be 1.6 × 10⁻¹⁹ × ${L} × 10⁻¹² = ${num(1.6 * L * 0.1, 4)} × 10⁻³⁰ C·m.`, `The real one is ${num(p)} × 10⁻³⁰ C·m.`, `The gap is the same either way, so the charge has the same share: ${num(p)} / ${below(1.6 * L * 0.1)} = ${num(share / 100)}, or ${num(share)} percent.`],
            sense: share > 60 ? "In a molecule like this, one atom really has given its electron away, or very nearly, as in a salt." : "Neither atom has given its electron away. They share it, and one of them holds on a little more tightly.",
            proof: () => solve((s) => seenFrom([[(1.6 * s) / 100, L / 200, 0], [(-1.6 * s) / 100, -L / 200, 0]], 0) - p / 10, 0, 300),
          };
        }
        const [x1, x2, x3] = r.some([0, 1, 2, 3, 4, 5, 6, 8, 10], 3).toSorted((a, b) => a - b), q1 = r.not(-6, 6, [0]), q2 = r.not(-6, 6, [0]), q3 = -q1 - q2, p = q1 * x1 + q2 * x2 + q3 * x3;
        if (q3 === 0 || Math.abs(p) < 2) return null;
        const parts = [[q1, x1], [q2, x2], [q3, x3]] as const, line = parts.map(([q, x], i) => `${i === 0 ? num(q * x) : q * x < 0 ? `− ${-q * x}` : `+ ${q * x}`}`).join(" ");
        const loud = parts.reduce((s, [q, x]) => s + Math.abs(q) * x, 0), last = q3 * x3;
        return {
          question: `Three small charged beads sit along a ruler: ${signed(q1)} nC at the ${x1} cm mark, ${signed(q2)} nC at ${x2} cm and ${signed(q3)} nC at ${x3} cm. What is the dipole moment of all three together, in nC·cm? Use a minus sign if its arrow points toward the smaller marks.`,
          right: { value: p, why: `The charges add up to zero, so p is the sum of charge × position: ${line} = ${num(p)} nC·cm.` },
          wrong: [
            { value: -p, why: "The size is right, but the arrow goes from minus to plus, so it points the other way.", mistake: "sign-lost", work: [`The arrow drawn from plus to minus: ${num(-p)}`] },
            { value: loud, why: "You left out the minus signs of the charges. Here plus and minus work against each other.", mistake: "sign-lost", work: [`${parts.map(([q, x]) => Math.abs(q) * x).join(" + ")} = ${loud}`] },
            { value: p - last, why: `You left out the bead at ${x3} cm. Every charge counts, each with its own position.`, mistake: "part-left-out", work: [`${num(q1 * x1)} ${q2 * x2 < 0 ? "−" : "+"} ${Math.abs(q2 * x2)} = ${num(p - last)}`] },
          ],
          typed: { unit: "nC·cm", hint: "Do the charges add up to zero? Then multiply each one, with its sign, by its mark, and add them up." },
          solution: [
            `First the total charge: ${num(q1)} ${q2 < 0 ? "−" : "+"} ${Math.abs(q2)} ${q3 < 0 ? "−" : "+"} ${Math.abs(q3)} = 0. The lump is neutral, so its dipole moment is the first thing you notice from far away.`,
            `Now charge × position for each bead: ${parts.map(([q, x]) => `${inBrackets(q)} × ${x} = ${num(q * x)}`).join(", ")}.`,
            `Add them: ${line} = ${num(p)} nC·cm.`,
            `That's ${p > 0 ? "positive" : "negative"}, so the arrow points toward the ${p > 0 ? "larger" : "smaller"} marks.`,
          ],
          sense: "Slide the ruler along by 1 cm, and every position changes by 1. But the answer stays the same, because the charges add up to zero.",
          proof: () => seenFrom(parts.map(([q, x]) => [q, x - 5, 0] as const), 0),
        };
      }
      if (r.chance(0.35)) {
        /** Which piece of the lump is the first that is not zero: its total charge, its dipole moment, or neither. */
        const kind = r.int(1, 3), n = r.pick([2, 3, 4, 5, 10]), q = r.int(1, 5) * r.sign(), g = r.int(1, 4);
        const free = r.some([0, 1, 2, 3, 4, 5, 6, 8, 10], 3).toSorted((a, b) => a - b), e = r.not(-5, 5, [0, -q]), total = kind === 1 ? r.int(1, 4) * r.sign() : 0;
        const lump: (readonly [q: number, x: number])[] = kind === 3 ? (r.chance(0.5) ? [[q, 0], [-2 * q, g], [q, 2 * g]] : [[q, 0], [-q, g], [-q, g + 3], [q, 2 * g + 3]]) : [[q, free[0]], [e, free[1]], [total - q - e, free[2]]];
        const p = lump.reduce((t, [c, x]) => t + c * x, 0), signs = lump.map(([c], i) => (i === 0 ? num(c) : `${c < 0 ? "−" : "+"} ${Math.abs(c)}`)).join(" "), moment = lump.map(([c, x], i) => (i === 0 ? num(c * x) : `${c * x < 0 ? "−" : "+"} ${Math.abs(c * x)}`)).join(" ");
        if (lump.some(([c]) => c === 0) || (kind === 2 && p === 0)) return null;
        const beads = lump.map(([c, x], i) => `${signed(c)} nC at ${i === 0 ? "the mark for " : ""}${x} cm`), seen = kind === 1 ? "a single charge" : "a dipole";
        return {
          question: `Some small charged beads sit along a ruler: ${beads.slice(0, -1).join(", ")} and ${beads[beads.length - 1]}. Far away, on the line of the ruler, they make a certain voltage. How many times weaker does it get if you go ${num(n)} times as far away?`,
          right: { value: n ** kind, why: kind === 3 ? `The charges add up to zero, and so does charge × position. So the voltage goes as 1/r³, and ${n}³ = ${num(n ** 3)}.` : kind === 2 ? `The charges add up to zero, but charge × position adds up to ${num(p)} nC·cm. So the lump is a dipole. Its voltage goes as 1/r², and ${n}² = ${n * n}.` : `The charges add up to ${signed(total)} nC, not to zero. So from far away the lump looks like a single charge, and its voltage goes as 1/r.` },
          wrong: [
            { value: n ** (kind === 3 ? 2 : kind + 1), why: kind === 3 ? "The total is zero, so you took the lump for a dipole. But look one step further: its dipole moment is zero too." : `That's how the field of ${seen} fades. The voltage has one r less on the bottom.`, mistake: kind === 3 ? "part-left-out" : "field-or-voltage", work: [`${n}${kind === 1 ? "²" : kind === 2 ? "³" : "²"} = ${num(n ** (kind === 3 ? 2 : kind + 1))}`] },
            kind === 1 ? { value: n ** 3, why: "That would be the field of a dipole. But these charges don't add up to zero, and from far away the leftover charge beats everything else.", mistake: "part-left-out", work: [`${n}³ = ${num(n ** 3)}`] } : { value: n, why: "That's for the voltage of a single charge. But here the charges add up to zero, so from far away they cancel.", mistake: "fades-like-one", work: [`1/r, so ${n} times`] },
            ...(kind === 3 ? [{ value: n ** 4, why: "That's how its field fades. The voltage has one r less on the bottom.", mistake: "field-or-voltage", work: [`${n}⁴ = ${num(n ** 4)}`] }] : []),
          ],
          typed: { unit: "times", hint: "First add up the charges. If that's zero, add up charge × position. The first of the two that isn't zero is what you see from far away." },
          solution: [
            `First the total charge: ${signs} = ${num(total)}. ${kind === 1 ? "It isn't zero, so from far away the lump looks like a single charge." : "It's zero, so from far away the lump doesn't look like a single charge."}`,
            kind === 1 ? "If there's a dipole moment too, its voltage fades faster. Far away only the total charge matters." : `Now charge × position: ${moment} = ${num(p)}. ${kind === 2 ? "That isn't zero, so the lump is a dipole." : "That's zero too. The lump is two dipoles back to back, and they cancel."}`,
            `The voltage of ${kind === 1 ? "a single charge goes as 1/r" : kind === 2 ? "a dipole goes as 1/r²" : "what's left then has one more r on the bottom than a dipole's, 1/r³"}. So going ${num(n)} times as far makes it ${kind === 1 ? num(n) : `${n}${kind === 2 ? "²" : "³"} = ${num(n ** kind)}`} times weaker.`,
          ],
          sense: "Every time something cancels, you get one more r on the bottom. That's why neutral matter is so quiet from far away.",
          proof: () => { const from = (d: number) => lump.reduce((t, [c, x]) => t + c / (d - x), 0); return from(2e5) / from(2e5 * n); },
        };
      }
      if (r.chance(0.5)) {
        const [name, real, p] = r.pick(BENT), bond = Number((p / (2 * cos(real / 2))).toPrecision(2)), kind = r.int(0, 2), angle = kind === 0 ? real : r.pick([70, 80, 90, 100, 110, 120, 130, 140, 150].filter((a) => Math.abs(a - real) > 8)), whole = 2 * bond * cos(angle / 2);
        if (kind === 1) return {
          question: `The two bonds of a molecule of ${name} are alike, with an angle of ${real}° between them. The whole molecule has a dipole moment of ${num(p)} × 10⁻³⁰ C·m. How strong is the dipole of one bond, in 10⁻³⁰ C·m?`,
          right: { value: p / (2 * cos(real / 2)), why: `Each bond leans ${num(real / 2)}° away from the middle line, so ${num(p)} = 2 × bond × cos ${num(real / 2)}°. That gives ${num(p / (2 * cos(real / 2)))}.` },
          wrong: [
            { value: p / 2, why: "You took half of the whole. That would work if both bonds pointed the same way. At an angle, part of each one is lost, so the bonds must be stronger.", mistake: "arrows-as-numbers", work: [`${num(p)} / 2 = ${num(p / 2)}`] },
            { value: p / (2 * sin(real / 2)), why: "You used the sideways parts. Those point in opposite directions and cancel. It's the parts along the middle line that add up.", mistake: "upside-down", work: [`${num(p)} / (2 × sin ${num(real / 2)}°) = ${num(p / (2 * sin(real / 2)))}`] },
            { value: p / cos(real / 2), why: "There are two bonds, and each one contributes its part.", mistake: "part-left-out", work: [`${num(p)} / cos ${num(real / 2)}° = ${num(p / cos(real / 2))}`] },
          ],
          typed: { unit: "× 10⁻³⁰ C·m", hint: "The arrow of the whole molecule runs along the middle line between the bonds. How far does each bond lean away from it?" },
          solution: [`The two bonds are arrows with ${real}° between them, so each one is ${num(real / 2)}° away from the middle line.`, "Sideways they point in opposite directions, so that part cancels.", `Along the middle line each one contributes bond × cos ${num(real / 2)}° = bond × ${num(cos(real / 2), 4)}. Two of them make ${num(p)}.`, `So bond = ${num(p)} / (2 × ${num(cos(real / 2), 4)}) = ${num(p / (2 * cos(real / 2)))}, in 10⁻³⁰ C·m.`],
          sense: "One bond is stronger than half of the whole, because part of each one is lost sideways.",
          proof: () => solve((b) => Math.hypot(b + b * cos(real), b * sin(real)) - p, 0, 100),
        };
        return {
          question: kind === 0
            ? `In a molecule of ${name} each of the two bonds is a dipole of ${num(bond)} × 10⁻³⁰ C·m, with an angle of ${real}° between them. How strong is the dipole of the whole molecule, in 10⁻³⁰ C·m?`
            : `In a molecule of ${name} each of the two bonds is a dipole of ${num(bond)} × 10⁻³⁰ C·m. In nature the angle between them is ${real}°. Suppose it were ${angle}° instead. How strong would the dipole of the whole molecule be, in 10⁻³⁰ C·m?`,
          right: { value: whole, why: `Each bond leans ${num(angle / 2)}° away from the middle line, so along it they add up to 2 × ${num(bond)} × cos ${num(angle / 2)}° = ${num(whole)}.` },
          wrong: [
            { value: 2 * bond, why: "You added the two as if they pointed the same way. But they're at an angle, and their sideways parts cancel.", mistake: "arrows-as-numbers", work: [`${num(bond)} + ${num(bond)} = ${num(2 * bond)}`] },
            { value: 2 * bond * sin(angle / 2), why: "You took the sideways parts. Those point in opposite directions and cancel. It's the parts along the middle line that add up.", mistake: "upside-down", work: [`2 × ${num(bond)} × sin ${num(angle / 2)}° = ${num(2 * bond * sin(angle / 2))}`] },
            { value: bond * cos(angle / 2), why: "That's the contribution of one bond, and there are two.", mistake: "part-left-out", work: [`${num(bond)} × cos ${num(angle / 2)}° = ${num(bond * cos(angle / 2))}`] },
          ],
          typed: { unit: "× 10⁻³⁰ C·m", hint: "Draw the middle line between the two bonds. How far does each bond lean away from it, and how much of the bond lies along that line?" },
          solution: [`Each bond is an arrow, and the middle line between them is ${num(angle / 2)}° from each one.`, "Sideways the two arrows point in opposite directions, so that part cancels.", `Along the middle line each one contributes ${num(bond)} × cos ${num(angle / 2)}° = ${num(bond)} × ${num(cos(angle / 2), 4)} = ${num(bond * cos(angle / 2))}.`, `Two of them make ${num(whole)}, in 10⁻³⁰ C·m.`],
          sense: kind === 0 ? "In a straight molecule, with 180° between the bonds, nothing at all would be left." : `${angle > real ? "The wider the angle, the less is left, and at 180° there's nothing at all." : "The narrower the angle, the better the two bonds work together."} The real molecule has about ${num(p)}.`,
          proof: () => Math.hypot(bond + bond * cos(angle), bond * sin(angle)),
        };
      }
      const [A, B, C] = r.pick(TRIPLES), xs = [1, 2, 3, 4, 5, 6].filter((n) => A % n === 0 && A / n <= 8), ys = [1, 2, 3, 4, 5, 6].filter((n) => B % n === 0 && B / n <= 8);
      if (!xs.length || !ys.length) return null;
      const x = r.pick(xs), y = r.pick(ys), q1 = A / x, q2 = B / y, sum = q1 + q2;
      return {
        question: `Three charged beads are glued to a board: −${sum} nC in the corner, +${q1} nC ${x} cm to the right of it, and +${q2} nC ${y} cm above it. How large is the dipole moment of the three together, in nC·cm?`,
        right: { value: C, why: `There's ${q1} × ${x} = ${A} to the right and ${q2} × ${y} = ${B} upward. At a right angle that makes √(${A}² + ${B}²) = ${C}.` },
        wrong: [
          { value: A + B, why: "You added the two pieces as if they pointed the same way. But one points to the right and the other points up.", mistake: "arrows-as-numbers", work: [`${A} + ${B} = ${A + B}`] },
          { value: sum * Math.hypot(x, y), why: `You put all the plus charge in one spot, ${x} cm across and ${y} cm up. But each bead has its own position and gives its own arrow.`, mistake: "upside-down", work: [`√(${x}² + ${y}²) = ${num(Math.hypot(x, y), 5)}`, `${sum} × ${num(Math.hypot(x, y), 5)} = ${num(sum * Math.hypot(x, y), 4)}`] },
          { value: Math.max(A, B), why: "That's only the larger of the two pieces. The other bead counts too.", mistake: "part-left-out", work: [`The larger piece: ${Math.max(A, B)}`] },
          { value: C * C, why: "That's the square of the dipole moment. You still have to take the root.", mistake: "stopped-early", work: [`${A}² + ${B}² = ${C * C}`] },
        ],
        typed: { unit: "nC·cm", hint: "Is the total charge zero? Then each plus bead gives an arrow, its charge times its position. Add the two arrows." },
        solution: [
          `The total is ${q1} + ${q2} − ${sum} = 0, so the lump is neutral. Measure all positions from the corner, and the bead in the corner adds nothing.`,
          `The bead on the right gives an arrow to the right: ${q1} × ${x} = ${A}. The one above gives an arrow upward: ${q2} × ${y} = ${B}.`,
          `They're at a right angle: ${A}² + ${B}² = ${C * C}, and the root is ${C} nC·cm.`,
        ],
        sense: "You can measure from any other point on the board and get the same answer, because the lump is neutral.",
        proof: () => { const lump = [[-sum, -1, -2], [q1, x - 1, -2], [q2, -1, y - 2]] as const; return Math.hypot(seenFrom([...lump], 0), seenFrom([...lump], 90)); },
      };
    },
  },
  {
    id: "dipole-field", name: "How a dipole's field fades and turns",
    spot: "You look at a dipole from another distance or another side, and you want its voltage, its field or its pull on a charge.",
    teach: [
      "Put a faucet and a drain side by side in a large pool. Far away you hardly feel any current, because the drain takes what the faucet gives. Only a small difference is left, and it fades faster than the current from a faucet alone.",
      "Now some numbers, with a gap of 1. At a distance of 10 the two voltages are 1/9.5 and 1/10.5, and they differ by 0.0100, which is 1/10². At 20 they differ by 0.0025, a quarter of that. So the voltage of a pair goes as 1/r². The field is how steep the voltage is, and going from voltage to field always costs one more r. That makes 1/r³, so at twice the distance you get an eighth.",
      "The angle matters because the gap looks different from each side. Hold up a pencil and look straight at its tip: the tip is a whole pencil length closer to you than the other end. Look at it from the side, and both ends are equally far away. In between, the difference is the length times cos θ.",
      "So the voltage is k p cos θ / r². The field has two parts at right angles: 2 k p cos θ / r³ away from the dipole, and k p sin θ / r³ around it. At the tip you have only the first, at the side only the second. That's why the field at the side is half as strong as at the tip.",
    ],
    see: {
      demo: { plot: "dipoleangle" },
      guess: "Leave the distance at 1. At 0° the total strength is 2, and at 90° it's 1. What will it be at 60°, where cos θ is a half? Make a guess, then set the angle and read all three numbers.",
      saw: "The total at 60° is 1.32. The part pointing away from the dipole has dropped to half, 1.00. But the part around it has grown to 0.87, and the two are at a right angle. Now set the distance to 2. Every curve shrinks to an eighth, and the shapes stay the same.",
    },
    plan: [
      "Voltage or field? The voltage of a pair goes as 1/r², its field as 1/r³.",
      "If only the distance changes, take the ratio of the distances and raise it to that power.",
      "If the side changes, find θ, the angle between the dipole's arrow and the line to you. Then work out the part away, 2 k p cos θ / r³, and the part around, k p sin θ / r³.",
      "For the whole field, combine the two parts with Pythagoras.",
      "For the force on a charge, take charge × field. For the energy, take charge × voltage.",
    ],
    say: {
      ask: "Why does the field of a dipole fade so much faster than the field of a single charge?",
      points: ["From far away the plus and the minus nearly cancel", "What's left comes only from the small gap between them", "The farther away you go, the less the gap matters", "So the leftover gets weaker for two reasons at once"],
      model: "The two charges push me in opposite directions, and they nearly cancel. All that's left comes from one of them being a little closer. If I go twice as far away, each push gets four times weaker, as it does for any charge. But the gap also matters only half as much from there, so they cancel twice as well. Together that makes it eight times weaker.",
    },
    step: "From voltage to field",
    before: { lesson: "electrostatics", what: "the voltage k q / r of a single charge, and how the field is the slope of the voltage" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [who, unit, starts, sizes, inUnit] = r.pick([
          ["Far from a small bar magnet, the magnetic field fades just as the electric field of a dipole does. It", "cm", [10, 12, 15, 20], [40, 60, 80, 90, 120, 200], "microteslas"],
          ["A storm cloud has plus charge near its top and just as much minus near its bottom. Its electric field", "km", [15, 20, 25, 30], [60, 80, 120, 160, 200, 240], "V/m"],
          ["Water molecules are dipoles. Straight in front of a single one, the field", "nm", [1, 1.5, 2], [110, 33, 14], "million V/m"],
          ["A plus charge and an equal minus charge sit 1 cm apart. In front of the plus one, their", "cm", [10, 15, 20, 30], [150, 300, 500, 800, 1200], "V/m"],
        ] as const);
        const at = r.int(0, starts.length - 1), r1 = starts[at], pair = who.startsWith("A plus"), volts = pair && r.chance(0.6), size = unit === "nm" ? sizes[at] : r.pick(sizes), n = r.pick([2, 3, 4, 5, 1.5, 2.5]), power = volts ? 2 : 3, r2 = r1 * n;
        const inU = volts ? "V" : inUnit, story = `${who}${pair ? (volts ? " voltage" : " field") : ""} is ${num(size)} ${inU} at a distance of ${num(r1)} ${unit}.`;
        if (r2 > 60) return null;
        const proof = (d: number) => (volts ? realPair(d, 0).volts : realPair(d, 0).total);
        if (r.chance(0.35) && Number.isInteger(n)) return {
          question: `${story} At what distance in the same direction is it ${num(n ** power)} times weaker?`,
          right: { value: r2, why: `The ${volts ? "voltage" : "field"} goes as 1/r${volts ? "²" : "³"}, and ${n}${volts ? "²" : "³"} = ${num(n ** power)}. So you have to go ${n} times as far, to ${num(r2)} ${unit}.` },
          wrong: [
            { value: r1 * n ** power, why: "You let it fade in step with the distance. A pair fades much faster than that.", mistake: "grows-evenly", work: [`${num(r1)} × ${num(n ** power)} = ${num(r1 * n ** power)} ${unit}`] },
            { value: volts ? r1 * Math.cbrt(n * n) : r1 * Math.sqrt(n ** 3), why: volts ? "You took the cube root, which goes with the field of a dipole. Its voltage goes as 1/r²." : "You took the square root, as you would for a single charge. The field of a pair goes as 1/r³.", mistake: volts ? "field-or-voltage" : "fades-like-one", work: [volts ? `${num(r1)} × ∛${num(n * n)} = ${num(r1 * Math.cbrt(n * n))} ${unit}` : `${num(r1)} × √${num(n ** 3)} = ${num(r1 * Math.sqrt(n ** 3))} ${unit}`] },
            { value: n, why: `${n} is how many times as far you have to go. The question asks for the distance itself.`, mistake: "stopped-early", work: [`${n}${volts ? "²" : "³"} = ${num(n ** power)}`] },
          ],
          typed: { unit, hint: volts ? "The voltage of a pair goes as 1/r²." : "The field of a pair goes as 1/r³. Which number has this factor as its cube?" },
          solution: [`The ${volts ? "voltage" : "field"} of a pair goes as 1/r${volts ? "²" : "³"}.`, `So look for the number whose ${volts ? "square" : "cube"} is ${num(n ** power)}. That's ${n}.`, `The distance is ${n} × ${num(r1)} = ${num(r2)} ${unit}.`],
          sense: "A pair fades quickly. Go a few times as far away, and hardly anything is left of it.",
          proof: () => solve((d) => proof(r1) / proof(d) - n ** power, r1, 100 * r1),
        };
        const value = size / n ** power;
        return {
          question: `${story} What is it at ${num(r2)} ${unit}, in the same direction?`,
          right: { value, why: `The distance is ${num(n)} times as large, and the ${volts ? "voltage" : "field"} of a pair goes as 1/r${volts ? "²" : "³"}: ${num(size)} / ${below(n ** power)} = ${num(value)}.` },
          wrong: [
            volts
              ? { value: size / n ** 3, why: "The cube goes with the field of a dipole. Its voltage goes as 1/r².", mistake: "field-or-voltage", work: [`${num(size)} / ${below(n ** 3)} = ${num(size / n ** 3)}`] }
              : { value: size / n ** 2, why: "You used the inverse square law of a single charge. A pair has one more r on the bottom.", mistake: "fades-like-one", work: [`${num(size)} / ${below(n ** 2)} = ${num(size / n ** 2)}`] },
            { value: size / n, why: volts ? "That's the rule for the voltage of a single charge. A pair has one more r on the bottom." : "You let it fade in step with the distance, but it fades as the cube.", mistake: volts ? "fades-like-one" : "grows-evenly", work: [`${num(size)} / ${below(n)} = ${num(size / n)}`] },
            { value: size * n ** power, why: "You multiplied. Farther away it has to be weaker.", mistake: "upside-down", work: [`${num(size)} × ${num(n ** power)} = ${num(size * n ** power)}`] },
          ],
          typed: { unit: inU, hint: `How many times as far is it? The ${volts ? "voltage of a pair goes as 1/r²" : "field of a pair goes as 1/r³"}.` },
          solution: [`${num(r2)} ${unit} is ${num(n)} times as far as ${num(r1)} ${unit}.`, `The ${volts ? "voltage" : "field"} of a pair goes as 1/r${volts ? "²" : "³"}, and ${num(n)}${volts ? "²" : "³"} = ${num(n ** power)}.`, `${num(size)} / ${below(n ** power)} = ${num(value)} ${inU}.`],
          sense: `If it faded the way a single charge's does, ${num(size / n ** (power - 1))} would still be left. A pair has less, because from farther away its two halves cancel better.`,
          proof: () => (size * proof(r2)) / proof(r1),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        const [name, p] = r.pick([["water", 6.2], ["ammonia", 4.9], ["hydrogen fluoride", 6.1], ["hydrogen chloride", 3.7], ["sulfur dioxide", 5.4], ["sodium chloride", 30], ["alcohol", 5.6], ["acetone", 9.6]] as const);
        if (kind === 0) {
          const tip = r.pick([20, 40, 50, 60, 80, 100, 120, 200, 400]), deg = r.pick([30, 40, 45, 50, 60, 70, 90, 120, 135, 150]), away = tip * Math.abs(cos(deg)), around = (tip / 2) * sin(deg), total = Math.hypot(away, around), side = deg === 90;
          return {
            question: `Some distance out from the tip of a dipole, the field is ${tip} V/m. You stay at the same distance and walk around until the line to you makes ${an(deg)}° angle with the dipole's arrow. How strong is the field there?`,
            right: { value: total, why: side ? `At the side only the part around is left, k p / r³. That's half of the 2 k p / r³ at the tip: ${num(total)} V/m.` : `The part away is ${tip} × ${num(Math.abs(cos(deg)), 4)} = ${num(away, 4)}, and the part around is ${tip / 2} × ${num(sin(deg), 4)} = ${num(around, 4)}. At a right angle they make ${num(total)} V/m.` },
            wrong: [
              ...(side ? [] : [{ value: away, why: "That's only the part that points away from the dipole. There's also a part that points around it.", mistake: "part-left-out", work: [`${tip} × ${num(Math.abs(cos(deg)))} = ${num(away)}`] }]),
              { value: tip, why: "The distance is the same, but the field isn't the same all the way around. It's strongest at the tip and the tail.", mistake: "angle-left-out", work: ["The same distance, so the same field"] },
              ...(side ? [{ value: tip / 8, why: "The distance hasn't changed, only the side.", mistake: "upside-down", work: [`${tip} / 2³ = ${num(tip / 8)}`] }, { value: tip / 4, why: "You took half twice. At the side the field is half as strong as at the tip.", mistake: "upside-down", work: [`${tip} / 2² = ${num(tip / 4)}`] }] : [{ value: away + around, why: "You added the two parts as plain numbers. They're at a right angle, so use Pythagoras.", mistake: "arrows-as-numbers", work: [`${num(away, 4)} + ${num(around, 4)} = ${num(away + around, 4)}`] }]),
            ],
            typed: { unit: "V/m", hint: "At the tip the field is 2 k p / r³. Find the part away, with cos θ, and the part around, with sin θ and without the 2." },
            solution: side
              ? ["At the tip the field is 2 k p cos 0° / r³ = 2 k p / r³, and there's no part around.", "At 90° cos θ is 0 and sin θ is 1. So the part away is gone, and the part around is k p / r³.", `That's half of the value at the tip: ${tip} / 2 = ${num(total)} V/m. It points against the dipole's arrow.`]
              : [`At the tip 2 k p / r³ = ${tip} V/m, so k p / r³ = ${tip / 2} V/m.`, `The part away from the dipole is 2 k p cos θ / r³. Its size is ${tip} × ${num(Math.abs(cos(deg)), 4)} = ${num(away, 4)} V/m${deg > 90 ? ", and it points inward, because cos θ is negative" : ""}.`, `The part around it is k p sin θ / r³ = ${tip / 2} × ${num(sin(deg), 4)} = ${num(around, 4)} V/m.`, `The two are at a right angle: √(${num(away, 4)}² + ${num(around, 4)}²) = ${num(total)} V/m.`],
            sense: `The field goes from ${num(tip / 2)} at the side to ${tip} at the tip, so the answer has to be in that range.`,
            proof: () => (tip * realPair(1, deg).total) / realPair(1, 0).total,
          };
        }
        const d = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]);
        if (kind === 1) {
          const deg = r.pick([0, 30, 45, 60, 120, 135, 150, 180]), mV = (9 * p * cos(deg)) / (d * d);
          return {
            question: `A molecule of ${name} has a dipole moment of ${num(p)} × 10⁻³⁰ C·m. What voltage does it make at a point ${num(d)} nm away, ${deg === 0 ? "straight in front of its arrow" : deg === 180 ? "straight behind its arrow, at its minus end" : `on a line that makes ${an(deg)}° angle with its arrow`}? Use k = 9 × 10⁹, and give your answer in thousandths of a volt, with its sign.`,
            right: { value: mV, why: `φ = k p cos θ / r² = 9 × 10⁹ × ${num(p)} × 10⁻³⁰ × ${inBrackets(cos(deg))} / (${num(d)} × 10⁻⁹)² = ${num(mV / 1000)} V.` },
            wrong: [
              ...(deg % 180 ? [{ value: (9 * p) / (d * d), why: "That's the voltage straight in front of the arrow. From where you are the gap looks shorter, so you need cos θ too.", mistake: "angle-left-out", work: [`9 × 10⁹ × ${num(p)} × 10⁻³⁰ / (${num(d)} × 10⁻⁹)² = ${num((0.009 * p) / (d * d))} V`] }] : []),
              { value: -mV, why: deg > 90 ? "You're on the side of the minus end, so the voltage is negative." : "You're on the side of the plus end, so the voltage is positive.", mistake: "sign-lost", work: [`${num(-mV / 1000)} V`] },
              { value: mV / 1000, why: "That's in volts. The question asks for thousandths of a volt.", mistake: "powers-of-ten", work: [`φ = ${num(mV / 1000)} V`] },
              { value: mV / d, why: "You divided by r³, which is the rule for the field. The voltage of a dipole goes as 1/r².", mistake: "field-or-voltage", work: [`9 × ${num(p)} × ${inBrackets(cos(deg))} / ${below(d)}³ = ${num(mV / d)}`] },
            ],
            typed: { unit: "mV", hint: "φ = k p cos θ / r², with r in meters. 1 nm is 10⁻⁹ m." },
            solution: [`The voltage of a dipole is φ = k p cos θ / r². Here θ = ${deg}° and cos θ = ${num(cos(deg))}.`, `k p = 9 × 10⁹ × ${num(p)} × 10⁻³⁰ = ${num(9e-21 * p)}. And r² = (${num(d)} × 10⁻⁹)² = ${num(d * d * 1e-18)}.`, `φ = ${num(9e-21 * p)} × ${inBrackets(cos(deg))} / ${below(d * d * 1e-18)} = ${num(mV / 1000)} V, or ${num(mV)} thousandths of a volt.`],
            sense: `A single electron's charge would make ${num((9e9 * 1.6e-19) / (d * 1e-9))} V at that distance. A neutral molecule makes less.`,
            proof: () => 9 * p * realPair(d, deg).volts,
          };
        }
        const tip = r.chance(0.5), E = ((tip ? 18 : 9) * p) / d ** 3;
        return {
          question: `A molecule of ${name} has a dipole moment of ${num(p)} × 10⁻³⁰ C·m. How strong is its field ${num(d)} nm away, ${tip ? "straight in front of its arrow" : "directly beside it, at a right angle to its arrow"}? Use k = 9 × 10⁹, and give your answer in millions of volts per meter.`,
          right: { value: E, why: `${tip ? "In front of the arrow E = 2 k p / r³" : "At the side E = k p / r³"} = ${num(E * 1e6)} V/m.` },
          wrong: [
            { value: tip ? E / 2 : 2 * E, why: tip ? "That's the field at the side. In front of the arrow it's twice as strong." : "That's the field in front of the arrow. At the side it's half as strong.", mistake: "angle-left-out", work: [`${tip ? "k p" : "2 k p"} / r³ = ${num((tip ? E / 2 : 2 * E) * 1e6)} V/m`] },
            { value: E * d, why: "You divided by r², but the field of a dipole goes as 1/r³.", mistake: "fades-like-one", work: [`${tip ? "2 × " : ""}9 × ${num(p)} / ${below(d)}² = ${num(E * d)}`] },
            { value: E / 1000, why: "The digits are right, but the size isn't. (10⁻⁹)³ is 10⁻²⁷, and 10⁹ × 10⁻³⁰ / 10⁻²⁷ is 10⁶.", mistake: "powers-of-ten", work: [`10⁹ × 10⁻³⁰ / 10⁻²⁷ taken as 10³`] },
          ],
          typed: { unit: "million V/m", hint: `${tip ? "Straight in front, θ is 0°, so there's only the part away, 2 k p / r³." : "At the side, θ is 90°, so there's only the part around, k p / r³."} Use r in meters.` },
          solution: [tip ? "In front of the arrow θ = 0°, so cos θ = 1 and sin θ = 0. Only the part away is left: E = 2 k p / r³." : "At the side θ = 90°, so cos θ = 0 and sin θ = 1. Only the part around is left: E = k p / r³.", `k p = 9 × 10⁹ × ${num(p)} × 10⁻³⁰ = ${num(9e-21 * p)}. And r³ = (${num(d)} × 10⁻⁹)³ = ${num(d ** 3 * 1e-27)}.`, `E = ${tip ? "2 × " : ""}${num(9e-21 * p)} / ${below(d ** 3 * 1e-27)} = ${num(E * 1e6)} V/m, which is ${num(E)} million.`],
          sense: "Dry air sparks at 3 million. Near molecules, fields like this are normal, because everything is so close together.",
          proof: () => { const seen = realPair(d, tip ? 0 : 90); return 9 * p * (tip ? seen.away : Math.abs(seen.around)); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [ion, z, near] = r.pick([["sodium", 1, 2.4], ["lithium", 1, 2], ["potassium", 1, 2.8], ["magnesium", 2, 2.1], ["calcium", 2, 2.4], ["barium", 2, 2.8], ["aluminum", 3, 1.9]] as const), [name, p] = r.pick([["water", 6.2], ["ammonia", 4.9], ["alcohol", 5.6]] as const);
        const heat = r.chance(0.5), times = z > 1 ? ` × ${z}` : "", eV = (0.9 * p * z) / near ** 2, value = heat ? eV / 0.025 : eV, volts = eV / z;
        return {
          question: `${capital(an(ion))} ion has lost ${many(z, "electron")}. A molecule of ${name}, with p = ${num(p)} × 10⁻³⁰ C·m, turns its minus end straight toward it, at a distance of ${num(near)} × 10⁻¹⁰ m. How much energy would it take to pull them apart? ${heat ? "Give your answer as a multiple of 0.025 eV, about the size of the portions that heat comes in at room temperature." : "Give your answer in electron volts."} Use k = 9 × 10⁹.`,
          right: { value, why: `The molecule makes −${num(volts, 4)} V where the ion is. The ion has ${z === 1 ? "one electron's worth of plus charge" : `${z} electrons' worth of plus charge`}, so it sits in a hole ${num(eV, 4)} eV deep${heat ? `, and ${num(eV, 4)} / 0.025 = ${num(value)}` : ""}.` },
          wrong: [
            ...(z > 1 ? [{ value: value / z, why: `The ion has lost ${z} electrons, so it has ${z} times one electron's charge, and all of it sits at that voltage.`, mistake: "part-left-out", work: [`One charge at ${num(volts, 4)} V: ${num(volts, 4)} eV`] }] : []),
            ...(heat ? [{ value: eV, why: "That's the energy in electron volts. The question asks how many times 0.025 eV that is.", mistake: "stopped-early", work: [z > 1 ? `${num(volts, 4)} V × ${z} = ${num(eV, 4)} eV` : `One electron's charge at ${num(volts, 4)} V: ${num(eV, 4)} eV`] }] : [{ value: 2 * eV, why: "The 2 goes with the field in front of a dipole. For the energy you need the voltage, k p / r².", mistake: "field-or-voltage", work: [`2 k p / r²${times} = ${num(2 * eV)}`] }]),
            { value: value * near, why: `You divided by ${num(near)} only once. The voltage of a dipole goes as 1/r², so you have to divide twice.`, mistake: "grows-evenly", work: [`0.9 × ${num(p)}${times} / ${below(near)} = ${num(eV * near)}`] },
            { value: value / near, why: "You divided by r³, which is the rule for the field. The energy goes with the voltage, and that has r² on the bottom.", mistake: "field-or-voltage", work: [`0.9 × ${num(p)}${times} / ${below(near)}³ = ${num(eV / near)}`] },
          ],
          typed: { unit: heat ? "× 0.025 eV" : "eV", hint: "Energy is charge × voltage. First find the voltage the dipole makes where the ion is. One electron's charge times one volt is one eV." },
          solution: [
            "Energy is charge × voltage, so first find the dipole's voltage where the ion is. The ion is straight behind the arrow, so cos θ = −1.",
            `φ = −9 × 10⁹ × ${num(p)} × 10⁻³⁰ / (${num(near)} × 10⁻¹⁰)² = −${num(volts, 4)} V.`,
            `The ion is positive, because it has lost ${many(z, "electron")}. ${z === 1 ? `One electron's worth of plus charge at −${num(volts, 4)} V has an energy of −${num(eV, 4)} eV.` : `Charge × voltage is ${z} × −${num(volts, 4)} = −${num(eV, 4)} eV.`} So the ion sits in a hole ${num(eV, 4)} eV deep, and that's how much it takes to get it out.`,
            ...(heat ? [`Compared with the jiggling of heat, that's ${num(eV, 4)} / 0.025 = ${num(value)} times as much.`] : []),
          ],
          sense: "This close to the molecule, the formula is only a rough guide. But it does show why ions in water always have water molecules around them.",
          // Another way: bring the charge in from far away against the pull of two real charges, in many small steps.
          proof: () => { const pull = area((u) => (0.9 * p * z * realPair(1 / u, 180).total) / u ** 2, 1e-4, 1 / near, 4000); return heat ? pull / 0.025 : pull; },
        };
      }
      if (kind === 1) {
        const n = r.pick([2, 3, 1.5]), r1 = r.pick([10, 12, 20, 30, 40]), side = r.pick([30, 45, 60, 80, 90, 120, 150, 200, 240]), tip = 2 * side, deg = r.pick([30, 45, 60, 120, 135, 150]), near = tip / n ** 3, away = near * Math.abs(cos(deg)), around = (near / 2) * sin(deg), total = Math.hypot(away, around);
        return {
          question: `Straight in front of a dipole, ${r1} cm away, the field is ${tip} V/m. You move to a point ${num(r1 * n)} cm away, on a line that makes ${an(deg)}° angle with the arrow. How strong is the field there?`,
          right: { value: total, why: `Straight in front at ${num(r1 * n)} cm, it would be ${tip} / ${below(n ** 3)} = ${num(near, 5)} V/m. At ${deg}° the two parts are ${num(away, 4)} and ${num(around, 4)}, which together make ${num(total)} V/m.` },
          wrong: [
            { value: near, why: "You got the distance right. But you also moved around the dipole, where the field is weaker than at the tip.", mistake: "angle-left-out", work: [`${tip} / ${below(n)}³ = ${num(near)}`] },
            { value: total * n, why: "You used the inverse square law of a single charge. For a pair it's the cube.", mistake: "fades-like-one", work: [`${tip} / ${below(n)}² = ${num(tip / n ** 2)}`, `At ${deg}°: ${num(total * n)}`] },
            { value: away, why: "That's only the part that points away from the dipole. You still need the part around it.", mistake: "part-left-out", work: [`${num(near, 5)} × ${num(Math.abs(cos(deg)), 4)} = ${num(away)}`] },
            { value: total * n ** 3, why: "You got the angle right, but you left out the larger distance.", mistake: "stopped-early", work: [`At ${r1} cm and ${deg}°: ${num(total * n ** 3)}`] },
          ],
          typed: { unit: "V/m", hint: "Do it in two moves. First go straight out along the arrow, then walk around at that distance." },
          solution: [
            `First go straight out to ${num(r1 * n)} cm. That's ${num(n)} times as far, and the field goes as 1/r³: ${tip} / ${below(n ** 3)} = ${num(near, 5)} V/m. That's 2 k p / r³ at this distance.`,
            `Then go around to ${deg}°. The part away from the dipole is ${num(near, 5)} × ${num(Math.abs(cos(deg)), 4)} = ${num(away, 4)}${deg > 90 ? ", and it points inward" : ""}.`,
            `The part around it has no 2: ${num(near / 2, 5)} × ${num(sin(deg), 4)} = ${num(around, 4)}.`,
            `At a right angle they make √(${num(away, 4)}² + ${num(around, 4)}²) = ${num(total)} V/m.`,
          ],
          sense: `At that distance the field is ${num(near / 2)} V/m at the side and ${num(near)} V/m at the tip, and the answer is between the two.`,
          proof: () => (tip * realPair(n, deg).total) / realPair(1, 0).total,
        };
      }
      const S = 4 * r.int(1, 60), deg = r.pick([30, 45, 60, 120, 135, 150]), c2 = [30, 150].includes(deg) ? 0.75 : [45, 135].includes(deg) ? 0.5 : 0.25, value = S * (3 * c2 - 1);
      return {
        question: `Directly beside a dipole, at a right angle to its arrow, the field is ${S} V/m. Now you stand at the same distance on a line that makes ${an(deg)}° angle with the arrow. How large is the part of the field along the dipole's arrow there? A minus sign means it points against the arrow.`,
        right: { text: `${num(value)} V/m`, value, why: `Beside the dipole the field is k p / r³ = ${S}. The part along the arrow is that times 3 cos² θ − 1 = 3 × ${c2} − 1 = ${num(3 * c2 - 1)}.` },
        wrong: [
          { text: `${num(S * 3 * c2)} V/m`, value: S * 3 * c2, why: "The −1 got lost. It comes from the part of the field that goes around the dipole, which points back against the arrow.", mistake: "part-left-out", work: [`${S} × 3 × ${c2} = ${num(S * 3 * c2)}`] },
          { text: `${num(-value)} V/m`, value: -value, why: "The size is right, but the direction isn't. Check it at the tip: there you get 3 − 1 = 2, and the field points along the arrow.", mistake: "sign-lost", work: [`${S} × (1 − 3 × ${c2}) = ${num(-value)}`] },
          { text: `${num(2 * S)} V/m`, value: 2 * S, why: "That's the field at the tip, but you're standing at an angle.", mistake: "angle-left-out", work: [`2 × ${S} = ${2 * S}`] },
          { text: `${num(-S)} V/m`, value: -S, why: "That's the field directly beside the dipole, but you're standing at an angle.", mistake: "angle-left-out", work: [`Beside it: −${S}`] },
        ],
        solution: [
          `Directly beside the dipole the whole field is k p / r³, so that's ${S} V/m.`,
          `At ${deg}° the field has a part away, 2 × ${S} × cos θ, and a part around, ${S} × sin θ. The first leans away from the arrow by θ, and the second is turned another 90°.`,
          `Along the arrow that makes ${S} × (2 cos² θ − sin² θ) = ${S} × (3 cos² θ − 1).`,
          `cos² ${deg}° = ${c2}, so ${S} × (3 × ${c2} − 1) = ${S} × ${inBrackets(3 * c2 - 1)} = ${num(value)} V/m.`,
        ],
        sense: `At the tip it's +${2 * S}, and beside the dipole it's −${S}. In between it goes through zero, at about 55°.`,
        proof: () => (S * realPair(1, deg).along) / realPair(1, 90).total,
      };
    },
  },
  {
    id: "neutral-pulled", name: "Pulling on something neutral", concept: true,
    spot: "Something without any extra charge is pulled, turned or held: paper on a comb, a molecule near an ion, a drop, a speck of dust.",
    teach: [
      "Take a team of dogs on short leashes. Half of them are crazy about sausages, and the other half are afraid of them. Hold a sausage in front of the team, and the first half push forward while the others shrink back. It's still the same team, but now the ones who love it are closer, where the smell is stronger, so they win.",
      "The charge in neutral matter does the same. A minus comb pushes the electrons in the paper back a little, and the nuclei stay in front. So the closer side is plus and gets pulled, the far side gets pushed, and the closer one feels a little more. If the comb is plus, the electrons come forward instead. Again the closer side has the opposite sign, so again it's a pull.",
      "If the field is equally strong everywhere, that can't happen, however strong it is. The pull on one end and the push on the other are equal, so all the field can do is turn the dipole into line. The force is p times the slope of the field: F = p dE/dx.",
      "Some molecules, like water, have a plus end and a minus end from the start. They don't need to be shifted. They turn until the right end faces the charge, and then they hold on.",
    ],
    see: {
      demo: { plot: "dipole" },
      guess: "Read this graph the other way around. The single charge is the comb, and the pair is a neutral crumb whose two ends are 1 apart. Then the curve for the pair is what's left when you subtract the push on the far end from the pull on the near end. At a distance of 4, a lone charge would feel 0.250. How much is left for the neutral crumb: nothing, a hundredth of that, or about half?",
      saw: "0.129 is left, about half, even though the crumb has no charge in total. Its near end is at 3.5 and its far end at 4.5, and that's what makes the difference. At a distance of 8 only 0.016 is left, an eighth. So a comb has to come close. (Real paper only becomes a dipole because of the comb's field, so there the pull fades even faster.)",
    },
    plan: [
      "Is the thing neutral? Then ask where its plus and its minus are, or where they get shifted to.",
      "Which end is closer to the charge outside? It's the one with the opposite sign.",
      "Is the field stronger at one end than at the other? Only then is any force left over.",
      "The force is p times the slope of the field, and it pulls toward where the field is stronger.",
    ],
    say: {
      ask: "A comb with minus charge lifts paper. A friend says, \"Then the paper must be plus.\" What do you say?",
      points: ["The paper is neutral, with as much plus as minus", "The comb shifts its electrons a little", "The plus side ends up closer to the comb, where the field is stronger", "A comb with plus charge would lift it just as well"],
      model: "The paper is neutral, and it stays neutral. But the comb pushes its electrons back a little, so the side near the comb is left slightly plus and the far side slightly minus. The field is stronger on the near side, so the pull there beats the push on the far side. You can test it. A comb with plus charge lifts the paper just as well, and that couldn't happen if the paper were plus.",
    },
    step: "Pulling on something neutral",
    make: fromCases({
      1: [
        (r) => {
          const [ion, sign, end, other] = r.pick([["sodium ion, which is plus,", "plus", "oxygen", "hydrogen"], ["potassium ion, which is plus,", "plus", "oxygen", "hydrogen"], ["chlorine ion, which is minus,", "minus", "hydrogen", "oxygen"], ["iodine ion, which is minus,", "minus", "hydrogen", "oxygen"]] as const);
          return {
            question: `In a water molecule the oxygen side is slightly minus and the hydrogen side slightly plus. ${capital(an(ion))} floats in the water. Which way do the molecules around it turn?`,
            right: [`With the ${end} side toward it`, `The ion is ${sign}, so it pulls the ${end} side closer and pushes the ${other} side away.`],
            wrong: [["They don't turn, because a water molecule is neutral", "Neutral means the plus and minus add up to zero. But in water they're on different sides, and the ion pulls one side and pushes the other.", "neutral-means-nothing"], [`With the ${other} side toward it`, "That side has the same sign as the ion, so it gets pushed away.", "sign-lost"]],
            solution: [`The ion is ${sign}. It pulls on anything ${sign === "plus" ? "minus" : "plus"} and pushes on anything ${sign}.`, `The ${end} side of water is ${sign === "plus" ? "minus" : "plus"}, so it swings toward the ion.`, "Once it's turned, the pull on the near side is stronger than the push on the far side, so the molecule holds on."],
            sense: "There's room for five or six molecules around a small ion, all with the same side facing in.",
            because: "Turned the other way, the energy would be higher, because like signs would be close together. So the molecule turns until its energy is as low as it can get.",
          };
        },
        (r) => {
          const [bent, why] = r.pick([["Water, a bent molecule with oxygen in the middle", "water"], ["Hydrogen fluoride, two different atoms", "hydrogen fluoride"], ["Ammonia, a flat pyramid with nitrogen on top", "ammonia"], ["Sulfur dioxide, a bent molecule with sulfur in the middle", "sulfur dioxide"]] as const);
          return {
            question: "Which of these molecules is a dipole on its own, without any field from outside?",
            right: [bent, `In ${why} the plus and the minus don't have the same center, so there's an arrow left over.`],
            wrong: [["Carbon dioxide, three atoms in a straight line with carbon in the middle", "Each of its bonds is a dipole, but they point in opposite directions and cancel.", "arrows-as-numbers"], ["Nitrogen, two identical atoms", "The two atoms are the same, so neither one can hold more of the electrons than the other. There's no plus end and no minus end.", "part-left-out"], ["None of them, because all molecules are neutral", "Neutral is about the total. A dipole is neutral too, but its plus and minus are in different places.", "neutral-means-nothing"]],
            solution: ["Look at each bond first. Between two different atoms the electrons lean toward one of them, and that makes a small arrow.", "Then look at the shape and add the arrows.", "In a straight line with identical ends they cancel. Between two identical atoms there's no arrow at all.", `In ${why} something is left over.`],
            sense: "Molecules like this hold on to each other, plus side to minus side. That's why ammonia stays liquid all the way up to −33 °C, while methane, which is just as light, already boils at −161 °C.",
            because: "Turn a molecule of carbon dioxide or nitrogen end for end, and it looks the same as before. So neither end can be the plus end. Turn this one end for end, and you see the difference right away.",
          };
        },
        (r) => {
          const [thing, does, other] = r.pick([["A balloon that you rubbed on your hair", "sticks to a dry wall", "the wall"], ["A rubbed plastic ruler", "lifts small bits of paper", "the paper"], ["A plastic bag that you rubbed with a wool scarf", "sticks to a kitchen cupboard", "the cupboard"], ["A shirt just out of the dryer", "sticks to a wooden door", "the door"]] as const);
          return {
            question: `${thing} ${does}, even though nobody has charged ${other}. Why?`,
            right: ["Its charge shifts the charge in the other thing a little, and the closer side wins", "The closer side gets the opposite sign and is in the stronger field, so its pull beats the push on the far side."],
            wrong: [["The other thing must have had the opposite charge all along", "It's neutral. If it had a charge of its own, anything with that same charge would push it away, and that doesn't happen.", "neutral-means-nothing"], ["The rubbed thing is a little sticky, because neutral things feel no electric force", "Wipe off its charge with a damp cloth and let it dry. Then it doesn't stick anymore, though its surface hasn't changed.", "neutral-means-nothing"]],
            solution: ["Rubbing left charge on one of the two things. The other is neutral, but it's full of plus and minus that can shift a little.", "The side facing the charge gets the opposite sign, and the far side gets the same sign.", "The field is stronger up close, so the pull on the near side beats the push on the far side."],
            sense: "The shift is much less than the width of an atom, but every atom in the surface takes part.",
            because: "It works whichever sign of charge the rubbed thing has. That's only possible if the rubbed thing itself shifts the charge on the other side.",
          };
        },
        (r) => {
          const [thing, move] = r.pick([["an empty soda can lying on a table", "rolls toward the rod"], ["a ping-pong ball coated with metal paint", "rolls toward the rod"], ["a thin strip of aluminum foil hanging from a thread", "swings toward the rod"], ["a wooden stick that can turn on a bottle cap", "turns one end toward the rod"]] as const);
          return {
            question: `Hold a rubbed plastic rod with minus charge near ${thing}, and it ${move}. What happens with a glass rod that carries plus charge?`,
            right: ["The same thing, it's pulled again", "The electrons now shift the other way, so the closer side has the opposite sign again."],
            wrong: [["The opposite, it moves away", "It would if it had a charge of its own. But it's neutral, and its electrons shift the other way as soon as the sign of the rod changes.", "other-changes-too"], ["Nothing, because neutral things only feel minus charge", "Neutral things feel both. One pulls the electrons forward, and the other pushes them back.", "neutral-means-nothing"]],
            solution: ["It's neutral, but its electrons can shift.", "A minus rod pushes them back, so the near side is left plus. A plus rod pulls them forward, so the near side is minus.", "Both times the near side has the opposite sign and wins, so both times it's a pull."],
            sense: "So you can't tell the sign of a charge by whether it attracts something neutral. Only a push gives it away.",
            because: "The rod does two things: it shifts the charge, and it pulls on what it has shifted. Flip its sign, and both flip. Minus times minus is plus, so the pull stays a pull.",
          };
        },
      ],
      2: [
        (r) => {
          const kV = r.pick([5, 10, 20, 50]), thing = r.pick(["A long molecule with a plus end and a minus end", "A tiny glass rod with +1 nC at one end and −1 nC at the other", "A splinter of wax that has kept a plus end and a minus end"]);
          return {
            question: `${thing} floats between two large parallel plates with ${kV},000 volts between them, where the field is the same everywhere. What does the field do to this dipole?`,
            right: ["It turns the dipole into line but doesn't pull it anywhere", "The two ends are pushed equally hard in opposite directions. That can turn it, but nothing is left over to move it."],
            wrong: [["It pulls the dipole to the plus plate, because the field is so strong", "One end is pulled there, but the other end is pulled just as hard to the other plate. A strong field alone doesn't move a dipole.", "strong-is-enough"], ["Nothing at all, because the dipole is neutral", "Each end feels the field. If the dipole lies across the field, the two pushes turn it.", "neutral-means-nothing"]],
            solution: ["Look at the two ends one at a time. The plus end feels q E along the field, and the minus end feels q E against it.", "The field is the same at both ends, so the two forces add up to zero.", "But they act at two different places, so they turn the dipole until it lies along the field. After that nothing more happens."],
            sense: "F = p dE/dx says the same, because in an even field dE/dx is zero.",
            because: "Look at the energy. For a dipole it depends on the field where it is and on the angle between the two. Carry it from one plate to the other, and neither one changes. If the energy stays the same, there's no force.",
          };
        },
        (r) => {
          const bit = r.pick(["A bit of paper", "A flake of aluminum foil", "A grain of puffed rice", "A small ball of cork"]);
          return {
            question: `${bit} jumps up to a charged comb, touches it, and a moment later shoots away again. Why does it leave?`,
            right: ["It took some of the comb's charge, so it's pushed", "While it was neutral it was pulled. Now it has the same sign as the comb, and like charges push each other away."],
            wrong: [["Its electrons have shifted back, so the pull is gone", "As long as it's neutral and close to the comb, it's pulled. And without a pull it would just drop, not shoot away.", "part-left-out"], ["The comb pulled so hard that the bit bounced off", "If it only bounced, it would come right back, because the pull is strongest there. But it flies off and stays away, so something must have passed to it when they touched.", "part-left-out"]],
            solution: ["At first it's neutral. The comb shifts its charge, the near side wins, and it's pulled.", "When it touches, some of the comb's charge moves over to it.", "Now it has a charge of its own, with the same sign as the comb. Like charges push each other away, and that push is much stronger than the pull on a dipole."],
            sense: "On a table it often gives its charge away, becomes neutral again, and jumps up once more.",
            because: "Catch it and bring it near a second bit that has also touched the comb. The two push each other away, so they do have charge.",
          };
        },
        (r) => {
          const [cool, hot] = r.pick([["dry glass plate", "slice of fish on it"], ["empty china cup", "tea in the cup next to it"], ["dry plastic bowl", "soup in it"]] as const);
          return {
            question: `In a microwave oven the ${cool} gets hot only slowly, but the ${hot} heats up fast. What's the difference?`,
            right: ["Water is full of dipoles that can turn, and the field shakes them", "The field changes direction billions of times a second. Dipoles that can turn try to follow it, and they bump into their neighbors."],
            wrong: [["Water has electric charge, and the dry thing is neutral", "Both are neutral. But in water the plus and minus of each molecule are on different sides, and the molecule is free to turn.", "neutral-means-nothing"], ["The strong field drags the water back and forth as a whole, and that rubs", "The field pulls the plus side of a molecule one way and the minus side just as hard the other way. That doesn't drag it anywhere, it only turns it.", "strong-is-enough"]],
            solution: ["The field in the oven keeps changing direction, about 5 billion times a second.", "A water molecule has a plus side and a minus side, so the field turns it. In a liquid it's free to turn, but it keeps bumping into its neighbors, and all that jostling is heat.", "In dry glass, china or plastic hardly anything can turn, so not much happens."],
            sense: "Ice heats up badly in a microwave for the same reason: its molecules are locked in place.",
            because: "Dry the food out completely, and it hardly warms up either, even though it's in the same field.",
          };
        },
        (r) => {
          const [liquid, reason, excuse] = r.pick([["liquid nitrogen", "Its molecules are pairs of identical atoms, with no plus end and no minus end", "because the liquid is so cold"], ["gasoline", "Its molecules are chains of carbon and hydrogen with hardly any charge on their ends", "so it needs more stirring"], ["lamp oil", "Its long molecules are chains of carbon and hydrogen with hardly any charge on their ends", "because the liquid is thicker"], ["liquid carbon dioxide", "Its molecules are straight, and their two dipoles cancel", "because the liquid is colder"]] as const);
          return {
            question: `Table salt dissolves well in water. You stir a spoonful of it into ${liquid}. What happens?`,
            right: ["It sinks to the bottom, because nothing can grip its ions", `${reason}. So nothing pulls the ions out of the crystal.`],
            wrong: [["It dissolves just as well, because both liquids are neutral", "Neutral isn't enough to go on. Water has its plus and minus on two sides and grabs the ions with them.", "neutral-means-nothing"], [`It dissolves, only more slowly, ${excuse}`, "Wait and stir as long as you like. Without dipoles, nothing makes up for the pull between the ions.", "neutral-means-nothing"]],
            solution: ["In the crystal every ion is held by its neighbors with several electron volts.", "To pull it out, something has to offer nearly as much. Water does, because its molecules turn the right side toward the ion, and each one offers up to about 1 eV.", `In ${liquid} nothing does that. ${reason}. So the ions stay where they are.`],
            sense: "There's a rule from the kitchen: things made of ions or dipoles mostly dissolve in water, and things without them dissolve in oil.",
            because: "Count the energy. Breaking up the crystal costs several electron volts per ion, and here nothing pays it back. The jiggling of heat offers only about 0.025 eV at a time.",
          };
        },
        (r) => {
          const [a, b] = r.pick([[20, 30], [40, 50], [10, 15], [60, 90]] as const);
          return {
            question: `A dipole lies along a field that points from its minus end to its plus end. At the minus end the field is ${a} thousand V/m, at the plus end ${b} thousand V/m. What happens to it?`,
            right: ["It's pulled toward the stronger field", `The plus end is pushed forward with ${b} parts and the minus end is pulled back with ${a}, so forward wins.`],
            wrong: [["It stays put, because its two charges are equal", "The charges are equal, but the field isn't. The end in the stronger field feels more.", "neutral-means-nothing"], ["It's pushed toward the weaker field", "Look at both ends. The larger force is on the plus end, and it points forward, along the field.", "sign-lost"]],
            solution: [`The plus end feels q × ${b}, along the field. The minus end feels q × ${a}, against the field.`, `Together that's q × (${b} − ${a}) = q × ${b - a}, along the field.`, "The field gets stronger in that direction here, so the dipole is pulled to where the field is stronger."],
            sense: "A dipole that's lined up with the field always goes toward the stronger field, whichever way the field points.",
            because: "Its energy is −p E, which is lower where E is larger, and things move toward lower energy.",
          };
        },
      ],
      3: [
        (r) => {
          const p = r.pick([20, 30, 40, 50]), strong = r.pick([400, 500, 800]), weak = r.pick([20, 30, 50]), steep = r.pick([10, 20, 30]), mid = r.pick([1, 2, 3]);
          return {
            question: `A small rod with a dipole moment of ${p} pC·m lies along the field at three places. (1 pC is 10⁻¹² C.) At A the field is ${strong},000 V/m and the same all around. At B it's ${weak},000 V/m and grows by ${steep},000 V/m per centimeter. At C it's 100,000 V/m and grows by ${mid},000 V/m per centimeter. Where is the rod pulled hardest?`,
            right: ["At B", `Only the slope of the field counts, and it's steepest at B: F = ${p} × 10⁻¹² × ${num(steep * 1e5)} = ${num(p * steep * 1e-7)} N.`],
            wrong: [["At A, where the field is strongest", "The field is even there, so the two ends are pulled equally hard in opposite directions. Nothing is left over.", "strong-is-enough"], ["At C, where the field is strong and also grows", `There is a pull there, but only ${num(p * mid * 1e-7)} N. The strength of the field itself doesn't appear in F = p dE/dx.`, "strong-is-enough"], ["Nowhere, because the rod is neutral", "It's neutral, but its two ends are at different places, and at B and C the field isn't the same there.", "neutral-means-nothing"]],
            solution: ["The force on a dipole is F = p dE/dx, the dipole moment times the slope of the field.", "At A the slope is zero, so the force is zero.", `At B the field grows by ${steep},000 V/m in 0.01 m, so the slope is ${num(steep * 1e5)} V/m per meter. F = ${p} × 10⁻¹² × ${num(steep * 1e5)} = ${num(p * steep * 1e-7)} N.`, `At C the slope is ${num(mid * 1e5)}, so F is only ${num(p * mid * 1e-7)} N.`],
            sense: "It's like a hill. You roll because it's steep, not because it's high.",
            because: `Say the rod is 1 cm long. Then it has ${p / 10} nC at each end, and at B the field at one end is ${steep},000 V/m stronger than at the other. The difference between the two forces is ${p / 10} × 10⁻⁹ × ${steep},000 = ${num(p * steep * 1e-7)} N.`,
          };
        },
        (r) => {
          const ball = r.pick(["A small charged ball", "The charged tip of a pen", "The charged knob of a machine"]), n = r.pick([2, 3]);
          return {
            question: `${ball} pulls on a neutral crumb of paper. The field makes the crumb a dipole, and the stronger the field, the stronger the dipole. Now you move the crumb ${n === 2 ? "twice" : "three times"} as far away. How much weaker does the pull get?`,
            right: [`${n ** 5} times`, `The dipole gets ${n}² times weaker, and the slope of the field ${n}³ times. Together that's ${n}⁵ = ${n ** 5}.`],
            wrong: [[`${n ** 2} times, by the inverse square law`, "That's the rule for the force on a charge. The crumb is neutral, and the force on it is p times the slope of the field.", "fades-like-one"], [`${n ** 3} times, because the slope of the field goes as 1/r³`, "That would work for a dipole that stays the same. But this one is made by the field, so it gets weaker too.", "other-changes-too"]],
            solution: ["The field of a small ball goes as 1/r², and its slope as 1/r³.", "The field makes the crumb's dipole, so that goes as 1/r² too.", `F = p dE/dx goes as 1/r² × 1/r³ = 1/r⁵, and ${n}⁵ = ${n ** 5}.`],
            sense: "That fits what you see. The paper does nothing for a long time, and then it suddenly jumps the last centimeter.",
            because: "The energy of a dipole that the field has made goes as the square of the field, so as 1/r⁴. The force is the slope of the energy, which has one more r on the bottom: 1/r⁵.",
          };
        },
        (r) => {
          const [ball, small] = r.pick([["A light metal ball", "a little plus charge"], ["A ball of foil on a thread", "a little plus charge"], ["A metal-coated ping-pong ball", "a trace of plus charge"]] as const);
          return {
            question: `${ball} carries ${small}. From far away, a strong plus charge pushes it away, as you'd expect. Now you bring the strong charge very close. What can happen?`,
            right: ["The push turns into a pull", "Up close, the electrons in the ball shift toward the strong charge. The near side becomes minus, and close enough its pull beats the push on the small charge."],
            wrong: [["The push only gets stronger, because like charges always push each other away", "Two single charges do. But a ball is full of charges that can shift, and up close that matters more than its small total.", "part-left-out"], ["The push drops to zero and stays there, because the ball then feels nothing", "It does go through zero at one distance. But closer in, the shifted charge keeps winning.", "part-left-out"]],
            solution: ["Two things are going on. The small total charge is pushed, and the shifted charge is pulled.", "The push on the total goes as 1/r². The pull on the shifted charge grows much faster as you get close.", "Far away the push wins, and up close the pull wins. In between there's one distance where they're equal."],
            sense: "So a push proves that two things have the same sign, but a pull doesn't prove that they have opposite signs.",
            because: "In terms of images, there's one of opposite sign near the front, and the rest is at the center. As you come close, the distance to the front image shrinks to nothing, so its pull grows without limit.",
          };
        },
        (r) => {
          const hz = r.pick([50, 60, 1000]);
          return {
            question: `The charge on a metal rod flips its sign ${hz === 1000 ? "2,000" : hz * 2} times a second. A bit of dry paper hangs beside it on a thread. What does the paper do?`,
            right: ["It keeps being pulled toward the rod", "Each time the rod flips its sign, the electrons in the paper shift the other way. With either sign the result is a pull."],
            wrong: [["It's pulled and pushed in turn, so on average nothing happens", "A push would only come if the paper kept its old shift when the rod flips. But the shift follows the field right away.", "other-changes-too"], ["Nothing, because the paper is neutral", "It's neutral, but the field near the rod is uneven, and that's enough to pull on the shifted charge.", "neutral-means-nothing"]],
            solution: ["When the rod is plus, the electrons in the paper come forward. The near side is minus, so it's a pull.", "When the rod is minus, they're pushed back. The near side is plus, so it's a pull again.", "In between, when the rod has no charge for a moment, there's no force. So the pull throbs, but it never becomes a push."],
            sense: "Biologists sort cells with fields that flip their sign a million times a second, and it works for the same reason.",
            because: "The force goes as the field times its slope. Flip the sign of both, and the product is the same.",
          };
        },
        (r) => {
          const sign = r.pick(["plus", "minus"]);
          return {
            question: `A neutral ball of foil hangs between two large plates at high voltage and doesn't move. Now you replace one plate with a needle that has ${sign} charge. What does the ball do?`,
            right: ["It moves toward the needle", "Around a needle the field gets stronger as you come closer, so the near end of the ball's dipole is pulled harder."],
            wrong: [["It still doesn't move, because the ball is still neutral", "It was neutral before, too. What has changed is the field, which isn't even anymore.", "neutral-means-nothing"], [`It moves away from the needle, because the needle is ${sign}`, "The sign doesn't matter. The charge in the ball shifts so that the side near the needle gets the opposite sign.", "other-changes-too"]],
            solution: ["Between two large plates the field is even. The ball becomes a dipole, but both ends are pulled equally hard.", "A needle's field crowds together at its tip, so now the near end of the ball is in a stronger field.", "The near end has the opposite sign to the needle, and it wins, so the ball moves toward the needle."],
            sense: "That's why dust collects on thin wires and sharp edges at high voltage, even though the dust is neutral.",
            because: "A dipole made by the field has a lower energy where the field is stronger, and here the field is strongest at the tip.",
          };
        },
      ],
    }),
  },
  {
    id: "average-rule", name: "The averaging rule in empty space", concept: true,
    spot: "The question is about the voltage where there's no charge: whether it can have a peak, what it is in the middle, or whether there could be a second answer.",
    teach: [
      "Think of a thick stone wall that's warm on one side and cold on the other. Once everything has settled, no spot inside the stone can be warmer than all the stone around it, because heat would flow away from it on every side and it would cool down. Each spot ends up at the average of what's around it.",
      "The voltage in empty space follows the same rule. Draw a small ball around a point. With no charge in it, as much field goes out through its surface as comes in. So the average voltage over the surface doesn't change when the ball shrinks, and in the end it's the voltage at the center.",
      "Three things follow. There's no peak and no pit in empty space, because an average can't be higher or lower than everything that goes into it. A closed metal box with nothing in it has the same voltage all the way through. And there's only one answer. If two fields fit the same metal and the same charges, their difference is zero on all the metal and has no peaks or pits, so it's zero everywhere.",
      "That last one is what makes tricks legal. However you found a field that fits, by guessing or with an image, it's the right one.",
    ],
    see: {
      demo: { plot: "notrap" },
      guess: "Two equal plus charges sit on either side of the center. Leave the strength of the others at 0. At a distance of 0.2 the curve toward the pair has gone up by 0.08. How much does the voltage have to drop straight across, if the center is the average of what's around it?",
      saw: "Straight across it drops by 0.04, only half as much. But there are two directions across, one sideways and one toward you. Together they make up for the rise toward the pair, and that's the averaging rule.",
    },
    plan: [
      "First ask whether there's really no charge at that spot. The rule only holds if there isn't.",
      "The voltage at the center of an empty ball is the average over its surface.",
      "So the highest and the lowest voltages are on metal or on charges, never in empty space.",
      "Two answers for the same metal? Take their difference, and ask where it could have a peak.",
    ],
    say: {
      ask: "You guessed a field with an image charge. How can you be so sure that nature doesn't use a different one?",
      points: ["The guess fits the voltage on all the metal", "It fits the charges that are really there", "The difference from any other answer would be zero on the metal", "With no charge in it, the difference has no peak and no pit, so it's zero everywhere"],
      model: "My guess has the right voltage on all the metal and the right charges in the space between. Suppose nature had a different answer. Then I subtract one from the other. The difference is zero on all the metal, and there's no charge left in it, so it can't have a peak or a pit anywhere. If something is zero at the edges and has no hills or holes, it's zero everywhere. So the two answers are the same.",
    },
    step: "The hard problem",
    before: { lesson: "gauss-law", what: "why as much field goes out of an empty ball as comes in, and why charges at rest can't trap another charge" },
    make: fromCases({
      1: [
        (r) => {
          const mean = r.pick([40, 50, 60, 70, 80]), low = mean - r.pick([30, 40]), high = mean + r.pick([15, 20, 25]), size = r.pick(["1 mm", "2 mm", "1 cm"]);
          return {
            question: `Somewhere in empty space you measure the voltage all over the surface of a small ball with a radius of ${size}. The lowest value is ${low} V, the highest is ${high} V, and the average is ${mean} V. What is the voltage at the center of the ball?`,
            right: [`${mean} V`, "There's no charge in the ball, so the voltage at the center is the average over the surface."],
            wrong: [[`${(low + high) / 2} V`, "That's halfway between the lowest and the highest. But the average counts every part of the surface, not just the two extremes.", "part-left-out", [`(${low} + ${high}) / 2 = ${(low + high) / 2}`]], [`More than ${high} V, because it builds up in the middle`, "Without charge, nothing builds up. A peak at the center would need plus charge there.", "empty-has-no-rule"], ["You can't know that without measuring it", "You can. In empty space the voltage has to follow a rule: at the center it's the average.", "empty-has-no-rule"]],
            solution: ["The ball is empty, so as much field goes out through its surface as comes in.", "That means the average over the surface doesn't change when the ball shrinks.", `Shrink it to nothing, and the average is the voltage at the center itself, ${mean} V.`],
            sense: "It doesn't matter which charges make the voltage, or how far away they are.",
            because: "Check it with one charge far away. Its voltage is higher on the near side of the ball and lower on the far side, and if you average k q / r over the whole surface, you get exactly the value at the center.",
          };
        },
        (r) => {
          const V = r.pick([12, 100, 230, 500, 1000, 5000]), box = r.pick(["metal box", "metal can", "metal pot with its lid on", "hollow metal ball"]);
          return {
            question: `A closed ${box} is kept at ${num(V)} volts. There's no charge inside, only air. What is the voltage in the middle?`,
            right: [`${num(V)} volts, just like the walls`, "The walls all have this value, and in between there are no peaks and no pits."],
            wrong: [["0 volts, because there's no charge and no field", "It's true that there's no field. But that means the voltage doesn't change on the way in, not that it's zero.", "field-or-voltage"], [`More than ${num(V)} volts, because it comes from all sides`, "The voltages of the walls don't add up in the middle. The middle is an average, and the average of equal values is that same value.", "empty-has-no-rule"]],
            solution: [`All the walls are at ${num(V)} V.`, "There's no charge inside, so the voltage can't have a peak or a pit there.", `It can't go above ${num(V)} V, and it can't go below it either. So it's ${num(V)} V everywhere.`],
            sense: "A mouse in there could play with a voltmeter and wouldn't find a difference anywhere.",
            because: "It takes no work to carry a small charge from the wall to the middle, because there's no field inside. So both places have the same voltage.",
          };
        },
        (r) => {
          const up = r.chance(0.5), who = r.pick(PEOPLE);
          return {
            question: `${who} measures the voltage in a region and finds a spot where it's ${up ? "higher" : "lower"} than at all the points around it, on every side. What must be at that spot?`,
            right: [up ? "Plus charge" : "Minus charge", `In empty space there's no ${up ? "peak" : "pit"}. A ${up ? "peak needs plus" : "pit needs minus"} charge.`],
            wrong: [[up ? "Minus charge" : "Plus charge", `Around ${up ? "minus" : "plus"} charge the voltage is ${up ? "lower than" : "higher than"} farther out, because it's k q / r with that sign. So it makes a ${up ? "pit" : "peak"}.`, "sign-lost"], [`Nothing has to be there, a ${up ? "peak" : "pit"} can come from the metal around it`, "Whatever is around it, an empty spot has the average of the voltages around it.", "empty-has-no-rule"]],
            solution: ["In empty space the voltage at a spot is the average of the voltage around it.", `Here it's ${up ? "higher" : "lower"} than all of it, so the spot isn't empty.`, `Downhill leads ${up ? "away from it on every side, so the field comes out of it" : "into it from every side, so the field ends there"}. That's what ${up ? "plus" : "minus"} charge does.`],
            sense: up ? "Think of the voltage around a small plus ball: the closer you get, the higher it is." : "Think of the voltage around a small minus ball: the closer you get, the lower it is.",
            because: `Draw a little ball around the spot. The field points ${up ? "outward" : "inward"} all over its surface, so by Gauss's law there's ${up ? "plus" : "minus"} charge in it.`,
          };
        },
        (r) => {
          const [a, b, c] = r.pick([[20, 50, 90], [0, 40, 100], [10, 30, 60], [5, 25, 80]] as const);
          return {
            question: `Three pieces of metal in a vacuum chamber are at ${a}, ${b} and ${c} volts. The walls of the chamber are at ${a} volts. There's no charge in the space between. What is the highest voltage anywhere in that space?`,
            right: [`${c} volts, right at the metal that has it`, "There's no peak in empty space, so the highest value is at the edge."],
            wrong: [[`${a + b + c} volts, where all three work together`, "They don't add up like that anywhere. Each spot is an average of what's around it, and an average is never above the highest value.", "empty-has-no-rule", [`${a} + ${b} + ${c} = ${a + b + c}`]], ["That depends on the shapes, it could be anything", "The shapes decide where the in-between values are. But it can never go above the highest metal.", "empty-has-no-rule"]],
            solution: ["Suppose some empty spot had the highest voltage of all.", "It would be higher than everything around it. But in empty space it has to be the average of that.", `So the highest value is on the edge of the space, on the metal at ${c} V.`],
            sense: "The same goes for the lowest value.",
            because: "Follow the field backward, always uphill. The path can't end in empty space, because there's no peak there. It ends on metal, and no metal is above the highest value.",
          };
        },
      ],
      2: [
        (r) => {
          const plus = r.chance(0.5), sign = plus ? "plus" : "minus";
          return {
            question: `Two equal ${sign} charges are 10 cm apart. Halfway between them the voltage is ${plus ? "lower" : "higher"} than anywhere else on the line between them. Now step sideways, away from both. What does the voltage do?`,
            right: [plus ? "It falls" : "It rises", `You get farther from both ${sign} charges, so the voltage ${plus ? "falls" : "rises"}. The spot in the middle is a saddle.`],
            wrong: [[plus ? "It rises, because the middle is the lowest point" : "It falls, because the middle is the highest point", `That's true along the line. Across it, it's the other way around. There can't be a real ${plus ? "pit" : "peak"} where there's no charge.`, "empty-has-no-rule"], ["It stays the same, because the field in the middle is zero", "The field is zero only at that one point. One step to the side, it isn't.", "field-or-voltage"]],
            solution: [`Along the line, the middle is the ${plus ? "lowest" : "highest"} point.`, "There's no charge in the middle, so the voltage there is the average of what's around it.", `Some of the points around it are ${plus ? "higher" : "lower"}. So others must be ${plus ? "lower" : "higher"}, and those are off to the sides.`],
            sense: `Check it with the distances. A step sideways takes you farther from both charges, and ${sign} charge makes the voltage ${plus ? "high" : "low"} close by.`,
            because: "At 5 cm from each charge the voltage is 2 k q / 5. After a step of 5 cm sideways you're 7.1 cm from both, and it's 2 k q / 7.1, which is closer to zero.",
          };
        },
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), way = r.pick(["a formula out of an old book", "a lucky guess", "a long calculation on paper"]);
          return {
            question: `${a} finds the field around some charged metal with ${way}. ${b} finds it with a computer. Both answers have the right voltage on all the metal and no charge in the empty space. What can you say?`,
            right: ["They've both found the same field", "Only one field fits the given voltages on the edges, so the two have to agree everywhere."],
            wrong: [["The computer is right, and the other answer only fits by chance", "It doesn't matter how you found an answer. If it passes all the tests, it's the answer.", "empty-has-no-rule"], ["There can be several fields for the same metal, so both may be right in their own way", "Subtract one from the other. The difference is zero on all the metal. Where could it have a hill or a hole?", "empty-has-no-rule"]],
            solution: ["Take the difference between the two answers.", "It's zero on all the metal, because both have the same voltage there. And it has no charge in the space between.", "So it can't have a peak or a pit there. It's zero everywhere, and the two answers are the same."],
            sense: "That's why it's worth learning a bag of tricks. If a trick gives you a field that fits, you're done.",
            because: "If two fields could fit the same metal and the same voltages, nature would have nothing to choose between them by. But the experiment gives the same field every time.",
          };
        },
        (r) => {
          const V = r.pick([0, 20, 50, 100]), thing = r.pick(["a very thin sheet of metal foil", "a thin shell of metal", "a sheet of copper as thin as a hair"]);
          return {
            question: `You know a field and its surfaces of equal voltage. Now you lay ${thing} exactly along the surface where the voltage is ${V} V, and you keep the metal at ${V} V. What happens to the field on both sides?`,
            right: ["Nothing, it stays the way it was", "Metal is at one voltage all over, and that surface already was."],
            wrong: [["It's cut off, because metal keeps fields out", "The metal does cut the space in two. But on each side, the charges and the voltage at the edge are the same as before, so the field is too.", "part-left-out"], ["It gets stronger near the metal, because charge gathers on it", "Charge does gather, but on both faces, minus on one and just as much plus on the other. Outside the thin metal, the fields of these two layers cancel, so nothing changes there.", "part-left-out"]],
            solution: ["Metal has the same voltage at every point.", `That surface was already at ${V} V everywhere, so the old field still fits.`, "Only one field fits, so the old one is the new one."],
            sense: "That's where images come from. Take the flat plane between a charge and its opposite twin, and put metal there.",
            because: "The field crosses a surface like that at a right angle, which is just what it has to do at a metal. So no charge in the foil gets pushed along it.",
          };
        },
        (r) => {
          const a = r.pick([2, 3, 4, 5]), b = r.pick([1, 2, 6]), sum = a + b;
          return {
            question: `At a spot in empty space the voltage curves upward along x, like the bottom of a bowl, with a curvature of ${a}. Along y it also curves upward, with a curvature of ${b}. How does it curve along z?`,
            right: [`Downward, with a curvature of ${sum}`, "In empty space the three curvatures add up to zero."],
            wrong: [["Upward as well, because the spot is a pit", "Then the voltage would be lower there than everywhere around it. In empty space it has to be the average.", "empty-has-no-rule"], ["Not at all, because the other two decide", "The three always go together: ∇²φ = 0 means they add up to zero.", "part-left-out"], ...(a === b ? [] : [[`Downward, with a curvature of ${Math.abs(a - b)}`, "Both of the others curve upward, so the third has to make up for their sum, not their difference.", "sign-lost"] as [string, string, string]])],
            solution: ["In empty space ∇²φ = 0, so the curvatures along x, y and z add up to zero.", `${a} + ${b} + curvature along z = 0.`, `So the curvature along z is −${sum}, which is downward, like the top of a hill.`],
            sense: "It's a saddle, as always in empty space: a dip in some directions and a hump in another.",
            because: "Compare the spot with its six neighbors, two in each direction. Their average has to be the value at the spot. If four of them are higher, the other two have to be lower, by just as much in total.",
          };
        },
      ],
      3: [
        (r) => {
          const n = r.pick([2, 3, 10]), pieces = r.pick(["Four", "Five", "Seven"]);
          return {
            question: `${pieces} pieces of metal with odd shapes sit in empty space, each at its own voltage. Now you make every one of these voltages ${n} times as large. What happens to the field?`,
            right: [`It gets ${n} times as strong everywhere and keeps its shape`, `The old field times ${n} fits the new voltages, and only one field fits.`],
            wrong: [["You can't tell without a new calculation, because the charges move", `Try ${n} times the old field. It fits on all the metal and has no charge in between. So it's the answer, whatever the charges have to do for it.`, "empty-has-no-rule"], [`It gets ${n} times as strong near the metal, and hardly changes far away`, "Far away it follows the same rule as close by. All the voltages are multiplied, so all their slopes are too.", "part-left-out"]],
            solution: [`Take the old field and multiply it by ${n} everywhere.`, `On each piece of metal that gives ${n} times the old voltage, which is just what we need. And there's still no charge in the empty space.`, "So this field fits, and only one does."],
            sense: "That's also why Q = C V works. For given pieces of metal, the charge goes in step with the voltage.",
            because: `The charge on the metal is ε₀ times the field at its surface. With ${n} times the charge at every spot, the voltage k q / r from each bit is ${n} times as large, and so is the total.`,
          };
        },
        (r) => {
          const q = r.pick([1, 2, 5]), place = r.pick(["close to the wall", "right where the wall meets the bottom", "exactly in the middle"]);
          return {
            question: `A ball that carries ${micro(q)} is brought near a closed metal can and then moved around it. Inside the can there's only air, and a tiny probe sits ${place}. What does the probe tell you about the field in there?`,
            right: ["It's zero the whole time", "The can is at one voltage all around, and with nothing inside, the only field that fits is no field."],
            wrong: [["It's weak but not zero, because some of the field gets through", "What could it look like? It would need places of higher and lower voltage inside, but without charge there are no peaks and no pits.", "empty-has-no-rule"], ["It's zero only while the ball isn't moving", "At the speed of a hand, the electrons in the metal always get where they need to be in time. The can is at one voltage at every moment.", "empty-has-no-rule"], [place === "exactly in the middle" ? "It's zero here, but not near the walls" : "It's zero in the middle, but not here", "The voltage is the same all the way through the can, so it has no slope anywhere.", "part-left-out"]],
            solution: ["The electrons in the can move until the whole can is at one voltage.", "There's no charge in the air inside, so the voltage there can't have a peak or a pit. It's the same everywhere as on the wall.", "If the voltage is the same everywhere, it has no slope, so there's no field."],
            sense: "That's why sensitive instruments are put in metal boxes.",
            because: "One answer is easy to see: the same voltage everywhere, and no field. It fits the wall and the empty inside, and there's only one answer.",
          };
        },
        (r) => {
          const V = r.pick([5, 12, 40]), inside = r.chance(0.5);
          return {
            question: `On the surface of an imaginary ball in space the voltage is ${V} V on average. At the center of the ball it's higher, ${V * 2} V. What does that tell you?`,
            right: ["There's plus charge somewhere in the ball", "With no charge in it, the center would be at the average. Only plus charge inside can lift it above that."],
            wrong: [["The ball is too large, because the rule only holds for tiny balls", "It holds for a ball of any size, as long as it's empty.", "empty-has-no-rule"], [inside ? "There's minus charge in the ball" : "There's a strong plus charge outside, close to the ball", inside ? "Minus charge would pull the center down below the average." : "Charges outside change the average and the center by the same amount. Only what's inside can make a difference.", inside ? "sign-lost" : "part-left-out"]],
            solution: ["For an empty ball, the voltage at the center is the average over its surface.", `Here ${V * 2} V is more than ${V} V, so the ball isn't empty.`, "The voltage rises toward plus charge, so there's plus charge in it."],
            sense: "A computer that knows the voltages on a grid can find hidden charges in exactly this way.",
            because: "By Gauss's law, plus charge in the ball sends field out through its surface. So the average falls as the ball grows, and it's lower at the surface than at the center.",
          };
        },
        (r) => {
          const metal = r.pick(["a wide metal plate", "a metal ball that is wired to the ground", "a wide metal floor"]);
          return {
            question: `A charge sits in front of ${metal}. To find the field, somebody puts an imaginary charge behind the surface of the metal, where there's really nothing. Why is that allowed?`,
            right: ["The metal has one voltage, and our side keeps its charge", "Only one field fits the real charges on our side and the voltage at the edge. It doesn't matter how you found it."],
            wrong: [["Because the metal really has a small charge at that spot", "There's nothing there. The real charge is spread out over the front of the metal, and it only looks as if there were one behind.", "empty-has-no-rule"], ["It isn't really allowed, but far away it's close enough", "It's exact, right up to the metal. No other field fits.", "empty-has-no-rule"], ["Because the field behind the metal is the same as in front", "Behind the surface the made-up picture is wrong. We only use it on the side where the real charge is.", "part-left-out"]],
            solution: ["We only ask for the field on our side. There we know the charge, and the metal at the edge has one voltage.", "The charge and its image give a field with just that charge on our side, and with one voltage all over the surface.", "There's only one field like that, so it's the true one on our side."],
            sense: "On the other side of the surface the image tells you nothing. Inside the metal there's no field at all.",
            because: "Take the difference between the true field and the one with the image, on our side. It has no charge and is zero at the edge, so it has no peaks or pits. That means it's zero.",
          };
        },
      ],
    }),
  },
  {
    id: "image-charge", name: "A charge and its mirror image",
    spot: "A charge is in front of metal, a wide plate or a ball, and you want the pull on it, the field at the metal, or the work it takes to move the charge away.",
    teach: [
      "The charge in the metal is a crowd. Every bit of it pulls on our charge from a different spot, and adding all that up is hard. But the crowd has arranged itself so that from outside it looks like one single charge behind the surface. So you can forget the crowd and work with that one.",
      "Behind a wide plate, it has the same size and the opposite sign, and it's as far behind the plate as the real one is in front. With 5 cm to the plate, the two are 10 cm apart. In k q² / r², r is the 10, not the 5. If you forget that, your force comes out four times too large.",
      "In a round ball the image is smaller and sits between the center and the surface. If the radius is a and the charge is a distance b from the center, the image is at a²/b and has the charge −q a/b. Take a = 6 and b = 12: the image is at 3 and has half the charge. If the ball is neutral and not wired to the ground, it can't gain any charge. Then a second image, +q a/b, sits at the center.",
      "The image follows you. If you pull the charge away, the image moves away as well, and the force drops quickly. That matters when you work out the energy.",
    ],
    see: {
      demo: { plot: "platecharge" },
      guess: "The charge hangs 5 cm above the plate. The field straight below it is 7.2 thousand V/m. Now you raise the charge to 10 cm. Will the field below it be half as strong? And what about the pull?",
      saw: "Both drop to a quarter: the field to 1.8 thousand V/m, and the pull from 0.90 to about 0.23 millionths of a newton. The curve gets lower and wider. The charge in the plate spreads out, but the total stays the same.",
    },
    plan: [
      "Draw the metal, the charge and its image. Behind a plate, the image is at the same distance with the opposite sign. In a ball, it's at a²/b, with −q a/b.",
      "Is it a ball that's neutral and not grounded? Then put a second image, +q a/b, at its center.",
      "Measure from the real charge to each image. Work out each force with Coulomb's law, and add them with their signs.",
      "For the work, remember that the image moves too, so add up the force along the way.",
    ],
    say: {
      ask: "You hold a charge 10 cm in front of a big metal plate. Why do you put 20 cm into Coulomb's law, and not the 10 cm to the plate?",
      points: ["The charge in the plate is spread out over its surface", "From outside it acts like one charge of opposite sign behind the plate", "This image is as far behind as the real charge is in front", "Coulomb's law needs the distance between two charges, here 20 cm"],
      model: "The plate doesn't pull from one spot. Its charge is spread out over the surface, much of it far to the side. All together, it acts like a single charge of opposite sign that sits 10 cm behind the plate. Coulomb's law needs the distance between two charges. From mine to the image it's 10 cm to the plate and another 10 cm behind it, so 20 cm.",
    },
    step: "A mirror for charges",
    before: { lesson: "electrostatics", what: "Coulomb's law, and how the voltages of several charges add up" },
    make: (r, level): Made | null => {
      /** The pull of the charge that is spread over a plate, ring by ring. k = 1, q = 1. */
      const pullOfPlate = (h: number) => area((t) => { const x = h * Math.tan(t), s = Math.hypot(h, x); return (h / (2 * Math.PI * s ** 3)) * 2 * Math.PI * x * (h / s ** 3) * (h / Math.cos(t) ** 2); }, 0, Math.PI / 2, 300);
      /** Where a grounded ball has its image and how large it is, from the two points of the skin nearest to the charge and farthest from it: there the voltages must cancel. */
      const imageIn = (a: number, b: number) => { const s = solve((x) => (a - x) / (a + x) - (b - a) / (b + a), 0, a); return { place: s, share: (a - s) / (b - a) }; };
      // A bead or a ball can only hold so much before the air around it gives way: about 8 nC with a radius of 5 mm, 33 nC with 1 cm.
      const [holder, amounts, heights] = r.pick([
        ["A charged bead on a silk thread", [1, 2, 3, 4, 5, 6], [2, 3, 4, 5, 6, 8, 10]],
        ["A small metal ball on a plastic rod", [5, 6, 8, 10, 12, 15, 20], [4, 5, 6, 8, 10, 12]],
        ["A ping-pong ball coated with metal paint", [10, 15, 20, 25, 30, 40], [8, 10, 12, 15, 20]],
      ] as const), nC = r.pick(amounts), h = r.pick(heights);
      if (level === 1) {
        if (r.chance(0.5)) {
          const F = (K * (nC * 1e-9) ** 2) / (2 * h * 0.01) ** 2, uN = F * 1e6;
          return {
            question: `${holder} carries ${bil(nC)}. Its center is ${h} cm in front of a large metal plate. How strongly is it pulled toward the plate, in millionths of a newton? Use k = 9 × 10⁹.`,
            right: { value: uN, why: `The image is ${h} cm behind the plate, so it's ${2 * h} cm away: 9 × 10⁹ × (${num(nC * 1e-9)})² / ${below(2 * h * 0.01)}² = ${num(F)} N.` },
            wrong: [
              { value: 4 * uN, why: `You used the ${h} cm to the plate. The image is as far behind the plate as the charge is in front, so the two are ${2 * h} cm apart.`, mistake: "distance-to-metal", work: [`9 × 10⁹ × (${num(nC * 1e-9)})² / ${below(h * 0.01)}² = ${num(4 * F)} N`] },
              { value: 2 * uN, why: "You doubled the distance but didn't square the 2. The force goes as 1/r².", mistake: "grows-evenly", work: [`${num(4 * F, 4)} / 2 = ${num(2 * F)} N`] },
              { value: F, why: "That's in newtons. The question asks for millionths of a newton.", mistake: "powers-of-ten", work: [`F = ${num(F)} N`] },
            ],
            typed: { unit: "µN", hint: "Put the image as far behind the plate as the charge is in front. How far apart are the two?" },
            solution: [`The plate acts like a single charge of −${num(nC)} nC, ${h} cm behind its surface.`, `The charge and its image are 2 × ${h} = ${2 * h} cm apart, or ${num(2 * h * 0.01)} m.`, `F = 9 × 10⁹ × (${num(nC * 1e-9)})² / ${below(2 * h * 0.01)}² = ${num(F)} N, or ${num(uN)} millionths.`],
            sense: `That's the weight of about ${num(uN / 9.8, 2)} mg, and a grain of sugar has about half a milligram. With either sign of charge, it's a pull.`,
            proof: () => K * (nC * 1e-9) ** 2 * pullOfPlate(h * 0.01) * 1e6,
          };
        }
        const [a, b] = r.pick([[6, 9], [6, 12], [6, 15], [6, 18], [4, 10], [4, 8], [4, 16], [5, 10], [5, 20], [5, 8], [8, 10], [8, 16], [8, 20], [10, 16], [10, 20], [10, 25], [12, 16], [12, 18], [12, 20], [3, 5], [3, 6], [3, 10], [2, 5], [2, 8]] as const), charge = r.chance(0.45), q = r.pick([5, 8, 10, 12, 15, 20, 24, 30, 40]), place = (a * a) / b, img = (q * a) / b;
        if (charge) return {
          question: `A metal ball with a radius of ${a} cm is wired to the ground. A charge of ${q} nC sits ${b} cm from its center. What is the image charge in the ball, in nC, with its sign?`,
          right: { value: -img, why: `The image is −q a/b = −${q} × ${a} / ${b} = ${num(-img)} nC.` },
          wrong: [
            { value: -q, why: "That's the image in a flat plate. In a round ball the image isn't only in a different place, it's also smaller, by the factor a/b.", mistake: "other-changes-too", work: [`As in a flat mirror: −${q}`] },
            { value: img, why: "The size is right. But a charge attracts the opposite charge into the metal, so the sign flips.", mistake: "sign-lost", work: [`${q} × ${a} / ${b} = ${num(img)}`] },
            { value: (-q * b) / a, why: "The fraction is upside down. The image is smaller than the charge itself.", mistake: "upside-down", work: [`−${q} × ${b} / ${a} = ${num((-q * b) / a)}`] },
          ],
          typed: { unit: "nC", hint: "−q a/b, where a is the radius and b is the distance from the center to the charge." },
          solution: ["The ball is grounded, so its voltage is zero. The image has to cancel the charge's voltage all over the surface.", "Every point of the surface is closer to the image than to the charge, by the factor a/b. So the image has to be smaller by the same factor.", `−q a/b = −${q} × ${a} / ${b} = ${num(-img)} nC.`],
          sense: `The image stands for real charge that came up from the ground through the wire. If the ${q} nC were farther away, less would come.`,
          proof: () => -q * imageIn(a, b).share,
        };
        return {
          question: `A charge is ${b} cm from the center of a grounded metal ball with a radius of ${a} cm. How far from the center of the ball is its image?`,
          right: { value: place, why: `a²/b = ${a}² / ${b} = ${a * a} / ${b} = ${num(place)} cm.` },
          wrong: [
            { value: a - (b - a), why: "You put the image as far behind the surface as the charge is in front. That works for a flat mirror, not for a round one.", mistake: "other-changes-too", work: [`${b} − ${a} = ${b - a} cm in front, so ${b - a} cm behind the surface`, `${a} − ${b - a} = ${2 * a - b} cm`] },
            { value: a / b, why: "That's the size of the image as a fraction of the charge. Its position is a²/b.", mistake: "stopped-early", work: [`${a} / ${b} = ${num(a / b)}`] },
            { value: (b * b) / a, why: "You swapped the two. That would be outside the ball, but the image is inside.", mistake: "upside-down", work: [`${b}² / ${a} = ${num((b * b) / a)} cm`] },
            { value: a - place, why: "That's how deep the image is below the surface. The question asks for its distance from the center.", mistake: "stopped-early", work: [`${a} − ${num(place)} = ${num(a - place)} cm`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "cm", hint: "a²/b, where a is the radius and b is the distance from the center to the charge." },
          solution: ["The image in a ball is at a²/b from the center, on the line to the charge.", `a²/b = ${a} × ${a} / ${b} = ${num(place)} cm.`],
          sense: `It has to be less than the ${a} cm of the radius, because the image is inside. The farther away the charge is, the closer the image is to the center.`,
          proof: () => imageIn(a, b).place,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const nC = r.pick([2, 3, 4, 5, 6, 8]), [a, b] = r.pick([[6, 12], [4, 8], [5, 10], [6, 10], [8, 12], [10, 20], [3, 6], [6, 15], [4, 10], [8, 16], [10, 15], [5, 15], [3, 9]] as const), img = a / b, gap = b - (a * a) / b, F = (K * (nC * 1e-9) ** 2 * img) / (gap * 0.01) ** 2, uN = F * 1e6;
          return {
            question: `A metal ball with a radius of ${a} cm is wired to the ground. You hold a small bead with ${bil(nC)} at a distance of ${b} cm from the center of the ball. How strongly is the bead pulled, in millionths of a newton? Use k = 9 × 10⁹.`,
            right: { value: uN, why: `The image has ${num(nC * img)} nC and is ${num((a * a) / b, 5)} cm from the center, so it's ${num(gap, 5)} cm from the bead. That gives ${num(F)} N.` },
            wrong: [
              { value: uN / img, why: `You gave the image the full ${nC} nC. In a ball it has only a fraction a/b of that, here ${num(img)}.`, mistake: "other-changes-too", work: [`9 × 10⁹ × (${num(nC * 1e-9)})² / ${below(gap * 0.01, 5)}² = ${num(F / img)} N`] },
              { value: (uN * gap ** 2) / (b - a) ** 2, why: `You measured from the bead to the surface of the ball, ${b - a} cm. The image is deeper in.`, mistake: "distance-to-metal", work: [`${b} − ${a} = ${b - a} cm`, `F = ${num((F * gap ** 2) / (b - a) ** 2)} N`] },
              { value: (uN * gap ** 2) / b ** 2, why: `You measured to the center of the ball, ${b} cm. The image is ${num((a * a) / b, 5)} cm from the center, on your side.`, mistake: "distance-to-metal", work: [`F = ${num((F * gap ** 2) / b ** 2)} N`] },
            ],
            typed: { unit: "µN", hint: "First the image: where is it, and how large is it? Then use Coulomb's law between the two." },
            solution: [`The image is at a²/b = ${a * a} / ${b} = ${num((a * a) / b, 5)} cm from the center, on the line to the bead.`, `Its charge is q a/b = ${nC} × ${a} / ${b} = ${num(nC * img)} nC, with the opposite sign.`, `From the bead to the image it's ${b} − ${num((a * a) / b, 5)} = ${num(gap, 5)} cm = ${num(gap * 0.01, 5)} m.`, `F = 9 × 10⁹ × ${num(nC * 1e-9)} × ${num(nC * img * 1e-9, 5)} / ${below(gap * 0.01, 5)}² = ${num(F)} N, or ${num(uN)} millionths.`],
            sense: `A flat plate at the same ${b - a} cm would pull with ${num((K * (nC * 1e-9) ** 2 * 1e6) / (2 * (b - a) * 0.01) ** 2)} millionths. The ball's image is smaller, so the ball pulls less hard.`,
            proof: () => { const i = imageIn(a, b); return (K * (nC * 1e-9) ** 2 * i.share * 1e6) / ((b - i.place) * 0.01) ** 2; },
          };
        }
        if (kind === 1) {
          const n = r.pick([2, 3, 4, 5]), up = r.pick([2, 3, 4, 5]) * n, F = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]), charge = 2 * up * 0.01 * Math.sqrt((F * 1e-6) / K), who = charge < 7e-9 ? "A bead on a silk thread" : charge < 2.5e-8 ? "A small metal ball on a plastic rod" : "A ping-pong ball coated with metal paint", closer = r.chance(0.6), [h1, h2] = closer ? [up, up / n] : [up / n, up], [F1, F2] = closer ? [F, F * n * n] : [F * n * n, F];
          return {
            question: `${who} carries some charge. Its center is ${h1} cm above a wide metal table, and the charge in the table pulls it down with ${num(F1)} µN, millionths of a newton. (Its own weight doesn't count here.) How strong is the pull when it's ${h2} cm above the table?`,
            right: { value: F2, why: `The distance to the image changes by the same factor as the height, ${n}. The pull goes as 1/r², so it changes by ${n * n}: ${num(F2)} µN.` },
            wrong: [
              { value: closer ? F1 * n : F1 / n, why: "You let the pull change in step with the distance. It goes as one over the square of the distance.", mistake: "grows-evenly", work: [`${num(F1)} ${closer ? "×" : "/"} ${n} = ${num(closer ? F1 * n : F1 / n)}`] },
              { value: closer ? F1 / (n * n) : F1 * n * n, why: closer ? "Closer to the metal the pull gets stronger, not weaker." : "Farther from the metal the pull gets weaker, not stronger.", mistake: "upside-down", work: [`${num(F1)} ${closer ? "/" : "×"} ${n * n} = ${num(closer ? F1 / (n * n) : F1 * n * n)}`] },
              { value: closer ? F1 * 4 * n * n : F1 / (4 * n * n), why: "You counted the 2 of the image as well. But the image is twice as far away as the metal both before and after, so that 2 cancels.", mistake: "upside-down", work: [`(2 × ${n})² = ${4 * n * n}`, `${num(F1)} ${closer ? "×" : "/"} ${4 * n * n} = ${num(closer ? F1 * 4 * n * n : F1 / (4 * n * n))}`] },
            ],
            typed: { unit: "µN", hint: "The image moves along with the charge. By what factor does the distance between the two change?" },
            solution: [`The image is as far below the surface as the charge is above it. At ${h1} cm the two are ${2 * h1} cm apart, and at ${h2} cm they're ${2 * h2} cm apart.`, `That's a factor of ${n}. The pull goes as 1/r², so it changes by ${n}² = ${n * n}.`, `${num(F1)} ${closer ? "×" : "/"} ${n * n} = ${num(F2)} µN.`],
            sense: closer ? "Close to the metal the pull grows quickly, which is why charged dust sticks to metal." : "The pull dies away quickly as the charge moves off.",
            proof: () => (F1 * pullOfPlate(h2)) / pullOfPlate(h1),
          };
        }
        const E = (2 * K * nC * 1e-9) / (h * 0.01) ** 2, kv = E / 1000;
        return {
          question: `${holder} carries ${bil(nC)}. Its center is ${h} cm above a wide metal floor. How strong is the field at the floor, straight below it? Use k = 9 × 10⁹, and give your answer in thousands of volts per meter.`,
          right: { value: kv, why: `The charge and its image make equally strong fields there, and both point the same way: 2 k q / h² = ${num(E)} V/m.` },
          wrong: [
            { value: kv / 2, why: "You counted only the charge itself. Its image makes just as much field there, in the same direction.", mistake: "part-left-out", work: [`9 × 10⁹ × ${num(nC * 1e-9)} / ${below(h * 0.01)}² = ${num(E / 2)} V/m`] },
            { value: kv / 8, why: `You measured from the charge to its image. But the spot on the floor is halfway between them, ${h} cm from each, and both make a field there.`, mistake: "upside-down", work: [`9 × 10⁹ × ${num(nC * 1e-9)} / ${below(2 * h * 0.01)}² = ${num(E / 8)} V/m`] },
            { value: (2 * K * nC * 1e-9) / (h * 0.01) / 1000, why: "You divided by the distance only once. That's the rule for a voltage. The field has the square on the bottom.", mistake: "field-or-voltage", work: [`2 × 9 × 10⁹ × ${num(nC * 1e-9)} / ${below(h * 0.01)} = ${num((2 * K * nC * 1e-9) / (h * 0.01))}`] },
          ],
          typed: { unit: "thousand V/m", hint: "At the floor two fields add up, one from the charge above and one from the image below. Which way does each one point?" },
          solution: [`Two charges make the field: the real one, ${h} cm above the floor, and the image, ${h} cm below it.`, "At the spot between them both fields point the same way, away from the plus one and toward the minus one.", `Each is k q / h² = 9 × 10⁹ × ${num(nC * 1e-9)} / ${below(h * 0.01)}² = ${num(E / 2)} V/m.`, `Together that's ${num(E)} V/m, or ${num(kv)} thousand.`],
          sense: `Without the metal it would be half as much, ${num(kv / 2)} thousand. Dry air sparks at 3,000 thousand, so nothing happens here yet.`,
          proof: () => { const s = 1e-6, volt = (z: number) => K * nC * 1e-9 * (1 / (h * 0.01 - z) - 1 / (h * 0.01 + z)); return volt(s) / s / 1000; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const W = (K * (nC * 1e-9) ** 2) / (4 * h * 0.01), uJ = W * 1e6;
        return {
          question: `${holder} carries ${bil(nC)}. Its center is ${h} cm in front of a large metal plate. How much work does it take to carry it very far away, in millionths of a joule? Use k = 9 × 10⁹. (At a distance z the force is k q² / (2 z)². If you add up 1/z² from h to far away, you get 1/h.)`,
          right: { value: uJ, why: `The force is k q² / (4 z²) the whole way. Added up from ${h} cm outward, that's k q² / (4 h) = ${num(W)} J.` },
          wrong: [
            { value: 2 * uJ, why: "That would be the work if the image stayed where it is. But as you move away, the image moves away too, on its side. So the force falls faster, and you need only half the work.", mistake: "other-changes-too", work: [`k q² / (2 h) = ${num(2 * W)} J`] },
            { value: 4 * uJ, why: `You used the distance to the plate in the force. The image is always twice as far away as the plate.`, mistake: "distance-to-metal", work: [`k q² / h = ${num(4 * W)} J`] },
            { value: uJ / (h * 0.01), why: "That's the force at the start, not the work. You have to add up the force along the way.", mistake: "stopped-early", work: [`k q² / (2 h)² = ${num(W / (h * 0.01))} N`] },
          ],
          typed: { unit: "µJ", hint: "The image moves away too. So at a distance z the force is k q² / (4 z²). Add it up from the start to far away." },
          solution: [
            "At a distance z from the plate, the image is 2 z away, so the pull is k q² / (2 z)² = k q² / (4 z²).",
            "The work is this force added up along the way, from h to very far. The sum of 1/z² over that stretch is 1/h.",
            `So W = k q² / (4 h) = 9 × 10⁹ × (${num(nC * 1e-9)})² / (4 × ${num(h * 0.01)}) = ${num(W)} J, or ${num(uJ)} millionths.`,
          ],
          sense: `Two real charges ${2 * h} cm apart would take twice as much work. Their field fills the space on both sides, but here there's field on only one side of the plate.`,
          proof: () => { const far = 1 / (h * 0.01); return 1e6 * K * (nC * 1e-9) ** 2 * area((u) => pullOfPlate(1 / Math.max(u, 1e-9)) / Math.max(u, 1e-9) ** 2, 0, far, 20); },
        };
      }
      if (kind === 1) {
        const nC = r.pick([2, 3, 4, 5, 6, 8]), [a, b] = r.pick([[6, 12], [4, 8], [5, 10], [8, 12], [10, 20], [6, 10], [10, 15], [3, 6], [8, 10], [12, 20], [4, 6], [6, 9]] as const), s = a / b, gap = b - (a * a) / b, unit = K * (nC * 1e-9) ** 2 * 1e6, near = (unit * s) / (gap * 0.01) ** 2, middle = (unit * s) / (b * 0.01) ** 2, F = near - middle;
        return {
          question: `A neutral metal ball with a radius of ${a} cm stands on a glass foot, so no charge can get to it. You hold a bead with ${bil(nC)} at a distance of ${b} cm from its center. How strongly is the bead pulled toward the ball, in millionths of a newton? Use k = 9 × 10⁹.`,
          right: { value: F, why: `The near image pulls with ${num(near, 4)} µN. The ball stays neutral, so there's an equal plus image at its center, which pushes with ${num(middle, 4)} µN. That leaves ${num(F, 4)}.` },
          wrong: [
            { value: near, why: "That would be right for a grounded ball. This one is neutral, so what gathers on the near side is missing elsewhere. A second image, at the center, stands for that.", mistake: "part-left-out", work: [`Only the near image: ${num(near, 4)} µN`] },
            { value: near + middle, why: "The second image has the same sign as the bead. It pushes, so subtract it.", mistake: "sign-lost", work: [`${num(near, 4)} + ${num(middle, 4)} = ${num(near + middle)} µN`] },
            { value: middle, why: "That's only the push of the image at the center. The near image pulls, and it pulls harder.", mistake: "part-left-out", work: [`${num(middle, 4)} µN`] },
          ],
          typed: { unit: "µN", hint: "There are two images: one of opposite sign at a²/b, and one of the same sign at the center, so that the ball stays neutral." },
          solution: [
            `The first image is −${num(nC * s)} nC at a²/b = ${num((a * a) / b, 5)} cm from the center. That's ${num(gap, 5)} cm from the bead.`,
            `It pulls with 9 × 10⁹ × ${num(nC * 1e-9)} × ${num(nC * s * 1e-9, 5)} / ${below(gap * 0.01, 5)}² = ${num(near / 1e6, 4)} N, or ${num(near, 4)} µN.`,
            `The ball has no charge in total. So a second image of +${num(nC * s)} nC sits at the center, ${b} cm from the bead.`,
            `It pushes with 9 × 10⁹ × ${num(nC * 1e-9)} × ${num(nC * s * 1e-9, 5)} / ${below(b * 0.01)}² = ${num(middle / 1e6, 4)} N, or ${num(middle, 4)} µN.`,
            `That leaves a pull of ${num(near, 4)} − ${num(middle, 4)} = ${num(F, 4)} µN.`,
          ],
          sense: "The near image is always closer than the center, so the pull always wins. A neutral thing gets attracted, like the paper by the comb.",
          // Another way: the total charge of the ball, found from its far field, must be zero, and its skin must be level.
          proof: () => {
            const i = imageIn(a, b), at = (deg: number, m: number) => { const x = a * cos(deg), y = a * sin(deg); return 1 / Math.hypot(x - b, y) - i.share / Math.hypot(x - i.place, y) + m / a; };
            // The middle image is whatever keeps the total at zero. The skin is level with it: compare two points.
            if (Math.abs(at(20, i.share) - at(140, i.share)) > 1e-6) return NaN;
            const pushAt = (x: number) => K * (nC * 1e-9) ** 2 * (-i.share / ((x - i.place) * 0.01) + i.share / (x * 0.01));
            return -((pushAt(b - 1e-4) - pushAt(b + 1e-4)) / 2e-6) * 1e6;
          },
        };
      }
      const one = (K * (nC * 1e-9) ** 2 * 1e6) / (2 * h * 0.01) ** 2, F = one * (Math.SQRT2 - 0.5);
      return {
        question: `Two large metal plates meet at a right angle, like two walls in a corner. ${holder} carries ${bil(nC)}, and its center is ${h} cm from each of them. You need three images: one of opposite sign behind each plate, and one of the same sign diagonally behind the corner. How strongly is it pulled toward the corner, in millionths of a newton? Use k = 9 × 10⁹.`,
        right: { value: F, why: `The two near images pull with ${num(one, 4)} µN each, at a right angle, which makes ${num(one * Math.SQRT2, 4)} toward the corner. The far one pushes back with ${num(one / 2, 4)}. That leaves ${num(F)} µN.` },
        wrong: [
          { value: one * Math.SQRT2, why: "You left out the third image. Without it neither plate would be at one voltage.", mistake: "part-left-out", work: [`√2 × ${num(one, 4)} = ${num(one * Math.SQRT2, 4)} µN`] },
          { value: one * (2 - 0.5), why: "You added the two pulls as plain numbers. But they point toward the two walls, at a right angle.", mistake: "arrows-as-numbers", work: [`${num(one, 5)} + ${num(one, 5)} − ${num(one / 2, 5)} = ${num(one * 1.5, 4)} µN`] },
          { value: one * (Math.SQRT2 + 0.5), why: "The third image has the same sign as the real charge, so it pushes the charge away from the corner.", mistake: "sign-lost", work: [`${num(one * Math.SQRT2, 4)} + ${num(one / 2, 4)} = ${num(one * (Math.SQRT2 + 0.5))} µN`] },
          { value: 4 * F, why: `You used the ${h} cm to the plates. The images are twice as far away as the plates.`, mistake: "distance-to-metal", work: [`Each pull taken as ${num(4 * one)} µN`] },
        ],
        typed: { unit: "µN", hint: "First work out the pull of one near image. The two near ones pull at a right angle. How far away is the third, and which way does it push?" },
        solution: [
          `Each near image is ${2 * h} cm away and pulls with 9 × 10⁹ × (${num(nC * 1e-9)})² / ${below(2 * h * 0.01)}² = ${num(one / 1e6)} N, or ${num(one, 4)} µN.`,
          `These two pulls are at a right angle. Together they make √2 times one of them, ${num(one * Math.SQRT2, 4)} µN, straight toward the corner.`,
          `The third image is √2 times as far away, so its force is half as large: ${num(one / 2, 4)} µN. It has the same sign as the real charge and pushes away from the corner.`,
          `${num(one * Math.SQRT2, 4)} − ${num(one / 2, 4)} = ${num(F)} µN.`,
        ],
        sense: `One plate alone would pull with ${num(one)} µN. The corner pulls a little less in all, and at a slant, straight into the corner.`,
        proof: () => {
          // Another way: the energy of the bead with its three images is a quarter of that of four real charges. The force is its slope along the diagonal.
          const energy = (d: number) => { const x = d / Math.SQRT2; return (K * (nC * 1e-9) ** 2 * (-1 / (2 * x) - 1 / (2 * x) + 1 / (2 * x * Math.SQRT2))) / 2; }, at = h * 0.01 * Math.SQRT2;
          return ((energy(at + 1e-6) - energy(at - 1e-6)) / 2e-6) * 1e6;
        },
      };
    },
  },
  {
    id: "ball-in-field", name: "A metal ball in an even field",
    spot: "A neutral ball or drop that conducts is in a field, and you want the field at its surface or near it, its dipole, or the pull on it.",
    teach: [
      "Think of the free electrons in the ball as a herd in a fenced pasture. The outside field drives them all to one side. They crowd together there, and on the other side they're missing. But a crowd on one side and a shortage on the other make a field of their own, against the one that drives them. They keep running until the two cancel, and then it's quiet inside the ball.",
      "From outside, a ball like that looks like a dipole at its center. How strong is it? Just strong enough to put the whole surface at one voltage. From the center to the end of the ball, the old field changes the voltage by E₀ a. The dipole has to undo that, so k p / a² = E₀ a. That gives p = a³ E₀ / k, which is the same as 4π ε₀ a³ E₀.",
      "Now stand at the end where the field leaves the ball. The old field gives 1 part. The dipole adds 2 k p / a³, which is 2 parts. Together that's 3, for a pea and for a melon. Around the middle the dipole gives only 1 part, against the old field, so nothing is left.",
      "As you walk away, only the dipole's part fades, as the cube. In front the field is E₀ (1 + 2 a³/r³), and beside the ball it's E₀ (1 − a³/r³), with r measured from the center of the ball.",
    ],
    see: {
      demo: { plot: "dipoleangle" },
      guess: "Read these curves as the field of the ball's own dipole, right at its surface, measured in units of the old field. The old field is 1 and points along the arrow everywhere. What do the two add up to at 0°, and what at 90°?",
      saw: "At 0° the dipole gives 2, straight away from the ball and along the old field, so together it's 3. At 90° it gives 1, but against the arrow, so together it's 0. Now set the distance to 2, which is twice the radius. At 0° the dipole gives only 0.25, so there you have 1.25.",
    },
    plan: [
      "Two things make the field outside: the old even field and the ball's dipole. Both are always there.",
      "The dipole is p = a³ E₀ / k. It grows as the cube of the radius.",
      "In front, along the field, the dipole helps: E₀ (1 + 2 a³/r³). Beside the ball it works against the field: E₀ (1 − a³/r³).",
      "Measure r from the center of the ball, not from its surface.",
    ],
    say: {
      ask: "Why is the field at the front of a metal ball three times the old field, no matter how big the ball is?",
      points: ["The old field is still there and gives one part", "The shifted charge makes the ball a dipole, and that adds two parts", "A bigger ball has a stronger dipole, by the cube of the radius", "But you're also farther from its center, and the field fades as the cube, so the size cancels"],
      model: "Two fields add up there. The old one gives one part. The shifted charge makes the ball a dipole, and right at its end that adds two more parts, just what it takes to keep the inside free of field. A ball twice as wide has a dipole eight times as strong. But at its surface I'm also twice as far from its center, and a dipole's field is eight times weaker there. So the size cancels.",
    },
    step: "A metal ball in an even field",
    before: { lesson: "gauss-law", what: "why there's no field inside a metal, and why its extra charge sits on the surface" },
    make: (r, level): Made | null => {
      const [thing, sizes] = r.pick([["A steel ball", [0.5, 1, 1.5, 2, 3]], ["A solid brass ball", [1, 2, 2.5, 4]], ["A ball of aluminum foil", [0.5, 1, 2, 3]], ["A hollow copper ball", [2, 3, 4, 5, 6]], ["A metal-coated ball", [2, 3, 4]]] as const);
      const a = r.pick(sizes), kE = r.pick([10, 15, 20, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300]);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const drop = r.chance(0.35), mm = r.pick([1, 1.5, 2]), who = drop ? `A round raindrop with a radius of ${mm} mm hangs in a thundercloud, where the field is ${kE},000 V/m. In a field that changes slowly, water acts like metal.` : `${thing} with a radius of ${a} cm is put into an even field of ${kE},000 V/m.`;
          return {
            question: `${who} How strong is the field right at the end of the ${drop ? "drop" : "ball"} where the field leaves it, in thousands of volts per meter?`,
            right: { value: 3 * kE, why: `The old field gives ${kE} thousand, and the dipole of the ${drop ? "drop" : "ball"} adds twice as much: together 3 × ${kE} = ${3 * kE} thousand V/m.` },
            wrong: [
              { value: 2 * kE, why: "That's what the dipole adds. The old field is still there too.", mistake: "part-left-out", work: [`2 × ${kE} = ${2 * kE}`] },
              { value: kE, why: "The shifted charge crowds together at the two ends, so the field is stronger there.", mistake: "part-left-out", work: ["The field stays as it was"] },
              { value: 1.5 * kE, why: "You let the dipole add only half of the old field. At the end it adds twice the old field.", mistake: "angle-left-out", work: [`${kE} + ${kE} / 2 = ${num(1.5 * kE)}`] },
            ],
            typed: { unit: "thousand V/m", hint: "Two fields add up there: the old one, and the field of a dipole, which at the ends is twice the old field." },
            solution: ["The free charge shifts until there's no field inside. From outside that looks like a dipole at the center.", "At the ends this dipole makes 2 E₀, and the old field E₀ is still there, so together it's 3 E₀.", `3 × ${kE} = ${3 * kE} thousand V/m. The radius doesn't matter.`],
            sense: 3 * kE >= 500 ? "Air sparks at about 3,000 thousand V/m. A drop or a bump on a wire brings the field a good deal closer to that." : "Air sparks at about 3,000 thousand V/m, so nothing happens here yet.",
            proof: () => { const p = solve((x) => realPair(1, 0).volts * x - 1, 0, 10); return kE * (1 + p * realPair(1, 0).total); },
          };
        }
        if (kind === 1) return {
          question: `${thing} hangs in an even field. Its radius is ${a} cm. Right at the end where the field leaves the ball you measure ${3 * kE},000 V/m. How strong is the even field far away from the ball, in thousands of volts per meter?`,
          right: { value: kE, why: `At its ends a metal ball makes the field three times as strong, whatever its size: ${3 * kE} / 3 = ${kE}.` },
          wrong: [
            { value: 3 * kE, why: "Far away you don't notice the ball anymore. The field at its end is much stronger than that.", mistake: "part-left-out", work: ["The same everywhere"] },
            { value: 1.5 * kE, why: "You divided by 2. That's only what the dipole adds. With the old field it's 3 parts.", mistake: "part-left-out", work: [`${3 * kE} / 2 = ${num(1.5 * kE)}`] },
            { value: 9 * kE, why: "You multiplied. The ball makes the field stronger at its end, so far away it has to be weaker.", mistake: "upside-down", work: [`3 × ${3 * kE} = ${9 * kE}`] },
          ],
          typed: { unit: "thousand V/m", hint: "The field at the end has two parts: the old field, and twice as much from the ball's dipole." },
          solution: ["At the end of the ball two fields add up: the old one, E₀, and the one from the shifted charge, 2 E₀.", `So 3 E₀ = ${3 * kE} thousand V/m, and E₀ = ${kE} thousand V/m.`],
          sense: "You didn't need the radius. It would only tell you how far out the ball disturbs the field.",
          proof: () => { const p = solve((x) => realPair(1, 0).volts * x - 1, 0, 10); return solve((e) => e + e * p * realPair(1, 0).total - 3 * kE, 0, 1000); },
        };
        const n = r.pick([2, 3, 4, 5]), p = r.pick([0.5, 1.5, 2, 3, 4, 5, 6, 8]), down = r.chance(0.3), start = down ? a * n : a, end = down ? a : a * n, before = down ? p * n ** 3 : p, after = down ? p : p * n ** 3;
        return {
          question: `${start > 6 ? "A hollow metal ball" : thing} with a radius of ${num(start)} cm becomes a dipole of ${num(before)} units in an even field. How strong a dipole does a metal ball with a radius of ${num(end)} cm become in the same field?`,
          right: { value: after, why: `The dipole goes as the cube of the radius. ${n}³ = ${n ** 3}, so it's ${num(after)} units.` },
          wrong: [
            { value: down ? before / n : before * n, why: "You let it change in step with the radius. But the amount of charge at the ends changes, and so does the distance between the ends.", mistake: "grows-evenly", work: [`${num(before)} ${down ? "/" : "×"} ${n} = ${num(down ? before / n : before * n)}`] },
            { value: down ? before / n ** 2 : before * n ** 2, why: "That's how the charge changes, because it goes as the area. But the distance between the two crowds changes too.", mistake: "part-left-out", work: [`${num(before)} ${down ? "/" : "×"} ${n}² = ${num(down ? before / n ** 2 : before * n ** 2)}`] },
            { value: before, why: "It's true that the field at the ends stays the same. But the dipole doesn't.", mistake: "other-changes-too", work: ["The same field, so the same dipole"] },
          ],
          typed: { unit: "units", hint: "p = 4π ε₀ a³ E₀. Which power of the radius is in it?" },
          solution: ["p = 4π ε₀ a³ E₀, so in the same field it goes as the cube of the radius.", `The radius changes by a factor of ${n}, so the dipole changes by ${n} × ${n} × ${n} = ${n ** 3}.`, `${num(before)} ${down ? "/" : "×"} ${n ** 3} = ${num(after)} units.`],
          sense: "The charge that gathers goes as the area, and the distance between the ends goes as the width. Together that makes a volume.",
          // Another way: the dipole must cancel the change of voltage from the middle to the end of the ball.
          proof: () => { const fit = (R: number) => solve((x) => realPair(R, 0).volts * x - R, 0, 100 * R ** 3); return (before * fit(end)) / fit(start); },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), E = kE * 1000;
        if (kind === 0) {
          const p = ((a * 0.01) ** 3 * E) / K;
          return {
            question: `${thing} with a radius of ${a} cm is in an even field of ${num(E)} V/m. What dipole moment does the field give it, in 10⁻¹² C·m? Use k = 9 × 10⁹ for 1/(4π ε₀).`,
            right: { value: p * 1e12, why: `p = 4π ε₀ a³ E₀ = a³ E₀ / k = ${num((a * 0.01) ** 3)} × ${num(E)} / (9 × 10⁹) = ${num(p, 4)} C·m.` },
            wrong: [
              { value: (p * 1e12) / (a * 0.01), why: "You squared the radius, but here you need its cube.", mistake: "grows-evenly", work: [`${num((a * 0.01) ** 2)} × ${num(E)} / (9 × 10⁹) = ${num(p / (a * 0.01))}`] },
              { value: 3 * p * 1e12, why: "The 3 goes with the field at the ends. The dipole is made by the old field E₀.", mistake: "upside-down", work: [`3 × ${num(p, 4)} = ${num(3 * p)}`] },
              { value: 8 * p * 1e12, why: "You used the width of the ball, not its radius.", mistake: "upside-down", work: [`${num((2 * a * 0.01) ** 3)} × ${num(E)} / (9 × 10⁹) = ${num(8 * p)}`] },
            ],
            typed: { unit: "× 10⁻¹² C·m", hint: "p = 4π ε₀ a³ E₀, and 4π ε₀ is 1/k. Use the radius in meters." },
            solution: ["The ball becomes a dipole that's just strong enough to keep the field out of its inside: p = 4π ε₀ a³ E₀.", `4π ε₀ is 1/k, so p = a³ E₀ / k. The radius is ${num(a * 0.01)} m, and its cube is ${num((a * 0.01) ** 3)} m³.`, `p = ${num((a * 0.01) ** 3)} × ${num(E)} / (9 × 10⁹) = ${num(p, 4)} C·m${p >= 1e-12 && p < 1e-11 ? "" : `, or ${num(p * 1e12, 4)} × 10⁻¹² C·m`}.`],
            sense: `It's as if ${num((p / (2 * a * 0.01)) * 1e9)} nC had moved from one end of the ball to the other.`,
            proof: () => 1e12 * solve((x) => K * realPair(a * 0.01, 0).volts * x - E * a * 0.01, 0, 1e-6),
          };
        }
        const n = r.pick([1.5, 2, 2.5, 3, 4]), front = kind === 1, d = a * n, share = (front ? 2 : -1) / n ** 3, value = kE * (1 + share);
        return {
          question: `${thing} with a radius of ${a} cm sits in an even field of ${kE},000 V/m. How strong is the field ${num(d)} cm from the center of the ball, ${front ? "straight in front of it, along the field" : "directly beside it, at a right angle to the field"}? Give your answer in thousands of volts per meter.`,
          right: { value, why: `The ball's dipole gives ${front ? "2 a³/r³" : "a³/r³"} = ${num(Math.abs(share), 4)} of the old field there, ${front ? "along" : "against"} it: ${kE} × (1 ${front ? "+" : "−"} ${num(Math.abs(share), 4)}) = ${num(value)}.` },
          wrong: [
            { value: kE * Math.abs(share), why: "That's only the ball's own field. The old even field is still there.", mistake: "part-left-out", work: [`${kE} × ${num(Math.abs(share), 4)} = ${num(kE * Math.abs(share))}`] },
            { value: kE * (1 + 1 / n ** 3), why: front ? "You used the field a dipole has at its side. In front it's twice as strong." : "The size is right. But beside a dipole its field points backward, against the old one.", mistake: front ? "angle-left-out" : "sign-lost", work: [`${kE} × (1 + ${num(1 / n ** 3, 4)}) = ${num(kE * (1 + 1 / n ** 3))}`] },
            { value: kE * (1 + (front ? 2 : -1) / n ** 2), why: "You let the dipole's field fade as the square of the distance. It fades as the cube.", mistake: "fades-like-one", work: [`${front ? "2 " : ""}a²/r² = ${num((front ? 2 : 1) / n ** 2)}`] },
            ...(front ? [{ value: 3 * kE, why: "That's the field right at the surface, but you're farther away.", mistake: "other-changes-too", work: [`3 × ${kE} = ${3 * kE}`] }] : []),
          ],
          typed: { unit: "thousand V/m", hint: `Add the old field and the field of the ball's dipole. At the surface the dipole gives ${front ? "2 E₀ in front" : "E₀ against the old field"}, and it fades as the cube of the distance.` },
          solution: [
            `The old field gives ${kE} thousand V/m. The ball adds the field of a dipole at its center.`,
            front ? "Straight in front this dipole gives 2 E₀ at the surface, along the old field." : "Beside the ball this dipole gives E₀ at the surface, against the old field.",
            `You're ${num(d)} cm from the center, which is ${num(n)} times the radius. So the dipole's part is ${num(n)}³ = ${num(n ** 3)} times smaller: ${num(Math.abs(share) * kE)} thousand V/m.`,
            `Together ${kE} ${front ? "+" : "−"} ${num(Math.abs(share) * kE)} = ${num(value)} thousand V/m.`,
          ],
          sense: n > 2 ? "A few radii away, the ball makes only a small difference." : `At the surface it would be ${front ? 3 * kE : 0}, and far away ${kE}. The answer is between the two.`,
          proof: () => { const seen = realPair(n, front ? 0 : 90); return kE * (1 + seen.along); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const mm = r.pick([2, 3, 4, 5, 6]), E = r.pick([200, 300, 400, 500, 600, 800]), up = E * r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4]), heavy = (4 / 3) * Math.PI * mm ** 3 * 30 * 9.8e-3, p = ((mm * 1e-3) ** 3 * E * 1e3) / K, F = p * up * 1e5 * 1e6;
        if (F < 1 || F > 300) return null;
        return {
          question: `A light metal-coated ball with a radius of ${mm} mm hangs near a charged comb. The field there is ${E},000 V/m, and it grows by ${up},000 V/m per centimeter toward the comb. How strongly is the neutral ball pulled, in millionths of a newton? The field makes it a dipole with p = a³ E / k. Use k = 9 × 10⁹.`,
          right: { value: F, why: `p = a³ E / k = ${num(p, 4)} C·m, the slope of the field is ${num(up * 1e5)} V/m per meter, and F = p dE/dx = ${num(F * 1e-6)} N.` },
          wrong: [
            { value: p * E * 1e3 * 1e6, why: "You multiplied the dipole by the field itself. But the field pulls on the two ends in opposite directions, and only its slope leaves something over.", mistake: "strong-is-enough", work: [`${num(p, 4)} × ${num(E * 1e3)} = ${num(p * E * 1e3)}`] },
            { value: F / 100, why: "You used the slope per centimeter. For newtons it has to be per meter, which is a hundred times as much.", mistake: "powers-of-ten", work: [`${num(p, 4)} × ${num(up * 1e3)} = ${num(F * 1e-8)}`] },
            { value: 2 * F, why: "You counted both ends as if they were both pulled forward. One is pulled and the other is pushed, and p times the slope already is the difference.", mistake: "sign-lost", work: [`2 × ${num(F, 4)} = ${num(2 * F, 4)}`] },
          ],
          typed: { unit: "µN", hint: "First find the ball's dipole, with its radius in meters. Then get the slope of the field in V/m per meter. The force is one times the other." },
          solution: [
            `The field makes the ball a dipole: p = a³ E / k = (${num(mm * 1e-3)})³ × ${num(E * 1e3)} / (9 × 10⁹) = ${num(p, 4)} C·m.`,
            `The field grows by ${num(up * 1e3)} V/m in 0.01 m, so its slope is ${num(up * 1e5)} V/m per meter.`,
            `F = p dE/dx = ${num(p, 4)} × ${num(up * 1e5)} = ${num(F * 1e-6)} N, or ${num(F)} millionths, toward the comb.`,
          ],
          sense: `A foam ball of this size weighs about ${num(heavy, 2)} millionths of a newton. So the comb ${F > 1.1 * heavy ? "can even lift it" : "can pull it to the side, but not lift it"}.`,
          // Another way: two real charges at the ends of a short stick, each in its own field.
          proof: () => { const d = 1e-5, q = p / d, at = (x: number) => E * 1e3 + up * 1e5 * x; return (q * at(d / 2) - q * at(-d / 2)) * 1e6; },
        };
      }
      if (kind === 1) {
        const percent = r.pick([0.5, 1, 2, 5, 10, 20, 25]), front = r.chance(0.6), factor = Math.cbrt((front ? 200 : 100) / percent), d = a * factor;
        return {
          question: `${thing} with a radius of ${a} cm sits in an even field. You walk away from it, ${front ? "straight along the field" : "straight to the side, at a right angle to the field"}. How far from its center is the field only ${percent} percent ${front ? "stronger" : "weaker"} than it would be without the ball?`,
          right: { value: d, why: `The ball ${front ? "adds 2 a³/r³" : "takes away a³/r³"} of the old field. That's ${num(percent / 100)} when r³ = ${num((front ? 200 : 100) / percent)} a³, so r = ${num(factor, 4)} a = ${num(d)} cm.` },
          wrong: [
            { value: a * Math.sqrt((front ? 200 : 100) / percent), why: "You took the square root, as if the ball's field faded like that of a single charge. For a dipole it's the cube root.", mistake: "fades-like-one", work: [`√${num((front ? 200 : 100) / percent)} = ${num(Math.sqrt((front ? 200 : 100) / percent))}`] },
            { value: a * Math.cbrt((front ? 100 : 200) / percent), why: front ? "You used the field at the side of a dipole. In front it's twice as strong." : "You used the field in front of a dipole. Beside it, it's half as strong.", mistake: "angle-left-out", work: [`∛${num((front ? 100 : 200) / percent)} = ${num(Math.cbrt((front ? 100 : 200) / percent))}`] },
            { value: factor, why: "That's the distance counted in radii. The question asks for centimeters.", mistake: "stopped-early", work: [`r = ${num(factor, 4)} a`] },
            { value: (a * (front ? 200 : 100)) / percent, why: "You let the ball's field fade in step with the distance. It fades as the cube.", mistake: "grows-evenly", work: [`${a} × ${num((front ? 200 : 100) / percent)} = ${num((a * (front ? 200 : 100)) / percent)} cm`] },
          ],
          typed: { unit: "cm", hint: `At a distance r the ball ${front ? "adds 2 a³/r³" : "takes away a³/r³"} of the old field. Set that equal to ${num(percent / 100)}.` },
          solution: [
            `The ball acts like a dipole. ${front ? "In front, that adds 2 a³/r³" : "To the side, that takes away a³/r³"} times the old field.`,
            `We want this to be ${percent} percent: ${front ? "2 " : ""}a³/r³ = ${num(percent / 100)}, so r³ = ${num((front ? 200 : 100) / percent)} × a³.`,
            `The cube root of ${num((front ? 200 : 100) / percent)} is ${num(factor, 4)}. So r = ${num(factor, 4)} × ${a} = ${num(d)} cm.`,
          ],
          sense: "A dipole's field fades so fast that a few radii away there's hardly anything left of it.",
          proof: () => a * solve((x) => Math.abs(realPair(x, front ? 0 : 90).along) - percent / 100, 0.5, 60),
        };
      }
      const R = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), E = kE * 1000, Q = 3 * Math.PI * (R * 0.01) ** 2 * E0 * E, nC = Q * 1e9;
      if (nC < 0.05) return null;
      return {
        question: `A neutral metal ball with a radius of ${R} cm sits in an even field of ${num(E)} V/m. At the end where the field leaves it, each square meter of its surface holds σ = 3 ε₀ E₀. Toward the middle this fades as cos θ, the way the light of a distant lamp does on a ball. How much plus charge has gathered on that half of the ball, in billionths of a coulomb? Use ε₀ = ${EPS}.`,
        right: { value: nC, why: `Because of the cos θ, each bit of the surface counts only with the area of its shadow. Together that makes the shadow of the ball, π a² = ${num(Math.PI * (R * 0.01) ** 2, 4)} m². Times 3 ε₀ E₀ = ${num(3 * E0 * E, 4)}, that's ${num(Q)} C.` },
        wrong: [
          { value: 2 * nC, why: "You gave the whole half the charge that only its end has. Toward the middle it fades to nothing.", mistake: "angle-left-out", work: [`2 π a² × 3 ε₀ E₀ = ${num(2 * Q)} C`] },
          { value: nC / 3, why: "You used the old field at the surface. At the end of the ball the field is three times as strong.", mistake: "part-left-out", work: [`π a² × ε₀ E₀ = ${num(Q / 3)} C`] },
          { value: 4 * nC, why: "That's the surface of the whole ball, all with the full σ. But only one half is plus, and the charge is dense only near its end.", mistake: "angle-left-out", work: [`4 π a² × 3 ε₀ E₀ = ${num(4 * Q)} C`] },
        ],
        typed: { unit: "nC", hint: "A distant lamp lights a ball in just this way. How much light does the ball catch? As much as would fall on its shadow, a flat circle." },
        solution: [
          `At the end σ = 3 ε₀ E₀ = 3 × ${EPS} × ${num(E)} = ${num(3 * E0 * E, 4)} C per square meter.`,
          "Elsewhere it's σ cos θ. A slanted bit of the surface times cos θ is the area of its shadow, seen along the field.",
          `All the shadows of this half together make a flat circle: π a² = π × ${num(R * 0.01)}² = ${num(Math.PI * (R * 0.01) ** 2, 4)} m².`,
          `Q = ${num(3 * E0 * E, 4)} × ${num(Math.PI * (R * 0.01) ** 2, 4)} = ${num(Q)} C, or ${num(nC)} ${num(nC) === "1" ? "billionth" : "billionths"}. The other half has the same amount of minus.`,
        ],
        sense: "The ball as a whole stays neutral. But if you cut it in half while it's in the field, you can carry the two charges away.",
        proof: () => 1e9 * area((t) => 3 * E0 * E * Math.cos(t) * 2 * Math.PI * (R * 0.01) ** 2 * Math.sin(t), 0, Math.PI / 2),
      };
    },
  },
  {
    id: "capacitor", name: "Two plates and Q = C V",
    spot: "Two pieces of metal face each other, and you want the charge, the voltage, the capacitance, or what happens when something about them changes.",
    teach: [
      "Think of two parking lots for electrons, face to face, and a pump that takes electrons from one and puts them in the other. Each electron that arrives makes it harder for the next one, because the crowd pushes back. The battery is the pump, and its voltage says how hard it can push. With twice the voltage it moves twice as many. That's Q = C V, and C says how many coulombs move for each volt.",
      "Why do large plates hold more? The same charge is less crowded on them, so it makes a weaker field. And why does a thin gap help? The voltage is the field times the distance across, so a shorter distance takes fewer volts. Put together, C = ε₀ A / d.",
      "In numbers, two plates of 1 m², 1 mm apart, have 8.85 × 10⁻¹² × 1 / 0.001 = 8.85 × 10⁻⁹ F. At 100 V, each one holds only 0.89 millionths of a coulomb.",
      "When something changes, first ask what stays the same. If the battery is connected, the voltage stays and charge flows. If the battery is off, the charge stays and the voltage changes. The field between the plates is the charge per square meter divided by ε₀, and the gap isn't in that at all.",
    ],
    see: {
      demo: { plot: "capacitor" },
      guess: "Set the capacitance to 500 µF and the voltage to 6 V. The charge is 3.0 mC. Now double the voltage. What will the charge be? And will the energy, which the curve shows, double too?",
      saw: "The charge doubles to 6.0 mC, just as Q = C V says. But the energy goes from 9 to 36 mJ, four times as much. The lesson on electric energy, later in the course, explains why it grows faster than the charge.",
    },
    plan: [
      "Write down what you know: area in m², gap in m, volts, coulombs.",
      "C = ε₀ A / d for two flat plates. Q = C V for any capacitor.",
      "If something changes, is the battery still connected? Then V stays the same. Is it off? Then Q stays the same.",
      "The field between the plates is V / d, or σ / ε₀. Both must give the same.",
      "Check the size: small plates have picofarads, rolled-up foils have microfarads.",
    ],
    say: {
      ask: "You charge two plates with a battery, disconnect the battery, and pull the plates farther apart. Why does the voltage go up, even though nobody added any charge?",
      points: ["The charge can't leave, so it stays the same", "The field depends only on the charge per square meter, so it stays the same too", "The voltage is field times gap, and the gap has grown", "The extra energy comes from your hand, which pulls against the attraction"],
      model: "The charge is trapped on the plates, so it stays the same. The field between them depends only on how much charge there is per square meter, and that hasn't changed either. But now this same field reaches across a longer distance. The voltage is the field times that distance, so it goes up in step with the gap. It takes work, because the two plates attract each other and I'm pulling against that.",
    },
    step: "Two plates: the capacitor",
    before: { lesson: "gauss-law", what: "the field σ/ε₀ between two charged plates" },
    make: (r, level): Made | null => {
      /** The field between two wide plates with s on each square meter, added up from rings of charge on both. */
      const between = (s: number) => 2 * area((t) => (s / (4 * Math.PI * E0)) * 2 * Math.PI * Math.sin(t), 0, Math.PI / 2, 400);
      const cap = (A: number, d: number) => A / (between(1) * d);
      if (level === 1) {
        if (r.chance(0.65)) {
          const [thing, C, u, volts] = r.pick([["The capacitor in a camera flash", r.pick([80, 100, 120, 150]), "µF", [250, 300, 330]], ["The capacitor in a heart defibrillator", r.pick([30, 32, 35, 40]), "µF", [1500, 1800, 2000]], ["A small capacitor in a radio", r.pick([100, 220, 330, 470]), "pF", [5, 9, 12]], ["The capacitor in a power supply", r.pick([1000, 2200, 4700]), "µF", [12, 16, 24, 30]], ["A capacitor made of rolled-up foil", r.pick([1, 2, 5, 10, 20]), "µF", [50, 100, 200, 400]], ["A person in rubber shoes on a carpet", r.pick([100, 120, 150, 200]), "pF", [3000, 5000, 8000, 10000]]] as const);
          const V = r.pick(volts), size = u === "pF" ? 1e-12 : 1e-6, Q = C * V * size, [cu, qf] = Q >= 1e-3 ? ["mC", 1e3] : Q >= 1e-7 ? ["µC", 1e6] : ["nC", 1e9], q = Q * qf, word = { mC: "thousandths", "µC": "millionths", nC: "billionths" }[cu]!, kind = r.int(0, 2), person = thing.startsWith("A person");
          const slip = { value: 0, why: "The digits are right, but you lost a power of ten among the small units.", mistake: "powers-of-ten" };
          if (kind === 0) return {
            question: `${thing} has a capacitance of ${num(C)} ${u} and is charged to ${num(V)} V. How much charge has moved, in ${word} of a coulomb?`,
            right: { value: q, why: `Q = C V = ${num(C * size)} × ${num(V)} = ${num(Q)} C.` },
            wrong: [
              { value: (C / V) * size * qf, why: "You divided. But a higher voltage moves more charge, not less.", mistake: "upside-down", work: [`${num(C * size)} / ${below(V)} = ${num((C / V) * size)}`] },
              { ...slip, value: C * V === q ? q / 1000 : C * V, work: [C * V === q ? `${num(C)} × ${num(V)} = ${num(q)}, and then a thousand times too small: ${num(q / 1000)}` : `${num(C)} × ${num(V)} = ${num(C * V)}`] },
              { value: q / 2, why: "You split the charge between the two sides. But Q is the charge on one side, and the other is missing just as much.", mistake: "upside-down", work: [`${num(q)} / 2 = ${num(q / 2)}`] },
            ],
            typed: { unit: cu, hint: "Q = C V. µ is a millionth, n a billionth, p a millionth of a millionth." },
            solution: ["The capacitance tells you how much charge moves for each volt.", `Q = C V = ${num(C * size)} F × ${num(V)} V = ${num(Q)} C.`, `That's ${num(q)} ${cu}. One side has that much extra, and the other is missing that much.`],
            sense: person ? "That's very little charge, and yet you feel the spark at the door handle, because the voltage is so high." : "In total a capacitor has no charge. The charge has only been moved from one side to the other.",
            proof: () => { let sum = 0; for (let i = 0; i < 100; i++) sum += (C * size * V) / 100; return sum * qf; },
          };
          const findV = kind === 1;
          return {
            question: findV ? `${thing} has a capacitance of ${num(C)} ${u}. A charge of ${num(q)} ${cu} has been moved from one side to the other. (1 ${cu} is a ${word.slice(0, -1)} of a coulomb.) What is the voltage?` : `At ${num(V)} V ${thing.charAt(0).toLowerCase()}${thing.slice(1)} holds ${num(q)} ${cu}. (1 ${cu} is a ${word.slice(0, -1)} of a coulomb.) What is its capacitance, in ${u === "pF" ? "picofarads (10⁻¹² F)" : "microfarads (10⁻⁶ F)"}?`,
            right: findV ? { value: V, why: `V = Q / C = ${num(Q)} / ${below(C * size)} = ${num(V)} V.` } : { value: C, why: `C = Q / V = ${num(Q)} / ${below(V)} = ${num(C * size)} F.` },
            wrong: findV
              ? [
                { value: q * C, why: "You multiplied. But a larger capacitor needs fewer volts for the same charge.", mistake: "upside-down", work: [`${num(q)} × ${num(C)} = ${num(q * C)}`] },
                { ...slip, value: q / C === V ? V / 1000 : q / C, work: [q / C === V ? `${num(q)} / ${below(C)} = ${num(V)}, and then a thousand times too small: ${num(V / 1000)}` : `${num(q)} / ${below(C)} = ${num(q / C)}`] },
                { value: 2 * V, why: "You counted the charge on both sides. Q is what one side has, and the other is missing just as much.", mistake: "upside-down", work: [`2 × ${num(q)} ${cu} / ${below(C)} ${u} = ${num(2 * V)} V`] },
              ]
              : [
                { value: q * V, why: "You multiplied. The capacitance is the charge per volt, so divide by the volts.", mistake: "upside-down", work: [`${num(q)} × ${num(V)} = ${num(q * V)}`] },
                { ...slip, value: q / V, work: [`${num(q)} / ${below(V)} = ${num(q / V)}`] },
                { value: 2 * C, why: "You counted the charge on both sides. Q is what one side has, and the other is missing just as much.", mistake: "upside-down", work: [`2 × ${num(q)} ${cu} / ${below(V)} V = ${num(2 * C)} ${u}`] },
              ],
            typed: { unit: findV ? "V" : u, hint: "Q = C V. Solve it for what you want, and put everything in coulombs, farads and volts." },
            solution: [`Q = C V, so ${findV ? "V = Q / C" : "C = Q / V"}.`, `The charge is ${num(q)} ${cu} = ${num(Q)} C.`, findV ? `V = ${num(Q)} / ${below(C * size)} = ${num(V)} V.` : `C = ${num(Q)} / ${below(V)} = ${num(C * size)} F, or ${num(C)} ${u}.`],
            sense: "Charge and voltage always go in step. Half the charge means half the voltage.",
            proof: () => (findV ? solve((v) => C * size * v - Q, 0, 1e6) : solve((c) => c * size * V - Q, 0, 1e6)),
          };
        }
        const n = r.pick([2, 3, 4, 5]), C = r.pick([20, 30, 50, 60, 80, 100, 120, 200, 300, 400]), k = r.int(0, 3), m = r.pick([2, 3]);
        const [act, f, bad, sayBad] = ([
          [`the gap between them is made ${n} times as wide`, 1 / n, n, "A wider gap makes the capacitance smaller, not larger."],
          [`the gap between them is made ${n} times narrower`, n, 1 / n, "A narrower gap makes the capacitance larger, not smaller."],
          [`both plates are made ${n} times as wide and ${n} times as long, with the same gap`, n * n, n, `The area is what counts, and it gets ${n} × ${n} = ${n * n} times as large.`],
          [`the area is made ${m * 2} times as large and the gap ${m} times as wide`, 2, m * 2, "The larger area helps, but the wider gap takes part of that away again."],
        ] as const)[k];
        return {
          question: `Two metal plates have a capacitance of ${C} pF. Then ${act}. What is their capacitance now?`,
          right: { value: C * f, why: `C = ε₀ A / d goes up with the area and down with the gap. Here that makes a factor of ${f < 1 ? `1/${n}` : num(f)}: ${num(C * f)} pF.` },
          wrong: [
            { value: C * bad, why: sayBad, mistake: k === 2 ? "grows-evenly" : k === 3 ? "other-changes-too" : "upside-down", work: [`${C} ${bad < 1 ? `/ ${n}` : `× ${num(bad)}`} = ${num(C * bad)}`] },
            k < 2 ? { value: C * f * f, why: "The gap only counts once. This isn't an inverse square, because the field between the plates doesn't fade.", mistake: "fades-like-one", work: [`${C} ${f < 1 ? "/" : "×"} ${n}² = ${num(C * f * f)}`] } : { value: k === 2 ? C : C * m * 2 * m, why: k === 2 ? "The gap hasn't changed, but the area has." : "You multiplied by both. But a wider gap makes the capacitance smaller, so divide by it.", mistake: k === 2 ? "part-left-out" : "upside-down", work: [k === 2 ? "Same gap, same capacitance" : `${C} × ${m * 2} × ${m} = ${num(C * m * 2 * m)}`] },
            { value: k < 2 ? C : C / f, why: k < 2 ? "The area is the same, but the gap isn't, and both are in C = ε₀ A / d." : "You went the wrong way. Here the area wins, so the plates hold more charge for each volt.", mistake: k < 2 ? "part-left-out" : "upside-down", work: [k < 2 ? "Same plates, same capacitance" : `${C} / ${below(f)} = ${num(C / f)}`] },
          ],
          typed: { unit: "pF", hint: "C = ε₀ A / d. What happened to the area, and what happened to the gap?" },
          solution: ["In C = ε₀ A / d, more area helps and a wider gap hurts, each in step.", ([`The gap is ${n} times as wide, so the capacitance is ${n} times smaller.`, `The gap is ${n} times narrower, so the capacitance is ${n} times as large.`, `The plates are ${n} times as wide and ${n} times as long, so the area is ${n * n} times as large.`, `The area gives a factor of ${m * 2}, and the gap divides by ${m}. That leaves a factor of 2.`])[k], `${C} ${f < 1 ? "/" : "×"} ${num(f < 1 ? n : f)} = ${num(C * f)} pF.`],
          sense: "Take it to the extreme. Plates that nearly touch hold a lot of charge per volt, and plates far apart hold hardly any.",
          proof: () => { const [A, d] = ([[1, n], [1, 1 / n], [n * n, 1], [m * 2, m]])[k]; return (C * cap(A, d)) / cap(1, 1); },
        };
      }
      const side = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]), A = (side / 100) ** 2, mm = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3]), d = mm / 1000, C = (E0 * A) / d, pF = C * 1e12;
      if (level === 2) {
        if (r.chance(0.5)) return {
          question: `Two square metal plates, ${side} cm by ${side} cm, are ${num(mm)} mm apart in air. What is their capacitance in picofarads (10⁻¹² F)? Use ε₀ = ${EPS}.`,
          right: { value: pF, why: `C = ε₀ A / d = ${EPS} × ${num(A)} / ${below(d)} = ${num(C, 4)} F.` },
          wrong: [
            { value: pF / 1000, why: "You left the gap in millimeters. ε₀ and the area are in meters, so the gap has to be too.", mistake: "powers-of-ten", work: [`${EPS} × ${num(A)} / ${below(mm)} = ${num(C / 1000)}`] },
            { value: ((E0 * side) / 100 / d) * 1e12, why: `You used the side of the plate, ${num(side / 100)} m, instead of its area, ${num(side / 100)} × ${num(side / 100)} = ${num(A)} m².`, mistake: "grows-evenly", work: [`${EPS} × ${num(side / 100)} / ${below(d)} = ${num((E0 * side) / 100 / d)}`] },
            { value: 2 * pF, why: "You counted the area of both plates. A is the area of just one.", mistake: "upside-down", work: [`2 × ${num(A)} = ${num(2 * A)} m²`] },
          ],
          typed: { unit: "pF", hint: "C = ε₀ A / d, with the area in square meters and the gap in meters." },
          solution: [`The area of one plate is ${num(side / 100)} × ${num(side / 100)} = ${num(A)} m².`, `The gap is ${num(mm)} mm = ${num(d)} m.`, `C = ε₀ A / d = ${EPS} × ${num(A)} / ${below(d)} = ${num(C, 4)} F, which is ${num(pF, 4)} pF.`],
          sense: "Picofarads are the normal size for plates you can hold in your hands. For a whole farad, plates 1 mm apart would have to cover more than 100 square kilometers.",
          proof: () => cap(A, d) * 1e12,
        };
        const want = r.pick([10, 20, 50, 100, 200, 500, 1000]), gap = ((E0 * A) / (want * 1e-12)) * 1000;
        if (gap < 0.1 || gap > 12 || gap / 10 > side / 10) return null;
        return {
          question: `You have two square metal plates, ${side} cm by ${side} cm, and you need a capacitance of ${num(want)} pF, with air between them. How far apart do they have to be, in millimeters? Use ε₀ = ${EPS}.`,
          right: { value: gap, why: `C = ε₀ A / d, so d = ε₀ A / C = ${EPS} × ${num(A)} / ${below(want * 1e-12)} = ${num(gap / 1000)} m.` },
          wrong: [
            { value: gap / 1000, why: "That's in meters. The question asks for millimeters.", mistake: "powers-of-ten", work: [`d = ${num(gap / 1000)} m`] },
            { value: (gap * 100) / side, why: `You used the side of the plate instead of its area, ${num(A)} m².`, mistake: "grows-evenly", work: [`${EPS} × ${num(side / 100)} / ${below(want * 1e-12)} = ${num(gap / 10 / side)}`] },
            { value: 2 * gap, why: "You counted the area of both plates. A is the area of just one.", mistake: "upside-down", work: [`2 × ${num(A)} = ${num(2 * A)} m²`] },
          ],
          typed: { unit: "mm", hint: "C = ε₀ A / d. Solve it for d, with the area in square meters." },
          solution: ["Solve C = ε₀ A / d for the gap: d = ε₀ A / C.", `A = ${num(side / 100)}² = ${num(A)} m², and C = ${num(want)} pF = ${num(want * 1e-12)} F.`, `d = ${EPS} × ${num(A)} / ${below(want * 1e-12)} = ${num(gap / 1000)} m, or ${num(gap)} mm.`],
          sense: "People tuned old radios by turning one set of plates into another, which changed the area and with it the capacitance.",
          proof: () => solve((x) => cap(A, x / 1000) * 1e12 - want, 0.001, 100),
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const n = r.pick([2, 3, 4, 5]), V = r.pick([50, 100, 200, 300, 500, 1000]), apart = r.chance(0.7), V2 = apart ? V * n : V / n, start = apart ? mm : mm * n, end = apart ? mm * n : mm, askField = r.chance(0.3), f = V / start;
        return {
          question: `Two metal plates, ${num(start)} mm apart, are charged by a battery to ${num(V)} V. Then the battery is disconnected, and nothing touches the plates anymore. Now ${apart ? "you pull them apart until the gap is" : "you push them together until the gap is only"} ${num(end)} mm. ${askField ? "How strong is the field between them now, in volts per millimeter?" : "What is the voltage now?"}`,
          right: { value: askField ? f : V2, why: askField ? `The charge can't leave, so the charge per square meter stays the same, and so does the field: ${num(V)} / ${below(start)} = ${num(f, 4)} V/mm.` : `The charge can't leave, so the field stays the same. Across a gap ${n} times as ${apart ? "wide" : "narrow"} it makes ${num(V2)} V.` },
          wrong: askField
            ? [
              { value: V / end, why: `You kept the ${num(V)} V. But the battery is off, so it's the charge that stays the same, not the voltage.`, mistake: "other-changes-too", work: [`${num(V)} / ${below(end)} = ${num(V / end)} V/mm`] },
              { value: V2, why: "That's the voltage across the new gap. Divide it by the gap to get the field.", mistake: "field-or-voltage", work: [`${num(f, 4)} × ${num(end)} = ${num(V2)} V`] },
              { value: apart ? f / n ** 2 : f * n ** 2, why: "You let it change as the square of the gap. But between two plates the field doesn't fade at all.", mistake: "fades-like-one", work: [`${num(f, 4)} ${apart ? "/" : "×"} ${n}² = ${num(apart ? f / n ** 2 : f * n ** 2)}`] },
            ]
            : [
              { value: V, why: "That would be right if the battery were still connected. Now it's the charge that stays the same, not the voltage.", mistake: "other-changes-too", work: [`It stays at ${num(V)} V`] },
              { value: apart ? V / n : V * n, why: "You went the wrong way. When the charge stays the same, V = Q / C, so the voltage goes up when the capacitance goes down.", mistake: "upside-down", work: [`${num(V)} ${apart ? "/" : "×"} ${n} = ${num(apart ? V / n : V * n)}`] },
              { value: apart ? V * n ** 2 : V / n ** 2, why: "The gap only counts once. The field between the plates doesn't change with the distance.", mistake: "fades-like-one", work: [`${num(V)} ${apart ? "×" : "/"} ${n}² = ${num(apart ? V * n ** 2 : V / n ** 2)}`] },
            ],
          typed: { unit: askField ? "V/mm" : "V", hint: "The battery is off. What stays the same, the charge or the voltage? And what does the field between two plates depend on?" },
          solution: [
            "Without the battery, no charge can come or go. So the charge per square meter, σ, stays the same.",
            `The field between the plates is σ/ε₀. The gap isn't in it, so the field stays the same too: ${num(V)} V / ${below(start)} mm = ${num(f, 4)} V/mm.`,
            `The voltage is the field times the gap: ${num(f, 4)} × ${num(end)} = ${num(V2)} V.`,
          ],
          sense: apart ? "The extra energy comes from your hand. The plates attract each other, and you're pulling against that." : "The plates attract each other, so this time they help you, and the energy goes down along with the voltage.",
          proof: () => { const s = solve((x) => (between(x * 1e-9) * start) / 1000 - V, 0, 1e7); return askField ? between(s * 1e-9) / 1000 : (between(s * 1e-9) * end) / 1000; },
        };
      }
      if (kind === 1) {
        if (r.chance(0.4)) {
          const V = r.pick([600, 900, 1500, 3000, 6000, 9000, 12000]), want = r.pick([10, 20, 50, 100, 200, 500]), least = V / SPARK, area2 = (want * 1e-12 * least) / E0, cm2 = area2 * 1e4;
          if (Math.sqrt(area2) < 15 * least || cm2 > 6000) return null;
          return {
            question: `You want to build a capacitor of ${want} pF out of two flat metal plates with air between them. It has to withstand ${num(V)} volts, and air breaks down at about 3 million V/m. How large does each plate have to be at least, in square centimeters? Use ε₀ = ${EPS}.`,
            right: { value: cm2, why: `The gap has to be at least ${num(V)} / (3 × 10⁶) = ${num(least)} m. Then A = C d / ε₀ = ${num(want * 1e-12)} × ${num(least)} / (${EPS}) = ${num(area2)} m², which is ${num(cm2)} cm².` },
            wrong: [
              { value: area2, why: "That's in square meters. The question asks for square centimeters, and there are 10,000 of those in a square meter.", mistake: "powers-of-ten", work: [`A = ${num(area2)} m²`] },
              { value: cm2 / 100, why: "You used a single factor of 100 to go from meters to centimeters. An area needs it twice, once for each side.", mistake: "powers-of-ten", work: [`${num(area2)} × 100 = ${num(cm2 / 100)}`] },
              { value: 2 * cm2, why: "You counted the area of both plates. A is the area of just one.", mistake: "upside-down", work: [`2 × ${num(cm2, 4)} = ${num(2 * cm2)} cm²`] },
              { value: least * 1000, why: "That's the smallest gap, in millimeters. You still have to find the area.", mistake: "stopped-early", work: [`${num(V)} / (3 × 10⁶) = ${num(least)} m`] },
            ],
            typed: { unit: "cm²", hint: "Take it in two steps. What gap keeps the field under 3 million V/m? Then solve C = ε₀ A / d for A." },
            solution: [
              "A thin gap saves area, so make it as thin as the air allows. The field between the plates is V / d, and it can go up to 3 × 10⁶ V/m.",
              `d = ${num(V)} / (3 × 10⁶) = ${num(least)} m, which is ${num(least * 1000)} mm.`,
              `Solve C = ε₀ A / d for the area: A = C d / ε₀ = ${num(want * 1e-12)} × ${num(least)} / (${EPS}) = ${num(area2)} m².`,
              `One square meter is 10,000 cm², so that's ${num(cm2)} cm².`,
            ],
            sense: `That's a square of about ${num(Math.sqrt(cm2), 2)} cm by ${num(Math.sqrt(cm2), 2)} cm. In real capacitors a thin foil takes the place of the air. It can withstand a much stronger field, so they're far smaller.`,
            proof: () => { const gap = solve((g) => SPARK - V / g, 1e-6, 1); return 1e4 * solve((x) => cap(x, gap) - want * 1e-12, 0, 10); },
          };
        }
        const Q = SPARK * E0 * A * 1e9;
        return {
          question: `Two square metal plates, ${side} cm by ${side} cm, are ${num(mm)} mm apart in air. Air breaks down at about 3 million V/m. How much charge can one plate hold before a spark jumps, in billionths of a coulomb? Use ε₀ = ${EPS}.`,
          right: { value: Q, why: `σ = ε₀ E = ${EPS} × 3 × 10⁶ = ${num(SPARK * E0)} C per square meter, and times ${num(A)} m² that's ${num(Q * 1e-9)} C.` },
          wrong: [
            { value: Q * d, why: "The gap doesn't belong here. The field at the metal depends only on the charge per square meter.", mistake: "field-or-voltage", work: [`ε₀ E A × ${num(d)} = ${num(Q * 1e-9 * d)}`] },
            { value: (Q * 100) / side, why: `You used the side of the plate instead of its area, ${num(A)} m².`, mistake: "grows-evenly", work: [`${num(SPARK * E0)} × ${num(side / 100)} = ${num((Q * 1e-7) / side)} C`] },
            { value: 2 * Q, why: "You used the rule for a single sheet, or you counted both plates. Between two plates E = σ / ε₀, with the charge of just one.", mistake: "upside-down", work: [`2 ε₀ E A = ${num(2 * Q * 1e-9)} C`] },
          ],
          typed: { unit: "nC", hint: "The field at the metal is σ / ε₀. What σ makes 3 million V/m? You won't need the gap." },
          solution: ["At the metal the field is E = σ / ε₀, so the largest σ is ε₀ × 3 × 10⁶.", `That's ${EPS} × 3 × 10⁶ = ${num(SPARK * E0)} C per square meter.`, `One plate has ${num(side / 100)} × ${num(side / 100)} = ${num(A)} m², so ${num(SPARK * E0)} × ${num(A)} = ${num(Q * 1e-9)} C, or ${num(Q)} billionths.`],
          sense: "With a narrower gap it couldn't hold any more. It would just take fewer volts to get there.",
          proof: () => solve((q) => between((q * 1e-9) / A) - SPARK, 0, 1e7),
        };
      }
      if (kind === 2) {
        const far = r.pick([1, 1.2, 1.5, 2]), near = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]), mmSide = r.pick([4, 5, 6, 8, 10]), V = r.pick([3, 5, 9, 12]), S = (mmSide / 1000) ** 2, q = (gap: number) => ((E0 * S) / (gap / 1000)) * V * 1e12, dQ = q(near) - q(far);
        return {
          question: `Under a key on a keyboard there are two small square plates, ${mmSide} mm by ${mmSide} mm, connected to ${V} V the whole time. You press the key, and the gap between them shrinks from ${num(far)} mm to ${num(near)} mm. How much charge flows onto the plates, in 10⁻¹² C? Use ε₀ = ${EPS}.`,
          right: { value: dQ, why: `The voltage stays the same. Before, the charge is ε₀ A V / d = ${num(q(far), 5)}, and after, it's ${num(q(near), 5)}, in 10⁻¹² C. The difference is ${num(dQ, 4)}.` },
          wrong: [
            { value: q(near), why: "That's all the charge with the key pressed. Some of it was already there.", mistake: "part-left-out", work: [`ε₀ A V / d = ${num(q(near), 5)}`] },
            { value: ((E0 * S) / ((far - near) / 1000)) * V * 1e12, why: "You put the change of the gap into the formula. But C goes as one over the gap, so work out the charge before and after, then subtract.", mistake: "other-changes-too", work: [`${num(far)} − ${num(near)} = ${num(far - near)} mm`, `ε₀ A V / d = ${num(((E0 * S) / ((far - near) / 1000)) * V * 1e12)}`] },
            { value: dQ / V, why: "That's the change in capacitance, in picofarads. Multiply it by the volts to get the charge.", mistake: "stopped-early", work: [`${num(q(near) / V, 5)} − ${num(q(far) / V, 5)} = ${num(dQ / V)} pF`] },
          ],
          typed: { unit: "× 10⁻¹² C", hint: "The battery stays connected, so the voltage stays the same. Work out the charge for each of the two gaps." },
          solution: [
            `The area of one plate is ${num(mmSide / 1000)} × ${num(mmSide / 1000)} = ${num(S)} m².`,
            `Before: C = ${EPS} × ${num(S)} / ${below(far / 1000)} = ${num((q(far) / V) * 1e-12, 5)} F, or ${num(q(far) / V, 5)} pF. At ${V} V that's ${num(q(far), 5)} × 10⁻¹² C.`,
            `After: C = ${EPS} × ${num(S)} / ${below(near / 1000)} = ${num((q(near) / V) * 1e-12, 5)} F, or ${num(q(near) / V, 5)} pF, which holds ${num(q(near), 5)} × 10⁻¹² C.`,
            `So ${num(q(near), 5)} − ${num(q(far), 5)} = ${num(dQ, 4)}, in 10⁻¹² C, flows on when you press.`,
          ],
          sense: `That's still ${num(dQ / 1.6e-7)} electrons. The keyboard notices this tiny current, and that's how it knows you pressed the key.`,
          proof: () => { let sum = 0; const n = 2000, w = (far - near) / n; for (let i = 0; i < n; i++) { const g = near + (i + 0.5) * w; sum += (cap(S, 1) * V * w * 1e-3) / (g * 1e-3) ** 2; } return sum * 1e12; },
        };
      }
      const R = r.pick([50, 80, 100, 120, 150, 200, 300]), thin = r.pick([0.2, 0.5, 1, 2, 3, 4]), ln = Math.log(R / thin), share = (100 * thin * ln) / (Math.PI * R);
      if (share < 0.2 || share > 6) return null;
      return {
        question: `Two round metal plates have a radius of ${R} mm and a gap of ${num(thin)} mm. The formula ε₀ A / d leaves out the charge on the outer faces near the rims. A rough count says that this adds a share of (d / (π R)) × ln(R / d). By that count, how many percent does it add to the simple formula?`,
        right: { value: share, why: `R/d = ${num(R / thin)}, and its natural logarithm is ${num(ln, 4)}. Then ${num(thin)} / (π × ${R}) × ${num(ln, 4)} = ${num(share / 100)}, which is ${num(share)} percent.` },
        wrong: [
          { value: share / ln, why: "The logarithm is missing. The rings farther in from the rim each hold less and less, but there are many of them, and the logarithm adds them up.", mistake: "part-left-out", work: [`${num(thin)} / (π × ${R}) = ${num(share / ln / 100)}`] },
          { value: share / Math.LN10, why: "You used the base 10 logarithm. This sum needs the natural one, ln, with base e.", mistake: "upside-down", work: [`log ${num(R / thin)} = ${num(Math.log10(R / thin))}`] },
          { value: share / 100, why: "That's the share as a plain number. In percent it's a hundred times as large.", mistake: "powers-of-ten", work: [`${num(share / 100)}`] },
        ],
        typed: { unit: "%", hint: "Both lengths are in millimeters, so you can leave them as they are. Use the natural logarithm, ln." },
        solution: [
          `First the ratio: R / d = ${R} / ${below(thin)} = ${num(R / thin)}. Its natural logarithm is ${num(ln, 4)}.`,
          `The factor in front: d / (π R) = ${num(thin)} / (3.1416 × ${R}) = ${num(share / ln / 100, 4)}.`,
          `Multiply them: ${num(share / ln / 100, 4)} × ${num(ln, 4)} = ${num(share / 100)}, or ${num(share)} percent.`,
        ],
        sense: "The thinner the gap, the less there is to add. Kirchhoff's careful formula gives somewhat more, but of about the same size.",
        // Another way: add up the charge of the thin rings on the outer face, and compare with the inner face.
        proof: () => { const rings = area((u) => R * Math.exp(u) * (1 / Math.exp(u)), Math.log(thin), Math.log(R)); return (100 * rings) / ((Math.PI * R * R) / thin); },
      };
    },
  },
  {
    id: "sharp-points", name: "Why small and sharp means a strong field",
    spot: "A metal ball, a tip or a wire is at some voltage, and you want the field at its surface, whether it sparks, how the charge is shared, or how much a needle magnifies.",
    teach: [
      "Take two metal balls at 1,000 volts, one with a radius of 1 meter and one of 1 millimeter. Far away from both the voltage is zero, so around each ball it has to fall by 1,000 volts. Around the large ball that takes meters. Around the small one, half of it is gone after the first millimeter. The same drop over a much shorter distance is a much steeper slope, and that slope is the field: E = V / a. So it's 1,000 V/m for the large ball and a million for the small one.",
      "Does the small ball have more charge? No, it has a thousand times less. But its surface is a million times smaller, so each square meter holds a thousand times as much. A strong field means crowded charge, not a lot of charge.",
      "You can think of any piece of metal as balls of different sizes stuck together, all at one voltage. Where it's sharply curved, it's like a small ball. Air breaks down at 3 million V/m, so a ball can stand 3,000 volts for each millimeter of its radius.",
      "A needle even turns this into a microscope. The field lines leave its round tip straight out and spread like the spokes of a wheel. What's one tip radius wide at the tip is one screen distance wide on the screen.",
    ],
    see: {
      demo: { plot: "sharpball" },
      guess: "At 30 kV, every ball with a radius under 10 mm goes over the line. Now you double the voltage to 60 kV. What is the limit now: 14, 20 or 40 mm?",
      saw: "20 mm. The field is V / a, so twice the voltage needs twice the radius, and there's no square in it. Now read the curve at 10 mm too: with half the radius you get twice the field, 6 million V/m.",
    },
    plan: [
      "Find the voltage and the radius of the curved part. At the surface of a ball E = V / a.",
      "Compare it with 3 million V/m, where air starts to break down.",
      "Pieces connected by metal have the same voltage, but not the same field or the same charge. For balls far apart V = k Q / a.",
      "For a needle and a screen: magnification = distance of the screen / radius of the tip, in the same units.",
    ],
    say: {
      ask: "A large and a small metal ball are connected by a long wire. Which one has more charge, and which one has the stronger field? How can both be true?",
      points: ["They're connected by metal, so both are at one voltage", "The large ball has more charge, in step with its radius", "The small ball has the stronger field, E = V / a", "It has little charge, but it's packed onto a much smaller surface"],
      model: "The wire makes them one piece of metal, so they're at one voltage. The large ball has more charge, because it needs more to reach that voltage. But the small ball has the stronger field. It has less charge, but its surface is smaller still, so the charge is packed more tightly. You can also see it from the voltage. Around the small ball it has to drop within a much shorter distance, so the slope is steeper.",
    },
    step: "Why points spark",
    before: { lesson: "electrostatics", what: "the voltage k Q / r around a charged ball, and the field as its slope" },
    make: (r, level): Made | null => {
      /** How steep the voltage is at the skin: go a tiny step out from a ball at 1 volt. */
      const steep = (a: number) => (1 - a / (a * 1.000001)) / (a * 0.000001);
      if (level === 1) {
        const [thing, sizes, volts] = r.pick([["a round door handle", [20, 25, 30], [5, 8, 10, 12]], ["the dome of a machine in a science museum", [100, 150, 200], [100, 200, 250, 300]], ["the round tip of a car antenna", [2, 3, 4], [1, 2, 3, 5]], ["a steel ball on a glass foot", [5, 10, 15, 20, 40], [10, 15, 20, 30]], ["a round fingertip", [5, 6, 8], [2, 4, 6, 8, 10]], ["a metal ball on top of a mast", [10, 25, 50], [20, 30, 60]]] as const);
        const mm = r.pick(sizes), kV = r.pick(volts), E = kV / mm, kind = r.int(0, 2), name = thing;
        if (E > 3) return null;
        if (kind === 0) return {
          question: `${capital(name)} has a radius of ${mm} mm and is at ${num(kV * 1000)} volts. How strong is the field at its surface, in millions of volts per meter?`,
          right: { value: E, why: `E = V / a = ${num(kV * 1000)} / ${below(mm / 1000)} = ${num(E * 1e6)} V/m.` },
          wrong: [
            { value: E / 1000, why: "You left the radius in millimeters. For volts per meter it has to be in meters.", mistake: "powers-of-ten", work: [`${num(kV * 1000)} / ${mm} = ${num(E * 1000)} V/m`] },
            { value: (kV * mm) / 1e6, why: "You multiplied. At the same voltage a larger ball has a weaker field, so divide by the radius.", mistake: "upside-down", work: [`${num(kV * 1000)} × ${num(mm / 1000)} = ${num(kV * mm)}`] },
            { value: E / 2, why: "You used the width of the ball. In E = V / a, a is the radius.", mistake: "upside-down", work: [`${num(kV * 1000)} / ${below((2 * mm) / 1000)} = ${num((E * 1e6) / 2)} V/m`] },
          ],
          typed: { unit: "million V/m", hint: "At the surface of a ball the field is the voltage divided by the radius, in meters." },
          solution: ["At the surface of a ball V = k Q / a and E = k Q / a². Divide one by the other, and the charge cancels: E = V / a.", `The radius is ${mm} mm = ${num(mm / 1000)} m.`, `E = ${num(kV * 1000)} / ${below(mm / 1000)} = ${num(E * 1e6)} V/m, or ${num(E)} million.`],
          sense: E > 2 ? "Air breaks down at 3 million, so this is close to a spark." : "Air breaks down at 3 million, so this is still safe.",
          proof: () => (kV * 1000 * steep(mm / 1000)) / 1e6,
        };
        if (kind === 1) return {
          question: `The field at the surface of ${name} is ${num(E, 4)} million V/m, and the radius is ${mm} mm. What is the voltage?`,
          right: { value: kV * 1000, why: `E = V / a, so V = E a = ${num(E * 1e6, 4)} × ${num(mm / 1000)} = ${num(kV * 1000)} V.` },
          wrong: [
            { value: kV * 1e6, why: "You left the radius in millimeters. It has to be in meters.", mistake: "powers-of-ten", work: [`${num(E * 1e6, 4)} × ${mm} = ${num(kV * 1e6)}`] },
            { value: (E * 1e6) / (mm / 1000), why: "You divided by the radius. That takes you from the voltage to the field, but here you're going back.", mistake: "upside-down", work: [`${num(E * 1e6, 4)} / ${below(mm / 1000)} = ${num((E * 1e6) / (mm / 1000))}`] },
            { value: E * 1e6, why: "That's the field, in volts per meter. The ball is much smaller than a meter, so the voltage is much less.", mistake: "field-or-voltage", work: [`${num(E * 1e6, 4)} V`] },
          ],
          typed: { unit: "V", hint: "At the surface of a ball E = V / a. Solve it for V, with the radius in meters." },
          solution: ["At the surface of a ball the field is E = V / a, so V = E a.", `V = ${num(E * 1e6, 4)} V/m × ${num(mm / 1000)} m = ${num(kV * 1000)} V.`],
          sense: "The field is this strong only because the ball is small, so the voltage drops off within a short distance.",
          proof: () => solve((v) => v * steep(mm / 1000) - E * 1e6, 0, 1e7),
        };
        const n = r.pick([2, 3, 4, 5, 10]), E1 = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 1]);
        // Above 3 million the air gives way, so no ball in air has more.
        if (E1 * n > 3.001) return null;
        return {
          question: `${capital(name)} has a field of ${num(E1)} million V/m at its surface. Far away from it hangs a metal ball with a radius ${n} times smaller, at the same voltage. How strong is the field at the surface of that ball, in millions of volts per meter?`,
          right: { value: E1 * n, why: `E = V / a. The voltage is the same and the radius ${n} times smaller, so the field is ${n} times as strong.` },
          wrong: [
            { value: E1 * n * n, why: "You used the square, as if both had the same charge. But at the same voltage the small one has less charge, and that leaves only one power.", mistake: "fades-like-one", work: [`${num(E1)} × ${n}² = ${num(E1 * n * n)}`] },
            { value: E1 / n, why: "You went the wrong way. Around a small ball the same voltage has to drop off over a shorter distance, so the slope is steeper.", mistake: "upside-down", work: [`${num(E1)} / ${n} = ${num(E1 / n)}`] },
            { value: E1, why: "It's the voltage that's the same, not the field.", mistake: "field-or-voltage", work: ["The same voltage, so the same field"] },
          ],
          typed: { unit: "million V/m", hint: "At the surface E = V / a, and the voltage is the same for both." },
          solution: ["At the surface of a ball E = V / a.", `With the same voltage and a radius ${n} times smaller, the field is ${n} times as strong.`, `${n} × ${num(E1)} = ${num(E1 * n)} million V/m.`],
          sense: E1 * n > 2.4 ? "Air breaks down at 3 million, so the small ball is close to a spark and the large one isn't." : "Air breaks down at 3 million, so both are still safe.",
          proof: () => (E1 * steep(0.01 / n)) / steep(0.01),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const toR = r.chance(0.5), [what, sizes] = r.pick([["The knob on top of a machine", [12, 15, 20, 25, 30, 40, 50]], ["A metal ball in a high-voltage lab", [20, 25, 30, 40, 50, 80, 100, 150]], ["The round end of a cable", [5, 6, 8, 10, 12, 15]], ["A round screw head in a power supply", [1, 2, 3, 5, 6, 8]]] as const), mm: number = r.pick(sizes), V = SPARK * mm * 1e-3;
          return toR ? {
            question: `${what} is kept at ${num(V)} volts in air. Air breaks down at 3 million V/m. What is the smallest radius the metal can have, in millimeters?`,
            right: { value: mm, why: `E = V / a has to stay under 3 × 10⁶, so a has to be at least ${num(V)} / (3 × 10⁶) = ${num(mm / 1000)} m.` },
            wrong: [
              { value: mm / 1000, why: "That's in meters. The question asks for millimeters.", mistake: "powers-of-ten", work: [`${num(V)} / (3 × 10⁶) = ${num(mm / 1000)} m`] },
              { value: SPARK / V, why: "The fraction is upside down. A higher voltage needs a larger ball.", mistake: "upside-down", work: [`3 × 10⁶ / ${below(V)} = ${num(SPARK / V)}`] },
              { value: 2 * mm, why: "That's the width of the ball. The radius is half of that.", mistake: "upside-down", work: [`2 × ${mm} = ${2 * mm} mm`] },
            ],
            typed: { unit: "mm", hint: "At the surface E = V / a. What a gives exactly 3 million V/m?" },
            solution: ["The field at the surface is E = V / a, and it can be at most 3 × 10⁶ V/m.", `So a = V / E = ${num(V)} / (3 × 10⁶) = ${num(mm / 1000)} m.`, `That's ${num(mm)} mm. Anything rounder is safe, and anything sharper glows or sparks.`],
            sense: "The rule of thumb is 3,000 volts for each millimeter of the radius.",
            proof: () => 1000 * solve((a) => SPARK - V * steep(a), 1e-5, 10),
          } : {
            question: `${what} has a radius of ${mm} mm. How many volts can it take in air before sparks begin, at about 3 million V/m?`,
            right: { value: V, why: `V = E a = 3 × 10⁶ × ${num(mm / 1000)} = ${num(V)} V.` },
            wrong: [
              { value: V * 1000, why: "You left the radius in millimeters. It has to be in meters.", mistake: "powers-of-ten", work: [`3 × 10⁶ × ${mm} = ${num(V * 1000)}`] },
              { value: SPARK, why: "Those are volts per meter. The ball's voltage drops off within a few of its radii, so it takes much less.", mistake: "field-or-voltage", work: ["3 million V"] },
              { value: SPARK / (mm / 1000), why: "You divided. But a larger ball can take more volts, not fewer.", mistake: "upside-down", work: [`3 × 10⁶ / ${below(mm / 1000)} = ${num(SPARK / (mm / 1000))}`] },
            ],
            typed: { unit: "V", hint: "At the surface E = V / a. Solve it for V, with the radius in meters." },
            solution: ["The field is strongest right at the surface, E = V / a.", "It can go up to 3 × 10⁶ V/m.", `V = E a = 3 × 10⁶ × ${num(mm / 1000)} = ${num(V)} V.`],
            sense: "The rule of thumb is 3,000 volts for each millimeter of the radius.",
            proof: () => SPARK / steep(mm / 1000),
          };
        }
        const nm = r.pick([20, 25, 30, 40, 50, 60, 80, 100, 150, 200]), far = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), M = (far * 1e-2) / (nm * 1e-9), atoms = r.pick([0.25, 0.27, 0.3, 0.4, 0.5]);
        if (kind === 1) return {
          question: `A needle has a round tip with a radius of ${nm} nanometers (10⁻⁹ m). The glowing screen is ${far} cm away. By how many million times is the picture magnified?`,
          right: { value: M / 1e6, why: `Divide the screen distance by the tip radius: ${num(far / 100)} / ${below(nm * 1e-9)} = ${num(M, 4)}.` },
          wrong: [
            { value: M / 1e4, why: "You left the distance in centimeters. It has to be in meters, like the radius.", mistake: "powers-of-ten", work: [`${far} / ${below(nm * 1e-9)} = ${num(M * 100)}`] },
            { value: (M / 1e6) ** 2 , why: "That's how much larger an area gets. Magnification is about lengths.", mistake: "grows-evenly", work: [`${num(M / 1e6, 4)}² = ${num((M / 1e6) ** 2)}`] },
            { value: M / 2e6, why: "You used the width of the tip. The lines spread from its center, so it's the radius that counts.", mistake: "upside-down", work: [`${num(far / 100)} / ${below(2 * nm * 1e-9)} = ${num(M / 2, 4)}`] },
          ],
          typed: { unit: "million", hint: "Put both lengths in meters. Then divide the distance of the screen by the radius of the tip." },
          solution: ["The field lines leave the tip straight out, like spokes from the hub of a wheel. So everything grows in step with the distance from the center of the tip.", `The screen is ${far} cm = ${num(far / 100)} m away, and the tip has a radius of ${nm} nm = ${num(nm * 1e-9)} m.`, `Magnification = ${num(far / 100)} / ${below(nm * 1e-9)} = ${num(M, 4)}, or ${num(M / 1e6)} million times.`],
          sense: `Two atoms ${num(0.3)} nm apart then land ${num(0.3e-6 * M)} mm apart. ${0.3e-6 * M >= 0.2 ? "You can see that with your own eyes." : "That's hard to see with your own eyes. A finer tip would help."}`,
          proof: () => { const spoke = 0.001; return (Math.tan(spoke) * far * 1e-2) / (Math.tan(spoke) * nm * 1e-9) / 1e6; },
        };
        const mmOn = atoms * 1e-6 * M;
        return {
          question: `The round tip of a needle has a radius of ${nm} nm. Two atoms on it are ${num(atoms)} nm apart. How far apart are their bright dots on a screen ${far} cm away, in millimeters?`,
          right: { value: mmOn, why: `The magnification is ${num(far / 100)} / ${below(nm * 1e-9)} = ${num(M, 4)}. Times ${num(atoms)} nm, that's ${num(mmOn)} mm.` },
          wrong: [
            { value: M / 1e6, why: "That's the magnification, in millions. Multiply it by the distance between the atoms.", mistake: "stopped-early", work: [`${num(far / 100)} / ${below(nm * 1e-9)} = ${num(M, 4)}`] },
            { value: mmOn / 1000, why: "That's in meters. The question asks for millimeters.", mistake: "powers-of-ten", work: [`${num(atoms * 1e-9)} × ${num(M, 4)} = ${num(mmOn / 1000)} m`] },
            { value: mmOn / 2, why: "You used the width of the tip. The lines spread from its center, so it's the radius that counts.", mistake: "upside-down", work: [`Magnification ${num(M / 2, 4)}`] },
          ],
          typed: { unit: "mm", hint: "First find the magnification, the distance of the screen over the radius of the tip. Then multiply." },
          solution: [`Magnification: ${num(far / 100)} / ${below(nm * 1e-9)} = ${num(M, 4)}.`, `The atoms are ${num(atoms)} nm = ${num(atoms * 1e-9)} m apart.`, `On the screen that's ${num(atoms * 1e-9)} × ${num(M, 4)} = ${num(mmOn / 1000)} m, or ${num(mmOn)} mm.`],
          sense: mmOn >= 0.2 ? "That's wide enough to see with the naked eye, even though these are single atoms." : "That's hard to see with the naked eye. A finer tip would help.",
          proof: () => { const angle = (atoms * 1e-9) / (nm * 1e-9); return angle * far * 1e-2 * 1000; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [R, a] = r.pick([[10, 2], [10, 5], [15, 5], [20, 5], [12, 4], [20, 10], [9, 3], [8, 2], [12, 3], [15, 3], [16, 4], [6, 2], [18, 6]] as const), nC = r.pick([20, 30, 40, 50, 60, 80, 100, 120, 150, 200]), small = (nC * a) / (R + a), E = (K * small * 1e-9) / (a * 0.01) ** 2;
        if (E > 2.9e6) return null;
        const shared = (part: number) => (K * nC * part * 1e-9) / (a * 0.01) ** 2 / 1000;
        return {
          question: `A metal ball with a radius of ${R} cm carries ${nC} nC. You connect it with a long thin wire to a second metal ball, far away, with a radius of ${a} cm and no charge. How strong is the field at the surface of the small ball then, in thousands of volts per meter? Use k = 9 × 10⁹.`,
          right: { value: E / 1000, why: `At the same voltage, the charges go as the radii, so the small ball gets ${nC} × ${a} / (${R} + ${a}) = ${num(small, 4)} nC. Its field is k q / a² = ${num(E)} V/m.` },
          wrong: [
            { value: shared(0.5), why: "You gave each ball half of the charge. But it's the voltages that become equal, and the small ball needs less charge for that.", mistake: "strong-means-much", work: [`${nC} / 2 = ${num(nC / 2)} nC`, `k q / a² = ${num(shared(0.5) * 1000)} V/m`] },
            { value: shared(1), why: "You put all the charge on the small ball. But it only gets a share, and the smaller ball gets the smaller share.", mistake: "strong-means-much", work: [`9 × 10⁹ × ${num(nC * 1e-9)} / ${below(a / 100)}² = ${num(shared(1) * 1000)} V/m`] },
            { value: (E / 1000) * (a / R), why: "That's the field at the large ball. At the same voltage the small one has the stronger field.", mistake: "upside-down", work: [`V / ${below(R / 100)} m = ${num((E * a) / R)} V/m`] },
            { value: (E * a) / 100 / 1000, why: "That's the voltage of the balls, in thousands of volts. Divide it by the small radius to get the field.", mistake: "field-or-voltage", work: [`k q / a = ${num((E * a) / 100)} V`] },
          ],
          typed: { unit: "thousand V/m", hint: "Charge flows until both balls are at the same voltage, k q / a. How do they share the charge then?" },
          solution: [
            "The wire makes the two balls one piece of metal, so charge flows until both are at the same voltage, k q / a.",
            `So the charges go as the radii, ${R} to ${a}. The small ball gets ${a} of ${R + a} parts: ${nC} × ${a} / ${R + a} = ${num(small, 4)} nC.`,
            `The field at its surface is 9 × 10⁹ × ${num(small * 1e-9, 4)} / ${below(a / 100)}² = ${num(E)} V/m, or ${num(E / 1000)} thousand.`,
          ],
          sense: `At the large ball it's ${num(R / a)} times weaker, even though that one has most of the charge.`,
          proof: () => { const q = solve((x) => x / a - (nC - x) / R, 0, nC); return ((K * q * 1e-9) / (a * 0.01)) * steep(a * 0.01) / 1000; },
        };
      }
      if (kind === 1) {
        const nm = r.pick([20, 25, 30, 40, 50, 60, 80, 100]), far = r.pick([5, 6, 8, 10, 12]), G = r.pick([20, 25, 30, 35, 40, 45, 50]), V = G * nm, atoms = r.pick([0.25, 0.3, 0.4]), mmOn = (atoms * 1e-9 * far * 1e-2 * 1000) / (nm * 1e-9);
        if (V < 400 || V > 4000) return null;
        return {
          question: `On a screen ${far} cm away from a needle, the dots of two atoms are ${num(mmOn, 4)} mm apart. In the metal these atoms are ${num(atoms)} nm apart. The needle is at ${num(V)} volts. How strong is the field at its round tip, in billions of volts per meter?`,
          right: { value: G, why: `The magnification is ${num(mmOn, 4)} mm / ${below(atoms)} nm = ${num((mmOn * 1e6) / atoms, 4)}, so the tip has a radius of ${num(nm)} nm. Then E = V / a = ${num(G * 1e9)} V/m.` },
          wrong: [
            { value: nm, why: "That's the radius of the tip in nanometers. There's one step left: E = V / a.", mistake: "stopped-early", work: [`a = ${num(far / 100)} / ${below((mmOn * 1e6) / atoms, 4)} = ${num(nm * 1e-9)} m`] },
            { value: V * nm, why: "You multiplied the voltage by the radius. But a finer tip has the stronger field, so divide.", mistake: "upside-down", work: [`${num(V)} × ${nm} = ${num(V * nm)}`] },
            { value: G / 2, why: "You used the width of the tip. In E = V / a, a is the radius.", mistake: "upside-down", work: [`${num(V)} / ${below(2 * nm * 1e-9)} = ${num(G * 5e8)}`] },
          ],
          typed: { unit: "billion V/m", hint: "The dots give you the magnification, and that gives you the radius of the tip. Then use E = V / a." },
          solution: [
            `The dots are ${num(mmOn, 4)} mm apart and the atoms ${num(atoms)} nm, so the magnification is ${num(mmOn * 1e-3, 4)} / ${below(atoms * 1e-9)} = ${num((mmOn * 1e6) / atoms, 4)}.`,
            `The magnification is the distance of the screen over the radius of the tip, so the radius is ${num(far / 100)} / ${below((mmOn * 1e6) / atoms, 4)} = ${num(nm * 1e-9)} m.`,
            `At the tip E = V / a = ${num(V)} / ${below(nm * 1e-9)} = ${num(G * 1e9)} V/m, or ${num(G)} billion.`,
          ],
          sense: "Air could never withstand that, so there has to be a vacuum. A real needle gets thicker behind its tip, which makes the field several times weaker than for a ball on its own.",
          proof: () => (V * steep((far * 1e-2 * atoms * 1e-9) / (mmOn * 1e-3))) / 1e9,
        };
      }
      const cm = r.pick([1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), Q = (SPARK * (cm * 0.01) ** 2) / K, big = Q >= 1e-6, unit = big ? "µC" : "nC", value = Q * (big ? 1e6 : 1e9);
      return {
        question: `You charge a metal ball with a radius of ${num(cm)} cm in air until it's about to spark, at 3 million V/m. How much charge does it have then, in ${big ? "millionths" : "billionths"} of a coulomb? Use k = 9 × 10⁹.`,
        right: { value, why: `E = k Q / a², so Q = E a² / k = 3 × 10⁶ × ${num(cm / 100)}² / (9 × 10⁹) = ${num(Q)} C.` },
        wrong: [
          { value: (value * 100) / cm, why: "You used V = k Q / a, with the 3 million as the voltage. But that's a field, in volts per meter.", mistake: "field-or-voltage", work: [`3 × 10⁶ × ${num(cm / 100)} / (9 × 10⁹) = ${num((Q * 100) / cm)} C`] },
          { value: value * 4, why: "You used the width of the ball. In E = k Q / a², a is the radius.", mistake: "upside-down", work: [`3 × 10⁶ × ${num(cm / 50)}² / (9 × 10⁹) = ${num(Q * 4)} C`] },
          { value: value * 1e4, why: "You left the radius in centimeters. Because it's squared, that makes a factor of 10,000.", mistake: "powers-of-ten", work: [`3 × 10⁶ × ${num(cm)}² / (9 × 10⁹) = ${num(Q * 1e4)}`] },
        ],
        typed: { unit, hint: "There are two ways. Use E = k Q / a² directly, or first find the voltage V = E a and then Q = V a / k." },
        solution: ["The field at the surface is E = k Q / a², or V / a.", `At the limit the voltage is V = E a = 3 × 10⁶ × ${num(cm / 100)} = ${num(SPARK * cm * 0.01)} V.`, `The charge that makes this voltage is Q = V a / k = ${num(SPARK * cm * 0.01)} × ${num(cm / 100)} / (9 × 10⁹) = ${num(Q)} C, or ${num(value)} ${big ? "millionths" : "billionths"}.`],
        sense: "Twice the radius means twice the voltage and four times the charge.",
        proof: () => solve((q) => (K * q * steep(cm / 100)) / (cm / 100) - SPARK, 0, 1) * (big ? 1e6 : 1e9),
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "dipoles", mistakes, ideas,
  questions: {
    // A dipole's field is 80 units at 1 m. It fades as distance cubed. How strong is it at 2 m?
    s7vtur: {
      idea: "dipole-field", level: 1,
      typed: [
        { value: 20, why: "You used the inverse square law of a single charge. A pair has one more r on the bottom.", mistake: "fades-like-one", work: ["80 / 2² = 20"] },
        { value: 40, why: "You let it fade in step with the distance, but it fades as the cube.", mistake: "grows-evenly", work: ["80 / 2 = 40"] },
        { value: 640, why: "You multiplied. Farther away the field has to be weaker.", mistake: "upside-down", work: ["80 × 8 = 640"] },
        { value: 13.33, why: "You took 2 three times and added. Cubed means you multiply: 2 × 2 × 2 = 8.", mistake: "upside-down", work: ["2 + 2 + 2 = 6", "80 / 6 = 13.3"] },
      ],
      solution: ["2 m is twice as far as 1 m.", "The field of a dipole goes as 1/r³, so it gets 2 × 2 × 2 = 8 times weaker.", "80 / 8 = 10 units."],
      sense: "A single charge would still have 20 units there. The pair has less, because from farther away its two halves cancel better.",
    },
    // The dipole moment of water is 6.2 × 10⁻³⁰ coulomb meters.
    "1we7mwx": {
      idea: "dipole-moment", level: 2,
      typed: [
        { value: 3.875, why: "The digits are right, but 10⁻³⁰ / 10⁻¹⁹ is 10⁻¹¹ m, and that's 10 picometers.", mistake: "powers-of-ten", work: ["6.2 / 1.6 = 3.875"] },
        { value: 19.4, why: "You counted the charge at both ends. In p = q d, q is the charge at one end.", mistake: "upside-down", work: ["2 × 1.6 = 3.2", "6.2 × 10⁻³⁰ / (3.2 × 10⁻¹⁹) = 1.94 × 10⁻¹¹ m"] },
        { value: 25.8, why: "The fraction is upside down. To be left with meters, you have to divide coulomb meters by coulombs.", mistake: "upside-down", work: ["1.6 / 6.2 = 0.258"] },
      ],
      solution: ["For two opposite charges p = q d, so the gap is d = p / q.", "Digits: 6.2 / 1.6 = 3.875. Powers of ten: 10⁻³⁰ / 10⁻¹⁹ = 10⁻¹¹.", "So d = 3.875 × 10⁻¹¹ m. One picometer is 10⁻¹² m, so that's 38.75 pm."],
      sense: "The oxygen and a hydrogen in water are 96 pm apart. The gap is shorter, as it should be, because the electrons have only shifted part of the way.",
    },
    // Why does salt dissolve in water but not in cooking oil?
    p2z6k3: {
      idea: "neutral-pulled", level: 2, options: [{ mistake: "neutral-means-nothing" }, null, { mistake: "neutral-means-nothing" }],
      solution: ["A salt crystal is held together by the pull between its plus and minus ions. To take an ion out, something else has to pull on it nearly as hard.", "A water molecule has a minus side, the oxygen, and a plus side, the hydrogens. It turns the right side toward the ion and holds on. Several molecules together can make up for the pull of the crystal.", "Oil molecules have hardly any charge on their ends, so they can't grip the ions, and the salt stays as it is."],
      sense: "Sugar dissolves in water for a similar reason: its molecules have small plus and minus ends all over. Wax has none, so it doesn't dissolve.",
    },
    // A rubbed comb carries minus charge and lifts bits of neutral paper.
    "152cdpv": {
      idea: "neutral-pulled", level: 1, options: [{ mistake: "other-changes-too" }, null, { mistake: "neutral-means-nothing" }],
      solution: ["The paper is neutral, but the electrons in it can shift a little.", "Near a minus comb they shift away, so the near side is left plus. Near a plus comb they shift toward it, so the near side is minus.", "Both times the near side has the opposite sign, and the field is stronger there. So its pull beats the push on the far side, and the paper is lifted."],
      sense: "That's why a pull on a neutral thing never tells you the sign of a charge.",
    },
    // A metal ball the size of a pea sits in an even field.
    hrcqv7: {
      idea: "ball-in-field", level: 2, options: [{ mistake: "other-changes-too", work: ["p = 4π ε₀ a³ E₀ grows with a³"] }, { mistake: "other-changes-too", work: ["Less sharply curved, so a weaker field"] }, null],
      solution: ["The field at an end is the old field plus the field of the ball's dipole.", "The dipole is p = a³ E₀ / k, so it grows as the cube of the radius.", "At its end a dipole makes 2 k p / r³, and at the surface r is a. Put p in, and you get 2 a³ E₀ / a³ = 2 E₀. The radius cancels.", "With the old field that makes 3 E₀, for a pea and for a melon."],
      sense: "Think of enlarging a photo. All the lengths grow together, and the picture still shows the same thing.",
    },
    // Some charged pieces of metal stand around in empty space.
    b5zvey: {
      idea: "average-rule", level: 2, options: [{ mistake: "empty-has-no-rule" }, null, { mistake: "empty-has-no-rule" }],
      solution: ["Take any spot between the pieces and draw a small ball around it, with no charge in it.", "Then as much field goes out through its surface as comes in, and the voltage at the center is the average over the surface.", "An average can't be higher than all the values that go into it. So the center can never be higher than everything around it."],
      sense: "Between two equal minus charges there does seem to be a peak. But it's only a peak along the line between them. Off to the side, the voltage rises.",
    },
    // A charge of 2 millionths of a coulomb is held 10 cm in front of a large metal plate.
    u45r4o: {
      idea: "image-charge", level: 1,
      typed: [
        { value: 3.6, why: "You used the 10 cm to the plate. The image is as far behind the plate as the charge is in front, so the two are 20 cm apart.", mistake: "distance-to-metal", work: ["9 × 10⁹ × 4 × 10⁻¹² / 0.1² = 3.6 N"] },
        { value: 1.8, why: "You doubled the distance but didn't square the 2. The force goes as 1/r².", mistake: "grows-evenly", work: ["3.6 / 2 = 1.8 N"] },
        { value: 0.18, why: "You divided by the distance once, not by its square.", mistake: "grows-evenly", work: ["9 × 10⁹ × 4 × 10⁻¹² / 0.2 = 0.18"] },
        { value: 0.45, why: "You put the 2 in only once. But the charge has one and its image has another, so it's 2 × 2 = 4, which makes 4 × 10⁻¹².", mistake: "part-left-out", work: ["9 × 10⁹ × 2 × 10⁻¹² / 0.04 = 0.45 N"] },
      ],
      solution: ["The charge in the plate acts like a single charge of −2 millionths of a coulomb, 10 cm behind the surface.", "So the charge and its image are 10 + 10 = 20 cm apart, or 0.2 m.", "F = k q² / r² = 9 × 10⁹ × (2 × 10⁻⁶)² / 0.2² = 0.036 / 0.04 = 0.9 N, toward the plate."],
      sense: "That's the weight of about 90 grams. And it's a pull for either sign of charge, because the image always has the opposite sign.",
    },
    // A charge is 10 cm from the center of a grounded metal ball of radius 6 cm.
    "10q5fo0": {
      idea: "image-charge", level: 1,
      typed: [
        { value: 2, why: "You put the image as far behind the surface as the charge is in front. That works for a flat mirror, not for a round one.", mistake: "other-changes-too", work: ["10 − 6 = 4 cm in front, so 4 cm behind the surface", "6 − 4 = 2 cm from the center"] },
        { value: 0.6, why: "That's the size of the image as a fraction of the charge, a/b. Its position is a²/b.", mistake: "stopped-early", work: ["6 / 10 = 0.6"] },
        { value: 16.7, why: "You swapped the two. That would be outside the ball, but the image is inside.", mistake: "upside-down", work: ["10² / 6 = 16.7 cm"] },
        { value: 2.4, why: "That's how deep the image is below the surface. The question asks for its distance from the center.", mistake: "stopped-early", work: ["6 − 3.6 = 2.4 cm"] },
      ],
      solution: ["The image in a ball is on the line from the center to the charge, at a distance a²/b from the center.", "Here a is the radius, 6 cm, and b is the distance to the charge, 10 cm.", "a²/b = 36 / 10 = 3.6 cm."],
      sense: "It has to be less than 6 cm, because the image is inside the ball. Check it at the nearest point of the surface: it's 4 cm from the charge and 2.4 cm from the image, a ratio of 0.6. So an image with 0.6 of the charge cancels there.",
    },
    // Two plates of 0.1 m² are 1 mm apart in air.
    unsof8: {
      idea: "capacitor", level: 2,
      typed: [
        { value: 0.885, why: "You left the gap in millimeters. It has to be 0.001 m, because ε₀ and the area are in meters.", mistake: "powers-of-ten", work: ["8.85 × 10⁻¹² × 0.1 / 1 = 8.85 × 10⁻¹³ F"] },
        { value: 1770, why: "You counted the area of both plates. A is the area of just one.", mistake: "upside-down", work: ["2 × 0.1 = 0.2 m²"] },
        { value: 88500, why: "You divided by the area, 0.1 m², but you have to multiply by it.", mistake: "upside-down", work: ["8.85 × 10⁻¹² / (0.1 × 0.001) = 8.85 × 10⁻⁸ F"] },
      ],
      solution: ["The capacitance of two flat plates is C = ε₀ A / d.", "The area is 0.1 m², and the gap is 1 mm = 0.001 m.", "C = 8.85 × 10⁻¹² × 0.1 / 0.001 = 8.85 × 10⁻¹⁰ F.", "One picofarad is 10⁻¹² F, so that's 885 pF."],
      sense: "Picofarads and nanofarads are the normal size for plates you can hold in your hands.",
    },
    // Why do lightning rods stick up as thin metal spikes?
    a3h07r: {
      idea: "sharp-points", level: 2, options: [{ mistake: "strong-means-much" }, { mistake: "strong-means-much" }, null],
      solution: ["The rod and the ground are connected, so they're at one voltage. But high up, under a thundercloud, the air is at a very different one. Around a thin tip this whole difference has to fit into a short distance.", "So the field is strongest around the top of the rod, and that's where the air breaks down first. The spark that meets the lightning starts there.", "The current then runs down the thick wire into the ground instead of through the roof."],
      sense: "The rod doesn't need a large charge, and it doesn't empty the cloud. It only has to be the easiest place for the lightning to go.",
    },
    // A needle has a tip with a radius of 50 nanometers.
    m4amlm: {
      idea: "sharp-points", level: 2,
      typed: [
        { value: 200, why: "You left the 10 cm in centimeters. It's 0.1 m.", mistake: "powers-of-ten", work: ["10 / (5 × 10⁻⁸) = 2 × 10⁸"] },
        { value: 1, why: "You used the width of the tip. The lines spread from its center, so it's the radius that counts.", mistake: "upside-down", work: ["0.1 / (10 × 10⁻⁸) = 1,000,000"] },
        { value: 4, why: "That's how much larger an area gets. Magnification is about lengths.", mistake: "grows-evenly", work: ["2 × 2 = 4"] },
        { value: 0.2, why: "You lost a power of ten: 50 × 10⁻⁹ is 5 × 10⁻⁸.", mistake: "powers-of-ten", work: ["0.1 / (5 × 10⁻⁷) = 200,000"] },
      ],
      solution: ["The electrons fly straight out from the round tip, like spokes from the hub of a wheel. So every distance grows in step with the distance from the center of the tip.", "The screen is 10 cm = 0.1 m away. The tip has a radius of 50 nm = 5 × 10⁻⁸ m.", "0.1 / (5 × 10⁻⁸) = 2,000,000, so 2 million times."],
      sense: "A light microscope magnifies about two thousand times. This needle does a thousand times better, without any lens.",
    },
  },
};
