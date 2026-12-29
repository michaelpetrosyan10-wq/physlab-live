import type { Part, Spot } from "../sketch";
import type { Lesson } from "../types";

/** Uranus at the lowest place of its orbit, moving to the right, and Neptune a bit ahead (1) or behind (-1). In distances ten times ours. */
const tugOnUranus = (side: 1 | -1): Part[] => {
  const uranus: Spot = [0, -1.92], neptune: Spot = [side * 1.03, -2.83];
  return [
    { arc: [0, 0], r: 1.92, from: 218, to: 322, tone: "quiet", name: "orbits" }, { arc: [0, 0], r: 3.01, from: 236, to: 304, tone: "quiet", name: "orbits" }, { thing: "sun", at: [0, 0], size: 0.55, label: "Sun", side: "right" },
    { arrow: [[-0.35, -1.55], [0.75, -1.55]], dash: true, weight: "thin", tone: "blue", name: "motion" }, { arrow: [uranus, [side * 0.72, -2.557]], tone: "orange", name: "pull" },
    { dot: uranus, tone: "blue", size: 2.2, label: "Uranus", side: side > 0 ? "left" : "right" }, { dot: neptune, tone: "purple", size: 2.2, name: "unseen planet" },
  ];
};

/** Straight north over a ball of radius 2, from a place on the equator so many degrees to the side. One step is 5 degrees. */
const northFrom = (side: number, steps: number): Spot[] => Array.from({ length: steps + 1 }, (_, i) => {
  const [a, b] = [(side * Math.PI) / 180, (i * Math.PI) / 36];
  return [2 * Math.cos(b) * Math.sin(a), -2 * Math.cos(b) * Math.cos(a), 2 * Math.sin(b)];
});

export const LESSON: Lesson = {
  slug: "gravity", title: "Gravity", question: "What holds the solar system together?", minutes: 117,
  description: "From Kepler's patterns to Newton's law of gravity, with orbits to launch, the tides, weighing the Earth, and what we still don't know.",
  steps: [
    { kind: "read", title: "Dots that wander", body: [
      "If you watch the night sky for a few months, you'll notice that a handful of the bright dots don't stay put among the stars. They drift along, slow down, turn back for a while, and then go on again. The Greeks called them wanderers, which is where our word planet comes from. So what are they really doing out there?",
      "In 1543 Copernicus argued that all the planets, including the Earth, go around the Sun. That explains the strange turning back. When you pass a slower car on the highway, it seems to slide backward against the hills behind it, even though it's still driving forward. In the same way, our faster Earth overtakes an outer planet, and for a while the planet seems to slide backward against the stars. In the drawing, 1, 2 and 3 mark three moments, and up among the stars they come out in the opposite order.",
      "But the old picture, with the Earth in the middle, also matched the rough tables of planet positions people had at the time. If two theories disagree by a tenth of a degree and your measurements can be off by a whole degree, you can argue forever and never settle it.",
      "What was missing was good data. Starting in 1576, on a small Danish island, Tycho Brahe and his assistants recorded the positions of the planets night after night for about twenty years. The telescope hadn't been invented yet, so they sighted along instruments taller than a person. They were usually right to about a thirtieth of a degree, which is the width of a small coin seen from 30 meters away. Nobody had ever had numbers like that, and with them the argument could finally be settled.",
    ], sketch: {
      kind: "free", after: 2, shows: "Seen from above, we move from left to right and a slower planet moves the same way, half as far. Three lines of sight run from us through the planet to the stars far behind. There the places 1, 2 and 3 come in the opposite order",
      parts: [
        ...[-2, 0, 2].map((x): Part => ({ line: [[x, 0], [-x, 4.8]], dash: true, tone: "quiet" })),
        { arrow: [[-2.9, 0], [3, 0]], tone: "blue", label: "we", side: "right" }, { arrow: [[-1.7, 1.2], [1.9, 1.2]], tone: "orange", label: "slower planet", side: "right" },
        ...[-2, 0, 2].flatMap((x, i): Part[] => [{ dot: [x, 0], tone: "blue", label: `${i + 1}`, side: "below", size: 1.3 }, { dot: [x / 2, 1.2], tone: "orange", size: 1.3 }, { dot: [-x, 4.8], tone: "gold", label: `${i + 1}`, side: "above", size: 1.3 }]),
        { arrow: [[1.6, 4.35], [-1.6, 4.35]], dash: true, weight: "thin", tone: "gold", label: "what we see", side: "below" },
      ],
    } },
    { kind: "read", title: "Three patterns in the numbers", body: [
      "Johannes Kepler inherited Tycho's numbers and spent years trying to make sense of them. In the end he found three patterns: one for the shape of a planet's path, one for its speed along the path, and one for how long the whole trip takes.",
      "The first is the shape. A planet moves on an ellipse, with the Sun at a point called a focus. You can draw an ellipse yourself: push two pins into a board, put a loose loop of string around them, pull it tight with a pencil, and move the pencil around. Each pin is a focus. The Sun sits at one of them, off center, and there's nothing at all at the other.",
      "The string is what makes the shape. Its length never changes, and neither does the part of it that runs between the pins. So the distances from the pencil to the two pins, orange and purple in the drawing, always add up to the same number. When the pencil gets closer to one pin, it has to get farther from the other by the same amount.",
      "If you put both pins in the same spot you get a circle, and the farther apart you move them, the longer and thinner the ellipse gets. For most planets the pins would be so close together that the orbit looks like a circle with the Sun slightly off center. That's why it took numbers as good as Tycho's to notice that it isn't a circle.",
    ], sketch: { kind: "orbit", after: 2, e: 0.55, string: 70, show: ["sun", "path"], labels: { sun: "Sun", empty: "empty pin" }, also: [{ line: "sun~empty:0.2 empty", dash: true, tone: "quiet", name: "string" }, { dot: "planet", label: "pencil", side: "above" }] } },
    { kind: "read", title: "Equal areas in equal times", body: [
      "Planets don't move at a steady speed. When a planet is close to the Sun it moves fast, and when it's far away it slows down. Kepler noticed that, but he also found the exact rule behind it, and it's a strange one.",
      "Imagine a line stretching from the Sun to the planet. As the planet moves, the line moves with it and sweeps out a slice of space, like a slice of pizza. Kepler found that the slice it sweeps out in a month always has the same area, no matter where the planet is in its orbit. The gold and blue slices in the drawing were swept out in equal times. One is short and wide and the other is long and thin, but they have the same area.",
      "That's why the speed has to change. Close to the Sun the line is short, so the planet has to cover a lot of its orbit to fill out the slice. Far away the line is long, so a little movement is enough.",
      "We can even say how much faster. Over a single day the slice is so thin that it's practically a triangle, and the area of a triangle is ½ × base × height. The base is the bit of orbit the planet covers that day, and the height is its distance from the Sun. At half the distance, the base has to be twice as long to give the same area, so the planet moves twice as fast. In other words, distance times speed stays the same. That's exact at the nearest and farthest points, where the planet moves at right angles to the line. Everywhere else, part of its motion is along the line, and that part sweeps out nothing.",
      "This was Kepler's second pattern. He had no idea why it was true. He just saw that it was. The reason turns out to be a big clue about gravity, and we'll get to it soon.",
    ], sketch: { kind: "orbit", after: 2, e: 1 / 3, areas: [[-0.05, 0.05], [0.45, 0.55]], show: ["sun", "path", "areas"], labels: { sun: "Sun" } } },
    { kind: "try", title: "Watch it hurry", body: ["This planet starts on the right, moving too slowly to stay on a circle. Run it and keep an eye on the speed. Pause at the closest point and multiply the distance by the speed, then do the same for the starting point."],
      demo: { module: "orbit", params: { speed: 24, distance: 1 }, sliders: ["speed", "distance"] },
      saw: "The planet starts at 1 AU, which is the Earth's distance from the Sun, moving at 24 km/s. At its closest, about 0.48 AU, it's doing 50 km/s. Multiply distance by speed and you get 24 both times. At these two points the planet moves at right angles to the line to its star, so equal products mean equal areas swept out each second." },
    { kind: "read", title: "Bigger orbits take longer", body: [
      "Kepler's third pattern compares different planets. Bigger orbits take longer, which is no surprise, but the times follow a precise rule. Let T be the time for one orbit in years. Let a be the size of the orbit, meaning the average of the planet's nearest and farthest distances from the Sun, measured in Earth distances. Then:",
      "T² = a³",
      "Take an orbit twice as big as ours. Then a³ is 2 × 2 × 2 = 8, so T² has to be 8 too, and T is √8, or about 2.8 years. Doubling the size of the orbit almost triples the time.",
      "The formula looks this clean because of the units we picked. For the Earth, T is 1 and a is 1, so of course it fits. If we used seconds and meters instead, there would be some fixed number in front of a³. What matters is that it would be the same number for every planet.",
    ] },
    { kind: "work", title: "Test it on Mars", body: ["Mars is 1.52 times as far from the Sun as we are. How long should it take to go around once?"], lines: [
      { do: "a³ = 1.52 × 1.52 × 1.52 = 3.51", why: "The rule needs the cube of the distance, so that's where we start." },
      { do: "T² = 3.51", why: "Kepler's rule says T² and a³ are the same number." },
      { do: "T = √3.51 = 1.87 years", why: "We want T itself, so we look for the number that gives 3.51 when you multiply it by itself. That's the square root.", ask: "We know T times T. How do we get T by itself?" },
    ], end: "Mars really takes 1.88 years, and we'd get that too if we used the more precise distance, 1.524. All we had to know about Mars was how far away it is." },
    { kind: "number", question: "A planet orbits 4 times farther from the Sun than the Earth. How many years does one orbit take?", answer: 8, unit: "years", hint: "T² = a³. With a = 4, work out 4 × 4 × 4 and then take the square root.", why: "4³ is 64, and √64 is 8, so one orbit takes 8 years." },
    { kind: "try", title: "One rule for all the planets", body: ["Slide to the real planets: Mars at 1.5, Jupiter at 5.2, Saturn at 9.5. The straight line shows what would happen if time simply grew in step with distance. Why does the real curve climb above it?"],
      demo: { plot: "keplerthird" },
      saw: "Mars takes about 1.8 years, Jupiter almost 12, and Saturn about 29. The far planets have a longer path to cover, and on top of that they move more slowly along it. Jupiter does 13 km/s, while we do 30." },
    { kind: "work", title: "Going deeper: how slow is Jupiter?", body: ["The graph said Jupiter moves at 13 km/s, compared with our 30. We can work that out ourselves from a single number: Jupiter is 5.2 times as far from the Sun as we are. Speed is the length of the path divided by the time it takes, so we need both of those."], lines: [
      { do: "Its path is 5.2 times as long as ours", why: "The distance around a circle is 2π times its radius, so a radius 5.2 times as big makes the path 5.2 times as long." },
      { do: "Its trip takes √(5.2³) = √140.6 = 11.9 years", why: "This is Kepler's third pattern again: cube the distance, then take the square root." },
      { do: "Its speed is 5.2 / 11.9 = 0.44 of ours", why: "Jupiter covers 5.2 times our path, but it takes 11.9 times as long to do it. Dividing the two tells us how its speed compares with ours.", ask: "If Jupiter moved as fast as we do, its trip would take 5.2 years. So is Jupiter faster or slower than we are?" },
      { do: "0.44 × 30 km/s = 13 km/s", why: "Our own speed is 30 km/s, because the Earth covers 2π × 150 million km = 942 million km in a year, and a year has 31.6 million seconds." },
    ], end: "So the farther out a planet is, the slower it goes. Hold on to that, because it's going to tell us how quickly the Sun's pull gets weaker with distance." },
    { kind: "read", title: "What pushes a planet along?", body: [
      "Kepler had the patterns, but he didn't have a reason for them. The obvious question was what keeps pushing the planets forward so that they don't stop.",
      "It turned out to be the wrong question. We all grow up seeing carts and balls roll to a stop when nobody pushes them, so it's natural to think that motion needs a push. But the cart stops because friction is holding it back. Galileo studied balls rolling on smooth slopes. Going down, a ball speeds up, and going up, it slows down. So on a level surface it should do neither, which means that without friction it has no reason ever to stop.",
      "That idea became one of the foundations of physics: if you leave a moving object completely alone, it keeps going in a straight line at the same speed. So a planet doesn't need anything to push it forward. What we have to explain is why it doesn't go straight.",
    ] },
    { kind: "read", title: "Look at the change", body: [
      "Newton turned this into a rule. It takes a force to change how fast something moves, or which direction it moves in. The change is in the direction of the force, and twice the force makes twice the change in the same time. If you tap a rolling ball on its left side, it swerves to the right, and if you tap it harder, it swerves more.",
      "So let's look for the change in a planet's motion. With no force on it, an hour from now the planet would be straight ahead, at the end of the dotted line. But that's not where we find it. It has ended up a little to the side, and always on the side where the Sun is. That shift is the purple arrow in the drawing. A planet's path bends toward the Sun, so the force on it must pull toward the Sun.",
    ], sketch: {
      kind: "free", after: 2, shows: "A planet above the Sun moves to the right. A dotted line shows where it would go with no force. Its path bends down, toward the Sun, and a short arrow leads from the end of the dotted line to the place where it really is",
      points: { sun: [0, 0], now: [0, 3], ahead: [2.2, 3], real: [2.007, 2.229] }, rough: "An hour is drawn much too long. In a real hour the path bends far less.",
      parts: [
        { arc: "sun", r: 3, from: 24, to: 122, tone: "blue", name: "path" }, { thing: "sun", at: "sun", size: 0.8, label: "Sun", side: "right" },
        { arrow: ["now", "ahead"], dash: true, weight: "thin", tone: "ink", label: "with no force", side: "above" }, { arrow: ["ahead", "ahead~real:0.88"], tone: "purple", label: "change", side: "right" },
        { dot: "now", tone: "blue", size: 1.6, label: "now", side: "above" }, { dot: "real", tone: "blue", size: 1.3, label: "an hour later", side: "left" },
      ],
    } },
    { kind: "ask", question: "A planet goes around the Sun in a circle at a steady speed. Which way is the force on it?", answer: 1, options: [
      { text: "Forward, along its path, to keep it moving", why: "A moving planet doesn't need a push to keep going. A forward force would make it speed up, but its speed is steady." },
      { text: "Sideways, straight toward the Sun", why: "Right. The speed stays the same and only the direction changes, so the force has to point to the side the path bends toward, and that's where the Sun is." },
      { text: "Outward, away from the Sun", why: "An outward force would bend the path away from the Sun. You may be thinking of a car taking a turn, when you feel pressed against the door. But that's just your body trying to go straight while the car turns." },
    ] },
    { kind: "read", title: "Why equal areas mean a pull toward the Sun", body: [
      "The bend in the path tells us roughly where the force points. Kepler's equal areas can do much better: they tell us it points exactly at the Sun. Newton found the proof, and all it needs is triangles.",
      "The one fact we need is about area. A triangle's area is ½ × base × height, where the height is how far the third corner is from the line the base lies on, measured at right angles. Now slide that third corner sideways, parallel to the base. The triangle leans over more and more, but its height doesn't change, so its area doesn't either. All three triangles in the drawing have the same area.",
      "We'll take the proof in three steps. First we look at a planet with no force on it, then at one that gets a single quick tug, and finally at one that's being pulled all the time.",
    ], sketch: {
      kind: "free", after: 2, shows: "Three triangles on the same base. Their third corners lie side by side on a line parallel to the base, so all three are equally high",
      points: { A: [0, 0], B: [3, 0], P: [1, 2.4], Q: [3.8, 2.4], R: [6.6, 2.4] },
      parts: [
        { line: "A B P", closed: true, fill: true, tone: "gold" }, { line: "A B Q", closed: true, tone: "blue" }, { line: "A B R", closed: true, tone: "purple" },
        { line: [[0.2, 2.4], [7.4, 2.4]], dash: true, tone: "quiet" }, { arrow: [[1.5, 2.75], [6, 2.75]], weight: "thin", tone: "ink", label: "slide", side: "above" },
        { line: "A B", weight: "thick", tone: "orange", label: "base", side: "below" }, { span: [[0, 0], [0, 2.4]], away: 14, label: "height" },
        { dot: "P", tone: "gold" }, { dot: "Q", tone: "blue" }, { dot: "R", tone: "purple" },
      ],
    } },
    { kind: "read", title: "First, a planet left alone", body: [
      "Start with a planet that nothing pulls on. It coasts along a straight line and covers the same distance in every tick of the clock, say 2 steps, and its line passes the Sun at a distance of 3 steps. If we draw a line from the Sun to the planet at every tick, we get a row of triangles.",
      "The later triangles look longer and thinner, but check their areas. Each one has a base of 2, which is the distance covered in one tick. The third corner is always the Sun, 3 steps away from the planet's line, so each one has a height of 3. That gives ½ × 2 × 3 = 3 every time.",
      "So even a planet that's just coasting past the Sun sweeps out equal areas, with no force at all. What we want to know is what a pull does to those areas.",
    ], sketch: {
      kind: "free", after: 1, shows: "A planet goes along a straight line above the Sun, 2 steps in each tick. The line is 3 steps away from the Sun. Lines from the Sun to four places make three triangles, each with a base of 2 and the height 3",
      points: { S: [0, 0], a: [1, 3], b: [3, 3], c: [5, 3], d: [7, 3], foot: [0, 3] },
      parts: [
        { line: "S a b", closed: true, fill: true, tone: "gold", weight: "thin" }, { line: "S b c", closed: true, fill: true, tone: "blue", weight: "thin" }, { line: "S c d", closed: true, fill: true, tone: "green", weight: "thin" },
        { line: "S foot", dash: true, tone: "quiet", is: 3, label: "3", side: "left" }, { line: "foot a", dash: true, tone: "quiet" }, { angle: ["S", "foot", "a"], tone: "quiet" }, { arrow: [[1, 3], [8.2, 3]], tone: "orange" },
        ...["a b", "b c", "c d"].map((line): Part => ({ line, weight: "none", is: 2, label: "2", side: "above" })),
        ...["a", "b", "c", "d"].map((dot): Part => ({ dot, tone: "orange", size: 1.2 })), { thing: "sun", at: "S", size: 0.7, label: "Sun", side: "right" },
      ],
    } },
    { kind: "work", title: "Then, one tug at the Sun", body: [
      "Now give the planet one quick tug, aimed straight at the Sun. Is the next triangle still the same size as the one before it?",
      "We'll need names for the points. S is the Sun. A is where the planet was one tick ago, and B is where it is when it gets the tug. C is where it would be one tick later if there were no tug, and D is where it really ends up.",
    ], sketch: {
      kind: "free", shows: "The Sun S below, and a planet that goes from A to B in one tick. Without a tug it would go on to C, just as far. A tug at B, aimed at S, brings it to D instead",
      points: { S: [0, 0], A: [1, 3], B: [3, 3], C: [5, 3], D: [4.1, 2.1] },
      parts: [
        { line: "S A B", closed: true, fill: true, tone: "blue", weight: "thin", name: "SAB" }, { line: "S B C", closed: true, tone: "gold", weight: "thin", dash: true, name: "SBC" }, { line: "S B D", closed: true, fill: true, tone: "gold", weight: "thin", name: "SBD" },
        { line: [[3.6, 1.6], [5.6, 3.6]], dash: true, tone: "quiet", name: "parallel" }, { line: "S B", weight: "thick", tone: "ink", name: "base" },
        { arrow: "A B", tone: "blue", name: "path" }, { arrow: "B C", tone: "ink", dash: true, weight: "thin", name: "path, SBC" }, { arrow: "B D", tone: "blue", name: "D" },
        { arrow: ["B", [2.1, 2.1]], tone: "orange", label: "tug", side: "left", name: "tug" }, { arrow: "C D", tone: "purple", label: "shift", side: "right", name: "shift" },
        { dot: "A", label: "A", side: "above", name: "A" }, { dot: "B", label: "B", side: "above", name: "B" }, { dot: "C", label: "C", side: "above", name: "C, SBC" }, { dot: "D", label: "D", side: "below", name: "D" },
        { thing: "sun", at: "S", size: 0.7, label: "S", side: "right", name: "S" },
      ],
    }, lines: [
      { do: "Without the tug, S B C has the same area as S A B", why: "Without the tug the planet just coasts, and we've already seen that a coasting planet sweeps out equal areas.", point: ["SAB", "SBC"] },
      { do: "The tug moves the corner from C to D", why: "The planet keeps the motion it had, which would take it to C. The tug adds a small extra motion in its own direction, so the planet ends up at D instead.", point: ["tug", "+shift", "+D"] },
      { do: "The shift from C to D is parallel to the line S B", why: "The tug at B was aimed straight at S, along the line S B, and the shift goes in the direction of the tug.", ask: "Which way does the shift go, compared with the line from B to the Sun?", point: ["shift", "tug", "+base"] },
      { do: "Use S B as the base of both S B C and S B D", why: "Any side can be the base, and this one belongs to both triangles, so it makes them easy to compare.", point: ["base", "SBC", "+SBD"] },
      { do: "C and D are the same distance from the base", why: "The corner moved parallel to the base when it went from C to D. That's the sliding we looked at earlier, and it doesn't change the height.", ask: "What happened to the height when C slid over to D?", point: ["base", "+parallel", "C", "D"] },
      { do: "S B D has the same area as S B C, and so the same as S A B", why: "They have the same base and the same height, so the tug hasn't changed the area at all.", point: ["SAB", "SBD"] },
    ], end: "Notice that we never asked how hard the tug was. A gentle one and a hard one both leave the area alone, as long as they're aimed at the Sun." },
    { kind: "read", title: "Other tugs, and a pull that never stops", body: [
      "What if the tug isn't along the line to the Sun? Then the corner no longer slides parallel to the base, so the height changes and the area changes with it. If the tug is turned a bit forward, in the direction the planet is moving, the triangle gets bigger. If it's turned backward, the triangle gets smaller.",
      "Of course, the Sun doesn't tug once in a while. It pulls all the time. But we can think of a steady pull as lots of small tugs, one at every tick, like the orange arrows in the drawing. Each tug at the Sun leaves the next triangle the same size as the last, so all the triangles are equal. Now make the ticks shorter and shorter and the tugs smaller and smaller. The path with corners turns into a smooth curve, and the areas stay equal the whole time.",
      "There's one loose end. A push directly away from the Sun lies along the same line, so it would keep the areas equal too. But it would bend the path outward, and planets bend inward. So that's what Kepler's second pattern was telling us: the force on a planet points straight at the Sun. It doesn't tell us how strong the force is, and that's what we'll go after next.",
    ], sketch: {
      kind: "free", after: 2, shows: "The path of a planet with corners. At each corner an arrow points at the Sun. Lines from the Sun to the corners make eight triangles: long and thin where the planet is far away, short and wide where it is near, and all equally large",
      points: { S: [0, 0], a: [3.4, -0.42], b: [3.4, 0.42], c: [3.096, 1.222], d: [2.489, 1.905], e: [1.591, 2.366], f: [0.446, 2.459], g: [-0.801, 1.984], h: [-1.755, 0.78], i: [-1.816, -0.82] },
      parts: [
        ...["S a b", "S c d", "S e f", "S g h"].map((line): Part => ({ line, closed: true, fill: true, tone: "gold", weight: "thin" })), ...["S b c", "S d e", "S f g", "S h i"].map((line): Part => ({ line, closed: true, fill: true, tone: "blue", weight: "thin" })),
        { arrow: "a b c d e f g h i", tone: "ink", name: "path" },
        // Each tug is as long as the shift it makes in one tick, 3.6 / r².
        ...([["b", [3.096, 0.382]], ["c", [2.793, 1.103]], ["d", [2.198, 1.683]], ["e", [1.344, 1.998]], ["f", [0.343, 1.891]], ["g", [-0.507, 1.255]], ["h", [-0.863, 0.384]]] satisfies Spot[][]).map((arrow): Part => ({ arrow, tone: "orange", name: "tugs" })),
        { thing: "sun", at: "S", size: 0.7, label: "Sun", side: "below" },
      ],
    } },
    { kind: "try", title: "Tug it yourself", body: ["Here the Sun is in the lower left corner and the planet moves from left to right. Lines from the Sun mark three ticks of the clock, which makes two triangles, and the tug comes at the second tick. Pull straight at the Sun first, gently and then hard, and compare the two areas. Then turn the tug so that it no longer points at the Sun."],
      demo: { plot: "suntug" },
      saw: "When the tug points straight at the Sun, the two triangles have the same area no matter how hard you pull. Turn the tug forward, above zero, and the second triangle grows. Turn it backward, below zero, and it shrinks. So when you see equal areas, you know the pull points at the Sun." },
    { kind: "read", title: "Falling without getting closer", body: [
      "So how strong is the pull? Kepler's third pattern has the answer, because it tells us how fast planets move at different distances. We'll need two things: how hard something has to be pulled to stay on a circle, and then what Kepler's numbers say about that. We'll pretend for now that orbits are circles and come back to real ellipses afterward.",
      "It helps to think of a planet as falling. That sounds wrong, since a planet on a circle never gets any closer to the center. But compare it with where it would be if nothing pulled on it. It would fly off in a straight line and leave the circle behind. The pull keeps bringing it down from that straight line back to the circle, and that's the fall we mean.",
      "Let's work out how far it falls. Say it moves at speed v on a circle of radius r. In a short time t it would travel a distance v t straight ahead, and in that time the circle curves away from the straight line by some small distance d. That d is what we want.",
    ] },
    { kind: "work", title: "How far it falls in a short time", body: ["We know the radius r and the distance straight ahead, v t. We're looking for d, the small gap between the end of the straight line and the circle."], sketch: { kind: "turn", angle: 36, show: ["radius", "ahead", "gap", "long"], rough: "The step ahead is drawn much too long, so that you can see d." }, lines: [
      { do: "Connect the center, the starting point and the end of the straight line", why: "This makes a right triangle, because a line that just touches a circle is always at right angles to the radius at that point.", point: ["radius", "ahead", "long"] },
      { do: "Short sides: r and v t. Long side: r + d", why: "If you walk outward from the center along the long side, you reach the circle after a distance r, and then you still have the gap d to cross.", point: ["radius", "ahead", "gap", "long"] },
      { do: "(r + d)² = r² + (v t)²", why: "This is the Pythagorean theorem: the squares of the two short sides add up to the square of the long side.", ask: "Which rule connects the three sides of a right triangle?", point: ["long", "ahead", "radius"] },
      { do: "r² + 2 r d + d² = r² + (v t)²", why: "We multiply out the left side so that we can get at d." },
      { do: "d² + 2 r d = (v t)²", why: "There's an r² on both sides, so it cancels." },
      { do: "2 r d ≈ (v t)²", why: "In a very short time d is tiny, and d² is far tinier still, so we can drop it. With r = 100 and v t = 1, for example, d is 0.005, which makes 2 r d equal to 1 but d² only 0.000025.", ask: "One of the two pieces on the left hardly matters. Which one?" },
      { do: "d = (v t)² / 2r", why: "Dividing both sides by 2r leaves d by itself.", point: ["gap"] },
    ], end: "So if you go twice as far in that moment, you fall four times as far. And on a circle twice as big, which curves more gently, you fall only half as far." },
    { kind: "read", title: "From the fall to the acceleration", body: [
      "The distance something falls depends on how long we watch it. What we really want to know is how quickly the pull makes it speed up. That's called the acceleration, the speed gained each second, and we'll write it as a. (It's not the same a as in Kepler's rule, where it was the size of an orbit.)",
      "So suppose something starts from rest and gains speed at a steady rate a. How far does it get in a time t? By the end its speed is a t. The speed grew evenly from zero, so on average it was half that, ½ a t. Distance is average speed times time:",
      "½ a t × t = ½ a t²",
      "For example, if it gains 10 m/s every second for 3 seconds, it goes from 0 to 30 m/s. The average is 15 m/s, and 3 seconds at 15 m/s is 45 m. The formula agrees: ½ × 10 × 9 = 45.",
    ] },
    { kind: "work", title: "One fall, told in two ways", body: [
      "Now we have two ways to describe the same small fall. The shape of the circle says it's (v t)² / 2r, and the acceleration says it's ½ a t².",
      "But wait, the second one was for something that starts from rest, and our planet is already moving at speed v. That's fine, because at the first moment all of that motion is straight ahead and none of it is toward the center. In that direction the planet really does start from rest.",
    ], lines: [
      { do: "½ a t² = (v t)² / 2r", why: "Both sides are the distance it falls in the same short time t, so they have to be equal." },
      { do: "½ a t² = v² t² / 2r", why: "Squaring v t squares both of its parts." },
      { do: "½ a = v² / 2r", why: "There's a t² on both sides, so it cancels. That's a good sign. We picked the short time ourselves, so the answer shouldn't depend on it.", ask: "What can we cancel on both sides?" },
      { do: "a = v² / r", why: "Doubling both sides leaves a by itself." },
    ], end: "So anything moving on a circle is accelerating toward the center, and the acceleration is its speed squared divided by the radius." },
    { kind: "read", title: "What the rule for circles says", body: [
      "You've felt this rule in a car. If you take the same curve at twice the speed, the tires have to grip the road four times as hard. There's twice as much speed to turn, and because you're through the curve in half the time, you have to turn it twice as quickly. Two times two is four.",
      "For a planet, the harder the Sun pulls on each kilogram of it, the greater its acceleration. So a = v² / r is really a measure of the Sun's pull. If we knew the speed v at every distance r, we'd know how the pull changes with distance. And Kepler's third pattern gives us exactly that.",
    ] },
    { kind: "work", title: "Out of Kepler comes 1/r²", body: ["We start from a = v² / r. The speed v is different for every planet, so we'll use Kepler's rule to replace it with something that depends only on the distance r."], lines: [
      { do: "v = 2π r / T", why: "Speed is distance divided by time, and one trip around the circle is 2π r long and takes a time T." },
      { do: "v² = 4π² r² / T²", why: "The formula for a needs the square of the speed, so we square everything." },
      { do: "T² = k r³", why: "This is Kepler's third pattern, with k for the fixed number that depends on our units. On a circle the average distance is just r. All that matters is that k is the same for every planet." },
      { do: "v² = 4π² r² / (k r³)", why: "Now we can swap T² for k r³, and the time is gone." },
      { do: "v² = 4π² / (k r)", why: "Two of the three r's on the bottom cancel with the two on top. This also shows why far planets are slow. Jupiter is 5.2 times as far out as we are, so its speed is √5.2 = 2.3 times smaller, which is 13 km/s against our 30.", ask: "What is left of r² / r³?" },
      { do: "a = 4π² / (k r²)", why: "The acceleration is v² divided by r, and that puts a second r on the bottom." },
    ], end: "Everything on the right is fixed except r². So the Sun's pull gets weaker as the square of the distance. Twice as far away it's a quarter as strong, and three times as far away it's a ninth. That was hiding in Kepler's numbers all along." },
    { kind: "ask", question: "If the Earth were twice as far from the Sun, how strong would the Sun's pull on it be?", answer: 1, options: [
      { text: "Half as strong", why: "It would be half if you just divided by the distance. But you have to divide by the distance squared." },
      { text: "A quarter as strong", why: "Right. The distance is multiplied by 2, and 2 squared is 4, so the pull is divided by 4." },
      { text: "The same", why: "The pull does get weaker as you move away, although it never quite reaches zero." },
    ] },
    { kind: "work", title: "Do real orbits say the same?", body: ["We cheated a little by using circles, because real orbits are ellipses. So let's test the rule at the two ends of an ellipse, where the planet is nearest to the Sun and farthest from it. We'll take one whose far end is twice as far from the Sun as its near end."], sketch: {
      kind: "orbit", e: 1 / 3, show: ["sun", "path"], also: [
        // For an ellipse 8 long with e = 1/3, the bend at both ends has the radius 8/9 of its half length.
        { circle: [0.889, 0], r: 3.556, dash: true, tone: "gold", name: "circle" }, { circle: [1.778, 0], r: 3.556, dash: true, tone: "gold", name: "circle" },
        { line: [[0.889, 0], [-1.397, 2.724]], tone: "gold", weight: "thin", label: "R", side: "below", name: "circle" }, { line: [[1.778, 0], [4.064, 2.724]], tone: "gold", weight: "thin", label: "R", side: "below", name: "circle" },
        { dot: [-2.667, 0], tone: "blue", size: 1.1, label: "near", side: "left", name: "ends" }, { dot: [5.333, 0], tone: "blue", size: 1.1, label: "far", side: "right", name: "ends" },
        { arrow: [[-2.667, 0], [-2.667, -2.4]], tone: "blue", label: "v", side: "left", name: "near speed" }, { arrow: [[5.333, 0], [5.333, 1.2]], tone: "blue", label: "½ v", side: "right", name: "far speed" },
        { arrow: [[-2.667, 0], [-0.667, 0]], tone: "orange", label: "1", side: "below", name: "near pull" }, { arrow: [[5.333, 0], [4.833, 0]], tone: "orange", name: "far pull" }, { text: "¼", at: [4.75, -0.5], tone: "orange", name: "far pull" },
      ],
    }, lines: [
      { do: "One circle, of radius R, fits both ends", why: "If you turn an ellipse halfway around, it looks the same but its ends have traded places. So both ends curve equally sharply, and the same size of circle fits into each of them.", point: ["+circle", "path"] },
      { do: "The pull at each end is v² / R", why: "At both ends the planet moves at right angles to the line to the Sun, so the pull only bends its path. For a moment it's as if the planet were moving along that circle. We'll call the pull at the near end 1.", point: ["+near pull", "circle", "ends"] },
      { do: "At the far end the speed is half as big", why: "Equal areas told us that distance times speed is the same at both ends, so twice the distance means half the speed.", ask: "What do equal areas say about the speed when the distance is twice as big?", point: ["+near speed", "+far speed", "ends"] },
      { do: "At the far end the pull is ½ × ½ = ¼", why: "The speed is squared in v² / R, and R is the same at both ends. So at twice the distance we get a quarter of the pull, which is 1/r² again.", point: ["near pull", "+far pull", "ends"] },
      { do: "(50 / 24)² = 4.3 and (1 / 0.48)² = 4.3", why: "The planet in our first experiment agrees too. It went from 24 km/s at 1 AU to 50 km/s at 0.48 AU. The first number is how much stronger the pull was up close, and the second is what 1/r² predicts." },
    ], end: "What about all the places in between? That takes a bit more math than we have right now. The lesson “Newton's laws of motion” does it, from the ellipse to 1/r² and back again." },
    { kind: "read", title: "Is it the same thing that pulls an apple?", body: [
      "So far this has been about the Sun and the planets. But the Earth pulls on things too, like apples, and it also has something going around it. The Moon is falling in just the way we described, from its straight line back to its circle. Could the pull that holds the Moon be the same one that brings down an apple? That was Newton's big idea, and the best part is that you can test it with a little arithmetic.",
      "We need two distances. An apple near the ground is about 6,400 km from the center of the Earth, which is one Earth radius. The Moon is 384,000 km from the center, and that's 60 Earth radii. The bottom of the drawing shows this at its true scale, with the Earth enlarged above it, and it's mostly empty space.",
      "You might wonder why we count from the center, when a lot of the Earth is right under our feet. It turns out that a round ball pulls as if all its matter were at its center. Newton proved that, and we will too, in the lesson “Work and stored energy”.",
    ], sketch: {
      kind: "free", after: 2, shows: "The Earth and the Moon at their true sizes, 60 Earth radii apart: a dot, a speck, and much empty space. Above, the Earth is drawn again, enlarged, with an apple at its surface, one radius from the center",
      parts: [
        { line: [[-0.78, 0.63], [17, 22.65]], dash: true, tone: "quiet" }, { line: [[0.33, -0.94], [27, 8.5]], dash: true, tone: "quiet" },
        { circle: [24, 17], r: 9, fill: true, tone: "blue", name: "Earth" }, { dot: [24, 17], tone: "blue" }, { line: [[24, 17], [24, 26]], tone: "orange", name: "1 radius" }, { span: [[24, 17], [24, 26]], away: -64, tone: "orange", label: "1 radius" },
        { dot: [24, 26.9], tone: "orange", size: 1.3, label: "apple", side: "above" },
        { dot: [0, 0], tone: "blue", size: 1.15, label: "Earth", side: "below" }, { dot: [60, 0], tone: "ink", size: 0.31, label: "Moon", side: "above" }, { line: [[1.5, 0], [59.5, 0]], dash: true, tone: "orange", label: "60 radii", side: "above" },
      ],
    } },
    { kind: "read", title: "What the Moon ought to do", body: [
      "If the pull gets weaker as the square of the distance, then at 60 times the distance it should be 60 × 60 = 3,600 times weaker.",
      "We can test that by looking at how far things fall in one second. Starting from rest, that's ½ a t², so a pull 3,600 times weaker gives a fall 3,600 times shorter. An apple near the ground falls 4.9 meters in its first second. How far should the Moon fall?",
    ] },
    { kind: "number", question: "An apple falls 4.9 m in the first second. At the Moon the pull is 3,600 times weaker. How many millimeters should the Moon fall toward us in one second?", answer: 1.361, unit: "mm", hint: "4.9 m is 4,900 mm. Divide that by 3,600.", why: "4,900 / 3,600 is about 1.36 mm. That's what the apple predicts, so now we can check it. The Moon moves at 1.022 km/s on a circle of radius 384,000 km, so in one second its path drops below a straight line by (1.022 km)² / (2 × 384,000 km), and that's 1.36 mm too." },
    { kind: "work", title: "What the Moon really does", body: ["That check is so important that we should do it slowly. The first 1.36 mm came from an apple. Now forget about the apple, and let's find out from the Moon's own orbit how far it falls in a second."], lines: [
      { do: "Once around: 2π × 384,000 km = 2,413,000 km", why: "The Moon's path is nearly a circle, and we know its radius." },
      { do: "One trip: 27.32 × 86,400 s = 2,360,000 s", why: "Measured against the stars, the Moon takes 27.32 days to go around, and a day has 86,400 seconds." },
      { do: "Speed: 2,413,000 / 2,360,000 = 1.022 km/s", why: "Distance divided by time gives the speed. So in one second the Moon would travel 1.022 km straight ahead." },
      { do: "d = 1.022² / (2 × 384,000) = 0.00000136 km", why: "This is our formula d = (v t)² / 2r, with t = 1 second. A kilometer is a million millimeters, so the Moon drops 1.36 mm below the straight line." },
    ], end: "The apple told us 1.36 mm and the Moon's own orbit tells us 1.36 mm. The thing that makes an apple drop is the same thing that holds the Moon in its orbit." },
    { kind: "read", title: "The law", body: [
      "Then Newton went further. He said it isn't only the Sun and the Earth that pull. Every piece of matter in the universe pulls on every other piece:",
      "F = G m₁ m₂ / r²",
      "Here m₁ and m₂ are the two masses in kilograms, and r is the distance between them, measured from center to center if they're round. F is the force in newtons, and it's the same on both of them, which is why the two arrows in the drawing have the same length. The pull grows with both masses, and it gets weaker as the square of the distance.",
      "That leaves G. The masses and the distance tell us how the force changes, but not how strong it is to begin with. That's what G is for, a single fixed number that's the same everywhere. You can't figure it out by thinking. Somebody has to measure it, and we'll see how.",
    ], sketch: {
      kind: "free", after: 3, shows: "A large ball and a small ball. Each is pulled toward the other, and the two arrows are equally long. The distance r runs from the middle of one ball to the middle of the other",
      parts: [
        { circle: [0, 0], r: 1.1, fill: true, tone: "blue", label: "m₁", side: "above" }, { circle: [6, 0], r: 0.65, fill: true, tone: "gold", label: "m₂", side: "above" },
        { line: [[0, 0], [0, -1.7]], dash: true, tone: "quiet" }, { line: [[6, 0], [6, -1.7]], dash: true, tone: "quiet" }, { span: [[0, -1.7], [6, -1.7]], label: "r" },
        { arrow: [[0, 0], [2.3, 0]], tone: "orange", label: "F", side: "above" }, { arrow: [[6, 0], [3.7, 0]], tone: "orange", label: "F", side: "above" }, { dot: [0, 0] }, { dot: [6, 0] },
      ],
    } },
    { kind: "read", title: "Why both masses?", body: [
      "We got the 1/r² from Kepler's numbers. But why are the masses in there, and why are they multiplied?",
      "Start with the thing that's being pulled. Without air, everything falls equally fast, and it takes twice the force to make twice the mass fall that way. So the pull on something must be proportional to its own mass. Now, the pull goes both ways. The Earth pulls on the apple, and the apple pulls on the Earth just as hard. (The lesson on momentum shows why. We don't see the Earth move because that small force hardly budges something so massive.) So neither of them is special, and the force has to depend on the second mass in the same way as on the first.",
      "Doubling m₁ doubles the force, and doubling m₂ doubles it again. Multiplying the masses does exactly that, and adding them wouldn't.",
      "With this law, and the rule that forces change motion, you can calculate how the planets move. All three of Kepler's patterns come out, as we'll see in “Newton's laws of motion”. So does something Kepler didn't have: if an object is moving fast enough, it never comes back, because the pull fades before it can use up all of the object's speed.",
    ] },
    { kind: "work", title: "How fast must you throw a stone?", body: ["Now we can see what an orbit really is. Throw a stone sideways from a high mountain and it curves down to the ground. Throw it harder and it lands farther away, like the two gold paths in the drawing. But the Earth is round, so the ground curves away too. What if the ground curved away just as fast as the stone falls? Let's find the speed for that, on an Earth without air."], sketch: {
      kind: "free", shows: "The round Earth with a high mountain. Two stones thrown sideways from its top curve down to the ground, the faster one farther off. A third path runs once around the Earth and stays at the same height",
      points: { C: [0, 0], top: [0, 1.16], ahead: [0.906, 1.16], there: [0.714, 0.914] }, rough: "Everything but the Earth is drawn much too large.",
      parts: [
        { circle: "C", r: 1, fill: true, tone: "blue", name: "ground", label: "Earth" }, { line: [[-0.14, 0.99], "top", [0.14, 0.99]], closed: true, fill: true, tone: "green", weight: "thin", name: "mountain" },
        // Paths with half and 0.72 of the speed that is needed for the circle.
        { line: ["top", [0.043, 1.157], [0.086, 1.147], [0.128, 1.131], [0.17, 1.108], [0.21, 1.079], [0.25, 1.042], [0.287, 0.998], [0.322, 0.947]], smooth: true, tone: "gold", name: "throws" },
        { line: ["top", [0.078, 1.155], [0.156, 1.14], [0.232, 1.114], [0.305, 1.078], [0.376, 1.032], [0.443, 0.975], [0.505, 0.907], [0.561, 0.828]], smooth: true, tone: "gold", name: "throws" },
        { circle: "C", r: 1.16, tone: "orange", name: "orbit" }, { arc: "C", r: 1.16, from: 200, to: 140, tip: true, weight: "normal", tone: "orange", name: "orbit" },
        { arrow: ["top", "ahead"], dash: true, weight: "thin", tone: "ink", label: "v t", side: "above", name: "ahead" }, { arrow: ["ahead", "there"], tone: "purple", label: "4.9 m", side: "right", name: "fall" },
      ],
    }, lines: [
      { do: "In one second a stone falls 4.9 m", why: "It falls just like the apple. Moving sideways doesn't change how hard it's pulled, so after one second it's 4.9 m below the straight line it started on.", point: ["+ahead", "+fall"] },
      { do: "In one second the ground must also drop by 4.9 m", why: "Then the stone is as high above the ground as it was before, and the next second starts just like the first. It can go on like that all the way around.", point: ["+orbit", "ground", "fall"] },
      { do: "(v t)² = 2 r d", why: "This is our formula for how far a circle curves away, d = (v t)² / 2r. This time we know d and want v t, so we multiply both sides by 2r.", point: ["ahead", "fall"] },
      { do: "(v t)² = 2 × 6,370 × 0.0049 = 62.4", why: "The Earth's radius is 6,370 km. We write 4.9 m as 0.0049 km so that everything is in kilometers." },
      { do: "v t = √62.4 = 7.9 km", why: "The square root gives the distance the stone has to cover in one second.", point: ["ahead", "orbit"] },
    ], end: "So the stone needs a speed of 7.9 km/s. In each second it falls 4.9 m, and in each second the ground drops away by 4.9 m, so it keeps falling forever and never gets any lower. That's what being in orbit means." },
    { kind: "try", title: "Falling without landing", body: ["Just like the stone, a planet needs a certain speed to go around its star in a circle. Launch this one at different speeds. See if you can find a speed that makes it dive toward the star, one that makes it circle, and one that makes it leave for good."],
      demo: { module: "orbit", params: { speed: 24, distance: 1 }, sliders: ["speed", "starMass"] },
      saw: "At about 30 km/s the orbit is nearly a circle. Go slower and the planet dives in toward the star on a long oval. Above about 42 km/s it never comes back. With a heavier star, all of these speeds go up. And you're on a ride like this right now: every second the Earth travels 30 km along its orbit and falls 3 millimeters toward the Sun." },
    { kind: "read", title: "Going deeper: three millimeters, and no way back", body: [
      "Those 3 millimeters come from the same formula, d = (v t)² / 2r. In one second the Earth goes 30 km, and the Sun is 150 million km away. So d is 30² / (2 × 150,000,000) = 0.000003 km, which is 3 mm.",
      "But why should there be a speed from which nothing comes back? A planet flying outward is being pulled back the whole time, so it keeps losing speed. At the same time it's getting farther away, so the pull keeps getting weaker. It's a race. If the planet starts out slowly, it loses all its outward speed while the pull is still strong enough to bring it home. If it starts out fast enough, the pull fades so quickly that it can never take away the last bit of speed.",
      "The dividing line is about 1.4 times the speed for a circle, which here means 42 km/s instead of 30. The lesson “Work and stored energy” shows where that comes from by keeping track of the energy.",
    ] },
    { kind: "ask", question: "Why do astronauts float in the Space Station?", answer: 2, options: [
      { text: "There is no gravity up there", why: "At 400 km up, gravity is still almost 90% as strong as on the ground. The station is only 6% farther from the center of the Earth than you are." },
      { text: "There is no air up there to hold them down", why: "Air has nothing to do with it. The Moon has no air, and you could still stand on it." },
      { text: "They and the station are falling together", why: "Right. They're all falling around the Earth together at the same rate, so nothing presses the astronauts against the floor." },
    ] },
    { kind: "read", title: "Why the sea rises twice a day", body: [
      "A good law explains things nobody had in mind when they came up with it, and this one explained the tides. The Moon pulls on the Earth, and on its oceans. You might guess that the Moon just heaps up the water underneath it, but then the turning Earth would carry each beach past one high tide a day. Most coasts get two, a little over 12 hours apart. Where does the second one come from?",
      "The key is that the Earth isn't nailed down. The Moon doesn't simply go around the Earth. They both circle a point between them, and because the Earth has 81 times the mass of the Moon, that point is so close to us that it's actually inside the Earth, about 4,700 km from the center.",
      "So while the Moon is falling toward us, the whole Earth is falling toward the Moon too, all the time.",
    ] },
    { kind: "read", title: "Pulled apart by falling", body: [
      "Now compare three things that are all falling toward the Moon: the water on the side facing it, the Earth itself, and the water on the far side. They're at different distances, so the Moon pulls on them with different strengths, as the orange arrows show.",
      "The water facing the Moon is closest and gets pulled hardest, so it gets a little ahead of the Earth. The water on the far side gets pulled the least, so it's left a little behind. Think of three runners in a row, with the fastest in front and the slowest at the back. The one in the middle sees the other two moving away on both sides, even though all three are running the same way.",
      "So the water bulges out on both sides, and as the Earth turns, each coast passes through both bulges in a day. That would put the high tides 12 hours apart. It's really a little longer, because the Moon keeps moving along its orbit and the coast has to catch up with it.",
    ], sketch: {
      kind: "free", after: 1, shows: "The Earth with the Moon to its right. Three arrows point at the Moon. The one from the near side is the longest, the one from the middle is shorter, and the one from the far side is the shortest. The water around the Earth bulges out toward the Moon and away from it",
      rough: "The Moon belongs fifteen times as far away, and the water is drawn much too high.",
      parts: [
        // With the Moon 4 radii from the middle the pulls are as 1/3², 1/4² and 1/5².
        { circle: [0, 0], r: [1.45, 1.09], fill: true, tone: "blue", name: "water" }, { circle: [0, 0], r: 1, fill: true, tone: "green", name: "Earth" }, { thing: "moon", at: [4, 0], size: 0.54, label: "Moon", side: "above" },
        { arrow: [[1, 0], [2.33, 0]], tone: "orange", name: "near" }, { arrow: [[0, 0], [0.75, 0]], tone: "orange", name: "middle" }, { arrow: [[-1, 0], [-0.52, 0]], tone: "orange", name: "far" },
        { text: "most", at: [1.95, 0.25], tone: "orange", name: "near" }, { text: "least", at: [-0.53, 0.27], tone: "orange", name: "far" },
        { dot: [1, 0] }, { dot: [0, 0] }, { dot: [-1, 0] },
      ],
    } },
    { kind: "read", title: "A weak pull that moves a sea", body: [
      "The Moon doesn't lift the sea, though. What moves the water is only a difference: how hard the Moon pulls on the water, compared with how hard it pulls on the Earth as a whole. That leftover pull is about ten million times weaker than the Earth's own gravity. In the middle of a bulge it points straight up, against the full weight of the water, and it does almost nothing.",
      "Between the bulges it's a different story. There the leftover pull is slanted, so part of it, the purple arrow, points along the surface. The Earth's gravity can't fight that part, because it only pulls straight down. It's as if the sea were lying on a floor that's tilted by a hair. The slope is tiny, but it acts on a whole ocean, and it slowly drags water from everywhere toward the two bulges.",
      "Real tides also slosh around in their ocean basins, so exactly when they come and how high they get depends on the shape of the coast.",
    ], sketch: {
      kind: "free", after: 1, shows: "The Earth, with the Moon far off to the right. The leftover pull is drawn at places all around. At the near side and the far side it points straight outward. In between it slants toward the bulges. At one place it is split into a part that points up and a part along the surface",
      parts: [
        { circle: [0, 0], r: [1.26, 1.07], fill: true, tone: "blue", weight: "thin", name: "water" }, { circle: [0, 0], r: 1, fill: true, tone: "green", name: "Earth" },
        // The leftover at an angle a off the line to the Moon is 2 cos a along that line and sin a back toward it.
        ...[0, 145, 180, 215, 325].map((a) => [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)]).map(([x, y]): Part => ({ arrow: [[x, y], [1.9 * x, 0.55 * y]], tone: "orange", weight: "thin", name: "leftover" })),
        { line: [[1.193, 0.835], [1.556, 0.315], [1.183, 0.054]], dash: true, tone: "quiet" }, { arrow: [[0.819, 0.574], [1.193, 0.835]], tone: "gold", name: "up" }, { text: "up", at: [1.02, 1.03], tone: "gold", name: "up" }, { arrow: [[0.819, 0.574], [1.183, 0.054]], tone: "purple", label: "along", side: "left" },
        { arrow: [[0.819, 0.574], [1.556, 0.315]], tone: "orange" }, { arrow: [[2.15, 0], [2.8, 0]], dash: true, weight: "thin", tone: "ink", label: "to the\nMoon", side: "above" },
      ],
    } },
    { kind: "try", title: "Only the difference counts", body: ["This graph follows a line through the Earth that points at the Moon. It shows how much the Moon's pull at each place differs from its pull at the Earth's center. Above zero the difference points toward the Moon, and below zero it points away. Bring the Moon closer and see what happens."],
      demo: { plot: "tidalpull" },
      saw: "The near side gets a bit of extra pull and the far side is short by almost the same amount, about one millionth of 1 m/s². The effect grows fast as the Moon gets closer. Compare 520 with 260: at half the distance it's about 8 times as strong, not 4. That also explains the Sun. It pulls on us about 180 times as hard as the Moon does, but it's so far away that it raises tides less than half as high." },
    { kind: "work", title: "Going deeper: half the distance, eight times the tide", body: ["At half the distance the Moon's pull is 2 × 2 = 4 times as strong. But the leftover pull was 8 times as strong, so where does the other factor of 2 come from? Let's measure distances in Earth radii, which puts the center of the Earth 60 away from the Moon, and call the Moon's pull there 1."], lines: [
      { do: "Near side: (60 / 59)² = 1.034", why: "The water facing the Moon is one radius closer, at 59. The pull goes as 1 over the distance squared, so it's a little stronger there." },
      { do: "Far side: (60 / 61)² = 0.967", why: "The water on the far side is at 61, so it's pulled a little less." },
      { do: "Leftover: +0.034 and −0.033", why: "Only the difference from the center makes a tide, so we subtract the 1. The two leftovers are almost the same size, which is why the two bulges are almost alike.", ask: "Which part of these pulls makes the tide?" },
      { do: "Moon at 30: (30 / 29)² = 1.070", why: "Now bring the Moon to half the distance. One Earth radius is now 1 part in 30 instead of 1 in 60, so it makes about twice as much difference. The leftover is 7.0% of the pull instead of 3.4%." },
      { do: "4 × 2 = 8", why: "The whole pull is 4 times as strong, and the leftover is twice as big a share of it." },
    ], end: "So the tide goes as 1/r³, which is one step steeper than the pull itself. That's why the Moon beats the Sun. The Sun pulls on us about 180 times as hard, but it's 390 times as far away, so the leftover is a 390 times smaller share. 180 / 390 is 0.46, a bit less than half." },
    { kind: "ask", question: "Why is there a high tide on the side of the Earth facing away from the Moon?", answer: 0, options: [
      { text: "The Moon's pull is weaker there than on the rest of the Earth", why: "Right. The Earth falls toward the Moon slightly faster than that water does, so the water is left behind and bulges outward." },
      { text: "The Moon pushes water away on that side", why: "Gravity only pulls. Nothing in this story pushes." },
      { text: "The Earth blocks the Moon's pull, so the water there is free to rise", why: "Nothing blocks gravity. The water on the far side feels the Moon too, just a little less because it's farther away." },
    ] },
    { kind: "read", title: "Round worlds and a planet found on paper", body: [
      "Once you have a law like this, you can try it on everything you see. We'll look at three cases: why worlds are round, what Jupiter's moons do, and a planet that was discovered with pencil and paper.",
      "Why is the Earth round? Because every part of it pulls on every other part. Imagine a cube-shaped Earth. Its corners would be mountains thousands of kilometers high, and the rock at the bottom couldn't hold up that much weight. It would slowly give way and flow until the corners were gone, and what you'd end up with is a ball. A small rock in space can keep its corners, because its own gravity is so weak.",
      "The Earth isn't a perfect ball, though, because it spins. The ground at the equator is carried around in a big circle once a day, and some of the Earth's pull is used up just keeping it on that circle. So the equator is held down a little less firmly than the poles, and it bulges out by about 21 km.",
    ] },
    { kind: "read", title: "Jupiter's moons obey too", body: [
      "Jupiter's moons should follow the same rules as the planets, so let's check. We can't use years and Earth distances here, because Jupiter pulls more weakly than the Sun and the fixed number in Kepler's rule is different. But if we measure everything against Jupiter's moon Io, T² = a³ works again. Another moon, Ganymede, is 2.538 times as far from Jupiter as Io. The cube of that is 16.35, and the square root of 16.35 is 4.04, so Ganymede should take 4.04 times as long to go around. It does: 7.15 days, compared with Io's 1.77.",
      "There was one puzzle, though. Io disappears into Jupiter's shadow again and again, as regularly as a clock. But it seemed to run early when Jupiter was near us and late when Jupiter was far away. Why should a moon care where the Earth is?",
      "In 1676 Ole Rømer trusted the clock and blamed the messenger. We only see what happens at Jupiter when the light gets here. When Jupiter is on the far side of the Sun, the light also has to cross the Earth's whole orbit, an extra 300 million km. At 300,000 km per second, that takes up to 17 minutes more. That was the first real sign that light has a speed.",
    ], sketch: {
      kind: "free", after: 3, shows: "The Sun in the middle of the round orbit of the Earth, and Jupiter far to the right, 5.2 times as far from the Sun as we are. Light runs from Jupiter to the near side of the orbit, and on across it to the far side",
      points: { sun: [0, 0], jupiter: [5.2, 0], near: [0.985, 0.174], far: [-0.94, 0.342] },
      parts: [
        { circle: "sun", r: 1, tone: "blue", name: "orbit" }, { thing: "sun", at: "sun", size: 0.32, label: "Sun", side: "below" },
        { arrow: ["jupiter", "near"], tone: "gold", name: "light", label: "light", side: "above" }, { arrow: [[0.75, 0.196], [-0.82, 0.332]], tone: "gold", dash: true, weight: "thin", name: "light" },
        { dot: "near", tone: "blue", size: 1.6, label: "near", side: "above" }, { dot: "far", tone: "blue", size: 1.6, label: "far", side: "above" }, { dot: "jupiter", tone: "orange", size: 2.4, label: "Jupiter", side: "below" },
        { span: [[-1, -1.35], [1, -1.35]], label: "300 million km", side: "below" },
      ],
    } },
    { kind: "read", title: "A planet nobody had seen", body: [
      "If everything pulls on everything, then the planets also tug on each other, and their orbits can't be perfect ellipses. They aren't, and they're off by just the amounts the law predicts. But by the 1840s Uranus had drifted away from its calculated path. Was the law wrong?",
      "John Couch Adams and Urbain Le Verrier each bet that the law was fine and that an unseen planet was tugging on Uranus. Then they worked out where it had to be. While the unseen planet is ahead of Uranus, it pulls Uranus forward and Uranus gets ahead of schedule. Once Uranus has passed it, the same planet pulls it back, and Uranus falls behind. So the small errors, year after year, tell you where the unseen planet must have been.",
      "In 1846 astronomers in Berlin pointed a telescope where Le Verrier told them to look. Within an hour they had found Neptune, less than one degree from the spot he had calculated.",
    ], sketch: {
      kind: "pair", after: 2, names: ["Pulled forward", "Pulled back"],
      left: { kind: "free", shows: "Uranus runs to the right on the inner of two orbits around the Sun. On the outer one an unseen planet is ahead of it, so its pull points forward", parts: tugOnUranus(1) },
      right: { kind: "free", shows: "Now Uranus has overtaken the unseen planet, which is behind it, so the pull points back", parts: tugOnUranus(-1) },
    } },
    { kind: "work", title: "The number that was missing", body: [
      "The law was a huge success, but nobody knew how big G was. Couldn't we get it from an apple? We know how much an apple weighs, and the law tells us where that weight comes from.",
      "Let m be the mass of the apple, M the mass of the Earth, and R the Earth's radius. We'll write the apple's weight in two ways and compare them.",
    ], lines: [
      { do: "Weight = G M m / R²", why: "This is the law of gravity for the Earth and the apple. The apple is one Earth radius from the center." },
      { do: "Weight = m g", why: "This is the same weight, the way we wrote it in the lesson on energy. Here g = 9.8 m/s² is how quickly falling objects gain speed." },
      { do: "m g = G M m / R²", why: "It's the same pull both times, so the two have to be equal." },
      { do: "g = G M / R²", why: "The apple's mass is on both sides, so it cancels. That's why everything falls equally fast: the mass of the falling object drops out.", ask: "What cancels here, and what does that tell you about falling?" },
      { do: "g R² = G M", why: "Multiplying by R² puts the two things we can measure on the left and the two we don't know on the right." },
    ], end: "So the apple only gives us G times the mass of the Earth. A strong G with a light Earth would make it fall just as fast as a weak G with a heavy Earth. To find G by itself, we have to measure the pull between two masses that we already know." },
    { kind: "read", title: "Weighing the Earth in a shed", body: [
      "The trouble is that the pull between ordinary objects is tiny. Two people standing a meter apart attract each other with about the weight of one grain of sand.",
      "In 1798 Henry Cavendish managed to measure a pull like that. He hung a rod from a long, thin wire, with a small lead ball at each end, because a thin wire twists under a very slight force. Then he brought two large lead balls up close to the small ones, on opposite sides, so that both pulls turned the rod the same way. He watched through a telescope from outside the room, since even the warmth of his body would have stirred the air enough to spoil the experiment.",
      "From how far the rod turned he could find the force, once he knew how stiff the wire was. He got that by letting the rod swing back and forth, because a stiff wire swings it quickly and a soft one slowly. With today's numbers, the result is:",
      "G = 6.67 × 10⁻¹¹ N m² / kg²",
      "So two 1 kg masses, 1 meter apart, pull on each other with 0.0000000000667 newtons, when a single newton is only about the weight of an apple. (The units are just there so that the law comes out in newtons.) The pull is so weak that even today we know G to only four or five digits, fewer than almost any other basic constant.",
    ], sketch: {
      kind: "free", after: 2, shows: "A level rod hangs from the ceiling by a long wire. At each end is a small ball. A large ball lies beside each of them, behind it on the right and in front of it on the left, and pulls it with a small arrow. A dotted circle around the wire shows where the small balls can move",
      view: { turn: 18, lift: 28 }, points: { top: [0, 0, 2.9], middle: [0, 0, 0], left: [-2.2, 0, 0], right: [2.2, 0, 0], L: [-2.2, -1.5, 0], R: [2.2, 1.5, 0] },
      parts: [
        { line: [[-0.7, -0.6, 2.9], [0.7, -0.6, 2.9], [0.7, 0.6, 2.9], [-0.7, 0.6, 2.9]], closed: true, fill: true, tone: "ink", weight: "thin", name: "ceiling" }, { circle: "middle", r: 2.2, around: [0, 0, 1], dash: true, tone: "quiet", name: "circle" }, { line: "top middle", weight: "thin", label: "wire", side: "right" }, 
        { dot: "R", tone: "gold", size: 4.4, name: "large" }, { line: "left right", weight: "thick", tone: "ink", name: "rod" }, { arrow: ["right", [2.2, 0.8, 0]], tone: "orange", label: "pull", side: "left" },
        { dot: "left", tone: "blue", size: 1.9, name: "small" }, { dot: "right", tone: "blue", size: 1.9, name: "small" }, { dot: "L", tone: "gold", size: 4.4, name: "large" }, { arrow: ["left", [-2.2, -0.8, 0]], tone: "orange", label: "pull", side: "right" },
      ],
    } },
    { kind: "read", title: "And now, the mass of the Earth", body: [
      "With G in hand, we can weigh the Earth. The apple gave us g R² = G M. Divide both sides by G, and there it is:",
      "M = g R² / G",
      "Everything on the right can be measured. You get g from a falling stone, R from surveying the Earth, and G from two lead balls in a shed. I'll let you put in the numbers. For the powers of ten, remember that 10⁶ squared is 10¹², and that dividing by 10⁻¹¹ is the same as multiplying by 10¹¹.",
    ] },
    { kind: "number", question: "Do what Cavendish made possible. With g = 9.8 m/s², R = 6.37 × 10⁶ m and G = 6.67 × 10⁻¹¹, what is the mass of the Earth, in units of 10²⁴ kg?", answer: 5.96, unit: "× 10²⁴ kg", hint: "M = g R² / G. Start with 6.37² = 40.6, then work out 9.8 × 40.6 / 6.67. For the powers of ten, 10¹² divided by 10⁻¹¹ is 10²³.", why: "9.8 × 40.6 / 6.67 is 59.6, and times 10²³ that's 5.96 × 10²⁴ kg. This tells us something about a place nobody can visit. The Earth is 5.5 times as heavy as the same volume of water, but ordinary rock is only about 2.7 times as heavy. So the inside must be much denser than the ground we walk on. Earthquake waves have since shown why: the Earth has a core, mostly iron, squeezed hard by the weight above it." },
    { kind: "work", title: "Work one through: your weight on Mars", body: [
      "The law tells you your weight on any world: it's G M m / R². Say you weigh 600 N here and you take a trip to Mars, which has 0.107 of the Earth's mass and 0.53 of its radius. What do you weigh there?",
      "We don't have to put in all the big numbers again. G stays the same, and so does your mass m. Only M and R change, so it's enough to see what each of those does to your weight.",
    ], sketch: {
      kind: "free", shows: "The Earth, and beside it Mars, which is 0.53 times as wide. A person stands on top of each, and an arrow for the weight points at the center of the world below. The arrow on Mars is much shorter", rough: "The people are drawn much too large.",
      parts: [
        { circle: [0, 0], r: 1, fill: true, tone: "blue", name: "Earth" }, { circle: [2.35, 0], r: 0.53, fill: true, tone: "gold", name: "Mars" }, { text: "Earth", at: [0, -1.18], name: "Earth" }, { text: "Mars", at: [2.35, -0.71], name: "Mars" },
        { line: [[0, 0], [0.94, -0.342]], tone: "ink", label: "R", side: "below", name: "Earth radius" }, { line: [[2.35, 0], [2.848, -0.181]], tone: "ink", name: "Mars radius" }, { text: "0.53 R", at: [3.27, -0.25], name: "Mars radius" },
        { thing: "person", at: [0, 1], size: 0.32 }, { thing: "person", at: [2.35, 0.53], size: 0.32 },
        { arrow: [[0, 1], [0, 0.1]], tone: "orange", label: "600 N", side: "left", name: "Earth weight" }, { arrow: [[2.35, 0.53], [2.35, 0.188]], tone: "orange", name: "Mars weight" }, { text: "228 N", at: [2.92, 0.72], tone: "orange", name: "Mars weight" },
      ],
    }, lines: [
      { do: "Less mass: 0.107 times your weight", why: "Your weight is proportional to M. If the mass were the only difference, you'd have just 0.107 of your weight left.", point: ["Mars", "Earth weight"] },
      { do: "Smaller world: 1 / 0.53² = 1 / 0.281 = 3.56 times your weight", why: "Mars is also smaller, so you're standing closer to its center, and that makes the pull stronger. R is squared and on the bottom, so we divide by 0.53².", ask: "Mars is smaller than the Earth. Does that make you heavier or lighter?", point: ["Earth radius", "Mars radius"] },
      { do: "Together: 0.107 × 3.56 = 0.38", why: "Both changes happen at once, so we multiply the two factors." },
      { do: "0.38 × 600 N = 228 N", why: "Now apply that to your weight here.", point: ["Earth weight", "+Mars weight"] },
    ], end: "So if you weigh 600 N here, you'd weigh about 230 N on Mars. Your mass is the same as when you left. Only the pull on it is different." },
    { kind: "number", question: "The Moon has 1/81 of the Earth's mass and 0.27 of its radius. You weigh 600 N on the Earth. What would you weigh on the Moon?", answer: 101.6, unit: "N", hint: "With 81 times less mass, your weight is divided by 81. But you're also closer to the center, which makes the pull stronger: divide by 0.27².", why: "600 / 81 is 7.4. Dividing that by 0.27², which is 0.073, gives about 102 N. That's roughly one sixth of your weight here." },
    { kind: "read", title: "Does it work among the stars?", body: [
      "Newton said that every piece of matter pulls, so the law ought to work far beyond the solar system. Many stars come in pairs, and if you follow a pair through a telescope over the years, you can watch one star go around the other in an ellipse, sweeping out equal areas. You already know what that means. Equal areas say the pull points from one star straight at the other, and an ellipse with the other star at a focus is what a 1/r² pull gives. It's the same law out there.",
      "Gravity also gathers stars into groups, hundreds of thousands of them in round clusters and hundreds of billions in galaxies like ours. It even makes new ones. When a cloud of gas is pulled together by its own gravity, the atoms speed up as they fall inward, and fast atoms are what heat is. So the cloud gets hotter and hotter until it becomes a star.",
    ] },
    { kind: "work", title: "Galaxies that turn too fast", body: ["When we get to whole galaxies, though, something doesn't add up. They turn too fast for the matter we can see in them. The graph shows how fast the stars move at different distances from the middle of a galaxy, and we can work out what we'd expect."], sketch: {
      kind: "curves", x: [0, 10], y: [0, 1.25], names: ["distance from the middle", "speed"],
      curves: [
        // Expected: the pull of matter that is packed into the middle. Measured: with more matter that reaches far out.
        { of: "sqrt(1.82 (1 - exp(-x^2 / 2)) / x + 0.7 x^2 / (x^2 + 9))", from: 0.02, name: "measured", tone: "orange" }, { of: "sqrt(1.82 (1 - exp(-x^2 / 2)) / x)", from: 0.02, name: "expected", tone: "blue", dash: true },
      ],
      also: [{ text: "measured", at: [7.8, 1.07], tone: "orange", name: "measured" }, { text: "expected", at: [7.8, 0.63], tone: "blue", name: "expected" }],
    }, lines: [
      { do: "Planets: the farther out, the slower", why: "Nearly all the mass in the solar system is in the Sun, at the center. We found that v² then goes as 1/r, so a planet four times as far out moves at half the speed." },
      { do: "Expected in a galaxy: the outer stars get slower too", why: "Most of the light comes from the middle. If most of the matter were there too, the outer stars would move like planets around the Sun.", ask: "Most of a galaxy's light comes from its middle. How should its outer stars move?", point: ["+expected"] },
      { do: "Measured: about as fast as the stars farther in", why: "At that speed the outer stars should fly off, by Newton's law and by Einstein's, unless something else is pulling on them.", point: ["measured", "expected"] },
    ], end: "Most physicists think there's a lot of matter out there that gives off no light, and they call it dark matter. But nobody has ever caught a piece of it, and a few people wonder instead whether the law itself changes at such huge distances. We don't know yet." },
    { kind: "read", title: "A strange coincidence", body: [
      "There's something odd about the law that's easy to miss. Mass does two different jobs. It decides how hard gravity pulls on something, and it also decides how hard that thing is to get moving, which we call inertia. A stone with ten times the mass of another is pulled ten times as hard, but it's also ten times as hard to move. The two effects cancel, and the stones fall side by side.",
      "Why should the same number do both jobs? With electric forces it doesn't. How hard an object is pulled depends on its electric charge, and charge has nothing to do with how hard it is to move. If you take two objects with the same charge and different masses, they don't move together. As far as we know, gravity is the only force that pulls on exactly the thing that also resists being moved.",
    ] },
    { kind: "read", title: "How exact is it?", body: [
      "Maybe the two only match approximately. Suppose they agreed perfectly for gold but were off by a little for wood. Then gold and wood wouldn't fall quite side by side. So people have been comparing different materials, more and more carefully, looking for the smallest difference.",
      "Newton hung equal weights of materials like gold, wood and salt as pendulums, and saw no difference to one part in a thousand.",
      "By 1909 Loránd Eötvös had gotten to a few parts in a billion, using a rod on a twisting wire with a different material at each end. The Earth's gravity pulls on both materials. But the Earth also carries them around as it turns, and the force needed for that depends on their inertia. If one material had more pull for its inertia than the other, the rod would twist. It didn't.",
      "In the 1960s Robert Dicke's group did about a hundred times better. And by 2022, two cylinders of different metals falling around the Earth in a satellite had been shown to match to a few parts in 10¹⁵, which is a 1 with 15 zeros. That hardly looks like a coincidence. Einstein didn't think it was one either, and he had made this match the starting point of his own theory of gravity a century earlier.",
    ] },
    { kind: "ask", question: "Suppose gravity pulled a little harder on gold than on wood, for the same inertia. A gold ball and a wooden ball of the same size hang on strings of the same length, in a vacuum, and are let go together. What would you see?", answer: 0, options: [
      { text: "They would get out of step, a little more with each swing", why: "Right. The gold ball would be pulled back a little more strongly for its inertia, so each of its swings would take a little less time. Even a tiny difference adds up over many swings, which is why a pendulum makes such a good test." },
      { text: "The gold ball would swing faster, as heavier balls do anyway", why: "Being heavier doesn't make it swing faster. The gold ball is pulled harder, but it's also harder to move, and in our world the two cancel. Real pendulums of the same length stay in step." },
      { text: "Nothing, since a pendulum depends only on its length", why: "That rule only holds because gravity and inertia match exactly, and here we're supposing that they don't." },
    ] },
    { kind: "read", title: "But what is it?", body: [
      "The law tells us how strong the pull is. It doesn't say a word about how the Sun manages to pull on us across empty space. People asked Newton, and he said he didn't know and wouldn't publish guesses. Has anyone found some machinery behind it since then?",
      "Here's a clever attempt, worked out by Georges-Louis Le Sage in the 1700s. Suppose space is full of tiny particles flying in all directions and hitting everything. Normally the hits balance out, as many from the left as from the right. But the Sun would block some of them, so the Earth would get hit less on the side facing the Sun. The hits from the other side would then push it toward the Sun.",
      "It even gives the right law. From twice as far away, the Sun looks half as wide and half as tall. So it covers a quarter as much of the sky and blocks a quarter as many particles, and there's your 1/r².",
      "So we wouldn't need any mysterious pull, just a lot of little bumps. But remember that the Earth is moving through this rain of particles at 30 km/s. Can you see what goes wrong?",
    ], sketch: {
      kind: "free", after: 2, shows: "The Earth is hit by particles from all sides, drawn as thin arrows. On the left stands the Sun, and the particles from that side stop at it. Between the two lies an empty shadow. A thick arrow shows that the Earth is pushed toward the Sun",
      parts: [
        { line: [[0, 0.98], [4, 0.45], [4, -0.45], [0, -0.98]], closed: true, fill: true, tone: "purple", weight: "none", name: "shadow" }, { text: "shadow", at: [1.95, 0.42], tone: "purple", name: "shadow" },
        ...[0, 45, 90, 135, 225, 270, 315].map((a) => [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)]).map(([x, y]): Part => ({ arrow: [[4 + 1.75 * x, 1.75 * y], [4 + 0.58 * x, 0.58 * y]], weight: "thin", tone: "blue", name: "rain" })),
        ...[-0.5, 0, 0.5].map((y): Part => ({ arrow: [[-2.6, y], [-1.52, y]], weight: "thin", tone: "blue", name: "blocked" })),
        { thing: "sun", at: [0, 0], size: 2, label: "Sun", side: "below" }, { arrow: [[4, 0], [2.5, 0]], weight: "thick", tone: "orange", name: "push" }, { thing: "planet", at: [4, 0], size: 0.95, name: "Earth" }, { text: "Earth", at: [4.95, 0.3], small: true, name: "Earth" },
      ],
    } },
    { kind: "ask", question: "Why does the idea of a rain of tiny particles fail?", answer: 2, options: [
      { text: "It gives the wrong weakening with distance", why: "That's the part that works. At twice the distance the Sun covers a quarter as much of the sky, so its shadow is a quarter as strong." },
      { text: "Nobody has seen the particles", why: "That wouldn't be enough to sink it. Atoms were a good idea long before anyone could see one. An idea fails when it predicts something that doesn't happen." },
      { text: "It would slow down the moving Earth", why: "Right. The Earth would run into more particles in front than behind, the way you feel wind in your face when you ride a bike on a calm day. That drag would have made the Earth spiral into the Sun long ago, and it's been going around for over 4 billion years." },
    ] },
    { kind: "read", title: "How weak is weak?", body: [
      "Electric forces also get weaker as 1/r². So could gravity just be some form of electricity? Let's compare the two. A pair of electrons push each other apart electrically, and they also pull each other together by gravity. The electric push is about 4 × 10⁴² times as strong.",
      "You might ask how far apart they are, but it doesn't matter. If you double the distance, both forces get 4 times weaker, and the ratio between them stays the same.",
      "That number is a 4 followed by 42 zeros, and it's hard to imagine how big that is. If you lined up protons, the cores of hydrogen atoms, all the way across the visible universe, you'd need only about 5 × 10⁴¹ of them.",
    ] },
    { kind: "work", title: "Going deeper: where the 42 zeros come from", body: ["Since the distance doesn't matter, we'll pick an easy one and put two electrons 1 meter apart. An electron has a mass of 9.1 × 10⁻³¹ kg."], lines: [
      { do: "Gravity: 6.67 × 10⁻¹¹ × (9.1 × 10⁻³¹)² = 5.5 × 10⁻⁷¹ N", why: "This is the law of gravity with r = 1 and an electron for both masses." },
      { do: "Electricity: 2.3 × 10⁻²⁸ N", why: "The electric law comes in a later lesson. It has the same form as gravity, with charges instead of masses, and it was measured in the same way, with a rod on a wire." },
      { do: "2.3 × 10⁻²⁸ / (5.5 × 10⁻⁷¹) = 4 × 10⁴²", why: "We divide one by the other. 2.3 / 5.5 is 0.42, and for the powers of ten, −28 − (−71) = 43. So we get 0.42 × 10⁴³, which is 4.2 × 10⁴²." },
    ], end: "So between two electrons, gravity is so weak that you can forget about it completely." },
    { kind: "read", title: "Where could such a number come from?", body: [
      "If gravity is that weak, why is it the force we feel all day long? Because electric charges come in two kinds, plus and minus, and they cancel. A stone contains as much of one as of the other, so its electric pushes and pulls on you add up to nothing. But there's no such thing as negative mass, as far as anyone knows. Every kilogram of the Earth pulls on you, and all those tiny pulls add up to your weight.",
      "As for where the number comes from, nobody knows. Some people noticed that the age of the universe is a huge number too, about 10⁴¹, if you count it in units of the time light needs to cross a proton. But the universe keeps getting older. So maybe the other number grows along with it, and gravity is slowly getting weaker.",
      "It was worth checking. If G had been bigger long ago, the Sun would have been squeezed harder by its own gravity. It would have burned brighter, and the Earth would have been hotter than the rocks and fossils allow. We can also check directly by timing laser light that's bounced off mirrors on the Moon, because a weakening pull would let the Moon's orbit grow. If G changes at all, it's by less than about one part in ten trillion a year.",
    ] },
    { kind: "read", title: "Einstein's correction", body: [
      "There's a real problem hiding in Newton's law. It uses the distance r as it is right now, so if the Sun suddenly moved, we'd feel it instantly. But Einstein found that nothing can carry news faster than light, and even light takes 8 minutes to get here from the Sun. So Newton's law can't be the last word.",
      "In Einstein's theory of 1915, mass bends space and time, and freely moving objects follow the bends. To get a feeling for that, imagine two people who start at different places on the equator and both walk straight north. Neither of them ever turns, and nothing pulls them together. But they get closer and closer, and at the pole they meet, because the ground they're walking on is curved. In the same way a planet goes as straight as it can, through space and time that the Sun has bent.",
      "Light is affected too. It has energy, and energy acts like mass, so light must fall as well. When starlight passes close to the Sun, its path curves, and by twice as much as you'd get if you treated light as a very fast stone in Newton's theory. Measurements agree with Einstein.",
    ], sketch: {
      kind: "free", after: 2, shows: "A ball like the Earth. Two lines start side by side on the equator, both straight north, and run together until they meet at the pole", view: { turn: 0, lift: 28 }, points: { M: [0, 0, 0], pole: [0, 0, 2] },
      parts: [
        { circle: "M", r: 2, around: [0, -0.8829, 0.4695], fill: true, tone: "blue", name: "ball" }, { arc: "M", r: 2, from: 180, to: 360, around: [0, 0, 1], tone: "blue", label: "equator", side: "below" },
        ...[-32, 32].flatMap((side): Part[] => [
          { line: northFrom(side, 18), tone: "orange", weight: "thick", name: "paths" }, { arrow: northFrom(side, 8), tone: "orange", name: "paths" }, { dot: northFrom(side, 0)[0], tone: "orange", size: 1.5, name: "paths" },
        ]),
        { dot: "pole", size: 1.3, name: "pole" }, { text: "pole", at: [0, 0, 2.62], name: "pole" },
      ],
    } },
    { kind: "read", title: "Where Newton ends and Einstein goes on", body: [
      "Mercury had been giving a hint for a long time. Its ellipse slowly turns, so that its closest point to the Sun moves a little with every orbit. The tugs of the other planets explain most of that, but 43 seconds of arc per century were left over. That's tiny, about 1/84 of a degree. People looked for another unseen planet, but this time there wasn't one. The law itself had to change, and Einstein's theory gives just the missing amount.",
      "In 2017 we also got to check how fast gravity travels. Two stars had crashed together, and the ripples of gravity from the crash reached us about 2 seconds before a flash of gamma rays, which are a kind of light. They had both been on the way for some 130 million years. After a trip like that, 2 seconds is nothing, and the flash may simply have started a moment later. So gravity does travel at the speed of light.",
      "For planets, bridges and tides, Newton's law is still all you need. But satellite navigation needs Einstein. It works by timing signals from clocks in orbit, and according to Einstein those clocks run ahead of ours by 38 millionths of a second a day. That sounds like nothing until you remember that light covers 11 km in that time.",
      "And the story isn't finished. Matter follows the rules of quantum mechanics, and nobody has yet come up with a tested theory of gravity that does.",
    ] },
  ],
  recap: [
    "Kepler found three patterns: planets move on ellipses, they sweep out equal areas in equal times, and T² = a³.",
    "Equal areas mean that the force points straight at the Sun. The third pattern means that it gets weaker as the square of the distance.",
    "F = G m₁ m₂ / r², between any two masses. It's the same pull that drops an apple and holds the Moon.",
    "Being in orbit means falling around the Earth without ever landing. Astronauts float because they're falling, not because gravity is gone.",
    "Tides come from the difference in the Moon's pull across the Earth, so there are two bulges and two high tides a day.",
    "Once G was measured in a laboratory, we could work out the mass of the Earth.",
    "The law says how strong gravity is, but not how it works. Einstein improved on it, and it still doesn't fit together with quantum mechanics.",
    "In the next two lessons we make motion and force exact, so that you can work out an orbit yourself. Later on, electric forces will turn out to follow 1/r² too.",
  ],
};
