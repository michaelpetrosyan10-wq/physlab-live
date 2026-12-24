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
    id: "plane-for-axis", habit: "reading", name: "Took the flat of the loop for its axis",
    thinking: "What you see of a loop is its flat side, so an angle “of the loop” sounds like the angle of that side. But the θ in the formula belongs to the arrow μ, and that stands straight up from the flat side.",
    why: [
      "Hold a plate in front of you and stick a pencil upright on its middle. The pencil is μ. Lay the plate flat on the table: its face lies level, and the pencil points up. The two are always a quarter turn apart.",
      "Test it with the pushes. When the field lies in the plane of the loop, the two sides are pushed opposite ways with the full lever between them. That is the strongest twist. In the formula it must be θ = 90°, and not 0°.",
    ],
    fix: "Draw the loop from the side as a short line, and put the arrow μ on it at a right angle. Then measure from the arrow to the field.",
    always: "The angle runs from the field to the arrow, never to the flat side.",
  },
  {
    id: "slope-for-height", habit: "change", name: "Mixed up height and slope",
    thinking: "Twist and energy, pull and field, belong together so closely that one is easily taken for the other. Where one is large, the other seems to be large too, and where one is zero, all seems quiet.",
    why: [
      "Think of a hill. At the top it is highest, and there it does not slope at all. Halfway down the slope is steepest, and the height is nothing special. The energy of a loop is the height, and its twist is the slope.",
      "The same with the pull. In the middle of a large even field a magnet feels a strong B and no pull whatever. Near a small magnet B is weaker but changes from one centimeter to the next, and there the pull is felt.",
    ],
    fix: "Say which of the two you want. Energy goes with cos θ and with B itself. Twist goes with sin θ, and pull goes with how fast B grows. In the same way E asks how fast A changes, and not how large it is.",
    always: "Energy is the height. Twist and pull are the slope.",
  },
  {
    id: "zero-is-lowest", habit: "names", name: "Took zero for the lowest",
    thinking: "Zero energy sounds like no energy, and less than nothing seems impossible. So the place with zero looks like the place where things come to rest.",
    why: [
      "The surface of the sea is called height zero, and still a stone sinks below it. Where you put the zero is a choice. For the loop it was put at a right angle, because then the formula is short.",
      "Hold a compass needle at a right angle to the field and let go. It does not stay there. It swings toward the field, so there it must come to something lower than zero.",
    ],
    fix: "Compare two energies, never one with nothing. The lower number wins, and −3 is lower than 0.",
    always: "Zero is only a mark. Look for the lowest number, minus and all.",
  },
  {
    id: "field-does-work", habit: "everyday", name: "Mixed up who does the work",
    thinking: "A magnet snaps a nail out of your hand and lifts cars, so something clearly does work there. And then you read that a magnetic field does no work on a charge. Both are true, but they are hard to hold together, and one of the two won.",
    why: [
      "Look at one charge. The push q v × B is always at a right angle to the way it moves. A push from the side turns you but does not make you faster, just as a rail guides a train around a bend without driving it.",
      "When a wire is pushed sideways, its charges move sideways too, and that gives a second push, backward along the wire. The battery must work against it, and it costs just as much as the wire gains. The field only hands the energy on.",
    ],
    fix: "Ask who loses energy: the battery, the hand that pulls, or the magnet and the iron that settle into a lower state. The field between them takes nothing and gives nothing to a charge.",
    always: "Magnetic pushes turn charges. Look elsewhere for who pays.",
  },
  {
    id: "uncounted-payer", habit: "part", name: "Left somebody out of the books",
    thinking: "Two things gained energy, or one gained and nobody seems to have lost. You looked at the loop and the field, because they are in the picture. The batteries sit outside of it and are easy to forget.",
    why: [
      "Keep books for a loop that is drawn into a field while its current is held steady. The motion gains 1 joule, and the energy in the field grows by 1 joule. If you stop there, 2 joules came from nowhere.",
      "But holding a current steady costs something while the flux changes. Each of the two batteries gives 1 joule more than it would have given otherwise. Two in, two out. The books are right as soon as everyone is in them.",
    ],
    fix: "Write a list of everything that can hold or give energy: motion, field, the battery of the loop, the battery of the magnet. Then add up.",
    always: "If energy seems to appear, look for the one you did not count.",
  },
  {
    id: "only-where-b-is", habit: "cause", name: "No field here, so nothing happens here",
    thinking: "A force needs a field at the place of the charge. So if B is zero all along the way, nothing can act, and nothing can change. For balls and planets that is right.",
    why: [
      "It has been tried. In 1986 a tiny ring magnet was wrapped in a superconductor, so that no field could get out and no electron could get in. The stripes of the electrons that flew past still moved.",
      "The rule for electron waves does not contain a force at all. It asks for the sum of A along the way, and A is there, outside the coil, on both sides of it. The two ways around the coil turn the arrows by different angles.",
    ],
    fix: "For electron waves ask what the two ways enclose. The flux between them decides, even if no electron ever touches it.",
    always: "For electron waves, ask what lies between the two ways.",
  },
  {
    id: "phase-is-not-length", habit: "picture", name: "Let the phase make the arrow shorter",
    thinking: "Something acts on the electrons, so it seems that it should weaken them, or blur the picture, or bring fewer of them to the screen.",
    why: [
      "Take the two hands of a clock, turn one of them by an hour, and measure them again. Both are as long as before. An extra phase does only that: it turns an arrow.",
      "What changes is where the two arrows agree. At the old bright places they now disagree a little, and a bit to the side they agree fully. So the stripes are as clear as before, but in a new place.",
    ],
    fix: "Keep two questions apart: how long are the arrows, and which way do they point? A changes only the second.",
    always: "Phase turns arrows. It never makes them longer or shorter.",
  },
  {
    id: "turns-and-angles", habit: "units", name: "Mixed up turns and angles",
    thinking: "Two constants look almost alike, h and ħ, and a full turn can be written as 1, as 360 degrees or as 2π. It is easy to take one of them where another is meant, or a half turn for a whole one.",
    why: [
      "A phase of one full turn brings the arrow back to where it was, and the picture looks as before. Half a turn puts it opposite, and bright becomes dark. A quarter is something in between.",
      "The rule (q/ħ) × flux gives the angle in radians, where a full turn is 6.28. Counting in turns is easier: flux divided by h/q. Both say the same, because h is 2π times ħ.",
    ],
    fix: "Count in full turns first. How many units of h/q is the flux? Then one unit is one stripe, 360 degrees, or 2π.",
    always: "Flux divided by h/q: that many turns, that many stripes.",
  },
  {
    id: "at-once", habit: "everyday", name: "Let the news arrive at once",
    thinking: "Flip a switch and the lamp is on. In daily life light and electric fields are so quick that nobody ever sees them on their way. So a change here seems to be a change everywhere.",
    why: [
      "Look at the Sun. What you see left it 8 minutes ago. If it went dark now, you would read on in full daylight for those 8 minutes.",
      "Even at home you can notice it. A telephone call by way of a satellite 36,000 km up has a short pause in it before the other person answers. The news goes up and down again, and that takes a quarter of a second each way.",
    ],
    fix: "Divide the distance by the speed of light. What you find here now is what was over there that long ago.",
    always: "Distance over c: that is how old the news is.",
  },
  {
    id: "rule-of-rest", habit: "limits", name: "Used a rule that holds only at rest",
    thinking: "Coulomb's law, and E as the slope of the voltage, were right in every lesson so far. So they look like laws for always. But all those lessons had one thing in common: nothing changed.",
    why: [
      "Lay a ring of wire around a coil and switch the coil on. A current runs in the ring, so there is an E that pushes it around in a circle. No landscape has a slope that goes downhill all the way around and back to the start.",
      "While A changes, it makes an E of its own. Every transformer lives on that. If E were only the slope of a voltage, no transformer could work.",
    ],
    fix: "Before you use a rule, ask: does it need everything to be steady? The force law, ∇·B = 0, ∇·E = ρ/ε₀ and B = ∇ × A never do.",
    always: "Something changes? Then check which rules may still be used.",
  },
  {
    id: "forgot-half", habit: "part", name: "Lost the half, or put one too many",
    thinking: "There are two rules that look nearly alike: I times flux for a loop in the field of something else, and ½ I times flux for a circuit in its own field. The half is easy to drop, or to carry over.",
    why: [
      "Build up the current of a coil slowly from zero. At the start there is no flux, and pushing the current up costs nothing. At the end the flux is full. On the average it is half. That is where the ½ comes from.",
      "If the field belongs to another magnet, it is there from the beginning with its full size, and nothing has to be averaged. In the great sum ½ × j·A the half has another job: there every pair is counted twice, as when you ask each guest at a party how many hands were shaken.",
    ],
    fix: "Ask whose field it is. Its own: ½ I × flux. Somebody else's: I × flux, once for the pair.",
    always: "Own flux takes a half. Another's flux takes none.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Took the wrong power",
    thinking: "Twice as much of one thing, twice as much of the other: that is so often true that it comes first to mind. And after a few squares, everything looks like a square.",
    why: [
      "The flux through a round coil goes with its area. Make the radius twice as large, and four times as much field fits in.",
      "The energy of a coil is ½ I × flux, and its own flux grows with its own current. So twice the current means twice the flux as well, and four times the energy.",
    ],
    fix: "Write down everything that changes when you change the one thing. Then multiply all the factors.",
    always: "When you double one thing, ask what else doubles with it.",
  },
  {
    id: "raw-number", habit: "units", name: "Put a number in as it stood",
    thinking: "The number was there, so it went in, or came out, just as it stood. But a question uses handy units, such as centimeters, millitesla or grams, and the formulas want meters, tesla and kilograms.",
    why: [
      "A square of 1 cm has sides of a hundredth of a meter, so its area is a hundredth of a hundredth: one ten-thousandth of a square meter. If you divide by 100 only, your coil has become 100 times too large.",
      "The result gives it away. A motor coil as large as your palm that twists with 600 N·m would be stronger than the engine of most cars.",
    ],
    fix: "Rewrite every number before you begin: meters, square meters, tesla, kilograms. For areas, change the sides first and multiply then. At the end, look at the unit beside the box.",
    always: "Change the units first, then calculate.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stood out, and you worked with that. Something else counts too and is easy to miss: the other turns, the angle, the second side, the time.",
    why: [
      "In a motor coil of 50 turns the field twists every one of them. Leave out the turns, and you have a motor that could not even turn itself.",
      "Every number in a formula is there because something would change without it. Try it in your mind: switch this one thing off, and see whether your result would notice.",
    ],
    fix: "Go through the question once more and put a mark at every number that you used. Those without a mark need a reason.",
    always: "Count every number in the question. Why did you leave one out?",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is true, and you need it. But it belongs to the start or the middle of the way. It feels like the answer because it stands right there, or because it took some work to get.",
    why: [
      "The units show it. Current times area is a magnetic moment, in ampere square meters. That is no twist yet, for a twist is in newton meters.",
      "Ask whether your number could be the answer. The same coil has the same moment in a strong field and in none at all. So the moment alone cannot tell you how hard it turns.",
    ],
    fix: "Say what your number is, with its unit, and compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Did one step the wrong way around",
    thinking: "You had the right numbers and the right idea. Then one of them was multiplied where it should divide, or a sign was turned, or a 2 got lost. It happens to everyone.",
    why: [
      "A test takes five seconds. Make one number huge and ask what must happen. A wider coil with the same flux must have a weaker field. If your sum says a stronger one, something stands on the wrong side of the line.",
      "The units tell as well. Flux is field times area. If you want a field and get tesla times m⁴, you multiplied by the area instead of dividing.",
    ],
    fix: "Before you trust a result, ask in words: more of this gives more or less of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
];

/* ---------- 1. The twist on a loop ---------- */

function twistOnce(r: Random): Made | null {
  const deg = r.pick([20, 30, 40, 45, 50, 60, 70, 90]), s = Math.sin(deg * RAD);
  if (r.chance(0.6)) {
    const mu = r.pick([0.02, 0.05, 0.1, 0.2, 0.4, 0.5, 0.8, 1.2, 2]), B = r.pick([0.05, 0.1, 0.2, 0.3, 0.5, 0.8]), T = mu * B * s, what = r.pick(["A small coil", "A small bar magnet", "A loop of wire", "A strong little magnet"]);
    return either(r, {
      question: `${what} with a magnetic moment of ${mu} A·m² sits in a field of ${B} T. Its arrow makes ${deg === 90 ? "a right angle" : `an angle of ${deg}°`} with the field. How strong is the twist on it?`,
      right: { value: T, why: `The twist is μ B sin θ = ${mu} × ${B}${deg === 90 ? "" : ` × ${num(s)}`} = ${num(T)} N·m.` },
      wrong: [
        ...(deg === 90 ? [{ value: 0, why: "You used the cosine. At a right angle it is zero, but there the twist is strongest. It goes with the sine.", mistake: "slope-for-height", work: [`${mu} × ${B} × cos 90° = 0`] }] : [
          { value: mu * B * Math.cos(deg * RAD), why: "The cosine belongs to the energy. The twist goes with the sine: it is zero when the arrow lies along the field.", mistake: "slope-for-height", work: [`${mu} × ${B} × ${num(Math.cos(deg * RAD))} = ${num(mu * B * Math.cos(deg * RAD))}`] },
          { value: mu * B, why: `That is the strongest twist, at a right angle. At ${deg}° it is less.`, mistake: "one-part-only", work: [`${mu} × ${B} = ${num(mu * B)}`] }]),
        { value: mu / B, why: "You divided by the field. A stronger field must twist harder.", mistake: "upside-down", work: [`${mu} / ${B} = ${num(mu / B)}`] },
        { value: B * s, why: "The moment of the loop is missing. A loop with more current or more area is twisted harder.", mistake: "one-part-only", work: [`${B}${deg === 90 ? "" : ` × ${num(s)}`} = ${num(B * s)}`] },
      ],
      typed: { unit: "N·m", hint: "Torque = μ B sin θ, where θ is the angle between the arrow of the loop and the field." },
      solution: ["The field pushes the two sides of a loop opposite ways, and that twists it. All together this gives μ B sin θ.", deg === 90 ? "At a right angle sin θ = 1, and the twist is as strong as it can be." : `Here θ = ${deg}°, and sin ${deg}° = ${num(s)}.`, `${mu} × ${B}${deg === 90 ? "" : ` × ${num(s)}`} = ${num(T)} N·m.`],
      sense: `${T < 0.02 ? "A light twist, as from a small weight a few centimeters out" : `It is like a weight of ${num((T / g / 0.1) * 1000, 2)} g that hangs 10 cm from the shaft`}. The twist tries to bring the arrow into line with the field.`,
      proof: () => twistOfSides(mu / 0.02, 0.1, 0.2, B, deg),
    });
  }
  const N = r.pick([1, 20, 50, 100, 200]), S = r.pick([4, 6, 10, 12, 20, 25, 30, 50]), I = r.pick([0.2, 0.5, 1.5, 2, 3, 5]), B = r.pick([0.1, 0.2, 0.4, 0.5]), T = N * I * S * 1e-4 * B;
  if (T < 5e-5) return null;
  return either(r, {
    question: `${N === 1 ? "A single loop of wire" : `A coil of ${N} turns`} encloses ${S} square centimeters and carries ${amps(I)}. It can turn in a field of ${B} T. How strong is the twist on it when it is strongest?`,
    right: { value: T, why: `The moment is ${N === 1 ? "" : `${N} × `}${I} × ${num(S / 1e4)} = ${num(N * I * S * 1e-4)} A·m². At a right angle the twist is this times ${B} T: ${num(T)} N·m.` },
    wrong: [
      { value: T * 100, why: "You divided the square centimeters by 100. A square meter has 10,000 of them.", mistake: "raw-number", work: [`${S} / 100 = ${num(S / 100)} m²`, `${N === 1 ? "" : `${N} × `}${I} × ${num(S / 100)} × ${B} = ${num(T * 100)}`] },
      { value: T / B, why: "That is the magnetic moment, in A·m². Multiply it by the field to get the twist.", mistake: "stopped-early", work: [`${N === 1 ? "" : `${N} × `}${I} × ${num(S / 1e4)} = ${num(T / B)}`] },
      ...(N > 1 ? [{ value: T / N, why: `That is the twist on one turn. All ${N} are twisted alike.`, mistake: "one-part-only", work: [`${I} × ${num(S / 1e4)} × ${B} = ${num(T / N)}`] }] : []),
      { value: 0, why: "The twist is zero when the arrow of the loop lies along the field. The question asks for the strongest one, at a right angle.", mistake: "slope-for-height", work: ["sin 0° = 0"] },
    ],
    typed: { unit: "N·m", hint: "First the magnetic moment: turns × current × area in square meters. At which angle is the sine largest?" },
    solution: [`The area is ${S} / 10,000 = ${num(S / 1e4)} m².`, `The magnetic moment is ${N === 1 ? "" : `${N} × `}${I} × ${num(S / 1e4)} = ${num(T / B)} A·m².`, `The twist μ B sin θ is strongest where sin θ = 1, with the arrow at a right angle to the field: ${num(T / B)} × ${B} = ${num(T)} N·m.`],
    sense: "The shape of the loop does not matter, only its area. Any flat loop can be covered with small rectangles.",
    proof: () => N * twistOfSides(I, 0.02, S / 200, B, 90),
  });
}

function twistCoil(r: Random): Made | null {
  const N = r.pick([20, 25, 40, 50, 80, 100, 150, 200]), w = r.pick([2, 3, 4, 5, 6, 8]), l = r.pick([4, 5, 6, 8, 10]), I = r.pick([0.5, 1.5, 2, 3, 4, 5]), B = r.pick([0.1, 0.15, 0.2, 0.3, 0.4, 0.5]), S = (w * l) / 1e4, mu = N * I * S, flat = r.chance(0.6), given = r.pick([20, 25, 30, 40, 50, 60, 65, 70]), deg = flat ? 90 - given : given, s = Math.sin(deg * RAD), T = mu * B * s;
  if (w > l) return null;
  return either(r, {
    question: `A motor coil has ${N} turns, each ${w} cm by ${l} cm, and carries ${amps(I)}. It sits in a field of ${B} T, and at this moment ${flat ? `the flat of the coil makes an angle of ${given}° with the field` : `its axis makes an angle of ${given}° with the field`}. How strong is the twist?`,
    right: { value: T, why: `μ = ${N} × ${I} × ${num(S)} = ${num(mu)} A·m². ${flat ? `The axis stands at a right angle to the flat of the coil, so θ = 90° − ${given}° = ${deg}°. ` : ""}The twist is ${num(mu)} × ${B} × ${num(s)} = ${num(T)} N·m.` },
    wrong: [
      { value: mu * B * Math.cos(deg * RAD), why: flat ? `The ${given}° belong to the flat of the coil. The formula wants the angle between its axis and the field, ${deg}°.` : "You took the cosine, as if the angle were that of the flat of the coil. It is given for the axis, and the twist goes with its sine.", mistake: "plane-for-axis", work: [flat ? `${num(mu)} × ${B} × sin ${given}° = ${num(mu * B * Math.cos(deg * RAD))}` : `${num(mu)} × ${B} × cos ${given}° = ${num(mu * B * Math.cos(deg * RAD))}`] },
      { value: T / N, why: `One turn gives this. The coil has ${N}.`, mistake: "one-part-only", work: [`${I} × ${num(S)} × ${B} × ${num(s)} = ${num(T / N)}`] },
      { value: mu * B, why: "That is the strongest twist, with the axis at a right angle to the field. At this moment it is less.", mistake: "one-part-only", work: [`${num(mu)} × ${B} = ${num(mu * B)}`] },
      { value: T * 100, why: "The area went in wrong. Centimeters times centimeters must be divided by 10,000, not by 100.", mistake: "raw-number", work: [`${w} × ${l} / 100 = ${num((w * l) / 100)} m²`] },
    ],
    typed: { unit: "N·m", hint: "Magnetic moment = turns × current × area. Then ask which angle is meant: the one between the axis of the coil and the field." },
    solution: [`Area of a turn: ${w / 100} × ${l / 100} = ${num(S)} m².`, `Magnetic moment: ${N} × ${I} × ${num(S)} = ${num(mu)} A·m². Its arrow points along the axis of the coil.`, flat ? `The flat of the coil is ${given}° away from the field. The axis stands upright on it, so it is ${deg}° away: θ = ${deg}°.` : `The axis is ${given}° away from the field, so θ = ${given}°.`, `Twist: μ B sin θ = ${num(mu)} × ${B} × ${num(s)} = ${num(T)} N·m.`],
    sense: "It is strongest when the field runs along the flat of the coil, and gone when the field goes straight through. That is why a motor needs a switch, or several coils.",
    proof: () => N * twistOfSides(I, w / 100, l / 100, B, deg),
  });
}

function twistStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const N = r.pick([50, 100, 150, 200, 300]), S = r.pick([10, 20, 30, 40, 50]), I = r.pick([1, 2, 3, 4, 5]), B = r.pick([0.2, 0.3, 0.4, 0.5]), rad = r.pick([1, 1.5, 2, 2.5, 4]), T = N * I * S * 1e-4 * B, m = T / (g * (rad / 100));
    if (m < 0.2 || m > 60) return null;
    return either(r, {
      question: `A motor coil of ${N} turns, ${S} square centimeters each, carries ${amps(I)} in a field of ${B} T. A string runs around its shaft, ${num(rad)} cm in radius, and holds a load. How many kilograms can the motor just hold when its twist is strongest?`,
      right: { value: m, why: `The strongest twist is ${N} × ${I} × ${num(S / 1e4)} × ${B} = ${num(T)} N·m. At ${num(rad)} cm it holds ${num(T)} / ${num(rad / 100)} = ${num(T / (rad / 100))} N, the weight of ${num(m)} kg.` },
      wrong: [
        { value: T / (rad / 100), why: "That is the pull in newtons. Divide by 9.8 to get the kilograms.", mistake: "stopped-early", work: [`${num(T)} / ${num(rad / 100)} = ${num(T / (rad / 100))} N`] },
        { value: m / N, why: `The turns are missing. Each of the ${N} is twisted.`, mistake: "one-part-only", work: [`${I} × ${num(S / 1e4)} × ${B} = ${num(T / N)} N·m`] },
        { value: T / g, why: "The radius of the shaft is missing. The same twist holds more on a thin shaft than on a thick one.", mistake: "one-part-only", work: [`${num(T)} / 9.8 = ${num(T / g)}`] },
        { value: (T * (rad / 100)) / g, why: "You multiplied by the radius. But a wider shaft gives the load a longer lever, so the motor can hold less.", mistake: "upside-down", work: [`${num(T)} × ${num(rad / 100)} / 9.8 = ${num((T * (rad / 100)) / g)}`] },
      ],
      typed: { unit: "kg", hint: "Find the strongest twist of the coil. A load m on a shaft of radius r twists back with m g r." },
      solution: [`Magnetic moment: ${N} × ${I} × ${num(S / 1e4)} = ${num(T / B)} A·m².`, `Strongest twist, at a right angle: ${num(T / B)} × ${B} = ${num(T)} N·m.`, `The load pulls at the edge of the shaft, ${num(rad / 100)} m from the middle. Its twist is force × ${num(rad / 100)}, so the force can be ${num(T)} / ${num(rad / 100)} = ${num(T / (rad / 100))} N.`, `That is the weight of ${num(T / (rad / 100))} / 9.8 = ${num(m)} kg.`],
      sense: "While the coil turns, its twist goes up and down with the sine. A real motor has several coils, so that one of them is always near its best.",
      proof: () => solve((kg) => N * twistOfSides(I, 0.05, S / 500, B, 90) - kg * g * (rad / 100), 0, 500),
    });
  }
  if (kind === 1) {
    const N = r.pick([30, 40, 50, 80, 100]), S = r.pick([2, 3, 4, 5, 6]), B = r.pick([0.2, 0.25, 0.3, 0.4]), c = r.pick([2, 4, 5, 8, 10]), I = r.pick([2, 3, 4, 5, 8, 10, 12, 20]), T = N * I * 1e-3 * S * 1e-4 * B, deg = T / (c * 1e-7);
    if (deg < 5 || deg > 90) return null;
    return either(r, {
      question: `In a needle meter a coil of ${N} turns, ${S} square centimeters each, sits in a field of ${B} T that is always at a right angle to its axis. A spring twists back with ${c} × 10⁻⁷ N·m for each degree. How far does the needle turn when ${num(I)} thousandths of an ampere flow?`,
      right: { value: deg, why: `The twist is ${N} × ${num(I / 1000)} × ${num(S / 1e4)} × ${B} = ${num(T)} N·m. The spring balances it after ${num(T)} / (${c} × 10⁻⁷) = ${num(deg)} degrees.` },
      wrong: [
        { value: deg / N, why: `The turns are missing. The current goes through all ${N} of them.`, mistake: "one-part-only", work: [`${num(I / 1000)} × ${num(S / 1e4)} × ${B} = ${num(T / N)} N·m`, `${num(T / N)} / (${c} × 10⁻⁷) = ${num(deg / N)}`] },
        { value: deg / B, why: "The field is missing. This is the magnetic moment divided by the spring.", mistake: "one-part-only", work: [`${num(T / B)} / (${c} × 10⁻⁷) = ${num(deg / B)}`] },
        { value: deg * 100, why: "The area went in wrong. A square meter has 10,000 square centimeters.", mistake: "raw-number", work: [`${S} / 100 = ${num(S / 100)} m²`] },
      ],
      typed: { unit: "degrees", hint: "The needle stops where the twist of the spring is as strong as that of the field." },
      solution: [`Twist of the field: N I (area) B = ${N} × ${num(I / 1000)} × ${num(S / 1e4)} × ${B} = ${num(T)} N·m.`, `The spring twists back with ${c} × 10⁻⁷ N·m for each degree.`, `Where the needle rests, the two are equal: angle = ${num(T)} / (${c} × 10⁻⁷) = ${num(deg)} degrees.`],
      sense: "Twice the current gives twice the angle. So the scale of such a meter has even steps, and that is why it is built this way.",
      // Another way: let the needle creep until the two twists balance.
      proof: () => { const field = N * twistOfSides(I / 1000, 0.01, S / 100, B, 90); let at = 0; for (let i = 0; i < 4000; i++) at += (field - c * 1e-7 * at) / (c * 1e-7) / 100; return at; },
    });
  }
  const k = r.pick([2, 3, 4, 5]), T1 = r.pick([0.6, 0.8, 1.2, 2, 2.4, 3, 6, 12]), square = r.chance(0.5), T2 = T1 / k, shape = square ? "square" : "round";
  return either(r, {
    question: `A piece of wire is bent into one single ${shape} loop. With a certain current, a magnet can twist it with at most ${num(T1)} thousandths of a N·m. Now the same wire is wound into ${k} smaller ${shape} turns, with the same current in the same field. What is the strongest twist now?`,
    right: { value: T2, why: `Each turn is 1/${k} as wide, so it has 1/${k * k} of the area. There are ${k} of them: ${k} / ${k * k} = 1/${k}.` },
    wrong: [
      { value: T1 * k, why: `You counted the turns only. But from the same wire, ${k} turns are smaller turns, and each has much less area.`, mistake: "one-part-only", work: [`${num(T1)} × ${k} = ${num(T1 * k)}`] },
      { value: T1, why: "The same wire feels the same pushes in all, but in a smaller loop they have shorter levers. So the twist is weaker.", mistake: "one-part-only", work: ["The same wire, the same twist"] },
      { value: T1 / (k * k), why: `You counted the area of one turn, and forgot that there are ${k} of them.`, mistake: "one-part-only", work: [`${num(T1)} / ${k}² = ${num(T1 / (k * k))}`] },
    ],
    typed: { unit: "thousandths of a N·m", hint: "The twist goes with turns × area. How large is the area of one turn when the wire has to go around more often?" },
    solution: [`The twist is strongest at a right angle: turns × current × area × B. Current and field stay the same.`, `The wire goes around ${k} times instead of once, so each turn is 1/${k} as wide and has 1/${k * k} of the area.`, `Turns × area is ${k} / ${k * k} = 1/${k} of what it was.`, `${num(T1)} / ${k} = ${num(T2)} thousandths of a N·m.`],
    sense: "If you must save wire, one wide loop is best. Motors have many turns because there is room for only a small area.",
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
      question: `${capital(what)} with a magnetic moment of ${mu} A·m² lies along a field of ${B} T. How much work does it take to turn it ${whole ? "all the way around, until it points against the field" : "until it stands at a right angle to the field"}?`,
      right: { value: W, why: whole ? `The energy goes from −μ B to +μ B. That is 2 × ${mu} × ${B} = ${num(W)} J.` : `The energy goes from −μ B to zero. That is ${mu} × ${B} = ${num(W)} J.` },
      wrong: [
        whole ? { value: P, why: "That brings it to a right angle, where the energy is zero. From there it is just as far up again.", mistake: "zero-is-lowest", work: [`From 0 to ${num(P)}`] } : { value: 2 * P, why: "That is the work for the whole half turn. At a right angle you are only at the middle of the climb.", mistake: "one-part-only", work: [`2 × ${mu} × ${B} = ${num(2 * P)}`] },
        { value: 0, why: whole ? "There is no twist at the start and none at the end. But in between you turn against one all the way." : "Zero is the energy at the end. It began at −μ B, and the difference is what you pay.", mistake: whole ? "slope-for-height" : "zero-is-lowest", work: [whole ? "sin 0° = 0 and sin 180° = 0" : "−μ B cos 90° = 0"] },
        { value: whole ? P * PI : (P * PI) / 2, why: "You took the strongest twist for the whole turn. It is that strong only at a right angle.", mistake: "one-part-only", work: [whole ? `${num(P)} × 3.14 = ${num(P * PI)}` : `${num(P)} × 1.57 = ${num((P * PI) / 2)}`] },
      ],
      typed: { unit: "J", hint: "U = −μ B cos θ. Work it out at the start and at the end, and take the difference." },
      solution: [`Along the field, cos 0° = 1, so U = −μ B = −${mu} × ${B} = −${num(P)} J.`, whole ? `Against the field, cos 180° = −1, so U = +${num(P)} J.` : "At a right angle, cos 90° = 0, so U = 0.", `The work is the difference: ${whole ? num(P) : "0"} − (−${num(P)}) = ${num(W)} J.`],
      sense: whole ? "You get all of it back if you let go: it swings home." : "For the second quarter of the way, from here to pointing against the field, it would take the same again.",
      proof: () => byTurning(mu, B, 0, whole ? 180 : 90),
    });
  }
  const G = r.pick([0.5, 1, 2, 3, 4, 5, 8, 10]), F = mu * G;
  return either(r, {
    question: `${capital(what)} with a magnetic moment of ${mu} A·m² has lined up with a field. At its place the field is ${B} T, and it grows by ${G} T for each meter along the way. How hard is it pulled along?`,
    right: { value: F, why: `The pull is μ times how much B grows for each meter: ${mu} × ${G} = ${num(F)} N.` },
    wrong: [
      { value: P, why: "You used the field itself. In an even field, however strong, there is no pull. It takes a field that changes from place to place.", mistake: "slope-for-height", work: [`${mu} × ${B} = ${num(P)}`] },
      { value: mu * B * G, why: "The strength of the field is not needed here, only how fast it grows.", mistake: "slope-for-height", work: [`${mu} × ${B} × ${G} = ${num(mu * B * G)}`] },
      { value: G / mu, why: "You divided. A stronger little magnet is pulled harder.", mistake: "upside-down", work: [`${G} / ${mu} = ${num(G / mu)}`] },
    ],
    typed: { unit: "N", hint: "The energy is −μ B. The pull is how fast this falls along the way." },
    solution: ["Lined up, the energy is −μ B. Where B is larger, the energy is lower, so it is drawn there.", "A pull is the slope of the energy: by how much it falls for each meter.", `B grows by ${G} T for each meter, so the energy falls by ${mu} × ${G} = ${num(F)} J for each meter. That is ${num(F)} N.`],
    sense: `The ${B} T themselves do nothing for the pull. In the wide even field of a large coil the same magnet would only turn, and not move.`,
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
      question: `${capital(what)} has a magnetic moment of ${mu} A·m² and sits in a field of ${B} T. How much work does it take to turn its arrow from ${from === 0 ? "along the field" : `${from}°`} to ${to}° away from the field?`,
      right: { value: W, why: `U goes from ${say(c1)} to ${say(c2)} J, so it takes ${num(W)} J.` },
      wrong: [
        { value: P * Math.abs(s2 - s1), why: "You used the sine. That gives the twist at each place, not the energy. The energy goes with the cosine.", mistake: "slope-for-height", work: [`${num(P)} × ${num(s2)} = ${num(P * s2, 4)}, and ${num(P)} × ${num(s1)} = ${num(P * s1, 4)}`, `The difference: ${num(P * Math.abs(s2 - s1))}`] },
        { value: Math.abs(P * c2), why: "That is the size of the energy at the end alone. The start is missing.", mistake: "zero-is-lowest", work: [`${mu} × ${B} × ${num(Math.abs(c2))} = ${num(Math.abs(P * c2))}`] },
        { value: P * s2 * (to - from) * RAD, why: "You took the twist at the end for the whole way. It changes at every angle on the way.", mistake: "one-part-only", work: [`${num(P * s2)} × ${num((to - from) * RAD)} = ${num(P * s2 * (to - from) * RAD)}`] },
        { value: P * (c1 + c2), why: "The sign got lost. U is −μ B cos θ, and the start has to be taken away from the end.", mistake: "upside-down", work: [`${num(P)} × (${num(c1)} + ${c2 < 0 ? `(${num(c2)})` : num(c2)}) = ${num(P * (c1 + c2))}`] },
      ].filter((w) => w.value > -1e-9).map((w) => ({ ...w, value: Math.abs(w.value) < 1e-9 ? 0 : w.value })),
      typed: { unit: "J", hint: "U = −μ B cos θ at both angles. The work is the difference." },
      solution: [`μ B = ${mu} × ${B} = ${num(P)} J.`, `At the start U = −${num(P)} × cos ${from}° = ${say(c1)} J. At the end U = −${num(P)} × cos ${to}° = ${say(c2)} J.`, `The work is end minus start: ${say(c2)} − ${minus(c1)} = ${num(W)} J.`],
      sense: `It cannot be more than 2 μ B = ${num(2 * P)} J, the whole climb from along to against the field.`,
      proof: () => byTurning(mu, B, from, to),
    });
  }
  const m = r.pick([1, 2, 3, 5, 8, 10, 15, 20]), mu2 = r.pick([0.05, 0.1, 0.2, 0.3, 0.5, 1]), G = (m / 1000) * g / mu2;
  if (G < 0.02 || G > 20 || mu2 > 0.17 * m) return null;
  return either(r, {
    question: `A little magnet has a mass of ${many(m, "gram")} and a magnetic moment of ${mu2} A·m². It has lined up with the field under a large magnet. How fast must the field grow on the way up, so that the pull just carries its weight?`,
    right: { value: G, why: `The weight is ${num(m / 1000)} × 9.8 = ${num((m / 1000) * g)} N. The pull is μ × growth of B, so the growth must be ${num((m / 1000) * g)} / ${mu2} = ${num(G)} T for each meter.` },
    wrong: [
      { value: (m / 1000) * g, why: "That is the weight in newtons. Divide it by the magnetic moment to get the growth of the field.", mistake: "stopped-early", work: [`${num(m / 1000)} × 9.8 = ${num((m / 1000) * g)}`] },
      { value: G * 1000, why: "The mass went in as grams.", mistake: "raw-number", work: [`${m} × 9.8 / ${mu2} = ${num(G * 1000)}`] },
      { value: mu2 / ((m / 1000) * g), why: "The division is upside down. A heavier magnet needs a field that grows faster.", mistake: "upside-down", work: [`${mu2} / ${num((m / 1000) * g)} = ${num(mu2 / ((m / 1000) * g))}`] },
      { value: G / g, why: "The 9.8 is missing. Every kilogram weighs 9.8 newtons.", mistake: "one-part-only", work: [`${num(m / 1000)} / ${mu2} = ${num(G / g)}`] },
    ],
    typed: { unit: "T for each meter", hint: "The pull is μ times how much B grows for each meter. Set it equal to the weight." },
    solution: [`Weight: ${num(m / 1000)} kg × 9.8 = ${num((m / 1000) * g)} N.`, "Pull on a magnet that has lined up: μ × (how much B grows for each meter).", `Both are equal: growth = ${num((m / 1000) * g)} / ${mu2} = ${num(G)} T for each meter.`],
    sense: "Close to a strong magnet the field grows by several tesla for each meter, so this is easily reached. An even field, however strong, would not lift it at all.",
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
      question: `A compass needle, set swinging a little, takes ${t1} seconds for ten swings in a field of ${B1} microtesla. At another place the same needle takes ${num(t2)} seconds for ten swings. How strong is the field there?`,
      right: { value: B2, why: `The twist back is μ B sin θ, like a spring whose stiffness goes with B. The time goes with one over the root of B. So B is (${t1} / ${num(t2)})² = ${num((t1 / t2) ** 2)} times as large.` },
      wrong: [
        { value: B1 / k, why: "You let the time go evenly with the field. It goes with one over the root, as for every spring.", mistake: "wrong-power", work: [`${B1} × ${t1} / ${num(t2)} = ${num(B1 / k)}`] },
        { value: B1 * k ** 2, why: "It is turned over. A stronger field pulls the needle back harder, so it swings faster and needs less time.", mistake: "upside-down", work: [`${B1} × (${num(t2)} / ${t1})² = ${num(B1 * k ** 2)}`] },
        { value: B1, why: "The needle is the same, but its twist comes from the field. If the time has changed, the field has too.", mistake: "one-part-only", work: ["The same needle, the same field"] },
      ],
      typed: { unit: "microtesla", hint: "For small angles the twist is μ B θ, like a spring. How does the time of a swing depend on the stiffness?" },
      solution: ["For small angles sin θ is nearly θ, so the twist back is μ B × θ. That is a spring for turning, and its stiffness is μ B.", "For a spring, the time of a swing goes with one over the root of the stiffness. So B goes with one over the square of the time.", `The time is ${num(t2)} / ${t1} = ${num(k)} times as long, so B is 1 / ${num(k)}² = ${num(1 / k ** 2)} times as strong.`, `${B1} × ${num(1 / k ** 2)} = ${num(B2)} microtesla.`],
      sense: "Around 1800 travelers mapped the Earth's field in this way, with a needle on a thread and a clock.",
      // Another way: let a needle swing in small steps, and read the clock.
      proof: () => { const swing = (B: number) => 4 * moving({ x: 0.05 }, (b) => [-B * Math.sin(b.x), 0], (b) => b.x <= 0, 0.002).t, goal = (t2 / t1) * swing(1); return B1 * solve((x) => goal - swing(x), 0.05, 20); },
    });
  }
  if (kind === 1) {
    const B = r.pick([0.01, 0.05, 0.1, 0.35, 0.5, 1, 1.5, 3, 7]), W = 2 * 9.27e-24 * B, f = W / h, name = r.pick(["An electron", "A free electron in a crystal", "A single electron in a molecule"]);
    return either(r, {
      question: `${name} is a tiny magnet with μ = 9.27 × 10⁻²⁴ A·m². In a field of ${B} T it can point along the field or against it. Which radio frequency has just the energy h f to turn it over? Take h = 6.63 × 10⁻³⁴ J·s, and give it in billions of hertz.`,
      right: { value: f / 1e9, why: `Turning it over takes 2 μ B = ${num(W)} J. Divided by h that is ${num(f)} hertz, or ${num(f / 1e9)} billion.` },
      wrong: [
        { value: f / 2e9, why: "You took μ B. That leads only to a right angle, from −μ B to zero. Pointing against the field is at +μ B, so the step is twice that.", mistake: "zero-is-lowest", work: [`9.27 × 10⁻²⁴ × ${B} = ${num(W / 2)} J`, `${num(W / 2)} / (6.63 × 10⁻³⁴) = ${num(f / 2)}`] },
        { value: (f * 2 * PI) / 1e9, why: "You divided by ħ. With f, the number of full swings in a second, the energy is h f.", mistake: "turns-and-angles", work: [`${num(W)} / (1.055 × 10⁻³⁴) = ${num(f * 2 * PI)}`] },
        { value: f / 1e9 / B, why: "The field is missing. A stronger field makes the step larger.", mistake: "one-part-only", work: [`2 × 9.27 × 10⁻²⁴ / (6.63 × 10⁻³⁴) = ${num(f / B)}`] },
      ].filter((w) => Math.abs(w.value - f / 1e9) > 1e-9),
      typed: { unit: "billion hertz", hint: "The energy is −μ B along the field and +μ B against it. How large is the step between them?" },
      solution: ["Along the field its energy is −μ B, against it +μ B. The step is 2 μ B.", `2 × 9.27 × 10⁻²⁴ × ${B} = ${num(W)} J.`, `A piece of radio wave has the energy h f. So f = ${num(W)} / (6.63 × 10⁻³⁴) = ${num(f)} hertz, or ${num(f / 1e9)} billion.`],
      sense: "It is about 28 billion hertz for each tesla. Chemists use such radio waves to find single electrons in molecules.",
      proof: () => byTurning(9.27e-24, B, 0, 180) / h / 1e9,
    });
  }
  const mu = r.pick([0.02, 0.05, 0.1, 0.2, 0.5]), B = r.pick([0.1, 0.2, 0.3, 0.5]), deg = r.pick([60, 90, 120, 150, 180]), share = 1 - Math.cos(deg * RAD), W = mu * B * share, J = r.pick([2, 4, 5, 8, 10]) * 1e-6, w = Math.sqrt((2 * W) / J), turns = w / (2 * PI);
  if (turns > 60 || turns < 1) return null;
  return either(r, {
    question: `A small magnet with μ = ${mu} A·m² can turn freely on a shaft, in a field of ${B} T. Its moment of inertia is ${num(J * 1e6)} × 10⁻⁶ kg·m². You hold it ${deg === 180 ? "almost against the field" : `at ${deg}° from the field`} and let go. How many radians a second does it turn when it swings through the direction of the field?`,
    right: { value: w, why: `It falls from ${num(tidy(-mu * B * Math.cos(deg * RAD)))} J to −${num(mu * B)} J and gains ${num(W)} J. So ½ × ${num(J * 1e6)} × 10⁻⁶ × ω² = ${num(W)}, and ω = ${num(w)}.` },
    wrong: [
      { value: w / Math.SQRT2, why: "The ½ in the energy of turning is missing. It is ½ J ω².", mistake: "upside-down", work: [`√(${num(W)} / (${num(J * 1e6)} × 10⁻⁶)) = ${num(w / Math.SQRT2)}`] },
      { value: Math.sqrt((2 * mu * B) / J), why: `You let it fall by μ B. It fell by μ B × (1 − cos ${deg}°) = ${num(W)} J.`, mistake: "zero-is-lowest", work: [`√(2 × ${num(mu * B)} / (${num(J * 1e6)} × 10⁻⁶)) = ${num(Math.sqrt((2 * mu * B) / J))}`] },
      { value: w * w, why: "That is the square of the speed of turning. The root is still to be taken.", mistake: "stopped-early", work: [`2 × ${num(W)} / (${num(J * 1e6)} × 10⁻⁶) = ${num(w * w)}`] },
      { value: turns, why: "That is in full turns a second. The question asks for radians, and a full turn has 6.28 of them.", mistake: "turns-and-angles", work: [`${num(w)} / 6.28 = ${num(turns)}`] },
    ],
    typed: { unit: "radians a second", hint: "How much energy does it lose on the way to the lowest point? All of it becomes energy of turning, ½ J ω²." },
    solution: [`At the start U = −μ B cos ${deg}° = ${num(tidy(-mu * B * Math.cos(deg * RAD)))} J. Along the field U = −μ B = −${num(mu * B)} J.`, `So ${num(W)} J turn into motion.`, `The energy of turning is ½ J ω², with J the moment of inertia: ω² = 2 × ${num(W)} / (${num(J * 1e6)} × 10⁻⁶) = ${num(w * w)}.`, `ω = ${num(w)} radians a second.`],
    sense: `That is ${num(turns, 2)} full turns a second. It shoots past the field's direction and swings on until friction has taken the energy.`,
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
    in: `It lines up with the field of a big magnet and is drawn in from far away, to a place where the field is ${B} T.`,
    out: `It sits in the field of a big magnet, ${B} T, lined up with it. You pull it out slowly, to a place far away without any field.`,
    on: `It has lined up with the field of a big magnet, at a place where the field is ${B0} T. Now it is drawn closer, to a place where the field is ${B} T.`,
  }[trip];
  const start = `A small loop with a steady current has a magnetic moment of ${mu} A·m². ${story} Batteries keep both currents steady all the time.`;
  const size = ask === "both" ? 2 * P : P;
  const question = { both: out ? "How much energy do the two batteries get back in all?" : "How much extra energy do the two batteries give in all?", field: out ? "By how much does the energy in the magnetic field go down?" : "By how much does the energy in the magnetic field go up?", motion: out ? "How much work do you have to do?" : "How much energy does the motion gain?" }[ask];
  return {
    question: `${start} ${question}`,
    right: { text: `${num(size)} J`, value: size, why: { both: `The motion ${out ? "costs" : "gains"} ${num(P)} J, and the field ${out ? "loses" : "gains"} as much. Together that is ${num(2 * P)} J, and the batteries ${out ? "take it in" : "give it"}.`, field: `The true energy, with everything counted, is +μ B when the loop is lined up. So it goes ${out ? "down" : "up"} by ${sum} = ${num(P)} J.`, motion: `For the motion the energy −μ B counts. It goes ${out ? "up" : "down"} by ${sum} = ${num(P)} J, and ${out ? "you pay for that" : "the motion gets it"}.` }[ask] },
    wrong: [
      ...(on ? [{ text: `${num((size * B) / step)} J`, value: (size * B) / step, why: `You counted as if the loop came from far away. But it was already at ${B0} T, so only the growth of the field counts.`, mistake: "one-part-only", work: [`${ask === "both" ? "2 × " : ""}${mu} × ${B} = ${num((size * B) / step)} J`] }] : []),
      ask === "both" ? { text: `${num(P)} J`, value: P, why: `That is only half of it. ${out ? "The motion brings in" : "The motion takes"} ${num(P)} J, and the field ${out ? "gives back" : "takes"} just as much.`, mistake: "uncounted-payer", work: [`${sum} = ${num(P)} J`] } : { text: `${num(2 * P)} J`, value: 2 * P, why: out ? "That is what the two batteries get back in all: one half from your work, the other from the field." : "That is what the two batteries give in all. One half of it goes into the motion, the other into the field.", mistake: "uncounted-payer", work: [`2 × ${sum} = ${num(2 * P)} J`] },
      { text: "Nothing at all", value: 0, why: ask === "both" ? "The flux through both circuits changes, and that pushes against their currents or along with them. To keep them steady costs or brings energy." : ask === "field" ? "The loop and the magnet are nearer together or farther apart than before, and the field between them is not the same." : "A lined up loop is pulled toward the stronger field all the way. Such a pull along the way is work.", mistake: ask === "motion" ? "field-does-work" : "uncounted-payer" },
      { text: `${num(P / 2)} J`, value: P / 2, why: "There is no half here. The field belongs to the big magnet and is there from the beginning.", mistake: "forgot-half", work: [`½ × ${sum} = ${num(P / 2)} J`] },
    ],
    solution: [`Everything here comes in portions of ${on ? "μ × (growth of B)" : "μ B"} = ${sum} = ${num(P)} J.`, `The motion ${out ? "costs you" : "gains"} one portion, because −μ B is the energy that counts for pushes and pulls.`, `Each of the two batteries ${out ? "gets one portion back" : "must give one portion more"}, for the flux through its circuit changes.`, `The field ${out ? "loses" : "gains"} one portion. The books: ${out ? "one from you and one from the field make two for the batteries" : "two in from the batteries, one to the motion and one to the field"}.`, `So here it is ${num(size)} J.`],
    sense: "Write it as a table with four lines. The sum must be zero, whatever the direction of the trip.",
    // Another way: two circuits that share a flux M I. Each battery pays current × the flux it gets from the other, step by step, and the motion gets what the field leaves over.
    proof: () => { const I1 = 2, I2 = 7, M = ((mu / I1) * step) / I2; let paid = 0; for (let i = 0; i < 500; i++) paid += (I1 * (M * I2) + I2 * (M * I1)) / 500; const field = M * I1 * I2; return { both: paid, field, motion: paid - field }[ask]; },
  };
}

const payers: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [thing, v] = r.pick([["A proton", "2 million"], ["An electron", "8 million"], ["A charged dust grain", "20"], ["A helium nucleus", "5 million"]] as const);
      const path = r.pick(["bends its way into a quarter of a circle", "turns it around, so that it comes back out", "bends its way a little to the side"]);
      return {
        question: `${thing} flies at ${v} m/s into the steady field of a magnet. The field ${path}. There is no electric field. How fast is it when it leaves?`,
        right: ["As fast as before, because the push is from the side", "The push stands at a right angle to the motion at every moment. It turns the velocity and leaves its size alone."],
        wrong: [["Faster, because the magnet has pushed it all the time", "It has pushed, but only from the side. To gain speed it takes a push along the way.", "field-does-work"], ["Slower, because the turning has cost energy", "A turn costs nothing. The Moon has been turning for billions of years, held by a pull from the side.", "field-does-work"]],
        solution: ["The magnetic push is q v × B, at a right angle to v.", "Work is push along the way. Along the way there is no push here, so no work is done.", "The energy of motion stays the same, and so does the speed. Only the direction has changed."],
        sense: "Particle accelerators use magnets to steer and electric fields to speed up. They need both.",
        because: "Take two velocity arrows a moment apart. The change between them points straight to the side, so the arrow turns and keeps its length.",
      };
    },
    (r) => {
      const [what, who] = r.pick([["An electromagnet in a scrapyard lifts a car", "The electric supply that keeps the current going"], ["The coil of a door lock pulls in an iron bolt", "The electric supply that keeps the current going"], ["A battery motor winds up a string with a weight", "The battery that keeps the current going"], ["The coil of a loudspeaker pushes its cone and makes sound", "The amplifier that sends the current"]] as const);
      return {
        question: `${what}. Where does the energy come from in the end?`,
        right: [who, "The moving wires or iron make a voltage against the current, and it takes energy to keep the current steady against that."],
        wrong: [["The magnetic field, which does work on the charges", "It pushes them only sideways. It passes the energy on, but gives none of its own to a charge.", "field-does-work"], ["Nowhere: a magnet can lift things for nothing", "If that were true, you could let the load fall and drive a generator with it, again and again.", "uncounted-payer"]],
        solution: ["Something gains energy, so something must lose it. The magnetic push on a charge does no work, so it is not the field by itself.", "While the thing moves, a voltage appears in the wire that works against the current.", `Whoever keeps the current going has to overcome that. ${who} pays.`],
        sense: "You can see it on a meter: a motor that lifts a load takes more power than one that runs idle.",
        because: "Switch off the supply, and the lifting ends at once. Nothing else in the picture had any energy to give.",
      };
    },
    (r) => {
      const thing = r.pick(["a nail", "a paper clip", "a small iron ball", "a steel pin"]);
      return {
        question: `A permanent magnet, without any battery, snaps up ${thing}. Then you pull it off again. Who has paid for the jump?`,
        right: ["Magnet and iron: they went to a state of less energy", "It is like a stone that falls. The energy was there before, and pulling them apart again takes just as much."],
        wrong: [["Nobody: a permanent magnet does work for nothing", "Then you could let it snap and take it off for nothing, forever. But taking it off is hard work.", "uncounted-payer"], ["The magnet, which gets a little weaker each time", "A good magnet holds iron for a hundred years and does not get weaker by it.", "field-does-work"]],
        solution: ["The iron moves and gains energy of motion, so something else must lose energy.", "Apart from each other, magnet and iron have more energy than close together. The difference goes into the jump.", "To take the iron off you must bring them back to the state with more energy. That is your work, and it is the same amount."],
        sense: "Magnets on a refrigerator never run out, because holding still takes no energy.",
        because: "Go around in a circle: jump on, pull off. Everything is as at the start, so what you put in must be what came out before.",
      };
    },
  ],
  2: [
    (r) => {
      const [side, job] = r.pick([["The wires of a motor move", "turn the shaft"], ["A straight wire on two rails moves", "pushes a small cart"], ["The coil of a loudspeaker moves", "drives the cone"]] as const);
      return {
        question: `${side} sideways through a field and ${job}. What does this motion do to the current?`,
        right: ["It pushes against the current, so the battery pays", "The charges now move sideways too, and in the field that gives a push along the wire, backward."],
        wrong: [["Nothing, because the field pushes only the wire", "The field knows nothing of wires. It pushes the charges in them, for every part of their motion.", "one-part-only"], ["It helps the current along, so the battery can rest", "Then the motor would give work and save the battery at the same time. Something for nothing does not exist.", "uncounted-payer"]],
        solution: ["The charges move in two ways: along the wire, and sideways together with it.", "The motion along gives the push sideways. That is the one we want.", "The motion sideways gives a push too, along the wire and against the current.", "To keep the current going, the battery must overcome it. What it pays there is just what the motion gains."],
        sense: "Hold a running motor by its shaft, and the current goes up at once: nothing works against it any more, and the wire gets hot.",
        because: "The two pushes belong to one single push on each charge, and that one stands at a right angle to its true way. So its work is zero: what one part gives, the other takes.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [a, b] = r.pick([["a motor", "turns"], ["a compass needle", "swings into line"], ["a coil", "is pulled into a field"]] as const);
      return {
        question: `${who} finds two formulas for the energy of a loop, −μ B cos θ and +μ B cos θ, and wants to know the forces on ${a} as it ${b}. Which one shows directly where it wants to go, by going downhill?`,
        right: ["−μ B cos θ, for it counts the work on the loop", "It holds just what pushing and turning the loop costs or gives. So things roll downhill in it."],
        wrong: [["+μ B cos θ, because it is the true energy", "It is the true sum with the batteries at work. But downhill in it leads the wrong way, for the batteries pay twice what the motion gets.", "uncounted-payer"], ["Neither, because a magnetic field does no work", "It does none on the charges. Still it takes work to turn the loop, and the first formula counts it.", "field-does-work"]],
        solution: ["Ask what each one counts. The first counts the work of turning and moving, with the currents held steady by somebody else.", "The second counts also what goes into the field, and leaves the batteries out of the sum.", "For the question where the loop goes, you need the work of moving it. That is the first."],
        sense: "The arrow comes to rest along the field, and there −μ B cos θ is lowest. The other one is highest there.",
        because: "Try it with a needle in your hand: turning it away from the field takes work. So the energy that you feel must grow that way, and only the one with the minus does.",
      };
    },
    (r) => {
      const [task, tool, other] = r.pick([["to make protons faster", "an electric field", "A magnetic field pushes from the side only. It can hold the protons on a circle, but not speed them up."], ["to keep fast protons on a ring", "a magnetic field", "A magnetic field pushes from the side, and that is what bends a path into a ring."]] as const), speed = task.startsWith("to make");
      return {
        question: `In a particle accelerator you want ${task}. What do you need for that?`,
        right: [capital(tool), other],
        wrong: speed ? [["A steady magnetic field", "It pushes at a right angle to the motion. So the speed stays the same.", "field-does-work"], ["Either one, as long as it is strong", "Strength does not help if the push never points along the way.", "field-does-work"]] : [["Nothing: once they go around, they go on around", "The speed would stay without any push, but not the direction. Left alone they fly straight on. A curve takes a push toward the inside all the time.", "one-part-only"], ["A field that does work on them all the time", "Then they would get faster and faster. On a ring at a steady speed no work is done.", "field-does-work"]],
        solution: ["The push on a charge is q (E + v × B).", "The electric part points along E. If the charge moves along E, it gets faster.", "The magnetic part always stands at a right angle to the motion. It turns the path and changes no speed.", `So for this you need ${tool}.`],
        sense: "The great rings near Geneva have both: magnets all the way around, and a short piece with an electric field that gives a kick at every turn.",
        because: speed ? "Only a push along the way adds to the energy of motion, and of the two only E can push along the way." : "On a circle the change of velocity points to the center, at a right angle to the motion, and that is just how a magnetic push points.",
      };
    },
  ],
  3: [
    (r) => {
      const thing = r.pick(["superconducting rings", "closed loops of superconducting wire"]), short = thing.endsWith("rings") ? "rings" : "loops";
      return {
        question: `Two ${thing} carry currents and attract each other. There is no battery anywhere, and the ${short} have no resistance. So nobody holds the currents steady, and nothing wears them down. The ${short} come closer and gain motion. What happens to the currents and to the energy in the field?`,
        right: ["The currents drop, and the field's energy goes down", "Now nobody else can pay. The field must lose just as much energy as the motion gains."],
        wrong: [["The currents stay, and the field's energy goes up, as with batteries", "Then motion and field would both gain, and nobody would have lost anything.", "uncounted-payer"], ["The currents grow, because the loops help each other", "Then the field would gain even more. The change of flux works against the currents, not with them.", "uncounted-payer"]],
        solution: ["Make the list of who can hold energy: the motion and the field. There is no battery and no heat.", "The motion gains. So the field must lose just as much.", "How does it do that? The flux through each loop would grow as they come closer. That drives against the current, and the current drops."],
        sense: "With batteries the pull is the same at this moment. Only the one who pays is different.",
        because: "In a wire without resistance the flux through the loop cannot change. When the neighbor sends in more flux, the loop's own current must drop to make up for it.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says: “The electron in this atom is a small magnet that lines up in the field. So some battery must keep its moment going, and the energy that quantum mechanics needs is +μ B.” What is right?`,
        right: ["The energy is −μ B, because the moment needs no supply", "The electron's moment keeps its size by itself. So nobody else has to pay, and only the mechanical part is left."],
        wrong: [["The energy is +μ B, because every current needs a supply", "A current in copper does. The spin of an electron never runs down.", "uncounted-payer"], ["The energy is zero, because a magnetic field does no work", "Turning the electron over takes energy, and radio waves of just the right size can do it.", "field-does-work"]],
        solution: ["The sign was turned around by what the batteries pay. So ask whether there are any.", "The moment of an electron is a fixed property, like its charge. Nothing has to keep it up.", "So the energy is what it costs to turn it: lowest along the field, −μ B, and highest against it, +μ B."],
        sense: "In a hospital scanner the tiny magnets in your body point along the field a little more often than against it. That fits with the minus sign.",
        because: "Measure it: more of them settle along the field when it is cold. Things settle where the energy is lowest, so along the field must be the low side.",
      };
    },
    (r) => {
      const load = r.pick(["a crate", "a car door", "an old engine"]);
      return {
        question: `A crane magnet holds ${load} quite still, high up, for an hour. Its coil uses 3,000 watts all the time. How much of that goes into the load?`,
        right: ["None of it, for it all becomes heat", "Work is push times way, and the load does not move. The power is only the price of copper with resistance."],
        wrong: [["All of it, for holding is hard work", "Your arm gets tired from holding, but a table holds for years without any supply.", "field-does-work"], ["Half of it, and the rest is heat", "The half belongs to the energy of a field that is being built up. Here nothing is being built up or moved.", "forgot-half"]],
        solution: ["Energy goes into the load only when it moves against its weight. It does not move.", "The field is steady too, so no energy goes into it.", "What is left is the current in a wire with resistance. That is heat, all 3,000 watts."],
        sense: "With a superconducting coil it would take no power at all to hold the load, and with a permanent magnet neither.",
        because: "Compare the crate at the start of the hour and at the end. It is at the same height and at rest both times, so nothing has been added to it.",
      };
    },
  ],
};

/* ---------- 4. Current times flux ---------- */

const FLUX = "tesla-square meters";
function ownOnce(r: Random): Made | null {
  const I = r.pick([0.5, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 20]), F = r.pick([0.02, 0.05, 0.1, 0.2, 0.3, 0.4, 0.6, 0.8, 1.2, 1.5, 2]), U = (I * F) / 2, what = r.pick(["A coil", "The coil of a large relay", "The coil of a lifting magnet", "A coil in a power supply"]);
  if (r.chance(0.6)) return either(r, {
    question: `${what} carries ${amps(I)}. Its own field gives a flux of ${F} ${FLUX}, counted once for each turn. How much energy is stored in it?`,
    right: { value: U, why: `It is a circuit in its own field, so U = ½ × ${I} × ${F} = ${num(U)} J.` },
    wrong: [
      { value: I * F, why: "The half is missing. While the current was built up, the flux was on the average only half as large.", mistake: "forgot-half", work: [`${I} × ${F} = ${num(I * F)} J`] },
      { value: (I * I * F) / 2, why: "The current stands in the formula only once. Its second power is hidden in the flux, which is given.", mistake: "wrong-power", work: [`½ × ${I}² × ${F} = ${num((I * I * F) / 2)}`] },
      { value: F / (2 * I), why: "You divided by the current. More current with the same flux means more energy.", mistake: "upside-down", work: [`½ × ${F} / ${I} = ${num(F / (2 * I))}`] },
    ],
    typed: { unit: "J", hint: "For a circuit in its own field U = ½ × current × flux." },
    solution: ["The energy of currents is ½ × the sum of j·A. For one circuit that is ½ × current × its own flux.", `½ × ${I} × ${F} = ${num(U)} J.`],
    sense: `${U < 1 ? "Less than it takes to lift an apple by a meter" : `Enough to lift an apple by ${many(U, "meter")}, for an apple weighs about 1 newton`}. When such a circuit is broken, this energy jumps out as a spark.`,
    // Another way: build the current up in small steps. Each bit of flux costs the current that flows at that moment.
    proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += ((I * (i + 0.5)) / 1000) * (F / 1000); return sum; },
  });
  const find = r.chance(0.5), E = r.pick([0.2, 0.5, 1, 2, 3, 5, 8, 10]), v = (2 * E) / (find ? I : F);
  if (v > 60 || v < 0.01) return null;
  return either(r, {
    question: find ? `${what} carries ${amps(I)} and stores ${num(E)} J in its own field. How large is its flux, counted once for each turn?` : `${what} has a flux of ${F} ${FLUX} from its own field, counted once for each turn, and stores ${num(E)} J. How large is the current?`,
    right: { value: v, why: `${num(E)} = ½ × current × flux, so ${find ? "the flux" : "the current"} is 2 × ${num(E)} / ${find ? I : F} = ${num(v)}.` },
    wrong: [
      { value: v / 2, why: "The half got lost. The energy is ½ × current × flux, so twice the energy goes on top.", mistake: "forgot-half", work: [`${num(E)} / ${find ? I : F} = ${num(v / 2)}`] },
      { value: v / 4, why: "The half went in on the wrong side. Solve ½ × current × flux for the unknown, and a 2 comes out on top.", mistake: "upside-down", work: [`½ × ${num(E)} / ${find ? I : F} = ${num(v / 4)}`] },
      { value: 2 * E * (find ? I : F), why: "You multiplied. If one of the two is larger, the other must be smaller for the same energy.", mistake: "upside-down", work: [`2 × ${num(E)} × ${find ? I : F} = ${num(2 * E * (find ? I : F))}`] },
    ],
    typed: { unit: find ? "T·m²" : "amperes", hint: "Write down U = ½ × current × flux and put in what you know." },
    solution: [`U = ½ × current × flux. So ${num(E)} = ½ × ${find ? `${I} × flux` : `current × ${F}`}.`, `Twice the energy is current times flux: 2 × ${num(E)} = ${num(2 * E)}.`, `${num(2 * E)} / ${find ? I : F} = ${num(v)} ${find ? "T·m²" : v === 1 ? "ampere" : "amperes"}.`],
    sense: "Put it back into the formula, and the energy must come out again.",
    proof: () => solve((x) => { let sum = 0; for (let i = 0; i < 200; i++) sum += ((i + 0.5) / 200) * (1 / 200) * x * (find ? I : F); return sum - E; }, 0, 1000),
  });
}

function fluxLevelTwo(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const N = r.pick([1, 10, 20, 50]), w = r.pick([4, 5, 8, 10, 20]), l = r.pick([5, 10, 15, 20, 30]), I = r.pick([0.5, 1.5, 2, 4, 5, 10]), B = r.pick([0.1, 0.2, 0.3, 0.5, 0.8]), deg = r.pick([0, 0, 30, 40, 60]), c = Math.cos(deg * RAD), S = (w * l) / 1e4, U = N * I * B * S * c;
    if (w > l || U < 5e-3) return null;
    return either(r, {
      question: `${N === 1 ? "A loop" : `A flat coil of ${N} turns`}, ${w} cm by ${l} cm, carries ${amps(I)}. It sits in the field of a big magnet, ${B} T, ${deg === 0 ? "which goes straight through it" : `and its axis is tilted by ${deg}° away from the field`}. How large is the true energy of this pair of currents, apart from what each of them has alone?`,
      right: { value: U, why: `Current times the flux of the other's field: ${N === 1 ? "" : `${N} × `}${I} × ${B} × ${num(S)}${deg ? ` × ${num(c)}` : ""} = ${num(U)} J.` },
      wrong: [
        { value: U / 2, why: "The half belongs to a circuit in its own field. This field comes from the big magnet, and the pair is counted once.", mistake: "forgot-half", work: [`½ × ${num(U)} = ${num(U / 2)} J`] },
        ...(deg ? [{ value: U / c, why: `You counted the whole field. Only the part straight through the loop makes flux, and at ${deg}° that is ${num(c)} of it.`, mistake: "one-part-only", work: [`${N === 1 ? "" : `${N} × `}${I} × ${B} × ${num(S)} = ${num(U / c)}`] }] : []),
        ...(N > 1 ? [{ value: U / N, why: `The flux goes through each of the ${N} turns, so it counts ${N} times.`, mistake: "one-part-only", work: [`${I} × ${num(U / N / I)} = ${num(U / N)}`] }] : []),
        { value: U * 100, why: "The area went in wrong. Centimeters times centimeters must be divided by 10,000.", mistake: "raw-number", work: [`${w} × ${l} / 100 = ${num((w * l) / 100)} m²`] },
      ],
      typed: { unit: "J", hint: "Energy = current × flux of the other's field through the loop. Whose field is it, and does the half belong here?" },
      solution: [`Area: ${w / 100} × ${l / 100} = ${num(S)} m².`, `Flux through ${N === 1 ? "the loop" : "each turn"}: ${B}${deg ? ` × ${num(c)}` : ""} × ${num(S)} = ${num(B * c * S)} T·m².`, `The field belongs to another magnet, so there is no half: energy = ${N === 1 ? "" : `${N} × `}${I} × ${num(B * c * S)} = ${num(U)} J.`],
      sense: "It is +μ B cos θ again, with μ = turns × current × area. For the pushes on the loop take the same number with a minus.",
      // Another way: go around the wire and add up A, with A = B r/2 around the middle of the field. From above, a tilted loop looks narrower.
      proof: () => { const a = ((w / 100) * c) / 2, b = l / 200; return N * I * onceAround((x, y) => [(-B * y) / 2, (B * x) / 2], [[a, -b], [a, b], [-a, b], [-a, -b]]); },
    });
  }
  if (kind === 1) {
    const k = r.pick([0.5, 1.5, 2, 3, 4, 5]), U1 = r.pick([0.2, 0.4, 0.5, 0.8, 1.2, 2, 3, 4, 6]), U2 = U1 * k * k;
    return either(r, {
      question: `A coil without iron stores ${num(U1)} J. Now you ${k < 1 ? "turn the current down to half" : `make the current ${twiceOr(k)} as large`}. How much energy does it store then?`,
      right: { value: U2, why: `Its flux comes from its own current, so both factors in ½ × current × flux become ${num(k)} times as large. ${num(k)} × ${num(k)} = ${num(k * k)}.` },
      wrong: [
        { value: U1 * k, why: "You changed the current and left the flux as it was. But the flux is made by this very current, so it changes too.", mistake: "wrong-power", work: [`${num(U1)} × ${num(k)} = ${num(U1 * k)}`] },
        { value: (U1 * k * k) / 2, why: "The half is already in the number you were given. Do not take it twice.", mistake: "forgot-half", work: [`½ × ${num(U1)} × ${num(k * k)} = ${num((U1 * k * k) / 2)}`] },
        { value: U1 * k ** 3, why: "One factor too many. Current and flux are two things, not three.", mistake: "wrong-power", work: [`${num(U1)} × ${num(k)}³ = ${num(U1 * k ** 3)}`] },
      ],
      typed: { unit: "J", hint: "What happens to the flux when the current changes?" },
      solution: ["The energy is ½ × current × its own flux.", `The current is ${num(k)} times as large. The flux is made by this current, so it is ${num(k)} times as large too.`, `Together ${num(k)} × ${num(k)} = ${num(k * k)}, and ${num(U1)} × ${num(k * k)} = ${num(U2)} J.`],
      sense: "With iron it would be less, because the iron is full at about 2 tesla.",
      proof: () => { const build = (top: number) => { let s = 0; for (let i = 0; i < 1000; i++) s += ((top * (i + 0.5)) / 1000) * (top / 1000); return s; }; return (U1 * build(k)) / build(1); },
    });
  }
  const n = r.pick([1000, 2000, 2500, 4000, 5000]), L = r.pick([20, 30, 40, 50]), S = r.pick([5, 10, 12, 20, 25, 30]), I = r.pick([2, 3, 4, 5, 6, 8, 10]), N = (n * L) / 100, B = K * n * I, F = N * B * S * 1e-4, U = (I * F) / 2;
  if (U < 0.004) return null;
  return either(r, {
    question: `A long coil without iron has ${num(N)} turns of ${S} square centimeters each. With ${amps(I)} its own field inside is ${num(B * 1e3)} millitesla. How much energy does it store?`,
    right: { value: U, why: `The flux, counted once for each turn, is ${num(N)} × ${num(B)} × ${num(S / 1e4)} = ${num(F)} T·m². And ½ × ${I} × ${num(F)} = ${num(U)} J.` },
    wrong: [
      { value: 2 * U, why: "The half is missing. The coil sits in its own field, and that field had to be built up from nothing.", mistake: "forgot-half", work: [`${I} × ${num(F)} = ${num(2 * U)} J`] },
      { value: U / N, why: `The flux goes through all ${num(N)} turns, and it counts once for each of them.`, mistake: "one-part-only", work: [`½ × ${I} × ${num(F / N)} = ${num(U / N)} J`] },
      { value: F, why: "That is the flux. Multiply by half the current to get the energy.", mistake: "stopped-early", work: [`${num(N)} × ${num(B)} × ${num(S / 1e4)} = ${num(F)}`] },
      { value: U * 100, why: "The area went in wrong. A square meter has 10,000 square centimeters.", mistake: "raw-number", work: [`${S} / 100 = ${num(S / 100)} m²`] },
    ],
    typed: { unit: "J", hint: "First the flux: field × area, once for each turn. Then U = ½ × current × flux." },
    solution: [`Flux through one turn: ${num(B)} × ${num(S / 1e4)} = ${num(F / N)} T·m².`, `Counted once for each of the ${num(N)} turns: ${num(F)} T·m².`, `It is the coil's own field, so U = ½ × ${I} × ${num(F)} = ${num(U)} J.`],
    sense: "Coils without iron hold little energy. A battery of the same size holds many thousand times as much, but a coil can give its energy back within a moment.",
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
      question: `A flat rectangular coil of ${N === 1 ? "one turn" : `${N} turns`} hangs so that its lower edge, ${w} cm long, is between the poles of a magnet. The field there is ${B} T and goes straight through the coil, and above the poles there is none. The coil reaches ${x} cm deep into the field and carries ${amps(I)}. How hard is it pulled?`,
      right: { value: F, why: `One meter deeper would add a flux of ${B} × ${w / 100} = ${num((B * w) / 100)} for each turn. Force = current × flux gained for each meter: ${N === 1 ? "" : `${N} × `}${I} × ${num((B * w) / 100)} = ${num(F)} N.` },
      wrong: [
        { value: (F * x) / 100, why: "That is the energy, current times flux. The force is how fast it grows when the coil goes deeper.", mistake: "slope-for-height", work: [`${N === 1 ? "" : `${N} × `}${I} × ${B} × ${w / 100} × ${x / 100} = ${num((F * x) / 100)} J`] },
        { value: F / 2, why: "The half belongs to a coil in its own field. This field is the magnet's.", mistake: "forgot-half", work: [`½ × ${num(F)} = ${num(F / 2)}`] },
        ...(N > 1 ? [{ value: F / N, why: `That is the push on one wire. ${N} of them run along the lower edge.`, mistake: "one-part-only", work: [`${I} × ${B} × ${w / 100} = ${num(F / N)}`] }] : []),
        { value: F * 100, why: `The edge is ${w} cm long. In meters that is ${w / 100}.`, mistake: "raw-number", work: [`${N === 1 ? "" : `${N} × `}${I} × ${B} × ${w} = ${num(F * 100)}`] },
      ],
      typed: { unit: "N", hint: "Move the coil down by a little in your mind, with its current held steady. By how much does current times flux grow?" },
      solution: [`The energy with everything counted is current × flux. At a depth x the flux through each turn is ${B} × ${w / 100} × x.`, "With the current held steady, the force is the rate at which this grows along the way.", `For each meter deeper it grows by ${N === 1 ? "" : `${N} × `}${I} × ${B} × ${w / 100} = ${num(F)} J. That is ${num(F)} N.`, `How deep it hangs already, ${x} cm, does not matter.`],
      sense: `The old rule says the same: ${N === 1 ? "one wire" : `${N} wires`} of ${w} cm across a field, each pushed with I B times its length. Scales built like this have measured fields very exactly.`,
      // Another way: the pushes on the wires. Only the lower edge counts, for the two sides cancel.
      proof: () => { let sum = 0; for (let wire = 0; wire < N; wire++) for (let i = 0; i < 20; i++) sum += I * B * (w / 100 / 20); return sum; },
    });
  }
  const I1 = r.pick([2, 3, 4, 5]), I2 = r.pick([2, 3, 4, 5, 6]), L1 = r.pick([0.02, 0.03, 0.04, 0.05]), L2 = r.pick([0.02, 0.04, 0.05, 0.06]), M = r.pick([0.005, 0.01, 0.015, 0.02]), same = r.chance(0.5), s = same ? 1 : -1, F1 = L1 * I1, F2 = L2 * I2, F12 = M * I2, own1 = (I1 * F1) / 2, own2 = (I2 * F2) / 2, pair = I1 * F12, U = own1 + own2 + s * pair;
  if (M * M >= L1 * L2 * 0.6 || Math.abs(U) < 0.02) return null;
  return either(r, {
    question: `Coil 1 carries ${amps(I1)}, and its own flux is ${num(F1)} T·m². Coil 2 carries ${amps(I2)}, and its own flux is ${num(F2)} T·m². Coil 2 also sends a flux of ${num(F12)} T·m² through coil 1, ${same ? "in the same direction as coil 1's own" : "against coil 1's own"}. All are counted once for each turn. How much energy is in the field of both together?`,
    right: { value: U, why: `Each coil in its own field: ½ × ${I1} × ${num(F1)} = ${num(own1)} J and ½ × ${I2} × ${num(F2)} = ${num(own2)} J. The pair, once: ${I1} × ${num(F12)} = ${num(pair)} J, with a ${same ? "plus" : "minus"}. In all ${num(U)} J.` },
    wrong: [
      { value: own1 + own2 + (s * pair) / 2, why: "The pair has no half left. In ½ × the sum of j·A it comes twice, once from each side, and that makes it whole.", mistake: "forgot-half", work: [`${num(own1)} + ${num(own2)} ${same ? "+" : "−"} ½ × ${num(pair)} = ${num(own1 + own2 + (s * pair) / 2)}`] },
      { value: own1 + own2, why: "You left out that each coil also sits in the field of the other.", mistake: "one-part-only", work: [`${num(own1)} + ${num(own2)} = ${num(own1 + own2)}`] },
      { value: 2 * own1 + 2 * own2 + s * pair, why: "The own parts need their half, because each field had to be built up from nothing.", mistake: "forgot-half", work: [`${num(2 * own1)} + ${num(2 * own2)} ${same ? "+" : "−"} ${num(pair)} = ${num(2 * own1 + 2 * own2 + s * pair)}`] },
      { value: own1 + own2 - s * pair, why: `The part of the pair has the wrong sign. The two fluxes ${same ? "help each other" : "work against each other"}.`, mistake: "upside-down", work: [`${num(own1)} + ${num(own2)} ${same ? "−" : "+"} ${num(pair)} = ${num(own1 + own2 - s * pair)}`] },
    ],
    typed: { unit: "J", hint: "Three parts: each coil in its own field, with a half, and the pair, counted once." },
    solution: [`Coil 1 in its own field: ½ × ${I1} × ${num(F1)} = ${num(own1)} J.`, `Coil 2 in its own field: ½ × ${I2} × ${num(F2)} = ${num(own2)} J.`, `Coil 1 in the field of coil 2: ${I1} × ${num(F12)} = ${num(pair)} J. No half, for the pair is counted once.`, `The fluxes ${same ? "point the same way, so it is added" : "point opposite ways, so it is taken away"}: ${num(own1)} + ${num(own2)} ${same ? "+" : "−"} ${num(pair)} = ${num(U)} J.`],
    sense: "You need not ask for the flux that coil 1 sends through coil 2. Times the other current it gives the same number, for the pair is one pair.",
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
    question: `Electrons can take two ways to a screen, and ${r.pick(["a thin hidden coil sits", "a thin iron whisker stands", "a thin sealed magnet sits"])} between the ways. It holds a flux of ${say} ${TM}. By how many stripes does the pattern move? One unit h/q is 4.14 × 10⁻¹⁵ ${TM}.`,
    right: { value: f, why: `One unit of flux moves the pattern by one stripe, and ${num(F * 1e15)} / 4.14 = ${num(f)}.` },
    wrong: [
      { value: 1 / f, why: "The division is upside down. More flux must move the stripes farther.", mistake: "upside-down", work: [`4.14 / ${num(F * 1e15)} = ${num(1 / f)}`] },
      { value: f * 2 * PI, why: "That is the phase in radians, (q/ħ) × flux. One full turn is 6.28 radians, and one full turn is one stripe.", mistake: "turns-and-angles", work: [`${num(f)} × 6.28 = ${num(f * 2 * PI)}`] },
      { value: 0, why: "No electron touches the field, and still the phase between the two ways changes. It asks only for the flux in between.", mistake: "only-where-b-is", work: ["No field on the way, so nothing moves"] },
      { value: 2 * f, why: "You used half a unit, h/(2q). That unit belongs to rings of superconductor. For the stripes it is the whole h/q.", mistake: "turns-and-angles", work: [`${num(F * 1e15)} / 2.07 = ${num(2 * f)}`] },
    ],
    typed: { unit: "stripes", hint: "How many units of h/q is the flux?" },
    solution: ["The two arrows are turned against each other by (q/ħ) × flux. That is one full turn for each unit h/q.", "A full turn brings each bright stripe to the place of the next one.", `So the shift is ${num(F * 1e15)} / 4.14 = ${num(f)} stripes.`],
    sense: f < 1 ? "Less than one unit of flux, so less than one stripe." : Number.isInteger(f) ? "A whole number: the picture looks just as with the coil off, though every stripe has moved." : "More than one unit of flux, so more than one stripe. By eye you would see only what is left after the whole ones.",
    proof: () => turnsFor(F),
  }, 0.35, (v) => (v === 0 ? "Not at all" : v === 1 ? "By one stripe" : `${num(v)} stripes`));
  if (kind === 1) {
    if (f > 1) return null;
    return either(r, {
      question: `Between the two ways of an electron lies a flux of ${say} ${TM}. By how many degrees does it turn the arrow of the one way against that of the other? One unit h/q is 4.14 × 10⁻¹⁵ ${TM}.`,
      right: { value: f * 360, why: `The flux is ${num(f)} of a unit, and a unit is one full turn: ${num(f)} × 360 = ${num(f * 360)} degrees.` },
      wrong: [
        { value: f * 180, why: "One unit h/q is a whole turn, 360 degrees, and not half a turn.", mistake: "turns-and-angles", work: [`${num(f)} × 180 = ${num(f * 180)}`] },
        { value: f * 2 * PI, why: "That is the angle in radians. A full turn is 6.28 of them, or 360 degrees.", mistake: "turns-and-angles", work: [`${num(f)} × 6.28 = ${num(f * 2 * PI)}`] },
        { value: 360 / f, why: "The division is upside down. Less than a unit of flux must give less than a full turn.", mistake: "upside-down", work: [`360 / ${num(f)} = ${num(360 / f)}`] },
        { value: 0, why: "The electrons do not touch the field. But the phase asks for the flux between the ways, and that is there.", mistake: "only-where-b-is", work: ["No field on the way, so no change"] },
      ],
      typed: { unit: "degrees", hint: "One unit h/q turns the arrow once all the way around." },
      solution: [`In units of h/q the flux is ${num(F * 1e15)} / 4.14 = ${num(f)}.`, "Each unit is one full turn of the one arrow against the other, 360 degrees.", `${num(f)} × 360 = ${num(f * 360)} degrees.`],
      sense: f === 0.5 ? "Just opposite. Where the arrows helped each other before, they now cancel: bright becomes dark." : f < 0.5 ? "Less than half a turn. The stripes have moved a bit, and none has reached the place of the next dark one." : "More than half a turn, so the dark stripes have already moved past the old bright places.",
      proof: () => turnsFor(F) * 360,
    });
  }
  return either(r, {
    question: `You want to move the electron stripes by ${amount} with a hidden coil between the two ways. How much flux does it take, in units of 10⁻¹⁵ ${TM}? One unit h/q is 4.14 of these.`,
    right: { value: F * 1e15, why: `One stripe takes 4.14, so it is ${num(f)} × 4.14 = ${num(F * 1e15)}.` },
    wrong: [
      { value: 4.14 / f, why: "You divided. A larger shift must take more flux.", mistake: "upside-down", work: [`4.14 / ${num(f)} = ${num(4.14 / f)}`] },
      { value: (F * 1e15) / (2 * PI), why: "You used ħ/q. That moves the arrow by one radian, and a stripe takes a full turn of 6.28 radians.", mistake: "turns-and-angles", work: [`${num(F * 1e15)} / 6.28 = ${num((F * 1e15) / (2 * PI))}`] },
      { value: (F * 1e15) / 2, why: "Half a unit, h/(2q), makes half a turn of the arrow, and so half a stripe.", mistake: "turns-and-angles", work: [`${num(f)} × 2.07 = ${num((F * 1e15) / 2)}`] },
    ],
    typed: { unit: "units of 10⁻¹⁵ T·m²", hint: "One unit of flux moves the pattern by exactly one stripe." },
    solution: ["One unit h/q makes one full turn of phase, and that moves the pattern by one stripe.", `So a shift of ${amount} takes ${num(f)} × 4.14 = ${num(F * 1e15)}, in units of 10⁻¹⁵ ${TM}.`],
    sense: "One unit is a tiny flux. The Earth's field sends about that much through a square with sides of a hundredth of a millimeter.",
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
      question: `A thin hidden coil has a cross-section of ${S} × 10⁻¹³ square meters. Which field inside it moves the electron stripes by ${want}? One unit of flux, h/q, is 4.14 × 10⁻¹⁵ ${TM}.`,
      right: { value: B, why: `The flux must be ${times}4.14 × 10⁻¹⁵, and divided by the area that is ${num(B / 1e3)} T, or ${num(B)} millitesla.` },
      wrong: [
        ...(f === 1 ? [] : [{ value: B / f, why: "That is the field for one stripe.", mistake: "one-part-only", work: [`4.14 × 10⁻¹⁵ / (${S} × 10⁻¹³) = ${num(B / f / 1e3)} T`] }]),
        { value: B / (2 * PI), why: "You used ħ/q, which turns the arrow by one radian only. A stripe takes a full turn.", mistake: "turns-and-angles", work: [`${times}6.59 × 10⁻¹⁶ / (${S} × 10⁻¹³) = ${num(B / 1e3 / (2 * PI))} T`] },
        { value: 1e3 / B, why: "The division is upside down. A thicker coil needs a weaker field, so the area belongs below the line.", mistake: "upside-down", work: [`${S} × 10⁻¹³ / (${times}4.14 × 10⁻¹⁵) = ${num(1e3 / B)}`] },
        { value: B / 2, why: "You used h/(2q). That is the unit for superconducting rings. A stripe takes a whole h/q.", mistake: "turns-and-angles", work: [`${times}2.07 × 10⁻¹⁵ / (${S} × 10⁻¹³) = ${num(B / 2e3)} T`] },
      ],
      typed: { unit: "millitesla", hint: "Flux = field × area. How much flux does this shift take?" },
      solution: [`One stripe takes one unit of flux, h/q. ${f === 1 ? "That is 4.14 × 10⁻¹⁵ T·m²." : `Here it is ${num(f)} × 4.14 × 10⁻¹⁵ = ${num(f * UNIT)} T·m².`}`, "Flux is field times area, so the field is flux divided by area.", `${num(f * UNIT)} / (${S} × 10⁻¹³) = ${num(B / 1e3)} T, or ${num(B)} millitesla.`],
      sense: `A round coil of this size is about ${num(2 * Math.sqrt((S * 1e-13) / PI) * 1e6, 2)} × 10⁻⁶ m thick, far thinner than a hair. Iron holds up to 2 tesla, so a whisker of iron would do far more than that.`,
      proof: () => solve((b) => turnsFor(b * 1e-3 * S * 1e-13) - f, 0, 1e4),
    });
  }
  if (kind === 1) {
    const d = r.pick([20, 30, 40, 50, 60, 80, 100]), B = r.pick([0.3, 0.5, 0.8, 1, 1.5, 2]), a = (d / 2) * 1e-9, F = PI * a * a * B, n = F / UNIT;
    if (n < 0.1) return null;
    return either(r, {
      question: `Instead of a coil, someone uses a round iron whisker ${d} millionths of a millimeter thick, with a field of ${B} T in it. By how many stripes does it move the pattern? One unit of flux, h/q, is 4.14 × 10⁻¹⁵ ${TM}.`,
      right: { value: n, why: `The radius is ${num(d / 2)} × 10⁻⁹ m, so the flux is π r² B = ${num(F)} T·m². Divided by 4.14 × 10⁻¹⁵ that is ${num(n)} stripes.` },
      wrong: [
        { value: 4 * n, why: "You took the thickness for the radius. Half of it is the radius, and the area goes with the square.", mistake: "raw-number", work: [`π × (${d} × 10⁻⁹)² × ${B} = ${num(4 * F)}`, `${num(4 * F)} / (4.14 × 10⁻¹⁵) = ${num(4 * n)}`] },
        { value: n * 2 * PI, why: "That is the phase in radians. Each 6.28 of them make one stripe.", mistake: "turns-and-angles", work: [`${num(n)} × 6.28 = ${num(n * 2 * PI)}`] },
        { value: n / PI, why: "The π in the area of a circle is missing.", mistake: "one-part-only", work: [`(${num(d / 2)} × 10⁻⁹)² × ${B} = ${num(F / PI)}`] },
        { value: 0, why: "The electrons never enter the whisker. But the flux in it lies between their two ways, and that counts.", mistake: "only-where-b-is", work: ["No field on the way, so no shift"] },
      ],
      typed: { unit: "stripes", hint: "First the flux: the area of the round cross-section times the field. Then count it in units of h/q." },
      solution: [`Radius: half of ${d} millionths of a millimeter, which is ${num(d / 2)} × 10⁻⁹ m.`, `Flux: π × (${num(d / 2)} × 10⁻⁹)² × ${B} = ${num(F)} T·m².`, `In units of h/q: ${num(F)} / (4.14 × 10⁻¹⁵) = ${num(n)}. One unit is one stripe.`],
      sense: "The first experiment, in 1960, used a whisker about a thousandth of a millimeter thick. At 2 tesla that is hundreds of stripes.",
      proof: () => turnsFor(area((x) => 2 * Math.sqrt(Math.max(a * a - x * x, 0)) * B, -a, a)),
    }, 0.35, (v) => (v === 0 ? "Not at all" : `${num(v)} ${v === 1 ? "stripe" : "stripes"}`));
  }
  const s1 = r.pick([0.62, 1.04, 1.45, 2.07, 2.9, 3.31]), other = r.pick([-1, -0.5, 0.5, 0.25]), s2 = round(s1 * other, 3), n = (s1 - s2) / 4.14;
  return either(r, {
    question: `Two ways for electrons lead past a hidden coil, one on each side. Added up along the first way, A gives ${num(s1)} × 10⁻¹⁵ T·m². Along the second way, also from the source to the screen, it gives ${num(s2)} × 10⁻¹⁵ T·m². By how many stripes does the pattern move? One unit h/q is 4.14 × 10⁻¹⁵ T·m².`,
    right: { value: n, why: `Only the difference between the two ways counts: ${num(s1)} − ${s2 < 0 ? `(${num(s2)})` : num(s2)} = ${num(s1 - s2)}. In units of 4.14 that is ${num(n)}.` },
    wrong: [
      { value: Math.abs(s1 + s2) / 4.14, why: "You added the two. The stripes depend on how far one arrow is turned against the other, so take the difference.", mistake: "upside-down", work: [`${num(s1)} ${s2 < 0 ? "−" : "+"} ${num(Math.abs(s2))} = ${num(s1 + s2)}`, `${num(Math.abs(s1 + s2))} / 4.14 = ${num(Math.abs(s1 + s2) / 4.14)}`] },
      { value: s1 / 4.14, why: "That is the first way alone. The arrow of the second way has turned as well.", mistake: "one-part-only", work: [`${num(s1)} / 4.14 = ${num(s1 / 4.14)}`] },
      { value: n * 2 * PI, why: "That is the difference in radians. A full turn of 6.28 makes one stripe.", mistake: "turns-and-angles", work: [`${num(n)} × 6.28 = ${num(n * 2 * PI)}`] },
    ],
    typed: { unit: "stripes", hint: "Each way turns its own arrow. What counts is by how much more the one is turned than the other." },
    solution: ["Along each way the arrow is turned by (q/ħ) × the sum of A along it.", `The stripes ask for the difference: ${num(s1)} − ${s2 < 0 ? `(${num(s2)})` : num(s2)} = ${num(s1 - s2)}, in units of 10⁻¹⁵ T·m².`, "Out along the one way and back along the other is a closed loop, so this difference is the flux between the ways.", `${num(s1 - s2)} / 4.14 = ${num(n)} stripes.`],
    sense: "With another choice of A both numbers would be different, and their difference would be the same.",
    proof: () => { const phase = (sum: number) => (sum * 1e-15 * q) / (h / (2 * PI)); return (phase(s1) - phase(s2)) / (2 * PI); },
  }, 0.35, (v) => (v === 0 ? "Not at all" : `${num(v)} ${v === 1 ? "stripe" : "stripes"}`));
}

function shiftStretch(r: Random): Made | null {
  const kind = r.int(0, 3);
  if (kind === 0) {
    const lam = r.pick([4, 5, 6, 8, 10]), D = r.pick([1, 1.5, 2, 3]), d = r.pick([0.5, 0.8, 2, 4, 5]), f = r.pick([0.25, 0.5, 0.75, 1.5, 2.5]), gap = (lam * 1e-12 * D) / (d * 1e-6), F = f * UNIT;
    return either(r, {
      question: `Electrons with a wavelength of ${lam} × 10⁻¹² m go through two slits ${num(d)} millionths of a meter apart to a screen ${num(D)} m behind them. A hidden coil between the ways holds ${num(F * 1e15)} × 10⁻¹⁵ T·m². How far do the stripes move on the screen, in millionths of a meter? One unit h/q is 4.14 × 10⁻¹⁵ T·m².`,
      right: { value: f * gap * 1e6, why: `The stripes are λ/d × distance = ${num(gap * 1e6)} millionths of a meter apart. The flux is ${num(f)} units, so they move by ${num(f)} × ${num(gap * 1e6)} = ${num(f * gap * 1e6)}.` },
      wrong: [
        { value: gap * 1e6, why: `That is the distance from one stripe to the next. The flux moves them by ${num(f)} of it.`, mistake: "stopped-early", work: [`${lam} × 10⁻¹² × ${num(D)} / (${num(d)} × 10⁻⁶) = ${num(gap)} m`] },
        { value: (gap * 1e6) / f, why: "You divided by the number of units. More flux must move the stripes farther.", mistake: "upside-down", work: [`${num(gap * 1e6)} / ${num(f)} = ${num((gap * 1e6) / f)}`] },
        { value: 2 * PI * f * gap * 1e6, why: "The phase went in as radians. One stripe is one full turn, 6.28 radians.", mistake: "turns-and-angles", work: [`${num(f)} × 6.28 × ${num(gap * 1e6)} = ${num(2 * PI * f * gap * 1e6)}`] },
      ],
      typed: { unit: "millionths of a meter", hint: "Two steps: how far apart are the stripes, and by how many of them does the flux move the pattern?" },
      solution: [`Neighboring stripes are an angle λ/d apart: ${lam} × 10⁻¹² / (${num(d)} × 10⁻⁶) = ${num((lam * 1e-12) / (d * 1e-6))}.`, `At ${num(D)} m that is ${num(gap)} m, or ${num(gap * 1e6)} millionths of a meter.`, `The flux is ${num(F * 1e15)} / 4.14 = ${num(f)} units of h/q, so the pattern moves by ${num(f)} stripes.`, `${num(f)} × ${num(gap * 1e6)} = ${num(f * gap * 1e6)} millionths of a meter.`],
      sense: "Nobody sees that with the naked eye. Such pictures are magnified thousands of times in an electron microscope.",
      // Another way: at which place on the screen do the two ways end in step once more? The longer way must make up for the phase of the flux.
      proof: () => 1e6 * D * solve((sin) => (d * 1e-6 * sin) / (lam * 1e-12) - turnsFor(F), 0, 0.01),
    });
  }
  if (kind === 1) {
    const v = r.pick([1, 2, 3, 4, 5]), B = r.pick([2, 4, 5, 8, 10, 20]), w = r.pick([1, 2, 3, 5, 10]), p = me * v * 1e7, angle = (q * B * 1e-6 * w * 1e-3) / p;
    if (angle > 0.05) return null;
    return either(r, {
      question: `Right behind the two slits, all electrons now cross a strip of field, ${B} millionths of a tesla strong and ${w} mm wide. They fly at ${v === 1 ? "" : `${v} × `}10⁷ m/s, so their momentum is ${num(p)} kg·m/s. By which angle does the whole pattern turn aside, in millionths of a radian?`,
      right: { value: angle * 1e6, why: `The phases give q B w λ/h, and with λ = h/p that is q B w/p = ${num(angle)} radians. The old force q v B gives the same.` },
      wrong: [
        { value: angle * 2 * PI * 1e6, why: "You used ħ in place of h. The pattern moves by one stripe for each full turn of phase.", mistake: "turns-and-angles", work: [`${num(angle)} × 6.28 = ${num(angle * 2 * PI)}`] },
        { value: 0, why: "Both ways cross the strip, but between them lies a piece of it, w wide and d high, full of field. So their phases do differ.", mistake: "one-part-only", work: ["Both ways cross the same field, so nothing changes"] },
        { value: angle * 1e9, why: `The strip is ${w} mm wide. In meters that is ${w / 1000}.`, mistake: "raw-number", work: [`1.6 × 10⁻¹⁹ × ${B} × 10⁻⁶ × ${w} / (${num(p)}) = ${num(angle * 1000)}`] },
      ],
      typed: { unit: "millionths of a radian", hint: "Do it with the phases or with the old force: sideways momentum q B w, divided by the momentum forward." },
      solution: [`With slits d apart, the flux between the two ways is B w d. The pattern moves by B w d/(h/q) stripes, and a stripe is an angle λ/d. The d drops out: q B w λ/h.`, "De Broglie says λ = h/p. So the angle is q B w/p.", `q B w = 1.6 × 10⁻¹⁹ × ${B} × 10⁻⁶ × ${w / 1000} = ${num(q * B * 1e-6 * w * 1e-3)}. That is also what the force q v B gives in the time w/v.`, `Divided by ${num(p)} it is ${num(angle)}, or ${num(angle * 1e6)} millionths of a radian.`],
      sense: "The distance of the slits is not needed. That is the sign of an ordinary push: the whole pattern turns, outline and stripes together.",
      // Another way: fly through the strip in small steps, with the force from the side.
      proof: () => { const end = moving({ vx: v * 1e7 }, (b) => [(q * b.vy * B * 1e-6) / me, (-q * b.vx * B * 1e-6) / me], (b) => b.x >= w * 1e-3, (w * 1e-3) / (v * 1e7) / 500); return -1e6 * Math.atan2(end.vy, end.vx); },
    });
  }
  if (kind === 2) {
    const n = r.int(1, 9), cold = r.pick(["A tiny ring magnet is wrapped in a superconductor", "Around a hidden coil lies a thin superconducting tube, and it is cold"]), odd = n % 2 === 1;
    return {
      question: `${cold}. It lets the flux be only a whole number of half units, h/(2q). This time it holds ${n} of these half units. How does the pattern of the electrons look, compared with no flux at all?`,
      right: { text: odd ? "Bright and dark have changed places" : "Just the same", value: odd ? "swapped" : "same", why: odd ? (n === 1 ? "One half unit is half a turn. Where the two arrows helped each other, they now cancel." : `${n} half units are ${num(n / 2)} turns. The whole turns do not show, and half a turn is left.`) : `${n} half units are ${n / 2} full ${n === 2 ? "turn" : "turns"}, and a full turn brings each stripe to the place of the next.` },
      wrong: [
        { text: odd ? "Just the same" : "Bright and dark have changed places", value: odd ? "same" : "swapped", why: odd ? "You counted each half unit as a full turn. A full turn takes h/q, two of these." : "An odd number of half units would do that. With an even number whole turns are made.", mistake: "turns-and-angles", work: [odd ? `${n} × 360° = ${num(n * 360)}°` : "Half units, so half turns"] },
        { text: "The stripes are gone", value: "gone", why: "That would need a phase that is different for each electron. Here all get the same.", mistake: "phase-is-not-length" },
        { text: "Moved by a quarter of a stripe", value: "quarter", why: "Half a unit of flux is half a turn, so half a stripe. A quarter cannot happen with these fluxes.", mistake: "turns-and-angles" },
      ],
      solution: ["One whole unit h/q is one full turn of phase, and one stripe.", `So ${n === 1 ? "one half unit is" : `${n} half units are`} ${num(n / 2)} ${n === 2 ? "turn" : "turns"}.`, `Whole turns do not show. What is left is ${odd ? "half a turn: where the arrows helped each other, they now cancel" : "nothing"}.`],
      sense: "In 1986 just these two pictures were seen, and nothing in between. That proved two things at once: the shift without a field, and the half units of the superconductor.",
      proof: () => { const bright = Math.cos((PI * n) / 2) ** 2; return bright > 0.5 ? "same" : "swapped"; },
    };
  }
  const V = r.pick([2, 5, 8, 10, 20, 30, 50]), len = r.pick([2, 5, 10, 20, 50]), v = r.pick([1, 2, 5, 10]), t = (len * 1e-3) / (v * 1e7), n = (q * V * 1e-6 * t) / h;
  if (n < 0.05 || n > 20) return null;
  return either(r, {
    question: `One of the two ways leads through a metal tube ${len} mm long, the other passes beside it. The tube is at ${V} millionths of a volt, so there is a potential in it, but no field. The electrons fly at ${v === 10 ? "10⁸" : `${v} × 10⁷`} m/s. By how many stripes does the pattern move? Take q = 1.6 × 10⁻¹⁹ C and h = 6.63 × 10⁻³⁴ J·s.`,
    right: { value: n, why: `The electrons are in the tube for ${num(t)} s. The phase is q φ t/ħ, which is q φ t/h = ${num(n)} full turns.` },
    wrong: [
      { value: n * 2 * PI, why: "That is the phase in radians. Divide by h, not by ħ, to get full turns.", mistake: "turns-and-angles", work: [`${num(n)} × 6.28 = ${num(n * 2 * PI)}`] },
      { value: 0, why: "In the tube there is no field and no force. But the phase asks for the potential, and that is not zero there.", mistake: "only-where-b-is", work: ["No field, no force, no change"] },
      { value: n * 1000, why: `The tube is ${len} mm long. In meters that is ${len / 1000}.`, mistake: "raw-number", work: [`${len} / ${v === 10 ? "10⁸" : `(${v} × 10⁷)`} = ${num(t * 1000)} s`] },
    ],
    typed: { unit: "stripes", hint: "An electric potential turns the arrow by (q/ħ) × φ for each second. How long is the electron inside?" },
    solution: [`Time in the tube: ${len / 1000} m / ${v === 10 ? "10⁸" : `(${v} × 10⁷)`} m/s = ${num(t)} s.`, "An electric potential turns the arrow by q φ/ħ radians in each second. In full turns that is q φ/h.", `1.6 × 10⁻¹⁹ × ${V} × 10⁻⁶ × ${num(t)} / (6.63 × 10⁻³⁴) = ${num(n)} turns.`, `Each full turn of the one arrow against the other is one stripe: ${num(n)}.`],
    sense: "It is the twin of the hidden coil: again a potential without a field, and again the stripes know about it.",
    // Another way: in the tube the electron has a different energy. Count the extra swings of its wave while it flies through.
    proof: () => { let turns = 0; for (let i = 0; i < 1000; i++) turns += ((q * V * 1e-6) / h) * (t / 1000); return turns; },
  }, 0.35, (x) => (x === 0 ? "Not at all" : `${num(x)} ${x === 1 ? "stripe" : "stripes"}`));
}

/* ---------- 6. A field that is not there ---------- */

const hidden: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [now, before] = r.pick([["You turn the current in it around", "to the left"], ["You turn the current in it around", "to the right"]] as const), back = before.endsWith("left") ? "to the right" : "to the left", f = r.pick([0.2, 0.3, 0.4]);
      return {
        question: `A thin coil is hidden between the two ways of the electrons, and none of them can touch it. Its flux has moved the stripes ${before} by ${f} of a stripe, compared with no current. ${now}. Where are the stripes then?`,
        right: [`Moved ${back} by ${f} of a stripe`, "The flux points the other way, so A circles the other way around, and the phase between the two ways changes its sign."],
        wrong: [["Back where they were without a current", "That would be with no flux at all. The flux is as large as before, only turned around.", "one-part-only"], [`Still moved ${before} by ${f} of a stripe`, "The phase follows the flux with its sign. Turn the flux around, and the shift turns around.", "upside-down"], ["There is no change, because the electrons feel no force either way", "The phase does not ask for a force. It asks for A along the ways.", "only-where-b-is"]],
        solution: ["Between the two ways the phases differ by (q/ħ) × flux.", "The current turned around gives the same flux with a minus.", `So the phase has the other sign, and the stripes move just as far, but ${back}.`],
        sense: "From one side to the other they jump by twice as much. Experimenters like that, because it is easier to see.",
        because: "Look at the whole setup in a mirror that swaps left and right. The mirror coil carries its current the other way around, and in the mirror the stripes have moved to the other side.",
      };
    },
    (r) => {
      const where = r.pick(["far to the side, so that both ways pass it on the same side", "above both ways, so that no way goes around it", "beside the source, to the left of both ways"]);
      return {
        question: `A thin coil with its field shut up inside stands ${where}. You switch it on. What do the electron stripes do?`,
        right: ["They stay, because A turns both arrows alike", "The two ways enclose no flux. So both arrows turn by the same angle, and a common turn does not show."],
        wrong: [["They move, because A reaches everywhere", "A is there, that is true. But it turns the arrows of both ways alike, and only a difference would show.", "one-part-only"], ["They blur, because A disturbs the electrons", "A turns arrows. It does not make them shorter, and it does the same to every electron.", "phase-is-not-length"]],
        solution: ["The stripes depend on the difference of the two phases.", "This difference is (q/ħ) × the flux between the two ways.", "The coil is not between them, so there is no flux in the loop, and the difference is zero."],
        sense: "So it is not A by itself that shows, but A once around the loop. That is why the coil has to stand between the ways.",
        because: "Out along the one way and back along the other: this loop does not go around the coil, so A adds up to zero along it.",
      };
    },
    (r) => {
      const what = r.pick(["electrons", "electrons one by one, with long pauses,", "a beam of fast electrons"]);
      return {
        question: `Send ${what} past a hidden coil and switch it on. The stripes slide sideways. What about the wide outline of the whole pattern, in which the stripes lie?`,
        right: ["It stays, because no force acts on the electrons", "The outline comes from the width of each slit, and only a force could turn the electrons aside. Only the phase between the two ways has changed."],
        wrong: [["It slides along with the stripes that lie in it", "So it is when the electrons fly through a field and are pushed. Here nothing pushes them. The stripes and the outline have different reasons.", "one-part-only"], ["It gets lower, because fewer electrons arrive", "All of them arrive as before. A turns their arrows and takes none of them away.", "phase-is-not-length"]],
        solution: ["The outline shows where the electrons of a single slit would go. For one slit there is only one way, and a turn of its arrow does not show.", "The stripes come from the two ways together, and between them the phase has changed.", "So the stripes move, and the outline stays."],
        sense: "This tells you at a glance whether a force was at work.",
        because: "Add up all the places where electrons land, each with its number. This average does not move, just as you expect when there is no force.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, extra] = r.pick([["neutrons make", "A neutron has no charge."], ["neutral helium atoms make", "A helium atom has as much plus as minus."], ["light makes", "Light carries no charge."]] as const);
      return {
        question: `Instead of electrons, ${thing} the stripes behind the two slits. Between the ways is the hidden coil. What happens when you switch it on?`,
        right: ["The stripes stay, because these waves carry no charge", `The extra phase is (q/ħ) × flux, and here q is zero. ${extra}`],
        wrong: [["The stripes move just as far, because A turns every wave", "The rule has the charge in it. Without charge A does nothing to a wave.", "one-part-only"], ["The stripes vanish, because the coil stands in the way", "The coil stands there with and without a current. Switching it on changes only the flux.", "phase-is-not-length"]],
        solution: ["The extra phase is (q/ħ) × the sum of A along the way.", extra, "With q = 0 the phase does not change, and the stripes stay."],
        sense: "This is a good test of the experiment. If the stripes moved without any charge, something else would be going on in the coil.",
        because: "The charge is what ties a particle to E and B and their potentials. Take it away, and for this particle the coil may as well be a piece of wood.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["twice as fast", "slow"], ["at half the speed", "fast"], ["three times as fast", "slow"]] as const);
      return {
        question: `A hidden coil moves the electron stripes by a third of a stripe. Now you send the electrons ${a}. By what part of a stripe does the coil move them now?`,
        right: ["By the same part, for their speed does not count", "The extra phase is (q/ħ) × flux. No speed stands in it."],
        wrong: [[a === "at half the speed" ? "By more, for slow electrons are easier to push" : "By less, for fast electrons are harder to push", "Nothing pushes them here. The phase asks only for the flux between the ways.", "only-where-b-is"], [a === "at half the speed" ? "By more, for they are near the coil for longer" : "By less, for they are near the coil for a shorter time", "The rule adds up A along the way, step by step, and not second by second.", "one-part-only"]],
        solution: ["The extra phase along a way is (q/ħ) × the sum of A along it. Time does not come into it.", "The difference between the two ways is (q/ħ) × flux, the same for fast and slow ones.", `The stripes themselves are ${b === "slow" ? "closer together, because fast electrons have a shorter wavelength" : "farther apart, because slow electrons have a longer wavelength"}. But the shift, counted in stripes, is the same.`],
        sense: "This is also why the stripes do not blur, though the electrons in a real beam are not all equally fast.",
        because: "Go along a way twice as fast. Every small step still has the same length and the same A, so the sum along the way is what it was.",
      };
    },
    (r) => {
      const names = r.some(PEOPLE, 2);
      return {
        question: `${names[0]} and ${names[1]} use different sets of arrows A for the same hidden coil. Each works out how far the stripes move. Do they get the same result?`,
        right: ["Yes, for only the sum of A once around counts", "That sum is the flux. Along a single way their numbers differ. The difference between the two ways does not."],
        wrong: [["No, and the experiment then shows which A is the true one", "Along one way alone their numbers do differ. But the experiment compares two ways, and there every A that belongs to this B gives the same.", "one-part-only"], ["No, so the phase rule cannot be right", "It would be wrong if it asked for A at one point or along one way. It asks for a whole closed loop.", "one-part-only"]],
        solution: [`Along the first way ${names[0]} finds one number and ${names[1]} another.`, "But both must give the same flux through every loop, or they would not belong to the same B.", "Out along one way and back along the other is such a loop. So the phase difference is the same for both."],
        sense: "Nature shows only what does not depend on our choice. That is a good sign for a law.",
        because: "The two A differ by the slope of some landscape. Along both ways this slope adds up to the same climb, from the source to the screen, so it drops out of the difference.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} says: “Perhaps a little field leaks out of the coil and pushes the electrons.” What experiment answers this best?`,
        right: ["Wrap the coil in a superconductor, so no field gets out", "This was done in 1986, with a tiny ring magnet. The shift was still there."],
        wrong: [["Use a stronger coil and see whether the shift grows", "It would grow in both cases, by the leak as well as by the flux inside.", "one-part-only"], ["Take away the coil and see whether the stripes go back", "They do. But that does not tell which of the two moved them, the leak or the flux.", "one-part-only"]],
        solution: ["Two explanations are in play: a leaking field with a force, or the flux between the ways.", "A good test makes one of them impossible and leaves the other.", "A superconductor holds back all field. If the shift stays, the leak cannot have been the reason."],
        sense: "There is a second sign as well: a push would move the outline of the pattern, and it does not move.",
        because: "With the wrapping the flux inside is held to steps of half a unit. The picture showed just the two cases that belong to it, and a leak could take any value.",
      };
    },
  ],
  3: [
    (r) => {
      const n = r.pick([1, 2, 3, 5]);
      return {
        question: `Somebody hides a coil between the ways and tells you: it is either off, or it holds exactly ${n === 1 ? "one unit of flux, h/q" : `${n} units of flux, h/q each`}. Can you find out which, by sending electrons around it?`,
        right: ["No: the picture is the same in both cases", "A whole number of units turns the arrows by whole turns, and an arrow that has gone all the way around points as before."],
        wrong: [[`Yes: the stripes have moved by ${n === 1 ? "one stripe" : `${n} stripes`}`, "They have, but each has moved to the place of another one. Nothing in the picture tells you so.", "turns-and-angles"], ["Yes: with the flux the stripes are less clear", "The arrows are as long as before, so the bright stripes are as bright and the dark ones as dark.", "phase-is-not-length"]],
        solution: ["Each unit h/q makes one full turn of phase between the two ways.", "After a full turn the arrow points where it pointed before. Every sum of the two arrows is the same.", "So all that electrons can tell you is the flux without its whole units."],
        sense: "It is like a clock without a date: after 24 hours it shows the same again.",
        because: "The brightness at a place depends on the cosine of the phase, and the cosine is the same for an angle and for the angle plus 360 degrees.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} wants to build a meter that shows the arrow of A at one single point of the room, using electron stripes. Will it work?`,
        right: ["No, for stripes show only sums of A around loops", "Stripes come from two ways that begin and end together. That is always a loop, and its sum is a flux."],
        wrong: [["Yes, if both ways are short and close to that point", "However short the two ways are, together they still are a loop. A tiny loop tells you B at that point, not A.", "one-part-only"], ["No, because A does nothing at all to electrons", "Then the stripes could not have moved. Something is there. But only its sums around loops can be measured.", "only-where-b-is"]],
        solution: ["An arrow by itself does not show its angle. It takes a second one to compare with.", "Both must begin at the same source and meet on the same screen, so together they make a closed loop.", "What you find is A added up around this loop. Many different A have the same sum for every loop."],
        sense: "Heights are like that too. You can measure how much higher the attic is than the cellar, but no meter shows “the” height of a single point.",
        because: "If such a meter existed, two people with a different choice of A would have to be told that one of them is wrong. But they agree on every force and on every stripe.",
      };
    },
    (r) => {
      const [a, b] = r.pick([["a weak field right behind the slits, which all electrons cross", "a hidden coil between the ways, which none of them touches"], ["a wide weak magnet over both ways", "a whisker of iron in the shadow between the ways"]] as const);
      return {
        question: `You see only the screen. In one experiment there is ${a}. In the other there is ${b}. In both the stripes have moved sideways. How can you tell which is which?`,
        right: ["With the field on the ways the outline moves too", "There a force acts and turns all electrons aside. Past the hidden coil only the stripes move, under an outline that stays."],
        wrong: [["You cannot: a phase is a phase", "In both cases phases move the stripes. But look at the outline as well. It comes from the ways through one slit, and only a field on the way changes those.", "one-part-only"], ["With the hidden coil the stripes are weaker", "They are as clear as before. No arrow has become shorter.", "phase-is-not-length"], ["With the hidden coil the electrons are faster", "Nothing speeds them up in either case. A magnetic push only turns.", "field-does-work"]],
        solution: ["Think of the electrons through one slit alone. They too spread out, and that makes the outline.", "If there is field across the slit, the ways through its left and right edge enclose flux. Then the outline turns aside as well. That is the old force.", "If all the flux is hidden between the slits, no two ways through one slit enclose any. The outline stays."],
        sense: "So the old force is a special case: it is what the phases do when the flux lies between all ways, near and far.",
        because: "An average over all landing places follows Newton's law. A force moves this average, and without a force it cannot move, however much the stripes slide under it.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `A current enters a tiny ring of metal on one side and leaves it on the other. The ring is much smaller than a grain of dust. ${who} raises a flux through its hole, and the metal itself has no field in it. The resistance of the ring goes up and down again and again. Why?`,
        right: ["The flux turns the arrows of the two ways against each other", "Each electron has two ways around the hole. Each time the flux grows by one unit h/q, the two ways are in step once more, and it begins again."],
        wrong: [["The field pushes them now to the one side and now to the other", "In the metal there is no field, and more flux would mean only more push, not up and down.", "only-where-b-is"], ["The flux makes the electrons' arrows longer and shorter", "The arrows of the two ways keep their length. What changes is how they add up.", "phase-is-not-length"]],
        solution: ["From one contact to the other an electron can go along the left half or the right half of the ring.", "These are two ways around a hidden flux, as with the two slits.", "In step they help each other, and more electrons get through. Opposed they do not, and the resistance is higher.", "One unit of flux is one full turn, so it repeats with every unit h/q."],
        sense: "This was measured in 1985 in gold rings less than a thousandth of a millimeter wide.",
        because: "Count the steps of the flux from one top to the next. It comes out as h/q, whatever the metal, and no force knows such a number.",
      };
    },
  ],
};

/* ---------- 7. When things change ---------- */

function newsNumber(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [what, far, say, unit, k] = r.pick([["on the Sun", 1.5e11, "150 billion m", "seconds", 1], ["on the Moon", 3.84e8, "384 million m", "seconds", 1], ["in a satellite 36,000 km up", 3.6e7, "36 million m", "thousandths of a second", 1e3], ["in a radio mast 60 km away", 6e4, "60,000 m", "millionths of a second", 1e6], ["in a machine across the hall, 30 m away", 30, "30 m", "billionths of a second", 1e9], ["in a lightning flash 12 km away", 1.2e4, "12,000 m", "millionths of a second", 1e6], ["on Mars, when it is 225 million km away", 2.25e11, "225 billion m", "seconds", 1]] as const), t = (far / 3e8) * k;
    return either(r, {
      question: `Charges are suddenly shaken ${what}. How long does it take until the electric field changes here? The speed of light is 3 × 10⁸ m/s.`,
      right: { value: t, why: `The news travels at the speed of light: ${say} / (3 × 10⁸) m/s = ${num(t)} ${unit}.` },
      wrong: [
        { value: 0, why: "Coulomb's law, with the distance as it is now, would say so. But the news of the change needs its time to arrive.", mistake: "at-once", work: ["The field is everywhere, so it changes at once"] },
        { value: 2 * t, why: "That is the time there and back. The field here has to wait only for one way.", mistake: "one-part-only", work: [`2 × ${num(t)} = ${num(2 * t)}`] },
        { value: 3e8 / far, why: "The division is upside down. Farther away must mean longer.", mistake: "upside-down", work: [`3 × 10⁸ / ${under(far)} = ${num(3e8 / far)}`] },
      ].filter((w) => w.value === 0 || (w.value > 1e-3 && w.value < 1e6)),
      typed: { unit, hint: "Time is distance over speed." },
      solution: ["A change in the field is news, and it travels at the speed of light.", `Distance over speed: ${say} / (3 × 10⁸) = ${num(far / 3e8)} s${k === 1 ? "." : `, or ${num(t)} ${unit}.`}`],
      sense: "Until then you feel the field of the charges as they were before.",
      // Another way: follow the news in equal hops.
      proof: () => { let at = 0, clock = 0; const hop = far / 5000; while (at < far - hop / 2) { at += hop; clock += hop / 3e8; } return clock * k; },
    });
  }
  if (level === 2) {
    const a = r.pick([1, 2, 3, 4, 5]), x = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), B = r.pick([0.05, 0.1, 0.2, 0.3, 0.5]), t = r.pick([0.01, 0.02, 0.05, 0.1]), ma = a / 100, m = x / 100, E = (B * ma * ma) / (2 * m * t);
    if (x < 1.4 * a) return null;
    return either(r, {
      question: `Around a long coil of ${a} cm radius there is no magnetic field, but there is A = B a²/(2 r). The field B inside is brought evenly from ${B} T to zero in ${t} s. How strong is the electric field ${x} cm from the axis, outside the coil, while that goes on?`,
      right: { value: E * 1e3, why: `At first A is ${B} × ${ma}² / (2 × ${m}) = ${num((B * ma * ma) / (2 * m))} T·m, and at the end zero. E is its rate of change: divided by ${t} s that is ${num(E)} V/m.` },
      wrong: [
        { value: 0, why: "B is zero there all the time, and still there is an A that changes. E = −∇φ − (rate of change of A).", mistake: "only-where-b-is", work: ["No B outside, so no E either"] },
        { value: ((B * ma * ma) / (2 * m)) * 1e3, why: "That is A at the start, in thousandths of T·m. E is how fast it changes, so divide by the time.", mistake: "stopped-early", work: [`${B} × ${ma}² / (2 × ${m}) = ${num((B * ma * ma) / (2 * m))}`] },
        { value: ((B * m) / (2 * t)) * 1e3, why: `That uses A = B r/2, the rule for a point inside the coil. The radius of the coil, ${a} cm, is missing in it. At ${x} cm you are outside, and the field fills only a part of your circle.`, mistake: "one-part-only", work: [`${B} × ${m} / 2 / ${t} = ${num((B * m) / (2 * t))}`] },
        { value: E * t * t * 1e3, why: "You multiplied by the time. A quicker change makes a stronger field.", mistake: "upside-down", work: [`${num((B * ma * ma) / (2 * m))} × ${t} = ${num(E * t * t)}`] },
      ],
      typed: { unit: "thousandths of a V/m", hint: "Find A at this place at the start. Then: how fast does it go to zero?" },
      solution: ["No charge is piled up anywhere, so E comes only from the change of A.", `At ${m} m A is at first ${B} × ${ma}² / (2 × ${m}) = ${num((B * ma * ma) / (2 * m))} T·m.`, `It goes evenly to zero in ${t} s, so its rate is ${num((B * ma * ma) / (2 * m))} / ${t} = ${num(E)} V/m, or ${num(E * 1e3)} thousandths.`, "It points around the coil, in circles."],
      sense: "This is what drives the current in the second coil of a transformer. Its wire may lie where B is zero.",
      // Another way: once around the circle, E adds up to the rate of change of the flux inside.
      proof: () => { const flux = area((y) => B * 2 * PI * y, 0, ma, 500); return (flux / t / onceAround((u, v) => [-v / Math.hypot(u, v), u / Math.hypot(u, v)], Array.from({ length: 60 }, (_, i) => [m * Math.cos((i * PI) / 30), m * Math.sin((i * PI) / 30)] as const), 20)) * 1e3; },
    });
  }
  if (r.chance(0.5)) {
    const B = r.pick([0.001, 0.002, 0.005, 0.01, 0.05, 0.1, 0.5, 1, 2]), E = 3e8 * B, back = B < 0.01 && r.chance(0.6);
    return either(r, {
      question: back ? `Between two plates the electric field is ${num(E)} V/m. How strong must a magnetic field be, so that each cubic meter of it holds just as much energy?` : `A magnet has a field of ${B} T. How strong must an electric field be, so that each cubic meter of it holds just as much energy?`,
      right: { value: back ? B : E, why: `The energy in a cubic meter is (ε₀/2)(E² + c² B²). The two parts are equal when E = c B: ${back ? `${num(E)} / (3 × 10⁸) = ${num(B)} T` : `3 × 10⁸ × ${B} = ${num(E)} V/m`}.` },
      wrong: [
        { value: back ? E : B, why: "In these units one tesla is worth far more than one volt for each meter. The factor c between them is missing.", mistake: "one-part-only", work: [back ? `B = E = ${num(E)}` : `E = B = ${B}`] },
        { value: back ? E / 9e16 : 9e16 * B, why: "You used c² where the fields themselves are compared. The squares of the fields go with c², the fields with c.", mistake: "wrong-power", work: [back ? `${num(E)} / (9 × 10¹⁶) = ${num(E / 9e16)}` : `9 × 10¹⁶ × ${B} = ${num(9e16 * B)}`] },
        { value: back ? Math.sqrt(E / 3e8) : Math.sqrt(3e8 * B), why: "One root too many. E² = c² B² already gives E = c B.", mistake: "wrong-power", work: [back ? `√(${num(E)} / (3 × 10⁸)) = ${num(Math.sqrt(E / 3e8))}` : `√(3 × 10⁸ × ${B}) = ${num(Math.sqrt(3e8 * B))}`] },
      ],
      typed: { unit: back ? "T" : "V/m", hint: "Set E² equal to c² B², with c = 3 × 10⁸ m/s." },
      solution: ["The energy in each cubic meter is (ε₀/2) × (E² + c² B²). This holds always, also when things change.", "Equal shares mean E² = c² B², so E = c B.", back ? `B = ${num(E)} / (3 × 10⁸) = ${num(B)} T.` : `E = 3 × 10⁸ × ${B} = ${num(E)} V/m.`],
      sense: `Air lets a spark through at 3 million V/m, which matches only 10 millitesla. ${E > 3.1e6 ? "So in air no electric field can hold as much as this magnetic one." : E > 2.9e6 ? "Here you are right at that limit." : "Here you are still below that."} That is why motors are built with magnets.`,
      proof: () => (back ? solve((b) => (LIGHT * b) ** 2 - E * E, 0, 100) : solve((e) => e * e - (LIGHT * B) ** 2, 0, 1e10)),
    });
  }
  const u = r.pick([0.1, 0.2, 0.25, 0.5, 0.6, 0.8]), d = r.pick([3, 6, 12, 15, 30, 60, 150]), away = r.chance(0.6), now = away ? d * (1 + u) : d * (1 - u);
  if (now < 1) return null;
  return either(r, {
    question: `A charge flies straight ${away ? "away from you" : "toward you"} at ${u} of the speed of light. The field that you measure at this moment is news that left the charge when it was ${d} m away. How far away is the charge now?`,
    right: { value: now, why: `The news has come ${d} m at the speed of light. In the same time the charge has moved ${u} × ${d} = ${num(u * d)} m ${away ? "farther" : "closer"}: ${num(now)} m.` },
    wrong: [
      { value: d, why: "That is where it was when the news left. While the news was on its way, the charge flew on.", mistake: "at-once", work: [`What I feel is there now: ${d} m`] },
      { value: away ? d * (1 - u) : d * (1 + u), why: `It flies ${away ? "away from you, so by now it is farther" : "toward you, so by now it is closer"}.`, mistake: "upside-down", work: [`${d} ${away ? "−" : "+"} ${num(u * d)} = ${num(away ? d * (1 - u) : d * (1 + u))}`] },
      { value: u * d, why: "That is how far it has moved since then. It began at the place from which the news came.", mistake: "stopped-early", work: [`${u} × ${d} = ${num(u * d)}`] },
    ],
    typed: { unit: "m", hint: "How long was the news on its way? And what did the charge do in that time?" },
    solution: [`The news left at ${d} m and came at the speed of light, so it is ${d}/c old.`, `In this time the charge has moved ${u} c × ${d}/c = ${num(u * d)} m.`, `It flies ${away ? "away from you" : "toward you"}, so now it is at ${d} ${away ? "+" : "−"} ${num(u * d)} = ${num(now)} m.`],
    sense: "The potentials ask for the charge as it was then, not as it is now. In that one rule lie radio and light.",
    proof: () => { let news = d, charge = d; const hop = d / 4000; while (news > hop / 2) { news -= hop; charge += (away ? u : -u) * hop; } return charge; },
  });
}

const change: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const still = r.pick(["Two charged balls that have been hanging still for a minute", "A charged comb that has been lying on the table for an hour", "The plates of a capacitor that has been charged since yesterday"]);
      const moving = r.pick([["The charges in the mast of a radio station that is on the air", "They swing back and forth a million times a second. A kilometer away the field is always a little late."], ["A lightning flash at the moment when it strikes", "The charge is on its way within millionths of a second. Far off the field still knows nothing of it."], ["An electron at the moment when it hits a metal plate", "It stops abruptly. The news of that runs outward as a flash of X-rays."]] as const);
      return {
        question: "For which of these does Coulomb's law, with the distances as they are now, give the right electric field everywhere around?",
        right: [still, "Nothing has changed for a long time, so the news of where the charges are has long arrived everywhere near."],
        wrong: [[moving[0], moving[1], "at-once"], ["For both of them, because Coulomb's law is a law of nature", "It is one for charges at rest. For moving ones there is a more general rule, with a delay.", "rule-of-rest"]],
        solution: ["Coulomb's law takes the distance now, as if every place knew at once where the charge is.", "If the charge has long been at rest, that does no harm: then and now are the same.", `But here something changes quickly: ${moving[0].charAt(0).toLowerCase()}${moving[0].slice(1)}. There the delay counts.`],
        sense: "In a room the delay is some billionths of a second. That is why Coulomb's law served so well for a hundred years.",
        because: "The general rule uses each charge as it was a time r/c ago. For a charge at rest that is the same charge at the same place, and the rule becomes Coulomb's law.",
      };
    },
    (r) => {
      const [good, why] = r.pick([["∇·B = 0", "Nobody has ever found a pole by itself, whether things move or not."], ["B = ∇ × A", "It follows from ∇·B = 0, and that always holds."], ["∇·E = ρ/ε₀", "What flows out of a closed surface tells the charge inside, at every moment."], ["F = q (E + v × B)", "It speaks only about the fields at the place of the charge, at this very moment."]] as const);
      const bad = r.some([["Coulomb's law, with the distance as it is now", "Far away nothing has changed yet. The news needs time to arrive.", "at-once"], ["E is the slope of the voltage and nothing else", "While A changes, it makes an E of its own.", "rule-of-rest"], ["E inside a piece of metal is zero", "Only once its charges have come to rest. Until then there is an E, and it drives them.", "rule-of-rest"], ["The circulation of B comes from currents alone", "A changing electric field makes B go around as well.", "rule-of-rest"]] as const, 2);
      return {
        question: `Charges and currents are changing all around you. On which of these can you still count at every moment?`,
        right: [good, why],
        wrong: bad.map(([a, b, c]) => [a, b, c]),
        solution: ["Ask of each rule whether it was found for steady charges and currents only.", ...bad.map(([a]) => `Only when all is steady: ${a}.`), `Always: ${good}. ${why}`],
        sense: "Four rules never let you down: the force law, ∇·E = ρ/ε₀, ∇·B = 0 and B = ∇ × A. Learn them as a group.",
        because: "The other two compare something here with something far away, or leave out what a change adds. This one speaks of one place at one moment, or of one closed surface.",
      };
    },
    (r) => {
      const [what, far] = r.pick([["the Sun", "about 8 minutes"], ["a star 100 light-years away", "about 100 years"], ["a space probe near Saturn", "more than an hour"]] as const);
      return {
        question: `The charges in ${what} are shaken now. You hold a charge in your hand. When does it feel something of it?`,
        right: [`After ${far}`, "The change of the field travels to you at the speed of light, not faster."],
        wrong: [["At once, because a field reaches everywhere", "The old field is here already. But the change begins over there, and it has to travel.", "at-once"], ["Never, because the field is too weak out here", "It is weak, but it arrives. We see the light of stars, and that is just such a change.", "one-part-only"]],
        solution: ["A field is there all the time, but a change in it is news.", "News travels at the speed of light.", `From ${what} that takes ${far}. Until then your charge feels the field as it was before.`],
        sense: "What you see in the night sky is old news, and some of it is very old.",
        because: "If it arrived at once, one could send messages faster than light, and relativity does not allow that.",
      };
    },
  ],
  2: [
    (r) => {
      const big = r.pick([10, 50, 200]);
      return {
        question: `Two long coils stand side by side, far enough apart. One has carried a steady ${big} amperes for an hour. In the other the current is just now growing from 0 to 1 ampere. Around which coil is there an electric field that goes around in circles?`,
        right: ["Only around the second, for only there A is changing", "It is not the size of A that makes an E, but how fast it changes."],
        wrong: [["Around the first, for its A is much larger", "It is larger, but it stands still. A steady A gives no E at all, however large it is.", "slope-for-height"], ["Around neither, for outside a long coil there is no field", "There is no B outside. But E takes its part from the change of A, and A is there.", "only-where-b-is"], ["Around both, for both have an A", "Having an A is not enough. It must be changing.", "slope-for-height"]],
        solution: ["E = −∇φ − (rate of change of A).", "No charges are heaped up, so the first part gives nothing.", "Around the first coil A is large and steady, so its rate of change is zero. Around the second A is small, but it grows.", "So there is an E around the second coil, as long as its current is changing."],
        sense: "That is why a transformer hums along on alternating current and does nothing with a battery.",
        because: "Lay a ring of wire around each coil. The flux through the first ring stays as it is. Through the second it grows, and only a changing flux drives a current.",
      };
    },
    (r) => {
      const thing = r.pick(["a ring of copper wire", "a wedding ring", "a closed loop of wire"]);
      return {
        question: `You lay ${thing} around a long coil, where B is zero. The current in the coil is being turned up. A current begins to run around in the ring. Which part of E = −∇φ − (rate of change of A) drives it?`,
        right: ["The changing A, which goes around the coil", "It points along the ring all the way around, so it pushes the charges in a circle."],
        wrong: [["The slope of φ, for a current always runs downhill", "A slope cannot go downhill all the way around and end where it began. Around a closed ring it adds up to zero.", "rule-of-rest"], ["Neither, for there is no B at the ring", "The first one does not ask for B here, and the second one not either. A is there, and it changes.", "only-where-b-is"]],
        solution: ["Walk once around the ring and add up E.", "The part −∇φ is the slope of a landscape. Once around it always gives zero.", "The part from A gives the rate of change of the flux in the coil, and that is not zero while the current is turned up.", "So it is the changing A that pushes the charges around."],
        sense: "When the current in the coil is steady again, A is steady too, and the ring gets nothing more.",
        because: "Once around the ring the push adds up to something, and it goes on all the time. No heap of charge could do that, for every heap pulls one half of the ring the wrong way.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [piece, use] = r.pick([["a copper bar in the open air", "lightning strikes nearby"], ["a long metal rail", "a battery is connected to one end"], ["an antenna", "a radio wave comes by"]] as const);
      return {
        question: `${who} has learned: “A piece of metal is all at one voltage, and inside it E is zero.” Is that true for ${piece}, at the moment when ${use}?`,
        right: ["No, it is true only when the charges in the metal have come to rest", "While they are still moving there, some E is left that drives them."],
        wrong: [["Yes, for metal is metal", "The rule was found for charges that have settled. Right now they have not.", "rule-of-rest"], ["Yes, for the charges arrange themselves at once", "They are very quick, but the news takes time to travel along the metal, and at most at the speed of light.", "at-once"]],
        solution: ["Why is E zero in metal at rest? If there were any E, it would push the free charges until it is gone.", "That is the end of a story, not its beginning. While the charges are being pushed, there is an E.", "So in the middle of a change the rule does not hold."],
        sense: "In copper a small heap of charge is gone in far less than a billionth of a second. That is why the rule works so well in daily life.",
        because: "In this moment a current runs in the metal, and a current through a resistance needs an E that drives it.",
      };
    },
  ],
  3: [
    (r) => {
      const far = r.pick(["3 km", "30 km", "300 m"]), when = { "3 km": "10 millionths of a second", "30 km": "100 millionths of a second", "300 m": "a millionth of a second" }[far];
      return {
        question: `Charges and currents in an antenna are changing quickly. You want φ and A at a place ${far} away. The old sums q/(4π ε₀ r) and j V/(4π ε₀ c² r) may be used again, if you change one thing. Which?`,
        right: ["Take each charge and current as it was a time r/c ago", `Here that is ${when}. The news needs so long to get to you.`],
        wrong: [["Take each charge and current as it is now", "They have changed since, but you cannot know it yet. The news is still on its way.", "at-once"], ["Put r² in place of r, because the fields are spreading out", "The potentials go on fading as one over r. That is also why radio waves reach so far.", "wrong-power"], ["Nothing: these sums hold always", "They were found for steady charges and currents. In them a change would be felt everywhere at once.", "rule-of-rest"]],
        solution: ["The equation for φ has a new term: ∇²φ − (second rate of change of φ)/c² = −ρ/ε₀.", "It makes every change run outward at the speed c.", "Its answer is the old sum, but with each charge taken at the moment when the news left it, a time r/c ago.", "The three parts of A obey the same equation, so for currents it is the same."],
        sense: "If nothing changes, then and now are the same, and the old sums come back.",
        because: "Think of a single short jerk of one charge. Its trace is a ball that grows at the speed c, and you feel it just when the ball gets to you.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} wants to know how much energy there is in a room while radio waves run through it, and takes U = ½ × the sum of (ρ φ + j·A). Is that right?`,
        right: ["No: for changing fields take (ε₀/2)(E² + c² B²) in each cubic meter", "The other formula was worked out for steady charges and currents. This one holds always."],
        wrong: [["Yes, for the two formulas always give the same", "For steady fields they do. In the middle of the room, far from all charges, the first one gives zero, though a wave is running through.", "rule-of-rest"], ["No: a wave without charges carries no energy at all", "The old formula says so, for it finds energy only where there are charges. But hold your hand in the sun. That is a wave without charges, and it warms you.", "rule-of-rest"]],
        solution: ["In the empty room ρ and j are zero. So the first formula says that there is no energy.", "But a radio picks some up, and sunlight warms your hand. So the formula fails here.", "The energy sits in the fields themselves: in each cubic meter (ε₀/2) × (E² + c² B²).", "For steady fields the sum of this over all space gives the same total as the old formula."],
        sense: "That is what makes the fields real in one more way: energy can sit in them, and travel, with no charge near.",
        because: "Follow the energy of the Sun. It has left the charges there 8 minutes ago and has not yet reached any here. On the way it must be somewhere, and there is only the field.",
      };
    },
    (r) => {
      const k = r.pick([5, 10, 20]), who = r.pick(PEOPLE);
      return {
        question: `${who} holds a small charge beside a long coil, where B is always zero. The current in the coil is switched off evenly, once slowly and once ${k} times as quickly. How do the two pushes on the charge compare?`,
        right: [`The quick one is ${k} times as strong and lasts 1/${k} of the time`, "The push is the charge times the rate at which A changes. A falls by the same amount both times, only quicker."],
        wrong: [["They are the same, for A falls by the same amount", "The amount is the same, that is true. But E asks how fast A falls, and not by how much.", "slope-for-height"], ["There is no push either time, for B is zero there", "B is zero, but A is not, and while it changes it makes an electric field of its own.", "only-where-b-is"], [`The quick one is ${k} times as strong and lasts just as long`, "It is as strong as that, but A gets to zero sooner, and then the push is over.", "one-part-only"]],
        solution: ["The push on a charge at rest is q E, and here E = −(rate of change of A).", `Both times A goes from its old value to zero. If that takes 1/${k} of the time, the rate is ${k} times as large.`, "As soon as A is zero, it does not change any more, and the push ends.", "Force times time is the momentum that the charge gets: q times the A that was there at the start, both times the same."],
        sense: "It is as with braking a car: the harder the stop, the shorter it lasts, and the same momentum goes.",
        because: "Once around the coil E adds up to the rate at which the flux inside falls. The whole flux has to go both times, so a shorter time needs a stronger field.",
      };
    },
    (r) => {
      const shape = r.pick(["a steep narrow hump", "a wide flat hump", "a hump with two tops"]), what = r.pick(["φ", "A"]);
      return {
        question: `Far from all charges and currents ${shape} in ${what} runs through empty space and keeps its shape. What can you say about its speed?`,
        right: ["It is the speed of light, whatever the shape", "Without charges the equation can only be true if both of its terms cancel, and that fixes the speed."],
        wrong: [["It depends on how hard the charges were shaken", "That decides how high the hump is. How fast it runs is fixed by the equation, and only c stands in it.", "one-part-only"], ["There can be no such hump, for no charge is near", "So it was with steady charges. With the new term a hump can run on by itself, long after the charges have come to rest.", "rule-of-rest"], ["Its speed is unlimited, for a field reaches everywhere", "A steady field does. But a change in it is news, and that runs at the speed c.", "at-once"]],
        solution: ["Out there ρ and j are zero. So ∇²φ − (second rate of change of φ)/c² = 0, and the same for each part of A.", "A hump that runs at the speed u and keeps its shape changes at each place at the rate −u × slope, and once more that gives u² × (slope of the slope).", "So (1 − u²/c²) × (slope of the slope) must be zero everywhere.", "The hump is curved, so its slope of the slope is not zero. Then u² = c²."],
        sense: "Light, radio and X-rays differ a lot in shape, and in empty space all of them run equally fast.",
        because: "Some stars go around each other. When one hides the other, its red light and its blue light go out for us at the same moment, though both have been on the way for years and their humps are of very different size.",
      };
    },
  ],
};

const ideas: Idea[] = [
  {
    id: "twist", name: "The twist on a loop",
    spot: "A coil, a needle or a motor sits in an even field, with an angle, and the torque is asked, or what it can hold.",
    teach: [
      "Hold a wide tray level with both hands. Push down with the right hand and up with the left, equally hard. The tray does not move away, but it tilts. A loop in an even field feels just this: one side is pushed one way, the opposite side the other way.",
      "How well the tray turns depends on how hard you push and how far your hands are apart. For a loop the push grows with the current, with the length of the side and with B, and the distance is the width. Length times width is the area. So everything about the loop goes into one number, μ = turns × current × area.",
      "Then the angle. Once the tray stands upright, your hands push along it, and nothing turns any more. For a loop that happens when its arrow points along the field. The lever is largest when the arrow is at a right angle to the field. That is what sin θ says.",
      "A test: 100 turns, 1 A, 30 cm², so μ is 100 × 1 × 0.003 = 0.3. In 0.4 T that gives at most 0.12 N·m, like 1.2 kg hung 1 cm from a shaft.",
    ],
    see: {
      demo: { plot: "dipoleturn" },
      guess: "Here μ is 0.8 A·m² and B is 0.8 T. At which angle is the twist strongest, and at which two angles is there none? Guess, then follow the curve of the twist.",
      saw: "It is strongest at 90°, with 0.64 N·m, and zero at 0° and at 180°. At 30° it is half of the strongest, because sin 30° is 0.5, and at 150° it is the same again.",
    },
    plan: [
      "Find the arrow of the loop: it stands upright on the flat side.",
      "Magnetic moment: turns × current × area in square meters.",
      "θ is the angle from the field to the arrow. If the angle of the flat side is given, take 90° minus it.",
      "Twist = μ B sin θ, in newton meters.",
      "If it has to hold something: twist = force × distance from the shaft.",
    ],
    say: {
      ask: "Why does an even magnetic field turn a loop but not pull it away?",
      points: ["The current runs opposite ways in opposite sides", "So the pushes on them are opposite and equally large", "Added up they cancel, so there is no pull", "But they do not act along one line, so they twist"],
      model: "On two opposite sides of the loop the current runs in opposite directions. In an even field the pushes on them are equally strong and point opposite ways. So together they do not move the loop anywhere. But they act at different places, one on each side of the middle. That is like turning a wheel with two hands: no push in total, and still it turns.",
    },
    step: "A loop in a field",
    before: { lesson: "magnetostatics", what: "the push of a magnetic field on a wire with a current" },
    make: (r, level) => (level === 1 ? twistOnce : level === 2 ? twistCoil : twistStretch)(r),
  },
  {
    id: "turn-energy", name: "Energy downhill",
    spot: "A needle or a magnet is turned, let go or pulled along, and you are asked where it comes to rest, how much work it takes, or how hard it is pulled.",
    teach: [
      "Think of a marble in a round bowl. Where it lies does not depend on a number called zero, but on where the bowl is lowest. For a magnet in a field the bowl is U = −μ B cos θ. The lowest place is along the field, the highest is against it.",
      "The marble feels the slope, not the height. In the same way the twist is the slope of the energy. Halfway up, at a right angle, the energy is zero and the slope is steepest. At the very top, against the field, there is no slope at all. But a marble on top of a hill does not stay there.",
      "Numbers: with μ B = 3 J the energy goes from −3 along the field, through 0 at a right angle, to +3 against it. Turning all the way over costs 6 J, and letting go gives them back.",
      "Now move instead of turn. Lined up, the energy is −μ B, lower where B is stronger. So the magnet slides toward the stronger field. In an even field the bowl is flat, and there is no pull, however strong the field is.",
    ],
    see: {
      demo: { plot: "dipoleturn" },
      guess: "Set μ to 0.8 and B to 0.8. How much work does it take to turn the loop from along the field to against it? Read the energy at both ends. Is it 0.64 J, or more?",
      saw: "It is 1.28 J, from −0.64 up to +0.64. Zero is only the middle of the climb. And look at 180°: the twist is gone there, but it is the top of the hill, not the bottom.",
    },
    plan: [
      "Write U = −μ B cos θ for the start and for the end, with their signs.",
      "Work = U at the end minus U at the start.",
      "Rest: look for the lowest U, not for U = 0 and not for zero twist alone.",
      "Pull: μ × how much B grows for each meter. The size of B does not matter.",
    ],
    say: {
      ask: "Against the field there is no twist on a needle. Why does it not stay there?",
      points: ["The energy is highest there", "With the smallest turn to one side a twist appears", "This twist leads away from that place, not back to it", "Along the field a small turn is brought back"],
      model: "Pointing exactly against the field, the needle is like a pencil on its tip. Nothing turns it, but only as long as it is exactly right. The smallest shake turns it a little, and now there is a twist that turns it farther away, because the energy falls on both sides. Along the field it is the other way around: any small turn costs energy, and the twist brings it back. So it can only rest there.",
    },
    step: "The energy of a turned loop",
    before: { lesson: "conservative-forces", what: "how a force is the slope of an energy" },
    make: (r, level) => (level === 1 ? turnOnce : level === 2 ? turnBetween : turnStretch)(r),
  },
  {
    id: "who-pays", name: "Who pays for the work", concept: true,
    spot: "A magnet lifts, pulls or turns something, or several energies go up at once, and you are asked where the energy comes from.",
    teach: [
      "Think of a rail in a bend. It pushes the train sideways with great force, and the train turns. But the rail does not drive the train, and it needs no fuel. A magnetic field is such a rail for charges: it always pushes from the side. So it can never make a charge faster.",
      "Still a motor lifts loads. Look at a charge in its wire. It moves along the wire and also sideways with it. The first motion gives the push that lifts. The second gives a push backward along the wire, and the battery must work against that. What the battery pays there is just what the load gains. The field only passes it on.",
      "So keep books. Write down everyone who can give or take energy: the motion, the field, each battery. If two of them gain and nobody loses, you have left somebody out.",
      "Without a battery the magnet and the iron pay by themselves. They come to rest in a lower state, like a stone that has fallen, and you pay it back when you pull them apart.",
    ],
    see: {
      demo: { plot: "cyclotron" },
      guess: "A proton flies at 5 million m/s through an even field, and the field bends its way into a circle. Compare 0.1 tesla with 0.2 tesla on the curve. The push is twice as strong. What does it change: the speed, or something else?",
      saw: "Only the circle: its radius shrinks from 52 cm to 26 cm. The push comes from the side, so a stronger one bends the way more sharply and leaves the speed at 5 million m/s. If you want the proton to be faster, you must move the slider yourself. In a real machine an electric field does that.",
    },
    plan: [
      "Is it a single charge in a steady magnetic field? Then its speed does not change.",
      "Otherwise list everyone: motion, field, every battery, heat in the wire.",
      "Who gains? Then who loses the same amount?",
      "With steady currents both batteries pay. Without a battery the field, or the magnet and the iron, must pay.",
    ],
    say: {
      ask: "A magnetic force does no work. How can an electromagnet lift a car?",
      points: ["The field pushes each charge only from the side", "When the iron moves up, a voltage appears that works against the current", "The supply must overcome it to keep the current steady", "So the energy comes from the supply and is only passed on"],
      model: "The field takes energy from one place and hands it on at another, like a ramp that turns a push into a lift. While the car goes up, a voltage appears in the coil that works against the current. The electric supply has to push harder to keep the current going, and that costs just as much energy as the car gains. So the power station lifts the car, and the magnetic field is only the tool.",
    },
    step: "A puzzle about work",
    before: { lesson: "work", what: "why only a push along the way does work" },
    make: (r, level) => (level > 1 && r.chance(0.4) ? theBooks(r, level) : fromCases(payers)(r, level)),
  },
  {
    id: "current-times-flux", name: "Current times flux",
    spot: "A current and a flux are given, and the energy is asked, or the energy of a coil after its current has changed, or a force that comes from it.",
    teach: [
      "Fill a bathtub by carrying buckets up a ramp that gets higher as the tub fills. The first bucket costs nothing, the last one costs the full height, and on the average you climb half of it. Building up a current in a coil is like that. The more flux there already is, the more each bit of current costs. So U = ½ × current × flux.",
      "If the field belongs to somebody else, the ramp is at its full height from the beginning. Then there is no half: energy = current × flux of the other's field.",
      "Now the A in it. Flux through a loop is A added up around it. So current times flux is the same as current times A, added up along the wire. The flux is in the empty middle, but A is right where the current runs. For all currents of the world together it reads U = ½ × the sum of j·A.",
      "A force comes out if you move something a little with the currents held steady. If current × flux grows by 5 J for each meter that way, it is pulled that way with 5 N.",
    ],
    see: {
      demo: { plot: "selfenergy" },
      guess: "This is the twin for charges: a ball that sits in its own field, with U = ½ × charge × its own voltage. Look at the energy at radius 1. Then double the charge from 1 to 2. Does the energy double?",
      saw: "It goes from 0.5 to 2, four times as much. The charge is twice as large, and so is the voltage that it makes itself. A coil does the same: twice the current makes twice the flux, and ½ × current × flux becomes four times as large.",
    },
    plan: [
      "Whose field makes the flux? Its own: with a half. Another magnet's: without.",
      "Flux: the part of B straight through × area in square meters, once for each turn.",
      "Multiply by the current.",
      "If the current changes, its own flux changes with it. So the energy goes with the square.",
      "For a force: how much does current × flux grow for each meter?",
    ],
    say: {
      ask: "Why is there a half in the energy of a coil in its own field?",
      points: ["The current is built up from zero", "The flux it makes grows along with it", "At first pushing the current up costs nothing, at the end the full amount", "On the average that is half of it"],
      model: "Because the coil makes the field itself while the current grows. At the start there is no flux, so it costs nothing to push the current up. The more current runs, the more flux there is, and the harder it gets. Only the last bit costs the full amount. On the average it is half, so the energy is half of current times flux. If a big magnet nearby made the field, it would all be there from the beginning, and the half would be gone.",
    },
    step: "Energy written with A",
    before: { lesson: "electric-energy", what: "the energy of charges, ½ × the sum of ρ φ, and why each pair must count once" },
    make: (r, level) => (level === 1 ? ownOnce : level === 2 ? fluxLevelTwo : fluxStretch)(r),
  },
  {
    id: "stripe-shift", name: "How far the stripes move",
    spot: "There is a flux in tesla-square meters, h/q, a phase or a number of stripes.",
    teach: [
      "Two friends walk from the same house to the same station by different streets, each with a clock in the hand. In one street all clocks run a little fast, in the other a little slow. At the station the hands no longer agree. That is all that A does to an electron: along one way it turns the arrow forward, along the other way backward.",
      "How much do they disagree in the end? Only the whole round trip counts, out by one street and back by the other. That is A once around, and so it is the flux between the two ways.",
      "Count in full turns. A flux of h/q, 4.14 × 10⁻¹⁵ T·m², makes one full turn. A full turn puts each stripe where its neighbor was. So the number of units of flux is the number of stripes. Half a unit is half a turn: bright and dark change places.",
      "It works for an ordinary push, too. With a strip of field on the ways, the shift comes out as the angle q B w/p, just what the force q v B gives.",
    ],
    see: {
      demo: { plot: "abshift" },
      guess: "Set the flux to 0.5. What will you find at place 0, where the brightest stripe was? Then set it to 1. Will the picture look different from the one with the coil off?",
      saw: "At 0.5 place 0 is dark, and the bright stripes stand where the dark ones were. At 1 the two curves lie on top of each other again: every stripe has moved to the place of the next. The outline has not moved at all.",
    },
    plan: [
      "Find the flux between the two ways: field × area of the coil, in square meters.",
      "Divide by h/q = 4.14 × 10⁻¹⁵. That is the number of full turns, and of stripes.",
      "Need an angle? Times 360 for degrees, times 2π for radians.",
      "Whole turns do not show in the picture. Only what is left over does.",
      "Need a distance? One stripe is λ/d times the distance to the screen.",
    ],
    say: {
      ask: "Why does exactly one unit of flux bring back the old picture?",
      points: ["The flux turns the arrow of one way against that of the other", "One unit h/q makes just one full turn", "An arrow after a full turn points as before", "So the two arrows add up as they did without the flux"],
      model: "What you see on the screen depends on how the two arrows stand to each other. The flux in the coil turns one of them against the other. One unit is just enough for a full turn. But an arrow that has gone all the way around points in its old direction again. So at every place on the screen the two add up to the same as before, and nobody can tell the difference.",
    },
    step: "Only the difference counts",
    before: { lesson: "quantum-behavior", what: "how the arrows of two ways add up to stripes" },
    make: (r, level) => (level === 1 ? shiftOnce : level === 2 ? shiftLikeLesson : shiftStretch)(r),
  },
  {
    id: "not-there", name: "Feeling a field that is elsewhere", concept: true,
    spot: "Electrons pass a hidden coil without touching its field, and you are asked what happens and what must be believed.",
    teach: [
      "Two boats leave a harbor and go around an island, one on each side. They meet again behind it. On the whole trip nobody sets foot on the island. But if you compare how far each has gone, you learn something about its size. Going around something can tell you about its inside.",
      "Electron waves are like that. With a ball you would ask: what pushes it here, and now? Past a hidden coil nothing does, so a ball would fly on as if the coil were not there. An electron wave asks something else: by how much is my arrow turned on this way? The rule for that has A in it, and A is all around the coil.",
      "So the stripes move, though no electron ever meets the field. You may explain it with the flux of B. Then you must accept that a field over there acts on an electron over here. Or you explain it with A, which is where the electron is. But A cannot be measured at one point, only its sum around a loop.",
      "What does not change is just as telling. The outline of the pattern stays, for no force acts. The stripes stay clear, for every electron gets the same turn.",
    ],
    see: {
      demo: { plot: "abshift" },
      guess: "Raise the flux slowly from 0 to 1. Watch two things: the stripes, and the wide outline that they fill. Will both move? And will the bright stripes lose any of their height?",
      saw: "Only the stripes slide. The outline stays, and at each place the stripes reach up to it as before. The readout says all the time that the field on the electrons' paths is 0.",
    },
    plan: [
      "Is there flux between the two ways? That alone decides.",
      "Does the particle have a charge? Without one nothing happens.",
      "Stripes slide, arrows keep their length, the outline stays.",
      "Beware of the word force. The rule for waves does not have it.",
    ],
    say: {
      ask: "How can a coil change what electrons do, if they never touch its field?",
      points: ["For waves the question is not what pushes, but how far the arrows turn", "A turns them, and A is there outside the coil", "On the two sides of the coil it points with and against the electrons", "So the two arrows meet at a different angle, and the stripes move"],
      model: "Nothing pushes the electrons, and if they were little balls, nothing would happen. But they move like waves, and each way to the screen has an arrow that turns on the trip. Around the coil there is no magnetic field, but there is A. On one side it runs along with the electrons and on the other against them, so the two arrows are turned differently. When they meet, they fit together at other places than before, and there the bright stripes are now.",
    },
    step: "An experiment",
    before: { lesson: "quantum-behavior", what: "electrons behind two slits, and the arrow that belongs to each way" },
    make: fromCases(hidden),
  },
  {
    id: "when-it-changes", name: "What still holds when things change", concept: true,
    spot: "Something is suddenly shaken, switched on or taken away, and you are asked which rule you may use, or when something arrives.",
    teach: [
      "Drop a stone into a pond. Far out a duck sits still for a while, until the ripple comes. If somebody asks what the water does under the duck now, you must know what the stone did some time ago. Fields are like that pond. A change runs outward at the speed of light.",
      "Coulomb's law forgets the ripple. It speaks as if the duck knew at once. That is right only when nothing has changed for a while. For moving charges take the same sums, but use each charge as it was a time r/c ago.",
      "And one thing comes in new. A changing A makes an electric field of its own: E = −∇φ − (rate of change of A). If A goes from 0.0004 to zero in 0.01 seconds, that is 0.04 volts for each meter, though no charge is near.",
      "What never fails: the push q (E + v × B), ∇·E = ρ/ε₀, ∇·B = 0, B = ∇ × A, and the energy (ε₀/2)(E² + c² B²) in each cubic meter. They speak about one place at one moment.",
    ],
    see: {
      demo: { plot: "fluxturn" },
      guess: "This graph was drawn for a coil that turns in a field. The same two curves come out when the coil stands still and the field through it swings up and down, so read it that way here. Then the flux is A once around the wire, and the voltage is E once around it. When is the voltage largest: when the flux is largest, or when it is just going through zero?",
      saw: "When it goes through zero, for there it changes fastest. At the peak of the flux the voltage is zero. Now go from 10 swings a second to 20. The flux gets no larger, but the highest voltage goes from 1.26 to 2.51 volts. What counts is how fast A changes, not how large it is.",
    },
    plan: [
      "Is anything changing? If not, all the old rules hold.",
      "If yes: does the rule compare far places at one moment? Then it needs the delay r/c.",
      "Is A changing here? Then add its rate of change to E, with a minus.",
      "For energy use the fields themselves, not charges and currents.",
    ],
    say: {
      ask: "Why is Coulomb's law not quite true for a charge that is shaken?",
      points: ["It uses the distance as it is now", "But a change in the field travels at the speed of light", "Far away the field is still the old one", "So you must use the place of the charge as it was a time r/c ago"],
      model: "Coulomb's law says how strong the field is if you know where the charge is now. But I cannot know where it is now if I am far away. The news of its move comes to me at the speed of light. Until then the field at my place is the one from before. So for a shaken charge I have to use the place where it was when the news left it. For a charge at rest that makes no difference, and there the law is right.",
    },
    step: "What holds only when nothing changes",
    before: { lesson: "electromagnetism", what: "how a changing magnetic flux makes an electric field that goes around" },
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
        { value: 6, why: "You divided the square centimeters by 100. A square meter has 10,000 of them.", mistake: "raw-number", work: ["4 × 5 / 100 = 0.2 m²", "50 × 2 × 0.2 × 0.3 = 6"] },
        { value: 0.0012, why: "That is the twist on a single turn. All 50 are twisted alike.", mistake: "one-part-only", work: ["2 × 0.002 × 0.3 = 0.0012"] },
        { value: 0.2, why: "0.2 is the magnetic moment, in A·m². Multiply it by the field to get the twist.", mistake: "stopped-early", work: ["50 × 2 × 0.002 = 0.2"] },
        { value: 0, why: "The axis stands at a right angle to the field, so θ is 90° and not 0°. The field lies in the flat of the coil, and there the twist is strongest.", mistake: "plane-for-axis", work: ["sin 0° = 0"] },
        { value: 0.03, why: "The current is missing. It is 2 amperes, and each ampere is pushed.", mistake: "one-part-only", work: ["50 × 0.002 × 0.3 = 0.03"] },
      ],
      solution: ["Area of one turn: 0.04 × 0.05 = 0.002 m².", "Magnetic moment: turns × current × area = 50 × 2 × 0.002 = 0.2 A·m². Its arrow points along the axis of the coil.", "The axis is at a right angle to the field, so sin θ = 1 and the twist is as strong as it can be.", "Twist = μ B = 0.2 × 0.3 = 0.06 N·m."],
      sense: "Check it with the pushes: each long side feels 50 × 2 × 0.05 × 0.3 = 1.5 N, at 0.02 m from the middle. Two of them make 2 × 1.5 × 0.02 = 0.06 N·m.",
    },
    // A free compass needle is swinging, slowly losing energy to friction.
    "3zl9ma": {
      idea: "turn-energy", level: 1, options: [{ mistake: "zero-is-lowest", work: ["U = −μ B cos 90° = 0, and nothing is less than nothing."] }, null, { mistake: "slope-for-height", work: ["sin 0° = 0 and sin 180° = 0, so it can rest in both."] }],
      solution: ["Friction takes energy away, swing after swing, until the needle has reached the lowest energy that it can have.", "U = −μ B cos θ. At a right angle it is 0, along the field it is −μ B, against the field +μ B. The lowest is along the field.", "Against the field there is no twist either, but the energy falls on both sides of it. The smallest shake, and the needle swings all the way around."],
      sense: "It is what every compass does: it swings back and forth about north, less and less, and stays there.",
    },
    // Does a steady magnetic field do work on a moving charge?
    pliybe: {
      idea: "who-pays", level: 1, options: [null, { mistake: "field-does-work" }, { mistake: "field-does-work", work: ["Only then is there a force, and a force does work."] }],
      solution: ["The magnetic push is q v × B. By its very form it stands at a right angle to v.", "Work is push along the way, and along the way this push has no part.", "So the energy of motion stays the same. The field turns the charge, however strong it is, and never makes it faster or slower."],
      sense: "In a steady magnetic field a charge goes around in a circle at the same speed for as long as nothing else acts on it.",
    },
    // A loop with a steady current swings into line with a big magnet's field.
    "1qik38c": {
      idea: "who-pays", level: 3, options: [{ mistake: "uncounted-payer" }, { mistake: "uncounted-payer", work: ["Motion goes up, so the field must go down, for nobody else is there."] }, null],
      solution: ["Make the list of everyone who can hold or give energy: the motion, the field, the battery of the loop, the battery of the magnet.", "The motion gains, say, 1 J. The field gains 1 J too, for the true energy +μ B cos θ grows as the loop lines up.", "While the loop turns, the flux through both circuits changes, and that works against the currents. To hold them steady each battery must give 1 J more.", "In: 2 J from the batteries. Out: 1 J for the motion and 1 J for the field. The books are closed."],
      sense: "Without batteries the currents would drop a little, and the field would pay for the motion alone.",
    },
    // A coil carries 4 amperes. Its own field gives a total flux of 0.5
    "5lh4wg": {
      idea: "current-times-flux", level: 1,
      typed: [
        { value: 2, why: "The half is missing. The coil makes this field itself, and while the current was built up, the flux was only half as large on the average.", mistake: "forgot-half", work: ["4 × 0.5 = 2 J"] },
        { value: 4, why: "You used the square of the current. In ½ × current × flux it stands once, because its second power is hidden in the flux.", mistake: "wrong-power", work: ["½ × 4² × 0.5 = 4"] },
        { value: 8, why: "You divided by the flux. More flux means more energy, not less.", mistake: "upside-down", work: ["4 / 0.5 = 8"] },
        { value: 0.25, why: "The current is missing. Each ampere would have this much, and there are 4.", mistake: "one-part-only", work: ["½ × 0.5 = 0.25"] },
      ],
      solution: ["For all currents together U = ½ × the sum of j·A. For a single circuit this is ½ × current × the flux of its own field.", "½ × 4 × 0.5 = 1 J."],
      sense: "It is about the work of lifting an apple by one meter. If you break the circuit, this energy jumps across the switch as a spark.",
    },
    // You turn on the hidden coil. What do the stripes do?
    r4wj0c: {
      idea: "not-there", level: 1, options: [{ mistake: "only-where-b-is" }, null, { mistake: "phase-is-not-length" }],
      solution: ["Along each way the electron's arrow is turned by (q/ħ) × the sum of A along that way.", "A goes around the coil. On the one side it runs with the electrons, on the other against them. So the two arrows are turned by different angles.", "They now fit together at other places on the screen than before, and there the bright stripes are.", "The difference is the same for every electron, so all stripes move together, by the same amount."],
      sense: "The rule for the phase says so, and experiments have shown it many times since 1960.",
    },
    // You set the flux in the coil to exactly half a unit, h/(2q).
    "130b5tl": {
      idea: "stripe-shift", level: 2, options: [null, { mistake: "phase-is-not-length" }, { mistake: "turns-and-angles", work: ["h/(2q) is a whole turn"] }],
      solution: ["A flux of h/q turns the arrow of one way once around against the other.", "Half of it, h/(2q), makes half a turn, 180°.", "Where the two arrows pointed the same way, they now point opposite ways and cancel. Where they cancelled, they now help each other.", "So bright and dark change places."],
      sense: "In stripes it is half a stripe. That takes each bright one just to the middle of the dark gap beside it.",
    },
    // A very thin coil has a cross-section of 0.8 millionths of a square millimeter
    "1u0d7s": {
      idea: "stripe-shift", level: 2,
      typed: [
        { value: 0.824, why: "You used ħ/q in place of h/q. That turns the arrow by one radian only, and a stripe takes a full turn.", mistake: "turns-and-angles", work: ["4.14 × 10⁻¹⁵ / 6.28 = 6.59 × 10⁻¹⁶", "6.59 × 10⁻¹⁶ / (8 × 10⁻¹³) = 8.24 × 10⁻⁴ T"] },
        { value: 2.59, why: "You used half a unit, h/(2q). That moves the pattern by half a stripe.", mistake: "turns-and-angles", work: ["2.07 × 10⁻¹⁵ / (8 × 10⁻¹³) = 0.00259 T"] },
        { value: 0.00517, why: "That is the field in tesla. The question asks for thousandths of a tesla.", mistake: "raw-number", work: ["4.14 × 10⁻¹⁵ / (8 × 10⁻¹³) = 0.00517 T"] },
        { value: 193, why: "The division is upside down. Flux is field times area, so the field is flux divided by area.", mistake: "upside-down", work: ["8 × 10⁻¹³ / (4.14 × 10⁻¹⁵) = 193"] },
      ],
      solution: ["One stripe takes one unit of flux, h/q = 4.14 × 10⁻¹⁵ T·m².", "Flux is field × area, so the field is flux / area.", "4.14 / 8 = 0.5175, and 10⁻¹⁵ / 10⁻¹³ = 10⁻². Together that is 0.005175 T, or 5.17 millitesla."],
      sense: "Such a weak field in such a thin coil, and it moves the whole pattern by a full stripe. Electron waves are very fine meters for flux.",
    },
    // Someone wants to explain the shift of the stripes using only B.
    s3rrhf: {
      idea: "not-there", level: 3, options: [{ mistake: "only-where-b-is", work: ["B is large in the coil, so it is large enough."] }, null, { mistake: "only-where-b-is", work: ["If B does it, they must have met B somewhere."] }],
      solution: ["The shift is (q/ħ) × the flux of B between the two ways. So a formula with B alone does exist, and it gives the right number.", "But this B is in the coil, and the electrons are outside. At their places B is zero all the time.", "So whoever uses only B must accept that a field in one place acts on an electron in another.", "With A the cause is where the electron is. The price is that A cannot be measured at a single point, only its sum around a loop."],
      sense: "Physicists still discuss what this says about nature. About the numbers, and about what the screen shows, nobody disagrees.",
    },
    // A charge is suddenly shaken. Which rule still gives the right answer at every moment?
    khft1v: {
      idea: "when-it-changes", level: 1, options: [null, { mistake: "at-once" }, { mistake: "rule-of-rest" }],
      solution: ["Ask of each rule what it speaks about.", "F = q (E + v × B) speaks about one charge, and the fields at its own place at this moment. Nothing has to travel, so it holds always.", "Coulomb's law connects two far places at the same moment. But the news of the shaking needs a time r/c, so in between it is wrong.", "E as the slope of the voltage leaves out what a changing A adds, and while a charge is shaken, A does change."],
      sense: "The force law is easy to trust and not enough by itself: you still have to find out what E and B are at that place and moment.",
    },
  },
};
