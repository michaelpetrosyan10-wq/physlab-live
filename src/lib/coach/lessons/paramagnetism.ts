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
    id: "any-angle", habit: "picture", name: "Pictured the atom as a free arrow",
    thinking: "A small magnet that comes out of a hot oven could be pointing any way, so you'd expect the beam to smear out. And if there are separate lines, something else must have made them, like a mixture of atoms or a fault in the magnet. Or maybe you remembered that silver makes two lines, up and down, and took that as the rule for every atom.",
    why: [
      "You can test those other reasons. Catch only the atoms from one line and send them through a second magnet that's turned on its side, and they split into two lines again. If the first magnet had just sorted two kinds of silver, one kind alone couldn't do that.",
      "And the two lines are there no matter how you turn the magnet. So the atoms didn't arrive with an arrow that was already set. Whatever direction you ask about, there are only a few possible answers, and for silver there are two.",
    ],
    fix: "Don't ask how the arrow was pointing in the oven. Ask how many values μ_z can have. There are 2j + 1, and each one makes a line.",
    always: "Count the rungs, not the angles: 2j + 1 lines.",
  },
  {
    id: "field-is-enough", habit: "change", name: "A strong field is enough to push",
    thinking: "Strong magnets pull hard, so a strong field ought to bend the beam, whether or not it changes from place to place. The magnets you know have both at once: their field is strong, and it also fades quickly as you move away.",
    why: [
      "A small magnet has two poles. If the field is the same everywhere, one pole gets pushed up exactly as hard as the other gets pulled down, so nothing is left over to move it.",
      "Rabi made use of that. His first and last magnets have uneven fields, and they bend the beam. The one in the middle is strong but even, so the atoms fly straight through it. All it does is set the size of the step between the levels.",
    ],
    fix: "For the force, multiply μ_z by the slope of the field, in tesla per meter. For the energy step, use the field itself, in tesla.",
    always: "The slope of B bends the beam. The size of B sets the step.",
  },
  {
    id: "lost-number", habit: "part", name: "Lost a sign, a ½ or a 2",
    thinking: "All the letters of the formula are there, so it looks complete. But a plain number is easy to lose, or to put in once too often: the ½ in ½ a t², the 2 in the step from down to up, a 2π, a g or a minus sign. Nothing on the page reminds you of it.",
    why: [
      "If something speeds up evenly from rest, its average speed is only half of its final speed, and that's where the ½ in ½ a t² comes from. Leave it out, and you're saying it had its full speed from the start.",
      "The 2 in 2 μ B is there because the step goes from −μ B all the way up to +μ B. It's like going from one floor below the street to one floor above it: you climb two floors, not one.",
    ],
    fix: "Say what each plain number and each sign stands for. Then ask whether you're starting from the middle or going from one end to the other.",
    always: "From −μ B to +μ B gives a 2, starting from rest gives a ½, and down gives a minus.",
  },
  {
    id: "stronger-is-faster", habit: "cause", name: "Push harder and it will flip",
    thinking: "When something won't move, you push harder. So it seems that a stronger swinging field should flip the atoms at any frequency, or at least move the dip somewhere else.",
    why: [
      "Try pushing a child on a swing at random moments. Sometimes you help, and just as often you slow the swing down. If you push twice as hard, you help more but you also hinder more, and the rhythm is still wrong.",
      "The right rhythm belongs to the swing, not to you. In the same way, the frequency that flips an atom belongs to the atom and the steady field: h f = 2 μ B. The strength of the small field only decides how fast the atoms flip and how sharp the dip is.",
    ],
    fix: "Get the frequency from the steady field alone. The small field only matters for how long a flip takes and how wide the dip is.",
    always: "The steady field sets the rhythm, and the small one only sets the pace.",
  },
  {
    id: "all-line-up", habit: "everyday", name: "The field lines them all up",
    thinking: "Bring a magnet close, and every compass needle and iron filing around it turns toward it. So in a field of several tesla you'd expect every atomic magnet to line up too, and every one of them to count.",
    why: [
      "A compass needle is so big that heat can't budge it. An atomic magnet is tiny, and heat keeps turning it over. For an electron spin in 1 tesla at room temperature, the energy of heat is about 450 times larger than the magnetic energy.",
      "So out of 1,000 spins, about 501 point along the field and 499 against it. For protons it's even closer, with a surplus of only a few in a million. That small surplus is all you ever measure.",
    ],
    fix: "Before anything else, compare μ B with kT. If x = μ B/kT is small, then only the share x is left over.",
    always: "First work out x = μ B/kT. It tells you how much lines up.",
  },
  {
    id: "cold-weakens", habit: "cause", name: "Mixed up what cold does",
    thinking: "Cold makes things slow and stiff, and heat makes them lively. So it seems that cooling should weaken the magnetism or work against the field, and that warming should help.",
    why: [
      "Try stacking coins on a running washing machine. The stack keeps falling apart, but once the machine stops, it stands. Heat is that shaking, and a crowd of magnets needs quiet to stay in order.",
      "The field tries to line the magnets up, and heat keeps shaking them out of line. If you cut the temperature in half, there's half as much shaking, and in a weak field twice as many are left in line.",
    ],
    fix: "The temperature goes in the denominator: x = μ B/kT. So more field and less heat both make x larger.",
    always: "The field lines them up and heat stirs them, so cold helps the field.",
  },
  {
    id: "one-change-only", habit: "part", name: "Counted only one part",
    thinking: "There were two things to keep track of here: two changes, two pieces, or two parts of a trip. One of them caught your eye, you worked with that one, and it felt like the whole story.",
    why: [
      "In a weak field the magnetization goes as B/T. If you only double the field, it doubles, and if you only cut the temperature in half, it doubles. If you do both, the second doubling starts from what the first one gave you, and 2 × 2 = 4.",
      "Prices work the same way. If a loaf of bread costs twice as much and you also buy twice as many, you pay four times as much.",
    ],
    fix: "List everything that changes or happens along the way. Give each one its own factor or its own line, and only then put them together.",
    always: "List everything that changes, with a factor or a line for each.",
  },
  {
    id: "straight-on", habit: "limits", name: "Kept going straight past the bend",
    thinking: "Twice as much in, twice as much out: that kind of rule is short and easy, and at the start it works well. M = N μ² B/kT is one of them, so you used it here too, as if the line kept going straight forever.",
    why: [
      "Once every magnet points along the field, there are none left to turn. No field, however strong, can give you more than the full amount N μ. But the straight rule goes right on to 200 and 300 percent.",
      "At 2 K and 10 tesla it gives 336 percent. That's like saying that 336 out of 100 people raised a hand. The true value is just under 100.",
    ],
    fix: "First ask whether there's a limit. For magnets, work out x. Below about 0.2 the straight rule is good to a percent or two, and above that you need tanh x.",
    always: "Is there a limit? Then the line has to bend. For magnets, use tanh x.",
  },
  {
    id: "share-for-net", habit: "names", name: "Mixed up the share along and the surplus",
    thinking: "Say 60 out of 100 magnets point along the field. Then it seems natural to call that 60 percent lined up and take it for the magnetization. The other 40 are easy to forget, because nobody mentions them.",
    why: [
      "The 40 that point the other way are magnets too, and they cancel 40 of the 60. That leaves 20 out of 100, so the magnetization is 20 percent.",
      "Check it with no field at all. Then 50 out of 100 point along any direction you choose. If the share along were the magnetization, every rock would be half magnetized.",
    ],
    fix: "Subtract the ones against the field from the ones along it. Then divide by all of them.",
    always: "Along minus against, then divide by all of them.",
  },
  {
    id: "cold-needs-loss", habit: "cause", name: "Cold means that heat went out",
    thinking: "To make something colder, you take heat out or let it use some up. So if the magnets got colder, it seems they must have paid with heat to turn over, or the strong field must have carried the heat away.",
    why: [
      "Look at the numbers. Say 73 out of 100 point along the field and 27 against it. Now the field goes down and no heat gets in or out. It's still 73 and 27, so nothing has turned over.",
      "But suppose the step between the two levels is now ten times smaller. If only 27 out of 100 are up even though it costs so little, there must be hardly any heat around. That's what a low temperature means: it's how the atoms are shared out, compared with the size of the step.",
    ],
    fix: "Don't ask where the heat went. Ask at what temperature this sharing would be the normal one. It's the temperature that gives the same B/T.",
    always: "Same sharing, smaller step: lower temperature.",
  },
  {
    id: "used-up", habit: "everyday", name: "Something got used up or spoiled",
    thinking: "Energy goes in and gets swallowed. So it seems that waves can only lift, that each magnet is done once it has had its share, and that in the end everything is used up, worn out or too hot. That's how it is with fuel and batteries.",
    why: [
      "Switch the signal off for a few seconds, and the effect is back in full. Burned fuel doesn't come back like that, and nobody repaired anything here.",
      "Radio waves are just as good at flipping a proton down as flipping it up. As long as more protons are down, there are more flips up, and energy goes missing. Once the levels are equally full, up and down balance. The protons are all still there, and only the difference is gone.",
    ],
    fix: "Count the flips both ways. What you see is the difference between them, and that depends on the difference between the two levels.",
    always: "Waves flip both ways, and only the difference shows.",
  },
  {
    id: "body-sends", habit: "everyday", name: "Thought the body makes the signal",
    thinking: "Doctors listen to your heart, and other machines pick up the electricity in your nerves and muscles. So a scanner might also catch something that the body makes by itself, and the loud knocking seems to fit that.",
    why: [
      "Put a bottle of water in the scanner and you get a beautiful picture, though it has no organs and no nerves. A pumpkin works too. So the signal can't come from anything that has to be alive.",
      "What water, pumpkins and people share is hydrogen. In the strong field its nuclei are little magnets that circle. A radio pulse tips them over, and for a moment they send radio waves back. Without the magnet and the pulse there's nothing to hear.",
    ],
    fix: "Ask what the machine does first. It sets up a field and sends a pulse, and what comes back is the answer from the hydrogen nuclei.",
    always: "The scanner asks with a pulse, and the hydrogen nuclei answer.",
  },
  {
    id: "wrong-particle", habit: "names", name: "Mixed up the electron and the nucleus",
    thinking: "Both are small magnets in the same field, and they follow the same rules, so it's easy to put one in place of the other. The magnets you know from daily life, like iron, do get their strength from electrons. And the letters in the formula don't tell you whose magnet it is.",
    why: [
      "An electron spin is a magnet 658 times as strong as a proton, mostly because the proton is so much heavier. So in the same field its step is 658 times as large.",
      "That decides what kind of machine you need. In 1 tesla the electron answers to microwaves at 28 GHz, and the proton to radio waves at 42.6 MHz. A scanner looks at protons, because in water all the electrons are paired.",
    ],
    fix: "Say whose magnet it is. Use 42.6 MHz per tesla for hydrogen nuclei and 28 GHz per tesla for electron spins.",
    always: "Nucleus or electron? Megahertz or gigahertz?",
  },
  {
    id: "turned-over", habit: "sums", name: "Put a number on the wrong side",
    thinking: "You had the right numbers and the right idea, but somewhere you divided when you should have multiplied, or the other way around, or a number got the wrong power. In a formula with a fraction, that's an easy thing to flip.",
    why: [
      "Make one number huge and see what has to happen. A huge field has to give a huge step and a high frequency. If your calculation gives a low one, something is upside down.",
      "With cooling, the more the field drops, the colder it has to get. If your result is warmer than the start, the two fields have traded places.",
    ],
    fix: "Say in words what should happen when one of the numbers grows. Then check that your calculation does that.",
    always: "Make one number huge. Does the answer move the right way?",
  },
  {
    id: "unit-slip", habit: "units", name: "Lost a unit or a power of ten",
    thinking: "Your digits are right, so the work feels done. But somewhere a millimeter, a percent, a million or a power of ten didn't get converted, or one power was counted wrong.",
    why: [
      "Square a ten thousandth of a second, and you get a hundred millionth. The exponent doubles, so 10⁻⁴ becomes 10⁻⁸. If you leave it at 10⁻⁴, the atoms move ten thousand times too far, right through the wall of the machine.",
      "It's the same with percent. A share of 0.00672 is 0.672 percent, so if the question asks for percent, you still have to multiply by 100.",
    ],
    fix: "Convert everything to meters, seconds and tesla first. At the end, give the conversion to the unit in the question its own line.",
    always: "Give the powers of ten and the final unit their own lines.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is right, and you do need it. But it's only part of the way, and it feels like the answer because it took some work to get that far.",
    why: [
      "Often the unit gives it away. An acceleration is in meters per second squared, but the question asks how far. An x has no unit, and it isn't a percentage yet. And how many times weaker the field got isn't a temperature yet.",
      "Or the question asks for the distance between two lines, and you found how far one of them moved. The other one moved just as far the other way.",
    ],
    fix: "Say out loud what your number is. Then read the last sentence of the question once more.",
    always: "Say what your number is, then read the question again.",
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
        question: `${r.pick(STAGES)}, the field is ${num(B)} tesla, and it grows by ${num(slope)} tesla for every meter you go up. ${capital(an(atom))} atom flies through, with a moment of 9.27 × 10⁻²⁴ J/T along the field. How large is the force on it?`,
        right: { value: F, why: `The force is the moment times the slope of the field: 9.27 × 10⁻²⁴ × ${num(slope)} = ${num(F)} × 10⁻²¹ N.` },
        wrong: [
          { value: (9.27 * B) / 1000, why: `You multiplied by the field, ${num(B)} tesla. But a strong field that's even pushes both ends of the magnet equally hard, so nothing is left over. What counts is how fast the field changes.`, mistake: "field-is-enough", work: [`9.27 × 10⁻²⁴ × ${num(B)} = ${num(9.27 * B)} × 10⁻²⁴`] },
          { value: F * B, why: `You multiplied by the field as well. It doesn't belong in the force, only its slope does.`, mistake: "field-is-enough", work: [`9.27 × 10⁻²⁴ × ${num(slope)} × ${num(B)} = ${num(F * B)} × 10⁻²¹`] },
          { value: F / 100, why: "You used the slope per centimeter, but the formula needs it per meter.", mistake: "unit-slip", work: [`9.27 × 10⁻²⁴ × ${num(slope / 100)} = ${num(F / 100)} × 10⁻²¹`] },
        ].filter((w) => w.value !== F),
        typed: { unit: "N", hint: "F = μ_z × (how fast B grows along z)." },
        solution: ["In a field, one end of a small magnet is pushed up and the other is pulled down. What's left over is the difference, and there is one only because the field changes from one end to the other.", `F = μ_z × slope = 9.27 × 10⁻²⁴ × ${num(slope)}.`, `That's ${num(F)} × 10⁻²¹ N.`],
        sense: "It's tiny, but so is the atom. Its own weight is smaller still, by a factor of hundreds or more.",
        // The two ends seen one by one: equal and opposite poles a little way apart, each in the field at its own place.
        proof: () => { const apart = 1e-10, pole = 9.27e-24 / apart, field = (z: number) => B + slope * z; return (pole * field(apart / 2) - pole * field(-apart / 2)) * 1e21; },
      }, -21);
    },
    (r) => {
      const [atom, j] = r.pick(BEAMS), n = 2 * j + 1, side = r.pick(["The magnet stands upright", "The magnet lies on its side", "The magnet is turned by 30°"]);
      return {
        question: `${capital(atom)} atoms with j = ${half(j)} fly from an oven through an uneven field and settle on a glass plate. ${side}. How many separate lines do they make?`,
        right: { text: `${n} lines`, value: n, why: `Along the direction of the field, μ_z has 2j + 1 = ${n} values, whatever that direction is, and each value makes one line.` },
        wrong: [
          { text: "None, just one long smear", value: "smear", why: "That's what you'd expect from little arrows that can point any way. But μ_z has only a few definite values, so nothing lands between them.", mistake: "any-angle" },
          { text: `${num(2 * j)} ${2 * j === 1 ? "line" : "lines"}`, value: 2 * j, why: `That's the number of steps on the ladder. Going from ${half(j)} down to −${half(j)}, there's always one more rung than there are steps.`, mistake: "stopped-early", work: [`2 × ${j} = ${2 * j}`] },
          ...(n === 2 ? [{ text: "4 lines", value: 4, why: "Two for up and down, and two for left and right? The field only asks about its own direction, and there are two answers to that.", mistake: "any-angle" }] : [{ text: "2 lines, one for up and one for down", value: 2, why: `That's true for j = ½. With j = ${half(j)} there are more rungs between the highest and the lowest.`, mistake: "any-angle" }]),
        ],
        solution: ["The force is proportional to μ_z, the part of the moment along the field.", `For j = ${half(j)} the rungs are ${n <= 5 ? rungs(j).map(half).join(", ") : `${half(j)}, ${half(j - 1)} and so on down to −${half(j)}`}. That makes ${n} of them.`, "The atoms on each rung get their own push, so each rung makes its own line."],
        sense: "It doesn't matter how the magnet is turned, and that's the strangest part of it.",
        proof: () => new Set(rungs(j).map((m) => round(m * 9.27 * 1000, 6))).size,
      };
    },
    (r) => {
      const [atom] = r.pick(LONE), B = r.pick([1, 2, 5, 10]);
      return {
        question: `A narrow beam of ${atom} atoms flies through a magnet with wide, flat poles. The field between them is ${B} tesla and the same everywhere. What do you see on the glass plate behind it?`,
        right: ["One line, right where it would be without the magnet", "In an even field, the two ends of each little magnet are pushed equally hard in opposite directions, so no atom gets moved to the side."],
        wrong: [
          ["Two lines, as Stern and Gerlach found", "Their field was uneven. It changed by about 10 tesla per centimeter, and that's what sorts the atoms.", "field-is-enough"],
          ["One line, shifted toward the stronger pole", "Neither pole is stronger here. And to shift the line, the field would have to change from place to place.", "field-is-enough"],
          ["A wide smear, since the atoms can point in any direction", "They have only two values along the field. And in an even field none of them feels a net force anyway.", "any-angle"],
        ],
        solution: ["The force is μ_z times how fast the field grows from place to place.", "Here the field is the same everywhere, so its slope is zero, and so is the force.", "The atoms still have their two levels, but nothing sorts them."],
        sense: "That's exactly what the middle magnet in Rabi's machine is like: strong and even, so it doesn't bend anything.",
        because: "The energy of an atom is ±μ B. If B is the same everywhere, no place has a lower energy than any other, so nothing drives the atom sideways.",
      };
    },
  ],
  2: [
    (r) => {
      const [atom, m] = r.pick(LONE), slope = r.pick([200, 300, 500, 800, 1000]), a = round((9.27 * slope) / m * 100), t = r.pick([50, 80, 100, 120, 200]), s = (a * (t * 1e-6) ** 2) / 2 * 1000;
      if (s < 0.02 || s > 5) return null;
      return either(r, {
        question: `In an uneven field, ${an(atom)} atom gets a sideways acceleration of ${num(round(a))} m/s². It's in the field for ${t} millionths of a second. How far sideways has it moved when it comes out, in millimeters?`,
        right: { value: (round(a) * (t * 1e-6) ** 2) / 2 * 1000, why: `½ a t² = ½ × ${num(round(a))} × (${t} × 10⁻⁶)² = ${num((round(a) * (t * 1e-6) ** 2) / 2)} m, which is ${num(s)} mm.` },
        wrong: [
          { value: 2 * s, why: "The ½ is missing. The atom starts with no sideways speed, so its average speed is only half of the final one.", mistake: "lost-number", work: [`${num(round(a))} × (${t} × 10⁻⁶)² = ${num((2 * s) / 1000)} m`] },
          { value: s / 1000, why: "That's in meters, and the question asks for millimeters.", mistake: "unit-slip", work: [`${num(s / 1000)} m`] },
          { value: round(a) * t * 1e-6, why: "That's the sideways speed at the end, in m/s, not the distance.", mistake: "stopped-early", work: [`${num(round(a))} × ${t} × 10⁻⁶ = ${num(round(a) * t * 1e-6)} m/s`] },
        ],
        typed: { unit: "mm", hint: "It starts with no sideways speed, so the distance is ½ a t². Remember to square the millionths too." },
        solution: ["Sideways, the atom starts from rest and speeds up evenly, just like something that falls.", `So the distance is ½ a t² = ½ × ${num(round(a))} × (${t} × 10⁻⁶)².`, `(${t} × 10⁻⁶)² = ${num((t * 1e-6) ** 2)}, and that gives ${num(s / 1000)} m.`, `In millimeters that's ${num(s)}.`],
        sense: s < 0.5 ? "That's less than half a millimeter, so the beam has to be very thin." : "That's half a millimeter or more, so you can see it on a plate.",
        proof: () => moving({}, () => [round(a), 0], (b) => b.t > t * 1e-6 - t * 0.5e-9, t * 1e-9).x * 1000,
      });
    },
    (r) => {
      const [atom, m] = r.pick(LONE), slope = r.pick([200, 300, 500, 800, 1000, 1500]), a = (9.27 * slope * 100) / m, v = r.pick([300, 500, 700]);
      return {
        question: `${capital(an(atom))} atom has a mass of ${num(m / 10)} × 10⁻²⁵ kg and a moment of 9.27 × 10⁻²⁴ J/T along the field. It flies at ${v} m/s through a field that grows by ${num(slope)} tesla per meter. How large is its sideways acceleration?`,
        right: { value: a, why: `The force is 9.27 × 10⁻²⁴ × ${num(slope)} = ${num(9.27e-24 * slope)} N. Divided by ${num(m / 10)} × 10⁻²⁵ kg, that's ${num(a)} m/s².` },
        wrong: [
          { value: a * 10, why: "You lost a power of ten in the division. Work out the powers on their own, and subtract the one in the denominator.", mistake: "unit-slip", work: [`${num(9.27e-24 * slope)} / (${num(m / 10)} × 10⁻²⁵), read as ${num(a * 10)}`] },
          { value: a / slope, why: "You left out the slope of the field, and without a slope there's no force at all.", mistake: "field-is-enough", work: [`9.27 × 10⁻²⁴ / (${num(m / 10)} × 10⁻²⁵) = ${num(a / slope)}`] },
          { value: a / 2, why: "The ½ belongs to the distance, ½ a t². The acceleration is just force divided by mass.", mistake: "lost-number", work: [`½ × ${num(a, 4)} = ${num(a / 2)}`] },
        ],
        typed: { unit: "m/s²", hint: "Start with the force, which is moment times slope. Then a = F / m." },
        solution: [`Force: μ_z × slope = 9.27 × 10⁻²⁴ × ${num(slope)} = ${num(9.27e-24 * slope)} N.`, `Acceleration: F / m = ${num(9.27e-24 * slope)} / (${num(m / 10)} × 10⁻²⁵).`, `That's ${num(a)} m/s², up or down depending on which way the spin points.`],
        sense: `That's ${num(a / 9.8, 2)} times the acceleration of gravity. Still, the atom only moves a little to the side, because it's through the magnet so quickly.`,
        proof: () => { const down = (z: number) => -9.27e-24 * slope * z, step = 1e-6; return (down(0) - down(step)) / step / (m * 1e-26); },
      };
    },
    (r) => {
      const [atom] = r.pick(LONE), [first, second] = r.pick([["up", "on its side"], ["down", "on its side"], ["up", "by 45°"], ["down", "by 60°"]] as const);
      return {
        question: `An uneven field splits a beam of ${atom} atoms into two lines. You let only the atoms of the "${first}" line go on into a second magnet of the same kind, turned ${second}. What comes out of it?`,
        right: ["Two lines again, along the new direction", "When you ask about a new direction, each atom again gives one of just two answers."],
        wrong: [
          ["One line, because these atoms are already sorted", "They're sorted along the old direction. The second magnet asks about a different one, and there each atom can still go either way.", "any-angle"],
          ["A smear, because they're now at an angle", "An ordinary arrow would do that. But an atom with j = ½ has only two values along any direction.", "any-angle"],
          ["Nothing, because the first magnet used up their magnetism", "Flying through a field doesn't take anything away. The atoms are just as magnetic as they were before.", "used-up"],
        ],
        solution: [`After the first magnet, all these atoms are "${first}" along the first direction.`, "The second field points a different way, so it sorts them by their μ along that new direction.", "For j = ½ there are two values along every direction, so you get two lines again."],
        sense: `If the second magnet were lined up with the first, they'd all go "${first}" again, and you'd see just one line.`,
        because: "The two lines aren't two kinds of atoms. If you send one kind alone through a turned magnet, it still splits.",
      };
    },
    (r) => {
      const [atom, j] = r.pick(BEAMS.filter((b) => Number.isInteger(b[1]))), top = r.pick([0.3, 0.6, 0.9, 1.2, 1.8, 2.4, 3]), m = r.pick(rungs(j).filter((x) => Math.abs(x) < j && x !== 0)), s = (top * m) / j;
      return either(r, {
        question: `An uneven field sorts ${atom} atoms with j = ${j}. The line of the highest rung, ${j}, is ${top} mm above the middle. How far from the middle is the line of the atoms on the rung ${half(m)}? Count upward as positive.`,
        right: { value: s, why: `The push is proportional to the number of the rung: ${top} × ${m < 0 ? `(${num(m)})` : m} / ${j} = ${num(s)} mm.` },
        wrong: [
          { value: -s, why: "The size is right, but look at the sign of the rung. Does the atom go the same way as the highest one, or the other way?", mistake: "lost-number", work: [`${num(-s)} mm`] },
          { value: Math.sign(s) * top, why: "You sent it to the outermost line, but only the highest and the lowest rungs go that far. The others land in between.", mistake: "all-line-up", work: [`Up or down: ${num(Math.sign(s) * top)} mm`] },
          { value: top * m, why: `The ${top} mm goes with the rung ${j}, not with a single step.`, mistake: "stopped-early", work: [`${top} × ${m < 0 ? `(${num(m)})` : m} = ${num(top * m)}`] },
        ],
        typed: { unit: "mm", hint: "The force is proportional to μ_z, and so to the number of the rung. How far apart are neighboring lines?" },
        solution: [`From the middle to the top line there are ${j} equal steps, one for each rung.`, `So neighboring lines are ${top} / ${j} = ${num(top / j)} mm apart.`, `The rung ${half(m)} is ${num(top / j)} × ${m < 0 ? `(${num(m)})` : m} = ${num(s)} mm from the middle.`],
        sense: "The lines are evenly spaced, and when j is a whole number, one of them goes straight ahead.",
        proof: () => { const all = rungs(j), gap = (2 * top) / (all.length - 1); return top - all.indexOf(m) * gap; },
      });
    },
  ],
  3: [
    (r) => {
      const [atom, m] = r.pick(LONE), slope = r.pick([300, 500, 800, 1000]), v = r.pick([400, 500, 600, 700, 800]), long = r.pick([3, 4, 5, 6]), after = r.pick([10, 20, 30, 50]), a = round((9.27 * slope * 100) / m), t1 = long / 100 / v, t2 = after / 100 / v, one = (a * t1 * t1) / 2 + a * t1 * t2, both = 2 * one * 1000;
      if (both < 0.1 || both > 25) return null;
      return {
        question: `${capital(atom)} atoms fly at ${v} m/s through ${long} cm of an uneven field, and then through ${after} cm of empty space to a plate. In the field they get a sideways acceleration of ${num(round(a))} m/s², half of them up and half of them down. How far apart are the two lines on the plate, in millimeters?`,
        right: { value: both * (round(a) / a), why: `In the field each atom moves ${num((a * t1 * t1) / 2 * 1000)} mm to the side, and then it drifts another ${num(a * t1 * t2 * 1000)} mm. With one line each way, that puts them ${num(both)} mm apart.` },
        wrong: [
          { value: both / 2, why: "That's how far one line is from the middle. The other one is just as far on the other side.", mistake: "stopped-early", work: [`${num((a * t1 * t1) / 2 * 1000, 4)} + ${num(a * t1 * t2 * 1000, 4)} = ${num(both / 2, 4)} mm`] },
          { value: a * t1 * t1 * 1000, why: "You stopped at the end of the magnet. But the atoms keep their sideways speed and drift on, all the way to the plate.", mistake: "one-change-only", work: [`2 × ½ a t² = ${num(a * t1 * t1 * 1000)} mm`] },
          { value: a * (t1 + t2) ** 2 * 1000, why: "You let the push go on all the way to the plate. Outside the magnet nothing pushes anymore, so the atoms just drift at a steady speed.", mistake: "one-change-only", work: [`2 × ½ × ${num(a)} × (${num(t1 + t2)})² = ${num(a * (t1 + t2) ** 2)} m`, `In millimeters: ${num(a * (t1 + t2) ** 2 * 1000)}`] },
        ],
        typed: { unit: "mm", hint: "There are two parts: ½ a t² in the field, then sideways speed times time on the way to the plate. And there are two lines." },
        solution: [`In the field, t = ${long / 100} / ${v} = ${num(t1)} s. Each atom moves ½ a t² = ${num((a * t1 * t1) / 2 * 1000)} mm to the side and ends up with the sideways speed a t = ${num(a * t1)} m/s.`, `After the magnet there's no push. The rest of the trip takes ${after / 100} / ${v} = ${num(t2)} s, so the atom drifts ${num(a * t1)} × ${num(t2)} = ${num(a * t1 * t2)} m, or ${num(a * t1 * t2 * 1000)} mm.`, `Together that's ${num(both / 2, 4)} mm to one side.`, `The other line is just as far on the other side, so they're ${num(both)} mm apart.`],
        sense: "Most of the sideways distance comes after the magnet, in free flight. That's why the plate is set so far back.",
        proof: () => { const end = moving({ vx: v }, (b) => [0, b.x < long / 100 ? round(a) : 0], (b) => b.x >= (long + after) / 100, t1 / 4000); return 2 * end.y * 1000; },
      };
    },
    (r) => {
      // Silver flies off at some 1,000 to 1,500 K. Copper and gold need more.
      const atom = r.pick(["silver", "silver", "copper", "gold"]), ovens: [number, number][] = atom === "silver" ? [[1000, 1250], [1200, 1500], [1300, 1000], [1000, 1500], [1500, 1000], [1400, 1120], [1100, 1375]] : [[1500, 1800], [1800, 1350], [1400, 1750], [1600, 1280], [1400, 1960]], [T1, T2] = r.pick(ovens), d = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), now = (d * T1) / T2, hot = T2 > T1;
      return either(r, {
        question: `In a sorting magnet the two lines of ${atom} are ${d} mm apart. The oven was at ${num(T1)} K, and now it's set to ${num(T2)} K. The kinetic energy of the atoms is proportional to that temperature. How far apart are the lines now?`,
        right: { value: now, why: `The sideways distance goes as t², so as one over v², and v² is proportional to the temperature: ${d} × ${num(T1)} / ${num(T2)} = ${num(now)} mm.` },
        wrong: [
          { value: (d * T2) / T1, why: `You have it upside down. ${hot ? "Hotter atoms are faster, so they spend less time in the field" : "Cooler atoms are slower, so they spend more time in the field"}.`, mistake: "turned-over", work: [`${d} × ${num(T2)} / ${num(T1)} = ${num((d * T2) / T1)}`] },
          { value: d * Math.sqrt(T1 / T2), why: "The time goes as one over the speed, and that's where the square root comes from. But the sideways distance goes with the square of the time.", mistake: "stopped-early", work: [`${d} × √(${num(T1)} / ${num(T2)}) = ${num(d * Math.sqrt(T1 / T2))}`] },
          { value: d * (T1 / T2) ** 2, why: "That's one square too many. It's v² that's proportional to the temperature, not v.", mistake: "turned-over", work: [`${d} × (${num(T1)} / ${num(T2)})² = ${num(d * (T1 / T2) ** 2)}`] },
        ],
        typed: { unit: "mm", hint: "How does the speed change with the temperature? Then how does the time change with the speed, and the sideways distance with the time?" },
        solution: ["The force on an atom doesn't depend on how fast it flies, so the acceleration stays the same.", "The time in the field, and on the way to the plate, goes as one over the speed. The sideways distance goes with the square of the time, so it goes as one over v².", "The kinetic energy ½ m v² is proportional to the temperature, so v² is too.", `So the distance changes by the factor ${num(T1)} / ${num(T2)}: ${d} × ${num(T1 / T2)} = ${num(now)} mm.`],
        sense: hot ? "Hotter atoms rush past, so the magnet has less time to move them to the side." : "Slower atoms feel the magnet for longer, so the lines move apart. The price is that a cooler oven gives off fewer atoms.",
        proof: () => { const aside = (T: number) => moving({ vx: Math.sqrt(T) }, () => [0, 1], (b) => b.x >= 1, 2e-6 * 40).y; return (d * aside(T2)) / aside(T1); },
      });
    },
    (r) => {
      const [atom, m] = r.pick(LONE), v = r.pick([400, 500, 600, 700]), long = r.pick([3, 4, 5, 8, 10]), gap = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1]), t = long / 100 / v, a = (gap / 1000) / (t * t), slope = (a * m * 1e-26) / 9.27e-24;
      if (slope < 50 || slope > 3000) return null;
      return {
        question: `You want to sort ${atom} atoms (${num(m / 10)} × 10⁻²⁵ kg, moment ±9.27 × 10⁻²⁴ J/T along the field) that fly at ${v} m/s. Right at the end of a magnet ${long} cm long, the two lines should be ${gap} mm apart. By how many tesla per meter does the field have to change across the beam?`,
        right: { value: slope, why: `Each line moves ${num(gap / 2)} mm in ${num(t)} s, so a = ${num(a)} m/s². The force m a is ${num(a * m * 1e-26)} N, and dividing by the moment gives ${num(slope)} T/m.` },
        wrong: [
          { value: 2 * slope, why: `Each line only has to move half of the ${gap} mm, because the other one moves the other way.`, mistake: "stopped-early", work: [`a = 2 × ${gap} × 10⁻³ / t² = ${num(2 * a)}`, `That gives ${num(2 * slope)} T/m`] },
          { value: slope / 2, why: "The ½ got lost: s = ½ a t² gives a = 2 s / t².", mistake: "lost-number", work: [`a = ${num(gap / 2)} × 10⁻³ / t² = ${num(a / 2)}`, `That gives ${num(slope / 2)} T/m`] },
          { value: slope / 100, why: "That's tesla per centimeter, and the question asks for tesla per meter.", mistake: "unit-slip", work: [`${num(slope / 100)} T/cm`] },
        ],
        typed: { unit: "T/m", hint: "Work backward: from the distance to the acceleration, then to the force, then to the slope." },
        solution: [`Each line has to move ${num(gap / 2)} mm to the side in the time t = ${long / 100} / ${v} = ${num(t)} s.`, `From s = ½ a t² we get a = 2 s / t² = ${num(a)} m/s².`, `The force is m a = ${num(m / 10)} × 10⁻²⁵ × ${num(a)} = ${num(a * m * 1e-26)} N.`, `That has to equal moment times slope, so the slope is ${num(a * m * 1e-26)} / (9.27 × 10⁻²⁴) = ${num(slope)} T/m.`],
        sense: slope > 1000 ? `That's ${num(slope / 100, 2)} tesla per centimeter, even steeper than Stern and Gerlach had it. A longer magnet or slower atoms would help.` : `That's ${num(slope / 100, 2)} tesla per centimeter. Stern and Gerlach had about 10.`,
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
      question: `A beam of molecules flies through Rabi's three magnets, and the middle one has a steady field of ${B} tesla. The nuclei of ${name} flip at ${per} million swings a second per tesla. At what frequency of the small field does the count drop?`,
      right: { value: f, why: `The step is proportional to the steady field: ${per} × ${B} = ${num(f)} MHz.` },
      wrong: [
        { value: per / B, why: "You have it upside down. A stronger steady field makes the step larger, so the frequency gets higher.", mistake: "turned-over", work: [`${per} / ${B} = ${num(per / B)}`] },
        { value: per, why: "That's the frequency in 1 tesla.", mistake: "stopped-early" },
        { value: 28000 * B, why: "That's for an electron spin. A nucleus is a far weaker magnet.", mistake: "wrong-particle", work: [`28,000 × ${B} = ${num(28000 * B)}`] },
        { value: 2 * f, why: "The 2 for the whole step is already included in the frequency per tesla.", mistake: "lost-number", work: [`2 × ${per} × ${B} = ${num(2 * f)}`] },
      ],
      typed: { unit: "MHz", hint: "How does the step between the two levels depend on the steady field?" },
      solution: ["The nuclei flip when h f is as large as the step between the two levels, and that step is proportional to the steady field.", `In 1 tesla, ${name} nuclei need ${per} MHz.`, `In ${B} tesla that makes ${per} × ${B} = ${num(f)} MHz.`],
      sense: "Only the steady field and the kind of nucleus decide this. The small field has no say in it.",
      proof: () => dip(mu * 1e-26, B) / 1e6,
    });
    if (kind === 1) return either(r, {
      question: `Nuclei of ${name} flip at ${per} million swings a second per tesla. You put them in a magnet whose field you don't know, and you find the dip at ${num(f)} MHz. How strong is the field?`,
      right: { value: B, why: `${num(f)} / ${per} = ${B} T.` },
      wrong: [
        { value: per / f, why: "You have it upside down. A higher frequency means a stronger field.", mistake: "turned-over", work: [`${per} / ${num(f)} = ${num(per / f)}`] },
        { value: B / 2, why: "The 2 for the step from down to up is already included in the number per tesla.", mistake: "lost-number", work: [`${num(f)} / (2 × ${per}) = ${num(B / 2)}`] },
        { value: f / 28, why: "The 28 belongs to electrons, and there it's billions, not millions.", mistake: "wrong-particle", work: [`${num(f)} / 28 = ${num(f / 28)}`] },
      ],
      typed: { unit: "T", hint: "How many times the frequency for 1 tesla is this?" },
      solution: ["The frequency of the dip is proportional to the steady field.", `In 1 tesla it would be ${per} MHz. Here it's ${num(f)} MHz, so the field is ${num(f)} / ${per} = ${B} T.`],
      sense: "The same trick with a bottle of water and a radio gives you a very precise way to measure magnetic fields.",
      proof: () => solve((b) => (2 * mu * 1e-26 * b) / PLANCK - f * 1e6, 0, 20),
    });
    const [sub, k] = r.pick([["cut in half", 0.5], ["doubled", 2], ["made three times as strong", 3], ["made five times as strong", 5]] as const);
    return {
      question: `Nuclei of ${name} in a steady field of ${B} tesla have their dip at ${num(f)} MHz. Now the small swinging field is ${sub}, and nothing else changes. Where is the dip now?`,
      right: { text: `Still at ${num(f)} MHz`, value: f, why: "The dip sits where h f matches the step between the levels, and only the steady field sets that step." },
      wrong: [
        { text: `At ${num(f * k)} MHz`, value: f * k, why: "The small field doesn't make the step. It only pushes the nuclei over it.", mistake: "stronger-is-faster" },
        { text: "Nowhere special, because they flip at every frequency", value: "every", why: "The small field is still far weaker than the steady one. Away from the right rhythm its pushes help and hinder in turn, so hardly anything flips.", mistake: "stronger-is-faster" },
        { text: `At ${num(f + f * k)} MHz`, value: f + f * k, why: "The two fields don't add up like that. The small one points sideways and swings back and forth.", mistake: "stronger-is-faster" },
      ],
      solution: ["The photon has to bring exactly the step, h f = 2 μ B, and the B in there is the steady field.", "The small field has nothing to do with the size of the step.", "It decides how fast the nuclei flip and how sharp the dip is, but the dip stays where it is."],
      sense: "If you make the small field weaker and give the nuclei more time, the dip gets narrower, and you can read off its position more precisely.",
      proof: () => round(dip(mu * 1e-26, B) / 1e6, 4),
    };
  }
  if (level === 2) {
    const [name, per, mu] = r.pick(PAIRS), kind = r.int(0, 1), B = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 3]), f = round(per * B, 4);
    if (kind === 0) return either(r, {
      question: `Nuclei of ${name} have two levels, ±μ B. In ${B} tesla they flip at ${num(f)} million swings a second. With h = 6.63 × 10⁻³⁴ J·s, how strong a magnet μ is one of these nuclei?`,
      right: { value: (0.0663 * f) / (2 * B), why: `μ = h f / (2 B) = 6.63 × ${num(f)} / (2 × ${B}) = ${num((6.63 * f) / (2 * B))}, and the power of ten is −34 + 6 = −28.` },
      wrong: [
        { value: (0.0663 * f) / B, why: "The step goes from −μ B up to +μ B. That's twice μ B, so you have to divide by 2.", mistake: "lost-number", work: [`6.63 × ${num(f)} / ${B} = ${num((6.63 * f) / B)}, times 10⁻²⁸`] },
        { value: (6.63 * f) / (2 * B), why: `Your digits are right. But ${num((6.63 * f) / (2 * B))} × 10⁻²⁸ is ${num((0.0663 * f) / (2 * B))} × 10⁻²⁶.`, mistake: "unit-slip", work: [`${num((6.63 * f) / (2 * B))} × 10⁻²⁸`] },
        { value: (0.0663 * f * B) / 2, why: "You multiplied by the field. But in a strong field even a weak magnet has a large step, so you have to divide by B.", mistake: "turned-over", work: [`6.63 × ${num(f)} × ${B} / 2 = ${num((6.63 * f * B) / 2)}, times 10⁻²⁸`] },
        { value: (0.0663 * f) / 2, why: `That would be right in 1 tesla.`, mistake: "stopped-early", work: [`6.63 × ${num(f)} / 2 = ${num((6.63 * f) / 2)}, times 10⁻²⁸`] },
      ],
      typed: { unit: "J/T", hint: "Solve h f = 2 μ B for μ, and give the powers of ten a line of their own." },
      solution: ["The photon brings the whole step, from −μ B up to +μ B, so h f = 2 μ B.", `That gives μ = h f / (2 B). The digits are 6.63 × ${num(f)} / (2 × ${B}) = ${num((6.63 * f) / (2 * B))}.`, `The powers of ten are −34 + 6 = −28, so μ = ${num((0.0663 * f) / (2 * B))} × 10⁻²⁶ J/T.`],
      sense: "One Bohr magneton is 927 of these units, so nuclei really are far weaker magnets than atoms.",
      proof: () => solve((m) => dip(m * 1e-26, B) / 1e6 - f, 0.01, 10),
    }, -26);
    return either(r, {
      question: `A nucleus of ${name} is a magnet of ${round(mu, 3)} × 10⁻²⁶ J/T that points up or down. What frequency flips it in ${B} tesla? Use h = 6.63 × 10⁻³⁴ J·s.`,
      right: { value: (2 * round(mu, 3) * B * 100) / 6.63, why: `f = 2 μ B / h = 2 × ${round(mu, 3)} × ${B} / 6.63 = ${num((2 * round(mu, 3) * B) / 6.63)}, times 10⁸ swings a second.` },
      wrong: [
        { value: (round(mu, 3) * B * 100) / 6.63, why: "That only takes you from the middle to the upper level. The nucleus starts at the bottom, so the step is twice as large.", mistake: "lost-number", work: [`${round(mu, 3)} × ${B} / 6.63 = ${num((round(mu, 3) * B) / 6.63)}`] },
        { value: (2 * round(mu, 3) * 100) / 6.63 / B, why: "The field ended up on the wrong side. A stronger field makes a larger step.", mistake: "turned-over", work: [`2 × ${round(mu, 3)} / (6.63 × ${B}) = ${num((2 * round(mu, 3)) / 6.63 / B)}`] },
        { value: (4 * PI * round(mu, 3) * B * 100) / 6.63, why: "There's a 2π too many. With h you get swings a second, and the 2π only comes in with ħ and radians.", mistake: "lost-number", work: [`2π × ${num((2 * round(mu, 3) * B * 100) / 6.63)} = ${num((4 * PI * round(mu, 3) * B * 100) / 6.63)}`] },
      ],
      typed: { unit: "MHz", hint: "h f = 2 μ B. The powers of ten are −26 + 34 = 8, and a million is 10⁶." },
      solution: ["To flip the nucleus, a photon has to bring the whole step from −μ B up to +μ B, so h f = 2 μ B.", `The digits are 2 × ${round(mu, 3)} × ${B} / 6.63 = ${num((2 * round(mu, 3) * B) / 6.63)}, and the powers of ten are −26 + 34 = 8.`, `So f = ${num((2 * round(mu, 3) * B) / 6.63)} × 10⁸ swings a second, or ${num((2 * round(mu, 3) * B * 100) / 6.63)} MHz.`],
      sense: "It's a radio frequency, as it is for every nucleus in any magnet we can build.",
      proof: () => dip(round(mu, 3) * 1e-26, B) * (PLANCK / 6.63e-34) / 1e6,
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [name, j, per] = r.pick(LADDERS), B = r.pick([0.2, 0.3, 0.5, 0.8, 1, 1.5, 2]), f = round(per * B), top = (j * 0.0663 * f) / B;
    return {
      question: `A nucleus of ${name} has j = ${half(j)}, so it has ${2 * j + 1} levels, evenly spaced from −μ B to +μ B. A photon can lift it by one step at a time. In ${B} tesla the dip is at ${num(f)} MHz. How strong is the magnet μ of this nucleus on its highest rung, in units of 10⁻²⁶ J/T? Use h = 6.63 × 10⁻³⁴ J·s.`,
      right: { value: top, why: `One step is h f = ${num(6.63 * f)} × 10⁻²⁸ J. There are ${2 * j} steps from −μ B to +μ B, so μ B is ${j} steps, and that makes μ = ${num(top)} × 10⁻²⁶ J/T.` },
      wrong: [
        { value: top / (2 * j), why: "You used h f = 2 μ B. That's for two levels, where one step is the whole ladder. Here one step is only a part of it.", mistake: "lost-number", work: [`h f / (2 B) = ${num((0.0663 * f) / (2 * B))}`] },
        { value: 2 * top, why: "The whole ladder, from −μ B to +μ B, is 2 μ B and not μ B.", mistake: "lost-number", work: [`${2 * j} steps / B = ${num(2 * top)}`] },
        { value: ((2 * j + 1) * 0.0663 * f) / (2 * B), why: `There are ${2 * j + 1} levels, but only ${2 * j} steps between them.`, mistake: "stopped-early", work: [`${2 * j + 1} × h f / (2 B) = ${num(((2 * j + 1) * 0.0663 * f) / (2 * B))}`] },
      ],
      typed: { unit: "× 10⁻²⁶ J/T", hint: "How many steps are there from the bottom to the top? And how big is the whole ladder, in terms of μ B?" },
      solution: [`One step is h f = 6.63 × 10⁻³⁴ × ${num(f)} × 10⁶ = ${num(6.63 * f)} × 10⁻²⁸ J.`, `The ladder has ${2 * j + 1} levels, so it has ${2 * j} steps, and all of them together make 2 μ B.`, `2 μ B = ${2 * j} × ${num(6.63 * f)} × 10⁻²⁸ J, so μ = ${num((2 * j * 6.63 * f) / (2 * B))} × 10⁻²⁸ J/T.`, `That's ${num(top)} × 10⁻²⁶ J/T.`],
      sense: "With j = ½ there would be just one step, and you'd be back at the formula from the lesson.",
      proof: () => solve((m) => { const levels = rungs(j).map((x) => (-m * 1e-26 * B * x) / j).toSorted((a, b) => a - b); return (levels[1] - levels[0]) / 6.63e-34 / 1e6 - f; }, 0.01, 50),
    };
  }
  if (kind === 1) {
    const small = r.pick([2, 5, 10, 15, 20, 25]), B = r.pick([1.5, 3, 7]), quarter = r.chance(0.5), t = (quarter ? 0.25 : 0.5) / (42.6 * small) * 1e6 / 1000;
    return {
      question: `In ${B} tesla a radio pulse at 42.6 × ${B} = ${num(42.6 * B)} MHz acts on the protons in a sample. Watch it from a merry-go-round that turns along with the protons. From there the steady field seems to be gone, and the small field of the pulse, ${small} millionths of a tesla, stands still and points sideways. How long does the pulse have to last to tip the protons ${quarter ? "by a quarter turn, from upright to sideways" : "all the way over, by half a turn"}, in milliseconds?`,
      right: { value: t, why: `They circle around the small field 42.6 × ${small} = ${num(42.6 * small)} times a second. ${quarter ? "A quarter" : "Half a"} turn takes ${quarter ? "¼" : "½"} / ${num(42.6 * small)} s = ${num(t)} ms.` },
      wrong: [
        { value: t * (quarter ? 4 : 2), why: "That's a whole turn, and after a whole turn the protons are back where they started.", mistake: "stopped-early", work: [`1 / ${num(42.6 * small)} s = ${num(1000 / (42.6 * small))} ms`] },
        { value: (quarter ? 0.25 : 0.5) / (42.6e6 * B) * 1000, why: `You used the steady field of ${B} tesla. It makes the protons circle, but seen from the merry-go-round only the small field is left to tip them.`, mistake: "field-is-enough", work: [`${quarter ? "¼" : "½"} / (${num(42.6 * B)} × 10⁶) s = ${num(((quarter ? 0.25 : 0.5) / (42.6e6 * B)) * 1000)} ms`] },
        { value: t / TURN, why: "There's a 2π too many. The 42.6 million already counts whole turns.", mistake: "lost-number", work: [`${num(t)} / (2π) = ${num(t / TURN)}`] },
      ],
      typed: { unit: "ms", hint: "A proton circles 42.6 million times a second per tesla. Seen from the merry-go-round, that's true for the small field as well." },
      solution: ["Seen from the merry-go-round, only the small sideways field is left, and the protons circle around it as they would around any field.", `They make 42.6 × 10⁶ × ${small} × 10⁻⁶ = ${num(42.6 * small)} turns a second.`, `${quarter ? "A quarter of a turn" : "Half a turn"} takes ${quarter ? "0.25" : "0.5"} / ${num(42.6 * small)} = ${num(t / 1000)} s, or ${num(t)} ms.`],
      sense: "The pulse is many thousands of times weaker than the steady field, but it can still tip the protons because it pushes in the right rhythm on every single turn.",
      proof: () => { let angle = 0, time = 0; const rate = (2 * PROTON_MU * small * 1e-6) / PLANCK, dt = t / 1000 / 2000; while (angle < (quarter ? 0.25 : 0.5) && time < 1) { angle += rate * dt; time += dt; } return time * 1000; },
    };
  }
  const B = r.pick([0.34, 0.35, 0.5, 1, 1.2, 3.4]), swap = r.chance(0.5), eF = 28 * B, want = r.pick([0.5, 1, 1.5, 3, 7]);
  return swap ? {
    question: `A photon that can flip an electron spin in ${B} tesla could flip a proton only in a much stronger field. How strong would that field have to be? An electron spin takes 28 GHz per tesla, and a proton takes 42.6 MHz per tesla.`,
    right: { value: (eF * 1000) / 42.6, why: `The photon has 28 × ${B} = ${num(eF)} GHz, or ${num(eF * 1000)} MHz. Divided by 42.6 MHz per tesla, that's ${num((eF * 1000) / 42.6)} T.` },
    wrong: [
      { value: eF / 42.6, why: "A billion is a thousand million, so you have to convert the gigahertz to megahertz first.", mistake: "unit-slip", work: [`${num(eF)} / 42.6 = ${num(eF / 42.6)}`] },
      { value: 28000 / 42.6, why: `That's how many times stronger the electron is as a magnet. The field has to be that many times ${B} tesla.`, mistake: "stopped-early", work: [`28,000 / 42.6 = ${num(28000 / 42.6)}`] },
      { value: (B * 42.6) / 28000, why: "You have it upside down. The proton is the weaker magnet, so it needs the stronger field.", mistake: "turned-over", work: [`${B} × 42.6 / 28,000 = ${num((B * 42.6) / 28000)}`] },
    ],
    typed: { unit: "T", hint: "It's the same photon both times. What's its frequency?" },
    solution: [`The photon has 28 × ${B} = ${num(eF)} GHz, which is ${num(eF * 1000)} MHz.`, "That same photon has to match the proton's step, which takes 42.6 MHz per tesla.", `So B = ${num(eF * 1000)} / 42.6 = ${num((eF * 1000) / 42.6)} T.`],
    sense: "No steady magnet on Earth is that strong. That's why we flip electrons with microwaves and protons with radio waves.",
    proof: () => (EXACT_MUB * B) / PROTON_MU,
  } : {
    question: `A sample in a scanner of ${want} tesla absorbs radio waves of ${num(42.6 * want)} MHz. Now the same transmitter is used on electron spins, which take 28 GHz per tesla. In what field do they flip, in thousandths of a tesla?`,
    right: { value: (42.6 * want) / 28, why: `${num(42.6 * want)} MHz is ${num((42.6 * want) / 1000)} GHz. Divided by 28 GHz per tesla, that's ${num((42.6 * want) / 28000)} T, or ${num((42.6 * want) / 28)} thousandths.` },
    wrong: [
      { value: want * 1000, why: "That's the field for protons. An electron spin is a magnet 658 times as strong, so it needs far less field.", mistake: "wrong-particle", work: [`${want} T`] },
      { value: (28 / (42.6 * want)) * 1000, why: "You have it upside down. A low frequency means a weak field.", mistake: "turned-over", work: [`28 / ${num(42.6 * want)} = ${num(28 / (42.6 * want))}`] },
      { value: (42.6 * want) / 56, why: "The 2 for the step from down to up is already included in the 28 GHz per tesla.", mistake: "lost-number", work: [`${num(42.6 * want)} / 56 = ${num((42.6 * want) / 56)}`] },
    ],
    typed: { unit: "thousandths of a tesla", hint: "The photon stays the same. What's its frequency in gigahertz?" },
    solution: [`The photon has ${num(42.6 * want)} MHz, which is ${num((42.6 * want) / 1000)} GHz.`, "An electron spin needs 28 GHz per tesla.", `B = ${num((42.6 * want) / 1000)} / 28 = ${num((42.6 * want) / 28000)} T, or ${num((42.6 * want) / 28)} thousandths of a tesla.`],
    sense: "You can make a field like that with a coil on a table.",
    proof: () => ((PROTON_MU * want) / EXACT_MUB) * 1000,
  };
};

/* ---------- 3. Field against heat ---------- */

const CROWD = ["the copper atoms in a blue salt", "the unpaired electrons in a crystal", "a layer of free electron spins", "the magnetic atoms in a cooling salt"] as const;

const contest = (r: Random, level: Level): Made | null => {
  const what = r.pick(CROWD);
  if (level === 1) {
    const kind = r.int(0, 2), T = r.pick([1, 2, 4, 10, 20, 77, 100, 300]), B = r.pick([0.5, 1, 2, 3, 5, 8]), x = (X * B) / T;
    if (kind === 0) return either(r, {
      question: `For electron spins x = μ B/kT = 0.672 × B/T. How large is x for ${what} in ${B} tesla at ${T} K?`,
      right: { value: x, why: `0.672 × ${B} / ${T} = ${num(x)}.` },
      wrong: [
        { value: (X * T) / B, why: "You have it upside down. More heat has to make x smaller, because heat works against the field.", mistake: "turned-over", work: [`0.672 × ${T} / ${B} = ${num((X * T) / B)}`] },
        { value: X / T, why: `That's for 1 tesla, and the field here is ${B < 1 ? "weaker" : "stronger"}.`, mistake: "one-change-only", work: [`0.672 / ${T} = ${num(X / T)}`] },
        { value: X * B, why: `That's for 1 K, and the temperature here is ${T} K.`, mistake: "one-change-only", work: [`0.672 × ${B} = ${num(X * B)}`] },
        { value: 2 * x, why: "The step between the two levels is 2 μ B, that's true. But x is defined with just one μ B.", mistake: "lost-number", work: [`2 × ${num(x)} = ${num(2 * x)}`] },
      ],
      typed: { unit: "", hint: "The field goes on top and the temperature goes on the bottom." },
      solution: ["x compares the magnetic energy μ B with the energy of heat, kT.", `For electron spins that's 0.672 × B/T = 0.672 × ${B} / ${T} = ${num(x)}.`],
      sense: x < 0.1 ? "That's much less than 1, so heat wins easily and only a small part is lined up." : x > 1 ? "That's more than 1, so the field wins and most of them line up." : "It's less than 1 but not tiny, so heat is ahead, but a fair part is lined up.",
      proof: () => (EXACT_MUB * B) / (BOLTZMANN * T),
    });
    if (kind === 1) {
      const y = r.pick([0.1, 0.2, 0.3, 0.5, 0.8, 1, 1.5]), ratio = Math.exp(2 * y);
      return {
        question: `For ${what}, x = μ B/kT is ${y}. For each one that points against the field, how many point along it?`,
        right: { value: ratio, why: `The number along goes as e^x and the number against as e^(−x), so the ratio is e^(${num(2 * y)}) = ${num(ratio)}.` },
        wrong: [
          { value: Math.exp(y), why: "That compares the lower level with the middle. The step from the lower to the upper level is twice as large, so the exponent is 2x.", mistake: "lost-number", work: [`e^(${y}) = ${num(Math.exp(y))}`] },
          { value: Math.tanh(y), why: "That's the surplus: along minus against, divided by all of them. The question asks for the ratio of the two.", mistake: "share-for-net", work: [`tanh ${y} = ${num(Math.tanh(y))}`] },
          { value: 1 / ratio, why: "You have it upside down. The energy is lower along the field, so that's where more of them are.", mistake: "turned-over", work: [`e^(−${num(2 * y)}) = ${num(1 / ratio)}`] },
          { value: 1 + 2 * y, why: "That only works when x is small.", mistake: "straight-on", work: [`1 + 2 × ${y} = ${num(1 + 2 * y)}`] },
        ],
        typed: { unit: "", hint: "Each number goes as e^(−energy/kT). The energies are −μ B and +μ B." },
        solution: ["By Boltzmann's rule, the number on a level goes as e^(−energy/kT).", `Along the field that's e^x, and against it e^(−x). With x = ${y} you get ${num(Math.exp(y))} and ${num(Math.exp(-y))}.`, `So the ratio is ${num(Math.exp(y))} / ${num(Math.exp(-y))} = ${num(ratio)}.`],
        sense: "Without a field x would be 0 and the ratio would be 1, just as it should be.",
        proof: () => { const left = settle(y); return (1 + left) / (1 - left); },
      };
    }
    const along = r.int(51, 95), all = r.pick([100, 1000, 10000]), up = (along * all) / 100, net = 2 * along - 100;
    return either(r, {
      question: `Out of ${num(all)} magnets in ${/salt/.test(what) ? "a salt" : "a crystal"}, ${num(up)} point along the field and ${num(all - up)} against it. What percentage of the full magnetization is that?`,
      right: { value: net, why: `The ${num(all - up)} against cancel ${num(all - up)} of those along. That leaves ${num(2 * up - all)} out of ${num(all)}, or ${net} percent.` },
      wrong: [
        { value: along, why: "That's the share along the field. The ones against it cancel some of them.", mistake: "share-for-net", work: [`${num(up)} / ${num(all)} = ${along} percent`] },
        { value: (100 * (2 * up - all)) / up, why: `You divided only by the ones along the field. The full amount is all ${num(all)} of them.`, mistake: "share-for-net", work: [`${num(2 * up - all)} / ${num(up)} = ${num((100 * (2 * up - all)) / up)} percent`] },
        { value: 100 - along, why: "That's the share against the field.", mistake: "share-for-net", work: [`${num(all - up)} / ${num(all)} = ${100 - along} percent`] },
      ],
      typed: { unit: "%", hint: "Each one against cancels one along. How many are left over, out of all of them?" },
      solution: [`Each magnet against the field cancels one along it, so ${num(up)} − ${num(all - up)} = ${num(2 * up - all)} are left over.`, `The full amount would be all ${num(all)}, so you have ${num(2 * up - all)} / ${num(all)} = ${net} percent.`],
      sense: "With 50 along and 50 against you'd get zero, and with all of them along you'd get 100 percent.",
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
        { value: 100 * x, why: `You used the rule for small x. Here x is ${num(x)}, so the curve has already started to bend${x > 1 ? ", and more than 100 percent is impossible" : ""}.`, mistake: "straight-on", work: [`M/(N μ) = x = ${num(x)}`] },
        { value: (100 + M) / 2, why: "That's the share that points along the field. You still have to subtract the ones against it.", mistake: "share-for-net", work: [`e^x / (e^x + e^(−x)) = ${num((100 + M) / 200)}`] },
        { value: M / 100, why: "That's the share as a plain fraction, not as a percentage.", mistake: "unit-slip", work: [`tanh ${num(x)} = ${num(M / 100)}`] },
        { value: 100, why: "Not all of them line up, because heat still turns some of them over.", mistake: "all-line-up" },
      ],
      typed: { unit: "%", hint: "Find x first. Is it small? If not, use (e^x − e^(−x)) / (e^x + e^(−x))." },
      solution: [`First compare field and heat: x = 0.672 × ${B} / ${T} = ${num(x)}, which isn't small.`, `Then e^x = ${num(Math.exp(x), 4)} and e^(−x) = ${num(Math.exp(-x), 4)}, and that's the ratio of the magnets along to the ones against.`, `The surplus is ${num(Math.exp(x), 4)} − ${num(Math.exp(-x), 4)} = ${num(Math.exp(x) - Math.exp(-x))}, out of a total of ${num(Math.exp(x) + Math.exp(-x))}.`, `That's ${num(M / 100)}, or ${num(M)} percent.`],
      sense: `It's less than the ${num(100 * x)} percent from the straight rule, as it has to be, because the curve bends and never passes 100.`,
      proof: () => 100 * settle(x),
    };
    if (kind === 1) {
      const N = r.pick([1000, 2000, 5000, 10000]), up = N / (1 + Math.exp(-2 * x));
      return {
        question: `You have ${num(N)} electron spins in ${B} tesla at ${T} K. On average, how many of them point along the field? For electron spins x = 0.672 × B/T.`,
        right: { value: up, why: `Here x = ${num(x)}. The share along is e^x / (e^x + e^(−x)) = ${num(up / N)}, and that times ${num(N)} is ${num(up)}.` },
        wrong: [
          { value: N * Math.tanh(x), why: "That's the surplus, what's left after the ones against have canceled as many along. The question asks how many point along the field.", mistake: "share-for-net", work: [`${num(N)} × tanh ${num(x)} = ${num(N * Math.tanh(x))}`] },
          { value: N, why: "Heat keeps turning some of them over, even when it's cold.", mistake: "all-line-up", work: [`All ${num(N)}`] },
          { value: N - up, why: "Those are the ones against the field.", mistake: "turned-over", work: [`${num(N)} × e^(−x) / (e^x + e^(−x)) = ${num(N - up)}`] },
          { value: N / 2, why: "That's what you'd get without a field.", mistake: "stopped-early", work: [`${num(N)} / 2 = ${num(N / 2)}`] },
        ],
        typed: { unit: "spins", hint: "The numbers on the two levels go as e^x and e^(−x). What share of the total is the first one?" },
        solution: [`x = 0.672 × ${B} / ${T} = ${num(x)}.`, `The numbers along and against go as e^x = ${num(Math.exp(x))} and e^(−x) = ${num(Math.exp(-x))}.`, `So the share along is ${num(Math.exp(x))} / (${num(Math.exp(x))} + ${num(Math.exp(-x))}) = ${num(up / N)}.`, `Out of ${num(N)} spins, that's about ${num(up)}.`],
        sense: "It's more than half, because the field helps, but not all of them, because of the heat.",
        proof: () => (N * (1 + settle(x))) / 2,
      };
    }
    const g = Math.exp(2 * x), up = Math.round(1000 * (g / (1 + g))), down = 1000 - up, y = Math.log(up / down) / 2;
    return {
      question: `In ${B} tesla, ${num(up)} out of 1,000 electron spins point along the field and ${num(down)} against it. How cold is the sample? For electron spins the ratio of the two numbers is e^(2x), with x = 0.672 × B/T.`,
      right: { value: (X * B) / y, why: `The ratio is ${num(up / down)}, so 2x = ln ${num(up / down)} = ${num(2 * y)} and x = ${num(y, 4)}. That gives T = 0.672 × ${B} / ${num(y, 4)} = ${num((X * B) / y)} K.` },
      wrong: [
        { value: (X * B) / (2 * y), why: "The logarithm gives you 2x, not x, because the step between the levels is twice μ B.", mistake: "lost-number", work: [`T = 0.672 × ${B} / ${num(2 * y)} = ${num((X * B) / (2 * y))} K`] },
        { value: (X * B) / ((up - down) / 1000), why: `You used the surplus, ${num((up - down) / 1000)}, as x. That only works when x is small.`, mistake: "straight-on", work: [`T = 0.672 × ${B} / ${num((up - down) / 1000)} = ${num((X * B) / ((up - down) / 1000))} K`] },
        { value: y / (X * B), why: "You have it upside down. T is in the denominator of x, so T goes as one over x.", mistake: "turned-over", work: [`${num(y, 4)} / (0.672 × ${B}) = ${num(y / (X * B))}`] },
      ],
      typed: { unit: "K", hint: "Take the natural logarithm of the ratio, and you have 2x." },
      solution: [`The ratio of along to against is ${num(up)} / ${num(down)} = ${num(up / down)}.`, `By Boltzmann's rule that's e^(2x). So 2x = ln ${num(up / down)} = ${num(2 * y)}, and x = ${num(y, 4)}.`, `Since x = 0.672 × B/T, we get T = 0.672 × ${B} / ${num(y, 4)} = ${num((X * B) / y)} K.`],
      sense: "So counting spins gives you a thermometer, and it even works where it's far too cold for an ordinary one.",
      proof: () => solve((t) => (up - down) / 1000 - settle((X * B) / t), 0.05, 60),
    };
  }
  const kind = r.int(0, 2), T = r.pick([0.5, 1, 2, 4.2, 10, 77]);
  if (kind === 0) {
    const share = r.pick([25, 40, 50, 60, 75, 80, 90, 95, 99]), x = Math.atanh(share / 100), B = (x * T) / X;
    return {
      question: `How strong a field does it take to bring ${what} to ${share} percent of the full magnetization at ${T} K? For electron spins x = 0.672 × B/T.`,
      right: { value: B, why: `For tanh x = ${share / 100} you need e^(2x) = ${num((100 + share) / (100 - share))}, so x = ${num(x, 4)}. Then B = ${num(x, 4)} × ${T} / 0.672 = ${num(B)} T.` },
      wrong: [
        { value: ((share / 100) * T) / X, why: `You set x = ${share / 100}, but that's the rule for small x. The closer you get to the top, the more field each extra percent takes.`, mistake: "straight-on", work: [`${share / 100} × ${T} / 0.672 = ${num(((share / 100) * T) / X)}`] },
        { value: 2 * B, why: "The logarithm gave you 2x, so you still have to cut it in half.", mistake: "lost-number", work: [`${num(2 * x, 4)} × ${T} / 0.672 = ${num(2 * B)}`] },
        ...(share > 50 ? [{ value: (Math.log(share / (100 - share)) / 2 * T) / X, why: `In this field ${share} out of 100 point along it. But you still have to subtract the ${100 - share} against it, so less than that is left over.`, mistake: "share-for-net", work: [`e^(2x) = ${share} / ${100 - share}, so x = ${num(Math.log(share / (100 - share)) / 2, 4)}`, `${num(Math.log(share / (100 - share)) / 2, 4)} × ${T} / 0.672 = ${num(((Math.log(share / (100 - share)) / 2) * T) / X)}`] }] : []),
      ],
      typed: { unit: "T", hint: `Out of 100, how many have to point along and how many against, so that ${share} are left over? Their ratio is e^(2x).` },
      solution: [`To have ${share} left over out of 100, you need ${num((100 + share) / 2)} along and ${num((100 - share) / 2)} against.`, `Their ratio is ${num((100 + share) / (100 - share))}, and that's e^(2x). So x = ½ ln ${num((100 + share) / (100 - share))} = ${num(x, 4)}.`, `Since x = 0.672 × B/T, we get B = ${num(x, 4)} × ${T} / 0.672 = ${num(B)} T.`],
      sense: B > 45 ? "No steady magnet is that strong, so you can't get there at this temperature. You'd have to cool the sample." : "The last few percent are the hardest. To get the full 100 percent you'd need an infinite field.",
      proof: () => solve((b) => settle((X * b) / T) - share / 100, 0, 2000),
    };
  }
  if (kind === 1) {
    const n = r.pick([10, 20, 50, 100, 200, 500, 1000]), hot = r.pick([4, 10, 77, 100, 200, 300]), B = r.pick([0.05, 0.1, 0.2, 0.5, 1]), y = (X * n * B) / hot;
    if (y < 0.3 || y > 2.2) return null;
    return {
      question: `In tiny grains of iron, ${num(n)} electron spins hold together so tightly that they can only turn over all at once, like one big magnet. Assume that each grain can only point along the field or against it. What percentage of the full magnetization do these grains give in ${B} tesla at ${hot} K? For a single spin x = 0.672 × B/T.`,
      right: { value: 100 * Math.tanh(y), why: `The grain is a magnet ${num(n)} times as strong, so x = ${num(n)} × 0.672 × ${B} / ${hot} = ${num(y)}, and tanh ${num(y)} = ${num(Math.tanh(y))}.` },
      wrong: [
        { value: (100 * X * B) / hot, why: "That's for single spins, which heat can turn over one by one. Here it has to turn a whole grain at once, and that takes far more energy.", mistake: "stopped-early", work: [`0.672 × ${B} / ${hot} = ${num((X * B) / hot)}`] },
        { value: 100 * y, why: `Here x is ${num(y)}, which isn't small, so the curve bends.`, mistake: "straight-on", work: [`${num(n)} × ${num((X * B) / hot, 4)} = ${num(y)}`] },
        { value: 100, why: "Even a whole grain gets turned over by heat now and then.", mistake: "all-line-up" },
        { value: 50 + 50 * Math.tanh(y), why: "That's the share of the grains that point along the field. The ones against it cancel some of them.", mistake: "share-for-net", work: [`(1 + ${num(Math.tanh(y))}) / 2 = ${num((1 + Math.tanh(y)) / 2)}`] },
      ],
      typed: { unit: "%", hint: "How large is μ B for the whole grain? Heat still gives it only about one kT, the same as for a single spin." },
      solution: [`A single spin would have x = 0.672 × ${B} / ${hot} = ${num((X * B) / hot, 4)}, so heat would win easily.`, `The grain is a magnet ${num(n)} times as strong, but heat shakes it no harder than a single spin. So x = ${num(n)} × ${num((X * B) / hot, 4)} = ${num(y)}.`, `Then tanh ${num(y)} = ${num(Math.tanh(y))}, so you get ${num(100 * Math.tanh(y))} percent.`],
      sense: "By acting together, a crowd of spins can stand up to heat. That's why hard disks store each bit in grains, and in the next lesson we'll see what it does in a piece of iron.",
      proof: () => 100 * settle((n * EXACT_MUB * B) / (BOLTZMANN * hot)),
    };
  }
  const cold = r.pick([0.5, 1, 1.5, 2, 3]), B = r.pick([1, 2, 3, 4]), x1 = (X * B) / cold, k = r.pick([2, 3, 4]), x2 = x1 * k, gain = Math.tanh(x2) / Math.tanh(x1);
  if (x1 < 0.4 || x1 > 1.6) return null;
  return {
    question: `You hold ${what} at ${cold} K in ${B} tesla. Then you raise the field to ${k * B} tesla. By what factor does the magnetization grow? For electron spins x = 0.672 × B/T.`,
    right: { value: gain, why: `x goes from ${num(x1)} to ${num(x2)}, and tanh x from ${num(Math.tanh(x1))} to ${num(Math.tanh(x2))}, so the factor is ${num(gain)}.` },
    wrong: [
      { value: k, why: `${k} times the field gives ${k} times as much only while x is small. Here the curve has already started to bend, and it can never pass the full amount.`, mistake: "straight-on", work: [`${k * B} / ${B} = ${k}`] },
      { value: 1 / gain, why: "You have it upside down. More field can't give you less magnetization.", mistake: "turned-over", work: [`${num(Math.tanh(x1))} / ${num(Math.tanh(x2))} = ${num(1 / gain)}`] },
      { value: (1 + Math.tanh(x2)) / (1 + Math.tanh(x1)), why: "You compared the shares along the field. What counts is the surplus.", mistake: "share-for-net", work: [`${num((1 + Math.tanh(x2)) / 2)} / ${num((1 + Math.tanh(x1)) / 2)} = ${num((1 + Math.tanh(x2)) / (1 + Math.tanh(x1)))}`] },
      { value: Math.exp(2 * (x2 - x1)), why: "That's how the ratio of along to against changes. The magnetization is their difference, and it can't pass the full amount.", mistake: "share-for-net", work: [`e^(2 × ${num(x2 - x1)}) = ${num(Math.exp(2 * (x2 - x1)))}`] },
    ],
    typed: { unit: "times", hint: "Work out x and tanh x before and after. How much room is left up to 100 percent?" },
    solution: [`Before, x = 0.672 × ${B} / ${cold} = ${num(x1)} and tanh x = ${num(Math.tanh(x1))}.`, `After, x = ${num(x2)} and tanh x = ${num(Math.tanh(x2))}.`, `The factor is ${num(Math.tanh(x2))} / ${num(Math.tanh(x1))} = ${num(gain)}.`],
    sense: `It can't be more than 1 / ${num(Math.tanh(x1))} = ${num(1 / Math.tanh(x1))}, because by then all of them are in line.`,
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
const times = (k: number): string => (k === 2 ? "doubled" : k === 0.5 ? "cut in half" : k < 1 ? `lowered to ${num(k)} of what it was` : `made ${num(k)} times as strong`);

const curie = (r: Random, level: Level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 1), [T1, T2] = r.pick([[300, 150], [300, 100], [300, 75], [280, 140], [150, 300], [100, 300], [200, 250], [300, 200], [80, 320]] as const), k = r.pick([0.5, 2, 3, 4, 5]), heat = T1 / T2, factor = k * heat;
    const thing = r.pick(["A blue salt", "A crystal with magnetic atoms", "A powder of a manganese salt", "A pink cobalt salt", "Some oxygen gas in a closed bottle"]);
    // Below about 90 K oxygen is a liquid.
    if (/gas/.test(thing) && Math.min(T1, T2) < 100) return null;
    if (kind === 0) return either(r, {
      question: `${thing} is in a weak field at ${T1} K. You ${T2 < T1 ? "cool" : "warm"} it to ${T2} K, and the field is ${times(k)}. By what factor does its magnetization change?`,
      right: { value: factor, why: `The field gives a factor of ${num(k)} and the temperature gives ${T1} / ${T2} = ${num(heat)}. Together that's ${num(factor)}.` },
      wrong: [
        { value: k / heat, why: `The temperature ended up on the wrong side. ${T2 < T1 ? "Cold helps the field, because there's less shaking" : "Warmth works against the field, because there's more shaking"}.`, mistake: "cold-weakens", work: [`${num(k)} × ${T2} / ${T1} = ${num(k / heat)}`] },
        { value: k, why: "That's only the field, but the temperature changed too.", mistake: "one-change-only", work: [`Field: ${num(k)}`] },
        { value: heat, why: "That's only the temperature, but the field changed too.", mistake: "one-change-only", work: [`${T1} / ${T2} = ${num(heat)}`] },
        { value: k + heat, why: "The two factors multiply, because the second change starts from what the first one gave you.", mistake: "one-change-only", work: [`${num(k)} + ${num(heat)} = ${num(k + heat)}`] },
      ],
      typed: { unit: "times", hint: "In a weak field the magnetization goes as B/T. Write down one factor for the field and one for the temperature." },
      solution: ["As long as only a small part is lined up, the magnetization goes as B/T.", `The field gives a factor of ${num(k)}.`, `The temperature is in the denominator, so it gives ${T1} / ${T2} = ${num(heat)}.`, `Together that's ${num(k)} × ${num(heat)} = ${num(factor)}.`],
      sense: factor > 1 ? "So it's a stronger magnet than before." : factor < 1 ? "So it's a weaker magnet than before." : "The two changes cancel.",
      proof: () => settle(1e-3 * factor) / settle(1e-3),
    });
    const M = r.pick([12, 20, 24, 36, 40, 60, 90, 120]), B = r.pick([0.1, 0.2, 0.5, 1]), now = M * factor;
    return either(r, {
      question: `${thing.replace("Some oxygen gas in a closed bottle", "A grain of an iron salt")} has a magnetization of ${M} A/m in ${B} tesla at ${T1} K. How large is it in ${num(B * k)} tesla at ${T2} K? Only a small part is lined up both times.`,
      right: { value: now, why: `It goes as B/T: ${M} × ${num(k)} × ${T1} / ${T2} = ${num(now)} A/m.` },
      wrong: [
        { value: (M * k) / heat, why: `${T2 < T1 ? "Cooling makes it larger" : "Warming makes it smaller"}, because the temperature is in the denominator.`, mistake: "cold-weakens", work: [`${M} × ${num(k)} × ${T2} / ${T1} = ${num((M * k) / heat)}`] },
        { value: M * k, why: "You counted the field but not the temperature.", mistake: "one-change-only", work: [`${M} × ${num(k)} = ${num(M * k)}`] },
        { value: M * heat, why: "You counted the temperature but not the field.", mistake: "one-change-only", work: [`${M} × ${T1} / ${T2} = ${num(M * heat)}`] },
      ],
      typed: { unit: "A/m", hint: "Which way does each of the two changes push it, and by what factor?" },
      solution: ["When only a small part is lined up, M goes as B/T.", `The field changes by a factor of ${num(k)}, and M goes with it.`, `The temperature goes from ${T1} to ${T2} K, which gives a factor of ${T1} / ${T2} = ${num(heat)}.`, `So M is ${M} × ${num(k)} × ${num(heat)} = ${num(now)} A/m.`],
      sense: "Make sure to use kelvin. With degrees Celsius the ratio would be nonsense.",
      proof: () => (M * settle((1e-3 * B * k) / T2)) / settle((1e-3 * B) / T1),
    });
  }
  if (level === 2) {
    const kind = r.int(0, 1), [ion, g, j] = r.pick(IONS);
    if (kind === 0) {
      const ratio = (g * g * j * (j + 1)) / 3, T = r.pick([77, 200, 300]);
      if (ion === "copper") return null;
      return {
        question: `Two salts have the same number of magnetic atoms in each cubic meter. One has copper, with j = ½ and g = 2, and the other has ${ion}, with j = ${half(j)} and g = ${g}. Both are in the same weak field at ${T} K. How many times as large is the magnetization of the ${ion} salt?`,
        right: { value: ratio, why: `What counts is g² j (j + 1). That's ${num(g * g)} × ${num(j * (j + 1))} = ${num(g * g * j * (j + 1))} here and 4 × 0.75 = 3 for copper, so the ratio is ${num(ratio)}.` },
        wrong: [
          { value: g * j, why: "You compared the moments on the highest rung, just once. But the moment comes in twice: it decides how the field sorts the atoms, and then how much each atom counts.", mistake: "one-change-only", work: [`${g} × ${j} / (2 × 0.5) = ${num(g * j)}`] },
          { value: (g * j) ** 2, why: "You squared the highest rung. But these atoms are spread over all their rungs, and the average of the squares is only a third of j (j + 1).", mistake: "all-line-up", work: [`(${g} × ${j})² = ${num((g * j) ** 2)}`] },
          { value: (j * (j + 1)) / 0.75, why: "The g is missing, and the two atoms have different ones.", mistake: "lost-number", work: [`${num(j * (j + 1))} / 0.75 = ${num((j * (j + 1)) / 0.75)}`] },
        ],
        typed: { unit: "times", hint: "M = N g² μ_B² j (j + 1) B/3kT. What's different about the two salts?" },
        solution: ["In a weak field M = N g² μ_B² j (j + 1) B/3kT. The two salts differ only in g² j (j + 1).", `For copper it's 4 × 0.5 × 1.5 = 3.`, `For ${ion} it's ${num(g * g)} × ${j} × ${j + 1} = ${num(g * g * j * (j + 1))}.`, `So the ratio is ${num(g * g * j * (j + 1))} / 3 = ${num(ratio)}.`],
        sense: "A larger moment helps twice: the field lines it up more easily, and each atom that's in line counts for more.",
        proof: () => average(g, j, 1e-4) / average(2, 0.5, 1e-4),
      };
    }
    const N = r.pick([2, 3, 5, 6, 8, 10]), T = r.pick([250, 280, 300, 320, 350]), B = r.pick([0.5, 1, 1.5, 2]), M = (N * 1e27 * MUB * MUB * B) / (1.381e-23 * T), low = r.chance(0.5);
    return either(r, {
      question: `A salt has ${num(N * 1e27)} copper atoms in each cubic meter. Each has one unpaired electron spin, a magnet of 9.27 × 10⁻²⁴ J/T that points up or down. How large is the magnetization of the salt in ${B} tesla at ${T} K? Use k = 1.381 × 10⁻²³ J/K.`,
      right: { value: M, why: `M = N μ² B/kT = ${num(N * 1e27)} × (9.27 × 10⁻²⁴)² × ${B} / (1.381 × 10⁻²³ × ${T}) = ${num(M)} A/m.` },
      wrong: [
        { value: N * 1e27 * MUB, why: "That's what you'd get if they were all lined up. At this temperature heat only lets a small share do that.", mistake: "all-line-up", work: [`${num(N * 1e27)} × 9.27 × 10⁻²⁴ = ${num(N * 1e27 * MUB)}`] },
        ...(low ? [{ value: 2 * M, why: "The step between the levels is 2 μ B, but the formula has μ² B/kT, without a 2.", mistake: "lost-number", work: [`2 × ${num(M, 4)} = ${num(2 * M)}`] }] : [{ value: M / 3, why: "The factor of a third goes with j (j + 1). For two levels the average of μ_z² is just μ².", mistake: "lost-number", work: [`${num(M, 4)} / 3 = ${num(M / 3)}`] }, { value: M / B / B, why: "You divided by the field. But a stronger field lines up more of them.", mistake: "turned-over", work: [`N μ² / (B k T) = ${num(M / B / B)}`] }]),
      ],
      typed: { unit: "A/m", hint: "First find x = μ B/kT, the small share that's left over. Then multiply the full amount N μ by it." },
      solution: [`Compare field and heat: x = μ B/kT = 9.27 × 10⁻²⁴ × ${B} / (1.381 × 10⁻²³ × ${T}) = ${num((MUB * B) / (1.381e-23 * T), 4)}.`, "That's small, so tanh x is just x, and x is the share of the full amount that you get.", `The full amount is N μ = ${num(N * 1e27)} × 9.27 × 10⁻²⁴ = ${num(N * 1e27 * MUB)} A/m.`, `M = ${num(N * 1e27 * MUB)} × ${num((MUB * B) / (1.381e-23 * T), 4)} = ${num(M)} A/m.`],
      sense: "Iron gets up to 1.7 million A/m. The salt is far weaker than that, so it doesn't stick to a magnet the way iron does.",
      proof: () => N * 1e27 * MUB * settle((MUB * B) / (BOLTZMANN * T)),
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const T1 = r.pick([4.2, 77, 273, 300]), T2 = r.pick(T1 === 4.2 ? [0.7, 1, 1.4, 2.1, 0.5] : T1 === 77 ? [10, 15, 20, 30, 50] : [40, 60, 90, 120, 150]), s1 = r.pick([10, 15, 20, 25, 30, 40]), base = r.pick([2, 3, 4, 5, 6]), a = s1 - base, b = round((s1 * T1) / T2 - base);
    if (a <= 0 || b < 4) return null;
    return {
      question: `A salt is used as a thermometer. The pull on its magnetic atoms goes as one over the temperature, and the rest of the sample adds a steady push of −${base} units, warm or cold. At ${num(T1)} K the balance shows ${a} units in all. Now it shows ${num(b)}. How cold is the sample?`,
      right: { value: (s1 * T1) / (b + base), why: `The pull alone was ${a} + ${base} = ${s1}, and now it's ${num(b)} + ${base} = ${num(b + base)}. So the temperature is ${num(T1)} × ${s1} / ${num(b + base)} = ${num((s1 * T1) / (b + base))} K.` },
      wrong: [
        { value: (a * T1) / b, why: `You forgot the steady push. Only the pull goes as one over the temperature, so you have to add the ${base} units back first.`, mistake: "stopped-early", work: [`${num(T1)} × ${a} / ${num(b)} = ${num((a * T1) / b)} K`] },
        { value: (T1 * (b + base)) / s1, why: "You have it upside down. A stronger pull means it's colder.", mistake: "cold-weakens", work: [`${num(T1)} × ${num(b + base)} / ${s1} = ${num((T1 * (b + base)) / s1)} K`] },
        { value: ((a - base) * T1) / (b - base), why: `The push has the opposite sign, so the pull alone is larger than what the balance shows.`, mistake: "turned-over", work: [`${a} − ${base} = ${a - base}, and ${num(b)} − ${base} = ${num(b - base)}`, `${num(T1)} × ${a - base} / ${num(b - base)} = ${num(((a - base) * T1) / (b - base))} K`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "K", hint: "Which part of the reading depends on the temperature? Take the other part out first." },
      solution: [`The balance shows the pull minus ${base}. So at ${num(T1)} K the pull alone is ${a} + ${base} = ${s1}.`, `Now it's ${num(b)} + ${base} = ${num(b + base)}, which is ${num((b + base) / s1)} times as large.`, "The pull goes as one over the temperature, so the temperature is lower by the same factor.", `${num(T1)} / ${num((b + base) / s1)} = ${num((s1 * T1) / (b + base))} K.`],
      sense: "Thermometers like this work best where it's very cold, because that's where the pull changes the most.",
      proof: () => solve((t) => (s1 * settle((1e-4 * T1) / t)) / settle(1e-4) - base - b, 0.05, 400),
    };
  }
  if (kind === 1) {
    const [ion, g, j] = r.pick(IONS.filter((q) => q[2] > 0.5)), T1 = r.pick([200, 250, 300]), T2 = r.pick([100, 150, 200, 250, 300, 350]), few = r.pick([2, 3, 4, 5, 10]), ratio = ((g * g * j * (j + 1)) / 3 / few) * (T1 / T2);
    if (T1 === T2) return null;
    return {
      question: `A copper salt (j = ½, g = 2) is at ${T1} K. Next to it, in the same weak field, is a salt with only 1/${few} as many magnetic atoms in each cubic meter. They're ${ion} atoms, with j = ${half(j)} and g = ${g}, at ${T2} K. How many times the magnetization of the copper salt does it have?`,
      right: { value: ratio, why: `There are three factors: 1/${few} for the number of atoms, ${num(g * g * j * (j + 1))} / 3 = ${num((g * g * j * (j + 1)) / 3)} for g² j (j + 1), and ${T1} / ${T2} = ${num(T1 / T2)} for the temperature.` },
      wrong: [
        { value: (ratio * T2) / T1, why: "The temperatures are different, and that gives a factor too.", mistake: "one-change-only", work: [`${num((g * g * j * (j + 1)) / 3, 4)} / ${few} = ${num((ratio * T2) / T1)}`] },
        { value: ratio * (T2 / T1) ** 2, why: `The temperature ended up on the wrong side. For the same atoms, the ${T2 > T1 ? "warmer" : "colder"} salt is ${T2 > T1 ? "weaker" : "stronger"}.`, mistake: "cold-weakens", work: [`${num((g * g * j * (j + 1)) / 3, 4)} / ${few} × ${T2} / ${T1} = ${num(ratio * (T2 / T1) ** 2)}`] },
        { value: ratio * few, why: `You left out that this salt has only 1/${few} as many magnetic atoms.`, mistake: "one-change-only", work: [`${num((g * g * j * (j + 1)) / 3, 4)} × ${T1} / ${T2} = ${num(ratio * few)}`] },
        { value: ((g * j) / few) * (T1 / T2), why: "The moment comes in twice, and the average over the rungs gives j (j + 1). You used the highest rung, just once.", mistake: "all-line-up", work: [`${g} × ${j} / ${few} × ${num(T1 / T2)} = ${num(((g * j) / few) * (T1 / T2))}`] },
      ],
      typed: { unit: "times", hint: "Go through M = N g² μ_B² j (j + 1) B/3kT letter by letter. Which ones are different?" },
      solution: ["M = N g² μ_B² j (j + 1) B/3kT. The field is the same, so three things are different.", `The number of atoms gives a factor of 1/${few}.`, `g² j (j + 1) is ${num(g * g * j * (j + 1))} here and 3 for copper, so that's a factor of ${num((g * g * j * (j + 1)) / 3)}.`, `The temperature gives ${T1} / ${T2} = ${num(T1 / T2)}.`, `Together that's ${num(ratio)}.`],
      sense: ratio > 1 ? "There are fewer of these magnets, but each one is strong enough to make up for it." : "There are too few of them, or they're too warm, to catch up with the copper salt.",
      proof: () => average(g, j, 1e-3 / T2) / few / average(2, 0.5, 1e-3 / T1),
    };
  }
  const j = r.pick([1, 1.5, 2, 2.5, 3, 3.5]), full = (4 * j * (j + 1)) / 3, seen = round(full * r.pick([1, 0.99, 1.01])), T = r.pick([290, 300, 310]), what = r.pick(["A new crystal", "An unknown salt", "A powder from a mine", "A dye with a metal atom in every molecule"]);
  return {
    question: `${what} has as many magnetic atoms in each cubic meter as a copper salt with j = ½ and g = 2. In the same weak field at ${T} K its magnetization is ${num(seen)} times as large. Its magnetism comes only from electron spins, so g = 2. What is its j?`,
    right: { value: j, why: `j (j + 1) has to be ${num(seen)} times 0.75, which is ${num(0.75 * seen)}. The j that fits is ${half(j)}, because ${j} × ${j + 1} = ${num(j * (j + 1))}.` },
    wrong: [
      { value: seen / 2, why: "You assumed the magnetization is proportional to j, but it's proportional to j (j + 1).", mistake: "turned-over", work: [`${num(seen)} × ½ = ${num(seen / 2)}`] },
      { value: 0.75 * seen, why: "That's j (j + 1). Now find the j that gives it.", mistake: "stopped-early", work: [`0.75 × ${num(seen)} = ${num(0.75 * seen)}`] },
      { value: Math.sqrt(0.75 * seen), why: "You took the square root, as if it were j². But it's j times j + 1.", mistake: "lost-number", work: [`√${num(0.75 * seen)} = ${num(Math.sqrt(0.75 * seen))}`] },
      { value: 2 * j, why: `${num(2 * j)} is the number of spins that hold together, and each of them has j = ½.`, mistake: "stopped-early", work: [`2 × ${j} = ${num(2 * j)}`] },
    ],
    typed: { unit: "", hint: "With the same g and the same number of atoms, only j (j + 1) can be different. For copper it's 0.75." },
    solution: ["The number of atoms, the field, the temperature and g are all the same, so the ratio is just the ratio of j (j + 1).", `For copper j (j + 1) = 0.75, so here it's ${num(seen)} × 0.75 = ${num(0.75 * seen)}.`, `Which j gives that? Try ${j} × ${j + 1} = ${num(j * (j + 1))}. So j = ${half(j)}.`],
    sense: `That's ${num(2 * j)} electron spins side by side in each atom. Chemists count unpaired electrons this way.`,
    proof: () => { let best = 0.5; for (let q = 0.5; q <= 8; q += 0.5) if (Math.abs(average(2, q, 1e-4) / average(2, 0.5, 1e-4) - seen) < Math.abs(average(2, best, 1e-4) / average(2, 0.5, 1e-4) - seen)) best = q; return best; },
  };
};

/* ---------- 5. Cooling by lowering a field ---------- */

/** The temperature at which magnets in this field are shared out as given: the same number along and against, but another step. */
const tempFor = (share: number, field: number) => solve((t) => share - settle(0.5 * field / t), 1e-7, 1000);

const cooling: Record<Level, ((r: Random) => Case | Made | null)[]> = {
  1: [
    (r) => {
      const T = r.pick([0.8, 1, 1.2, 1.5, 2]), B1 = r.pick([1, 2, 3, 4, 5, 6]), B2 = r.pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.5]), T2 = (T * B2) / B1, salt = r.pick(["A salt", "A crystal with magnetic atoms", "A pellet of pressed salt"]);
      return either(r, {
        question: `${salt} is held at ${T} K by liquid helium, in a field of ${B1} tesla. You cut it off from all heat and slowly lower the field to ${B2} tesla. How cold do the magnets get, in the simple picture?`,
        right: { value: T2, why: `B/T stays the same. The field gets ${num(B1 / B2)} times weaker, so the temperature gets ${num(B1 / B2)} times lower: ${num(T2)} K.` },
        wrong: [
          { value: (T * B1) / B2, why: "You have it upside down. That would be a lot warmer than the start.", mistake: "turned-over", work: [`${T} × ${B1} / ${B2} = ${num((T * B1) / B2)} K`] },
          { value: T, why: "The sharing has stayed the same. But the step has shrunk, and the same sharing over a smaller step means a lower temperature.", mistake: "cold-needs-loss", work: ["No heat went out, so it's still as warm as before."] },
          { value: T * (B2 / B1) ** 2, why: "The field comes in just once, not squared.", mistake: "turned-over", work: [`${T} × (${B2} / ${B1})² = ${num(T * (B2 / B1) ** 2)} K`] },
          { value: B2 / B1, why: "That's the factor by which the field changed. Now multiply the temperature by it.", mistake: "stopped-early", work: [`${B2} / ${B1} = ${num(B2 / B1)}`] },
        ].filter((w) => w.value !== T2),
        typed: { unit: "K", hint: "With no heat coming in, the numbers along and against stay as they are. They depend only on B/T." },
        solution: ["No magnet turns over, so the numbers along and against stay the same.", "Those numbers depend only on x = μ B/kT, so B/T has to stay the same too.", `The field drops by a factor of ${B1} / ${B2} = ${num(B1 / B2)}, and the temperature drops with it: ${T} / ${num(B1 / B2)} = ${num(T2)} K.`],
        sense: "The colder you start and the more you lower the field, the colder you end up.",
        proof: () => tempFor(settle((0.5 * B1) / T), B2),
      });
    },
    (r) => {
      const T = r.pick([1, 1.2, 1.5, 2]), B1 = r.pick([2, 3, 4, 5, 6]), T2 = r.pick([0.005, 0.01, 0.02, 0.05, 0.1]), B2 = (B1 * T2) / T;
      return either(r, {
        question: `You start with a salt at ${T} K in ${B1} tesla, cut off from all heat. To what value do you have to lower the field to reach ${T2} K, in the simple picture?`,
        right: { value: B2, why: `The temperature has to drop by a factor of ${T} / ${T2} = ${num(T / T2)}, so the field does too: ${B1} / ${num(T / T2)} = ${num(B2)} T.` },
        wrong: [
          { value: (B1 * T) / T2, why: "You have it upside down. That's a stronger field, and it would warm the magnets up.", mistake: "turned-over", work: [`${B1} × ${T} / ${T2} = ${num((B1 * T) / T2)} T`] },
          { value: B1 * T2, why: `That only works if you start at 1 K.`, mistake: "one-change-only", work: [`${B1} × ${T2} = ${num(B1 * T2)} T`] },
          { value: B1 * Math.sqrt(T2 / T), why: "The field is proportional to the temperature here, not to its square root.", mistake: "turned-over", work: [`${B1} × √(${T2} / ${T}) = ${num(B1 * Math.sqrt(T2 / T))} T`] },
        ],
        typed: { unit: "T", hint: "By what factor does the temperature have to drop? The field has to drop by the same factor." },
        solution: ["With no heat coming in, B/T stays the same.", `The temperature has to drop by a factor of ${T} / ${T2} = ${num(T / T2)}.`, `So the field has to drop by the same factor: ${B1} / ${num(T / T2)} = ${num(B2)} T.`],
        sense: B2 < 0.01 ? "That's a very small field. In a real salt the magnets feel each other about that strongly, so the cooling would stop around there." : "A field like that is easy to reach.",
        proof: () => solve((b) => settle((0.5 * b) / T2) - settle((0.5 * B1) / T), 0, B1),
      });
    },
    (r) => {
      const N = r.pick([100, 1000, 10000]), share = r.pick([62, 66, 70, 73, 78, 84, 90]), k = r.pick([5, 10, 20, 50]), up = (share * N) / 100;
      if (!Number.isInteger(up / k)) return null;
      return {
        question: `In a salt, ${num(up)} out of ${num(N)} magnets point along the field. You cut the salt off from all heat and slowly lower the field until it's ${k} times weaker. How many of these magnets point along the field now?`,
        right: { text: `${num(up)}, because no magnet turns over without heat`, value: up, why: "To turn over, a magnet has to take in energy or give some away, and there's nothing around to trade with. The step has shrunk, but the numbers haven't changed." },
        wrong: [
          { text: `${num(N / 2)}, because the order fades with the field`, value: N / 2, why: "They'd fall out of order if they could. But turning over against the field that's left costs energy, and no heat comes in to pay for it.", mistake: "cold-needs-loss" },
          { text: `${num(up / k)}, because the field is ${k} times weaker`, value: up / k, why: "What counts is B/T, and the temperature drops along with the field.", mistake: "one-change-only", work: [`${num(up)} / ${k} = ${num(up / k)}`] },
          { text: `All ${num(N)}, because it has gotten so cold`, value: N, why: "It's colder, but the field is weaker too. The two balance exactly, and B/T is the same as before.", mistake: "all-line-up" },
        ],
        solution: ["The sharing can only change if magnets turn over, and that takes heat coming in or going out.", "Here no heat moves, so the numbers stay the same.", `The step between the levels is now ${k} times smaller. The same numbers over a ${k} times smaller step mean a ${k} times lower temperature.`],
        sense: "The magnets are colder even though none of them has done anything. Only the step has changed.",
        proof: () => { const x = Math.log(up / (N - up)) / 2, cold = tempFor(settle(x), x / 0.5 / k); return round((N * (1 + settle((0.5 * (x / 0.5 / k)) / cold))) / 2, 5); },
      };
    },
  ],
  2: [
    (r) => {
      const who = r.pick(PEOPLE), k = r.pick([5, 10, 20, 50]);
      return {
        question: `${who} says, "You made the field ${k} times weaker, but no heat has left the salt. So it can't have gotten colder." What do you answer?`,
        right: ["The same sharing over a smaller step means it's colder", "Temperature isn't an amount of heat. It tells you how the atoms are shared out, compared with the size of the step. The magnets are shared out as before, and the step is much smaller."],
        wrong: [
          [`${who} is right. Without heat going out, nothing gets colder`, "Things can get colder without losing heat. A gas in an insulated cylinder does it when it pushes the piston out. What counts here is how the magnets are shared between their two levels.", "cold-needs-loss"],
          ["Many magnets have turned over and used up heat", "Not one has turned over so far. The numbers along and against are the same as at the start.", "cold-needs-loss"],
          ["The strong field carried the heat away when it was turned down", "A steady field doesn't have a temperature, and it doesn't carry heat.", "cold-needs-loss"],
        ],
        solution: ["What does cold mean for magnets with two levels? It means that few of them are on the upper one, considering the size of the step.", "The numbers have stayed the same, because no heat came in or went out.", `The step is ${k} times smaller. At the old temperature the two levels would now be almost equally full. They aren't, so the magnets must be ${k} times colder.`],
        sense: "When we call a crowd of magnets cold, we mean that few of them are on the upper level even though the step is small.",
        because: "Let them touch something that's still at the old temperature, and heat flows into them. That's the real test of being colder.",
      };
    },
    (r) => {
      const T = r.pick([1, 1.2, 1.5]), B1 = r.pick([2, 3, 4, 5]), k = r.pick([5, 10, 20]), back = r.pick([0.5, 1, 1.5]), end = (T * back) / B1;
      // It must really go up again.
      if (back < (1.5 * B1) / k) return null;
      return either(r, {
        question: `A salt is at ${T} K in ${B1} tesla. You cut it off from all heat and lower the field to ${num(B1 / k)} tesla. Then, still without any heat getting in, you raise it again to ${back} tesla. What's the temperature at the end, in the simple picture?`,
        right: { value: end, why: `B/T has stayed the same all the way, so it's ${T} × ${back} / ${B1} = ${num(end)} K. What happened in between doesn't matter.` },
        wrong: [
          { value: T / k, why: `That's the coldest point. After that the field went up again, and that warms the magnets.`, mistake: "stopped-early", work: [`${T} / ${k} = ${num(T / k)} K`] },
          { value: T, why: `It would be back at ${T} K only if the field were back at ${B1} tesla.`, mistake: "one-change-only", work: ["Down and up again, so it's the same as before"] },
          { value: (T * B1) / back, why: "You have it upside down. The field is weaker at the end than at the start, so it has to be colder too.", mistake: "turned-over", work: [`${T} × ${B1} / ${back} = ${num((T * B1) / back)} K`] },
        ],
        typed: { unit: "K", hint: "What stays the same the whole time?" },
        solution: ["No heat comes in or goes out, so no magnet turns over. That means B/T is the same at every moment.", `First, at ${num(B1 / k)} tesla, it's ${T} / ${k} = ${num(T / k)} K.`, `Then, at ${back} tesla, it's ${num(T / k)} × ${back} / ${num(B1 / k)} = ${num(end)} K.`, `Going there directly gives the same: ${T} × ${back} / ${B1} = ${num(end)} K.`],
        sense: "Nothing gets lost along the way. If you raise the field all the way back, the salt is as warm as it was at the start.",
        proof: () => tempFor(settle((0.5 * (B1 / k)) / tempFor(settle((0.5 * B1) / T), B1 / k)), back),
      });
    },
    (r) => {
      const T = r.pick([1, 1.2, 1.5]), B1 = r.pick([2, 4, 5]), B2 = r.pick([0.1, 0.2, 0.5]);
      return {
        question: `Someone makes a mistake: they lower the field on a salt from ${B1} to ${B2} tesla while it's still in good contact with liquid helium at ${T} K. What happens?`,
        right: [`It stays at ${T} K and takes in heat from the helium`, "With heat coming in, magnets can turn over against the small field. So it's the sharing that changes, not the temperature."],
        wrong: [
          [`It cools to ${num((T * B2) / B1)} K, just as it would without the helium`, "For that, the numbers along and against would have to stay as they are. Here heat comes in and changes them.", "one-change-only"],
          ["Nothing at all, because the temperature stays the same", "Look at the magnets. In the weak field far fewer of them are left in line, and heat had to flow in to pay for that.", "cold-needs-loss"],
        ],
        solution: ["The helium keeps the salt at its own temperature, so T can't change.", "B/T gets smaller, so fewer magnets are left in line, and some have to turn over against the field.", "That costs energy, which comes from the helium as heat."],
        sense: "In the graph from the lesson, you'd go straight up to the other curve instead of straight to the left.",
        because: "Without contact the order stays and the temperature drops. With contact the temperature stays, so it has to be the order that gives way.",
      };
    },
    (r) => {
      const what = r.pick(["The crystal around the magnets", "The copper wire attached to the salt", "A small sample glued to the salt"]);
      return {
        question: `Right after you lower the field, only the magnets are very cold. ${what} is still at 1 K. How does it get cold too?`,
        right: ["Its shaking turns some of the magnets over and loses energy", "Turning over against the small field that's left costs energy, and the shaking pays for it. Heat flows from warm to cold, as always, and here the magnets are the cold side."],
        wrong: [
          ["Cold flows out of the magnets into it", "There's no such thing as a flow of cold. What moves is energy, from the warmer side to the colder one.", "cold-needs-loss"],
          ["It cooled along with the magnets, because the field was lowered for all of it", "The field only makes a step for the magnets. The shaking of the atoms doesn't feel it, and no heat has moved over to the magnets yet.", "cold-needs-loss"],
        ],
        solution: ["The shaking of the atoms has nothing to do with the field, so at first it stays at its old temperature.", "The magnets are much colder, so energy flows from the shaking into the magnets.", "It lifts some of them to the upper level. At 1 K the shaking holds so little energy that the magnets hardly notice, and everything gets cold."],
        sense: "This only works because solids hold so little heat near absolute zero. At room temperature the magnets would warm right up.",
        because: "Count the energy at the end. The magnets have a little more than right after the field was lowered, and everything around them has that much less.",
      };
    },
  ],
  3: [
    (r) => {
      const T = r.pick([1, 1.2, 1.5]), B1 = r.pick([1, 2, 3, 4, 5]), inner = r.pick([0.005, 0.01, 0.02, 0.05]), k = r.pick([0, 0, 1, 2]), B2 = k * inner, all1 = Math.hypot(B1, inner), all2 = Math.hypot(B2, inner), end = (T * all2) / all1;
      return {
        question: `In a real salt each magnet also feels its neighbors, as if there were a small inner field of ${inner} tesla at a right angle to yours. So what counts is √(B² + ${inner}²). You start at ${T} K in ${B1} tesla, cut the salt off from all heat, and lower your field ${B2 === 0 ? "to zero" : `to ${B2} tesla`}. How cold do the magnets get, in thousandths of a kelvin?`,
        right: { value: end * 1000, why: `The total field on a magnet drops from ${num(all1)} to ${num(all2, 4)} tesla, so T = ${T} × ${num(all2, 4)} / ${num(all1)} = ${num(end)} K.` },
        wrong: [
          B2 === 0
            ? { value: 0, why: "Your field is gone, but the field of the neighbors isn't. You never get all the way to absolute zero.", mistake: "one-change-only", work: [`${T} × 0 / ${B1} = 0`] }
            : { value: (T * B2 * 1000) / B1, why: `You only counted your own field. The neighbors add ${inner} tesla at a right angle to it.`, mistake: "one-change-only", work: [`${T} × ${B2} / ${B1} = ${num((T * B2) / B1)} K`] },
          { value: (T * (B2 + inner) * 1000) / B1, why: "You added the two fields as plain numbers. But they're at a right angle, so you have to square them, add, and take the square root.", mistake: "turned-over", work: [`${B2} + ${inner} = ${num(B2 + inner)}`, `${T} × ${num(B2 + inner)} / ${B1} = ${num((T * (B2 + inner)) / B1)} K`] },
          { value: end, why: "That's in kelvin, and the question asks for thousandths of a kelvin.", mistake: "unit-slip", work: [`${num(end)} K`] },
          { value: (T / all1) * 1000, why: `That would be right if the field at the end were 1 tesla.`, mistake: "stopped-early", work: [`${T} / ${num(all1)} = ${num(T / all1)}`] },
        ],
        typed: { unit: "thousandths of a kelvin", hint: "Work out the total field on one magnet before and after. Its ratio to the temperature stays the same." },
        solution: [`The step of a magnet depends on the total field it feels. At the start that's √(${B1}² + ${inner}²) = ${num(all1)} T.`, `At the end it's ${B2 === 0 ? `just the inner field, ${inner} T` : `√(${B2}² + ${inner}²) = ${num(all2, 4)} T`}.`, "The numbers along and against stay the same, so the field divided by the temperature does too.", `That gives T = ${T} × ${num(all2, 4)} / ${num(all1)} = ${num(end)} K, or ${num(end * 1000)} thousandths.`],
        sense: "So the best salts are the ones whose magnets sit far apart and hardly feel each other.",
        proof: () => tempFor(settle((0.5 * all1) / T), all2) * 1000,
      };
    },
    (r) => {
      const T = r.pick([1, 1.2, 1.5]), B1 = r.pick([4, 5, 6]), B2 = r.pick([0.02, 0.03, 0.05]), C1 = r.pick([6, 8, 9]), C2 = r.pick([0.001, 0.002, 0.005, 0.01]), first = (T * B2) / B1, last = (first * C2) / C1;
      if (Math.abs(last * 1e6 - 1) < 0.01) return null;
      return {
        question: `You cool something in two stages. First you take a salt at ${T} K from ${B1} tesla down to ${B2} tesla. It then cools a piece of copper, which sits in its own field of ${C1} tesla, to the same temperature. Then you cut the copper off and lower its field to ${C2} tesla, and now the nuclei of the copper get cold. What temperature do they reach, in millionths of a kelvin?`,
        right: { value: last * 1e6, why: `The first stage gives ${T} × ${B2} / ${B1} = ${num(first)} K, and the second gives ${num(first)} × ${C2} / ${C1} = ${num(last)} K.` },
        wrong: [
          { value: first * 1e6, why: "That's only the first stage.", mistake: "stopped-early", work: [`${T} × ${B2} / ${B1} = ${num(first)} K`] },
          { value: ((T * C2) / C1) * 1e6, why: `You started the second stage at ${T} K. But the copper starts at the temperature the salt has reached.`, mistake: "one-change-only", work: [`${T} × ${C2} / ${C1} = ${num((T * C2) / C1)} K`] },
          { value: last * 1000, why: "That's in thousandths of a kelvin, and the question asks for millionths.", mistake: "unit-slip", work: [`${num(last * 1000)} thousandths`] },
        ],
        typed: { unit: "millionths of a kelvin", hint: "Take one stage at a time. At what temperature does the second one start?" },
        solution: [`In the first stage B/T stays the same, so T = ${T} × ${B2} / ${B1} = ${num(first)} K.`, `The copper gets down to this temperature while its strong field is still on.`, `The second stage works the same way: T = ${num(first)} × ${C2} / ${C1} = ${num(last)} K.`, `That's ${num(last * 1e6)} millionths of a kelvin.`],
        sense: "Why use nuclei instead of a second salt? Their magnets are so weak that they hardly feel each other, so the simple rule keeps working at far lower temperatures.",
        proof: () => { const x = tempFor(settle((0.5 * B1) / T), B2); return tempFor(settle((0.005 * C1) / x), C2 * 0.01) * 1e6; },
      };
    },
    (r) => {
      const T = r.pick([1, 1.2, 1.5, 2]), B1 = r.pick([1, 1.5, 2, 3]), k = r.pick([10, 20, 50]), M = 100 * Math.tanh((X * B1) / T);
      return {
        question: `Electron spins in a salt are at ${T} K in ${B1} tesla. You cut the salt off from all heat and lower the field to ${num(B1 / k)} tesla. What percentage of the full magnetization do the spins have now? For electron spins x = 0.672 × B/T.`,
        right: { value: M, why: `No magnet has turned over, so it's the same as at the start: x = ${num((X * B1) / T)} and tanh x = ${num(M / 100)}.` },
        wrong: [
          { value: 100 * Math.tanh((X * B1) / T / k), why: `You used the weak field with the old temperature. But the magnets have also become ${k} times colder.`, mistake: "one-change-only", work: [`x = 0.672 × ${num(B1 / k)} / ${T} = ${num((X * B1) / T / k)}`] },
          { value: (100 * X * B1) / T, why: "x isn't small here, so the curve has already started to bend.", mistake: "straight-on", work: [`0.672 × ${B1} / ${T} = ${num((X * B1) / T)}`] },
          { value: 50 + M / 2, why: "That's the share along the field. The ones against it cancel some of them.", mistake: "share-for-net", work: [`e^x / (e^x + e^(−x)) = ${num(0.5 + M / 200)}`] },
        ],
        typed: { unit: "%", hint: "Did any magnet turn over while the field went down? What does that tell you about x?" },
        solution: ["With no heat getting in, no magnet turns over. So the magnetization stays what it was in the strong field.", `At the start x = 0.672 × ${B1} / ${T} = ${num((X * B1) / T)}.`, `Then tanh ${num((X * B1) / T)} = ${num(M / 100)}, so it's ${num(M)} percent.`, `You can check it at the end. The field and the temperature are both ${k} times smaller, so x is the same.`],
        sense: "A strong magnetization in a weak field is just what very cold magnets look like.",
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
        question: `For protons x = μ B/kT = 0.00102 × B/T. Out of every million, how many more point along the field than against it, in a field of ${num(B)} tesla ${where}?`,
        right: { value: x * 1e6, why: `x = 0.00102 × ${num(B)} / ${T} = ${num(x)}, and that makes ${num(x * 1e6)} in a million.` },
        wrong: [
          { value: 1e6, why: "That would be all of them. At this temperature heat is at least tens of thousands of times stronger than the field.", mistake: "all-line-up", work: ["In such a strong field, all of them line up."] },
          { value: (X * B * 1e6) / T, why: "The 0.672 is for an electron spin. A proton is a magnet 658 times weaker.", mistake: "wrong-particle", work: [`0.672 × ${num(B)} / ${T} = ${num((X * B) / T)}`] },
          { value: 5e5 + (x * 1e6) / 2, why: "That's how many point along the field. Nearly as many point against it, and the question asks only for the difference.", mistake: "share-for-net", work: [`500,000 + ${num((x * 1e6) / 2)}`] },
          { value: (XP * T * 1e6) / B, why: "You have it upside down. More heat leaves a smaller surplus.", mistake: "turned-over", work: [`0.00102 × ${T} / ${num(B)} = ${num((XP * T) / B)}`] },
        ],
        typed: { unit: "in a million", hint: "x is tiny, so tanh x is just x, and that's the surplus as a share of all the protons." },
        solution: [`x = 0.00102 × ${num(B)} / ${T} = ${num(x)}.`, "For such a small x, the surplus (along minus against) is just x, as a share of all the protons.", `Multiply by a million, and you get ${num(x * 1e6)}.`],
        sense: "That's almost nothing. It's enough only because there are so many protons in every drop.",
        proof: () => settle(x) * 1e6,
      });
    },
    (r) => {
      const what = r.pick(["a glass of water", "a drop of oil", "a piece of wax", "a sample of blood"]), wait = r.pick(["A minute later", "Half a minute later", "After a short pause"]);
      return {
        question: `You send a very strong radio signal at the right frequency into ${what} in a magnet, until the absorption is gone. Then you switch it off. ${wait} you send in a weak signal. What do you find?`,
        right: ["The absorption again, because the surplus is back", "During the pause the protons exchanged heat with their surroundings, and that built the small surplus on the lower level back up."],
        wrong: [
          ["Nothing, because the protons are used up", "Not one of them was lost. They had only been shared equally between the two levels.", "used-up"],
          ["Nothing, because the strong signal spoiled the sample", "Radio waves only flip the nuclei. They don't change anything in the molecules.", "used-up"],
        ],
        solution: ["The strong signal flips protons up and down until both levels are equally full. Then up and down balance, and no energy goes missing.", "With the signal off, heat takes over again and fills the lower level a little more than the upper one.", "That takes seconds, and then the effect is back."],
        sense: "The same thing happens in a scanner, so after each pulse you have to wait for the protons to recover.",
        because: "The surplus depends on the field and the temperature, and neither one has changed. So the crowd has to go back to it.",
      };
    },
    (r) => {
      const wave = r.pick(["A radio wave", "A microwave"]), micro = wave === "A microwave", who = micro ? "an electron spin" : "a proton", B = r.pick(micro ? [0.3, 0.34, 1, 1.2, 3.4] : [0.5, 1.5, 3, 7, 9.4]);
      return {
        question: `${wave} of just the right frequency hits ${who} in a field of ${B} tesla. The ${micro ? "spin" : "proton"} is on the upper of its two levels. What can happen?`,
        right: ["It gets flipped down, and the wave gains energy", "The wave drives flips both ways, and it's just as good at one as at the other. When the magnet goes down, the energy of the step is added to the wave."],
        wrong: [
          ["Nothing. Waves can only lift, and it's already up", "The wave pushes the magnet in the right rhythm, and that tips it over from either side.", "used-up"],
          ["It gets lifted to an even higher level", "There are only two levels, along the field and against it.", "any-angle"],
        ],
        solution: ["Think of the arrow that circles around the field, with the small swinging field pushing it in the right rhythm.", "Pushes like that tip an arrow down if it's up, and up if it's down.", "On the way down, the energy of the step goes back to the wave."],
        sense: "A laser works this way too: light makes atoms drop to a lower level, and they add their energy to the light.",
        because: "If waves could only lift, a strong signal would soon have all of them on the upper level. In fact it stops at half and half.",
      };
    },
  ],
  2: [
    (r) => {
      const N = 1e6, s = r.pick([4, 8, 10, 12, 16, 20, 24, 30, 32, 40, 50, 60]), down = (N + s) / 2, up = N - down, part = r.pick([2, 4, 5, 10]);
      if (!Number.isInteger((down - up) / part) || (down - up) / part < 2) return null;
      return either(r, {
        question: `Out of a million protons, ${num(down)} are on the lower level and ${num(up)} on the upper one. A short radio signal flips one in ${part} of them, the same share from each level. How many more flips go up than down?`,
        right: { value: (down - up) / part, why: `There are ${num(down)} / ${part} flips up and ${num(up)} / ${part} flips down. The difference is ${num(down - up)} / ${part} = ${num((down - up) / part)}.` },
        wrong: [
          { value: down / part, why: "Those are the flips up. The wave is just as good at flipping others down, and those give energy back.", mistake: "used-up", work: [`${num(down)} / ${part} = ${num(down / part)}`] },
          { value: down - up, why: `That's the whole surplus, but only one in ${part} of the protons flipped.`, mistake: "stopped-early", work: [`${num(down)} − ${num(up)} = ${num(down - up)}`] },
          { value: N / part, why: "That's all the flips together, up and down. What you see is the difference between them.", mistake: "all-line-up", work: [`1 million / ${part} = ${num(N / part)}`] },
        ],
        typed: { unit: "flips", hint: "Work out the flips up first, and then the flips down." },
        solution: [`There are ${num(down)} / ${part} flips up and ${num(up)} / ${part} flips down.`, `Their difference is (${num(down)} − ${num(up)}) / ${part} = ${num(down - up)} / ${part} = ${num((down - up) / part)}.`, "In the end only that many photons are missing from the signal."],
        sense: `Out of ${num(N / part)} flips, only ${num((down - up) / part)} count. Everything you ever see comes from that small difference.`,
        // What is left in the lower level after the flips, and how many fewer that are than before.
        proof: () => down - (down * (1 - 1 / part) + up / part),
      });
    },
    (r) => {
      const B1 = r.pick([0.5, 1, 1.5, 3]), k = r.pick([2, 3, 5, 7]), T1 = r.pick([300, 310]), T2 = r.pick([T1, T1, 77, 200]), factor = (k * T1) / T2;
      return either(r, {
        question: `The absorption by the protons in a sample is proportional to their small surplus on the lower level. You move the sample from ${B1} tesla at ${T1} K to ${num(B1 * k)} tesla at ${T2} K. How many times as large is the surplus now?`,
        right: { value: factor, why: T1 === T2 ? `The surplus is x = μ B/kT. The temperature is the same, and the field is ${k} times as strong.` : `The surplus is x = μ B/kT. The field gives a factor of ${k}, and the temperature gives ${T1} / ${T2} = ${num(T1 / T2)}. Together that's ${num(factor)}.` },
        wrong: [
          ...(T1 === T2 ? [] : [{ value: k, why: "You left out the temperature, and that changed too.", mistake: "one-change-only", work: [`${num(B1 * k)} / ${B1} = ${k}`] }, { value: (k * T2) / T1, why: "Cooling leaves a larger surplus, not a smaller one.", mistake: "cold-weakens", work: [`${k} × ${T2} / ${T1} = ${num((k * T2) / T1)}`] }]),
          { value: 1, why: "That would mean all of them were lined up already. In fact the surplus is only a few in a million, and a stronger field makes it larger.", mistake: "all-line-up" },
          { value: factor * k, why: "The field comes in just once here, not squared.", mistake: "turned-over", work: [`${num(factor, 4)} × ${k} = ${num(factor * k)}`] },
        ],
        typed: { unit: "times", hint: "When x is this small, the surplus is just x." },
        solution: ["Heat is far stronger than the field, so x is tiny and the surplus is just x = μ B/kT.", `The field is ${k} times as strong.`, `${T1 === T2 ? "The temperature is the same" : `The temperature gives a factor of ${T1} / ${T2} = ${num(T1 / T2)}`}, so the surplus is ${num(factor)} times as large.`],
        sense: "This is one reason why hospitals buy the strongest magnets they can afford.",
        proof: () => settle((XP * B1 * k) / T2) / settle((XP * B1) / T1),
      });
    },
    (r) => {
      const quick = r.pick(["send the strong signal in again", "send in the next pulse"]), T = r.pick([1, 2, 3]);
      return {
        question: `In a liquid the protons need about ${T === 1 ? "a second" : `${T} seconds`} to get their surplus back after a strong pulse. To save time, someone wants to ${quick} a hundredth of a second later. What's the catch?`,
        right: ["The two levels are still almost equally full by then", "So there's hardly any signal. Only the slow exchange of heat with the surroundings brings the surplus back, and it hasn't had enough time."],
        wrong: [
          ["The protons were used up by the first signal", "They're all still there. The only thing missing is the difference between the two levels.", "used-up"],
          ["There is none, because a stronger second signal makes up for it", "No matter how strong it is, it flips as many down as up when both levels are equally full.", "stronger-is-faster"],
        ],
        solution: ["The strong pulse made both levels equally full, so up and down balance.", "Only the exchange of heat with the surroundings can bring the surplus back.", `Here that takes ${T === 1 ? "about a second" : `about ${T} seconds`}, so after a hundredth of a second almost nothing has come back.`],
        sense: "That's why a scan takes minutes and you have to lie still. Most of the time is spent waiting.",
        because: "The waves treat both levels alike, so they can never create a difference between them. Only heat can.",
      };
    },
  ],
  3: [
    (r) => {
      const [what, taus] = r.pick(TISSUES), T1 = r.pick(taus), k = r.pick([0.5, 1, 1.5, 2, 3]), t = round(T1 * k), share = 1 - Math.exp(-k);
      return either(r, {
        question: `After a strong pulse, both levels of the protons in ${what} are equally full. The surplus then comes back the way a capacitor charges: the part that's still missing goes as e^(−t/τ), here with τ = ${num(T1)} s. What percentage of the full surplus is back after ${num(t)} s?`,
        right: { value: 100 * share, why: `The part still missing is e^(−${num(k)}) = ${num(Math.exp(-k))}, so ${num(share)} is back, or ${num(100 * share)} percent.` },
        wrong: [
          { value: 100 * Math.exp(-k), why: "That's the part that's still missing.", mistake: "turned-over", work: [`e^(−${num(t)}/${num(T1)}) = ${num(Math.exp(-k))}`] },
          { value: 100 * Math.min(1, k), why: "It doesn't come back at a steady rate. The less is missing, the more slowly it returns.", mistake: "straight-on", work: [k > 1 ? `${num(t)} / ${num(T1)} = ${num(k)}, more than enough for all of it` : `${num(t)} / ${num(T1)} = ${num(k)}, so ${num(100 * k)} percent`] },
          { value: 50 + 50 * share, why: "You started counting from 50 percent. But the surplus starts at zero, when both levels are equally full.", mistake: "share-for-net", work: [`(1 + ${num(share)}) / 2 = ${num((1 + share) / 2)}`] },
        ],
        typed: { unit: "%", hint: "How much is still missing after this time? The rest is back." },
        solution: ["At the start, all of the surplus is missing.", `After ${num(t)} s the missing part has shrunk to e^(−${num(t)}/${num(T1)}) = ${num(Math.exp(-k))}.`, `The rest is back, and that's 1 − ${num(Math.exp(-k))} = ${num(share)}, or ${num(100 * share)} percent.`],
        sense: "Fat recovers faster than water, so if you take the picture early, fat looks brighter. That's one way to tell tissues apart in a scan.",
        proof: () => { let back = 0; const steps = 20000; for (let i = 0; i < steps; i++) back += ((1 - back) * k) / steps; return 100 * back; },
      });
    },
    (r) => {
      const [what, taus] = r.pick(TISSUES), tau = r.pick(taus), t = tau * Math.LN2;
      return {
        question: `A pulse turns the protons in ${what} all the way over, so the surplus is now on the upper level. Then heat brings it back, and what's missing from the full surplus goes as e^(−t/τ), with τ = ${num(tau)} s. After how many seconds are both levels equally full?`,
        right: { value: t, why: `At the start twice the full surplus is missing, because it has to go from −1 to +1. The levels are equal when half of that is gone: 2 e^(−t/τ) = 1, so t = ${num(tau)} × ln 2 = ${num(t)} s.` },
        wrong: [
          { value: tau, why: "After the time τ, the missing part has shrunk to 0.37 of what it was. The levels are equal when it has shrunk to a half.", mistake: "stopped-early", work: [`t = τ = ${num(tau)} s`] },
          { value: tau / 2, why: "It doesn't come back at a steady rate. Getting halfway takes ln 2 = 0.69 of τ, not 0.5.", mistake: "straight-on", work: [`½ × ${num(tau)} = ${num(tau / 2)}`] },
          { value: 2 * tau, why: "The 2 belongs in front of the e, not in front of the time.", mistake: "lost-number", work: [`2 × ${num(tau)} = ${num(2 * tau)}`] },
        ],
        typed: { unit: "s", hint: "Count the surplus from −1, all turned over, to +1, all back. How much is missing at the start, and how much when the surplus is zero?" },
        solution: ["Call the full surplus +1. Right after the pulse it's −1, so 2 is missing.", "Both levels are equally full when the surplus is 0, and then 1 is missing.", `So 2 e^(−t/τ) = 1, which gives t = τ ln 2 = ${num(tau)} × 0.693 = ${num(t)} s.`],
        sense: `At that moment ${what} gives no signal at all. Doctors use this to make one kind of tissue disappear from a picture, so they can see what it was hiding.`,
        proof: () => { let s = -1, time = 0; const dt = tau / 20000; while (s < 0) { s += ((1 - s) * dt) / tau; time += dt; } return time; },
      };
    },
    (r) => {
      const V = r.pick([2, 3, 5, 10, 20, 50]), B = r.pick([1.5, 3, 7]), T = 310, x = (XP * B) / T, count = V * 6.7e19, extra = count * x;
      return either(r, {
        question: `A cubic millimeter of water holds 6.7 × 10¹⁹ protons. Take ${V} mm³ of the water in your body, in ${B} tesla at 310 K. How many more of its protons point along the field than against it? For protons x = 0.00102 × B/T.`,
        right: { value: extra / 1e14, why: `x = 0.00102 × ${B} / 310 = ${num(x, 4)}, and ${num(count)} × ${num(x, 4)} = ${num(extra)}.` },
        wrong: [
          { value: count / 1e14, why: "That's all the protons. Nearly as many point against the field as along it.", mistake: "all-line-up", work: [`${V} × 6.7 × 10¹⁹ = ${num(count)}`] },
          { value: (count * X * B) / T / 1e14, why: "The 0.672 is for electron spins, and in water those are all paired. Protons are 658 times weaker.", mistake: "wrong-particle", work: [`x = 0.672 × ${B} / 310 = ${num((X * B) / T, 4)}`, `${num(count)} × ${num((X * B) / T, 4)} = ${num((count * X * B) / T)}`] },
          { value: (6.7e19 * x) / 1e14, why: "That's for just one cubic millimeter.", mistake: "one-change-only", work: [`6.7 × 10¹⁹ × ${num(x, 4)} = ${num(6.7e19 * x)}`] },
        ],
        typed: { unit: "protons", hint: "First find how many protons there are, and then what share of them is left over." },
        solution: [`In ${V} mm³ there are ${V} × 6.7 × 10¹⁹ = ${num(count)} protons.`, `The share left over is x = 0.00102 × ${B} / 310 = ${num(x, 4)}, about ${num(x * 1e6, 2)} in a million.`, `So the surplus is ${num(count)} × ${num(x, 4)} = ${num(extra)}.`],
        sense: "A few in a million is almost nothing, but it still adds up to hundreds of trillions of protons or more. That's why a picture of your body is possible at all.",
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
        question: `${what} listens at ${num(f)} MHz. Hydrogen nuclei answer at 42.6 MHz per tesla. How strong is its field?`,
        right: { value: B, why: `${num(f)} / 42.6 = ${num(B)} T.` },
        wrong: [
          { value: 42.6 / f, why: "You have it upside down. A higher frequency means a stronger field.", mistake: "turned-over", work: [`42.6 / ${num(f)} = ${num(42.6 / f)}`] },
          { value: f / 28, why: "The 28 is for an electron spin, and it's in gigahertz.", mistake: "wrong-particle", work: [`${num(f)} / 28 = ${num(f / 28)}`] },
          { value: B / 2, why: "The 2 for the step from down to up is already included in the 42.6.", mistake: "lost-number", work: [`${num(f)} / (2 × 42.6) = ${num(B / 2)}`] },
        ],
        typed: { unit: "T", hint: "How many times 42.6 MHz is that?" },
        solution: ["The frequency is proportional to the field.", `${num(f)} / 42.6 = ${num(B)}, so the field is ${num(B)} T.`],
        sense: "Hospital scanners have 1.5 or 3 tesla. That's 30,000 or 60,000 times the field of the Earth.",
        proof: () => solve((b) => (2 * PROTON_MU * b) / PLANCK / 1e6 - f, 0, 100),
      } : {
        question: `${what} has a field of ${num(B)} tesla. Hydrogen nuclei flip at 42.6 MHz per tesla. At what frequency do they answer?`,
        right: { value: f, why: `42.6 × ${num(B)} = ${num(f)} MHz.` },
        wrong: [
          { value: 42.6 / B, why: "You divided. But a stronger field makes them circle faster.", mistake: "turned-over", work: [`42.6 / ${num(B)} = ${num(42.6 / B)}`] },
          { value: 28000 * B, why: "That's for electron spins. In water and in your body nearly all the electrons are paired, so what answers here are the hydrogen nuclei.", mistake: "wrong-particle", work: [`28,000 × ${num(B)} = ${num(28000 * B)}`] },
          { value: f * TURN, why: "There's a 2π too many. The 42.6 already counts whole swings.", mistake: "lost-number", work: [`${num(f)} × 2π = ${num(f * TURN)}`] },
        ],
        typed: { unit: "MHz", hint: "The frequency is proportional to the field." },
        solution: ["The step between the two levels is proportional to the field, and the frequency is proportional to the step.", `So it's 42.6 × ${num(B)} = ${num(f)} MHz.`],
        sense: f < 300 ? "That's a radio wave. It carries far too little energy per photon to damage your cells the way X-rays can." : "That's still a radio wave, just a fast one.",
        proof: () => (2 * PROTON_MU * B) / PLANCK / 1e6,
      });
    },
    (r) => {
      const [what, inside] = r.pick([["a bottle of water", "water"], ["a pumpkin", "the water in its flesh"], ["a jar of honey", "the water and sugar in it"], ["a bar of butter", "its fat and water"], ["a watermelon", "the water in it"]] as const);
      return {
        question: `Someone puts ${what} into an MRI scanner. Will there be a picture?`,
        right: ["Yes, because it's full of hydrogen", `The signal comes from hydrogen nuclei, and ${inside} ${/ and /.test(inside) ? "are" : "is"} full of them.`],
        wrong: [
          ["No, because it isn't alive", "Being alive has nothing to do with it. The nuclei don't know whether they're in a brain or in a bottle.", "body-sends"],
          ["No, because nothing in it makes a sound or a current", "The scanner doesn't wait for a sound or a current. It sends a pulse and listens to the answer from the nuclei.", "body-sends"],
          ["Only if there's some iron in it", "Iron's magnetism comes from its electrons, but the scanner talks to hydrogen nuclei. Iron would even ruin the picture, because it changes the field around it.", "wrong-particle"],
        ],
        solution: ["What does the scanner need? It needs nuclei that are small magnets, and a lot of them.", `Hydrogen nuclei are magnets like that, and there's plenty of hydrogen here.`, "The strong field gives them two levels, the pulse tips them over, and they send radio waves back."],
        sense: "Engineers use bottles of water all the time to test whether a scanner is working well.",
        because: "A dry rock gives almost no signal, and neither do the teeth of a living person. What counts is hydrogen in molecules that can move freely, and there's plenty of it here.",
      };
    },
    (r) => {
      const [noise, wrong] = r.pick([["a knocking", "From the heart, with its beat made louder"], ["a banging", "From the organs, which echo the sound back"], ["a hammering", "From the body, which the scanner listens to"], ["a buzzing", "From the nerves, with their sound made louder"]] as const);
      return {
        question: `An MRI scanner makes ${noise} noise so loud that people wear ear protection. Where does it come from?`,
        right: ["From magnet coils, as they switch on and off", "These coils make the field a little different from place to place, and they have to switch many times a second. Each time, the strong field pushes them around."],
        wrong: [
          [wrong, "The scanner doesn't use sound at all. It listens to radio waves from hydrogen nuclei, and nobody can hear those.", "body-sends"],
          ["From the hydrogen nuclei, as they flip over", "Their flips are far too small to hear. They only make a tiny voltage in a coil.", "body-sends"],
        ],
        solution: ["A wire that carries a current in a magnetic field gets pushed.", "The coils that make the field vary from place to place are switched on and off quickly. Each time they get a new push, and they bang against their frame.", "The signal itself is a radio wave, and it's so weak that it has to be amplified a lot before you can use it."],
        sense: "A loudspeaker works the same way, with a changing current in a coil next to a magnet.",
        because: "An empty scanner makes the noise too, so it can't come from the person inside.",
      };
    },
  ],
  2: [
    (r) => {
      const G = r.pick([5, 10, 15, 20, 25, 30, 40]), x = r.pick([1, 2, 3, 4, 5, 8, 10, 12, 15, 20]), f = 42.6 * G * x / 100, B = r.pick([1.5, 3]), side = r.pick(["to the right of", "above", "in front of"]);
      return either(r, {
        question: `In the middle of a scanner the field is ${B} tesla, and a coil makes it grow by ${G} thousandths of a tesla per meter. Protons answer at 42.6 million swings a second per tesla. Now take a place ${x} cm ${side} the middle, where the field is stronger. By how many thousand swings a second does its answer differ from the one in the middle?`,
        right: { value: f, why: `The field there is ${G} × ${x / 100} = ${num((G * x) / 100)} thousandths of a tesla stronger, and 42.6 million times that is ${num(f)} thousand a second.` },
        wrong: [
          { value: f * 100, why: "You put in the centimeters as if they were meters.", mistake: "unit-slip", work: [`42.6 × ${G} × ${x} = ${num(f * 100)}`] },
          { value: 42.6 * G, why: `That's for a place one meter away.`, mistake: "stopped-early", work: [`42.6 × ${G} = ${num(42.6 * G)}`] },
          { value: 42600 * B, why: "That's the whole frequency in the middle, and the question asks only for the difference.", mistake: "stopped-early", work: [`42.6 × ${B} = ${num(42.6 * B)} million`] },
          { value: f / 2, why: "The 2 for the step from down to up is already included in the 42.6 million.", mistake: "lost-number", work: [`${num(f)} / 2 = ${num(f / 2)}`] },
        ].filter((w) => w.value !== f),
        typed: { unit: "thousand swings a second", hint: "How much stronger is the field there? Then turn that bit of field into a frequency." },
        solution: [`${x} cm is ${x / 100} m, so the field there is ${G} × ${x / 100} = ${num((G * x) / 100)} thousandths of a tesla stronger.`, "One tesla gives 42.6 million swings a second, so a thousandth of a tesla gives 42.6 thousand.", `That makes 42.6 × ${num((G * x) / 100)} = ${num(f)} thousand swings a second.`],
        sense: "This is the whole trick behind the picture: the frequency tells you the place.",
        proof: () => { const at = (b: number) => (2 * PROTON_MU * b) / PLANCK; return (at(B + (G * x) / 1e5) - at(B)) / 1000; },
      });
    },
    (r) => {
      const G = r.pick([5, 10, 20, 25, 40]), x = r.pick([1, 1.5, 2, 2.5, 4, 5, 6, 8, 10, 12]), f = round((42.6 * G * x) / 100), at = (f * 100) / (42.6 * G);
      return either(r, {
        question: `In a scanner the field grows by ${G} thousandths of a tesla per meter. A signal comes in that swings ${num(f)} thousand times a second faster than the one from the middle. Protons answer at 42.6 million swings a second per tesla. How many centimeters from the middle is its source?`,
        right: { value: at, why: `${num(f)} thousand swings a second means ${num(f / 42.6)} thousandths of a tesla. Divided by ${G} per meter, that's ${num(at / 100)} m, or ${num(at)} cm.` },
        wrong: [
          { value: at / 100, why: "That's in meters, and the question asks for centimeters.", mistake: "unit-slip", work: [`${num(f / 42.6, 4)} / ${G} = ${num(at / 100)}`] },
          { value: (f * G) / 42.6, why: "You multiplied by the slope. But the steeper the field, the less far you have to go for a given difference.", mistake: "turned-over", work: [`${num(f / 42.6, 4)} × ${G} = ${num((f * G) / 42.6)}`] },
          { value: f / 42.6, why: "That's how much stronger the field is there, in thousandths of a tesla. Now ask how far you have to go for that.", mistake: "stopped-early", work: [`${num(f)} / 42.6 = ${num(f / 42.6)}`] },
        ].filter((w) => w.value !== at),
        typed: { unit: "cm", hint: "How much stronger does the field have to be at the source? And how far do you have to go for that?" },
        solution: [`At the source the field is ${num(f)} / 42.6 = ${num(f / 42.6, 4)} thousandths of a tesla stronger.`, `The field grows by ${G} thousandths per meter, so the source is ${num(f / 42.6, 4)} / ${G} = ${num(at / 100)} m away.`, `That's ${num(at)} cm.`],
        sense: "If you repeat this with slopes in different directions, you can locate every point of a body.",
        proof: () => solve((d) => (2 * PROTON_MU * (d / 100) * G * 1e-3) / PLANCK / 1000 - f, 0, 200),
      });
    },
    (r) => {
      const ppm = r.pick([1, 1.5, 2, 3.5, 5, 7]), B = r.pick([1.5, 3, 7, 9.4, 14.1]), df = 42.6 * B * ppm, who = ppm === 3.5 ? "the hydrogen in fat and the hydrogen in water" : r.pick(["two groups of hydrogen atoms in a perfume", "two places in a molecule", "two kinds of hydrogen in a new drug"]);
      return either(r, {
        question: `The electrons around a nucleus weaken the field there a little. For ${who} the difference is ${ppm === 1 ? "one millionth" : `${ppm} millionths`} of the field. By how many swings a second do their answers differ in ${num(B)} tesla? In 1 tesla protons make 42.6 million swings a second.`,
        right: { value: df, why: ppm === 1 ? `The whole frequency is 42.6 × ${num(B)} = ${num(42.6 * B)} million, and one millionth of that is ${num(df)}.` : `The whole frequency is 42.6 × ${num(B)} = ${num(42.6 * B)} million, and ${ppm} millionths of that is ${num(df)}.` },
        wrong: [
          { value: 42.6 * ppm, why: `That's in 1 tesla. In ${num(B)} tesla everything is ${num(B)} times as fast.`, mistake: "one-change-only", work: [`42.6 × ${ppm} = ${num(42.6 * ppm)}`] },
          { value: 42.6 * B, why: "That's the frequency itself, in millions. The question asks for the small difference.", mistake: "stopped-early", work: [`42.6 × ${num(B)} = ${num(42.6 * B)}`] },
          { value: (42.6 * ppm) / B, why: "You have it upside down. The electrons push back harder in a stronger field, so the difference grows with the field.", mistake: "turned-over", work: [`42.6 × ${ppm} / ${num(B)} = ${num((42.6 * ppm) / B)}`] },
        ].filter((w) => w.value !== df),
        typed: { unit: "swings a second", hint: "First find the whole frequency in this field. Then take that many millionths of it." },
        solution: [`In ${num(B)} tesla protons make 42.6 × ${num(B)} = ${num(42.6 * B)} million swings a second.`, `If the field differs by ${ppm === 1 ? "one millionth" : `${ppm} millionths`}, the frequency differs by the same fraction.`, `${ppm === 1 ? `One millionth of ${num(42.6 * B)} million is` : `${num(42.6 * B)} million × ${ppm} millionths =`} ${num(df)} swings a second.`],
        sense: "It's small, but we can measure frequencies far better than that. A stronger magnet spreads the lines farther apart, and that's why chemists want strong ones.",
        proof: () => { const at = (b: number) => (2 * PROTON_MU * b) / PLANCK; return at(B) - at(B * (1 - ppm * 1e-6)); },
      });
    },
  ],
  3: [
    (r) => {
      const B = r.pick([0.5, 1, 1.5, 3, 7]), G = r.pick([2, 3, 4, 5, 8, 10, 15, 20]), ppm = 3.5, move = (ppm * 1e-6 * B) / (G * 1e-3) * 1000;
      return {
        question: `Hydrogen in fat answers at a frequency ${ppm} millionths lower than hydrogen in water, because its electrons shield it more. A scanner of ${B} tesla finds the place from the frequency, using a field that grows by ${G} thousandths of a tesla per meter. By how many millimeters is fat drawn in the wrong place?`,
        right: { value: move, why: `The shift is the same as in a field ${num(ppm * B)} millionths of a tesla weaker. At ${G} thousandths per meter, the scanner takes that for a distance of ${num(move)} mm.` },
        wrong: [
          { value: move / B, why: `The shift is a fraction of the whole field, and that's ${B} tesla, not 1.`, mistake: "one-change-only", work: [`${ppm} × 10⁻⁶ / (${G} × 10⁻³) = ${num(move / B / 1000)} m`] },
          { value: ppm * B * G * 1e-6, why: "The steeper the field, the smaller the error, so the slope belongs in the denominator.", mistake: "turned-over", work: [`${num(ppm * B)} × 10⁻⁶ × ${G} × 10⁻³ = ${num(ppm * B * G * 1e-9)} m`] },
          { value: move / 1000, why: "That's in meters.", mistake: "unit-slip", work: [`${num(move / 1000)} m`] },
          { value: move / 10, why: "That's in centimeters.", mistake: "unit-slip", work: [`${num(move / 10)} cm`] },
        ].filter((w) => w.value !== move),
        typed: { unit: "mm", hint: "What change in the field would give the same change in frequency? And how far do you have to go for that?" },
        solution: [`${ppm} millionths of ${B} tesla is ${num(ppm * B)} × 10⁻⁶ T. To the scanner it looks as if the fat were in a field that much weaker.`, `The field changes by ${G} × 10⁻³ T per meter.`, `So the place is off by ${num(ppm * B)} × 10⁻⁶ / (${G} × 10⁻³) = ${num(move / 1000)} m, or ${num(move)} mm.`],
        sense: move > 1.5 ? "You can see that in the picture: fat around an organ gets a dark rim on one side and a bright one on the other. A steeper field makes the error smaller." : "You'd hardly see that. In a stronger magnet, or with a gentler slope, the error gets larger.",
        proof: () => { const at = (b: number) => (2 * PROTON_MU * b) / PLANCK, heard = at(B) * (1 - ppm * 1e-6); return -solve((d) => at(B + G * 1e-3 * d) - heard, -1, 1) * 1000; },
      };
    },
    (r) => {
      const G = r.pick([10, 15, 20, 25, 30, 40]), thick = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), band = 42.6 * G * thick, back = r.chance(0.5), f = round(band);
      return back ? {
        question: `To tip only the protons in one thin slice of a body, a scanner switches on a slope of ${G} thousandths of a tesla per meter across the slice. The radio pulse contains a band of frequencies ${num(f)} swings a second wide. How thick is the slice that it tips, in millimeters? Protons take 42.6 million swings a second per tesla.`,
        right: { value: f / (42.6 * G), why: `The frequency changes by 42.6 × ${G} = ${num(42.6 * G)} swings a second per millimeter, so the slice is ${num(f)} / ${num(42.6 * G)} = ${num(f / (42.6 * G))} mm thick.` },
        wrong: [
          { value: f / 42.6, why: "That's how much the field differs across the slice, in millionths of a tesla. Divide it by the slope to get the thickness.", mistake: "stopped-early", work: [`${num(f)} / 42.6 = ${num(f / 42.6)}`] },
          { value: (f * G) / 42.6, why: "The slope ended up on the wrong side. A steeper field makes a thinner slice.", mistake: "turned-over", work: [`${num(f / 42.6)} × ${G} = ${num((f * G) / 42.6)}`] },
          { value: f / (2 * 42.6 * G), why: "The band covers the slice from one side to the other, so you don't need a half.", mistake: "lost-number", work: [`½ × ${num(f / (42.6 * G))} = ${num(f / (2 * 42.6 * G))}`] },
        ],
        typed: { unit: "mm", hint: "How much does the frequency change over one millimeter of the body?" },
        solution: [`Over one millimeter the field changes by ${G} millionths of a tesla.`, `So the frequency changes by 42.6 × ${G} = ${num(42.6 * G)} swings a second for each millimeter.`, `The pulse tips every proton whose frequency is in its band, and that covers ${num(f)} / ${num(42.6 * G)} = ${num(f / (42.6 * G))} mm.`],
        sense: "Protons outside the slice feel the same pulse, but in the wrong rhythm, so nothing comes of it.",
        proof: () => { const at = (d: number) => (2 * PROTON_MU * G * 1e-3 * d) / PLANCK; return solve((d) => at(d / 1000) - f, 0, 1000); },
      } : {
        question: `A scanner should tip only the protons in a slice ${thick} mm thick. The field grows by ${G} thousandths of a tesla per meter across the slice. How wide a band of frequencies does the radio pulse need, in swings a second? Protons take 42.6 million swings a second per tesla.`,
        right: { value: band, why: `Across the slice the field changes by ${G} × ${thick} = ${G * thick} millionths of a tesla, and 42.6 × ${G * thick} = ${num(band)}.` },
        wrong: [
          { value: band * 1000, why: "You put in the millimeters as if they were meters.", mistake: "unit-slip", work: [`42.6 × 10⁶ × ${G} × 10⁻³ × ${thick} = ${num(band * 1000)}`] },
          { value: 42.6 * G, why: "That's for a slice one millimeter thick.", mistake: "stopped-early", work: [`42.6 × ${G} = ${num(42.6 * G)}`] },
          { value: (42.6 * G) / thick, why: "You have it upside down. A thicker slice needs a wider band.", mistake: "turned-over", work: [`42.6 × ${G} / ${thick} = ${num((42.6 * G) / thick)}`] },
        ].filter((w) => w.value !== band),
        typed: { unit: "swings a second", hint: "How much does the field differ between the two faces of the slice?" },
        solution: [`${thick} mm is ${thick / 1000} m, so between the two faces of the slice the field differs by ${G} × 10⁻³ × ${thick / 1000} = ${num(G * thick * 1e-6)} T.`, "One tesla gives 42.6 million swings a second.", `So the frequencies across the slice cover a band of 42.6 × 10⁶ × ${num(G * thick * 1e-6)} = ${num(band)} swings a second.`],
        sense: "All the other protons feel this pulse too, but in the wrong rhythm, so nothing comes of it.",
        proof: () => { const at = (d: number) => (2 * PROTON_MU * G * 1e-3 * d) / PLANCK; return at(thick / 1000); },
      };
    },
    (r) => {
      const inside = r.pick(["a steel hairpin in someone's hair", "a steel clip on a shirt", "a steel button on the clothes", "a piece of steel wire in a pocket"]);
      return {
        question: `Nobody noticed ${inside} before a scan. The picture has a big hole around that place, much bigger than the thing itself. Why?`,
        right: ["The iron gives the protons around it a wrong frequency", "It changes the field around it. The scanner reads the place from the frequency, so it puts the signal in the wrong place or loses it."],
        wrong: [
          ["There's no hydrogen in iron, so nothing answers from there", "That's true, but it only explains a gap as big as the thing itself. A plastic button that gives no signal leaves just a small gap like that.", "stopped-early"],
          ["The iron has lined up all the protons around it", "Heat keeps nearly half of them against the field, with or without iron. What has changed isn't their number but their frequency.", "all-line-up"],
        ],
        solution: ["The scanner works out the place from the frequency, and it assumes that the field grows evenly.", "In the scanner, iron becomes a strong magnet itself. It adds its own field, which reaches far beyond the iron.", "So the protons nearby answer at a wrong frequency. They get drawn in the wrong place, or they fall outside the band of the pulse and don't answer at all."],
        sense: "It's also dangerous, because the scanner pulls hard on iron. That's why nobody is allowed to bring any into the room.",
        because: "If the field is off by just one millionth, a point in the picture already moves. Close to iron it's off by thousands of times more.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "sorted-by-the-slope", name: "An uneven field sorts atoms", concept: true,
    spot: "A beam of atoms flies through a magnet, and the question asks about a force, a sideways distance, the number of lines, or what happens when you turn the magnet.",
    teach: [
      "Hold a small magnet near one pole of a big one. It gets pulled in or pushed away only because one of its ends is closer to the pole, where the field is stronger, and the closer end wins. If the field were the same everywhere, neither end would win. So what moves the magnet is the slope of the field, which says how many tesla stronger it gets per meter. The force is μ_z times that slope.",
      "Now send in atoms. If they were little arrows, some would point up, some halfway up and some sideways, and each would get its own push, so the plate would show a smear. But it shows a few sharp lines. So μ_z has only a few values, one for each rung, and there are 2j + 1 of them.",
      "If you turn the magnet on its side, you get the same number of lines, now side by side. It's as if you'd asked a new question, and each atom had to pick again from the same few answers.",
      "The rest is ordinary motion. In the field the atom speeds up sideways and moves ½ a t², and after the magnet it drifts on at a steady speed.",
    ],
    see: {
      demo: { plot: "spinbeams" },
      guess: "Here only the atoms of the “up” line go into a second sorting magnet, which is tilted. Each spike is a line, and its height tells you how many atoms it gets. Set the number of halves to 1, which is j = ½, and the tilt to 90°. How many lines will there be? And will they move closer together if you tilt by only 60°?",
      saw: "There are two, one as far up and one as far down as it goes, and they stay in the same two places at every tilt. Only the numbers change: at 90° both get the same, and at 60° the upper line gets three times as many atoms. Set the number to 3, which is j = 1½, and there are four lines.",
    },
    plan: [
      "Is there a slope? If the field is even, nothing gets moved to the side.",
      "Count the lines: there are 2j + 1, however the magnet is turned.",
      "Force = μ_z × slope. Acceleration = force / mass.",
      "In the magnet the sideways distance is ½ a t². After it, the atom goes on at the sideways speed a t.",
      "Does the question ask about one line, or the distance between two?",
    ],
    say: {
      ask: "Why were physicists so shocked in 1922 to see two lines of silver on a glass plate?",
      points: ["Each atom is a small magnet, and the uneven field pushes it depending on how much of it points up", "Arrows that can point anywhere would make one broad smear", "There were two sharp lines with nothing between them", "So along the field an atom has only two possible values, no matter how the magnet is turned"],
      model: "Every silver atom is a tiny magnet, and an uneven field pushes it more or less, depending on how much of it points along the field. If the atoms came out of the oven like little arrows pointing every way, they'd land all over a broad patch. Instead there were two sharp lines with nothing between them. So along the field an atom gives one of only two answers. And it does that for any direction you turn the magnet, which no ordinary arrow could do.",
    },
    step: "Only certain directions",
    before: { lesson: "magnetism-of-matter", what: "the rungs j, j − 1, down to −j, and why an even field gives no net force" },
    make: mix(sorting),
  },
  {
    id: "flip-in-step", name: "The frequency that flips",
    spot: "A question connects a frequency, a steady field and the strength of a small magnet: a dip in a count, a photon that lifts by one step, or a pulse that tips.",
    teach: [
      "You've probably pushed someone on a swing. If you push at random moments, not much comes of it, even if you push hard. But if you push gently once per swing, always at the same point, it goes higher and higher. An atomic magnet in a steady field is like that swing. It circles at its own rate, and only the steady field sets that rate.",
      "You can also see it as a ladder. Along the field the energy is −μ B, and against it, it's +μ B. So the step between them is 2 μ B, twice the distance from the middle. A photon can lift the atom if it brings exactly that, so h f = 2 μ B.",
      "Try it with small numbers. If a magnet takes 10 million swings a second in 1 tesla, it takes 20 million in 2 tesla. So once you know μ, the frequency tells you the field, and if you know the field, the frequency tells you μ.",
      "With more than two levels, the steps are all the same size, and a photon takes one at a time. The whole ladder is still 2 μ B, but now it has 2j steps.",
    ],
    see: {
      demo: { plot: "beamdip" },
      guess: "The dip is at 8.52 MHz in 0.2 tesla. First make the small field weaker, from 0.4 down to 0.1. Does the dip move? Then set the steady field to 0.3 tesla. Where will the dip be now?",
      saw: "Making the small field weaker leaves the dip where it was, but it gets four times narrower. In 0.3 tesla the dip is at 12.77 MHz, one and a half times as high. Only the steady field moves it.",
    },
    plan: [
      "Whose magnet is it, a nucleus or an electron?",
      "Use the steady field. The strength of the small field doesn't matter here.",
      "Use h f = 2 μ B for two levels, or multiply the frequency for 1 tesla by B.",
      "Solve for what the question asks, and give the powers of ten a line of their own.",
    ],
    say: {
      ask: "Why can a weak radio wave flip an atom at the right frequency, while a stronger one at the wrong frequency hardly does anything?",
      points: ["The atom's arrow circles around the steady field at its own rate", "A small push only helps if it comes at the same point of every turn", "Then many small pushes add up, like on a swing", "In the wrong rhythm the pushes help and hinder in turn"],
      model: "The atom's little arrow circles around the steady field at its own rate. If the small field pushes it once per turn, always at the same point, all the pushes add up and the arrow slowly tips over. It's like pushing a child on a swing. If the rhythm is wrong, a push helps now and hinders a moment later, and hardly anything comes of it. Pushing harder doesn't fix a wrong rhythm.",
    },
    step: "Why only at that frequency?",
    before: { lesson: "resonance", what: "why small pushes in the right rhythm add up" },
    make: flipping,
  },
  {
    id: "field-against-heat", name: "Field against heat",
    spot: "Magnets with two levels are in a field at some temperature, and the question asks how many point along it, or what share of the full magnetization you get.",
    teach: [
      "Imagine a hundred coins on a table that never stops shaking. If heads and tails cost the same, you'll find about 50 of each. Now suppose that showing tails costs a little energy. The shaking still turns coins over, but heads is a bit more common, and how much more depends on the price compared with the strength of the shaking.",
      "For magnets the price is the step 2 μ B, and the shaking is kT. By Boltzmann's rule the ratio of along to against is e^x to e^(−x), with x = μ B/kT. Suppose x is just right to put 73 out of 100 along the field and 27 against it. The 27 cancel 27 of the others, so 46 are left over. That makes the magnetization 46 percent of the maximum, not 73.",
      "That's all tanh x says: along minus against, divided by all of them. When x is small, it's just x. When x is large, nearly all of them are in line, and it creeps up toward 1. It can never pass 1, because you can't line up more magnets than you have.",
    ],
    see: {
      demo: { plot: "spinalign" },
      guess: "The curve is for 2 K, and at 1 tesla it reads 32.4 percent. Now raise the field to 2 tesla, and then to 10. Will twice the field give you twice as much, and ten times the field ten times as much?",
      saw: "In 2 tesla you get 58.6 percent, not 65, and in 10 tesla 99.8. The straight rule says 335.9 percent there, which is impossible. At 300 K the same 10 tesla gives you only 2.24 percent, and there the straight rule is practically exact.",
    },
    plan: [
      "Work out x = μ B/kT. For electron spins it's 0.672 × B/T.",
      "Is x small, below about 0.2? Then the share left over is just x.",
      "If not, e^x and e^(−x) give you along and against, and tanh x is the share left over.",
      "Check what the question wants: the number along, the ratio, or what's left over? As a percentage or as a share?",
    ],
    say: {
      ask: "Why can't you make a salt more and more magnetic by using a stronger and stronger field?",
      points: ["The field turns magnets its way, and heat turns them back", "In a weak field, twice the field gives you twice the surplus", "Once nearly all of them point along the field, there are none left to turn", "So the curve bends and levels off at the full amount"],
      model: "Each atom is a small magnet that points either along the field or against it. A stronger field turns more of them its way, against the shaking of heat. At first, twice the field gives you twice the effect. But there are only so many atoms. When nearly all of them point along the field, an even stronger field has nothing left to turn. So the curve bends over and creeps up to a limit.",
    },
    step: "A whole piece of matter",
    before: { lesson: "statistical-mechanics", what: "Boltzmann's rule: the number on a level goes as e^(−energy/kT)" },
    make: contest,
  },
  {
    id: "curies-law", name: "Curie's law",
    spot: "Only a small part of the magnets is lined up, and the question changes or compares the field, the temperature, the number of atoms, or their j and g.",
    teach: [
      "Picture a schoolyard full of kids running around, and a teacher calling them to line up. A louder voice gets more of them in line, and wilder running gets fewer. As long as only a few are listening, twice the voice gives you twice as many, and so does half the running. That's Curie's law: the magnetization goes as B/T.",
      "Let's put in numbers. A salt gives 12 units at 300 K. In three times the field it gives 36, and at 100 K it also gives 36. If you do both, it gives 108, because the second factor of 3 starts from what the first one gave you.",
      "Which atoms are the strongest? The moment comes in twice: a stronger magnet lines up more easily, and once it's in line it counts for more. So what matters is the square of the moment. Averaged over the rungs, that's g² j (j + 1)/3. For one electron spin it's 1, and for gadolinium, with g = 2 and j = 3½, it's 21.",
      "All of this only works while x is small. Near the full amount, the rule promises far too much.",
    ],
    see: {
      demo: { plot: "warmmagnet" },
      guess: "Set the salt to 20 percent. The total is 21.6 millionths at 293 K, and the plain crystal gives −12. What do you expect at half that temperature, 146.5 K? Twice 21.6, or more?",
      saw: "It's about 55 millionths, more than twice as much. The salt alone gives 33.6 at 293 K and 67.2 at half that temperature, and then you subtract the steady 12. Only the salt follows Curie's law, so take the rest out before you compare.",
    },
    plan: [
      "Make sure that only a small part is lined up. Otherwise use tanh x.",
      "Write a factor for each thing that changed: the field on top, and the temperature in the denominator, in kelvin.",
      "For different atoms, compare g² j (j + 1). For one electron spin it's 3.",
      "Multiply the factors. Then check that cooling made it larger.",
    ],
    say: {
      ask: "Why does a weak magnet like copper sulfate get stronger when you cool it?",
      points: ["Its copper atoms are small magnets", "The field turns them its way, and heat shakes them out of line", "Less heat means less shaking, so more stay in line", "At half the absolute temperature you get twice as much"],
      model: "Its copper atoms are tiny magnets. The field tries to turn them its way, and heat keeps shaking them out of line. At room temperature the shaking wins easily, and only a few in a thousand more point along the field than against it. When you cool the crystal, there's less shaking, so more of them stay in line. At half the temperature, counted from absolute zero, that surplus is twice as big.",
    },
    step: "Curie's law",
    before: { lesson: "magnetism-of-matter", what: "why the average of J_z² is a third of j (j + 1) ħ², and what g is" },
    make: curie,
  },
  {
    id: "cooling-by-a-field", name: "Colder by lowering a field", concept: true,
    spot: "Magnets are lined up in the cold and cut off from all heat, and then the field is lowered. What stays the same, and how cold does it get?",
    teach: [
      "What does cold mean for magnets with two levels? You can't feel it with a finger, but you can count. If the step is large and many of them are up anyway, it's hot. If the step is tiny and still hardly any are up, it's very cold. So temperature tells you how the magnets are shared out, compared with the size of the step.",
      "Say that 73 out of 100 point along the field, in 2 tesla at 2.7 K. Now cut them off from everything and lower the field to 0.2 tesla. To turn over, a magnet would need energy from somewhere, and there's nowhere to get it, so it's still 73 to 27. But the step is ten times smaller now. In 0.2 tesla you only find 73 to 27 at 0.27 K, so that's how cold they are.",
      "In short, B/T stays the same. The field can go down and up as often as you like, and at the end only the last field counts.",
      "Then you put the cold magnets to work. The shaking of the crystal around them turns some of them over, and it loses energy that way. So why not go down to zero field and zero temperature? Because the magnets feel each other a little, and that small inner field never goes away.",
    ],
    see: {
      demo: { plot: "magcool" },
      guess: "If you go from 2 tesla and 1 K down to 0.2 tesla, you arrive at 0.1 K. Now start at 0.5 K instead, with the same two fields. Will you end at 0.05 K, or even lower?",
      saw: "You end at 0.05 K. The field gets ten times smaller, so the temperature does too, wherever you start. But the colder start is lower on the first curve, so the magnets are in better order.",
    },
    plan: [
      "Is the salt cut off from heat? If it still touches the helium, its temperature can't change.",
      "With no heat coming in, the numbers along and against stay as they are.",
      "So B/T is the same at the start and at the end.",
      "Near zero field, add the inner field of the neighbors, at a right angle.",
    ],
    say: {
      ask: "No heat flows out of the salt while its field goes down, and no magnet turns over. So how can it have gotten colder?",
      points: ["Temperature tells you how magnets are shared between the levels, compared with the step", "The numbers along and against haven't changed", "The step between the levels has gotten much smaller", "The same numbers over a smaller step mean a lower temperature"],
      model: "Temperature isn't some stuff that has to flow out. For magnets with two levels, it tells you how they're shared out, compared with the size of the step. When you lower the field, the numbers stay the same, because nothing can turn over without energy. But the step gets, say, ten times smaller. If so few of them are on the upper level even though it costs so little now, there must be hardly any shaking, and that's what cold means. Touch them with something warmer, and heat flows into them.",
    },
    step: "Cooling with a magnet",
    before: { lesson: "statistical-mechanics", what: "how the temperature sets the share of atoms in each level" },
    make: mix(cooling),
  },
  {
    id: "a-few-more-below", name: "Only the surplus gives a signal", concept: true,
    spot: "Radio waves act on many nuclei at once, a signal fades when it's too strong, or the question asks how many nuclei really count.",
    teach: [
      "Imagine two rooms joined by a revolving door, with 500,010 people in one and 499,990 in the other. Every minute one in ten people from each room goes through the door. That's 50,001 one way and 49,999 the other. A counter at the door that only shows the difference says 2, so you'd hardly know that anyone was moving.",
      "The radio wave is that door. It flips protons up from the lower level, and each of them takes in a photon. It's just as good at flipping others down, and each of those gives a photon back. What you see is the difference, and that depends on the small surplus on the lower level, which is about 10 in a million in a scanner.",
      "If the door turns faster, the rooms soon hold the same number of people. Then the counter shows nothing, even though people are still going through. That's why a strong signal fades, and nobody got lost.",
      "What makes the rooms different again? It can't be the door, because it treats both alike. It's heat: as the protons exchange heat with their surroundings, the lower level fills up a little more. In water that takes a few seconds.",
    ],
    see: {
      demo: { plot: "lasergain" },
      guess: "A wave goes through a crowd of atoms with two levels and flips them up and down. Put 45 percent of them on the upper level, and at the far end 0.82 of the wave is left. What will be left when exactly 50 percent are on the upper level?",
      saw: "All of it, 1.00 times what went in. Just as many flip down as up, so nothing goes missing. That's what happens when a strong signal has made the absorption fade away. With 55 percent on the upper level, the wave even comes out stronger, at 1.22.",
    },
    plan: [
      "Work out the surplus. For protons it's x = 0.00102 × B/T, as a share of all of them.",
      "Count the flips up and the flips down. Only the difference shows.",
      "If the signal is strong, both levels become equally full and the effect fades.",
      "When the signal is off, heat brings the surplus back, fast at first and then more slowly.",
    ],
    say: {
      ask: "Why does the signal from protons get weaker if you shout at them with a strong radio wave?",
      points: ["The wave is just as good at flipping protons down as up", "Energy goes missing only because a few more are on the lower level", "A strong wave makes both levels equally full", "Only the slow exchange of heat brings the surplus back"],
      model: "The wave flips protons up, and that takes energy. But it's just as good at flipping others down, and that gives the energy back. You only notice it because a few more protons are on the lower level. A strong wave flips so many that both levels soon hold the same number. Then up and down cancel, and no energy goes missing anymore. No protons are lost. After a few seconds of quiet, heat has filled the lower level a little more again.",
    },
    step: "Nuclei in a glass of water",
    before: { lesson: "transients", what: "how something that's out of balance comes back, with e^(−t/τ)" },
    make: mix(surplus),
  },
  {
    id: "the-tone-tells-the-place", name: "The frequency tells the place", concept: true,
    spot: "It's about a scanner, a slope of the field, or lines a few millionths apart. A frequency tells you the field, and the field tells you a place in the body or a neighbor in a molecule.",
    teach: [
      "Hang a row of bells along a street, each one a little higher in pitch than the one before. Close your eyes and have someone ring one of them, and you know right away where it is. A scanner turns your body into a row of bells like that. It makes the field grow a little from left to right, so the hydrogen on the right answers at a slightly higher pitch than the hydrogen on the left.",
      "Now with numbers. Protons answer at 42.6 million swings a second per tesla. Let the field grow by 10 thousandths of a tesla per meter. Then 10 cm to the side it's 1 thousandth stronger, and the answer is 42,600 swings a second faster. Turn that around, and a signal that's 42,600 higher comes from 10 cm to the side.",
      "Who rings the bells? The scanner does. It sends a short radio pulse in the right rhythm, and that tips the hydrogen nuclei in water and fat. For a moment they circle and send radio waves back. Without the pulse there's silence, because the body doesn't make a signal like that by itself.",
      "Inside a molecule, nature makes the differences. The electrons weaken the field at each nucleus by a few millionths, more here and less there. So the frequencies tell a chemist which atoms sit next to each other.",
    ],
    see: {
      demo: { plot: "beamdip" },
      guess: "Use this graph of protons for two places in a scanner. In one the steady field is 0.20 tesla, and the dip is at 8.52 MHz. In the other it's 0.21 tesla. Where will the dip be there? Set the small field to 0.1 first, so the dip is narrow.",
      saw: "At 8.94 MHz, which is 0.42 higher. A hundredth of a tesla more adds 0.426 million swings a second, wherever you start. So if you hear 8.94 instead of 8.52, you know which of the two places it comes from.",
    },
    plan: [
      "Start from 42.6 million swings a second per tesla.",
      "To go from place to field, multiply the slope by the distance. To go from field to frequency, multiply by 42.6 million.",
      "To go backward, turn the frequency into a field, and then the field into a place.",
      "Don't mix up the whole frequency with the small difference the question asks for.",
    ],
    say: {
      ask: "How can a machine that only hears radio waves draw a picture of your brain?",
      points: ["Hydrogen nuclei in water and fat are small magnets that circle in a strong field", "A radio pulse tips them, and they send radio waves back", "The field is made a little different from place to place", "So the frequency tells you where a signal comes from, and its strength tells you how much hydrogen is there"],
      model: "My brain is full of water, and the hydrogen nuclei in it are tiny magnets. In the strong field of the scanner they circle, and a radio pulse makes them send radio waves back. The trick is that the field gets a little stronger from one side to the other, so nuclei in different places answer at slightly different frequencies. The frequency tells the machine where a signal comes from, and the strength tells it how much hydrogen is there. It builds the picture from many answers like that.",
    },
    step: "What the frequency tells you",
    before: { lesson: "magnetism-of-matter", what: "why a nucleus circles faster in a stronger field, for protons 42.6 million times a second per tesla" },
    make: mix(hearing),
  },
];

export const coach: LessonCoach = {
  lesson: "paramagnetism", mistakes, ideas,
  questions: {
    // What did two separate lines mean?
    zod394: {
      idea: "sorted-by-the-slope", level: 2, options: [{ mistake: "any-angle", work: ["Arrows from an oven would point every way. There are two lines, so there must be two kinds of atoms."] }, { mistake: "any-angle", work: ["Arrows that point every way would fill the middle too. So something in the magnet kept them out."] }, null],
      solution: [
        "The uneven field pushes each atom by its μ_z, the part of its magnetism along the field. So the plate shows you which values of μ_z there are.",
        "If the atoms were arrows that can point any way, you'd get every value between fully up and fully down, and the plate would show a smear.",
        "It shows two sharp lines instead, so there are only two values.",
        "It can't be two kinds of silver, because the atoms from one line split again in a turned magnet.",
      ],
      sense: "Two lines mean 2j + 1 = 2, so j = ½. That's the spin of one electron, and it accounts for all the magnetism of a silver atom.",
    },
    // How far sideways has the silver atom moved, in millimeters?
    "18c2eet": {
      idea: "sorted-by-the-slope", level: 2,
      typed: [
        { value: 0.518, why: "The ½ is missing. The atom starts with no sideways speed, so its average speed is only half of the final one.", mistake: "lost-number", work: ["51,800 × 0.0001² = 0.000518 m"] },
        { value: 2590, why: "You have to square the time, so 0.0001 becomes 0.00000001.", mistake: "unit-slip", work: ["½ × 51,800 × 0.0001 = 2.59 m"] },
        { value: 0.000259, why: "That's in meters, and the question asks for millimeters.", mistake: "unit-slip", work: ["½ × 51,800 × 0.0001² = 0.000259 m"] },
        { value: 5.18, why: "That's the sideways speed at the end, 5.18 m/s. The question asks how far it moved.", mistake: "stopped-early", work: ["51,800 × 0.0001 = 5.18"] },
      ],
      solution: ["Sideways, the atom starts from rest and speeds up evenly, just like something that falls. So the distance is ½ a t².", "The time is 0.0001 s, and squared that's 10⁻⁸ s².", "½ × 51,800 × 10⁻⁸ = 0.000259 m.", "Multiply by 1,000, and you get 0.259 mm."],
      sense: "That's a quarter of a millimeter, or about three hairs side by side. The other line is just as far on the other side, so the two are half a millimeter apart.",
    },
    // Protons in 1 tesla flip at 42.6 million swings a second. How strong a magnet is a proton?
    "1bt3spj": {
      idea: "flip-in-step", level: 2,
      typed: [
        { value: 2.82, why: "The 2 is missing. The proton goes from −μ B up to +μ B, and that's twice μ B.", mistake: "lost-number", work: ["6.63 × 42.6 = 282", "282 × 10⁻²⁸ = 2.82 × 10⁻²⁶"] },
        { value: 141, why: "Your digits are right. But 141 × 10⁻²⁸ is 1.41 × 10⁻²⁶.", mistake: "unit-slip", work: ["6.63 × 42.6 / 2 = 141"] },
        { value: 0.225, why: "There's a 2π too many. With h the rule is h f = 2 μ B, where f counts whole swings.", mistake: "lost-number", work: ["1.412 / 2π = 0.225"] },
        { value: 927, why: "That's the magnet of an electron spin, one Bohr magneton. A proton is 658 times weaker.", mistake: "wrong-particle", work: ["9.27 × 10⁻²⁴ = 927 × 10⁻²⁶"] },
      ],
      solution: ["The photon brings the whole step, from −μ B up to +μ B, so h f = 2 μ B.", "That gives μ = h f / (2 B), and B is 1 tesla.", "The digits are 6.63 × 42.6 / 2 = 141, and the powers of ten are −34 + 6 = −28.", "So μ = 141 × 10⁻²⁸ = 1.41 × 10⁻²⁶ J/T."],
      sense: "That's 658 times less than an electron spin, and it's why protons answer to radio waves and electrons to microwaves.",
    },
    // What percentage of the full magnetization do you get in 3 tesla at 300 K?
    "1k2bp3t": {
      idea: "field-against-heat", level: 1,
      typed: [
        { value: 0.00672, why: "That's the share. As a percentage it's a hundred times as large.", mistake: "unit-slip", work: ["0.672 × 3 / 300 = 0.00672"] },
        { value: 0.224, why: "That's for 1 tesla, and the field here is 3 tesla.", mistake: "one-change-only", work: ["0.672 / 300 = 0.00224"] },
        { value: 50.3, why: "That's the share along the field. The other 49.7 percent point against it and cancel nearly all of it.", mistake: "share-for-net", work: ["(1 + 0.00672) / 2 = 0.503"] },
        { value: 100, why: "Even 3 tesla can't line them all up at room temperature. Heat is about 150 times stronger here.", mistake: "all-line-up", work: ["3 tesla is a strong field, so all of them point along it."] },
      ],
      solution: ["First compare field and heat: x = 0.672 × B/T = 0.672 × 3 / 300 = 0.00672.", "That's much smaller than 1, so tanh x is just x, and the share left over is 0.00672.", "Multiply by 100, and you get 0.672 percent."],
      sense: "To line up most of them at 300 K, you'd need a field of many hundred tesla. It's far easier to cool the sample.",
    },
    // You cool the salt to 150 K and double the field. By what factor does its magnetization grow?
    "1rlejuq": {
      idea: "curies-law", level: 1, options: [null, { mistake: "one-change-only", work: ["Twice the field gives twice the magnetization"] }, { mistake: "cold-weakens", work: ["The field doubles it, and the cold cuts it in half again: 2 × ½ = 1"] }],
      solution: ["Only a small part is lined up, so the magnetization goes as B/T.", "The field is twice as strong, which gives a factor of 2.", "The temperature is cut in half, and it's in the denominator, so that gives another factor of 2.", "The second doubling starts from what the first one gave you, so 2 × 2 = 4."],
      sense: "This only works while x is small. For electron spins that start in 1 tesla, it goes from 0.22 percent to 0.9 percent, which is still small.",
    },
    // You lower the field on the isolated magnets to a tenth. Why do they end up colder?
    sbh285: {
      idea: "cooling-by-a-field", level: 2, options: [{ mistake: "cold-needs-loss", work: ["To get colder, heat has to be used up, and turning over costs energy."] }, { mistake: "cold-needs-loss", work: ["To get colder, something warm must have gone away, and only the field did."] }, null],
      solution: ["No heat comes in or goes out, so no magnet turns over. The numbers along and against are the same as at the start.", "By Boltzmann's rule, those numbers depend only on the step between the levels compared with kT.", "The step is ten times smaller now. For the numbers to stay the same, kT has to be ten times smaller too.", "So the magnets are ten times colder."],
      sense: "If you let them touch something that's still at the old temperature, heat flows into them. So they really are colder.",
    },
    // A salt sits at 1.2 K in 3 tesla. The field is lowered to 0.05 tesla.
    "1tywbmj": {
      idea: "cooling-by-a-field", level: 1,
      typed: [
        { value: 72, why: "You have it upside down. That would mean the magnets got much warmer.", mistake: "turned-over", work: ["1.2 × 3 / 0.05 = 72"] },
        { value: 60, why: "60 is how many times weaker the field got. The temperature drops by that factor.", mistake: "stopped-early", work: ["3 / 0.05 = 60"] },
        { value: 1.2, why: "It's true that no heat went out. But the step has shrunk, and the same sharing over a smaller step means a lower temperature.", mistake: "cold-needs-loss", work: ["No heat went out, so it's still 1.2 K."] },
        { value: 0.06, why: "You multiplied the temperature by 0.05. That only works if you start in 1 tesla.", mistake: "one-change-only", work: ["1.2 × 0.05 = 0.06"] },
      ],
      solution: ["With no heat getting in, no magnet turns over, so B/T stays the same.", "The field drops from 3 to 0.05 tesla, a factor of 60.", "So the temperature drops by a factor of 60 too: 1.2 / 60 = 0.02 K."],
      sense: "A real salt may stop a little earlier, because the magnets also feel each other.",
    },
    // You send in a very strong radio signal and keep it on. The absorption fades away. Why?
    xe5j8i: {
      idea: "a-few-more-below", level: 2, options: [{ mistake: "used-up", work: ["Each proton can take in one photon, and after that it's done."] }, null, { mistake: "used-up", work: ["So much power goes in that the sample gets hot, and that spoils the effect."] }],
      solution: ["The signal flips protons up, and that takes energy. It's just as good at flipping others down, and that gives energy back.", "You only see an effect because there are a few more on the lower level.", "A strong signal flips so many that the two levels soon hold the same number, and then up and down balance.", "Only the slow exchange of heat with the surroundings can bring the surplus back, and that takes seconds."],
      sense: "If protons got used up, the effect would never come back. But after a short pause it does.",
    },
    // Hydrogen nuclei flip at 42.6 MHz per tesla. At what frequency in a 3 tesla scanner?
    "1gistow": {
      idea: "the-tone-tells-the-place", level: 1,
      typed: [
        { value: 14.2, why: "You divided. But a stronger field makes a larger step, so the frequency gets higher.", mistake: "turned-over", work: ["42.6 / 3 = 14.2"] },
        { value: 84000, why: "That's for an electron spin. A scanner listens to hydrogen nuclei.", mistake: "wrong-particle", work: ["28,000 × 3 = 84,000"] },
        { value: 255.6, why: "The 2 for the step from down to up is already included in the 42.6 MHz per tesla.", mistake: "lost-number", work: ["2 × 42.6 × 3 = 255.6"] },
        { value: 42.6, why: "That's the frequency in 1 tesla.", mistake: "stopped-early", work: ["42.6 MHz per tesla"] },
      ],
      solution: ["The step between the two levels is proportional to the field, so the frequency is too.", "Each tesla gives you 42.6 MHz, so 3 tesla gives you 42.6 × 3 = 127.8 MHz."],
      sense: "FM radio stations go up to 108 MHz, so this is a pretty ordinary radio wave.",
    },
    // What does an MRI scanner listen to?
    b71ims: {
      idea: "the-tone-tells-the-place", level: 1, options: [null, { mistake: "body-sends", work: ["It knocks loudly, so it must work with sound."] }, { mistake: "body-sends", work: ["Nerves work with electricity, so the scanner picks that up."] }],
      solution: ["In the strong field of the scanner, the hydrogen nuclei in water and fat are small magnets that circle.", "A radio pulse in the right rhythm tips them over.", "For a moment they circle and send out radio waves of their own, and coils pick those up.", "The field is a little different from place to place, so the frequency tells you where each signal comes from."],
      sense: "A bottle of water gives a fine picture too, so the signal doesn't depend on anything being alive.",
    },
  },
};
