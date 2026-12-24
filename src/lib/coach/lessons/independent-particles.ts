import { usable } from "../build";
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake, Value } from "../types";
import { capital, CHARGE, ELECTRON, num as written, PEOPLE, PLANCK, round } from "../write";

/** Four digits in every worked line, so that a sum comes out as it is written. The choices are rounded to three. */
const num = (x: number, digits = 4) => written(x, digits);

const mistakes: Mistake[] = [
  {
    id: "all-at-bottom", habit: "limits", name: "Sent everybody to the bottom",
    thinking: "Things settle at the lowest place that they can reach. Water does, and so does a ball. If one electron sits in the lowest level, it seems that all the others should join it.",
    why: [
      "Then the third electron of lithium would sit deep down with the first two, and it would be hard to pull off. Measured, it takes 5.4 eV, and in helium 24.6. The third one was sent upstairs.",
      "Water can always find room beside other water. But two electrons with equal spins cannot be in one state at all. So “the lowest place that they can reach” is, for most of them, a higher one.",
    ],
    fix: "Fill from below, two to a level, and stop when all electrons have a place. Only then add up.",
    always: "Two to a level, from below, until everybody has a seat.",
  },
  {
    id: "one-per-level", habit: "part", name: "Gave each level a single seat",
    thinking: "You remembered that no two electrons may be in the same state, and that is the heart of the matter. Then you took a level for a state.",
    why: [
      "Helium shows that there are two seats. Both of its electrons are in the lowest level, and it takes 24.6 eV to pull one off, whichever it is. In lithium the third one comes off for 5.4 eV. It is the first that had to go higher.",
      "An electron has a spin, up or down. Spin up in this level and spin down in this level are two different states with the same energy.",
    ],
    fix: "Count states and not levels. Each level has room for one electron with spin up and one with spin down.",
    always: "One level, two seats: one for each spin.",
  },
  {
    id: "stays-put", habit: "picture", name: "Thought it stays where it is",
    thinking: "This one spin was turned over, and nothing pushes it. A thing that nobody pushes stays where it was put, like a coin on a table.",
    why: [
      "A turned spin is no thing. It is a difference between neighbors, and two unlike neighbors can trade: up-down becomes down-up, and back again. After one trade the odd one sits a place farther on.",
      "It is the ammonia molecule again. Start the nitrogen on one side, and it does not stay there, for the other side is just as good and there is a way across.",
    ],
    fix: "Ask which other arrangements look just as good and can be reached by one trade. The state leaks into all of them.",
    always: "Where two neighbors differ, they can trade.",
  },
  {
    id: "flips-apart", habit: "adding", name: "Added as if they were apart",
    thinking: "One turned spin costs 2A, so several of them should cost 2A each. That is right as long as they are far from each other, and it is the trick of the whole lesson.",
    why: [
      "Think of garden fences. A garden in a row of open land needs a fence on both sides. Two gardens side by side need no fence between them, if the neighbors like each other. So the two together need two fences and not four.",
      "In the row the cost sits between unlike neighbors, not in the spins themselves. Two turned spins side by side are alike, so there is nothing to pay between them.",
    ],
    fix: "Do not count the turned spins. Go along the row and count the places where up stands beside down.",
    always: "Count the borders between unlike neighbors, not the flips.",
  },
  {
    id: "wrong-zero", habit: "names", name: "Counted from the wrong line",
    thinking: "The energy that you found is a true difference. But there are several lines from which one can count here: a single electron at E₀, a separate double bond, the bottom level, or the level next to it.",
    why: [
      "A hut stands 2,000 m above the sea and 500 m above the village. Both numbers are right. Which one you need depends on where you set out.",
      "The six electrons of benzene lie 8A below six single ones. But three separate double bonds would already gain 6A. What is special about the ring is only the difference, 2A.",
    ],
    fix: "Write down both energies in full, with their E₀, and subtract one from the other.",
    always: "Name the two things you compare before you subtract.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One piece stands out, and with it you did your work. What goes with it was easy to overlook: the neighbor on the other side, a second state at the same level, a factor of 2, or another way that is shorter.",
    why: [
      "In a row every atom has a neighbor on the left and one on the right. Leave one of them out, and you have described the end of the row and not the middle.",
      "A trade has two halves as well. If one spin goes from up to down, its partner goes from down to up. That is why the number of turned spins never changes.",
    ],
    fix: "Sketch it: the atom with all its neighbors, all the levels with their seats, all the ways up. Then point at each piece once.",
    always: "Look for the partner: the other neighbor, the other seat, the other way.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of the one, twice as much of the other, and an equal share for everybody. For prices and for distances at a steady speed that is so, and it is the first thing one tries.",
    why: [
      "In a box the second level lies not twice but four times as high as the first. Two loops mean half the wavelength, so twice the momentum, and the energy goes as its square.",
      "Ripples behave in the same way. Make a long one twice as long, and it costs a quarter. Look at the readout in the graph of the lesson: 0.382 for 10 atoms, 0.098 for 20.",
    ],
    fix: "Find the power before you scale anything. Energies of waves go as the square of the number of loops, or as one over the wavelength squared.",
    always: "Double the loops, and the energy is four times as large.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a sign",
    thinking: "The size is right, and one sign went the wrong way. It happens easily here, for the link has a minus in front, and a cosine turns negative beyond a quarter turn.",
    why: [
      "A picture tells you which way it must go. If the amplitudes of neighbors point the same way, hopping helps, and the level lies below E₀. If they point opposite ways, it lies above.",
      "Test it with two atoms. The added mixture is the low one, E₀ − A, and the subtracted one the high one, E₀ + A. Any formula has to give that back.",
    ],
    fix: "Say before you calculate whether it must lie above or below E₀. Compare at the end.",
    always: "Neighbors alike: below E₀. Neighbors opposite: above.",
  },
  {
    id: "atoms-for-steps", habit: "sums", name: "Counted atoms instead of steps",
    thinking: "There are N atoms, so N is the number that comes to mind. In a ring it is the right one, for there atoms and steps are equally many.",
    why: [
      "Think of a clothesline with four pegs on it. The line itself is tied to two posts, one step beyond the first peg and one beyond the last. So it is five steps long and not four.",
      "Two atoms give the test. With N = 2 the first wave would turn by 90° at each step, and then sharing would gain nothing. With N + 1 = 3 it is 60°, and the level comes out at E₀ − A, as it must.",
    ],
    fix: "Draw the chain and add an empty place at each end. Then count the steps from the one empty place to the other.",
    always: "A chain of N atoms is a string of N + 1 steps.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned it around",
    thinking: "You had the right quantities and knew that they belong together. But one of them went in the wrong way around, above the line instead of below, or longer where it should be shorter.",
    why: [
      "Try an extreme. In an endless box the levels lie so close that they run together, and in a tiny one they are far apart. So longer must mean less energy.",
      "A guitar string says the same. Press it down in the middle, and the shorter string sounds higher.",
    ],
    fix: "Say it in words first: longer makes the energy smaller, and a smaller energy makes the light redder. Then look whether your formula does that.",
    always: "Longer string, lower tone. Longer molecule, redder light.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true, and you need it on the way. Because it took some work, it feels like the end. But the question goes on.",
    why: [
      "The energy of a level is not yet the energy of all the electrons, and neither of them is the energy of the light. That one is the step between two levels.",
      "A quick check is to say aloud what your number is: “This is the energy of the highest electron.” Then read the last sentence of the question. If the two do not match, one step is left.",
    ],
    fix: "Give your number a name and a unit. Then compare it with the last sentence of the question.",
    always: "Say what your number is, then read the last sentence again.",
  },
  {
    id: "units-mixed", habit: "units", name: "Lost a unit on the way",
    thinking: "The numbers went in as they stand in the question. But some are for one molecule and some for a mole, some in whole electronvolts and some in thousandths.",
    why: [
      "One eV for each molecule is 96.5 kilojoules for a mole of them. That is a large factor. A link of 150 eV would be ten times what holds the electron of hydrogen.",
      "Sizes help. The levels of outer electrons lie a few eV apart, and ripples in magnets cost thousandths of an eV. If your number is far from that, look for the unit.",
    ],
    fix: "Turn everything into the unit of the answer in a first line of its own. Only then calculate.",
    always: "First line: everything in the unit of the answer.",
  },
  {
    id: "push-is-weak", habit: "cause", name: "Thought that they hardly push",
    thinking: "If each electron moves as if it were alone, the plainest reason would be that the others are far away, or that their push is weak. For the molecules of thin air that is indeed the reason.",
    why: [
      "In copper there is one free electron for each atom, so the next one is only a quarter of a nanometer away. At that distance they push with several eV, hundreds of times what heat gives.",
      "So the push is there. What is missing is room. To throw each other off course, both would need free states to land in, and nearly all are taken. And the push of all the others together is already in the levels.",
    ],
    fix: "Do not ask how hard they push. Ask whether both would find a free state after the bump.",
    always: "Strong push, but no free seat to be pushed into.",
  },
  {
    id: "tied-to-place", habit: "viewpoint", name: "Tied each electron to its atom",
    thinking: "Things sit somewhere. An electron comes along with its atom, and in the drawing each bond is a line between two atoms. So it seems that every particle belongs to one place, and that only this place matters.",
    why: [
      "If three double bonds of benzene stood still, it would have three short sides and three long ones. X-rays find six equal ones.",
      "A single double bond takes in only light far in the ultraviolet. Put eleven of them in a row, as in a carrot, and blue light is taken in. No atom has changed. So the electrons must feel the whole chain.",
    ],
    fix: "Ask how far an electron can hop. If there is a way from atom to atom, its wave covers the whole ring or chain.",
    always: "These electrons belong to the whole molecule.",
  },
  {
    id: "all-take-part", habit: "everyday", name: "Treated them all alike",
    thinking: "Each of them is just like the others, so it seems that what holds for one must hold for all: each takes its share of the heat, each can bump, or none can. In a gas it is so, and the electrons of a metal move about like a gas.",
    why: [
      "Picture a full theater in which each person may only move to a free seat. The people in the last rows can shift a little, for behind them it is empty. In the middle nobody can move at all.",
      "In copper the seats are filled up to 7 eV, and heat offers 0.025. So only those very near the top can take it. Measured, the electrons take up less than two percent of what little balls would.",
    ],
    fix: "Compare the portion that is offered with the way up to the first free state. Only electrons that close to the top can take it.",
    always: "Only those near the top have somewhere to go.",
  },
  {
    id: "picture-is-law", habit: "limits", name: "Took a good guess for a law",
    thinking: "A rule or a picture has worked for electrons in molecules and in metals, again and again. So it seems that it must hold everywhere and to the last digit, or else be wrong altogether.",
    why: [
      "In benzene the heat asks for a link of 0.79 eV and the light for 2.45. One number cannot do both, so something was left out: the push between the electrons.",
      "Some oxides have a half-full band and should conduct like copper. They are insulators, for there each electron keeps out of the way of every other one. The picture has no words for that.",
    ],
    fix: "Use it for the first estimate and for the pattern of the levels. Then ask where it was tested, and whether the particles pair up or avoid each other.",
    always: "A very good first guess. Ask where it was tested.",
  },
];

/** "4 × 10⁻⁴" in brackets when it is a divisor, and a bare power of ten with its 1 in front of a unit. */
const br = (x: number, digits = 3) => { const t = num(x, digits); return /×|^10⁻/.test(t) ? `(${t})` : t; };
/** Now and then the same problem with choices instead of a box to type in. First the place of the right one is drawn, then how many choices stand around it. */
const asked = (r: Random, made: Made, share = 0.4): Made => {
  if (!made.typed || !r.chance(share)) return made;
  const { typed: { unit }, ...rest } = made, text = (v: Value) => `${num(v as number, 3).replace(/^(−?)10(?=[⁻⁰¹²³⁴-⁹])/, "$11 × 10")}${unit === "%" ? "%" : unit ? ` ${Math.abs((v as number) - 1) < 1e-9 ? unit.replace(/^(electron|atom|portion|thousandth)s\b/, "$1") : unit}` : ""}`;
  const fair = usable(made), low = r.shuffle(fair.filter((w) => w.value < made.right.value)), high = r.shuffle(fair.filter((w) => w.value > made.right.value));
  if (!low.length || !high.length) return made;
  const below = r.pick([0, 1, 2, 3].filter((n) => n <= low.length && n + high.length >= 2)), above = r.pick([0, 1, 2, 3].filter((n) => n <= high.length && n + below >= 2 && n + below <= 3));
  return { ...rest, right: { ...made.right, text: text(made.right.value) }, wrong: [...low.slice(0, below), ...high.slice(0, above)].map((w) => ({ ...w, text: text(w.value) })) };
};
/**
 * The states of one electron on a row or a ring of n atoms, found without any formula: the table of the links (−1 between neighbors) is turned
 * again and again until only its diagonal is left. Energies in units of A, counted from E₀, the lowest first, with the amplitude at each atom.
 */
const states = (n: number, ring: boolean) => {
  const H = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j): number => (Math.abs(i - j) === 1 || (ring && Math.abs(i - j) === n - 1) ? -1 : 0))), V = H.map((_, i) => H.map((__, j): number => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 30; sweep++) for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
    if (Math.abs(H[p][q]) < 1e-13) continue;
    const angle = 0.5 * Math.atan2(2 * H[p][q], H[q][q] - H[p][p]), c = Math.cos(angle), s = Math.sin(angle);
    for (const M of [H, V]) for (let k = 0; k < n; k++) [M[k][p], M[k][q]] = [c * M[k][p] - s * M[k][q], s * M[k][p] + c * M[k][q]];
    for (let k = 0; k < n; k++) [H[p][k], H[q][k]] = [c * H[p][k] - s * H[q][k], s * H[p][k] + c * H[q][k]];
  }
  return H.map((row, i) => ({ energy: row[i], at: V.map((v) => v[i]) })).toSorted((a, b) => a.energy - b.energy);
};
/** What n electrons have together in these levels, two to a level. */
const filled = (levels: number[], electrons: number) => { const from = levels.toSorted((a, b) => a - b); let sum = 0; for (let i = 0; i < electrons; i++) sum += from[Math.floor(i / 2)]; return sum; };
const RAD = Math.PI / 180, MEV = "thousandths of an eV";
/** Links between spins, in thousandths of an eV. */
const TRADES = [5, 8, 10, 12, 15, 20, 25, 30, 40] as const;

/** Patterns of definite energy for one turned spin in a short open row, as small whole numbers, and what each costs in units of A. */
const PATTERNS = [[[1, -1], 2], [[1, 0, -1], 1], [[1, -2, 1], 3], [[1, -1, -1, 1], 2], [[1, 0, -1, -1, 0, 1], 1], [[1, -2, 1, 1, -2, 1], 3]] as const;
const SHAPES = [
  ["one single spin", [[0, 0]]], ["two spins side by side", [[0, 0], [1, 0]]], ["three spins in a straight line", [[0, 0], [1, 0], [2, 0]]], ["three spins that form a corner", [[0, 0], [1, 0], [0, 1]]],
  ["a block of 2 × 2 spins", [[0, 0], [1, 0], [0, 1], [1, 1]]], ["two spins that touch only across a corner", [[0, 0], [1, 1]]], ["a block of 2 × 3 spins", [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]]],
] as const;
/** Counts the unlike pairs in a grid of atoms by going through all neighbors. */
const borders = (down: readonly (readonly number[])[], deep: boolean) => {
  const set = new Set(down.map(([x, y]) => `${x},${y},0`));
  let count = 0;
  for (let x = -2; x < 6; x++) for (let y = -2; y < 6; y++) for (let z = -2; z < 3; z++) for (const [a, b, c] of deep ? [[1, 0, 0], [0, 1, 0], [0, 0, 1]] : [[1, 0, 0], [0, 1, 0]]) if (set.has(`${x},${y},${z}`) !== set.has(`${x + a},${y + b},${z + c}`)) count++;
  return count;
};

const trading: Idea = {
  id: "trading", name: "Turned spins: what they cost and how they move",
  spot: "A row or a block of spins with some turned over. You are asked for the energy, or for what happens to a turned spin.",
  teach: [
    "Lay a row of coins on a table, all heads up. Turn some over. Now charge a fee, not for each coin that you turned, but for each place where heads lies beside tails. One turned coin makes two such places, so it costs two fees. Two turned coins side by side also make only two. Two that lie apart make four. That is all there is to the energy of our magnet: A for each pair of unlike neighbors.",
    "Now let the coins move by themselves, by one rule: two neighbors may trade places. If they are alike, nothing changes. If they differ, the tail moves over by one. So a single tail does not stay where it is, but the number of tails never changes.",
    "In quantum mechanics it does not hop at certain moments. The state leaks into its neighbors, bit by bit, and the amplitudes add. The link is −A, the same A as the fee. It has to be the same, or a magnet turned to the side would have another energy.",
    "For a pair this gives: both alike, 0. Up-down plus down-up, A − A = 0, for it is a sister of the first. Up-down minus down-up, A + A = 2A. For a longer row there is one equation for each atom: E C = (its fee) × C − A × (the amplitudes next door).",
  ],
  see: {
    demo: { plot: "hopspread" },
    guess: "This graph shows an electron that is let go at one atom. A turned spin obeys the same equation. Set the time to 0.5 and then to 1. How much of it is still at the start?",
    saw: "At 0.5 it is 59 percent, at 1 only 5 percent. It has leaked away to both sides, and is now typically 1.4 atoms from the start. All chances together still make 100 percent: it is one turned spin all the time.",
  },
  plan: [
    "Draw the spins and go through all pairs of neighbors.",
    "Count the unlike pairs. Each costs A.",
    "Ask which pairs can trade. Only unlike ones, and the number of turned spins stays.",
    "For a definite energy: at each atom E C = own cost × C − A × (neighbors).",
  ],
  say: {
    ask: "Why do two turned spins that sit side by side cost no more than a single one?",
    points: ["The cost belongs to pairs of unlike neighbors", "A single turned spin has two unlike neighbors", "Two side by side are alike, so between them nothing is to be paid", "Only the two ends are left"],
    model: "The magnet does not charge for a turned spin as such. It charges for each place where an up stands beside a down. A single turned spin has such a place on either side, so two. If two turned spins stand side by side, they agree with each other, and again only the two outer ends are unlike pairs. So the price is the same, 2A.",
  },
  step: "One flip and its neighbors",
  before: { lesson: "hamiltonian", what: "two states with a link A, and the added and subtracted mixtures" },
  make: (r, level): Made | null => {
    const A = r.pick(TRADES);
    if (level === 1) {
      if (r.chance(0.2)) {
        const n = r.pick([100, 500, 1000, 5000]), at = r.int(20, n - 20), other = r.chance(0.5);
        return {
          question: `In a row of ${num(n)} atoms all spins are up. At one moment the spin at atom ${num(at)} is turned over, and nobody touches the row after that. ${other ? "How many spins are down a while later?" : "Where is the turned spin a while later?"}`,
          right: { text: other ? "Still exactly one" : "Spread over many atoms, with some chance at each", value: "spread", why: other ? "A trade moves the odd spin by one place. It turns no further spin over." : "It can trade with both neighbors, these with theirs, and so on. The state leaks away to both sides." },
          wrong: other
            ? [{ text: "More and more, as each one turns over the next", value: "many", why: "When a neighbor goes down, the first one goes up again. Every trade has these two halves.", mistake: "one-part-only" }, { text: "None, for it turns back to its neighbors' side", value: "none", why: "To turn back it would have to trade with something that is down, and nothing else is. The one odd spin stays in the row, only not at its place.", mistake: "one-part-only" }]
            : [{ text: `Still at atom ${num(at)}, for nothing pushes it`, value: "stay", why: "Nothing has to push. The arrangement with the odd spin next door costs just as much, and there is a link to it.", mistake: "stays-put" }, { text: "Everywhere, for by then all spins have turned over", value: "many", why: "Trading never changes how many are down. It is one, and it stays one.", mistake: "one-part-only" }],
          solution: ["The turned spin and its neighbor are unlike, so they can trade: down-up becomes up-down.", "After the trade there is again one spin down, only one place farther on.", other ? "So the number never changes. It is one at any time." : "This can go on to both sides. So after a while there is an amplitude for each of many atoms."],
          sense: "It is an electron hopping along a crystal, only that no electron moves.",
          proof: () => {
            // Lets the amplitudes of 41 atoms leak into each other in small steps.
            const m = 41, step = (re: number[], im: number[], h: number): [number[], number[]] => [re.map((_, i) => h * (2 * im[i] - (im[i - 1] ?? 0) - (im[i + 1] ?? 0))), im.map((_, i) => -h * (2 * re[i] - (re[i - 1] ?? 0) - (re[i + 1] ?? 0)))];
            let re = Array.from({ length: m }, (_, i): number => (i === 20 ? 1 : 0)), im = re.map(() => 0);
            for (let k = 0; k < 1000; k++) { const [a, b] = step(re, im, 0.001), [c, d] = step(re.map((x, i) => x + a[i]), im.map((x, i) => x + b[i]), 0.001); re = re.map((x, i) => x + (a[i] + c[i]) / 2); im = im.map((x, i) => x + (b[i] + d[i]) / 2); }
            const chance = re.map((x, i) => x * x + im[i] ** 2), all = chance.reduce((a, b) => a + b);
            return Math.abs(all - 1) < 0.01 && chance[20] < 0.2 ? "spread" : "stay";
          },
        };
      }
      const groups = r.pick([[2], [3], [2, 1], [1, 2], [3, 1], [1, 3], [2, 2], [1, 1], [4], [2, 3], [1, 1, 2], [1, 2, 1]]), row: number[] = [1, ...(r.chance(0.5) ? [1] : [])];
      for (const g of groups) row.push(...Array<number>(g).fill(0), ...Array<number>(r.int(1, 2)).fill(1));
      const down = groups.reduce((a, b) => a + b), cost = 2 * groups.length, E = cost * A;
      return asked(r, {
        question: `A part of a long row of spins looks like this: ${row.map((s) => (s ? "↑" : "↓")).join(" ")}. On both sides it goes on with ↑. Each pair of unlike neighbors costs A = ${A} ${MEV}. What does this arrangement cost, compared with all spins up?`,
        right: { value: E, why: `There are ${cost} places where up stands beside down: ${cost} × ${A} = ${E}.` },
        wrong: [
          { value: 2 * A * down, why: `You took 2A for each of the ${down} turned spins. Those that stand side by side are alike and pay nothing between them.`, mistake: "flips-apart", work: [`${down} × 2 × ${A} = ${2 * A * down}`] },
          { value: A * down, why: "You gave each turned spin one unlike neighbor. Count the places in the row instead, on the left and on the right.", mistake: "one-part-only", work: [`${down} × ${A} = ${A * down}`] },
          { value: E / 2, why: "You counted only one end of each group. Where it stops there is an unlike pair too.", mistake: "one-part-only", work: [`${cost / 2} × ${A} = ${E / 2}`] },
        ],
        typed: { unit: MEV, hint: "Go along the row and make a mark at each place where an up stands beside a down." },
        solution: ["The cost belongs to pairs of neighbors that differ, not to the turned spins themselves.", `Going along the row, the direction changes at ${cost} places.`, `Each costs ${A}: ${cost} × ${A} = ${E} ${MEV}.`],
        sense: "The number of such places must be even, for the row begins and ends with up.",
        proof: () => { let sum = 0; for (let i = 0; i <= row.length; i++) sum += A * Math.abs((row[i - 1] ?? 1) - (row[i] ?? 1)); return sum; },
      });
    }
    if (level === 2) {
      const [shape, places] = r.pick(SHAPES), deep = r.chance(0.5), near = deep ? 6 : 4, count = borders(places, deep), m = places.length, inside = (near * m - count) / 2;
      return asked(r, {
        question: `In a ${deep ? "block of a magnet the atoms stand in a box pattern, so each has 6 nearest neighbors" : "thin magnet the atoms lie in a flat square pattern, so each has 4 nearest neighbors"}. All spins are up. Then ${shape} ${/^(a|one) /.test(shape) ? "is" : "are"} turned over${deep && m > 1 ? (m === 2 ? ", both in one layer" : ", all in one layer") : ""}. Each pair of unlike neighbors costs ${A} ${MEV}. What does this cost, in ${MEV}?`,
        right: { value: count * A, why: `${m === 1 ? "It has" : "Together they have"} ${count} unlike neighbors: ${count} × ${A} = ${count * A}.` },
        wrong: [
          { value: near * m * A, why: `You took all ${near} neighbors of each. But in ${inside === 1 ? "one pair" : `${inside} pairs`} both spins are turned, so they are alike.`, mistake: "flips-apart", work: [`${m} × ${near} × ${A} = ${near * m * A}`] },
          { value: 2 * A, why: "That is for a single row. Here there are neighbors in the other directions too.", mistake: "one-part-only", work: [`2 × ${A} = ${2 * A}`] },
          { value: (near * m - inside) * A, why: `${inside === 1 ? "A pair" : "Each pair"} of turned neighbors was counted from both sides. So you have to take it away twice, once for each of the two.`, mistake: "one-part-only", work: [`${near * m} − ${inside} = ${near * m - inside}`] },
          ...(deep ? [{ value: 4 * m * A, why: "You counted the 4 neighbors in the layer. There is also one above and one below.", mistake: "one-part-only", work: [`${m} × 4 × ${A} = ${4 * m * A}`] }] : []),
          { value: near * A, why: "That is the price of a single turned spin.", mistake: "one-part-only", work: [`${near} × ${A} = ${near * A}`] },
        ],
        typed: { unit: MEV, hint: "Draw it. Which neighbors of the turned spins are still up?" },
        solution: [`Each turned spin has ${near} neighbors, so ${m} × ${near} = ${near * m} pairs to look at.`, inside ? `${inside === 1 ? "One pair stands" : `${inside} pairs stand`} inside the group. Both spins there are turned, so they agree. Seen from both of them that is ${2 * inside} of the ${near * m}.` : m === 1 ? "All of its neighbors are still up." : "The two are no nearest neighbors of each other, so nothing is saved.", `${inside ? `${near * m} − ${2 * inside} = ` : ""}${count} unlike pairs, and ${count} × ${A} = ${count * A}.`],
        sense: "The cost goes with the border of the group and not with the number of spins inside. That is why turned spins like to stay together.",
        proof: () => borders(places, deep) * A,
      });
    }
    const kind = r.pick(["pattern", "pattern", "swap", "dot"] as const);
    if (kind === "pattern") {
      const [amps, units] = r.pick(PATTERNS), n = amps.length, turn = r.sign(), shown = amps.map((x) => num(x * turn)), E = units * A, ends = amps[0] * turn, next = amps[1] * turn, inA = (x: number) => (x === 1 ? "A" : `${num(x)}A`);
      return asked(r, {
        question: `In a short row of ${n} atoms one spin is turned over. In a certain state of definite energy the amplitudes that it is at atom 1, 2 and so on go as ${shown.join(", ")}. Each unlike pair costs A and the link of a trade is −A, with A = ${A} ${MEV}. Which energy does the state have, above all spins up?`,
        right: { value: E, why: `At atom 1 there is one neighbor, so E × (${num(ends)}) = A × (${num(ends)}) − A × (${num(next)}). That gives E = ${inA(units)} = ${E}.` },
        wrong: [
          { value: (units + 1) * A, why: "You gave the first atom two unlike neighbors. It stands at the end of the row and has only one.", mistake: "one-part-only", work: [`2A − A × (${num(next)}) ÷ (${num(ends)}) = ${inA(units + 1)}`] },
          { value: (1 + next / ends) * A, why: "The link went in with a plus. It is −A, so an amplitude next door with the same sign lowers the energy.", mistake: "lost-sign", work: [`A + A × (${num(next)}) ÷ (${num(ends)}) = ${inA(1 + next / ends)}`] },
          { value: 2 * A, why: "That is what a turned spin costs that is held at one atom in the middle of a row. Here the trading changes the energy as well.", mistake: "one-part-only" },
          { value: A, why: "That is what it costs when the turned spin sits at the end. The trading is missing.", mistake: "one-part-only" },
          { value: 4 * A, why: "You counted two turned spins, 2A for each. But only one is turned over. The list tells with which amplitude it is at each place.", mistake: "flips-apart" },
        ].filter((w) => w.value > 0),
        typed: { unit: MEV, hint: "Write the equation for the first atom alone: E C = its own cost × C − A × the amplitude next door." },
        solution: [`One equation is enough, for all atoms have to give the same E. Take atom 1. It has one neighbor, so being there costs A.`, `E × (${num(ends)}) = A × (${num(ends)}) − A × (${num(next)})`, `Divide by the amplitude ${num(ends)}: E = A × (1 − (${num(next)}) ÷ (${num(ends)})) = ${inA(units)}.`, `${num(units)} × ${A} = ${E} ${MEV}.${n > 2 ? ` ${next === 0 ? `At atom 2 the amplitudes on both sides are opposite, so they cancel, and the 0 there stays 0.` : `Atom 2 has two neighbors and gives the same: 2A × (${num(next)}) − A × (${num(ends)}) − A × (${num((amps[2] ?? 0) * turn)}) is ${inA(units)} × (${num(next)}).`}` : ""}`],
        sense: "The more often the sign changes along the row, the higher the energy. With all amplitudes alike it is zero, for then all spins only lean over together.",
        proof: () => { let [bends, all] = [0, 0]; for (let i = 0; i < n; i++) { all += amps[i] ** 2; if (i) bends += (amps[i] - amps[i - 1]) ** 2; } return (A * bends) / all; },
      });
    }
    if (kind === "swap") {
      const link = r.pick([0.1, 0.2, 0.25, 0.5, 1, 2, 4, 5, 10, 20]), h = 4.136, t = h / (4 * link), who = r.pick(PEOPLE);
      return asked(r, {
        question: `${who} holds two electrons in two tiny boxes on a chip. Unlike spins cost A, and the link of the trade is −A, with A = ${num(link)} ${link === 1 ? "millionth" : "millionths"} of an eV. At first the pair is up-down. After what time is it down-up for certain? (Planck's constant h is 4.136 × 10⁻¹⁵ eV s. Give nanoseconds.)`,
        right: { value: t, why: `Up-down is the sum of the two mixtures with energies 0 and 2A. They must get out of step by half a turn, which takes h/(2 × 2A) = ${num(t)} ns.` },
        wrong: [
          { value: 2 * t, why: "That is a full round, when the pair is up-down again. Halfway through it is down-up. (You also get this number for half a round if you take A for the difference of the two mixtures. It is 2A.)", mistake: "one-part-only", work: [`h ÷ (2 × ${num(link)}) = ${num(2 * t)} ns`] },
          { value: 4 * t, why: "You took a full round, and A for the difference of the two mixtures. Half a round is enough. And one mixture lies A below the middle and the other A above, so they differ by 2A.", mistake: "one-part-only", work: [`h ÷ ${num(link)} = ${num(4 * t)} ns`] },
          { value: 1 / t, why: "It was turned around. The stronger the link, the shorter the time.", mistake: "upside-down", work: [`4 × ${num(link)} ÷ 4.136 = ${num(1 / t)}`] },
        ],
        typed: { unit: "ns", hint: "Which two states of the pair have a definite energy, and how far apart are they? Then ask how long it takes until one is half a turn ahead." },
        solution: ["The states of definite energy are up-down plus down-up, with A − A = 0, and up-down minus down-up, with A + A = 2A.", "Up-down is both together in equal parts. Their arrows turn at different rates, one full turn in the time h/E each.", `When one is half a turn ahead, the plus has become a minus, and the pair is down-up. The difference is 2A = ${num(2 * link)} ${2 * link === 1 ? "millionth" : "millionths"} of an eV.`, `Half a turn: h ÷ (2 × 2A) = 4.136 × 10⁻¹⁵ ÷ (4 × ${num(link)} × 10⁻⁶) s = ${num(t)} ns.`],
        sense: "It is the ammonia molecule once more, with spins. Such a trade is one of the steps with which quantum computers of this kind calculate.",
        proof: () => {
          // Steps through iħ dC/dt until the first amplitude is used up.
          const hbar = h / (2 * Math.PI), dt = t / 4000; let [a, b, c, d, time] = [1, 0, 0, 0, 0];
          const rate = ([a1, b1, c1, d1]: number[]) => [(link * (b1 - d1)) / hbar, (-link * (a1 - c1)) / hbar, (link * (d1 - b1)) / hbar, (-link * (c1 - a1)) / hbar];
          for (let before = 2; ; time += dt) { const now = a * a + b * b; if (now > before) return time; before = now; const k = rate([a, b, c, d]), q = rate([a + (k[0] * dt) / 2, b + (k[1] * dt) / 2, c + (k[2] * dt) / 2, d + (k[3] * dt) / 2]); a += q[0] * dt; b += q[1] * dt; c += q[2] * dt; d += q[3] * dt; }
        },
      });
    }
    const s = r.pick([-1.6, -1.5, -1.2, -1, -0.8, -0.5, 0, 0.2, 0.4, 0.5, 0.8]), n = r.pick([4, 6, 8, 10, 12, 20]), one = 0.5 * A * (1 - s);
    return asked(r, {
      question: `${n} atoms with one spin each form a ring, so there are ${n} pairs of neighbors. A pair costs ½ A (1 − σ·σ), with A = ${A} ${MEV}. On average σ·σ is found to be ${num(s)} for a pair. (It is 1 for parallel spins and −3 for up-down minus down-up.) What is the energy of the whole ring, in ${MEV}?`,
      right: { value: n * one, why: `One pair: ½ × ${A} × (1 − ${s < 0 ? `(${num(s)})` : num(s)}) = ${num(one)}. And ${n} pairs: ${num(n * one)}.` },
      wrong: [
        { value: one, why: `That is a single pair. The ring has ${n} of them.`, mistake: "stopped-early", work: [`½ × ${A} × ${num(1 - s)} = ${num(one)}`] },
        { value: 2 * n * one, why: "The ½ is missing. It is there because σ·σ goes from 1 all the way to −3, over 4 steps, and the energy only from 0 to 2A.", mistake: "one-part-only", work: [`${n} × ${A} × ${num(1 - s)} = ${num(2 * n * one)}`] },
        { value: 0.5 * A * (1 + s) * n, why: "The sign in front of σ·σ was lost. Parallel spins, with 1, must cost nothing.", mistake: "lost-sign", work: [`½ × ${A} × (1 + ${s < 0 ? `(${num(s)})` : num(s)}) × ${n} = ${num(0.5 * A * (1 + s) * n)}`] },
        { value: (n * one) / 2, why: `You made ${n / 2} pairs out of ${n} atoms. But each atom belongs to two pairs, one with each neighbor.`, mistake: "one-part-only", work: [`${n / 2} × ${num(one)} = ${num((n * one) / 2)}`] },
      ].filter((w) => w.value > 0),
      typed: { unit: MEV, hint: "First one pair. Mind the two minus signs. Then all pairs of the ring." },
      solution: [`One pair costs ½ A (1 − σ·σ) = ½ × ${A} × ${num(1 - s)} = ${num(one)}.`, `In a ring every atom has a neighbor on each side, so there are as many pairs as atoms: ${n}.`, `${n} × ${num(one)} = ${num(n * one)} ${MEV}.`],
      sense: `The least is 0, with all spins parallel. ${s > 0 ? "Here neighbors are still more alike than not." : s === 0 ? "At 0 neighbors know nothing of each other." : "Here neighbors are more opposite than alike. All pairs at once can never reach −3, for each spin would have to be the exact opposite of both its neighbors."}`,
      proof: () => { // A pair is parallel with some share and up-down minus down-up with the rest. Only the second one costs 2A.
        const odd = (1 - s) / 4; let sum = 0; for (let i = 0; i < n; i++) sum += odd * 2 * A; return sum; },
    });
  },
};

/** The energy of a ripple of this turn per atom, in units of A, from the equation of a single atom with its two neighbors as little arrows. */
const ripple = (degrees: number) => { const at = (n: number) => [Math.cos(n * degrees * RAD), Math.sin(n * degrees * RAD)], [l, c, r] = [at(6), at(7), at(8)]; return (2 * c[0] - l[0] - r[0]) * c[0] + (2 * c[1] - l[1] - r[1]) * c[1]; };
const MAGNETS = ["a row of magnetic atoms on a metal", "a long chain of atoms in a crystal", "a row of atoms in a cold magnet", "a row of atoms in a thin magnetic film"] as const;
/** The cosine of an angle in degrees, with a plain 0 at 90°. */
const cosine = (degrees: number, digits = 12) => round(Math.cos(degrees * RAD), digits) * (Math.abs(Math.cos(degrees * RAD)) < 1e-9 ? 0 : 1);

const spinWave: Idea = {
  id: "spin-wave", name: "A ripple of spin",
  spot: "A turned spin runs along the row as a wave. A wavelength, an angle kb or an energy is given, or it is about warm magnets.",
  teach: [
    "Think of a long row of people, each looking the same way. Let everybody turn by the same bit. Between neighbors nothing has changed, so for this magnet it is free. Now let the direction change slowly from person to person, a little more with each. Between any two neighbors it is only a tiny difference, so it costs almost nothing. The quicker it changes along the row, the more it costs.",
    "Now the numbers. At one atom the turned spin costs 2A. From each of its two neighbors comes −A, times how much the neighbor's arrow agrees, which is the cosine of the angle between them. So E = 2A − 2A cos kb = 2A (1 − cos kb).",
    "Three cases to know by heart. All arrows alike, kb = 0: the energy is 0. A quarter turn per atom: the neighbors neither help nor hurt, 2A. Half a turn per atom: the neighbors are opposite, 4A.",
    "For long waves the cosine is nearly 1 − (kb)²/2, and E ≈ A (kb)². Twice the wavelength, a quarter of the energy. That is just how a free particle behaves. So the ripple has a mass, ħ²/(2A b²), though nothing with a mass runs along the row.",
  ],
  see: {
    demo: { plot: "spinripple" },
    guess: "With A = 1, a ripple 10 atoms long costs 0.382. Set the wavelength to 20. Will it cost half as much, or a quarter? And how does it compare with a turned spin that is held at one atom?",
    saw: "With 20 atoms it is 0.098, about a quarter. Held at one atom it costs 2, twenty times as much. The other curve is a free particle. For long waves, near the middle, the two agree.",
  },
  plan: [
    "Turn the wavelength into an angle for each atom: 360° divided by the number of atoms in a wave.",
    "E = 2A (1 − cos of that angle).",
    "Check with the three cases: 0° gives 0, 90° gives 2A, 180° gives 4A.",
    "Long waves: E ≈ A × (angle in radians)², so twice the length is a quarter of the energy.",
    "Several ripples: add their energies.",
  ],
  say: {
    ask: "Why does a magnet get a bit weaker as soon as you warm it, though its spins like to be parallel?",
    points: ["Turning over one spin at one place is expensive", "But a turned spin can be spread out as a long wave", "Such a wave costs almost nothing, for neighbors differ only a little", "So a little heat already makes many of them, and each takes away one spin's worth"],
    model: "Turning over a single spin at one place costs a lot, because it then disagrees with all its neighbors. But the turned spin can be spread out over the whole row as a long wave. Then each spin differs only a tiny bit from the next, and that costs almost nothing. So even a little heat makes many such waves. Each one takes away one turned spin's worth of magnetism, and the magnet gets weaker.",
  },
  step: "A ripple of spin",
  before: { lesson: "crystal-electrons", what: "the same wave for an electron in a row of atoms, E₀ − 2A cos kb" },
  make: (r, level): Made | null => {
    const A = r.pick(TRADES), where = r.pick(MAGNETS);
    if (level === 1) {
      const deg = r.pick([20, 24, 30, 36, 40, 45, 60, 72, 100, 120, 135, 150]), cos = cosine(deg, 4), E = 2 * A * (1 - cos), c = num(cos, 4);
      return asked(r, {
        question: `A turned spin runs through ${where}. Its arrow turns by ${deg}° from one atom to the next. The energy is 2A (1 − cos kb), with A = ${A} ${MEV} and cos ${deg}° = ${c}. How large is it?`,
        right: { value: E, why: `2 × ${A} × (1 − ${cos < 0 ? `(${c})` : c}) = ${2 * A} × ${num(1 - cos, 4)} = ${num(E)}.` },
        wrong: [
          { value: 2 * A * cos, why: "You multiplied by the cosine alone. Then a ripple in which all arrows agree would cost the most. It must cost nothing.", mistake: "one-part-only", work: [`2 × ${A} × ${cos < 0 ? `(${c})` : c} = ${num(2 * A * cos)}`] },
          { value: 2 * A * (1 + cos), why: "The sign in front of the cosine was lost. When the arrows agree, the energy must get smaller.", mistake: "lost-sign", work: [`2 × ${A} × (1 + ${cos < 0 ? `(${c})` : c}) = ${num(2 * A * (1 + cos))}`] },
          { value: E / 2, why: "The 2 is missing. There is a neighbor on each side.", mistake: "one-part-only", work: [`${A} × ${num(1 - cos, 4)} = ${num(E / 2)}`] },
          { value: 2 * A, why: "That is what a turned spin costs that is held at one atom.", mistake: "stopped-early" },
        ],
        typed: { unit: MEV, hint: "First 1 minus the cosine, then times 2A." },
        solution: [`1 − cos ${deg}° = 1 − ${cos < 0 ? `(${c})` : c} = ${num(1 - cos, 4)}.`, `2A is ${2 * A}. So E = ${2 * A} × ${num(1 - cos, 4)} = ${num(E)} ${MEV}.`],
        sense: deg < 90 ? `The arrows of neighbors mostly agree, so it is less than the ${2 * A} of a spin held at one atom.` : `The arrows of neighbors are more opposite than alike, so it is more than the ${2 * A} of a spin held at one atom.`,
        proof: () => A * ripple(deg),
      });
    }
    if (level === 2) {
      const n = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40]), deg = 360 / n, cos = cosine(deg), one = 2 * (1 - cos), kind = r.pick(["energy", "energy", "cheaper", "find"] as const);
      if (kind === "cheaper") {
        if (n < 8) return null;
        const value = 2 / one;
        return asked(r, {
          question: `In ${where}, one spin is turned over. Held at a single atom it costs 2A. How many times cheaper is it when the turned spin is spread out as a wave that is ${n} atoms long? (cos ${num(deg)}° = ${num(cos, 5)}.)`,
          right: { value, why: `The wave costs 2A (1 − cos ${num(deg)}°) = ${num(one, 4)} A, and 2 ÷ ${num(one, 4)} = ${num(value)}.` },
          wrong: [
            { value: n, why: "You let the price fall evenly with the length. For long waves it falls with the square.", mistake: "grows-evenly", work: [`${n} atoms, ${n} times cheaper`] },
            { value: one, why: "That is what the wave costs, in units of A. The question compares it with the 2A of the spin that is held.", mistake: "stopped-early", work: [`2 × ${num(1 - cos, 4)} = ${num(one)}`] },
            { value: value / 2, why: "You compared with A. The held spin has two unlike neighbors and costs 2A.", mistake: "one-part-only", work: [`1 ÷ ${num(one, 4)} = ${num(value / 2)}`] },
          ],
          typed: { unit: "times", hint: "How far does the arrow turn from atom to atom? What does the wave cost then?" },
          solution: [`One full turn in ${n} atoms is 360° ÷ ${n} = ${num(deg)}° for each.`, `The wave costs 2A (1 − ${num(cos, 5)}) = ${num(one, 4)} A.`, `The held spin costs 2A. So the wave is 2 ÷ ${num(one, 4)} = ${num(value)} times cheaper.`],
          sense: "That is why a magnet hardly ever has a spin turned over at one place, but many long ripples.",
          proof: () => 2 / ripple(deg),
        });
      }
      if (kind === "find") {
        if (n < 3 || n > 12) return null;
        const E = round(A * one, 4);
        return asked(r, {
          question: `A ripple in ${where} has the energy ${num(E)} ${MEV}. There A is ${A} ${MEV}, and E = 2A (1 − cos kb). How many atoms long is one wave?`,
          right: { value: n, why: `cos kb = 1 − ${num(E)} ÷ ${2 * A} = ${num(cos)}, so kb = ${num(deg)}°, and 360 ÷ ${num(deg)} = ${n}.` },
          wrong: [
            { value: n / 2, why: "You took half a turn for a whole wave. After half a turn the arrow points the other way, and the wave is only half over.", mistake: "stopped-early", work: [`180 ÷ ${num(deg)} = ${num(n / 2)}`] },
            { value: 2 * n, why: "You counted two full turns. One wave is one full turn of the arrow, 360°.", mistake: "one-part-only", work: [`720 ÷ ${num(deg)} = ${2 * n}`] },
            { value: E / A < 1.99 ? 360 / (Math.acos(1 - E / A) / RAD) : 2 * n, why: "The 2 in front was left out, so the cosine came out wrong.", mistake: "one-part-only", work: [`1 − ${num(E)} ÷ ${A} = ${num(1 - E / A)}`] },
          ],
          typed: { unit: "atoms", hint: "Solve for the cosine, then find the angle. How many such steps make a full turn?" },
          solution: [`E ÷ (2A) = ${num(E)} ÷ ${2 * A} = ${num(E / 2 / A)}, and that is 1 − cos kb.`, `So cos kb = ${num(cos)}, and the arrow turns by ${num(deg)}° at each step.`, `A full turn takes 360 ÷ ${num(deg)} = ${n} atoms.`],
          sense: deg > 90 ? "The energy is above 2A, so the arrow must turn by more than 90° at each step. It does." : deg === 90 ? "The energy is just 2A. That is a quarter turn at each step." : "The energy is below 2A, so the arrow turns by less than 90° at each step.",
          proof: () => solve((x) => A * ripple(360 / x) - E, 2, 60),
        });
      }
      const E = A * one, half = 2 * A * (1 - Math.cos((deg / 2) * RAD));
      return asked(r, {
        question: `A spin wave in ${where} is ${n} atoms long, and A is ${A} ${MEV}. What does it cost? (cos ${num(deg)}° = ${num(cos, 5)}.)`,
        right: { value: E, why: `The arrow turns by 360° ÷ ${n} = ${num(deg)}° at each step. So E = 2 × ${A} × (1 − ${cos < 0 ? `(${num(cos, 5)})` : num(cos, 5)}) = ${num(E)}.` },
        wrong: [
          { value: 2 * A * (1 + cos), why: "The sign in front of the cosine was lost. For a very long wave the energy must go to zero.", mistake: "lost-sign", work: [`${2 * A} × (1 + ${cos < 0 ? `(${num(cos)})` : num(cos)}) = ${num(2 * A * (1 + cos))}`] },
          { value: (2 * A) / n, why: `You shared the 2A out over the ${n} atoms. The cost falls faster, for each spin differs so little from the next.`, mistake: "grows-evenly", work: [`${2 * A} ÷ ${n} = ${num((2 * A) / n)}`] },
          { value: half, why: `You turned by half a turn over the ${n} atoms. A full wave is a full turn.`, mistake: "one-part-only", work: [`180° ÷ ${n} = ${num(deg / 2)}°`, `${2 * A} × (1 − ${num(Math.cos((deg / 2) * RAD), 5)}) = ${num(half)}`] },
          { value: E / 2, why: "The 2 is missing. The spin has a neighbor on each side.", mistake: "one-part-only", work: [`${A} × ${num(1 - cos, 4)} = ${num(E / 2)}`] },
        ],
        typed: { unit: MEV, hint: "How far does the arrow turn from one atom to the next? Then E = 2A (1 − cos kb)." },
        solution: [`After ${n} atoms the arrow has made one full turn, so at each step it turns by 360° ÷ ${n} = ${num(deg)}°.`, `1 − cos ${num(deg)}° = ${num(1 - cos, 4)}.`, `E = 2A × ${num(1 - cos, 4)} = ${2 * A} × ${num(1 - cos, 4)} = ${num(E)} ${MEV}.`],
        sense: n >= 8 ? `By the short rule A (kb)² it would be ${num(A * (deg * RAD) ** 2)}. For such a long wave the two are close.` : "The wave is short, so the rule A (kb)² for long waves does not hold any more.",
        proof: () => A * ripple(deg),
      });
    }
    const kind = r.pick(["two", "neutron", "neutron", "mass", "heat", "heat"] as const);
    if (kind === "two") {
      const [n1, n2] = r.some([4, 5, 6, 8, 9, 10, 12, 15, 18, 20], 2), [a, b] = [360 / n1, 360 / n2], [e1, e2] = [a, b].map((d) => 2 * A * (1 - cosine(d))), sumCos = cosine(a + b), together = 2 * A * (1 - sumCos);
      return asked(r, {
        question: `In a very long row with A = ${A} ${MEV} two spins are turned over. They run as two ripples, one ${n1} atoms long and the other ${n2}. What is the energy of the two together, nearly? (cos ${num(a)}° = ${num(cosine(a))} and cos ${num(b)}° = ${num(cosine(b))}.)`,
        right: { value: e1 + e2, why: `In a long row they hardly ever meet, so the energies add: ${num(e1)} + ${num(e2)} = ${num(e1 + e2)}.` },
        wrong: [
          { value: 4 * A, why: "That is the price of two spins that are held in place, 2A each. As ripples each of them has its own price.", mistake: "one-part-only", work: [`4 × ${A} = ${4 * A}`] },
          { value: together, why: "You added the two angles and used one wave. Two ripples are two waves. Their amplitudes are multiplied, and then the energies add.", mistake: "one-part-only", work: [`cos ${num(a + b)}° = ${num(sumCos)}`, `${2 * A} × ${num(1 - sumCos)} = ${num(together)}`] },
          { value: (e1 + e2) / 2, why: "You took the average. Both ripples are there, so you need the sum.", mistake: "one-part-only", work: [`(${num(e1)} + ${num(e2)}) ÷ 2 = ${num((e1 + e2) / 2)}`] },
        ],
        typed: { unit: MEV, hint: "Work out each ripple as if the other were not there." },
        solution: [`First ripple: 360° ÷ ${n1} = ${num(a)}°, so ${2 * A} × ${num(1 - cosine(a))} = ${num(e1)}.`, `Second ripple: 360° ÷ ${n2} = ${num(b)}°, so ${2 * A} × ${num(1 - cosine(b))} = ${num(e2)}.`, `The amplitude for both is the product of the two waves. When arrows are multiplied, their angles add, so the rates of turning add, and so do the energies: ${num(e1 + e2)} ${MEV}.`],
        sense: "It is only nearly right. Where the two meet they feel each other, but in a long row that is rare.",
        proof: () => { // Applies the rule of the row to the product of the two waves, far apart.
          const C = (x: number, y: number) => (x * a + y * b) * RAD, own = 4 * A; let real = own; for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) real -= A * Math.cos(C(x, y)); return real; },
      });
    }
    if (kind === "neutron") {
      const n = r.pick([8, 10, 12, 15, 16, 18, 20, 24, 25, 30]), into = r.pick([20, 25, 30, 40, 50, 60]), lost = round(2 * A * (1 - Math.cos((360 / n) * RAD)), 3), out = round(into - lost, 5), cos = 1 - lost / 2 / A, value = 360 / (Math.acos(cos) / RAD);
      if (out < 3 || lost < 0.4) return null;
      return asked(r, {
        question: `A slow neutron with ${into} ${MEV} flies into a cold magnet and comes out with ${num(out, 5)}. It has made one ripple along a row of atoms, with E = 2A (1 − cos kb) and A = ${A} ${MEV}. How many atoms long is the ripple?`,
        right: { value, why: `The ripple got ${into} − ${num(out, 5)} = ${num(lost)}. So cos kb = 1 − ${num(lost)} ÷ ${2 * A} = ${num(cos, 4)}, kb = ${num(360 / value)}°, and 360 ÷ ${num(360 / value)} = ${num(value)}.` },
        wrong: [
          { value: 2 * A / lost, why: "You let the energy fall evenly with the length. For long ripples it falls with the square.", mistake: "grows-evenly", work: [`${2 * A} ÷ ${num(lost)} = ${num((2 * A) / lost)}`] },
          { value: 360 / value, why: "That is the angle in degrees by which the arrow turns at each step. How many such steps make a full turn?", mistake: "stopped-early", work: [`kb = ${num(360 / value)}°`] },
          { value: value / 2, why: "You counted half a turn as a whole wave.", mistake: "one-part-only", work: [`180 ÷ ${num(360 / value)} = ${num(value / 2)}`] },
          { value: out / 2 / A < 1.99 ? 360 / (Math.acos(1 - out / 2 / A) / RAD) : value / 2, why: "You used what the neutron kept. The ripple has what the neutron lost.", mistake: "wrong-zero", work: [`1 − ${num(out, 5)} ÷ ${2 * A} = ${num(1 - out / 2 / A)}`] },
        ],
        typed: { unit: "atoms", hint: "Where did the missing energy go? Put it into the formula and solve for the cosine." },
        solution: [`What the neutron lost, the ripple has: ${into} − ${num(out, 5)} = ${num(lost)} ${MEV}.`, `1 − cos kb = ${num(lost)} ÷ ${2 * A} = ${num(lost / 2 / A)}, so cos kb = ${num(cos, 4)}.`, `The angle with this cosine is ${num(360 / value)}°. That is the turn at each step.`, `360 ÷ ${num(360 / value)} = ${num(value)} atoms for one wave.`],
        sense: "In this way one draws the curve of the ripples point by point, without ever seeing a single spin.",
        proof: () => solve((x) => A * ripple(360 / x) - (into - out), 2, 200),
      });
    }
    if (kind === "mass") {
      const b = r.pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.5]), m = 0.0381 / ((A / 1000) * b * b);
      return asked(r, {
        question: `In a row of atoms that are ${b} nm apart, unlike neighbors cost A = ${A} ${MEV}. A long ripple moves like a free particle with the mass ħ²/(2A b²). How many times heavier than an electron does it seem? (For an electron ħ²/(2m) is 0.0381 eV nm².)`,
        right: { value: m, why: `A b² = ${num(A / 1000)} × ${b}² = ${num((A / 1000) * b * b)} eV nm², and 0.0381 ÷ ${br((A / 1000) * b * b)} = ${num(m)}.` },
        wrong: [
          { value: m * b, why: "The distance came in only once. In the energy it stands with the wave number, and that is squared.", mistake: "grows-evenly", work: [`0.0381 ÷ (${num(A / 1000)} × ${b}) = ${num(m * b)}`] },
          { value: m / 1000, why: "The A went in as whole electronvolts. It is in thousandths.", mistake: "units-mixed", work: [`0.0381 ÷ (${A} × ${b}²) = ${num(m / 1000)}`] },
          { value: 1 / m, why: "It was turned around. A stiffer row, with a larger A, makes ripples faster and so lighter.", mistake: "upside-down", work: [`${num((A / 1000) * b * b)} ÷ 0.0381 = ${num(1 / m)}`] },
        ],
        typed: { unit: "times", hint: "The ripple has the energy A b² k² and the electron ħ²k²/(2m). Compare what stands in front of k²." },
        solution: [`For long waves the ripple costs A b² k². A free particle costs ħ²k²/(2m).`, `A b² = ${num(A / 1000)} eV × (${b} nm)² = ${num((A / 1000) * b * b)} eV nm². For an electron the same place is taken by 0.0381 eV nm².`, `The mass stands below the line. So the ripple is 0.0381 ÷ ${br((A / 1000) * b * b)} = ${num(m)} times as heavy.`],
        sense: "No body with such a mass runs along the row. It only tells how slowly a long ripple answers.",
        proof: () => { const E = (k: number) => (A / 1000) * ripple((k * b) / RAD), k = 0.01; return (2 * 0.0381) / ((E(k) - 2 * E(0) + E(-k)) / (k * k)); },
      });
    }
    const T1 = r.pick([10, 15, 20, 25, 40, 50]), f = r.pick([1.5, 2, 2.5, 3, 4, 5, 6]), T2 = T1 * f, p = r.pick([0.02, 0.03, 0.05, 0.1, 0.2, 0.3]), value = p * f ** 1.5;
    if (T2 > 160 || value > 4 || !Number.isInteger(T2)) return null;
    return asked(r, {
      question: `At ${T1} K a magnet has lost ${p}% of the magnetism that it has near absolute zero. The loss comes from long ripples. How many percent has it lost at ${T2} K, still far below the point where its magnetism ends?`,
      right: { value, why: `The loss grows as the temperature to the power 3/2: ${num(f)} × √${num(f)} = ${num(f ** 1.5)}. And ${p} × ${num(f ** 1.5)} = ${num(value)}.` },
      wrong: [
        { value: p * f, why: "You let the loss grow evenly with the temperature. Not only does each ripple become easier to make, there are also more of them within reach.", mistake: "grows-evenly", work: [`${p} × ${num(f)} = ${num(p * f)}`] },
        { value: p * f * f, why: "The square is too much. The reachable wave numbers grow only as the root of the temperature, and there are three directions.", mistake: "grows-evenly", work: [`${p} × ${num(f)}² = ${num(p * f * f)}`] },
        { value: p * Math.sqrt(f), why: "That is how far the reachable wave number grows in one direction. A block has three of them.", mistake: "one-part-only", work: [`${p} × √${num(f)} = ${num(p * Math.sqrt(f))}`] },
      ],
      typed: { unit: "%", hint: "The energy of a long ripple goes as k². How much farther does k reach at the higher temperature, and in how many directions?" },
      solution: [`Heat offers ${num(f)} times as much energy, so ripples up to ${num(f)} times the energy can be made.`, `The energy goes as k², so k can be √${num(f)} = ${num(Math.sqrt(f))} times as large.`, `That holds for each of three directions: ${num(Math.sqrt(f))}³ = ${num(f ** 1.5)} times as many ripples, and each takes away one spin's worth.`, `${p}% × ${num(f ** 1.5)} = ${num(value)}%.`],
      sense: "It is still little. Close to the end of its magnetism the ripples become so many that they get in each other's way, and this rule fails.",
      proof: () => { const count = (t: number) => area((k) => (k * k) / (Math.exp((k * k) / t) - 1), 0, 6 * Math.sqrt(t)); return (p * count(T2)) / count(T1); },
    });
  },
};

const HOSTS = ["a small molecule", "a cluster of a few atoms", "a short row of atoms on a surface", "a grain of metal only a few atoms wide", "a flat molecule", "a layer of metal only a few atoms thick"] as const;
const COUNT = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
/** All total energies that n electrons can have in these levels, tried out one by one, the lowest first. */
const allTotals = (levels: readonly number[], n: number) => {
  const found = new Set<number>();
  const go = (i: number, left: number, sum: number) => { if (left === 0) found.add(round(sum, 9)); else if (i < levels.length) for (let k = 0; k <= Math.min(2, left); k++) go(i + 1, left - k, sum + k * levels[i]); };
  go(0, n, 0);
  return [...found].toSorted((a, b) => a - b);
};

const fillLevels: Idea = {
  id: "fill-levels", name: "Two to a level, from below",
  spot: "A list of energies that one electron could have, and a number of electrons. You are asked for the total, for the next higher total, or for what it takes to add or lift one.",
  teach: [
    "Think of a parking garage with two places on each floor. Every driver wants to park as low as possible, but a place that is taken is taken. The first two get the ground floor, the next two the first floor, and so on. If you know how many cars there are, you know how high the last one had to go. No car had to know anything about the others, except which places are full.",
    "Electrons fill the levels in just this way. Two places to a level, one for each direction of the spin. Say the levels are 1, 2 and 4 eV, and there are three electrons. Two take 1 and the third takes 2. Together 1 + 1 + 2 = 4 eV.",
    "Why may one add the energies? The arrow of a state turns at a rate that goes with its energy. For things that do not notice each other the arrows are multiplied, and then their angles add. So the rates add, and the energies too.",
    "If two different states have the same energy, they count as two levels. To excite the whole with the least energy, look for the shortest step from a taken seat to a free one. It need not be made by the highest electron.",
  ],
  see: {
    demo: { plot: "takeone" },
    guess: "This graph shows how hard it is to pull one electron off an atom. Go to helium with 2 electrons, then to lithium with 3. The nucleus of lithium pulls harder. So is the last electron held more tightly? Then compare neon, 10, with sodium, 11.",
    saw: "Helium holds it with 24.6 eV, lithium with only 5.4. Neon has 21.6, sodium 5.1. Whenever a group of levels is just full, the next electron has to go far up, and there it is held weakly.",
  },
  plan: [
    "Sort the levels from below. A level that exists twice stands there twice.",
    "Put in two electrons for each until none are left.",
    "Add up one energy for each electron, not one for each level.",
    "For the next higher total: try every short step from a taken seat to a free one.",
  ],
  say: {
    ask: "Everything wants to have the lowest energy. So why do not all the electrons of an atom sit in the lowest level?",
    points: ["No two electrons can be in the same state", "With two directions of spin, a level holds two", "The others must go to higher levels", "So the total energy is much higher than if all were at the bottom, and atoms take up room"],
    model: "Because the lowest level has room for only two. No two electrons can be in the same state, and with spin up and spin down there are just two states at that level. The third electron has to take the next one, and so on. So most electrons of an atom sit in higher levels, farther out, and the total energy is much higher than if all sat at the bottom. That is why atoms take up room, and why matter is hard to squeeze.",
  },
  step: "Fill the levels",
  before: { lesson: "identical-particles", what: "why two electrons with equal spins can never be in the same state" },
  make: (r, level): Made | null => {
    const steps = r.pick([[1, 1, 2, 3], [2, 1, 2, 3], [1, 2, 1, 2], [2, 3, 1, 2], [1, 3, 2, 1], [1.5, 1, 1.5, 2], [0.5, 1, 1.5, 1], [2, 2, 3, 1], [3, 2, 1, 2]]), first = r.pick([1, 2, 3, 4, 0.5, 1.5]), levels: number[] = [first];
    for (const s of steps) levels.push(round(levels[levels.length - 1] + s, 4));
    const host = r.pick(HOSTS), list = (l: readonly number[]) => `${l.slice(0, -1).map((x) => num(x)).join(", ")} and ${num(l[l.length - 1])}`;
    if (level === 1) {
      const n = r.int(3, 8), total = filled(levels, n), top = levels[Math.ceil(n / 2) - 1], single = levels.slice(0, n).reduce((a, b) => a + b, 0);
      return asked(r, {
        question: `In ${host} an electron can have the energies ${list(levels)} eV. ${capital(COUNT[n])} electrons are put in. What is their lowest total energy?`,
        right: { value: total, why: `${Array.from({ length: n }, (_, i) => num(levels[Math.floor(i / 2)])).join(" + ")} = ${num(total)} eV.` },
        wrong: [
          { value: n * levels[0], why: `You put all ${n} into the lowest level. It has room for two.`, mistake: "all-at-bottom", work: [`${n} × ${num(levels[0])} = ${num(n * levels[0])} eV`] },
          ...(n <= 5 ? [{ value: single, why: "You put one electron into each level. There is room for two, with opposite spins.", mistake: "one-per-level", work: [`${levels.slice(0, n).map((x) => num(x)).join(" + ")} = ${num(single)} eV`] }] : []),
          { value: top, why: "That is the energy of the last electron alone. The others have energy too.", mistake: "stopped-early" },
          { value: levels.slice(0, Math.ceil(n / 2)).reduce((a, b) => a + b, 0), why: "You added each level once. But there are two electrons in the full ones, and each brings its own energy.", mistake: "one-part-only" },
        ],
        typed: { unit: "eV", hint: "Fill from below, two in each level, until all are placed. Then add one energy for each electron." },
        solution: [`Two electrons fit into each level, with opposite spins. So ${n} electrons need ${COUNT[Math.ceil(n / 2)]} levels.`, `Each electron brings its energy: ${Array.from({ length: n }, (_, i) => num(levels[Math.floor(i / 2)])).join(" + ")} = ${num(total)} eV.`],
        sense: `If all could sit at the bottom, it would be ${num(n * levels[0])} eV. The rest is the price of the exclusion principle.`,
        proof: () => allTotals(levels, n)[0],
      });
    }
    if (level === 2) {
      const n = r.int(4, 8), twice = r.int(1, 2), wide = levels.flatMap((x, i) => (i === twice ? [x, x] : [x])).slice(0, 5), kind = r.pick(["total", "total", "lift", "add"] as const), full = Math.ceil(n / 2), last = wide[full - 1], free = n % 2 ? last : wide[full];
      const tell = `In ${host} an electron can have the energies ${list(wide.filter((x, i) => x !== wide[i - 1]))} eV. Two different states belong to ${num(levels[twice])} eV, and one to each of the others.`;
      if (kind === "total") {
        const total = filled(wide, n), plain = filled(levels, n);
        if (plain === total) return null;
        return asked(r, {
          question: `${tell} What is the lowest total energy of ${COUNT[n]} electrons?`,
          right: { value: total, why: `At ${num(levels[twice])} eV there is room for four. ${Array.from({ length: n }, (_, i) => num(wide[Math.floor(i / 2)])).join(" + ")} = ${num(total)} eV.` },
          wrong: [
            { value: plain, why: `You put only two electrons at ${num(levels[twice])} eV. Two states lie there, and each holds two.`, mistake: "one-part-only", work: [`${Array.from({ length: n }, (_, i) => num(levels[Math.floor(i / 2)])).join(" + ")} = ${num(plain)} eV`] },
            { value: n * wide[0], why: `You put all ${n} into the lowest level.`, mistake: "all-at-bottom", work: [`${n} × ${num(wide[0])} = ${num(n * wide[0])} eV`] },
            ...(n <= 5 ? [{ value: wide.slice(0, n).reduce((a, b) => a + b, 0), why: "You put one electron into each state of the list. With two directions of spin each holds two.", mistake: "one-per-level" }] : []),
            { value: last, why: "That is the last electron alone.", mistake: "stopped-early" },
          ],
          typed: { unit: "eV", hint: `How many electrons fit at ${num(levels[twice])} eV, if two different states lie there?` },
          solution: [`Each state holds two electrons. At ${num(levels[twice])} eV there are two states, so there is room for four.`, `Fill from below: ${Array.from({ length: n }, (_, i) => num(wide[Math.floor(i / 2)])).join(", ")}.`, `Add them: ${num(total)} eV.`],
          sense: "Such pairs of levels are common. In a ring one wave runs one way around and one the other way, with the same energy.",
          proof: () => allTotals(wide, n)[0],
        });
      }
      if (kind === "add") {
        const n2 = r.int(3, 7), seat = wide[Math.floor(n2 / 2)], total = filled(wide, n2);
        return asked(r, {
          question: `${tell} ${capital(COUNT[n2])} electrons are in it, with the lowest energy they can have. Now one more is added in the same way. By how much does the total energy grow?`,
          right: { value: seat, why: `The next free seat is at ${num(seat)} eV, and the others stay where they are.` },
          wrong: [
            { value: wide[0], why: "You let the new one go to the bottom. Both seats there are taken.", mistake: "all-at-bottom" },
            { value: total + seat, why: "That is the new total. The question asks by how much it grew.", mistake: "stopped-early", work: [`${num(total)} + ${num(seat)} = ${num(total + seat)} eV`] },
            n2 % 2
              ? { value: wide[Math.min(4, (n2 + 1) / 2)], why: `You took the level at ${num(seat)} eV for full. One electron sits there, and there is a second seat, for the other spin.`, mistake: "one-per-level" }
              : { value: seat === wide[n2 / 2 - 1] ? wide[Math.min(4, n2 / 2 + 1)] : seat, why: `Two different states lie at ${num(seat)} eV. One of them is full, but the other is still free.`, mistake: "one-part-only" },
            { value: total / n2, why: "That is the average of those that are there. The new one has to take what is left.", mistake: "one-part-only", work: [`${num(total)} ÷ ${n2} = ${num(total / n2)} eV`] },
          ],
          typed: { unit: "eV", hint: "Which is the lowest seat that is still free?" },
          solution: [`Seats from below: ${wide.map((x) => `${num(x)}, ${num(x)}`).join(", ")}.`, `The first ${n2} are taken. Number ${n2 + 1} is at ${num(seat)} eV.`, `So the total grows by ${num(seat)} eV, from ${num(total)} to ${num(total + seat)}.`],
          sense: "The more electrons there are, the higher the next one has to go. It gets harder and harder to add one.",
          proof: () => allTotals(wide, n2 + 1)[0] - allTotals(wide, n2)[0],
        });
      }
      if (n % 2 || free === last || free === undefined) return null;
      return asked(r, {
        question: `${tell} ${capital(COUNT[n])} electrons are in it, with the lowest energy they can have. What energy must a photon have at least to lift one of them to a free place?`,
        right: { value: free - last, why: `The highest taken level is ${num(last)} eV and the next free one ${num(free)} eV. The step is ${num(free - last)} eV.` },
        wrong: [
          { value: free, why: "That is the energy of the free level. The electron already has some, so the photon only brings the difference.", mistake: "wrong-zero" },
          { value: free - wide[0], why: "You lifted an electron from the bottom. It is shorter from the highest taken level.", mistake: "all-at-bottom", work: [`${num(free)} − ${num(wide[0])} = ${num(free - wide[0])} eV`] },
          { value: wide[1] - wide[0], why: `The step from the first level to the second one leads to a place that is taken. No electron can go there.`, mistake: "all-at-bottom", work: [`${num(wide[1])} − ${num(wide[0])} = ${num(wide[1] - wide[0])} eV`] },
          { value: last, why: "That is the energy of the highest electron, not the step to the next place.", mistake: "stopped-early" },
        ].filter((w) => w.value > 0),
        typed: { unit: "eV", hint: "Fill the levels first. Where is the highest electron, and where the first free place?" },
        solution: [`Fill from below: ${Array.from({ length: n }, (_, i) => num(wide[Math.floor(i / 2)])).join(", ")}. So the highest taken level is at ${num(last)} eV.`, `The lowest free one is at ${num(free)} eV.`, `The photon must bring ${num(free)} − ${num(last)} = ${num(free - last)} eV.`],
        sense: "Every other jump is longer, because it starts lower or ends higher.",
        proof: () => { const all = allTotals(wide, n); return all[1] - all[0]; },
      });
    }
    const kind = r.pick(["second", "second", "nucleus", "nucleus", "price"] as const);
    if (kind === "second") {
      const n = r.pick([3, 5, 5, 7]), top = (n - 1) / 2, up = levels[top + 1] - levels[top], from = levels[top] - levels[top - 1], best = Math.min(up, from), below = from < up, total = filled(levels, n);
      if (Math.abs(up - from) < 1e-9 || levels[top + 1] === undefined) return null;
      return asked(r, {
        question: `In ${host} the levels lie at ${list(levels)} eV. ${capital(COUNT[n])} electrons are in it. How many eV does it take at least to bring them from their state of lowest energy to the next higher one?`,
        right: { value: best, why: below ? `The top electron sits alone, so one seat beside it is free. An electron from ${num(levels[top - 1])} can go there for ${num(best)} eV. To lift the top one costs ${num(up)}.` : `The top electron can go from ${num(levels[top])} to ${num(levels[top + 1])} for ${num(best)} eV. To bring one up from below costs ${num(from)}.` },
        wrong: [
          { value: below ? up : from, why: below ? "You lifted the highest electron. But one from the level below can go up as well, into the free seat beside it, and that is a shorter step." : "You brought an electron up from the level below into the free seat. Here it is cheaper to lift the top one.", mistake: "one-part-only", work: [below ? `${num(levels[top + 1])} − ${num(levels[top])} = ${num(up)} eV` : `${num(levels[top])} − ${num(levels[top - 1])} = ${num(from)} eV`] },
          { value: total + best, why: "That is the total energy of the excited state. The question asks how far it lies above the lowest one.", mistake: "wrong-zero", work: [`${num(total)} + ${num(best)} = ${num(total + best)} eV`] },
          { value: up + from, why: "That is one electron going up by two levels. There are shorter ways.", mistake: "one-part-only", work: [`${num(up)} + ${num(from)} = ${num(up + from)} eV`] },
          { value: levels[1] - levels[0] , why: "That step ends at a level whose seats are both taken.", mistake: "all-at-bottom" },
        ],
        typed: { unit: "eV", hint: "The number is odd, so one seat at the top level is free. There are two short steps to compare." },
        solution: [`Fill from below. The top level, ${num(levels[top])} eV, holds one electron and has one seat free.`, `Way one: the top electron goes to ${num(levels[top + 1])}. That costs ${num(up)} eV.`, `Way two: an electron from ${num(levels[top - 1])} goes to the free seat at ${num(levels[top])}. That costs ${num(from)} eV.`, `The cheaper one is ${num(best)} eV.`],
        sense: below ? "In the second way an empty seat stays behind, one level lower. It acts like a hole in a crystal." : "Always compare both. With other spacings it would be the other way around.",
        proof: () => { const all = allTotals(levels, n); return all[1] - all[0]; },
      });
    }
    if (kind === "nucleus") {
      const n = r.int(5, 40), rooms = [2, 6, 12, 20, 30], who = r.pick(["protons", "neutrons"]); let left = n, sum = 0; const parts: [number, number][] = [];
      rooms.forEach((room, i) => { const k = Math.min(room, left); if (k) parts.push([k, i]); left -= k; sum += k * i; });
      let [plain, alone] = [0, 0]; for (let i = 0; i < n; i++) plain += Math.floor(i / 2);
      for (let i = 0, over = n; over > 0; i++) { const k = Math.min(over, ((i + 1) * (i + 2)) / 2); alone += k * i; over -= k; }
      const high = parts[parts.length - 1][1];
      return asked(r, {
        question: `Say that each of the ${who} in a nucleus is held as if by a spring. A spring takes up energy in equal portions, and the portions of a particle can be shared out over three directions. ${n} ${who} are put in with the lowest energy. How many portions do they have together? (Leave out what the spin does.)`,
        right: { value: sum, why: `Groups with 0, 1, 2, 3 portions have room for 2, 6, 12, 20. So ${parts.map(([k, i]) => `${k} × ${i}`).join(" + ")} = ${sum}.` },
        wrong: [
          { value: plain, why: "You put only two into each step. But one portion can go to x, to y or to z, so there are more places the higher you go.", mistake: "one-part-only", work: ["0, 0, 1, 1, 2, 2 and so on", `together ${plain}`] },
          { value: alone, why: "You filled each way with one particle. It holds two, one for each direction of the spin.", mistake: "one-per-level", work: ["room for 1, 3, 6, 10, 15 and so on", `together ${alone}`] },
          { value: n * high, why: `You gave all of them the ${high} portion${high === 1 ? "" : "s"} of the highest one. Most of them sit lower.`, mistake: "one-part-only", work: [`${n} × ${high} = ${n * high}`] },
          { value: high, why: "That is what the highest one has. The question asks for all together.", mistake: "stopped-early" },
        ],
        typed: { unit: "portions", hint: "In how many ways can one share out 0, 1, 2 or 3 portions over three directions? Each way has two places." },
        solution: ["0 portions: 1 way. 1 portion: 3 ways. 2 portions: 6 ways. 3 portions: 10 ways, and 4 portions: 15.", "Each way holds two of one kind, so the groups have room for 2, 6, 12, 20 and 30.", `Fill ${n} from below: ${parts.map(([k, i]) => `${k} with ${i}`).join(", ")}.`, `Portions: ${parts.map(([k, i]) => `${k} × ${i}`).join(" + ")} = ${sum}.`],
        sense: `The groups are full at 2, 8, 20 and 40. ${[2, 8, 20].includes(n) ? "So this nucleus is especially stable." : n === 40 ? "In real nuclei 40 is not special, because of the spin. There 28 and 50 are." : "Up to 20 that is just where nuclei are found to be extra stable."}`,
        proof: () => { const all: number[] = []; for (let x = 0; x < 7; x++) for (let y = 0; y < 7; y++) for (let z = 0; z < 7; z++) all.push(x + y + z, x + y + z); return all.toSorted((a, b) => a - b).slice(0, n).reduce((a, b) => a + b, 0); },
      });
    }
    const n = r.int(4, 10), total = filled(levels, n), low = n * levels[0], extra = total - low;
    return asked(r, {
      question: `Think of ${n} electrons in ${host} with the levels ${list(levels)} eV, and of ${n} atoms of a kind that likes to be in one and the same state, with the same levels. By how much is the lowest energy of the electrons higher?`,
      right: { value: extra, why: `The atoms all sit at ${num(levels[0])}, together ${num(low)} eV. The electrons have ${num(total)} eV. The difference is ${num(extra)}.` },
      wrong: [
        { value: total, why: "That is the energy of the electrons. The question asks how much more it is than that of the atoms.", mistake: "wrong-zero" },
        { value: low, why: "That is the energy of the atoms, which can all sit at the bottom.", mistake: "stopped-early", work: [`${n} × ${num(levels[0])} = ${num(low)} eV`] },
        { value: levels[Math.ceil(n / 2) - 1] - levels[0], why: "That is how much higher the last electron sits. The others that are not at the bottom count as well.", mistake: "one-part-only" },
        { value: total - 2 * levels[0], why: "You took away two electrons only. All of the atoms sit at the bottom, and each has that energy.", mistake: "one-part-only", work: [`${num(total)} − ${num(2 * levels[0])} = ${num(total - 2 * levels[0])} eV`] },
      ],
      typed: { unit: "eV", hint: "Particles of the one kind can all share the lowest level. The other kind has to go two to a level." },
      solution: [`Such atoms are bosons. All ${n} go to the lowest level: ${n} × ${num(levels[0])} = ${num(low)} eV.`, `Electrons go two to a level: ${Array.from({ length: n }, (_, i) => num(levels[Math.floor(i / 2)])).join(" + ")} = ${num(total)} eV.`, `The difference is ${num(total)} − ${num(low)} = ${num(extra)} eV.`],
      sense: "This is what the exclusion principle costs. In a piece of metal it comes to several eV for each electron.",
      proof: () => allTotals(levels, n)[0] - n * levels[0],
    });
  },
};

/** The links that chemists use for such electrons, in eV. */
const LINKS = [0.75, 0.79, 0.8, 0.85, 2.4, 2.45, 2.5, 2.7] as const;
const ringLevels = (n: number) => Array.from({ length: n }, (_, m) => -2 * Math.cos((360 * m * RAD) / n)).toSorted((a, b) => a - b);
/** "E₀ − 2A", "E₀ + 0.618A", "E₀". */
const level = (e: number) => (Math.abs(e) < 1e-9 ? "E₀" : `E₀ ${e < 0 ? "−" : "+"} ${Math.abs(Math.abs(e) - 1) < 1e-9 ? "" : num(Math.abs(e))}A`);
/** "A", "1.24A". */
const links = (x: number) => (Math.abs(x - 1) < 1e-9 ? "A" : `${num(x)}A`);
/** "one at E₀ − 2A, two at E₀ − A" and so on. */
const ladder = (all: number[]) => { const out: [number, number][] = []; for (const e of all) { const last = out[out.length - 1]; if (last && Math.abs(last[0] - e) < 1e-6) last[1]++; else out.push([e, 1]); } return out; };
const tellLadder = (all: number[]) => ladder(all).map(([e, k]) => `${COUNT[k]} at ${level(e)}`).join(", ");
const RINGS: Record<number, string> = { 3: "three", 4: "four", 5: "five", 6: "six", 7: "seven", 8: "eight", 9: "nine", 10: "ten", 11: "eleven", 13: "thirteen" };

const ring: Idea = {
  id: "ring", name: "Electrons that run around a ring",
  spot: "Atoms stand in a ring, and each brings an electron that can hop to the next atom. You are asked for the levels, for what the ring gains, or how many electrons suit it.",
  teach: [
    "Paint a pattern on a bracelet with six beads. When you come around, the pattern has to meet itself, or there is a break. A wave on a ring is under the same rule. After one trip its arrow must be back where it was, so it makes a whole number of turns on the way: none, one, two, and so on.",
    "Each bead then turns the arrow by that number times 360° ÷ 6. If neighbors agree, hopping lowers the energy, by the cosine: E = E₀ − 2A cos of the angle. No turn at all gives the lowest level, E₀ − 2A, and it stands alone. One turn to the left and one to the right cost the same, so the others come in pairs.",
    "Now fill in, two to a level. The lowest takes 2 and each pair takes 4 more. So 2, 6, 10 and 14 electrons fill a ring neatly. Six atoms with six electrons: 2 × 2A + 4 × A = 8A gained.",
    "Is that much? Compare with the simple drawing. A separate double bond has two electrons at E₀ − A, so it gains 2A. Three of them gain 6A. The ring gains 2A more, and this is what keeps benzene so calm.",
  ],
  see: {
    demo: { plot: "ringlevels" },
    guess: "The graph draws the ring as a polygon that stands on a corner. The height of each corner is a level. Set it to 4 atoms and look at the readout. Does a ring of four gain more than two separate double bonds? Then try 5 and count the places at the highest level used.",
    saw: "With 4 atoms the ring gains 4A, and two double bonds gain 4A as well. So nothing is won, and the two highest electrons sit in a level with four places. With 5 atoms the highest level used has 3 of 4 places filled. It is one short of being full, and this ring gladly takes in one more electron.",
  },
  plan: [
    "Angles: 360° ÷ N times 0, 1, 2 and so on.",
    "Each level is E₀ − 2A cos of its angle. All but the lowest, and perhaps the highest, come in pairs.",
    "Fill in the electrons, two to a level, and add up what each gains or loses.",
    "Compare with separate double bonds: 2A for each.",
    "If only the change counts, E₀ drops out.",
  ],
  say: {
    ask: "Why does benzene not react like a molecule with three double bonds?",
    points: ["Its six loose electrons are spread over the whole ring", "Together they lie 2A lower than in three separate double bonds", "Whoever breaks the ring has to pay that back first", "So it keeps its ring in most reactions"],
    model: "In benzene the six loose electrons do not sit in three fixed double bonds. Each belongs to the whole ring, and together they lie lower in energy than they would in three separate double bonds. If something wants to fasten itself to one of the carbons, it takes an electron out of the ring. Then the waves can no longer go around, and the extra gain has to be paid back. So the ring mostly stays as it is.",
  },
  step: "Why benzene is so calm",
  before: { lesson: "crystal-electrons", what: "one electron in a row of atoms: a wave with E = E₀ − 2A cos kb" },
  make: (r, lvl): Made | null => {
    const A = r.pick(LINKS);
    if (lvl === 1) {
      const n = r.pick([3, 5, 6, 7, 8, 9, 10]), m = r.int(0, Math.floor(n / 2)), deg = (360 * m) / n, cos = Math.cos(deg * RAD), E = -2 * A * cos;
      if (Math.abs(cos) < 0.01) return null;
      const turns = m === 0 ? "does not turn at all" : m === 1 ? "turns once on the way around" : `turns ${m === 2 ? "twice" : `${COUNT[m]} times`} on the way around`;
      return asked(r, {
        question: `${capital(RINGS[n])} atoms form a ring. An electron can hop from each to the next with the link A = ${A} eV. In one of its states the arrow ${turns}. Where is its energy, counted from E₀, with a minus if it lies below?${m ? ` (cos ${num(deg)}° = ${num(cos)}.)` : ""}`,
        right: { value: E, why: `From atom to atom the arrow turns by ${m ? `${m === 1 ? "" : `${m} × `}360° ÷ ${n} = ` : ""}${num(deg)}°. So −2 × ${A} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(E)} eV.` },
        wrong: [
          { value: -E, why: `The minus in front was lost. ${cos > 0 ? "Neighbors mostly agree here, so the level must lie below E₀." : "Neighbors are mostly opposite here, so the level must lie above E₀."}`, mistake: "lost-sign", work: [`2 × ${A} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(-E)}`] },
          { value: E / 2, why: "You let only one neighbor feed the atom. In a ring each has two.", mistake: "one-part-only", work: [`−${A} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(E / 2)}`] },
          { value: -2 * A * (m ? 1 : -1), why: m ? "That is the lowest level, in which the arrow does not turn at all." : "That would be the highest level, in which neighbors are opposite.", mistake: "wrong-zero" },
          { value: -A, why: "That is the level of a separate double bond, with two atoms only.", mistake: "one-part-only" },
        ],
        typed: { unit: "eV", hint: "By how much does the arrow turn from one atom to the next? Then −2A times the cosine." },
        solution: [m ? `The arrow makes ${m === 1 ? "one full turn" : `${COUNT[m]} full turns`} in ${n} steps, so ${num(deg)}° at each step.` : "The arrow does not turn, so all neighbors agree, and the cosine is 1.", `Both neighbors feed each atom with −A times the cosine: −2 × ${A} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(E)} eV.`],
        sense: `All levels of a ring lie between −${num(2 * A)} and +${num(2 * A)} eV. It fits.`,
        proof: () => { const all = states(n, true).map((s) => s.energy); return A * all[m === 0 ? 0 : 2 * m - 1]; },
      });
    }
    if (lvl === 2) {
      const kind = r.pick(["gain", "gain", "heat", "extra"] as const);
      if (kind === "heat") {
        const kJ = 2 * r.int(56, 80), per = kJ / 96.5, who = r.pick(["a ring like benzene with one nitrogen in it", "a benzene ring with one small group hung on", "a benzene ring with two small groups hung on"]);
        return asked(r, {
          question: `Hydrogen is added to ${who}. It gives off ${kJ} kilojoules per mole less heat than three separate double bonds would. Six electrons on such a ring lie at 6E₀ − 8A, and three double bonds at 6E₀ − 6A. One eV for each molecule is 96.5 kilojoules per mole. How large is A, in eV?`,
          right: { value: per / 2, why: `${kJ} ÷ 96.5 = ${num(per)} eV for each molecule. That is 8A − 6A = 2A, so A = ${num(per / 2)} eV.` },
          wrong: [
            { value: per, why: "That is 2A. The ring lies lower by two links.", mistake: "stopped-early", work: [`${kJ} ÷ 96.5 = ${num(per)}`] },
            { value: per / 8, why: "You took the missing heat for all 8A. Three double bonds already gain 6A, and they were there in the comparison.", mistake: "wrong-zero", work: [`${num(per)} ÷ 8 = ${num(per / 8)}`] },
            { value: kJ / 2, why: "This is still in kilojoules per mole.", mistake: "units-mixed", work: [`${kJ} ÷ 2 = ${kJ / 2}`] },
            { value: per / 6, why: "You shared it among the six electrons. But the difference between the two pictures is 2A, not 6A.", mistake: "one-part-only", work: [`${num(per)} ÷ 6 = ${num(per / 6)}`] },
          ],
          typed: { unit: "eV", hint: "How many A lie between the two pictures? And how many eV for each molecule is the missing heat?" },
          solution: ["Both end up as the same substance. So the missing heat is just what the ring lies lower at the start.", `(6E₀ − 6A) − (6E₀ − 8A) = 2A.`, `For each molecule: ${kJ} ÷ 96.5 = ${num(per)} eV.`, `A = ${num(per)} ÷ 2 = ${num(per / 2)} eV.`],
          sense: "Benzene itself gives 0.79 eV. Similar rings come out not far from that.",
          proof: () => { const gain = 3 * filled([-1, 1], 2) - filled(states(6, true).map((s) => s.energy), 6); return solve((x) => gain * x * 96.5 - kJ, 0, 10); },
        });
      }
      const n = r.pick(kind === "extra" ? [4, 6, 8, 10] : [3, 4, 5, 6, 7, 8]), e = kind === "extra" ? n : r.pick([2, 3, 4, 5, 6, 7, 8].filter((x) => x <= 2 * n - 1 && x >= n - 2)), all = ringLevels(n), gain = -filled(all, e), value = (kind === "extra" ? gain - n : gain) * A;
      const terms = ladder(all).reduce<{ left: number; parts: string[] }>((s, [x, k]) => { const take = Math.min(2 * k, s.left); if (take) s.parts.push(`${COUNT[take]} at ${level(x)}`); return { left: s.left - take, parts: s.parts }; }, { left: e, parts: [] }).parts.join(", ");
      if (kind === "extra" && n === 4) return null;
      if (value < 0.05) return null;
      const levelsText = tellLadder(all);
      return asked(r, {
        question: kind === "extra" ? `A ring of ${RINGS[n]} carbon atoms lies flat, with one loose electron from each. It has these levels: ${levelsText}. How much lower does the ring lie than ${COUNT[n / 2]} separate double bonds, each at 2E₀ − 2A? Take A = ${A} eV.` : `A ring of ${RINGS[n]} atoms has these levels: ${levelsText}. It holds ${COUNT[e]} electrons. How much lower do they lie together than ${COUNT[e]} electrons that stay at E₀? Take A = ${A} eV.`,
        right: { value, why: `${capital(terms)}. Together they gain ${num(gain)}A${kind === "extra" ? `, and the double bonds ${n}A. So ${num(gain - n)}A` : ""}, or ${num(value)} eV.` },
        wrong: kind === "extra"
          ? [
              { value: gain * A, why: `That is the gain over single electrons at E₀. The double bonds gain ${n}A as well, so only the difference counts.`, mistake: "wrong-zero", work: [`${num(gain)} × ${A} = ${num(gain * A)} eV`] },
              { value: (gain - n / 2) * A, why: "A double bond has two electrons, and each gains A. So it is 2A for each bond.", mistake: "one-part-only", work: [`${num(gain)}A − ${n / 2}A = ${num(gain - n / 2)}A`, `${num(gain - n / 2)} × ${A} = ${num((gain - n / 2) * A)} eV`] },
              { value: (2 * n - n) * A, why: "You put all electrons at the bottom level. It holds two.", mistake: "all-at-bottom", work: [`${n} × 2A − ${n}A = ${n}A`, `${n} × ${A} = ${num(n * A)} eV`] },
              { value: gain - n, why: `That is the number of links. Each is ${A} eV.`, mistake: "stopped-early" },
            ]
          : [
              { value: 2 * e * A, why: `You put all ${e} electrons at the lowest level. It holds two.`, mistake: "all-at-bottom", work: [`${e} × 2 × ${A} = ${num(2 * e * A)} eV`] },
              { value: gain, why: `That is the number of links. Each is ${A} eV.`, mistake: "stopped-early" },
              { value: -all.slice(0, Math.min(e, n)).reduce((a, b) => a + b, 0) * A, why: "You put one electron into each level. There is room for two.", mistake: "one-per-level" },
              { value: (gain - 2 * Math.floor(e / 2)) * A, why: "You compared with separate double bonds. The question compares with electrons that stay at E₀.", mistake: "wrong-zero" },
            ].filter((w) => w.value > 0),
        typed: { unit: "eV", hint: "Two electrons to each level, from below. What does each gain, compared with E₀?" },
        solution: [`Fill from below: ${terms}.`, `What they gain, compared with E₀: ${num(gain)}A in all.`, kind === "extra" ? `${capital(COUNT[n / 2])} double bonds have ${n} electrons at E₀ − A, so they gain ${n}A.` : `E₀ itself is the same on both sides and drops out.`, `${kind === "extra" ? `The difference is ${num(gain)}A − ${n}A = ${num(gain - n)}A. ` : ""}${num(value / A)} × ${A} = ${num(value)} eV.`],
        sense: kind === "extra" ? (n % 4 === 2 ? `With ${n} electrons all levels in use are full. That is why the ring gains so much.` : `With ${n} electrons the highest pair of levels is only half full. In fact such a ring does not even stay flat.`) : [2, 6, 10].includes(e) ? "All levels in use are full, so this ring is content." : "The highest level in use is only partly filled, so this ring likes to take in or give away electrons.",
        proof: () => { const own = states(n, true).map((s) => s.energy), sum = -filled(own, e) * A; return kind === "extra" ? sum - (n / 2) * -filled(states(2, false).map((s) => s.energy), 2) * A : sum; },
      });
    }
    const kind = r.pick(["best", "best", "ion", "ion", "light"] as const);
    if (kind === "best") {
      const n = r.pick([3, 5, 7, 9, 11, 13]), all = ringLevels(n), best = 2 * all.filter((e) => e < -1e-9).length, charge = n - best, stuff = r.pick(["carbon atoms", "carbon atoms with a hydrogen on each"]);
      const say = (q: number) => (q === 0 ? "Uncharged" : `With the charge ${q > 0 ? "+" : "−"}${Math.abs(q)}, so with ${n - q} loose electrons`);
      return {
        question: `A flat ring of ${RINGS[n]} ${stuff} has one loose electron for each atom when it is uncharged. Its levels are E₀ − 2A cos (m × 360° ÷ ${n}). In which state do the loose electrons gain the most energy?`,
        right: { text: say(charge), value: `q${charge}`, why: `${best === 2 ? "Only 1 level lies below E₀, and it holds" : `${best / 2} levels lie below E₀, and they hold`} ${best} electrons. Uncharged there would be ${n}.` },
        wrong: [
          { text: say(0), value: "q0", why: charge > 0 ? "Then one electron sits above E₀ and costs energy. The ring gladly gives it away." : "Then one seat below E₀ stays empty. An extra electron would gain energy there.", mistake: "one-part-only" },
          { text: say(-charge), value: `q${-charge}`, why: `That goes the wrong way. An electron has a minus charge, so ${charge > 0 ? "giving one away makes the ring positive" : "taking one in makes the ring negative"}.`, mistake: "lost-sign" },
        ],
        solution: [`The lowest level has m = 0. The others come in pairs, one wave each way around.`, `Below E₀ the cosine is above zero, so the angle is less than 90°: ${ladder(all).filter(([e]) => e < 0).map(([, k], i) => (i ? `${COUNT[k]} at ${num((360 * i) / n)}°` : "one at 0°")).join(", ")}.`, `That makes ${best === 2 ? "1 level" : `${best / 2} levels`} with ${best} seats. Every electron there gains energy, and every further one would lose some.`, `Uncharged the ring has ${n}. So ${charge > 0 ? "it gives one away and is positive" : "it takes one in and is negative"}.`],
        sense: "The best numbers are always 2, 6, 10 or 14: two for the lowest level and four for each pair.",
        proof: () => { const own = states(n, true).map((s) => s.energy); let [least, at] = [9, 0]; for (let e = 0; e <= 2 * n; e++) { const sum = filled(own, e); if (sum < least - 1e-9) [least, at] = [sum, e]; } return `q${n - at}`; },
      };
    }
    if (kind === "ion") {
      const [n, e] = r.pick([[3, 2], [5, 6], [7, 6], [9, 10], [11, 10]] as const), all = ringLevels(n), change = (-filled(all, e) + filled(all, n)) * A, top = all[Math.ceil(n / 2) - 1], more = Math.abs(e - n), took = e > n;
      if (Math.abs(change) < 0.03 * A) return null;
      return asked(r, {
        question: `An uncharged ring of ${RINGS[n]} carbon atoms has ${n} loose electrons and these levels: ${tellLadder(all)}. Now it ${took ? "takes in" : "gives away"} ${more === 1 ? "one electron" : `${COUNT[more]} electrons`}. By how much do the loose electrons then gain more, compared with electrons at E₀? Take A = ${A} eV.`,
        right: { value: change, why: `Before they gain ${num(-filled(all, n), 4)}A, after that ${num(-filled(all, e), 4)}A. The difference is ${links(change / A)} = ${num(change)} eV.` },
        wrong: [
          { value: -filled(all, e) * A, why: "That is the whole gain after the change. The question asks by how much it has grown.", mistake: "wrong-zero", work: [`${num(-filled(all, e))} × ${A} = ${num(-filled(all, e) * A)} eV`] },
          { value: 2 * A * more, why: "You counted the electrons at the lowest level. The ones that come or go are those at the top.", mistake: "all-at-bottom", work: [`${more} × 2 × ${A} = ${num(2 * A * more)} eV`] },
          { value: change / A, why: `That is the number of links. Each is ${A} eV.`, mistake: "stopped-early" },
          { value: -change, why: "The sign went the wrong way. After the change the ring gains more, not less.", mistake: "lost-sign" },
        ],
        typed: { unit: "eV", hint: "Add up the gains of all electrons twice, before and after. Or look only at the seat that is concerned." },
        solution: [`Before: ${n} electrons, two to a level from below. Together they gain ${num(-filled(all, n), 4)}A.`, `After: ${e} electrons, and they gain ${num(-filled(all, e), 4)}A.`, `The seat${more === 1 ? "" : "s"} concerned lie${more === 1 ? "s" : ""} at ${level(top)}. ${took ? "Below E₀, so an electron there gains." : "Above E₀, so it is a relief to empty it."}`, `${num(change / A)} × ${A} = ${num(change)} eV.`],
        sense: `Now there are ${e} electrons, one of the good numbers 2, 6 and 10. All levels in use are full.`,
        proof: () => { const own = states(n, true).map((s) => s.energy); return (filled(own, n) - filled(own, e)) * A; },
      });
    }
    const n = r.pick([6, 6, 10]), e = r.pick(n === 6 ? [6] : [6, 10]), all = ringLevels(n), last = all[e / 2 - 1], free = all[e / 2], gap = (free - last) * A, nm = 1240 / gap;
    return asked(r, {
      question: `A ring of ${RINGS[n]} atoms has these levels: ${tellLadder(all)}. It holds ${COUNT[e]} loose electrons, and A is ${A} eV. What is the longest wave of light that can lift one of them to a free level, in nanometers? (A photon has 1,240 ÷ its wavelength in nm, in eV.)`,
      right: { value: nm, why: `From ${level(last)} to ${level(free)} it is ${links(free - last)}, or ${num(gap)} eV, and 1,240 ÷ ${num(gap)} = ${num(nm)} nm.` },
      wrong: [
        { value: 1240 / A / (free + 2), why: "You lifted an electron from the lowest level. It is a shorter step from the highest filled one.", mistake: "all-at-bottom", work: [`${num(free + 2)} × ${A} = ${num((free + 2) * A)} eV`] },
        { value: 1240 / A, why: "You took one link for the step. Look at the two levels: the last filled one and the first empty one.", mistake: "one-part-only", work: [`1,240 ÷ ${A} = ${num(1240 / A)}`] },
        { value: 1240 * gap, why: "You multiplied. A larger step needs a stronger photon, and that has a shorter wave.", mistake: "upside-down", work: [`1,240 × ${num(gap)} = ${num(1240 * gap)}`] },
      ],
      typed: { unit: "nm", hint: "Fill in the electrons. Which is the last filled level, and which the first empty one?" },
      solution: [`${capital(COUNT[e])} electrons fill the levels up to ${level(last)}.`, `The next free level is ${level(free)}. The step is ${links(free - last)}, and with A = ${A} eV that is ${num(gap)} eV.`, `1,240 ÷ ${num(gap)} = ${num(nm)} nm.`],
      sense: `${A < 1 ? "That is what the link from the heats gives. The measured light has a much shorter wave, for this simple picture leaves out the push between the electrons." : "With a link that was fitted to light this comes out in the right region."}`,
      proof: () => { const own = states(n, true).map((s) => s.energy * A); return ((PLANCK * 2.998e8) / ((own[e / 2] - own[e / 2 - 1]) * CHARGE)) * 1e9; },
    });
  },
};

/** "level 1", "the levels 1 and 2", "the levels 1 to 4". */
const upTo = (k: number) => (k === 1 ? "level 1" : `the levels 1 ${k === 2 ? "and" : "to"} ${k}`);
const chainLevels = (n: number) => Array.from({ length: n }, (_, i) => -2 * Math.cos((180 * (i + 1) * RAD) / (n + 1)));
const chain: Idea = {
  id: "chain", name: "A chain is a string with one step more",
  spot: "Atoms stand in a row with two ends, and electrons hop along it. You are asked for the levels, for the step that light has to pay, or for where the charge sits.",
  teach: [
    "Hang a clothesline between two posts, with four pegs on it at equal distances. The line cannot move at the posts, and these stand one step beyond the first peg and one beyond the last. So for four pegs the line is five steps long. Swing it, and it makes one loop, two loops, three or four. The pegs are the atoms, and the height of the line at a peg is the amplitude there.",
    "One loop is half a turn of the arrow, 180°. For s loops over N + 1 steps it is s × 180° ÷ (N + 1) at each step. Each atom is fed by its neighbors as in a ring, so again E = E₀ − 2A cos of this angle. With N = 2 the angles are 60° and 120°, and the levels E₀ − A and E₀ + A. We know them from the electron with two homes.",
    "Put in one electron for each atom. They fill the lower half of the levels. The step from the last filled to the first empty one is what light must pay. The longer the chain, the more levels crowd into the same space between −2A and +2A, and the smaller this step. So longer molecules take in redder light.",
    "The squares of the heights tell where the electron is. Divide them by their sum, so that all chances make 1.",
  ],
  see: {
    demo: { plot: "chainlevels" },
    guess: "With 2 carbons the step up to the next level is 2A. Go to 4, then to 8. Does the step halve each time the chain is doubled? And does it ever reach zero?",
    saw: "It is 2A, then 1.24A, then 0.69A. It gets smaller with every atom you add, and for long chains nearly as one over the length. But it never quite reaches zero as long as the chain has ends.",
  },
  plan: [
    "Count the steps: one more than there are atoms.",
    "Angle at each step: s × 180° ÷ (N + 1). Level: E₀ − 2A cos of it.",
    "Fill in the electrons, two to a level.",
    "For light: first empty level minus last filled one. Then 1,240 ÷ eV gives nanometers.",
    "For the place: the height is the sine of (atom number × angle). Square it, and divide by the sum.",
  ],
  say: {
    ask: "Why are carrots orange, while molecules with only one or two double bonds have no color?",
    points: ["Light is taken in when it lifts an electron to a free level", "In a short chain the levels lie far apart, and only ultraviolet is strong enough", "In a long chain the levels lie close together", "The step comes down into the visible, so blue is taken away and orange is left"],
    model: "To take in light, a molecule must lift an electron from the last filled level to the first empty one. In a short chain the levels lie far apart, so only ultraviolet has enough energy, and we see no color. The molecule in carrots has 22 carbons in its chain. There the levels lie so close that a photon of blue light is enough. Blue is taken away, and what is left over looks orange.",
  },
  step: "Which waves are zero at both ends?",
  before: { lesson: "modes", what: "the loops of a string that is held at both ends" },
  make: (r, lvl): Made | null => {
    const A = r.pick(LINKS);
    if (lvl === 1) {
      if (r.chance(0.3)) {
        const [a, b] = r.some([4, 6, 8, 10, 12, 14, 16], 2), other = r.chance(0.5), [x, y] = r.pick([["bottle A", "bottle B"], ["the red bottle", "the blue bottle"], ["the tall glass", "the flat dish"]] as const), long = a > b ? x : y, short = a > b ? y : x;
        return {
          question: `Two dyes are built alike, only their chains differ. The molecule in ${x} has a chain of ${a} carbons, the one in ${y} a chain of ${b}. Each carbon brings one electron that can run along the chain. ${other ? "Which one takes in light with the longer wave, closer to red?" : "In which one does it take more energy to lift an electron to a free level?"}`,
          right: { text: `The one in ${other ? long : short}`, value: other ? long : short, why: other ? "A longer chain has levels that lie closer together. So a weaker photon is enough, and that is one with a longer wave." : "A shorter chain has levels that lie farther apart, just as a shorter string has higher tones." },
          wrong: [
            { text: `The one in ${other ? short : long}`, value: other ? short : long, why: `It is the other way around. ${other ? "The shorter the chain, the larger the step and the shorter the wave." : "More atoms put more levels into the same space, so the step gets smaller."}`, mistake: "upside-down" },
            { text: "Neither, for the atoms are the same in both", value: "same", why: "The atoms are the same, but these electrons do not belong to single atoms. Their waves cover the whole chain, and its length decides.", mistake: "tied-to-place" },
          ],
          solution: ["The electrons run along the whole chain, like waves on a string that is held at both ends.", `The one in ${long} has the longer chain. There more levels lie between the same two limits, so the step to the first free level is smaller.`, other ? "A smaller step means a weaker photon, and that has a longer wave, closer to red." : `So more energy is needed in ${short}.`],
          sense: "Think of a guitar: a longer string has a lower tone.",
          proof: () => { const gap = (n: number) => { const own = states(n, false); return own[n / 2].energy - own[n / 2 - 1].energy; }; return gap(a) < gap(b) === other ? x : y; },
        };
      }
      const n = r.pick([2, 3, 4, 5, 6, 7, 8, 9]), s = r.int(1, n), deg = (180 * s) / (n + 1), cos = Math.cos(deg * RAD), E = -2 * A * cos;
      if (Math.abs(cos) < 0.01) return null;
      const c = cos < 0 ? `(${num(cos)})` : num(cos), ring2 = -2 * A * Math.cos((180 * s * RAD) / n);
      return asked(r, {
        question: `${capital(COUNT[n])} carbon atoms stand in a row. An electron hops from one to the next with the link A = ${A} eV. The levels are E₀ − 2A cos (s × 180° ÷ (N + 1)). Where is level number ${s}, counted from E₀, with a minus if it lies below? (cos ${num(deg)}° = ${num(cos)}.)`,
        right: { value: E, why: `${s} × 180° ÷ ${n + 1} = ${num(deg)}°, and −2 × ${A} × ${c} = ${num(E)} eV.` },
        wrong: [
          { value: -E, why: `The minus in front was lost. ${cos > 0 ? "In this wave neighbors mostly agree, so the level lies below E₀." : "In this wave neighbors are mostly opposite, so the level lies above E₀."}`, mistake: "lost-sign", work: [`2 × ${A} × ${c} = ${num(-E)}`] },
          { value: E / 2, why: "The 2 is missing. An atom inside the chain is fed from both sides.", mistake: "one-part-only", work: [`−${A} × ${c} = ${num(E / 2)}`] },
          ...(Math.abs(ring2) > 0.01 ? [{ value: ring2, why: `You divided by the ${n} atoms. The string is one step longer, for the wave must vanish one step beyond each end.`, mistake: "atoms-for-steps", work: [`${s} × 180° ÷ ${n} = ${num((180 * s) / n)}°`, `gives ${num(ring2)} eV`] }] : []),
          { value: -2 * A, why: "That would be the bottom of the band of an endless chain. A short chain does not reach it.", mistake: "wrong-zero" },
        ],
        typed: { unit: "eV", hint: `How many steps does the string have for ${COUNT[n]} atoms?` },
        solution: [`The string has ${n} + 1 = ${n + 1} steps. ${s === 1 ? "One loop turns" : `${capital(COUNT[s])} loops turn`} the arrow by ${s} × 180° ÷ ${n + 1} = ${num(deg)}° at each step.`, `E − E₀ = −2 × ${A} × ${c} = ${num(E)} eV.`],
        sense: `It must lie between −${num(2 * A)} and +${num(2 * A)} eV, and it does.`,
        proof: () => A * states(n, false)[s - 1].energy,
      });
    }
    if (lvl === 2) {
      const n = r.pick([4, 6, 8, 10, 12]), all = chainLevels(n), last = all[n / 2 - 1], free = all[n / 2], gap = (free - last) * A, kind = r.pick(["gap", "wave", "gain"] as const), deg = (180 * n) / 2 / (n + 1);
      if (kind === "gain") {
        const gain = -filled(all, n), value = (gain - n) * A;
        return asked(r, {
          question: `A chain of ${n} carbons has one loose electron from each. Its filled levels are ${all.slice(0, n / 2).map(level).join(", ")}, with two electrons in each. How much lower does the chain lie than ${COUNT[n / 2]} separate double bonds, each at 2E₀ − 2A? Take A = ${A} eV.`,
          right: { value, why: `The electrons gain ${num(gain, 4)}A, and ${COUNT[n / 2]} double bonds ${n}A. The difference is ${num(gain - n)}A, or ${num(value)} eV.` },
          wrong: [
            { value: gain * A, why: `That is the gain over electrons that stay at E₀. The double bonds gain ${n}A too.`, mistake: "wrong-zero", work: [`${num(gain, 4)} × ${A} = ${num(gain * A)} eV`] },
            { value: (gain / 2) * A, why: "You counted each level once. Two electrons sit in it, and each of them gains.", mistake: "one-per-level", work: [`${num(gain / 2)} × ${A} = ${num((gain / 2) * A)} eV`] },
            { value: gain - n, why: `That is the number of links. Each is ${A} eV.`, mistake: "stopped-early" },
          ],
          typed: { unit: "eV", hint: "Add up what all electrons gain. Then take away what they would gain in separate double bonds." },
          solution: [`Two electrons in each level: 2 × (${all.slice(0, n / 2).map((e) => num(-e, 4)).join(" + ")}) = ${num(gain, 4)}, so they gain ${num(gain, 4)}A.`, `A double bond has two electrons at E₀ − A and gains 2A. ${capital(COUNT[n / 2])} of them gain ${n}A.`, `${num(gain, 4)}A − ${n}A = ${num(gain - n)}A.`, `${num(gain - n)} × ${A} = ${num(value)} eV.`],
          sense: "Spreading out over a chain gains something, but less than in a ring of six, where it is 2A.",
          proof: () => { const pair = filled(states(2, false).map((x) => x.energy), 2); return A * ((n / 2) * pair - filled(states(n, false).map((x) => x.energy), n)); },
        });
      }
      // For light only the links that were fitted to light make sense: with 0.8 eV a dye would take in far infrared.
      if (A < 1) return null;
      const wave = kind === "wave", value = wave ? 1240 / gap : gap, naive = 2 * A * Math.sin((180 * RAD) / n);
      return asked(r, {
        question: `In a dye ${n} atoms stand in a chain, and each brings one electron that can run along it. The link from atom to atom is A = ${A} eV, the same everywhere. ${wave ? "What is the longest wave of light that lifts an electron to a free level, in nanometers? (A photon has 1,240 ÷ nanometers, in eV.)" : "What energy does it take to lift an electron from the last filled level to the first free one?"}`,
        right: { value, why: `The levels number ${n / 2} and ${n / 2 + 1} lie ${num(-last)}A below and ${num(free)}A above E₀. The step is ${num(free - last)}A = ${num(gap)} eV${wave ? `, and 1,240 ÷ ${num(gap)} = ${num(value)} nm` : ""}.` },
        wrong: [
          { value: wave ? 1240 / (gap / 2) : gap / 2, why: "That is only the way from the filled level up to E₀. The free level lies just as far above it.", mistake: "one-part-only", work: [`${num(-last)} × ${A} = ${num(gap / 2)} eV`] },
          { value: wave ? 1240 / (4 * A * Math.cos((180 * RAD) / (n + 1))) : 4 * A * Math.cos((180 * RAD) / (n + 1)), why: "That is the way from the lowest level to the highest one. The shortest jump starts at the last filled level.", mistake: "all-at-bottom" },
          { value: wave ? 1240 / naive : naive, why: `You divided by the ${n} atoms. The string has ${n + 1} steps.`, mistake: "atoms-for-steps", work: [`${n / 2} × 180° ÷ ${n} = 90° would lie right at E₀`, `the next level then gives ${num(naive)} eV`] },
          ...(wave ? [{ value: gap, why: "That is the energy in eV. The question asks for the wavelength.", mistake: "stopped-early" }] : [{ value: free - last, why: `That is the number of links. Each is ${A} eV.`, mistake: "stopped-early" }]),
        ],
        typed: { unit: wave ? "nm" : "eV", hint: `${capital(COUNT[n])} electrons fill ${COUNT[n / 2]} levels. So which two levels matter, and which angles belong to them?` },
        solution: [`${capital(COUNT[n])} electrons, two to a level, fill ${upTo(n / 2)}.`, `The string has ${n + 1} steps. Level ${n / 2} has the angle ${n / 2} × 180° ÷ ${n + 1} = ${num(deg, 4)}°, and lies at −2A × ${num(Math.cos(deg * RAD))} = −${num(-last)}A.`, `Level ${n / 2 + 1} lies just as far above E₀. So the step is 2 × ${num(-last)}A = ${num(free - last)}A = ${num(gap)} eV.`, ...(wave ? [`1,240 ÷ ${num(gap)} = ${num(value)} nm.`] : [])],
        sense: `Two atoms alone would need 2A = ${num(2 * A)} eV. The longer chain needs less, as it must.`,
        proof: () => { const own = states(n, false), e = (own[n / 2].energy - own[n / 2 - 1].energy) * A; return wave ? ((PLANCK * 2.998e8) / (e * CHARGE)) * 1e9 : e; },
      });
    }
    const kind = r.pick(["chance", "chance", "charge", "charge", "bond"] as const), n = r.pick([3, 4, 5, 6, 7]);
    const amp = (s: number, j: number) => Math.sqrt(2 / (n + 1)) * Math.sin((180 * s * j * RAD) / (n + 1));
    if (kind === "chance") {
      const s = r.int(1, 3), j = r.int(1, n), deg = (180 * s * j) / (n + 1), sin2 = Math.sin(deg * RAD) ** 2, value = 100 * amp(s, j) ** 2;
      if (value < 1.5) return null;
      const sum = (n + 1) / 2;
      return asked(r, {
        question: `An electron runs along a chain of ${COUNT[n]} atoms, in level number ${s}. How large is the chance to find it at atom ${j}, in percent? (The squares of the heights sin² at all ${COUNT[n]} atoms add up to ${num(sum)}.)`,
        right: { value, why: `The height at atom ${j} is sin (${j} × ${s} × 180° ÷ ${n + 1}) = sin ${num(deg, 4)}°, squared ${num(sin2)}. Divided by ${num(sum)} that is ${num(value)}%.` },
        wrong: [
          { value: 100 * sin2, why: "All chances together would then be more than 1. They have to be divided by the sum of the squares.", mistake: "stopped-early", work: [`sin² ${num(deg, 4)}° = ${num(sin2)}`] },
          { value: 100 / n, why: "You gave every atom the same share. In a chain the wave is higher at some atoms than at others.", mistake: "grows-evenly", work: [`1 ÷ ${n} = ${num(1 / n)}`] },
          { value: (100 * Math.sin(((180 * s * j) / n) * RAD) ** 2 * 2) / n, why: `You divided the 180° by ${n}. The string has ${n + 1} steps, for it ends one step beyond the atoms.`, mistake: "atoms-for-steps", work: [`${j} × ${s} × 180° ÷ ${n} = ${num((180 * s * j) / n)}°`] },
          { value: (100 * Math.abs(Math.sin(deg * RAD))) / sum, why: "The height itself is no chance. Its square is.", mistake: "one-part-only", work: [`${num(Math.abs(Math.sin(deg * RAD)))} ÷ ${num(sum)} = ${num(Math.abs(Math.sin(deg * RAD)) / sum)}`] },
        ].filter((w) => w.value > 0.5),
        typed: { unit: "%", hint: "Draw the string with one step more than there are atoms. How high is it above this atom? Square that, and divide by the sum." },
        solution: [`The string has ${n + 1} steps and ${s === 1 ? "one loop" : `${COUNT[s]} loops`}, so ${s} × 180° ÷ ${n + 1} = ${num((180 * s) / (n + 1), 4)}° at each step.`, `Atom ${j} stands ${j === 1 ? "one step" : `${COUNT[j]} steps`} in: sin ${num(deg, 4)}° = ${num(Math.sin(deg * RAD))}.`, `Squared that is ${num(sin2)}.`, `All chances must add up to 1, so divide by ${num(sum)}: ${num(value / 100)}, or ${num(value)}%.`],
        sense: `If the electron were spread evenly, it would be ${num(100 / n)}%. ${value > 105 / n ? "Here the wave stands high." : value < 95 / n ? "Here the wave is low." : "Here it is about that."}`,
        proof: () => 100 * states(n, false)[s - 1].at[j - 1] ** 2,
      });
    }
    if (kind === "charge") {
      const [atoms, e] = r.pick([[3, 2], [3, 4], [5, 4], [5, 6], [5, 2], [4, 2], [4, 6], [6, 4]] as const), j = r.int(1, atoms), own = (s: number) => round((2 / (atoms + 1)) * round(Math.sin((180 * s * j * RAD) / (atoms + 1)), 12) ** 2, 12) * (((s * j) % (atoms + 1)) ? 1 : 0), value = Array.from({ length: e / 2 }, (_, i) => 2 * own(i + 1)).reduce((a, b) => a + b, 0), who = r.pick(["a dye", "a charged molecule", "a molecule on a surface"]);
      if (value < 0.05) return null;
      const parts = Array.from({ length: e / 2 }, (_, i) => own(i + 1));
      return asked(r, {
        question: `The chain in ${who} has ${COUNT[atoms]} atoms and holds ${COUNT[e]} loose electrons in its lowest levels. How many of them are at atom ${j} on average? (In level s the chance at atom j is 2/(N + 1) × sin² (s × j × 180° ÷ (N + 1)).)`,
        right: { value, why: `${capital(upTo(e / 2))} with two electrons${e === 2 ? "" : " each"}: ${parts.map((p) => `2 × ${num(p)}`).join(" + ")} = ${num(value)}.` },
        wrong: [
          { value: value / 2, why: "You counted one electron in each level. Two sit there, with opposite spins.", mistake: "one-per-level", work: [parts.length === 1 ? `1 × ${num(value / 2)}` : `${parts.map((p) => num(p)).join(" + ")} = ${num(value / 2)}`] },
          { value: e / atoms, why: "You shared the electrons evenly. When there is not one for each atom, the charge is uneven.", mistake: "grows-evenly", work: [`${e} ÷ ${atoms} = ${num(e / atoms)}`] },
          { value: e * parts[0], why: "You put all of them into the lowest level.", mistake: "all-at-bottom", work: [`${e} × ${num(parts[0])} = ${num(e * parts[0])}`] },
          { value: 2 * parts[parts.length - 1], why: "That is the highest level alone. The electrons below it are at this atom too.", mistake: "one-part-only", work: [`2 × ${num(parts[parts.length - 1])} = ${num(2 * parts[parts.length - 1])}`] },
          { value: 1, why: "That holds when there is one electron for each atom. Here there is not.", mistake: "one-part-only" },
        ].filter((w) => w.value > 0.01),
        typed: { unit: "electrons", hint: "Which levels are filled? Work out the chance at this atom for each of them, and count two electrons for each." },
        solution: [e === 2 ? "Two electrons, and level 1 has room for both." : `${capital(COUNT[e])} electrons fill ${upTo(e / 2)}, two in each.`, `Chance at atom ${j}: ${parts.map((p, i) => `level ${i + 1}: 2/${atoms + 1} × sin² ${num((180 * (i + 1) * j) / (atoms + 1), 4)}° = ${num(p)}`).join(", ")}.`, `Two electrons each: ${parts.map((p) => `2 × ${num(p)}`).join(" + ")} = ${num(value)}.`],
        sense: value < 0.97 ? `Uncharged atoms would have one each. So about ${num(1 - value, 2)} of an electron is missing here, and this atom is a bit positive. Chemists use this to guess where a molecule will be attacked.` : value > 1.03 ? `Uncharged atoms would have one each. So here is about ${num(value - 1, 2)} too much, and this atom is a bit negative. Chemists use this to guess where a molecule will be attacked.` : "That is one, as for an uncharged atom. So the charge of the molecule sits at the other atoms.",
        proof: () => { const all = states(atoms, false); let sum = 0; for (let i = 0; i < e; i++) sum += all[Math.floor(i / 2)].at[j - 1] ** 2; return sum; },
      });
    }
    const m = r.pick([4, 6, 8]), j = r.int(1, m - 1), at = (s: number, i: number) => Math.sqrt(2 / (m + 1)) * Math.sin((180 * s * i * RAD) / (m + 1)), products = Array.from({ length: m / 2 }, (_, i) => round(at(i + 1, j) * at(i + 1, j + 1), 12)).map((x) => (Math.abs(x) < 1e-9 ? 0 : x)), order = 2 * products.reduce((a, b) => a + b, 0), value = 2 * order * A;
    return asked(r, {
      question: `In a chain of ${COUNT[m]} carbons ${COUNT[m]} loose electrons fill the lowest ${COUNT[m / 2]} levels. The amplitudes at atoms ${j} and ${j + 1}, multiplied with each other, are ${products.map((p) => num(p)).join(", ")} in these levels. Each electron gains 2A times this product on the bond between the two. How much do all of them gain there? Take A = ${A} eV.`,
      right: { value, why: `Two electrons in each level: 2 × 2A × (${products.map((p, i) => (i ? `${p < 0 ? "−" : "+"} ${num(Math.abs(p))}` : num(p))).join(" ")}) = ${num(2 * order)}A = ${num(value)} eV.` },
      wrong: [
        { value: value / 2, why: "You counted one electron in each level. There are two.", mistake: "one-per-level", work: [`2A × ${num(order / 2)} = ${num(value / 2)} eV`] },
        ...(products.some((p) => p < 0) ? [{ value: 4 * A * products.reduce((a, b) => a + Math.abs(b), 0), why: "You added all products as if they were above zero. Where the wave changes its sign between the two atoms, it loosens the bond.", mistake: "lost-sign", work: [`with ${products.map((p) => num(Math.abs(p))).join(" + ")}`] }] : []),
        { value: 2 * order, why: `That is the number of links. Each is ${A} eV.`, mistake: "stopped-early" },
        { value: 2 * A, why: "That is what a separate double bond gains. Here the electrons are shared out over all bonds.", mistake: "tied-to-place", work: [`2 × ${A} = ${num(2 * A)} eV`] },
      ],
      typed: { unit: "eV", hint: "Add the products with their signs. Then two electrons for each level, and 2A for each product." },
      solution: ["A hop needs two atoms. So the gain sits on the bonds, and each electron brings 2A × left amplitude × right amplitude.", `Add the products of the filled levels with their signs: ${num(order / 2)}.`, `Two electrons in each level: 2 × 2A × ${num(order / 2)} = ${num(2 * order)}A.`, `${num(2 * order)} × ${A} = ${num(value)} eV.`],
      sense: `A full double bond would have 2A = ${num(2 * A)} eV, and a plain single one nothing. ${j % 2 ? "This bond is still much like a double one." : "So this bond lies about halfway between the two."}`,
      proof: () => { const all = states(m, false); let sum = 0; for (let i = 0; i < m; i++) { const { at: c } = all[Math.floor(i / 2)]; sum += 2 * A * c[j - 1] * c[j]; } return sum; },
    });
  },
};

/** The lowest energy of an electron in a box 1 nm long, in eV, from Planck's constant and its mass: one loop, wavelength 2 nm, momentum h/2 nm. */
const BOX = 0.376;
const inBox = (loops: number, long: number) => { const wave = ((2 * long) / loops) * 1e-9, p = PLANCK / wave; return (p * p) / (2 * ELECTRON) / CHARGE; };
const photonEnergy = (nm: number) => (PLANCK * 2.998e8) / (nm * 1e-9) / CHARGE;
/** What is left of white light when this color is taken away. */
const left = (nm: number) => (nm < 380 ? "clear, for our eyes do not miss ultraviolet" : nm < 440 ? "yellow" : nm < 490 ? "orange" : nm < 560 ? "red or purple" : nm < 590 ? "violet" : nm < 640 ? "blue-green" : nm < 750 ? "green" : "nearly clear, for our eyes do not miss infrared");

const box: Idea = {
  id: "box", name: "A molecule as a box",
  spot: "Electrons run freely in a box or along a molecule of a given length. You are asked for a level, or for the color of light that lifts an electron.",
  teach: [
    "Blow into a tube, and only certain tones sound, for the wave has to fit. An electron between two walls is under the same rule: one half wave, two, three, always a whole number n of loops. So the wavelength is 2L/n.",
    "Momentum is Planck's constant divided by the wavelength. Twice the loops, half the wavelength, twice the momentum. And the energy of motion goes as the momentum squared. So the levels are 1, 4, 9, 16, 25 times the lowest one. The steps between them are 3, 5, 7, 9. They grow.",
    "The length works the other way. In a box twice as long every wave is twice as long, the momenta are halved, and all energies are a quarter. For 1 nm the lowest level is 0.376 eV, for 2 nm only 0.094.",
    "To find the color of a dye, first seat the electrons, two to a level. With 8 electrons 4 levels are full. Light lifts one from level 4 to level 5, so it must bring 25 − 16 = 9 times the lowest energy. It does not bring the energy of level 5, for the electron already has that of level 4.",
  ],
  see: {
    demo: { plot: "well" },
    guess: "Go from state 1 to state 2 and to state 3. How many loops does the wave have, and what do you expect for the energy of state 3: three times the lowest, or more?",
    saw: "Each step adds one loop. The energies are 1, 4 and 9 times the lowest. So the step from 2 to 3 is five times the lowest energy, larger than the step before, which was three.",
  },
  plan: [
    "How many levels do the electrons fill? Half their number.",
    "Last filled level n, first free one n + 1.",
    "Step: ((n + 1)² − n²) times the lowest energy.",
    "The lowest energy goes as one over the length squared: 0.376 eV for 1 nm.",
    "Wavelength of the light: 1,240 ÷ eV, in nanometers.",
  ],
  say: {
    ask: "Two dyes are alike, only the chain of one is longer. Why does the longer one take in redder light?",
    points: ["The electrons run along the whole chain, like waves in a box", "In a longer box all the waves are longer and have less energy", "So the step from the last filled level to the next is smaller", "Red photons bring less energy than blue ones"],
    model: "The electrons move along the whole chain, like waves in a box. In a longer box each wave is longer, so its momentum and its energy are smaller, and the levels lie closer together. There are also more electrons, but the step from the last filled level to the next one still gets smaller. So a weaker photon is enough, and weaker photons are redder.",
  },
  step: "A chain as a box",
  before: { lesson: "waves-and-particles", what: "that the momentum is Planck's constant divided by the wavelength, and that only waves that fit are allowed" },
  make: (r, lvl): Made | null => {
    const thing = r.pick(["a dye molecule", "a row of metal atoms on a surface", "a long flat molecule", "a chain of carbon atoms"]);
    if (lvl === 1) {
      const kind = r.pick(["level", "level", "step", "long"] as const), one = r.pick([0.02, 0.03, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), n = r.int(2, 7);
      if (kind === "long") {
        const f = r.pick([2, 3, 4, 5]), longer = r.chance(0.6), base = r.pick(longer ? [0.4, 0.8, 1.2, 1.6, 2, 3.6] : [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), value = longer ? base / f / f : base * f * f;
        if (value > 6) return null;
        return asked(r, {
          question: `In ${thing} the lowest level of an electron lies ${base} eV above the bottom. How high does it lie in a box that is ${f} times ${longer ? "longer" : "shorter"}?`,
          right: { value, why: `The wave is ${f} times ${longer ? "longer" : "shorter"}, the momentum ${f} times ${longer ? "smaller" : "larger"}, and the energy ${f * f} times ${longer ? "smaller" : "larger"}: ${num(value)} eV.` },
          wrong: [
            { value: longer ? base / f : base * f, why: "You let the energy go evenly with the length. It goes with the square of the momentum.", mistake: "grows-evenly", work: [`${base} ${longer ? "÷" : "×"} ${f} = ${num(longer ? base / f : base * f)} eV`] },
            { value: longer ? base * f * f : base / f / f, why: `It went the wrong way. In a ${longer ? "longer" : "shorter"} box the wave is ${longer ? "longer, and long waves have little" : "shorter, and short waves have much"} energy.`, mistake: "upside-down", work: [`${base} ${longer ? "×" : "÷"} ${f * f} = ${num(longer ? base * f * f : base / f / f)} eV`] },
            { value: base, why: "The electron is the same, but its wave has to fit another box.", mistake: "tied-to-place" },
          ],
          typed: { unit: "eV", hint: "What happens to the wavelength, then to the momentum, then to its square?" },
          solution: [`The lowest wave is one loop, twice as long as the box. So it becomes ${f} times ${longer ? "longer" : "shorter"}, and the momentum ${f} times ${longer ? "smaller" : "larger"}.`, `The energy goes as the square: ${base} ${longer ? "÷" : "×"} ${f * f} = ${num(value)} eV.`],
          sense: longer ? "More room, less energy. This is why spreading out pays for electrons." : "Less room, more energy. This is why matter is hard to squeeze.",
          proof: () => { const L = Math.sqrt(inBox(1, 1) / base); return inBox(1, longer ? L * f : L / f); },
        });
      }
      const step = kind === "step", value = (step ? 2 * n + 1 : n * n) * one;
      return asked(r, {
        question: `The lowest level of an electron in ${thing} is ${num(one)} eV, and level n has n² times that. ${step ? `How much energy lifts it from level ${n} to level ${n + 1}?` : `How high is level ${n}?`}`,
        right: { value, why: step ? `(${n + 1}² − ${n}²) × ${num(one)} = ${2 * n + 1} × ${num(one)} = ${num(value)} eV.` : `${n}² × ${num(one)} = ${n * n} × ${num(one)} = ${num(value)} eV.` },
        wrong: step
          ? [
              { value: one, why: "You took all steps to be equal. They grow, for the levels go as the square.", mistake: "grows-evenly" },
              { value: (n + 1) ** 2 * one, why: `That is the height of level ${n + 1}. The electron already has the energy of level ${n}.`, mistake: "wrong-zero", work: [`${(n + 1) ** 2} × ${num(one)} = ${num((n + 1) ** 2 * one)} eV`] },
              { value: n * n * one, why: "That is what the electron has before the jump.", mistake: "stopped-early", work: [`${n * n} × ${num(one)} = ${num(n * n * one)} eV`] },
            ]
          : [
              { value: n * one, why: "You let it grow evenly with the number of loops. The momentum does that. The energy goes as its square.", mistake: "grows-evenly", work: [`${n} × ${num(one)} = ${num(n * one)} eV`] },
              { value: (2 * n - 1) * one, why: `That is only the last step, from level ${n - 1} to level ${n}.`, mistake: "stopped-early", work: [`${2 * n - 1} × ${num(one)} = ${num((2 * n - 1) * one)} eV`] },
              { value: one / n / n, why: "You divided. More loops mean shorter waves, and these have more energy.", mistake: "upside-down", work: [`${num(one)} ÷ ${n * n} = ${num(one / n / n)} eV`] },
            ],
        typed: { unit: "eV", hint: step ? "Work out both levels, then take the difference." : "How many times as large is the momentum with this many loops? And the energy?" },
        solution: step ? [`Level ${n} is at ${n * n} × ${num(one)} = ${num(n * n * one)} eV, level ${n + 1} at ${(n + 1) ** 2} × ${num(one)} = ${num((n + 1) ** 2 * one)} eV.`, `The difference is ${num(value)} eV.`] : [`${capital(COUNT[n])} loops make the wave ${n} times shorter and the momentum ${n} times larger.`, `The energy goes as its square: ${n * n} × ${num(one)} = ${num(value)} eV.`],
        sense: step ? `The step before it was smaller, ${2 * n - 1} times the lowest energy.` : `The level below it is at ${num((n - 1) ** 2 * one)} eV.`,
        proof: () => { const L = Math.sqrt(inBox(1, 1) / one); return step ? inBox(n + 1, L) - inBox(n, L) : inBox(n, L); },
      });
    }
    const e = 2 * r.int(2, lvl === 2 ? 6 : 7), n = e / 2;
    if (lvl === 2) {
      const one = r.pick([0.08, 0.1, 0.12, 0.15, 0.18, 0.2, 0.22, 0.25, 0.3, 0.35]), step = (2 * n + 1) * one, wave = r.chance(0.4), value = wave ? 1240 / step : step;
      if (step < 1 || step > 5) return null;
      return asked(r, {
        question: `${capital(COUNT[e] ?? String(e))} electrons share ${thing}. The lowest level is ${num(one)} eV, and level n has n² times that. ${wave ? "What is the longest wave of light that lifts an electron to a free level, in nanometers? (A photon has 1,240 ÷ nanometers, in eV.)" : "What energy of light lifts an electron from the last filled level to the next?"}`,
        right: { value, why: `${e} electrons fill ${n} levels. (${n + 1}² − ${n}²) × ${num(one)} = ${num(step)} eV${wave ? `, and 1,240 ÷ ${num(step)} = ${num(value)} nm` : ""}.` },
        wrong: [
          { value: wave ? 1240 / ((2 * e + 1) * one) : (2 * e + 1) * one, why: `You gave each electron a level of its own and went from ${e} to ${e + 1}. Two fit into each level.`, mistake: "one-per-level", work: [`(${e + 1}² − ${e}²) × ${num(one)} = ${num((2 * e + 1) * one)} eV`] },
          { value: wave ? 1240 / ((n + 1) ** 2 * one) : (n + 1) ** 2 * one, why: `That is the whole height of level ${n + 1}. The electron already has the energy of level ${n}.`, mistake: "wrong-zero", work: [`${(n + 1) ** 2} × ${num(one)} = ${num((n + 1) ** 2 * one)} eV`] },
          { value: wave ? 1240 / (3 * one) : 3 * one, why: "You lifted an electron from level 1 to level 2. Both seats in level 2 are taken.", mistake: "all-at-bottom", work: [`(2² − 1²) × ${num(one)} = ${num(3 * one)} eV`] },
          { value: wave ? 1240 / one : one, why: "You took all steps to be equal to the lowest energy. They grow with the number of the level.", mistake: "grows-evenly" },
        ],
        typed: { unit: wave ? "nm" : "eV", hint: `How many levels do ${e} electrons fill? From which level to which does the jump go?` },
        solution: [`Two electrons to a level: ${e} electrons fill ${upTo(n)}.`, `The next free one is level ${n + 1}. The step is (${(n + 1) ** 2} − ${n * n}) × ${num(one)} = ${2 * n + 1} × ${num(one)} = ${num(step)} eV.`, wave ? `1,240 ÷ ${num(step)} = ${num(value)} nm.` : `A photon has to bring just this: ${num(step)} eV.`],
        sense: `Visible light brings 1.7 to 3.2 eV. ${step > 3.2 ? "So this is ultraviolet, and the substance looks clear." : step < 1.7 ? "So this is infrared, and the eye does not notice it." : `So this lies in the visible, and what is left over looks ${left(1240 / step)}.`}`,
        proof: () => { const L = Math.sqrt(inBox(1, 1) / one), s = inBox(n + 1, L) - inBox(n, L); return wave ? (PLANCK * 2.998e8) / (s * CHARGE) / 1e-9 : s; },
      });
    }
    const kind = r.pick(["color", "color", "length", "grow"] as const), L = r.pick([0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2]), step = ((2 * n + 1) * BOX) / L ** 2, nm = 1240 / step;
    if (nm < 250 || nm > 900 || L < 0.1 * e + 0.2 || L > 0.2 * e + 0.4) return null;
    if (kind === "color") return asked(r, {
      question: `${capital(COUNT[e] ?? String(e))} loose electrons run freely along a chain molecule ${num(L)} nm long. In a box of 1 nm the lowest level of an electron is 0.376 eV. At which wavelength does the molecule take in light, in nanometers? (A photon has 1,240 ÷ nanometers, in eV.)`,
      right: { value: nm, why: `The lowest level is 0.376 ÷ ${num(L)}² = ${num(BOX / L ** 2)} eV. From level ${n} to ${n + 1} it is ${2 * n + 1} times that, ${num(step)} eV, and 1,240 ÷ ${num(step)} = ${num(nm)} nm.` },
      wrong: [
        { value: nm / L, why: "You divided by the length only once. The momentum goes with it, and the energy with its square.", mistake: "grows-evenly", work: [`0.376 ÷ ${num(L)} = ${num(BOX / L)} eV`] },
        { value: (1240 * L ** 2) / ((2 * e + 1) * BOX), why: "You gave each electron a level of its own.", mistake: "one-per-level", work: [`from level ${e} to ${e + 1}: ${2 * e + 1} times the lowest`] },
        { value: (1240 * L ** 2) / ((n + 1) ** 2 * BOX), why: `You used the whole height of level ${n + 1}. Only the step from level ${n} counts.`, mistake: "wrong-zero", work: [`${(n + 1) ** 2} × ${num(BOX / L ** 2)} = ${num(((n + 1) ** 2 * BOX) / L ** 2)} eV`] },
        { value: 1240 / ((2 * n + 1) * BOX * L * L), why: "It went the wrong way. A longer box has lower levels, so divide by the square of the length.", mistake: "upside-down", work: [`0.376 × ${num(L)}² = ${num(BOX * L * L)} eV`] },
      ],
      typed: { unit: "nm", hint: "First the lowest level for this length. Then the step from the last filled level to the next. Then the photon." },
      solution: [`Lowest level: 0.376 ÷ ${num(L)}² = ${num(BOX / L ** 2)} eV.`, `${e} electrons fill ${n} levels, so the jump goes from ${n} to ${n + 1}: ${(n + 1) ** 2} − ${n * n} = ${2 * n + 1}.`, `${2 * n + 1} × ${num(BOX / L ** 2)} = ${num(step)} eV.`, `1,240 ÷ ${num(step)} = ${num(nm)} nm.`],
      sense: `The molecule takes this away from white light, so it looks ${left(nm)}.`,
      proof: () => (PLANCK * 2.998e8) / ((inBox(n + 1, L) - inBox(n, L)) * CHARGE) / 1e-9,
    });
    if (kind === "length") {
      const seen = round(nm, 2), long = Math.sqrt(((2 * n + 1) * BOX * seen) / 1240);
      return asked(r, {
        question: `A dye takes in light of ${seen} nm. In its chain ${COUNT[e] ?? e} loose electrons run freely, as in a box, and all bonds are alike. How long is the box, in nanometers? (In a box of 1 nm the lowest level is 0.376 eV, and a photon has 1,240 ÷ nanometers, in eV.)`,
        right: { value: long, why: `The photon brings ${num(1240 / seen)} eV, and that is ${2 * n + 1} times the lowest level. So this one is ${num(1240 / seen / (2 * n + 1))} eV, and L² = 0.376 ÷ ${num(1240 / seen / (2 * n + 1))} = ${num(long * long)}.` },
        wrong: [
          { value: long * long, why: "That is the square of the length. The root is still missing.", mistake: "stopped-early", work: [`0.376 ÷ ${num(1240 / seen / (2 * n + 1))} = ${num(long * long)}`] },
          { value: Math.sqrt((BOX * seen) / 1240), why: `You took the photon for the lowest level itself. It is the step from level ${n} to level ${n + 1}.`, mistake: "wrong-zero", work: [`√(0.376 ÷ ${num(1240 / seen)}) = ${num(Math.sqrt((BOX * seen) / 1240))}`] },
          { value: Math.sqrt(((2 * e + 1) * BOX * seen) / 1240), why: "You gave each electron a level of its own.", mistake: "one-per-level", work: [`step ${2 * e + 1} times the lowest`] },
        ],
        typed: { unit: "nm", hint: "Go backward: photon, step, lowest level, length." },
        solution: [`The photon brings 1,240 ÷ ${seen} = ${num(1240 / seen)} eV.`, `${e} electrons fill ${n} levels, so this is the step from ${n} to ${n + 1}, ${2 * n + 1} times the lowest level.`, `The lowest level is ${num(1240 / seen)} ÷ ${2 * n + 1} = ${num(1240 / seen / (2 * n + 1), 4)} eV.`, `It goes as one over the length squared: L² = 0.376 ÷ ${num(1240 / seen / (2 * n + 1), 4)} = ${num(long * long)}, so L = ${num(long)} nm.`],
        sense: `Two carbons in a chain are about 0.14 nm apart. So this is a chain of about ${num(long / 0.14, 1)} atoms, and that is a usual dye.`,
        proof: () => solve((x) => inBox(n + 1, x) - inBox(n, x) - photonEnergy(seen), 0.2, 10),
      });
    }
    const add = 0.28, L2 = L + add, nm2 = (1240 * L2 ** 2) / ((2 * n + 3) * BOX);
    return asked(r, {
      question: `${capital(COUNT[e] ?? String(e))} loose electrons run freely along a dye molecule ${num(L)} nm long. A chemist builds in two more carbons. This makes the chain 0.28 nm longer and brings two more electrons. By how many nanometers does the light that it takes in move toward red? (In a box of 1 nm the lowest level is 0.376 eV, and a photon has 1,240 ÷ nanometers, in eV.)`,
      right: { value: nm2 - nm, why: `Before: ${2 * n + 1} × 0.376 ÷ ${num(L)}² = ${num(step)} eV, or ${num(nm)} nm. After: ${2 * n + 3} × 0.376 ÷ ${num(L2)}² = ${num(1240 / nm2)} eV, or ${num(nm2)} nm.` },
      wrong: [
        { value: (1240 * L2 ** 2) / ((2 * n + 1) * BOX) - nm, why: `The two new electrons are left out. They fill one more level, so the jump goes from level ${n + 1} to ${n + 2}.`, mistake: "one-part-only", work: [`${2 * n + 1} × 0.376 ÷ ${num(L2)}² = ${num(((2 * n + 1) * BOX) / L2 ** 2)} eV`] },
        { value: nm2, why: "That is the new wavelength. The question asks how far it has moved.", mistake: "wrong-zero" },
        { value: (nm * L2) / L - nm, why: "You let the wavelength grow evenly with the length.", mistake: "grows-evenly", work: [`${num(nm)} × ${num(L2)} ÷ ${num(L)} = ${num((nm * L2) / L)} nm`] },
        { value: 1240 / Math.abs(step - 1240 / nm2), why: "You turned the difference of the two energies into a wavelength. That would do only if the wavelength grew evenly with the energy. The rule holds for one photon.", mistake: "grows-evenly", work: [`${num(step, 5)} − ${num(1240 / nm2, 5)} = ${num(step - 1240 / nm2)} eV`, `1,240 ÷ ${num(step - 1240 / nm2)} = ${num(1240 / Math.abs(step - 1240 / nm2))} nm`] },
      ],
      typed: { unit: "nm", hint: "Work out the wavelength twice, before and after. Mind that there are two more electrons." },
      solution: [`Before: ${e} electrons fill ${n} levels, so the step is ${2 * n + 1} × 0.376 ÷ ${num(L)}² = ${num(step)} eV. That is ${num(nm)} nm.`, `After: the box is ${num(L2)} nm long and ${e + 2} electrons fill ${n + 1} levels.`, `The step is ${2 * n + 3} × 0.376 ÷ ${num(L2)}² = ${num(1240 / nm2)} eV. That is ${num(nm2)} nm.`, `So the light has moved by ${num(nm2)} − ${num(nm)} = ${num(nm2 - nm)} nm.`],
      sense: "In real dyes of this kind it is about 100 nm for each such piece. That fits quite well for so simple a picture.",
      proof: () => { const at = (loops: number, long: number) => (PLANCK * 2.998e8) / ((inBox(loops + 1, long) - inBox(loops, long)) * CHARGE) / 1e-9; return at(n + 1, L2) - at(n, L); },
    });
  },
};

const whyItWorks: Idea = {
  id: "why-it-works", name: "Why one may treat them one by one", concept: true,
  spot: "The question asks why strongly pushing particles move almost freely, what a filled shell does, or where the picture of single particles breaks down.",
  teach: [
    "Two electrons in empty space throw each other far off course. Put them into a metal with billions of others, and they glide past one another. How can more company make them freer? Think of a theater with every seat taken. Two people in the middle may push each other as hard as they like. Neither can go anywhere, so after the push both sit where they sat before.",
    "For electrons the seats are states. In a bump both must land in states that are free. Deep down none are, and the energy of a small bump does not lift them to the top. Only the few near the top can be moved at all. So most bumps do not happen, though the push is strong.",
    "And the steady part of the push is not forgotten. Every electron sees the average of all the others, like an even fog of charge. This shifts the levels. What is left out is only that they dodge each other.",
    "The same trick gives the shells of atoms and of nuclei. If a group of levels is just full and the next lies far above, the whole is calm: helium, neon, or a nucleus with 8 or 20 protons. And it fails where dodging is everything: in superconductors, where electrons pair up, and in some oxides, where each stays at home to keep away from the others.",
  ],
  see: {
    demo: { plot: "takeone" },
    guess: "In this picture an atom is calm when a group of levels is just full. Go through the elements 8, 9, 10 and 11 and read how hard it is to take one electron away. Where will the great jump be?",
    saw: "It climbs from 13.6 over 17.4 to 21.6 eV at neon, with 10 electrons, and drops to 5.1 at sodium. Ten electrons fill two groups to the last place. The eleventh sits alone in the next one. Go on to 18 and 19, and you see it again.",
  },
  plan: [
    "Ask which states are taken and which are free.",
    "Compare the energy that is offered with the way up to the first free state.",
    "Remember the fog: the average push of the others is already in the levels.",
    "Ask whether the particles have a reason to dodge or to pair up. Then the picture fails.",
  ],
  say: {
    ask: "Electrons push each other away strongly. Why does a copper wire behave as if they did not notice each other?",
    points: ["The average push of all the others is already in the levels", "To be thrown off course, both electrons need free states to land in", "Nearly all states around them are taken", "So most collisions cannot happen, however strong the push is"],
    model: "They do push, and strongly. But the average of that push is already part of the levels in which each one moves. What could still happen is that two of them bump and throw each other off course. For that both would have to land in free states, and in a metal nearly all states nearby are taken. So the exclusion principle forbids most bumps, and each electron runs on almost as if it were alone.",
  },
  step: "Why copper's electrons ignore the heat",
  before: { lesson: "identical-particles", what: "why two electrons cannot be in one state, and what bosons do instead" },
  make: fromCases({
    1: [
      (r) => {
        const metal = r.pick(["copper", "silver", "sodium", "gold"]);
        return {
          question: `In ${metal} there is one free electron for each atom, so they are packed closely and push on each other with several eV. Still each runs on almost as if it were alone. What is the main reason?`,
          right: ["A bump needs free states to land in, and there are hardly any", "The exclusion principle forbids most of the collisions that the push would like to bring about."],
          wrong: [["At this distance the push between them is too weak to matter", "Several eV is hundreds of times what heat gives. The push is there, but it has no free place to push them to.", "push-is-weak"], ["They are so fast that the push has no time to throw them off", "Fast charges push each other as well. In an empty tube two such electrons would throw each other off course.", "push-is-weak"]],
          solution: ["The push is strong, so weakness cannot be the reason.", "In a bump both electrons change their states. Both new states must be free.", "In a metal nearly all states up to the highest filled level are taken. So for most pairs there is no way to change, and the bump does not happen."],
          sense: "The average push of all the others is not lost. It is already part of the levels.",
          because: "Make room, and they do bump: the few electrons that are lifted above the crowd lose their energy to the others quickly.",
        };
      },
      (r) => {
        const [gas, n, next, m] = r.pick([["Neon", 10, "sodium", 11], ["Helium", 2, "lithium", 3], ["Argon", 18, "potassium", 19]] as const);
        return {
          question: `${gas} has ${n} electrons and hardly reacts with anything. ${capital(next)} has ${m}, only one more, and reacts fiercely. Why does one electron make such a difference?`,
          right: [`${n} electrons fill a group of levels, and the next must go far up`, `The electron number ${m} sits alone in the next group. There it is held weakly and is easily given away.`],
          wrong: [[`The nucleus of ${next} pulls less strongly`, `It has one proton more, so it pulls more strongly. But the last electron has to sit in a higher level.`, "one-part-only"], [`${gas} atoms are held together by a stronger push between the electrons`, "The push drives electrons apart and does not hold anything together. What counts is which levels are full.", "one-part-only"]],
          solution: ["Each electron moves in the field of the nucleus and the average of the others.", `The levels come in groups with wide gaps. With ${n} electrons a group is filled to the last place.`, `The next electron finds no place there. It goes to the next group, far above, and is held weakly.`],
          sense: gas === "Helium" ? "Measured: 24.6 eV to take an electron from helium, 5.4 from lithium." : gas === "Neon" ? "Measured: 21.6 eV to take an electron from neon, 5.1 from sodium." : "Measured: 15.8 eV to take an electron from argon, 4.3 from potassium.",
          because: `Take one electron away from ${next}, and the ion that is left has ${n} electrons. It is as calm as ${gas.toLowerCase()}, and a second electron is very hard to remove.`,
        };
      },
      (r) => {
        const places = r.pick([10, 100, 1000]), n = r.pick([5, 10, 20]), zeros = n * Math.log10(places);
        return {
          question: `Suppose each electron could be at only ${num(places)} places. How many amplitudes does it take to write down the state of ${n} electrons that all push on each other?`,
          right: [`A 1 with ${zeros} zeros`, `It is ${num(places)} multiplied by itself ${n} times. Each place of the first goes with each place of the second, and so on. There is one amplitude for every arrangement of all ${n}.`],
          wrong: [[`${num(n * places)}, which is ${n} × ${num(places)}`, "That would do if each electron had a state of its own. When they push on each other, the amplitude depends on where all of them are at once.", "grows-evenly"], [`${num(places)}, for the electrons are all alike`, "Alike they are, but they are not all at the same place. One needs an amplitude for each way in which they can be placed.", "one-part-only"]],
          solution: [`One electron: ${num(places)} places, so ${num(places)} amplitudes.`, `Two: for every place of the first there are ${num(places)} of the second, so ${num(places)} × ${num(places)}.`, `With ${n} electrons the ${num(places)} is multiplied by itself ${n} times. That is a 1 with ${zeros} zeros.`],
          sense: zeros > 15 ? "No computer can hold that. So one pretends that they move one by one, and then the first small number is enough." : "This can still be done by a computer. But each further electron multiplies the work again.",
          because: `Try it small: 2 electrons and 3 places give 3 × 3 = 9 arrangements, and not 3 + 3 = 6. You can write them all down.`,
        };
      },
      (r) => {
        const what = r.pick(["an atom of iron", "a molecule of a dye", "a block of aluminum"]);
        return {
          question: `To find the levels of ${what}, one lets each electron move alone. What does one do with the push of all the others?`,
          right: ["One puts in its average, like an even fog of charge", "The steady part of the push shifts the levels and is counted. Only the dodging of single electrons is left out."],
          wrong: [["One leaves it out, for it is small", "It is as large as the pull of the nucleus. Leave it out, and the levels come out quite wrong.", "push-is-weak"], ["One need not bother, for the pushes from all sides cancel", "In a big even block they nearly do, together with the charge of the nuclei. But around a nucleus they do not, and it is the average that tells how much is left.", "one-part-only"]],
          solution: ["All the others together are too many to follow one by one.", "But their average charge is a smooth cloud, and a cloud pushes in a way that one can calculate.", "So each electron gets the field of the nuclei and of the cloud. Then it is a problem for one particle."],
          sense: "What is lost is that two electrons keep out of each other's way at each moment. A cloud pushes, but it does not dodge.",
          because: "In sodium the last electron feels mostly the pull of one charge and not of eleven. The other ten hide the rest, and this shows only if their average is put in.",
        };
      },
    ],
    2: [
      (r) => {
        const [metal, deep] = r.pick([["copper", 7], ["silver", 5.5], ["gold", 5.5], ["aluminum", 11.7]] as const);
        return {
          question: `Little balls in a box all take up heat. The free electrons of ${metal} take up less than two percent of what as many balls would. Their levels are filled up to ${deep} eV. Why do they take so little?`,
          right: ["Only those near the top find a free state within reach", `Heat at room temperature offers about 0.025 eV. Deep down the next free state is up to ${deep} eV away.`],
          wrong: [["Electrons are so light that they cannot hold much heat", "In a gas light particles take up just as much heat as heavy ones, each the same share.", "all-take-part"], ["They are tied to their atoms and do not move about", "Then the metal would not conduct. They run through it freely, but they cannot change their energy.", "tied-to-place"]],
          solution: [`The levels are filled up to ${deep} eV. Heat comes in portions of about 0.025 eV.`, "An electron deep down that took such a portion would land in a state that is taken. That is forbidden.", `Only those within about 0.025 eV of the top can take it. That is a thin layer, less than one part in a hundred.`],
          sense: `0.025 ÷ ${deep} = ${num(0.025 / deep, 2)}. So a share below two percent is just what one expects.`,
          because: "Warm the metal more, and the layer that can take part gets thicker. The electrons then do take up more, in step with the temperature, and this is measured.",
        };
      },
      (r) => {
        const n = r.pick([2, 8, 20, 28, 50, 82]), who = r.pick(["protons", "neutrons"]);
        return {
          question: `Nuclei with ${n} ${who} are found to be extra stable, though protons and neutrons are packed tightly and pull on each other with huge forces. What does one conclude?`,
          right: [`Each runs on its own orbit, and ${n} just fill a group`, "It is the same picture as for the electrons of an atom, with levels in groups and gaps between them."],
          wrong: [["The forces between them must be small after all", "They are the strongest forces there are. But in a nucleus nearly all states nearby are taken, so the particles hardly throw each other off course.", "push-is-weak"], [`${n} balls can be stacked into an especially tight pile`, "Then the best numbers would be those of piles of balls, and they are different ones. Stable numbers come from filled levels.", "tied-to-place"]],
          solution: ["Special numbers mean that something is just full.", "Let each particle move alone, in the average pull of all the others. Its levels come in groups.", `Fill them two by two, and take into account how the spin points along the orbit. One of the groups is full at ${n}.`],
          sense: "It works for the same reason as in a metal: to bump, both need free states to go to.",
          because: `Take one more particle than ${n}, and it is held noticeably less tightly than those before. In atoms the same happens to the electron after a full shell.`,
        };
      },
      (r) => {
        const [name, odd] = r.pick([["oxygen-17, with 8 protons and 9 neutrons", "neutron"], ["fluorine-17, with 9 protons and 8 neutrons", "proton"], ["calcium-41, with 20 protons and 21 neutrons", "neutron"], ["scandium-41, with 21 protons and 20 neutrons", "proton"]] as const);
        return {
          question: `Take a nucleus of ${name}. Which particles decide how much the whole nucleus spins?`,
          right: [`Mostly the single last ${odd}`, "All others sit in pairs that turn opposite ways, so their turning cancels."],
          wrong: [[`All of them equally, so with ${name.includes("17") ? 17 : 41} particles it spins very strongly`, "Particles of one kind fill their states in pairs that turn opposite ways. Pairs bring nothing.", "all-take-part"], ["None, for the turning always cancels in a nucleus", `It cancels in pairs. Here one ${odd} has no partner.`, "one-part-only"]],
          solution: ["Protons fill their levels two by two, and neutrons fill theirs.", "The two of a pair turn opposite ways, so together they have no spin.", `Here the number of ${odd}s is odd. One is left over, and its orbit and spin settle the spin of the whole.`],
          sense: "Nuclei with even numbers of both kinds have no spin at all in their lowest state. That is measured without exception.",
          because: `Add one more ${odd}, so that it finds a partner. Then the spin of the nucleus in its lowest state is zero, or the new one would have to sit elsewhere.`,
        };
      },
      (r) => {
        const what = r.pick(["Two magnons", "Two photons", "Two atoms of helium-4"]);
        return {
          question: `${what} are exchanged, and nothing about the state has changed, not even a sign. What follows for filling a level?`,
          right: ["Any number of them can be in the same state", "The two ways to put them there add up. Nothing cancels, so nothing is forbidden."],
          wrong: [["At most two, as always in quantum mechanics", "That is the rule for electrons. There the two ways are subtracted, and for equal states nothing is left.", "picture-is-law"], ["Only one, for two things cannot be in the same place", "A state is no box that is full with one thing in it. For particles of this kind company is even welcome.", "picture-is-law"]],
          solution: ["If a swap changes no sign, the amplitudes of the two ways are added.", "For two in the same state both ways have the same arrow, so the sum is twice as large, and not zero.", "Such particles are bosons. They fill the lowest state with as many as you like."],
          sense: "Electrons are the other kind. There a swap brings a minus, and that is where the seats in the levels come from.",
          because: "The light of a laser is a huge number of photons in one state. If only two were allowed, there could be no such light.",
        };
      },
      (r) => {
        const [thing, other] = r.pick([["the heat that it gives off", "the light that it takes in"], ["the light that it takes in", "the heat that it gives off"]] as const);
        return {
          question: `From ${thing} one finds the link A of the electrons in benzene. With this A one works out ${other}, and it is off by a factor of about three. What is the best reading of that?`,
          right: ["The pattern is right, but the push between electrons was left out", "Moving one electron up changes how all the others push. The single number A cannot hold both."],
          wrong: [["The electrons do not run around the ring after all", "All six bonds are equally long, and rings with 6 electrons are the calm ones. The picture of waves on the ring explains that well.", "picture-is-law"], ["The measurement must be wrong, for the levels follow from quantum mechanics", "The levels follow from quantum mechanics together with an assumption: that each electron moves alone. That one is only a good guess.", "picture-is-law"]],
          solution: ["The formula for the ring rests on an assumption: each electron moves by itself.", "The heat depends on all electrons in their lowest levels. The light lifts one of them, and then the push between them counts in another way.", "So one takes one value of A for heats and another for light, and compares similar molecules."],
          sense: "0.79 eV from the heat and 2.45 from the light. It pays to know how far a picture can be trusted.",
          because: "Compare a whole family of rings and chains with the value fitted to light. The order of their colors comes out right, so the picture is not wrong, only incomplete.",
        };
      },
    ],
    3: [
      (r) => {
        const oxide = r.pick(["nickel oxide", "an oxide of copper with nothing added", "an oxide of vanadium when it is cold"]);
        return {
          question: `By counting electrons, a band in ${oxide} should be only partly filled, so it should be a metal. It is an insulator. What went wrong?`,
          right: ["The electrons avoid each other, so each stays on its atom", "To hop, an electron would have to sit on an atom that already has one, and the push makes that too costly."],
          wrong: [["Its free states lie too far up for heat to reach them", "In a partly filled band they begin right above the highest electron. It is not the way up that stops them, but the other electrons.", "one-part-only"], ["Nothing, for a partly filled band never conducts well", "In copper and sodium it conducts splendidly. The free states are right above the highest electrons.", "picture-is-law"]],
          solution: ["The picture of single electrons lets each one hop without asking who is there.", "Here the bands are narrow, so hopping gains little. But two electrons on one atom push hard.", "So each stays at home and keeps away from the others. There are free states, but nobody can use them."],
          sense: "Add or remove a few electrons, and some of these oxides turn into metals, and even into superconductors.",
          because: "Squeeze such a crystal hard enough, so that hopping gets easier, and many of them do become metals. The number of electrons has not changed.",
        };
      },
      (r) => {
        const metal = r.pick(["lead", "aluminum", "tin", "mercury"]);
        return {
          question: `When ${metal} is made very cold, its electrical resistance vanishes completely. Can the picture of electrons that move one by one explain this?`,
          right: ["No, here electrons go in pairs, and the pairs move in one common state", "This is something that they do together. It cannot be put together from single electrons that ignore each other."],
          wrong: [["Yes, each electron runs without any bump, for all states are taken", "The few at the top still find free states, and faults in the crystal still throw them off course. That leaves some resistance.", "picture-is-law"], ["Yes, for in the cold the push between the electrons vanishes", "The push between charges does not depend on temperature. It is a faint attraction, passed on by the crystal, that wins here.", "push-is-weak"]],
          solution: ["Single electrons near the top are thrown off course by faults and by shaking atoms. In the cold the shaking stops, but the faults remain.", "So single electrons would leave a small resistance. Measured, there is none at all.", "In such a metal electrons join in pairs. Pairs behave like bosons, and all of them share one state. To stop one, you would have to stop them all."],
          sense: "A current in a ring of such a metal has been watched for years, and it did not get weaker.",
          because: "The vanishing comes suddenly, at one sharp temperature. Something that each electron did for itself would come on slowly.",
        };
      },
      (r) => {
        const [groups, magic] = r.pick([[[2, 6, 12], 20], [[2, 6], 8]] as const);
        return {
          question: `A spring in three directions has groups of levels with room for 2, 6, 12 and 20 particles of one kind. After ${groups.join(" + ")} = ${magic} a group is full. The next special number would be ${magic + (magic === 8 ? 12 : 20)}. ${magic === 20 ? "But real nuclei show 28. What is missing in the picture?" : "And real nuclei do show 20. What does this tell?"}`,
          right: magic === 20 ? ["That a particle lies lower when its spin points along its orbit", "Eight places of the next group sink so far that they stand alone. So 20 + 8 = 28."] : ["That up to there the spin hardly matters for the groups", `The levels for single particles already give 2, 8 and 20. Only beyond that the spin shifts whole places from one group to another.`],
          wrong: magic === 20
            ? [["That the particles push on each other too strongly for any picture of single ones", "The picture still works. It only lacked a piece of the energy that each particle has by itself.", "picture-is-law"], ["Nothing, for 28 is only a wrong count", "It has been seen in many ways, and 50 and 82 as well. The first guess has to be mended, not the measurement.", "picture-is-law"]]
            : [["That the picture is exact and must hold for all nuclei", "The next number would be 40, and real nuclei show 28 and 50. The first three numbers were right, and still something was missing.", "picture-is-law"], ["That nuclei are held together by springs", "No spring is there. The average pull of all the others only acts much like one near the middle.", "picture-is-law"]],
          solution: magic === 20
            ? ["The simple spring gives 2, 8, 20 and 40.", "Now add that spin and orbit feel each other. Particles whose spin points along the orbit sink, most of all in orbits with much angular momentum.", "In the group of 20 these are 8 places. They come to stand alone below the others: 20 + 8 = 28."]
            : ["Share out 0, 1 and 2 portions over three directions: 1, 3 and 6 ways, each with two places. That makes 2, 6 and 12.", "Added up: 2, 8, 20. Nature shows just these.", "Higher up the shift from the spin gets as large as the gaps, and then the simple numbers fail."],
          sense: "Maria Goeppert Mayer and Hans Jensen found this in 1949. A picture that is nearly right shows by its misses what is still missing.",
          because: magic === 20 ? "Look at a nucleus with one particle more than 20. Its excited states show directly that spin along the orbit and spin against it differ by several million eV." : "Count with cubes: the portions along x, y and z are three whole numbers. With a sum of 2 there are six such triples, and twice six is 12.",
        };
      },
      (r) => {
        const deep = r.pick([5, 6, 7, 8]), up = r.pick([0.1, 0.5, 1]);
        return {
          question: `In a metal the levels are filled up to ${deep} eV. An extra electron is shot in, ${up} eV above the top. Can it bump into the others more easily than they bump into each other?`,
          right: [`Yes, for with its energy others can reach free states`, `It can lift electrons from up to ${up} eV below the top to places above it. Those in the crowd have nothing to give.`],
          wrong: [["No, the exclusion principle forbids every bump in a metal", "It forbids only those that end in states that are taken. With energy to spare, there are free ones to end in.", "all-take-part"], ["No, for it is only one more among billions", "It is one more, but it sits above the crowd. It is the energy it can give away that opens the free states to others.", "all-take-part"]],
          solution: ["In a bump the one gives energy and the other takes it. Both must end in free states, so above the top.", `The extra one has ${up} eV to give. So it can reach only electrons that are at most ${up} eV below the top, and lift them over it.`, `That is a thin layer of the ${deep} eV. Still it is much more than for an electron right at the top, which can give nothing at all.`],
          sense: "The closer to the top, the longer an electron lives undisturbed. That is why the picture of single electrons is best just there, where it is needed most.",
          because: `Think of the last case: with ${up} eV shrinking to zero, giver and taker would both have to end right at the top. There is hardly any room for that, and the bumps die out.`,
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), many = r.pick(["half of all spins", "a third of all spins", "nearly half of all spins"]);
        return {
          question: `For a row of magnetic atoms with two turned spins the energies of the two ripples add almost exactly. ${who} uses the same rule with ${many} turned over. Is that all right?`,
          right: ["No, for now each has others close by at nearly every moment", "The rule holds because they hardly ever meet. With so many they meet all the time, and side by side they cost less."],
          wrong: [["Yes, a sum is right for any number of them", "It is right for things that do not notice each other. Two flips cannot sit on one atom, and side by side they pull on each other.", "picture-is-law"], ["Yes, for the ripples are waves, and waves go through each other", "Sound and light nearly do. But here the equation changes when two flips sit side by side, so these waves do disturb each other.", "picture-is-law"]],
          solution: ["Far apart, each flip has two unlike neighbors of its own, and the energies add.", "Side by side there are only two unlike pairs in all, not four. And they cannot be at the same atom. So close together the rule is wrong.", "With two flips in a long row that is rare. With so many it is the usual case."],
          sense: "For a single row Hans Bethe found the exact answer in 1931, meetings and all. It is a good deal more work.",
          because: "Take the extreme: with every spin turned over, all neighbors agree again, and the energy is zero. Adding up ripple after ripple would never give that.",
        };
      },
    ],
  }),
};

export const coach: LessonCoach = {
  lesson: "independent-particles", mistakes, ideas: [trading, spinWave, fillLevels, ring, chain, box, whyItWorks],
  questions: {
    // In a long row of up spins, one is turned over. What happens to it?
    "1sydt9q": {
      idea: "trading", level: 1, options: [{ mistake: "stays-put" }, { mistake: "one-part-only" }, null],
      solution: ["Look at the turned spin and its neighbor: down-up. They are unlike, so they can trade, and it becomes up-down.", "Now the odd spin sits one place farther on. There it can trade again, forward or back.", "At each trade one spin goes down and the other goes up. So the number of turned spins stays one.", "The state therefore leaks to both sides, just as an electron does in a row of atoms. It travels as a wave."],
      sense: "It is the same equation as for the electron in a crystal, only with 2A in place of E₀.",
    },
    // A spin wave is 10 atoms long, so kb = 36°. What is 2A (1 − cos 36°) in units of A?
    "632osc": {
      idea: "spin-wave", level: 1,
      typed: [
        { value: 1.618, why: "You multiplied by the cosine alone. First take it away from 1.", mistake: "one-part-only", work: ["2 × 0.809 = 1.618"] },
        { value: 3.618, why: "The sign in front of the cosine was lost. When neighbors agree, the energy must get smaller.", mistake: "lost-sign", work: ["2 × (1 + 0.809) = 3.618"] },
        { value: 0.191, why: "The 2 in front is missing. The turned spin has a neighbor on each side.", mistake: "one-part-only", work: ["1 − 0.809 = 0.191"] },
        { value: 2, why: "That is a turned spin that is held at one atom. Spread out as a ripple it is cheaper, for each spin differs only a little from the next.", mistake: "stopped-early" },
      ],
      solution: ["In 10 atoms the arrow makes one full turn, so 36° at each step.", "The cosine of 36° is 0.809. So much do neighbors agree.", "1 − 0.809 = 0.191.", "2A × 0.191 = 0.382 A."],
      sense: "A turned spin that is held at one atom costs 2A. The ripple is about five times cheaper, because each spin differs only a little from the next.",
    },
    // Two turned spins sit on neighboring atoms in a row of up spins. How much energy does that cost?
    "11obn71": {
      idea: "trading", level: 1, options: [{ mistake: "flips-apart" }, null, { mistake: "one-part-only" }],
      solution: ["The cost belongs to pairs of neighbors that differ: A for each.", "Write the row down: up, down, down, up. Go along it.", "Up-down differs. Down-down is alike. Down-up differs.", "That makes two unlike pairs, so 2A."],
      sense: "It costs as much as a single turned spin. So two flips save 2A when they come together, and that is why they pull on each other.",
    },
    // One electron could have the energies 1, 2, 4 or 7 eV. You put in five electrons. What is their lowest total energy?
    "7jzkfk": {
      idea: "fill-levels", level: 1,
      typed: [
        { value: 5, why: "You put all five into the lowest level. It has room for two.", mistake: "all-at-bottom", work: ["5 × 1 = 5"] },
        { value: 14, why: "You put one electron into each level. Then there would not even be a level for the fifth. Each holds two, with opposite spins.", mistake: "one-per-level", work: ["1 + 2 + 4 + 7 = 14"] },
        { value: 7, why: "You added each level once. But the first two hold two electrons each, and every electron brings its own energy.", mistake: "one-part-only", work: ["1 + 2 + 4 = 7"] },
        { value: 4, why: "That is the energy of the fifth electron alone.", mistake: "stopped-early" },
      ],
      solution: ["Each level has two seats, one for spin up and one for spin down.", "Fill from below: two at 1 eV, two at 2 eV, and the fifth goes to 4 eV.", "Add one energy for each electron: 1 + 1 + 2 + 2 + 4 = 10 eV."],
      sense: "If all could sit at the bottom, it would be 5 eV. The other 5 eV are the price of the exclusion principle.",
    },
    // Hydrogen added to benzene gives off 152 kilojoules per mole less heat. That should be 2A. How big is A?
    tqar37: {
      idea: "ring", level: 2,
      typed: [
        { value: 1.575, why: "That is 2A, for one molecule. Take half.", mistake: "stopped-early", work: ["152 ÷ 96.5 = 1.575"] },
        { value: 76, why: "This is A in kilojoules per mole. Divide by 96.5 to get eV for each molecule.", mistake: "units-mixed", work: ["152 ÷ 2 = 76"] },
        { value: 0.197, why: "You took the missing heat for all 8A that the electrons gain. Three double bonds gain 6A of that anyway.", mistake: "wrong-zero", work: ["1.575 ÷ 8 = 0.197"] },
        { value: 0.2625, why: "You shared it among the six electrons. The difference between the two pictures is 2A.", mistake: "one-part-only", work: ["1.575 ÷ 6 = 0.2625"] },
      ],
      solution: ["Both benzene and the three double bonds end up as the same substance. So whichever gives off less heat began lower, by just the missing heat.", "Six electrons on the ring lie at 6E₀ − 8A, three double bonds at 6E₀ − 6A. The difference is 2A.", "For one molecule 152 kilojoules per mole are 152 ÷ 96.5 = 1.575 eV.", "So A = 1.575 ÷ 2 = 0.79 eV."],
      sense: "A bond between two carbons is worth a few eV. So a link of somewhat less than one eV is a sensible size.",
    },
    // A ring of four carbons with four such electrons. How much lower is it than two separate double bonds?
    "11084p8": {
      idea: "ring", level: 2, options: [{ mistake: "picture-is-law" }, { mistake: "wrong-zero" }, null],
      solution: ["Fill the levels: two electrons at E₀ − 2A, and the other two at E₀.", "Together 2(E₀ − 2A) + 2E₀ = 4E₀ − 4A.", "Two separate double bonds: 2 × (2E₀ − 2A) = 4E₀ − 4A.", "Both are equal. So the ring gains nothing."],
      sense: "The good numbers are 2, 6 and 10. With 4 the highest pair of levels is only half full, and such a ring is not calm.",
    },
    // A ring of three carbons. With how many electrons does this ring gain the most?
    ck8ns8: {
      idea: "ring", level: 3, options: [null, { mistake: "one-part-only" }, { mistake: "one-part-only" }],
      solution: ["One level lies at E₀ − 2A, two lie at E₀ + A.", "Two electrons fit into the lowest one. Together they gain 4A.", "A third one has to go to E₀ + A. That is above where it began, so it costs A, and only 3A are left. A fourth costs another A.", "So the most is gained with two, one fewer than there are atoms."],
      sense: "Then the ring has one plus charge too many. It has been made, and it lasts.",
    },
    // In a dye 8 electrons share a box 1.3 nm long. What energy of light lifts an electron from the last filled level to the next?
    "13fv3ag": {
      idea: "box", level: 2,
      typed: [
        { value: 5.5625, why: "That is the whole height of level 5. The electron already has the energy of level 4, so the light only brings the difference.", mistake: "wrong-zero", work: ["25 × 0.2225 = 5.56 eV"] },
        { value: 3.78, why: "You gave each of the 8 electrons a level of its own and went from 8 to 9. Two fit into each level.", mistake: "one-per-level", work: ["(81 − 64) × 0.2225 = 3.78 eV"] },
        { value: 0.6675, why: "You lifted an electron from level 1 to level 2. There both seats are taken.", mistake: "all-at-bottom", work: ["(4 − 1) × 0.2225 = 0.67 eV"] },
        { value: 0.2225, why: "You took every step to be as large as the lowest energy. The levels go as the square, so the steps grow.", mistake: "grows-evenly" },
      ],
      solution: ["Two electrons to a level: 8 electrons fill the levels 1 to 4.", "The next free one is level 5.", "Level 4 has 4² = 16 times the lowest energy, level 5 has 5² = 25 times.", "The step is 25 − 16 = 9 times the lowest: 9 × 0.2225 = 2.0 eV."],
      sense: "Visible light has 1.7 to 3.2 eV. So this substance has a color, as one expects of a dye.",
    },
    // A chain molecule is made longer. How does the light it absorbs change?
    "1xy0ygj": {
      idea: "chain", level: 1, options: [null, { mistake: "upside-down" }, { mistake: "tied-to-place" }],
      solution: ["The loose electrons run along the whole chain. Their waves are like those of a string held at both ends.", "In a longer chain there are more levels between the same two limits, so they lie closer together.", "The step from the last filled level to the first free one gets smaller, and a weaker photon is enough.", "Weaker photons have longer waves: toward red."],
      sense: "Short chains take in only ultraviolet and look clear. The 22 carbons of the dye in carrots take in blue.",
    },
    // Electrons in a metal push on each other strongly. Why can each still move almost as if it were alone?
    "147iig4": {
      idea: "why-it-works", level: 1, options: [{ mistake: "push-is-weak" }, null, { mistake: "push-is-weak" }],
      solution: ["The push is strong, several eV between neighbors. So we need another reason.", "If two electrons bump, both change their states. Both new states have to be free, for no two electrons can be in one state.", "Nearly all states up to the highest level are taken. So most bumps have nowhere to end, and they do not happen.", "What is left of the push is its average, and that is already in the levels."],
      sense: "It is one of the surprises of quantum mechanics: the fuller it is, the less they disturb each other.",
    },
  },
};
