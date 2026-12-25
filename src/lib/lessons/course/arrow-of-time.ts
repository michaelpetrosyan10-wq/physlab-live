import type { Of, Part } from "../sketch";
import { ask, graph, lesson, number, play, point, read, work } from "../write";

// For the sketches.
type Place = [number, number];
type Tone = Part["tone"];
const note = (text: string, x: number, y: number, tone?: Tone, name = text): Part => ({ text, at: [x, y], tone, name });
// The film of a stone: where it is after 0, 1, 2 and 3 seconds, 10 meters to a unit, and how fast it goes. Backward it has the same places, but the last one comes first.
const film = (back: boolean): Of<"free"> => ({ kind: "free", shows: back ? "The film backward: the stone flies up, slower and slower" : "The film forward: the stone falls, faster and faster", parts: [
  ...[0, 1, 2, 3].flatMap((t): Part[] => {
    const y = -0.5 * t * t, speed = 10 * t;
    return [
      { thing: "ball", at: [0, y], size: 0.42, tone: "gold", name: "stone" }, note(`${back ? 3 - t : t} s`, -0.95, t ? y - 0.05 : 0.08, undefined, "times"),
      ...(t ? [{ arrow: [[0.5, y], [0.5, y + (back ? 1 : -1) * 0.05 * speed]], tone: "orange", is: speed, name: "speeds" } as Part, note(`${back ? "" : "−"}${speed}`, back ? 1.15 : 1.3, y + (back ? 0.028 : -0.028) * speed, "orange", "speeds")] : [note("0", 0.55, 0.32, "orange", "speeds")]),
    ];
  }),
  { arrow: [[2.5, -1.5], [2.5, -3]], tone: "purple", weight: "thick", label: "a", side: "right", name: "a" },
] });
// A wire with a current, and a charge that flies along above it. The field of the wire comes out of the board there when the current runs to the right.
const along = (way: 1 | -1): Of<"free"> => ({ kind: "free", shows: way > 0 ? "A current to the right, and a charge above it that flies to the right" : "The same with the current and the charge turned around", parts: [
  { line: [[-2.3, 0], [2.3, 0]], weight: "thick", name: "current" }, { arrow: [[-0.7 * way, -0.45], [0.7 * way, -0.45]], tone: "ink", label: "current", side: "below", name: "current" },
  ...([[-2.05, 0.75], [2.05, 0.75], [-2.05, 2.9], [0, 2.9], [2.05, 2.9]] as Place[]).map((dot): Part => ({ dot, sign: way > 0 ? "out" : "into", tone: "blue", size: 0.8, name: "field" })),
  { arrow: [[0, 1.65], [0, 0.45]], tone: "purple", label: "push", side: way > 0 ? "right" : "left", name: "push" }, { arrow: [[0, 1.65], [1.45 * way, 1.65]], tone: "orange", name: "motion" }, note("motion", 1.2 * way, 2.2, "orange"), { dot: [0, 1.65], sign: "+", size: 1.1, name: "charge" },
] });
// Atoms, spread evenly but not in rows.
const spread = (count: number, x: number, y: number, wide: number, high: number) =>
  Array.from({ length: count }, (_, i): Place => [x + wide * ((0.3 + i * 0.618) % 1), y + (high * (i + 0.5 + 0.4 * Math.sin(5 * i))) / count]);
const atoms = (places: Place[], tone: Tone, name: string, size = 0.9): Part[] => places.map((dot) => ({ dot, tone, size, name }));
const box = (wide: number, high: number): Part => ({ line: [[0, 0], [wide, 0], [wide, high], [0, high]], closed: true, weight: "thick", name: "box" });
// Molecules as wide as 2 units. The next one stands 9.5 units away, straight on the way of the one that is hit right. A hit is at the angle whose sine is the offset over 2.
const way = (offset: number, far: number): Place => [far * Math.sqrt(1 - (offset / 2) ** 2), (far * offset) / 2];
const dotted = (a: Place, b: Place): Part => ({ line: [a, b], dash: true, tone: "quiet" });
const flying = (x: number, y: number, degrees: number, long: number, tone: Tone, name: string): Part[] => [
  { arrow: [[x, y], [x + long * Math.cos((degrees * Math.PI) / 180), y + long * Math.sin((degrees * Math.PI) / 180)]], weight: "thin", tone, name }, { dot: [x, y], tone, size: 1.3, name },
];
const round = (degrees: number, r: number): Place => [2.2 + r * Math.cos((degrees * Math.PI) / 180), r * Math.sin((degrees * Math.PI) / 180)];
// Balls in a row, with letters on them. An empty letter is a free place.
const balls = (letters: string[], x: number, y: number, name: string): Part[] => letters.map((letter, i): Part => (
  letter ? { circle: [x + 0.95 * i, y], r: 0.4, fill: true, tone: letter === "B" ? "blue" : "orange", label: letter, name } : { circle: [x + 0.95 * i, y], r: 0.4, tone: "quiet", weight: "thin", name }));
// The top of a wheel with teeth of 20 degrees. With `turn` 0 the catch, straight above the middle, is at the foot of a steep wall. The slopes of the teeth rise to the left, so the wheel can turn to the right.
const TOOTH = 20, [LOW, HIGH] = [4.2, 5];
const spot = (degrees: number, r: number, x = 0): Place => [x + r * Math.sin((degrees * Math.PI) / 180), r * Math.cos((degrees * Math.PI) / 180)];
const teeth = (turn: number, half: number, x = 0): Part[] => {
  const height = (at: number) => { const part = (((at - turn) / TOOTH) % 1 + 1) % 1; return LOW + (HIGH - LOW) * (1 - part); };
  const walls = [-3, -2, -1, 0, 1, 2, 3].map((n) => turn + n * TOOTH).filter((at) => Math.abs(at) < half);
  const rim = [...Array.from({ length: 2 * half + 1 }, (_, i) => i - half).filter((at) => walls.every((wall) => Math.abs(at - wall) > 0.01)).map((at) => ({ at, points: [spot(at, height(at), x)] })), ...walls.map((at) => ({ at, points: [spot(at, LOW, x), spot(at, HIGH, x)] }))].sort((a, b) => a.at - b.at).flatMap(({ points }) => points);
  const under = Array.from({ length: 2 * half + 1 }, (_, i) => spot(half - i, 3.1, x));
  return [{ line: [...rim, ...under], closed: true, fill: true, tone: "blue", weight: "none", name: "teeth" }, { line: rim, tone: "blue", weight: "thick", name: "teeth" }];
};
const spotHeight = (turn: number) => LOW + ((HIGH - LOW) * (((turn % TOOTH) + TOOTH) % TOOTH)) / TOOTH;
// The catch, hinged on the left, with its tip at the height `tip` and a spring that presses on it.
const catcher = (tip: number, x = 0, name = "catch"): Part[] => [
  { ground: [[x + 0.1, 6.95], [x - 1.5, 6.95]], name }, { spring: [[x - 0.7, tip + 0.35 + (5.95 - tip) * 0.18], [x - 0.7, 6.95]], turns: 4, name }, { line: [[x - 2, 5.95], [x, tip + 0.07]], weight: "thick", tone: "gold", name }, { dot: [x - 2, 5.95], name },
];

// The ratchet between its two boxes, with the energy of one step. With `back` the load sinks, and every arrow is turned around.
const flow = (back: boolean): Of<"free"> => {
  const arrow = (a: Place, b: Place, tone: Tone, name: string, label?: string): Part => ({ arrow: back ? [b, a] : [a, b], tone, weight: "thick", name, ...(label ? { label, side: "left" } : {}) });
  return { kind: "free", shows: back ? "The energy of one step back" : "The energy of one step", alt: back
    ? "The same picture with every arrow turned around. A blue arrow, epsilon, goes up from the cold catch at T₂ into the ratchet. A purple arrow, w, comes in from the load, which sinks. An orange arrow, epsilon plus w, goes up from the ratchet to the hot vanes at T₁."
    : "The ratchet as a gold circle between the hot vanes at T₁ above and the cold catch at T₂ below. An orange arrow, epsilon plus w, comes down from the vanes into it. A purple arrow, w, goes out to the side, to the load. A blue arrow, epsilon, goes down to the catch. The arrow epsilon is three times as long as w, and epsilon plus w is as long as both together.", parts: [
    ...([[3.05, "orange", "hot vanes, T₁", "vanes"], [-3.05, "blue", "cold catch, T₂", "catch"]] as const).flatMap(([y, tone, text, name]): Part[] => [{ line: [[-2.4, y - 0.4], [2.4, y - 0.4], [2.4, y + 0.4], [-2.4, y + 0.4]], closed: true, fill: true, tone, weight: "none", name }, note(text, 0, y, undefined, name)]),
    { circle: [0, -0.3], r: 0.55, fill: true, tone: "gold", name: "ratchet" }, note("ratchet", -1.55, -0.3, "gold"), arrow([0, 2.65], [0, 0.25], "orange", "in", "ε + w"), arrow([0, -0.85], [0, -2.65], "blue", "lost", "ε"),
    arrow([0.55, -0.3], [1.15, -0.3], "purple", "work"), note(back ? "w, from the load" : "w, to the load", back ? 3.15 : 2.8, -0.3, "purple", "work"),
  ] };
};

export const LESSON = lesson("arrow-of-time", "The arrow of time", "Why does an egg break but never unbreak?", "Learn why time seems to have a direction, using coins, mixing gases and a tiny ratchet that cannot work, and see how the answer leads back to the beginning of the universe.", 99, [
  read("Run the film backward", "Film two balls colliding and play it backward. It looks perfectly fine. Film an egg falling on the floor, play that backward, and everybody laughs. But the egg is only atoms, colliding like balls. If every collision may run backward, why not the egg?", "This lesson has two ways in. First we ask what the laws say about past and future. Then we try to cheat: we build a tiny machine that should turn the random jiggling of atoms into useful work. It fails, and the way it fails tells us where the direction of time does and does not come from."),
  read("The laws do not mind",
    "What does playing a film backward do to a motion? Every place stays the same, only the order is turned around. And every speed turns around: what went down now goes up.",
    "So here is a clean question to ask of a law. Take any motion that the law allows, and film it. Does the law allow the backward film too?",
    "Try it with Newton's law, force = mass × acceleration. The mass does not care how we play the film. But what about the acceleration? Let us look at it with a falling stone."),
  work("A stone, forward and backward", ["Count speed upward as plus. Gravity takes away about 10 m/s in every second. Film the stone for three seconds after you let it go.", { kind: "pair", names: ["Forward", "Backward"], left: film(false), right: film(true), alt: "Two films of a stone, each with its place after every second. Forward it falls: the four places lie farther and farther apart, and the arrows of its speed point down and grow, 0, −10, −20, −30 meters a second. Backward the same four places come in the opposite order, from the lowest to the highest. The arrows point up and shrink, 30, 20, 10, 0. In both films the arrow a of the acceleration points down and is equally long." }], [
    ["Forward: 0, −10, −20, −30 m/s", "These are the speeds after 0, 1, 2 and 3 seconds, the orange arrows. The minus means down.", point("left")],
    ["Backward: 30, 20, 10, 0 m/s", "The film now begins with the last picture, and every speed is turned around. What fell at 30 m/s now flies up at 30 m/s.", point("+right")],
    ["The change in each second is −10 again, so the acceleration points down both times", "From 30 to 20, from 20 to 10, from 10 to 0. Two things were turned around, the speeds and the order in time. For the acceleration one undoes the other: the purple arrow a is the same in both.", "Which way does the acceleration point in the backward film?", point("+left.a", "+right.a")],
    ["The force is the same too", "The pull of gravity depends on where the stone is, and at each place it is what it was."],
    ["So force = mass × acceleration holds in the backward film as well as in the forward one", "The force, the mass and the acceleration are the same in both."],
  ], "The backward film shows a stone that somebody threw up. Nobody would laugh at that. A ball thrown up slows down, stops and falls. Backward, it does exactly the same."),
  read("Which laws pass the test?",
    "Gravity passes this test and electric forces do too. Both depend on where things are, and not on which way they move.",
    "Magnetism needs a closer look. A magnetic force pushes a moving charge to the side. Turn the motion of the charge around, and the push turns around too. That would spoil the film. But the field is itself made by moving charges, by currents. If you remember that the currents making the field also run backward, the field turns around as well. Turned around twice, the push is what it was. So magnetism passes.",
    { kind: "pair", names: ["Forward", "Backward"], left: along(1), right: along(-1), alt: "Two pictures of a wire with a plus charge that flies along above it. Forward, the current runs to the right and the charge flies to the right. The field points out of the board, and the push on the charge points down to the wire. Backward, the current, the charge and the field are all turned around. The push still points down to the wire." },
    "On the board a charge flies along beside a wire. A ring with a dot means that the field points out at you, and a ring with a cross that it points away from you. The motion is turned around and the field is turned around, but the purple push is the same.",
    "A law like this is called reversible: whatever it allows, it allows backward."),
  read("Is friction an exception?",
    "Friction seems to fail. A sliding box always slows down, never speeds up. But friction is not a basic law. It is a short name for the box giving its motion to countless atoms in the floor. Each single atom obeys reversible laws.",
    "What would the backward film show? A box at rest on a warm floor. Then all the atoms under it happen to push the same way at the same moment. They give the box their motion and end up a little cooler, and the box starts to slide. No law forbids it. But who would arrange so many atoms for that?",
    "There is one real exception. Some short-lived particles, such as kaons and B mesons, change into each other and decay in ways that do tell forward from backward: one change goes a little more often than the same change run backward. They are made in collisions at high energy, and they are gone within a tiny part of a second. Nothing in an egg depends on them, so they cannot be the reason it stays broken."),
  ask("Here are three films, each run backward. In which one would you notice?", 2, [["A planet going around a star", "It would go around the other way, and planets do that just as well. Gravity does not mind."], ["A perfectly springy ball flying back and forth between two walls", "Every bounce runs backward just as it runs forward. Nothing gives it away."], ["A ball rolling to a stop in the grass", "Right. A ball that starts to roll by itself, faster and faster, looks wrong. Its motion had gone to a whole crowd of atoms in the grass, and they never all give it back together."]]),
  play("Order by accident", "So what is it about a crowd? Flip coins again, but now think of each head as an atom in the left half of a box. Every atom is as likely to be left as right. With 100 coins the typical miss is 5, as we saw in the lesson on chance: ½ of √100. How often do you see fewer than 30 heads, or more than 70?", "coins", "Practically never. Nothing forbids it. There are simply vastly more ways to be mixed than to be sorted."),
  number("Four atoms bounce about in a box. The chance that all are in the left half is ½ × ½ × ½ × ½. What percent is that?", 6.25, "%", "1 in 16.", "1/16 = 6.25 percent. So with four atoms you would see it often. With 100 atoms you would wait longer than the age of the universe."),
  read("Two gases, one box",
    "Fill the left half of a box with helium and the right half with neon, with a wall between them. To keep track, paint every helium atom red in your mind and every neon atom blue. (Our board has no red chalk, so there it is orange.) Pull out the wall. The atoms wander, bump and wander on. After a while there is an even purple everywhere, as in the second picture. You can wait for years and it will not sort itself out again.",
    { kind: "pair", names: ["With the wall", "A while later"], alt: "Two pictures of a box with 14 atoms of helium and 14 atoms of neon. With the wall in the middle, all the helium is on the left and all the neon on the right. A while later, without the wall, both are mixed evenly over the whole box.",
      left: { kind: "free", shows: "The two gases with a wall between them", parts: [...atoms(spread(14, 0.25, 0.2, 2.5, 3.6), "orange", "helium"), ...atoms(spread(14, 3.25, 0.2, 2.5, 3.6), "blue", "neon"), box(6, 4), { line: [[3, 0], [3, 4]], weight: "thick", name: "wall" }, note("helium", 1.5, -0.5, "orange"), note("neon", 4.5, -0.5, "blue")] },
      right: { kind: "free", shows: "The two gases, mixed", parts: [...spread(28, 0.3, 0.2, 5.3, 3.5).flatMap((place, i) => atoms([place], i % 2 ? "blue" : "orange", "both")), box(6, 4)] } },
    "Yet look at any one collision. Two atoms come in, two go out. Play that backward and nobody could object. The purple came about through nothing but such collisions.",
    "So no law prefers purple. What does? After many bumps every arrangement of the atoms is as likely as every other one: each atom may be here or there, whatever the others do. The one neat arrangement is no rarer than any single mixed one. But there are so many more of the mixed ones."),
  read("How rare is the neat one?",
    "Now count. Take only 100 atoms. For all of them to be in the left half, the chance is ½ multiplied by itself 100 times. Ten halves already make 1 in about 1,000. A hundred make 1 in about 10³⁰, a 1 followed by 30 zeros.",
    "Say the gas reshuffles itself 1,000 times a second, which is about right for a box half a meter wide. Then you would wait about 3 billion times the age of the universe. And a real thimble of gas holds not 100 atoms but some 10¹⁹. Every single one of them halves the chance again.",
    "“Never” is a fair word for it. But it is a matter of numbers, not a ban."),
  work("Going deeper: how long would you wait?", ["Where do the 3 billion ages of the universe come from? The chance is ½ multiplied by itself 100 times."], [
    ["Ten halves: 1 in 1,024, or about 1 in 10³", "Ten factors of 2 make 1,024."],
    ["A hundred halves: 1 in 1.27 × 10³⁰", "That is ten such groups, and each brings three zeros and a little more."],
    ["1.27 × 10³⁰ ÷ 10³ = 1.27 × 10²⁷ seconds", "An atom flies some 500 meters in a second, so in a thousandth of a second it crosses a box half a meter wide. That gives 1,000 new tries each second. This is how long you wait, on average, until it happens once."],
    ["1.27 × 10²⁷ ÷ 4.4 × 10¹⁷ = 2.9 × 10⁹", "The universe is 13.8 billion years old, and that is 4.4 × 10¹⁷ seconds. So you would wait about 3 billion times its age.", "How many ages of the universe is that?"],
  ]),
  graph("Which way does the film run?", "All the atoms start in the left half. Then again and again one atom, picked at random, hops to the other half. Start with 4 atoms, then raise the number. At each number, switch the film to run backward.", "hopping", "With 4 atoms the line jumps about and even comes back to the top. If you did not know, you could not say which way the film runs. With 400 atoms it slides smoothly down to the middle line and stays near it. Now the direction is plain. But every hop followed the same rule. The direction came with the crowd, and with the special start."),
  read("What if you turned every atom around?",
    "Milk has mixed into coffee. Suppose that at one instant you could turn the speed of every molecule exactly around. Suppose too that nothing outside disturbs the cup. Then each collision would run backward, one after the other, the last one first. The molecules would go back along the ways they came. And the milk would gather itself into a drop and leap out of the cup.",
    "The laws demand it. Josef Loschmidt raised this against Ludwig Boltzmann in the 1870s: how can laws that run both ways ever prove that things only mix?",
    "They cannot, by themselves. There are motions of the molecules that lead to unmixing. But they are a fantastically small share of all the motions that look like milky coffee. You can see it from the count: each of these motions is a mixing run backward, so there are just as many of them as there were ways to be a neat drop in the cup. And those are very few beside all the ways to be mixed. If you take the coffee as it comes, you will not hit one of them."),
  read("Could you make one?",
    "To make one, you would have to aim every molecule perfectly. Why so perfectly? Molecules are round. If one is hit a hair off to the side, it leaves at a slightly wrong angle.",
    { kind: "free", shows: "A molecule that is hit right, and one that is hit a hair off", rough: "The error is drawn much too large, and the way much too short.", alt: "A molecule flies in from the left and hits a round one. Hit right, that one leaves along the blue line and meets the next molecule. Hit a hair off to the side, it leaves along the orange line, at a slightly smaller angle. The two lines drift apart, and on the orange one it flies past the next molecule.", parts: [
      { circle: [0, 0], r: 1, fill: true, tone: "gold", name: "hit" }, { circle: [-5.4, -0.675], r: 1, fill: true, tone: "gold", name: "first" }, { circle: way(0.9, 9.5), r: 1, fill: true, tone: "gold", name: "next" }, note("the next one", way(0.9, 9.5)[0] - 0.6, way(0.9, 9.5)[1] + 1.6, undefined, "next"),
      { arrow: [[-5.4, -0.9], [-Math.sqrt(4 - 0.81), -0.9]], tone: "blue", name: "right" }, { arrow: [[-5.4, -0.45], [-Math.sqrt(4 - 0.2025), -0.45]], tone: "orange", name: "off" },
      { arrow: [[0, 0], way(0.9, 7.5)], tone: "blue", name: "right" }, { circle: way(0.9, 7.5), r: 1, dash: true, tone: "blue", name: "right" }, { arrow: [[0, 0], way(0.45, 13)], tone: "orange", name: "off" }, { circle: way(0.45, 9.23), r: 1, dash: true, tone: "orange", name: "off" },
      note("hit right", 1.6, 2.5, "blue", "right"), note("a hair off", 4, -0.5, "orange", "off"),
    ] },
    "Then it flies a long way before it hits another, in ordinary air about 200 times its own width. On that way the small error grows large: the orange way leaves the blue one farther and farther, and misses the next molecule. (The dotted rings are the molecule that was hit, a moment later.) So at each hit the error is some hundred times what it was at the hit before.",
    "Get a few of the molecules wrong, and after a few collisions the error has spread to all. The way back is lost."),
  work("Going deeper: how soon is the way back lost?", ["Follow one molecule of the air. Let it start with an absurdly small error, a millionth of a millionth of its own width."], [
    ["The error at the start: 10⁻¹² of the width", "A millionth is 10⁻⁶, and 10⁻⁶ × 10⁻⁶ is 10⁻¹²."],
    ["After one hit: 10⁻¹⁰ of the width", "Each hit makes it about a hundred times larger."],
    ["After six hits: 100⁶ = 10¹² times larger", "Six times two zeros are twelve. So now the error is as large as the molecule itself.", "After how many hits is the error as large as the molecule?"],
    ["Now it misses the one it should have hit", "So that one flies on where it should have been turned, and soon it misses others."],
  ], "In air six hits take about a billionth of a second."),
  work("An echo of order", ["In special cases it can be done. We need things that do not disturb each other, and a trick to turn their order around. Picture two runners first. The fast one runs 5 meters each second, the slow one 4.", { kind: "free", shows: "Two runners on a road", alt: "Two pictures of the same road, one below the other. Above, in the first 10 seconds, the fast runner goes from 0 to 50 m and the slow one from 0 to 40 m. Then they are swapped. Below, in the next 10 seconds, the fast one goes from 40 m to 90 m and the slow one from 50 m to 90 m. They arrive at the same place at the same moment.", parts: [
      { line: [[0, 15], [0, -1]], weight: "thin", name: "start" }, note("start", 1.5, 20), { line: [[90, -28], [90, -51]], weight: "thin", name: "second" }, note("90 m", 86, -23, undefined, "second"),
      { arrow: [[0, 10], [50, 10]], tone: "orange", weight: "thick", label: "fast, 50 m", side: "above", name: "first" }, { arrow: [[0, 4], [40, 4]], tone: "blue", weight: "thick", label: "slow, 40 m", side: "below", name: "first" },
      { arrow: [[50, 7], [40, -42]], tone: "orange", weight: "thin", dash: true, name: "swap" }, { arrow: [[40, 1], [50, -30]], tone: "blue", weight: "thin", dash: true, name: "swap" }, note("swap", 55, -15, undefined, "swap"), note("40 m", 31, -46, "orange", "swap"), note("50 m", 57.5, -28.5, "blue", "swap"), { dot: [40, -46], tone: "orange", size: 1.3, name: "swap" }, { dot: [50, -34], tone: "blue", size: 1.3, name: "swap" },
      { arrow: [[40, -46], [90, -46]], tone: "orange", weight: "thick", label: "50 m more", side: "below", name: "second" }, { arrow: [[50, -34], [90, -34]], tone: "blue", weight: "thick", label: "40 m more", side: "below", name: "second" },
    ] }], [
    ["After 10 seconds they are at 50 m and 40 m", "They started side by side. Now the fast one is 10 m ahead.", point("first", "start")],
    ["At a signal, swap them: the fast one to 40 m, the slow one to 50 m", "The fast one is put as far behind as it was ahead. Both go on running as before.", point("+swap")],
    ["After another 10 seconds both are at 90 m", "The fast one runs 50 m more, and 40 + 50 is 90. The slow one runs 40 m more, and 50 + 40 is 90.", "When are they side by side again?", point("+second")],
    ["It is the same for any speeds", "A greater difference makes a greater lead, and it also makes it up faster. So a hundred runners, long scattered along the road, are all level at the same moment, if their order is turned around in the same way."],
  ], "The nuclei of some atoms are little magnets that spin like tops at slightly different rates, and soon point every which way. In 1950 Erwin Hahn found that a second radio pulse can turn them so that the slow ones are now ahead. A moment later many of them are in step again. The order had never been lost. It was hidden, in who is fast and who is slow."),
  ask("The mixing of milk and coffee goes only one way. Why?", 0, [["Nearly all the ways the molecules can move lead to mixing or to staying mixed", "Right. The ways that lead to unmixing exist, but they are so rare that you never meet one by chance."], ["When molecules collide, the laws forbid the backward motion", "Each collision may run either way. No law picks a side there."], ["Coffee pulls on milk more strongly than milk does on itself", "You can mix two gases that do not pull on each other at all, and they mix just as surely."]]),
  read("Order, counted",
    "So let us say what order means, with a number. Without a microscope, all you know of a box of gas is its size, its color, its temperature. Call that your view of it. A huge number of different arrangements of the atoms would give you that very same view. An arrangement says for each atom where it is and how it moves.",
    "Count them, and call the count W. The view “red on the left, blue on the right” has few arrangements behind it. The view “purple” has vastly more. Less order means a larger W. It has nothing to do with looking neat. It is only a count.",
    "(How can you count places? Cut the box in your mind into tiny cells, all of one size, and count those. With smaller cells you count more. But we shall mostly compare two counts, and then the size of the cell drops out.)"),
  work("Why a logarithm?", ["Disorder grows, and so does the entropy of the last two lessons. Could W be the same thing? There is one obstacle. Entropies add: two boxes have the entropy of one plus that of the other. Do the ways add too? Try it with small things, a die and a coin.", { kind: "free", shows: "A table of all the ways of a die and a coin", alt: "A table. The six ways of a die, 1 to 6, stand along its top, and the two ways of a coin, heads and tails, at its side. Each of the 12 places in the table is one way of both together. Below it a line of length 1.79 for the die and a line of length 0.69 for the coin lie end to end. Together they are as long as one line of 2.48.", parts: [
      ...[1, 2, 3, 4, 5, 6].map((n): Part => ({ thing: "block", at: [n - 0.5, 1.75], size: 0.68, tone: "blue", label: String(n), side: "in", name: "die" })), note("heads", -0.95, 1.05, "orange", "coin"), note("tails", -0.95, 0.3, "orange", "coin"),
      ...[0.3, 1.05].flatMap((y) => atoms([1, 2, 3, 4, 5, 6].map((n): Place => [n - 0.5, y]), "purple", "pairs", 1.5)),
      { line: [[0, -1.1], [1.79 * 2.4, -1.1]], tone: "blue", weight: "thick", name: "logs" }, note("ln 6 = 1.79", 1.9, -0.72, "blue", "logs"), { line: [[1.79 * 2.4 + 0.05, -1.1], [2.48 * 2.4, -1.1]], tone: "orange", weight: "thick", name: "logs" }, note("ln 2 = 0.69", 5.2, -0.72, "orange", "logs"),
      { line: [[0, -1.5], [2.48 * 2.4, -1.5]], tone: "purple", weight: "thick", label: "ln 12 = 2.48", side: "below", name: "sum" },
    ] }], [
    ["A die can lie in 6 ways, a coin in 2 ways", "So these are their two counts W.", point("die", "coin")],
    ["Together: 6 × 2 = 12 ways", "Each way of one goes with every way of the other. A one with heads, a one with tails, a two with heads, and so on.", point("+pairs")],
    ["ln 6 = 1.79 and ln 2 = 0.69", "The sign ln is the natural logarithm: the power you must raise 2.718 to, to get the number. 2.718 to the power 1.79 is 6.", "The ways multiply, but we want to add. What turns one into the other?", point("+logs")],
    ["ln 12 = 2.48 = 1.79 + 0.69", "When you multiply, the powers add. So a logarithm turns multiplying into adding. The two short lines on the board, end to end, are as long as the third.", point("logs", "+sum")],
  ], "So the logarithm of W adds up as an entropy should."),
  read("Boltzmann's formula",
    "Boltzmann found that this is the entropy from the last two lessons:",
    "S = k ln W",
    "S is the entropy and k is Boltzmann's constant. Why the k? The logarithm is a plain number, and entropy is measured in joules per kelvin. The k turns the one into the other.",
    "It is a strong claim. There entropy was heat divided by temperature, and nobody counted anything. So let us check it."),
  work("Check it: twice the room", ["Let a gas of N molecules have twice as much room, at the same temperature. By how much does k ln W grow?"], [
    ["Give one molecule twice the room and it has twice as many places to be", "So W doubles. (How small the cells are makes no difference to that.)"],
    ["For N molecules W grows by a factor 2 × 2 × 2 and so on, N times", "Each molecule has its own two halves, whatever the others do."],
    ["ln (2 × 2 × 2 …) = ln 2 + ln 2 + ln 2 … = N ln 2", "The logarithm turns the product into a sum of N equal pieces."],
    ["The entropy grows by N k ln 2", "Times k."],
    ["Two lessons ago we found N k ln 2 for the gas that rushed into an empty box", "There we led it slowly to the same end with a piston, and added up heat divided by temperature. We found exactly this, with pistons and heat and no atoms at all.", "Have you seen this before?"],
  ], "So two roads meet: counting ways, and measuring heat. The mixing of red and blue is the same thing twice: each gas got twice the room. So each gains N k ln 2, if there are N atoms of each. (Warming a gas gives more ways too, for the atoms then have more speeds to choose from. The next step checks that as well.)"),
  work("Going deeper: the ways to move", ["Two lessons ago a gas of single atoms had S = N k (ln V + 3/2 ln T) + constant. The ln V is about places. Where are the ways behind the T?"], [
    ["An arrangement also says how each atom moves", "So we must count speeds as well as places."],
    ["Four times as hot: the bell of speeds is twice as wide", "In the lesson on atoms in crowds, its width was √(k T/m). The root of 4 is 2."],
    ["Each atom has 2 × 2 × 2 = 8 times as many ways to move", "Twice as many speeds in each of the three directions. So the count says that S grows by N k ln 8."],
    ["3/2 ln 4 = ln 8", "4 to the power 3/2 is the root of 4, three times: 2 × 2 × 2. So the formula says N k ln 8 too.", "What does the old formula say about four times the temperature?"],
  ], "The count and the heat agree once more. And the constant that engines could not give? It depends on the size of the cells. Quantum mechanics says how large they must be, and that fixes it."),
  ask("The atoms in one box can be arranged in 1,000 ways, those in another box in 100 ways. Put the two boxes side by side. What happens to the ways and to the entropies?", 1, [["Both add", "Take one way of the second box. It goes with each of the 1,000 ways of the first. So does the next one, and the next, 100 times over."], ["The ways multiply and the entropies add", "Right. There are 100,000 ways, and ln 1,000 + ln 100 is ln 100,000. That is why entropy has to be a logarithm."], ["Both multiply", "The ways do. But two equal boxes have twice the entropy of one, just as they have twice the energy."]]),
  work("Count one through", ["Counting ways is easier than it looks. Take four places in a row, and put 2 red and 2 blue balls in them. How many patterns are there? We need to choose only the places for the red ones. The blue ones fill what is left.", { kind: "free", shows: "Two red and two blue balls in four places", alt: "Above, four empty places in a row. Below them two rows in which the red balls carry the numbers 1 and 2, for the order in which they came: 1 and then 2, or 2 and then 1. Both give the same pattern. At the bottom all six patterns: RRBB, RBRB, RBBR, BRRB, BRBR, BBRR.", parts: [
      ...balls(["", "", "", ""], 2.6, 5.1, "places"), ...balls(["1", "2", "", ""], 0, 3.85, "twice"), ...balls(["2", "1", "", ""], 5.2, 3.85, "twice"), note("same", 4.02, 3.85, undefined, "twice"),
      ...balls(["R", "R", "B", "B"], 0, 2.3, "all, neat"), ...["RBRB", "RBBR", "BRRB", "BRBR", "BBRR"].flatMap((row, i) => balls([...row], (i + 1) % 2 ? 5.2 : 0, 2.3 - 1.05 * Math.floor((i + 1) / 2), "all")),
    ] }], [
    ["The first red ball can go to any of 4 places, the second to one of the 3 still free: 4 × 3 = 12", "Each choice for the first goes with every choice for the second.", point("places")],
    ["We counted every pattern twice", "Place 1 and then place 2 gives the same pattern as place 2 and then place 1. The two red balls look alike. (Here the numbers say which one came first.)", point("+twice")],
    ["12 ÷ 2 = 6", "Write R for red and B for blue: RRBB, RBRB, RBBR, BRRB, BRBR, BBRR.", "How many patterns are there really?", point("+all")],
    ["Only one of the six has both red balls on the left", "That is RRBB. If the balls keep hopping, you find the neat pattern 1 time in 6.", point("neat")],
    ["3 red and 3 blue balls in six places: 6 × 5 × 4 ÷ 6 = 20", "There are three choices in a row, for the three red balls. And now we count each pattern 3 × 2 × 1 = 6 times over, since three places can be picked in 6 different orders."],
  ], "Two more balls, and the neat pattern has gone from 1 in 6 to 1 in 20. Now try a longer row."),
  number("Eight places stand in a row. You put 4 red and 4 blue balls in them. How many different patterns can you make? (Only one of them has all the red ones on the left.)", 70, "patterns", "Choose the 4 places for the red balls: 8 × 7 × 6 × 5, divided by 4 × 3 × 2 × 1, because the order in which you choose does not matter.", "1,680 ÷ 24 = 70. If the balls keep hopping, you find the neat pattern 1 time in 70. With 50 of each color it is 1 time in about 10²⁹.", 0.005),
  read("A machine for lucky moments",
    "Could you catch the lucky moments? Here is a machine for it. A thin axle runs from one box to another. In the first box it carries small vanes, like a paddle wheel, and gas molecules strike them from all sides. So the axle jiggles, now one way, now the other.",
    "In the second box sits a ratchet: a wheel with slanted teeth, and a springy catch that rests on them. (Engineers call the catch a pawl.) You know the sound of one. It is the quick clicking of a bicycle that rolls while you do not pedal. The teeth are like those of a saw, with a gentle slope on one side and a steep wall on the other.",
    { kind: "pair", names: ["Forward", "Backward"], alt: "Two close views of the top of a wheel with slanted teeth, and of the catch that a spring presses on them. Each tooth has a gentle slope on its left and a steep wall that faces left. Forward the wheel turns to the right, and a slope slides under the catch and lifts it. Backward the wheel would turn to the left, but a steep wall runs straight into the tip of the catch.",
      left: { kind: "free", shows: "The wheel turns forward", parts: [...teeth(12, 36), ...catcher(spotHeight(12)), { arc: [0, 0], r: 3.6, from: 112, to: 68, tip: true, tone: "orange", weight: "normal", name: "turns" }, { arrow: [[0.55, 5.2], [0.55, 6]], tone: "orange", label: "up", side: "right", name: "lifted" }] },
      right: { kind: "free", shows: "The wheel tries to turn backward", parts: [...teeth(0, 36), ...catcher(LOW), { arc: [0, 0], r: 3.6, from: 68, to: 112, tip: true, tone: "orange", weight: "normal", name: "turns" }, note("blocked", 1.3, 5.75, "orange")] } },
    "Forward, a tooth slides under the catch: the slope lifts it, and behind the tip it snaps down. Backward, the catch blocks it, for now the steep wall runs into it. (You will see it move in a moment.)"),
  read("Work for nothing?",
    "So the jiggles forward count and the jiggles backward do not. The wheel should creep forward and could lift a speck of dust on a thread.",
    "That would be work made from the heat of a gas, all at one temperature. Carnot's argument says that no machine can do this: the share of the heat that becomes work is 1 − T₂/T₁, and with two equal temperatures that is 1 − 1, or nothing. Then what is wrong with this one?"),
  read("What the catch must do",
    "Look at the catch. When a tooth has passed, it snaps down. If it were perfectly springy, it would bounce up again, and go on bouncing. While it is up, the wheel can turn back.",
    "So a real catch must come to rest, which means that the energy of the snap must go into heat. In a bicycle that is the little click, and in the end it warms the wheel and the air.",
    "A ratchet works one way only because it gives energy away to a crowd of atoms. That is the same story as the egg."),
  { kind: "try", title: "Cheating with a ratchet", body: ["Here is the machine, much enlarged. Both boxes are at the same temperature. The speck of dust hangs on a thread that winds up when the wheel steps forward. Let it run for a while, then skip ahead by 1,000 tries, a few times over. Does the wheel get anywhere? (Leave the temperatures alone for now. In a few steps we cool the catch, and then you can come back here and try that too.)"],
    demo: { widget: "ratchet" },
    saw: "It steps forward, but it steps back about as often. After 1,000 tries it may be a dozen steps ahead or a dozen behind, and the next 1,000 may undo that. Watch a step back: the catch hops up by itself, and the wheel slips under it. The next step explains why this happens just as often as a step forward." },
  read("The catch has a life of its own",
    "Heat jiggles everything, and the catch too. Let ε (epsilon) be the energy needed to lift it over a tooth. Boltzmann's law says how rare it is for heat to give that much. The chance of finding it on the catch at any moment is about e^(−ε/(k T)), where T is its temperature. That is a small number, but not zero.",
    "When it happens, the catch is up and the wheel is free, as in the first picture.",
    { kind: "free", shows: "A step back, in three pictures", alt: "Three close views of the catch and the teeth, one after the other. One: the catch has hopped up by itself, higher than the tip of the tooth. The tip, marked by an orange dot, is still under the end of the catch. Two: the wheel has turned back a little, to the left, and the tip has slipped past under the catch. Three: the catch is down again. It presses on the slope of the tooth, and that pushes the wheel farther to the left.", parts: [
      ...([[0, 5.5, "one"], [-6, 5.5, "two"], [-13, spotHeight(-13), "three"]] as const).flatMap(([turn, tip, name], i): Part[] => {
        const x = 4.7 * i;
        return [...teeth(turn, 25, x), ...catcher(tip, x), { dot: spot(turn, HIGH, x), tone: "orange", size: 1.1, name: "tip" }, note(String(i + 1), x, 2.45, undefined, name),
          ...(i ? [{ arc: [x, 0], r: 3.6, from: 75, to: 108, tip: true, tone: "orange", weight: "normal", name: "turns" } as Part] : [{ arrow: [[x + 0.6, 5.2], [x + 0.6, 6.2]], tone: "orange", name: "up" } as Part])];
      }),
    ] },
    "The next jiggle can turn it back a little, so that the tip of the tooth (the orange dot) slips away under the catch. That is the second picture. Then the catch comes down on the slope of the tooth, the spring presses, and the wheel is pushed back one step: the catch slides down the slope to the foot of the next wall. That is the third.",
    "So the wheel can go back after all. The question is only how often."),
  work("Forward or back: which is more often?", ["The vanes and the catch are at the same temperature T, and nothing hangs on the thread. Let us count the steps in many tries, one for each jiggle of the axle."], [
    ["Back: the catch must get ε, chance e^(−ε/(k T))", "It has to hop up by itself. After that the slope and the spring do the rest."],
    ["Say ε is 5 kT: e⁻⁵ is about 1 in 150", "Five factors of 2.718 make 148. So out of 15,000 tries about 100 end with a step back."],
    ["Forward: the vanes must get ε as well", "To go on by one tooth, the wheel must lift the catch over the tip. The molecules at the vanes have to give the same energy ε, to lift the catch."],
    ["The chance is e^(−ε/(k T)), the same number", "The same energy at the same temperature. So out of 15,000 tries about 100 end with a step forward.", "So how large is the chance of a step forward?"],
    ["At one temperature, then, the steps forward and the steps back come equally often", "100 one way and 100 the other. The wheel jitters and goes nowhere."],
    ["A stiffer spring, with ε = 10 kT: 1 in 22,000, both ways", "We could have built it larger, or with a stiffer spring. That changes ε, but in both places."],
  ]),
  read("A rule for everything at one temperature",
    "This is a general rule. In anything that has settled to one temperature, every small process happens just as often as the same process run backward. If one of the two went more often, you could hook a thread to it and get work out of a single temperature. The second law forbids that.",
    "You have seen it before. In a closed jar as many molecules leave the water each second as come back. When X and Y join to XY and the balance is reached, as many pairs fall apart as are formed. An atom in a bath of light is lifted as often as it falls.",
    "Molecules never stop moving, yet nothing gets anywhere."),
  ask("Why can't the tiny ratchet do work out of heat that is all at one temperature?", 2, [["It is too small to build", "Size is not the point. Molecules in your cells are machines of this size, but they run on fuel."], ["The molecules strike the vanes from both sides, so the axle never moves", "They do strike both sides, but never quite evenly. The axle does jiggle, and that is what we hoped to use."], ["Its catch jiggles too, and slips backward just as often", "Right. Cool the catch and it does work. But then it is an ordinary engine with a hot and a cold side."]]),
  read("Now cool the catch",
    "Give the two boxes different temperatures: T₁ for the vanes and T₂ for the catch. Hang a load on the thread, so that each step forward takes the work w.",
    "A step forward now needs ε to lift the catch, and w to lift the load, and the vanes must supply both. A step back needs only ε, at the catch. For once the catch is up, the load pulls the wheel back by itself.",
    { kind: "free", shows: "The energy of the load and of the spring while the wheel turns by one tooth", alt: "A graph of the energy in the load and in the spring of the catch, while the wheel turns forward to the right. It climbs along a slope, up to the tip of the tooth. There it drops steeply, for the catch snaps down, but not to the old level. It stays higher by w, the work for the load. Forward, the climb is epsilon plus w. Backward, up the steep side, it is only epsilon.", parts: [
      { arrow: [[-1.7, -0.7], [9.2, -0.7]], weight: "thin", label: "the wheel turns forward", side: "below", name: "axes" }, { arrow: [[-1.7, -0.7], [-1.7, 5]], weight: "thin", name: "axes" }, note("energy", -0.5, 4.85, undefined, "axes"),
      { line: [[0, 0], [4.5, 4], [4.5, 1], [8.2, 1 + (4 * 3.7) / 4.5]], weight: "thick", name: "energy" }, dotted([-0.9, 0], [8.9, 0]), dotted([4.5, 1], [8.9, 1]), dotted([4.5, 4], [-0.9, 4]),
      { arrow: [[-0.7, 0], [-0.7, 4]], tone: "orange", weight: "thick", name: "forward" }, note("forward,\nε + w", 1, 2.9, "orange", "forward"), { arrow: [[4.95, 1], [4.95, 4]], tone: "blue", weight: "thick", name: "back" }, note("back, ε", 6.05, 4.15, "blue", "back"),
      { arrow: [[8.3, 0], [8.3, 1]], both: true, weight: "thin", tone: "purple", label: "w", side: "right", name: "w" }, { dot: [0, 0], size: 1.4, name: "energy" }, { dot: [4.5, 1], size: 1.4, name: "energy" },
    ] },
    "The board shows the energy in the load and in the spring of the catch, while the wheel climbs over one tooth. Forward it must climb the whole orange arrow. Afterward it rests higher by w, for the load has been lifted. So on the way back only the blue arrow is left:",
    "chance of a step forward: e^(−(ε + w)/(k T₁))",
    "chance of a step back: e^(−ε/(k T₂))",
    "See which temperature stands where. The energy for a step forward comes from the box with the vanes, so there we must put T₁. The energy for a step back comes from the box with the catch, and that is T₂."),
  work("The two chances in numbers", ["Let the vanes be at 600 K and the catch at 300 K. To keep the numbers short, count all energies in units of k × 300 K. Then kT is 2 at the vanes and 1 at the catch. Let ε be 3."], [
    ["Back: e^(−3/1) = 0.05", "The catch hops up in 50 of 1,000 tries."],
    ["Forward, with no load: e^(−3/2) = 0.22", "The hot vanes get the same energy more easily, in 220 of 1,000 tries. So the wheel runs forward."],
    ["Forward, with a load of w = 1: e^(−4/2) = 0.14", "Now they need 3 + 1 = 4 units. That is still 140 against 50. So the wheel lifts the load."],
    ["With w = 3: e^(−6/2) = e⁻³ = 0.05", "The two chances are equal, and the wheel stops. A heavier load would sink.", "How heavy can we make the load?"],
    ["Swap the temperatures: forward e^(−3/1) = 0.05, back e^(−3/2) = 0.22", "Now the vanes are at 300 K and the catch at 600 K, with no load. The catch hops up often, and its spring keeps pushing the slope back."],
  ], "If the catch is colder than the vanes, the wheel runs forward and lifts the load, as long as that is not too heavy. And if the catch is hotter, the ratchet runs backward, the way it was built not to go."),
  read("Why it needs a cold box",
    "It does not last by itself. Every snap leaves its heat in the box with the catch. Unless something keeps that box cold, it gets warmer, and the vanes take heat from the other box all the time. The two temperatures meet, and the wheel goes nowhere once more.",
    "So this is an engine like every other. It takes in heat at a hot place and must get rid of some of it at a cold one. The next picture lets you try all of that."),
  graph("Run the ratchet", "First keep both temperatures equal. Read off the graph at zero load. Then cool the catch. Then make it hotter than the vanes. (You can also watch it happen, without a load: go back to the moving machine, a few steps up, and cool its catch there.)", "ratchet", "At equal temperatures the line passes exactly through zero. A helping push (on the left) makes it run fast, a load makes it slip back only slowly. So it does behave like a ratchet when something pushes it. It just does not push itself. With a cold catch it lifts a load, up to a limit. With a hot catch it runs backward."),
  number("The vanes are at 400 K and the catch at 300 K. Lifting the catch takes ε = 6 units of energy. How much work w can the wheel do in each step, at most? At that load the two chances are equal: (6 + w)/400 = 6/300.", 2, "units", "6/300 = 0.02, so 6 + w = 400 × 0.02.", "6 + w = 8, so w = 2. With a heavier load it slips back more often than it steps forward."),
  work("It is Carnot again", ["Follow the energy in one step forward, with T₁ at the vanes and T₂ at the catch. How much of the heat becomes work?", flow(false)], [
    ["The hot vanes give ε + w", "That is what one step takes, and it comes from the heat of the hot box.", point("vanes", "in")],
    ["The load gets w, and the cold box gets ε", "The ε was needed to lift the catch. It is lost as the catch snaps down, and turns into heat there.", point("work", "lost", "catch")],
    ["So the share that becomes work is w/(ε + w)", "What we get, divided by what we put in. In our example, with ε = 6 and w = 2, that is 2/8, a quarter. And the best possible engine between 400 K and 300 K? 1 − 300/400, a quarter as well.", point("in", "work")],
    ["(ε + w)/T₁ = ε/T₂", "It is so for any numbers. When the two chances are equal, the exponents are equal: (ε + w)/(k T₁) = ε/(k T₂). The k drops out. In words: the heat divided by the temperature is the same on both sides. That is Carnot's rule.", "Is that an accident of these numbers?", point("in", "lost")],
    ["ε/(ε + w) = T₂/T₁", "Multiply both sides by T₂ and divide them by ε + w. This is the share that is lost.", point("in", "lost")],
    ["w/(ε + w) = 1 − T₂/T₁", "The share that becomes work is all the rest.", point("in", "work")],
  ], "Two lessons ago we got this from pistons and from the second law. Here we got it from jiggling atoms."),
  read("Near the balance it runs both ways",
    "A perfect engine can be turned around by a tiny change. Can this one? Near that balance a tiny change of load makes the machine run either way, as a perfect engine should.",
    "Make the load a little too heavy, and it sinks step by step. Each step back takes ε out of the cold box, for the catch hops up with the heat it finds there. When the wheel turns back, the ε of the spring and the w of the load both go over the axle to the vanes, and they leave ε + w in the hot box. So the falling load carries heat from cold to hot. It drives a refrigerator.",
    flow(true),
    "Compare the board with the last one: all three arrows have turned around. The two that go into the ratchet, ε and w, come out of it together as ε + w.",
    "So near to balance the wheel hardly moves at all, since it steps back nearly as often as forward. That is the price of being perfect.",
    "To be honest, this is an ideal. The axle joins the two boxes, and its own trembling carries some heat straight from hot to cold. So a real ratchet does worse than Carnot's limit. It never does better."),
  work("What makes it one way", ["At one temperature the wheel does nothing by itself. Then in what sense is it a ratchet at all? Pull on the thread, and see how it answers. Take the two chances with T the same in both."], [
    ["The steps back come with e^(−ε/(k T))", "The load plays no part in that."],
    ["The steps forward come with e^(−(ε + w)/(k T))", "They must lift the load as well."],
    ["e^(−(ε + w)/(k T)) = e^(−ε/(k T)) × e^(−w/(k T))", "When you multiply powers of e, the exponents add. So the chance forward is the same number as the chance back, times e^(−w/(k T))."],
    ["net steps forward for each try = e^(−ε/(k T)) × (e^(−w/(k T)) − 1)", "Take one from the other. The first factor is in both, so it can stand in front.", "How many steps forward are left over, if you take off the steps back?"],
  ], "The factor in front only says how fast everything goes. The bracket tells the story."),
  read("How many tries in a second?",
    "A “try” is one jiggle. How many there are in a second depends on how heavy and how springy the parts are. We need not know it. At one temperature the number must be the same for steps forward and back, or the wheel would turn by itself: with equal chances, the side with more tries would win. So the number of tries drops out whenever we compare the two."),
  work("What the bracket says", ["Back to the bracket, e^(−w/(k T)) − 1. Try it with loads of different weight, in units of kT. A load that pulls back has w above zero. A helping push makes w negative."], [
    ["No load, w = 0: 1 − 1 = 0", "The wheel does not move by itself. We knew that."],
    ["w = 1: 0.37 − 1 = −0.63", "It slips back."],
    ["w = 5: 0.007 − 1 = −0.993", "It slips hardly any faster. With a heavy load the bracket gets close to −1, and never beyond: the wheel slips back only as often as the catch jumps up by itself, and the load can do nothing about that.", "How fast does it slip with a load five times as heavy?"],
    ["w = −1: 2.7 − 1 = 1.7", "A helping push. It goes forward, and already faster than any load can pull it back."],
    ["w = −5: 148 − 1 = 147", "The bracket grows, faster and faster, up to the point where the push alone can lift the catch."],
  ], "That is the ratchet: 147 one way and less than 1 the other, for the same force. It does not push itself, but it answers a push."),
  read("A one-way street for electrons",
    "A diode lets electric current pass easily one way and hardly at all the other. It is a small piece of crystal, and its electrons step across a hill of energy, as our wheel steps over the catch. It follows the same formula closely, with the voltage in place of the load: a battery helps or hinders each electron by the energy charge times voltage. Turn your graph left for right and you have the curve printed on its data sheet.",
    "At room temperature a tenth of a volt gives an electron about 4 kT. So the bracket is e⁴ − 1, about 54, one way, and e⁻⁴ − 1, about −0.98, the other way.",
    "The electrons in any wire jiggle too. Could a diode turn that into a steady current? No. With no battery the voltage is zero, so the bracket is zero, and no current flows on average."),
  number("Everything is at one temperature. A load on the thread makes e^(−w/(k T)) = 1/5. The same force used as a helping push makes it 5. How many times faster does the wheel run with the push than it slips with the load?", 5, "times", "Work out the bracket, e^(−w/(k T)) − 1, for both cases.", "With the push it is 5 − 1 = 4. With the load it is 1/5 − 1 = −4/5. And 4 ÷ 4/5 = 5. Double the force and the ratio becomes 5 × 5 = 25. That is what a ratchet is: not a thing that moves by itself, but one that answers a push much more easily one way than the other."),
  read("A guard at the door",
    "James Clerk Maxwell imagined a tiny being at a small door in a wall, with gas of one temperature on both sides. It lets fast molecules through to the right and slow ones to the left, and so makes one side hot, for free. Then an ordinary engine could run between the two sides, and all its work would come out of one temperature.",
    { kind: "free", shows: "The guard at the door", alt: "A box with a wall in the middle and a small door in it. Fast molecules, orange with long arrows, are let through to the right. Slow ones, blue with short arrows, are let through to the left. By now most of the fast ones are on the right and most of the slow ones on the left.", parts: [
      { line: [[0, 0], [8.4, 0], [8.4, 4], [0, 4]], closed: true, weight: "thick", name: "box" }, { line: [[4.2, 0], [4.2, 1.35]], weight: "thick", name: "wall" }, { line: [[4.2, 2.65], [4.2, 4]], weight: "thick", name: "wall" }, { line: [[4.2, 2.65], [5.15, 3.4]], weight: "thick", tone: "purple", name: "door" }, note("door", 5.55, 3.65, "purple"),
      ...([[2.8, 2.15, 0], [0.7, 3.3, -30], [6.4, 3.2, 0], [7.95, 2.5, 180], [5.75, 2.65, -45], [7.9, 0.45, 110], [6.9, 0.9, 200]] as const).flatMap(([x, y, a]) => flying(x, y, a, 1.25, "orange", "fast")),
      ...([[5.2, 1.75, 180], [0.6, 0.6, 40], [1.7, 1, 110], [2.9, 0.6, 20], [3.6, 3.35, 200], [2.3, 3.4, 300], [0.5, 1.8, 80], [2.1, 2.2, 250], [7.1, 1.85, 230]] as const).flatMap(([x, y, a]) => flying(x, y, a, 0.5, "blue", "slow")),
      note("slow ones, left", 2.1, -0.55, "blue", "slow"), note("fast ones, right", 6.3, -0.55, "orange", "fast"),
    ] },
    "Could a simple device do the job? Take a trapdoor on a spring, which fast molecules push open from one side only. It fails as our catch does: every hit leaves it some energy, it warms up, and flaps. Then it lets molecules through both ways.",
    "A clever being that watches and remembers is harder to answer. It took almost a hundred years to find where the bill is hidden: not in the watching, but in the memory."),
  work("What forgetting costs", ["For each molecule the being must note one thing: yes or no, open or shut. But its memory is not endless. Sooner or later it must clear a place, so that it can write there again. In 1961 Rolf Landauer found that this has a price."], [
    ["Clearing takes the place from 2 ways to 1", "Before, it says yes or no. After, it is blank, whatever stood there."],
    ["The entropy of the memory falls by k ln 2", "S = k ln W, and W went from 2 to 1. And ln 1 is zero."],
    ["At least k ln 2 of entropy must go out into the room", "Something else has to gain what the memory loses.", "But the total entropy never goes down. What must happen?"],
    ["Clearing the memory must give off heat, at least k T ln 2 for each yes or no", "Entropy is heat divided by temperature. So the heat is T times k ln 2."],
    ["1.38 × 10⁻²³ × 300 × 0.693 = 2.9 × 10⁻²¹ J", "That is about 3 × 10⁻²¹ joules at room temperature, and in our time it has been measured."],
    ["One yes or no can at best win back k ln 2", "Say it tells you in which half a molecule is. That halves the places where it may be, and no more."],
  ], "So the being pays at least as much for forgetting as it wins by sorting. It is enough to spoil the trick."),
  read("Ratchets that do walk",
    "Your cells are full of little ratchets that do walk one way. They pull muscles and carry loads. How can they, in a body that is all at one temperature?",
    "They get by honestly: each step burns a bit of fuel. The fuel is a molecule that gives out energy when it is split, and splitting it is much more likely than putting it together again. That is what makes a step forward more likely than a step back. When the fuel is gone, they jiggle like our wheel."),
  read("Where does our order come from?",
    "The ratchet ran one way only while something outside kept its catch cold. It is so with everything that goes one way: it uses up order that was there before. The egg was orderly because a hen ate grain. The grain grew in sunlight. So follow it to the Sun.",
    "What does the Sun give us? You might say energy. But the Earth sends out as much energy as it gets, as heat rays into the dark sky. If it did not, it would get hotter and hotter. So energy is not what we gain.",
    "The difference is in the temperature. The energy comes from the Sun, at about 5,800 K, and it leaves for the cold sky at about 250 K. (Seen from outside, that is. Most of its heat rays set out from high up in the air, where it is colder than down here.)"),
  work("The same energy, more entropy", ["Follow one joule. Entropy is energy divided by temperature, if the energy comes as heat.", { kind: "free", shows: "One joule comes in and one joule goes out", rough: "A joule is really a huge number of lumps. Here you see one of them.", alt: "The Sun on the left and the Earth on the right. One large lump of light, gold, flies from the Sun to the Earth. From the Earth 23 small lumps, orange, fly out in all directions into the dark sky. Together they have as much area as the one large lump, for the energy is the same.", parts: [
      { thing: "sun", at: [-4.6, 0], size: 1.9, name: "Sun" }, { thing: "planet", at: [2.2, 0], size: 1.5, name: "Earth" }, { arrow: [[-3.1, 0], [0.3, 0]], tone: "gold", name: "in" }, { dot: [-1.7, 0], tone: "gold", size: 1.2 * Math.sqrt(23), name: "in" },
      ...Array.from({ length: 23 }, (_, i) => 180 + 25 + (i * 310) / 22).flatMap((a): Part[] => [{ arrow: [round(a, 1.15), round(a, 2.35)], weight: "thin", tone: "orange", name: "out" }, { dot: round(a, 1.6), tone: "orange", size: 1.2, name: "out" }]),
      note("1 J in", -1.7, 1.25, "gold", "in"), note("1 J out", -0.9, -2.1, "orange", "out"),
    ] }], [
    ["It comes in with 1 ÷ 5,800 = 0.00017 J/K", "This is the entropy that one joule of sunlight brings.", point("in", "Sun")],
    ["It leaves with 1 ÷ 250 = 0.0040 J/K", "The same joule, divided by a lower temperature.", point("out", "Earth")],
    ["5,800 ÷ 250 = 23", "So the same energy carries away about 23 times as much entropy as it brought. It is now spread over some 23 times as many lumps of light, each of them smaller, as on the board. That can be done in far more ways. (For light there is a factor 4/3 in front of energy over temperature, because light also presses. It is the same for both, so the 23 stays.)"],
    ["For each joule, 0.0040 − 0.00017 = 0.0038 J/K are free to use", "The total must not go down. But something here may get more orderly by that much, and the books still balance.", "What does that allow us to do here on Earth?"],
  ], "A plant that builds itself out of air and water makes order. It can, since the light it uses goes away as heat with far more entropy. Every plant, every storm and nearly every engine lives on that difference."),
  read("Why is there a hot Sun in a cold sky?",
    "It fell together from a thin cloud of gas, and the gas came from the early universe. That gas was hot and spread out very evenly. It sounds like perfect disorder, for a gas in a box ends up spread evenly. But not when gravity is at work.",
    "Gravity wants to pull things into lumps. Count the ways. When a cloud falls together, its atoms have less room, but they become fast. The lump glows, and its light, the orange arrows, goes out into the whole sky, where there is no end of places for it to be. All together that is far more ways than the thin cloud had.",
    { kind: "pair", names: ["Before: smooth", "After: lumps"], alt: "Two pictures of the same 42 atoms. Before, they are spread evenly, like a thin cloud. After, they have fallen together into three lumps, and light flies out from the lumps in all directions.",
      left: { kind: "free", shows: "A thin, even cloud", parts: [...atoms(spread(42, 0, 0, 5.6, 5), "ink", "atoms", 0.75)] },
      right: { kind: "free", shows: "Three lumps that shine", parts: ([[1.8, 3.5, 24], [4.6, 1.7, 11], [1.2, 0.7, 7]] as const).flatMap(([x, y, count]): Part[] => {
        const wide = 0.155 * Math.sqrt(count), rays = count > 20 ? 10 : count > 10 ? 7 : 5;
        return [...atoms(Array.from({ length: count }, (_, i): Place => [x + 0.155 * Math.sqrt(i + 0.5) * Math.cos(i * 2.39996), y + 0.155 * Math.sqrt(i + 0.5) * Math.sin(i * 2.39996)]), "ink", "atoms", 0.75), ...Array.from({ length: rays }, (_, i) => (2 * Math.PI * (i + 0.25)) / rays).map((a): Part => ({ arrow: [[x + (wide + 0.2) * Math.cos(a), y + (wide + 0.2) * Math.sin(a)], [x + (wide + 0.95) * Math.cos(a), y + (wide + 0.95) * Math.sin(a)]], weight: "thin", tone: "orange", name: "light" }))];
      }).concat(note("light", 4.5, 4.2, "orange")) } },
    "So for a thing as large as the universe, lumps are the purple and smooth is the neat pattern. Being still smooth, with all the falling yet to come, was a state of very high order."),
  work("Could it all be a lucky accident?", ["Boltzmann thought about one way out. Leave a gas alone for long enough and by accident it will do anything, even sort itself. Maybe the universe is old and mixed, and we live in a rare lucky patch? Test it."], [
    ["A small accident is far more likely than a large one", "Four atoms are all on the left 1 time in 16, five atoms 1 time in 32. Each atom more that has to join in halves the chance."],
    ["Shuffle a pack of cards and turn over the first four: 3, 4, 5, 6", "It can happen by luck. Suppose it does."],
    ["The fifth may be anything at all", "A 7 comes 1 time in 12, for there are four of them among the 48 cards that are left. It is no more likely than a 9. The accident reaches as far as you have looked, and no farther.", "What do you expect of the fifth?"],
    ["So if our order were an accident, it would reach no farther than it must", "An accident that makes one Sun and one Earth is rare beyond words. One that makes a whole sky full of stars is far, far rarer still. Each time we built a better telescope we should have found disorder."],
    ["Instead we find more stars, more galaxies, the same order in every direction", "It is as if card after card came out in a row. Then you no longer believe in luck. You think that this pack was never shuffled."],
  ]),
  read("Coins, kings and yesterday",
    "There are traces too. You find an old coin in a field, with the head of a king. You feel sure that there was such a king, and that the next coin with his name will show the same face. It does.",
    "Now suppose that order came by accident. For one coin only a few atoms must fall into place by luck. For a kingdom, with a king and a mint and ten thousand coins, vastly more must. So one coin without any king would be far more likely than a whole kingdom, and the next coin would show anything at all. We trust traces because the past was more orderly than the present.",
    "A memory is a trace as well. A footprint needs smooth sand first, and a note needs a blank page. Something orderly was there, and an event has left its mark in it. So traces always tell of the side of time where there was more order. That is also why you can remember yesterday but not tomorrow."),
  ask("If disorder grows, the past must have been more ordered. Why was it?", 1, [["The basic laws make things more orderly the further back you go", "The laws are the same in both directions. By themselves they do not prefer an orderly past."], ["Nobody knows. The universe began in a very orderly state", "Right. This is the honest answer. Growing disorder follows from the numbers, once you have such a start. The start itself is still a mystery."], ["It was a chance accident in an old, mixed universe", "Then a small patch of order would be far more likely than the huge one we see. Every new look at the sky speaks against it."]]),
], ["The basic laws of motion look the same backward, apart from a few special particles that play no part in daily life.", "Mixing wins because there are far more ways to be mixed than to be sorted. With a few atoms you can see no direction.", "Entropy counts the ways: S = k ln W.", "A tiny ratchet at one temperature goes nowhere, because its catch jiggles as well and slips back just as often. It only answers a push more easily one way.", "With a cold catch it becomes an ordinary engine, and it never beats Carnot's limit 1 − T₂/T₁.", "Life on Earth runs on sunlight that comes in hot and leaves cold.", "The arrow of time points back to a very orderly beginning. Nobody knows why it was so."]);
