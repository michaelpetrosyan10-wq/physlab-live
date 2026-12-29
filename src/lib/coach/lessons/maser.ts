import { fromCases, moving, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { HBAR, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "neutral-no-push", habit: "part", name: "Neutral means no push",
    thinking: "An electric field pushes on charges, and this molecule has as much plus as minus. So it seems the field can't do anything to it.",
    why: [
      "Try it at home. Rub a plastic comb on wool and hold it over some small scraps of paper. They jump up to the comb, even though paper is neutral.",
      "That's because the two charges sit in slightly different places. If the field is stronger at one of them, that push wins. And even in an even field, the energy depends on which way the molecule leans.",
    ],
    fix: "Ask how the molecule's energy depends on the field, and how the field changes from place to place.",
    always: "Neutral only means the total is zero, so look at where the charges sit.",
  },
  {
    id: "energy-is-push", habit: "names", name: "Mixed up energy and push",
    thinking: "A strong field and a big difference in energy feel like force. So you'd expect a strong push where the field is strong, and equal energies where nothing gets pushed.",
    why: [
      "A ball on a high shelf has more energy than one on the floor, but it doesn't roll, because the shelf is level. Put it on a slope and it rolls, even if the slope is close to the floor.",
      "A push is the slope of the energy, which means how much it changes from one place to the next. Between two flat plates the field does change the energies, but by the same amount everywhere, so nothing gets pushed.",
    ],
    fix: "Draw the energy against the position. The push points downhill, and the steeper the hill, the stronger the push.",
    always: "No slope means no push, however high or low the energy is.",
  },
  {
    id: "added-plainly", habit: "adding", name: "Added where a triangle belongs",
    thinking: "Two things are at work here, like the leak and the field, or a strong wave and an error in the tuning. So you added up what each does alone, the way you'd add two prices.",
    why: [
      "Try a tiny field, with A = 10 and με = 0.1. Adding gives 10.1. But without a field the nitrogen is on both sides equally, so whatever the field costs on one side it saves on the other. The level really moves by only 0.0005.",
      "The two behave like the short sides of a right triangle, and the long side is always less than their sum. With 3 and 4 it's 5, not 7.",
    ],
    fix: "Square both, add them, and take the root. Then check that the result is larger than either one but smaller than the sum.",
    always: "The two are at right angles, so square, add, and take the root.",
  },
  {
    id: "half-the-gap", habit: "names", name: "Mixed up the gap and half of it",
    thinking: "The link A, the height of a level above E₀, and the gap between the levels are all energies in the same picture, so it's easy to grab one when you wanted the other.",
    why: [
      "Think of a house. From the living room it's one flight up to the bedrooms and one flight down to the basement. So from the basement to the bedrooms it's two.",
      "E₀ is the living room. One level is A above it and the other is A below, so the gap is 2A. A photon has to cover the whole gap, from one level to the other.",
    ],
    fix: "Draw three lines with E₀ in the middle, and mark the distance the question asks for.",
    always: "From E₀ to a level is half the gap, and from level to level is all of it.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, but it's a number from partway through, or it belongs to something nobody asked about, like the molecules that stayed up. It feels like the answer because it took some work to get there.",
    why: [
      "Say it with its unit. A frequency is so many swings a second, an energy is in joules or electronvolts, and a chance has no unit and lies between 0 and 1.",
      "Then read the last sentence of the question again. If it asks for a power and you have the energy of one photon, there's a step missing: how many photons come each second?",
    ],
    fix: "Write down what your number is, with its unit, and compare that with what the question asks for.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the rule upside down",
    thinking: "You had the right numbers but multiplied where you should have divided, or the other way around. With h, k and powers of ten in the way, a rule flips over easily.",
    why: [
      "Make one number huge and ask what has to happen. If a molecule stays in the box for a very long time, even a tiny field is enough. So if your way gives a huge field for a long stay, it's upside down.",
      "Units help too. Joules per photon times photons per second gives joules per second. If you divide them, you get something with no useful meaning.",
    ],
    fix: "Before you trust a rule, say it in words: does more of this give more or less of that?",
    always: "Make one number huge and see where the answer goes.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Scaled it with the wrong power",
    thinking: "Twice as much of one thing gives twice as much of the other. That's true so often that it feels like a law. And when there is a square or a cube, it's easy to use the wrong one.",
    why: [
      "In a weak field ε, a level moves by μ²ε²/(2A). With A = 50 and με = 1, 2 and 3, that's 0.01, 0.04 and 0.09. So twice the field moves it four times as far.",
      "There's a good reason. The field first has to create the dipole, and then it pulls on the dipole it created. So it counts twice.",
    ],
    fix: "Look for the power in the rule before you scale anything, then apply it to the factor. Twice, squared, is four times.",
    always: "Before you double anything, check which power it has in the rule.",
  },
  {
    id: "more-is-better", habit: "everyday", name: "Assumed more is better",
    thinking: "In daily life, more of something usually gets you more of what you want, so more field, more molecules or more power sounds right. And a thing as special as a laser ought to have more of everything.",
    why: [
      "Say two clocks drift apart by one second a week. You won't notice it any sooner by looking harder, or by bringing a hundred friends. You have to wait, because small differences only show up with time.",
      "And a laser pointer gives off a thousandth of a watt, much less light than a candle. Its dot is bright because all of that light goes one way and stays in step.",
    ],
    fix: "Ask what the thing you're changing really does. Does it add strength, number, time or order?",
    always: "Strong, many, long and orderly are four different things.",
  },
  {
    id: "one-direction", habit: "part", name: "Thought of only one of the two states",
    thinking: "There are two states here, and they do opposite things. One absorbs light and the other gives it off. One gets pulled toward strong field and the other gets pushed away. It's easy to think of only one of them, or to mix up which does what.",
    why: [
      "Think of a store with one door. If you only count the people going in, the store should burst eventually. How full it really gets depends on the people coming out, too.",
      "It's the same with the two states. A wave of the right frequency lifts a lower molecule and brings down an upper one with exactly the same chance. And a field that lowers the energy of state II raises the energy of state I by just as much.",
    ],
    fix: "Write down both states, I above and II below, and say what each one does here before you count or choose. For a wave, only the difference between the two numbers matters.",
    always: "Two states do two opposite things, so write down both.",
  },
  {
    id: "there-and-back", habit: "part", name: "Mixed up one way and round trip",
    thinking: "Going down, or going down and back up again: both sound like one trip, and they differ only by a factor of 2. You used the time or the angle of one for the other.",
    why: [
      "The chance to be down is sin² of an angle. At 90° it's 1, so the molecule is certain to be down. At 180° it's 0 again, and the molecule has taken its energy back.",
      "For a maser that makes all the difference. At 90° every molecule leaves a photon behind, and at 180° none of them does.",
    ],
    fix: "A molecule is first certain to be down at 90°, halfway through the round trip. Decide which of the two you want before you calculate.",
    always: "Certain to be down is 90°. At 180° it's back up.",
  },
  {
    id: "lost-unit", habit: "units", name: "Lost a factor in the units",
    thinking: "Some factors hide in small symbols. One swing is an angle of 6.28 radians, ħ is h divided by 6.28, and thousandths, millionths and billionths look a lot alike on paper.",
    why: [
      "The ω in cos(ωt) is an angle per second, while f counts swings per second. For ammonia f is 24 billion and ω is 150 billion, but it's the same rhythm in two different units.",
      "So a box that's off by 1/T in swings per second is off by 2π/T as an angle per second. The numbers on a radio dial are the first kind.",
    ],
    fix: "Write a unit next to every number, and don't mix swings with radians, or h with ħ.",
    always: "h goes with swings and ħ goes with radians. Then count the zeros.",
  },
  {
    id: "one-part", habit: "part", name: "Left one part out",
    thinking: "One thing stands out in the question, and that's what you worked with. But something else plays a part too, and it's easy to miss because it's small or because it was already there.",
    why: [
      "In a sorted beam, a few molecules are still in the lower state, and they absorb some of what the others give. If 90 come down and 10 go up, the wave gains 80 photons, not 90.",
      "Or take the levels in a field. With only the field they'd meet at zero, and with only the leak they'd stay where they are. In a real molecule both act at once.",
    ],
    fix: "Before you calculate, list everything that plays a part. Then check the items off as you use them.",
    always: "Make the whole list first, and only then calculate.",
  },
  {
    id: "jobs-mixed", habit: "names", name: "Mixed up two jobs",
    thinking: "A maser has several parts that all matter, the holes, the rods, the box and the wave. So it's easy to give one part the job of another.",
    why: [
      "Take the rods away but leave the box perfectly tuned. The molecules come in half and half, and the wave gains nothing. Now put the rods back and leave the box out of tune. The molecules come in with their energy and carry it right back out.",
      "It fails both times, but for different reasons. The rods decide which molecules come in, and the tuning decides what happens to them inside.",
    ],
    fix: "Follow one molecule from start to finish, and say what each part does to it.",
    always: "The rods sort, the box brings them down, and tuning keeps them in step.",
  },
  {
    id: "heat-chooses", habit: "limits", name: "Expected heat to pick one level",
    thinking: "Things settle at the bottom, and heat lifts them up. So it seems all the molecules should be in the lower level or, if it's hot enough, most of them in the upper one.",
    why: [
      "Put marbles in a tray that has a small step in it, and shake it. If you shake hard, you'll find about as many marbles on the high part as on the low part. But however hard you shake, you'll never find more on the high part.",
      "Heat only evens out the two levels. The upper one has e^(−gap/(k T)) times as many as the lower one, and that number is always between 0 and 1.",
    ],
    fix: "Compare the gap with k T. If the gap is much smaller, the levels are almost equally full, with slightly more below.",
    always: "Heat evens things out, but it never puts more above than below.",
  },
  {
    id: "mixed-adding", habit: "adding", name: "Squared at the wrong moment",
    thinking: "There are two ways to add up lots of small pushes. You can add the arrows and then square, or square each one and add the chances. Each is right in some situations, so it's easy to pick the wrong one.",
    why: [
      "Take a hundred little arrows, each 0.01 long. If they're all in step, they make one arrow of length 1, and the chance is 100 percent. If they point every which way, their chances add instead, and a hundred times 0.0001 is only 1 percent.",
      "In a tuned box, one pure wave does all the pushing, so the arrows add. Ordinary light is a jumble of frequencies with no fixed timing between them, so there the chances add.",
    ],
    fix: "First ask whether the pushes stay in step with each other. If they do, add arrows. If they don't, add chances.",
    always: "In step, add the arrows. Out of step, add the chances.",
  },
  {
    id: "grows-on", habit: "scaling", name: "Kept going the way it started",
    thinking: "You took a rule that works at the start, or for small numbers, and kept using it. As long as little has happened such a rule is very good, so it's tempting to trust it all the way.",
    why: [
      "Look at the far end. In a tuned box, more time brings down more molecules at first. If that went on, the chance would pass 100 percent. What really happens is that it reaches 1 and then falls, because the wave that brought the molecule down lifts it back up.",
      "Shortcuts for small numbers do the same thing. e^(−x) is nearly 1 − x. For x = 0.1 that gives 0.9, and the true value is 0.905. But for x = 1 it gives 0, and the true value is 0.37.",
    ],
    fix: "Ask how much has already happened. If it's more than a little, use the full rule: the sine squared, the root, or the power of e.",
    always: "A rule for the beginning doesn't hold all the way.",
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
  ["The electrons in a salt between the poles of a magnet have two levels", "electrons", [35, 58, 116, 232], [77, 100, 200, 300]],
  ["Cesium vapor has the two levels that atomic clocks use", "atoms", [38], [300, 320, 350, 380, 400]],
  ["Ammonia made with heavy hydrogen has two levels", "molecules", [6.6], [200, 250, 280, 300, 320, 350, 400]],
  ["The protons in a patient in an MRI scanner have two levels", "protons", [0.26, 0.53, 1.23], [310]],
] as const;

const heatFill: Idea = {
  id: "heat-fill", name: "How heat fills two levels",
  spot: "You're given the gap between two levels and a temperature, or k T. You're asked how many are in the upper or lower level, or how large the surplus is.",
  teach: [
    "Put marbles in a flat tray where one half is raised by a small step, and shake it. If the step is high and you shake gently, all the marbles end up on the low half. If the step is tiny and you shake hard, you find almost as many above as below. What matters is how the step compares with the shaking.",
    "For molecules, the shaking is heat, and its strength is k T. At room temperature that's 0.026 eV. The upper level holds e^(−gap/(k T)) times as many as the lower one. If the gap equals k T, that's 0.37. If the gap is a tenth of k T, it's 0.90, so there are 90 above for every 100 below.",
    "When the gap is much smaller than k T, there's a quick way to get the surplus. Compared with the lower level, the upper one is short by the share gap/(k T). The two levels together hold about twice as many as one of them, so as a share of all the molecules, the surplus is gap/(2 k T). For ammonia that's 2 in 1,000.",
    "However hot it gets, the upper level never holds more than the lower one, because heat can only even them out. To get more above than below, you have to sort the molecules or pump them up.",
  ],
  see: {
    demo: { plot: "ladder" },
    guess: "This ladder has lots of rungs, one lump of energy apart. Look at the lowest two. When k T is 0.2 lumps, how many sit on rung 1 for every 100 on rung 0? What about when k T is 5 lumps? Will rung 1 ever hold more than rung 0?",
    saw: "At 0.2 the lowest rung holds 0.99 and the next one less than 0.01. At 5 they hold 0.18 and 0.15, which is 82 for every 100. More heat evens out the rungs, but a higher one never holds more than the one below it.",
  },
  plan: [
    "Put the gap and k T in the same unit.",
    "Divide to get x = gap/(k T). The upper level holds e^(−x) times as many as the lower one.",
    "If x is small, the surplus as a share of all of them is x/2.",
    "Check that there are more below than above, and that the two are nearly equal when the gap is small compared with k T.",
  ],
  say: {
    ask: "Why can't you make a maser by heating ammonia until most of the molecules are in the upper state?",
    points: ["Heat knocks molecules up, but also back down", "The upper level holds e^(−gap/(k T)) times as many as the lower one", "That's always less than 1, however hot it is", "Very hot means nearly equal, not more above"],
    model: "Bumps lift molecules up, but they also knock them back down. When that balances out, the upper level holds a little less than the lower one, by the factor e to the power −gap/(k T). If I heat the gas, that factor gets closer to 1, but it never gets there. So heating only evens out the two levels, and a wave gains nothing from that. I have to sort the molecules instead.",
  },
  step: "How heat fills two levels",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's rule for how many molecules have how much energy" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.6)) {
        const [what, them, gaps, temps] = r.pick(GASES), g = r.pick<number>(gaps), T = r.pick<number>(temps), kT = round(K * T, 3), [N, few] = r.pick([[1e6, "a million"], [1e5, "a hundred thousand"], [1e4, "ten thousand"]] as const), x = g / kT, value = (N * x) / 2;
        if (value < 1.5 || value > 5000) return null;
        return {
          question: `${what}, ${num(g)} millionths of an eV apart. At ${T} K, the heat energy k T is ${num(kT)} millionths of an eV. Out of ${few} ${them} in these two levels, how many more are in the lower one than in the upper one?`,
          right: { value, why: `As a share of all of them, the surplus is gap/(2 k T): ${num(g)} ÷ ${num(2 * kT)} = ${num(x / 2)}. Out of ${num(N)} that's ${num(value)}.` },
          wrong: [
            { value: 2 * value, why: "You divided by k T alone, which compares the surplus with just one level. All of them together fill two nearly equal levels, so the share is half of that.", mistake: "one-part", work: [`${num(g)} ÷ ${num(kT)} = ${num(x)}`, `${num(x)} × ${num(N)} = ${num(2 * value)}`] },
            { value: N, why: "They'd all be in the lower level only if there were hardly any heat. Here k T is much larger than the gap.", mistake: "heat-chooses", work: ["The lower level has less energy, so they're all there."] },
            { value: (2 * kT) / g, why: "You divided the wrong way around. A larger gap has to give a larger surplus.", mistake: "upside-down", work: [`${num(2 * kT)} ÷ ${num(g)} = ${num((2 * kT) / g)}`] },
          ],
          typed: { unit: them, hint: "When the gap is small, the surplus is a share gap/(2 k T) of all of them." },
          solution: [`The gap is much smaller than k T, so we can use the shortcut: as a share of all of them, the surplus is gap ÷ (2 k T).`, `${num(g)} ÷ (2 × ${num(kT)}) = ${num(x / 2)}.`, `Out of ${num(N)} that's ${num(value)}.`],
          sense: `So out of ${few} there are about ${num(Math.round(N / 2 + value / 2), 6)} below and ${num(Math.round(N / 2 - value / 2), 6)} above. The two levels are nearly equal.`,
          proof: () => N * (1 - 2 * settle(x)),
        };
      }
      const ten = r.int(1, 25), x = ten / 10, below = r.pick([100, 200, 500, 1000, 2000]), value = below * Math.exp(-x), who = r.pick(["molecules", "atoms", "ions"]);
      return {
        question: `In a gas, the ${who} have two levels that are ${ten === 10 ? "exactly k T" : `${num(x)} times k T`} apart. For every ${num(below)} ${who} in the lower level, how many are in the upper one?`,
        right: { value, why: `The upper level holds e^(−${num(x)}) = ${num(Math.exp(-x), 4)} times as many. ${num(below)} × ${num(Math.exp(-x), 4)} = ${num(value)}.` },
        wrong: [
          { value: below * (1 - Math.exp(-x)), why: "That's how many fewer there are above. The question asks how many there are.", mistake: "stopped-early", work: [`${num(below)} − ${num(value, 4)} = ${num(below - value, 4)}`] },
          { value: below * Math.exp(x), why: "You lost the minus sign. Heat never puts more in the upper level than in the lower one.", mistake: "heat-chooses", work: [`${num(below)} × e^${num(x)} = ${num(below * Math.exp(x))}`] },
          ...(x < 0.95 ? [{ value: below * (1 - x), why: "1 − x is close to e^(−x) only when x is small. Here you can see the difference.", mistake: "grows-on", work: [`${num(below)} × (1 − ${num(x)}) = ${num(below * (1 - x))}`] }] : []),
          { value: below / 2, why: "Half would be right for only one particular gap. You need to compare the gap with k T.", mistake: "one-part", work: ["There are two levels, so half of them."] },
        ],
        typed: { unit: who, hint: "Boltzmann's rule: upper = lower × e^(−gap/(k T))." },
        solution: [`The gap divided by k T is ${num(x)}.`, `Boltzmann's rule: upper = lower × e^(−${num(x)}) = lower × ${num(Math.exp(-x), 4)}.`, `With ${num(below)} below, that's ${num(value)} above.`],
        sense: x < 0.3 ? "The gap is small compared with the heat, so the two levels are nearly equal." : "The gap isn't small compared with the heat, so the lower level is clearly fuller.",
        proof: () => { const up = settle(x); return (below * up) / (1 - up); },
      };
    }
    if (level === 2) {
      const T = r.pick([77, 150, 200, 250, 300, 350, 400, 500, 600, 800, 1000]), kT = (K * T) / 1e6;
      if (r.chance(0.5)) {
        const gap = r.pick([0.005, 0.01, 0.015, 0.02, 0.03, 0.04, 0.05, 0.06, 0.08, 0.1]), x = gap / kT, value = 100 / (1 + Math.exp(x));
        if (value < 3 || x < 0.25) return null;
        return {
          question: `The molecules of a gas have two levels ${num(gap)} eV apart, and all other levels are far away. The temperature is ${num(T)} K. What percentage of the molecules is in the upper level? (k = 8.62 × 10⁻⁵ eV per kelvin.)`,
          right: { value, why: `k T = ${num(kT)} eV, so x = ${num(x)} and e^(−x) = ${num(Math.exp(-x))}. The share in the upper level is ${num(Math.exp(-x))} ÷ (1 + ${num(Math.exp(-x))}) = ${num(value / 100)}.` },
          wrong: [
            { value: 100 * Math.exp(-x), why: "That compares the upper level with the lower one. The question asks for a share of all the molecules, so divide by both levels together.", mistake: "one-part", work: [`e^(−${num(x)}) = ${num(Math.exp(-x))}`] },
            { value: 100 - value, why: "That's the share in the lower level, which is always the fuller one.", mistake: "heat-chooses", work: [`1 ÷ (1 + ${num(Math.exp(-x))}) = ${num(1 - value / 100)}`] },
            ...(x < 1.9 ? [{ value: 50 * (1 - x / 2), why: "You used the shortcut for the surplus, but that only works when the gap is much smaller than k T.", mistake: "grows-on", work: [`Surplus ${num(x)} ÷ 2 = ${num(x / 2)}`, `(1 − ${num(x / 2)}) ÷ 2 = ${num((1 - x / 2) / 2)}`] }] : []),
            { value: 50, why: "You'd get half and half if the heat were very strong. Here the gap isn't small compared with k T, so it matters.", mistake: "one-part", work: ["Heat fills all levels equally."] },
          ],
          typed: { unit: "%", hint: "Find k T first, then x = gap/(k T). For every 1 in the lower level there are e^(−x) in the upper one. What share is that of both together?" },
          solution: [`The heat energy is k T = 8.62 × 10⁻⁵ × ${num(T)} = ${num(kT)} eV.`, `The gap is ${num(gap)} ÷ ${num(kT)} = ${num(x)} times that.`, `For every 1 below there are e^(−${num(x)}) = ${num(Math.exp(-x))} above.`, `As a share of both levels, that's ${num(Math.exp(-x))} ÷ ${num(1 + Math.exp(-x))} = ${num(value / 100)}, or ${num(value)} percent.`],
          sense: "It has to be less than 50 percent, however hot the gas is.",
          proof: () => 100 * settle(x),
        };
      }
      const g = r.pick([50, 100, 200, 500, 1000, 2000, 5000]), above = r.pick([500, 600, 700, 750, 800, 850, 900, 950]), x = Math.log(1000 / above), value = g / (K * x), them = r.pick(["atoms", "molecules", "electrons in a salt", "ions in a crystal"]);
      if (value < 1 || value > 900) return null;
      return {
        question: `You look at some ${them} and count ${above} in the upper level for every 1,000 in the lower one. The two levels are ${num(g)} millionths of an eV apart. What's the temperature, in kelvins? (k = 86.2 millionths of an eV per kelvin.)`,
        right: { value, why: `e^(−x) = ${num(above / 1000)} gives x = ${num(x, 4)}. So k T = ${num(g)} ÷ ${num(x, 4)} = ${num(g / x, 4)} millionths of an eV, which makes T = ${num(value)} K.` },
        wrong: [
          { value: g / K, why: "You set the gap equal to k T. But then there would be only 368 above for every 1,000 below.", mistake: "one-part", work: [`${num(g)} ÷ 86.2 = ${num(g / K)}`] },
          { value: (g * x) / K, why: "You multiplied by x. If nearly as many are above as below, x is small and it's hot, so you have to divide by it.", mistake: "upside-down", work: [`${num(g)} × ${num(x, 4)} ÷ 86.2 = ${num((g * x) / K)}`] },
          { value: g / (K * (1 - above / 1000)), why: "You used the missing share for x. That's close only when there are almost as many above as below.", mistake: "grows-on", work: [`1 − ${num(above / 1000)} = ${num(1 - above / 1000)}`, `${num(g)} ÷ (86.2 × ${num(1 - above / 1000)}) = ${num(g / (K * (1 - above / 1000)))}`] },
        ],
        typed: { unit: "K", hint: "Which x gives an e^(−x) of this size? Take the natural logarithm, and remember that x = gap/(k T)." },
        solution: [`By Boltzmann's rule, e^(−x) = ${above} ÷ 1,000 = ${num(above / 1000)}, so x = −ln ${num(above / 1000)} = ${num(x, 4)}.`, `x is the gap divided by k T, so k T = ${num(g)} ÷ ${num(x, 4)} = ${num(g / x, 4)} millionths of an eV.`, `T = ${num(g / x, 4)} ÷ 86.2 = ${num(value)} K.`],
        sense: "Counting atoms in two levels really works as a thermometer, and you never have to touch anything. Astronomers use it on the gas between the stars.",
        proof: () => solve((T) => { const up = settle(g / (K * T)); return up / (1 - up) - above / 1000; }, value / 5, value * 5),
      };
    }
    if (r.chance(0.5)) {
      const B = r.pick([0.5, 1, 1.5, 3, 4, 7, 9.4, 11.7]), size = r.pick([0.5, 1, 2, 3, 5, 8]), T = r.pick([293, 300, 310]), g = 0.176 * B, x = g / (K * T), all = 6.7e19 * size, value = (all * x) / 2 / 1e12;
      return {
        question: `${T === 310 ? "In a medical scanner" : "In a chemist's magnet"} the field is ${many(B, "tesla")}. A proton's two spin levels move apart by 0.176 millionths of an eV for each tesla. A cubic millimeter of water contains 6.7 × 10¹⁹ hydrogen nuclei, each a single proton. In ${num(size)} cubic ${size === 1 ? "millimeter" : "millimeters"} at ${T} K, how many more of these protons are in the lower level than in the upper one, in millions of millions? (k = 86.2 millionths of an eV per kelvin.)`,
        right: { value, why: `The gap is ${num(g, 4)} and k T is ${num(K * T, 4)} millionths of an eV, so the surplus is ${num(x / 2)} of all the protons. Out of ${num(all)} that's ${num(value * 1e12)}.` },
        wrong: [
          { value: 2 * value, why: "You divided by k T alone. The protons fill two levels almost equally, so the share of all of them is half of that.", mistake: "one-part", work: [`${num(g, 4)} ÷ ${num(K * T, 4)} = ${num(x)}`, `× ${num(all)} = ${num(2 * value * 1e12)}`] },
          { value: all / 1e12, why: "You put all of them in the lower level. But the gap is many thousands of times smaller than k T, so the levels are almost equally full.", mistake: "heat-chooses", work: [`6.7 × 10¹⁹ × ${num(size)} = ${num(all)}`] },
          ...(B === 1 ? [] : [{ value: value / B, why: `You used the gap for one tesla, but the field is ${many(B, "tesla")}.`, mistake: "one-part", work: [`0.176 ÷ (2 × ${num(K * T, 4)}) = ${num(x / B / 2)}`] }]),
        ],
        typed: { unit: "millions of millions", hint: "Find the gap in this field first, then the share gap/(2 k T), and then the number of protons." },
        solution: [`The gap is 0.176 × ${num(B)} = ${num(g, 4)} millionths of an eV.`, `For the heat, k T = 86.2 × ${T} = ${num(K * T, 4)} millionths of an eV.`, `The surplus is ${num(g, 4)} ÷ (2 × ${num(K * T, 4)}) = ${num(x / 2)} of all the protons.`, `There are 6.7 × 10¹⁹ × ${num(size)} = ${num(all)} protons, so the surplus is ${num(value * 1e12)}, which is ${num(value)} millions of millions.`],
        sense: `Only ${num(1e6 * x / 2, 2)} in a million count, and the whole signal comes from them. It works because there are so many protons.`,
        proof: () => (all * (1 - 2 * settle(x))) / 1e12,
      };
    }
    const p = r.pick([60, 70, 75, 80, 85, 90, 95, 100]), T = r.pick([200, 220, 250, 273, 280, 300, 320, 350, 400]), x = 100 / (K * T), surplus = 2 * p - 100, value = surplus / 100 / (x / 2);
    return {
      question: `After the rods, ${p} percent of the ammonia molecules in a beam are in the upper level${p === 100 ? "" : " and the rest are in the lower one"}. In ordinary ammonia gas at ${T} K the surplus is in the lower level, and it's small, because the gap is only 100 millionths of an eV. How many times as many molecules of ordinary gas would you need to get a surplus of the same size? (k = 86.2 millionths of an eV per kelvin.)`,
      right: { value, why: `In the beam the surplus is ${surplus} percent. In the gas it's 100 ÷ (2 × ${num(K * T)}) = ${num(x / 2, 4)}. The first is ${num(value)} times as large.` },
      wrong: [
        { value: value / 2, why: "You left out the 2 in 2 k T. The surplus is a share of both levels together.", mistake: "one-part", work: [`100 ÷ ${num(K * T)} = ${num(x, 4)}`, `${num(surplus / 100)} ÷ ${num(x, 4)} = ${num(value / 2)}`] },
        ...(p < 100 ? [{ value: p / 100 / (x / 2), why: `You used ${p} percent as the surplus. But ${100 - p} percent are in the lower level, and they cancel an equal number of the upper ones.`, mistake: "one-direction", work: [`${num(p / 100)} ÷ ${num(x / 2, 4)} = ${num(p / 100 / (x / 2))}`] }] : [{ value: 1, why: "The two surpluses are far from equal. In the gas nearly as many are above as below, so only a tiny surplus is left.", mistake: "heat-chooses", work: ["In the gas they're all below, and in the beam they're all above."] }]),
        { value: x / 2 / (surplus / 100), why: "You divided the wrong way around. The gas has the smaller surplus, so you need more of it.", mistake: "upside-down", work: [`${num(x / 2, 4)} ÷ ${num(surplus / 100)} = ${num(x / 2 / (surplus / 100))}`] },
      ],
      typed: { unit: "times", hint: "Work out both surpluses as shares of all the molecules: above minus below in the beam, and gap/(2 k T) in the gas." },
      solution: [`In the beam ${p} percent are above and ${100 - p} percent below, so the surplus is ${surplus} percent, or ${num(surplus / 100)}.`, `In the gas k T = 86.2 × ${T} = ${num(K * T)} millionths of an eV, and the surplus is 100 ÷ (2 × ${num(K * T)}) = ${num(x / 2, 4)}.`, `${num(surplus / 100)} ÷ ${num(x / 2, 4)} = ${num(value)}, so you'd need ${num(value)} times as many.`],
      sense: "And the gas has its surplus in the wrong level, so all it can do is absorb the wave. That's why sorting is worth the trouble.",
      proof: () => surplus / 100 / (1 - 2 * settle(x)),
    };
  },
};

/** Short sides and long side of right triangles. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [9, 12, 15], [12, 9, 15], [20, 21, 29], [21, 20, 29]] as const;

const fieldLevels: Idea = {
  id: "field-levels", name: "The levels in a steady field",
  spot: "You're given a link A and a field, or με. You're asked where the levels lie, how far apart they are, how the molecule leans, or how it gets pushed.",
  teach: [
    "Two people pull a sled with ropes. If both pull the same way, their pulls add. If they pull at right angles, 3 and 4 make only 5. The leak and the field are like those two people. The leak wants the nitrogen spread evenly over both sides, and the field wants it on one side. Since they don't want the same thing, they never add up fully.",
    "That's what the formula E = E₀ ± √(A² + μ²ε²) says. Look at the two extremes. With no field it gives E₀ ± A. In a huge field it's nearly E₀ ± με, and the leak hardly matters.",
    "In a weak field the level moves by only μ²ε²/(2A). With A = 50 and με = 5 that's 0.25, not 5. Why so little? In states I and II the nitrogen is on both sides equally, so there's no dipole for the field to pull on until the field creates one. The average dipole is μ × με/√(A² + μ²ε²), so in a weak field the molecule leans only a little.",
    "And if the field is stronger in one place than in another, the energy is like a hill. The slope of that hill is the push on the molecule, and it always points downhill, whichever state the molecule is in.",
  ],
  see: {
    demo: { plot: "levels" },
    guess: "Here the difference between the two sides runs along the bottom, and it's 2με. Set the link to 1.5. Where will the upper level be at a difference of 4, where με = 2? At 2, at 2.5 or at 3.5? Then set the link to 0 and watch the middle.",
    saw: "It's at 2.5, the long side of a triangle with short sides 1.5 and 2. With a link the two curves never touch, and the smallest gap is 3, twice the link. Without a link they're two straight lines that cross.",
  },
  plan: [
    "Write down A and με in the same unit.",
    "Find the long side, √(A² + μ²ε²). The levels lie that far above and below E₀.",
    "See what's asked: one level, the gap (twice as much), a frequency (gap ÷ h), or a push (slope of the energy).",
    "Check that your long side is larger than A, larger than με, and smaller than their sum.",
  ],
  say: {
    ask: "Why does a weak field hardly move the levels of ammonia, while in a strong field they move in step with it?",
    points: ["Without a field the nitrogen is on both sides equally, so there's no dipole on average", "The field first has to make the molecule lean", "Twice the field gives twice the lean and twice the pull on it, so four times the energy", "In a strong field it already leans fully, so only the pull grows"],
    model: "Without a field the nitrogen is on both sides equally, so there's no dipole on average. A weak field has to create one first, by making the molecule lean a little, and then it pulls on it. Twice the field makes twice the dipole and also pulls twice as hard, so the energy goes as the square and starts out tiny. In a strong field the nitrogen is already stuck on one side. The dipole can't grow anymore, so the energy just grows in step with the field.",
  },
  step: "The levels in a field",
  before: { lesson: "hamiltonian", what: "two states with a link, and why the gap between them is 2A" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const [a, b, c] = r.pick(TRIPLES), k = r.pick([1, 1, 2, 3, 5]), A = a * k, m = b * k, L = c * k, kind = r.int(0, 2), [what, side] = r.pick([["For a molecule with two sides", "μ times the field"], ["For ammonia between two charged plates", "μ times the field"], ["For a relative of ammonia in a strong field", "μ times the field"], ["For an electron in two tiny boxes with a voltage between them", "the shift the voltage gives each side (one up, one down)"]] as const);
      const facts = `${what}, the link A is ${A} units of energy`;
      if (kind === 2) return {
        question: `${facts}. The upper level is ${L} units above E₀. How large is ${side}, in the same units?`,
        right: { value: m, why: `${L} is the long side of the triangle and ${A} is one of the short sides. So the other one is √(${num(L * L)} − ${num(A * A)}) = ${m}.` },
        wrong: [
          { value: L - A, why: "You just subtracted. But the two combine like the sides of a right triangle, so you have to work with the squares.", mistake: "added-plainly", work: [`${L} − ${A} = ${L - A}`] },
          { value: Math.hypot(L, A), why: `You added the squares. But ${L} is already the long side, so you have to subtract.`, mistake: "upside-down", work: [`√(${num(L * L)} + ${num(A * A)}) = ${num(Math.hypot(L, A))}`] },
          { value: m * m, why: "That's the square. You still need to take the root.", mistake: "stopped-early", work: [`${num(L * L)} − ${num(A * A)} = ${num(m * m)}`] },
        ],
        typed: { unit: "units", hint: "The distance from E₀ is the long side of a right triangle. Which sides do you already know?" },
        solution: [`The distance from E₀ is √(A² + (με)²) = ${L}.`, `So (με)² = ${L}² − ${A}² = ${num(L * L)} − ${num(A * A)} = ${num(m * m)}.`, `The root is ${m}.`],
        sense: `To check, √(${num(A * A)} + ${num(m * m)}) = ${L}.`,
        proof: () => solve((z) => mixture(A, z, true)[0] - L, 0, L),
      };
      const gap = kind === 1, value = gap ? 2 * L : L;
      return {
        question: `${facts}, and ${side} is ${m} units. ${gap ? "How far apart are the two levels" : `How many units ${r.chance(0.5) ? "above E₀ is the upper" : "below E₀ is the lower"} level`}?`,
        right: { value, why: `√(${A}² + ${m}²) = √${num(L * L)} = ${L}${gap ? `. One level is ${L} above E₀ and the other is ${L} below, so they're ${2 * L} apart` : ""}.` },
        wrong: [
          { value: gap ? 2 * (A + m) : A + m, why: "You just added the leak and the field. But they act at right angles, like the short sides of a triangle.", mistake: "added-plainly", work: [`${A} + ${m} = ${A + m}`, ...(gap ? [`2 × ${A + m} = ${2 * (A + m)}`] : [])] },
          { value: gap ? L : 2 * L, why: gap ? "That's from E₀ to one of the levels. The other one is just as far away on the other side." : "That's from one level to the other. The question asks for the distance from E₀.", mistake: "half-the-gap", work: [gap ? `√(${num(A * A)} + ${num(m * m)}) = ${L}` : `2 × √(${num(A * A)} + ${num(m * m)}) = ${2 * L}`] },
          { value: L * L, why: "That's the square. You still need to take the root.", mistake: "stopped-early", work: [`${num(A * A)} + ${num(m * m)} = ${num(L * L)}`] },
          { value: gap ? 2 * m : m, why: "That's what the field would do if nothing could leak from side to side. The leak matters too.", mistake: "one-part", work: [gap ? `2 × ${m} = ${2 * m}` : `The field moves it by ${m}.`] },
        ],
        typed: { unit: "units", hint: "Think of a right triangle with the leak and the field as its short sides." },
        solution: ["The levels are at E₀ ± √(A² + (με)²).", `√(${num(A * A)} + ${num(m * m)}) = √${num(L * L)} = ${L}.`, ...(gap ? [`The gap between the two levels is twice that, ${2 * L}.`] : [])],
        sense: `${L} is more than ${Math.max(A, m)} and less than ${A + m}, as the long side has to be.`,
        proof: () => (gap ? mixture(A, m, true)[0] - mixture(A, m, false)[0] : mixture(A, m, true)[0]),
      };
    }
    if (level === 2) {
      if (r.chance(0.55)) {
        const F = r.int(3, 50) / 10, m = PER_MV * F, L = Math.hypot(LINK, m), value = (2 * L) / 4.14, who = r.pick(["A beam of ammonia flies", "Some thin ammonia gas sits", "Ammonia molecules drift"]);
        return {
          question: `${who} between two plates with a field of ${num(F)} million volts per meter. The link is 50 millionths of an eV, and each million volts per meter adds 30.6 millionths to με. What frequency lifts a molecule from II to I there, in gigahertz? (h is 4.14 millionths of an eV per gigahertz.)`,
          right: { value, why: `με = 30.6 × ${num(F)} = ${num(m)}, so the long side is √(50² + ${num(m)}²) = ${num(L, 4)}. The gap is twice that, and ${num(2 * L, 4)} ÷ 4.14 = ${num(value)}.` },
          wrong: [
            { value: value / 2, why: "You used the distance from E₀ to one level. The photon has to cover the whole gap.", mistake: "half-the-gap", work: [`${num(L, 4)} ÷ 4.14 = ${num(value / 2)}`] },
            { value: (2 * (LINK + m)) / 4.14, why: "You just added the leak and the field. But they're the short sides of a right triangle.", mistake: "added-plainly", work: [`50 + ${num(m)} = ${num(LINK + m)}`, `2 × ${num(LINK + m)} ÷ 4.14 = ${num((2 * (LINK + m)) / 4.14)}`] },
            { value: 100 / 4.14, why: "That's the frequency without a field. The field pushes the levels farther apart.", mistake: "one-part", work: ["2 × 50 ÷ 4.14 = 24.2"] },
            { value: (2 * m) / 4.14, why: "You left out the leak, which also keeps the levels apart.", mistake: "one-part", work: [`2 × ${num(m)} ÷ 4.14 = ${num((2 * m) / 4.14)}`] },
          ],
          typed: { unit: "gigahertz", hint: "Find με in this field, then the long side, then the gap, and then the frequency." },
          solution: [`In this field με = 30.6 × ${num(F)} = ${num(m)} millionths of an eV.`, `The levels are √(50² + ${num(m)}²) = ${num(L, 4)} above and below E₀.`, `The gap is 2 × ${num(L, 4)} = ${num(2 * L, 4)}.`, `The frequency is ${num(2 * L, 4)} ÷ 4.14 = ${num(value)} gigahertz.`],
          sense: "Without a field it would be 24.2 gigahertz, and a field can only raise it.",
          proof: () => (mixture(LINK, m, true)[0] - mixture(LINK, m, false)[0]) / 4.14,
        };
      }
      const A = r.pick([20, 25, 40, 50, 60, 80, 100]), part = r.pick([0.06, 0.08, 0.1, 0.12, 0.15]), m = round(A * part, 4), value = (m * m) / (2 * A), up = r.chance(0.5);
      return {
        question: `In a weak field, με is ${num(m)} for a molecule whose link is ${A}, both in millionths of an eV. By how much does the field make the energy of state ${up ? "I rise" : "II fall"}?`,
        right: { value, why: `In a weak field a level moves by (με)²/(2A) = ${num(m * m)} ÷ ${2 * A} = ${num(value)}.` },
        wrong: [
          { value: m, why: "That would be right if the nitrogen were stuck on one side. Here the field first has to make the molecule lean, and a weak field makes it lean only a little.", mistake: "added-plainly", work: [`με = ${num(m)}`] },
          { value: 2 * value, why: `You left out the 2 on the bottom. This is the dipole times the field, but half of that went into creating the dipole.`, mistake: "one-part", work: [`${num(m * m)} ÷ ${A} = ${num(2 * value)}`] },
          { value: m / (2 * A), why: "You forgot the square. The field creates the dipole and then pulls on it, so it counts twice.", mistake: "wrong-power", work: [`${num(m)} ÷ ${2 * A} = ${num(m / (2 * A))}`] },
        ],
        typed: { unit: "millionths of an eV", hint: "In a weak field, the root √(A² + (με)²) is only slightly larger than A. By how much?" },
        solution: [`The level is √(A² + (με)²) from E₀. Without a field it's A from E₀.`, `When με is small, the root is about A + (με)²/(2A).`, `So the change is ${num(m * m)} ÷ ${2 * A} = ${num(value)} millionths of an eV.`],
        sense: `To check, √(${num(A * A)} + ${num(m * m)}) = ${num(Math.hypot(A, m), 6)}. Twice the field would move the level four times as far.`,
        proof: () => mixture(A, m, true)[0] - A,
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const k = r.pick([1.2, 1.25, 1.5, 1.75, 2, 2.5, 3, 4, 5]), A = r.pick([20, 25, 30, 40, 50, 60, 75, 100]), value = (A * Math.sqrt(k * k - 1)) / PER_MV;
      if (value > 8) return null;
      return {
        question: `A molecule has the same dipole as ammonia, and its link is ${A} millionths of an eV. You want a field that makes the gap between its two levels ${num(k)} times as large as it is without a field. How many million volts per meter does that take? (For this dipole, each million volts per meter adds 30.6 millionths of an eV to με.)`,
        right: { value, why: `The long side has to be ${num(k)} × ${A} = ${num(k * A)}. So με = √(${num((k * A) ** 2, 5)} − ${num(A * A)}) = ${num(value * PER_MV)}, and dividing by 30.6 gives ${num(value)}.` },
        wrong: [
          { value: (A * k) / PER_MV, why: `You let the field alone make up the whole ${num(k * A)}. But the leak is still there and does part of it.`, mistake: "one-part", work: [`${num(k * A)} ÷ 30.6 = ${num((k * A) / PER_MV)}`] },
          { value: (A * (k - 1)) / PER_MV, why: `You let the field just add the missing ${num((k - 1) * A)}. But at first a field moves the levels much less than that.`, mistake: "added-plainly", work: [`${num(k * A)} − ${A} = ${num((k - 1) * A)}`, `${num((k - 1) * A)} ÷ 30.6 = ${num(((k - 1) * A) / PER_MV)}`] },
          { value: value * PER_MV, why: "That's με in millionths of an eV. You still have to turn it into a field.", mistake: "stopped-early", work: [`√(${num((k * A) ** 2, 5)} − ${num(A * A)}) = ${num(value * PER_MV)}`] },
        ],
        typed: { unit: "million volts per meter", hint: "The gap is twice the long side, so if the gap grows by some factor, the long side does too. One of the short sides is the link." },
        solution: [`Without a field the long side is just the link, ${A}. It has to become ${num(k)} × ${A} = ${num(k * A)}.`, `(με)² = ${num(k * A)}² − ${A}² = ${num((k * A) ** 2 - A * A, 5)}, so με = ${num(value * PER_MV)} millionths of an eV.`, `Each million volts per meter gives 30.6 of those, so the field is ${num(value * PER_MV)} ÷ 30.6 = ${num(value)} million volts per meter.`],
        sense: "In dry air you get sparks at about 3 million volts per meter. A vacuum can take more, which is one reason the beam flies through one.",
        proof: () => solve((F) => mixture(A, PER_MV * F, true)[0] - k * A, 0, 60),
      };
    }
    if (kind === 1) {
      const F = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3]), A = r.pick([30, 40, 50, 60, 80]), m = PER_MV * F, L = Math.hypot(A, m), low = r.chance(0.6), value = 50 * (1 + (low ? 1 : -1) * (m / L));
      return {
        question: `A molecule has the same dipole as ammonia and a link of ${A} millionths of an eV. It's in state ${low ? "II, the lower" : "I, the upper"} one, in a field of ${num(F)} million volts per meter, which makes με ${num(m)} millionths of an eV. What's the chance, in percent, of finding the nitrogen on the side where the field lowers the energy?`,
        right: { value, why: `The average dipole is με/√(A² + (με)²) = ${num(m)} ÷ ${num(L, 4)} = ${num(m / L, 4)} of the full one, and it points ${low ? "along" : "against"} the field. That's the difference between the two chances, so the side with lower energy gets ${num(value)} percent.` },
        wrong: [
          { value: 100 - value, why: `That's for state ${low ? "I. State II leans toward the side with lower energy" : "II. State I leans toward the side with higher energy, and that's why its own energy goes up"}.`, mistake: "one-direction", work: [`(1 ${low ? "−" : "+"} ${num(m / L, 4)}) ÷ 2 = ${num(1 - value / 100)}`] },
          { value: 100 * (m / L), why: "That's the difference between the two chances. They also have to add up to 1, and that gives you each of them.", mistake: "stopped-early", work: [`${num(m)} ÷ ${num(L, 4)} = ${num(m / L)}`] },
          { value: 50, why: "That's true without a field, but the field makes the molecule lean.", mistake: "one-part", work: ["Both sides are alike, so it's half and half."] },
          { value: 50 * (1 + (low ? 1 : -1) * Math.min(1, m / A)), why: `You divided by the link alone, which only works in a weak field. In a stronger one the lean grows more slowly.`, mistake: "grows-on", work: [`${num(m)} ÷ ${A} = ${num(m / A)}`] },
        ],
        typed: { unit: "%", hint: "The average dipole, as a share of the full one, is με divided by the long side. That's the difference between the two chances, and their sum is 1." },
        solution: [`The long side is √(${num(A * A)} + ${num(m * m, 4)}) = ${num(L, 4)}.`, `The slope of the energy against the field gives the average dipole, μ × ${num(m)} ÷ ${num(L, 4)} = ${num(m / L, 4)} μ.`, `The dipole is +μ on one side and −μ on the other, so ${num(m / L, 4)} is also the difference between the two chances.`, `Their sum is 1. So the larger chance is (1 + ${num(m / L, 4)}) ÷ 2 = ${num((1 + m / L) / 2)} and the smaller one is ${num((1 - m / L) / 2)}.`, `State ${low ? "II leans toward the side with lower energy" : "I leans toward the side with higher energy"}, so the answer is ${num(value)} percent.`],
        sense: "In a huge field it would be 100 percent for II and 0 for I, because the nitrogen would be stuck on one side.",
        proof: () => 100 * mixture(A, m, !low)[1],
      };
    }
    const F = r.pick([1, 1.5, 2, 2.5, 3]), d = r.pick([4, 5, 6, 8]), length = r.pick([0.3, 0.4, 0.5, 0.6]), v = r.pick([400, 500, 600, 700]), m = PER_MV * F, L = Math.hypot(LINK, m), rise = L - LINK, force = (rise * 1.6e-25) / (d / 1000), a = force / 2.83e-26, t = length / v, value = 100 * 0.5 * a * t * t;
    if (value < 0.2 || value > 8) return null;
    return {
      question: `Between the rods the field grows from 0 on the axis to ${num(F)} million volts per meter at a distance of ${d} millimeters, where με is ${num(m)} millionths of an eV. The link is 50 millionths of an eV. The rods are ${num(length)} meters long, and ammonia flies along them at ${v} m/s. Treat the push as constant, at its average size. How many centimeters does it move a molecule sideways during the flight? (One millionth of an eV is 1.6 × 10⁻²⁵ joules, and a molecule has a mass of 2.83 × 10⁻²⁶ kg.)`,
      right: { value, why: `The energy changes by √(50² + ${num(m)}²) − 50 = ${num(rise)} millionths of an eV over ${d} mm. That's a push of ${num(force)} N, and in ${many(1000 * t, "thousandth of a second", "thousandths of a second")} it moves the molecule ${num(value)} cm.` },
      wrong: [
        { value: (value * m) / rise, why: `You let the energy change by the full με. But the level only moves by the long side minus the link.`, mistake: "added-plainly", work: [`${num(m)} × 1.6 × 10⁻²⁵ ÷ ${num(d / 1000)} = ${num((m * 1.6e-25) / (d / 1000))} N`, `This gives ${num((value * m) / rise)} cm.`] },
        { value: (value * L) / rise, why: "You used the full height of the level. A push comes from how the energy changes along the way, not from how large it is.", mistake: "energy-is-push", work: [`${num(L)} × 1.6 × 10⁻²⁵ ÷ ${num(d / 1000)} = ${num((L * 1.6e-25) / (d / 1000))} N`, `This gives ${num((value * L) / rise)} cm.`] },
        { value: 2 * value, why: "You left out the ½ in ½ a t². The molecule starts out with no sideways motion.", mistake: "one-part", work: [`a t² = ${num((2 * value) / 100)} m`] },
      ],
      typed: { unit: "cm", hint: "How much does the energy change on the way out? Divide that by the distance to get the push. Then use a = F/m and ½ a t²." },
      solution: [
        `At ${d} mm the level is √(50² + ${num(m)}²) = ${num(L)} from E₀, and on the axis it's 50. So the energy changes by ${num(rise)} millionths of an eV, or ${num(rise * 1.6e-25)} joules.`,
        `The push is that energy divided by the distance, ${num(rise * 1.6e-25)} ÷ ${num(d / 1000)} = ${num((rise * 1.6e-25) / (d / 1000))} N.`,
        `The acceleration is ${num((rise * 1.6e-25) / (d / 1000))} ÷ (2.83 × 10⁻²⁶) = ${num((rise * 1.6e-25) / (d / 1000) / 2.83e-26)} m/s².`,
        `The time between the rods is ${num(length)} ÷ ${v} = ${num(t)} s.`,
        `½ × a × t² = ${num(value / 100)} m, or ${num(value)} cm.`,
      ],
      sense: `Compared with ${d} mm that's ${value * 10 > d ? "plenty. Molecules in state II get pulled out to the rods, and those in state I are kept near the axis" : "not much yet. Longer rods or a stronger field would sort better"}.`,
      proof: () => { const step = 1e-3 / 1000, slope = ((mixture(LINK, m, true)[0] - mixture(LINK, 0, true)[0]) * 1e-6 * 1.602e-19) / (d / 1000); return 100 * moving({}, () => [slope / 2.83e-26, 0], (b) => b.t >= t, step).x; },
    };
  },
};

const sorting: Idea = {
  id: "sorting", name: "Sorting with an uneven field", concept: true,
  spot: "Molecules or atoms fly through a field. You're asked which way they go, whether they split, or what kind of field you need.",
  teach: [
    "Put a ball on a table. If the table is level the ball stays put, no matter how high the table is. Tilt it, and the ball rolls to where its energy is lower. So to get a push you need a slope, and height alone won't do it.",
    "For a molecule in an electric field, the height of the table is its energy, and that depends on its state. State I has more energy where the field is strong, so a strong field is a hill for it, and it rolls away toward weak field. State II has less energy in a strong field, so for it the strong field is a valley, and it rolls in.",
    "Now build a field that's zero on the axis and grows outward on all sides. Four rods do that, charged alternately plus and minus. For state I the axis is the bottom of a bowl, so these molecules stay in the beam. For state II the axis is the top of a hill, so they roll outward and are lost. It's one field, but the two states see different landscapes.",
    "It doesn't matter which way the field points, because the energy depends on its square. All that counts is where it's strong and where it's weak.",
  ],
  see: {
    demo: { plot: "ammoniafield" },
    guess: "Think of the field axis as a walk outward from the middle, between the rods. For which state does it lead uphill, and for which one downhill? And is it steep right at the start? Make a guess, then look at the curves for states I and II.",
    saw: "State I goes up and state II goes down, so I gets pushed back and II gets pulled out. At zero field both curves are flat, so the push is weak near the axis and grows on the way out.",
  },
  plan: [
    "Find the state. State I has more energy in a strong field, and state II has less.",
    "Find where the field is strong and where it's weak. If it's the same everywhere, there's no push.",
    "The push points toward lower energy, so I goes to weak field and II goes to strong field.",
    "Only the strength of the field matters, not its direction.",
  ],
  say: {
    ask: "How can one field push some ammonia molecules inward and pull others outward, when they're all the same substance?",
    points: ["They are in two different states", "In a field the energy of state I goes up and that of state II goes down", "A push points toward lower energy", "So I goes to where the field is weak, and II goes to where it's strong"],
    model: "They're the same kind of molecule, but they aren't in the same state. In a field the energy of state I goes up and the energy of state II goes down, and everything gets pushed toward lower energy. So state I goes to where the field is weak, and state II goes to where it's strong. Between the four rods the field is weakest on the axis, so I stays in the beam and II gets pulled out.",
  },
  step: "Sort them",
  before: { lesson: "conservative-forces", what: "a force is the slope of the energy" },
  make: fromCases({
    1: [
      (r) => {
        const V = r.pick(["1 million", "3 million", "half a million", "2 million"]), rest = r.pick(["two large flat plates", "two wide, parallel sheets of metal", "the plates of a large flat capacitor"]);
        return {
          question: `A beam of ammonia flies between ${rest}. The field there is ${V} volts per meter, and it's the same everywhere. What happens to the beam?`,
          right: ["It goes straight on and doesn't split", "Each state has the same energy everywhere between the plates. With no slope there's no push."],
          wrong: [["It splits, because such a strong field pushes hard", "A strong field does change the energies a lot. But it changes them by the same amount everywhere, so there's no push.", "energy-is-push"], ["It bends toward one plate, because the field pulls on the charges", "It pulls just as hard on the plus side as on the minus side, and in an even field those two pulls cancel.", "one-part"]],
          solution: ["Ask how the energy of a molecule changes from place to place.", "The field is the same everywhere, so the energy is too, both for state I and for state II.", "A push is the slope of the energy. Here there isn't one, so the beam goes straight on."],
          sense: "A ball on a high, level shelf doesn't roll either.",
          because: "The plus side and the minus side of the molecule feel the same field, so the two forces are equal and opposite in either state.",
        };
      },
      (r) => {
        const one = r.chance(0.5), what = r.pick(["a small charged ball with a strong field around it", "a sharp tip that makes a strong field around it", "a thin charged wire with a strong field near it"]);
        return {
          question: `An ammonia molecule in state ${one ? "I, the upper one," : "II, the lower one,"} flies past ${what}. Which way is it pushed?`,
          right: [one ? "Away, toward weak field" : "Closer, toward strong field", one ? "In a field the energy of state I goes up, and it gets pushed to where its energy is lower." : "In a field the energy of state II goes down, and it gets pushed to where its energy is lower."],
          wrong: [[one ? "Closer, toward strong field" : "Away, toward weak field", `That's what happens to state ${one ? "II, whose energy goes down" : "I, whose energy goes up"} in a field.`, "one-direction"], ["Nowhere, because it's neutral", "The total charge is zero, but its energy still depends on the field, and the field changes from place to place.", "neutral-no-push"]],
          solution: [`State ${one ? "I has the energy E₀ + √(A² + μ²ε²), which goes up" : "II has the energy E₀ − √(A² + μ²ε²), which goes down"} as the field grows.`, `So for this molecule, the strong field is a ${one ? "hill" : "valley"}.`, `It gets pushed downhill, ${one ? "away from the strong field" : "into the strong field"}.`],
          sense: "Dust and bits of paper act like state II. They lean along the field and get pulled to the comb.",
          because: one ? "On average its dipole leans against the field, so the end nearer to the strong field gets pushed away." : "On average its dipole leans along the field, so the end nearer to the strong field gets pulled in.",
        };
      },
      (r) => {
        const which = r.chance(0.5);
        return {
          question: `Ammonia flies along the axis between four long rods, charged alternately plus and minus. The field is zero on the axis and grows outward on every side. Which molecules ${which ? "stay in the beam" : "are lost from the beam"}?`,
          right: [which ? "Those in the upper state I" : "Those in the lower state II", which ? "Their energy is lowest where there's no field, so they get pushed back toward the axis from every side." : "Their energy goes down in a strong field, so they get pulled out toward the rods."],
          wrong: [[which ? "Those in the lower state II" : "Those in the upper state I", which ? "Their energy goes down in a strong field, so they get pulled out, away from the axis." : "Their energy goes up in a strong field, so they get pushed back toward the axis and stay.", "one-direction"], [which ? "All of them, because there's no field on the axis" : "None, because the molecules are neutral", which ? "Hardly any molecule flies exactly on the axis. Slightly off it there is a field, and it grows outward." : "A neutral molecule does feel a push where the field is uneven, and it is here.", which ? "one-part" : "neutral-no-push"]],
          solution: ["On the axis the field is zero, and it grows outward.", "State I has more energy in a field, so for it the axis is the bottom of a bowl.", "State II has less energy in a field, so for it the axis is the top of a hill.", `${which ? "So state I stays, while state II rolls outward and is lost" : "So state II rolls outward and is lost, while state I stays"}.`],
          sense: "That's lucky, because the upper state is the one we want to keep.",
          because: "Put a small hole behind the rods and a detector that can tell the states apart, and nearly all the molecules that arrive are in the upper one.",
        };
      },
      (r) => {
        const change = r.pick(["All the plus rods are made minus, and all the minus rods plus", "The two poles of the battery that charges the rods are swapped"]);
        return {
          question: `${change}. So everywhere between the four rods the field points the opposite way, but it's just as strong as before. What happens to the sorting?`,
          right: ["Nothing changes, and state I still stays on the axis", "The energies depend on the square of the field, so its direction doesn't matter."],
          wrong: [["Now state II stays and state I is lost", "That would be true if the energy went as the field itself. But it goes with μ²ε², and a square doesn't care about the sign.", "wrong-power"], ["Now nothing gets sorted anymore", "The field still gets stronger as you go out from the axis, and that's all the sorting needs.", "one-part"]],
          solution: ["The energies are E₀ ± √(A² + μ²ε²), so the field appears only as a square.", "Turning it around doesn't change the energy anywhere.", "So the hills and valleys are the same, and so are the pushes."],
          sense: "Even a field that swings back and forth would sort them.",
          because: "On average the molecule has no fixed direction of its own. It leans according to the field, so when the field turns around, the lean does too.",
        };
      },
    ],
    2: [
      (r) => {
        const p = r.pick(["perfectly tuned", "very cold", "made of pure copper"]);
        return {
          question: `Somebody builds a maser but leaves out the rods. The box is ${p}, and ordinary ammonia streams in. Why doesn't a field build up?`,
          right: ["Slightly more molecules are in the lower state than in the upper one", "For every photon given, one gets absorbed, and then a few more. So the wave can only get weaker."],
          wrong: [["Without the field of the rods, the molecules have no energy to give away", "Those in state I have their energy with or without the rods. The rods don't add any. They only sort.", "jobs-mixed"], ["Without the rods, the box can't be tuned to the molecules anymore", "The tuning depends on the box and the gap 2A. The rods have nothing to do with it.", "jobs-mixed"]],
          solution: ["The rods don't give the molecules energy. They remove the ones in the lower state.", "Without them, 501 out of 1,000 are below and 499 above, the way heat leaves them.", "The wave brings down upper ones and lifts lower ones with the same chance, so overall it loses."],
          sense: "For the wave, only the difference between above and below counts.",
          because: "A wave can only gain energy from a surplus in the upper state, and heat never leaves one there.",
        };
      },
      (r) => {
        const where = r.pick(["in a field-free space behind the rods", "in the gap between the rods and the box", "in a long empty tube"]);
        return {
          question: `The sorted beam leaves the rods, and the field slowly fades to zero. Then the beam flies ${where}. What state are the molecules in now?`,
          right: ["Still in the upper state I, now with the energy E₀ + A", "Because the field fades slowly, each molecule stays in its level while the level moves back."],
          wrong: [["Half and half again, because the field that kept them apart is gone", "The field wasn't holding them in that state. It only removed the others, and nothing here knocks them down.", "jobs-mixed"], ["In the lower state, because they fall down without a field", "With no field and no light, nothing links the two states. Falling by themselves takes a month or more.", "one-part"]],
          solution: ["In a field the upper level is at E₀ + √(A² + μ²ε²). As the field fades, it goes back to E₀ + A.", "Slowly means slowly compared with the rhythm of 24 billion swings a second. Then a molecule stays in the level it's in.", "In the vacuum there are no bumps and no wave of the right frequency, so nothing brings it down."],
          sense: "It carries its energy like a wound-up spring until the box lets it out.",
          because: "In empty space an upper molecule falls by itself only after a month or more, and the flight takes about a thousandth of a second.",
        };
      },
      (r) => {
        const [thing, handle] = r.pick([["cesium atoms", "They act like tiny magnets"], ["hydrogen atoms", "They act like tiny magnets"], ["silver atoms", "They act like tiny magnets"]] as const);
        return {
          question: `You want to sort ${thing} into two states. ${handle}, and in a magnetic field the energy of one state goes up while the energy of the other goes down. What do you need?`,
          right: ["A magnet whose field changes strongly from place to place", "The push is the slope of the energy, so the field has to be uneven, just as it is between the rods."],
          wrong: [["The strongest magnet you can get, with a perfectly even field", "An even field changes both energies, but by the same amount everywhere, so nothing gets pushed.", "energy-is-push"], ["Nothing helps, because atoms are neutral", "A magnetic field acts on their magnetism, not on a charge. And even for charges, neutral only means the total is zero.", "neutral-no-push"]],
          solution: ["It's the same idea with a different handle. The energy depends on the state and on the field.", "A push needs a slope, so the field has to be uneven.", "Then one state gets pushed toward strong field and the other toward weak field."],
          sense: "In 1922 Otto Stern and Walther Gerlach did this with silver, using a magnet with a sharp edge facing a groove.",
          because: "Between the flat poles of an even magnet these beams go straight on, but between uneven poles you can see them split.",
        };
      },
      (r) => {
        const far = r.pick(["one millimeter", "half a millimeter", "two millimeters"]);
        return {
          question: `Close to the axis between the four rods, με is much smaller than A, and the field grows in proportion to the distance from the axis. One molecule in state I is ${far} off the axis, and another is twice as far off. How do the pushes back toward the axis compare?`,
          right: ["The second one is pushed twice as hard", "The energy goes as the square of the field, so as the square of the distance. The slope of a square grows in proportion to the distance, as with a spring."],
          wrong: [["The second one is pushed four times as hard", "Its energy has gone up four times as much. But the push is the slope of the energy, and that's only twice as large.", "energy-is-push"], ["Both are pushed equally hard", "The field grows evenly, but the energy grows as its square, so the hill gets steeper on the way out.", "wrong-power"]],
          solution: ["In a weak field the energy of state I goes up by μ²ε²/(2A).", "The field ε goes as the distance r, so the energy goes as r².", "The push is the slope of the energy. The slope of r² is 2r, so it's twice as large at twice the distance."],
          sense: "It's like a spring that pulls toward the axis, so the molecules swing from side to side on their way through.",
          because: "Try numbers. At distances 0, 1, 2 and 3 the energy is 0, 1, 4 and 9. It rises by 1, then by 3, then by 5, so the steps grow evenly.",
        };
      },
    ],
    3: [
      (r) => {
        const factor = r.pick([[4, "four"], [10, "ten"], [20, "twenty"]] as const);
        return {
          question: `Another molecule has the same dipole μ as ammonia, but its link A is ${factor[1]} times as large. The field is weak in both cases. How well do the same rods sort this one?`,
          right: [`${factor[0] === 4 ? "Four" : factor[0] === 10 ? "Ten" : "Twenty"} times less well, because the push is ${factor[1]} times weaker`, "In a weak field the energy moves by μ²ε²/(2A). A stronger leak makes the molecule stiffer, so it leans less."],
          wrong: [[`${factor[0] === 4 ? "Four" : factor[0] === 10 ? "Ten" : "Twenty"} times better, because its two levels are farther apart`, "The distance between the levels isn't a push. It even makes it harder for the field to shift the mixture.", "energy-is-push"], ["Just as well, because the dipole is the same", "μ is the dipole when the nitrogen is stuck on one side. The average dipole in the field is μ²ε/A, and that's smaller.", "one-part"]],
          solution: ["In a weak field a level moves by μ²ε²/(2A).", `A is on the bottom, so with an A ${factor[1]} times as large, the hill is ${factor[1]} times lower and its slope is ${factor[1]} times weaker.`, "In words, the leak wants the nitrogen evenly on both sides, and the stronger the leak, the less the field can do."],
          sense: "Ammonia is so easy to sort because its gap is so small.",
          because: `In a weak field the average dipole is μ × με/A. With the larger A it's ${factor[1]} times smaller, and that dipole is what the field pushes on.`,
        };
      },
      (r) => {
        const n = r.pick([2, 3]), word = n === 2 ? "twice" : "three times";
        return {
          question: `You charge the rods to ${word} the voltage, and the field is still weak everywhere (με much smaller than A). How does the push on a molecule at a given spot change?`,
          right: [`It becomes ${n === 2 ? "four" : "nine"} times as strong`, "The field creates the dipole and then pulls on it, so it counts twice."],
          wrong: [[`It becomes ${n === 2 ? "twice" : "three times"} as strong`, "That would be true for a dipole of fixed size. But here the dipole grows with the field too.", "wrong-power"], ["It stays the same, because the field has the same shape", "The shape is the same, but every slope in the energy has gotten steeper.", "one-part"]],
          solution: ["The energy moves by μ²ε²/(2A), which goes as the square of the field.", `With ${word} the field, every height in the energy landscape is ${n * n} times as large.`, `So every slope is ${n * n} times as steep, and the push is ${n * n} times as strong.`],
          sense: "In a very strong field this stops. Once the nitrogen is stuck on one side the dipole can't grow anymore, so the push only grows as fast as the field does.",
          because: `Think of the dipole. It's ${n} times as large, and it sits in a field whose unevenness is ${n} times as large. ${n} × ${n} = ${n * n}.`,
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), side = r.pick(["on top", "below"]);
        return {
          question: `${who} has a trick that puts every molecule into the state "nitrogen certain to be ${side}" right before the rods. The field of the rods comes on slowly. What will the rods do with this beam?`,
          right: ["Half of the molecules are kept and half are lost", "A molecule that's certain to be on one side is an equal mixture of I and II. The rods sort by level, and each level gets half."],
          wrong: [["All are kept, because they're all in the same state", "They are all in the same state, but it isn't one of the two states that the rods can tell apart.", "one-part"], ["All are lost, because the nitrogen is on the side that gets pulled", "The nitrogen doesn't stay on that side. It flips back and forth 24 billion times a second, and the rods only feel the average.", "one-part"]],
          solution: ["The rods push according to the energy in the field, and that belongs to states I and II.", "With the nitrogen certain to be on one side, one of the arrows C₁ and C₂ has length 1 and the other is 0. State I is their difference and II is their sum, each divided by √2, so both amplitudes are 1/√2 long.", "Each state has a chance of one half. So half of the beam gets pushed to the axis, and the other half gets pulled out."],
          sense: "It's like sorting sideways spins with an upright magnet, where half go up and half go down.",
          because: "Before the rods its average energy is E₀, exactly midway between the two levels. That's only possible if both levels are equally likely.",
        };
      },
      (r) => {
        const which = r.pick(["exactly on the axis", "exactly along the axis, straight as an arrow,"]);
        return {
          question: `A molecule in the lower state II flies ${which} between the four rods. Will the rods remove it?`,
          right: ["Not if it stays exactly there, but any tiny step to the side will grow", "On the axis the slope is zero. But for state II it's the top of a hill, and nothing stays on a hilltop for long."],
          wrong: [["Yes, because state II always gets pushed outward", "Right on the axis there's no push, because the energy is level there. The push only starts to the side of it.", "energy-is-push"], ["No, and it will also stay if it's slightly off the axis", "Slightly off the axis the slope isn't zero anymore. For state II it leads outward, and it gets steeper.", "one-part"]],
          solution: ["The energy of II is highest where the field is zero, and that's on the axis.", "At the very top of a hill the ground is level, so there's no push right there.", "But next to the top the slope leads down, away from the axis, and it gets steeper the farther out you go."],
          sense: "That's why the rods have to be long enough. Molecules that start out close to the axis need some time to get away.",
          because: "The push grows in proportion to the distance from the axis. So a small distance grows faster and faster, like the lean of a pencil standing on its tip.",
        };
      },
      (r) => {
        const goal = r.pick(["to study how the lower state absorbs waves", "to test a new detector"]);
        return {
          question: `This time you want a beam of molecules in the lower state II, ${goal}. What field gathers these on the axis?`,
          right: ["One that's strongest in the middle, like the field near a thin charged wire along the beam", "State II goes to where the field is strong, so the strong place has to be in the middle."],
          wrong: [["The same four rods with plus and minus swapped", "The strength of the field is the same as before, zero on the axis, so state II still gets pulled outward.", "wrong-power"], ["The same four rods with a much stronger field", "That only pulls state II out of the beam faster.", "more-is-better"]],
          solution: ["State II has its lowest energy where the field is strongest.", "So the field has to be strongest in the middle of the beam and weaker outside.", "The field near a thin charged wire is like that. Molecules in state II circle around the wire, and those in state I get pushed away."],
          sense: "The four rods gather state I and scatter state II, and a wire does the opposite.",
          because: "In a region with no charges in it, the field strength can have a lowest point but never a highest one. So something charged has to sit in the middle, such as the wire.",
        };
      },
    ],
  }),
};

/** ħ as the lesson takes it. */
const HB = 1.05e-34;
/** Molecules that fly through a box: one of them, many of them, and the dipole in 10⁻³⁰ coulomb meters. */
const DIPOLES = [
  ["An ammonia molecule", "Ammonia molecules", 4.9], ["An ammonia molecule", "Ammonia molecules", 4.9], ["A relative of ammonia", "Molecules related to ammonia", 3], ["A molecule with a larger dipole", "Molecules with a larger dipole", 6],
  ["A molecule with a smaller dipole", "Molecules with a smaller dipole", 2], ["A molecule with a very large dipole", "Molecules with a very large dipole", 10],
] as const;
/** The angle με T/2ħ, for μ in 10⁻³⁰ coulomb meters and T in thousandths of a second. */
const angleOf = (mu: number, field: number, ms: number): number => (mu * 1e-33 * field * ms) / (2 * HB);
/** The field that brings a molecule surely down once, found without the formula: at a third of it, 30°, one quarter must be down. */
const findField = (mu: number, ms: number, near: number): number => solve((e) => 0.25 - down(angleOf(mu, e, ms) / 3), near * 0.2, near * 1.8);

const flipTime: Idea = {
  id: "flip-time", name: "How long, and how strong",
  spot: "A molecule flies through a tuned box. You're given the field, the time, the length or the speed, and you're asked for another one of them, or for the share that goes down.",
  teach: [
    "Turn a big, stiff wheel by a quarter turn with your hand on its rim. It moves only while you push, and pushing twice as hard turns it twice as fast. So you can push hard for a short time or gently for a long time, because what counts is push times time. If you keep going, you turn it past the quarter, and eventually it's upside down.",
    "In a tuned box the molecule has an angle like that, με t/2ħ. It grows steadily with the field and with the time, and the chance to be down is the square of its sine. That's 0 at the start, 1 at 90°, and 0 again at 180°.",
    "So to be sure a molecule goes down, field times time has to have one fixed value, ε t = πħ/μ. For ammonia that's 0.0000673 volts per meter times seconds. If it stays 0.0002 seconds, you need 0.34 volts per meter. If it stays ten times as long, a tenth of that is enough.",
    "Why is there a ½ in the angle? The field swings, and a swing is two clock hands turning opposite ways. Only the one that keeps up with the molecule does any work.",
  ],
  see: {
    demo: { plot: "flip" },
    guess: "Let state 1 be the upper one. When the difference in energy is 0, the box is in tune. A link of 0.2 empties the upper state at a certain time. When will it be empty with a link of 0.4? And is it a good idea to stay twice as long as that?",
    saw: "With 0.2 it's empty at 7.85, and with 0.4 at 3.93, so twice the field takes half the time. And at 7.85 with a link of 0.4, all the molecules are back up.",
  },
  plan: [
    "The time in the box is length ÷ speed.",
    "The angle is με t/2ħ. The molecule is first certain to be down at 90°, so ε t = πħ/μ.",
    "If the field or the time isn't the best one, the angle is 90° times the ratio. The chance is its sine squared.",
    "Check that a longer stay needs a weaker field.",
  ],
  say: {
    ask: "A molecule stays in the box too long. Why does it end up with its energy again?",
    points: ["The same wave links the two states in both directions", "The chance to be down is the sine squared of an angle that grows as field times time", "At 90° it's certain to be down, and at 180° it's back up", "So the field has to fit the time"],
    model: "The wave doesn't know up from down. It links the two states equally in both directions. At first it brings the molecule from the upper state to the lower one. The chance goes as the square of a sine, and at 90° the molecule is certain to be down. If it stays longer, the same wave lifts it back up, and it takes its photon back out of the box. So I have to choose a field that fits the time, or let the molecule out at the right moment.",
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
          question: `${one} (μ = ${dip}) spends ${many(T, "second")} in a tuned box. How strong does the field have to be, in volts per meter, to make sure that it goes down? Use ε = πħ/(μT), with ħ = 1.05 × 10⁻³⁴.`,
          right: { value, why: `πħ = 3.30 × 10⁻³⁴, and μT = ${num(mu)} × 10⁻³⁰ × ${num(T)} = ${num(mu * 1e-30 * T)}. Dividing the first by the second gives ${num(value)}.` },
          wrong: [
            { value: big, why: "You used h instead of ħ, and h is 6.28 times larger.", mistake: "lost-unit", work: [`3.14 × 6.63 × 10⁻³⁴ ÷ (${num(mu * 1e-30 * T)}) = ${num(big)}`] },
            { value: value * 2, why: "With this field it goes down and comes back up. To bring it down for certain, half of that is enough.", mistake: "there-and-back", work: ["The angle was set to 180° instead of 90°."] },
            { value: value / Math.PI, why: "You left out the π. It comes from the quarter turn that the angle has to make.", mistake: "one-part", work: [`1.05 × 10⁻³⁴ ÷ (${num(mu * 1e-30 * T)}) = ${num(value / Math.PI)}`] },
          ],
          typed: { unit: "V/m", hint: "Work out μT first. Then divide πħ by it, and watch the powers of ten." },
          solution: [`The molecule is first certain to be down when με T/2ħ = π/2, so ε = πħ/(μT).`, `On top we have 3.14 × 1.05 × 10⁻³⁴ = 3.30 × 10⁻³⁴.`, `On the bottom we have ${dip} × ${num(T)} = ${num(mu * 1e-30 * T)}.`, `Dividing gives ${volts(value)}.`],
          sense: "On a clear day, the field near the ground is about 100 volts per meter. When the box is in tune, a much smaller field is enough.",
          proof: () => findField(mu, ms, value),
        };
      }
      if (kind === 1) {
        const e = r.pick([0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5, 2]), value = (1e6 * Math.PI * HB) / (mu * 1e-30 * e);
        return {
          question: `The field in a tuned box swings, and its greatest strength is ${volts(e)}. ${one} (μ = ${dip}) comes in, in its upper state. After how many millionths of a second is it first certain to be down? Use t = πħ/(με), with ħ = 1.05 × 10⁻³⁴.`,
          right: { value, why: `πħ = 3.30 × 10⁻³⁴ and με = ${num(mu * 1e-30 * e)}. Dividing gives ${many(value * 1e-6, "second")}.` },
          wrong: [
            { value: 2 * value, why: "By then it's back up. It's certain to be down after half of this time.", mistake: "there-and-back", work: [`2πħ/(με) = ${many(2 * value * 1e-6, "second")}`] },
            { value: value / 2, why: "You left out that only half of the swinging field works on the molecule. The angle is με t/2ħ, with a 2 on the bottom.", mistake: "one-part", work: [`με t/ħ = π/2 gives ${many((value / 2) * 1e-6, "second")}`] },
            { value: value / 1000, why: "That's in thousandths of a second. The question asks for millionths.", mistake: "lost-unit", work: [`${many(value * 1e-6, "second")} = ${num(value / 1000)} thousandths`] },
          ],
          typed: { unit: "millionths of a second", hint: "Work out με first, then divide πħ by it. The result is in seconds." },
          solution: ["The molecule is first certain to be down when με t/2ħ = π/2, so t = πħ/(με).", `με = ${dip} × ${num(e)} = ${num(mu * 1e-30 * e)}.`, `t = 3.30 × 10⁻³⁴ ÷ (${num(mu * 1e-30 * e)}) = ${many(value * 1e-6, "second")}, or ${num(value)} millionths.`],
          sense: "In this time the field swings hundreds of thousands of times or more, and each swing does only a tiny bit.",
          proof: () => 1e3 * solve((ms_) => 0.25 - down(angleOf(mu, e, ms_) / 3), value * 0.2e-3, value * 1.8e-3),
        };
      }
      const k = r.pick([2, 3, 4, 5, 8, 10]), longer = r.chance(0.5), e0 = r.pick([0.2, 0.3, 0.34, 0.5, 0.6, 0.8, 1.2]), value = longer ? e0 / k : e0 * k;
      return {
        question: `In a tuned box, a field of ${volts(e0)} brings every molecule down exactly once. Now a ${longer ? "longer" : "shorter"} box is built, and the molecules stay in it ${longer ? `${k} times as long` : `for only 1/${k} of the time`}. What field do you need now, in volts per meter?`,
        right: { value, why: `Field times time has to stay the same. The time is ${longer ? `${k} times as long, so the field has to be weaker` : `${k} times shorter, so the field has to be stronger`} by the same factor.` },
        wrong: [
          { value: longer ? e0 * k : e0 / k, why: "You have the rule upside down. A gentle push needs more time, and a strong one needs less.", mistake: "upside-down", work: [`${num(e0)} ${longer ? "×" : "÷"} ${k} = ${num(longer ? e0 * k : e0 / k)}`] },
          { value: longer ? e0 / (k * k) : e0 * k * k, why: "You used the square. The angle goes as field times time, each to the first power.", mistake: "wrong-power", work: [`${num(e0)} ${longer ? "÷" : "×"} ${k * k} = ${num(longer ? e0 / (k * k) : e0 * k * k)}`] },
          { value: e0, why: "With the old field the angle wouldn't be 90° anymore, because the time has changed.", mistake: "one-part", work: ["The molecule and the gap are the same, so the field is too."] },
        ],
        typed: { unit: "V/m", hint: "For a molecule to go down for certain, the angle με t/2ħ has to be 90°. If t changes, what has to stay the same?" },
        solution: ["The angle is με t/2ħ, and it has to be 90° in both boxes.", `μ and ħ don't change, so ε × t has to stay the same. The time is ${k} times ${longer ? "as long" : "shorter"}.`, `So the field is ${num(e0)} ${longer ? "÷" : "×"} ${k} = ${volts(value)}.`],
        sense: longer ? "A long box is good for a clock too, because it makes the peak sharper." : "A short box needs a strong field, and its peak is broad.",
        proof: () => solve((e) => 0.5 - down(((Math.PI / 4) * e * (longer ? k : 1 / k)) / e0), 0, 2 * value),
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const cm = r.pick([5, 6, 8, 10, 12, 15, 20, 25, 30]), v = r.pick([300, 400, 450, 500, 600, 700, 800]), ms = (10 * cm) / v, value = (Math.PI * HB) / (mu * 1e-33 * ms);
        return {
          question: `A tuned box is ${cm} centimeters long. ${all} (μ = ${dip}) fly through it at ${v} m/s, all in the upper state. What field, in volts per meter, makes them certain to be down just as they leave? (ħ = 1.05 × 10⁻³⁴.)`,
          right: { value, why: `They stay ${num(cm / 100)} ÷ ${v} = ${many(ms / 1000, "second")}. ε = πħ/(μT) = 3.30 × 10⁻³⁴ ÷ (${num(mu * 1e-30 * ms * 1e-3, 4)}) = ${num(value)}.` },
          wrong: [
            { value: 2 * value, why: "This field brings them down and back up. To go down just once, the angle has to be 90°.", mistake: "there-and-back", work: [`με T/2ħ = π gives ${num(2 * value)}`] },
            { value: value / 100, why: "You used the length as if it were in meters, but it's in centimeters. The real stay is 100 times shorter, so it needs a stronger field.", mistake: "lost-unit", work: [`${cm} ÷ ${v} = ${many(cm / v, "second")}`, `3.30 × 10⁻³⁴ ÷ (${num((mu * 1e-30 * cm) / v, 4)}) = ${num(value / 100)}`] },
            { value: value / Math.PI, why: "You left out the π. It comes from the quarter turn that the angle has to make.", mistake: "one-part", work: [`ħ/(μT) = ${num(value / Math.PI)}`] },
          ],
          typed: { unit: "V/m", hint: "Find the time in the box first. Then use ε = πħ/(μT)." },
          solution: [`The time in the box is ${num(cm / 100)} m ÷ ${v} m/s = ${many(ms / 1000, "second")}.`, "Certain to be down means με T/2ħ = π/2, so ε = πħ/(μT).", `μT = ${dip} × ${num(ms / 1000, 4)} = ${num(mu * 1e-30 * ms * 1e-3, 4)}.`, `ε = 3.30 × 10⁻³⁴ ÷ (${num(mu * 1e-30 * ms * 1e-3, 4)}) = ${volts(value)}.`],
          sense: "Faster molecules or a shorter box would need a stronger field.",
          proof: () => findField(mu, ms, value),
        };
      }
      const e0 = r.pick([0.2, 0.25, 0.3, 0.34, 0.4, 0.5, 0.8, 1]), p = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 1.2, 1.25, 1.4, 1.5, 1.6, 1.7, 1.75]), e = round(e0 * p, 3), deg = (90 * e) / e0, value = 100 * Math.sin((deg * Math.PI) / 180) ** 2;
      if (value < 3 || value > 96) return null;
      return {
        question: `For the time molecules spend in a tuned box, ${volts(e0)} is the field that brings every one of them down. By mistake the field is set to ${volts(e)}. What percentage leaves the box in the lower state?`,
        right: { value, why: `The angle goes as the field, so it's 90° × ${num(e)} ÷ ${num(e0)} = ${num(deg)}°. sin² of that is ${num(value / 100)}.` },
        wrong: [
          ...(p < 1 ? [{ value: 100 * p, why: "You let the share grow in proportion to the field. But it goes as the square of a sine.", mistake: "wrong-power", work: [`${num(e)} ÷ ${num(e0)} = ${num(p)}`] }] : [{ value: 100, why: "You figured that more than enough would still bring them all down. But a field that's too strong brings some of them back up.", mistake: "grows-on", work: [`${num(e)} is more than ${num(e0)}, so all go down.`] }]),
          { value: 100 * Math.sin((2 * deg * Math.PI) / 180) ** 2, why: "You used 180° for certain to be down. But at 180° they're back up.", mistake: "there-and-back", work: [`180° × ${num(e)} ÷ ${num(e0)} = ${num(2 * deg)}°`, `sin² of it = ${num(Math.sin((2 * deg * Math.PI) / 180) ** 2)}`] },
          { value: 100 * Math.sin((deg * Math.PI) / 180), why: "That's the length of the arrow. The chance is its square.", mistake: "stopped-early", work: [`sin ${num(deg)}° = ${num(Math.sin((deg * Math.PI) / 180))}`] },
          { value: 100 - value, why: "That's the share that's still in the upper state.", mistake: "stopped-early", work: [`cos² ${num(deg)}° = ${num(1 - value / 100)}`] },
        ],
        typed: { unit: "%", hint: "The best field makes the angle 90°. What angle does this field give?" },
        solution: ["The chance to be down is sin² of the angle με T/2ħ, and the best field makes that angle 90°.", `The angle goes as the field, so here it's 90° × ${num(e)} ÷ ${num(e0)} = ${num(deg)}°.`, `sin ${num(deg)}° = ${num(Math.sin((deg * Math.PI) / 180))}, and its square is ${num(value / 100)}. So ${num(value)} percent leave in the lower state.`],
        sense: p > 1 ? "Stronger isn't better here. Some of them have already been down and are on their way back up." : "The rest carry their energy back out of the box.",
        proof: () => 100 * down(((Math.PI / 2) * e) / e0),
      };
    }
    const kind = r.int(0, 1);
    if (kind === 0) {
      const v0 = 500, [v1, v2] = r.pick([[400, 600], [350, 700], [300, 600], [400, 800], [250, 550], [300, 900], [450, 650], [250, 1000], [550, 750], [400, 450]] as const), share = r.pick([20, 25, 30, 40, 50, 60, 70, 75, 80]), s1 = Math.sin((Math.PI / 2) * (v0 / v1)) ** 2, s2 = Math.sin((Math.PI / 2) * (v0 / v2)) ** 2, value = share * s1 + (100 - share) * s2, average = (share * v1 + (100 - share) * v2) / 100;
      return {
        question: `The field in a tuned box is set so that molecules flying at 500 m/s are certain to leave it in the lower state. In the beam, ${share} percent fly at ${v1} m/s and the others at ${v2} m/s. What percentage of the whole beam goes down?`,
        right: { value, why: `The angle goes as the time, and so as 1 over the speed. That gives ${num((90 * v0) / v1)}° and ${num((90 * v0) / v2)}°, with chances ${num(s1)} and ${num(s2)}. Mixed in the right shares they make ${num(value / 100)}.` },
        wrong: [
          { value: 100 * Math.sin((Math.PI / 2) * (v0 / average)) ** 2, why: "You used the average speed for all of them. But each molecule has its own time in the box, so work out both chances and then mix them.", mistake: "one-part", work: [`Average speed ${num(average)} m/s: sin² ${num((90 * v0) / average)}° = ${num(Math.sin((Math.PI / 2) * (v0 / average)) ** 2)}`] },
          { value: share * Math.sin((Math.PI / 2) * (v1 / v0)) ** 2 + (100 - share) * Math.sin((Math.PI / 2) * (v2 / v0)) ** 2, why: "You let the angle grow with the speed. But a fast molecule stays for a shorter time, so its angle is smaller.", mistake: "upside-down", work: [`90° × ${v1} ÷ 500 = ${num((90 * v1) / v0)}°, 90° × ${v2} ÷ 500 = ${num((90 * v2) / v0)}°`] },
          { value: 100, why: `The field is right only for those at 500 m/s. The others leave too early or too late.`, mistake: "one-part", work: ["The field is the right one, so they all go down."] },
        ],
        typed: { unit: "%", hint: "At 500 m/s the angle is 90°, and a slower molecule stays longer. What's the angle for each group?" },
        solution: [
          "At 500 m/s the angle is 90°. The angle goes as the time in the box, and that time is length ÷ speed.",
          `At ${v1} m/s it's 90° × 500 ÷ ${v1} = ${num((90 * v0) / v1)}°, and sin² of that is ${num(s1)}.`,
          `At ${v2} m/s it's 90° × 500 ÷ ${v2} = ${num((90 * v0) / v2)}°, and sin² of that is ${num(s2)}.`,
          `Together that's ${num(share / 100)} × ${num(s1)} + ${num(1 - share / 100)} × ${num(s2)} = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: "The speeds in a real beam are spread out too. But as long as they aren't too far apart, most of its molecules still leave their energy in the box, because the sine is flat near its top.",
        proof: () => share * down((Math.PI / 2) * (v0 / v1)) + (100 - share) * down((Math.PI / 2) * (v0 / v2)),
      };
    }
    const ms = r.pick([0.1, 0.15, 0.2, 0.25, 0.3]), e = r.pick([0.1, 0.12, 0.15, 0.18, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), x = angleOf(mu, e, ms), deg = (x * 180) / Math.PI, value = 100 * Math.sin(x) ** 2;
    if (value < 4 || value > 96 || deg < 20 || deg > 250 || num(x) === "1") return null;
    return {
      question: `${all} (μ = ${dip}) enter a tuned box in the upper state and stay for ${many(ms / 1000, "second")}. The field swings, and its greatest strength is ${volts(e)}. What percentage comes out in the lower state? (ħ = 1.05 × 10⁻³⁴.)`,
      right: { value, why: `The angle is με T/2ħ = ${num(x)} radians, or ${num(deg)}°, and sin² of that is ${num(value / 100)}.` },
      wrong: [
        { value: 100 * Math.sin(2 * x) ** 2, why: "You left out the 2 on the bottom. The swinging field is like two clock hands, and only one of them works on the molecule.", mistake: "one-part", work: [`με T/ħ = ${num(2 * x)} radians`, `sin² of it = ${num(Math.sin(2 * x) ** 2)}`] },
        { value: 100 * Math.sin((x * Math.PI) / 180) ** 2, why: `Your calculator treated the angle as degrees. The formula gives radians, and ${num(x)} radians is ${num(deg)}°.`, mistake: "lost-unit", work: [`sin² ${num(x)}° = ${num(Math.sin((x * Math.PI) / 180) ** 2)}`] },
        ...(x < 0.98 ? [{ value: 100 * x * x, why: "You let the chance keep growing as the square of the time. That only works while it's small.", mistake: "grows-on", work: [`${num(x)}² = ${num(x * x)}`] }] : []),
        { value: 100 - value, why: "That's the share that's still in the upper state.", mistake: "stopped-early", work: [`cos² of ${num(x)} = ${num(1 - value / 100)}`] },
      ],
      typed: { unit: "%", hint: "The chance is sin²(με T/2ħ). The formula gives the angle in radians." },
      solution: [
        `με = ${dip} × ${num(e)} = ${num(mu * 1e-30 * e)} joules.`,
        `Times T = ${many(ms / 1000, "second")}: ${num(mu * 1e-30 * e * ms * 1e-3)}.`,
        `Divide by 2ħ = 2.1 × 10⁻³⁴ to get ${num((mu * 1e-30 * e * ms * 1e-3) / 2.1e-34)} radians, or about ${num(deg)}°.`,
        `sin² of this angle is ${num(value / 100)}, so ${num(value)} percent come out in the lower state.`,
      ],
      sense: deg > 90 ? "The angle is more than 90°, so the best moment has passed, and some are already on their way back up." : "The angle is less than 90°, so a longer stay or a stronger field would bring more of them down.",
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
  spot: "The box is slightly out of tune, or you want a sharper clock. You're given a time, a width, an error in frequency, or one part in so many.",
  teach: [
    "Two people clap, and one of them is a tiny bit faster. After one clap you can't hear any difference, but after a minute one is clearly ahead. The smaller the difference, the longer you have to listen. If two rhythms differ by 1 beat per second, it takes a full second for them to get one whole beat apart.",
    "That's how a molecule in the box listens. As long as the box and the molecule stay in step, every little push helps. If they're off by a few swings a second, the pushes slowly turn, and once they've turned all the way around, the later ones have undone the earlier ones. That takes a time 1 ÷ error. So a stay of time T can detect errors of about 1/T.",
    "How much is left before that? Lay the pushes tip to tail. They form an arc that turns through an angle 2u, where u = π × error × T. From end to end it reaches sin u/u of its length, and the chance is the square of that. At u = π/2 it's still 41 percent, and at u = π it's zero.",
    "A stronger field flips more molecules, and more molecules give a brighter signal. But neither one gives a molecule more time, so neither makes the peak sharper.",
  ],
  see: {
    demo: { plot: "boxtuning" },
    guess: "The box is meant for 24 gigahertz, and the molecules stay for 0.2 thousandths of a second. At what error does the peak first reach zero? What if they stay only half as long? Work out 1/T first, and then look.",
    saw: "With 0.2 it reaches zero at 5 kHz, and with 0.1 at 10 kHz. With 0.5 it's 2 kHz. So the time multiplied by the width is always 1.",
  },
  plan: [
    "Find the time T that the molecule spends with the wave, length ÷ speed.",
    "In a weak field, the first zero comes when you're off by 1/T swings a second.",
    "In between, use u = π × error × T, in radians. The chance is (sin u/u)² of what it is in tune.",
    "To get one part in so many, divide the frequency by the error.",
  ],
  say: {
    ask: "Why does a clock get better when the atoms stay with the wave longer, but not when the wave is stronger?",
    points: ["The clock compares two rhythms", "A small difference takes time to show", "If they're slightly off, the pushes slowly turn and cancel after a time 1/error", "A stronger wave flips more atoms, but it doesn't give them more time"],
    model: "The clock compares the rhythm of the wave with the rhythm of the atoms. If they differ only slightly, they stay in step for a long time and nothing shows. If they differ by 1/T, it takes a time T for them to get one full turn apart. So with a longer stay I can notice smaller errors. A stronger wave flips the atoms faster, but it doesn't give them any more time to compare, so the peak doesn't get sharper.",
  },
  step: "Longer means sharper",
  before: { lesson: "diffraction", what: "a chain of small arrows that curls up, and the curve of sin u/u" },
  make: (r, level): Made | null => {
    const [atom, f0] = r.pick(RHYTHMS);
    if (level === 1) {
      const kind = r.int(0, 2), ms = r.pick([0.05, 0.08, 0.1, 0.125, 0.16, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 2, 2.5, 4, 5]);
      if (kind === 0) {
        const value = 1 / ms, atoms = `${atom[0].toUpperCase()}${atom.slice(1)} ${atom === "ammonia" ? "molecules" : "atoms"}`;
        return {
          question: `${atoms} spend ${many(ms, "thousandth of a second", "thousandths of a second")} in a box with a weak field. How many kilohertz off does the box have to be for the effect to reach zero for the first time?`,
          right: { value, why: `The first zero is at 1/T. One divided by ${many(ms, "thousandth of a second", "thousandths of a second")} is ${num(1000 * value)} a second, or ${num(value)} kilohertz.` },
          wrong: [
            { value: 2 * Math.PI * value, why: "That's 2π/T, the error as an angle per second. In full swings per second it's 1/T.", mistake: "lost-unit", work: [`6.28 ÷ ${num(ms)} = ${num(2 * Math.PI * value)}`] },
            { value: ms, why: "That's the time itself. The error is 1 divided by it.", mistake: "upside-down", work: [`T = ${num(ms)}`] },
            { value: value / 2, why: "At half of this error the pushes have turned only halfway around, and 41 percent of the effect is left.", mistake: "stopped-early", work: [`1 ÷ (2 × ${num(ms)}) = ${num(value / 2)}`] },
          ],
          typed: { unit: "kilohertz", hint: "The pushes cancel when the two rhythms have drifted one full swing apart. How far apart must the two frequencies be for that to happen in the time T?" },
          solution: ["The effect is gone when the two rhythms drift one full swing apart during the stay.", `That happens when they differ by 1/T, and 1 ÷ ${many(ms, "thousandth of a second", "thousandths of a second")} = ${num(1000 * value)} swings a second.`, `That's ${num(value)} kilohertz.`],
          sense: `The rhythm itself is ${num(f0, 4)} million kilohertz, so this is a very small error, and the ${atom} still notices it.`,
          proof: () => closes(ms),
        };
      }
      if (kind === 1) {
        const width = r.pick([0.8, 1, 1.25, 1.6, 2, 2.5, 4, 5, 8, 10, 20, 25, 50, 100]), value = 1000 / width;
        return {
          question: `You want the peak of a clock to reach its first zero when the box is off by only ${num(width)} hertz. The field is weak. How many thousandths of a second do the ${atom} atoms have to stay with the wave?`.replace("ammonia atoms", "ammonia molecules"),
          right: { value, why: `T = 1 ÷ error = 1 ÷ ${num(width)} = ${many(1 / width, "second")}, or ${num(value)} thousandths.` },
          wrong: [
            { value: value * 2 * Math.PI, why: `You used 2π ÷ error. But ${num(width)} hertz already means full swings a second, so you don't need the 2π.`, mistake: "lost-unit", work: [`6.28 ÷ ${num(width)} = ${many((2 * Math.PI) / width, "second")}`] },
            { value: 1000 * width, why: "You multiplied. But a sharper peak, with fewer hertz, needs a longer time.", mistake: "upside-down", work: [`${num(width)} × 1,000 = ${num(1000 * width)}`] },
            { value: value / 1000, why: "That's in seconds. The question asks for thousandths of a second.", mistake: "lost-unit", work: [`1 ÷ ${num(width)} = ${num(1 / width)}`] },
          ],
          typed: { unit: "thousandths of a second", hint: "In the time T the two rhythms have to drift one full swing apart. How long does that take if they differ by this many swings a second?" },
          solution: [`Two rhythms that differ by ${many(width, "swing")} a second are one full swing apart after 1 ÷ ${many(width, "second")}.`, `That's ${many(1 / width, "second")}, or ${many(value, "thousandth of a second", "thousandths of a second")}.`],
          sense: value > 400 ? "An atom can only stay that long if it's tossed up slowly and falls back, as in a fountain clock." : `At 500 m/s that's a flight of ${num(value / 2)} meters.`,
          proof: () => 1000 * closes(width),
        };
      }
      const hz = r.pick([0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000]), value = (f0 * 1e9) / hz / 1e6;
      return {
        question: `A clock that uses ${atom} has a rhythm of ${num(f0, 4)} billion swings a second. Its peak lets you notice an error of ${num(hz)} hertz. That's one part in how many millions?`,
        right: { value, why: `${num(f0, 4)} billion ÷ ${num(hz)} = ${num(value * 1e6)}, which is ${num(value)} million.` },
        wrong: [
          { value: value * 1000, why: "A billion is a thousand million. You have three zeros too many.", mistake: "lost-unit", work: [`${num(f0 * 1000, 4)} × 1,000 ÷ ${num(hz)}`] },
          { value: value / 1000, why: "That's in billions. The question asks for millions.", mistake: "lost-unit", work: [`${num(f0, 4)} ÷ ${num(hz)} = ${num(f0 / hz)}`] },
          { value: (hz * 1000) / f0, why: "You divided the wrong way around. A smaller error has to give a larger number.", mistake: "upside-down", work: [`${num(hz)} × 1,000 ÷ ${num(f0, 4)} = ${num((hz * 1000) / f0)}`] },
        ],
        typed: { unit: "million", hint: "How many times does the error fit into the whole rhythm?" },
        solution: [`The error is ${many(hz, "swing")} out of ${num(f0, 4)} billion in each second.`, `${num(f0, 4)} billion ÷ ${num(hz)} = ${num(value * 1e6)}.`, `So it's one part in ${num(value)} million.`],
        sense: `If nobody looked for the middle of the peak, a clock like this would be off by a second after about ${num((value * 1e6) / 86400, 2)} days. In practice you can find the middle far more precisely than the width of the peak.`,
        proof: () => { const share = hz / (f0 * 1e9); let parts = 1; while (parts * share < 1) parts *= 1.001; return parts / 1e6; },
      };
    }
    if (level === 2) {
      if (r.chance(0.6)) {
        const ms = r.pick([0.1, 0.125, 0.2, 0.25, 0.4, 0.5, 1, 2]), part = r.pick([0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 1.3, 1.4, 1.5]), khz = round(part / ms, 3), u = Math.PI * khz * ms, value = 100 * (Math.sin(u) / u) ** 2;
        return {
          question: `${atom === "ammonia" ? "Molecules" : "Atoms"} of ${atom} spend ${many(ms, "thousandth of a second", "thousandths of a second")} in a box with a weak field. The box is off by ${num(khz)} kilohertz. How large is the chance to flip, as a percentage of what it would be in perfect tune? Use (sin u/u)² with u = π × error × T, in radians.`,
          right: { value, why: `error × T = ${num(khz)} × ${num(ms)} = ${num(khz * ms)}, so u = ${num(u)} radians. sin u/u = ${num(Math.sin(u) / u)}, and its square is ${num(value / 100)}.` },
          wrong: [
            { value: Math.abs(100 * (Math.sin(u) / u)), why: "That's the length of the arrow that's left. The chance is its square.", mistake: "stopped-early", work: [`sin u/u = ${num(Math.sin(u) / u)}`] },
            { value: 100 * (Math.sin(2 * u) / (2 * u)) ** 2, why: "You used the whole angle of the chain for u. But the whole angle is 2u.", mistake: "lost-unit", work: [`2π × ${num(khz * ms)} = ${num(2 * u)}`, `(sin/angle)² = ${num((Math.sin(2 * u) / (2 * u)) ** 2)}`] },
            ...(part < 1 ? [{ value: 100 * (1 - part), why: "You let the effect fall evenly to zero. But it's flat at the top and falls faster farther out.", mistake: "wrong-power", work: [`1 − ${num(khz)} ÷ ${num(1 / ms)} = ${num(1 - part)}`] }] : [{ value: 100 * Math.sin(u) ** 2, why: "You left out the u on the bottom. The more the chain curls, the smaller the circle gets.", mistake: "one-part", work: [`sin² u = ${num(Math.sin(u) ** 2)}`] }]),
          ].filter((w) => w.value > 0.3),
          typed: { unit: "%", hint: "Kilohertz times thousandths of a second is just a number of swings. Multiply it by π to get u in radians." },
          solution: [`During the stay, the two rhythms drift apart by ${num(khz)} × ${num(ms)} = ${num(khz * ms)} of a swing.`, `u = π × ${num(khz * ms)} = ${num(u)} radians.`, `sin u = ${num(Math.sin(u))}, so sin u/u = ${num(Math.sin(u) / u)}.`, `Squared, that's ${num(value / 100)}, or ${num(value)} percent.`],
          sense: part < 1 ? `It would be zero at ${num(1 / ms)} kilohertz, and this box is ${num(part)} of the way there.` : `This is beyond the first zero at ${num(1 / ms)} kilohertz. The chain has curled around more than once, so only a little is left.`,
          proof: () => 100 * chain(2 * Math.PI * khz * ms),
        };
      }
      const million = r.pick([1, 2, 4, 5, 8, 10, 20, 50, 100]), v = r.pick([100, 150, 200, 300, 400, 500, 600]), value = (v * million * 1e6) / (f0 * 1e9);
      if (value < 0.02 || value > 5) return null;
      return {
        question: `A clock uses ${atom}, with ${num(f0, 4)} billion swings a second. Its peak should be so sharp that it falls to zero when the box is off by one part in ${million === 1 ? "a" : num(million)} million. The ${atom === "ammonia" ? "molecules" : "atoms"} fly at ${v} m/s, and the field is weak. How long does the box have to be, in meters?`,
        right: { value, why: `The error is ${num(f0, 4)} billion ÷ ${num(million)} million = ${num((f0 * 1000) / million)} hertz. So T = 1 ÷ ${many((f0 * 1000) / million, "second")}, and in that time they fly ${num(value)} m.` },
        wrong: [
          { value: value / (2 * Math.PI), why: "You divided by 2π. But the error is already in full swings a second, and we need the two to get exactly one full swing apart.", mistake: "lost-unit", work: [`${num(value)} ÷ 6.28 = ${num(value / (2 * Math.PI))}`] },
          { value: value / 2, why: "After half of this time the two are only half a swing apart, and 41 percent of the effect is left.", mistake: "stopped-early", work: [`${num(value)} ÷ 2 = ${num(value / 2)}`] },
          { value: value * 1000, why: "Watch the zeros. A billion divided by a million is a thousand, so you're off by a factor of 1,000.", mistake: "lost-unit", work: [`${num(f0, 4)} ÷ ${num(million)} = ${num(f0 / million)} hertz`] },
        ],
        typed: { unit: "m", hint: "Find the error in hertz first, then the time 1/error, and then the distance." },
        solution: [`One part in ${million === 1 ? "a" : num(million)} million of ${num(f0, 4)} billion hertz is ${num((f0 * 1000) / million)} hertz.`, `The first zero is at 1/T, so T = 1 ÷ ${num((f0 * 1000) / million)} = ${many(value / v, "second")}.`, `At ${v} m/s, the box has to be ${v} × ${num(value / v)} = ${many(value, "meter")} long.`],
        sense: value > 1 ? "That's long for a box. Real clocks use two short boxes far apart, or slow atoms." : "You could really build a box of this size.",
        proof: () => v * closes((f0 * 1000) / million),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const flips = r.pick([0.5, 1, 2, 3, 4, 5, 6, 8, 10]), ratio = r.pick([0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3]), off = flips * ratio, value = 100 / (1 + ratio * ratio);
      return {
        question: `In perfect tune, a strong wave would bring ${atom === "ammonia" ? "molecules" : "atoms"} of ${atom} down and back up ${num(flips)} thousand times a second. But the wave is off by ${num(off)} kilohertz. However long you wait, what's the largest share that's ever down, in percent?`,
        right: { value, why: `The share is K²/(K² + D²), with K for the wave and D for the error. Here K is to D as ${num(flips)} is to ${num(off)}, so it's ${num(flips * flips)} ÷ ${num(flips * flips + off * off)} = ${num(value / 100)}.` },
        wrong: [
          { value: 100, why: "You can bring all of them down only in perfect tune. Out of tune, the pushes turn against each other before the job is done.", mistake: "grows-on", work: ["A strong wave only needs enough time."] },
          { value: 100 * (flips / Math.hypot(flips, off)), why: "That's the length of the arrow, K/W. The share is its square.", mistake: "stopped-early", work: [`${num(flips)} ÷ √(${num(flips * flips)} + ${num(off * off)}) = ${num(1 / Math.hypot(1, ratio))}`] },
          { value: (100 * flips) / (flips + off), why: "You just added the wave and the error. But they're the short sides of a right triangle, so you need their squares.", mistake: "added-plainly", work: [`${num(flips)} ÷ (${num(flips)} + ${num(off)}) = ${num(1 / (1 + ratio))}`] },
        ],
        typed: { unit: "%", hint: "Out of tune the chance is (K²/W²) sin²(W t/ħ), with W² = K² + D². K and D are in the same ratio as the two numbers per second." },
        solution: [
          "The exact curve is (K²/W²) sin²(W t/ħ), with W² = K² + D². Here K = με/2 and D = ħδ/2.",
          `In perfect tune, one round trip down and back up takes πħ/K. So the ${num(flips)} thousand round trips a second are K/(πħ).`,
          `The error in swings a second is δ/2π = D/(πħ). So K is to D as ${num(flips)} is to ${num(off)}.`,
          `The sine squared is never more than 1. So the largest share is ${num(flips * flips)} ÷ (${num(flips * flips)} + ${num(off * off)}) = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: ratio === 1 ? "When the error equals the rate of flipping, half of them can go down." : ratio < 1 ? "The error is smaller than the rate of flipping, so more than half can go down." : "The error is larger than the rate of flipping, so less than half can go down.",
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
          { value: 100 * (K / W) ** 2, why: "That's the most that could ever go down. When they leave the box, the sine squared is less than 1.", mistake: "stopped-early", work: [`(1.571/${num(W)})² = ${num((K / W) ** 2)}`] },
          { value: 100 * (Math.sin(D) / D) ** 2, why: "You used the curve for a weak field. Here the field is strong enough to flip all of them, so K matters too.", mistake: "one-part", work: [`(sin ${num(D)}/${num(D)})² = ${num((Math.sin(D) / D) ** 2)}`] },
          { value: 100 * (K / (K + D)) ** 2 * Math.sin(K + D) ** 2, why: "You just added K and D. But W is the long side of a right triangle.", mistake: "added-plainly", work: [`1.571 + ${num(D, 4)} = ${num(K + D, 4)}`] },
        ].filter((w) => w.value > 0.5),
        typed: { unit: "%", hint: "Find T = length ÷ speed first, then D T/ħ, and then the long side W T/ħ. All angles are in radians." },
        solution: [
          `The stay is T = ${num(cm / 100)} ÷ ${v} seconds, which is ${many(ms, "thousandth of a second", "thousandths of a second")}.`,
          `D T/ħ = π × ${num(khz)} × ${num(ms)} = ${num(D, 4)}. And K T/ħ is π/2 = 1.571, because in tune the field brings them all down.`,
          `The long side is W T/ħ = √(1.571² + ${num(D, 4)}²) = ${num(W, 4)}.`,
          `K²/W² = ${num((K / W) ** 2)}, and sin² ${num(W, 4)} = ${num(Math.sin(W) ** 2)}.`,
          `Multiply the two to get ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: `With this field the first zero is at 0.87 ÷ T, which is ${num(0.866 / ms)} kilohertz.`,
        proof: () => 100 * down(Math.PI / 2, 2 * Math.PI * khz * ms),
      };
    }
    const T = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2]), ms = r.pick([8, 10, 12, 15, 20, 25]), gain = (T * 1000) / ms, clockAtom = r.pick(["cesium", "rubidium"]), f = clockAtom === "cesium" ? 9.193 : 6.835, up = (T / 2) * 9.8, ask = r.chance(0.5), value = ask ? (up * up) / 19.6 : f * T;
    return ask ? {
      question: `In a fountain clock, ${clockAtom} atoms are tossed straight up through a box and fall back through it. You want ${many(T, "second")} between the two passes, because that makes the peak about ${num(gain, 2)} times as sharp as a stay of ${ms} thousandths of a second would. How high above the box do the atoms rise, in meters? (g = 9.8 m/s².)`,
      right: { value, why: `They rise for half of the time, ${many(T / 2, "second")}. Starting from rest at the top, they fall ½ × 9.8 × ${num(T / 2)}² = ${num(value)} m.` },
      wrong: [
        { value: 4.9 * T * T, why: "You let them fall for the whole time. But they spend half of it on the way up.", mistake: "there-and-back", work: [`½ × 9.8 × ${num(T)}² = ${num(4.9 * T * T)}`] },
        { value: up, why: "That's their speed as they pass the box. The question asks for the height.", mistake: "stopped-early", work: [`9.8 × ${num(T / 2)} = ${num(up)} m/s`] },
        { value: (up * T) / 2, why: "You let them go up at a constant speed, but they slow down on the way.", mistake: "grows-on", work: [`${num(up)} × ${num(T / 2)} = ${num((up * T) / 2)}`] },
      ],
      typed: { unit: "m", hint: "The time between the passes covers the way up and the way down. How far does something fall in half of that time?" },
      solution: ["The peak is about 1/T wide, so a long time between the two passes makes it sharp.", `Going up takes as long as coming down, ${many(T / 2, "second")} each.`, `In that time an atom falls ½ g t² = 4.9 × ${num((T / 2) ** 2)} = ${many(value, "meter")} from the top.`],
      sense: "So an ordinary room is tall enough. But the atoms have to be very cold, or they'd fly apart on the way.",
      proof: () => moving({ vy: up }, () => [0, -9.8], (b) => b.vy <= 0, 0.0005).y,
    } : {
      question: `In a fountain clock, ${clockAtom} atoms compare their rhythm of ${num(f, 4)} billion swings a second with a wave, once on the way up and once on the way down, ${many(T, "second")} apart. That makes the peak about 1/T wide. The width is one part in how many billions of the rhythm?`,
      right: { value, why: `The width is 1 ÷ ${num(T)} = ${num(1 / T)} hertz. ${num(f, 4)} billion ÷ ${num(1 / T)} = ${num(value)} billion.` },
      wrong: [
        { value: f / T, why: "You divided by the time. But a longer time makes the peak sharper, so the number has to grow with T.", mistake: "upside-down", work: [`${num(f, 4)} ÷ ${num(T)} = ${num(f / T)}`] },
        { value: value * 2 * Math.PI, why: "You used the rhythm as an angle and the width in swings. Use the same unit for both.", mistake: "lost-unit", work: [`6.28 × ${num(f, 4)} × ${num(T)} = ${num(value * 2 * Math.PI)}`] },
        { value: value * 1000, why: "That's in millions. The question asks for billions.", mistake: "lost-unit", work: [`${num(value * 1000)} million`] },
      ],
      typed: { unit: "billion", hint: "How wide is the peak in hertz? And how many times does that fit into the rhythm?" },
      solution: [`The two passes are ${many(T, "second")} apart, so the peak is about 1 ÷ ${num(T)} = ${num(1 / T)} hertz wide.`, `The rhythm is ${num(f, 4)} billion hertz.`, `${num(f, 4)} billion ÷ ${num(1 / T)} = ${num(value)} billion. So the width is one part in ${num(value)} billion.`],
      sense: "You can also count the swings, because that's how many fit between the two passes. And the middle of the peak can be found a million times more precisely than its width.",
      proof: () => { let swings = 0; for (let i = 0; i < 1000; i++) swings += (f * T) / 1000; return swings; },
    };
  },
};

/** What gives out one photon at a time: a name, what flies in, and its frequency in gigahertz. */
const MASERS = [["an ammonia maser", "molecules", 24], ["an ammonia maser", "molecules", 24], ["a maser with rubidium atoms", "atoms", 6.835], ["a maser with heavy ammonia", "molecules", 1.6]] as const;
const LASERS = [["A red laser pointer", 650], ["A green laser", 520], ["A blue laser", 450], ["A red gas laser", 633], ["A laser for optical fibers", 1550], ["A violet laser that reads discs", 405]] as const;

const power: Idea = {
  id: "power", name: "Counting photons for the power",
  spot: "A beam brings so many molecules a second, or a laser has a certain power. You're asked for the power, the number of photons, or how many molecules you need.",
  teach: [
    "Think of how a water mill gets its power. It depends on how much water comes each second and on how much energy each bucket of water brings. After that, it's just multiplying.",
    "A maser gets its power from its beam. Each molecule that goes down leaves one photon in the box, with the energy h f. At 24 gigahertz that's 1.6 × 10⁻²³ joules, which is unbelievably little. But 10¹⁴ molecules come every second, and together they bring 1.6 × 10⁻⁹ joules each second, a billionth of a watt or so.",
    "Three things can reduce that. Some molecules in the beam are in the lower state, and they absorb a photon instead of giving one. Some leave without having gone down. And the walls of the box keep absorbing part of the field. Once the field is steady, the beam brings exactly as much as the walls and the outlet take.",
  ],
  plan: [
    "Find the energy of one photon, h f, or h c/λ if you're given the wavelength.",
    "Count the photons gained in a second: those from molecules going down, minus those absorbed by molecules going up.",
    "Multiply the two. A watt is a joule per second.",
    "Check the powers of ten. One photon is tiny, and the numbers of molecules are huge.",
  ],
  say: {
    ask: "The first maser gave about a billionth of a watt. Where does that number come from, and why did people want it anyway?",
    points: ["Each molecule leaves one photon with energy h f", "At 24 gigahertz that's only about 10⁻²³ joules", "Power is photons per second times this energy", "People want it for its pure rhythm and its low noise, not for its strength"],
    model: "Each molecule leaves one photon behind, and a microwave photon has very little energy, about 1.6 × 10⁻²³ joules. The beam brings perhaps 10¹⁴ molecules a second, so when I multiply I get about 10⁻⁹ watts. That's far too little to warm anything up. But the rhythm is extremely pure, because all the molecules are alike, and hardly any noise gets added. So people want it as a clock and as a quiet amplifier.",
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
          question: `The beam of ${what} brings ${num(N)} ${them} into the box each second. All of them are in the upper state, and all of them go down. Each leaves a photon of ${num(E)} joules (${num(f)} gigahertz). What's the power, in billionths of a watt?`,
          right: { value, why: `${num(N)} × ${num(E)} = ${num(value * 1e-9)} joules each second, and that's ${many(value, "billionth of a watt", "billionths of a watt")}.` },
          wrong: [
            { value: value / 1000, why: "That's in millionths of a watt. A billionth is a thousand times smaller, so there are more of them.", mistake: "lost-unit", work: [`${num(value * 1e-9)} W = ${num(value / 1000)} millionths`] },
            { value: 2 * value, why: "Each of them leaves only one photon, because it goes down only once.", mistake: "there-and-back", work: [`2 × ${num(N)} × ${num(E)} = ${num(2 * value * 1e-9)}`] },
            { value: value / f, why: `You left the ${num(f)} out of the photon's energy, so this is the energy for one gigahertz.`, mistake: "one-part", work: [`${num(N)} × 6.63 × 10⁻²⁵ = ${num((value * 1e-9) / f)}`] },
          ],
          typed: { unit: "billionths of a watt", hint: "Multiply the photons per second by the energy of one photon. A billionth is 10⁻⁹." },
          solution: [`Each second, ${num(N)} photons get added to the field.`, `Each has ${num(E)} joules, so together they bring ${num(N)} × ${num(E)} = ${num(value * 1e-9)} joules.`, `Joules per second are watts, and 10⁻⁹ W is a billionth of a watt. So it's ${num(value)} billionths.`],
          sense: "A small flashlight gives off about one watt of light. Nobody builds a maser for its strength.",
          proof: () => { let joules = 0; for (let ms = 0; ms < 1000; ms++) joules += (N / 1000) * E; return joules * 1e9; },
        };
      }
      const P = r.pick([0.02, 0.03, 0.05, 0.08, 0.1, 0.2, 0.3, 0.5, 0.8, 1, 1.5, 2, 3]), value = (P * 1e-9) / E / 1e13;
      if (value > 100) return null;
      return {
        question: `The field in ${what} gains ${many(P, "billionth of a watt", "billionths of a watt")} from the beam. One photon has ${num(E)} joules (${num(f)} gigahertz). How many ${them} go down each second, in units of 10¹³?`,
        right: { value, why: `${num(P)} × 10⁻⁹ joules a second ÷ ${num(E)} joules each = ${num(value * 1e13)} a second.` },
        wrong: [
          { value: value * 10, why: "Watch the unit. The question asks how many times 10¹³ fits into the number.", mistake: "lost-unit", work: [`${num(value * 1e13)} ÷ 10¹² = ${num(value * 10)}`] },
          { value: value / 2, why: "Each of them leaves a whole photon when it goes down, so you don't have to divide by 2.", mistake: "there-and-back", work: [`${num(value * 1e13)} ÷ 2 = ${num(value * 5e12)}`] },
          { value: value * f, why: `You used the photon for one gigahertz. This one has ${num(f)} gigahertz.`, mistake: "one-part", work: [`${num(P * 1e-9)} ÷ (6.63 × 10⁻²⁵) = ${num(value * f * 1e13)}`] },
        ],
        typed: { unit: "× 10¹³", hint: "How many photons of this size make up the energy that comes in one second?" },
        solution: [`Each second the field gains ${num(P * 1e-9)} joules.`, `One photon brings ${num(E)} joules, so there are ${num(P * 1e-9)} ÷ (${num(E)}) = ${num(value * 1e13)} photons a second.`, `Each comes from one that goes down. In units of 10¹³ that's ${num(value)}.`],
        sense: "A cubic centimeter of air holds about 2.5 × 10¹⁹ molecules, so the beam is very thin.",
        proof: () => solve((n) => n * 1e13 * E - P * 1e-9, 0, value * 3),
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const [what, them, f] = r.pick(MASERS), E = round(6.63e-34 * f * 1e9), p = r.pick([60, 65, 70, 75, 80, 85, 90, 95]), N = r.pick([1, 2, 3, 4, 5, 6, 8]) * 10 ** r.pick([13, 14]), all = N * E * 1e9, value = (all * (2 * p - 100)) / 100;
        if (value < 0.01) return null;
        return {
          question: `The sorting in ${what} isn't perfect. In the beam, ${p} percent of the ${them} are in the upper state and the rest are in the lower one. ${num(N)} come in each second, and the wave flips every one of them, up or down. One photon has ${num(E)} joules. What power does the field gain, in billionths of a watt?`,
          right: { value, why: `${p} percent give a photon and ${100 - p} percent absorb one. That leaves ${2 * p - 100} percent of ${many(all, "billionth of a watt", "billionths of a watt")}, which is ${num(value)}.` },
          wrong: [
            { value: (all * p) / 100, why: `You counted the ones that go down, but the other ${100 - p} percent go up, and each of those absorbs a photon.`, mistake: "one-direction", work: [`${num(p / 100)} × ${num(all)} = ${num((all * p) / 100)}`] },
            { value: all, why: "That's what a perfectly sorted beam would give.", mistake: "one-part", work: [`${num(N)} × ${num(E)} = ${num(all * 1e-9)} W`] },
            { value: (all * (100 - p)) / 100, why: "That's what the lower ones take away. The question asks what's left.", mistake: "stopped-early", work: [`${num((100 - p) / 100)} × ${num(all)} = ${num((all * (100 - p)) / 100)}`] },
          ],
          typed: { unit: "billionths of a watt", hint: "The upper ones give a photon each, and the lower ones absorb one each. What's left?" },
          solution: [`If all of them went down, they'd give ${num(N)} × ${num(E)} = ${num(all * 1e-9)} W, which is ${num(all)} billionths.`, `But only ${p} percent go down and give this energy. The other ${100 - p} percent go up and absorb it.`, `So ${p} − ${100 - p} = ${2 * p - 100} percent is left, and ${num((2 * p - 100) / 100)} × ${num(all)} = ${many(value, "billionth of a watt", "billionths of a watt")}.`],
          sense: "At 50 percent there would be nothing left, however many molecules came in.",
          proof: () => { let photons = 0; for (let i = 0; i < 100; i++) photons += (i < p ? 1 : -1) * (N / 100); return photons * E * 1e9; },
        };
      }
      const [what, nm] = r.pick(LASERS), mW = r.pick([0.5, 1, 2, 3, 4, 5, 10, 20]), E = (6.63e-34 * 3e8) / (nm * 1e-9), value = (mW * 1e-3) / E / 1e15;
      return {
        question: `${what} gives ${many(mW, "thousandth of a watt", "thousandths of a watt")} at a wavelength of ${num(nm)} nm. Each photon comes from one jump down inside the laser. How many jumps a second does this light take, in units of 10¹⁵? (h = 6.63 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s.)`,
        right: { value, why: `One photon has h c/λ = ${num(E)} joules. ${num(mW * 1e-3)} ÷ (${num(E)}) = ${num(value * 1e15)} photons a second, one for each jump.` },
        wrong: [
          { value: value * 1000, why: "You used thousandths of a watt as if they were watts.", mistake: "lost-unit", work: [`${num(mW)} ÷ (${num(E)}) = ${num(value * 1e18)}`] },
          { value: value * 2 * Math.PI, why: "You used ħ instead of h. The energy of a photon is h times the swings per second.", mistake: "lost-unit", work: [`1.05 × 10⁻³⁴ × ${num(3e8 / (nm * 1e-9))} = ${num(E / 2 / Math.PI)} joules`] },
          { value: value / 2, why: "Each jump down gives one whole photon, so you don't have to divide by 2.", mistake: "there-and-back", work: [`${num(value * 1e15)} ÷ 2 = ${num(value * 5e14)}`] },
        ],
        typed: { unit: "× 10¹⁵", hint: "Find the frequency c/λ first, then the energy of one photon, and then how many of them make up the power." },
        solution: [`The frequency is c/λ = 3 × 10⁸ ÷ (${num(nm * 1e-9)}) = ${num(3e8 / (nm * 1e-9))} a second.`, `One photon has h f = ${num(E)} joules.`, `Each second there are ${num(mW * 1e-3)} joules, so ${num(mW * 1e-3)} ÷ (${num(E)}) = ${num(value * 1e15)} photons.`, `Each of them comes from one jump down. In units of 10¹⁵ that's ${num(value)}.`],
        sense: "A photon of light carries many thousands of times as much energy as one from the ammonia maser.",
        proof: () => (mW * 1e-3) / ((1239.8 / nm) * 1.602e-19) / 1e15,
      };
    }
    if (r.chance(0.5)) {
      const f = 24, E = 1.59e-23, Q = r.pick([5000, 8000, 10000, 12000, 15000, 20000]), field = r.pick([0.2, 0.25, 0.3, 0.34, 0.4, 0.5]), liters = r.pick([0.05, 0.08, 0.1, 0.15, 0.2, 0.3]), stored = (8.85e-12 * field * field * liters * 1e-3) / 2, loss = (2 * Math.PI * f * 1e9 * stored) / Q, share = r.pick([60, 70, 80, 90, 100]), value = loss / E / 1e13 / (share / 100);
      if (value < 0.3 || value > 300) return null;
      return {
        question: `The field in the box of an ammonia maser holds ${num(stored)} joules. The box has a quality Q = ${num(Q)}, so each second it loses 2πf/Q times the energy it holds, with f = 24 gigahertz. All the molecules that come in are in the upper state. ${share === 100 ? "Every one of them goes" : `${share} percent of them go`} down, and each of those leaves 1.59 × 10⁻²³ joules. How many have to come in each second to keep the field going, in units of 10¹³?`,
        right: { value, why: `The loss is 6.28 × 24 × 10⁹ ÷ ${num(Q)} × ${num(stored)} = ${num(loss, 4)} W. That's ${num(loss / E, 4)} photons a second${share === 100 ? "" : `, and if ${share} percent go down it takes ${num(value * 1e13)} molecules`}.` },
        wrong: [
          { value: value / (2 * Math.PI), why: "You left out the 2π. The rule for Q uses the angle per second.", mistake: "lost-unit", work: [`24 × 10⁹ ÷ ${num(Q)} × ${num(stored)} = ${num(loss / 2 / Math.PI)} W`] },
          ...(share === 100 ? [] : [{ value: (value * share) / 100, why: `That's how many have to go down. Only ${share} percent do, so more have to come in.`, mistake: "stopped-early", work: [`${num(loss, 4)} ÷ (1.59 × 10⁻²³) = ${num(loss / E, 4)}`] }, { value: value * (share / 100) ** 2, why: `You multiplied by the ${share} percent. But if some of them do nothing, you need more molecules, not fewer.`, mistake: "upside-down", work: [`${num(loss / E, 4)} × ${num(share / 100)} = ${num((loss / E) * (share / 100))}`] }]),
          { value: 2 * value, why: "Each one that goes down leaves a whole photon, so you don't have to double it.", mistake: "there-and-back", work: [`2 × ${num(value * 1e13, 4)} = ${num(2 * value * 1e13, 4)}`] },
        ],
        typed: { unit: "× 10¹³", hint: "When the field is steady, the beam brings as much as the box loses. How many joules a second is that, and how many photons?" },
        solution: [
          "The field is steady when the gain equals the loss.",
          `Each second the box loses 2πf/Q = 6.28 × 24 × 10⁹ ÷ ${num(Q)} = ${num((2 * Math.PI * f * 1e9) / Q, 4)} times its energy, which is ${num(loss, 4)} joules.`,
          `That's ${num(loss, 4)} ÷ (1.59 × 10⁻²³) = ${num(loss / E, 4)} photons, one for each molecule that goes down.`,
          ...(share === 100 ? [] : [`Only ${share} percent go down, so ${num(loss / E, 4)} ÷ ${num(share / 100)} = ${num(value * 1e13)} have to come in.`]),
          `In units of 10¹³ that's ${num(value)}.`,
        ],
        sense: `The box holds only about ${num(stored / E, 2)} photons at a time. It gets emptied and refilled ${num((2 * Math.PI * f * 1e9) / Q, 2)} times a second.`,
        proof: () => { const dt = 1e-10, rate = (2 * Math.PI * f * 1e9) / Q, left = stored * Math.exp(-rate * dt * 0.01); return (stored - left) / (dt * 0.01) / E / (share / 100) / 1e13; },
      };
    }
    const n = r.pick([1, 2, 3, 4, 5, 6, 8]), p = r.pick([55, 60, 65, 70, 75, 80, 90]), E = 2.86e-19, N = n * 1e18, value = (N * E * (2 * p - 100)) / 200;
    return {
      question: `A flash of light lifts ${p} percent of the ${num(N)} chromium atoms in a small ruby rod to the upper level, and the others stay below. Then one short pulse of light builds up between the mirrors. It can grow only as long as more atoms are above than below. How many joules can it take out at most? (One photon of ruby light has 2.86 × 10⁻¹⁹ joules.)`,
      right: { value, why: `The surplus is ${2 * p - 100} percent. Every photon takes one atom from above and adds one below, so the surplus shrinks by 2. That makes ${num((N * (2 * p - 100)) / 200)} photons, or ${num(value)} J.` },
      wrong: [
        { value: 2 * value, why: "You let the whole surplus go down. But each atom that goes down leaves the upper level and joins the lower one, so the surplus shrinks by two at a time.", mistake: "one-direction", work: [`${num((2 * p - 100) / 100)} × ${num(N)} × 2.86 × 10⁻¹⁹ = ${num(2 * value)} J`] },
        { value: (N * E * p) / 100, why: "You let all the upper atoms go down. But once only half of all the atoms are above, as many photons get absorbed as given, and the pulse stops growing.", mistake: "one-direction", work: [`${num(p / 100)} × ${num(N)} × 2.86 × 10⁻¹⁹ = ${num((N * E * p) / 100)} J`] },
        { value: N * E, why: "That would be a photon from every atom. But only some of them are above, and not all of those can go down.", mistake: "one-part", work: [`${num(N)} × 2.86 × 10⁻¹⁹ = ${num(N * E)} J`] },
      ],
      typed: { unit: "J", hint: "The pulse grows until only half of the atoms are above. How many have gone down by then?" },
      solution: [
        "Light brings down upper atoms and lifts lower ones with the same chance, so it gains only while there are more above than below.",
        `It stops when 50 percent are above. Coming from ${p} percent, that means ${p - 50} percent of all the atoms go down.`,
        `That's ${num((p - 50) / 100)} × ${num(N)} = ${num((N * (p - 50)) / 100)} atoms, and just as many photons.`,
        `Multiply by 2.86 × 10⁻¹⁹ joules to get ${num(value)} J.`,
      ],
      sense: `That doesn't sound like much. But if it all comes out in 20 billionths of a second, it's ${num(value / 20e-3, 2)} million watts for that short moment.`,
      proof: () => { let [above, below, out] = [p * 100, (100 - p) * 100, 0]; while (above > below) { above--; below++; out++; } return (out / 1e4) * N * E; },
    };
  },
};

const lightJumps: Idea = {
  id: "light-jumps", name: "Jumps caused by light",
  spot: "Light shines on atoms. You're asked for the chance of a jump, how it changes with time, brightness or dipole, or whether the light gains or loses.",
  teach: [
    "Rain falls on a row of buckets. A little water collects in the first minute, and just as much again in the second. The amount grows steadily with the time and with how hard it rains. For an atom in ordinary light, the chance to jump works the same way, with so much added every second.",
    "That may surprise you, because in a tuned box the chance at first goes as the square of the time. The difference is that in the box one pure wave does the pushing, so all the arrows are in step. Ordinary light is a jumble of frequencies. Each has its own curve, with a height that goes as T² and a width that goes as 1/T. Add them all up, and you're left with just T.",
    "How large is the chance per second? It goes as μ², the square of the dipole that links the two states, and as the brightness of the light at the atom's own frequency. The rest of the light does nothing.",
    "And it's the same going up and going down. So the light loses one photon for every atom that goes up and gains one for every atom that comes down. Only the difference between the lower and the upper level counts. If both are equally full, the light passes as if the gas weren't there.",
  ],
  see: {
    demo: { plot: "lasergain" },
    guess: "A beam goes through a material. Set the share of atoms in the upper level to 0, then to 50, then to 80 percent. When does the beam get weaker, when does it stay the same, and when does it grow? Guess all three.",
    saw: "With 0 percent it comes out with 0.14 of its brightness. With 50 percent nothing changes, because as many photons are given as absorbed. With 80 percent it comes out 3.32 times as bright.",
  },
  plan: [
    "Is it one pure wave in tune, or ordinary light? For a pure wave the chance goes as T², and for ordinary light as T.",
    "What scales how? The dipole counts as its square. The brightness counts once, and only at the atom's own frequency.",
    "Count both directions with the same chance. The light loses (lower − upper) × chance.",
    "Falling by itself is a third process, and it goes as the cube of the frequency.",
  ],
  say: {
    ask: "Why can't strong light lift all the atoms of a gas into the upper level?",
    points: ["Light brings upper atoms down with the same chance as it lifts lower ones", "At first almost all of them are below, so more go up", "When both levels are equally full, as many go down as up", "So with only two levels, light alone never gets more than half of them up"],
    model: "Light doesn't only lift atoms. It also brings upper atoms down, with exactly the same chance. At first nearly all of them are below, so more go up than come down. But as the upper level fills, more and more come back down. When both levels hold the same number, the two streams are equal and nothing changes anymore. So with only two levels, light can never get more than half of the atoms up. A laser needs a trick, such as a third level.",
  },
  step: "What the formula says",
  before: { lesson: "evaporation-and-reactions", what: "Einstein's balance between light and atoms: up, down, and falling by themselves" },
  make: (r, level): Made | null => {
    if (level === 1) {
      if (r.chance(0.55)) {
        const lower = r.int(1, 30) * 100, upper = r.int(1, 30) * 100, rate = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), value = (lower - upper) * rate, them = r.pick(["atoms", "molecules", "ions in a glass"]);
        if (value === 0) return null;
        return {
          question: `In a tiny sample, ${num(lower)} ${them} are in the lower level and ${num(upper)} are in the upper one. Light of the right frequency gives each of them a chance of ${num(rate)} to jump every second. On average, how many photons a second is the light losing right now? Type a minus sign if it's gaining.`,
          right: { value, why: `Each second, the way up costs the light ${num(lower * rate)}, and the way down brings back ${num(upper * rate)}. So the light ${value > 0 ? `loses ${num(value)}` : `gains ${num(-value)}`}.` },
          wrong: [
            { value: lower * rate, why: "You counted only the ones that go up. The light also brings upper ones down, and each of those gives a photon back.", mistake: "one-direction", work: [`${num(lower)} × ${num(rate)} = ${num(lower * rate)}`] },
            { value: -upper * rate, why: "You counted only the ones that come down. The ones below are absorbing light at the same time.", mistake: "one-direction", work: [`−${num(upper)} × ${num(rate)} = −${num(upper * rate)}`] },
            { value: (lower + upper) * rate, why: "You added the two streams. But one absorbs photons and the other gives them.", mistake: "one-part", work: [`(${num(lower)} + ${num(upper)}) × ${num(rate)} = ${num((lower + upper) * rate)}`] },
          ],
          typed: { unit: "photons", hint: "The chance is the same going up and coming down. How many go up, and how many come down?" },
          solution: [`Up: ${num(lower)} × ${num(rate)} = ${num(lower * rate)} a second, and each absorbs a photon.`, `Down: the chance is the same, so ${num(upper)} × ${num(rate)} = ${num(upper * rate)} a second, and each gives a photon.`, `So the light loses ${num(lower * rate)} − ${num(upper * rate)} = ${many(value, "photon")} a second.`],
          sense: value > 0 ? "There are more below, so the light gets weaker. That's what happens in ordinary matter." : "There are more above, so the light gets stronger. That's what a maser or a laser needs.",
          proof: () => { let taken = 0; for (let i = 0; i < lower; i++) taken += rate; for (let i = 0; i < upper; i++) taken -= rate; return taken; },
        };
      }
      const a = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5]), b = r.pick([0.1, 0.2, 0.5, 2, 3, 4, 5, 10]), value = a * a * b;
      return {
        question: `Light shines on two kinds of atoms. For the second kind, the dipole that links the two levels is ${num(a)} times as large, and the light at its own frequency is ${num(b)} times as bright. How many times as large is its chance to jump each second?`,
        right: { value, why: `The chance goes as μ² and as the brightness: ${num(a)}² × ${num(b)} = ${num(value)}.` },
        wrong: [
          { value: a * b, why: "You used the dipole itself. The amplitude goes as the dipole, but the chance goes as its square.", mistake: "wrong-power", work: [`${num(a)} × ${num(b)} = ${num(a * b)}`] },
          { value: a * a * b * b, why: "You squared the brightness too. But it's already a square, because it goes as the square of the field.", mistake: "wrong-power", work: [`${num(a)}² × ${num(b)}² = ${num(a * a * b * b)}`] },
          { value: a * a, why: "You left out the brightness. Twice the light causes twice as many jumps.", mistake: "one-part", work: [`${num(a)}² = ${num(a * a)}`] },
        ],
        typed: { unit: "times", hint: "The chance per second is a fixed number × μ² × I(ω₀). Which of the two counts as a square?" },
        solution: ["The chance per second is 4π²k μ² I(ω₀)/(ħ²c).", `μ is ${num(a)} times as large, so μ² is ${num(a * a)} times as large.`, `The brightness gives another factor of ${num(b)}, so together it's ${num(a * a)} × ${num(b)} = ${num(value)}.`],
        sense: "The field pushes on the dipole and builds up an amplitude, and the chance is the square of that. So the dipole and the field both count as squares.",
        proof: () => { const step = 1e-4; return (step * a * Math.sqrt(b)) ** 2 / step ** 2; },
      };
    }
    if (level === 2) {
      if (r.chance(0.55)) {
        const pure = r.chance(0.5), t1 = r.pick([1, 2, 3, 4, 5, 10]), k = r.pick([2, 3, 4, 5]), P = r.pick([0.01, 0.02, 0.03, 0.04, 0.05, 0.08, 0.1, 0.15, 0.2]), value = pure ? P * k * k : P * k;
        return {
          question: `${pure ? "Atoms fly through a box with one pure wave, perfectly in tune." : "Ordinary light, a jumble of all frequencies, shines on atoms."} After ${t1} ${t1 === 1 ? "millionth" : "millionths"} of a second, ${num(P)} percent of them have jumped. What percentage has jumped after ${t1 * k} millionths of a second? The chances are still small.`,
          right: { value, why: pure ? `With one wave in tune the arrows add, so the amplitude is ${k} times as long and the chance is ${k * k} times as large.` : `In a jumble the chances add, so the chance grows in proportion to the time and is ${k} times as large.` },
          wrong: [
            { value: pure ? P * k : P * k * k, why: pure ? "That's the rule for ordinary light. In a pure wave all the pushes are in step, so the amplitude grows steadily and the chance goes as its square." : "That's the rule for one pure wave in tune. Here fewer and fewer frequencies stay in tune as time goes on, so you lose one factor of time.", mistake: "mixed-adding", work: [`${num(P)} × ${pure ? k : k * k} = ${num(pure ? P * k : P * k * k)}`] },
            { value: P, why: "The light keeps shining, so more and more of them jump.", mistake: "one-part", work: ["The light is the same, so the share is too."] },
            { value: P * Math.sqrt(k), why: "Here neither the amplitude nor the chance goes as the square root of the time.", mistake: "wrong-power", work: [`${num(P)} × √${k} = ${num(P * Math.sqrt(k))}`] },
          ],
          typed: { unit: "%", hint: "Ask first whether the pushes stay in step with each other. If they do, the arrows add. If not, the chances add." },
          solution: pure ? ["One pure wave in tune pushes the same way the whole time.", `So the amplitude grows steadily, and in ${k} times the time it gets ${k} times as long.`, `The chance is its square, so it's ${k * k} × ${num(P)} = ${num(value)} percent.`] : ["Each single frequency gives a peak with a height that goes as T² and a width that goes as 1/T.", "The frequencies aren't in step with each other, so their chances add. The sum is the area, T² × 1/T = T.", `So in ${k} times the time the chance is ${k} times as large, ${k} × ${num(P)} = ${num(value)} percent.`],
          sense: pure ? "This can't go on for long. Once the chance isn't small anymore, you need the sine squared." : "A fixed number of jumps each second is just what a light detector counts.",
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
        question: `${light} falls on an atom. At the atom's own frequency its brightness per unit of ω is I(ω₀) = ${num(I)} × 10⁻¹³ in standard units. The dipole that links the two levels lies along the field and is μ = ${num(mu)} × 10⁻²⁹ coulomb meters. On average, how many times a second does this light make the atom jump? Use chance per second = 1.07 × 10⁷¹ × μ² × I(ω₀).`,
        right: { value, why: `μ² = ${num(mu * mu)} × 10⁻⁵⁸. Multiplied by ${num(I)} × 10⁻¹³ and 1.07 × 10⁷¹, that's ${num(value)} a second.` },
        wrong: [
          { value: 1.07 * mu * I, why: "You forgot to square the dipole.", mistake: "wrong-power", work: [`1.07 × ${num(mu)} × ${num(I)} = ${num(1.07 * mu * I)}`] },
          { value: value * 10, why: "You lost a power of ten: 71 − 58 − 13 = 0.", mistake: "lost-unit", work: ["71 − 57 − 13 = 1"] },
          { value: value / I, why: "You left out the brightness of the light.", mistake: "one-part", work: [`1.07 × ${num(mu * mu)} = ${num(1.07 * mu * mu)}`] },
          { value: 1 / value, why: "That's the average time from one jump to the next, in seconds.", mistake: "upside-down", work: [`1 ÷ ${num(value)} = ${num(1 / value)}`] },
        ],
        typed: { unit: "a second", hint: "Square μ first, both the number and the power of ten. Then add up the powers of ten." },
        solution: [`μ² = ${num(mu)}² × 10⁻⁵⁸ = ${num(mu * mu)} × 10⁻⁵⁸.`, `For the powers of ten, 71 − 58 − 13 = 0, so they cancel.`, `That leaves 1.07 × ${num(mu * mu)} × ${num(I)} = ${num(value)} jumps a second.`],
        sense: "An atom usually falls by itself within a millionth of a second, long before light like this makes it jump. So nearly all the atoms are in the lower level nearly all the time.",
        proof: () => { const k = 8.988e9, field = Math.sqrt((8 * Math.PI * k * I * 1e-13) / 2.998e8), T = 1, height = ((mu * 1e-29 * field * T) / (2 * HBAR)) ** 2; let sum = 0; for (let i = -20000; i <= 20000; i++) { const w = i * 0.02, u = (w * T) / 2; sum += height * (i === 0 ? 1 : (Math.sin(u) / u) ** 2) * 0.02; } return sum / T; },
      };
    }
    if (r.chance(0.5)) {
      const rate = r.pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5, 1, 2]), t = r.pick([0.2, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5]), x = rate * t, value = 50 * (1 - Math.exp(-2 * x));
      if (x < 0.15 || x > 1.6) return null;
      return {
        question: `All the atoms of a thin gas are in the lower of two levels. Then ordinary light is switched on, which gives each atom a chance of ${num(rate)} per millionth of a second to jump, up or down. Ignore that some also fall by themselves. What percentage is in the upper level after ${num(t)} ${t === 1 ? "millionth" : "millionths"} of a second?`,
        right: { value, why: `The difference between the levels shrinks as e^(−2 × ${num(x)}) = ${num(Math.exp(-2 * x))}. So the share in the upper level is (1 − ${num(Math.exp(-2 * x))}) ÷ 2 = ${num(value / 100)}.` },
        wrong: [
          { value: 100 * (1 - Math.exp(-x)), why: "You only let atoms go up. But the same light brings upper ones back down.", mistake: "one-direction", work: [`1 − e^(−${num(x)}) = ${num(1 - Math.exp(-x))}`] },
          ...(x < 0.9 ? [{ value: 100 * x, why: "You let the share grow steadily. That's right only at the start, when nearly all of them are still below.", mistake: "grows-on", work: [`${num(rate)} × ${num(t)} = ${num(x)}`] }] : []),
          { value: 100 * (1 - Math.exp(-2 * x)), why: "This would end up at 100 percent. But once both levels are equally full, as many come down as go up, so it ends at one half.", mistake: "one-part", work: [`1 − e^(−${num(2 * x)}) = ${num(1 - Math.exp(-2 * x))}`] },
        ],
        typed: { unit: "%", hint: "Follow the difference between lower and upper. Each jump changes it by 2, so it shrinks at twice the rate of the jumps." },
        solution: [
          `Let n be the lower share minus the upper share. At the start it's 1.`,
          `In each short time, the stream up is rate × lower and the stream down is rate × upper. So n changes at the rate −2 × rate × n.`,
          `Anything that shrinks in proportion to itself goes as a power of e, here e^(−2 × rate × t) = e^(−${num(2 * x)}) = ${num(Math.exp(-2 * x))}.`,
          `Lower and upper add up to 1, so the upper share is (1 − ${num(Math.exp(-2 * x))}) ÷ 2 = ${num(value / 100)}, or ${num(value)} percent.`,
        ],
        sense: "However strong the light is, it never gets more than 50 percent up. A laser needs a third level or some other trick.",
        proof: () => { let up = 0; const dt = t / 4000; for (let i = 0; i < 4000; i++) { const half = up + (rate * (1 - 2 * up) * dt) / 2; up += rate * (1 - 2 * half) * dt; } return 100 * up; },
      };
    }
    const f = r.pick([48, 100, 500, 1000, 3000, 30000, 100000, 300000, 450000, 509000, 600000, 700000]), m = r.pick([1, 2, 3, 4, 5]), ratio = f / 24, days = 30, value = (days * 86400) / ratio ** 3 / (m * m);
    const scale = value > 86400 ? [1 / 86400, "days"] as const : value > 1 ? [1, "seconds"] as const : value > 1e-3 ? [1e3, "thousandths of a second"] as const : value > 1e-6 ? [1e6, "millionths of a second"] as const : [1e9, "billionths of a second"] as const;
    return {
      question: `With no light on it, an upper ammonia molecule (24 gigahertz) falls by itself after about 30 days on average. Another molecule or atom has a line at ${num(f)} gigahertz, and its dipole is ${m === 1 ? "as large as that of ammonia" : `${m} times as large`}. How long does it take to fall by itself, on average, in ${scale[1]}? (The chance per second goes as f³ and as μ².)`,
      right: { value: value * scale[0], why: `The chance is (${num(f)} ÷ 24)³${m === 1 ? "" : ` × ${m}²`} = ${num(ratio ** 3 * m * m)} times as large, so the time is ${num(days * 86400)} s divided by that.` },
      wrong: [
        { value: ((days * 86400) / ratio ** 2 / (m * m)) * scale[0], why: "You used the square of the frequency, but the chance goes as the cube.", mistake: "wrong-power", work: [`(${num(f)} ÷ 24)² = ${num(ratio ** 2)}`] },
        ...(m === 1 ? [] : [{ value: ((days * 86400) / ratio ** 3 / m) * scale[0], why: "You used the dipole itself, but the chance goes as its square.", mistake: "wrong-power", work: [`${num(ratio ** 3, 4)} × ${m} = ${num(ratio ** 3 * m, 4)}`] }, { value: ((days * 86400) / ratio ** 3) * scale[0], why: "You left out the dipole.", mistake: "one-part", work: [`${num(days * 86400)} ÷ (${num(ratio ** 3, 4)}) = ${num((days * 86400) / ratio ** 3)} s`] }]),
        { value: ((days * 86400) / ratio / (m * m)) * scale[0], why: "You let the chance grow in proportion to the frequency, but it goes as the cube.", mistake: "wrong-power", work: [`${num(f)} ÷ 24 = ${num(ratio)}`] },
        { value: value * scale[0] * ratio ** 3, why: "You left out the frequency.", mistake: "one-part", work: [m === 1 ? `30 days are ${num(days * 86400)} s` : `${num(days * 86400)} ÷ ${m * m} = ${num((days * 86400) / m / m)} s`] },
      ],
      typed: { unit: scale[1], hint: "How many times as large is the chance per second? The time is shorter by the same factor." },
      solution: [`The frequency is ${num(f)} ÷ 24 = ${num(ratio)} times as high, and the cube of that is ${num(ratio ** 3)}.`, m === 1 ? "The dipole is the same, so it doesn't change anything." : `The dipole gives another factor of ${m}² = ${m * m}.`, `So the chance per second is ${num(ratio ** 3 * m * m)} times as large, and the time is shorter by the same factor.`, `30 days is ${many(days * 86400, "second")}. Divided by that factor, it's ${many(value, "second")}${scale[0] === 1 ? "" : `, or ${num(value * scale[0])} ${scale[1]}`}.`],
      sense: f > 200000 ? "This is visible light or close to it. States up there usually live this briefly, which makes it hard to build lasers for short waves." : f > 1000 ? "This is between microwaves and visible light, and so is the time." : "At low frequencies, falling by itself hardly matters. That's why a maser adds so little noise.",
      proof: () => { const once = (hz: number, dip: number) => (4 * 8.988e9 * (2 * Math.PI * hz) ** 3 * dip * dip) / (3 * HBAR * 2.998e8 ** 3); return ((days * 86400 * once(24e9, 4.9e-30)) / once(f * 1e9, 4.9e-30 * m)) * scale[0]; },
    };
  },
};

const inStep: Idea = {
  id: "in-step", name: "It all depends on staying in step", concept: true,
  spot: "You're asked why the box has to be tuned, what a wave does to molecules, or how a maser or a laser differs from a lamp.",
  teach: [
    "Push a heavy church bell with one finger. One push does nothing. But if you push every time it's just starting to swing away from you, after a few minutes it rings. Push at the wrong rhythm, and your later pushes take away what the first ones gave.",
    "That's how the wave in the box pushes a molecule. The arrow of state I runs ahead of the arrow of state II by 24 billion turns a second. If the wave swings in the same rhythm, every push helps, and even a tiny field brings the molecule down. A steady field, or one with another rhythm, pushes one way and then the other, and in the end nothing has happened.",
    "It works in the other direction too. The wave that brings a molecule down gains its photon, and that photon joins the wave in step. So the wave grows and stays pure. This is stimulated emission. In a lamp, each atom gives off its light at some random moment, like people in a crowd all shouting. A laser is more like a choir.",
    "But being in step doesn't decide which way the energy goes, because the same wave lifts lower molecules just as well. For the wave to grow, there have to be more above than below.",
  ],
  see: {
    demo: { plot: "pushpower" },
    guess: "You see the push on a swing, its speed, and the power that the push delivers. At 0° the push and the speed are in step. How much power is left at 60°? What about 90°, where the push is just as strong as before? Make a guess, then move the slider.",
    saw: "At 60° half of the power is left, and at 90° there's none. The push is as strong as ever, but at 90° it helps half of the time and hinders the other half. What counts is being in step.",
  },
  plan: [
    "Do the pushes stay in step with the molecule? Only then do they add up.",
    "In step, the arrows add and the effect grows quickly. Out of step, it cancels, or only the chances add.",
    "Which molecules are there? Upper ones give photons, and lower ones absorb them.",
    "Don't confuse being strong with being in step. A weak wave in tune can do more than a strong one that's out of tune.",
  ],
  say: {
    ask: "What does a laser have that an ordinary lamp doesn't?",
    points: ["The wave that's already there brings the atoms down", "So each new photon joins it in step", "There have to be more atoms above than below, or the wave would be absorbed", "It isn't the power, since many lasers are weaker than a lamp"],
    model: "In a lamp, each atom gives off its light by itself, at its own moment. The waves are out of step and go every which way. In a laser there are more atoms above than below, and the light that's already there brings them down. So each new bit of light is in step with the wave and goes the same way. That makes one long, pure wave of nearly one color, and it doesn't have to be strong at all.",
  },
  step: "A link that swings",
  before: { lesson: "resonance", what: "why small pushes at the right rhythm build up a large swing" },
  make: fromCases({
    1: [
      (r) => {
        const [thing, f] = r.pick([["ammonia molecules", "24 gigahertz"], ["cesium atoms", "9.19 gigahertz"], ["hydrogen atoms", "1.42 gigahertz"], ["rubidium atoms", "6.83 gigahertz"]] as const);
        return {
          question: `The ${thing} in a maser have a rhythm of ${f}. The box swings clearly faster than that. What happens to the ${thing} that fly through it in the upper state?`,
          right: ["Almost all come out still in the upper state, with their energy", "The pushes aren't in step, so the later ones undo what the first ones did."],
          wrong: [["They go down even sooner, because the box swings faster", "Here faster just means out of step, so nothing adds up.", "more-is-better"], ["They can't get into the box", "They fly in as before. The tuning only decides what happens to their state.", "jobs-mixed"]],
          solution: [`The arrow of the upper state runs ahead of the other one at ${f}.`, "If the link swings in another rhythm, its pushes keep changing direction.", "After each full turn they cancel. So almost nothing goes down, and the energy flies back out of the box."],
          sense: "A child on a swing gets nowhere if you push at random moments.",
          because: "Draw the little arrows tip to tail. They form a circle that closes again and again and never gets far from where it started.",
        };
      },
      (r) => {
        const V = r.pick(["strong", "very strong", "weak"]), who = r.pick(PEOPLE);
        return {
          question: `${who} puts a ${V} steady field in the box instead of a swinging one. Will it bring sorted ammonia molecules from the upper state to the lower one?`,
          right: ["No, because its pushes cancel after each full turn", "One arrow runs ahead of the other 24 billion times a second. So a steady push helps for half a turn and hinders for the other half."],
          wrong: [["Yes, even better than a swinging one, because it pushes all the time", "Pushing all the time isn't the same as pushing in step. In each turn, the second half undoes the first half.", "more-is-better"], ["Yes, because a field moves the levels", "It does move them, even farther apart. But a molecule stays in its level.", "energy-is-push"]],
          solution: ["For states I and II, the field is the link between them.", "The arrow of I runs ahead of the arrow of II, all the way around 24 billion times a second. So a steady link pushes in every direction in turn.", "Those pushes cancel after each full turn. Only a link that swings in the same rhythm stays in step."],
          sense: "It's like leaning on a swing with a steady hand. It hangs a little to one side, but it doesn't start swinging.",
          because: "In a steady field, a molecule in a level with a definite energy stays there, because nothing measurable changes in such a state.",
        };
      },
      (r) => {
        const color = r.pick(["red", "green", "blue", "infrared"]), power = r.pick(["one thousandth", "five thousandths", "two thousandths"]);
        return {
          question: `A laser with ${color} light gives only ${power} of a watt. A light bulb gives a few watts of light. What does the laser have that the bulb doesn't?`,
          right: ["Waves in step, of nearly one color, all going the same way", "That's why its light can be focused to a tiny spot or sent a long way, even though there's much less of it."],
          wrong: [["More power, or else it wouldn't be so dangerous for your eyes", "It has far less. It's dangerous because all of it lands on one tiny spot in the eye.", "more-is-better"], ["Faster light, so its beam reaches farther", "In empty space all light travels at the same speed, whatever it comes from.", "more-is-better"]],
          solution: [`Compare the power. It's ${power} of a watt against a few watts, so the bulb wins.`, "In the bulb, each atom sends out light at its own moment, in every direction and in all colors.", "In the laser, the wave that's already there brings the atoms down. So the new light joins it in step, in the same direction and with the same color."],
          sense: "A crowd can be louder than a choir, but it isn't singing.",
          because: "Send laser light through two slits that are far apart, and you still see sharp stripes. With the bulb you don't see any.",
        };
      },
      (r) => {
        const what = r.pick(["A microwave of the right frequency", "A weak wave from outside, perfectly in tune,"]);
        return {
          question: `${what} passes an ammonia molecule in the upper state and brings it down. What happens to the wave?`,
          right: ["It gains one photon, which swings in step with the rest", "The energy the molecule gives up goes into the very wave that brought it down."],
          wrong: [["It loses a photon, because it had to push the molecule", "Bringing something down doesn't cost the wave energy. It's the molecule that gives its energy to the wave.", "one-direction"], ["It stays the same, and the molecule sends out a wave of its own", "That would be falling by itself. Here the wave causes the fall, and the photon joins it.", "one-part"]],
          solution: ["The molecule goes from E₀ + A to E₀ − A, so it gives up an energy of 2A.", "The wave is what links the two states, so the energy goes into this wave.", "The wave now has one more photon, with the same rhythm and in step."],
          sense: "That's where the name comes from: amplification by stimulated emission.",
          because: "The total energy has to stay the same. The molecule has lost 2A, and the field in the box is the only thing it's linked to.",
        };
      },
    ],
    2: [
      (r) => {
        const many = r.pick(["ten times", "a hundred times", "five times"]);
        return {
          question: `The box is badly out of tune. Somebody makes its field ${many} as strong, but it's still far too weak to flip a molecule before the two get out of step. Does that help?`,
          right: ["Hardly, because the pushes still cancel after each full turn", "All of them are larger now. But a circle made of longer arrows is just a larger circle, and it still closes."],
          wrong: [["Yes, because a stronger field makes up for the bad tuning", "The molecule goes slightly farther and comes back just as surely. The problem is that they're out of step, not that the field is weak.", "more-is-better"], ["Yes, because then the photons have more energy", "A stronger field has more photons, not bigger ones. The energy of each one depends on the frequency.", "more-is-better"]],
          solution: ["Each push is a small arrow, and out of tune each one is turned slightly from the one before.", "The chain closes into a circle after a time 1 ÷ error.", "A stronger field makes the circle larger, but as long as it's still small, almost nothing goes down. To make the chain straight, you have to tune the box."],
          sense: "In numbers, the most that ever goes down is K²/(K² + D²). If D is much larger than K, that stays small.",
          because: "In perfect tune, even one percent of the field brings every molecule down if you wait long enough. Out of tune, a weak field never does.",
        };
      },
      (r) => {
        const n = r.pick([100, 1000, 10000]);
        return {
          question: `${num(n)} sorted molecules go down in a tuned box, one after the other. In another container ${num(n)} molecules fall by themselves, with no wave around. How do the two waves that come out compare?`,
          right: ["The box gives one pure wave, and the container gives a jumble", "In the box, each photon joins the wave that brought its molecule down. By themselves, molecules fall at random moments and send light in all directions."],
          wrong: [["They're the same, because the same energy is given off", "The energy is the same. But the order is different, and that changes how strong and how pure the wave is.", "one-part"], ["The container gives the stronger wave, because nothing forces the molecules", "Without a shared wave, the arrows point every which way and mostly cancel.", "mixed-adding"]],
          solution: ["In both cases each molecule gives one photon of the same size.", "In the box, the photons join a wave that's already there, in step, so the arrows add.", "In the container each one starts at its own moment. The arrows point every which way, so only the chances add."],
          sense: `For the brightness straight ahead, that's a difference like ${num(n)} squared compared with ${num(n)}.`,
          because: "Send the two waves into a sharp radio receiver. The first gives one clear tone, and the second gives only hiss.",
        };
      },
      (r) => {
        const where = r.pick(["a radio telescope", "the receiver for a space probe", "a sensitive microwave receiver"]);
        return {
          question: `A maser is used as an amplifier for ${where}. Its beam is a little too thin to keep a field going on its own. Why does it add so little noise?`,
          right: ["Because hardly any of the molecules fall by themselves", "Noise would come from photons that are out of step. At such low frequencies those are rare, and nearly all the photons are released by the wave itself."],
          wrong: [["Because it's so strong that the noise doesn't matter", "It's weak. A maser gives billionths of a watt.", "more-is-better"], ["Because the rods filter the noise out of the beam", "The rods sort molecules. They don't do anything to the wave.", "jobs-mixed"]],
          solution: ["A weak wave comes in and brings upper molecules down, and each one adds a photon in step.", "Noise would come from molecules that fall by themselves, at random moments.", "How often that happens goes as the cube of the frequency. At 24 gigahertz it takes a month or more, and a molecule is in the box for only a fraction of a thousandth of a second."],
          sense: "It was with an ear this quiet that the faint glow of the early universe was found.",
          because: "Block the incoming wave, and almost nothing comes out of the box. So what comes out with the wave is nearly all wave.",
        };
      },
      (r) => {
        const [what, few] = r.pick([["ammonia gas at room temperature", "2 in 1,000"], ["ammonia gas at 400 kelvins", "3 in 2,000"], ["ammonia gas cooled to 200 kelvins", "3 in 1,000"]] as const);
        return {
          question: `A microwave with exactly the frequency of ammonia goes through ${what}, unsorted. Everything stays perfectly in step. So why does the wave get weaker instead of stronger?`,
          right: ["Because slightly more molecules are below than above", "Those below absorb more than the others give. Being in step makes something happen, but the numbers decide which way it goes overall."],
          wrong: [["Because the gas isn't in tune with the wave", "It is in tune, and that's exactly why it absorbs. Out of tune, the wave would pass through.", "jobs-mixed"], ["Because in a gas all the molecules are in the lower state", "Nearly half of them are above. But it's slightly less than half, and that small difference counts.", "heat-chooses"]],
          solution: ["The wave brings down upper molecules and lifts lower ones with the same chance.", `Heat always leaves slightly more below. Here the surplus is about ${few}.`, "So slightly more photons get absorbed than given, and the wave gets weaker."],
          sense: "The first ammonia clock used exactly this. It looked for the frequency at which the gas absorbs the most.",
          because: "If the gas made the wave stronger, energy would flow by itself out of heat at a single temperature into a pure wave, and that never happens.",
        };
      },
      (r) => {
        const n = r.pick(["ten", "five", "twenty"]);
        return {
          question: `A molecule passes through ${n} short tuned boxes in a row. In each one the field is so weak that on its own it would bring down one molecule in 10,000. All the fields swing in step with each other and with the molecule. What's the chance to be down at the end?`,
          right: [`It's ${n === "ten" ? 100 : n === "five" ? 25 : 400} in 10,000, much more than ${n} times as much`, "The arrows add, so every box makes the amplitude longer by the same amount, and the chance is its square."],
          wrong: [[`It's ${n === "ten" ? 10 : n === "five" ? 5 : 20} in 10,000, ${n} times as much as in one box`, "That would be right if the pushes weren't in step. Here they are, so the arrows add first.", "mixed-adding"], ["It's still 1 in 10,000, because each box starts over", "The molecule remembers. Its two arrows keep turning between the boxes, and the next push adds to what's already there.", "one-part"]],
          solution: ["One box makes an arrow of length 0.01 in the lower state, because 0.01² is 1 in 10,000.", `The fields are in step with the molecule, so all ${n} arrows point the same way. Together they make ${n === "ten" ? "0.1" : n === "five" ? "0.05" : "0.2"}.`, `Squared, that's ${n === "ten" ? "0.01, or 100" : n === "five" ? "0.0025, or 25" : "0.04, or 400"} in 10,000.`],
          sense: "Clocks use this. They have two short boxes far apart, and the long flight between them makes the peak sharp.",
          because: "It's the same as one box with the total time, where the chance goes as the square of the time as long as it's small.",
        };
      },
    ],
    3: [
      (r) => {
        const [far, gain] = r.pick([["one meter", "ten"], ["two meters", "twenty"], ["half a meter", "five"]] as const);
        return {
          question: `A clock has two short tuned boxes ${far} apart, with nothing between them. Each one takes the atom halfway to the other state. The time between the boxes is ${gain} times as long as the time in one box. Why is this better than one box?`,
          right: ["A small error in rhythm builds up in the time between them", "Between the boxes the atom and the wave each keep their own rhythm, and the second box compares the two. After a long time even a small error shows."],
          wrong: [["Two boxes push twice as hard as one", "Two half flips do no more than one whole flip in one box. What's new is the time in between.", "more-is-better"], ["The atom can rest from the first push between the boxes", "It doesn't rest. One of its two arrows keeps running ahead of the other at the atom's own rhythm, and that's exactly what gets measured.", "one-part"]],
          solution: ["The first box makes an equal mixture of the two states.", "On the way to the second box, one arrow runs ahead of the other at the atom's rhythm, while the wave swings at its own.", "If the two rhythms are the same, the second box completes the flip. If they differ, its push comes at the wrong angle.", "The longer the flight, the smaller the difference you can see. The width of the peak is about 1 divided by the time in between."],
          sense: "Norman Ramsey came up with this in 1949. Fountain clocks do it with one box that the atoms pass through twice.",
          because: "The angle by which the two rhythms get out of step is the difference times the time, and most of that time is spent between the boxes.",
        };
      },
      (r) => {
        const half = r.pick(["exactly half of the time", "exactly T/2"]);
        return {
          question: `In a tuned box, the field brings a molecule down in a time T. But this time, after ${half}, the field is reversed, so from then on plus is minus and minus is plus. What state does the molecule come out in?`,
          right: ["In the upper state, because the second half undoes the first", "The second half pushes with the opposite sign, so it takes back exactly what the first half gave."],
          wrong: [["In the lower state, because the field was on for the whole time T", "The time and the strength are right, but the pushes aren't in step. The second half works against the first.", "one-part"], ["Half and half, because only the first half counts", "The second half counts too. It takes back what the first half gave.", "one-part"]],
          solution: ["After the first half the molecule is halfway there, and the two arrows are equally long.", "Reversing the field changes the sign of the link, so from then on every push goes the other way.", "Those pushes bring the molecule back by as much as it had gone, so at the end it's up again."],
          sense: "If you push a swing for a while and then keep pushing at the wrong moments, you bring it to a stop.",
          because: "With the opposite sign of the link, the law of change is the same law running backward in time, so the molecule retraces its path.",
        };
      },
      (r) => {
        const [small, large] = r.pick([["a small round ball", "a large round ball"], ["a tight round cloud", "a wide round cloud"]] as const);
        return {
          question: `In an atom, the electron is spread out like ${small} in one state and like ${large} in another. A light wave of exactly the right frequency shines on it, long and strong, but you see practically no jumps. Why?`,
          right: ["The link between these two states is zero", "Whatever the field does on one side of the middle, it undoes on the other. Being in step doesn't help if there's no push. We call a jump like this forbidden."],
          wrong: [["The light is too weak, and more of it would make the atom jump", "Any number times zero is zero. As long as the link is zero, more light won't help.", "more-is-better"], ["The frequency can't be right after all", "It is right, but the right frequency isn't enough. The field also needs a way to grab the atom.", "jobs-mixed"]],
          solution: ["Every place adds a bit to the link: the amplitude there in one state, times the amplitude there in the other, times the energy the field gives the electron there.", "On one side of the middle that energy is above zero, and on the other side it's just as far below.", "A round ball is the same on both sides. So every bit is canceled by one from the opposite side, and the link is zero."],
          sense: "Jumps like this often still happen in weaker ways, thousands or millions of times more slowly.",
          because: "Look at the lines that a gas absorbs. The one that would belong to this jump is missing or very faint, even though both levels exist.",
        };
      },
      (r) => {
        const [kind, trick] = r.pick([["a ruby", "a bright flash lifts atoms to a third level, and from there they quickly drop to the middle one and pile up"], ["a laser crystal", "a lamp lifts atoms to a third level, and from there they quickly drop to the middle one and pile up"]] as const);
        return {
          question: `You can't sort the atoms in ${kind} with rods. Instead ${trick}. Why not just use light that lifts them straight to the level where you want them?`,
          right: ["Because that light would bring them back down as well", "Light on two levels works both ways, so it never gets more than half of the atoms up. With a third level the way up and the way down are different, so the middle level can hold more than the lowest."],
          wrong: [["Because the light isn't strong enough for that", "Even the strongest light only makes the two levels equal. More strength wouldn't help.", "more-is-better"], ["Because the light would then be out of step", "You don't need order to lift atoms. The trouble is that the same light brings them back down.", "mixed-adding"]],
          solution: ["For the light to grow, there have to be more atoms above than below.", "Light between two levels lifts atoms and brings them down with the same chance. Once it's half and half, it gets no further.", "From the third level the atoms drop by themselves to the middle one, and the light can't bring them down from there.", "So they pile up until there are more in the middle level than in the lowest one."],
          sense: "It's like pumping water over a wall into a basin. The water can't run back the way it came.",
          because: "Start with 100 below and 0 above, with equal chances up and down. The difference shrinks to 50, then 25 and so on, but it never changes its sign.",
        };
      },
      (r) => {
        const mirror = r.pick(["two mirrors", "two parallel mirrors"]);
        return {
          question: `In a rod, more atoms are above than below. Without mirrors it only glows, but with ${mirror} at the ends it gives a sharp beam. What do the mirrors do?`,
          right: ["They send the light through the atoms again and again", "A wave that fits grows on every trip, and only light that runs along the rod comes back. So one direction and one frequency win."],
          wrong: [["They lift the atoms to the upper level", "That's the job of a lamp or a current. The mirrors only send light back.", "jobs-mixed"], ["They add energy to the light, because every mirror makes light stronger", "A mirror doesn't add any energy. It only sends the light back, and it always loses a little.", "jobs-mixed"]],
          solution: ["Any light that passes brings down upper atoms and gets stronger, but only a little on one short trip.", "The mirrors send it back and forth, so a wave along the axis passes the atoms many times.", "Waves in other directions leave right away, and a wave whose rhythm doesn't fit between the mirrors gets out of step with itself.", "That leaves one pure wave in one direction."],
          sense: "They do for light what the metal box does for microwaves.",
          because: "Tilt one of the mirrors by a tiny bit and the beam goes out, even though the lamp and the atoms are the same as before.",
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
        "Compare the gap with the heat, 0.0001 eV against 0.026 eV. The gap is much smaller, so we can use the shortcut.",
        "As a share of all the molecules, the surplus is gap ÷ (2 k T). The bottom is 2 × 0.026 = 0.052.",
        "0.0001 ÷ 0.052 = 0.00192.",
        "Out of 1,000 molecules that's 1.9, or about 2.",
      ],
      sense: "So about 501 are below and 499 above. The two levels are almost equally full, as you'd expect when the heat is so much larger than the gap.",
      typed: [
        { value: 3.846, why: "You divided by k T alone, which compares the surplus with just one level. All 1,000 are spread over two levels, so the share is half of that.", mistake: "one-part", work: ["0.0001 ÷ 0.026 = 0.0038", "× 1,000 = 3.8"] },
        { value: 1000, why: "They'd all be below only if there were hardly any heat. Here the heat is 260 times as large as the gap.", mistake: "heat-chooses", work: ["The lower state has less energy, so they're all there."] },
        { value: 0.001923, why: "That's the surplus as a share of all the molecules. The question asks for the number out of 1,000.", mistake: "stopped-early", work: ["0.0001 ÷ 0.052 = 0.0019"] },
        { value: 501, why: "That's how many are in the lower state. The question asks how many more that is than in the upper state.", mistake: "stopped-early", work: ["500 + 1 = 501"] },
      ],
    },
    // The link A is 5 units and με is 12 units. How far above E₀ is the upper level?
    u6gwum: {
      idea: "field-levels", level: 1,
      solution: [
        "In a field the levels are at E₀ ± √(A² + μ²ε²).",
        "The squares are 5² = 25 and 12² = 144, and together they make 169.",
        "The root of 169 is 13. So the upper level is 13 units above E₀, and the lower one is 13 below.",
      ],
      sense: "13 is more than 12 and less than 5 + 12, as the long side of a right triangle has to be.",
      typed: [
        { value: 17, why: "You just added the leak and the field. But they act like the two short sides of a right triangle.", mistake: "added-plainly", work: ["5 + 12 = 17"] },
        { value: 26, why: "That's from the lower level to the upper one. The question starts from E₀, in the middle.", mistake: "half-the-gap", work: ["2 × 13 = 26"] },
        { value: 169, why: "That's the square. You still need to take the root.", mistake: "stopped-early", work: ["25 + 144 = 169"] },
        { value: 12, why: "That's what the field alone would do. The leak matters too.", mistake: "one-part", work: ["The field moves it by 12."] },
      ],
    },
    // Ammonia between two flat plates with a perfectly even field. Why does the beam not split?
    oni7z6: {
      idea: "sorting", level: 1,
      solution: [
        "In the field the two states have different energies. State I has more than it does without a field, and state II has less.",
        "But a push doesn't come from the energy itself. It comes from how the energy changes from one place to the next.",
        "Between the plates the field is the same everywhere, so each state has the same energy everywhere.",
        "With no slope there's no push, so the beam goes straight on.",
      ],
      sense: "Near rods or a sharp edge the field is uneven, and there the beam does split.",
      options: [{ mistake: "neutral-no-push", work: ["Plus and minus are equal, so the field has nothing to push on."] }, { mistake: "energy-is-push", work: ["They don't get pushed apart, so their energies must be equal."] }, null],
    },
    // How strong must the field be to bring a molecule surely down in 0.0002 seconds?
    "1ouorqu": {
      idea: "flip-time", level: 1,
      solution: [
        "The molecule is first certain to be down when the angle με T/2ħ is 90°, or π/2. That gives ε = πħ/(μT).",
        "On top we have 3.14 × 1.05 × 10⁻³⁴ = 3.30 × 10⁻³⁴.",
        "On the bottom we have 4.9 × 10⁻³⁰ × 0.0002 = 9.8 × 10⁻³⁴.",
        "The powers of ten cancel, so it's 3.30 ÷ 9.8 = 0.34 volts per meter.",
      ],
      sense: "That's very weak. But the molecule feels it for 0.0002 seconds, and in that time the field swings nearly 5 million times, always in step.",
      typed: [
        { value: 0.107, why: "You left out the π. It comes from the quarter turn that the angle has to make.", mistake: "one-part", work: ["1.05 ÷ 9.8 = 0.107"] },
        { value: 2.13, why: "You used h instead of ħ, and h is 6.28 times larger.", mistake: "lost-unit", work: ["3.14 × 6.63 ÷ 9.8 = 2.12"] },
        { value: 2.97, why: "You divided the wrong way around. A longer stay has to need a weaker field.", mistake: "upside-down", work: ["9.8 ÷ 3.30 = 3.0"] },
        { value: 0.673, why: "With this field the molecule goes down and comes back up. It's first certain to be down at 90°, not at 180°.", mistake: "there-and-back", work: ["2 × 0.337 = 0.673"] },
      ],
    },
    // Why must the box be tuned so exactly?
    "6aea3s": {
      idea: "in-step", level: 1,
      solution: [
        "Each swing of the field does only a tiny bit to the molecule, and it takes millions of swings to bring it down.",
        "So all those tiny bits have to point the same way. They do if the field swings in the rhythm of the molecule, 2A/h.",
        "If the box is slightly off, the bits slowly turn, and the later ones undo the earlier ones.",
      ],
      sense: "During its stay the molecule sees about 5 million swings. If the box is off by just one swing in that time, the effect is gone.",
      options: [null, { mistake: "more-is-better", work: ["To make something happen, the wave needs enough energy."] }, { mistake: "jobs-mixed", work: ["The box guides the molecules, so it has to fit them exactly."] }],
    },
    // You want a better clock, so the peak should be ten times narrower.
    sqpmra: {
      idea: "tuning", level: 2,
      solution: [
        "The peak is about 1/T wide, where T is the time a molecule spends with the wave.",
        "In that time it compares two rhythms. A small difference only shows once it has had time to grow to a full swing.",
        "For a peak ten times narrower, a difference ten times smaller has to show. So the molecules need ten times as long.",
      ],
      sense: "In numbers, 0.0002 seconds gives 5 kilohertz, and 0.002 seconds gives half a kilohertz.",
      options: [{ mistake: "more-is-better", work: ["A stronger field has a clearer effect, so the peak is sharper."] }, null, { mistake: "more-is-better", work: ["With more molecules, everything gets more precise."] }],
    },
    // The power of a beam of 10¹⁴ molecules a second.
    "1n1qrnr": {
      idea: "power", level: 1,
      solution: [
        "Each molecule goes down once and leaves one photon of 1.59 × 10⁻²³ joules.",
        "There are 10¹⁴ of them each second, and 10¹⁴ × 1.59 × 10⁻²³ = 1.59 × 10⁻⁹ joules.",
        "Joules per second are watts, and 10⁻⁹ is a billionth, so it's 1.59 billionths of a watt.",
      ],
      sense: "There are very many molecules, but each one brings so little energy that the power still comes out tiny.",
      typed: [
        { value: 0.00159, why: "That's in millionths of a watt. A billionth is 10⁻⁹.", mistake: "lost-unit", work: ["1.59 × 10⁻⁹ W = 0.00159 millionths of a watt"] },
        { value: 3.18, why: "Each molecule leaves one photon, not two, because it goes down only once.", mistake: "there-and-back", work: ["2 × 1.59 = 3.18"] },
        { value: 15.9, why: "You lost a power of ten: 14 − 23 = −9.", mistake: "lost-unit", work: ["10¹⁴ × 1.59 × 10⁻²³ = 1.59 × 10⁻⁸"] },
      ],
    },
    // Light of just the right frequency on a gas with equal numbers above and below.
    sdj71h: {
      idea: "light-jumps", level: 1,
      solution: [
        "The light lifts molecules from the lower level, and each one absorbs a photon from the beam.",
        "It also brings molecules down from the upper level, and each one adds a photon to the beam.",
        "For each molecule the chance is the same in both directions, and here there are equal numbers of both kinds.",
        "So as many photons are given as absorbed, and on average the light neither gains nor loses.",
      ],
      sense: "It's as if the gas weren't there. With slightly more below the light gets weaker, and with slightly more above it grows.",
      options: [{ mistake: "one-direction", work: ["Gases absorb light, so the light gets weaker."] }, null, { mistake: "one-direction", work: ["Upper molecules give off light, so it gets stronger."] }],
    },
    // What is special about light from a laser?
    "1xtjug6": {
      idea: "in-step", level: 1,
      solution: [
        "In a laser, the light that's already there brings the atoms down.",
        "So each new photon joins the wave in step, with the same color and in the same direction.",
        "In a lamp, each atom gives off its light at its own moment, in any direction.",
        "So what's special is the order, not the amount or the speed.",
      ],
      sense: "A laser pointer gives only a thousandth of a watt or so. But its spot on a far wall is small and bright, because all the light goes the same way.",
      options: [{ mistake: "more-is-better", work: ["Lasers can cut steel, so they must be powerful."] }, null, { mistake: "more-is-better", work: ["Something this special must also be faster."] }],
    },
  },
};
