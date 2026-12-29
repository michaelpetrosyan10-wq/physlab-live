import { fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { HBAR, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "neutral-no-push", habit: "part", name: "Neutral means no push",
    thinking: "An electric field pushes on charges, and this molecule has as much plus as minus. So it seems that the field cannot do anything to it.",
    why: [
      "Try it at home. Rub a plastic comb on wool and hold it over some small scraps of paper. They jump up to the comb, and paper is neutral.",
      "The two charges sit at slightly different places. If the field is stronger at one of them, one of the two pushes wins. And even in an even field the energy depends on how the molecule leans.",
    ],
    fix: "Ask how the energy of the molecule depends on the field, and how the field changes from place to place.",
    always: "Neutral only means that the total is zero. Look where the charges sit.",
  },
  {
    id: "energy-is-push", habit: "names", name: "Took energy for a push",
    thinking: "A strong field and a large difference in energy feel like force. So where the field is strong there should be a strong push, and where nothing is pushed the energies should be equal.",
    why: [
      "A ball on a high shelf has more energy than one on the floor. But it does not roll, for the shelf is level. Put it on a slope, and it rolls, even if the slope is low.",
      "A push is the slope of the energy: how much it changes from one place to the next. Between two flat plates the energies are changed, and they are the same everywhere. So nothing is pushed.",
    ],
    fix: "Draw the energy over the place. The push points downhill, and it is as strong as the hill is steep.",
    always: "No slope, no push, however high or low the energy is.",
  },
  {
    id: "added-plainly", habit: "adding", name: "Added where a triangle belongs",
    thinking: "Two things are at work, such as the leak and the field, or a strong wave and an error in the tuning. So you added what each of them does alone, as you would add two prices.",
    why: [
      "Try a tiny field: A = 10 and με = 0.1. Adding gives 10.1. But without a field the nitrogen is on both sides equally, so what the field costs on one side it saves on the other. In fact the level moves only by 0.0005.",
      "The two are like the short sides of a right triangle. The long side is always less than their sum. With 3 and 4 it is 5 and not 7.",
    ],
    fix: "Square both, add, and take the root. Then check that the result is larger than each and smaller than the sum.",
    always: "The two stand at a right angle: square, add, take the root.",
  },
  {
    id: "half-the-gap", habit: "names", name: "Mixed up the gap and half of it",
    thinking: "The link A, the level above E₀ and the gap between the two levels are all energies of the same kind, and they differ only by a factor of 2. You took one for the other.",
    why: [
      "Think of a house. From the living room it is one flight of stairs up to the bedrooms, and one flight down to the cellar. From the cellar to the bedrooms it is two.",
      "E₀ is the living room. The levels lie A above and A below it, so the gap is 2A. A photon must pay for the whole way, from the one to the other.",
    ],
    fix: "Draw three lines, with E₀ in the middle. Then mark the distance that the question asks for.",
    always: "From E₀ to a level is half, from level to level is the whole gap.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true. But it is a number from the middle of the way, or it belongs to something that was not asked, such as those that stayed up. It feels like the answer because it took some work to get there.",
    why: [
      "Say it with its unit. A frequency is so many times a second, an energy is in joules or electronvolts, a chance has no unit and lies between 0 and 1.",
      "Then read the last sentence of the question again. If it asks for a power and you have the energy of one photon, a step is missing: how many of them come each second?",
    ],
    fix: "Write down what your number is, with its unit, and compare it with what is asked.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the rule over",
    thinking: "You had the right numbers and then multiplied where you should divide, or the other way around. With h, k and powers of ten in it, a rule turns over easily.",
    why: [
      "Make one number huge and ask what must happen. With a very long stay in the box even a tiny field is enough. If your way gives a huge field for a long stay, it is turned over.",
      "The units help too. Joules in one photon times photons in a second gives joules in a second. Dividing them gives nothing with a meaning.",
    ],
    fix: "Before you trust a rule, say it in words: more of this gives more or less of that?",
    always: "Make one number huge and see where the answer goes.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Let it change at the wrong pace",
    thinking: "Twice as much of one thing, twice as much of the other. That is so often true that it feels like a law. And when a square or a cube comes in, it is easy to use the wrong one.",
    why: [
      "In a weak field ε the level moves by μ²ε²/(2A). With με = 1, 2 and 3 and A = 50 that is 0.01, 0.04 and 0.09. Twice the field moves it four times as far.",
      "There is a reason. The field first has to make the dipole, and then it pulls at the dipole that it has made. So it comes in twice.",
    ],
    fix: "Look for the power in the rule before you scale. Then use it on the factor: twice, squared, is four times.",
    always: "Ask with which power it goes before you double anything.",
  },
  {
    id: "more-is-better", habit: "everyday", name: "Took more for better",
    thinking: "More field, more molecules, more power: in daily life more of something usually brings more of what you want. And a thing as special as a laser should have more of everything.",
    why: [
      "Two clocks differ by one second in a week. You will not see it sooner by looking harder, or with a hundred friends beside you. You have to wait. Only time brings small differences to light.",
      "And a laser pointer gives a thousandth of a watt, much less than a candle. Its dot is bright because all the light goes one way and keeps step.",
    ],
    fix: "Ask what the thing you change really does: does it add strength, number, time, or order?",
    always: "Strong, many, long and orderly are four different things.",
  },
  {
    id: "one-direction", habit: "part", name: "Thought of only one of two states",
    thinking: "There are two states here, and they do opposite things. One takes in light and the other gives it out. One is drawn into a strong field and the other is pushed away. It is easy to think of only one of them, or to give one of them the part of the other.",
    why: [
      "Think of a shop with one door. If you count only those who go in, the shop must burst in the end. How full it gets depends on those who come out as well.",
      "So it is with the two states. A wave of the right rhythm lifts a lower molecule and brings down an upper one with exactly the same chance. And a field that lowers the energy of state II raises the energy of state I by just as much.",
    ],
    fix: "Write down both states, I above and II below. Say for each of them what it does here, and only then count or choose. For a wave only the difference between the two matters.",
    always: "Two states, two opposite answers. Write down both.",
  },
  {
    id: "there-and-back", habit: "part", name: "Mixed up down with down and up",
    thinking: "One way only, or there and back again: both sound like one trip, and only a factor of 2 lies between them. You took the time or the angle of the one for the other.",
    why: [
      "The chance to be down is sin² of an angle. At 90° it is 1, and the molecule is surely down. At 180° it is 0 again, and it has taken its energy back.",
      "For a maser this makes all the difference. The first time brings a photon for every molecule, and the second time brings nothing.",
    ],
    fix: "Down for the first time is 90°, half of the full round. Say which of the two you want before you calculate.",
    always: "Surely down is 90°. At 180° it is up again.",
  },
  {
    id: "lost-unit", habit: "units", name: "Lost a factor in the units",
    thinking: "Some factors hide in small signs. One swing is an angle of 6.28 radians, ħ is h divided by 6.28, and thousandths, millionths and billionths look alike on paper.",
    why: [
      "The ω in cos(ωt) is an angle per second, and f counts swings per second. For ammonia f is 24 billion, and ω is 150 billion. It is the same rhythm, told in two units.",
      "A box that is off by 1/T in swings per second is off by 2π/T as an angle per second. A radio is labeled with the first of the two.",
    ],
    fix: "Write a unit behind every number, and do not mix swings with radians, or h with ħ.",
    always: "h goes with swings, ħ with radians. Count the zeros.",
  },
  {
    id: "one-part", habit: "part", name: "Left one part out",
    thinking: "One thing stands out in the question, and you worked with that. Something else also plays a part, and it is easy to miss, because it is small, or because it was there before.",
    why: [
      "In a sorted beam a few molecules are still in the lower state. They swallow what the others give. If 90 come down and 10 go up, the wave gains 80 and not 90.",
      "Or the levels in a field. The field alone would let them meet at zero, and the leak alone would leave them where they are. Nature has both at once.",
    ],
    fix: "Make a list of everything that plays a part before you calculate, and tick it off.",
    always: "Make the whole list first, and calculate after that.",
  },
  {
    id: "jobs-mixed", habit: "names", name: "Mixed up two jobs",
    thinking: "A maser has several parts that all need care: the holes, the rods, the box, the wave. So it happens quickly that one part gets the job of another.",
    why: [
      "Take the rods away and leave the box perfectly tuned. The molecules come in half and half, and nothing is gained. Now put the rods back and leave the box out of tune. The molecules come in with their energy and take it out again.",
      "It fails both times, but for different reasons. The rods decide which molecules come in. The tuning decides what happens to them inside.",
    ],
    fix: "Follow one molecule from the start to the end, and say at each part what it does to the molecule.",
    always: "Rods sort, the box brings down, tuning keeps step.",
  },
  {
    id: "heat-chooses", habit: "limits", name: "Let heat choose one side",
    thinking: "Things settle at the bottom, and heat lifts them up. So it seems that the molecules are all in the lower level, or, if it is hot enough, most of them in the upper one.",
    why: [
      "Shake a tray that has a small step in it, with marbles inside. If you shake hard, there are about as many marbles on the high part as on the low one. But there are never more on the high part, however hard you shake.",
      "Heat only makes the two levels more equal. The upper one has e^(−gap/(k T)) times as many as the lower one, and this number is always between 0 and 1.",
    ],
    fix: "Compare the gap with k T. If the gap is much smaller, the levels are nearly equally full, with a little more below.",
    always: "Heat evens things out. It never puts more above than below.",
  },
  {
    id: "mixed-adding", habit: "adding", name: "Squared at the wrong moment",
    thinking: "Many small pushes can add up in two ways: first add the arrows and then square, or square each one and add the chances. Both are right somewhere, and so it is easy to take the wrong one.",
    why: [
      "Take a hundred little arrows, each 0.01 long. If they all keep step, they make an arrow of length 1, and the chance is 100 percent. If they point every way, their chances add: a hundred times 0.0001 is 1 percent.",
      "In a tuned box one pure wave pushes all the time, so the arrows add. Ordinary light is a jumble of frequencies that do not keep step, so there the chances add.",
    ],
    fix: "Ask first whether the pushes keep step with each other. If they do, add arrows. If they do not, add chances.",
    always: "In step, add arrows. Out of step, add chances.",
  },
  {
    id: "grows-on", habit: "scaling", name: "Let it go on as it began",
    thinking: "You took a rule that is right at the beginning, or for small numbers, and went on with it. While little has happened such a rule works very well, so it is tempting to trust it to the end.",
    why: [
      "Look at the far end. In a tuned box more time brings more molecules down, at first. If it went on like that, the chance would pass 100 percent. In truth it reaches 1 and then falls again, because the same wave that brought the molecule down lifts it up.",
      "Short cuts for small numbers do the same. e^(−x) is nearly 1 − x. For x = 0.1 that gives 0.9, and the true number is 0.905. For x = 1 it gives 0, and the true number is 0.37.",
    ],
    fix: "Ask how much has happened already. If it is more than a little, use the full rule: the sine squared, the root, or the power of e.",
    always: "A rule for the beginning does not hold for the whole way.",
  },
];

/** A complex number: the part across and the part up. */
type C = readonly [number, number];
const times = ([a, b]: C, [c, d]: C): C => [a * c - b * d, a * d + b * c];
const size2 = ([a, b]: C): number => a * a + b * b;
const TOP: C[] = [[1, 0], [0, 0]];
/** Follows the law of change in many tiny steps, with ħ = 1. The link may swing or turn while time goes on. */
function follow(link: (t: number) => C, time: number, start = TOP, steps = 400): C[] {
  const dt = time / steps, rate = ([a, b]: C[], t: number): C[] => { const [x, y] = link(t), [p, q] = times([x, y], b), [u, v] = times([x, -y], a); return [[q, -p], [v, -u]]; };
  const go = (c: C[], d: C[], t: number) => c.map(([x, y], k): C => [x + d[k][0] * t, y + d[k][1] * t]);
  let c = start;
  for (let i = 0; i < steps; i++) c = go(c, rate(go(c, rate(c, i * dt), dt / 2), (i + 0.5) * dt), dt);
  return c;
}
/** The chance to have gone down after a stay in the box: `x` is με T/2ħ, and `off` is (ω − ω₀)T. */
const down = (x: number, off = 0, start = TOP): number => size2(follow((t) => [x * Math.cos(off * t), -x * Math.sin(off * t)], 1, start)[1]);
/** A chain of small arrows, 1 long in all, that turns through `turn` from its start to its end: the square of the line from end to end. */
function chain(turn: number): number {
  let [x, y] = [0, 0];
  for (let i = 0; i < 2000; i++) { const a = (turn * (i + 0.5)) / 2000; x += Math.cos(a) / 2000; y += Math.sin(a) / 2000; }
  return x * x + y * y;
}
/** Lets bumps move molecules up and down until nothing changes any more: the share in the upper level, for x = gap/(k T). */
function settle(x: number): number {
  let above = 0;
  for (let i = 0; i < 400; i++) above += 0.2 * (1 - above) * Math.exp(-x) - 0.2 * above;
  return above;
}
/** The best mixture of the two sides for a link −A and the energies m and −m: its energy, and the chance for the side with −m. */
function mixture(A: number, m: number, upper: boolean): [energy: number, side: number] {
  let best: [number, number] = [upper ? -Infinity : Infinity, 0];
  for (let i = 0; i < 7200; i++) {
    const t = (Math.PI * i) / 7200, [a, b] = [Math.cos(t), Math.sin(t)], E = m * a * a - m * b * b - 2 * A * a * b;
    if (upper ? E > best[0] : E < best[0]) best = [E, b * b];
  }
  return best;
}

const volts = (n: number): string => many(n, "volt per meter", "volts per meter");
/** What one million volts per meter is worth for the dipole of ammonia, and its link, in millionths of an eV. */
const PER_MV = 30.6, LINK = 50;
/** k in millionths of an eV for each kelvin. */
const K = 86.2;

/** Pairs of levels in real things: what, the gaps in millionths of an eV, and usual temperatures. */
const GASES = [
  ["Ammonia gas has two levels", "molecules", [100], [200, 250, 280, 300, 320, 350, 400]],
  ["The electrons in a salt inside a magnet can be up or down", "electrons", [35, 58, 116, 232], [77, 100, 200, 300]],
  ["Cesium vapor has two single states that are used for clocks", "atoms", [38], [300, 320, 350, 380, 400]],
  ["Ammonia gas with heavy hydrogen has two levels", "molecules", [6.6], [200, 250, 280, 300, 320, 350, 400]],
  ["The protons in a patient inside a magnet for medical pictures can be up or down", "protons", [0.26, 0.53, 1.23], [310]],
] as const;

const heatFill: Idea = {
  id: "heat-fill", name: "How heat fills two levels",
  spot: "You are given a gap between two levels and a temperature, or k T. You are asked how many are above, how many are below, or how large the surplus is.",
  teach: [
    "Put marbles in a flat tray in which one half is raised by a small step. Now shake it. If you shake gently and the step is high, all the marbles gather on the low half. If you shake hard and the step is a hair high, you find almost as many above as below. What counts is the step compared with the strength of the shaking.",
    "For molecules the shaking is heat, and its strength is k T. At room temperature that is 0.026 eV. The upper level then holds e^(−gap/(k T)) times as many as the lower one. A gap as large as k T gives 0.37. A gap of a tenth of k T gives 0.90, so 90 above for every 100 below.",
    "For a gap much smaller than k T the surplus is quickly found. Above there is less by the share gap/(k T). Both levels together are twice as many as one of them. So the surplus, as a share of all, is gap/(2 k T). For ammonia that is 2 in 1,000.",
    "However hot it gets, the upper level never holds more. Heat can only make the two equal. For more above than below you must sort, or pump.",
  ],
  see: {
    demo: { plot: "ladder" },
    guess: "This ladder has many rungs one lump of energy apart. Look at the lowest two. With k T at 0.2 lumps, how many sit on rung 1 for every 100 on rung 0? And with k T at 5 lumps? Will rung 1 ever hold more than rung 0?",
    saw: "At 0.2 the lowest rung holds 0.99 and the next one less than 0.01. At 5 they hold 0.18 and 0.15, that is 82 for every 100. More heat makes the rungs more equal, but a higher one never holds more than the one below it.",
  },
  plan: [
    "Bring the gap and k T to the same unit.",
    "Divide: x = gap/(k T). The upper level holds e^(−x) times as many as the lower one.",
    "If x is small, the surplus as a share of all is x/2.",
    "Check: more below than above, and nearly equal when the gap is small compared with k T.",
  ],
  say: {
    ask: "Why can you not get a maser by heating ammonia until most of the molecules are in the upper state?",
    points: ["Heat knocks molecules up and also down", "The upper level holds e^(−gap/(k T)) times as many as the lower one", "This is always less than 1, however hot it is", "Very hot means nearly equal, not more above"],
    model: "Bumps lift molecules up, but they also knock them down. In the balance the upper level always holds a little less, by the factor e to the power −gap/(k T). When I heat the gas, this factor comes closer to 1, but it never gets there and never beyond. So heating makes the two levels more equal, and a wave gains nothing. I have to sort the molecules instead.",
  },
  step: "How heat fills two levels",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's rule for how many have how much energy" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.6)) {
        const [what, them, gaps, temps] = r.pick(GASES), g = r.pick<number>(gaps), T = r.pick<number>(temps), kT = round(K * T, 3), [N, few] = r.pick([[1e6, "a million"], [1e5, "a hundred thousand"], [1e4, "ten thousand"]] as const), x = g / kT, value = (N * x) / 2;
        if (value < 1.5 || value > 5000) return null;
        return {
          question: `${what}, ${num(g)} millionths of an eV apart. At ${T} K the energy k T of the heat is ${num(kT)} millionths of an eV. Out of ${few} ${them} in these two, how many more are in the lower one than in the upper one?`,
          right: { value, why: `The surplus is the share gap/(2 k T) of all: ${num(g)} ÷ ${num(2 * kT)} = ${num(x / 2)}. Out of ${num(N)} that is ${num(value)}.` },
          wrong: [
            { value: 2 * value, why: "You divided by k T alone. That compares the surplus with one level. All of them are in two levels, which are nearly equally full, so it is half of that.", mistake: "one-part", work: [`${num(g)} ÷ ${num(kT)} = ${num(x)}`, `${num(x)} × ${num(N)} = ${num(2 * value)}`] },
            { value: N, why: "All of them would be below only if there were hardly any heat. Here k T is much larger than the gap.", mistake: "heat-chooses", work: ["The lower level has less energy, so they are all there."] },
            { value: (2 * kT) / g, why: "The division is turned over. A larger gap must give a larger surplus.", mistake: "upside-down", work: [`${num(2 * kT)} ÷ ${num(g)} = ${num((2 * kT) / g)}`] },
          ],
          typed: { unit: them, hint: "When the gap is small, the surplus is the share gap/(2 k T) of all of them." },
          solution: [`The gap is much smaller than k T, so the short rule holds: surplus = gap ÷ (2 k T), as a share of all.`, `${num(g)} ÷ (2 × ${num(kT)}) = ${num(x / 2)}.`, `Out of ${num(N)} that is ${num(value)}.`],
          sense: `So of ${few} there are about ${num(Math.round(N / 2 + value / 2), 6)} below and ${num(Math.round(N / 2 - value / 2), 6)} above. The two levels are nearly equal.`,
          proof: () => N * (1 - 2 * settle(x)),
        };
      }
      const ten = r.int(1, 25), x = ten / 10, below = r.pick([100, 200, 500, 1000, 2000]), value = below * Math.exp(-x), who = r.pick(["molecules", "atoms", "ions"]);
      return {
        question: `Two levels in a gas of ${who} lie ${ten === 10 ? "exactly k T" : `${num(x)} times k T`} apart. For every ${num(below)} ${who} in the lower level, how many are in the upper one?`,
        right: { value, why: `The upper level holds e^(−${num(x)}) = ${num(Math.exp(-x), 4)} times as many. ${num(below)} × ${num(Math.exp(-x), 4)} = ${num(value)}.` },
        wrong: [
          { value: below * (1 - Math.exp(-x)), why: "That is how many fewer there are above. The question asks how many are there.", mistake: "stopped-early", work: [`${num(below)} − ${num(value, 4)} = ${num(below - value, 4)}`] },
          { value: below * Math.exp(x), why: "You left out the minus sign. Heat never puts more into the upper level than into the lower one.", mistake: "heat-chooses", work: [`${num(below)} × e^${num(x)} = ${num(below * Math.exp(x))}`] },
          ...(x < 0.95 ? [{ value: below * (1 - x), why: "1 − x is a good stand-in for e^(−x) only when x is small. Here the difference shows.", mistake: "grows-on", work: [`${num(below)} × (1 − ${num(x)}) = ${num(below * (1 - x))}`] }] : []),
          { value: below / 2, why: "Half would be right only for one certain gap. Compare the gap with k T.", mistake: "one-part", work: ["Two levels, so half of them."] },
        ],
        typed: { unit: who, hint: "Boltzmann's rule: upper = lower × e^(−gap/(k T))." },
        solution: [`The gap divided by k T is ${num(x)}.`, `Boltzmann's rule: upper = lower × e^(−${num(x)}) = lower × ${num(Math.exp(-x), 4)}.`, `For ${num(below)} below that is ${num(value)} above.`],
        sense: x < 0.3 ? "The step is small compared with the heat, so the two are nearly equal." : "The step is not small compared with the heat, so the lower level is clearly fuller.",
        proof: () => { const up = settle(x); return (below * up) / (1 - up); },
      };
    }
    if (level === 2) {
      const T = r.pick([77, 150, 200, 250, 300, 350, 400, 500, 600, 800, 1000]), kT = (K * T) / 1e6;
      if (r.chance(0.5)) {
        const gap = r.pick([0.005, 0.01, 0.015, 0.02, 0.03, 0.04, 0.05, 0.06, 0.08, 0.1]), x = gap / kT, value = 100 / (1 + Math.exp(x));
        if (value < 3 || x < 0.25) return null;
        return {
          question: `The molecules of a gas have two levels that lie ${num(gap)} eV apart, and all other levels are far away. The temperature is ${num(T)} K. What percentage of the molecules is in the upper level? (k = 8.62 × 10⁻⁵ eV for each kelvin.)`,
          right: { value, why: `k T = ${num(kT)} eV, so x = ${num(x)} and e^(−x) = ${num(Math.exp(-x))}. The upper share is ${num(Math.exp(-x))} ÷ (1 + ${num(Math.exp(-x))}) = ${num(value / 100)}.` },
          wrong: [
            { value: 100 * Math.exp(-x), why: "That compares the upper level with the lower one. The question asks for the share of all molecules, so divide by both together.", mistake: "one-part", work: [`e^(−${num(x)}) = ${num(Math.exp(-x))}`] },
            { value: 100 - value, why: "That is the share in the lower level. The lower one is always the fuller one.", mistake: "heat-chooses", work: [`1 ÷ (1 + ${num(Math.exp(-x))}) = ${num(1 - value / 100)}`] },
            ...(x < 1.9 ? [{ value: 50 * (1 - x / 2), why: "You used the short rule for the surplus. It is good only when the gap is much smaller than k T.", mistake: "grows-on", work: [`Surplus ${num(x)} ÷ 2 = ${num(x / 2)}`, `(1 − ${num(x / 2)}) ÷ 2 = ${num((1 - x / 2) / 2)}`] }] : []),
            { value: 50, why: "Half and half is what very strong heat would give. Here the gap is not small compared with k T, and it plays a part.", mistake: "one-part", work: ["Heat fills all levels equally."] },
          ],
          typed: { unit: "%", hint: "First k T, then x = gap/(k T). For every 1 in the lower level there are e^(−x) in the upper one. What share of both together is that?" },
          solution: [`The energy of the heat is k T = 8.62 × 10⁻⁵ × ${num(T)} = ${num(kT)} eV.`, `The gap is ${num(gap)} ÷ ${num(kT)} = ${num(x)} times as large.`, `For every 1 below there are e^(−${num(x)}) = ${num(Math.exp(-x))} above.`, `Of all, that is ${num(Math.exp(-x))} ÷ ${num(1 + Math.exp(-x))} = ${num(value / 100)}, or ${num(value)} percent.`],
          sense: "It must be less than 50 percent, however hot the gas is.",
          proof: () => 100 * settle(x),
        };
      }
      const g = r.pick([50, 100, 200, 500, 1000, 2000, 5000]), above = r.pick([500, 600, 700, 750, 800, 850, 900, 950]), x = Math.log(1000 / above), value = g / (K * x), them = r.pick(["atoms", "molecules", "electrons in a salt", "ions in a crystal"]);
      if (value < 1 || value > 900) return null;
      return {
        question: `How warm is it? Of some ${them} there are ${above} in the upper level for every 1,000 in the lower one. The two levels lie ${num(g)} millionths of an eV apart. Give the temperature in kelvins. (k = 86.2 millionths of an eV for each kelvin.)`,
        right: { value, why: `e^(−x) = ${num(above / 1000)} gives x = ${num(x, 4)}. So k T = ${num(g)} ÷ ${num(x, 4)} = ${num(g / x, 4)} millionths of an eV, and T = ${num(value)} K.` },
        wrong: [
          { value: g / K, why: "You set the gap equal to k T. Then there would be only 368 above for every 1,000 below.", mistake: "one-part", work: [`${num(g)} ÷ 86.2 = ${num(g / K)}`] },
          { value: (g * x) / K, why: "You multiplied by x. A large share above means a small x and strong heat, so divide by it.", mistake: "upside-down", work: [`${num(g)} × ${num(x, 4)} ÷ 86.2 = ${num((g * x) / K)}`] },
          { value: g / (K * (1 - above / 1000)), why: "You took x as the missing share. That is nearly right only when almost as many are above as below.", mistake: "grows-on", work: [`1 − ${num(above / 1000)} = ${num(1 - above / 1000)}`, `${num(g)} ÷ (86.2 × ${num(1 - above / 1000)}) = ${num(g / (K * (1 - above / 1000)))}`] },
        ],
        typed: { unit: "K", hint: "Which x gives e^(−x) of this size? Take the natural logarithm. Then x = gap/(k T)." },
        solution: [`Boltzmann's rule: ${above} ÷ 1,000 = ${num(above / 1000)} = e^(−x). So x = −ln ${num(above / 1000)} = ${num(x, 4)}.`, `x is the gap divided by k T, so k T = ${num(g)} ÷ ${num(x, 4)} = ${num(g / x, 4)} millionths of an eV.`, `T = ${num(g / x, 4)} ÷ 86.2 = ${num(value)} K.`],
        sense: "Counting atoms in two levels is a real thermometer, and it needs no contact. It is used for gas between the stars.",
        proof: () => solve((T) => { const up = settle(g / (K * T)); return up / (1 - up) - above / 1000; }, value / 5, value * 5),
      };
    }
    if (r.chance(0.5)) {
      const B = r.pick([0.5, 1, 1.5, 3, 4, 7, 9.4, 11.7]), size = r.pick([0.5, 1, 2, 3, 5, 8]), T = r.pick([293, 300, 310]), g = 0.176 * B, x = g / (K * T), all = 6.7e19 * size, value = (all * x) / 2 / 1e12;
      return {
        question: `${T === 310 ? "In a medical scanner" : "In a chemist's magnet"} the field is ${many(B, "tesla")}. For a proton the two spin levels then lie 0.176 millionths of an eV apart for each tesla. In a cubic millimeter of water there are 6.7 × 10¹⁹ hydrogen nuclei, and each is a single proton. In ${num(size)} cubic ${size === 1 ? "millimeter" : "millimeters"} at ${T} K, how many millions of millions more of these protons are in the lower level than in the upper one? (k = 86.2 millionths of an eV for each kelvin.)`,
        right: { value, why: `The gap is ${num(g, 4)} and k T is ${num(K * T, 4)} millionths of an eV. The surplus is the share ${num(x / 2)}, and of ${num(all)} protons that is ${num(value * 1e12)}.` },
        wrong: [
          { value: 2 * value, why: "You divided by k T alone. The protons sit in two levels that are almost equally full, so the share of all is half of that.", mistake: "one-part", work: [`${num(g, 4)} ÷ ${num(K * T, 4)} = ${num(x)}`, `× ${num(all)} = ${num(2 * value * 1e12)}`] },
          { value: all / 1e12, why: "You put all of them into the lower level. The gap is many thousand times smaller than k T, so the levels are almost equally full.", mistake: "heat-chooses", work: [`6.7 × 10¹⁹ × ${num(size)} = ${num(all)}`] },
          ...(B === 1 ? [] : [{ value: value / B, why: `You used the gap for one tesla. The field is ${many(B, "tesla")}.`, mistake: "one-part", work: [`0.176 ÷ (2 × ${num(K * T, 4)}) = ${num(x / B / 2)}`] }]),
        ],
        typed: { unit: "millions of millions", hint: "First the gap in this field, then the share gap/(2 k T), and then the number of protons." },
        solution: [`The gap is 0.176 × ${num(B)} = ${num(g, 4)} millionths of an eV.`, `The heat has k T = 86.2 × ${T} = ${num(K * T, 4)} millionths of an eV.`, `The surplus is ${num(g, 4)} ÷ (2 × ${num(K * T, 4)}) = ${num(x / 2)} of all protons.`, `There are 6.7 × 10¹⁹ × ${num(size)} = ${num(all)} protons. So the surplus is ${num(value * 1e12)}, which is ${num(value)} millions of millions.`],
        sense: `Only ${num(1e6 * x / 2, 2)} in a million count, and yet the signal comes from just these. There are so many protons that this is enough.`,
        proof: () => (all * (1 - 2 * settle(x))) / 1e12,
      };
    }
    const p = r.pick([60, 70, 75, 80, 85, 90, 95, 100]), T = r.pick([200, 220, 250, 273, 280, 300, 320, 350, 400]), x = 100 / (K * T), surplus = 2 * p - 100, value = surplus / 100 / (x / 2);
    return {
      question: `Behind the rods ${p} percent of the ammonia molecules in a beam are in the upper level${p === 100 ? "" : " and the rest in the lower one"}. In ordinary ammonia gas at ${T} K the surplus is in the lower level, because the gap is only 100 millionths of an eV. For the same surplus, how many times as many molecules of ordinary gas would you need? (k = 86.2 millionths of an eV for each kelvin.)`,
      right: { value, why: `In the beam the surplus is ${surplus} percent. In the gas it is 100 ÷ (2 × ${num(K * T)}) = ${num(x / 2, 4)}. The first is ${num(value)} times as large.` },
      wrong: [
        { value: value / 2, why: "You left out the 2 in 2 k T. The surplus is a share of both levels together.", mistake: "one-part", work: [`100 ÷ ${num(K * T)} = ${num(x, 4)}`, `${num(surplus / 100)} ÷ ${num(x, 4)} = ${num(value / 2)}`] },
        ...(p < 100 ? [{ value: p / 100 / (x / 2), why: `You took ${p} percent as the surplus. But ${100 - p} percent are in the lower level and take away as many.`, mistake: "one-direction", work: [`${num(p / 100)} ÷ ${num(x / 2, 4)} = ${num(p / 100 / (x / 2))}`] }] : [{ value: 1, why: "The two are far from equal. In the gas nearly as many are above as below, and only a tiny surplus is left.", mistake: "heat-chooses", work: ["In the gas all are below, in the beam all are above."] }]),
        { value: x / 2 / (surplus / 100), why: "The division is turned over. The gas has the smaller surplus, so you need more of it.", mistake: "upside-down", work: [`${num(x / 2, 4)} ÷ ${num(surplus / 100)} = ${num(x / 2 / (surplus / 100))}`] },
      ],
      typed: { unit: "times", hint: "Work out two surpluses as shares of all: above minus below in the beam, and gap/(2 k T) in the gas." },
      solution: [`In the beam: ${p} percent above and ${100 - p} percent below, so the surplus is ${surplus} percent, or ${num(surplus / 100)}.`, `In the gas: k T = 86.2 × ${T} = ${num(K * T)} millionths of an eV, and the surplus is 100 ÷ (2 × ${num(K * T)}) = ${num(x / 2, 4)}.`, `${num(surplus / 100)} ÷ ${num(x / 2, 4)} = ${num(value)}. So you would need ${num(value)} times as many.`],
      sense: "And the surplus of the gas is on the wrong side. It can only swallow the wave. That is why sorting is worth the trouble.",
      proof: () => surplus / 100 / (1 - 2 * settle(x)),
    };
  },
};

/** Short sides and long side of right triangles. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [9, 12, 15], [12, 9, 15], [20, 21, 29], [21, 20, 29]] as const;

const fieldLevels: Idea = {
  id: "field-levels", name: "The levels in a steady field",
  spot: "A link A and a field are given, or με. You are asked where the levels lie, how far apart they are, how the molecule leans, or how it is pushed.",
  teach: [
    "Two people pull a sled with ropes. If both pull the same way, the pulls add. If they stand at a right angle, 3 and 4 make only 5. The leak and the field are like two people at a right angle. The leak wants the nitrogen evenly on both sides, and the field wants it on one side. They do not want the same, so they never add up fully.",
    "That is the formula E = E₀ ± √(A² + μ²ε²). Look at the two ends. Without a field it is E₀ ± A. In a huge field it is nearly E₀ ± με, and the leak hardly matters.",
    "In a weak field the level moves by only μ²ε²/(2A). With A = 50 and με = 5 that is 0.25, not 5. Why so little? In states I and II the nitrogen is on both sides equally, so there is no dipole for the field to pull at. The field has to make it first. The average dipole is μ × με/√(A² + μ²ε²). Weak field, small lean.",
    "And if the field is stronger in one place than in another, the energy is a hill. The slope of that hill is the push on the molecule: down the hill, whatever state it is in.",
  ],
  see: {
    demo: { plot: "levels" },
    guess: "Here the difference between the two sides runs along the bottom. It is 2με. Set the link to 1.5. Where will the upper level lie at a difference of 4, so με = 2? At 2, at 2.5 or at 3.5? Then set the link to 0 and watch the middle.",
    saw: "It lies at 2.5, the long side over 1.5 and 2. With a link the two curves never touch, and the smallest gap is 3, twice the link. Without a link they are two straight lines that cross.",
  },
  plan: [
    "Write down A, and με in the same unit.",
    "Long side: √(A² + μ²ε²). The levels lie that far above and below E₀.",
    "What is asked? One level, the gap (twice as much), a frequency (gap ÷ h), or a push (slope of the energy)?",
    "Check: larger than A, larger than με, smaller than their sum.",
  ],
  say: {
    ask: "Why does a weak field hardly move the levels of ammonia, while a strong one moves them in step with the field?",
    points: ["Without a field the nitrogen is on both sides equally, so on average there is no dipole", "The field must first make the molecule lean", "Twice the field, twice the lean, and twice the pull on it: four times the energy", "In a strong field it leans fully, and then only the pull grows"],
    model: "Without a field the nitrogen is found on both sides equally, so there is no dipole on average. A weak field first has to make one, by letting the molecule lean a little, and then it pulls at it. Twice the field makes twice the dipole and pulls twice as hard. So the energy goes as the square and is tiny at first. In a strong field the nitrogen is already stuck on one side. The dipole cannot grow any more, and the energy goes in step with the field.",
  },
  step: "The levels in a field",
  before: { lesson: "hamiltonian", what: "two states with a link, and why the gap is 2A" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const [a, b, c] = r.pick(TRIPLES), k = r.pick([1, 1, 2, 3, 5]), A = a * k, m = b * k, L = c * k, kind = r.int(0, 2), [what, side] = r.pick([["For a molecule with two sides", "μ times the field"], ["For ammonia between two charged plates", "μ times the field"], ["For a relative of ammonia in a strong field", "μ times the field"], ["For an electron in two tiny boxes with a voltage between them", "the shift that the voltage makes on each side (one up, one down)"]] as const);
      const facts = `${what} the link A is ${A} units of energy`;
      if (kind === 2) return {
        question: `${facts}. The upper level lies ${L} units above E₀. How large is ${side}, in the same units?`,
        right: { value: m, why: `${L} is the long side of the triangle, and ${A} is one short side. The other one is √(${num(L * L)} − ${num(A * A)}) = ${m}.` },
        wrong: [
          { value: L - A, why: "You took the difference plainly. The two add like the sides of a right triangle, so work with the squares.", mistake: "added-plainly", work: [`${L} − ${A} = ${L - A}`] },
          { value: Math.hypot(L, A), why: `You added the squares. But ${L} is already the long side.`, mistake: "upside-down", work: [`√(${num(L * L)} + ${num(A * A)}) = ${num(Math.hypot(L, A))}`] },
          { value: m * m, why: "That is the square. Take the root.", mistake: "stopped-early", work: [`${num(L * L)} − ${num(A * A)} = ${num(m * m)}`] },
        ],
        typed: { unit: "units", hint: "The distance from E₀ is the long side of a right triangle. Which sides do you know?" },
        solution: [`The distance from E₀ is √(A² + (με)²) = ${L}.`, `So (με)² = ${L}² − ${A}² = ${num(L * L)} − ${num(A * A)} = ${num(m * m)}.`, `The root is ${m}.`],
        sense: `Check it: √(${num(A * A)} + ${num(m * m)}) = ${L}.`,
        proof: () => solve((z) => mixture(A, z, true)[0] - L, 0, L),
      };
      const gap = kind === 1, value = gap ? 2 * L : L;
      return {
        question: `${facts}, and ${side} is ${m} units. ${gap ? "How far apart are the two levels" : `How many units ${r.chance(0.5) ? "above E₀ does the upper" : "below E₀ does the lower"} level lie`}?`,
        right: { value, why: `√(${A}² + ${m}²) = √${num(L * L)} = ${L}${gap ? `. One level lies ${L} above E₀ and the other ${L} below, so they are ${2 * L} apart` : ""}.` },
        wrong: [
          { value: gap ? 2 * (A + m) : A + m, why: "You added the leak and the field plainly. They stand at a right angle, like the short sides of a triangle.", mistake: "added-plainly", work: [`${A} + ${m} = ${A + m}`, ...(gap ? [`2 × ${A + m} = ${2 * (A + m)}`] : [])] },
          { value: gap ? L : 2 * L, why: gap ? "That is from E₀ to one of the levels. The other lies just as far on the other side." : "That is from level to level. The question asks for the distance from E₀.", mistake: "half-the-gap", work: [gap ? `√(${num(A * A)} + ${num(m * m)}) = ${L}` : `2 × √(${num(A * A)} + ${num(m * m)}) = ${2 * L}`] },
          { value: L * L, why: "That is the square. Take the root.", mistake: "stopped-early", work: [`${num(A * A)} + ${num(m * m)} = ${num(L * L)}`] },
          { value: gap ? 2 * m : m, why: "That is what the field does when nothing can leak from side to side. The leak plays a part as well.", mistake: "one-part", work: [gap ? `2 × ${m} = ${2 * m}` : `The field moves it by ${m}.`] },
        ],
        typed: { unit: "units", hint: "Think of a right triangle with the leak and the field as its short sides." },
        solution: ["The levels lie at E₀ ± √(A² + (με)²).", `√(${num(A * A)} + ${num(m * m)}) = √${num(L * L)} = ${L}.`, ...(gap ? [`From the lower to the upper level it is twice that: ${2 * L}.`] : [])],
        sense: `${L} is more than ${Math.max(A, m)} and less than ${A + m}, as a long side has to be.`,
        proof: () => (gap ? mixture(A, m, true)[0] - mixture(A, m, false)[0] : mixture(A, m, true)[0]),
      };
    }
    if (level === 2) {
      if (r.chance(0.55)) {
        const F = r.int(3, 50) / 10, m = PER_MV * F, L = Math.hypot(LINK, m), value = (2 * L) / 4.14, who = r.pick(["A beam of ammonia flies", "A thin ammonia gas sits", "Ammonia molecules drift"]);
        return {
          question: `${who} between two plates with a field of ${num(F)} million volts per meter. The link is 50 millionths of an eV, and 1 million volts per meter is worth 30.6 of these for the dipole. Which frequency lifts a molecule from II to I there, in gigahertz? (h is 4.14 millionths of an eV for each gigahertz.)`,
          right: { value, why: `με = 30.6 × ${num(F)} = ${num(m)}. The long side is √(50² + ${num(m)}²) = ${num(L, 4)}. The gap is twice that, and ${num(2 * L, 4)} ÷ 4.14 = ${num(value)}.` },
          wrong: [
            { value: value / 2, why: "You used the distance from E₀ to one level. The photon must bring the whole gap.", mistake: "half-the-gap", work: [`${num(L, 4)} ÷ 4.14 = ${num(value / 2)}`] },
            { value: (2 * (LINK + m)) / 4.14, why: "You added the leak and the field plainly. They are the short sides of a right triangle.", mistake: "added-plainly", work: [`50 + ${num(m)} = ${num(LINK + m)}`, `2 × ${num(LINK + m)} ÷ 4.14 = ${num((2 * (LINK + m)) / 4.14)}`] },
            { value: 100 / 4.14, why: "That is the frequency without a field. The field pushes the levels farther apart.", mistake: "one-part", work: ["2 × 50 ÷ 4.14 = 24.2"] },
            { value: (2 * m) / 4.14, why: "You left out the leak. It keeps the levels apart too.", mistake: "one-part", work: [`2 × ${num(m)} ÷ 4.14 = ${num((2 * m) / 4.14)}`] },
          ],
          typed: { unit: "gigahertz", hint: "First με in this field, then the long side, then the gap, and then the frequency." },
          solution: [`The field is worth με = 30.6 × ${num(F)} = ${num(m)} millionths of an eV.`, `The levels lie √(50² + ${num(m)}²) = ${num(L, 4)} above and below E₀.`, `The gap is 2 × ${num(L, 4)} = ${num(2 * L, 4)}.`, `The frequency is ${num(2 * L, 4)} ÷ 4.14 = ${num(value)} gigahertz.`],
          sense: "Without a field it would be 24.2 gigahertz. A field can only raise it.",
          proof: () => (mixture(LINK, m, true)[0] - mixture(LINK, m, false)[0]) / 4.14,
        };
      }
      const A = r.pick([20, 25, 40, 50, 60, 80, 100]), part = r.pick([0.06, 0.08, 0.1, 0.12, 0.15]), m = round(A * part, 4), value = (m * m) / (2 * A), up = r.chance(0.5);
      return {
        question: `In a weak field με is ${num(m)}, and the link of a molecule is ${A}, all in millionths of an eV. By how much does the energy of state ${up ? "I rise" : "II fall"} because of the field?`,
        right: { value, why: `In a weak field a level moves by (με)²/(2A) = ${num(m * m)} ÷ ${2 * A} = ${num(value)}.` },
        wrong: [
          { value: m, why: "That would be right if the nitrogen were stuck on one side. Here the field must first make the molecule lean, and in a weak field it leans only a little.", mistake: "added-plainly", work: [`με = ${num(m)}`] },
          { value: 2 * value, why: `The 2 below the line is missing. That is also dipole times field, but half of it was spent on making the dipole.`, mistake: "one-part", work: [`${num(m * m)} ÷ ${A} = ${num(2 * value)}`] },
          { value: m / (2 * A), why: "You forgot the square. The field makes the dipole and then pulls at it, so it comes in twice.", mistake: "wrong-power", work: [`${num(m)} ÷ ${2 * A} = ${num(m / (2 * A))}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "For a weak field the root √(A² + (με)²) is only a little larger than A. By how much?" },
        solution: [`The level lies √(A² + (με)²) from E₀, and without a field it lies A from it.`, `For a small με the root is A + (με)²/(2A).`, `So the change is ${num(m * m)} ÷ ${2 * A} = ${num(value)} millionths of an eV.`],
        sense: `Check it: √(${num(A * A)} + ${num(m * m)}) = ${num(Math.hypot(A, m), 6)}. Twice the field would move the level four times as far.`,
        proof: () => mixture(A, m, true)[0] - A,
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const k = r.pick([1.2, 1.25, 1.5, 1.75, 2, 2.5, 3, 4, 5]), A = r.pick([20, 25, 30, 40, 50, 60, 75, 100]), value = (A * Math.sqrt(k * k - 1)) / PER_MV;
      if (value > 8) return null;
      return {
        question: `A molecule has the dipole of ammonia and the link ${A} millionths of an eV. A field should make the gap between its two levels ${num(k)} times as large as it is without a field. How many million volts per meter does that take? (1 million volts per meter is worth 30.6 millionths of an eV for this dipole.)`,
        right: { value, why: `The long side must be ${num(k)} × ${A} = ${num(k * A)}. So με = √(${num((k * A) ** 2, 5)} − ${num(A * A)}) = ${num(value * PER_MV)}, and that divided by 30.6 is ${num(value)}.` },
        wrong: [
          { value: (A * k) / PER_MV, why: `You let the field alone make the whole ${num(k * A)}. The leak is still there and does a part of it.`, mistake: "one-part", work: [`${num(k * A)} ÷ 30.6 = ${num((k * A) / PER_MV)}`] },
          { value: (A * (k - 1)) / PER_MV, why: `You let the field add the missing ${num((k - 1) * A)} plainly. At first a field moves the levels much less than that.`, mistake: "added-plainly", work: [`${num(k * A)} − ${A} = ${num((k - 1) * A)}`, `${num((k - 1) * A)} ÷ 30.6 = ${num(((k - 1) * A) / PER_MV)}`] },
          { value: value * PER_MV, why: "That is με in millionths of an eV. Turn it into a field.", mistake: "stopped-early", work: [`√(${num((k * A) ** 2, 5)} − ${num(A * A)}) = ${num(value * PER_MV)}`] },
        ],
        typed: { unit: "million volts per meter", hint: "The gap is twice the long side. If the gap grows by a factor, so does the long side. One short side is the link." },
        solution: [`Without a field the long side is the link itself, ${A}. It must become ${num(k)} × ${A} = ${num(k * A)}.`, `(με)² = ${num(k * A)}² − ${A}² = ${num((k * A) ** 2 - A * A, 5)}, so με = ${num(value * PER_MV)} millionths of an eV.`, `Each million volts per meter gives 30.6 of these: ${num(value * PER_MV)} ÷ 30.6 = ${num(value)} million volts per meter.`],
        sense: "In dry air sparks fly at about 3 million volts per meter. A vacuum can hold more, and that is one reason why the beam flies in one.",
        proof: () => solve((F) => mixture(A, PER_MV * F, true)[0] - k * A, 0, 60),
      };
    }
    if (kind === 1) {
      const F = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), A = r.pick([30, 40, 50, 60, 80]), m = PER_MV * F, L = Math.hypot(A, m), low = r.chance(0.6), value = 50 * (1 + (low ? 1 : -1) * (m / L));
      return {
        question: `A molecule with the dipole of ammonia and the link ${A} millionths of an eV is in state ${low ? "II, the lower" : "I, the upper"} one. It is in a field of ${num(F)} million volts per meter, which is worth ${num(m)} millionths of an eV for the dipole. What is the chance, in percent, to find the nitrogen on the side where the field makes the energy lower?`,
        right: { value, why: `The average dipole is με/√(A² + (με)²) = ${num(m)} ÷ ${num(L, 4)} = ${num(m / L, 4)} of the full one, ${low ? "along" : "against"} the field. The two chances differ by this, so the cheap side has ${num(value)} percent.` },
        wrong: [
          { value: 100 - value, why: `That is state ${low ? "I. State II leans to the cheap side" : "II. State I leans to the costly side, and that is why its energy is higher"}.`, mistake: "one-direction", work: [`(1 ${low ? "−" : "+"} ${num(m / L, 4)}) ÷ 2 = ${num(1 - value / 100)}`] },
          { value: 100 * (m / L), why: "That is the difference of the two chances. Together they make 1, so share out the rest.", mistake: "stopped-early", work: [`${num(m)} ÷ ${num(L, 4)} = ${num(m / L)}`] },
          { value: 50, why: "That is so without a field. The field makes the molecule lean.", mistake: "one-part", work: ["Both sides are alike, so half and half."] },
          { value: 50 * (1 + (low ? 1 : -1) * Math.min(1, m / A)), why: `You divided by the link alone. That is good only in a weak field. With a stronger one the lean grows more slowly.`, mistake: "grows-on", work: [`${num(m)} ÷ ${A} = ${num(m / A)}`] },
        ],
        typed: { unit: "%", hint: "The energy tells the average dipole: με divided by the long side. That is the difference between the two chances, and their sum is 1." },
        solution: [`The long side is √(${num(A * A)} + ${num(m * m, 4)}) = ${num(L, 4)}.`, `The slope of the energy against the field gives the average dipole: μ × ${num(m)} ÷ ${num(L, 4)} = ${num(m / L, 4)} μ.`, `The dipole is +μ on one side and −μ on the other. So this number is the difference of the two chances: ${num(m / L, 4)}.`, `The sum is 1. So the larger chance is (1 + ${num(m / L, 4)}) ÷ 2 = ${num((1 + m / L) / 2)} and the smaller one ${num((1 - m / L) / 2)}.`, `State ${low ? "II leans to the cheap side" : "I leans to the costly side"}, so the answer is ${num(value)} percent.`],
        sense: "In a huge field it would be 100 percent for II and 0 for I. Then the nitrogen is stuck.",
        proof: () => 100 * mixture(A, m, !low)[1],
      };
    }
    const F = r.pick([1, 1.5, 2, 2.5, 3]), d = r.pick([4, 5, 6, 8]), length = r.pick([0.3, 0.4, 0.5, 0.6]), v = r.pick([400, 500, 600, 700]), m = PER_MV * F, L = Math.hypot(LINK, m), rise = L - LINK, force = (rise * 1.6e-25) / (d / 1000), a = force / 2.83e-26, t = length / v, value = 100 * 0.5 * a * t * t;
    if (value < 0.2 || value > 8) return null;
    return {
      question: `Between the rods the field grows from 0 on the axis to ${num(F)} million volts per meter, ${d} millimeters away. There με is ${num(m)}, and the link is 50 millionths of an eV. The rods are ${num(length)} meters long, and ammonia flies along them at ${v} m/s. Take the push as even, with its average size. How many centimeters does it move a molecule sideways on this way? (One millionth of an eV is 1.6 × 10⁻²⁵ joules, and a molecule has a mass of 2.83 × 10⁻²⁶ kg.)`,
      right: { value, why: `The energy changes by √(50² + ${num(m)}²) − 50 = ${num(rise)} millionths of an eV over ${d} mm. That is a push of ${num(force)} N, and in ${many(1000 * t, "thousandth of a second", "thousandths of a second")} it moves the molecule ${num(value)} cm.` },
      wrong: [
        { value: (value * m) / rise, why: `You let the energy change by the full με. The levels move only by the long side less the link.`, mistake: "added-plainly", work: [`${num(m)} × 1.6 × 10⁻²⁵ ÷ ${num(d / 1000)} = ${num((m * 1.6e-25) / (d / 1000))} N`, `This gives ${num((value * m) / rise)} cm.`] },
        { value: (value * L) / rise, why: "You used the whole height of the level. A push comes from the change of the energy on the way, not from its size.", mistake: "energy-is-push", work: [`${num(L)} × 1.6 × 10⁻²⁵ ÷ ${num(d / 1000)} = ${num((L * 1.6e-25) / (d / 1000))} N`, `This gives ${num((value * L) / rise)} cm.`] },
        { value: 2 * value, why: "You left out the ½ in ½ a t². The molecule starts without any sideways motion.", mistake: "one-part", work: [`a t² = ${num((2 * value) / 100)} m`] },
      ],
      typed: { unit: "cm", hint: "How much does the energy change on the way out? Divide by the distance to get the push. Then a = F/m and ½ a t²." },
      solution: [
        `Far out the level is √(50² + ${num(m)}²) = ${num(L)} from E₀, and on the axis it is 50. The change is ${num(rise)} millionths of an eV, or ${num(rise * 1.6e-25)} joules.`,
        `The push is this energy divided by the distance: ${num(rise * 1.6e-25)} ÷ ${num(d / 1000)} = ${num((rise * 1.6e-25) / (d / 1000))} N.`,
        `The acceleration is ${num((rise * 1.6e-25) / (d / 1000))} ÷ (2.83 × 10⁻²⁶) = ${num((rise * 1.6e-25) / (d / 1000) / 2.83e-26)} m/s².`,
        `The time between the rods is ${num(length)} ÷ ${v} = ${num(t)} s.`,
        `½ × a × t² = ${num(value / 100)} m, or ${num(value)} cm.`,
      ],
      sense: `Compared with ${d} mm that is ${value * 10 > d ? "plenty. Molecules in state II are carried out to the rods, and those in state I are held near the axis" : "not much yet. Longer rods or a stronger field would sort better"}.`,
      proof: () => { const step = 1e-3 / 1000, slope = ((mixture(LINK, m, true)[0] - mixture(LINK, 0, true)[0]) * 1e-6 * 1.602e-19) / (d / 1000); return 100 * moving({}, () => [slope / 2.83e-26, 0], (b) => b.t >= t, step).x; },
    };
  },
};

const sorting: Idea = {
  id: "sorting", name: "Sorting with an uneven field", concept: true,
  spot: "Molecules or atoms fly through a field. You are asked which way they go, whether they split, or how the field must be made.",
  teach: [
    "Lay a ball on a table. If the table is level, the ball stays, no matter how high the table is. Tilt it, and the ball rolls to where its energy is lower. For a push you need a slope, and height alone is not enough.",
    "For a molecule in an electric field the height of the table is its energy, and that depends on its state. State I has more energy where the field is strong. So for state I a strong field is a hill, and it rolls away from it, to where the field is weak. State II has less energy in a strong field. For it the strong field is a valley, and it rolls in.",
    "Now build a field that is zero on the axis and grows outward on all sides. Four rods do that, plus and minus in turn. For state I the axis is the bottom of a bowl, so these molecules stay in the beam. For state II the axis is the top of a hill. They roll outward and are lost. One and the same field, two landscapes.",
    "It does not matter which way the field points. The energy depends on its square. What counts is where it is strong and where it is weak.",
  ],
  see: {
    demo: { plot: "ammoniafield" },
    guess: "Think of the field axis as a walk outward from the middle between the rods. For which state does the way lead uphill, and for which downhill? And is the way steep at the very beginning? Guess, then look at the curves for state I and state II.",
    saw: "State I goes up and state II goes down, so I is pushed back and II is drawn out. At zero field both curves are flat. That is why the push is weak near the axis and grows on the way out.",
  },
  plan: [
    "Which state is it in? State I has more energy in a strong field, and state II less.",
    "Where is the field strong, and where is it weak? If it is the same everywhere, there is no push.",
    "The push points to lower energy: I goes to weak field, II goes to strong field.",
    "The direction of the field does not matter, only its strength.",
  ],
  say: {
    ask: "How can one field push some ammonia molecules inward and others outward, though they are all the same substance?",
    points: ["They are in two different states", "In a field the energy of state I rises and that of state II falls", "A push points to where the energy is lower", "So I goes to where the field is weak, and II to where it is strong"],
    model: "They are the same kind of molecule, but not in the same state. In a field the energy of state I goes up and the energy of state II goes down. Everything is pushed to where its energy is lower. So state I goes to the place where the field is weak, and state II to the place where it is strong. Between four rods the weak place is the axis, so I stays in the beam and II is drawn out.",
  },
  step: "Sort them",
  before: { lesson: "conservative-forces", what: "a force is the slope of the energy" },
  make: fromCases({
    1: [
      (r) => {
        const V = r.pick(["1 million", "3 million", "half a million", "2 million"]), rest = r.pick(["two large flat plates", "two wide, parallel sheets of metal", "the plates of a large flat capacitor"]);
        return {
          question: `A beam of ammonia flies between ${rest}. The field there is ${V} volts per meter and the same everywhere. What happens to the beam?`,
          right: ["It goes straight on and does not split", "The energy of each state is the same at every place between the plates. No slope, no push."],
          wrong: [["It splits, because such a strong field pushes hard", "A strong field changes the energies a lot. But it changes them by the same amount everywhere, and then there is no push.", "energy-is-push"], ["It bends toward one plate, because the field pulls at the charges", "It pulls at the plus side and at the minus side just as hard, and these cancel in an even field.", "one-part"]],
          solution: ["Ask how the energy of a molecule changes from place to place.", "The field is the same everywhere, so the energy is the same everywhere, for state I and for state II.", "A push is the slope of the energy. There is none, so the beam goes straight on."],
          sense: "A ball on a high level shelf does not roll either.",
          because: "The plus side and the minus side of the molecule feel the same field, so the two forces are equal and opposite, whatever the state is.",
        };
      },
      (r) => {
        const one = r.chance(0.5), what = r.pick(["a small charged ball with a strong field around it", "a sharp tip that makes a strong field around it", "a thin charged wire with a strong field near it"]);
        return {
          question: `An ammonia molecule in state ${one ? "I, the upper one," : "II, the lower one,"} flies past ${what}. Which way is it pushed?`,
          right: [one ? "Away, to where the field is weak" : "Closer, to where the field is strong", one ? "In a field the energy of state I rises. It is pushed to where its energy is lower." : "In a field the energy of state II falls. It is pushed to where its energy is lower."],
          wrong: [[one ? "Closer, to where the field is strong" : "Away, to where the field is weak", `That is what happens to state ${one ? "II, whose energy falls" : "I, whose energy rises"} in a field.`, "one-direction"], ["Nowhere, because it is neutral", "The total charge is zero. But its energy depends on the field, and the field changes from place to place.", "neutral-no-push"]],
          solution: [`State ${one ? "I has the energy E₀ + √(A² + μ²ε²), which grows" : "II has the energy E₀ − √(A² + μ²ε²), which falls"} with the field.`, `So for this molecule the place with the strong field is a ${one ? "hill" : "valley"}.`, `It is pushed downhill, ${one ? "away from the strong field" : "into the strong field"}.`],
          sense: "Dust and paper bits behave like state II: they lean along the field and are drawn to the comb.",
          because: one ? "On average its dipole leans against the field. The end that is nearer to the strong field is the one that is pushed away." : "On average its dipole leans along the field. The end that is nearer to the strong field is the one that is pulled.",
        };
      },
      (r) => {
        const which = r.chance(0.5);
        return {
          question: `Ammonia flies along the axis between four long rods, charged plus and minus in turn. The field is zero on the axis and grows outward on every side. Which molecules ${which ? "stay in the beam" : "are lost from the beam"}?`,
          right: [which ? "Those in the upper state I" : "Those in the lower state II", which ? "Their energy is lowest where there is no field, so they are pushed back to the axis from every side." : "Their energy falls in a strong field, so they are drawn outward to the rods."],
          wrong: [[which ? "Those in the lower state II" : "Those in the upper state I", which ? "Their energy falls in a strong field. So they are drawn out, away from the axis." : "Their energy rises in a strong field. So they are pushed back to the axis and stay.", "one-direction"], [which ? "All of them, because on the axis there is no field" : "None, because the molecules are neutral", which ? "Hardly any molecule flies exactly on the axis. A little beside it there is a field, and it grows outward." : "A neutral molecule feels a push where the field is uneven, and here it is.", which ? "one-part" : "neutral-no-push"]],
          solution: ["On the axis the field is zero, and it grows outward.", "State I has more energy in a field. So for it the axis is the bottom of a bowl.", "State II has less energy in a field. So for it the axis is the top of a hill.", `${which ? "State I stays, and state II rolls outward and is lost" : "State II rolls outward and is lost, and state I stays"}.`],
          sense: "This is lucky. It is the upper state that we want to keep.",
          because: "If you put a small hole behind the rods and a detector that knows the state, nearly all that arrive are in the upper one.",
        };
      },
      (r) => {
        const change = r.pick(["All plus rods are made minus and all minus rods plus", "The two poles of the battery that charges the rods are swapped"]);
        return {
          question: `${change}. So the field between the four rods points the opposite way at every place, but it is as strong as before. What about the sorting?`,
          right: ["Nothing changes. State I still stays on the axis", "The energies depend on the square of the field, so its direction does not matter."],
          wrong: [["Now state II stays and state I is lost", "That would be so if the energy went with the field itself. It goes with μ²ε², and a square does not care for the sign.", "wrong-power"], ["Now nothing is sorted any more", "The strength still grows outward from the axis, and that is all that the sorting needs.", "one-part"]],
          solution: ["The energies are E₀ ± √(A² + μ²ε²). The field comes in as a square.", "Turning it around changes no energy at any place.", "So the hills and the valleys are the same, and so are the pushes."],
          sense: "Even a field that swings to and fro would sort them.",
          because: "The molecule has no fixed direction of its own on average. It leans according to the field, and when the field turns around, the lean turns with it.",
        };
      },
    ],
    2: [
      (r) => {
        const p = r.pick(["perfectly tuned", "very cold", "made of pure copper"]);
        return {
          question: `Somebody builds a maser but leaves out the rods. The box is ${p}, and ordinary ammonia streams in. Why does nothing swing?`,
          right: ["The molecules come in half and half, with a few more in the lower state", "Then as many swallow a photon as give one, and a few more. The wave can only get weaker."],
          wrong: [["The molecules have no energy without the field of the rods", "Those in state I have their energy with or without rods. The rods add nothing. They only sort.", "jobs-mixed"], ["The box can no longer be in tune without the rods", "The tuning belongs to the box and to the gap 2A. The rods have nothing to do with it.", "jobs-mixed"]],
          solution: ["The rods do not give energy to the molecules. They remove those in the lower state.", "Without them 501 of 1,000 are below and 499 above, as heat arranges it.", "The wave brings down the upper ones and lifts the lower ones with the same chance. In total it loses."],
          sense: "Only the difference between above and below counts for the wave.",
          because: "The energy that a wave could gain comes from the surplus above, and heat never leaves a surplus above.",
        };
      },
      (r) => {
        const where = r.pick(["in a field-free space behind the rods", "in the gap between the rods and the box", "in a long empty tube"]);
        return {
          question: `The sorted beam leaves the rods, and the field slowly fades to zero. Then it flies ${where}. In which state are the molecules now?`,
          right: ["Still in the upper state I, now with the energy E₀ + A", "The field fades slowly, so each molecule stays in its level while the level moves back."],
          wrong: [["Half and half again, because the field that kept them apart is gone", "The field did not hold them in the state. It only removed the others. Nothing here knocks them down.", "jobs-mixed"], ["In the lower state, because without a field they fall down", "With no field and no light nothing links the two states. A fall by itself takes a month or more.", "one-part"]],
          solution: ["In a field the upper level lies at E₀ + √(A² + μ²ε²). When the field fades, it goes back to E₀ + A.", "Slowly means slowly compared with the rhythm of 24 billion a second. Then a molecule stays in the level it is in.", "There are no bumps in the vacuum and no wave of the right rhythm. So nothing brings it down."],
          sense: "It carries its energy like a wound-up spring, until the box asks for it.",
          because: "An upper molecule in empty space falls by itself only after a month or more, and the flight takes a thousandth of a second.",
        };
      },
      (r) => {
        const [thing, handle] = r.pick([["cesium atoms", "They act like tiny magnets"], ["hydrogen atoms", "They act like tiny magnets"], ["silver atoms", "They act like tiny magnets"]] as const);
        return {
          question: `You want to sort ${thing} into two states. ${handle}, and the energy of one state rises in a magnetic field while the energy of the other one falls. What do you need?`,
          right: ["A magnet whose field changes strongly from place to place", "The push is the slope of the energy, and so the field must be uneven, as with the rods."],
          wrong: [["The strongest magnet you can get, with a perfectly even field", "In an even field both energies are changed, but they are the same everywhere. Then nothing is pushed.", "energy-is-push"], ["Nothing helps, because atoms are neutral", "A magnetic field works on their magnetism, not on a charge. And even with charges, neutral only means that the total is zero.", "neutral-no-push"]],
          solution: ["It is the same idea with another handle: the energy depends on the state and on the field.", "A push needs a slope, so the field must be uneven.", "Then one state is pushed to where the field is strong, and the other one to where it is weak."],
          sense: "In 1922 Otto Stern and Walther Gerlach did it with silver, between a sharp edge and a groove.",
          because: "Between the flat poles of an even magnet such beams go straight on, and between uneven ones they are seen to split.",
        };
      },
      (r) => {
        const far = r.pick(["one millimeter", "half a millimeter", "two millimeters"]);
        return {
          question: `Close to the axis between the four rods, με is much smaller than A, and the field grows evenly with the distance from the axis. A molecule in state I is ${far} off the axis, another one is twice as far off. How do the pushes back to the axis compare?`,
          right: ["The second is pushed twice as hard", "The energy goes as the square of the field, so as the square of the distance. The slope of a square grows evenly, as with a spring."],
          wrong: [["The second is pushed four times as hard", "The energy is four times as large there. The push is the slope of the energy, and it is only twice as large.", "energy-is-push"], ["Both are pushed equally hard", "The field grows evenly, but the energy grows as its square. So the hill gets steeper on the way out.", "wrong-power"]],
          solution: ["In a weak field the energy of state I rises by μ²ε²/(2A).", "The field ε goes as the distance r, so the energy goes as r².", "The push is the slope of the energy. The slope of r² is 2r, so it grows evenly with the distance."],
          sense: "It is like a spring that pulls to the axis. So the molecules swing about the axis on their way through.",
          because: "Take numbers for the energy: 0, 1, 4 and 9 at the distances 0, 1, 2 and 3. From 0 to 1 it rises by 1, from 1 to 2 by 3, from 2 to 3 by 5. The steps grow evenly.",
        };
      },
    ],
    3: [
      (r) => {
        const factor = r.pick([[4, "four"], [10, "ten"], [20, "twenty"]] as const);
        return {
          question: `Another molecule has the same dipole μ as ammonia, but its link A is ${factor[1]} times as large. The field is weak in both cases. How well do the same rods sort it?`,
          right: [`${factor[0] === 4 ? "Four" : factor[0] === 10 ? "Ten" : "Twenty"} times less well, because the push is ${factor[1]} times weaker`, "In a weak field the energy moves by μ²ε²/(2A). A stronger leak makes the molecule stiffer: it leans less."],
          wrong: [[`${factor[0] === 4 ? "Four" : factor[0] === 10 ? "Ten" : "Twenty"} times better, because its two levels lie farther apart`, "The distance between the levels is not a push. It even makes it harder for the field to change the mixture.", "energy-is-push"], ["Just as well, because the dipole is the same", "μ is the dipole when the nitrogen is stuck on one side. The average dipole in the field is μ²ε/A, and that is smaller.", "one-part"]],
          solution: ["In a weak field a level moves by μ²ε²/(2A).", `A stands below the line. With an A ${factor[1]} times as large the hill is ${factor[1]} times lower, and its slope ${factor[1]} times weaker.`, "In words: the leak wants the nitrogen on both sides evenly, and the stronger it is, the less the field can do."],
          sense: "The small gap of ammonia is what makes it so easy to handle.",
          because: `The average dipole is μ × με/A in a weak field. With the larger A it is ${factor[1]} times smaller, and the push acts on this dipole.`,
        };
      },
      (r) => {
        const n = r.pick([2, 3]), word = n === 2 ? "twice" : "three times";
        return {
          question: `You charge the rods to ${word} the voltage, and the field is still weak everywhere (με much smaller than A). How does the push on a molecule at a certain place change?`,
          right: [`It becomes ${n === 2 ? "four" : "nine"} times as strong`, "The field makes the dipole and then pulls at it. So it comes in twice."],
          wrong: [[`It becomes ${n === 2 ? "twice" : "three times"} as strong`, "That would be so for a dipole of fixed size. Here the dipole grows with the field too.", "wrong-power"], ["It stays the same, because the shape of the field is the same", "The shape is the same, but every slope in the energy has become steeper.", "one-part"]],
          solution: ["The energy moves by μ²ε²/(2A), the square of the field.", `With ${word} the field, every height in this landscape is ${n * n} times as large.`, `So every slope is ${n * n} times as steep, and the push ${n * n} times as strong.`],
          sense: "In a very strong field this ends. When the nitrogen is stuck, the dipole cannot grow any more, and the push goes only with the slope of the field.",
          because: `Count it with the dipole: it is ${n} times as large, and it sits in a field whose unevenness is ${n} times as large. ${n} × ${n} = ${n * n}.`,
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), side = r.pick(["on top", "below"]);
        return {
          question: `${who} has a trick that puts every molecule into the state "nitrogen surely ${side}" right before the rods. The field of the rods comes on slowly. What will the rods do with this beam?`,
          right: ["Half of the molecules are kept and half are lost", "\"Surely on one side\" is an equal mixture of I and II. The rods sort by level, and each of the two comes out with one half."],
          wrong: [["All are kept, because they are all in the same state", "They are, but it is not one of the two states that the rods can tell apart.", "one-part"], ["All are lost, because the nitrogen is at the end that is pulled", "The nitrogen does not stay on that side. It goes over and back 24 billion times a second, and the rods feel only the average.", "one-part"]],
          solution: ["The rods push according to the energy in the field, and that belongs to the states I and II.", "\"Surely on one side\" means that one of the arrows C₁ and C₂ has the length 1 and the other is 0. I is their difference and II their sum, each divided by √2. So both amplitudes are 1/√2 long.", "Each has a chance of one half. So half of the beam is pushed to the axis, and the other half is drawn out."],
          sense: "It is like sorting sideways spins with an upright magnet: half go up and half go down.",
          because: "Its average energy before the rods lies just in the middle between the two levels, at E₀. That can only be if both levels have equal chances.",
        };
      },
      (r) => {
        const which = r.pick(["exactly on the axis", "exactly along the axis, straight as an arrow,"]);
        return {
          question: `A molecule in the lower state II flies ${which} between the four rods. Will the rods remove it?`,
          right: ["Not if it stays exactly there, but the smallest step aside is made larger", "On the axis the slope is zero. For state II it is the top of a hill, and nothing stays on a hilltop for long."],
          wrong: [["Yes, because state II is always pushed outward", "Right on the axis there is no push, for the energy is level there. The push begins beside it.", "energy-is-push"], ["No, and it will also stay there if it is a little off", "A little beside the axis the slope is no longer zero. For state II it leads outward, and it gets steeper.", "one-part"]],
          solution: ["The energy of II is highest where the field is zero, that is on the axis.", "At the top of a hill the ground is level, so there is no push right there.", "But beside the top the slope leads down, away from the axis. The farther out, the steeper it is."],
          sense: "That is why the rods must be long enough. Molecules that start close to the axis need some time to get away.",
          because: "The push grows evenly with the distance from the axis. So a small distance grows ever faster, like that of a pencil that stands on its tip.",
        };
      },
      (r) => {
        const goal = r.pick(["to study how the lower state swallows waves", "for a test of a new detector"]);
        return {
          question: `This time you want a beam of molecules in the lower state II, ${goal}. Which field gathers these on the axis?`,
          right: ["One that is strong on the axis and weaker outside, such as the field near a thin charged wire along the beam", "State II goes to where the field is strong. So the strong place must be in the middle."],
          wrong: [["The four rods with plus and minus swapped", "The strength of the field is the same as before, zero on the axis. State II is still drawn outward.", "wrong-power"], ["The same four rods with a much stronger field", "That draws state II out of the beam all the faster.", "more-is-better"]],
          solution: ["State II has its lowest energy where the field is strongest.", "So the field must be strongest in the middle of the beam, and weaker outside.", "Close to a thin charged wire it is like that. Molecules in state II circle around the wire, and those in state I are pushed away."],
          sense: "The four rods gather state I and scatter state II. A wire does it the other way around.",
          because: "In a field without charges inside, the strength can have a lowest point but never a highest one. So something charged has to sit in the middle, such as the wire.",
        };
      },
    ],
  }),
};

/** ħ as the lesson takes it. */
const HB = 1.05e-34;
/** Molecules that fly through a box: one of them, many of them, and the dipole in 10⁻³⁰ coulomb meters. */
const DIPOLES = [
  ["An ammonia molecule", "Ammonia molecules", 4.9], ["An ammonia molecule", "Ammonia molecules", 4.9], ["A molecule that is related to ammonia", "Molecules that are related to ammonia", 3], ["A molecule with a larger dipole", "Molecules with a larger dipole", 6],
  ["A molecule with a smaller dipole", "Molecules with a smaller dipole", 2], ["A molecule with a very large dipole", "Molecules with a very large dipole", 10],
] as const;
/** The angle με T/2ħ, for μ in 10⁻³⁰ coulomb meters and T in thousandths of a second. */
const angleOf = (mu: number, field: number, ms: number): number => (mu * 1e-33 * field * ms) / (2 * HB);
/** The field that brings a molecule surely down once, found without the formula: at a third of it, 30°, one quarter must be down. */
const findField = (mu: number, ms: number, near: number): number => solve((e) => 0.25 - down(angleOf(mu, e, ms) / 3), near * 0.2, near * 1.8);

const flipTime: Idea = {
  id: "flip-time", name: "How long, and how strong",
  spot: "A molecule flies through a tuned box. The field, the time, the length or the speed is given, and you are asked for another one, or for the share that goes down.",
  teach: [
    "Turn a big, stiff wheel by a quarter, with your hand on its rim. It moves only while you push, and twice the push turns it twice as fast. So you can push hard for a short time or gently for a long time. What counts is push times time. If you go on too long, you turn it past the quarter, and in the end it is upside down.",
    "In a tuned box the molecule has such an angle: με t/2ħ. It grows evenly, with the field and with the time. The chance to be down is the square of its sine. It is 0 at the start and 1 at 90°, and at 180° it is 0 again.",
    "So for \"surely down\" the product of field and time must have one fixed value: ε t = πħ/μ. For ammonia this is 0.0000673 volts per meter times seconds. Stay 0.0002 seconds, and you need 0.34 volts per meter. Stay ten times as long, and a tenth of it is enough.",
    "Why ½ in the angle? The field swings, and a swing is two hands that turn opposite ways. Only the one that goes along with the molecule does any work.",
  ],
  see: {
    demo: { plot: "flip" },
    guess: "Let state 1 be the upper one. With the difference in energy at 0 the box is in tune. A link of 0.2 empties the upper state at a certain time. When will it be empty with a link of 0.4? And is it wise to stay twice as long as that?",
    saw: "With 0.2 it is empty at 7.85, and with 0.4 at 3.93. Twice the field, half the time. And at 7.85 with a link of 0.4 all molecules are up again.",
  },
  plan: [
    "Time in the box = length ÷ speed.",
    "Angle = με t/2ħ. Surely down for the first time means 90°, so ε t = πħ/μ.",
    "If the field or the time is not the best one, the angle is 90° times the ratio. The chance is its sine squared.",
    "Check: a longer stay needs a weaker field.",
  ],
  say: {
    ask: "A molecule stays too long in the box. Why does it end up with its energy again?",
    points: ["The same wave links the two states in both directions", "The chance to be down goes as a sine squared of field times time", "At 90° it is surely down, and at 180° it is up again", "So field and time must fit together"],
    model: "The wave does not know up from down. It links the two states equally in both directions. At first it brings the molecule from the upper to the lower one. The chance goes as the square of a sine, and at 90° the molecule is surely down. If it stays on, the same wave lifts it back up, and it takes its photon from the box again. So I must choose the field to fit the time, or let the molecule out at the right moment.",
  },
  step: "When to let them go",
  before: { lesson: "hamiltonian", what: "two states with a steady link, and the chance sin²(A t/ħ)" },
  make: (r, level): Made | null => {
    const [one, all, mu] = r.pick(DIPOLES), dip = `${num(mu)} × 10⁻³⁰`;
    if (level === 1) {
      const ms = r.pick([0.05, 0.08, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.8, 1, 2]), kind = r.int(0, 2);
      if (kind === 0) {
        const value = (Math.PI * HB) / (mu * 1e-33 * ms), T = ms / 1000, big = (Math.PI * 6.63e-34) / (mu * 1e-33 * ms);
        return {
          question: `${one} (μ = ${dip}) spends ${many(T, "second")} in a tuned box. How strong must the field be, in volts per meter, to bring it surely down? Use ε = πħ/(μT), with ħ = 1.05 × 10⁻³⁴.`,
          right: { value, why: `πħ = 3.30 × 10⁻³⁴, and μT = ${num(mu)} × 10⁻³⁰ × ${num(T)} = ${num(mu * 1e-30 * T)}. The first divided by the second is ${num(value)}.` },
          wrong: [
            { value: big, why: "You used h in the place of ħ. h is 6.28 times larger.", mistake: "lost-unit", work: [`3.14 × 6.63 × 10⁻³⁴ ÷ (${num(mu * 1e-30 * T)}) = ${num(big)}`] },
            { value: value * 2, why: "With this field it goes down and comes up again. Surely down for the first time is half of that.", mistake: "there-and-back", work: ["The angle was set to 180° instead of 90°."] },
            { value: value / Math.PI, why: "The π is missing. It comes from the quarter turn that the angle has to make.", mistake: "one-part", work: [`1.05 × 10⁻³⁴ ÷ (${num(mu * 1e-30 * T)}) = ${num(value / Math.PI)}`] },
          ],
          typed: { unit: "V/m", hint: "Work out μT first. Then divide πħ by it, and mind the powers of ten." },
          solution: [`Surely down for the first time means με T/2ħ = π/2, so ε = πħ/(μT).`, `Above the line: 3.14 × 1.05 × 10⁻³⁴ = 3.30 × 10⁻³⁴.`, `Below the line: ${dip} × ${num(T)} = ${num(mu * 1e-30 * T)}.`, `The result is ${volts(value)}.`],
          sense: "The field near the ground on a fine day is about 100 volts per meter. In tune, a tiny field is enough.",
          proof: () => findField(mu, ms, value),
        };
      }
      if (kind === 1) {
        const e = r.pick([0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5, 2]), value = (1e6 * Math.PI * HB) / (mu * 1e-30 * e);
        return {
          question: `The field in a tuned box swings with a greatest strength of ${volts(e)}. ${one} (μ = ${dip}) comes in, in its upper state. After how many millionths of a second is it surely down for the first time? Use t = πħ/(με), with ħ = 1.05 × 10⁻³⁴.`,
          right: { value, why: `πħ = 3.30 × 10⁻³⁴ and με = ${num(mu * 1e-30 * e)}. The quotient is ${many(value * 1e-6, "second")}.` },
          wrong: [
            { value: 2 * value, why: "By then it has come up again. It is surely down after half of this time.", mistake: "there-and-back", work: [`2πħ/(με) = ${many(2 * value * 1e-6, "second")}`] },
            { value: value / 2, why: "You left out that only half of the swinging field works on the molecule. The angle is με t/2ħ, with a 2 below.", mistake: "one-part", work: [`με t/ħ = π/2 gives ${many((value / 2) * 1e-6, "second")}`] },
            { value: value / 1000, why: "That is in thousandths of a second. The question asks for millionths.", mistake: "lost-unit", work: [`${many(value * 1e-6, "second")} = ${num(value / 1000)} thousandths`] },
          ],
          typed: { unit: "millionths of a second", hint: "Work out με first. Then divide πħ by it. The result is in seconds." },
          solution: ["Surely down for the first time means με t/2ħ = π/2, so t = πħ/(με).", `με = ${dip} × ${num(e)} = ${num(mu * 1e-30 * e)}.`, `t = 3.30 × 10⁻³⁴ ÷ (${num(mu * 1e-30 * e)}) = ${many(value * 1e-6, "second")}, or ${num(value)} millionths.`],
          sense: "During this time the field swings hundreds of thousands of times or more. Each swing does only a tiny bit.",
          proof: () => 1e3 * solve((ms_) => 0.25 - down(angleOf(mu, e, ms_) / 3), value * 0.2e-3, value * 1.8e-3),
        };
      }
      const k = r.pick([2, 3, 4, 5, 8, 10]), longer = r.chance(0.5), e0 = r.pick([0.2, 0.3, 0.34, 0.5, 0.6, 0.8, 1.2]), value = longer ? e0 / k : e0 * k;
      return {
        question: `In a tuned box a field of ${volts(e0)} brings every molecule surely down, just once. Now a ${longer ? "longer" : "shorter"} box is built, and the molecules stay in it ${longer ? `${k} times as long` : `for only 1/${k} of the time`}. Which field is right now, in volts per meter?`,
        right: { value, why: `Field times time must stay the same. The time is ${longer ? `${k} times as long, so the field must be weaker` : `${k} times shorter, so the field must be stronger`} by the same factor.` },
        wrong: [
          { value: longer ? e0 * k : e0 / k, why: "The rule is turned over. A gentle push needs more time, and a strong one less.", mistake: "upside-down", work: [`${num(e0)} ${longer ? "×" : "÷"} ${k} = ${num(longer ? e0 * k : e0 / k)}`] },
          { value: longer ? e0 / (k * k) : e0 * k * k, why: "You used the square. The angle goes with field times time, each to the first power.", mistake: "wrong-power", work: [`${num(e0)} ${longer ? "÷" : "×"} ${k * k} = ${num(longer ? e0 / (k * k) : e0 * k * k)}`] },
          { value: e0, why: "With the old field the angle would no longer be 90°. The time has changed.", mistake: "one-part", work: ["The molecule and the gap are the same, so the field is too."] },
        ],
        typed: { unit: "V/m", hint: "For surely down the angle με t/2ħ must be 90°. What must stay the same if t changes?" },
        solution: ["The angle is με t/2ħ, and it has to be 90° in both boxes.", `μ and ħ do not change, so ε × t must be the same. The time is ${k} times ${longer ? "as long" : "shorter"}.`, `So the field is ${num(e0)} ${longer ? "÷" : "×"} ${k} = ${volts(value)}.`],
        sense: longer ? "A long box is good for a clock too: the peak becomes sharper." : "A short box needs a strong field, and its peak is broad.",
        proof: () => solve((e) => 0.5 - down(((Math.PI / 4) * e * (longer ? k : 1 / k)) / e0), 0, 2 * value),
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const cm = r.pick([5, 6, 8, 10, 12, 15, 20, 25, 30]), v = r.pick([300, 400, 450, 500, 600, 700, 800]), ms = (10 * cm) / v, value = (Math.PI * HB) / (mu * 1e-33 * ms);
        return {
          question: `A tuned box is ${cm} centimeters long. ${all} (μ = ${dip}) fly through it at ${v} m/s, all in the upper state. Which field, in volts per meter, brings them surely down just when they leave? (ħ = 1.05 × 10⁻³⁴.)`,
          right: { value, why: `They stay ${num(cm / 100)} ÷ ${v} = ${many(ms / 1000, "second")}. ε = πħ/(μT) = 3.30 × 10⁻³⁴ ÷ (${num(mu * 1e-30 * ms * 1e-3, 4)}) = ${num(value)}.` },
          wrong: [
            { value: 2 * value, why: "This field brings them down and up again. For just down the angle is 90°.", mistake: "there-and-back", work: [`με T/2ħ = π gives ${num(2 * value)}`] },
            { value: value / 100, why: "You took the length as meters. It is given in centimeters, so the real stay is 100 times shorter and needs a stronger field.", mistake: "lost-unit", work: [`${cm} ÷ ${v} = ${many(cm / v, "second")}`, `3.30 × 10⁻³⁴ ÷ (${num((mu * 1e-30 * cm) / v, 4)}) = ${num(value / 100)}`] },
            { value: value / Math.PI, why: "The π is missing. It comes from the quarter turn that the angle has to make.", mistake: "one-part", work: [`ħ/(μT) = ${num(value / Math.PI)}`] },
          ],
          typed: { unit: "V/m", hint: "First the time in the box. Then ε = πħ/(μT)." },
          solution: [`The time in the box is ${num(cm / 100)} m ÷ ${v} m/s = ${many(ms / 1000, "second")}.`, "Surely down means με T/2ħ = π/2, so ε = πħ/(μT).", `μT = ${dip} × ${num(ms / 1000, 4)} = ${num(mu * 1e-30 * ms * 1e-3, 4)}.`, `ε = 3.30 × 10⁻³⁴ ÷ (${num(mu * 1e-30 * ms * 1e-3, 4)}) = ${volts(value)}.`],
          sense: "Faster molecules or a shorter box need a stronger field.",
          proof: () => findField(mu, ms, value),
        };
      }
      const e0 = r.pick([0.2, 0.25, 0.3, 0.34, 0.4, 0.5, 0.8, 1]), p = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 1.2, 1.25, 1.4, 1.5, 1.6, 1.7, 1.75]), e = round(e0 * p, 3), deg = (90 * e) / e0, value = 100 * Math.sin((deg * Math.PI) / 180) ** 2;
      if (value < 3 || value > 96) return null;
      return {
        question: `For the time that molecules spend in a tuned box, ${volts(e0)} is the field that brings every one of them down. By mistake the field is ${volts(e)}. What percentage leaves the box in the lower state?`,
        right: { value, why: `The angle goes with the field: 90° × ${num(e)} ÷ ${num(e0)} = ${num(deg)}°. sin² of that is ${num(value / 100)}.` },
        wrong: [
          ...(p < 1 ? [{ value: 100 * p, why: "You let the share grow evenly with the field. It goes as the square of a sine.", mistake: "wrong-power", work: [`${num(e)} ÷ ${num(e0)} = ${num(p)}`] }] : [{ value: 100, why: "You thought that more than enough still brings them all down. But a field that is too strong brings some of them up again.", mistake: "grows-on", work: [`${num(e)} is more than ${num(e0)}, so all go down.`] }]),
          { value: 100 * Math.sin((2 * deg * Math.PI) / 180) ** 2, why: "You took 180° for surely down. At 180° they are up again.", mistake: "there-and-back", work: [`180° × ${num(e)} ÷ ${num(e0)} = ${num(2 * deg)}°`, `sin² of it = ${num(Math.sin((2 * deg * Math.PI) / 180) ** 2)}`] },
          { value: 100 * Math.sin((deg * Math.PI) / 180), why: "That is the length of the arrow. The chance is its square.", mistake: "stopped-early", work: [`sin ${num(deg)}° = ${num(Math.sin((deg * Math.PI) / 180))}`] },
          { value: 100 - value, why: "That is the share that is still in the upper state.", mistake: "stopped-early", work: [`cos² ${num(deg)}° = ${num(1 - value / 100)}`] },
        ],
        typed: { unit: "%", hint: "The best field makes the angle 90°. How large is the angle with this field?" },
        solution: ["The chance to be down is sin² of the angle με T/2ħ. The best field makes it 90°.", `The angle grows evenly with the field: 90° × ${num(e)} ÷ ${num(e0)} = ${num(deg)}°.`, `sin ${num(deg)}° = ${num(Math.sin((deg * Math.PI) / 180))}, and squared ${num(value / 100)}. So ${num(value)} percent leave in the lower state.`],
        sense: p > 1 ? "Stronger is not better here. Some of them have gone down and are already on their way back." : "The rest carry their energy out of the box again.",
        proof: () => 100 * down(((Math.PI / 2) * e) / e0),
      };
    }
    const kind = r.int(0, 1);
    if (kind === 0) {
      const v0 = 500, [v1, v2] = r.pick([[400, 600], [350, 700], [300, 600], [400, 800], [250, 550], [300, 900], [450, 650], [250, 1000], [550, 750], [400, 450]] as const), share = r.pick([20, 25, 30, 40, 50, 60, 70, 75, 80]), s1 = Math.sin((Math.PI / 2) * (v0 / v1)) ** 2, s2 = Math.sin((Math.PI / 2) * (v0 / v2)) ** 2, value = share * s1 + (100 - share) * s2, average = (share * v1 + (100 - share) * v2) / 100;
      return {
        question: `The field in a tuned box is set so that molecules flying at 500 m/s leave it surely in the lower state. In the beam ${share} percent fly at ${v1} m/s and the others at ${v2} m/s. What percentage of the whole beam goes down?`,
        right: { value, why: `The angle goes with the time, so with 1 over the speed: ${num((90 * v0) / v1)}° and ${num((90 * v0) / v2)}°. The chances are ${num(s1)} and ${num(s2)}, and mixed in their shares ${num(value / 100)}.` },
        wrong: [
          { value: 100 * Math.sin((Math.PI / 2) * (v0 / average)) ** 2, why: "You used the average speed for all. But each molecule has its own time in the box, so work out both chances and mix them.", mistake: "one-part", work: [`Average speed ${num(average)} m/s: sin² ${num((90 * v0) / average)}° = ${num(Math.sin((Math.PI / 2) * (v0 / average)) ** 2)}`] },
          { value: share * Math.sin((Math.PI / 2) * (v1 / v0)) ** 2 + (100 - share) * Math.sin((Math.PI / 2) * (v2 / v0)) ** 2, why: "You let the angle grow with the speed. A fast molecule stays for a shorter time, so its angle is smaller.", mistake: "upside-down", work: [`90° × ${v1} ÷ 500 = ${num((90 * v1) / v0)}°, 90° × ${v2} ÷ 500 = ${num((90 * v2) / v0)}°`] },
          { value: 100, why: `The field fits only those at 500 m/s. The others leave too early or too late.`, mistake: "one-part", work: ["The field is the right one, so all go down."] },
        ],
        typed: { unit: "%", hint: "At 500 m/s the angle is 90°. A slower molecule stays longer. What is the angle for each group?" },
        solution: [
          "At 500 m/s the angle is 90°. The angle goes with the time in the box, and the time is length ÷ speed.",
          `At ${v1} m/s it is 90° × 500 ÷ ${v1} = ${num((90 * v0) / v1)}°, and sin² gives ${num(s1)}.`,
          `At ${v2} m/s it is 90° × 500 ÷ ${v2} = ${num((90 * v0) / v2)}°, and sin² gives ${num(s2)}.`,
          `Together ${num(share / 100)} × ${num(s1)} + ${num(1 - share / 100)} × ${num(s2)} = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: "The speeds in a real beam are spread out too. Still most of the molecules leave their energy in the box, because the sine is flat near its top.",
        proof: () => share * down((Math.PI / 2) * (v0 / v1)) + (100 - share) * down((Math.PI / 2) * (v0 / v2)),
      };
    }
    const ms = r.pick([0.1, 0.15, 0.2, 0.25, 0.3]), e = r.pick([0.1, 0.12, 0.15, 0.18, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), x = angleOf(mu, e, ms), deg = (x * 180) / Math.PI, value = 100 * Math.sin(x) ** 2;
    if (value < 4 || value > 96 || deg < 20 || deg > 250 || num(x) === "1") return null;
    return {
      question: `${all} (μ = ${dip}) enter a tuned box in the upper state and stay for ${many(ms / 1000, "second")}. The field swings with a greatest strength of ${volts(e)}. What percentage comes out in the lower state? (ħ = 1.05 × 10⁻³⁴.)`,
      right: { value, why: `The angle is με T/2ħ = ${num(x)} radians, or ${num(deg)}°. sin² of it is ${num(value / 100)}.` },
      wrong: [
        { value: 100 * Math.sin(2 * x) ** 2, why: "You left out the 2 below the line. The swinging field is two hands, and only one of them works on the molecule.", mistake: "one-part", work: [`με T/ħ = ${num(2 * x)} radians`, `sin² of it = ${num(Math.sin(2 * x) ** 2)}`] },
        { value: 100 * Math.sin((x * Math.PI) / 180) ** 2, why: `The calculator took the angle as degrees. The formula gives radians, and ${num(x)} radians are ${num(deg)}°.`, mistake: "lost-unit", work: [`sin² ${num(x)}° = ${num(Math.sin((x * Math.PI) / 180) ** 2)}`] },
        ...(x < 0.98 ? [{ value: 100 * x * x, why: "You let the chance go on as the square of the time. That is good only while it is small.", mistake: "grows-on", work: [`${num(x)}² = ${num(x * x)}`] }] : []),
        { value: 100 - value, why: "That is the share that is still in the upper state.", mistake: "stopped-early", work: [`cos² of ${num(x)} = ${num(1 - value / 100)}`] },
      ],
      typed: { unit: "%", hint: "The chance is sin²(με T/2ħ). The formula gives the angle in radians." },
      solution: [
        `με = ${dip} × ${num(e)} = ${num(mu * 1e-30 * e)} joules.`,
        `Times T = ${many(ms / 1000, "second")}: ${num(mu * 1e-30 * e * ms * 1e-3)}.`,
        `Divided by 2ħ = 2.1 × 10⁻³⁴ that is ${num((mu * 1e-30 * e * ms * 1e-3) / 2.1e-34)} radians, or about ${num(deg)}°.`,
        `sin² of this angle is ${num(value / 100)}, so ${num(value)} percent come out below.`,
      ],
      sense: deg > 90 ? "The angle is more than 90°. So the best moment has passed, and some are on their way up again." : "The angle is less than 90°. A longer stay or a stronger field would bring more of them down.",
      proof: () => 100 * down(x),
    };
  },
};

/** Things that watch over a clock: what, and the frequency in billions a second. */
const RHYTHMS = [["ammonia", 23.87], ["cesium", 9.193], ["rubidium", 6.835], ["hydrogen", 1.42]] as const;

/** The error at which the pushes of a stay T close to a circle. At half of it the sum of the small arrows points a quarter turn away from the first one. */
const closes = (T: number): number => 2 * solve((e) => { let [x, y] = [0, 0]; for (let i = 0; i < 500; i++) { const a = (2 * Math.PI * e * T * (i + 0.5)) / 500; x += Math.cos(a); y += Math.sin(a); } return Math.atan2(y, x) - Math.PI / 2; }, 0.3 / T, 0.9 / T);

const tuning: Idea = {
  id: "tuning", name: "Longer means sharper",
  spot: "The box is a little out of tune, or a clock should become sharper. You are given a time, a width, an error in frequency, or a share of one part in so many.",
  teach: [
    "Two people clap, one of them a hair faster. After one clap you hear no difference. After a minute one is clearly ahead. The smaller the difference, the longer you have to listen. A rhythm that is off by 1 in a second needs a whole second to get out by one full beat.",
    "A molecule in the box listens in this way. As long as the box and the molecule keep step, every little push helps. If they are off by some number of swings a second, the pushes turn slowly. When they have turned once all the way around, the later ones have undone the earlier ones. That takes the time 1 ÷ error. So a stay of the time T finds out errors of about 1/T.",
    "How much is left before that? Lay the pushes tip to tail. They make an arc that turns through the angle 2u, with u = π × error × T. From end to end it has the share sin u/u of its length. The chance is the square of that: at u = π/2 it is still 41 percent, and at u = π it is nothing.",
    "A stronger field makes more molecules flip, and more molecules make a brighter signal. Neither of them makes the time longer. So neither makes the peak sharper.",
  ],
  see: {
    demo: { plot: "boxtuning" },
    guess: "The box was meant for 24 gigahertz, and the molecules stay for 0.2 thousandths of a second. At which error does the peak reach zero for the first time? And if they stay only half as long? Work out 1/T first, and then look.",
    saw: "With 0.2 it is zero at 5 kHz, and with 0.1 at 10 kHz. With 0.5 it is 2 kHz. Time multiplied by width is always 1.",
  },
  plan: [
    "Find the time T that the molecule spends with the wave: length ÷ speed.",
    "First zero in a weak field: off by 1/T swings a second.",
    "In between: u = π × error × T, in radians, and the chance is (sin u/u)² of the one in tune.",
    "One part in how many? Divide the frequency by the error.",
  ],
  say: {
    ask: "Why does a clock become better when the atoms stay longer with the wave, and not when the wave is stronger?",
    points: ["The clock compares two rhythms", "A small difference shows only after some time", "Off by a little, the pushes turn slowly and cancel after the time 1/error", "A stronger wave flips more atoms, but it does not give more time"],
    model: "The clock works by comparing the rhythm of the wave with the rhythm of the atoms. If they differ by only a little, they stay in step for a long time, and nothing shows. After the time T they are out by one full round if they differ by 1/T. So with a longer stay I notice smaller errors. A stronger wave flips the atoms faster. But it does not give them more time to compare, so the peak does not become sharper.",
  },
  step: "Longer means sharper",
  before: { lesson: "diffraction", what: "a chain of small arrows that curls up, and the curve sin u/u" },
  make: (r, level): Made | null => {
    const [atom, f0] = r.pick(RHYTHMS);
    if (level === 1) {
      const kind = r.int(0, 2), ms = r.pick([0.05, 0.08, 0.1, 0.125, 0.16, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 2, 2.5, 4, 5]);
      if (kind === 0) {
        const value = 1 / ms, atoms = `${atom[0].toUpperCase()}${atom.slice(1)} ${atom === "ammonia" ? "molecules" : "atoms"}`;
        return {
          question: `${atoms} spend ${many(ms, "thousandth of a second", "thousandths of a second")} in a box with a weak field. How many kilohertz may the box be off until the effect is zero for the first time?`,
          right: { value, why: `The first zero is at 1/T. One divided by ${many(ms, "thousandth of a second", "thousandths of a second")} is ${num(1000 * value)} a second, or ${num(value)} kilohertz.` },
          wrong: [
            { value: 2 * Math.PI * value, why: "That is 2π/T, the error as an angle per second. In full swings per second it is 1/T.", mistake: "lost-unit", work: [`6.28 ÷ ${num(ms)} = ${num(2 * Math.PI * value)}`] },
            { value: ms, why: "That is the time itself. The error is 1 divided by it.", mistake: "upside-down", work: [`T = ${num(ms)}`] },
            { value: value / 2, why: "At half of this error the pushes have turned only halfway around. Then 41 percent of the effect is left.", mistake: "stopped-early", work: [`1 ÷ (2 × ${num(ms)}) = ${num(value / 2)}`] },
          ],
          typed: { unit: "kilohertz", hint: "The pushes cancel when the two rhythms have drifted apart by one full swing. How large is the difference if that takes the time T?" },
          solution: ["The effect is gone when the two rhythms drift apart by one full swing during the stay.", `That happens if they differ by 1/T: 1 ÷ ${many(ms, "thousandth of a second", "thousandths of a second")} = ${num(1000 * value)} swings a second.`, `That is ${num(value)} kilohertz.`],
          sense: `The rhythm itself is ${num(f0, 4)} million kilohertz. So this is a very small error, and yet the ${atom} notices it.`,
          proof: () => closes(ms),
        };
      }
      if (kind === 1) {
        const width = r.pick([0.8, 1, 1.25, 1.6, 2, 2.5, 4, 5, 8, 10, 20, 25, 50, 100]), value = 1000 / width;
        return {
          question: `The peak of a clock should reach its first zero when the box is off by only ${num(width)} hertz. The field is weak. How many thousandths of a second must the ${atom} atoms stay with the wave?`.replace("ammonia atoms", "ammonia molecules"),
          right: { value, why: `T = 1 ÷ error = 1 ÷ ${num(width)} = ${many(1 / width, "second")}, or ${num(value)} thousandths.` },
          wrong: [
            { value: value * 2 * Math.PI, why: `You used 2π ÷ error. ${num(width)} hertz are full swings a second, so no 2π is needed.`, mistake: "lost-unit", work: [`6.28 ÷ ${num(width)} = ${many((2 * Math.PI) / width, "second")}`] },
            { value: 1000 * width, why: "You multiplied. A sharper peak, with fewer hertz, needs a longer time.", mistake: "upside-down", work: [`${num(width)} × 1,000 = ${num(1000 * width)}`] },
            { value: value / 1000, why: "That is in seconds. The question asks for thousandths of a second.", mistake: "lost-unit", work: [`1 ÷ ${num(width)} = ${num(1 / width)}`] },
          ],
          typed: { unit: "thousandths of a second", hint: "In the time T the two rhythms must drift apart by one full swing. How long does this take if they differ by this many swings a second?" },
          solution: [`Two rhythms that differ by ${many(width, "swing")} a second are out by one full swing after 1 ÷ ${many(width, "second")}.`, `That is ${many(1 / width, "second")}, or ${many(value, "thousandth of a second", "thousandths of a second")}.`],
          sense: value > 400 ? "So long an atom can only stay if it is thrown up slowly and falls back, as in a fountain clock." : `At 500 m/s that is a flight of ${num(value / 2)} meters.`,
          proof: () => 1000 * closes(width),
        };
      }
      const hz = r.pick([0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000]), value = (f0 * 1e9) / hz / 1e6;
      return {
        question: `A clock with ${atom} has a rhythm of ${num(f0, 4)} billion swings a second. Its peak lets you notice an error of ${num(hz)} hertz. That is one part in how many millions?`,
        right: { value, why: `${num(f0, 4)} billion ÷ ${num(hz)} = ${num(value * 1e6)}, and that is ${num(value)} million.` },
        wrong: [
          { value: value * 1000, why: "A billion is a thousand millions. You counted three zeros too many.", mistake: "lost-unit", work: [`${num(f0 * 1000, 4)} × 1,000 ÷ ${num(hz)}`] },
          { value: value / 1000, why: "That is in billions. The question asks for millions.", mistake: "lost-unit", work: [`${num(f0, 4)} ÷ ${num(hz)} = ${num(f0 / hz)}`] },
          { value: (hz * 1000) / f0, why: "The division is turned over. A smaller error must give a larger number.", mistake: "upside-down", work: [`${num(hz)} × 1,000 ÷ ${num(f0, 4)} = ${num((hz * 1000) / f0)}`] },
        ],
        typed: { unit: "million", hint: "How often does the error fit into the whole rhythm?" },
        solution: [`The error is ${many(hz, "swing")} out of ${num(f0, 4)} billion in each second.`, `${num(f0, 4)} billion ÷ ${num(hz)} = ${num(value * 1e6)}.`, `So it is one part in ${num(value)} million.`],
        sense: `Such a clock would be off by a second after about ${num((value * 1e6) / 86400, 2)} days, if nobody looked for the middle of the peak. In fact the middle can be found far better than the width of the peak.`,
        proof: () => { const share = hz / (f0 * 1e9); let parts = 1; while (parts * share < 1) parts *= 1.001; return parts / 1e6; },
      };
    }
    if (level === 2) {
      if (r.chance(0.6)) {
        const ms = r.pick([0.1, 0.125, 0.2, 0.25, 0.4, 0.5, 1, 2]), part = r.pick([0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 1.3, 1.4, 1.5]), khz = round(part / ms, 3), u = Math.PI * khz * ms, value = 100 * (Math.sin(u) / u) ** 2;
        return {
          question: `${atom === "ammonia" ? "Molecules" : "Atoms"} of ${atom} spend ${many(ms, "thousandth of a second", "thousandths of a second")} in a box with a weak field. The box is off by ${num(khz)} kilohertz. How large is the chance to flip, in percent of what it would be in perfect tune? Use (sin u/u)² with u = π × error × T, in radians.`,
          right: { value, why: `error × T = ${num(khz)} × ${num(ms)} = ${num(khz * ms)}, so u = ${num(u)} radians. sin u/u = ${num(Math.sin(u) / u)}, and squared ${num(value / 100)}.` },
          wrong: [
            { value: Math.abs(100 * (Math.sin(u) / u)), why: "That is the length of the arrow that is left. The chance is its square.", mistake: "stopped-early", work: [`sin u/u = ${num(Math.sin(u) / u)}`] },
            { value: 100 * (Math.sin(2 * u) / (2 * u)) ** 2, why: "You used the whole turning of the chain for u. The whole turning is 2u.", mistake: "lost-unit", work: [`2π × ${num(khz * ms)} = ${num(2 * u)}`, `(sin/angle)² = ${num((Math.sin(2 * u) / (2 * u)) ** 2)}`] },
            ...(part < 1 ? [{ value: 100 * (1 - part), why: "You let the effect fall evenly to zero. It is flat at the top and falls faster on the way.", mistake: "wrong-power", work: [`1 − ${num(khz)} ÷ ${num(1 / ms)} = ${num(1 - part)}`] }] : [{ value: 100 * Math.sin(u) ** 2, why: "You left out the u below the line. The longer the chain curls, the smaller the circle.", mistake: "one-part", work: [`sin² u = ${num(Math.sin(u) ** 2)}`] }]),
          ].filter((w) => w.value > 0.3),
          typed: { unit: "%", hint: "Kilohertz times thousandths of a second is a plain number of swings. Multiply it by π to get u in radians." },
          solution: [`During the stay the two rhythms drift apart by ${num(khz)} × ${num(ms)} = ${num(khz * ms)} of a swing.`, `u = π × ${num(khz * ms)} = ${num(u)} radians.`, `sin u = ${num(Math.sin(u))}, so sin u/u = ${num(Math.sin(u) / u)}.`, `Squared: ${num(value / 100)}, or ${num(value)} percent.`],
          sense: part < 1 ? `It would be zero at ${num(1 / ms)} kilohertz. This box is ${num(part)} of the way there.` : `This is beyond the first zero at ${num(1 / ms)} kilohertz. The chain has curled around more than once, and only little is left.`,
          proof: () => 100 * chain(2 * Math.PI * khz * ms),
        };
      }
      const million = r.pick([1, 2, 4, 5, 8, 10, 20, 50, 100]), v = r.pick([100, 150, 200, 300, 400, 500, 600]), value = (v * million * 1e6) / (f0 * 1e9);
      if (value < 0.02 || value > 5) return null;
      return {
        question: `A clock with ${atom} at ${num(f0, 4)} billion swings a second should have a peak so sharp that it falls to zero when the box is off by one part in ${million === 1 ? "a" : num(million)} million. The ${atom === "ammonia" ? "molecules" : "atoms"} fly at ${v} m/s, and the field is weak. How long must the box be, in meters?`,
        right: { value, why: `The error is ${num(f0, 4)} billion ÷ ${num(million)} million = ${num((f0 * 1000) / million)} hertz. So T = 1 ÷ ${many((f0 * 1000) / million, "second")}, and in that time they fly ${num(value)} m.` },
        wrong: [
          { value: value / (2 * Math.PI), why: "You divided by 2π. The error is in full swings a second, and one full swing apart is what we need.", mistake: "lost-unit", work: [`${num(value)} ÷ 6.28 = ${num(value / (2 * Math.PI))}`] },
          { value: value / 2, why: "After half of this time the two are only half a swing apart, and 41 percent of the effect is left.", mistake: "stopped-early", work: [`${num(value)} ÷ 2 = ${num(value / 2)}`] },
          { value: value * 1000, why: "Mind the zeros: one part in millions of billions of swings a second makes thousands of hertz.", mistake: "lost-unit", work: [`${num(f0, 4)} ÷ ${num(million)} = ${num(f0 / million)} hertz`] },
        ],
        typed: { unit: "m", hint: "First the error in hertz. Then the time 1/error. Then the distance." },
        solution: [`One part in ${million === 1 ? "a" : num(million)} million of ${num(f0, 4)} billion is ${num((f0 * 1000) / million)} hertz.`, `The first zero is at 1/T, so T = 1 ÷ ${num((f0 * 1000) / million)} = ${many(value / v, "second")}.`, `At ${v} m/s that is a box of ${v} × ${num(value / v)} = ${many(value, "meter")}.`],
        sense: value > 1 ? "That is long for a box. Real clocks use two short boxes far apart, or slow atoms." : "A box of this size can be built.",
        proof: () => v * closes((f0 * 1000) / million),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const flips = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10]), ratio = r.pick([0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3]), off = flips * ratio, value = 100 / (1 + ratio * ratio);
      return {
        question: `A strong wave in perfect tune would bring ${atom === "ammonia" ? "molecules" : "atoms"} of ${atom} down and up again ${num(flips)} thousand times a second. But the wave is off by ${num(off)} kilohertz. What is the greatest share, in percent, that is ever down, however long you wait?`,
        right: { value, why: `The share is K²/(K² + D²), with K for the wave and D for the error. Here they are as ${num(flips)} to ${num(off)}, so it is ${num(flips * flips)} ÷ ${num(flips * flips + off * off)} = ${num(value / 100)}.` },
        wrong: [
          { value: 100, why: "Only in perfect tune can all of them be brought down. Out of tune the pushes turn against each other before the way is done.", mistake: "grows-on", work: ["A strong wave only needs enough time."] },
          { value: 100 * (flips / Math.hypot(flips, off)), why: "That is the length of the arrow, K/W. The share is its square.", mistake: "stopped-early", work: [`${num(flips)} ÷ √(${num(flips * flips)} + ${num(off * off)}) = ${num(1 / Math.hypot(1, ratio))}`] },
          { value: (100 * flips) / (flips + off), why: "You added the wave and the error plainly. They are the short sides of a right triangle, and squares count.", mistake: "added-plainly", work: [`${num(flips)} ÷ (${num(flips)} + ${num(off)}) = ${num(1 / (1 + ratio))}`] },
        ],
        typed: { unit: "%", hint: "Out of tune the chance is (K²/W²) sin²(W t/ħ), with W² = K² + D². The numbers per second for K and D are as K to D." },
        solution: [
          "The exact curve is (K²/W²) sin²(W t/ħ), with W² = K² + D². Here K = με/2 and D = ħδ/2.",
          `In perfect tune the round, down and up, takes πħ/K. So the ${num(flips)} thousand rounds a second belong to K, as K/(πħ).`,
          `The error in swings a second is δ/2π = D/(πħ). So K and D are as ${num(flips)} to ${num(off)}.`,
          `The sine squared is at most 1. So the greatest share is ${num(flips * flips)} ÷ (${num(flips * flips)} + ${num(off * off)}) = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: ratio === 1 ? "When the error is as large as the rate of flipping, half of them can go down." : ratio < 1 ? "The error is smaller than the rate of flipping, so more than half can go down." : "The error is larger than the rate of flipping, so less than half can go down.",
        proof: () => { const x = Math.PI * flips, d = 2 * Math.PI * off; let c = TOP, best = 0; const dt = 1 / (400 * Math.hypot(flips, off)); for (let i = 0; i < 420; i++) { const at = i * dt; c = follow((t) => [x * Math.cos(d * (at + t)), -x * Math.sin(d * (at + t))], dt, c, 1); best = Math.max(best, size2(c[1])); } return 100 * best; },
      };
    }
    if (kind === 1) {
      const cm = r.pick([5, 8, 10, 12, 15, 20, 25, 30, 40]), v = r.pick([200, 300, 400, 500, 600, 800]), part = r.pick([0.3, 0.4, 0.5, 0.6, 0.7]), ms = (10 * cm) / v, khz = round(part / ms, 3), D = Math.PI * khz * ms, K = Math.PI / 2, W = Math.hypot(K, D), value = 100 * (K / W) ** 2 * Math.sin(W) ** 2;
      if (value < 3) return null;
      return {
        question: `The field in a box is just strong enough to bring every molecule down in perfect tune. The box is ${cm} centimeters long, and the molecules fly at ${v} m/s. Now the box is off by ${num(khz)} kilohertz. What percentage goes down? (Use the exact curve (K²/W²) sin²(W T/ħ), with K T/ħ = π/2 and D T/ħ = π × error × T.)`,
        right: { value, why: `T = ${many(ms, "thousandth of a second", "thousandths of a second")}, so D T/ħ = ${num(D, 4)}, and W T/ħ = √(1.571² + ${num(D, 4)}²) = ${num(W, 4)}. Then (1.571/${num(W, 4)})² × sin² ${num(W, 4)} = ${num(value / 100)}.` },
        wrong: [
          { value: 100 * (K / W) ** 2, why: "That is the most that could ever go down. At this moment the sine squared is less than 1.", mistake: "stopped-early", work: [`(1.571/${num(W)})² = ${num((K / W) ** 2)}`] },
          { value: 100 * (Math.sin(D) / D) ** 2, why: "You used the curve for a weak field. Here the field is strong enough to flip all of them, so K counts too.", mistake: "one-part", work: [`(sin ${num(D)}/${num(D)})² = ${num((Math.sin(D) / D) ** 2)}`] },
          { value: 100 * (K / (K + D)) ** 2 * Math.sin(K + D) ** 2, why: "You added K and D plainly. W is the long side of a right triangle.", mistake: "added-plainly", work: [`1.571 + ${num(D, 4)} = ${num(K + D, 4)}`] },
        ].filter((w) => w.value > 0.5),
        typed: { unit: "%", hint: "First T = length ÷ speed. Then D T/ħ, then the long side W T/ħ. All angles are in radians." },
        solution: [
          `The stay is T = ${num(cm / 100)} ÷ ${v} seconds, which is ${many(ms, "thousandth of a second", "thousandths of a second")}.`,
          `D T/ħ = π × ${num(khz)} × ${num(ms)} = ${num(D, 4)}. And K T/ħ is π/2 = 1.571, because in tune the field brings all of them down.`,
          `The long side: W T/ħ = √(1.571² + ${num(D, 4)}²) = ${num(W, 4)}.`,
          `K²/W² = ${num((K / W) ** 2)}, and sin² ${num(W, 4)} = ${num(Math.sin(W) ** 2)}.`,
          `Multiply: ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: `With this field the first zero is at 0.87 ÷ T, that is ${num(0.866 / ms)} kilohertz.`,
        proof: () => 100 * down(Math.PI / 2, 2 * Math.PI * khz * ms),
      };
    }
    const T = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2]), ms = r.pick([8, 10, 12, 15, 20, 25]), gain = (T * 1000) / ms, clockAtom = r.pick(["cesium", "rubidium"]), f = clockAtom === "cesium" ? 9.193 : 6.835, up = (T / 2) * 9.8, ask = r.chance(0.5), value = ask ? (up * up) / 19.6 : f * T;
    return ask ? {
      question: `In a fountain clock ${clockAtom} atoms are thrown straight up through a box and fall back through it. Between the two passes there should be ${many(T, "second")}, for that makes the peak about ${num(gain, 2)} times as sharp as a stay of ${ms} thousandths of a second. How high above the box do the atoms rise, in meters? (g = 9.8 m/s².)`,
      right: { value, why: `They rise for half of the time, ${many(T / 2, "second")}. From rest at the top they fall ½ × 9.8 × ${num(T / 2)}² = ${num(value)} m.` },
      wrong: [
        { value: 4.9 * T * T, why: "You let them fall for the whole time. Half of it they spend on the way up.", mistake: "there-and-back", work: [`½ × 9.8 × ${num(T)}² = ${num(4.9 * T * T)}`] },
        { value: up, why: "That is the speed with which they pass the box. The question asks for the height.", mistake: "stopped-early", work: [`9.8 × ${num(T / 2)} = ${num(up)} m/s`] },
        { value: (up * T) / 2, why: "You let them go up at a steady speed. They slow down on the way.", mistake: "grows-on", work: [`${num(up)} × ${num(T / 2)} = ${num((up * T) / 2)}`] },
      ],
      typed: { unit: "m", hint: "The time between the passes is the way up and the way down. How far does something fall in half of that time?" },
      solution: ["The peak is about 1/T wide, so the long time between the two passes makes it sharp.", `Up and down take equally long, ${many(T / 2, "second")} each.`, `In that time an atom falls from the top ½ g t² = 4.9 × ${num((T / 2) ** 2)} = ${many(value, "meter")}.`],
      sense: "So a room of normal height is enough. The atoms must be very slow and cold, or they would fly apart on the way.",
      proof: () => moving({ vy: up }, () => [0, -9.8], (b) => b.vy <= 0, 0.0005).y,
    } : {
      question: `In a fountain clock ${clockAtom} atoms compare their rhythm of ${num(f, 4)} billion swings a second with a wave, once on the way up and once on the way down, ${many(T, "second")} apart. The peak is then about 1/T wide. That is one part in how many billions of the rhythm?`,
      right: { value, why: `The width is 1 ÷ ${num(T)} = ${num(1 / T)} hertz. ${num(f, 4)} billion ÷ ${num(1 / T)} = ${num(value)} billion.` },
      wrong: [
        { value: f / T, why: "You divided by the time. A longer time makes the peak sharper, so the number must grow with T.", mistake: "upside-down", work: [`${num(f, 4)} ÷ ${num(T)} = ${num(f / T)}`] },
        { value: value * 2 * Math.PI, why: "You counted the rhythm as an angle and the width in swings. Use the same unit for both.", mistake: "lost-unit", work: [`6.28 × ${num(f, 4)} × ${num(T)} = ${num(value * 2 * Math.PI)}`] },
        { value: value * 1000, why: "That is in millions. The question asks for billions.", mistake: "lost-unit", work: [`${num(value * 1000)} million`] },
      ],
      typed: { unit: "billion", hint: "How wide is the peak in hertz? And how often does that fit into the rhythm?" },
      solution: [`The two looks are ${many(T, "second")} apart, so the peak is about 1 ÷ ${num(T)} = ${num(1 / T)} hertz wide.`, `The rhythm is ${num(f, 4)} billion hertz.`, `${num(f, 4)} billion ÷ ${num(1 / T)} = ${num(value)} billion. So the width is one part in ${num(value)} billion.`],
      sense: "You can also count the swings: that many fit between the two looks. And the middle of the peak can be found a million times better than its width.",
      proof: () => { let swings = 0; for (let i = 0; i < 1000; i++) swings += (f * T) / 1000; return swings; },
    };
  },
};

/** What gives out one photon at a time: a name, what flies in, and its frequency in gigahertz. */
const MASERS = [["an ammonia maser", "molecules", 24], ["an ammonia maser", "molecules", 24], ["a maser with rubidium atoms", "atoms", 6.835], ["a maser with heavy ammonia", "molecules", 1.6]] as const;
const LASERS = [["A red laser pointer", 650], ["A green laser", 520], ["A blue laser", 450], ["A red gas laser", 633], ["A laser for glass fibers", 1550], ["A violet laser that reads discs", 405]] as const;

const power: Idea = {
  id: "power", name: "Counting photons for the power",
  spot: "A beam brings so many molecules a second, or a laser has a certain power. You are asked for the power, the number of photons, or how many molecules are needed.",
  teach: [
    "A mill lives from its stream. How much it can grind depends on two things: how much water comes each second, and how much each bucket brings. The rest is multiplying.",
    "A maser lives from its beam. Each molecule that goes down leaves one photon in the box, with the energy h f. At 24 gigahertz that is 1.6 × 10⁻²³ joules, unbelievably little. But 10¹⁴ molecules come every second. Together that makes 1.6 × 10⁻⁹ joules each second, a billionth of a watt or so.",
    "Three things can make it less. Some molecules in the beam are in the lower state and take a photon instead of giving one. Some leave without having gone down. And the walls of the box swallow a part of the field all the time. In the steady state, what the beam brings is just what the walls and the outlet take.",
  ],
  plan: [
    "Energy of one photon: h f, or h c/λ if the wavelength is given.",
    "How many photons are gained in a second? Those that go down, less those that go up.",
    "Multiply the two. A watt is a joule in each second.",
    "Check the powers of ten: one photon is tiny, and the numbers of molecules are huge.",
  ],
  say: {
    ask: "The first maser gave about a billionth of a watt. Where does this number come from, and why did people want it all the same?",
    points: ["Each molecule leaves one photon with the energy h f", "At 24 gigahertz that is only about 10⁻²³ joules", "Power is photons per second times this energy", "It is wanted for its pure rhythm and its quiet, and not for its strength"],
    model: "Each molecule leaves one photon behind, and a microwave photon has very little energy, about 1.6 × 10⁻²³ joules. The beam brings perhaps 10¹⁴ molecules in a second. If I multiply, I get about 10⁻⁹ watts. That is far too little to warm anything. But the rhythm is as pure as the molecules are alike, and hardly any noise is added. So it is wanted as a clock and as a quiet amplifier.",
  },
  step: "The field that keeps itself going",
  before: { lesson: "waves-and-particles", what: "the energy of a photon, h times its frequency" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const [what, them, f] = r.pick(MASERS), E = round(6.63e-34 * f * 1e9);
      if (r.chance(0.6)) {
        const n = r.pick([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8]), power10 = r.pick([13, 14]), N = n * 10 ** power10, value = N * E * 1e9;
        if (value < 0.02) return null;
        return {
          question: `The beam of ${what} brings ${num(N)} ${them} into the box each second, all in the upper state, and all go down. Each leaves a photon of ${num(E)} joules (${num(f)} gigahertz). What is the power, in billionths of a watt?`,
          right: { value, why: `${num(N)} × ${num(E)} = ${num(value * 1e-9)} joules in each second, and that is ${many(value, "billionth of a watt", "billionths of a watt")}.` },
          wrong: [
            { value: value / 1000, why: "That is in millionths of a watt. A billionth is a thousand times smaller, so there are more of them.", mistake: "lost-unit", work: [`${num(value * 1e-9)} W = ${num(value / 1000)} millionths`] },
            { value: 2 * value, why: "Each of them leaves only one photon. It goes from the upper to the lower state once.", mistake: "there-and-back", work: [`2 × ${num(N)} × ${num(E)} = ${num(2 * value * 1e-9)}`] },
            { value: value / f, why: `You left the ${num(f)} out of the photon's energy. That is the energy for one gigahertz.`, mistake: "one-part", work: [`${num(N)} × 6.63 × 10⁻²⁵ = ${num((value * 1e-9) / f)}`] },
          ],
          typed: { unit: "billionths of a watt", hint: "Photons in a second times the energy of one photon. A billionth is 10⁻⁹." },
          solution: [`Each second ${num(N)} photons are added to the field.`, `Each has ${num(E)} joules. Together ${num(N)} × ${num(E)} = ${num(value * 1e-9)} joules.`, `Joules in a second are watts, and 10⁻⁹ W is a billionth of a watt. So it is ${num(value)} billionths.`],
          sense: "A small flashlight gives about one watt. A maser is not built for its strength.",
          proof: () => { let joules = 0; for (let ms = 0; ms < 1000; ms++) joules += (N / 1000) * E; return joules * 1e9; },
        };
      }
      const P = r.pick([0.02, 0.03, 0.05, 0.08, 0.1, 0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 3]), value = (P * 1e-9) / E / 1e13;
      if (value > 100) return null;
      return {
        question: `The field in ${what} gains ${many(P, "billionth of a watt", "billionths of a watt")} from the beam. One photon has ${num(E)} joules (${num(f)} gigahertz). How many ${them} go down in each second, in units of 10¹³?`,
        right: { value, why: `${num(P)} × 10⁻⁹ joules a second ÷ ${num(E)} joules for each = ${num(value * 1e13)} a second.` },
        wrong: [
          { value: value * 10, why: "Mind the unit: the question asks how often 10¹³ fits into the number.", mistake: "lost-unit", work: [`${num(value * 1e13)} ÷ 10¹² = ${num(value * 10)}`] },
          { value: value / 2, why: "Each of them leaves a whole photon when it goes down. There is no second trip.", mistake: "there-and-back", work: [`${num(value * 1e13)} ÷ 2 = ${num(value * 5e12)}`] },
          { value: value * f, why: `You took the photon for one gigahertz. This one has ${num(f)} of them.`, mistake: "one-part", work: [`${num(P * 1e-9)} ÷ (6.63 × 10⁻²⁵) = ${num(value * f * 1e13)}`] },
        ],
        typed: { unit: "× 10¹³", hint: "How many photons of this size make the energy that comes in one second?" },
        solution: [`In each second the field gains ${num(P * 1e-9)} joules.`, `One photon brings ${num(E)} joules. So there are ${num(P * 1e-9)} ÷ (${num(E)}) = ${num(value * 1e13)} photons in a second.`, `Each comes from one that goes down. In units of 10¹³ that is ${num(value)}.`],
        sense: "In a cubic centimeter of air there are about 2.5 × 10¹⁹ molecules. The beam is very thin.",
        proof: () => solve((n) => n * 1e13 * E - P * 1e-9, 0, value * 3),
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const [what, them, f] = r.pick(MASERS), E = round(6.63e-34 * f * 1e9), p = r.pick([60, 65, 70, 75, 80, 85, 90, 95]), N = r.pick([1, 2, 3, 4, 5, 6, 8]) * 10 ** r.pick([13, 14]), all = N * E * 1e9, value = (all * (2 * p - 100)) / 100;
        if (value < 0.01) return null;
        return {
          question: `The sorting in ${what} is not perfect: ${p} percent of the ${them} in the beam are in the upper state and the rest in the lower one. ${num(N)} come each second, and the wave turns every one of them over, up or down. One photon has ${num(E)} joules. What power does the field gain, in billionths of a watt?`,
          right: { value, why: `${p} percent give a photon and ${100 - p} percent take one. So ${2 * p - 100} percent of ${many(all, "billionth of a watt", "billionths of a watt")} are left: ${num(value)}.` },
          wrong: [
            { value: (all * p) / 100, why: `You counted those that go down, and forgot that the other ${100 - p} percent go up. Each of them swallows a photon.`, mistake: "one-direction", work: [`${num(p / 100)} × ${num(all)} = ${num((all * p) / 100)}`] },
            { value: all, why: "That is what a perfectly sorted beam would give.", mistake: "one-part", work: [`${num(N)} × ${num(E)} = ${num(all * 1e-9)} W`] },
            { value: (all * (100 - p)) / 100, why: "That is what the lower ones take away. The question asks what is left.", mistake: "stopped-early", work: [`${num((100 - p) / 100)} × ${num(all)} = ${num((all * (100 - p)) / 100)}`] },
          ],
          typed: { unit: "billionths of a watt", hint: "The upper ones give a photon each, and the lower ones take one each. What is left?" },
          solution: [`All of them together would be worth ${num(N)} × ${num(E)} = ${num(all * 1e-9)} W, which is ${num(all)} billionths.`, `${p} percent go down and give this energy. ${100 - p} percent go up and take it.`, `So ${p} − ${100 - p} = ${2 * p - 100} percent remain: ${num((2 * p - 100) / 100)} × ${num(all)} = ${many(value, "billionth of a watt", "billionths of a watt")}.`],
          sense: "At 50 percent nothing would be left, however many there are.",
          proof: () => { let photons = 0; for (let i = 0; i < 100; i++) photons += (i < p ? 1 : -1) * (N / 100); return photons * E * 1e9; },
        };
      }
      const [what, nm] = r.pick(LASERS), mW = r.pick([0.5, 1, 2, 3, 4, 5, 10, 20]), E = (6.63e-34 * 3e8) / (nm * 1e-9), value = (mW * 1e-3) / E / 1e15;
      return {
        question: `${what} gives ${many(mW, "thousandth of a watt", "thousandths of a watt")} at a wavelength of ${num(nm)} nm. Each photon comes from one jump down inside the laser. How many jumps does this light take each second, in units of 10¹⁵? (h = 6.63 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s.)`,
        right: { value, why: `One photon has h c/λ = ${num(E)} joules. ${num(mW * 1e-3)} ÷ (${num(E)}) = ${num(value * 1e15)} photons a second, one for each jump.` },
        wrong: [
          { value: value * 1000, why: "You took thousandths of a watt for watts.", mistake: "lost-unit", work: [`${num(mW)} ÷ (${num(E)}) = ${num(value * 1e18)}`] },
          { value: value * 2 * Math.PI, why: "You used ħ in the place of h. The energy of a photon is h times the swings in a second.", mistake: "lost-unit", work: [`1.05 × 10⁻³⁴ × ${num(3e8 / (nm * 1e-9))} = ${num(E / 2 / Math.PI)} joules`] },
          { value: value / 2, why: "Each jump down gives one whole photon. There is no second half.", mistake: "there-and-back", work: [`${num(value * 1e15)} ÷ 2 = ${num(value * 5e14)}`] },
        ],
        typed: { unit: "× 10¹⁵", hint: "First the frequency c/λ, then the energy of one photon, then how many of them make the power." },
        solution: [`The frequency is c/λ = 3 × 10⁸ ÷ (${num(nm * 1e-9)}) = ${num(3e8 / (nm * 1e-9))} a second.`, `One photon has h f = ${num(E)} joules.`, `In each second there are ${num(mW * 1e-3)} joules, so ${num(mW * 1e-3)} ÷ (${num(E)}) = ${num(value * 1e15)} photons.`, `Each of them comes from one jump down. In units of 10¹⁵ that is ${num(value)}.`],
        sense: "A photon of light carries some ten thousand times as much energy as one of the ammonia maser.",
        proof: () => (mW * 1e-3) / ((1239.8 / nm) * 1.602e-19) / 1e15,
      };
    }
    if (r.chance(0.5)) {
      const f = 24, E = 1.59e-23, Q = r.pick([5000, 8000, 10000, 12000, 15000, 20000]), field = r.pick([0.2, 0.25, 0.3, 0.34, 0.4, 0.5]), liters = r.pick([0.05, 0.08, 0.1, 0.15, 0.2, 0.3]), stored = (8.85e-12 * field * field * liters * 1e-3) / 2, loss = (2 * Math.PI * f * 1e9 * stored) / Q, share = r.pick([60, 70, 80, 90, 100]), value = loss / E / 1e13 / (share / 100);
      if (value < 0.3 || value > 300) return null;
      return {
        question: `The field in the box of an ammonia maser holds ${num(stored)} joules. The box has the quality Q = ${num(Q)}, so in each second it loses 2πf/Q times this energy, with f = 24 gigahertz. Of the molecules that come in, all in the upper state, ${share === 100 ? "every one goes" : `${share} percent go`} down, and each leaves 1.59 × 10⁻²³ joules. How many must come in each second to keep the field going, in units of 10¹³?`,
        right: { value, why: `The loss is 6.28 × 24 × 10⁹ ÷ ${num(Q)} × ${num(stored)} = ${num(loss, 4)} W. That is ${num(loss / E, 4)} photons a second${share === 100 ? "" : `, and with ${share} percent it takes ${num(value * 1e13)} molecules`}.` },
        wrong: [
          { value: value / (2 * Math.PI), why: "The 2π is missing. The rule for Q goes with the angle per second.", mistake: "lost-unit", work: [`24 × 10⁹ ÷ ${num(Q)} × ${num(stored)} = ${num(loss / 2 / Math.PI)} W`] },
          ...(share === 100 ? [] : [{ value: (value * share) / 100, why: `That is how many must go down. Only ${share} percent do, so more must come in.`, mistake: "stopped-early", work: [`${num(loss, 4)} ÷ (1.59 × 10⁻²³) = ${num(loss / E, 4)}`] }, { value: value * (share / 100) ** 2, why: `You multiplied by the ${share} percent. If some do nothing, you need more molecules and not fewer.`, mistake: "upside-down", work: [`${num(loss / E, 4)} × ${num(share / 100)} = ${num((loss / E) * (share / 100))}`] }]),
          { value: 2 * value, why: "Each one that goes down leaves a whole photon.", mistake: "there-and-back", work: [`2 × ${num(value * 1e13, 4)} = ${num(2 * value * 1e13, 4)}`] },
        ],
        typed: { unit: "× 10¹³", hint: "In the steady state the beam brings as much as the box loses. How many joules a second is that, and how many photons?" },
        solution: [
          "The field is steady when the gain is as large as the loss.",
          `The box loses 2πf/Q = 6.28 × 24 × 10⁹ ÷ ${num(Q)} = ${num((2 * Math.PI * f * 1e9) / Q, 4)} times its energy in a second: ${num(loss, 4)} joules.`,
          `That is ${num(loss, 4)} ÷ (1.59 × 10⁻²³) = ${num(loss / E, 4)} photons, one for each molecule that goes down.`,
          ...(share === 100 ? [] : [`Only ${share} percent go down. So ${num(loss / E, 4)} ÷ ${num(share / 100)} = ${num(value * 1e13)} must come in.`]),
          `In units of 10¹³ that is ${num(value)}.`,
        ],
        sense: `The box holds only about ${num(stored / E, 2)} photons at a time. It is emptied and filled again ${num((2 * Math.PI * f * 1e9) / Q, 2)} times a second.`,
        proof: () => { const dt = 1e-10, rate = (2 * Math.PI * f * 1e9) / Q, left = stored * Math.exp(-rate * dt * 0.01); return (stored - left) / (dt * 0.01) / E / (share / 100) / 1e13; },
      };
    }
    const n = r.pick([1, 2, 3, 4, 5, 6, 8]), p = r.pick([55, 60, 65, 70, 75, 80, 90]), E = 2.86e-19, N = n * 1e18, value = (N * E * (2 * p - 100)) / 200;
    return {
      question: `A flash of light lifts ${p} percent of the ${num(N)} chromium atoms in a small ruby rod to the upper level. The others stay below. Then one short pulse of light grows between the mirrors. It can grow only as long as there are more atoms above than below. How many joules can it take out at most? (One photon of ruby light has 2.86 × 10⁻¹⁹ joules.)`,
      right: { value, why: `The surplus is ${2 * p - 100} percent. Every photon takes one atom from above and adds one below, so the surplus shrinks by 2. That makes ${num((N * (2 * p - 100)) / 200)} photons, or ${num(value)} J.` },
      wrong: [
        { value: 2 * value, why: "You let the whole surplus go down. But each atom that goes down leaves one place above and fills one below, so the surplus shrinks by two at a time.", mistake: "one-direction", work: [`${num((2 * p - 100) / 100)} × ${num(N)} × 2.86 × 10⁻¹⁹ = ${num(2 * value)} J`] },
        { value: (N * E * p) / 100, why: "You let all the upper atoms go down. When half of all atoms are above, as many photons are swallowed as are given, and the pulse stops growing.", mistake: "one-direction", work: [`${num(p / 100)} × ${num(N)} × 2.86 × 10⁻¹⁹ = ${num((N * E * p) / 100)} J`] },
        { value: N * E, why: "That would be a photon from every atom. Only a part of them is above, and not all of those can go down.", mistake: "one-part", work: [`${num(N)} × 2.86 × 10⁻¹⁹ = ${num(N * E)} J`] },
      ],
      typed: { unit: "J", hint: "The pulse grows until half of the atoms are above. How many have gone down by then?" },
      solution: [
        "Light brings down upper atoms and lifts lower ones with the same chance. So it gains only while more are above than below.",
        `It ends when 50 percent are above. From ${p} percent that is ${p - 50} percent of all atoms.`,
        `That is ${num((p - 50) / 100)} × ${num(N)} = ${num((N * (p - 50)) / 100)} atoms, and as many photons.`,
        `Times 2.86 × 10⁻¹⁹ joules: ${num(value)} J.`,
      ],
      sense: `It does not sound like much. But if it comes in 20 billionths of a second, that is ${num(value / 20e-3, 2)} million watts for this short moment.`,
      proof: () => { let [above, below, out] = [p * 100, (100 - p) * 100, 0]; while (above > below) { above--; below++; out++; } return (out / 1e4) * N * E; },
    };
  },
};

const lightJumps: Idea = {
  id: "light-jumps", name: "Jumps made by light",
  spot: "Light shines on atoms. You are asked for the chance of a jump, how it changes with time, brightness or dipole, or whether the light gains or loses.",
  teach: [
    "Rain falls on a row of buckets. In the first minute a little water comes in, in the second minute as much again. The amount goes evenly with the time and with the strength of the rain. The chance for an atom to jump in ordinary light behaves like this: so much in each second.",
    "That may surprise you, for in a tuned box the chance goes as the square of the time. The difference is this. In the box one pure wave pushes, and all the arrows keep step. Ordinary light is a jumble of frequencies. Each has its own curve, with a height that goes as T² and a width that goes as 1/T. Add up all of them, and T is left.",
    "How large is the chance for each second? It goes as μ², the square of the dipole that links the two states, and as the brightness of the light at the atom's own frequency. All other light does nothing.",
    "And it is the same up and down. So the light loses as many photons as there are atoms going up and gains as many as are going down. Only the difference between the lower and the upper level counts. With both equally full, the light passes as if the gas were not there.",
  ],
  see: {
    demo: { plot: "lasergain" },
    guess: "A beam goes through a material. Set the share of atoms in the upper level to 0, then to 50, then to 80 percent. For which of these does the beam get weaker, stay as it is, or grow? Guess all three.",
    saw: "With 0 percent it leaves with 0.14 of its brightness. With 50 percent nothing changes, for as many photons are given as are taken. With 80 percent it leaves 3.32 times as bright.",
  },
  plan: [
    "Is it one pure wave in tune, or ordinary light? Pure: the chance goes as T². Ordinary: as T.",
    "What scales how? The dipole comes in as its square, the brightness as it is, and only at the atom's own frequency.",
    "Count both directions with the same chance. The light loses (lower − upper) × chance.",
    "Falling without a push is a third process. It goes as the cube of the frequency.",
  ],
  say: {
    ask: "Why does strong light not lift all the atoms of a gas into the upper level?",
    points: ["Light brings upper atoms down with the same chance as it lifts lower ones", "At first almost all are below, so more go up", "When both levels are equally full, as many go down as up", "So with two levels light alone never gets more than half of them up"],
    model: "Light does not only lift atoms. It brings upper atoms down with exactly the same chance. At first nearly all are below, so more go up than come down. But the fuller the upper level gets, the more come down again. When both levels hold the same number, the two streams are equal, and nothing changes any more. So light on two levels never gets more than half of the atoms up. A laser needs a trick, such as a third level.",
  },
  step: "What the formula says",
  before: { lesson: "evaporation-and-reactions", what: "Einstein's balance between light and atoms: up, down, and falling without a push" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.55)) {
        const lower = r.int(1, 30) * 100, upper = r.int(1, 30) * 100, rate = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), value = (lower - upper) * rate, them = r.pick(["atoms", "molecules", "ions in a glass"]);
        if (value === 0) return null;
        return {
          question: `In a tiny sample ${num(lower)} ${them} are in the lower level and ${num(upper)} in the upper one. Light of the right frequency gives each of them a chance of ${num(rate)} to jump in every second. How many photons a second does the light lose just now, on average? Type a minus sign if it gains.`,
          right: { value, why: `${num(lower * rate)} go up and take a photon each. ${num(upper * rate)} come down and give one. The light ${value > 0 ? `loses ${num(value)}` : `gains ${num(-value)}`}.` },
          wrong: [
            { value: lower * rate, why: "You counted only those that go up. The light also brings upper ones down, and each of them gives a photon back.", mistake: "one-direction", work: [`${num(lower)} × ${num(rate)} = ${num(lower * rate)}`] },
            { value: -upper * rate, why: "You counted only those that come down. Those below swallow light at the same time.", mistake: "one-direction", work: [`−${num(upper)} × ${num(rate)} = −${num(upper * rate)}`] },
            { value: (lower + upper) * rate, why: "You added the two streams. One takes photons and the other gives them.", mistake: "one-part", work: [`(${num(lower)} + ${num(upper)}) × ${num(rate)} = ${num((lower + upper) * rate)}`] },
          ],
          typed: { unit: "photons", hint: "The chance is the same up and down. How many go up, and how many come down?" },
          solution: [`Up: ${num(lower)} × ${num(rate)} = ${num(lower * rate)} a second. Each takes a photon.`, `Down: ${num(upper)} × ${num(rate)} = ${num(upper * rate)} a second, for the chance is the same. Each gives a photon.`, `The light loses ${num(lower * rate)} − ${num(upper * rate)} = ${many(value, "photon")} a second.`],
          sense: value > 0 ? "More are below, so the light gets weaker. That is what ordinary matter does." : "More are above, so the light gets stronger. This is what a maser or a laser needs.",
          proof: () => { let taken = 0; for (let i = 0; i < lower; i++) taken += rate; for (let i = 0; i < upper; i++) taken -= rate; return taken; },
        };
      }
      const a = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5]), b = r.pick([0.1, 0.2, 0.5, 2, 3, 4, 5, 10]), value = a * a * b;
      return {
        question: `Light shines on two kinds of atoms. For the second kind the dipole that links the two levels is ${num(a)} times as large, and the light at its own frequency is ${num(b)} times as bright. How many times as large is its chance to jump in each second?`,
        right: { value, why: `The chance goes as μ² and as the brightness: ${num(a)}² × ${num(b)} = ${num(value)}.` },
        wrong: [
          { value: a * b, why: "You used the dipole itself. The amplitude goes as the dipole, and the chance as its square.", mistake: "wrong-power", work: [`${num(a)} × ${num(b)} = ${num(a * b)}`] },
          { value: a * a * b * b, why: "You squared the brightness too. It is already a square: the brightness goes as the square of the field.", mistake: "wrong-power", work: [`${num(a)}² × ${num(b)}² = ${num(a * a * b * b)}`] },
          { value: a * a, why: "You left out the brightness. Twice the light gives twice as many jumps.", mistake: "one-part", work: [`${num(a)}² = ${num(a * a)}`] },
        ],
        typed: { unit: "times", hint: "chance per second = a fixed number × μ² × I(ω₀). Which of the two comes in as a square?" },
        solution: ["The chance for each second is 4π²k μ² I(ω₀)/(ħ²c).", `μ is ${num(a)} times as large, so μ² is ${num(a * a)} times as large.`, `The brightness gives another factor of ${num(b)}. Together ${num(a * a)} × ${num(b)} = ${num(value)}.`],
        sense: "The field pushes at the dipole and makes an amplitude. The chance is the square of that amplitude, and so the dipole and the field both come in as squares.",
        proof: () => { const step = 1e-4; return (step * a * Math.sqrt(b)) ** 2 / step ** 2; },
      };
    }
    if (level === 2) {
      if (r.chance(0.55)) {
        const pure = r.chance(0.5), t1 = r.pick([1, 2, 3, 4, 5, 10]), k = r.pick([2, 3, 4, 5]), P = r.pick([0.01, 0.02, 0.03, 0.04, 0.05, 0.08, 0.1, 0.15, 0.2]), value = pure ? P * k * k : P * k;
        return {
          question: `${pure ? "Atoms fly through a box with one pure wave, perfectly in tune." : "Ordinary light, a jumble of all frequencies, shines on atoms."} After ${t1} ${t1 === 1 ? "millionth" : "millionths"} of a second ${num(P)} percent of them have jumped. What percentage has jumped after ${t1 * k} millionths of a second? The chances are still small.`,
          right: { value, why: pure ? `One wave in tune: the arrows add, so the amplitude is ${k} times as long and the chance ${k * k} times as large.` : `In a jumble the chances add, and so the chance goes evenly with the time: ${k} times as large.` },
          wrong: [
            { value: pure ? P * k : P * k * k, why: pure ? "That is the rule for ordinary light. In a pure wave all the pushes keep step, so the amplitude grows evenly and the chance as its square." : "That is the rule for one pure wave in tune. Here ever fewer frequencies stay in tune as time goes on, and one factor of time is lost.", mistake: "mixed-adding", work: [`${num(P)} × ${pure ? k : k * k} = ${num(pure ? P * k : P * k * k)}`] },
            { value: P, why: "The light goes on shining, so more and more of them jump.", mistake: "one-part", work: ["The light is the same, so the share is too."] },
            { value: P * Math.sqrt(k), why: "Neither the amplitude nor the chance goes as the root of the time here.", mistake: "wrong-power", work: [`${num(P)} × √${k} = ${num(P * Math.sqrt(k))}`] },
          ],
          typed: { unit: "%", hint: "Ask first: do the pushes keep step with each other? Then the arrows add. If not, the chances add." },
          solution: pure ? ["One pure wave in tune pushes in the same direction all the time.", `So the amplitude grows evenly. In ${k} times the time it is ${k} times as long.`, `The chance is its square: ${k * k} × ${num(P)} = ${num(value)} percent.`] : ["Each frequency by itself gives a peak with a height that goes as T² and a width that goes as 1/T.", "The frequencies do not keep step with each other, so their chances add. Together they are the area, T² × 1/T = T.", `In ${k} times the time the chance is ${k} times as large: ${k} × ${num(P)} = ${num(value)} percent.`],
          sense: pure ? "This cannot go on for long. When the chance is no longer small, the sine squared takes over." : "So many jumps in each second: that is what every detector for light counts.",
          proof: () => {
            if (pure) return (P * down(0.001 * k)) / down(0.001);
            const under = (T: number) => { let sum = 0; for (let w = -4000; w <= 4000; w++) { const u = (w * 0.05 * T) / 2; sum += T * T * (u === 0 ? 1 : (Math.sin(u) / u) ** 2); } return sum; };
            return (P * under(k)) / under(1);
          },
        };
      }
      const mu = r.pick([0.5, 0.8, 1, 1.5, 2, 2.5, 3]), I = r.pick([0.5, 1, 1.5, 2, 2.5, 4, 5, 8, 10]), value = 1.07e71 * (mu * 1e-29) ** 2 * I * 1e-13, light = I <= 4 ? r.pick(["Sunlight", "The light of a strong lamp"]) : r.pick(["Focused sunlight", "The light of a welding arc"]);
      if (value < 0.05) return null;
      return {
        question: `${light} falls on an atom. At the atom's own frequency its brightness, for each unit of ω, is I(ω₀) = ${num(I)} × 10⁻¹³ in standard units. The dipole that links the two levels lies along the field and is μ = ${num(mu)} × 10⁻²⁹ coulomb meters. How many times a second does this light make the atom jump, on average? Use chance per second = 1.07 × 10⁷¹ × μ² × I(ω₀).`,
        right: { value, why: `μ² = ${num(mu * mu)} × 10⁻⁵⁸. Times ${num(I)} × 10⁻¹³ and 1.07 × 10⁷¹ that is ${num(value)} a second.` },
        wrong: [
          { value: 1.07 * mu * I, why: "You forgot to square the dipole.", mistake: "wrong-power", work: [`1.07 × ${num(mu)} × ${num(I)} = ${num(1.07 * mu * I)}`] },
          { value: value * 10, why: "One power of ten got lost: 71 − 58 − 13 = 0.", mistake: "lost-unit", work: ["71 − 57 − 13 = 1"] },
          { value: value / I, why: "You left out the brightness of the light.", mistake: "one-part", work: [`1.07 × ${num(mu * mu)} = ${num(1.07 * mu * mu)}`] },
          { value: 1 / value, why: "That is the average time from one jump to the next, in seconds.", mistake: "upside-down", work: [`1 ÷ ${num(value)} = ${num(1 / value)}`] },
        ],
        typed: { unit: "a second", hint: "Square μ first, the number and the power of ten. Then add up the powers of ten." },
        solution: [`μ² = ${num(mu)}² × 10⁻⁵⁸ = ${num(mu * mu)} × 10⁻⁵⁸.`, `The powers of ten: 71 − 58 − 13 = 0. They cancel.`, `What is left is 1.07 × ${num(mu * mu)} × ${num(I)} = ${num(value)} jumps a second.`],
        sense: "An atom usually falls by itself within a millionth of a second, much sooner than such light makes it jump. So in this light nearly all atoms are in the lower level nearly all the time.",
        proof: () => { const k = 8.988e9, field = Math.sqrt((8 * Math.PI * k * I * 1e-13) / 2.998e8), T = 1, height = ((mu * 1e-29 * field * T) / (2 * HBAR)) ** 2; let sum = 0; for (let i = -20000; i <= 20000; i++) { const w = i * 0.02, u = (w * T) / 2; sum += height * (i === 0 ? 1 : (Math.sin(u) / u) ** 2) * 0.02; } return sum / T; },
      };
    }
    if (r.chance(0.5)) {
      const rate = r.pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 1, 2]), t = r.pick([0.2, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5]), x = rate * t, value = 50 * (1 - Math.exp(-2 * x));
      if (x < 0.15 || x > 1.6) return null;
      return {
        question: `All atoms of a thin gas are in the lower of two levels. Then ordinary light is switched on. It gives each atom a chance of ${num(rate)} in every millionth of a second to jump, up or down. You may leave out that some also fall by themselves. What percentage is in the upper level after ${num(t)} ${t === 1 ? "millionth" : "millionths"} of a second?`,
        right: { value, why: `The difference between the levels shrinks as e^(−2 × ${num(x)}) = ${num(Math.exp(-2 * x))}. So the upper level holds (1 − ${num(Math.exp(-2 * x))}) ÷ 2 = ${num(value / 100)}.` },
        wrong: [
          { value: 100 * (1 - Math.exp(-x)), why: "You let atoms only go up. The same light brings those above down again.", mistake: "one-direction", work: [`1 − e^(−${num(x)}) = ${num(1 - Math.exp(-x))}`] },
          ...(x < 0.9 ? [{ value: 100 * x, why: "You let the share grow evenly. That is right only at the start, when nearly all are still below.", mistake: "grows-on", work: [`${num(rate)} × ${num(t)} = ${num(x)}`] }] : []),
          { value: 100 * (1 - Math.exp(-2 * x)), why: "That would go to 100 percent. But when both levels are equally full, as many come down as go up. The end is one half.", mistake: "one-part", work: [`1 − e^(−${num(2 * x)}) = ${num(1 - Math.exp(-2 * x))}`] },
        ],
        typed: { unit: "%", hint: "Follow the difference between lower and upper. Each jump changes it by 2. So it shrinks at twice the rate of the jumps." },
        solution: [
          `Let n be the difference, lower share less upper share. At the start it is 1.`,
          `In a short time the stream up is rate × lower and the stream down is rate × upper. So n changes by −2 × rate × n for each unit of time.`,
          `What shrinks in proportion to itself goes as e^(−2 × rate × t) = e^(−${num(2 * x)}) = ${num(Math.exp(-2 * x))}.`,
          `Lower and upper together make 1, so the upper share is (1 − ${num(Math.exp(-2 * x))}) ÷ 2 = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: "However strong the light is, it never gets more than 50 percent up. For a laser one needs a third level or another trick.",
        proof: () => { let up = 0; const dt = t / 4000; for (let i = 0; i < 4000; i++) { const half = up + (rate * (1 - 2 * up) * dt) / 2; up += rate * (1 - 2 * half) * dt; } return 100 * up; },
      };
    }
    const f = r.pick([48, 100, 500, 1000, 3000, 30000, 100000, 300000, 450000, 509000, 600000, 700000]), m = r.pick([1, 2, 3, 4, 5]), ratio = f / 24, days = 30, value = (days * 86400) / ratio ** 3 / (m * m);
    const scale = value > 86400 ? [1 / 86400, "days"] as const : value > 1 ? [1, "seconds"] as const : value > 1e-3 ? [1e3, "thousandths of a second"] as const : value > 1e-6 ? [1e6, "millionths of a second"] as const : [1e9, "billionths of a second"] as const;
    return {
      question: `Without any light on it an upper ammonia molecule (24 gigahertz) falls by itself after about 30 days on average. Another molecule or atom has a line at ${num(f)} gigahertz, and its dipole is ${m === 1 ? "as large as that of ammonia" : `${m} times as large`}. After what time does it fall by itself, on average, in ${scale[1]}? (The chance in each second goes as f³ and as μ².)`,
      right: { value: value * scale[0], why: `The chance is (${num(f)} ÷ 24)³${m === 1 ? "" : ` × ${m}²`} = ${num(ratio ** 3 * m * m)} times as large. So the time is ${num(days * 86400)} s divided by that.` },
      wrong: [
        { value: ((days * 86400) / ratio ** 2 / (m * m)) * scale[0], why: "You used the square of the frequency. It goes as the cube.", mistake: "wrong-power", work: [`(${num(f)} ÷ 24)² = ${num(ratio ** 2)}`] },
        ...(m === 1 ? [] : [{ value: ((days * 86400) / ratio ** 3 / m) * scale[0], why: "You used the dipole itself. The chance goes as its square.", mistake: "wrong-power", work: [`${num(ratio ** 3, 4)} × ${m} = ${num(ratio ** 3 * m, 4)}`] }, { value: ((days * 86400) / ratio ** 3) * scale[0], why: "You left out the dipole.", mistake: "one-part", work: [`${num(days * 86400)} ÷ (${num(ratio ** 3, 4)}) = ${num((days * 86400) / ratio ** 3)} s`] }]),
        { value: ((days * 86400) / ratio / (m * m)) * scale[0], why: "You let the chance go evenly with the frequency. It goes as the cube.", mistake: "wrong-power", work: [`${num(f)} ÷ 24 = ${num(ratio)}`] },
        { value: value * scale[0] * ratio ** 3, why: "You left out the frequency.", mistake: "one-part", work: [m === 1 ? `30 days are ${num(days * 86400)} s` : `${num(days * 86400)} ÷ ${m * m} = ${num((days * 86400) / m / m)} s`] },
      ],
      typed: { unit: scale[1], hint: "How many times as large is the chance in each second? The time is as many times shorter." },
      solution: [`The frequency is ${num(f)} ÷ 24 = ${num(ratio)} times as high. The cube of that is ${num(ratio ** 3)}.`, m === 1 ? "The dipole is the same, so it changes nothing." : `The dipole gives another factor ${m}² = ${m * m}.`, `So the chance in each second is ${num(ratio ** 3 * m * m)} times as large, and the time is as many times shorter.`, `30 days are ${many(days * 86400, "second")}. Divided by that it is ${many(value, "second")}${scale[0] === 1 ? "" : `, or ${num(value * scale[0])} ${scale[1]}`}.`],
      sense: f > 200000 ? "This is visible light or close to it. Such short lives are usual there, and they make it hard to build a laser for short waves." : f > 1000 ? "This lies between microwaves and visible light, and so does the time." : "At low frequencies falling by itself hardly matters. That is why a maser adds so little noise.",
      proof: () => { const once = (hz: number, dip: number) => (4 * 8.988e9 * (2 * Math.PI * hz) ** 3 * dip * dip) / (3 * HBAR * 2.998e8 ** 3); return ((days * 86400 * once(24e9, 4.9e-30)) / once(f * 1e9, 4.9e-30 * m)) * scale[0]; },
    };
  },
};

const inStep: Idea = {
  id: "in-step", name: "Everything lives from keeping step", concept: true,
  spot: "You are asked why the box must be tuned, what a wave does to molecules, or what makes a maser or a laser different from a lamp.",
  teach: [
    "Push a heavy church bell with one finger. One push does nothing. But push each time just as it comes back to you, and after a few minutes it rings. Push at the wrong rhythm, and your later pushes take away what the first ones gave.",
    "The wave in the box pushes a molecule in this way. The arrow of state I runs ahead of the arrow of state II, 24 billion rounds a second. If the wave swings with the same rhythm, every push helps, and a tiny field brings the molecule down. A steady field, or one with another rhythm, pushes now this way and now that way, and in the end nothing has happened.",
    "It works in the other direction too. The wave that brings a molecule down gets its photon, and that photon joins the wave in step with it. So the wave grows and stays pure. This is stimulated emission. A lamp is a crowd in which everybody shouts at a random moment. A laser is a choir.",
    "But keeping step does not decide which way the energy goes. The same wave lifts lower molecules just as well. For growth there must be more above than below.",
  ],
  see: {
    demo: { plot: "pushpower" },
    guess: "The push and the speed of a swing are drawn here, and the power that goes over. With 0° they keep step. How much power is left at 60°? And at 90°, where the push is just as strong as before? Guess, then move the slider.",
    saw: "At 60° half of the power is left, and at 90° nothing. The push is as strong as ever, but half of the time it helps and half of the time it hinders. What counts is keeping step.",
  },
  plan: [
    "Do the pushes keep step with the molecule? Only then do they add up.",
    "In step: arrows add, and the effect grows quickly. Out of step: it cancels, or only chances add.",
    "Which molecules are there? Upper ones give photons, lower ones take them.",
    "Do not mix up being strong with being in step. A weak wave in tune does more than a strong one out of tune.",
  ],
  say: {
    ask: "What does a laser have that an ordinary lamp does not have?",
    points: ["The atoms are brought down by the wave that is already there", "So each new photon joins in step with it", "More atoms must be above than below, or the wave would be swallowed", "It is not the power: many lasers are weaker than a lamp"],
    model: "In a lamp each atom gives its light by itself, at a moment of its own. The waves are out of step and go every way. In a laser there are more atoms above than below, and the light that is already there brings them down. So each new bit of light keeps step with the wave and goes the same way. That makes one long, pure wave of nearly one color. It need not be strong at all.",
  },
  step: "A link that swings",
  before: { lesson: "resonance", what: "why small pushes at the right rhythm make a large swing" },
  make: fromCases({
    1: [
      (r) => {
        const [thing, f] = r.pick([["ammonia molecules", "24 gigahertz"], ["cesium atoms", "9.19 gigahertz"], ["hydrogen atoms", "1.42 gigahertz"], ["rubidium atoms", "6.83 gigahertz"]] as const);
        return {
          question: `The ${thing} in a maser have a rhythm of ${f}. The box swings clearly faster than that. What happens to the ${thing} that fly through it in the upper state?`,
          right: ["Almost all come out in the upper state, with their energy", "The pushes do not keep step. What the first ones bring over, the later ones take back."],
          wrong: [["They go down all the sooner, because the box swings faster", "Faster means out of step here. Nothing adds up.", "more-is-better"], ["They cannot get into the box", "They fly in as before. The tuning decides only what happens to their state.", "jobs-mixed"]],
          solution: [`The arrow of the upper state runs ahead of the other one with ${f}.`, "If the link swings with another rhythm, its pushes point now this way and now that way.", "After each round they cancel. So nearly nothing goes down, and the energy flies out of the box again."],
          sense: "A child on a swing gets nowhere if you push at random moments.",
          because: "Draw the little arrows tip to tail. They form a circle that closes again and again, and never gets far from its start.",
        };
      },
      (r) => {
        const V = r.pick(["strong", "very strong", "weak"]), who = r.pick(PEOPLE);
        return {
          question: `${who} puts a ${V} steady field into the box in the place of the swinging one. Will it bring sorted ammonia molecules from the upper to the lower state?`,
          right: ["No, because its pushes cancel after each round", "The two arrows drift apart 24 billion times a second. A steady push helps for half a round and hinders for the other half."],
          wrong: [["Yes, and best of all, because it pushes all the time", "Pushing all the time is not pushing in step. In each round the second half takes back what the first half gave.", "more-is-better"], ["Yes, because a field moves the levels", "It moves them, and even farther apart. But a molecule stays in its level.", "energy-is-push"]],
          solution: ["In the states I and II the field is the link between them.", "The arrow of I runs ahead of that of II, once around 24 billion times a second. A steady link pushes in all these directions in turn.", "So the pushes cancel after each round. Only a link that swings in the same rhythm keeps step."],
          sense: "It is like leaning on a swing with a steady hand. It hangs a little to one side, and it does not swing.",
          because: "In a steady field a molecule in a level with a definite energy stays in it, for nothing measurable changes in such a state.",
        };
      },
      (r) => {
        const color = r.pick(["red", "green", "blue", "infrared"]), power = r.pick(["one thousandth", "five thousandths", "two thousandths"]);
        return {
          question: `A laser with ${color} light has only ${power} of a watt. A light bulb gives a few watts of light. What does the laser have that the bulb does not?`,
          right: ["Waves in step, of nearly one color, that go one way", "So its light can be focused to a tiny spot or sent far, though there is much less of it."],
          wrong: [["More power, or it would not be so dangerous for the eye", "It has far less. It is dangerous because all of it lands on one tiny spot of the eye.", "more-is-better"], ["Faster light, so that its beam reaches farther", "All light goes equally fast in empty space, whatever it comes from.", "more-is-better"]],
          solution: [`Compare the power: ${power} of a watt against a few watts. The bulb wins.`, "In the bulb each atom sends its light at a moment of its own, in every direction and in all colors.", "In the laser the wave that is there brings the atoms down. So the new light joins in step, in the same direction and with the same color."],
          sense: "A crowd is louder than a choir, but it does not sing.",
          because: "Let the light of a laser go through two slits that lie far apart, and you still see sharp stripes. With the bulb you see none.",
        };
      },
      (r) => {
        const what = r.pick(["A microwave of the right frequency", "A weak wave from outside, perfectly in tune,"]);
        return {
          question: `${what} passes an ammonia molecule in the upper state and brings it down. What happens to the wave?`,
          right: ["It gets one more photon, which swings in step with the rest", "The energy of the fall goes into the very wave that caused it."],
          wrong: [["It loses a photon, because it had to push the molecule", "A push that brings something down does not cost the whole energy. The molecule gives its energy to the wave.", "one-direction"], ["It stays the same, and the molecule sends out a wave of its own", "That would be falling by itself. Here the wave causes the fall, and the photon joins it.", "one-part"]],
          solution: ["The molecule goes from E₀ + A to E₀ − A, so the energy 2A is set free.", "The wave is what links the two states. So the energy goes into this wave.", "It has one photon more, with the same rhythm and in step."],
          sense: "That is where the name comes from: amplification by stimulated emission.",
          because: "Energy has to stay the same in total. The molecule has lost 2A, and the field in the box is the only thing it is linked to.",
        };
      },
    ],
    2: [
      (r) => {
        const many = r.pick(["ten times", "a hundred times", "five times"]);
        return {
          question: `The box is badly out of tune. Somebody makes its field ${many} as strong. It is still far too weak to flip a molecule before the box and the molecule get out of step. Does that help?`,
          right: ["Hardly, the pushes still cancel after each round", "Now all of them are larger. But a circle made of longer arrows is just a larger circle, and it still closes."],
          wrong: [["Yes, a stronger field makes up for the wrong tuning", "The molecule goes a little farther out and comes back just as surely. What is missing is the step, not the strength.", "more-is-better"], ["Yes, because then the photons have more energy", "A stronger field has more photons, not larger ones. The energy of each one belongs to the frequency.", "more-is-better"]],
          solution: ["Each push is a small arrow, and out of tune each one is turned against the one before.", "The chain closes into a circle after the time 1 ÷ error.", "A stronger field makes the circle larger, but as long as it is small, nearly nothing goes down. Tuning the box makes the chain straight."],
          sense: "In numbers: the most that ever goes down is K²/(K² + D²). With D much larger than K that stays small.",
          because: "Compare the two ways to spend effort: one percent of the field in perfect tune brings every molecule down if you wait long enough, and any weak field out of tune never does.",
        };
      },
      (r) => {
        const n = r.pick([100, 1000, 10000]);
        return {
          question: `${num(n)} sorted molecules go down in a tuned box, one after the other. In another vessel ${num(n)} molecules fall by themselves, with no wave there. Compare the two waves that come out.`,
          right: ["In the box they make one pure wave, and in the vessel a jumble", "In the box each photon joins the wave that brought it. By themselves they fall at random moments and in all directions."],
          wrong: [["Both are the same, for the same energy is set free", "The energy is the same. But the order is different, and with it the strength and the purity of the wave.", "one-part"], ["The vessel gives the stronger wave, because nothing forces the molecules", "Without a common wave the arrows point every way, and they mostly cancel.", "mixed-adding"]],
          solution: ["In both cases each molecule gives one photon of the same size.", "In the box the photons join a wave that is already there, in step. The arrows add.", "In the vessel each one begins at its own moment. The arrows point every way, so only the chances add."],
          sense: `For the brightness straight ahead it is a difference like ${num(n)} squared against ${num(n)}.`,
          because: "Send the two waves into a sharp radio receiver: the first gives one clear tone, and the second only hiss.",
        };
      },
      (r) => {
        const where = r.pick(["a radio telescope", "the receiver for a space probe", "a sensitive microwave receiver"]);
        return {
          question: `A maser works as an amplifier for ${where}. The beam is a little too thin to keep a field going by itself. Why does it add so little noise?`,
          right: ["Because hardly any of the molecules fall by themselves", "Noise would come from photons out of step. At such low frequencies those are rare, and nearly all photons are brought by the wave itself."],
          wrong: [["Because it is so strong that the noise does not matter", "It is weak. A maser gives billionths of a watt.", "more-is-better"], ["Because the rods filter the noise out of the beam", "The rods sort molecules. They do nothing to the wave.", "jobs-mixed"]],
          solution: ["A weak wave comes in and brings upper molecules down. Each adds a photon in step.", "Noise comes from molecules that fall by themselves, at random moments.", "That goes as the cube of the frequency. At 24 gigahertz it takes a month or more, and a molecule is in the box for a fraction of a thousandth of a second."],
          sense: "With such a quiet ear the faint glow of the early universe was found.",
          because: "Block the incoming wave, and nearly nothing comes out of the box. So what comes out with the wave is nearly all wave.",
        };
      },
      (r) => {
        const [what, few] = r.pick([["ammonia gas at room temperature", "2 in 1,000"], ["ammonia gas at 400 kelvins", "3 in 2,000"], ["ammonia gas that was cooled to 200 kelvins", "3 in 1,000"]] as const);
        return {
          question: `A microwave with exactly the rhythm of ammonia goes through ${what}, unsorted. Everything keeps step perfectly. Why does the wave get weaker and not stronger?`,
          right: ["Because a few more molecules are below than above", "Those below swallow more than the others give. Being in step decides that something happens. Which way it goes in total is decided by the numbers."],
          wrong: [["Because the gas is not in tune with the wave", "It is in tune, and that is just why it swallows. Out of tune the wave would pass.", "jobs-mixed"], ["Because in a gas all molecules are in the lower state", "Nearly half are above. But a little less than half, and this small difference counts.", "heat-chooses"]],
          solution: ["The wave brings down upper molecules and lifts lower ones, with the same chance.", `Heat always leaves a few more below. Here the surplus is about ${few}.`, "So a few more photons are taken than given, and the wave gets weaker."],
          sense: "The first ammonia clock used just this. It looked for the rhythm at which the gas swallows the most.",
          because: "If the gas made the wave stronger, energy would flow by itself out of heat of one temperature into a pure wave, and that never happens.",
        };
      },
      (r) => {
        const n = r.pick(["ten", "five", "twenty"]);
        return {
          question: `A molecule passes through ${n} short tuned boxes in a row. In each one the field is so weak that alone it would bring down one molecule in 10,000. All fields swing in step with each other and with the molecule. What about the chance at the end?`,
          right: [`It is ${n === "ten" ? 100 : n === "five" ? 25 : 400} in 10,000, much more than ${n} times as much`, "The arrows add, so the amplitude is as many times as long, and the chance is its square."],
          wrong: [[`It is ${n === "ten" ? 10 : n === "five" ? 5 : 20} in 10,000, ${n} times as much as in one box`, "That is so if the pushes do not keep step. Here they do, so first the arrows add.", "mixed-adding"], ["It is still 1 in 10,000, because each box begins anew", "The molecule remembers. Its two arrows run on between the boxes, and the next push adds to what is there.", "one-part"]],
          solution: ["One box makes an arrow of length 0.01 in the lower state, for 0.01² is 1 in 10,000.", `The fields keep step with the molecule, so all ${n} arrows point the same way: together ${n === "ten" ? "0.1" : n === "five" ? "0.05" : "0.2"}.`, `Squared that is ${n === "ten" ? "0.01, or 100" : n === "five" ? "0.0025, or 25" : "0.04, or 400"} in 10,000.`],
          sense: "Clocks use this: two short boxes far apart, and the long flight between them makes the peak sharp.",
          because: "It is the same as one box with the total time, and there the chance goes as the square of the time as long as it is small.",
        };
      },
    ],
    3: [
      (r) => {
        const [far, gain] = r.pick([["one meter", "ten"], ["two meters", "twenty"], ["half a meter", "five"]] as const);
        return {
          question: `A clock has two short tuned boxes ${far} apart, with nothing between them. Each brings the atom halfway to the other state. The time between the boxes is ${gain} times as long as the time in one box. Why is this better than one box?`,
          right: ["A small error in rhythm grows in the time between them", "Between the boxes the atom and the wave go on side by side, and the second box compares the two. After a long time even a small error shows."],
          wrong: [["Two boxes push twice as hard as one", "Two half flips are no more than one whole flip in one box. What is new is the time in between.", "more-is-better"], ["Between the boxes the atom can rest from the first push", "It does not rest. Its two arrows drift apart at its own rhythm, and just that is measured.", "one-part"]],
          solution: ["The first box makes an even mixture of the two states.", "On the way to the second box the two arrows drift apart at the rhythm of the atom, and the wave swings at its own.", "If the two rhythms are the same, the second box completes the flip. If they differ, it comes at the wrong angle.", "The longer the way, the smaller the difference that shows. The width of the peak is about 1 divided by the time in between."],
          sense: "Norman Ramsey found this in 1949. Fountain clocks do it with one box that the atoms pass twice.",
          because: "The angle by which the two rhythms get out of step is the difference times the time, and the time between the boxes is by far the longest.",
        };
      },
      (r) => {
        const half = r.pick(["exactly half of the stay", "exactly the first half of the time"]);
        return {
          question: `In a tuned box the field brings a molecule down in the time T. But now, after ${half}, the field is switched so that from then on it swings just the other way around: plus becomes minus. In which state does the molecule come out?`,
          right: ["In the upper state, because the second half undoes the first", "The second half pushes with the opposite sign. So it takes back just what the first half gave."],
          wrong: [["In the lower state, because the field was there for the whole time T", "Time and strength are right, but the step is not. The second half works against the first.", "one-part"], ["Half and half, because only the first half counts", "The second half counts as well. It takes back what the first half gave.", "one-part"]],
          solution: ["After the first half the molecule is halfway: the two arrows are equally long.", "Turning the field around changes the sign of the link. So all further pushes point the other way.", "They bring the molecule back by as much as it had gone. At the end it is up again."],
          sense: "Push a swing for a while and then always at the wrong moment, and you bring it to a stop.",
          because: "The law of change with the opposite sign of the link is the same law running backward in time, so the molecule retraces its way.",
        };
      },
      (r) => {
        const [small, large] = r.pick([["a small round ball", "a large round ball"], ["a tight round cloud", "a wide round cloud"]] as const);
        return {
          question: `In an atom the electron is spread out like ${small} in one state and like ${large} in another. A light wave of exactly the right frequency shines on it, long and strong. Still practically no jump is seen. Why?`,
          right: ["The link between these two states is zero", "What the field does on one side of the middle, it undoes on the other. Being in step does not help if there is no push. We call such a jump forbidden."],
          wrong: [["The light is too weak, and with more of it the jump would come", "Any number times zero is zero. More light does not help as long as the link is zero.", "more-is-better"], ["The frequency cannot be right after all", "It is right. But a rhythm alone is not enough. The field must also have a handle on the atom.", "jobs-mixed"]],
          solution: ["The link collects a bit from every place: amplitude in one state, times amplitude in the other, times the energy that the field gives there.", "On one side of the middle this energy is above zero, and on the other side it is just as far below.", "Two round balls count both sides the same. So every bit is canceled by one from the opposite side, and the link is zero."],
          sense: "Such jumps still happen in weaker ways, thousands or millions of times more slowly.",
          because: "Look at the lines that a gas swallows. The one that would belong to this step is missing or very faint, though both levels exist.",
        };
      },
      (r) => {
        const [kind, trick] = r.pick([["a ruby", "a bright flash lifts atoms to a third level, from which they drop quickly to the middle one and pile up there"], ["a laser crystal", "a lamp lifts atoms to a third level, from which they drop quickly to the middle one and pile up there"]] as const);
        return {
          question: `You cannot sort the atoms in ${kind} with rods. Instead ${trick}. Why is the light not aimed directly at the level where they are wanted?`,
          right: ["Because the light would bring them down as well", "Light on two levels works both ways, so it never gets more than half of the atoms above. With the third level the way up and the way down are different, and the middle level can hold more than the lowest."],
          wrong: [["Because the light is not strong enough for that", "Even the strongest light only makes the two levels equal. Strength is not what is missing.", "more-is-better"], ["Because the light would then be out of step", "Lifting atoms needs no order. The trouble is that the same light brings them down again.", "mixed-adding"]],
          solution: ["For growth there must be more atoms above than below.", "Light between two levels lifts and brings down with the same chance. At half and half it stops gaining.", "From the third level the atoms drop by themselves to the middle one, and the light cannot bring them down from there.", "So they pile up until there are more in the middle than at the bottom."],
          sense: "It is like filling a basin with a pump over a wall: the water cannot run back the way it came.",
          because: "Follow the numbers with equal chances up and down: from 100 below and 0 above the difference shrinks 100, 50, 25 and so on, and never changes its sign.",
        };
      },
      (r) => {
        const mirror = r.pick(["two mirrors", "two parallel mirrors"]);
        return {
          question: `In a rod more atoms are above than below. Without mirrors it only glows. With ${mirror} at the ends it gives a sharp beam. What do the mirrors do?`,
          right: ["They send the light through the atoms again and again", "A wave that fits grows on every trip. Only light that runs along the rod comes back. So one direction and one rhythm win."],
          wrong: [["They lift the atoms to the upper level", "A lamp or a current does that. The mirrors only bring light back.", "jobs-mixed"], ["They add energy to the light, because every mirror makes light stronger", "A mirror gives no energy. It only sends the light back, and always loses a little.", "jobs-mixed"]],
          solution: ["Any light that passes brings down upper atoms and gets stronger, but on one short trip only a little.", "The mirrors send it back and forth. So a wave along the axis passes the atoms many times.", "Waves in other directions leave at once. A wave whose rhythm does not fit between the mirrors gets out of step with itself.", "What is left is one pure wave in one direction."],
          sense: "They do for light what the metal box does for microwaves.",
          because: "Tilt one of the mirrors by a hair and the beam goes out, though the lamp and the atoms are the same as before.",
        };
      },
    ],
  }),
};

export const coach: LessonCoach = {
  lesson: "maser",
  mistakes,
  ideas: [heatFill, fieldLevels, sorting, flipTime, inStep, tuning, power, lightJumps],
  questions: {
    // Out of 1,000 molecules, how many more are in the lower state?
    "61pv4i": {
      idea: "heat-fill", level: 1,
      solution: [
        "Compare the gap with the heat: 0.0001 eV against 0.026 eV. The gap is much smaller, so the short rule holds.",
        "The surplus is the share gap ÷ (2 k T). Below the line stands 2 × 0.026 = 0.052.",
        "0.0001 ÷ 0.052 = 0.00192.",
        "Out of 1,000 molecules that is 1.9, about 2.",
      ],
      sense: "So about 501 are below and 499 above. The two levels are almost equally full, as we expect when the heat is so much larger than the gap.",
      typed: [
        { value: 3.846, why: "You divided by k T alone. That compares the surplus with one level. All 1,000 sit in two levels, so it is half of that.", mistake: "one-part", work: ["0.0001 ÷ 0.026 = 0.0038", "× 1,000 = 3.8"] },
        { value: 1000, why: "All of them would be below only if there were hardly any heat. Here the heat is 260 times as large as the gap.", mistake: "heat-chooses", work: ["The lower state has less energy, so all of them are there."] },
        { value: 0.001923, why: "That is the surplus as a share of all. The question asks for the number out of 1,000.", mistake: "stopped-early", work: ["0.0001 ÷ 0.052 = 0.0019"] },
        { value: 501, why: "That is how many are in the lower state. The question asks how many more there are than above.", mistake: "stopped-early", work: ["500 + 1 = 501"] },
      ],
    },
    // The link A is 5 units and με is 12 units. How far above E₀ is the upper level?
    u6gwum: {
      idea: "field-levels", level: 1,
      solution: [
        "In a field the levels lie at E₀ ± √(A² + μ²ε²).",
        "The squares are 5² = 25 and 12² = 144. Together 169.",
        "The root of 169 is 13. So the upper level lies 13 units above E₀, and the lower one 13 below.",
      ],
      sense: "13 is more than 12 and less than 5 + 12, as the long side of a right triangle has to be.",
      typed: [
        { value: 17, why: "You added the leak and the field plainly. They act like the two short sides of a right triangle.", mistake: "added-plainly", work: ["5 + 12 = 17"] },
        { value: 26, why: "That is from the lower to the upper level. The question starts from E₀, in the middle.", mistake: "half-the-gap", work: ["2 × 13 = 26"] },
        { value: 169, why: "That is the square. Take the root.", mistake: "stopped-early", work: ["25 + 144 = 169"] },
        { value: 12, why: "That is what the field alone would do. The leak plays a part too.", mistake: "one-part", work: ["The field moves it by 12."] },
      ],
    },
    // Ammonia between two flat plates with a perfectly even field. Why does the beam not split?
    oni7z6: {
      idea: "sorting", level: 1,
      solution: [
        "In the field the two states have different energies. State I has more and state II less than without a field.",
        "But a push does not come from the energy itself. It comes from the change of the energy from one place to the next.",
        "Between the plates the field is the same everywhere, so each state has the same energy everywhere.",
        "No slope, no push. The beam goes straight on.",
      ],
      sense: "With rods or a sharp edge the field is uneven, and there the beam does split.",
      options: [{ mistake: "neutral-no-push", work: ["Plus and minus are equal, so the field has nothing to push at."] }, { mistake: "energy-is-push", work: ["They are not pushed apart, so their energies must be equal."] }, null],
    },
    // How strong must the field be to bring a molecule surely down in 0.0002 seconds?
    "1ouorqu": {
      idea: "flip-time", level: 1,
      solution: [
        "Surely down for the first time means that the angle με T/2ħ is 90°, or π/2. That gives ε = πħ/(μT).",
        "Above the line: 3.14 × 1.05 × 10⁻³⁴ = 3.30 × 10⁻³⁴.",
        "Below the line: 4.9 × 10⁻³⁰ × 0.0002 = 9.8 × 10⁻³⁴.",
        "The powers of ten cancel: 3.30 ÷ 9.8 = 0.34 volts per meter.",
      ],
      sense: "Very weak, but the molecule feels it for 0.0002 seconds, and in this time the field swings nearly 5 million times, always in step.",
      typed: [
        { value: 0.107, why: "The π is missing. It comes from the quarter turn that the angle has to make.", mistake: "one-part", work: ["1.05 ÷ 9.8 = 0.107"] },
        { value: 2.13, why: "You used h in the place of ħ. h is 6.28 times larger.", mistake: "lost-unit", work: ["3.14 × 6.63 ÷ 9.8 = 2.12"] },
        { value: 2.97, why: "The division is turned over. A longer stay must need a weaker field.", mistake: "upside-down", work: ["9.8 ÷ 3.30 = 3.0"] },
        { value: 0.673, why: "With this field the molecule goes down and comes up again. Surely down for the first time is 90°, not 180°.", mistake: "there-and-back", work: ["2 × 0.337 = 0.673"] },
      ],
    },
    // Why must the box be tuned so exactly?
    "6aea3s": {
      idea: "in-step", level: 1,
      solution: [
        "Each swing of the field does only a tiny bit to the molecule. It takes millions of swings to bring it down.",
        "So these tiny bits must all point the same way. They do if the field swings with the rhythm of the molecule, 2A/h.",
        "If the box is a little off, the bits turn slowly against each other, and the later ones undo the earlier ones.",
      ],
      sense: "In the time in the box there are about 5 million swings. Off by one swing in this time, and the effect is gone.",
      options: [null, { mistake: "more-is-better", work: ["To make something happen the wave needs enough energy."] }, { mistake: "jobs-mixed", work: ["The box guides the molecules, so it must fit them exactly."] }],
    },
    // You want a better clock, so the peak should be ten times narrower.
    sqpmra: {
      idea: "tuning", level: 2,
      solution: [
        "The peak is about 1/T wide. T is the time that a molecule spends with the wave.",
        "In that time it compares two rhythms. A small difference shows only when it has had time to grow to a full swing.",
        "Ten times narrower means that a ten times smaller difference must show. So the molecules need ten times as long.",
      ],
      sense: "In numbers: 0.0002 seconds give 5 kilohertz, and 0.002 seconds give half a kilohertz.",
      options: [{ mistake: "more-is-better", work: ["A stronger field gives a clearer effect, so a sharper peak."] }, null, { mistake: "more-is-better", work: ["With more molecules everything becomes more exact."] }],
    },
    // The power of a beam of 10¹⁴ molecules a second.
    "1n1qrnr": {
      idea: "power", level: 1,
      solution: [
        "Each molecule goes down once and leaves one photon of 1.59 × 10⁻²³ joules.",
        "In a second there are 10¹⁴ of them: 10¹⁴ × 1.59 × 10⁻²³ = 1.59 × 10⁻⁹ joules.",
        "Joules in a second are watts. And 10⁻⁹ is a billionth, so it is 1.59 billionths of a watt.",
      ],
      sense: "The numbers fight each other: very many molecules, and very little energy in each. The little energy wins.",
      typed: [
        { value: 0.00159, why: "That is in millionths of a watt. A billionth is 10⁻⁹.", mistake: "lost-unit", work: ["1.59 × 10⁻⁹ W = 0.00159 millionths of a watt"] },
        { value: 3.18, why: "Each molecule leaves one photon, not two. It goes down only once.", mistake: "there-and-back", work: ["2 × 1.59 = 3.18"] },
        { value: 15.9, why: "A power of ten got lost: 14 − 23 = −9.", mistake: "lost-unit", work: ["10¹⁴ × 1.59 × 10⁻²³ = 1.59 × 10⁻⁸"] },
      ],
    },
    // Light of just the right frequency on a gas with equal numbers above and below.
    sdj71h: {
      idea: "light-jumps", level: 1,
      solution: [
        "The light lifts a molecule from the lower level and takes a photon out of the beam.",
        "It also brings a molecule down from the upper level and puts a photon into the beam.",
        "For each molecule the chance is the same in both directions. Here there are equally many of both kinds.",
        "So as many photons are given as are taken. On average the light neither gains nor loses.",
      ],
      sense: "It is as if the gas were not there. With a few more below the light gets weaker, and with a few more above it grows.",
      options: [{ mistake: "one-direction", work: ["Gases swallow light, so the light gets weaker."] }, null, { mistake: "one-direction", work: ["Upper molecules give out light, so it gets stronger."] }],
    },
    // What is special about light from a laser?
    "1xtjug6": {
      idea: "in-step", level: 1,
      solution: [
        "In a laser the light that is already there brings the atoms down.",
        "So each new photon joins the wave in step, with the same color and in the same direction.",
        "In a lamp each atom gives its light at a moment of its own, in any direction.",
        "So what is special is the order, and neither the amount nor the speed.",
      ],
      sense: "A laser pointer has a thousandth of a watt. Yet its spot on a far wall is small and bright, because all of it goes the same way.",
      options: [{ mistake: "more-is-better", work: ["Lasers cut steel, so they must be powerful."] }, null, { mistake: "more-is-better", work: ["Something so special must also be faster."] }],
    },
  },
};
