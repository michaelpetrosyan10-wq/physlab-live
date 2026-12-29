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
const byEarth = (micro: number) => { const k = num(micro < 40 ? 50 / micro : micro / 50, 2); return `The Earth's field is about 50 microtesla${k === "1" ? ", so this is about the same" : micro < 40 ? `, which is ${k} times as strong as this` : `, so this is ${k} times that`}.`; };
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
    id: "whole-winding", habit: "names", name: "Used all the turns",
    thinking: "More wire, more magnet: it's natural to use all the turns, or all the wire, for the strength of a coil. And more turns usually do help, but only because they usually sit closer together.",
    why: [
      "Take 1,000 turns on a thin coil 10 cm long, and spread the same turns over a tube 10 m long. There are still 1,000 of them, but now there's only one turn on each centimeter near you instead of 100, and the field is 100 times weaker.",
      "Or put a second long coil just like the first one behind it, end to end. That's twice the turns, but in the middle of each coil the field hardly changes, because the new turns are far away.",
    ],
    fix: "Divide the number of turns by the length in meters. That gives you n, the turns on each meter, and n is what goes into the formula.",
    always: "Turns divided by meters first, because the formula wants n and not N.",
  },
  {
    id: "raw-number", habit: "units", name: "Forgot to convert a number",
    thinking: "The number was right there, so you used it the way it was written. But questions often use handy units like centimeters, square centimeters and millitesla, or give a diameter, while the formula needs meters, square meters, tesla and the radius.",
    why: [
      "Mark off a square meter on the floor and fill it with little squares of 1 cm. You need 100 rows of 100, which makes 10,000. If you only divide by 100, your coil comes out 100 times too large.",
      "You can picture the difference. A loop of 10 square centimeters is about the size of a big postage stamp, but if you write it as 0.1 square meters, it's as big as a tray.",
    ],
    fix: "Before you calculate, turn every length into meters and every area into square meters, and cut a diameter in half. At the end, check the unit next to the answer box.",
    always: "Meters, square meters, radius: convert before you calculate.",
  },
  {
    id: "near-and-far", habit: "limits", name: "Mixed up near and far",
    thinking: "It sounds as if the width of a coil and the amount of wire should always matter in the same way, but they don't. Inside a long coil one thing counts and far away it's another, and those two are easy to swap.",
    why: [
      "Inside a long coil the width drops out. If you make the coil twice as wide, each turn is farther from you and gives less, but now more turns along the tube count as close. The two effects cancel exactly.",
      "Far away, the area is what counts. Take a meter of wire, fold it in the middle and lay the halves side by side, and you have plenty of wire but no area and no field. Open the same wire into a circle, and it's a magnet.",
    ],
    fix: "Ask first where you are. Inside a long coil, use the current and the turns on each meter. Far away, use current × turns × area.",
    always: "Inside a long coil the width drops out, but far away the area is everything.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Used the wrong power",
    thinking: "You knew that the field gets weaker with distance or stronger with current, and you had to pick how fast. In physics many things change in step and many others with the square, so one of those comes to mind first.",
    why: [
      "The field of a single charge fades with the square of the distance. In a loop, opposite sides work against each other, and they cancel better the farther away you are. That costs one more power, so at twice the distance you have an eighth left, not a quarter.",
      "In a coil, doubling the current doubles the field of every turn, so B doubles. Heat is different. Twice as many electrons go by, and each one takes twice the push, so you get four times the heat.",
    ],
    fix: "Say the power out loud before you use it: B goes with the current, heat with its square, and a small loop's field with one over the distance cubed.",
    always: "Field goes with current, heat with current squared, a far loop with one over distance cubed.",
  },
  {
    id: "a-is-not-b", habit: "names", name: "Mixed up A and B",
    thinking: "A and B both come from currents, both fill the space around them, and both are arrows. So it's easy to let one of them do what really belongs to the other.",
    why: [
      "Look at a single straight wire. B circles around it, while A runs alongside it in the direction of the current and gets weaker farther out. The two are at right angles everywhere.",
      "Or point the end of a short wire straight at your nose. It adds to A at your nose, as every bit of current does, but it adds nothing at all to B. And outside a long coil there's an A but no B.",
    ],
    fix: "A copies the direction of the current. B tells you how A would turn a small paddle wheel. Work with one of them at a time.",
    always: "A goes along with the current, and B is the curl of A.",
  },
  {
    id: "one-true-a", habit: "everyday", name: "Thought only one A can be right",
    thinking: "At any place there's one temperature and one wind, so you'd expect a field to have just one value at each point. If two people find different ones, somebody must be wrong. For B that's true.",
    why: [
      "How high is your table? You could say 75 cm above the floor or 300 m above the sea, and both are right, because only differences in height do anything. A is like that, only with even more freedom. What we can measure is its circulation around loops.",
      "Take a uniform field of 2 tesla pointing up. The arrows (−y, x), which go around in circles, give that field. So do the arrows (0, 2x), which all point along the same line. Work out the curl at any point, and it's 2 both times.",
    ],
    fix: "Don't compare the arrows of A, compare how they circulate. If that's the same around every loop, they give the same B.",
    always: "Two different A can both be right, so compare the curl and not the arrows.",
  },
  {
    id: "rule-from-elsewhere", habit: "limits", name: "Used a rule from another situation",
    thinking: "By now you have a lot of short rules: inside a long coil, beside a straight wire, in the middle of a ring, far away, and for choosing A. Each one is right in its own place, but they look alike, and you used one where it doesn't apply.",
    why: [
      "Inside a long coil A grows as you go outward. If that rule kept going outside, a coil as thin as your thumb would have an enormous A at the other end of town.",
      "Or compare a ring with a straight wire at the same distance and current. In the ring every bit of wire is that close to you, but only a few centimeters of the straight wire are. So the ring gives about 3 times as much, and one rule can't cover both.",
    ],
    fix: "Before you use a formula, say which shape and which place it was made for. Then check that this is where you are.",
    always: "Every rule has an address: which shape, and which place.",
  },
  {
    id: "only-wires", habit: "everyday", name: "Thought every current needs a wire",
    thinking: "Every current you use at home runs through a wire, from a battery or an outlet. So the word current makes you think of copper, and without copper there doesn't seem to be one.",
    why: [
      "Lightning is a current of thousands of amperes with no wire at all, and it has been known to reverse the compasses on ships.",
      "A current is just charge going by. If a charged ring spins and a millionth of a coulomb passes you 100 times a second, that's a ten-thousandth of an ampere, whatever the ring is made of. The metal in a wire is only a convenient road.",
    ],
    fix: "Ask whether charge is going by, and whether there's more of one sign than of the other moving that way. If so, it's a current and it makes a field.",
    always: "Charge going by is a current, whatever carries it.",
  },
  {
    id: "rider-at-rest", habit: "viewpoint", name: "Treated turning like moving straight ahead",
    thinking: "Riding along with a charge worked so well in the last lesson that it's tempting to do it every time, or else never to trust it again. But it depends on how you ride.",
    why: [
      "Sit in a smooth train with your eyes shut and a cup of tea in your hand, and you can't tell whether you're moving. On a merry-go-round the tea climbs up one side of the cup and you have to hold on. You can feel turning from the inside, but not steady motion straight ahead.",
      "The laws of E and B are the same for everyone who moves in a straight line at a steady speed. But for someone who turns, even a ball that nobody touches flies in a curve. If Newton's laws look different there, so do the laws of E and B.",
    ],
    fix: "If you move straight and steadily, use the laws as they are. If you're turning, step off and work it out from the ground.",
    always: "You can ride along straight and steady, but if you're turning, get off first.",
  },
  {
    id: "pole-stuff", habit: "picture", name: "Thought a magnet is filled with north and south",
    thinking: "Magnets are painted red and blue, one half north and one half south. So a magnet looks as if it were filled with something that you could cut apart, that could leak out, get used up or be squeezed together.",
    why: [
      "Magnetize a steel needle, break it, and hang both halves from threads. Each half turns one end to the north, even though one of them never had a north end before.",
      "Think of a rope. It has two ends, but there's no “left-end stuff” in it. Cut it, and you have two ropes with two ends each. What fills a magnet is tiny loops, and a pole is only the place where the row of loops stops.",
    ],
    fix: "Picture a stack of coins, each with a current around its rim. Wherever you cut the stack, each part is still a stack of coins.",
    always: "Poles are ends, not a filling, so every cut makes new ones.",
  },
  {
    id: "which-place", habit: "reading", name: "Mixed up the axis and the side",
    thinking: "A small loop has two results, one on its axis and one beside it, and they look almost the same. So you gave one of them the size, direction or angle that belongs to the other, or treated them alike.",
    why: [
      "On the axis the field is twice as strong as at the same distance beside the loop, and beside the loop it points the opposite way. The Earth shows the factor of two: about 60 microtesla at the magnetic poles and 30 at the magnetic equator.",
      "You can test it with a flat coil on the table and a phone app that shows the vertical part of the field. See how much that number changes when you switch the coil on, first 20 cm above it and then 20 cm to the side. The second change is half the first, and in the other direction. (What was there before is the Earth's own field.)",
    ],
    fix: "Sketch the loop and its axis, and mark where you are. The part along the line to you gets the 2 and cos θ, and the part across it gets 1 and sin θ.",
    always: "Twice as strong on the axis, and beside the loop half of that, pointing backward.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "There are two fields at one place, so you added their sizes, the way you'd add two prices. When both point the same way, that's even right.",
    why: [
      "Walk 4 m east and then 3 m north. You've walked 7 m, but you're only 5 m from where you started. Two arrows at a right angle make the long side of a triangle, and that's always shorter than the sum.",
      "It happens with a ring too. High above the middle, the field from each step of wire leans to one side, and the step on the opposite side leans the other way. Those sideways parts cancel, so only the part along the axis is left to add.",
    ],
    fix: "Split each arrow into a part along one line and a part across it. Add the parts that share a direction, then combine the two sums with Pythagoras.",
    always: "Split arrows into parts before you add them.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One thing in the question stood out, and you worked with that. But something else counts too and is easy to miss, like the other turns, a second coil, the missing part of a circle, or the rest of the distance.",
    why: [
      "As far as the field goes, a coil of 100 turns with 2 amperes is 200 amperes going around. If you leave out the turns, you're off by a factor of 100, and even a cheap compass would show the difference.",
      "Fields add up from everything that's there. If you switched off one of two coils, something would change, so both have to be in your sum, each with exactly the part of it that's really there.",
    ],
    fix: "Go through the question once and check off every number. If there's one you didn't use, you should be able to say why.",
    always: "Check off every number in the question, and have a reason for each one you skip.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is true, and you need it, but it belongs to the beginning or the middle of the problem. It feels like the answer because it's right there, or because it took some work to get.",
    why: [
      "The units show it. Current times area comes in ampere square meters, so it's a magnetic moment and not a field yet. Field times area is a flux, and not A yet.",
      "Ask whether your number could be the answer. The same magnetic moment gives a strong field at 10 cm and almost nothing at 10 m, so the moment alone can't tell you how strong the field is where you are.",
    ],
    fix: "Say what your number is, including its unit, and compare that with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned one step upside down",
    thinking: "You had the right numbers and the right idea. Then something got multiplied that should have been divided, or a factor of 2 got lost, or you hit the wrong key. With so many letters below the line, that happens fast.",
    why: [
      "There's a five-second test. Make one number huge and ask what has to happen. Much farther away has to mean a weaker field, and so does a longer coil with the same turns. If your formula says the opposite, something is on the wrong side of the line.",
      "Units help too. If you want amperes and get amperes per square meter, an area went in the wrong place.",
    ],
    fix: "Before you trust a result, ask in words: if this gets larger, should the answer get larger or smaller?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost track of the direction",
    thinking: "You had the right sizes, but a direction got mixed up along the way. On paper, 5 millitesla look the same whether they help the rest or work against it.",
    why: [
      "Fold a long wire in the middle and wind it up doubled. Now every turn has a neighbor whose current goes around the other way, so one pushes the field up and the next pushes it down. It's the same wire and the same current, but there's hardly any field left. Engineers do this on purpose when they need a coil without a field.",
      "So the way a current goes around matters as much as its size. Curl your right hand along each current and see which way your thumb points.",
    ],
    fix: "Find the thumb direction for every current, and call up plus and down minus. Write the sign down before you add.",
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
      question: `${r.pick(COILS)} is long, with ${per} turns on each centimeter, and it carries ${amps(I)}. How strong is the field inside?`,
      right: { value: B, why: `${per} turns on a centimeter make ${num(n)} on a meter. Then 1.257 millionths × ${num(n)} × ${I} = ${num(B / 1e3)} T, or ${num(B)} millitesla.` },
      wrong: [
        { value: B / 100, why: `You used ${per} turns, but that's for one centimeter. The formula needs the turns on a whole meter.`, mistake: "raw-number", work: [`1.257 × ${per} × ${I} = ${num(1.257 * per * I)} millionths of a tesla`] },
        { value: B / I, why: "The current is missing. Each ampere gives this much, so multiply by the current.", mistake: "one-part-only", work: [`1.257 × ${num(n)} = ${num(1.257 * n)} millionths of a tesla`] },
        { value: B * I, why: "You squared the current. That's right for the heat in the wire, but the field goes with the current itself.", mistake: "wrong-power", work: [`1.257 × ${num(n)} × ${I}² = ${num(1.257 * n * I * I)} millionths of a tesla`] },
      ],
      typed: { unit: "millitesla", hint: "How many turns are there on a whole meter? Then B = 1.257 millionths × n × I." },
      solution: [`The formula needs the turns on each meter, and a meter has 100 centimeters, so n = ${per} × 100 = ${num(n)}.`, `B = n I/(ε₀ c²) = 1.257 × ${num(n)} × ${I} = ${num(1.257 * n * I)} millionths of a tesla.`, `A thousand millionths make one thousandth, so that's ${num(B)} millitesla.`],
      sense: `That's about ${num(B / 0.05, 2)} times the Earth's field of 0.05 millitesla.`,
      proof: () => ringByRing(n, I) * 1e3,
    });
  }
  if (kind === 1) {
    const p = r.pick([0.5, 2, 3, 4, 5]), q = r.pick([0.5, 1.5, 2, 3, 4]), w = r.pick([2, 3]), wide = r.chance(0.6), long = !wide && r.chance(0.6), k = p * q, who = r.pick(PEOPLE);
    if (k === 1) return coilOnce(r);
    const as = (x: number) => (x === 0.5 ? "half" : `${num(x)} times`);
    return either(r, {
      question: `${who} winds a new long coil. Compared with the old one, it has ${as(q)} as many turns on each centimeter${wide ? `, it is ${w} times as wide,` : long ? `, it is ${w} times as long,` : ""} and it carries ${as(p)} the current. How many times as strong is the field inside?`,
      right: { value: k, why: `The current and the turns on each meter both count, so ${num(p)} × ${num(q)} = ${num(k)}.${wide ? " The width doesn't matter inside a long coil." : long ? " The extra length doesn't matter, because only the turns on each meter count." : ""}` },
      wrong: [
        ...(wide ? [{ value: k * w, why: "You counted the width too, but inside a long coil it drops out. Wider turns are farther away, but more of them count as close.", mistake: "near-and-far", work: [`${num(p)} × ${num(q)} × ${w} = ${num(k * w)}`] }] : []),
        ...(long ? [{ value: k * w, why: "You counted the extra length too, but those added turns are far from where you measure and give almost nothing.", mistake: "whole-winding", work: [`${num(p)} × ${num(q)} × ${w} = ${num(k * w)}`] }] : []),
        { value: p * p * q, why: "You squared the current. That's the rule for the heat, not for the field.", mistake: "wrong-power", work: [`${num(p)}² × ${num(q)} = ${num(p * p * q)}`] },
        { value: p, why: "That's only the change in the current. The turns on each centimeter have changed too.", mistake: "one-part-only", work: [`Only the current counts: ${num(p)}`] },
        { value: q, why: "That's only the change in the turns. The current has changed too.", mistake: "one-part-only", work: [`Only the turns count: ${num(q)}`] },
      ],
      typed: { unit: "times as strong", hint: "B = n I/(ε₀ c²). Which of the changes show up in this formula?" },
      solution: ["Inside a long coil B = n I/(ε₀ c²). The only things in it that you can change are the turns on each meter and the current.", `There are ${as(q)} as many turns on each meter, and the current is ${as(p)} as large.`, `Both multiply the field: ${num(q)} × ${num(p)} = ${num(k)}.`],
      sense: (p > 1) === (q > 1) ? "Both changes push the same way, so the result is farther from 1 than either of them alone." : "One change helps and the other hurts, so the result is between the two.",
      proof: () => ringByRing(1000 * q, 2 * p, wide ? 0.03 * w : 0.03) / ringByRing(1000, 2),
    }, 0.35, (v) => (v === 1 ? "The same as before" : `${num(v)} times as strong`));
  }
  const n = r.pick([800, 1000, 1200, 1500, 2000, 2500, 3000, 4000]), I = r.pick([0.4, 0.5, 0.8, 1.2, 1.5, 2, 2.5, 3, 4]), B = round(K * n * I * 1e3, 3), found = B / (K * n * 1e3);
  return either(r, {
    question: `A long coil has ${num(n)} turns on each meter. You want a field of ${num(B)} millitesla inside. How much current does that take?`,
    right: { value: found, why: `One ampere gives 1.257 millionths × ${num(n)} = ${num(1.257e-3 * n)} millitesla, and ${num(B)} / ${num(1.257e-3 * n)} = ${num(found)}.` },
    wrong: [
      { value: 1.257e-3 * n, why: "That's the field in millitesla from one ampere. Now ask how many amperes you need.", mistake: "stopped-early", work: [`0.001257 × ${num(n)} = ${num(1.257e-3 * n)}`] },
      { value: (1.257e-3 * n) / B, why: "The division is upside down. A stronger field has to take more current, not less.", mistake: "upside-down", work: [`${num(1.257e-3 * n)} / ${num(B)} = ${num((1.257e-3 * n) / B)}`] },
      { value: found * 1000, why: "You used the field as if it were in tesla, but a millitesla is a thousandth of that.", mistake: "raw-number", work: [`${num(B)} / (0.000001257 × ${num(n)}) = ${num(found * 1000)}`] },
    ],
    typed: { unit: "amperes", hint: "How many millitesla does one ampere give in this coil?" },
    solution: [`One ampere gives B = 1.257 × ${num(n)} = ${num(1.257 * n)} millionths of a tesla, or ${num(1.257e-3 * n)} millitesla.`, `The field goes with the current, so you need ${num(B)} / ${num(1.257e-3 * n)} = ${num(found)} amperes.`],
    sense: "A lamp at home takes a few tenths of an ampere and a clothes iron about 10, so a small power supply is enough.",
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
      right: { value: B, why: `${num(N)} turns on ${num(L / 100)} m make ${num(n)} on each meter, and 1.257 millionths × ${num(n)} × ${I} = ${num(B)} millitesla.` },
      wrong: [
        { value: K * N * I * 1e3, why: `You used all ${num(N)} turns. The formula needs the turns on each meter, and this coil is only ${num(L / 100)} m long.`, mistake: "whole-winding", work: [`1.257 × ${num(N)} × ${I} = ${num(1.257 * N * I)} millionths of a tesla`] },
        { value: B / 100, why: "You divided by the length in centimeters, which gives the turns on each centimeter instead of each meter.", mistake: "raw-number", work: [`${num(N)} / ${L} = ${num(N / L)}`, `1.257 × ${num(N / L)} × ${I} = ${num((1.257 * N * I) / L)} millionths of a tesla`] },
        { value: (K * N * I * L * 1e3) / 100, why: "You multiplied by the length, but on a longer coil the same turns sit farther apart and give less.", mistake: "upside-down", work: [`${num(N)} × ${num(L / 100)} = ${num((N * L) / 100)}`, `1.257 × ${num((N * L) / 100)} × ${I} = ${num((1.257 * N * I * L) / 100)} millionths of a tesla`] },
        { value: B * I, why: "You squared the current. The heat goes with its square, but the field goes with the current itself.", mistake: "wrong-power", work: [`1.257 × ${num(n)} × ${I}² = ${num(1.257 * n * I * I)} millionths of a tesla`] },
      ],
      typed: { unit: "millitesla", hint: "Find the turns on each meter first. Do you really need the width?" },
      solution: [`Turns on each meter: n = ${num(N)} / ${num(L / 100)} = ${num(n)}.`, `The coil is ${num(L / width, 2)} times as long as it is wide, so we can use the rule for a long coil. The width isn't in it.`, `B = 1.257 × ${num(n)} × ${I} = ${num(1.257 * n * I)} millionths of a tesla, or ${num(B)} millitesla.`],
      sense: `That's about ${num(B / 0.05, 2)} times the Earth's field. ${B < 12 ? "Without iron, a coil this size gives a few millitesla, like a small fridge magnet." : "That's strong for a coil without iron, and it won't stay cool for long."}`,
      proof: () => ringByRing(n, I, width / 200) * 1e3,
    });
  }
  if (kind === 1) {
    const d = r.pick([0.2, 0.25, 0.4, 0.5, 0.8, 1, 2]), layers = r.int(2, 6), I = r.pick(d < 0.3 ? [0.1, 0.15, 0.2, 0.3] : d < 0.45 ? [0.3, 0.4, 0.5, 0.6] : d < 0.7 ? [0.5, 0.8, 1, 1.2] : d < 1.5 ? [1.5, 2, 3, 4] : [8, 10, 12]), one = 1000 / d, n = one * layers, B = K * n * I * 1e3;
    return either(r, {
      question: `Wire ${num(d)} mm thick is wound tightly on a long tube, each turn touching the next, in ${layers} layers. It carries ${amps(I)}. How strong is the field inside?`,
      right: { value: B, why: `One layer has 1,000 / ${num(d)} = ${num(one)} turns on each meter, so ${layers} layers have ${num(n)}. Then 1.257 millionths × ${num(n)} × ${I} = ${num(B)} millitesla.` },
      wrong: [
        { value: B / layers, why: `You counted one layer, but there are ${layers}, and the current goes around in every one of them.`, mistake: "one-part-only", work: [`1.257 × ${num(one)} × ${I} = ${num(1.257 * one * I)} millionths of a tesla`] },
        { value: 2 * B, why: "You used half the thickness, like a radius. But side by side, each wire takes up its full thickness.", mistake: "raw-number", work: [`1,000 / ${num(d / 2)} = ${num(2 * one)} turns in one layer`, `1.257 × ${num(2 * n)} × ${I} = ${num(2 * 1.257 * n * I)} millionths of a tesla`] },
        { value: K * (1 / d) * layers * I * 1e3, why: "You counted the turns on one millimeter. The formula needs a whole meter, which has 1,000 times as many.", mistake: "raw-number", work: [`${layers} / ${num(d)} = ${num(layers / d)}`, `1.257 × ${num(layers / d)} × ${I} = ${num((1.257 * layers * I) / d)} millionths of a tesla`] },
        { value: K * 1000 * d * layers * I * 1e3, why: "You multiplied by the thickness, but thicker wire means fewer turns on a meter.", mistake: "upside-down", work: [`1,000 × ${num(d)} × ${layers} = ${num(1000 * d * layers)}`, `1.257 × ${num(1000 * d * layers)} × ${I} = ${num(1257 * d * layers * I)} millionths of a tesla`] },
      ],
      typed: { unit: "millitesla", hint: "How many wires of this thickness fit side by side on one meter? And how many layers are there?" },
      solution: [`Each turn takes up ${num(d)} mm of the tube, so one meter, or 1,000 mm, has room for 1,000 / ${num(d)} = ${num(one)} turns.`, `${layers} layers make n = ${num(one)} × ${layers} = ${num(n)} turns on each meter.`, `B = 1.257 × ${num(n)} × ${I} = ${num(1.257 * n * I)} millionths of a tesla, or ${num(B)} millitesla.`],
      sense: "The outer layers are a little wider than the inner ones, but inside a long coil that makes no difference.",
      proof: () => Array.from({ length: layers }, (_, i) => ringByRing(one, I, 0.02 + (i * d) / 1000)).reduce((a, b) => a + b, 0) * 1e3,
    });
  }
  const L = r.pick([15, 20, 25, 30, 40, 50, 60]), I = r.pick([1, 2, 2.5, 4, 5, 8, 10]), B = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), n = (B * 1e-3) / (K * I), N = (n * L) / 100;
  if (N < 60 || N > 5000) return null;
  return either(r, {
    question: `${r.pick(PEOPLE)} wants ${num(B)} millitesla in the middle of a narrow tube ${L} cm long, using ${amps(I)}. How many turns does the whole tube need?`,
    right: { value: N, why: `It takes n = ${num(B / 1000)} / (0.000001257 × ${I}) = ${num(n)} turns on each meter. The tube is ${num(L / 100)} m long, so that's ${num(N)} turns.` },
    wrong: [
      { value: n, why: `That's how many turns you'd need on a whole meter, but the tube is only ${L} cm long.`, mistake: "whole-winding", work: [`${num(B / 1000)} / (0.000001257 × ${I}) = ${num(n)}`] },
      { value: (n * 100) / L, why: "You divided by the length. But a shorter tube with its turns just as close together needs fewer of them, not more.", mistake: "upside-down", work: [`${num(n)} / ${num(L / 100)} = ${num((n * 100) / L)}`] },
      { value: N * I, why: "The current is missing. With more amperes, fewer turns give the same field.", mistake: "one-part-only", work: [`${num(B / 1000)} / 0.000001257 × ${num(L / 100)} = ${num(N * I)}`] },
    ].filter((w) => w.value !== N),
    typed: { unit: "turns", hint: "Find n, the turns on each meter, from B = n I/(ε₀ c²). Then use the length." },
    solution: [`Solve B = n I/(ε₀ c²) for n: n = B / (1.257 millionths × I).`, `n = ${num(B / 1000)} / (0.000001257 × ${I}) = ${num(n)} turns on each meter.`, `The tube is only ${num(L / 100)} m long: ${num(n)} × ${num(L / 100)} = ${num(N)} turns.`],
    sense: "Hundreds or thousands of turns are normal, which is why machines wind most coils.",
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
      question: `${thing} gives ${num(B1)} ${fu} and turns ${num(P1)} ${pu} into heat. You turn up the current until it gives ${num(B2)} ${fu}. How much heat does it make now?`,
      right: { value: P2, why: `The field is ${num(k)} times as strong, so the current is ${num(k)} times as large, and heat goes with its square: ${num(k)}² × ${num(P1)} = ${num(P2)}.` },
      wrong: [
        { value: P1 * k, why: "You let the heat grow in step with the current, but it grows with the square.", mistake: "wrong-power", work: [`${num(P1)} × ${num(k)} = ${num(P1 * k)}`] },
        { value: P1, why: "The current is larger now, so the wire makes more heat than before.", mistake: "one-part-only", work: ["Same coil, same heat"] },
        { value: P1 * k ** 3, why: "That's one factor too many. More current means more charge and a bigger push on each bit of it, so there are two factors, not three.", mistake: "wrong-power", work: [`${num(P1)} × ${num(k)}³ = ${num(P1 * k ** 3)}`] },
        { value: k * k, why: `${num(k * k)} is how many times as much heat you get. Now multiply the old heat by it.`, mistake: "stopped-early", work: [`${num(k)}² = ${num(k * k)}`] },
      ],
      typed: { unit: pu, hint: "How many times as large is the current? And which power of the current does the heat go with?" },
      solution: [`The coil is the same, so B only depends on the current. The field is ${num(B2)} / ${num(B1)} = ${num(k)} times as strong, and that takes ${num(k)} times the current.`, "Heat goes with the square of the current, because more charge goes by each second and each bit of it is pushed through by a larger voltage.", `So the heat is ${num(k)}² = ${num(k * k)} times as large: ${num(P1)} × ${num(k * k)} = ${num(P2)} ${pu}.`],
      sense: small ? "With no way to cool it, a coil like this soon gets too hot to touch." : "The strongest copper magnets use over 20 million watts, so a magnet like this needs its own power line and a river of cooling water.",
      proof: heat,
    });
    return either(r, {
      question: `${thing} gives ${num(B1)} ${fu} and makes ${num(P1)} ${pu} of heat. The cooling can handle ${num(P2)} ${pu}. How strong can the field get?`,
      right: { value: B2, why: `The heat can be ${num(k * k)} times as large. That allows √${num(k * k)} = ${num(k)} times the current, so the field is ${num(k)} × ${num(B1)} = ${num(B2)} ${fu}.` },
      wrong: [
        { value: B1 * k * k, why: "You let the field grow as fast as the heat. But heat goes with the square of the current, so the field gains much less.", mistake: "wrong-power", work: [`${num(P2)} / ${num(P1)} = ${num(k * k)}`, `${num(B1)} × ${num(k * k)} = ${num(B1 * k * k)}`] },
        { value: k, why: `${num(k)} is how many times as large the current can get. The question asks for the field.`, mistake: "stopped-early", work: [`√${num(k * k)} = ${num(k)}`] },
        { value: B1, why: "Better cooling lets you use more current, and more current gives more field.", mistake: "one-part-only", work: ["Same coil, same field"] },
      ],
      typed: { unit: fu, hint: "If heat goes with the square of the current, how many times as large can the current be?" },
      solution: [`The heat can grow by a factor of ${num(P2)} / ${num(P1)} = ${num(k * k)}.`, `It goes with the square of the current, so the current can grow by a factor of √${num(k * k)} = ${num(k)}.`, `The field goes with the current itself: ${num(B1)} × ${num(k)} = ${num(B2)} ${fu}.`],
      sense: `${num(k * k)} times the heat buys only ${num(k)} times the field. That's what makes superconductors so useful.`,
      proof: () => solve((b) => { const I1 = B1 / ringByRing(2000, 1), I2 = b / ringByRing(2000, 1); return (P1 / I1 ** 2) * I2 ** 2 - P2; }, B1 / 2, B1 * 20),
    });
  }
  if (kind === 1) {
    const n1 = r.pick([1000, 1500, 2000, 2500, 3000]), n2 = r.pick([1000, 1500, 2000, 4000, 5000]), I1 = r.pick([1, 2, 3, 4]), I2 = r.pick([0.5, 1, 2, 3]), same = r.chance(0.4), middle = r.chance(0.7), B1 = K * n1 * I1 * 1e3, B2 = K * n2 * I2 * 1e3, s = same ? 1 : -1, all = B1 + s * B2;
    if (Math.abs(all) < 0.15 * Math.max(B1, B2)) return null;
    const answer = middle ? Math.abs(all) : B1, signed = `${num(B1)} ${same ? "+" : "−"} ${num(B2)} = ${num(all)}`;
    return either(r, {
      question: `A thin long coil sits inside a wide long coil, on the same axis. The wide one has ${num(n1)} turns on each meter and carries ${amps(I1)}. The thin one has ${num(n2)} turns on each meter and carries ${amps(I2)}, ${same ? "going around the same way" : "going around the opposite way"}. How strong is the field ${middle ? "inside the thin coil" : "in the space between the two coils"}?`,
      right: { value: answer, why: middle ? `You're inside both coils, so both fields count, and they point ${same ? "the same way" : "opposite ways"}: ${signed} millitesla${all < 0 ? ", so the size is " + num(-all) : ""}.` : `Here you're inside the wide coil but outside the thin one, and outside a long coil there's no field. That leaves only ${num(B1)} millitesla.` },
      wrong: [
        { value: middle ? B1 + B2 * -s : Math.abs(all), why: middle ? `The currents go around ${same ? "the same way, so the fields help each other" : "opposite ways, so the fields work against each other"}.` : "You counted the thin coil too, but its field is only inside it, and here you're outside.", mistake: middle ? "lost-direction" : "rule-from-elsewhere", work: [middle ? `${num(B1)} ${same ? "−" : "+"} ${num(B2)} = ${num(B1 - s * B2)}` : `${signed}${all < 0 ? `, so the size is ${num(-all)}` : ""}`] },
        { value: B2, why: middle ? "That's the thin coil alone. The field of the wide one goes right through it." : "That's the field inside the thin coil, and here you're outside it.", mistake: middle ? "one-part-only" : "rule-from-elsewhere", work: [`1.257 × ${num(n2)} × ${I2} = ${num(1.257 * n2 * I2)} millionths of a tesla`] },
        { value: middle ? B1 : B1 + B2, why: middle ? "That's the wide coil alone. In here the thin one has a field too." : "You added both fields, but that only works if you're inside both coils.", mistake: middle ? "one-part-only" : "rule-from-elsewhere", work: [middle ? `1.257 × ${num(n1)} × ${I1} = ${num(1.257 * n1 * I1)} millionths of a tesla` : `${num(B1)} + ${num(B2)} = ${num(B1 + B2)}`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "millitesla", hint: "Take one coil at a time. Are you inside it or outside, and which way does its field point?" },
      solution: [`Wide coil: 1.257 × ${num(n1)} × ${I1} = ${num(1.257 * n1 * I1)} millionths of a tesla, or ${num(B1)} millitesla, everywhere inside it.`, `Thin coil: 1.257 × ${num(n2)} × ${I2} = ${num(1.257 * n2 * I2)} millionths, or ${num(B2)} millitesla, but only inside it. Outside a long coil there's no field.`, middle ? `Inside the thin coil you're inside both. The currents go ${same ? "the same way" : "opposite ways"}, so ${same ? "the fields add up" : "we subtract"}: ${signed} millitesla.` : `Between the coils you're inside the wide one and outside the thin one, so only the wide one counts: ${num(B1)} millitesla.`, ...(middle && all < 0 ? [`The minus sign means that the thin coil wins. The size is ${num(-all)} millitesla.`] : [])],
      sense: "Neither coil cares about the other. Work them out one at a time, and add up the fields that reach your place.",
      // Another way: the ring sum for the wide coil, and for the thin one the step in B across its winding, which is K n I.
      proof: () => { const wide = ringByRing(n1, I1, 0.08), thin = middle ? ringByRing(n2, I2, 0.02) : 0; return Math.abs(wide + s * thin) * 1e3; },
    });
  }
  const D = r.pick([2, 2.5, 3, 4, 5, 6]), L = r.pick([20, 30, 40, 50]), wire = r.pick([25, 40, 50, 60, 80, 100, 120, 150]), I = r.pick([1, 2, 3, 4]), once = PI * D * 0.01, N = wire / once, n = N / (L / 100), B = K * n * I * 1e3;
  if (N < 200 || N > 40 * L || L < 5 * D) return null;
  return either(r, {
    question: `${r.pick(PEOPLE)} has ${wire} m of thin wire and winds all of it evenly on a tube ${num(D)} cm in diameter and ${L} cm long. The wire carries ${amps(I)}. How strong is the field inside?`,
    right: { value: B, why: `One turn takes π × ${num(D / 100)} = ${num(once)} m of wire, so there are ${num(N)} turns, and n = ${num(N)} / ${num(L / 100)} = ${num(n)} on each meter. That gives ${num(B)} millitesla.` },
    wrong: [
      { value: K * N * I * 1e3, why: `${num(N)} is the total number of turns. The formula needs the turns on each meter, so divide by ${num(L / 100)} m.`, mistake: "whole-winding", work: [`1.257 × ${num(N)} × ${I} = ${num(1.257 * N * I)} millionths of a tesla`] },
      { value: (K * wire * I * 1e3) / (L / 100), why: "You used the meters of wire as if each meter were one turn.", mistake: "whole-winding", work: [`${wire} / ${num(L / 100)} = ${num(wire / (L / 100))}`, `1.257 × ${num(wire / (L / 100))} × ${I} = ${num((1.257 * wire * I) / (L / 100))} millionths of a tesla`] },
      { value: B / 2, why: "You used the diameter as the radius, so each turn came out twice as long as it really is.", mistake: "raw-number", work: [`2π × ${num(D / 100)} = ${num(2 * once)} m for each turn`, `${wire} / ${num(2 * once)} = ${num(N / 2)} turns`] },
    ],
    typed: { unit: "millitesla", hint: "How much wire does one turn take? That gives you the number of turns, and then the turns on each meter." },
    solution: [`Once around the tube is π times the diameter: 3.1416 × ${num(D / 100)} = ${num(once)} m.`, `So there's enough wire for ${wire} / ${num(once)} = ${num(N)} turns.`, `They are spread over ${num(L / 100)} m, which makes n = ${num(N)} / ${num(L / 100)} = ${num(n)} turns on each meter.`, `B = 1.257 × ${num(n)} × ${I} = ${num(1.257 * n * I)} millionths of a tesla, or ${num(B)} millitesla.`],
    sense: "A wider tube would use up the wire in fewer turns and give a weaker field. So here the width does matter, but only because it changes the number of turns.",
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
    question: `${who} writes down a vector potential in the plane of the floor: the part along x is ${Ax}, and the part along y is ${Ay}. What magnetic field does that give, with straight up counted as plus? Leave out the units.`,
    right: { text: num(B), value: B, why: `Along x, A_y grows by ${num(q)} for each unit. Along y, A_x changes by ${num(p)}. The curl is ${num(q)} − ${brackets(p)} = ${num(B)}, the same everywhere.` },
    wrong: [
      { text: num(q + p), value: q + p, why: "You added the two rates. In the curl you subtract the second one, because on a walk around a tiny square you lose what A_x gains.", mistake: "lost-direction", work: [`${num(q)} ${p < 0 ? "−" : "+"} ${num(Math.abs(p))} = ${num(q + p)}`] },
      ...(hard ? [{ text: num(-2 * own), value: -2 * own, why: "You used how A_y grows along y and how A_x grows along x. A part that grows along its own direction turns no wheel. You need A_y along x and A_x along y.", mistake: "a-is-not-b", work: [`${num(-own)} − ${brackets(own)} = ${num(-2 * own)}`] }] : []),
      { text: num(-B), value: -B, why: "You subtracted in the wrong order. How A_y grows along x comes first, and then you subtract how A_x grows along y.", mistake: "lost-direction", work: [`${num(p)} − ${brackets(q)} = ${num(-B)}`] },
      ...(extra ? [{ text: num(B + extra), value: B + extra, why: `The extra ${extra} is the same everywhere. It pushes both sides of a little paddle wheel equally, so it doesn't turn it.`, mistake: "a-is-not-b", work: [`${num(B)} + ${extra} = ${num(B + extra)}`] }] : []),
      { text: "It is different at every point", value: "varies", why: "A is different at every point, but it changes at the same rate everywhere, and those rates are what make B.", mistake: "a-is-not-b" },
    ],
    solution: [
      "The part of B that points straight up is (how fast A_y grows along x) − (how fast A_x grows along y).",
      `A_y = ${Ay} grows by ${num(q)} for each unit along x.${extra ? ` The ${extra} stays the same everywhere, so it doesn't count.` : ""}`,
      p === 0 ? "A_x is zero everywhere, so it doesn't change at all." : `A_x = ${Ax} changes by ${num(p)} for each unit along y.`,
      ...(hard ? ["The other two pieces grow along their own direction. They push a small paddle wheel equally on both sides, so they don't turn it."] : []),
      `${num(q)} − ${brackets(p)} = ${num(B)}.`,
    ],
    sense: p === 0 ? "All these arrows lie along the same direction, and there's still a field. A doesn't have to go around in circles to have a curl." : "Many other pairs of numbers give the same field. That's the freedom we have in A.",
    proof: () => round(turningOf((x, y) => [p * y + own * x, q * x + extra - own * y]), 6),
  };
}

const whichA: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const [way, back] = r.pick(WAYS), place = r.pick(["1 m to the side of it", "2 m to the side of it", "10 cm beside it", "a few centimeters beside it"]), thing = r.pick(["A straight piece of cable", "A straight copper bar in a power station", "A straight stretch of a wire"]);
      return {
        question: `${thing} carries current ${way}. It's part of a larger circuit. ${capital(place.replace(/ it$/, " this piece"))}, it adds a small arrow to A. Which way does that arrow point?`,
        right: [`${capital(way)}, like the current`, "Every bit of current adds to A an arrow in its own direction."],
        wrong: [["Around the piece, in a circle", "That's what B does. A copies the direction of the current itself.", "a-is-not-b"], ["Straight away from the piece", "That's what the electric field of a charge does. What a current adds to A points along the current.", "a-is-not-b"], [`${capital(back)}, against the current`, "There's no minus sign here. The piece adds j V/(4π ε₀ c² r), which points the way j points.", "lost-direction"]],
        solution: ["Each small piece of current adds j V/(4π ε₀ c² r) to A.", "The only arrow in that is j. Everything else is a number, and r is how far away you are.", `So the added arrow points like the current: ${way}.`],
        sense: "It didn't matter which side of the piece you're on, only how far away you are. That's why A is so easy to picture.",
        because: "Each of the three directions is its own charge problem. A current along one direction leaves the other two problems with no charge at all, so A only has a part along the current.",
      };
    },
    (r) => {
      const far = r.pick([2, 3, 4, 5]), way = r.pick(WAYS)[0];
      return {
        question: `A tiny piece of current flows ${way}. At 1 m from it, it adds a certain arrow to A. What does it add ${far} m away, in any direction?`,
        right: [`An arrow in the same direction, 1/${far} as long`, "It fades as one over the distance, like the voltage of a charge, and it always points the way the current does."],
        wrong: [[`An arrow in the same direction, 1/${far * far} as long`, "One over the square is right for B from a small piece, and for the field of a charge. A fades more slowly, like the voltage.", "wrong-power", [`${far}² = ${far * far}`]], ["It depends on whether you stand beside it or in front of it", "For B it does, but for A only the distance counts. There's no angle in the rule.", "a-is-not-b"], ["Nothing, because a field ends somewhere", "It keeps getting weaker, but it never ends.", "one-part-only"]],
        solution: ["The piece adds j V/(4π ε₀ c² r). Here r is below the line, and it isn't squared.", `So at ${far} times the distance, the arrow is 1/${far} as long.`, "There's no angle in the rule, so that's true in every direction."],
        sense: "The voltage of a small charge behaves the same way, because it follows the same equation.",
        because: "B is made of the rates at which A changes, and the slope of 1/r goes as 1/r². If A itself faded with the square, B would fade with the cube, and experiments with wires show that it doesn't.",
      };
    },
    (r) => {
      const arrow = r.pick(["north", "east", "up", "to the left"]);
      return {
        question: `In some region, all the arrows of A point ${arrow} and have the same length. What is the magnetic field there?`,
        right: ["Zero", "Nothing changes from place to place, so a small paddle wheel gets pushed equally on both sides and doesn't turn."],
        wrong: [[`It points ${arrow} too`, "B doesn't point along A. It tells you how A turns a paddle wheel, and here it doesn't turn one.", "a-is-not-b"], ["It circles around the arrows", "For that, A would have to be weaker on one side than on the other, but here it's the same everywhere.", "a-is-not-b"]],
        solution: ["B is the curl of A, which is how strongly A circulates around a tiny loop, for each unit of area.", "On one side of the loop A is with you, and on the opposite side it's just as strongly against you.", "So the sum is zero for every loop, and B = 0."],
        sense: "That's why you can always add the same arrow to A everywhere. B doesn't notice.",
        because: "A uniform A is the slope of a landscape that's one big tilted plane, and a slope never has a curl.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), what = r.pick(["one landscape whose slope is B", "a single number at each point whose slope is B", "a potential like the voltage, whose slope is B everywhere"]);
      return {
        question: `${who} is looking for ${what}, all around a wire with a current. Why can't there be one?`,
        right: ["B adds up to something once around the wire, but a slope always adds up to zero", "If you walk in a closed loop over a landscape, you end up at the height where you started."],
        wrong: [["Because B has no outflow", "That's true, and it's the reason there's an A. But it doesn't rule out a landscape. A uniform field has no outflow either, and it is a slope.", "a-is-not-b"], ["Because the magnetic field of a single wire is too weak to be the slope of anything", "The strength has nothing to do with it. What matters is the sum around a loop.", "one-part-only"]],
        solution: ["Walk once around the wire and add up B along the way. Ampère's law says you get I/(ε₀ c²), which isn't zero.", "Now walk a closed loop in any landscape and add up the slope along the way. You're back at the same height, so you get zero.", "The same field can't do both, so B around a wire isn't the slope of any landscape."],
        sense: "What does work is A, a field of arrows whose curl is B.",
        because: "The landscape would have to climb all the way around the wire and still end up where it began, like one of those impossible staircases in a drawing.",
      };
    },
  ],
  2: [
    (r) => {
      const [change, slope] = r.pick([["the same arrow at every point", true], ["the slope of a hilly landscape", true], ["the slope of the temperature in the room", true], ["the electric field of a few charges at rest", true], ["the flow of water that turns like a wheel", false], ["arrows that circle the origin and grow with the distance", false]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} has a correct A for a magnet and adds ${change} to it. What happens to the magnetic field that you get from it?`,
        right: slope ? ["It stays the same", "The added part doesn't circulate anywhere, so it adds nothing to the curl."] : ["It changes", "The added part does circulate around loops, so it has a curl, and that's an extra magnetic field."],
        wrong: slope
          ? [["It changes, because A has changed", "A has changed, but B is only its curl, and the added part has no curl.", "one-true-a"], ["It changes, but only where the added arrows are long", "Their length doesn't matter, only their circulation around small loops, and that's zero everywhere.", "a-is-not-b"]]
          : [["It stays the same, because we can choose any A we like", "Not quite any. You can only add something that doesn't circulate, and this does.", "rule-from-elsewhere"], ["It stays the same, because A can't be measured", "Its circulation around a loop can be, because that's the flux of B, and that has changed.", "a-is-not-b"]],
        solution: ["B is the curl of A, and the curl of a sum is the sum of the curls.", slope ? `So ask whether the added part circulates around any loop. It doesn't, because ${change === "the same arrow at every point" ? "what's with you on one side of the loop is against you on the other" : change.startsWith("the electric") ? "the field of charges at rest is the slope of a voltage" : "a slope adds up to zero around every closed path"}.` : `So ask whether the added part circulates around a loop. It does, because ${change.startsWith("the flow") ? "a paddle wheel in this water would turn" : "on a circle around the origin these arrows are with you all the way"}.`, slope ? "So its curl is zero, and B stays what it was." : "So its curl isn't zero, and it adds to B."],
        sense: "There's a lot of freedom in A, but it has a limit: you can only add the slope of a landscape.",
        because: slope ? "The flux of B through any loop is the circulation of A around it, and that number hasn't changed for any loop." : "The flux of B through a loop is the circulation of A around it, and for a loop around the middle that number has changed.",
      };
    },
    (r) => {
      const [way, back] = r.pick(WAYS), tube = r.pick(["In an old television tube, a beam of electrons flies", "In a laboratory, a beam of electrons flies through empty space", "In a cable, the electrons drift"]);
      return {
        question: `${tube} ${way}. Which way do the arrows point that they add to A?`,
        right: [capital(back), "Electrons are negative, so the current runs opposite to their motion, and A copies the current."],
        wrong: [[capital(way), "That's right for positive charges, but for electrons the current points the other way.", "lost-direction"], ["Around the path, in circles", "That's B. The arrows that a current adds to A run along it, not around it.", "a-is-not-b"], ["Nowhere: moving electrons are not a current", "Charge going by is a current, with or without a wire.", "only-wires"]],
        solution: ["A copies the direction of the current density j = ρ v.", `The electrons go ${way}, but their charge is negative, so ρ is below zero and j points ${back}.`, `So A points ${back}.`],
        sense: "Franklin chose plus and minus long before anyone knew about electrons, and that's why the current points opposite to their motion.",
        because: "Positive charge going the opposite way would be exactly the same current, so it would make exactly the same A.",
      };
    },
    (r) => {
      const [shape, twin] = r.pick([["a long thick copper rod, with the current spread evenly over its cross-section", "a long thick rod evenly filled with charge"], ["a long pipe, with the current flowing along its thin wall", "a long pipe with charge spread over its thin wall"], ["two long parallel wires with opposite currents", "two long parallel lines, one with positive charge and one with negative"], ["a wide flat sheet of metal, with the current flowing along it", "a wide flat sheet with charge spread evenly over it"]] as const);
      return {
        question: `You want to find A around ${shape}. Which problem about charges at rest has the same answer, up to a fixed factor?`,
        right: [`The voltage of ${twin}`, "The part of A along the current follows the same equation as the voltage, with current in place of charge. So put charge wherever current flows."],
        wrong: [[`The electric field of ${twin}`, "A matches the voltage, not the field. To get E you still have to take the slope, just as you take the curl of A to get B.", "a-is-not-b"], ["The voltage of one small charge in the middle of all that", "Every piece of the current adds to A, near or far. So the matching problem needs charge wherever current flows.", "one-part-only"]],
        solution: ["The current only runs along one direction, so A only has a part along that direction.", "That part follows ∇²A = −j/(ε₀ c²), and the voltage follows ∇²φ = −ρ/ε₀.", `So put charge in place of current, and you get ${twin}. If you know the voltage there, you know A.`],
        sense: "Every charge problem that anyone has ever solved now solves a magnet problem too.",
        because: "Both are the same kind of sum. Every small piece adds its amount divided by its distance, and the pieces are in the same places.",
      };
    },
    (r) => {
      const [task, tool, why, no, other, otherWhy] = r.pick([
        ["the field inside a very long, evenly wound coil", "Ampère's law with a rectangular path", "The coil is so regular that B is the same all along one side of the path, so one line gives you the result.", "Adding up every step of every turn", "The rule for a small loop far away", "You're inside this coil, and it's long. That rule is for places many widths away from a small one."],
        ["the field at one point above the middle of a single round loop", "Adding up the steps with Biot and Savart", "It's one point near a wire with a simple shape. All the steps are equally far away, which makes the sum short.", "Ampère's law with a circle around the point", "The rule for a long coil, n I/(ε₀ c²)", "That one needs turns going on far to both sides, and here there's only one turn."],
        ["the whole field of an oddly bent coil, using a computer", "Finding A first, and then its curl", "In the sum for A only the distances matter, not the angles, so it's quick to add up at many points.", "Ampère's law with a path through the coil", "The rule for a long straight wire, at every point", "It only works for a wire that keeps going straight, and this one has bends everywhere."],
        ["the field 3 cm from a long straight cable", "Ampère's law with a circle around the cable", "B is the same all around the circle, so all you have to do is divide.", "The rule for a small loop far away", "The rule for the middle of a ring", "In a ring all the wire is equally close to you, but a straight cable runs off to both sides."],
      ] as const);
      return {
        question: `You want ${task}. Which is the shortest way that works?`,
        right: [tool, why],
        wrong: [[no, no.startsWith("Adding") ? "That would give the right field, but the coil is so regular that you can skip all that adding." : no.startsWith("The rule") ? "A long straight cable isn't a small loop, and you're close to it." : "Ampère's law is true here too, but it only gives you the sum along the path, and here B isn't the same all along it.", "rule-from-elsewhere"], [other, otherWhy, "rule-from-elsewhere"]],
        solution: ["Ask how regular the shape is.", "If B has to be the same all along a path, Ampère's law gives it in one line.", `If not, you add things up: B itself for one point near a simple wire, or A for a whole region or an awkward shape.`, `So here the shortest way is this: ${tool.startsWith("Amp") ? tool : tool.charAt(0).toLowerCase() + tool.slice(1)}.`],
        sense: "Every method that applies here gives the same field. Some just take more work.",
        because: "Go through the others. Each one is made for a different shape or place, or leaves you with a sum that you can't take apart, or makes you add up what a regular shape gives you for free.",
      };
    },
  ],
  3: [
    (r) => {
      const I = r.pick([2, 5, 10, 20]), d = r.pick([4, 6, 10]), who = r.pick(PEOPLE);
      return {
        question: `Two long parallel wires, ${d} cm apart, carry ${I} amperes each, in opposite directions. ${who} adds up A from both wires and finds that it cancels halfway between them. What is B there?`,
        right: ["Twice as strong as from one wire", "A is zero there, but it changes quickly as you step across. Between opposite currents the two fields point the same way."],
        wrong: [["Zero, because A is zero there", "B isn't the size of A, it's how fast A changes. At this point A is passing through zero on its way from plus to minus.", "a-is-not-b"], ["Zero, because the currents are opposite", "Curl your right hand around each wire. Between them, your fingers point the same way both times.", "lost-direction"]],
        solution: ["A points one way near one wire and the opposite way near the other, so halfway between them it cancels.", "But B is the slope of A across the gap, and A is changing from one sign to the other there, so its slope isn't zero.", "By the right-hand rule, the two fields point the same way there. The distances are equal, so together they give twice what one wire gives."],
        sense: "A road can be right at sea level, at height zero, and still be steep.",
        because: `Point your right thumb along each current in turn. At the middle, ${d / 2} cm from either wire, your fingers go through the gap in the same direction both times.`,
      };
    },
    (r) => {
      const thing = r.pick(["a small round loop", "a small square coil", "a tiny ring magnet"]);
      return {
        question: `Far above ${thing}, exactly on its axis, A is zero. What about B at that point?`,
        right: ["It's stronger than at the same distance to the side", "A runs in circles around the axis, and its arrows get longer as you step away from it. That's what a curl looks like."],
        wrong: [["It is zero there, just like A", "Being zero at one point doesn't tell you anything. Look at the arrows around that point, and you'll see them circle.", "a-is-not-b"], ["It's weaker than at the same distance to the side", "It's the other way around. On the axis B is twice as strong as at the same distance beside the loop.", "which-place"]],
        solution: ["On the axis, what opposite sides of the loop add to A cancels, so A = 0 there.", "Take a step to the side, and A isn't zero anymore. It circles the axis and grows with the distance from it.", "That's the same picture as A = B r/2 inside a coil. It has a curl, so B isn't zero.", "The rule for the axis gives 2 μ/(4π ε₀ c² r³), the strongest field there is at this distance."],
        sense: "The water at the very center of a whirlpool stays in place, and yet that's where a paddle wheel spins.",
        because: "The circulation of A around a tiny circle centered on the axis isn't zero, and that's the flux of B through the circle.",
      };
    },
    (r) => {
      const s = r.pick([1, 2, 3]), names = r.some(PEOPLE, 2);
      return {
        question: `For a uniform field pointing up, ${names[0]} uses an A that circles around a point in the garden, and ${names[1]} uses one that circles around a point ${s} km away. Who has the right A?`,
        right: ["Both, because the two differ by the same arrow everywhere", "Moving the center of the circles only adds a constant arrow to A, and that has no curl."],
        wrong: [["Neither, because a uniform field has no center, so A can't have one", "It's true that the field has no center. But A only has to give the right curl, so you can put its center wherever you like.", "one-true-a"], ["The one whose center is where the magnet is", "Any center will do, because the curl of these arrows is the same at every point.", "one-true-a"]],
        solution: ["The arrows that circle the origin are (−B y/2, B x/2). For another center, you count x and y from there.", "That only subtracts constant numbers from x and y, so the two sets differ by the same arrow at every point.", "A constant arrow has no curl, so both give the same B everywhere."],
        sense: "In the same way, two maps can count height from different seas and still show the same slopes.",
        because: "Walk around any flower bed with either A. For both of them, the sum along the path is the area of the bed times B.",
      };
    },
    (r) => {
      const room = r.pick(["a room", "a box", "a hall"]), who = r.pick(PEOPLE);
      return {
        question: `${who} finds that there is no magnetic field anywhere in ${room}. Does it follow that A is zero there?`,
        right: ["No, only that A has no curl there", "B is the curl of A. Even where there's no curl, A can still be there, as it is outside a long coil."],
        wrong: [["Yes, because A comes from B", "It's the other way around, since B is the curl of A. And A = 0 isn't the only A with no curl. There are many.", "a-is-not-b"], ["Yes, or else someone could measure it", "What you can measure is the sum of A around a closed loop, and that doesn't pin down the arrows.", "one-true-a"]],
        solution: ["B = 0 means that the curl of A is zero at every point.", "A uniform A has no curl, and neither does the circling A outside a long coil. So there are many possibilities.", "Any of them could be the A in there, and measuring B doesn't tell you which one."],
        sense: "In the next lesson you'll see that electrons can notice an A like this, by going around a coil that they never touch.",
        because: "Put a long coil through the middle of a doughnut-shaped room. No field gets into the room, and yet the sum of A once around it is the flux in the coil, so A can't be zero.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [thing, sort] = r.pick([["a square loop", "spread out from one corner"], ["a bent wire", "spread out from the bend"], ["a horseshoe magnet", "spread out from the middle"]] as const);
      return {
        question: `${who} has found an A for ${thing}, and it gives the right B everywhere. But its arrows ${sort}, so ∇·A isn't zero there. Does ${who} have to start over?`,
        right: ["No, its curl is right and that's enough", "The outflow of A has no effect on B. You only need ∇·A = 0 for the simple rule with one over the distance, and if you want that, you can add the slope of a landscape to get rid of the outflow."],
        wrong: [["Yes, ∇·B is zero, so ∇·A must be zero too", "Those are two different fields. B has no outflow whichever A you use, because a curl never has any.", "a-is-not-b"], ["Yes, because there is only one correct A", "There are endlessly many, all with the same curl. We choose the one with no outflow because it makes the work easier.", "one-true-a"]],
        solution: ["An A only has to do one thing, and that's to have B as its curl. This one does.", "Its outflow is up to us. We choose ∇·A = 0 because then the law for currents turns into ∇²A = −j/(ε₀ c²), which is three charge problems.", `So ${who} is done. To use the simple rule later, ${who} can add a slope that flows in just as much as A flows out.`],
        sense: "It's like choosing where height zero is. Some choices are handier than others, but none of them is wrong.",
        because: "Use this A to work out the flux of B through any loop, by adding it up around the edge. It comes out right for every loop, and that's all anyone can test.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), a = r.pick([3, 5, 8, 12]);
      return {
        question: `${who} tells you: “At this point A is ${a} units long and points east.” What does that tell you about B at this point?`,
        right: ["Nothing, since B depends on how A changes", "B is the curl of A, and a single arrow doesn't tell you whether its neighbors are different."],
        wrong: [[`B is ${a} units too, at a right angle to it`, "The size of A doesn't tell you how fast it changes.", "a-is-not-b"], ["B points east", "They don't share a direction. Beside a wire, A runs along it and B goes around it.", "a-is-not-b"], ["B isn't zero, because A isn't", "Outside a long coil, A isn't zero but B is.", "a-is-not-b"]],
        solution: ["B_z = (how fast A_y grows along x) − (how fast A_x grows along y).", "Both of those are rates, and to get a rate you need A in at least two places.", `With the same ${a} units here, B could be zero, if all the neighbors are alike, or it could be very strong.`],
        sense: "Knowing that you're 300 m above the sea doesn't tell you how steep the hill is.",
        because: "Add a constant arrow everywhere, and you can make A at this point anything you like while B stays the same. So this one arrow can't tell you B.",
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
      question: `A long coil with a radius of ${a} cm has a uniform field of ${B} T inside. How large is A ${x} cm from the axis?`,
      right: { value: A * 1e3, why: `A circle of ${x} cm lies inside the coil. Its flux is π r² B and its length is 2π r, so A = B r/2 = ${B} × ${m} / 2 = ${num(A)}.` },
      wrong: [
        { value: ((B * a * a) / 1e4 / (2 * m)) * 1e3, why: `You used the flux of the whole coil. But the circle through your point has a radius of only ${x} cm, and only the flux inside that circle counts.`, mistake: "rule-from-elsewhere", work: [`${B} × ${a / 100}² / (2 × ${m}) = ${num((B * a * a) / 1e4 / (2 * m))}`] },
        { value: PI * m * m * B * 1e3, why: "That's the flux through the circle, B times its area. Divide it by the length of the circle to get A.", mistake: "stopped-early", work: [`π × ${m}² × ${B} = ${num(PI * m * m * B)}`] },
        { value: A * 1e5, why: `You used ${x}, which is in centimeters. In meters it's ${m}.`, mistake: "raw-number", work: [`${B} × ${x} / 2 = ${num((B * x) / 2)}`] },
        { value: 2 * A * 1e3, why: "A factor of 2 got lost. The area is π r² and the length is 2π r, so dividing leaves r/2, not r.", mistake: "upside-down", work: [`${B} × ${m} = ${num(B * m)}`] },
      ],
      typed: { unit: MTM, hint: "Draw a circle through your point. How much flux goes through it, and how long is it?" },
      solution: [`Draw a circle of radius ${m} m around the axis. The flux through it is its area times B: π × ${m}² × ${B} = ${num(PI * m * m * B)}.`, `A runs along this circle all the way around, so A × 2π × ${m} has to be the same number.`, `A = ${num(PI * m * m * B)} / ${num(2 * PI * m)} = ${num(A)}, or ${num(A * 1e3)} thousandths of T·m.`],
      sense: `On the axis A is zero, and it grows in a straight line out to the wire. There, at ${a} cm, it reaches ${num((B * a) / 200 * 1e3)} × 10⁻³ T·m.`,
      proof: () => fromStrips(B, a / 100, m) * 1e3,
    });
  }
  if (kind === 1) {
    const w = r.pick([4, 5, 10, 20, 25, 30, 40]), h = r.pick([3, 5, 6, 10, 15, 20, 50]), B = r.pick([0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 1.5]), S = (w * h) / 1e4, F = B * S, share = r.pick([0, 0.3, 0.5, 0.8]);
    return either(r, {
      question: `A uniform field of ${B} T points straight up out of a table. You walk once around a rectangle of ${w} cm by ${h} cm drawn on the table, and add up A along the way. What do you get?`,
      right: { value: F * 1e3, why: `The sum of A around a loop is the flux of B through it: ${B} × ${w / 100} × ${h / 100} = ${num(F)}. You'd get that with any A that gives this field.` },
      wrong: [
        { value: (B * 2 * (w + h)) / 100 * 1e3, why: `You multiplied B by the length of the path. But B is at right angles to the path, and what we add up along it is A.`, mistake: "a-is-not-b", work: [`2 × (${w / 100} + ${h / 100}) = ${num((2 * (w + h)) / 100)} m`, `${B} × ${num((2 * (w + h)) / 100)} = ${num((B * 2 * (w + h)) / 100)}`] },
        { value: F * 1e5, why: "You divided the square centimeters by 100, but a square meter has 10,000 of them.", mistake: "raw-number", work: [`${w} × ${h} / 100 = ${num((w * h) / 100)}`, `${B} × ${num((w * h) / 100)} = ${num((B * w * h) / 100)}`] },
        { value: F * 5e2, why: "The half belongs to the size of A at one point, A = B r/2. There's no half in the sum around the loop.", mistake: "rule-from-elsewhere", work: [`${B} × ${num(S)} / 2 = ${num(F / 2)}`] },
      ],
      typed: { unit: "thousandths of T·m²", hint: "You don't need to know A at all. What goes through the rectangle?" },
      solution: ["The circulation of A around a loop is the flux of B through it. That's true for a loop of any shape.", `The area is ${w / 100} × ${h / 100} = ${num(S)} m².`, `B goes straight through, so the flux is ${B} × ${num(S)} = ${num(F)}, or ${num(F * 1e3)} thousandths of T·m².`],
      sense: "Someone else might use a different A, with different arrows along each side of the rectangle. The four sides together still give the same number.",
      // Another way: take a real A for this field and walk along the four sides.
      proof: () => { const sides = turningOf((x, y) => [-share * B * y, (1 - share) * B * x], 0.4, 0.2, 1); return sides * S * 1e3; },
    });
  }
  const rad = r.pick([2, 3, 4, 5, 8, 10]), A = r.pick([2, 3, 4, 5, 6, 8]), m = rad / 100, B = (2 * A) / 1e3 / m, sum = 2 * PI * m * A;
  return either(r, {
    question: `Everywhere on a circle with a radius of ${rad} cm, A runs along the circle and has the size ${A} thousandths of T·m. How strong is the average magnetic field through the circle?`,
    right: { value: B * 1e3, why: `Once around, A adds up to 2π × ${m} × ${A} = ${num(sum)} thousandths. That's the flux, and divided by the area ${num(PI * m * m)} m² it gives ${num(B)} T.` },
    wrong: [
      { value: B * 500, why: "A factor of 2 got lost. The length is 2π r and the area is π r², so dividing leaves 2/r.", mistake: "upside-down", work: [`${A} / ${m} = ${num(A / m)}`] },
      { value: sum, why: "That's the flux through the circle. B is the flux for each square meter, so divide by the area.", mistake: "stopped-early", work: [`2π × ${m} × ${A} = ${num(sum)}`] },
      { value: B * 10, why: `You used ${rad} for the radius, but in meters it's ${m}.`, mistake: "raw-number", work: [`2 × ${A} / ${rad} = ${num((2 * A) / rad)}`] },
    ],
    typed: { unit: "millitesla", hint: "Add up A around the circle first, which gives you the flux. Then divide by the area." },
    solution: [`The path is 2π × ${m} = ${num(2 * PI * m)} m long, and A is with you all the way: ${num(2 * PI * m)} × ${A} = ${num(sum)} thousandths of T·m².`, `This is the flux of B through the circle. Its area is π × ${m}² = ${num(PI * m * m)} m².`, `B = ${num(sum)} / ${num(PI * m * m)} = ${num(B * 1e3)} millitesla.`],
    sense: "The field could be stronger in some parts of the circle than in others. The sum around the edge only tells you the total.",
    proof: () => { const small = turningOf((x, y) => [(-A * y) / m, (A * x) / m], 0, 0, m / 10); return small; },
  });
}

function loopOutside(r: Random): Made | null {
  const a = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), x = r.pick([3, 4, 5, 6, 8, 10, 12, 15, 20]), B = r.pick([0.02, 0.05, 0.1, 0.15, 0.2, 0.4, 0.5]), ma = a / 100, m = x / 100, flux = PI * ma * ma * B, A = (B * ma * ma) / (2 * m);
  if (x < 1.4 * a) return null;
  const kind = r.int(0, 3), start = `A long coil has a radius of ${num(a)} cm and a uniform field of ${B} T inside.`;
  if (kind < 2) return either(r, {
    question: `${start} What is A ${x} cm from its axis?`,
    right: { value: A * 1e3, why: `The circle of ${x} cm catches the whole flux of the coil, π a² B. Divide by 2π r, and you get ${B} × ${num(ma)}² / (2 × ${m}) = ${num(A)}.` },
    wrong: [
      { value: ((B * m) / 2) * 1e3, why: "That rule works inside the coil, where the field fills the whole circle. Here a large part of the circle has no field in it.", mistake: "rule-from-elsewhere", work: [`${B} × ${m} / 2 = ${num((B * m) / 2)}`] },
      { value: 0, why: "B is zero out there, but A isn't. Once around the circle, it has to add up to the flux in the coil.", mistake: "a-is-not-b", work: ["No field outside, so no A outside"] },
      { value: flux * 1e3, why: "That's the flux of the coil. Divide it by the length of the circle to get A.", mistake: "stopped-early", work: [`π × ${num(ma)}² × ${B} = ${num(flux)}`] },
      { value: A * 1e5, why: "You used the lengths in centimeters. One of them is left over on top, so the result is 100 times too large.", mistake: "raw-number", work: [`${B} × ${num(a)}² / (2 × ${x}) = ${num((B * a * a) / (2 * x))}`] },
    ],
    typed: { unit: MTM, hint: "Draw a circle through your point. How much of it does the field fill?" },
    solution: [`Draw a circle of ${m} m around the axis. The field only fills the middle of it, out to ${num(ma)} m.`, `Flux through the circle: π × ${num(ma)}² × ${B} = ${num(flux)} T·m².`, `That equals A times the length of the circle, 2π × ${m} = ${num(2 * PI * m)} m.`, `A = ${num(flux)} / ${num(2 * PI * m)} = ${num(A)}, or ${num(A * 1e3)} thousandths of T·m.`],
    sense: `At the wire, ${num(a)} cm out, A is ${num((B * ma) / 2 * 1e3)} × 10⁻³ T·m, its largest value. Here it's less, as it should be.`,
    proof: () => fromStrips(B, ma, m) * 1e3,
  }, 0.35);
  if (kind === 2) return either(r, {
    question: `${start} You walk around it once on a circle with a radius of ${x} cm, where there's no field, and add up A along the way. What do you get?`,
    right: { value: flux * 1e3, why: `The sum around the loop is the flux through it, and all the flux is in the coil: π × ${num(ma)}² × ${B} = ${num(flux)}.` },
    wrong: [
      { value: PI * m * m * B * 1e3, why: `You filled the whole circle with field, but the field only reaches out to ${num(a)} cm.`, mistake: "rule-from-elsewhere", work: [`π × ${m}² × ${B} = ${num(PI * m * m * B)}`] },
      { value: 0, why: "There's no B along your path, but there's some inside your loop, and the sum of A equals that flux.", mistake: "a-is-not-b", work: ["No field on the way, so nothing adds up"] },
      { value: A * 1e3, why: "That's A at each point of the path. You still have to add it up over the whole length.", mistake: "stopped-early", work: [`${B} × ${num(ma)}² / (2 × ${m}) = ${num(A)}`] },
    ],
    typed: { unit: "thousandths of T·m²", hint: "The circulation of A is the flux of B through the loop. Where is there any flux?" },
    solution: ["The circulation of A around a loop is the flux of B through it.", `The field is only inside the coil, over an area of π × ${num(ma)}² = ${num(PI * ma * ma)} m².`, `So the flux is ${num(PI * ma * ma)} × ${B} = ${num(flux)}, or ${num(flux * 1e3)} thousandths of T·m². The ${x} cm don't matter.`],
    sense: "On a wider circle A is weaker but the path is longer, and the two cancel exactly.",
    proof: () => fromStrips(B, ma, m) * 2 * PI * m * 1e3,
  }, 0.4);
  const far = r.pick([2, 3, 4, 5, 10]), inside = r.chance(0.35), v = inside ? 1 / far : far;
  return either(r, {
    question: inside ? `${start} A is largest right at the wire. How far from the axis, still inside, is it 1/${far} of that?` : `${start} A is largest right at the wire. How far from the axis, outside, has it fallen to 1/${far} of that?`,
    right: { value: a * v, why: inside ? `Inside, A grows in step with the distance, so you find 1/${far} of the value at 1/${far} of the radius: ${num(a)} / ${far} = ${num(a * v)} cm.` : `Outside, A fades as one over the distance, so at ${far} times the radius 1/${far} is left: ${num(a)} × ${far} = ${num(a * v)} cm.` },
    wrong: [
      { value: inside ? a * far : a / far, why: inside ? "That's outside the coil. A does have the same value there, but the question asks for the place inside." : "That's inside the coil. A does have the same value there, but the question asks for the place outside.", mistake: "rule-from-elsewhere", work: [inside ? `${num(a)} × ${far} = ${num(a * far)} cm` : `${num(a)} / ${far} = ${num(a / far)} cm`] },
      { value: inside ? a / Math.sqrt(far) : a * Math.sqrt(far), why: inside ? "You let A grow with the square of the distance. The flux does that, but the path gets longer too, so only one power is left." : "You let A fade with the square of the distance, but it fades as one over the distance itself.", mistake: "wrong-power", work: [inside ? `${num(a)} / √${far} = ${num(a / Math.sqrt(far))} cm` : `${num(a)} × √${far} = ${num(a * Math.sqrt(far))} cm`] },
      { value: inside ? a * (1 - 1 / far) : a * (far + 1), why: inside ? "You went that fraction of the way in from the wire. Count from the axis, where A is zero." : "You counted the distance from the wire, but the rule counts it from the axis.", mistake: "one-part-only", work: [inside ? `${num(a)} − ${num(a / far)} = ${num(a * (1 - 1 / far))} cm` : `${num(a)} + ${far} × ${num(a)} = ${num(a * (far + 1))} cm`] },
    ],
    typed: { unit: "cm", hint: inside ? "Inside, A = B r/2. How does that change with r?" : "Outside, A = B a²/(2 r). How does that change with r?" },
    solution: inside ? ["Inside the coil A = B r/2, so it grows in step with the distance from the axis.", `At the wire, r is ${num(a)} cm. For 1/${far} of the value you need 1/${far} of the distance.`, `${num(a)} / ${far} = ${num(a * v)} cm.`] : ["Outside the coil A = B a²/(2 r): the flux stays the same, and the circle gets longer.", `At the wire, r is ${num(a)} cm. For 1/${far} of the value you need ${far} times the distance.`, `${num(a)} × ${far} = ${num(a * v)} cm.`],
    sense: inside ? `The same value turns up once more outside, at ${num(a * far)} cm. By then A is on its way down again.` : "Out there A fades slowly and never quite ends, while B stops right at the winding.",
    proof: () => { const top = (B * ma) / 2, f = (q: number) => fromStrips(B, ma, q) - top / far; return 100 * (inside ? solve(f, ma * 0.01, ma * 0.9) : solve(f, ma * 1.2, ma * 30)); },
  }, 0.3);
}

function loopStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const a1 = r.pick([1, 1.5, 2, 3]), a2 = r.pick([4, 5, 6, 8]), x = r.pick([10, 12, 15, 20, 25]), B1 = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), B2 = r.pick([0.01, 0.02, 0.04, 0.05, 0.08]), same = r.chance(0.35), s = same ? 1 : -1, p1 = (a1 * a1 * B1) / 1e4, p2 = (a2 * a2 * B2) / 1e4, all = p2 + s * p1, A = Math.abs(all) / (2 * x / 100);
    if (Math.abs(all) < 0.2 * Math.max(p1, p2)) return null;
    return either(r, {
      question: `Two long coils share one axis. The wide one has a radius of ${a2} cm and gives ${B2} T inside by itself. The thin one has a radius of ${num(a1)} cm and gives ${B1} T inside by itself. The two currents go around ${same ? "the same way" : "opposite ways"}. How large is A ${x} cm from the axis, outside both coils?`,
      right: { value: A * 1e3, why: `The circle catches both fluxes, π × ${num(p2)} and π × ${num(p1)}. ${same ? "They add up" : "They work against each other"}. Divide by 2π × ${x / 100}, and you get ${num(A)}.` },
      wrong: [
        { value: (Math.abs(p2 - s * p1) / (2 * x / 100)) * 1e3, why: same ? "You subtracted one flux from the other, but the currents go around the same way, so the fluxes add." : "You added the two fluxes, but the currents go opposite ways, so one flux goes up and the other goes down.", mistake: "lost-direction", work: [`${num(p2)} ${same ? "−" : "+"} ${num(p1)} = ${num(p2 - s * p1)}`, `${num(Math.abs(p2 - s * p1))} / (2 × ${x / 100}) = ${num(Math.abs(p2 - s * p1) / (2 * x / 100))}`] },
        { value: (Math.abs(B2 + s * B1) * a2 * a2) / 1e4 / (2 * x / 100) * 1e3, why: `You let the field of the thin coil fill the wide one, but it only reaches out to ${num(a1)} cm.`, mistake: "rule-from-elsewhere", work: [`${B2} ${same ? "+" : "−"} ${B1} = ${num(B2 + s * B1)} T`, `${num(Math.abs(B2 + s * B1))} × ${a2 / 100}² / (2 × ${x / 100}) = ${num((Math.abs(B2 + s * B1) * a2 * a2) / 1e4 / (2 * x / 100))}`] },
        { value: (p2 / (2 * x / 100)) * 1e3, why: "The thin coil is missing. It's small, but its field is strong, so its flux counts.", mistake: "one-part-only", work: [`${num(p2)} / (2 × ${x / 100}) = ${num(p2 / (2 * x / 100))}`] },
      ],
      typed: { unit: MTM, hint: "Find the flux of each coil separately, using its own radius. Then combine them with the right sign." },
      solution: [`Flux of the wide coil: π × ${a2 / 100}² × ${B2} = π × ${num(p2)}.`, `Flux of the thin coil: π × ${num(a1 / 100)}² × ${B1} = π × ${num(p1)}. It points ${same ? "the same way" : "the other way"}.`, `Together π × (${num(p2)} ${same ? "+" : "−"} ${num(p1)}) = ${all < 0 ? `−π × ${num(-all)}, and we need the size of that` : `π × ${num(all)}`}.`, `Once around at ${x / 100} m, A × 2π × ${x / 100} has to be this flux. So A = ${num(Math.abs(all))} / (2 × ${x / 100}) = ${num(A)}, or ${num(A * 1e3)} thousandths of T·m.`],
      sense: same ? "The thin coil's strong field covers a smaller area, so its flux can still be the smaller one." : "If you chose the two currents so that the fluxes were equal and opposite, even A would vanish out here.",
      proof: () => Math.abs(fromStrips(B2, a2 / 100, x / 100) + s * fromStrips(B1, a1 / 100, x / 100)) * 1e3,
    });
  }
  if (kind === 1) {
    const n = r.pick([1000, 2000, 2500, 4000, 5000]), I = r.pick([1, 2, 3, 4, 5]), a = r.pick([1, 2, 2.5, 3, 4]), out = r.chance(0.6), x = out ? r.pick([5, 6, 8, 10, 12]) : r.pick([0.5, 1, 1.5, 2, 3]), B = K * n * I, m = x / 100, ma = a / 100, A = out ? (B * ma * ma) / (2 * m) : (B * m) / 2;
    if (out ? x < 1.4 * a : x > 0.8 * a) return null;
    const other = out ? (B * m) / 2 : (B * ma * ma) / (2 * m);
    return either(r, {
      question: `A long coil with a radius of ${num(a)} cm has ${num(n)} turns on each meter and carries ${amps(I)}. How large is A ${num(x)} cm from its axis?`,
      right: { value: A * 1e6, why: `Inside, B is ${num(B * 1e3)} millitesla. The point is ${out ? "outside, so the circle catches the whole flux of the coil" : "inside, so only the flux within its circle counts"}, and A = ${num(A)}.` },
      wrong: [
        { value: other * 1e6, why: out ? "That's the rule for a point inside, where the field fills the whole circle. Your point is outside." : "That's the rule for a point outside. Your circle is smaller than the coil, so it only catches part of the flux.", mistake: "rule-from-elsewhere", work: [out ? `${num(B)} × ${m} / 2 = ${num(other)}` : `${num(B)} × ${num(ma)}² / (2 × ${m}) = ${num(other)}`] },
        { value: B * 1e6, why: "That's B inside the coil, in millionths of a tesla. Now you still have to find A.", mistake: "stopped-early", work: [`1.257 × ${num(n)} × ${I} = ${num(1.257 * n * I)}`] },
        { value: A * 1e8, why: "You used the lengths in centimeters. In meters the result is 100 times smaller.", mistake: "raw-number", work: [`${out ? `${num(B)} × ${num(a)}² / (2 × ${num(x)})` : `${num(B)} × ${num(x)} / 2`} = ${num(A * 100)}`] },
      ],
      typed: { unit: "millionths of T·m", hint: "First find B inside, from the turns and the current. Then draw the circle through your point. How much flux goes through it?" },
      solution: [`Inside the coil B = 1.257 × ${num(n)} × ${I} = ${num(1.257 * n * I)} millionths of a tesla, which is ${num(B)} T.`, out ? `The circle of ${num(x)} cm goes around the whole coil. Its flux is π × ${num(ma)}² × ${num(B)}.` : `The circle of ${num(x)} cm lies inside the coil. Its flux is π × ${num(m)}² × ${num(B)}.`, `Divide by its length, 2π × ${num(m)}. The π cancels: A = ${out ? `${num(B)} × ${num(ma)}² / (2 × ${num(m)})` : `${num(B)} × ${num(m)} / 2`} = ${num(A)}.`, `That is ${num(A * 1e6)} millionths of T·m.`],
      sense: `The largest A is at the wire: ${num((B * ma) / 2 * 1e6)} millionths. Yours is less, as it has to be anywhere else.`,
      proof: () => fromStrips(ringByRing(n, I, ma), ma, m) * 1e6,
    });
  }
  const I = r.pick([2, 5, 10, 20, 50, 100]), r1 = r.pick([1, 2, 4, 5, 10]), k = r.pick([2, 3, 4, 5, 6]), r2 = r1 * k, L = r.pick([10, 20, 25, 30, 50]), F = 2e-7 * I * Math.log(k) * (L / 100), near = (2e-7 * I) / (r1 / 100), width = (r2 - r1) / 100;
  return either(r, {
    question: `A long straight cable carries ${I} amperes. A rectangular frame lies beside it in the same plane. Two of its sides, each ${L} cm long, run parallel to the cable, one ${r1} cm and the other ${r2} cm away from it. Use A to find the flux of B through the frame.`,
    right: { value: F * 1e6, why: `Only the two sides parallel to the cable count, because A runs along it. A falls by 0.2 millionths × ${I} × ln ${k} between them, and times ${num(L / 100)} m that's ${num(F * 1e6)} millionths.` },
    wrong: [
      { value: near * width * (L / 100) * 1e6, why: "You used the field at the near side for the whole frame, but farther out it's weaker.", mistake: "one-part-only", work: [`0.2 × ${I} / ${r1 / 100} = ${num(near * 1e6)} millionths of a tesla`, `${num(near * 1e6)} × ${num(width)} × ${num(L / 100)} = ${num(near * width * (L / 100) * 1e6)}`] },
      { value: 2e-7 * I * Math.log(k) * 1e6, why: `That's how much A falls from one side to the other. The sides are ${num(L / 100)} m long, so multiply by that.`, mistake: "stopped-early", work: [`0.2 × ${I} × ${num(Math.log(k), 5)} = ${num(0.2 * I * Math.log(k))}`] },
      { value: 2e-7 * I * Math.log10(k) * (L / 100) * 1e6, why: "You used the “log” key, which is the logarithm to base 10. Here you need the natural one, “ln”.", mistake: "upside-down", work: [`log ${k} = ${num(Math.log10(k), 5)}`, `0.2 × ${I} × ${num(Math.log10(k), 5)} × ${num(L / 100)} = ${num(0.2 * I * Math.log10(k) * (L / 100))}`] },
      { value: 2e-7 * I * k * (L / 100) * 1e6, why: `You used the ratio ${k} itself. A goes with the logarithm of the distance, so use ln ${k}.`, mistake: "wrong-power", work: [`0.2 × ${I} × ${k} × ${num(L / 100)} = ${num(0.2 * I * k * (L / 100))}`] },
    ],
    typed: { unit: "millionths of T·m²", hint: "The flux is the circulation of A around the frame, and A = −(I/(2π ε₀ c²)) ln r. The number I/(2π ε₀ c²) is 0.2 millionths for each ampere." },
    solution: ["The flux of B through the frame is the circulation of A around it. A runs parallel to the cable, so the two sides at right angles to it give nothing.", `A = −(I/(2π ε₀ c²)) ln r. Between ${r1} cm and ${r2} cm it falls by 0.2 millionths × ${I} × (ln ${r2} − ln ${r1}).`, `ln ${r2} − ln ${r1} = ln ${k} = ${num(Math.log(k), 5)}. So A falls by ${num(0.2 * I * Math.log(k))} millionths of T·m.`, `You go along one side with A and come back along the other against it: ${num(0.2 * I * Math.log(k))} × ${num(L / 100)} = ${num(F * 1e6)} millionths of T·m².`],
    sense: `If the field were as strong everywhere as at the near side, you'd get ${num(near * width * (L / 100) * 1e6)}, so the true number has to be smaller.`,
    // Another way: cut the frame into thin strips and add up B times area.
    proof: () => area((x) => ((K * I) / (2 * PI * x)) * (L / 100), r1 / 100, r2 / 100) * 1e6,
  });
}

/* ---------- 4. Whatever carries charge past you ---------- */

const RINGS = ["A plastic ring", "A rubber tire", "A glass ring", "A ring of hard rubber", "A paper hoop"] as const;
function spinCurrent(r: Random): Made | null {
  const q = r.pick([2, 5, 8, 10, 20, 25, 40, 50]), f = r.pick([5, 10, 15, 20, 30, 40, 50, 100]), rad = r.pick([5, 10, 20]);
  return either(r, {
    question: `${r.pick(RINGS)} with a radius of ${rad} cm carries ${q} billionths of a coulomb, spread evenly around it. It spins ${f} times each second. How large is the current that goes around?`,
    right: { value: q * f, why: `Watch one spot beside the ring. In a second the whole charge goes by ${f} times: ${f} × ${q} = ${num(q * f)} billionths of a coulomb each second.` },
    wrong: [
      { value: q, why: "That's the charge. The current is how much charge goes by in a second, and the whole ring goes by many times.", mistake: "stopped-early", work: [`${q} billionths of a coulomb go around`] },
      { value: q / f, why: "You divided, but a ring that spins faster brings more charge past you each second, not less.", mistake: "upside-down", work: [`${q} / ${f} = ${num(q / f)}`] },
      { value: q * f * 2 * PI * (rad / 100), why: "You multiplied by the speed of the rim, but you don't need it. Count how much charge goes by one spot, and the size of the ring drops out.", mistake: "one-part-only", work: [`2π × ${rad / 100} × ${f} = ${num((2 * PI * rad * f) / 100)} m/s`, `${q} × ${num((2 * PI * rad * f) / 100)} = ${num((q * 2 * PI * rad * f) / 100)}`] },
    ],
    typed: { unit: "billionths of an ampere", hint: "Stand still beside the ring. How much charge goes by you in one second?" },
    solution: ["A current is the charge that goes by one spot each second, and it doesn't take any metal.", `In each turn the whole charge, ${q} billionths of a coulomb, goes by once, and there are ${f} turns in a second.`, `${q} × ${f} = ${num(q * f)} billionths of an ampere.`],
    sense: `That's tiny. A lamp that takes 0.4 amperes uses about ${num(0.4 / (q * f * 1e-9), 1)} times as much. But it's a real current, and it makes a field like any other.`,
    // Another way: charge on each meter of the ring times the speed of the rim.
    proof: () => (q / (2 * PI * rad)) * (2 * PI * rad * f),
  });
}
/** The field in a spinning charged drum, or in the middle of a single ring of moving charge. */
function drumField(r: Random, level: Level): Made | null {
  if (level === 2) {
    const s = r.pick([4, 5, 8, 10, 12, 15, 20, 25]), v = r.pick([10, 15, 20, 30, 40, 50, 80, 100]), B = 1.257e-3 * s * v;
    return either(r, {
      question: `A long plastic drum has ${s} millionths of a coulomb on each square meter of its skin. It spins fast enough for the skin to move at ${v} m/s. How strong is the magnetic field inside?`,
      right: { value: B, why: `The current around each meter of the drum is σ v = ${s} × ${v} = ${num(s * v)} millionths of an ampere. That takes the place of n I, so B = 1.257 millionths × ${num(s * v)} millionths = ${num(B)} billionths of a tesla.` },
      wrong: [
        { value: s * v, why: "That's σ v, the current around each meter of the drum, in millionths of an ampere. You still have to find the field.", mistake: "stopped-early", work: [`${s} × ${v} = ${num(s * v)}`] },
        { value: 1.257e-3 * s, why: "The speed is missing. Charge at rest makes no magnetic field.", mistake: "one-part-only", work: [`1.257 × ${s} = ${num(1.257 * s)} millionths of a millionth`] },
        { value: B * v, why: "You squared the speed. The current goes with the speed itself, because twice the speed brings twice the charge past you.", mistake: "wrong-power", work: [`1.257 × ${s} × ${v}² = ${num(1.257 * s * v * v)} millionths of a millionth`] },
      ],
      typed: { unit: "billionths of a tesla", hint: "How much charge goes by each second, for each meter of the drum? That takes the place of n I." },
      solution: [`Take a piece of the drum one meter long. In one second, ${v} meters of its skin go by you.`, `That's ${v} m × 1 m = ${v} m² of skin with ${s} millionths of a coulomb on each square meter: ${num(s * v)} millionths of a coulomb each second.`, "So that's the current around each meter of the drum, just as n I is in a coil.", `B = 1.257 × 10⁻⁶ × ${num(s * v)} × 10⁻⁶ = ${num(B * 1e-9)} T, or ${num(B)} billionths of a tesla.`],
      sense: `The Earth's field is ${num(50000 / B, 2)} times as strong. In air you can't put more than about 27 millionths of a coulomb on a square meter, because it would leak away in sparks.`,
      proof: () => ringByRing(1, s * 1e-6 * v, 0.2) * 1e9,
    });
  }
  const kind = r.int(0, 1);
  if (kind === 0) {
    const s = r.pick([5, 10, 15, 20, 25]), R = r.pick([5, 8, 10, 15, 20, 25]), f = r.pick([20, 30, 50, 60, 80, 100]), v = (2 * PI * R * f) / 100, B = 1.257e-3 * s * v;
    if (v > 160) return null;
    return either(r, {
      question: `A long charged drum has a radius of ${R} cm and ${s} millionths of a coulomb on each square meter of its skin. It spins ${f} times each second. How strong is the field inside?`,
      right: { value: B, why: `The skin moves at 2π × ${num(R / 100)} × ${f} = ${num(v)} m/s. The current around each meter is ${s} × ${num(v)} = ${num(s * v)} millionths of an ampere, and B = ${num(B)} billionths of a tesla.` },
      wrong: [
        { value: 1.257e-3 * s * f, why: `You used ${f} as the speed, but that's the number of turns each second. In one turn the skin moves ${num((2 * PI * R) / 100)} m.`, mistake: "raw-number", work: [`1.257 × ${s} × ${f} = ${num(1.257 * s * f)} millionths of a millionth`] },
        { value: B / (2 * PI), why: `Once around is 2π × ${num(R / 100)} m, not ${num(R / 100)} m.`, mistake: "one-part-only", work: [`${num(R / 100)} × ${f} = ${num((R * f) / 100)} m/s`, `1.257 × ${s} × ${num((R * f) / 100)} = ${num((1.257 * s * R * f) / 100)} millionths of a millionth`] },
        { value: s * v, why: "That's the current around each meter, in millionths of an ampere. There's one more step to the field.", mistake: "stopped-early", work: [`${s} × ${num(v)} = ${num(s * v)}`] },
      ],
      typed: { unit: "billionths of a tesla", hint: "Find the speed of the skin first. How far does it move in one turn, and how many turns are there in a second?" },
      solution: [`In one turn the skin moves 2π × ${num(R / 100)} = ${num((2 * PI * R) / 100)} m. With ${f} turns a second, its speed is ${num(v)} m/s.`, `The current around each meter of the drum is σ v = ${s} × ${num(v)} = ${num(s * v)} millionths of an ampere.`, "That takes the place of n I in the rule for a long coil.", `B = 1.257 × 10⁻⁶ × ${num(s * v)} × 10⁻⁶ = ${num(B * 1e-9)} T, or ${num(B)} billionths of a tesla.`],
      sense: "The Earth's field is about 50,000 billionths of a tesla. You'd have to block that out very well to notice this one.",
      // Another way: count the charge on one meter of drum, and how often it comes around.
      proof: () => ringByRing(1, s * 1e-6 * 2 * PI * (R / 100) * f, R / 100) * 1e9,
    });
  }
  const [who, turns, a] = r.pick([["the electron in a hydrogen atom, pictured as a small ball on a circle", 6.6, 5.3], ["an electron on a circle a little wider than in hydrogen", 4, 7.5], ["an electron on a circle a little narrower than in hydrogen", 8, 4.6]] as const);
  const I = 1.6e-19 * turns * 1e15, B = (K * I) / (2 * a * 1e-11);
  return either(r, {
    question: `Take ${who}. It goes around ${num(turns)} × 10¹⁵ times each second, ${num(a)} × 10⁻¹¹ m from the center. Its charge is 1.6 × 10⁻¹⁹ coulombs. How strong is the field it makes at the center?`,
    right: { value: B, why: `The current is 1.6 × 10⁻¹⁹ × ${num(turns)} × 10¹⁵ = ${num(I)} A. In the middle of a ring B = I/(2 ε₀ c² a) = ${num(B)} T.` },
    wrong: [
      { value: B / PI, why: "That's the rule for a straight wire at this distance. The electron circles the center, so use the rule for a ring.", mistake: "rule-from-elsewhere", work: [`1.257 × 10⁻⁶ × ${num(I)} / (2π × ${num(a)} × 10⁻¹¹) = ${num(B / PI)}`] },
      { value: 2 * B, why: "The 2 below the line got lost: B = I/(2 ε₀ c² a).", mistake: "upside-down", work: [`1.257 × 10⁻⁶ × ${num(I)} / (${num(a)} × 10⁻¹¹) = ${num(2 * B)}`] },
      { value: I * 1e3, why: "That's the current in thousandths of an ampere. Now put it into the rule for the middle of a ring.", mistake: "stopped-early", work: [`1.6 × 10⁻¹⁹ × ${num(turns)} × 10¹⁵ = ${num(I)} A`] },
    ],
    typed: { unit: "T", hint: "How much charge goes by one spot in a second? That's the current. Then B = I/(2 ε₀ c² a)." },
    solution: ["One electron going by again and again is a current: its charge times the number of turns each second.", `I = 1.6 × 10⁻¹⁹ × ${num(turns)} × 10¹⁵ = ${num(I)} A, about a thousandth of an ampere.`, "In the middle of a ring every step of the path is equally close, and B = I/(2 ε₀ c² a).", `B = 1.257 × 10⁻⁶ × ${num(I)} / (2 × ${num(a)} × 10⁻¹¹) = ${num(B)} T.`],
    sense: "That beats the 1.5 or 3 tesla of a hospital scanner, because the circle is so tiny. In quantum mechanics there is no such circle, and in hydrogen's lowest state this field is actually zero. But many atoms do have fields this strong inside.",
    proof: () => bySteps(arc(a * 1e-11), I, [0, 0, 0])[2],
  });
}

const movers: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const yes = r.pick(["a charged balloon going around on a record player", "a charged comb that you wave through the air", "charged raindrops falling from a thundercloud", "a beam of protons flying through empty space", "a charged rubber belt running over two rollers"]);
      const still = r.pick(["a charged balloon hanging still from the ceiling", "a charged comb lying on the table", "a charged metal ball resting on a glass stand"]), neutral = r.pick(["a neutral wooden wheel spinning fast", "a neutral copper bar falling to the floor", "a neutral rubber belt running over two rollers"]);
      return {
        question: "None of these three has a wire or a battery. Which one makes a magnetic field around itself?",
        right: [capital(yes), "Charge of one sign is moving past you, and that's a current, whatever it's riding on."],
        wrong: [["None of them, because there is no wire", "A wire is only a road for the charge. What counts is that charge goes by.", "only-wires"], [capital(still), "It has charge, but charge at rest only makes an electric field. Nothing is going by.", "one-part-only"], [capital(neutral), "It has as much plus as minus charge, and both move the same way, so the two currents cancel.", "one-part-only"]],
        solution: ["A magnetic field comes from a current, and a current is charge going by.", `${capital(yes)}: there's extra charge of one sign, and it's moving, so this is a current.`, `${capital(still)}: the charge isn't moving. ${capital(neutral)}: it's moving, but plus and minus cancel.`],
        sense: "With everyday objects the field is tiny, because in air they can only hold a very small charge.",
        because: "Hold a hoop across the path and count the charge that comes through each second. This is the only case where the count isn't zero.",
      };
    },
    (r) => {
      const [thing, way, back] = r.pick([["In a machine that makes sparks, positive charges ride upward on a rubber belt to a metal ball", "upward", "downward"], ["Positively charged raindrops fall straight down", "downward", "upward"], ["Protons fly north in a beam through an empty pipe", "north", "south"], ["The wind carries positively charged grains of dust east", "east", "west"]] as const);
      return {
        question: `${thing}. What does the magnetic field around their path look like?`,
        right: [`It circles the path, as it would around a wire with a current running ${way}`, "Moving positive charge is a current in the direction it moves. It makes no difference to the field what carries it."],
        wrong: [["There is none, because the charge isn't running through a metal", "Metal is only a convenient road. All the laws for B care about is charge going by.", "only-wires"], [`It points ${way}, along the path`, "That's what A does. B goes around the path.", "a-is-not-b"], [`It circles the path, as it would around a wire with a current running ${back}`, "That would be true for negative charge, but this charge is positive.", "lost-direction"]],
        solution: ["Charge is going by, so there's a current.", `It's positive, so the current points the way it moves: ${way}.`, "Point your right thumb along the current, and your fingers show how B goes around."],
        sense: "That's how they measure beams in particle accelerators. A coil around the pipe picks up their field.",
        because: "Hold a magnetic field meter beside the path. It can't tell whether the charge going by is in copper, on rubber or on nothing at all.",
      };
    },
  ],
  2: [
    (r) => {
      const [q, v] = r.pick([[2, 0.5], [3, 1 / 3], [2, 2], [3, 2], [0.5, 4]] as const), k = q * v, say = (x: number) => (x === 0.5 ? "half" : x < 0.5 ? "a third of" : x === 2 ? "twice" : `${num(x)} times`);
      return {
        question: `A long charged drum spins and has a magnetic field inside. Now you give it ${say(q)} the charge and spin it at ${say(v)} the speed. What happens to the field?`,
        right: [Math.abs(k - 1) < 1e-9 ? "It stays the same" : `It is ${num(k)} times as strong`, `The current around the drum is σ v. The charge is ${say(q)} what it was, and the speed is ${say(v)} what it was.`],
        wrong: [[Math.abs(k - 1) < 1e-9 ? `It is ${num(q)} times as strong` : "It stays the same", Math.abs(k - 1) < 1e-9 ? "You counted the charge but missed that it's now going by more slowly." : "A current is the charge that goes by each second, so both changes count.", "one-part-only"], [`It is ${num(q * v * v)} times as strong`, "You squared the speed. The current goes with the speed itself.", "wrong-power", [`${num(q)} × ${num(v)}² = ${num(q * v * v)}`]], ["There is no field, because a drum isn't a coil", "The skin carries charge around, and that's all a coil does.", "only-wires"]].filter((w) => w[0] !== "It is 1 times as strong") as Case["wrong"],
        solution: ["The field inside is σ v/(ε₀ c²), so it goes with the charge on each square meter times the speed of the skin.", `The charge is ${say(q)} what it was, and the speed is ${say(v)} what it was.`, Math.abs(k - 1) < 1e-9 ? "Together that makes the same current around the drum, so the field is the same too." : `Together: ${num(q)} × ${num(v)} = ${num(k)}.`],
        sense: "It's the same in a wire, where lots of slow charges and a few fast ones can make the same current.",
        because: "Stand beside the drum and count the coulombs that go by in one second. The field depends on that count and on nothing else.",
      };
    },
    (r) => {
      const [change, answer, why] = r.pick([
        ["You replace the charge with the same amount of negative charge and spin the drum the same way", "It has the same size and points the other way", "With negative charge the current runs opposite to the motion, so it goes around the other way."],
        ["You spin it the other way at the same speed", "It has the same size and points the other way", "The charge now goes around the other way, and so does the current."],
        ["You replace the charge with the same amount of negative charge and also spin the drum the other way", "It stays just as it was", "Negative charge going backward is the same current as positive charge going forward."],
      ] as const), same = answer.startsWith("It stays");
      return {
        question: `A long drum with positive charge on its skin spins, and the field inside points up. ${change}. What happens to the field?`,
        right: [answer, why],
        wrong: [[same ? "It has the same size and points the other way" : "It stays just as it was", same ? "Either change alone would do that, but together they undo each other." : "The current is as large as before, but now it goes around the other way.", "lost-direction"], ["It vanishes", "Charge is still going by, and there's no opposite charge moving along to cancel it.", "one-part-only"]],
        solution: ["The current around the drum is charge times speed, each with its sign.", why, same ? "Minus times minus is plus, so the field stays as it was." : "The field flips along with the current, so it points down instead of up."],
        sense: "In a copper wire it really is negative charge moving backward that carries the current, and electromagnets work just fine.",
        because: "Curl the fingers of your right hand the way positive charge would have to go around to make the same current. Your thumb gives the direction of the field.",
      };
    },
    (r) => {
      const [first, second, way, answer, why] = r.pick([
        ["positive", "negative", "the same way", "Zero", "The two charges make opposite currents, and those cancel."],
        ["positive", "negative", "opposite ways", "Twice that of one drum", "Negative charge going backward is a current going forward, so both currents go around the same way."],
        ["positive", "positive", "opposite ways", "Zero", "Equal charges going opposite ways make opposite currents."],
        ["negative", "negative", "the same way", "Twice that of one drum", "Both make the same current, so the fields add up."],
      ] as const), zero = answer === "Zero";
      return {
        question: `Two long drums of nearly the same size stand one inside the other. One carries ${first} charge and the other an equal amount of ${second} charge. They spin at the same speed, ${way}. How strong is the magnetic field inside both, compared with one drum alone?`,
        right: [answer, why],
        wrong: [[zero ? "Twice that of one drum" : "Zero", zero ? "For that, the two currents would have to go around the same way. Give each one its sign and look again." : "The currents don't cancel here. Give each one its signs, for the charge and for the way it spins.", "lost-direction"], ["The same as with one drum", "Then the other drum would do nothing, but all charge that goes around counts.", "one-part-only"]],
        solution: ["Work out each drum separately. Its field goes with charge times speed, each with its sign.", `First drum: ${first} charge. Second drum: ${second} charge, spinning ${way === "the same way" ? "the same way" : "the other way"}.`, `${why} ${zero ? "Nothing is left." : "That makes the field twice as strong."}`],
        sense: "In a neutral wheel the plus and minus charges go around together and their currents cancel. That's why ordinary spinning things aren't magnets.",
        because: "Count the charge going by one spot in a second, with plus and minus canceling each other. The field goes with that one number.",
      };
    },
  ],
  3: [
    (r) => {
      const [charge, dir] = r.pick([["positive", "outward"], ["negative", "inward"]] as const), who = r.pick(PEOPLE);
      return {
        question: `A long drum with ${charge} charge on its skin spins. A short metal wire is fixed inside, from the axis out to the skin, and turns with the drum. ${who} finds that the push on positive charge in the wire points ${dir}. Now the drum spins the other way. Which way is the push?`,
        right: [`Still ${dir}`, "The field has reversed, and so has the motion of the wire. In v × B the two minus signs cancel."],
        wrong: [[charge === "positive" ? "Inward now" : "Outward now", "You reversed only one of the two, but both the motion and the field are reversed.", "one-part-only"], ["There is none anymore", "The wire is still moving across a field, so there's still a push.", "one-part-only"]],
        solution: ["The push on a charge in the wire is q v × B.", "Spinning the other way reverses v, the motion of the wire.", "It also reverses the current of the charged skin, and that reverses B.", `Two reversals cancel, so the push points ${dir} as before.`],
        sense: "So the charge at the ends of the wire tells you that the drum is turning, and how fast, but not which way.",
        because: "Look at the spinning drum in a mirror. The mirror drum spins the other way, but in a mirror outward is still outward and inward is still inward.",
      };
    },
    (r) => {
      const [seat, ok] = r.pick([["sits in a train rolling straight ahead at a steady speed", true], ["rides in a car on a straight road at a steady speed", true], ["sits on a steadily turning merry-go-round", false], ["stands on a large turning platform", false], ["sits in a spaceship coasting straight ahead with its engine off", true], ["lies on the floor of a slowly spinning space station", false]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} ${seat} and measures E and B there with a few charges. Can ${who} count as being at rest and use the laws of E and B just as they are?`,
        right: ok ? ["Yes, they work just as well as on the ground", "You can't feel straight and steady motion from the inside, and the laws are the same for everyone who moves like that."] : ["No, they fail for someone who turns", "You can feel turning from the inside. For someone who turns, even Newton's laws don't work as they are, and neither do the laws of E and B."],
        wrong: ok ? [["No, only someone at rest can use them", "At rest compared with what? The Earth moves too. Straight and steady motion makes no difference to any of the laws.", "rider-at-rest"], ["Yes, but only while there is no magnetic field", "The laws work with any field. What changes is how much of it you'd call E and how much you'd call B.", "rider-at-rest"]] : [["Yes, everyone can count as being at rest", "That's only true for straight and steady motion. A cup of tea held here would show the difference.", "rider-at-rest"], ["Yes, as long as the turning is steady", "A steady turn is still a turn. The direction keeps changing, and you can feel that.", "rider-at-rest"]],
        solution: ["Ask what you'd feel there with your eyes closed.", ok ? "Going straight ahead at a steady speed you feel nothing, and no experiment inside can tell you that you're moving." : "When you're turning you feel thrown outward, and a ball that nobody touches moves in a curve.", ok ? "So all the laws work there as they are, including those of E and B." : "So the simple laws don't work there. Step off and work it out from the ground."],
        sense: "Whether you're moving depends on what you compare with. Whether you're turning doesn't.",
        because: ok ? "The ground itself is just a big vehicle, moving around the Sun at 30 km/s, and we found our laws while riding on it." : "Think of the distant stars. For this person they race around in huge circles, once with every turn, and the simple laws have no way to explain that.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [place, turn] = r.pick([["rides around it on a merry-go-round", "turning once every 6 seconds"], ["sits next to it on a spinning office chair", "turning once every 2 seconds"], ["looks down on it from a revolving restaurant", "turning once an hour"]] as const);
      return {
        question: `A large charged ball rests on the ground. ${who} ${place}, ${turn}, and says: “For me the ball keeps going around. So it's a current in a ring, and in the middle of that ring there must be a magnetic field, as in a coil.” What's wrong with that?`,
        right: ["The rule for coils fails when you're turning", "Seen from the ground, the ball is at rest and makes no magnetic field. To argue from a turning seat you'd need different laws."],
        wrong: [["Nothing, for the rider there is such a field", "To claim that, you have to use the laws of E and B from a turning seat, and they don't work there as they are.", "rider-at-rest"], ["A single ball can never be a current", "It could be one. If someone at rest sees charge going by again and again, that's a current.", "only-wires"]],
        solution: ["Seen from the ground, the ball is at rest, and a charge at rest makes an electric field and nothing else.", `${who} is turning, and that can be felt, because something seems to pull outward all the time.`, "For someone who's turning the simple laws don't work, neither those of motion nor those of E and B.", "So the argument about the coil starts from a rule that doesn't apply there."],
        sense: "By the same argument, the distant stars would be racing around the rider faster than light.",
        because: "Lay a compass on the ground beside the ball. It makes no difference to the compass whether someone nearby is turning, and its needle stays where it is.",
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
      question: `A flat coil has ${N} turns. ${w ? `Each is a rectangle of ${w} cm by ${S / w} cm.` : `Each encloses ${S} square centimeters.`} The coil carries ${amps(I)}. How large is its magnetic moment?`,
      right: { value: mu, why: `Each turn gives current × area, and there are ${N} of them: ${N} × ${I} × ${num(S / 1e4)} m² = ${num(mu)}.` },
      wrong: [
        { value: mu * 100, why: "You divided the square centimeters by 100, but a square meter has 10,000 of them, 100 rows of 100.", mistake: "raw-number", work: [`${S} / 100 = ${num(S / 100)}`, `${N} × ${I} × ${num(S / 100)} = ${num(mu * 100)}`] },
        { value: mu / N, why: `That's a single turn. The current goes around in all ${N}, and their arrows point the same way.`, mistake: "one-part-only", work: [`${I} × ${num(S / 1e4)} = ${num(mu / N)}`] },
        { value: N * I * S, why: "You used the area in square centimeters. It has to be in square meters.", mistake: "raw-number", work: [`${N} × ${I} × ${S} = ${num(N * I * S)}`] },
      ],
      typed: { unit: "A·m²", hint: "Turns × current × area, with the area in square meters." },
      solution: [...(w ? [`One turn encloses ${w} × ${S / w} = ${S} square centimeters.`] : []), `In square meters that's ${S} / 10,000 = ${num(S / 1e4)}.`, `One turn has a magnetic moment of ${I} × ${num(S / 1e4)} = ${num(mu / N)} A·m².`, `All ${N} turns together have ${N} × ${num(mu / N)} = ${num(mu)} A·m².`],
      sense: "A strong magnet the size of a sugar cube has about 1 A·m², and it needs no battery.",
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
      question: `${num(from)} cm ${where} a small magnet, you measure ${num(b0)} microtesla. What do you measure at ${num(to)} cm in the same direction?`,
      right: { value: b, why: `${closer ? `${num(k)} times as close` : `${num(k)} times as far`} makes it ${num(k)}³ = ${num(k ** 3)} times ${closer ? "stronger" : "weaker"}, and that's ${num(b)} microtesla.` },
      wrong: [
        { value: closer ? b0 * k * k : b0 / (k * k), why: "You used the square, the rule for a single charge. Opposite sides of a loop nearly cancel, and that costs one more power.", mistake: "wrong-power", work: [`${num(b0)} ${closer ? "×" : "/"} ${num(k)}² = ${num(closer ? b0 * k * k : b0 / (k * k))}`] },
        { value: closer ? b0 * k : b0 / k, why: "You used one over the distance itself, the rule for a long straight wire. Here it goes with the cube.", mistake: "wrong-power", work: [`${num(b0)} ${closer ? "×" : "/"} ${num(k)} = ${num(closer ? b0 * k : b0 / k)}`] },
        { value: closer ? b0 / k ** 3 : b0 * k ** 3, why: closer ? "You moved closer, so the field has to get stronger." : "You moved farther away, so the field has to get weaker.", mistake: "upside-down", work: [`${num(b0)} ${closer ? "/" : "×"} ${num(k ** 3)} = ${num(closer ? b0 / k ** 3 : b0 * k ** 3)}`] },
      ],
      typed: { unit: "microtesla", hint: "How many times as far is it? A small magnet fades as one over the distance cubed." },
      solution: [closer ? `The distance shrinks by a factor of ${num(from)} / ${num(to)} = ${num(k)}.` : `The distance grows by a factor of ${num(to)} / ${num(from)} = ${num(k)}.`, `Far from a small loop or magnet the field goes as one over the distance cubed: ${num(k)}³ = ${num(k ** 3)}.`, `${num(b0)} ${closer ? "×" : "/"} ${num(k ** 3)} = ${num(b)} microtesla.`],
      sense: closer ? "You can feel this with a magnet and a paper clip. Bring them together slowly, and nothing happens for a long time, and then the clip suddenly snaps on." : "That's why a magnet that can ruin a watch at 1 cm does nothing to it from across the table.",
      proof: () => { const up = where.endsWith("above"), at = (d: number) => tinyRing(1, up ? 0 : d, up ? d : 0)[2]; return (b0 * at(to)) / at(from); },
    });
  }
  const [name, B0, , top] = r.pick(PLANETS), n = r.pick([1.5, 2, 2.5, 3, 4, 5]), over = r.chance(0.5) && Number.isInteger(n), B = B0 / n ** 3;
  return either(r, {
    question: `At its magnetic equator ${name} has a field of ${B0} microtesla ${onTop(top)}, one radius from the center. Treat it as a small loop at the center. How strong is the field above the equator, ${over ? `${many(n - 1, "radius", "radii")} above ${top}` : `${num(n)} radii from the center`}?`,
    right: { value: B, why: `${over ? `From the center that's ${n} radii. ` : ""}At ${num(n)} times the distance the field is ${num(n)}³ = ${num(n ** 3)} times weaker: ${num(B)} microtesla.` },
    wrong: [
      { value: B0 / n ** 2, why: "You used the square of the distance, but for a small loop it's the cube.", mistake: "wrong-power", work: [`${B0} / ${num(n)}² = ${num(B0 / n ** 2)}`] },
      { value: B0 / n, why: "You used one over the distance itself, but for a small loop it's the cube.", mistake: "wrong-power", work: [`${B0} / ${num(n)} = ${num(B0 / n)}`] },
      over ? { value: B0 / (n - 1) ** 3, why: `You counted the distance from ${top}, but the loop is at the center, one radius farther down.`, mistake: "one-part-only", work: [`${B0} / ${n - 1}³ = ${num(B0 / (n - 1) ** 3)}`] } : { value: (2 * B0) / n ** 3, why: "The 2 belongs to the axis, above the magnetic poles. Here you're above the equator.", mistake: "which-place", work: [`2 × ${B0} / ${num(n ** 3)} = ${num((2 * B0) / n ** 3)}`] },
    ],
    typed: { unit: "microtesla", hint: "Count the distance from the center in radii. The field goes as one over the distance cubed." },
    solution: [...(over ? [`We count the distance from the center: ${n - 1} + 1 = ${n} radii.`] : ["The distance from the center grows from 1 radius to " + num(n) + "."]), `Cubed: ${num(n)}³ = ${num(n ** 3)}.`, `${B0} / ${num(n ** 3)} = ${num(B)} microtesla.`],
    sense: "With the cube it fades fast. Ten radii from the center, only a thousandth would be left.",
    proof: () => (B0 * tinyRing(1, n, 0)[2]) / tinyRing(1, 1, 0)[2],
  });
}

function momentField(r: Random): Made | null {
  const N = r.pick([50, 80, 100, 120, 200, 250, 300, 400]), S = r.pick([4, 5, 8, 10, 12, 15, 20]), I = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), d = r.pick([15, 20, 25, 30, 40, 50]), up = r.chance(0.5), mu = N * I * S * 1e-4, m = d / 100, one = (mu * 1e-7) / m ** 3, B = up ? 2 * one : one, rad = Math.sqrt(S / PI);
  if (d < 7 * rad || B < 2e-7 || N * I > 30 * S) return null;
  if (r.chance(0.3)) {
    const [name, B0, short, top] = r.pick(PLANETS), n = r.pick([1.5, 2, 2.5, 3, 4]), v = (2 * B0) / n ** 3;
    return either(r, {
      question: `At its magnetic equator ${name} has a field of ${B0} microtesla ${onTop(top)}. Treat it as a small loop at the center. How strong is the field above the magnetic pole, ${num(n)} radii from the center?`,
      right: { value: v, why: `Over the pole you're on the axis, where the field is twice as strong: 2 × ${B0} = ${num(2 * B0)} ${onTop(top)}. At ${num(n)} radii it's ${num(n ** 3)} times weaker.` },
      wrong: [
        { value: B0 / n ** 3, why: "That's the field above the equator. Over the pole you're on the axis of the loop, where it's twice as strong.", mistake: "which-place", work: [`${B0} / ${num(n ** 3)} = ${num(B0 / n ** 3)}`] },
        { value: (2 * B0) / n ** 2, why: "The square is for a single charge. The field of a loop fades with the cube.", mistake: "wrong-power", work: [`2 × ${B0} / ${num(n)}² = ${num((2 * B0) / n ** 2)}`] },
        { value: 2 * B0, why: `That's the field at the pole, ${onTop(top)}, but you're ${num(n)} radii from the center.`, mistake: "stopped-early", work: [`2 × ${B0} = ${num(2 * B0)}`] },
      ],
      typed: { unit: "microtesla", hint: "First go from the equator to the pole at the same distance, and then go outward." },
      solution: [`At the same distance, the field on the axis is twice as strong as beside the loop. So at the pole of ${short}, ${onTop(top)}, it's 2 × ${B0} = ${num(2 * B0)} microtesla.`, `At ${num(n)} radii it's ${num(n)}³ = ${num(n ** 3)} times weaker.`, `${num(2 * B0)} / ${num(n ** 3)} = ${num(v)} microtesla.`],
      sense: "For the Earth, this gives 60 microtesla at the magnetic poles, close to what's measured there. The real field is a little uneven.",
      proof: () => (B0 * tinyRing(1, 0, n)[2]) / -tinyRing(1, 1, 0)[2],
    });
  }
  return either(r, {
    question: `A flat coil lies on the table. It has ${N} turns of ${S} square centimeters each and carries ${amps(I)}. How strong is its field ${d} cm ${up ? "straight above it" : "away from it on the table"}?`,
    right: { value: B * 1e6, why: `The moment is ${N} × ${I} × ${num(S / 1e4)} = ${num(mu)} A·m². ${up ? "Above it you're on the axis, so B = 2 μ" : "Beside it B = μ"} × 10⁻⁷ / ${m}³ = ${num(B * 1e6)} microtesla.` },
    wrong: [
      { value: (up ? B / 2 : 2 * B) * 1e6, why: up ? "That's the field beside the coil. Straight above it you're on the axis, where the field is twice as strong." : "That's the field on the axis. Beside the coil it's half as strong.", mistake: "which-place", work: [`${up ? "" : "2 × "}${num(mu)} × 10⁻⁷ / ${m}³ = ${num(up ? one : 2 * one)} T`] },
      { value: B * m * 1e6, why: "You divided by the square of the distance, but for a small loop it's the cube.", mistake: "wrong-power", work: [`${up ? "2 × " : ""}${num(mu)} × 10⁻⁷ / ${m}² = ${num(B * m)} T`] },
      { value: (B / N) * 1e6, why: `That's the field of a single turn, and there are ${N}.`, mistake: "one-part-only", work: [`${I} × ${num(S / 1e4)} = ${num(mu / N)} A·m²`] },
      { value: B * 1e8, why: "The area got converted wrong. A square meter has 10,000 square centimeters, not 100.", mistake: "raw-number", work: [`${S} / 100 = ${num(S / 100)} m²`] },
    ],
    typed: { unit: "microtesla", hint: "Find the magnetic moment first, in A·m². Then ask whether you're on the axis of the coil or beside it." },
    solution: [`The coil is about ${num(rad, 2)} cm in radius, and you're ${num(d / rad, 2)} radii away, so we can use the rule for far away.`, `Moment: μ = ${N} × ${I} × ${num(S / 1e4)} = ${num(mu)} A·m².`, up ? "The axis of a coil lying flat points straight up, so you're on it: B = 2 μ/(4π ε₀ c² r³)." : "The axis points straight up, so you're beside the coil: B = μ/(4π ε₀ c² r³).", `1/(4π ε₀ c²) is 10⁻⁷, and ${m}³ = ${num(m ** 3)}. So B = ${up ? "2 × " : ""}${num(mu)} × 10⁻⁷ / ${num(m ** 3)} = ${num(B)} T, or ${num(B * 1e6)} microtesla.`],
    sense: byEarth(B * 1e6),
    proof: () => { const [x, , z] = tinyRing(mu, up ? 0 : m, up ? m : 0); return Math.hypot(x, z) * 1e6; },
  });
}

function momentStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const k = r.pick([2, 3, 4, 5, 8, 10]), B0 = r.pick([0.6, 0.8, 1.2, 1.5, 2, 2.4, 3, 4, 6]), back = r.chance(0.35), from = back ? k : 1, to = back ? 1 : k, B = (B0 * from) / to, d = r.pick([4, 5, 6]);
    const shape = (n: number) => (n === 1 ? "a single round turn" : `${n} round turns stacked on top of each other`);
    return either(r, {
      question: `A piece of wire is bent into ${shape(from)}, and with a certain current it makes ${num(B0)} billionths of a tesla ${d} m straight above it. Now you wind the same wire into ${shape(to)} and send the same current through it. How strong is the field at the same place?`,
      right: { value: B, why: back ? `The one big turn is ${k} times as wide as each of the ${k} was, so it has ${k * k} times the area, but there's only one of it. The moment is ${k * k} / ${k} = ${k} times as large.` : `Each turn is 1/${k} as wide, so it has 1/${k * k} of the area, and there are ${k} of them. The moment is ${k} / ${k * k} = 1/${k} of what it was.` },
      wrong: [
        { value: back ? B0 / k : B0 * k, why: `You only counted the turns. But with the same wire, ${back ? "a single turn is much wider" : "more turns means smaller turns"}, and far away the area counts too.`, mistake: "near-and-far", work: [`${num(B0)} ${back ? "/" : "×"} ${k} = ${num(back ? B0 / k : B0 * k)}`] },
        { value: B0, why: "The same wire with the same current doesn't have to give the same field. Far away, what counts is turns × current × area.", mistake: "near-and-far", work: ["The same wire, the same field"] },
        { value: back ? B0 * k * k : B0 / (k * k), why: `You counted the area of one turn but missed that there ${back ? `were ${k} turns before` : `are ${k} turns now`}.`, mistake: "one-part-only", work: [`${num(B0)} ${back ? "×" : "/"} ${k}² = ${num(back ? B0 * k * k : B0 / (k * k))}`] },
      ],
      typed: { unit: "billionths of a tesla", hint: "Far away only turns × current × area counts. How does the width of a turn change when the same wire goes around a different number of times?" },
      solution: [`The length of the wire stays the same. ${back ? `It goes around once instead of ${k} times, so the circle is ${k} times as wide` : `If it goes around ${k} times instead of once, each circle is 1/${k} as wide`}.`, `The area goes with the square of the width: ${back ? `${k}² = ${k * k} times` : `1/${k}² = 1/${k * k} of what it was`}.`, back ? `There's one turn instead of ${k}, so turns × area is ${k * k} / ${k} = ${k} times as large.` : `There are ${k} turns, so turns × area is ${k} / ${k * k} = 1/${k} of what it was.`, `The field far away changes by the same factor: ${num(B0)} ${back ? "×" : "/"} ${k} = ${num(B)} billionths of a tesla.`],
      sense: "In the middle of the coil it's the other way around, and many small turns win. What works best up close isn't what works best far away.",
      proof: () => { const len = 0.6, far = (n: number) => bySteps(arc(len / (2 * PI * n)), 5 * n, [0, 0, 6], 200)[2]; return (B0 * far(to)) / far(from); },
    });
  }
  if (kind === 1) {
    const r1 = r.pick([10, 20, 25, 30, 40]), k = r.pick([1.5, 2, 2.5, 3, 4]), r2 = r1 * k, B1 = r.pick([20, 30, 40, 48, 54, 80, 100, 160, 200]), first = r.chance(0.6), B2 = first ? B1 / 2 / k ** 3 : (2 * B1) / k ** 3, mu = (B1 * (r1 / 100) ** 3) / (first ? 0.2 : 0.1);
    if (mu > 1.5 || mu < 0.02) return null;
    return either(r, {
      question: `A small flat coil lies on the table. ${num(r1)} cm ${first ? "straight above it" : "beside it on the table"}, its field is ${B1} microtesla. How strong is its field ${num(r2)} cm ${first ? "beside it on the table" : "straight above it"}?`,
      right: { value: B2, why: `At the same distance the field ${first ? "beside the coil is half of that on the axis" : "on the axis is twice that beside the coil"}: ${num(first ? B1 / 2 : 2 * B1)}. And at ${num(k)} times the distance it's ${num(k ** 3)} times weaker.` },
      wrong: [
        { value: B1 / k ** 3, why: "You accounted for the distance but not the direction. On the axis the field is twice as strong as beside the coil.", mistake: "which-place", work: [`${B1} / ${num(k)}³ = ${num(B1 / k ** 3)}`] },
        { value: first ? B1 / 2 / k ** 2 : (2 * B1) / k ** 2, why: "You got the direction right, but the field fades with the cube of the distance, not the square.", mistake: "wrong-power", work: [`${num(first ? B1 / 2 : 2 * B1)} / ${num(k)}² = ${num((first ? B1 / 2 : 2 * B1) / k ** 2)}`] },
        { value: first ? (2 * B1) / k ** 3 : B1 / 2 / k ** 3, why: "You used the factor of 2 the wrong way around. The field is stronger on the axis.", mistake: "which-place", work: [`${B1} ${first ? "× 2" : "/ 2"} / ${num(k ** 3)} = ${num(first ? (2 * B1) / k ** 3 : B1 / 2 / k ** 3)}`] },
        { value: first ? B1 / 2 : 2 * B1, why: `That's the field at the same ${num(r1)} cm, but the new place is ${num(k)} times as far away.`, mistake: "stopped-early", work: [`${B1} ${first ? "/" : "×"} 2 = ${num(first ? B1 / 2 : 2 * B1)}`] },
      ],
      typed: { unit: "microtesla", hint: "First change the direction at the same distance, then change the distance." },
      solution: [`Straight above the coil you're on its axis, and on the table you're beside it. At the same distance, the field on the axis is twice as strong.`, `So at ${num(r1)} cm ${first ? "beside it" : "above it"} the field would be ${B1} ${first ? "/ 2" : "× 2"} = ${num(first ? B1 / 2 : 2 * B1)} microtesla.`, `${num(r2)} cm is ${num(k)} times as far, and ${num(k)}³ = ${num(k ** 3)}.`, `${num(first ? B1 / 2 : 2 * B1)} / ${num(k ** 3)} = ${num(B2)} microtesla.`],
      sense: "You never needed the current, the turns or the area, because one measurement already includes them all.",
      proof: () => { const above = (q: number) => tinyRing(1, 0, q)[2], beside = (q: number) => -tinyRing(1, q, 0)[2]; return first ? (B1 * beside(r2)) / above(r1) : (B1 * above(r2)) / beside(r1); },
    });
  }
  const mu = r.pick([0.2, 0.5, 0.8, 1, 1.5, 2, 3, 5]), [limit, what] = r.pick([[50, "as strong as the Earth's field, 50 microtesla"], [1000, "one millitesla"], [5, "5 microtesla, a tenth of the Earth's field"], [500, "0.5 millitesla, the limit for people with a pacemaker"]] as const), up = r.chance(0.7), D = Math.cbrt(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6)) * 100;
  return either(r, {
    question: `A small strong magnet has a magnetic moment of ${num(mu)} A·m². How far from it, ${up ? "along its axis" : "straight to the side of its axis"}, ${what.startsWith("as") ? `is its field only ${what}` : `has its field dropped to ${what}`}?`,
    right: { value: D, why: `r³ = ${up ? "2 × " : ""}${num(mu)} × 10⁻⁷ / ${under(limit * 1e-6)} = ${num(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6))}, and the cube root of that is ${num(D / 100)} m.` },
    wrong: [
      { value: Math.sqrt(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6)) * 100, why: "You took the square root, but the distance is cubed in this rule, so you need the cube root.", mistake: "wrong-power", work: [`√(${num(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6))}) = ${num(Math.sqrt(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6)))} m`] },
      { value: Math.cbrt(((up ? 1 : 2) * mu * 1e-7) / (limit * 1e-6)) * 100, why: up ? "The 2 is missing. On the axis the field is twice as strong as beside the magnet." : "The 2 belongs to the axis. Beside the magnet there isn't one.", mistake: "which-place", work: [`r³ = ${up ? "" : "2 × "}${num(mu)} × 10⁻⁷ / ${under(limit * 1e-6)} = ${num(((up ? 1 : 2) * mu * 1e-7) / (limit * 1e-6))}`] },
      { value: (((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6)) * 100, why: "That's r³. You still have to take the cube root.", mistake: "stopped-early", work: [`${up ? "2 × " : ""}${num(mu)} × 10⁻⁷ / ${under(limit * 1e-6)} = ${num(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6))}`] },
    ],
    typed: { unit: "cm", hint: "Set the rule for far away equal to the field you want, and solve for r³." },
    solution: [`${up ? "On the axis B = 2 μ/(4π ε₀ c² r³)" : "Beside the magnet B = μ/(4π ε₀ c² r³)"}, and 1/(4π ε₀ c²) = 10⁻⁷.`, `Solve for r³: ${up ? "2 × " : ""}${num(mu)} × 10⁻⁷ / ${under(limit * 1e-6)} = ${num(((up ? 2 : 1) * mu * 1e-7) / (limit * 1e-6))}.`, `The cube root is ${num(D / 100)} m, because ${num(D / 100)} × ${num(D / 100)} × ${num(D / 100)} is about ${num((D / 100) ** 3, 2)}.`, `So the distance is ${num(D)} cm.`],
    sense: "A magnet eight times as strong would only push this distance out twice as far. If you're trying to stay clear of a magnet, the cube is on your side.",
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
    question: place ? `On the ground at the magnetic equator the Earth's field is about 30 microtesla. You stand where the angle to the magnetic axis is ${deg}°. How large is the part of the field that ${along ? "points straight into the ground" : "lies along the ground"}?` : `At a certain distance the field straight beside ${thing} is ${u} microtesla. Now you're at the same distance, but the line from it to you makes an angle of ${deg}° with the axis. How large is the part of the field ${along ? "along this line" : "across this line"}?`,
    right: { value: v, why: along ? `Along the line it's 2 × ${u} × cos ${deg}° = ${num(v)} microtesla.` : `Across the line it's ${u} × sin ${deg}° = ${num(v)} microtesla.` },
    wrong: [
      { value: along ? u * c : 2 * u * s, why: along ? "The 2 is missing. For the part of the arrow μ that points at you, you're on the axis, where the field is twice as strong." : "The 2 belongs to the part along the line. For the part across it you're beside the loop.", mistake: "which-place", work: [along ? `${u} × ${num(c)} = ${num(u * c)}` : `2 × ${u} × ${num(s)} = ${num(2 * u * s)}`] },
      { value: along ? 2 * u * s : u * c, why: along ? "You used the sine. The part of the arrow μ along the line goes with the cosine, because at 0° all of μ points along it." : "You used the cosine. The part of the arrow μ across the line goes with the sine, because at 0° there isn't any.", mistake: "which-place", work: [along ? `2 × ${u} × ${num(s)} = ${num(2 * u * s)}` : `${u} × ${num(c)} = ${num(u * c)}`] },
      { value: along ? 2 * u : u, why: `That would be right if the whole arrow μ pointed ${along ? "at you" : "across the line"}, but at ${deg}° only part of it does.`, mistake: "one-part-only", work: [along ? `2 × ${u} = ${2 * u}` : `All ${u} microtesla`] },
    ],
    typed: { unit: "microtesla", hint: along ? "Which part of the arrow μ points along the line to you? For that part, are you on the axis or beside the loop?" : "Which part of the arrow μ points across the line to you? For that part, are you on the axis or beside the loop?" },
    solution: [`Split the arrow μ: the fraction cos ${deg}° = ${num(c)} of it points along the line to you, and sin ${deg}° = ${num(s)} points across it.`, along ? `For the part along the line you're on the axis, where the field is twice as strong as beside the loop: 2 × ${u} = ${2 * u}.` : `For the part across the line you're beside the loop, where the field is the ${u} microtesla we're given.`, `${along ? 2 * u : u} × ${num(along ? c : s)} = ${num(v)} microtesla.`],
    sense: along ? `At 0° it would be the full ${2 * u}, and at 90° it would be zero.` : `At 0° it would be zero, and at 90° it would be the full ${u}.`,
    proof: () => trueParts(u, deg)[along ? 0 : 1],
  });
}

function angleWhole(r: Random): Made | null {
  const deg = r.pick(ANGLES), c = Math.cos(deg * RAD), s = Math.sin(deg * RAD), planet = r.chance(0.6);
  const [name, u, , top] = planet ? r.pick(PLANETS) : (["", r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 25]), "", "the ground"] as const), a = 2 * u * c, b = u * s, B = Math.hypot(a, b);
  const thing = r.pick(["a small coil", "a small bar magnet", "a tiny loop of current"]);
  return either(r, {
    question: planet ? `At the magnetic equator ${name} has a field of ${u} microtesla ${onTop(top)}. Treat it as a small loop at the center. How strong is the whole field ${onTop(top)} where the angle to the magnetic axis is ${deg}°?` : `Straight beside ${thing}, 30 cm away, the field is ${u} microtesla. How strong is the whole field 30 cm away from it in a direction ${deg}° from its axis?`,
    right: { value: B, why: `Along the line: 2 × ${u} × ${num(c)} = ${num(a)}. Across it: ${u} × ${num(s)} = ${num(b)}. They're at right angles, so together they make √(${num(a)}² + ${num(b)}²) = ${num(B)} microtesla.` },
    wrong: [
      { value: a + b, why: "You added the two parts like plain numbers. They're at right angles, so you need Pythagoras.", mistake: "arrows-as-numbers", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`] },
      { value: u, why: `The 2 for the part along the line is missing, and without it you get ${u} at every angle. But on the axis the field is twice as strong as beside the loop.`, mistake: "which-place", work: [`√((${u} × ${num(c)})² + (${u} × ${num(s)})²) = ${num(u)}`] },
      { value: a, why: "That's only the part along the line to you. There's another part across it.", mistake: "one-part-only", work: [`2 × ${u} × ${num(c)} = ${num(a)}`] },
      { value: Math.hypot(2 * u * s, u * c), why: "You swapped the sine and the cosine. The cosine belongs to the part along the line, because at 0° the whole arrow μ points along it.", mistake: "which-place", work: [`2 × ${u} × ${num(s)} = ${num(2 * u * s)}, and ${u} × ${num(c)} = ${num(u * c)}`, `√(${num(2 * u * s)}² + ${num(u * c)}²) = ${num(Math.hypot(2 * u * s, u * c))}`] },
      { value: 2 * u, why: "That's the value on the axis, the largest there is at this distance, but you're off to the side.", mistake: "which-place", work: [`2 × ${u} = ${num(2 * u)}`] },
    ],
    typed: { unit: "microtesla", hint: "There are two parts, 2 u cos θ along the line and u sin θ across it, where u is the field beside the loop at this distance." },
    solution: [`Beside the loop at this distance, the field is ${u} microtesla. Let's call that u.`, `Part along the line to you: 2 u cos θ = 2 × ${u} × ${num(c)} = ${num(a)}.`, `Part across it: u sin θ = ${u} × ${num(s)} = ${num(b)}.`, `They're at right angles: ${num(a)}² + ${num(b)}² = ${num(B * B)}, and the square root is ${num(B)} microtesla.`],
    sense: `It has to be between ${u}, the value beside the loop, and ${num(2 * u)}, the value on the axis, and it is.`,
    proof: () => Math.hypot(...trueParts(u, deg)),
  });
}

function angleStretch(r: Random): Made | null {
  const kind = r.int(0, 2);
  if (kind === 0) {
    const deg = r.pick([20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75]), t = Math.tan(deg * RAD), dip = Math.atan(2 / t) / RAD, who = r.pick(PEOPLE);
    return either(r, {
      question: `${who} stands where the angle to the Earth's magnetic axis is ${deg}°, and holds a compass needle that's free to tip up and down. Treat the Earth as a small loop. How many degrees does the needle tip away from the horizontal?`,
      right: { value: dip, why: `The vertical part is 2 u cos ${deg}° and the horizontal part is u sin ${deg}°. The tangent of the tilt is the first divided by the second, 2 / tan ${deg}° = ${num(2 / t)}, which is ${num(dip)}°.` },
      wrong: [
        { value: 90 - deg, why: "The 2 is missing. For the vertical part you're on the axis of the loop, where the field is twice as strong.", mistake: "which-place", work: [`cos ${deg}° / sin ${deg}° = ${num(1 / t)}`, `The angle with that tangent is ${num(90 - deg)}°`] },
        { value: Math.atan(t / 2) / RAD, why: "The fraction is upside down. This is the angle between the needle and the vertical, but the question asks for the angle from the horizontal.", mistake: "upside-down", work: [`tan ${deg}° / 2 = ${num(t / 2)}`, `The angle with that tangent is ${num(Math.atan(t / 2) / RAD)}°`] },
        { value: deg, why: "That's the angle that tells where you are, not the tilt of the needle. The needle follows the field, and the field tilts by a different angle.", mistake: "stopped-early", work: [`θ = ${deg}°`] },
      ],
      typed: { unit: "°", hint: "Find both parts of the field, the vertical one and the horizontal one. You can use any strength, because only their ratio counts." },
      solution: ["Call the field at the magnetic equator u. It will cancel in the end.", `Vertical part: 2 u cos ${deg}° = ${num(2 * Math.cos(deg * RAD))} u. Horizontal part: u sin ${deg}° = ${num(Math.sin(deg * RAD))} u.`, `The needle points along the whole field, so the tangent of its tilt is ${num(2 * Math.cos(deg * RAD))} / ${num(Math.sin(deg * RAD))} = ${num(2 / t)}.`, `The angle with that tangent is ${num(dip)}°.`],
      sense: "At the magnetic equator, 90° from the axis, the needle would lie flat, and at the pole it would stand upright. In between, it tilts more steeply than most people guess.",
      proof: () => { const [a, b] = trueParts(1, deg); return Math.atan2(a, b) / RAD; },
    }, 0.35, (v) => `${num(v)}°`);
  }
  if (kind === 1) {
    const deg = r.pick([30, 35, 40, 45, 50, 55, 60, 65, 70]), dip = round(Math.atan(2 / Math.tan(deg * RAD)) / RAD, 3), tan = Math.tan(dip * RAD), found = round(Math.atan(2 / tan) / RAD, 3), asKm = r.chance(0.4), f = asKm ? 111 : 1;
    const rock = r.pick(["A lava flow", "An old layer of basalt", "A lava field"]), place = r.pick(["India", "Scotland", "Australia", "Oregon", "Iceland", "South Africa"]);
    return either(r, {
      question: `${rock} in ${place} hardened long ago, and its tiny iron grains still point along the Earth's field from that time. They're tilted ${num(dip)}° from the horizontal. ${asKm ? "How many kilometers from the magnetic pole was the rock when it hardened? One degree on the globe is 111 km." : "How many degrees from the magnetic pole was the rock when it hardened?"}`,
      right: { value: found * f, why: `The tangent of the tilt is 2 / tan θ, so tan θ = 2 / tan ${num(dip)}° = ${num(2 / tan)}, and θ = ${num(found)}°.${asKm ? ` Times 111 that's ${num(found * 111)} km.` : ""}` },
      wrong: [
        { value: (90 - dip) * f, why: "You used the tilt as the distance from the equator. That would only work if the field were as strong at the pole as at the equator, but it's twice as strong there.", mistake: "which-place", work: [`90° − ${num(dip)}° = ${num(90 - dip)}°`, ...(asKm ? [`${num(90 - dip)} × 111 = ${num((90 - dip) * 111)} km`] : [])] },
        { value: (90 - found) * f, why: "That's the distance to the magnetic equator. We count θ from the axis, so from the pole.", mistake: "stopped-early", work: [`tan ${num(dip)}° / 2 = ${num(tan / 2)}`, `The angle with that tangent is ${num(90 - found)}°${asKm ? `, or ${num((90 - found) * 111)} km` : ""}`] },
        { value: dip * f, why: "That's the tilt of the grains, not the place. At the pole the grains stand upright, at 90°, and yet the distance to the pole is zero.", mistake: "stopped-early", work: [asKm ? `${num(dip)} × 111 = ${num(dip * 111)} km` : `θ = ${num(dip)}°`] },
      ],
      typed: { unit: asKm ? "km" : "°", hint: "The vertical part is 2 u cos θ and the horizontal part is u sin θ. Their ratio is the tangent of the tilt. Which θ gives this tilt?" },
      solution: ["At an angle θ from the axis the field has the vertical part 2 u cos θ and the horizontal part u sin θ.", "So the tangent of the tilt is 2 cos θ / sin θ = 2 / tan θ.", `Here tan ${num(dip)}° = ${num(tan)}, so tan θ = 2 / ${num(tan)} = ${num(2 / tan)}.`, `The angle with that tangent is ${num(found)}°.${asKm ? ` At 111 km for each degree, that's ${num(found * 111)} km.` : ""}`],
      sense: "Measurements like this show that many rocks have traveled thousands of kilometers. They were some of the strongest evidence that continents drift.",
      proof: () => f * solve((q) => { const [a, b] = trueParts(1, q); return Math.atan2(a, b) / RAD - dip; }, 1, 89),
    }, 0.3, (v) => (asKm ? `${num(v)} km` : `${num(v)}°`));
  }
  const [p, q, h] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15]] as const), f = r.pick([2, 3, 4, 5]), x = p * f, z = q * f, d = h * f, mu = r.pick([0.05, 0.1, 0.2, 0.3, 0.5, 0.8]), u = ((mu * 1e-7) / (d / 100) ** 3) * 1e6, a = (2 * u * q) / h, b = (u * p) / h, B = Math.hypot(a, b);
  if (d < 15 || d > 70 || B < 0.1) return null;
  return either(r, {
    question: `A small flat coil with a magnetic moment of ${mu} A·m² lies on the table. Now go to a point ${z} cm higher than the coil and ${x} cm to the side. How strong is the coil's whole field there?`,
    right: { value: B, why: `The point is ${d} cm away, with cos θ = ${q}/${h} and sin θ = ${p}/${h}. The parts are ${num(a)} and ${num(b)} microtesla, and together they make √(${num(a)}² + ${num(b)}²) = ${num(B)}.` },
    wrong: [
      { value: a + b, why: "You added the two parts like plain numbers, but they're at right angles, so you need Pythagoras.", mistake: "arrows-as-numbers", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`] },
      { value: 2 * u, why: "You used the rule for the axis. The point is off to the side, so only part of the arrow μ points at it.", mistake: "which-place", work: [`2 × ${mu} × 10⁻⁷ / ${d / 100}³ = ${num(2 * u * 1e-6)} T`] },
      { value: ((2 * mu * 1e-7) / (z / 100) ** 3) * 1e6, why: `You used the height, ${z} cm, as the distance, but the straight line to the point is ${d} cm long.`, mistake: "one-part-only", work: [`2 × ${mu} × 10⁻⁷ / ${z / 100}³ = ${num((2 * mu * 1e-7) / (z / 100) ** 3)} T`] },
      { value: Math.hypot(2 * u * p, u * q) / h, why: "You swapped the sine and the cosine. The axis points up, so for the part along the line the height goes on top.", mistake: "which-place", work: [`2 × ${num(u)} × ${p}/${h} = ${num((2 * u * p) / h)}, and ${num(u)} × ${q}/${h} = ${num((u * q) / h)}`] },
    ],
    typed: { unit: "microtesla", hint: "How long is the line from the coil to the point? What are cos θ and sin θ in this triangle?" },
    solution: [`The line to the point is √(${x}² + ${z}²) = ${d} cm long. The axis points straight up, so cos θ = ${z}/${d} = ${num(q / h)} and sin θ = ${x}/${d} = ${num(p / h)}.`, `At this distance the field beside the coil would be u = ${mu} × 10⁻⁷ / ${d / 100}³ = ${num(u * 1e-6)} T, or ${num(u)} microtesla.`, `Along the line: 2 × ${num(u)} × ${num(q / h)} = ${num(a)}. Across it: ${num(u)} × ${num(p / h)} = ${num(b)}.`, `They're at right angles, so we use Pythagoras: √(${num(a)}² + ${num(b)}²) = ${num(B)} microtesla.`],
    sense: `It's between u = ${num(u)} and 2 u = ${num(2 * u)}, as it has to be in every direction.`,
    proof: () => { const [bx, , bz] = tinyRing(mu, x / 100, z / 100); return Math.hypot(bx, bz) * 1e6; },
  });
}

/* ---------- 7. A magnet is made of loops ---------- */

const loopsStories: Record<Level, (Case | ((r: Random) => Case))[]> = {
  1: [
    (r) => {
      const n = r.pick([2, 3, 4, 5]), thing = r.pick(["A long bar magnet", "A magnetized knitting needle", "A long rod of magnetized steel"]);
      return {
        question: `${thing} is cut across into ${n} pieces. How many north poles do the pieces have in all?`,
        right: [num(n), "Each piece is a complete magnet with its own north end and south end."],
        wrong: [["One, the old north end", "The old end was only the place where the row of loops stopped. After the cut, every piece has a place like that.", "pole-stuff"], ["None, because the magnet is destroyed", "The tiny loops inside still point the same way. Cutting doesn't disturb them much.", "pole-stuff"], [num(2 * n), "Each piece has two ends, but only one of them is a north pole. The other one is a south pole.", "one-part-only"]],
        solution: ["A magnet is made of tiny loops, one behind the other, all pointing the same way.", "Every piece is still a row of loops like that, only shorter.", `So each of the ${n} pieces has one north end and one south end, which makes ${n} north poles.`],
        sense: "You can keep breaking a magnetized needle until your tools are too big for the pieces, and it's true every time.",
        because: "Put the pieces back together. Wherever a north end meets a south end, the two cancel, and that leaves one of each at the outer ends, as before the cut.",
      };
    },
    {
      question: "In a block of iron, all the tiny loops are lined up side by side, pointing the same way. Where do their currents not cancel?",
      right: ["Only around the outer skin", "Inside, every loop has neighbors, and along a shared edge their currents run opposite ways."],
      wrong: [["Only at the two ends, where the poles are", "At the ends the loops lie flat, side by side, so neighbors cancel there too. What's left runs around the sides.", "pole-stuff"], ["Nowhere, they all cancel", "At the outer edge a loop has no neighbor, so its current is left over there.", "one-part-only"], ["Everywhere, they all add up", "Look at the edge that two neighbors share. One current runs up it while the other runs down it.", "lost-direction"]],
      solution: ["Draw a floor of square tiles, and on each tile draw a current around the edge, always in the same direction, say counterclockwise.", "On every line between two tiles, two currents run opposite ways and cancel.", "Only at the outer edge of the floor do the currents have no partner. Together they make one large current around the block."],
      sense: "That's why a bar magnet looks just like a coil of the same size from outside.",
      because: "It works for any number of tiles. Try it with a drawing of two: the shared side cancels, and what's left runs around both.",
    },
    (r) => {
      const [what, why] = r.pick([["You heat a steel magnet until it glows and let it cool", "The heat shakes up the tiny loops, and they end up pointing in all directions."], ["You hit a steel magnet hard with a hammer many times", "The blows let the tiny loops turn, and many of them no longer line up with the rest."]] as const);
      return {
        question: `${what}. Afterward it's a weak magnet or none at all. What happened?`,
        right: ["Its tiny loops no longer point the same way", why],
        wrong: [["Its magnetism has leaked out of the ends", "Nothing flows out of a magnet. The iron still has all its loops, but they're no longer in order.", "pole-stuff"], ["Its tiny currents have run down, as in a battery", "They don't need a power supply. They come from the motion and spin of the electrons in every atom, and those never stop.", "only-wires"]],
        solution: ["Every atom of iron acts as a tiny loop, both before and after.", why, "Loops that point every which way cancel each other, so there's hardly any field left outside."],
        sense: "You can get the magnet back. Put it in a strong coil, and the loops line up again.",
        because: "If something had leaked out, a coil would have to put it back in to make the steel a magnet again. But a coil adds nothing to the steel, it only turns what's already there.",
      };
    },
  ],
  2: [
    (r) => {
      const thing = r.pick(["bar magnet", "magnetized steel rod"]), who = r.pick(PEOPLE);
      return {
        question: `${who} wants a north pole without a south pole and cuts a ${thing} lengthwise, along the line from the north end to the south end. What are the two halves?`,
        right: ["Two thinner magnets, each with a north end and a south end", "Both halves are still full of loops that point along the length, so each half is still a stack of loops."],
        wrong: [["One half is a north pole and the other is a south pole", "The cut runs from north to south, so each half gets part of both ends.", "pole-stuff"], ["Two pieces without poles, because the loops were cut open", "The loops are as small as atoms. A saw passes between them and leaves almost all of them whole.", "pole-stuff"]],
        solution: ["The loops inside point along the length of the magnet.", "In each half the loops still point that way, so each half has a current around its own skin.", "So each half is a magnet of the same length, only thinner."],
        sense: "On the two freshly cut faces the skin currents run opposite ways. That's why they canceled while the halves were still together.",
        because: "The outflow of B from any closed surface is zero, but a box around a lone north pole would have flux going out and none coming in. No cut can produce that.",
      };
    },
    (r) => {
      const [now, more] = r.pick([["1.9 tesla", "The coil's current is made five times as large"], ["2 tesla", "The current in the coil is doubled"], ["1.8 tesla", "The current in the coil is made ten times as large"]] as const);
      return {
        question: `A coil with an iron core already gives about ${now}. ${more}. Why does the field hardly grow?`,
        right: ["Nearly all the tiny loops in the iron are lined up already", "The iron can't give more than all its loops together. From here on, only the coil's own small field grows."],
        wrong: [["The current now goes around the iron and no longer through it", "It never went through the iron. The coil only lines up the iron's own loops.", "only-wires"], ["The iron has used up its magnetism", "Nothing gets used up. All the loops are already helping, and that's why there are no more to join in.", "pole-stuff"], ["The field goes with the square root of the current", "For the coil alone the field goes with the current itself. It levels off because the iron has reached its limit.", "wrong-power"]],
        solution: ["With an iron core, most of the field comes from the iron's own tiny loops, not from the coil.", "The coil's job is to line them up. Once they all point the same way, the iron has no more to give.", "That happens at about 2 tesla. Beyond that you only gain what the coil itself adds."],
        sense: "That's why the strongest magnets rely on huge currents, often in superconducting wire, and not on iron.",
        because: "Think of calling to a room full of people until they turn and face you. If you shout louder, the last few turn too, but after that shouting louder does nothing.",
      };
    },
    (r) => {
      const thing = r.pick(["an iron nail", "a paper clip", "a steel screw"]);
      return {
        question: `You hold a magnet near ${thing} that isn't a magnet itself. It gets pulled in, whichever end of the magnet you use. Why?`,
        right: ["It becomes a magnet, with the opposite pole facing yours", "The magnet lines up the tiny loops inside it. Near a north end the loops turn so that a south end faces it, and near a south end it's the other way around."],
        wrong: [["Iron is full of the opposite pole", "Then one end of your magnet would push it away, but both ends pull.", "pole-stuff"], ["A magnet pulls on everything that is made of metal", "Try it with aluminum foil or a copper pipe, and you won't notice a pull. It takes loops that line up together, as they do in iron.", "one-part-only"]],
        solution: ["In iron the tiny loops are lined up in small groups, but in an ordinary piece the groups point every which way and cancel.", "In the field of the magnet they line up with it.", "That makes the piece of iron a magnet too, with its opposite pole facing yours, so it's pulled in. Flip your magnet, and the loops flip too."],
        sense: "Hang a paper clip on a magnet, and a second clip will stick to the first. Take the magnet away, and they mostly stop sticking.",
        because: "Two magnets can pull or push, depending on which ends meet. Here you only ever get a pull, so the iron must take its direction from the magnet instead of having its own.",
      };
    },
    (r) => {
      const years = r.pick([2, 5, 10]);
      return {
        question: `A hospital scanner runs on a coil of superconducting wire. Its current was started ${years} years ago, and the current supply has been disconnected ever since. Why doesn't the field die away?`,
        right: ["The wire has no resistance, so the current keeps going", "Nothing takes energy out of it, and a steady field doesn't need any to keep going. In copper, the only thing that uses up energy is the heat in the wire."],
        wrong: [["The current draws its power from the cooling machine", "The cooling only keeps the wire cold enough. It doesn't feed the current.", "one-part-only"], ["The coil has turned into a permanent magnet of iron", "The coil isn't made of iron at all. The current itself keeps going around.", "pole-stuff"]],
        solution: ["In a copper coil, all the power for a steady field turns into heat in the wire. None of it goes into the field.", "Without resistance there's no heat, so no power is needed.", "The current keeps going around its closed loop, and that keeps the field going too."],
        sense: "The electrons in every iron atom have been doing the same for billions of years, with no cooling at all.",
        because: "The field holds energy. If it got weaker by itself, that energy would have to go somewhere, and a wire without resistance has no way to turn it into heat.",
      };
    },
  ],
  3: [
    (r) => {
      const B = r.pick([0.4, 0.8, 1, 1.2, 1.4]), len = r.pick([1, 2, 5]), per = B / K / 100, total = per * len;
      return {
        question: `A long magnet has a field of ${num(B)} T inside. Its tiny loops act like one current around its skin. How many amperes would have to go around each ${len === 1 ? "centimeter" : `${len} cm`} of an empty tube to make the same field?`,
        right: [`About ${num(total, 2)} amperes`, `In a coil B = n I/(ε₀ c²). So the current around each meter is ${num(B)} / 0.000001257 = ${num(B / K, 2)} amperes.`],
        wrong: [[`About ${num(B / K, 2)} amperes`, "That's the current around a whole meter of the magnet.", "raw-number", [`${num(B)} / 0.000001257 = ${num(B / K, 2)}`]], ["None, a magnet has no current in it", "It has no current in a wire. But its electrons move around and spin, and from outside that acts like a current around the skin.", "only-wires"], [`About ${num(total / 1000, 2)} amperes`, "You're off by a factor of 1,000. Check the millionths once more.", "raw-number", [`${num(B)} / 0.001257 = ${num(B / K / 1000, 2)} on a meter`]]],
        solution: ["The currents of the loops cancel inside, which leaves a current around the skin, just as in a long coil.", `In the formula for a coil, n I is the current around each meter: n I = B × ε₀ c² = ${num(B)} / 0.000001257 = ${num(B / K, 2)} amperes.`, `On ${len} cm that's ${num(B / K, 2)} × ${len / 100} = ${num(total, 2)} amperes.`],
        sense: "A copper coil would need serious cooling to carry that much. The atoms do it without making any heat.",
        because: "Check it backward with one turn of wire on each centimeter. With 10,000 amperes in it, you'd get 1.257 × 100 × 10,000 millionths of a tesla, which is 1.26 T.",
      };
    },
    {
      question: "A steel ring is magnetized all the way around, so its tiny loops follow one behind the other along the ring. There's no field outside. Then you saw out a thin slice. What happens?",
      right: ["The two faces of the gap become opposite poles", "Now the row of loops has two ends, one on each side of the cut, and there's a field between them."],
      wrong: [["Nothing, because a ring without poles isn't a magnet", "Its loops were lined up all along. The row just had no end, so there were no poles.", "pole-stuff"], ["The north half and the south half of the ring come apart", "The ring didn't have halves like that. The cut makes the poles, wherever you put it.", "pole-stuff"]],
      solution: ["In the ring each loop is followed by the next, all the way around. The field runs around inside and never comes out.", "A pole is a place where the row of loops stops, and a closed ring has no place like that.", "When you saw out a slice, you get two of them, and the field crosses the gap between them."],
      sense: "The heads that recorded onto tapes and early hard disks worked like this. They were rings with a tiny gap where the field came out.",
      because: "The outflow of B is zero everywhere. So the field running around in the steel can't just stop at the cut. It has to continue through the gap.",
    },
    (r) => {
      const thing = r.pick(["a long bar magnet", "a long rod of magnetized steel"]);
      return {
        question: `You drill a thin hole all the way through ${thing}, along its axis. How strong is the field in the hole, far from the ends?`,
        right: ["Nearly zero", "On the wall of the hole, the tiny loops leave a second current that's just as strong and goes around the other way."],
        wrong: [["As strong as in the steel around it", "That would be true if there were only a current around the outer skin. But the wall of the hole is an edge too.", "one-part-only"], ["Stronger, because the lines are squeezed into the hole", "Nothing squeezes them. Work it out from the currents, and you'll see that the outer skin and the wall of the hole work against each other.", "pole-stuff"]],
        solution: ["The magnet acts like a current around its outer skin. By itself, that would give a uniform field everywhere inside, including in the hole.", "But at the wall of the hole the loops are missing a neighbor too. That leaves a current there, and it goes around the opposite way.", "On each meter it's as large as the outer one, so inside the hole the two fields cancel.", "In the steel you're outside the inner current, so only the outer one counts there."],
        sense: "It's just like two long coils, one inside the other, with opposite currents.",
        because: "Imagine drilling out nearly everything until the magnet is a paper-thin pipe. With almost no steel left, you wouldn't expect a strong field in the middle.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} claims to have a box with a single north pole in it. Which measurement from outside would settle it?`,
        right: ["Add up the flux of B through all six sides, counting what goes in as minus", "For any ordinary magnet, whatever its shape, as much goes in as comes out, so the sum is zero. With a lone north pole it would be larger than zero."],
        wrong: [["Hold a compass next to one side of the box and see whether it points away", "It does that beside the north end of a bar magnet too. You have to check all the sides.", "one-part-only"], ["Weigh the box, since the north pole must weigh something", "A weight can't tell you what's inside. Only the field all around the box shows whether there's a lone pole.", "pole-stuff"], ["Add up B once around the box, along a closed loop", "That's Ampère's law. That sum tells you about the current through the loop, not about a pole.", "rule-from-elsewhere"]],
        solution: ["A lone pole would do for B what a charge does for E. It would be a place where lines begin.", "So add up what flows out of the closed box, through all the sides together.", "With loops inside, every line that comes out goes back in somewhere, so the sum is zero. With a lone pole it couldn't be zero."],
        sense: "People have passed moon rocks, iron ore and sea water through coils to look for lone poles, and so far no one has found one.",
        because: "The law that rules out a lone pole is ∇·B = 0, and this sum over all the sides is exactly what that law says about the box.",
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
        { value: B / PI, why: "That's the rule for a long straight wire. In a ring every step is this close, and they all push the same way.", mistake: "rule-from-elsewhere", work: [`${N === 1 ? "" : `${N} × `}1.257 × ${I} / (2π × ${a}) = ${num(B / PI)}`] },
        ...(N > 1 ? [{ value: B / N, why: `That's one turn, but all ${N} go around the same center.`, mistake: "one-part-only", work: [`1.257 × ${I} / (2 × ${a}) = ${num(B / N)}`] }] : []),
        wide ? { value: B / 2, why: `You used the diameter. The formula needs the radius, ${rad} cm.`, mistake: "raw-number", work: [`${N === 1 ? "" : `${N} × `}1.257 × ${I} / (2 × ${(2 * rad) / 100}) = ${num(B / 2)}`] } : { value: 2 * B, why: "The 2 below the line got lost: B = I/(2 ε₀ c² a).", mistake: "upside-down", work: [`${N === 1 ? "" : `${N} × `}1.257 × ${I} / ${a} = ${num(2 * B)}`] },
        { value: B / a, why: "You divided by the square of the radius. The field of one step does fade with the square, but a wider ring also has more steps.", mistake: "wrong-power", work: [`${N === 1 ? "" : `${N} × `}1.257 × ${I} / (2 × ${a}²) = ${num(B / a)}`] },
      ],
      typed: { unit: "microtesla", hint: "Every step of the ring is equally far from the center, and they all push the same way. 1/(ε₀ c²) is 1.257 microtesla-meters for each ampere." },
      solution: [`Each step s of the wire gives I s/(4π ε₀ c² a²), because it's at a right angle to the line to the center.`, "They all push the same way, and all the steps together are 2π a long, so one turn gives B = I/(2 ε₀ c² a).", ...(N > 1 ? [`${N} turns give ${N} times that.`] : []), `B = ${say} = ${num(B)} microtesla.`],
      sense: byEarth(B),
      proof: () => N * bySteps(arc(a), I, [0, 0, 0])[2] * 1e6,
    });
  }
  const s = r.pick([1, 2, 5]), I = r.pick([5, 10, 20, 40, 50, 100]), d = r.pick([10, 20, 25, 30, 40, 50]), deg = r.pick([90, 90, 30, 45, 60]), m = d / 100, sin = Math.sin(deg * RAD), B = ((K4 * I * (s / 100) * sin) / (m * m)) * 1e9;
  if (d < 6 * s || B < 5) return null;
  return either(r, {
    question: `A step of wire ${s} cm long carries ${I} amperes. It's part of a large circuit. You're ${d} cm away, and the line from it to you makes ${deg === 90 ? "a right angle" : `an angle of ${deg}°`} with the wire. How much does this one step add to B where you are?`,
    right: { value: B, why: `B = I s sin θ/(4π ε₀ c² r²) = 10⁻⁷ × ${I} × ${s / 100}${deg === 90 ? "" : ` × ${num(sin)}`} / ${m}² = ${num(B)} billionths of a tesla.` },
    wrong: [
      { value: B * m, why: "You divided by the distance, which is the rule for A. The B of one step fades with the square.", mistake: "a-is-not-b", work: [`10⁻⁷ × ${I} × ${s / 100}${deg === 90 ? "" : ` × ${num(sin)}`} / ${m} = ${num(B * m * 1e-9)} T`] },
      ...(deg === 90 ? [] : [{ value: B / sin, why: "You left out the angle. It doesn't matter for A, but for B only the part of the step across the line counts.", mistake: "a-is-not-b", work: [`10⁻⁷ × ${I} × ${s / 100} / ${m}² = ${num((B / sin) * 1e-9)} T`] }]),
      { value: B * 100, why: `The step is ${s} cm long. In meters that's ${s / 100}.`, mistake: "raw-number", work: [`10⁻⁷ × ${I} × ${s}${deg === 90 ? "" : ` × ${num(sin)}`} / ${m}² = ${num(B * 1e-7)} T`] },
      { value: (B * m * m) / (s / 100), why: "The distance and the length of the step are missing. A long step nearby gives more than a short one far away.", mistake: "one-part-only", work: [`10⁻⁷ × ${I}${deg === 90 ? "" : ` × ${num(sin)}`} = ${num(((B * m * m) / (s / 100)) * 1e-9)} T`] },
    ],
    typed: { unit: "billionths of a tesla", hint: "The law of Biot and Savart: I s sin θ/(4π ε₀ c² r²), with 1/(4π ε₀ c²) = 10⁻⁷." },
    solution: ["One step adds B = I s sin θ/(4π ε₀ c² r²), and 1/(4π ε₀ c²) = 10⁻⁷.", deg === 90 ? "At a right angle, the whole step lies across the line to you, so sin θ = 1." : `Only the part of the step across the line to you counts: sin ${deg}° = ${num(sin)}.`, `In meters: 10⁻⁷ × ${I} × ${s / 100}${deg === 90 ? "" : ` × ${num(sin)}`} / ${m}² = ${num(B * 1e-9)} T, or ${num(B)} billionths of a tesla.`],
    sense: "You can't measure this number by itself, because a step of steady current can't exist without the rest of its circuit. It's only one term in a sum.",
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
      question: `${N === 1 ? "A single round loop of wire" : `A flat round coil of ${N} turns`} has a radius of ${rad} cm. How much current gives ${num(want)} microtesla at its center?`,
      right: { value: need, why: `One ampere gives ${N === 1 ? "" : `${N} × `}1.257 / (2 × ${a}) = ${num((1.257 * N) / (2 * a))} microtesla, and ${num(want)} / ${num((1.257 * N) / (2 * a))} = ${num(need)}.` },
      wrong: [
        { value: need * PI, why: "You used the rule for a long straight wire. With the same current, a ring gives about 3 times as much.", mistake: "rule-from-elsewhere", work: [`${num(want)} × 2π × ${a} / ${N === 1 ? "1.257" : `(1.257 × ${N})`} = ${num(need * PI)}`] },
        { value: (1.257 * N) / (2 * a), why: "That's the field from one ampere. How many amperes do you need?", mistake: "stopped-early", work: [`${N === 1 ? "" : `${N} × `}1.257 / (2 × ${a}) = ${num((1.257 * N) / (2 * a))}`] },
        { value: need / 2, why: "The 2 below the line got lost: B = I/(2 ε₀ c² a).", mistake: "upside-down", work: [`${num(want)} × ${a} / ${N === 1 ? "1.257" : `(1.257 × ${N})`} = ${num(need / 2)}`] },
        ...(N > 1 ? [{ value: need * N, why: `You counted one turn. All ${N} help, so you need less current.`, mistake: "one-part-only", work: [`${num(want)} × 2 × ${a} / 1.257 = ${num(need * N)}`] }] : []),
      ],
      typed: { unit: "amperes", hint: "How many microtesla does one ampere give at the center?" },
      solution: ["In the middle of a ring each turn gives B = I/(2 ε₀ c² a).", `So one ampere gives ${N === 1 ? "" : `${N} × `}1.257 / (2 × ${a}) = ${num((1.257 * N) / (2 * a))} microtesla.`, `You want ${num(want)}, so you need ${num(want)} / ${num((1.257 * N) / (2 * a))} = ${num(need)} amperes.`],
      sense: N === 1 ? "A single turn takes a large current, and that's why coils have so many." : "With this many turns, a small power supply is enough.",
      proof: () => solve((i) => N * bySteps(arc(a), i, [0, 0, 0], 200)[2] * 1e6 - want, 0, 500),
    });
  }
  return either(r, {
    question: `A wire comes straight toward a point P. ${rad} cm before it gets there, it turns aside, follows ${words} around P, and then heads straight away from P. It carries ${I} amperes. How strong is the field at P?`,
    right: { value: B, why: `The straight parts lie on lines through P and add nothing. The bent part is ${frac} of a ring, and a whole ring gives ${num(full)} microtesla, so that's ${num(B)}.` },
    wrong: shift([
      { value: full, why: `That's a whole ring, but here the wire only covers ${words}.`, mistake: "one-part-only", work: [`1.257 × ${I} / (2 × ${a}) = ${num(full)}`] },
      { value: B + wireAt(I, a), why: "You gave the straight parts a field at P. But they lie on lines through P, so sin θ is zero, and they add to A there but not to B.", mistake: "a-is-not-b", work: [`${num(B)} + 1.257 × ${I} / (2π × ${a}) = ${num(B + wireAt(I, a))}`] },
      { value: B / PI, why: "You used a fraction of the rule for a straight wire. In a ring all the steps are equally close.", mistake: "rule-from-elsewhere", work: [`${frac} × 1.257 × ${I} / (2π × ${a}) = ${num(B / PI)}`] },
      { value: B * 2, why: "The 2 below the line got lost: a ring gives I/(2 ε₀ c² a).", mistake: "upside-down", work: [`${frac} × 1.257 × ${I} / ${a} = ${num(2 * B)}`] },
      { value: B / 2, why: `You used ${2 * rad} cm, the whole width of the circle. The formula needs the radius, ${rad} cm.`, mistake: "raw-number", work: [`${frac} × 1.257 × ${I} / (2 × ${num(2 * a)}) = ${num(B / 2)}`] },
    ], r.chance(0.5) ? 2 : 0),
    typed: { unit: "microtesla", hint: "Go along the wire step by step. Which steps point straight at P or away from it, and which ones run across the line to P?" },
    solution: ["Split the wire into three parts.", "Both straight parts lie on lines through P. Every step there points right at P or away from it, so sin θ = 0 and it adds nothing to B.", `On the bent part every step is ${rad} cm away and at a right angle to the line to P. A whole ring would give 1.257 × ${I} / (2 × ${a}) = ${num(full)} microtesla.`, `Here the wire covers ${words}: ${num(full)} × ${frac} = ${num(B)} microtesla.`],
    sense: "Adding up steps lets you take a wire apart and look at each piece separately. Ampère's law wouldn't help here, because there's no circle with the same B all the way around.",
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
      right: { value: B, why: `Every step is √(${p}² + ${q}²) = ${h} cm away, and the fraction of its push along the axis is ${p}/${h}. So B = ${pre} × ${a}² / (2 × ${d}³) = ${num(B)} microtesla.` },
      wrong: [
        { value: B * (h / p), why: `You added the full push of every step. But each push is tilted, and only the fraction ${p}/${h} of it points along the axis. The rest cancels around the ring.`, mistake: "arrows-as-numbers", work: [`${pre} × ${a} / (2 × ${d}²) = ${num(B * (h / p))}`] },
        { value: N * ringMid(I, a), why: `That's the field at the center. Up here every step is ${h} cm away, and its push is tilted.`, mistake: "one-part-only", work: [`${pre} / (2 × ${a}) = ${num(N * ringMid(I, a))}`] },
        { value: ((N * K * I * a * a) / (2 * (q / 100) ** 3)) * 1e6, why: `You used the rule for far away, with the height ${q} cm as the distance. You're too close for that, because the wire is ${h} cm from you.`, mistake: "rule-from-elsewhere", work: [`${pre} × ${a}² / (2 × ${q / 100}³) = ${num(((N * K * I * a * a) / (2 * (q / 100) ** 3)) * 1e6)}`] },
      ],
      typed: { unit: "microtesla", hint: "How far is each step from the point? And what fraction of its push points along the axis?" },
      solution: [`Each step of the ring is √(${p}² + ${q}²) = ${h} cm from the point, and that line is at a right angle to the step. So a step s gives I s/(4π ε₀ c² d²), with d = ${d} m.`, `Its push is at a right angle to that slanted line, so it's tilted. The fraction ${p}/${h} of it points along the axis, and the sideways part cancels with the opposite step.`, `All the steps together are 2π a long, so B = I a²/(2 ε₀ c² d³) for each turn.`, `B = ${pre} × ${a}² / (2 × ${d}³) = ${num(B)} microtesla.`],
      sense: `At the center it's ${num(N * ringMid(I, a))}. Up here it has to be less, because the steps are farther away and their push is tilted.`,
      proof: () => N * bySteps(arc(a), I, [0, 0, q / 100])[2] * 1e6,
    });
  }
  if (kind === 1) {
    const [r1, r2] = r.pick([[2, 4], [2, 6], [3, 6], [4, 8], [5, 10], [4, 10], [5, 20], [3, 12], [6, 10], [4, 12]] as const), I = r.pick([2, 4, 5, 6, 8, 10, 15, 20]), same = r.chance(0.45), B1 = ringMid(I, r1 / 100) / 2, B2 = ringMid(I, r2 / 100) / 2, B = same ? B1 + B2 : B1 - B2;
    return either(r, {
      question: `A wire carries ${I} amperes. It follows a half circle with a radius of ${r1} cm around a point P, goes straight out along a line through P, and then follows a half circle with a radius of ${r2} cm around P, ${same ? "on the other side of P, so the current keeps going around P the same way" : "back on the same side of P, so the current now goes around P the opposite way"}. A straight piece on the same line closes the circuit. How strong is the field at P?`,
      right: { value: B, why: `The straight pieces lie on a line through P and add nothing. The half circles give ${num(B1)} and ${num(B2)} microtesla, ${same ? "the same way" : "opposite ways"}: ${num(B1)} ${same ? "+" : "−"} ${num(B2)} = ${num(B)}.` },
      wrong: [
        { value: same ? B1 - B2 : B1 + B2, why: same ? "You subtracted, but the current goes around P the same way on both half circles, so the fields add." : "You added them, but on the outer half circle the current comes back, so it goes around P the other way.", mistake: "lost-direction", work: [`${num(B1)} ${same ? "−" : "+"} ${num(B2)} = ${num(same ? B1 - B2 : B1 + B2)}`] },
        { value: 2 * B, why: "You counted both as whole rings, but each one is only half a ring.", mistake: "one-part-only", work: [`${num(2 * B1)} ${same ? "+" : "−"} ${num(2 * B2)} = ${num(2 * B)}`] },
        { value: B1, why: `The outer half circle is missing. It's ${num(r2 / r1)} times as far away, but also longer, so it still counts.`, mistake: "one-part-only", work: [`1.257 × ${I} / (4 × ${r1 / 100}) = ${num(B1)}`] },
      ],
      typed: { unit: "microtesla", hint: "Split the wire into four pieces. What does each one give at P, and which way does its current go around P?" },
      solution: ["The straight pieces lie on a line through P, so they point right at it or away from it and add nothing.", `Inner half circle: half of 1.257 × ${I} / (2 × ${r1 / 100}), which is ${num(B1)} microtesla.`, `Outer half circle: half of 1.257 × ${I} / (2 × ${r2 / 100}), which is ${num(B2)} microtesla.`, `The current goes around P ${same ? "the same way on both, so they add up" : "opposite ways, so we subtract"}: ${num(B1)} ${same ? "+" : "−"} ${num(B2)} = ${num(B)} microtesla.`],
      sense: "A half circle twice as wide gives half as much, not a quarter, because it also has twice as much wire.",
      proof: () => { const back = same ? arc(r2 / 100, 0.5, 1) : arc(r2 / 100, 0.5, 0); return (bySteps(arc(r1 / 100, 0, 0.5), I, [0, 0, 0], 300)[2] + bySteps(back, I, [0, 0, 0], 300)[2]) * 1e6; },
    });
  }
  const rad = r.pick([2, 3, 4, 5, 6, 8, 10]), I = r.pick([3, 5, 8, 10, 12, 15, 20]), help = r.chance(0.5), a = rad / 100, ring = ringMid(I, a), wire = wireAt(I, a), B = help ? ring + wire : ring - wire;
  return either(r, {
    question: `A long straight wire has a single round loop with a radius of ${rad} cm bent into it, all in one plane, ${help ? "like the loop of a roller coaster: the wire crosses itself at the bottom of the ring" : "like the Greek letter Ω: the wire turns aside at the bottom of the ring and doesn't cross itself"}. So the straight part runs along the edge of the ring, ${rad} cm from its center. The current is ${I} amperes. At the center, the straight part and the ring push the field ${help ? "the same way" : "opposite ways"}. How strong is the field there?`,
    right: { value: B, why: `The ring gives 1.257 × ${I} / (2 × ${a}) = ${num(ring)} and the straight wire 1.257 × ${I} / (2π × ${a}) = ${num(wire)} microtesla. ${help ? "They add up to" : "Subtract, and you get"} ${num(B)}.` },
    wrong: [
      { value: help ? ring - wire : ring + wire, why: `The two push ${help ? "the same way, so they add up" : "opposite ways, so you have to subtract"}.`, mistake: "lost-direction", work: [`${num(ring)} ${help ? "−" : "+"} ${num(wire)} = ${num(help ? ring - wire : ring + wire)}`] },
      { value: ring, why: "That's the ring alone. The straight wire passes the center at the same distance, so its field counts too.", mistake: "one-part-only", work: [`1.257 × ${I} / (2 × ${a}) = ${num(ring)}`] },
      { value: help ? 2 * ring : 2 * wire, why: help ? "You used the rule for a ring for the straight wire too. Most of that wire is far from the center, so it only gives about a third as much." : "You used the rule for a straight wire for the ring too. The ring gives about 3 times as much.", mistake: "rule-from-elsewhere", work: [`2 × ${num(help ? ring : wire)} = ${num(help ? 2 * ring : 2 * wire)}`] },
      { value: wire, why: "That's the straight wire alone, and the ring gives the larger part.", mistake: "one-part-only", work: [`1.257 × ${I} / (2π × ${a}) = ${num(wire)}`] },
    ],
    typed: { unit: "microtesla", hint: "Fields add. Work out the ring and the straight wire separately, each with its own rule." },
    solution: ["Split the wire into a ring and a long straight wire, and add their fields.", `Ring, at its center: 1.257 × ${I} / (2 × ${a}) = ${num(ring)} microtesla.`, `Straight wire, ${a} m from the center: 1.257 × ${I} / (2π × ${a}) = ${num(wire)} microtesla.`, `They push ${help ? "the same way" : "opposite ways"}: ${num(ring)} ${help ? "+" : "−"} ${num(wire)} = ${num(B)} microtesla.`],
    sense: help ? "At the bottom of the ring its current runs the same way as in the straight wire, so the right-hand rule gives the same direction for both." : "At the bottom of the ring its current would run against the one in the straight wire, so the right-hand rule gives opposite directions.",
    // Another way: step by step along the ring, and along 400 radii of straight wire.
    proof: () => { const loop = bySteps(arc(a), I, [0, 0, 0])[2], line = bySteps((t) => { const w = (t - 0.5) * PI * 0.998; return [a * Math.tan(w), -a, 0]; }, I, [0, 0, 0])[2]; return (loop + (help ? line : -line)) * 1e6; },
  });
}

const ideas: Idea[] = [
  {
    id: "coil-field", name: "The field inside a long coil",
    spot: "You get the turns, length and current of a long coil, and the question asks for the field inside or how it changes. Or it asks about the heat in the coil.",
    teach: [
      "Imagine standing inside a long tunnel lit by rings of lamps, one ring after another. The rings near you give most of the light and the far ones hardly any. If someone makes the tunnel longer at its ends, you won't notice, but if they put the rings closer together, it gets brighter. The turns of a coil fill its inside with field in much the same way.",
      "So what counts isn't the total number of turns but how closely they're packed, and that's n, the turns on each meter. Each turn also gives more field if it carries more current. Put those together and you have B = n I/(ε₀ c²).",
      "Here's one number worth remembering. With one turn on each millimeter, n is 1,000, and with 1 ampere that gives 1,000 × 1.257 millionths, a little over a thousandth of a tesla. You can get to any other coil from there by multiplying.",
      "The price is heat. Doubling the current doubles the field but makes four times the heat, because twice as many electrons go by and each one is pushed twice as hard.",
    ],
    see: {
      demo: { plot: "solenoid" },
      guess: "This coil has 1,000 turns on each meter and carries 2 amperes. If you shorten it from 20 cm to 10 cm, will the field in the middle be half as strong? Guess first, then move the slider and read the value in the middle.",
      saw: "It hardly changes. It goes from 2.46 to 2.33 millitesla, still close to the 2.51 of an endless coil, because the turns you took away were far from the middle. But with 3 amperes instead of 2, everything grows by half.",
    },
    plan: [
      "Find n, the turns on each meter, by dividing all the turns by the length in meters.",
      "Multiply 1.257 millionths × n × I to get the field in tesla.",
      "Leave out the width, and once you have n, leave out the length too.",
      "Use the current itself for the field, but its square for the heat.",
      "Compare the result with the Earth's 0.05 millitesla, or with the few millitesla of a small fridge magnet.",
    ],
    say: {
      ask: "Why doesn't it help to make a long coil wider, or to make it longer with its turns just as close together?",
      points: ["The field comes mostly from the turns near you", "A longer coil only adds turns that are far away", "In a wider coil each turn is farther off, but more of them count as close", "So only the turns on each meter and the current are left"],
      model: "The field where I am comes mostly from the turns close to me. If the coil gets longer, the new turns are far away and add hardly anything. If it gets wider, every turn is farther from me and gives less, but turns farther along the tube now help more, and the two effects cancel. So all that matters is how closely the turns are packed and how much current they carry.",
    },
    step: "Wind it up",
    before: { lesson: "magnetostatics", what: "how Ampère's law gives the field inside a long coil" },
    make: (r, level) => (level === 1 ? coilOnce : level === 2 ? coilLikeLesson : coilStretch)(r),
  },
  {
    id: "what-a-is", name: "What A looks like", concept: true,
    spot: "The question is about the arrows of A: which way they point, whether they're the right ones, or which B you get from them.",
    teach: [
      "Imagine standing beside a busy road. Every truck drags some air along in the direction it's going, strongly near the road and more weakly farther away. A is like that dragged air. Every bit of current adds an arrow that points the way the current goes and gets shorter with distance. The arrows run along the road, never around it.",
      "Now stretch out your arms, one hand toward the road and the other away from it. The near hand gets pushed harder than the far one, so you start to turn. That turning is B. It's there because the wind is uneven, not because it's strong.",
      "Suppose a second wind blows too, the same everywhere. Both hands feel it equally, so it doesn't turn you. That's why there isn't just one right A. You can add anything that doesn't turn you, and B stays the same.",
      "In numbers, B_z = (how fast A_y grows along x) − (how fast A_x grows along y). With A_x = −3y and A_y = 2x, that's 2 − (−3) = 5 at every point.",
    ],
    see: {
      demo: { plot: "whirl" },
      guess: "This shows water in a whirlpool, and it goes around just as A does inside and outside a coil. The core has a radius of 2 cm. Read off a loop of 4 cm and then one of 8 cm. The water moves in both places, but would a tiny paddle wheel out there turn on its axle? Look at the circulation before you decide.",
      saw: "The speed is 0.50 at 4 cm and 0.25 at 8 cm, so the water does move. But the circulation is 1.00 for both loops, so the ring between them adds nothing and a wheel doesn't turn there. For a coil that means there's an A outside but no B. In the core it's different. From 1 cm to 2 cm the circulation grows from 0.25 to 1.00, so there a wheel does turn.",
    },
    plan: [
      "Ask whether the question is about A or about B, because they behave differently.",
      "For A from a piece of current, the arrow points along the current and fades as one over the distance, with no angle.",
      "For B from A, ask how the arrows of A change from place to place. Would a small paddle wheel turn there?",
      "To compare two different A, compare how they circulate, not their arrows.",
    ],
    say: {
      ask: "If you can choose A in many ways, how can it be of any use?",
      points: ["What we can measure is B, the curl of A", "Different A with the same circulation around every loop give the same B", "So I can choose the one that's easiest to work with", "The easiest one is a sum over distance, like the voltage of charges"],
      model: "A is like height on a map. I can count from the sea or from my street, and the hills are still the same. Every A with the same curl gives the same B, and B is what pushes on things. So the freedom does no harm, and it even helps, because I can pick the easiest A. That's the one where each bit of current adds an arrow in its own direction, fading as one over the distance. Then one hard problem turns into three sums like the ones for the voltage.",
    },
    step: "The vector potential",
    before: { lesson: "fields", what: "what a curl is, and how to find it from the parts of a field" },
    make: (r, level) => (level > 1 && r.chance(level === 2 ? 0.25 : 0.35) ? turningNumber(r, level) : fromCases(whichA)(r, level)),
  },
  {
    id: "around-is-through", name: "Once around A is the flux inside",
    spot: "The question asks for A at some distance, or a field fills a circle or only part of it, or you add up A around a loop.",
    teach: [
      "Imagine a strange orchard where the wind follows a rule: walk once around the fence, add up how much the wind helps you along the way, and the total is always the number of trees inside. You could count the trees without ever looking in. That's how it works with A and B. If you add up A once around a loop, you get all the B that goes through the loop, which is the flux.",
      "Try it with small numbers. The field is 0.2 T everywhere, and you walk around a circle with a radius of 0.1 m. Its area is 0.0314 m², so the flux is 0.00628. The path is 0.628 m long, so A has to be 0.01 along the way. Now walk around at 0.2 m. The flux is 4 times as large but the path is only twice as long, so A has doubled.",
      "Now let the field end at 0.2 m, as it does at the winding of a coil, and keep walking farther out. The flux stops growing but the path keeps getting longer, so A gets smaller, as one over the distance. It doesn't stop where the field stops, because your loop still goes around the whole field.",
    ],
    see: {
      demo: { plot: "coilpotential" },
      guess: "The coil has a radius of 2 cm, and at 10 cm there's no field. Is there an A? And if you change the radius to 4 cm with the same field inside, how will A at 10 cm compare with its largest value?",
      saw: "With 2 cm, A at 10 cm is 20% of its largest value, and with 4 cm it's 40%. It climbs in a straight line out to the wire and then fades as one over the distance. B is zero everywhere outside, but a loop out there still goes around the flux in the middle.",
    },
    plan: [
      "Draw a loop through your point, a circle around the axis.",
      "Ask how much of its area the field fills. Only that part counts.",
      "Find the flux: that area in square meters, times B.",
      "Divide by the length of the path, 2π r, to get A along it.",
      "Check that A grows with r inside the coil and fades as one over r outside.",
    ],
    say: {
      ask: "Outside a long coil there's no magnetic field. How do you know that A isn't zero there?",
      points: ["Take a loop that goes around the coil", "The flux of B through it isn't zero, because the coil is inside it", "A added up around the loop has to equal that flux", "So A can't be zero all along the loop"],
      model: "I walk in a circle around the coil. My path never touches the field, but the whole coil is inside my loop, with all its flux. The sum of A along my path has to equal that flux. If A were zero everywhere on the path, the sum would be zero, and that's wrong. So there is an A out there. It circles the coil, and it gets weaker farther out, because the same sum is spread over a longer path.",
    },
    step: "Test it on a long coil",
    before: { lesson: "flux-and-circulation", what: "why going once around a loop tells you what goes through it" },
    make: (r, level) => (level === 1 ? loopOnce : level === 2 ? loopOutside : loopStretch)(r),
  },
  {
    id: "moving-charge", name: "Any moving charge is a current", concept: true,
    spot: "There's no wire, but something charged spins, falls, flies or gets carried along. Or someone is turning along with it.",
    teach: [
      "Imagine standing at a gate with a counter in your hand, counting the charge that goes by. You don't ask whether it comes on copper, on a rubber belt or on drops of rain. The coulombs that go by each second are the current, and the current makes the field.",
      "Take a ring that holds a millionth of a coulomb and spins 100 times each second. The whole charge goes by your gate 100 times, so you count 100 millionths of a coulomb each second, which is a current of 0.0001 A. If negative charge goes by backward, your counter shows the same as for positive charge going forward.",
      "A long drum with charge σ on each square meter and a skin moving at speed v works like a coil. The current around each meter of it is σ v, and that takes the place of n I.",
      "Be careful when you ride along, though. Drink tea on a smooth train and nothing tells you that you're moving. Drink it on a merry-go-round and the tea climbs up the side of the cup. If you move straight and steadily you can use all the laws as they are, but not if you're turning.",
    ],
    see: {
      demo: { plot: "fieldmix" },
      guess: "Set E to 1 and B to 0. That's what you'd find standing still next to a charge at rest, an electric field and nothing else. Now you run past the charge. Will you find a magnetic field too? And at what speed is there none?",
      saw: "The magnetic field is only gone at speed zero. At a tenth of the speed of light its size is 0.10 and at two tenths it's 0.20, so it grows with the speed, as the field of a current does. (The minus sign only gives the direction.) When you run past a charge, the charge goes by you, and that's a current without any wire.",
    },
    plan: [
      "Look for charge that's moving past you, and note its sign and direction.",
      "Ask whether just as much opposite charge is moving along with it. If so, the two cancel.",
      "Find the current, which is the charge that goes by in one second. For a ring, that's its charge × turns each second.",
      "Use the rule for a coil, a ring or a wire of the same shape.",
      "Ask who is speaking. If that person is turning, look at it from the ground instead.",
    ],
    say: {
      ask: "You rub a plastic plate and spin it. Is it a magnet now?",
      points: ["Rubbing leaves extra charge of one sign on it", "When the plate spins, that charge goes around", "Charge going around is a current in a ring", "So there's a field along the axis, but a very weak one"],
      model: "Yes, a very weak one. Rubbing leaves some extra charge on the plate. While the plate is at rest, there's only an electric field. When it spins, the charge goes around and around, and that's a current in rings, just as in a coil. So there's a magnetic field along the axis. It's thousands of times weaker than the Earth's field, though, because a plate in air can only hold a tiny amount of charge.",
    },
    step: "Going deeper: the current of the drum",
    before: { lesson: "magnetostatics", what: "what a current is, and what you find when you ride along with a charge" },
    make: (r, level) => (r.chance([0.4, 0.4, 0.45][level - 1]) ? (level === 1 ? spinCurrent(r) : drumField(r, level)) : fromCases(movers)(r, level)),
  },
  {
    id: "far-loop", name: "Far away only the magnetic moment counts",
    spot: "You're far away from a small coil, a small magnet or a planet, and the question changes the distance, the turns or the area.",
    teach: [
      "Look at a house at night from a faraway hill. All you see is a point of light. You can't tell whether the window is round or square, only how bright it is. For a coil, that brightness is its magnetic moment, turns × current × area. From far away, two coils with the same moment look alike, whatever their shape.",
      "How fast does the field fade? Think of standing beside the loop. One side of it pushes the field one way and the opposite side pushes it the other way. Up close, one side is clearly nearer and wins, but far away they're almost equally far from you and nearly everything cancels. That costs one more power than for a single charge, so the field goes as one over the distance cubed.",
      "So at twice the distance the field is 8 times weaker, at three times it's 27 times weaker, and at ten times it's 1,000 times weaker. That's why a magnet that pulls hard on a nail 2 cm away does nothing you'd notice at 20 cm.",
      "Direction matters too. On the axis, straight above a loop that's lying flat, the field is twice as strong as at the same distance to the side.",
    ],
    see: {
      demo: { plot: "loopfield" },
      guess: "Compare the simple dipole rule with the true field of a round loop. How many radii away would you have to be to trust the simple rule: 2, 3 or 6? Read off how much too large it is.",
      saw: "At 2 radii the simple rule is 40% too large, at 3 it's 17%, and at 6 it's only 4%. From there on, the loop's shape hardly matters, only its magnetic moment.",
    },
    plan: [
      "Check that you're far away. The distance should be at least 6 times the radius of the loop.",
      "Find the magnetic moment: turns × current × area, in square meters.",
      "On the axis use 2 μ × 10⁻⁷ / r³, and beside the loop μ × 10⁻⁷ / r³.",
      "If you already know the field at one place, skip the moment and scale it. At twice the distance an eighth is left.",
      "Count the distance from the middle of the loop, and for a planet from its center.",
    ],
    say: {
      ask: "Why does the field of a small magnet fade so much faster than the light of a lamp?",
      points: ["A lamp's light spreads out, so it fades with the square of the distance", "In a loop the opposite sides work against each other", "The farther away you are, the more equal their distances and the better they cancel", "That makes it one over the cube"],
      model: "The light of a lamp just spreads over a bigger and bigger ball, so it goes down with the square. With a small loop something else happens too. Its two sides push the field in opposite ways, and I only feel the difference. Up close one side is clearly nearer. From far away the two are almost equally far, so there's hardly any difference left. That costs one more power of the distance, and I get the cube.",
    },
    step: "A small loop is a magnet",
    before: { lesson: "dipoles", what: "two opposite charges close together, and why their field fades with the cube" },
    make: (r, level) => (level === 1 ? momentOnce : level === 2 ? momentField : momentStretch)(r),
  },
  {
    id: "any-angle", name: "Two parts at any angle",
    spot: "You're neither on the axis of the loop nor straight beside it, or a compass needle tips toward the ground.",
    teach: [
      "Hold a pencil at a slant in front of you. It has some length along the line to your eye and some length across that line. You could replace it with two shorter pencils, one pointing at you and one lying across. You can split the arrow μ of a loop in the same way, because fields add.",
      "For the part that points at you, μ cos θ, you're on the axis. For the part that points across, μ sin θ, you're beside the loop. So you only need the two results you already have, and the one for the axis is twice as strong.",
      "Let's say the field beside the loop at your distance is 10. At 60° from the axis, cos θ is 0.5 and sin θ is 0.866. Along the line that gives 2 × 10 × 0.5 = 10, and across it 8.66. They're at right angles, so the whole field is √(100 + 75) = 13.2.",
      "The direction is interesting too. On the Earth, the field points into the ground more steeply than you might expect, because the vertical part gets that extra 2.",
    ],
    see: {
      demo: { plot: "dipoleangle" },
      guess: "This graph was drawn for two charges, but far away a loop has the same field. At 0° the total is 2, and at 90° it's 1. What will it be at 45°: 1.5, or more? Set the angle and read off all three numbers.",
      saw: "It's 1.58. The parts are 1.41 along the line and 0.71 across it, and 1.41² + 0.71² is 2.5, the square of 1.58. The part along the line is twice the other, so the field is tilted 63° from the crosswise direction.",
    },
    plan: [
      "Find the field beside the loop at your distance, and call it u.",
      "Along the line to you, use 2 u cos θ, with θ counted from the axis.",
      "Across the line, use u sin θ.",
      "For the whole field, use Pythagoras. For its tilt, divide one part by the other to get the tangent.",
      "Check that the result is between u and 2 u.",
    ],
    say: {
      ask: "Why can you split the arrow of a loop into two arrows when there's only one loop?",
      points: ["Fields of several loops add up", "A tilted loop has the same currents as a staircase of small loops of two kinds", "Along the edges they share, the currents cancel", "So the two arrows together give the same field as the one"],
      model: "Because the fields of loops add up, and I can build a tilted loop out of others. I replace its flat area with a staircase of small loops, some lying flat and some standing up. Wherever two of them share an edge, their currents run opposite ways and cancel, so only the outline is left, and that's the original loop. The flat ones together make one arrow, and the upright ones make the other. The field is the same, and I've only counted it differently.",
    },
    step: "At any angle",
    before: { lesson: "vectors", what: "how to split an arrow into two parts at a right angle, and put them together again" },
    make: (r, level) => (level === 1 ? angleOnce : level === 2 ? angleWhole : angleStretch)(r),
  },
  {
    id: "made-of-loops", name: "A magnet is made of tiny loops", concept: true,
    spot: "Someone cuts, drills, heats or hammers a magnet, or there's iron in a coil, or the question is about north and south poles.",
    teach: [
      "Take a rope. It has two ends, but there's no “end stuff” in it, and if you cut it, each piece is a rope with two ends again. A magnet is like that. What fills it is tiny loops of current, about one for every atom, all pointing the same way. A pole is only the place where the row of loops stops.",
      "Now look at the loops from above, like tiles on a floor, each with a current around its edge. On the line between two tiles, the two currents run opposite ways and cancel. Only at the outer edge of the floor is there nothing to cancel with. So from outside, the whole magnet looks like one current around its skin, and that's a coil.",
      "In ordinary iron the loops point every which way and cancel. A coil around the iron lines them up, and then they give far more field than the coil itself. But there are only so many of them, and once they're all lined up, at about 2 tesla, the iron has nothing more to give.",
    ],
    see: {
      demo: { plot: "ironloop" },
      guess: "Here's iron inside a coil. H, along the bottom, is the current that the coil sends around each meter, and the height shows the field in the iron. Follow the curve for H going up. Between 300 and 1,000 the field is still rising. If you then double H from 1,000 to 2,000, does the field double too?",
      saw: "No. It's 1.3 tesla at 300 and 1.7 tesla at 1,000, and at 2,000 it's still 1.7, because the tiny loops are all lined up and the iron has no more to give. Now follow the curve back. When the coil is off, at H = 0, 1.29 tesla is left, because many loops stay lined up by themselves. That's a permanent magnet.",
    },
    plan: [
      "Forget the red and blue paint. Picture the tiny loops and which way they point.",
      "Ask where a loop has no neighbor. That's where current is left over, on the outer skin or on the wall of a hole.",
      "Ask where the row of loops stops. That's where the poles are.",
      "For iron, ask whether there are any loops left to line up.",
    ],
    say: {
      ask: "Why can't you get a north pole by itself by cutting a magnet?",
      points: ["There's no north stuff in one half", "The whole magnet is full of tiny loops that point the same way", "Each piece still has a row of loops like that", "Every row has two ends, so every piece has two poles"],
      model: "Because the north pole isn't a thing that sits in one half. The whole magnet is full of tiny loops, electrons that move around or spin, all lined up the same way. The north pole is only the end of that row. If I cut the magnet, both pieces are still rows of loops, and each one gets a new end at the cut. So I always get two complete magnets, however often I cut.",
    },
    step: "A magnet is a coil in disguise",
    before: { lesson: "flux-and-circulation", what: "why neighboring loops cancel along the edge they share" },
    make: fromCases(loopsStories),
  },
  {
    id: "add-the-steps", name: "Add up the steps of the wire",
    spot: "The question asks for the field at one point near a ring, part of a ring, or a wire with a simple bend.",
    teach: [
      "Hold a pencil sideways in front of you, and you see its full length. Turn it until the tip points at your eye, and you only see a dot. For the magnetic field, a step of wire works the same way. What counts is the length you'd see from where you are, and that's what sin θ stands for. The rest is one over the distance squared.",
      "So go along the wire and ask two things about each step: how far away is it, and how long does it look from here? Then add everything up. In the middle of a ring, every step is equally far away and shows its full length, so nothing is wasted. All the steps together are 2π a long, and B = I/(2 ε₀ c² a).",
      "With a radius of 10 cm and 1 ampere, a ring gives 1.257 / 0.2 = 6.3 microtesla. A straight wire that passes at 10 cm gives only 2, because most of it is far away and you see it nearly end-on.",
      "Remember that the pushes are arrows. If they don't all point the same way, as above the middle of a ring, only add the parts that do.",
    ],
    see: {
      demo: { plot: "loopfield" },
      guess: "Go up the axis of a ring by one radius. Every step of the wire is now 1.41 times as far away, and one over the square of that is a half. Will the field be half as strong as at the center? Set the distance to 1 and read the value for the loop.",
      saw: "It's 0.354, which is less than a half. Each step's push is now tilted by 45°, so only 0.707 of it points along the axis, and the rest cancels around the ring. And 0.5 × 0.707 is 0.354.",
    },
    plan: [
      "Split the wire into pieces: straight ones that point at you, bends around you, and long straight ones.",
      "A piece that points at you or away from you adds nothing.",
      "A bend around you is a fraction of a ring, so it gives that fraction of I/(2 ε₀ c² a).",
      "Use your right hand to find the direction for each piece, plus or minus.",
      "Add everything up, with the radius in meters.",
    ],
    say: {
      ask: "Why does a ring give about three times the field of a straight wire at the same distance?",
      points: ["In the ring every step is equally close to the center", "Every step shows its full length to the center", "Only a short part of the straight wire is close", "The rest is far away and seen almost end-on"],
      model: "In the ring, every bit of wire is the same short distance from the center, and seen from there it lies fully across. They all push the same way too. With the straight wire, only a few centimeters come that close. The rest runs off into the distance, where its field fades with the square, and I see it more and more end-on. When you add it all up, the ring gives π times as much.",
    },
    step: "Straight from the wire to B",
    before: { lesson: "magnetostatics", what: "the field of a long straight wire, and the right-hand rule" },
    make: (r, level) => (level === 1 ? stepOnce : level === 2 ? stepArc : stepStretch)(r),
  },
];

export const coach: LessonCoach = {
  lesson: "magnets-and-coils", mistakes, ideas,
  questions: {
    // You double the current in a coil and also double its number of turns per centimeter.
    "7tvljt": {
      idea: "coil-field", level: 1, options: [{ mistake: "one-part-only", work: ["The current doubles, so the field doubles."] }, null, { mistake: "wrong-power", work: ["2² × 2² = 16"] }],
      solution: ["Inside a long coil B = n I/(ε₀ c²). The turns on each meter, n, and the current, I, are both on top, and neither one is squared.", "Twice the current gives twice the field, because each turn gives twice as much.", "Twice as many turns on each centimeter doubles it again, because twice as many turns are close to you.", "So the field is 2 × 2 = 4 times as strong."],
      sense: "Heat is another story. The current makes four times as much of it, and with twice as much of the same wire that comes to eight times as much.",
    },
    // A coil 50 cm long has 2,000 turns and carries 8 amperes.
    "1fz3rnq": {
      idea: "coil-field", level: 2,
      typed: [
        { value: 20.1, why: "You used all 2,000 turns. The formula needs the turns on a whole meter, and this coil is only half a meter long.", mistake: "whole-winding", work: ["1.257 × 2,000 × 8 = 20,112 millionths of a tesla"] },
        { value: 0.402, why: "You divided by 50, which gives the turns on each centimeter. The formula needs the turns on each meter.", mistake: "raw-number", work: ["2,000 / 50 = 40", "1.257 × 40 × 8 = 402 millionths of a tesla"] },
        { value: 10.1, why: "You multiplied the turns by half a meter. But on a shorter coil the same turns sit closer together, so n is larger than 2,000.", mistake: "upside-down", work: ["2,000 × 0.5 = 1,000", "1.257 × 1,000 × 8 = 10,056 millionths of a tesla"] },
        { value: 5.03, why: "The current is missing. This is what one ampere would give.", mistake: "one-part-only", work: ["1.257 × 4,000 = 5,028 millionths of a tesla"] },
        { value: 0.0402, why: "That's the field in tesla, but the question asks for thousandths of a tesla.", mistake: "raw-number", work: ["0.000001257 × 4,000 × 8 = 0.0402 T"] },
      ],
      solution: ["The formula needs n, the turns on each meter. 2,000 turns on half a meter make 2,000 / 0.5 = 4,000 on a meter.", "B = n I/(ε₀ c²) = 1.257 millionths × 4,000 × 8.", "4,000 × 8 = 32,000, and times 1.257 that's 40,224 millionths of a tesla.", "A thousand millionths make one thousandth, so that's 40.2 millitesla."],
      sense: "Without iron, 40 millitesla is a lot. With 8 amperes in 4,000 turns on each meter, this coil would get hot within minutes.",
    },
    // Anna and Ben each work out A for the same magnet and get different arrows.
    "1o4s6zx": {
      idea: "what-a-is", level: 2, options: [null, { mistake: "one-true-a" }, { mistake: "one-true-a", work: ["Only the starting point can differ, so the difference has to be one constant arrow."] }],
      solution: ["What a magnet does depends on B, and B is the curl of A, which is how A circulates around small loops.", "Two sets of arrows can look very different and still circulate in the same way. The arrows (−B y/2, B x/2) go around in circles, while (0, B x) all lie along one direction, and both give the same uniform field B.", "If you subtract one from the other, what's left doesn't circulate anywhere. It's the slope of some landscape.", "So compare the circulation around loops. If it's the same for every loop, both are right."],
      sense: "It's like height. One map can count from the sea and another from the town square, and the slopes are the same. With A you have even more freedom.",
    },
    // A short piece of wire carries current to the north.
    "1a2szfd": {
      idea: "what-a-is", level: 1, options: [{ mistake: "a-is-not-b" }, { mistake: "a-is-not-b", work: ["A comes out of the wire the way E comes out of a charge."] }, null],
      solution: ["Each small piece of current adds j V/(4π ε₀ c² r) to A.", "The only arrow in that is j, which points along the current. The distance r only affects how long the added arrow is, and it doesn't matter which side of the wire you're on.", "So it's an arrow pointing north, and it gets shorter the farther east you go."],
      sense: "Because the arrow gets shorter farther out, there's also a B where you are. The near side of a small paddle wheel gets pushed harder than the far side.",
    },
    // A long coil has a radius of 2 cm and a field of 0.1 tesla inside. What is A at 5 cm from its axis?
    "utg5dt": {
      idea: "around-is-through", level: 2,
      typed: [
        { value: 2.5, why: "That's the rule for inside, A = B r/2. At 5 cm you're outside the coil, and most of your circle has no field in it.", mistake: "rule-from-elsewhere", work: ["0.1 × 0.05 / 2 = 0.0025"] },
        { value: 0, why: "B is zero out there, but A isn't. Once around the circle, it adds up to the whole flux of the coil.", mistake: "a-is-not-b", work: ["No field at 5 cm, so no A"] },
        { value: 0.126, why: "That's the flux of the coil, π a² B. Divide it by the length of the circle, 2π r, to get A.", mistake: "stopped-early", work: ["3.14 × 0.02² × 0.1 = 0.000126"] },
        { value: 40, why: "You used the lengths in centimeters. In meters the result is 100 times smaller.", mistake: "raw-number", work: ["0.1 × 2² / (2 × 5) = 0.04"] },
        { value: 1, why: "That's A right at the wire, its largest value. By 5 cm it has faded.", mistake: "rule-from-elsewhere", work: ["0.1 × 0.02 / 2 = 0.001"] },
      ],
      solution: ["Draw a circle of 5 cm around the axis. The field only fills the middle of it, out to 2 cm.", "Flux through the circle: π × 0.02² × 0.1. The space outside the coil adds nothing.", "A runs along the circle, and its sum around it has to equal this flux: A × 2π × 0.05 = π × 0.02² × 0.1.", "The π cancels: A = 0.1 × 0.0004 / 0.1 = 0.0004 T·m, or 0.4 thousandths."],
      sense: "At the wire it is 0.1 × 0.02 / 2 = 0.001, the largest value. At 5 cm you're 2.5 times as far out, and 0.001 / 2.5 = 0.0004.",
    },
    // A plastic drum carries electric charge on its outer skin, and you spin it.
    "giz8h4": {
      idea: "moving-charge", level: 1, options: [{ mistake: "only-wires" }, { mistake: "rider-at-rest", work: ["If I ride along on the skin, the charge beside me doesn't move."] }, null],
      solution: ["A current is charge going by, and it doesn't matter what carries it.", "Stand beside the drum. As the skin moves past you, it carries its charge around and around.", "That makes a current σ v around each meter of the drum. It flows the way the current in a long coil does, so it makes the same kind of field: B = σ v/(ε₀ c²)."],
      sense: "With as much charge as air allows and a speed of 100 m/s, you get about 3 billionths of a tesla. That's real, but far too weak for an ordinary compass.",
    },
    // Do the ends of the turning wire become charged?
    "1tcmqg7": {
      idea: "moving-charge", level: 3, options: [null, { mistake: "rider-at-rest", work: ["For me on the drum nothing moves, so there's no B and no push."] }, { mistake: "rider-at-rest" }],
      solution: ["Look at it from the ground first. There's a field B along the axis, and the wire moves across it. So its charges feel the push q v B along the wire, and one end becomes positive.", "The rider says that nothing moves. But the rider is turning, and you can feel that even with your eyes closed, because something seems to pull you outward all the time.", "The usual laws of E and B are for people who aren't turning. They don't work as they are for a rider who turns, and neither do Newton's laws.", "So we trust the view from the ground, and the ends do become charged. Everyone has to agree on that, because the amount of charge there is something you can count."],
      sense: "If the rider were moving straight ahead at a steady speed, the two arguments would have to agree. It's the turning that makes the difference.",
    },
    // At the magnetic equator the Earth's field is about 30 microtesla. θ = 45°
    "rmm323": {
      idea: "any-angle", level: 2,
      typed: [
        { value: 63.6, why: "You added the two parts like plain numbers. They're at right angles, so you need Pythagoras.", mistake: "arrows-as-numbers", work: ["42.4 + 21.2 = 63.6"] },
        { value: 30, why: "The 2 is missing. For the vertical part you're on the axis of the loop, where the field is twice as strong.", mistake: "which-place", work: ["√(21.2² + 21.2²) = 30"] },
        { value: 42.4, why: "That's only the vertical part. There's a horizontal part too.", mistake: "one-part-only", work: ["2 × 30 × 0.707 = 42.4"] },
        { value: 21.2, why: "That's only the horizontal part, and the vertical part is larger.", mistake: "one-part-only", work: ["30 × 0.707 = 21.2"] },
      ],
      solution: ["Beside a loop, at the equator, the field is u = 30 microtesla. On the axis it would be 60.", "At 45°, split the arrow μ. The fraction 0.707 of it points along the line to you, and 0.707 points across.", "The part along the line is vertical: 2 × 30 × 0.707 = 42.4. The part across it is horizontal: 30 × 0.707 = 21.2.", "They're at right angles: 42.4² + 21.2² = 2,247, and the square root is 47.4 microtesla."],
      sense: "It's between 30 and 60, as it has to be. The vertical part is twice the horizontal one, so a needle that's free to tip points 63° from the horizontal.",
    },
    // Above the magnetic equator the Earth's field is about 30 microtesla. Two Earth radii from the center?
    "y8ep35": {
      idea: "far-loop", level: 1,
      typed: [
        { value: 7.5, why: "You used the square of the distance, which is the rule for a single charge. The field of a small loop fades with the cube.", mistake: "wrong-power", work: ["30 / 2² = 7.5"] },
        { value: 15, why: "You used one over the distance itself, as for a long wire. For a small loop it's the cube.", mistake: "wrong-power", work: ["30 / 2 = 15"] },
        { value: 30, why: "You're twice as far from the center as the ground is, so the field can't be the same there.", mistake: "one-part-only", work: ["One radius up, 30 / 1³ = 30"] },
      ],
      solution: ["We count the distance from the center of the Earth. On the ground it's one radius, and now it's two.", "We're treating the Earth as a small loop, so its field goes as one over the distance cubed.", "2³ = 8, so 30 / 8 = 3.75 microtesla."],
      sense: "The space station, 400 km up, is only 1.06 radii from the center. The field there is still 83% of what it is on the ground.",
    },
    // You break a bar magnet in the middle.
    "1gf0f3r": {
      idea: "made-of-loops", level: 1, options: [{ mistake: "pole-stuff" }, { mistake: "pole-stuff", work: ["The magnetism belonged to the whole magnet, and now it's broken."] }, null],
      solution: ["A magnet is full of tiny loops that all point the same way, one behind the other.", "The break goes between the loops. In each half they still point the way they did before.", "Each half is a row of loops with two ends, and those ends are what we call poles. So each half is a complete magnet."],
      sense: "You can try it with a magnetized needle. Hang any piece of it from a thread, and it turns one end to the north.",
    },
    // A round loop has a radius of 10 cm and carries 20 amperes.
    "126zt3q": {
      idea: "add-the-steps", level: 1,
      typed: [
        { value: 40, why: "That's the rule for a long straight wire, I/(2π ε₀ c² r). In a ring every step is this close, so it gives π times as much.", mistake: "rule-from-elsewhere", work: ["1.257 × 20 / (2π × 0.1) = 40"] },
        { value: 251.4, why: "The 2 below the line got lost: B = I/(2 ε₀ c² a).", mistake: "upside-down", work: ["1.257 × 20 / 0.1 = 251.4"] },
        { value: 1.257, why: "You used 10 for the radius, but in meters it's 0.1.", mistake: "raw-number", work: ["1.257 × 20 / (2 × 10) = 1.257"] },
        { value: 1257, why: "You divided by the square of the radius. The field of one step does fade with the square, but a wider ring also has more steps.", mistake: "wrong-power", work: ["1.257 × 20 / (2 × 0.1²) = 1,257"] },
      ],
      solution: ["Each step s of the wire is 0.1 m from the center and at a right angle to the line to it. So it gives I s/(4π ε₀ c² a²).", "All the steps push the same way, and together they're 2π a long. So B = I/(2 ε₀ c² a).", "1.257 × 20 = 25.14, and 25.14 / (2 × 0.1) = 125.7 microtesla."],
      sense: "20 amperes is about what a kitchen stove takes, and even that gives only two and a half times the Earth's field in a single loop. That's why strong magnets need many turns.",
    },
    // You are far from a small coil of an unusual, crooked shape.
    "6snytw": {
      idea: "far-loop", level: 2, options: [{ mistake: "near-and-far" }, null, { mistake: "near-and-far", work: ["More wire, more current in it, more field."] }],
      solution: ["Cover the crooked shape with many tiny squares, each with the same current around its edge. Neighbors cancel inside, so only the crooked outline is left. That means all the squares together act just like the coil.", "From far away, each square counts with its current × area, and all their arrows point the same way.", "So all you need is the total area, times the current and the turns, and that's the magnetic moment.", "The bends only matter near the coil, where some squares are clearly closer to you than others."],
      sense: "If you fold the wire back on itself, the area is gone. All the wire is still there, but far away the field has nearly vanished.",
    },
  },
};
