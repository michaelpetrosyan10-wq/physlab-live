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

export const LESSON = lesson("diffusion", "Diffusion", "How long until you smell the coffee?", "Learn how far a molecule flies between collisions, and how that one length explains spreading smells, currents in a gas and the thermos flask.", 106, [
  read("Fast molecules, slow smells",
    "Someone opens a bag of coffee on the other side of the room. The molecules in air move at about 500 meters a second, so the smell ought to cross 5 meters in a hundredth of a second. It doesn't, of course. When people first proposed that a gas is a crowd of flying molecules, this was one of the objections they had to face, and it was a good one. If the molecules are really that fast, what's holding them up?",
    "The answer is that they keep running into each other. A molecule in air gets about 70 nanometers, which is 70 billionths of a meter, before it hits another one and bounces off in a new direction. In the drawing, the blue line is the path of one molecule and the gold dots are the molecules it hit. After all that flying, the orange arrow is as far as it got.",
    { kind: "free", shows: "The path of one molecule", rough: "The molecules are drawn much too large.", alt: "The path of one molecule: 19 straight flights, some long and some very short. At the end of each it has hit another molecule and goes off in a new direction. An orange arrow leads straight from the start to the end. It is much shorter than all the flights together.", parts: [
      { line: ROOM, tone: "blue", name: "way" }, ...ROOM.slice(1, -1).map((at): Part => ({ dot: at, tone: "gold", size: 1.7, name: "others" })),
      { arrow: [[0, 0], last(ROOM)], tone: "orange", weight: "thick", name: "leftover" }, { dot: [0, 0], size: 1.5, label: "start", name: "start" }, { dot: last(ROOM), size: 1.5, label: "end", name: "end" },
    ] },
    "This is a random walk, like the one the grain in water took in the lesson on Brownian motion. The molecule is always in a hurry, but most of what it gains it soon loses again.",
    "So the thing to find out is how often a molecule gets hit and how far it flies in between. Once we know that, we can work out how long the coffee takes. We'll also find out, almost for free, how a gas carries electricity and how it carries heat."),
  read("How long until the next hit?",
    "Follow one molecule and mark the moment of every hit on a line, like the orange dots in the drawing. They come at irregular times, some close together and some far apart. We'll call the average time between hits τ, the Greek letter tau.",
    { kind: "free", shows: "Hits along a line of time", alt: "A line of time that runs to the right, with nine orange dots on it for the hits. The gaps between them are very uneven. A bar below shows the average gap, tau. At a purple mark between two hits a clock is started. A purple arrow leads from there over the time t. The next hit comes a little later.", parts: [
      { arrow: [[-0.4, 0], [8.7, 0]], weight: "thin", name: "time" }, { text: "time", at: [7.9, -0.5], name: "time" }, ...[0, 0.4, 2.1, 2.3, 3.2, 5.5, 6.1, 7.5, 8].map((x, i): Part => ({ dot: [x, 0], tone: "orange", size: 1.6, name: "hits", ...(i === 1 && { label: "hits", side: "above" }) })),
      { span: [[0.75, -0.75], [1.75, -0.75]], label: "τ on average", side: "below", name: "average" },
      { line: [[3.6, -0.3], [3.6, 0.95]], tone: "purple", name: "clock" }, { text: "clock starts", at: [2.15, 0.85], tone: "purple", name: "clock" }, { arrow: [[3.6, 0.6], [5, 0.6]], tone: "purple", label: "t", side: "above", name: "t" },
    ] },
    "In air, τ is about 0.14 billionths of a second. That fits the numbers we already have: if you cut the 500 meters a molecule flies each second into pieces of 70 nanometers, you get about 7 billion flights, and so 7 billion hits, every second.",
    "But the average doesn't tell you what any one flight will do. So let's ask a sharper question. Start a clock at any moment you like, such as the purple mark. What is the chance P that after a time t the molecule still hasn't been hit?"),
  work("Count those who are left", [
    "Chances are easier to think about in a crowd. Take 10,000 molecules and start the clock for all of them at once. Some get hit right away and some last a long time, and the fraction that's still untouched after a time t is the chance P we're looking for.",
  ], [
    ["In a time of τ/100 the chance of a hit is 1/100", "Over a long time a molecule gets one hit for every τ. So if you cut that time into pieces of τ/100, one piece in a hundred has a hit in it."],
    ["In any tiny extra time dt the chance of a hit is dt/τ", "The same reasoning works for any short time: the chance is whatever fraction of τ it is."],
    ["After τ/100 there are 9,900 left", "One percent of the 10,000 have been hit.", "How many of the 10,000 are still unhit after the first hundredth of τ?"],
    ["After the next one there are 9,801", "We lose one percent again, but it's one percent of the 9,900 that were left, so this time it's 99 molecules instead of 100."],
    ["Each piece multiplies the share by 1 − dt/τ", "In every short time dt, the fraction dt/τ of the survivors drops out, and the rest go on to the next one."],
    ["1 − dt/τ ≈ e^(−dt/τ)", "We'd like to multiply a huge number of these factors, and that's easy with powers of e, the number 2.718. In the lesson “Numbers that turn” we saw that e^s is very nearly 1 + s when s is small."],
    ["P = e^(−t/τ)", "When you multiply powers of e, the exponents add, and all the little dt's add up to t."],
  ], "Anything that loses the same fraction in every equal step falls off as an exponential. The air gets thinner up a mountain in the same way, except that there the steps were in height and here they're in time."),
  read("No memory",
    "Let's see what that means in numbers. After one τ, 1 ÷ 2.718, or 37 percent, of the molecules still haven't been hit. After two τ it's 37 percent of that, which is 13.5 percent, and after three it's 5 percent.",
    { kind: "curves", x: [0, 4.4], y: [0, 1.15], names: ["t", "not yet hit"], alt: "A graph of the share that has not been hit against the time t. The curve starts at 1, when nobody has been hit, and falls ever more slowly. After one tau it is at 37 percent, after two at 13.5 percent, after three at 5 percent.",
      curves: [{ of: "exp(-x)", tone: "blue", name: "share" }], ticks: { x: [[1, "τ"], [2, "2 τ"], [3, "3 τ"]], y: [[1, "1"]] }, marks: [{ x: 0, name: "start" }, { x: 1, label: "37%" }, { x: 2, label: "13.5%" }, { x: 3, label: "5%" }] },
    "There's something important hiding in this curve. We assumed that the chance of a hit in the next moment is always dt/τ, no matter how long the molecule has already been flying. Is that fair? It is, because a hit depends on what's ahead of the molecule. The others are scattered there at random, and they have no idea how long this one has been on its way.",
    "So the molecule has no memory. If it's been lucky for a while, that doesn't make a hit overdue, and it doesn't make one less likely either. At every moment it's as if the flight had only just begun. We're going to use this again and again."),
  ask("The average time between hits is τ. A certain molecule has already flown for 3τ without a hit. How much longer will it fly, on average?", 1, [["Hardly any time. It's long overdue", "That's the gambler's mistake. Neither this molecule nor the ones ahead of it keep any record of its luck."], ["Another τ", "Right. The chance of a hit in the next moment is always dt/τ, whatever happened before."], ["Another 3τ, since it's clearly a lucky one", "Its luck so far tells you nothing about what's ahead. The other molecules are scattered in front of it just as they were at the start."]]),
  read("How far does it get?",
    "Now that we know about the time between hits, the distance is easy. Multiply the average time by the average speed v, and you get the average distance a molecule flies between hits. It's called the mean free path:",
    "l = v τ",
    "In air that's 500 meters a second times 0.14 billionths of a second, or 70 billionths of a meter.",
    "So far, though, you've had to take my word for τ. It would be better to work out l from the size of the molecules, and then we'd get τ along with it. Imagine running through a forest with your eyes closed. You'll get farther if there are fewer trees, and you'll get farther if the trees are thin. We should be able to turn that into a formula."),
  work("A molecule sweeps out a tube", [
    "Treat the molecules as little balls of radius r, with n of them in every cubic meter. To make life simple, we'll hold all of them still except one, the blue one in the drawing, which flies straight ahead. Which of the others will it hit?",
    { kind: "free", shows: "A flying ball and two others", alt: "A blue ball flies to the right along a dotted line. One gold ball has its center closer to this line than two radii. The place where the blue ball touches it is drawn dotted, and from center to center it is 2 r. Another gold ball has its center farther away than two radii, and the blue one passes it. Two lines at the distance 2 r on both sides of the path are the walls of a tube. Its round end has the area sigma.", parts: [
      { line: [[0, 1.6], [8.4, 1.6]], tone: "orange", name: "tube" }, { line: [[0, -1.6], [8.4, -1.6]], tone: "orange", name: "tube" }, { circle: [8.4, 0], r: [0.5, 1.6], fill: true, tone: "orange", name: "end, tube" }, { text: "σ", at: [9.35, 0], tone: "orange", name: "end" },
      { line: [[0, 0], [8.4, 0]], dash: true, tone: "quiet", name: "path" },
      { circle: [2.3, -2.25], r: 0.8, fill: true, tone: "gold", name: "passed" }, { dot: [2.3, -2.25], tone: "gold", name: "passed" }, { text: "passed", at: [4.3, -2.35], tone: "gold", name: "passed" },
      { circle: [6.2, 0.9], r: 0.8, fill: true, tone: "gold", name: "hit" }, { circle: [4.877, 0], r: 0.8, dash: true, tone: "blue", name: "hit" }, { line: [[4.877, 0], [6.2, 0.9]], weight: "thick", tone: "purple", name: "hit" }, { dot: [4.877, 0], tone: "blue", name: "hit" }, { dot: [6.2, 0.9], tone: "gold", name: "hit" }, { text: "2 r", at: [4.8, 1.21], tone: "purple", name: "hit" },
      { circle: [0, 0], r: 0.8, fill: true, tone: "blue", name: "flying" }, { dot: [0, 0], tone: "blue", name: "flying" }, { arrow: [[0.8, 0], [2.4, 0]], tone: "blue", name: "flying" },
      { span: [[0, 1.6], [8.4, 1.6]], away: 14, label: "l", name: "length" },
    ] },
  ], [
    ["Two of them touch when their centers come within 2 r", "Each ball contributes one radius, just as the centers of two coins that touch are two radii apart.", point("hit")],
    ["So a flying molecule sweeps out a tube of radius 2 r, and it hits anything whose center is inside", "Now we can forget about the size of the others and just look at their centers, because their size is already counted in the 2 r. The lower ball sticks into the tube, but its center is outside, so the blue one slips past.", point("tube", "passed", "flying")],
    ["The area of the end of the tube is σ = π (2 r)²", "It's a circle of radius 2 r. This area is called the collision cross-section, written with the Greek letter sigma, and it tells you how big a target the molecules make for each other.", point("end")],
    ["A tube of length l holds n σ l of them", "The volume of the tube is σ l, and there are n centers in each cubic meter.", point("tube")],
    ["The average flight ends when that number is one: n σ l = 1", "If 10 meters of tube held 10 centers, there would be a hit every meter on average. So the average flight is as long as the piece of tube that holds one center.", "How many centers does the tube of one average flight hold?", point("+length", "hit")],
    ["l = 1/(n σ)", "Divide both sides by n σ."],
  ], "It's just what the forest told us: the flights are short when the molecules are big or crowded. The tube does change direction at every hit, but a bent tube has practically the same volume as a straight one, so the count still holds."),
  read("How a cross-section is measured",
    "That formula also lets you measure the size of something you can't see. To see how, let's follow a molecule by distance instead of by time. In each thin slice dx of gas the chance of a hit is n σ dx, which is dx/l, no matter what happened before. That's the same situation we had with time, so the fraction that gets as far as x without a hit must be",
    "e^(−x/l)",
    { kind: "free", shows: "A beam of particles in a box of gas", alt: "Eight particles fly into a box of gas from the left. Five of them are stopped inside, each at a different depth. Three come out on the right, which is about 37 percent.", parts: [
      { line: [[0, 0], [6, 0], [6, 4.2], [0, 4.2]], closed: true, fill: true, tone: "gold", weight: "thin", name: "gas" }, { text: "gas", at: [3, 4.65], tone: "gold", name: "gas" },
      ...BEAM.flatMap((far, i): Part[] => (far > 6 ? [{ arrow: [[-1.4, 0.35 + 0.5 * i], [7.4, 0.35 + 0.5 * i]], tone: "blue", weight: "thin", name: "through" }] : [{ line: [[-1.4, 0.35 + 0.5 * i], [far, 0.35 + 0.5 * i]], tone: "blue", weight: "thin", name: "stopped" }, { dot: [far, 0.35 + 0.5 * i], tone: "orange", size: 1.7, name: "stopped" }])),
      { text: "beam", at: [-0.85, 4.65], tone: "blue", name: "beam" }, { text: "37%", at: [7, 4.65], tone: "blue", name: "through" }, { span: [[0, 0], [6, 0]], away: -12, label: "2 m", name: "length" },
    ] },
    "Now shoot a beam of particles into a box of gas and count how many make it out the other side. In the drawing, 3 out of 8 do. Suppose the box is 2 meters long and 37 percent get through. Since 37 percent is e^(−1), the box must be exactly one l long. You also know how crowded the gas is, which is n, so σ = 1/(n l) gives you the size of the targets. People measured the nuclei of atoms in the same way, by counting what gets through."),
  number("In air there are about 2.5 × 10²⁵ molecules per cubic meter, and σ is about 4 × 10⁻¹⁹ m². What is the mean free path from this simple formula, in nanometers? (1 nm is 10⁻⁹ m.)", 100, "nm", "Multiply n by σ, then divide 1 by the result.", "n σ is 10⁷ per meter, so l = 10⁻⁷ m = 100 nm. That's a bit more than the 70 nm I promised, because we held the other molecules still. They're really moving too, and that makes hits more frequent by a factor of √2."),
  work("Going deeper: why the others' motion counts", [
    "Where does that √2 come from? The other molecules fly just as fast as ours, and what decides how often two of them meet is how fast they move relative to each other.",
    { kind: "free", shows: "The velocities of two molecules", points: { O: [0, 0], one: [2, 2], two: [2, -2] }, alt: "The arrows v₁ and v₂ start at one point. They are equally long and at right angles. The arrow w leads from the tip of v₂ to the tip of v₁. It is 1.41 times as long as each of them.", parts: [
      { arrow: "O one", label: "v₁", tone: "blue", weight: "thick" }, { arrow: "O two", label: "v₂", tone: "gold", weight: "thick" }, { angle: "one O two", name: "square" }, { arrow: "two one", label: "w", tone: "orange", weight: "thick", side: "right" },
    ] },
    "Two molecules can be flying at any angle to each other. The drawing shows the case in the middle, a right angle.",
  ], [
    ["w = v₁ − v₂", "This is the velocity of one molecule as seen from the other. We used the same w in the lesson on gases.", point("v₁", "v₂", "+w")],
    ["w² = v₁² + v₂² − 2 v₁ · v₂", "Square both sides. The last term has a dot product in it, which is positive when the two fly in roughly the same direction and negative when they fly in roughly opposite directions."],
    ["average of w² = v² + v² = 2 v²", "The two directions have nothing to do with each other, so the dot product is positive as often as it's negative, and it averages to zero.", "What does the piece with the dot product average to?", point("square", "v₁", "v₂")],
    ["w = √2 v", "Take the square root. The others come at our molecule 1.41 times as fast as it flies itself.", point("w")],
    ["So there are √2 times as many hits in each second", "Relative to the others, our molecule sweeps out its tube √2 times as fast, so it meets √2 times as many centers."],
    ["l = 100 nm ÷ 1.41 = 71 nm", "It still flies only its own 500 meters each second, but now that distance is cut into √2 times as many flights."],
  ], "So the full formula is l = 1/(√2 n σ). To get a feeling for it, blow an air molecule up from 0.37 nanometers to the size of a cherry, 2 cm across. It would fly about 4 meters before it hit the next cherry."),
  graph("Flying free", "This curve shows what fraction of the molecules is still flying after a certain distance. Lower the pressure and see what happens, and then try making the molecules bigger.", "freepath", "At half the pressure there are half as many molecules in the way, so the flights are twice as long. The width of the molecules matters even more, because the target is an area and goes as the width squared. If you go down to a billionth of an atmosphere, as in a good vacuum tube, the mean free path becomes a billion times 70 nanometers, which is 70 meters. By then the molecules hit almost nothing but the walls."),
  read("Give it a steady pull",
    "We now know how often a molecule gets hit and how far it flies, so let's put that to work. The coffee has to wait a little, because there's an easier problem to do first: what happens if something pulls on a molecule while it's being knocked around?",
    "Ions are perfect for this. They're molecules that have lost an electron or picked one up, so they carry a charge, and an electric field pulls on them while it leaves the ordinary molecules around them alone.",
    "An ion rushes around at some 500 meters a second, in every direction. Without a pull, it would follow something like the dotted path in the drawing, and on average it would get nowhere. The blue path shows the same flights with a pull to the right. Each one is bent just a little, and those little bends add up to the orange arrow.",
    { kind: "free", shows: "The path of an ion with and without a pull", rough: "The bends are drawn far too strong.", alt: "The path of an ion through a gas, drawn twice. The dotted path is without a pull: straight flights with a new direction after each hit. The blue path has the same flights, but a pull to the right bends each of them a little to the right. At its end the blue path is well to the right of the dotted one, and an orange arrow leads from one end to the other.", parts: [
      { line: FREE, dash: true, tone: "quiet", name: "free" }, { line: PULLED, tone: "blue", name: "pulled" }, ...many(ION.length - 1).map((i): Part => ({ dot: PULLED[8 * (i + 1)], tone: "blue", size: 1.1, name: "pulled" })),
      { dot: [0, 0], size: 1.5, label: "start", name: "start" }, { arrow: [last(FREE), last(PULLED)], tone: "orange", weight: "thick", name: "added" }, { arrow: [[1.3, 0.2], [2.4, 0.2]], tone: "purple", label: "pull", name: "pull" },
    ] },
    "So we can ignore all the rushing around, which averages out to nothing, and ask only what the pull adds to it."),
  work("What the pull adds", [
    "Say an ion of mass m is pulled with a steady force F. On average, how much speed does it have in the direction of the pull?",
  ], [
    ["Between two hits the ion gains speed steadily, at the rate F/m", "This is Newton's law: the acceleration is the force divided by the mass."],
    ["Then comes a hit, and it goes off in any direction at all", "The molecule it runs into could have come from anywhere."],
    ["What it had gained is lost, on average, and it starts again from zero", "Look at a large number of ions that have just been hit. As many are flying along the pull as against it, so their speeds in that direction average to zero.", "What is the average speed in the direction of the pull, just after a hit?"],
    ["Extra speed = F/m × the time since its last hit", "It's been gaining speed at this rate ever since that hit, and whatever happened before it has been wiped out."],
  ], "At any moment, some ions have just been hit and others have been flying for a while. So to get the average speed, we need to know how long ago the last hit was, on average."),
  read("How long ago was the last hit?",
    "It's easier to begin with the next hit. Right after a hit, the average wait for the next one is τ. But the molecule has no memory, so the average wait is τ from any other moment too, no matter how long it's been flying. That's the blue arrow in the drawing.",
    { kind: "free", shows: "Now, the last hit and the next one", alt: "The line of time with orange dots for the hits. Between two of them stands a mark, now. A blue arrow leads from it to the right, to the next hit. A purple arrow leads from it to the left, to the last hit. Both are drawn with the length tau, their average.", parts: [
      { arrow: [[-3.6, 0], [4.1, 0]], weight: "thin", name: "time" }, { text: "time", at: [3.65, -0.42], name: "time" }, ...[-3.1, -2.7, -1.5, 1.5, 2.1, 2.9].map((x): Part => ({ dot: [x, 0], tone: "orange", size: 1.7, name: "hits" })),
      { text: "last hit", at: [-1.5, -0.42], tone: "orange", name: "last" }, { text: "next hit", at: [1.5, -0.42], tone: "orange", name: "next" }, { line: [[0, -0.2], [0, 0.95]], label: "now", side: "above", name: "now" },
      { arrow: [[0, 0.45], [1.5, 0.45]], tone: "blue", label: "τ", side: "above", name: "wait" }, { arrow: [[0, 0.45], [-1.5, 0.45]], tone: "purple", label: "τ", side: "above", name: "ago" },
    ] },
    "Now imagine filming all this and running the film backward. The hits still come at random moments, and nothing about their timing would tell you which way the film is running. So in the backward film the average wait for the next hit is also τ. But the next hit in the backward film is the last hit in the real world! So on average, the last hit was a time τ ago, which is the purple arrow.",
    "That gives us the average speed in the direction of the pull, which is called the drift speed:",
    "v = F τ/m",
    "It's the speed the pull adds each second, times how long it's had to work since the last interruption."),
  graph("Gain, lose, gain again", "Here you can watch the extra speed of a single ion as the hits come at irregular moments. Try changing the field and the time between hits.", "driftsaw", "The speed climbs and drops, climbs and drops, but its average stays steady. Did you expect that average to be only half of what the ion gains in a time τ? Many people do. But the long gaps count for more than the short ones, because the ion spends most of its time in them and picks up the most speed there. That turns the half into a whole."),
  work("Why not half of τ?", [
    "That half is worth a closer look, because the argument for it sounds so good. If you drop in at a random moment, you'll land in some gap between two hits, on average halfway through it. So shouldn't the last hit be only half a τ ago?",
    "Let's test it with simple numbers. Suppose there are only two kinds of gaps, with lengths 1 and 3, and equally many of each. The average gap is 2, so the argument says the last hit was 1 ago.",
    { kind: "free", shows: "Short and long gaps in turn along a line of time", alt: "Gaps between hits, drawn as blocks along a line of time: 1, 3, 1, 3. The long blue blocks fill three quarters of the line, the short gold ones a quarter. An arrow from the middle of a long gap back to its beginning is 1.5 long, and one from the middle of a short gap is 0.5 long.", parts: [
      ...[0, 4].flatMap((x): Part[] => [{ line: [[x, 0], [x + 1, 0], [x + 1, 1], [x, 1]], closed: true, fill: true, tone: "gold", weight: "none", name: "short" }, { line: [[x + 1, 0], [x + 4, 0], [x + 4, 1], [x + 1, 1]], closed: true, fill: true, tone: "blue", weight: "none", name: "long" }]),
      { arrow: [[-0.3, 0], [8.7, 0]], weight: "thin", name: "time" }, ...[0, 1, 4, 5, 8].map((x): Part => ({ dot: [x, 0], tone: "orange", size: 1.7, name: "hits" })),
      { span: [[0, 0], [1, 0]], away: -13, label: "1", tone: "gold", name: "short" }, { span: [[1, 0], [4, 0]], away: -13, label: "3", tone: "blue", name: "long" }, { span: [[4, 0], [5, 0]], away: -13, label: "1", tone: "gold", name: "short" }, { span: [[5, 0], [8, 0]], away: -13, label: "3", tone: "blue", name: "long" },
      { arrow: [[4.5, 0.6], [4, 0.6]], tone: "gold", name: "ago" }, { text: "0.5", at: [4.5, 1.35], tone: "gold", name: "ago" }, { arrow: [[2.5, 0.6], [1, 0.6]], tone: "blue", name: "ago" }, { text: "1.5", at: [2.5, 1.35], tone: "blue", name: "ago" },
    ] },
  ], [
    ["One short gap and one long gap last 4 together", "The gold blocks are the short gaps and the blue ones are the long gaps, and the pattern repeats.", point("short", "long")],
    ["You land in the long one 3 times out of 4", "You pick your moment blindly, and the long gaps fill three quarters of the time.", "There are as many short gaps as long ones. In which kind do you find yourself more often?", point("long")],
    ["In a long gap the last hit was 1.5 ago, in a short one 0.5 ago", "On average you do land in the middle of whichever gap you're in. That part of the argument was fine.", point("+ago")],
    ["¾ × 1.5 + ¼ × 0.5 = 1.25", "We weigh each case by how often it happens, and we get more than the 1 we expected."],
  ], "The mistake was to forget that a long gap is easier to land in. Real gaps are much more uneven than 1 and 3, and that lifts the half all the way up to one whole τ. The steps marked “Going deeper” later in the lesson show it exactly. You may know the effect from the bus stop: when buses come at random, it feels as if you always show up during one of the long gaps, and most of the time you really do."),
  read("Force gives speed, not acceleration",
    "Take another look at v = F τ/m. Newton told us that a steady force gives a steady acceleration, and here it gives a steady speed. Is something wrong?",
    "Newton is fine, but the pull isn't the only force. The collisions act as a drag, and the faster the ion drifts, the more momentum it loses in each hit. It settles at the speed where the hits take away as much as the pull puts in, just as a falling skydiver settles at a steady speed."),
  read("How easily it is dragged",
    "It's handy to have one number that tells us how easily something is dragged through its surroundings. That's the drift speed for each newton of force, and it's called the mobility, μ (the Greek letter mu):",
    "μ = τ/m",
    "Then the drift speed is simply v = μ F. Pull twice as hard and the ion drifts twice as fast. It's easy to drag if it's light or if it goes a long time between hits.",
    "One warning: in the lesson on Brownian motion, μ stood for the drag on a grain, meaning the force you need for each unit of speed. Here it's the other way around, 1 divided by that, so a large μ means that it moves easily."),
  number("An ion about as heavy as an average air molecule, 4.8 × 10⁻²⁶ kg, feels a force of 1.6 × 10⁻¹⁵ N. The average time between hits is 1.5 × 10⁻¹⁰ s. What is its drift speed?", 5, "m/s", "Use v = F τ/m: force times τ, divided by mass.", "1.6 × 10⁻¹⁵ × 1.5 × 10⁻¹⁰ ÷ 4.8 × 10⁻²⁶ = 5 m/s. So the ion rushes around at 500 m/s in all directions, and its drift is a hundred times slower than that."),
  read("When one hit is not enough",
    "I have to confess that we cheated a little. We said that a single hit sends the ion off in a completely random direction, and for a heavy ion in a light gas that isn't true. Think of a truck coasting through a hailstorm. Each hailstone barely nudges it, and it would take an enormous number of them to make it forget which way it was going. For an ion like that, τ has to be the time it takes to forget, which is longer than the time between hits.",
    "But v = μ F survives. It even works for a grain of dust or a sugar molecule in water, where so many neighbors are touching it at once that you can't count separate hits at all. They still wipe out whatever the pull has given it, over and over and very quickly, so twice the pull still gives twice the speed. In a case like that μ is hard to calculate, so we measure it: pull with a known force and see how fast it goes."),
  read("The pull need not be electric",
    "The pull can come from anything. Take a tube of water with proteins in it and spin it so fast that everything inside seems 100,000 times heavier than normal. It's the same effect that presses you against the car door in a tight turn, only far stronger. The proteins drift outward through the water, and each kind drifts at its own speed.",
    "That machine is called an ultracentrifuge, and biologists use it to separate large molecules and to weigh them. If you know μ, the drift speed tells you the force on one molecule, and the force tells you its mass, once you allow for the water holding it up a little. But how would you find μ for a protein? You can't very well grab one and pull. There's a beautiful way to do it, and we'll get there before the lesson is over."),
  work("Where Ohm's law comes from", [
    "What do drifting ions look like from the outside? They look like an electric current. Put two metal plates a distance b apart, with gas between them that has some ions in it, and connect a battery of V volts. We also need something that keeps making new ions, such as a flame, or the gas would soon be swept clean.",
    { kind: "free", shows: "Two plates with plus ions between them", alt: "Two upright plates that face each other at the distance b, a plus plate on the left and a minus plate on the right. The area of each is A. Plus ions between them drift to the right. A block of space stands on the right plate. Its depth is v, the distance the ions drift in one second.", view: { turn: 24, lift: 18 }, parts: [
      { line: [[0, 0, 0], [0, 2.4, 0], [0, 2.4, 2.4], [0, 0, 2.4]], closed: true, fill: true, tone: "orange", name: "plates" }, { text: "+", at: [-0.5, 0, 1.2], tone: "orange", name: "plates" },
      ...([[3.7, 2.4], [3.7, 0]] as const).map(([x, y]): Part => ({ line: [[x, y, 0], [5, y, 0], [5, y, 2.4], [x, y, 2.4]], closed: true, fill: true, tone: "gold", weight: "thin", name: "block" })), { line: [[3.7, 0, 2.4], [5, 0, 2.4], [5, 2.4, 2.4], [3.7, 2.4, 2.4]], closed: true, fill: true, tone: "gold", weight: "thin", name: "block" },
      { line: [[5, 0, 0], [5, 2.4, 0], [5, 2.4, 2.4], [5, 0, 2.4]], closed: true, fill: true, tone: "blue", name: "plates, area" }, { text: "−", at: [5.5, 2.4, 1.2], tone: "blue", name: "plates" }, { text: "A", at: [5, 1.9, 2], tone: "blue", name: "area" },
      ...([[1, 0.6, 2.05], [0.9, 1.9, 1.1], [0.95, 0.4, 0.35], [1.5, 0.5, 1], [2.5, 1.5, 1.9], [2.9, 0.7, 0.5]] as const).flatMap(([x, y, z]): Part[] => [{ arrow: [[x, y, z], [x + 1.3, y, z]], tone: "ink", weight: "thin", name: "drift" }, { dot: [x, y, z], sign: "+", size: 0.9, name: "ions" }]),
      ...([[4, 0.4, 1.6], [4.5, 0.5, 1.05]] as const).map((at): Part => ({ dot: [at[0], at[1], at[2]], sign: "+", size: 0.9, name: "ions, arriving" })),
      { span: [[0, 0, 0], [5, 0, 0]], away: -30, label: "b", name: "b" }, { span: [[3.7, 2.4, 2.4], [5, 2.4, 2.4]], away: 9, label: "v", tone: "gold", name: "block" },
    ] },
    "Each ion has a charge q, there are n ions in every cubic meter (the ordinary gas doesn't count), and each plate has an area A. The current I is the charge that arrives at a plate every second. How big is it?",
  ], [
    ["The field is V/b", "V volts means that each coulomb gets V joules of energy on its way across. Energy is force times distance, and the distance is b, so the force on each coulomb is V/b.", point("b", "plates")],
    ["The force on an ion with charge q is F = q V/b", "The field is the force on one coulomb, so we multiply by the charge of the ion.", point("ions")],
    ["The ions drift at v = μ q V/b", "The drift speed is the mobility times the force.", point("drift", "ions")],
    ["All those closer to the plate than v arrive in one second", "In one second each ion drifts a distance v. If the plates happen to be closer together than that, just count for a thousandth of a second instead and multiply by 1,000.", "Which of the ions will reach the plate within the next second?", point("+block", "arriving")],
    ["I = q n A v", "Those ions fill the gold block, which has a volume A v. So there are n A v of them, and each one delivers a charge q.", point("block", "arriving", "area")],
    ["I = (q² n μ A/b) V", "Put in the drift speed. The charge appears twice, because it's what the field pulls on and also what the ion delivers."],
  ], "Usually there are ions of both signs, and they drift in opposite directions. But negative charge moving left does the same thing as positive charge moving right, so the two currents add up."),
  read("A law we did not assume",
    "Everything in the parentheses is fixed once you've chosen the gas and the plates. So the current is proportional to the voltage, which is Ohm's law, and we never put it in. It came out of a crowd of molecules bumping into each other at random.",
    "Ohm's law is usually written V = R I, where R is the resistance. Divide V by our current and you get",
    "R = b/(q² n μ A)",
    "It makes sense when you read it. The resistance goes up if the current has farther to go, and down if there's a wider path, if there are more ions, or if the ions are easier to drag. Electrons in a copper wire follow much the same pattern, though you need quantum mechanics to work out their τ.",
    "It also tells us why a wire gets warm. The battery keeps doing work on the ions, but they don't get faster and faster. At each hit they pass on what they've gained to the molecules around them, which jiggle a little harder. So all the battery's work ends up as heat."),
  read("Backward, and too far",
    "You can also run the formula backward. If you know μ, measuring the current tells you how many ions there are, for example in a flame.",
    "But Ohm's law isn't sacred. We assumed that τ is a fixed number, and that's only true while the drift is slow compared with the random motion. An extra 5 meters a second on top of 500 hardly makes the next hit come any sooner. But if the voltage is so high that the drift gets as fast as the random motion, the hits do come sooner. Then τ depends on the voltage, and the current is no longer proportional to it.",
    "Push the field higher still, and the charges, mostly loose electrons, hit so hard that they knock new electrons out of the molecules. Those get pulled along too and knock out more, and you get a spark."),
  ask("A gas between two plates holds a fixed number of ions. You pump out half of the ordinary gas but leave all the ions in, and the battery stays the same. What happens to the current?", 2, [["It halves, because there's less gas to carry it", "The ordinary molecules don't carry any charge. All they do is get in the way."], ["It stays the same, because the ions are the same", "There are just as many ions, but now they fly twice as long between hits."], ["It doubles", "Right. With half as many obstacles τ is twice as long, so the ions drift twice as fast. Thinner gas gives you more current, odd as that sounds."]]),
  read("Spreading without a push",
    "Now we're ready for the coffee. There's no force this time. All we have is more coffee molecules on the left than on the right, and each of them wanders at random, just as likely to go left as right. So why does the smell move to the right at all?",
    "It's a matter of counting. Suppose there are 100 molecules just to the left of a line and 80 just to the right, and half of each group crosses over. Then 50 go to the right and 40 go to the left, which adds up to a flow of 10 to the right. No molecule prefers the right side. There are just more of them that start on the left.",
    { kind: "free", shows: "Molecules on both sides of a line, and those that cross it", alt: "Ten dots left of a vertical line and eight dots right of it. Each stands for ten molecules. Below, a blue arrow for 50 molecules leads over the line to the right, and a gold one for 40 leads over it to the left. What is left over is a short orange arrow for 10, to the right.", parts: [
      { line: [[-3.4, 0], [3.4, 0], [3.4, 2.1], [-3.4, 2.1]], closed: true, fill: true, tone: "quiet", weight: "none", name: "gas" }, { line: [[0, -2.5], [0, 2.4]], dash: true, name: "line" },
      ...many(10).map((i): Part => ({ dot: [-3.4 + 3.4 * (0.08 + 0.84 * share(i, 10)), 0.25 + 1.6 * spread(i)], tone: "blue", size: 1.6, name: "left" })), ...many(8).map((i): Part => ({ dot: [3.4 * (0.08 + 0.84 * share(i, 8)), 0.25 + 1.6 * spread(i + 3)], tone: "gold", size: 1.6, name: "right" })),
      { text: "100", at: [-1.7, 2.5], tone: "blue", name: "left" }, { text: "80", at: [1.7, 2.5], tone: "gold", name: "right" },
      { arrow: [[-1.25, -0.6], [1.25, -0.6]], label: "50", tone: "blue", weight: "thick", side: "right", name: "over" }, { arrow: [[1, -1.35], [-1, -1.35]], label: "40", tone: "gold", weight: "thick", side: "left", name: "back" }, { arrow: [[0, -2.1], [0.5, -2.1]], label: "10", tone: "orange", weight: "thick", side: "right", name: "flow" },
    ] },
    "This is called diffusion. In the drawing each dot stands for ten molecules. Next we'd like to know how strong the flow is in a real gas."),
  work("Count those who cross", [
    "Imagine a wall of one square meter standing in the gas, which the molecules can pass through freely. The number of coffee molecules in each cubic meter is n, and it falls from left to right, like the slanted line in the drawing. The free path l is still set by the whole crowd, which is nearly all air. To begin with, we'll pretend that everybody flies either straight at the wall or straight away from it.",
    { kind: "curves", x: [0, 5], y: [0, 9], names: ["distance x", "n"], alt: "A graph of n against the distance x. The line falls straight from left to right. A vertical line in the middle is the wall. From two places, one free path l to the left and one to the right of it, arrows lead to the wall. A small triangle between these two places shows how much lower the line is at the right one. It is 2 l wide, and its height is 2 l d n d x.",
      curves: [{ of: "8.4 - 1.4 x", tone: "ink", name: "n" }], slope: { at: 1.5, run: 2, labels: ["", "2 l dn/dx"] },
      also: [
        { line: [[2.5, 0], [2.5, 8.2]], weight: "thick", tone: "ink", label: "wall", side: "above", name: "wall" }, { text: "2 l", at: [2.05, 6.95], tone: "blue", name: "run" },
        { line: [[1.5, 1.1], [1.5, 6.3]], dash: true, tone: "blue", name: "from left" }, { line: [[3.5, 1.1], [3.5, 3.5]], dash: true, tone: "gold", name: "from right" }, { dot: [1.5, 6.3], tone: "blue", size: 1.3, name: "from left" }, { dot: [3.5, 3.5], tone: "gold", size: 1.3, name: "from right" },
        { arrow: [[1.5, 1.1], [2.5, 1.1]], tone: "blue", label: "l", side: "above", name: "from left" }, { arrow: [[3.5, 1.1], [2.5, 1.1]], tone: "gold", label: "l", side: "above", name: "from right" },
      ] },
  ], [
    ["The molecules that cross from the left had their last hit about one l away on the left", "As with the ions, the last hit was a time τ ago on average, and in that time a molecule flies a distance l. So the molecules coming from the left tell us what n is over there, where it's a little higher, and the ones from the right tell us what it is on their side.", point("from left", "from right", "n")],
    ["From each side, ½ n v of them cross in a second", "In a short time dt, only molecules closer than v dt can reach the wall, and half of those are flying toward it. That's ½ n v dt, where n is the value at the place they come from.", point("from left", "from right", "wall")],
    ["The two n differ by 2 l times the steepness", "The two places are 2 l apart, and the steepness dn/dx tells us how much n changes for each meter we go.", "The two places lie one l to the left and one l to the right of the wall. How do you get the difference of the two n from the steepness?", point("+slope", "+run", "+rise")],
    ["½ v × 2 l dn/dx = l v dn/dx", "The flow is the traffic to the right minus the traffic to the left. We're only after its size for now, and we'll take care of the sign in a moment.", point("rise")],
  ], "So the flow would be l v dn/dx if everybody flew straight at the wall. But of course they don't."),
  work("Most of them fly at a slant", [
    "Real molecules come at the wall from all angles. To see what that does, take one whose path is tilted 60° away from the straight direction. The drawing shows its speed on the left and its last flight on the right.",
    { kind: "pair", names: ["Its speed", "Its last flight"], alt: "Two pictures of the same triangle at an upright wall. On the left an arrow v slants up at 60 degrees. Its part straight across the wall is half as long. On the right the path of its last flight, with the length l, slants up to the wall at the same 60 degrees. It began only half of l away from the wall.",
      left: { kind: "free", shows: "The speed of a slanted molecule and its part across the wall", points: { O: [0, 0], A: [1, 0], B: [1, 1.732] }, parts: [{ line: [[1, 2], [1, -0.35]], weight: "thick", name: "wall" }, { arrow: "O B", label: "v", tone: "blue", weight: "thick", side: "left" }, { arrow: "O A", label: "½ v", tone: "orange", weight: "thick", side: "below", name: "part" }, { angle: "A O B", label: "60°" }] },
      right: { kind: "free", shows: "The last flight of a slanted molecule and how far from the wall it began", points: { O: [0, 0], A: [1, 0], B: [1, 1.732] }, parts: [{ line: [[1, 2], [1, -0.35]], weight: "thick", name: "wall" }, { line: "O B", label: "l", tone: "blue", weight: "thick", side: "left" }, { line: "O A", label: "½ l", tone: "orange", weight: "thick", side: "below", name: "part" }, { angle: "A O B", label: "60°" }, { dot: "O", tone: "blue", size: 1.7, name: "l" }] } },
  ], [
    ["Its speed toward the wall is only ½ v", "Only the part of its velocity that points straight at the wall gets it across, and the cosine of 60° is ½.", point("left.v", "left.part")],
    ["It also started closer to the wall: only ½ l away", "It did fly a distance l since its last hit, but along a tilted path, so the same cosine cuts its distance from the wall in half.", point("right.l", "right.part")],
    ["So it adds only ½ × ½ = ¼ as much", "The flow for straight flights was l v, and here both factors are cut in half. So what counts is the square of the cosine.", "It's half as fast toward the wall and started half as far away. How much does it add, compared with one that flies straight?", point("left.part", "right.part")],
    ["So we need the average of the cosine squared", "Molecules fly in all directions, so we have to average this factor over all of them."],
    ["Each direction gets one third of the whole", "Take an arrow of length 1. By Pythagoras, the squares of its three parts (across the wall, sideways and up) add up to 1. No direction is special, so on average each square is one third. It's the same 3 that shows up in the pressure of a gas."],
    ["J = −D dn/dx, with D = l v/3", "J is the number of molecules that cross each square meter every second. We had l v for straight flights, and a third of it is left."],
  ], "The minus sign says that the flow goes downhill, from where there are many to where there are few. If n falls toward the right, dn/dx is negative, and the minus sign turns that into a flow to the right."),
  read("What D says",
    "The number D is called the diffusion coefficient, and it tells you how much flow you get for a given steepness. It's large when molecules fly far or fast, and then things mix quickly. Since it's a distance times a speed, we measure it in square meters per second, or square millimeters per second.",
    "Let's try some easy numbers. Say D is 10 mm² per second, and n drops by 5 molecules per cubic millimeter for every millimeter you go to the right. Then 10 × 5 = 50 molecules cross each square millimeter every second. Make the slope twice as steep and 100 of them do.",
    { kind: "pair", names: ["Gentle", "Twice as steep"], alt: "Two graphs of n against the distance x. In the first the line falls by 5 for each millimeter, and an orange arrow to the right shows a flow of 50. In the second the line falls by 10 for each millimeter, and the arrow for a flow of 100 is twice as long.",
      left: falling(5), right: falling(10) }),
  read("How the hump flattens",
    "So we know the flow at any moment. But what we want for the coffee is how the smell spreads, which means how n changes as time goes by, at every place in the room.",
    "A flow doesn't have to change anything. A river flows past you all day long, and its level stays the same, because as much water arrives as leaves. It's the same with a thin slice of gas. Molecules come in on one side and go out on the other, and the number inside only changes if those two don't match.",
    "The flow depends on the steepness. So they won't match if the steepness is different on the two sides of the slice, in other words, if the curve of n is bent."),
  work("Boxes in a row", [
    "Let's try that with small numbers first. Cut the gas into a row of boxes. Every second, a tenth of the molecules in each box moves to the box on its left, and another tenth moves to the box on its right. We'll watch the orange box in the middle, in three different situations.",
    { kind: "free", shows: "Three times three boxes in a row, drawn as columns as high as the number in them", alt: "Three times three boxes in a row, drawn as columns as high as the number in them. The first three hold 50, 40 and 30, and their tops lie on a straight slope: the middle one stays. The next hold 30, 40 and 30, a hump: the middle one falls. The last hold 50, 40 and 50, a hollow: the middle one grows.", parts: ([[0, "slope", [50, 40, 30]], [4.1, "hump", [30, 40, 30]], [8.2, "hollow", [50, 40, 50]]] as const).flatMap(([x, name, full]): Part[] => [
      ...full.flatMap((n, i): Part[] => [{ line: [[x + 1.1 * i, 0], [x + 1.1 * i + 1, 0], [x + 1.1 * i + 1, n / 16], [x + 1.1 * i, n / 16]], closed: true, fill: true, tone: i === 1 ? "orange" : "blue", weight: "thin", name }, { text: String(n), at: [x + 1.1 * i + 0.5, 0.4], small: true, name }]),
      { line: full.map((n, i): Flat => [x + 1.1 * i + 0.5, n / 16]), tone: "purple", weight: "thick", name }, { text: name, at: [x + 1.6, -0.5], name },
    ]).concat([
      { text: "stays", at: [1.9, 3.75], tone: "orange", name: "stays" }, { text: "falls", at: [5.7, 3.75], tone: "orange", name: "falls" }, { arrow: [[5.7, 3.45], [5.7, 2.75]], tone: "orange", name: "falls" }, { text: "grows", at: [9.8, 3.75], tone: "orange", name: "grows" }, { arrow: [[9.8, 2.7], [9.8, 3.4]], tone: "orange", name: "grows" },
    ]) },
  ], [
    ["50, 40, 30: the middle one gets 5 + 3 and loses 8, so it stays at 40", "It gets a tenth of what each neighbor has, and it gives a tenth of its own 40 to each side. On a straight slope there is a flow, but whatever comes in on one side goes out on the other.", "The boxes hold 50, 40 and 30. How many does the middle one hold a second later?", point("slope", "+stays")],
    ["30, 40, 30: it gets 3 + 3 and loses 8, so it falls to 38", "At the top of a hump it's downhill on both sides, so more molecules leave than arrive.", point("hump", "+falls")],
    ["50, 40, 50: it gets 5 + 5 and loses 8, so it grows to 42", "In a hollow it's the reverse, and the neighbors fill it up.", point("hollow", "+grows")],
    ["Change = 1/10 × ((right − middle) − (middle − left))", "This one line covers all three cases. The first difference is the steepness on the right side of the box, and the second is the steepness on its left side. For the hump they're −10 and 10, so the change is a tenth of −20, which is −2.", point("hump")],
  ], "So the number changes when the steepness is different on the two sides, and that's what we mean by a bend in the curve."),
  work("The same for a thin slice", [
    "Now we can do it for a real gas. Take a slice with a face of one square meter and a tiny thickness dx. The flow at any place is −D times the steepness there.",
    { kind: "curves", x: [0, 6], y: [0, 8.9], names: ["x", "n"], rough: "The slice is drawn much too thick.", alt: "A curve of n that falls to the right, steeply at first and then less and less. An upright slice of the thickness dx is cut out under it. A piece of straight line shows the steepness at its left side, and another, flatter one at its right side. A long arrow leads into the slice from the left, and a shorter one leads out of it on the right.",
      curves: [{ of: "1.5 + 7 exp(-0.5 x)", tone: "blue", name: "n" }],
      also: [
        { line: [[2, 0], [2, 4.075], [2.9, 3.142], [2.9, 0]], closed: true, fill: true, tone: "gold", weight: "thin", name: "slice" },
        { line: [[1, 5.363], [3, 2.788]], tone: "purple", weight: "thick", name: "left steepness" }, { line: [[1.9, 3.963], [3.9, 2.321]], tone: "orange", weight: "thick", name: "right steepness" }, { dot: [2, 4.075], tone: "purple", size: 1.3, name: "left steepness" }, { dot: [2.9, 3.142], tone: "orange", size: 1.3, name: "right steepness" },
        { arrow: [[0.55, 1], [2, 1]], tone: "purple", label: "in", side: "above", name: "in" }, { arrow: [[2.9, 1], [3.825, 1]], tone: "orange", label: "out", side: "right", name: "out" }, { span: [[2, 0], [2.9, 0]], away: -11, label: "dx", name: "dx" },
      ] },
    "In the drawing the curve gets flatter toward the right, so less flows out of the slice on the right, the orange arrow, than flows in on the left, the purple one.",
  ], [
    ["In on the left: −D × (steepness on the left)", "This is how many come in every second. What goes out on the right is −D × (steepness on the right).", point("in", "left steepness")],
    ["In minus out = D × (steepness on the right − steepness on the left)", "The minus signs switch the order, so the right side now comes first.", point("in", "out")],
    ["The steepness changes by d²n/dx² × dx", "d²n/dx² is the slope of the slope: it says how fast the steepness itself changes as you move along x. It's like acceleration, d²s/dt², which says how fast the speed changes. Multiply it by the thickness dx and you have the change across the slice.", "How do we get from the left side of the slice to the right side?", point("left steepness", "right steepness", "dx")],
    ["The slice gains D × d²n/dx² × dx molecules each second", "Put that into the line for in minus out.", point("slice")],
    ["dn/dt = D d²n/dx²", "n is the number in each cubic meter, and our slice has a volume of dx cubic meters, so we divide by dx.", point("slice", "dx")],
  ], "This is the diffusion equation."),
  read("Bends are smoothed out",
    "It may look intimidating, but we've already seen everything it says in the boxes. How fast n changes with time is D times how sharply the curve bends. On a hump the curve bends down, d²n/dx² is negative, and n falls. In a hollow the curve bends up and n grows. Wherever there's a bend, it gets smoothed out, and a straight slope stays the way it is.",
    "The equation gives you n at every place and at every moment. For the coffee that's more than we need. We'd just like to know how wide the hump has become after a certain time, and there's a shortcut to that which doesn't use the equation at all."),
  work("How wide does a hump get?", [
    "Suppose all the coffee starts in one spot. How far has it spread after a time t? Some molecules will have gone farther than others, so by the width of the hump we'll mean a typical distance: average the squares of how far they got to the left or right, and take the square root. Follow a single molecule, which is on a random walk. In the lesson on Brownian motion we found the rule for such a walk: on average, each step adds the square of its own length to the square of the distance.",
    { kind: "free", shows: "The path of a molecule so far, and its next flight", points: { O: [0, 0], A: [4, 0], B: [4, 1.8] }, alt: "A blue arrow, the path so far, leads from the start to the right. Around its tip is a dotted circle, all the places where the next flight can end. An orange arrow shows the flight straight to the side, at a right angle. A purple line leads from the start to its tip. It is the long side of a triangle with a right angle, whose other sides are the path so far and the flight.", parts: [
      { circle: "A", r: 1.8, dash: true, tone: "quiet", name: "circle" }, { angle: "O A B", name: "square" }, { line: "O B", tone: "purple", weight: "thick", label: "new distance", side: "above", name: "distance" },
      { arrow: "O A", tone: "blue", weight: "thick", label: "so far", side: "below", name: "so far" }, { arrow: "A B", tone: "orange", weight: "thick", label: "flight", side: "right", name: "flight" }, { dot: "O", size: 1.6, name: "start" },
    ] },
    "The drawing shows why. The next flight can end anywhere on the dotted circle, sometimes closer to the start and sometimes farther away. The case in the middle is a flight straight off to the side, and there Pythagoras says that the squares add.",
  ], [
    ["The average of the squares of the flights is 2 l²", "You might have expected l², but the flights have different lengths, and the long ones count for more when you square them. Flights of 1 and 3 have an average of 2, but the average of their squares is 5, not 4. For real flights it comes to 2 l², as the “Going deeper” steps coming up show.", point("flight")],
    ["A third of that is along our line: 2 l²/3", "We're only asking how far it gets to the left or right, and the three directions share the square equally."],
    ["width² = 2 l² t/(3 τ)", "In a time t there are t/τ flights, and each one adds the same amount on average.", point("distance", "flight")],
    ["l/τ is v", "The length of a flight divided by the time it takes is the speed, so we can trade one l and the τ for a v.", "We have l² on top and a τ on the bottom. What is l/τ?"],
    ["width² = 2 (l v/3) t = 2 D t", "The part in parentheses is exactly the D we got from counting molecules at the wall. We've come at it from two completely different directions and found the same number."],
  ], "So it's the square of the width that grows steadily with time. The width itself only grows as the square root of the time."),
  graph("Watch it spread", "Start with a drop of ink in water and let time pass. Write down how far it has spread at time 1, then at 4, and then at 16.", "diffuse", "The spread goes 1, 2, 4. To get twice as wide, the ink needs four times as long, just as 2 D t says. (D is ½ here, so the square of the width is t itself.) That's why the hump spreads quickly at first and then more and more slowly."),
  read("Going deeper: an average, paid by the meter",
    "Let's find out where the 2 in 2 l² comes from. We know that the fraction e^(−x/l) of all flights get as far as x, and you can get any average from that with a clever bit of bookkeeping.",
    "Take three flights, of 1, 2 and 4 meters. They add up to 7, so the average is 7 ÷ 3. Now suppose you pay each molecule one coin for every meter it flies. On the first meter all three get paid, which costs you 3 coins. On the second meter only two are still flying, so it's 2 coins, then 1 for the third meter and 1 for the fourth. That's 3 + 2 + 1 + 1 = 7 coins, the same as before.",
    { kind: "free", shows: "Coins in three rows, one row for each flight", alt: "Three rows of coins, one row for each flight, and one coin for each meter: 1, 2 and 4 coins. The number at the end of each row is the length of the flight. The numbers below the columns say how many flights are paid on each meter: 3, 2, 1 and 1. Both ways the sum is 7.", parts: [
      ...[1, 2, 4].flatMap((long, i): Part[] => [...many(long).map((k): Part => ({ circle: [k + 0.5, -i], r: 0.4, fill: true, tone: "gold", name: "coins" })), { text: String(long), at: [4.85, -i], tone: "orange", name: "flights" }]),
      ...[3, 2, 1, 1].map((paid, k): Part => ({ text: String(paid), at: [k + 0.5, -3.05], tone: "purple", name: "meters" })), { line: [[0, -2.55], [5.2, -2.55]], tone: "quiet", weight: "thin", name: "sum" }, { line: [[4.35, 0.5], [4.35, -3.4]], tone: "quiet", weight: "thin", name: "sum" }, { text: "7", at: [4.85, -3.05], name: "sum" },
      { arrow: [[0, -3.85], [4.3, -3.85]], tone: "blue", weight: "thin", name: "way" }, { text: "meters", at: [2.15, -4.3], tone: "blue", name: "way" },
    ] },
    "So you can add up the money flight by flight, which gives the orange numbers, or meter by meter, which gives the purple ones. The second way is the useful one, because you don't have to know how long each flight is. You only need to know how many are still flying at each point, and that's just what we do know."),
  work("Going deeper: the average length", [
    "We'll try the method first on something we already know, the average length. For every tiny stretch dx that a flight gets through, we pay it dx, so by the end it's been paid its own length.",
    { kind: "curves", x: [0, 4], y: [0, 1.12], names: ["x", "still flying"], rough: "The stretch dx is drawn much too wide.", alt: "The curve e to the power of minus x over l. It starts at 1 and falls toward nothing. A thin upright strip of the width dx stands under it. Two dotted lines lead from the upper ends of the strip to the axis on the left. The small piece between them is what the curve loses in this stretch.",
      curves: [{ of: "exp(-x)", tone: "blue", name: "curve" }], ticks: { x: [[1, "l"]], y: [[1, "1"]] },
      also: [
        { line: [[0.4, 0], [0.4, 0.6703], [0.65, 0.522], [0.65, 0]], closed: true, fill: true, tone: "orange", weight: "thin", name: "strip" }, { span: [[0.4, 0], [0.65, 0]], away: -8, label: "dx", tone: "orange", name: "strip" },
        { line: [[0, 0.6703], [0.4, 0.6703]], dash: true, tone: "purple", name: "loss" }, { line: [[0, 0.522], [0.65, 0.522]], dash: true, tone: "purple", name: "loss" }, { line: [[0, 0.6703], [0, 0.522]], tone: "purple", weight: "thick", name: "loss" }, { text: "loss", at: [-0.42, 0.596], tone: "purple", name: "loss" },
      ] },
  ], [
    ["average of x = sum of e^(−x/l) dx over all stretches", "Only flights that got as far as x are paid there, and that's the fraction e^(−x/l). So the pay for one stretch is the orange strip.", point("strip")],
    ["In each stretch the curve loses e^(−x/l) dx/l", "The fraction dx/l of those still flying gets hit, as always.", point("loss", "curve")],
    ["So e^(−x/l) dx is l times what the curve loses there", "Multiply the last line by l. Now each strip has become a loss, and losses are easy to add up.", point("strip", "loss")],
    ["All its losses together are 1", "In the beginning everybody is flying, and in the end nobody is.", "The curve starts at 1 and ends at nothing. How much does it lose in all?", point("curve")],
    ["average of x = l × 1 = l", "The sum is l times all the losses together."],
  ], "The average length is l, which is no surprise, since that's how we defined it. But now we know the method works, and we can use it on the square."),
  work("Going deeper: why the average square is 2 l²", [
    "This time we change the pay to 2 x dx, so the farther a flight has come, the more it earns for the next stretch.",
    { kind: "free", shows: "A square that grows a little", rough: "The bit dx is drawn much too large.", alt: "A gold square with the side x, so its area is x squared. Along its top and its right side lie two thin orange strips. Each is as long as x and dx wide. A tiny purple square, dx on each side, fills the corner between them. All of it together is a square with the side x plus dx.", parts: [
      { line: [[0, 0], [3, 0], [3, 3], [0, 3]], closed: true, fill: true, tone: "gold", weight: "thin", label: "x²", name: "square" },
      { line: [[3, 0], [3.4, 0], [3.4, 3], [3, 3]], closed: true, fill: true, tone: "orange", weight: "thin", name: "strips" }, { line: [[0, 3], [3, 3], [3, 3.4], [0, 3.4]], closed: true, fill: true, tone: "orange", weight: "thin", name: "strips" }, { text: "x dx", at: [1.5, 3.75], tone: "orange", name: "strips" }, { text: "x dx", at: [4, 1.5], tone: "orange", name: "strips" },
      { line: [[3, 3], [3.4, 3], [3.4, 3.4], [3, 3.4]], closed: true, fill: true, tone: "purple", weight: "thin", name: "corner" }, { text: "dx²", at: [3.85, 3.6], tone: "purple", name: "corner" },
      { span: [[0, 0], [3, 0]], away: -12, label: "x", name: "sides" }, { span: [[3, 0], [3.4, 0]], away: -12, label: "dx", name: "sides" },
    ] },
  ], [
    ["In the end each flight has been paid the square of its length", "When the side of the gold square grows from x to x + dx, its area grows by the two orange strips, which is 2 x dx. The corner dx² is so tiny that we can forget it. So all the payments together build up x².", point("strips", "corner")],
    ["average of x² = sum of 2 x e^(−x/l) dx", "As before, only the fraction e^(−x/l) is still there to be paid at x."],
    ["average of x² = 2 l × sum of x × (loss at x)", "We found that e^(−x/l) dx is l times the loss. The 2 and the l are the same in every term, so we can pull them out in front."],
    ["The loss at x is the share of the flights that end at x", "The curve counts the flights that are still going, so it drops exactly where one ends."],
    ["The last sum is the average length, l", "It takes each length times the fraction of flights with that length and adds them all up, which is what an average is.", "Take each length, times the share of the flights that have this length, and add it all up. What do you get?"],
    ["average of x² = 2 l²", "That's 2 l times l."],
  ], "If all flights were equally long we'd get l². The other l² is there because some of them are so much longer than the rest."),
  read("Going deeper: what the long flights bring",
    "How much do the long flights matter? Only one flight in ten is longer than 2.3 l, because e^(−2.3) is 0.1. Yet those few flights supply 60 percent of the average square.",
    "You can check this with the no-memory rule. A flight that has reached 2.3 l carries on as if it were new, for some further distance y. So the average of y is l, and the average of y² is 2 l². The square of the whole flight is (2.3 l + y)² = 5.3 l² + 4.6 l y + y², which on average is 5.3 + 4.6 + 2, or 11.9 l². One flight in ten is like that, so together they contribute 1.19 l² out of the 2 l².",
    "When you add up squares, a few long flights outweigh all the others put together."),
  work("Going deeper: the ion, settled", [
    "The same 2 settles the question about the drifting ion. At a typical moment, how long ago was its last hit? Let's call that time the age of the flight. We'll follow the ion through a huge number of flights and average the age over all that time.",
    { kind: "free", shows: "The age of two flights against the time", alt: "The age of a flight, drawn upward, against the time. A first flight lasts 1: its age climbs from 0 to 1 and drops back to 0. A second one lasts 3: its age climbs from 0 to 3. The triangles under the two slanted lines have the areas 0.5 and 4.5. A dotted horizontal line at 1.25 is the average age over the whole time.", parts: [
      { line: [[0, 0], [1, 1], [1, 0]], closed: true, fill: true, tone: "gold", weight: "none", name: "areas" }, { line: [[1, 0], [4, 3], [4, 0]], closed: true, fill: true, tone: "blue", weight: "none", name: "areas" }, { text: "0.5", at: [0.7, 0.27], tone: "gold", small: true, name: "sizes" }, { text: "4.5", at: [3.1, 0.75], tone: "blue", name: "sizes" },
      { arrow: [[0, 0], [4.7, 0]], weight: "thin", name: "axes" }, { arrow: [[0, 0], [0, 3.3]], weight: "thin", name: "axes" }, { text: "time", at: [4.5, -0.35], name: "axes" }, { text: "age", at: [0.42, 3.2], name: "axes" },
      { line: [[0, 0], [1, 1]], tone: "gold", weight: "thick", name: "ages" }, { line: [[1, 0], [4, 3]], tone: "blue", weight: "thick", name: "ages" }, { line: [[1, 1], [1, 0]], tone: "gold", dash: true, name: "ages" }, { line: [[4, 3], [4, 0]], tone: "blue", dash: true, name: "ages" },
      { span: [[0, 0], [1, 0]], away: -11, label: "1", tone: "gold", name: "times" }, { span: [[1, 0], [4, 0]], away: -11, label: "3", tone: "blue", name: "times" }, { line: [[0, 1.25], [4.4, 1.25]], tone: "orange", dash: true, name: "average" }, { text: "1.25", at: [4.75, 1.25], tone: "orange", name: "average" },
    ] },
    "The drawing shows just two flights, one that lasts 1 and one that lasts 3. The age grows steadily until there's a hit, and then the next flight starts again from zero.",
  ], [
    ["A flight that lasts a time t takes up t of your watching", "This is why long flights count for more, just as they did with the gaps of 1 and 3.", point("times")],
    ["While you watch, it is ½ t old on average", "Its age climbs steadily from 0 to t.", point("ages")],
    ["So this flight adds ½ t × t = ½ t²", "That's its average age times how long it lasts, which is the area of its triangle.", point("areas", "+sizes")],
    ["Average age = (average of ½ t²)/(average of t)", "Add up all the triangles and divide by all the time. For our two flights that's (0.5 + 4.5) ÷ (1 + 3) = 1.25, the same as we found before.", point("areas", "sizes", "times", "+average")],
    ["Average age = ½ × 2 τ²/τ = τ", "The times are spread out just as the lengths are, with τ in place of l, so the average of t² is 2 τ². The 2 cancels the half.", "By the same steps as for the lengths, what is the average of t²?"],
  ], "So the age really is a whole τ, just as the backward film told us."),
  ask("A pipe joins a room full of perfume to a clean one. After a while, n falls in a straight line from one end of the pipe to the other. What happens in the middle of the pipe?", 2, [["Nothing flows there, since n no longer changes", "A steady number doesn't mean that nothing is moving. Wherever there's a slope, there's a flow."], ["The number there falls, because perfume keeps moving on to the clean room", "Perfume does keep moving on, but just as much comes in behind it."], ["Perfume flows through, and the number there stays the same", "Right. The slope is the same on both sides, so as much comes in as goes out. The number only changes where the curve is bent."]]),
  number("In perfectly still water a dye spreads 2 mm in 1 hour. How many hours does it need to spread 1 cm?", 25, "hours", "The time goes as the square of the distance.", "1 cm is 5 times as far, so it takes 5² = 25 times as long. If you've seen a drop of ink fill a glass much faster than that, it was because the water was moving."),
  number("Take a mean free path of 7 × 10⁻⁸ m and a speed of 500 m/s. What is D = l v/3, in square millimeters per second? (1 m² is 10⁶ mm².)", 11.67, "mm²/s", "7 × 10⁻⁸ × 500 ÷ 3 gives you D in m² per second.", "It's 1.17 × 10⁻⁵ m²/s, or 11.7 mm² per second. The measured value for air is closer to 20. We used rough averages, so getting within a factor of two is about as well as we could hope to do. In thinner air l is longer, so D is larger and smells spread faster."),
  work("How long for the smell?", [
    "Now we can finally answer the question we started with. We'll take the measured value for air, D = 20 mm² per second, and assume that the air in the room is perfectly still.",
  ], [
    ["t = width²/(2 D)", "This is width² = 2 D t, solved for the time."],
    ["5 cm: 50 × 50 ÷ 40 = 62.5 seconds", "We write 5 cm as 50 mm to match the units of D. So the smell takes about a minute to go the length of your thumb."],
    ["5 meters is 100 times as far, so 100 × 100 = 10,000 times as long", "The time goes as the distance squared.", "How much longer does it take to get 100 times as far?"],
    ["625,000 seconds, about 7 days", "There are 86,400 seconds in a day."],
  ], "A molecule flying straight would cross the room in a hundredth of a second, and wandering takes it a week. The big molecules that make up a smell are even slower. So when you smell coffee from across the room, it's because moving air carried it to you. That's the answer to the old objection: the molecules really are that fast, but they hardly get anywhere."),
  play("One walker at a time", "The smooth curve we've been talking about is made of a huge number of crooked paths like this one. Follow a single walker for a while.", "walk", "It has no idea where it's going, and it doesn't know that there are fewer of its kind on the other side. The orderly flow from many to few is something only the crowd does."),
  work("Two things that turn out to be one", [
    "We now have two numbers for a molecule: μ, which says how easily it's dragged, and D, which says how quickly it wanders. The same collisions are behind both. They hold the molecule back when you pull it, and they break up its path when you leave it alone. So we'd expect the two numbers to be connected.",
    "To find the connection, we'll start with D = l v/3 and rewrite it until we see τ/m, which is μ.",
  ], [
    ["D = v² τ/3", "The free path is l = v τ, so we put that in."],
    ["The average energy of motion is ½ m v² = 3/2 k T", "We know this from the lesson on gases. T is the absolute temperature and k is Boltzmann's constant."],
    ["v²/3 = k T/m", "We want v²/3, since that's what appears in D, so we double both sides and divide by 3 m."],
    ["D = k T τ/m", "Put that in for v²/3."],
    ["D = μ k T", "And there it is: τ/m is the mobility.", "Look at the piece τ/m. Where have we met it?"],
  ], "How quickly something wanders is how easily it's dragged, times kT. All the messy details of the collisions are packed into μ, and the only other thing that matters is the temperature. We got this with rough averages for a gas, but it's true far beyond that, and the next argument shows why."),
  work("A second road, with no collisions in it", [
    "Take a closed box of molecules and pull each one toward the floor with a force F. They pile up, crowded at the bottom and thin at the top, and after a while nothing changes anymore. But the pull never stopped. So why don't they all end up on the floor?",
    { kind: "free", shows: "Molecules piled up in a closed box", alt: "A closed box with molecules. They are crowded at the bottom, and there are fewer and fewer toward the top. A dotted horizontal line runs across the box. At this level an arrow n mu F points down and an equally long arrow D d n d x points up.", parts: [
      { line: [[0, 0], [4, 0], [4, 4.6], [0, 4.6]], closed: true, fill: true, tone: "quiet", name: "box" }, ...many(46).map((i): Part => ({ dot: [0.2 + 3.6 * spread(i), 0.16 - 1.45 * Math.log(1 - 0.95 * share(i, 46))], tone: "blue", size: 1.25, name: "pile" })),
      { line: [[-0.2, 1.5], [7, 1.5]], dash: true, name: "level" }, { arrow: [[5, 1.5], [5, 0.2]], tone: "purple", weight: "thick", name: "drift" }, { text: "n μ F", at: [5, -0.2], tone: "purple", name: "drift" }, { arrow: [[6.3, 1.5], [6.3, 2.8]], tone: "orange", weight: "thick", name: "diffusion" }, { text: "D dn/dx", at: [6.3, 3.2], tone: "orange", name: "diffusion" }, { arrow: [[-0.6, 0], [-0.6, 1.5]], weight: "thin", label: "x", side: "left", name: "height" },
    ] },
  ], [
    ["The drift down is n μ F", "The pull makes each molecule drift down at a speed μ F. So at any level, such as the dotted line, n μ F of them drift down through each square meter every second.", point("+drift", "level")],
    ["The diffusion up is D dn/dx", "There are more molecules below than above, so they diffuse upward. Here x is the height, and we're using just the size of the steepness, without its sign.", point("+diffusion", "level", "pile", "height")],
    ["The two must be exactly balanced: n μ F = D dn/dx", "If they weren't, the pile would still be changing.", point("drift", "diffusion")],
    ["For this pile the steepness dn/dx is n F/(k T)", "By Boltzmann's law, the pile goes as e^(−energy/kT). Going up by dx costs an energy F dx, so n drops by the fraction F dx/(k T), just like the air on the mountain.", "By what share does n shrink for a small step dx upward?", point("pile")],
    ["D = μ k T", "Put that steepness into the balance. Both n and F cancel, and this is what's left."],
  ], "Notice that we never said what holds the molecules back. It could be hits in a gas, or a thick liquid, or anything else. As long as the drift is proportional to the force, this has to be true."),
  read("What Einstein did with it",
    "So it holds for ions in air, for sugar in water, and for a speck of dust you can see under a microscope. Einstein used that in 1905. For such a speck you can find μ from the drag of the water, and you can watch it wander to get D. Then D = μ k T gives you k, and from k you can work out how many molecules there are in a gas, and so how small they are.",
    "You've already met this in the lesson on Brownian motion. Put D = μ k T into width² = 2 D t and you get 2 μ k T t, and that's the formula we had there for the wandering grain. It only looked different because we wrote it as 2 k T t divided by the drag, and our μ is 1 divided by that drag. It says that a grain a thousandth of a millimeter wide should wander about 7 thousandths of a millimeter in a minute, and it does.",
    "And that's how you find μ for a protein without grabbing it. Let it spread in still water, measure D, and divide by kT. Then the ultracentrifuge can tell you how heavy it is."),
  ask("You find a liquid in which a certain molecule is dragged along only a tenth as easily as in water, at the same temperature. How fast does it diffuse there?", 0, [["With a tenth of the D it has in water", "Right. D = μ k T, so at the same temperature D and μ always go up and down together."], ["The same, since nobody is pulling on it when it diffuses", "True, nobody is pulling. But the collisions that hold it back when it's pulled also break up its wandering."], ["You can't tell without knowing the shape of the molecule", "The shape does affect μ, but you already know μ. The connection between μ and D holds for any shape."]]),
  read("Carrying heat",
    "There's a third thing a gas can carry, and that's heat. Suppose it's hot on the left and cold on the right. Now the same number of molecules cross our imaginary wall in both directions, so the gas as a whole goes nowhere. But the ones from the hot side bring more energy with them than the ones from the cold side.",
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
    "In the drawing, three molecules cross each way. Each one from the hot side carries four gold blocks of energy, and each one from the cold side carries only two. So energy flows to the right, even though the number of molecules on each side stays the same.",
    "The heat that flows through each square meter every second is",
    "−κ dT/dx",
    "Here dT/dx is how many degrees the temperature changes per meter, and the minus sign says that heat goes from hot to cold. The number κ (the Greek letter kappa) is called the thermal conductivity. It does for heat what D does for molecules, and we can find it in the same way."),
  work("The same sum with heat in it", [
    "We go back to the wall and count what crosses it, but this time we count energy. Let c be the energy one molecule takes up for each degree it's warmed.",
  ], [
    ["½ n v molecules cross from each side in a second", "This is the same as before, except that n now counts all the molecules, and it's the same on both sides."],
    ["The temperatures they bring differ by 2 l dT/dx", "Each molecule brings the temperature of the place where it had its last hit, and those two places are 2 l apart."],
    ["So their loads differ by c × 2 l dT/dx", "Each degree of difference is worth an energy c.", "How much more energy does a molecule from the hot side carry?"],
    ["½ n v × c × 2 l dT/dx = n c v l dT/dx", "Multiply the number that cross by the difference in what they carry."],
    ["κ = n c v l/3", "The third comes in again because most of them fly at a slant."],
  ], "So the conductivity depends on how many carriers there are, how much each one carries per degree, how fast it flies, and how far it takes its load."),
  work("Going deeper: put in the numbers for air", [
    "For air, n is 2.5 × 10²⁵ per cubic meter, v is 500 m/s and l is 70 nm. The only thing we're missing is c, the energy one molecule takes up for each degree.",
  ], [
    ["c = k/(γ − 1)", "In the lesson “Atoms in crowds” we found that kT is γ − 1 times the energy of a molecule. So the energy is kT/(γ − 1), and one more degree adds k/(γ − 1)."],
    ["c = k/0.4 = 5/2 k = 3.45 × 10⁻²³ J for each degree", "γ is the number that tells you how a gas responds to a quick squeeze, and for air it's 1.4. Boltzmann's constant k is 1.38 × 10⁻²³."],
    ["n c = 2.5 × 10²⁵ × 3.45 × 10⁻²³ = 860", "So it takes 860 joules to warm a cubic meter of air by one degree, as long as it can't expand."],
    ["v l = 500 × 7 × 10⁻⁸ = 3.5 × 10⁻⁵", "This is the other half of the formula, the speed times the free path."],
    ["κ = 860 × 3.5 × 10⁻⁵ ÷ 3 = 0.010", "The unit is watts per meter per degree."],
  ], "Next we'll see how that compares with what people measure."),
  read("What the number means, and what is missing",
    "If you put in the numbers for air, with c = 5/2 k for each molecule, the formula gives 0.010 watts per meter per degree. The measured value is 0.026. So we have the right size, but we're off by more than a factor of two.",
    "To see what 0.026 means, think of a layer of still air 1 cm thick, with one side 20 degrees warmer than the other. That's a steepness of 2,000 degrees per meter, so 0.026 × 2,000 = 52 watts go through each square meter, about as much as an old light bulb uses. That's not much for a whole square meter, and it's why a wool sweater keeps you warm: most of what you're wearing is trapped air. (Metals carry heat thousands of times better, because loose electrons wander through them and take the energy along.)",
    "Why did we come out too low? The main reason is that the fast molecules carry more energy than the others and also fly farther with it, so the biggest loads travel the longest distances. We multiplied an average load by an average distance, and that misses it."),
  work("Now something strange", [
    "What happens to κ if we pump out half of the gas? With half as many carriers, you'd think only half as much heat would get through. But look at what the formula κ = n c v l/3 says.",
    { kind: "pair", names: ["All the gas", "Half of it"], alt: "Two boxes. In the first are six molecules, and each makes a flight of the length l. In the second there are only three, and each makes a flight of 2 l. Laid end to end, the flights in both boxes are equally long.",
      left: { kind: "free", shows: "Six molecules with short flights", parts: [{ line: [[0, 0], [2.7, 0], [2.7, 3.6], [0, 3.6]], closed: true, weight: "thin", name: "box" }, ...([[0.3, 3.2], [1.35, 2.62], [0.2, 2.04], [1.45, 1.46], [0.5, 0.88], [1.3, 0.3]] as const).flatMap(([x, y], i): Part[] => [{ arrow: [[x, y], [x + 1, y]], tone: "orange", name: "flights", ...(i === 0 && { label: "l", side: "below" }) }, { dot: [x, y], tone: "blue", size: 1.7, name: "molecules" }])] },
      right: { kind: "free", shows: "Three molecules with flights twice as long", parts: [{ line: [[0, 0], [2.7, 0], [2.7, 3.6], [0, 3.6]], closed: true, weight: "thin", name: "box" }, ...([[0.3, 3.2], [0.45, 1.75], [0.25, 0.3]] as const).flatMap(([x, y], i): Part[] => [{ arrow: [[x, y], [x + 2, y]], tone: "orange", name: "flights", ...(i === 0 && { label: "2 l", side: "below" }) }, { dot: [x, y], tone: "blue", size: 1.7, name: "molecules" }])] } },
  ], [
    ["The mean free path is l = 1/(n σ)", "With half as many molecules in the way, each flight is twice as long. We can leave out the √2 because it doesn't change the argument.", point("left.flights", "left.molecules", "+right.flights", "right.molecules")],
    ["So n l = 1/σ, and n disappears", "The number of carriers and the length of their flights always change by opposite factors. In the drawing, six flights of length l add up to the same as three flights of 2 l.", "Double n, and l is halved. What does the product n l do?", point("left.flights", "right.flights", "left.molecules", "right.molecules")],
    ["κ = c v/(3 σ)", "Put 1/σ in place of n l."],
  ], "So the conductivity of a gas doesn't depend on how dense it is! There are half as many carriers, but each one takes its load twice as far."),
  read("Only the temperature counts",
    "For a given gas, the only thing left in κ = c v/(3 σ) that you can change is the temperature. Hotter molecules are faster, and v grows as the square root of T. The measured conductivity climbs somewhat faster than that, because real molecules are a little soft, and fast ones are harder to turn aside.",
    "The great physicist James Clerk Maxwell found that the friction inside a gas should be just as strange. Picture one layer of gas sliding over another. Molecules wander from the fast layer into the slow one and speed it up, while others wander the opposite way and slow the fast one down. So the two layers drag on each other. This friction is called viscosity.",
    { kind: "free", shows: "Two layers of gas, one over the other", alt: "Two layers of gas, one over the other. Both slide to the right. A long arrow shows that the upper one is fast, a short arrow that the lower one is slow. An orange molecule goes down from the fast layer into the slow one, and a blue one goes up from the slow layer into the fast one. Each still has the speed of the layer it came from.", parts: [
      { line: [[0, 1.9], [8, 1.9], [8, 3.8], [0, 3.8]], closed: true, fill: true, tone: "orange", weight: "none", name: "fast" }, { line: [[0, 0], [8, 0], [8, 1.9], [0, 1.9]], closed: true, fill: true, tone: "blue", weight: "none", name: "slow" }, { line: [[0, 1.9], [8, 1.9]], dash: true, name: "border" },
      { arrow: [[0.4, 3.3], [3.2, 3.3]], tone: "orange", weight: "thick", name: "fast" }, { text: "fast", at: [1.8, 2.75], tone: "orange", name: "fast" }, { arrow: [[0.4, 0.5], [1.6, 0.5]], tone: "blue", weight: "thick", name: "slow" }, { text: "slow", at: [1, 1.1], tone: "blue", name: "slow" },
      { dot: [3.9, 2.9], tone: "orange", size: 1.9, name: "down" }, { arrow: [[3.9, 2.9], [6, 0.8]], tone: "orange", name: "down" }, { dot: [6.4, 0.9], tone: "blue", size: 1.9, name: "up" }, { arrow: [[6.4, 0.9], [7.3, 3]], tone: "blue", name: "up" },
    ] },
    "It's the same sum once more, except that each molecule now carries momentum instead of heat, and again n drops out. That means a disk swinging back and forth close to another one should come to rest just as quickly in thin air as in ordinary air. Maxwell found that hard to believe himself. So he and his wife Katherine built the experiment, and it came out just as the theory said."),
  ask("Two glass panes stand 5 mm apart with air between them. You pump out nine tenths of the air. By how much does the heat carried by the air go down?", 0, [["Hardly at all", "Right. There are a tenth as many carriers, but each one flies ten times as far. The free path is now 0.7 thousandths of a millimeter, which is still tiny compared with the gap."], ["To about a tenth, since a tenth of the carriers are left", "There are a tenth as many, but each of them now takes its load ten times as far before it's stopped."], ["To about a hundredth, since both the number and the flights matter", "Both do matter, but they work against each other. Fewer molecules means longer flights."]]),
  graph("Then how does a thermos flask work?", "If pumping out air makes no difference, why does a thermos work? It has two walls with most of the air pumped out from between them. Lower the pressure and see. The scale at the bottom counts powers of ten, so 5 is ordinary air, and each step to the left means ten times less.", "thermos", "For the first few steps nothing happens, just as the theory says. But the flights keep getting longer, and at some point the mean free path is as long as the gap. For a gap of 5 mm that takes about 70,000 times less air, which is near 0 on the scale. From there on, a molecule flies straight from one wall to the other and can't take its load any farther than that, so fewer molecules really do mean less heat. That's why a poor vacuum is useless and a good one is excellent. A little heat still crosses as light, which needs no gas, so the walls are coated like mirrors as well."),
  read("Good over short distances",
    "Diffusion turned out to be hopeless for getting coffee across a room. But it's keeping you alive right now, because it works beautifully over short distances. For a small molecule in water, D is about 10⁻⁹ m² per second, and a living cell is about a hundredth of a millimeter wide, which is 10⁻⁵ m. So t = width²/(2 D) gives 10⁻⁵ × 10⁻⁵ ÷ (2 × 10⁻⁹) = 0.05 seconds. The molecule crosses the cell in a twentieth of a second, and the cell doesn't have to spend any energy on it.",
    "Now try a meter. That's 100,000 times as far, so it takes 100,000 × 100,000, or ten billion, times as long, which is about 16 years.",
    "So a very small creature can live without blood, but you can't. You need a heart to pump oxygen over the long distances, because in a stream, going twice as far takes only twice as long. You need vessels that reach close to every cell, and lungs with a huge folded surface. Then diffusion takes the oxygen over the last hundredth of a millimeter or so."),
  ask("Flatworms have no lungs and no blood vessels. Some grow longer than your hand, yet all the big ones are flat and thin. Why?", 1, [["A thick worm would be too heavy to move around", "Elephants are far heavier, and they walk. Weight isn't what stops a worm this small."], ["Diffusion can only carry oxygen a short way", "Right. In a flat body every cell is close to the skin, however long the worm is. In a thick one, the cells in the middle would run out of oxygen."], ["Oxygen diffuses faster through a flat body", "D is the same in a flat worm and a thick one. What changes is how far the oxygen has to go."]]),
], ["Hits come at random, and the molecules have no memory. The fraction not yet hit falls as e^(−t/τ).", "The mean free path is l = 1/(n σ), about 70 nm in air.", "A steady force gives a steady drift, v = μ F with μ = τ/m. Ohm's law follows from that.", "Diffusion flows from many to few: J = −D dn/dx, with D about l v/3.", "Width² = 2 D t, so the spread grows as the square root of time. That's quick across a cell and hopeless across a room.", "How easily something is dragged and how quickly it wanders are linked: D = μ k T.", "A gas carries heat equally well at any density, until the free path gets as long as the gap."]);
