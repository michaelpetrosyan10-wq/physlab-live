import type { Of, Part } from "../sketch";
import { ask, graph, lesson, number, play, point, read, work } from "../write";

// For the sketches. `share` gives the middles of so many equal parts of 1, and `spread` places between 0 and 1 without a pattern.
type Flat = [number, number];
const many = (count: number) => Array.from({ length: count }, (_, i) => i);
const share = (i: number, count: number) => (i + 0.5) / count;
const spread = (i: number) => (0.5 + i * 0.618034) % 1;
// So long is a flight that this share of all flights is shorter, when the average is 1.
const flight = (shorter: number) => -Math.log(1 - shorter);
// The way of a molecule: flights of these lengths and directions, one after the other. A pull to the right bends each of them, and each hit wipes out what it gave.
const way = (flights: Flat[], pull = 0): Flat[] => {
  const places: Flat[] = [[0, 0]];
  for (const [long, degrees] of flights) {
    const [x, y] = places[places.length - 1], bits = pull ? 8 : 1;
    const [right, up] = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)];
    for (let i = 1; i <= bits; i++) {
      const t = (long * i) / bits;
      places.push([x + right * t + (pull * t * t) / 2, y + up * t]);
    }
  }
  return places;
};
const last = (places: Flat[]) => places[places.length - 1];
const ROOM = way([280, 170, 250, 310, 40, 180, 280, 340, 110, 190, 120, 0, 320, 90, 200, 240, 320, 250, 330, 0].map((degrees, i): Flat => [flight(share((i * 7 + 2) % 20, 20)), degrees]).slice(1));
const ION: Flat[] = [[1.4, 60], [0.5, -30], [2.2, 180], [0.9, 110], [1.7, 20], [0.9, 300]];
const [FREE, PULLED] = [way(ION), way(ION, 0.3)];
// Eight particles of a beam, and how far each gets into a gas that is one free path deep. The picture is 6 wide, so that is 6 here.
const BEAM = [4, 1, 6, 0, 3, 7, 2, 5].map((i) => 6 * flight(share(i, 8)));
// A line of n that falls by so many for each millimeter, and the flow that goes with it, ten times as large. Ten molecules are as high as a millimeter is wide.
const falling = (by: number): Of<"free"> => ({ kind: "free", shows: `A line of n that falls by ${by} for each millimeter, and a flow of ${10 * by}`, parts: [
  { arrow: [[0, 0], [2.9, 0]], weight: "thin", name: "axes" }, { arrow: [[0, 0], [0, 3.6]], weight: "thin", name: "axes" }, { text: "x", at: [2.75, -0.32], name: "axes" }, { text: "n", at: [0.3, 3.55], name: "axes" },
  { line: [[0, 3], [2.6, 3 - 0.26 * by]], weight: "thick", name: "n" }, { line: [[0.5, 3 - 0.05 * by], [1.5, 3 - 0.05 * by]], tone: "blue", label: "1 mm", side: "above", name: "step" }, { line: [[1.5, 3 - 0.05 * by], [1.5, 3 - 0.15 * by]], tone: "purple", label: String(by), side: "right", name: "fall" },
  { arrow: [[0.3, 0.5], [0.3 + 0.16 * by, 0.5]], tone: "orange", weight: "thick", name: "flow" }, { text: String(10 * by), at: [0.8, 1.02], tone: "orange", name: "flow" },
] });

export const LESSON = lesson("diffusion", "Diffusion", "How long until you smell the coffee?", "Learn how far a molecule flies between collisions, and how that one length explains spreading smells, currents in a gas and the thermos flask.", 104, [
  read("Fast molecules, slow smells",
    "Molecules in air move at about 500 meters a second. So the smell of coffee should cross a 5 meter room in a hundredth of a second. It does not. When the kinetic theory was new (the idea that a gas is a crowd of flying molecules), people used this as an objection, and it was a good one. If the molecules really fly so fast, what holds them up?",
    "The answer is that a molecule cannot get far. After about 70 nanometers (70 billionths of a meter) it hits another and goes off in a new direction. On the board, the blue line is such a way, and each gold dot is a molecule that it has hit. The orange arrow is all that comes of it.",
    { kind: "free", shows: "The way of one molecule", rough: "The molecules are drawn much too large.", alt: "The way of one molecule: 19 straight flights, some long and some very short. At the end of each it has hit another molecule and goes off in a new direction. An orange arrow leads straight from the start to the end. It is much shorter than all the flights together.", parts: [
      { line: ROOM, tone: "blue", name: "way" }, ...ROOM.slice(1, -1).map((at): Part => ({ dot: at, tone: "gold", size: 1.7, name: "others" })),
      { arrow: [[0, 0], last(ROOM)], tone: "orange", weight: "thick", name: "leftover" }, { dot: [0, 0], size: 1.5, label: "start", name: "start" }, { dot: last(ROOM), size: 1.5, label: "end", name: "end" },
    ] },
    "It is on a random walk, like the grain in water two lessons ago. It hurries all the time, but most of its way is undone again.",
    "In this lesson we take that idea seriously. We ask how often a molecule is hit, and how far it flies between hits. From those two numbers we can work out how gases mix, how they carry electricity and how they carry heat."),
  read("How long until the next hit?",
    "Watch one molecule. It has hits at irregular moments, some close together and some far apart. On the board time runs to the right, and the orange dots are the hits. Call the average time between them τ (the Greek letter tau). The bar under the line is that long.",
    { kind: "free", shows: "Hits along a line of time", alt: "A line of time that runs to the right, with nine orange dots on it for the hits. The gaps between them are very uneven. A bar below shows the average gap, tau. At a purple mark between two hits a clock is started. A purple arrow leads from there over the time t. The next hit comes a little later.", parts: [
      { arrow: [[-0.4, 0], [8.7, 0]], weight: "thin", name: "time" }, { text: "time", at: [7.9, -0.5], name: "time" }, ...[0, 0.4, 2.1, 2.3, 3.2, 5.5, 6.1, 7.5, 8].map((x, i): Part => ({ dot: [x, 0], tone: "orange", size: 1.6, name: "hits", ...(i === 1 && { label: "hits", side: "above" }) })),
      { span: [[0.75, -0.75], [1.75, -0.75]], label: "τ on average", side: "below", name: "average" },
      { line: [[3.6, -0.3], [3.6, 0.95]], tone: "purple", name: "clock" }, { text: "clock starts", at: [2.15, 0.85], tone: "purple", name: "clock" }, { arrow: [[3.6, 0.6], [5, 0.6]], tone: "purple", label: "t", side: "above", name: "t" },
    ] },
    "In air τ is about 0.14 billionths of a second, so there are 7 billion hits a second. That fits with what we just said: 500 meters of zigzag in each second, cut into flights of 70 nanometers, makes 7 billion flights.",
    "An average does not say much about a single flight. So here is the question: start a clock at any moment, like the purple mark. What is the chance P that the molecule has still not been hit after a time t?"),
  work("Count those who are left", [
    "A chance is easier to see in a crowd. So take 10,000 molecules, and start one clock for all of them. Some are hit soon, others late. The share that is still unhit after the time t is also the chance P for a single one.",
  ], [
    ["In a time of τ/100 the chance of a hit is 1/100", "A long time holds one hit for every τ, on average. So in 100 τ a molecule has about 100 hits. Cut this time into 10,000 pieces, each a hundredth of τ. The hits fall on the pieces by pure chance, so one piece in a hundred gets a hit."],
    ["In any tiny extra time dt the chance of a hit is dt/τ", "The same count for any short piece. Whatever part of τ it is, that part is the chance."],
    ["After τ/100 there are 9,900 left", "One percent of the 10,000 has been hit.", "How many of the 10,000 are still unhit after the first hundredth of τ?"],
    ["After the next one there are 9,801", "Again one percent is hit, but only one percent of those that are left. That is 99 now, and no longer 100."],
    ["Each piece multiplies the share by 1 − dt/τ", "The share still unhit shrinks by the fraction dt/τ, and it does so again in the next bit of time, and the next."],
    ["1 − dt/τ ≈ e^(−dt/τ)", "Here e is the number 2.718. In the lesson “Numbers that turn” we saw that e^s is very nearly 1 + s when s is small. So 0.99 is very nearly e^(−0.01). We go over to e because then we can multiply by adding powers."],
    ["P = e^(−t/τ)", "Multiply the factors of all the pieces, and their powers add. All the little dt together make the time t."],
  ], "Whatever loses the same fraction in every equal step is a falling exponential. We met it with the thin air on a mountain. There the steps were meters, and here they are moments."),
  read("No memory",
    "Put in numbers. After one τ the power is −1, and 1 ÷ 2.718 is 0.368. So after one τ, 37 percent have not been hit. After two, 0.368 × 0.368, or 13.5 percent. After three, 5 percent. On the board each dot is one τ later than the one before.",
    { kind: "curves", x: [0, 4.4], y: [0, 1.15], names: ["t", "not yet hit"], alt: "A graph of the share that has not been hit against the time t. The curve starts at 1, when nobody has been hit, and falls ever more slowly. After one tau it is at 37 percent, after two at 13.5 percent, after three at 5 percent.",
      curves: [{ of: "exp(-x)", tone: "blue", name: "share" }], ticks: { x: [[1, "τ"], [2, "2 τ"], [3, "3 τ"]], y: [[1, "1"]] }, marks: [{ x: 0, name: "start" }, { x: 1, label: "37%" }, { x: 2, label: "13.5%" }, { x: 3, label: "5%" }] },
    "In our count the chance of a hit in the next moment was always dt/τ, no matter how long the molecule had already been flying. Why should that be true? Because a hit depends on what lies ahead. The other molecules are scattered there by chance, and they do not know how long this one has been on its way.",
    "The molecule does not remember. If it has been lucky for a while, the next hit is neither overdue nor less likely. You can see it in the curve: from any dot to the next it falls to the same share, 37 percent of what was left."),
  ask("The average time between hits is τ. A certain molecule has already flown for 3τ without a hit. How much longer will it fly, on average?", 1, [["Hardly any time. It is long overdue", "That is the gambler's mistake. The molecule keeps no record of its luck, and the others do not know about it."], ["Another τ", "Right. The chance of a hit in the next moment is always dt/τ, whatever happened before."], ["Another 3τ, since it is clearly a lucky one", "Its luck so far says nothing about the way ahead. The other molecules are spread in front of it just as they were before."]]),
  read("How far does it get?",
    "We have the time between hits. Now the distance. Multiply the average time by the average speed v and you get the average distance between hits. It is called the mean free path:",
    "l = v τ",
    "In air that is 500 × 0.14 billionths, or 70 billionths of a meter.",
    "But so far we have only been told what τ is. We can also get l from the size of the molecules, and then we know τ as well. In a forest you can run farther without hitting a tree if the trees are thin, and if there are few of them. Let us turn that into a formula."),
  work("A molecule sweeps out a tube", [
    "Suppose the molecules are balls of radius r. One of them, the blue one on the board, flies straight on. To begin with, let all the others stand still, with n of them in each cubic meter. Which of them will it hit?",
    { kind: "free", shows: "A flying ball and two others", alt: "A blue ball flies to the right along a dotted line. One gold ball has its center closer to this line than two radii. The place where the blue ball touches it is drawn dotted, and from center to center it is 2 r. Another gold ball has its center farther away than two radii, and the blue one passes it. Two lines at the distance 2 r on both sides of the path are the walls of a tube. Its round end has the area sigma.", parts: [
      { line: [[0, 1.6], [8.4, 1.6]], tone: "orange", name: "tube" }, { line: [[0, -1.6], [8.4, -1.6]], tone: "orange", name: "tube" }, { circle: [8.4, 0], r: [0.5, 1.6], fill: true, tone: "orange", name: "end, tube" }, { text: "σ", at: [9.35, 0], tone: "orange", name: "end" },
      { line: [[0, 0], [8.4, 0]], dash: true, tone: "quiet", name: "path" },
      { circle: [2.3, -2.25], r: 0.8, fill: true, tone: "gold", name: "passed" }, { dot: [2.3, -2.25], tone: "gold", name: "passed" }, { text: "passed", at: [4.3, -2.35], tone: "gold", name: "passed" },
      { circle: [6.2, 0.9], r: 0.8, fill: true, tone: "gold", name: "hit" }, { circle: [4.877, 0], r: 0.8, dash: true, tone: "blue", name: "hit" }, { line: [[4.877, 0], [6.2, 0.9]], weight: "thick", tone: "purple", name: "hit" }, { dot: [4.877, 0], tone: "blue", name: "hit" }, { dot: [6.2, 0.9], tone: "gold", name: "hit" }, { text: "2 r", at: [4.8, 1.21], tone: "purple", name: "hit" },
      { circle: [0, 0], r: 0.8, fill: true, tone: "blue", name: "flying" }, { dot: [0, 0], tone: "blue", name: "flying" }, { arrow: [[0.8, 0], [2.4, 0]], tone: "blue", name: "flying" },
      { span: [[0, 1.6], [8.4, 1.6]], away: 14, label: "l", name: "length" },
    ] },
  ], [
    ["Two of them touch when their centers come within 2 r", "One radius belongs to each ball. Put two equal coins side by side: from middle to middle it is one radius plus one radius. On the board this is the purple line.", point("hit")],
    ["So a flying molecule sweeps out a tube of radius 2 r, and it hits anything whose center is inside", "All the places closer than 2 r to its path make up a tube around the path. From now on we look only at the centers of the others, the gold dots. Their size is already in the 2 r. The lower ball reaches into the tube, but its center is outside, and the blue one gets past it.", point("tube", "passed", "flying")],
    ["The area of the end of the tube is σ = π (2 r)²", "The area of a circle is π times the radius squared, and the radius is 2 r here. This area is called the collision cross-section (σ is the Greek letter sigma). It is the size of the target, just as for the nucleus in the lesson on time and distance.", point("end")],
    ["A tube of length l holds n σ l of them", "Its volume is the area of the end times the length, σ l. And there are n in each cubic meter.", point("tube")],
    ["The average flight ends when that number is one: n σ l = 1", "If a tube of 10 meters holds 10 centers, there is a hit on every meter, on average. So the average flight is the length of tube that holds one center, like the one on the board.", "How many centers does the tube of one average flight hold?", point("+length", "hit")],
    ["l = 1/(n σ)", "Divide both sides by n σ."],
  ], "Big molecules or a crowded gas mean short flights. (After a hit the tube goes off in another direction. That makes a bent tube, but one with the same volume. So the count still holds.)"),
  read("How a cross-section is measured",
    "What share gets as far as x without a hit? In a thin slice dx the tube holds n σ dx centers. And n σ is 1/l, so in each thin slice the chance of a hit is dx/l, whatever happened before. That is the same story as with time, with dx in the place of dt and l in the place of τ. So the share is",
    "e^(−x/l)",
    { kind: "free", shows: "A beam of particles in a box of gas", alt: "Eight particles fly into a box of gas from the left. Five of them are stopped inside, each at a different depth. Three come out on the right, which is about 37 percent.", parts: [
      { line: [[0, 0], [6, 0], [6, 4.2], [0, 4.2]], closed: true, fill: true, tone: "gold", weight: "thin", name: "gas" }, { text: "gas", at: [3, 4.65], tone: "gold", name: "gas" },
      ...BEAM.flatMap((far, i): Part[] => (far > 6 ? [{ arrow: [[-1.4, 0.35 + 0.5 * i], [7.4, 0.35 + 0.5 * i]], tone: "blue", weight: "thin", name: "through" }] : [{ line: [[-1.4, 0.35 + 0.5 * i], [far, 0.35 + 0.5 * i]], tone: "blue", weight: "thin", name: "stopped" }, { dot: [far, 0.35 + 0.5 * i], tone: "orange", size: 1.7, name: "stopped" }])),
      { text: "beam", at: [-0.85, 4.65], tone: "blue", name: "beam" }, { text: "37%", at: [7, 4.65], tone: "blue", name: "through" }, { span: [[0, 0], [6, 0]], away: -12, label: "2 m", name: "length" },
    ] },
    "That is how a cross-section is measured. Send a thin beam of particles through a gas and count how many come out at the other end. On the board each orange dot is a hit, and 3 of 8 get through. Suppose the gas is 2 meters long and 37 percent come through. That is e^(−1), so 2 meters is just one l. You also know how crowded the gas is, and that is n. So σ = 1/(n l) tells you how large the targets are, though nobody can see them. The nuclei of atoms were measured in this way too."),
  number("In air there are about 2.5 × 10²⁵ molecules per cubic meter, and σ is about 4 × 10⁻¹⁹ m². What is the mean free path from this simple formula, in nanometers? (1 nm is 10⁻⁹ m.)", 100, "nm", "Multiply n by σ, then take one divided by that.", "n σ = 10⁷ per meter, so l = 10⁻⁷ m = 100 nm. We pretended that the others stand still. In fact they move too, which makes hits more frequent by a factor √2, and leaves about 70 nm. That is some 200 times the size of a molecule."),
  work("Going deeper: why the others' motion counts", [
    "Where does the √2 come from? We held all the others still, but they fly as fast as ours. For a hit it only matters how fast two molecules move against each other.",
    { kind: "free", shows: "The velocities of two molecules", points: { O: [0, 0], one: [2, 2], two: [2, -2] }, alt: "The arrows v₁ and v₂ start at one point. They are equally long and square to each other. The arrow w leads from the tip of v₂ to the tip of v₁. It is 1.41 times as long as each of them.", parts: [
      { arrow: "O one", label: "v₁", tone: "blue", weight: "thick" }, { arrow: "O two", label: "v₂", tone: "gold", weight: "thick" }, { angle: "one O two", name: "square" }, { arrow: "two one", label: "w", tone: "orange", weight: "thick", side: "right" },
    ] },
    "The two can fly at any angle to each other. The sketch shows the case in the middle, with a right angle between them.",
  ], [
    ["w = v₁ − v₂", "This is the velocity of one as seen from the other. All three are arrows. On the board w leads from the tip of v₂ to the tip of v₁. We used the same w in the lesson on gases.", point("v₁", "v₂", "+w")],
    ["w² = v₁² + v₂² − 2 v₁ · v₂", "Multiply the bracket by itself. The last piece holds the dot product. It is above zero when the two fly roughly the same way, and below zero when they fly roughly against each other."],
    ["average of w² = v² + v² = 2 v²", "The two directions have nothing to do with each other. So the dot product is as often above zero as below, and it averages to zero. That is the case on the board: at a right angle it is zero. The other two pieces are both v², because all of them are equally fast on average.", "What does the piece with the dot product average to?", point("square", "v₁", "v₂")],
    ["w = √2 v", "Take the root. The others come at our molecule 1.41 times as fast as it flies itself.", point("w")],
    ["So there are √2 times as many hits in each second", "Measured against the others, the tube grows √2 times as fast. So it takes in √2 times as many centers."],
    ["l = 100 nm ÷ 1.41 = 71 nm", "In one second our molecule still covers only its own 500 meters. This way is now cut into √2 times as many flights, so each is shorter by this factor."],
  ], "So the full formula is l = 1/(√2 n σ). An air molecule is about 0.37 nm wide. If it were a cherry, 2 cm wide, it would fly about 4 meters before it hits the next cherry."),
  graph("Flying free", "The curve shows what share of molecules is still flying after a certain distance. Lower the pressure. Then make the molecules larger.", "freepath", "At half the pressure the flights are twice as long, because half as many molecules are in the way. The width counts squared, because the target is an area. Shrink the pressure to a billionth of an atmosphere, as in a good vacuum tube, and the mean free path is a billion times 70 nanometers, or about 70 meters. The molecules then hit only the walls."),
  read("Give it a steady pull",
    "That was the first part: how often a molecule is hit and how far it gets. Now we put it to use.",
    "Take a few molecules that feel a force the others do not. Ions will do: they are molecules with an electric charge, because they have lost an electron or picked one up. An electric field pulls on them. (The field says how hard a charge is pulled at a place, and which way.) What does the pull do, in the middle of all that chaos?",
    "The ion rushes about at some 500 m/s, now this way, now that. That is the dotted way on the board, and on average it leads nowhere. The blue way is the same one with the pull: each flight is bent a little to the right.",
    { kind: "free", shows: "The way of an ion with and without a pull", rough: "The bends are drawn far too strong.", alt: "The way of an ion through a gas, drawn twice. The dotted way is without a pull: straight flights with a new direction after each hit. The blue way has the same flights, but a pull to the right bends each of them a little to the right. At its end the blue way is well to the right of the dotted one, and an orange arrow leads from one end to the other.", parts: [
      { line: FREE, dash: true, tone: "quiet", name: "free" }, { line: PULLED, tone: "blue", name: "pulled" }, ...many(ION.length - 1).map((i): Part => ({ dot: PULLED[8 * (i + 1)], tone: "blue", size: 1.1, name: "pulled" })),
      { dot: [0, 0], size: 1.5, label: "start", name: "start" }, { arrow: [last(FREE), last(PULLED)], tone: "orange", weight: "thick", name: "added" }, { arrow: [[1.3, 0.2], [2.4, 0.2]], tone: "purple", label: "pull", name: "pull" },
    ] },
    "So we leave the rushing aside and ask only what the pull adds to it, the orange arrow."),
  work("What the pull adds", [
    "An ion of mass m is pulled with a steady force F. How much speed does it have in the direction of the pull, on average?",
  ], [
    ["Between two hits the ion gains speed steadily, at the rate F/m", "This is Newton's law. Force is mass times acceleration, so the acceleration is F/m. That much speed is added each second."],
    ["Then comes a hit, and it goes off in any direction at all", "It bounces off a molecule that may come from anywhere."],
    ["What it had gained is lost, on average, and it starts again from zero", "Take a great many ions, each just after a hit. As many fly along the pull as against it. So their speeds in that direction cancel, and the average is zero.", "What is the average speed in the direction of the pull, just after a hit?"],
    ["Extra speed = F/m × the time since its last hit", "So much speed for each second, times the seconds it has been gaining. What was before the last hit no longer matters."],
  ], "At one moment one ion has just been hit, and another has been flying for a while. So now we need the average of that time: how long ago was the last hit?"),
  read("How long ago was the last hit?",
    "Start with the hit that is still to come. Just after a hit, the average wait until the next one is τ. That is what τ means. And the molecule does not remember how long it has been flying. So the average wait is τ from any moment at all, not only from just after a hit. On the board this is the blue arrow, from now to the next hit.",
    { kind: "free", shows: "Now, the last hit and the next one", alt: "The line of time with orange dots for the hits. Between two of them stands a mark, now. A blue arrow leads from it to the right, to the next hit. A purple arrow leads from it to the left, to the last hit. Both are drawn with the length tau, their average.", parts: [
      { arrow: [[-3.6, 0], [4.1, 0]], weight: "thin", name: "time" }, { text: "time", at: [3.65, -0.42], name: "time" }, ...[-3.1, -2.7, -1.5, 1.5, 2.1, 2.9].map((x): Part => ({ dot: [x, 0], tone: "orange", size: 1.7, name: "hits" })),
      { text: "last hit", at: [-1.5, -0.42], tone: "orange", name: "last" }, { text: "next hit", at: [1.5, -0.42], tone: "orange", name: "next" }, { line: [[0, -0.2], [0, 0.95]], label: "now", side: "above", name: "now" },
      { arrow: [[0, 0.45], [1.5, 0.45]], tone: "blue", label: "τ", side: "above", name: "wait" }, { arrow: [[0, 0.45], [-1.5, 0.45]], tone: "purple", label: "τ", side: "above", name: "ago" },
    ] },
    "Now play the film backward. The hits still fall at random moments, with nothing to tell the two films apart. So in the backward film the average wait until the next hit is also τ, the purple arrow. But the next hit in the backward film is the last hit in the real one! The hits have no memory, forward or backward. So the average time since the last hit is τ too.",
    "Put it in. The average speed in the direction of the pull is called the drift speed, and it is",
    "v = F τ/m",
    "In words: the speed the pull gives each second, times the time that it can work undisturbed."),
  graph("Gain, lose, gain again", "Here is the extra speed of one ion as the hits come at irregular moments. Change the field and the time between hits.", "driftsaw", "The speed climbs and drops back, but its average is steady. You might have guessed that the average is half of what is gained in the time τ, and people often do. But the long gaps count for more. You spend most of your time inside them, and they reach the greatest speeds. That makes up exactly for the half."),
  work("Why not half of τ?", [
    "If you drop in at any moment, you are somewhere in a gap, half way through on average. So the last hit should be only half a τ ago. What is wrong with that?",
    "Try it with numbers. Take gaps of only two lengths, 1 and 3, equally many of each. The average gap is 2, and half of it is 1.",
    { kind: "free", shows: "Short and long gaps in turn along a line of time", alt: "Gaps between hits, drawn as blocks along a line of time: 1, 3, 1, 3. The long blue blocks fill three quarters of the line, the short gold ones a quarter. An arrow from the middle of a long gap back to its beginning is 1.5 long, and one from the middle of a short gap is 0.5 long.", parts: [
      ...[0, 4].flatMap((x): Part[] => [{ line: [[x, 0], [x + 1, 0], [x + 1, 1], [x, 1]], closed: true, fill: true, tone: "gold", weight: "none", name: "short" }, { line: [[x + 1, 0], [x + 4, 0], [x + 4, 1], [x + 1, 1]], closed: true, fill: true, tone: "blue", weight: "none", name: "long" }]),
      { arrow: [[-0.3, 0], [8.7, 0]], weight: "thin", name: "time" }, ...[0, 1, 4, 5, 8].map((x): Part => ({ dot: [x, 0], tone: "orange", size: 1.7, name: "hits" })),
      { span: [[0, 0], [1, 0]], away: -13, label: "1", tone: "gold", name: "short" }, { span: [[1, 0], [4, 0]], away: -13, label: "3", tone: "blue", name: "long" }, { span: [[4, 0], [5, 0]], away: -13, label: "1", tone: "gold", name: "short" }, { span: [[5, 0], [8, 0]], away: -13, label: "3", tone: "blue", name: "long" },
      { arrow: [[4.5, 0.6], [4, 0.6]], tone: "gold", name: "ago" }, { text: "0.5", at: [4.5, 1.35], tone: "gold", name: "ago" }, { arrow: [[2.5, 0.6], [1, 0.6]], tone: "blue", name: "ago" }, { text: "1.5", at: [2.5, 1.35], tone: "blue", name: "ago" },
    ] },
  ], [
    ["One short gap and one long gap last 4 together", "1 + 3. On the board the gold blocks are the short gaps, and the blue ones are the long gaps.", point("short", "long")],
    ["You land in the long one 3 times out of 4", "You pick your moment blindly, and the long gap fills three quarters of the time.", "There are as many short gaps as long ones. In which kind do you find yourself more often?", point("long")],
    ["In a long gap the last hit was 1.5 ago, in a short one 0.5 ago", "Half of 3 and half of 1, on average.", point("+ago")],
    ["¾ × 1.5 + ¼ × 0.5 = 1.25", "Three times out of four it is the 1.5, and once it is the 0.5. This is more than the 1 that we expected."],
  ], "So the guess goes wrong because a long gap is easier to land in. Real gaps are much more uneven than 1 and 3: many are very short, and a few last three or four τ. That lifts the half to one whole τ. (The steps marked “Going deeper”, later in the lesson, work it out.) You know this from the bus stop. If buses come at random, you mostly turn up in one of the long gaps."),
  read("Force gives speed, not acceleration",
    "Look at v = F τ/m once more. Newton says that a steady force gives a steady acceleration. Here a steady force gives a steady speed.",
    "Nothing is wrong with Newton. The collisions act like a drag. The faster the ion drifts, the more momentum each hit takes away from it. The drift settles where the hits take as much as the pull gives. A skydiver falls at a steady speed for the same kind of reason."),
  read("How easily it is dragged",
    "The drift speed for each unit of force is called the mobility:",
    "μ = τ/m",
    "Here μ is the Greek letter mu. Then v = μ F. In words: pull twice as hard, and it drifts twice as fast. A long time between hits makes a molecule easy to drag, and a large mass makes it hard.",
    "(Careful: two lessons ago μ meant the drag on a grain, the push needed for each unit of speed. Here it is one divided by that. A large μ now means easy going.)"),
  number("An ion about as heavy as an average air molecule, 4.8 × 10⁻²⁶ kg, feels a force of 1.6 × 10⁻¹⁵ N. The average time between hits is 1.5 × 10⁻¹⁰ s. What is its drift speed?", 5, "m/s", "Force times τ, divided by mass.", "1.6 × 10⁻¹⁵ × 1.5 × 10⁻¹⁰ ÷ 4.8 × 10⁻²⁶ = 5 m/s. The ion rushes about at 500 m/s, and on top of this has a slow drift 100 times smaller."),
  read("When one hit is not enough",
    "The honest small print: a heavy ion in a light gas is not thrown into a random direction by one hit. Roll a bowling ball through a crowd of tennis balls, and each one turns it aside only a little. It takes several before it forgets where it was going. For such ions τ has to mean the time to forget, not the time between hits.",
    "The formula v = μ F still holds, and it even holds for a grain of dust or a sugar molecule in water. There many neighbors touch a molecule at once, so you cannot count single hits. But they too wipe out what the pull has given, again and again, and very quickly. So twice the pull still gives twice the speed. Only μ is hard to work out there. So we measure it: pull with a known force and see how fast it goes."),
  read("The pull need not be electric",
    "Spin a tube of water with proteins in it so fast that everything in it seems 100,000 times as heavy as normal. (You know the feeling, much weaker, from a car in a tight bend: you are pressed outward.) Now the proteins drift outward through the water, each kind at its own speed.",
    "This machine is called an ultracentrifuge, and biologists use it to sort large molecules and to find how heavy they are. Divide the drift speed by μ, and you have the force on one molecule. The force tells its mass, because you know how much heavier the spinning makes everything. (You must allow for the water, which holds the protein up a little. And how to get μ for a protein we shall see before the lesson ends.)"),
  work("Where Ohm's law comes from", [
    "Now to electricity. Put two metal plates a distance b apart, with some ions in the gas between them, and connect a battery of V volts. The ions start to drift, and a current I flows. That is the charge that arrives at a plate each second. (Something must keep making new ions, a flame for example. Otherwise the gas would soon be swept clean.)",
    { kind: "free", shows: "Two plates with plus ions between them", alt: "Two upright plates that face each other at the distance b, a plus plate on the left and a minus plate on the right. The area of each is A. Plus ions between them drift to the right. A block of space stands on the right plate. Its depth is v, the way the ions make in one second.", view: { turn: 24, lift: 18 }, parts: [
      { line: [[0, 0, 0], [0, 2.4, 0], [0, 2.4, 2.4], [0, 0, 2.4]], closed: true, fill: true, tone: "orange", name: "plates" }, { text: "+", at: [-0.5, 0, 1.2], tone: "orange", name: "plates" },
      ...([[3.7, 2.4], [3.7, 0]] as const).map(([x, y]): Part => ({ line: [[x, y, 0], [5, y, 0], [5, y, 2.4], [x, y, 2.4]], closed: true, fill: true, tone: "gold", weight: "thin", name: "block" })), { line: [[3.7, 0, 2.4], [5, 0, 2.4], [5, 2.4, 2.4], [3.7, 2.4, 2.4]], closed: true, fill: true, tone: "gold", weight: "thin", name: "block" },
      { line: [[5, 0, 0], [5, 2.4, 0], [5, 2.4, 2.4], [5, 0, 2.4]], closed: true, fill: true, tone: "blue", name: "plates, area" }, { text: "−", at: [5.5, 2.4, 1.2], tone: "blue", name: "plates" }, { text: "A", at: [5, 1.9, 2], tone: "blue", name: "area" },
      ...([[1, 0.6, 2.05], [0.9, 1.9, 1.1], [0.95, 0.4, 0.35], [1.5, 0.5, 1], [2.5, 1.5, 1.9], [2.9, 0.7, 0.5]] as const).flatMap(([x, y, z]): Part[] => [{ arrow: [[x, y, z], [x + 1.3, y, z]], tone: "ink", weight: "thin", name: "drift" }, { dot: [x, y, z], sign: "+", size: 0.9, name: "ions" }]),
      ...([[4, 0.4, 1.6], [4.5, 0.5, 1.05]] as const).map((at): Part => ({ dot: [at[0], at[1], at[2]], sign: "+", size: 0.9, name: "ions, arriving" })),
      { span: [[0, 0, 0], [5, 0, 0]], away: -30, label: "b", name: "b" }, { span: [[3.7, 2.4, 2.4], [5, 2.4, 2.4]], away: 9, label: "v", tone: "gold", name: "block" },
    ] },
    "Each ion has the charge q. There are n ions in each cubic meter, not counting the ordinary gas. A is the area of a plate. On the board plus ions drift to the minus plate on the right. How strong is the current?",
  ], [
    ["The field is V/b", "V volts means that each unit of charge gets V joules on the way across. Work is force times distance, and the distance is b. So the force on each unit of charge is V/b. That is the field, just as with the two plates in the lesson on conservative forces.", point("b", "plates")],
    ["The force on an ion with charge q is F = q V/b", "The field is the force on one unit of charge, and the ion has q of them.", point("ions")],
    ["The ions drift at v = μ q V/b", "Speed is mobility times force.", point("drift", "ions")],
    ["All those closer to the plate than v arrive in one second", "In one second the ions move a distance v. (If the plates are closer together than that, count for a thousandth of a second, and take the result times 1,000. It comes to the same.)", "Which of the ions will reach the plate within the next second?", point("+block", "arriving")],
    ["I = q n A v", "They fill the gold block on the plate, with the area A and the depth v. Its volume is A v, so it holds n A v ions. Each one brings the charge q.", point("block", "arriving", "area")],
    ["I = (q² n μ A/b) V", "Put in the drift speed. The charge q comes in twice: once because it is what the ion carries, and once because it is what the field pulls at."],
  ], "(Often there are ions of both signs. They drift opposite ways, but their charges are opposite too. Minus charge going left does the same as plus charge going right. So the two currents add.)"),
  read("A law we did not assume",
    "Everything in the bracket is a fixed number for a given gas and given plates. So the current is proportional to the voltage: twice the volts, twice the current. That is Ohm's law, and we did not assume it. It came out of random collisions.",
    "In the lesson on resonance we wrote it as V = R I, where R is the resistance. So R is V divided by I, and our formula says",
    "R = b/(q² n μ A)",
    "Longer means more, wider means less. More ions, or ions that are easier to drag, make it smaller too. The electrons in a copper wire follow much the same pattern, though their τ needs quantum mechanics.",
    "The same collisions explain why a wire gets warm. The battery does work on the ions all the time, and yet they do not get faster and faster. At every hit an ion hands on what it had gained, to molecules that then jiggle a little more. So all the work of the battery ends up as heat."),
  read("Backward, and too far",
    "You can also use the formula backward. If you know μ, the current tells you how many ions there are, in a flame for example.",
    "But Ohm's law is not sacred. It holds only while the drift is small beside the random speed. Why? We took τ as a fixed number that the battery cannot change. A drift of 5 m/s on top of 500 hardly makes the next hit come sooner. But when the drift becomes as large as the random speed, it does. Then τ depends on the voltage, and the current is no longer proportional to it.",
    "In a strong field the charges, above all loose electrons, hit hard enough to make new ions. Those are pulled as well and make more, and you get a spark."),
  ask("A gas between two plates holds a fixed number of ions. You pump out half of the ordinary gas but leave all the ions in, and the battery stays the same. What happens to the current?", 2, [["It halves, because there is less gas to carry it", "The ordinary molecules carry no charge. They are only in the way."], ["It stays the same, because the ions are the same", "Their number is the same, but they now fly twice as long between hits."], ["It doubles", "Right. Half as many obstacles means twice the τ, so twice the drift speed. This is odd but true: thinner gas, more current."]]),
  read("Spreading without a push",
    "That was the pull. Now take away the force. Instead, let there be more coffee molecules on the left than on the right.",
    "Nobody pushes them to the right. Each one wanders at random, as likely left as right. Yet there is a flow, because more of them start from the left. Say 100 of them are just left of a line and 80 just right of it, and half of each go over the line. (On the board each dot stands for ten.) Then 50 cross to the right and 40 to the left. Together that is a flow of 10 to the right, the orange arrow, though no single molecule prefers the right.",
    { kind: "free", shows: "Molecules on both sides of a line, and those that cross it", alt: "Ten dots left of an upright line and eight dots right of it. Each stands for ten molecules. Below, a blue arrow for 50 molecules leads over the line to the right, and a gold one for 40 leads over it to the left. What is left over is a short orange arrow for 10, to the right.", parts: [
      { line: [[-3.4, 0], [3.4, 0], [3.4, 2.1], [-3.4, 2.1]], closed: true, fill: true, tone: "quiet", weight: "none", name: "gas" }, { line: [[0, -2.5], [0, 2.4]], dash: true, name: "line" },
      ...many(10).map((i): Part => ({ dot: [-3.4 + 3.4 * (0.08 + 0.84 * share(i, 10)), 0.25 + 1.6 * spread(i)], tone: "blue", size: 1.6, name: "left" })), ...many(8).map((i): Part => ({ dot: [3.4 * (0.08 + 0.84 * share(i, 8)), 0.25 + 1.6 * spread(i + 3)], tone: "gold", size: 1.6, name: "right" })),
      { text: "100", at: [-1.7, 2.5], tone: "blue", name: "left" }, { text: "80", at: [1.7, 2.5], tone: "gold", name: "right" },
      { arrow: [[-1.25, -0.6], [1.25, -0.6]], label: "50", tone: "blue", weight: "thick", side: "right", name: "over" }, { arrow: [[1, -1.35], [-1, -1.35]], label: "40", tone: "gold", weight: "thick", side: "left", name: "back" }, { arrow: [[0, -2.1], [0.5, -2.1]], label: "10", tone: "orange", weight: "thick", side: "right", name: "flow" },
    ] },
    "How strong is such a flow in a real gas? Let us work it out."),
  work("Count those who cross", [
    "Take an imaginary wall of one square meter. The number of coffee molecules per cubic meter, n, falls from left to right. The slanted line on the board shows how. (The free path l is still set by the whole crowd, and that is nearly all air.) To begin with, let everybody fly straight at the wall or straight away from it.",
    { kind: "curves", x: [0, 5], y: [0, 9], names: ["distance x", "n"], alt: "A graph of n against the distance x. The line falls straight from left to right. An upright line in the middle is the wall. From two places, one free path l to the left and one to the right of it, arrows lead to the wall. A small triangle between these two places shows how much lower the line is at the right one. It is 2 l wide, and its height is 2 l d n d x.",
      curves: [{ of: "8.4 - 1.4 x", tone: "ink", name: "n" }], slope: { at: 1.5, run: 2, labels: ["", "2 l dn/dx"] },
      also: [
        { line: [[2.5, 0], [2.5, 8.2]], weight: "thick", tone: "ink", label: "wall", side: "above", name: "wall" }, { text: "2 l", at: [2.05, 6.95], tone: "blue", name: "run" },
        { line: [[1.5, 1.1], [1.5, 6.3]], dash: true, tone: "blue", name: "from left" }, { line: [[3.5, 1.1], [3.5, 3.5]], dash: true, tone: "gold", name: "from right" }, { dot: [1.5, 6.3], tone: "blue", size: 1.3, name: "from left" }, { dot: [3.5, 3.5], tone: "gold", size: 1.3, name: "from right" },
        { arrow: [[1.5, 1.1], [2.5, 1.1]], tone: "blue", label: "l", side: "above", name: "from left" }, { arrow: [[3.5, 1.1], [2.5, 1.1]], tone: "gold", label: "l", side: "above", name: "from right" },
      ] },
  ], [
    ["Those that cross it from the left had their last hit about one l away on the left", "The last hit was a time τ ago, on average, as with the ions. In that time a molecule flies v τ, and that is l. So they bring along the n of that place, which is a bit higher. Those from the right bring one that is a bit lower. Follow the two dotted lines up from the arrows.", point("from left", "from right", "n")],
    ["From each side come ½ n v in a second", "Look at a time dt so short that hardly anyone is hit. All those closer than v dt can reach the wall, and half of them fly toward it. That makes ½ n v dt, or ½ n v for each second. The n to put in is that of the place they come from.", point("from left", "from right", "wall")],
    ["The two n differ by 2 l times the steepness", "The two places are 2 l apart. We write the steepness dn/dx: how fast n changes with the distance x. Say n changes by 10 for each millimeter, and the places are 2 millimeters apart. Then the two n differ by 20.", "The two places lie one l to the left and one l to the right of the wall. How do you get the difference of the two n from the steepness?", point("+slope", "+run", "+rise")],
    ["½ v × 2 l dn/dx = l v dn/dx", "The flow is what is left over when we take the traffic to the left away from the traffic to the right. The half and the 2 cancel. (We look only at the size here. The sign comes in a moment.)", point("rise")],
  ], "So the flow is l v dn/dx, if everybody flies straight at the wall. But they do not."),
  work("Most of them fly at a slant", [
    "In real space most molecules come at the wall at a slant. How much does a slanted one add to the flow? Take one that flies 60° away from straight across. The board shows it twice: first its speed, then its last flight.",
    { kind: "pair", names: ["Its speed", "Its last flight"], alt: "Two pictures of the same triangle at an upright wall. On the left an arrow v slants up at 60 degrees. Its part straight across the wall is half as long. On the right the way of its last flight, with the length l, slants up to the wall at the same 60 degrees. It began only half of l away from the wall.",
      left: { kind: "free", shows: "The speed of a slanted molecule and its part across the wall", points: { O: [0, 0], A: [1, 0], B: [1, 1.732] }, parts: [{ line: [[1, 2], [1, -0.35]], weight: "thick", name: "wall" }, { arrow: "O B", label: "v", tone: "blue", weight: "thick", side: "left" }, { arrow: "O A", label: "½ v", tone: "orange", weight: "thick", side: "below", name: "part" }, { angle: "A O B", label: "60°" }] },
      right: { kind: "free", shows: "The last flight of a slanted molecule and how far from the wall it began", points: { O: [0, 0], A: [1, 0], B: [1, 1.732] }, parts: [{ line: [[1, 2], [1, -0.35]], weight: "thick", name: "wall" }, { line: "O B", label: "l", tone: "blue", weight: "thick", side: "left" }, { line: "O A", label: "½ l", tone: "orange", weight: "thick", side: "below", name: "part" }, { angle: "A O B", label: "60°" }, { dot: "O", tone: "blue", size: 1.7, name: "l" }] } },
  ], [
    ["A slanted one is slower across the wall: ½ v", "Only the part of its speed that points across the wall gets it there. The cosine of 60° is ½.", point("left.v", "left.part")],
    ["It also comes from less far to the side: ½ l", "Its last hit was one l ago along its own path. But the path is slanted, so its start lies only half as far from the wall.", point("right.l", "right.part")],
    ["Both count: ½ × ½ = ¼", "We had l v, and both factors are cut in half. So a slanted one adds the square of its cosine, not the cosine.", "It is half as fast across, and comes from half as far. How much does it add, compared with one that flies straight?", point("left.part", "right.part")],
    ["So we need the average of the slant squared", "By the slant we mean the cosine: how much of an arrow of length 1 points across the wall. We want the average of its square over all directions."],
    ["Each direction gets one third of the whole", "An arrow of length 1 has a part across the wall, a part sideways and a part up. By Pythagoras their squares add up to 1. Space has three directions and none is special, so each square is one third on average. That is where the 3 comes from. It is the same 3 as in the pressure of a gas."],
    ["J = −D dn/dx, with D = l v/3", "J is the flow through each square meter per second. We had l v for straight flights, and a third of it is left."],
  ], "The minus sign says that the flow goes downhill, from many to few. Where n falls to the right, dn/dx is below zero, and the minus turns that into a flow to the right."),
  read("What D says",
    "D is called the diffusion coefficient. It tells how much flow you get for a given steepness. Its unit is a distance times a speed: square meters per second, or square millimeters per second.",
    "Try it with easy numbers. Let D be 10 mm² per second, and let n fall by 5 molecules per cubic millimeter for each millimeter you go. Then 10 × 5 = 50 molecules go through each square millimeter every second, the orange arrow on the board. Make the slope twice as steep, and 100 go through.",
    { kind: "pair", names: ["Gentle", "Twice as steep"], alt: "Two graphs of n against the distance x. In the first the line falls by 5 for each millimeter, and an orange arrow to the right shows a flow of 50. In the second the line falls by 10 for each millimeter, and the arrow for a flow of 100 is twice as long.",
      left: falling(5), right: falling(10) },
    "A large D means quick mixing. It needs long flights or fast ones, l or v."),
  read("How the hump flattens",
    "We know the flow. What we really want to know is how a smell or a drop of ink spreads: how n changes with time, at every place.",
    "A flow does not always change anything. Water flows past you in a river all day, and still the river stays as high as it was. Look at one thin slice of the gas. Molecules come in on one side and go out on the other. The number inside changes only if more come in than go out.",
    "The flow goes as the steepness. So we have to ask whether the steepness on one side of the slice differs from that on the other. In other words, whether the curve of n is bent."),
  work("Boxes in a row", [
    "Let us first try it with numbers. Cut the gas into a row of boxes. In each second a tenth of what is in a box goes over to its left neighbor, and a tenth to its right neighbor. Watch the box in the middle of three. The board has three cases. The middle box is orange each time.",
    { kind: "free", shows: "Three times three boxes in a row, drawn as columns as high as the number in them", alt: "Three times three boxes in a row, drawn as columns as high as the number in them. The first three hold 50, 40 and 30, and their tops lie on a straight slope: the middle one stays. The next hold 30, 40 and 30, a hump: the middle one falls. The last hold 50, 40 and 50, a hollow: the middle one grows.", parts: ([[0, "slope", [50, 40, 30]], [4.1, "hump", [30, 40, 30]], [8.2, "hollow", [50, 40, 50]]] as const).flatMap(([x, name, full]): Part[] => [
      ...full.flatMap((n, i): Part[] => [{ line: [[x + 1.1 * i, 0], [x + 1.1 * i + 1, 0], [x + 1.1 * i + 1, n / 16], [x + 1.1 * i, n / 16]], closed: true, fill: true, tone: i === 1 ? "orange" : "blue", weight: "thin", name }, { text: String(n), at: [x + 1.1 * i + 0.5, 0.4], small: true, name }]),
      { line: full.map((n, i): Flat => [x + 1.1 * i + 0.5, n / 16]), tone: "purple", weight: "thick", name }, { text: name, at: [x + 1.6, -0.5], name },
    ]).concat([
      { text: "stays", at: [1.9, 3.75], tone: "orange", name: "stays" }, { text: "falls", at: [5.7, 3.75], tone: "orange", name: "falls" }, { arrow: [[5.7, 3.45], [5.7, 2.75]], tone: "orange", name: "falls" }, { text: "grows", at: [9.8, 3.75], tone: "orange", name: "grows" }, { arrow: [[9.8, 2.7], [9.8, 3.4]], tone: "orange", name: "grows" },
    ]) },
  ], [
    ["50, 40, 30: the middle one gets 5 + 3 and loses 8, so it stays at 40", "It gets a tenth of the 50 and a tenth of the 30, and it loses a tenth of its 40 on both sides. The numbers lie on a straight slope. There is a flow, but what comes in on one side goes out on the other.", "The boxes hold 50, 40 and 30. How many does the middle one hold a second later?", point("slope", "+stays")],
    ["30, 40, 30: it gets 3 + 3 and loses 8, so it falls to 38", "On top of a hump the curve slopes away on both sides. Molecules leave both ways and the number falls.", point("hump", "+falls")],
    ["50, 40, 50: it gets 5 + 5 and loses 8, so it grows to 42", "In a hollow they arrive from both sides and it grows.", point("hollow", "+grows")],
    ["Change = 1/10 × ((right − middle) − (middle − left))", "All three cases in one line. Try it with 30, 40, 30: the brackets are −10 and 10, and a tenth of −10 − 10 is −2. The first bracket is the steepness on the right side of the box, and the second is the steepness on its left side. They are the two pieces of the purple line.", point("hump")],
  ], "So what changes a number is the difference between the two steepnesses. That is the bend of the curve."),
  work("The same for a thin slice", [
    "Now for a real gas. The slice has a face of one square meter and the tiny thickness dx. The flow at any place is −D times the steepness there.",
    { kind: "curves", x: [0, 6], y: [0, 8.9], names: ["x", "n"], rough: "The slice is drawn much too thick.", alt: "A curve of n that falls to the right, steeply at first and then less and less. An upright slice of the thickness dx is cut out under it. A piece of straight line shows the steepness at its left side, and another, flatter one at its right side. A long arrow leads into the slice from the left, and a shorter one leads out of it on the right.",
      curves: [{ of: "1.5 + 7 exp(-0.5 x)", tone: "blue", name: "n" }],
      also: [
        { line: [[2, 0], [2, 4.075], [2.9, 3.142], [2.9, 0]], closed: true, fill: true, tone: "gold", weight: "thin", name: "slice" },
        { line: [[1, 5.363], [3, 2.788]], tone: "purple", weight: "thick", name: "left steepness" }, { line: [[1.9, 3.963], [3.9, 2.321]], tone: "orange", weight: "thick", name: "right steepness" }, { dot: [2, 4.075], tone: "purple", size: 1.3, name: "left steepness" }, { dot: [2.9, 3.142], tone: "orange", size: 1.3, name: "right steepness" },
        { arrow: [[0.55, 1], [2, 1]], tone: "purple", label: "in", side: "above", name: "in" }, { arrow: [[2.9, 1], [3.825, 1]], tone: "orange", label: "out", side: "right", name: "out" }, { span: [[2, 0], [2.9, 0]], away: -11, label: "dx", name: "dx" },
      ] },
    "On the board the curve gets flatter to the right. So the flow out on the right, the orange arrow, is smaller than the flow in on the left, the purple one.",
  ], [
    ["In on the left: −D × (steepness on the left)", "This many come in each second. And in the same way −D × (steepness on the right) go out on the right.", point("in", "left steepness")],
    ["In minus out = D × (steepness on the right − steepness on the left)", "Taking away something with a minus sign means adding it. So the right side gets the plus.", point("in", "out")],
    ["The steepness changes by d²n/dx² × dx", "d²n/dx² means how fast the steepness itself changes along x. It is the slope of the slope. You know such a thing: in the lesson on motion the acceleration was d²s/dt², how fast the speed itself changes. Over the thickness dx it changes by that rate times dx.", "How do we get from the left side of the slice to the right side?", point("left steepness", "right steepness", "dx")],
    ["The slice gains D × d²n/dx² × dx molecules each second", "Put it in.", point("slice")],
    ["dn/dt = D d²n/dx²", "n is the number in each cubic meter, and the slice has only dx cubic meters. So divide by dx.", point("slice", "dx")],
  ], "This is the diffusion equation."),
  read("Bends are smoothed out",
    "Read the equation in words. The left side is how fast n changes with time. The right side is D times how fast the steepness itself changes along x.",
    "On a hump the curve bends down, so d²n/dx² is below zero and n falls. In a hollow it is the other way round. Everywhere the bends are smoothed out, and a straight slope stays as it is.",
    "The equation tells n at every place and every moment. Often we want to know less than that: how wide has the hump become? For this there is a road that needs no curves at all."),
  work("How wide does a hump get?", [
    "All the ink starts in one spot. How far has it spread after a time t? Follow one molecule, and use the random walk. Two lessons ago we saw what each step of such a walk does: it adds, on average, the square of its length to the square of the distance.",
    { kind: "free", shows: "The way of a molecule so far, and its next flight", points: { O: [0, 0], A: [4, 0], B: [4, 1.8] }, alt: "A blue arrow, the way so far, leads from the start to the right. Around its tip is a dotted circle, all the places where the next flight can end. An orange arrow shows the flight straight to the side, at a right angle. A purple line leads from the start to its tip. It is the long side of a triangle with a right angle, whose other sides are the way so far and the flight.", parts: [
      { circle: "A", r: 1.8, dash: true, tone: "quiet", name: "circle" }, { angle: "O A B", name: "square" }, { line: "O B", tone: "purple", weight: "thick", label: "new distance", side: "above", name: "distance" },
      { arrow: "O A", tone: "blue", weight: "thick", label: "so far", side: "below", name: "so far" }, { arrow: "A B", tone: "orange", weight: "thick", label: "flight", side: "right", name: "flight" }, { dot: "O", size: 1.6, name: "start" },
    ] },
    "On the board the next flight can end anywhere on the dotted circle, now nearer to the start and now farther away. The orange arrow is the case in the middle, straight to the side. There Pythagoras says it: the square of the new distance is the square of the old one plus the square of the flight.",
  ], [
    ["The average of the squares of the flights is 2 l²", "The flights have different lengths, so this is more than l². Try flights of 1 and 3. The average length is 2, and its square is 4. But the squares are 1 and 9, and their average is 5. The long ones count for more. For real flights we get 2 l². (The steps marked “Going deeper”, a little further on, add them up.)", point("flight")],
    ["A third of that is along our line: 2 l²/3", "We ask only how far it gets to the left or right. The three directions share the square equally."],
    ["width² = 2 l² t/(3 τ)", "In a time t there are t/τ flights, one for every τ. Multiply their number by what each one adds.", point("distance", "flight")],
    ["l/τ is v", "The length of a flight divided by its time is the speed. So one of the two l goes together with τ.", "There are two factors l on top and a τ below. What is l/τ?"],
    ["width² = 2 (l v/3) t = 2 D t", "The bracket is just the D that we found from the flow. The two roads meet."],
  ], "In words: the square of the width grows evenly with the time. So the width itself grows as the square root of the time."),
  graph("Watch it spread", "Start with a drop of ink and let time pass. Read off the spread at time 1, then 4, then 16.", "diffuse", "The spread is 1, then 2, then 4. The hump becomes low and wide, quickly at first and then more and more slowly, because the width grows only as the square root of time. Four times the time gives twice the width, just as 2 D t says. (Here D is ½, so 2 D t is t itself.)"),
  read("Going deeper: an average, paid by the meter",
    "Where does the 2 in 2 l² come from? The share of flights that get as far as x is e^(−x/l). From that we can get any average, with a small trick of bookkeeping.",
    "Take three flights, of 1, 2 and 4 meters. The average is 7 ÷ 3. Now the trick. Pay each flight as it goes, one coin for every meter that it gets through. On the first meter all three are paid, that is 3 coins. On the second meter only two are left, 2 coins. On the third 1 coin, and on the fourth 1. Together that is 3 + 2 + 1 + 1 = 7 coins, the same as before.",
    { kind: "free", shows: "Coins in three rows, one row for each flight", alt: "Three rows of coins, one row for each flight, and one coin for each meter: 1, 2 and 4 coins. The number at the end of each row is the length of the flight. The numbers below the columns say how many flights are paid on each meter: 3, 2, 1 and 1. Both ways the sum is 7.", parts: [
      ...[1, 2, 4].flatMap((long, i): Part[] => [...many(long).map((k): Part => ({ circle: [k + 0.5, -i], r: 0.4, fill: true, tone: "gold", name: "coins" })), { text: String(long), at: [4.85, -i], tone: "orange", name: "flights" }]),
      ...[3, 2, 1, 1].map((paid, k): Part => ({ text: String(paid), at: [k + 0.5, -3.05], tone: "purple", name: "meters" })), { line: [[0, -2.55], [5.2, -2.55]], tone: "quiet", weight: "thin", name: "sum" }, { line: [[4.35, 0.5], [4.35, -3.4]], tone: "quiet", weight: "thin", name: "sum" }, { text: "7", at: [4.85, -3.05], name: "sum" },
      { arrow: [[0, -3.85], [4.3, -3.85]], tone: "blue", weight: "thin", name: "way" }, { text: "meters", at: [2.15, -4.3], tone: "blue", name: "way" },
    ] },
    "So there are two ways to add up the same money: flight by flight, the orange numbers, or meter by meter, the purple ones. For the second way you need not know how long each flight is. It is enough to know how many are still flying at each place. And that is just what we know."),
  work("Going deeper: the average length", [
    "First the plain length. For every tiny stretch dx that a flight gets through, it is paid dx. In the end its pay is its length.",
    { kind: "curves", x: [0, 4], y: [0, 1.12], names: ["x", "still flying"], rough: "The stretch dx is drawn much too wide.", alt: "The curve e to the power of minus x over l. It starts at 1 and falls toward nothing. A thin upright strip of the width dx stands under it. Two dotted lines lead from the upper ends of the strip to the axis on the left. The small piece between them is what the curve loses in this stretch.",
      curves: [{ of: "exp(-x)", tone: "blue", name: "curve" }], ticks: { x: [[1, "l"]], y: [[1, "1"]] },
      also: [
        { line: [[0.4, 0], [0.4, 0.6703], [0.65, 0.522], [0.65, 0]], closed: true, fill: true, tone: "orange", weight: "thin", name: "strip" }, { span: [[0.4, 0], [0.65, 0]], away: -8, label: "dx", tone: "orange", name: "strip" },
        { line: [[0, 0.6703], [0.4, 0.6703]], dash: true, tone: "purple", name: "loss" }, { line: [[0, 0.522], [0.65, 0.522]], dash: true, tone: "purple", name: "loss" }, { line: [[0, 0.6703], [0, 0.522]], tone: "purple", weight: "thick", name: "loss" }, { text: "loss", at: [-0.42, 0.596], tone: "purple", name: "loss" },
      ] },
  ], [
    ["average of x = sum of e^(−x/l) dx over all stretches", "In the stretch at x only those are paid that got so far, and that is the share e^(−x/l). So the pay is the orange strip on the board, as high as the curve and dx wide. We add up the money stretch by stretch.", point("strip")],
    ["In each stretch the curve loses e^(−x/l) dx/l", "In each stretch the curve e^(−x/l) loses the share dx/l of itself. That is the chance of a hit, once more.", point("loss", "curve")],
    ["So e^(−x/l) dx is l times what the curve loses there", "Multiply the last line by l.", point("strip", "loss")],
    ["All its losses together are 1", "It starts at 1, when all are flying, and ends at nothing.", "The curve starts at 1 and ends at nothing. How much does it lose in all?", point("curve")],
    ["average of x = l × 1 = l", "The sum is l times all the losses."],
  ], "The average length is l, as it must be. We knew that before. But now we trust the method, and we can use it for the square."),
  work("Going deeper: why the average square is 2 l²", [
    "Now change the pay to 2 x dx. In each stretch a flight gets more than in the one before.",
    { kind: "free", shows: "A square that grows a little", rough: "The bit dx is drawn much too large.", alt: "A gold square with the side x, so its area is x squared. Along its top and its right side lie two thin orange strips. Each is as long as x and dx wide. A tiny purple square, dx on each side, fills the corner between them. All of it together is a square with the side x plus dx.", parts: [
      { line: [[0, 0], [3, 0], [3, 3], [0, 3]], closed: true, fill: true, tone: "gold", weight: "thin", label: "x²", name: "square" },
      { line: [[3, 0], [3.4, 0], [3.4, 3], [3, 3]], closed: true, fill: true, tone: "orange", weight: "thin", name: "strips" }, { line: [[0, 3], [3, 3], [3, 3.4], [0, 3.4]], closed: true, fill: true, tone: "orange", weight: "thin", name: "strips" }, { text: "x dx", at: [1.5, 3.75], tone: "orange", name: "strips" }, { text: "x dx", at: [4, 1.5], tone: "orange", name: "strips" },
      { line: [[3, 3], [3.4, 3], [3.4, 3.4], [3, 3.4]], closed: true, fill: true, tone: "purple", weight: "thin", name: "corner" }, { text: "dx²", at: [3.85, 3.6], tone: "purple", name: "corner" },
      { span: [[0, 0], [3, 0]], away: -12, label: "x", name: "sides" }, { span: [[3, 0], [3.4, 0]], away: -12, label: "dx", name: "sides" },
    ] },
  ], [
    ["In the end each flight has been paid the square of its length", "When x grows by dx, x² becomes x² + 2 x dx + dx². On the board the gold square grows by the two orange strips and the corner. The last bit is tiny times tiny. So 2 x dx is just what x² gains, and all the gains together make x².", point("strips", "corner")],
    ["average of x² = sum of 2 x e^(−x/l) dx", "Add up stretch by stretch once more. At x the share e^(−x/l) is paid."],
    ["average of x² = 2 l × sum of x × (loss at x)", "Put in the loss as before: e^(−x/l) dx is l times the loss. The 2 and the l stand in every piece of the sum, so we may take them out in front."],
    ["The loss at x is the share of the flights that end at x", "The curve counts those still flying. It loses a flight exactly where that flight ends."],
    ["The last sum is the average length, l", "It takes each length times the share that has this length, and adds. That is what an average is.", "Take each length, times the share of the flights that have this length, and add it all up. What do you get?"],
    ["average of x² = 2 l²", "2 l times l."],
  ], "If all flights were equally long, it would be l². The other l² comes from the long ones."),
  read("Going deeper: what the long flights bring",
    "Only a tenth of all flights are longer than 2.3 l, for e^(−2.3) is 0.1. And yet they bring in 60 percent of the sum. How can so few bring so much?",
    "Remember that nothing has a memory here. A flight that has reached 2.3 l goes on like a fresh one, for a further stretch y. So for y we know the averages: l for y itself, and 2 l² for y². The square of the whole flight is (2.3 l + y)² = 5.3 l² + 4.6 l y + y². On average that is 5.3 + 4.6 + 2, or 11.9 l². One flight in ten is of this kind, so they bring in 1.19 l² out of the 2 l².",
    "When you add up squares, a few long flights matter more than all the others together."),
  work("Going deeper: the ion, settled", [
    "The same 2 settles the matter of the drifting ion. How long ago was its last hit, at a typical moment? Watch it over very many flights, and take the average over all the time.",
    { kind: "free", shows: "The age of two flights against the time", alt: "The age of a flight, drawn upward, against the time. A first flight lasts 1: its age climbs from 0 to 1 and drops back to 0. A second one lasts 3: its age climbs from 0 to 3. The triangles under the two slanted lines have the areas 0.5 and 4.5. A dotted level line at 1.25 is the average age over the whole time.", parts: [
      { line: [[0, 0], [1, 1], [1, 0]], closed: true, fill: true, tone: "gold", weight: "none", name: "areas" }, { line: [[1, 0], [4, 3], [4, 0]], closed: true, fill: true, tone: "blue", weight: "none", name: "areas" }, { text: "0.5", at: [0.7, 0.27], tone: "gold", small: true, name: "sizes" }, { text: "4.5", at: [3.1, 0.75], tone: "blue", name: "sizes" },
      { arrow: [[0, 0], [4.7, 0]], weight: "thin", name: "axes" }, { arrow: [[0, 0], [0, 3.3]], weight: "thin", name: "axes" }, { text: "time", at: [4.5, -0.35], name: "axes" }, { text: "age", at: [0.42, 3.2], name: "axes" },
      { line: [[0, 0], [1, 1]], tone: "gold", weight: "thick", name: "ages" }, { line: [[1, 0], [4, 3]], tone: "blue", weight: "thick", name: "ages" }, { line: [[1, 1], [1, 0]], tone: "gold", dash: true, name: "ages" }, { line: [[4, 3], [4, 0]], tone: "blue", dash: true, name: "ages" },
      { span: [[0, 0], [1, 0]], away: -11, label: "1", tone: "gold", name: "times" }, { span: [[1, 0], [4, 0]], away: -11, label: "3", tone: "blue", name: "times" }, { line: [[0, 1.25], [4.4, 1.25]], tone: "orange", dash: true, name: "average" }, { text: "1.25", at: [4.75, 1.25], tone: "orange", name: "average" },
    ] },
    "The board shows two flights, one of 1 and one of 3. A flight gets older as steadily as time goes on, and with a hit the next one starts at zero.",
  ], [
    ["A flight that lasts a time t takes up t of your watching", "So long flights fill more of the time, as with the gaps of 1 and 3.", point("times")],
    ["While you watch, it is ½ t old on average", "It begins at 0 and ends at t.", point("ages")],
    ["So this flight adds ½ t × t = ½ t²", "Its average age, times the time that it lasts. On the board that is the area of its triangle.", point("areas", "+sizes")],
    ["Average age = (average of ½ t²)/(average of t)", "All the ages added up, divided by all the time. We may divide both by the number of flights, and then they are averages. Check it with 1 and 3: (0.5 + 4.5) ÷ (1 + 3) = 1.25, as we found.", point("areas", "sizes", "times", "+average")],
    ["Average age = ½ × 2 τ²/τ = τ", "The times are spread like the lengths, with τ in the place of l. So the average of t² is 2 τ². The half and the 2 cancel.", "By the same steps as for the lengths, what is the average of t²?"],
  ], "That is τ, and not half of it. So the film that we ran backward told the truth."),
  ask("A pipe joins a room full of perfume to a clean one. After a while, n falls in a straight line from one end of the pipe to the other. What happens in the middle of the pipe?", 2, [["Nothing flows there, since n no longer changes", "A steady number is not a standstill. Where there is a slope, there is a flow."], ["The number there falls, because perfume keeps moving on to the clean room", "It does move on. But just as much comes in from behind."], ["Perfume flows through, and the number there stays the same", "Right. The steepness is the same on both sides, so as much comes in as goes out. The number changes only where the curve is bent."]]),
  number("In perfectly still water a dye spreads 2 mm in 1 hour. How many hours does it need to spread 1 cm?", 25, "hours", "Time goes as distance squared.", "1 cm is 5 times as far, so it takes 5² = 25 hours. If you have seen a drop of ink fill a glass much sooner, that was the water moving, not diffusion."),
  number("Take a mean free path of 7 × 10⁻⁸ m and a speed of 500 m/s. What is D = l v/3, in square millimeters per second? (1 m² is 10⁶ mm².)", 11.67, "mm²/s", "7 × 10⁻⁸ × 500 ÷ 3 gives m² per second.", "1.17 × 10⁻⁵ m²/s, or 11.7 mm² per second. Measured values for air are nearer to 20. Our averages were rough, and being right within a factor of two is what such an argument can promise. With 20, a smell needs about a minute for 5 cm, but a week for 5 meters. The large molecules of a smell are slower still. What you smell across a room comes on drafts. In thinner air l is longer, so D is larger. At half the pressure a smell needs half the time."),
  work("How long for the smell?", [
    "A minute and a week: let us see where they come from, because this was the question of the lesson. Take D = 20 mm² per second, and perfectly still air.",
  ], [
    ["t = width²/(2 D)", "This is width² = 2 D t, turned around so that the time stands alone."],
    ["5 cm: 50 × 50 ÷ 40 = 62.5 seconds", "5 cm is 50 mm, for we need the same units as in D. And 2 D is 40. So it takes about a minute."],
    ["5 meters is 100 times as far, so 100 × 100 = 10,000 times as long", "The time goes as the distance squared.", "How much longer does it take to get 100 times as far?"],
    ["625,000 seconds, about 7 days", "A day has 86,400 seconds."],
  ], "A molecule could cross the room in a hundredth of a second, and the walk takes it a week. That is how much is undone by going back and forth. And this is the answer to the old objection."),
  play("One walker at a time", "The smooth curve is made of many crooked paths. Follow one.", "walk", "It has no idea where it is going. It does not know that there are fewer of its kind on the other side. The orderly flow downhill is a fact about the crowd, not about any member."),
  work("Two things that turn out to be one", [
    "We have two numbers: μ for how easily a molecule is dragged, and D for how quickly it wanders. The same collisions are behind both. They hold a molecule back when it is pulled, and they break up its path when it wanders. So the two numbers should have something to do with each other.",
    "We take D = l v/3, from the count at the wall, and put it into other words until μ = τ/m appears in it.",
  ], [
    ["D = v² τ/3", "Put l = v τ into D = l v/3."],
    ["The average energy of motion is ½ m v² = 3/2 k T", "This we know from the lesson on gases. T is the absolute temperature and k is Boltzmann's constant."],
    ["v²/3 = k T/m", "Double both sides, and divide them by 3 and by m."],
    ["D = k T τ/m", "Put this in the place of v²/3."],
    ["D = μ k T", "τ/m is the mobility: the drift speed for each unit of force.", "Look at the piece τ/m. Where have we met it?"],
  ], "In words: how quickly it wanders is how easily it is dragged, times kT. Everything about the collisions has gone into μ. The only other thing that counts is the temperature. This is far more general than the way we found it, and the next screen shows why."),
  work("A second road, with no collisions in it", [
    "Pull on the molecules toward the floor of a closed box, each with the force F. They pile up, thick at the bottom and thin at the top. After a while nothing changes any more. But the pull has not stopped. So what keeps them from all sinking to the floor?",
    { kind: "free", shows: "Molecules piled up in a closed box", alt: "A closed box with molecules. They are crowded at the bottom, and there are fewer and fewer toward the top. A dotted level line runs across the box. At this level an arrow n mu F points down and an equally long arrow D d n d x points up.", parts: [
      { line: [[0, 0], [4, 0], [4, 4.6], [0, 4.6]], closed: true, fill: true, tone: "quiet", name: "box" }, ...many(46).map((i): Part => ({ dot: [0.2 + 3.6 * spread(i), 0.16 - 1.45 * Math.log(1 - 0.95 * share(i, 46))], tone: "blue", size: 1.25, name: "pile" })),
      { line: [[-0.2, 1.5], [7, 1.5]], dash: true, name: "level" }, { arrow: [[5, 1.5], [5, 0.2]], tone: "purple", weight: "thick", name: "drift" }, { text: "n μ F", at: [5, -0.2], tone: "purple", name: "drift" }, { arrow: [[6.3, 1.5], [6.3, 2.8]], tone: "orange", weight: "thick", name: "diffusion" }, { text: "D dn/dx", at: [6.3, 3.2], tone: "orange", name: "diffusion" }, { arrow: [[-0.6, 0], [-0.6, 1.5]], weight: "thin", label: "x", side: "left", name: "height" },
    ] },
  ], [
    ["The drift down is n μ F", "Each molecule drifts down with the speed μ F. So in one second all those closer than μ F come through a square meter, and that is n of them for each cubic meter. Count them at any level, such as the dotted line on the board.", point("+drift", "level")],
    ["The diffusion up is D dn/dx", "The pile is thicker below. So there is a flow from many to few, and that is up. Here x is the height, and we count the steepness of the pile as a plain positive number.", point("+diffusion", "level", "pile", "height")],
    ["The two must be exactly balanced: n μ F = D dn/dx", "Otherwise the pile would still be changing. So the two arrows are equally long.", point("drift", "diffusion")],
    ["For this pile the steepness dn/dx is n F/(k T)", "The pile goes as e^(−energy/kT). This is Boltzmann's law. A step dx higher costs the energy F dx more, force times distance. So n loses the share F dx/(k T) of itself, as in the slice of air on the mountain. Divide by dx.", "By what share does n shrink for a small step dx upward?", point("pile")],
    ["D = μ k T", "Put it into the balance: n μ F = D n F/(k T). Now n and F cancel, and we multiply by kT."],
  ], "We never said what holds the molecules back. It may be hits, or a thick liquid, or anything else. As long as the drift goes as the force, the two numbers belong together."),
  read("What Einstein did with it",
    "It holds for ions in air, sugar in water, or a speck of dust. Einstein used it in 1905. Drag a grain through water to get μ, watch it wander to get D, and you can work out k.",
    "You have met this result before. Put D = μ k T into width² = 2 D t, and it says 2 μ k T t. That is the wandering grain of two lessons ago, where we wrote 2 k T t divided by the drag. (That drag is one divided by our μ, so the two are the same.) A grain a thousandth of a millimeter wide should wander about 7 thousandths of a millimeter in a minute, and that is what one sees.",
    "And now you know how the ultracentrifuge gets its μ. Let the protein spread in still water, measure D, and divide by kT."),
  ask("You find a liquid in which a certain molecule is dragged along only a tenth as easily as in water, at the same temperature. How fast does it diffuse there?", 0, [["With a tenth of the D it has in water", "Right. D = μ k T, so at the same temperature the two always go together."], ["The same, since nobody is pulling on it when it diffuses", "The same collisions that hold it back when it is pulled also break up its free wandering."], ["You cannot tell without knowing the shape of the molecule", "The shape matters for μ, but you already know μ. The relation between the two holds for any shape."]]),
  read("Carrying heat",
    "After electricity and smells, a gas can carry a third thing: heat. It moves in the same way. Molecules from the hot side cross our imaginary wall carrying more energy, and those from the cold side carry less. As many cross one way as the other, so the gas itself does not move. But the two kinds of travelers carry different loads.",
    { kind: "free", shows: "Molecules that cross a line from the hot and from the cold side, with their loads", rough: "The difference between the loads is drawn much too large.", alt: "A gas that is hot on the left and cold on the right, with an upright dotted line between them. Three molecules cross the line from left to right, and each brings four gold blocks of energy. Three others cross from right to left, and each brings only two. Below, an orange arrow, heat, leads from the hot side to the cold one.", parts: [
      { line: [[-3.6, 0], [0, 0], [0, 3.6], [-3.6, 3.6]], closed: true, fill: true, tone: "orange", weight: "none", name: "hot" }, { line: [[0, 0], [3.6, 0], [3.6, 3.6], [0, 3.6]], closed: true, fill: true, tone: "blue", weight: "none", name: "cold" }, { line: [[0, -1.1], [0, 3.9]], dash: true, name: "line" },
      { text: "hot", at: [-1.8, 4], tone: "orange", name: "hot" }, { text: "cold", at: [1.8, 4], tone: "blue", name: "cold" },
      ...many(3).flatMap((i): Part[] => {
        const [y, below] = [3.25 - 1.18 * i, 2.66 - 1.18 * i];
        const load = (x: number, up: number): Part => ({ line: [[x, up - 0.17], [x + 0.34, up - 0.17], [x + 0.34, up + 0.17], [x, up + 0.17]], closed: true, fill: true, tone: "gold", weight: "thin", name: "loads" });
        return [
          { arrow: [[-1.35, y], [1.1, y]], tone: "orange", name: "from hot" }, { dot: [-1.35, y], tone: "orange", size: 1.7, name: "from hot" }, ...many(4).map((k) => load(-2.02 - 0.4 * k, y)),
          { arrow: [[1.35, below], [-1.1, below]], tone: "blue", name: "from cold" }, { dot: [1.35, below], tone: "blue", size: 1.7, name: "from cold" }, ...many(2).map((k) => load(1.68 + 0.4 * k, below)),
        ];
      }),
      { arrow: [[-1, -0.7], [1, -0.7]], tone: "orange", weight: "thick", label: "heat", side: "right", name: "heat" },
    ] },
    "On the board the gold blocks are the energy that a molecule carries. Three cross each way. But each one from the hot side brings four blocks, and each one from the cold side only two. What is left over is a flow of heat, the orange arrow.",
    "The flow of heat through each square meter is",
    "−κ dT/dx",
    "Here dT/dx is the steepness of the temperature, how many degrees it changes for each meter. The number κ (kappa) is called the thermal conductivity. The minus sign says that heat goes from hot to cold. What is κ for a gas?"),
  work("The same sum with heat in it", [
    "It is the same sum as before, with the heat that each molecule carries put in. Let c be the energy that one molecule takes up for each degree.",
  ], [
    ["½ n v molecules cross from each side in a second", "As before. This time n counts all the molecules, and as many go one way as the other."],
    ["The temperatures they bring differ by 2 l dT/dx", "Each molecule brings the temperature of the place where it had its last hit. That is one l away, on either side. So the two places are 2 l apart, and we multiply by the change for each meter."],
    ["So their loads differ by c × 2 l dT/dx", "c for each degree of difference.", "How much more energy does a molecule from the hot side carry?"],
    ["½ n v × c × 2 l dT/dx = n c v l dT/dx", "The number that crosses, times the difference in the load. The half and the 2 cancel, as they did before."],
    ["κ = n c v l/3", "The third is there because most of them fly at a slant, as before."],
  ], "In words: how many carriers there are, how much each one carries for a degree, how fast it goes, and how far it brings its load."),
  work("Going deeper: put in the numbers for air", [
    "n is 2.5 × 10²⁵ in a cubic meter, v is 500 m/s and l is 70 nm. Only c is missing. How much energy does a molecule of air take up for each degree?",
  ], [
    ["c = k/(γ − 1)", "You know this from the lesson “Atoms in crowds”. There kT was γ − 1 times the energy of a molecule. So the energy is k T divided by γ − 1, and for one degree more it grows by k/(γ − 1)."],
    ["c = k/0.4 = 5/2 k = 3.45 × 10⁻²³ J for each degree", "γ is the number that tells how a gas answers a quick squeeze, 1.4 for air. And k is 1.38 × 10⁻²³."],
    ["n c = 2.5 × 10²⁵ × 3.45 × 10⁻²³ = 860", "So a cubic meter of air takes 860 joules for each degree."],
    ["v l = 500 × 7 × 10⁻⁸ = 3.5 × 10⁻⁵", "The speed times the free path."],
    ["κ = 860 × 3.5 × 10⁻⁵ ÷ 3 = 0.010", "In watts per meter per degree."],
  ], "The next screen compares that with what is measured."),
  read("What the number means, and what is missing",
    "One molecule of air takes up c = 5/2 k for each degree. (In the lesson “Atoms in crowds” kT was γ − 1 times the energy of a molecule, so c is k/(γ − 1), and for air γ − 1 is 0.4.) With that our formula gives 0.010 watts per meter per degree. The measured value is 0.026. The size is about right.",
    "What does 0.026 mean? Think of a layer of still air 1 cm thick, with 20 degrees of difference between its two sides. That is a steepness of 2,000 degrees for each meter. So 0.026 × 2,000 = 52 watts go through each square meter, about as much as one old light bulb gives. That is why a wool sweater keeps you warm: it holds still air.",
    "Why did we get only 0.010? Much of what is missing is that the fast molecules carry more energy than the others and also fly farther with it. We multiplied an average load by an average distance. But the largest loads travel the longest ways, and our single average speed hides that.",
    "(In a metal, wandering electrons carry most of the heat in the same manner, which is why a metal spoon gets hot so soon.)"),
  work("Now something strange", [
    "What happens to κ when we pump out half of the gas? Half as many carriers should bring half as much heat. Look at the formula κ = n c v l/3.",
    { kind: "pair", names: ["All the gas", "Half of it"], alt: "Two boxes. In the first are six molecules, and each makes a flight of the length l. In the second there are only three, and each makes a flight of 2 l. Laid end to end, the flights in both boxes are equally long.",
      left: { kind: "free", shows: "Six molecules with short flights", parts: [{ line: [[0, 0], [2.7, 0], [2.7, 3.6], [0, 3.6]], closed: true, weight: "thin", name: "box" }, ...([[0.3, 3.2], [1.35, 2.62], [0.2, 2.04], [1.45, 1.46], [0.5, 0.88], [1.3, 0.3]] as const).flatMap(([x, y], i): Part[] => [{ arrow: [[x, y], [x + 1, y]], tone: "orange", name: "flights", ...(i === 0 && { label: "l", side: "below" }) }, { dot: [x, y], tone: "blue", size: 1.7, name: "molecules" }])] },
      right: { kind: "free", shows: "Three molecules with flights twice as long", parts: [{ line: [[0, 0], [2.7, 0], [2.7, 3.6], [0, 3.6]], closed: true, weight: "thin", name: "box" }, ...([[0.3, 3.2], [0.45, 1.75], [0.25, 0.3]] as const).flatMap(([x, y], i): Part[] => [{ arrow: [[x, y], [x + 2, y]], tone: "orange", name: "flights", ...(i === 0 && { label: "2 l", side: "below" }) }, { dot: [x, y], tone: "blue", size: 1.7, name: "molecules" }])] } },
  ], [
    ["The mean free path is l = 1/(n σ)", "From the tube. (We leave out the √2, which changes nothing here.) So with half the molecules each flight is twice as long.", point("left.flights", "left.molecules", "+right.flights", "right.molecules")],
    ["So n l = 1/σ, and n disappears", "Multiply both sides by n. κ holds the number of carriers times the length of their flights. If one goes up, the other goes down by the same factor. Six flights of l come to the same as three of 2 l.", "Double n, and l is halved. What does the product n l do?", point("left.flights", "right.flights", "left.molecules", "right.molecules")],
    ["κ = c v/(3 σ)", "Put 1/σ in the place of n l."],
  ], "The conductivity of a gas should not depend on how dense it is. Half as many carriers, but each one brings its load twice as far."),
  read("Only the temperature counts",
    "The formula κ = c v/(3 σ) says that it depends only on the temperature: hotter molecules are faster, and v grows as the square root of T. (Measured, it climbs somewhat faster than that. Real molecules are a little soft, and quick ones are harder to turn aside, so σ shrinks with heat.)",
    "Maxwell found that the inner friction of a gas should do the same. What is that? Let one layer of gas slide over another, as on the board. Molecules wander from the fast layer into the slow one and speed it up, and others wander back and slow the fast one down.",
    { kind: "free", shows: "Two layers of gas, one over the other", alt: "Two layers of gas, one over the other. Both slide to the right. A long arrow shows that the upper one is fast, a short arrow that the lower one is slow. An orange molecule goes down from the fast layer into the slow one, and a blue one goes up from the slow layer into the fast one. Each still has the speed of the layer it came from.", parts: [
      { line: [[0, 1.9], [8, 1.9], [8, 3.8], [0, 3.8]], closed: true, fill: true, tone: "orange", weight: "none", name: "fast" }, { line: [[0, 0], [8, 0], [8, 1.9], [0, 1.9]], closed: true, fill: true, tone: "blue", weight: "none", name: "slow" }, { line: [[0, 1.9], [8, 1.9]], dash: true, name: "border" },
      { arrow: [[0.4, 3.3], [3.2, 3.3]], tone: "orange", weight: "thick", name: "fast" }, { text: "fast", at: [1.8, 2.75], tone: "orange", name: "fast" }, { arrow: [[0.4, 0.5], [1.6, 0.5]], tone: "blue", weight: "thick", name: "slow" }, { text: "slow", at: [1, 1.1], tone: "blue", name: "slow" },
      { dot: [3.9, 2.9], tone: "orange", size: 1.9, name: "down" }, { arrow: [[3.9, 2.9], [6, 0.8]], tone: "orange", name: "down" }, { dot: [6.4, 0.9], tone: "blue", size: 1.9, name: "up" }, { arrow: [[6.4, 0.9], [7.3, 3]], tone: "blue", name: "up" },
    ] },
    "So the two layers drag on each other. It is our sum once more. This time each molecule carries not heat but momentum, and n drops out again.",
    "So a disc that swings back and forth close to another one should come to rest as quickly in thin air as in ordinary air. Maxwell doubted it, so he and his wife Katherine tested it, and it was true."),
  ask("Two glass panes stand 5 mm apart with air between them. You pump out nine tenths of the air. By how much does the heat carried by the air go down?", 0, [["Hardly at all", "Right. A tenth of the carriers, but each one flies ten times as far. The free path is now 0.7 thousandths of a millimeter, which is still far less than the gap."], ["To about a tenth, since a tenth of the carriers are left", "You have forgotten that each of them now carries its load ten times as far before it is stopped."], ["To about a hundredth, since both the number and the flights matter", "Both matter, but they pull in opposite directions. Fewer molecules mean longer flights."]]),
  graph("Then how does a thermos flask work?", "A thermos has two walls with a gap between them, and most of the air is pumped out of the gap. The scale at the bottom counts powers of ten, so 5 is ordinary air and each step left is ten times less.", "thermos", "For the first steps nothing happens, just as the theory says. Then the mean free path becomes as long as the gap. For a gap of 5 mm that takes about 70,000 times less air, because 5 mm is about 70,000 times 70 nanometers. That is near 0 on the scale. Now a molecule flies straight from wall to wall and cannot bring its load any farther than that. From there on, fewer molecules do mean less heat. So a poor vacuum is no use at all, and a good one is excellent. What is left is heat that crosses as light, which needs no gas. That is why the walls are also coated like mirrors."),
  read("Good over short distances",
    "Last, a look at living things. A small molecule in water has D of about 10⁻⁹ m² per second. Put that into t = width²/(2 D), as with the smell. A living cell is a hundredth of a millimeter wide, and that is 10⁻⁵ m. So the molecule crosses it in 10⁻⁵ × 10⁻⁵ ÷ (2 × 10⁻⁹) = 0.05 seconds, a twentieth of a second. And the trip is free: heat does the moving, and the cell pays nothing.",
    "A meter is 100,000 times as far. That takes 100,000 × 100,000 or ten billion times as long. To wander one meter would take the molecule some 16 years. So diffusion is excellent over the width of a cell and hopeless over the length of a body.",
    "That is why very small creatures can live without blood, and why you need a heart, lungs with a huge folded surface, and vessels close to every cell. The blood carries oxygen bodily over the long way. It is pumped, so twice as far takes only twice as long, and not four times. Diffusion does the last hundredth of a millimeter."),
  ask("Flatworms have no lungs and no blood vessels. Some grow longer than your hand, yet all the big ones are flat and thin. Why?", 1, [["A thick worm would be too heavy to move", "Elephants are far heavier, and they walk. Weight is not what stops a worm this small."], ["Oxygen reaches their cells only by diffusion, which fails over long distances", "Right. In a thin body every cell is close to the skin, however long the worm is. A thick one would run out of oxygen in the middle."], ["A flat body lets oxygen diffuse faster", "D is the same in a flat worm and a thick one. What changes is how far the oxygen has to go. (Insects do it another way, with fine air tubes. Whether those tubes are what keeps insects small is still argued about.)"]]),
], ["Hits come at random: the share not yet hit falls as e^(−t/τ).", "The mean free path is l = 1/(n σ), about 70 nm in air.", "A steady force gives a steady drift, v = μ F with μ = τ/m. Ohm's law follows from it.", "Diffusion flows from many to few, J = −D dn/dx, with D about l v/3.", "Width² = 2 D t, so the spread grows as the square root of time: good for cells, useless for bodies.", "Dragging and wandering are linked: D = μ k T.", "A gas carries heat equally well at any density, until the free path is as long as the gap."]);
