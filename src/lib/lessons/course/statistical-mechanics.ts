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

export const LESSON = lesson("statistical-mechanics", "Atoms in crowds", "Why is the air thinner on a mountain?", "Learn the law that tells how atoms spread out over places and energies. It explains thin mountain air and the speeds of molecules, and it leads to a puzzle that classical physics couldn't solve.", 144, [
  read("A tug of war",
    "If you've ever climbed a high mountain, you know how easily you get out of breath up there. The air is thinner. That seems natural enough until you ask why there's any air up there at all. Air has weight, so why doesn't it all fall to the ground?",
    "It would, if it were cold enough. With no heat, the whole atmosphere would be lying on the ground, frozen, in a layer only about 10 meters thick. Heat keeps the molecules flying around, and gravity keeps them from flying off into space. The air we breathe is the balance between the two.",
    "We'd like to calculate that balance. Following every molecule is hopeless, because a thimble holds more than 10¹⁹ of them. But we only want to know what the crowd does on average, and a crowd that big is very predictable. Working out how it behaves is called statistical mechanics.",
    "The law we'll find for the air on a mountain turns out to cover much more than air. It tells us how fast molecules move, and why a gas turns into a liquid when you cool it. Finally we'll use it to ask how much energy a molecule holds, and that brings us back to the puzzle we were left with in the last lesson."),
  read("Weigh one thin slice",
    "Picture a tall column of still air with the same temperature all the way up. If you left it alone long enough it would end up like that, since heat keeps flowing from warm to cool until there's no difference left. Now look at one thin slice of it, one square meter wide.",
    "The air below pushes the slice up, the air above pushes it down, and gravity pulls it down too. Since the slice isn't falling, the push from below has to balance the other two. So it's bigger than the push from above, by exactly the weight of the slice.",
    { kind: "free", shows: "A column of air and one thin slice of it", alt: "A tall column of air, with molecules crowded at the bottom and few at the top. One thin slice of it is drawn again, larger, with three arrows. A long arrow pushes up from below. A shorter arrow pushes down from above. The weight pulls down, and it is just the difference of the two.", parts: [
      { line: [[0, 0], [0, 6.1]], dash: true, tone: "quiet", name: "column" }, { line: [[1.8, 0], [1.8, 6.1]], dash: true, tone: "quiet", name: "column" }, { ground: [[-0.5, 0], [2.3, 0]] }, { line: [[0, 2.3], [1.8, 2.3], [1.8, 2.7], [0, 2.7]], closed: true, fill: true, tone: "orange", weight: "thin", name: "slice" }, ...AIR,
      { line: [[1.8, 2.7], [3.4, 3.2]], dash: true, tone: "quiet" }, { line: [[1.8, 2.3], [3.4, 2.4]], dash: true, tone: "quiet" }, { line: [[3.4, 2.4], [6.6, 2.4], [6.6, 3.2], [3.4, 3.2]], closed: true, fill: true, tone: "orange", weight: "thin", name: "slice" }, ...([[3.72, 2.94], [4.72, 3.02], [5.42, 2.64], [6.36, 2.98]] as Flat[]).map((dot): Part => ({ dot, tone: "blue", size: 0.9, name: "air" })),
      { arrow: [[4.2, 0], [4.2, 2.4]], tone: "blue", weight: "thick", label: "from below", name: "below", side: "right" }, { arrow: [[4.2, 4.8], [4.2, 3.2]], tone: "blue", weight: "thick", label: "from above", name: "above", side: "right" }, { arrow: [[6, 2.8], [6, 2]], tone: "gold", weight: "thick", name: "weight" }, { text: "weight", at: [6, 1.55], tone: "gold", name: "weight" },
    ] },
    "That means the pressure drops a little as you cross the slice, and the size of the drop is the slice's weight. It makes sense if you think of each layer as carrying all the air above it: the higher you go, the less there is left to carry."),
  work("The slice in numbers", [
    "How quickly does the pressure drop as you go up? Let's start near the ground, where a cubic meter of air has a mass of 1.2 kg and the pressure is about 101,000 newtons on each square meter. We'll take a slice one meter thick.",
  ], [
    ["The slice weighs 1.2 × 9.8 = 11.8 N", "The slice is exactly one cubic meter, so it has a mass of 1.2 kg, and gravity pulls on each kilogram with 9.8 newtons."],
    ["One meter up, the pressure is lower by 11.8 N on each square meter", "The two pushes differ by the weight of the slice, and since its area is one square meter, the difference in push is also the difference in pressure."],
    ["1,010 ÷ 11.8 = 86 meters", "One percent of 101,000 is 1,010, and each meter uses up 11.8 of that.", "How far up do you have to go for the pressure to drop by one percent?"],
    ["Up there a slice weighs one percent less", "At the same temperature, one percent less pressure means one percent fewer molecules in each cubic meter."],
    ["The next 86 meters take one percent of what is left", "Each meter now takes away a little less, because the slices are lighter. But there's also less pressure to take it from, by the same one percent, so the fraction we lose stays the same."],
  ], "So the air doesn't lose the same amount every 86 meters. It loses the same fraction, one percent of whatever is left."),
  work("The slice in letters", [
    "Now let's do it for any gas at any temperature. Say there are n molecules in each cubic meter, each with mass m, and g is the strength of gravity, 9.8 newtons per kilogram. The slice is one square meter wide again, and its thickness is d. We want to know how much n changes from the bottom of the slice to the top.",
    { kind: "free", shows: "One slice of air with its measures and the pushes on it", alt: "A flat slab of air, 1 meter wide, 1 meter deep and d thick. An arrow P pushes up on its lower side. A shorter arrow, P minus the drop, pushes down on its upper side. A small arrow from its middle is its weight, n m g d.", view: { turn: 32, lift: 20 }, parts: [
      { line: [[0, 0, 0], [3, 0, 0], [3, 0, 0.8], [0, 0, 0.8]], closed: true, fill: true, tone: "orange", weight: "thin", name: "slab" }, { line: [[3, 0, 0], [3, 3, 0], [3, 3, 0.8], [3, 0, 0.8]], closed: true, fill: true, tone: "orange", weight: "thin", name: "slab" }, { line: [[0, 0, 0.8], [3, 0, 0.8], [3, 3, 0.8], [0, 3, 0.8]], closed: true, fill: true, tone: "orange", weight: "thin", name: "slab" },
      ...([[0.3, 0.5, 0.6], [0.5, 1.9, 0.3], [0.6, 2.7, 0.6], [1.1, 0.9, 0.3], [0.9, 2.1, 0.5], [1.4, 0.3, 0.4], [1.9, 2.8, 0.3], [2, 0.6, 0.6], [2.2, 1.9, 0.2], [2.5, 1.1, 0.5], [2.7, 2.5, 0.4], [2.7, 0.3, 0.2]] as [number, number, number][]).map((dot): Part => ({ dot, tone: "blue", size: 0.8, name: "molecules" })),
      { arrow: [[2.54, 0, -2.6], [2.54, 0, 0]], tone: "blue", weight: "thick", label: "P", name: "below", side: "left" }, { arrow: [[1.6, 1.5, 2.6], [1.6, 1.5, 0.8]], tone: "blue", weight: "thick", name: "above" }, { text: "P − drop", at: [0.45, 1.5, 2.5], tone: "blue", name: "above" }, { arrow: [[0.7, 0, 0.4], [0.7, 0, -0.4]], tone: "gold", weight: "thick", name: "weight" }, { text: "n m g d", at: [0.6, 0, -0.95], tone: "gold", name: "weight" },
      { span: [[0, 3, 0.8], [3, 3, 0.8]], away: 16, label: "1 m", name: "wide" }, { span: [[3, 0, 0], [3, 3, 0]], away: -16, label: "1 m", name: "wide" }, { span: [[0, 0, 0], [0, 0, 0.8]], away: 14, label: "d", name: "d" },
    ] },
  ], [
    ["It holds n d molecules", "The volume of the slice is 1 × 1 × d cubic meters, with n molecules in each cubic meter.", point("slab", "molecules", "wide", "d")],
    ["It weighs n m g d", "Each molecule weighs m g.", point("+weight")],
    ["So over a height d, the pressure P drops by n m g d", "This is the balance we just found: the two pushes differ by the weight of the slice.", point("below", "above", "weight")],
    ["P = n k T", "This is the gas law from the last lesson, P V = N k T, with n written for N/V. T is the temperature counted from absolute zero, and k is Boltzmann's constant, 1.38 × 10⁻²³ joules per kelvin, which turns a temperature into an energy per molecule."],
    ["(drop of n) × k T = n m g d", "Only n can be responsible for the drop in P, because T is the same everywhere and k is a constant of nature.", "If k and T stay the same, what must have changed for P to drop?"],
    ["(drop of n)/n = m g d/(k T)", "We want the fraction that's lost, so we divide by n, and we move k T to the other side. Then n is gone from the right side completely."],
  ], "So over a height d, the gas loses the fraction m g d/(k T) of its molecules. Nothing in that fraction depends on where you are, so it's the same at every height, just as the numbers told us."),
  work("From many thin steps to one formula", [
    "If you lose the same fraction in every step, how much is left after a climb to any height h?",
    "We can find out by cutting the climb into many thin steps, each of thickness d. Call the small fraction lost in one step s, so s = m g d/(k T).",
    { kind: "free", shows: "A column of air, cut into steps of equal thickness", alt: "A column of air, cut into five steps, each d thick. Together they make the height h. At the ground there are n₀ molecules in each cubic meter, and at the top n. Beside each step an arrow goes up, marked times 1 minus s.", rough: "The real steps are far thinner and lose far less.", parts: [
      ...STEPS, { ground: [[-0.5, 0], [2.9, 0]] }, { span: [[0, 0], [0, 1]], away: 14, label: "d", name: "d" }, { span: [[4.85, 0], [4.85, 5]], away: -12, label: "h", name: "h" }, { text: "n₀", at: [1.2, -0.55], name: "ground" }, { text: "n", at: [1.2, 5.35], name: "top" },
    ] },
  ], [
    ["One step multiplies n by 1 − s", "If you lose one percent, you keep 0.99 of what you had. That's what each purple arrow does.", point("one", "d")],
    ["1 − s ≈ e^(−s)", "For small s these two are almost equal, as we saw in the lesson “Numbers that turn”. With s = 0.01, for example, one is 0.99 and the other is 0.99005, and the thinner the steps, the better they agree."],
    ["Two steps: e^(−s) × e^(−s) = e^(−2s)", "This is why we switched to e. When you multiply powers of the same number, you just add the exponents.", point("two")],
    ["All steps: the small exponents add up to m g h/(k T)", "Every step adds m g d/(k T), and only the thicknesses d are left to add up. Together they make the whole height h.", "What do all the small exponents add up to?", point("all", "d", "h")],
    ["n = n₀ e^(−m g h/(k T))", "We start at the ground with n₀ molecules in each cubic meter and multiply by the factors of all the steps.", point("ground", "all", "top")],
    ["Check: 0.99 a hundred times is 0.366, and e^(−1) is 0.368", "A hundred steps of one percent should give an exponent of 1. The two results nearly agree, and thinner steps would close the gap."],
  ], "This is the answer to our question about the mountain. The number of molecules falls off exponentially with height, starting from n₀ at the ground."),
  read("Two numbers decide",
    "The whole story is in the exponent, m g h/(k T), so let's see what it means.",
    "The top part, m g h, is the energy it takes to lift one molecule to the height h. Think of it as the price of getting there. The bottom part, k T, is roughly the energy that heat gives a molecule. (Its average energy of motion is (3/2) k T.) So the exponent compares the price of the climb with what a typical molecule has to spend.",
    "Every time the price goes up by one kT, the air thins to 37 percent of what it was, because e is about 2.72 and e^(−1) = 1 ÷ 2.72 = 0.37. After two kT you're down to 14 percent, and after three to 5 percent. It never quite reaches zero, so the atmosphere has no upper edge. It just fades away."),
  graph("Climb", "See how the pressure falls as you go up. Then change the temperature and watch what happens to the curve.", "barometer", "Every few kilometers the pressure drops by half, and at the top of Everest only about a third of it is left. In warmer air it falls more slowly, because the molecules have more energy to climb with. The real atmosphere gets colder as you go up, so this curve is close but not exact."),
  work("Work one through", [
    "Let's put in real numbers. In still nitrogen at 285 K, how high do you have to climb to find half as many molecules? A nitrogen molecule has a mass of 4.65 × 10⁻²⁶ kg.",
  ], [
    ["Budget: k T = 1.38 × 10⁻²³ × 285 = 3.93 × 10⁻²¹ J", "This is roughly what a molecule has to spend."],
    ["Cost of one meter: m g = 4.65 × 10⁻²⁶ × 9.8 = 4.56 × 10⁻²⁵ J", "Lifting a molecule takes a force equal to its weight, and work is force times distance, so for one meter the energy is just m g."],
    ["3.93 × 10⁻²¹ ÷ 4.56 × 10⁻²⁵ = 8,600 meters", "This is how high one kT will take you. At that height the exponent is −1, so 37 percent is left."],
    ["For 50 percent, less than one kT is enough", "On the way up you pass 50 percent before you get to 37.", "We're looking for 50 percent. Is that above 8,600 meters or below?"],
    ["e^(0.69) = 2, so e^(−0.69) = ½", "We need the exponent that gives one half. A calculator finds it as ln 2, the natural logarithm of 2, which is 0.69."],
    ["h = 0.69 × 8,600 meters, about 6 km", "One kT pays for 8,600 meters, so 0.69 of a kT pays for 0.69 of that height."],
    ["Ten times heavier: half is gone within 600 meters", "Every meter costs ten times as much, so the same energy takes the molecule only a tenth as high.", "What if the molecule were ten times heavier?"],
  ]),
  number("If pressure halves every 5.5 km, what fraction is left at 11 km? Give it as a percent.", 25, "%", "How many times does it halve on the way up?", "It halves twice, first to 50 percent and then to 25. Airliners fly at about this height, which is why their cabins have to be pressurized."),
  ask("Air becomes thinner with height. Are the molecules higher up slower, if the temperature is the same?", 2, [["Yes, they lost speed climbing", "Each molecule does slow down as it climbs. But only the faster ones make it up there in the first place, and the two effects cancel exactly. We'll use that soon."], ["Yes, because the pressure is lower", "Pressure depends on how many molecules there are as well as how fast they move, and here only the number has changed."], ["No, there are just fewer of them", "Right. The same temperature means the same average energy of motion, no matter how high you are."]]),
  read("Every gas for itself",
    "Air is a mixture, so which mass do we put into the formula? It turns out that in still air each gas makes its own atmosphere, as if the others weren't there.",
    "That may sound wrong, since the different molecules bump into each other all the time. But when nothing is flowing, a nitrogen molecule gets hit by the other gases equally from all sides, so on average they push it neither up nor down. The pressures simply add, as we saw in the last lesson, and our argument about the slice works for each gas separately, with its own mass.",
    "The mass is in the exponent, so it makes a big difference. At 8,600 meters, 37 percent of the nitrogen is left. A hydrogen molecule is 14 times lighter, so its exponent there is only −1/14, and 93 percent of the hydrogen is still around.",
    "In the real sky, wind keeps the lowest 100 km or so stirred up, and the mixture hardly changes with height. Above that the air is too thin to be mixed well, and the gases do sort themselves out. From about 200 km up it's mostly oxygen, split into single atoms by the Sun's ultraviolet light. Many hundreds of kilometers up helium takes over, and beyond that hydrogen."),
  graph("Three atmospheres in one", "Each curve shows one gas, compared with how much of it there is at the ground. Pick a height and read off all three, and then change the temperature.", "gaslayers", "At a height where the nitrogen is nearly gone, most of the hydrogen is still there. But remember that each curve starts from its own amount at the ground, and real air has very little hydrogen to begin with. That's why you have to go so high before it becomes the most common gas."),
  number("In still air at 285 K, nitrogen halves about every 6 km. A helium atom has one seventh of the mass of a nitrogen molecule. How many kilometers do you have to climb for helium to halve?", 42, "km", "Helium halves at the same exponent as nitrogen, so m times h has to come out the same.", "With one seventh of the mass, the same energy takes an atom seven times as high: 7 × 6 = 42 km."),
  work("Any force, not just gravity", [
    "All that matters in our formula is the energy m g h that it takes to get to a place. So does it have to be gravity? What if some other force made one place more expensive than another, such as the electric force on a charge?",
    "Let's go through the argument again and see where we really needed gravity. Now some force F pulls on each molecule, to the left in the drawing, and it may be different from place to place. We take a slice across that force, one square meter in area and so thin that F is practically the same all through it.",
    { kind: "free", shows: "An upright slice of gas, pulled to the left", alt: "An upright slice of gas, d thick, with four molecules in it. A small arrow F pulls each molecule to the left. From the left the gas pushes on the slice with the long arrow P, to the right. From the right it pushes back with a shorter arrow, P minus the drop. The long arrow is as long as the shorter one and the four small ones together.", parts: [
      { line: [[0, 0], [1.1, 0], [1.1, 3.4], [0, 3.4]], closed: true, fill: true, tone: "orange", name: "slice" }, { arrow: [[-3, 1.7], [0, 1.7]], tone: "blue", weight: "thick", label: "P", name: "push", side: "above" }, { arrow: [[2.7, 1.7], [1.1, 1.7]], tone: "blue", weight: "thick", label: "P − drop", name: "back", side: "above" },
      ...([[0.85, 3.02], [0.6, 2.3], [0.9, 1.08], [0.62, 0.4]] as Flat[]).flatMap(([x, y]): Part[] => [{ arrow: [[x, y], [x - 0.35, y]], tone: "gold", name: "pull" }, { dot: [x, y], tone: "blue", name: "pull" }]), { text: "F", at: [0.27, 3.04], tone: "gold", name: "pull" }, { span: [[0, 0], [1.1, 0]], away: -12, label: "d", name: "d" },
    ] },
  ], [
    ["The pull on the whole slice is n d F", "The slice holds n d molecules, as before, and each one is pulled with F. For gravity, F was m g.", point("pull", "slice", "d")],
    ["Over the slice, P drops by n d F", "The gas is at rest, so the push from the left has to be the bigger one, by just enough to hold the slice against the pull.", point("push", "back", "pull")],
    ["n loses the fraction F d/(k T) of itself", "As before, P = n k T with the same T everywhere, so we divide by n and by k T."],
    ["F d is the energy it costs to cross the slice", "Force times distance is work, so this is what one molecule has to pay to get from one side to the other.", "What does F times d mean?", point("d", "pull")],
    ["So the fraction lost is (energy cost)/kT, at every small step", "That holds for any force, because we never used anything special about gravity."],
    ["Add up the costs of all the steps: U", "All the little pieces of work between the starting place and another place add up to the potential energy U of that place."],
    ["n = n₀ e^(−U/(k T))", "The exponents add as before, with U where m g h used to be. Here n₀ is the number of molecules where U is zero."],
  ], "If you put in U = m g h, you're back to the thin air on the mountain."),
  read("Boltzmann's law",
    "What we've found is one of the great laws of physics:",
    "n = n₀ e^(−U/(k T))",
    "It's called Boltzmann's law, and it says that the number of molecules falls off exponentially with the energy it costs to be somewhere, measured in kT. Expensive places are rare, and the hotter it gets, the less the price matters.",
    { kind: "curves", alt: "A graph of the crowd at a place against the cost U of the place, counted in kT. The orange curve falls from left to right, steeply at first and then more and more gently. It is at 2.7 for a cost of minus 1, at 1 for no cost, and at 0.37 for a cost of 1. A dotted blue curve, for a gas twice as hot, falls more gently and is at 0.61 for a cost of 1.", x: [-1.3, 3.2], y: [0, 3], names: ["cost U, in kT", "crowd"], curves: [{ of: "exp(-x)", tone: "orange", name: "now" }, { of: "exp(-x/2)", tone: "blue", dash: true, label: "twice as hot", name: "hot", from: 0 }], ticks: { x: [[-1, "−1"], [1, "1"]] }, marks: [{ x: -1, label: "2.7", name: "paid" }, { x: 0, label: "1", name: "free" }, { x: 1, name: "costly" }, { x: 1, on: 1, label: "0.61", name: "warmer" }], also: [{ text: "0.37", at: [0.7, 0.19], name: "costly" }] },
    "You can see that on the orange curve. If a place costs one kT, you find 0.37 times as many molecules there as at a place that costs nothing. If being there saves one kT instead, you find 2.7 times as many. Now make the gas twice as hot. The same place costs only half a kT, and on the blue curve its share goes up from 0.37 to 0.61.",
    "There's one condition. A place must have a definite price, no matter how you got there. If a molecule could gain a little energy each time it went around some loop, the molecules would keep streaming around it, and there would be no balance to describe."),
  read("One law in many places",
    "Once you know this law, you see it all over the place. Put a minus charge on a wall in salty water, and the plus ions in the water crowd near it, because that's where their energy is lowest. To get the numbers right, U also has to include the energy each ion has because of all the other ions.",
    "Or put a gas in a drum and spin it fast. Everything in it gets thrown toward the outside, the way you do in a car that takes a sharp turn, so for the gas the rim is like the bottom of a hill. Heavy molecules gain more energy by going there than light ones, so they collect at the rim more strongly. That's how the two main kinds of uranium are separated.",
    { kind: "pair", names: ["A charged wall", "A spinning drum"], alt: "Two pictures. On the left plus charges in water crowd near a wall with minus charge, and get fewer away from it. On the right a drum, seen from above, turns around. In it heavy molecules, large and orange, crowd at the outside. Light ones, small and blue, are spread more evenly.",
      left: { kind: "free", shows: "Plus charges near a minus wall", parts: [{ ground: [[0, 4], [0, 0]] }, ...many(5).map((i): Part => ({ dot: [-0.35, 0.4 + 0.8 * i], sign: "−", size: 1.1, name: "wall" })), ...many(13).map((i): Part => ({ dot: [0.38 - 1.15 * Math.log(1 - 0.93 * share(i, 13)), 0.25 + 3.5 * spread(i, 0.583)], sign: "+", size: 1.1, name: "ions" }))] },
      right: { kind: "free", shows: "Heavy and light molecules in a drum", parts: [{ circle: [0, 2], r: 2, name: "drum" }, { arc: [0, 2], r: 2.35, from: 50, to: 130, tip: true, name: "turning" }, ...many(14).map((i): Part => ({ dot: inDrum(share(i, 14), 0.2, 137.5 * i), tone: "blue", size: 1, name: "light" })), ...many(14).map((i): Part => ({ dot: inDrum(share(i, 14), 1.3, 137 * i + 213), tone: "orange", size: 1.7, name: "heavy" }))] } },
    "You can even watch it under a microscope. Tiny grains of resin floating in a drop of water make a little atmosphere of their own, whose number halves every hundredth of a millimeter or so. Nitrogen takes 6 km to halve, which is 600 million times as far. So one grain, minus what the water carries, weighs as much as 600 million nitrogen molecules. That gives you a way to weigh something as small as a molecule, by weighing a grain you can see."),
  number("One place costs a molecule 3 kT more than another. How many times rarer are molecules there? (e is 2.718)", 20.1, "times", "Each kT makes them rarer by a factor of e, so multiply three factors of 2.718.", "2.718³ = 20.1. An exponential grows quickly: at a cost of 10 kT they'd be 22,000 times rarer, and at 20 kT half a billion times."),
  read("Why there are puddles",
    "So far each molecule paid for its own place and took no notice of the others. But real molecules attract each other when they're close and push each other away when they touch. The energy then depends on where all of them are, and that's what makes liquids possible.",
    "Boltzmann's law still works, but now we have to apply it to the whole crowd at once. Imagine writing down the position of every molecule, and call that one arrangement. The chance of finding that arrangement goes as e to the power of minus its total energy over kT.",
    "We won't prove this completely, but you can see why it should be true. Hold every molecule still except one. For that one, the others are just a landscape of cheap and expensive places, so our slice argument tells us how it spreads itself out. The same goes for each of the others in turn, and the law with the total energy is the one that satisfies all of them at once."),
  read("Two molecules",
    "Let's start small, with two molecules in a thin gas. How often will you find one at a distance r from the other? Call the energy of the pair at that distance V(r), and count it from zero when they're far apart. (This V is an energy, not a volume.) Then, compared with molecules that are spread out evenly, the crowding at that distance is",
    "e^(−V(r)/(k T))",
    "Far apart, V is zero and the factor is 1, so the molecules ignore each other. At the distance where V is lowest they're found together more often than by chance, 2.7 times as often if V is −kT there. And if they get so close that they'd overlap, V shoots up and you practically never find them. At V = 10 kT the factor is already less than a twenty-thousandth."),
  graph("Company at the best distance", "One curve is the energy of two molecules, with a valley at the distance they like best and a steep wall closer in. The other shows how crowded each distance is, where 1 means spread out evenly. The slider sets kT, measured in depths of the valley. Slowly cool the gas.", "paircrowd", "When kT is several times the depth of the valley, the crowding is close to 1 almost everywhere, and the attraction hardly matters. In the cold a tall peak grows over the valley. For argon, one depth corresponds to about 120 K, so room temperature is at 2.4 on the slider. At ordinary pressure argon turns liquid at 87 K, which is about 0.7."),
  read("Clumping against freedom",
    "Now add more molecules. For simple round atoms like argon, the total energy is just the sum of V(r) over all the pairs, and there are a lot of pairs: 3 for three atoms, 6 for four, and so on. Every pair at a good distance saves energy, so the cheapest thing the atoms can do is sit together in one clump.",
    "But there's something on the other side. A small drop has only so many places for a molecule, while the jar around it may have a million times as many. There are vastly more ways to be spread out than to be in the clump.",
    "So low energy favors the clump, and sheer numbers favor spreading out. Which one wins depends on kT."),
  work("Count the places and the costs", [
    "Let's see how that contest goes for a single molecule. It can sit in the clump or at one of the places outside. Say there are a million times as many places outside, and it costs 10 kT to leave the clump. Where will we find it?",
    { kind: "free", shows: "The clump as a deep, narrow pit in a wide plain", alt: "A wide plain with a deep and narrow pit in it. In the pit there is one place, in the clump. On the plain there are very many places, outside. An arrow from the bottom of the pit up to the plain is the cost of leaving.", parts: [
      { line: [[-5, 3], [-0.6, 3], [-0.6, 0], [0.6, 0], [0.6, 3], [5, 3]], name: "land" }, { circle: [0, 0.36], r: 0.24, tone: "orange", fill: true, name: "clump" }, ...many(4).flatMap((row) => many(20).map((i): Part => ({ circle: [-4.75 + 0.5 * i, 3.36 + 0.5 * row], r: 0.17, tone: "blue", weight: "thin", name: "outside" }))),
      { arrow: [[1.3, 0.1], [1.3, 2.9]], tone: "purple", label: "cost", name: "cost", side: "right" }, { text: "in the clump", at: [-2.5, 0.4], tone: "orange", name: "clump" }, { text: "outside: a million places", at: [0, 5.6], tone: "blue", name: "outside" },
    ] },
  ], [
    ["One place outside: 22,000 times less likely", "Boltzmann's law gives the factor e^(−10), and e¹⁰ is about 22,000. So any one place outside is a bad bet.", point("cost")],
    ["1,000,000 ÷ 22,000 = 45", "There are a million of those places for each one inside, and all their small chances add up.", "So where is the molecule more likely to be, all in all?", point("outside")],
    ["It is outside 45 times as often as inside", "The numbers win, so the crowd flies apart, and we have a gas.", point("outside")],
    ["Half as hot: leaving costs 20 kT", "The energy it takes to leave hasn't changed, but kT is only half as big now, so the same energy is worth twice as many kT.", point("cost")],
    ["e²⁰ is about 500 million", "The exponent only doubled, but each place outside went from 22,000 times less likely to 500 million times."],
    ["1,000,000 ÷ 500,000,000 = 1/500", "Now we find it outside only once for every 500 times inside. Energy wins, the molecules stick together, and we have a liquid or a solid.", point("clump")],
  ], "We didn't change the number of places or the attraction. All we did was cut the temperature in half, and because the cost is in an exponent, that was enough to turn the result around."),
  read("One law for ice, water and steam",
    "So a gas, a liquid and a solid don't need three different theories. When kT is small compared with the attraction, molecules stick together, and when it's large, they fly apart. One law covers them all.",
    "That doesn't mean we can easily calculate what it predicts. The molecules all move at once, and each one changes the landscape for all the others. For water, with its odd-shaped molecules, working out the boiling point from this law alone is still a hard job for a big computer."),
  ask("In a closed jar half full of water, some molecules are always in the air above. Leaving the water costs a lot of energy. Why don't they all go back in?", 0, [["With so many places up there, some get filled by chance", "Right. Any one place in the air is very unlikely, because it costs so much energy to get there. But there are a great many of those places."], ["The air holds them up, like wood on water", "You could pump all the air out of the jar and you'd find just as much vapor. The air has nothing to do with it."], ["Molecules of water in the air no longer attract the liquid", "They still do. Any molecule that hits the surface will probably stick, but meanwhile others break loose."]]),
  read("Who can climb to height h?",
    "Now let's turn to speeds. The molecules in a gas don't all move equally fast, so how many are slow, and how many are fast? You'd think we'd need a whole new theory for that. But the thin air on the mountain already contains the answer.",
    "Imagine a floor in our still air and a level at height h above it, and watch the molecules that cross the floor going up. We only care about the upward part of their velocity, which we'll call u, because gravity pulls straight down and moving sideways doesn't help you get any higher.",
    "Suppose nothing gets in the way. Then a molecule climbs until it has used up the energy of its upward motion. If it just makes it to height h, then ½ m u² = m g h. The mass cancels, and h is ½ u² divided by g. At 410 m/s, for example, it gets to 8,600 meters.",
    { kind: "free", shows: "Four molecules that start from the floor", alt: "Four molecules that start upward from the floor, and a dotted line at the height h. The blue one starts slower than u and turns back halfway. Two orange ones start with the same upward speed u, one of them flying sideways as well, and both just reach the level h. The purple one starts faster than u and flies on through the level.", parts: [
      { ground: [[-0.6, 0], [8.4, 0]] }, { line: [[-0.6, 3], [8.4, 3]], dash: true, tone: "quiet", name: "level" }, { text: "level h", at: [0.35, 3.32], name: "level" },
      ...climb(0, 0.42, 0.72, 2.83, "blue", "slower"), ...climb(1.9, 0.3, 1, 4, "orange", "just"), ...climb(3.5, 0.9, 1, 4, "orange", "just"), ...climb(7.5, 0.18, 1.3, 1.75, "purple", "faster"),
      { text: "slower", at: [0.15, -0.62], tone: "blue", name: "slower" }, { text: "u", at: [1.9, -0.62], tone: "orange", name: "just" }, { text: "u", at: [3.5, -0.62], tone: "orange", name: "just" }, { text: "faster", at: [7.5, -0.62], tone: "purple", name: "faster" },
    ] },
    "The two orange ones start with the same u, and they reach the same height even though one of them is also moving sideways. The slower blue one turns back early, and the faster purple one keeps going. So the molecules that cross level h going up are exactly the ones that left the floor faster than u."),
  work("Count the crossings", [
    "Of all the molecules that cross the floor going up, what fraction is faster than u? We don't have to measure any speeds. We can just count how many arrive at level h, because gravity has already sorted them for us.",
    "In the drawing, 8 molecules cross the floor, lined up in order of their speed. The orange ones are faster than u.",
    { kind: "free", shows: "Molecules that cross the floor and the level h", alt: "Eight arrows start upward from the floor, in order of their length, which is the upward speed. A dotted line across them marks the speed u. Three of them, the orange ones, are longer than u. Above, at the level h, just these three arrive, each slower than it was. Their three arrows are short, middle and long, like those at the floor.", parts: [
      { ground: [[-0.6, 0], [8, 0]] }, { line: [[-0.6, 3.3], [8, 3.3]], weight: "thin", name: "level" }, { text: "level h", at: [0.3, 3.68], name: "level" }, { line: [[-0.6, 1.4142], [8, 1.4142]], dash: true, tone: "purple", name: "u" }, { text: "u", at: [-0.3, 1.75], tone: "purple", name: "u" },
      ...many(8).map((i): Part => ({ arrow: [[i + 0.2, 0], [i + 0.2, upward((7.5 - i) / 8)]], tone: i > 4 ? "orange" : "blue", name: i > 4 ? "fast" : "slow" })),
      ...many(3).map((i): Part => ({ arrow: [[i + 5.2, 3.3], [i + 5.2, 3.3 + upward((2.5 - i) / 3)]], tone: "orange", name: "arrive" })),
    ] },
  ], [
    ["Crossings at h = crossings at the floor that are faster than u", "Nothing changes over time, so each second as many molecules pass level h as leave the floor fast enough to get there.", point("u", "fast", "+arrive")],
    ["At level h the mix of speeds is the same as at the floor", "The air up there has the same temperature. It's thinner, so molecules hit each other less often, but that doesn't change the mix they settle into. And since the ones that arrive have all slowed down on the climb, there are slow, medium and fast ones among them again.", point("arrive", "slow", "fast")],
    ["But the air is thinner, by the factor e^(−m g h/(k T))", "That's what we found for the mountain."],
    ["So fewer cross there, by just this factor", "With the same mix of speeds, half as many molecules make half as many crossings. In the drawing it's 3 for every 8.", "How many cross level h, compared with all that cross the floor?", point("arrive", "slow", "fast")],
    ["So e^(−m g h/(k T)) is the fraction of the crossings at the floor that are faster than u", "We've counted the same molecules in two ways. They're the ones that left the floor faster than u, and they're also this fraction of all the crossings.", point("u", "slow", "fast")],
    ["m g h = ½ m u²", "That's how we chose h and u, so now we can trade the height for a speed."],
    ["The fraction faster than u is e^(−½ m u²/(k T))", "The height is gone, and we're left with a law about speeds alone."],
  ], "It's Boltzmann's factor again, this time with the energy of motion. For nitrogen at 285 K, it says that 37 percent of the molecules crossing upward do it faster than 410 m/s."),
  read("But molecules hit each other",
    "You may have an objection. We let the molecules fly up 8 kilometers undisturbed, and in real air a molecule can't go a thousandth of a millimeter without hitting another one. Doesn't that ruin the argument?",
    "It doesn't, because the gas is in balance. For every molecule that gets knocked off its path, somewhere another one gets knocked onto such a path, with the same speed and direction, and carries on in its place. The count comes out the same as if nobody had been hit."),
  work("From “faster than u” to “near u”", [
    "We know what fraction of the crossings is faster than u. We'd rather know how many have a speed close to u. To find that, we raise u by a tiny amount du and see how many drop out of the count.",
    "Let's try it with numbers first, in units where k T/m is 1. Then the fraction faster than u is e^(−½ u²), which is the orange curve.",
    { kind: "curves", x: [0, 2.9], y: [0, 1.08], names: ["u", "fraction faster than u"], curves: [{ of: "exp(-x^2/2)", tone: "orange", name: "curve" }], slope: { at: 1, run: 0.32, labels: ["du", "drop out"] }, marks: [{ x: 1, name: "one", drop: ["1", "0.6065"] }], rough: "The step du is drawn much too large." },
  ], [
    ["Faster than 1: e^(−0.5) = 0.6065", "At u = 1, the exponent ½ u² is 0.5.", point("one")],
    ["Faster than 1.01: e^(−0.51005) = 0.6005", "Raise u by one hundredth, and ½ × 1.01² is 0.51005.", point("run", "curve")],
    ["The difference is 0.006, one percent of 0.6065", "These are the ones that are faster than 1 but not faster than 1.01, so they have the speeds in between.", "Who are the molecules that dropped out?", point("rise", "run")],
    ["½ (u + du)² = ½ u² + u du", "Now the same for any u. Multiplying out also gives a term ½ du², but that's a tiny number times a tiny number, so we can leave it out."],
    ["The exponent ½ m u²/(k T) grows by m u du/(k T)", "Here we've put m and kT back in."],
    ["So the fraction faster than u loses m u du/(k T) of itself", "A little extra s in the exponent multiplies the result by e^(−s), which is about 1 − s. With our numbers, s was one percent.", point("rise")],
    ["Crossings near u: u times e^(−½ m u²/(k T))", "The ones that dropped out are m u du/(k T) times what we had. We can leave off m/(k T) and du, because they're the same for every u and don't affect how the speeds compare."],
  ]),
  read("At the gate and in the photo",
    "We have to be careful here. We've been counting molecules that cross the floor, but what we want is the mix of speeds in the gas itself, as if we'd frozen time and taken a photo. Those aren't the same thing, and some cars will show you why.",
    "Imagine a road where every kilometer has 10 slow cars doing 50 km/h and 10 fast ones doing 100 km/h. In a photo from above, half the cars are fast. But stand at a gate and count for an hour, and you'll see all the slow cars from the last 50 km, which is 500, and all the fast ones from the last 100 km, which is 1,000. At the gate, two out of three are fast.",
    { kind: "free", shows: "A road with a gate at its end", alt: "Two lanes that lead to a gate, with ten cars on each, equally far apart. Each car stands for 100. On the fast lane all ten cars, from as far as 100 km away, reach the gate within the hour. On the slow lane only the five nearest do, from 50 km. The five others are gray.", parts: [
      ...many(2).map((lane): Part => ({ line: [[-10.2, 2.6 * lane], [0, 2.6 * lane]], tone: "quiet" })), { line: [[0, -1.2], [0, 4.2]], weight: "thick", label: "gate", name: "gate", side: "above" },
      ...many(10).map((i): Part => ({ thing: "car", at: [-0.62 - i, 2.6], size: 0.42, tone: "orange", name: "fast" })), ...many(10).map((i): Part => ({ thing: "car", at: [-0.62 - i, 0], size: 0.42, tone: i < 5 ? "blue" : "quiet", name: i < 5 ? "slow" : "later" })),
      { span: [[-10, 2.6], [0, 2.6]], is: 100, away: -16, label: "fast: 100 km", tone: "orange", name: "fast" }, { span: [[-5, 0], [0, 0]], is: 50, away: -16, label: "slow: 50 km", tone: "blue", name: "slow" },
    ] },
    "In the drawing each car stands for 100, and the gray ones are too far away to reach the gate in time.",
    "So a gate favors the fast ones, in proportion to their speed. That also tells us how to get back to the photo: divide each count by the speed. 500 ÷ 50 is 10, and 1,000 ÷ 100 is 10, so the two are equal again. We can do the same with our molecules."),
  work("The spread of speeds", [
    "At our gate, the floor, the crossings near u go as u times e^(−½ m u²/(k T)). Now we want the photo.",
  ], [
    ["Twice as fast, twice as many crossings", "In a time t, a molecule can reach the floor from as far away as u t, so fast ones come in from farther away, just like the cars."],
    ["The crossings near u are u times the fraction of the gas near u", "We leave out any factors that are the same for every u, as we did before."],
    ["The fraction of the gas near u goes as e^(−½ m u²/(k T))", "Going from the gate to the photo means dividing by u, and that takes away the u in front.", "The crossings go as u times e^(−½ m u²/(k T)). What is left for the gas?"],
    ["All the fractions together must make 1", "Every molecule has some speed, so we need the right number in front to make that come out."],
    ["f(u) = √(m/(2 π k T)) e^(−m u²/(2 k T))", "This gives the fraction of molecules with an upward velocity near u, for each unit of speed. The square root in front is the number that makes everything add up to 1, and we'll see in a moment where it comes from."],
  ], "The curve is a bell centered on zero. A negative u means the molecule is going down, and since only u² appears, up and down are equally likely."),
  work("What the width of the bell tells", [
    "You've seen this bell before, in the lesson on probability. There the exponent was −x²/(2σ²), and σ² was the average of x². We can use that to find the average of u² without any new work.",
    { kind: "curves", x: [-3.1, 3.1], y: [0, 1.12], names: ["u", ""], curves: [{ of: "exp(-x^2/2)", tone: "blue", name: "bell" }], area: { from: -1, to: 1, label: "2 of 3" }, ticks: { x: [[-1, "−σ"], [1, "σ"]] }, points: { left: [-2.1, 0.5], right: [2.1, 0.5] }, also: [{ text: "sinking", at: "left", name: "sinking" }, { text: "rising", at: "right", name: "rising" }] },
  ], [
    ["Compare: x²/(2σ²) and m u²/(2 k T)", "x and u play the same role here, so whatever multiplies their squares has to match too."],
    ["1/σ² = m/(k T)", "The 2 is on the bottom of both, so it drops out."],
    ["σ² = k T/m", "Turn both sides upside down."],
    ["The average of u² is k T/m", "That's what σ² means. We'll need this again soon."],
    ["The average of ½ m u² is ½ k T", "Multiply by ½ m and the mass cancels. It's the same energy per direction that we found in the last lesson, and we got here by a completely different route.", "Then what is the average energy of this upward motion?"],
    ["Nitrogen at 300 K: √(4.14 × 10⁻²¹ ÷ 4.65 × 10⁻²⁶) = 298 m/s", "This is σ, so about two out of three molecules are rising or sinking at less than 298 m/s. They're the gold part of the bell.", point("+area", "axes")],
  ]),
  read("Why there is a π in it",
    "Why is there a π in a formula about the speeds of molecules? Where's the circle?",
    "The number in front has to make the total area under the curve 1, so we need to know that area first. Take the simplest bell, e^(−x²), and call its area A. If you add up thin strips with a calculator, you get about 1.7725, which happens to be the square root of π.",
    { kind: "free", shows: "A round hill made of two bells", alt: "A round hill in space. A blue bell runs over its top along x, and a gold bell along y. Around the hill go level rings. One of them, the orange one, goes around it halfway down.", view: { turn: 25, lift: 24 }, parts: [
      ...HILL, { circle: [0, 0, 1.3], r: 0.8326, around: [0, 0, 1], tone: "orange", weight: "thick", name: "ring" }, { text: "x", at: [2.75, 0, 0], tone: "blue", name: "bells" }, { text: "y", at: [0, 2.9, 0], tone: "gold", name: "bells" },
    ] },
    "The circle shows up when you look for A × A instead of A. Take one bell along x and another along y, and multiply them. You get a hill, and that hill is perfectly round. The orange line around it, where the height is the same everywhere, is a circle.",
    "If you cut the round hill into thin rings, its volume comes out as exactly π. So A × A = π, and A = √π. Our own bell is the same one, stretched sideways."),
  work("Going deeper: two bells make a hill", [
    "The steps called “Going deeper” work out in full what the others only use, and you can skip them. Here we want the exact area A under the bell e^(−x²). Working along x alone gets us nowhere, but A × A turns out to be easy, because it brings in a circle.",
    "Think of a floor with the directions x and y. Above each point we build up to the height e^(−x²) × e^(−y²), and that makes the hill.",
    { kind: "free", shows: "The hill, cut like a loaf of bread", alt: "The round hill of two bells. An upright slice is cut out of it at one fixed x, like a slice of bread. Its edge is a bell along y, lower than the bell over the middle.", view: { turn: 52, lift: 22 }, parts: [
      ...HILL, { line: [[0.7, -2.24, 0], ...fine.map((y) => over(0.7, y)), [0.7, 2.24, 0]], closed: true, fill: true, tone: "orange", name: "slice" }, { line: [[0, 0, 0], [0.7, 0, 0]], tone: "purple", weight: "thick", label: "x", name: "x" }, { text: "y", at: [0, 2.7, 0], tone: "gold", name: "bells" },
    ] },
  ], [
    ["e^(−x²) × e^(−y²) = e^(−(x² + y²))", "Multiplying powers of the same number adds the exponents."],
    ["x² + y² = r²", "By Pythagoras, r is the distance from the middle. So the height is e^(−r²), which is the same in every direction, and that's why the hill is round.", point("hill")],
    ["A slice at one fixed x has the area e^(−x²) × A", "Cut the hill like a loaf of bread. Along the orange slice only y changes, so its edge is the bell along y, made lower by the fixed factor e^(−x²).", point("slice", "x")],
    ["All slices together: A × A", "Every slice contains the same A, and the factors e^(−x²) add up to the area of the bell along x, which is A once more.", "What do you get when you add up all the slices?", point("slice", "bells")],
  ], "So A × A is the volume of a round hill whose height is e^(−r²)."),
  work("Going deeper: cut the hill into rings", [
    "Now let's cut the same hill in a different way, into thin rings around the middle. Each ring has a radius r and a width dr. In the drawing you're looking down on one of them.",
    { kind: "free", shows: "One ring of the hill, from above", alt: "A ring seen from above, with the radius r and the small width dr. Below it the same ring is cut open and laid out straight. It is a strip, 2π r long and dr wide.", points: { O: [0, 0], R: [1.2, 0], S: [1.44, 0] }, rough: "The width dr is drawn much too large.", parts: [
      { circle: "O", r: 1.44, fill: true, tone: "orange", weight: "thin", name: "ring" }, { circle: "O", r: 1.2, fill: true, tone: "blue", weight: "thin", name: "inside" }, { line: "O R", tone: "blue", label: "r", name: "r", side: "above" }, { line: "R S", weight: "thick", tone: "purple", name: "dr" }, { text: "dr", at: [1.85, 0], tone: "purple", name: "dr" },
      { line: [[-3.77, -2.5], [3.77, -2.5], [3.77, -2.26], [-3.77, -2.26]], closed: true, fill: true, tone: "orange", weight: "thin", name: "strip" }, { span: [[-3.77, -2.5], [3.77, -2.5]], away: -14, label: "2π r", name: "strip" }, { text: "dr", at: [4.15, -2.38], tone: "purple", name: "strip" },
    ] },
  ], [
    ["A ring covers the area 2π r dr", "If you cut the ring open and straighten it out, you get a strip as long as the circle, 2π r, and as wide as dr.", point("ring", "inside", "r", "dr", "+strip")],
    ["It holds the volume 2π r e^(−r²) dr", "Volume is area times height, and all around a thin ring the height is nearly the same."],
    ["Write s for r². Then ds = 2 r dr", "When r grows by dr, r² grows by 2 r dr, plus a piece too tiny to matter."],
    ["The ring holds π e^(−s) ds", "The 2 r dr in the volume is exactly ds. That's why we needed rings: they bring in the extra r that makes this step possible."],
    ["e^(−s) ds is just what e^(−s) loses in the step ds", "A small step ds takes away the fraction ds of what's there, the same way each thin layer took its fraction of the air."],
    ["All the losses together are 1", "It starts at 1 and fades to nothing, so whatever it loses along the way has to add up to 1.", "Now s runs from zero to as far as you like. How much does e^(−s) lose altogether?"],
    ["The hill has the volume π, and so A = √π", "The volume is π × 1, and we know it's also A × A."],
    ["√π = 1.7725", "You can check it with strips half a unit wide. The bell has the heights 1, 0.7788, 0.3679, 0.1054, 0.0183 and 0.0019 at x = 0, ½, 1, 1½, 2 and 2½, and the same on the left. Add them all up, take half, and you get 1.7723."],
  ]),
  work("Going deeper: fit it to our bell", [
    "Our bell is e^(−m u²/(2 k T)) instead of e^(−x²), but it has the same shape. We only have to stretch it.",
  ], [
    ["x² stands for m u²/(2 k T)", "That makes the two exponents the same."],
    ["u = x × √(2 k T/m)", "We solve for u² and take the square root, which tells us how much wider the new bell is."],
    ["The area becomes √π × √(2 k T/m)", "Every height stays the same and every width grows by the factor √(2 k T/m), so the area grows by that factor too.", "The bell is stretched sideways. What happens to the area under it?"],
    ["Divide by this area, and all the fractions add up to 1", "Any curve divided by its own area has an area of 1."],
    ["1 / (√π × √(2 k T/m)) = √(m/(2 π k T))", "Combine the two roots into one and turn the fraction upside down."],
  ], "And that's the square root in front of our bell, π included."),
  read("Place and speed pay with the same coin",
    "There's something missing from our bell: the height h. The mix of speeds is the same at every height, so where a molecule is and how fast it's going have nothing to do with each other. That means we can multiply the two chances, as you would with two dice.",
    "The chance for the place goes as e^(−U/(k T)), and the chance for the velocity goes as e^(−½ m v²/(k T)). When we multiply them, the exponents add, and what appears in the exponent is U + ½ m v², the total energy. So Boltzmann's law doesn't care what a molecule spends its energy on. Climbing and moving fast cost the same, joule for joule.",
    "(Near the speed of light, the energy of motion is no longer ½ m v². The law still holds if you put in the right energy and count by momentum instead of speed.)"),
  read("The same speeds in water and in steam",
    "This has a surprising consequence. In a liquid the molecules pull hard on each other, but those pulls only affect the price of a place. They have nothing to say about speeds. So in water and in the steam above it, at the same temperature, the molecules have exactly the same mix of speeds.",
    "But doesn't a molecule slow down when it tears itself loose from the water? It does, and only the fast ones get loose at all. It's the same as on the mountain, where everyone who climbs gets slower, but only the fast ones make the climb, and the mix at the top comes out the same as at the bottom.",
    "It also settles a question from the last lesson. When two atoms are joined into a molecule, why does the velocity of one tell you nothing about the velocity of the other? The bond is like a spring, and a spring only sets the price of being at a certain distance. The velocities still get one separate factor for each atom, with nothing to connect them."),
  work("From one direction to three", [
    "Our bell was about motion up and down. What about the total speed v, in any direction? It helps to draw each velocity as an arrow from one common point. A molecule at rest is just the point itself, and a fast one has a long arrow.",
    { kind: "pair", names: ["Speed v", "Speed 2 v"], alt: "Two balls. From the middle of the first, arrows of length v go out to its surface, where 14 dots mark their tips. From the middle of the second, arrows twice as long go out to a ball twice as wide. Its surface is four times as large, and at the same spacing it has room for 56 tips.",
      left: { kind: "free", shows: "Arrows of length v end on a ball", parts: ball(1, 14) },
      right: { kind: "free", shows: "Arrows of length 2 v end on a larger ball", parts: ball(2, 56) } },
  ], [
    ["Each direction has its own bell", "A gas has no favorite direction, so the two sideways directions get the same bell as up and down."],
    ["The three factors multiply to e^(−m v²/(2 k T))", "The exponents add, and by Pythagoras the squares of the three parts add up to v². So the chance of an arrow depends only on its length.", point("left.arrows")],
    ["The most likely single arrow is no speed at all", "The factor is largest for v = 0. But there's only one way to stand still, and a great many directions in which you can go 500 m/s.", point("left.rest", "right.rest")],
    ["The number of arrows of length v goes as v²", "The tips of all arrows of length v lie on a sphere of radius v, and the surface of a sphere grows as the square of its radius. So at twice the speed there's room for four times as many, 56 dots instead of 14.", "How does the number of ways grow with the speed?", point("left.tips", "+right.tips")],
    ["Fraction near v: v² × e^(−m v²/(2 k T))", "We multiply the number of arrows by the chance of each one."],
    ["At v = 0.1 it is 0.01, at 1 it is 0.37, at 2 it is 0.07, at 3 only 0.001", "These are in units where the exponent is just −v². At first v² makes the curve climb, but in the end an exponential always wins and pulls it back down."],
  ], "So the curve is a hump, with few very slow molecules, most of them in the middle, and a thin tail of very fast ones. James Clerk Maxwell found it in 1859 and published it the year after, and it's called the Maxwell distribution."),
  graph("Maxwell's hump", "This is the hump for nitrogen. Raise the temperature and keep an eye on the tail at the right.", "gasspeeds", "The hump moves to the right and gets lower and wider, but the area under it stays the same, because the number of molecules hasn't changed. The most likely speed grows only as the square root of the temperature, while the far tail grows enormously. Those few very fast molecules are the ones that evaporate from water and start chemical reactions, as we'll see two lessons from now."),
  ask("The bell says that the most likely upward speed is zero. The hump says that almost no molecule is nearly at rest. Can both be right?", 1, [["No. Both are for the same gas, so one of them must be wrong", "They're about the same gas, but they answer different questions. One is about a single direction and the other is about the total speed."], ["Yes. The bell is for one direction, the hump for all three", "Right. To be nearly at rest, a molecule has to be slow in all three directions at once, and that's rare. In nitrogen at room temperature, about 13 molecules in 100 are rising or sinking at less than 50 m/s, but only about 1 in 800 has a total speed below 50 m/s."], ["Yes. The bell is for cold gas and the hump is for hot gas", "Temperature only sets how wide the curves are. A cold gas has a hump too, and a hot gas has a bell."]]),
  read("Going deeper: a debt from the last lesson",
    "In “What makes gas push” we argued that two mixed gases end up with the same average energy of motion. Along the way we assumed that when two atoms meet, their velocities have nothing to do with each other.",
    "That isn't quite true. Atoms rushing at each other meet sooner than atoms flying side by side, so among the pairs that meet, too many are head-on. Now that we have the bell, we can repair the argument. First we'll find what atom 1 loses in one collision on average, and then we'll ask which pairs really meet and average over those.",
    "Call the masses m₁ and m₂ and their sum M. As before, V is the velocity of the center of mass, and w = v₁ − v₂ is the velocity of one atom as seen from the other. A collision leaves V and the length of w alone, and only turns w to a new direction. For hard balls every new direction is equally likely. Softer atoms remember a little of the old direction, which makes the exchange of energy slower but doesn't change where it ends up."),
  work("Going deeper: what one hit carries across", [
    "We want the energy of atom 1 before and after a collision. Since V and w are what's simple about a collision, we start by writing v₁ and v₂ in terms of them.",
    { kind: "free", shows: "The velocities of two atoms, made of V and pieces of w", alt: "The arrow V goes to the right. From its tip a longer arrow, m₂ w/M, leads to the tip of v₁, and a shorter one in the opposite direction, minus m₁ w/M, leads to the tip of v₂. Two dotted circles around the tip of V show where the two arrows can point after a collision.", points: { O: [0, 0], C: [3.4, 0], one: [2.6, 2.4], two: [3.8, -1.2] }, parts: [
      { circle: "C", r: 2.53, dash: true, tone: "orange", weight: "thin", name: "after" }, { circle: "C", r: 1.265, dash: true, tone: "purple", weight: "thin", name: "after" },
      { arrow: "O one", label: "v₁", name: "v1", side: "above" }, { arrow: "O two", label: "v₂", name: "v2", side: "below" }, { arrow: "O C", tone: "blue", weight: "thick", label: "V", name: "V", side: "above" }, { arrow: "C one", tone: "orange", weight: "thick", label: "m₂ w/M", name: "w", side: "right" }, { arrow: "C two", tone: "purple", weight: "thick", label: "−m₁ w/M", name: "w", side: "right" },
    ] },
  ], [
    ["v₁ = V + m₂ w/M and v₂ = V − m₁ w/M", "You can check that these fit the definitions. Subtract them and you get w, and if you multiply each by its mass and add, you get M V.", point("V", "w", "v1", "v2")],
    ["Check: v₁ = 1 + 2 × 3/3 = 3 and v₂ = 1 − 1 × 3/3 = 0", "These are the carts from the last lesson, 1 kg at 3 m/s and 2 kg at rest, with V = 1 and w = 3."],
    ["½ m₁ (V + m₂ w/M)² = ½ m₁ V² + (m₁ m₂/M) V · w + ½ m₁ (m₂ w/M)²", "This is the energy of atom 1, multiplied out like any other square."],
    ["Only the middle term, (m₁ m₂/M) V · w, knows the direction of w", "The first term has only V in it and the last only the length of w, and a collision doesn't change either of those.", "Which of the three terms can change in a collision?"],
    ["After the collision it is zero on average", "The new direction of w has nothing to do with V. The orange and purple arrows can end up anywhere on their dotted circles, always opposite each other, so V · w is positive as often as negative.", point("V", "w", "+after")],
    ["So atom 1 has lost (m₁ m₂/M) V · w, and atom 2 has gained it", "Atom 1 had this piece before the collision and on average it's gone afterward. The bounce is perfect, so no energy disappears, and the other atom must have it."],
  ], "In a single collision the energy can go either way. It's the average that tells us which way it goes in the long run."),
  read("Going deeper: which pairs really meet?",
    "So over many collisions we have",
    "energy that goes from 1 to 2 = (m₁ m₂/M) × average of V · w",
    "where the average is over the pairs that really meet. If V and w tended to point the same way, energy would flow from atom 1 to atom 2, and if the average is zero, nothing flows.",
    "So we need to know how V and w are lined up in the pairs that meet. That depends on two things: how common a pair is in the gas, and how soon it meets."),
  work("Going deeper: how common is a pair?", [
    "First let both gases have the same temperature T. To find how common a pair with velocities v₁ and v₂ is, we multiply the two bells, and the exponents add up to −(m₁ v₁² + m₂ v₂²)/(2 k T). Now let's write that with V and w.",
  ], [
    ["m₁ v₁² = m₁ V² + 2 (m₁ m₂/M) V · w + m₁ m₂² w²/M²", "This is the square we multiplied out before, without the ½."],
    ["m₂ v₂² = m₂ V² − 2 (m₁ m₂/M) V · w + m₂ m₁² w²/M²", "Atom 2 gives the same kind of square, but v₂ = V − m₁ w/M has a minus sign, so the middle term does too."],
    ["The middle terms are equal and opposite", "They cancel, and this is the heart of the argument, because those were the only terms that knew the angle between V and w.", "Add the two lines. What happens to the terms with V · w?"],
    ["The first terms make M V²", "Both contain V², and m₁ + m₂ is M."],
    ["The last terms make (m₁ m₂/M) w²", "Take out the common factor m₁ m₂ w²/M². What's left is m₂ + m₁, which is M and cancels one of the two on the bottom."],
    ["m₁ v₁² + m₂ v₂² = M V² + (m₁ m₂/M) w²", "The carts agree: 1 × 9 + 0 = 9 on the left, and 3 × 1 + (2/3) × 9 = 9 on the right."],
  ], "So how common a pair is depends on the lengths of V and w, and not at all on the angle between them. (Switching from v₁ and v₂ to V and w doesn't spoil the count. It stretches and shears every small patch of velocities by the same amount, wherever the patch is, so no angle gets an advantage.)"),
  read("Going deeper: the balance is real",
    "The other question was how soon a pair meets. That depends only on w, because w is how fast the two are approaching. This is where the head-on pairs get their advantage: pairs with a large w meet more often.",
    "But that does no harm. You can favor large w as much as you like, and for each w, V still points in every direction equally often. The average of V · w stays zero, and no energy flows.",
    "So two gases at the same temperature really are in balance, no matter which atoms tend to meet, and the hole in the proof is closed."),
  work("Going deeper: heat flows from hot to cold", [
    "What if gas 1 is hotter? Then each bell has its own temperature, T₁ and T₂, and the exponent for a pair is −m₁ v₁²/(2 k T₁) − m₂ v₂²/(2 k T₂). Only the terms with V · w matter now.",
  ], [
    ["From atom 1: −(m₁ m₂/M) V · w/(k T₁)", "The middle term from before, 2 (m₁ m₂/M) V · w, is now divided by 2 k T₁, and the minus sign comes from the exponent."],
    ["From atom 2: +(m₁ m₂/M) V · w/(k T₂)", "Here the middle term already had a minus sign, and two minuses make a plus."],
    ["The middle terms no longer cancel", "One is divided by T₁ and the other by T₂."],
    ["They leave the factor e^(b V · w), where b = (m₁ m₂/(M k)) (1/T₂ − 1/T₁)", "We take out what the two terms have in common and call the whole thing b. The other terms contain only the lengths of V and w, so they still don't care about the angle."],
    ["With T₁ above T₂ this b is positive", "Try 600 K and 300 K: 1/300 is larger than 1/600.", "Gas 1 is the hotter one. Is b above zero or below?"],
    ["So pairs with a positive V · w are more common", "For them the exponent b V · w is positive, so the factor is larger than 1."],
    ["Energy goes from 1 to 2", "The average of V · w is now above zero, and that average is what told us how much energy goes across."],
  ], "So heat flows from hot to cold. We never assumed that. It came out of the bells and a lot of small collisions."),
  read("Checking it with a spinning shaft",
    "Everything we've said about speeds came from an argument. Can we check it, by sorting real atoms by speed?",
    "Here's one way. Heat some metal in an oven with a small hole, and let its atoms stream out into a vacuum. Put two disks in their path, both on the same spinning shaft and each with a slot. While an atom flies from the first disk to the second, the shaft keeps turning. The second slot starts out a little behind, so an atom gets through only if it takes exactly as long as that slot needs to come around.",
    { kind: "free", shows: "Two disks on one shaft", alt: "An oven with a small hole on the left. An atom flies out of it to the right, along a line above a shaft that turns. It is just passing the slot in a first disk. Farther along the shaft sits a second disk. Its slot is a little behind. When the shaft has turned a bit more, it stands where a dotted line shows that the atom will arrive.", view: { turn: 38, lift: 18 }, parts: [
      { line: [[-3.1, 0, 0.55], [-3.1, 0, 1.55], [-4.6, 0, 1.55], [-4.6, 0, 0.55]], closed: true, fill: true, tone: "gold", weight: "thick", name: "oven" }, { text: "oven", at: [-3.85, 0, 1.05], name: "oven" }, { line: [[-1.6, 0, 0], [0, 0, 0]], weight: "thick", tone: "quiet", name: "shaft" },
      ...disk(0, 0), { line: [[0, 0, 0], [3.4, 0, 0]], weight: "thick", tone: "quiet", name: "shaft" }, { line: [[-3.1, 0, 1.05], [0, 0, 1.05]], tone: "orange", dash: true, name: "atom" }, { line: [[1.7, 0, 1.05], [3.4, 0, 1.05]], tone: "orange", dash: true, name: "atom" }, { arrow: [[0, 0, 1.05], [1.7, 0, 1.05]], tone: "orange", name: "atom" }, { dot: [0, 0, 1.05], tone: "orange", size: 1.5, name: "atom" }, { text: "atom", at: [1.5, 0, 1.5], tone: "orange", name: "atom" },
      ...disk(3.4, -36), { circle: [3.4, 0, 1.05], r: 0.12, tone: "orange", weight: "thin", name: "atom" }, { text: "slot", at: [3.4, -1.45, 1.35], name: "slots" }, { line: [[3.4, 0, 0], [4.6, 0, 0]], weight: "thick", tone: "quiet", name: "shaft" }, { arc: [4.3, 0, 0], r: 0.5, from: TURN[0], to: TURN[1], around: [1, 0, 0], tip: true, tone: "purple", name: "turning" },
    ] },
    "The small ring in the drawing is where the atom will arrive, and the slot is on its way there. A much slower atom could sneak through one whole turn later, so real machines have extra disks in between to stop those.",
    "Now change the speed of the shaft, count the atoms that arrive, and you can trace out the curve point by point. It matches Maxwell's. You just have to remember that this is a count at a gate, so the fast atoms show up more often than they would in a photo of the gas inside the oven."),
  work("Which speed gets through?", [
    "Two disks sit 0.3 m apart on a shaft that turns 50 times a second, and the slot in the second disk is a tenth of a turn behind the first. How fast does an atom have to be? In the drawing you're looking along the shaft from the oven, just as an atom goes through the first slot.",
    { kind: "free", shows: "The two slots, seen along the shaft", alt: "A disk seen along its shaft, turning counterclockwise. The first slot is at the top. The slot of the second disk is a tenth of a turn, 36 degrees, to the right of it, so it comes to the top a little later.", points: { O: [0, 0], A: [0, 2], B: [1.1756, 1.618] }, parts: [
      { circle: "O", r: 2, fill: true, tone: "blue", name: "disk" }, { line: "O A", tone: "quiet", weight: "thin", name: "angle" }, { line: "O B", tone: "quiet", weight: "thin", name: "angle" }, { angle: "B O A", out: 1.5, name: "angle" }, { text: "1/10 turn", at: [1.08, 0.32], name: "angle" }, { line: [[0, 1.1], [0, 2]], tone: "orange", weight: "thick", name: "first" }, { line: [[0.647, 0.89], [1.1756, 1.618]], tone: "purple", weight: "thick", name: "second" },
      { text: "first slot", at: [-0.2, 2.35], tone: "orange", name: "first" }, { text: "second slot", at: [2.45, 1.85], tone: "purple", name: "second" }, { arc: "O", r: 2.3, from: 150, to: 215, tip: true, name: "turning" },
    ] },
  ], [
    ["One turn takes 1/50 s", "The shaft makes 50 turns in a second.", point("turning", "disk")],
    ["A tenth of a turn takes 1/500 s", "That's how long it takes the second slot to get to where the first one was, so that's when the atom has to be there.", point("second", "first", "angle")],
    ["Speed = 0.3 × 500 = 150 m/s", "Speed is distance divided by time, and dividing by 1/500 is the same as multiplying by 500.", "How fast is an atom that covers the 0.3 m in this time?"],
    ["The next chance: 1.1 turns, 0.022 s, only 14 m/s", "The slot comes around again one whole turn later, and a very slow atom could use that. Those are the ones the extra disks stop."],
  ]),
  number("Two disks sit 0.5 m apart on a shaft that turns 100 times a second. The slot in the second disk is a quarter turn behind. What is the highest speed at which an atom can pass both, in m/s?", 200, "m/s", "How long does a quarter turn take?", "A quarter turn takes 1/400 s, and the atom has to cover 0.5 m in that time: 0.5 × 400 = 200 m/s. The next one to get through would take one and a quarter turns, at only 40 m/s."),
  read("Counting the places where energy can hide",
    "Now we're ready for the last question: how much energy does a molecule have on average?",
    "For motion we already know. The bell gave us ½ kT for each direction, whatever the mass, so a molecule flying through space has 3/2 kT.",
    "But a molecule can also spin, and it can vibrate. When it vibrates, the bond between its atoms gets stretched and squeezed, and a stretched bond holds energy even at the moment when nothing is moving. Does that kind of energy get a share too?"),
  work("What about energy that is stored?", [
    "We can treat the bond as a spring. Stretched by x, it holds the energy ½ K x², where K is its stiffness. How much is that on average, if the spring is surrounded by molecules at temperature T? The drawing shows the energy for a soft spring and for one that's 4 times as stiff.",
    { kind: "curves", alt: "Two bowls that show the cost ½ K x² of a stretch x. The one for the stiff spring is steep and narrow, the one for the soft spring wide. A dotted line runs across both at the height ½ k T. It meets the wide bowl twice as far from the middle as the narrow one.", x: [-1.75, 1.75], y: [0, 1.3], names: ["x", "½ K x²"], curves: [{ of: "x^2/2", tone: "blue", label: "soft", name: "soft" }, { of: "2 x^2", tone: "orange", label: "stiff", name: "stiff" }], levels: [{ y: 0.5, label: "½ k T", name: "share", tone: "purple" }], marks: [{ x: 1, on: 0, name: "wide" }, { x: -1, on: 0, name: "wide" }, { x: 0.5, on: 1, name: "narrow" }, { x: -0.5, on: 1, name: "narrow" }], also: [-1, -0.5, 0.5, 1].map((x): Part => ({ line: [[x, 0], [x, 0.5]], dash: true, tone: "quiet", name: Math.abs(x) === 1 ? "wide" : "narrow" })) },
  ], [
    ["The chance of a stretch x goes as e^(−½ K x²/(k T))", "This is Boltzmann's law, with ½ K x² as the price U. Big stretches are expensive, so they're rare.", point("soft", "stiff")],
    ["The chance of a speed u went as e^(−½ m u²/(k T))", "Let's put that next to it and compare."],
    ["It is the same bell, with x in place of u and K in place of m", "Nothing else is different, so whatever we know about one bell is true of the other.", "What is the difference between the two lines?"],
    ["The average of x² is k T/K", "For speeds, the average of u² was k T/m, and we just replace m with K. So with 4 times the stiffness, a typical stretch is half as big.", point("wide", "narrow")],
    ["The average of ½ K x² is ½ k T", "Multiply by ½ K and the stiffness cancels. In the drawing, both curves reach the same line.", point("+share", "wide", "narrow")],
  ], "So the stretch gets ½ kT as well. A stiff spring moves less than a soft one, but it holds the same energy. And something vibrating on a spring gets two shares, one for its motion and one for the stretch."),
  read("Equal shares",
    "What made that work? Only that the energy goes as the square of something, whether that's a speed or a stretch. The number that multiplies the square, a mass or a stiffness, always cancels in the end.",
    "So we have a very general rule. In classical physics, every independent way of holding energy as a square gets the same average share, ½ kT. This is called the equipartition theorem, and equipartition simply means dividing into equal parts."),
  work("Count for a molecule of two atoms", [
    "The rule makes predicting easy, because all we have to do is count. Take a molecule with two atoms, like oxygen or nitrogen. In how many ways can it hold energy?",
    { kind: "free", shows: "A molecule of two atoms, and its shares of energy as boxes", alt: "A molecule: two atoms with a spring between them. Below it, seven equal boxes in a row, one for each share of energy. Three are for moving, two for turning and two for vibrating. The first six are motion, and the last one is the stretch of the spring.", parts: [
      { spring: [[2.5, 2.9], [4.5, 2.9]], tone: "ink", name: "molecule" }, { thing: "ball", at: [2.3, 2.9], size: 1, tone: "gold", name: "molecule" }, { thing: "ball", at: [4.7, 2.9], size: 1, tone: "gold", name: "molecule" },
      ...boxes(0, 3, "orange", "moving", "move"), ...boxes(3, 2, "blue", "turning", "turn"), ...boxes(5, 2, "purple", "vibrating", "shake"), { span: [[0.05, 1], [5.95, 1]], away: 14, label: "motion", name: "motion" }, { span: [[6.05, 1], [6.95, 1]], away: 14, label: "stretch", name: "stretch" },
    ] },
  ], [
    ["Moving through space: 3 shares", "It gets one for each direction.", point("molecule", "+move")],
    ["Turning over about two axes: 2 shares", "The energy of rotation is ½ I ω², which is a square as well. We'll leave out the third axis, the line through both atoms, and see later why that's all right.", point("molecule", "+turn")],
    ["Vibrating along the line between the atoms: 2 shares", "A vibration always gets two, one for the motion and one for the stretch.", "How many shares does the vibration get, one or two?", point("molecule", "+shake")],
    ["Together 7 shares, or 7/2 kT", "That's 3 + 2 + 2, with ½ kT for each.", point("move", "turn", "shake")],
    ["Check the motion: 2 × 3 = 6 shares", "Each atom has to have its own 3/2 kT of motion, whatever is holding on to it. So there should be 6 shares of motion, and there are: 3 + 2 + 1. The seventh is the stretch.", point("move", "turn", "shake", "+motion", "+stretch")],
  ]),
  work("From the shares to γ", [
    "Now we can test it. When you squeeze a gas quickly, its pressure goes up as 1/V^γ, and the number γ (gamma) depends on how much energy each molecule stores. In the last lesson we wrote that as P V = (γ − 1) × energy.",
  ], [
    ["P V is kT for each molecule", "That's the gas law, P V = N k T, with N = 1."],
    ["γ − 1 = kT ÷ (energy of one molecule)", "Divide both sides by the energy."],
    ["Single atoms: γ = 1 + 2/3 = 1.67", "They only fly around, so their energy is 3/2 kT, and 1 divided by 3/2 is 2/3."],
    ["Two atoms: γ = 1 + 2/7 = 1.29", "We counted 7 shares, which is 7/2 kT.", "What do you get with 7/2 kT for each molecule?"],
  ], "The more ways a molecule has to hold energy, the closer γ gets to 1. And you can measure γ from the speed of sound, because sound is made of quick little squeezes."),
  number("Suppose a molecule stores only 5 shares, 5/2 kT, because it does not vibrate. What is γ?", 1.4, "", "γ − 1 is kT divided by the energy of one molecule.", "1 + 1/2.5 = 1.4. Remember this number, because you're about to see it again."),
  read("Where it went wrong",
    "How does the theory do? For helium and argon, which are single atoms, the measured values are 1.66 and 1.67. That's as good as you could ask for.",
    "Oxygen, nitrogen and hydrogen all have two atoms, so they should give 1.29. They give 1.40, as if they couldn't vibrate at all. But iodine vapor also has two atoms, and it comes out at about 1.3. So a heavy, loosely bound pair does vibrate, more or less.",
    "Bigger molecules don't fit either. They have more ways to spin and vibrate, so γ should be lower, and it is: 1.31 for ammonia and 1.2 for ethane. But if every atom were free to vibrate, it would be 1.11 and 1.05. Real molecules hold much less energy than the theory says they should."),
  work("Going deeper: the full count for a big molecule", [
    "Where do 1.11 and 1.05 come from? Ammonia has 4 atoms, one nitrogen and three hydrogens. Ethane has 8, two carbons and six hydrogens. Let's count as if every atom were free to vibrate.",
  ], [
    ["Ammonia: 4 × 3 = 12 shares of motion", "Every atom moves in three directions, no matter what it's attached to."],
    ["3 are for traveling and 3 for rotating, so 6 are for vibrating", "The atoms aren't all on one line, so the molecule can rotate about three axes. Whatever motion is left over has to be vibration."],
    ["6 more shares for the stretch", "Each way of vibrating also stores energy in bonds that get stretched or bent.", "What does each way of vibrating bring besides its motion?"],
    ["18 shares: γ = 1 + 2/18 = 1.11", "The measured value is 1.31."],
    ["Ethane: 24 of motion and 18 of stretch, 42 in all", "Of its 8 × 3 = 24 shares of motion, 3 are for traveling and 3 for rotating, which leaves 18 ways of vibrating."],
    ["γ = 1 + 2/42 = 1.05", "The measured value is 1.2."],
  ], "A larger γ means fewer shares, so most of the vibration we counted isn't there."),
  read("Motions that freeze",
    "It gets worse, because γ changes with temperature. Follow the curve for hydrogen from right to left, from hot to cold. Up near 2,000 K it's heading for the value for 7 shares. At room temperature it sits at 5, as if the vibration had been switched off. Below about 60 K it climbs to the value for 3, as if the molecules had even stopped spinning.",
    { kind: "curves", alt: "A graph of γ for hydrogen, from cold on the left to hot on the right. Below 60 kelvins it is close to 1.67, the dotted line for 3 shares. Then it falls, and from about 300 kelvins on it runs along 1.40, the line for 5 shares. Toward 2,000 kelvins it sinks again, toward 1.29, the line for 7 shares.", x: [1.5, 3.5], y: [1.2, 1.72], names: ["", "γ"], curves: [{ of: "1 + 1/(1.5 + 1/(1 + exp(-8.6 (x - 2.15))) + (5990/10^x)^2 exp(5990/10^x)/(exp(5990/10^x) - 1)^2)", tone: "orange", name: "hydrogen" }], also: [{ text: "hydrogen", at: [2.62, 1.5], tone: "orange", name: "hydrogen" }], levels: [{ y: 1.6667, label: "3 shares", name: "three", from: 1.8 }, { y: 1.4, label: "5 shares", name: "five", to: 2.35 }, { y: 1.2857, label: "7 shares", name: "seven", to: 3.3 }], ticks: { x: [[1.778, "60 K"], [2.477, "300 K"], [3.301, "2,000 K"]], y: [[1.6667, "1.67"], [1.4, "1.40"], [1.2857, "1.29"]] }, rough: "Each step to the right multiplies the temperature." },
    "It looks as if the motions freeze, one after another. Classical physics has no way to explain that. Each share is ½ kT, however stiff the spring and however cold the gas, so the number of shares should be the same at every temperature.",
    "Maxwell knew about this, and he considered it the most serious problem the theory of molecules had run into. Decades before anyone had heard of quantum mechanics, a simple measurement on ordinary gases was telling people that something was wrong with the laws of motion themselves."),
  read("Energy comes in lumps",
    "What was wrong? We took it for granted that a vibrating molecule can have any amount of energy, however small. In quantum mechanics it can't. The vibration is a trapped wave, like the electron in an atom, and only certain energies are allowed. We say the energy is quantized. The allowed values are like the rungs of a ladder: you can stand on one or on the next, but never in between.",
    "For something on a spring the rungs are evenly spaced, and the spacing is ħ ω. Here ω is how fast it vibrates, in radians per second, and ħ is Planck's constant divided by 2π, which is 1.05 × 10⁻³⁴ joule seconds. So the faster something vibrates, the bigger the lumps in which it takes and gives energy."),
  read("Why are the rungs evenly spaced?",
    "The special thing about a spring is that it keeps the same rhythm, whether the swings are wide or narrow. So if the thing on the spring carries a charge and gives off light, that light always has the same frequency ω, no matter how much energy it has at the moment.",
    "Light of frequency ω comes in photons, and each one carries away the energy ħ ω. To give off a photon, our molecule has to step down the ladder. The photon is the same wherever it starts, so every step has to be the same size.",
    { kind: "levels", levels: [{ energy: 0 }, { energy: 1 }, { energy: 2 }, { energy: 3 }, { energy: 4 }], jumps: [{ from: 4, to: 3, light: "ħ ω" }, { from: 1, to: 0, light: "ħ ω" }] },
    "This is an argument and not a full proof, but the complete theory agrees."),
  read("Boltzmann's law on a ladder",
    "Boltzmann's law survives all this, and we can now write it in its most basic form. The chance of finding a system in a state with energy E goes as",
    "e^(−E/(k T))",
    "Before, we asked where a molecule is and how fast it's going. In quantum mechanics nothing has an exact place and an exact speed at once, so we ask which of the allowed states it's in. When the rungs are close together, the two ways of asking give the same answers.",
    "On our ladder each rung costs ħ ω more than the one below. So the second rung is less crowded than the first by the factor e^(−ħ ω/(k T)), the third is less crowded than the second by the same factor, and so on up. It's the atmosphere all over again, only with steps."),
  work("Large steps and small steps", [
    "How much energy goes into the vibration now? It all depends on how big a step is compared with kT. The drawing shows 21 molecules on each of two ladders, with a purple arrow that's one kT long.",
    { kind: "pair", names: ["Step = 3 kT", "Step = 0.1 kT"], alt: "Two ladders of energy at the same scale, each with 21 molecules, and an arrow as long as one kT. On the left the rungs are 3 kT apart: 20 molecules stand on the lowest rung, and one on the next. On the right the rungs are only a tenth of a kT apart. There the molecules stand on many rungs, crowded at the bottom and fewer higher up.",
      left: { kind: "free", shows: "A ladder with large steps", parts: [...ladder([0, 3]), ...many(20).map((i): Part => ({ dot: [0.075 + 0.15 * i, 0.13], tone: "orange", size: 0.65, name: "low" })), { dot: [1.5, 3.13], tone: "orange", size: 0.65, name: "high" }] },
      right: { kind: "free", shows: "A ladder with small steps", parts: [...ladder(many(39).map((i) => 0.1 * i)), ...many(21).map((i): Part => ({ dot: [0.15 + 2.7 * spread(i), 0.1 * Math.floor(-10 * Math.log(share(i, 21))) + 0.04], tone: "orange", size: 0.75, name: "spread" }))] } },
  ], [
    ["Step = 20 kT: the second rung is rarer by e^(−20)", "That's two in a billion, so practically every molecule sits on the lowest rung. We can't even draw this ladder here, because the second rung would be far off the top."],
    ["A little heat changes nothing", "Make the gas 10 percent hotter and the step is still 18 kT, more than anyone can pay. So the vibration doesn't take up any heat.", "Now warm this gas a little. What do the molecules do on the ladder?"],
    ["Step = 3 kT: rarer by e^(−3) = 0.05", "About one in twenty is a rung higher now, so the vibration is beginning to wake up.", point("left.rungs", "left.low", "left.high", "left.kT")],
    ["Step = 0.1 kT: rarer by e^(−0.1) = 0.90", "Each rung is nearly as crowded as the one below, and it takes ten rungs to get down to 37 percent.", point("right.rungs", "right.spread")],
    ["Then the average energy is about 10 × 0.1 kT = 1 kT", "The molecules are about ten rungs up on average, and each rung is worth a tenth of kT. That's the classical result, ½ kT for the motion plus ½ kT for the stretch. The next lesson does this sum exactly.", point("right.spread", "right.kT")],
  ], "So when the steps are small compared with kT, you don't notice them, and the classical answer comes back. When they're large, the motion is frozen. That's why classical physics works so well for big, slow things and fails for a hydrogen molecule."),
  work("Why hydrogen does not vibrate", [
    "For the vibration of hydrogen, one step is about 0.5 electronvolt. (An electronvolt, eV, is a small unit of energy, 1.6 × 10⁻¹⁹ joules.) Can the molecules afford that at room temperature?",
  ], [
    ["kT = 1.38 × 10⁻²³ × 300 = 4.1 × 10⁻²¹ J", "Room temperature is about 300 K."],
    ["4.1 × 10⁻²¹ ÷ 1.6 × 10⁻¹⁹ = about 0.025 eV", "To compare the two, we need them in the same unit."],
    ["0.5 ÷ 0.025 = 20", "So one step costs 20 times kT."],
    ["e⁻²⁰, or two in a billion", "That's how rarely a molecule has even one lump of vibration. The vibration is frozen, and both of its shares are gone.", "What does Boltzmann's law say about a cost of 20 kT?"],
    ["5 shares are left, and γ = 1.40", "Three are for flying and two for spinning. This is the measured number that nobody could explain."],
  ], "Hydrogen is the extreme case, because its atoms are the lightest there are and the bond is stiff, so it vibrates very fast. Iodine is heavy and loosely bound, and one of its steps is only about 0.03 eV, close to kT. That's why iodine does vibrate."),
  read("And the other motions?",
    "Rotation comes in steps too, but they're much smaller. For hydrogen the first one equals kT at 175 K, and for oxygen at only 4 K. So it takes hydrogen, and a good deal of cold, to see rotation freeze.",
    { kind: "pair", names: ["Turning over", "Rolling"], alt: "A molecule of two atoms in two pictures, each with a dotted axis and an arrow that goes around it. On the left it turns over about an axis across its middle, and both atoms swing around in a wide circle. On the right the axis runs through both atoms, so hardly any mass is away from it.",
      left: { kind: "free", shows: "Turning over", view: { turn: 20, lift: 22 }, parts: [{ line: [[0, 0, -1.6], [0, 0, 1.9]], dash: true, tone: "purple", name: "axis" }, ...molecule, { circle: [0, 0, 0], r: 1, around: [0, 0, 1], dash: true, tone: "quiet", weight: "thin", name: "way" }, { arc: [0, 0, 1.3], r: 0.6, from: 190, to: 385, around: [0, 0, 1], tip: true, tone: "purple", name: "axis" }, { text: "small lumps", at: [0, 0, -2.2] }] },
      right: { kind: "free", shows: "Rolling", view: { turn: 20, lift: 22 }, parts: [{ line: [[-2, 0, 0], [2, 0, 0]], dash: true, tone: "purple", name: "axis" }, ...molecule, { arc: [1.75, 0, 0], r: 0.5, from: -60, to: 200, around: [1, 0, 0], tip: true, tone: "purple", name: "axis" }, { text: "one huge lump", at: [0, 0, -2.2] }] } },
    "Now we can also settle the third way of rotating, the one we left out, where the molecule rolls about the line through its atoms. The less mass there is to swing around, the bigger the steps, and nearly all the mass sits right on that line. So its first step is so huge that it's never taken.",
    "The same goes for the electrons inside an atom. It takes several eV to excite them, a hundred times kT or more, so they stay out of it altogether. That's why a helium atom acts like a hard little ball, in spite of everything going on inside."),
  work("Going deeper: how big is one lump of rotation?", [
    "Let something with mass m go around a circle of radius r. In the lesson “Waves and particles” we saw that it has a wave of length h/p, where p is its momentum. If you follow that wave once around the circle, it has to join up with itself.",
    { kind: "pair", names: ["4 wavelengths fit", "4½ do not"], alt: "Two circles with a wave drawn along each. On the left exactly 4 wavelengths go once around, and the end of the wave joins its beginning. On the right it is 4 and a half: after one turn a trough arrives where there was a crest.",
      left: { kind: "free", shows: "A wave that joins up with itself", parts: [{ circle: [0, 0], r: 1.6, dash: true, tone: "quiet", weight: "thin", name: "circle" }, { line: wound(4), tone: "orange", name: "wave" }, { line: [[0, 0], [-1.13, 1.13]], tone: "blue", label: "r", name: "r" }] },
      right: { kind: "free", shows: "A wave that does not", parts: [{ circle: [0, 0], r: 1.6, dash: true, tone: "quiet", weight: "thin", name: "circle" }, { line: wound(4.5), tone: "orange", name: "wave" }, { line: [[1.2, 0], [2, 0]], tone: "purple", weight: "thick", name: "gap" }] } },
  ], [
    ["A whole number n of wavelengths must fit into 2π r", "Otherwise the wave comes back out of step, as at the purple mark, and after many times around it wipes itself out. (n can also be 0, and then nothing is rotating.)", point("left.wave", "right.wave", "right.gap")],
    ["n h/p = 2π r", "Put n wavelengths of length h/p in a row, and they have to make one circumference.", point("left.wave", "left.circle", "left.r")],
    ["p = n h/(2π r)", "Now solve for the momentum."],
    ["p r = n h/(2π)", "If we multiply by r, the size of the circle drops out.", "What happens to the radius when you multiply by r?"],
    ["angular momentum = p r = n ħ", "Momentum times distance from the center is angular momentum, and h/(2π) is what we call ħ."],
  ], "So angular momentum comes in lumps of ħ, whatever it is that's rotating. Its mass doesn't matter, and neither does the size of the circle."),
  work("Going deeper: turning in three directions", [
    "Our circle was flat, but a molecule can tumble in any direction. So its angular momentum is an arrow, with a part along each of the three directions of space. To get the energy, we'll need the square of that arrow's length.",
    "What we know is that along any one line, the part comes in whole lumps of ħ. Let n be the largest it can be, and count everything in units of ħ.",
    { kind: "free", shows: "An arrow of angular momentum and its part along one line", alt: "A vertical line with marks at 1, 0 and minus 1. From the mark 0 three arrows of the same length go out, and end at the heights 1, 0 and minus 1. The arrow that ends at the height 1 is longer than 1, because it also reaches to the side.", parts: [
      { line: [[0, -1.7], [0, 1.7]], tone: "quiet", name: "line" }, ...[1, 0, -1].flatMap((y): Part[] => [{ line: [[-0.09, y], [0.09, y]], name: "marks" }, { text: y < 0 ? "−1" : String(y), at: [-0.3, y], name: "marks" }]), { arc: [0, 0], r: Math.SQRT2, from: -80, to: 80, dash: true, tone: "quiet", weight: "thin", name: "length" },
      { arrow: [[0, 0], [Math.SQRT2, 0]], tone: "blue", name: "arrows" }, { arrow: [[0, 0], [1, -1]], tone: "blue", name: "arrows" }, { arrow: [[0, 0], [1, 1]], tone: "orange", name: "arrows, top" },
      { line: [[0, 1], [1, 1]], dash: true, tone: "purple", name: "side" }, { text: "left over", at: [0.55, 1.22], tone: "purple", name: "side" }, { line: [[0, 0], [0, 1]], weight: "thick", tone: "gold", name: "part" },
    ] },
  ], [
    ["n = 1: along a line the part is 1, 0 or −1", "It can be one lump one way around, nothing, or one lump the other way around.", point("arrows", "marks", "line")],
    ["Average of the square: (1 + 0 + 1)/3 = 2/3", "No direction is special, so all three values are equally common."],
    ["Three directions: 3 × 2/3 = 2", "By Pythagoras, the square of the whole arrow is the sum of the squares of its three parts, and each of those has the same average.", "What is the square of the whole arrow?"],
    ["2 = 1 × 2, and not 1 × 1", "So the arrow (orange) is longer than the part it shows along a line (gold), even when that part is as large as it can be. There's always something left over in the other two directions.", point("top", "+part", "+side")],
    ["n = 2: 3 × (4 + 1 + 0 + 1 + 4)/5 = 6 = 2 × 3", "This is the same count, with the five values 2, 1, 0, −1 and −2."],
    ["For any n: n (n + 1) ħ², and not n² ħ²", "We've only checked it for 1 and 2. The lesson “Magnetism in matter”, in Part 2, proves it for every n."],
  ]),
  work("Going deeper: from turning to energy", [
    "Now for the energy. Rotation has the energy ½ I ω², where I is the moment of inertia, and the angular momentum is I ω. Let's call that L.",
  ], [
    ["½ I ω² = (I ω)²/(2 I) = L²/(2 I)", "We know which values L can have, so we want the energy in terms of L. Multiplying top and bottom by I does it."],
    ["L = n ħ makes n² ħ²/(2 I)", "This would be the energy for n lumps on a flat circle."],
    ["In space: L² = n (n + 1) ħ², so the energy is n (n + 1) ħ²/(2 I)", "A molecule tumbles in all three directions, so we use the square we just found."],
    ["n = 0: no energy. n = 1: 1 × 2 × ħ²/(2 I)", "The first step on this ladder goes from n = 0 to n = 1."],
    ["E = ħ²/I", "The 2 cancels, and this is the size of the first lump.", "How large is the first step, from n = 0 to n = 1?"],
  ], "The I is on the bottom, so the less there is to swing around, the bigger the lump."),
  work("Going deeper: put in hydrogen", [
    "Each hydrogen atom has a mass of 1.67 × 10⁻²⁷ kg, and in the molecule they're d = 0.74 × 10⁻¹⁰ m apart. How warm does the gas have to be before they rotate?",
  ], [
    ["Each circles at ½ d from the middle", "The two atoms are equally heavy, so they rotate about the point halfway between them."],
    ["I = 2 × m × (½ d)² = ½ m d²", "The moment of inertia is mass times the square of the distance from the axis, and we have two atoms."],
    ["I = 4.6 × 10⁻⁴⁸ kg·m²", "This is ½ × 1.67 × 10⁻²⁷ × (0.74 × 10⁻¹⁰)²."],
    ["ħ²/I = 1.1 × 10⁻⁶⁸ ÷ 4.6 × 10⁻⁴⁸ = 2.4 × 10⁻²¹ J", "This is the first lump, with 1.05 × 10⁻³⁴ for ħ."],
    ["Divide by k: 175 K", "We're looking for the temperature where kT equals the lump, so we divide the lump by 1.38 × 10⁻²³.", "At what temperature is kT as large as this lump?"],
    ["Oxygen: 175 ÷ 42 = 4 K", "Oxygen atoms are 16 times as heavy and 1.63 times as far apart, which makes I about 42 times as large and the lump 42 times smaller."],
  ], "So in the cold, hydrogen can no longer pay for a lump, and it stops rotating. Oxygen freezes solid long before it gets down to 4 K, so nobody ever sees that happen in oxygen gas."),
  work("Going deeper: the third way to turn", [
    "We said that rolling about the line through both atoms takes a lump that's far too big. How big is it?",
  ], [
    ["The nuclei sit on that line and add next to nothing", "Their distance from the axis is practically zero, so they hardly count in I."],
    ["The two electrons: I = 2 × 9.1 × 10⁻³¹ × (0.5 × 10⁻¹⁰)² = 4.6 × 10⁻⁵¹", "Only the electrons are away from the axis, by about half of 10⁻¹⁰ m. Each hydrogen atom brings one, with a mass of 9.1 × 10⁻³¹ kg."],
    ["I is about 1,000 times smaller than before", "Before it was 4.6 × 10⁻⁴⁸. Electrons are very light."],
    ["The first lump is ħ²/(2 I)", "The molecule carries this axis along with it, so here the flat circle is the right picture. That means we use n², which is 1 for the first step.", "Should we use n² or n (n + 1) this time?"],
    ["That is 500 times as much as before", "I is 1,000 times smaller, and the 2 on the bottom takes back a factor of two."],
    ["500 × 2.4 × 10⁻²¹ J = 1.2 × 10⁻¹⁸ J, about 7.5 eV", "One eV is 1.6 × 10⁻¹⁹ joules."],
    ["7.5 ÷ 0.025 = 300 times kT at room temperature", "At 20 kT the chance was already down to two in a billion, so at 300 it never happens."],
  ], "So we were right to leave this motion out of the count."),
  number("In nitrogen each atom is 14 times as heavy as in hydrogen, and the two are 1.5 times as far apart. How many times smaller is nitrogen's first lump of rotation?", 31.5, "times", "The lump is ħ²/I, and I = ½ m d². How much larger is I?", "I is 14 × 1.5² = 31.5 times as large, so the lump is 31.5 times smaller. Hydrogen's 175 K becomes less than 6 K, and since nitrogen turns liquid at 77 K, its molecules rotate freely whenever it's a gas. That's why γ is 1.40 for air even on the coldest day."),
  graph("Watch a motion wake up", "This is γ for a gas of two-atom molecules that can fly, spin and vibrate. Set the size of one lump of vibration: 0.5 for hydrogen, 0.2 for oxygen, 0.03 for iodine.", "frozen", "With a big lump, γ stays at 1.40 until the gas is very hot. With a small one, it's already near 1.29 at room temperature. Notice that nothing gets switched on suddenly. The vibration wakes up gradually, as kT gets close to the size of one lump."),
  ask("Why do some vibrations in a gas take no heat at room temperature?", 1, [["Collisions get in the way and stop them each time", "Collisions are how the molecules would get that energy in the first place. Each one has about kT to offer."], ["Their smallest lump of energy is too big", "Right. A collision has only about kT to give, which is almost never enough for one lump. When the gas gets hot enough, the vibrations wake up."], ["The molecules are too heavy to be shaken", "It's the other way around. Light molecules with stiff bonds vibrate fastest, so their lumps are the biggest, and they're the ones that stay frozen."]]),
  read("What one slice of air told us",
    "All we asked at the start was why the air is thinner on a mountain, and the answer was a contest between gravity and heat. The same kind of contest decides whether molecules stick together in a puddle or fly apart as steam. And because climbing costs speed, the thinning air even told us how fast the molecules move.",
    "Then we asked how much energy a molecule holds, and the theory gave the wrong answer. But notice which part of it was wrong. Boltzmann's law survived. What we had to give up was the idea that a molecule can vibrate or spin with any amount of energy it likes.",
    "Gases weren't the only place where that idea got physics into trouble. A hot oven glows, and light is a vibration too. If every possible vibration of light got its full kT, the oven would have to hold an endless amount of energy. We'll look into that in the next lesson."),
], [
  "In still air at one temperature, n = n₀ e^(−m g h/(k T)). Light gases thin out more slowly than heavy ones.",
  "Boltzmann's law: the chance of finding something in a place or state with energy E goes as e^(−E/(k T)).",
  "When attraction is large compared with kT, molecules stick together in a liquid or solid. When kT is large, they fly apart as a gas.",
  "The speeds in a gas follow Maxwell's hump, with a thin tail of very fast molecules.",
  "In classical physics, every way of holding energy as a square gets ½ kT on average.",
  "Real molecules hold less energy than that, because energy comes in lumps, and a motion whose lumps are much bigger than kT is frozen.",
]);
