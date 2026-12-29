/** The coach for "Pairs of charges". See README.md in the folder above. */
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE } from "../write";

const mistakes: Mistake[] = [
  {
    id: "neutral-means-nothing", habit: "names", name: "Neutral means no electric force",
    thinking: "Plus and minus add up to zero, so electricity seems to be out of the game. Then nothing should happen, or there must be some other reason, such as how thick, heavy or sticky a thing is.",
    why: [
      "Rub a balloon on your hair and press it against a painted wall. It hangs there for minutes. The wall is neutral, and so is the paper that a comb lifts.",
      "Adding up to zero tells you how much there is, not where it sits. Two children of the same weight balance a seesaw only if they also sit equally far out. In a neutral thing the plus can sit on one side and the minus on the other, and the nearer one is felt more.",
    ],
    fix: "After \"is it neutral?\" ask a second question: where do the plus and the minus sit?",
    always: "Neutral says how much. Ask where it sits as well.",
  },
  {
    id: "fades-like-one", habit: "limits", name: "Used the rule of a single charge",
    thinking: "The inverse square belongs to electricity from the first lesson on, and for one single charge it is right. So the rule of a single charge went into your sum here as well. But a pair of charges, or a piece of metal, has a rule of its own.",
    why: [
      "Take a pair with a gap of 1. From far away the two almost cancel. At distance 10 the pushes are 1/9.5² and 1/10.5², and they differ by 0.00201. At distance 20 they differ by 0.00025. That is an eighth, not a quarter. Each push gets weaker, and the two also get more alike.",
      "Other shapes have other rules. Between two wide plates the field does not fade at all. And of two metal balls at the same voltage, the one half as wide has twice the field, not four times.",
    ],
    fix: "One charge: voltage 1/r, field 1/r². A pair: voltage 1/r², field 1/r³. Between two wide plates: the same field everywhere.",
    always: "Ask what makes the field before you square anything.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Used the wrong power",
    thinking: "There is a power in this rule, such as a square or a cube, and another one went into your sum. Most often it is no power at all: twice as much of one thing, so twice as much of the other, or half. That is right so often that it comes by itself.",
    why: [
      "A pizza twice as wide is as much as four pizzas, and a ball of dough twice as wide is as much as eight.",
      "This lesson is full of such powers. At a given voltage the field at the skin of a ball goes with 1/a, the pull of an image with 1/h², the field of a dipole with 1/r³, and the dipole of a metal ball with a³. So \"twice\" tells you nothing until you know the power.",
    ],
    fix: "Look up the power in the rule first. Then multiply that many times.",
    always: "First ask which power, then double.",
  },
  {
    id: "angle-left-out", habit: "part", name: "Forgot from which side you look",
    thinking: "One of the values of a dipole is easy to remember, and you used it as if it held all around: the full value of the tip at the side, or the other way around. For a single charge every side is indeed the same.",
    why: [
      "Walk around a dipole at a fixed distance. In front of the plus end the voltage is above zero, behind the minus end it is below zero. So on the way it has to pass through zero. That happens right at the side, where both charges are equally far from you.",
      "The field does not go to zero on that walk. But at the side it is only half as strong as at the tip, and it points another way.",
    ],
    fix: "Draw the arrow of the dipole and the line from it to you. The angle between them is θ. Then use the rule with θ in it.",
    always: "With a dipole ask two things: how far, and at which angle.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "Two bonds, two dipoles, two parts of a field. So you added the sizes, as you would add two weights. With arrows that point the same way that even works.",
    why: [
      "Two dogs pull at your two hands, each with 100 N. If they run side by side, you feel 200 N. If they run in opposite directions, the two pulls cancel. At a right angle you are pulled with 141 N.",
      "Carbon dioxide shows it in nature. Each of its two bonds is a dipole. They point in opposite directions, and the whole molecule is no dipole at all.",
    ],
    fix: "Draw the arrows tip to tail. Add only the parts that point the same way, or use Pythagoras at a right angle.",
    always: "Before you add two arrows, look at the angle between them.",
  },
  {
    id: "field-or-voltage", habit: "names", name: "Mixed up field and voltage",
    thinking: "Field and voltage come from the same charges, and their formulas look alike. So it is easy to work out one and give it the name of the other, or to use the rule of one for the other.",
    why: [
      "A bird sits on a wire at 10,000 volts and nothing happens to it. Between its two feet there is hardly any difference. The voltage is high, and the field along the wire is as good as zero.",
      "The voltage says how high you are. The field says how steep it is there, in volts for each meter. So on the way from the voltage to the field one more length goes below: 1/r becomes 1/r², and for a dipole 1/r² becomes 1/r³.",
    ],
    fix: "Look at the unit you want. Volts: take the rule of the voltage. Volts per meter: take the rule of the field.",
    always: "Volts say how high, volts per meter say how steep.",
  },
  {
    id: "strong-is-enough", habit: "cause", name: "A strong field is enough to pull",
    thinking: "A strong field pushes hard on a charge. So it seems that it must drag a dipole or a neutral thing along as well, the stronger the better.",
    why: [
      "Two people pull at the ends of a rope, equally hard, one to the left and one to the right. The rope goes nowhere, however strong they are. A dipole in an even field is such a rope: the field pulls its plus end one way and its minus end just as hard the other way.",
      "Only when one side pulls a little harder does the rope move. So what counts is how much the field changes from one end to the other, not how strong it is.",
    ],
    fix: "Write down the force on each end, and subtract. What is left is p times the slope of the field.",
    always: "An even field turns a dipole. Only an uneven one pulls it.",
  },
  {
    id: "empty-has-no-rule", habit: "everyday", name: "Empty space has no rules",
    thinking: "Where there is no charge, there seems to be no rule either. So the voltage could have a peak there, or be one thing as well as another, if only the metal around it has a clever shape. And an answer that somebody only guessed seems to need another reason to be true.",
    why: [
      "Stretch a rubber sheet over a bent wire frame. In the middle nobody touches it, and still it cannot do as it likes. It never bulges up by itself, and to each frame belongs only one shape.",
      "The voltage in empty space is like that, in all three directions: at every point it is the average of what is around it. Take two equal minus charges. Halfway between them the voltage is highest along the line that joins them. But step sideways, away from both, and it rises further.",
    ],
    fix: "Use the rule of averages: the value in the middle of an empty ball is the average over its skin. An average is never the highest or the lowest.",
    always: "In empty space each voltage is the average of its surroundings.",
  },
  {
    id: "distance-to-metal", habit: "viewpoint", name: "Took the distance to the metal",
    thinking: "The charge is pulled toward the metal, and you know how far away the metal is. So that distance went into Coulomb's law. It is often the only one that the question mentions.",
    why: [
      "Stand 1 m in front of a mirror. Your twin in there is not 1 m away from you but 2 m: one to the glass, and one more behind it. The image of a charge sits just like that.",
      "Coulomb's law needs the distance between two charges. The charge in the metal does not sit in one spot. It is spread out, much of it far to the side, and so it pulls less than you would think. The image takes care of all that.",
    ],
    fix: "Draw the image first. Then measure from the charge to the image, never to the metal.",
    always: "Measure from the charge to its image, not to the metal.",
  },
  {
    id: "other-changes-too", habit: "part", name: "Let only one thing change",
    thinking: "Something was changed, and you followed that one thing correctly. But something else changes along with it, quietly, and you let that stay as it was.",
    why: [
      "Print a photo twice as large. The nose is twice as long. Has the person got a long nose? No, for everything else has grown as well. With a metal ball in an even field it is like that: its dipole grows, and you also stand farther from its middle.",
      "Or turn the charge of a comb around. Then the electrons in the paper shift the other way, too. Both signs change, and so the pull stays a pull.",
    ],
    fix: "Before you decide, write down everything that the change touches, one thing after the other.",
    always: "When one thing changes, ask what changes with it.",
  },
  {
    id: "part-left-out", habit: "part", name: "Counted only a part",
    thinking: "One thing stands out, and you worked with that. The other one is quiet and easy to pass over: the old field that is still there, a second image, one more charge, or the second part of a field.",
    why: [
      "Two lamps light a table in front of a mirror. The table gets light from four places: from each lamp, and from the image of each in the mirror. Leave one out, and your sum comes out too dark.",
      "With fields it is the same. A new charge does not take the place of what was there before. Everything adds up, each with its own direction.",
    ],
    fix: "List all the sources first: every charge, every image, and the field from outside. Then tick them off as you add.",
    always: "Count the sources first, then add all of them.",
  },
  {
    id: "strong-means-much", habit: "names", name: "Strong field, so much charge",
    thinking: "Something strong goes on at a point: a glow, a spark, a field of millions. So it seems that a lot of charge must sit there, or that a lot can run off through it.",
    why: [
      "Press your thumb on a cork board. Then press on a pin just as hard. The pin goes in. There is no more force than before, it is only packed onto a smaller spot. Charge on a sharp tip is like that.",
      "In numbers: join a ball with a radius of 10 cm and one of 1 cm by a long wire. The small ball has ten times the field at its skin, and only a tenth of the charge.",
    ],
    fix: "Keep two questions apart: how much charge is there, and how tightly is it packed?",
    always: "A point holds little charge, but tightly packed.",
  },
  {
    id: "powers-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "Here picometers meet meters, and millionths of a coulomb stand under a square. One small slip with a unit or a power of ten, and the digits are right but the size is not.",
    why: [
      "Take two plates 1 mm apart. Put 1 into the formula instead of 0.001, and the capacitance comes out a thousand times too small. All the digits are right, so nothing looks wrong.",
      "Squares are the worst trap. A plate of 10 cm by 10 cm has 0.1 × 0.1 = 0.01 m², not 0.1. And the square of 2 × 10⁻⁶ is 4 × 10⁻¹², because the power is doubled as well.",
    ],
    fix: "Turn everything into meters and coulombs first. Then do the digits and the powers of ten separately. Last, look which unit is asked for.",
    always: "Meters and coulombs first, powers of ten by themselves.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way. It took some work to get there, so it feels like the answer.",
    why: [
      "Say that a force is asked for, and you have found 3.6 cm, the place of an image. That is a length. No length can be a force, however well it was worked out.",
      "The place of the image is only the first half. The force also needs the size of the image and its distance from the charge.",
    ],
    fix: "Say what your number is, together with its unit. Then read the last sentence of the question again.",
    always: "Name your number, then read the last sentence again.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and the right idea. Then something was divided the wrong way around, multiplied instead of divided, counted twice, or put in the place of another.",
    why: [
      "Ask what must happen when one number gets huge. Plates with a huge area must hold more charge, and a huge gap must let them hold less. If your way says the opposite, it is turned over.",
      "The units tell as well. A dipole moment is coulombs times meters. Divide it by coulombs, and meters are left. Divide the other way around, and what you get is no length at all.",
    ],
    fix: "Before you trust a formula, ask in words: more of this gives more or less of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "sign-lost", habit: "direction", name: "Lost a sign or a direction",
    thinking: "The sizes are right, and a direction or a minus sign got lost on the way. That happens quickly, because in a text a push and a pull look just the same.",
    why: [
      "Be a small plus charge yourself, and stand in line with a plus and a minus charge. One pushes you away and the other pulls you in, so most of it cancels. If you add the two instead, a neutral pair would pull almost twice as hard as a single charge.",
      "Minus times minus matters, too. A charge of −1 at the place −2 adds +2 to the dipole moment, just as a charge of +1 at the place +2 does.",
    ],
    fix: "Choose which way is plus, and write a sign in front of every number before you add.",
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
    spot: "A dipole moment is given or asked for, or several charges stand close together and add up to zero.",
    teach: [
      "Think of a seesaw. A heavy child close to the middle does as much as a light one far out, because weight times distance counts. A dipole is measured in the same way: charge times gap, p = q d. Twice the charge at half the gap is the same dipole, and from far away nobody can tell the two apart.",
      "With several charges on a ruler, go one by one. Multiply each charge, with its sign, by the mark where it sits, and add. Take +3 at 2 cm, −1 at 5 cm and −2 at 0. That makes 6 − 5 + 0 = 1. The result is above zero, so the arrow points toward the larger marks.",
      "But first add up the charges alone. Here 3 − 1 − 2 = 0, so the lump is neutral, and the dipole is the first thing that is left of it from afar. If the total were not zero, the lump would look like one single charge from there, and the dipole would hardly matter.",
      "If the charges do not lie on one line, the pieces are arrows. In a water molecule each bond is an arrow from the oxygen to a hydrogen. What the two do sideways cancels. Only the parts along the middle line add up.",
    ],
    see: {
      demo: { widget: "dipolemap" },
      guess: "Set the radius of the ring to 1.4 and the gap to 0.1. At the tip you read 0.073. Now make the gap three times as wide, 0.3, with the same two charges. What will the strength at the tip be?",
      saw: "0.224, three times as much. From afar only charge × gap counts. Go on to a gap of 0.6, and you read 0.480, a little more than twice that. The gap is no longer small compared with the distance, so there the plain rule is a bit off.",
    },
    plan: [
      "Add up the charge first. If it is not zero, the lump looks like one charge from afar. If it is zero, go on.",
      "Two charges: p = q × gap. More on a line: add charge × place, each with its sign.",
      "Not on one line: draw an arrow for each piece, and add only what points the same way.",
      "Check the size. The charge of an electron is 1.6 × 10⁻¹⁹ C and an atom is about 10⁻¹⁰ m wide, so molecules have a few times 10⁻³⁰ C·m, up to some 10⁻²⁹.",
    ],
    say: {
      ask: "Water and carbon dioxide both have two bonds, and each bond has a plus end and a minus end. Why is only water a dipole?",
      points: ["Each bond is a small arrow from minus to plus", "In carbon dioxide the two arrows point in opposite directions", "In water they stand at an angle, so a part of them points the same way", "It is the shape that decides, not the bonds"],
      model: "Each bond is a little arrow from its minus end to its plus end. In carbon dioxide the three atoms stand in a row, so one arrow points left and the other points right, and they cancel. Water is bent. Its two arrows both lean to the side where the hydrogens are, and what they have in common there adds up. So the same kind of bonds gives a dipole or none, depending on the shape.",
    },
    step: "Any lump, seen from far away",
    before: { lesson: "vectors", what: "how to add arrows, and how to find the part of an arrow that lies along a line" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const Q = r.pick([10, 15, 20, 25, 30, 40]), d = r.pick([3, 4, 5, 6, 7, 8]), p = Q * d;
          return {
            question: `A storm cloud has +${Q} coulombs near its top and −${Q} coulombs near its bottom, ${d} km apart. How large is its dipole moment, in thousands of coulomb meters?`,
            right: { value: p, why: `p = q d = ${Q} × ${num(d * 1000)} = ${num(p * 1000)} C·m, which is ${num(p)} thousand.` },
            wrong: [
              { value: 2 * p, why: `You counted the charge at both ends. In p = q d the q is the charge at one end, here ${Q} C.`, mistake: "upside-down", work: [`2 × ${Q} = ${2 * Q} C`, `${2 * Q} × ${num(d * 1000)} = ${num(2 * p * 1000)}`] },
              { value: p * 1000, why: "That is in coulomb meters. The question asks for thousands of them.", mistake: "powers-of-ten", work: [`${Q} × ${num(d * 1000)} = ${num(p * 1000)} C·m`] },
              { value: Q / d, why: "You divided. But a wider gap makes the dipole stronger, not weaker.", mistake: "upside-down", work: [`${Q} / ${d} = ${num(Q / d)}`] },
            ],
            typed: { unit: "thousand C·m", hint: "p = q d, with the charge at one end and the gap in meters." },
            solution: ["The cloud has as much plus as minus, so in total it is neutral. What counts from afar is its dipole moment, p = q d.", `The charge at one end is ${Q} C, and the gap is ${d} km = ${num(d * 1000)} m.`, `p = ${Q} × ${num(d * 1000)} = ${num(p * 1000)} C·m, or ${num(p)} thousand.`],
            sense: "No molecule comes near that. A water molecule has 6.2 × 10⁻³⁰ C·m, because both its charge and its gap are tiny.",
            proof: () => seenFrom([[Q, 0, d / 2], [-Q, 0, -d / 2]], 90),
          };
        }
        const q = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), d = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), p = (q * d) / 100;
        const where = r.pick(["at the two ends of a thin glass rod", "on a plastic stick", "on a piece of foam", "on a thread"]);
        if (kind === 1) return {
          question: `Two small beads sit ${where}, ${d} cm apart. One carries +${q} nC and the other −${q} nC. (1 nC is a billionth of a coulomb.) What is their dipole moment, in nC·m?`,
          right: { value: p, why: `p = q d = ${q} nC × ${num(d / 100)} m = ${num(p)} nC·m.` },
          wrong: [
            { value: q * d, why: "You left the gap in centimeters. The unit asked for has meters in it.", mistake: "powers-of-ten", work: [`${q} × ${d} = ${q * d}`] },
            { value: 2 * p, why: `You counted both charges. The q in p = q d is the charge at one end.`, mistake: "upside-down", work: [`${2 * q} × ${num(d / 100)} = ${num(2 * p)}`] },
            { value: q / (d / 100), why: "You divided. A wider gap makes the dipole stronger, so it has to be multiplied.", mistake: "upside-down", work: [`${q} / ${below(d / 100)} = ${num((q * 100) / d)}`] },
          ],
          typed: { unit: "nC·m", hint: "p = q d. Take the charge of one bead, and the gap in meters." },
          solution: ["The two charges are equal and opposite, so p is the charge of one of them times the gap.", `The gap is ${d} cm = ${num(d / 100)} m.`, `p = ${q} × ${num(d / 100)} = ${num(p)} nC·m. The arrow points from the minus bead to the plus bead.`],
          sense: "From far away the two beads show nothing but this one number and the direction of the arrow.",
          proof: () => seenFrom([[q, d / 2, 0], [-q, -d / 2, 0]], 0) / 100,
        };
        const n = r.pick([2, 3, 4, 5]), wide = d * n, q2 = q * n;
        return {
          question: `Two beads with +${q2} nC and −${q2} nC are ${d} cm apart. You want to replace them by two other beads that are ${wide} cm apart, and nobody far away should notice. How much charge must one of the new beads carry?`,
          right: { value: q, why: `Far away only q × d shows. It stays ${q2} × ${d} = ${q2 * d}, so the new charge is ${q2 * d} / ${wide} = ${q} nC.` },
          wrong: [
            { value: q2, why: "The same charge with a wider gap would be a stronger dipole.", mistake: "other-changes-too", work: [`The charge stays ${q2} nC`] },
            { value: q2 * n, why: "You went the wrong way. The wider gap helps, so less charge is needed.", mistake: "upside-down", work: [`${q2} × ${n} = ${q2 * n}`] },
            { value: q2 / (n * n), why: "The gap comes in once, not squared. This is not Coulomb's law, but the size of a dipole.", mistake: "fades-like-one", work: [`${q2} / ${n}² = ${num(q2 / (n * n))}`] },
          ],
          typed: { unit: "nC", hint: "From far away a pair shows only the product of its charge and its gap." },
          solution: ["From far away all that can be seen of a pair is p = q d.", `At first it is ${q2} × ${d} = ${q2 * d}, in nC·cm.`, `The new pair must give the same: q × ${wide} = ${q2 * d}, so q = ${q} nC.`],
          sense: `The gap is ${n} times as wide, so the charge can be ${n} times smaller.`,
          proof: () => solve((x) => seenFrom([[x, wide / 2, 0], [-x, -wide / 2, 0]], 0) - seenFrom([[q2, d / 2, 0], [-q2, -d / 2, 0]], 0), 0, 1000),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind < 2) {
          const [name, p, L] = r.pick(TWO_ATOMS), gap = (p / 1.6) * 10, share = (gap / L) * 100;
          if (kind === 0) return {
            question: `A molecule of ${name} has a dipole moment of ${num(p)} × 10⁻³⁰ C·m. If it were one electron's charge, 1.6 × 10⁻¹⁹ C, at each end, how long would the gap be? Give it in picometers (10⁻¹² m).`,
            right: { value: gap, why: `d = p / q = ${num(p)} × 10⁻³⁰ / (1.6 × 10⁻¹⁹) = ${num(gap * 1e-12)} m, which is ${num(gap, 4)} pm.` },
            wrong: [
              { value: p / 1.6, why: "The digits are right. But 10⁻³⁰ / 10⁻¹⁹ is 10⁻¹¹ m, and one of those is 10 picometers.", mistake: "powers-of-ten", work: [`${num(p)} / 1.6 = ${num(p / 1.6, 4)}`] },
              { value: gap / 2, why: "You counted the charge at both ends. In p = q d the q is the charge at one end.", mistake: "upside-down", work: [`2 × 1.6 = 3.2`, `${num(p)} × 10⁻³⁰ / (3.2 × 10⁻¹⁹) = ${num((gap / 2) * 1e-12)} m`] },
              { value: (1.6 / p) * 100, why: "The fraction is upside down. Coulomb meters have to be divided by coulombs, so that meters are left.", mistake: "upside-down", work: [`1.6 / ${below(p)} = ${num(1.6 / p)}`] },
            ],
            typed: { unit: "pm", hint: "p = q d, so d = p / q. Do the digits and the powers of ten separately." },
            solution: ["p = q d, so the gap is d = p / q.", `Digits: ${num(p)} / 1.6 = ${num(p / 1.6, 4)}. Powers of ten: 10⁻³⁰ / 10⁻¹⁹ = 10⁻¹¹.`, `So d = ${num(p / 1.6, 4)} × 10⁻¹¹ m = ${num(gap, 4)} × 10⁻¹² m, or ${num(gap, 4)} pm.`],
            sense: `The two atoms are really ${L} pm apart. ${share > 60 ? "So the electron has moved over almost completely." : share > 30 ? "So the electron has moved over only in part." : "So the electrons have shifted only a little."}`,
            proof: () => solve((x) => seenFrom([[1.6, x / 200, 0], [-1.6, -x / 200, 0]], 0) - p / 10, 0, 1000),
          };
          return {
            question: `In a molecule of ${name} the two atoms are ${L} pm apart (1 pm is 10⁻¹² m), and its dipole moment is ${num(p)} × 10⁻³⁰ C·m. How much of one electron's charge, 1.6 × 10⁻¹⁹ C, has moved from one atom to the other? Give it in percent.`,
            right: { value: share, why: `A whole electron would make 1.6 × 10⁻¹⁹ × ${L} × 10⁻¹² = ${num(1.6 * L * 0.1, 4)} × 10⁻³⁰ C·m. The real ${num(p)} is ${num(share)} percent of that.` },
            wrong: [
              { value: gap, why: `That is the gap in picometers that a whole electron would need. Compare it with the real ${L} pm.`, mistake: "stopped-early", work: [`${num(p)} × 10⁻³⁰ / (1.6 × 10⁻¹⁹) = ${num(gap * 1e-12, 4)} m, or ${num(gap, 4)} pm`] },
              { value: share / 100, why: "That is the share as a plain number. In percent it is a hundred times as large.", mistake: "powers-of-ten", work: [`${num(gap, 4)} / ${L} = ${num(share / 100)}`] },
              { value: 10000 / share, why: "The fraction is upside down. No more than one whole electron moves over here, so it must be under 100 percent.", mistake: "upside-down", work: [`${num(1.6 * L * 0.1, 4)} / ${below(p)} = ${num(100 / share)}`] },
            ],
            typed: { unit: "%", hint: "How large would the dipole moment be if a whole electron had moved over? Compare the real one with that." },
            solution: [`Imagine first that one whole electron had moved over. Then p would be 1.6 × 10⁻¹⁹ × ${L} × 10⁻¹² = ${num(1.6 * L * 0.1, 4)} × 10⁻³⁰ C·m.`, `The real one is ${num(p)} × 10⁻³⁰ C·m.`, `The gap is the same, so the charge has the same share: ${num(p)} / ${below(1.6 * L * 0.1)} = ${num(share / 100)}, or ${num(share)} percent.`],
            sense: share > 60 ? "In such a molecule one atom really has given its electron away, or nearly so, as in a salt." : "Neither atom has given its electron away. The two share, and one of them holds on a little more tightly.",
            proof: () => solve((s) => seenFrom([[(1.6 * s) / 100, L / 200, 0], [(-1.6 * s) / 100, -L / 200, 0]], 0) - p / 10, 0, 300),
          };
        }
        const [x1, x2, x3] = r.some([0, 1, 2, 3, 4, 5, 6, 8, 10], 3).toSorted((a, b) => a - b), q1 = r.not(-6, 6, [0]), q2 = r.not(-6, 6, [0]), q3 = -q1 - q2, p = q1 * x1 + q2 * x2 + q3 * x3;
        if (q3 === 0 || Math.abs(p) < 2) return null;
        const parts = [[q1, x1], [q2, x2], [q3, x3]] as const, line = parts.map(([q, x], i) => `${i === 0 ? num(q * x) : q * x < 0 ? `− ${-q * x}` : `+ ${q * x}`}`).join(" ");
        const loud = parts.reduce((s, [q, x]) => s + Math.abs(q) * x, 0), last = q3 * x3;
        return {
          question: `Three small charged beads sit along a ruler: ${signed(q1)} nC at the mark ${x1} cm, ${signed(q2)} nC at ${x2} cm and ${signed(q3)} nC at ${x3} cm. What is the dipole moment of the three together, in nC·cm? Give it a minus sign if its arrow points toward the smaller marks.`,
          right: { value: p, why: `The charges add up to zero, so p is the sum of charge × place: ${line} = ${num(p)} nC·cm.` },
          wrong: [
            { value: -p, why: "The size is right, but the arrow points the other way. It goes from minus to plus.", mistake: "sign-lost", work: [`The arrow drawn from plus to minus: ${num(-p)}`] },
            { value: loud, why: "You left out the minus signs of the charges. Plus and minus work against each other here.", mistake: "sign-lost", work: [`${parts.map(([q, x]) => Math.abs(q) * x).join(" + ")} = ${loud}`] },
            { value: p - last, why: `The bead at ${x3} cm is missing. Every charge counts, each with its place.`, mistake: "part-left-out", work: [`${num(q1 * x1)} ${q2 * x2 < 0 ? "−" : "+"} ${Math.abs(q2 * x2)} = ${num(p - last)}`] },
          ],
          typed: { unit: "nC·cm", hint: "Do the charges add up to zero? Then multiply each one, with its sign, by its mark, and add." },
          solution: [
            `First the total charge: ${num(q1)} ${q2 < 0 ? "−" : "+"} ${Math.abs(q2)} ${q3 < 0 ? "−" : "+"} ${Math.abs(q3)} = 0. The lump is neutral, so the dipole moment is the first thing that is left from afar.`,
            `Now charge × place for each bead: ${parts.map(([q, x]) => `${inBrackets(q)} × ${x} = ${num(q * x)}`).join(", ")}.`,
            `Add them: ${line} = ${num(p)} nC·cm.`,
            `The number is ${p > 0 ? "above" : "below"} zero, so the arrow points toward the ${p > 0 ? "larger" : "smaller"} marks.`,
          ],
          sense: "Slide the ruler along by 1 cm, and every place changes by 1. The answer stays the same, because the charges add up to zero.",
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
        const beads = lump.map(([c, x], i) => `${signed(c)} nC at ${i === 0 ? "the mark " : ""}${x} cm`), seen = kind === 1 ? "a single charge" : "a dipole";
        return {
          question: `Some small charged beads sit along a ruler: ${beads.slice(0, -1).join(", ")} and ${beads[beads.length - 1]}. Far away, on the line of the ruler, they make a certain voltage. You go ${num(n)} times as far away. How many times weaker does it get?`,
          right: { value: n ** kind, why: kind === 3 ? `The charges add up to zero, and charge × place adds up to zero as well. So the voltage goes with 1/r³, and ${n}³ = ${num(n ** 3)}.` : kind === 2 ? `The charges add up to zero, but charge × place adds up to ${num(p)} nC·cm. So the lump is a dipole, its voltage goes with 1/r², and ${n}² = ${n * n}.` : `The charges add up to ${signed(total)} nC, not to zero. So from afar the lump is a single charge, and its voltage goes with 1/r.` },
          wrong: [
            { value: n ** (kind === 3 ? 2 : kind + 1), why: kind === 3 ? "The total is zero, so you took the lump for a dipole. But look one step further: its dipole moment is zero as well." : `That is how the field of ${seen} fades. The voltage has one r less below.`, mistake: kind === 3 ? "part-left-out" : "field-or-voltage", work: [`${n}${kind === 1 ? "²" : kind === 2 ? "³" : "²"} = ${num(n ** (kind === 3 ? 2 : kind + 1))}`] },
            kind === 1 ? { value: n ** 3, why: "That would be the field of a dipole. But these charges do not add up to zero, and what is left over beats everything else from afar.", mistake: "part-left-out", work: [`${n}³ = ${num(n ** 3)}`] } : { value: n, why: "That is the voltage of a single charge. But here the charges add up to zero, and from afar they cancel.", mistake: "fades-like-one", work: [`1/r, so ${n} times`] },
            ...(kind === 3 ? [{ value: n ** 4, why: "That is how its field fades. The voltage has one r less below.", mistake: "field-or-voltage", work: [`${n}⁴ = ${num(n ** 4)}`] }] : []),
          ],
          typed: { unit: "times", hint: "First add up the charges. If that is zero, add up charge × place. The first of the two that is not zero is what you see from afar." },
          solution: [
            `First the total charge: ${signs} = ${num(total)}. ${kind === 1 ? "It is not zero, so from afar the lump looks like one single charge." : "It is zero, so from afar the lump does not look like a single charge."}`,
            kind === 1 ? "If there is a dipole moment as well, its voltage fades more quickly. Far away only that of the total charge is left." : `Now charge × place: ${moment} = ${num(p)}. ${kind === 2 ? "That is not zero, so the lump is a dipole." : "That is zero, too. Two dipoles lie back to back and cancel."}`,
            `The voltage of ${kind === 1 ? "a single charge goes with 1/r" : kind === 2 ? "a dipole goes with 1/r²" : "what is left then has one more r below than a dipole, 1/r³"}. So ${num(n)} times as far makes it ${kind === 1 ? num(n) : `${n}${kind === 2 ? "²" : "³"} = ${num(n ** kind)}`} times weaker.`,
          ],
          sense: "Each time something cancels, one more r goes below. That is why neutral matter is so quiet from afar.",
          proof: () => { const from = (d: number) => lump.reduce((t, [c, x]) => t + c / (d - x), 0); return from(2e5) / from(2e5 * n); },
        };
      }
      if (r.chance(0.5)) {
        const [name, real, p] = r.pick(BENT), bond = Number((p / (2 * cos(real / 2))).toPrecision(2)), kind = r.int(0, 2), angle = kind === 0 ? real : r.pick([70, 80, 90, 100, 110, 120, 130, 140, 150].filter((a) => Math.abs(a - real) > 8)), whole = 2 * bond * cos(angle / 2);
        if (kind === 1) return {
          question: `The two bonds of a molecule of ${name} are alike and stand at an angle of ${real}° to each other. The whole molecule has a dipole moment of ${num(p)} × 10⁻³⁰ C·m. How strong is the dipole of one bond, in 10⁻³⁰ C·m?`,
          right: { value: p / (2 * cos(real / 2)), why: `Each bond points ${num(real / 2)}° away from the middle line, so ${num(p)} = 2 × bond × cos ${num(real / 2)}°. That gives ${num(p / (2 * cos(real / 2)))}.` },
          wrong: [
            { value: p / 2, why: "You halved the whole. That would do if both bonds pointed the same way. At an angle a part of each is lost, so the bonds must be stronger.", mistake: "arrows-as-numbers", work: [`${num(p)} / 2 = ${num(p / 2)}`] },
            { value: p / (2 * sin(real / 2)), why: "You used the sideways parts. Those point away from each other and cancel. The parts along the middle line add up.", mistake: "upside-down", work: [`${num(p)} / (2 × sin ${num(real / 2)}°) = ${num(p / (2 * sin(real / 2)))}`] },
            { value: p / cos(real / 2), why: "There are two bonds, and each brings its part.", mistake: "part-left-out", work: [`${num(p)} / cos ${num(real / 2)}° = ${num(p / cos(real / 2))}`] },
          ],
          typed: { unit: "× 10⁻³⁰ C·m", hint: `The arrow of the whole runs along the middle line between the bonds. How far does each bond lean away from it?` },
          solution: [`The two bonds are arrows with ${real}° between them. The middle line lies ${num(real / 2)}° from each.`, "Sideways they point in opposite directions, and that cancels.", `Along the middle line each brings bond × cos ${num(real / 2)}° = bond × ${num(cos(real / 2), 4)}. Two of them make ${num(p)}.`, `So bond = ${num(p)} / (2 × ${num(cos(real / 2), 4)}) = ${num(p / (2 * cos(real / 2)))}, in 10⁻³⁰ C·m.`],
          sense: "One bond is stronger than half of the whole, because a part of each is spent sideways.",
          proof: () => solve((b) => Math.hypot(b + b * cos(real), b * sin(real)) - p, 0, 100),
        };
        return {
          question: kind === 0
            ? `In a molecule of ${name} each of the two bonds is a dipole of ${num(bond)} × 10⁻³⁰ C·m, and there are ${real}° between them. How strong is the dipole of the whole molecule, in 10⁻³⁰ C·m?`
            : `In a molecule of ${name} each of the two bonds is a dipole of ${num(bond)} × 10⁻³⁰ C·m. In nature there are ${real}° between them. Suppose that there were ${angle}°. How strong would the dipole of the whole molecule be, in 10⁻³⁰ C·m?`,
          right: { value: whole, why: `Each bond leans ${num(angle / 2)}° away from the middle line, so along it they add up to 2 × ${num(bond)} × cos ${num(angle / 2)}° = ${num(whole)}.` },
          wrong: [
            { value: 2 * bond, why: "You added the two as if they pointed the same way. They stand at an angle, and what they do sideways cancels.", mistake: "arrows-as-numbers", work: [`${num(bond)} + ${num(bond)} = ${num(2 * bond)}`] },
            { value: 2 * bond * sin(angle / 2), why: "You took the sideways parts. Those point away from each other and cancel. The parts along the middle line are the ones that add up.", mistake: "upside-down", work: [`2 × ${num(bond)} × sin ${num(angle / 2)}° = ${num(2 * bond * sin(angle / 2))}`] },
            { value: bond * cos(angle / 2), why: "That is the part of one bond. There are two of them.", mistake: "part-left-out", work: [`${num(bond)} × cos ${num(angle / 2)}° = ${num(bond * cos(angle / 2))}`] },
          ],
          typed: { unit: "× 10⁻³⁰ C·m", hint: "Draw the middle line between the two bonds. How far does each bond lean away from it, and what part of it lies along that line?" },
          solution: [`Each bond is an arrow. The middle line between them lies ${num(angle / 2)}° from each.`, "Sideways the two arrows point in opposite directions, so that cancels.", `Along the middle line each brings ${num(bond)} × cos ${num(angle / 2)}° = ${num(bond)} × ${num(cos(angle / 2), 4)} = ${num(bond * cos(angle / 2))}.`, `Two of them make ${num(whole)}, in 10⁻³⁰ C·m.`],
          sense: kind === 0 ? "In a straight molecule, with 180° between the bonds, nothing at all would be left." : `${angle > real ? "The wider the angle, the less is left, and at 180° nothing at all." : "The narrower the angle, the better the two bonds work together."} The real molecule has about ${num(p)}.`,
          proof: () => Math.hypot(bond + bond * cos(angle), bond * sin(angle)),
        };
      }
      const [A, B, C] = r.pick(TRIPLES), xs = [1, 2, 3, 4, 5, 6].filter((n) => A % n === 0 && A / n <= 8), ys = [1, 2, 3, 4, 5, 6].filter((n) => B % n === 0 && B / n <= 8);
      if (!xs.length || !ys.length) return null;
      const x = r.pick(xs), y = r.pick(ys), q1 = A / x, q2 = B / y, sum = q1 + q2;
      return {
        question: `Three charged beads are glued to a board: −${sum} nC in the corner, +${q1} nC at ${x} cm to the right of it, and +${q2} nC at ${y} cm above it. How large is the dipole moment of the three together, in nC·cm?`,
        right: { value: C, why: `To the right it is ${q1} × ${x} = ${A}, upward ${q2} × ${y} = ${B}. At a right angle that makes √(${A}² + ${B}²) = ${C}.` },
        wrong: [
          { value: A + B, why: "You added the two pieces as if they pointed the same way. One points to the right and one points up.", mistake: "arrows-as-numbers", work: [`${A} + ${B} = ${A + B}`] },
          { value: sum * Math.hypot(x, y), why: `You put all the plus charge at one spot, ${x} cm across and ${y} cm up. But each bead has its own place, and each brings its own arrow.`, mistake: "upside-down", work: [`√(${x}² + ${y}²) = ${num(Math.hypot(x, y), 5)}`, `${sum} × ${num(Math.hypot(x, y), 5)} = ${num(sum * Math.hypot(x, y), 4)}`] },
          { value: Math.max(A, B), why: "That is only the larger of the two pieces. The other bead counts as well.", mistake: "part-left-out", work: [`The larger piece: ${Math.max(A, B)}`] },
          { value: C * C, why: "That is the square of the dipole moment. The root is still missing.", mistake: "stopped-early", work: [`${A}² + ${B}² = ${C * C}`] },
        ],
        typed: { unit: "nC·cm", hint: "Is the total charge zero? Then each plus bead brings an arrow: its charge times its place. Add the two arrows." },
        solution: [
          `The total is ${q1} + ${q2} − ${sum} = 0, so the lump is neutral. Measure all places from the corner. Then the bead in the corner adds nothing.`,
          `The bead on the right brings an arrow to the right: ${q1} × ${x} = ${A}. The one above brings an arrow upward: ${q2} × ${y} = ${B}.`,
          `They are at a right angle: ${A}² + ${B}² = ${C * C}, and the root is ${C} nC·cm.`,
        ],
        sense: "Measure from any other point of the board, and the same comes out, because the lump is neutral.",
        proof: () => { const lump = [[-sum, -1, -2], [q1, x - 1, -2], [q2, -1, y - 2]] as const; return Math.hypot(seenFrom([...lump], 0), seenFrom([...lump], 90)); },
      };
    },
  },
  {
    id: "dipole-field", name: "How a dipole's field fades and turns",
    spot: "A dipole is looked at from another distance or from another side, and its voltage, its field or its pull on a charge is asked for.",
    teach: [
      "Put a tap and a drain side by side in a large pool. Far away you feel hardly any stream, for what the tap gives the drain takes. Only a small difference is left, and it fades faster than the stream of a tap alone.",
      "In numbers, with a gap of 1: at distance 10 the two voltages are 1/9.5 and 1/10.5. They differ by 0.0100, which is 1/10². At distance 20 they differ by 0.0025, a quarter. So the voltage of a pair goes with 1/r². The field says how steep that is, and steepness always costs one more r: 1/r³. Twice as far, an eighth.",
      "The angle comes in because the gap looks different from each side. Hold up a pencil and look at its tip: the tip is a whole pencil length nearer to you than the other end. Look at it from the side: both ends are equally near. In between the difference is the length times cos θ.",
      "So the voltage is k p cos θ / r². The field has two parts at a right angle: 2 k p cos θ / r³ away from the dipole, and k p sin θ / r³ around it. At the tip there is only the first, at the side only the second. That is why the side has half the field of the tip.",
    ],
    see: {
      demo: { plot: "dipoleangle" },
      guess: "Leave the distance at 1. At 0° the total strength is 2, at 90° it is 1. What will it be at 60°, where cos θ is a half? Guess, then set the angle and read all three numbers.",
      saw: "The total at 60° is 1.32. The part away from the dipole has fallen to half, 1.00. But the part around it has grown to 0.87, and the two stand at a right angle. Now set the distance to 2: every curve shrinks to an eighth, and its shape stays the same.",
    },
    plan: [
      "Voltage or field? The voltage of a pair goes with 1/r², its field with 1/r³.",
      "Only the distance changes: take the ratio of the distances and raise it to that power.",
      "Another side: find θ, the angle between the arrow of the dipole and the line to you. Work out the part away, 2 k p cos θ / r³, and the part around, k p sin θ / r³.",
      "For the whole field put the two parts together with Pythagoras.",
      "Pull on a charge: charge × field. Energy: charge × voltage.",
    ],
    say: {
      ask: "Why does the field of a dipole fade so much faster than the field of a single charge?",
      points: ["From far away the plus and the minus nearly cancel", "What is left comes only from the small gap between them", "The farther you go, the smaller the gap looks", "So the leftover gets weaker for two reasons at once"],
      model: "The two charges push me in opposite directions, and they nearly cancel. All that is left comes from the fact that one of them is a little closer. If I go twice as far away, each push gets four times weaker, as for any charge. But the gap also looks only half as wide from there, so they cancel twice as well. Together that is eight times weaker.",
    },
    step: "From voltage to field",
    before: { lesson: "electrostatics", what: "the voltage k q / r of a single charge, and how the field is the slope of the voltage" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const [who, unit, starts, sizes, inUnit] = r.pick([
          ["Far from a small bar magnet the magnetic field fades just as the electric field of a dipole does. It", "cm", [10, 12, 15, 20], [40, 60, 80, 90, 120, 200], "microteslas"],
          ["A storm cloud has plus charge near its top and as much minus near its bottom. Its electric field", "km", [15, 20, 25, 30], [60, 80, 120, 160, 200, 240], "V/m"],
          ["Water molecules are dipoles. Straight in front of a single one, the field", "nm", [1, 1.5, 2], [110, 33, 14], "million V/m"],
          ["A plus charge and an equally large minus charge sit 1 cm apart. In front of the plus one their", "cm", [10, 15, 20, 30], [150, 300, 500, 800, 1200], "V/m"],
        ] as const);
        const at = r.int(0, starts.length - 1), r1 = starts[at], pair = who.startsWith("A plus"), volts = pair && r.chance(0.6), size = unit === "nm" ? sizes[at] : r.pick(sizes), n = r.pick([2, 3, 4, 5, 1.5, 2.5]), power = volts ? 2 : 3, r2 = r1 * n;
        const inU = volts ? "V" : inUnit, story = `${who}${pair ? (volts ? " voltage" : " field") : ""} is ${num(size)} ${inU} at a distance of ${num(r1)} ${unit}.`;
        if (r2 > 60) return null;
        const proof = (d: number) => (volts ? realPair(d, 0).volts : realPair(d, 0).total);
        if (r.chance(0.35) && Number.isInteger(n)) return {
          question: `${story} At which distance in the same direction is it ${num(n ** power)} times weaker?`,
          right: { value: r2, why: `The ${volts ? "voltage" : "field"} goes with 1/r${volts ? "²" : "³"}, and ${n}${volts ? "²" : "³"} = ${num(n ** power)}. So ${n} times as far: ${num(r2)} ${unit}.` },
          wrong: [
            { value: r1 * n ** power, why: "You let it fade evenly with the distance. A pair fades much faster than that.", mistake: "grows-evenly", work: [`${num(r1)} × ${num(n ** power)} = ${num(r1 * n ** power)} ${unit}`] },
            { value: volts ? r1 * Math.cbrt(n * n) : r1 * Math.sqrt(n ** 3), why: volts ? "You took the third root. That belongs to the field of a dipole. Its voltage goes with the square." : "You took the square root, as for a single charge. The field of a pair goes with the third power.", mistake: volts ? "field-or-voltage" : "fades-like-one", work: [volts ? `${num(r1)} × ∛${num(n * n)} = ${num(r1 * Math.cbrt(n * n))} ${unit}` : `${num(r1)} × √${num(n ** 3)} = ${num(r1 * Math.sqrt(n ** 3))} ${unit}`] },
            { value: n, why: `${n} is how many times as far you have to go. The question asks for the distance itself.`, mistake: "stopped-early", work: [`${n}${volts ? "²" : "³"} = ${num(n ** power)}`] },
          ],
          typed: { unit, hint: volts ? "The voltage of a pair goes with 1/r²." : "The field of a pair goes with 1/r³. Which number has this factor as its third power?" },
          solution: [`The ${volts ? "voltage" : "field"} of a pair goes with 1/r${volts ? "²" : "³"}.`, `So look for the number whose ${volts ? "square" : "third power"} is ${num(n ** power)}. That is ${n}.`, `The distance is ${n} × ${num(r1)} = ${num(r2)} ${unit}.`],
          sense: "A pair is forgotten quickly. A few steps back, and hardly anything is left of it.",
          proof: () => solve((d) => proof(r1) / proof(d) - n ** power, r1, 100 * r1),
        };
        const value = size / n ** power;
        return {
          question: `${story} How large is it at ${num(r2)} ${unit}, in the same direction?`,
          right: { value, why: `The distance is ${num(n)} times as large, and the ${volts ? "voltage" : "field"} of a pair goes with 1/r${volts ? "²" : "³"}: ${num(size)} / ${below(n ** power)} = ${num(value)}.` },
          wrong: [
            volts
              ? { value: size / n ** 3, why: "The third power belongs to the field of a dipole. Its voltage goes with 1/r².", mistake: "field-or-voltage", work: [`${num(size)} / ${below(n ** 3)} = ${num(size / n ** 3)}`] }
              : { value: size / n ** 2, why: "You used the inverse square of a single charge. For a pair one more r goes below.", mistake: "fades-like-one", work: [`${num(size)} / ${below(n ** 2)} = ${num(size / n ** 2)}`] },
            { value: size / n, why: volts ? "That is the rule for the voltage of one single charge. For a pair one more r goes below." : "You let it fade evenly with the distance. It fades with the third power.", mistake: volts ? "fades-like-one" : "grows-evenly", work: [`${num(size)} / ${below(n)} = ${num(size / n)}`] },
            { value: size * n ** power, why: "You multiplied. Farther away it has to be weaker.", mistake: "upside-down", work: [`${num(size)} × ${num(n ** power)} = ${num(size * n ** power)}`] },
          ],
          typed: { unit: inU, hint: `How many times as far is it? The ${volts ? "voltage of a pair goes with 1/r²" : "field of a pair goes with 1/r³"}.` },
          solution: [`${num(r2)} ${unit} is ${num(n)} times as far as ${num(r1)} ${unit}.`, `The ${volts ? "voltage" : "field"} of a pair goes with 1/r${volts ? "²" : "³"}, and ${num(n)}${volts ? "²" : "³"} = ${num(n ** power)}.`, `${num(size)} / ${below(n ** power)} = ${num(value)} ${inU}.`],
          sense: `If it faded like that of one single charge, ${num(size / n ** (power - 1))} would still be left. A pair has less, because its two halves cancel better from afar.`,
          proof: () => (size * proof(r2)) / proof(r1),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        const [name, p] = r.pick([["water", 6.2], ["ammonia", 4.9], ["hydrogen fluoride", 6.1], ["hydrogen chloride", 3.7], ["sulfur dioxide", 5.4], ["sodium chloride", 30], ["alcohol", 5.6], ["acetone", 9.6]] as const);
        if (kind === 0) {
          const tip = r.pick([20, 40, 50, 60, 80, 100, 120, 200, 400]), deg = r.pick([30, 40, 45, 50, 60, 70, 90, 120, 135, 150]), away = tip * Math.abs(cos(deg)), around = (tip / 2) * sin(deg), total = Math.hypot(away, around), side = deg === 90;
          return {
            question: `At the tip of a dipole, some way off, the field is ${tip} V/m. You keep the same distance and walk around until the line to you makes ${an(deg)}° angle with the arrow of the dipole. How strong is the field there?`,
            right: { value: total, why: side ? `At the side only the part around is left, k p / r³. That is half of the 2 k p / r³ at the tip: ${num(total)} V/m.` : `The part away is ${tip} × ${num(Math.abs(cos(deg)), 4)} = ${num(away, 4)}, the part around is ${tip / 2} × ${num(sin(deg), 4)} = ${num(around, 4)}. At a right angle that makes ${num(total)} V/m.` },
            wrong: [
              ...(side ? [] : [{ value: away, why: "That is only the part that points away from the dipole. There is also a part that points around it.", mistake: "part-left-out", work: [`${tip} × ${num(Math.abs(cos(deg)))} = ${num(away)}`] }]),
              { value: tip, why: "At the same distance the field is not the same all around. It is strongest at the tip and the tail.", mistake: "angle-left-out", work: ["The same distance, so the same field"] },
              ...(side ? [{ value: tip / 8, why: "The distance has not changed. Only the side has.", mistake: "upside-down", work: [`${tip} / 2³ = ${num(tip / 8)}`] }, { value: tip / 4, why: "You halved twice. At the side the field is half of that at the tip.", mistake: "upside-down", work: [`${tip} / 2² = ${num(tip / 4)}`] }] : [{ value: away + around, why: "You added the two parts as plain numbers. They are at a right angle, so use Pythagoras.", mistake: "arrows-as-numbers", work: [`${num(away, 4)} + ${num(around, 4)} = ${num(away + around, 4)}`] }]),
            ],
            typed: { unit: "V/m", hint: "At the tip the field is 2 k p / r³. Find the part away, with cos θ, and the part around, with sin θ and without the 2." },
            solution: side
              ? ["At the tip the field is 2 k p cos 0° / r³ = 2 k p / r³, and nothing points around.", "At 90° cos θ is 0 and sin θ is 1. So the part away is gone, and the part around is k p / r³.", `That is half of the value at the tip: ${tip} / 2 = ${num(total)} V/m. It points against the arrow of the dipole.`]
              : [`At the tip 2 k p / r³ = ${tip} V/m, so k p / r³ = ${tip / 2} V/m.`, `The part away from the dipole is 2 k p cos θ / r³. Its size is ${tip} × ${num(Math.abs(cos(deg)), 4)} = ${num(away, 4)} V/m${deg > 90 ? ", and it points inward, because cos θ is below zero" : ""}.`, `The part around it is k p sin θ / r³ = ${tip / 2} × ${num(sin(deg), 4)} = ${num(around, 4)} V/m.`, `The two are at a right angle: √(${num(away, 4)}² + ${num(around, 4)}²) = ${num(total)} V/m.`],
            sense: `It has to lie between the ${num(tip / 2)} of the side and the ${tip} of the tip.`,
            proof: () => (tip * realPair(1, deg).total) / realPair(1, 0).total,
          };
        }
        const d = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]);
        if (kind === 1) {
          const deg = r.pick([0, 30, 45, 60, 120, 135, 150, 180]), mV = (9 * p * cos(deg)) / (d * d);
          return {
            question: `A molecule of ${name} has a dipole moment of ${num(p)} × 10⁻³⁰ C·m. What voltage does it make at a point ${num(d)} nm away, ${deg === 0 ? "straight in front of its arrow" : deg === 180 ? "straight behind its arrow, at its minus end" : `on a line that makes ${an(deg)}° angle with its arrow`}? Use k = 9 × 10⁹, and give it in thousandths of a volt, with its sign.`,
            right: { value: mV, why: `φ = k p cos θ / r² = 9 × 10⁹ × ${num(p)} × 10⁻³⁰ × ${inBrackets(cos(deg))} / (${num(d)} × 10⁻⁹)² = ${num(mV / 1000)} V.` },
            wrong: [
              ...(deg % 180 ? [{ value: (9 * p) / (d * d), why: "That is the voltage straight in front of the arrow. From this side the gap looks shorter, so cos θ belongs in it.", mistake: "angle-left-out", work: [`9 × 10⁹ × ${num(p)} × 10⁻³⁰ / (${num(d)} × 10⁻⁹)² = ${num((0.009 * p) / (d * d))} V`] }] : []),
              { value: -mV, why: deg > 90 ? "You are on the side of the minus end, so the voltage is below zero." : "You are on the side of the plus end, so the voltage is above zero.", mistake: "sign-lost", work: [`${num(-mV / 1000)} V`] },
              { value: mV / 1000, why: "That is in volts. The question asks for thousandths of a volt.", mistake: "powers-of-ten", work: [`φ = ${num(mV / 1000)} V`] },
              { value: mV / d, why: "You divided by r³. That is the rule for the field. The voltage of a dipole goes with 1/r².", mistake: "field-or-voltage", work: [`9 × ${num(p)} × ${inBrackets(cos(deg))} / ${below(d)}³ = ${num(mV / d)}`] },
            ],
            typed: { unit: "mV", hint: "φ = k p cos θ / r², with r in meters. 1 nm is 10⁻⁹ m." },
            solution: [`The voltage of a dipole is φ = k p cos θ / r². Here θ = ${deg}° and cos θ = ${num(cos(deg))}.`, `k p = 9 × 10⁹ × ${num(p)} × 10⁻³⁰ = ${num(9e-21 * p)}. And r² = (${num(d)} × 10⁻⁹)² = ${num(d * d * 1e-18)}.`, `φ = ${num(9e-21 * p)} × ${inBrackets(cos(deg))} / ${below(d * d * 1e-18)} = ${num(mV / 1000)} V, or ${num(mV)} thousandths of a volt.`],
            sense: `One electron's charge all alone would make ${num((9e9 * 1.6e-19) / (d * 1e-9))} V at that distance. A neutral molecule makes less.`,
            proof: () => 9 * p * realPair(d, deg).volts,
          };
        }
        const tip = r.chance(0.5), E = ((tip ? 18 : 9) * p) / d ** 3;
        return {
          question: `A molecule of ${name} has a dipole moment of ${num(p)} × 10⁻³⁰ C·m. How strong is its field ${num(d)} nm away, ${tip ? "straight in front of its arrow" : "straight beside it, at a right angle to its arrow"}? Use k = 9 × 10⁹, and give it in millions of volts per meter.`,
          right: { value: E, why: `${tip ? "In front of the arrow E = 2 k p / r³" : "At the side E = k p / r³"} = ${num(E * 1e6)} V/m.` },
          wrong: [
            { value: tip ? E / 2 : 2 * E, why: tip ? "That is the field at the side. In front of the arrow it is twice as strong." : "That is the field in front of the arrow. At the side it is half as strong.", mistake: "angle-left-out", work: [`${tip ? "k p" : "2 k p"} / r³ = ${num((tip ? E / 2 : 2 * E) * 1e6)} V/m`] },
            { value: E * d, why: "You divided by r². The field of a dipole goes with 1/r³.", mistake: "fades-like-one", work: [`${tip ? "2 × " : ""}9 × ${num(p)} / ${below(d)}² = ${num(E * d)}`] },
            { value: E / 1000, why: "The digits are right, but the size is not. (10⁻⁹)³ is 10⁻²⁷, and 10⁹ × 10⁻³⁰ / 10⁻²⁷ is 10⁶.", mistake: "powers-of-ten", work: [`10⁹ × 10⁻³⁰ / 10⁻²⁷ taken as 10³`] },
          ],
          typed: { unit: "million V/m", hint: `${tip ? "Straight in front θ is 0°: only the part away is there, 2 k p / r³." : "At the side θ is 90°: only the part around is there, k p / r³."} Put r in meters.` },
          solution: [tip ? "In front of the arrow θ = 0°, so cos θ = 1 and sin θ = 0. Only the part away is left: E = 2 k p / r³." : "At the side θ = 90°, so cos θ = 0 and sin θ = 1. Only the part around is left: E = k p / r³.", `k p = 9 × 10⁹ × ${num(p)} × 10⁻³⁰ = ${num(9e-21 * p)}. And r³ = (${num(d)} × 10⁻⁹)³ = ${num(d ** 3 * 1e-27)}.`, `E = ${tip ? "2 × " : ""}${num(9e-21 * p)} / ${below(d ** 3 * 1e-27)} = ${num(E * 1e6)} V/m, which is ${num(E)} million.`],
          sense: "Dry air sparks at 3 million. Among molecules such fields are normal, because everything is so close together.",
          proof: () => { const seen = realPair(d, tip ? 0 : 90); return 9 * p * (tip ? seen.away : Math.abs(seen.around)); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [ion, z, near] = r.pick([["sodium", 1, 2.4], ["lithium", 1, 2], ["potassium", 1, 2.8], ["magnesium", 2, 2.1], ["calcium", 2, 2.4], ["barium", 2, 2.8], ["aluminum", 3, 1.9]] as const), [name, p] = r.pick([["water", 6.2], ["ammonia", 4.9], ["alcohol", 5.6]] as const);
        const heat = r.chance(0.5), times = z > 1 ? ` × ${z}` : "", eV = (0.9 * p * z) / near ** 2, value = heat ? eV / 0.025 : eV, volts = eV / z;
        return {
          question: `${capital(an(ion))} ion has lost ${many(z, "electron")}. A molecule of ${name}, with p = ${num(p)} × 10⁻³⁰ C·m, turns its minus end straight toward it, at a distance of ${num(near)} × 10⁻¹⁰ m. How much energy would it take to pull the two apart? ${heat ? "Give it as a multiple of 0.025 eV, which is about what the heat of a room has to offer at a time." : "Give it in electron volts."} Use k = 9 × 10⁹.`,
          right: { value, why: `The molecule makes −${num(volts, 4)} V where the ion sits. The ion is plus, with ${z === 1 ? "as much charge as one electron has" : `the charge of ${z} electrons`}, so it sits in a hole ${num(eV, 4)} eV deep${heat ? `, and ${num(eV, 4)} / 0.025 = ${num(value)}` : ""}.` },
          wrong: [
            ...(z > 1 ? [{ value: value / z, why: `The ion has lost ${z} electrons, so it carries the charge of ${z}. Each of them sits at that voltage.`, mistake: "part-left-out", work: [`One charge at ${num(volts, 4)} V: ${num(volts, 4)} eV`] }] : []),
            ...(heat ? [{ value: eV, why: "That is the energy in electron volts. The question asks how many times 0.025 eV that is.", mistake: "stopped-early", work: [z > 1 ? `${num(volts, 4)} V × ${z} = ${num(eV, 4)} eV` : `One electron's charge at ${num(volts, 4)} V: ${num(eV, 4)} eV`] }] : [{ value: 2 * eV, why: "The 2 belongs to the field in front of a dipole. For the energy you need its voltage, k p / r².", mistake: "field-or-voltage", work: [`2 k p / r²${times} = ${num(2 * eV)}`] }]),
            { value: value * near, why: `You divided by ${num(near)} once. The voltage of a dipole goes with 1/r², so divide twice.`, mistake: "grows-evenly", work: [`0.9 × ${num(p)}${times} / ${below(near)} = ${num(eV * near)}`] },
            { value: value / near, why: "You divided by r³. That is the rule for the field. The energy goes with the voltage, and that has r² below.", mistake: "field-or-voltage", work: [`0.9 × ${num(p)}${times} / ${below(near)}³ = ${num(eV / near)}`] },
          ],
          typed: { unit: heat ? "× 0.025 eV" : "eV", hint: "Energy is charge × voltage. First find the voltage that the dipole makes where the ion sits. One electron's charge times one volt is one eV." },
          solution: [
            "Energy is charge × voltage, so first find the voltage of the dipole at the place of the ion. The ion sits straight behind the arrow, so cos θ = −1.",
            `φ = −9 × 10⁹ × ${num(p)} × 10⁻³⁰ / (${num(near)} × 10⁻¹⁰)² = −${num(volts, 4)} V.`,
            `The ion is plus, for it has lost ${many(z, "electron")}. ${z === 1 ? `One electron's charge at −${num(volts, 4)} V has the energy −${num(eV, 4)} eV.` : `Charge × voltage is ${z} × −${num(volts, 4)} = −${num(eV, 4)} eV.`} So the ion sits ${num(eV, 4)} eV down in a hole, and that much it takes to get it out.`,
            ...(heat ? [`Compared with the jiggling of heat: ${num(eV, 4)} / 0.025 = ${num(value)} times as much.`] : []),
          ],
          sense: "So close to the molecule the formula is only a rough guide. But it does show why ions in water are never alone.",
          // Another way: bring the charge in from far away against the pull of two real charges, in many small steps.
          proof: () => { const pull = area((u) => (0.9 * p * z * realPair(1 / u, 180).total) / u ** 2, 1e-4, 1 / near, 4000); return heat ? pull / 0.025 : pull; },
        };
      }
      if (kind === 1) {
        const n = r.pick([2, 3, 1.5]), r1 = r.pick([10, 12, 20, 30, 40]), side = r.pick([30, 45, 60, 80, 90, 120, 150, 200, 240]), tip = 2 * side, deg = r.pick([30, 45, 60, 120, 135, 150]), near = tip / n ** 3, away = near * Math.abs(cos(deg)), around = (near / 2) * sin(deg), total = Math.hypot(away, around);
        return {
          question: `Straight in front of a dipole, ${r1} cm away, the field is ${tip} V/m. You go to a point that is ${num(r1 * n)} cm away, on a line that makes ${an(deg)}° angle with the arrow. How strong is the field there?`,
          right: { value: total, why: `At ${num(r1 * n)} cm the tip would have ${tip} / ${below(n ** 3)} = ${num(near, 5)} V/m. At ${deg}° the two parts are ${num(away, 4)} and ${num(around, 4)}, together ${num(total)} V/m.` },
          wrong: [
            { value: near, why: "You took care of the distance. But you also moved around the dipole, and there the field is weaker than at the tip.", mistake: "angle-left-out", work: [`${tip} / ${below(n)}³ = ${num(near)}`] },
            { value: total * n, why: "You used the inverse square of a single charge. For a pair it is the third power.", mistake: "fades-like-one", work: [`${tip} / ${below(n)}² = ${num(tip / n ** 2)}`, `At ${deg}°: ${num(total * n)}`] },
            { value: away, why: "That is only the part that points away from the dipole. The part around it is missing.", mistake: "part-left-out", work: [`${num(near, 5)} × ${num(Math.abs(cos(deg)), 4)} = ${num(away)}`] },
            { value: total * n ** 3, why: "You took care of the angle, but not of the larger distance.", mistake: "stopped-early", work: [`At ${r1} cm and ${deg}°: ${num(total * n ** 3)}`] },
          ],
          typed: { unit: "V/m", hint: "Do it in two moves. First go straight out along the arrow. Then walk around at that distance." },
          solution: [
            `First straight out, to ${num(r1 * n)} cm. That is ${num(n)} times as far, and the field goes with 1/r³: ${tip} / ${below(n ** 3)} = ${num(near, 5)} V/m. This is 2 k p / r³ there.`,
            `Then around to ${deg}°. The part away from the dipole is ${num(near, 5)} × ${num(Math.abs(cos(deg)), 4)} = ${num(away, 4)}${deg > 90 ? ", and it points inward" : ""}.`,
            `The part around it has no 2: ${num(near / 2, 5)} × ${num(sin(deg), 4)} = ${num(around, 4)}.`,
            `At a right angle they make √(${num(away, 4)}² + ${num(around, 4)}²) = ${num(total)} V/m.`,
          ],
          sense: `At that distance the field is ${num(near / 2)} V/m at the side and ${num(near)} V/m at the tip. The answer lies between the two.`,
          proof: () => (tip * realPair(n, deg).total) / realPair(1, 0).total,
        };
      }
      const S = 4 * r.int(1, 60), deg = r.pick([30, 45, 60, 120, 135, 150]), c2 = [30, 150].includes(deg) ? 0.75 : [45, 135].includes(deg) ? 0.5 : 0.25, value = S * (3 * c2 - 1);
      return {
        question: `Right beside a dipole, at a right angle to its arrow, the field is ${S} V/m. At the same distance you stand on a line that makes ${an(deg)}° angle with the arrow. How large is the part of the field there that points along the arrow of the dipole? A minus sign means against the arrow.`,
        right: { text: `${num(value)} V/m`, value, why: `Beside the dipole the field is k p / r³ = ${S}. The part along the arrow is that times 3 cos² θ − 1 = 3 × ${c2} − 1 = ${num(3 * c2 - 1)}.` },
        wrong: [
          { text: `${num(S * 3 * c2)} V/m`, value: S * 3 * c2, why: "The −1 got lost. It comes from the part of the field that runs around the dipole, back against the arrow.", mistake: "part-left-out", work: [`${S} × 3 × ${c2} = ${num(S * 3 * c2)}`] },
          { text: `${num(-value)} V/m`, value: -value, why: "The size is right, the direction is not. Check it at the tip: there 3 − 1 = 2, and the field points along the arrow.", mistake: "sign-lost", work: [`${S} × (1 − 3 × ${c2}) = ${num(-value)}`] },
          { text: `${num(2 * S)} V/m`, value: 2 * S, why: "That is the field at the tip. You stand at an angle.", mistake: "angle-left-out", work: [`2 × ${S} = ${2 * S}`] },
          { text: `${num(-S)} V/m`, value: -S, why: "That is the field right beside the dipole. You stand at an angle.", mistake: "angle-left-out", work: [`Beside it: −${S}`] },
        ],
        solution: [
          `Beside the dipole only k p / r³ is left, so k p / r³ = ${S} V/m.`,
          `At ${deg}° the field has a part away, 2 × ${S} × cos θ, and a part around, ${S} × sin θ. The first leans away from the arrow by θ, the second by a quarter turn more.`,
          `Along the arrow that makes ${S} × (2 cos² θ − sin² θ) = ${S} × (3 cos² θ − 1).`,
          `cos² ${deg}° = ${c2}, so ${S} × (3 × ${c2} − 1) = ${S} × ${inBrackets(3 * c2 - 1)} = ${num(value)} V/m.`,
        ],
        sense: `At the tip it is +${2 * S}, beside the dipole −${S}. In between it passes through zero, at about 55°.`,
        proof: () => (S * realPair(1, deg).along) / realPair(1, 90).total,
      };
    },
  },
  {
    id: "neutral-pulled", name: "Pulling on something neutral", concept: true,
    spot: "Something without any charge to spare is pulled, turned or held: paper on a comb, a molecule at an ion, a drop, a grain of dust.",
    teach: [
      "Take a team of dogs on short leashes, half of them mad for sausages and half afraid of them. Hold a sausage in front of the team. The first half presses forward, the second half shrinks back. The team as a whole has not changed. But now the ones who love it are closer, where the smell is stronger, and they win.",
      "Charge in neutral matter does the same. A comb with minus charge pushes the electrons in the paper back a little, and the nuclei stay in front. The nearer side is plus. It is pulled, the farther side is pushed, and the nearer one feels a little more. Turn the sign of the comb around, and the electrons come forward instead. Again the nearer side has the opposite sign, and again it is a pull.",
      "A field that is equally strong everywhere cannot do that, however strong it is. Then the pull on one end and the push on the other are equal. It can only turn the dipole into line. The force is p times the slope of the field: F = p dE/dx.",
      "Some molecules have their two ends from the start, such as water. They do not wait to be shifted. They turn around until the right end faces the charge, and then they hold on.",
    ],
    see: {
      demo: { plot: "dipole" },
      guess: "Read this graph the other way around. The single charge is the comb, and the pair is a neutral crumb whose two ends are 1 apart. The curve of the pair is then what is left when the push on the far end is taken from the pull on the near end. At distance 4 a lone charge would feel 0.250. What is left for the neutral crumb: nothing, a hundredth of that, or about half?",
      saw: "0.129 is left, about half, though the crumb has no charge in total. Its near end is at 3.5 and its far end at 4.5, and that makes the difference. At distance 8 only 0.016 is left, an eighth. So a comb has to come close. (Real paper becomes a pair only through the field of the comb, so there the pull fades even faster.)",
    },
    plan: [
      "Is the thing neutral? Then ask where its plus and its minus sit, or where they are shifted to.",
      "Which end is nearer to the charge outside? It is the one with the opposite sign.",
      "Is the field stronger at one end than at the other? Only then is something left over.",
      "The force is p times the slope of the field, and it pulls toward the place where the field is strong.",
    ],
    say: {
      ask: "A comb with minus charge lifts paper. A friend says: \"Then the paper must be plus.\" What do you answer?",
      points: ["The paper is neutral, it has as much plus as minus", "The comb shifts the electrons in it a little", "The plus side ends up nearer to the comb, and the field is stronger there", "A comb with plus charge would lift it just as well"],
      model: "The paper is neutral, and it stays neutral. But the comb pushes its electrons back a little, so the side near the comb is left a bit plus and the far side a bit minus. The near side sits in the stronger part of the field, so its pull wins over the push on the far side. You can test it: a comb with plus charge lifts the paper just as well, and that could not be if the paper were plus.",
    },
    step: "Pulling on something neutral",
    make: fromCases({
      1: [
        (r) => {
          const [ion, sign, end, other] = r.pick([["sodium ion, which is plus,", "plus", "oxygen", "hydrogen"], ["potassium ion, which is plus,", "plus", "oxygen", "hydrogen"], ["chlorine ion, which is minus,", "minus", "hydrogen", "oxygen"], ["iodine ion, which is minus,", "minus", "hydrogen", "oxygen"]] as const);
          return {
            question: `In a water molecule the oxygen side is slightly minus and the hydrogen side slightly plus. ${capital(an(ion))} floats in the water. How do the molecules around it turn?`,
            right: [`With the ${end} side toward it`, `The ion is ${sign}, so it pulls the ${end} side closer and pushes the ${other} side away.`],
            wrong: [["They do not turn, because a water molecule is neutral", "Neutral means that plus and minus add up to zero. In water they sit on different sides, and the ion pulls one side and pushes the other.", "neutral-means-nothing"], [`With the ${other} side toward it`, `That side has the same sign as the ion, so it is pushed away.`, "sign-lost"]],
            solution: [`The ion is ${sign}. It pulls whatever is ${sign === "plus" ? "minus" : "plus"} and pushes whatever is ${sign}.`, `The ${end} side of water is ${sign === "plus" ? "minus" : "plus"}, so it swings toward the ion.`, "In this position the pull on the near side is stronger than the push on the far side, and the molecule holds on."],
            sense: "Five or six molecules fit around a small ion, all with the same side inward.",
            because: "In the opposite position the energy would be higher, because like signs would be close together. So the molecule turns until it can go no lower.",
          };
        },
        (r) => {
          const [bent, why] = r.pick([["Water, a bent molecule with oxygen in the middle", "water"], ["Hydrogen fluoride, two different atoms", "hydrogen fluoride"], ["Ammonia, a flat pyramid with nitrogen on top", "ammonia"], ["Sulfur dioxide, a bent molecule with sulfur in the middle", "sulfur dioxide"]] as const);
          return {
            question: "Which of these molecules is a dipole by itself, without any field from outside?",
            right: [bent, `In ${why} the plus and the minus do not have the same middle, so an arrow is left over.`],
            wrong: [["Carbon dioxide, three atoms in a straight row with carbon in the middle", "Each of its bonds is a dipole, but they point in opposite directions and cancel.", "arrows-as-numbers"], ["Nitrogen, two equal atoms", "The two atoms are alike, so neither side can hold more of the electrons than the other. There is no plus end and no minus end.", "part-left-out"], ["None of them, because all molecules are neutral", "Neutral is about the total. A dipole is neutral, too, but its plus and minus sit in different places.", "neutral-means-nothing"]],
            solution: ["Look at each bond first. Between two different atoms the electrons lean to one side, and that makes a small arrow.", "Then look at the shape and add the arrows.", "In a straight row with equal ends they cancel. Between two equal atoms there is no arrow at all.", `In ${why} something is left over.`],
            sense: "Such molecules hold on to each other, plus side to minus side. That is why ammonia boils only at −33 °C, and methane, which is just as light, already at −161 °C.",
            because: "Turn a molecule of carbon dioxide or nitrogen end for end, and it looks just as before. So neither end can be the plus end. Turn this one end for end, and you see the difference at once.",
          };
        },
        (r) => {
          const [thing, does, other] = r.pick([["A balloon that you rubbed on your hair", "sticks to a dry wall", "the wall"], ["A rubbed plastic ruler", "lifts small bits of paper", "the paper"], ["A plastic bag that you rubbed with a woolen scarf", "sticks to a kitchen cupboard", "the cupboard"], ["A shirt just out of the dryer", "sticks to a wooden door", "the door"]] as const);
          return {
            question: `${thing} ${does}, though nobody has charged ${other}. Why?`,
            right: ["Its charge shifts the charge in the other thing a little, and the nearer side wins", "The nearer side gets the opposite sign and sits in the stronger field, so its pull is larger than the push on the farther side."],
            wrong: [["The other thing must have had the opposite charge all along", "It is neutral. If it had charge of its own, something rubbed the other way would push it off, and that does not happen.", "neutral-means-nothing"], ["The rubbed thing is a little sticky, for neutral things feel no electric force", "Discharge it with a damp cloth and let it dry. Then it does not hold any more, though its surface has not changed.", "neutral-means-nothing"]],
            solution: ["Rubbing has left charge on the one thing. The other is neutral, but it is full of plus and minus that can shift a little.", "The side that faces the charge gets the opposite sign, the far side the same sign.", "The field is stronger close by. So the pull on the near side beats the push on the far side."],
            sense: "The shift is far less than the width of an atom. But every atom in the surface takes part.",
            because: "It works with either sign of charge on the rubbed thing. That can only be if the charge itself makes the other side ready.",
          };
        },
        (r) => {
          const [thing, move] = r.pick([["an empty soda can that lies on a table", "rolls toward it"], ["a ping-pong ball with metal paint on it", "rolls toward it"], ["a thin strip of aluminum foil that hangs from a thread", "swings toward it"], ["a wooden stick that can turn on a bottle cap", "turns one end toward it"]] as const);
          return {
            question: `Hold a rubbed plastic rod with minus charge near ${thing}, and it ${move}. What happens with a rod of glass that carries plus charge?`,
            right: ["The same, it is pulled again", "The electrons now shift the other way, so again the nearer side has the opposite sign."],
            wrong: [["The opposite, it moves away", "That would be so if it had a charge of its own. It is neutral, and its electrons shift the other way as soon as the sign of the rod changes.", "other-changes-too"], ["Nothing, for neutral things feel only minus charge", "Neutral things feel both. The electrons are pulled forward by the one and pushed back by the other.", "neutral-means-nothing"]],
            solution: ["It is neutral, but its electrons can shift.", "Near a minus rod they are pushed back, and the near side is left plus. Near a plus rod they come forward, and the near side is minus.", "Both times the near side has the opposite sign and wins. So it is a pull both times."],
            sense: "This is why you cannot tell the sign of a charge by whether it attracts a neutral thing. Only a push gives it away.",
            because: "The rod does two things: it shifts the charge, and it pulls on what it has shifted. Turn its sign around, and both turn around. Minus times minus is plus, so the pull stays a pull.",
          };
        },
      ],
      2: [
        (r) => {
          const kV = r.pick([5, 10, 20, 50]), thing = r.pick(["A long molecule with a plus end and a minus end", "A tiny glass rod with +1 nC at one end and −1 nC at the other", "A splinter of wax that has kept a plus end and a minus end"]);
          return {
            question: `${thing} floats between two large parallel plates with ${kV},000 volts between them. The field there is the same everywhere. What does it do to the dipole?`,
            right: ["It turns the dipole into line, and pulls it nowhere", "The two ends are pushed equally hard in opposite directions. That can turn it, but nothing is left over to move it."],
            wrong: [["It pulls the dipole to the plus plate, because the field is so strong", "One end is pulled there, the other end just as hard to the other plate. A strong field alone moves no dipole.", "strong-is-enough"], ["Nothing at all, because the dipole is neutral", "Each end feels the field. If it lies across the field, the two pushes turn it.", "neutral-means-nothing"]],
            solution: ["Look at the two ends one by one. The plus end feels q E along the field, the minus end q E against it.", "The field is the same at both ends, so the two forces cancel in the sum.", "But they act at two different places. So they turn the dipole until it lies along the field. Then nothing more happens."],
            sense: "F = p dE/dx says it at once: in an even field dE/dx is zero.",
            because: "Look at the energy. For a dipole it depends on the field at its place and on the angle between the two. Carry it from one plate to the other, and neither of them changes. Where the energy stays the same, there is no force.",
          };
        },
        (r) => {
          const bit = r.pick(["A bit of paper", "A flake of aluminum foil", "A grain of puffed rice", "A small ball of cork"]);
          return {
            question: `${bit} jumps up to a charged comb, touches it, and a moment later it shoots away again. Why does it leave?`,
            right: ["It has picked up some of the comb's charge, and like charges push each other", "As long as it was neutral it was pulled. Once it carries the same sign as the comb, it is pushed."],
            wrong: [["Its electrons have shifted back, so the pull is gone", "As long as it is neutral and close to the comb, it is pulled. And without a pull it would only drop, not shoot away.", "part-left-out"], ["The comb has pulled so hard that the bit bounced off", "A bounce would bring it back to the comb at once, for the pull is strongest right there. But it flies off and stays away. Something has passed over to it while they touched.", "part-left-out"]],
            solution: ["First it is neutral. The comb shifts its charge, and the near side wins: it is pulled.", "When it touches, some of the comb's charge walks over to it.", "Now it has a charge of its own, of the same sign as the comb. Like charges push each other, and that push is much stronger than the pull on a dipole."],
            sense: "On a table it often gives its charge away to the table, becomes neutral again, and jumps up once more.",
            because: "Catch it on its way and bring it near a second bit that has also touched the comb. The two push each other, so they do carry charge.",
          };
        },
        (r) => {
          const [cool, hot] = r.pick([["dry glass plate", "slice of fish on it"], ["empty china cup", "tea in the cup next to it"], ["dry plastic bowl", "soup in it"]] as const);
          return {
            question: `In a microwave oven the ${cool} gets hot only slowly, but the ${hot} heats up quickly. What is the difference?`,
            right: ["Water is full of dipoles that can turn, and the field shakes them", "The field changes direction billions of times a second. Dipoles that can turn try to follow it, and they jostle their neighbors."],
            wrong: [["Water carries electric charge, and the dry thing is neutral", "Both are neutral. In water the plus and minus of each molecule sit on different sides, and the molecule is free to turn.", "neutral-means-nothing"], ["The strong field drags the water to and fro as a whole, and that rubs", "The field pulls the plus side of a molecule one way and the minus side just as hard the other way. That drags it nowhere. It only turns it.", "strong-is-enough"]],
            solution: ["The field in the oven changes its direction again and again, about 5 billion times a second.", "A water molecule has a plus side and a minus side, so each field turns it. In a liquid it can turn, but it rubs against its neighbors, and that is heat.", "In dry glass, china or plastic hardly anything can turn, so little happens."],
            sense: "Ice heats up badly in the oven for the same reason: its molecules are held in place.",
            because: "Dry the food completely, and it hardly warms up either, though it lies in the same field.",
          };
        },
        (r) => {
          const [liquid, reason, excuse] = r.pick([["liquid nitrogen", "Each of its molecules is made of two equal atoms, so it has no plus end and no minus end", "because the liquid is so cold"], ["gasoline", "Its molecules are chains of carbon and hydrogen with hardly any charge on their ends", "so it needs more stirring"], ["lamp oil", "Its long molecules are chains of carbon and hydrogen with hardly any charge on their ends", "because the liquid is thicker"], ["liquid carbon dioxide", "Its molecules are straight, and their two dipoles cancel", "because the liquid is colder"]] as const);
          return {
            question: `Table salt dissolves well in water. You stir a spoonful of it into ${liquid}. What happens?`,
            right: ["It sinks to the bottom and stays there, for nothing in the liquid can hold its ions", `${reason}. So nothing pulls the ions out of the crystal.`],
            wrong: [["It dissolves just as well, for both liquids are neutral", "Neutral is not enough to know. Water has its plus and minus on two sides and grabs the ions with them.", "neutral-means-nothing"], [`It dissolves, only more slowly, ${excuse}`, "Wait and stir as long as you like. Without dipoles nothing makes up for the pull between the ions.", "neutral-means-nothing"]],
            solution: ["In the crystal every ion is held by its neighbors with several electron volts.", "To pull it out, something must offer nearly as much. Water does: its molecules turn the right side toward the ion, each with up to about 1 eV.", `In ${liquid} nothing does that. ${reason}. So the ions stay where they are.`],
            sense: "A rule from the kitchen: things made of ions or dipoles mostly go into water, and things without them into oil.",
            because: "Count the energy. Breaking up the crystal costs several electron volts for each ion, and here nothing pays it back. The jiggling of heat offers only about 0.025 eV at a time.",
          };
        },
        (r) => {
          const [a, b] = r.pick([[20, 30], [40, 50], [10, 15], [60, 90]] as const);
          return {
            question: `A dipole lies along a field. At its minus end the field is ${a} thousand V/m, at its plus end ${b} thousand V/m, and the field points from the minus end to the plus end. What happens to it?`,
            right: ["It is pulled toward the stronger field", `The plus end is pushed forward with ${b} parts, the minus end is pulled back with ${a}. Forward wins.`],
            wrong: [["It stays, because its two charges are equal", "The charges are equal, but the field is not. The end in the stronger field feels more.", "neutral-means-nothing"], ["It is pushed toward the weaker field", "Look at both ends: the larger force acts on the plus end, and it points forward, along the field.", "sign-lost"]],
            solution: [`The plus end feels q × ${b}, along the field. The minus end feels q × ${a}, against the field.`, `Together that is q × (${b} − ${a}) = q × ${b - a}, along the field.`, "Along the field it gets stronger here. So the dipole is pulled to where the field is strong."],
            sense: "A dipole that lies along the field always goes to the stronger field, whichever way the arrows of the field point.",
            because: "Its energy is −p E, which is lower where E is larger. And things move to where their energy is lower.",
          };
        },
      ],
      3: [
        (r) => {
          const p = r.pick([20, 30, 40, 50]), strong = r.pick([400, 500, 800]), weak = r.pick([20, 30, 50]), steep = r.pick([10, 20, 30]), mid = r.pick([1, 2, 3]);
          return {
            question: `A small rod with a dipole moment of ${p} pC·m lies along the field at three places. (1 pC is 10⁻¹² C.) At A the field is ${strong},000 V/m and the same all around. At B it is ${weak},000 V/m and grows by ${steep},000 V/m with each centimeter. At C it is 100,000 V/m and grows by ${mid},000 V/m with each centimeter. Where is it pulled hardest?`,
            right: ["At B", `Only the slope of the field counts, and it is steepest at B: F = ${p} × 10⁻¹² × ${num(steep * 1e5)} = ${num(p * steep * 1e-7)} N.`],
            wrong: [["At A, where the field is strongest", "There the field is even, so the two ends are pulled equally hard in opposite directions. Nothing is left over.", "strong-is-enough"], ["At C, where the field is strong and also grows", `It does pull there, but only with ${num(p * mid * 1e-7)} N. The strength itself does not come into F = p dE/dx.`, "strong-is-enough"], ["Nowhere, because the rod is neutral", "It is neutral, but its two ends sit at different places, and at B and C the field there is different.", "neutral-means-nothing"]],
            solution: ["The force on a dipole is F = p dE/dx: the dipole moment times the slope of the field.", "At A the slope is zero, so the force is zero.", `At B the field grows by ${steep},000 V/m in 0.01 m, so the slope is ${num(steep * 1e5)} V/m for each meter. F = ${p} × 10⁻¹² × ${num(steep * 1e5)} = ${num(p * steep * 1e-7)} N.`, `At C the slope is ${num(mid * 1e5)}, so F is only ${num(p * mid * 1e-7)} N.`],
            sense: "It is like a hill. You roll because it is steep, not because it is high.",
            because: `Say the rod is 1 cm long. Then it has ${p / 10} nC at each end, and at B the field at one end is ${steep},000 V/m stronger than at the other. The difference of the two forces is ${p / 10} × 10⁻⁹ × ${steep},000 = ${num(p * steep * 1e-7)} N.`,
          };
        },
        (r) => {
          const ball = r.pick(["A small charged ball", "The charged tip of a pen", "The charged knob of a machine"]), n = r.pick([2, 3]);
          return {
            question: `${ball} pulls on a neutral crumb of paper. The field makes the crumb a dipole: the stronger the field, the stronger the dipole. You move the crumb ${n === 2 ? "twice" : "three times"} as far away. How much weaker does the pull get?`,
            right: [`${n ** 5} times`, `The dipole gets ${n}² times weaker, and the slope of the field ${n}³ times. Together that is ${n}⁵ = ${n ** 5}.`],
            wrong: [[`${n ** 2} times, by the inverse square`, "That is the rule for the force on a charge. The crumb is neutral, and what pulls it is p times the slope of the field.", "fades-like-one"], [`${n ** 3} times, because the slope of the field goes with 1/r³`, "That would do for a dipole that stays the same. But this one is made by the field, so it gets weaker as well.", "other-changes-too"]],
            solution: ["The field of a small ball goes with 1/r², and its slope with 1/r³.", "The dipole of the crumb is made by the field, so it also goes with 1/r².", `F = p dE/dx goes with 1/r² × 1/r³ = 1/r⁵, and ${n}⁵ = ${n ** 5}.`],
            sense: "That fits what you see: paper does nothing for a long time, and then it suddenly jumps the last centimeter.",
            because: "The energy of a dipole that the field has made goes with the square of the field, so with 1/r⁴. The force is the slope of the energy, which has one more r below: 1/r⁵.",
          };
        },
        (r) => {
          const [ball, small] = r.pick([["A light metal ball", "a little plus charge"], ["A ball of foil on a thread", "a little plus charge"], ["A metal-coated ping-pong ball", "a trace of plus charge"]] as const);
          return {
            question: `${ball} carries ${small}. From far away a strong plus charge pushes it away, as you would expect. Now you bring the strong charge very close. What can happen?`,
            right: ["The push turns into a pull", "Close by the electrons in the ball shift toward the strong charge. The near side becomes minus, and close enough its pull beats the push on the small charge."],
            wrong: [["The push only gets stronger, for like charges always push", "Two single charges do. But a ball is full of charges that can shift, and close by that matters more than its small total.", "part-left-out"], ["The push stops at zero, for the ball then feels nothing", "It does pass through zero at one distance. But closer in, the shifted charge goes on winning.", "part-left-out"]],
            solution: ["Two things are at work. The small total charge is pushed, and the shifted charge is pulled.", "The push on the total goes with 1/r². The pull on the shifted charge grows much faster as you come close.", "Far away the push wins. Close by the pull wins, and in between there is one distance where the two are equal."],
            sense: "So a push proves that two things have the same sign, but a pull does not prove that they have opposite signs.",
            because: "In the picture with images there is one image of opposite sign near the front, and the rest sits at the middle. When you come close, the distance to the front image goes to nothing, and its pull grows without limit.",
          };
        },
        (r) => {
          const hz = r.pick([50, 60, 1000]);
          return {
            question: `The charge on a metal rod changes its sign ${hz === 1000 ? "2,000" : hz * 2} times a second. A bit of dry paper hangs beside it on a thread. What does the paper do?`,
            right: ["It is pulled toward the rod all the time", "Each time the rod changes its sign, the electrons in the paper shift the other way. For both signs the result is a pull."],
            wrong: [["It is pulled and pushed by turns, so on average nothing happens", "A push would come only if the paper kept its shift while the rod changes. But the shift follows the field at once.", "other-changes-too"], ["Nothing, because the paper is neutral", "It is neutral, but the field near the rod is uneven, and that is enough for a pull on the shifted charge.", "neutral-means-nothing"]],
            solution: ["When the rod is plus, the electrons in the paper come forward. The near side is minus: a pull.", "When the rod is minus, they are pushed back. The near side is plus: again a pull.", "In between, when the rod has no charge for a moment, there is no force. So it is a pull that throbs, but never a push."],
            sense: "Biologists sort cells with fields that change their sign a million times a second. It works for the same reason.",
            because: "The force goes with field times slope of the field. Turn both signs around, and the product is the same.",
          };
        },
        (r) => {
          const sign = r.pick(["plus", "minus"]);
          return {
            question: `A neutral ball of foil hangs between two large plates at high voltage and does not move. Now one plate is replaced by a needle with ${sign} charge. What does the ball do?`,
            right: ["It moves toward the needle", "Around a needle the field gets stronger as you come closer, so the near end of the ball's dipole is pulled harder."],
            wrong: [["It still does not move, for the ball is still neutral", "Neutral it was before as well. What has changed is the field: it is no longer even.", "neutral-means-nothing"], [`It moves away from the needle, because the needle is ${sign}`, "The sign does not matter. The charge in the ball shifts so that the side near the needle gets the opposite sign.", "other-changes-too"]],
            solution: ["Between two large plates the field is even. The ball becomes a dipole, but both ends are pulled equally hard.", "The field of a needle crowds together at its tip. So now the end of the ball near the needle sits in a stronger field.", "The near end has the opposite sign to the needle, and it wins: the ball moves toward the needle."],
            sense: "This is why dust gathers on thin wires and sharp edges at high voltage, though the dust is neutral.",
            because: "A dipole made by the field lowers its energy where the field is stronger, and here the field is strongest at the tip.",
          };
        },
      ],
    }),
  },
  {
    id: "average-rule", name: "The rule of averages in empty space", concept: true,
    spot: "The question is about the voltage where there is no charge: whether it can have a peak, what it is in the middle, or whether there can be a second answer.",
    teach: [
      "Think of a thick stone wall that is warm on one side and cold on the other. Once everything has settled, no spot inside the stone can be warmer than all the stone around it, or heat would flow away from it on every side and it would cool. Each spot ends up at the average of its surroundings.",
      "The voltage in empty space follows the same rule. Draw a small ball around a point. If there is no charge in it, as much field goes out through its skin as comes in. So the average of the voltage over the skin does not change when the ball shrinks, and in the end it is the value in the middle.",
      "From this follow three things. There is no peak and no pit in empty space, because an average is never the largest or the smallest. A closed metal box with nothing in it has the same voltage all through. And there is only one answer: if two fields fitted the same metal and the same charges, take their difference. It is zero on all the metal and has no peaks, so it is zero everywhere.",
      "The last one is what makes tricks legal. However you found a field that fits, by guessing or with an image, it is the true one.",
    ],
    see: {
      demo: { plot: "notrap" },
      guess: "Two equal plus charges stand on two sides of the center. Leave the strength of the others at 0. At a distance of 0.2 the curve toward the pair has gone up by 0.08. How much must the voltage go down straight across, if the center is the average of its surroundings?",
      saw: "Straight across it goes down by 0.04, only half as much. But there are two directions across, one sideways and one toward you. Together they make up for the rise toward the pair. That is the rule of averages.",
    },
    plan: [
      "Ask first: is there really no charge at that spot? Only then does the rule hold.",
      "The voltage in the middle of an empty ball is the average over its skin.",
      "So the highest and the lowest voltage lie on metal or on charges, never in empty space.",
      "Two answers for the same metal? Take their difference, and ask where it could have a peak.",
    ],
    say: {
      ask: "You guessed a field with an image charge. How can you be so sure that nature does not choose another one?",
      points: ["The guess fits the voltage on all the metal", "It fits the charges that are really there", "The difference to any other answer would be zero on the metal", "Without charge it can have no peak and no pit, so it is zero everywhere"],
      model: "My guess has the right voltage on all the metal, and the right charges in the space between. Suppose nature had another answer. Then I subtract the two. The difference is zero on all the metal, and no charge is left in it, so it can have no peak and no pit anywhere. A thing that is zero at the edges and has neither hills nor holes is zero everywhere. So the two answers are the same one.",
    },
    step: "The hard problem",
    before: { lesson: "gauss-law", what: "why as much field goes out of an empty ball as comes in, and why no charge can be trapped" },
    make: fromCases({
      1: [
        (r) => {
          const mean = r.pick([40, 50, 60, 70, 80]), low = mean - r.pick([30, 40]), high = mean + r.pick([15, 20, 25]), size = r.pick(["1 mm", "2 mm", "1 cm"]);
          return {
            question: `Somewhere in empty space you measure the voltage all over the skin of a small ball with a radius of ${size}. The lowest value is ${low} V, the highest is ${high} V, and the average is ${mean} V. What is the voltage in the middle of the ball?`,
            right: [`${mean} V`, "There is no charge in the ball, so the value in the middle is the average over the skin."],
            wrong: [[`${(low + high) / 2} V`, "That lies halfway between the lowest and the highest. But the average counts every piece of the skin, not only the two extreme ones.", "part-left-out", [`(${low} + ${high}) / 2 = ${(low + high) / 2}`]], [`More than ${high} V, because it builds up in the middle`, "Without charge nothing builds up. A peak in the middle would need plus charge there.", "empty-has-no-rule"], ["That cannot be known without measuring", "It can. In empty space the voltage has to follow a rule: the middle is the average.", "empty-has-no-rule"]],
            solution: ["The ball is empty, so as much field goes out through its skin as comes in.", "That means: if the ball shrinks, the average over its skin does not change.", `Shrink it to nothing, and the average is the value in the middle itself: ${mean} V.`],
            sense: "It does not matter which charges make the voltage, or how far away they are.",
            because: "Check it with one charge far away. On the near side of the ball its voltage is higher, on the far side lower, and the sum k q / r over all pieces comes out as if they all sat in the middle.",
          };
        },
        (r) => {
          const V = r.pick([12, 100, 230, 500, 1000, 5000]), box = r.pick(["metal box", "metal can", "metal pot with its lid on", "hollow metal ball"]);
          return {
            question: `A closed ${box} is kept at ${num(V)} volts. There is no charge inside, only air. What is the voltage in the middle?`,
            right: [`${num(V)} volts, just as at the walls`, "Everywhere at the edge it has this value, and in between there are no peaks and no pits."],
            wrong: [["0 volts, because there is no charge and no field", "There is no field, that is true. But no field means that the voltage does not change on the way in, not that it is zero.", "field-or-voltage"], [`More than ${num(V)} volts, because it comes from all sides`, "Voltages of the walls do not add up in the middle. The middle is an average, and the average of equal values is that value.", "empty-has-no-rule"]],
            solution: [`All the walls are at ${num(V)} V.`, "Inside there is no charge, so the voltage can have neither a peak nor a pit there.", `It cannot go above ${num(V)} V, and not below it either. So it is ${num(V)} V everywhere.`],
            sense: "A mouse in there could play with a voltmeter and would find no difference anywhere.",
            because: "To carry a small charge from the wall to the middle takes no work, because there is no field inside. So both places have the same voltage.",
          };
        },
        (r) => {
          const up = r.chance(0.5), who = r.pick(PEOPLE);
          return {
            question: `${who} measures the voltage in a region and finds a spot where it is ${up ? "higher" : "lower"} than at all the points around it, on every side. What must be at that spot?`,
            right: [up ? "Plus charge" : "Minus charge", `In empty space there is no ${up ? "peak" : "pit"}. A ${up ? "peak needs plus" : "pit needs minus"} charge.`],
            wrong: [[up ? "Minus charge" : "Plus charge", `Around ${up ? "minus" : "plus"} charge the voltage is ${up ? "lower than" : "higher than"} farther out, k q / r with that sign. So it makes a ${up ? "pit" : "peak"}.`, "sign-lost"], [`Nothing has to be there, a ${up ? "peak" : "pit"} can also come from metal around it`, "Whatever stands around, an empty spot has the average voltage of its surroundings.", "empty-has-no-rule"]],
            solution: ["In empty space the voltage at a spot is the average of the voltage around it.", `Here it is ${up ? "higher" : "lower"} than all of it. So the spot is not empty.`, `Downhill leads ${up ? "away from it on every side, so the field comes out of it" : "into it from every side, so the field ends there"}. That is what ${up ? "plus" : "minus"} charge does.`],
            sense: up ? "Think of the voltage around a small plus ball: the closer, the higher." : "Think of the voltage around a small minus ball: the closer, the lower.",
            because: `Draw a little ball around the spot. The field points ${up ? "outward" : "inward"} all over its skin, so by Gauss's law there is ${up ? "plus" : "minus"} charge in it.`,
          };
        },
        (r) => {
          const [a, b, c] = r.pick([[20, 50, 90], [0, 40, 100], [10, 30, 60], [5, 25, 80]] as const);
          return {
            question: `Three pieces of metal in a vacuum chamber are at ${a}, ${b} and ${c} volts. The walls of the chamber are at ${a} volts. There is no charge in the space between. What is the highest voltage anywhere in that space?`,
            right: [`${c} volts, right at the metal that has it`, "In empty space there is no peak, so the highest value lies at the edge."],
            wrong: [[`${a + b + c} volts, where all three work together`, "Nowhere do they add up like that. Each spot is an average of its surroundings, and an average is never above the highest value.", "empty-has-no-rule", [`${a} + ${b} + ${c} = ${a + b + c}`]], ["That depends on the shapes, it could be any value", "The shapes decide where the values in between lie. But above the highest metal it can never go.", "empty-has-no-rule"]],
            solution: ["Suppose that some empty spot had the highest voltage of all.", "It would be higher than its surroundings. But in empty space it has to be their average.", `So the highest value sits on the edge of the space, on the metal at ${c} V.`],
            sense: "The same holds for the lowest value.",
            because: "Follow the field backward, always uphill. The path cannot end in empty space, because there is no peak. It ends on metal, and there no value is higher than the highest one.",
          };
        },
      ],
      2: [
        (r) => {
          const plus = r.chance(0.5), sign = plus ? "plus" : "minus";
          return {
            question: `Two equal ${sign} charges stand 10 cm apart. Halfway between them the voltage is ${plus ? "lower" : "higher"} than at the other points of the line that joins them. Now step sideways, away from both. What does the voltage do?`,
            right: [plus ? "It falls" : "It rises", `You get farther from both ${sign} charges, so the voltage ${plus ? "falls" : "rises"}. The spot in the middle is a saddle.`],
            wrong: [[plus ? "It rises, for the middle is the lowest point" : "It falls, for the middle is the highest point", `Along the line that is true. Across it is the other way around. A real ${plus ? "pit" : "peak"} is not possible where there is no charge.`, "empty-has-no-rule"], ["It stays the same, because the field in the middle is zero", "The field is zero only at that very point. One step aside it is not.", "field-or-voltage"]],
            solution: [`Along the line the middle is the ${plus ? "lowest" : "highest"} point.`, "There is no charge in the middle, so the voltage there is the average of its surroundings.", `Some of the surroundings are ${plus ? "higher" : "lower"}. So others must be ${plus ? "lower" : "higher"}, and those lie to the sides.`],
            sense: `Check it with the distances: a step sideways takes you farther from both charges, and ${sign} charge makes the voltage ${plus ? "high" : "low"} close by.`,
            because: `At 5 cm from each charge the voltage is 2 k q / 5. After a step of 5 cm sideways both are 7.1 cm away, and it is 2 k q / 7.1, which is closer to zero.`,
          };
        },
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), way = r.pick(["a formula out of an old book", "a lucky guess", "a long sum on paper"]);
          return {
            question: `${a} finds the field around some charged metal with ${way}. ${b} finds it with a computer. Both answers have the right voltage on all the metal, and no charge in the empty space. What can you say?`,
            right: ["Both have found the same field", "Only one field fits the given voltages on the edges, so the two must agree everywhere."],
            wrong: [["The computer is right, and the other answer fits only by chance", "It does not matter how an answer was found. If it passes all the tests, it is the answer.", "empty-has-no-rule"], ["There can be several fields for the same metal, so both may be right in their own way", "Subtract one from the other. The difference is zero on all the metal. Where could it have a hill or a hole?", "empty-has-no-rule"]],
            solution: ["Take the difference of the two answers.", "On all the metal it is zero, because both have the same voltage there. And it has no charge in the space between.", "So it can have no peak and no pit there. It is zero everywhere, and the two answers are equal."],
            sense: "This is why it is worth learning a bag of tricks: a trick that fits is as good as a proof.",
            because: "Nature herself could not choose between two fields for the same metal and the same voltages. And in every experiment the same field comes out again.",
          };
        },
        (r) => {
          const V = r.pick([0, 20, 50, 100]), thing = r.pick(["a very thin sheet of metal foil", "a thin shell of metal", "a sheet of copper as thin as a hair"]);
          return {
            question: `You know a field and its surfaces of equal voltage. Now you lay ${thing} exactly into the surface where the voltage is ${V} V, and you keep it at ${V} V. What happens to the field on both sides?`,
            right: ["Nothing, it stays as it was", "Metal has one voltage all over, and that surface had one voltage already."],
            wrong: [["It is cut off, for metal keeps fields out", "Metal does cut the space in two. But on each side the charges and the voltage at the edge are the same as before, so the field is the same, too.", "part-left-out"], ["It gets stronger near the metal, because charge gathers on it", "Charge does gather, but on both faces, minus on the one and as much plus on the other. Outside the thin metal the fields of these two layers cancel. So nothing changes there.", "part-left-out"]],
            solution: ["Metal has the same voltage at every point.", `That surface already had ${V} V everywhere, so the old field still fits.`, "Only one field fits. So the old one is the new one."],
            sense: "That is where images come from: take the flat plane between a charge and its twin, and put metal there.",
            because: "The field crosses such a surface at a right angle. That is just what it has to do at metal, so no charge in the foil is pushed along it.",
          };
        },
        (r) => {
          const a = r.pick([2, 3, 4, 5]), b = r.pick([1, 2, 6]), sum = a + b;
          return {
            question: `At a spot in empty space the voltage bends upward along x, like the bottom of a bowl, with a bend of ${a}. Along y it also bends upward, with a bend of ${b}. How does it bend along z?`,
            right: [`Downward, with ${sum}`, "In empty space the three bends add up to zero."],
            wrong: [["Upward as well, for the spot is a pit", "Then the voltage would be lower there than all around it. In empty space it has to be the average.", "empty-has-no-rule"], ["Not at all, because the other two decide", "The three always go together: ∇²φ = 0 means that their sum is zero.", "part-left-out"], ...(a === b ? [] : [[`Downward, with ${Math.abs(a - b)}`, "Both of the others bend upward, so the third has to make up for their sum, not for their difference.", "sign-lost"] as [string, string, string]])],
            solution: ["In empty space ∇²φ = 0: the bends along x, y and z add up to zero.", `${a} + ${b} + bend along z = 0.`, `So the bend along z is −${sum}, which is downward like the top of a hill.`],
            sense: "It is a saddle, as always in empty space: a dip in some directions and a hump in another.",
            because: "Compare the spot with its six neighbors, two along each direction. Their average has to be the value at the spot. If four of them are higher, the other two have to be lower by as much in total.",
          };
        },
      ],
      3: [
        (r) => {
          const n = r.pick([2, 3, 10]), pieces = r.pick(["Four", "Five", "Seven"]);
          return {
            question: `${pieces} pieces of metal with odd shapes stand in empty space, each at its own voltage. Now every one of these voltages is made ${n} times as large. What happens to the field?`,
            right: [`Everywhere it gets ${n} times as strong and keeps its shape`, `The old voltages times ${n} fit the new metal, and only one field fits.`],
            wrong: [["That cannot be said without a new calculation, for the charges move", `Try ${n} times the old field. It fits on all the metal and has no charge in between. So it is the answer, whatever the charges have to do for it.`, "empty-has-no-rule"], [`It gets ${n} times as strong near the metal, and hardly changes far away`, "Far away it follows the same rule as close by. All the voltages are multiplied, so their slopes are, too.", "part-left-out"]],
            solution: [`Take the old field and multiply it by ${n} everywhere.`, `On each piece of metal that gives ${n} times the old voltage, which is just what is asked for. In the empty space there is still no charge.`, "So this field fits, and there is only one that does."],
            sense: "The same fact makes Q = C V true: for given pieces of metal the charge goes in step with the voltage.",
            because: `The charge on the metal is ε₀ times the field at its skin. With ${n} times the charge at every spot, the voltage k q / r of each bit is ${n} times as large, and so is the sum.`,
          };
        },
        (r) => {
          const q = r.pick([1, 2, 5]), place = r.pick(["close to the wall", "right where the wall meets the bottom", "exactly in the middle"]);
          return {
            question: `A ball that carries ${micro(q)} is brought near a closed metal can, and then moved around it. Inside the can there is only air, and a tiny probe sits ${place}. What does the probe tell you about the field in there?`,
            right: ["It is zero all the time", "The can is at one voltage all around, and with nothing inside the only field that fits is no field."],
            wrong: [["It is weak but not zero, for some of the field gets through", "What could it look like? It would need places of higher and lower voltage inside, and there are no peaks and no pits without charge.", "empty-has-no-rule"], ["It is zero only while the ball does not move", "At the speed of a hand the electrons in the metal are always at their places in time. The can is at one voltage at every moment.", "empty-has-no-rule"], [place === "exactly in the middle" ? "It is zero here, but not near the walls" : "It is zero in the middle, but not here", "The voltage is the same all through the can, so it has no slope anywhere.", "part-left-out"]],
            solution: ["The electrons in the can move until all of it is at one voltage.", "Inside there is no charge. So the voltage there can have no peak and no pit, and it is everywhere the same as on the wall.", "Where the voltage is the same everywhere it has no slope, and so there is no field."],
            sense: "That is why sensitive instruments are put in metal boxes.",
            because: "One answer is easy to see: the same voltage everywhere, and no field. It fits the wall and the empty inside. And there is only one answer.",
          };
        },
        (r) => {
          const V = r.pick([5, 12, 40]), inside = r.chance(0.5);
          return {
            question: `On the skin of a ball in space the voltage is ${V} V on average. In the middle of the ball it is more, ${V * 2} V. What follows from that?`,
            right: ["There is plus charge somewhere in the ball", "Without charge in it the middle would have the average. More than the average needs plus charge inside."],
            wrong: [["The ball is too large, for the rule holds only for tiny balls", "It holds for a ball of any size, as long as it is empty.", "empty-has-no-rule"], [inside ? "There is minus charge in the ball" : "There is a strong plus charge outside, close to the ball", inside ? "Minus charge would pull the middle down below the average." : "Charges outside change the average and the middle by the same amount. Only what is inside can make a difference.", inside ? "sign-lost" : "part-left-out"]],
            solution: ["For an empty ball the value in the middle is the average over its skin.", `Here ${V * 2} V is more than ${V} V, so the ball is not empty.`, "The voltage rises toward plus charge. So there is plus charge in it."],
            sense: "A computer that knows the voltages on a grid can find hidden charges in just this way.",
            because: "By Gauss's law plus charge in the ball sends field out through its skin. Then the average falls as the ball grows, so it is lower at the skin than in the middle.",
          };
        },
        (r) => {
          const metal = r.pick(["a wide metal plate", "a metal ball that is wired to the ground", "a wide metal floor"]);
          return {
            question: `A charge stands in front of ${metal}. To find the field, somebody puts an imaginary charge behind the surface of the metal, where there really is none. Why is that allowed?`,
            right: ["On our side it changes no charge, and it gives the metal one voltage", "Only one field fits the real charges on our side and the voltage at the edge. How it was found does not matter."],
            wrong: [["Because the metal really has a small charge at that spot", "There is nothing there. The real charge is spread out over the front of the metal, and it only looks as if there were one behind.", "empty-has-no-rule"], ["It is not really allowed, but it is close enough far away", "It is exact, right up to the metal. No other field fits.", "empty-has-no-rule"], ["Because the field behind the metal is the same as in front", "Behind the surface the made-up picture is wrong. It is used only on the side where the real charge is.", "part-left-out"]],
            solution: ["Ask for the field on our side only. There the charge is given, and the metal at the edge has one voltage.", "The charge and its image give a field with just that charge on our side, and with one voltage all over the surface.", "There is only one such field. So it is the true one on our side."],
            sense: "On the other side of the surface the image says nothing. Inside the metal there is no field at all.",
            because: "Take the difference between the true field and the one with the image, on our side. It has no charge and is zero at the edge, so it has no peaks. It is zero.",
          };
        },
      ],
    }),
  },
  {
    id: "image-charge", name: "A charge and its mirror image",
    spot: "A charge stands in front of metal, a wide plate or a ball, and you want the pull on it, the field at the metal, or the work to take it away.",
    teach: [
      "The charge in the metal is a crowd. Every bit of it pulls at our charge from another spot, and to add all that up is hard. But the crowd has arranged itself so that from outside it looks like one single charge behind the surface. You may forget the crowd and work with that one.",
      "Behind a wide plate it has the same size and the opposite sign, and it stands as far behind the plate as the real one stands in front. With 5 cm to the plate the two are 10 cm apart. In k q² / r² that r is the 10, not the 5. If you forget it, your force is four times too large.",
      "In a round ball the image is smaller and sits between the middle and the skin. With radius a, and the charge at b from the middle, it sits at a²/b and has the charge −q a/b. Take a = 6 and b = 12: the image sits at 3 and has half the charge. If the ball is neutral and not wired to the ground, it cannot gain charge. Then a second image, +q a/b, sits in the middle.",
      "The image follows you. If you pull the charge away, the image goes away as well, and the force falls quickly. That matters when you work out the energy.",
    ],
    see: {
      demo: { plot: "platecharge" },
      guess: "The charge hangs 5 cm above the plate. The field straight below it is 7.2 thousand V/m. You raise the charge to 10 cm. Will the field below it be half as strong? And the pull?",
      saw: "Both fall to a quarter: the field to 1.8 thousand V/m, the pull from 0.90 to about 0.23 millionths of a newton. The curve gets lower and wider. The charge in the plate spreads out, but in all it stays the same.",
    },
    plan: [
      "Draw the metal, the charge and its image. Behind a plate: the same distance, the opposite sign. In a ball: at a²/b, with −q a/b.",
      "Is a ball neutral and not grounded? Then put a second image, +q a/b, in its middle.",
      "Measure from the real charge to each image. Work out each force with Coulomb's law, and add with signs.",
      "For the work, remember that the image moves as well: add up the force along the way.",
    ],
    say: {
      ask: "A charge is held 10 cm in front of a big metal plate. Why do you put 20 cm into Coulomb's law, and not the 10 cm to the plate?",
      points: ["The charge in the plate is spread out over its surface", "From outside it acts like one charge of opposite sign behind the plate", "This image is as far behind as the real charge is in front", "Coulomb's law needs the distance between two charges, here 20 cm"],
      model: "The plate does not pull from one spot. Its charge is spread out over the surface, much of it far to the side. All together it acts like a single charge of opposite sign that sits 10 cm behind the plate. Coulomb's law asks for the distance between two charges. From mine to the image that is 10 cm to the plate and 10 cm more, so 20 cm.",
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
        ["A ping-pong ball with metal paint on it", [10, 15, 20, 25, 30, 40], [8, 10, 12, 15, 20]],
      ] as const), nC = r.pick(amounts), h = r.pick(heights);
      if (level === 1) {
        if (r.chance(0.5)) {
          const F = (K * (nC * 1e-9) ** 2) / (2 * h * 0.01) ** 2, uN = F * 1e6;
          return {
            question: `${holder} carries ${bil(nC)}. Its middle is ${h} cm in front of a large metal plate. How strongly is it pulled toward the plate, in millionths of a newton? Use k = 9 × 10⁹.`,
            right: { value: uN, why: `The image is ${h} cm behind the plate, so ${2 * h} cm away: 9 × 10⁹ × (${num(nC * 1e-9)})² / ${below(2 * h * 0.01)}² = ${num(F)} N.` },
            wrong: [
              { value: 4 * uN, why: `You used the ${h} cm to the plate. The image is as far behind the plate as the charge is in front, so the two are ${2 * h} cm apart.`, mistake: "distance-to-metal", work: [`9 × 10⁹ × (${num(nC * 1e-9)})² / ${below(h * 0.01)}² = ${num(4 * F)} N`] },
              { value: 2 * uN, why: "You doubled the distance but did not square the 2. The force goes with 1/r².", mistake: "grows-evenly", work: [`${num(4 * F, 4)} / 2 = ${num(2 * F)} N`] },
              { value: F, why: "That is in newtons. The question asks for millionths of a newton.", mistake: "powers-of-ten", work: [`F = ${num(F)} N`] },
            ],
            typed: { unit: "µN", hint: "Put the image behind the plate, as far as the charge is in front. How far apart are the two?" },
            solution: [`The plate acts like a single charge of −${num(nC)} nC, ${h} cm behind its surface.`, `The charge and its image are 2 × ${h} = ${2 * h} cm apart, or ${num(2 * h * 0.01)} m.`, `F = 9 × 10⁹ × (${num(nC * 1e-9)})² / ${below(2 * h * 0.01)}² = ${num(F)} N, or ${num(uN)} millionths.`],
            sense: `That is the weight of ${num(uN / 9.8, 2)} milligrams, and a grain of sugar has about half a milligram. It is a pull for either sign of charge.`,
            proof: () => K * (nC * 1e-9) ** 2 * pullOfPlate(h * 0.01) * 1e6,
          };
        }
        const [a, b] = r.pick([[6, 9], [6, 12], [6, 15], [6, 18], [4, 10], [4, 8], [4, 16], [5, 10], [5, 20], [5, 8], [8, 10], [8, 16], [8, 20], [10, 16], [10, 20], [10, 25], [12, 16], [12, 18], [12, 20], [3, 5], [3, 6], [3, 10], [2, 5], [2, 8]] as const), charge = r.chance(0.45), q = r.pick([5, 8, 10, 12, 15, 20, 24, 30, 40]), place = (a * a) / b, img = (q * a) / b;
        if (charge) return {
          question: `A metal ball with a radius of ${a} cm is wired to the ground. A charge of ${q} nC stands ${b} cm from its middle. How large is the image charge in the ball, in nC, with its sign?`,
          right: { value: -img, why: `The image is −q a/b = −${q} × ${a} / ${b} = ${num(-img)} nC.` },
          wrong: [
            { value: -q, why: "That is the image in a flat plate. In a round ball not only its place changes, but also its size, by the factor a/b.", mistake: "other-changes-too", work: [`As in a flat mirror: −${q}`] },
            { value: img, why: "The size is right. But a charge calls the opposite charge into the metal, so the sign turns around.", mistake: "sign-lost", work: [`${q} × ${a} / ${b} = ${num(img)}`] },
            { value: (-q * b) / a, why: "The fraction is upside down. The image is smaller than the charge itself.", mistake: "upside-down", work: [`−${q} × ${b} / ${a} = ${num((-q * b) / a)}`] },
          ],
          typed: { unit: "nC", hint: "−q a/b, with a the radius and b the distance of the charge from the middle." },
          solution: ["The ball is grounded, so its voltage is zero. The image has to cancel the voltage of the charge all over the skin.", "Every point of the skin is closer to the image than to the charge, by the factor a/b. So the image has to be smaller by the same factor.", `−q a/b = −${q} × ${a} / ${b} = ${num(-img)} nC.`],
          sense: `The image stands for real charge, which came up from the ground through the wire. If the ${q} nC stood farther away, less of it would come.`,
          proof: () => -q * imageIn(a, b).share,
        };
        return {
          question: `A charge stands ${b} cm from the middle of a grounded metal ball with a radius of ${a} cm. How far from the middle of the ball is its image?`,
          right: { value: place, why: `a²/b = ${a}² / ${b} = ${a * a} / ${b} = ${num(place)} cm.` },
          wrong: [
            { value: a - (b - a), why: `You put the image as far behind the skin as the charge is in front. That holds for a flat mirror, not for a round one.`, mistake: "other-changes-too", work: [`${b} − ${a} = ${b - a} cm in front, so ${b - a} cm behind the skin`, `${a} − ${b - a} = ${2 * a - b} cm`] },
            { value: a / b, why: "That is the size of the image as a share of the charge. Its place is a²/b.", mistake: "stopped-early", work: [`${a} / ${b} = ${num(a / b)}`] },
            { value: (b * b) / a, why: "You changed the two around. That would be outside the ball, but the image is inside.", mistake: "upside-down", work: [`${b}² / ${a} = ${num((b * b) / a)} cm`] },
            { value: a - place, why: "That is how deep the image sits under the skin. The question asks for its distance from the middle.", mistake: "stopped-early", work: [`${a} − ${num(place)} = ${num(a - place)} cm`] },
          ].filter((w) => w.value > 0),
          typed: { unit: "cm", hint: "a²/b, with a the radius and b the distance of the charge from the middle." },
          solution: [`The image in a ball sits at a²/b from the middle, on the line to the charge.`, `a²/b = ${a} × ${a} / ${b} = ${num(place)} cm.`],
          sense: `It has to be less than the ${a} cm of the radius, because the image is inside. The farther away the charge, the closer to the middle.`,
          proof: () => imageIn(a, b).place,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const nC = r.pick([2, 3, 4, 5, 6, 8]), [a, b] = r.pick([[6, 12], [4, 8], [5, 10], [6, 10], [8, 12], [10, 20], [3, 6], [6, 15], [4, 10], [8, 16], [10, 15], [5, 15], [3, 9]] as const), img = a / b, gap = b - (a * a) / b, F = (K * (nC * 1e-9) ** 2 * img) / (gap * 0.01) ** 2, uN = F * 1e6;
          return {
            question: `A metal ball with a radius of ${a} cm is wired to the ground. A small bead with ${bil(nC)} is held ${b} cm from the middle of the ball. How strongly is the bead pulled, in millionths of a newton? Use k = 9 × 10⁹.`,
            right: { value: uN, why: `The image has ${num(nC * img)} nC and sits ${num((a * a) / b, 5)} cm from the middle, so ${num(gap, 5)} cm from the bead. That gives ${num(F)} N.` },
            wrong: [
              { value: uN / img, why: `You gave the image the full ${nC} nC. In a ball it has only the share a/b, here ${num(img)}.`, mistake: "other-changes-too", work: [`9 × 10⁹ × (${num(nC * 1e-9)})² / ${below(gap * 0.01, 5)}² = ${num(F / img)} N`] },
              { value: (uN * gap ** 2) / (b - a) ** 2, why: `You measured from the bead to the skin of the ball, ${b - a} cm. The image sits deeper.`, mistake: "distance-to-metal", work: [`${b} − ${a} = ${b - a} cm`, `F = ${num((F * gap ** 2) / (b - a) ** 2)} N`] },
              { value: (uN * gap ** 2) / b ** 2, why: `You measured to the middle of the ball, ${b} cm. The image sits ${num((a * a) / b, 5)} cm from the middle, on your side.`, mistake: "distance-to-metal", work: [`F = ${num((F * gap ** 2) / b ** 2)} N`] },
            ],
            typed: { unit: "µN", hint: "First the image: where does it sit, and how large is it? Then Coulomb's law between the two." },
            solution: [`The image sits at a²/b = ${a * a} / ${b} = ${num((a * a) / b, 5)} cm from the middle, on the line to the bead.`, `Its size is q a/b = ${nC} × ${a} / ${b} = ${num(nC * img)} nC, with the opposite sign.`, `From the bead to the image it is ${b} − ${num((a * a) / b, 5)} = ${num(gap, 5)} cm = ${num(gap * 0.01, 5)} m.`, `F = 9 × 10⁹ × ${num(nC * 1e-9)} × ${num(nC * img * 1e-9, 5)} / ${below(gap * 0.01, 5)}² = ${num(F)} N, or ${num(uN)} millionths.`],
            sense: `A flat plate at the same ${b - a} cm would pull with ${num((K * (nC * 1e-9) ** 2 * 1e6) / (2 * (b - a) * 0.01) ** 2)} millionths. A ball is smaller, so it has less to pull with.`,
            proof: () => { const i = imageIn(a, b); return (K * (nC * 1e-9) ** 2 * i.share * 1e6) / ((b - i.place) * 0.01) ** 2; },
          };
        }
        if (kind === 1) {
          const n = r.pick([2, 3, 4, 5]), up = r.pick([2, 3, 4, 5]) * n, F = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30]), charge = 2 * up * 0.01 * Math.sqrt((F * 1e-6) / K), who = charge < 7e-9 ? "A bead on a silk thread" : charge < 2.5e-8 ? "A small metal ball on a plastic rod" : "A ping-pong ball with metal paint on it", closer = r.chance(0.6), [h1, h2] = closer ? [up, up / n] : [up / n, up], [F1, F2] = closer ? [F, F * n * n] : [F * n * n, F];
          return {
            question: `${who} carries some charge. Its middle is ${h1} cm above a wide metal table, and the charge in the table pulls it down with ${num(F1)} µN, millionths of a newton. (Its own weight does not count here.) How strong is the pull when it is ${h2} cm above the table?`,
            right: { value: F2, why: `The distance to the image changes by the same factor as the height, ${n}. The pull goes with 1/r², so it changes by ${n * n}: ${num(F2)} µN.` },
            wrong: [
              { value: closer ? F1 * n : F1 / n, why: "You let the pull change evenly. It goes with one over the square of the distance.", mistake: "grows-evenly", work: [`${num(F1)} ${closer ? "×" : "/"} ${n} = ${num(closer ? F1 * n : F1 / n)}`] },
              { value: closer ? F1 / (n * n) : F1 * n * n, why: closer ? "Closer to the metal the pull gets stronger, not weaker." : "Farther from the metal the pull gets weaker, not stronger.", mistake: "upside-down", work: [`${num(F1)} ${closer ? "/" : "×"} ${n * n} = ${num(closer ? F1 / (n * n) : F1 * n * n)}`] },
              { value: closer ? F1 * 4 * n * n : F1 / (4 * n * n), why: "You counted the 2 of the image as well. But the image is twice as far away as the metal before and after, so that 2 drops out.", mistake: "upside-down", work: [`(2 × ${n})² = ${4 * n * n}`, `${num(F1)} ${closer ? "×" : "/"} ${4 * n * n} = ${num(closer ? F1 * 4 * n * n : F1 / (4 * n * n))}`] },
            ],
            typed: { unit: "µN", hint: "The image moves along with the charge. By which factor does the distance between the two change?" },
            solution: [`The image is as far below the surface as the charge is above it. At ${h1} cm the two are ${2 * h1} cm apart, at ${h2} cm they are ${2 * h2} cm apart.`, `That is a factor of ${n}. The pull goes with 1/r², so with ${n}² = ${n * n}.`, `${num(F1)} ${closer ? "×" : "/"} ${n * n} = ${num(F2)} µN.`],
            sense: closer ? "Close to the metal the pull grows quickly. Charged dust sticks to metal for that reason." : "A few steps back, and the metal is forgotten.",
            proof: () => (F1 * pullOfPlate(h2)) / pullOfPlate(h1),
          };
        }
        const E = (2 * K * nC * 1e-9) / (h * 0.01) ** 2, kv = E / 1000;
        return {
          question: `${holder} carries ${bil(nC)}. Its middle is ${h} cm above a wide metal floor. How strong is the field at the floor, straight below it? Use k = 9 × 10⁹, and give it in thousands of volts per meter.`,
          right: { value: kv, why: `The charge pushes field into the floor, and its image pulls as much the same way: 2 k q / h² = ${num(E)} V/m.` },
          wrong: [
            { value: kv / 2, why: "You counted only the charge itself. Its image makes just as much field there, in the same direction.", mistake: "part-left-out", work: [`9 × 10⁹ × ${num(nC * 1e-9)} / ${below(h * 0.01)}² = ${num(E / 2)} V/m`] },
            { value: kv / 8, why: `You measured from the charge to its image. But the spot at the floor lies halfway, ${h} cm from each of them, and both make a field there.`, mistake: "upside-down", work: [`9 × 10⁹ × ${num(nC * 1e-9)} / ${below(2 * h * 0.01)}² = ${num(E / 8)} V/m`] },
            { value: (2 * K * nC * 1e-9) / (h * 0.01) / 1000, why: `You divided by the distance once. That is the rule for a voltage. The field has the square below.`, mistake: "field-or-voltage", work: [`2 × 9 × 10⁹ × ${num(nC * 1e-9)} / ${below(h * 0.01)} = ${num((2 * K * nC * 1e-9) / (h * 0.01))}`] },
          ],
          typed: { unit: "thousand V/m", hint: "At the floor two fields add up: that of the charge above and that of the image below. Which way does each one point?" },
          solution: [`Two charges make the field: the real one ${h} cm above the floor, and the image ${h} cm below it.`, "At the spot between them both fields point the same way: away from the plus one and toward the minus one.", `Each is k q / h² = 9 × 10⁹ × ${num(nC * 1e-9)} / ${below(h * 0.01)}² = ${num(E / 2)} V/m.`, `Together ${num(E)} V/m, or ${num(kv)} thousand.`],
          sense: `Without the metal it would be half as much, ${num(kv / 2)} thousand. Dry air sparks at 3,000 thousand, so nothing happens here yet.`,
          proof: () => { const s = 1e-6, volt = (z: number) => K * nC * 1e-9 * (1 / (h * 0.01 - z) - 1 / (h * 0.01 + z)); return volt(s) / s / 1000; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const W = (K * (nC * 1e-9) ** 2) / (4 * h * 0.01), uJ = W * 1e6;
        return {
          question: `${holder} carries ${bil(nC)}. Its middle is ${h} cm in front of a large metal plate. How much work does it take to carry it very far away, in millionths of a joule? Use k = 9 × 10⁹. (The force at a distance z is k q² / (2 z)². Remember that adding up 1/z² from h to far away gives 1/h.)`,
          right: { value: uJ, why: `The force is k q² / (4 z²) all along the way. Added up from ${h} cm outward that is k q² / (4 h) = ${num(W)} J.` },
          wrong: [
            { value: 2 * uJ, why: "That would be the work if the image stayed where it is. But it moves away on its side as you do on yours, so the force falls faster, and only half the work is needed.", mistake: "other-changes-too", work: [`k q² / (2 h) = ${num(2 * W)} J`] },
            { value: 4 * uJ, why: `You used the distance to the plate in the force. The image is always twice as far away as the plate.`, mistake: "distance-to-metal", work: [`k q² / h = ${num(4 * W)} J`] },
            { value: uJ / (h * 0.01), why: "That is the force at the start, not the work. The force has to be added up along the way.", mistake: "stopped-early", work: [`k q² / (2 h)² = ${num(W / (h * 0.01))} N`] },
          ],
          typed: { unit: "µJ", hint: "The image moves away as well. So at a distance z the force is k q² / (4 z²). Add it up from the start to far away." },
          solution: [
            "At a distance z from the plate the image is 2 z away, so the pull is k q² / (2 z)² = k q² / (4 z²).",
            "The work is this force added up over the way, from h to very far. The sum of 1/z² over the way is 1/h.",
            `So W = k q² / (4 h) = 9 × 10⁹ × (${num(nC * 1e-9)})² / (4 × ${num(h * 0.01)}) = ${num(W)} J, or ${num(uJ)} millionths.`,
          ],
          sense: `Two real charges ${2 * h} cm apart would cost twice as much. Their field fills the space on both sides. Here there is a field only on one side of the plate.`,
          proof: () => { const far = 1 / (h * 0.01); return 1e6 * K * (nC * 1e-9) ** 2 * area((u) => pullOfPlate(1 / Math.max(u, 1e-9)) / Math.max(u, 1e-9) ** 2, 0, far, 20); },
        };
      }
      if (kind === 1) {
        const nC = r.pick([2, 3, 4, 5, 6, 8]), [a, b] = r.pick([[6, 12], [4, 8], [5, 10], [8, 12], [10, 20], [6, 10], [10, 15], [3, 6], [8, 10], [12, 20], [4, 6], [6, 9]] as const), s = a / b, gap = b - (a * a) / b, unit = K * (nC * 1e-9) ** 2 * 1e6, near = (unit * s) / (gap * 0.01) ** 2, middle = (unit * s) / (b * 0.01) ** 2, F = near - middle;
        return {
          question: `A neutral metal ball with a radius of ${a} cm stands on a glass foot, so no charge can get to it. A bead with ${bil(nC)} is held ${b} cm from its middle. How strongly is the bead pulled toward the ball, in millionths of a newton? Use k = 9 × 10⁹.`,
          right: { value: F, why: `The near image pulls with ${num(near, 4)} µN. The ball stays neutral, so an equal plus image sits in its middle and pushes with ${num(middle, 4)} µN. That leaves ${num(F, 4)}.` },
          wrong: [
            { value: near, why: "That would be right for a grounded ball. This one is neutral, so what gathers on the near side is missing elsewhere. A second image, in the middle, stands for that.", mistake: "part-left-out", work: [`Only the near image: ${num(near, 4)} µN`] },
            { value: near + middle, why: "The second image has the same sign as the bead. It pushes, so take it away.", mistake: "sign-lost", work: [`${num(near, 4)} + ${num(middle, 4)} = ${num(near + middle)} µN`] },
            { value: middle, why: "That is only the push of the image in the middle. The near image pulls, and it pulls harder.", mistake: "part-left-out", work: [`${num(middle, 4)} µN`] },
          ],
          typed: { unit: "µN", hint: "Two images: one of opposite sign at a²/b, and one of the same sign in the middle, so that the ball stays neutral." },
          solution: [
            `The first image: −${num(nC * s)} nC at a²/b = ${num((a * a) / b, 5)} cm from the middle. From the bead that is ${num(gap, 5)} cm.`,
            `It pulls with 9 × 10⁹ × ${num(nC * 1e-9)} × ${num(nC * s * 1e-9, 5)} / ${below(gap * 0.01, 5)}² = ${num(near / 1e6, 4)} N, or ${num(near, 4)} µN.`,
            `The ball has no charge in total. So a second image of +${num(nC * s)} nC sits in the middle, ${b} cm from the bead.`,
            `It pushes with 9 × 10⁹ × ${num(nC * 1e-9)} × ${num(nC * s * 1e-9, 5)} / ${below(b * 0.01)}² = ${num(middle / 1e6, 4)} N, or ${num(middle, 4)} µN.`,
            `What is left is a pull of ${num(near, 4)} − ${num(middle, 4)} = ${num(F, 4)} µN.`,
          ],
          sense: "The near image is always closer than the middle, so the pull always wins. A neutral thing is attracted, like the paper by the comb.",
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
        question: `Two large metal plates meet at a right angle, like two walls in a corner. ${holder} carries ${bil(nC)}, and its middle is ${h} cm from each of them. Three images are needed: one of opposite sign behind each plate, and one of the same sign diagonally behind the corner. How strongly is it pulled toward the corner, in millionths of a newton? Use k = 9 × 10⁹.`,
        right: { value: F, why: `The two near images pull with ${num(one, 4)} µN each, at a right angle: ${num(one * Math.SQRT2, 4)} toward the corner. The far one pushes back with ${num(one / 2, 4)}. That leaves ${num(F)} µN.` },
        wrong: [
          { value: one * Math.SQRT2, why: "The third image is missing. Without it neither plate would be at one voltage.", mistake: "part-left-out", work: [`√2 × ${num(one, 4)} = ${num(one * Math.SQRT2, 4)} µN`] },
          { value: one * (2 - 0.5), why: "You added the two pulls as plain numbers. They point to the two walls, at a right angle.", mistake: "arrows-as-numbers", work: [`${num(one, 5)} + ${num(one, 5)} − ${num(one / 2, 5)} = ${num(one * 1.5, 4)} µN`] },
          { value: one * (Math.SQRT2 + 0.5), why: "The third image has the same sign as the real charge, so it pushes that away from the corner.", mistake: "sign-lost", work: [`${num(one * Math.SQRT2, 4)} + ${num(one / 2, 4)} = ${num(one * (Math.SQRT2 + 0.5))} µN`] },
          { value: 4 * F, why: `You used the ${h} cm to the plates. The images are twice as far away as the plates.`, mistake: "distance-to-metal", work: [`Each pull taken as ${num(4 * one)} µN`] },
        ],
        typed: { unit: "µN", hint: "Work out the pull of one near image first. The two near ones pull at a right angle. How far away is the third, and which way does it push?" },
        solution: [
          `Each near image is ${2 * h} cm away and pulls with 9 × 10⁹ × (${num(nC * 1e-9)})² / ${below(2 * h * 0.01)}² = ${num(one / 1e6)} N, or ${num(one, 4)} µN.`,
          `These two pulls are at a right angle. Together they are √2 times one of them, ${num(one * Math.SQRT2, 4)} µN, straight toward the corner.`,
          `The third image is √2 times as far away, so its force is half as large: ${num(one / 2, 4)} µN. It has the same sign as the real charge and pushes away from the corner.`,
          `${num(one * Math.SQRT2, 4)} − ${num(one / 2, 4)} = ${num(F)} µN.`,
        ],
        sense: `One plate alone would pull with ${num(one)} µN. The corner pulls a little less in all, and slantwise, into the corner.`,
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
    spot: "A neutral ball or drop that conducts sits in a field, and you want the field at its skin or near it, its dipole, or the pull on it.",
    teach: [
      "Think of the free electrons in the ball as a herd in a fenced field. The field from outside drives them all to one side. There they crowd together, and on the other side they are missing. But a crowd on one side and a lack on the other make a field of their own, against the one that drives them. They run until the two cancel. Then it is quiet inside the ball.",
      "From outside, such a ball looks like a dipole in its middle. How strong is it? Just strong enough that the whole skin is at one voltage. From the middle to the end of the ball the old field changes the voltage by E₀ a. The dipole must undo that: k p / a² = E₀ a. So p = a³ E₀ / k, which is the same as 4π ε₀ a³ E₀.",
      "Now stand at the end where the field leaves the ball. The old field gives 1 part. The dipole adds 2 k p / a³, and that is 2 parts. Together 3, for a pea as for a melon. Around the middle the dipole gives only 1 part, against the old field, and nothing is left.",
      "Walk away, and only the part of the dipole fades, with the cube. In front it is E₀ (1 + 2 a³/r³), beside the ball E₀ (1 − a³/r³), with r counted from the middle of the ball.",
    ],
    see: {
      demo: { plot: "dipoleangle" },
      guess: "Read these curves as the field of the ball's own dipole, right at its skin, counted in units of the old field. The old field is 1 and points along the arrow, everywhere. What do the two make together at 0°, and what at 90°?",
      saw: "At 0° the dipole gives 2, straight away from the ball and along the old field. Together 3. At 90° it gives 1, but against the arrow. Together 0. Now set the distance to 2, which is twice the radius. At 0° the dipole gives only 0.25, so there you have 1.25.",
    },
    plan: [
      "Two things make the field outside: the old even field, and the dipole of the ball. Both are always there.",
      "The dipole: p = a³ E₀ / k. It grows with the cube of the radius.",
      "In front, along the field, the dipole helps: E₀ (1 + 2 a³/r³). Beside the ball it works against the field: E₀ (1 − a³/r³).",
      "Measure r from the middle of the ball, not from its skin.",
    ],
    say: {
      ask: "Why is the field at the front of a metal ball three times the old field, no matter how large the ball is?",
      points: ["The old field is still there and gives one part", "The charge that has shifted makes the ball a dipole, and that adds two parts", "A larger ball has a stronger dipole, with the cube of the radius", "But you also stand farther from its middle, and the field fades with the cube, so the size drops out"],
      model: "Two fields add up there. The old one gives one part. The shifted charge makes the ball a dipole, and right at its end that adds two more parts, just what it takes to keep the inside free of field. A ball twice as wide has a dipole eight times as strong. But at its skin I am also twice as far from its middle, and a dipole's field is eight times weaker there. So the size drops out.",
    },
    step: "A metal ball in an even field",
    before: { lesson: "gauss-law", what: "why there is no field inside a metal, and why its extra charge sits on the skin" },
    make: (r, level): Made | null => {
      const [thing, sizes] = r.pick([["A steel ball", [0.5, 1, 1.5, 2, 3]], ["A brass ball on a silk thread", [1, 2, 2.5, 4]], ["A ball of aluminum foil", [0.5, 1, 2, 3]], ["A hollow copper ball", [2, 3, 4, 5, 6]], ["A metal-coated ball", [2, 3, 4]]] as const);
      const a = r.pick(sizes), kE = r.pick([10, 15, 20, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300]);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const drop = r.chance(0.35), mm = r.pick([1, 1.5, 2]), who = drop ? `A round raindrop with a radius of ${mm} mm hangs in a thundercloud, where the field is ${kE},000 V/m. For slow fields water acts like metal.` : `${thing} with a radius of ${a} cm is put into an even field of ${kE},000 V/m.`;
          return {
            question: `${who} How strong is the field then right at the end of the ${drop ? "drop" : "ball"} where the field leaves it, in thousands of volts per meter?`,
            right: { value: 3 * kE, why: `The old field gives ${kE} thousand, and the dipole of the ${drop ? "drop" : "ball"} adds twice as much: together 3 × ${kE} = ${3 * kE} thousand V/m.` },
            wrong: [
              { value: 2 * kE, why: "That is what the dipole adds. The old field is still there as well.", mistake: "part-left-out", work: [`2 × ${kE} = ${2 * kE}`] },
              { value: kE, why: "The charge that has shifted crowds at the two ends, and so the field is stronger there.", mistake: "part-left-out", work: ["The field stays as it was"] },
              { value: 1.5 * kE, why: "You gave the dipole the strength it has at its side. At the end it is twice as strong.", mistake: "angle-left-out", work: [`${kE} + ${kE} / 2 = ${num(1.5 * kE)}`] },
            ],
            typed: { unit: "thousand V/m", hint: "Two fields add up there: the old one, and that of a dipole, which gives twice the old field at the ends." },
            solution: ["The free charge shifts until there is no field inside. From outside that looks like a dipole in the middle.", "At the ends this dipole makes 2 E₀, and the old field E₀ is still there: 3 E₀.", `3 × ${kE} = ${3 * kE} thousand V/m. The radius does not matter.`],
            sense: 3 * kE >= 500 ? "Air sparks at about 3,000 thousand V/m. A drop or a bump on a wire brings the field a good deal closer to that." : "Air sparks at about 3,000 thousand V/m, so nothing happens here yet.",
            proof: () => { const p = solve((x) => realPair(1, 0).volts * x - 1, 0, 10); return kE * (1 + p * realPair(1, 0).total); },
          };
        }
        if (kind === 1) return {
          question: `${thing} hangs in an even field. Its radius is ${a} cm. Right at the end where the field leaves the ball you measure ${3 * kE},000 V/m. How strong is the even field far away from the ball, in thousands of volts per meter?`,
          right: { value: kE, why: `At its ends a metal ball makes the field three times as strong, whatever its size: ${3 * kE} / 3 = ${kE}.` },
          wrong: [
            { value: 3 * kE, why: "Far away the ball is not noticed any more. At its end the field is much stronger than that.", mistake: "part-left-out", work: ["The same everywhere"] },
            { value: 1.5 * kE, why: "You divided by 2. That is only what the dipole adds. With the old field it is 3 parts.", mistake: "part-left-out", work: [`${3 * kE} / 2 = ${num(1.5 * kE)}`] },
            { value: 9 * kE, why: "You multiplied. The ball makes the field stronger at its end, so far away it must be weaker.", mistake: "upside-down", work: [`3 × ${3 * kE} = ${9 * kE}`] },
          ],
          typed: { unit: "thousand V/m", hint: "The field at the end has two parts: the old field, and twice as much from the dipole of the ball." },
          solution: ["At the end of the ball two fields add up: the old one, E₀, and that of the shifted charge, 2 E₀.", `So 3 E₀ = ${3 * kE} thousand V/m, and E₀ = ${kE} thousand V/m.`],
          sense: "The radius was not needed. It would only tell you how far around the ball the field is disturbed.",
          proof: () => { const p = solve((x) => realPair(1, 0).volts * x - 1, 0, 10); return solve((e) => e + e * p * realPair(1, 0).total - 3 * kE, 0, 1000); },
        };
        const n = r.pick([2, 3, 4, 5]), p = r.pick([0.5, 1.5, 2, 3, 4, 5, 6, 8]), down = r.chance(0.3), start = down ? a * n : a, end = down ? a : a * n, before = down ? p * n ** 3 : p, after = down ? p : p * n ** 3;
        return {
          question: `${start > 6 ? "A hollow metal ball" : thing} with a radius of ${num(start)} cm becomes a dipole of ${num(before)} units in an even field. How strong a dipole does a metal ball with a radius of ${num(end)} cm become in the same field?`,
          right: { value: after, why: `The dipole goes with the cube of the radius. ${n}³ = ${n ** 3}, so it is ${num(after)} units.` },
          wrong: [
            { value: down ? before / n : before * n, why: "You let it grow evenly with the radius. More charge shifts, and it also shifts over a longer way.", mistake: "grows-evenly", work: [`${num(before)} ${down ? "/" : "×"} ${n} = ${num(down ? before / n : before * n)}`] },
            { value: down ? before / n ** 2 : before * n ** 2, why: "That is how much more charge shifts, for it goes with the area. But the two crowds are also farther apart.", mistake: "part-left-out", work: [`${num(before)} ${down ? "/" : "×"} ${n}² = ${num(down ? before / n ** 2 : before * n ** 2)}`] },
            { value: before, why: "The field at the ends stays the same, that is true. But the dipole does not.", mistake: "other-changes-too", work: ["The same field, so the same dipole"] },
          ],
          typed: { unit: "units", hint: "p = 4π ε₀ a³ E₀. Which power of the radius is in it?" },
          solution: ["p = 4π ε₀ a³ E₀, so in the same field it goes with the cube of the radius.", `The radius changes by a factor of ${n}, so the dipole changes by ${n} × ${n} × ${n} = ${n ** 3}.`, `${num(before)} ${down ? "/" : "×"} ${n ** 3} = ${num(after)} units.`],
          sense: "The charge that shifts goes with the area, and the way it shifts goes with the width. Together that is a volume.",
          // Another way: the dipole must cancel the change of voltage from the middle to the end of the ball.
          proof: () => { const fit = (R: number) => solve((x) => realPair(R, 0).volts * x - R, 0, 100 * R ** 3); return (before * fit(end)) / fit(start); },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), E = kE * 1000;
        if (kind === 0) {
          const p = ((a * 0.01) ** 3 * E) / K;
          return {
            question: `${thing} with a radius of ${a} cm is in an even field of ${num(E)} V/m. How large is the dipole moment that the field gives it, in 10⁻¹² C·m? Use k = 9 × 10⁹ for 1/(4π ε₀).`,
            right: { value: p * 1e12, why: `p = 4π ε₀ a³ E₀ = a³ E₀ / k = ${num((a * 0.01) ** 3)} × ${num(E)} / (9 × 10⁹) = ${num(p, 4)} C·m.` },
            wrong: [
              { value: (p * 1e12) / (a * 0.01), why: "You took the square of the radius. A dipole moment needs three lengths here.", mistake: "grows-evenly", work: [`${num((a * 0.01) ** 2)} × ${num(E)} / (9 × 10⁹) = ${num(p / (a * 0.01))}`] },
              { value: 3 * p * 1e12, why: "The 3 belongs to the field at the ends. The dipole is made by the old field E₀.", mistake: "upside-down", work: [`3 × ${num(p, 4)} = ${num(3 * p)}`] },
              { value: 8 * p * 1e12, why: "You used the width of the ball, not its radius.", mistake: "upside-down", work: [`${num((2 * a * 0.01) ** 3)} × ${num(E)} / (9 × 10⁹) = ${num(8 * p)}`] },
            ],
            typed: { unit: "× 10⁻¹² C·m", hint: "p = 4π ε₀ a³ E₀, and 4π ε₀ is 1/k. Put the radius in meters." },
            solution: ["The ball becomes a dipole that is just strong enough to keep the field out of its inside: p = 4π ε₀ a³ E₀.", `4π ε₀ is 1/k, so p = a³ E₀ / k. The radius is ${num(a * 0.01)} m, and its cube is ${num((a * 0.01) ** 3)} m³.`, `p = ${num((a * 0.01) ** 3)} × ${num(E)} / (9 × 10⁹) = ${num(p, 4)} C·m${p >= 1e-12 && p < 1e-11 ? "" : `, or ${num(p * 1e12, 4)} × 10⁻¹² C·m`}.`],
            sense: `It is as if ${num((p / (2 * a * 0.01)) * 1e9)} nC had gone from one end of the ball to the other.`,
            proof: () => 1e12 * solve((x) => K * realPair(a * 0.01, 0).volts * x - E * a * 0.01, 0, 1e-6),
          };
        }
        const n = r.pick([1.5, 2, 2.5, 3, 4]), front = kind === 1, d = a * n, share = (front ? 2 : -1) / n ** 3, value = kE * (1 + share);
        return {
          question: `${thing} with a radius of ${a} cm sits in an even field of ${kE},000 V/m. How strong is the field ${num(d)} cm from the middle of the ball, ${front ? "straight in front of it, along the field" : "straight beside it, at a right angle to the field"}? Give it in thousands of volts per meter.`,
          right: { value, why: `The dipole of the ball gives ${front ? "2 a³/r³" : "a³/r³"} = ${num(Math.abs(share), 4)} of the old field there, ${front ? "along" : "against"} it: ${kE} × (1 ${front ? "+" : "−"} ${num(Math.abs(share), 4)}) = ${num(value)}.` },
          wrong: [
            { value: kE * Math.abs(share), why: "That is only the field of the ball. The old even field is still there.", mistake: "part-left-out", work: [`${kE} × ${num(Math.abs(share), 4)} = ${num(kE * Math.abs(share))}`] },
            { value: kE * (1 + 1 / n ** 3), why: front ? "You used the field that a dipole has at its side. In front of it, it is twice as strong." : "The size is right. But beside a dipole its field points back, against the old one.", mistake: front ? "angle-left-out" : "sign-lost", work: [`${kE} × (1 + ${num(1 / n ** 3, 4)}) = ${num(kE * (1 + 1 / n ** 3))}`] },
            { value: kE * (1 + (front ? 2 : -1) / n ** 2), why: "You let the field of the dipole fade with the square of the distance. It fades with the cube.", mistake: "fades-like-one", work: [`${front ? "2 " : ""}a²/r² = ${num((front ? 2 : 1) / n ** 2)}`] },
            ...(front ? [{ value: 3 * kE, why: "That is the field right at the skin. You are farther away.", mistake: "other-changes-too", work: [`3 × ${kE} = ${3 * kE}`] }] : []),
          ],
          typed: { unit: "thousand V/m", hint: `Old field plus the field of the ball's dipole. At the skin the dipole gives ${front ? "2 E₀ in front" : "E₀ against the old field"}, and it fades with the cube of the distance.` },
          solution: [
            `The old field gives ${kE} thousand V/m. The ball adds the field of a dipole in its middle.`,
            front ? "Straight in front this dipole gives 2 E₀ at the skin, along the old field." : "Beside the ball this dipole gives E₀ at the skin, against the old field.",
            `You are ${num(d)} cm from the middle, which is ${num(n)} times the radius. So the dipole's part is ${num(n)}³ = ${num(n ** 3)} times smaller: ${num(Math.abs(share) * kE)} thousand V/m.`,
            `Together ${kE} ${front ? "+" : "−"} ${num(Math.abs(share) * kE)} = ${num(value)} thousand V/m.`,
          ],
          sense: n > 2 ? "Three or four radii away the ball is almost forgotten." : `At the skin it would be ${front ? 3 * kE : 0}, far away ${kE}. The answer lies between the two.`,
          proof: () => { const seen = realPair(n, front ? 0 : 90); return kE * (1 + seen.along); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const mm = r.pick([2, 3, 4, 5, 6]), E = r.pick([200, 300, 400, 500, 600, 800]), up = E * r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4]), heavy = (4 / 3) * Math.PI * mm ** 3 * 30 * 9.8e-3, p = ((mm * 1e-3) ** 3 * E * 1e3) / K, F = p * up * 1e5 * 1e6;
        if (F < 1 || F > 300) return null;
        return {
          question: `A light metal-coated ball with a radius of ${mm} mm hangs near a charged comb. Where it is, the field is ${E},000 V/m, and it grows by ${up},000 V/m with each centimeter toward the comb. How strongly is the neutral ball pulled, in millionths of a newton? The field makes it a dipole of p = a³ E / k. Use k = 9 × 10⁹.`,
          right: { value: F, why: `p = a³ E / k = ${num(p, 4)} C·m, the slope of the field is ${num(up * 1e5)} V/m for each meter, and F = p dE/dx = ${num(F * 1e-6)} N.` },
          wrong: [
            { value: p * E * 1e3 * 1e6, why: "You multiplied the dipole by the field itself. The field pulls at both ends in opposite directions. Only its slope leaves something over.", mistake: "strong-is-enough", work: [`${num(p, 4)} × ${num(E * 1e3)} = ${num(p * E * 1e3)}`] },
            { value: F / 100, why: "You took the slope for each centimeter. For newtons it has to be for each meter, which is a hundred times as much.", mistake: "powers-of-ten", work: [`${num(p, 4)} × ${num(up * 1e3)} = ${num(F * 1e-8)}`] },
            { value: 2 * F, why: "You counted both ends as if both were pulled forward. One is pulled and the other pushed, and p times the slope already is the difference.", mistake: "sign-lost", work: [`2 × ${num(F, 4)} = ${num(2 * F, 4)}`] },
          ],
          typed: { unit: "µN", hint: "First the dipole of the ball, with its radius in meters. Then the slope of the field in V/m for each meter. The force is the one times the other." },
          solution: [
            `The field makes the ball a dipole: p = a³ E / k = (${num(mm * 1e-3)})³ × ${num(E * 1e3)} / (9 × 10⁹) = ${num(p, 4)} C·m.`,
            `The field grows by ${num(up * 1e3)} V/m in 0.01 m, so its slope is ${num(up * 1e5)} V/m for each meter.`,
            `F = p dE/dx = ${num(p, 4)} × ${num(up * 1e5)} = ${num(F * 1e-6)} N, or ${num(F)} millionths, toward the comb.`,
          ],
          sense: `A ball of this size made of foam weighs about ${num(heavy, 2)} millionths of a newton. So the comb ${F > 1.1 * heavy ? "can even lift it" : "can pull it to the side, but not lift it"}.`,
          // Another way: two real charges at the ends of a short stick, each in its own field.
          proof: () => { const d = 1e-5, q = p / d, at = (x: number) => E * 1e3 + up * 1e5 * x; return (q * at(d / 2) - q * at(-d / 2)) * 1e6; },
        };
      }
      if (kind === 1) {
        const percent = r.pick([0.5, 1, 2, 5, 10, 20, 25]), front = r.chance(0.6), factor = Math.cbrt((front ? 200 : 100) / percent), d = a * factor;
        return {
          question: `${thing} with a radius of ${a} cm sits in an even field. You walk away from it, ${front ? "straight along the field" : "straight to the side, at a right angle to the field"}. How far from its middle is the field only ${percent} percent ${front ? "stronger" : "weaker"} than without the ball?`,
          right: { value: d, why: `The ball ${front ? "adds 2 a³/r³" : "takes away a³/r³"} of the old field. That is ${num(percent / 100)} when r³ = ${num((front ? 200 : 100) / percent)} a³, so r = ${num(factor, 4)} a = ${num(d)} cm.` },
          wrong: [
            { value: a * Math.sqrt((front ? 200 : 100) / percent), why: "You took the square root, as if the field of the ball fell off like that of a single charge. For a dipole it is the third root.", mistake: "fades-like-one", work: [`√${num((front ? 200 : 100) / percent)} = ${num(Math.sqrt((front ? 200 : 100) / percent))}`] },
            { value: a * Math.cbrt((front ? 100 : 200) / percent), why: front ? "You used the field at the side of a dipole. In front of it, it is twice as strong." : "You used the field in front of a dipole. Beside it, it is half as strong.", mistake: "angle-left-out", work: [`∛${num((front ? 100 : 200) / percent)} = ${num(Math.cbrt((front ? 100 : 200) / percent))}`] },
            { value: factor, why: "That is the distance counted in radii. The question asks for centimeters.", mistake: "stopped-early", work: [`r = ${num(factor, 4)} a`] },
            { value: (a * (front ? 200 : 100)) / percent, why: "You let the field of the ball fade evenly. It fades with the cube of the distance.", mistake: "grows-evenly", work: [`${a} × ${num((front ? 200 : 100) / percent)} = ${num((a * (front ? 200 : 100)) / percent)} cm`] },
          ],
          typed: { unit: "cm", hint: `At a distance r the ball ${front ? "adds 2 a³/r³" : "takes away a³/r³"} of the old field. Set that equal to ${num(percent / 100)}.` },
          solution: [
            `The ball acts like a dipole. ${front ? "In front of it that adds 2 a³/r³" : "Beside it that takes away a³/r³"} times the old field.`,
            `This is to be ${percent} percent: ${front ? "2 " : ""}a³/r³ = ${num(percent / 100)}, so r³ = ${num((front ? 200 : 100) / percent)} × a³.`,
            `The third root of ${num((front ? 200 : 100) / percent)} is ${num(factor, 4)}. So r = ${num(factor, 4)} × ${a} = ${num(d)} cm.`,
          ],
          sense: "A dipole's field fades so fast that a few radii away hardly anything is left of the ball.",
          proof: () => a * solve((x) => Math.abs(realPair(x, front ? 0 : 90).along) - percent / 100, 0.5, 60),
        };
      }
      const R = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), E = kE * 1000, Q = 3 * Math.PI * (R * 0.01) ** 2 * E0 * E, nC = Q * 1e9;
      if (nC < 0.05) return null;
      return {
        question: `A neutral metal ball with a radius of ${R} cm sits in an even field of ${num(E)} V/m. At the end where the field leaves it, each square meter of its skin holds σ = 3 ε₀ E₀. Toward the middle this fades as cos θ, just as the light of a distant lamp does on a ball. How much plus charge has gathered on that half of the ball, in billionths of a coulomb? Use ε₀ = ${EPS}.`,
        right: { value: nC, why: `Because of the cos θ, each bit of skin counts only with the area of its shadow. Together that is the shadow of the ball, π a² = ${num(Math.PI * (R * 0.01) ** 2, 4)} m². Times 3 ε₀ E₀ = ${num(3 * E0 * E, 4)} that is ${num(Q)} C.` },
        wrong: [
          { value: 2 * nC, why: "You gave the whole half of the ball the charge that only its end has. Toward the middle it fades to nothing.", mistake: "angle-left-out", work: [`2 π a² × 3 ε₀ E₀ = ${num(2 * Q)} C`] },
          { value: nC / 3, why: "You used the old field at the skin. At the end of the ball the field is three times as strong.", mistake: "part-left-out", work: [`π a² × ε₀ E₀ = ${num(Q / 3)} C`] },
          { value: 4 * nC, why: "That is the skin of the whole ball, all with the full σ. Only one half is plus, and it is thick only at its end.", mistake: "angle-left-out", work: [`4 π a² × 3 ε₀ E₀ = ${num(4 * Q)} C`] },
        ],
        typed: { unit: "nC", hint: "A lamp far away lights a ball in just this way. How much light does the ball catch? Just as much as would fall on its shadow, a flat circle." },
        solution: [
          `At the end σ = 3 ε₀ E₀ = 3 × ${EPS} × ${num(E)} = ${num(3 * E0 * E, 4)} C on each square meter.`,
          "Elsewhere it is σ cos θ. A slanted bit of skin times cos θ is the area of its shadow, seen along the field.",
          `All the shadows of the half together make a flat circle: π a² = π × ${num(R * 0.01)}² = ${num(Math.PI * (R * 0.01) ** 2, 4)} m².`,
          `Q = ${num(3 * E0 * E, 4)} × ${num(Math.PI * (R * 0.01) ** 2, 4)} = ${num(Q)} C, or ${num(nC)} ${num(nC) === "1" ? "billionth" : "billionths"}. The same amount of minus sits on the other half.`,
        ],
        sense: "The ball as a whole stays neutral. Cut it into two halves while it is in the field, and you can carry the two charges away.",
        proof: () => 1e9 * area((t) => 3 * E0 * E * Math.cos(t) * 2 * Math.PI * (R * 0.01) ** 2 * Math.sin(t), 0, Math.PI / 2),
      };
    },
  },
  {
    id: "capacitor", name: "Two plates and Q = C V",
    spot: "Two pieces of metal face each other, and you want the charge, the voltage, the capacitance, or what happens when something about them changes.",
    teach: [
      "Think of two parking lots for electrons, face to face, and a pump that takes electrons from the one and puts them in the other. Each electron that arrives makes it harder for the next, because the crowd pushes back. The battery is the pump, and its volts say how hard it can push. With twice the volts it brings over twice as many. That is Q = C V, and C says how many coulombs go over for each volt.",
      "Why do large plates hold more? The same charge is less crowded on them, so it makes a weaker field. Why does a thin gap help? The voltage is the field times the way across. The shorter the way, the fewer volts it takes. Together C = ε₀ A / d.",
      "In numbers: two plates of 1 m², 1 mm apart, have 8.85 × 10⁻¹² × 1 / 0.001 = 8.85 × 10⁻⁹ F. At 100 V there are only 0.89 millionths of a coulomb on each.",
      "When something changes, ask first what stays. With the battery connected the voltage stays, and charge flows. With the battery taken off the charge stays, and the voltage changes. The field between the plates is the charge on each square meter divided by ε₀. The gap is not in that at all.",
    ],
    see: {
      demo: { plot: "capacitor" },
      guess: "Set the capacitance to 500 µF and the voltage to 6 V. The charge is 3.0 mC. Now double the voltage. What will the charge be? And will the energy, which the curve shows, also double?",
      saw: "The charge doubles to 6.0 mC, just as Q = C V says. The energy goes from 9 to 36 mJ, four times as much. Why it grows faster than the charge comes later in the course, in the lesson on electric energy.",
    },
    plan: [
      "Write down what is given: area in m², gap in m, volts, coulombs.",
      "C = ε₀ A / d for two flat plates. Q = C V for any capacitor.",
      "If something changes: is the battery still connected? Then V stays. Is it off? Then Q stays.",
      "Field between the plates: V / d, or σ / ε₀. Both must give the same.",
      "Check the size: small plates have picofarads, rolled-up foils microfarads.",
    ],
    say: {
      ask: "You charge two plates with a battery, take the battery off, and pull the plates farther apart. Why does the voltage go up, though nobody has added any charge?",
      points: ["The charge cannot leave, so it stays the same", "The field depends only on the charge on each square meter, so it stays the same, too", "The voltage is field times gap, and the gap has grown", "The extra energy comes from your hand, which pulls against the attraction"],
      model: "The charge is trapped on the plates, so it stays. The field between them depends only on how much charge is on each square meter, and that has not changed either. But now this same field reaches over a longer way. The voltage is the field times the way, so it goes up in step with the gap. It costs work, for the two plates attract each other, and I pull against that.",
    },
    step: "Two plates: the capacitor",
    before: { lesson: "gauss-law", what: "the field σ/ε₀ between two charged plates" },
    make: (r, level): Made | null => {
      /** The field between two wide plates with s on each square meter, added up from rings of charge on both. */
      const between = (s: number) => 2 * area((t) => (s / (4 * Math.PI * E0)) * 2 * Math.PI * Math.sin(t), 0, Math.PI / 2, 400);
      const cap = (A: number, d: number) => A / (between(1) * d);
      if (level === 1) {
        if (r.chance(0.65)) {
          const [thing, C, u, volts] = r.pick([["The capacitor of a camera flash", r.pick([80, 100, 120, 150]), "µF", [250, 300, 330]], ["The capacitor in a heart defibrillator", r.pick([30, 32, 35, 40]), "µF", [1500, 1800, 2000]], ["A small capacitor in a radio", r.pick([100, 220, 330, 470]), "pF", [5, 9, 12]], ["The capacitor in a power supply", r.pick([1000, 2200, 4700]), "µF", [12, 16, 24, 30]], ["A capacitor of rolled-up foil", r.pick([1, 2, 5, 10, 20]), "µF", [50, 100, 200, 400]], ["A person in rubber shoes on a carpet", r.pick([100, 120, 150, 200]), "pF", [3000, 5000, 8000, 10000]]] as const);
          const V = r.pick(volts), size = u === "pF" ? 1e-12 : 1e-6, Q = C * V * size, [cu, qf] = Q >= 1e-3 ? ["mC", 1e3] : Q >= 1e-7 ? ["µC", 1e6] : ["nC", 1e9], q = Q * qf, word = { mC: "thousandths", "µC": "millionths", nC: "billionths" }[cu]!, kind = r.int(0, 2), person = thing.startsWith("A person");
          const slip = { value: 0, why: "The digits are right, but a power of ten got lost between the small units.", mistake: "powers-of-ten" };
          if (kind === 0) return {
            question: `${thing} has a capacitance of ${num(C)} ${u} and is charged to ${num(V)} V. How much charge has been moved, in ${word} of a coulomb?`,
            right: { value: q, why: `Q = C V = ${num(C * size)} × ${num(V)} = ${num(Q)} C.` },
            wrong: [
              { value: (C / V) * size * qf, why: "You divided. A higher voltage moves more charge, not less.", mistake: "upside-down", work: [`${num(C * size)} / ${below(V)} = ${num((C / V) * size)}`] },
              { ...slip, value: C * V === q ? q / 1000 : C * V, work: [C * V === q ? `${num(C)} × ${num(V)} = ${num(q)}, and then a thousand times too small: ${num(q / 1000)}` : `${num(C)} × ${num(V)} = ${num(C * V)}`] },
              { value: q / 2, why: "You shared the charge out to the two sides. But Q means the charge on one of them: as much is missing on the other.", mistake: "upside-down", work: [`${num(q)} / 2 = ${num(q / 2)}`] },
            ],
            typed: { unit: cu, hint: "Q = C V. µ is a millionth, n a billionth, p a millionth of a millionth." },
            solution: ["The capacitance says how much charge goes over for each volt.", `Q = C V = ${num(C * size)} F × ${num(V)} V = ${num(Q)} C.`, `That makes ${num(q)} ${cu}: so much more on the one side, so much less on the other.`],
            sense: person ? "So little charge, and yet you feel the spark at the door handle, because of the high voltage." : "In all there is no charge in a capacitor. It has only been moved from one side to the other.",
            proof: () => { let sum = 0; for (let i = 0; i < 100; i++) sum += (C * size * V) / 100; return sum * qf; },
          };
          const findV = kind === 1;
          return {
            question: findV ? `${thing} has a capacitance of ${num(C)} ${u}. ${num(q)} ${cu} have been moved from one side to the other. (1 ${cu} is a ${word.slice(0, -1)} of a coulomb.) How high is the voltage?` : `At ${num(V)} V ${thing.charAt(0).toLowerCase()}${thing.slice(1)} holds ${num(q)} ${cu}. (1 ${cu} is a ${word.slice(0, -1)} of a coulomb.) How large is its capacitance, in ${u === "pF" ? "picofarads (10⁻¹² F)" : "microfarads (10⁻⁶ F)"}?`,
            right: findV ? { value: V, why: `V = Q / C = ${num(Q)} / ${below(C * size)} = ${num(V)} V.` } : { value: C, why: `C = Q / V = ${num(Q)} / ${below(V)} = ${num(C * size)} F.` },
            wrong: findV
              ? [
                { value: q * C, why: "You multiplied. A larger capacitor needs fewer volts for the same charge.", mistake: "upside-down", work: [`${num(q)} × ${num(C)} = ${num(q * C)}`] },
                { ...slip, value: q / C === V ? V / 1000 : q / C, work: [q / C === V ? `${num(q)} / ${below(C)} = ${num(V)}, and then a thousand times too small: ${num(V / 1000)}` : `${num(q)} / ${below(C)} = ${num(q / C)}`] },
                { value: 2 * V, why: "You counted the charge on both sides. Q is what one side has, and as much is missing on the other.", mistake: "upside-down", work: [`2 × ${num(q)} ${cu} / ${below(C)} ${u} = ${num(2 * V)} V`] },
              ]
              : [
                { value: q * V, why: "You multiplied. The capacitance is the charge for each volt, so divide by the volts.", mistake: "upside-down", work: [`${num(q)} × ${num(V)} = ${num(q * V)}`] },
                { ...slip, value: q / V, work: [`${num(q)} / ${below(V)} = ${num(q / V)}`] },
                { value: 2 * C, why: "You counted the charge on both sides. Q is what one side has, and as much is missing on the other.", mistake: "upside-down", work: [`2 × ${num(q)} ${cu} / ${below(V)} V = ${num(2 * C)} ${u}`] },
              ],
            typed: { unit: findV ? "V" : u, hint: "Q = C V. Turn it around, and put everything in coulombs, farads and volts." },
            solution: [`Q = C V, so ${findV ? "V = Q / C" : "C = Q / V"}.`, `The charge is ${num(q)} ${cu} = ${num(Q)} C.`, findV ? `V = ${num(Q)} / ${below(C * size)} = ${num(V)} V.` : `C = ${num(Q)} / ${below(V)} = ${num(C * size)} F, or ${num(C)} ${u}.`],
            sense: "Charge and voltage always go in step. Half the charge, half the voltage.",
            proof: () => (findV ? solve((v) => C * size * v - Q, 0, 1e6) : solve((c) => c * size * V - Q, 0, 1e6)),
          };
        }
        const n = r.pick([2, 3, 4, 5]), C = r.pick([20, 30, 50, 60, 80, 100, 120, 200, 300, 400]), k = r.int(0, 3), m = r.pick([2, 3]);
        const [act, f, bad, sayBad] = ([
          [`the gap between them is made ${n} times as wide`, 1 / n, n, "A wider gap makes the capacitance smaller, not larger."],
          [`the gap between them is made ${n} times narrower`, n, 1 / n, "A narrower gap makes the capacitance larger, not smaller."],
          [`both plates are made ${n} times as wide and ${n} times as long, with the same gap`, n * n, n, `The area is what counts, and it gets ${n} × ${n} = ${n * n} times as large.`],
          [`the area is made ${m * 2} times as large and the gap ${m} times as wide`, 2, m * 2, "The larger area helps, but the wider gap takes a part of that away again."],
        ] as const)[k];
        return {
          question: `Two metal plates have a capacitance of ${C} pF. Then ${act}. What is their capacitance now?`,
          right: { value: C * f, why: `C = ε₀ A / d goes with the area and with one over the gap. Here that makes a factor of ${f < 1 ? `1/${n}` : num(f)}: ${num(C * f)} pF.` },
          wrong: [
            { value: C * bad, why: sayBad, mistake: k === 2 ? "grows-evenly" : k === 3 ? "other-changes-too" : "upside-down", work: [`${C} ${bad < 1 ? `/ ${n}` : `× ${num(bad)}`} = ${num(C * bad)}`] },
            k < 2 ? { value: C * f * f, why: "The gap comes in only once. This is not an inverse square, because the field between plates does not fade.", mistake: "fades-like-one", work: [`${C} ${f < 1 ? "/" : "×"} ${n}² = ${num(C * f * f)}`] } : { value: k === 2 ? C : C * m * 2 * m, why: k === 2 ? "The gap has not changed, but the area has." : "You multiplied by both. A wider gap makes the capacitance smaller, so divide by it.", mistake: k === 2 ? "part-left-out" : "upside-down", work: [k === 2 ? "Same gap, same capacitance" : `${C} × ${m * 2} × ${m} = ${num(C * m * 2 * m)}`] },
            { value: k < 2 ? C : C / f, why: k < 2 ? "The area is the same, but the gap is not, and both are in C = ε₀ A / d." : "It went the wrong way. More area for the same gap means more charge for each volt.", mistake: k < 2 ? "part-left-out" : "upside-down", work: [k < 2 ? "Same plates, same capacitance" : `${C} / ${below(f)} = ${num(C / f)}`] },
          ],
          typed: { unit: "pF", hint: "C = ε₀ A / d. What happened to the area, and what to the gap?" },
          solution: ["C = ε₀ A / d: more area helps, and a wider gap hurts, each in step.", ([`The gap is ${n} times as wide, so the capacitance is ${n} times smaller.`, `The gap is ${n} times narrower, so the capacitance is ${n} times as large.`, `The plates are ${n} times as wide and ${n} times as long, so the area is ${n * n} times as large.`, `The area gives a factor of ${m * 2}, the gap divides by ${m}. That leaves a factor of 2.`])[k], `${C} ${f < 1 ? "/" : "×"} ${num(f < 1 ? n : f)} = ${num(C * f)} pF.`],
          sense: "Take it to the extreme. Plates that nearly touch hold very much charge for each volt, and plates far apart hold hardly any.",
          proof: () => { const [A, d] = ([[1, n], [1, 1 / n], [n * n, 1], [m * 2, m]])[k]; return (C * cap(A, d)) / cap(1, 1); },
        };
      }
      const side = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40, 50]), A = (side / 100) ** 2, mm = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3]), d = mm / 1000, C = (E0 * A) / d, pF = C * 1e12;
      if (level === 2) {
        if (r.chance(0.5)) return {
          question: `Two square metal plates, ${side} cm by ${side} cm, are ${num(mm)} mm apart in air. What is their capacitance in picofarads (10⁻¹² F)? Use ε₀ = ${EPS}.`,
          right: { value: pF, why: `C = ε₀ A / d = ${EPS} × ${num(A)} / ${below(d)} = ${num(C, 4)} F.` },
          wrong: [
            { value: pF / 1000, why: "You left the gap in millimeters. With meters in ε₀ and in the area it has to be meters as well.", mistake: "powers-of-ten", work: [`${EPS} × ${num(A)} / ${below(mm)} = ${num(C / 1000)}`] },
            { value: ((E0 * side) / 100 / d) * 1e12, why: `You used the side of the plate, ${num(side / 100)} m, and not its area. That is ${num(side / 100)} × ${num(side / 100)} = ${num(A)} m².`, mistake: "grows-evenly", work: [`${EPS} × ${num(side / 100)} / ${below(d)} = ${num((E0 * side) / 100 / d)}`] },
            { value: 2 * pF, why: "You counted the area of both plates. The A is the area of one of them.", mistake: "upside-down", work: [`2 × ${num(A)} = ${num(2 * A)} m²`] },
          ],
          typed: { unit: "pF", hint: "C = ε₀ A / d, with the area in square meters and the gap in meters." },
          solution: [`The area of one plate is ${num(side / 100)} × ${num(side / 100)} = ${num(A)} m².`, `The gap is ${num(mm)} mm = ${num(d)} m.`, `C = ε₀ A / d = ${EPS} × ${num(A)} / ${below(d)} = ${num(C, 4)} F, which is ${num(pF, 4)} pF.`],
          sense: "Picofarads are the normal size for plates that you can hold in your hands. For a whole farad, plates 1 mm apart would have to cover more than 100 square kilometers.",
          proof: () => cap(A, d) * 1e12,
        };
        const want = r.pick([10, 20, 50, 100, 200, 500, 1000]), gap = ((E0 * A) / (want * 1e-12)) * 1000;
        if (gap < 0.1 || gap > 12 || gap / 10 > side / 10) return null;
        return {
          question: `You have two square metal plates, ${side} cm by ${side} cm, and need a capacitance of ${num(want)} pF. How far apart must they stand, in millimeters? Use ε₀ = ${EPS}, with air between them.`,
          right: { value: gap, why: `C = ε₀ A / d, so d = ε₀ A / C = ${EPS} × ${num(A)} / ${below(want * 1e-12)} = ${num(gap / 1000)} m.` },
          wrong: [
            { value: gap / 1000, why: "That is in meters. The question asks for millimeters.", mistake: "powers-of-ten", work: [`d = ${num(gap / 1000)} m`] },
            { value: (gap * 100) / side, why: `You used the side of the plate and not its area, ${num(A)} m².`, mistake: "grows-evenly", work: [`${EPS} × ${num(side / 100)} / ${below(want * 1e-12)} = ${num(gap / 10 / side)}`] },
            { value: 2 * gap, why: "You counted the area of both plates. The A is the area of one of them.", mistake: "upside-down", work: [`2 × ${num(A)} = ${num(2 * A)} m²`] },
          ],
          typed: { unit: "mm", hint: "C = ε₀ A / d. Turn it around for d, with the area in square meters." },
          solution: [`From C = ε₀ A / d it follows that d = ε₀ A / C.`, `A = ${num(side / 100)}² = ${num(A)} m², and C = ${num(want)} pF = ${num(want * 1e-12)} F.`, `d = ${EPS} × ${num(A)} / ${below(want * 1e-12)} = ${num(gap / 1000)} m, or ${num(gap)} mm.`],
          sense: "Old radios were tuned by turning one set of plates into another, to change the area and with it the capacitance.",
          proof: () => solve((x) => cap(A, x / 1000) * 1e12 - want, 0.001, 100),
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const n = r.pick([2, 3, 4, 5]), V = r.pick([50, 100, 200, 300, 500, 1000]), apart = r.chance(0.7), V2 = apart ? V * n : V / n, start = apart ? mm : mm * n, end = apart ? mm * n : mm, askField = r.chance(0.3), f = V / start;
        return {
          question: `Two metal plates, ${num(start)} mm apart, are charged by a battery to ${num(V)} V. Then the battery is taken off, and nothing touches the plates any more. Now ${apart ? "you pull them apart until the gap is" : "you push them together until the gap is only"} ${num(end)} mm. ${askField ? "How strong is the field between them then, in volts per millimeter?" : "How high is the voltage then?"}`,
          right: { value: askField ? f : V2, why: askField ? `The charge cannot leave, so the charge on each square meter stays, and with it the field: ${num(V)} / ${below(start)} = ${num(f, 4)} V/mm.` : `The charge cannot leave, so the field stays the same. Over a gap ${n} times as ${apart ? "wide" : "narrow"} it makes ${num(V2)} V.` },
          wrong: askField
            ? [
              { value: V / end, why: `You kept the ${num(V)} V. But the battery is off. It is the charge that stays, not the voltage.`, mistake: "other-changes-too", work: [`${num(V)} / ${below(end)} = ${num(V / end)} V/mm`] },
              { value: V2, why: "That is the voltage across the new gap. The field is that divided by the gap.", mistake: "field-or-voltage", work: [`${num(f, 4)} × ${num(end)} = ${num(V2)} V`] },
              { value: apart ? f / n ** 2 : f * n ** 2, why: "You let it change with the square of the gap. Between two plates the field does not fade at all.", mistake: "fades-like-one", work: [`${num(f, 4)} ${apart ? "/" : "×"} ${n}² = ${num(apart ? f / n ** 2 : f * n ** 2)}`] },
            ]
            : [
              { value: V, why: "That would be so if the battery were still connected. Now it is the charge that stays, not the voltage.", mistake: "other-changes-too", work: [`It stays at ${num(V)} V`] },
              { value: apart ? V / n : V * n, why: "It went the wrong way. The capacitance and the voltage change in opposite ways when the charge stays: V = Q / C.", mistake: "upside-down", work: [`${num(V)} ${apart ? "/" : "×"} ${n} = ${num(apart ? V / n : V * n)}`] },
              { value: apart ? V * n ** 2 : V / n ** 2, why: "The gap comes in only once. The field between plates does not change with the distance.", mistake: "fades-like-one", work: [`${num(V)} ${apart ? "×" : "/"} ${n}² = ${num(apart ? V * n ** 2 : V / n ** 2)}`] },
            ],
          typed: { unit: askField ? "V/mm" : "V", hint: "The battery is off. What stays the same, the charge or the voltage? And what does the field between two plates depend on?" },
          solution: [
            "Without the battery no charge can come or go. So the charge on each square meter, σ, stays as it is.",
            `The field between the plates is σ/ε₀. The gap is not in it, so the field stays as well: ${num(V)} V / ${below(start)} mm = ${num(f, 4)} V/mm.`,
            `The voltage is the field times the gap: ${num(f, 4)} × ${num(end)} = ${num(V2)} V.`,
          ],
          sense: apart ? "Where does the extra energy come from? From your hand. The plates attract each other, and you pull against that." : "The plates attract each other, so this time they help you, and the energy goes down along with the voltage.",
          proof: () => { const s = solve((x) => (between(x * 1e-9) * start) / 1000 - V, 0, 1e7); return askField ? between(s * 1e-9) / 1000 : (between(s * 1e-9) * end) / 1000; },
        };
      }
      if (kind === 1) {
        if (r.chance(0.4)) {
          const V = r.pick([600, 900, 1500, 3000, 6000, 9000, 12000]), want = r.pick([10, 20, 50, 100, 200, 500]), least = V / SPARK, area2 = (want * 1e-12 * least) / E0, cm2 = area2 * 1e4;
          if (Math.sqrt(area2) < 15 * least || cm2 > 6000) return null;
          return {
            question: `You want to build a capacitor of ${want} pF out of two flat metal plates with air between them. It has to stand ${num(V)} volts, and air gives way at about 3 million V/m. How large must each plate be at least, in square centimeters? Use ε₀ = ${EPS}.`,
            right: { value: cm2, why: `The gap must be at least ${num(V)} / (3 × 10⁶) = ${num(least)} m. Then A = C d / ε₀ = ${num(want * 1e-12)} × ${num(least)} / (${EPS}) = ${num(area2)} m², which is ${num(cm2)} cm².` },
            wrong: [
              { value: area2, why: "That is in square meters. The question asks for square centimeters, and there are 10,000 of them in a square meter.", mistake: "powers-of-ten", work: [`A = ${num(area2)} m²`] },
              { value: cm2 / 100, why: "You turned meters into centimeters with one 100. An area needs it twice, once for each side.", mistake: "powers-of-ten", work: [`${num(area2)} × 100 = ${num(cm2 / 100)}`] },
              { value: 2 * cm2, why: "You counted the area of both plates. The A is the area of one of them.", mistake: "upside-down", work: [`2 × ${num(cm2, 4)} = ${num(2 * cm2)} cm²`] },
              { value: least * 1000, why: "That is the smallest gap, in millimeters. The area is still to be found.", mistake: "stopped-early", work: [`${num(V)} / (3 × 10⁶) = ${num(least)} m`] },
            ],
            typed: { unit: "cm²", hint: "Two steps. Which gap keeps the field under 3 million V/m? Then C = ε₀ A / d, turned around for A." },
            solution: [
              "A thin gap saves area, so make it as thin as the air allows. The field between the plates is V / d, and it may reach 3 × 10⁶ V/m.",
              `d = ${num(V)} / (3 × 10⁶) = ${num(least)} m, which is ${num(least * 1000)} mm.`,
              `From C = ε₀ A / d it follows that A = C d / ε₀ = ${num(want * 1e-12)} × ${num(least)} / (${EPS}) = ${num(area2)} m².`,
              `One square meter is 10,000 cm², so that is ${num(cm2)} cm².`,
            ],
            sense: `That is a square of about ${num(Math.sqrt(cm2), 2)} cm by ${num(Math.sqrt(cm2), 2)} cm. In real capacitors a thin foil takes the place of the air. It stands much more, so they are far smaller.`,
            proof: () => { const gap = solve((g) => SPARK - V / g, 1e-6, 1); return 1e4 * solve((x) => cap(x, gap) - want * 1e-12, 0, 10); },
          };
        }
        const Q = SPARK * E0 * A * 1e9;
        return {
          question: `Two square metal plates, ${side} cm by ${side} cm, are ${num(mm)} mm apart in air. Air gives way at about 3 million V/m. How much charge can one plate hold before a spark jumps, in billionths of a coulomb? Use ε₀ = ${EPS}.`,
          right: { value: Q, why: `σ = ε₀ E = ${EPS} × 3 × 10⁶ = ${num(SPARK * E0)} C on each square meter, times ${num(A)} m² is ${num(Q * 1e-9)} C.` },
          wrong: [
            { value: Q * d, why: "The gap does not belong here. The field at the metal depends only on the charge on each square meter.", mistake: "field-or-voltage", work: [`ε₀ E A × ${num(d)} = ${num(Q * 1e-9 * d)}`] },
            { value: (Q * 100) / side, why: `You used the side of the plate and not its area, ${num(A)} m².`, mistake: "grows-evenly", work: [`${num(SPARK * E0)} × ${num(side / 100)} = ${num((Q * 1e-7) / side)} C`] },
            { value: 2 * Q, why: "You used the rule for a lone sheet, or counted both plates. Between two plates E = σ / ε₀, with the charge of one.", mistake: "upside-down", work: [`2 ε₀ E A = ${num(2 * Q * 1e-9)} C`] },
          ],
          typed: { unit: "nC", hint: "The field at the metal is σ / ε₀. Which σ makes 3 million V/m? You will not need the gap." },
          solution: ["At the metal the field is E = σ / ε₀, so the largest σ is ε₀ × 3 × 10⁶.", `That is ${EPS} × 3 × 10⁶ = ${num(SPARK * E0)} C on each square meter.`, `One plate has ${num(side / 100)} × ${num(side / 100)} = ${num(A)} m², so ${num(SPARK * E0)} × ${num(A)} = ${num(Q * 1e-9)} C, or ${num(Q)} billionths.`],
          sense: "A narrower gap would not let it hold more. It would only take fewer volts to get there.",
          proof: () => solve((q) => between((q * 1e-9) / A) - SPARK, 0, 1e7),
        };
      }
      if (kind === 2) {
        const far = r.pick([1, 1.2, 1.5, 2]), near = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]), mmSide = r.pick([4, 5, 6, 8, 10]), V = r.pick([3, 5, 9, 12]), S = (mmSide / 1000) ** 2, q = (gap: number) => ((E0 * S) / (gap / 1000)) * V * 1e12, dQ = q(near) - q(far);
        return {
          question: `Under a key of a keyboard sit two small square plates, ${mmSide} mm by ${mmSide} mm, connected to ${V} V all the time. You press the key, and the gap between them shrinks from ${num(far)} mm to ${num(near)} mm. How much charge flows onto the plates, in 10⁻¹² C? Use ε₀ = ${EPS}.`,
          right: { value: dQ, why: `The voltage stays. Before, there are ε₀ A V / d = ${num(q(far), 5)}, after it ${num(q(near), 5)}, in 10⁻¹² C. The difference is ${num(dQ, 4)}.` },
          wrong: [
            { value: q(near), why: "That is all the charge on the pressed key. A part of it was there before.", mistake: "part-left-out", work: [`ε₀ A V / d = ${num(q(near), 5)}`] },
            { value: ((E0 * S) / ((far - near) / 1000)) * V * 1e12, why: "You put the change of the gap into the formula. C goes with one over the gap, so work out the charge before and after, and then subtract.", mistake: "other-changes-too", work: [`${num(far)} − ${num(near)} = ${num(far - near)} mm`, `ε₀ A V / d = ${num(((E0 * S) / ((far - near) / 1000)) * V * 1e12)}`] },
            { value: dQ / V, why: "That is the change of the capacitance, in picofarads. Multiply it by the volts to get the charge.", mistake: "stopped-early", work: [`${num(q(near) / V, 5)} − ${num(q(far) / V, 5)} = ${num(dQ / V)} pF`] },
          ],
          typed: { unit: "× 10⁻¹² C", hint: "The battery stays connected, so the voltage stays. Work out the charge for each of the two gaps." },
          solution: [
            `The area of one plate is ${num(mmSide / 1000)} × ${num(mmSide / 1000)} = ${num(S)} m².`,
            `Before: C = ${EPS} × ${num(S)} / ${below(far / 1000)} = ${num((q(far) / V) * 1e-12, 5)} F, or ${num(q(far) / V, 5)} pF. At ${V} V that is ${num(q(far), 5)} × 10⁻¹² C.`,
            `After: C = ${EPS} × ${num(S)} / ${below(near / 1000)} = ${num((q(near) / V) * 1e-12, 5)} F, or ${num(q(near) / V, 5)} pF, which holds ${num(q(near), 5)} × 10⁻¹² C.`,
            `So ${num(q(near), 5)} − ${num(q(far), 5)} = ${num(dQ, 4)}, in 10⁻¹² C, flow on when you press.`,
          ],
          sense: `That is still ${num(dQ / 1.6e-7)} electrons. The keyboard notices this little current and knows that you have pressed.`,
          proof: () => { let sum = 0; const n = 2000, w = (far - near) / n; for (let i = 0; i < n; i++) { const g = near + (i + 0.5) * w; sum += (cap(S, 1) * V * w * 1e-3) / (g * 1e-3) ** 2; } return sum * 1e12; },
        };
      }
      const R = r.pick([50, 80, 100, 120, 150, 200, 300]), thin = r.pick([0.2, 0.5, 1, 2, 3, 4]), ln = Math.log(R / thin), share = (100 * thin * ln) / (Math.PI * R);
      if (share < 0.2 || share > 6) return null;
      return {
        question: `Two round metal plates have a radius of ${R} mm and a gap of ${num(thin)} mm. The formula ε₀ A / d leaves out the charge that sits on the outer faces near the rims. By a rough count that is a share of (d / (π R)) × ln(R / d). By how many percent is the plain formula too low, by this count?`,
        right: { value: share, why: `R/d = ${num(R / thin)}, and its logarithm is ${num(ln, 4)}. Then ${num(thin)} / (π × ${R}) × ${num(ln, 4)} = ${num(share / 100)}, which is ${num(share)} percent.` },
        wrong: [
          { value: share / ln, why: "The logarithm is missing. The rings farther in from the rim hold less and less each, but there are many of them, and the logarithm adds them up.", mistake: "part-left-out", work: [`${num(thin)} / (π × ${R}) = ${num(share / ln / 100)}`] },
          { value: share / Math.LN10, why: "You used the logarithm to the base 10. This sum gives the natural one, ln, to the base e.", mistake: "upside-down", work: [`log ${num(R / thin)} = ${num(Math.log10(R / thin))}`] },
          { value: share / 100, why: "That is the share as a plain number. In percent it is a hundred times as large.", mistake: "powers-of-ten", work: [`${num(share / 100)}`] },
        ],
        typed: { unit: "%", hint: "Both lengths are in millimeters, so they can stay as they are. Take the natural logarithm, ln." },
        solution: [
          `First the ratio: R / d = ${R} / ${below(thin)} = ${num(R / thin)}. Its natural logarithm is ${num(ln, 4)}.`,
          `The factor in front: d / (π R) = ${num(thin)} / (3.1416 × ${R}) = ${num(share / ln / 100, 4)}.`,
          `Multiplied: ${num(share / ln / 100, 4)} × ${num(ln, 4)} = ${num(share / 100)}, or ${num(share)} percent.`,
        ],
        sense: "The thinner the gap, the less there is to add. Kirchhoff's careful formula gives somewhat more, but of the same size.",
        // Another way: add up the charge of the thin rings on the outer face, and compare with the inner face.
        proof: () => { const rings = area((u) => R * Math.exp(u) * (1 / Math.exp(u)), Math.log(thin), Math.log(R)); return (100 * rings) / ((Math.PI * R * R) / thin); },
      };
    },
  },
  {
    id: "sharp-points", name: "Why the small and sharp has the strong field",
    spot: "A metal ball, a tip or a wire is at some voltage, and you want the field at its skin, whether it sparks, how the charge is shared, or how much a needle magnifies.",
    teach: [
      "Take two metal balls at 1,000 volts, one with a radius of 1 meter, one of 1 millimeter. Far away from both the voltage is zero. So around each it has to fall by 1,000 volts. Around the large ball that takes meters. Around the small one half of it is gone after the first millimeter. The same drop over a much shorter way is a much steeper slope, and the field is this slope: E = V / a. That is 1,000 V/m for the large ball, and a million for the small one.",
      "Does the small ball have more charge? No, a thousand times less. But its skin is a million times smaller. So on each square meter it has a thousand times as much. Strong field means crowded charge, not much charge.",
      "A piece of metal of any shape is like balls of different sizes stuck together, all at one voltage. Where it is sharply bent, it is like a small ball. Air gives way at 3 million V/m, so a ball can stand 3,000 volts for each millimeter of its radius.",
      "A needle even makes a microscope of this. The field lines leave its round tip straight out and spread like the spokes of a wheel. What is one tip radius wide at the tip is one screen distance wide on the screen.",
    ],
    see: {
      demo: { plot: "sharpball" },
      guess: "At 30 kV every ball with a radius under 10 mm goes over the line. You double the voltage to 60 kV. What is the limit now: 14, 20 or 40 mm?",
      saw: "20 mm. The field is V / a, so twice the voltage needs twice the radius. There is no square in it. Read off the curve at 10 mm as well: half the radius, and with 6 million V/m twice the field.",
    },
    plan: [
      "Find the voltage and the radius of the bend. At the skin of a ball E = V / a.",
      "Compare with 3 million V/m, where air starts to break down.",
      "Pieces that are joined by metal have one voltage, not one field and not one charge. For balls far apart V = k Q / a.",
      "For a needle and a screen: magnification = distance of the screen / radius of the tip, in the same units.",
    ],
    say: {
      ask: "Two metal balls, a large and a small one, are joined by a long wire. Which one has more charge, and which one has the stronger field? How can both be true?",
      points: ["Joined by metal, both are at one voltage", "The large ball has more charge, in step with its radius", "The small ball has the stronger field, E = V / a", "Its charge is little, but it is packed onto a much smaller skin"],
      model: "The wire makes them one piece of metal, so they are at one voltage. The large ball has more charge, for it needs more to reach that voltage. But the small ball has the stronger field. Its little charge sits on a skin that is smaller still, so it is packed more tightly. You can also see it from the voltage: around the small ball it has to fall off within a much shorter way, so the slope is steeper.",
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
          question: `${capital(name)} has a radius of ${mm} mm and is at ${num(kV * 1000)} volts. How strong is the field at its skin, in millions of volts per meter?`,
          right: { value: E, why: `E = V / a = ${num(kV * 1000)} / ${below(mm / 1000)} = ${num(E * 1e6)} V/m.` },
          wrong: [
            { value: E / 1000, why: "You left the radius in millimeters. In volts per meter it has to be in meters.", mistake: "powers-of-ten", work: [`${num(kV * 1000)} / ${mm} = ${num(E * 1000)} V/m`] },
            { value: (kV * mm) / 1e6, why: "You multiplied. A larger ball has a weaker field at the same voltage, so divide by the radius.", mistake: "upside-down", work: [`${num(kV * 1000)} × ${num(mm / 1000)} = ${num(kV * mm)}`] },
            { value: E / 2, why: "You used the width of the ball. In E = V / a the a is the radius.", mistake: "upside-down", work: [`${num(kV * 1000)} / ${below((2 * mm) / 1000)} = ${num((E * 1e6) / 2)} V/m`] },
          ],
          typed: { unit: "million V/m", hint: "At the skin of a ball the field is the voltage divided by the radius, in meters." },
          solution: ["At the skin of a ball V = k Q / a and E = k Q / a². Divide the two, and the charge drops out: E = V / a.", `The radius is ${mm} mm = ${num(mm / 1000)} m.`, `E = ${num(kV * 1000)} / ${below(mm / 1000)} = ${num(E * 1e6)} V/m, or ${num(E)} million.`],
          sense: E > 2 ? "At 3 million the air gives way. This is close to a spark." : "The air gives way at 3 million, so this is still safe.",
          proof: () => (kV * 1000 * steep(mm / 1000)) / 1e6,
        };
        if (kind === 1) return {
          question: `The field at the skin of ${name} is ${num(E, 4)} million V/m. Its radius is ${mm} mm. At how many volts is it?`,
          right: { value: kV * 1000, why: `E = V / a, so V = E a = ${num(E * 1e6, 4)} × ${num(mm / 1000)} = ${num(kV * 1000)} V.` },
          wrong: [
            { value: kV * 1e6, why: "You left the radius in millimeters.", mistake: "powers-of-ten", work: [`${num(E * 1e6, 4)} × ${mm} = ${num(kV * 1e6)}`] },
            { value: (E * 1e6) / (mm / 1000), why: "You divided by the radius. That is the way from the voltage to the field. Here it goes back.", mistake: "upside-down", work: [`${num(E * 1e6, 4)} / ${below(mm / 1000)} = ${num((E * 1e6) / (mm / 1000))}`] },
            { value: E * 1e6, why: "That is the field, in volts for each meter. The ball is much smaller than a meter, so the voltage is much less.", mistake: "field-or-voltage", work: [`${num(E * 1e6, 4)} V`] },
          ],
          typed: { unit: "V", hint: "At the skin of a ball E = V / a. Turn it around, with the radius in meters." },
          solution: ["At the skin of a ball the field is E = V / a. So V = E a.", `V = ${num(E * 1e6, 4)} V/m × ${num(mm / 1000)} m = ${num(kV * 1000)} V.`],
          sense: "The field is so strong only because the ball is small. The voltage falls off within a short way.",
          proof: () => solve((v) => v * steep(mm / 1000) - E * 1e6, 0, 1e7),
        };
        const n = r.pick([2, 3, 4, 5, 10]), E1 = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 1]);
        // Above 3 million the air gives way, so no ball in air has more.
        if (E1 * n > 3.001) return null;
        return {
          question: `${capital(name)} has a field of ${num(E1)} million V/m at its skin. Elsewhere, far from it, hangs a metal ball with a radius ${n} times smaller, at the same voltage. How strong is the field at the skin of that one, in millions of volts per meter?`,
          right: { value: E1 * n, why: `E = V / a. The voltage is the same and the radius ${n} times smaller, so the field is ${n} times as strong.` },
          wrong: [
            { value: E1 * n * n, why: "You used the square, as if both had the same charge. At the same voltage the small one has less charge, and only one power is left.", mistake: "fades-like-one", work: [`${num(E1)} × ${n}² = ${num(E1 * n * n)}`] },
            { value: E1 / n, why: "It went the wrong way. Around a small ball the same voltage has to fall off within a shorter way, so it is steeper.", mistake: "upside-down", work: [`${num(E1)} / ${n} = ${num(E1 / n)}`] },
            { value: E1, why: "It is the voltage that is the same, not the field.", mistake: "field-or-voltage", work: ["The same voltage, so the same field"] },
          ],
          typed: { unit: "million V/m", hint: "At the skin E = V / a. The voltage is the same for both." },
          solution: ["At the skin of a ball E = V / a.", `Same voltage, a radius ${n} times smaller: the field is ${n} times as strong.`, `${n} × ${num(E1)} = ${num(E1 * n)} million V/m.`],
          sense: E1 * n > 2.4 ? "At 3 million the air gives way. The small ball is close to a spark, and the large one is not." : "Air gives way at 3 million, so both are still safe.",
          proof: () => (E1 * steep(0.01 / n)) / steep(0.01),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const toR = r.chance(0.5), [what, sizes] = r.pick([["The knob on top of a machine", [12, 15, 20, 25, 30, 40, 50]], ["A metal ball in a high-voltage lab", [20, 25, 30, 40, 50, 80, 100, 150]], ["The round end of a cable", [5, 6, 8, 10, 12, 15]], ["A round screw head in a power supply", [1, 2, 3, 5, 6, 8]]] as const), mm: number = r.pick(sizes), V = SPARK * mm * 1e-3;
          return toR ? {
            question: `${what} is kept at ${num(V)} volts in air. Air breaks down at 3 million V/m. What is the smallest radius the metal may have, in millimeters?`,
            right: { value: mm, why: `E = V / a must stay under 3 × 10⁶, so a must be at least ${num(V)} / (3 × 10⁶) = ${num(mm / 1000)} m.` },
            wrong: [
              { value: mm / 1000, why: "That is in meters. The question asks for millimeters.", mistake: "powers-of-ten", work: [`${num(V)} / (3 × 10⁶) = ${num(mm / 1000)} m`] },
              { value: SPARK / V, why: "The fraction is upside down. More volts need a larger ball.", mistake: "upside-down", work: [`3 × 10⁶ / ${below(V)} = ${num(SPARK / V)}`] },
              { value: 2 * mm, why: "That is the width of the ball. The radius is half of it.", mistake: "upside-down", work: [`2 × ${mm} = ${2 * mm} mm`] },
            ],
            typed: { unit: "mm", hint: "At the skin E = V / a. Which a makes just 3 million V/m?" },
            solution: ["The field at the skin is E = V / a. It may be 3 × 10⁶ V/m at most.", `So a = V / E = ${num(V)} / (3 × 10⁶) = ${num(mm / 1000)} m.`, `That is ${num(mm)} mm. Anything rounder is safe, anything sharper glows or sparks.`],
            sense: "Rule of thumb: 3,000 volts for each millimeter of the radius.",
            proof: () => 1000 * solve((a) => SPARK - V * steep(a), 1e-5, 10),
          } : {
            question: `${what} has a radius of ${mm} mm. To how many volts can it be charged in air before sparks begin, at about 3 million V/m?`,
            right: { value: V, why: `V = E a = 3 × 10⁶ × ${num(mm / 1000)} = ${num(V)} V.` },
            wrong: [
              { value: V * 1000, why: "You left the radius in millimeters.", mistake: "powers-of-ten", work: [`3 × 10⁶ × ${mm} = ${num(V * 1000)}`] },
              { value: SPARK, why: "Those are volts for each meter. The voltage of the ball falls off within a few of its radii, so much less will do.", mistake: "field-or-voltage", work: ["3 million V"] },
              { value: SPARK / (mm / 1000), why: "You divided. A larger ball can stand more volts, not fewer.", mistake: "upside-down", work: [`3 × 10⁶ / ${below(mm / 1000)} = ${num(SPARK / (mm / 1000))}`] },
            ],
            typed: { unit: "V", hint: "At the skin E = V / a. Turn it around, with the radius in meters." },
            solution: ["The strongest field is right at the skin, E = V / a.", "It may reach 3 × 10⁶ V/m.", `V = E a = 3 × 10⁶ × ${num(mm / 1000)} = ${num(V)} V.`],
            sense: "Rule of thumb: 3,000 volts for each millimeter of the radius.",
            proof: () => SPARK / steep(mm / 1000),
          };
        }
        const nm = r.pick([20, 25, 30, 40, 50, 60, 80, 100, 150, 200]), far = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), M = (far * 1e-2) / (nm * 1e-9), atoms = r.pick([0.25, 0.27, 0.3, 0.4, 0.5]);
        if (kind === 1) return {
          question: `A needle has a round tip with a radius of ${nm} nanometers (10⁻⁹ m). The glowing screen is ${far} cm away. By how many million times is the picture magnified?`,
          right: { value: M / 1e6, why: `Screen distance over tip radius: ${num(far / 100)} / ${below(nm * 1e-9)} = ${num(M, 4)}.` },
          wrong: [
            { value: M / 1e4, why: "You left the distance in centimeters. It has to be in meters, like the radius.", mistake: "powers-of-ten", work: [`${far} / ${below(nm * 1e-9)} = ${num(M * 100)}`] },
            { value: (M / 1e6) ** 2 , why: "That is how much larger an area gets. The magnification counts lengths.", mistake: "grows-evenly", work: [`${num(M / 1e6, 4)}² = ${num((M / 1e6) ** 2)}`] },
            { value: M / 2e6, why: "You used the width of the tip. The lines spread from the middle of the tip, so its radius counts.", mistake: "upside-down", work: [`${num(far / 100)} / ${below(2 * nm * 1e-9)} = ${num(M / 2, 4)}`] },
          ],
          typed: { unit: "million", hint: "Both lengths in meters. Then divide the distance of the screen by the radius of the tip." },
          solution: ["The field lines leave the tip straight out, like spokes from the hub of a wheel. So everything grows in step with the distance from the middle of the tip.", `The screen is ${far} cm = ${num(far / 100)} m away, and the tip has a radius of ${nm} nm = ${num(nm * 1e-9)} m.`, `Magnification = ${num(far / 100)} / ${below(nm * 1e-9)} = ${num(M, 4)}, or ${num(M / 1e6)} million times.`],
          sense: `Two atoms ${num(0.3)} nm apart then land ${num(0.3e-6 * M)} mm apart. ${0.3e-6 * M >= 0.2 ? "That you can see with your own eyes." : "For your eyes alone that is hard to see. A finer tip would help."}`,
          proof: () => { const spoke = 0.001; return (Math.tan(spoke) * far * 1e-2) / (Math.tan(spoke) * nm * 1e-9) / 1e6; },
        };
        const mmOn = atoms * 1e-6 * M;
        return {
          question: `The round tip of a needle has a radius of ${nm} nm. Two atoms on it are ${num(atoms)} nm apart. How far apart do their bright dots lie on a screen ${far} cm away, in millimeters?`,
          right: { value: mmOn, why: `The magnification is ${num(far / 100)} / ${below(nm * 1e-9)} = ${num(M, 4)}. Times ${num(atoms)} nm that is ${num(mmOn)} mm.` },
          wrong: [
            { value: M / 1e6, why: "That is the magnification, in millions. Multiply it by the distance of the atoms.", mistake: "stopped-early", work: [`${num(far / 100)} / ${below(nm * 1e-9)} = ${num(M, 4)}`] },
            { value: mmOn / 1000, why: "That is in meters. The question asks for millimeters.", mistake: "powers-of-ten", work: [`${num(atoms * 1e-9)} × ${num(M, 4)} = ${num(mmOn / 1000)} m`] },
            { value: mmOn / 2, why: "You used the width of the tip. The lines spread from its middle, so the radius counts.", mistake: "upside-down", work: [`Magnification ${num(M / 2, 4)}`] },
          ],
          typed: { unit: "mm", hint: "First the magnification: distance of the screen over the radius of the tip. Then multiply." },
          solution: [`Magnification: ${num(far / 100)} / ${below(nm * 1e-9)} = ${num(M, 4)}.`, `The atoms are ${num(atoms)} nm = ${num(atoms * 1e-9)} m apart.`, `On the screen that is ${num(atoms * 1e-9)} × ${num(M, 4)} = ${num(mmOn / 1000)} m, or ${num(mmOn)} mm.`],
          sense: mmOn >= 0.2 ? "Wide enough to see with the naked eye, though these are single atoms." : "Hard to see with the naked eye. A finer tip would help.",
          proof: () => { const angle = (atoms * 1e-9) / (nm * 1e-9); return angle * far * 1e-2 * 1000; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [R, a] = r.pick([[10, 2], [10, 5], [15, 5], [20, 5], [12, 4], [20, 10], [9, 3], [8, 2], [12, 3], [15, 3], [16, 4], [6, 2], [18, 6]] as const), nC = r.pick([20, 30, 40, 50, 60, 80, 100, 120, 150, 200]), small = (nC * a) / (R + a), E = (K * small * 1e-9) / (a * 0.01) ** 2;
        if (E > 2.9e6) return null;
        const shared = (part: number) => (K * nC * part * 1e-9) / (a * 0.01) ** 2 / 1000;
        return {
          question: `A metal ball with a radius of ${R} cm carries ${nC} nC. With a long thin wire you join it to a second metal ball, far away, with a radius of ${a} cm and no charge. How strong is the field at the skin of the small ball then, in thousands of volts per meter? Use k = 9 × 10⁹.`,
          right: { value: E / 1000, why: `At one voltage the charges go as the radii, so the small ball gets ${nC} × ${a} / (${R} + ${a}) = ${num(small, 4)} nC. Its field is k q / a² = ${num(E)} V/m.` },
          wrong: [
            { value: shared(0.5), why: "You gave each ball half of the charge. It is the voltages that become equal, and the small ball needs less charge for that.", mistake: "strong-means-much", work: [`${nC} / 2 = ${num(nC / 2)} nC`, `k q / a² = ${num(shared(0.5) * 1000)} V/m`] },
            { value: shared(1), why: "You put all the charge on the small ball. It is the smaller one that gets the smaller share.", mistake: "strong-means-much", work: [`9 × 10⁹ × ${num(nC * 1e-9)} / ${below(a / 100)}² = ${num(shared(1) * 1000)} V/m`] },
            { value: (E / 1000) * (a / R), why: "That is the field at the large ball. At the same voltage the small one has the stronger field.", mistake: "upside-down", work: [`V / ${below(R / 100)} m = ${num((E * a) / R)} V/m`] },
            { value: (E * a) / 100 / 1000, why: "That is the voltage of the balls, in thousands of volts. Divide it by the small radius to get the field.", mistake: "field-or-voltage", work: [`k q / a = ${num((E * a) / 100)} V`] },
          ],
          typed: { unit: "thousand V/m", hint: "Charge flows until both balls are at one voltage, k q / a. How do they share the charge then?" },
          solution: [
            "The wire makes the two balls one piece of metal. Charge flows until both are at one voltage, k q / a.",
            `So the charges go as the radii, ${R} to ${a}. The small ball gets ${a} of ${R + a} parts: ${nC} × ${a} / ${R + a} = ${num(small, 4)} nC.`,
            `The field at its skin: 9 × 10⁹ × ${num(small * 1e-9, 4)} / ${below(a / 100)}² = ${num(E)} V/m, or ${num(E / 1000)} thousand.`,
          ],
          sense: `At the large ball it is ${num(R / a)} times weaker, though that one has most of the charge.`,
          proof: () => { const q = solve((x) => x / a - (nC - x) / R, 0, nC); return ((K * q * 1e-9) / (a * 0.01)) * steep(a * 0.01) / 1000; },
        };
      }
      if (kind === 1) {
        const nm = r.pick([20, 25, 30, 40, 50, 60, 80, 100]), far = r.pick([5, 6, 8, 10, 12]), G = r.pick([20, 25, 30, 35, 40, 45, 50]), V = G * nm, atoms = r.pick([0.25, 0.3, 0.4]), mmOn = (atoms * 1e-9 * far * 1e-2 * 1000) / (nm * 1e-9);
        if (V < 400 || V > 4000) return null;
        return {
          question: `On a screen ${far} cm away from a needle, the dots of two atoms lie ${num(mmOn, 4)} mm apart. In the metal these atoms are ${num(atoms)} nm apart. The needle is at ${num(V)} volts. How strong is the field at its round tip, in billions of volts per meter?`,
          right: { value: G, why: `The magnification is ${num(mmOn, 4)} mm / ${below(atoms)} nm = ${num((mmOn * 1e6) / atoms, 4)}, so the tip has a radius of ${num(nm)} nm. Then E = V / a = ${num(G * 1e9)} V/m.` },
          wrong: [
            { value: nm, why: "That is the radius of the tip in nanometers. One step is left: E = V / a.", mistake: "stopped-early", work: [`a = ${num(far / 100)} / ${below((mmOn * 1e6) / atoms, 4)} = ${num(nm * 1e-9)} m`] },
            { value: V * nm, why: "You multiplied the voltage by the radius. A finer tip must have the stronger field, so divide.", mistake: "upside-down", work: [`${num(V)} × ${nm} = ${num(V * nm)}`] },
            { value: G / 2, why: "You took the width of the tip. In E = V / a the a is the radius.", mistake: "upside-down", work: [`${num(V)} / ${below(2 * nm * 1e-9)} = ${num(G * 5e8)}`] },
          ],
          typed: { unit: "billion V/m", hint: "The dots tell you the magnification, and that tells you the radius of the tip. Then E = V / a." },
          solution: [
            `The dots are ${num(mmOn, 4)} mm apart, the atoms ${num(atoms)} nm. So the magnification is ${num(mmOn * 1e-3, 4)} / ${below(atoms * 1e-9)} = ${num((mmOn * 1e6) / atoms, 4)}.`,
            `The magnification is the distance of the screen over the radius of the tip. So the radius is ${num(far / 100)} / ${below((mmOn * 1e6) / atoms, 4)} = ${num(nm * 1e-9)} m.`,
            `At the tip E = V / a = ${num(V)} / ${below(nm * 1e-9)} = ${num(G * 1e9)} V/m, or ${num(G)} billion.`,
          ],
          sense: `Air could never stand that, so there must be a vacuum. Behind a real tip the needle gets thicker, which makes the field several times weaker than for a free ball.`,
          proof: () => (V * steep((far * 1e-2 * atoms * 1e-9) / (mmOn * 1e-3))) / 1e9,
        };
      }
      const cm = r.pick([1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), Q = (SPARK * (cm * 0.01) ** 2) / K, big = Q >= 1e-6, unit = big ? "µC" : "nC", value = Q * (big ? 1e6 : 1e9);
      return {
        question: `A metal ball with a radius of ${num(cm)} cm is charged in air until it is about to spark, at 3 million V/m. How much charge does it carry then, in ${big ? "millionths" : "billionths"} of a coulomb? Use k = 9 × 10⁹.`,
        right: { value, why: `E = k Q / a², so Q = E a² / k = 3 × 10⁶ × ${num(cm / 100)}² / (9 × 10⁹) = ${num(Q)} C.` },
        wrong: [
          { value: (value * 100) / cm, why: `You used V = k Q / a with 3 million in place of the voltage. Those 3 million are a field, volts for each meter.`, mistake: "field-or-voltage", work: [`3 × 10⁶ × ${num(cm / 100)} / (9 × 10⁹) = ${num((Q * 100) / cm)} C`] },
          { value: value * 4, why: "You used the width of the ball. The a is the radius.", mistake: "upside-down", work: [`3 × 10⁶ × ${num(cm / 50)}² / (9 × 10⁹) = ${num(Q * 4)} C`] },
          { value: value * 1e4, why: "You left the radius in centimeters. Because of the square that makes a factor of 10,000.", mistake: "powers-of-ten", work: [`3 × 10⁶ × ${num(cm)}² / (9 × 10⁹) = ${num(Q * 1e4)}`] },
        ],
        typed: { unit, hint: "Two ways: E = k Q / a² straight away, or first the voltage V = E a and then Q = V a / k." },
        solution: ["The field at the skin is E = k Q / a², or V / a.", `At the limit the voltage is V = E a = 3 × 10⁶ × ${num(cm / 100)} = ${num(SPARK * cm * 0.01)} V.`, `The charge that makes this voltage is Q = V a / k = ${num(SPARK * cm * 0.01)} × ${num(cm / 100)} / (9 × 10⁹) = ${num(Q)} C, or ${num(value)} ${big ? "millionths" : "billionths"}.`],
        sense: "Twice the radius: twice the voltage, and four times the charge.",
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
        { value: 20, why: "You used the inverse square of a single charge. For a pair one more r goes below.", mistake: "fades-like-one", work: ["80 / 2² = 20"] },
        { value: 40, why: "You let it fade evenly with the distance. It fades with the third power.", mistake: "grows-evenly", work: ["80 / 2 = 40"] },
        { value: 640, why: "You multiplied. Farther away the field has to be weaker.", mistake: "upside-down", work: ["80 × 8 = 640"] },
        { value: 13.33, why: "You took 2 three times and added. Cubed means multiplied: 2 × 2 × 2 = 8.", mistake: "upside-down", work: ["2 + 2 + 2 = 6", "80 / 6 = 13.3"] },
      ],
      solution: ["2 m is twice as far as 1 m.", "The field of a dipole goes with 1/r³, so it becomes 2 × 2 × 2 = 8 times weaker.", "80 / 8 = 10 units."],
      sense: "A single charge would still have 20 units there. The pair has less, because from farther away its two halves cancel better.",
    },
    // The dipole moment of water is 6.2 × 10⁻³⁰ coulomb meters.
    "1we7mwx": {
      idea: "dipole-moment", level: 2,
      typed: [
        { value: 3.875, why: "The digits are right. But 10⁻³⁰ / 10⁻¹⁹ is 10⁻¹¹ m, and one of those is 10 picometers.", mistake: "powers-of-ten", work: ["6.2 / 1.6 = 3.875"] },
        { value: 19.4, why: "You counted the charge at both ends. In p = q d the q is the charge at one end.", mistake: "upside-down", work: ["2 × 1.6 = 3.2", "6.2 × 10⁻³⁰ / (3.2 × 10⁻¹⁹) = 1.94 × 10⁻¹¹ m"] },
        { value: 25.8, why: "The fraction is upside down. Coulomb meters have to be divided by coulombs, so that meters are left.", mistake: "upside-down", work: ["1.6 / 6.2 = 0.258"] },
      ],
      solution: ["For two opposite charges p = q d. So the gap is d = p / q.", "Digits: 6.2 / 1.6 = 3.875. Powers of ten: 10⁻³⁰ / 10⁻¹⁹ = 10⁻¹¹.", "So d = 3.875 × 10⁻¹¹ m. One picometer is 10⁻¹² m, so that is 38.75 pm."],
      sense: "The oxygen and a hydrogen of water are 96 pm apart. The gap is shorter, as it should be, for the electrons have shifted only a part of the way.",
    },
    // Why does salt dissolve in water but not in cooking oil?
    p2z6k3: {
      idea: "neutral-pulled", level: 2, options: [{ mistake: "neutral-means-nothing" }, null, { mistake: "neutral-means-nothing" }],
      solution: ["A salt crystal is held together by the pull between its plus and minus ions. To take an ion out, something else must pull on it nearly as hard.", "A water molecule has a minus side, the oxygen, and a plus side, the hydrogens. It turns the right side toward the ion and holds on. Several molecules together make up for the crystal.", "Oil molecules have hardly any charged sides. They offer the ions nothing, so the salt stays as it is."],
      sense: "Sugar dissolves in water for a similar reason: its molecules have small plus and minus ends all over. Wax has none, and it does not dissolve.",
    },
    // A rubbed comb carries minus charge and lifts bits of neutral paper.
    "152cdpv": {
      idea: "neutral-pulled", level: 1, options: [{ mistake: "other-changes-too" }, null, { mistake: "neutral-means-nothing" }],
      solution: ["The paper is neutral, but the electrons in it can shift a little.", "Near a minus comb they shift away, and the near side is left plus. Near a plus comb they shift toward it, and the near side is minus.", "Both times the near side has the opposite sign, and the field is stronger there. So its pull beats the push on the far side, and the paper is lifted."],
      sense: "That is why a pull on a neutral thing never tells you the sign of a charge.",
    },
    // A metal ball the size of a pea sits in an even field.
    hrcqv7: {
      idea: "ball-in-field", level: 2, options: [{ mistake: "other-changes-too", work: ["p = 4π ε₀ a³ E₀ grows with a³"] }, { mistake: "other-changes-too", work: ["Less sharply bent, so a weaker field"] }, null],
      solution: ["The field at an end is the old field plus the field of the ball's dipole.", "The dipole is p = a³ E₀ / k, so it grows with the cube of the radius.", "At its end a dipole makes 2 k p / r³, and at the skin r is a. Put p in: 2 a³ E₀ / a³ = 2 E₀. The radius drops out.", "With the old field that is 3 E₀, for a pea and for a melon."],
      sense: "Think of a photo that is made larger. All lengths grow alike, and the picture shows the same thing.",
    },
    // Some charged pieces of metal stand around in empty space.
    b5zvey: {
      idea: "average-rule", level: 2, options: [{ mistake: "empty-has-no-rule" }, null, { mistake: "empty-has-no-rule" }],
      solution: ["Take any spot between the pieces and draw a small ball around it. There is no charge in it.", "So as much field goes out through its skin as comes in, and the voltage in the middle is the average over the skin.", "An average lies between the highest and the lowest value. So the middle can never be higher than everything around it."],
      sense: "Between two equal minus charges there does seem to be a peak. But it is one only along the line that joins them. Sideways the voltage rises.",
    },
    // A charge of 2 millionths of a coulomb is held 10 cm in front of a large metal plate.
    u45r4o: {
      idea: "image-charge", level: 1,
      typed: [
        { value: 3.6, why: "You used the 10 cm to the plate. The image is as far behind the plate as the charge is in front, so the two are 20 cm apart.", mistake: "distance-to-metal", work: ["9 × 10⁹ × 4 × 10⁻¹² / 0.1² = 3.6 N"] },
        { value: 1.8, why: "You doubled the distance but did not square the 2. The force goes with 1/r².", mistake: "grows-evenly", work: ["3.6 / 2 = 1.8 N"] },
        { value: 0.18, why: "You divided by the distance once, not by its square.", mistake: "grows-evenly", work: ["9 × 10⁹ × 4 × 10⁻¹² / 0.2 = 0.18"] },
        { value: 0.45, why: "The 2 went in only once. But the charge has one and its image has another, so it is 2 × 2 = 4, and 4 × 10⁻¹².", mistake: "part-left-out", work: ["9 × 10⁹ × 2 × 10⁻¹² / 0.04 = 0.45 N"] },
      ],
      solution: ["The charge in the plate acts like a single charge of −2 millionths of a coulomb, 10 cm behind the surface.", "So the charge and its image are 10 + 10 = 20 cm apart, or 0.2 m.", "F = k q² / r² = 9 × 10⁹ × (2 × 10⁻⁶)² / 0.2² = 0.036 / 0.04 = 0.9 N, toward the plate."],
      sense: "That is the weight of about 90 grams. And it is a pull for either sign of charge, because the image always has the opposite sign.",
    },
    // A charge is 10 cm from the center of a grounded metal ball of radius 6 cm.
    "10q5fo0": {
      idea: "image-charge", level: 1,
      typed: [
        { value: 2, why: "You put the image as far behind the skin as the charge is in front. That holds for a flat mirror, not for a round one.", mistake: "other-changes-too", work: ["10 − 6 = 4 cm in front, so 4 cm behind the skin", "6 − 4 = 2 cm from the center"] },
        { value: 0.6, why: "That is the size of the image as a share of the charge, a/b. Its place is a²/b.", mistake: "stopped-early", work: ["6 / 10 = 0.6"] },
        { value: 16.7, why: "You changed the two around. That would lie outside the ball, but the image is inside.", mistake: "upside-down", work: ["10² / 6 = 16.7 cm"] },
        { value: 2.4, why: "That is how deep the image sits under the skin. The question asks for its distance from the center.", mistake: "stopped-early", work: ["6 − 3.6 = 2.4 cm"] },
      ],
      solution: ["The image in a ball sits on the line from the center to the charge, at a distance a²/b from the center.", "Here a is the radius, 6 cm, and b the distance of the charge, 10 cm.", "a²/b = 36 / 10 = 3.6 cm."],
      sense: "It has to be less than 6 cm, because the image is inside the ball. Check it at the nearest point of the skin: 4 cm to the charge and 2.4 cm to the image, a ratio of 0.6. So an image with 0.6 of the charge cancels there.",
    },
    // Two plates of 0.1 m² are 1 mm apart in air.
    unsof8: {
      idea: "capacitor", level: 2,
      typed: [
        { value: 0.885, why: "You left the gap in millimeters. It has to be 0.001 m, because ε₀ and the area are in meters.", mistake: "powers-of-ten", work: ["8.85 × 10⁻¹² × 0.1 / 1 = 8.85 × 10⁻¹³ F"] },
        { value: 1770, why: "You counted the area of both plates. The A is the area of one of them.", mistake: "upside-down", work: ["2 × 0.1 = 0.2 m²"] },
        { value: 88500, why: "The area is 0.1 m². You divided by it instead of multiplying.", mistake: "upside-down", work: ["8.85 × 10⁻¹² / (0.1 × 0.001) = 8.85 × 10⁻⁸ F"] },
      ],
      solution: ["The capacitance of two flat plates is C = ε₀ A / d.", "The area is 0.1 m², and the gap is 1 mm = 0.001 m.", "C = 8.85 × 10⁻¹² × 0.1 / 0.001 = 8.85 × 10⁻¹⁰ F.", "One picofarad is 10⁻¹² F, so that is 885 pF."],
      sense: "Picofarads and nanofarads are the normal size for plates that you can hold in your hands.",
    },
    // Why do lightning rods stick up as thin metal spikes?
    a3h07r: {
      idea: "sharp-points", level: 2, options: [{ mistake: "strong-means-much" }, { mistake: "strong-means-much" }, null],
      solution: ["The rod and the ground are joined, so they are at one voltage. But under a thundercloud the air high up is at a very different one. Around a thin tip this whole difference has to fit into a short way.", "So the field is strongest around the top of the rod, and there the air breaks down first. A spark that meets the lightning starts there.", "The current then runs down the thick wire into the ground, and not through the roof."],
      sense: "The rod needs no large charge and it does not empty the cloud. It only has to be the easiest place for the stroke to go.",
    },
    // A needle has a tip with a radius of 50 nanometers.
    m4amlm: {
      idea: "sharp-points", level: 2,
      typed: [
        { value: 200, why: "You left the 10 cm as they are. 10 cm is 0.1 m.", mistake: "powers-of-ten", work: ["10 / (5 × 10⁻⁸) = 2 × 10⁸"] },
        { value: 1, why: "You used the width of the tip. The lines spread from its middle, so the radius counts.", mistake: "upside-down", work: ["0.1 / (10 × 10⁻⁸) = 1,000,000"] },
        { value: 4, why: "That is how much larger an area gets. The magnification counts lengths.", mistake: "grows-evenly", work: ["2 × 2 = 4"] },
        { value: 0.2, why: "One power of ten got lost: 50 × 10⁻⁹ is 5 × 10⁻⁸.", mistake: "powers-of-ten", work: ["0.1 / (5 × 10⁻⁷) = 200,000"] },
      ],
      solution: ["The electrons fly straight out from the round tip, like spokes from the hub of a wheel. So every distance grows in step with the distance from the middle of the tip.", "The screen is 10 cm = 0.1 m away. The tip has a radius of 50 nm = 5 × 10⁻⁸ m.", "0.1 / (5 × 10⁻⁸) = 2,000,000, so 2 million times."],
      sense: "A light microscope reaches about two thousand times. This needle does a thousand times better, without any lens.",
    },
  },
};
