/** Coils and magnets: strong fields, the vector potential, small loops, and what a magnet is made of. */
import type { Random } from "../random";
import { area, type Case, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, round } from "../write";

/** 1/(ε₀ c²) is 1.257 millionths, and divided by 4π it is 10⁻⁷. */
const K = 1.257e-6, K4 = 1e-7;
const { PI } = Math, RAD = PI / 180;

type P3 = readonly [number, number, number];
/** Cuts a wire into short straight steps and adds up what each one gives to B, as Biot and Savart say. The path runs from t = 0 to t = 1. */
function bySteps(path: (t: number) => P3, current: number, at: P3, steps = 400): [number, number, number] {
  const sum: [number, number, number] = [0, 0, 0];
  for (let i = 0; i < steps; i++) {
    const a = path(i / steps), b = path((i + 1) / steps), d = a.map((q, k) => b[k] - q), e = at.map((q, k) => q - (a[k] + b[k]) / 2), r3 = Math.hypot(...e) ** 3;
    for (let k = 0; k < 3; k++) sum[k] += (K4 * current * (d[(k + 1) % 3] * e[(k + 2) % 3] - d[(k + 2) % 3] * e[(k + 1) % 3])) / r3;
  }
  return sum;
}
/** A round wire in the floor, or a part of it, that goes against the clock from `from` to `to`, counted in full turns. */
const arc = (radius: number, from = 0, to = 1) => (t: number): P3 => { const w = 2 * PI * (from + (to - from) * t); return [radius * Math.cos(w), radius * Math.sin(w), 0]; };
/** A tiny ring with this magnetic moment, its axis up. What does it give at a place x across and z up? Added up step by step. */
const tinyRing = (moment: number, x: number, z: number) => { const a = Math.hypot(x, z) / 40; return bySteps(arc(a), moment / (PI * a * a), [x, 0, z], 160); };
/** The middle of an endless coil, ring by ring: the ring at z = a tan t gives K I a²/(2 (a² + z²)^1.5). */
const ringByRing = (perMeter: number, current: number, a = 0.03) =>
  area((t) => { const z = a * Math.tan(t); return ((K * current * a * a) / (2 * (a * a + z * z) ** 1.5)) * perMeter * (a / Math.cos(t) ** 2); }, -PI / 2, PI / 2, 300);
/** A around a long coil, from its currents alone: each strip of the winding adds an arrow in its own direction that goes with −ln of the distance. */
const fromStrips = (B: number, a: number, r: number) => area((w) => (-B * a * Math.cos(w) * Math.log(r * r + a * a - 2 * r * a * Math.cos(w))) / (4 * PI), 0, 2 * PI, 720);

/** A number below a line: 3 × 10⁻⁵ needs brackets there. */
const under = (x: number) => (num(x).includes("×") ? `(${num(x)})` : num(x));
const amps = (n: number) => many(n, "ampere");
/** Next to the Earth's 50 microtesla. */
const byEarth = (micro: number) => { const k = num(micro < 40 ? 50 / micro : micro / 50, 2); return `The Earth's field is about 50 microtesla${k === "1" ? ", just about the same" : micro < 40 ? `. That is ${k} times as strong as this` : `, so this is ${k} times that`}.`; };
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

const mistakes: Mistake[] = [
  {
    id: "whole-winding", habit: "names", name: "Counted the whole winding",
    thinking: "More winding, more magnet: so it is natural to take all the turns, or all the wire, for the strength of the coil. More turns do help, but only because they usually sit closer together.",
    why: [
      "Take a thin coil of 1,000 turns that is 10 cm long, and wind the same turns onto a tube of 10 m. There are still 1,000 of them. But where you are, there is now one turn on each centimeter instead of 100, and the field is 100 times weaker.",
      "Or put a second long coil just like the first behind it, end to end. Twice the turns, and in the middle of each the field hardly changes. The new turns are far away.",
    ],
    fix: "Divide the number of turns by the length in meters. That is n, the turns on each meter, and only n goes into the formula.",
    always: "Turns divided by meters first. The formula wants n, not N.",
  },
  {
    id: "raw-number", habit: "units", name: "Put a number in as it stood",
    thinking: "The number was there, so it went in, or came out, just as it stood. But a question uses handy units: centimeters, square centimeters, millitesla, a diameter. The formula was made for meters, square meters, tesla and the radius.",
    why: [
      "Lay a square meter on the floor and fill it with little squares of 1 cm. You need 100 rows of 100, which makes 10,000. If you divide by 100 only, your coil has become 100 times too large.",
      "See what it does: a loop of 10 square centimeters is no larger than a big postage stamp. Take it as 0.1 square meters, and it is as large as a tray.",
    ],
    fix: "Before anything else, rewrite every length in meters and every area in square meters, and halve a diameter. At the end, look at the unit beside the box.",
    always: "Meters, square meters, radius. Rewrite them before you begin.",
  },
  {
    id: "near-and-far", habit: "limits", name: "Mixed up near and far",
    thinking: "How wide a coil is, and how much wire is in it, sounds as if it must always matter in the same way. It does not. Inside a long coil one thing counts and far away another, and the two are easy to swap.",
    why: [
      "Inside a long coil the width drops out. Make it twice as wide, and each turn is farther from you and gives less. But now more turns along the tube count as near ones. The two make up for each other exactly.",
      "Far away it is the area that counts. Take a meter of wire, fold it in the middle and lay the halves side by side: much wire, no area, no field. Open the same wire into a circle, and it is a magnet.",
    ],
    fix: "Ask first where you are. Inside a long coil: current and turns on each meter. Far away: current × turns × area. Nothing else.",
    always: "Inside a long coil the width drops out. Far away the area is what counts.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Took the wrong power",
    thinking: "Something gets weaker with distance, or stronger with the current, and you let it do so evenly or with the square. Both are common in physics, so one of them comes to mind first.",
    why: [
      "The field of a single charge fades with the square of the distance. In a loop two opposite sides work against each other, and the farther you are, the better they cancel. That costs one more power: twice as far leaves an eighth, not a quarter.",
      "And in a coil: if you double the current, each turn gives twice its field, so B doubles. The heat is another matter. Twice as many electrons pass, and each is pushed through by twice the voltage. That makes four times the heat.",
    ],
    fix: "Say the power aloud before you use it: B with the current itself, heat with its square, a small loop with one over the distance cubed.",
    always: "Field: current. Heat: current squared. Far from a loop: distance cubed.",
  },
  {
    id: "a-is-not-b", habit: "names", name: "Gave A the habits of B",
    thinking: "A and B both come from currents, both fill the space around them, and both are arrows. So you let one of them do what belongs to the other.",
    why: [
      "Look at one straight wire. B goes around it. A runs beside it, in the direction of the current, weaker farther out. They are at right angles everywhere.",
      "Or point the end of a short wire straight at your nose. It adds to A at your nose, as every bit of current does. To B it adds nothing at all. And outside a long coil it is the same story: there is A, and there is no B.",
    ],
    fix: "A copies the current. B tells how A changes from place to place, how it turns a small wheel. Ask for one at a time.",
    always: "A goes along with the current. B is the turning of A.",
  },
  {
    id: "one-true-a", habit: "everyday", name: "Thought there is only one right A",
    thinking: "At one place there is one temperature and one wind. So a field ought to have one value at each point, and if two people find different ones, somebody is wrong. For B that is true.",
    why: [
      "How high is your table? 75 cm above the floor, or 300 m above the sea. Both are right, because only differences of height do anything. A is like that, only more so: what can be measured is its circulation around loops.",
      "Take an even field of 2 tesla pointing up. The arrows (−y, x), which go around, give it. So do the arrows (0, 2x), which all point the same way. Work out the turning at any point: it is 2 both times.",
    ],
    fix: "Do not compare the arrows of A. Compare how they circulate. If that is the same around every loop, they give the same B.",
    always: "Two different A may both be right. Compare the circling, not the arrows.",
  },
  {
    id: "rule-from-elsewhere", habit: "limits", name: "Used a rule that belongs elsewhere",
    thinking: "By now there are many short rules: for the inside of a long coil, for a straight wire, for the middle of a ring, for far away, and for which A you may choose. Each is right where it belongs, and they look alike. You used one outside of its place.",
    why: [
      "Inside a long coil A grows as you go out. If that rule went on outside, a coil no thicker than your thumb would have an enormous A at the other end of town.",
      "Or compare a ring with a straight wire at the same distance and the same current. In the ring every bit of wire is that close to you. Of the straight wire only a few centimeters are, and the rest is far off. So the ring gives about 3 times as much. One rule cannot serve both.",
    ],
    fix: "Before you take a formula, say in words which shape and which place it was made for. Then check that you are there.",
    always: "Every rule has an address: which shape, and which place.",
  },
  {
    id: "only-wires", habit: "everyday", name: "Thought a current needs a wire",
    thinking: "Every current you meet at home runs in a wire, from a battery or a socket. So the word current sounds like copper, and without copper there seems to be none.",
    why: [
      "Lightning is a current of thousands of amperes, and there is no wire. Compasses on ships have been turned around by it.",
      "A current is charge that passes by, and nothing else. If a charged ring spins and a millionth of a coulomb goes past you 100 times a second, that is a ten-thousandth of an ampere, whatever the ring is made of. The metal in a wire is only a handy road.",
    ],
    fix: "Ask: does charge pass by, and is it more of one sign than of the other? If so, it is a current and it makes a field.",
    always: "Charge that passes by is a current. The road does not matter.",
  },
  {
    id: "rider-at-rest", habit: "viewpoint", name: "Mixed up two ways of riding along",
    thinking: "Riding along with a charge worked so well in the last lesson that it is tempting to do it always, or else never to trust it again. But it matters how you ride.",
    why: [
      "Sit in a smooth train with your eyes shut and a cup of tea in your hand. You cannot tell whether you move. Now sit on a merry-go-round: the tea climbs up one side of the cup, and you must hold on. Turning can be felt from inside, moving straight ahead cannot.",
      "The laws of E and B are the same for everyone who goes straight ahead at a steady speed. For someone who turns, even a ball that nobody touches flies in a curve. If Newton's law looks different there, so do the laws of E and B.",
    ],
    fix: "Straight and steady: use the laws as they are, from any seat. Turning: get off, and work it out from the ground.",
    always: "Straight and steady may ride along. Whoever turns must get off first.",
  },
  {
    id: "pole-stuff", habit: "picture", name: "Thought of magnetism as a stuff",
    thinking: "Magnets are painted red and blue, one half north and one half south. So it looks as if a magnet were filled with something, a stuff that you could cut apart, that could leak out, be used up or crowd together.",
    why: [
      "Magnetize a steel needle and break it. Hang both halves from threads. Each one turns one end to the north, though one half never had a north end before.",
      "Think of a rope. It has two ends, but there is no “left-end stuff” in it. Cut it, and you have two ropes with two ends each. What is spread through a magnet is tiny loops, and an end is only the place where their row stops.",
    ],
    fix: "Picture a stack of coins, each with a current around its rim. Cut the stack anywhere: each part is a stack of coins again.",
    always: "Poles are ends, not a filling. Cut it, and there are new ends.",
  },
  {
    id: "which-place", habit: "reading", name: "Swapped along and beside",
    thinking: "A small loop has two simple results: one on its axis and one beside it. They look nearly the same, and you gave one the size, the direction or the angle of the other, or you treated both alike.",
    why: [
      "On the axis the field is twice as strong as at the same distance beside the loop, and there it points the opposite way. The Earth shows it: about 60 microtesla at the magnetic poles, and 30 at the magnetic equator.",
      "You can check it with a flat coil on the table and a phone app that shows the part of the field that points up. Note how much this number changes when you switch the coil on: first 20 cm above it, then 20 cm to the side. The second change is half the first, and it goes the other way. What was there before is the Earth's own field.",
    ],
    fix: "Sketch the loop and its axis, and mark where you are. The part along the line to you takes 2 and cos θ, the part across it takes 1 and sin θ.",
    always: "Along the axis twice as strong. Beside it half, and backward.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "Two fields at one place, so you added their sizes, as you would add two prices. When both point the same way, that is even right.",
    why: [
      "Walk 4 m east and then 3 m north. You have walked 7 m, but you are 5 m from where you began. Two arrows at a right angle make the long side of a triangle, and it is always shorter than the sum.",
      "Around a ring it happens too. High above the middle, the push from each step of wire leans outward. The steps on the other side lean the opposite way, and all that leans cancels. Only the part along the axis is left to add.",
    ],
    fix: "Split each arrow into a part along one line and a part across it. Add parts of the same direction, and join the two sums with Pythagoras.",
    always: "Split arrows into parts before you add them.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stood out, and you worked with that. Something else also counts and is easy to miss: the other turns, a second coil, the missing half of a circle, the rest of the way.",
    why: [
      "A coil of 100 turns with 2 amperes is, for the field, 200 amperes going around. Leave out the turns, and you are off by a factor of 100. No compass would forgive that.",
      "Fields add up from everything that is there. If you switch off one of two coils, something changes. So both must stand in your sum, and each with the part of it that is really there.",
    ],
    fix: "Go through the question once and put a mark at every number. Those that you did not use need a reason.",
    always: "Count every number in the question. Why did you leave one out?",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is true, and you need it. But it belongs to the start or the middle of the way. It feels like the answer because it stands right there, or because it took some work to get.",
    why: [
      "The units show it. Current times area is in ampere square meters: that is a magnetic moment, and not yet a field. Field times area is a flux, and not yet A.",
      "Ask whether your number could be the answer. The same moment gives a strong field at 10 cm and next to nothing at 10 m. So the moment alone cannot say how strong the field is where you stand.",
    ],
    fix: "Say what your number is, with its unit, and compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Did one step the wrong way around",
    thinking: "You had the right numbers and the right idea. Then one of them was multiplied where it should divide, or a factor of 2 got lost, or a wrong key was pressed. With so many letters below the line this happens quickly.",
    why: [
      "A test takes five seconds. Make one number huge and ask what must happen. Much farther away must mean a weaker field. A longer coil with the same turns must be weaker. If your sum says the opposite, something stands on the wrong side of the line.",
      "Units tell as well. If you want amperes and get amperes per square meter, one area was not used as it should be.",
    ],
    fix: "Before you trust a result, ask in words: more of this gives more or less of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost which way it goes",
    thinking: "You used the right sizes and put them together with the wrong sign. In the text, 5 millitesla look the same whether they help or work against the rest.",
    why: [
      "Fold a long wire in the middle and wind it up doubled. Now each turn has a neighbor whose current goes around the other way. The same wire, the same current, and hardly any field is left: one turn pushes it up, the next one down. Electricians do this on purpose, to make coils without a field.",
      "So the sense in which a current goes around is as important as its size. Curl your right hand along each one and see which way the thumb points.",
    ],
    fix: "Give every current its thumb: up is plus, down is minus. Write the sign down before you add.",
    always: "Right hand first, then the sign, then the sum.",
  },
];

/* ---------- 1. Inside a long coil ---------- */

const COILS = ["A coil for a school experiment", "The coil of a door lock", "The coil of a water valve", "A test coil in a laboratory", "The coil in a doorbell", "The coil of a small switch"] as const;

function coilOnce(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const per = r.pick([5, 8, 10, 12, 15, 20, 25, 30]), I = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), n = per * 100, B = K * n * I * 1e3;
    return either(r, {
      question: `${r.pick(COILS)} is long and has ${per} turns on each centimeter. It carries ${amps(I)}. How strong is the field inside?`,
      right: { value: B, why: `${per} turns on a centimeter are ${num(n)} on a meter. Then 1.257 millionths × ${num(n)} × ${I} = ${num(B / 1e3)} T, which is ${num(B)} millitesla.` },
      wrong: [
        { value: B / 100, why: `You put in ${per} turns. That is for one centimeter, and the formula wants the turns on a whole meter.`, mistake: "raw-number", work: [`1.257 × ${per} × ${I} = ${num(1.257 * per * I)} millionths of a tesla`] },
        { value: B / I, why: "The current is missing. Each ampere gives this much, so it has to be multiplied by the current.", mistake: "one-part-only", work: [`1.257 × ${num(n)} = ${num(1.257 * n)} millionths of a tesla`] },
        { value: B * I, why: "You squared the current. That is the rule for the heat in the wire. The field goes with the current itself.", mistake: "wrong-power", work: [`1.257 × ${num(n)} × ${I}² = ${num(1.257 * n * I * I)} millionths of a tesla`] },
      ],
      typed: { unit: "millitesla", hint: "How many turns are there on a whole meter? Then B = 1.257 millionths × n × I." },
      solution: [`The formula wants the turns on each meter. A meter has 100 centimeters, so n = ${per} × 100 = ${num(n)}.`, `B = n I/(ε₀ c²) = 1.257 × ${num(n)} × ${I} = ${num(1.257 * n * I)} millionths of a tesla.`, `A thousand millionths are one thousandth, so that is ${num(B)} millitesla.`],
      sense: `That is about ${num(B / 0.05, 2)} times the Earth's field of 0.05 millitesla.`,
      proof: () => ringByRing(n, I) * 1e3,
    });
  }
  if (kind === 1) {
    const p = r.pick([0.5, 2, 3, 4, 5]), q = r.pick([0.5, 1.5, 2, 3, 4]), w = r.pick([2, 3]), wide = r.chance(0.6), long = !wide && r.chance(0.6), k = p * q, who = r.pick(PEOPLE);
    if (k === 1) return coilOnce(r);
    const as = (x: number) => (x === 0.5 ? "half" : `${num(x)} times`);
    return either(r, {
      question: `${who} winds a new long coil. Compared with the old one it has ${as(q)} as many turns on each centimeter${wide ? `, it is ${w} times as wide,` : long ? `, it is ${w} times as long,` : ""} and it carries ${as(p)} the current. How many times as strong is the field inside?`,
      right: { value: k, why: `Current and turns on each meter both count, so ${num(p)} × ${num(q)} = ${num(k)}.${wide ? " The width does not matter inside a long coil." : long ? " The extra length does not matter, for the turns on each meter are what counts." : ""}` },
      wrong: [
        ...(wide ? [{ value: k * w, why: "You counted the width too. Inside a long coil it drops out: wider turns are farther away, but more of them are near in comparison.", mistake: "near-and-far", work: [`${num(p)} × ${num(q)} × ${w} = ${num(k * w)}`] }] : []),
        ...(long ? [{ value: k * w, why: "You counted the greater length too. The added turns are far away from where you measure, and they give next to nothing.", mistake: "whole-winding", work: [`${num(p)} × ${num(q)} × ${w} = ${num(k * w)}`] }] : []),
        { value: p * p * q, why: "You squared the current. That is the rule for the heat, not for the field.", mistake: "wrong-power", work: [`${num(p)}² × ${num(q)} = ${num(p * p * q)}`] },
        { value: p, why: "That is only the change of the current. The turns on each centimeter have changed as well.", mistake: "one-part-only", work: [`Only the current counts: ${num(p)}`] },
        { value: q, why: "That is only the change of the turns. The current has changed as well.", mistake: "one-part-only", work: [`Only the turns count: ${num(q)}`] },
      ],
      typed: { unit: "times as strong", hint: "B = n I/(ε₀ c²). Which of the changes are in this formula?" },
      solution: ["Inside a long coil B = n I/(ε₀ c²). Only two things stand in it that you can change: the turns on each meter and the current.", `The turns on each meter are ${as(q)} as many, and the current is ${as(p)} as large.`, `Both multiply the field: ${num(q)} × ${num(p)} = ${num(k)}.`],
      sense: (p > 1) === (q > 1) ? "Both changes work in the same direction, so the result is farther from 1 than either of them alone." : "One change helps and the other hurts, so the result lies between the two.",
      proof: () => ringByRing(1000 * q, 2 * p, wide ? 0.03 * w : 0.03) / ringByRing(1000, 2),
    }, 0.35, (v) => (v === 1 ? "The same as before" : `${num(v)} times as strong`));
  }
  const n = r.pick([800, 1000, 1200, 1500, 2000, 2500, 3000, 4000]), I = r.pick([0.4, 0.5, 0.8, 1.2, 1.5, 2, 2.5, 3, 4]), B = round(K * n * I * 1e3, 3), found = B / (K * n * 1e3);
  return either(r, {
    question: `A long coil has ${num(n)} turns on each meter. You want a field of ${num(B)} millitesla inside. What current does it need?`,
    right: { value: found, why: `One ampere gives 1.257 millionths × ${num(n)} = ${num(1.257e-3 * n)} millitesla, and ${num(B)} / ${num(1.257e-3 * n)} = ${num(found)}.` },
    wrong: [
      { value: 1.257e-3 * n, why: "That is the field in millitesla that one ampere gives. Now ask how many amperes are needed.", mistake: "stopped-early", work: [`0.001257 × ${num(n)} = ${num(1.257e-3 * n)}`] },
      { value: (1.257e-3 * n) / B, why: "The division is upside down. A stronger field must take more current, not less.", mistake: "upside-down", work: [`${num(1.257e-3 * n)} / ${num(B)} = ${num((1.257e-3 * n) / B)}`] },
      { value: found * 1000, why: "The field went in as if it were in tesla. A millitesla is a thousandth of that.", mistake: "raw-number", work: [`${num(B)} / (0.000001257 × ${num(n)}) = ${num(found * 1000)}`] },
    ],
    typed: { unit: "amperes", hint: "How many millitesla does one ampere give in this coil?" },
    solution: [`One ampere gives B = 1.257 × ${num(n)} = ${num(1.257 * n)} millionths of a tesla, which is ${num(1.257e-3 * n)} millitesla.`, `The field goes with the current, so you need ${num(B)} / ${num(1.257e-3 * n)} = ${num(found)} amperes.`],
    sense: "A lamp at home takes a few tenths of an ampere, and an iron about 10. So a small power supply will do.",
    proof: () => solve((i) => ringByRing(n, i) * 1e3 - B, 0, 50),
  });
}

function coilLikeLesson(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const L = r.pick([20, 25, 30, 40, 50, 60, 80]), n = r.pick([1000, 1500, 2000, 2500, 3000, 4000, 5000]), N = (n * L) / 100, I = r.pick([0.5, 1.5, 2, 3, 4, 5, 6, 8]), width = r.pick([2, 3, 4]), B = K * n * I * 1e3;
    if (!Number.isInteger(N)) return null;
    return either(r, {
      question: `${r.pick(COILS)} is ${L} cm long and ${width} cm wide. It has ${num(N)} turns and carries ${amps(I)}. How strong is the field in the middle?`,
      right: { value: B, why: `${num(N)} turns on ${num(L / 100)} m are ${num(n)} on each meter, and 1.257 millionths × ${num(n)} × ${I} = ${num(B)} millitesla.` },
      wrong: [
        { value: K * N * I * 1e3, why: `You put in all ${num(N)} turns. The formula wants the turns on each meter, and this coil is only ${num(L / 100)} m long.`, mistake: "whole-winding", work: [`1.257 × ${num(N)} × ${I} = ${num(1.257 * N * I)} millionths of a tesla`] },
        { value: B / 100, why: "You divided by the length in centimeters. That gives the turns on each centimeter.", mistake: "raw-number", work: [`${num(N)} / ${L} = ${num(N / L)}`, `1.257 × ${num(N / L)} × ${I} = ${num((1.257 * N * I) / L)} millionths of a tesla`] },
        { value: (K * N * I * L * 1e3) / 100, why: "You multiplied by the length. But the same turns on a longer coil sit farther apart and give less.", mistake: "upside-down", work: [`${num(N)} × ${num(L / 100)} = ${num((N * L) / 100)}`, `1.257 × ${num((N * L) / 100)} × ${I} = ${num((1.257 * N * I * L) / 100)} millionths of a tesla`] },
        { value: B * I, why: "You squared the current. The heat goes with its square, the field with the current itself.", mistake: "wrong-power", work: [`1.257 × ${num(n)} × ${I}² = ${num(1.257 * n * I * I)} millionths of a tesla`] },
      ],
      typed: { unit: "millitesla", hint: "First the turns on each meter. The width is only there to tempt you." },
      solution: [`Turns on each meter: n = ${num(N)} / ${num(L / 100)} = ${num(n)}.`, `The coil is ${num(L / width, 2)} times as long as it is wide, so the rule for a long coil will do. The width does not stand in it.`, `B = 1.257 × ${num(n)} × ${I} = ${num(1.257 * n * I)} millionths of a tesla, or ${num(B)} millitesla.`],
      sense: `That is about ${num(B / 0.05, 2)} times the Earth's field. ${B < 12 ? "Without iron, coils of this size give a few millitesla, like a small fridge magnet." : "For a coil without iron that is strong, and it will not stay cool for long."}`,
      proof: () => ringByRing(n, I, width / 200) * 1e3,
    });
  }
  if (kind === 1) {
    const d = r.pick([0.2, 0.25, 0.4, 0.5, 0.8, 1, 2]), layers = r.int(2, 6), I = r.pick(d < 0.3 ? [0.1, 0.15, 0.2, 0.3] : d < 0.45 ? [0.3, 0.4, 0.5, 0.6] : d < 0.7 ? [0.5, 0.8, 1, 1.2] : d < 1.5 ? [1.5, 2, 3, 4] : [8, 10, 12]), one = 1000 / d, n = one * layers, B = K * n * I * 1e3;
    return either(r, {
      question: `Wire ${num(d)} mm thick is wound tightly on a long tube, turn beside turn, in ${layers} layers one on top of the other. It carries ${amps(I)}. How strong is the field inside?`,
      right: { value: B, why: `One layer has 1,000 / ${num(d)} = ${num(one)} turns on each meter, and ${layers} layers have ${num(n)}. Then 1.257 millionths × ${num(n)} × ${I} = ${num(B)} millitesla.` },
      wrong: [
        { value: B / layers, why: `You counted one layer. All ${layers} carry the current around, so all of them count.`, mistake: "one-part-only", work: [`1.257 × ${num(one)} × ${I} = ${num(1.257 * one * I)} millionths of a tesla`] },
        { value: 2 * B, why: "You took half the thickness, as if a radius were asked for. Side by side, each wire takes up its whole thickness.", mistake: "raw-number", work: [`1,000 / ${num(d / 2)} = ${num(2 * one)} turns in one layer`, `1.257 × ${num(2 * n)} × ${I} = ${num(2 * 1.257 * n * I)} millionths of a tesla`] },
        { value: K * (1 / d) * layers * I * 1e3, why: "You counted the turns on a millimeter. The formula wants a whole meter, which is 1,000 times as many.", mistake: "raw-number", work: [`${layers} / ${num(d)} = ${num(layers / d)}`, `1.257 × ${num(layers / d)} × ${I} = ${num((1.257 * layers * I) / d)} millionths of a tesla`] },
        { value: K * 1000 * d * layers * I * 1e3, why: "You multiplied by the thickness. But thicker wire means fewer turns on a meter.", mistake: "upside-down", work: [`1,000 × ${num(d)} × ${layers} = ${num(1000 * d * layers)}`, `1.257 × ${num(1000 * d * layers)} × ${I} = ${num(1257 * d * layers * I)} millionths of a tesla`] },
      ],
      typed: { unit: "millitesla", hint: "How many wires of this thickness fit side by side on one meter? Then count the layers." },
      solution: [`Side by side, each turn takes ${num(d)} mm. On one meter, 1,000 mm, there is room for 1,000 / ${num(d)} = ${num(one)} turns.`, `${layers} layers make n = ${num(one)} × ${layers} = ${num(n)} turns on each meter.`, `B = 1.257 × ${num(n)} × ${I} = ${num(1.257 * n * I)} millionths of a tesla, or ${num(B)} millitesla.`],
      sense: "The outer layers are a little wider than the inner ones. Inside a long coil that makes no difference.",
      proof: () => Array.from({ length: layers }, (_, i) => ringByRing(one, I, 0.02 + (i * d) / 1000)).reduce((a, b) => a + b, 0) * 1e3,
    });
  }
  const L = r.pick([15, 20, 25, 30, 40, 50, 60]), I = r.pick([1, 2, 2.5, 4, 5, 8, 10]), B = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), n = (B * 1e-3) / (K * I), N = (n * L) / 100;
  if (N < 60 || N > 5000) return null;
  return either(r, {
    question: `${r.pick(PEOPLE)} wants ${num(B)} millitesla in the middle of a narrow tube ${L} cm long, with ${amps(I)}. How many turns have to be wound on it in all?`,
    right: { value: N, why: `It takes n = ${num(B / 1000)} / (0.000001257 × ${I}) = ${num(n)} turns on each meter. The tube is ${num(L / 100)} m long, so ${num(N)} turns.` },
    wrong: [
      { value: n, why: `That is the number of turns on a whole meter. The tube is only ${L} cm long.`, mistake: "whole-winding", work: [`${num(B / 1000)} / (0.000001257 × ${I}) = ${num(n)}`] },
      { value: (n * 100) / L, why: "You divided by the length. A shorter tube with the same crowding needs fewer turns, not more.", mistake: "upside-down", work: [`${num(n)} / ${num(L / 100)} = ${num((n * 100) / L)}`] },
      { value: N * I, why: "The current is missing. With more amperes, fewer turns do the same.", mistake: "one-part-only", work: [`${num(B / 1000)} / 0.000001257 × ${num(L / 100)} = ${num(N * I)}`] },
    ].filter((w) => w.value !== N),
    typed: { unit: "turns", hint: "First find n, the turns on each meter, from B = n I/(ε₀ c²). Then use the length." },
    solution: [`Turn B = n I/(ε₀ c²) around: n = B / (1.257 millionths × I).`, `n = ${num(B / 1000)} / (0.000001257 × ${I}) = ${num(n)} turns on each meter.`, `The tube has only ${num(L / 100)} m: ${num(n)} × ${num(L / 100)} = ${num(N)} turns.`],
    sense: "Hundreds or thousands of turns are normal. That is why coils are wound by machines.",
    proof: () => (solve((q) => ringByRing(q, I) * 1e3 - B, 1, 1e5) * L) / 100,
  });
}

function coilStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const small = r.chance(0.6), k = r.pick([1.5, 2, 2.5, 3, 4]), B1 = small ? r.pick([4, 5, 8, 10, 12, 20]) : r.pick([4, 5, 6, 8]), P1 = small ? r.pick([6, 8, 10, 12, 15, 20, 24]) : r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), B2 = B1 * k, P2 = P1 * k * k;
    const [fu, pu] = small ? ["millitesla", "watts"] : ["tesla", "million watts"], thing = small ? "A copper coil" : "A large copper magnet without iron";
    // Another way: find both currents from the rings, and let R I² do the rest.
    const heat = () => { const I1 = solve((i) => ringByRing(2000, i) - B1, 0, 1e5), I2 = solve((i) => ringByRing(2000, i) - B2, 0, 1e5), R = P1 / (I1 * I1); return R * I2 * I2; };
    if (r.chance(0.6)) return either(r, {
      question: `${thing} gives ${num(B1)} ${fu} and turns ${num(P1)} ${pu} into heat. You turn up the current until it gives ${num(B2)} ${fu}. How much heat must be carried away now?`,
      right: { value: P2, why: `The field is ${num(k)} times as strong, so the current is too. The heat goes with its square: ${num(k)}² × ${num(P1)} = ${num(P2)}.` },
      wrong: [
        { value: P1 * k, why: "You let the heat grow evenly with the current. It grows with the square.", mistake: "wrong-power", work: [`${num(P1)} × ${num(k)} = ${num(P1 * k)}`] },
        { value: P1, why: "The current is larger now, so the wire gets hotter. The heat cannot stay as it was.", mistake: "one-part-only", work: ["Same coil, same heat"] },
        { value: P1 * k ** 3, why: "One factor too many. More current means more charge and a larger push for each bit of it, so two factors and not three.", mistake: "wrong-power", work: [`${num(P1)} × ${num(k)}³ = ${num(P1 * k ** 3)}`] },
        { value: k * k, why: `${num(k * k)} is how many times as much heat there is. Multiply the old heat by it.`, mistake: "stopped-early", work: [`${num(k)}² = ${num(k * k)}`] },
      ],
      typed: { unit: pu, hint: "How many times as large is the current? And with which power of the current does the heat go?" },
      solution: [`The coil is the same, so B goes with the current alone. ${num(B2)} / ${num(B1)} = ${num(k)} times the field takes ${num(k)} times the current.`, "Heat is resistance times the square of the current: more charge passes each second, and each bit of it is pushed through by a larger voltage.", `So the heat is ${num(k)}² = ${num(k * k)} times as large: ${num(P1)} × ${num(k * k)} = ${num(P2)} ${pu}.`],
      sense: small ? "With no way to cool it, such a coil soon gets too hot to touch." : "The strongest copper magnets use over 20 million watts, so magnets of this kind belong beside a power line and a river.",
      proof: heat,
    });
    return either(r, {
      question: `${thing} gives ${num(B1)} ${fu} with ${num(P1)} ${pu} of heat. The cooling could carry away ${num(P2)} ${pu}. How strong a field can it give then?`,
      right: { value: B2, why: `The heat may be ${num(k * k)} times as large. That allows √${num(k * k)} = ${num(k)} times the current, and so ${num(k)} × ${num(B1)} = ${num(B2)} ${fu}.` },
      wrong: [
        { value: B1 * k * k, why: "You let the field grow as fast as the heat. But the heat goes with the square of the current, so the field gains much less.", mistake: "wrong-power", work: [`${num(P2)} / ${num(P1)} = ${num(k * k)}`, `${num(B1)} × ${num(k * k)} = ${num(B1 * k * k)}`] },
        { value: k, why: `${num(k)} is how many times as large the current can be. The question asks for the field.`, mistake: "stopped-early", work: [`√${num(k * k)} = ${num(k)}`] },
        { value: B1, why: "Better cooling allows more current, and more current gives more field.", mistake: "one-part-only", work: ["Same coil, same field"] },
      ],
      typed: { unit: fu, hint: "How many times as large may the current be, if the heat goes with its square?" },
      solution: [`The heat may grow by ${num(P2)} / ${num(P1)} = ${num(k * k)}.`, `It goes with the square of the current, so the current may grow by √${num(k * k)} = ${num(k)}.`, `The field goes with the current itself: ${num(B1)} × ${num(k)} = ${num(B2)} ${fu}.`],
      sense: `${num(k * k)} times the heat buys only ${num(k)} times the field. That is why superconductors were worth waiting for.`,
      proof: () => solve((b) => { const I1 = B1 / ringByRing(2000, 1), I2 = b / ringByRing(2000, 1); return (P1 / I1 ** 2) * I2 ** 2 - P2; }, B1 / 2, B1 * 20),
    });
  }
  if (kind === 1) {
    const n1 = r.pick([1000, 1500, 2000, 2500, 3000]), n2 = r.pick([1000, 1500, 2000, 4000, 5000]), I1 = r.pick([1, 2, 3, 4]), I2 = r.pick([0.5, 1, 2, 3]), same = r.chance(0.4), middle = r.chance(0.7), B1 = K * n1 * I1 * 1e3, B2 = K * n2 * I2 * 1e3, s = same ? 1 : -1, all = B1 + s * B2;
    if (Math.abs(all) < 0.15 * Math.max(B1, B2)) return null;
    const answer = middle ? Math.abs(all) : B1, signed = `${num(B1)} ${same ? "+" : "−"} ${num(B2)} = ${num(all)}`;
    return either(r, {
      question: `A thin long coil sits inside a wide long coil, on the same axis. The wide one has ${num(n1)} turns on each meter and carries ${amps(I1)}. The thin one has ${num(n2)} turns on each meter and carries ${amps(I2)}, ${same ? "going around the same way" : "going around the opposite way"}. How strong is the field ${middle ? "inside the thin coil" : "in the space between the two coils"}?`,
      right: { value: answer, why: middle ? `Inside both coils both fields count. They point ${same ? "the same way" : "opposite ways"}: ${signed} millitesla${all < 0 ? ", so the size is " + num(-all) : ""}.` : `Between the coils you are inside the wide one, but outside the thin one, and outside a long coil there is no field. So only ${num(B1)} millitesla is left.` },
      wrong: [
        { value: middle ? B1 + B2 * -s : Math.abs(all), why: middle ? `The currents go around ${same ? "the same way, so the fields help each other" : "opposite ways, so the fields work against each other"}.` : "You counted the thin coil too. Its field is shut up inside it, and here you are outside it.", mistake: middle ? "lost-direction" : "rule-from-elsewhere", work: [middle ? `${num(B1)} ${same ? "−" : "+"} ${num(B2)} = ${num(B1 - s * B2)}` : `${signed}${all < 0 ? `, so the size is ${num(-all)}` : ""}`] },
        { value: B2, why: middle ? "That is the thin coil alone. The field of the wide one goes on right through it." : "That is the field inside the thin coil, and here you are outside it.", mistake: middle ? "one-part-only" : "rule-from-elsewhere", work: [`1.257 × ${num(n2)} × ${I2} = ${num(1.257 * n2 * I2)} millionths of a tesla`] },
        { value: middle ? B1 : B1 + B2, why: middle ? "That is the wide coil alone. The thin one adds its own field in here." : "Both fields added up would need you to be inside both coils.", mistake: middle ? "one-part-only" : "rule-from-elsewhere", work: [middle ? `1.257 × ${num(n1)} × ${I1} = ${num(1.257 * n1 * I1)} millionths of a tesla` : `${num(B1)} + ${num(B2)} = ${num(B1 + B2)}`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "millitesla", hint: "Take each coil by itself: are you inside it or outside? And which way does its field point?" },
      solution: [`Wide coil: 1.257 × ${num(n1)} × ${I1} = ${num(1.257 * n1 * I1)} millionths of a tesla, or ${num(B1)} millitesla, everywhere inside it.`, `Thin coil: 1.257 × ${num(n2)} × ${I2} = ${num(1.257 * n2 * I2)} millionths, or ${num(B2)} millitesla, but only inside it. Outside a long coil there is no field.`, middle ? `Inside the thin coil you are inside both. The currents go ${same ? "the same way" : "opposite ways"}, so ${same ? "the fields add up" : "one field is taken from the other"}: ${signed} millitesla.` : `Between the coils you are inside the wide one and outside the thin one. So only the first counts: ${num(B1)} millitesla.`, ...(middle && all < 0 ? [`The minus sign says that the thin coil wins. The size is ${num(-all)} millitesla.`] : [])],
      sense: "Each coil knows nothing of the other. Work them out one by one, and add up what is there at your place.",
      // Another way: the ring sum for the wide coil, and for the thin one the step in B across its winding, which is K n I.
      proof: () => { const wide = ringByRing(n1, I1, 0.08), thin = middle ? ringByRing(n2, I2, 0.02) : 0; return Math.abs(wide + s * thin) * 1e3; },
    });
  }
  const D = r.pick([2, 2.5, 3, 4, 5, 6]), L = r.pick([20, 30, 40, 50]), wire = r.pick([25, 40, 50, 60, 80, 100, 120, 150]), I = r.pick([1, 2, 3, 4]), once = PI * D * 0.01, N = wire / once, n = N / (L / 100), B = K * n * I * 1e3;
  if (N < 200 || N > 40 * L || L < 5 * D) return null;
  return either(r, {
    question: `${r.pick(PEOPLE)} has ${wire} m of thin wire and winds all of it evenly on a tube ${num(D)} cm in diameter and ${L} cm long. Then ${amps(I)} ${I === 1 ? "is" : "are"} sent through. How strong is the field inside?`,
    right: { value: B, why: `One turn takes π × ${num(D / 100)} = ${num(once)} m of wire, so there are ${num(N)} turns, and n = ${num(N)} / ${num(L / 100)} = ${num(n)} on each meter. That gives ${num(B)} millitesla.` },
    wrong: [
      { value: K * N * I * 1e3, why: `${num(N)} is the number of all turns. The formula wants the turns on each meter, so divide by the ${num(L / 100)} m.`, mistake: "whole-winding", work: [`1.257 × ${num(N)} × ${I} = ${num(1.257 * N * I)} millionths of a tesla`] },
      { value: (K * wire * I * 1e3) / (L / 100), why: "You counted meters of wire as if each meter were one turn.", mistake: "whole-winding", work: [`${wire} / ${num(L / 100)} = ${num(wire / (L / 100))}`, `1.257 × ${num(wire / (L / 100))} × ${I} = ${num((1.257 * wire * I) / (L / 100))} millionths of a tesla`] },
      { value: B / 2, why: "You took the diameter for the radius, so each turn came out twice as long as it is.", mistake: "raw-number", work: [`2π × ${num(D / 100)} = ${num(2 * once)} m for each turn`, `${wire} / ${num(2 * once)} = ${num(N / 2)} turns`] },
    ],
    typed: { unit: "millitesla", hint: "How much wire does one turn take? From that find the number of turns, then the turns on each meter." },
    solution: [`Once around the tube is π times the diameter: 3.1416 × ${num(D / 100)} = ${num(once)} m.`, `So the wire is enough for ${wire} / ${num(once)} = ${num(N)} turns.`, `They are spread over ${num(L / 100)} m, which makes n = ${num(N)} / ${num(L / 100)} = ${num(n)} turns on each meter.`, `B = 1.257 × ${num(n)} × ${I} = ${num(1.257 * n * I)} millionths of a tesla, or ${num(B)} millitesla.`],
    sense: "A wider tube would use up the wire in fewer turns and give a weaker field. So here the width does matter, but only through the number of turns.",
    // Another way: walk along the wire and count how often you come around.
    proof: () => { let turns = 0; for (let left = wire; left > 0; left -= once / 10) turns += 0.1; return ringByRing(turns / (L / 100), I, D / 200) * 1e3; },
  });
}

/* ---------- 2. What A looks like ---------- */

const WAYS = [["north", "south"], ["south", "north"], ["east", "west"], ["west", "east"], ["straight up", "straight down"], ["straight down", "straight up"]] as const;
/** (−p y, q x), written the way a person would. */
const term = (n: number, letter: string) => (n === 0 ? "0" : `${n < 0 ? "−" : ""}${Math.abs(n) === 1 ? "" : num(Math.abs(n))}${letter}`);
/** The circulation around a small square, for each unit of its area, walked in 400 steps. */
function turningOf(A: (x: number, y: number) => readonly [number, number], x0 = 1.3, y0 = -0.7, side = 0.5): number {
  let sum = 0;
  const corners = [[x0, y0], [x0 + side, y0], [x0 + side, y0 + side], [x0, y0 + side], [x0, y0]] as const;
  for (let k = 0; k < 4; k++) for (let i = 0; i < 100; i++) {
    const [ax, ay] = corners[k], [bx, by] = corners[k + 1], t = (i + 0.5) / 100, [u, v] = A(ax + (bx - ax) * t, ay + (by - ay) * t);
    sum += (u * (bx - ax) + v * (by - ay)) / 100;
  }
  return sum / (side * side);
}

/** B from the formula of A: how fast A_y grows along x, minus how fast A_x grows along y. At level 3 each part also grows along its own direction, and that turns nothing. */
function turningNumber(r: Random, level: Level): Made | null {
  const hard = level === 3, p = r.pick([-6, -4, -3, -2, -1, 0, 0, 2, 3, 5]), q = r.pick([-5, -3, -2, 1, 2, 3, 4, 6]), extra = hard ? 0 : r.pick([0, 0, 3, 5]), own = hard ? r.pick([-4, -3, -2, 2, 4, 5]) : 0, B = q - p, who = r.pick(PEOPLE);
  if (B === 0 || (p === 0 && (hard || r.chance(0.5)))) return null;
  const brackets = (n: number) => (n < 0 ? `(${num(n)})` : num(n));
  const Ax = p === 0 ? "0" : hard ? `${term(own, "x")} ${p < 0 ? "−" : "+"} ${term(Math.abs(p), "y")}` : term(p, "y"), Ay = hard ? `${term(q, "x")} ${own < 0 ? "+" : "−"} ${term(Math.abs(own), "y")}` : `${term(q, "x")}${extra ? ` + ${extra}` : ""}`;
  return {
    question: `${who} writes down a vector potential in the plane of the floor: the part along x is ${Ax}, and the part along y is ${Ay}. Which magnetic field, straight up, belongs to it? Count in units that fit.`,
    right: { text: num(B), value: B, why: `Along x, A_y grows by ${num(q)} for each unit. Along y, A_x changes by ${num(p)}. The curl is ${num(q)} − ${brackets(p)} = ${num(B)}, the same everywhere.` },
    wrong: [
      { text: num(q + p), value: q + p, why: "You added the two rates. In the curl the second one is taken away, because the two sides push the little wheel opposite ways.", mistake: "lost-direction", work: [`${num(q)} ${p < 0 ? "−" : "+"} ${num(Math.abs(p))} = ${num(q + p)}`] },
      ...(hard ? [{ text: num(-2 * own), value: -2 * own, why: "You took how A_y grows along y, and how A_x grows along x. That is a part that grows along its own direction, and it turns no wheel. Cross over: A_y along x, and A_x along y.", mistake: "a-is-not-b", work: [`${num(-own)} − ${brackets(own)} = ${num(-2 * own)}`] }] : []),
      { text: num(-B), value: -B, why: "The order is turned around. It is first how A_y grows along x, and then minus how A_x grows along y.", mistake: "lost-direction", work: [`${num(p)} − ${brackets(q)} = ${num(-B)}`] },
      ...(extra ? [{ text: num(B + extra), value: B + extra, why: `The added ${extra} is the same everywhere. It pushes both sides of the little wheel alike, so it turns nothing.`, mistake: "a-is-not-b", work: [`${num(B)} + ${extra} = ${num(B + extra)}`] }] : []),
      { text: "It is different at every point", value: "varies", why: "A is different at every point. But the rate at which it changes is the same everywhere, and B is made of the rates.", mistake: "a-is-not-b" },
    ],
    solution: [
      "B straight up is (how fast A_y grows along x) − (how fast A_x grows along y).",
      `A_y = ${Ay} grows by ${num(q)} for each unit along x.${extra ? ` The ${extra} stays the same, so it does not count.` : ""}`,
      p === 0 ? "A_x is zero everywhere, so it does not change at all." : `A_x = ${Ax} changes by ${num(p)} for each unit along y.`,
      ...(hard ? ["The other two pieces grow along their own direction. They push a small wheel the same on both sides, so they turn nothing."] : []),
      `${num(q)} − ${brackets(p)} = ${num(B)}.`,
    ],
    sense: p === 0 ? "All these arrows point along the same line, and still there is a field. A does not have to go around in circles to circulate." : "Many pairs of numbers give the same field. That is the freedom in A.",
    proof: () => round(turningOf((x, y) => [p * y + own * x, q * x + extra - own * y]), 6),
  };
}

const whichA: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [way, back] = r.pick(WAYS), place = r.pick(["1 m to the side of it", "2 m to the side of it", "10 cm beside it", "a hand's breadth beside it"]), thing = r.pick(["A straight piece of cable", "A straight copper bar in a power station", "A straight stretch of a wire"]);
      return {
        question: `${thing} carries a current ${way}. It is a part of a larger circuit. ${capital(place.replace(/ it$/, " this piece"))} it adds a small arrow to A. Which way does that arrow point?`,
        right: [`${capital(way)}, like the current`, "Every bit of current adds to A an arrow in its own direction."],
        wrong: [["Around the piece, in a circle", "That is what B does. A copies the direction of the current itself.", "a-is-not-b"], ["Straight away from the piece", "The electric field of a charge would do that. What a current adds to A goes along with the current.", "a-is-not-b"], [`${capital(back)}, against the current`, "The sign is plus: the piece of A is j V/(4π ε₀ c² r), and it points the way j points.", "lost-direction"]],
        solution: ["Each small piece of current adds j V/(4π ε₀ c² r) to A.", "The only arrow in this is j. All the rest are numbers, and r tells how far away it is.", `So the added arrow points like the current: ${way}.`],
        sense: "Nothing had to be known about where exactly you stand, only how far away. That is why A is so easy to picture.",
        because: "Each of the three directions is a charge problem of its own. A current along one direction leaves the other two problems without any charge, so A has only this one part.",
      };
    },
    (r) => {
      const far = r.pick([2, 3, 4, 5]), way = r.pick(WAYS)[0];
      return {
        question: `A tiny piece of current flows ${way}. At 1 m from it, it adds a certain arrow to A. What does it add at ${far} m, in any direction from it?`,
        right: [`An arrow in the same direction, 1/${far} as long`, "It fades as one over the distance, like the potential of a charge, and the direction is always that of the current."],
        wrong: [[`An arrow in the same direction, 1/${far * far} as long`, "One over the square is right for B from a small piece, and for the field of a charge. A fades more slowly, like the potential.", "wrong-power", [`${far}² = ${far * far}`]], ["It depends on whether you stand beside it or in front of it", "For B it does. For A only the distance counts. There is no angle in the rule.", "a-is-not-b"], ["Nothing, because a field ends somewhere", "It gets weaker all the time, but it does not end.", "one-part-only"]],
        solution: ["The piece adds j V/(4π ε₀ c² r). Here r stands below the line, and not squared.", `${far} times as far makes it ${far} times as small.`, "No angle stands in the rule, so it is the same all around."],
        sense: "The potential of a small charge behaves in the same way, and the two equations are the same.",
        because: "B is the rate at which A changes, and the rate of 1/r goes as 1/r². So if A itself fell off with the square, B would fall off with the cube, and that is not what experiments with wires show.",
      };
    },
    (r) => {
      const arrow = r.pick(["north", "east", "up", "to the left"]);
      return {
        question: `In some region all arrows of A point ${arrow}, and all are equally long. What is the magnetic field there?`,
        right: ["Zero", "Nothing changes from place to place, so a small paddle wheel would be pushed the same on all sides and would not turn."],
        wrong: [[`It points ${arrow} too`, "B does not point along A. It tells how A turns, and here it turns nothing.", "a-is-not-b"], ["It goes around the arrows", "That needs an A that is weaker on one side than on the other. Here it is the same everywhere.", "a-is-not-b"]],
        solution: ["B is the curl of A: how strongly A circulates around a tiny loop, for each unit of area.", "On one side of the loop A pushes along with you, on the opposite side just as hard against you.", "The sum is zero for every loop. So B = 0."],
        sense: "That is why you may always add the same arrow everywhere to A. Nobody would notice.",
        because: "An even A is the slope of a landscape that is one large tilted plane, and a slope never has a curl.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), what = r.pick(["one landscape whose slope is B", "a single number at each point whose slope is B", "a potential like the voltage, whose slope is B everywhere"]);
      return {
        question: `${who} looks for ${what}, all around a wire with a current. Why can there be none?`,
        right: ["Once around the wire B adds up to something, but a slope always adds up to zero", "If you walk in a closed loop over a landscape, you are back at the same height."],
        wrong: [["Because B has no outflow", "That is true, and it is the reason why there is an A. But it does not forbid a landscape: an even field has no outflow and is a slope.", "a-is-not-b"], ["Because a magnetic field is too weak", "The size has nothing to do with it. It is about what the sum around a loop does.", "one-part-only"]],
        solution: ["Walk once around the wire, and add up B along your steps. Ampère's law says that you get I/(ε₀ c²), which is not zero.", "Walk once around in any landscape, and add up the slope along your steps. You are back at the same height, so you get zero.", "Both cannot be true of the same field. So B around a wire is not the slope of one landscape."],
        sense: "What does work is A, a field of arrows whose turning is B.",
        because: "Such a landscape would have to climb all the way around the wire and still end where it began, like a staircase in a drawing that cannot be built.",
      };
    },
  ],
  2: [
    (r) => {
      const [change, slope] = r.pick([["the same arrow at every point", true], ["the slope of a hilly landscape", true], ["the slope of the temperature in the room", true], ["the electric field of a few charges at rest", true], ["the flow of water that turns like a wheel", false], ["arrows that go around the origin and grow with the distance", false]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} has a correct A for a magnet. Now ${who} adds to it ${change}. What becomes of the magnetic field that belongs to it?`,
        right: slope ? ["It stays the same", "What was added circles nowhere. So it adds nothing to the curl."] : ["It changes", "What was added does circulate around loops. So it has a curl, and that is an extra magnetic field."],
        wrong: slope
          ? [["It changes, because A has changed", "A has changed, but B is only its turning. And what was added turns nothing.", "one-true-a"], ["It changes, but only where the added arrows are long", "Their length does not matter. Only their circulation around small loops does, and it is zero everywhere.", "a-is-not-b"]]
          : [["It stays the same, because A may be chosen freely", "Not quite freely. You may add only what circles nowhere, and this does circle.", "rule-from-elsewhere"], ["It stays the same, because A cannot be measured", "Its circulation around a loop can be, for it is the flux of B. And that has changed.", "a-is-not-b"]],
        solution: ["B is the curl of A, and the curl of a sum is the sum of the curls.", slope ? `So ask whether what was added circulates around any loop. It does not: ${change === "the same arrow at every point" ? "what helps you on one side of the loop hinders you on the other" : change.startsWith("the electric") ? "the field of charges at rest is the slope of a voltage" : "a slope adds up to zero around every closed path"}.` : `So ask whether what was added circulates around a loop. It does: ${change.startsWith("the flow") ? "a paddle wheel in this water would turn" : "a loop around the origin has these arrows with it all the way"}.`, slope ? "Its curl is zero, and B is what it was." : "Its curl is not zero, and it adds to B."],
        sense: "The freedom in A is large, but it is not without a rule: only slopes of landscapes may be added.",
        because: slope ? "The flux of B through any loop is the circulation of A around it, and that number has not changed for a single loop." : "The flux of B through a loop is the circulation of A around it, and for a loop around the middle that number is now a different one.",
      };
    },
    (r) => {
      const [way, back] = r.pick(WAYS), tube = r.pick(["In an old television tube a beam of electrons flies", "In a laboratory a beam of electrons flies through empty space", "In a cable the electrons drift"]);
      return {
        question: `${tube} ${way}. Which way do the arrows point that it adds to A?`,
        right: [capital(back), "Electrons are negative, so the current runs against their motion, and A copies the current."],
        wrong: [[capital(way), "That would be right for positive charges. For electrons the current points the other way.", "lost-direction"], ["Around the path, in circles", "That is B. A runs along the current, never around it.", "a-is-not-b"], ["Nowhere: moving electrons are not a current", "Charge that passes by is a current, with a wire or without.", "only-wires"]],
        solution: ["A copies the direction of the current density j = ρ v.", `The electrons fly ${way}, but their charge is negative, so ρ is below zero and j points ${back}.`, `So A points ${back}.`],
        sense: "Franklin chose the signs before anybody knew about electrons. Since then the current has pointed against them.",
        because: "Positive charge that goes the opposite way would carry just the same charge past you, and would make just the same A.",
      };
    },
    (r) => {
      const [shape, twin] = r.pick([["a long thick copper rod, with the current spread evenly over its cross-section", "a long thick rod, filled evenly with charge"], ["a long pipe, with the current flowing along its thin wall", "a long pipe with charge spread over its thin wall"], ["two long parallel wires with opposite currents", "two long parallel lines, one with positive charge and one with negative"], ["a flat wide sheet of metal, with the current flowing along it", "a flat wide sheet with an even charge"]] as const);
      return {
        question: `You look for A around ${shape}. Which problem about charges at rest has the same answer, up to a fixed factor?`,
        right: [`The voltage of ${twin}`, "The part of A along the current obeys the same equation as the voltage, with j in place of the charge. So put charge where the current flows."],
        wrong: [[`The electric field of ${twin}`, "A goes with the potential, not with the field. The field is one step farther, and so is B.", "a-is-not-b"], ["The voltage of one small charge in the middle of it", "Every piece of the current adds to A, near or far. So the twin needs charge everywhere where current flows.", "one-part-only"]],
        solution: ["The current runs along one direction only, so A has only the part along it.", "This part obeys ∇²A = −j/(ε₀ c²). The voltage obeys ∇²φ = −ρ/ε₀.", `So read j as charge: ${twin}. If you know the voltage there, you know A.`],
        sense: "Every charge problem that anybody has ever solved is now a magnet problem solved as well.",
        because: "Both are sums of the same kind: every small piece adds its amount divided by its distance, and the pieces lie in the same places.",
      };
    },
    (r) => {
      const [task, tool, why, no, other, otherWhy] = r.pick([
        ["the field inside a very long, even coil", "Ampère's law with a rectangular path", "The shape is so even that B is the same all along one side of the path. One line gives the result.", "Adding up every step of every turn", "The rule for a small loop far away", "You are inside this coil, and it is long. That rule holds many widths away from a small one."],
        ["the field at one point above the middle of a single round loop", "Adding up the steps of the wire with Biot and Savart", "It is one point near a wire of simple shape. All steps are equally far away, and that makes the sum short.", "Ampère's law with a circle around the point", "The rule for a long coil, n I/(ε₀ c²)", "That one needs turns that go on far to both sides. Here is only one."],
        ["the whole field of an oddly bent coil, with a computer", "Finding A first, and then its curl", "A is a sum over distance only, one for each direction. That is quick to add up at many points.", "Ampère's law with a path through the coil", "The rule for a long straight wire, at every point", "It holds only for a wire that runs straight on. This one has bends everywhere."],
        ["the field 3 cm from a long straight cable", "Ampère's law with a circle around the cable", "B is the same all around the circle, so it is only a division.", "The rule for a small loop far away", "The rule for the middle of a ring", "In a ring all the wire is equally near to you. A straight cable runs off to both sides."],
      ] as const);
      return {
        question: `You want ${task}. Which is the shortest way that works?`,
        right: [tool, why],
        wrong: [[no, no.startsWith("Adding") ? "That would work, but the evenness of the coil saves you all of it." : no.startsWith("The rule") ? "A long straight cable is not a small loop, and you are close to it." : "Ampère's law is true here as well. But it gives only the sum along the path, and here B is not the same all along it.", "rule-from-elsewhere"], [other, otherWhy, "rule-from-elsewhere"]],
        solution: ["Ask how even the shape is.", "If B must be the same all along a path, Ampère's law gives it in one line.", `If not, add up: B itself for one point near a simple wire, A for a whole region or an awkward shape.`, `Here the short way is this: ${tool.startsWith("Amp") ? tool : tool.charAt(0).toLowerCase() + tool.slice(1)}.`],
        sense: "Every way that holds here leads to the same field. Only the work differs.",
        because: "Try the others in your mind. Each of them is made for another shape or place, or leaves you with a sum that you cannot take apart, or makes you add up what evenness gives for nothing.",
      };
    },
  ],
  3: [
    (r) => {
      const I = r.pick([2, 5, 10, 20]), d = r.pick([4, 6, 10]), who = r.pick(PEOPLE);
      return {
        question: `Two long parallel wires, ${d} cm apart, carry ${I} amperes each, in opposite directions. ${who} adds up A from both wires, and finds that it cancels at the point halfway between them. What is B there?`,
        right: ["Twice as strong as from one wire", "A is zero there, but it changes quickly as you step across. Between opposite currents the two fields point the same way."],
        wrong: [["Zero, because A is zero there", "B is not the size of A. It is the rate at which A changes, and at this point it goes straight through zero from plus to minus.", "a-is-not-b"], ["Zero, because the currents are opposite", "Curl your right hand around each wire. Between them both hands point the same way.", "lost-direction"]],
        solution: ["Near the one wire A points one way, near the other the opposite way. Halfway they cancel.", "But B is the slope of A across the gap. A goes from one sign to the other, so its slope there is large.", "By the right hand the two fields point the same way there. The distances are equal, so together they give twice what one wire gives."],
        sense: "A hill road can be at height zero, at the sea, and still be steep.",
        because: `Take the right hand: thumb along each current, ${d / 2} cm to the side of it. Both sets of fingers go through the gap in the same direction.`,
      };
    },
    (r) => {
      const thing = r.pick(["a small round loop", "a small square coil", "a tiny ring magnet"]);
      return {
        question: `Far above ${thing}, exactly on its axis, A is zero. What about B at that point?`,
        right: ["It is stronger than at the same distance to the side", "Around the axis A goes in circles, and its arrows grow longer with the distance from the axis. That is what a strong turning looks like."],
        wrong: [["It is zero there, just like A", "Zero at one point says nothing. Look at the arrows around that point: they circle.", "a-is-not-b"], ["It is weaker than at the same distance to the side", "It is the other way around: on the axis B is twice as strong as at the same distance beside the loop.", "which-place"]],
        solution: ["On the axis the opposite sides of the loop cancel in A, so A = 0 there.", "A step to the side, A is no longer zero. It goes around the axis, and it grows with the distance from it.", "That is the same picture as A = B r/2 inside a coil. It has a curl, and so B is not zero.", "The rule for the axis says 2 μ/(4π ε₀ c² r³), the most there is at this distance."],
        sense: "The eye of a whirl is still, but nowhere does the water turn more.",
        because: "The circulation of A around a tiny circle about the axis is not zero, and it is the flux of B through that circle.",
      };
    },
    (r) => {
      const s = r.pick([1, 2, 3]), names = r.some(PEOPLE, 2);
      return {
        question: `For an even field that points up, ${names[0]} uses arrows that go around a point in the garden, and ${names[1]} uses arrows that go around a point ${s} km away. Who has the right A?`,
        right: ["Both, for the two differ by the same arrow everywhere", "Moving the middle of the circles adds a constant arrow to A, and that has no curl."],
        wrong: [["Neither: an even field has no middle, so A must not have one", "The field has no middle, that is true. But A is only a helper, and you may put its middle where you like.", "one-true-a"], ["The one whose middle is where the magnet is", "Any middle will do. The curl of these arrows is the same at every point.", "one-true-a"]],
        solution: ["Arrows that go around the origin are (−B y/2, B x/2). Around another middle, x and y are counted from there.", "The difference between the two is the same arrow at every point, because only constant numbers are taken from x and y.", "A constant arrow has no curl. So both give the same B everywhere."],
        sense: "In the same way two maps may count height from different seas and still show the same slopes.",
        because: "Walk around any flower bed with either A. The sum along the path is the area of the bed times B, for both of them.",
      };
    },
    (r) => {
      const room = r.pick(["a room", "a box", "a hall"]), who = r.pick(PEOPLE);
      return {
        question: `${who} finds that there is no magnetic field anywhere in ${room}. Does it follow that A is zero there?`,
        right: ["No, only that A has no curl there", "B is the turning of A. Where nothing turns, A may still be long, as it is outside a long coil."],
        wrong: [["Yes, for A comes from B", "It is the other way around: B is found from A. And many different A have no turning at all, not only A = 0.", "a-is-not-b"], ["Yes, or else someone could measure it", "What can be measured is the sum of A around a closed loop. That does not fix the arrows.", "one-true-a"]],
        solution: ["B = 0 means that the curl of A is zero at every point.", "An even A has no curl. The A outside a long coil goes around, and has none either. So there are many choices.", "Each of them could be the A in there. What was measured does not tell which one."],
        sense: "The next lesson shows that electrons can notice such an A, by going around a coil that they never touch.",
        because: "Put a long coil in the middle of a doughnut-shaped room. No field gets into the room, and yet the sum of A once around it is the flux in the coil, so A cannot be zero.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [thing, sort] = r.pick([["a square loop", "spread out from one corner"], ["a bent wire", "spread out from the bend"], ["a horseshoe magnet", "spread out from the middle"]] as const);
      return {
        question: `${who} has found an A for ${thing}, and it gives the right B everywhere. But its arrows ${sort}, so ∇·A is not zero there. Must ${who} begin again?`,
        right: ["No, for its curl is right and nothing else counts", "Only for the short rule with one over the distance must ∇·A be zero. The outflow of A has no say in B. You may take it away by adding the slope of a landscape, if you want."],
        wrong: [["Yes, for ∇·B is zero, so ∇·A must be zero too", "These are two different fields. That B has no outflow holds for every A, because a curl never has one.", "a-is-not-b"], ["Yes, for there is only one A without mistakes", "There are endlessly many, and all have the same curl. No outflow is a choice that makes the work easy.", "one-true-a"]],
        solution: ["What an A has to do is one thing: its curl must be B. This one does it.", "Its outflow is free. We choose ∇·A = 0 because then the law for currents turns into ∇²A = −j/(ε₀ c²), three charge problems.", `So ${who} is done. To use the short rule later, ${who} can add a slope that flows in just as much as A flows out.`],
        sense: "It is like choosing where to put the zero of a height. One choice is handy, none is wrong.",
        because: "Work out the flux of B through any loop with this A, by adding it up around the rim. It comes out right for every loop, and that is all that anybody can test.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), a = r.pick([3, 5, 8, 12]);
      return {
        question: `${who} tells you: “At this point A is ${a} units long and points east.” What can you say about B at this point?`,
        right: ["Nothing, for B depends on how A changes", "B is the turning of A, and one single arrow does not show whether its neighbors differ."],
        wrong: [[`B is ${a} units too, at a right angle to it`, "The size of A says nothing about its rate of change.", "a-is-not-b"], ["B points east", "Beside a wire A runs along it and B goes around it. The two have different directions.", "a-is-not-b"], ["B is not zero, because A is not", "Outside a long coil A is not zero, and B is.", "a-is-not-b"]],
        solution: ["B_z = (how fast A_y grows along x) − (how fast A_x grows along y).", "Both are rates. For a rate you need A at two places at least.", `The same ${a} units can belong to B = 0, if all neighbors are alike, or to a very strong field.`],
        sense: "Knowing that you stand 300 m above the sea does not tell you how steep the hill is.",
        because: "Add a constant arrow everywhere, and A at this point becomes anything you like, while B stays the same. So this one arrow cannot fix B.",
      };
    },
  ],
};

/* ---------- 3. Once around A is the flux of B ---------- */

const MTM = "thousandths of T·m";
function loopOnce(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const a = r.pick([5, 6, 8, 10, 12, 15, 20, 30]), x = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12]), B = r.pick([0.02, 0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.8]), m = x / 100, A = (B * m) / 2;
    if (x > 0.8 * a) return null;
    return either(r, {
      question: `Inside a long coil with a radius of ${a} cm there is an even field of ${B} T. How large is A at a distance of ${x} cm from the axis?`,
      right: { value: A * 1e3, why: `A circle of ${x} cm lies inside the coil. Its flux is π r² B and its length 2π r, so A = B r/2 = ${B} × ${m} / 2 = ${num(A)}.` },
      wrong: [
        { value: ((B * a * a) / 1e4 / (2 * m)) * 1e3, why: `You counted the flux of the whole coil. But the circle through your point has a radius of only ${x} cm, and only the flux inside it counts.`, mistake: "rule-from-elsewhere", work: [`${B} × ${a / 100}² / (2 × ${m}) = ${num((B * a * a) / 1e4 / (2 * m))}`] },
        { value: PI * m * m * B * 1e3, why: "That is the flux through the circle, B times its area. Spread it over the length of the path to get A.", mistake: "stopped-early", work: [`π × ${m}² × ${B} = ${num(PI * m * m * B)}`] },
        { value: A * 1e5, why: `The ${x} went in as centimeters. In meters it is ${m}.`, mistake: "raw-number", work: [`${B} × ${x} / 2 = ${num((B * x) / 2)}`] },
        { value: 2 * A * 1e3, why: "A factor of 2 got lost. The area is π r² and the length 2π r, so half of r is left and not r.", mistake: "upside-down", work: [`${B} × ${m} = ${num(B * m)}`] },
      ],
      typed: { unit: MTM, hint: "Draw a circle through your point. What is the flux inside it, and how long is it?" },
      solution: [`Draw a circle of radius ${m} m around the axis. The flux through it is its area times B: π × ${m}² × ${B} = ${num(PI * m * m * B)}.`, `A runs along this circle all the way, so A × 2π × ${m} must be the same number.`, `A = ${num(PI * m * m * B)} / ${num(2 * PI * m)} = ${num(A)}, or ${num(A * 1e3)} thousandths of T·m.`],
      sense: `On the axis A is zero, and it grows evenly to the wire. There, at ${a} cm, A reaches ${num((B * a) / 200 * 1e3)} × 10⁻³ T·m.`,
      proof: () => fromStrips(B, a / 100, m) * 1e3,
    });
  }
  if (kind === 1) {
    const w = r.pick([4, 5, 10, 20, 25, 30, 40]), h = r.pick([3, 5, 6, 10, 15, 20, 50]), B = r.pick([0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 1.5]), S = (w * h) / 1e4, F = B * S, share = r.pick([0, 0.3, 0.5, 0.8]);
    return either(r, {
      question: `An even field of ${B} T stands straight up from a table. You walk once around a rectangle of ${w} cm by ${h} cm drawn on the table, and add up A along your steps. What do you get?`,
      right: { value: F * 1e3, why: `The sum of A around a loop is the flux of B through it: ${B} × ${w / 100} × ${h / 100} = ${num(F)}. It is the same for every A that belongs to this field.` },
      wrong: [
        { value: (B * 2 * (w + h)) / 100 * 1e3, why: `You multiplied B by the length of the path. But B stands across the path, and it is A that is added up along it.`, mistake: "a-is-not-b", work: [`2 × (${w / 100} + ${h / 100}) = ${num((2 * (w + h)) / 100)} m`, `${B} × ${num((2 * (w + h)) / 100)} = ${num((B * 2 * (w + h)) / 100)}`] },
        { value: F * 1e5, why: "You divided the square centimeters by 100 only. A square meter has 10,000 of them.", mistake: "raw-number", work: [`${w} × ${h} / 100 = ${num((w * h) / 100)}`, `${B} × ${num((w * h) / 100)} = ${num((B * w * h) / 100)}`] },
        { value: F * 5e2, why: "The half belongs to A at a point in a round loop, A = B r/2. The sum all around has no half in it.", mistake: "rule-from-elsewhere", work: [`${B} × ${num(S)} / 2 = ${num(F / 2)}`] },
      ],
      typed: { unit: "thousandths of T·m²", hint: "You do not need to know A at all. What goes through the rectangle?" },
      solution: ["The circulation of A around a loop is the flux of B through it. That holds for a loop of any shape.", `The area is ${w / 100} × ${h / 100} = ${num(S)} m².`, `B goes straight through, so the flux is ${B} × ${num(S)} = ${num(F)}, or ${num(F * 1e3)} thousandths of T·m².`],
      sense: "Another person may use a different A, with other arrows on each side of the rectangle. The four sides together give the same number.",
      // Another way: take a real A for this field and walk along the four sides.
      proof: () => { const sides = turningOf((x, y) => [-share * B * y, (1 - share) * B * x], 0.4, 0.2, 1); return sides * S * 1e3; },
    });
  }
  const rad = r.pick([2, 3, 4, 5, 8, 10]), A = r.pick([2, 3, 4, 5, 6, 8]), m = rad / 100, B = (2 * A) / 1e3 / m, sum = 2 * PI * m * A;
  return either(r, {
    question: `Around a circle of ${rad} cm radius A runs along the path everywhere, and its size is ${A} thousandths of T·m. How strong is the magnetic field through the circle, on average?`,
    right: { value: B * 1e3, why: `Once around, A adds up to 2π × ${m} × ${A} = ${num(sum)} thousandths. That is the flux, and divided by the area ${num(PI * m * m)} m² it gives ${num(B)} T.` },
    wrong: [
      { value: B * 500, why: "A factor of 2 got lost. The length has 2π r in it and the area π r², so 2/r is left.", mistake: "upside-down", work: [`${A} / ${m} = ${num(A / m)}`] },
      { value: sum, why: "That is the flux through the circle. B is the flux for each square meter, so divide by the area.", mistake: "stopped-early", work: [`2π × ${m} × ${A} = ${num(sum)}`] },
      { value: B * 10, why: `The radius went in as ${rad}. In meters it is ${m}.`, mistake: "raw-number", work: [`2 × ${A} / ${rad} = ${num((2 * A) / rad)}`] },
    ],
    typed: { unit: "millitesla", hint: "Add up A around the circle first. That is the flux. Then divide by the area." },
    solution: [`The path is 2π × ${m} = ${num(2 * PI * m)} m long, and A helps all the way: ${num(2 * PI * m)} × ${A} = ${num(sum)} thousandths of T·m².`, `This is the flux of B through the circle. Its area is π × ${m}² = ${num(PI * m * m)} m².`, `B = ${num(sum)} / ${num(PI * m * m)} = ${num(B * 1e3)} millitesla.`],
    sense: "The field may be uneven inside the circle. The sum around the rim knows only the total.",
    proof: () => { const small = turningOf((x, y) => [(-A * y) / m, (A * x) / m], 0, 0, m / 10); return small; },
  });
}

function loopOutside(r: Random): Made | null {
  const a = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), x = r.pick([3, 4, 5, 6, 8, 10, 12, 15, 20]), B = r.pick([0.02, 0.05, 0.1, 0.15, 0.2, 0.4, 0.5]), ma = a / 100, m = x / 100, flux = PI * ma * ma * B, A = (B * ma * ma) / (2 * m);
  if (x < 1.4 * a) return null;
  const kind = r.int(0, 3), start = `A long coil has a radius of ${num(a)} cm and an even field of ${B} T inside.`;
  if (kind < 2) return either(r, {
    question: `${start} What is A at ${x} cm from its axis?`,
    right: { value: A * 1e3, why: `The circle of ${x} cm catches the whole flux of the coil, π a² B. Divided by 2π r that is ${B} × ${num(ma)}² / (2 × ${m}) = ${num(A)}.` },
    wrong: [
      { value: ((B * m) / 2) * 1e3, why: "That rule holds inside the coil, where the field fills the whole circle. Here a large part of the circle has no field in it.", mistake: "rule-from-elsewhere", work: [`${B} × ${m} / 2 = ${num((B * m) / 2)}`] },
      { value: 0, why: "B is zero out there, but A is not. It has to add up to the flux in the coil, once around.", mistake: "a-is-not-b", work: ["No field outside, so no A outside"] },
      { value: flux * 1e3, why: "That is the flux of the coil. Spread it over the length of the circle to get A.", mistake: "stopped-early", work: [`π × ${num(ma)}² × ${B} = ${num(flux)}`] },
      { value: A * 1e5, why: "The lengths went in as centimeters. One of them is left over on top, so the result is 100 times too large.", mistake: "raw-number", work: [`${B} × ${num(a)}² / (2 × ${x}) = ${num((B * a * a) / (2 * x))}`] },
    ],
    typed: { unit: MTM, hint: "Draw a circle through your point. How much of it is filled with field?" },
    solution: [`Draw a circle of ${m} m around the axis. The field fills only the middle of it, up to ${num(ma)} m.`, `Flux through the circle: π × ${num(ma)}² × ${B} = ${num(flux)} T·m².`, `This is A times the length of the circle, 2π × ${m} = ${num(2 * PI * m)} m.`, `A = ${num(flux)} / ${num(2 * PI * m)} = ${num(A)}, or ${num(A * 1e3)} thousandths of T·m.`],
    sense: `At the wire, ${num(a)} cm out, A is ${num((B * ma) / 2 * 1e3)} × 10⁻³ T·m, its largest value. Here it is less, as it should be.`,
    proof: () => fromStrips(B, ma, m) * 1e3,
  }, 0.35);
  if (kind === 2) return either(r, {
    question: `${start} You walk once around it on a circle of ${x} cm radius, where there is no field, and add up A along the way. What do you get?`,
    right: { value: flux * 1e3, why: `The sum around the loop is the flux through it, and all the flux is in the coil: π × ${num(ma)}² × ${B} = ${num(flux)}.` },
    wrong: [
      { value: PI * m * m * B * 1e3, why: `You filled the whole circle with field. It is there only out to ${num(a)} cm.`, mistake: "rule-from-elsewhere", work: [`π × ${m}² × ${B} = ${num(PI * m * m * B)}`] },
      { value: 0, why: "There is no B along your path, but there is one inside your loop. A knows about it.", mistake: "a-is-not-b", work: ["No field on the way, so nothing adds up"] },
      { value: A * 1e3, why: "That is A at each point of the path. You have to add it up over the whole length.", mistake: "stopped-early", work: [`${B} × ${num(ma)}² / (2 × ${m}) = ${num(A)}`] },
    ],
    typed: { unit: "thousandths of T·m²", hint: "The circulation of A is the flux of B through the loop. Where is the flux?" },
    solution: ["The circulation of A around a loop is the flux of B through it.", `The field is only inside the coil, on an area of π × ${num(ma)}² = ${num(PI * ma * ma)} m².`, `So the flux is ${num(PI * ma * ma)} × ${B} = ${num(flux)}, or ${num(flux * 1e3)} thousandths of T·m². The ${x} cm do not matter.`],
    sense: "On a wider circle A is weaker, but the way is longer. The two make up for each other.",
    proof: () => fromStrips(B, ma, m) * 2 * PI * m * 1e3,
  }, 0.4);
  const far = r.pick([2, 3, 4, 5, 10]), inside = r.chance(0.35), v = inside ? 1 / far : far;
  return either(r, {
    question: inside ? `${start} A is largest right at the wire. How far from the axis, still inside, is it 1/${far} of that?` : `${start} A is largest right at the wire. How far from the axis, outside, has it fallen to 1/${far} of that?`,
    right: { value: a * v, why: inside ? `Inside, A grows in step with the distance. So 1/${far} of the value is found at 1/${far} of the radius: ${num(a)} / ${far} = ${num(a * v)} cm.` : `Outside, A fades as one over the distance. So ${far} times the radius leaves 1/${far}: ${num(a)} × ${far} = ${num(a * v)} cm.` },
    wrong: [
      { value: inside ? a * far : a / far, why: inside ? "That is outside the coil. The same value is found there too, but the question asks for the place inside." : "That is inside the coil. The same value is found there too, but the question asks for the place outside.", mistake: "rule-from-elsewhere", work: [inside ? `${num(a)} × ${far} = ${num(a * far)} cm` : `${num(a)} / ${far} = ${num(a / far)} cm`] },
      { value: inside ? a / Math.sqrt(far) : a * Math.sqrt(far), why: inside ? "You let A grow with the square of the distance. The flux does, but the path grows too, so one power is left." : "You let A fade with the square of the distance. It goes with one over the distance itself.", mistake: "wrong-power", work: [inside ? `${num(a)} / √${far} = ${num(a / Math.sqrt(far))} cm` : `${num(a)} × √${far} = ${num(a * Math.sqrt(far))} cm`] },
      { value: inside ? a * (1 - 1 / far) : a * (far + 1), why: inside ? "You went inward from the wire by that share. Count from the axis, where A is zero." : "You counted the distance from the wire. The rule counts it from the axis.", mistake: "one-part-only", work: [inside ? `${num(a)} − ${num(a / far)} = ${num(a * (1 - 1 / far))} cm` : `${num(a)} + ${far} × ${num(a)} = ${num(a * (far + 1))} cm`] },
    ],
    typed: { unit: "cm", hint: inside ? "Inside, A = B r/2. How does it go with r?" : "Outside, A = B a²/(2 r). How does it go with r?" },
    solution: inside ? ["Inside the coil A = B r/2, so it goes in step with the distance from the axis.", `At the wire, r is ${num(a)} cm. For 1/${far} of the value you need 1/${far} of the distance.`, `${num(a)} / ${far} = ${num(a * v)} cm.`] : ["Outside the coil A = B a²/(2 r): the flux stays the same, and the circle gets longer.", `At the wire, r is ${num(a)} cm. For 1/${far} of the value you need ${far} times the distance.`, `${num(a)} × ${far} = ${num(a * v)} cm.`],
    sense: inside ? `The same value turns up once more outside, at ${num(a * far)} cm. There A is on its way down again.` : "Out there A fades slowly, and it never quite ends. B on the other hand stops right at the winding.",
    proof: () => { const top = (B * ma) / 2, f = (q: number) => fromStrips(B, ma, q) - top / far; return 100 * (inside ? solve(f, ma * 0.01, ma * 0.9) : solve(f, ma * 1.2, ma * 30)); },
  }, 0.3);
}

function loopStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const a1 = r.pick([1, 1.5, 2, 3]), a2 = r.pick([4, 5, 6, 8]), x = r.pick([10, 12, 15, 20, 25]), B1 = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), B2 = r.pick([0.01, 0.02, 0.04, 0.05, 0.08]), same = r.chance(0.35), s = same ? 1 : -1, p1 = (a1 * a1 * B1) / 1e4, p2 = (a2 * a2 * B2) / 1e4, all = p2 + s * p1, A = Math.abs(all) / (2 * x / 100);
    if (Math.abs(all) < 0.2 * Math.max(p1, p2)) return null;
    return either(r, {
      question: `Two long coils share one axis. The wide one has a radius of ${a2} cm and alone gives ${B2} T inside. The thin one has a radius of ${num(a1)} cm and alone gives ${B1} T inside. The two currents go around ${same ? "the same way" : "opposite ways"}. How large is A at ${x} cm from the axis, outside both?`,
      right: { value: A * 1e3, why: `The circle catches both fluxes, π × ${num(p2)} and π × ${num(p1)}. ${same ? "They add up" : "They work against each other"}, and divided by 2π × ${x / 100} that leaves ${num(A)}.` },
      wrong: [
        { value: (Math.abs(p2 - s * p1) / (2 * x / 100)) * 1e3, why: same ? "You took one flux from the other. The currents go around the same way, so both fluxes count alike." : "You added the two fluxes. The currents go opposite ways, so one flux goes up and the other down.", mistake: "lost-direction", work: [`${num(p2)} ${same ? "−" : "+"} ${num(p1)} = ${num(p2 - s * p1)}`, `${num(Math.abs(p2 - s * p1))} / (2 × ${x / 100}) = ${num(Math.abs(p2 - s * p1) / (2 * x / 100))}`] },
        { value: (Math.abs(B2 + s * B1) * a2 * a2) / 1e4 / (2 * x / 100) * 1e3, why: `You let the field of the thin coil fill the wide one. It is there only out to ${num(a1)} cm.`, mistake: "rule-from-elsewhere", work: [`${B2} ${same ? "+" : "−"} ${B1} = ${num(B2 + s * B1)} T`, `${num(Math.abs(B2 + s * B1))} × ${a2 / 100}² / (2 × ${x / 100}) = ${num((Math.abs(B2 + s * B1) * a2 * a2) / 1e4 / (2 * x / 100))}`] },
        { value: (p2 / (2 * x / 100)) * 1e3, why: "The thin coil is missing. It is small, but its strong field makes a flux that counts.", mistake: "one-part-only", work: [`${num(p2)} / (2 × ${x / 100}) = ${num(p2 / (2 * x / 100))}`] },
      ],
      typed: { unit: MTM, hint: "Find the flux of each coil by itself, with its own radius. Then join them with the right sign." },
      solution: [`Flux of the wide coil: π × ${a2 / 100}² × ${B2} = π × ${num(p2)}.`, `Flux of the thin coil: π × ${num(a1 / 100)}² × ${B1} = π × ${num(p1)}. It goes ${same ? "the same way" : "the other way"}.`, `Together π × (${num(p2)} ${same ? "+" : "−"} ${num(p1)}) = ${all < 0 ? `−π × ${num(-all)}, and the size of that is what we need` : `π × ${num(all)}`}.`, `Once around at ${x / 100} m, A × 2π × ${x / 100} must be this flux. So A = ${num(Math.abs(all))} / (2 × ${x / 100}) = ${num(A)}, or ${num(A * 1e3)} thousandths of T·m.`],
      sense: same ? "The strong field of the thin coil covers little area, so its flux can still be the smaller one." : "Choose the two currents well, and even A would vanish out here. The fluxes would have to be equal and opposite.",
      proof: () => Math.abs(fromStrips(B2, a2 / 100, x / 100) + s * fromStrips(B1, a1 / 100, x / 100)) * 1e3,
    });
  }
  if (kind === 1) {
    const n = r.pick([1000, 2000, 2500, 4000, 5000]), I = r.pick([1, 2, 3, 4, 5]), a = r.pick([1, 2, 2.5, 3, 4]), out = r.chance(0.6), x = out ? r.pick([5, 6, 8, 10, 12]) : r.pick([0.5, 1, 1.5, 2, 3]), B = K * n * I, m = x / 100, ma = a / 100, A = out ? (B * ma * ma) / (2 * m) : (B * m) / 2;
    if (out ? x < 1.4 * a : x > 0.8 * a) return null;
    const other = out ? (B * m) / 2 : (B * ma * ma) / (2 * m);
    return either(r, {
      question: `A long coil with a radius of ${num(a)} cm has ${num(n)} turns on each meter and carries ${amps(I)}. How large is A at ${num(x)} cm from its axis?`,
      right: { value: A * 1e6, why: `Inside, B is ${num(B * 1e3)} millitesla. The point is ${out ? "outside, so the circle catches the whole flux of the coil" : "inside, so only the flux within its circle counts"}, and A = ${num(A)}.` },
      wrong: [
        { value: other * 1e6, why: out ? "That is the rule for a point inside, where the field fills the circle. Your point is outside." : "That is the rule for a point outside. Your circle is smaller than the coil, so it catches only a part of the flux.", mistake: "rule-from-elsewhere", work: [out ? `${num(B)} × ${m} / 2 = ${num(other)}` : `${num(B)} × ${num(ma)}² / (2 × ${m}) = ${num(other)}`] },
        { value: B * 1e6, why: "That is B inside the coil, in millionths of a tesla. A is still to come.", mistake: "stopped-early", work: [`1.257 × ${num(n)} × ${I} = ${num(1.257 * n * I)}`] },
        { value: A * 1e8, why: "The lengths went in as centimeters. In meters the result is 100 times smaller.", mistake: "raw-number", work: [`${out ? `${num(B)} × ${num(a)}² / (2 × ${num(x)})` : `${num(B)} × ${num(x)} / 2`} = ${num(A * 100)}`] },
      ],
      typed: { unit: "millionths of T·m", hint: "Two steps. First B inside, from the turns and the current. Then the circle through your point: how much flux is in it?" },
      solution: [`Inside the coil B = 1.257 × ${num(n)} × ${I} = ${num(1.257 * n * I)} millionths of a tesla, which is ${num(B)} T.`, out ? `The circle of ${num(x)} cm goes around the whole coil. Its flux is π × ${num(ma)}² × ${num(B)}.` : `The circle of ${num(x)} cm lies inside the coil. Its flux is π × ${num(m)}² × ${num(B)}.`, `Divide by its length, 2π × ${num(m)}. The π drops out: A = ${out ? `${num(B)} × ${num(ma)}² / (2 × ${num(m)})` : `${num(B)} × ${num(m)} / 2`} = ${num(A)}.`, `That is ${num(A * 1e6)} millionths of T·m.`],
      sense: `The largest A is at the wire: ${num((B * ma) / 2 * 1e6)} millionths. This is less, as it must be on either side of the winding.`,
      proof: () => fromStrips(ringByRing(n, I, ma), ma, m) * 1e6,
    });
  }
  const I = r.pick([2, 5, 10, 20, 50, 100]), r1 = r.pick([1, 2, 4, 5, 10]), k = r.pick([2, 3, 4, 5, 6]), r2 = r1 * k, L = r.pick([10, 20, 25, 30, 50]), F = 2e-7 * I * Math.log(k) * (L / 100), near = (2e-7 * I) / (r1 / 100), width = (r2 - r1) / 100;
  return either(r, {
    question: `A long straight cable carries ${I} amperes. A rectangular frame lies beside it, in one plane with it. Its long sides, ${L} cm each, run parallel to the cable, one at ${r1} cm and one at ${r2} cm from it. Find the flux of B through the frame from A.`,
    right: { value: F * 1e6, why: `Only the two long sides count, for A runs along the cable. A falls by 0.2 millionths × ${I} × ln ${k} between them, and times ${num(L / 100)} m that is ${num(F * 1e6)} millionths.` },
    wrong: [
      { value: near * width * (L / 100) * 1e6, why: "You took the field at the near side for the whole frame. Farther out it is weaker.", mistake: "one-part-only", work: [`0.2 × ${I} / ${r1 / 100} = ${num(near * 1e6)} millionths of a tesla`, `${num(near * 1e6)} × ${num(width)} × ${num(L / 100)} = ${num(near * width * (L / 100) * 1e6)}`] },
      { value: 2e-7 * I * Math.log(k) * 1e6, why: `That is how much A falls from one side to the other. The sides are ${num(L / 100)} m long, so multiply by that.`, mistake: "stopped-early", work: [`0.2 × ${I} × ${num(Math.log(k), 5)} = ${num(0.2 * I * Math.log(k))}`] },
      { value: 2e-7 * I * Math.log10(k) * (L / 100) * 1e6, why: "That is the logarithm to the base 10, the key “log”. Here it is the natural one, “ln”.", mistake: "upside-down", work: [`log ${k} = ${num(Math.log10(k), 5)}`, `0.2 × ${I} × ${num(Math.log10(k), 5)} × ${num(L / 100)} = ${num(0.2 * I * Math.log10(k) * (L / 100))}`] },
      { value: 2e-7 * I * k * (L / 100) * 1e6, why: `You used the ratio ${k} itself. A goes with the logarithm of the distance, so take ln ${k}.`, mistake: "wrong-power", work: [`0.2 × ${I} × ${k} × ${num(L / 100)} = ${num(0.2 * I * k * (L / 100))}`] },
    ],
    typed: { unit: "millionths of T·m²", hint: "The flux is the circulation of A around the frame, and A = −(I/(2π ε₀ c²)) ln r. The number I/(2π ε₀ c²) is 0.2 millionths for each ampere." },
    solution: ["The flux of B through the frame is the circulation of A around it. A runs parallel to the cable, so the two short sides give nothing.", `A = −(I/(2π ε₀ c²)) ln r. Between ${r1} cm and ${r2} cm it falls by 0.2 millionths × ${I} × (ln ${r2} − ln ${r1}).`, `ln ${r2} − ln ${r1} = ln ${k} = ${num(Math.log(k), 5)}. So it falls by ${num(0.2 * I * Math.log(k))} millionths of T·m.`, `You go along one long side with A and back along the other against it: ${num(0.2 * I * Math.log(k))} × ${num(L / 100)} = ${num(F * 1e6)} millionths of T·m².`],
    sense: `If the field were everywhere as strong as at the near side, it would be ${num(near * width * (L / 100) * 1e6)}. The true number must be smaller.`,
    // Another way: cut the frame into thin strips and add up B times area.
    proof: () => area((x) => ((K * I) / (2 * PI * x)) * (L / 100), r1 / 100, r2 / 100) * 1e6,
  });
}

/* ---------- 4. Whatever carries charge past you ---------- */

const RINGS = ["A plastic ring", "A rubber tire", "A glass ring", "A ring of hard rubber", "A paper hoop"] as const;
function spinCurrent(r: Random): Made | null {
  const q = r.pick([2, 5, 8, 10, 20, 25, 40, 50]), f = r.pick([5, 10, 15, 20, 30, 40, 50, 100]), rad = r.pick([5, 10, 20]);
  return either(r, {
    question: `${r.pick(RINGS)} with a radius of ${rad} cm carries ${q} billionths of a coulomb, spread evenly along it. It spins ${f} times each second. How large is the current that goes around?`,
    right: { value: q * f, why: `Look at one spot. In a second the whole charge comes past it ${f} times: ${f} × ${q} = ${num(q * f)} billionths of a coulomb each second.` },
    wrong: [
      { value: q, why: "That is the charge. The current is how much of it passes in a second, and the whole ring passes many times.", mistake: "stopped-early", work: [`${q} billionths of a coulomb go around`] },
      { value: q / f, why: "You divided. But a ring that spins faster brings more charge past you each second, not less.", mistake: "upside-down", work: [`${q} / ${f} = ${num(q / f)}`] },
      { value: q * f * 2 * PI * (rad / 100), why: "You used the speed of the rim. It is not needed: count how much charge passes one spot, and the size of the ring drops out.", mistake: "one-part-only", work: [`2π × ${rad / 100} × ${f} = ${num((2 * PI * rad * f) / 100)} m/s`, `${q} × ${num((2 * PI * rad * f) / 100)} = ${num((q * 2 * PI * rad * f) / 100)}`] },
    ],
    typed: { unit: "billionths of an ampere", hint: "Stand still beside the ring. How much charge passes you in one second?" },
    solution: ["A current is the charge that passes one spot in each second. No metal is needed for that.", `In each turn the whole charge, ${q} billionths of a coulomb, goes by. There are ${f} turns in a second.`, `${q} × ${f} = ${num(q * f)} billionths of an ampere.`],
    sense: `That is very little. A lamp that takes 0.4 amperes takes ${num(0.4 / (q * f * 1e-9), 1)} times as much. But a current it is, and it makes a field like any other.`,
    // Another way: charge on each meter of the ring times the speed of the rim.
    proof: () => (q / (2 * PI * rad)) * (2 * PI * rad * f),
  });
}
/** The field in a spinning charged drum, or in the middle of a single ring of moving charge. */
function drumField(r: Random, level: Level): Made | null {
  if (level === 2) {
    const s = r.pick([4, 5, 8, 10, 12, 15, 20, 25]), v = r.pick([10, 15, 20, 30, 40, 50, 80, 100]), B = 1.257e-3 * s * v;
    return either(r, {
      question: `A long plastic drum has ${s} millionths of a coulomb on each square meter of its skin. It spins so fast that the skin moves at ${v} m/s. How strong is the magnetic field inside?`,
      right: { value: B, why: `Around each meter of the drum runs the current σ v = ${s} × ${v} = ${num(s * v)} millionths of an ampere. It takes the place of n I, so B = 1.257 millionths × ${num(s * v)} millionths = ${num(B)} billionths of a tesla.` },
      wrong: [
        { value: s * v, why: "That is σ v, the current around each meter of the drum, in millionths of an ampere. The field is still to come.", mistake: "stopped-early", work: [`${s} × ${v} = ${num(s * v)}`] },
        { value: 1.257e-3 * s, why: "The speed is missing. A charge that sits still makes no magnetic field.", mistake: "one-part-only", work: [`1.257 × ${s} = ${num(1.257 * s)} millionths of a millionth`] },
        { value: B * v, why: "You squared the speed. The current goes with the speed itself, for twice as fast brings twice the charge past you.", mistake: "wrong-power", work: [`1.257 × ${s} × ${v}² = ${num(1.257 * s * v * v)} millionths of a millionth`] },
      ],
      typed: { unit: "billionths of a tesla", hint: "How much charge goes past in each second, for each meter of the drum? That takes the place of n I." },
      solution: ["Look at a strip of the drum one meter long. In a second a piece of skin as long as the way it moves goes past you.", `That is ${v} m × 1 m = ${v} m² of skin, with ${s} millionths of a coulomb on each: ${num(s * v)} millionths of a coulomb each second.`, "So on each meter there is this current around the drum, as n I in a coil.", `B = 1.257 × 10⁻⁶ × ${num(s * v)} × 10⁻⁶ = ${num(B * 1e-9)} T, or ${num(B)} billionths of a tesla.`],
      sense: `The Earth's field is ${num(50000 / B, 2)} times as strong. More than about 26 millionths of a coulomb on a square meter is not possible in air, because sparks would carry it off.`,
      proof: () => ringByRing(1, s * 1e-6 * v, 0.2) * 1e9,
    });
  }
  const kind = r.int(0, 1);
  if (kind === 0) {
    const s = r.pick([5, 10, 15, 20, 25]), R = r.pick([5, 8, 10, 15, 20, 25]), f = r.pick([20, 30, 50, 60, 80, 100]), v = (2 * PI * R * f) / 100, B = 1.257e-3 * s * v;
    if (v > 160) return null;
    return either(r, {
      question: `A long charged drum has a radius of ${R} cm and ${s} millionths of a coulomb on each square meter of its skin. It turns ${f} times each second. How strong is the field inside?`,
      right: { value: B, why: `The skin moves at 2π × ${num(R / 100)} × ${f} = ${num(v)} m/s. The current around each meter is ${s} × ${num(v)} = ${num(s * v)} millionths of an ampere, and B = ${num(B)} billionths of a tesla.` },
      wrong: [
        { value: 1.257e-3 * s * f, why: `You used ${f} as the speed. It is the number of turns, and one turn is ${num((2 * PI * R) / 100)} m long at the skin.`, mistake: "raw-number", work: [`1.257 × ${s} × ${f} = ${num(1.257 * s * f)} millionths of a millionth`] },
        { value: B / (2 * PI), why: `Once around is 2π × ${num(R / 100)} m, not ${num(R / 100)} m.`, mistake: "one-part-only", work: [`${num(R / 100)} × ${f} = ${num((R * f) / 100)} m/s`, `1.257 × ${s} × ${num((R * f) / 100)} = ${num((1.257 * s * R * f) / 100)} millionths of a millionth`] },
        { value: s * v, why: "That is the current around each meter, in millionths of an ampere. One step is left.", mistake: "stopped-early", work: [`${s} × ${num(v)} = ${num(s * v)}`] },
      ],
      typed: { unit: "billionths of a tesla", hint: "First the speed of the skin: how long is one turn, and how many are there in a second?" },
      solution: [`One turn takes the skin 2π × ${num(R / 100)} = ${num((2 * PI * R) / 100)} m around. With ${f} turns a second it moves at ${num(v)} m/s.`, `Around each meter of the drum runs the current σ v = ${s} × ${num(v)} = ${num(s * v)} millionths of an ampere.`, "It takes the place of n I in the rule for a long coil.", `B = 1.257 × 10⁻⁶ × ${num(s * v)} × 10⁻⁶ = ${num(B * 1e-9)} T, or ${num(B)} billionths of a tesla.`],
      sense: "The Earth's field is about 50,000 billionths of a tesla. You would have to shield that off very well to see this one.",
      // Another way: count the charge on one meter of drum, and how often it comes around.
      proof: () => ringByRing(1, s * 1e-6 * 2 * PI * (R / 100) * f, R / 100) * 1e9,
    });
  }
  const [who, turns, a] = r.pick([["the electron in a hydrogen atom, pictured as a small ball on a circle", 6.6, 5.3], ["an electron on a circle a little wider than in hydrogen", 4, 7.5], ["an electron on a circle a little narrower than in hydrogen", 8, 4.6]] as const);
  const I = 1.6e-19 * turns * 1e15, B = (K * I) / (2 * a * 1e-11);
  return either(r, {
    question: `Take ${who}. It goes around ${num(turns)} × 10¹⁵ times each second, at ${num(a)} × 10⁻¹¹ m from the middle. Its charge is 1.6 × 10⁻¹⁹ coulombs. How strong is the field that it makes in the middle?`,
    right: { value: B, why: `The current is 1.6 × 10⁻¹⁹ × ${num(turns)} × 10¹⁵ = ${num(I)} A. In the middle of a ring B = I/(2 ε₀ c² a) = ${num(B)} T.` },
    wrong: [
      { value: B / PI, why: "That is the rule for a straight wire at this distance. The electron goes around the middle, so take the rule for a ring.", mistake: "rule-from-elsewhere", work: [`1.257 × 10⁻⁶ × ${num(I)} / (2π × ${num(a)} × 10⁻¹¹) = ${num(B / PI)}`] },
      { value: 2 * B, why: "The 2 below the line got lost: B = I/(2 ε₀ c² a).", mistake: "upside-down", work: [`1.257 × 10⁻⁶ × ${num(I)} / (${num(a)} × 10⁻¹¹) = ${num(2 * B)}`] },
      { value: I * 1e3, why: "That is the current in thousandths of an ampere. Now put it into the rule for the middle of a ring.", mistake: "stopped-early", work: [`1.6 × 10⁻¹⁹ × ${num(turns)} × 10¹⁵ = ${num(I)} A`] },
    ],
    typed: { unit: "T", hint: "How much charge passes one spot in a second? That is the current. Then B = I/(2 ε₀ c² a)." },
    solution: ["One electron that comes past again and again is a current: charge times the number of turns in each second.", `I = 1.6 × 10⁻¹⁹ × ${num(turns)} × 10¹⁵ = ${num(I)} A, about a thousandth of an ampere.`, "In the middle of a ring all steps of the way are equally close, and B = I/(2 ε₀ c² a).", `B = 1.257 × 10⁻⁶ × ${num(I)} / (2 × ${num(a)} × 10⁻¹¹) = ${num(B)} T.`],
    sense: "More than the 1.5 or 3 tesla of a hospital scanner, because the circle is so tiny. Quantum mechanics draws no such circle, and in hydrogen's lowest state this field is even zero. But fields of this size are felt inside many atoms.",
    proof: () => bySteps(arc(a * 1e-11), I, [0, 0, 0])[2],
  });
}

const movers: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const yes = r.pick(["a charged balloon that turns on a record player", "a charged comb that you wave through the air", "charged raindrops that fall from a thundercloud", "a beam of protons that flies through empty space", "a charged rubber belt that runs over two rollers"]);
      const still = r.pick(["a charged balloon that hangs still from the ceiling", "a charged comb that lies on the table", "a charged metal ball on a glass foot, at rest"]), neutral = r.pick(["a neutral wooden wheel that spins fast", "a neutral copper bar that falls to the floor", "a neutral rubber belt that runs over two rollers"]);
      return {
        question: "None of these three has a wire or a battery. Which one makes a magnetic field around itself?",
        right: [capital(yes), "Charge of one sign moves past you. That is a current, whatever it rides on."],
        wrong: [["None of them, for there is no wire", "The wire is only a road for the charge. What counts is that charge passes by.", "only-wires"], [capital(still), "It has the charge, but charge at rest makes an electric field only. Nothing passes by.", "one-part-only"], [capital(neutral), "It carries as much plus as minus, and both move the same way. The two currents cancel.", "one-part-only"]],
        solution: ["A magnetic field comes from a current, and a current is charge that passes by.", `${capital(yes)}: the charge is not balanced, and it moves. So this is a current.`, `${capital(still)}: the charge does not move. ${capital(neutral)}: it moves, but plus and minus cancel.`],
        sense: "The field is tiny in all such cases, because the charge that a thing can hold in air is so small.",
        because: "Put a loop across the path and count the charge that comes through in each second. Only here is the count not zero.",
      };
    },
    (r) => {
      const [thing, way, back] = r.pick([["Positive charges ride upward on a rubber belt to the metal ball of a machine that makes sparks", "upward", "downward"], ["Positively charged raindrops fall straight down", "downward", "upward"], ["Protons fly north in a beam through an empty pipe", "north", "south"], ["Positively charged grains of dust are carried east by the wind", "east", "west"]] as const);
      return {
        question: `${thing}. What does the magnetic field around their path look like?`,
        right: [`It goes around the path, as around a wire with a current that runs ${way}`, "Moving positive charge is a current in the direction of its motion. The field does not ask what carries it."],
        wrong: [["There is none, because the charge does not run in a metal", "Metal is only a handy road. The laws for B speak of charge that passes, and of nothing else.", "only-wires"], [`It points ${way}, along the path`, "A points along the path. B goes around it.", "a-is-not-b"], [`It goes around the path, as around a wire with a current that runs ${back}`, "That would be so for negative charge. This charge is positive.", "lost-direction"]],
        solution: ["Charge passes by, so there is a current.", `It is positive, so the current points the way it moves: ${way}.`, "Right thumb along the current: the fingers show how B goes around."],
        sense: "Beams in particle accelerators are measured in this way: a coil around the pipe feels their field.",
        because: "A meter for magnetic fields that is held beside the path cannot tell whether the charge that goes by sits on copper, on rubber or on nothing.",
      };
    },
  ],
  2: [
    (r) => {
      const [q, v] = r.pick([[2, 0.5], [3, 1 / 3], [2, 2], [3, 2], [0.5, 4]] as const), k = q * v, say = (x: number) => (x === 0.5 ? "half" : x < 0.5 ? "a third of" : x === 2 ? "twice" : `${num(x)} times`);
      return {
        question: `A long charged drum spins and has a magnetic field inside. Now you give it ${say(q)} the charge and let it spin at ${say(v)} the speed. What becomes of the field?`,
        right: [Math.abs(k - 1) < 1e-9 ? "It stays the same" : `It is ${num(k)} times as strong`, `The current around the drum is σ v. The one factor is ${say(q)} what it was, the other ${say(v)}.`],
        wrong: [[Math.abs(k - 1) < 1e-9 ? `It is ${num(q)} times as strong` : "It stays the same", Math.abs(k - 1) < 1e-9 ? "You counted the charge and forgot that it now comes past more slowly." : "A current is charge that passes in each second. Both changes count for that.", "one-part-only"], [`It is ${num(q * v * v)} times as strong`, "You squared the speed. The current goes with the speed itself.", "wrong-power", [`${num(q)} × ${num(v)}² = ${num(q * v * v)}`]], ["There is no field, because a drum is not a coil", "The skin carries charge around, and that is all that a coil does.", "only-wires"]].filter((w) => w[0] !== "It is 1 times as strong") as Case["wrong"],
        solution: ["The field inside is σ v/(ε₀ c²): charge on each square meter, times the speed of the skin.", `The charge is ${say(q)} what it was, and the speed ${say(v)} what it was.`, Math.abs(k - 1) < 1e-9 ? "Together that makes the same current around the drum, and so the same field." : `Together: ${num(q)} × ${num(v)} = ${num(k)}.`],
        sense: "It is just as with a wire: many slow charges and few fast ones can make the same current.",
        because: "Stand at one spot on the rim and count the coulombs that go by in one second. That count decides, and nothing else does.",
      };
    },
    (r) => {
      const [change, answer, why] = r.pick([
        ["You give it negative charge of the same size instead, and let it spin the same way", "It has the same size and points the other way", "The current is now against the motion, so it goes around the other way."],
        ["You let it spin the other way around, at the same speed", "It has the same size and points the other way", "The charge now goes around the other way, and the current with it."],
        ["You give it negative charge of the same size, and also let it spin the other way around", "It stays just as it was", "Negative charge going backward is the same current as positive charge going forward."],
      ] as const), same = answer.startsWith("It stays");
      return {
        question: `A long drum with positive charge on its skin spins, and there is a field inside, pointing up. ${change}. What becomes of the field?`,
        right: [answer, why],
        wrong: [[same ? "It has the same size and points the other way" : "It stays just as it was", same ? "Each of the two changes alone would do that. Both together undo each other." : "The size of the current stays. But it now goes around the other way.", "lost-direction"], ["It vanishes", "Charge is still going past, and nothing of the other sign goes along with it to cancel it.", "one-part-only"]],
        solution: ["The current around the drum is charge times speed, with both signs.", why, same ? "Minus times minus is plus: the field stays." : "The field turns with the current: down instead of up."],
        sense: "In copper the current is really carried by negative charge that goes backward, and the magnets of the world do not mind.",
        because: "Right hand: curl the fingers the way positive charge would have to go to carry the same amount past you. The thumb gives the field.",
      };
    },
    (r) => {
      const [first, second, way, answer, why] = r.pick([
        ["positive", "negative", "the same way", "Zero", "The two charges carry opposite currents around, and these cancel."],
        ["positive", "negative", "opposite ways", "Twice that of one drum", "Negative charge that goes backward is a current forward. So both currents go the same way around."],
        ["positive", "positive", "opposite ways", "Zero", "Equal charges that go opposite ways make opposite currents."],
        ["negative", "negative", "the same way", "Twice that of one drum", "Both make the same current, so the fields add up."],
      ] as const), zero = answer === "Zero";
      return {
        question: `Two long drums of nearly the same size stand one inside the other. One carries ${first} charge, the other an equal amount of ${second} charge. They spin at the same speed, ${way}. How strong is the magnetic field inside both, compared with one drum alone?`,
        right: [answer, why],
        wrong: [[zero ? "Twice that of one drum" : "Zero", zero ? "That would need the two currents to go the same way around. Give each its sign and look again." : "The currents do not cancel here. Give each its sign, for the charge and for the turning.", "lost-direction"], ["The same as of one drum", "Then the other one would do nothing. Every charge that goes around counts.", "one-part-only"]],
        solution: ["Work out each drum by itself. Its field goes with charge times speed, both with their signs.", `First drum: ${first} charge. Second drum: ${second} charge, turning ${way === "the same way" ? "the same way" : "the other way"}.`, `${why} ${zero ? "Nothing is left." : "That makes the field twice as strong."}`],
        sense: "In a neutral wheel plus and minus turn together, and the two currents cancel. That is why ordinary spinning things are not magnets.",
        because: "Count the charge that passes one spot of the wall in a second, plus and minus against each other. The field goes with this one number.",
      };
    },
  ],
  3: [
    (r) => {
      const [charge, dir] = r.pick([["positive", "outward"], ["negative", "inward"]] as const), who = r.pick(PEOPLE);
      return {
        question: `A long drum with ${charge} charge on its skin spins. A short metal wire is fixed inside it, from the axis out to the skin, and turns with it. ${who} finds that the push on positive charge in the wire points ${dir}. Now the drum spins the other way around. Which way is the push?`,
        right: [`Still ${dir}`, "The field has turned around, and the motion of the wire has turned around as well. In v × B the two minus signs cancel."],
        wrong: [[charge === "positive" ? "Inward now" : "Outward now", "You turned one of the two around. But both the motion and the field are reversed.", "one-part-only"], ["There is none any more", "The wire still moves across a field, so there is still a push.", "one-part-only"]],
        solution: ["The push on a charge in the wire is q v × B.", "Turning the other way reverses v, the motion of the wire.", "It also reverses the current of the charged skin, and so B.", `Two reversals cancel: the push points ${dir} as before.`],
        sense: "So the charge at the ends tells you that the drum turns, and how fast, but not which way.",
        because: "Look at the spinning drum in a mirror. The mirror drum spins the other way around, and outward is still outward in a mirror.",
      };
    },
    (r) => {
      const [seat, ok] = r.pick([["sits in a train that rolls straight ahead at a steady speed", true], ["rides in a car on a straight road at a steady speed", true], ["sits on a merry-go-round that turns steadily", false], ["stands on a large turning platform", false], ["sits in a spaceship that coasts straight ahead with its engine off", true], ["lies on the floor of a slowly spinning space station", false]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} ${seat} and measures E and B with charges at hand. May ${who} count as being at rest, and use the laws of E and B just as they are?`,
        right: ok ? ["Yes, they hold just as well as on the ground", "Straight and steady motion cannot be felt from inside, and the laws are the same for everyone who moves like that."] : ["No, whoever turns needs changed laws", "Turning can be felt from inside. For such a person even Newton's laws are not true as they stand, and neither are the laws of E and B."],
        wrong: ok ? [["No, only someone at rest may use them", "At rest compared with what? The Earth moves too. Straight and steady motion makes no difference to any law.", "rider-at-rest"], ["Yes, but only while there is no magnetic field", "The laws hold with every field. What changes is how much of it is called E and how much B.", "rider-at-rest"]] : [["Yes, everyone may count as being at rest", "That is so only for straight and steady motion. A cup of tea on this seat would tell the difference.", "rider-at-rest"], ["Yes, if the turning is steady", "A steady turn is still a turn. The direction changes all the time, and that can be felt.", "rider-at-rest"]],
        solution: ["Ask what somebody with closed eyes would feel.", ok ? "Straight ahead at a steady speed there is nothing to feel. No experiment inside can tell." : "In a turn you feel pushed outward, and a ball that nobody touches runs in a curve.", ok ? "So all laws hold there as they are, also those of E and B." : "So the simple laws do not hold there. Step off, and work it out as seen from the ground."],
        sense: "Whether you move is a matter of opinion. Whether you turn is not.",
        because: ok ? "The ground is itself only a large vehicle, on its way around the Sun at 30 km/s, and our laws were found on it." : "Think of the fixed stars. For this person they race around in huge circles, once with every turn, and no law without extra terms could explain that.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [place, turn] = r.pick([["rides around it on a merry-go-round", "once in 6 seconds"], ["sits next to it on an office chair that turns", "once in 2 seconds"], ["looks down on it from a restaurant that turns", "once an hour"]] as const);
      return {
        question: `A large charged ball rests on the ground. ${who} ${place}, ${turn}, and says: “For me the ball goes around and around. So it is a current in a ring, and in the middle of that ring there must be a magnetic field like in a coil.” What is wrong with this?`,
        right: ["The rule for coils fails for someone who turns", "From the ground the ball is at rest and there is no magnetic field from it. To speak from a turning seat you would need other laws."],
        wrong: [["Nothing: for the rider there is such a field", "To say so you must use the laws of E and B from a turning seat, and there they are not true as they stand.", "rider-at-rest"], ["A single ball is not a current", "It could be one. Charge that comes past again and again is a current, if someone at rest sees it do so.", "only-wires"]],
        solution: ["Seen from the ground the ball is at rest. A charge at rest makes an electric field and nothing else.", `${who} turns, and this can be felt: something pulls outward all the time.`, "For someone who turns the simple laws do not hold, neither those of motion nor those of E and B.", "So the argument with the coil starts from a rule that is not valid there."],
        sense: "By the same argument the distant stars would race around the rider faster than light.",
        because: "Lay a compass on the ground beside the ball. It does not care whether somebody rides around, and its needle does not turn.",
      };
    },
  ],
};

/* ---------- 5. Far from a small loop ---------- */

/** Name, field at the magnetic equator in microtesla, short name, and what lies one radius out. Jupiter and Saturn have no ground. */
const PLANETS = [["the Earth", 30, "the Earth", "the ground"], ["Jupiter", 420, "Jupiter", "the cloud tops"], ["Saturn", 21, "Saturn", "the cloud tops"], ["Mercury", 0.2, "Mercury", "the ground"], ["Ganymede, a moon of Jupiter,", 0.72, "Ganymede", "the ground"]] as const;
/** "on the ground", "at the cloud tops". */
const onTop = (top: (typeof PLANETS)[number][3]) => `${top === "the ground" ? "on" : "at"} ${top}`;
function momentOnce(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const N = r.pick([20, 25, 40, 50, 80, 100, 150, 200, 300]), S = r.pick([2, 4, 5, 8, 12, 15, 20, 25, 30]), I = r.pick([0.2, 0.3, 0.5, 1.5, 2, 3]), mu = N * I * S * 1e-4, w = r.chance(0.4) ? r.pick([2, 3, 4, 5]) : 0;
    if ((w && S % w) || N * I > 60 * S) return null;
    return either(r, {
      question: `A flat coil has ${N} turns. ${w ? `Each is a rectangle of ${w} cm by ${S / w} cm.` : `Each encloses ${S} square centimeters.`} It carries ${amps(I)}. How large is its magnetic moment?`,
      right: { value: mu, why: `Every turn gives current × area, and there are ${N}: ${N} × ${I} × ${num(S / 1e4)} m² = ${num(mu)}.` },
      wrong: [
        { value: mu * 100, why: "You divided the square centimeters by 100. There are 10,000 of them in a square meter, 100 rows of 100.", mistake: "raw-number", work: [`${S} / 100 = ${num(S / 100)}`, `${N} × ${I} × ${num(S / 100)} = ${num(mu * 100)}`] },
        { value: mu / N, why: `That is a single turn. All ${N} carry the current around, and their arrows point the same way.`, mistake: "one-part-only", work: [`${I} × ${num(S / 1e4)} = ${num(mu / N)}`] },
        { value: N * I * S, why: "The area went in as square centimeters.", mistake: "raw-number", work: [`${N} × ${I} × ${S} = ${num(N * I * S)}`] },
      ],
      typed: { unit: "A·m²", hint: "Turns × current × area, with the area in square meters." },
      solution: [...(w ? [`One turn encloses ${w} × ${S / w} = ${S} square centimeters.`] : []), `In square meters that is ${S} / 10,000 = ${num(S / 1e4)}.`, `One turn has the moment ${I} × ${num(S / 1e4)} = ${num(mu / N)} A·m².`, `${N} turns have ${N} × ${num(mu / N)} = ${num(mu)} A·m².`],
      sense: "A strong magnet the size of a sugar cube has about 1 A·m², without any battery.",
      // Another way: add up the steps of the wire at a place far above, and read the moment off the field there.
      proof: () => { const a = Math.sqrt(S / 1e4 / PI), z = 60 * a; return (N * bySteps(arc(a), I, [0, 0, z])[2] * z ** 3) / 2e-7; },
    });
  }
  if (kind === 1) {
    const k = r.pick([1.5, 2, 2.5, 3, 4, 5]), r0 = r.pick([5, 8, 10, 12, 15, 20, 30]), B0 = r.pick([4, 6, 8, 10, 12, 20, 27, 40, 54, 64, 80]), B = B0 / k ** 3, closer = r.chance(0.35), where = r.pick(["straight above", "straight to the side of"]);
    const [from, to, b0, b] = closer ? [r0 * k, r0, B0, B0 * k ** 3] : [r0, r0 * k, B0, B];
    const mu = (b0 * (from / 100) ** 3) / (where.endsWith("above") ? 0.2 : 0.1);
    if (b > 3000 || mu > 5 || mu < 0.02) return null;
    return either(r, {
      question: `${num(from)} cm ${where} a small magnet you measure ${num(b0)} microtesla. What do you measure at ${num(to)} cm, in the same direction?`,
      right: { value: b, why: `${closer ? `${num(k)} times as close` : `${num(k)} times as far`} makes it ${num(k)}³ = ${num(k ** 3)} times as ${closer ? "strong" : "weak"}: ${num(b)} microtesla.` },
      wrong: [
        { value: closer ? b0 * k * k : b0 / (k * k), why: "That is the square, the rule for a single charge. The two sides of a loop nearly cancel, and that costs one more power.", mistake: "wrong-power", work: [`${num(b0)} ${closer ? "×" : "/"} ${num(k)}² = ${num(closer ? b0 * k * k : b0 / (k * k))}`] },
        { value: closer ? b0 * k : b0 / k, why: "You let it change evenly with the distance. That is the rule for a long straight wire. Here it goes with the cube.", mistake: "wrong-power", work: [`${num(b0)} ${closer ? "×" : "/"} ${num(k)} = ${num(closer ? b0 * k : b0 / k)}`] },
        { value: closer ? b0 / k ** 3 : b0 * k ** 3, why: closer ? "You went closer, so the field must get stronger." : "You went farther away, so the field must get weaker.", mistake: "upside-down", work: [`${num(b0)} ${closer ? "/" : "×"} ${num(k ** 3)} = ${num(closer ? b0 / k ** 3 : b0 * k ** 3)}`] },
      ],
      typed: { unit: "microtesla", hint: "How many times as far is it? A small magnet fades as one over the distance cubed." },
      solution: [closer ? `The distance shrinks by a factor of ${num(from)} / ${num(to)} = ${num(k)}.` : `The distance grows by a factor of ${num(to)} / ${num(from)} = ${num(k)}.`, `Far from a small loop or magnet the field goes as one over the distance cubed: ${num(k)}³ = ${num(k ** 3)}.`, `${num(b0)} ${closer ? "×" : "/"} ${num(k ** 3)} = ${num(b)} microtesla.`],
      sense: closer ? "Bring a magnet slowly toward a paper clip. For a long time nothing happens, and then it suddenly snaps on." : "This is why a magnet that ruins a watch at 1 cm does nothing to it across the table.",
      proof: () => { const up = where.endsWith("above"), at = (d: number) => tinyRing(1, up ? 0 : d, up ? d : 0)[2]; return (b0 * at(to)) / at(from); },
    });
  }
  const [name, B0, , top] = r.pick(PLANETS), n = r.pick([1.5, 2, 2.5, 3, 4, 5]), over = r.chance(0.5) && Number.isInteger(n), B = B0 / n ** 3;
  return either(r, {
    question: `At its magnetic equator ${name} has a field of ${B0} microtesla ${onTop(top)}, one radius from the center. Treat it as a small loop in the center. How strong is the field above the equator, ${over ? `${many(n - 1, "radius", "radii")} above ${top}` : `${num(n)} radii from the center`}?`,
    right: { value: B, why: `${over ? `From the center that is ${n} radii. ` : ""}${num(n)} times as far means ${num(n)}³ = ${num(n ** 3)} times as weak: ${num(B)} microtesla.` },
    wrong: [
      { value: B0 / n ** 2, why: "You used the square of the distance. For a small loop it is the cube.", mistake: "wrong-power", work: [`${B0} / ${num(n)}² = ${num(B0 / n ** 2)}`] },
      { value: B0 / n, why: "You let it fade evenly with the distance. For a small loop it is the cube.", mistake: "wrong-power", work: [`${B0} / ${num(n)} = ${num(B0 / n)}`] },
      over ? { value: B0 / (n - 1) ** 3, why: `You counted the distance from ${top}. The loop is in the center, one radius farther down.`, mistake: "one-part-only", work: [`${B0} / ${n - 1}³ = ${num(B0 / (n - 1) ** 3)}`] } : { value: (2 * B0) / n ** 3, why: "The 2 belongs to the axis, above the magnetic poles. Here you are above the equator.", mistake: "which-place", work: [`2 × ${B0} / ${num(n ** 3)} = ${num((2 * B0) / n ** 3)}`] },
    ],
    typed: { unit: "microtesla", hint: "Count the distance from the center, in radii. The field goes as one over its cube." },
    solution: [...(over ? [`The distance counts from the center: ${n - 1} + 1 = ${n} radii.`] : ["The distance from the center grows from 1 radius to " + num(n) + "."]), `Cubed: ${num(n)}³ = ${num(n ** 3)}.`, `${B0} / ${num(n ** 3)} = ${num(B)} microtesla.`],
    sense: "The cube makes it fade quickly. Ten radii from the center only a thousandth would be left.",
    proof: () => (B0 * tinyRing(1, n, 0)[2]) / tinyRing(1, 1, 0)[2],
  });
}

function momentField(r: Random): Made | null {
  const N = r.pick([50, 80, 100, 120, 200, 250, 300, 400]), S = r.pick([4, 5, 8, 10, 12, 15, 20]), I = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), d = r.pick([15, 20, 25, 30, 40, 50]), up = r.chance(0.5), mu = N * I * S * 1e-4, m = d / 100, one = (mu * 1e-7) / m ** 3, B = up ? 2 * one : one, rad = Math.sqrt(S / PI);
  if (d < 7 * rad || B < 2e-7 || N * I > 30 * S) return null;
  if (r.chance(0.3)) {
    const [name, B0, short, top] = r.pick(PLANETS), n = r.pick([1.5, 2, 2.5, 3, 4]), v = (2 * B0) / n ** 3;
    return either(r, {
      question: `At its magnetic equator ${name} has a field of ${B0} microtesla ${onTop(top)}. Treat it as a small loop in the center. How strong is the field above the magnetic pole, ${num(n)} radii from the center?`,
      right: { value: v, why: `Over the pole you are on the axis, where it is twice as strong: 2 × ${B0} = ${num(2 * B0)} ${onTop(top)}. At ${num(n)} radii that is ${num(n ** 3)} times weaker.` },
      wrong: [
        { value: B0 / n ** 3, why: "You went out along the equator. Over the pole you are on the axis of the loop, and there it is twice as strong.", mistake: "which-place", work: [`${B0} / ${num(n ** 3)} = ${num(B0 / n ** 3)}`] },
        { value: (2 * B0) / n ** 2, why: "The square is the rule for a single charge. A loop fades with the cube.", mistake: "wrong-power", work: [`2 × ${B0} / ${num(n)}² = ${num((2 * B0) / n ** 2)}`] },
        { value: 2 * B0, why: `That is the field at the pole, ${onTop(top)}. You are ${num(n)} radii from the center.`, mistake: "stopped-early", work: [`2 × ${B0} = ${num(2 * B0)}`] },
      ],
      typed: { unit: "microtesla", hint: "Two steps: from the equator to the pole at the same distance, and then out." },
      solution: [`At the same distance the field on the axis is twice that beside the loop. So at the pole of ${short}, ${onTop(top)}, it is 2 × ${B0} = ${num(2 * B0)} microtesla.`, `At ${num(n)} radii it is ${num(n)}³ = ${num(n ** 3)} times weaker.`, `${num(2 * B0)} / ${num(n ** 3)} = ${num(v)} microtesla.`],
      sense: "For the Earth, 60 microtesla at the magnetic poles fits well with what is measured there. The true field is a little uneven.",
      proof: () => (B0 * tinyRing(1, 0, n)[2]) / -tinyRing(1, 1, 0)[2],
    });
  }
  return either(r, {
    question: `A flat coil lies on the table. It has ${N} turns of ${S} square centimeters each and carries ${amps(I)}. How strong is its field ${d} cm ${up ? "straight above it" : "away from it on the table"}?`,
    right: { value: B * 1e6, why: `The moment is ${N} × ${I} × ${num(S / 1e4)} = ${num(mu)} A·m². ${up ? "Above it you are on the axis, so B = 2 μ" : "Beside it B = μ"} × 10⁻⁷ / ${m}³ = ${num(B * 1e6)} microtesla.` },
    wrong: [
      { value: (up ? B / 2 : 2 * B) * 1e6, why: up ? "That is the field beside the coil. Straight above it you are on the axis, and there it is twice as strong." : "That is the field on the axis. Beside the coil it is half of that.", mistake: "which-place", work: [`${up ? "" : "2 × "}${num(mu)} × 10⁻⁷ / ${m}³ = ${num(up ? one : 2 * one)} T`] },
      { value: B * m * 1e6, why: "You divided by the square of the distance. For a small loop it is the cube.", mistake: "wrong-power", work: [`${up ? "2 × " : ""}${num(mu)} × 10⁻⁷ / ${m}² = ${num(B * m)} T`] },
      { value: (B / N) * 1e6, why: `That is what a single turn gives. There are ${N}.`, mistake: "one-part-only", work: [`${I} × ${num(S / 1e4)} = ${num(mu / N)} A·m²`] },
      { value: B * 1e8, why: "The area went in wrong. A square meter has 10,000 square centimeters, not 100.", mistake: "raw-number", work: [`${S} / 100 = ${num(S / 100)} m²`] },
    ],
    typed: { unit: "microtesla", hint: "First the magnetic moment, in A·m². Then: are you on the axis of the coil or beside it?" },
    solution: [`The coil is about ${num(rad, 2)} cm in radius, and you are ${num(d / rad, 2)} radii away. So the rule for far away will do.`, `Moment: μ = ${N} × ${I} × ${num(S / 1e4)} = ${num(mu)} A·m².`, up ? "The axis of a coil that lies flat points straight up, so you are on it: B = 2 μ/(4π ε₀ c² r³)." : "The axis points straight up, and you are beside the coil: B = μ/(4π ε₀ c² r³).", `1/(4π ε₀ c²) is 10⁻⁷, and ${m}³ = ${num(m ** 3)}. So B = ${up ? "2 × " : ""}${num(mu)} × 10⁻⁷ / ${num(m ** 3)} = ${num(B)} T, or ${num(B * 1e6)} microtesla.`],
    sense: byEarth(B * 1e6),
    proof: () => { const [x, , z] = tinyRing(mu, up ? 0 : m, up ? m : 0); return Math.hypot(x, z) * 1e6; },
  });
}

function momentStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const k = r.pick([2, 3, 4, 5, 8, 10]), B0 = r.pick([0.6, 0.8, 1.2, 1.5, 2, 2.4, 3, 4, 6]), back = r.chance(0.35), from = back ? k : 1, to = back ? 1 : k, B = (B0 * from) / to, d = r.pick([4, 5, 6]);
    const shape = (n: number) => (n === 1 ? "a single round turn" : `${n} round turns, one on top of the other`);
    return either(r, {
      question: `A piece of wire is bent into ${shape(from)}, and with a certain current it gives ${num(B0)} billionths of a tesla at a place ${d} m straight above. Now the same wire is wound into ${shape(to)}, with the same current. What does it give at the same place?`,
      right: { value: B, why: back ? `One turn is ${k} times as wide as each of the ${k}, so it has ${k * k} times the area, and there is only one of it. So the moment is ${k * k} / ${k} = ${k} times as large.` : `Each turn is 1/${k} as wide, so it has 1/${k * k} of the area, and there are ${k} of them. The moment is ${k} / ${k * k} = 1/${k} of what it was.` },
      wrong: [
        { value: back ? B0 / k : B0 * k, why: `You counted the turns only. But with the same wire, ${back ? "one turn is much wider" : "more turns are smaller turns"}, and far away the area is what counts.`, mistake: "near-and-far", work: [`${num(B0)} ${back ? "/" : "×"} ${k} = ${num(back ? B0 / k : B0 * k)}`] },
        { value: B0, why: "The same wire with the same current does not mean the same field. Far away it is current times area that counts, summed over the turns.", mistake: "near-and-far", work: ["The same wire, the same field"] },
        { value: back ? B0 * k * k : B0 / (k * k), why: `You counted the area of one turn and forgot that there ${back ? `were ${k} turns before` : `are ${k} turns now`}.`, mistake: "one-part-only", work: [`${num(B0)} ${back ? "×" : "/"} ${k}² = ${num(back ? B0 * k * k : B0 / (k * k))}`] },
      ],
      typed: { unit: "billionths of a tesla", hint: "Far away only turns × current × area counts. How wide is each turn if the wire has to go around more often?" },
      solution: [`The wire has one length. ${back ? `Instead of ${k} times around, it goes around once, so the circle is ${k} times as wide` : `If it goes around ${k} times instead of once, each circle is 1/${k} as wide`}.`, `The area goes with the square of the width: ${back ? `${k}² = ${k * k} times` : `1/${k}² = 1/${k * k} of what it was`}.`, back ? `There is one turn instead of ${k}. So turns × area is ${k * k} / ${k} = ${k} times as large.` : `There are ${k} turns. So turns × area is ${k} / ${k * k} = 1/${k} of what it was.`, `The field far away goes with that: ${num(B0)} ${back ? "×" : "/"} ${k} = ${num(B)} billionths of a tesla.`],
      sense: "In the middle of the coil it is the other way around: there many small turns win. Near and far ask for different things.",
      proof: () => { const len = 0.6, far = (n: number) => bySteps(arc(len / (2 * PI * n)), 5 * n, [0, 0, 6], 200)[2]; return (B0 * far(to)) / far(from); },
    });
  }
  if (kind === 1) {
    const r1 = r.pick([10, 20, 25, 30, 40]), k = r.pick([1.5, 2, 2.5, 3, 4]), r2 = r1 * k, B1 = r.pick([20, 30, 40, 48, 54, 80, 100, 160, 200]), first = r.chance(0.6), B2 = first ? B1 / 2 / k ** 3 : (2 * B1) / k ** 3, mu = (B1 * (r1 / 100) ** 3) / (first ? 0.2 : 0.1);
    if (mu > 1.5 || mu < 0.02) return null;
    return either(r, {
      question: `A small flat coil lies on the table. ${num(r1)} cm ${first ? "straight above it" : "beside it on the table"} you measure ${B1} microtesla from the coil. What does it give ${num(r2)} cm ${first ? "beside it on the table" : "straight above it"}?`,
      right: { value: B2, why: `At the same distance the field ${first ? "beside is half of that on the axis" : "on the axis is twice that beside"}: ${num(first ? B1 / 2 : 2 * B1)}. And ${num(k)} times as far makes it ${num(k ** 3)} times weaker.` },
      wrong: [
        { value: B1 / k ** 3, why: "You counted the distance and not the direction. On the axis the field is twice as strong as beside the coil.", mistake: "which-place", work: [`${B1} / ${num(k)}³ = ${num(B1 / k ** 3)}`] },
        { value: first ? B1 / 2 / k ** 2 : (2 * B1) / k ** 2, why: "The direction is right, but the distance counts with its cube, not with its square.", mistake: "wrong-power", work: [`${num(first ? B1 / 2 : 2 * B1)} / ${num(k)}² = ${num((first ? B1 / 2 : 2 * B1) / k ** 2)}`] },
        { value: first ? (2 * B1) / k ** 3 : B1 / 2 / k ** 3, why: "The factor of 2 went in the wrong way around. The axis is the strong direction.", mistake: "which-place", work: [`${B1} ${first ? "× 2" : "/ 2"} / ${num(k ** 3)} = ${num(first ? (2 * B1) / k ** 3 : B1 / 2 / k ** 3)}`] },
        { value: first ? B1 / 2 : 2 * B1, why: `That is the field at the same ${num(r1)} cm. The new place is ${num(k)} times as far.`, mistake: "stopped-early", work: [`${B1} ${first ? "/" : "×"} 2 = ${num(first ? B1 / 2 : 2 * B1)}`] },
      ],
      typed: { unit: "microtesla", hint: "Two steps: change the direction at the same distance, then change the distance." },
      solution: [`Straight above the coil you are on its axis, and on the table you are beside it. At the same distance the axis has twice the field.`, `So at ${num(r1)} cm ${first ? "beside it" : "above it"} there would be ${B1} ${first ? "/ 2" : "× 2"} = ${num(first ? B1 / 2 : 2 * B1)} microtesla.`, `${num(r2)} cm is ${num(k)} times as far, and ${num(k)}³ = ${num(k ** 3)}.`, `${num(first ? B1 / 2 : 2 * B1)} / ${num(k ** 3)} = ${num(B2)} microtesla.`],
      sense: "You never needed the current, the turns or the area. One measurement holds them all.",
      proof: () => { const above = (q: number) => tinyRing(1, 0, q)[2], beside = (q: number) => -tinyRing(1, q, 0)[2]; return first ? (B1 * beside(r2)) / above(r1) : (B1 * above(r2)) / beside(r1); },
    });
  }
  const mu = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3, 5]), [limit, what] = r.pick([[50, "as strong as the Earth's field, 50 microtesla"], [1000, "one millitesla"], [5, "5 microtesla, a tenth of the Earth's field"], [500, "0.5 millitesla, the limit for people with a pacemaker"]] as const), up = r.chance(0.7), D = Math.cbrt(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6)) * 100;
  return either(r, {
    question: `A small strong magnet has a magnetic moment of ${num(mu)} A·m². How far from it, ${up ? "along its axis" : "straight to the side of its axis"}, has its field fallen to ${what.startsWith("as") ? `be only ${what}` : what}?`,
    right: { value: D, why: `r³ = ${up ? "2 × " : ""}${num(mu)} × 10⁻⁷ / ${under(limit * 1e-6)} = ${num(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6))}, and the third root of that is ${num(D / 100)} m.` },
    wrong: [
      { value: Math.sqrt(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6)) * 100, why: "You took the square root. The distance is cubed in this rule, so it takes the third root.", mistake: "wrong-power", work: [`√(${num(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6))}) = ${num(Math.sqrt(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6)))} m`] },
      { value: Math.cbrt(((up ? 1 : 2) * mu * 1e-7) / (limit * 1e-6)) * 100, why: up ? "The 2 is missing. On the axis the field is twice as strong as beside the magnet." : "The 2 belongs to the axis. Beside the magnet there is none.", mistake: "which-place", work: [`r³ = ${up ? "" : "2 × "}${num(mu)} × 10⁻⁷ / ${under(limit * 1e-6)} = ${num(((up ? 1 : 2) * mu * 1e-7) / (limit * 1e-6))}`] },
      { value: (((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6)) * 100, why: "That is r³. The third root is still to be taken.", mistake: "stopped-early", work: [`${up ? "2 × " : ""}${num(mu)} × 10⁻⁷ / ${under(limit * 1e-6)} = ${num(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6))}`] },
    ],
    typed: { unit: "cm", hint: "Set the rule for far away equal to the field you want, and solve it for r³." },
    solution: [`${up ? "On the axis B = 2 μ/(4π ε₀ c² r³)" : "Beside the magnet B = μ/(4π ε₀ c² r³)"}, and 1/(4π ε₀ c²) = 10⁻⁷.`, `Solve it for r³: ${up ? "2 × " : ""}${num(mu)} × 10⁻⁷ / ${under(limit * 1e-6)} = ${num(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6))}.`, `The third root is ${num(D / 100)} m, because ${num(D / 100)} × ${num(D / 100)} × ${num(D / 100)} is about ${num((D / 100) ** 3, 2)}.`, `So at ${num(D)} cm.`],
    sense: "Eight times as strong a magnet would push this distance out only twice as far. The cube works for your safety here.",
    proof: () => 100 * solve((q) => { const [x, , z] = tinyRing(mu, up ? 0 : q, up ? q : 0); return Math.hypot(x, z) - limit * 1e-6; }, 0.005, 5),
  });
}

/* ---------- 6. At any angle ---------- */

const ANGLES = [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75] as const;
/** The true parts along the line and across it, from a tiny ring added up step by step, when it gives `u` beside it at this distance. */
function trueParts(u: number, deg: number): [along: number, across: number] {
  const t = deg * RAD, [x, , z] = tinyRing(1, Math.sin(t), Math.cos(t)), unit = -tinyRing(1, 1, 0)[2];
  return [(u * (x * Math.sin(t) + z * Math.cos(t))) / unit, (u * Math.abs(x * Math.cos(t) - z * Math.sin(t))) / unit];
}

function angleOnce(r: Random): Made | null {
  const deg = r.pick(ANGLES), u = r.pick([2, 4, 5, 6, 8, 10, 12, 20, 30, 40]), along = r.chance(0.5), c = Math.cos(deg * RAD), s = Math.sin(deg * RAD), v = along ? 2 * u * c : u * s;
  const place = r.chance(0.4) && u === 30, thing = r.pick(["a small coil", "a small magnet", "a tiny loop of current"]);
  if (u === 30 && !place) return null;
  return either(r, {
    question: place ? `On the ground at the magnetic equator the Earth's field is about 30 microtesla. You stand where the angle to the magnetic axis is ${deg}°. How large is the part of the field that ${along ? "points straight into the ground" : "lies along the ground"}?` : `At a certain distance the field straight beside ${thing} is ${u} microtesla. Now you stand at the same distance, but the line to you makes an angle of ${deg}° with the axis. How large is the part of the field ${along ? "along this line" : "across this line"}?`,
    right: { value: v, why: along ? `Along the line it is 2 × ${u} × cos ${deg}° = ${num(v)} microtesla.` : `Across the line it is ${u} × sin ${deg}° = ${num(v)} microtesla.` },
    wrong: [
      { value: along ? u * c : 2 * u * s, why: along ? "The 2 is missing. For the part of the arrow that points at you, you are on the axis, and there a loop is twice as strong." : "The 2 belongs to the part along the line. For the part across it you are beside the loop.", mistake: "which-place", work: [along ? `${u} × ${num(c)} = ${num(u * c)}` : `2 × ${u} × ${num(s)} = ${num(2 * u * s)}`] },
      { value: along ? 2 * u * s : u * c, why: along ? "You took the sine. The part of the arrow along the line is the one with the cosine: at 0° all of it points along." : "You took the cosine. The part of the arrow across the line is the one with the sine: at 0° there is none.", mistake: "which-place", work: [along ? `2 × ${u} × ${num(s)} = ${num(2 * u * s)}` : `${u} × ${num(c)} = ${num(u * c)}`] },
      { value: along ? 2 * u : u, why: `That would be the full strength, as if the whole arrow pointed ${along ? "at you" : "across the line"}. At ${deg}° only a share of it does.`, mistake: "one-part-only", work: [along ? `2 × ${u} = ${2 * u}` : `All ${u} microtesla`] },
    ],
    typed: { unit: "microtesla", hint: along ? "Which part of the loop's arrow points along the line to you? And for that part, are you on the axis or beside it?" : "Which part of the loop's arrow points across the line to you? And for that part, are you on the axis or beside it?" },
    solution: [`Split the arrow of the loop: cos ${deg}° = ${num(c)} of it points along the line to you, sin ${deg}° = ${num(s)} across it.`, along ? `For the part along the line you are on the axis, and there the field is twice as strong as beside: 2 × ${u} = ${2 * u}.` : `For the part across the line you are beside the loop, and there the field is the ${u} microtesla.`, `${along ? 2 * u : u} × ${num(along ? c : s)} = ${num(v)} microtesla.`],
    sense: along ? `At 0° it would be all of ${2 * u}, and at 90° nothing.` : `At 0° it would be nothing, and at 90° all of ${u}.`,
    proof: () => trueParts(u, deg)[along ? 0 : 1],
  });
}

function angleWhole(r: Random): Made | null {
  const deg = r.pick(ANGLES), c = Math.cos(deg * RAD), s = Math.sin(deg * RAD), planet = r.chance(0.6);
  const [name, u, , top] = planet ? r.pick(PLANETS) : (["", r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 25]), "", "the ground"] as const), a = 2 * u * c, b = u * s, B = Math.hypot(a, b);
  const thing = r.pick(["a small coil", "a small bar magnet", "a tiny loop of current"]);
  return either(r, {
    question: planet ? `At the magnetic equator ${name} has a field of ${u} microtesla ${onTop(top)}. Treat it as a small loop in the center. How strong is the whole field ${onTop(top)} where the angle to the magnetic axis is ${deg}°?` : `At 30 cm straight beside ${thing} the field is ${u} microtesla. How strong is the whole field at 30 cm from it in a direction ${deg}° away from its axis?`,
    right: { value: B, why: `Along the line: 2 × ${u} × ${num(c)} = ${num(a)}. Across it: ${u} × ${num(s)} = ${num(b)}. At a right angle that makes √(${num(a)}² + ${num(b)}²) = ${num(B)} microtesla.` },
    wrong: [
      { value: a + b, why: "You added the two parts plainly. They stand at a right angle, so it takes Pythagoras.", mistake: "arrows-as-numbers", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`] },
      { value: u, why: `Without the 2 for the part along the line, you get ${u} at every angle. But on the axis the field is twice as strong as beside the loop.`, mistake: "which-place", work: [`√((${u} × ${num(c)})² + (${u} × ${num(s)})²) = ${num(u)}`] },
      { value: a, why: "That is only the part along the line to you. There is another part across it.", mistake: "one-part-only", work: [`2 × ${u} × ${num(c)} = ${num(a)}`] },
      { value: Math.hypot(2 * u * s, u * c), why: "The sine and the cosine changed places. The cosine belongs to the part along the line, for at 0° the whole arrow points along it.", mistake: "which-place", work: [`2 × ${u} × ${num(s)} = ${num(2 * u * s)}, and ${u} × ${num(c)} = ${num(u * c)}`, `√(${num(2 * u * s)}² + ${num(u * c)}²) = ${num(Math.hypot(2 * u * s, u * c))}`] },
      { value: 2 * u, why: "That is the value on the axis, the largest there is at this distance. You are off to the side of it.", mistake: "which-place", work: [`2 × ${u} = ${num(2 * u)}`] },
    ],
    typed: { unit: "microtesla", hint: "Two parts: 2 u cos θ along the line and u sin θ across it, where u is the field beside the loop at this distance." },
    solution: [`Beside the loop at this distance the field is ${u} microtesla. Call it u.`, `Part along the line to you: 2 u cos θ = 2 × ${u} × ${num(c)} = ${num(a)}.`, `Part across it: u sin θ = ${u} × ${num(s)} = ${num(b)}.`, `They stand at a right angle: ${num(a)}² + ${num(b)}² = ${num(B * B)}, and the root is ${num(B)} microtesla.`],
    sense: `It must lie between ${u}, the value beside the loop, and ${num(2 * u)}, the value on the axis. It does.`,
    proof: () => Math.hypot(...trueParts(u, deg)),
  });
}

function angleStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const deg = r.pick([20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75]), t = Math.tan(deg * RAD), dip = Math.atan(2 / t) / RAD, who = r.pick(PEOPLE);
    return either(r, {
      question: `${who} stands where the angle to the Earth's magnetic axis is ${deg}°, and holds a needle that is free to tip up and down. Treat the Earth as a small loop. How many degrees below the horizon does the needle dip?`,
      right: { value: dip, why: `Into the ground goes 2 u cos ${deg}°, along the ground u sin ${deg}°. The tangent of the dip is the one over the other, 2 / tan ${deg}° = ${num(2 / t)}, which is ${num(dip)}°.` },
      wrong: [
        { value: 90 - deg, why: "The 2 is missing. For the part that points into the ground you are on the axis of the loop, and there it is twice as strong.", mistake: "which-place", work: [`cos ${deg}° / sin ${deg}° = ${num(1 / t)}`, `The angle with this tangent is ${num(90 - deg)}°`] },
        { value: Math.atan(t / 2) / RAD, why: "The fraction is upside down. This is how far the needle is from pointing straight down. The dip counts from the horizon.", mistake: "upside-down", work: [`tan ${deg}° / 2 = ${num(t / 2)}`, `The angle with this tangent is ${num(Math.atan(t / 2) / RAD)}°`] },
        { value: deg, why: "That is the angle of the place, not of the needle. The needle follows the field, and the field has its own slant.", mistake: "stopped-early", work: [`θ = ${deg}°`] },
      ],
      typed: { unit: "°", hint: "Find both parts of the field, into the ground and along it. Any strength will do, for only their ratio counts." },
      solution: ["Call the field at the magnetic equator u. It drops out in the end.", `Into the ground: 2 u cos ${deg}° = ${num(2 * Math.cos(deg * RAD))} u. Along the ground: u sin ${deg}° = ${num(Math.sin(deg * RAD))} u.`, `The needle takes the direction of the whole field. The tangent of its dip is ${num(2 * Math.cos(deg * RAD))} / ${num(Math.sin(deg * RAD))} = ${num(2 / t)}.`, `The angle with this tangent is ${num(dip)}°.`],
      sense: "At the equator, 90° from the axis, it would lie flat, and at the pole it would stand upright. In between it dips more steeply than most people guess.",
      proof: () => { const [a, b] = trueParts(1, deg); return Math.atan2(a, b) / RAD; },
    }, 0.35, (v) => `${num(v)}°`);
  }
  if (kind === 1) {
    const deg = r.pick([30, 35, 40, 45, 50, 55, 60, 65, 70]), dip = round(Math.atan(2 / Math.tan(deg * RAD)) / RAD, 3), tan = Math.tan(dip * RAD), found = round(Math.atan(2 / tan) / RAD, 3), asKm = r.chance(0.4), f = asKm ? 111 : 1;
    const rock = r.pick(["A lava flow", "An old layer of basalt", "A lava field"]), place = r.pick(["India", "Scotland", "Australia", "Oregon", "Iceland", "South Africa"]);
    return either(r, {
      question: `${rock} in ${place} froze long ago, and its tiny iron grains still point along the Earth's field of that time. They dip ${num(dip)}° below the horizontal. ${asKm ? "How many kilometers from the magnetic pole did the rock lie when it froze? One degree on the globe is 111 km." : "How many degrees from the magnetic pole did the rock lie when it froze?"}`,
      right: { value: found * f, why: `The tangent of the dip is 2 / tan θ. So tan θ = 2 / tan ${num(dip)}° = ${num(2 / tan)}, and θ = ${num(found)}°.${asKm ? ` Times 111 that is ${num(found * 111)} km.` : ""}` },
      wrong: [
        { value: (90 - dip) * f, why: "You took the dip for the distance to the equator. That would be right only if the field were as strong over the pole as at the equator. It is twice as strong there.", mistake: "which-place", work: [`90° − ${num(dip)}° = ${num(90 - dip)}°`, ...(asKm ? [`${num(90 - dip)} × 111 = ${num((90 - dip) * 111)} km`] : [])] },
        { value: (90 - found) * f, why: "That is the distance to the magnetic equator. The angle θ counts from the axis, so from the pole.", mistake: "stopped-early", work: [`tan ${num(dip)}° / 2 = ${num(tan / 2)}`, `The angle with this tangent is ${num(90 - found)}°${asKm ? `, or ${num((90 - found) * 111)} km` : ""}`] },
        { value: dip * f, why: "That is the slant of the grains, not the place. At the pole they stand upright, and the distance to the pole is zero there.", mistake: "stopped-early", work: [asKm ? `${num(dip)} × 111 = ${num(dip * 111)} km` : `θ = ${num(dip)}°`] },
      ],
      typed: { unit: asKm ? "km" : "°", hint: "Into the ground: 2 u cos θ. Along the ground: u sin θ. Their ratio is the tangent of the dip. Which θ gives this one?" },
      solution: ["At an angle θ from the axis the field has the parts 2 u cos θ into the ground and u sin θ along it.", "So the tangent of the dip is 2 cos θ / sin θ = 2 / tan θ.", `Here tan ${num(dip)}° = ${num(tan)}, so tan θ = 2 / ${num(tan)} = ${num(2 / tan)}.`, `The angle with this tangent is ${num(found)}°.${asKm ? ` At 111 km for each degree, that is ${num(found * 111)} km.` : ""}`],
      sense: "Measured in this way, many rocks turn out to have traveled thousands of kilometers. It was one of the strongest proofs that continents drift.",
      proof: () => f * solve((q) => { const [a, b] = trueParts(1, q); return Math.atan2(a, b) / RAD - dip; }, 1, 89),
    }, 0.3, (v) => (asKm ? `${num(v)} km` : `${num(v)}°`));
  }
  const [p, q, h] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15]] as const), f = r.pick([2, 3, 4, 5]), x = p * f, z = q * f, d = h * f, mu = r.pick([0.05, 0.1, 0.2, 0.3, 0.5, 0.8]), u = ((mu * 1e-7) / (d / 100) ** 3) * 1e6, a = (2 * u * q) / h, b = (u * p) / h, B = Math.hypot(a, b);
  if (d < 15 || d > 70 || B < 0.1) return null;
  return either(r, {
    question: `A small flat coil with a magnetic moment of ${mu} A·m² lies on the table. You measure at a point ${z} cm higher than the coil and ${x} cm to the side. How strong is the whole field of the coil there?`,
    right: { value: B, why: `The point is ${d} cm away, with cos θ = ${q}/${h} and sin θ = ${p}/${h}. The parts are ${num(a)} and ${num(b)} microtesla, and together √(${num(a)}² + ${num(b)}²) = ${num(B)}.` },
    wrong: [
      { value: a + b, why: "You added the two parts plainly. They stand at a right angle.", mistake: "arrows-as-numbers", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`] },
      { value: 2 * u, why: "You took the rule for the axis. The point is off to the side, so only a share of the arrow points at it.", mistake: "which-place", work: [`2 × ${mu} × 10⁻⁷ / ${d / 100}³ = ${num(2 * u * 1e-6)} T`] },
      { value: ((2 * mu * 1e-7) / (z / 100) ** 3) * 1e6, why: `You used the height of ${z} cm as the distance. The straight line to the point is ${d} cm long.`, mistake: "one-part-only", work: [`2 × ${mu} × 10⁻⁷ / ${z / 100}³ = ${num((2 * mu * 1e-7) / (z / 100) ** 3)} T`] },
      { value: Math.hypot(2 * u * p, u * q) / h, why: "The two shares changed places. The axis points up, so the share along the line takes the height on top.", mistake: "which-place", work: [`2 × ${num(u)} × ${p}/${h} = ${num((2 * u * p) / h)}, and ${num(u)} × ${q}/${h} = ${num((u * q) / h)}`] },
    ],
    typed: { unit: "microtesla", hint: "How long is the line from the coil to the point? What are cos θ and sin θ in this triangle?" },
    solution: [`The line to the point is √(${x}² + ${z}²) = ${d} cm long. The axis points straight up, so cos θ = ${z}/${d} = ${num(q / h)} and sin θ = ${x}/${d} = ${num(p / h)}.`, `At this distance the field beside the coil would be u = ${mu} × 10⁻⁷ / ${d / 100}³ = ${num(u * 1e-6)} T, or ${num(u)} microtesla.`, `Along the line: 2 × ${num(u)} × ${num(q / h)} = ${num(a)}. Across it: ${num(u)} × ${num(p / h)} = ${num(b)}.`, `With Pythagoras: √(${num(a)}² + ${num(b)}²) = ${num(B)} microtesla.`],
    sense: `It lies between u = ${num(u)} and 2 u = ${num(2 * u)}, as every direction must.`,
    proof: () => { const [bx, , bz] = tinyRing(mu, x / 100, z / 100); return Math.hypot(bx, bz) * 1e6; },
  });
}

/* ---------- 7. A magnet is made of loops ---------- */

const loopsStories: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const n = r.pick([2, 3, 4, 5]), thing = r.pick(["A long bar magnet", "A magnetized knitting needle", "A long rod of magnetized steel"]);
      return {
        question: `${thing} is cut across into ${n} pieces. How many ends that act as a north pole do the pieces have in all?`,
        right: [num(n), "Each piece is a whole magnet, with a north end and a south end of its own."],
        wrong: [["One, the old north end", "The old end is only the place where the row of loops stopped. After the cut every piece has such a place.", "pole-stuff"], ["None, for the magnet is destroyed", "The tiny loops inside still point the same way. Cutting does not disturb them much.", "pole-stuff"], [num(2 * n), "Each piece has two ends, but only one of them is a north pole. The other is a south pole.", "one-part-only"]],
        solution: ["A magnet is a row of tiny loops that all point the same way.", "Every piece is still such a row, only shorter.", `So each of the ${n} pieces has one north end and one south end. That makes ${n} north ends.`],
        sense: "In a magnetized needle you can go on breaking until you have no tool small enough. It never stops.",
        because: "Put the pieces together again. Each north end meets a south end, and there the two undo each other. That is how it was before the cut: one end left at each side.",
      };
    },
    {
      question: "In a block of iron all the tiny loops point the same way, side by side. Where do their currents not cancel?",
      right: ["Only around the outer skin", "Inside, every loop has a neighbor whose current runs the opposite way along the edge they share."],
      wrong: [["Only at the two ends, where the poles are", "Along the ends the loops lie flat side by side, and there too neighbors cancel. What is left runs around the sides.", "pole-stuff"], ["Nowhere: they all cancel", "At the outer edge a loop has no neighbor. There its current is left over.", "one-part-only"], ["Everywhere: they all add up", "Look at the edge that two neighbors share. The one runs up it while the other runs down it.", "lost-direction"]],
      solution: ["Draw a floor of square tiles, and on each tile an arrow that runs around its rim, all in the same sense.", "On every line between two tiles, two arrows run opposite ways and cancel.", "Only the outer rim of the floor has arrows without a partner. They make one large current around the block."],
      sense: "That is why a bar magnet and a coil of the same size have the same field outside.",
      because: "The number of tiles does not matter for this. Take two tiles and draw it: the shared side cancels, and what is left runs around both.",
    },
    (r) => {
      const [what, why] = r.pick([["You heat a steel magnet until it glows, and let it cool", "The heat shakes the tiny loops, and they end up pointing in all directions."], ["You hit a steel magnet hard with a hammer many times", "The shaking lets the tiny loops turn, and many of them lose their common direction."]] as const);
      return {
        question: `${what}. Afterward it is a poor magnet or none at all. What has happened?`,
        right: ["Its tiny loops no longer point the same way", why],
        wrong: [["Its magnetism has leaked out of the ends", "Nothing flows out of a magnet. The iron has all its loops as before, only in disorder.", "pole-stuff"], ["Its tiny currents have run down, as in a battery", "They need no supply. They are the motion and the spin of the electrons in every atom, and those never stop.", "only-wires"]],
        solution: ["Every atom of iron is a tiny loop, before and after.", why, "Loops that point all ways cancel one another, so outside there is hardly a field left."],
        sense: "You can bring it back: lay it in a strong coil, and the loops line up again.",
        because: "If something had leaked out, the coil could not make it a magnet again without putting it back in. But the coil adds nothing to the steel, it only turns what is there.",
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["bar magnet", "magnetized steel rod"]), who = r.pick(PEOPLE);
      return {
        question: `${who} wants a north pole without a south pole, and cuts a ${thing} lengthwise, along the line from the north end to the south end. What are the two halves?`,
        right: ["Two thinner magnets, each with a north end and a south end", "Both halves still hold loops that point along the length. Each half is a stack of loops again."],
        wrong: [["One half is north, the other south", "This is not even what the paint suggests: the cut runs from north to south, so each half has a bit of both ends.", "pole-stuff"], ["Two pieces without poles, because the loops were cut open", "The loops are as small as atoms. A saw goes between them, not through all of them.", "pole-stuff"]],
        solution: ["The loops inside point along the length of the magnet.", "Each half still has all its loops in this direction, and a current around its own skin.", "So each is a magnet of the same length, only thinner."],
        sense: "On the fresh faces the skin currents of the two halves run opposite ways. That is why they cancelled while the halves were one.",
        because: "The outflow of B from any closed surface is zero. A box around a lone north pole would have only outflow. No cut can make that.",
      };
    },
    (r) => {
      const [now, more] = r.pick([["1.9 tesla", "The coil's current is made five times as large"], ["2 tesla", "The current in the coil is doubled"], ["1.8 tesla", "The current in the coil is made ten times as large"]] as const);
      return {
        question: `An iron core in a coil already gives about ${now}. ${more}. Why does the field hardly grow?`,
        right: ["Nearly all tiny loops of the iron are lined up already", "The iron can give no more than all its loops together. From here on only the small field of the coil itself grows."],
        wrong: [["The current goes around the iron and no longer through it", "It never went through the iron. The coil only turns the iron's own loops into line.", "only-wires"], ["The iron has used up its magnetism", "Nothing is used up. All loops are at work, and that is the reason why no more can join.", "pole-stuff"], ["The field goes with the root of the current", "For the coil alone it goes with the current itself. The bend comes from the iron, which is full.", "wrong-power"]],
        solution: ["In the iron most of the field comes from its own tiny loops, not from the coil.", "The coil's part is to line them up. Once all of them point along, the iron has no more to give.", "That happens at about 2 tesla. Beyond it you gain only what the coil itself adds."],
        sense: "This is why the strongest magnets do without iron and use superconducting wire.",
        because: "Think of a hall full of people turning to face the stage. Shout louder, and the last few turn too. After that, louder does nothing.",
      };
    },
    (r) => {
      const thing = r.pick(["an iron nail", "a paper clip", "a steel screw"]);
      return {
        question: `Hold a magnet near ${thing} that is not a magnet itself. It is pulled in, whichever end of the magnet you use. Why?`,
        right: ["It is made into a magnet, with the opposite pole near", "The magnet lines up the tiny loops inside it. Near a north end the loops turn so that a south end faces it, and near a south end the other way around."],
        wrong: [["Iron is full of the opposite pole", "Then one end of the magnet would push it away. Both ends pull.", "pole-stuff"], ["The magnet pulls on everything that is made of metal", "Try it with aluminum foil or a copper pipe. It takes loops that can line up together, as in iron.", "one-part-only"]],
        solution: ["Iron has tiny loops in groups, but in an ordinary nail the groups point all ways and cancel.", "In the field of the magnet they turn into line with it.", "Then the piece of iron is itself a magnet, turned so that it is drawn in. Turn the magnet around, and the loops turn around too."],
        sense: "Hang one clip on the magnet, and a second one clings to the first. Take the magnet away, and most of it is over.",
        because: "The push between two magnets can go both ways. Here it never does, so the iron must take its direction from the magnet and not have one of its own.",
      };
    },
    (r) => {
      const years = r.pick([2, 5, 10]);
      return {
        question: `A hospital scanner runs on a coil of superconducting wire. Its current was started ${years} years ago, and the power supply has been unplugged since then. Why does the field not die away?`,
        right: ["The wire has no resistance, so the current goes on", "Nothing takes energy from it, and a steady field needs none to go on. In copper only the heat of the wire has to be paid for."],
        wrong: [["The magnet draws its power from the cooling machine", "The cooling only keeps the wire cold enough. It puts nothing into the current.", "one-part-only"], ["The coil has turned into a permanent magnet of iron", "There may be no iron in it at all. The current itself goes on around.", "pole-stuff"]],
        solution: ["In a copper coil the power supply pays only for the heat in the wire. None of it goes into keeping up the field.", "Without resistance there is no heat, so there is nothing to pay.", "The current goes around in a closed loop and keeps on doing so, and the field with it."],
        sense: "The electrons in every iron atom do the same, without any cooling, for billions of years.",
        because: "The energy of the field is there and stays there. If the field got weaker by itself, this energy would have to go somewhere, and nothing in a cold wire can take it.",
      };
    },
  ],
  3: [
    (r) => {
      const B = r.pick([0.4, 0.8, 1, 1.2, 1.4]), len = r.pick([1, 2, 5]), per = B / K / 100, total = per * len;
      return {
        question: `A long magnet has a field of ${num(B)} T inside. Its tiny loops act like one current around its skin. How many amperes would you have to send around each ${len === 1 ? "centimeter" : `${len} cm`} of an empty tube to get the same field?`,
        right: [`About ${num(total, 2)} amperes`, `In a coil B = n I/(ε₀ c²). So the current around each meter is ${num(B)} / 0.000001257 = ${num(B / K, 2)} amperes.`],
        wrong: [[`About ${num(B / K, 2)} amperes`, "That is the current around a whole meter of the magnet.", "raw-number", [`${num(B)} / 0.000001257 = ${num(B / K, 2)}`]], ["None: a magnet has no current in it", "No current in a wire. But its electrons go around and spin, and from outside that acts like a current around the skin.", "only-wires"], [`About ${num(total / 1000, 2)} amperes`, "Three powers of ten got lost on the way. Go through the millionths once more.", "raw-number", [`${num(B)} / 0.001257 = ${num(B / K / 1000, 2)} on a meter`]]],
        solution: ["The loops inside cancel, and a current around the skin is left. That is a long coil.", `n I stands for the current around each meter: n I = B × ε₀ c² = ${num(B)} / 0.000001257 = ${num(B / K, 2)} amperes.`, `On ${len} cm that is ${num(B / K, 2)} × ${len / 100} = ${num(total, 2)} amperes.`],
        sense: "No copper tube could carry that without melting. The atoms do it without any effort and without any heat.",
        because: "Try it backward with one turn of wire on each centimeter: 10,000 amperes in it would make 1.257 × 100 × 10,000 millionths, which is 1.26 T.",
      };
    },
    {
      question: "A steel ring is magnetized all the way around, so that its tiny loops stand one behind the other along the ring. Outside there is no field at all. Then a thin slice is sawed out. What happens?",
      right: ["The two faces of the gap become opposite poles", "Now the row of loops has two ends, one on each side of the cut, and there is a field between them."],
      wrong: [["Nothing, for a ring without poles is not a magnet", "All its loops were lined up all the time. They had no end, and so no poles.", "pole-stuff"], ["The north half and the south half come apart", "The ring had no halves of that kind. The cut makes the poles, wherever you put it.", "pole-stuff"]],
      solution: ["In the ring each loop is followed by the next, all the way around. The field runs around inside and never comes out.", "A pole is a place where the row of loops stops. A closed ring has no such place.", "Saw out a slice, and there are two such places. The field now crosses the gap."],
      sense: "The heads that wrote on tapes and on hard disks were built like this: a ring with a tiny gap, where the field comes out.",
      because: "The outflow of B is zero everywhere. So the field that ran around in the steel cannot stop at the saw cut. It has to go on through the gap.",
    },
    (r) => {
      const thing = r.pick(["a long bar magnet", "a long rod of magnetized steel"]);
      return {
        question: `You drill a thin hole all the way through ${thing}, along its axis. How strong is the field in the hole, far from the ends?`,
        right: ["Nearly zero", "On the wall of the hole the tiny loops leave a second current, just as strong, that goes around the other way."],
        wrong: [["As strong as in the steel around it", "That would be so if only the outer skin carried a current. But the wall of the hole is an edge as well.", "one-part-only"], ["Stronger, because the lines are squeezed into the hole", "Nothing squeezes them. Work it out from the currents: the two walls oppose each other.", "pole-stuff"]],
        solution: ["The magnet acts like a current around its outer skin. Alone that would give an even field everywhere inside, also in the hole.", "But at the wall of the hole the loops lack a neighbor too. There a current is left that runs the opposite way around.", "On each meter it is as large as the outer one. So inside the hole the two fields cancel.", "In the steel between the two walls you are outside the inner coil, and there only the outer one counts."],
        sense: "Two long coils, one in the other, with opposite currents: that is the whole trick.",
        because: "Drill out nearly everything, until the magnet is a thin pipe. An empty tube with a little steel around it surely has no strong field in the middle.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} claims to have a box with a single north pole in it. Which measurement would settle it from outside?`,
        right: ["Add up B through all six sides, with minus for what goes in", "For every ordinary magnet, whatever its shape, as much goes in as comes out, and the sum is zero. A lone north pole would make it larger than zero."],
        wrong: [["Hold a compass to one side and see whether it points away", "Beside the north end of a bar magnet it does so too. You must look at all sides.", "one-part-only"], ["Weigh the box, since north stuff must weigh something", "There is no stuff of poles to weigh in any known magnet. What tells is the field all around.", "pole-stuff"], ["Add up B once around the box, along a closed loop", "That is Ampère's law. This sum tells of a current through the loop, and not of a pole.", "rule-from-elsewhere"]],
        solution: ["A lone pole would be for B what a charge is for E: a place where lines begin.", "So count what flows out of the closed box, all sides together.", "With loops inside, every line that comes out goes in again somewhere, and the sum is zero. With a lone pole it could not be zero."],
        sense: "People have sent moon rocks, iron ore and sea water through coils to look for such poles. Nobody has found one.",
        because: "The other three laws would not even mind much. Only ∇·B = 0 forbids it, and this sum over all sides is exactly that law for the box.",
      };
    },
  ],
};

/* ---------- 8. Add up the steps of the wire ---------- */

/** What one closed round turn gives in its middle, in microtesla, and a long straight wire at the same distance. */
const ringMid = (I: number, a: number) => ((K * I) / (2 * a)) * 1e6, wireAt = (I: number, a: number) => ((K * I) / (2 * PI * a)) * 1e6;

function stepOnce(r: Random): Made | null {
  if (r.chance(0.55)) {
    const wide = r.chance(0.3), rad = r.pick([2, 3, 4, 5, 8, 10, 12, 15, 20, 25]), N = r.pick([1, 1, 5, 10, 20, 50]), I = r.pick([0.5, 1, 2, 3, 4, 5, 10, 15, 20]), a = rad / 100, B = N * ringMid(I, a);
    if (B > 5000 || N * I < 1) return null;
    const say = N === 1 ? `1.257 × ${I} / (2 × ${a})` : `${N} × 1.257 × ${I} / (2 × ${a})`;
    return either(r, {
      question: `${N === 1 ? "A single round loop of wire" : `A flat round coil of ${N} turns`} has a ${wide ? `diameter of ${2 * rad}` : `radius of ${rad}`} cm and carries ${amps(I)}. How strong is the field at its center?`,
      right: { value: B, why: `In the middle of a ring B = I/(2 ε₀ c² a)${N > 1 ? ` for each turn` : ""}: ${say} = ${num(B)} microtesla.` },
      wrong: [
        { value: B / PI, why: "That is the rule for a long straight wire. In the ring every step is as close as this, and all of them help.", mistake: "rule-from-elsewhere", work: [`${N === 1 ? "" : `${N} × `}1.257 × ${I} / (2π × ${a}) = ${num(B / PI)}`] },
        ...(N > 1 ? [{ value: B / N, why: `That is one turn. All ${N} go around the same center.`, mistake: "one-part-only", work: [`1.257 × ${I} / (2 × ${a}) = ${num(B / N)}`] }] : []),
        wide ? { value: B / 2, why: `You used the diameter. The formula wants the radius, ${rad} cm.`, mistake: "raw-number", work: [`${N === 1 ? "" : `${N} × `}1.257 × ${I} / (2 × ${(2 * rad) / 100}) = ${num(B / 2)}`] } : { value: 2 * B, why: "The 2 below the line got lost: B = I/(2 ε₀ c² a).", mistake: "upside-down", work: [`${N === 1 ? "" : `${N} × `}1.257 × ${I} / ${a} = ${num(2 * B)}`] },
        { value: B / a, why: "You divided by the square of the radius. One step fades with the square, but a wider ring also has more steps.", mistake: "wrong-power", work: [`${N === 1 ? "" : `${N} × `}1.257 × ${I} / (2 × ${a}²) = ${num(B / a)}`] },
      ],
      typed: { unit: "microtesla", hint: "All steps of the ring are equally far from the center, and all push the same way. 1/(ε₀ c²) is 1.257 microtesla-meters for each ampere." },
      solution: [`Each step s of the wire gives I s/(4π ε₀ c² a²), for it is at a right angle to the line to the center.`, "All push the same way, and all steps together make 2π a. So one turn gives B = I/(2 ε₀ c² a).", ...(N > 1 ? [`${N} turns give ${N} times that.`] : []), `B = ${say} = ${num(B)} microtesla.`],
      sense: byEarth(B),
      proof: () => N * bySteps(arc(a), I, [0, 0, 0])[2] * 1e6,
    });
  }
  const s = r.pick([1, 2, 5]), I = r.pick([5, 10, 20, 40, 50, 100]), d = r.pick([10, 20, 25, 30, 40, 50]), deg = r.pick([90, 90, 30, 45, 60]), m = d / 100, sin = Math.sin(deg * RAD), B = ((K4 * I * (s / 100) * sin) / (m * m)) * 1e9;
  if (d < 6 * s || B < 5) return null;
  return either(r, {
    question: `A step of wire ${s} cm long carries ${I} amperes. It is a part of a large circuit. You are ${d} cm away from it, and the line to you makes ${deg === 90 ? "a right angle" : `an angle of ${deg}°`} with the wire. What does this one step add to B at your place?`,
    right: { value: B, why: `B = I s sin θ/(4π ε₀ c² r²) = 10⁻⁷ × ${I} × ${s / 100}${deg === 90 ? "" : ` × ${num(sin)}`} / ${m}² = ${num(B)} billionths of a tesla.` },
    wrong: [
      { value: B * m, why: "You divided by the distance. That is the rule for A. One step's B fades with the square.", mistake: "a-is-not-b", work: [`10⁻⁷ × ${I} × ${s / 100}${deg === 90 ? "" : ` × ${num(sin)}`} / ${m} = ${num(B * m * 1e-9)} T`] },
      ...(deg === 90 ? [] : [{ value: B / sin, why: "You left the angle out. For A it does not matter, but for B only the part of the step across the line counts.", mistake: "a-is-not-b", work: [`10⁻⁷ × ${I} × ${s / 100} / ${m}² = ${num((B / sin) * 1e-9)} T`] }]),
      { value: B * 100, why: `The step is ${s} cm long. In meters that is ${s / 100}.`, mistake: "raw-number", work: [`10⁻⁷ × ${I} × ${s}${deg === 90 ? "" : ` × ${num(sin)}`} / ${m}² = ${num(B * 1e-7)} T`] },
      { value: (B * m * m) / (s / 100), why: "The distance and the length of the step are missing. A long step close by gives more than a short one far away.", mistake: "one-part-only", work: [`10⁻⁷ × ${I}${deg === 90 ? "" : ` × ${num(sin)}`} = ${num(((B * m * m) / (s / 100)) * 1e-9)} T`] },
    ],
    typed: { unit: "billionths of a tesla", hint: "The law of Biot and Savart: I s sin θ/(4π ε₀ c² r²), with 1/(4π ε₀ c²) = 10⁻⁷." },
    solution: ["One step adds B = I s sin θ/(4π ε₀ c² r²), and 1/(4π ε₀ c²) = 10⁻⁷.", deg === 90 ? "At a right angle the whole step lies across the line to you, so sin θ = 1." : `Only the part of the step across the line to you counts: sin ${deg}° = ${num(sin)}.`, `In meters: 10⁻⁷ × ${I} × ${s / 100}${deg === 90 ? "" : ` × ${num(sin)}`} / ${m}² = ${num(B * 1e-9)} T, or ${num(B)} billionths of a tesla.`],
    sense: "Alone this number cannot be measured, because a step of current cannot exist without the rest of its circuit. It is a term in a sum.",
    // Another way: B is the curl of what the step adds to A. Find that by looking a hair to the side.
    proof: () => { const len = s / 100, px = m * Math.cos(deg * RAD), py = m * sin, A = (x: number, y: number) => (K4 * I * len) / Math.hypot(x, y), h = m * 1e-4; return (-(A(px, py + h) - A(px, py - h)) / (2 * h)) * 1e9; },
  });
}

/** The same list, begun at another place. */
const shift = <T>(list: T[], from: number): T[] => [...list.slice(from), ...list.slice(0, from)];
const SHARES = [[0.5, "half of a circle", "1/2"], [0.25, "a quarter of a circle", "1/4"], [0.75, "three quarters of a circle", "3/4"], [1 / 3, "a third of a circle", "1/3"], [1 / 6, "a sixth of a circle", "1/6"], [2 / 3, "two thirds of a circle", "2/3"]] as const;
function stepArc(r: Random): Made | null {
  const [f, words, frac] = r.pick(SHARES), rad = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), I = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), a = rad / 100, full = ringMid(I, a), B = f * full;
  if (r.chance(0.3)) {
    const N = r.pick([1, 10, 20, 50, 100]), want = r.pick([50, 100, 200, 250, 500, 1000]), need = (want * 2 * a) / (1.257 * N);
    if (need < 0.2 || need > 40) return null;
    return either(r, {
      question: `${N === 1 ? "A single round loop of wire" : `A flat round coil of ${N} turns`} has a radius of ${rad} cm. Which current gives ${num(want)} microtesla at its center?`,
      right: { value: need, why: `One ampere gives ${N === 1 ? "" : `${N} × `}1.257 / (2 × ${a}) = ${num((1.257 * N) / (2 * a))} microtesla, and ${num(want)} / ${num((1.257 * N) / (2 * a))} = ${num(need)}.` },
      wrong: [
        { value: need * PI, why: "You used the rule for a long straight wire. A ring gives about 3 times as much with the same current.", mistake: "rule-from-elsewhere", work: [`${num(want)} × 2π × ${a} / ${N === 1 ? "1.257" : `(1.257 × ${N})`} = ${num(need * PI)}`] },
        { value: (1.257 * N) / (2 * a), why: "That is the field that one ampere gives. How many amperes do you need?", mistake: "stopped-early", work: [`${N === 1 ? "" : `${N} × `}1.257 / (2 × ${a}) = ${num((1.257 * N) / (2 * a))}`] },
        { value: need / 2, why: "The 2 below the line got lost: B = I/(2 ε₀ c² a).", mistake: "upside-down", work: [`${num(want)} × ${a} / ${N === 1 ? "1.257" : `(1.257 × ${N})`} = ${num(need / 2)}`] },
        ...(N > 1 ? [{ value: need * N, why: `You counted one turn. All ${N} help, so each needs less current.`, mistake: "one-part-only", work: [`${num(want)} × 2 × ${a} / 1.257 = ${num(need * N)}`] }] : []),
      ],
      typed: { unit: "amperes", hint: "How many microtesla does one ampere give at the center?" },
      solution: ["In the middle of a ring each turn gives B = I/(2 ε₀ c² a).", `So one ampere gives ${N === 1 ? "" : `${N} × `}1.257 / (2 × ${a}) = ${num((1.257 * N) / (2 * a))} microtesla.`, `You want ${num(want)}, so you need ${num(want)} / ${num((1.257 * N) / (2 * a))} = ${num(need)} amperes.`],
      sense: N === 1 ? "A single turn takes a strong current. That is why coils have many." : "With so many turns, a small power supply will do.",
      proof: () => solve((i) => N * bySteps(arc(a), i, [0, 0, 0], 200)[2] * 1e6 - want, 0, 500),
    });
  }
  return either(r, {
    question: `A wire comes straight toward a point P. ${rad} cm before it, the wire turns aside, runs along ${words} around P, and then leaves straight away from P. It carries ${I} amperes. How strong is the field at P?`,
    right: { value: B, why: `The straight parts point at P and add nothing. The bent part is ${frac} of a ring, and a whole ring gives ${num(full)} microtesla. So it is ${num(B)}.` },
    wrong: shift([
      { value: full, why: `That is a whole ring. Only ${words} is there.`, mistake: "one-part-only", work: [`1.257 × ${I} / (2 × ${a}) = ${num(full)}`] },
      { value: B + wireAt(I, a), why: "You gave the straight parts a field of their own at P. They point right at it, so sin θ is zero. They add to A there, but not to B.", mistake: "a-is-not-b", work: [`${num(B)} + 1.257 × ${I} / (2π × ${a}) = ${num(B + wireAt(I, a))}`] },
      { value: B / PI, why: "That is a share of the rule for a straight wire. In a ring all steps are equally close.", mistake: "rule-from-elsewhere", work: [`${frac} × 1.257 × ${I} / (2π × ${a}) = ${num(B / PI)}`] },
      { value: B * 2, why: "The 2 below the line got lost: a ring gives I/(2 ε₀ c² a).", mistake: "upside-down", work: [`${frac} × 1.257 × ${I} / ${a} = ${num(2 * B)}`] },
      { value: B / 2, why: `You put in ${2 * rad} cm, the whole width of the circle. The formula wants the radius, ${rad} cm.`, mistake: "raw-number", work: [`${frac} × 1.257 × ${I} / (2 × ${num(2 * a)}) = ${num(B / 2)}`] },
    ], r.chance(0.5) ? 2 : 0),
    typed: { unit: "microtesla", hint: "Go along the wire step by step. Which steps have an angle to the line to P, and which point straight at it?" },
    solution: ["Take the wire in three parts.", "The two straight parts lie on a line through P. Seen from P each step points right at you or away, so sin θ = 0 and it adds nothing to B.", `On the bent part every step is ${rad} cm away and at a right angle to the line to P. A whole ring would give 1.257 × ${I} / (2 × ${a}) = ${num(full)} microtesla.`, `Here the wire runs along ${words}: ${num(full)} × ${frac} = ${num(B)} microtesla.`],
    sense: "Adding up steps lets you take a wire apart and look at each piece alone. No circle for Ampère's law would help here.",
    proof: () => { const bend = bySteps(arc(a, 0, f), I, [0, 0, 0], 300)[2], way = 2 * PI * f, inn = bySteps((t) => [a * (40 - 39 * t), 0, 0], I, [0, 0, 0], 300)[2], out = bySteps((t) => [a * (1 + 39 * t) * Math.cos(way), a * (1 + 39 * t) * Math.sin(way), 0], I, [0, 0, 0], 300)[2]; return (bend + inn + out) * 1e6; },
  });
}

function stepStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [p, q, h] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [9, 12, 15], [12, 9, 15], [12, 5, 13], [15, 8, 17], [8, 15, 17]] as const), N = r.pick([1, 10, 20, 50, 100]), I = r.pick([1, 2, 3, 5, 10, 20]), a = p / 100, d = h / 100, B = ((N * K * I * a * a) / (2 * d ** 3)) * 1e6;
    if (B < 5 || B > 5000) return null;
    const pre = `${N === 1 ? "" : `${N} × `}1.257 × ${I}`;
    return either(r, {
      question: `A flat round ${N === 1 ? "loop" : `coil of ${N} turns`} with a radius of ${p} cm carries ${amps(I)}. How strong is the field on its axis, ${q} cm above the center?`,
      right: { value: B, why: `Every step is √(${p}² + ${q}²) = ${h} cm away. The share of its push along the axis is ${p}/${h}. So B = ${pre} × ${a}² / (2 × ${d}³) = ${num(B)} microtesla.` },
      wrong: [
        { value: B * (h / p), why: `You added the full push of every step. But each push leans outward, and only the share ${p}/${h} of it points along the axis. The rest cancels around the ring.`, mistake: "arrows-as-numbers", work: [`${pre} × ${a} / (2 × ${d}²) = ${num(B * (h / p))}`] },
        { value: N * ringMid(I, a), why: `That is the field at the center. Up here every step is ${h} cm away and pushes at a slant.`, mistake: "one-part-only", work: [`${pre} / (2 × ${a}) = ${num(N * ringMid(I, a))}`] },
        { value: ((N * K * I * a * a) / (2 * (q / 100) ** 3)) * 1e6, why: `That is the rule for far away, with the height ${q} cm as the distance. You are too close for it: the wire itself is ${h} cm from you.`, mistake: "rule-from-elsewhere", work: [`${pre} × ${a}² / (2 × ${q / 100}³) = ${num(((N * K * I * a * a) / (2 * (q / 100) ** 3)) * 1e6)}`] },
      ],
      typed: { unit: "microtesla", hint: "How far is each step from the point? And which share of its push points along the axis?" },
      solution: [`From each step of the ring to the point it is √(${p}² + ${q}²) = ${h} cm, at a right angle to the step. So a step s gives I s/(4π ε₀ c² d²), with d = ${d} m.`, `Its push stands at a right angle to the slanted line, so it leans outward. The share along the axis is ${p}/${h}, and what leans cancels with the opposite step.`, `All steps together make 2π a, so B = I a²/(2 ε₀ c² d³) for each turn.`, `B = ${pre} × ${a}² / (2 × ${d}³) = ${num(B)} microtesla.`],
      sense: `At the center it is ${num(N * ringMid(I, a))}. Up here it must be less, for the steps are farther away and push at a slant.`,
      proof: () => N * bySteps(arc(a), I, [0, 0, q / 100])[2] * 1e6,
    });
  }
  if (kind === 1) {
    const [r1, r2] = r.pick([[2, 4], [2, 6], [3, 6], [4, 8], [5, 10], [4, 10], [5, 20], [3, 12], [6, 10], [4, 12]] as const), I = r.pick([2, 4, 5, 6, 8, 10, 15, 20]), same = r.chance(0.45), B1 = ringMid(I, r1 / 100) / 2, B2 = ringMid(I, r2 / 100) / 2, B = same ? B1 + B2 : B1 - B2;
    return either(r, {
      question: `A wire carries ${I} amperes. It runs along a half circle of ${r1} cm radius around a point P, then straight out along a line through P, and then along a half circle of ${r2} cm radius around P, ${same ? "on the other side of P, so that the current goes around P the same way all the time" : "back on the same side of P, so that the current now goes around P the opposite way"}. A straight piece on the same line closes the circuit. How strong is the field at P?`,
      right: { value: B, why: `The straight pieces point at P and add nothing. The half circles give ${num(B1)} and ${num(B2)} microtesla, ${same ? "the same way" : "opposite ways"}: ${num(B1)} ${same ? "+" : "−"} ${num(B2)} = ${num(B)}.` },
      wrong: [
        { value: same ? B1 - B2 : B1 + B2, why: same ? "You took one from the other. The current goes around P in the same sense on both half circles." : "You added them. On the outer half circle the current comes back, so it goes around P the other way.", mistake: "lost-direction", work: [`${num(B1)} ${same ? "−" : "+"} ${num(B2)} = ${num(same ? B1 - B2 : B1 + B2)}`] },
        { value: 2 * B, why: "You took both for whole rings. Each is only half of one.", mistake: "one-part-only", work: [`${num(2 * B1)} ${same ? "+" : "−"} ${num(2 * B2)} = ${num(2 * B)}`] },
        { value: B1, why: `The outer half circle is missing. It is ${num(r2 / r1)} times as far, but also longer, so it still counts.`, mistake: "one-part-only", work: [`1.257 × ${I} / (4 × ${r1 / 100}) = ${num(B1)}`] },
      ],
      typed: { unit: "microtesla", hint: "Take the wire apart into four pieces. What does each give at P, and which way around does the current go?" },
      solution: ["The straight pieces lie on a line through P. They point right at it, so they add nothing.", `Inner half circle: half of 1.257 × ${I} / (2 × ${r1 / 100}), which is ${num(B1)} microtesla.`, `Outer half circle: half of 1.257 × ${I} / (2 × ${r2 / 100}), which is ${num(B2)} microtesla.`, `The current goes around P ${same ? "the same way on both, so they add up" : "opposite ways, so one is taken from the other"}: ${num(B1)} ${same ? "+" : "−"} ${num(B2)} = ${num(B)} microtesla.`],
      sense: "A half circle twice as wide gives half as much and not a quarter, because it also has twice as much wire.",
      proof: () => { const back = same ? arc(r2 / 100, 0.5, 1) : arc(r2 / 100, 0.5, 0); return (bySteps(arc(r1 / 100, 0, 0.5), I, [0, 0, 0], 300)[2] + bySteps(back, I, [0, 0, 0], 300)[2]) * 1e6; },
    });
  }
  const rad = r.pick([2, 3, 4, 5, 6, 8, 10]), I = r.pick([3, 5, 8, 10, 12, 15, 20]), help = r.chance(0.5), a = rad / 100, ring = ringMid(I, a), wire = wireAt(I, a), B = help ? ring + wire : ring - wire;
  return either(r, {
    question: `A long straight wire has a single round loop of ${rad} cm radius bent into it, all in one plane, ${help ? "like the loop of a roller coaster: the wire crosses itself at the foot of the ring" : "like the Greek letter Ω: the wire turns aside at the foot of the ring and does not cross itself"}. So the straight part runs along the edge of the ring, ${rad} cm from its center. The current is ${I} amperes. At the center the straight part and the ring push the field ${help ? "the same way" : "opposite ways"}. How strong is the field there?`,
    right: { value: B, why: `The ring gives 1.257 × ${I} / (2 × ${a}) = ${num(ring)} and the straight wire 1.257 × ${I} / (2π × ${a}) = ${num(wire)} microtesla. ${help ? "Together" : "One against the other"} that is ${num(B)}.` },
    wrong: [
      { value: help ? ring - wire : ring + wire, why: `The two push ${help ? "the same way, so they add up" : "opposite ways, so one is taken from the other"}.`, mistake: "lost-direction", work: [`${num(ring)} ${help ? "−" : "+"} ${num(wire)} = ${num(help ? ring - wire : ring + wire)}`] },
      { value: ring, why: "That is the ring alone. The straight wire passes the center at the same distance and adds its own field.", mistake: "one-part-only", work: [`1.257 × ${I} / (2 × ${a}) = ${num(ring)}`] },
      { value: help ? 2 * ring : 2 * wire, why: help ? "You gave the straight wire the field of a ring. Most of it is far from the center, so it gives about a third as much." : "You used the rule for a straight wire for the ring, too. The ring gives about 3 times as much.", mistake: "rule-from-elsewhere", work: [`2 × ${num(help ? ring : wire)} = ${num(help ? 2 * ring : 2 * wire)}`] },
      { value: wire, why: "That is the straight wire alone. The ring gives the larger part.", mistake: "one-part-only", work: [`1.257 × ${I} / (2π × ${a}) = ${num(wire)}`] },
    ],
    typed: { unit: "microtesla", hint: "Fields add. Work out the ring and the straight wire one by one, each with its own rule." },
    solution: ["Take the wire apart into a ring and a long straight wire, and add their fields.", `Ring, at its center: 1.257 × ${I} / (2 × ${a}) = ${num(ring)} microtesla.`, `Straight wire, at ${a} m: 1.257 × ${I} / (2π × ${a}) = ${num(wire)} microtesla.`, `They push ${help ? "the same way" : "opposite ways"}: ${num(ring)} ${help ? "+" : "−"} ${num(wire)} = ${num(B)} microtesla.`],
    sense: help ? "At the foot of the ring the current runs along with the straight wire. So the right hand gives the same direction for both." : "At the foot of the ring the current would run against the straight wire. So the right hand gives opposite directions.",
    // Another way: step by step along the ring, and along 400 radii of straight wire.
    proof: () => { const loop = bySteps(arc(a), I, [0, 0, 0])[2], line = bySteps((t) => { const w = (t - 0.5) * PI * 0.998; return [a * Math.tan(w), -a, 0]; }, I, [0, 0, 0])[2]; return (loop + (help ? line : -line)) * 1e6; },
  });
}

const ideas: Idea[] = [
  {
    id: "coil-field", name: "The field inside a long coil",
    spot: "A long coil is given with its turns, its length and its current, and the field inside is asked, or how it changes. Or the heat in the coil.",
    teach: [
      "Imagine a long tunnel with rings of lamps, one ring behind the other, and you stand somewhere inside. The rings close to you give most of the light, the far ones hardly any. Make the tunnel longer at its ends, and you notice nothing. Set the rings closer together, and it gets brighter. The turns of a coil light up the inside with field in the same way.",
      "So not the number of all turns counts, but how crowded they are: n, the turns on each meter. And each turn gives more if more current runs in it. That is all: B = n I/(ε₀ c²).",
      "One number to keep: with one turn on each millimeter, n is 1,000. With 1 ampere that gives 1,000 × 1.257 millionths, a good thousandth of a tesla. From there you can go anywhere by multiplying.",
      "The price is heat. Double the current and the field doubles, but there is four times as much heat, because twice as many electrons pass and each is pushed through twice as hard.",
    ],
    see: {
      demo: { plot: "solenoid" },
      guess: "This coil has 1,000 turns on each meter and carries 2 amperes. Make it shorter, from 20 cm to 10 cm. Is the field in the middle then half as strong? Guess, then move the slider and read the middle.",
      saw: "It hardly changes: from 2.46 to 2.33 millitesla, close to the 2.51 of an endless coil. The turns you took away were far from the middle. But with 3 amperes instead of 2, everything grows by half.",
    },
    plan: [
      "Find n, the turns on each meter: all turns divided by the length in meters.",
      "Multiply: 1.257 millionths × n × I. That is in tesla.",
      "Leave out the width, and the length as well once you have n.",
      "For heat take the square of the current, for the field the current itself.",
      "Compare with the Earth's 0.05 millitesla, or with a small fridge magnet of a few millitesla.",
    ],
    say: {
      ask: "Why does it not help to make a long coil wider, or longer with the same crowding?",
      points: ["The field comes mostly from the turns near you", "A longer coil adds turns that are far away", "In a wider coil each turn is farther off, but more of them count as near", "What is left is the number of turns on each meter and the current"],
      model: "The field at my place comes mostly from the turns close to me. If the coil gets longer, the new turns are far away and add hardly anything. If it gets wider, every turn is farther from me and gives less, but then turns farther along the tube are near in comparison and help more. The two make up for each other. So only the crowding of the turns and the current are left.",
    },
    step: "Wind it up",
    before: { lesson: "magnetostatics", what: "how Ampère's law gives the field inside a long coil" },
    make: (r, level) => (level === 1 ? coilOnce : level === 2 ? coilLikeLesson : coilStretch)(r),
  },
  {
    id: "what-a-is", name: "What A looks like", concept: true,
    spot: "The question speaks about the arrows of A: where they point, whether they are the right ones, or which B belongs to them.",
    teach: [
      "Stand beside a busy road. Every truck drags some air along with it, in its own direction, strongly near the road and more weakly farther away. That dragged air is a picture of A. Every bit of current adds an arrow that points its own way and gets shorter with the distance. It never goes around the road, only along.",
      "Now stretch out your arms, one hand toward the road and one away from it. The near hand is pushed harder than the far one, so you are turned. This turning is B. It is there because the wind is uneven, not because the wind is strong.",
      "Let a second wind blow, the same everywhere. Both hands feel it alike, so it does not turn you. That is why there is no one right A. You may add anything that turns nobody, and B stays the same.",
      "In numbers: B_z = (how fast A_y grows along x) − (how fast A_x grows along y). With A_x = −3y and A_y = 2x that is 2 − (−3) = 5, at every point.",
    ],
    see: {
      demo: { plot: "whirl" },
      guess: "This is water in a whirl, and it goes around just as A does in a coil and around it. The core has a radius of 2 cm. Read off a loop of 4 cm, then one of 8 cm. The water moves in both places. Would a tiny paddle wheel out there turn on its axle? Look at the circulation before you decide.",
      saw: "The speed is 0.50 at 4 cm and 0.25 at 8 cm, so the water does move. But the circulation is 1.00 for both loops. The ring between them adds nothing, so no wheel turns there. For A this means: A is there, and B is not. In the core it is different. From 1 cm to 2 cm the circulation grows from 0.25 to 1.00, and there a wheel does turn.",
    },
    plan: [
      "Ask: is this about A, or about B? They have different habits.",
      "A from a piece of current: along the current, one over the distance, no angle.",
      "B from A: how do the arrows of A change from place to place? Put a small wheel there.",
      "Two different A? Compare how they circulate, not the arrows.",
    ],
    say: {
      ask: "If A can be chosen in many ways, how can it be of any use?",
      points: ["What can be measured is B, the turning of A", "Different A with the same circulation around every loop give the same B", "So I may choose the one that is easiest to work with", "The easiest one is a sum over distance, like the voltage of charges"],
      model: "A is like height on a map. I may count from the sea or from my street, and the hills are the same. All the A that circulate alike give the same B, and B is what pushes on things. So the freedom costs nothing, and it gives me a choice. I take the A for which each bit of current adds an arrow of its own direction, one over the distance. Then a hard problem turns into three sums like those for the voltage.",
    },
    step: "The vector potential",
    before: { lesson: "fields", what: "what a curl is, and how to find it from the parts of a field" },
    make: (r, level) => (level > 1 && r.chance(level === 2 ? 0.25 : 0.35) ? turningNumber(r, level) : fromCases(whichA)(r, level)),
  },
  {
    id: "around-is-through", name: "Once around A is the flux inside",
    spot: "The size of A is asked at some distance, a field fills a circle or only a part of it, or A is added up around a loop.",
    teach: [
      "Think of a round orchard with a path around it. If you know how many trees stand inside, you know something about the whole path at once, without looking at a single step of it. For A and B it is like this: A added up once around a loop is all the B that comes up through it, the flux.",
      "Small numbers. The field is 0.2 T everywhere, and you walk around a circle of 0.1 m. Inside are 0.0314 m², so the flux is 0.00628. The path is 0.628 m long. So A must be 0.01 along the way. Now walk at 0.2 m. The flux is 4 times as large, the path only twice. So A has doubled.",
      "Then let the field end at 0.2 m, as at the winding of a coil, and walk on outward. The flux no longer grows, but the path still does. So A gets smaller, as one over the distance. It does not stop where the field stops, because the loop still goes around the whole field.",
    ],
    see: {
      demo: { plot: "coilpotential" },
      guess: "The coil has a radius of 2 cm. At 10 cm there is no field. Is there an A? And if you make the coil 4 cm in radius, with the same field inside, how does A at 10 cm compare with its largest value?",
      saw: "With 2 cm, A at 10 cm is 20% of its largest value, and with 4 cm it is 40%. It climbs evenly out to the wire and then fades as one over the distance. B is zero everywhere outside, and still the loop knows the flux in the middle.",
    },
    plan: [
      "Draw the loop through your point, a circle around the axis.",
      "Which part of its area is filled with field? Only that part counts.",
      "Flux: that area in square meters, times B.",
      "Divide by the length of the path, 2π r, to get A along it.",
      "Inside: A grows with r. Outside: it fades as one over r.",
    ],
    say: {
      ask: "Outside a long coil there is no magnetic field. How do you know that A is not zero there?",
      points: ["Take a loop that goes around the coil", "The flux of B through it is not zero, for the coil is inside", "A added up around the loop must be this flux", "So A cannot be zero all along the loop"],
      model: "I walk in a circle around the coil. My path never touches the field, but the whole coil is inside my loop, with all its flux. The sum of A along the path has to be that flux. If A were zero everywhere on the path, the sum would be zero, and that is wrong. So there is an A out there. It goes around, and it gets weaker the longer the path is.",
    },
    step: "Test it on a long coil",
    before: { lesson: "flux-and-circulation", what: "why going once around a loop tells you what goes through it" },
    make: (r, level) => (level === 1 ? loopOnce : level === 2 ? loopOutside : loopStretch)(r),
  },
  {
    id: "moving-charge", name: "Every charge that moves is a current", concept: true,
    spot: "There is no wire: something charged spins, falls, flies or is carried along. Or somebody turns along with it.",
    teach: [
      "Stand at a gate with a counter in your hand and count the charge that goes by. You do not ask whether it comes on copper, on a rubber belt or on drops of rain. The number of coulombs in each second is the current, and the current makes the field.",
      "Take a ring that holds a millionth of a coulomb and spins 100 times each second. The whole charge comes past your gate 100 times, so you count 100 millionths of a coulomb a second: a current of 0.0001 A. If minus charge goes by backward, your counter says the same as for plus charge going forward.",
      "A long drum with charge σ on each square meter and a skin that moves at speed v is a coil. Around each meter of it runs the current σ v, and that takes the place of n I.",
      "A warning for riders. Drink tea in a smooth train, and nothing tells you that you move. Drink it on a merry-go-round, and the tea climbs up the cup. Who moves straight and steadily may use all laws as they are. Who turns may not.",
    ],
    see: {
      demo: { plot: "fieldmix" },
      guess: "Set E to 1 and B to 0. That is what somebody finds who stands still beside a charge at rest: an electric field and nothing else. Now you run past the charge. Will you find a magnetic field too? And at which speed is there none?",
      saw: "Only at speed zero is the magnetic field gone. At a tenth of the speed of light its size is 0.10, at two tenths 0.20, so it grows with the speed, as the field of a current does. (The minus sign only gives the direction.) When you run past a charge, charge passes you. That is a current, and no wire is needed.",
    },
    plan: [
      "Look for charge that moves past you. Count the sign, and the direction.",
      "Is there as much charge of the other sign that moves along with it? Then the two cancel.",
      "Current: charge that passes in one second. For a ring: charge × turns each second.",
      "Then use the rule for a coil, a ring or a wire of the same shape.",
      "Who is speaking? If this person turns, look at it from the ground.",
    ],
    say: {
      ask: "Rub a plastic plate and spin it. Is it a magnet now?",
      points: ["Rubbing has put charge on it, more of one sign", "When it spins, this charge goes around", "Charge that goes around is a current in a ring", "So there is a field along the axis, but a very weak one"],
      model: "Yes, a very weak one. The rubbing has left some extra charge on the plate. While the plate stands still, there is only an electric field. When it spins, the charge goes around and around, and that is a current in rings, just as in a coil. So there is a magnetic field along the axis. It is thousands of times weaker than the Earth's field, because a plate in air can hold only very little charge.",
    },
    step: "Going deeper: the current of the drum",
    before: { lesson: "magnetostatics", what: "what a current is, and what you find when you ride along with a charge" },
    make: (r, level) => (r.chance([0.4, 0.4, 0.45][level - 1]) ? (level === 1 ? spinCurrent(r) : drumField(r, level)) : fromCases(movers)(r, level)),
  },
  {
    id: "far-loop", name: "Far away only the moment counts",
    spot: "A small coil, a small magnet or a planet is seen from far away. The distance, the turns or the area are changed.",
    teach: [
      "Look at a house at night from a hill far away. You see a point of light. You cannot tell whether the window is round or square, only how bright it is. For a coil this brightness is its magnetic moment: turns × current × area. Two coils with the same moment look alike from afar, whatever their shape.",
      "How fast does it fade? Stand beside the loop. One side of it pushes the field one way, the opposite side the other way. Close up, one side is clearly nearer and wins. Far off both are almost equally far, and nearly all of it cancels. That costs one power more than for a single charge, so the field goes as one over the distance cubed.",
      "Try it: twice as far, 8 times weaker. Three times, 27 times. Ten times as far, 1,000 times weaker. That is why a magnet that jumps at a steel nail from 2 cm does nothing at 20.",
      "And the direction counts. On the axis, straight above a loop that lies flat, it is twice as strong as at the same distance to the side.",
    ],
    see: {
      demo: { plot: "loopfield" },
      guess: "Compare the simple dipole rule with the true field of a round loop. From how many radii on would you trust the simple rule: 2, 3 or 6? Read off how much too large it is.",
      saw: "At 2 radii the simple rule is 40% too large, at 3 it is 17%, and at 6 only 4%. From there on nothing of the loop's shape is left but its moment.",
    },
    plan: [
      "Is it far? The distance should be 6 or more times the radius of the loop.",
      "Find the moment: turns × current × area, in square meters.",
      "On the axis: 2 μ × 10⁻⁷ / r³. Beside it: μ × 10⁻⁷ / r³.",
      "If one value of the field is given, skip the moment and scale it: twice as far, an eighth.",
      "Count the distance from the middle of the loop, for a planet from its center.",
    ],
    say: {
      ask: "Why does the field of a small magnet fade so much faster than the light of a lamp?",
      points: ["A lamp sends all its light outward, so it thins out with the square of the distance", "In a loop the opposite sides work against each other", "The farther away you are, the more equal their distances, and the better they cancel", "That makes it one over the cube"],
      model: "The light of a lamp only spreads out over a larger and larger ball, so it goes down with the square. In a small loop there is something more. Its two sides push the field in opposite ways, and what I feel is only the difference. Close up one side is clearly nearer. From far away the two are almost equally far, so there is hardly any difference left. That takes away one more power of the distance, and I get the cube.",
    },
    step: "A small loop is a magnet",
    before: { lesson: "dipoles", what: "two opposite charges close together, and why their field fades as the cube" },
    make: (r, level) => (level === 1 ? momentOnce : level === 2 ? momentField : momentStretch)(r),
  },
  {
    id: "any-angle", name: "Two parts at any angle",
    spot: "You are neither on the axis of the loop nor straight beside it, or a needle dips into the ground.",
    teach: [
      "Hold a pencil at a slant in front of you. Along the line to your eye it has some length, and across that line some length. You could replace it by two shorter pencils, one pointing at you and one lying across. The arrow of a loop can be split in just this way, because fields add.",
      "The part that points at you, μ cos θ, sees you on its axis. The part across, μ sin θ, sees you beside it. So you only need the two results you have already: on the axis twice as strong, beside it once.",
      "Let the field beside the loop at your distance be 10. At 60° from the axis, cos θ is 0.5 and sin θ is 0.866. Along the line that gives 2 × 10 × 0.5 = 10, across it 8.66. They stand at a right angle, so the whole is √(100 + 75) = 13.2.",
      "The slant tells you something too. The field points into the ground more steeply than you might think, because the part along the line has that extra 2.",
    ],
    see: {
      demo: { plot: "dipoleangle" },
      guess: "This graph was drawn for two charges, but far away a loop has the same field. At 0° the total is 2, at 90° it is 1. What will it be at 45°: 1.5, or more? Set the angle and read off all three numbers.",
      saw: "It is 1.58. The parts are 1.41 along the line and 0.71 across it, and 1.41² + 0.71² is 2.5, the square of 1.58. The first part is twice the second, so the field points 63° away from the crosswise direction.",
    },
    plan: [
      "Find the field beside the loop at your distance. Call it u.",
      "Along the line to you: 2 u cos θ, with θ counted from the axis.",
      "Across the line: u sin θ.",
      "The whole: square both, add, take the root. The slant: one divided by the other is a tangent.",
      "Check: the result must lie between u and 2 u.",
    ],
    say: {
      ask: "Why may you split the arrow of a loop into two arrows, when there is only one loop?",
      points: ["Fields of several loops add up", "A tilted loop has the same currents as a staircase of small loops of two kinds", "On the edges that they share the currents cancel", "So the two arrows together give the same field as the one"],
      model: "Because the fields of loops add up, and a tilted loop can be built from others. I replace its flat area by a staircase of small loops, some lying and some standing. Wherever two of them share an edge, their currents run opposite ways and cancel, so only the rim is left, and that is the old loop. The lying ones together make one arrow, the standing ones the other. So nothing has changed but the way I count.",
    },
    step: "At any angle",
    before: { lesson: "vectors", what: "how to split an arrow into two parts at a right angle, and put them together again" },
    make: (r, level) => (level === 1 ? angleOnce : level === 2 ? angleWhole : angleStretch)(r),
  },
  {
    id: "made-of-loops", name: "A magnet is made of tiny loops", concept: true,
    spot: "A magnet is cut, drilled, heated or hammered, iron sits in a coil, or somebody speaks of north and south poles.",
    teach: [
      "Take a rope. It has two ends, and still there is no “end stuff” in it. Cut it, and each piece is again a rope with two ends. A magnet is like that. What fills it is tiny loops of current, all turned the same way, one for every atom or so. A pole is only the place where the row of loops stops.",
      "Now look at the loops from above, like tiles on a floor, each with an arrow running around its rim. On the line between two tiles the two arrows run opposite ways and undo each other. Only the outer rim of the floor has no partner. So from outside the whole magnet looks like one current around its skin, and that is a coil.",
      "In ordinary iron the loops point all ways and cancel. A coil around the iron turns them into line, and then they give far more field than the coil itself. But there are only so many of them. When all point along, at about 2 tesla, the iron is full.",
    ],
    see: {
      demo: { plot: "ironloop" },
      guess: "Iron inside a coil. Across is H, the current that the coil sends around each meter, and up is the field in the iron. Follow the curve for H going up. Between 300 and 1,000 the field still rises. If you now double H, from 1,000 to 2,000, does the field double too?",
      saw: "No. It is 1.3 tesla at 300 and 1.7 tesla at 1,000, and at 2,000 it is still 1.7. All the tiny loops are in line, and the iron has no more to give. Then follow the way back. When the coil is off, at H = 0, 1.29 tesla is left: many loops stay in line by themselves. That is a permanent magnet.",
    },
    plan: [
      "Forget the red and blue paint. Picture the tiny loops and which way they point.",
      "Where does a loop have no neighbor? There a current is left over: on the outer skin, or on the wall of a hole.",
      "Where does the row of loops stop? There are the poles.",
      "For iron: is there anything left to line up?",
    ],
    say: {
      ask: "Why can you not get a north pole by itself by cutting a magnet?",
      points: ["There is no north stuff in one half", "The whole magnet is full of tiny loops that point the same way", "Each piece still has such a row of loops", "Every row has two ends, so every piece has two poles"],
      model: "Because the north pole is not a thing that sits in one half. The whole magnet is full of tiny loops, electrons that go around or spin, all turned the same way. The north pole is only the end of that row. If I cut the magnet, both pieces still are rows of loops, and at the cut each gets a new end. So I always get two complete magnets, however often I cut.",
    },
    step: "A magnet is a coil in disguise",
    before: { lesson: "flux-and-circulation", what: "why neighboring loops cancel along the edge they share" },
    make: fromCases(loopsStories),
  },
  {
    id: "add-the-steps", name: "Add up the steps of the wire",
    spot: "The field is asked at one point near a ring, a part of a ring, or a wire with a simple bend.",
    teach: [
      "Hold a pencil sideways in front of you, and you see its full length. Turn it until its tip points at your eye, and you see a dot. A step of wire looks to the magnetic field just as the pencil looks to you. Only the length that you see counts, and that is what sin θ stands for. The rest is one over the distance squared.",
      "So walk along the wire and ask at each step: how far away, and how long does it look from here? Then add up. In the middle of a ring every step is equally far and shows its full length. That is the best a wire can do. All steps together are 2π a, and B = I/(2 ε₀ c² a).",
      "Numbers: a ring of 10 cm with 1 ampere gives 1.257 / 0.2 = 6.3 microtesla. A straight wire that passes at 10 cm gives only 2. Most of it is far away and seen nearly end-on.",
      "The pushes are arrows. If they do not all point the same way, as above the middle of a ring, add only the parts that do.",
    ],
    see: {
      demo: { plot: "loopfield" },
      guess: "Go up the axis of a ring by one radius. Every step of the wire is now 1.41 times as far away, and one over the square of that is a half. Will the field be half of that at the center? Set the distance to 1 and read the loop.",
      saw: "It is 0.354, less than a half. Each step's push now leans outward at 45°, and only 0.707 of it points along the axis. The rest cancels around the ring. And 0.5 × 0.707 is 0.354.",
    },
    plan: [
      "Take the wire apart into pieces: straight ones that point at you, bends around you, long straight ones.",
      "A piece that points at you or away from you adds nothing.",
      "A bend around you is a share of a ring: that share of I/(2 ε₀ c² a).",
      "Give each piece its direction with the right hand, plus or minus.",
      "Add up, and take the radius in meters.",
    ],
    say: {
      ask: "Why does a ring give about three times the field of a straight wire at the same distance?",
      points: ["In the ring every step is equally close to the center", "Every step shows its full length to the center", "Of the straight wire only a short part is near", "The rest is far away and seen almost end-on"],
      model: "In the ring each bit of the wire is at the same short distance from the middle, and seen from there it lies fully across. All of them push the same way. Of the straight wire only a few centimeters come so close. The rest runs off into the distance, gets weaker with the square, and is seen more and more end-on. Added up, the ring gives π times as much.",
    },
    step: "Straight from the wire to B",
    before: { lesson: "magnetostatics", what: "the field of a long straight wire, and the right hand" },
    make: (r, level) => (level === 1 ? stepOnce : level === 2 ? stepArc : stepStretch)(r),
  },
];

export const coach: LessonCoach = {
  lesson: "magnets-and-coils", mistakes, ideas,
  questions: {
    // You double the current in a coil and also double its number of turns per centimeter.
    "7tvljt": {
      idea: "coil-field", level: 1, options: [{ mistake: "one-part-only", work: ["The current doubles, so the field doubles."] }, null, { mistake: "wrong-power", work: ["2² × 2² = 16"] }],
      solution: ["Inside a long coil B = n I/(ε₀ c²). Both the turns on each meter, n, and the current, I, stand on top, each by itself.", "Twice the current gives twice the field, because each turn gives twice as much.", "Twice as many turns on each centimeter double it again, because twice as many turns are close to you.", "2 × 2 = 4 times as strong."],
      sense: "The heat is another matter. The current makes it four times as large, and there is twice as much wire of the same kind, so eight times in all.",
    },
    // A coil 50 cm long has 2,000 turns and carries 8 amperes.
    "1fz3rnq": {
      idea: "coil-field", level: 2,
      typed: [
        { value: 20.1, why: "You put in all 2,000 turns. The formula wants the turns on a whole meter, and this coil is only half a meter long.", mistake: "whole-winding", work: ["1.257 × 2,000 × 8 = 20,112 millionths of a tesla"] },
        { value: 0.402, why: "You divided by 50. That gives the turns on each centimeter, and the formula wants a meter.", mistake: "raw-number", work: ["2,000 / 50 = 40", "1.257 × 40 × 8 = 402 millionths of a tesla"] },
        { value: 10.1, why: "You multiplied the turns by the half meter. But the same turns on a shorter coil sit closer together, so n is larger than 2,000.", mistake: "upside-down", work: ["2,000 × 0.5 = 1,000", "1.257 × 1,000 × 8 = 10,056 millionths of a tesla"] },
        { value: 5.03, why: "The current is missing. This is what one ampere would give.", mistake: "one-part-only", work: ["1.257 × 4,000 = 5,028 millionths of a tesla"] },
        { value: 0.0402, why: "That is the field in tesla. The box asks for thousandths of a tesla.", mistake: "raw-number", work: ["0.000001257 × 4,000 × 8 = 0.0402 T"] },
      ],
      solution: ["The formula wants n, the turns on each meter. 2,000 turns on half a meter are 2,000 / 0.5 = 4,000 on a meter.", "B = n I/(ε₀ c²) = 1.257 millionths × 4,000 × 8.", "4,000 × 8 = 32,000, and times 1.257 that is 40,224 millionths of a tesla.", "A thousand millionths are a thousandth, so that is 40.2 millitesla."],
      sense: "8 amperes in 4,000 turns on each meter: that is a strong coil for a workshop, and it would get hot within minutes. Without iron, 40 millitesla is a lot.",
    },
    // Anna and Ben each work out A for the same magnet and get different arrows.
    "1o4s6zx": {
      idea: "what-a-is", level: 2, options: [null, { mistake: "one-true-a" }, { mistake: "one-true-a", work: ["Only the zero point may differ, so the difference must be one constant arrow."] }],
      solution: ["What a magnet does is told by B, and B is the curl of A: how A circulates around small loops.", "Two sets of arrows can look quite different and still circulate alike. The arrows (−B y/2, B x/2) go around, and (0, B x) all point one way. Both give the same even field B.", "The difference between two such A circulates nowhere. It is the slope of some landscape.", "So compare the circulation around loops. If it is the same for every loop, both are right."],
      sense: "It is as with heights: one map counts from the sea, another from the town square. The slopes are the same. For A the freedom is only larger.",
    },
    // A short piece of wire carries current to the north.
    "1a2szfd": {
      idea: "what-a-is", level: 1, options: [{ mistake: "a-is-not-b" }, { mistake: "a-is-not-b", work: ["A comes out of the wire as E comes out of a charge."] }, null],
      solution: ["Each small piece of current adds j V/(4π ε₀ c² r) to A.", "In this the only arrow is j, the direction of the current. The distance r says how long the added arrow is. Nothing in the rule asks on which side of the wire you stand.", "So it is an arrow to the north, and it gets shorter the farther east you go."],
      sense: "It is weaker farther out, and that is why there is a B at your place: the near side of a small wheel is pushed harder than the far side.",
    },
    // A long coil has a radius of 2 cm and a field of 0.1 tesla inside. What is A at 5 cm from its axis?
    "utg5dt": {
      idea: "around-is-through", level: 2,
      typed: [
        { value: 2.5, why: "That is the rule for inside, A = B r/2. At 5 cm you are outside the coil, and most of your circle has no field in it.", mistake: "rule-from-elsewhere", work: ["0.1 × 0.05 / 2 = 0.0025"] },
        { value: 0, why: "B is zero out there, but A is not. It adds up to the whole flux of the coil once around.", mistake: "a-is-not-b", work: ["No field at 5 cm, so no A"] },
        { value: 0.126, why: "That is the flux of the coil, π a² B. Spread it over the length of the circle, 2π r, to get A.", mistake: "stopped-early", work: ["3.14 × 0.02² × 0.1 = 0.000126"] },
        { value: 40, why: "The lengths went in as centimeters. With meters the result is 100 times smaller.", mistake: "raw-number", work: ["0.1 × 2² / (2 × 5) = 0.04"] },
        { value: 1, why: "That is A at the wire itself, its largest value. From there it fades to your 5 cm.", mistake: "rule-from-elsewhere", work: ["0.1 × 0.02 / 2 = 0.001"] },
      ],
      solution: ["Draw a circle of 5 cm around the axis. The field fills only the middle of it, out to 2 cm.", "Flux through the circle: π × 0.02² × 0.1. Outside the coil nothing is added.", "A goes around, and its sum along the circle must be this flux: A × 2π × 0.05 = π × 0.02² × 0.1.", "The π drops out: A = 0.1 × 0.0004 / 0.1 = 0.0004 T·m, or 0.4 thousandths."],
      sense: "At the wire it is 0.1 × 0.02 / 2 = 0.001, the largest value. At 5 cm you are 2.5 times as far out, and 0.001 / 2.5 = 0.0004.",
    },
    // A plastic drum carries electric charge on its outer skin, and you spin it.
    "giz8h4": {
      idea: "moving-charge", level: 1, options: [{ mistake: "only-wires" }, { mistake: "rider-at-rest", work: ["Ride along on the skin, and the charge beside you does not move."] }, null],
      solution: ["A current is charge that passes by. It does not matter what carries it.", "Stand beside the drum. As the skin moves past, it takes its charge along, around and around.", "Around each meter of the drum that is a current σ v. It has the shape of the current in a long coil, so it makes the same kind of field: B = σ v/(ε₀ c²)."],
      sense: "With as much charge as air allows and 100 m/s it is about 3 billionths of a tesla. Real, but far too weak for a compass.",
    },
    // Do the ends of the turning wire become charged?
    "1tcmqg7": {
      idea: "moving-charge", level: 3, options: [null, { mistake: "rider-at-rest", work: ["For me on the drum nothing moves, so no B and no push."] }, { mistake: "rider-at-rest" }],
      solution: ["Look at it from the ground first. There is a field B along the axis, and the wire moves across it. So its charges feel q v B along the wire, and one end becomes positive.", "The rider says that nothing moves. But the rider turns, and that can be felt with closed eyes: something pulls outward all the time.", "Our laws of E and B were found by people who do not turn. For a rider who turns they are not true as they stand, no more than Newton's law is.", "So the view from the ground decides: yes, the ends are charged. And charge is a number that everyone agrees on."],
      sense: "If the rider moved straight ahead at a steady speed, the two views would have to agree. Turning is what makes the difference.",
    },
    // At the magnetic equator the Earth's field is about 30 microtesla. θ = 45°
    "rmm323": {
      idea: "any-angle", level: 2,
      typed: [
        { value: 63.6, why: "You added the two parts plainly. They stand at a right angle, so it takes Pythagoras.", mistake: "arrows-as-numbers", work: ["42.4 + 21.2 = 63.6"] },
        { value: 30, why: "The 2 is missing. For the part that points at you, you are on the axis, and there a loop is twice as strong.", mistake: "which-place", work: ["√(21.2² + 21.2²) = 30"] },
        { value: 42.4, why: "That is only the part that points into the ground. Another part lies along it.", mistake: "one-part-only", work: ["2 × 30 × 0.707 = 42.4"] },
        { value: 21.2, why: "That is only the part that lies along the ground. The larger part points into it.", mistake: "one-part-only", work: ["30 × 0.707 = 21.2"] },
      ],
      solution: ["Beside a loop, at the equator, the field is u = 30 microtesla. On the axis it would be 60.", "At 45° split the arrow of the loop. 0.707 of it points along the line to you, 0.707 across.", "Along the line, into the ground: 2 × 30 × 0.707 = 42.4. Across, along the ground: 30 × 0.707 = 21.2.", "They stand at a right angle: 42.4² + 21.2² = 2,247, and the root is 47.4 microtesla."],
      sense: "It lies between 30 and 60, as it must. The part into the ground is twice the other, so a needle dips steeply, by 63°.",
    },
    // Above the magnetic equator the Earth's field is about 30 microtesla. Two Earth radii from the center?
    "y8ep35": {
      idea: "far-loop", level: 1,
      typed: [
        { value: 7.5, why: "You used the square of the distance, the rule for a single charge. The field of a small loop fades with the cube.", mistake: "wrong-power", work: ["30 / 2² = 7.5"] },
        { value: 15, why: "You let it fade evenly with the distance, as for a long wire. For a small loop it is the cube.", mistake: "wrong-power", work: ["30 / 2 = 15"] },
        { value: 30, why: "One Earth radius above the ground is two radii from the center, and that counts. The field cannot be the same there.", mistake: "one-part-only", work: ["One radius up, 30 / 1³ = 30"] },
      ],
      solution: ["The distance counts from the center of the Earth. On the ground it is one radius, now it is two.", "From far away the Earth is a small loop, and its field goes as one over the distance cubed.", "2³ = 8, so 30 / 8 = 3.75 microtesla."],
      sense: "The space station, 400 km up, is only at 1.06 radii. There the field is still 83% of that on the ground.",
    },
    // You break a bar magnet in the middle.
    "1gf0f3r": {
      idea: "made-of-loops", level: 1, options: [{ mistake: "pole-stuff" }, { mistake: "pole-stuff", work: ["The magnetism sat in the whole, and the whole is broken."] }, null],
      solution: ["A magnet is full of tiny loops that all point the same way, one behind the other.", "A break goes between the loops. In each half they stand as before.", "Each half is a row of loops with two ends, and the ends are what we call poles. So each half is a complete magnet."],
      sense: "Try it with a magnetized needle: every piece of it turns one end to the north when it hangs on a thread.",
    },
    // A round loop has a radius of 10 cm and carries 20 amperes.
    "126zt3q": {
      idea: "add-the-steps", level: 1,
      typed: [
        { value: 40, why: "That is the rule for a long straight wire, I/(2π ε₀ c² r). In a ring every step is as close as this, and it gives π times as much.", mistake: "rule-from-elsewhere", work: ["1.257 × 20 / (2π × 0.1) = 40"] },
        { value: 251.4, why: "The 2 below the line got lost: B = I/(2 ε₀ c² a).", mistake: "upside-down", work: ["1.257 × 20 / 0.1 = 251.4"] },
        { value: 1.257, why: "The radius went in as 10. In meters it is 0.1.", mistake: "raw-number", work: ["1.257 × 20 / (2 × 10) = 1.257"] },
        { value: 1257, why: "You divided by the square of the radius. One step fades with the square, but a wider ring also has more steps.", mistake: "wrong-power", work: ["1.257 × 20 / (2 × 0.1²) = 1,257"] },
      ],
      solution: ["Each step s of the wire is 0.1 m from the center and at a right angle to the line to it. So it gives I s/(4π ε₀ c² a²).", "All steps push the same way, and together they are 2π a long. So B = I/(2 ε₀ c² a).", "1.257 × 20 = 25.14, and 25.14 / (2 × 0.1) = 125.7 microtesla."],
      sense: "20 amperes is what a kitchen stove takes. Even with that, a single loop gives only two and a half times the Earth's field. Strong magnets need many turns.",
    },
    // You are far from a small coil of an unusual, crooked shape.
    "6snytw": {
      idea: "far-loop", level: 2, options: [{ mistake: "near-and-far" }, null, { mistake: "near-and-far", work: ["More wire, more current in it, more field."] }],
      solution: ["Cover the crooked shape with many tiny squares, each with the same current around its rim. Inside, neighbors cancel, and only the crooked edge is left. So the coil is the same as all the squares together.", "From far away every square adds current × its own area, and all their arrows point the same way.", "So only the sum of the areas counts, times the current and the turns: the magnetic moment.", "The bends matter only near the coil, where some squares are clearly closer to you than others."],
      sense: "Fold the wire back on itself, and the area is gone. All the wire is still there, and the field far away has nearly vanished.",
    },
  },
};
