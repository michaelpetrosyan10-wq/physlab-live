import type { Part } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

// For the sketches. `spread` gives places between 0 and 1 without a pattern, `share` the middles of so many equal parts.
type Flat = [number, number];
const many = (count: number) => Array.from({ length: count }, (_, i) => i);
const spread = (i: number, step = 0.618034) => (0.5 + i * step) % 1;
const share = (i: number, count: number) => (i + 0.5) / count;
// The upward speed that this share of all crossings goes beyond, in units where k T/m is 1. Three of 8 are beyond 1.41, which is a climb of one kT.
const upward = (beyond: number) => Math.sqrt(-2 * Math.log(beyond));
// A place in a spinning drum. The crowd grows outward as e to the power of pull times r², so this many of all lie closer to the middle.
const inDrum = (inside: number, pull: number, degrees: number): Flat => {
  const r = Math.sqrt(Math.log(1 + inside * (Math.exp(pull * 3.2) - 1)) / pull);
  return [r * Math.cos((degrees * Math.PI) / 180), 2 + r * Math.sin((degrees * Math.PI) / 180)];
};
// The round hill of two bells: its height over a place, rings of equal height, and the bell along each of the two directions.
type Space = [number, number, number];
const over = (x: number, y: number): Space => [x, y, 2.6 * Math.exp(-x * x - y * y)];
const fine = many(41).map((i) => 2.24 * ((i - 20) / 20) * (0.55 + 0.45 * Math.abs((i - 20) / 20)));
const HILL: Part[] = [
  { circle: [0, 0, 0], r: 2.24, around: [0, 0, 1], tone: "quiet", weight: "thin", name: "hill" }, ...[0.3, 0.6, 1.1, 1.6].map((r): Part => ({ circle: [0, 0, over(r, 0)[2]], r, around: [0, 0, 1], tone: "quiet", weight: "thin", name: "hill" })),
  { line: fine.map((x) => over(x, 0)), tone: "blue", name: "bells" }, { line: fine.map((y) => over(0, y)), tone: "gold", name: "bells" },
];
// A disk on a shaft that points along x. Its slot is so many degrees ahead of the top.
const TURN = [230, -50];
const disk = (x: number, ahead: number): Part[] => {
  const at = (r: number): Space => [x, r * Math.sin((ahead * Math.PI) / 180), r * Math.cos((ahead * Math.PI) / 180)];
  return [{ circle: [x, 0, 0], r: 1.35, around: [1, 0, 0], fill: true, tone: "blue", name: "disks" }, { line: [at(0.72), at(1.35)], tone: "ink", weight: "thick", name: "slots" }];
};
// So many wavelengths, laid once around a circle. They begin on the right with a crest.
const wound = (waves: number): Flat[] => many(145).map((i) => {
  const turn = (i / 144) * 2 * Math.PI, r = 1.6 + 0.4 * Math.cos(waves * turn);
  return [r * Math.cos(turn), r * Math.sin(turn)];
});
// Two atoms, one unit from the middle, in space.
const molecule: Part[] = [{ line: [[-1, 0, 0], [1, 0, 0]], weight: "thick", tone: "ink", name: "molecule" }, { thing: "ball", at: [-1, 0, 0], size: 0.7, tone: "gold", name: "molecule" }, { thing: "ball", at: [1, 0, 0], size: 0.7, tone: "gold", name: "molecule" }];
// A ladder with rungs at these heights, counted in kT, and an arrow as long as one kT.
const ladder = (rungs: number[]): Part[] => [...rungs.map((y): Part => ({ line: [[0, y], [3, y]], tone: rungs.length > 2 ? "quiet" : "ink", weight: rungs.length > 2 ? "thin" : "normal", name: "rungs" })), { arrow: [[3.5, 0], [3.5, 1]], tone: "purple", label: "kT", name: "kT", side: "above" }];
// Boxes for shares of energy, from the place x on.
const boxes = (x: number, count: number, tone: "orange" | "blue" | "purple", label: string, name: string): Part[] => [...many(count).map((i): Part => ({ line: [[x + i + 0.06, 0], [x + i + 0.94, 0], [x + i + 0.94, 0.88], [x + i + 0.06, 0.88]], closed: true, fill: true, tone, weight: "thin", name })), { text: label, at: [x + count / 2, -0.42], tone, name }];
// The way of a molecule that starts at x with some sideways speed. Its upward speed is `fast` times the one that just reaches a height of 3, and it is drawn for a time.
const climb = (x: number, aside: number, fast: number, time: number, tone: "blue" | "orange" | "purple", name: string): Part[] => {
  const at = (t: number): Flat => [x + aside * t, 3 * fast * t - 0.75 * t * t];
  return [{ arrow: many(41).map((i) => at((time * i) / 40)), tone, name, weight: "thin" }, { dot: at(0), tone, name }];
};
// A ball with the tips of so many arrows spread evenly over it, and three of the arrows. Tips on the far side are pale.
const ball = (r: number, count: number): Part[] => {
  const tips = many(count).map((i) => {
    const [up, turn] = [1 - 2 * share(i, count), 2.399963 * i], out = Math.sqrt(1 - up * up);
    return { at: [r * out * Math.cos(turn), r * up] as Flat, near: Math.sin(turn) < 0 };
  });
  return [
    { circle: [0, 0], r, fill: true, tone: "gold", weight: "thin", name: "ball" }, ...tips.map(({ at, near }): Part => ({ dot: at, tone: near ? "orange" : "quiet", size: near ? 1.1 : 0.8, name: "tips" })),
    ...[2, 5, 9].map((i): Part => ({ arrow: [[0, 0], tips[i].at], tone: "ink", weight: "thin", name: "arrows" })), { dot: [0, 0], tone: "blue", size: 1.3, name: "rest" },
  ];
};
// Air in a column 6 high. On 3 of its units it thins out to 37 percent.
const AIR: Part[] = many(44).map((i) => ({ dot: [0.12 + 1.56 * spread(i), 0.1 - 3 * Math.log(1 - 0.857 * share(i, 44))], tone: "blue", size: 0.75, name: "air" }));
// Five steps up in a column, each one unit thick. In each step the air loses a fifth of what is left.
const STEPS: Part[] = [12, 10, 8, 6, 5].flatMap((count, step): Part[] => [
  { line: [[0, step], [2.4, step], [2.4, step + 1], [0, step + 1]], closed: true, fill: true, tone: "orange", weight: "thin", name: "steps" }, ...many(count).map((i): Part => ({ dot: [0.14 + 2.12 * spread(i), step + 0.14 + 0.72 * share(i, count)], tone: "blue", size: 0.75, name: "steps" })),
  { arrow: [[2.75, step + 0.08], [2.75, step + 0.92]], tone: "purple", weight: "thin", name: step < 1 ? "one, two, all" : step < 2 ? "two, all" : "all" }, { text: "× (1 − s)", at: [3.85, step + 0.5], tone: "purple", name: step < 1 ? "one, two, all" : step < 2 ? "two, all" : "all" },
]);

export const LESSON = lesson("statistical-mechanics", "Atoms in crowds", "Why is the air thinner on a mountain?", "Learn the law that says how atoms share out places and energy: thin mountain air, fast and slow molecules, and a puzzle that broke classical physics.", 141, [
  read("A tug of war",
    "Gravity pulls air down. Heat shakes it up. If there were no heat, all the air would lie frozen on the ground in a layer about 10 meters thick. (Over every square meter there are about 10 tons of air, and frozen air is about as dense as water.) If there were no gravity, it would fly away. What we have is the balance between them.",
    "Can we work out that balance? We cannot follow every molecule. A thimble of air holds more than 10¹⁹ of them. But we do not need to. We only want to know how a huge crowd behaves on average, and crowds follow simple laws. Finding those laws is called statistical mechanics.",
    "We go in three parts. First we ask how the crowd shares out the places, high and low. From this we get, almost for free, how it shares out the speeds. And at the end we ask how much energy a molecule can hold. There we meet the puzzle that the last lesson left open."),
  read("Weigh one thin slice",
    "Picture a tall column of still air with one temperature all the way up. (Left alone long enough, it must end like that, for heat flows from warm to cool until there is no difference.) Cut out a thin slice, one square meter wide.",
    "Three things act on this slice. The air below pushes it up. The air above pushes it down. And its own weight pulls it down. The slice does not fall. So the push from below must be bigger than the push from above, by exactly the weight of the slice. In the sketch the long arrow is as long as the two short ones together.",
    { kind: "free", shows: "A column of air and one thin slice of it", alt: "A tall column of air, with molecules crowded at the bottom and few at the top. One thin slice of it is drawn again, larger, with three arrows. A long arrow pushes up from below. A shorter arrow pushes down from above. The weight pulls down, and it is just the difference of the two.", parts: [
      { line: [[0, 0], [0, 6.1]], dash: true, tone: "quiet", name: "column" }, { line: [[1.8, 0], [1.8, 6.1]], dash: true, tone: "quiet", name: "column" }, { ground: [[-0.5, 0], [2.3, 0]] }, { line: [[0, 2.3], [1.8, 2.3], [1.8, 2.7], [0, 2.7]], closed: true, fill: true, tone: "orange", weight: "thin", name: "slice" }, ...AIR,
      { line: [[1.8, 2.7], [3.4, 3.2]], dash: true, tone: "quiet" }, { line: [[1.8, 2.3], [3.4, 2.4]], dash: true, tone: "quiet" }, { line: [[3.4, 2.4], [6.6, 2.4], [6.6, 3.2], [3.4, 3.2]], closed: true, fill: true, tone: "orange", weight: "thin", name: "slice" }, ...([[3.72, 2.94], [4.72, 3.02], [5.42, 2.64], [6.36, 2.98]] as Flat[]).map((dot): Part => ({ dot, tone: "blue", size: 0.9, name: "air" })),
      { arrow: [[4.2, 0], [4.2, 2.4]], tone: "blue", weight: "thick", label: "from below", name: "below", side: "right" }, { arrow: [[4.2, 4.8], [4.2, 3.2]], tone: "blue", weight: "thick", label: "from above", name: "above", side: "right" }, { arrow: [[6, 2.8], [6, 2]], tone: "gold", weight: "thick", name: "weight" }, { text: "weight", at: [6, 1.55], tone: "gold", name: "weight" },
    ] },
    "In other words, the pressure at the bottom of the slice is higher than at its top, and the weight of the slice is the difference. Every layer carries all the air above it. The higher you go, the less there is left to carry."),
  work("The slice in numbers", [
    "How fast does the pressure drop on the way up? Begin near the ground. There a cubic meter of air has a mass of 1.2 kg, and the pressure is about 101,000 newtons on each square meter. Take a slice that is one meter thick.",
  ], [
    ["The slice weighs 1.2 × 9.8 = 11.8 N", "One square meter wide and one meter thick is one cubic meter. So its mass is 1.2 kg, and gravity pulls with 9.8 newtons on every kilogram."],
    ["One meter up, the pressure is lower by 11.8 N on each square meter", "The push from above is smaller than the push from below by the weight of the slice. The area is one square meter, so the push is also the pressure."],
    ["1,010 ÷ 11.8 = 86 meters", "One percent of 101,000 is 1,010. Each meter takes 11.8 of it.", "After how many meters is the pressure lower by one percent?"],
    ["Up there a slice weighs one percent less", "The temperature is the same, so one percent less pressure means one percent fewer molecules in each cubic meter."],
    ["The next 86 meters take one percent of what is left", "The slices are lighter by one percent, so each meter takes away one percent less than before. But there is also one percent less to take it from. So the share is the same."],
  ], "One percent for every 86 meters, again and again. It is always the same share, and not always the same amount."),
  work("The slice in letters", [
    "Now for any gas and any temperature. Let n be the number of molecules in each cubic meter, m the mass of one molecule, and g the pull of gravity, 9.8. The slice is one square meter wide and has the thickness d. How does n change from its bottom to its top?",
    { kind: "free", shows: "One slice of air with its measures and the pushes on it", alt: "A flat slab of air, 1 meter wide, 1 meter deep and d thick. An arrow P pushes up on its lower side. A shorter arrow, P minus the drop, pushes down on its upper side. A small arrow from its middle is its weight, n m g d.", view: { turn: 32, lift: 20 }, parts: [
      { line: [[0, 0, 0], [3, 0, 0], [3, 0, 0.8], [0, 0, 0.8]], closed: true, fill: true, tone: "orange", weight: "thin", name: "slab" }, { line: [[3, 0, 0], [3, 3, 0], [3, 3, 0.8], [3, 0, 0.8]], closed: true, fill: true, tone: "orange", weight: "thin", name: "slab" }, { line: [[0, 0, 0.8], [3, 0, 0.8], [3, 3, 0.8], [0, 3, 0.8]], closed: true, fill: true, tone: "orange", weight: "thin", name: "slab" },
      ...([[0.3, 0.5, 0.6], [0.5, 1.9, 0.3], [0.6, 2.7, 0.6], [1.1, 0.9, 0.3], [0.9, 2.1, 0.5], [1.4, 0.3, 0.4], [1.9, 2.8, 0.3], [2, 0.6, 0.6], [2.2, 1.9, 0.2], [2.5, 1.1, 0.5], [2.7, 2.5, 0.4], [2.7, 0.3, 0.2]] as [number, number, number][]).map((dot): Part => ({ dot, tone: "blue", size: 0.8, name: "molecules" })),
      { arrow: [[2.54, 0, -2.6], [2.54, 0, 0]], tone: "blue", weight: "thick", label: "P", name: "below", side: "left" }, { arrow: [[1.6, 1.5, 2.6], [1.6, 1.5, 0.8]], tone: "blue", weight: "thick", name: "above" }, { text: "P − drop", at: [0.45, 1.5, 2.5], tone: "blue", name: "above" }, { arrow: [[0.7, 0, 0.4], [0.7, 0, -0.4]], tone: "gold", weight: "thick", name: "weight" }, { text: "n m g d", at: [0.6, 0, -0.95], tone: "gold", name: "weight" },
      { span: [[0, 3, 0.8], [3, 3, 0.8]], away: 16, label: "1 m", name: "wide" }, { span: [[3, 0, 0], [3, 3, 0]], away: -16, label: "1 m", name: "wide" }, { span: [[0, 0, 0], [0, 0, 0.8]], away: 14, label: "d", name: "d" },
    ] },
  ], [
    ["It holds n d molecules", "Its volume is 1 × d cubic meters, and in each cubic meter there are n.", point("slab", "molecules", "wide", "d")],
    ["It weighs n m g d", "Each molecule weighs m g.", point("+weight")],
    ["So over a height d, the pressure P drops by n m g d", "That is what we found: the difference of the two pushes is the weight of the slice.", point("below", "above", "weight")],
    ["P = n k T", "This comes from the lesson on gases. (That is P V = N k T, with n for N/V.) Here T is the temperature counted from absolute zero, and k is Boltzmann's constant, 1.38 × 10⁻²³ joules per kelvin. It turns a temperature into an energy per molecule."],
    ["(drop of n) × k T = n m g d", "T is the same everywhere, and k is a fixed number. So if P drops, it can only be because n drops along with it.", "If k and T stay the same, what must have changed for P to drop?"],
    ["(drop of n)/n = m g d/(k T)", "Divide both sides by n and by k T. On the left is now the share that is lost. On the right n has dropped out."],
  ], "In words: over a height d, n loses the share m g d/(k T) of itself. This share is the same at every height, because nothing on the right side changes on the way up."),
  work("From many thin steps to one formula", [
    "It loses the same share in every step up. Lose half in some height, and in the next equal height you lose half of what is left. What is left after a climb of any height h?",
    "To climb a height h, take many thin steps. The sketch shows five of them. Call the small share that is lost in one step s. So s = m g d/(k T).",
    { kind: "free", shows: "A column of air, cut into steps of equal thickness", alt: "A column of air, cut into five steps, each d thick. Together they make the height h. At the ground there are n₀ molecules in each cubic meter, and at the top n. Beside each step an arrow goes up, marked times 1 minus s.", rough: "The real steps are far thinner and lose far less.", parts: [
      ...STEPS, { ground: [[-0.5, 0], [2.9, 0]] }, { span: [[0, 0], [0, 1]], away: 14, label: "d", name: "d" }, { span: [[4.85, 0], [4.85, 5]], away: -12, label: "h", name: "h" }, { text: "n₀", at: [1.2, -0.55], name: "ground" }, { text: "n", at: [1.2, 5.35], name: "top" },
    ] },
  ], [
    ["One step multiplies n by 1 − s", "Lose one percent, and 0.99 of it is left. This is what each purple arrow does.", point("one", "d")],
    ["1 − s ≈ e^(−s)", "For a small s the two are as good as equal, as you saw in the lesson “Numbers that turn”. Try s = 0.01: 1 − s is 0.99, and e^(−0.01) is 0.99005. The thinner the steps, the better it fits."],
    ["Two steps: e^(−s) × e^(−s) = e^(−2s)", "Multiply powers of the same number, and the powers add. That is why we went over to e.", point("two")],
    ["All steps: the small powers add up to m g h/(k T)", "Each step brings m g d/(k T), with the same m g and the same k T every time. So we only have to add the thicknesses d, and together they make the whole height h.", "What do all the small powers add up to?", point("all", "d", "h")],
    ["n = n₀ e^(−m g h/(k T))", "We began at the ground with the number n₀, and have multiplied it by the factors of all the steps.", point("ground", "all", "top")],
    ["Check: 0.99 a hundred times is 0.366, and e^(−1) is 0.368", "A hundred steps of one percent make a power of 100 × 0.01 = 1. The two nearly agree, and with thinner steps the difference goes away."],
  ], "In words: the number at height h is the number at the ground, n₀, times e to the power of minus m g h over kT. The number e is about 2.72."),
  read("Two numbers decide",
    "Look at the power, m g h/(k T). On top stands m g h. You know it as the energy it takes to lift a mass m to the height h. Here it is the cost of the climb, for one molecule.",
    "Below stands kT. That is about the energy that heat gives to one molecule. (Its energy of motion is (3/2) k T on average.) So it is the budget. The power is the cost divided by the budget.",
    "Every time m g h grows by one kT, the air is thinned to 37 percent, because e^(−1) is 1 ÷ 2.72 = 0.37. After two kT it is 0.37 × 0.37, or 14 percent, and after three it is 5 percent. It gets less and less, but it never comes to nothing. The air has no upper edge."),
  graph("Climb", "Read off how the pressure falls with height, then change the temperature.", "barometer", "Every few kilometers it drops by half. At the top of Everest there is only about a third left. Warm air is more spread out, so its pressure falls more slowly. The real air is colder higher up, so this curve is close but not exact."),
  work("Work one through", [
    "Take still nitrogen at 285 K. How high must you climb to find only half as much of it? The power m g h/(k T) is a cost divided by a budget, for one molecule. So let us find the two. A nitrogen molecule has a mass of 4.65 × 10⁻²⁶ kg.",
  ], [
    ["Budget: k T = 1.38 × 10⁻²³ × 285 = 3.93 × 10⁻²¹ J", "That is what heat gives it to spend."],
    ["Cost of one meter: m g = 4.65 × 10⁻²⁶ × 9.8 = 4.56 × 10⁻²⁵ J", "To lift something you push up with its weight, and the work is force times distance. For one meter it is just the weight, m g."],
    ["3.93 × 10⁻²¹ ÷ 4.56 × 10⁻²⁵ = 8,600 meters", "So many meters can be paid with one kT. At that height the exponent, which is another word for the power, is −1, and 37 percent is left."],
    ["For 50 percent, less than one kT is enough", "Half is more than 37 percent, so we need not climb that far.", "We want to find 50 percent. Must we climb higher than 8,600 meters, or not so high?"],
    ["e^(0.69) = 2, so e^(−0.69) = ½", "Which power of e gives 2? It is 0.69. A calculator calls it ln 2, the natural logarithm of 2."],
    ["h = 0.69 × 8,600 meters, about 6 km", "Half is left where the cost is 0.69 kT. One kT pays for 8,600 meters."],
    ["Ten times heavier: half is gone within 600 meters", "Every meter costs it ten times as much. So the same budget pays for a tenth of the height.", "And a molecule ten times heavier?"],
  ]),
  number("If pressure halves every 5.5 km, what fraction is left at 11 km? Give it as a percent.", 25, "%", "Two halvings.", "50, then 25 percent. This is about the height where airliners fly, and it is why their cabins must be pumped up."),
  ask("Air becomes thinner with height. Are the molecules higher up slower, if the temperature is the same?", 2, [["Yes, they lost speed climbing", "Each one that climbs does slow down. But only the faster ones get up there at all. The two effects cancel exactly, and we will soon use that."], ["Yes, because the pressure is lower", "Pressure depends on the number of molecules as well as their speed. Here only the number has changed."], ["No, there are just fewer of them", "Right. Same temperature means same average energy of motion, at any height."]]),
  read("Every gas for itself",
    "Air is a mixture. In still air each gas makes its own atmosphere, as if the others were not there.",
    "Why may we take them one by one? In the last lesson we saw that in a mixture each gas pushes as if it were alone, and the pressures add. The gases do hit each other all the time. But in still air neither streams through the other, so the hits come from all sides and on average push nothing up or down. So the slice argument holds for the nitrogen alone, and for the helium alone, each with its own mass.",
    "The mass m stands in the exponent, so a light gas thins out slowly and a heavy one quickly. Go up to 8,600 meters. For nitrogen the exponent is −1, and 37 percent is left. A hydrogen molecule is 14 times lighter, so its exponent is only −1/14, and 93 percent of the hydrogen is still there."),
  read("And in the real sky?",
    "So high up, the light gases should win. In real life, wind stirs the lowest 100 km or so, and the mix stays nearly the same.",
    "Above that the air is too thin to be stirred well, and the gases do sort themselves. From about 200 km up there is mostly oxygen, broken into single atoms by the Sun's ultraviolet light. (A single oxygen atom has little more than half the mass of a nitrogen molecule, so it reaches higher.) Many hundreds of kilometers up helium takes over, and beyond that hydrogen."),
  graph("Three atmospheres in one", "Each curve shows one gas, compared with its own amount at the ground. Read off a height, and change the temperature.", "gaslayers", "Nitrogen is nearly gone at a height where most of the hydrogen is still there. Yet at the ground there is far less hydrogen to start with. You must go very high before it becomes the most common gas."),
  number("In still air at 285 K, nitrogen halves about every 6 km. A helium atom has one seventh of the mass of a nitrogen molecule. In how many km does helium halve?", 42, "km", "In the exponent, m times h must come out the same.", "One seventh of the mass, seven times the height: 7 × 6 = 42 km."),
  read("Any force, not just gravity",
    "Look at the formula again. The quantity m g h is the energy it costs to lift one molecule to height h. Is gravity special, or could it be any force with a potential energy U?",
    "Remember what that is. If the work against a force depends only on where you start and where you end, every place can be given a number U: the energy it costs to get there. For gravity U is m g h. For a charge near other charges it is something else, but it is a cost in the same way.",
    "So do the slice once more, and watch where we really need gravity."),
  work("Do the slice once more", [
    "Now some force pulls each molecule back with the strength F. It may be different at every place. Take a slice across this force, one square meter wide and so thin that F is the same all through it. Its thickness is d.",
    "In the sketch the force pulls to the left (the gold arrows), so the slice stands upright.",
    { kind: "free", shows: "An upright slice of gas, pulled to the left", alt: "An upright slice of gas, d thick, with four molecules in it. A small arrow F pulls each molecule to the left. From the left the gas pushes on the slice with the long arrow P, to the right. From the right it pushes back with a shorter arrow, P minus the drop. The long arrow is as long as the shorter one and the four small ones together.", parts: [
      { line: [[0, 0], [1.1, 0], [1.1, 3.4], [0, 3.4]], closed: true, fill: true, tone: "orange", name: "slice" }, { arrow: [[-3, 1.7], [0, 1.7]], tone: "blue", weight: "thick", label: "P", name: "push", side: "above" }, { arrow: [[2.7, 1.7], [1.1, 1.7]], tone: "blue", weight: "thick", label: "P − drop", name: "back", side: "above" },
      ...([[0.85, 3.02], [0.6, 2.3], [0.9, 1.08], [0.62, 0.4]] as Flat[]).flatMap(([x, y]): Part[] => [{ arrow: [[x, y], [x - 0.35, y]], tone: "gold", name: "pull" }, { dot: [x, y], tone: "blue", name: "pull" }]), { text: "F", at: [0.27, 3.04], tone: "gold", name: "pull" }, { span: [[0, 0], [1.1, 0]], away: -12, label: "d", name: "d" },
    ] },
  ], [
    ["The pull on the whole slice is n d F", "There are n d molecules in it, and each is pulled with F. With gravity F was m g.", point("pull", "slice", "d")],
    ["Over the slice, P drops by n d F", "The gas is at rest. So the difference of the two pushes must hold the slice against the pull.", point("push", "back", "pull")],
    ["n loses the share F d/(k T) of itself", "P is n k T, and T is the same everywhere. Divide by n and by k T, as before."],
    ["F d is the energy it costs to cross the slice", "Force times distance is work, and that is the cost, for one molecule.", "What does F times d mean?", point("d", "pull")],
    ["So the share is (energy cost)/kT, at every small step", "Nowhere did we need the force to be gravity."],
    ["Add up the costs of all the steps: U", "From the starting place to any other place, all the small costs together are the potential energy U of that place."],
    ["n = n₀ e^(−U/(k T))", "The powers add as before, and where m g h stood there is now U. Here n₀ is the number where U is zero."],
  ], "With U = m g h we have the thin air on the mountain back."),
  read("Boltzmann's law",
    "The result is one of the great laws of physics:",
    "n = n₀ e^(−U/(k T))",
    "This is Boltzmann's law: the number of molecules at a place falls off as e to the power of minus the energy cost of the place over kT. Costly places are rare. The hotter it is, the less the cost matters.",
    { kind: "curves", alt: "A graph of the crowd at a place against the cost U of the place, counted in kT. The orange curve falls from left to right, steeply at first and then more and more gently. It is at 2.7 for a cost of minus 1, at 1 for no cost, and at 0.37 for a cost of 1. A dotted blue curve, for a gas twice as hot, falls more gently and is at 0.61 for a cost of 1.", x: [-1.3, 3.2], y: [0, 3], names: ["cost U, in kT", "crowd"], curves: [{ of: "exp(-x)", tone: "orange", name: "now" }, { of: "exp(-x/2)", tone: "blue", dash: true, label: "twice as hot", name: "hot", from: 0 }], ticks: { x: [[-1, "−1"], [1, "1"]] }, marks: [{ x: -1, label: "2.7", name: "paid" }, { x: 0, label: "1", name: "free" }, { x: 1, name: "costly" }, { x: 1, on: 1, label: "0.61", name: "warmer" }], also: [{ text: "0.37", at: [0.7, 0.19], name: "costly" }] },
    "Try some numbers, along the orange curve. A place that costs nothing has e⁰ = 1 times the crowd, which is just n₀. A place that costs one kT has 0.37 times as many molecules. And if a place pays back one kT, so that U is −kT, it has e¹ = 2.7 times as many. Now make it twice as hot. Then the same cost is only half a kT, and the factor 0.37 becomes 0.61, on the blue curve.",
    "There is one condition. The cost of a place must not depend on the way you came. Suppose you could gain a little energy on each trip around a loop. Then the molecules would keep streaming around it, and there would be no balance to describe."),
  read("One law in many places",
    "It is used everywhere. Put charged atoms in water near a wall with the opposite charge: they crowd near the wall, by just this law. Close to the wall is the cheap place for them. (U must then include the pull and push of all the other charges.)",
    "Spin a gas fast in a drum, and everything in it is thrown outward, as you are in a car that takes a bend. So for the gas that turns with the drum, outward is downhill, and the outside is the cheap place. The gain goes with the mass, so heavy molecules (the large ones in the sketch) gather there more than light ones. That is how one kind of uranium is separated from another.",
    { kind: "pair", names: ["A charged wall", "A spinning drum"], alt: "Two pictures. On the left plus charges in water crowd near a wall with minus charge, and get fewer away from it. On the right a drum, seen from above, turns around. In it heavy molecules, large and orange, crowd at the outside. Light ones, small and blue, are spread more evenly.",
      left: { kind: "free", shows: "Plus charges near a minus wall", parts: [{ ground: [[0, 4], [0, 0]] }, ...many(5).map((i): Part => ({ dot: [-0.35, 0.4 + 0.8 * i], sign: "−", size: 1.1, name: "wall" })), ...many(13).map((i): Part => ({ dot: [0.38 - 1.15 * Math.log(1 - 0.93 * share(i, 13)), 0.25 + 3.5 * spread(i, 0.583)], sign: "+", size: 1.1, name: "ions" }))] },
      right: { kind: "free", shows: "Heavy and light molecules in a drum", parts: [{ circle: [0, 2], r: 2, name: "drum" }, { arc: [0, 2], r: 2.35, from: 50, to: 130, tip: true, name: "turning" }, ...many(14).map((i): Part => ({ dot: inDrum(share(i, 14), 0.2, 137.5 * i), tone: "blue", size: 1, name: "light" })), ...many(14).map((i): Part => ({ dot: inDrum(share(i, 14), 1.3, 137 * i + 213), tone: "orange", size: 1.7, name: "heavy" }))] } },
    "And tiny grains of resin floating in a drop of water make an atmosphere of their own. Under a microscope their number halves every hundredth of a millimeter or so, and sooner if the grains are bigger. From this you can even weigh them. For nitrogen it takes 6 km, which is 600 million times as far. So one grain pulls down as hard as 600 million molecules of nitrogen. (That is its weight in water, where the water holds up a part of it.)"),
  number("One place costs a molecule 3 kT more than another. How many times rarer are molecules there? (e is 2.718)", 20.1, "times", "The ratio is e to the power 3: multiply 2.718 by itself, and once more.", "2.718³ = 20.1. At a cost of 10 kT they are 22,000 times rarer. At 20 kT it is half a billion."),
  read("Why there are puddles",
    "So far each molecule paid for its place alone. But molecules also pull on each other. They attract when they are close, and repel when they touch. So the energy U depends on where all of them are.",
    "Boltzmann's law still works, but now for the whole crowd at once. Call a list that says where every molecule is an arrangement. The chance of any one arrangement of the whole crowd goes as e to the power of minus the total energy of that arrangement over kT.",
    "We do not prove this in full, but here is the idea. Hold all the molecules still except one. For this one the others are just a landscape, with cheap places and costly ones. So our slice argument holds for it, and tells how it shares out its places. The same is true for each of the others in turn. The only rule that suits all of them at once is the one with the total energy."),
  read("Two molecules",
    "Start with only two molecules, in a thin gas. How often is one found at a distance r from the other? Let V(r) be the energy of the pair at that distance. (Read it as “V at the distance r”. This V is an energy, and not a volume.) We count it from zero when they are far apart. Then the crowding there, compared with an even spread, is",
    "e^(−V(r)/(k T))",
    "Far apart V is zero, and e⁰ is 1: the spread is even. Where V is lowest, a second molecule is found more often than chance would have it. If V is −kT there, that is 2.7 times as often. Where they would overlap, V is huge and there is none: for V = 10 kT the factor is less than a twenty-thousandth."),
  graph("Company at the best distance", "One curve is the energy of two molecules: a valley at the distance they like best, a steep wall closer in. The other is how crowded each distance is, where 1 means an even spread. The slider is kT, measured in depths of the valley. Cool the gas.", "paircrowd", "When kT is several times the depth of the valley, the crowding is nearly 1 everywhere: the attraction hardly matters. When it is cold, a tall peak grows over the bottom of the valley. For argon, one depth is worth about 120 K, so room temperature is at 2.4 on the slider. At ordinary pressure argon turns liquid at 87 K, where kT is about 0.7."),
  read("Clumping against freedom",
    "With more and more molecules, the energy of the whole crowd is, for simple round atoms like argon, just the sum of V(r) over every pair. Three atoms have 3 pairs, four atoms have 6, and so on.",
    "Then two things compete. Sitting together in a clump is cheap in energy. But there are vastly more ways to be spread out. A small drop has only so many places in it. The jar around it has a million times as many.",
    "Energy speaks for the clump, and the number of places speaks for freedom. Who wins? That depends on kT."),
  work("Count the places and the costs", [
    "Let us play it through for one molecule. It can sit in the clump, or at one of the places outside. Say there are a million times as many places outside, and leaving the clump costs 10 kT. Where do we find it?",
    { kind: "free", shows: "The clump as a deep, narrow pit in a wide plain", alt: "A wide plain with a deep and narrow pit in it. In the pit there is one place, in the clump. On the plain there are very many places, outside. An arrow from the bottom of the pit up to the plain is the cost of leaving.", parts: [
      { line: [[-5, 3], [-0.6, 3], [-0.6, 0], [0.6, 0], [0.6, 3], [5, 3]], name: "land" }, { circle: [0, 0.36], r: 0.24, tone: "orange", fill: true, name: "clump" }, ...many(4).flatMap((row) => many(20).map((i): Part => ({ circle: [-4.75 + 0.5 * i, 3.36 + 0.5 * row], r: 0.17, tone: "blue", weight: "thin", name: "outside" }))),
      { arrow: [[1.3, 0.1], [1.3, 2.9]], tone: "purple", label: "cost", name: "cost", side: "right" }, { text: "in the clump", at: [-2.5, 0.4], tone: "orange", name: "clump" }, { text: "outside: a million places", at: [0, 5.6], tone: "blue", name: "outside" },
    ] },
  ], [
    ["One place outside: 22,000 times less likely", "By Boltzmann's law the factor is e^(−10), and e¹⁰ is about 22,000. So each single place outside is a poor bet.", point("cost")],
    ["1,000,000 ÷ 22,000 = 45", "But there are a million of them for each place inside, and their chances add up.", "Then where is the molecule more likely to be, all in all?", point("outside")],
    ["It is outside 45 times as often as inside", "The numbers win over the cost, and the crowd flies apart: a gas.", point("outside")],
    ["Half as hot: leaving costs 20 kT", "The cost in joules is the same, so the arrow is as long as before. But kT is only half as large now.", point("cost")],
    ["e²⁰ is about 500 million", "So each place outside is now 500 million times less likely than a place inside."],
    ["1,000,000 ÷ 500,000,000 = 1/500", "It is outside only once for every 500 times inside. The cost wins, and the crowd clumps: a liquid or a solid.", point("clump")],
  ], "The number of places did not change, and neither did the pull. We only made kT smaller. The cost stands in a power of e, and so it takes over quickly."),
  read("One law for ice, water and steam",
    "So when kT is small compared with the attraction, the energy wins and the molecules clump: that is a liquid or a solid. When kT is large, the cost hardly matters, the numbers win, and they fly apart: that is a gas.",
    "So one law contains ice, water and steam. That does not mean we can calculate it. For water, with its odd-shaped molecules, working out the boiling point from this law alone is still a hard job for a large computer. There is not one molecule that moves, but all of them at once, and each changes the costs for the others."),
  ask("In a closed jar half full of water, some molecules are always in the air above. Leaving the water costs a lot of energy. Why don't they all go back in?", 0, [["There are so many more places to be in the air that some are there by chance", "Right. Each place in the air is very unlikely, because it costs energy. But a spread-out crowd has a great many of them."], ["The air holds them up, like wood on water", "Take all the air out of the jar and there is just as much vapor. Air has nothing to do with it."], ["Molecules of water in the air no longer attract the liquid", "They do attract. Any one that hits the surface is likely to stick. But others break loose in the meantime."]]),
  read("Who can climb to height h?",
    "Now the second part, the speeds. Not all molecules in a gas have the same speed. How many are fast? The thin air on a mountain can tell us, by a short argument.",
    "Think of two levels in the still air: a floor, and another level at the height h above it. Look at molecules crossing the floor on their way up. Let u be only the upward part of the speed. How fast one moves sideways makes no difference to how high it gets, for gravity pulls straight down and changes only the upward part.",
    "If nothing hits it, one that starts with upward speed u gets to the height h where its energy of motion is used up: ½ m u² = m g h. The mass stands on both sides, so it cancels, and h is ½ u² divided by g. Try it: at 410 m/s, ½ u² is 84,000, and divided by 9.8 that is 8,600 meters. A slower one turns back earlier. A faster one is still on its way up there.",
    { kind: "free", shows: "Four molecules that start from the floor", alt: "Four molecules that start upward from the floor, and a dotted line at the height h. The blue one starts slower than u and turns back halfway. Two orange ones start with the same upward speed u, one of them flying sideways as well, and both just reach the level h. The purple one starts faster than u and flies on through the level.", parts: [
      { ground: [[-0.6, 0], [8.4, 0]] }, { line: [[-0.6, 3], [8.4, 3]], dash: true, tone: "quiet", name: "level" }, { text: "level h", at: [0.35, 3.32], name: "level" },
      ...climb(0, 0.42, 0.72, 2.83, "blue", "slower"), ...climb(1.9, 0.3, 1, 4, "orange", "just"), ...climb(3.5, 0.9, 1, 4, "orange", "just"), ...climb(7.5, 0.18, 1.3, 1.75, "purple", "faster"),
      { text: "slower", at: [0.15, -0.62], tone: "blue", name: "slower" }, { text: "u", at: [1.9, -0.62], tone: "orange", name: "just" }, { text: "u", at: [3.5, -0.62], tone: "orange", name: "just" }, { text: "faster", at: [7.5, -0.62], tone: "purple", name: "faster" },
    ] },
    "The two orange ones start with the same u, and one of them also flies sideways. Both get just as high. So those that cross level h going up are exactly those that left the floor faster than u."),
  work("Count the crossings", [
    "We want to know what share of the molecules that cross the floor upward are faster than u. We need not measure it. We only have to count up at level h, for there just the fast ones arrive.",
    "In the sketch 8 molecules cross the floor upward, in order of their speed. The orange ones are faster than u.",
    { kind: "free", shows: "Molecules that cross the floor and the level h", alt: "Eight arrows start upward from the floor, in order of their length, which is the upward speed. A dotted line across them marks the speed u. Three of them, the orange ones, are longer than u. Above, at the level h, just these three arrive, each slower than it was. Their three arrows are short, middle and long, like those at the floor.", parts: [
      { ground: [[-0.6, 0], [8, 0]] }, { line: [[-0.6, 3.3], [8, 3.3]], weight: "thin", name: "level" }, { text: "level h", at: [0.3, 3.68], name: "level" }, { line: [[-0.6, 1.4142], [8, 1.4142]], dash: true, tone: "purple", name: "u" }, { text: "u", at: [-0.3, 1.75], tone: "purple", name: "u" },
      ...many(8).map((i): Part => ({ arrow: [[i + 0.2, 0], [i + 0.2, upward((7.5 - i) / 8)]], tone: i > 4 ? "orange" : "blue", name: i > 4 ? "fast" : "slow" })),
      ...many(3).map((i): Part => ({ arrow: [[i + 5.2, 3.3], [i + 5.2, 3.3 + upward((2.5 - i) / 3)]], tone: "orange", name: "arrive" })),
    ] },
  ], [
    ["Crossings at h = crossings at the floor that are faster than u", "Everything is steady. So as many of them pass level h each second as leave the floor each second.", point("u", "fast", "+arrive")],
    ["At level h the mix of speeds is the same as at the floor", "Each one has lost speed on the climb, so there are slow ones, middling ones and fast ones again. The air there has the same temperature. It is only thinner. Then the molecules hit each other less often, but that changes only how soon the speeds settle, and not how they are spread in the end.", point("arrive", "slow", "fast")],
    ["But the air is thinner, by the factor e^(−m g h/(k T))", "This we know from the first part of the lesson."],
    ["So fewer cross there, by just this factor", "The same mix of speeds, but fewer molecules. Half as many molecules make half as many crossings. (In the sketch it is 3 for every 8.)", "How many cross level h, compared with all that cross the floor?", point("arrive", "slow", "fast")],
    ["So e^(−m g h/(k T)) is the share of the crossings at the floor that are faster than u", "The first line says that only the fast ones arrive at h. The fourth says what part of all the crossings arrive there. They count the same molecules.", point("u", "slow", "fast")],
    ["m g h = ½ m u²", "That is how h and u belong together. So we can put the speed in, and the height drops out."],
    ["The share faster than u is e^(−½ m u²/(k T))", "Nothing in it speaks of a height any more. It is a law about speeds alone."],
  ], "It is Boltzmann's factor again, now with the energy of motion. For nitrogen at 285 K, 37 percent of those that cross upward do so faster than 410 m/s."),
  read("But molecules hit each other",
    "But molecules do hit each other. Hardly one of them gets from the floor to a height of 8 km without a hit. Doesn't that spoil it?",
    "In a gas at rest with itself, for each molecule knocked off its path another is knocked onto it. The second one has the same speed and direction as the first one had, and goes on in its place. So the count comes out the same."),
  work("From “faster than u” to “near u”", [
    "We know the share of crossings faster than u. What is the share right at u? Raise u by a tiny amount du, and see how many drop out of the count. Try it first in units where k T/m is 1. Then the share faster than u is e^(−½ u²), the orange curve.",
    { kind: "curves", x: [0, 2.9], y: [0, 1.08], names: ["u", "share faster than u"], curves: [{ of: "exp(-x^2/2)", tone: "orange", name: "curve" }], slope: { at: 1, run: 0.32, labels: ["du", "drop out"] }, marks: [{ x: 1, name: "one", drop: ["1", "0.6065"] }], rough: "The step du is drawn much too large." },
  ], [
    ["Faster than 1: e^(−0.5) = 0.6065", "½ × 1² is 0.5.", point("one")],
    ["Faster than 1.01: e^(−0.51005) = 0.6005", "½ × 1.01² is 0.51005.", point("run", "curve")],
    ["The difference is 0.006, one percent of 0.6065", "These are the ones that are faster than 1 and not faster than 1.01. So their speeds lie between the two.", "Who are the molecules that dropped out?", point("rise", "run")],
    ["½ (u + du)² = ½ u² + u du", "Now for any u. The square has one more piece, ½ du². It is tiny times tiny, so we drop it. (Here u du is 0.01, and ½ du² is 0.00005.)"],
    ["The exponent ½ m u²/(k T) grows by m u du/(k T)", "The same, with m and kT back in place."],
    ["The share of faster ones shrinks by that fraction of itself", "A small s more in the exponent multiplies by e^(−s), and that is 1 − s. With our numbers: by one percent of itself.", point("rise")],
    ["Crossings near u: u times e^(−½ m u²/(k T))", "The fraction, times the share it is taken from. We have left out m/(k T) and du, because they are the same for every u. So this says how the crossings are spread, but not yet how many there are."],
  ]),
  read("At the gate and in the photo",
    "One care is needed. We counted molecules that cross the floor. What we want is the mix inside the gas, as if we stopped time and took a photo. The two are not the same.",
    "Think of a road. On every kilometer there are 10 slow cars, at 50 km/h, and 10 fast ones, at 100 km/h. Take a photo from above, and half of the cars in it are fast. Now stand at a gate and count for one hour. All the slow cars within 50 km get to you, and that is 500. But the fast ones come from as far as 100 km away, and that is 1,000. At the gate, two cars out of three are fast.",
    { kind: "free", shows: "A road with a gate at its end", alt: "Two lanes that lead to a gate, with ten cars on each, equally far apart. Each car stands for 100. On the fast lane all ten cars, from as far as 100 km away, reach the gate within the hour. On the slow lane only the five nearest do, from 50 km. The five others are gray.", parts: [
      ...many(2).map((lane): Part => ({ line: [[-10.2, 2.6 * lane], [0, 2.6 * lane]], tone: "quiet" })), { line: [[0, -1.2], [0, 4.2]], weight: "thick", label: "gate", name: "gate", side: "above" },
      ...many(10).map((i): Part => ({ thing: "car", at: [-0.62 - i, 2.6], size: 0.42, tone: "orange", name: "fast" })), ...many(10).map((i): Part => ({ thing: "car", at: [-0.62 - i, 0], size: 0.42, tone: i < 5 ? "blue" : "quiet", name: i < 5 ? "slow" : "later" })),
      { span: [[-10, 2.6], [0, 2.6]], is: 100, away: -16, label: "fast: 100 km", tone: "orange", name: "fast" }, { span: [[-5, 0], [0, 0]], is: 50, away: -16, label: "slow: 50 km", tone: "blue", name: "slow" },
    ] },
    "In the sketch each car stands for 100. In the photo there are as many slow ones as fast ones. The gray ones come too late for our hour.",
    "Can we work out the photo from the count at the gate? Yes: divide each count by the speed. 500 ÷ 50 is 10, and 1,000 ÷ 100 is 10. That takes the advantage of the fast ones away again. Now we do the same with the molecules."),
  work("The spread of speeds", [
    "We have the count at the gate: the crossings near u go as u times e^(−½ m u²/(k T)). We want the photo, the mix inside the gas.",
  ], [
    ["Twice as fast, twice as many crossings", "In a time t, all that are closer than u t get to the floor. So a fast molecule crosses more often than a slow one, in proportion to its speed u."],
    ["The crossings near u are u times the share in the gas near u", "Again we leave out the numbers that are the same for every u."],
    ["The share in the gas near u goes as e^(−½ m u²/(k T))", "To get the mix inside the gas we divide by u, as we did with the cars. The u in front goes away.", "The crossings go as u times e^(−½ m u²/(k T)). What is left for the gas?"],
    ["All the shares together must make 1", "Every molecule has some speed. So we must put the right number in front."],
    ["f(u) = √(m/(2 π k T)) e^(−m u²/(2 k T))", "What is left is the share of molecules with an upward speed near u, for each unit of speed. The root in front only makes all the shares add up to 1. (Where it comes from, you will see soon.) The power is the same as before, with the ½ written below the line."],
  ], "The curve is a bell with its middle at zero. A negative u means: on the way down. The square makes no difference between up and down, so both sides are alike."),
  work("What the width of the bell tells", [
    "It is the same bell as in the lesson on probability. There the exponent was −x²/(2σ²), where σ² is the average of x². What is the average of u²?",
    { kind: "curves", x: [-3.1, 3.1], y: [0, 1.12], names: ["u", ""], curves: [{ of: "exp(-x^2/2)", tone: "blue", name: "bell" }], area: { from: -1, to: 1, label: "2 of 3" }, ticks: { x: [[-1, "−σ"], [1, "σ"]] }, points: { left: [-2.1, 0.5], right: [2.1, 0.5] }, also: [{ text: "sinking", at: "left", name: "sinking" }, { text: "rising", at: "right", name: "rising" }] },
  ], [
    ["Compare: x²/(2σ²) and m u²/(2 k T)", "x and u play the same part: the thing that is spread. What multiplies its square must be the same."],
    ["1/σ² = m/(k T)", "The 2 below the line is in both, so it drops out."],
    ["σ² = k T/m", "Turn both sides over."],
    ["The average of u² is k T/m", "Because σ² is the average of the square. Remember that, we will need it soon."],
    ["The average of ½ m u² is ½ k T", "Multiply by ½ m. The mass cancels. That is just the share that the last lesson gave to each direction. We have come to it by a new road.", "Then what is the average energy of this upward motion?"],
    ["Nitrogen at 300 K: √(4.14 × 10⁻²¹ ÷ 4.65 × 10⁻²⁶) = 298 m/s", "That is σ, the width of the bell. So about two molecules in three rise or sink with less than 298 m/s. They are the gold part of the bell.", point("+area", "axes")],
  ]),
  read("Why there is a π in it",
    "A bell made of speeds, and a π in front of it. Where does a circle come in?",
    "The number in front has to make the whole area under the curve 1. So we must know the area first. Take the plain bell e^(−x²) and call the area under it A. Add up thin strips with a calculator, and you find that A is about 1.7725. That is the square root of π.",
    { kind: "free", shows: "A round hill made of two bells", alt: "A round hill in space. A blue bell runs over its top along x, and a gold bell along y. Around the hill go level rings. One of them, the orange one, goes around it halfway down.", view: { turn: 25, lift: 24 }, parts: [
      ...HILL, { circle: [0, 0, 1.3], r: 0.8326, around: [0, 0, 1], tone: "orange", weight: "thick", name: "ring" }, { text: "x", at: [2.75, 0, 0], tone: "blue", name: "bells" }, { text: "y", at: [0, 2.9, 0], tone: "gold", name: "bells" },
    ] },
    "The circle comes in by a trick: look for A × A instead of A. Take two bells, one along x (blue) and one along y (gold), and multiply them. They make a hill, and the hill is round. The orange line goes around it at one height, and it is a circle. Cut it into thin rings, and you find that its volume is π. So A × A = π, and A = √π. Our own bell is this one, stretched sideways."),
  work("Going deeper: two bells make a hill", [
    "(Steps called “Going deeper” work out in full what the others only use. You can pass them by.) We look for the exact area A under the plain bell e^(−x²). Working along x alone gets us nowhere. So we go for A × A. That sounds harder. But it is easier, because a circle turns up.",
    "Take two such bells, one along x and one along y, and multiply them. Think of a floor with the directions x and y. Over each point we build up to the height e^(−x²) × e^(−y²). That is a hill.",
    { kind: "free", shows: "The hill, cut like a loaf of bread", alt: "The round hill of two bells. An upright slice is cut out of it at one fixed x, like a slice of bread. Its edge is a bell along y, lower than the bell over the middle.", view: { turn: 52, lift: 22 }, parts: [
      ...HILL, { line: [[0.7, -2.24, 0], ...fine.map((y) => over(0.7, y)), [0.7, 2.24, 0]], closed: true, fill: true, tone: "orange", name: "slice" }, { line: [[0, 0, 0], [0.7, 0, 0]], tone: "purple", weight: "thick", label: "x", name: "x" }, { text: "y", at: [0, 2.7, 0], tone: "gold", name: "bells" },
    ] },
  ], [
    ["e^(−x²) × e^(−y²) = e^(−(x² + y²))", "Powers of the same number: they add."],
    ["x² + y² = r²", "By Pythagoras, r is the distance from the middle. So the height is e^(−r²). It depends only on the distance, and the hill is round. There is our circle.", point("hill")],
    ["A slice at one fixed x has the area e^(−x²) × A", "Cut the hill like a loaf of bread. In such a slice, the orange one, x is one number, and only y runs. So the slice is the bell along y, made lower by the fixed factor e^(−x²).", point("slice", "x")],
    ["All slices together: A × A", "Now add up the slices for all x. The A is in each of them, and the factors e^(−x²) add up to the area of the bell along x. That is A once more.", "What do you get when you add up all the slices?", point("slice", "bells")],
  ], "So A × A is the volume of a round hill whose height is e^(−r²)."),
  work("Going deeper: cut the hill into rings", [
    "We can cut the same hill in another way: into thin rings around the middle, like the rings of an onion. A ring has the radius r and the width dr. In the sketch you look down on it from above.",
    { kind: "free", shows: "One ring of the hill, from above", alt: "A ring seen from above, with the radius r and the small width dr. Below it the same ring is cut open and laid out straight. It is a strip, 2π r long and dr wide.", points: { O: [0, 0], R: [1.2, 0], S: [1.44, 0] }, rough: "The width dr is drawn much too large.", parts: [
      { circle: "O", r: 1.44, fill: true, tone: "orange", weight: "thin", name: "ring" }, { circle: "O", r: 1.2, fill: true, tone: "blue", weight: "thin", name: "inside" }, { line: "O R", tone: "blue", label: "r", name: "r", side: "above" }, { line: "R S", weight: "thick", tone: "purple", name: "dr" }, { text: "dr", at: [1.85, 0], tone: "purple", name: "dr" },
      { line: [[-3.77, -2.5], [3.77, -2.5], [3.77, -2.26], [-3.77, -2.26]], closed: true, fill: true, tone: "orange", weight: "thin", name: "strip" }, { span: [[-3.77, -2.5], [3.77, -2.5]], away: -14, label: "2π r", name: "strip" }, { text: "dr", at: [4.15, -2.38], tone: "purple", name: "strip" },
    ] },
  ], [
    ["A ring covers the area 2π r dr", "Cut the ring open and lay it out straight. It is a strip as long as the circle, 2π r, and as wide as dr.", point("ring", "inside", "r", "dr", "+strip")],
    ["It holds the volume 2π r e^(−r²) dr", "Area times height. The height is nearly the same all around a thin ring."],
    ["Write s for r². Then ds = 2 r dr", "When r grows by dr, r² grows to r² + 2 r dr, and one piece that is too tiny to count."],
    ["The ring holds π e^(−s) ds", "The 2 r dr of the volume is just ds. This is why it had to be rings: without the r we could not go over to s."],
    ["e^(−s) ds is just what e^(−s) loses in the step ds", "A small step ds takes the share ds of it away, as we have seen with the air."],
    ["All the losses together are 1", "It starts at 1 and ends at nothing. What it loses on the way, piece by piece, is 1 in all.", "s runs from zero to as far as you like. How much does e^(−s) lose on the whole way?"],
    ["The hill has the volume π, and so A = √π", "π times 1. And the volume was A × A."],
    ["√π = 1.7725", "Test it with strips half a unit wide. The bell has the heights 1, 0.7788, 0.3679, 0.1054, 0.0183 and 0.0019 at x = 0, ½, 1, 1½, 2 and 2½, and the same to the left. Add them all and take half: 1.7723."],
  ]),
  work("Going deeper: fit it to our bell", [
    "Our bell is e^(−m u²/(2 k T)) and not e^(−x²). But it has the same shape. We only have to stretch it.",
  ], [
    ["x² stands for m u²/(2 k T)", "Then the two powers are the same."],
    ["u = x × √(2 k T/m)", "Solve for u²: x² times 2 k T/m. Then take the root."],
    ["The area becomes √π × √(2 k T/m)", "Going over from x to u stretches the bell sideways by the factor √(2 k T/m), while the heights stay. So the area grows by the same factor.", "The bell is stretched sideways. What happens to the area under it?"],
    ["Divide by this area, and all the shares add up to 1", "Any curve divided by its own area has the area 1."],
    ["1 / (√π × √(2 k T/m)) = √(m/(2 π k T))", "Multiply the two roots into one, and turn the fraction over."],
  ], "That is the root in front. The π comes from the round hill, and the hill is round because of Pythagoras."),
  read("Place and speed pay with the same coin",
    "Look at what the bell says. Up and down are equally likely, and very fast is rare.",
    "Notice what does not appear in this bell: the height h. The mix of speeds is the same everywhere. So the chance for the place is one factor, e^(−U/(k T)), and the chance for the speed is another, e^(−½ m v²/(k T)). Neither asks about the other, so we multiply them, as with two dice. And when we multiply, the powers of e add.",
    "So put the two results together. The chance of finding a molecule at a certain place with a certain velocity goes as e to the power of minus its total energy, U plus ½ m v², over kT. Place and motion pay with the same coin.",
    "(Close to the speed of light ½ m v² is no longer the energy of motion. Put in the right energy, count by momentum instead of speed, and the law still holds.)"),
  read("The same speeds in water and in steam",
    "Here is a surprise in it. In a liquid the molecules pull hard on each other. But the pulls only set the price of a place, never the price of a speed. So in water and in the steam above it, at one temperature, the molecules have the very same mix of speeds.",
    "Does a molecule not slow down when it tears itself loose from the water? It does. But only the fast ones get loose at all. It is the same as with the air on the mountain: each one that climbs gets slower, and only the fast ones make the climb.",
    "This also settles a question from the last lesson. Two atoms of one molecule are joined by a bond, like a spring. Why does the velocity of one tell nothing about the velocity of the other? Because the spring, too, sets only the price of a place. For the velocities there is one factor for each atom, and nothing that ties them together."),
  work("From one direction to three", [
    "The bell was about the upward part of the speed. What about the total speed v, in any direction? Draw every velocity as an arrow from one point. Then a molecule at rest is the point itself, and a fast one has a long arrow.",
    { kind: "pair", names: ["Speed v", "Speed 2 v"], alt: "Two balls. From the middle of the first, arrows of length v go out to its surface, where 14 dots mark their tips. From the middle of the second, arrows twice as long go out to a ball twice as wide. Its surface is four times as large, and at the same spacing it has room for 56 tips.",
      left: { kind: "free", shows: "Arrows of length v end on a ball", parts: ball(1, 14) },
      right: { kind: "free", shows: "Arrows of length 2 v end on a larger ball", parts: ball(2, 56) } },
  ], [
    ["Each direction has its own bell", "Sideways motion, along two directions, follows the same bell. A gas has no special direction."],
    ["The three factors multiply to e^(−m v²/(2 k T))", "The powers add, and by Pythagoras the squares of the three parts add up to v². So the chance of one certain arrow depends only on its length.", point("left.arrows")],
    ["The most likely single arrow is no speed at all", "The factor is largest for v = 0. But there is only one way to stand still, the point in the middle, and there are many directions in which to go at 500 m/s.", point("left.rest", "right.rest")],
    ["The number of arrows of length v goes as v²", "All arrows of length v end on a ball of radius v, and the surface of a ball grows as v². Twice the speed, four times as many ways: 14 dots on the small ball, and 56 on the large one, just as close together. (The gray dots are on the far side.)", "How does the number of ways grow with the speed?", point("left.tips", "+right.tips")],
    ["Share near v: v² × e^(−m v²/(2 k T))", "Multiply the falling exponential by v²: the number of arrows times the chance of each."],
    ["At v = 0.1 it is 0.01, at 1 it is 0.37, at 2 it is 0.07, at 3 only 0.001", "Try some numbers, in units where the power is just −v². At first v² grows faster than the power of e falls, so the curve climbs. Later the power of e takes everything away."],
  ], "You get a hump: few very slow ones, most in the middle, and a thin tail of very fast ones. James Clerk Maxwell found this curve in 1859, and it was printed in 1860."),
  graph("Maxwell's hump", "This is nitrogen. Raise the temperature and watch the tail on the right.", "gasspeeds", "The hump moves right and gets lower and wider, but the area under it stays the same: these are the same molecules. The most likely speed grows only as the square root of the temperature. The far tail grows enormously. That tail makes water evaporate and gets chemistry going, as you will see two lessons from now."),
  ask("The bell says that the most likely upward speed is zero. The hump says that almost no molecule is nearly at rest. Can both be right?", 1, [["No, one of the two curves must be wrong", "Both describe the same gas, but they answer different questions. One asks about a single direction, the other about the whole speed."], ["Yes. To be at rest, a molecule needs almost no speed in all three directions at once", "Right. In nitrogen at room temperature, about 13 molecules in every 100 rise or sink at less than 50 m/s. But only about 1 in 800 has a whole speed below 50 m/s."], ["Yes. The bell is for cold gas and the hump is for hot gas", "The temperature only sets how wide each curve is. A cold gas has a hump too, and a hot gas has a bell."]]),
  read("Going deeper: a debt from the last lesson",
    "In “What makes gas push” we showed that two mixed gases end up with equal average energies of motion. We took it that the velocities of two atoms that meet have nothing to do with each other.",
    "That is not quite so. Two atoms that rush at each other meet sooner than two that fly side by side. So among the pairs that meet there are too many head-on ones. With the bell in hand, we can do it right.",
    "The plan: first we ask what atom 1 loses in one collision, on average. Then we ask which pairs really meet, and take the average over them.",
    "Call the masses m₁ and m₂, and their sum M. As before, V is the velocity of the common center of mass, and w = v₁ − v₂ is the velocity of one as seen from the other. A collision keeps V and the length of w. It only turns w to a new direction. For hard balls every new direction is equally likely. (Softer atoms keep a part of the old direction. That only makes the trade slower.)"),
  work("Going deeper: what one hit carries across", [
    "We want the energy of atom 1 before and after. A collision is easy to describe with V and w. So we first write v₁ and v₂ with them.",
    { kind: "free", shows: "The velocities of two atoms, made of V and pieces of w", alt: "The arrow V goes to the right. From its tip a longer arrow, m₂ w/M, leads to the tip of v₁, and a shorter one in the opposite direction, minus m₁ w/M, leads to the tip of v₂. Two dotted circles around the tip of V show where the two arrows can point after a collision.", points: { O: [0, 0], C: [3.4, 0], one: [2.6, 2.4], two: [3.8, -1.2] }, parts: [
      { circle: "C", r: 2.53, dash: true, tone: "orange", weight: "thin", name: "after" }, { circle: "C", r: 1.265, dash: true, tone: "purple", weight: "thin", name: "after" },
      { arrow: "O one", label: "v₁", name: "v1", side: "above" }, { arrow: "O two", label: "v₂", name: "v2", side: "below" }, { arrow: "O C", tone: "blue", weight: "thick", label: "V", name: "V", side: "above" }, { arrow: "C one", tone: "orange", weight: "thick", label: "m₂ w/M", name: "w", side: "right" }, { arrow: "C two", tone: "purple", weight: "thick", label: "−m₁ w/M", name: "w", side: "right" },
    ] },
  ], [
    ["v₁ = V + m₂ w/M and v₂ = V − m₁ w/M", "Subtract the two, and you get w, because m₂ + m₁ is M. Multiply them by m₁ and m₂ and add, and you get M V. So both definitions are met.", point("V", "w", "v1", "v2")],
    ["Check: v₁ = 1 + 2 × 3/3 = 3 and v₂ = 1 − 1 × 3/3 = 0", "These are the carts of the last lesson, 1 kg at 3 m/s and 2 kg at rest. There V was 1 and w was 3."],
    ["½ m₁ (V + m₂ w/M)² = ½ m₁ V² + (m₁ m₂/M) V · w + ½ m₁ (m₂ w/M)²", "The energy of atom 1, multiplied out like any square: the first squared, twice the product, the second squared."],
    ["Only the middle term, (m₁ m₂/M) V · w, knows the direction of w", "In the last term only the length of w counts, and a collision does not change that. It does not change V either.", "Which of the three terms can change in a collision?"],
    ["After the collision it is zero on average", "The new direction of w has nothing to do with V: the orange and the purple arrow can end anywhere on their dotted circles, opposite each other. So V · w is above zero as often as below.", point("V", "w", "+after")],
    ["So atom 1 has lost (m₁ m₂/M) V · w, and atom 2 has gained it", "Before the collision this piece was there, and afterward, on average, it is gone. The total energy stays the same in a perfect bounce, so the other atom has it."],
  ], "One collision may carry energy either way. Only the average tells where it goes in the end."),
  read("Going deeper: which pairs really meet?",
    "So for many collisions we have",
    "energy that goes from 1 to 2 = (m₁ m₂/M) × average of V · w",
    "Here the average runs over the pairs that really meet. If V and w pointed together more often than apart, energy would flow from atom 1 to atom 2. If the average is zero, nothing goes across.",
    "So we must find out how V and w lie in the pairs that meet. Two things decide that: how common a pair is in the gas, and how soon it meets."),
  work("Going deeper: how common is a pair?", [
    "First let both gases have one temperature T. How common is a pair with the velocities v₁ and v₂? Multiply the two bells. The powers of e add up to −(m₁ v₁² + m₂ v₂²)/(2 k T). Now put in V and w.",
  ], [
    ["m₁ v₁² = m₁ V² + 2 (m₁ m₂/M) V · w + m₁ m₂² w²/M²", "This is the square from before, without the ½."],
    ["m₂ v₂² = m₂ V² − 2 (m₁ m₂/M) V · w + m₂ m₁² w²/M²", "The same for atom 2. There is a minus sign in v₂ = V − m₁ w/M, so the middle term has one too."],
    ["The middle terms are equal and opposite", "They cancel. This is the whole point.", "Add the two lines. What happens to the terms with V · w?"],
    ["The first terms make M V²", "m₁ + m₂ is M."],
    ["The last terms make (m₁ m₂/M) w²", "Take m₁ m₂ w²/M² out of both. What is left is m₂ + m₁, which is M, and it cancels one M below the line."],
    ["m₁ v₁² + m₂ v₂² = M V² + (m₁ m₂/M) w²", "Check it with the carts: on the left 1 × 9 + 0 = 9, on the right 3 × 1 + (2/3) × 9 = 9."],
  ], "So the crowding is one factor for V times another for w. No piece of it asks for the angle between the two. (Does going over from v₁ and v₂ to V and w spoil the count? No. We get V and w by multiplying with fixed numbers and adding. Such a recipe stretches and shears every small patch of velocities in the same way, wherever it lies. So no angle gains an advantage.)"),
  read("Going deeper: the balance is real",
    "How soon a pair meets depends on w alone, because w is how fast the two approach each other. So here is where the head-on pairs get their advantage: a fast w counts more.",
    "Favor the fast w as much as you like. For every w, V still points all ways equally often, and the average of V · w is zero. No energy goes across.",
    "So equal temperature is a true balance, however the atoms choose whom to meet. The gap in the proof is closed."),
  work("Going deeper: heat flows from hot to cold", [
    "And if gas 1 is hotter? Then each bell has its own temperature, T₁ and T₂. The power of e for a pair is now −m₁ v₁²/(2 k T₁) − m₂ v₂²/(2 k T₂). We look only at the terms with V · w.",
  ], [
    ["From atom 1: −(m₁ m₂/M) V · w/(k T₁)", "Its middle term was 2 (m₁ m₂/M) V · w. Divide by 2 k T₁, and keep the minus sign of the power."],
    ["From atom 2: +(m₁ m₂/M) V · w/(k T₂)", "Here the middle term had a minus sign, and two of them make a plus."],
    ["The middle terms no longer cancel", "One is divided by T₁ and the other by T₂."],
    ["They leave the factor e^(b V · w), where b = (m₁ m₂/(M k)) (1/T₂ − 1/T₁)", "Take out what the two have in common, and call the rest b. The other terms hold only the lengths of V and w, so they do not care about the angle."],
    ["With T₁ above T₂ this b is positive", "Say 600 K and 300 K: 1/300 is larger than 1/600.", "Gas 1 is the hotter one. Is b above zero or below?"],
    ["So pairs with a positive V · w are more common", "For them the power b V · w is above zero, and the factor is larger than 1."],
    ["Energy goes from 1 to 2", "The average of V · w is now above zero, and that average told us how much goes across."],
  ], "Heat flows from hot to cold. We did not put that in. It came out of the collisions."),
  read("Checking it with a spinning shaft",
    "Can you see single speeds? Heat a metal in an oven with a small hole and let atoms stream out into a vacuum. Put two disks on one turning shaft in their way, each with a slot. An atom that gets through the first slot needs time to reach the second. In that time the shaft has turned, and the second slot, which was a little behind, has come up. Only atoms with just the right speed find the second slot open. (A much slower one can slip through a whole turn later. Extra disks in between stop those.)",
    { kind: "free", shows: "Two disks on one shaft", alt: "An oven with a small hole on the left. An atom flies out of it to the right, along a line above a shaft that turns. It is just passing the slot in a first disk. Farther along the shaft sits a second disk. Its slot is a little behind. When the shaft has turned a bit more, it stands where a dotted line shows that the atom will arrive.", view: { turn: 38, lift: 18 }, parts: [
      { line: [[-3.1, 0, 0.55], [-3.1, 0, 1.55], [-4.6, 0, 1.55], [-4.6, 0, 0.55]], closed: true, fill: true, tone: "gold", weight: "thick", name: "oven" }, { text: "oven", at: [-3.85, 0, 1.05], name: "oven" }, { line: [[-1.6, 0, 0], [0, 0, 0]], weight: "thick", tone: "quiet", name: "shaft" },
      ...disk(0, 0), { line: [[0, 0, 0], [3.4, 0, 0]], weight: "thick", tone: "quiet", name: "shaft" }, { line: [[-3.1, 0, 1.05], [0, 0, 1.05]], tone: "orange", dash: true, name: "atom" }, { line: [[1.7, 0, 1.05], [3.4, 0, 1.05]], tone: "orange", dash: true, name: "atom" }, { arrow: [[0, 0, 1.05], [1.7, 0, 1.05]], tone: "orange", name: "atom" }, { dot: [0, 0, 1.05], tone: "orange", size: 1.5, name: "atom" }, { text: "atom", at: [1.5, 0, 1.5], tone: "orange", name: "atom" },
      ...disk(3.4, -36), { circle: [3.4, 0, 1.05], r: 0.12, tone: "orange", weight: "thin", name: "atom" }, { text: "slot", at: [3.4, -1.45, 1.35], name: "slots" }, { line: [[3.4, 0, 0], [4.6, 0, 0]], weight: "thick", tone: "quiet", name: "shaft" }, { arc: [4.3, 0, 0], r: 0.5, from: TURN[0], to: TURN[1], around: [1, 0, 0], tip: true, tone: "purple", name: "turning" },
    ] },
    "In the sketch an atom is just passing the first slot. The small ring is where it will meet the second disk. The slot is on its way to that place.",
    "Change the speed of the shaft, count how many atoms arrive, and you draw the curve point by point. It fits.",
    "Notice that a beam through a hole contains more of the fast ones than the gas itself does, for the same reason as our crossings of the floor. A fast atom comes by the hole more often."),
  work("Which speed gets through?", [
    "Two disks sit 0.3 m apart on a shaft that turns 50 times a second. The slot in the second disk is a tenth of a turn behind the first. How fast must an atom be?",
    "In the sketch you look along the shaft, from the oven. An atom goes through the first slot at this moment.",
    { kind: "free", shows: "The two slots, seen along the shaft", alt: "A disk seen along its shaft, turning against the clock. The first slot is at the top. The slot of the second disk is a tenth of a turn, 36 degrees, to the right of it, so it comes to the top a little later.", points: { O: [0, 0], A: [0, 2], B: [1.1756, 1.618] }, parts: [
      { circle: "O", r: 2, fill: true, tone: "blue", name: "disk" }, { line: "O A", tone: "quiet", weight: "thin", name: "angle" }, { line: "O B", tone: "quiet", weight: "thin", name: "angle" }, { angle: "B O A", out: 1.5, name: "angle" }, { text: "1/10 turn", at: [1.08, 0.32], name: "angle" }, { line: [[0, 1.1], [0, 2]], tone: "orange", weight: "thick", name: "first" }, { line: [[0.647, 0.89], [1.1756, 1.618]], tone: "purple", weight: "thick", name: "second" },
      { text: "first slot", at: [-0.2, 2.35], tone: "orange", name: "first" }, { text: "second slot", at: [2.45, 1.85], tone: "purple", name: "second" }, { arc: "O", r: 2.3, from: 150, to: 215, tip: true, name: "turning" },
    ] },
  ], [
    ["One turn takes 1/50 s", "There are 50 turns in a second.", point("turning", "disk")],
    ["A tenth of a turn takes 1/500 s", "After this time the second slot stands where the first one was. That is when the atom must arrive.", point("second", "first", "angle")],
    ["Speed = 0.3 × 500 = 150 m/s", "It must cover 0.3 m in 1/500 of a second. Speed is distance divided by time, and to divide by 1/500 means to multiply by 500.", "How fast is an atom that covers the 0.3 m in this time?"],
    ["The next chance: 1.1 turns, 0.022 s, only 14 m/s", "The slot comes by again after one more whole turn. A very slow atom can use that. These are the ones that the extra disks stop."],
  ]),
  number("Two disks sit 0.5 m apart on a shaft that turns 100 times a second. The slot in the second disk is a quarter turn behind. What is the highest speed at which an atom can pass both, in m/s?", 200, "m/s", "How long does a quarter turn take?", "A quarter turn takes 1/400 s. The atom must cover 0.5 m in that time: 0.5 × 400 = 200 m/s. Next would come an atom that takes one and a quarter turns, at only 40 m/s."),
  read("Counting the places where energy can hide",
    "Now the third part: how much energy does a molecule have on average? The same law tells it.",
    "Along one direction the average of u² is k T/m, as the bell told us. So the average of ½ m u² is ½ kT, whatever the mass, just as in the lesson on gases. Three directions make 3/2 kT.",
    "But a molecule can hold energy in other places too. It can turn, it can shake, and the bond between its atoms can be stretched. That last one is not motion at all. Does it get a share?"),
  work("What about energy that is stored?", [
    "A spring stretched by x holds the energy ½ K x², where K is its stiffness. How much is that on average, when the spring hangs in a crowd at the temperature T? The sketch shows this cost for a soft spring and for one that is 4 times as stiff.",
    { kind: "curves", alt: "Two bowls that show the cost ½ K x² of a stretch x. The one for the stiff spring is steep and narrow, the one for the soft spring wide. A dotted line runs across both at the height ½ k T. It meets the wide bowl twice as far from the middle as the narrow one.", x: [-1.75, 1.75], y: [0, 1.3], names: ["x", "½ K x²"], curves: [{ of: "x^2/2", tone: "blue", label: "soft", name: "soft" }, { of: "2 x^2", tone: "orange", label: "stiff", name: "stiff" }], levels: [{ y: 0.5, label: "½ k T", name: "share", tone: "purple" }], marks: [{ x: 1, on: 0, name: "wide" }, { x: -1, on: 0, name: "wide" }, { x: 0.5, on: 1, name: "narrow" }, { x: -0.5, on: 1, name: "narrow" }], also: [-1, -0.5, 0.5, 1].map((x): Part => ({ line: [[x, 0], [x, 0.5]], dash: true, tone: "quiet", name: Math.abs(x) === 1 ? "wide" : "narrow" })) },
  ], [
    ["The chance of a stretch x goes as e^(−½ K x²/(k T))", "That is Boltzmann's law, with ½ K x² as the cost U of the place x. A wide stretch costs much, so it is rare.", point("soft", "stiff")],
    ["The chance of a speed u went as e^(−½ m u²/(k T))", "Put the two side by side."],
    ["It is the same bell, with x in place of u and K in place of m", "Nothing else has changed. So everything we know about one bell holds for the other.", "What is the difference between the two lines?"],
    ["The average of x² is k T/K", "For the speeds, the average of u² was k T/m. Put K for m. So with 4 times the stiffness the typical stretch is only half as wide.", point("wide", "narrow")],
    ["The average of ½ K x² is ½ k T", "Multiply by ½ K, and the stiffness drops out. In the sketch both curves meet the same line.", point("+share", "wide", "narrow")],
  ], "So the stretch gets ½ kT as well. A stiff spring is stretched less, but its energy is the same. Something on a spring has both shares, one in the motion and one in the stretching."),
  read("Equal shares",
    "What did we need for this? Only that the energy goes as the square of something, of a speed or of a stretch. The number that multiplies the square drops out, whether it is a mass or a stiffness.",
    "So we have a general rule. In the old physics, every independent way to hold energy as a square gets an equal share, ½ kT. This is called equipartition, which means just that: equal parts."),
  work("Count for a molecule of two atoms", [
    "Now count for a molecule of two atoms, as in oxygen or nitrogen. In how many ways can it hold energy as a square?",
    { kind: "free", shows: "A molecule of two atoms, and its shares of energy as boxes", alt: "A molecule: two atoms with a spring between them. Below it, seven equal boxes in a row, one for each share of energy. Three are for moving, two for turning and two for vibrating. The first six are motion, and the last one is the stretch of the spring.", parts: [
      { spring: [[2.5, 2.9], [4.5, 2.9]], tone: "ink", name: "molecule" }, { thing: "ball", at: [2.3, 2.9], size: 1, tone: "gold", name: "molecule" }, { thing: "ball", at: [4.7, 2.9], size: 1, tone: "gold", name: "molecule" },
      ...boxes(0, 3, "orange", "moving", "move"), ...boxes(3, 2, "blue", "turning", "turn"), ...boxes(5, 2, "purple", "vibrating", "shake"), { span: [[0.05, 1], [5.95, 1]], away: 14, label: "motion", name: "motion" }, { span: [[6.05, 1], [6.95, 1]], away: 14, label: "stretch", name: "stretch" },
    ] },
  ], [
    ["Moving through space: 3 shares", "One for each direction.", point("molecule", "+move")],
    ["Turning over about two axes: 2 shares", "The energy of turning is ½ I ω², a square as well. The third axis, along the line between the atoms, does not count. We come back to it.", point("molecule", "+turn")],
    ["Vibrating along the line between the atoms: 2 shares", "One for motion and one for stretch.", "How many shares does the vibrating get, one or two?", point("molecule", "+shake")],
    ["Together 7 shares, or 7/2 kT", "3 + 2 + 2, and each is ½ kT.", point("move", "turn", "shake")],
    ["Check the motion: 2 × 3 = 6 shares", "Each of the two atoms must have its own 3/2 kT of motion, whatever holds them together. That makes 6 shares of motion, and we have them: 3 + 2 + 1. The seventh is the stretch.", point("move", "turn", "shake", "+motion", "+stretch")],
  ]),
  work("From the shares to γ", [
    "We can test this. When a gas is squeezed quickly, its pressure goes up as 1/V^γ. The number γ, gamma, depends on how much energy each molecule stores: P V = (γ − 1) × energy. You know both from the last lesson.",
  ], [
    ["P V is kT for each molecule", "That is the gas law, P V = N k T, for N = 1."],
    ["γ − 1 = kT ÷ (energy of one molecule)", "Divide both sides by the energy."],
    ["Single atoms: γ = 1 + 2/3 = 1.67", "Their energy is 3/2 kT, and 1 divided by 3/2 is 2/3."],
    ["Two atoms: γ = 1 + 2/7 = 1.29", "Their energy is 7/2 kT.", "And with 7/2 kT for each molecule?"],
  ], "The more ways a molecule has to hold energy, the closer γ comes to 1. You can measure γ with the speed of sound, because sound is made of quick squeezes."),
  number("Suppose a molecule stores only 5 shares, 5/2 kT, because it does not vibrate. What is γ?", 1.4, "", "γ − 1 is kT divided by the energy of one molecule.", "1 + 1/2.5 = 1.4. Keep this number in mind."),
  read("Where it went wrong",
    "Helium and argon, made of single atoms, give 1.66 and 1.67. Wonderful.",
    "But oxygen, nitrogen and hydrogen, with two atoms each, give 1.40, not 1.29. It is as if they could not vibrate. Iodine vapor, also two atoms, gives about 1.3. So a heavy, loosely bound pair does vibrate, more or less.",
    "Bigger molecules have more ways to turn and shake, so γ is lower: 1.31 for ammonia, 1.2 for ethane. That is the right direction, but it is not enough. The full count, with every atom free to shake, would make it 1.11 and 1.05. So the real molecules hold much less energy than they should."),
  work("Going deeper: the full count for a big molecule", [
    "Where do 1.11 and 1.05 come from? Ammonia has 4 atoms, one of nitrogen and three of hydrogen. Ethane has 8, two of carbon and six of hydrogen. Suppose every atom is free to shake.",
  ], [
    ["Ammonia: 4 × 3 = 12 shares of motion", "Every atom has three directions, whatever holds it."],
    ["3 of them travel and 3 turn, so 6 shake", "The atoms do not lie on one line, so the molecule can turn about three axes. The rest of the motion must be shaking."],
    ["6 more shares for the stretch", "Every way of shaking has a share in the motion and one in the bonds that are bent or stretched.", "What does each way of shaking bring besides its motion?"],
    ["18 shares: γ = 1 + 2/18 = 1.11", "It is measured as 1.31."],
    ["Ethane: 24 of motion and 18 of stretch, 42 in all", "8 × 3 is 24. Take away 3 for travel and 3 for turning, and 18 ways of shaking are left."],
    ["γ = 1 + 2/42 = 1.05", "It is measured as 1.2."],
  ], "A larger γ means fewer shares. So most of the shaking that we counted is not there."),
  read("Motions that freeze",
    "It gets worse. Heat oxygen to 2,000 K and its γ sinks toward 1.29, the value for 7 shares. So at last it does vibrate. Cool hydrogen below about 60 K and its γ climbs to 1.67, the value for 3 shares, as if it had even stopped turning.",
    { kind: "curves", alt: "A graph of γ for hydrogen, from cold on the left to hot on the right. Below 60 kelvins it is close to 1.67, the dotted line for 3 shares. Then it falls, and from about 300 kelvins on it runs along 1.40, the line for 5 shares. Toward 2,000 kelvins it sinks again, toward 1.29, the line for 7 shares.", x: [1.5, 3.5], y: [1.2, 1.72], names: ["", "γ"], curves: [{ of: "1 + 1/(1.5 + 1/(1 + exp(-8.6 (x - 2.15))) + (5990/10^x)^2 exp(5990/10^x)/(exp(5990/10^x) - 1)^2)", tone: "orange", name: "hydrogen" }], also: [{ text: "hydrogen", at: [2.62, 1.5], tone: "orange", name: "hydrogen" }], levels: [{ y: 1.6667, label: "3 shares", name: "three", from: 1.8 }, { y: 1.4, label: "5 shares", name: "five", to: 2.35 }, { y: 1.2857, label: "7 shares", name: "seven", to: 3.3 }], ticks: { x: [[1.778, "60 K"], [2.477, "300 K"], [3.301, "2,000 K"]], y: [[1.6667, "1.67"], [1.4, "1.40"], [1.2857, "1.29"]] }, rough: "Each step to the right multiplies the temperature." },
    "Follow the curve for hydrogen from right to left, from hot to cold. It steps up from one dotted line to the next.",
    "Motions seem to freeze, one after the other. No spring and no force can do that in the old physics. Each share is ½ kT, however stiff the spring and however cold the gas.",
    "Maxwell knew it, and said that this was the greatest difficulty the theory had met. It was the first clear sign, long before 1900, that something was wrong with the laws of motion themselves."),
  read("Energy comes in lumps",
    "In quantum mechanics something that vibrates cannot have just any energy. It is a trapped wave, like the electron in the atom, and its energies are the rungs of a ladder. You can stand on a rung, but not between two.",
    "Here the rungs are evenly spaced. The spacing is ħ ω, where ω is how fast it vibrates, in radians per second, and ħ is Planck's constant divided by 2π, 1.05 × 10⁻³⁴ joule seconds. In words: the faster something vibrates, the larger is the lump of energy it can take or give."),
  read("Why are the rungs evenly spaced?",
    "A thing on a spring swings at the same rate whether it swings wide or narrow. That was the special thing about springs. So if it carries charge and shines, all its light has that one rate ω, from wherever on the ladder it comes.",
    "Light of the rate ω comes in photons, and each photon takes away ħ ω. That energy must come from a step down the ladder. Then every step down must have this same size, wherever on the ladder it starts.",
    { kind: "levels", levels: [{ energy: 0 }, { energy: 1 }, { energy: 2 }, { energy: 3 }, { energy: 4 }], jumps: [{ from: 4, to: 3, light: "ħ ω" }, { from: 1, to: 0, light: "ħ ω" }] },
    "Look at the two orange steps, one near the top of the ladder and one at the bottom. The same light comes out, so they are equally long.",
    "(That is an argument, not a full proof. The full theory gives the same.)"),
  read("Boltzmann's law on a ladder",
    "Boltzmann's law still rules, in a new form that is the truest one: the chance of finding a system in a state with energy E goes as",
    "e^(−E/(k T))",
    "Before, we asked for a place and a speed. Now we ask for a state, one of those that the waves allow. (The form with an exact place and an exact speed can't be the last word, for nothing has both at once. It is excellent whenever the rungs are close together.)",
    "On our ladder each rung costs ħ ω more than the one below it. So the second rung is rarer than the first by e^(−ħ ω/(k T)), and the third is rarer than the second by the same factor, and so on up."),
  work("Large steps and small steps", [
    "How much energy does the crowd put into the vibrating? That depends on one thing only: how large is the step, compared with kT?",
    "The sketch shows 21 molecules on two ladders. The purple arrow is as long as one kT.",
    { kind: "pair", names: ["Step = 3 kT", "Step = 0.1 kT"], alt: "Two ladders of energy at the same scale, each with 21 molecules, and an arrow as long as one kT. On the left the rungs are 3 kT apart: 20 molecules stand on the lowest rung, and one on the next. On the right the rungs are only a tenth of a kT apart. There the molecules stand on many rungs, crowded at the bottom and fewer higher up.",
      left: { kind: "free", shows: "A ladder with large steps", parts: [...ladder([0, 3]), ...many(20).map((i): Part => ({ dot: [0.075 + 0.15 * i, 0.13], tone: "orange", size: 0.65, name: "low" })), { dot: [1.5, 3.13], tone: "orange", size: 0.65, name: "high" }] },
      right: { kind: "free", shows: "A ladder with small steps", parts: [...ladder(many(39).map((i) => 0.1 * i)), ...many(21).map((i): Part => ({ dot: [0.15 + 2.7 * spread(i), 0.1 * Math.floor(-10 * Math.log(share(i, 21))) + 0.04], tone: "orange", size: 0.75, name: "spread" }))] } },
  ], [
    ["Step = 20 kT: the second rung is rarer by e^(−20)", "That is two in a billion. If the step is much larger than kT, nearly every molecule sits on the lowest rung. (The next one would be far above our sketch.)"],
    ["A little heat changes nothing", "Make it 10 percent hotter, and the step is still 18 kT. Nobody can pay for it, so the vibrating takes no heat.", "Now warm this gas a little. What do the molecules do on the ladder?"],
    ["Step = 3 kT: rarer by e^(−3) = 0.05", "One in twenty now stands a rung higher. The motion begins to wake up.", point("left.rungs", "left.low", "left.high", "left.kT")],
    ["Step = 0.1 kT: rarer by e^(−0.1) = 0.90", "Each rung holds nearly as many as the one below. It takes ten rungs until 37 percent is left.", point("right.rungs", "right.spread")],
    ["Then the average energy is about 10 × 0.1 kT = 1 kT", "On average a molecule stands about ten rungs up, and each rung is worth a tenth of kT. That is the old share, ½ kT for the motion and ½ kT for the stretch. (The next lesson does the sum exactly.)", point("right.spread", "right.kT")],
  ], "If kT is many steps high, the molecules spread over so many rungs that the steps hardly show, and the old share of kT comes back. That is why the old laws worked so well for so long."),
  work("Why hydrogen does not vibrate", [
    "For hydrogen the step is about 0.5 electronvolt (eV, a small unit of energy, 1.6 × 10⁻¹⁹ joules). Can it be paid at room temperature?",
  ], [
    ["kT = 1.38 × 10⁻²³ × 300 = 4.1 × 10⁻²¹ J", "Room temperature is about 300 K."],
    ["4.1 × 10⁻²¹ ÷ 1.6 × 10⁻¹⁹ = about 0.025 eV", "Now both are in the same unit."],
    ["0.5 ÷ 0.025 = 20", "One lump costs 20 times kT."],
    ["e⁻²⁰, or two in a billion", "So the chance of one lump is about that. The vibrating is frozen, with both its shares.", "What does Boltzmann's law say about a cost of 20 kT?"],
    ["5 shares are left, and γ = 1.40", "Three for travel and two for turning. This is the number that was measured, and that nobody could understand."],
  ], "The hydrogen atom is the lightest of all, and the bond is stiff. So it vibrates very fast, and its lump is large. In heavy iodine with its loose bond the lump is only about 0.03 eV, close to kT. That is why iodine does vibrate."),
  read("And the other motions?",
    "So the vibrating is frozen. And the turning? It comes in steps too, but in much smaller ones. For hydrogen the first one is as large as kT at 175 K, for oxygen at only 4 K. So only light hydrogen in the cold shows them clearly. (The next steps work out how big they are.)",
    { kind: "pair", names: ["Turning over", "Rolling"], alt: "A molecule of two atoms in two pictures, each with a dotted axis and an arrow that goes around it. On the left it turns over about an axis across its middle, and both atoms swing around in a wide circle. On the right the axis runs through both atoms, so hardly any mass is away from it.",
      left: { kind: "free", shows: "Turning over", view: { turn: 20, lift: 22 }, parts: [{ line: [[0, 0, -1.6], [0, 0, 1.9]], dash: true, tone: "purple", name: "axis" }, ...molecule, { circle: [0, 0, 0], r: 1, around: [0, 0, 1], dash: true, tone: "quiet", weight: "thin", name: "way" }, { arc: [0, 0, 1.3], r: 0.6, from: 190, to: 385, around: [0, 0, 1], tip: true, tone: "purple", name: "axis" }, { text: "small lumps", at: [0, 0, -2.2] }] },
      right: { kind: "free", shows: "Rolling", view: { turn: 20, lift: 22 }, parts: [{ line: [[-2, 0, 0], [2, 0, 0]], dash: true, tone: "purple", name: "axis" }, ...molecule, { arc: [1.75, 0, 0], r: 0.5, from: -60, to: 200, around: [1, 0, 0], tip: true, tone: "purple", name: "axis" }, { text: "one huge lump", at: [0, 0, -2.2] }] } },
    "There is a third way to turn, about the line through both atoms. We left it out of the count. In the sketch it is on the right. Almost all the mass sits on that line, and the less there is to swing around, the bigger the lump. This one is far too big ever to be paid.",
    "And the electrons inside an atom need several eV, so they take no part at all. That is a hundred times kT and more. It is why helium behaves like a hard little ball, though there is so much inside it."),
  work("Going deeper: how big is one lump of turning?", [
    "Let something of mass m go around a circle of radius r. In the lesson “Waves and particles” we saw that it has a wave of length h/p, where p is its momentum. Follow that wave once around. It has to join up with itself.",
    { kind: "pair", names: ["4 wavelengths fit", "4½ do not"], alt: "Two circles with a wave drawn along each. On the left exactly 4 wavelengths go once around, and the end of the wave joins its beginning. On the right it is 4 and a half: after one turn a trough arrives where there was a crest.",
      left: { kind: "free", shows: "A wave that joins up with itself", parts: [{ circle: [0, 0], r: 1.6, dash: true, tone: "quiet", weight: "thin", name: "circle" }, { line: wound(4), tone: "orange", name: "wave" }, { line: [[0, 0], [-1.13, 1.13]], tone: "blue", label: "r", name: "r" }] },
      right: { kind: "free", shows: "A wave that does not", parts: [{ circle: [0, 0], r: 1.6, dash: true, tone: "quiet", weight: "thin", name: "circle" }, { line: wound(4.5), tone: "orange", name: "wave" }, { line: [[1.2, 0], [2, 0]], tone: "purple", weight: "thick", name: "gap" }] } },
  ], [
    ["A whole number n of wavelengths must fit into 2π r", "Else the wave would meet itself with a crest on a trough, as at the purple mark, and wipe itself out. (n may also be 0. Then nothing turns.)", point("left.wave", "right.wave", "right.gap")],
    ["n h/p = 2π r", "n wavelengths of h/p each, laid along the way around.", point("left.wave", "left.circle", "left.r")],
    ["p = n h/(2π r)", "Solve for p: multiply by p and divide by 2π r."],
    ["p r = n h/(2π)", "Multiply by r, and the radius drops out.", "What happens to the radius when you multiply by r?"],
    ["angular momentum = p r = n ħ", "h/(2π) is what we call ħ. And momentum times distance from the center is the angular momentum."],
  ], "So angular momentum comes in lumps of ħ, whatever it is that turns. The mass is not in it, and neither is the size of the circle."),
  work("Going deeper: turning in three directions", [
    "Our circle lay flat. But a molecule can tumble about any line across it. So its angular momentum is an arrow, with a part along each of the three directions in space. For the energy we will need the square of the length of this arrow.",
    "Here is what we know: along any one line, the part is a whole number of lumps. Let n be the most it can be, and count everything in lumps of ħ.",
    { kind: "free", shows: "An arrow of angular momentum and its part along one line", alt: "An upright line with marks at 1, 0 and minus 1. From the mark 0 three arrows of the same length go out, and end at the heights 1, 0 and minus 1. The arrow that ends at the height 1 is longer than 1, because it also reaches to the side.", parts: [
      { line: [[0, -1.7], [0, 1.7]], tone: "quiet", name: "line" }, ...[1, 0, -1].flatMap((y): Part[] => [{ line: [[-0.09, y], [0.09, y]], name: "marks" }, { text: y < 0 ? "−1" : String(y), at: [-0.3, y], name: "marks" }]), { arc: [0, 0], r: Math.SQRT2, from: -80, to: 80, dash: true, tone: "quiet", weight: "thin", name: "length" },
      { arrow: [[0, 0], [Math.SQRT2, 0]], tone: "blue", name: "arrows" }, { arrow: [[0, 0], [1, -1]], tone: "blue", name: "arrows" }, { arrow: [[0, 0], [1, 1]], tone: "orange", name: "arrows, top" },
      { line: [[0, 1], [1, 1]], dash: true, tone: "purple", name: "side" }, { text: "left over", at: [0.55, 1.22], tone: "purple", name: "side" }, { line: [[0, 0], [0, 1]], weight: "thick", tone: "gold", name: "part" },
    ] },
  ], [
    ["n = 1: along a line the part is 1, 0 or −1", "One lump one way around, nothing, or one lump the other way around.", point("arrows", "marks", "line")],
    ["Average of the square: (1 + 0 + 1)/3 = 2/3", "No direction is special, so all three are equally common."],
    ["Three directions: 3 × 2/3 = 2", "By Pythagoras the square of the whole arrow is the sum of the squares of its three parts. Each of them has the same average.", "What is the square of the whole arrow?"],
    ["2 = 1 × 2, and not 1 × 1", "So the arrow (orange) is longer than the part it shows along a line (gold), even when that part is as large as it can be. Something is always left over for the other two directions.", point("top", "+part", "+side")],
    ["n = 2: 3 × (4 + 1 + 0 + 1 + 4)/5 = 6 = 2 × 3", "The same count with the five parts 2, 1, 0, −1 and −2."],
    ["For any n: n (n + 1) ħ², and not n² ħ²", "We have seen it for 1 and for 2. The lesson “Magnetism in matter”, in Part 2, proves it for all."],
  ]),
  work("Going deeper: from turning to energy", [
    "Now we want the lump of energy. The energy of turning is ½ I ω², where I is the moment of inertia, and the angular momentum is I ω. Call the angular momentum L for now.",
  ], [
    ["½ I ω² = (I ω)²/(2 I) = L²/(2 I)", "Put I on top and below: ½ I ω² is I² ω² divided by 2 I. So the energy is the square of the angular momentum divided by 2 I."],
    ["L = n ħ makes n² ħ²/(2 I)", "This is the energy with n lumps of turning, if the circle lies flat."],
    ["In space: L² = n (n + 1) ħ², so the energy is n (n + 1) ħ²/(2 I)", "A molecule tumbles in all three directions. So we put in the square that we have just found."],
    ["n = 0: no energy. n = 1: 1 × 2 × ħ²/(2 I)", "Put in the first two values of n."],
    ["E = ħ²/I", "So this is the first lump, from n = 0 to n = 1. The 2 cancels.", "How large is the first step, from n = 0 to n = 1?"],
  ], "The less there is to swing around, the smaller is I, and the larger the lump."),
  work("Going deeper: put in hydrogen", [
    "Each hydrogen atom has a mass of 1.67 × 10⁻²⁷ kg. The two are d = 0.74 × 10⁻¹⁰ m apart. How warm must it be for them to turn?",
  ], [
    ["Each circles at ½ d from the middle", "The two are equally heavy, so they turn about the point halfway between them."],
    ["I = 2 × m × (½ d)² = ½ m d²", "The moment of inertia is mass times distance from the axis squared, here for two atoms. Two times a quarter is a half."],
    ["I = 4.6 × 10⁻⁴⁸ kg·m²", "½ × 1.67 × 10⁻²⁷ × (0.74 × 10⁻¹⁰)². The square is 5.5 × 10⁻²¹."],
    ["ħ²/I = 1.1 × 10⁻⁶⁸ ÷ 4.6 × 10⁻⁴⁸ = 2.4 × 10⁻²¹ J", "ħ² is 1.05 × 10⁻³⁴ times itself."],
    ["Divide by k: 175 K", "2.4 × 10⁻²¹ ÷ 1.38 × 10⁻²³. At this temperature kT is as large as one lump.", "At what temperature is kT as large as this lump?"],
    ["Oxygen: 175 ÷ 42 = 4 K", "In oxygen I is 42 times as large, because its atoms are 16 times as heavy and 1.63 times as far apart, and the distance is squared. So the lump is worth only 4 K."],
  ], "So in the cold hydrogen can no longer pay, and it stops turning. Oxygen has frozen solid long before 4 K, so nobody sees its gas stop turning."),
  work("Going deeper: the third way to turn", [
    "And the third way to turn, about the line through both atoms? We said that its lump is far too big. How big?",
  ], [
    ["The nuclei sit on that line and add next to nothing", "Their distance from the axis is as good as zero, and so is their part of I."],
    ["The two electrons: I = 2 × 9.1 × 10⁻³¹ × (0.5 × 10⁻¹⁰)² = 4.6 × 10⁻⁵¹", "Only the electrons go around it, at about half of 10⁻¹⁰ m. Each hydrogen atom has brought one, and an electron has a mass of 9.1 × 10⁻³¹ kg."],
    ["I is about 1,000 times smaller than before", "4.6 × 10⁻⁵¹ against 4.6 × 10⁻⁴⁸, because electrons are so light."],
    ["The first lump is ħ²/(2 I)", "The molecule carries this line along with it, so the flat circle is the right picture here, with n² and not n (n + 1). For n = 1 that is ħ²/(2 I).", "Is it n² or n (n + 1) this time?"],
    ["That is 500 times as much as before", "I is 1,000 times smaller, and there is a 2 below the line that was not there before."],
    ["500 × 2.4 × 10⁻²¹ J = 1.2 × 10⁻¹⁸ J, about 7.5 eV", "One eV is 1.6 × 10⁻¹⁹ joules."],
    ["7.5 ÷ 0.025 = 300 times kT at room temperature", "No collision in a warm room can pay for that."],
  ], "So this motion is not missing by accident, and we were right to leave it out of the count."),
  number("In nitrogen each atom is 14 times as heavy as in hydrogen, and the two are 1.5 times as far apart. How many times smaller is nitrogen's first lump of turning?", 31.5, "times", "The lump is ħ²/I, and I = ½ m d². How much larger is I?", "I is 14 × 1.5² = 31.5 times as large, so the lump is 31.5 times smaller. Hydrogen's 175 K becomes less than 6 K. Nitrogen turns liquid at 77 K, so as a gas it always turns freely. That is why γ is 1.40 for air even on the coldest day."),
  graph("Watch a motion wake up", "The curve is γ for a gas of two-atom molecules that can move, turn and vibrate. Set the size of one lump: 0.5 for hydrogen, 0.2 for oxygen, 0.03 for iodine.", "frozen", "With a big lump, γ stays at 1.40 until the gas is very hot. With a small one, it is already near 1.29 at room temperature. No motion is switched on suddenly. It wakes up slowly when kT comes near the size of one lump."),
  ask("Why do some vibrations in a gas take no heat at room temperature?", 1, [["They are blocked by collisions", "Collisions are how they would get energy in the first place. Each one offers about kT."], ["Their smallest lump of energy is too big", "Right. A collision has only about kT to give, and nearly never enough for one lump. They wake up when the gas gets hot enough."], ["The molecules are too heavy", "It is the other way around. The light, stiff ones vibrate fastest, so their lumps are biggest and they freeze out most."]]),
], [
  "In still air at one temperature, n = n₀ e^(−m g h/(k T)). Light gases thin out more slowly.",
  "Boltzmann's law: the chance of a place or state with energy E goes as e^(−E/(k T)).",
  "Liquids form when attraction beats kT. Gases form when kT wins.",
  "Speeds follow Maxwell's hump. A few molecules are always very fast.",
  "In the old physics every way to hold energy gets ½ kT.",
  "Measured heats disagree, because energy comes in lumps and motions with big lumps freeze out.",
]);
