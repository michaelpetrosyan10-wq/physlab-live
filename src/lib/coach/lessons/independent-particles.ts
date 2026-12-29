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
    thinking: "Things settle at the lowest place they can reach. Water does it, and so does a ball. So if one electron sits in the lowest level, you'd expect all the others to join it.",
    why: [
      "Then the third electron of lithium would sit deep down with the first two, and it would be hard to pull off. But it comes off for only 5.4 eV, while helium holds on to its electrons with 24.6. The third one had to go higher up.",
      "Water can always find room next to other water. But two electrons with equal spins can't be in the same state at all, so for most of them the lowest place they can reach is a higher one.",
    ],
    fix: "Fill the levels from the bottom, two at a time, until every electron has a place. Only then add up the energies.",
    always: "Two to a level, from the bottom, until everybody has a seat.",
  },
  {
    id: "one-per-level", habit: "part", name: "Gave each level a single seat",
    thinking: "You remembered that no two electrons can be in the same state, and that's the most important part. But then you treated a level as if it were one state.",
    why: [
      "Helium shows that there are two seats. Both of its electrons are in the lowest level, and it takes 24.6 eV to pull off either one. In lithium the third electron comes off for 5.4 eV, so that's the first one that had to go higher.",
      "An electron has a spin, up or down. Spin up in this level and spin down in this level are two different states, even though they have the same energy.",
    ],
    fix: "Count states, not levels. Each level has room for one electron with spin up and one with spin down.",
    always: "Every level has two seats, one for each spin.",
  },
  {
    id: "stays-put", habit: "picture", name: "Thought it stays where it is",
    thinking: "One spin was flipped, and nothing is pushing on it. If you leave a coin on a table, it stays where you put it, so why shouldn't the flip?",
    why: [
      "A flip isn't an object that lies somewhere. It's a disagreement between neighbors, and two neighbors that disagree can trade: up-down becomes down-up, and back again. After one trade the odd spin is one atom farther along.",
      "It's the ammonia molecule again. If you start the nitrogen on one side, it doesn't stay there, because the other side is just as good and there's a way across.",
    ],
    fix: "Ask which other arrangements are just as good and only one trade away. The state leaks into all of them.",
    always: "Where two neighbors disagree, they can trade.",
  },
  {
    id: "flips-apart", habit: "adding", name: "Added as if they were apart",
    thinking: "One flip costs 2A, so several flips should cost 2A each. That's right as long as they're far apart, and it's the big trick of the whole lesson.",
    why: [
      "Think of gardens with open land around them. In a row, one garden needs a fence on its left and one on its right. Two gardens side by side don't need a fence between them if the neighbors get along, so together they need two fences and not four.",
      "In the row of spins, the cost comes from neighbors that disagree and not from the flips themselves. Two flips side by side agree, so there's nothing to pay between them.",
    ],
    fix: "Don't count the flips. Go along the row and count the places where an up stands next to a down.",
    always: "Count the neighbors that disagree, not the flips.",
  },
  {
    id: "wrong-zero", habit: "names", name: "Counted from the wrong line",
    thinking: "The energy you found means something. But here you can count from several lines, such as a single electron at E₀, a separate double bond or the bottom level, and it's easy to pick a different one than the question did.",
    why: [
      "A cabin is 2,000 m above the sea and 500 m above the village. Both numbers are right, and which one you need depends on where you start walking.",
      "The six electrons of benzene are 8A lower than six single ones. But three separate double bonds would already save 6A, so what's special about the ring is only the difference, 2A.",
    ],
    fix: "Write down both energies in full, including their E₀, and subtract one from the other.",
    always: "Name the two things you're comparing before you subtract.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One piece stood out, and you worked with that. What goes with it is easy to miss: the neighbor on the other side, a second state in the same level, a factor of 2, or another way that's shorter.",
    why: [
      "In a row, every atom has a neighbor on the left and one on the right. If you leave one of them out, you've described the end of the row and not the middle.",
      "A trade has two halves as well. When one spin goes from up to down, its partner goes from down to up, and that's why the number of flips never changes.",
    ],
    fix: "Make a sketch with the atom and all its neighbors, all the levels with their seats, and all the ways up. Then point at each piece once.",
    always: "Look for the partner: the other neighbor, the other seat, the other way.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "If one thing doubles, the other should double too, and everybody should get an equal share. That works for prices and for distances at a steady speed, so it's the natural thing to try first.",
    why: [
      "In a box, the second level is four times as high as the first, not twice. Two loops mean half the wavelength, so twice the momentum, and the energy goes as the square of that.",
      "Ripples do the same thing. Make a long one twice as long and it costs about a quarter. You can see it in the graph of the lesson, which gives 0.382 for 10 atoms and 0.098 for 20.",
    ],
    fix: "Find the power before you scale anything. The energy of a wave goes as the square of the number of loops, or as one over the wavelength squared.",
    always: "Twice the loops means four times the energy.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a sign",
    thinking: "You had the right size, but a sign went the wrong way. That happens easily here, because the link comes with a minus and the cosine turns negative beyond 90°.",
    why: [
      "A picture tells you which way it has to go. If the amplitudes of neighbors point the same way, hopping lowers the energy and the level is below E₀. If they point opposite ways, it's above.",
      "You can test this on two atoms. The sum of the two states is the low one, E₀ − A, and the difference is the high one, E₀ + A. Any formula has to give you that back.",
    ],
    fix: "Before you calculate, decide whether the answer has to be above or below E₀. Compare at the end.",
    always: "Neighbors alike: below E₀. Neighbors opposite: above.",
  },
  {
    id: "atoms-for-steps", habit: "sums", name: "Counted atoms instead of steps",
    thinking: "There are N atoms, so N is the number that comes to mind. In a ring it's even the right one, because a ring has as many steps as atoms.",
    why: [
      "Think of a clothesline with four pegs on it. The line is tied to two posts, one step before the first peg and one step after the last. So it's five steps long, not four.",
      "Test it on two atoms. If you use N = 2, the first wave turns by 90° at each step, and sharing would save nothing. With N + 1 = 3 it's 60°, and the level comes out at E₀ − A, as it should.",
    ],
    fix: "Draw the chain and add an empty place at each end. Then count the steps from one empty place to the other.",
    always: "A chain of N atoms is a string of N + 1 steps.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned it around",
    thinking: "You had the right quantities and knew they belong together. But one of them went in the wrong way around, so you divided where you should multiply, or something got larger that should get smaller.",
    why: [
      "Try an extreme case. In a very long box the levels are so close that they run together, and in a tiny one they're far apart. So longer has to mean less energy.",
      "A guitar string tells you the same thing. Press it down in the middle, and the shorter string gives a higher note.",
    ],
    fix: "Say it in words first: longer means less energy, and less energy means redder light. Then see if your formula does that.",
    always: "A longer string has a lower tone, and a longer molecule absorbs redder light.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true, and you need it along the way. Since it took some work, it feels like the end, but the question asks for one more step.",
    why: [
      "The energy of a level isn't the energy of all the electrons yet, and neither one is the energy of the light. That's the step between two levels.",
      "There's a quick check. Say out loud what your number is, such as “This is the energy of the highest electron.” Then read the last sentence of the question. If the two don't match, there's a step left.",
    ],
    fix: "Give your number a name and a unit, and compare it with the last sentence of the question.",
    always: "Say what your number is, then read the last sentence again.",
  },
  {
    id: "units-mixed", habit: "units", name: "Lost a unit on the way",
    thinking: "You used the numbers just as they stand in the question. But some of them are per molecule and some per mole, and some are in eV and some in thousandths of an eV.",
    why: [
      "One eV per molecule is 96.5 kilojoules per mole, so mixing them up makes a big difference. A link of 150 eV would be ten times what holds the electron in hydrogen.",
      "It helps to know the usual sizes. The levels of outer electrons are a few eV apart, and ripples in magnets cost thousandths of an eV. If your number is far from that, check the units.",
    ],
    fix: "Start by turning everything into the unit of the answer. Only then calculate.",
    always: "First line: everything in the unit of the answer.",
  },
  {
    id: "push-is-weak", habit: "cause", name: "Thought they hardly push",
    thinking: "If each electron moves as if it were alone, the natural explanation is that the others are far away or that their push is weak. In thin air, that really is why the molecules mostly ignore each other.",
    why: [
      "Copper has one free electron for each atom, so the next one is only a quarter of a nanometer away. At that distance they push with several eV, hundreds of times what heat offers.",
      "So the push is there, but there's no room. To throw each other off course, both electrons would need free states to land in, and nearly all of them are taken. And the average push of all the others is already included in the levels.",
    ],
    fix: "Don't ask how hard they push. Ask whether both of them would find a free state after the collision.",
    always: "The push is strong, but there's no free seat to be pushed into.",
  },
  {
    id: "tied-to-place", habit: "viewpoint", name: "Tied each electron to its atom",
    thinking: "Things usually sit somewhere. An electron comes with its atom, and in a drawing each bond is a line between two atoms. So it seems that every electron belongs to one place, and that only this place matters.",
    why: [
      "If benzene really had three double bonds that stayed put, it would have three short sides and three long ones. X-rays find six equal ones.",
      "A single double bond absorbs only light far in the ultraviolet. Put eleven of them in a row, as in a carrot, and the molecule absorbs blue light. The atoms are the same kind as before, so the electrons must feel the whole chain.",
    ],
    fix: "Ask how far an electron can hop. If it can get from atom to atom, its wave covers the whole ring or chain.",
    always: "These electrons belong to the whole molecule.",
  },
  {
    id: "all-take-part", habit: "everyday", name: "Treated them all alike",
    thinking: "All the particles are identical, so you'd think that what's true for one is true for all: each takes its share, each can collide, or none can. That's how a gas works, and the electrons in a metal move around a lot like a gas.",
    why: [
      "Picture a full theater where you may only move to a free seat. The people in the last rows can shift a little, because it's empty behind them. In the middle, nobody can move at all.",
      "In copper the seats are filled up to 7 eV, and heat offers 0.025. So only electrons very near the top can accept it. When you measure it, they take up less than two percent of the heat that a gas of little balls would.",
    ],
    fix: "Compare the energy that's offered with the distance to the first free state. Only electrons that close to the top can take it.",
    always: "Only the ones near the top have somewhere to go.",
  },
  {
    id: "picture-is-law", habit: "limits", name: "Took a good guess for a law",
    thinking: "This picture or rule has worked again and again, for electrons in molecules and in metals. So it feels like it should hold everywhere and exactly, or else be completely wrong.",
    why: [
      "In benzene, heat gives a link of 0.79 eV and light gives 2.45. One number can't do both, so something was left out, mostly the way the electrons push on each other.",
      "Some oxides have a half-full band and should conduct like copper. But they're insulators, because each electron keeps out of the way of all the others, and the picture knows nothing about that.",
    ],
    fix: "Use it for a first estimate and for the pattern of the levels. Then ask where it's been tested, and whether the particles pair up or avoid each other.",
    always: "It's a very good first guess, so ask where it's been tested.",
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
  ["a single spin", [[0, 0]]], ["two spins side by side", [[0, 0], [1, 0]]], ["three spins in a straight line", [[0, 0], [1, 0], [2, 0]]], ["three spins that form a corner", [[0, 0], [1, 0], [0, 1]]],
  ["a block of 2 × 2 spins", [[0, 0], [1, 0], [0, 1], [1, 1]]], ["two spins that touch only at a corner", [[0, 0], [1, 1]]], ["a block of 2 × 3 spins", [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]]],
] as const;
/** Counts the unlike pairs in a grid of atoms by going through all neighbors. */
const borders = (down: readonly (readonly number[])[], deep: boolean) => {
  const set = new Set(down.map(([x, y]) => `${x},${y},0`));
  let count = 0;
  for (let x = -2; x < 6; x++) for (let y = -2; y < 6; y++) for (let z = -2; z < 3; z++) for (const [a, b, c] of deep ? [[1, 0, 0], [0, 1, 0], [0, 0, 1]] : [[1, 0, 0], [0, 1, 0]]) if (set.has(`${x},${y},${z}`) !== set.has(`${x + a},${y + b},${z + c}`)) count++;
  return count;
};

const trading: Idea = {
  id: "trading", name: "Flipped spins: what they cost and how they move",
  spot: "You get a row or a block of spins with some of them flipped, and you're asked for the energy or for what happens to a flip.",
  teach: [
    "Lay a row of coins on a table, all heads up, and turn some of them over. Now charge a fee, but not for each coin you turned. Charge it for each place where heads is next to tails. One turned coin makes two such places, so it costs two fees. Two turned coins side by side also make only two, while two that are apart make four. That's all there is to the energy of our magnet: A for each pair of neighbors that disagree.",
    "Now let the coins move by themselves, with one rule: two neighbors may trade places. If they're alike, nothing changes. If they're different, the tail moves over by one. So a single tail doesn't stay where it is, but the number of tails never changes.",
    "In quantum mechanics the flip doesn't hop at certain moments. The state leaks into its neighbors bit by bit, and the amplitudes add. The link is −A, with the same A as the fee. It has to be the same, or the energy of a magnet would change when you tilt it.",
    "For a pair, that gives 0 when both are alike. Up-down plus down-up has A − A = 0, because it belongs to the same family as up-up. Up-down minus down-up has A + A = 2A. For a longer row there's one equation for each atom: E C = (its fee) × C − A × (the amplitudes next door).",
  ],
  see: {
    demo: { plot: "hopspread" },
    guess: "This graph shows an electron that's let go at one atom, and a flip obeys the same equation. Set the time to 0.5 and then to 1. How much of it is still at the start?",
    saw: "At 0.5 there's 59 percent left, and at 1 only 5 percent. The rest has leaked away to both sides, and it's now typically 1.4 atoms from the start. All the chances together still make 100 percent, because there's one flip the whole time.",
  },
  plan: [
    "Draw the spins and go through all pairs of neighbors.",
    "Count the pairs that disagree. Each one costs A.",
    "Ask which pairs can trade. Only the ones that disagree can, and the number of flips stays the same.",
    "For a definite energy, each atom gives E C = its own cost × C − A × (the amplitudes next door).",
  ],
  say: {
    ask: "Why do two flips side by side cost no more than a single one?",
    points: ["The cost belongs to pairs of neighbors that disagree", "A single flip disagrees with two neighbors", "Two flips side by side agree, so there's nothing to pay between them", "Only the two ends are left"],
    model: "The magnet doesn't charge you for a flip as such. It charges for each place where an up is next to a down. A single flip has a place like that on either side, so that's two. If two flips are side by side, they agree with each other, and again only the two outer ends disagree. So the price is the same, 2A.",
  },
  step: "One flip and its neighbors",
  before: { lesson: "hamiltonian", what: "two states with a link A, and what you get when you add or subtract them" },
  make: (r, level): Made | null => {
    const A = r.pick(TRADES);
    if (level === 1) {
      if (r.chance(0.2)) {
        const n = r.pick([100, 500, 1000, 5000]), at = r.int(20, n - 20), other = r.chance(0.5);
        return {
          question: `In a row of ${num(n)} atoms all the spins are up. Then the spin at atom ${num(at)} is flipped, and nobody touches the row after that. ${other ? "How many spins are down a while later?" : "Where is the flip a while later?"}`,
          right: { text: other ? "Still exactly one" : "Spread over many atoms, with some chance at each", value: "spread", why: other ? "A trade moves the flip over by one atom, and it never flips another spin." : "It can trade with both neighbors, they can trade with theirs, and so on. So the state leaks away to both sides." },
          wrong: other
            ? [{ text: "More and more, as each one flips the next", value: "many", why: "When a neighbor goes down, the first one goes up again. Every trade has these two halves.", mistake: "one-part-only" }, { text: "None, because its neighbors turn it back up", value: "none", why: "It can go back up, but only by trading with a neighbor, and then that neighbor is down. So there's always one spin down, just not always the same one.", mistake: "one-part-only" }]
            : [{ text: `Still at atom ${num(at)}, because nothing pushes it`, value: "stay", why: "Nothing has to push it. Having the flip next door costs just as much, and there's a link to that state.", mistake: "stays-put" }, { text: "Everywhere, because by then all the spins have flipped", value: "many", why: "Trading never changes how many spins are down. There was one, and there's still one.", mistake: "one-part-only" }],
          solution: ["The flipped spin and its neighbor disagree, so they can trade: down-up becomes up-down.", "After the trade there's still one spin down, only one atom farther along.", other ? "So the number never changes, and it's one at any time." : "This can go on in both directions, so after a while there's an amplitude at many atoms."],
          sense: "It's just like an electron hopping along a crystal, except that no electron moves.",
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
        question: `Part of a long row of spins looks like this: ${row.map((s) => (s ? "↑" : "↓")).join(" ")}. It goes on with ↑ on both sides. Each pair of neighbors that disagree costs A = ${A} ${MEV}. What does this arrangement cost, compared with all spins up?`,
        right: { value: E, why: `There are ${cost} places where an up is next to a down: ${cost} × ${A} = ${E}.` },
        wrong: [
          { value: 2 * A * down, why: `You took 2A for each of the ${down} flips. But flips that are side by side agree, so there's nothing to pay between them.`, mistake: "flips-apart", work: [`${down} × 2 × ${A} = ${2 * A * down}`] },
          { value: A * down, why: "You gave each flip only one neighbor that disagrees. Go along the row and count the places instead, on the left and on the right.", mistake: "one-part-only", work: [`${down} × ${A} = ${A * down}`] },
          { value: E / 2, why: "You counted only one end of each group. There's another pair that disagrees where the group stops.", mistake: "one-part-only", work: [`${cost / 2} × ${A} = ${E / 2}`] },
        ],
        typed: { unit: MEV, hint: "Go along the row and make a mark wherever an up is next to a down." },
        solution: ["The cost belongs to pairs of neighbors that disagree, not to the flips themselves.", `As you go along the row, the direction changes at ${cost} places.`, `Each one costs ${A}, so that's ${cost} × ${A} = ${E} ${MEV}.`],
        sense: "The number of these places has to be even, because the row starts and ends with up.",
        proof: () => { let sum = 0; for (let i = 0; i <= row.length; i++) sum += A * Math.abs((row[i - 1] ?? 1) - (row[i] ?? 1)); return sum; },
      });
    }
    if (level === 2) {
      const [shape, places] = r.pick(SHAPES), deep = r.chance(0.5), near = deep ? 6 : 4, count = borders(places, deep), m = places.length, inside = (near * m - count) / 2;
      return asked(r, {
        question: `In a ${deep ? "block of a magnet the atoms form a cubic pattern, so each one has 6 nearest neighbors" : "thin magnet the atoms form a flat square pattern, so each one has 4 nearest neighbors"}. All the spins are up. Then ${shape} ${/^(a|one) /.test(shape) ? "is" : "are"} flipped${deep && m > 1 ? (m === 2 ? ", both in one layer" : ", all in one layer") : ""}. Each pair of neighbors that disagree costs ${A} ${MEV}. What does this cost, in ${MEV}?`,
        right: { value: count * A, why: `${m === 1 ? "It disagrees" : "Together they disagree"} with ${count} neighbors: ${count} × ${A} = ${count * A}.` },
        wrong: [
          { value: near * m * A, why: `You took all ${near} neighbors of each. But in ${inside === 1 ? "one pair" : `${inside} pairs`} both spins are flipped, so they agree.`, mistake: "flips-apart", work: [`${m} × ${near} × ${A} = ${near * m * A}`] },
          { value: 2 * A, why: "That's for a single row. Here there are neighbors in the other directions too.", mistake: "one-part-only", work: [`2 × ${A} = ${2 * A}`] },
          { value: (near * m - inside) * A, why: `${inside === 1 ? "The pair" : "Each pair"} of flipped neighbors was counted from both sides, so you have to take it away twice, once for each spin.`, mistake: "one-part-only", work: [`${near * m} − ${inside} = ${near * m - inside}`] },
          ...(deep ? [{ value: 4 * m * A, why: "You counted the 4 neighbors in the layer. There's also one above and one below.", mistake: "one-part-only", work: [`${m} × 4 × ${A} = ${4 * m * A}`] }] : []),
          { value: near * A, why: "That's the price of a single flipped spin.", mistake: "one-part-only", work: [`${near} × ${A} = ${near * A}`] },
        ],
        typed: { unit: MEV, hint: "Draw it. Which neighbors of the flipped spins are still up?" },
        solution: [`Each flipped spin has ${near} neighbors, so there are ${m} × ${near} = ${near * m} pairs to look at.`, inside ? `${inside === 1 ? "One pair is" : `${inside} pairs are`} inside the group. Both spins there are flipped, so they agree. Since you counted from both sides, that's ${2 * inside} of the ${near * m}.` : m === 1 ? "All of its neighbors are still up." : "The two aren't nearest neighbors of each other, so nothing is saved.", `${inside ? `${near * m} − ${2 * inside} = ` : ""}${count} pairs disagree, and ${count} × ${A} = ${count * A}.`],
        sense: "The cost depends on the border of the group and not on the number of spins inside. That's why flips like to stay together.",
        proof: () => borders(places, deep) * A,
      });
    }
    const kind = r.pick(["pattern", "pattern", "swap", "dot"] as const);
    if (kind === "pattern") {
      const [amps, units] = r.pick(PATTERNS), n = amps.length, turn = r.sign(), shown = amps.map((x) => num(x * turn)), E = units * A, ends = amps[0] * turn, next = amps[1] * turn, inA = (x: number) => (x === 1 ? "A" : `${num(x)}A`);
      return asked(r, {
        question: `In a short row of ${n} atoms one spin is flipped. In a certain state of definite energy, the amplitudes to find the flip at atom 1, 2 and so on are proportional to ${shown.join(", ")}. Each pair that disagrees costs A and the link for a trade is −A, with A = ${A} ${MEV}. How far above all spins up is the energy of this state?`,
        right: { value: E, why: `Atom 1 has only one neighbor, so E × (${num(ends)}) = A × (${num(ends)}) − A × (${num(next)}). That gives E = ${inA(units)} = ${E}.` },
        wrong: [
          { value: (units + 1) * A, why: "You gave the first atom two neighbors that disagree. It's at the end of the row, so it has only one.", mistake: "one-part-only", work: [`2A − A × (${num(next)}) ÷ (${num(ends)}) = ${inA(units + 1)}`] },
          { value: (1 + next / ends) * A, why: "You put the link in with a plus. It's −A, so an amplitude next door with the same sign lowers the energy.", mistake: "lost-sign", work: [`A + A × (${num(next)}) ÷ (${num(ends)}) = ${inA(1 + next / ends)}`] },
          { value: 2 * A, why: "That's what a flip costs when it's held at one atom in the middle of a row. Here the trading changes the energy as well.", mistake: "one-part-only" },
          { value: A, why: "That's what it costs to hold the flip at the end of the row. The trading is missing.", mistake: "one-part-only" },
          { value: 4 * A, why: "You counted two flips, 2A for each. But only one spin is flipped, and the list gives its amplitude at each atom.", mistake: "flips-apart" },
        ].filter((w) => w.value > 0),
        typed: { unit: MEV, hint: "Write down the equation for the first atom only: E C = its own cost × C − A × the amplitude next door." },
        solution: [`One equation is enough, because all the atoms have to give the same E. Take atom 1. It has one neighbor, so having the flip there costs A.`, `E × (${num(ends)}) = A × (${num(ends)}) − A × (${num(next)})`, `Divide by the amplitude ${num(ends)}: E = A × (1 − (${num(next)}) ÷ (${num(ends)})) = ${inA(units)}.`, `${num(units)} × ${A} = ${E} ${MEV}.${n > 2 ? ` ${next === 0 ? `At atom 2 the amplitudes on both sides are opposite, so they cancel, and the 0 there stays 0.` : `Atom 2 has two neighbors and agrees: 2A × (${num(next)}) − A × (${num(ends)}) − A × (${num((amps[2] ?? 0) * turn)}) is ${inA(units)} × (${num(next)}).`}` : ""}`],
        sense: "The more often the sign changes along the row, the higher the energy. If all the amplitudes were the same it would be zero, because then all the spins have just tilted together.",
        proof: () => { let [bends, all] = [0, 0]; for (let i = 0; i < n; i++) { all += amps[i] ** 2; if (i) bends += (amps[i] - amps[i - 1]) ** 2; } return (A * bends) / all; },
      });
    }
    if (kind === "swap") {
      const link = r.pick([0.1, 0.2, 0.25, 0.5, 1, 2, 4, 5, 10, 20]), h = 4.136, t = h / (4 * link), who = r.pick(PEOPLE);
      return asked(r, {
        question: `${who} holds two electrons in two tiny boxes on a chip. If the spins disagree, that costs A, and the link for a trade is −A, with A = ${num(link)} ${link === 1 ? "millionth" : "millionths"} of an eV. The pair starts out as up-down. After what time is it certain to be down-up? (Planck's constant h is 4.136 × 10⁻¹⁵ eV s. Give nanoseconds.)`,
        right: { value: t, why: `Up-down is a mixture of two states with the energies 0 and 2A. Their arrows have to get out of step by half a turn, which takes h/(2 × 2A) = ${num(t)} ns.` },
        wrong: [
          { value: 2 * t, why: "That's a full round, when the pair is up-down again. It's down-up halfway through. (You also get this number for half a round if you take A as the difference between the two states. It's 2A.)", mistake: "one-part-only", work: [`h ÷ (2 × ${num(link)}) = ${num(2 * t)} ns`] },
          { value: 4 * t, why: "You took a full round, and A as the difference between the two states. Half a round is enough, and one state is A below the middle while the other is A above, so they differ by 2A.", mistake: "one-part-only", work: [`h ÷ ${num(link)} = ${num(4 * t)} ns`] },
          { value: 1 / t, why: "You turned it around. The stronger the link, the shorter the time.", mistake: "upside-down", work: [`4 × ${num(link)} ÷ 4.136 = ${num(1 / t)}`] },
        ],
        typed: { unit: "ns", hint: "Which two states of the pair have a definite energy, and how far apart are they? Then ask how long it takes until one arrow is half a turn ahead." },
        solution: ["The states of definite energy are up-down plus down-up, with A − A = 0, and up-down minus down-up, with A + A = 2A.", "Up-down is an equal mixture of both. Their arrows turn at different rates, and each makes E/h turns per second.", `When one arrow is half a turn ahead, the plus has become a minus, and the pair is down-up. The energies differ by 2A = ${num(2 * link)} ${2 * link === 1 ? "millionth" : "millionths"} of an eV.`, `Half a turn takes h ÷ (2 × 2A) = 4.136 × 10⁻¹⁵ ÷ (4 × ${num(link)} × 10⁻⁶) s = ${num(t)} ns.`],
        sense: "It's the ammonia molecule once more, this time with spins. Some quantum computers use exactly this kind of trade as one of their steps.",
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
      question: `${n} atoms with one spin each form a ring, so there are ${n} pairs of neighbors. A pair costs ½ A (1 − σ·σ), with A = ${A} ${MEV}. On average, σ·σ is found to be ${num(s)} for a pair. (It's 1 for parallel spins and −3 for up-down minus down-up.) What is the energy of the whole ring, in ${MEV}?`,
      right: { value: n * one, why: `One pair costs ½ × ${A} × (1 − ${s < 0 ? `(${num(s)})` : num(s)}) = ${num(one)}, and ${n} pairs cost ${num(n * one)}.` },
      wrong: [
        { value: one, why: `That's a single pair. The ring has ${n} of them.`, mistake: "stopped-early", work: [`½ × ${A} × ${num(1 - s)} = ${num(one)}`] },
        { value: 2 * n * one, why: "The ½ is missing. We need it because σ·σ goes from 1 all the way down to −3, a range of 4, while the energy only goes from 0 to 2A.", mistake: "one-part-only", work: [`${n} × ${A} × ${num(1 - s)} = ${num(2 * n * one)}`] },
        { value: 0.5 * A * (1 + s) * n, why: "The minus in front of σ·σ got lost. Parallel spins, with σ·σ = 1, have to cost nothing.", mistake: "lost-sign", work: [`½ × ${A} × (1 + ${s < 0 ? `(${num(s)})` : num(s)}) × ${n} = ${num(0.5 * A * (1 + s) * n)}`] },
        { value: (n * one) / 2, why: `You made ${n / 2} pairs out of ${n} atoms. But each atom belongs to two pairs, one with each neighbor.`, mistake: "one-part-only", work: [`${n / 2} × ${num(one)} = ${num((n * one) / 2)}`] },
      ].filter((w) => w.value > 0),
      typed: { unit: MEV, hint: "Do one pair first, and watch the two minus signs. Then take all the pairs of the ring." },
      solution: [`One pair costs ½ A (1 − σ·σ) = ½ × ${A} × ${num(1 - s)} = ${num(one)}.`, `In a ring every atom has a neighbor on each side, so there are as many pairs as atoms, ${n}.`, `${n} × ${num(one)} = ${num(n * one)} ${MEV}.`],
      sense: `The least it could be is 0, with all spins parallel. ${s > 0 ? "Here neighbors still agree more often than not." : s === 0 ? "At 0, neighbors know nothing about each other." : "Here neighbors disagree more than they agree. All the pairs at once can never reach −3, because a spin can't be paired up as up-down minus down-up with both its neighbors."}`,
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
  spot: "A flip runs along the row as a wave. You get a wavelength, an angle kb or an energy, or the question is about warm magnets.",
  teach: [
    "Think of a long row of people who all face the same way. If everybody turns by the same amount, nothing changes between neighbors, so for our magnet that's free. Now let the direction change slowly along the row, a little more with each person. Between any two neighbors the difference is tiny, so it costs almost nothing. The faster the direction changes, the more it costs.",
    "Now the numbers. Having the flip at one atom costs 2A. Each of the two neighbors contributes −A times how much its arrow agrees, which is the cosine of the angle between the arrows. So E = 2A − 2A cos kb = 2A (1 − cos kb).",
    "Three cases are worth remembering. If all the arrows agree, kb = 0 and the energy is 0. With a quarter turn per atom, the neighbors neither help nor hurt, and it's 2A. With half a turn per atom, neighbors are opposite, and it's 4A.",
    "For long waves the cosine is nearly 1 − (kb)²/2, so E ≈ A (kb)². Twice the wavelength costs a quarter of the energy, and that's just how a free particle behaves. So the ripple acts as if it had a mass, ħ²/(2A b²), even though there's no object with that mass running along the row.",
  ],
  see: {
    demo: { plot: "spinripple" },
    guess: "With A = 1, a ripple 10 atoms long costs 0.382. Set the wavelength to 20. Will it cost half as much, or a quarter? And how does that compare with a flip that's held at one atom?",
    saw: "At 20 atoms it's 0.098, about a quarter. A flip held at one atom costs 2, twenty times as much. The other curve is a free particle, and for long waves, near the middle, the two agree.",
  },
  plan: [
    "Turn the wavelength into an angle per atom: 360° divided by the number of atoms in a wave.",
    "E = 2A (1 − cos of that angle).",
    "Check it with the three cases: 0° gives 0, 90° gives 2A, 180° gives 4A.",
    "For long waves, E ≈ A × (angle in radians)², so twice the length means a quarter of the energy.",
    "If there are several ripples, add their energies.",
  ],
  say: {
    ask: "Why does a magnet get a bit weaker as soon as you warm it, even though its spins like to be parallel?",
    points: ["Flipping one spin at one place is expensive", "But a flip can be spread out as a long wave", "A wave like that costs almost nothing, because neighbors differ only a little", "So even a little heat makes many of them, and each one takes away one spin's worth"],
    model: "Flipping a single spin at one place costs a lot, because it then disagrees with all its neighbors. But the flip can be spread out over the whole row as a long wave. Then each spin differs only a tiny bit from the next, and that costs almost nothing. So even a little heat makes many of these waves. Each one takes away one flipped spin's worth of magnetism, and the magnet gets weaker.",
  },
  step: "A ripple of spin",
  before: { lesson: "crystal-electrons", what: "the same wave for an electron in a row of atoms, E₀ − 2A cos kb" },
  make: (r, level): Made | null => {
    const A = r.pick(TRADES), where = r.pick(MAGNETS);
    if (level === 1) {
      const deg = r.pick([20, 24, 30, 36, 40, 45, 60, 72, 100, 120, 135, 150]), cos = cosine(deg, 4), E = 2 * A * (1 - cos), c = num(cos, 4);
      return asked(r, {
        question: `A flip runs through ${where} as a wave. Its arrow turns by ${deg}° from one atom to the next. The energy is 2A (1 − cos kb), with A = ${A} ${MEV} and cos ${deg}° = ${c}. How large is that?`,
        right: { value: E, why: `2 × ${A} × (1 − ${cos < 0 ? `(${c})` : c}) = ${2 * A} × ${num(1 - cos, 4)} = ${num(E)}.` },
        wrong: [
          { value: 2 * A * cos, why: "You multiplied by the cosine alone. Then a ripple in which all the arrows agree would cost the most, but it has to cost nothing.", mistake: "one-part-only", work: [`2 × ${A} × ${cos < 0 ? `(${c})` : c} = ${num(2 * A * cos)}`] },
          { value: 2 * A * (1 + cos), why: "The minus in front of the cosine got lost. When the arrows agree, the energy has to get smaller.", mistake: "lost-sign", work: [`2 × ${A} × (1 + ${cos < 0 ? `(${c})` : c}) = ${num(2 * A * (1 + cos))}`] },
          { value: E / 2, why: "The 2 is missing. There's a neighbor on each side.", mistake: "one-part-only", work: [`${A} × ${num(1 - cos, 4)} = ${num(E / 2)}`] },
          { value: 2 * A, why: "That's what a flip costs when it's held at one atom.", mistake: "stopped-early" },
        ],
        typed: { unit: MEV, hint: "Find 1 minus the cosine first, then multiply by 2A." },
        solution: [`1 − cos ${deg}° = 1 − ${cos < 0 ? `(${c})` : c} = ${num(1 - cos, 4)}.`, `2A is ${2 * A}, so E = ${2 * A} × ${num(1 - cos, 4)} = ${num(E)} ${MEV}.`],
        sense: deg < 90 ? `The arrows of neighbors mostly agree, so it's less than the ${2 * A} of a flip held at one atom.` : `The arrows of neighbors are more opposite than alike, so it's more than the ${2 * A} of a flip held at one atom.`,
        proof: () => A * ripple(deg),
      });
    }
    if (level === 2) {
      const n = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40]), deg = 360 / n, cos = cosine(deg), one = 2 * (1 - cos), kind = r.pick(["energy", "energy", "cheaper", "find"] as const);
      if (kind === "cheaper") {
        if (n < 8) return null;
        const value = 2 / one;
        return asked(r, {
          question: `In ${where}, one spin is flipped. Held at a single atom, the flip costs 2A. How many times cheaper is it when it's spread out as a wave that's ${n} atoms long? (cos ${num(deg)}° = ${num(cos, 5)}.)`,
          right: { value, why: `The wave costs 2A (1 − cos ${num(deg)}°) = ${num(one, 4)} A, and 2 ÷ ${num(one, 4)} = ${num(value)}.` },
          wrong: [
            { value: n, why: "You let the price fall evenly with the length. For long waves it falls with the square.", mistake: "grows-evenly", work: [`${n} atoms, ${n} times cheaper`] },
            { value: one, why: "That's what the wave costs, in units of A. The question compares it with the 2A of the flip that's held at one atom.", mistake: "stopped-early", work: [`2 × ${num(1 - cos, 4)} = ${num(one)}`] },
            { value: value / 2, why: "You compared it with A. A flip held at one atom disagrees with two neighbors and costs 2A.", mistake: "one-part-only", work: [`1 ÷ ${num(one, 4)} = ${num(value / 2)}`] },
          ],
          typed: { unit: "times", hint: "How far does the arrow turn from atom to atom? What does the wave cost then?" },
          solution: [`One full turn in ${n} atoms is 360° ÷ ${n} = ${num(deg)}° per atom.`, `The wave costs 2A (1 − ${num(cos, 5)}) = ${num(one, 4)} A.`, `Held at one atom, the flip costs 2A. So the wave is 2 ÷ ${num(one, 4)} = ${num(value)} times cheaper.`],
          sense: "That's why a magnet hardly ever has a spin flipped at one single place, but plenty of long ripples.",
          proof: () => 2 / ripple(deg),
        });
      }
      if (kind === "find") {
        if (n < 3 || n > 12) return null;
        const E = round(A * one, 4);
        return asked(r, {
          question: `A ripple in ${where} has the energy ${num(E)} ${MEV}. There, A is ${A} ${MEV}, and E = 2A (1 − cos kb). How many atoms long is one wave?`,
          right: { value: n, why: `cos kb = 1 − ${num(E)} ÷ ${2 * A} = ${num(cos)}, so kb = ${num(deg)}°, and 360 ÷ ${num(deg)} = ${n}.` },
          wrong: [
            { value: n / 2, why: "You took half a turn for a whole wave. After half a turn the arrow points the other way, so the wave is only half over.", mistake: "stopped-early", work: [`180 ÷ ${num(deg)} = ${num(n / 2)}`] },
            { value: 2 * n, why: "You counted two full turns. One wave is one full turn of the arrow, 360°.", mistake: "one-part-only", work: [`720 ÷ ${num(deg)} = ${2 * n}`] },
            { value: E / A < 1.99 ? 360 / (Math.acos(1 - E / A) / RAD) : 2 * n, why: "The 2 in front got left out, so the cosine came out wrong.", mistake: "one-part-only", work: [`1 − ${num(E)} ÷ ${A} = ${num(1 - E / A)}`] },
          ],
          typed: { unit: "atoms", hint: "Solve for the cosine, then find the angle. How many of those steps make a full turn?" },
          solution: [`E ÷ (2A) = ${num(E)} ÷ ${2 * A} = ${num(E / 2 / A)}, and that is 1 − cos kb.`, `So cos kb = ${num(cos)}, and the arrow turns by ${num(deg)}° at each step.`, `A full turn takes 360 ÷ ${num(deg)} = ${n} atoms.`],
          sense: deg > 90 ? "The energy is above 2A, so the arrow has to turn by more than 90° at each step, and it does." : deg === 90 ? "The energy is exactly 2A, and that's a quarter turn at each step." : "The energy is below 2A, so the arrow turns by less than 90° at each step.",
          proof: () => solve((x) => A * ripple(360 / x) - E, 2, 60),
        });
      }
      const E = A * one, half = 2 * A * (1 - Math.cos((deg / 2) * RAD));
      return asked(r, {
        question: `A spin wave in ${where} is ${n} atoms long, and A is ${A} ${MEV}. How much energy does it cost? (cos ${num(deg)}° = ${num(cos, 5)}.)`,
        right: { value: E, why: `The arrow turns by 360° ÷ ${n} = ${num(deg)}° at each step. So E = 2 × ${A} × (1 − ${cos < 0 ? `(${num(cos, 5)})` : num(cos, 5)}) = ${num(E)}.` },
        wrong: [
          { value: 2 * A * (1 + cos), why: "The minus in front of the cosine got lost. For a very long wave the energy has to go to zero.", mistake: "lost-sign", work: [`${2 * A} × (1 + ${cos < 0 ? `(${num(cos)})` : num(cos)}) = ${num(2 * A * (1 + cos))}`] },
          { value: (2 * A) / n, why: `You divided the 2A among the ${n} atoms. The cost falls faster than that, because each spin differs so little from the next.`, mistake: "grows-evenly", work: [`${2 * A} ÷ ${n} = ${num((2 * A) / n)}`] },
          { value: half, why: `You used half a turn for the ${n} atoms. A full wave is a full turn.`, mistake: "one-part-only", work: [`180° ÷ ${n} = ${num(deg / 2)}°`, `${2 * A} × (1 − ${num(Math.cos((deg / 2) * RAD), 5)}) = ${num(half)}`] },
          { value: E / 2, why: "The 2 is missing. The flip has a neighbor on each side.", mistake: "one-part-only", work: [`${A} × ${num(1 - cos, 4)} = ${num(E / 2)}`] },
        ],
        typed: { unit: MEV, hint: "How far does the arrow turn from one atom to the next? Then use E = 2A (1 − cos kb)." },
        solution: [`After ${n} atoms the arrow has made one full turn, so at each step it turns by 360° ÷ ${n} = ${num(deg)}°.`, `1 − cos ${num(deg)}° = ${num(1 - cos, 4)}.`, `E = 2A × ${num(1 - cos, 4)} = ${2 * A} × ${num(1 - cos, 4)} = ${num(E)} ${MEV}.`],
        sense: n >= 8 ? `The short formula A (kb)² would give ${num(A * (deg * RAD) ** 2)}. For a wave this long the two are close.` : "The wave is short, so the formula A (kb)² for long waves doesn't work here.",
        proof: () => A * ripple(deg),
      });
    }
    const kind = r.pick(["two", "neutron", "neutron", "mass", "heat", "heat"] as const);
    if (kind === "two") {
      const [n1, n2] = r.some([4, 5, 6, 8, 9, 10, 12, 15, 18, 20], 2), [a, b] = [360 / n1, 360 / n2], [e1, e2] = [a, b].map((d) => 2 * A * (1 - cosine(d))), sumCos = cosine(a + b), together = 2 * A * (1 - sumCos);
      return asked(r, {
        question: `In a very long row with A = ${A} ${MEV}, two spins are flipped. They run as two ripples, one ${n1} atoms long and the other ${n2}. What is the energy of the two together, approximately? (cos ${num(a)}° = ${num(cosine(a))} and cos ${num(b)}° = ${num(cosine(b))}.)`,
        right: { value: e1 + e2, why: `In a long row they hardly ever meet, so the energies add: ${num(e1)} + ${num(e2)} = ${num(e1 + e2)}.` },
        wrong: [
          { value: 4 * A, why: "That's the price of two flips that are held in place, 2A each. As ripples, each of them has its own price.", mistake: "one-part-only", work: [`4 × ${A} = ${4 * A}`] },
          { value: together, why: "You added the two angles and used one wave. Two ripples are two waves, so you multiply their amplitudes, and then the energies add.", mistake: "one-part-only", work: [`cos ${num(a + b)}° = ${num(sumCos)}`, `${2 * A} × ${num(1 - sumCos)} = ${num(together)}`] },
          { value: (e1 + e2) / 2, why: "You took the average. Both ripples are there, so you need the sum.", mistake: "one-part-only", work: [`(${num(e1)} + ${num(e2)}) ÷ 2 = ${num((e1 + e2) / 2)}`] },
        ],
        typed: { unit: MEV, hint: "Work out each ripple as if the other one weren't there." },
        solution: [`First ripple: 360° ÷ ${n1} = ${num(a)}°, so ${2 * A} × ${num(1 - cosine(a))} = ${num(e1)}.`, `Second ripple: 360° ÷ ${n2} = ${num(b)}°, so ${2 * A} × ${num(1 - cosine(b))} = ${num(e2)}.`, `The amplitude for both is the product of the two waves. When you multiply arrows their angles add, so the rates of turning add, and so do the energies: ${num(e1 + e2)} ${MEV}.`],
        sense: "It isn't quite exact, because the two notice each other where they meet. In a long row that's rare.",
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
          { value: 360 / value, why: "That's the angle in degrees that the arrow turns at each step. How many of those steps make a full turn?", mistake: "stopped-early", work: [`kb = ${num(360 / value)}°`] },
          { value: value / 2, why: "You counted half a turn as a whole wave.", mistake: "one-part-only", work: [`180 ÷ ${num(360 / value)} = ${num(value / 2)}`] },
          { value: out / 2 / A < 1.99 ? 360 / (Math.acos(1 - out / 2 / A) / RAD) : value / 2, why: "You used what the neutron kept. The ripple has what the neutron lost.", mistake: "wrong-zero", work: [`1 − ${num(out, 5)} ÷ ${2 * A} = ${num(1 - out / 2 / A)}`] },
        ],
        typed: { unit: "atoms", hint: "Where did the missing energy go? Put it into the formula and solve for the cosine." },
        solution: [`Whatever the neutron lost, the ripple got: ${into} − ${num(out, 5)} = ${num(lost)} ${MEV}.`, `1 − cos kb = ${num(lost)} ÷ ${2 * A} = ${num(lost / 2 / A)}, so cos kb = ${num(cos, 4)}.`, `The angle with this cosine is ${num(360 / value)}°, and that's how much the arrow turns at each step.`, `One wave is 360 ÷ ${num(360 / value)} = ${num(value)} atoms.`],
        sense: "This is how you trace out the curve of the ripples point by point, without ever seeing a single spin.",
        proof: () => solve((x) => A * ripple(360 / x) - (into - out), 2, 200),
      });
    }
    if (kind === "mass") {
      const b = r.pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.5]), m = 0.0381 / ((A / 1000) * b * b);
      return asked(r, {
        question: `In a row of atoms ${b} nm apart, neighbors that disagree cost A = ${A} ${MEV}. A long ripple moves like a free particle with the mass ħ²/(2A b²). How many times heavier than an electron does it seem to be? (For an electron, ħ²/(2m) is 0.0381 eV nm².)`,
        right: { value: m, why: `A b² = ${num(A / 1000)} × ${b}² = ${num((A / 1000) * b * b)} eV nm², and 0.0381 ÷ ${br((A / 1000) * b * b)} = ${num(m)}.` },
        wrong: [
          { value: m * b, why: "You used the distance only once. In the energy it's multiplied by the wave number, and that product is squared.", mistake: "grows-evenly", work: [`0.0381 ÷ (${num(A / 1000)} × ${b}) = ${num(m * b)}`] },
          { value: m / 1000, why: "You put A in as if it were in eV. It's in thousandths of an eV.", mistake: "units-mixed", work: [`0.0381 ÷ (${A} × ${b}²) = ${num(m / 1000)}`] },
          { value: 1 / m, why: "You turned it around. With a larger A the row is stiffer, so ripples move faster and seem lighter.", mistake: "upside-down", work: [`${num((A / 1000) * b * b)} ÷ 0.0381 = ${num(1 / m)}`] },
        ],
        typed: { unit: "times", hint: "The ripple has the energy A b² k², and the electron has ħ²k²/(2m). Compare what's in front of k²." },
        solution: [`A long ripple costs A b² k², and a free particle costs ħ²k²/(2m).`, `A b² = ${num(A / 1000)} eV × (${b} nm)² = ${num((A / 1000) * b * b)} eV nm². For an electron, the number in front of k² is 0.0381 eV nm².`, `The mass is in the denominator, so the ripple is 0.0381 ÷ ${br((A / 1000) * b * b)} = ${num(m)} times as heavy.`],
        sense: "There's no object with this mass running along the row. The number only tells you how sluggishly a long ripple moves.",
        proof: () => { const E = (k: number) => (A / 1000) * ripple((k * b) / RAD), k = 0.01; return (2 * 0.0381) / ((E(k) - 2 * E(0) + E(-k)) / (k * k)); },
      });
    }
    const T1 = r.pick([10, 15, 20, 25, 40, 50]), f = r.pick([1.5, 2, 2.5, 3, 4, 5, 6]), T2 = T1 * f, p = r.pick([0.02, 0.03, 0.05, 0.1, 0.2, 0.3]), value = p * f ** 1.5;
    if (T2 > 160 || value > 4 || !Number.isInteger(T2)) return null;
    return asked(r, {
      question: `At ${T1} K a magnet has lost ${p}% of the magnetism it has near absolute zero. The loss comes from long ripples. What percentage has it lost at ${T2} K, which is still far below the temperature where it stops being a magnet?`,
      right: { value, why: `The loss grows as the temperature to the power 3/2: ${num(f)} × √${num(f)} = ${num(f ** 1.5)}. And ${p} × ${num(f ** 1.5)} = ${num(value)}.` },
      wrong: [
        { value: p * f, why: "You let the loss grow evenly with the temperature. But as it warms up, more kinds of ripples come within reach, and in all three directions.", mistake: "grows-evenly", work: [`${p} × ${num(f)} = ${num(p * f)}`] },
        { value: p * f * f, why: "The square is too much. The range of wave numbers within reach grows only as the square root of the temperature, and there are three directions.", mistake: "grows-evenly", work: [`${p} × ${num(f)}² = ${num(p * f * f)}`] },
        { value: p * Math.sqrt(f), why: "That's how much the range of wave numbers grows in one direction. A block has three of them.", mistake: "one-part-only", work: [`${p} × √${num(f)} = ${num(p * Math.sqrt(f))}`] },
      ],
      typed: { unit: "%", hint: "The energy of a long ripple goes as k². How much farther does k reach at the higher temperature, and in how many directions?" },
      solution: [`Heat offers ${num(f)} times as much energy, so ripples with up to ${num(f)} times the energy come within reach.`, `The energy goes as k², so k can be √${num(f)} = ${num(Math.sqrt(f))} times as large.`, `That's true for each of the three directions, so there are ${num(Math.sqrt(f))}³ = ${num(f ** 1.5)} times as many ripples, and each one takes away one spin's worth.`, `${p}% × ${num(f ** 1.5)} = ${num(value)}%.`],
      sense: "That's still a small loss. Closer to the temperature where the magnetism ends, there are so many ripples that they get in each other's way, and this rule fails.",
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
  id: "fill-levels", name: "Two to a level, from the bottom",
  spot: "You get a list of energies one electron could have, and a number of electrons. You're asked for the total, for the next higher total, or for what it takes to add or lift one.",
  teach: [
    "Think of a parking garage with two spaces on each floor. Every driver wants to park as low as possible, but a space that's taken is taken. The first two cars get the ground floor, the next two the floor above it, and so on. If you know how many cars there are, you know how high the last one had to go. The drivers don't have to know anything about each other, except which spaces are full.",
    "Electrons fill their levels the same way. There are two places in each level, one for each direction of the spin. Say the levels are 1, 2 and 4 eV and there are three electrons. Two of them take 1 and the third takes 2, so the total is 1 + 1 + 2 = 4 eV.",
    "Why are we allowed to add the energies? The arrow of a state turns at a rate proportional to its energy. If two things don't notice each other, you multiply their arrows, and then the angles add. So the rates add, and the energies do too.",
    "If two different states have the same energy, they count as two levels. And if you want to excite the whole thing with the least energy, look for the shortest step from a taken seat to a free one. It doesn't have to be the highest electron that makes it.",
  ],
  see: {
    demo: { plot: "takeone" },
    guess: "This graph shows how hard it is to pull one electron off an atom. Go to helium with 2 electrons, then to lithium with 3. The nucleus of lithium pulls harder, so is its last electron held more tightly? Then compare neon, with 10, and sodium, with 11.",
    saw: "Helium holds its electron with 24.6 eV, but lithium with only 5.4. Neon has 21.6, and sodium 5.1. Whenever a group of levels has just been filled, the next electron has to go much higher up, and there it's held only weakly.",
  },
  plan: [
    "Sort the levels from the bottom up. If two states share a level, write it down twice.",
    "Put two electrons into each until there are none left.",
    "Add up one energy for each electron, not one for each level.",
    "For the next higher total, try every short step from a taken seat to a free one.",
  ],
  say: {
    ask: "Everything tends toward the lowest energy. So why don't all the electrons of an atom sit in the lowest level?",
    points: ["No two electrons can be in the same state", "With two directions of spin, a level has room for two", "The others have to go to higher levels", "So the total energy is much higher than if all of them were at the bottom, and atoms take up room"],
    model: "Because the lowest level has room for only two. No two electrons can be in the same state, and with spin up and spin down there are just two states in that level. The third electron has to take the next level, and so on. So most of an atom's electrons are in higher levels, farther out, and the total energy is much higher than if they were all at the bottom. That's why atoms take up room, and why matter is hard to squeeze.",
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
        question: `In ${host} an electron can have the energies ${list(levels)} eV. You put in ${COUNT[n]} electrons. What is their lowest total energy?`,
        right: { value: total, why: `${Array.from({ length: n }, (_, i) => num(levels[Math.floor(i / 2)])).join(" + ")} = ${num(total)} eV.` },
        wrong: [
          { value: n * levels[0], why: `You put all ${n} into the lowest level. It has room for two.`, mistake: "all-at-bottom", work: [`${n} × ${num(levels[0])} = ${num(n * levels[0])} eV`] },
          ...(n <= 5 ? [{ value: single, why: "You put one electron into each level. There's room for two, with opposite spins.", mistake: "one-per-level", work: [`${levels.slice(0, n).map((x) => num(x)).join(" + ")} = ${num(single)} eV`] }] : []),
          { value: top, why: "That's the energy of the last electron alone. The others have energy too.", mistake: "stopped-early" },
          { value: levels.slice(0, Math.ceil(n / 2)).reduce((a, b) => a + b, 0), why: "You added each level once. But the full ones hold two electrons, and each electron brings its own energy.", mistake: "one-part-only" },
        ],
        typed: { unit: "eV", hint: "Fill the levels from the bottom, two at a time, until every electron has a place. Then add one energy for each electron." },
        solution: [`Two electrons fit into each level, with opposite spins. So ${n} electrons need ${COUNT[Math.ceil(n / 2)]} levels.`, `Each electron brings its energy: ${Array.from({ length: n }, (_, i) => num(levels[Math.floor(i / 2)])).join(" + ")} = ${num(total)} eV.`],
        sense: `If all of them could sit at the bottom, it would be ${num(n * levels[0])} eV. The rest is the price of the exclusion principle.`,
        proof: () => allTotals(levels, n)[0],
      });
    }
    if (level === 2) {
      const n = r.int(4, 8), twice = r.int(1, 2), wide = levels.flatMap((x, i) => (i === twice ? [x, x] : [x])).slice(0, 5), kind = r.pick(["total", "total", "lift", "add"] as const), full = Math.ceil(n / 2), last = wide[full - 1], free = n % 2 ? last : wide[full];
      const tell = `In ${host} an electron can have the energies ${list(wide.filter((x, i) => x !== wide[i - 1]))} eV. There are two different states at ${num(levels[twice])} eV, and one at each of the others.`;
      if (kind === "total") {
        const total = filled(wide, n), plain = filled(levels, n);
        if (plain === total) return null;
        return asked(r, {
          question: `${tell} What is the lowest total energy of ${COUNT[n]} electrons?`,
          right: { value: total, why: `At ${num(levels[twice])} eV there is room for four. ${Array.from({ length: n }, (_, i) => num(wide[Math.floor(i / 2)])).join(" + ")} = ${num(total)} eV.` },
          wrong: [
            { value: plain, why: `You put only two electrons at ${num(levels[twice])} eV. There are two states there, and each one holds two.`, mistake: "one-part-only", work: [`${Array.from({ length: n }, (_, i) => num(levels[Math.floor(i / 2)])).join(" + ")} = ${num(plain)} eV`] },
            { value: n * wide[0], why: `You put all ${n} into the lowest level. It has room for two.`, mistake: "all-at-bottom", work: [`${n} × ${num(wide[0])} = ${num(n * wide[0])} eV`] },
            ...(n <= 5 ? [{ value: wide.slice(0, n).reduce((a, b) => a + b, 0), why: "You put one electron into each state. With two directions of spin, each one holds two.", mistake: "one-per-level" }] : []),
            { value: last, why: "That's the energy of the last electron alone.", mistake: "stopped-early" },
          ],
          typed: { unit: "eV", hint: `How many electrons fit at ${num(levels[twice])} eV if there are two different states there?` },
          solution: [`Each state holds two electrons. There are two states at ${num(levels[twice])} eV, so there's room for four.`, `Fill from the bottom: ${Array.from({ length: n }, (_, i) => num(wide[Math.floor(i / 2)])).join(", ")}.`, `Together that's ${num(total)} eV.`],
          sense: "Pairs of levels like this are common. In a ring, one wave runs around one way and another runs the other way, with the same energy.",
          proof: () => allTotals(wide, n)[0],
        });
      }
      if (kind === "add") {
        const n2 = r.int(3, 7), seat = wide[Math.floor(n2 / 2)], total = filled(wide, n2);
        return asked(r, {
          question: `${tell} There are already ${COUNT[n2]} electrons in these levels, with the lowest energy they can have. Now you add one more, again as low as possible. By how much does the total energy grow?`,
          right: { value: seat, why: `The next free seat is at ${num(seat)} eV, and the others stay where they are.` },
          wrong: [
            { value: wide[0], why: "You let the new one go to the bottom. Both seats there are taken.", mistake: "all-at-bottom" },
            { value: total + seat, why: "That's the new total. The question asks how much it grew.", mistake: "stopped-early", work: [`${num(total)} + ${num(seat)} = ${num(total + seat)} eV`] },
            n2 % 2
              ? { value: wide[Math.min(4, (n2 + 1) / 2)], why: `You treated the level at ${num(seat)} eV as full. There's one electron in it, and there's a second seat for the other spin.`, mistake: "one-per-level" }
              : { value: seat === wide[n2 / 2 - 1] ? wide[Math.min(4, n2 / 2 + 1)] : seat, why: `There are two different states at ${num(seat)} eV. One of them is full, but the other one is still free.`, mistake: "one-part-only" },
            { value: total / n2, why: "That's the average of the electrons already there. The new one has to take what's left.", mistake: "one-part-only", work: [`${num(total)} ÷ ${n2} = ${num(total / n2)} eV`] },
          ],
          typed: { unit: "eV", hint: "Which is the lowest seat that's still free?" },
          solution: [`The seats from the bottom up are ${wide.map((x) => `${num(x)}, ${num(x)}`).join(", ")}.`, `The first ${n2} are taken, and number ${n2 + 1} is at ${num(seat)} eV.`, `So the total grows by ${num(seat)} eV, from ${num(total)} to ${num(total + seat)}.`],
          sense: "The more electrons there are, the higher the next one has to go. So it gets harder and harder to add one.",
          proof: () => allTotals(wide, n2 + 1)[0] - allTotals(wide, n2)[0],
        });
      }
      if (n % 2 || free === last || free === undefined) return null;
      return asked(r, {
        question: `${tell} There are ${COUNT[n]} electrons in these levels, with the lowest energy they can have. What is the least energy a photon needs to lift one of them to a free place?`,
        right: { value: free - last, why: `The highest taken level is ${num(last)} eV and the next free one is ${num(free)} eV, so the step is ${num(free - last)} eV.` },
        wrong: [
          { value: free, why: "That's the energy of the free level. The electron already has some, so the photon only has to bring the difference.", mistake: "wrong-zero" },
          { value: free - wide[0], why: "You lifted an electron from the bottom. It's a shorter step from the highest taken level.", mistake: "all-at-bottom", work: [`${num(free)} − ${num(wide[0])} = ${num(free - wide[0])} eV`] },
          { value: wide[1] - wide[0], why: `The step from the first level to the second leads to a place that's taken, so no electron can go there.`, mistake: "all-at-bottom", work: [`${num(wide[1])} − ${num(wide[0])} = ${num(wide[1] - wide[0])} eV`] },
          { value: last, why: "That's the energy of the highest electron, not the step to the next place.", mistake: "stopped-early" },
        ].filter((w) => w.value > 0),
        typed: { unit: "eV", hint: "Fill the levels first. Where is the highest electron, and where's the first free place?" },
        solution: [`Fill from the bottom: ${Array.from({ length: n }, (_, i) => num(wide[Math.floor(i / 2)])).join(", ")}. So the highest taken level is ${num(last)} eV.`, `The lowest free one is ${num(free)} eV.`, `The photon has to bring ${num(free)} − ${num(last)} = ${num(free - last)} eV.`],
        sense: "Every other jump is longer, because it starts lower or ends higher.",
        proof: () => { const all = allTotals(wide, n); return all[1] - all[0]; },
      });
    }
    const kind = r.pick(["second", "second", "nucleus", "nucleus", "price"] as const);
    if (kind === "second") {
      const n = r.pick([3, 5, 5, 7]), top = (n - 1) / 2, up = levels[top + 1] - levels[top], from = levels[top] - levels[top - 1], best = Math.min(up, from), below = from < up, total = filled(levels, n);
      if (Math.abs(up - from) < 1e-9 || levels[top + 1] === undefined) return null;
      return asked(r, {
        question: `In ${host} the levels are at ${list(levels)} eV, and there are ${COUNT[n]} electrons. What is the least energy, in eV, that takes them from their lowest state to the next higher one?`,
        right: { value: best, why: below ? `The top electron is alone, so there's a free seat next to it. An electron from ${num(levels[top - 1])} eV can go there for ${num(best)} eV, while lifting the top one costs ${num(up)}.` : `The top electron can go from ${num(levels[top])} eV to ${num(levels[top + 1])} eV for ${num(best)} eV. Bringing one up from below costs ${num(from)}.` },
        wrong: [
          { value: below ? up : from, why: below ? "You lifted the highest electron. But one from the level below can go up too, into the free seat next to it, and that's a shorter step." : "You brought an electron up from the level below into the free seat. Here it's cheaper to lift the top one.", mistake: "one-part-only", work: [below ? `${num(levels[top + 1])} − ${num(levels[top])} = ${num(up)} eV` : `${num(levels[top])} − ${num(levels[top - 1])} = ${num(from)} eV`] },
          { value: total + best, why: "That's the total energy of the excited state. The question asks how far it is above the lowest one.", mistake: "wrong-zero", work: [`${num(total)} + ${num(best)} = ${num(total + best)} eV`] },
          { value: up + from, why: "That's one electron going up by two levels. There are shorter ways.", mistake: "one-part-only", work: [`${num(up)} + ${num(from)} = ${num(up + from)} eV`] },
          { value: levels[1] - levels[0] , why: "That step ends in a level whose seats are both taken.", mistake: "all-at-bottom" },
        ],
        typed: { unit: "eV", hint: "The number of electrons is odd, so there's a free seat in the top level. That gives you two short steps to compare." },
        solution: [`Fill from the bottom. The top level, ${num(levels[top])} eV, holds one electron and has one seat free.`, `One way is to lift the top electron to ${num(levels[top + 1])} eV, which costs ${num(up)} eV.`, `The other is to bring an electron from ${num(levels[top - 1])} eV into the free seat at ${num(levels[top])} eV, which costs ${num(from)} eV.`, `The cheaper way costs ${num(best)} eV.`],
        sense: below ? "This leaves an empty seat behind, one level lower. It acts like a hole in a crystal." : "Always compare both. With other spacings it would come out the other way.",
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
        question: `Imagine that each of the ${who} in a nucleus is held by a spring. A spring takes up energy in equal portions, and each particle can share its portions among three directions. You put in ${n} ${who} with the lowest energy. How many portions do they have together? (Ignore the effect of the spin on the energy.)`,
        right: { value: sum, why: `The groups with 0, 1, 2 and 3 portions have room for 2, 6, 12 and 20. So ${parts.map(([k, i]) => `${k} × ${i}`).join(" + ")} = ${sum}.` },
        wrong: [
          { value: plain, why: "You put only two into each step. But one portion can go to x, y or z, so there are more places the higher you go.", mistake: "one-part-only", work: ["0, 0, 1, 1, 2, 2 and so on", `together ${plain}`] },
          { value: alone, why: "You put one particle into each way of sharing. It holds two, one for each direction of the spin.", mistake: "one-per-level", work: ["room for 1, 3, 6, 10, 15 and so on", `together ${alone}`] },
          { value: n * high, why: `You gave all of them the ${high} portion${high === 1 ? "" : "s"} of the highest one. Some of them are lower.`, mistake: "one-part-only", work: [`${n} × ${high} = ${n * high}`] },
          { value: high, why: "That's what the highest one has. The question asks for all of them together.", mistake: "stopped-early" },
        ],
        typed: { unit: "portions", hint: "In how many ways can you share 0, 1, 2 or 3 portions among three directions? Each way has two places." },
        solution: ["There's 1 way to share 0 portions, and there are 3 ways for 1, 6 for 2, 10 for 3 and 15 for 4.", "Each way holds two particles of the same kind, so the groups have room for 2, 6, 12, 20 and 30.", `Put in all ${n} from the bottom: ${parts.map(([k, i]) => `${k} with ${i}`).join(", ")}.`, `That makes ${parts.map(([k, i]) => `${k} × ${i}`).join(" + ")} = ${sum} portions.`],
        sense: `The groups are full at 2, 8, 20 and 40. ${[2, 8, 20].includes(n) ? `So a nucleus with ${n} ${who} is especially stable.` : n === 40 ? "In real nuclei 40 isn't special, because of the spin. The next special numbers there are 28 and 50." : "Up to 20, that's exactly where nuclei are found to be extra stable."}`,
        proof: () => { const all: number[] = []; for (let x = 0; x < 7; x++) for (let y = 0; y < 7; y++) for (let z = 0; z < 7; z++) all.push(x + y + z, x + y + z); return all.toSorted((a, b) => a - b).slice(0, n).reduce((a, b) => a + b, 0); },
      });
    }
    const n = r.int(4, 10), total = filled(levels, n), low = n * levels[0], extra = total - low;
    return asked(r, {
      question: `Take ${n} electrons in ${host} with the levels ${list(levels)} eV. Then take ${n} atoms of a kind that likes to share one state, and give them the same levels. How much higher is the lowest energy of the electrons?`,
      right: { value: extra, why: `The atoms all sit at ${num(levels[0])} eV, which makes ${num(low)} eV together. The electrons have ${num(total)} eV, so the difference is ${num(extra)}.` },
      wrong: [
        { value: total, why: "That's the energy of the electrons. The question asks how much higher it is than the energy of the atoms.", mistake: "wrong-zero" },
        { value: low, why: "That's the energy of the atoms, which can all sit at the bottom.", mistake: "stopped-early", work: [`${n} × ${num(levels[0])} = ${num(low)} eV`] },
        { value: levels[Math.ceil(n / 2) - 1] - levels[0], why: "That's how much higher the last electron is. The others above the bottom count as well.", mistake: "one-part-only" },
        { value: total - 2 * levels[0], why: "You subtracted only two particles at the bottom. All of the atoms are there, and each one has that energy.", mistake: "one-part-only", work: [`${num(total)} − ${num(2 * levels[0])} = ${num(total - 2 * levels[0])} eV`] },
      ],
      typed: { unit: "eV", hint: "The atoms can all share the lowest level. The electrons have to go two to a level." },
      solution: [`These atoms are bosons, so all ${n} go to the lowest level: ${n} × ${num(levels[0])} = ${num(low)} eV.`, `Electrons go two to a level: ${Array.from({ length: n }, (_, i) => num(levels[Math.floor(i / 2)])).join(" + ")} = ${num(total)} eV.`, `The difference is ${num(total)} − ${num(low)} = ${num(extra)} eV.`],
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
  spot: "The atoms form a ring, and each one brings an electron that can hop to the next atom. You're asked for the levels, for what the ring saves, or for how many electrons suit it.",
  teach: [
    "Paint a pattern on a bracelet with six beads. When you get back to the start, the pattern has to match up, or there's a break. A wave on a ring has to follow the same rule. After one trip around, its arrow must point the way it did at the start, so it makes a whole number of turns on the way: none, one, two, and so on.",
    "From bead to bead the arrow then turns by that number times 360° ÷ 6. If neighbors agree, hopping lowers the energy, and how much depends on the cosine: E = E₀ − 2A cos of the angle. With no turn at all you get the lowest level, E₀ − 2A, and there's only one of those. One turn to the left costs the same as one to the right, so the levels above it come in pairs.",
    "Now fill them, two electrons to a level. The lowest takes 2, and each pair takes 4 more. So 2, 6, 10 or 14 electrons fill a ring neatly. With six electrons on six atoms, you save 2 × 2A + 4 × A = 8A.",
    "Is that a lot? Compare it with the usual drawing. A separate double bond has two electrons at E₀ − A, so it saves 2A, and three of them save 6A. The ring saves 2A more, and that's what makes benzene so calm.",
  ],
  see: {
    demo: { plot: "ringlevels" },
    guess: "The graph draws the ring as a polygon standing on one corner, and the height of each corner is a level. Set it to 4 atoms and look at the readout. Does a ring of four save more than two separate double bonds? Then try 5, and count the places in the highest level used.",
    saw: "With 4 atoms the ring saves 4A, and two double bonds save 4A as well. So nothing is gained, and the two highest electrons are in a pair of levels with four places. With 5 atoms, 3 of the 4 places in the highest pair are filled. It's one short of being full, so this ring gladly takes one more electron.",
  },
  plan: [
    "The angles are 360° ÷ N times 0, 1, 2 and so on.",
    "Each level is E₀ − 2A cos of its angle. They come in pairs, except the lowest one and, if N is even, the highest.",
    "Put in the electrons, two to a level, and add up what each one saves or costs.",
    "Compare with separate double bonds, which save 2A each.",
    "If you only want the difference, E₀ drops out.",
  ],
  say: {
    ask: "Why doesn't benzene react like a molecule with three double bonds?",
    points: ["Its six leftover electrons are spread over the whole ring", "Together they're 2A lower than in three separate double bonds", "If you break the ring, you have to pay back most of that", "So benzene keeps its ring in most reactions"],
    model: "In benzene, the six leftover electrons don't sit in three fixed double bonds. Each one belongs to the whole ring, and together they have less energy than they would in three separate double bonds. If another atom wants to attach itself to one of the carbons, it uses up that carbon's leftover electron. Then the waves can't get around the ring anymore, and most of the extra saving is lost. So the ring usually stays the way it is.",
  },
  step: "Why benzene is so calm",
  before: { lesson: "crystal-electrons", what: "one electron in a row of atoms, a wave with E = E₀ − 2A cos kb" },
  make: (r, lvl): Made | null => {
    const A = r.pick(LINKS);
    if (lvl === 1) {
      const n = r.pick([3, 5, 6, 7, 8, 9, 10]), m = r.int(0, Math.floor(n / 2)), deg = (360 * m) / n, cos = Math.cos(deg * RAD), E = -2 * A * cos;
      if (Math.abs(cos) < 0.01) return null;
      const turns = m === 0 ? "doesn't turn at all" : m === 1 ? "turns once on the way around" : `turns ${m === 2 ? "twice" : `${COUNT[m]} times`} on the way around`;
      return asked(r, {
        question: `${capital(RINGS[n])} atoms form a ring. An electron can hop from each one to the next with the link A = ${A} eV. In one of its states the arrow ${turns}. What is the energy of that state, counted from E₀, with a minus if it's below?${m ? ` (cos ${num(deg)}° = ${num(cos)}.)` : ""}`,
        right: { value: E, why: `From atom to atom the arrow turns by ${m ? `${m === 1 ? "" : `${m} × `}360° ÷ ${n} = ` : ""}${num(deg)}°. So −2 × ${A} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(E)} eV.` },
        wrong: [
          { value: -E, why: `The minus in front got lost. ${cos > 0 ? "Neighbors mostly agree here, so the level has to be below E₀." : "Neighbors are mostly opposite here, so the level has to be above E₀."}`, mistake: "lost-sign", work: [`2 × ${A} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(-E)}`] },
          { value: E / 2, why: "You counted only one neighbor. In a ring each atom has two.", mistake: "one-part-only", work: [`−${A} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(E / 2)}`] },
          { value: -2 * A * (m ? 1 : -1), why: m ? "That's the lowest level, where the arrow doesn't turn at all." : "That would be the highest level, where neighbors are opposite.", mistake: "wrong-zero" },
          { value: -A, why: "That's the level of a separate double bond, with only two atoms.", mistake: "one-part-only" },
        ],
        typed: { unit: "eV", hint: "How much does the arrow turn from one atom to the next? Then multiply −2A by the cosine." },
        solution: [m ? `The arrow makes ${m === 1 ? "one full turn" : `${COUNT[m]} full turns`} in ${n} steps, so ${num(deg)}° at each step.` : "The arrow doesn't turn, so all the neighbors agree and the cosine is 1.", `Each of the two neighbors contributes −A times the cosine, which gives −2 × ${A} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(E)} eV.`],
        sense: `All the levels of a ring are between −${num(2 * A)} and +${num(2 * A)} eV, so this one fits.`,
        proof: () => { const all = states(n, true).map((s) => s.energy); return A * all[m === 0 ? 0 : 2 * m - 1]; },
      });
    }
    if (lvl === 2) {
      const kind = r.pick(["gain", "gain", "heat", "extra"] as const);
      if (kind === "heat") {
        const kJ = 2 * r.int(56, 80), per = kJ / 96.5, who = r.pick(["a ring like benzene with one nitrogen in it", "a benzene ring with one small group attached", "a benzene ring with two small groups attached"]);
        return asked(r, {
          question: `You add hydrogen to ${who}. It gives off ${kJ} kilojoules per mole less heat than three separate double bonds would. The six electrons on the ring have 6E₀ − 8A, and in three double bonds they'd have 6E₀ − 6A. One eV for each molecule is 96.5 kilojoules per mole. How big is A, in eV?`,
          right: { value: per / 2, why: `${kJ} ÷ 96.5 = ${num(per)} eV for each molecule. That's 8A − 6A = 2A, so A = ${num(per / 2)} eV.` },
          wrong: [
            { value: per, why: "That's 2A. The ring is lower by two links.", mistake: "stopped-early", work: [`${kJ} ÷ 96.5 = ${num(per)}`] },
            { value: per / 8, why: "You took the missing heat for all 8A. But three double bonds already save 6A, and that's what we're comparing with.", mistake: "wrong-zero", work: [`${num(per)} ÷ 8 = ${num(per / 8)}`] },
            { value: kJ / 2, why: "This is still in kilojoules per mole.", mistake: "units-mixed", work: [`${kJ} ÷ 2 = ${kJ / 2}`] },
            { value: per / 6, why: "You shared it among the six electrons. But the difference between the ring and the double bonds is 2A, not 6A.", mistake: "one-part-only", work: [`${num(per)} ÷ 6 = ${num(per / 6)}`] },
          ],
          typed: { unit: "eV", hint: "How many A are there between the ring and three double bonds? And how many eV per molecule is the missing heat?" },
          solution: ["The ring and the double bonds end up as the same kind of substance. So the missing heat is exactly how much lower the ring was at the start.", `(6E₀ − 6A) − (6E₀ − 8A) = 2A.`, `For each molecule: ${kJ} ÷ 96.5 = ${num(per)} eV.`, `A = ${num(per)} ÷ 2 = ${num(per / 2)} eV.`],
          sense: "Benzene itself gives 0.79 eV, and similar rings come out close to that.",
          proof: () => { const gain = 3 * filled([-1, 1], 2) - filled(states(6, true).map((s) => s.energy), 6); return solve((x) => gain * x * 96.5 - kJ, 0, 10); },
        });
      }
      const n = r.pick(kind === "extra" ? [4, 6, 8, 10] : [3, 4, 5, 6, 7, 8]), e = kind === "extra" ? n : r.pick([2, 3, 4, 5, 6, 7, 8].filter((x) => x <= 2 * n - 1 && x >= n - 2)), all = ringLevels(n), gain = -filled(all, e), value = (kind === "extra" ? gain - n : gain) * A;
      const terms = ladder(all).reduce<{ left: number; parts: string[] }>((s, [x, k]) => { const take = Math.min(2 * k, s.left); if (take) s.parts.push(`${COUNT[take]} at ${level(x)}`); return { left: s.left - take, parts: s.parts }; }, { left: e, parts: [] }).parts.join(", ");
      if (kind === "extra" && n === 4) return null;
      if (value < 0.05) return null;
      const levelsText = tellLadder(all);
      return asked(r, {
        question: kind === "extra" ? `A flat ring of ${RINGS[n]} carbon atoms has one leftover electron from each. Its levels are: ${levelsText}. How much lower is the ring than ${COUNT[n / 2]} separate double bonds, each at 2E₀ − 2A? Take A = ${A} eV.` : `A ring of ${RINGS[n]} atoms has these levels: ${levelsText}. It holds ${COUNT[e]} electrons. How much lower are they together than ${COUNT[e]} electrons that stay at E₀? Take A = ${A} eV.`,
        right: { value, why: `${capital(terms)}. Together they save ${num(gain)}A${kind === "extra" ? `, and the double bonds save ${n}A. That leaves ${num(gain - n)}A` : ""}, or ${num(value)} eV.` },
        wrong: kind === "extra"
          ? [
              { value: gain * A, why: `That's what the ring saves compared with single electrons at E₀. The double bonds save ${n}A as well, so only the difference counts.`, mistake: "wrong-zero", work: [`${num(gain)} × ${A} = ${num(gain * A)} eV`] },
              { value: (gain - n / 2) * A, why: "A double bond has two electrons, and each of them saves A. So it's 2A for each bond.", mistake: "one-part-only", work: [`${num(gain)}A − ${n / 2}A = ${num(gain - n / 2)}A`, `${num(gain - n / 2)} × ${A} = ${num((gain - n / 2) * A)} eV`] },
              { value: (2 * n - n) * A, why: "You put all the electrons into the lowest level. It holds two.", mistake: "all-at-bottom", work: [`${n} × 2A − ${n}A = ${n}A`, `${n} × ${A} = ${num(n * A)} eV`] },
              { value: gain - n, why: `That's the number of links. Each one is ${A} eV.`, mistake: "stopped-early" },
            ]
          : [
              { value: 2 * e * A, why: `You put all ${e} electrons into the lowest level. It holds two.`, mistake: "all-at-bottom", work: [`${e} × 2 × ${A} = ${num(2 * e * A)} eV`] },
              { value: gain, why: `That's the number of links. Each one is ${A} eV.`, mistake: "stopped-early" },
              { value: -all.slice(0, Math.min(e, n)).reduce((a, b) => a + b, 0) * A, why: "You put one electron into each level. There's room for two.", mistake: "one-per-level" },
              { value: (gain - 2 * Math.floor(e / 2)) * A, why: "You compared with separate double bonds. The question compares with electrons that stay at E₀.", mistake: "wrong-zero" },
            ].filter((w) => w.value > 0),
        typed: { unit: "eV", hint: "Put two electrons into each level, from the bottom. What does each one save, compared with E₀?" },
        solution: [`Fill from the bottom: ${terms}.`, `Compared with E₀, they save ${num(gain)}A in all.`, kind === "extra" ? `${capital(COUNT[n / 2])} double bonds have ${n} electrons at E₀ − A, so they save ${n}A.` : `E₀ itself is the same on both sides, so it drops out.`, `${kind === "extra" ? `The difference is ${num(gain)}A − ${n}A = ${num(gain - n)}A. ` : ""}${num(value / A)} × ${A} = ${num(value)} eV.`],
        sense: kind === "extra" ? (n % 4 === 2 ? `With ${n} electrons, all the levels in use are full. That's why the ring saves so much.` : `With ${n} electrons, the highest pair of levels is only half full. In reality a ring like this doesn't even stay flat.`) : [2, 6, 10].includes(e) ? "All the levels in use are full, so this ring is content." : "The highest level in use is only partly filled, so this ring takes in or gives away electrons more easily.",
        proof: () => { const own = states(n, true).map((s) => s.energy), sum = -filled(own, e) * A; return kind === "extra" ? sum - (n / 2) * -filled(states(2, false).map((s) => s.energy), 2) * A : sum; },
      });
    }
    const kind = r.pick(["best", "best", "ion", "ion", "light"] as const);
    if (kind === "best") {
      const n = r.pick([3, 5, 7, 9, 11, 13]), all = ringLevels(n), best = 2 * all.filter((e) => e < -1e-9).length, charge = n - best, stuff = r.pick(["carbon atoms", "carbon atoms with one hydrogen on each"]);
      const say = (q: number) => (q === 0 ? "Uncharged" : `With a charge of ${q > 0 ? "+" : "−"}${Math.abs(q)}, so ${n - q} leftover electrons`);
      return {
        question: `A flat ring of ${RINGS[n]} ${stuff} has one leftover electron for each atom when it's uncharged. Its levels are E₀ − 2A cos (m × 360° ÷ ${n}). In which state do the leftover electrons save the most energy?`,
        right: { text: say(charge), value: `q${charge}`, why: `${best === 2 ? "Only 1 level is below E₀, and it holds" : `${best / 2} levels are below E₀, and they hold`} ${best} electrons. An uncharged ring would have ${n}.` },
        wrong: [
          { text: say(0), value: "q0", why: charge > 0 ? "Then one electron is above E₀ and costs energy. The ring gladly gives it away." : "Then one seat below E₀ stays empty. An extra electron would save energy there.", mistake: "one-part-only" },
          { text: say(-charge), value: `q${-charge}`, why: `That goes the wrong way. An electron has a negative charge, so ${charge > 0 ? "giving one away makes the ring positive" : "taking one in makes the ring negative"}.`, mistake: "lost-sign" },
        ],
        solution: [`The lowest level has m = 0. The others come in pairs, with one wave running each way around.`, `A level is below E₀ when its cosine is positive, so when the angle is less than 90°: ${ladder(all).filter(([e]) => e < 0).map(([, k], i) => (i ? `${COUNT[k]} at ${num((360 * i) / n)}°` : "one at 0°")).join(", ")}.`, `That makes ${best === 2 ? "1 level" : `${best / 2} levels`} with ${best} seats. Every electron there saves energy, and any more would cost some.`, `The uncharged ring has ${n}. So ${charge > 0 ? "it gives one away and becomes positive" : "it takes one in and becomes negative"}.`],
        sense: "The best numbers are always 2, 6, 10 or 14, two for the lowest level and four for each pair.",
        proof: () => { const own = states(n, true).map((s) => s.energy); let [least, at] = [9, 0]; for (let e = 0; e <= 2 * n; e++) { const sum = filled(own, e); if (sum < least - 1e-9) [least, at] = [sum, e]; } return `q${n - at}`; },
      };
    }
    if (kind === "ion") {
      const [n, e] = r.pick([[3, 2], [5, 6], [7, 6], [9, 10], [11, 10]] as const), all = ringLevels(n), change = (-filled(all, e) + filled(all, n)) * A, top = all[Math.ceil(n / 2) - 1], more = Math.abs(e - n), took = e > n;
      if (Math.abs(change) < 0.03 * A) return null;
      return asked(r, {
        question: `An uncharged ring of ${RINGS[n]} carbon atoms has ${n} leftover electrons and these levels: ${tellLadder(all)}. Now it ${took ? "takes in" : "gives away"} ${more === 1 ? "one electron" : `${COUNT[more]} electrons`}. How much more do the leftover electrons save after that, compared with electrons at E₀? Take A = ${A} eV.`,
        right: { value: change, why: `Before, they save ${num(-filled(all, n), 4)}A, and after, ${num(-filled(all, e), 4)}A. The difference is ${links(change / A)} = ${num(change)} eV.` },
        wrong: [
          { value: -filled(all, e) * A, why: "That's everything they save after the change. The question asks how much more it is than before.", mistake: "wrong-zero", work: [`${num(-filled(all, e))} × ${A} = ${num(-filled(all, e) * A)} eV`] },
          { value: 2 * A * more, why: "You used an electron in the lowest level. The ones that come or go are at the top.", mistake: "all-at-bottom", work: [`${more} × 2 × ${A} = ${num(2 * A * more)} eV`] },
          { value: change / A, why: `That's the number of links. Each one is ${A} eV.`, mistake: "stopped-early" },
          { value: -change, why: "The sign went the wrong way. After the change the ring saves more, not less.", mistake: "lost-sign" },
        ],
        typed: { unit: "eV", hint: "Add up what all the electrons save, once before and once after. Or look only at the seat that changes." },
        solution: [`Before, there are ${n} electrons, two to a level from the bottom. Together they save ${num(-filled(all, n), 4)}A.`, `After, there are ${e} electrons, and they save ${num(-filled(all, e), 4)}A.`, `The seat${more === 1 ? "" : "s"} that change${more === 1 ? "s" : ""} ${more === 1 ? "is" : "are"} at ${level(top)}. ${took ? "That's below E₀, so an electron there saves energy." : "That's above E₀, so emptying it saves energy."}`, `${num(change / A)} × ${A} = ${num(change)} eV.`],
        sense: `Now there are ${e} electrons, one of the good numbers 2, 6 and 10, and all the levels in use are full.`,
        proof: () => { const own = states(n, true).map((s) => s.energy); return (filled(own, n) - filled(own, e)) * A; },
      });
    }
    const n = r.pick([6, 6, 10]), e = r.pick(n === 6 ? [6] : [6, 10]), all = ringLevels(n), last = all[e / 2 - 1], free = all[e / 2], gap = (free - last) * A, nm = 1240 / gap;
    return asked(r, {
      question: `A ring of ${RINGS[n]} atoms has these levels: ${tellLadder(all)}. It holds ${COUNT[e]} leftover electrons, and A is ${A} eV. What is the longest wavelength of light that can lift one of them to a free level, in nanometers? (The energy of a photon in eV is 1,240 ÷ its wavelength in nm.)`,
      right: { value: nm, why: `From ${level(last)} to ${level(free)} is ${links(free - last)}, or ${num(gap)} eV, and 1,240 ÷ ${num(gap)} = ${num(nm)} nm.` },
      wrong: [
        { value: 1240 / A / (free + 2), why: "You lifted an electron from the lowest level. It's a shorter step from the highest filled one.", mistake: "all-at-bottom", work: [`${num(free + 2)} × ${A} = ${num((free + 2) * A)} eV`] },
        { value: 1240 / A, why: "You took one link for the step. Look at the two levels, the last filled one and the first empty one.", mistake: "one-part-only", work: [`1,240 ÷ ${A} = ${num(1240 / A)}`] },
        { value: 1240 * gap, why: "You multiplied. A larger step needs a photon with more energy, and that has a shorter wavelength.", mistake: "upside-down", work: [`1,240 × ${num(gap)} = ${num(1240 * gap)}`] },
      ],
      typed: { unit: "nm", hint: "Put in the electrons. Which is the last filled level, and which is the first empty one?" },
      solution: [`${capital(COUNT[e])} electrons fill the levels up to ${level(last)}.`, `The next free level is ${level(free)}. The step is ${links(free - last)}, and with A = ${A} eV that's ${num(gap)} eV.`, `1,240 ÷ ${num(gap)} = ${num(nm)} nm.`],
      sense: `${A < 1 ? "That's what you get with the link from the heat. The measured light has a much shorter wavelength, because this picture ignores how the electrons push on each other." : "With a link that was fitted to light, this comes out in the right region."}`,
      proof: () => { const own = states(n, true).map((s) => s.energy * A); return ((PLANCK * 2.998e8) / ((own[e / 2] - own[e / 2 - 1]) * CHARGE)) * 1e9; },
    });
  },
};

/** "level 1", "levels 1 and 2", "levels 1 to 4". */
const upTo = (k: number) => (k === 1 ? "level 1" : `levels 1 ${k === 2 ? "and" : "to"} ${k}`);
const chainLevels = (n: number) => Array.from({ length: n }, (_, i) => -2 * Math.cos((180 * (i + 1) * RAD) / (n + 1)));
const chain: Idea = {
  id: "chain", name: "A chain is a string with one extra step",
  spot: "The atoms are in a row with two ends, and electrons hop along it. You're asked for the levels, for the gap that light has to bridge, or for where the charge is.",
  teach: [
    "Hang a clothesline between two posts, with four pegs on it at equal distances. The line can't move at the posts, and they're one step beyond the first peg and one beyond the last. So for four pegs the line is five steps long. Swing it, and it can make one loop, two loops, three or four. The pegs are the atoms, and the height of the line at a peg is the amplitude there.",
    "One loop is half a turn of the arrow, 180°. So s loops over N + 1 steps make s × 180° ÷ (N + 1) at each step. The electron hops between neighbors as in a ring, so again E = E₀ − 2A cos of this angle. With N = 2 the angles are 60° and 120°, and the levels are E₀ − A and E₀ + A, the two we know from the electron with two homes.",
    "Put in one electron for each atom, and they fill the lower half of the levels. To be absorbed, light has to bridge the gap from the last filled level to the first empty one. The longer the chain, the more levels crowd in between −2A and +2A, and the smaller the gap gets. So longer molecules absorb redder light.",
    "The squares of the heights tell you where the electron is. Divide them by their sum, so that all the chances add up to 1.",
  ],
  see: {
    demo: { plot: "chainlevels" },
    guess: "With 2 carbons the gap to the next level is 2A. Go to 4, then to 8. Is the gap cut in half each time you double the chain? And does it ever reach zero?",
    saw: "It's 2A, then 1.24A, then 0.69A. The gap shrinks when you make the chain longer, and for long chains it goes nearly as one over the length. But it never quite reaches zero as long as the chain has ends.",
  },
  plan: [
    "Count the steps: one more than there are atoms.",
    "The angle at each step is s × 180° ÷ (N + 1), and the level is E₀ − 2A times its cosine.",
    "Put in the electrons, two to a level.",
    "For light, take the first empty level minus the last filled one. Then 1,240 ÷ eV gives nanometers.",
    "To find where the electron is, take the sine of (atom number × angle), square it, and divide by the sum.",
  ],
  say: {
    ask: "Why are carrots orange, while molecules with only one or two double bonds have no color?",
    points: ["Light is absorbed when it lifts an electron to a free level", "In a short chain the levels are far apart, and only ultraviolet has enough energy", "In a long chain the levels are close together", "The gap comes down into the visible, so blue is absorbed and orange is left"],
    model: "To absorb light, a molecule has to lift an electron from the last filled level to the first empty one. In a short chain the levels are far apart, so only ultraviolet has enough energy, and we see no color. The molecule in carrots has 22 carbons in its chain. Its levels are so close together that a photon of blue light is enough. The blue is absorbed, and what's left over looks orange.",
  },
  step: "Which waves are zero at both ends?",
  before: { lesson: "modes", what: "the loops of a string that's held at both ends" },
  make: (r, lvl): Made | null => {
    const A = r.pick(LINKS);
    if (lvl === 1) {
      if (r.chance(0.3)) {
        const [a, b] = r.some([4, 6, 8, 10, 12, 14, 16], 2), other = r.chance(0.5), [x, y] = r.pick([["bottle A", "bottle B"], ["the red bottle", "the blue bottle"], ["the tall glass", "the flat dish"]] as const), long = a > b ? x : y, short = a > b ? y : x;
        return {
          question: `Two dyes are built the same way, except for the length of their chains. The molecule in ${x} has a chain of ${a} carbons, and the one in ${y} has a chain of ${b}. Each carbon brings one electron that can run along the chain. ${other ? "Which one absorbs light with a longer wavelength, closer to red?" : "In which one does it take more energy to lift an electron to a free level?"}`,
          right: { text: `The one in ${other ? long : short}`, value: other ? long : short, why: other ? "A longer chain has levels that are closer together. So a photon with less energy is enough, and that has a longer wavelength." : "A shorter chain has levels that are farther apart, just as a shorter string has higher tones." },
          wrong: [
            { text: `The one in ${other ? short : long}`, value: other ? short : long, why: `It's the other way around. ${other ? "The shorter the chain, the larger the gap and the shorter the wavelength." : "More atoms put more levels into the same space, so the gap gets smaller."}`, mistake: "upside-down" },
            { text: "Neither, because the atoms are the same in both", value: "same", why: "The atoms are the same, but these electrons don't belong to single atoms. Their waves cover the whole chain, so its length matters.", mistake: "tied-to-place" },
          ],
          solution: ["The electrons run along the whole chain, like waves on a string that's held at both ends.", `The chain in ${long} is longer. It has more levels between the same two limits, so the gap to the first free level is smaller.`, other ? "A smaller gap needs a photon with less energy, and that has a longer wavelength, closer to red." : `So it takes more energy in ${short}.`],
          sense: "Think of a guitar, where a longer string has a lower tone.",
          proof: () => { const gap = (n: number) => { const own = states(n, false); return own[n / 2].energy - own[n / 2 - 1].energy; }; return gap(a) < gap(b) === other ? x : y; },
        };
      }
      const n = r.pick([2, 3, 4, 5, 6, 7, 8, 9]), s = r.int(1, n), deg = (180 * s) / (n + 1), cos = Math.cos(deg * RAD), E = -2 * A * cos;
      if (Math.abs(cos) < 0.01) return null;
      const c = cos < 0 ? `(${num(cos)})` : num(cos), ring2 = -2 * A * Math.cos((180 * s * RAD) / n);
      return asked(r, {
        question: `${capital(COUNT[n])} carbon atoms form a row. An electron hops from one to the next with the link A = ${A} eV. The levels are E₀ − 2A cos (s × 180° ÷ (N + 1)). Where is level number ${s}, counted from E₀, with a minus if it's below? (cos ${num(deg)}° = ${num(cos)}.)`,
        right: { value: E, why: `${s} × 180° ÷ ${n + 1} = ${num(deg)}°, and −2 × ${A} × ${c} = ${num(E)} eV.` },
        wrong: [
          { value: -E, why: `The minus in front got lost. ${cos > 0 ? "In this wave neighbors mostly agree, so the level is below E₀." : "In this wave neighbors are mostly opposite, so the level is above E₀."}`, mistake: "lost-sign", work: [`2 × ${A} × ${c} = ${num(-E)}`] },
          { value: E / 2, why: "The 2 is missing. An electron can hop to an atom inside the chain from both sides.", mistake: "one-part-only", work: [`−${A} × ${c} = ${num(E / 2)}`] },
          ...(Math.abs(ring2) > 0.01 ? [{ value: ring2, why: `You divided by the ${n} atoms. The string is one step longer, because the wave has to be zero one step beyond each end.`, mistake: "atoms-for-steps", work: [`${s} × 180° ÷ ${n} = ${num((180 * s) / n)}°`, `gives ${num(ring2)} eV`] }] : []),
          { value: -2 * A, why: "That would be the bottom of the band in an endless chain. A short chain doesn't reach it.", mistake: "wrong-zero" },
        ],
        typed: { unit: "eV", hint: `How many steps does the string have for ${COUNT[n]} atoms?` },
        solution: [`The string has ${n} + 1 = ${n + 1} steps. ${s === 1 ? "One loop turns" : `${capital(COUNT[s])} loops turn`} the arrow by ${s} × 180° ÷ ${n + 1} = ${num(deg)}° at each step.`, `E − E₀ = −2 × ${A} × ${c} = ${num(E)} eV.`],
        sense: `It has to be between −${num(2 * A)} and +${num(2 * A)} eV, and it is.`,
        proof: () => A * states(n, false)[s - 1].energy,
      });
    }
    if (lvl === 2) {
      const n = r.pick([4, 6, 8, 10, 12]), all = chainLevels(n), last = all[n / 2 - 1], free = all[n / 2], gap = (free - last) * A, kind = r.pick(["gap", "wave", "gain"] as const), deg = (180 * n) / 2 / (n + 1);
      if (kind === "gain") {
        const gain = -filled(all, n), value = (gain - n) * A;
        return asked(r, {
          question: `A chain of ${n} carbons has one leftover electron from each. Its filled levels are ${all.slice(0, n / 2).map(level).join(", ")}, with two electrons in each. How much lower is the chain than ${COUNT[n / 2]} separate double bonds, each at 2E₀ − 2A? Take A = ${A} eV.`,
          right: { value, why: `The electrons save ${num(gain, 4)}A, and ${COUNT[n / 2]} double bonds save ${n}A. The difference is ${num(gain - n)}A, or ${num(value)} eV.` },
          wrong: [
            { value: gain * A, why: `That's what they save compared with electrons that stay at E₀. The double bonds save ${n}A too.`, mistake: "wrong-zero", work: [`${num(gain, 4)} × ${A} = ${num(gain * A)} eV`] },
            { value: (gain / 2) * A, why: "You counted each level once. There are two electrons in it, and each of them saves energy.", mistake: "one-per-level", work: [`${num(gain / 2)} × ${A} = ${num((gain / 2) * A)} eV`] },
            { value: gain - n, why: `That's the number of links. Each one is ${A} eV.`, mistake: "stopped-early" },
          ],
          typed: { unit: "eV", hint: "Add up what all the electrons save. Then subtract what they would save in separate double bonds." },
          solution: [`With two electrons in each level, 2 × (${all.slice(0, n / 2).map((e) => num(-e, 4)).join(" + ")}) = ${num(gain, 4)}, so they save ${num(gain, 4)}A.`, `A double bond has two electrons at E₀ − A and saves 2A. ${capital(COUNT[n / 2])} of them save ${n}A.`, `${num(gain, 4)}A − ${n}A = ${num(gain - n)}A.`, `${num(gain - n)} × ${A} = ${num(value)} eV.`],
          sense: "Spreading out over a chain does save something, but benzene's ring does better for its size. With only six electrons it saves 2A.",
          proof: () => { const pair = filled(states(2, false).map((x) => x.energy), 2); return A * ((n / 2) * pair - filled(states(n, false).map((x) => x.energy), n)); },
        });
      }
      // For light only the links that were fitted to light make sense: with 0.8 eV a dye would take in far infrared.
      if (A < 1) return null;
      const wave = kind === "wave", value = wave ? 1240 / gap : gap, naive = 2 * A * Math.sin((180 * RAD) / n);
      return asked(r, {
        question: `In a dye, ${n} atoms form a chain, and each one brings an electron that can run along it. The link from atom to atom is A = ${A} eV, the same everywhere. ${wave ? "What is the longest wavelength of light that lifts an electron to a free level, in nanometers? (The energy of a photon in eV is 1,240 ÷ its wavelength in nm.)" : "What energy does it take to lift an electron from the last filled level to the first free one?"}`,
        right: { value, why: `Level ${n / 2} is ${num(-last)}A below E₀, and level ${n / 2 + 1} is ${num(free)}A above it. The gap is ${num(free - last)}A = ${num(gap)} eV${wave ? `, and 1,240 ÷ ${num(gap)} = ${num(value)} nm` : ""}.` },
        wrong: [
          { value: wave ? 1240 / (gap / 2) : gap / 2, why: "That's only the distance from the filled level up to E₀. The free level is just as far above it.", mistake: "one-part-only", work: [`${num(-last)} × ${A} = ${num(gap / 2)} eV`] },
          { value: wave ? 1240 / (4 * A * Math.cos((180 * RAD) / (n + 1))) : 4 * A * Math.cos((180 * RAD) / (n + 1)), why: "That's the step from the lowest level to the highest. The shortest jump starts at the last filled level.", mistake: "all-at-bottom" },
          { value: wave ? 1240 / naive : naive, why: `You divided by the ${n} atoms. The string has ${n + 1} steps.`, mistake: "atoms-for-steps", work: [`${n / 2} × 180° ÷ ${n} = 90° would be right at E₀`, `the next level then gives ${num(naive)} eV`] },
          ...(wave ? [{ value: gap, why: "That's the energy in eV. The question asks for the wavelength.", mistake: "stopped-early" }] : [{ value: free - last, why: `That's the number of links. Each one is ${A} eV.`, mistake: "stopped-early" }]),
        ],
        typed: { unit: wave ? "nm" : "eV", hint: `${capital(COUNT[n])} electrons fill ${COUNT[n / 2]} levels. So which two levels matter, and what are their angles?` },
        solution: [`${capital(COUNT[n])} electrons, two to a level, fill ${upTo(n / 2)}.`, `The string has ${n + 1} steps. Level ${n / 2} has the angle ${n / 2} × 180° ÷ ${n + 1} = ${num(deg, 4)}°, so it's at −2A × ${num(Math.cos(deg * RAD))} = −${num(-last)}A.`, `Level ${n / 2 + 1} is just as far above E₀. So the gap is 2 × ${num(-last)}A = ${num(free - last)}A = ${num(gap)} eV.`, ...(wave ? [`1,240 ÷ ${num(gap)} = ${num(value)} nm.`] : [])],
        sense: `Two atoms alone would need 2A = ${num(2 * A)} eV. A longer chain should need less, and it does.`,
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
        question: `An electron runs along a chain of ${COUNT[n]} atoms, in level number ${s}. What is the chance of finding it at atom ${j}, in percent? (The squares of the heights, sin², at all ${COUNT[n]} atoms add up to ${num(sum)}.)`,
        right: { value, why: `The height at atom ${j} is sin (${j} × ${s} × 180° ÷ ${n + 1}) = sin ${num(deg, 4)}°, and its square is ${num(sin2)}. Divided by ${num(sum)}, that's ${num(value)}%.` },
        wrong: [
          { value: 100 * sin2, why: "Then all the chances together would be more than 1. You have to divide by the sum of the squares.", mistake: "stopped-early", work: [`sin² ${num(deg, 4)}° = ${num(sin2)}`] },
          { value: 100 / n, why: "You gave every atom the same share. In a chain the wave is higher at some atoms than at others.", mistake: "grows-evenly", work: [`1 ÷ ${n} = ${num(1 / n)}`] },
          { value: (100 * Math.sin(((180 * s * j) / n) * RAD) ** 2 * 2) / n, why: `You divided the 180° by ${n}. The string has ${n + 1} steps, because it ends one step beyond the atoms.`, mistake: "atoms-for-steps", work: [`${j} × ${s} × 180° ÷ ${n} = ${num((180 * s * j) / n)}°`] },
          { value: (100 * Math.abs(Math.sin(deg * RAD))) / sum, why: "The height itself isn't a chance. Its square is.", mistake: "one-part-only", work: [`${num(Math.abs(Math.sin(deg * RAD)))} ÷ ${num(sum)} = ${num(Math.abs(Math.sin(deg * RAD)) / sum)}`] },
        ].filter((w) => w.value > 0.5),
        typed: { unit: "%", hint: "Draw the string with one step more than there are atoms. How high is it above this atom? Square that, and divide by the sum." },
        solution: [`The string has ${n + 1} steps and ${s === 1 ? "one loop" : `${COUNT[s]} loops`}, so ${s} × 180° ÷ ${n + 1} = ${num((180 * s) / (n + 1), 4)}° at each step.`, `Atom ${j} is ${j === 1 ? "one step" : `${COUNT[j]} steps`} in, so its height is sin ${num(deg, 4)}° = ${num(Math.sin(deg * RAD))}.`, `The square of that is ${num(sin2)}.`, `All the chances have to add up to 1, so divide by ${num(sum)}. That gives ${num(value / 100)}, or ${num(value)}%.`],
        sense: `If the electron were spread evenly, it would be ${num(100 / n)}%. ${value > 105 / n ? "Here the wave is high." : value < 95 / n ? "Here the wave is low." : "Here it comes out about the same."}`,
        proof: () => 100 * states(n, false)[s - 1].at[j - 1] ** 2,
      });
    }
    if (kind === "charge") {
      const [atoms, e] = r.pick([[3, 2], [3, 4], [5, 4], [5, 6], [5, 2], [4, 2], [4, 6], [6, 4]] as const), j = r.int(1, atoms), own = (s: number) => round((2 / (atoms + 1)) * round(Math.sin((180 * s * j * RAD) / (atoms + 1)), 12) ** 2, 12) * (((s * j) % (atoms + 1)) ? 1 : 0), value = Array.from({ length: e / 2 }, (_, i) => 2 * own(i + 1)).reduce((a, b) => a + b, 0), who = r.pick(["a dye", "a charged molecule", "a molecule on a surface"]);
      if (value < 0.05) return null;
      const parts = Array.from({ length: e / 2 }, (_, i) => own(i + 1));
      return asked(r, {
        question: `The chain in ${who} has ${COUNT[atoms]} atoms and holds ${COUNT[e]} leftover electrons in its lowest levels. How many of them are at atom ${j} on average? (In level s the chance at atom j is 2/(N + 1) × sin² (s × j × 180° ÷ (N + 1)).)`,
        right: { value, why: `${capital(upTo(e / 2))} with two electrons${e === 2 ? "" : " each"}: ${parts.map((p) => `2 × ${num(p)}`).join(" + ")} = ${num(value)}.` },
        wrong: [
          { value: value / 2, why: "You counted one electron in each level. There are two, with opposite spins.", mistake: "one-per-level", work: [parts.length === 1 ? `1 × ${num(value / 2)}` : `${parts.map((p) => num(p)).join(" + ")} = ${num(value / 2)}`] },
          { value: e / atoms, why: "You shared the electrons evenly. But when there isn't exactly one for each atom, the charge is uneven.", mistake: "grows-evenly", work: [`${e} ÷ ${atoms} = ${num(e / atoms)}`] },
          { value: e * parts[0], why: "You put all of them into the lowest level. It holds two.", mistake: "all-at-bottom", work: [`${e} × ${num(parts[0])} = ${num(e * parts[0])}`] },
          { value: 2 * parts[parts.length - 1], why: "That's the highest level alone. The electrons below it are at this atom too.", mistake: "one-part-only", work: [`2 × ${num(parts[parts.length - 1])} = ${num(2 * parts[parts.length - 1])}`] },
          { value: 1, why: "That's true when there's one electron for each atom, but here there isn't.", mistake: "one-part-only" },
        ].filter((w) => w.value > 0.01),
        typed: { unit: "electrons", hint: "Which levels are filled? Find the chance at this atom for each of them, and count two electrons for each." },
        solution: [e === 2 ? "There are two electrons, and level 1 has room for both." : `${capital(COUNT[e])} electrons fill ${upTo(e / 2)}, two in each.`, `Chance at atom ${j}: ${parts.map((p, i) => `level ${i + 1}: 2/${atoms + 1} × sin² ${num((180 * (i + 1) * j) / (atoms + 1), 4)}° = ${num(p)}`).join(", ")}.`, `With two electrons in each: ${parts.map((p) => `2 × ${num(p)}`).join(" + ")} = ${num(value)}.`],
        sense: value < 0.97 ? `Uncharged atoms would have one each. So about ${num(1 - value, 2)} of an electron is missing here, and this atom is a bit positive. Chemists use this to guess where a molecule will be attacked.` : value > 1.03 ? `Uncharged atoms would have one each. So there's about ${num(value - 1, 2)} of an extra electron here, and this atom is a bit negative. Chemists use this to guess where a molecule will be attacked.` : "That's one, just as in an uncharged atom. So the charge of the molecule is on the other atoms.",
        proof: () => { const all = states(atoms, false); let sum = 0; for (let i = 0; i < e; i++) sum += all[Math.floor(i / 2)].at[j - 1] ** 2; return sum; },
      });
    }
    const m = r.pick([4, 6, 8]), j = r.int(1, m - 1), at = (s: number, i: number) => Math.sqrt(2 / (m + 1)) * Math.sin((180 * s * i * RAD) / (m + 1)), products = Array.from({ length: m / 2 }, (_, i) => round(at(i + 1, j) * at(i + 1, j + 1), 12)).map((x) => (Math.abs(x) < 1e-9 ? 0 : x)), order = 2 * products.reduce((a, b) => a + b, 0), value = 2 * order * A;
    return asked(r, {
      question: `In a chain of ${COUNT[m]} carbons, ${COUNT[m]} leftover electrons fill the lowest ${COUNT[m / 2]} levels. If you multiply the amplitudes at atoms ${j} and ${j + 1}, you get ${products.map((p) => num(p)).join(", ")} in these levels. On the bond between the two atoms, each electron saves 2A times this product. How much do all of them save there? Take A = ${A} eV.`,
      right: { value, why: `Two electrons in each level: 2 × 2A × (${products.map((p, i) => (i ? `${p < 0 ? "−" : "+"} ${num(Math.abs(p))}` : num(p))).join(" ")}) = ${num(2 * order)}A = ${num(value)} eV.` },
      wrong: [
        { value: value / 2, why: "You counted one electron in each level. There are two.", mistake: "one-per-level", work: [`2A × ${num(order / 2)} = ${num(value / 2)} eV`] },
        ...(products.some((p) => p < 0) ? [{ value: 4 * A * products.reduce((a, b) => a + Math.abs(b), 0), why: "You added all the products as if they were positive. Where the wave changes sign between the two atoms, it weakens the bond.", mistake: "lost-sign", work: [`with ${products.map((p) => num(Math.abs(p))).join(" + ")}`] }] : []),
        { value: 2 * order, why: `That's the number of links. Each one is ${A} eV.`, mistake: "stopped-early" },
        { value: 2 * A, why: "That's what a separate double bond saves. Here the electrons are shared among all the bonds.", mistake: "tied-to-place", work: [`2 × ${A} = ${num(2 * A)} eV`] },
      ],
      typed: { unit: "eV", hint: "Add the products with their signs. Then count two electrons for each level, and 2A for each product." },
      solution: ["A hop takes two atoms, so the saving belongs to the bonds. Each electron saves 2A × left amplitude × right amplitude.", `Add the products of the filled levels with their signs: ${num(order / 2)}.`, `Two electrons in each level: 2 × 2A × ${num(order / 2)} = ${num(2 * order)}A.`, `${num(2 * order)} × ${A} = ${num(value)} eV.`],
      sense: `A full double bond would save 2A = ${num(2 * A)} eV, and a plain single bond nothing. ${j % 2 ? "This bond is still a lot like a double one." : "So this bond is about halfway between the two."}`,
      proof: () => { const all = states(m, false); let sum = 0; for (let i = 0; i < m; i++) { const { at: c } = all[Math.floor(i / 2)]; sum += 2 * A * c[j - 1] * c[j]; } return sum; },
    });
  },
};

/** The lowest energy of an electron in a box 1 nm long, in eV, from Planck's constant and its mass: one loop, wavelength 2 nm, momentum h/2 nm. */
const BOX = 0.376;
const inBox = (loops: number, long: number) => { const wave = ((2 * long) / loops) * 1e-9, p = PLANCK / wave; return (p * p) / (2 * ELECTRON) / CHARGE; };
const photonEnergy = (nm: number) => (PLANCK * 2.998e8) / (nm * 1e-9) / CHARGE;
/** What is left of white light when this color is taken away. */
const left = (nm: number) => (nm < 380 ? "clear, because our eyes don't miss the ultraviolet" : nm < 440 ? "yellow" : nm < 490 ? "orange" : nm < 560 ? "red or purple" : nm < 590 ? "violet" : nm < 640 ? "blue-green" : nm < 750 ? "green" : "nearly clear, because our eyes don't miss the infrared");

const box: Idea = {
  id: "box", name: "A molecule as a box",
  spot: "Electrons run freely in a box, or along a molecule of a given length. You're asked for a level, or for the color of light that lifts an electron.",
  teach: [
    "When you blow into a tube, only certain tones sound, because the wave has to fit. An electron between two walls follows the same rule: one half wave, two, three, always a whole number n of loops. So the wavelength is 2L/n.",
    "Momentum is Planck's constant divided by the wavelength. Twice the loops means half the wavelength, so twice the momentum, and the energy goes as the momentum squared. So the levels are 1, 4, 9, 16, 25 times the lowest one. The steps between them are 3, 5, 7, 9, so they keep growing.",
    "Length works the other way. In a box twice as long, every wave is twice as long, the momenta are cut in half, and all the energies drop to a quarter. For 1 nm the lowest level is 0.376 eV, and for 2 nm it's only 0.094.",
    "To find the color of a dye, first put in the electrons, two to a level. With 8 electrons, 4 levels are full. Light lifts one from level 4 to level 5, so it has to bring 25 − 16 = 9 times the lowest energy. It doesn't have to bring all the energy of level 5, because the electron already has the energy of level 4.",
  ],
  see: {
    demo: { plot: "well" },
    guess: "Go from state 1 to state 2 and then to state 3. How many loops does the wave have? And what do you expect for the energy of state 3: three times the lowest, or more?",
    saw: "Each step adds one loop, and the energies are 1, 4 and 9 times the lowest. So the step from 2 to 3 is five times the lowest energy, while the step before it was only three times.",
  },
  plan: [
    "How many levels do the electrons fill? Half their number.",
    "Find the last filled level n and the first free one, n + 1.",
    "The step is ((n + 1)² − n²) times the lowest energy.",
    "The lowest energy goes as one over the length squared, and it's 0.376 eV for 1 nm.",
    "The wavelength of the light in nanometers is 1,240 ÷ eV.",
  ],
  say: {
    ask: "Two dyes are alike, except that one has a longer chain. Why does the longer one absorb redder light?",
    points: ["The electrons run along the whole chain, like waves in a box", "In a longer box all the waves are longer and have less energy", "So the step from the last filled level to the next is smaller", "Red photons have less energy than blue ones"],
    model: "The electrons move along the whole chain, like waves in a box. In a longer box each wave is longer, so its momentum and its energy are smaller, and the levels are closer together. A longer chain also has more electrons, but the step from the last filled level to the next one still gets smaller. So a photon with less energy is enough, and that means redder light.",
  },
  step: "A chain as a box",
  before: { lesson: "waves-and-particles", what: "that momentum is Planck's constant divided by the wavelength, and that only waves that fit are allowed" },
  make: (r, lvl): Made | null => {
    const thing = r.pick(["a dye molecule", "a row of metal atoms on a surface", "a long flat molecule", "a chain of carbon atoms"]);
    if (lvl === 1) {
      const kind = r.pick(["level", "level", "step", "long"] as const), one = r.pick([0.02, 0.03, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), n = r.int(2, 7);
      if (kind === "long") {
        const f = r.pick([2, 3, 4, 5]), longer = r.chance(0.6), base = r.pick(longer ? [0.4, 0.8, 1.2, 1.6, 2, 3.6] : [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5]), value = longer ? base / f / f : base * f * f;
        if (value > 6) return null;
        return asked(r, {
          question: `In ${thing}, the lowest level of an electron is ${base} eV above the bottom. How high is it in a box that's ${f} times ${longer ? "longer" : "shorter"}?`,
          right: { value, why: `The wave is ${f} times ${longer ? "longer" : "shorter"}, so the momentum is ${f} times ${longer ? "smaller" : "larger"} and the energy ${f * f} times ${longer ? "smaller" : "larger"}: ${num(value)} eV.` },
          wrong: [
            { value: longer ? base / f : base * f, why: "You let the energy change evenly with the length. It goes as the square of the momentum.", mistake: "grows-evenly", work: [`${base} ${longer ? "÷" : "×"} ${f} = ${num(longer ? base / f : base * f)} eV`] },
            { value: longer ? base * f * f : base / f / f, why: `It went the wrong way. In a ${longer ? "longer" : "shorter"} box the wave is ${longer ? "longer, and long waves have little" : "shorter, and short waves have a lot of"} energy.`, mistake: "upside-down", work: [`${base} ${longer ? "×" : "÷"} ${f * f} = ${num(longer ? base * f * f : base / f / f)} eV`] },
            { value: base, why: "The electron is the same, but its wave has to fit into a different box.", mistake: "tied-to-place" },
          ],
          typed: { unit: "eV", hint: "What happens to the wavelength, then to the momentum, then to its square?" },
          solution: [`The lowest wave is one loop, and its wavelength is twice the length of the box. So it gets ${f} times ${longer ? "longer" : "shorter"}, and the momentum gets ${f} times ${longer ? "smaller" : "larger"}.`, `The energy goes as the square: ${base} ${longer ? "÷" : "×"} ${f * f} = ${num(value)} eV.`],
          sense: longer ? "More room means less energy. That's why electrons save energy by spreading out." : "Less room means more energy. That's why matter is hard to squeeze.",
          proof: () => { const L = Math.sqrt(inBox(1, 1) / base); return inBox(1, longer ? L * f : L / f); },
        });
      }
      const step = kind === "step", value = (step ? 2 * n + 1 : n * n) * one;
      return asked(r, {
        question: `The lowest level of an electron in ${thing} is ${num(one)} eV, and level n has n² times that. ${step ? `How much energy does it take to lift it from level ${n} to level ${n + 1}?` : `How high is level ${n}?`}`,
        right: { value, why: step ? `(${n + 1}² − ${n}²) × ${num(one)} = ${2 * n + 1} × ${num(one)} = ${num(value)} eV.` : `${n}² × ${num(one)} = ${n * n} × ${num(one)} = ${num(value)} eV.` },
        wrong: step
          ? [
              { value: one, why: "You made all the steps equal. They grow, because the levels go as the square.", mistake: "grows-evenly" },
              { value: (n + 1) ** 2 * one, why: `That's the height of level ${n + 1}. The electron already has the energy of level ${n}.`, mistake: "wrong-zero", work: [`${(n + 1) ** 2} × ${num(one)} = ${num((n + 1) ** 2 * one)} eV`] },
              { value: n * n * one, why: "That's what the electron has before the jump.", mistake: "stopped-early", work: [`${n * n} × ${num(one)} = ${num(n * n * one)} eV`] },
            ]
          : [
              { value: n * one, why: "You let it grow evenly with the number of loops. The momentum does that, but the energy goes as its square.", mistake: "grows-evenly", work: [`${n} × ${num(one)} = ${num(n * one)} eV`] },
              { value: (2 * n - 1) * one, why: `That's only the last step, from level ${n - 1} to level ${n}.`, mistake: "stopped-early", work: [`${2 * n - 1} × ${num(one)} = ${num((2 * n - 1) * one)} eV`] },
              { value: one / n / n, why: "You divided. More loops mean shorter waves, and those have more energy.", mistake: "upside-down", work: [`${num(one)} ÷ ${n * n} = ${num(one / n / n)} eV`] },
            ],
        typed: { unit: "eV", hint: step ? "Work out both levels, then take the difference." : "With this many loops, how many times larger is the momentum? And the energy?" },
        solution: step ? [`Level ${n} is at ${n * n} × ${num(one)} = ${num(n * n * one)} eV, level ${n + 1} at ${(n + 1) ** 2} × ${num(one)} = ${num((n + 1) ** 2 * one)} eV.`, `The difference is ${num(value)} eV.`] : [`With ${COUNT[n]} loops the wave is ${n} times shorter, so the momentum is ${n} times larger.`, `The energy goes as the square of that: ${n * n} × ${num(one)} = ${num(value)} eV.`],
        sense: step ? `The step before it was smaller, only ${2 * n - 1} times the lowest energy.` : `For comparison, the level below it is at ${num((n - 1) ** 2 * one)} eV.`,
        proof: () => { const L = Math.sqrt(inBox(1, 1) / one); return step ? inBox(n + 1, L) - inBox(n, L) : inBox(n, L); },
      });
    }
    const e = 2 * r.int(2, lvl === 2 ? 6 : 7), n = e / 2;
    if (lvl === 2) {
      const one = r.pick([0.08, 0.1, 0.12, 0.15, 0.18, 0.2, 0.22, 0.25, 0.3, 0.35]), step = (2 * n + 1) * one, wave = r.chance(0.4), value = wave ? 1240 / step : step;
      if (step < 1 || step > 5) return null;
      return asked(r, {
        question: `${capital(COUNT[e] ?? String(e))} electrons share ${thing}. The lowest level is ${num(one)} eV, and level n has n² times that. ${wave ? "What is the longest wavelength of light that lifts an electron to a free level, in nanometers? (The energy of a photon in eV is 1,240 ÷ its wavelength in nm.)" : "What energy of light lifts an electron from the last filled level to the next?"}`,
        right: { value, why: `${e} electrons fill ${n} levels. (${n + 1}² − ${n}²) × ${num(one)} = ${num(step)} eV${wave ? `, and 1,240 ÷ ${num(step)} = ${num(value)} nm` : ""}.` },
        wrong: [
          { value: wave ? 1240 / ((2 * e + 1) * one) : (2 * e + 1) * one, why: `You gave each electron a level of its own and went from ${e} to ${e + 1}. Two fit into each level.`, mistake: "one-per-level", work: [`(${e + 1}² − ${e}²) × ${num(one)} = ${num((2 * e + 1) * one)} eV`] },
          { value: wave ? 1240 / ((n + 1) ** 2 * one) : (n + 1) ** 2 * one, why: `That's the whole height of level ${n + 1}. The electron already has the energy of level ${n}.`, mistake: "wrong-zero", work: [`${(n + 1) ** 2} × ${num(one)} = ${num((n + 1) ** 2 * one)} eV`] },
          { value: wave ? 1240 / (3 * one) : 3 * one, why: "You lifted an electron from level 1 to level 2. Both seats in level 2 are taken.", mistake: "all-at-bottom", work: [`(2² − 1²) × ${num(one)} = ${num(3 * one)} eV`] },
          { value: wave ? 1240 / one : one, why: "You made every step equal to the lowest energy. The steps grow as you go up.", mistake: "grows-evenly" },
        ],
        typed: { unit: wave ? "nm" : "eV", hint: `How many levels do ${e} electrons fill? So which level does the jump start from, and where does it end?` },
        solution: [`With two electrons to a level, ${e} electrons fill ${upTo(n)}.`, `The next free one is level ${n + 1}. The step is (${(n + 1) ** 2} − ${n * n}) × ${num(one)} = ${2 * n + 1} × ${num(one)} = ${num(step)} eV.`, wave ? `1,240 ÷ ${num(step)} = ${num(value)} nm.` : `That's exactly what a photon has to bring, ${num(step)} eV.`],
        sense: `Photons of visible light have 1.7 to 3.2 eV. ${step > 3.2 ? "So this is ultraviolet, and the substance looks clear." : step < 1.7 ? "So this is infrared, and your eye doesn't notice it." : `So this one is visible, and what's left over looks ${left(1240 / step)}.`}`,
        proof: () => { const L = Math.sqrt(inBox(1, 1) / one), s = inBox(n + 1, L) - inBox(n, L); return wave ? (PLANCK * 2.998e8) / (s * CHARGE) / 1e-9 : s; },
      });
    }
    const kind = r.pick(["color", "color", "length", "grow"] as const), L = r.pick([0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2]), step = ((2 * n + 1) * BOX) / L ** 2, nm = 1240 / step;
    if (nm < 250 || nm > 900 || L < 0.1 * e + 0.2 || L > 0.2 * e + 0.4) return null;
    if (kind === "color") return asked(r, {
      question: `${capital(COUNT[e] ?? String(e))} leftover electrons run freely along a chain molecule ${num(L)} nm long. In a box of 1 nm the lowest level of an electron is 0.376 eV. At which wavelength does the molecule absorb light, in nanometers? (The energy of a photon in eV is 1,240 ÷ its wavelength in nm.)`,
      right: { value: nm, why: `The lowest level is 0.376 ÷ ${num(L)}² = ${num(BOX / L ** 2)} eV. The step from level ${n} to ${n + 1} is ${2 * n + 1} times that, ${num(step)} eV, and 1,240 ÷ ${num(step)} = ${num(nm)} nm.` },
      wrong: [
        { value: nm / L, why: "You divided by the length only once. The momentum goes as one over the length, and the energy as the square of that.", mistake: "grows-evenly", work: [`0.376 ÷ ${num(L)} = ${num(BOX / L)} eV`] },
        { value: (1240 * L ** 2) / ((2 * e + 1) * BOX), why: "You gave each electron a level of its own. Two fit into each level.", mistake: "one-per-level", work: [`from level ${e} to ${e + 1}: ${2 * e + 1} times the lowest`] },
        { value: (1240 * L ** 2) / ((n + 1) ** 2 * BOX), why: `You used the whole height of level ${n + 1}. Only the step from level ${n} counts.`, mistake: "wrong-zero", work: [`${(n + 1) ** 2} × ${num(BOX / L ** 2)} = ${num(((n + 1) ** 2 * BOX) / L ** 2)} eV`] },
        { value: 1240 / ((2 * n + 1) * BOX * L * L), why: "It went the wrong way. A longer box has lower levels, so divide by the square of the length.", mistake: "upside-down", work: [`0.376 × ${num(L)}² = ${num(BOX * L * L)} eV`] },
      ],
      typed: { unit: "nm", hint: "Find the lowest level for this length, then the step from the last filled level to the next, and then the photon." },
      solution: [`The lowest level is 0.376 ÷ ${num(L)}² = ${num(BOX / L ** 2)} eV.`, `${e} electrons fill ${n} levels, so the jump goes from ${n} to ${n + 1}: ${(n + 1) ** 2} − ${n * n} = ${2 * n + 1}.`, `${2 * n + 1} × ${num(BOX / L ** 2)} = ${num(step)} eV.`, `1,240 ÷ ${num(step)} = ${num(nm)} nm.`],
      sense: `The molecule takes this out of white light, so it looks ${left(nm)}.`,
      proof: () => (PLANCK * 2.998e8) / ((inBox(n + 1, L) - inBox(n, L)) * CHARGE) / 1e-9,
    });
    if (kind === "length") {
      const seen = round(nm, 2), long = Math.sqrt(((2 * n + 1) * BOX * seen) / 1240);
      return asked(r, {
        question: `A dye absorbs light of ${seen} nm. In its chain, ${COUNT[e] ?? e} leftover electrons run freely, as in a box, and all the bonds are alike. How long is the box, in nanometers? (In a box of 1 nm the lowest level is 0.376 eV. The energy of a photon in eV is 1,240 ÷ its wavelength in nm.)`,
        right: { value: long, why: `The photon brings ${num(1240 / seen)} eV, and that's ${2 * n + 1} times the lowest level. So the lowest level is ${num(1240 / seen / (2 * n + 1))} eV, and L² = 0.376 ÷ ${num(1240 / seen / (2 * n + 1))} = ${num(long * long)}.` },
        wrong: [
          { value: long * long, why: "That's the square of the length. You still have to take the root.", mistake: "stopped-early", work: [`0.376 ÷ ${num(1240 / seen / (2 * n + 1))} = ${num(long * long)}`] },
          { value: Math.sqrt((BOX * seen) / 1240), why: `You used the photon as the lowest level itself. It's the step from level ${n} to level ${n + 1}.`, mistake: "wrong-zero", work: [`√(0.376 ÷ ${num(1240 / seen)}) = ${num(Math.sqrt((BOX * seen) / 1240))}`] },
          { value: Math.sqrt(((2 * e + 1) * BOX * seen) / 1240), why: "You gave each electron a level of its own. Two fit into each level.", mistake: "one-per-level", work: [`step ${2 * e + 1} times the lowest`] },
        ],
        typed: { unit: "nm", hint: "Work backward from the photon to the step, then to the lowest level, then to the length." },
        solution: [`The photon brings 1,240 ÷ ${seen} = ${num(1240 / seen)} eV.`, `${e} electrons fill ${n} levels, so this is the step from ${n} to ${n + 1}, which is ${2 * n + 1} times the lowest level.`, `The lowest level is ${num(1240 / seen)} ÷ ${2 * n + 1} = ${num(1240 / seen / (2 * n + 1), 4)} eV.`, `It goes as one over the length squared: L² = 0.376 ÷ ${num(1240 / seen / (2 * n + 1), 4)} = ${num(long * long)}, so L = ${num(long)} nm.`],
        sense: `Two carbons in a chain are about 0.14 nm apart. So this is a chain of about ${num(long / 0.14, 1)} atoms, a normal size for a dye.`,
        proof: () => solve((x) => inBox(n + 1, x) - inBox(n, x) - photonEnergy(seen), 0.2, 10),
      });
    }
    const add = 0.28, L2 = L + add, nm2 = (1240 * L2 ** 2) / ((2 * n + 3) * BOX);
    return asked(r, {
      question: `${capital(COUNT[e] ?? String(e))} leftover electrons run freely along a dye molecule ${num(L)} nm long. A chemist adds two more carbons, which makes the chain 0.28 nm longer and brings two more electrons. By how many nanometers does the light it absorbs move toward red? (In a box of 1 nm the lowest level is 0.376 eV. The energy of a photon in eV is 1,240 ÷ its wavelength in nm.)`,
      right: { value: nm2 - nm, why: `Before: ${2 * n + 1} × 0.376 ÷ ${num(L)}² = ${num(step)} eV, or ${num(nm)} nm. After: ${2 * n + 3} × 0.376 ÷ ${num(L2)}² = ${num(1240 / nm2)} eV, or ${num(nm2)} nm.` },
      wrong: [
        { value: (1240 * L2 ** 2) / ((2 * n + 1) * BOX) - nm, why: `You left out the two new electrons. They fill one more level, so the jump goes from level ${n + 1} to ${n + 2}.`, mistake: "one-part-only", work: [`${2 * n + 1} × 0.376 ÷ ${num(L2)}² = ${num(((2 * n + 1) * BOX) / L2 ** 2)} eV`] },
        { value: nm2, why: "That's the new wavelength. The question asks how far it has moved.", mistake: "wrong-zero" },
        { value: (nm * L2) / L - nm, why: "You let the wavelength grow evenly with the length. Work it out from the energies instead.", mistake: "grows-evenly", work: [`${num(nm)} × ${num(L2)} ÷ ${num(L)} = ${num((nm * L2) / L)} nm`] },
        { value: 1240 / Math.abs(step - 1240 / nm2), why: "You turned the difference between the two energies into a wavelength. But 1,240 ÷ eV only works for the energy of one photon. Find the two wavelengths first, then subtract.", mistake: "grows-evenly", work: [`${num(step, 5)} − ${num(1240 / nm2, 5)} = ${num(step - 1240 / nm2)} eV`, `1,240 ÷ ${num(step - 1240 / nm2)} = ${num(1240 / Math.abs(step - 1240 / nm2))} nm`] },
      ],
      typed: { unit: "nm", hint: "Work out the wavelength twice, before and after. Remember that there are two more electrons." },
      solution: [`Before, ${e} electrons fill ${n} levels, so the step is ${2 * n + 1} × 0.376 ÷ ${num(L)}² = ${num(step)} eV. That's ${num(nm)} nm.`, `After, the box is ${num(L2)} nm long and ${e + 2} electrons fill ${n + 1} levels.`, `The step is now ${2 * n + 3} × 0.376 ÷ ${num(L2)}² = ${num(1240 / nm2)} eV. That's ${num(nm2)} nm.`, `So the light has moved by ${num(nm2)} − ${num(nm)} = ${num(nm2 - nm)} nm.`],
      sense: "In real dyes of this kind it's about 100 nm each time. That's pretty good for such a simple picture.",
      proof: () => { const at = (loops: number, long: number) => (PLANCK * 2.998e8) / ((inBox(loops + 1, long) - inBox(loops, long)) * CHARGE) / 1e-9; return at(n + 1, L2) - at(n, L); },
    });
  },
};

const whyItWorks: Idea = {
  id: "why-it-works", name: "Why we can treat them one by one", concept: true,
  spot: "The question asks why particles that push hard on each other move almost freely, what a filled shell does, or where the picture of single particles breaks down.",
  teach: [
    "Two electrons in empty space throw each other far off course. But put them into a metal with billions of others, and they glide past each other. How can more company make them freer? Think of a theater with every seat taken. Two people in the middle can push each other as hard as they like, but neither has anywhere to go, so afterward both sit where they sat before.",
    "For electrons the seats are states. In a collision, both have to land in states that are free. Deep down there aren't any, and the energy of a small bump doesn't lift them to the top. Only the few near the top can be moved at all. So most collisions don't happen, even though the push is strong.",
    "And we haven't forgotten the steady part of the push. Every electron feels the average of all the others, like a smooth fog of charge, and that shifts the levels. All we leave out is that they dodge each other.",
    "The same trick gives us the shells of atoms and nuclei. If a group of levels is just full and the next one is far above, you get something calm, like helium, neon, or a nucleus with 8 or 20 protons. And the trick fails where the electrons act together: in superconductors, where they pair up, and in some oxides, where each one stays at home to avoid the others.",
  ],
  see: {
    demo: { plot: "takeone" },
    guess: "In this picture an atom is calm when a group of levels is just full. Go through the elements 8, 9, 10 and 11 and read how hard it is to take one electron away. Where do you expect the big jump?",
    saw: "It climbs from 13.6 to 17.4 to 21.6 eV at neon, with 10 electrons, and then drops to 5.1 at sodium. Ten electrons fill two groups completely, and the eleventh is alone in the next one. Go on to 18 and 19, and you'll see it again.",
  },
  plan: [
    "Ask which states are taken and which are free.",
    "Compare the energy that's offered with the distance to the first free state.",
    "Remember the fog: the average push of the others is already included in the levels.",
    "Ask whether the particles have a reason to dodge each other or to pair up. If they do, the picture fails.",
  ],
  say: {
    ask: "Electrons push each other away strongly. So why does a copper wire behave as if they didn't notice each other?",
    points: ["The average push of all the others is already included in the levels", "To be thrown off course, both electrons need free states to land in", "Nearly all the states around them are taken", "So most collisions can't happen, no matter how strong the push is"],
    model: "They do push, and strongly. But the average of that push is already included in the levels each one moves in. What could still happen is that two of them collide and throw each other off course. For that, both would have to land in free states, and in a metal nearly all the states nearby are taken. So the exclusion principle rules out most collisions, and each electron runs along almost as if it were alone.",
  },
  step: "Why copper's electrons ignore the heat",
  before: { lesson: "identical-particles", what: "why two electrons can't be in the same state, and what bosons do instead" },
  make: fromCases({
    1: [
      (r) => {
        const metal = r.pick(["copper", "silver", "sodium", "gold"]);
        return {
          question: `${capital(metal)} has one free electron for each atom, so the electrons are packed closely and push on each other with several eV. Still, each one runs along almost as if it were alone. What is the main reason?`,
          right: ["A collision needs free states to land in, and there are hardly any", "The exclusion principle rules out most of the collisions that the push could cause."],
          wrong: [["At this distance the push between them is too weak to make any difference", "Several eV is hundreds of times what heat offers. The push is strong, but there's no free place to push them to.", "push-is-weak"], ["They're so fast that the push has no time to throw them off", "Fast charges push each other as well. In an empty tube, two electrons this close would throw each other off course.", "push-is-weak"]],
          solution: ["The push is strong, so weakness can't be the reason.", "In a collision both electrons change their states, and both new states have to be free.", "In a metal nearly all the states up to the highest filled level are taken. So most pairs have nowhere to go, and the collision doesn't happen."],
          sense: "The average push of all the others isn't lost. It's already included in the levels.",
          because: "If you give them room, they do collide. The few electrons that get lifted far above the crowd quickly lose their energy to the others.",
        };
      },
      (r) => {
        const [gas, n, next, m] = r.pick([["Neon", 10, "sodium", 11], ["Helium", 2, "lithium", 3], ["Argon", 18, "potassium", 19]] as const);
        return {
          question: `${gas} has ${n} electrons and hardly reacts with anything. ${capital(next)} has ${m}, only one more, and it reacts fiercely. Why does one electron make such a difference?`,
          right: [`${n} electrons fill a group of levels, and the next has to go far up`, `Electron number ${m} is alone in the next group. It's held only weakly there and is easy to give away.`],
          wrong: [[`The nucleus of ${next} pulls on its electrons less strongly than that of ${gas.toLowerCase()}`, `It has one more proton, so it pulls more strongly. But the last electron has to go into a higher level.`, "one-part-only"], [`${gas} atoms are held together by a stronger push between the electrons`, "The push drives electrons apart, so it doesn't hold anything together. What matters is which levels are full.", "one-part-only"]],
          solution: ["Each electron moves in the field of the nucleus and the average of the other electrons.", `The levels come in groups with wide gaps between them. With ${n} electrons a group is exactly full.`, `There's no place left there for the next electron. It goes into the next group, far above, and is held weakly.`],
          sense: gas === "Helium" ? "It takes 24.6 eV to pull an electron off helium, but only 5.4 for lithium." : gas === "Neon" ? "It takes 21.6 eV to pull an electron off neon, but only 5.1 for sodium." : "It takes 15.8 eV to pull an electron off argon, but only 4.3 for potassium.",
          because: `Take one electron away from ${next}, and the ion that's left has ${n} electrons. It's as calm as ${gas.toLowerCase()}, and a second electron is very hard to remove.`,
        };
      },
      (r) => {
        const places = r.pick([10, 100, 1000]), n = r.pick([5, 10, 20]), zeros = n * Math.log10(places);
        return {
          question: `Suppose each electron could be in only ${num(places)} places. How many amplitudes does it take to write down the state of ${n} electrons that all push on each other?`,
          right: [`A 1 with ${zeros} zeros`, `It's ${num(places)} multiplied by itself ${n} times. Every place of the first electron can go with every place of the second, and so on, and each arrangement of all ${n} needs its own amplitude.`],
          wrong: [[`${num(n * places)}, which is ${n} × ${num(places)}`, "That would be enough if each electron had a state of its own. When they push on each other, the amplitude depends on where all of them are at once.", "grows-evenly"], [`${num(places)}, because the electrons are all alike`, "They're alike, but they aren't all in the same place. You need an amplitude for each way they can be arranged.", "one-part-only"]],
          solution: [`One electron has ${num(places)} places, so it needs ${num(places)} amplitudes.`, `With two, every place of the first can go with ${num(places)} of the second, so it's ${num(places)} × ${num(places)}.`, `With ${n} electrons you multiply ${num(places)} by itself ${n} times, and that's a 1 with ${zeros} zeros.`],
          sense: zeros > 15 ? "No computer can hold that. So we pretend that they move one by one, and then the first small number is enough." : "A big computer can still handle this. But each extra electron multiplies the work again.",
          because: `Try a small case. With 2 electrons and 3 places there are 3 × 3 = 9 arrangements, not 3 + 3 = 6. You can write them all down.`,
        };
      },
      (r) => {
        const what = r.pick(["an atom of iron", "a molecule of a dye", "a block of aluminum"]);
        return {
          question: `To find the levels of ${what}, we let each electron move alone. What do we do with the push of all the others?`,
          right: ["We put in its average, like a smooth fog of charge", "The steady part of the push shifts the levels, and we count it. All we leave out is how single electrons dodge each other."],
          wrong: [["We leave it out completely, because it's small", "It isn't small at all. For the outer electrons it cancels most of the pull of the nucleus, so without it the levels come out quite wrong.", "push-is-weak"], ["We don't need to worry, because the pushes from all sides cancel", "Deep inside a big even block they nearly do, together with the charge of the nuclei. But around a nucleus they don't, and the average tells us how much is left.", "one-part-only"]],
          solution: ["There are too many other electrons to follow one by one.", "But their average charge is a smooth cloud, and we can calculate how a cloud pushes.", "So each electron gets the field of the nuclei plus the cloud, and then it's a problem with only one particle."],
          sense: "What gets lost is that two electrons keep out of each other's way at every moment. A cloud pushes, but it doesn't dodge.",
          because: "In sodium the last electron feels mostly the pull of one charge and not of eleven, because the other ten electrons hide the rest. You only get that if you put their average in.",
        };
      },
    ],
    2: [
      (r) => {
        const [metal, deep] = r.pick([["copper", 7], ["silver", 5.5], ["gold", 5.5], ["aluminum", 11.7]] as const);
        return {
          question: `Little balls in a box all take up heat. The free electrons of ${metal} take up less than two percent of what the same number of balls would. Their levels are filled up to ${deep} eV. Why do they take so little?`,
          right: ["Only the ones near the top find a free state within reach", `At room temperature, heat offers about 0.025 eV. For an electron deep down, the first free state is up to ${deep} eV away.`],
          wrong: [["Electrons are so light that they can't hold much heat", "In a gas, light particles take up just as much heat as heavy ones. Each gets the same share.", "all-take-part"], ["They're tied to their atoms and don't move around", "Then the metal wouldn't conduct. They run through it freely, but most of them can't change their energy.", "tied-to-place"]],
          solution: [`The levels are filled up to ${deep} eV, and heat comes in portions of about 0.025 eV.`, "If an electron deep down took such a portion, it would land in a state that's taken, and that's forbidden.", `Only the ones within about 0.025 eV of the top can take it. That's a thin layer, less than one part in a hundred.`],
          sense: `0.025 ÷ ${deep} = ${num(0.025 / deep, 2)}, so a share below two percent is just what you'd expect.`,
          because: "If you warm the metal more, the layer that can take part gets thicker. So the electrons' share of the heat should grow in step with the temperature, and that's what we measure.",
        };
      },
      (r) => {
        const n = r.pick([2, 8, 20, 28, 50, 82]), who = r.pick(["protons", "neutrons"]);
        return {
          question: `Nuclei with ${n} ${who} are found to be extra stable. Yet protons and neutrons are packed tightly together, with huge forces between them. What does this tell us?`,
          right: [`Each one moves on its own orbit, and ${n} of them exactly fill a group`, "It's the same picture as for the electrons of an atom, with levels in groups and gaps between them."],
          wrong: [["The forces between them have to be small after all", "They're the strongest forces there are. But in a nucleus nearly all the states nearby are taken, so the particles hardly throw each other off course.", "push-is-weak"], [`${n} balls can be stacked into an especially tight pile, and that's stable`, "Then the best numbers would be the ones for piles of balls, and those are different. The stable numbers come from filled levels.", "tied-to-place"]],
          solution: ["Special numbers are a sign that something is exactly full.", "Let each particle move alone, in the average pull of all the others. Its levels then come in groups.", `Fill them two by two, and include whether the spin points along the orbit or against it. One of the groups is full at ${n}.`],
          sense: "It works for the same reason as in a metal, because a collision needs two free states to end in.",
          because: `Add one more particle to the ${n}, and it's held noticeably less tightly than the ones before. The same thing happens in atoms to the electron after a full shell.`,
        };
      },
      (r) => {
        const [name, odd] = r.pick([["oxygen-17, with 8 protons and 9 neutrons", "neutron"], ["fluorine-17, with 9 protons and 8 neutrons", "proton"], ["calcium-41, with 20 protons and 21 neutrons", "neutron"], ["scandium-41, with 21 protons and 20 neutrons", "proton"]] as const);
        return {
          question: `Take a nucleus of ${name}. Which particles decide how much the whole nucleus spins?`,
          right: [`Mostly the single last ${odd}`, "All the others are in pairs that turn in opposite directions, so they cancel."],
          wrong: [[`All of them equally, so with ${name.includes("17") ? 17 : 41} particles it spins very strongly`, "Particles of the same kind fill their states in pairs that turn in opposite directions, and those pairs contribute nothing.", "all-take-part"], ["None, because the turning always cancels in a nucleus", `It cancels in pairs. But here one ${odd} has no partner.`, "one-part-only"]],
          solution: ["Protons fill their levels two by two, and neutrons fill theirs.", "The two in a pair turn in opposite directions, so together they have no spin.", `Here the number of ${odd}s is odd, so one is left over. Its orbit and its spin decide the spin of the whole nucleus.`],
          sense: "Nuclei with even numbers of both kinds have no spin at all in their lowest state. We don't know a single exception.",
          because: `Add one more ${odd} and the odd one has a partner. The new nucleus, in its lowest state, has no spin at all.`,
        };
      },
      (r) => {
        const what = r.pick(["Two magnons", "Two photons", "Two atoms of helium-4"]);
        return {
          question: `${what} trade places, and nothing about the state changes, not even a sign. What does that mean for filling a level?`,
          right: ["Any number of them can be in the same state", "The two ways to put them there add up. Nothing cancels, so nothing is forbidden."],
          wrong: [["At most two, as always in quantum mechanics", "That's the rule for electrons. There we subtract the two ways, and if the states are equal nothing is left.", "picture-is-law"], ["Only one, because two things can't be in the same place", "A state isn't a box that's full with one thing in it. Particles of this kind even prefer company.", "picture-is-law"]],
          solution: ["If a swap doesn't change the sign, we add the amplitudes for the two ways.", "With two in the same state, both ways have the same arrow, so the sum is twice as large and not zero.", "Particles like this are bosons. You can put as many as you like into the lowest state."],
          sense: "Electrons are the other kind. For them a swap brings a minus, and that's why a level has a limited number of seats.",
          because: "The light of a laser is a huge number of photons in one state. If only two were allowed, there couldn't be a laser.",
        };
      },
      (r) => {
        const [thing, other] = r.pick([["the heat it gives off", "the light it absorbs"], ["the light it absorbs", "the heat it gives off"]] as const);
        return {
          question: `From ${thing}, you find the link A for the electrons in benzene. Then you use this A to work out ${other}, and you're off by a factor of about three. What's the best way to read that?`,
          right: ["The pattern is right, but we left out the push between electrons", "When one electron moves up, the way all of them push on each other changes. A single number A can't include both."],
          wrong: [["The electrons don't run around the ring after all", "All six bonds have the same length, and rings with 6 electrons are the calm ones. Waves on the ring explain that well.", "picture-is-law"], ["The measurement has to be wrong, because the levels follow from quantum mechanics", "They follow from quantum mechanics plus an assumption, that each electron moves alone. That part is only a good guess.", "picture-is-law"]],
          solution: ["The formula for the ring assumes that each electron moves by itself.", "The heat depends on all the electrons in their lowest levels. Light lifts one of them, and then the push between them matters in a different way.", "So people use one value of A for heats and another for light, and they compare similar molecules."],
          sense: "It's 0.79 eV from the heat and 2.45 from the light. It's good to know how far you can trust a picture.",
          because: "Take a whole family of rings and chains, and use the A that was fitted to light. The order of their colors comes out right, so the picture isn't wrong, only incomplete.",
        };
      },
    ],
    3: [
      (r) => {
        const oxide = r.pick(["nickel oxide", "an oxide of copper with nothing added", "an oxide of vanadium when it's cold"]);
        return {
          question: `If you count the electrons in ${oxide}, a band should be only partly filled, so it should be a metal. But it's an insulator. What went wrong?`,
          right: ["The electrons avoid each other, so each one stays on its atom", "To hop, an electron would have to share an atom that already has one, and the push makes that too expensive."],
          wrong: [["Its free states are too far up for heat to reach them", "In a partly filled band they start right above the highest electron. What stops the electrons is the other electrons.", "one-part-only"], ["Nothing, because a partly filled band never conducts well", "In copper and sodium it conducts very well. The free states are right above the highest electrons.", "picture-is-law"]],
          solution: ["The picture of single electrons lets each one hop without asking who's already there.", "Here the bands are narrow, so hopping saves only a little energy. But two electrons on one atom push hard.", "So each one stays at home and keeps away from the others. There are free states, but nobody can use them."],
          sense: "If you add or remove a few electrons, some oxides like this turn into metals, and a few even into superconductors.",
          because: "Squeeze a crystal like this hard enough that hopping gets easier, and many of them do become metals. The number of electrons hasn't changed.",
        };
      },
      (r) => {
        const metal = r.pick(["lead", "aluminum", "tin", "mercury"]);
        return {
          question: `When ${metal} gets very cold, its electrical resistance disappears completely. Can the picture of electrons that move one by one explain this?`,
          right: ["No, here electrons form pairs, and all the pairs share one state", "This is something they do together. You can't get it from single electrons that ignore each other."],
          wrong: [["Yes, each electron runs without any collisions, because all the states are taken", "The few at the top still find free states, and flaws in the crystal still throw them off course. That leaves some resistance.", "picture-is-law"], ["Yes, because in the cold the push between the electrons goes away", "The push between charges doesn't depend on temperature. What wins here is a faint attraction that's passed on by the crystal.", "push-is-weak"]],
          solution: ["Flaws and shaking atoms throw single electrons near the top off course. In the cold the shaking stops, but the flaws are still there.", "So single electrons would leave a small resistance. But when we measure it, there's none at all.", "In a metal like this, electrons form pairs. The pairs behave a lot like bosons, and all of them share one state. To stop one, you'd have to stop them all."],
          sense: "People have watched the current in a ring of such a metal for years, and it didn't get weaker.",
          because: "The resistance disappears suddenly, at one sharp temperature. Something each electron did for itself would come on slowly.",
        };
      },
      (r) => {
        const [groups, magic] = r.pick([[[2, 6, 12], 20], [[2, 6], 8]] as const);
        return {
          question: `Picture a spring in three directions. Its groups of levels have room for 2, 6, 12 and 20 particles of one kind. After ${groups.join(" + ")} = ${magic} a group is full, and the next special number would be ${magic + (magic === 8 ? 12 : 20)}. ${magic === 20 ? "But real nuclei show 28. What is missing from the picture?" : "And real nuclei do show 20. What does this tell us?"}`,
          right: magic === 20 ? ["That a particle has less energy when its spin points along its orbit", "Eight places of the next group drop so far that they form a shell of their own. So 20 + 8 = 28."] : ["That up to there the spin hardly matters for the groups", `The levels of single particles already give 2, 8 and 20. Only beyond that does the spin move whole places from one group to another.`],
          wrong: magic === 20
            ? [["That the particles push on each other too strongly for any picture of single ones", "The picture still works. It was only missing a piece of the energy that each particle has by itself.", "picture-is-law"], ["Nothing, because 28 is only a wrong count", "It's been seen in many ways, and so have 50 and 82. We have to fix the first guess, not the measurement.", "picture-is-law"]]
            : [["That the picture is exact and has to work for all nuclei", "The next number would be 40, but real nuclei show 28 and 50. The first three numbers were right, and still something was missing.", "picture-is-law"], ["That nuclei are held together by springs", "There are no springs. The average pull of all the others only acts a lot like one near the middle.", "picture-is-law"]],
          solution: magic === 20
            ? ["The simple spring gives 2, 8, 20 and 40.", "Now include that the spin and the orbit affect each other. Particles whose spin points along the orbit drop down, most of all in orbits with a lot of angular momentum.", "In the group of 20, that's 8 places. They form a shell of their own below the others: 20 + 8 = 28."]
            : ["Share 0, 1 and 2 portions among three directions. That gives 1, 3 and 6 ways, each with two places, so 2, 6 and 12.", "Add them up and you get 2, 8 and 20, which is just what nature shows.", "Higher up, the shift from the spin gets as large as the gaps, and then the simple numbers fail."],
          sense: "Maria Goeppert Mayer and Hans Jensen worked this out in 1949. When a picture is nearly right, its misses show you what's still missing.",
          because: magic === 20 ? "Look at a nucleus with one particle more than 20. Its excited states show directly that spin along the orbit and spin against it differ by several million eV." : "The portions along x, y and z are three whole numbers. There are six ways to choose them so that they add up to 2, and twice six is 12.",
        };
      },
      (r) => {
        const deep = r.pick([5, 6, 7, 8]), up = r.pick([0.1, 0.5, 1]);
        return {
          question: `In a metal the levels are filled up to ${deep} eV. You shoot in an extra electron, ${up} eV above the top. Can it collide with the others more easily than they collide with each other?`,
          right: [`Yes, because with its energy others can reach free states`, `It can lift electrons from up to ${up} eV below the top to places above it. The ones in the crowd have no energy to give.`],
          wrong: [["No, the exclusion principle rules out every collision in a metal", "It rules out only the ones that end in states that are taken. With energy to spare, there are free ones to end in.", "all-take-part"], ["No, because it's only one more among billions", "It's only one more, but it's above the crowd. The energy it can give away opens the free states to others.", "all-take-part"]],
          solution: ["In a collision one electron gives energy and the other takes it. Both have to end in free states, so above the top.", `The extra one has ${up} eV to give. So it can only reach electrons that are at most ${up} eV below the top, and lift them over it.`, `That's a thin layer of the ${deep} eV. But it's still much more than an electron right at the top can reach, because that one has nothing to give.`],
          sense: "The closer an electron is to the top, the longer it runs undisturbed. So the picture of single electrons works best right where we need it most.",
          because: `Let the ${up} eV shrink to zero. Then both electrons would have to end up right at the top. There's hardly any room for that, so the collisions die out.`,
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), many = r.pick(["half of all the spins", "a third of all the spins", "nearly half of all the spins"]);
        return {
          question: `In a row of magnetic atoms with two flips, the energies of the two ripples add almost exactly. ${who} uses the same rule with ${many} flipped. Is that all right?`,
          right: ["No, because now each flip nearly always has others close by", "The rule works because flips hardly ever meet. With this many they meet all the time, and side by side they cost less."],
          wrong: [["Yes, a sum is right for any number of them", "It's right for things that don't notice each other. But two flips can't be at the same atom, and side by side they attract each other.", "picture-is-law"], ["Yes, because the ripples are waves, and waves go right through each other", "Sound and light nearly do. But here the equation changes when two flips are side by side, so these waves do disturb each other.", "picture-is-law"]],
          solution: ["Far apart, each flip disagrees with two neighbors of its own, and the energies add.", "Side by side, only two pairs disagree instead of four, and two flips can never be at the same atom. So close together the rule is wrong.", "With two flips in a long row that's rare, but with this many it's what normally happens."],
          sense: "For a single row, Hans Bethe found the exact answer in 1931, meetings and all. It takes a good deal more work.",
          because: "Take the extreme case. If every spin is flipped, all the neighbors agree again and the energy is zero. You'd never get that by adding up ripple after ripple.",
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
      solution: ["Look at the flipped spin and its neighbor, down-up. They disagree, so they can trade, and that gives up-down.", "Now the odd spin is one atom farther along. From there it can trade again, forward or back.", "In each trade one spin goes down and the other goes up, so there's always exactly one flip.", "So the state leaks away to both sides, just as an electron does in a row of atoms, and it travels as a wave."],
      sense: "It's the same equation as for the electron in a crystal, only with 2A in place of E₀.",
    },
    // A spin wave is 10 atoms long, so kb = 36°. What is 2A (1 − cos 36°) in units of A?
    "632osc": {
      idea: "spin-wave", level: 1,
      typed: [
        { value: 1.618, why: "You multiplied by the cosine alone. Subtract it from 1 first.", mistake: "one-part-only", work: ["2 × 0.809 = 1.618"] },
        { value: 3.618, why: "The minus in front of the cosine got lost. When neighbors agree, the energy has to get smaller.", mistake: "lost-sign", work: ["2 × (1 + 0.809) = 3.618"] },
        { value: 0.191, why: "The 2 in front is missing. The flip has a neighbor on each side.", mistake: "one-part-only", work: ["1 − 0.809 = 0.191"] },
        { value: 2, why: "That's what a flip costs when it's held at one atom. Spread out as a ripple it's cheaper, because each spin differs only a little from the next.", mistake: "stopped-early" },
      ],
      solution: ["In 10 atoms the arrow makes one full turn, so it turns 36° at each step.", "The cosine of 36° is 0.809, and that's how much neighbors agree.", "1 − 0.809 = 0.191.", "2A × 0.191 = 0.382 A."],
      sense: "A flip held at one atom costs 2A. The ripple is about five times cheaper, because each spin differs only a little from the next.",
    },
    // Two turned spins sit on neighboring atoms in a row of up spins. How much energy does that cost?
    "11obn71": {
      idea: "trading", level: 1, options: [{ mistake: "flips-apart" }, null, { mistake: "one-part-only" }],
      solution: ["The cost belongs to pairs of neighbors that disagree, A for each.", "Write down the row, up, down, down, up, and go along it.", "Up-down disagrees, down-down agrees, and down-up disagrees.", "That makes two pairs that disagree, so 2A."],
      sense: "It costs as much as a single flip. So two flips save 2A when they come together, and that's why they attract each other.",
    },
    // One electron could have the energies 1, 2, 4 or 7 eV. You put in five electrons. What is their lowest total energy?
    "7jzkfk": {
      idea: "fill-levels", level: 1,
      typed: [
        { value: 5, why: "You put all five into the lowest level. It has room for two.", mistake: "all-at-bottom", work: ["5 × 1 = 5"] },
        { value: 14, why: "You put one electron into each level, and then there isn't even a level for the fifth. Each one holds two, with opposite spins.", mistake: "one-per-level", work: ["1 + 2 + 4 + 7 = 14"] },
        { value: 7, why: "You added each level once. But the first two hold two electrons each, and every electron brings its own energy.", mistake: "one-part-only", work: ["1 + 2 + 4 = 7"] },
        { value: 4, why: "That's the energy of the fifth electron alone.", mistake: "stopped-early" },
      ],
      solution: ["Each level has two seats, one for spin up and one for spin down.", "Fill from the bottom: two at 1 eV, two at 2 eV, and the fifth goes to 4 eV.", "Add one energy for each electron: 1 + 1 + 2 + 2 + 4 = 10 eV."],
      sense: "If all of them could sit at the bottom, it would be 5 eV. The other 5 eV are the price of the exclusion principle.",
    },
    // Hydrogen added to benzene gives off 152 kilojoules per mole less heat. That should be 2A. How big is A?
    tqar37: {
      idea: "ring", level: 2,
      typed: [
        { value: 1.575, why: "That's 2A, for one molecule. Take half.", mistake: "stopped-early", work: ["152 ÷ 96.5 = 1.575"] },
        { value: 76, why: "This is A in kilojoules per mole. Divide by 96.5 to get eV for each molecule.", mistake: "units-mixed", work: ["152 ÷ 2 = 76"] },
        { value: 0.197, why: "You took the missing heat for all 8A that the electrons save. Three double bonds would save 6A of that anyway.", mistake: "wrong-zero", work: ["1.575 ÷ 8 = 0.197"] },
        { value: 0.2625, why: "You shared it among the six electrons. But the difference between the ring and the double bonds is 2A.", mistake: "one-part-only", work: ["1.575 ÷ 6 = 0.2625"] },
      ],
      solution: ["Benzene and the three double bonds both end up as the same kind of substance. So whichever gives off less heat started out lower, by exactly the missing heat.", "Six electrons on the ring have 6E₀ − 8A, and in three double bonds they have 6E₀ − 6A. The difference is 2A.", "For one molecule, 152 kilojoules per mole is 152 ÷ 96.5 = 1.575 eV.", "So A = 1.575 ÷ 2 = 0.79 eV."],
      sense: "A bond between two carbons is worth a few eV, so a link of a bit less than one eV is a sensible size.",
    },
    // A ring of four carbons with four such electrons. How much lower is it than two separate double bonds?
    "11084p8": {
      idea: "ring", level: 2, options: [{ mistake: "picture-is-law" }, { mistake: "wrong-zero" }, null],
      solution: ["Fill the levels: two electrons at E₀ − 2A, and the other two at E₀.", "Together that's 2(E₀ − 2A) + 2E₀ = 4E₀ − 4A.", "Two separate double bonds have 2 × (2E₀ − 2A) = 4E₀ − 4A.", "The two are equal, so the ring saves nothing."],
      sense: "The good numbers are 2, 6 and 10. With 4, the highest pair of levels is only half full, and a ring like that isn't calm.",
    },
    // A ring of three carbons. With how many electrons does this ring gain the most?
    ck8ns8: {
      idea: "ring", level: 3, options: [null, { mistake: "one-part-only" }, { mistake: "one-part-only" }],
      solution: ["One level is at E₀ − 2A, and two are at E₀ + A.", "Two electrons fit into the lowest one, and together they save 4A.", "A third one has to go to E₀ + A. That costs A, so only 3A is left, and a fourth costs another A.", "So the ring gains the most with two, one fewer than it has atoms."],
      sense: "That leaves the ring with one positive charge. People have made a ring like this, and it lasts.",
    },
    // In a dye 8 electrons share a box 1.3 nm long. What energy of light lifts an electron from the last filled level to the next?
    "13fv3ag": {
      idea: "box", level: 2,
      typed: [
        { value: 5.5625, why: "That's the whole height of level 5. The electron already has the energy of level 4, so the light only has to bring the difference.", mistake: "wrong-zero", work: ["25 × 0.2225 = 5.56 eV"] },
        { value: 3.78, why: "You gave each of the 8 electrons a level of its own and went from 8 to 9. Two fit into each level.", mistake: "one-per-level", work: ["(81 − 64) × 0.2225 = 3.78 eV"] },
        { value: 0.6675, why: "You lifted an electron from level 1 to level 2. Both seats there are taken.", mistake: "all-at-bottom", work: ["(4 − 1) × 0.2225 = 0.67 eV"] },
        { value: 0.2225, why: "You made every step as large as the lowest energy. The levels go as the square, so the steps grow.", mistake: "grows-evenly" },
      ],
      solution: ["With two electrons to a level, 8 electrons fill levels 1 to 4.", "The next free one is level 5.", "Level 4 has 4² = 16 times the lowest energy, and level 5 has 5² = 25 times.", "The step is 25 − 16 = 9 times the lowest: 9 × 0.2225 = 2.0 eV."],
      sense: "Photons of visible light have 1.7 to 3.2 eV. So this substance has a color, as you'd expect from a dye.",
    },
    // A chain molecule is made longer. How does the light it absorbs change?
    "1xy0ygj": {
      idea: "chain", level: 1, options: [null, { mistake: "upside-down" }, { mistake: "tied-to-place" }],
      solution: ["The leftover electrons run along the whole chain, and their waves are like those of a string held at both ends.", "A longer chain has more levels between the same two limits, so they're closer together.", "The gap from the last filled level to the first free one gets smaller, so a photon with less energy is enough.", "Less energy means a longer wavelength, so the light moves toward red."],
      sense: "Short chains absorb only ultraviolet and look clear. The 22 carbons of the dye in carrots absorb blue.",
    },
    // Electrons in a metal push on each other strongly. Why can each still move almost as if it were alone?
    "147iig4": {
      idea: "why-it-works", level: 1, options: [{ mistake: "push-is-weak" }, null, { mistake: "push-is-weak" }],
      solution: ["The push is strong, several eV between neighbors, so we need another reason.", "If two electrons collide, both change their states. Both new states have to be free, because no two electrons can be in the same state.", "Nearly all the states up to the highest filled level are taken. So most collisions have nowhere to end, and they don't happen.", "What's left of the push is its average, and that's already included in the levels."],
      sense: "It's one of the surprises of quantum mechanics that the more crowded the electrons are, the less they disturb each other.",
    },
  },
};
