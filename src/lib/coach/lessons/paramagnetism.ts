/** The coach for "Lining up tiny magnets". See README.md in the folder above. */
import type { Random } from "../random";
import { type Case, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, BOLTZMANN, capital, num, PEOPLE, PLANCK, raised, round } from "../write";

const { PI } = Math, TURN = 2 * PI;
/** As in the lesson: the Bohr magneton, and μ/k of an electron spin in kelvin for each tesla. */
const MUB = 9.27e-24, X = 0.672;
/** With more digits, for proofs. */
const EXACT_MUB = 9.274e-24, PROTON_MU = 1.4106e-26;

const mistakes: Mistake[] = [
  {
    id: "any-angle", habit: "picture", name: "Drew the atom as a free arrow",
    thinking: "A small magnet that comes out of a hot oven can point any way. So the beam should be smeared out, and if separate lines appear, there must be another reason: a mixture of atoms, or a fault in the magnet. Or two lines, up and down, seem to be the rule for every atom, because silver makes two.",
    why: [
      "Every other reason can be tested. Catch only the atoms of one line and send them through a second magnet that is turned on its side. They split again into two lines. If the first magnet had sorted two kinds of silver, one kind alone could not split once more.",
      "And the two lines are always there, however you turn the magnet. So the atoms did not come with a fixed arrow. Along any direction you ask about, there are just a few possible answers. For silver there are two.",
    ],
    fix: "Do not ask how the arrow stood in the oven. Ask how many values μ_z can have: 2j + 1, one line for each.",
    always: "Count the rungs, not the angles: 2j + 1 lines.",
  },
  {
    id: "field-is-enough", habit: "change", name: "A strong field is enough to pull",
    thinking: "Strong magnets pull hard, so a strong field should bend the beam, whether or not it changes from place to place. The magnets you know have both at once, a strong field and one that fades quickly.",
    why: [
      "A small magnet has two ends. In a field that is the same everywhere, one end is pushed up exactly as hard as the other is pushed down. Nothing is left over to move it.",
      "Rabi used this. His first and last magnets have uneven fields and bend the beam. The one in the middle is strong but even, and the atoms fly straight through it. All it does is to set the size of the step between the levels.",
    ],
    fix: "For the force take μ_z times the slope of the field, in tesla per meter. For the step of energy take the field itself, in tesla.",
    always: "The slope of B bends. The size of B sets the step.",
  },
  {
    id: "lost-number", habit: "part", name: "Lost a sign, a ½ or a 2",
    thinking: "The letters of the rule are all there, so it looks complete. The ½ of the falling rule, the 2 of a step from down to up, the 2π between turns and radians, a g or a minus sign is easily lost, or put in once too often, and nothing reminds you of it.",
    why: [
      "Something that speeds up evenly from rest has on average only half of its final speed. That is where the ½ in ½ a t² comes from. Leave it out, and you let it fly at full speed from the start.",
      "The 2 in 2 μ B is the way from −μ B up to +μ B. It is as in a house: from one floor below the street to one floor above it you climb two floors, not one.",
    ],
    fix: "Say what each plain number and each sign stands for. Then ask whether your way goes from the middle or from one end to the other.",
    always: "From −μ B to +μ B it is two. From rest it is a half. And check the sign.",
  },
  {
    id: "stronger-is-faster", habit: "cause", name: "Push harder and it will flip",
    thinking: "If something does not move, you push harder. So a stronger swinging field should be able to flip the atoms at any frequency, or it should move the place of the dip.",
    why: [
      "Push a child on a swing at the wrong moments. Now and then you help, and just as often you hold back. Pushing twice as hard helps more and hinders more. It does not mend the rhythm.",
      "The right rhythm belongs to the swing, not to you. In the same way the frequency at which atoms flip belongs to the atom and the steady field: h f = 2 μ B. The strength of the small field says how quickly they flip, and how sharp the dip is.",
    ],
    fix: "Find the frequency from the steady field alone. Use the small field only for how long a flip takes and how wide the dip is.",
    always: "The steady field sets the rhythm, the small one only the pace.",
  },
  {
    id: "all-line-up", habit: "everyday", name: "The field lines them all up",
    thinking: "Bring a magnet close, and every compass needle and every iron filing around it turns to it. So in a field of several tesla all the atomic magnets should point along it, and all of them should count.",
    why: [
      "A needle is so large that heat cannot move it. An atomic magnet is tiny, and the shaking of heat turns it over all the time. In 1 tesla at room temperature the energy of heat is some 450 times larger than that of an electron spin.",
      "Out of 1,000 spins about 501 then point along the field and 499 against it. For protons it is far less still: a few in a million more one way than the other. What you measure is only this small surplus.",
    ],
    fix: "Before anything else compare μ B with kT. If x = μ B/kT is small, only the share x is left over.",
    always: "First work out x = μ B/kT. It says how much lines up.",
  },
  {
    id: "cold-weakens", habit: "cause", name: "Mixed up what cold does",
    thinking: "Cold makes things slow and stiff, and heat makes them lively. So it seems that cooling should weaken the magnetism, or work against the field, and that warming should help.",
    why: [
      "Try to stack coins on a washing machine. While it spins, the stack falls apart. When it is still, the stack stands. Heat is the shaking machine, and order needs quiet.",
      "The field wants to line the magnets up, and heat shakes them out of line. At half the temperature there is half the shaking, and in a weak field twice as many are left in line.",
    ],
    fix: "Put the temperature below the line: x = μ B/kT. More field and less heat both make x larger.",
    always: "Field orders, heat stirs. Cold helps the field.",
  },
  {
    id: "one-change-only", habit: "part", name: "Counted only one part",
    thinking: "Two things play a part here: two changes, two pieces, or two stretches of the way. One of them stands out. You worked with that one and took it for the whole.",
    why: [
      "In a weak field the magnetization goes as B/T. Double the field alone, and it doubles. Halve the temperature alone, and it doubles. Do both, and the second doubling starts from what the first has made: 2 × 2 = 4.",
      "It is as with prices. If the price of a loaf doubles and you also buy twice as many, you pay four times as much.",
    ],
    fix: "List everything that changes or happens on the way. Give each its own factor or its own line, and only then put them together.",
    always: "List all that changes. One factor or one line for each.",
  },
  {
    id: "straight-on", habit: "limits", name: "Went straight on past the bend",
    thinking: "Twice as much of the one gives twice as much of the other: such a rule is short and easy, and at the start it works well. M = N μ² B/kT is one of them. So it was used here too, as if the line went straight on for ever.",
    why: [
      "Once all magnets point along the field, there are none left to turn. No field, however strong, can give more than the full amount N μ. But the straight rule goes on to 200 and 300 percent.",
      "At 2 K and 10 tesla it says 336 percent. That is as if 336 out of 100 people had raised a hand. The true value is just under 100.",
    ],
    fix: "Ask first whether there is a limit that cannot be passed. For magnets work out x: below about 0.2 the straight rule is good to a percent or two, and above that use tanh x.",
    always: "Is there a limit? Then the line must bend. For magnets: tanh x.",
  },
  {
    id: "share-for-net", habit: "names", name: "Took the share along for what is left over",
    thinking: "Say that 60 of 100 magnets point along the field. So it seems that 60 percent are lined up, and that this is the magnetization. The other 40 are easy to forget, because nobody asks about them.",
    why: [
      "The 40 that point the other way are magnets too. They cancel 40 of the 60. What is left is 20 out of 100, and that is the magnetization: 20 percent.",
      "Test it with no field at all. Then 50 of 100 point along any direction you choose. If the share along were the magnetization, every stone would be half magnetized.",
    ],
    fix: "Take those against away from those along. Then divide by all of them.",
    always: "Along minus against, then divide by all.",
  },
  {
    id: "cold-needs-loss", habit: "cause", name: "Cold must come from heat that leaves",
    thinking: "To make something colder, you take heat out, or let it use heat up. So if the magnets have become colder, they must have turned over and paid with heat, or the strong field must have carried heat away.",
    why: [
      "Look at the numbers. Say that 73 of 100 stand along the field and 27 against. The field is lowered, no heat comes in or goes out, and still it is 73 and 27. Nothing has turned over.",
      "But the step between the two levels has become ten times smaller. If only 27 of 100 are up, although it now costs so little, there must be hardly any heat around. That is what a low temperature means: how the atoms are shared out, compared with the size of the step.",
    ],
    fix: "Do not ask where the heat went. Ask for which temperature this sharing out would be the normal one. It is the one with the same B/T.",
    always: "Same sharing out, smaller step: lower temperature.",
  },
  {
    id: "used-up", habit: "everyday", name: "Something was used up or spoiled",
    thinking: "Energy goes in and is swallowed. So it seems that waves can only lift, that each magnet is done once it has had its share, and that in the end everything is used up, worn or too hot. With fuel and batteries it is like that.",
    why: [
      "Switch the signal off for a few seconds, and the effect is back in full. Fuel that is burned does not come back, and nothing here was repaired.",
      "Radio waves flip a proton down just as readily as up. As long as more are down, there are more flips up, and energy goes missing. When both levels are equally full, up and down balance. Nothing is gone. Only the difference is.",
    ],
    fix: "Count both kinds of flips. What you see is the difference between them, and it goes with the difference between the two levels.",
    always: "Waves flip both ways. Only the difference shows.",
  },
  {
    id: "body-sends", habit: "everyday", name: "Thought that the body sends it",
    thinking: "Doctors listen to the heart, and other machines pick up the electricity of nerves and muscles. So a scanner should also catch something that the body makes by itself. The loud knocking seems to fit that too.",
    why: [
      "A bottle of water in the scanner gives a beautiful picture, though it has no organs and no nerves. A pumpkin does too. So the signal cannot come from anything that is alive.",
      "What water, pumpkins and people share is hydrogen. In the strong field its nuclei are little magnets that circle. A radio pulse tips them, and for a moment they send radio waves back. Without the magnet and the pulse there is nothing to hear.",
    ],
    fix: "Ask what the machine does first. It sets up a field and sends a pulse. What comes back is the answer of the hydrogen nuclei.",
    always: "The scanner asks with a pulse, and hydrogen nuclei answer.",
  },
  {
    id: "wrong-particle", habit: "names", name: "Took the electron for the nucleus",
    thinking: "Both are small magnets in the same field and follow the same rules, so the one easily takes the place of the other. And the magnets you know from daily life, such as iron, do come from electrons. The letters do not show whose magnet it is.",
    why: [
      "An electron spin is a magnet 658 times as strong as a proton, because the proton is so much heavier. So in the same field its step is 658 times as large.",
      "It decides which machine you build. In 1 tesla the electron answers to microwaves at 28 GHz, and the proton to radio waves at 42.6 MHz. And it is protons that a scanner looks at, because in water all the electrons are paired.",
    ],
    fix: "Say whose magnet it is. Take 42.6 MHz per tesla for hydrogen nuclei and 28 GHz per tesla for electron spins.",
    always: "Nucleus or electron? Megahertz or gigahertz?",
  },
  {
    id: "turned-over", habit: "sums", name: "Put a number on the wrong side",
    thinking: "You had the right numbers and the right idea, and then divided where you should multiply, or the other way around, or gave a number a wrong power. When a rule has something above and something below the line, it turns over easily.",
    why: [
      "Make one number huge and see what must happen. A huge field must give a huge step and a high frequency. If your way gives a low one, it is turned over.",
      "For cooling: the more the field drops, the colder it must get. If your result is warmer than the start, the two fields have changed places.",
    ],
    fix: "Say in words what should happen when one number grows. Then check that your sum does that.",
    always: "Make one number huge. Does the answer go the right way?",
  },
  {
    id: "unit-slip", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "The digits are right, and the work feels done. But millimeters, percent, millions and powers of ten went along unturned, or one power was counted wrongly.",
    why: [
      "A ten thousandth of a second, squared, is a hundred millionth. The small number up there doubles: 10⁻⁴ becomes 10⁻⁸. Leave it at 10⁻⁴, and the atoms move ten thousand times too far, right through the wall of the machine.",
      "And 0.00672 of all is the same as 0.672 percent. If the question asks for percent, the share still has to be multiplied by 100.",
    ],
    fix: "Turn everything into meters, seconds and tesla first. Turn the result into the unit that is asked in a line of its own.",
    always: "Powers of ten and the last unit get a line of their own.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is right and you need it. But it is a number from the middle of the way, and it feels like the answer because it took some work.",
    why: [
      "The unit often shows it. An acceleration is in meters per second squared, and the question asks how far. x has no unit and is not yet a percentage. How many times weaker the field has become is not yet a temperature.",
      "Or the question asks for the distance between two lines, and you found how far one of them has moved. The other one has moved just as far the other way.",
    ],
    fix: "Say aloud what your number is. Then read the last sentence of the question once more.",
    always: "Name your number, then read the question again.",
  },
];

/** The same problem to be typed, or with choices. `power` is for answers in units of a power of ten. */
function either(r: Random, made: Made, power = 0): Made {
  const { typed, ...rest } = made, unit = typed!.unit, base = `× 10${raised(power)}`;
  // "1 times" would be odd to type. As a choice it reads "No change".
  const same = unit === "times" && num(made.right.value as number) === "1";
  if (r.chance(0.5) && !same) return power ? { ...made, question: `${made.question} Answer in units of 10${raised(power)} ${unit}.`, typed: { ...typed!, unit: `${base} ${unit}` } } : made;
  const real = (v: number) => (power ? Number(`${round(v, 9)}e${power}`) : v), text = (v: number) => (unit === "times" && num(v) === "1" ? "No change" : unit === "in a million" && v === 1e6 ? `1,000,000 ${unit}` : power < 0 && Math.abs(v) >= 0.01 && Math.abs(v) < 1e4 ? `${num(v)} ${base} ${unit}` : `${num(real(v)).replace(/^10(?=[^\d.,])/, "1 × 10")}${unit === "%" ? "%" : ` ${unit}`}`.trimEnd());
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
/** 1.5 becomes 1½. */
const half = (n: number): string => (Number.isInteger(n) ? num(n) : `${n < 0 ? "−" : ""}${Math.floor(Math.abs(n)) || ""}½`);
const rungs = (j: number): number[] => Array.from({ length: Math.round(2 * j + 1) }, (_, i) => j - i);

/**
 * Lets a crowd of two-way magnets settle with the heat around them. In each round some of the upper ones fall, and some of the lower
 * ones are lifted, more rarely by e^(−2x). Gives what is left over at the end: along minus against, as a share of all.
 */
function settle(x: number): number {
  let along = 0.5;
  for (let i = 0, up = Math.exp(-2 * x); i < 60; i++) along += 0.5 * (1 - along) - 0.5 * along * up;
  return 2 * along - 1;
}

/* ---------- 1. Sorted by an uneven field ---------- */

/** Atoms with one unpaired electron, so one Bohr magneton up or down: mass in units of 10⁻²⁶ kg. */
const LONE = [["silver", 17.9], ["copper", 10.6], ["sodium", 3.82], ["potassium", 6.49], ["cesium", 22.1], ["gold", 32.7], ["rubidium", 14.2]] as const;
/** Atoms and the number j of their lowest state. */
const BEAMS = [["silver", 0.5], ["sodium", 0.5], ["bismuth", 1.5], ["vanadium", 1.5], ["titanium", 2], ["manganese", 2.5], ["chromium", 3], ["europium", 3.5], ["iron", 4], ["cobalt", 4.5], ["erbium", 6]] as const;
const STAGES = ["Between the poles of a magnet", "In a sorting magnet", "Between a wedge-shaped pole and a grooved one"] as const;

const sorting: Record<Level, ((r: Random) => Case | Made | null)[]> = {
  1: [
    (r) => {
      const slope = r.pick([200, 300, 500, 800, 1000, 1200, 1500]), F = 9.27 * slope / 1000, [atom] = r.pick(LONE), B = r.pick([0.5, 1, 1.5, 2]);
      return either(r, {
        question: `${r.pick(STAGES)} the field is ${num(B)} tesla strong and grows upward by ${num(slope)} tesla in each meter. ${capital(an(atom))} atom flies through, with a moment of 9.27 × 10⁻²⁴ J/T along the field. How large is the force on it?`,
        right: { value: F, why: `The force is the moment times the slope of the field: 9.27 × 10⁻²⁴ × ${num(slope)} = ${num(F)} × 10⁻²¹ N.` },
        wrong: [
          { value: (9.27 * B) / 1000, why: `You multiplied by the field, ${num(B)} tesla. A strong field that is even pushes both ends of the magnet equally hard, and nothing is left. What counts is how fast it changes.`, mistake: "field-is-enough", work: [`9.27 × 10⁻²⁴ × ${num(B)} = ${num(9.27 * B)} × 10⁻²⁴`] },
          { value: F * B, why: `The field itself does not come in. Only its slope does.`, mistake: "field-is-enough", work: [`9.27 × 10⁻²⁴ × ${num(slope)} × ${num(B)} = ${num(F * B)} × 10⁻²¹`] },
          { value: F / 100, why: "You took the slope for each centimeter. The moment wants it for each meter.", mistake: "unit-slip", work: [`9.27 × 10⁻²⁴ × ${num(slope / 100)} = ${num(F / 100)} × 10⁻²¹`] },
        ].filter((w) => w.value !== F),
        typed: { unit: "N", hint: "F = μ_z × (how fast B grows along z)." },
        solution: ["In a field one end of a small magnet is pushed up and the other down. Only the difference counts, and that is there because the field changes on the way.", `F = μ_z × slope = 9.27 × 10⁻²⁴ × ${num(slope)}.`, `That is ${num(F)} × 10⁻²¹ N.`],
        sense: "Tiny, but the atom is light as well. Its own weight is smaller still, hundreds of times or more.",
        // The two ends seen one by one: equal and opposite poles a little way apart, each in the field at its own place.
        proof: () => { const apart = 1e-10, pole = 9.27e-24 / apart, field = (z: number) => B + slope * z; return (pole * field(apart / 2) - pole * field(-apart / 2)) * 1e21; },
      }, -21);
    },
    (r) => {
      const [atom, j] = r.pick(BEAMS), n = 2 * j + 1, side = r.pick(["The magnet stands upright", "The magnet lies on its side", "The magnet is turned by 30°"]);
      return {
        question: `${capital(atom)} atoms with j = ${half(j)} fly from an oven through an uneven field and settle on a glass plate. ${side}. How many separate lines do they make?`,
        right: { text: `${n} lines`, value: n, why: `Along the direction of the field μ_z has 2j + 1 = ${n} values, whatever that direction is. Each value makes a line.` },
        wrong: [
          { text: "None, but one long smear", value: "smear", why: "So one would think of little arrows that point any way. But μ_z has only a few definite values, and nothing falls between them.", mistake: "any-angle" },
          { text: `${num(2 * j)} ${2 * j === 1 ? "line" : "lines"}`, value: 2 * j, why: `That is the number of steps on the ladder. From ${half(j)} to −${half(j)} there is one rung more than steps.`, mistake: "stopped-early", work: [`2 × ${j} = ${2 * j}`] },
          ...(n === 2 ? [{ text: "4 lines", value: 4, why: "Two for up and down and two for left and right? The field asks only about its own direction, and there are two answers.", mistake: "any-angle" }] : [{ text: "2 lines, one for up and one for down", value: 2, why: `That is so for j = ½. With j = ${half(j)} there are rungs between the highest and the lowest.`, mistake: "any-angle" }]),
        ],
        solution: ["The force goes with μ_z, the part of the moment along the field.", `For j = ${half(j)} the rungs are ${n <= 5 ? rungs(j).map(half).join(", ") : `${half(j)}, ${half(j - 1)} and so on down to −${half(j)}`}. That makes ${n}.`, "Each rung is pushed by its own amount and makes a line of its own."],
        sense: "It does not matter how the magnet is turned. That is the strangest part of it.",
        proof: () => new Set(rungs(j).map((m) => round(m * 9.27 * 1000, 6))).size,
      };
    },
    (r) => {
      const [atom] = r.pick(LONE), B = r.pick([1, 2, 5, 10]);
      return {
        question: `A narrow beam of ${atom} atoms flies through a magnet with wide flat poles. The field between them is ${B} tesla and the same everywhere. What do you see on the glass plate behind it?`,
        right: ["One line, just where it would be without the magnet", "In an even field the two ends of each little magnet are pushed equally hard, in opposite directions. No atom is moved aside."],
        wrong: [
          ["Two lines, as Stern and Gerlach found", "Their field was uneven. It changed by about 10 tesla in each centimeter, and that is what sorts the atoms.", "field-is-enough"],
          ["One line, shifted toward the stronger pole", "Neither pole is stronger here. And a shift needs a field that changes on the way.", "field-is-enough"],
          ["A wide smear, since the atoms point in all directions", "They have only two values along the field. And in an even field none of them feels a net force anyway.", "any-angle"],
        ],
        solution: ["The force is μ_z times how fast the field grows from place to place.", "Here the field is the same everywhere, so the slope is zero.", "Zero times anything is zero. The atoms have their two levels, but nothing sorts them."],
        sense: "This is just what the middle magnet in Rabi's machine is: strong, even, and without any bending.",
        because: "The energy of an atom is ±μ B. If B is the same everywhere, no place is cheaper than another, so nothing drives it sideways.",
      };
    },
  ],
  2: [
    (r) => {
      const [atom, m] = r.pick(LONE), slope = r.pick([200, 300, 500, 800, 1000]), a = round((9.27 * slope) / m * 100), t = r.pick([50, 80, 100, 120, 200]), s = (a * (t * 1e-6) ** 2) / 2 * 1000;
      if (s < 0.02 || s > 5) return null;
      return either(r, {
        question: `In an uneven field ${an(atom)} atom gets a sideways acceleration of ${num(round(a))} m/s². It is in the field for ${t} millionths of a second. How far sideways has it moved when it comes out, in millimeters?`,
        right: { value: (round(a) * (t * 1e-6) ** 2) / 2 * 1000, why: `½ a t² = ½ × ${num(round(a))} × (${t} × 10⁻⁶)² = ${num((round(a) * (t * 1e-6) ** 2) / 2)} m, which is ${num(s)} mm.` },
        wrong: [
          { value: 2 * s, why: "The ½ is missing. The atom starts with no sideways speed, so on average it moves at only half of the final one.", mistake: "lost-number", work: [`${num(round(a))} × (${t} × 10⁻⁶)² = ${num((2 * s) / 1000)} m`] },
          { value: s / 1000, why: "That is in meters. The question asks for millimeters.", mistake: "unit-slip", work: [`${num(s / 1000)} m`] },
          { value: round(a) * t * 1e-6, why: "That is the sideways speed at the end, in m/s, not the distance.", mistake: "stopped-early", work: [`${num(round(a))} × ${t} × 10⁻⁶ = ${num(round(a) * t * 1e-6)} m/s`] },
        ],
        typed: { unit: "mm", hint: "It starts with no sideways speed: distance = ½ a t². Square the millionths too." },
        solution: ["Sideways the atom starts from rest and speeds up evenly, like something that falls.", `So the distance is ½ a t² = ½ × ${num(round(a))} × (${t} × 10⁻⁶)².`, `(${t} × 10⁻⁶)² = ${num((t * 1e-6) ** 2)}, and that gives ${num(s / 1000)} m.`, `In millimeters it is ${num(s)}.`],
        sense: s < 0.5 ? "Less than half a millimeter. So the slits must be very fine." : "A few tenths of a millimeter to a few millimeters. That can be seen on a plate.",
        proof: () => moving({}, () => [round(a), 0], (b) => b.t > t * 1e-6 - t * 0.5e-9, t * 1e-9).x * 1000,
      });
    },
    (r) => {
      const [atom, m] = r.pick(LONE), slope = r.pick([200, 300, 500, 800, 1000, 1500]), a = (9.27 * slope * 100) / m, v = r.pick([300, 500, 700]);
      return {
        question: `${capital(an(atom))} atom has a mass of ${num(m / 10)} × 10⁻²⁵ kg and a moment of 9.27 × 10⁻²⁴ J/T along the field. It flies at ${v} m/s through a field that grows by ${num(slope)} tesla in each meter. How large is its sideways acceleration?`,
        right: { value: a, why: `The force is 9.27 × 10⁻²⁴ × ${num(slope)} = ${num(9.27e-24 * slope)} N. Divided by ${num(m / 10)} × 10⁻²⁵ kg that is ${num(a)} m/s².` },
        wrong: [
          { value: a * 10, why: "One power of ten slipped when you divided. Take the powers by themselves: the one below the line is taken away.", mistake: "unit-slip", work: [`${num(9.27e-24 * slope)} / (${num(m / 10)} × 10⁻²⁵), read as ${num(a * 10)}`] },
          { value: a / slope, why: "The slope of the field was left out. Without it there is no force at all.", mistake: "field-is-enough", work: [`9.27 × 10⁻²⁴ / (${num(m / 10)} × 10⁻²⁵) = ${num(a / slope)}`] },
          { value: a / 2, why: "The ½ belongs to the distance, ½ a t². The acceleration is force over mass.", mistake: "lost-number", work: [`½ × ${num(a, 4)} = ${num(a / 2)}`] },
        ],
        typed: { unit: "m/s²", hint: "First the force: moment times slope. Then a = F / m." },
        solution: [`Force: μ_z × slope = 9.27 × 10⁻²⁴ × ${num(slope)} = ${num(9.27e-24 * slope)} N.`, `Acceleration: F / m = ${num(9.27e-24 * slope)} / (${num(m / 10)} × 10⁻²⁵).`, `That is ${num(a)} m/s², up or down, depending on how the spin stands.`],
        sense: `That is ${num(a / 9.8, 2)} times the pull of gravity. And still the atom moves aside only a little, because it has flown through so soon.`,
        proof: () => { const down = (z: number) => -9.27e-24 * slope * z, step = 1e-6; return (down(0) - down(step)) / step / (m * 1e-26); },
      };
    },
    (r) => {
      const [atom] = r.pick(LONE), [first, second] = r.pick([["up", "on its side"], ["down", "on its side"], ["up", "by 45°"], ["down", "by 60°"]] as const);
      return {
        question: `A beam of ${atom} atoms is split into two lines by an uneven field. You let only the atoms of the "${first}" line fly on into a second such magnet, turned ${second}. What comes out of it?`,
        right: ["Two lines again, along the new direction", "Asked about a new direction, each atom again gives one of only two answers."],
        wrong: [
          ["One line, because these atoms are already sorted", "They are sorted along the old direction. The second magnet asks about another one, and there each atom can still go either way.", "any-angle"],
          ["A smear, because they now stand at an angle", "An ordinary arrow would do that. An atom with j = ½ has only two values along any direction.", "any-angle"],
          ["Nothing, because the first magnet has used up their magnetism", "Flying through a field takes nothing away. The atoms are as good magnets as before.", "used-up"],
        ],
        solution: [`Behind the first magnet all these atoms are "${first}" along the first direction.`, "The second field points another way and sorts by μ along that new direction.", "For j = ½ there are two values along every direction, so again two lines appear."],
        sense: `If the second magnet stood like the first, all of them would go "${first}" again. One line, and it would be the same one.`,
        because: "The two lines are not two kinds of atoms. One kind alone, sent through a turned magnet, still splits.",
      };
    },
    (r) => {
      const [atom, j] = r.pick(BEAMS.filter((b) => Number.isInteger(b[1]))), top = r.pick([0.3, 0.6, 0.9, 1.2, 1.8, 2.4, 3]), m = r.pick(rungs(j).filter((x) => Math.abs(x) < j && x !== 0)), s = (top * m) / j;
      return either(r, {
        question: `${capital(atom)} atoms, j = ${j}, are sorted by an uneven field. The line of the highest rung, ${j}, lies ${top} mm above the middle. How far from the middle is the line of the atoms on the rung ${half(m)}? Above is plus.`,
        right: { value: s, why: `The push goes evenly with the rung: ${top} × ${m < 0 ? `(${num(m)})` : m} / ${j} = ${num(s)} mm.` },
        wrong: [
          { value: -s, why: "The size is right. Look at the sign of the rung: does the atom go the same way as the highest one, or the other way?", mistake: "lost-number", work: [`${num(-s)} mm`] },
          { value: Math.sign(s) * top, why: "You sent it to the outermost line. Only the highest and the lowest rung go that far. There are lines between.", mistake: "all-line-up", work: [`Up or down: ${num(Math.sign(s) * top)} mm`] },
          { value: top * m, why: `The ${top} mm belong to the rung ${j}, not to one step.`, mistake: "stopped-early", work: [`${top} × ${m < 0 ? `(${num(m)})` : m} = ${num(top * m)}`] },
        ],
        typed: { unit: "mm", hint: "The force goes with μ_z, and that goes with the rung. How far apart are neighboring lines?" },
        solution: [`From the middle to the top line there are ${j} equal steps, one for each rung.`, `So neighboring lines are ${top} / ${j} = ${num(top / j)} mm apart.`, `The rung ${half(m)} lies ${num(top / j)} × ${m < 0 ? `(${num(m)})` : m} = ${num(s)} mm from the middle.`],
        sense: "The lines are evenly spaced, and with a whole j one of them goes straight on.",
        proof: () => { const all = rungs(j), gap = (2 * top) / (all.length - 1); return top - all.indexOf(m) * gap; },
      });
    },
  ],
  3: [
    (r) => {
      const [atom, m] = r.pick(LONE), slope = r.pick([300, 500, 800, 1000]), v = r.pick([400, 500, 600, 700, 800]), long = r.pick([3, 4, 5, 6]), after = r.pick([10, 20, 30, 50]), a = round((9.27 * slope * 100) / m), t1 = long / 100 / v, t2 = after / 100 / v, one = (a * t1 * t1) / 2 + a * t1 * t2, both = 2 * one * 1000;
      if (both < 0.1 || both > 25) return null;
      return {
        question: `${capital(atom)} atoms fly at ${v} m/s through ${long} cm of an uneven field and then ${after} cm through empty space to a plate. In the field they get a sideways acceleration of ${num(round(a))} m/s², half of them up and half of them down. How far apart are the two lines on the plate, in millimeters?`,
        right: { value: both * (round(a) / a), why: `In the field each atom moves ${num((a * t1 * t1) / 2 * 1000)} mm aside, and then it drifts another ${num(a * t1 * t2 * 1000)} mm. Two lines, one each way: ${num(both)} mm.` },
        wrong: [
          { value: both / 2, why: "That is how far one line lies from the middle. The other one lies as far on the other side.", mistake: "stopped-early", work: [`${num((a * t1 * t1) / 2 * 1000, 4)} + ${num(a * t1 * t2 * 1000, 4)} = ${num(both / 2, 4)} mm`] },
          { value: a * t1 * t1 * 1000, why: "You stopped at the end of the magnet. The atoms keep their sideways speed and drift on, all the way to the plate.", mistake: "one-change-only", work: [`2 × ½ a t² = ${num(a * t1 * t1 * 1000)} mm`] },
          { value: a * (t1 + t2) ** 2 * 1000, why: "You let the push go on all the way to the plate. Outside the magnet nothing pushes any more. The atoms drift at a steady speed.", mistake: "one-change-only", work: [`2 × ½ × ${num(a)} × (${num(t1 + t2)})² = ${num(a * (t1 + t2) ** 2)} m`, `In millimeters ${num(a * (t1 + t2) ** 2 * 1000)}`] },
        ],
        typed: { unit: "mm", hint: "Two parts: ½ a t² in the field, then sideways speed times time on the way to the plate. And there are two lines." },
        solution: [`In the field: t = ${long / 100} / ${v} = ${num(t1)} s. Each atom moves ½ a t² = ${num((a * t1 * t1) / 2 * 1000)} mm aside and ends with the sideways speed a t = ${num(a * t1)} m/s.`, `Behind the magnet: no push any more. The way takes ${after / 100} / ${v} = ${num(t2)} s, and the atom drifts ${num(a * t1)} × ${num(t2)} = ${num(a * t1 * t2)} m, or ${num(a * t1 * t2 * 1000)} mm.`, `Together ${num(both / 2, 4)} mm to one side.`, `The other line lies as far on the other side, so they are ${num(both)} mm apart.`],
        sense: "Most of the way aside is made after the magnet, in the free flight. That is why the plate stands far back.",
        proof: () => { const end = moving({ vx: v }, (b) => [0, b.x < long / 100 ? round(a) : 0], (b) => b.x >= (long + after) / 100, t1 / 4000); return 2 * end.y * 1000; },
      };
    },
    (r) => {
      // Silver flies off at some 1,000 to 1,500 K. Copper and gold need more.
      const atom = r.pick(["silver", "silver", "copper", "gold"]), ovens: [number, number][] = atom === "silver" ? [[1000, 1250], [1200, 1500], [1300, 1000], [1000, 1500], [1500, 1000], [1400, 1120], [1100, 1375]] : [[1500, 1800], [1800, 1350], [1400, 1750], [1600, 1280], [1400, 1960]], [T1, T2] = r.pick(ovens), d = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), now = (d * T1) / T2, hot = T2 > T1;
      return either(r, {
        question: `In a sorting magnet the two lines of ${atom} are ${d} mm apart. The oven was at ${num(T1)} K. Now it is set to ${num(T2)} K. The energy of motion of the atoms goes evenly with this temperature. How far apart are the lines now?`,
        right: { value: now, why: `The way aside goes as t², so as one over v², and v² goes with the temperature: ${d} × ${num(T1)} / ${num(T2)} = ${num(now)} mm.` },
        wrong: [
          { value: (d * T2) / T1, why: `Turned over. ${hot ? "Hotter atoms are faster, so they are in the field for a shorter time" : "Cooler atoms are slower, so they are in the field for a longer time"}.`, mistake: "turned-over", work: [`${d} × ${num(T2)} / ${num(T1)} = ${num((d * T2) / T1)}`] },
          { value: d * Math.sqrt(T1 / T2), why: "The time goes as one over the speed, and that is the root. But the way aside goes with the square of the time.", mistake: "stopped-early", work: [`${d} × √(${num(T1)} / ${num(T2)}) = ${num(d * Math.sqrt(T1 / T2))}`] },
          { value: d * (T1 / T2) ** 2, why: "One square too many. v² goes with the temperature, not v.", mistake: "turned-over", work: [`${d} × (${num(T1)} / ${num(T2)})² = ${num(d * (T1 / T2) ** 2)}`] },
        ],
        typed: { unit: "mm", hint: "How does the speed change with the temperature? How does the time in the field change with the speed? And the way aside with the time?" },
        solution: ["The force on an atom does not depend on how fast it flies. So the acceleration is the same.", "The time in the field, and on the way to the plate, goes as one over the speed. The way aside goes with the square of the time, so as one over v².", "The energy ½ m v² goes with the temperature, so v² does too.", `The distance changes by ${num(T1)} / ${num(T2)}: ${d} × ${num(T1 / T2)} = ${num(now)} mm.`],
        sense: hot ? "Hotter atoms rush by, and the magnet can hardly move them aside." : "Slower atoms feel the magnet for longer, so the lines move apart. But a cooler oven gives fewer atoms.",
        proof: () => { const aside = (T: number) => moving({ vx: Math.sqrt(T) }, () => [0, 1], (b) => b.x >= 1, 2e-6 * 40).y; return (d * aside(T2)) / aside(T1); },
      });
    },
    (r) => {
      const [atom, m] = r.pick(LONE), v = r.pick([400, 500, 600, 700]), long = r.pick([3, 4, 5, 8, 10]), gap = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1]), t = long / 100 / v, a = (gap / 1000) / (t * t), slope = (a * m * 1e-26) / 9.27e-24;
      if (slope < 50 || slope > 3000) return null;
      return {
        question: `You want to sort ${atom} atoms (${num(m / 10)} × 10⁻²⁵ kg, moment ±9.27 × 10⁻²⁴ J/T along the field) that fly at ${v} m/s. Right at the end of a magnet ${long} cm long the two lines must be ${gap} mm apart. By how many tesla per meter must the field change across the beam?`,
        right: { value: slope, why: `Each line moves ${num(gap / 2)} mm in ${num(t)} s, so a = ${num(a)} m/s². The force m a is ${num(a * m * 1e-26)} N, and divided by the moment that is ${num(slope)} T/m.` },
        wrong: [
          { value: 2 * slope, why: `Each line has to move only half of the ${gap} mm, because the other one moves the other way.`, mistake: "stopped-early", work: [`a = 2 × ${gap} × 10⁻³ / t² = ${num(2 * a)}`, `That gives ${num(2 * slope)} T/m`] },
          { value: slope / 2, why: "The ½ of the rule was lost: s = ½ a t² gives a = 2 s / t².", mistake: "lost-number", work: [`a = ${num(gap / 2)} × 10⁻³ / t² = ${num(a / 2)}`, `That gives ${num(slope / 2)} T/m`] },
          { value: slope / 100, why: "That is tesla per centimeter. The question asks for each meter.", mistake: "unit-slip", work: [`${num(slope / 100)} T/cm`] },
        ],
        typed: { unit: "T/m", hint: "Work backward: from the way to the acceleration, from there to the force, from there to the slope." },
        solution: [`Each line has to move ${num(gap / 2)} mm aside in the time t = ${long / 100} / ${v} = ${num(t)} s.`, `From s = ½ a t² follows a = 2 s / t² = ${num(a)} m/s².`, `The force is m a = ${num(m / 10)} × 10⁻²⁵ × ${num(a)} = ${num(a * m * 1e-26)} N.`, `It must be moment times slope, so the slope is ${num(a * m * 1e-26)} / (9.27 × 10⁻²⁴) = ${num(slope)} T/m.`],
        sense: slope > 1000 ? `That is ${num(slope / 100, 2)} tesla in each centimeter, even steeper than Stern and Gerlach had it. A longer magnet or slower atoms would help.` : `That is ${num(slope / 100, 2)} tesla in each centimeter. Stern and Gerlach had about 10.`,
        proof: () => solve((q) => 2 * moving({ vx: v }, () => [0, (9.27e-24 * q) / (m * 1e-26)], (b) => b.x >= long / 100 * (1 - 1e-9), t / 1000).y * 1000 - gap, 1, 10000),
      };
    },
  ],
};

/* ---------- 2. The one frequency that flips ---------- */

/** Nuclei with two levels: million swings a second for each tesla, and the measured moment along the field in units of 10⁻²⁶ J/T. */
const PAIRS = [["hydrogen", 42.6, 1.4106], ["fluorine", 40.1, 1.3278], ["phosphorus", 17.2, 0.5716], ["carbon-13", 10.7, 0.3548], ["silicon-29", 8.46, 0.2805], ["xenon-129", 11.8, 0.3929]] as const;
/** Nuclei with more levels: name, j, and million swings a second for one step in each tesla. */
const LADDERS = [["sodium", 1.5, 11.3], ["lithium-7", 1.5, 16.5], ["aluminum", 2.5, 11.1], ["copper-63", 1.5, 11.3], ["boron-11", 1.5, 13.7], ["cobalt-59", 3.5, 10.1], ["iodine-127", 2.5, 8.58]] as const;
/** Where a swinging push flips a two-way magnet best: tries frequencies around the step and takes the one with the most flips (Rabi's formula). */
function dip(mu: number, field: number): number {
  const place = (2 * mu * field) / PLANCK, width = place / 50;
  let best = 0, most = -1;
  for (let i = -300; i <= 300; i++) {
    const f = place * 1.03 + (i * place) / 5000, off = (f - place) / width, flips = Math.sin((PI / 2) * Math.sqrt(1 + off * off)) ** 2 / (1 + off * off);
    if (flips > most) { most = flips; best = f; }
  }
  return best;
}

const flipping = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2), [name, per, mu] = r.pick(PAIRS), B = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.5, 0.8, 1.5, 2]), f = per * B;
    if (kind === 0) return either(r, {
      question: `A beam of molecules flies through Rabi's three magnets. The middle one has a steady field of ${B} tesla. The nuclei of ${name} flip at ${per} million swings a second in each tesla. At what frequency of the small field does the count drop?`,
      right: { value: f, why: `The step goes evenly with the steady field: ${per} × ${B} = ${num(f)} MHz.` },
      wrong: [
        { value: per / B, why: "Turned over. A stronger steady field makes the step larger, and the frequency higher.", mistake: "turned-over", work: [`${per} / ${B} = ${num(per / B)}`] },
        { value: per, why: "That is the frequency in 1 tesla.", mistake: "stopped-early" },
        { value: 28000 * B, why: "That is for the spin of an electron. A nucleus is a far weaker magnet.", mistake: "wrong-particle", work: [`28,000 × ${B} = ${num(28000 * B)}`] },
        { value: 2 * f, why: "The 2 of the step is already in the frequency for each tesla.", mistake: "lost-number", work: [`2 × ${per} × ${B} = ${num(2 * f)}`] },
      ],
      typed: { unit: "MHz", hint: "How does the step between the two levels go with the steady field?" },
      solution: ["The atoms flip when h f is as large as the step between the two levels, and the step goes evenly with the steady field.", `In 1 tesla ${name} nuclei need ${per} MHz.`, `In ${B} tesla it is ${per} × ${B} = ${num(f)} MHz.`],
      sense: "Only the steady field and the kind of nucleus decide this. The small field has no say in it.",
      proof: () => dip(mu * 1e-26, B) / 1e6,
    });
    if (kind === 1) return either(r, {
      question: `Nuclei of ${name} flip at ${per} million swings a second in each tesla. In a magnet whose field you do not know, the dip is found at ${num(f)} MHz. How strong is the field?`,
      right: { value: B, why: `${num(f)} / ${per} = ${B} T.` },
      wrong: [
        { value: per / f, why: "Turned over. A higher frequency means a stronger field.", mistake: "turned-over", work: [`${per} / ${num(f)} = ${num(per / f)}`] },
        { value: B / 2, why: "The 2 for the way from down to up is already in the number for each tesla.", mistake: "lost-number", work: [`${num(f)} / (2 × ${per}) = ${num(B / 2)}`] },
        { value: f / 28, why: "28 belongs to electrons, and there it is billions, not millions.", mistake: "wrong-particle", work: [`${num(f)} / 28 = ${num(f / 28)}`] },
      ],
      typed: { unit: "T", hint: "How many times the frequency for 1 tesla is it?" },
      solution: ["The frequency of the dip goes evenly with the steady field.", `In 1 tesla it would be ${per} MHz. It is ${num(f)}, so the field is ${num(f)} / ${per} = ${B} T.`],
      sense: "A bottle of water and a radio make a very exact meter for magnetic fields in this way.",
      proof: () => solve((b) => (2 * mu * 1e-26 * b) / PLANCK - f * 1e6, 0, 20),
    });
    const [sub, k] = r.pick([["cut to a half", 0.5], ["doubled", 2], ["made three times as strong", 3], ["made five times as strong", 5]] as const);
    return {
      question: `Nuclei of ${name} in a steady field of ${B} tesla have their dip at ${num(f)} MHz. The small swinging field is ${sub}, and nothing else is changed. Where is the dip now?`,
      right: { text: `Still at ${num(f)} MHz`, value: f, why: "The place of the dip belongs to the step between the levels, and only the steady field sets that." },
      wrong: [
        { text: `At ${num(f * k)} MHz`, value: f * k, why: "The small field does not make the step. It only pushes the atoms over it.", mistake: "stronger-is-faster" },
        { text: "Nowhere special. The atoms flip at every frequency", value: "every", why: "The small field is still far weaker than the steady one. Away from the right rhythm its pushes help and hinder in turn, and hardly anything flips.", mistake: "stronger-is-faster" },
        { text: `At ${num(f + f * k)} MHz`, value: f + f * k, why: "The two fields do not add up here. The small one points sideways and swings back and forth.", mistake: "stronger-is-faster" },
      ],
      solution: ["The photon must bring just the step, h f = 2 μ B. The B in it is the steady field.", "The small field has no part in the size of the step.", "It decides how quickly the atoms flip, and how sharp the dip is. The place stays."],
      sense: "With a weaker small field and more time the dip gets narrower, and its place can be read off more exactly.",
      proof: () => round(dip(mu * 1e-26, B) / 1e6, 4),
    };
  }
  if (level === 2) {
    const [name, per, mu] = r.pick(PAIRS), kind = r.int(0, 1), B = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 3]), f = round(per * B, 4);
    if (kind === 0) return either(r, {
      question: `Nuclei of ${name} have two levels, ±μ B. In ${B} tesla they flip at ${num(f)} million swings a second. With h = 6.63 × 10⁻³⁴ J·s, how strong is their magnet μ?`,
      right: { value: (0.0663 * f) / (2 * B), why: `μ = h f / (2 B) = 6.63 × ${num(f)} / (2 × ${B}) = ${num((6.63 * f) / (2 * B))}, with −34 + 6 = −28 as the power of ten.` },
      wrong: [
        { value: (0.0663 * f) / B, why: "The step goes from −μ B up to +μ B. That is twice μ B, so divide by 2.", mistake: "lost-number", work: [`6.63 × ${num(f)} / ${B} = ${num((6.63 * f) / B)}, times 10⁻²⁸`] },
        { value: (6.63 * f) / (2 * B), why: `The digits are right. ${num((6.63 * f) / (2 * B))} × 10⁻²⁸ is ${num((0.0663 * f) / (2 * B))} × 10⁻²⁶.`, mistake: "unit-slip", work: [`${num((6.63 * f) / (2 * B))} × 10⁻²⁸`] },
        { value: (0.0663 * f * B) / 2, why: "You multiplied by the field. A strong field gives a large step even to a weak magnet, so B has to be divided out.", mistake: "turned-over", work: [`6.63 × ${num(f)} × ${B} / 2 = ${num((6.63 * f * B) / 2)}, times 10⁻²⁸`] },
        { value: (0.0663 * f) / 2, why: `That would be for 1 tesla.`, mistake: "stopped-early", work: [`6.63 × ${num(f)} / 2 = ${num((6.63 * f) / 2)}, times 10⁻²⁸`] },
      ],
      typed: { unit: "J/T", hint: "h f = 2 μ B. Solve for μ, and give the powers of ten a line of their own." },
      solution: ["The photon brings the whole step, from −μ B to +μ B: h f = 2 μ B.", `So μ = h f / (2 B). Digits: 6.63 × ${num(f)} / (2 × ${B}) = ${num((6.63 * f) / (2 * B))}.`, `Powers of ten: −34 + 6 = −28. So μ = ${num((0.0663 * f) / (2 * B))} × 10⁻²⁶ J/T.`],
      sense: "One Bohr magneton is 927 of these units. The magnets of nuclei are far weaker than those of atoms.",
      proof: () => solve((m) => dip(m * 1e-26, B) / 1e6 - f, 0.01, 10),
    }, -26);
    return either(r, {
      question: `A nucleus of ${name} is a magnet of ${round(mu, 3)} × 10⁻²⁶ J/T, up or down. What frequency flips it in ${B} tesla? Take h = 6.63 × 10⁻³⁴ J·s.`,
      right: { value: (2 * round(mu, 3) * B * 100) / 6.63, why: `f = 2 μ B / h = 2 × ${round(mu, 3)} × ${B} / 6.63 = ${num((2 * round(mu, 3) * B) / 6.63)}, times 10⁸ swings a second.` },
      wrong: [
        { value: (round(mu, 3) * B * 100) / 6.63, why: "That is from the middle to the upper level. The atom starts below, so the step is twice as large.", mistake: "lost-number", work: [`${round(mu, 3)} × ${B} / 6.63 = ${num((round(mu, 3) * B) / 6.63)}`] },
        { value: (2 * round(mu, 3) * 100) / 6.63 / B, why: "The field went to the wrong side. A stronger field makes a larger step.", mistake: "turned-over", work: [`2 × ${round(mu, 3)} / (6.63 × ${B}) = ${num((2 * round(mu, 3)) / 6.63 / B)}`] },
        { value: (4 * PI * round(mu, 3) * B * 100) / 6.63, why: "A 2π too many. With h you get swings a second. The 2π belongs to ħ and radians.", mistake: "lost-number", work: [`2π × ${num((2 * round(mu, 3) * B * 100) / 6.63)} = ${num((4 * PI * round(mu, 3) * B * 100) / 6.63)}`] },
      ],
      typed: { unit: "MHz", hint: "h f = 2 μ B. The powers of ten are −26 + 34 = 8, and a million is 10⁶." },
      solution: ["To flip it, a photon must bring the step from −μ B to +μ B: h f = 2 μ B.", `Digits: 2 × ${round(mu, 3)} × ${B} / 6.63 = ${num((2 * round(mu, 3) * B) / 6.63)}. Powers of ten: −26 + 34 = 8.`, `f = ${num((2 * round(mu, 3) * B) / 6.63)} × 10⁸ a second, or ${num((2 * round(mu, 3) * B * 100) / 6.63)} MHz.`],
      sense: "A radio frequency, as for all nuclei in magnets that one can build.",
      proof: () => dip(round(mu, 3) * 1e-26, B) * (PLANCK / 6.63e-34) / 1e6,
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [name, j, per] = r.pick(LADDERS), B = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2]), f = round(per * B), top = (j * 0.0663 * f) / B;
    return {
      question: `A nucleus of ${name} has j = ${half(j)}, so ${2 * j + 1} levels, evenly spaced from −μ B to +μ B. A photon can lift it by one step at a time. In ${B} tesla the dip is at ${num(f)} MHz. How strong is the magnet μ of this nucleus on its highest rung, in units of 10⁻²⁶ J/T? Take h = 6.63 × 10⁻³⁴ J·s.`,
      right: { value: top, why: `One step is h f = ${num(6.63 * f)} × 10⁻²⁸ J. There are ${2 * j} steps from −μ B to +μ B, so μ B is ${j} steps, and μ = ${num(top)} × 10⁻²⁶ J/T.` },
      wrong: [
        { value: top / (2 * j), why: "You used h f = 2 μ B. That is for two levels, where one step is the whole ladder. Here one step is only a part of it.", mistake: "lost-number", work: [`h f / (2 B) = ${num((0.0663 * f) / (2 * B))}`] },
        { value: 2 * top, why: "The whole ladder, from −μ B to +μ B, is 2 μ B and not μ B.", mistake: "lost-number", work: [`${2 * j} steps / B = ${num(2 * top)}`] },
        { value: ((2 * j + 1) * 0.0663 * f) / (2 * B), why: `There are ${2 * j + 1} levels, but only ${2 * j} steps between them.`, mistake: "stopped-early", work: [`${2 * j + 1} × h f / (2 B) = ${num(((2 * j + 1) * 0.0663 * f) / (2 * B))}`] },
      ],
      typed: { unit: "× 10⁻²⁶ J/T", hint: "How many steps are there from the bottom to the top? And how large is the whole ladder, in terms of μ B?" },
      solution: [`One step is h f = 6.63 × 10⁻³⁴ × ${num(f)} × 10⁶ = ${num(6.63 * f)} × 10⁻²⁸ J.`, `The ladder has ${2 * j + 1} levels and so ${2 * j} steps. All of it is 2 μ B.`, `2 μ B = ${2 * j} × ${num(6.63 * f)} × 10⁻²⁸ J, so μ = ${num((2 * j * 6.63 * f) / (2 * B))} × 10⁻²⁸ J/T.`, `That is ${num(top)} × 10⁻²⁶ J/T.`],
      sense: "With j = ½ there would be only one step, and the rule would be the one from the lesson.",
      proof: () => solve((m) => { const levels = rungs(j).map((x) => (-m * 1e-26 * B * x) / j).toSorted((a, b) => a - b); return (levels[1] - levels[0]) / 6.63e-34 / 1e6 - f; }, 0.01, 50),
    };
  }
  if (kind === 1) {
    const small = r.pick([2, 5, 10, 15, 20, 25]), B = r.pick([1.5, 3, 7]), quarter = r.chance(0.5), t = (quarter ? 0.25 : 0.5) / (42.6 * small) * 1e6 / 1000;
    return {
      question: `In ${B} tesla a radio pulse at 42.6 × ${B} = ${num(42.6 * B)} MHz acts on the protons of a sample. Look at it from a carousel that circles along with the protons. There the steady field is gone, and the small field of the pulse stands still, ${small} millionths of a tesla, sideways. How long must the pulse last to tip the protons ${quarter ? "by a quarter turn, from upright to sideways" : "all the way over, by half a turn"}, in milliseconds?`,
      right: { value: t, why: `Around the small field they circle 42.6 × ${small} = ${num(42.6 * small)} times a second. ${quarter ? "A quarter" : "Half a"} turn takes ${quarter ? "¼" : "½"} / ${num(42.6 * small)} s = ${num(t)} ms.` },
      wrong: [
        { value: t * (quarter ? 4 : 2), why: "That is a whole turn. After it the protons stand as before.", mistake: "stopped-early", work: [`1 / ${num(42.6 * small)} s = ${num(1000 / (42.6 * small))} ms`] },
        { value: (quarter ? 0.25 : 0.5) / (42.6e6 * B) * 1000, why: `You used the steady field of ${B} tesla. It makes the protons circle, but seen from the carousel only the small field is left to tip them.`, mistake: "field-is-enough", work: [`${quarter ? "¼" : "½"} / (${num(42.6 * B)} × 10⁶) s = ${num(((quarter ? 0.25 : 0.5) / (42.6e6 * B)) * 1000)} ms`] },
        { value: t / TURN, why: "A 2π too many. The 42.6 million counts whole turns.", mistake: "lost-number", work: [`${num(t)} / (2π) = ${num(t / TURN)}`] },
      ],
      typed: { unit: "ms", hint: "A proton circles 42.6 million times a second in each tesla. That holds for the small field as well, seen from the carousel." },
      solution: ["Seen from the carousel only the small sideways field is left. The protons circle around it, as around any field.", `Their rate is 42.6 × 10⁶ × ${small} × 10⁻⁶ = ${num(42.6 * small)} turns a second.`, `${quarter ? "A quarter of a turn" : "Half a turn"} takes ${quarter ? "0.25" : "0.5"} / ${num(42.6 * small)} = ${num(t / 1000)} s, or ${num(t)} ms.`],
      sense: "A field thousands of times weaker than the steady one turns the protons over, because it comes in the right rhythm in every single turn.",
      proof: () => { let angle = 0, time = 0; const rate = (2 * PROTON_MU * small * 1e-6) / PLANCK, dt = t / 1000 / 2000; while (angle < (quarter ? 0.25 : 0.5) && time < 1) { angle += rate * dt; time += dt; } return time * 1000; },
    };
  }
  const B = r.pick([0.34, 0.35, 0.5, 1, 1.2, 3.4]), swap = r.chance(0.5), eF = 28 * B, want = r.pick([0.5, 1, 1.5, 3, 7]);
  return swap ? {
    question: `A photon that just flips the spin of an electron in ${B} tesla would flip a proton only in a much stronger field. How strong would it have to be? An electron spin takes 28 GHz in each tesla, a proton 42.6 MHz.`,
    right: { value: (eF * 1000) / 42.6, why: `The photon has 28 × ${B} = ${num(eF)} GHz, or ${num(eF * 1000)} MHz. Divided by 42.6 MHz for each tesla that is ${num((eF * 1000) / 42.6)} T.` },
    wrong: [
      { value: eF / 42.6, why: "A billion is a thousand millions. Turn the gigahertz into megahertz first.", mistake: "unit-slip", work: [`${num(eF)} / 42.6 = ${num(eF / 42.6)}`] },
      { value: 28000 / 42.6, why: `That is how many times stronger the electron is as a magnet. The field has to be that many times ${B} tesla.`, mistake: "stopped-early", work: [`28,000 / 42.6 = ${num(28000 / 42.6)}`] },
      { value: (B * 42.6) / 28000, why: "Turned over. The proton is the weaker magnet, so it needs the stronger field.", mistake: "turned-over", work: [`${B} × 42.6 / 28,000 = ${num((B * 42.6) / 28000)}`] },
    ],
    typed: { unit: "T", hint: "The photon is the same in both cases. What is its frequency?" },
    solution: [`The photon has 28 × ${B} = ${num(eF)} GHz. That is ${num(eF * 1000)} MHz.`, "The same photon must bring the step of the proton: 42.6 MHz for each tesla.", `So B = ${num(eF * 1000)} / 42.6 = ${num((eF * 1000) / 42.6)} T.`],
    sense: "No steady magnet on Earth is that strong. That is why electrons are flipped with microwaves and protons with radio waves.",
    proof: () => (EXACT_MUB * B) / PROTON_MU,
  } : {
    question: `Someone finds that a sample swallows radio waves of ${num(42.6 * want)} MHz in a scanner of ${want} tesla. The same transmitter is now used on the spins of electrons, which take 28 GHz in each tesla. In what field, in thousandths of a tesla, do they flip?`,
    right: { value: (42.6 * want) / 28, why: `${num(42.6 * want)} MHz is ${num((42.6 * want) / 1000)} GHz. Divided by 28 GHz for each tesla that is ${num((42.6 * want) / 28000)} T, or ${num((42.6 * want) / 28)} thousandths.` },
    wrong: [
      { value: want * 1000, why: "That is the field for protons. An electron spin is a magnet 658 times as strong and needs far less field.", mistake: "wrong-particle", work: [`${want} T`] },
      { value: (28 / (42.6 * want)) * 1000, why: "Turned over. Low frequency means a weak field.", mistake: "turned-over", work: [`28 / ${num(42.6 * want)} = ${num(28 / (42.6 * want))}`] },
      { value: (42.6 * want) / 56, why: "The 2 for the way from down to up is already in the 28 GHz for each tesla.", mistake: "lost-number", work: [`${num(42.6 * want)} / 56 = ${num((42.6 * want) / 56)}`] },
    ],
    typed: { unit: "thousandths of a tesla", hint: "The photon stays the same. How large is its frequency in gigahertz?" },
    solution: [`The photon has ${num(42.6 * want)} MHz, that is ${num((42.6 * want) / 1000)} GHz.`, "An electron spin needs 28 GHz for each tesla.", `B = ${num((42.6 * want) / 1000)} / 28 = ${num((42.6 * want) / 28000)} T, or ${num((42.6 * want) / 28)} thousandths of a tesla.`],
    sense: "A coil on a table can make such a field.",
    proof: () => ((PROTON_MU * want) / EXACT_MUB) * 1000,
  };
};

/* ---------- 3. Field against heat ---------- */

const CROWD = ["the copper atoms of a blue salt", "the unpaired electrons of a crystal", "a layer of free electron spins", "the magnetic atoms of a cooling salt"] as const;

const contest = (r: Random, level: Level): Made | null => {
  const what = r.pick(CROWD);
  if (level === 1) {
    const kind = r.int(0, 2), T = r.pick([1, 2, 4, 10, 20, 77, 100, 300]), B = r.pick([0.5, 1, 2, 3, 5, 8]), x = (X * B) / T;
    if (kind === 0) return either(r, {
      question: `For electron spins x = μ B/kT = 0.672 × B/T. How large is x for ${what} in ${B} tesla at ${T} K?`,
      right: { value: x, why: `0.672 × ${B} / ${T} = ${num(x)}.` },
      wrong: [
        { value: (X * T) / B, why: "Turned over. More heat must make x smaller, because heat works against the field.", mistake: "turned-over", work: [`0.672 × ${T} / ${B} = ${num((X * T) / B)}`] },
        { value: X / T, why: `That is for 1 tesla. The field is ${B < 1 ? "weaker" : "stronger"}.`, mistake: "one-change-only", work: [`0.672 / ${T} = ${num(X / T)}`] },
        { value: X * B, why: `That is for 1 K. The temperature is ${T} K.`, mistake: "one-change-only", work: [`0.672 × ${B} = ${num(X * B)}`] },
        { value: 2 * x, why: "The step between the two levels is 2 μ B, that is true. But x is made with μ B alone.", mistake: "lost-number", work: [`2 × ${num(x)} = ${num(2 * x)}`] },
      ],
      typed: { unit: "", hint: "Field above the line, temperature below." },
      solution: ["x compares the energy of the magnet in the field, μ B, with the energy of heat, kT.", `For electron spins that is 0.672 × B/T = 0.672 × ${B} / ${T} = ${num(x)}.`],
      sense: x < 0.1 ? "Much less than 1. Heat wins easily, and only a small part is lined up." : x > 1 ? "More than 1. The field wins, and most of them line up." : "The two are nearly a match for each other.",
      proof: () => (EXACT_MUB * B) / (BOLTZMANN * T),
    });
    if (kind === 1) {
      const y = r.pick([0.1, 0.2, 0.3, 0.5, 0.8, 1, 1.5]), ratio = Math.exp(2 * y);
      return {
        question: `For ${what} x = μ B/kT is ${y}. How many of them stand along the field for each one that stands against it?`,
        right: { value: ratio, why: `Along goes as e^x and against as e^(−x). The ratio is e^(${num(2 * y)}) = ${num(ratio)}.` },
        wrong: [
          { value: Math.exp(y), why: "That compares the lower level with the middle. From the lower to the upper level the step is twice as large, so 2x stands in the exponent.", mistake: "lost-number", work: [`e^(${y}) = ${num(Math.exp(y))}`] },
          { value: Math.tanh(y), why: "That is what is left over: along minus against, divided by all. The question asks for the ratio of the two.", mistake: "share-for-net", work: [`tanh ${y} = ${num(Math.tanh(y))}`] },
          { value: 1 / ratio, why: "Turned over. Along the field the energy is lower, so more of them stand there.", mistake: "turned-over", work: [`e^(−${num(2 * y)}) = ${num(1 / ratio)}`] },
          { value: 1 + 2 * y, why: "That is good only for a small x.", mistake: "straight-on", work: [`1 + 2 × ${y} = ${num(1 + 2 * y)}`] },
        ],
        typed: { unit: "", hint: "Each number goes as e^(−energy/kT). The energies are −μ B and +μ B." },
        solution: ["By Boltzmann's rule the number in a level goes as e^(−energy/kT).", `Along the field that is e^x, against it e^(−x). With x = ${y} they are ${num(Math.exp(y))} and ${num(Math.exp(-y))}.`, `The ratio is ${num(Math.exp(y))} / ${num(Math.exp(-y))} = ${num(ratio)}.`],
        sense: "Without a field x is 0, and the ratio is 1. That fits.",
        proof: () => { const left = settle(y); return (1 + left) / (1 - left); },
      };
    }
    const along = r.int(51, 95), all = r.pick([100, 1000, 10000]), up = (along * all) / 100, net = 2 * along - 100;
    return either(r, {
      question: `Of ${num(all)} magnets in ${/salt/.test(what) ? "a salt" : "a crystal"}, ${num(up)} point along the field and ${num(all - up)} against it. What percentage of the full magnetization is that?`,
      right: { value: net, why: `${num(all - up)} against cancel ${num(all - up)} along. Left are ${num(2 * up - all)} out of ${num(all)}, or ${net} percent.` },
      wrong: [
        { value: along, why: "That is the share along the field. Those against it cancel a part of them.", mistake: "share-for-net", work: [`${num(up)} / ${num(all)} = ${along} percent`] },
        { value: (100 * (2 * up - all)) / up, why: `You divided by those along the field only. The full amount is all ${num(all)} of them.`, mistake: "share-for-net", work: [`${num(2 * up - all)} / ${num(up)} = ${num((100 * (2 * up - all)) / up)} percent`] },
        { value: 100 - along, why: "That is the share against the field.", mistake: "share-for-net", work: [`${num(all - up)} / ${num(all)} = ${100 - along} percent`] },
      ],
      typed: { unit: "%", hint: "Each one against cancels one along. How many are left over, out of all?" },
      solution: [`Each magnet against the field cancels one along it: ${num(up)} − ${num(all - up)} = ${num(2 * up - all)} are left over.`, `The full amount would be all ${num(all)}. So it is ${num(2 * up - all)} / ${num(all)} = ${net} percent.`],
      sense: "With 50 along and 50 against it would be zero, and with all along it would be 100 percent.",
      proof: () => { let sum = 0; for (let i = 0; i < 100; i++) sum += i < along ? 1 : -1; return sum; },
    });
  }
  if (level === 2) {
    const kind = r.int(0, 2), T = r.pick([0.5, 1, 1.5, 2, 3, 4]), B = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), x = (X * B) / T, M = 100 * Math.tanh(x);
    if (x < 0.3 || x > 2.2) return null;
    if (kind === 0) return {
      question: `What percentage of the full magnetization do you get from ${what} in ${B} tesla at ${T} K? For electron spins x = 0.672 × B/T.`,
      right: { value: M, why: `x = 0.672 × ${B} / ${T} = ${num(x)}, and tanh ${num(x)} = ${num(M / 100)}, so ${num(M)} percent.` },
      wrong: [
        { value: 100 * x, why: `You used the rule for small x. Here x is ${num(x)}, and the curve has begun to bend${x > 1 ? ". More than 100 percent cannot be" : ""}.`, mistake: "straight-on", work: [`M/(N μ) = x = ${num(x)}`] },
        { value: (100 + M) / 2, why: "That is the share that stands along the field. Those against it have to be taken away.", mistake: "share-for-net", work: [`e^x / (e^x + e^(−x)) = ${num((100 + M) / 200)}`] },
        { value: M / 100, why: "That is the share, not the percentage.", mistake: "unit-slip", work: [`tanh ${num(x)} = ${num(M / 100)}`] },
        { value: 100, why: "Not all of them line up. Heat still turns some of them over.", mistake: "all-line-up" },
      ],
      typed: { unit: "%", hint: "First x. Is it small? If not, take (e^x − e^(−x)) / (e^x + e^(−x))." },
      solution: [`First compare field and heat: x = 0.672 × ${B} / ${T} = ${num(x)}. That is not small.`, `e^x = ${num(Math.exp(x), 4)} and e^(−x) = ${num(Math.exp(-x), 4)}. The magnets along and against are in this ratio.`, `Left over: ${num(Math.exp(x), 4)} − ${num(Math.exp(-x), 4)} = ${num(Math.exp(x) - Math.exp(-x))}, out of ${num(Math.exp(x) + Math.exp(-x))} together.`, `That is ${num(M / 100)}, or ${num(M)} percent.`],
      sense: `Less than the ${num(100 * x)} percent of the straight rule, as it must be, because the curve can never pass 100.`,
      proof: () => 100 * settle(x),
    };
    if (kind === 1) {
      const N = r.pick([1000, 2000, 5000, 10000]), up = N / (1 + Math.exp(-2 * x));
      return {
        question: `There are ${num(N)} electron spins in ${B} tesla at ${T} K. How many of them, on average, stand along the field? For electron spins x = 0.672 × B/T.`,
        right: { value: up, why: `x = ${num(x)}. The share along is e^x / (e^x + e^(−x)) = ${num(up / N)}, and that times ${num(N)} is ${num(up)}.` },
        wrong: [
          { value: N * Math.tanh(x), why: "That is what is left over after those against have cancelled as many along. The question asks how many stand along.", mistake: "share-for-net", work: [`${num(N)} × tanh ${num(x)} = ${num(N * Math.tanh(x))}`] },
          { value: N, why: "Heat keeps turning some of them over, even in the cold.", mistake: "all-line-up", work: [`All ${num(N)}`] },
          { value: N - up, why: "Those are the ones against the field.", mistake: "turned-over", work: [`${num(N)} × e^(−x) / (e^x + e^(−x)) = ${num(N - up)}`] },
          { value: N / 2, why: "That is without a field.", mistake: "stopped-early", work: [`${num(N)} / 2 = ${num(N / 2)}`] },
        ],
        typed: { unit: "spins", hint: "The two levels are filled as e^x and e^(−x). Which share of the sum belongs to the first?" },
        solution: [`x = 0.672 × ${B} / ${T} = ${num(x)}.`, `The numbers along and against go as e^x = ${num(Math.exp(x))} and e^(−x) = ${num(Math.exp(-x))}.`, `The share along is ${num(Math.exp(x))} / (${num(Math.exp(x))} + ${num(Math.exp(-x))}) = ${num(up / N)}.`, `Of ${num(N)} spins that is about ${num(up)}.`],
        sense: "More than half, because the field helps, and fewer than all, because of the heat.",
        proof: () => (N * (1 + settle(x))) / 2,
      };
    }
    const g = Math.exp(2 * x), up = Math.round(1000 * (g / (1 + g))), down = 1000 - up, y = Math.log(up / down) / 2;
    return {
      question: `In ${B} tesla ${num(up)} of 1,000 electron spins stand along the field and ${num(down)} against it. How cold is the sample? For electron spins the ratio of the two numbers is e^(2x), with x = 0.672 × B/T.`,
      right: { value: (X * B) / y, why: `The ratio is ${num(up / down)}, so 2x = ln ${num(up / down)} = ${num(2 * y)} and x = ${num(y, 4)}. Then T = 0.672 × ${B} / ${num(y, 4)} = ${num((X * B) / y)} K.` },
      wrong: [
        { value: (X * B) / (2 * y), why: "The logarithm gives 2x, not x. The step between the levels is twice μ B.", mistake: "lost-number", work: [`T = 0.672 × ${B} / ${num(2 * y)} = ${num((X * B) / (2 * y))} K`] },
        { value: (X * B) / ((up - down) / 1000), why: `You took the share left over, ${num((up - down) / 1000)}, for x. That is right only when x is small.`, mistake: "straight-on", work: [`T = 0.672 × ${B} / ${num((up - down) / 1000)} = ${num((X * B) / ((up - down) / 1000))} K`] },
        { value: y / (X * B), why: "Turned over. T stands below the line in x, so it goes with one over x.", mistake: "turned-over", work: [`${num(y, 4)} / (0.672 × ${B}) = ${num(y / (X * B))}`] },
      ],
      typed: { unit: "K", hint: "Take the natural logarithm of the ratio. That gives 2x." },
      solution: [`Along to against is ${num(up)} / ${num(down)} = ${num(up / down)}.`, `By Boltzmann's rule this is e^(2x). So 2x = ln ${num(up / down)} = ${num(2 * y)}, and x = ${num(y, 4)}.`, `x = 0.672 × B/T, so T = 0.672 × ${B} / ${num(y, 4)} = ${num((X * B) / y)} K.`],
      sense: "Counting spins is a thermometer that works where no other does.",
      proof: () => solve((t) => (up - down) / 1000 - settle((X * B) / t), 0.05, 60),
    };
  }
  const kind = r.int(0, 2), T = r.pick([0.5, 1, 2, 4.2, 10, 77]);
  if (kind === 0) {
    const share = r.pick([25, 40, 50, 60, 75, 80, 90, 95, 99]), x = Math.atanh(share / 100), B = (x * T) / X;
    return {
      question: `How strong a field does it take to bring ${what} to ${share} percent of the full magnetization at ${T} K? For electron spins x = 0.672 × B/T.`,
      right: { value: B, why: `tanh x = ${share / 100} needs e^(2x) = ${num((100 + share) / (100 - share))}, so x = ${num(x, 4)}. Then B = ${num(x, 4)} × ${T} / 0.672 = ${num(B)} T.` },
      wrong: [
        { value: ((share / 100) * T) / X, why: `You put x = ${share / 100}. That is the rule for small x. Near the top each further percent takes more and more field.`, mistake: "straight-on", work: [`${share / 100} × ${T} / 0.672 = ${num(((share / 100) * T) / X)}`] },
        { value: 2 * B, why: "The logarithm gave you 2x. Halve it.", mistake: "lost-number", work: [`${num(2 * x, 4)} × ${T} / 0.672 = ${num(2 * B)}`] },
        ...(share > 50 ? [{ value: (Math.log(share / (100 - share)) / 2 * T) / X, why: `With this field ${share} of 100 stand along. But the ${100 - share} against cancel as many, so less is left over.`, mistake: "share-for-net", work: [`e^(2x) = ${share} / ${100 - share}, so x = ${num(Math.log(share / (100 - share)) / 2, 4)}`, `${num(Math.log(share / (100 - share)) / 2, 4)} × ${T} / 0.672 = ${num(((Math.log(share / (100 - share)) / 2) * T) / X)}`] }] : []),
      ],
      typed: { unit: "T", hint: `How many of 100 must stand along and how many against, so that ${share} are left over? Their ratio is e^(2x).` },
      solution: [`${share} left over out of 100 means ${num((100 + share) / 2)} along and ${num((100 - share) / 2)} against.`, `Their ratio is ${num((100 + share) / (100 - share))}, and that is e^(2x). So x = ½ ln ${num((100 + share) / (100 - share))} = ${num(x, 4)}.`, `x = 0.672 × B/T, so B = ${num(x, 4)} × ${T} / 0.672 = ${num(B)} T.`],
      sense: B > 45 ? "No steady magnet is that strong. At this temperature you cannot get there. You have to cool." : "The last few percent are the hardest. All of it, 100 percent, would take an endless field.",
      proof: () => solve((b) => settle((X * b) / T) - share / 100, 0, 2000),
    };
  }
  if (kind === 1) {
    const n = r.pick([10, 20, 50, 100, 200, 500, 1000]), hot = r.pick([4, 10, 77, 100, 200, 300]), B = r.pick([0.05, 0.1, 0.2, 0.5, 1]), y = (X * n * B) / hot;
    if (y < 0.3 || y > 2.2) return null;
    return {
      question: `In tiny grains of iron ${num(n)} electron spins hold together so firmly that they turn over only all at once, like one large magnet. Take it that each grain can point only along or against the field. How much of the full magnetization do such grains give in ${B} tesla at ${hot} K, in percent? For one lone spin x = 0.672 × B/T.`,
      right: { value: 100 * Math.tanh(y), why: `The grain is a magnet ${num(n)} times as strong, so x = ${num(n)} × 0.672 × ${B} / ${hot} = ${num(y)}, and tanh ${num(y)} = ${num(Math.tanh(y))}.` },
      wrong: [
        { value: (100 * X * B) / hot, why: "That is for single spins. Each of them would be shaken over by itself. Here heat has to turn a whole grain, and that costs so much more.", mistake: "stopped-early", work: [`0.672 × ${B} / ${hot} = ${num((X * B) / hot)}`] },
        { value: 100 * y, why: `x is ${num(y)}, and that is not small. The curve bends.`, mistake: "straight-on", work: [`${num(n)} × ${num((X * B) / hot, 4)} = ${num(y)}`] },
        { value: 100, why: "Even a grain is turned over now and then by heat.", mistake: "all-line-up" },
        { value: 50 + 50 * Math.tanh(y), why: "That is the share of the grains along the field. Those against cancel some of them.", mistake: "share-for-net", work: [`(1 + ${num(Math.tanh(y))}) / 2 = ${num((1 + Math.tanh(y)) / 2)}`] },
      ],
      typed: { unit: "%", hint: "How large is μ B for the whole grain? Heat gives it only one kT, as it does to a single spin." },
      solution: [`A single spin would have x = 0.672 × ${B} / ${hot} = ${num((X * B) / hot, 4)}. Heat would win easily.`, `The grain has a magnet ${num(n)} times as strong, but heat shakes it only as hard as a single spin. So x = ${num(n)} × ${num((X * B) / hot, 4)} = ${num(y)}.`, `tanh ${num(y)} = ${num(Math.tanh(y))}, so ${num(100 * Math.tanh(y))} percent.`],
      sense: "Acting together makes a crowd strong against heat. Hard disks store each bit in grains for this reason, and the next lesson shows what iron makes of it.",
      proof: () => 100 * settle((n * EXACT_MUB * B) / (BOLTZMANN * hot)),
    };
  }
  const cold = r.pick([0.5, 1, 1.5, 2, 3]), B = r.pick([1, 2, 3, 4]), x1 = (X * B) / cold, k = r.pick([2, 3, 4]), x2 = x1 * k, gain = Math.tanh(x2) / Math.tanh(x1);
  if (x1 < 0.4 || x1 > 1.6) return null;
  return {
    question: `You hold ${what} at ${cold} K in ${B} tesla. Now the field is raised to ${k * B} tesla. By what factor does the magnetization grow? For electron spins x = 0.672 × B/T.`,
    right: { value: gain, why: `x goes from ${num(x1)} to ${num(x2)}, and the share from ${num(Math.tanh(x1))} to ${num(Math.tanh(x2))}. The factor is ${num(gain)}.` },
    wrong: [
      { value: k, why: `${k} times the field gives ${k} times as much only while x is small. Here the curve has begun to bend, and it can never pass the full amount.`, mistake: "straight-on", work: [`${k * B} / ${B} = ${k}`] },
      { value: 1 / gain, why: "Turned over. More field cannot make less magnetization.", mistake: "turned-over", work: [`${num(Math.tanh(x1))} / ${num(Math.tanh(x2))} = ${num(1 / gain)}`] },
      { value: (1 + Math.tanh(x2)) / (1 + Math.tanh(x1)), why: "You compared the shares along the field. What counts is what is left over.", mistake: "share-for-net", work: [`${num((1 + Math.tanh(x2)) / 2)} / ${num((1 + Math.tanh(x1)) / 2)} = ${num((1 + Math.tanh(x2)) / (1 + Math.tanh(x1)))}`] },
      { value: Math.exp(2 * (x2 - x1)), why: "That is how the ratio of along to against changes. The magnetization is their difference, and it cannot pass the full amount.", mistake: "share-for-net", work: [`e^(2 × ${num(x2 - x1)}) = ${num(Math.exp(2 * (x2 - x1)))}`] },
    ],
    typed: { unit: "times", hint: "Work out x and the share before and after. How much room is left up to 100 percent?" },
    solution: [`Before: x = 0.672 × ${B} / ${cold} = ${num(x1)}, and tanh x = ${num(Math.tanh(x1))}.`, `After: x = ${num(x2)}, and tanh x = ${num(Math.tanh(x2))}.`, `The factor is ${num(Math.tanh(x2))} / ${num(Math.tanh(x1))} = ${num(gain)}.`],
    sense: `It cannot be more than 1 / ${num(Math.tanh(x1))} = ${num(1 / Math.tanh(x1))}, because then all of them stand in line.`,
    proof: () => settle(x2) / settle(x1),
  };
};

/* ---------- 4. Curie's law ---------- */

/** Ions in salts, with the g and j that fit what is measured. */
const IONS = [["copper", 2, 0.5], ["nickel", 2, 1], ["chromium", 2, 1.5], ["manganese", 2, 2.5], ["iron", 2, 2.5], ["gadolinium", 2, 3.5], ["neodymium", 0.73, 4.5], ["erbium", 1.2, 7.5], ["dysprosium", 1.33, 7.5]] as const;
/** The average part of the moment along the field for one atom, in Bohr magnetons: every rung with its Boltzmann share. */
function average(g: number, j: number, fieldOverHeat: number): number {
  let sum = 0, all = 0;
  for (const m of rungs(j)) { const w = Math.exp(X * g * m * fieldOverHeat); sum += g * m * w; all += w; }
  return sum / all;
}
const times = (k: number): string => (k === 2 ? "doubled" : k === 0.5 ? "cut to a half" : k < 1 ? `lowered to ${num(k)} of what it was` : `made ${num(k)} times as strong`);

const curie = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 1), [T1, T2] = r.pick([[300, 150], [300, 100], [300, 75], [280, 140], [150, 300], [100, 300], [200, 250], [300, 200], [80, 320]] as const), k = r.pick([0.5, 2, 3, 4, 5]), heat = T1 / T2, factor = k * heat;
    const thing = r.pick(["A blue salt", "A crystal with magnetic atoms", "A powder of a manganese salt", "A pink cobalt salt", "Some oxygen gas in a closed bottle"]);
    // Below about 90 K oxygen is a liquid.
    if (/gas/.test(thing) && Math.min(T1, T2) < 100) return null;
    if (kind === 0) return either(r, {
      question: `${thing} is in a weak field at ${T1} K. You ${T2 < T1 ? "cool" : "warm"} it to ${T2} K, and the field is ${times(k)}. By what factor does its magnetization change?`,
      right: { value: factor, why: `The field gives a factor of ${num(k)} and the temperature ${T1} / ${T2} = ${num(heat)}. Together ${num(factor)}.` },
      wrong: [
        { value: k / heat, why: `The temperature went to the wrong side. ${T2 < T1 ? "Cold helps the field, because there is less shaking" : "Warmth works against the field, because there is more shaking"}.`, mistake: "cold-weakens", work: [`${num(k)} × ${T2} / ${T1} = ${num(k / heat)}`] },
        { value: k, why: "That is the field alone. The temperature has changed too.", mistake: "one-change-only", work: [`Field: ${num(k)}`] },
        { value: heat, why: "That is the temperature alone. The field has changed too.", mistake: "one-change-only", work: [`${T1} / ${T2} = ${num(heat)}`] },
        { value: k + heat, why: "The two factors multiply. The second one works on what the first has made.", mistake: "one-change-only", work: [`${num(k)} + ${num(heat)} = ${num(k + heat)}`] },
      ],
      typed: { unit: "times", hint: "In a weak field the magnetization goes as B/T. Write one factor for the field and one for the temperature." },
      solution: ["As long as only a small part is lined up, the magnetization goes as B/T.", `The field gives a factor of ${num(k)}.`, `The temperature stands below the line: ${T1} / ${T2} = ${num(heat)}.`, `Together ${num(k)} × ${num(heat)} = ${num(factor)}.`],
      sense: factor > 1 ? "More than before." : factor < 1 ? "Less than before." : "The two changes cancel.",
      proof: () => settle(1e-3 * factor) / settle(1e-3),
    });
    const M = r.pick([12, 20, 24, 36, 40, 60, 90, 120]), B = r.pick([0.1, 0.2, 0.5, 1]), now = M * factor;
    return either(r, {
      question: `${thing.replace("Some oxygen gas in a closed bottle", "A grain of an iron salt")} has a magnetization of ${M} A/m in ${B} tesla at ${T1} K. How large is it in ${num(B * k)} tesla at ${T2} K? Only a small part is lined up in both cases.`,
      right: { value: now, why: `It goes as B/T: ${M} × ${num(k)} × ${T1} / ${T2} = ${num(now)} A/m.` },
      wrong: [
        { value: (M * k) / heat, why: `${T2 < T1 ? "Cooling makes it larger" : "Warming makes it smaller"}. The temperature stands below the line.`, mistake: "cold-weakens", work: [`${M} × ${num(k)} × ${T2} / ${T1} = ${num((M * k) / heat)}`] },
        { value: M * k, why: "You counted the field, but not the temperature.", mistake: "one-change-only", work: [`${M} × ${num(k)} = ${num(M * k)}`] },
        { value: M * heat, why: "You counted the temperature, but not the field.", mistake: "one-change-only", work: [`${M} × ${T1} / ${T2} = ${num(M * heat)}`] },
      ],
      typed: { unit: "A/m", hint: "Which way does each of the two changes push it, and by what factor?" },
      solution: ["For a small part lined up, M goes as B/T.", `The field is ${num(k)} times as strong: a factor of ${num(k)}.`, `The temperature goes from ${T1} to ${T2} K: a factor of ${T1} / ${T2} = ${num(heat)}.`, `${M} × ${num(k)} × ${num(heat)} = ${num(now)} A/m.`],
      sense: "Count in kelvin. With degrees Celsius the ratio would be nonsense.",
      proof: () => (M * settle((1e-3 * B * k) / T2)) / settle((1e-3 * B) / T1),
    });
  }
  if (level === 2) {
    const kind = r.int(0, 1), [ion, g, j] = r.pick(IONS);
    if (kind === 0) {
      const ratio = (g * g * j * (j + 1)) / 3, T = r.pick([77, 200, 300]);
      if (ion === "copper") return null;
      return {
        question: `Two salts hold the same number of magnetic atoms in each cubic meter. One has copper, with j = ½ and g = 2. The other has ${ion}, with j = ${half(j)} and g = ${g}. Both are in the same weak field at ${T} K. How many times as large is the magnetization of the ${ion} salt?`,
        right: { value: ratio, why: `What counts is g² j (j + 1): ${num(g * g)} × ${num(j * (j + 1))} = ${num(g * g * j * (j + 1))} against 4 × 0.75 = 3 for copper. The ratio is ${num(ratio)}.` },
        wrong: [
          { value: g * j, why: "You compared the moments on the highest rung once. But the moment comes in twice: the field sorts by it, and then each atom counts with it.", mistake: "one-change-only", work: [`${g} × ${j} / (2 × 0.5) = ${num(g * j)}`] },
          { value: (g * j) ** 2, why: "You squared the highest rung. But these atoms stand on all their rungs, and the average of the squares is a third of j (j + 1).", mistake: "all-line-up", work: [`(${g} × ${j})² = ${num((g * j) ** 2)}`] },
          { value: (j * (j + 1)) / 0.75, why: "The g is missing, and the two atoms have different ones.", mistake: "lost-number", work: [`${num(j * (j + 1))} / 0.75 = ${num((j * (j + 1)) / 0.75)}`] },
        ],
        typed: { unit: "times", hint: "M = N g² μ_B² j (j + 1) B/3kT. What differs between the two salts?" },
        solution: ["In a weak field M = N g² μ_B² j (j + 1) B/3kT. Only g² j (j + 1) differs between the two.", `Copper: 4 × 0.5 × 1.5 = 3.`, `${capital(ion)}: ${num(g * g)} × ${j} × ${j + 1} = ${num(g * g * j * (j + 1))}.`, `The ratio is ${num(g * g * j * (j + 1))} / 3 = ${num(ratio)}.`],
        sense: "A larger moment helps twice: the field turns it more strongly, and each one that is turned counts more.",
        proof: () => average(g, j, 1e-4) / average(2, 0.5, 1e-4),
      };
    }
    const N = r.pick([2, 3, 5, 6, 8, 10]), T = r.pick([250, 280, 300, 320, 350]), B = r.pick([0.5, 1, 1.5, 2]), M = (N * 1e27 * MUB * MUB * B) / (1.381e-23 * T), low = r.chance(0.5);
    return either(r, {
      question: `A salt has ${num(N * 1e27)} copper atoms in each cubic meter. Each has one unpaired electron spin, a magnet of 9.27 × 10⁻²⁴ J/T up or down. How large is its magnetization in ${B} tesla at ${T} K? Take k = 1.381 × 10⁻²³ J/K.`,
      right: { value: M, why: `M = N μ² B/kT = ${num(N * 1e27)} × (9.27 × 10⁻²⁴)² × ${B} / (1.381 × 10⁻²³ × ${T}) = ${num(M)} A/m.` },
      wrong: [
        { value: N * 1e27 * MUB, why: "That would be with all of them lined up. At this temperature heat allows only a small share.", mistake: "all-line-up", work: [`${num(N * 1e27)} × 9.27 × 10⁻²⁴ = ${num(N * 1e27 * MUB)}`] },
        ...(low ? [{ value: 2 * M, why: "The step between the levels is 2 μ B, but in the rule stands μ² B/kT, with no 2.", mistake: "lost-number", work: [`2 × ${num(M, 4)} = ${num(2 * M)}`] }] : [{ value: M / 3, why: "The third belongs to j (j + 1). For two levels the average of μ_z² is μ² itself.", mistake: "lost-number", work: [`${num(M, 4)} / 3 = ${num(M / 3)}`] }, { value: M / B / B, why: "You divided by the field. A stronger field lines up more of them.", mistake: "turned-over", work: [`N μ² / (B k T) = ${num(M / B / B)}`] }]),
      ],
      typed: { unit: "A/m", hint: "First x = μ B/kT, the small share left over. Then multiply the full amount N μ by it." },
      solution: [`Field against heat: x = μ B/kT = 9.27 × 10⁻²⁴ × ${B} / (1.381 × 10⁻²³ × ${T}) = ${num((MUB * B) / (1.381e-23 * T), 4)}.`, "That is small, so this share of the full amount is left over.", `The full amount is N μ = ${num(N * 1e27)} × 9.27 × 10⁻²⁴ = ${num(N * 1e27 * MUB)} A/m.`, `M = ${num(N * 1e27 * MUB)} × ${num((MUB * B) / (1.381e-23 * T), 4)} = ${num(M)} A/m.`],
      sense: "Iron reaches 1.7 million A/m. This is a very weak magnet, and that is why the salt does not stick to one.",
      proof: () => N * 1e27 * MUB * settle((MUB * B) / (BOLTZMANN * T)),
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const T1 = r.pick([4.2, 77, 273, 300]), T2 = r.pick(T1 === 4.2 ? [0.7, 1, 1.4, 2.1, 0.5] : T1 === 77 ? [10, 15, 20, 30, 50] : [40, 60, 90, 120, 150]), s1 = r.pick([10, 15, 20, 25, 30, 40]), base = r.pick([2, 3, 4, 5, 6]), a = s1 - base, b = round((s1 * T1) / T2 - base);
    if (a <= 0 || b < 4) return null;
    return {
      question: `A salt is used as a thermometer. Its magnetic atoms are pulled as one over the temperature, and the rest of the sample adds a steady push of −${base} units, warm or cold. At ${num(T1)} K the balance shows ${a} units in all. Now it shows ${num(b)}. How cold is the sample?`,
      right: { value: (s1 * T1) / (b + base), why: `The pull alone was ${a} + ${base} = ${s1} and is now ${num(b)} + ${base} = ${num(b + base)}. So the temperature is ${num(T1)} × ${s1} / ${num(b + base)} = ${num((s1 * T1) / (b + base))} K.` },
      wrong: [
        { value: (a * T1) / b, why: `You forgot the steady push. Only the pull goes as one over the temperature, so first add the ${base} units back.`, mistake: "stopped-early", work: [`${num(T1)} × ${a} / ${num(b)} = ${num((a * T1) / b)} K`] },
        { value: (T1 * (b + base)) / s1, why: "Turned over. A stronger pull means that it is colder.", mistake: "cold-weakens", work: [`${num(T1)} × ${num(b + base)} / ${s1} = ${num((T1 * (b + base)) / s1)} K`] },
        { value: ((a - base) * T1) / (b - base), why: `The push has the opposite sign, so the pull alone is larger than what the balance shows.`, mistake: "turned-over", work: [`${a} − ${base} = ${a - base}, and ${num(b)} − ${base} = ${num(b - base)}`, `${num(T1)} × ${a - base} / ${num(b - base)} = ${num(((a - base) * T1) / (b - base))} K`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "K", hint: "Which part of the reading depends on the temperature? Take the other part away first." },
      solution: [`The balance shows pull minus ${base}. At ${num(T1)} K the pull alone is ${a} + ${base} = ${s1}.`, `Now it is ${num(b)} + ${base} = ${num(b + base)}, so ${num((b + base) / s1)} times as large.`, "The pull goes as one over the temperature, so the temperature is that many times lower.", `${num(T1)} / ${num((b + base) / s1)} = ${num((s1 * T1) / (b + base))} K.`],
      sense: "Such thermometers work best where it is very cold, because there the pull changes the most.",
      proof: () => solve((t) => (s1 * settle((1e-4 * T1) / t)) / settle(1e-4) - base - b, 0.05, 400),
    };
  }
  if (kind === 1) {
    const [ion, g, j] = r.pick(IONS.filter((q) => q[2] > 0.5)), T1 = r.pick([200, 250, 300]), T2 = r.pick([100, 150, 200, 250, 300, 350]), few = r.pick([2, 3, 4, 5, 10]), ratio = ((g * g * j * (j + 1)) / 3 / few) * (T1 / T2);
    if (T1 === T2) return null;
    return {
      question: `A copper salt (j = ½, g = 2) is at ${T1} K. Beside it, in the same weak field, is a salt with ${few} times fewer magnetic atoms in each cubic meter. They are ${ion}, with j = ${half(j)} and g = ${g}, at ${T2} K. How many times the magnetization of the copper salt does it have?`,
      right: { value: ratio, why: `Three factors: 1/${few} for the number, ${num(g * g * j * (j + 1))} / 3 = ${num((g * g * j * (j + 1)) / 3)} for g² j (j + 1), and ${T1} / ${T2} = ${num(T1 / T2)} for the temperature.` },
      wrong: [
        { value: (ratio * T2) / T1, why: "The temperatures are different, and that makes a factor too.", mistake: "one-change-only", work: [`${num((g * g * j * (j + 1)) / 3, 4)} / ${few} = ${num((ratio * T2) / T1)}`] },
        { value: ratio * (T2 / T1) ** 2, why: `The temperature went to the wrong side. The ${T2 > T1 ? "warmer" : "colder"} one is ${T2 > T1 ? "weaker" : "stronger"} for the same atoms.`, mistake: "cold-weakens", work: [`${num((g * g * j * (j + 1)) / 3, 4)} / ${few} × ${T2} / ${T1} = ${num(ratio * (T2 / T1) ** 2)}`] },
        { value: ratio * few, why: `There are ${few} times fewer atoms. That has to come in.`, mistake: "one-change-only", work: [`${num((g * g * j * (j + 1)) / 3, 4)} × ${T1} / ${T2} = ${num(ratio * few)}`] },
        { value: ((g * j) / few) * (T1 / T2), why: "The moment comes in twice, and with j (j + 1) for the average over the rungs, not with the highest rung once.", mistake: "all-line-up", work: [`${g} × ${j} / ${few} × ${num(T1 / T2)} = ${num(((g * j) / few) * (T1 / T2))}`] },
      ],
      typed: { unit: "times", hint: "Go through M = N g² μ_B² j (j + 1) B/3kT letter by letter. Which ones differ?" },
      solution: ["M = N g² μ_B² j (j + 1) B/3kT. The field is the same, so three things differ.", `Number of atoms: a factor of 1/${few}.`, `g² j (j + 1): ${num(g * g * j * (j + 1))} against 3 for copper, a factor of ${num((g * g * j * (j + 1)) / 3)}.`, `Temperature: ${T1} / ${T2} = ${num(T1 / T2)}.`, `Together ${num(ratio)}.`],
      sense: ratio > 1 ? "The strong magnets make up for their small number." : "Too few of them, or too warm, to catch up with the copper salt.",
      proof: () => average(g, j, 1e-3 / T2) / few / average(2, 0.5, 1e-3 / T1),
    };
  }
  const j = r.pick([1, 1.5, 2, 2.5, 3, 3.5]), full = (4 * j * (j + 1)) / 3, seen = round(full * r.pick([1, 0.99, 1.01])), T = r.pick([290, 300, 310]), what = r.pick(["A new crystal", "An unknown salt", "A powder from a mine", "A dye with a metal atom in each molecule"]);
  return {
    question: `${what} has as many magnetic atoms in each cubic meter as a copper salt with j = ½ and g = 2. In the same weak field at ${T} K its magnetization is ${num(seen)} times as large. Its magnets are pure electron spins, so g = 2. How large is its j?`,
    right: { value: j, why: `j (j + 1) must be ${num(seen)} times 0.75, so ${num(0.75 * seen)}. The j that fits is ${half(j)}, for ${j} × ${j + 1} = ${num(j * (j + 1))}.` },
    wrong: [
      { value: seen / 2, why: "You let the magnetization grow evenly with j. It goes with j (j + 1).", mistake: "turned-over", work: [`${num(seen)} × ½ = ${num(seen / 2)}`] },
      { value: 0.75 * seen, why: "That is j (j + 1). Now find the j that gives it.", mistake: "stopped-early", work: [`0.75 × ${num(seen)} = ${num(0.75 * seen)}`] },
      { value: Math.sqrt(0.75 * seen), why: "You took the root as if it were j². But it is j times j + 1.", mistake: "lost-number", work: [`√${num(0.75 * seen)} = ${num(Math.sqrt(0.75 * seen))}`] },
      { value: 2 * j, why: `${num(2 * j)} is the number of spins that hold together. Each of them has j = ½.`, mistake: "stopped-early", work: [`2 × ${j} = ${num(2 * j)}`] },
    ],
    typed: { unit: "", hint: "With the same g and the same number of atoms, only j (j + 1) can differ. It is 0.75 for copper." },
    solution: ["The number, the field, the temperature and g are the same. So the ratio is that of j (j + 1).", `For copper j (j + 1) = 0.75. Here it is ${num(seen)} × 0.75 = ${num(0.75 * seen)}.`, `Which j gives that? ${j} × ${j + 1} = ${num(j * (j + 1))}. So j = ${half(j)}.`],
    sense: `That is ${num(2 * j)} electron spins side by side in each atom. This is how chemists count unpaired electrons.`,
    proof: () => { let best = 0.5; for (let q = 0.5; q <= 8; q += 0.5) if (Math.abs(average(2, q, 1e-4) / average(2, 0.5, 1e-4) - seen) < Math.abs(average(2, best, 1e-4) / average(2, 0.5, 1e-4) - seen)) best = q; return best; },
  };
};

/* ---------- 5. Cooling by lowering a field ---------- */

/** The temperature at which magnets in this field are shared out as given: the same number along and against, but another step. */
const tempFor = (share: number, field: number) => solve((t) => share - settle(0.5 * field / t), 1e-7, 1000);

const cooling: Record<Level, ((r: Random) => Case | Made | null)[]> = {
  1: [
    (r) => {
      const T = r.pick([0.8, 1, 1.2, 1.5, 2]), B1 = r.pick([1, 2, 3, 4, 5, 6]), B2 = r.pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.5]), T2 = (T * B2) / B1, salt = r.pick(["A salt", "A crystal with magnetic atoms", "A pill of pressed salt"]);
      return either(r, {
        question: `${salt} is held at ${T} K by liquid helium, in a field of ${B1} tesla. You cut it off from all heat and slowly lower the field to ${B2} tesla. How cold do the magnets get, in the simple picture?`,
        right: { value: T2, why: `B/T stays the same. The field gets ${num(B1 / B2)} times weaker, and so the temperature ${num(B1 / B2)} times lower: ${num(T2)} K.` },
        wrong: [
          { value: (T * B1) / B2, why: "Turned over. That would be a lot warmer than the start.", mistake: "turned-over", work: [`${T} × ${B1} / ${B2} = ${num((T * B1) / B2)} K`] },
          { value: T, why: "The sharing out has stayed the same. But the step has shrunk, and the same sharing out over a smaller step means a lower temperature.", mistake: "cold-needs-loss", work: ["No heat went out, so it stays as warm as it was."] },
          { value: T * (B2 / B1) ** 2, why: "The field comes in once, not with its square.", mistake: "turned-over", work: [`${T} × (${B2} / ${B1})² = ${num(T * (B2 / B1) ** 2)} K`] },
          { value: B2 / B1, why: "That is how many times the field has changed. Now multiply the temperature by it.", mistake: "stopped-early", work: [`${B2} / ${B1} = ${num(B2 / B1)}`] },
        ].filter((w) => w.value !== T2),
        typed: { unit: "K", hint: "With no heat coming in, the numbers along and against stay as they are. They depend only on B/T." },
        solution: ["No magnet turns over, so the numbers along and against stay the same.", "These numbers depend only on x = μ B/kT, so B/T must stay the same too.", `The field falls by a factor of ${B1} / ${B2} = ${num(B1 / B2)}, and the temperature with it: ${T} / ${num(B1 / B2)} = ${num(T2)} K.`],
        sense: "The larger the drop of the field and the colder the start, the colder the end.",
        proof: () => tempFor(settle((0.5 * B1) / T), B2),
      });
    },
    (r) => {
      const T = r.pick([1, 1.2, 1.5, 2]), B1 = r.pick([2, 3, 4, 5, 6]), T2 = r.pick([0.005, 0.01, 0.02, 0.05, 0.1]), B2 = (B1 * T2) / T;
      return either(r, {
        question: `You start with a salt at ${T} K in ${B1} tesla, cut off from all heat. To what value must you lower the field to reach ${T2} K, in the simple picture?`,
        right: { value: B2, why: `The temperature must fall by ${T} / ${T2} = ${num(T / T2)}, so the field must too: ${B1} / ${num(T / T2)} = ${num(B2)} T.` },
        wrong: [
          { value: (B1 * T) / T2, why: "Turned over. That is a stronger field, and it would warm the magnets.", mistake: "turned-over", work: [`${B1} × ${T} / ${T2} = ${num((B1 * T) / T2)} T`] },
          { value: B1 * T2, why: `That is right only for a start at 1 K.`, mistake: "one-change-only", work: [`${B1} × ${T2} = ${num(B1 * T2)} T`] },
          { value: B1 * Math.sqrt(T2 / T), why: "The field goes evenly with the temperature here, not with its root.", mistake: "turned-over", work: [`${B1} × √(${T2} / ${T}) = ${num(B1 * Math.sqrt(T2 / T))} T`] },
        ],
        typed: { unit: "T", hint: "By what factor must the temperature fall? The field has to fall by the same." },
        solution: ["With no heat coming in, B/T stays the same.", `The temperature has to fall by a factor of ${T} / ${T2} = ${num(T / T2)}.`, `So the field must fall by the same: ${B1} / ${num(T / T2)} = ${num(B2)} T.`],
        sense: B2 < 0.01 ? "That is a very small field. In a real salt the magnets feel each other about as strongly as that, and it stops there." : "Such a field is easy to reach.",
        proof: () => solve((b) => settle((0.5 * b) / T2) - settle((0.5 * B1) / T), 0, B1),
      });
    },
    (r) => {
      const N = r.pick([100, 1000, 10000]), share = r.pick([62, 66, 70, 73, 78, 84, 90]), k = r.pick([5, 10, 20, 50]), up = (share * N) / 100;
      if (!Number.isInteger(up / k)) return null;
      return {
        question: `In a salt ${num(up)} of ${num(N)} magnets stand along the field. It is cut off from all heat, and the field is slowly lowered until it is ${k} times weaker. How many of these stand along the field now?`,
        right: { text: `${num(up)}, because no magnet turns over without heat`, value: up, why: "To turn over, a magnet needs or gives energy, and nobody is there to exchange it. The step has shrunk, but the numbers have not changed." },
        wrong: [
          { text: `${num(N / 2)}, because the order fades with the field`, value: N / 2, why: "They would like to. But to turn over against the field that is left costs energy, and no heat comes in to pay for it.", mistake: "cold-needs-loss" },
          { text: `${num(up / k)}, because the field is ${k} times weaker`, value: up / k, why: "Only B/T counts, and the temperature falls along with the field.", mistake: "one-change-only", work: [`${num(up)} / ${k} = ${num(up / k)}`] },
          { text: `All ${num(N)}, because it has become so cold`, value: N, why: "It is colder, but the field is weaker too. The two just balance, and B/T is as before.", mistake: "all-line-up" },
        ],
        solution: ["The sharing out can change only when magnets turn over, and that needs heat that comes or goes.", "Here none does, so the numbers stay.", `The step between the levels is ${k} times smaller now. The same numbers over a ${k} times smaller step belong to a ${k} times lower temperature.`],
        sense: "The magnets are colder although none of them has done anything. It is the step that has changed.",
        proof: () => { const x = Math.log(up / (N - up)) / 2, cold = tempFor(settle(x), x / 0.5 / k); return round((N * (1 + settle((0.5 * (x / 0.5 / k)) / cold))) / 2, 5); },
      };
    },
  ],
  2: [
    (r) => {
      const who = r.pick(PEOPLE), k = r.pick([5, 10, 20, 50]);
      return {
        question: `${who} says: "You lowered the field ${k} times, and no heat has left the salt. So it cannot have become colder." What do you answer?`,
        right: ["The same sharing out over a smaller step means it is colder", "Temperature is not an amount of heat. It says how the atoms are shared out, compared with the size of the step. The magnets stand as before, and the step is much smaller."],
        wrong: [
          [`${who} is right. Without heat going out nothing gets colder`, "Getting colder does not need heat that leaves. A gas in a cylinder that nothing heats or cools gets colder when it pushes the piston out. What counts here is how the magnets are shared out over their two levels.", "cold-needs-loss"],
          ["Many magnets have turned over and used up heat", "Not one has turned over so far. The numbers along and against are those of the start.", "cold-needs-loss"],
          ["The strong field carried the heat away when it was switched off", "A steady field has no temperature and carries no heat.", "cold-needs-loss"],
        ],
        solution: ["What does cold mean for magnets with two levels? That few are in the upper one, compared with the size of the step.", "The numbers have stayed the same, because no heat came or went.", `The step is ${k} times smaller. At the old temperature the two levels would now be almost equally full. They are not, so the magnets must be ${k} times colder.`],
        sense: "To say that a crowd of magnets is cold is to say that few of them are in the upper level, though the step is small.",
        because: "Let them touch something at the old temperature now, and heat flows into them. That is the test for being colder.",
      };
    },
    (r) => {
      const T = r.pick([1, 1.2, 1.5]), B1 = r.pick([2, 3, 4, 5]), k = r.pick([5, 10, 20]), back = r.pick([0.5, 1, 1.5]), end = (T * back) / B1;
      // It must really go up again.
      if (back < (1.5 * B1) / k) return null;
      return either(r, {
        question: `A salt is at ${T} K in ${B1} tesla. Cut off from all heat, its field is lowered to ${num(B1 / k)} tesla. Then, still without any heat coming in, it is raised again to ${back} tesla. How warm is it at the end, in the simple picture?`,
        right: { value: end, why: `B/T has been the same all the way: ${T} × ${back} / ${B1} = ${num(end)} K. The way in between does not matter.` },
        wrong: [
          { value: T / k, why: `That is the coldest point. Afterward the field was raised, and that warms the magnets again.`, mistake: "stopped-early", work: [`${T} / ${k} = ${num(T / k)} K`] },
          { value: T, why: `It would be back at ${T} K only if the field were back at ${B1} tesla.`, mistake: "one-change-only", work: ["Down and up again: as before"] },
          { value: (T * B1) / back, why: "Turned over. The field at the end is weaker than at the start, so it must be colder than at the start.", mistake: "turned-over", work: [`${T} × ${B1} / ${back} = ${num((T * B1) / back)} K`] },
        ],
        typed: { unit: "K", hint: "What stays the same during the whole journey?" },
        solution: ["No heat comes in or goes out, so no magnet turns over. Then B/T is the same at every moment.", `First to ${num(B1 / k)} tesla: ${T} / ${k} = ${num(T / k)} K.`, `Then to ${back} tesla: ${num(T / k)} × ${back} / ${num(B1 / k)} = ${num(end)} K.`, `The direct way gives the same: ${T} × ${back} / ${B1} = ${num(end)} K.`],
        sense: "Nothing is lost on the way. Raise the field to where it was, and the salt is as warm as at the start.",
        proof: () => tempFor(settle((0.5 * (B1 / k)) / tempFor(settle((0.5 * B1) / T), B1 / k)), back),
      });
    },
    (r) => {
      const T = r.pick([1, 1.2, 1.5]), B1 = r.pick([2, 4, 5]), B2 = r.pick([0.1, 0.2, 0.5]);
      return {
        question: `Someone does it wrong: a salt in ${B1} tesla stays in good contact with liquid helium at ${T} K while the field is lowered to ${B2} tesla. What happens?`,
        right: [`It stays at ${T} K and takes in heat from the helium`, "With heat coming in, magnets can turn over against the small field. So the sharing out changes, and not the temperature."],
        wrong: [
          [`It cools to ${num((T * B2) / B1)} K, just as it would without the helium`, "That needs the numbers along and against to stay as they are. Here heat comes in and changes them.", "one-change-only"],
          ["Nothing at all, because the temperature stays the same", "Look at the magnets. In the weak field far fewer are left in line. Heat has flowed in and paid for that.", "cold-needs-loss"],
        ],
        solution: ["The helium keeps the salt at its own temperature, so T cannot change.", "B/T gets smaller, so fewer magnets are left in line. Some have to turn over against the field.", "That costs energy, and it comes from the helium as heat."],
        sense: "In the graph of the lesson you would go straight up to the other curve, not level to the left.",
        because: "Without contact the order is kept and the temperature falls. With contact the temperature is kept, so it must be the order that gives way.",
      };
    },
    (r) => {
      const what = r.pick(["The crystal around the magnets", "The copper wire that is fixed to the salt", "A small sample glued to the salt"]);
      return {
        question: `Right after the field is lowered, only the magnets are very cold. ${what} is still at 1 K. How does it get cold too?`,
        right: ["Its shaking turns some of the magnets over and loses energy", "To turn over against the small field that is left costs energy, and the shaking pays for it. Heat flows from the warm to the cold, as always, and here the magnets are the cold side."],
        wrong: [
          ["Cold flows out of the magnets into it", "There is no such stuff as cold. Energy goes from the warmer side to the colder one.", "cold-needs-loss"],
          ["It was cooled together with the magnets, because the field was lowered for all of it", "The field makes a step only for the magnets. The shaking of the atoms does not feel it, and no heat has left the crystal yet.", "cold-needs-loss"],
        ],
        solution: ["The shaking of the atoms has nothing to do with the field, so at first it keeps its temperature.", "The magnets are much colder. So energy goes from the shaking into the magnets.", "It lifts some of them into the upper level. At 1 K the shaking holds so little energy that the magnets hardly notice, and everything gets cold."],
        sense: "This works only because near absolute zero solids hold so little heat. At room temperature the magnets would warm up at once.",
        because: "Count the energy at the end: the magnets have a little more than right after the lowering, and what is around them has that much less.",
      };
    },
  ],
  3: [
    (r) => {
      const T = r.pick([1, 1.2, 1.5]), B1 = r.pick([1, 2, 3, 4, 5]), inner = r.pick([0.005, 0.01, 0.02, 0.05]), k = r.pick([0, 0, 1, 2]), B2 = k * inner, all1 = Math.hypot(B1, inner), all2 = Math.hypot(B2, inner), end = (T * all2) / all1;
      return {
        question: `In a real salt each magnet also feels its neighbors, as if there were a small inner field of ${inner} tesla at a right angle to yours. So what counts is √(B² + ${inner}²). You start at ${T} K in ${B1} tesla, cut the salt off, and lower your field ${B2 === 0 ? "to zero" : `to ${B2} tesla`}. How cold do the magnets get, in thousandths of a kelvin?`,
        right: { value: end * 1000, why: `The whole field on a magnet falls from ${num(all1)} to ${num(all2, 4)} tesla. So T = ${T} × ${num(all2, 4)} / ${num(all1)} = ${num(end)} K.` },
        wrong: [
          B2 === 0
            ? { value: 0, why: "Your field is gone, but the field of the neighbors is not. Absolute zero is never reached.", mistake: "one-change-only", work: [`${T} × 0 / ${B1} = 0`] }
            : { value: (T * B2 * 1000) / B1, why: `You counted your own field alone. The neighbors add ${inner} tesla at a right angle.`, mistake: "one-change-only", work: [`${T} × ${B2} / ${B1} = ${num((T * B2) / B1)} K`] },
          { value: (T * (B2 + inner) * 1000) / B1, why: "You added the two fields plainly. They are at a right angle, so square, add and take the root.", mistake: "turned-over", work: [`${B2} + ${inner} = ${num(B2 + inner)}`, `${T} × ${num(B2 + inner)} / ${B1} = ${num((T * (B2 + inner)) / B1)} K`] },
          { value: end, why: "That is in kelvin. The question asks for thousandths.", mistake: "unit-slip", work: [`${num(end)} K`] },
          { value: (T / all1) * 1000, why: `That is for a field of 1 tesla at the end.`, mistake: "stopped-early", work: [`${T} / ${num(all1)} = ${num(T / all1)}`] },
        ],
        typed: { unit: "thousandths of a kelvin", hint: "Work out the whole field on one magnet before and after. Its ratio to the temperature stays the same." },
        solution: [`The step of a magnet depends on the whole field it feels. At the start that is √(${B1}² + ${inner}²) = ${num(all1)} T.`, `At the end it is ${B2 === 0 ? `the inner field alone, ${inner} T` : `√(${B2}² + ${inner}²) = ${num(all2, 4)} T`}.`, "The numbers along and against stay the same, so field over temperature does too.", `T = ${T} × ${num(all2, 4)} / ${num(all1)} = ${num(end)} K, or ${num(end * 1000)} thousandths.`],
        sense: "So the best salts are those whose magnets sit far apart and hardly feel each other.",
        proof: () => tempFor(settle((0.5 * all1) / T), all2) * 1000,
      };
    },
    (r) => {
      const T = r.pick([1, 1.2, 1.5]), B1 = r.pick([4, 5, 6]), B2 = r.pick([0.02, 0.03, 0.05]), C1 = r.pick([6, 8, 9]), C2 = r.pick([0.001, 0.002, 0.005, 0.01]), first = (T * B2) / B1, last = (first * C2) / C1;
      if (Math.abs(last * 1e6 - 1) < 0.01) return null;
      return {
        question: `Two stages are used. First a salt at ${T} K is taken from ${B1} tesla down to ${B2} tesla. It then cools a piece of copper that sits in a field of its own, ${C1} tesla, to the same temperature. Then the copper is cut off, and its field is lowered to ${C2} tesla. Now it is the nuclei of the copper that get cold. What temperature do they reach, in millionths of a kelvin?`,
        right: { value: last * 1e6, why: `Stage one: ${T} × ${B2} / ${B1} = ${num(first)} K. Stage two: ${num(first)} × ${C2} / ${C1} = ${num(last)} K.` },
        wrong: [
          { value: first * 1e6, why: "That is only the first stage.", mistake: "stopped-early", work: [`${T} × ${B2} / ${B1} = ${num(first)} K`] },
          { value: ((T * C2) / C1) * 1e6, why: `You began the second stage at ${T} K. But the copper starts at the temperature that the salt has reached.`, mistake: "one-change-only", work: [`${T} × ${C2} / ${C1} = ${num((T * C2) / C1)} K`] },
          { value: last * 1000, why: "Those are thousandths of a kelvin.", mistake: "unit-slip", work: [`${num(last * 1000)} thousandths`] },
        ],
        typed: { unit: "millionths of a kelvin", hint: "Do one stage after the other. Where does the second one start?" },
        solution: [`First stage: B/T stays the same, so T = ${T} × ${B2} / ${B1} = ${num(first)} K.`, `The copper is brought to this temperature while its strong field is on.`, `Second stage: T = ${num(first)} × ${C2} / ${C1} = ${num(last)} K.`, `That is ${num(last * 1e6)} millionths of a kelvin.`],
        sense: "Why nuclei, and not a second salt? Their magnets are so weak that they hardly feel each other, so they go on obeying the simple rule at far lower temperatures.",
        proof: () => { const x = tempFor(settle((0.5 * B1) / T), B2); return tempFor(settle((0.005 * C1) / x), C2 * 0.01) * 1e6; },
      };
    },
    (r) => {
      const T = r.pick([1, 1.2, 1.5, 2]), B1 = r.pick([1, 1.5, 2, 3]), k = r.pick([10, 20, 50]), M = 100 * Math.tanh((X * B1) / T);
      return {
        question: `Electron spins in a salt are at ${T} K in ${B1} tesla. Cut off from all heat, the field is lowered to ${num(B1 / k)} tesla. What percentage of the full magnetization do they have now? For electron spins x = 0.672 × B/T.`,
        right: { value: M, why: `No magnet has turned over, so it is the same as at the start: x = ${num((X * B1) / T)} and tanh x = ${num(M / 100)}.` },
        wrong: [
          { value: 100 * Math.tanh((X * B1) / T / k), why: `You used the weak field with the old temperature. But the magnets have become ${k} times colder too.`, mistake: "one-change-only", work: [`x = 0.672 × ${num(B1 / k)} / ${T} = ${num((X * B1) / T / k)}`] },
          { value: (100 * X * B1) / T, why: "x is not small here, so the curve has begun to bend.", mistake: "straight-on", work: [`0.672 × ${B1} / ${T} = ${num((X * B1) / T)}`] },
          { value: 50 + M / 2, why: "That is the share along the field. Those against it cancel a part of them.", mistake: "share-for-net", work: [`e^x / (e^x + e^(−x)) = ${num(0.5 + M / 200)}`] },
        ],
        typed: { unit: "%", hint: "Did any magnet turn over while the field was lowered? What does that say about x?" },
        solution: ["Cut off from heat, no magnet turns over. So the magnetization stays what it was in the strong field.", `At the start x = 0.672 × ${B1} / ${T} = ${num((X * B1) / T)}.`, `tanh ${num((X * B1) / T)} = ${num(M / 100)}, so ${num(M)} percent.`, `Check it at the end: field and temperature are both ${k} times smaller, so x is the same.`],
        sense: "A strong magnetization in a weak field: that is what very cold magnets look like.",
        proof: () => 100 * settle((X * B1) / k / (T / k)),
      };
    },
  ],
};

/* ---------- 6. A few more in the lower level ---------- */

/** What a proton's x is in 1 tesla at 1 K. */
const XP = 0.00102;

/** How long the surplus takes to come back, in seconds, in the magnet of a hospital. */
const TISSUES = [["fat", [0.25, 0.3, 0.35, 0.4]], ["muscle", [0.9, 1, 1.2, 1.4]], ["the outer layer of the brain", [1, 1.2, 1.5]], ["the fluid around the brain", [3.5, 4, 4.5]], ["clear water", [2.5, 3, 3.5]]] as const;

const surplus: Record<Level, ((r: Random) => Case | Made | null)[]> = {
  1: [
    (r) => {
      const B = r.pick([0.5, 1, 1.5, 3, 5, 7, 9.4]), [T, where] = r.pick([[310, "in a body, at 310 K"], [300, "in a glass of water at 300 K"], [280, "in cold water at 280 K"], [350, "in hot water at 350 K"]] as const), x = (XP * B) / T;
      return either(r, {
        question: `For protons x = μ B/kT = 0.00102 × B/T. How many more of them stand along the field than against it, for each million, in ${num(B)} tesla ${where}?`,
        right: { value: x * 1e6, why: `x = 0.00102 × ${num(B)} / ${T} = ${num(x)}, so ${num(x * 1e6)} in a million.` },
        wrong: [
          { value: 1e6, why: "That would be all of them. At this temperature heat is tens of thousands of times stronger than the field, or more.", mistake: "all-line-up", work: ["In such a strong field all line up."] },
          { value: (X * B * 1e6) / T, why: "0.672 is for the spin of an electron. A proton is a magnet 658 times weaker.", mistake: "wrong-particle", work: [`0.672 × ${num(B)} / ${T} = ${num((X * B) / T)}`] },
          { value: 5e5 + (x * 1e6) / 2, why: "That is how many stand along the field. Nearly as many stand against it, and only the difference is asked.", mistake: "share-for-net", work: [`500,000 + ${num((x * 1e6) / 2)}`] },
          { value: (XP * T * 1e6) / B, why: "Turned over. More heat leaves a smaller surplus.", mistake: "turned-over", work: [`0.00102 × ${T} / ${num(B)} = ${num((XP * T) / B)}`] },
        ],
        typed: { unit: "in a million", hint: "x is tiny, so the surplus is x itself, as a share of all." },
        solution: [`x = 0.00102 × ${num(B)} / ${T} = ${num(x)}.`, "For such a small x the surplus, along minus against, is x itself as a share of all.", `Times a million: ${num(x * 1e6)}.`],
        sense: "Almost nothing. It is enough only because there are so many protons in every drop.",
        proof: () => settle(x) * 1e6,
      });
    },
    (r) => {
      const what = r.pick(["a glass of water", "a drop of oil", "a piece of wax", "a sample of blood"]), wait = r.pick(["A minute later", "Half a minute later", "After a short pause"]);
      return {
        question: `A very strong radio signal at the right frequency is sent into ${what} in a magnet, until the absorption is gone. The signal is switched off. ${wait} a weak signal is sent in. What do you find?`,
        right: ["The absorption again, because the surplus is back", "In the pause the protons exchanged heat with their surroundings, and the small surplus in the lower level was built up again."],
        wrong: [
          ["Nothing, because the protons are used up", "Not one was lost. They had only been shared out equally over the two levels.", "used-up"],
          ["Nothing, because the strong signal has spoiled the sample", "Radio waves only flip the nuclei. They change nothing in the molecules.", "used-up"],
        ],
        solution: ["The strong signal flips protons up and down until both levels are equally full. Then up and down balance, and no energy goes missing.", "With the signal off, heat takes over again. It fills the lower level a little more than the upper one.", "That takes seconds. Then the effect is there as before."],
        sense: "The same happens in a scanner: after each pulse one has to wait for the protons to recover.",
        because: "The surplus belongs to the field and the temperature, and neither has changed. So the crowd must return to it.",
      };
    },
    (r) => {
      const wave = r.pick(["A radio wave", "A microwave"]), micro = wave === "A microwave", who = micro ? "an electron spin" : "a proton", B = r.pick(micro ? [0.3, 0.34, 1, 1.2, 3.4] : [0.5, 1.5, 3, 7, 9.4]);
      return {
        question: `${wave} of just the right frequency meets ${who} in a field of ${B} tesla. The ${micro ? "spin" : "proton"} stands in the upper of its two levels. What can happen?`,
        right: ["It is flipped down, and the wave gains energy", "The wave drives flips both ways, just as readily up as down. On the way down the energy of the step is added to the wave."],
        wrong: [
          ["Nothing. Waves can only lift, and it is already up", "A wave shakes the magnet in the right rhythm, and that tips it over from either side.", "used-up"],
          ["It is lifted to a still higher level", "There are only two levels, along and against the field.", "any-angle"],
        ],
        solution: ["Think of the arrow that circles around the field. The small swinging field pushes it in the right rhythm.", "Such pushes tip an arrow that is up downward, and one that is down upward.", "On the way down the energy of the step is given back to the wave."],
        sense: "A laser works in this way too: light makes atoms fall to a lower level and hand their energy over to the light.",
        because: "If waves only lifted, a strong signal would soon have all of them in the upper level. What one finds is that it stops at half and half.",
      };
    },
  ],
  2: [
    (r) => {
      const N = 1e6, s = r.pick([4, 8, 10, 12, 16, 20, 24, 30, 32, 40, 50, 60]), down = (N + s) / 2, up = N - down, part = r.pick([2, 4, 5, 10]);
      if (!Number.isInteger((down - up) / part) || (down - up) / part < 2) return null;
      return either(r, {
        question: `Of a million protons ${num(down)} are in the lower level and ${num(up)} in the upper one. A short radio signal flips one in ${part} of them, from each level alike. How many more flips are there up than down?`,
        right: { value: (down - up) / part, why: `Up: ${num(down)} / ${part}. Down: ${num(up)} / ${part}. The difference is ${num(down - up)} / ${part} = ${num((down - up) / part)}.` },
        wrong: [
          { value: down / part, why: "Those are the flips up. The wave flips others down just as readily, and they give energy back.", mistake: "used-up", work: [`${num(down)} / ${part} = ${num(down / part)}`] },
          { value: down - up, why: `That is the whole surplus. Only one in ${part} of them has flipped.`, mistake: "stopped-early", work: [`${num(down)} − ${num(up)} = ${num(down - up)}`] },
          { value: N / part, why: "Those are all the flips together, up and down. What you see is their difference.", mistake: "all-line-up", work: [`1 million / ${part} = ${num(N / part)}`] },
        ],
        typed: { unit: "flips", hint: "Work out the flips up and the flips down one after the other." },
        solution: [`Flips up: ${num(down)} / ${part}. Flips down: ${num(up)} / ${part}.`, `Their difference is (${num(down)} − ${num(up)}) / ${part} = ${num(down - up)} / ${part} = ${num((down - up) / part)}.`, "Only this many photons are missing from the signal in the end."],
        sense: `Out of ${num(N / part)} flips only ${num((down - up) / part)} count. All that one ever sees comes from this difference.`,
        // What is left in the lower level after the flips, and how many fewer that are than before.
        proof: () => down - (down * (1 - 1 / part) + up / part),
      });
    },
    (r) => {
      const B1 = r.pick([0.5, 1, 1.5, 3]), k = r.pick([2, 3, 5, 7]), T1 = r.pick([300, 310]), T2 = r.pick([T1, T1, 77, 200]), factor = (k * T1) / T2;
      return either(r, {
        question: `The absorption by the protons in a sample goes with their small surplus in the lower level. The sample is moved from ${B1} tesla at ${T1} K to ${num(B1 * k)} tesla at ${T2} K. How many times as large is the surplus now?`,
        right: { value: factor, why: T1 === T2 ? `The surplus is x = μ B/kT. The temperature is the same, and the field is ${k} times as strong.` : `The surplus is x = μ B/kT. The field gives ${k}, and the temperature ${T1} / ${T2} = ${num(T1 / T2)}. Together ${num(factor)}.` },
        wrong: [
          ...(T1 === T2 ? [] : [{ value: k, why: "The temperature has changed too.", mistake: "one-change-only", work: [`${num(B1 * k)} / ${B1} = ${k}`] }, { value: (k * T2) / T1, why: "Cooling leaves a larger surplus, not a smaller one.", mistake: "cold-weakens", work: [`${k} × ${T2} / ${T1} = ${num((k * T2) / T1)}`] }]),
          { value: 1, why: "Then all of them would have been lined up already. In fact only a few in a million are left over, and a stronger field leaves more.", mistake: "all-line-up" },
          { value: factor * k, why: "The field comes in once here, not with its square.", mistake: "turned-over", work: [`${num(factor, 4)} × ${k} = ${num(factor * k)}`] },
        ],
        typed: { unit: "times", hint: "For a small x the surplus is x itself." },
        solution: ["Heat is far stronger than the field, so x is tiny and the surplus is x = μ B/kT.", `The field is ${k} times as strong.`, `${T1 === T2 ? "The temperature is the same" : `The temperature gives a factor of ${T1} / ${T2} = ${num(T1 / T2)}`}. So the surplus is ${num(factor)} times as large.`],
        sense: "This is one reason why hospitals buy magnets as strong as they can pay for.",
        proof: () => settle((XP * B1 * k) / T2) / settle((XP * B1) / T1),
      });
    },
    (r) => {
      const quick = r.pick(["send the strong signal in again", "send in the next pulse"]), T = r.pick([1, 2, 3]);
      return {
        question: `In a liquid the protons need about ${T === 1 ? "a second" : `${T} seconds`} to get back their surplus after a strong pulse. Someone wants to ${quick} a hundredth of a second later, to save time. What is the catch?`,
        right: ["The two levels are still almost equally full by then", "So there is hardly a signal. Only the slow exchange of heat with the surroundings brings the surplus back, and it has not had the time."],
        wrong: [
          ["The protons have been used up by the first signal", "They are all there. What is missing is only the difference between the two levels.", "used-up"],
          ["There is none, a stronger second signal makes up for it", "However strong it is, it flips as many down as up when both levels are equally full.", "stronger-is-faster"],
        ],
        solution: ["The strong pulse has made both levels equally full. Up and down then balance.", "The surplus comes back only by exchange of heat with the surroundings.", `That takes ${T === 1 ? "about a second" : `some ${T} seconds`} here. After a hundredth of a second almost nothing has come back.`],
        sense: "So a scan takes minutes, and you have to lie still. Most of the time is spent on waiting.",
        because: "The waves treat both levels alike. So they can never make a difference between them, and only heat can.",
      };
    },
  ],
  3: [
    (r) => {
      const [what, taus] = r.pick(TISSUES), T1 = r.pick(taus), k = r.pick([0.5, 1, 1.5, 2, 3]), t = round(T1 * k), share = 1 - Math.exp(-k);
      return either(r, {
        question: `After a strong pulse both levels of the protons in ${what} are equally full. The surplus then comes back like the charge of a capacitor: what is still missing goes as e^(−t/τ), here with τ = ${num(T1)} s. What percentage of the full surplus is back after ${num(t)} s?`,
        right: { value: 100 * share, why: `Missing is e^(−${num(k)}) = ${num(Math.exp(-k))}. So ${num(share)} is back, or ${num(100 * share)} percent.` },
        wrong: [
          { value: 100 * Math.exp(-k), why: "That is what is still missing.", mistake: "turned-over", work: [`e^(−${num(t)}/${num(T1)}) = ${num(Math.exp(-k))}`] },
          { value: 100 * Math.min(1, k), why: "It does not come back evenly. The less is missing, the more slowly it comes.", mistake: "straight-on", work: [k > 1 ? `${num(t)} / ${num(T1)} = ${num(k)}, more than enough for all of it` : `${num(t)} / ${num(T1)} = ${num(k)}, so ${num(100 * k)} percent`] },
          { value: 50 + 50 * share, why: "That is not the surplus. It starts at zero, when both levels are equally full.", mistake: "share-for-net", work: [`(1 + ${num(share)}) / 2 = ${num((1 + share) / 2)}`] },
        ],
        typed: { unit: "%", hint: "How much is still missing after this time? The rest is back." },
        solution: ["At the start all of the surplus is missing.", `After ${num(t)} s what is missing has shrunk to e^(−${num(t)}/${num(T1)}) = ${num(Math.exp(-k))}.`, `The rest is back: 1 − ${num(Math.exp(-k))} = ${num(share)}, or ${num(100 * share)} percent.`],
        sense: "In fat it goes faster than in water. Take the picture early, and fat shines brighter. That is one way in which tissues differ in a scan.",
        proof: () => { let back = 0; const steps = 20000; for (let i = 0; i < steps; i++) back += ((1 - back) * k) / steps; return 100 * back; },
      });
    },
    (r) => {
      const [what, taus] = r.pick(TISSUES), tau = r.pick(taus), t = tau * Math.LN2;
      return {
        question: `A pulse turns the protons in ${what} all the way over, so the surplus is now in the upper level. Then heat brings it back: what is missing from the full surplus goes as e^(−t/τ), with τ = ${num(tau)} s. After how many seconds are both levels equally full?`,
        right: { value: t, why: `At the start twice the full surplus is missing: from −1 to +1. When half of that is gone, the levels are equal: 2 e^(−t/τ) = 1, so t = ${num(tau)} × ln 2 = ${num(t)} s.` },
        wrong: [
          { value: tau, why: "After the time τ what is missing has shrunk to 0.37 of the start. The levels are equal when it has shrunk to a half.", mistake: "stopped-early", work: [`t = τ = ${num(tau)} s`] },
          { value: tau / 2, why: "It does not come back evenly. The half takes ln 2 = 0.69 of τ, not 0.5.", mistake: "straight-on", work: [`½ × ${num(tau)} = ${num(tau / 2)}`] },
          { value: 2 * tau, why: "The 2 stands in front of the e, not in front of the time.", mistake: "lost-number", work: [`2 × ${num(tau)} = ${num(2 * tau)}`] },
        ],
        typed: { unit: "s", hint: "Count the surplus from −1, all turned over, to +1, all back. How much is missing at the start, and how much when it is zero?" },
        solution: ["Call the full surplus +1. Right after the pulse it is −1, so 2 is missing.", "Both levels are equally full when the surplus is 0. Then 1 is missing.", `2 e^(−t/τ) = 1, so t = τ ln 2 = ${num(tau)} × 0.693 = ${num(t)} s.`],
        sense: `At this moment ${what} gives no signal at all. Doctors use this to make one kind of tissue vanish from a picture, so that they can see what is behind it.`,
        proof: () => { let s = -1, time = 0; const dt = tau / 20000; while (s < 0) { s += ((1 - s) * dt) / tau; time += dt; } return time; },
      };
    },
    (r) => {
      const V = r.pick([2, 3, 5, 10, 20, 50]), B = r.pick([1.5, 3, 7]), T = 310, x = (XP * B) / T, count = V * 6.7e19, extra = count * x;
      return either(r, {
        question: `A cubic millimeter of water holds 6.7 × 10¹⁹ protons. How many more of them stand along the field than against it in ${V} mm³ of the water in your body, in ${B} tesla at 310 K? For protons x = 0.00102 × B/T.`,
        right: { value: extra / 1e14, why: `x = 0.00102 × ${B} / 310 = ${num(x, 4)}, and ${num(count)} × ${num(x, 4)} = ${num(extra)}.` },
        wrong: [
          { value: count / 1e14, why: "Those are all the protons. Nearly as many stand against the field as along it.", mistake: "all-line-up", work: [`${V} × 6.7 × 10¹⁹ = ${num(count)}`] },
          { value: (count * X * B) / T / 1e14, why: "0.672 is for electron spins. In water they are all paired. Protons are 658 times weaker.", mistake: "wrong-particle", work: [`x = 0.672 × ${B} / 310 = ${num((X * B) / T, 4)}`, `${num(count)} × ${num((X * B) / T, 4)} = ${num((count * X * B) / T)}`] },
          { value: (6.7e19 * x) / 1e14, why: "That is for one cubic millimeter.", mistake: "one-change-only", work: [`6.7 × 10¹⁹ × ${num(x, 4)} = ${num(6.7e19 * x)}`] },
        ],
        typed: { unit: "protons", hint: "First how many protons there are, then which share of them is left over." },
        solution: [`In ${V} mm³ there are ${V} × 6.7 × 10¹⁹ = ${num(count)} protons.`, `The share that is left over is x = 0.00102 × ${B} / 310 = ${num(x, 4)}, about ${num(x * 1e6, 2)} in a million.`, `${num(count)} × ${num(x, 4)} = ${num(extra)}.`],
        sense: "A few in a million is almost nothing, and still that makes hundreds of trillions of protons or more. That is why a picture of your body is possible.",
        proof: () => (V * 6.7e19 * settle((PROTON_MU * B) / (BOLTZMANN * T))) / 1e14,
      }, 14);
    },
  ],
};

/* ---------- 7. The frequency tells the place ---------- */

const hearing: Record<Level, ((r: Random) => Case | Made | null)[]> = {
  1: [
    (r) => {
      const [what, fields] = r.pick([["A hospital scanner", [1.5, 3]], ["A small open scanner", [0.2, 0.3, 0.55, 1]], ["A scanner for knees and hands", [0.25, 0.3, 1, 1.5]], ["A scanner for research", [4, 7, 9.4, 10.5, 11.7]], ["A magnet for chemists", [2, 5, 7, 9.4, 11.7, 14.1]]] as const), B = r.pick(fields), f = 42.6 * B, back = r.chance(0.5);
      return either(r, back ? {
        question: `${what} listens at ${num(f)} MHz. Hydrogen nuclei answer at 42.6 MHz in each tesla. How strong is its field?`,
        right: { value: B, why: `${num(f)} / 42.6 = ${num(B)} T.` },
        wrong: [
          { value: 42.6 / f, why: "Turned over. A higher frequency means a stronger field.", mistake: "turned-over", work: [`42.6 / ${num(f)} = ${num(42.6 / f)}`] },
          { value: f / 28, why: "28 is for the spin of an electron, and in gigahertz.", mistake: "wrong-particle", work: [`${num(f)} / 28 = ${num(f / 28)}`] },
          { value: B / 2, why: "The step from down to up is already in the 42.6.", mistake: "lost-number", work: [`${num(f)} / (2 × 42.6) = ${num(B / 2)}`] },
        ],
        typed: { unit: "T", hint: "How many times 42.6 MHz is it?" },
        solution: ["The frequency goes evenly with the field.", `${num(f)} / 42.6 = ${num(B)}, so the field is ${num(B)} T.`],
        sense: "Hospital scanners have 1.5 or 3 tesla. That is 30,000 or 60,000 times the field of the Earth.",
        proof: () => solve((b) => (2 * PROTON_MU * b) / PLANCK / 1e6 - f, 0, 100),
      } : {
        question: `${what} has a field of ${num(B)} tesla. Hydrogen nuclei flip at 42.6 MHz in each tesla. At what frequency do they answer?`,
        right: { value: f, why: `42.6 × ${num(B)} = ${num(f)} MHz.` },
        wrong: [
          { value: 42.6 / B, why: "You divided. A stronger field makes them circle faster.", mistake: "turned-over", work: [`42.6 / ${num(B)} = ${num(42.6 / B)}`] },
          { value: 28000 * B, why: "That is for electron spins. In water and in your body nearly all electrons are paired. What answers here are the nuclei of hydrogen.", mistake: "wrong-particle", work: [`28,000 × ${num(B)} = ${num(28000 * B)}`] },
          { value: f * TURN, why: "A 2π too many. The 42.6 already counts whole swings.", mistake: "lost-number", work: [`${num(f)} × 2π = ${num(f * TURN)}`] },
        ],
        typed: { unit: "MHz", hint: "The frequency goes evenly with the field." },
        solution: ["The step between the two levels goes evenly with the field, and the frequency with the step.", `42.6 × ${num(B)} = ${num(f)} MHz.`],
        sense: f < 300 ? "A radio wave. It goes through the body and does it no harm." : "Still a radio wave, though a fast one.",
        proof: () => (2 * PROTON_MU * B) / PLANCK / 1e6,
      });
    },
    (r) => {
      const [what, inside] = r.pick([["a bottle of water", "water"], ["a pumpkin", "the water in its flesh"], ["a jar of honey", "the water and sugar in it"], ["a bar of butter", "its fat and water"], ["a watermelon", "the water in it"]] as const);
      return {
        question: `Someone puts ${what} into an MRI scanner. Will there be a picture?`,
        right: ["Yes, because it is full of hydrogen", `The signal comes from the nuclei of hydrogen, and ${inside} ${/ and /.test(inside) ? "are" : "is"} full of them.`],
        wrong: [
          ["No, because it is not alive", "Life has nothing to do with it. The nuclei do not know whether they are in a brain or in a bottle.", "body-sends"],
          ["No, because nothing in it makes a sound or a current", "The scanner does not wait for a sound or a current. It sends a pulse and listens to the answer of the nuclei.", "body-sends"],
          ["Only if there is some iron in it", "The magnetism of iron comes from its electrons, and the scanner talks to the nuclei of hydrogen. Iron would even ruin the picture, because it changes the field around it.", "wrong-particle"],
        ],
        solution: ["What does the scanner need? Nuclei that are small magnets, and many of them.", `Hydrogen nuclei are such magnets, and there is plenty of hydrogen here.`, "The strong field gives them two levels, the pulse tips them, and they send radio waves back."],
        sense: "Engineers use bottles of water every day to test whether a scanner works well.",
        because: "A dry stone gives almost no signal, and neither does the tooth of a living person. What counts is hydrogen in molecules that can move freely, and there is plenty of it here.",
      };
    },
    (r) => {
      const [noise, wrong] = r.pick([["a knocking", "From the heart, whose beat is made louder"], ["a banging", "From the organs, which send the sound back"], ["a hammering", "From the body, which the scanner listens to"], ["a buzzing", "From the nerves, whose sound is made louder"]] as const);
      return {
        question: `In an MRI scanner one hears ${noise} so loud that people wear ear protection. Where does it come from?`,
        right: ["From magnet coils, as they switch on and off", "These coils make the field a little different from place to place, and they must switch many times a second. Each time the strong field pushes them about."],
        wrong: [
          [wrong, "The scanner does not use sound at all. It listens to radio waves from hydrogen nuclei, and nobody can hear those.", "body-sends"],
          ["From the hydrogen nuclei, as they flip over", "Their flips are far too small to be heard. They only make a tiny voltage in a coil.", "body-sends"],
        ],
        solution: ["A wire with a current in a magnetic field feels a push.", "The coils that shift the field a little from place to place are switched on and off quickly. At each switch they are pushed anew, and they bang against their frame.", "The signal itself is a radio wave. It is so weak that it must be made much stronger before one can use it."],
        sense: "A loudspeaker works in the same way: a changing current in a coil beside a magnet.",
        because: "The noise is there with an empty scanner too, so it cannot come from the person inside.",
      };
    },
  ],
  2: [
    (r) => {
      const G = r.pick([5, 10, 15, 20, 25, 30, 40]), x = r.pick([1, 2, 3, 4, 5, 8, 10, 12, 15, 20]), f = 42.6 * G * x / 100, B = r.pick([1.5, 3]), side = r.pick(["to the right of", "above", "in front of"]);
      return either(r, {
        question: `In the middle of a scanner the field is ${B} tesla. A coil makes it grow by ${G} thousandths of a tesla in each meter. Protons answer at 42.6 million swings a second in each tesla. By how many thousand swings a second does the answer from a place ${x} cm ${side} the middle, where the field is stronger, differ from that of the middle?`,
        right: { value: f, why: `There the field is ${G} × ${x / 100} = ${num((G * x) / 100)} thousandths of a tesla stronger, and 42.6 million times that is ${num(f)} thousand a second.` },
        wrong: [
          { value: f * 100, why: "The centimeters went in as meters.", mistake: "unit-slip", work: [`42.6 × ${G} × ${x} = ${num(f * 100)}`] },
          { value: 42.6 * G, why: `That is for a place one meter away.`, mistake: "stopped-early", work: [`42.6 × ${G} = ${num(42.6 * G)}`] },
          { value: 42600 * B, why: "That is the whole frequency in the middle. Only the difference is asked.", mistake: "stopped-early", work: [`42.6 × ${B} = ${num(42.6 * B)} million`] },
          { value: f / 2, why: "The 2 of the step from down to up is already in the 42.6 million.", mistake: "lost-number", work: [`${num(f)} / 2 = ${num(f / 2)}`] },
        ].filter((w) => w.value !== f),
        typed: { unit: "thousand swings a second", hint: "How much stronger is the field there? Then turn that bit of field into a frequency." },
        solution: [`${x} cm is ${x / 100} m. There the field is ${G} × ${x / 100} = ${num((G * x) / 100)} thousandths of a tesla stronger.`, "Each tesla makes 42.6 million swings a second, so each thousandth makes 42.6 thousand.", `42.6 × ${num((G * x) / 100)} = ${num(f)} thousand swings a second.`],
        sense: "The whole trick of the picture is here: the tone tells the place.",
        proof: () => { const at = (b: number) => (2 * PROTON_MU * b) / PLANCK; return (at(B + (G * x) / 1e5) - at(B)) / 1000; },
      });
    },
    (r) => {
      const G = r.pick([5, 10, 20, 25, 40]), x = r.pick([1, 1.5, 2, 2.5, 4, 5, 6, 8, 10, 12]), f = round((42.6 * G * x) / 100), at = (f * 100) / (42.6 * G);
      return either(r, {
        question: `In a scanner the field grows by ${G} thousandths of a tesla in each meter. A signal comes in that swings ${num(f)} thousand times a second faster than the one from the middle. Protons answer at 42.6 million a second in each tesla. How many centimeters from the middle is its source?`,
        right: { value: at, why: `${num(f)} thousand a second belong to ${num(f / 42.6)} thousandths of a tesla. Divided by ${G} for each meter that is ${num(at / 100)} m, or ${num(at)} cm.` },
        wrong: [
          { value: at / 100, why: "That is in meters. The question asks for centimeters.", mistake: "unit-slip", work: [`${num(f / 42.6, 4)} / ${G} = ${num(at / 100)}`] },
          { value: (f * G) / 42.6, why: "You multiplied by the slope. The steeper the field, the closer is the place for a given difference.", mistake: "turned-over", work: [`${num(f / 42.6, 4)} × ${G} = ${num((f * G) / 42.6)}`] },
          { value: f / 42.6, why: "That is how much stronger the field is there, in thousandths of a tesla. Now ask how far you must go for that.", mistake: "stopped-early", work: [`${num(f)} / 42.6 = ${num(f / 42.6)}`] },
        ].filter((w) => w.value !== at),
        typed: { unit: "cm", hint: "First: how much stronger must the field be at the source? Then: how far is it to there?" },
        solution: [`The extra field at the source is ${num(f)} / 42.6 = ${num(f / 42.6, 4)} thousandths of a tesla.`, `The field grows by ${G} thousandths in each meter, so the source is ${num(f / 42.6, 4)} / ${G} = ${num(at / 100)} m away.`, `That is ${num(at)} cm.`],
        sense: "With slopes along three directions, one after the other, one finds every point of a body.",
        proof: () => solve((d) => (2 * PROTON_MU * (d / 100) * G * 1e-3) / PLANCK / 1000 - f, 0, 200),
      });
    },
    (r) => {
      const ppm = r.pick([1, 1.5, 2, 3.5, 5, 7]), B = r.pick([1.5, 3, 7, 9.4, 14.1]), df = 42.6 * B * ppm, who = ppm === 3.5 ? "the hydrogen in fat and the hydrogen in water" : r.pick(["two groups of hydrogen atoms in a perfume", "two places in a molecule", "two kinds of hydrogen in a new drug"]);
      return either(r, {
        question: `The electrons around a nucleus weaken the field there a little. For ${who} the difference is ${ppm === 1 ? "one millionth" : `${ppm} millionths`} of the field. How many swings a second lie between their answers in ${num(B)} tesla? In 1 tesla protons make 42.6 million.`,
        right: { value: df, why: ppm === 1 ? `The whole frequency is 42.6 × ${num(B)} = ${num(42.6 * B)} million, and one millionth of that is ${num(df)}.` : `The whole frequency is 42.6 × ${num(B)} = ${num(42.6 * B)} million, and ${ppm} millionths of that are ${num(df)}.` },
        wrong: [
          { value: 42.6 * ppm, why: `That is in 1 tesla. In ${num(B)} tesla everything is ${num(B)} times as fast.`, mistake: "one-change-only", work: [`42.6 × ${ppm} = ${num(42.6 * ppm)}`] },
          { value: 42.6 * B, why: "That is the frequency itself, in millions. The question asks for the small difference.", mistake: "stopped-early", work: [`42.6 × ${num(B)} = ${num(42.6 * B)}`] },
          { value: (42.6 * ppm) / B, why: "Turned over. The push of the electrons against the field grows with the field, so the difference does too.", mistake: "turned-over", work: [`42.6 × ${ppm} / ${num(B)} = ${num((42.6 * ppm) / B)}`] },
        ].filter((w) => w.value !== df),
        typed: { unit: "swings a second", hint: "First the whole frequency in this field. Then take that many millionths of it." },
        solution: [`In ${num(B)} tesla protons make 42.6 × ${num(B)} = ${num(42.6 * B)} million swings a second.`, `A field that differs by ${ppm === 1 ? "one millionth" : `${ppm} millionths`} makes a frequency that differs by the same part.`, `${ppm === 1 ? `One millionth of ${num(42.6 * B)} million is` : `${num(42.6 * B)} million × ${ppm} millionths =`} ${num(df)} swings a second.`],
        sense: "Small, but frequencies can be measured far better than that. A stronger magnet pulls the lines farther apart, and that is why chemists want strong ones.",
        proof: () => { const at = (b: number) => (2 * PROTON_MU * b) / PLANCK; return at(B) - at(B * (1 - ppm * 1e-6)); },
      });
    },
  ],
  3: [
    (r) => {
      const B = r.pick([0.5, 1, 1.5, 3, 7]), G = r.pick([2, 3, 4, 5, 8, 10, 15, 20]), ppm = 3.5, move = (ppm * 1e-6 * B) / (G * 1e-3) * 1000;
      return {
        question: `Hydrogen in fat answers at a frequency ${ppm} millionths lower than hydrogen in water, because its electrons shield it more. A scanner of ${B} tesla finds the place from the frequency, with a field that grows by ${G} thousandths of a tesla in each meter. By how many millimeters does fat appear in the wrong place in the picture?`,
        right: { value: move, why: `The shift is like that of a field ${num(ppm * B)} millionths of a tesla weaker. At ${G} thousandths in each meter the scanner takes that for ${num(move)} mm.` },
        wrong: [
          { value: move / B, why: `The shift is a part of the whole field, and that is ${B} tesla and not 1.`, mistake: "one-change-only", work: [`${ppm} × 10⁻⁶ / (${G} × 10⁻³) = ${num(move / B / 1000)} m`] },
          { value: ppm * B * G * 1e-6, why: "The steeper the field, the smaller the error, so the slope stands below the line.", mistake: "turned-over", work: [`${num(ppm * B)} × 10⁻⁶ × ${G} × 10⁻³ = ${num(ppm * B * G * 1e-9)} m`] },
          { value: move / 1000, why: "That is in meters.", mistake: "unit-slip", work: [`${num(move / 1000)} m`] },
          { value: move / 10, why: "That is in centimeters.", mistake: "unit-slip", work: [`${num(move / 10)} cm`] },
        ].filter((w) => w.value !== move),
        typed: { unit: "mm", hint: "Which change of the field would give the same change of the frequency? And how far must you go for that change?" },
        solution: [`${ppm} millionths of ${B} tesla are ${num(ppm * B)} × 10⁻⁶ T. To the scanner the fat looks as if it sat in a field that much weaker.`, `The field changes by ${G} × 10⁻³ T in each meter.`, `So the place is wrong by ${num(ppm * B)} × 10⁻⁶ / (${G} × 10⁻³) = ${num(move / 1000)} m, or ${num(move)} mm.`],
        sense: move > 1.5 ? "That can be seen: fat around an organ gets a dark rim on one side and a bright one on the other. A steeper field makes it smaller." : "Hardly to be seen. In a stronger magnet, or with a flatter slope, it gets larger.",
        proof: () => { const at = (b: number) => (2 * PROTON_MU * b) / PLANCK, heard = at(B) * (1 - ppm * 1e-6); return -solve((d) => at(B + G * 1e-3 * d) - heard, -1, 1) * 1000; },
      };
    },
    (r) => {
      const G = r.pick([10, 15, 20, 25, 30, 40]), thick = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), band = 42.6 * G * thick, back = r.chance(0.5), f = round(band);
      return back ? {
        question: `To tip only the protons in one thin slice of a body, a slope of ${G} thousandths of a tesla per meter is switched on along it. The radio pulse holds a band of frequencies ${num(f)} swings a second wide. How thick is the slice that it tips, in millimeters? Protons take 42.6 million swings a second in each tesla.`,
        right: { value: f / (42.6 * G), why: `In each millimeter the frequency changes by 42.6 × ${G} = ${num(42.6 * G)} a second. ${num(f)} / ${num(42.6 * G)} = ${num(f / (42.6 * G))} mm.` },
        wrong: [
          { value: f / 42.6, why: "That is how much the field differs across the slice, in millionths of a tesla. Divide by the slope to get the thickness.", mistake: "stopped-early", work: [`${num(f)} / 42.6 = ${num(f / 42.6)}`] },
          { value: (f * G) / 42.6, why: "The slope went to the wrong side. A steeper field makes a thinner slice.", mistake: "turned-over", work: [`${num(f / 42.6)} × ${G} = ${num((f * G) / 42.6)}`] },
          { value: f / (2 * 42.6 * G), why: "The band is as wide as the slice from one side to the other. No half is needed.", mistake: "lost-number", work: [`½ × ${num(f / (42.6 * G))} = ${num(f / (2 * 42.6 * G))}`] },
        ],
        typed: { unit: "mm", hint: "By how much does the frequency change over one millimeter of the body?" },
        solution: [`Over one millimeter the field changes by ${G} millionths of a tesla.`, `So the frequency changes by 42.6 × ${G} = ${num(42.6 * G)} swings a second in each millimeter.`, `The pulse tips all protons whose frequency lies in its band: ${num(f)} / ${num(42.6 * G)} = ${num(f / (42.6 * G))} mm.`],
        sense: "Protons outside the slice feel the same pulse, but in the wrong rhythm. For them it comes to nothing.",
        proof: () => { const at = (d: number) => (2 * PROTON_MU * G * 1e-3 * d) / PLANCK; return solve((d) => at(d / 1000) - f, 0, 1000); },
      } : {
        question: `A scanner is to tip only the protons in a slice ${thick} mm thick. The field grows by ${G} thousandths of a tesla in each meter across the slice. How wide a band of frequencies must the radio pulse hold, in swings a second? Protons take 42.6 million in each tesla.`,
        right: { value: band, why: `Across the slice the field changes by ${G} × ${thick} = ${G * thick} millionths of a tesla, and 42.6 × ${G * thick} = ${num(band)}.` },
        wrong: [
          { value: band * 1000, why: "The millimeters went in as meters.", mistake: "unit-slip", work: [`42.6 × 10⁶ × ${G} × 10⁻³ × ${thick} = ${num(band * 1000)}`] },
          { value: 42.6 * G, why: "That is for a slice of one millimeter.", mistake: "stopped-early", work: [`42.6 × ${G} = ${num(42.6 * G)}`] },
          { value: (42.6 * G) / thick, why: "Turned over. A thicker slice needs a wider band.", mistake: "turned-over", work: [`42.6 × ${G} / ${thick} = ${num((42.6 * G) / thick)}`] },
        ].filter((w) => w.value !== band),
        typed: { unit: "swings a second", hint: "By how much does the field differ between the two faces of the slice?" },
        solution: [`${thick} mm is ${thick / 1000} m. Between the two faces of the slice the field differs by ${G} × 10⁻³ × ${thick / 1000} = ${num(G * thick * 1e-6)} T.`, "Each tesla makes 42.6 million swings a second.", `So the frequencies across the slice cover 42.6 × 10⁶ × ${num(G * thick * 1e-6)} = ${num(band)} swings a second.`],
        sense: "All other protons feel this pulse too, but in the wrong rhythm. For them it comes to nothing.",
        proof: () => { const at = (d: number) => (2 * PROTON_MU * G * 1e-3 * d) / PLANCK; return at(thick / 1000); },
      };
    },
    (r) => {
      const inside = r.pick(["a steel hairpin in the hair", "a steel clip on a shirt", "a steel button on the clothes", "a piece of steel wire in a pocket"]);
      return {
        question: `During a scan nobody noticed ${inside}. The picture has a large hole around that place, much larger than the thing itself. Why?`,
        right: ["The iron gives the protons around it a wrong frequency", "It changes the field around it. The scanner reads the place from the frequency, so it puts the signal in the wrong place or loses it."],
        wrong: [
          ["There is no hydrogen in iron, so nothing answers from there", "That is true, but it explains only a gap as large as the thing itself. A plastic button without any signal leaves just such a small gap.", "stopped-early"],
          ["The iron has lined up all the protons around it", "Heat keeps nearly half of them against the field, with or without iron. It is not their number that has changed but their frequency.", "all-line-up"],
        ],
        solution: ["The scanner finds the place from the frequency, and it takes for granted that the field grows evenly.", "Iron becomes a strong magnet itself. It adds a field of its own that reaches far beyond it.", "Protons nearby then answer at a wrong frequency. They are drawn in the wrong place, or they are out of the band of the pulse and do not answer at all."],
        sense: "It is also dangerous, because the iron is pulled in hard. That is why nobody may bring iron into the room.",
        because: "One millionth of the field too much or too little already moves a point in the picture. Close to iron it is thousands of times more.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "sorted-by-the-slope", name: "An uneven field sorts atoms", concept: true,
    spot: "A beam of atoms flies through a magnet, and the question is about a force, a way aside, the number of lines, or what turning the magnet does.",
    teach: [
      "Hold a small magnet between your fingers and bring it near the pole of a large one. It is pulled in or pushed off only because one of its ends is nearer to the pole, where the field is stronger. The nearer end wins. In a field that is the same everywhere neither end would win. So what moves it is the slope of the field: how many tesla more there are one meter on. The force is μ_z times that slope.",
      "Now send in atoms. If they were little arrows, some would point up, some half up, some sideways, and each would be moved by another amount. The plate would show a smear. It shows a few sharp lines. So μ_z has only a few values, one for each rung: 2j + 1 of them.",
      "Turn the magnet on its side, and you get the same number of lines, now side by side. It is as if you asked a new question and each atom had to choose again from the same few answers.",
      "The rest is ordinary motion. In the field the atom speeds up sideways, ½ a t². Behind it, it drifts on evenly.",
    ],
    see: {
      demo: { plot: "spinbeams" },
      guess: "Here only the atoms of the “up” line go into a second sorting magnet that is tilted. Each spike is a line, and its height tells how many atoms it gets. Set the number of halves to 1, which is j = ½, and the tilt to 90°. How many lines will there be? And will they move together when you tilt by only 60°?",
      saw: "There are two, as far up and as far down as it goes, and they stay at the same two places at every tilt. Only the numbers change: at 90° both get the same, and at 60° the upper line gets three times as many atoms. Set the number to 3, which is j = 1½, and there are four lines.",
    },
    plan: [
      "Is there a slope? If the field is even, nothing is moved aside.",
      "Count the lines: 2j + 1, however the magnet is turned.",
      "Force = μ_z × slope. Acceleration = force / mass.",
      "In the magnet the way aside is ½ a t². Behind it the atom goes on at the sideways speed a t.",
      "Is one line asked for, or the distance between two?",
    ],
    say: {
      ask: "Why did two lines of silver on a glass plate shock the physicists of 1922?",
      points: ["Each atom is a small magnet, and the uneven field pushes it according to how much it points up", "Arrows that can point anywhere would give one broad smear", "There were two sharp lines and nothing between them", "So along the field an atom has only two possible values, whichever way the magnet is turned"],
      model: "Every silver atom is a tiny magnet. An uneven field pushes it more or less, depending on how much of it points along the field. If the atoms came out of the oven like little arrows pointing any way, they would land all over a broad patch. Instead there were two sharp lines with nothing between. So along the field an atom gives only two answers. And it does so for every direction in which you turn the magnet, which no ordinary arrow could do.",
    },
    step: "Only certain directions",
    before: { lesson: "magnetism-of-matter", what: "the rungs j, j − 1, down to −j, and why an even field gives no net force" },
    make: mix(sorting),
  },
  {
    id: "flip-in-step", name: "The frequency that flips",
    spot: "A frequency, a steady field and the strength of a small magnet belong together: a dip in a count, a photon that lifts by one step, a pulse that tips.",
    teach: [
      "Everybody has pushed a swing. Push at any odd moment, and nothing much comes of it, even if you push hard. Push gently once in each swing, always at the same place, and it goes higher and higher. An atomic magnet in a steady field is such a swing. It circles at a rate of its own, and only the steady field sets that rate.",
      "The same thing as a ladder: along the field the energy is −μ B, against it +μ B. From one to the other it is 2 μ B, twice the way from the middle. A photon can lift the atom if it brings just that, so h f = 2 μ B.",
      "Small numbers: if a magnet takes 10 million swings a second in 1 tesla, it takes 20 million in 2 tesla. So once you know μ, the frequency tells you the field, and in a known field the frequency tells you μ.",
      "With more than two levels the steps are all alike, and a photon takes one at a time. Then the whole ladder, 2 μ B, has 2j of them.",
    ],
    see: {
      demo: { plot: "beamdip" },
      guess: "The dip is at 8.52 MHz in 0.2 tesla. First make the small field weaker, from 0.4 down to 0.1. Does the dip move? Then set the steady field to 0.3 tesla. Where will the dip be now?",
      saw: "The weak small field leaves the dip where it was and makes it four times narrower. In 0.3 tesla it sits at 12.77 MHz, one and a half times as high. Only the steady field moves it.",
    },
    plan: [
      "Whose magnet is it, a nucleus or an electron?",
      "Take the steady field. The strength of the small field does not come in.",
      "h f = 2 μ B for two levels, or frequency = number for 1 tesla × B.",
      "Solve for what is asked, with a line of its own for the powers of ten.",
    ],
    say: {
      ask: "Why does a weak radio wave flip an atom at the right frequency, while a stronger one at a wrong frequency hardly does?",
      points: ["The atom's arrow circles around the steady field at its own rate", "A small push helps only if it comes at the same point of every turn", "Then many small pushes add up, as on a swing", "At a wrong rhythm the pushes help and hinder in turn"],
      model: "The atom's little arrow circles around the steady field at a rate of its own. If the small field pushes it once in every turn, always at the same point, all the pushes add up, and the arrow slowly tips over. It is like pushing a child on a swing. If the rhythm is wrong, the pushes help now and hinder a moment later, and hardly anything comes of it. Pushing harder does not mend a wrong rhythm.",
    },
    step: "Why only at that frequency?",
    before: { lesson: "resonance", what: "why small pushes in the right rhythm add up" },
    make: flipping,
  },
  {
    id: "field-against-heat", name: "Field against heat",
    spot: "Magnets with two levels are in a field at a certain temperature, and you are asked how many point along it, or what share of the full magnetization there is.",
    teach: [
      "Think of a hundred coins on a table that is shaken all the time. If heads and tails cost the same, about 50 lie each way. Now let tails cost a little. The shaking still turns coins over, but heads up is a bit more common. How much more depends on the price compared with the strength of the shaking.",
      "For magnets the price is the step 2 μ B, and the shaking is kT. By Boltzmann's rule the numbers along and against are as e^x to e^(−x), with x = μ B/kT. Say that x is such that 73 of 100 stand along and 27 against. Then 27 of each cancel, and 46 are left over. So the magnetization is 46 percent of the most there can be, not 73.",
      "That is all tanh x says: along minus against, divided by all. For a small x it is x itself. For a large x nearly all stand in line, and it creeps up to 1. It can never pass 1, because there are no more magnets than there are.",
    ],
    see: {
      demo: { plot: "spinalign" },
      guess: "The curve is for 2 K, read off at 1 tesla: 32.4 percent. Now raise the field to 2 tesla, and then to 10. Will twice the field give twice as much, and ten times the field ten times as much?",
      saw: "In 2 tesla it is 58.6 percent, not 65, and in 10 tesla 99.8. The straight rule says 335.9 percent there, which cannot be. At 300 K the same 10 tesla gives only 2.24 percent, and there the straight rule is as good as exact.",
    },
    plan: [
      "Work out x = μ B/kT. For electron spins it is 0.672 × B/T.",
      "Is x small, below about 0.2? Then the share left over is x itself.",
      "If not: e^x and e^(−x) give along and against, and tanh x is what is left over.",
      "Look at what is asked: those along, the ratio, or what is left over. Percent or share?",
    ],
    say: {
      ask: "Why can you not make a salt more and more magnetic by using a stronger and stronger field?",
      points: ["The field turns magnets its way, and heat turns them back", "In a weak field twice the field leaves twice as many over", "Once nearly all of them point along the field, there are none left to turn", "So the curve bends and levels off at the full amount"],
      model: "Each atom is a small magnet that is either along the field or against it. A stronger field turns more of them its way, against the shaking of heat. At first twice the field gives twice the effect. But there is only a certain number of atoms. When nearly all of them stand along the field, a still stronger one finds nothing left to turn. So the curve bends over and creeps up to a limit.",
    },
    step: "A whole piece of matter",
    before: { lesson: "statistical-mechanics", what: "Boltzmann's rule: numbers go as e^(−energy/kT)" },
    make: contest,
  },
  {
    id: "curies-law", name: "Curie's law",
    spot: "Only a small part of the magnets is lined up, and the field, the temperature, the number of atoms or their j and g are changed or compared.",
    teach: [
      "Picture a school yard full of children who run about, and a teacher who calls them to face the wall. A loud voice turns more of them, wild running turns fewer. As long as only a few listen, twice the voice gives twice as many, and half the running does so as well. That is Curie's law: the magnetization goes as B/T.",
      "Take numbers. A salt gives 12 units at 300 K. In three times the field it gives 36. At 100 K it gives 36 as well. Do both, and it gives 108, for the second factor of 3 works on what the first has made.",
      "Which atoms are the strongest? The moment comes in twice. The field turns a stronger magnet more easily, and each one that is turned counts for more. So the square of the moment decides. Averaged over the rungs that is g² j (j + 1)/3. For one electron spin it is 1, for gadolinium with g = 2 and j = 3½ it is 21.",
      "The rule holds only while x is small. Near the full amount it says far too much.",
    ],
    see: {
      demo: { plot: "warmmagnet" },
      guess: "Set the salt to 20 percent. The total is 21.6 millionths at 293 K, and the plain crystal gives −12. What do you expect at half that temperature, 146.5 K: twice 21.6, or more?",
      saw: "It is about 55 millionths, more than twice as much. The salt alone gives 33.6 at 293 K and 67.2 at half of that. Then the steady −12 is taken away. Only the salt follows Curie's law, so take the rest off before you compare.",
    },
    plan: [
      "Make sure that only a small part is lined up. Otherwise use tanh x.",
      "Write a factor for each thing that has changed: the field above the line, the temperature below it, in kelvin.",
      "For other atoms compare g² j (j + 1). For one electron spin it is 3.",
      "Multiply the factors. Ask whether cold has made it larger.",
    ],
    say: {
      ask: "Why does a weak magnet like copper sulfate get stronger when you cool it?",
      points: ["Its copper atoms are small magnets", "The field turns them its way, and heat shakes them out of line", "Less heat means less shaking, so more stay in line", "At half the absolute temperature it is twice as much"],
      model: "Its copper atoms are tiny magnets. The field tries to turn them its way, and heat keeps shaking them out of line. At room temperature the shaking wins by far, and only a few in a thousand more point along the field than against it. When you cool the crystal, there is less shaking, so more of them stay in line. At half the temperature, counted from absolute zero, it is twice as many.",
    },
    step: "Curie's law",
    before: { lesson: "magnetism-of-matter", what: "why the average of J_z² is a third of j (j + 1) ħ², and what g is" },
    make: curie,
  },
  {
    id: "cooling-by-a-field", name: "Colder by lowering a field", concept: true,
    spot: "Magnets are lined up in the cold, cut off from all heat, and then the field is lowered. What stays the same, and how cold does it get?",
    teach: [
      "What does cold mean for magnets with two levels? You cannot feel it with a finger, but you can count. If the step is large and yet many are up, it is hot. If the step is tiny and still hardly any are up, it is very cold. So temperature is the sharing out, measured with the size of the step.",
      "Say that 73 of 100 stand along the field, in 2 tesla at 2.7 K. Now cut them off from everything and lower the field to 0.2 tesla. To turn over, a magnet would need energy from somewhere, and there is nobody to give it. So it is still 73 to 27. But the step is ten times smaller. In 0.2 tesla you find 73 to 27 only at 0.27 K. So that is how cold they are now.",
      "In short: B/T stays the same. The field may go down and up as often as you like. At the end only the last field counts.",
      "Then the cold magnets are brought to use. The shaking of the crystal around them turns some of them over and loses its energy by that. And why not go to zero field and zero temperature? The magnets feel each other a little. That small inner field stays.",
    ],
    see: {
      demo: { plot: "magcool" },
      guess: "From 2 tesla and 1 K down to 0.2 tesla you arrive at 0.1 K. Now start at 0.5 K instead, with the same two fields. Will you end at 0.05 K, or lower still?",
      saw: "At 0.05 K. The field falls ten times, so the temperature falls ten times, wherever you start. But the colder start lies lower on the first curve, so the magnets are in better order.",
    },
    plan: [
      "Is the salt cut off from heat? If it still touches the helium, its temperature cannot change.",
      "With no heat coming in, the numbers along and against stay as they are.",
      "So B/T is the same at the start and at the end.",
      "Near zero field, add the inner field of the neighbors at a right angle.",
    ],
    say: {
      ask: "Nothing flows out of the salt, and no magnet turns over. How can it have become colder?",
      points: ["Temperature says how magnets are shared out over the levels, compared with the step", "The numbers along and against have not changed", "The step between the levels has become much smaller", "The same numbers over a smaller step belong to a lower temperature"],
      model: "Temperature is not a stuff that has to flow out. For magnets with two levels it says how they are shared out, compared with the size of the step. When the field is lowered, the numbers stay the same, because nothing can turn over without energy. But the step gets ten times smaller. If so few are in the upper level although it now costs so little, there must be hardly any shaking. That is what cold means. Touch them with something warmer, and heat flows into them.",
    },
    step: "Cooling with a magnet",
    before: { lesson: "statistical-mechanics", what: "how the temperature sets the share of atoms in each level" },
    make: mix(cooling),
  },
  {
    id: "a-few-more-below", name: "Only the surplus gives a signal", concept: true,
    spot: "Radio waves act on many nuclei at once, a signal fades when it is too strong, or you are asked how many nuclei really count.",
    teach: [
      "Imagine two rooms joined by a revolving door. In one there are 500,010 people, in the other 499,990. In each minute one in ten of every room goes through the door. That is 50,001 one way and 49,999 the other. A counter at the door that shows only the difference says 2. All the bustle is nearly invisible.",
      "The radio wave is the door. It flips protons up from the lower level, and each one takes a photon. It flips others down just as readily, and each of those gives a photon back. What you see is the difference, and that goes with the small surplus in the lower level: about 10 in a million in a scanner.",
      "Turn the door faster, and the rooms soon hold equally many. Then the counter shows nothing, though people still go through. That is why a strong signal fades. Nobody is lost.",
      "What makes the rooms different again? Not the door, for it treats both alike. It is heat: the exchange with the surroundings fills the lower level a little more. In water this takes a few seconds.",
    ],
    see: {
      demo: { plot: "lasergain" },
      guess: "A wave goes through a crowd of atoms with two levels and flips them up and down. Set 45 percent of them in the upper level. At the far end 0.82 of the wave is left. What will be left when exactly 50 percent are in the upper level?",
      saw: "All of it, 1.00 times what went in. Just as many flip down as up, so nothing goes missing. That is the strong signal whose absorption has faded away. With 55 percent above, the wave even comes out stronger, at 1.22.",
    },
    plan: [
      "Work out the surplus: for protons x = 0.00102 × B/T, as a share of all.",
      "Count flips up and flips down. Only the difference shows.",
      "Strong signal: both levels become equally full, and the effect fades.",
      "Signal off: heat brings the surplus back, fast at first and then more slowly.",
    ],
    say: {
      ask: "Why does the signal of protons get weaker if you shout at them with a strong radio wave?",
      points: ["The wave flips protons up and down equally readily", "Energy goes missing only because a few more are in the lower level", "A strong wave makes both levels equally full", "Only the slow exchange of heat brings the surplus back"],
      model: "The wave flips protons up, and that takes energy. But it flips others down just as readily, and that gives the energy back. You notice it only because a few more protons stand in the lower level. A strong wave flips so many that both levels soon hold equally many. Then up and down cancel, and nothing goes missing any more. No proton is lost. After a few seconds of quiet, heat has filled the lower level a little more again.",
    },
    step: "Nuclei in a glass of water",
    before: { lesson: "transients", what: "how something that is out of balance comes back, with e^(−t/τ)" },
    make: mix(surplus),
  },
  {
    id: "the-tone-tells-the-place", name: "The frequency tells the place", concept: true,
    spot: "A scanner, a slope of the field, or lines a few millionths apart: a frequency is turned into a field, and the field into a place or a neighbor in a molecule.",
    teach: [
      "Stretch a row of bells along a street, each a little higher in tone than the one before. Close your eyes and let one of them ring. You know at once where it hangs. A scanner makes such a row out of your body. It lets the field grow a little from left to right. So the hydrogen on the right answers at a slightly higher tone than the hydrogen on the left.",
      "Numbers: protons answer at 42.6 million swings a second in each tesla. Let the field grow by 10 thousandths of a tesla in each meter. Then 10 cm to the side it is 1 thousandth stronger, and the answer is 42,600 swings a second faster. Turn it around, and a tone that is 42,600 higher comes from 10 cm to the side.",
      "Who rings the bells? The scanner itself. It sends a short radio pulse in the right rhythm. That tips the hydrogen nuclei in water and fat, and for a moment they circle and send radio waves back. Without the pulse there is silence. The body makes no such signal by itself.",
      "Inside a molecule nature makes the slope. Electrons weaken the field at each nucleus by a few millionths, more here and less there. So the tones tell a chemist who sits next to whom.",
    ],
    see: {
      demo: { plot: "beamdip" },
      guess: "Take this graph of protons for two places in a scanner. In one the steady field is 0.20 tesla, and the dip is at 8.52 MHz. In the other it is 0.21 tesla. Where will the dip be there? Set the small field to 0.1 first, so that the dip is narrow.",
      saw: "At 8.94 MHz, 0.42 higher. A hundredth of a tesla more makes 0.426 million swings a second more, wherever you start. Hear 8.94 in place of 8.52, and you know from which of the two places it comes.",
    },
    plan: [
      "Start from 42.6 million swings a second in each tesla.",
      "From place to field: slope × distance. From field to frequency: × 42.6 million.",
      "Backward: from the frequency to the field, and from the field to the place.",
      "Keep apart the whole frequency and the small difference that is asked.",
    ],
    say: {
      ask: "How can a machine that only hears radio waves draw a picture of your brain?",
      points: ["Hydrogen nuclei in water and fat are small magnets that circle in a strong field", "A radio pulse tips them, and they send radio waves back", "The field is made a little different from place to place", "So the frequency tells where a signal comes from, and its strength tells how much hydrogen is there"],
      model: "My brain is full of water, and the hydrogen nuclei in it are tiny magnets. In the strong field of the scanner they circle, and a radio pulse makes them send radio waves back. The trick is that the field is made a little stronger from one side to the other. So nuclei in different places answer at slightly different frequencies. The frequency tells the machine where a signal comes from, and the strength tells how much hydrogen is there. From many such answers it builds the picture.",
    },
    step: "What the frequency tells you",
    before: { lesson: "magnetism-of-matter", what: "why a nucleus circles faster in a stronger field, for protons 42.6 million times a second in each tesla" },
    make: mix(hearing),
  },
];

export const coach: LessonCoach = {
  lesson: "paramagnetism", mistakes, ideas,
  questions: {
    // What did two separate lines mean?
    zod394: {
      idea: "sorted-by-the-slope", level: 2, options: [{ mistake: "any-angle", work: ["Arrows from an oven would point every way. Two lines, so there must be two kinds of atoms."] }, { mistake: "any-angle", work: ["Arrows that point every way would fill the middle too. So something in the magnet kept them out."] }, null],
      solution: [
        "The uneven field pushes each atom by its μ_z, the part of its magnetism along the field. So the plate shows which values of μ_z there are.",
        "If the atoms were arrows that point any way, all values between full up and full down would occur, and the plate would show a smear.",
        "It shows two sharp lines. So only two values occur.",
        "Two kinds of silver cannot be the reason, because the atoms of one line split again in a turned magnet.",
      ],
      sense: "Two lines mean 2j + 1 = 2, so j = ½. That is the spin of one electron, which is all the magnetism a silver atom has.",
    },
    // How far sideways has the silver atom moved, in millimeters?
    "18c2eet": {
      idea: "sorted-by-the-slope", level: 2,
      typed: [
        { value: 0.518, why: "The ½ is missing. The atom starts with no sideways speed, so on average it moves at only half of the final one.", mistake: "lost-number", work: ["51,800 × 0.0001² = 0.000518 m"] },
        { value: 2590, why: "The time has to be squared. Then 0.0001 becomes 0.00000001.", mistake: "unit-slip", work: ["½ × 51,800 × 0.0001 = 2.59 m"] },
        { value: 0.000259, why: "That is in meters. The question asks for millimeters.", mistake: "unit-slip", work: ["½ × 51,800 × 0.0001² = 0.000259 m"] },
        { value: 5.18, why: "That is the sideways speed at the end, 5.18 m/s. The question asks how far.", mistake: "stopped-early", work: ["51,800 × 0.0001 = 5.18"] },
      ],
      solution: ["Sideways the atom starts from rest and speeds up evenly, like something that falls. So the way is ½ a t².", "t = 0.0001 s, and squared that is 10⁻⁸ s².", "½ × 51,800 × 10⁻⁸ = 0.000259 m.", "Times 1,000 that is 0.259 mm."],
      sense: "A quarter of a millimeter, about three hairs side by side. The other line lies as far on the other side, so the two are half a millimeter apart.",
    },
    // Protons in 1 tesla flip at 42.6 million swings a second. How strong a magnet is a proton?
    "1bt3spj": {
      idea: "flip-in-step", level: 2,
      typed: [
        { value: 2.82, why: "The 2 is missing. The proton goes from −μ B up to +μ B, and that is twice μ B.", mistake: "lost-number", work: ["6.63 × 42.6 = 282", "282 × 10⁻²⁸ = 2.82 × 10⁻²⁶"] },
        { value: 141, why: "The digits are right. 141 × 10⁻²⁸ is 1.41 × 10⁻²⁶.", mistake: "unit-slip", work: ["6.63 × 42.6 / 2 = 141"] },
        { value: 0.225, why: "A 2π too many. With h the rule is h f = 2 μ B, and f counts whole swings.", mistake: "lost-number", work: ["1.412 / 2π = 0.225"] },
        { value: 927, why: "That is the magnet of an electron spin, one Bohr magneton. A proton is 658 times weaker.", mistake: "wrong-particle", work: ["9.27 × 10⁻²⁴ = 927 × 10⁻²⁶"] },
      ],
      solution: ["The photon brings the whole step, from −μ B to +μ B: h f = 2 μ B.", "So μ = h f / (2 B), and B is 1 tesla.", "Digits: 6.63 × 42.6 / 2 = 141. Powers of ten: −34 + 6 = −28.", "μ = 141 × 10⁻²⁸ = 1.41 × 10⁻²⁶ J/T."],
      sense: "658 times less than an electron spin. That is why protons answer to radio waves, and electrons to microwaves.",
    },
    // What percentage of the full magnetization do you get in 3 tesla at 300 K?
    "1k2bp3t": {
      idea: "field-against-heat", level: 1,
      typed: [
        { value: 0.00672, why: "That is the share. As a percentage it is a hundred times as large.", mistake: "unit-slip", work: ["0.672 × 3 / 300 = 0.00672"] },
        { value: 0.224, why: "That is for 1 tesla. The field here is 3 tesla.", mistake: "one-change-only", work: ["0.672 / 300 = 0.00224"] },
        { value: 50.3, why: "That is the share along the field. The other 49.7 percent point against it and cancel nearly all of it.", mistake: "share-for-net", work: ["(1 + 0.00672) / 2 = 0.503"] },
        { value: 100, why: "Even 3 tesla cannot line them all up at room temperature. Heat is about 150 times stronger here.", mistake: "all-line-up", work: ["3 tesla is a strong field, so all of them point along it."] },
      ],
      solution: ["First compare field and heat: x = 0.672 × B/T = 0.672 × 3 / 300 = 0.00672.", "That is much smaller than 1, so tanh x is x itself. The share left over is 0.00672.", "Times 100 that is 0.672 percent."],
      sense: "To line up most of them at 300 K you would need a field of many hundred tesla. It is far easier to cool.",
    },
    // You cool the salt to 150 K and double the field. By what factor does its magnetization grow?
    "1rlejuq": {
      idea: "curies-law", level: 1, options: [null, { mistake: "one-change-only", work: ["Double field, double magnetization"] }, { mistake: "cold-weakens", work: ["The field doubles it, and the cold halves it again: 2 × ½ = 1"] }],
      solution: ["Only a small part is lined up, so the magnetization goes as B/T.", "The field is doubled: a factor of 2.", "The temperature is halved, and it stands below the line: another factor of 2.", "The second doubling works on what the first has made: 2 × 2 = 4."],
      sense: "It holds only while x is small. For electron spins in 1 tesla it goes from 0.22 percent to 0.9 percent, which is still small.",
    },
    // You lower the field on the isolated magnets to a tenth. Why do they end up colder?
    sbh285: {
      idea: "cooling-by-a-field", level: 2, options: [{ mistake: "cold-needs-loss", work: ["To get colder, heat must be used up, and turning over costs energy."] }, { mistake: "cold-needs-loss", work: ["To get colder, something warm must have gone away. Only the field has gone."] }, null],
      solution: ["No heat comes in or goes out, so no magnet turns over. The numbers along and against are those of the start.", "By Boltzmann's rule these numbers depend only on the step between the levels compared with kT.", "The step is ten times smaller now. For the numbers to be the same, kT must be ten times smaller too.", "So the magnets are ten times colder."],
      sense: "Bring them into contact with something at the old temperature, and heat flows into them. So they really are colder.",
    },
    // A salt sits at 1.2 K in 3 tesla. The field is lowered to 0.05 tesla.
    "1tywbmj": {
      idea: "cooling-by-a-field", level: 1,
      typed: [
        { value: 72, why: "Turned over. The magnets would have become much warmer.", mistake: "turned-over", work: ["1.2 × 3 / 0.05 = 72"] },
        { value: 60, why: "60 is how many times weaker the field has become. The temperature falls by this factor.", mistake: "stopped-early", work: ["3 / 0.05 = 60"] },
        { value: 1.2, why: "No heat has gone out, that is true. But the step has shrunk, and the same sharing out over a smaller step means a lower temperature.", mistake: "cold-needs-loss", work: ["No heat went out, so it is still 1.2 K."] },
        { value: 0.06, why: "You multiplied the temperature by 0.05. That is right only for a start in 1 tesla.", mistake: "one-change-only", work: ["1.2 × 0.05 = 0.06"] },
      ],
      solution: ["Cut off from all heat, no magnet turns over. So B/T stays the same.", "The field falls from 3 to 0.05 tesla, by a factor of 60.", "So the temperature falls by 60 too: 1.2 / 60 = 0.02 K."],
      sense: "In a real salt it may stop a little earlier, because the magnets also feel each other.",
    },
    // You send in a very strong radio signal and keep it on. The absorption fades away. Why?
    xe5j8i: {
      idea: "a-few-more-below", level: 2, options: [{ mistake: "used-up", work: ["Each proton can take up one photon. After that it is done."] }, null, { mistake: "used-up", work: ["So much power goes in that the sample gets hot, and that spoils the effect."] }],
      solution: ["The signal flips protons up, and that takes energy. It flips others down just as readily, and that gives energy back.", "You see an effect only because there are a few more in the lower level.", "A strong signal flips so many that the two levels soon hold equally many. Then up and down balance.", "Only the slow exchange of heat with the surroundings could bring the surplus back, and that takes seconds."],
      sense: "If protons were used up, the effect would never come back. But after a short pause it does.",
    },
    // Hydrogen nuclei flip at 42.6 MHz per tesla. At what frequency in a 3 tesla scanner?
    "1gistow": {
      idea: "the-tone-tells-the-place", level: 1,
      typed: [
        { value: 14.2, why: "You divided. A stronger field makes a larger step, and so a higher frequency.", mistake: "turned-over", work: ["42.6 / 3 = 14.2"] },
        { value: 84000, why: "That is for the spin of an electron. A scanner listens to hydrogen nuclei.", mistake: "wrong-particle", work: ["28,000 × 3 = 84,000"] },
        { value: 255.6, why: "The 2 for the way from down to up is already in the 42.6 MHz for each tesla.", mistake: "lost-number", work: ["2 × 42.6 × 3 = 255.6"] },
        { value: 42.6, why: "That is the frequency in 1 tesla.", mistake: "stopped-early", work: ["42.6 MHz per tesla"] },
      ],
      solution: ["The step between the two levels goes evenly with the field, and so does the frequency.", "Each tesla gives 42.6 MHz. Three of them give 42.6 × 3 = 127.8 MHz."],
      sense: "Radio stations on FM end at 108 MHz. So it is a radio wave of a quite ordinary kind.",
    },
    // What does an MRI scanner listen to?
    b71ims: {
      idea: "the-tone-tells-the-place", level: 1, options: [null, { mistake: "body-sends", work: ["It knocks loudly, so it must work with sound."] }, { mistake: "body-sends", work: ["Nerves work with electricity, so the scanner picks that up."] }],
      solution: ["In the strong field of the scanner the hydrogen nuclei of water and fat are small magnets that circle.", "A radio pulse in the right rhythm tips them over.", "For a moment they circle and send out radio waves of their own, and coils catch these.", "The field differs a little from place to place, so the frequency tells where each signal comes from."],
      sense: "A bottle of water gives a fine picture too. So the signal does not depend on anything that is alive.",
    },
  },
};
