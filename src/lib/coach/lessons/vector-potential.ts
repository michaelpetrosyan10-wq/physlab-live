/** The vector potential: loops that turn, energy with currents, and electrons that feel a field that is not where they are. */
import type { Random } from "../random";
import { area, type Case, fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, G_EARTH as g, LIGHT, many, num, PEOPLE, round } from "../write";

/** One unit of flux for an electron, h/q, in tesla-square meters, as the lesson gives it. */
const UNIT = 4.14e-15;
/** Planck's constant, the charge and the mass of the electron, as rounded as in the questions. */
const h = 6.63e-34, q = 1.6e-19, me = 9.11e-31, E0 = 8.85e-12, K = 1.257e-6;
const { PI } = Math, RAD = PI / 180;

/** A number below a line: 3 × 10⁸ needs brackets there. */
const under = (x: number) => (num(x).includes("×") ? `(${num(x)})` : num(x));
const amps = (n: number) => many(n, "ampere");
const twiceOr = (x: number) => (x === 2 ? "twice" : x === 0.5 ? "half" : x === 1 / 3 ? "a third of" : `${num(x)} times`);
/** Turns a typed problem into one with choices, now and then. The most telling wrong answer always stays in. */
function either(r: Random, made: Made, share = 0.35, write = (v: number) => (v === 0 ? "0" : `${num(Number.isInteger(v) ? v : round(v, 3))} ${made.typed!.unit}`)): Made | null {
  // Nobody says "1 thousandths". Take other numbers.
  if (num(made.right.value as number) === "1" && /^(?:\w+ths|amperes|stripes|degrees|turns)\b/.test(made.typed!.unit)) return null;
  if (!r.chance(share)) return made;
  const text = (v: Made["right"]["value"]) => capital(write(v as number));
  // The site cannot read a choice that is a bare power of ten, and "1 millionths" is no English either.
  if ([made.right, ...made.wrong].some((w) => /^10[⁻⁰¹²³⁴-⁹]|^1 (?:\w+ths|amperes|stripes|degrees|turns)/.test(text(w.value)))) return made;
  const [first, ...rest] = made.wrong;
  return { ...made, typed: undefined, right: { ...made.right, text: text(made.right.value) }, wrong: [first, ...r.shuffle(rest)].map((w) => ({ ...w, text: text(w.value) })) };
}

type P3 = readonly [number, number, number];
const cross = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** The twist on a rectangular coil whose axis is `deg` away from B, from the pushes on its four sides, each with its lever. */
function twistOfSides(current: number, w: number, l: number, B: number, deg: number): number {
  const t = deg * RAD, across: P3 = [Math.cos(t), 0, -Math.sin(t)], along: P3 = [0, 1, 0];
  const corner = (a: number, b: number): P3 => [(a * w * across[0]) / 2, (b * l * along[1]) / 2, (a * w * across[2]) / 2];
  const four = [corner(1, 1), corner(-1, 1), corner(-1, -1), corner(1, -1)];
  let sum = 0;
  four.forEach((p, i) => { const e = four[(i + 1) % 4], middle: P3 = [(p[0] + e[0]) / 2, (p[1] + e[1]) / 2, (p[2] + e[2]) / 2], push = cross([current * (e[0] - p[0]), current * (e[1] - p[1]), current * (e[2] - p[2])], [0, 0, B]); sum += cross(middle, push)[1]; });
  return Math.abs(sum);
}

/** Walks once around a loop with these corners and adds up the part of A along each small step. */
function onceAround(A: (x: number, y: number) => readonly [number, number], corners: readonly (readonly [number, number])[], steps = 400): number {
  let sum = 0;
  corners.forEach(([ax, ay], i) => { const [bx, by] = corners[(i + 1) % corners.length]; for (let k = 0; k < steps; k++) { const t = (k + 0.5) / steps, [u, v] = A(ax + (bx - ax) * t, ay + (by - ay) * t); sum += (u * (bx - ax) + v * (by - ay)) / steps; } });
  return sum;
}
/** A outside a thin coil at the origin with this flux: it goes around, one over the distance. */
const outsideCoil = (flux: number) => (x: number, y: number) => [(-flux * y) / (2 * PI * (x * x + y * y)), (flux * x) / (2 * PI * (x * x + y * y))] as const;

const mistakes: Mistake[] = [
  {
    id: "plane-for-axis", habit: "reading", name: "Measured from the loop instead of its axis",
    thinking: "When you look at a loop, you see its flat face, so an angle “of the loop” sounds like the angle of that face. But the θ in the formula belongs to the axis, where μ points, and that's at right angles to the face.",
    why: [
      "Hold a pencil upright on the middle of a plate. The pencil is μ. If you lay the plate flat on the table, the pencil points straight up, so the two are always 90° apart.",
      "You can check it with the pushes on the wires. When the field runs along the face of the loop, the two sides are pushed opposite ways as far from the middle as they can be, so that's where the torque is strongest. In the formula that has to be θ = 90°, not 0°.",
    ],
    fix: "Draw the loop edge-on as a short line, and draw μ at right angles to it. Then measure the angle between μ and the field.",
    always: "θ is the angle between the field and μ, not the face of the loop.",
  },
  {
    id: "slope-for-height", habit: "change", name: "Mixed up height and slope",
    thinking: "Torque and energy go together so closely that it's easy to take one for the other, and the same goes for a pull and the field that causes it. It feels as if they should be large in the same place and zero in the same place.",
    why: [
      "Think of a hill. At the top you're as high as you can get, but the ground there is level. The steepest part is halfway up, where the height is nothing special. The energy of a loop is like the height, and the torque is like the slope.",
      "It's the same with the pull. In the middle of a large uniform field, a magnet is in a strong B but doesn't get pulled anywhere. Near a small magnet B is weaker, but it changes with every centimeter, and there you feel a pull.",
    ],
    fix: "First decide which of the two you want. Energy goes with cos θ and with B itself. Torque goes with sin θ, and the pull goes with how fast B grows. In the same way, E depends on how fast A changes, not on how large A is.",
    always: "Energy is the height of the hill. Torque and pull are its slope.",
  },
  {
    id: "zero-is-lowest", habit: "names", name: "Thought zero was the lowest energy",
    thinking: "Zero energy sounds like no energy at all, and how could anything have less than nothing? So the place where the energy is zero looks like the place where things come to rest.",
    why: [
      "We call sea level zero, but a stone still sinks below it. Where you put the zero is up to you. For the loop we put it at a right angle, because that keeps the formula short.",
      "Hold a compass needle at a right angle to the field and let go. It doesn't stay there, it swings toward the field. So its energy must be able to go lower than zero.",
    ],
    fix: "Always compare two energies with each other. The smaller number is the lower energy, and −3 is lower than 0.",
    always: "Zero is only a mark on the scale. Look for the lowest number, minus signs included.",
  },
  {
    id: "field-does-work", habit: "everyday", name: "Mixed up who does the work",
    thinking: "A magnet snatches a nail out of your hand and can lift a car, so something is clearly doing work. Then you read that a magnetic field does no work on a charge. Both are true, but they're hard to hold together, so it's natural to let one of them win.",
    why: [
      "Look at a single charge. The push q v × B is always at right angles to its motion, and a push from the side turns you without making you any faster. It's how a rail guides a train around a bend without driving it.",
      "When a wire gets pushed sideways, its charges move sideways too, and that causes a second push, backward along the wire. The battery has to work against it, and that costs exactly as much as the wire gains. The field only passes the energy along.",
    ],
    fix: "Ask who is losing energy. It could be the battery, or your hand, or the magnet and the iron as they settle into a state with less energy. The field does no work on the charges, so it can't be the one that pays.",
    always: "Magnetic forces only turn charges, so look for someone else who pays.",
  },
  {
    id: "uncounted-payer", habit: "part", name: "Forgot to count someone who pays",
    thinking: "You looked at the loop and the field, because they're right there in the picture. The batteries are out of sight, so they're easy to forget. But then something gains energy and nobody seems to have paid for it.",
    why: [
      "Follow the energy of a loop that gets pulled into a field while its current is held steady. The motion gains 1 joule, and the field gains 1 joule too. If you stop there, 2 joules have come from nowhere.",
      "But when the flux changes, it takes energy to hold a current steady. The loop's battery gives 1 extra joule and the magnet's battery gives another. That's 2 in and 2 out, so once everyone is counted, it all adds up.",
    ],
    fix: "List everything that can hold or give energy: the motion, the field, the loop's battery and the magnet's battery. Then add it all up.",
    always: "If energy seems to come from nowhere, look for whoever you didn't count.",
  },
  {
    id: "only-where-b-is", habit: "cause", name: "No field here, so nothing happens here",
    thinking: "A magnetic force needs a field right where the charge is. So if B is zero all along the path, it seems that nothing can act on the electron and nothing can change. For balls and planets that's exactly right.",
    why: [
      "People have tried it. In 1986 a tiny ring magnet was wrapped in a superconductor, so that no field could get out, and covered so that no electron could get in. The stripes still moved.",
      "The rule for electron waves has no force in it at all. It asks for the sum of A along the path, and there is A outside the coil, circling around it. So the paths on the two sides of the coil turn their arrows by different angles.",
    ],
    fix: "For electron waves, ask how much flux there is between the two paths. That decides what happens, even if no electron ever touches the field.",
    always: "With electron waves, ask what lies between the two paths.",
  },
  {
    id: "phase-is-not-length", habit: "picture", name: "Thought phase makes the arrow shorter",
    thinking: "Something is acting on the electrons, so it seems as if it should weaken them, blur the picture, or keep some of them from reaching the screen.",
    why: [
      "Move one hand of a clock ahead by an hour and measure both hands again. They're as long as they were before. That's all an extra phase does, it turns an arrow.",
      "What changes is where the two arrows agree. At the old bright spots they're now a little out of step, but a bit to the side they agree completely. So the stripes are as clear as before, just in a new place.",
    ],
    fix: "Keep two questions apart. How long are the arrows, and which way do they point? A only changes the second.",
    always: "Phase turns an arrow. It never makes it longer or shorter.",
  },
  {
    id: "turns-and-angles", habit: "units", name: "Mixed up turns and angles",
    thinking: "The constants h and ħ look almost the same, and a full turn can be written as 1, as 360 degrees or as 2π. So it's easy to pick up the wrong one, or to take half a turn for a whole one.",
    why: [
      "A full turn of phase brings the arrow back to where it was, so the picture looks the same. Half a turn leaves it pointing the opposite way, and bright becomes dark. A quarter turn is somewhere in between.",
      "The rule (q/ħ) × flux gives the angle in radians, where a full turn is 6.28. It's easier to count turns, and for that you divide the flux by h/q. Both give the same answer, because h is 2π times ħ.",
    ],
    fix: "Count full turns first. How many units of h/q is the flux? Each unit is one stripe, which is 360 degrees or 2π radians.",
    always: "Flux divided by h/q gives the number of turns, and the number of stripes.",
  },
  {
    id: "at-once", habit: "everyday", name: "Thought the news arrives at once",
    thinking: "You flip a switch and the lamp is on. In daily life light and electric fields are so fast that you never catch them on their way, so it feels as if a change here is a change everywhere.",
    why: [
      "The sunlight you see now left the Sun 8 minutes ago. If the Sun went dark this second, you could go on reading in full daylight for another 8 minutes.",
      "You can even notice it on the phone. When a call goes by way of a satellite 36,000 km up, there's a short pause before the other person answers. The news has to go up and come down again, and that takes a quarter of a second each time.",
    ],
    fix: "Divide the distance by the speed of light. What you find here now is what was going on over there that long ago.",
    always: "Distance divided by c tells you how old the news is.",
  },
  {
    id: "rule-of-rest", habit: "limits", name: "Used a rule that only holds at rest",
    thinking: "Coulomb's law worked in every lesson so far, and so did E as the slope of the voltage. No wonder they look like laws that always hold. But all those lessons had one thing in common, which is that nothing was changing.",
    why: [
      "Put a ring of wire around a coil and switch the coil on. A current runs in the ring, so there must be an E pushing it around in a circle. But no landscape can go downhill all the way around and end up back where it started.",
      "While A is changing, it makes an electric field of its own, and that's how every transformer works. If E were nothing but the slope of a voltage, there wouldn't be any transformers.",
    ],
    fix: "Before you use a rule, ask whether it needs everything to be steady. The force law, ∇·B = 0, ∇·E = ρ/ε₀ and B = ∇ × A never do.",
    always: "If something is changing, check which rules still hold.",
  },
  {
    id: "forgot-half", habit: "part", name: "Lost the ½, or added one too many",
    thinking: "There are two rules that look almost the same. A loop in someone else's field has the energy I × flux, and a circuit in its own field has ½ I × flux. It's easy to drop the ½, or to carry it over to the wrong one.",
    why: [
      "Build up the current in a coil slowly from zero. At the start there's no flux, so raising the current costs nothing. At the end the flux is at its full size. On average it's half of that, which is where the ½ comes from.",
      "If the field belongs to another magnet, it's there at full size from the beginning, so there's nothing to average. In the big sum ½ × j·A the ½ has another job, because there every pair gets counted twice, as if you asked everyone at a party how many hands they shook.",
    ],
    fix: "Ask whose field it is. If it's the circuit's own, use ½ I × flux. If it's someone else's, use I × flux, once for the pair.",
    always: "Its own flux gets a ½. Someone else's flux doesn't.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Used the wrong power",
    thinking: "Twice as much of one thing gives twice as much of the other. That's true so often that it's the first thing to come to mind. And once you've met a few squares, everything starts to look like a square.",
    why: [
      "The flux through a round coil goes with its area. If you make the radius twice as large, four times as much flux fits inside.",
      "The energy of a coil is ½ I × flux, and its own flux grows along with its current. So twice the current also means twice the flux, and that makes four times the energy.",
    ],
    fix: "Write down everything that changes when you change that one thing. Then multiply all the factors.",
    always: "When you double one thing, ask what else doubles with it.",
  },
  {
    id: "raw-number", habit: "units", name: "Used a number without changing its unit",
    thinking: "The number was right there, so you used it just as it was. But questions are written in handy units like centimeters, millitesla or grams, and the formulas want meters, tesla and kilograms.",
    why: [
      "A square of 1 cm has sides of a hundredth of a meter, so its area is a hundredth of a hundredth, or one ten-thousandth of a square meter. If you only divide by 100, your coil comes out 100 times too large.",
      "The result can give it away. If a motor coil the size of your palm had a torque of 600 N·m, it would beat the engine of most cars.",
    ],
    fix: "Before you start, rewrite every number in meters, square meters, tesla and kilograms. For an area, change the sides first and then multiply. At the end, check the unit next to the answer box.",
    always: "Change the units first, then calculate.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stood out, and you worked with that. But something else counts too, and it's easy to miss. It could be the number of turns, the angle, the second side or the time.",
    why: [
      "In a motor coil with 50 turns, the field twists every one of them. If you leave out the turns, your motor is so weak that it could hardly turn itself.",
      "A number is in a formula because the result would be different without it. So imagine making that one thing twice as large, and ask whether your answer would notice.",
    ],
    fix: "Read the question once more and mark every number you used. If one is left over, you should be able to say why.",
    always: "Check every number in the question. If you left one out, do you know why?",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is correct, and you do need it. But it's from partway through the problem. It feels like the answer because you worked for it, or because it was right there on the page.",
    why: [
      "The units give it away. Current times area is a magnetic moment, in ampere square meters. A torque is in newton-meters, so you're not there yet.",
      "Ask whether your number could be the answer. A coil has the same moment in a strong field as it has in no field at all, so the moment alone can't tell you how hard the coil gets twisted.",
    ],
    fix: "Say what your number is, with its unit, and compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question again.",
  },
  {
    id: "upside-down", habit: "sums", name: "Did one step backward",
    thinking: "You had the right numbers and the right idea. Then you multiplied where you should have divided, or a sign got flipped, or a 2 got lost. It happens to everyone.",
    why: [
      "Here's a test that takes five seconds. Imagine one number is huge and ask what should happen. If a coil gets wider but the flux stays the same, the field must get weaker. If your formula says it gets stronger, something is on the wrong side of the fraction.",
      "The units can tell you too. Flux is field times area. If you want a field but get tesla times m⁴, you multiplied by the area instead of dividing.",
    ],
    fix: "Before you trust a result, ask yourself in words whether more of this should give more of that or less.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
];

/* ---------- 1. The twist on a loop ---------- */

function twistOnce(r: Random): Made | null {
  const deg = r.pick([20, 30, 40, 45, 50, 60, 70, 90]), s = Math.sin(deg * RAD);
  if (r.chance(0.6)) {
    const mu = r.pick([0.02, 0.05, 0.1, 0.2, 0.4, 0.5, 0.8, 1.2, 2]), B = r.pick([0.05, 0.1, 0.2, 0.3, 0.5, 0.8]), T = mu * B * s, what = r.pick(["A small coil", "A small bar magnet", "A loop of wire", "A strong little magnet"]);
    return either(r, {
      question: `${what} with a magnetic moment of ${mu} A·m² sits in a field of ${B} T. Its magnetic moment points at ${deg === 90 ? "a right angle" : `an angle of ${deg}°`} to the field. How strong is the torque on it?`,
      right: { value: T, why: `The torque is μ B sin θ = ${mu} × ${B}${deg === 90 ? "" : ` × ${num(s)}`} = ${num(T)} N·m.` },
      wrong: [
        ...(deg === 90 ? [{ value: 0, why: "You used the cosine, which is zero at a right angle. But torque goes with the sine, and at a right angle it's as strong as it gets.", mistake: "slope-for-height", work: [`${mu} × ${B} × cos 90° = 0`] }] : [
          { value: mu * B * Math.cos(deg * RAD), why: "The cosine belongs to the energy. Torque goes with the sine, so it's zero when μ points along the field.", mistake: "slope-for-height", work: [`${mu} × ${B} × ${num(Math.cos(deg * RAD))} = ${num(mu * B * Math.cos(deg * RAD))}`] },
          { value: mu * B, why: `That's the strongest torque, the one at a right angle. At ${deg}° it's weaker.`, mistake: "one-part-only", work: [`${mu} × ${B} = ${num(mu * B)}`] }]),
        { value: mu / B, why: "You divided by the field, but a stronger field has to twist harder.", mistake: "upside-down", work: [`${mu} / ${B} = ${num(mu / B)}`] },
        { value: B * s, why: "You left out the loop's magnetic moment. With more current or more area, a loop gets twisted harder.", mistake: "one-part-only", work: [`${B}${deg === 90 ? "" : ` × ${num(s)}`} = ${num(B * s)}`] },
      ],
      typed: { unit: "N·m", hint: "Torque = μ B sin θ, where θ is the angle between μ and the field." },
      solution: ["The field pushes two opposite sides of a loop in opposite directions, and that twists it. Altogether the torque is μ B sin θ.", deg === 90 ? "At a right angle sin θ = 1, so the torque is as strong as it can be." : `Here θ = ${deg}°, and sin ${deg}° = ${num(s)}.`, `${mu} × ${B}${deg === 90 ? "" : ` × ${num(s)}`} = ${num(T)} N·m.`],
      sense: `${T < 0.02 ? "That's a light twist, like a small weight hanging a few centimeters out" : `It's like hanging a weight of ${num((T / g / 0.1) * 1000, 2)} g 10 cm from the shaft`}. The torque tries to swing μ into line with the field.`,
      proof: () => twistOfSides(mu / 0.02, 0.1, 0.2, B, deg),
    });
  }
  const N = r.pick([1, 20, 50, 100, 200]), S = r.pick([4, 6, 10, 12, 20, 25, 30, 50]), I = r.pick([0.2, 0.5, 1.5, 2, 3, 5]), B = r.pick([0.1, 0.2, 0.4, 0.5]), T = N * I * S * 1e-4 * B;
  if (T < 5e-5) return null;
  return either(r, {
    question: `${N === 1 ? "A single loop of wire" : `A coil of ${N} turns`} has an area of ${S} square centimeters and carries ${amps(I)}. It can turn in a field of ${B} T. What's the strongest torque it can feel?`,
    right: { value: T, why: `The magnetic moment is ${N === 1 ? "" : `${N} × `}${I} × ${num(S / 1e4)} = ${num(N * I * S * 1e-4)} A·m². At a right angle you just multiply that by ${B} T, which gives ${num(T)} N·m.` },
    wrong: [
      { value: T * 100, why: "You divided the square centimeters by 100, but there are 10,000 of them in a square meter.", mistake: "raw-number", work: [`${S} / 100 = ${num(S / 100)} m²`, `${N === 1 ? "" : `${N} × `}${I} × ${num(S / 100)} × ${B} = ${num(T * 100)}`] },
      { value: T / B, why: "That's the magnetic moment, in A·m². Multiply it by the field to get the torque.", mistake: "stopped-early", work: [`${N === 1 ? "" : `${N} × `}${I} × ${num(S / 1e4)} = ${num(T / B)}`] },
      ...(N > 1 ? [{ value: T / N, why: `That's the torque on one turn, and all ${N} of them get twisted.`, mistake: "one-part-only", work: [`${I} × ${num(S / 1e4)} × ${B} = ${num(T / N)}`] }] : []),
      { value: 0, why: "The torque is zero when μ points along the field. The question asks for the strongest one, which is at a right angle.", mistake: "slope-for-height", work: ["sin 0° = 0"] },
    ],
    typed: { unit: "N·m", hint: "Start with the magnetic moment, turns × current × area in square meters. At which angle is the sine largest?" },
    solution: [`The area is ${S} / 10,000 = ${num(S / 1e4)} m².`, `The magnetic moment is ${N === 1 ? "" : `${N} × `}${I} × ${num(S / 1e4)} = ${num(T / B)} A·m².`, `The torque μ B sin θ is strongest when sin θ = 1, with μ at a right angle to the field: ${num(T / B)} × ${B} = ${num(T)} N·m.`],
    sense: "Only the area of the loop matters, not its shape, because you can cover any flat loop with small rectangles.",
    proof: () => N * twistOfSides(I, 0.02, S / 200, B, 90),
  });
}

function twistCoil(r: Random): Made | null {
  const N = r.pick([20, 25, 40, 50, 80, 100, 150, 200]), w = r.pick([2, 3, 4, 5, 6, 8]), l = r.pick([4, 5, 6, 8, 10]), I = r.pick([0.5, 1.5, 2, 3, 4, 5]), B = r.pick([0.1, 0.15, 0.2, 0.3, 0.4, 0.5]), S = (w * l) / 1e4, mu = N * I * S, flat = r.chance(0.6), given = r.pick([20, 25, 30, 40, 50, 60, 65, 70]), deg = flat ? 90 - given : given, s = Math.sin(deg * RAD), T = mu * B * s;
  if (w > l) return null;
  return either(r, {
    question: `A motor coil has ${N} turns, each ${w} cm by ${l} cm, and carries ${amps(I)}. It sits in a field of ${B} T, and right now ${flat ? `the face of the coil makes an angle of ${given}° with the field` : `its axis makes an angle of ${given}° with the field`}. How strong is the torque?`,
    right: { value: T, why: `μ = ${N} × ${I} × ${num(S)} = ${num(mu)} A·m². ${flat ? `The axis is at a right angle to the face of the coil, so θ = 90° − ${given}° = ${deg}°. ` : ""}The torque is ${num(mu)} × ${B} × ${num(s)} = ${num(T)} N·m.` },
    wrong: [
      { value: mu * B * Math.cos(deg * RAD), why: flat ? `The ${given}° is the angle of the coil's face. The formula needs the angle between its axis and the field, which is ${deg}°.` : "You used the cosine, as if the angle belonged to the coil's face. But it's the angle of the axis, and torque goes with its sine.", mistake: "plane-for-axis", work: [flat ? `${num(mu)} × ${B} × sin ${given}° = ${num(mu * B * Math.cos(deg * RAD))}` : `${num(mu)} × ${B} × cos ${given}° = ${num(mu * B * Math.cos(deg * RAD))}`] },
      { value: T / N, why: `That's the torque on one turn, and the coil has ${N}.`, mistake: "one-part-only", work: [`${I} × ${num(S)} × ${B} × ${num(s)} = ${num(T / N)}`] },
      { value: mu * B, why: "That's the strongest torque, with the axis at a right angle to the field. Right now it's weaker.", mistake: "one-part-only", work: [`${num(mu)} × ${B} = ${num(mu * B)}`] },
      { value: T * 100, why: "The area went wrong. To turn square centimeters into square meters, divide by 10,000, not by 100.", mistake: "raw-number", work: [`${w} × ${l} / 100 = ${num((w * l) / 100)} m²`] },
    ],
    typed: { unit: "N·m", hint: "Magnetic moment = turns × current × area. Then check which angle you need. It's the one between the coil's axis and the field." },
    solution: [`Area of one turn: ${w / 100} × ${l / 100} = ${num(S)} m².`, `Magnetic moment: ${N} × ${I} × ${num(S)} = ${num(mu)} A·m². It points along the coil's axis.`, flat ? `The face of the coil is ${given}° from the field. The axis is at right angles to the face, so it's ${deg}° from the field: θ = ${deg}°.` : `The axis is ${given}° from the field, so θ = ${given}°.`, `Torque: μ B sin θ = ${num(mu)} × ${B} × ${num(s)} = ${num(T)} N·m.`],
    sense: "The torque is strongest when the field runs along the face of the coil, and it's zero when the field goes straight through. That's why a motor needs a switch, or several coils.",
    proof: () => N * twistOfSides(I, w / 100, l / 100, B, deg),
  });
}

function twistStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const N = r.pick([50, 100, 150, 200, 300]), S = r.pick([10, 20, 30, 40, 50]), I = r.pick([1, 2, 3, 4, 5]), B = r.pick([0.2, 0.3, 0.4, 0.5]), rad = r.pick([1, 1.5, 2, 2.5, 4]), T = N * I * S * 1e-4 * B, m = T / (g * (rad / 100));
    if (m < 0.2 || m > 60) return null;
    return either(r, {
      question: `A motor coil has ${N} turns of ${S} square centimeters each and carries ${amps(I)} in a field of ${B} T. A string wound around its shaft, which has a radius of ${num(rad)} cm, holds up a load. How many kilograms can the motor just barely hold when its torque is strongest?`,
      right: { value: m, why: `The strongest torque is ${N} × ${I} × ${num(S / 1e4)} × ${B} = ${num(T)} N·m. At ${num(rad)} cm from the middle that holds ${num(T)} / ${num(rad / 100)} = ${num(T / (rad / 100))} N, the weight of ${num(m)} kg.` },
      wrong: [
        { value: T / (rad / 100), why: "That's the force in newtons. Divide it by 9.8 to get kilograms.", mistake: "stopped-early", work: [`${num(T)} / ${num(rad / 100)} = ${num(T / (rad / 100))} N`] },
        { value: m / N, why: `You left out the turns. The field twists all ${N} of them.`, mistake: "one-part-only", work: [`${I} × ${num(S / 1e4)} × ${B} = ${num(T / N)} N·m`] },
        { value: T / g, why: "You left out the radius of the shaft. The same torque can hold more on a thin shaft than on a thick one.", mistake: "one-part-only", work: [`${num(T)} / 9.8 = ${num(T / g)}`] },
        { value: (T * (rad / 100)) / g, why: "You multiplied by the radius. But on a wider shaft the load has a longer lever arm, so the motor can hold less.", mistake: "upside-down", work: [`${num(T)} × ${num(rad / 100)} / 9.8 = ${num((T * (rad / 100)) / g)}`] },
      ],
      typed: { unit: "kg", hint: "Find the coil's strongest torque. A load m on a shaft of radius r twists back with m g r." },
      solution: [`Magnetic moment: ${N} × ${I} × ${num(S / 1e4)} = ${num(T / B)} A·m².`, `Strongest torque, at a right angle: ${num(T / B)} × ${B} = ${num(T)} N·m.`, `The load pulls at the edge of the shaft, ${num(rad / 100)} m from the middle, so its torque is force × ${num(rad / 100)}. The force can be as large as ${num(T)} / ${num(rad / 100)} = ${num(T / (rad / 100))} N.`, `That's the weight of ${num(T / (rad / 100))} / 9.8 = ${num(m)} kg.`],
      sense: "As the coil turns, its torque rises and falls with the sine. Real motors have several coils, so that one of them is always near its best angle.",
      proof: () => solve((kg) => N * twistOfSides(I, 0.05, S / 500, B, 90) - kg * g * (rad / 100), 0, 500),
    });
  }
  if (kind === 1) {
    const N = r.pick([30, 40, 50, 80, 100]), S = r.pick([2, 3, 4, 5, 6]), B = r.pick([0.2, 0.25, 0.3, 0.4]), c = r.pick([2, 4, 5, 8, 10]), I = r.pick([2, 3, 4, 5, 8, 10, 12, 20]), T = N * I * 1e-3 * S * 1e-4 * B, deg = T / (c * 1e-7);
    if (deg < 5 || deg > 90) return null;
    return either(r, {
      question: `In a needle meter, a coil of ${N} turns, ${S} square centimeters each, sits in a field of ${B} T that's always at a right angle to its axis. A spring twists back with ${c} × 10⁻⁷ N·m for each degree. How far does the needle turn when the current is ${num(I)} thousandths of an ampere?`,
      right: { value: deg, why: `The torque is ${N} × ${num(I / 1000)} × ${num(S / 1e4)} × ${B} = ${num(T)} N·m. The spring balances it after ${num(T)} / (${c} × 10⁻⁷) = ${num(deg)} degrees.` },
      wrong: [
        { value: deg / N, why: `You left out the turns. The current goes through all ${N} of them.`, mistake: "one-part-only", work: [`${num(I / 1000)} × ${num(S / 1e4)} × ${B} = ${num(T / N)} N·m`, `${num(T / N)} / (${c} × 10⁻⁷) = ${num(deg / N)}`] },
        { value: deg / B, why: "You left out the field. What you divided by the spring is the magnetic moment.", mistake: "one-part-only", work: [`${num(T / B)} / (${c} × 10⁻⁷) = ${num(deg / B)}`] },
        { value: deg * 100, why: "The area went wrong. There are 10,000 square centimeters in a square meter.", mistake: "raw-number", work: [`${S} / 100 = ${num(S / 100)} m²`] },
      ],
      typed: { unit: "degrees", hint: "The needle stops where the spring twists back as hard as the field twists it forward." },
      solution: [`Torque from the field: N I (area) B = ${N} × ${num(I / 1000)} × ${num(S / 1e4)} × ${B} = ${num(T)} N·m.`, `The spring twists back with ${c} × 10⁻⁷ N·m for each degree.`, `The needle rests where the two are equal: angle = ${num(T)} / (${c} × 10⁻⁷) = ${num(deg)} degrees.`],
      sense: "Twice the current gives twice the angle, so the marks on the scale are evenly spaced. That's why these meters are built this way.",
      // Another way: let the needle creep until the two twists balance.
      proof: () => { const field = N * twistOfSides(I / 1000, 0.01, S / 100, B, 90); let at = 0; for (let i = 0; i < 4000; i++) at += (field - c * 1e-7 * at) / (c * 1e-7) / 100; return at; },
    });
  }
  const k = r.pick([2, 3, 4, 5]), T1 = r.pick([0.6, 0.8, 1.2, 2, 2.4, 3, 6, 12]), square = r.chance(0.5), T2 = T1 / k, shape = square ? "square" : "round";
  return either(r, {
    question: `A piece of wire is bent into a single ${shape} loop. With a certain current, the strongest torque a magnet can put on it is ${num(T1)} thousandths of a N·m. Now the same wire is wound into ${k} smaller ${shape} turns, with the same current and the same field. What's the strongest torque now?`,
    right: { value: T2, why: `Each turn is 1/${k} as wide, so it has 1/${k * k} of the area. With ${k} turns that makes ${k} / ${k * k} = 1/${k}.` },
    wrong: [
      { value: T1 * k, why: `You only counted the turns. But when you get ${k} turns out of the same wire, each one is smaller and has much less area.`, mistake: "one-part-only", work: [`${num(T1)} × ${k} = ${num(T1 * k)}`] },
      { value: T1, why: "The wire is the same, but in a smaller loop the pushes act closer to the middle. Their lever arms are shorter, so the torque is weaker.", mistake: "one-part-only", work: ["The same wire, so the same torque"] },
      { value: T1 / (k * k), why: `You used the area of one turn but forgot that there are ${k} of them.`, mistake: "one-part-only", work: [`${num(T1)} / ${k}² = ${num(T1 / (k * k))}`] },
    ],
    typed: { unit: "thousandths of a N·m", hint: "The torque goes with turns × area. How large is one turn when the same wire has to go around more often?" },
    solution: [`The torque is strongest at a right angle, where it's turns × current × area × B. The current and the field stay the same.`, `The wire goes around ${k} times instead of once, so each turn is 1/${k} as wide and has 1/${k * k} of the area.`, `Turns × area is ${k} / ${k * k} = 1/${k} of what it was.`, `${num(T1)} / ${k} = ${num(T2)} thousandths of a N·m.`],
    sense: "If you're short of wire, one wide loop is best. Motors use many turns because they only have room for a small area.",
    proof: () => { const side = 0.4, best = (n: number) => n * twistOfSides(1, side / n, side / n, 1, 90); return (T1 * best(k)) / best(1); },
  });
}

/* ---------- 2. The energy of a turned loop, and the pull ---------- */

const TURNERS = ["a small bar magnet", "a magnet on a pivot", "a small flat coil", "a strong little magnet"] as const;
/** cos 90° comes out as a tiny number, and it is zero. */
const tidy = (x: number) => (Math.abs(x) < 1e-12 ? 0 : x);
/** The work of turning, with the twist added up over many small angles. */
const byTurning = (mu: number, B: number, from: number, to: number) => area((a) => mu * B * Math.sin(a), from * RAD, to * RAD, 1000);

function turnOnce(r: Random): Made | null {
  const mu = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1, 1.5, 2]), B = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.5]), P = mu * B, what = r.pick(TURNERS);
  if (r.chance(0.55)) {
    const whole = r.chance(0.55), W = whole ? 2 * P : P;
    return either(r, {
      question: `${capital(what)} with a magnetic moment of ${mu} A·m² points along a field of ${B} T. How much work does it take to turn it ${whole ? "all the way over, until it points against the field" : "until it's at a right angle to the field"}?`,
      right: { value: W, why: whole ? `The energy goes from −μ B to +μ B, so it takes 2 × ${mu} × ${B} = ${num(W)} J.` : `The energy goes from −μ B to zero, so it takes ${mu} × ${B} = ${num(W)} J.` },
      wrong: [
        whole ? { value: P, why: "That only gets it to a right angle, where the energy is zero. From there it's just as far up again.", mistake: "zero-is-lowest", work: [`From 0 to ${num(P)}`] } : { value: 2 * P, why: "That's the work for the whole half turn. At a right angle you're only halfway up.", mistake: "one-part-only", work: [`2 × ${mu} × ${B} = ${num(2 * P)}`] },
        { value: 0, why: whole ? "There's no torque at the start and none at the end, but you're turning against one all the way in between." : "Zero is the energy at the end. It started at −μ B, and you pay for the difference.", mistake: whole ? "slope-for-height" : "zero-is-lowest", work: [whole ? "sin 0° = 0 and sin 180° = 0" : "−μ B cos 90° = 0"] },
        { value: whole ? P * PI : (P * PI) / 2, why: "You used the strongest torque for the whole turn, but it's only that strong at a right angle.", mistake: "one-part-only", work: [whole ? `${num(P)} × 3.14 = ${num(P * PI)}` : `${num(P)} × 1.57 = ${num((P * PI) / 2)}`] },
      ],
      typed: { unit: "J", hint: "U = −μ B cos θ. Work it out at the start and at the end, then subtract." },
      solution: [`Along the field, cos 0° = 1, so U = −μ B = −${mu} × ${B} = −${num(P)} J.`, whole ? `Against the field, cos 180° = −1, so U = +${num(P)} J.` : "At a right angle, cos 90° = 0, so U = 0.", `The work is the difference: ${whole ? num(P) : "0"} − (−${num(P)}) = ${num(W)} J.`],
      sense: whole ? "If you let go, it swings around again and gives you all of that energy back." : "Turning it another 90°, until it points against the field, would take the same amount again.",
      proof: () => byTurning(mu, B, 0, whole ? 180 : 90),
    });
  }
  const G = r.pick([0.5, 1, 2, 3, 4, 5, 8, 10]), F = mu * G;
  return either(r, {
    question: `${capital(what)} with a magnetic moment of ${mu} A·m² has lined up with a field. Where it sits the field is ${B} T, and it grows by ${G} T per meter in the direction the field points. How hard is it pulled?`,
    right: { value: F, why: `The pull is μ times how much B grows per meter: ${mu} × ${G} = ${num(F)} N.` },
    wrong: [
      { value: P, why: "You used the field itself. But a uniform field doesn't pull at all, however strong it is. What pulls is a field that changes from place to place.", mistake: "slope-for-height", work: [`${mu} × ${B} = ${num(P)}`] },
      { value: mu * B * G, why: "You don't need the strength of the field here, only how fast it grows.", mistake: "slope-for-height", work: [`${mu} × ${B} × ${G} = ${num(mu * B * G)}`] },
      { value: G / mu, why: "You divided, but a stronger magnet gets pulled harder.", mistake: "upside-down", work: [`${G} / ${mu} = ${num(G / mu)}`] },
    ],
    typed: { unit: "N", hint: "The energy is −μ B. The pull tells you how fast that drops as the magnet moves along." },
    solution: ["Once it's lined up, the energy is −μ B. That's lower where B is larger, so that's the way it gets pulled.", "The pull is the slope of the energy, or how much it drops per meter.", `B grows by ${G} T per meter, so the energy drops by ${mu} × ${G} = ${num(F)} J per meter, and that's a force of ${num(F)} N.`],
    sense: `The ${B} T itself doesn't add anything to the pull. In the wide, uniform field of a large coil, the same magnet would turn but not go anywhere.`,
    // Another way: a small ring in this field. The field spreads, and its sideways part pushes on every step of the ring.
    proof: () => { const a = 0.01, I = mu / (PI * a * a); return area(() => I * a * ((G * a) / 2), 0, 2 * PI, 60); },
  });
}

function turnBetween(r: Random): Made | null {
  const mu = r.pick([0.2, 0.4, 0.5, 0.8, 1.2, 2]), B = r.pick([0.1, 0.2, 0.3, 0.5, 0.8]), P = mu * B, what = r.pick(TURNERS);
  if (r.chance(0.78)) {
    const from = r.pick([0, 0, 30, 45, 60, 90]), to = r.pick([30, 45, 60, 90, 120, 150, 180]), c1 = tidy(Math.cos(from * RAD)), c2 = tidy(Math.cos(to * RAD)), s1 = tidy(Math.sin(from * RAD)), s2 = tidy(Math.sin(to * RAD)), W = P * (c1 - c2);
    if (to < from + 30 || (from === 0 && to >= 90 && to % 90 === 0)) return null;
    const say = (c: number) => num(tidy(round(-P * c, 4)), 4), minus = (c: number) => (c > 1e-9 ? `(${say(c)})` : say(c));
    return either(r, {
      question: `${capital(what)} has a magnetic moment of ${mu} A·m² and sits in a field of ${B} T. How much work does it take to turn it from ${from === 0 ? "along the field" : `${from}°`} to ${to}° away from the field?`,
      right: { value: W, why: `U goes from ${say(c1)} to ${say(c2)} J, so it takes ${num(W)} J.` },
      wrong: [
        { value: P * Math.abs(s2 - s1), why: "You used the sine, but that gives you the torque at each angle, not the energy. The energy goes with the cosine.", mistake: "slope-for-height", work: [`${num(P)} × ${num(s2)} = ${num(P * s2, 4)}, and ${num(P)} × ${num(s1)} = ${num(P * s1, 4)}`, `The difference: ${num(P * Math.abs(s2 - s1))}`] },
        { value: Math.abs(P * c2), why: "That's only the size of the energy at the end. You also need the energy at the start.", mistake: "zero-is-lowest", work: [`${mu} × ${B} × ${num(Math.abs(c2))} = ${num(Math.abs(P * c2))}`] },
        { value: P * s2 * (to - from) * RAD, why: "You used the torque at the end for the whole turn, but it changes at every angle along the way.", mistake: "one-part-only", work: [`${num(P * s2)} × ${num((to - from) * RAD)} = ${num(P * s2 * (to - from) * RAD)}`] },
        { value: P * (c1 + c2), why: "A sign got lost. U is −μ B cos θ, and you have to subtract the start from the end.", mistake: "upside-down", work: [`${num(P)} × (${num(c1)} + ${c2 < 0 ? `(${num(c2)})` : num(c2)}) = ${num(P * (c1 + c2))}`] },
      ].filter((w) => w.value > -1e-9).map((w) => ({ ...w, value: Math.abs(w.value) < 1e-9 ? 0 : w.value })),
      typed: { unit: "J", hint: "Find U = −μ B cos θ at both angles. The work is the difference." },
      solution: [`μ B = ${mu} × ${B} = ${num(P)} J.`, `At the start U = −${num(P)} × cos ${from}° = ${say(c1)} J. At the end U = −${num(P)} × cos ${to}° = ${say(c2)} J.`, `The work is end minus start: ${say(c2)} − ${minus(c1)} = ${num(W)} J.`],
      sense: `It can't be more than 2 μ B = ${num(2 * P)} J, which is the whole climb from along the field to against it.`,
      proof: () => byTurning(mu, B, from, to),
    });
  }
  const m = r.pick([1, 2, 3, 5, 8, 10, 15, 20]), mu2 = r.pick([0.05, 0.1, 0.2, 0.3, 0.5, 1]), G = (m / 1000) * g / mu2;
  if (G < 0.02 || G > 20 || mu2 > 0.17 * m) return null;
  return either(r, {
    question: `A small magnet has a mass of ${many(m, "gram")} and a magnetic moment of ${mu2} A·m². It's lined up with the field below a large magnet. How fast does the field have to grow on the way up for the pull to just hold the small magnet up?`,
    right: { value: G, why: `The weight is ${num(m / 1000)} × 9.8 = ${num((m / 1000) * g)} N. The pull is μ × the growth of B, so B has to grow by ${num((m / 1000) * g)} / ${mu2} = ${num(G)} T per meter.` },
    wrong: [
      { value: (m / 1000) * g, why: "That's the weight in newtons. Divide it by the magnetic moment to see how fast the field has to grow.", mistake: "stopped-early", work: [`${num(m / 1000)} × 9.8 = ${num((m / 1000) * g)}`] },
      { value: G * 1000, why: "You used the mass in grams.", mistake: "raw-number", work: [`${m} × 9.8 / ${mu2} = ${num(G * 1000)}`] },
      { value: mu2 / ((m / 1000) * g), why: "You divided the wrong way around. A heavier magnet needs a field that grows faster.", mistake: "upside-down", work: [`${mu2} / ${num((m / 1000) * g)} = ${num(mu2 / ((m / 1000) * g))}`] },
      { value: G / g, why: "You left out the 9.8. Every kilogram weighs 9.8 newtons.", mistake: "one-part-only", work: [`${num(m / 1000)} / ${mu2} = ${num(G / g)}`] },
    ],
    typed: { unit: "T per meter", hint: "The pull is μ times how much B grows per meter. Set that equal to the weight." },
    solution: [`Weight: ${num(m / 1000)} kg × 9.8 = ${num((m / 1000) * g)} N.`, "Pull on a magnet that's lined up: μ × (how much B grows per meter).", `These have to be equal, so the growth is ${num((m / 1000) * g)} / ${mu2} = ${num(G)} T per meter.`],
    sense: "Close to a strong magnet the field can grow by several tesla per meter. But a uniform field, however strong, wouldn't lift it at all.",
    // Another way: move it up by a small step and compare the two energies.
    proof: () => solve((slope) => mu2 * (0.2 + slope * 0.001) - mu2 * 0.2 - (m / 1000) * g * 0.001, 0, 1000),
  });
}

function turnStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const t1 = r.pick([10, 12, 15, 20, 24]), k = r.pick([0.4, 0.5, 0.6, 0.75, 0.8, 1.25, 1.5, 2]), t2 = round(t1 * k, 3), B1 = r.pick([20, 25, 30, 40, 50]), B2 = B1 / k ** 2;
    if (B2 > 400) return null;
    return either(r, {
      question: `A compass needle makes small swings, and in a field of ${B1} microtesla ten of them take ${t1} seconds. Somewhere else the same needle takes ${num(t2)} seconds for ten swings. How strong is the field there?`,
      right: { value: B2, why: `For small swings the needle acts like a spring whose stiffness goes with B, so the time goes with one over the square root of B. That makes B (${t1} / ${num(t2)})² = ${num((t1 / t2) ** 2)} times as large.` },
      wrong: [
        { value: B1 / k, why: "You made the field go with one over the time. But as with any spring, the time goes with one over the square root of the stiffness.", mistake: "wrong-power", work: [`${B1} × ${t1} / ${num(t2)} = ${num(B1 / k)}`] },
        { value: B1 * k ** 2, why: "That's backward. A stronger field pulls the needle back harder, so it swings faster and needs less time.", mistake: "upside-down", work: [`${B1} × (${num(t2)} / ${t1})² = ${num(B1 * k ** 2)}`] },
        { value: B1, why: "It's the same needle, but its torque comes from the field. If the time has changed, so has the field.", mistake: "one-part-only", work: ["The same needle, so the same field"] },
      ],
      typed: { unit: "microtesla", hint: "For small angles the torque is μ B θ, like a spring. How does the time of a swing depend on the stiffness?" },
      solution: ["For small angles sin θ is nearly θ, so the torque back is μ B × θ. That's a spring for turning, with a stiffness of μ B.", "With a spring, the time of a swing goes with one over the square root of the stiffness. So B goes with one over the time squared.", `The time is ${num(t2)} / ${t1} = ${num(k)} times as long, so B is 1 / ${num(k)}² = ${num(1 / k ** 2)} times as strong.`, `${B1} × ${num(1 / k ** 2)} = ${num(B2)} microtesla.`],
      sense: "Around 1800, travelers mapped the Earth's field this way, with a needle on a thread and a clock.",
      // Another way: let a needle swing in small steps, and read the clock.
      proof: () => { const swing = (B: number) => 4 * moving({ x: 0.05 }, (b) => [-B * Math.sin(b.x), 0], (b) => b.x <= 0, 0.002).t, goal = (t2 / t1) * swing(1); return B1 * solve((x) => goal - swing(x), 0.05, 20); },
    });
  }
  if (kind === 1) {
    const B = r.pick([0.01, 0.05, 0.1, 0.35, 0.5, 1, 1.5, 3, 7]), W = 2 * 9.27e-24 * B, f = W / h, name = r.pick(["An electron", "A free electron in a crystal", "A single electron in a molecule"]);
    return either(r, {
      question: `${name} is a tiny magnet with μ = 9.27 × 10⁻²⁴ A·m². In a field of ${B} T it can point along the field or against it. Which radio frequency has just the right energy, h f, to flip it over? Use h = 6.63 × 10⁻³⁴ J·s and give the answer in billions of hertz.`,
      right: { value: f / 1e9, why: `Flipping it takes 2 μ B = ${num(W)} J. Divide that by h and you get ${num(f)} hertz, or ${num(f / 1e9)} billion.` },
      wrong: [
        { value: f / 2e9, why: "You used μ B, but that only takes it from −μ B to zero, at a right angle. When it points against the field the energy is +μ B, so the step is twice as large.", mistake: "zero-is-lowest", work: [`9.27 × 10⁻²⁴ × ${B} = ${num(W / 2)} J`, `${num(W / 2)} / (6.63 × 10⁻³⁴) = ${num(f / 2)}`] },
        { value: (f * 2 * PI) / 1e9, why: "You divided by ħ. But f counts full swings per second, so the energy is h f.", mistake: "turns-and-angles", work: [`${num(W)} / (1.055 × 10⁻³⁴) = ${num(f * 2 * PI)}`] },
        { value: f / 1e9 / B, why: "You left out the field. A stronger field makes the step larger.", mistake: "one-part-only", work: [`2 × 9.27 × 10⁻²⁴ / (6.63 × 10⁻³⁴) = ${num(f / B)}`] },
      ].filter((w) => Math.abs(w.value - f / 1e9) > 1e-9),
      typed: { unit: "billion hertz", hint: "The energy is −μ B along the field and +μ B against it. How large is the step?" },
      solution: ["Along the field its energy is −μ B, and against the field it's +μ B, so the step between them is 2 μ B.", `2 × 9.27 × 10⁻²⁴ × ${B} = ${num(W)} J.`, `Radio waves deliver their energy in portions of h f. So f = ${num(W)} / (6.63 × 10⁻³⁴) = ${num(f)} hertz, or ${num(f / 1e9)} billion.`],
      sense: "That's about 28 billion hertz per tesla. Chemists use radio waves like these to find single electrons in molecules.",
      proof: () => byTurning(9.27e-24, B, 0, 180) / h / 1e9,
    });
  }
  const mu = r.pick([0.02, 0.05, 0.1, 0.2, 0.5]), B = r.pick([0.1, 0.2, 0.3, 0.5]), deg = r.pick([60, 90, 120, 150, 180]), share = 1 - Math.cos(deg * RAD), W = mu * B * share, J = r.pick([2, 4, 5, 8, 10]) * 1e-6, w = Math.sqrt((2 * W) / J), turns = w / (2 * PI);
  if (turns > 60 || turns < 1) return null;
  return either(r, {
    question: `A small magnet with μ = ${mu} A·m² can turn freely on a shaft in a field of ${B} T. Its moment of inertia is ${num(J * 1e6)} × 10⁻⁶ kg·m². You hold it ${deg === 180 ? "almost exactly against the field" : `at ${deg}° from the field`} and let go. How fast is it turning, in radians per second, when it swings through the direction of the field?`,
    right: { value: w, why: `Its energy drops from ${num(tidy(-mu * B * Math.cos(deg * RAD)))} J to −${num(mu * B)} J, so ${num(W)} J goes into the motion. That means ½ × ${num(J * 1e6)} × 10⁻⁶ × ω² = ${num(W)}, and ω = ${num(w)}.` },
    wrong: [
      { value: w / Math.SQRT2, why: "You left out the ½ in the energy of turning, which is ½ J ω².", mistake: "upside-down", work: [`√(${num(W)} / (${num(J * 1e6)} × 10⁻⁶)) = ${num(w / Math.SQRT2)}`] },
      { value: Math.sqrt((2 * mu * B) / J), why: `You let the energy drop by μ B, but it dropped by μ B × (1 − cos ${deg}°) = ${num(W)} J.`, mistake: "zero-is-lowest", work: [`√(2 × ${num(mu * B)} / (${num(J * 1e6)} × 10⁻⁶)) = ${num(Math.sqrt((2 * mu * B) / J))}`] },
      { value: w * w, why: "That's ω squared. You still have to take the square root.", mistake: "stopped-early", work: [`2 × ${num(W)} / (${num(J * 1e6)} × 10⁻⁶) = ${num(w * w)}`] },
      { value: turns, why: "That's in full turns per second. The question asks for radians, and there are 6.28 of them in a full turn.", mistake: "turns-and-angles", work: [`${num(w)} / 6.28 = ${num(turns)}`] },
    ],
    typed: { unit: "radians per second", hint: "How much energy does it lose on the way to the lowest point? All of that becomes energy of turning, ½ J ω²." },
    solution: [`At the start U = −μ B cos ${deg}° = ${num(tidy(-mu * B * Math.cos(deg * RAD)))} J. Along the field U = −μ B = −${num(mu * B)} J.`, `So ${num(W)} J goes into the motion.`, `The energy of turning is ½ J ω², where J is the moment of inertia: ω² = 2 × ${num(W)} / (${num(J * 1e6)} × 10⁻⁶) = ${num(w * w)}.`, `ω = ${num(w)} radians per second.`],
    sense: `That's ${num(turns, 2)} full turns per second. It overshoots the direction of the field and keeps swinging until friction has used up the energy.`,
    proof: () => { const end = moving({ x: deg === 180 ? 179.8 * RAD : deg * RAD }, (b) => [(-mu * B * Math.sin(b.x)) / J, 0], (b) => b.x <= 0, 0.002 / w); return -end.vx; },
  });
}

/* ---------- 3. Who pays for the work ---------- */

/** The books of a loop that is drawn in while both currents are held steady: motion +1, each battery −1, field +1, all times μ × (change of B). */
function theBooks(r: Random, level: Level): Made {
  const trip = level === 3 ? r.pick(["out", "on"] as const) : "in", out = trip === "out", on = trip === "on";
  const mu = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3]), [B0, B] = on ? r.pick([[0.1, 0.3], [0.2, 0.5], [0.2, 0.6], [0.3, 0.8], [0.4, 1], [0.5, 1.2]] as const) : ([0, r.pick([0.1, 0.2, 0.4, 0.5, 0.8, 1.2])] as const);
  const step = round(B - B0, 3), P = round(mu * step, 5), sum = on ? `${mu} × (${B} − ${B0})` : `${mu} × ${B}`, ask = r.pick(["both", "field", "motion"] as const);
  const story = {
    in: `It lines up with the field of a big magnet and gets pulled in from far away to a place where the field is ${B} T.`,
    out: `It's lined up in the field of a big magnet, ${B} T. You slowly pull it out to a place far away, where there's no field.`,
    on: `It's lined up in the field of a big magnet, at a place where the field is ${B0} T. Now it gets pulled closer, to a place where the field is ${B} T.`,
  }[trip];
  const start = `A small loop with a steady current has a magnetic moment of ${mu} A·m². ${story} Batteries keep the currents in the loop and the magnet steady the whole time.`;
  const size = ask === "both" ? 2 * P : P;
  const question = { both: out ? "How much energy do the two batteries get back altogether?" : "How much extra energy do the two batteries supply altogether?", field: out ? "By how much does the energy in the magnetic field go down?" : "By how much does the energy in the magnetic field go up?", motion: out ? "How much work do you have to do?" : "How much energy does the motion gain?" }[ask];
  return {
    question: `${start} ${question}`,
    right: { text: `${num(size)} J`, value: size, why: { both: `The motion ${out ? "costs" : "gains"} ${num(P)} J, and the field ${out ? "loses" : "gains"} the same amount. Together that's ${num(2 * P)} J, and the batteries ${out ? "get it back" : "pay for it"}.`, field: `The true energy, with everything counted, is +μ B when the loop is lined up. So it goes ${out ? "down" : "up"} by ${sum} = ${num(P)} J.`, motion: `For the motion, use the mechanical energy −μ B. It goes ${out ? "up" : "down"} by ${sum} = ${num(P)} J, and ${out ? "you have to supply that" : "the motion gets that"}.` }[ask] },
    wrong: [
      ...(on ? [{ text: `${num((size * B) / step)} J`, value: (size * B) / step, why: `You counted as if the loop had come from far away. But it started at ${B0} T, so only the increase in the field counts.`, mistake: "one-part-only", work: [`${ask === "both" ? "2 × " : ""}${mu} × ${B} = ${num((size * B) / step)} J`] }] : []),
      ask === "both" ? { text: `${num(P)} J`, value: P, why: `That's only half of it. ${out ? "Your work brings in" : "The motion takes"} ${num(P)} J, and the field ${out ? "gives back" : "takes"} just as much.`, mistake: "uncounted-payer", work: [`${sum} = ${num(P)} J`] } : { text: `${num(2 * P)} J`, value: 2 * P, why: out ? "That's what the two batteries get back altogether. Half of it comes from your work and half from the field." : "That's what the two batteries supply altogether. Half of it goes into the motion and half into the field.", mistake: "uncounted-payer", work: [`2 × ${sum} = ${num(2 * P)} J`] },
      { text: "Nothing at all", value: 0, why: ask === "both" ? "The flux through both circuits changes, and that pushes on their currents. So keeping the currents steady either costs energy or gives some back." : ask === "field" ? "The distance between the loop and the magnet has changed, so the field around them has changed too." : "A lined-up loop is pulled toward the stronger field the whole way, so moving it either gives you work or costs you some.", mistake: ask === "motion" ? "field-does-work" : "uncounted-payer" },
      { text: `${num(P / 2)} J`, value: P / 2, why: "There's no ½ here. The big magnet makes this field, and it's there at full size from the beginning.", mistake: "forgot-half", work: [`½ × ${sum} = ${num(P / 2)} J`] },
    ],
    solution: [`Everything here comes in portions of ${on ? "μ × (growth of B)" : "μ B"} = ${sum} = ${num(P)} J.`, `The motion ${out ? "costs you" : "gains"} one portion, because −μ B is the energy that tells you about forces.`, `Each of the two batteries ${out ? "gets one portion back" : "has to supply one extra portion"}, because the flux through its circuit changes.`, `The field ${out ? "loses" : "gains"} one portion. So it all adds up: ${out ? "one portion from you and one from the field make two for the batteries" : "two portions from the batteries, one for the motion and one for the field"}.`, `So the answer is ${num(size)} J.`],
    sense: "Try writing it as a table with four lines, one each for the motion, the field and the two batteries. The gains and losses have to add up to zero, whichever way the loop moves.",
    // Another way: two circuits that share a flux M I. Each battery pays current × the flux it gets from the other, step by step, and the motion gets what the field leaves over.
    proof: () => { const I1 = 2, I2 = 7, M = ((mu / I1) * step) / I2; let paid = 0; for (let i = 0; i < 500; i++) paid += (I1 * (M * I2) + I2 * (M * I1)) / 500; const field = M * I1 * I2; return { both: paid, field, motion: paid - field }[ask]; },
  };
}

const payers: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [thing, v] = r.pick([["A proton", "2 million"], ["An electron", "8 million"], ["A charged dust grain", "20"], ["A helium nucleus", "5 million"]] as const);
      const path = r.pick(["bends its path into a quarter of a circle", "turns it around, so that it comes back out", "bends its path a little to the side"]);
      return {
        question: `${thing} flies at ${v} m/s into the steady field of a magnet. The field ${path}, and there's no electric field. How fast is it going when it leaves?`,
        right: ["As fast as before, because the push is from the side", "The push is always at right angles to the motion. It turns the velocity without changing its size."],
        wrong: [["Faster, because the magnet was pushing it the whole time", "It was pushing, but only from the side. To speed something up, you need a push along its motion.", "field-does-work"], ["Slower, because it costs energy to make the turn", "Turning costs nothing. The Moon has been going around for billions of years, held by a pull from the side.", "field-does-work"]],
        solution: ["The magnetic push is q v × B, which is at right angles to v.", "Only a push along the motion does work. There isn't one here, so no work is done.", "The energy of motion stays the same, and so does the speed. Only the direction has changed."],
        sense: "That's why particle accelerators need both kinds of field, magnetic ones to steer and electric ones to speed up.",
        because: "Draw the velocity at two moments very close together. The difference between the two arrows points straight to the side, so the arrow turns but keeps its length.",
      };
    },
    (r) => {
      const [what, who] = r.pick([["An electromagnet in a scrapyard lifts a car", "The power supply that keeps the current going"], ["The coil in a door lock pulls in an iron bolt", "The power supply that keeps the current going"], ["A battery-powered motor winds up a string with a weight on it", "The battery that keeps the current going"], ["The coil of a loudspeaker pushes the cone and makes sound", "The amplifier that sends the current"]] as const);
      return {
        question: `${what}. Where does the energy come from in the end?`,
        right: [who, "The moving wires or iron cause a voltage against the current, and it takes energy to keep the current steady against that."],
        wrong: [["The magnetic field, which does work on the charges", "It only pushes them sideways. It passes energy along, but it gives none of its own to a charge.", "field-does-work"], ["Nowhere, because a magnet can lift things for free", "Then you could let the load fall, run a generator with it, lift it for free and do it all over again.", "uncounted-payer"]],
        solution: ["Something gains energy, so something else has to lose it. The magnetic push does no work on a charge, so the field alone can't be the source.", "While the thing moves, a voltage appears in the wire that works against the current.", `Something has to push the current through against that voltage, and whatever does that pays. ${who} is what pays here.`],
        sense: "You can see it on a meter. A motor that's lifting a load uses more power than one that's running freely.",
        because: "If you switch off the supply, the motion stops getting energy right away. Nothing else in the picture had any to give.",
      };
    },
    (r) => {
      const thing = r.pick(["a nail", "a paper clip", "a small iron ball", "a steel pin"]);
      return {
        question: `A permanent magnet, with no battery, snatches up ${thing}. Then you pull it off again. What paid for the jump?`,
        right: ["The magnet and the iron, which end up with less energy", "It's like a stone that falls. The energy was there before, and it takes just as much to pull the two apart again."],
        wrong: [["Nothing, because a permanent magnet works for free", "Then you could let it jump and take it off again for free, forever. But taking it off is work.", "uncounted-payer"], ["The magnet, which gets a little weaker each time", "A good magnet can hold iron for many years without getting weaker from it.", "field-does-work"]],
        solution: ["The iron starts moving and gains energy, so something else has to lose some.", "The magnet and the iron have more energy when they're apart than when they're together. The difference goes into the jump.", "To take the iron off, you have to bring them back to the state with more energy. You do that work, and it's the same amount."],
        sense: "Fridge magnets never run out, because holding something still takes no energy.",
        because: "Let it jump on, then pull it off. Everything is back where it started, so you must have put in exactly what came out before.",
      };
    },
  ],
  2: [
    (r) => {
      const [side, job] = r.pick([["The wires of a motor move", "turn the shaft"], ["A straight wire on two rails moves", "pushes a small cart"], ["The coil of a loudspeaker moves", "drives the cone"]] as const);
      return {
        question: `${side} sideways through a field and ${job}. What does this motion do to the current?`,
        right: ["It pushes against the current, so the battery pays", "The charges are now moving sideways too, and because of that the field pushes them backward along the wire."],
        wrong: [["Nothing, because the field pushes only on the wire", "What the field pushes on is the charges in the wire, and it does that for every part of their motion.", "one-part-only"], ["It helps the current, so the battery can rest", "Then the motor would do work and spare the battery at the same time, and you'd get energy from nowhere.", "uncounted-payer"]],
        solution: ["The charges move in two ways, along the wire and sideways with it.", "Their motion along the wire gives the sideways push, which is the one we want.", "Their sideways motion gives a push too, along the wire and against the current.", "The battery has to work against that push to keep the current going. What it pays is exactly what the motion gains."],
        sense: "If you hold the shaft of a running motor still, the current goes up right away. Nothing is working against it anymore, and the wire gets hot.",
        because: "These are really two parts of a single push on each charge, and that push is at right angles to the way the charge actually moves. So its work is zero, and what one part gives, the other takes.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [a, b] = r.pick([["a motor", "turns"], ["a compass needle", "swings into line"], ["a coil", "is pulled into a field"]] as const);
      return {
        question: `${who} finds two formulas for the energy of a loop, −μ B cos θ and +μ B cos θ, and wants to know the forces on ${a} as it ${b}. For which one do the forces point downhill?`,
        right: ["−μ B cos θ, since it counts the work on the loop", "It counts exactly the work it takes to move and turn the loop, so the loop goes downhill in it."],
        wrong: [["+μ B cos θ, because it's the true energy", "It is, with the field counted too. But downhill in it is the wrong way, because the batteries pay twice what the motion gets.", "uncounted-payer"], ["Neither, because a magnetic field does no work", "It does none on the charges. But it still takes work to turn the loop, and the first formula counts that.", "field-does-work"]],
        solution: ["Ask what each formula counts. The first counts the work of turning and moving the loop, while something else holds the currents steady.", "The second also counts what goes into the field, but it doesn't show what the batteries paid.", "To find out where the loop goes, you need the work it takes to move it, and that's the first formula."],
        sense: "The loop comes to rest with μ along the field, and that's where −μ B cos θ is lowest. The other formula is highest there.",
        because: "Try it with a compass needle. It takes work to turn it away from the field, so the energy you feel has to go up that way. Only the formula with the minus sign does that.",
      };
    },
    (r) => {
      const [task, tool, other] = r.pick([["to make protons faster", "an electric field", "A magnetic field only pushes from the side, so it can keep the protons on a circle but can't speed them up."], ["to keep fast protons on a ring", "a magnetic field", "A magnetic field pushes from the side, and that's what bends a path into a ring."]] as const), speed = task.startsWith("to make");
      return {
        question: `In a particle accelerator you want ${task}. What do you need for that?`,
        right: [capital(tool), other],
        wrong: speed ? [["A steady magnetic field", "It pushes at right angles to the motion, so the speed stays the same.", "field-does-work"], ["Either one, as long as it's strong", "Being strong doesn't help if the push never points along the motion.", "field-does-work"]] : [["Nothing, because once they circle, they keep circling", "They'd keep their speed without a push, but not their direction. They'd fly off in a straight line. To stay on a curve, they need a push toward the inside the whole time.", "one-part-only"], ["A field that does work on them the whole time", "Then they'd keep getting faster. When they go around the ring at a steady speed, no work is done on them.", "field-does-work"]],
        solution: ["The push on a charge is q (E + v × B).", "The electric part points along E, so a charge moving along E gets faster.", "The magnetic part is always at right angles to the motion, so it turns the path but never changes the speed.", `So what you need here is ${tool}.`],
        sense: "The big rings near Geneva have both. Magnets run almost all the way around, and one short section has an electric field that gives the protons a kick on every lap.",
        because: speed ? "Only a push along the motion adds to the energy of motion, and E is the only one of the two that can give one." : "On a circle, the change in velocity points toward the center, at right angles to the motion, and that's exactly how a magnetic push points.",
      };
    },
  ],
  3: [
    (r) => {
      const thing = r.pick(["superconducting rings", "closed loops of superconducting wire"]), short = thing.endsWith("rings") ? "rings" : "loops";
      return {
        question: `Two ${thing} carry currents and attract each other. The ${short} have no resistance and there's no battery anywhere, so nothing holds the currents steady and nothing wears them down. As the ${short} come closer, they gain motion. What happens to the currents and to the energy in the field?`,
        right: ["The currents drop, and the field's energy goes down", "Now there's nobody else to pay, so the field has to lose exactly as much energy as the motion gains."],
        wrong: [["The currents stay the same, and the field's energy goes up, as with batteries", "Then the motion and the field would both gain, and nobody would have paid.", "uncounted-payer"], ["The currents grow, because the loops help each other", "Then the field would gain energy too. The change in flux works against the currents, not with them.", "uncounted-payer"]],
        solution: ["List what can hold energy here. There's the motion and there's the field, but no battery and no heat.", "The motion gains, so the field has to lose just as much.", "How does that happen? As the loops come closer, more flux from each one goes through the other. That works against the currents, so they drop."],
        sense: "With batteries, the pull at this moment would be the same. The only difference is who pays.",
        because: "In a wire without resistance, the flux through the loop can't change. When the neighbor sends in more flux, the loop's own current has to drop to make up for it.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says, “The electron in this atom is a small magnet that lines up with the field. So some battery must be keeping its moment going, and in quantum mechanics its energy must be +μ B.” What's right?`,
        right: ["The energy is −μ B, because the moment needs no supply", "An electron's moment never runs down, so nothing has to pay to keep it going. Only the mechanical part of the energy is left."],
        wrong: [["The energy is +μ B, because every current needs a supply", "A current in copper wire does, but the spin of an electron never runs down.", "uncounted-payer"], ["The energy is zero, because a magnetic field does no work", "It takes energy to flip the electron over, and radio waves of just the right frequency can do it.", "field-does-work"]],
        solution: ["The plus sign came from counting what the batteries pay. So ask whether there are any batteries here.", "An electron's moment is a fixed property, like its charge. Nothing has to keep it going.", "So the energy is just what it costs to turn the electron. It's lowest along the field, −μ B, and highest against it, +μ B."],
        sense: "In an MRI scanner, the tiny magnets in your body point along the field a little more often than against it, which fits the minus sign.",
        because: "You can measure it. The colder it gets, the more electrons settle along the field. Things settle where the energy is lowest, so that must be the low side.",
      };
    },
    (r) => {
      const load = r.pick(["a crate", "a car door", "an old engine"]);
      return {
        question: `A crane magnet holds ${load} perfectly still, high in the air, for an hour. Its coil uses 3,000 watts the whole time. How much of that goes into the load?`,
        right: ["None of it, because it all turns into heat", "Work is force times distance, and the load doesn't move. The power only goes into pushing a current through copper that has resistance."],
        wrong: [["All of it, because holding is hard work", "Your arm gets tired from holding things, but a table can hold them for years without any power.", "field-does-work"], ["Half of it, and the rest is heat", "The half belongs to a field that's being built up. Here nothing is being built up or moved.", "forgot-half"]],
        solution: ["The load would only gain energy if it were being lifted, and it isn't moving.", "The field is steady too, so no energy is going into it.", "What's left is a current in a wire with resistance. That makes heat, all 3,000 watts of it."],
        sense: "A superconducting coil could hold the load with no power at all, and so could a permanent magnet.",
        because: "Compare the load at the start and at the end of the hour. It's at the same height and at rest both times, so it hasn't gained anything.",
      };
    },
  ],
};

/* ---------- 4. Current times flux ---------- */

const FLUX = "tesla-square meters";
function ownOnce(r: Random): Made | null {
  const I = r.pick([0.5, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 20]), F = r.pick([0.02, 0.05, 0.1, 0.2, 0.3, 0.4, 0.6, 0.8, 1.2, 1.5, 2]), U = (I * F) / 2, what = r.pick(["A coil", "The coil of a large relay", "The coil of a lifting magnet", "A coil in a power supply"]);
  if (r.chance(0.6)) return either(r, {
    question: `${what} carries ${amps(I)}. Its own field gives a flux of ${F} ${FLUX}, counted once for each turn. How much energy does it store?`,
    right: { value: U, why: `This is a circuit in its own field, so U = ½ × ${I} × ${F} = ${num(U)} J.` },
    wrong: [
      { value: I * F, why: "You left out the ½. While the current was building up, the flux was only half as large on average.", mistake: "forgot-half", work: [`${I} × ${F} = ${num(I * F)} J`] },
      { value: (I * I * F) / 2, why: "The current is only in the formula once. The other factor of current is hidden in the flux, which you already have.", mistake: "wrong-power", work: [`½ × ${I}² × ${F} = ${num((I * I * F) / 2)}`] },
      { value: F / (2 * I), why: "You divided by the current. But with the same flux, more current means more energy.", mistake: "upside-down", work: [`½ × ${F} / ${I} = ${num(F / (2 * I))}`] },
    ],
    typed: { unit: "J", hint: "For a circuit in its own field, U = ½ × current × flux." },
    solution: ["The energy of all currents is ½ × the sum of j·A. For one circuit that comes to ½ × current × its own flux.", `½ × ${I} × ${F} = ${num(U)} J.`],
    sense: `${U < 1 ? "That's less than it takes to lift an apple by a meter" : `That's enough to lift an apple by ${many(U, "meter")}, since an apple weighs about 1 newton`}. When you break the circuit, this energy comes out as a spark.`,
    // Another way: build the current up in small steps. Each bit of flux costs the current that flows at that moment.
    proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += ((I * (i + 0.5)) / 1000) * (F / 1000); return sum; },
  });
  const find = r.chance(0.5), E = r.pick([0.2, 0.5, 1, 2, 3, 5, 8, 10]), v = (2 * E) / (find ? I : F);
  if (v > 60 || v < 0.01) return null;
  return either(r, {
    question: find ? `${what} carries ${amps(I)} and stores ${num(E)} J in its own field. How large is its flux, counted once for each turn?` : `${what} has a flux of ${F} ${FLUX} from its own field, counted once for each turn, and stores ${num(E)} J. How large is the current?`,
    right: { value: v, why: `${num(E)} = ½ × current × flux, so ${find ? "the flux" : "the current"} is 2 × ${num(E)} / ${find ? I : F} = ${num(v)}.` },
    wrong: [
      { value: v / 2, why: "The ½ got lost. The energy is ½ × current × flux, so you need twice the energy on top.", mistake: "forgot-half", work: [`${num(E)} / ${find ? I : F} = ${num(v / 2)}`] },
      { value: v / 4, why: "The ½ ended up on the wrong side. When you solve ½ × current × flux for the unknown, you get a 2 on top.", mistake: "upside-down", work: [`½ × ${num(E)} / ${find ? I : F} = ${num(v / 4)}`] },
      { value: 2 * E * (find ? I : F), why: "You multiplied. But for the same energy, if one of the two is larger, the other has to be smaller.", mistake: "upside-down", work: [`2 × ${num(E)} × ${find ? I : F} = ${num(2 * E * (find ? I : F))}`] },
    ],
    typed: { unit: find ? "T·m²" : "amperes", hint: "Write down U = ½ × current × flux and fill in what you know." },
    solution: [`U = ½ × current × flux. So ${num(E)} = ½ × ${find ? `${I} × flux` : `current × ${F}`}.`, `So current times flux is twice the energy: 2 × ${num(E)} = ${num(2 * E)}.`, `${num(2 * E)} / ${find ? I : F} = ${num(v)} ${find ? "T·m²" : v === 1 ? "ampere" : "amperes"}.`],
    sense: "Put your answer back into the formula and you should get the energy you started with.",
    proof: () => solve((x) => { let sum = 0; for (let i = 0; i < 200; i++) sum += ((i + 0.5) / 200) * (1 / 200) * x * (find ? I : F); return sum - E; }, 0, 1000),
  });
}

function fluxLevelTwo(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const N = r.pick([1, 10, 20, 50]), w = r.pick([4, 5, 8, 10, 20]), l = r.pick([5, 10, 15, 20, 30]), I = r.pick([0.5, 1.5, 2, 4, 5, 10]), B = r.pick([0.1, 0.2, 0.3, 0.5, 0.8]), deg = r.pick([0, 0, 30, 40, 60]), c = Math.cos(deg * RAD), S = (w * l) / 1e4, U = N * I * B * S * c;
    if (w > l || U < 5e-3) return null;
    return either(r, {
      question: `${N === 1 ? "A loop" : `A flat coil of ${N} turns`}, ${w} cm by ${l} cm, carries ${amps(I)}. It sits in the field of a big magnet, ${B} T, ${deg === 0 ? "which goes straight through it" : `and its axis is tilted ${deg}° away from the field`}. How large is the true energy of this pair of currents, apart from what each of them has on its own?`,
      right: { value: U, why: `Current times the flux from the magnet's field: ${N === 1 ? "" : `${N} × `}${I} × ${B} × ${num(S)}${deg ? ` × ${num(c)}` : ""} = ${num(U)} J.` },
      wrong: [
        { value: U / 2, why: "The ½ belongs to a circuit in its own field. This field comes from the big magnet, and the pair is only counted once.", mistake: "forgot-half", work: [`½ × ${num(U)} = ${num(U / 2)} J`] },
        ...(deg ? [{ value: U / c, why: `You used the whole field. But only the part that goes straight through the loop makes flux, and at ${deg}° that's ${num(c)} of it.`, mistake: "one-part-only", work: [`${N === 1 ? "" : `${N} × `}${I} × ${B} × ${num(S)} = ${num(U / c)}`] }] : []),
        ...(N > 1 ? [{ value: U / N, why: `The flux goes through each of the ${N} turns, so you have to count it ${N} times.`, mistake: "one-part-only", work: [`${I} × ${num(U / N / I)} = ${num(U / N)}`] }] : []),
        { value: U * 100, why: "The area went wrong. To turn square centimeters into square meters, divide by 10,000.", mistake: "raw-number", work: [`${w} × ${l} / 100 = ${num((w * l) / 100)} m²`] },
      ],
      typed: { unit: "J", hint: "Energy = current × flux of the other field through the loop. Whose field is it, and does the ½ belong here?" },
      solution: [`Area: ${w / 100} × ${l / 100} = ${num(S)} m².`, `Flux through ${N === 1 ? "the loop" : "each turn"}: ${B}${deg ? ` × ${num(c)}` : ""} × ${num(S)} = ${num(B * c * S)} T·m².`, `The field belongs to another magnet, so there's no ½: energy = ${N === 1 ? "" : `${N} × `}${I} × ${num(B * c * S)} = ${num(U)} J.`],
      sense: "It's +μ B cos θ again, with μ = turns × current × area. If you want the forces on the loop, use the same number with a minus sign.",
      // Another way: go around the wire and add up A, with A = B r/2 around the middle of the field. From above, a tilted loop looks narrower.
      proof: () => { const a = ((w / 100) * c) / 2, b = l / 200; return N * I * onceAround((x, y) => [(-B * y) / 2, (B * x) / 2], [[a, -b], [a, b], [-a, b], [-a, -b]]); },
    });
  }
  if (kind === 1) {
    const k = r.pick([0.5, 1.5, 2, 3, 4, 5]), U1 = r.pick([0.2, 0.4, 0.5, 0.8, 1.2, 2, 3, 4, 6]), U2 = U1 * k * k;
    return either(r, {
      question: `A coil without iron stores ${num(U1)} J. Now you ${k < 1 ? "turn the current down to half" : `make the current ${twiceOr(k)} as large`}. How much energy does it store?`,
      right: { value: U2, why: `Its flux comes from its own current, so in ½ × current × flux both factors become ${num(k)} times as large, and ${num(k)} × ${num(k)} = ${num(k * k)}.` },
      wrong: [
        { value: U1 * k, why: "You changed the current but left the flux alone. This current is what makes the flux, so the flux changes too.", mistake: "wrong-power", work: [`${num(U1)} × ${num(k)} = ${num(U1 * k)}`] },
        { value: (U1 * k * k) / 2, why: "The energy you were given already includes the ½, so don't use it again.", mistake: "forgot-half", work: [`½ × ${num(U1)} × ${num(k * k)} = ${num((U1 * k * k) / 2)}`] },
        { value: U1 * k ** 3, why: "That's one factor too many. Only two things change, the current and the flux.", mistake: "wrong-power", work: [`${num(U1)} × ${num(k)}³ = ${num(U1 * k ** 3)}`] },
      ],
      typed: { unit: "J", hint: "What happens to the flux when the current changes?" },
      solution: ["The energy is ½ × current × its own flux.", `The current is ${num(k)} times as large. This current also makes the flux, so the flux is ${num(k)} times as large too.`, `Together that's ${num(k)} × ${num(k)} = ${num(k * k)}, and ${num(U1)} × ${num(k * k)} = ${num(U2)} J.`],
      sense: "With iron inside, this wouldn't quite hold, because iron can't be magnetized any further above about 2 tesla.",
      proof: () => { const build = (top: number) => { let s = 0; for (let i = 0; i < 1000; i++) s += ((top * (i + 0.5)) / 1000) * (top / 1000); return s; }; return (U1 * build(k)) / build(1); },
    });
  }
  const n = r.pick([1000, 2000, 2500, 4000, 5000]), L = r.pick([20, 30, 40, 50]), S = r.pick([5, 10, 12, 20, 25, 30]), I = r.pick([2, 3, 4, 5, 6, 8, 10]), N = (n * L) / 100, B = K * n * I, F = N * B * S * 1e-4, U = (I * F) / 2;
  if (U < 0.004) return null;
  return either(r, {
    question: `A long coil without iron has ${num(N)} turns of ${S} square centimeters each. When it carries ${amps(I)}, its own field inside is ${num(B * 1e3)} millitesla. How much energy does it store?`,
    right: { value: U, why: `The flux, counted once for each turn, is ${num(N)} × ${num(B)} × ${num(S / 1e4)} = ${num(F)} T·m². Then ½ × ${I} × ${num(F)} = ${num(U)} J.` },
    wrong: [
      { value: 2 * U, why: "You left out the ½. The coil sits in its own field, and that field had to be built up from nothing.", mistake: "forgot-half", work: [`${I} × ${num(F)} = ${num(2 * U)} J`] },
      { value: U / N, why: `The flux goes through all ${num(N)} turns, and it counts once for each one.`, mistake: "one-part-only", work: [`½ × ${I} × ${num(F / N)} = ${num(U / N)} J`] },
      { value: F, why: "That's the flux. Multiply it by half the current to get the energy.", mistake: "stopped-early", work: [`${num(N)} × ${num(B)} × ${num(S / 1e4)} = ${num(F)}`] },
      { value: U * 100, why: "The area went wrong. There are 10,000 square centimeters in a square meter.", mistake: "raw-number", work: [`${S} / 100 = ${num(S / 100)} m²`] },
    ],
    typed: { unit: "J", hint: "Find the flux first. It's field × area, once for each turn. Then U = ½ × current × flux." },
    solution: [`Flux through one turn: ${num(B)} × ${num(S / 1e4)} = ${num(F / N)} T·m².`, `Counted once for each of the ${num(N)} turns: ${num(F)} T·m².`, `This is the coil's own field, so U = ½ × ${I} × ${num(F)} = ${num(U)} J.`],
    sense: "Coils without iron don't hold much energy. A battery of the same size holds many thousands of times as much, but a coil can give its energy back in an instant.",
    // Another way: the energy that sits in each cubic meter of the field, times the volume of the coil.
    proof: () => ((E0 * LIGHT ** 2) / 2) * B * B * (S / 1e4) * (L / 100),
  });
}

function fluxStretch(r: Random): Made | null {
  const kind = r.int(0, 1);
  if (kind === 0) {
    const N = r.pick([1, 10, 20, 50, 100, 200]), w = r.pick([4, 5, 8, 10, 12, 20]), I = r.pick([0.5, 1, 2, 3, 5]), B = r.pick([0.2, 0.3, 0.5, 0.8, 1.2]), x = r.pick([3, 5, 6, 10]), F = N * I * B * (w / 100);
    if (F < 0.05 || F > 100) return null;
    return either(r, {
      question: `A flat rectangular coil of ${N === 1 ? "one turn" : `${N} turns`} hangs with its lower edge, ${w} cm long, between the poles of a magnet. The field there is ${B} T and goes straight through the coil, and there's no field above the poles. The coil reaches ${x} cm into the field and carries ${amps(I)}. How hard does the field pull on it?`,
      right: { value: F, why: `Going one meter deeper would add a flux of ${B} × ${w / 100} = ${num((B * w) / 100)} for each turn. Force = current × flux gained per meter: ${N === 1 ? "" : `${N} × `}${I} × ${num((B * w) / 100)} = ${num(F)} N.` },
      wrong: [
        { value: (F * x) / 100, why: "That's the energy, current times flux. The force is how fast it grows as the coil goes deeper.", mistake: "slope-for-height", work: [`${N === 1 ? "" : `${N} × `}${I} × ${B} × ${w / 100} × ${x / 100} = ${num((F * x) / 100)} J`] },
        { value: F / 2, why: "The ½ belongs to a coil in its own field, and this field is the magnet's.", mistake: "forgot-half", work: [`½ × ${num(F)} = ${num(F / 2)}`] },
        ...(N > 1 ? [{ value: F / N, why: `That's the push on one wire, but ${N} of them run along the lower edge.`, mistake: "one-part-only", work: [`${I} × ${B} × ${w / 100} = ${num(F / N)}`] }] : []),
        { value: F * 100, why: `The edge is ${w} cm long, and in meters that's ${w / 100}.`, mistake: "raw-number", work: [`${N === 1 ? "" : `${N} × `}${I} × ${B} × ${w} = ${num(F * 100)}`] },
      ],
      typed: { unit: "N", hint: "Imagine moving the coil down a little while its current is held steady. How much does current times flux grow?" },
      solution: [`The energy with everything counted is current × flux. When the coil is a depth x into the field, the flux through each turn is ${B} × ${w / 100} × x.`, "With the current held steady, the force is how fast this energy grows as the coil moves down.", `For each meter it grows by ${N === 1 ? "" : `${N} × `}${I} × ${B} × ${w / 100} = ${num(F)} J, and that's a force of ${num(F)} N.`, `It doesn't matter that the coil is already ${x} cm into the field.`],
      sense: `The old rule agrees. A wire across the field is pushed with I B times its length, and here that's ${N === 1 ? "one wire" : `${N} wires`} of ${w} cm. Scales built like this have measured magnetic fields very precisely.`,
      // Another way: the pushes on the wires. Only the lower edge counts, for the two sides cancel.
      proof: () => { let sum = 0; for (let wire = 0; wire < N; wire++) for (let i = 0; i < 20; i++) sum += I * B * (w / 100 / 20); return sum; },
    });
  }
  const I1 = r.pick([2, 3, 4, 5]), I2 = r.pick([2, 3, 4, 5, 6]), L1 = r.pick([0.02, 0.03, 0.04, 0.05]), L2 = r.pick([0.02, 0.04, 0.05, 0.06]), M = r.pick([0.005, 0.01, 0.015, 0.02]), same = r.chance(0.5), s = same ? 1 : -1, F1 = L1 * I1, F2 = L2 * I2, F12 = M * I2, own1 = (I1 * F1) / 2, own2 = (I2 * F2) / 2, pair = I1 * F12, U = own1 + own2 + s * pair;
  if (M * M >= L1 * L2 * 0.6 || Math.abs(U) < 0.02) return null;
  return either(r, {
    question: `Coil 1 carries ${amps(I1)}, and its own flux is ${num(F1)} T·m². Coil 2 carries ${amps(I2)}, and its own flux is ${num(F2)} T·m². Coil 2 also sends a flux of ${num(F12)} T·m² through coil 1, ${same ? "in the same direction as coil 1's own" : "in the opposite direction to coil 1's own"}. Each flux is counted once for each turn. How much energy is in the field of the two coils together?`,
    right: { value: U, why: `Each coil in its own field: ½ × ${I1} × ${num(F1)} = ${num(own1)} J and ½ × ${I2} × ${num(F2)} = ${num(own2)} J. The pair, counted once: ${I1} × ${num(F12)} = ${num(pair)} J, with a ${same ? "plus" : "minus"}. Altogether ${num(U)} J.` },
    wrong: [
      { value: own1 + own2 + (s * pair) / 2, why: "The pair doesn't get a ½. In ½ × the sum of j·A it shows up twice, once from each coil, so the two halves make a whole.", mistake: "forgot-half", work: [`${num(own1)} + ${num(own2)} ${same ? "+" : "−"} ½ × ${num(pair)} = ${num(own1 + own2 + (s * pair) / 2)}`] },
      { value: own1 + own2, why: "You left out that each coil also sits in the other one's field.", mistake: "one-part-only", work: [`${num(own1)} + ${num(own2)} = ${num(own1 + own2)}`] },
      { value: 2 * own1 + 2 * own2 + s * pair, why: "Each coil's own energy needs a ½, because its field had to be built up from nothing.", mistake: "forgot-half", work: [`${num(2 * own1)} + ${num(2 * own2)} ${same ? "+" : "−"} ${num(pair)} = ${num(2 * own1 + 2 * own2 + s * pair)}`] },
      { value: own1 + own2 - s * pair, why: `The energy of the pair has the wrong sign. The two fluxes ${same ? "help each other" : "work against each other"}.`, mistake: "upside-down", work: [`${num(own1)} + ${num(own2)} ${same ? "−" : "+"} ${num(pair)} = ${num(own1 + own2 - s * pair)}`] },
    ],
    typed: { unit: "J", hint: "There are three parts. Each coil in its own field gets a ½, and the pair is counted once." },
    solution: [`Coil 1 in its own field: ½ × ${I1} × ${num(F1)} = ${num(own1)} J.`, `Coil 2 in its own field: ½ × ${I2} × ${num(F2)} = ${num(own2)} J.`, `Coil 1 in the field of coil 2: ${I1} × ${num(F12)} = ${num(pair)} J. There's no ½, because the pair is counted once.`, `The fluxes ${same ? "point the same way, so you add it" : "point opposite ways, so you subtract it"}: ${num(own1)} + ${num(own2)} ${same ? "+" : "−"} ${num(pair)} = ${num(U)} J.`],
    sense: "You don't need the flux that coil 1 sends through coil 2. Multiplied by the current in coil 2, it gives the same energy, because it's the same pair.",
    // Another way: switch the currents on one after the other in small steps, and add up what the batteries pay.
    proof: () => { let sum = 0; const n = 500; for (let i = 0; i < n; i++) sum += ((I1 * (i + 0.5)) / n) * (F1 / n); for (let i = 0; i < n; i++) sum += ((I2 * (i + 0.5)) / n) * (F2 / n) + (s * I1 * F12) / n; return sum; },
  });
}

/* ---------- 5. How far the stripes move ---------- */

const TM = "tesla-square meters";
/** The phase between the two ways, in turns: the sum of A out along one way and back along the other, past a thin coil. */
const turnsFor = (flux: number) => (q / (2 * PI * (h / (2 * PI)))) * onceAround(outsideCoil(flux * 1e15), [[-3, 0], [0, -1.2], [4, 0], [0, 1.2]]) * 1e-15;

function shiftOnce(r: Random): Made | null {
  const f = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9, 1.25, 1.5, 1.75, 2, 2.5, 3, 4, 5]), F = f * UNIT, say = `${num(F * 1e15)} × 10⁻¹⁵`, kind = r.int(0, 2), amount = f < 1 ? `${num(f)} of a stripe` : `${num(f)} stripes`;
  if (kind === 0) return either(r, {
    question: `Electrons can take two paths to a screen, and ${r.pick(["a thin hidden coil sits", "a thin iron whisker stands", "a thin sealed magnet sits"])} between the paths. It holds a flux of ${say} ${TM}. How many stripes does the pattern move? One unit h/q is 4.14 × 10⁻¹⁵ ${TM}.`,
    right: { value: f, why: `Each unit of flux moves the pattern by one stripe, and ${num(F * 1e15)} / 4.14 = ${num(f)}.` },
    wrong: [
      { value: 1 / f, why: "You divided the wrong way around. More flux has to move the stripes farther.", mistake: "upside-down", work: [`4.14 / ${num(F * 1e15)} = ${num(1 / f)}`] },
      { value: f * 2 * PI, why: "That's the phase in radians, (q/ħ) × flux. One stripe is a full turn, which is 6.28 radians.", mistake: "turns-and-angles", work: [`${num(f)} × 6.28 = ${num(f * 2 * PI)}`] },
      { value: 0, why: "No electron touches the field, but the phase between the two paths still changes. It only depends on the flux between them.", mistake: "only-where-b-is", work: ["No field on the path, so nothing moves"] },
      { value: 2 * f, why: "You used half a unit, h/(2q), which is the unit for superconducting rings. A stripe takes a whole h/q.", mistake: "turns-and-angles", work: [`${num(F * 1e15)} / 2.07 = ${num(2 * f)}`] },
    ],
    typed: { unit: "stripes", hint: "How many units of h/q is the flux?" },
    solution: ["The flux turns the two arrows against each other by (q/ħ) × flux. That's one full turn for each unit h/q.", "A full turn moves each bright stripe to where the next one was.", `So the shift is ${num(F * 1e15)} / 4.14 = ${num(f)} stripes.`],
    sense: f < 1 ? "It's less than one unit of flux, so it's less than one stripe." : Number.isInteger(f) ? "It's a whole number, so the picture looks just as it did with the coil off, even though every stripe has moved." : "It's more than one unit of flux, so it's more than one stripe. By eye you'd only notice the part that's left over after the whole stripes.",
    proof: () => turnsFor(F),
  }, 0.35, (v) => (v === 0 ? "Not at all" : v === 1 ? "By one stripe" : `${num(v)} stripes`));
  if (kind === 1) {
    if (f > 1) return null;
    return either(r, {
      question: `The flux between an electron's two paths is ${say} ${TM}. By how many degrees does it turn one path's arrow compared with the other's? One unit h/q is 4.14 × 10⁻¹⁵ ${TM}.`,
      right: { value: f * 360, why: `The flux is ${num(f)} of a unit, and a whole unit is one full turn, so it's ${num(f)} × 360 = ${num(f * 360)} degrees.` },
      wrong: [
        { value: f * 180, why: "One unit h/q is a whole turn, 360 degrees, not half a turn.", mistake: "turns-and-angles", work: [`${num(f)} × 180 = ${num(f * 180)}`] },
        { value: f * 2 * PI, why: "That's the angle in radians. There are 6.28 of them in a full turn of 360 degrees.", mistake: "turns-and-angles", work: [`${num(f)} × 6.28 = ${num(f * 2 * PI)}`] },
        { value: 360 / f, why: "You divided the wrong way around. Less than a unit of flux has to give less than a full turn.", mistake: "upside-down", work: [`360 / ${num(f)} = ${num(360 / f)}`] },
        { value: 0, why: "The electrons don't touch the field. But the phase depends on the flux between the paths, and there is some.", mistake: "only-where-b-is", work: ["No field on the path, so no change"] },
      ],
      typed: { unit: "degrees", hint: "One unit h/q turns the arrow all the way around once." },
      solution: [`In units of h/q the flux is ${num(F * 1e15)} / 4.14 = ${num(f)}.`, "Each unit turns one arrow a full 360 degrees compared with the other.", `${num(f)} × 360 = ${num(f * 360)} degrees.`],
      sense: f === 0.5 ? "That's exactly the opposite direction. Arrows that used to point the same way now cancel, so bright becomes dark." : f < 0.5 ? "That's less than half a turn. The stripes have moved a bit, but the bright ones haven't reached the old dark places yet." : "That's more than half a turn, so the dark stripes have already moved past the old bright places.",
      proof: () => turnsFor(F) * 360,
    });
  }
  return either(r, {
    question: `You want to move the electron stripes by ${amount} with a hidden coil between the two paths. How much flux does it take, in units of 10⁻¹⁵ ${TM}? One unit h/q is 4.14 of these.`,
    right: { value: F * 1e15, why: `One stripe takes 4.14, so you need ${num(f)} × 4.14 = ${num(F * 1e15)}.` },
    wrong: [
      { value: 4.14 / f, why: "You divided, but a larger shift has to take more flux.", mistake: "upside-down", work: [`4.14 / ${num(f)} = ${num(4.14 / f)}`] },
      { value: (F * 1e15) / (2 * PI), why: "You used ħ/q. That turns the arrow by one radian, but a stripe takes a full turn of 6.28 radians.", mistake: "turns-and-angles", work: [`${num(F * 1e15)} / 6.28 = ${num((F * 1e15) / (2 * PI))}`] },
      { value: (F * 1e15) / 2, why: "You used half a unit, h/(2q). That only makes half a turn of the arrow, so you'd get half the shift you want.", mistake: "turns-and-angles", work: [`${num(f)} × 2.07 = ${num((F * 1e15) / 2)}`] },
    ],
    typed: { unit: "units of 10⁻¹⁵ T·m²", hint: "One unit of flux moves the pattern by exactly one stripe." },
    solution: ["One unit h/q gives one full turn of phase, and that moves the pattern by one stripe.", `So a shift of ${amount} takes ${num(f)} × 4.14 = ${num(F * 1e15)}, in units of 10⁻¹⁵ ${TM}.`],
    sense: "One unit is a tiny flux. A square one hundredth of a millimeter on each side catches about that much of the Earth's field.",
    proof: () => solve((x) => turnsFor(x * 1e-15) - f, 0, 100),
  });
}

function shiftLikeLesson(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const S = r.pick([2, 4, 5, 6, 8, 12, 20, 25, 40]), f = r.pick([0.5, 1, 1.5, 2, 3, 5, 10]), B = ((f * UNIT) / (S * 1e-13)) * 1e3;
    if (B > 2000) return null;
    const times = f === 1 ? "" : `${num(f)} × `, want = f === 1 ? "exactly one stripe" : f === 0.5 ? "half a stripe" : `${num(f)} stripes`;
    return either(r, {
      question: `A thin hidden coil has a cross-section of ${S} × 10⁻¹³ square meters. What field inside it moves the electron stripes by ${want}? One unit of flux, h/q, is 4.14 × 10⁻¹⁵ ${TM}.`,
      right: { value: B, why: `The flux has to be ${times}4.14 × 10⁻¹⁵. Divide that by the area and you get ${num(B / 1e3)} T, or ${num(B)} millitesla.` },
      wrong: [
        ...(f === 1 ? [] : [{ value: B / f, why: "That's the field for one stripe.", mistake: "one-part-only", work: [`4.14 × 10⁻¹⁵ / (${S} × 10⁻¹³) = ${num(B / f / 1e3)} T`] }]),
        { value: B / (2 * PI), why: "You used ħ/q, which only turns the arrow by one radian. A stripe takes a full turn.", mistake: "turns-and-angles", work: [`${times}6.59 × 10⁻¹⁶ / (${S} × 10⁻¹³) = ${num(B / 1e3 / (2 * PI))} T`] },
        { value: 1e3 / B, why: "You divided the wrong way around. A thicker coil needs a weaker field, so the area goes on the bottom.", mistake: "upside-down", work: [`${S} × 10⁻¹³ / (${times}4.14 × 10⁻¹⁵) = ${num(1e3 / B)}`] },
        { value: B / 2, why: "You used h/(2q), which is the unit for superconducting rings. A stripe takes a whole h/q.", mistake: "turns-and-angles", work: [`${times}2.07 × 10⁻¹⁵ / (${S} × 10⁻¹³) = ${num(B / 2e3)} T`] },
      ],
      typed: { unit: "millitesla", hint: "Flux = field × area. How much flux does it take to move the stripes this far?" },
      solution: [`One stripe takes one unit of flux, h/q. ${f === 1 ? "That's 4.14 × 10⁻¹⁵ T·m²." : `Here it is ${num(f)} × 4.14 × 10⁻¹⁵ = ${num(f * UNIT)} T·m².`}`, "Flux is field times area, so the field is flux divided by area.", `${num(f * UNIT)} / (${S} × 10⁻¹³) = ${num(B / 1e3)} T, or ${num(B)} millitesla.`],
      sense: `A round coil of this size is about ${num(2 * Math.sqrt((S * 1e-13) / PI) * 1e6, 2)} × 10⁻⁶ m thick, much thinner than a hair. Iron can hold up to 2 tesla, so an iron whisker this thick could move the stripes at least this far.`,
      proof: () => solve((b) => turnsFor(b * 1e-3 * S * 1e-13) - f, 0, 1e4),
    });
  }
  if (kind === 1) {
    const d = r.pick([20, 30, 40, 50, 60, 80, 100]), B = r.pick([0.3, 0.5, 0.8, 1, 1.5, 2]), a = (d / 2) * 1e-9, F = PI * a * a * B, n = F / UNIT;
    if (n < 0.1) return null;
    return either(r, {
      question: `Instead of a coil, someone uses a round iron whisker ${d} millionths of a millimeter thick, with a field of ${B} T inside it. How many stripes does it move the pattern? One unit of flux, h/q, is 4.14 × 10⁻¹⁵ ${TM}.`,
      right: { value: n, why: `The radius is ${num(d / 2)} × 10⁻⁹ m, so the flux is π r² B = ${num(F)} T·m². Divided by 4.14 × 10⁻¹⁵, that gives ${num(n)} stripes.` },
      wrong: [
        { value: 4 * n, why: "You used the thickness as the radius. The radius is half of that, and the area goes with its square.", mistake: "raw-number", work: [`π × (${d} × 10⁻⁹)² × ${B} = ${num(4 * F)}`, `${num(4 * F)} / (4.14 × 10⁻¹⁵) = ${num(4 * n)}`] },
        { value: n * 2 * PI, why: "That's the phase in radians. It takes 6.28 of them to make one stripe.", mistake: "turns-and-angles", work: [`${num(n)} × 6.28 = ${num(n * 2 * PI)}`] },
        { value: n / PI, why: "You left out the π in the area of a circle.", mistake: "one-part-only", work: [`(${num(d / 2)} × 10⁻⁹)² × ${B} = ${num(F / PI)}`] },
        { value: 0, why: "The electrons never enter the whisker. But its flux lies between their two paths, and that's what counts.", mistake: "only-where-b-is", work: ["No field on the path, so no shift"] },
      ],
      typed: { unit: "stripes", hint: "Find the flux first. It's the area of the round cross-section times the field. Then count it in units of h/q." },
      solution: [`Radius: half of ${d} millionths of a millimeter, which is ${num(d / 2)} × 10⁻⁹ m.`, `Flux: π × (${num(d / 2)} × 10⁻⁹)² × ${B} = ${num(F)} T·m².`, `In units of h/q: ${num(F)} / (4.14 × 10⁻¹⁵) = ${num(n)}. Each unit is one stripe.`],
      sense: "The first experiment, in 1960, used a whisker about a thousandth of a millimeter thick. At 2 tesla that gives hundreds of stripes.",
      proof: () => turnsFor(area((x) => 2 * Math.sqrt(Math.max(a * a - x * x, 0)) * B, -a, a)),
    }, 0.35, (v) => (v === 0 ? "Not at all" : `${num(v)} ${v === 1 ? "stripe" : "stripes"}`));
  }
  const s1 = r.pick([0.62, 1.04, 1.45, 2.07, 2.9, 3.31]), other = r.pick([-1, -0.5, 0.5, 0.25]), s2 = round(s1 * other, 3), n = (s1 - s2) / 4.14;
  return either(r, {
    question: `Two paths for electrons go past a hidden coil, one on each side. The sum of A along the first path is ${num(s1)} × 10⁻¹⁵ T·m². Along the second path, also from the source to the screen, it's ${num(s2)} × 10⁻¹⁵ T·m². How many stripes does the pattern move? One unit h/q is 4.14 × 10⁻¹⁵ T·m².`,
    right: { value: n, why: `Only the difference between the two paths counts: ${num(s1)} − ${s2 < 0 ? `(${num(s2)})` : num(s2)} = ${num(s1 - s2)}. Divide that by 4.14 and you get ${num(n)}.` },
    wrong: [
      { value: Math.abs(s1 + s2) / 4.14, why: "You added the two. But the stripes depend on how far one arrow is turned compared with the other, so you need the difference.", mistake: "upside-down", work: [`${num(s1)} ${s2 < 0 ? "−" : "+"} ${num(Math.abs(s2))} = ${num(s1 + s2)}`, `${num(Math.abs(s1 + s2))} / 4.14 = ${num(Math.abs(s1 + s2) / 4.14)}`] },
      { value: s1 / 4.14, why: "That's the first path alone. The arrow of the second path has turned too.", mistake: "one-part-only", work: [`${num(s1)} / 4.14 = ${num(s1 / 4.14)}`] },
      { value: n * 2 * PI, why: "That's the difference in radians. One stripe takes a full turn, 6.28 radians.", mistake: "turns-and-angles", work: [`${num(n)} × 6.28 = ${num(n * 2 * PI)}`] },
    ],
    typed: { unit: "stripes", hint: "Each path turns its own arrow. What counts is how much more one gets turned than the other." },
    solution: ["Along each path the arrow is turned by (q/ħ) × the sum of A along it.", `The stripes depend on the difference: ${num(s1)} − ${s2 < 0 ? `(${num(s2)})` : num(s2)} = ${num(s1 - s2)}, in units of 10⁻¹⁵ T·m².`, "Going out along one path and back along the other makes a closed loop, so this difference is the flux between the paths.", `${num(s1 - s2)} / 4.14 = ${num(n)} stripes.`],
    sense: "If you chose a different A, both numbers could change, but their difference would stay the same.",
    proof: () => { const phase = (sum: number) => (sum * 1e-15 * q) / (h / (2 * PI)); return (phase(s1) - phase(s2)) / (2 * PI); },
  }, 0.35, (v) => (v === 0 ? "Not at all" : `${num(v)} ${v === 1 ? "stripe" : "stripes"}`));
}

function shiftStretch(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind === 0) {
    const lam = r.pick([4, 5, 6, 8, 10]), D = r.pick([1, 1.5, 2, 3]), d = r.pick([0.5, 0.8, 2, 4, 5]), f = r.pick([0.25, 0.5, 0.75, 1.5, 2.5]), gap = (lam * 1e-12 * D) / (d * 1e-6), F = f * UNIT;
    return either(r, {
      question: `Electrons with a wavelength of ${lam} × 10⁻¹² m go through two slits ${num(d)} millionths of a meter apart and hit a screen ${num(D)} m behind them. A hidden coil between the paths holds ${num(F * 1e15)} × 10⁻¹⁵ T·m². How far do the stripes move on the screen, in millionths of a meter? One unit h/q is 4.14 × 10⁻¹⁵ T·m².`,
      right: { value: f * gap * 1e6, why: `The stripes are λ/d × distance = ${num(gap * 1e6)} millionths of a meter apart. The flux is ${num(f)} units, so they move ${num(f)} × ${num(gap * 1e6)} = ${num(f * gap * 1e6)} millionths.` },
      wrong: [
        { value: gap * 1e6, why: `That's the distance from one stripe to the next. The flux moves them ${num(f)} times that far.`, mistake: "stopped-early", work: [`${lam} × 10⁻¹² × ${num(D)} / (${num(d)} × 10⁻⁶) = ${num(gap)} m`] },
        { value: (gap * 1e6) / f, why: "You divided by the number of units, but more flux has to move the stripes farther.", mistake: "upside-down", work: [`${num(gap * 1e6)} / ${num(f)} = ${num((gap * 1e6) / f)}`] },
        { value: 2 * PI * f * gap * 1e6, why: "You used the phase in radians. One stripe is one full turn, which is 6.28 radians.", mistake: "turns-and-angles", work: [`${num(f)} × 6.28 × ${num(gap * 1e6)} = ${num(2 * PI * f * gap * 1e6)}`] },
      ],
      typed: { unit: "millionths of a meter", hint: "It takes two steps. How far apart are the stripes, and how many of them does the flux move the pattern by?" },
      solution: [`The angle from one stripe to the next is λ/d: ${lam} × 10⁻¹² / (${num(d)} × 10⁻⁶) = ${num((lam * 1e-12) / (d * 1e-6))}.`, `At a distance of ${num(D)} m that's ${num(gap)} m, or ${num(gap * 1e6)} millionths of a meter.`, `The flux is ${num(F * 1e15)} / 4.14 = ${num(f)} units of h/q, so the pattern moves by ${num(f)} stripes.`, `${num(f)} × ${num(gap * 1e6)} = ${num(f * gap * 1e6)} millionths of a meter.`],
      sense: "You couldn't see that with the naked eye. In an electron microscope, patterns like this are magnified thousands of times.",
      // Another way: at which place on the screen do the two ways end in step once more? The longer way must make up for the phase of the flux.
      proof: () => 1e6 * D * solve((sin) => (d * 1e-6 * sin) / (lam * 1e-12) - turnsFor(F), 0, 0.01),
    });
  }
  if (kind === 1) {
    const v = r.pick([1, 2, 3, 4, 5]), B = r.pick([2, 4, 5, 8, 10, 20]), w = r.pick([1, 2, 3, 5, 10]), p = me * v * 1e7, angle = (q * B * 1e-6 * w * 1e-3) / p;
    if (angle > 0.05) return null;
    return either(r, {
      question: `Right behind the two slits, all the electrons now cross a strip of field that's ${B} millionths of a tesla strong and ${w} mm wide. They fly at ${v === 1 ? "" : `${v} × `}10⁷ m/s, so their momentum is ${num(p)} kg·m/s. By what angle does the whole pattern turn to the side, in millionths of a radian?`,
      right: { value: angle * 1e6, why: `The phases give q B w λ/h, and since λ = h/p, that's q B w/p = ${num(angle)} radians. The old force q v B gives the same angle.` },
      wrong: [
        { value: angle * 2 * PI * 1e6, why: "You used ħ instead of h. The pattern moves by one stripe for each full turn of phase.", mistake: "turns-and-angles", work: [`${num(angle)} × 6.28 = ${num(angle * 2 * PI)}`] },
        { value: 0, why: "Both paths cross the strip, but there's flux in the area between them, so their phases do differ.", mistake: "one-part-only", work: ["Both paths cross the same field, so nothing changes"] },
        { value: angle * 1e9, why: `The strip is ${w} mm wide, and in meters that's ${w / 1000}.`, mistake: "raw-number", work: [`1.6 × 10⁻¹⁹ × ${B} × 10⁻⁶ × ${w} / (${num(p)}) = ${num(angle * 1000)}`] },
      ],
      typed: { unit: "millionths of a radian", hint: "You can use the phases or the old force. With the force, it's the sideways momentum q B w divided by the forward momentum." },
      solution: [`If the slits are d apart, the flux between the two paths is B w d. The pattern moves by B w d/(h/q) stripes, and each stripe is an angle λ/d. The d cancels, which leaves q B w λ/h.`, "De Broglie says λ = h/p, so the angle is q B w/p.", `q B w = 1.6 × 10⁻¹⁹ × ${B} × 10⁻⁶ × ${w / 1000} = ${num(q * B * 1e-6 * w * 1e-3)}. That's also the momentum the force q v B gives in the time w/v.`, `Divided by ${num(p)}, that's ${num(angle)}, or ${num(angle * 1e6)} millionths of a radian.`],
      sense: "You don't need the distance between the slits. That's typical of an ordinary push, which turns the whole pattern, outline and stripes together.",
      // Another way: fly through the strip in small steps, with the force from the side.
      proof: () => { const end = moving({ vx: v * 1e7 }, (b) => [(q * b.vy * B * 1e-6) / me, (-q * b.vx * B * 1e-6) / me], (b) => b.x >= w * 1e-3, (w * 1e-3) / (v * 1e7) / 500); return -1e6 * Math.atan2(end.vy, end.vx); },
    });
  }
  if (kind === 2) {
    const n = r.int(1, 9), cold = r.pick(["A tiny ring magnet is wrapped in a superconductor", "A hidden coil sits inside a thin, cold superconducting tube"]), odd = n % 2 === 1;
    return {
      question: `${cold}. The superconductor only lets the flux be a whole number of half units, h/(2q). This time it holds ${n} of these half units. How does the electron pattern look, compared with no flux at all?`,
      right: { text: odd ? "Bright and dark have traded places" : "Just the same", value: odd ? "swapped" : "same", why: odd ? (n === 1 ? "One half unit is half a turn, so arrows that used to point the same way now cancel." : `${n} half units are ${num(n / 2)} turns. The whole turns don't show, which leaves half a turn.`) : `${n} half units are ${n / 2} full ${n === 2 ? "turn" : "turns"}, and a full turn moves each stripe to where the next one was.` },
      wrong: [
        { text: odd ? "Just the same" : "Bright and dark have traded places", value: odd ? "same" : "swapped", why: odd ? "You counted each half unit as a full turn. But a full turn takes h/q, which is two of these." : "An odd number of half units would do that. An even number makes whole turns.", mistake: "turns-and-angles", work: [odd ? `${n} × 360° = ${num(n * 360)}°` : "Half units, so half turns"] },
        { text: "The stripes are gone", value: "gone", why: "That would take a phase that's different for each electron. Here they all get the same one.", mistake: "phase-is-not-length" },
        { text: "Moved by a quarter of a stripe", value: "quarter", why: "Half a unit of flux is half a turn, so it moves the stripes by half a stripe. Half units can never give a quarter.", mistake: "turns-and-angles" },
      ],
      solution: ["One whole unit h/q is one full turn of phase, or one stripe.", `So ${n === 1 ? "one half unit is" : `${n} half units are`} ${num(n / 2)} ${n === 2 ? "turn" : "turns"}.`, `Whole turns don't show, ${odd ? "but half a turn is left over, so arrows that used to point the same way now cancel" : "so the picture is the same as before"}.`],
      sense: "In 1986, these two pictures were all anyone saw, with nothing in between. That confirmed two things at once, the shift without a field and the half units of the superconductor.",
      proof: () => { const bright = Math.cos((PI * n) / 2) ** 2; return bright > 0.5 ? "same" : "swapped"; },
    };
  }
  const V = r.pick([2, 5, 8, 10, 20, 30, 50]), len = r.pick([2, 5, 10, 20, 50]), v = r.pick([1, 2, 5, 10]), t = (len * 1e-3) / (v * 1e7), n = (q * V * 1e-6 * t) / h;
  if (n < 0.05 || n > 20) return null;
  return either(r, {
    question: `One of the two paths goes through a metal tube ${len} mm long, and the other passes beside it. The tube is at ${V} millionths of a volt, so there's a voltage inside it but no field. The electrons fly at ${v === 10 ? "10⁸" : `${v} × 10⁷`} m/s. How many stripes does the pattern move? Use q = 1.6 × 10⁻¹⁹ C and h = 6.63 × 10⁻³⁴ J·s.`,
    right: { value: n, why: `The electrons are in the tube for ${num(t)} s. The phase is q φ t/ħ in radians, so in full turns it's q φ t/h = ${num(n)}.` },
    wrong: [
      { value: n * 2 * PI, why: "That's the phase in radians. To get full turns, divide by h, not by ħ.", mistake: "turns-and-angles", work: [`${num(n)} × 6.28 = ${num(n * 2 * PI)}`] },
      { value: 0, why: "There's no field and no force in the tube. But the phase depends on the voltage, and that isn't zero there.", mistake: "only-where-b-is", work: ["No field, no force, no change"] },
      { value: n * 1000, why: `The tube is ${len} mm long, and in meters that's ${len / 1000}.`, mistake: "raw-number", work: [`${len} / ${v === 10 ? "10⁸" : `(${v} × 10⁷)`} = ${num(t * 1000)} s`] },
    ],
    typed: { unit: "stripes", hint: "A voltage φ turns the arrow by (q/ħ) × φ every second. How long is the electron inside?" },
    solution: [`Time in the tube: ${len / 1000} m / ${v === 10 ? "10⁸" : `(${v} × 10⁷)`} m/s = ${num(t)} s.`, "The voltage turns the arrow by q φ/ħ radians every second. In full turns that's q φ/h.", `1.6 × 10⁻¹⁹ × ${V} × 10⁻⁶ × ${num(t)} / (6.63 × 10⁻³⁴) = ${num(n)} turns.`, `Each full turn of one arrow compared with the other is one stripe, so the answer is ${num(n)}.`],
    sense: "It's the twin of the hidden coil. Once again there's a potential but no field, and once again the stripes notice.",
    // Another way: in the tube the electron has a different energy. Count the extra swings of its wave while it flies through.
    proof: () => { let turns = 0; for (let i = 0; i < 1000; i++) turns += ((q * V * 1e-6) / h) * (t / 1000); return turns; },
  }, 0.35, (x) => (x === 0 ? "Not at all" : `${num(x)} ${x === 1 ? "stripe" : "stripes"}`));
}

/* ---------- 6. A field that is not there ---------- */

const hidden: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [now, before] = r.pick([["You reverse the current in it", "to the left"], ["You reverse the current in it", "to the right"]] as const), back = before.endsWith("left") ? "to the right" : "to the left", f = r.pick([0.2, 0.3, 0.4]);
      return {
        question: `A thin coil is hidden between the two paths of the electrons, where none of them can touch it. Its flux has moved the stripes ${before} by ${f} of a stripe, compared with no current. ${now}. Where are the stripes now?`,
        right: [`Moved ${back} by ${f} of a stripe`, "The flux now points the other way, so A circles the other way too, and the phase between the two paths changes sign."],
        wrong: [["Back where they were without a current", "That's where they'd be with no flux at all. The flux is as large as before, it just points the other way.", "one-part-only"], [`Still moved ${before} by ${f} of a stripe`, "The sign of the phase follows the flux. If you reverse the flux, you reverse the shift.", "upside-down"], ["There's no change, because the electrons feel no force either way", "The phase doesn't need a force. It depends on A along the paths.", "only-where-b-is"]],
        solution: ["The phases on the two paths differ by (q/ħ) × flux.", "Reversing the current gives the same flux with a minus sign.", `So the phase changes sign too, and the stripes move just as far, but ${back}.`],
        sense: "Going from one side to the other, they jump twice as far. Experimenters like that, because it's easier to see.",
        because: "Look at the whole setup in a mirror that swaps left and right. The mirror coil carries its current the other way around, and the stripes in the mirror have moved to the other side.",
      };
    },
    (r) => {
      const where = r.pick(["far to the side, so that both paths pass it on the same side", "above both paths, so that no path goes around it", "beside the source, to the left of both paths"]);
      return {
        question: `A thin coil with its field sealed inside stands ${where}. You switch it on. What do the electron stripes do?`,
        right: ["They stay, because A turns both arrows by the same angle", "There's no flux between the two paths. So both arrows turn by the same angle, and you can't see that on the screen."],
        wrong: [["They move, because A reaches everywhere", "A is there, that's true. But it turns the arrows of both paths by the same angle, and only a difference would show.", "one-part-only"], ["They blur, because A disturbs the electrons on their way", "A turns arrows without making them shorter, and it does the same to every electron.", "phase-is-not-length"]],
        solution: ["The stripes depend on the difference between the two phases.", "That difference is (q/ħ) × the flux between the two paths.", "The coil isn't between them, so there's no flux through the loop, and the difference is zero."],
        sense: "So what shows up isn't A by itself but the sum of A once around the loop. That's why the coil has to stand between the paths.",
        because: "Go out along one path and back along the other. This loop doesn't go around the coil, so A adds up to zero along it.",
      };
    },
    (r) => {
      const what = r.pick(["electrons", "electrons one by one, with long pauses,", "a beam of fast electrons"]);
      return {
        question: `You send ${what} past a hidden coil and switch it on. The stripes slide sideways. What happens to the wide outline of the whole pattern, the one the stripes fill?`,
        right: ["It stays, because no force acts on the electrons", "The outline comes from the width of each slit, and it would take a force to move it. Only the phase between the two paths has changed."],
        wrong: [["It slides along with the stripes that fill it", "That's what happens when the electrons fly through a field and get pushed. Here nothing pushes them, so only the stripes move.", "one-part-only"], ["It gets lower, because fewer electrons arrive", "They all arrive, just as before. A turns their arrows but doesn't take any electrons away.", "phase-is-not-length"]],
        solution: ["The outline shows where the electrons would go through a single slit. All the paths through one slit pass the coil on the same side, so their arrows stay in step.", "The stripes come from both slits together, and the phase between those has changed.", "So the stripes move and the outline stays."],
        sense: "So one look at the outline tells you whether a force was at work.",
        because: "Take the average of all the places where electrons land. It doesn't move, which is just what you expect when there's no force.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, extra] = r.pick([["neutrons make", "A neutron has no charge."], ["neutral helium atoms make", "A helium atom has as much positive charge as negative."], ["light makes", "Light carries no charge."]] as const);
      return {
        question: `Instead of electrons, ${thing} the stripes behind the two slits. The hidden coil is between the paths. What happens when you switch it on?`,
        right: ["The stripes stay, because these waves carry no charge", `The extra phase is (q/ħ) × flux, and here q is zero. ${extra}`],
        wrong: [["The stripes move just as far, because A turns every wave", "The rule has the charge in it. Without a charge, A doesn't do anything to a wave.", "one-part-only"], ["The stripes vanish, because the coil stands in the way", "The coil is there with or without a current. Switching it on only changes the flux.", "phase-is-not-length"]],
        solution: ["The extra phase is (q/ħ) × the sum of A along the path.", extra, "With q = 0 the phase doesn't change, so the stripes stay."],
        sense: "It's a good test of the experiment. If the stripes moved even without a charge, something else would have to be going on in the coil.",
        because: "Charge is what ties a particle to E and B and their potentials. For a particle without any, the coil might as well be a piece of wood.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["twice as fast", "slow"], ["at half the speed", "fast"], ["three times as fast", "slow"]] as const);
      return {
        question: `A hidden coil moves the electron stripes by a third of a stripe. Now you send the electrons in ${a}. By what part of a stripe does the coil move them now?`,
        right: ["The same part, because their speed doesn't matter", "The extra phase is (q/ħ) × flux, and there's no speed in that."],
        wrong: [[a === "at half the speed" ? "More, because slow electrons are easier to push" : "Less, because fast electrons are harder to push", "Nothing is pushing them here. The phase depends only on the flux between the paths.", "only-where-b-is"], [a === "at half the speed" ? "More, because they spend longer near the coil" : "Less, because they spend less time near the coil", "The rule adds up A for each step of the path, not for each second.", "one-part-only"]],
        solution: ["The extra phase along a path is (q/ħ) × the sum of A along it. Time doesn't come into it.", "The difference between the two paths is (q/ħ) × flux, and that's the same for fast and slow electrons.", `The stripes themselves are ${b === "slow" ? "closer together, because fast electrons have a shorter wavelength" : "farther apart, because slow electrons have a longer wavelength"}. But counted in stripes, the shift is the same.`],
        sense: "In a real beam the electrons don't all have the same speed. Since the shift is the same for all of them, it doesn't blur the stripes.",
        because: "Imagine going along a path twice as fast. Every small step still has the same length and the same A, so the sum along the path hasn't changed.",
      };
    },
    (r) => {
      const names = r.some(PEOPLE, 2);
      return {
        question: `${names[0]} and ${names[1]} use two different choices of A for the same hidden coil. Each of them works out how far the stripes move. Do they get the same result?`,
        right: ["Yes, because only the sum of A around the loop counts", "That sum is the flux. Their numbers differ along a single path, but the difference between the two paths is the same."],
        wrong: [["No, and the experiment then shows which A is the true one", "Their numbers do differ along a single path. But the experiment compares two paths, and every A that belongs to this B gives the same result there.", "one-part-only"], ["No, so the phase rule can't be right", "It would be wrong if it depended on A at one point or along one path. But the stripes depend on a whole closed loop.", "one-part-only"]],
        solution: [`Along the first path, ${names[0]} finds one number and ${names[1]} finds another.`, "But both must give the same flux through every loop. Otherwise they wouldn't belong to the same B.", "Going out along one path and back along the other is a loop like that, so they agree on the phase difference."],
        sense: "Nature only shows us things that don't depend on our choice. That's a good sign for a law.",
        because: "The two choices of A differ by the slope of some landscape. Both paths climb by the same amount from the source to the screen, so that slope drops out of the difference.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says, “Maybe a little field leaks out of the coil and pushes the electrons.” Which experiment answers this best?`,
        right: ["Wrap the coil in a superconductor, so no field gets out", "People did this in 1986 with a tiny ring magnet, and the shift was still there."],
        wrong: [["Use a stronger coil and see whether the shift grows", "It would grow either way, whether the cause is the leak or the flux inside.", "one-part-only"], ["Take the coil away and see whether the stripes go back", "They would. But that doesn't tell you whether it was the leak or the flux that moved them.", "one-part-only"]],
        solution: ["There are two possible explanations, a leaking field that pushes, or the flux between the paths.", "A good test rules out one of them and leaves the other.", "A superconductor doesn't let any field out. If the shift is still there, the leak can't have been the reason."],
        sense: "There's a second clue too. A push would move the outline of the pattern, and the outline doesn't move.",
        because: "The superconductor only allows flux in steps of half a unit. The pictures showed exactly the two cases that go with that, while a leak could have had any size.",
      };
    },
  ],
  3: [
    (r) => {
      const n = r.pick([1, 2, 3, 5]);
      return {
        question: `Someone hides a coil between the paths and tells you that it's either off or holds exactly ${n === 1 ? "one unit of flux, h/q" : `${n} units of flux, h/q each`}. Can you find out which by sending electrons around it?`,
        right: ["No, the picture is the same in both cases", "A whole number of units turns the arrow by whole turns, and after that it points the way it did before."],
        wrong: [[`Yes, the stripes have moved by ${n === 1 ? "one stripe" : `${n} stripes`}`, "They have, but each one has moved to where another one was, so nothing in the picture gives it away.", "turns-and-angles"], ["Yes, the stripes are less clear when there's flux", "The arrows are as long as before, so the bright stripes are just as bright and the dark ones just as dark.", "phase-is-not-length"]],
        solution: ["Each unit h/q makes one full turn of phase between the two paths.", "After a full turn the arrow points where it did before, so the two arrows add up to the same sum everywhere.", "So electrons can't tell you how many whole units there are, only what's left over."],
        sense: "It's like a clock without a date. After 24 hours it shows the same time again.",
        because: "The brightness at any spot depends on the cosine of the phase, and the cosine of an angle doesn't change when you add 360 degrees.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} wants to use electron stripes to build a meter that shows the arrow of A at one single point in the room. Will it work?`,
        right: ["No, because stripes only show sums of A around loops", "Stripes come from two paths that start together and end together. That always makes a loop, and the sum around a loop is a flux."],
        wrong: [["Yes, if both paths are short and close to that point", "However short the two paths are, together they still make a loop. A tiny loop tells you B at that point, not A.", "one-part-only"], ["No, because A does nothing at all to electrons", "Then the stripes couldn't have moved. A does do something, but you can only measure its sums around loops.", "only-where-b-is"]],
        solution: ["You can't see the angle of a single electron arrow. You need a second one to compare it with.", "Both have to start at the same source and meet on the same screen, so together their paths make a closed loop.", "What you find is the sum of A around this loop, and many different choices of A have the same sum around every loop."],
        sense: "Heights are like that too. You can measure how much higher the attic is than the basement, but no meter can show “the” height of a single point.",
        because: "If a meter like that existed, it would tell two people with different choices of A that one of them is wrong. But they agree about every force and every stripe.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["a weak field right behind the slits, which all the electrons cross", "a hidden coil between the paths, which none of them touches"], ["a wide, weak magnet over both paths", "an iron whisker in the shadow between the paths"]] as const);
      return {
        question: `You can only see the screen. In one experiment there's ${a}. In the other there's ${b}. In both, the stripes have moved sideways. How can you tell which is which?`,
        right: ["With a field on the paths, the outline moves too", "There a force pushes all the electrons to the side. With the flux hidden between the paths, only the stripes move, and the outline stays."],
        wrong: [["You can't, because a phase is a phase", "Phases do move the stripes in both cases. But look at the outline too. It comes from the paths through a single slit, and only a field on those paths changes it.", "one-part-only"], ["With the hidden flux, the stripes are weaker", "They're as clear as before, because no arrow has become shorter.", "phase-is-not-length"], ["With the hidden flux, the electrons are faster", "Nothing speeds them up in either case. A magnetic push only turns them.", "field-does-work"]],
        solution: ["Think of the electrons that go through one slit. They spread out too, and that makes the outline.", "If there's a field across the slit, there's flux between the paths through its left and right edges. Then the outline turns to the side as well, and that's the old force.", "If all the flux is hidden between the slits, there's none between any two paths through the same slit, so the outline stays."],
        sense: "So the old force is a special case. It's what the phases do when there's flux between all the paths, neighbors included.",
        because: "The average of all the landing places follows Newton's law. A force moves that average. Without a force it can't move, no matter how far the stripes slide.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `A current enters a tiny metal ring on one side and leaves on the other. The ring is much smaller than a grain of dust. ${who} raises the flux through its hole, while the metal itself has no field in it. The resistance of the ring goes up and down again and again. Why?`,
        right: ["The flux turns the arrows of the two paths apart and back together", "Each electron has two paths around the hole. Every time the flux grows by one unit h/q, the two are back in step, and it starts over."],
        wrong: [["The field pushes them first to one side and then to the other", "There's no field in the metal. And a push would only get stronger with more flux, it wouldn't go up and down.", "only-where-b-is"], ["The flux makes the electrons' arrows longer and then shorter", "The arrows of the two paths stay the same length. What changes is how they add up.", "phase-is-not-length"]],
        solution: ["An electron can go from one contact to the other through the left half or the right half of the ring.", "Those are two paths around a hidden flux, just as with the two slits.", "When the arrows are in step they help each other, and more electrons get through. When they point opposite ways they cancel, and the resistance is higher.", "One unit of flux is one full turn, so the whole thing repeats with every unit h/q."],
        sense: "This was measured in 1985 in gold rings less than a thousandth of a millimeter wide.",
        because: "Measure how much the flux grows from one peak of the resistance to the next. It's h/q whatever the metal is, and nothing in the old force law could give that number.",
      };
    },
  ],
};

/* ---------- 7. When things change ---------- */

function newsNumber(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [what, far, say, unit, k] = r.pick([["on the Sun", 1.5e11, "150 billion m", "seconds", 1], ["on the Moon", 3.84e8, "384 million m", "seconds", 1], ["in a satellite 36,000 km up", 3.6e7, "36 million m", "thousandths of a second", 1e3], ["in a radio mast 60 km away", 6e4, "60,000 m", "millionths of a second", 1e6], ["in a machine across the hall, 30 m away,", 30, "30 m", "billionths of a second", 1e9], ["in a lightning flash 12 km away", 1.2e4, "12,000 m", "millionths of a second", 1e6], ["on Mars, 225 million km away,", 2.25e11, "225 billion m", "seconds", 1]] as const), t = (far / 3e8) * k;
    return either(r, {
      question: `Charges ${what} are suddenly shaken. How long does it take for the electric field to change here? The speed of light is 3 × 10⁸ m/s.`,
      right: { value: t, why: `The news travels at the speed of light: ${say} / (3 × 10⁸) m/s = ${num(t)} ${unit}.` },
      wrong: [
        { value: 0, why: "That's what Coulomb's law would say if you used the distance as it is now. But the news of the change needs time to get here.", mistake: "at-once", work: ["The field is everywhere, so it changes at once"] },
        { value: 2 * t, why: "That's the time there and back, but the news only has to come one way.", mistake: "one-part-only", work: [`2 × ${num(t)} = ${num(2 * t)}`] },
        { value: 3e8 / far, why: "You divided the wrong way around. From farther away it has to take longer.", mistake: "upside-down", work: [`3 × 10⁸ / ${under(far)} = ${num(3e8 / far)}`] },
      ].filter((w) => w.value === 0 || (w.value > 1e-3 && w.value < 1e6)),
      typed: { unit, hint: "Time is distance divided by speed." },
      solution: ["A change in the field is news, and that travels at the speed of light.", `Distance divided by speed: ${say} / (3 × 10⁸) = ${num(far / 3e8)} s${k === 1 ? "." : `, or ${num(t)} ${unit}.`}`],
      sense: "Until then, the field here is the one the charges made before they were shaken.",
      // Another way: follow the news in equal hops.
      proof: () => { let at = 0, clock = 0; const hop = far / 5000; while (at < far - hop / 2) { at += hop; clock += hop / 3e8; } return clock * k; },
    });
  }
  if (level === 2) {
    const a = r.pick([1, 2, 3, 4, 5]), x = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), B = r.pick([0.05, 0.1, 0.2, 0.3, 0.5]), t = r.pick([0.01, 0.02, 0.05, 0.1]), ma = a / 100, m = x / 100, E = (B * ma * ma) / (2 * m * t);
    if (x < 1.4 * a) return null;
    return either(r, {
      question: `Around a long coil with a radius of ${a} cm there's no magnetic field, but there is A = B a²/(2 r). The field B inside is lowered steadily from ${B} T to zero in ${t} s. While that's happening, how strong is the electric field ${x} cm from the axis, outside the coil?`,
      right: { value: E * 1e3, why: `A starts at ${B} × ${ma}² / (2 × ${m}) = ${num((B * ma * ma) / (2 * m))} T·m and ends at zero. E is its rate of change, so divide by ${t} s and you get ${num(E)} V/m.` },
      wrong: [
        { value: 0, why: "B is zero there the whole time, but there's still an A, and it's changing. E = −∇φ − (rate of change of A).", mistake: "only-where-b-is", work: ["No B outside, so no E either"] },
        { value: ((B * ma * ma) / (2 * m)) * 1e3, why: "That's A at the start, in thousandths of a T·m. E is how fast it changes, so divide by the time.", mistake: "stopped-early", work: [`${B} × ${ma}² / (2 × ${m}) = ${num((B * ma * ma) / (2 * m))}`] },
        { value: ((B * m) / (2 * t)) * 1e3, why: `That uses A = B r/2, the rule for a point inside the coil, which doesn't include the coil's radius of ${a} cm. At ${x} cm you're outside, and the field fills only part of your circle.`, mistake: "one-part-only", work: [`${B} × ${m} / 2 / ${t} = ${num((B * m) / (2 * t))}`] },
        { value: E * t * t * 1e3, why: "You multiplied by the time, but a faster change makes a stronger field.", mistake: "upside-down", work: [`${num((B * ma * ma) / (2 * m))} × ${t} = ${num(E * t * t)}`] },
      ],
      typed: { unit: "thousandths of a V/m", hint: "Find A at this spot at the start. Then ask how fast it drops to zero." },
      solution: ["No charge has piled up anywhere, so E only comes from the change in A.", `At ${m} m, A starts at ${B} × ${ma}² / (2 × ${m}) = ${num((B * ma * ma) / (2 * m))} T·m.`, `It drops steadily to zero in ${t} s, so its rate is ${num((B * ma * ma) / (2 * m))} / ${t} = ${num(E)} V/m, or ${num(E * 1e3)} thousandths.`, "This field runs in circles around the coil."],
      sense: "This is what drives the current in the second coil of a transformer, even if its wire is in a place where B is zero.",
      // Another way: once around the circle, E adds up to the rate of change of the flux inside.
      proof: () => { const flux = area((y) => B * 2 * PI * y, 0, ma, 500); return (flux / t / onceAround((u, v) => [-v / Math.hypot(u, v), u / Math.hypot(u, v)], Array.from({ length: 60 }, (_, i) => [m * Math.cos((i * PI) / 30), m * Math.sin((i * PI) / 30)] as const), 20)) * 1e3; },
    });
  }
  if (r.chance(0.5)) {
    const B = r.pick([0.001, 0.002, 0.005, 0.01, 0.05, 0.1, 0.5, 1, 2]), E = 3e8 * B, back = B < 0.01 && r.chance(0.6);
    return either(r, {
      question: back ? `Between two plates the electric field is ${num(E)} V/m. How strong does a magnetic field have to be to hold just as much energy in each cubic meter?` : `A magnet has a field of ${B} T. How strong does an electric field have to be to hold just as much energy in each cubic meter?`,
      right: { value: back ? B : E, why: `The energy in each cubic meter is (ε₀/2)(E² + c² B²). The two parts are equal when E = c B: ${back ? `${num(E)} / (3 × 10⁸) = ${num(B)} T` : `3 × 10⁸ × ${B} = ${num(E)} V/m`}.` },
      wrong: [
        { value: back ? E : B, why: "You left out the factor c. In these units, one tesla is worth far more than one volt per meter.", mistake: "one-part-only", work: [back ? `B = E = ${num(E)}` : `E = B = ${B}`] },
        { value: back ? E / 9e16 : 9e16 * B, why: "You used c² to compare the fields themselves. It's the squares of the fields that differ by c², so the fields differ by c.", mistake: "wrong-power", work: [back ? `${num(E)} / (9 × 10¹⁶) = ${num(E / 9e16)}` : `9 × 10¹⁶ × ${B} = ${num(9e16 * B)}`] },
        { value: back ? Math.sqrt(E / 3e8) : Math.sqrt(3e8 * B), why: "That's one square root too many. E² = c² B² already gives you E = c B.", mistake: "wrong-power", work: [back ? `√(${num(E)} / (3 × 10⁸)) = ${num(Math.sqrt(E / 3e8))}` : `√(3 × 10⁸ × ${B}) = ${num(Math.sqrt(3e8 * B))}`] },
      ],
      typed: { unit: back ? "T" : "V/m", hint: "Set E² equal to c² B², with c = 3 × 10⁸ m/s." },
      solution: ["The energy in each cubic meter is (ε₀/2) × (E² + c² B²). That's always true, even when things are changing.", "If the two parts are equal, E² = c² B², so E = c B.", back ? `B = ${num(E)} / (3 × 10⁸) = ${num(B)} T.` : `E = 3 × 10⁸ × ${B} = ${num(E)} V/m.`],
      sense: `A spark jumps through air at about 3 million V/m, and that matches only 10 millitesla. ${E > 3.1e6 ? "So in air, no electric field can hold as much energy as this magnetic one." : E > 2.9e6 ? "Here you're right at that limit." : "Here you're still below that."} Magnets easily get far above 10 millitesla, which is why motors use them.`,
      proof: () => (back ? solve((b) => (LIGHT * b) ** 2 - E * E, 0, 100) : solve((e) => e * e - (LIGHT * B) ** 2, 0, 1e10)),
    });
  }
  const u = r.pick([0.1, 0.2, 0.25, 0.5, 0.6, 0.8]), d = r.pick([3, 6, 12, 15, 30, 60, 150]), away = r.chance(0.6), now = away ? d * (1 + u) : d * (1 - u);
  if (now < 1) return null;
  return either(r, {
    question: `A charge is flying straight ${away ? "away from you" : "toward you"} at ${u} times the speed of light. The field you measure right now is news that left the charge when it was ${d} m away. How far away is the charge now?`,
    right: { value: now, why: `The news has traveled ${d} m at the speed of light. In the same time the charge has moved ${u} × ${d} = ${num(u * d)} m ${away ? "farther away" : "closer"}, so it's at ${num(now)} m.` },
    wrong: [
      { value: d, why: "That's where the charge was when the news left. While the news was on its way, the charge kept moving.", mistake: "at-once", work: [`What I measure now is there now: ${d} m`] },
      { value: away ? d * (1 - u) : d * (1 + u), why: `It's flying ${away ? "away from you, so by now it's farther" : "toward you, so by now it's closer"}.`, mistake: "upside-down", work: [`${d} ${away ? "−" : "+"} ${num(u * d)} = ${num(away ? d * (1 - u) : d * (1 + u))}`] },
      { value: u * d, why: "That's how far it has moved since then. It started from the place where the news left it.", mistake: "stopped-early", work: [`${u} × ${d} = ${num(u * d)}`] },
    ],
    typed: { unit: "m", hint: "How long was the news on its way, and how far did the charge get in that time?" },
    solution: [`The news left from ${d} m away and traveled at the speed of light, so it's ${d}/c old.`, `In that time the charge has moved ${u} c × ${d}/c = ${num(u * d)} m.`, `It's flying ${away ? "away from you" : "toward you"}, so now it's at ${d} ${away ? "+" : "−"} ${num(u * d)} = ${num(now)} m.`],
    sense: "The potentials depend on the charge as it was back then, not as it is now. Radio waves and light both come out of that one rule.",
    proof: () => { let news = d, charge = d; const hop = d / 4000; while (news > hop / 2) { news -= hop; charge += (away ? u : -u) * hop; } return charge; },
  });
}

const change: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const still = r.pick(["Two charged balls that have been hanging still for a minute", "A charged comb that's been lying on the table for an hour", "The plates of a capacitor that's been charged since yesterday"]);
      const moving = r.pick([["The charges in the antenna of a radio station that's on the air", "They swing back and forth about a million times a second. A kilometer away, the field is always a little late."], ["A lightning flash at the moment it strikes", "The charge comes down within millionths of a second. Far away, the field doesn't know about it yet."], ["An electron at the moment it hits a metal plate", "It stops abruptly, and the news of that runs outward as a flash of X-rays."]] as const);
      return {
        question: "For which of these does Coulomb's law, using the distances as they are now, give the right electric field everywhere nearby?",
        right: [still, "Nothing has changed for a long time, so the news of where the charges are has already arrived everywhere nearby."],
        wrong: [[moving[0], moving[1], "at-once"], ["For both of them, because Coulomb's law is a law of nature", "It's a law for charges at rest. For moving charges there's a more general rule, with a delay.", "rule-of-rest"]],
        solution: ["Coulomb's law uses the distance as it is now, as if every place knew right away where the charge is.", "If the charge has been at rest for a long time, that does no harm, because then and now are the same.", `But something changes quickly here: ${moving[0].charAt(0).toLowerCase()}${moving[0].slice(1)}. In that case the delay matters.`],
        sense: "Inside a room the delay is only some billionths of a second. That's why Coulomb's law worked so well for a hundred years.",
        because: "The general rule uses each charge as it was a time r/c ago. If the charge is at rest, it was in the same place back then, so the rule turns into Coulomb's law.",
      };
    },
    (r) => {
      const [good, why] = r.pick([["∇·B = 0", "Nobody has ever found a single magnetic pole, whether things are moving or not."], ["B = ∇ × A", "It follows from ∇·B = 0, and that always holds."], ["∇·E = ρ/ε₀", "At every moment, what flows out of a closed surface tells you the charge inside."], ["F = q (E + v × B)", "It only uses the fields at the place where the charge is, at that very moment."]] as const);
      const bad = r.some([["Coulomb's law, with the distance as it is now", "Far away nothing has changed yet, because the news needs time to get there.", "at-once"], ["E is the slope of the voltage and nothing else", "While A is changing, it makes an electric field of its own.", "rule-of-rest"], ["E inside a piece of metal is zero", "That's only true once its charges have come to rest. Until then there's an E driving them.", "rule-of-rest"], ["The circulation of B comes from currents alone", "B also circulates around a changing electric field.", "rule-of-rest"]] as const, 2);
      return {
        question: `Charges and currents are changing all around you. Which of these can you still count on at every moment?`,
        right: [good, why],
        wrong: bad.map(([a, b, c]) => [a, b, c]),
        solution: ["For each rule, ask whether it was only found for steady charges and currents.", ...bad.map(([a]) => `Only true when everything is steady: ${a}.`), `Always true: ${good}. ${why}`],
        sense: "Four rules never let you down, the force law, ∇·E = ρ/ε₀, ∇·B = 0 and B = ∇ × A. It helps to learn them as a group.",
        because: "The other two either compare something here with something far away, or leave out what a change adds. This one is about a single place at a single moment, or about one closed surface.",
      };
    },
    (r) => {
      const [what, far] = r.pick([["the Sun", "about 8 minutes"], ["a star 100 light-years away", "about 100 years"], ["a space probe near Saturn", "more than an hour"]] as const);
      return {
        question: `The charges in ${what} are shaken now. You're holding a charge in your hand. When does it feel any of that?`,
        right: [`After ${far}`, "The change in the field travels to you at the speed of light, and no faster."],
        wrong: [["At once, because a field reaches everywhere", "The old field is already here. But the change starts over there, and it has to travel.", "at-once"], ["Never, because the field is too weak out here", "It is weak, but it gets here. We can see the light of stars, and that's exactly this kind of change.", "one-part-only"]],
        solution: ["A field is there all the time, but a change in it is news.", "News travels at the speed of light.", `From ${what}, that takes ${far}. Until then your charge feels the field as it was before.`],
        sense: "Everything you see in the night sky is old news, and some of it is very old.",
        because: "If the change arrived at once, you could use it to send messages faster than light, and relativity doesn't allow that.",
      };
    },
  ],
  2: [
    (r) => {
      const big = r.pick([10, 50, 200]);
      return {
        question: `Two long coils stand side by side, far enough apart. One has carried a steady ${big} amperes for an hour. In the other, the current is just now growing from 0 to 1 ampere. Around which coil is there an electric field that goes around in circles?`,
        right: ["Only around the second, because only there is A changing", "What makes an E isn't the size of A but how fast it changes."],
        wrong: [["Around the first, because its A is much larger", "It is larger, but it isn't changing. A steady A gives no E at all, no matter how large it is.", "slope-for-height"], ["Around neither, because there's no field outside a long coil", "There's no B outside. But there is an A, and a changing A makes an E.", "only-where-b-is"], ["Around both, because both of them have an A", "It isn't enough to have an A. It has to be changing.", "slope-for-height"]],
        solution: ["E = −∇φ − (rate of change of A).", "No charge has piled up, so the first part gives nothing.", "Around the first coil A is large but steady, so its rate of change is zero. Around the second coil A is small, but it's growing.", "So there's an E around the second coil for as long as its current is changing."],
        sense: "That's why a transformer works on alternating current and does nothing on a battery's steady current.",
        because: "Put a ring of wire around each coil. The flux through the first ring stays the same, while the flux through the second one grows. Only a changing flux drives a current.",
      };
    },
    (r) => {
      const thing = r.pick(["a ring of copper wire", "a wedding ring", "a closed loop of wire"]);
      return {
        question: `You put ${thing} around a long coil, where B is zero. As the current in the coil is turned up, a current starts to run around the ring. Which part of E = −∇φ − (rate of change of A) drives it?`,
        right: ["The changing A, which goes around the coil", "It points along the ring all the way around, so it pushes the charges in a circle."],
        wrong: [["The slope of φ, because a current always runs downhill", "A slope can't go downhill all the way around and end up where it started. Around a closed ring it adds up to zero.", "rule-of-rest"], ["Neither, because there's no B at the ring", "Neither part needs any B at the ring. There is an A there, and it's changing.", "only-where-b-is"]],
        solution: ["Go once around the ring and add up E.", "The part −∇φ is the slope of a landscape, so once around it always adds up to zero.", "The part from A adds up to the rate of change of the flux in the coil, and that isn't zero while the current is being turned up.", "So it's the changing A that pushes the charges around."],
        sense: "Once the current in the coil is steady again, A is steady too, and nothing pushes the charges in the ring anymore.",
        because: "Once around the ring, the push adds up to something, and it keeps going. A pile of charge couldn't do that, because it would push the wrong way on one half of the ring.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [piece, use] = r.pick([["a copper bar out in the open", "lightning strikes nearby"], ["a long metal rail", "a battery is connected to one end"], ["an antenna", "a radio wave comes by"]] as const);
      return {
        question: `${who} has learned, “A piece of metal is all at one voltage, and inside it E is zero.” Is that true for ${piece} at the moment when ${use}?`,
        right: ["No, that's only true once the charges in the metal have come to rest", "While they're still moving, there's still some E left to drive them."],
        wrong: [["Yes, because metal is always at a single voltage", "That rule is for charges that have settled down, and right now they haven't.", "rule-of-rest"], ["Yes, because the charges in the metal rearrange themselves at once", "They're very quick, but the news still takes time to travel along the metal. It can't go faster than light.", "at-once"]],
        solution: ["Why is E zero in metal at rest? If there were any E, it would keep pushing the free charges until they'd canceled it.", "But that's how the story ends, not how it begins. While the charges are being pushed, there is an E.", "So in the middle of a change, the rule doesn't hold."],
        sense: "In copper, a small pile of charge is gone in far less than a billionth of a second. That's why the rule works so well in daily life.",
        because: "Right now there's a current in the metal, and a current through a resistance needs an E to drive it.",
      };
    },
  ],
  3: [
    (r) => {
      const far = r.pick(["3 km", "30 km", "300 m"]), when = { "3 km": "10 millionths of a second", "30 km": "100 millionths of a second", "300 m": "a millionth of a second" }[far];
      return {
        question: `Charges and currents in an antenna are changing quickly. You want to know φ and A at a place ${far} away. You can still use the old sums q/(4π ε₀ r) and j V/(4π ε₀ c² r) if you change one thing. What is it?`,
        right: ["Take each charge and current as it was a time r/c ago", `Here that's ${when}, which is how long the news takes to reach you.`],
        wrong: [["Take each charge and current as it is now", "They've changed since then, but you can't know it yet. The news is still on its way.", "at-once"], ["Use r² instead of r, because the fields are spreading out", "The potentials still fade as one over r. That's also part of why radio waves reach so far.", "wrong-power"], ["Nothing, because these sums always hold", "They were found for steady charges and currents. They'd make you feel every change everywhere at once.", "rule-of-rest"]],
        solution: ["The equation for φ has a new term: ∇²φ − (second rate of change of φ)/c² = −ρ/ε₀.", "That term makes every change run outward at the speed c.", "The solution is the old sum, but with each charge taken at the moment the news left it, a time r/c ago.", "The three parts of A obey the same equation, so it works the same way for currents."],
        sense: "If nothing changes, then and now are the same, and you get the old sums back.",
        because: "Think of one charge that gets a single short jerk. The news of it spreads out as a ball that grows at the speed c, and you feel it just when the ball reaches you.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} wants to know how much energy there is in a room while radio waves pass through it, and uses U = ½ × the sum of (ρ φ + j·A). Is that right?`,
        right: ["No, use (ε₀/2)(E² + c² B²) in each cubic meter when fields change", "The other formula was worked out for steady charges and currents. This one always holds."],
        wrong: [["Yes, because the two energy formulas always give the same total", "They do for steady fields. But in the middle of the room, far from all charges, the first one gives zero even though a wave is passing through.", "rule-of-rest"], ["No, because a wave without any charges carries no energy at all", "That's what the old formula says, since it only finds energy where there are charges. But sunlight is a wave without charges, and it warms your hand.", "rule-of-rest"]],
        solution: ["In the empty room ρ and j are zero, so the first formula says there's no energy.", "But a radio picks some up, and sunlight warms your hand. So that formula fails here.", "The energy is in the fields themselves, (ε₀/2) × (E² + c² B²) in each cubic meter.", "For steady fields, adding this up over all space gives the same total as the old formula."],
        sense: "That's one more way in which fields are real. They can hold energy and carry it along, with no charge anywhere near.",
        because: "Follow the energy in sunlight. It left the charges in the Sun up to 8 minutes ago and hasn't reached any charges here yet. It has to be somewhere on the way, and the only thing there is the field.",
      };
    },
    (r) => {
      const k = r.pick([5, 10, 20]), who = r.pick(PEOPLE);
      return {
        question: `${who} holds a small charge next to a long coil, where B is always zero. The current in the coil is turned down steadily to zero, once slowly and once ${k} times as fast. How do the two pushes on the charge compare?`,
        right: [`The fast one is ${k} times as strong and lasts 1/${k} of the time`, "The push is the charge times the rate at which A changes. A drops by the same amount both times, only faster."],
        wrong: [["They're the same, because A drops by the same amount", "The amount is the same, that's true. But E depends on how fast A drops, not on how much.", "slope-for-height"], ["There's no push either time, because B is zero there", "B is zero but A isn't, and while A is changing, it makes an electric field of its own.", "only-where-b-is"], [`The fast one is ${k} times as strong and lasts just as long`, "It is that strong, but A gets to zero sooner, and then the push is over.", "one-part-only"]],
        solution: ["The push on a charge at rest is q E, and here E = −(rate of change of A).", `Both times A goes from the same value to zero. If that takes 1/${k} of the time, the rate is ${k} times as large.`, "As soon as A is zero, it stops changing, and the push ends.", "Force times time is the momentum the charge gets. That's q times the A it started with, the same both times."],
        sense: "It's like braking a car. The harder you brake, the sooner it stops, but it loses the same momentum either way.",
        because: "Once around the coil, E adds up to the rate at which the flux inside drops. The whole flux has to go both times, so doing it in less time takes a stronger field.",
      };
    },
    (r) => {
      const shape = r.pick(["a steep narrow hump", "a wide flat hump", "a hump with two tops"]), what = r.pick(["φ", "A"]);
      return {
        question: `Far from all charges and currents, ${shape} in ${what} travels through empty space and keeps its shape. What can you say about its speed?`,
        right: ["It's the speed of light, whatever the shape", "Without charges, the equation only holds if its two terms cancel, and that fixes the speed."],
        wrong: [["It depends on how hard the charges were shaken", "That decides how high the hump is. The equation fixes how fast it travels, and the only speed in it is c.", "one-part-only"], ["There can't be a hump like that, because no charge is near", "That's how it was with steady charges. With the new term a hump can travel on by itself, long after the charges have come to rest.", "rule-of-rest"], ["There's no limit to it, because a field reaches everywhere", "A steady field does. But a change in it is news, and news travels at the speed c.", "at-once"]],
        solution: ["Out there ρ and j are zero, so ∇²φ − (second rate of change of φ)/c² = 0, and the same goes for each part of A.", "If a hump moves at the speed u and keeps its shape, its rate of change at any place is −u × slope. Do that once more and you get u² × (slope of the slope).", "So (1 − u²/c²) × (slope of the slope) has to be zero everywhere.", "The hump is curved, so the slope of its slope isn't zero everywhere. That leaves only u² = c²."],
        sense: "Light, radio waves and X-rays have very different wavelengths, but in empty space they all travel at the same speed.",
        because: "Some stars orbit each other. When one hides the other, we see its red light and its blue light go out at the same moment, even though both have been on the way for years.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "twist", name: "The twist on a loop",
    spot: "A coil, a needle or a motor sits in a uniform field at some angle, and you're asked for the torque, or for what it can hold.",
    teach: [
      "Hold a wide tray level with both hands. Now push down with your right hand and up with your left, equally hard. The tray doesn't go anywhere, but it tilts. That's what happens to a loop in a uniform field, where one side is pushed one way and the opposite side the other way.",
      "How hard the tray gets twisted depends on how hard you push and how far apart your hands are. For a loop, the push grows with the current, the field and the length of the side, and the distance apart is the width. Length times width is the area, so everything about the loop goes into one number, μ = turns × current × area.",
      "Then there's the angle. Once the tray stands upright, your hands are pushing along it, and it doesn't turn any further. For a loop that happens when μ points along the field. The lever arm is longest when μ is at a right angle to the field, and sin θ takes care of all that.",
      "Let's try it with numbers. With 100 turns, 1 A and 30 cm², μ is 100 × 1 × 0.003 = 0.3 A·m². In 0.4 T the torque is at most 0.12 N·m, which is like hanging 1.2 kg 1 cm from a shaft.",
    ],
    see: {
      demo: { plot: "dipoleturn" },
      guess: "Here μ is 0.8 A·m² and B is 0.8 T. At which angle is the twist strongest, and at which two angles is there none? Make a guess, then follow the twist curve.",
      saw: "The twist is strongest at 90°, where it's 0.64 N·m, and it's zero at 0° and 180°. At 30° it's half of the maximum, because sin 30° is 0.5, and at 150° it's half again.",
    },
    plan: [
      "Find μ. It points along the axis, at right angles to the face of the loop.",
      "Work out μ = turns × current × area, with the area in square meters.",
      "θ is the angle between the field and μ. If you're given the angle of the loop's face, take 90° minus that.",
      "Torque = μ B sin θ, in newton-meters.",
      "If it has to hold something, use torque = force × distance from the shaft.",
    ],
    say: {
      ask: "Why does a uniform magnetic field turn a loop but not pull it away?",
      points: ["The current runs in opposite directions on opposite sides", "So the pushes on them are equal and opposite", "They cancel, so there's no pull on the loop", "But they don't act along the same line, so they twist it"],
      model: "On opposite sides of the loop, the current runs in opposite directions. In a uniform field, that makes the pushes on them equally strong but opposite, so together they don't move the loop anywhere. But they act in different places, one on each side of the middle. It's like turning a steering wheel with two hands. Your pushes cancel, but the wheel still turns.",
    },
    step: "A loop in a field",
    before: { lesson: "magnetostatics", what: "the push of a magnetic field on a wire with a current" },
    make: (r, level) => (level === 1 ? twistOnce : level === 2 ? twistCoil : twistStretch)(r),
  },
  {
    id: "turn-energy", name: "Energy downhill",
    spot: "A needle or a magnet is turned, let go or pulled along, and you're asked where it comes to rest, how much work it takes, or how hard it's pulled.",
    teach: [
      "Think of a marble in a round bowl. It settles where the bowl is lowest, and it doesn't care which height you call zero. For a magnet in a field, the bowl is U = −μ B cos θ. The lowest place is along the field and the highest is against it.",
      "What pushes the marble is the slope, not the height, and in the same way the torque is the slope of the energy. Halfway up, at a right angle, the energy is zero and the slope is steepest. At the very top, against the field, there's no slope at all. But a marble doesn't stay on top of a hill for long.",
      "Suppose μ B = 3 J. Then the energy goes from −3 J along the field, through 0 at a right angle, to +3 J against it. Turning the magnet all the way over costs 6 J, and you get them back when you let go.",
      "Now let's move the magnet instead of turning it. Once it's lined up, its energy is −μ B, which is lower where B is stronger, so it gets pulled toward the stronger field. In a uniform field that energy is the same everywhere, so there's no pull, however strong the field is.",
    ],
    see: {
      demo: { plot: "dipoleturn" },
      guess: "Set μ to 0.8 and B to 0.8. How much work does it take to turn the loop from along the field to against it? Read the energy at both ends. Is it 0.64 J, or more?",
      saw: "It takes 1.28 J, from −0.64 up to +0.64, because zero is only halfway up. Now look at 180°. There's no twist there either, but that's the top of the hill, not the bottom.",
    },
    plan: [
      "Write down U = −μ B cos θ at the start and at the end, with the signs.",
      "Work = U at the end minus U at the start.",
      "Where does it come to rest? Look for the lowest U, not for U = 0 or for zero torque.",
      "How hard is it pulled? Take μ × how much B grows per meter. The size of B itself doesn't matter.",
    ],
    say: {
      ask: "When a needle points against the field, nothing twists it. Why doesn't it stay there?",
      points: ["Its energy is highest there", "Turn it just a little to one side and a torque appears", "That torque turns it farther away, not back", "Along the field, a small turn gets undone"],
      model: "When the needle points exactly against the field, it's like a pencil balanced on its tip. Nothing turns it, but only as long as it's perfectly lined up. The slightest nudge turns it a little, and now there's a torque that turns it even farther, because the energy drops on both sides. Along the field it's the other way around. Any small turn costs energy, and the torque brings the needle back. So that's the only place where it can come to rest.",
    },
    step: "The energy of a turned loop",
    before: { lesson: "conservative-forces", what: "how a force is the slope of an energy" },
    make: (r, level) => (level === 1 ? turnOnce : level === 2 ? turnBetween : turnStretch)(r),
  },
  {
    id: "who-pays", name: "Who pays for the work", concept: true,
    spot: "A magnet lifts, pulls or turns something, or several energies go up at once, and you're asked where the energy comes from.",
    teach: [
      "Think of a train going around a bend. The rail pushes it sideways with a huge force, and the train turns, but the rail doesn't drive the train and it doesn't need any fuel. A magnetic field is like that rail. It always pushes a charge from the side, so it can never make the charge faster.",
      "But a motor does lift loads. Look at a charge in its wire, which moves along the wire and also sideways with it. The first motion gives the push that does the lifting. The second gives a push backward along the wire, and the battery has to work against that. What the battery pays there is exactly what the load gains, and the field only passes it on.",
      "So keep track of the energy. Write down everything that can give or take some, which means the motion, the field and each battery. If two of them gain and nobody loses, you've left someone out.",
      "If there's no battery, the magnet and the iron pay for it themselves. They end up with less energy, like a stone that has fallen, and you have to put it back when you pull them apart.",
    ],
    see: {
      demo: { plot: "cyclotron" },
      guess: "A proton flies at 5 million m/s through a uniform field, which bends its path into a circle. Compare 0.1 tesla with 0.2 tesla on the curve. The push is twice as strong, so what changes? Is it the speed, or something else?",
      saw: "Only the circle changes. Its radius shrinks from 52 cm to 26 cm. The push comes from the side, so a stronger one bends the path more sharply but leaves the speed at 5 million m/s. The proton only gets faster if you move the speed slider yourself. In a real machine, an electric field does that job.",
    },
    plan: [
      "Is it a single charge in a steady magnetic field? Then its speed doesn't change.",
      "Otherwise list everything that can hold or give energy: the motion, the field, every battery and the heat in the wire.",
      "Who gains? Then who loses the same amount?",
      "If the currents are held steady, both batteries pay. Without a battery, the field pays, or the magnet and the iron do.",
    ],
    say: {
      ask: "If a magnetic force does no work, how can an electromagnet lift a car?",
      points: ["The field only pushes each charge from the side", "When the car moves up, a voltage appears that works against the current", "The power supply has to overcome it to keep the current steady", "So the energy comes from the supply, and the field only passes it on"],
      model: "The field takes energy from one place and hands it over in another, like a ramp that turns your forward push into a lift. While the car goes up, a voltage appears in the coil that works against the current. The power supply has to push harder to keep the current going, and that costs exactly as much energy as the car gains. So it's really the power station that lifts the car, and the magnetic field is only the tool.",
    },
    step: "A puzzle about work",
    before: { lesson: "work", what: "why only a push along the motion does work" },
    make: (r, level) => (level > 1 && r.chance(0.4) ? theBooks(r, level) : fromCases(payers)(r, level)),
  },
  {
    id: "current-times-flux", name: "Current times flux",
    spot: "You're given a current and a flux and asked for the energy, or for the energy of a coil after its current has changed, or for a force that comes from it.",
    teach: [
      "Imagine filling a tank with buckets of water that you lift up to the water level. The first bucket costs almost nothing. The last one has to go up the full height, and on average you lift each bucket halfway. Building up a current in a coil is like that. The more flux there already is, the more each extra bit of current costs, so U = ½ × current × flux.",
      "If the field belongs to someone else, it's at full height from the beginning. Then there's no ½, and energy = current × flux of the other field.",
      "So where does A come in? The flux through a loop is the sum of A around it, so current × flux is the same as current × the sum of A along the wire. The flux is in the empty middle, but A is right where the current runs. For all the currents in the world together, that gives U = ½ × the sum of j·A.",
      "You can get forces from this too. Move something a little while the currents are held steady. If current × flux grows by 5 J per meter in that direction, it gets pulled that way with 5 N.",
    ],
    see: {
      demo: { plot: "selfenergy" },
      guess: "This is the same idea with charges. A ball sits in its own field, with U = ½ × charge × its own voltage. Look at the energy at radius 1, then double the charge from 1 to 2. Does the energy double?",
      saw: "It goes from 0.5 to 2, which is four times as much. The charge is twice as large, and so is the voltage it makes. A coil does the same. Twice the current makes twice the flux, so ½ × current × flux becomes four times as large.",
    },
    plan: [
      "Whose field makes the flux? If it's the coil's own, use a ½. If it's another magnet's, don't.",
      "Flux = the part of B that goes straight through × the area in square meters, once for each turn.",
      "Multiply by the current.",
      "If the current changes, its own flux changes with it, so the energy goes with the square.",
      "For a force, ask how much current × flux grows per meter.",
    ],
    say: {
      ask: "Why is there a ½ in the energy of a coil in its own field?",
      points: ["The current builds up from zero", "The flux it makes grows along with it", "At first, raising the current costs nothing, and at the end it costs the full amount", "On average that's half of it"],
      model: "The coil makes the field itself while the current grows. At the start there's no flux, so raising the current costs nothing. The more current there is, the more flux there is, and the harder it gets, and only the last bit costs the full amount. On average it's half, so the energy is half of current times flux. If a big magnet nearby made the field, all of it would be there from the beginning, and there wouldn't be a ½.",
    },
    step: "Energy written with A",
    before: { lesson: "electric-energy", what: "the energy of charges, ½ × the sum of ρ φ, and why each pair must count once" },
    make: (r, level) => (level === 1 ? ownOnce : level === 2 ? fluxLevelTwo : fluxStretch)(r),
  },
  {
    id: "stripe-shift", name: "How far the stripes move",
    spot: "The question gives you a flux in tesla-square meters, h/q, a phase or a number of stripes.",
    teach: [
      "Two friends walk from the same house to the same station along different streets, each carrying a watch. Suppose every watch runs a little fast on one street and a little slow on the other. By the time they get to the station, their watches don't agree anymore. That's all A does to an electron. Along one path it turns the arrow forward, and along the other it turns it backward.",
      "How far apart are they in the end? Only the whole round trip counts, out along one path and back along the other. That's the sum of A around the loop, and so it's the flux between the two paths.",
      "It's easiest to count full turns. A flux of h/q, 4.14 × 10⁻¹⁵ T·m², makes one full turn, and that puts each stripe where its neighbor was. So the number of units of flux is the number of stripes. Half a unit is half a turn, so bright and dark trade places.",
      "This even works for an ordinary push. If you put a strip of field across both paths, the shift comes out as an angle q B w/p, which is just what the force q v B gives.",
    ],
    see: {
      demo: { plot: "abshift" },
      guess: "Set the flux to 0.5. What will you find at place 0, where the brightest stripe was? Then set it to 1. Will the picture look any different from the one with the coil off?",
      saw: "At 0.5, place 0 is dark, and the bright stripes are where the dark ones were. At 1 the two curves lie on top of each other again, because every stripe has moved to where the next one was. The outline hasn't moved at all.",
    },
    plan: [
      "Find the flux between the two paths, which is the field × the area of the coil in square meters.",
      "Divide by h/q = 4.14 × 10⁻¹⁵. That gives you the number of full turns, and of stripes.",
      "If you need an angle, multiply by 360 for degrees or by 2π for radians.",
      "Whole turns don't show in the picture. You only see what's left over.",
      "If you need a distance, one stripe is λ/d times the distance to the screen.",
    ],
    say: {
      ask: "Why do you get the old picture back with exactly one unit of flux?",
      points: ["The flux turns one path's arrow compared with the other's", "One unit h/q makes exactly one full turn", "After a full turn, an arrow points the way it did before", "So the two arrows add up just as they did without the flux"],
      model: "What you see on the screen depends on the angle between the two arrows. The flux in the coil turns one of them compared with the other, and one unit is just enough for a full turn. But an arrow that has gone all the way around points in its old direction again. So everywhere on the screen the two arrows add up to the same as before, and you can't tell the difference.",
    },
    step: "Only the difference counts",
    before: { lesson: "quantum-behavior", what: "how the arrows of two paths add up to stripes" },
    make: (r, level) => (level === 1 ? shiftOnce : level === 2 ? shiftLikeLesson : shiftStretch)(r),
  },
  {
    id: "not-there", name: "Feeling a field that is elsewhere", concept: true,
    spot: "Electrons pass a hidden coil without touching its field, and you're asked what happens and what that means.",
    teach: [
      "Two boats leave a harbor and go around an island, one on each side, and meet again behind it. Nobody ever sets foot on the island. But if they compare how far each of them has gone, they learn something about its shape. Going around something can tell you about what's inside.",
      "Electron waves are like that. With a ball, you'd ask what's pushing it right where it is. Past a hidden coil nothing is, so a ball would fly on as if the coil weren't there. But for an electron wave, the question is how far its arrow gets turned along the path. The rule for that has A in it, and A circles all around the coil.",
      "So the stripes move, even though no electron ever meets the field. You can explain that with the flux of B, but then you have to accept that a field over there acts on an electron over here. Or you can explain it with A, which is right where the electron is. But you can't measure A at one point, only its sum around a loop.",
      "What doesn't change tells you just as much. The outline of the pattern stays put, because there's no force. And the stripes stay clear, because the extra phase is the same for every electron.",
    ],
    see: {
      demo: { plot: "abshift" },
      guess: "Raise the flux slowly from 0 to 1. Watch the stripes, and watch the wide outline they fill. Will both of them move? And will the bright stripes lose any of their height?",
      saw: "Only the stripes slide. The outline stays, and wherever a bright stripe is, it still reaches all the way up to it. And the readout says the whole time that the field on the electrons' paths is 0.",
    },
    plan: [
      "Is there flux between the two paths? That's what decides.",
      "Does the particle have a charge? If it doesn't, nothing happens.",
      "The stripes slide, the arrows keep their length, and the outline stays.",
      "Watch out for the word force. The rule for waves doesn't have one.",
    ],
    say: {
      ask: "How can a coil change what electrons do if they never touch its field?",
      points: ["For waves, what matters isn't what pushes but how far the arrows turn", "A turns them, and there is A outside the coil", "On one side of the coil it points along with the electrons, on the other side against them", "So the two arrows meet at a different angle, and the stripes move"],
      model: "Nothing pushes the electrons, and if they were little balls, nothing would happen. But they move like waves, and each path to the screen has an arrow that turns along the way. There's no magnetic field around the coil, but there is A. On one side it points along with the electrons and on the other side against them, so the two arrows get turned by different angles. That means they agree in different places than before, and that's where the bright stripes are now.",
    },
    step: "An experiment",
    before: { lesson: "quantum-behavior", what: "electrons behind two slits, and the arrow that belongs to each path" },
    make: fromCases(hidden),
  },
  {
    id: "when-it-changes", name: "What still holds when things change", concept: true,
    spot: "Something is suddenly shaken, switched on or taken away, and you're asked which rule you can use, or when something arrives.",
    teach: [
      "Drop a stone into a pond. A duck far out sits still for a while, until the ripple reaches it. If you want to know what the water under the duck is doing now, you have to know what the stone did some time ago. Fields are like that pond, and in them a change runs outward at the speed of light.",
      "Coulomb's law forgets about the ripple. It talks as if the duck knew right away, and that only works if nothing has changed for a while. For moving charges, use the same sums for the potentials, but take each charge as it was a time r/c ago.",
      "There's one new thing too. A changing A makes an electric field of its own: E = −∇φ − (rate of change of A). If A drops from 0.0004 T·m to zero in 0.01 seconds, that makes 0.04 volts per meter, even with no charge anywhere near.",
      "Some rules never fail. They're the push q (E + v × B), ∇·E = ρ/ε₀, ∇·B = 0, B = ∇ × A, and the energy (ε₀/2)(E² + c² B²) in each cubic meter. Each of them is about one place at one moment.",
    ],
    see: {
      demo: { plot: "fluxturn" },
      guess: "This graph was drawn for a coil that turns in a field. You'd get the same two curves if the coil stood still and the field through it swung up and down, so read it that way here. Then the flux is the sum of A once around the wire, and the voltage is the sum of E. When is the voltage largest, when the flux is largest or when it's just going through zero?",
      saw: "It's largest when the flux goes through zero, because that's where the flux changes fastest. At the peak of the flux, the voltage is zero. Now go from 10 swings a second to 20. The flux doesn't get any larger, but the highest voltage goes from 1.26 to 2.51 volts. What counts is how fast A changes, not how large it is.",
    },
    plan: [
      "Is anything changing? If not, all the old rules hold.",
      "If so, does the rule connect two faraway places at the same moment? Then it needs the delay r/c.",
      "Is A changing here? Then E gets an extra part, minus the rate of change of A.",
      "For the energy, use the fields themselves, not the charges and currents.",
    ],
    say: {
      ask: "Why isn't Coulomb's law quite right for a charge that's being shaken?",
      points: ["It uses the distance as it is now", "But a change in the field travels at the speed of light", "Far away, the field is still the old one", "So you have to use the charge as it was a time r/c ago"],
      model: "Coulomb's law tells you how strong the field is if you know where the charge is now. But if I'm far away, the field where I am can't know that yet, because the news travels at the speed of light. Until it arrives, my field is still the old one. So for a shaken charge I have to use the place where it was when the news left. For a charge at rest that makes no difference, so there the law is right.",
    },
    step: "What holds only when nothing changes",
    before: { lesson: "electromagnetism", what: "how a changing magnetic flux makes an electric field that circulates around it" },
    make: (r, level) => (r.chance([0.35, 0.6, 0.65][level - 1]) ? newsNumber(r, level) : fromCases(change)(r, level)),
  },
];

export const coach: LessonCoach = {
  lesson: "vector-potential", mistakes, ideas,
  questions: {
    // A motor coil has 50 turns, each 4 cm by 5 cm.
    "1jpqsf8": {
      idea: "twist", level: 1,
      typed: [
        { value: 6, why: "You divided the square centimeters by 100, but there are 10,000 of them in a square meter.", mistake: "raw-number", work: ["4 × 5 / 100 = 0.2 m²", "50 × 2 × 0.2 × 0.3 = 6"] },
        { value: 0.0012, why: "That's the torque on a single turn, and all 50 of them get twisted.", mistake: "one-part-only", work: ["2 × 0.002 × 0.3 = 0.0012"] },
        { value: 0.2, why: "0.2 is the magnetic moment, in A·m². Multiply it by the field to get the torque.", mistake: "stopped-early", work: ["50 × 2 × 0.002 = 0.2"] },
        { value: 0, why: "The axis is at a right angle to the field, so θ is 90°, not 0°. The field runs along the face of the coil, and that's where the torque is strongest.", mistake: "plane-for-axis", work: ["sin 0° = 0"] },
        { value: 0.03, why: "You left out the current. The coil carries 2 amperes, and twice the current gives twice the torque.", mistake: "one-part-only", work: ["50 × 0.002 × 0.3 = 0.03"] },
      ],
      solution: ["Area of one turn: 0.04 × 0.05 = 0.002 m².", "Magnetic moment: turns × current × area = 50 × 2 × 0.002 = 0.2 A·m². It points along the axis of the coil.", "The axis is at a right angle to the field, so sin θ = 1 and the torque is as strong as it can be.", "Torque = μ B = 0.2 × 0.3 = 0.06 N·m."],
      sense: "You can check this with the pushes. Each long side feels 50 × 2 × 0.05 × 0.3 = 1.5 N, 0.02 m from the middle. The two of them together make 2 × 1.5 × 0.02 = 0.06 N·m.",
    },
    // A free compass needle is swinging, slowly losing energy to friction.
    "3zl9ma": {
      idea: "turn-energy", level: 1, options: [{ mistake: "zero-is-lowest", work: ["U = −μ B cos 90° = 0, and nothing can be lower than zero."] }, null, { mistake: "slope-for-height", work: ["sin 0° = 0 and sin 180° = 0, so it can rest in either position."] }],
      solution: ["Friction takes away energy with every swing, until the needle has the lowest energy it can have.", "U = −μ B cos θ. That's 0 at a right angle, −μ B along the field and +μ B against it, so it's lowest along the field.", "There's no torque when it points against the field either, but there the energy drops on both sides. The slightest nudge makes the needle swing all the way around."],
      sense: "That's what every compass does. It swings back and forth around north, less and less, and then stays there.",
    },
    // Does a steady magnetic field do work on a moving charge?
    pliybe: {
      idea: "who-pays", level: 1, options: [null, { mistake: "field-does-work" }, { mistake: "field-does-work", work: ["Only then is there a force, and a force does work."] }],
      solution: ["The magnetic push is q v × B, which is always at right angles to v.", "Only a push along the motion does work, and no part of this push points that way.", "So the energy of motion stays the same. However strong the field is, it can turn the charge but never make it faster or slower."],
      sense: "A charge moving at right angles to a steady, uniform field goes around in a circle, and its speed stays the same as long as nothing else acts on it.",
    },
    // A loop with a steady current swings into line with a big magnet's field.
    "1qik38c": {
      idea: "who-pays", level: 3, options: [{ mistake: "uncounted-payer" }, { mistake: "uncounted-payer", work: ["The motion gains energy, so the field must lose some, because nobody else is there."] }, null],
      solution: ["List everything that can hold or give energy. There's the motion, the field, the loop's battery and the magnet's battery.", "Say the motion gains 1 J. Then the field gains 1 J too, because the true energy +μ B cos θ grows as the loop lines up.", "While the loop turns, the flux through both circuits changes, and that works against the currents. To hold them steady, each battery has to supply 1 J extra.", "So 2 J come in from the batteries, 1 J goes to the motion and 1 J to the field, and everything adds up."],
      sense: "Without the batteries, the currents would drop a little, and the field would pay for the motion by itself.",
    },
    // A coil carries 4 amperes. Its own field gives a total flux of 0.5
    "5lh4wg": {
      idea: "current-times-flux", level: 1,
      typed: [
        { value: 2, why: "You left out the ½. The coil makes this field itself, and while the current was building up, the flux was only half as large on average.", mistake: "forgot-half", work: ["4 × 0.5 = 2 J"] },
        { value: 4, why: "You squared the current. But in ½ × current × flux it's only there once, because the other factor of current is hidden in the flux.", mistake: "wrong-power", work: ["½ × 4² × 0.5 = 4"] },
        { value: 8, why: "You divided by the flux, but more flux means more energy, not less.", mistake: "upside-down", work: ["4 / 0.5 = 8"] },
        { value: 0.25, why: "You left out the current. This would be the energy for 1 ampere, and there are 4.", mistake: "one-part-only", work: ["½ × 0.5 = 0.25"] },
      ],
      solution: ["For all currents together, U = ½ × the sum of j·A. For a single circuit that's ½ × current × the flux of its own field.", "½ × 4 × 0.5 = 1 J."],
      sense: "That's about the work it takes to lift an apple by one meter. If you break the circuit, this energy jumps across the switch as a spark.",
    },
    // You turn on the hidden coil. What do the stripes do?
    r4wj0c: {
      idea: "not-there", level: 1, options: [{ mistake: "only-where-b-is" }, null, { mistake: "phase-is-not-length" }],
      solution: ["Along each path, the electron's arrow is turned by (q/ħ) × the sum of A along that path.", "A circles around the coil, so it points along with the electrons on one side and against them on the other. That turns the two arrows by different angles.", "Now they agree in different places on the screen than before, and that's where the bright stripes are.", "The difference is the same for every electron, so all the stripes move together by the same amount."],
      sense: "That's what the rule for the phase says, and experiments have confirmed it many times since 1960.",
    },
    // You set the flux in the coil to exactly half a unit, h/(2q).
    "130b5tl": {
      idea: "stripe-shift", level: 2, options: [null, { mistake: "phase-is-not-length" }, { mistake: "turns-and-angles", work: ["h/(2q) is a whole turn"] }],
      solution: ["A flux of h/q turns one path's arrow once all the way around compared with the other's.", "Half of that, h/(2q), makes half a turn, or 180°.", "Arrows that pointed the same way now point in opposite directions and cancel. Arrows that used to cancel now help each other.", "So bright and dark trade places."],
      sense: "The pattern has moved by half a stripe, which takes each bright stripe to the middle of the dark gap next to it.",
    },
    // A very thin coil has a cross-section of 0.8 millionths of a square millimeter
    "1u0d7s": {
      idea: "stripe-shift", level: 2,
      typed: [
        { value: 0.824, why: "You used ħ/q instead of h/q. That only turns the arrow by one radian, but a stripe takes a full turn.", mistake: "turns-and-angles", work: ["4.14 × 10⁻¹⁵ / 6.28 = 6.59 × 10⁻¹⁶", "6.59 × 10⁻¹⁶ / (8 × 10⁻¹³) = 8.24 × 10⁻⁴ T"] },
        { value: 2.59, why: "You used half a unit, h/(2q), which only moves the pattern by half a stripe.", mistake: "turns-and-angles", work: ["2.07 × 10⁻¹⁵ / (8 × 10⁻¹³) = 0.00259 T"] },
        { value: 0.00517, why: "That's the field in tesla, but the question asks for millitesla.", mistake: "raw-number", work: ["4.14 × 10⁻¹⁵ / (8 × 10⁻¹³) = 0.00517 T"] },
        { value: 193, why: "You divided the wrong way around. Flux is field times area, so the field is flux divided by area.", mistake: "upside-down", work: ["8 × 10⁻¹³ / (4.14 × 10⁻¹⁵) = 193"] },
      ],
      solution: ["One stripe takes one unit of flux, h/q = 4.14 × 10⁻¹⁵ T·m².", "Flux is field × area, so the field is flux / area.", "4.14 / 8 = 0.5175, and 10⁻¹⁵ / 10⁻¹³ = 10⁻². Together that's 0.005175 T, or 5.17 millitesla."],
      sense: "It's a weak field in a very thin coil, and it still moves the whole pattern by a full stripe. Electron waves are extremely sensitive to flux.",
    },
    // Someone wants to explain the shift of the stripes using only B.
    s3rrhf: {
      idea: "not-there", level: 3, options: [{ mistake: "only-where-b-is", work: ["B is large inside the coil, so that must be enough."] }, null, { mistake: "only-where-b-is", work: ["If B does it, the electrons must have met B somewhere."] }],
      solution: ["The shift is (q/ħ) × the flux of B between the two paths. So there is a formula with only B in it, and it gives the right number.", "But this B is inside the coil, and the electrons are outside. Wherever they go, B is zero.", "So anyone who uses only B has to accept that a field in one place acts on an electron in another.", "With A, the cause is right where the electron is. The catch is that you can't measure A at a single point, only its sum around a loop."],
      sense: "Physicists still discuss what this says about nature. But everyone agrees on the numbers and on what the screen shows.",
    },
    // A charge is suddenly shaken. Which rule still gives the right answer at every moment?
    khft1v: {
      idea: "when-it-changes", level: 1, options: [null, { mistake: "at-once" }, { mistake: "rule-of-rest" }],
      solution: ["For each rule, ask what it's about.", "F = q (E + v × B) is about one charge and the fields right where it is at this moment. No news has to travel, so it always holds.", "Coulomb's law connects two faraway places at the same moment. But the news of the shaking needs a time r/c to arrive, and until then the law is wrong.", "E as the slope of the voltage leaves out what a changing A adds, and when a charge is shaken, A does change."],
      sense: "You can always trust the force law, but it isn't enough by itself. You still have to find out what E and B are at that place and moment.",
    },
  },
};
