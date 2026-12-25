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
  slug: "gravity", title: "Gravity", question: "What holds the solar system together?", minutes: 112,
  description: "From Kepler's patterns to Newton's law of gravity, with orbits to launch, the tides, weighing the Earth, and what is still not known.",
  steps: [
    { kind: "read", title: "Dots that wander", body: [
      "Watch the sky for some months and a few of the bright dots do not stay in place among the stars. They drift, slow down, turn back for a while and go on. The Greeks called them wanderers, planets. What path are they really following?",
      "In 1543 Copernicus argued that the planets, with the Earth among them, all go around the Sun. The strange turning back is then easy to explain. For the outer planets it happens when our own faster planet overtakes a slower one, as a car you pass seems to slide backwards against the hills. The other car never turned around, and neither did the planet. Only your own place changed. In the sketch we follow the blue line and a slower planet the orange one, both to the right. The dotted lines are our view at three moments, and the gold dots are the places among the far stars where we see the planet. There it slides to the left.",
      "But the old picture, with the Earth in the middle, also matched the rough tables of the day. Nobody could tell which was right. If two pictures put a planet a tenth of a degree apart, and your measurement may be wrong by a whole degree, then it fits both, and you can argue for ever.",
      "What was missing was good numbers. From 1576, on a small Danish island, Tycho Brahe and his helpers recorded the places of the planets for some twenty years. The telescope had not been invented. They sighted along instruments taller than a person, and were usually right to about a thirtieth of a degree, the width of a small coin seen from 30 meters. No earlier table came close to that.",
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
      "Johannes Kepler inherited Tycho's numbers and worked on them for years. He found three patterns: one for the shape of the path, one for the speed along it, and one for the time of a whole trip.",
      "First, a planet's path is an ellipse, with the Sun at one focus. To draw an ellipse, push two pins into a board, lay a loose loop of thread around them, pull it tight with a pencil and go around. Each pin marks a focus. The Sun is at one of them, not in the middle, and at the other there is nothing.",
      "The thread keeps one thing the same, its length. The piece that runs between the pins, the dotted line in the sketch, does not change either. So the way from the pencil to one pin and the way to the other, the orange and the purple piece, always add up to the same number. If the pencil comes nearer to one pin, it goes farther from the other by just as much.",
      "Put both pins in one place and you get a circle. Pull them apart, and the oval gets longer and thinner. For most planets the pins would stand so close together that the path looks like a circle whose Sun is a little off center. That is why it took numbers as good as Tycho's to see the ellipse at all.",
    ], sketch: { kind: "orbit", after: 2, e: 0.55, string: 70, show: ["sun", "path"], labels: { sun: "Sun", empty: "empty pin" }, also: [{ line: "sun~empty:0.2 empty", dash: true, tone: "quiet", name: "string" }, { dot: "planet", label: "pencil", side: "above" }] } },
    { kind: "read", title: "Equal areas in equal times", body: [
      "Second, a planet moves faster when it is nearer the Sun. The exact rule: draw a line from the Sun to the planet, and in equal times that line sweeps over equal areas.",
      "What does it mean that a line sweeps? Think of a wiper that passes over a car window. Here one end of the wiper is fixed at the Sun and the other end follows the planet, so on the way it gets longer and shorter. In one day it passes over a long thin piece, nearly a triangle. The rule says that today's piece is as large as yesterday's, and as that of any other day. The sketch shows two such pieces, swept in the same time. The gold one is short and wide, the blue one long and thin, and they are equally large.",
      "Near the Sun the line is short, so the planet must hurry to cover the same area. By how much? The area of a triangle is ½ × base × height. Take as the base the short piece of path covered in one day. Then the height is the distance to the Sun. At half the distance the height is half as large, so the base must be twice as long. The planet goes twice as far in a day.",
      "So distance times speed gives the same number. This is exact at the nearest and at the farthest point, where the planet moves square across the line to the Sun. In between it also moves along the line, and that part of the motion sweeps over nothing.",
    ], sketch: { kind: "orbit", after: 2, e: 1 / 3, areas: [[-0.05, 0.05], [0.45, 0.55]], show: ["sun", "path", "areas"], labels: { sun: "Sun" } } },
    { kind: "try", title: "Watch it hurry", body: ["This planet starts on the right, too slow for a circle. Run it and watch the speed. Pause at the closest point and multiply distance by speed. Do the same at the start."],
      demo: { module: "orbit", params: { speed: 24, distance: 1 }, sliders: ["speed", "distance"] },
      saw: "The star sits off to one side of the oval. The planet starts at 1 AU (one Earth distance) at 24 km/s, and passes closest at about 0.48 AU at 50 km/s. Both products are 24. At these two points the motion is square across the line to the star, so equal products mean equal areas swept each second." },
    { kind: "read", title: "Bigger orbits take longer", body: [
      "Third, bigger orbits take longer, in one particular way: the square of the time for one trip grows as the cube of the size. If T is the time in years and a is the average of the nearest and farthest distances from the Sun, counted in Earth distances, then:",
      "T² = a³",
      "In words: time times time equals distance times distance times distance. Take an orbit twice as large as ours. Then a³ is 2 × 2 × 2 = 8, so T times T must be 8 as well, and T is √8, about 2.8 years. The size has doubled, and the time has almost tripled.",
      "Why does no other number stand in this formula? Because of the way we count. For the Earth itself T is 1 and a is 1, and that fits. In seconds and meters a fixed number would stand in front of a³, one and the same number for all the planets.",
    ] },
    { kind: "work", title: "Test it on Mars", body: ["Mars is 1.52 Earth distances from the Sun. How long should it take to go around once?"], lines: [
      { do: "a³ = 1.52 × 1.52 × 1.52 = 3.51", why: "1.52 × 1.52 is 2.31, and 2.31 × 1.52 is 3.51." },
      { do: "T² = 3.51", why: "The rule says that T² and a³ are equal." },
      { do: "T = √3.51 = 1.87 years", why: "We need the number that gives 3.51 when it is multiplied by itself. That is what the square root means. Check: 1.87 × 1.87 is 3.50.", ask: "We know T times T. How do we get T alone?" },
    ], end: "Mars really takes 1.88 years, and with the finer distance 1.524 we get that too. We needed nothing about Mars except how far away it is." },
    { kind: "number", question: "A planet orbits 4 times farther from the Sun than the Earth. How many years does one orbit take?", answer: 8, unit: "years", hint: "T² = a³. With a = 4, work out 4 × 4 × 4 and take the square root.", why: "4³ = 64, and √64 = 8 years." },
    { kind: "try", title: "One rule for all the planets", body: ["Slide to the real planets: Mars at 1.5, Jupiter at 5.2, Saturn at 9.5. Why does the curve climb above the straight line?"],
      demo: { plot: "keplerthird" },
      saw: "Mars takes about 1.8 years, Jupiter almost 12 and Saturn about 29. Far planets lose twice: their path is longer, and they also move more slowly along it. Jupiter goes at 13 km/s and we go at 30." },
    { kind: "work", title: "Going deeper: how slow is Jupiter?", body: ["The graph said that Jupiter moves at 13 km/s, against our 30. We can find that from one number: Jupiter is 5.2 Earth distances from the Sun. Speed is the length of the path divided by the time it takes."], lines: [
      { do: "Its path is 5.2 times as long as ours", why: "Once around a circle is 2π times the radius. Make the radius 5.2 times as large, and the way around grows by the same factor." },
      { do: "Its trip takes √(5.2³) = √140.6 = 11.9 years", why: "This is Kepler's third pattern again: 5.2 × 5.2 × 5.2 is 140.6, and then we take the square root." },
      { do: "Its speed is 5.2 / 11.9 = 0.44 of ours", why: "At our speed, a path 5.2 times as long would take 5.2 years. Jupiter needs more than twice as long as that, so it must be going at less than half our speed.", ask: "Would 5.2 years be enough if Jupiter went as fast as we do?" },
      { do: "0.44 × 30 km/s = 13 km/s", why: "The 30 is our own speed: the path of the Earth is 2π × 150 million km = 942 million km long, and a year has 31.6 million seconds." },
    ], end: "Far out, planets go slowly. In a while that will tell us how quickly the pull of the Sun gets weaker." },
    { kind: "read", title: "What pushes a planet along?", body: [
      "Kepler had the patterns but not the reason. The natural question was: what keeps pushing the planets forward so that they do not stop?",
      "It was the wrong question. A cart stops when nobody pushes it, so it is easy to believe that every motion needs a push. But something is holding the cart back: friction. Galileo looked at balls on smooth slopes. Going down, a ball gains speed. Going up, it loses speed. On a level surface it should do neither. So Galileo had seen that a ball on a smooth level surface has no reason to stop.",
      "Put in its final form: a moving thing, left entirely alone, keeps going in a straight line at the same speed. Nothing needs to push a planet forward. What needs explaining is that it does not go straight.",
    ] },
    { kind: "read", title: "Look at the change", body: [
      "Newton turned this into a rule. To change the speed of a thing, or the direction it moves in, takes a force. The change goes the way the force points, and twice the force makes twice the change in the same time. Tap a rolling ball on its left side, and it swerves to the right. Tap it harder, and it swerves more.",
      "So look at the change. With no force on it, the planet would be found an hour from now straight ahead, at the end of the dotted line. It is not there. It is a little to one side, the side where the Sun is. The purple arrow is this change. The path of a planet bends toward the Sun. Then the force must pull toward the Sun.",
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
      { text: "Forward, along its path, to keep it moving", why: "Moving needs no push. With a forward force the planet would speed up." },
      { text: "Sideways, straight toward the Sun", why: "Right. The speed stays the same and only the direction bends, so the force points to the side the path bends to." },
      { text: "Outward, away from the Sun", why: "An outward force would bend the path away from the Sun. You may be thinking of being pressed to the side of a turning car, where your body only tries to go straight on." },
    ] },
    { kind: "read", title: "Why equal areas mean a pull toward the Sun", body: [
      "A path that bends to the Sun's side tells us roughly where the force points. We can do better than a guess. Kepler's equal areas say that it points exactly at the Sun, and the proof, which is Newton's, uses nothing but triangles.",
      "It needs one fact about them. The area is ½ × base × height, and any of the three sides may be called the base. The height is how far the third corner is from the line on which the base lies, measured square to that line. Now slide the third corner along, parallel to the base, on the dotted line in the sketch. The triangle leans over more and more, but the height stays the same, and so does the area.",
      "We go in three steps: a planet with no force on it, then one that gets a single short tug, and then one that is pulled all the time.",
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
      "Imagine first a planet with no force on it. It coasts along a straight line and covers the same distance in every tick of the clock, let us say 2 steps. The line passes the Sun at a distance of 3 steps. Draw lines from the Sun to its position at each tick and you get a row of triangles, as in the sketch. How large are they?",
      "The bases are the pieces of path, all 2 long and on one line. The third corner is always the Sun, 3 steps from that line. So every height is 3. The later triangles look longer and thinner, but the area is always ½ × 2 × 3 = 3. Same base, same height, same area.",
      "So even a coasting planet sweeps equal areas. No pull is needed for that. The question is what a pull does to them.",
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
      "Now give the planet a short tug at one of the ticks, aimed straight at the Sun. Is the next triangle still as large as the one before?",
      "We need names for the points. S is the Sun. A is where the planet was one tick earlier, and B is where it gets the tug. C is where it would be one tick later without the tug. And D, which we draw in a moment, is where it really is.",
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
      { do: "Without the tug, S B C is as large as S A B", why: "This is the coasting planet again. Same base, same height, same area.", point: ["SAB", "SBC"] },
      { do: "The tug moves the corner from C to D", why: "The old motion alone would bring the planet to C. The tug adds a small motion of its own, in the direction of the tug.", point: ["tug", "+shift", "+D"] },
      { do: "The shift from C to D is parallel to the line S B", why: "The tug was aimed from B straight at S, and the shift has the direction of the tug.", ask: "Which way does the shift go, compared with the line from B to the Sun?", point: ["shift", "tug", "+base"] },
      { do: "Take S B as the base of S B C and of S B D", why: "Both triangles have this side, the line from the Sun to the place of the tug.", point: ["base", "SBC", "+SBD"] },
      { do: "C and D are equally far from the base", why: "The far corner has slid along a direction parallel to that base, the dotted line, so it is as far from the base as before.", ask: "What has happened to the height, now that C has slid to D?", point: ["base", "+parallel", "C", "D"] },
      { do: "S B D is as large as S B C, and so as large as S A B", why: "Same base, same height. The area has not changed.", point: ["SAB", "SBD"] },
    ], end: "We never asked how hard the tug was. A gentle one and a hard one leave the area alone, as long as they aim at the Sun." },
    { kind: "read", title: "Other tugs, and a pull that never stops", body: [
      "That was a tug at the Sun. Tug the planet in any direction off the line S B, and the area does change. The far corner now moves toward the line or away from it, so the height is different. A tug that is turned forward, along the motion, makes the triangle larger. A tug that is turned backward makes it smaller.",
      "But the Sun does not tug now and then. It pulls all the time. So cut the time into short ticks, with a small tug at each of them, the orange arrows in the sketch. Every tug at the Sun leaves the next triangle as large as the last one, so all of them are equal. Make the ticks shorter and the tugs smaller, as far as you like. The path with corners turns into a smooth curve, and the areas stay equal all the way.",
      "One case is left: a push straight away from the Sun. It lies on the same line, so it would keep the areas equal too. But it would bend the path outward, and the planets bend inward. So Kepler's second pattern tells us one clear thing: the force points at the Sun. It says nothing yet about how strong it is.",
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
    { kind: "try", title: "Tug it yourself", body: ["The Sun is in the lower left corner. The planet goes from left to right. Lines from the Sun meet it at three ticks of the clock and make two triangles. It is tugged at the second tick. First pull straight at the Sun, gently and then hard, and compare the two triangles. Then turn the tug away from the Sun."],
      demo: { plot: "suntug" },
      saw: "A tug straight at the Sun, however hard, leaves the second triangle as large as the first. Turn the tug forward, above zero, and the triangle grows. Turn it back, below zero, and it shrinks. So equal areas are the mark of a pull that points at the Sun." },
    { kind: "read", title: "Falling without getting closer", body: [
      "We know where the pull points. How strong is it? The third pattern gives the strength, because it tells how fast the planets move at different distances. We go in two halves. First: how quickly must a thing be pulled aside, to stay on a circle? Then: what do Kepler's numbers say about that?",
      "Take circles, to keep it simple. The real ellipses get their turn at the end. A thing on a circle never comes closer to the center, so does it fall at all? Compare it with where it would be if nothing pulled. Then it would go straight ahead, and that leads away from the circle. In every moment the pull brings it from the straight line back to the circle. That is the fall we mean.",
      "How fast does it fall? Say it moves at speed v on a circle of radius r. In a short time t it would go a distance v t straight ahead. Meanwhile the circle has curved away below that straight line by some small distance d. How big is d?",
    ] },
    { kind: "work", title: "How far it falls in a short time", body: ["We know the radius r of the circle and the distance v t straight ahead. We want the small distance d between the end of the straight line and the circle."], sketch: { kind: "turn", angle: 36, show: ["radius", "ahead", "gap", "long"], rough: "The step ahead is drawn much too long, so that you can see d." }, lines: [
      { do: "Join the center, the starting point and the end of the straight line", why: "That is a right-angled triangle, because a line that only touches a circle stands square on the radius at that point.", point: ["radius", "ahead", "long"] },
      { do: "Short sides: r and v t. Long side: r + d", why: "Walk along the long side, out from the center. After r you cross the circle. Then the gap d is still to go.", point: ["radius", "ahead", "gap", "long"] },
      { do: "(r + d)² = r² + (v t)²", why: "Pythagoras: the square of the long side is the sum of the squares of the two short sides.", ask: "Which rule connects the three sides of a right-angled triangle?", point: ["long", "ahead", "radius"] },
      { do: "r² + 2 r d + d² = r² + (v t)²", why: "Multiply out the left side: r times r, then r times d two times, and d times d." },
      { do: "d² + 2 r d = (v t)²", why: "r² stands on both sides, so r² cancels." },
      { do: "2 r d ≈ (v t)²", why: "For a very short time d is tiny, and d² is far tinier still, so drop it. Try it with r = 100 and v t = 1. Then d is 0.005, so 2 r d is 1, and d² is only 0.000025.", ask: "One of the two pieces on the left hardly counts. Which one?" },
      { do: "d = (v t)² / 2r", why: "Divide both sides by 2r, and d stands alone.", point: ["gap"] },
    ], end: "In words: go twice as far ahead in that moment, and you fall four times as far. On a circle twice as large, which bends more gently, you fall half as far." },
    { kind: "read", title: "From the fall to the acceleration", body: [
      "How far a thing falls depends on how long we watch. What belongs to the pull itself is how quickly it makes the thing gain speed. Call the speed gained each second a. This is an acceleration, and it has nothing to do with the distance a in Kepler's rule.",
      "So how far does a thing move that starts from rest and gains speed steadily at a rate a? After the time t its speed is a t. That speed grew evenly from zero, so on average it was half of that, ½ a t. (We used the same thought for the ball thrown upward in the lesson on energy.) Distance is average speed times time:",
      "½ a t × t = ½ a t²",
      "Say it gains 10 m/s every second, for 3 seconds. The speed climbs from 0 to 30 m/s, the average is 15 m/s, and in 3 seconds that makes 45 m. The formula gives ½ × 10 × 9 = 45 as well.",
    ] },
    { kind: "work", title: "One fall, told in two ways", body: [
      "Now we know the small fall in two ways. From the shape of the circle it is (v t)² / 2r. From how quickly the thing gains speed it is ½ a t².",
      "But it is moving at the speed v. May we say that it starts from rest? Toward the center, yes. At the first moment it moves straight ahead, and not at all toward the center. That speed has to grow from zero.",
    ], lines: [
      { do: "½ a t² = (v t)² / 2r", why: "Both say how far it falls in the same short time t. So set the two equal." },
      { do: "½ a t² = v² t² / 2r", why: "v t times v t is v² times t²." },
      { do: "½ a = v² / 2r", why: "t² stands on both sides, so t drops out. That is a good sign: we chose the short time ourselves, and the pull cannot depend on our choice.", ask: "What can we cancel on both sides?" },
      { do: "a = v² / r", why: "Double both sides." },
    ], end: "In words: the acceleration toward the center, meaning the speed gained that way each second, is the speed squared divided by the radius." },
    { kind: "read", title: "What the rule for circles says", body: [
      "This rule you know from a car. Take the same bend at twice the speed, and the tires must hold you four times as hard. There is twice as much speed to turn around, and you are through the bend in half the time, so it must be turned twice as quickly. Two times two is four.",
      "For a planet it means this. The harder the Sun pulls on each kilogram of it, the more quickly its motion changes. So its acceleration is a measure of the pull. We have a = v² / r. If we can say what v is at each distance r, we know how the pull changes with distance. And that is what Kepler's third pattern tells.",
    ] },
    { kind: "work", title: "Out of Kepler comes 1/r²", body: ["Now use Kepler. We want a = v² / r with nothing in it that changes from planet to planet, except the distance r. So we must get rid of v."], lines: [
      { do: "v = 2π r / T", why: "One trip of length 2π r takes a time T, and speed is distance divided by time." },
      { do: "v² = 4π² r² / T²", why: "Our formula for a asks for the square of the speed. Every factor is squared, and 2 × 2 is 4." },
      { do: "T² = k r³", why: "His third pattern says that T² is some fixed number k times r³. On a circle the average distance is r itself. In years and Earth distances k would be 1. In other units it is another number, but the same one for all the planets." },
      { do: "v² = 4π² r² / (k r³)", why: "Put k r³ in the place of T²." },
      { do: "v² = 4π² / (k r)", why: "There are two r's above and three below. Two of them cancel, and one stays below. So a far planet is slow. Jupiter is 5.2 times as far out as we are, so its v² is 5.2 times smaller and its v is √5.2 = 2.3 times smaller: 13 km/s against our 30.", ask: "What is left of r² / r³?" },
      { do: "a = 4π² / (k r²)", why: "The acceleration is v² divided by r. One r was below already, and now there are two." },
    ], end: "Everything on the right is fixed except r². The Sun's pull must weaken as the square of the distance. Twice as far, a quarter of the pull. Three times as far, a ninth." },
    { kind: "ask", question: "If the Earth were twice as far from the Sun, how strong would the Sun's pull on it be?", answer: 1, options: [
      { text: "Half as strong", why: "That would be plain division. Gravity depends on the distance squared." },
      { text: "A quarter as strong", why: "Right. Twice the distance, squared, is 4, so the pull is divided by 4." },
      { text: "The same", why: "Gravity does weaken with distance, though it never quite reaches zero." },
    ] },
    { kind: "work", title: "Do real orbits say the same?", body: ["Real orbits are ellipses, not circles. Test the rule at the two ends of an ellipse, where the planet is nearest and farthest. Suppose the far end is twice as far from the Sun as the near end, as in the sketch."], sketch: {
      kind: "orbit", e: 1 / 3, show: ["sun", "path"], also: [
        // For an ellipse 8 long with e = 1/3, the bend at both ends has the radius 8/9 of its half length.
        { circle: [0.889, 0], r: 3.556, dash: true, tone: "gold", name: "circle" }, { circle: [1.778, 0], r: 3.556, dash: true, tone: "gold", name: "circle" },
        { line: [[0.889, 0], [-1.397, 2.724]], tone: "gold", weight: "thin", label: "R", side: "below", name: "circle" }, { line: [[1.778, 0], [4.064, 2.724]], tone: "gold", weight: "thin", label: "R", side: "below", name: "circle" },
        { dot: [-2.667, 0], tone: "blue", size: 1.1, label: "near", side: "left", name: "ends" }, { dot: [5.333, 0], tone: "blue", size: 1.1, label: "far", side: "right", name: "ends" },
        { arrow: [[-2.667, 0], [-2.667, -2.4]], tone: "blue", label: "v", side: "left", name: "near speed" }, { arrow: [[5.333, 0], [5.333, 1.2]], tone: "blue", label: "½ v", side: "right", name: "far speed" },
        { arrow: [[-2.667, 0], [-0.667, 0]], tone: "orange", label: "1", side: "below", name: "near pull" }, { arrow: [[5.333, 0], [4.833, 0]], tone: "orange", name: "far pull" }, { text: "¼", at: [4.75, -0.5], tone: "orange", name: "far pull" },
      ],
    }, lines: [
      { do: "One circle, of radius R, fits both ends", why: "An ellipse looks the same when you turn it half around, and that swaps the two ends. So both are bent equally sharply, and a circle of one and the same radius R fits snugly into either.", point: ["+circle", "path"] },
      { do: "The pull at each end is v² / R", why: "At both ends the motion is square across the line to the Sun. So the pull does nothing but bend the path, and for a short moment the planet runs along that circle. Let us call the pull at the near end 1.", point: ["+near pull", "circle", "ends"] },
      { do: "At the far end the speed is half as large", why: "Equal areas say that distance times speed is the same at both.", ask: "What do equal areas say about the speed, when the distance is twice as large?", point: ["+near speed", "+far speed", "ends"] },
      { do: "At the far end the pull is ½ × ½ = ¼", why: "The speed is squared in v² / R, and R is the same at both ends. A quarter of the pull at twice the distance: that is 1/r² again.", point: ["near pull", "+far pull", "ends"] },
      { do: "(50 / 24)² = 4.3 and (1 / 0.48)² = 4.3", why: "The planet in the first experiment agrees. It went at 24 km/s at 1 AU and at 50 km/s at 0.48 AU. The first number says how much harder the pull was at the near end, and the second is what 1/r² asks for." },
    ], end: "What about all the places in between? That takes a little more mathematics than we have yet. The lesson “Newton's laws of motion” works it out, from the ellipse to 1/r² and back again." },
    { kind: "read", title: "Is it the same thing that pulls an apple?", body: [
      "The Earth pulls down apples. It also has something going around it, the Moon. You know now that the Moon falls too, from the straight line back to its circle. Could one pull do both? This was Newton's great step, and the best part is that it can be tested with a little arithmetic.",
      "First the two distances. An apple is one Earth radius from the center of the Earth, about 6,400 km. The Moon is 384,000 km from it, and 384,000 / 6,400 is 60. So the Moon is about 60 radii away. At the bottom of the sketch all sizes are true. The circle above is the Earth under a magnifying glass.",
      "Can we count from the center, when some of the Earth is right under our feet? For a round ball, yes: it pulls as if all its matter were at the center. Newton proved it, and we will too, in the lesson “Work and stored energy”.",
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
      "If the pull falls off as the distance squared, it should be 60 × 60 = 3,600 times weaker out there.",
      "How could we see that? By how far a thing falls in its first second. From rest that is ½ a t², so with a pull 3,600 times weaker the fall is 3,600 times shorter.",
      "Near the ground a dropped apple falls 4.9 meters in its first second. How far should the Moon fall in one second?",
    ] },
    { kind: "number", question: "An apple falls 4.9 m in the first second. At the Moon the pull is 3,600 times weaker. How many millimeters should the Moon fall toward us in one second?", answer: 1.361, unit: "mm", hint: "4.9 m is 4,900 mm. Divide by 3,600.", why: "4,900 / 3,600 is about 1.36 mm. Now the check. The Moon really moves at 1.022 km/s on a circle of radius 384,000 km, so its path drops below a straight line by (1.022 km)² / (2 × 384,000 km), which is also 1.36 mm. One rule holds both the apple and the Moon." },
    { kind: "work", title: "What the Moon really does", body: ["That check deserves a closer look, because everything hangs on it. The 1.36 mm came from an apple. Now forget the apple, and find out from the Moon's own path how far it falls in a second."], lines: [
      { do: "Once around: 2π × 384,000 km = 2,413,000 km", why: "The path is nearly a circle, and we know its radius." },
      { do: "One trip: 27.32 × 86,400 s = 2,360,000 s", why: "Seen against the stars, the Moon goes around once in 27.32 days, and a day has 86,400 seconds." },
      { do: "Speed: 2,413,000 / 2,360,000 = 1.022 km/s", why: "Distance divided by time. So in one second it would go 1.022 km straight ahead." },
      { do: "d = 1.022² / (2 × 384,000) = 0.00000136 km", why: "This is d = (v t)² / 2r with t = 1 second: how far the circle curves away below the straight line. A kilometer has a million millimeters, so that is 1.36 mm." },
    ], end: "The apple, with a pull 3,600 times weaker, said 1.36 mm. The Moon's own path says 1.36 mm. What makes an apple drop is what holds the Moon." },
    { kind: "read", title: "The law", body: [
      "Then Newton made it bolder. Not only the Sun and the Earth. Every piece of matter in the universe pulls on every other piece:",
      "F = G m₁ m₂ / r²",
      "F is the force on each of the two, in newtons: two arrows of the same length in the sketch. m₁ and m₂ are their masses, in kilograms, and r is the distance between them, counted from center to center if they are round. G is one fixed number, the same everywhere. In words: the pull grows with both masses and falls as the square of the distance.",
      "Try it. Make both bodies twice as heavy, and the force is 2 × 2 = 4 times as large. Now move them twice as far apart. That makes it 4 times smaller, and we are back at the force we began with.",
      "Why do we need G? The masses and the distance only tell how the force changes. G tells how much force there is in the first place. Nobody can work it out by thinking. It has to be measured, and we will come to that.",
    ], sketch: {
      kind: "free", after: 3, shows: "A large ball and a small ball. Each is pulled toward the other, and the two arrows are equally long. The distance r runs from the middle of one ball to the middle of the other",
      parts: [
        { circle: [0, 0], r: 1.1, fill: true, tone: "blue", label: "m₁", side: "above" }, { circle: [6, 0], r: 0.65, fill: true, tone: "gold", label: "m₂", side: "above" },
        { line: [[0, 0], [0, -1.7]], dash: true, tone: "quiet" }, { line: [[6, 0], [6, -1.7]], dash: true, tone: "quiet" }, { span: [[0, -1.7], [6, -1.7]], label: "r" },
        { arrow: [[0, 0], [2.3, 0]], tone: "orange", label: "F", side: "above" }, { arrow: [[6, 0], [3.7, 0]], tone: "orange", label: "F", side: "above" }, { dot: [0, 0] }, { dot: [6, 0] },
      ],
    } },
    { kind: "read", title: "Why both masses?", body: [
      "The part with 1/r² came out of Kepler's numbers. But why do the masses stand in the law, and why are they multiplied?",
      "Without air all things fall equally fast, and a thing with twice the mass needs twice the force for that. So the pull on a thing must grow with its own mass, m₁. But the pull goes both ways, equally hard: the Earth pulls the apple, and the apple pulls the Earth with the same force. (The lesson on momentum shows why. We do not see the Earth move, because that force does very little to so large a mass.) So nothing marks one of the two as the puller. Swap the names of the Earth and the apple, and the force is the same. It must grow with m₂ in just the same way.",
      "Twice m₁ doubles the force, and twice m₂ doubles it again. Multiplying the two masses does exactly that. Adding them would not.",
      "Put that together with the rule that a force changes motion, and the planets' paths follow by calculation. All three of Kepler's patterns come out, as the lesson “Newton's laws of motion” will show. So does something Kepler did not have: a thing moving fast enough does not come back at all, because the pull fades before it has used up all the speed.",
    ] },
    { kind: "work", title: "How fast must you throw a stone?", body: [
      "Throw a stone sideways and it curves down to the ground. Throw it harder and it lands farther off. The gold lines in the sketch are two such throws. But the Earth is round, so the ground curves away too. What if the ground curved away just as fast as the stone falls? Let us find the speed for that, on an Earth with no air.",
    ], sketch: {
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
      { do: "In one second a stone falls 4.9 m", why: "The same as the apple. Moving sideways does not change that, because the pull is the same. So after a second it is 4.9 m below the straight line on which it set out.", point: ["+ahead", "+fall"] },
      { do: "In one second the ground must also drop by 4.9 m", why: "Then the stone is as high above the ground as it was, and the next second begins just like the first. Second after second it goes on around the orange circle.", point: ["+orbit", "ground", "fall"] },
      { do: "(v t)² = 2 r d", why: "We know how far a circle curves away below a straight line: d = (v t)² / 2r. Multiply both sides by 2r, because now we know d and want to know v t.", point: ["ahead", "fall"] },
      { do: "(v t)² = 2 × 6,370 × 0.0049 = 62.4", why: "r is the radius of the Earth, 6,370 km. And 4.9 m is 0.0049 km. Both must be in the same unit." },
      { do: "v t = √62.4 = 7.9 km", why: "This is how far the stone must go in one second.", point: ["ahead", "orbit"] },
    ], end: "In one second a stone falls 4.9 m, and the ground drops by 4.9 m over about 7.9 km. So at 7.9 km/s, with no air, the stone falls forever and never gets lower. That is what an orbit is." },
    { kind: "try", title: "Falling without landing", body: ["The stone has its own right speed near the Earth, and a planet near a star has one too. Now launch this planet at different speeds. Find one that dives, one that circles and one that never returns."],
      demo: { module: "orbit", params: { speed: 24, distance: 1 }, sliders: ["speed", "starMass"] },
      saw: "Near 30 km/s the orbit is almost a circle. Slower gives a squashed loop that dives toward the star. Above about 42 km/s the planet never comes back. A heavier star raises all of these speeds. We are doing this now. In every second the Earth goes 30 km along its orbit and falls 3 millimeters toward the Sun." },
    { kind: "read", title: "Going deeper: three millimeters, and no way back", body: [
      "Where do the 3 millimeters come from? From the same formula, d = (v t)² / 2r. In one second the Earth goes 30 km, and it is 150 million km from the Sun. So d is 30² / (2 × 150,000,000) = 900 / 300,000,000 = 0.000003 km, and that is 3 mm.",
      "And why should there be a speed from which nothing comes back? A planet that flies outward is held back by the pull, so it loses speed. But as it gets farther away, the pull gets weaker. That is a race. If the planet starts slowly, it has lost all its outward speed while the pull is still strong enough to bring it home. If it starts fast enough, the pull fades so quickly that it can never take away the last of the speed.",
      "The border lies at about 1.4 times the speed for a circle, here 42 against 30. The lesson “Work and stored energy” finds it by counting energy.",
    ] },
    { kind: "ask", question: "Why do astronauts float in the Space Station?", answer: 2, options: [
      { text: "There is no gravity up there", why: "At 400 km up, gravity is still almost 90% as strong as on the ground. The station is only 6% farther from the Earth's center than you are." },
      { text: "They are beyond the atmosphere", why: "Air has nothing to do with it. The Moon has no air and you would still stand on it." },
      { text: "They and the station are falling together", why: "Right. They fall around the Earth at the same rate, so nothing presses them to the floor." },
    ] },
    { kind: "read", title: "Why the sea rises twice a day", body: [
      "The law explained things nobody had asked it to. The Moon pulls on the Earth, and we see the result at the beach: the tides. You might think the Moon heaps up the water beneath it, and then each place would pass one high tide a day. Most coasts have two, a little over 12 hours apart. Why?",
      "The Earth is not nailed down. The Earth and the Moon both circle a point between them, which lies inside the Earth, about 4,700 km from its center. (Both are pulled equally hard, but the Earth has 81 times as much mass, so its circle is 81 times smaller than the Moon's.)",
      "So the whole Earth is falling toward the Moon all the time, as the Moon falls toward it.",
    ] },
    { kind: "read", title: "Pulled apart by falling", body: [
      "Compare three things that all fall toward the Moon: the water on the side that faces it, the middle of the Earth, and the water on the far side. The three arrows in the sketch are the Moon's pull on each of them.",
      "The water facing the Moon is nearer to it, so it is pulled harder than the Earth as a whole. It runs ahead a little. The water on the far side is farther away and is pulled less, so it is left behind a little. Think of three runners in a row, the fastest in front and the slowest at the back. Seen from the one in the middle, the others move away on both sides, though all three run the same way.",
      "Either way the water is stretched away from the Earth's center. That gives two bulges, the blue water in the sketch, and as the Earth turns, a coast passes through both. That would make 12 hours from one to the next. It is a little more, because in the meantime the Moon has moved on along its own circle, and the coast must catch up with it.",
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
      "What moves the water is only a difference: the Moon's pull on the water, less its pull on the Earth as a whole. Do not picture the Moon lifting the sea. The leftover pull is about ten million times weaker than the Earth's own. The orange arrows in the sketch show it. In the middle of a bulge it points straight up, against the full weight of the water, and does next to nothing.",
      "But farther out on the round Earth it slants. So besides the part that points up, the gold arrow, it also has a part along the surface, the purple one. Against that part the Earth's own pull does nothing, because it points straight down. It is as if the sea lay on a floor tilted by a hair. And that slowly drags water from all over an ocean toward the two bulges.",
      "Real tides also slosh in their basins, so their timing and height depend on the shape of the coast.",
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
    { kind: "try", title: "Only the difference counts", body: ["The graph runs along a line through the Earth that points at the Moon. It shows how much the Moon's pull differs from its pull at the Earth's center. Above zero is toward the Moon, below zero is away from it. Bring the Moon closer."],
      demo: { plot: "tidalpull" },
      saw: "The near side has extra pull and the far side has too little, by nearly the same amount, about one millionth of 1 m/s². The effect grows fast as the Moon comes closer. Compare 520 with 260: at half the distance it is about 8 times as strong, not 4. That is why the Sun, whose pull on us is about 180 times the Moon's, raises tides less than half as high." },
    { kind: "work", title: "Going deeper: half the distance, eight times the tide", body: ["At half the distance the Moon's pull is 4 times as strong, because 2 × 2 is 4. But the leftover pull was 8 times as strong. Where does the other 2 come from? Count distances in Earth radii. Then the middle of the Earth is 60 away from the Moon. And call the Moon's pull there 1."], lines: [
      { do: "Near side: (60 / 59)² = 1.034", why: "The water facing the Moon is one radius nearer, at 59. The pull goes as 1 divided by the distance squared, so it is stronger by the factor 60 / 59, squared." },
      { do: "Far side: (60 / 61)² = 0.967", why: "The water on the far side is at 61, so it is pulled a little less." },
      { do: "Leftover: +0.034 and −0.033", why: "What counts for the tide is only the difference from the 1 in the middle. The two are nearly equal, and that is why the two bulges are nearly alike.", ask: "Which part of these pulls makes the tide?" },
      { do: "Moon at 30: (30 / 29)² = 1.070", why: "Bring the Moon to half the distance. Now one Earth radius is a larger share of the way, 1 in 30 and not 1 in 60. So the leftover is 7.0% of the pull, about twice as much as before." },
      { do: "4 × 2 = 8", why: "The whole pull is 4 times as strong, and the leftover is twice as large a share of it." },
    ], end: "So the tide goes as 1/r³, one step steeper than the pull. That is also why the Sun loses. It pulls on us about 180 times as hard as the Moon, but it is 390 times as far away, so the leftover is a 390 times smaller share of that pull. 180 / 390 is 0.46, less than half." },
    { kind: "ask", question: "Why is there a high tide on the side of the Earth facing away from the Moon?", answer: 0, options: [
      { text: "The Moon pulls that water less than it pulls the rest of the Earth", why: "Right. The Earth falls toward the Moon slightly faster than that water does, so the water is left bulging outward." },
      { text: "The Moon pushes water away on that side", why: "Gravity only pulls. There is no push anywhere in this story." },
      { text: "The Earth blocks the Moon's pull there", why: "Nothing blocks gravity. The far water feels it, only a little less because it is farther away." },
    ] },
    { kind: "read", title: "Round worlds and a planet found on paper", body: [
      "Once you have a law, you can hold it against everything you see. Here are three cases: the shape of worlds, the moons of Jupiter, and a planet that nobody had ever noticed.",
      "Why is the Earth round? Because every part pulls every other part, and a large body cannot hold up a tall corner against its own weight. If the Earth were a cube, its corners would be mountains thousands of kilometers high. Under that weight the rock at the bottom would give way and flow outward, until the corner was gone. It settles into a ball. A small rock in space can keep its corners, because its own pull is so slight.",
      "Spinning spoils the ball a little: the Earth's middle bulges out by about 21 km. At the equator the ground is carried around in a large circle once a day, and a part of the pull is used up in bending its path. So the equator is held down a little less firmly than the poles.",
    ] },
    { kind: "read", title: "Jupiter's moons obey too", body: [
      "Jupiter's moons follow the law too. Ganymede is 2.54 times as far from Jupiter as Io, or 2.538 if we take one more digit. Years and Earth distances will not do here, because Jupiter pulls more weakly than the Sun, and the fixed number in front of a³ is another one. But count in Io's distance and Io's time, as we counted in those of the Earth before, and T² = a³ holds again. 2.538 × 2.538 × 2.538 is 16.35, and the square root of that is 4.04. So it should take 4.04 times as long to go around, and it does: 7.15 days against 1.77.",
      "Again and again Io slips into Jupiter's shadow, as regularly as a clock strikes. But these moons once seemed to run early when Jupiter was near us and late when it was far. Why should a moon care where the Earth is?",
      "In 1676 Ole Rømer trusted the regular clock and blamed the messenger. We only see what happens there when its light arrives. Light needs time to reach us, up to 17 minutes more when Jupiter is on the far side of the Sun, because then it has to cross the whole orbit of the Earth as well, the blue circle in the sketch. (That is 300 million km, and light covers 300,000 km in each second.) That was the first sign that light has a speed.",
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
      "If everything pulls on everything, the planets must also tug on each other, and their ellipses cannot be perfect. They are not, by just the amounts the law gives. But by the 1840s Uranus had drifted off the calculated path. Was the law wrong?",
      "John Couch Adams and Urbain Le Verrier each supposed instead that an unseen planet was tugging on it, and worked out where it had to be. How can one do that? A planet ahead of Uranus pulls it forward, so Uranus gets ahead of its timetable. Once Uranus has overtaken it, the same planet pulls it back, and Uranus falls behind. In the sketch the unseen planet is purple, and the orange arrow is its pull. So the small errors, year by year, tell where the unseen planet was, and when.",
      "In 1846 astronomers in Berlin pointed a telescope there, and within an hour found Neptune, less than one degree from Le Verrier's spot.",
    ], sketch: {
      kind: "pair", after: 2, names: ["Pulled forward", "Pulled back"],
      left: { kind: "free", shows: "Uranus runs to the right on the inner of two orbits around the Sun. On the outer one an unseen planet is ahead of it, so its pull points forward", parts: tugOnUranus(1) },
      right: { kind: "free", shows: "Now Uranus has overtaken the unseen planet, which is behind it, so the pull points back", parts: tugOnUranus(-1) },
    } },
    { kind: "work", title: "The number that was missing", body: [
      "One number was still missing: how big is G? Can we not get it from an apple? We know its weight, and the law says where that weight comes from.",
      "Let m be the mass of the apple, M the mass of the Earth and R its radius. The trick is to write down the weight of the apple in two ways.",
    ], lines: [
      { do: "Weight = G M m / R²", why: "This is the law. The mass M pulls on the mass m, and the apple is one radius R away from the center." },
      { do: "Weight = m g", why: "The same pull is m g, as in the lesson on energy. Here g = 9.8 m/s² is the rate at which falling things gain speed." },
      { do: "m g = G M m / R²", why: "It is one and the same pull, so set them equal." },
      { do: "g = G M / R²", why: "m stands on both sides, so m drops out. Here you see why all things fall equally fast: how heavy the apple is does not matter.", ask: "What can be cancelled? And what does it mean that it cancels?" },
      { do: "g R² = G M", why: "Multiply both sides by R². On the left are two things that we can measure." },
    ], end: "So the apple only tells us G times the mass of the Earth. A strong G with a light Earth would drop it just as fast as a weak G with a heavy Earth. To get G alone, we need the pull between two masses that we already know." },
    { kind: "read", title: "Weighing the Earth in a shed", body: [
      "That pull is tiny. Two people standing a meter apart attract each other with about the weight of one grain of sand.",
      "In 1798 Henry Cavendish measured it. He hung a rod by a long thin wire, with a small lead ball at each end. A thin wire twists under a very slight force. He brought two large lead balls close to the small ones, on opposite sides as in the sketch, so that both pulls turn the rod the same way. And he watched, from outside the room with a telescope, how far the rod turned. (Inside, the warmth of his body would have stirred the air, and that pushes harder than the lead.)",
      "Knowing how hard it is to twist the wire, he knew the force. He found that out by letting the rod swing to and fro: a stiff wire turns it back quickly, a soft one slowly. In modern numbers:",
      "G = 6.67 × 10⁻¹¹ N m² / kg²",
      "This means that two masses of 1 kg, 1 meter apart, pull on each other with 0.0000000000667 newtons. A newton is about the weight of an apple. (The units only do a job: multiply by kg × kg and divide by m², as the law says, and newtons are left.) The pull is so slight that even today G is known to only about four or five figures, fewer than almost any other basic constant.",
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
      "And now we can weigh the Earth. The apple gave us g R² = G M, and Cavendish gave us G. Divide both sides by G, and M stands alone:",
      "M = g R² / G",
      "Everything on the right can be measured: g with a falling stone, R by surveying the Earth, and G in a shed. Putting in the numbers is your part. Two helps for the powers of ten: 10⁶ squared is 10¹², and to divide by 10⁻¹¹ means to multiply by 10¹¹.",
    ] },
    { kind: "number", question: "Do what Cavendish made possible. With g = 9.8 m/s², R = 6.37 × 10⁶ m and G = 6.67 × 10⁻¹¹, what is the mass of the Earth, in units of 10²⁴ kg?", answer: 5.96, unit: "× 10²⁴ kg", hint: "M = g R² / G. First 6.37² = 40.6, then 9.8 × 40.6 / 6.67. For the powers of ten, 10¹² divided by 10⁻¹¹ is 10²³.", why: "9.8 × 40.6 / 6.67 is 59.6, times 10²³, so 5.96 × 10²⁴ kg. That is 5.5 times as heavy as the same volume of water, while ordinary rock is about 2.7 times. So the inside of the Earth must be much denser than what we walk on. Earthquake waves have since shown why: it has a core, mostly iron, squeezed hard by the weight above." },
    { kind: "work", title: "Work one through: your weight on Mars", body: [
      "Your weight on any world is G M m / R². Take a trip to Mars. G stays the same and so does your own mass m. Only M and R change, so we need not put in all the numbers again. It is enough to compare.",
      "Mars has 0.107 of the Earth's mass and 0.53 of the Earth's radius. You weigh 600 N here. What do you weigh there?",
    ], sketch: {
      kind: "free", shows: "The Earth, and beside it Mars, which is 0.53 times as wide. A person stands on top of each, and an arrow for the weight points at the center of the world below. The arrow on Mars is much shorter", rough: "The people are drawn much too large.",
      parts: [
        { circle: [0, 0], r: 1, fill: true, tone: "blue", name: "Earth" }, { circle: [2.35, 0], r: 0.53, fill: true, tone: "gold", name: "Mars" }, { text: "Earth", at: [0, -1.18], name: "Earth" }, { text: "Mars", at: [2.35, -0.71], name: "Mars" },
        { line: [[0, 0], [0.94, -0.342]], tone: "ink", label: "R", side: "below", name: "Earth radius" }, { line: [[2.35, 0], [2.848, -0.181]], tone: "ink", name: "Mars radius" }, { text: "0.53 R", at: [3.27, -0.25], name: "Mars radius" },
        { thing: "person", at: [0, 1], size: 0.32 }, { thing: "person", at: [2.35, 0.53], size: 0.32 },
        { arrow: [[0, 1], [0, 0.1]], tone: "orange", label: "600 N", side: "left", name: "Earth weight" }, { arrow: [[2.35, 0.53], [2.35, 0.188]], tone: "orange", name: "Mars weight" }, { text: "228 N", at: [2.92, 0.72], tone: "orange", name: "Mars weight" },
      ],
    }, lines: [
      { do: "Less mass: 0.107 times your weight", why: "M stands on top in the formula, so your weight goes in step with it. That alone would leave you 0.107 of your weight.", point: ["Mars", "Earth weight"] },
      { do: "Smaller world: 1 / 0.53² = 1 / 0.281 = 3.56 times your weight", why: "But Mars is also smaller, so you stand closer to its center, and closer means a stronger pull. R stands below and is squared. Dividing by a number smaller than 1 gives more.", ask: "Mars is smaller than the Earth. Does that make you heavier or lighter?", point: ["Earth radius", "Mars radius"] },
      { do: "Together: 0.107 × 3.56 = 0.38", why: "Both are factors in one formula, so we multiply them." },
      { do: "0.38 × 600 N = 228 N", why: "Your weight here times 0.38.", point: ["Earth weight", "+Mars weight"] },
    ], end: "If you weigh 600 N here, you weigh about 230 N there. Your mass has not changed on the way. Only the pull on it has." },
    { kind: "number", question: "The Moon has 1/81 of the Earth's mass and 0.27 of its radius. You weigh 600 N on the Earth. What would you weigh on the Moon?", answer: 101.6, unit: "N", hint: "81 times less mass divides your weight by 81. Being nearer to the center helps: divide by 0.27².", why: "600 / 81 is 7.4. Dividing by 0.27², which is 0.073, gives about 102 N, one sixth of your weight here." },
    { kind: "read", title: "Does it work among the stars?", body: [
      "Many stars come in pairs. Through a telescope you can follow, over the years, one circling the other in an ellipse, sweeping equal areas. The equal areas say that the pull points from star to star. And an ellipse with the other star at a focus is just what a pull of 1/r² gives. So the same law holds there.",
      "Gravity also gathers hundreds of thousands of stars into round swarms, and hundreds of billions into galaxies such as ours. New stars form when a cloud of gas is pulled together by its own weight and heats up as it falls in. It heats up because falling atoms gain speed, and faster atoms are what heat is.",
    ] },
    { kind: "work", title: "Galaxies that turn too fast", body: ["Here we must be honest. Galaxies turn too fast for the matter we can see. Too fast compared with what? The graph shows how fast stars go around, from the middle of a galaxy outward."], sketch: {
      kind: "curves", x: [0, 10], y: [0, 1.25], names: ["distance from the middle", "speed"],
      curves: [
        // Expected: the pull of matter that is packed into the middle. Measured: with more matter that reaches far out.
        { of: "sqrt(1.82 (1 - exp(-x^2 / 2)) / x + 0.7 x^2 / (x^2 + 9))", from: 0.02, name: "measured", tone: "orange" }, { of: "sqrt(1.82 (1 - exp(-x^2 / 2)) / x)", from: 0.02, name: "expected", tone: "blue", dash: true },
      ],
      also: [{ text: "measured", at: [7.8, 1.07], tone: "orange", name: "measured" }, { text: "expected", at: [7.8, 0.63], tone: "blue", name: "expected" }],
    }, lines: [
      { do: "Planets: the farther out, the slower", why: "Nearly all the mass is in the Sun, in the middle. We found that v² then goes as 1/r. Four times as far out, half the speed." },
      { do: "Expected in a galaxy: outer stars slower and slower", why: "Most of the light comes from the middle. If most of the matter were there as well, the outer stars would go around it like planets around the Sun.", ask: "Most of a galaxy's light comes from its middle. How should its outer stars move?", point: ["+expected"] },
      { do: "Measured: about as fast as the stars farther in", why: "At that speed they should fly off, by Newton's law or by Einstein's, unless something more is pulling.", point: ["measured", "expected"] },
    ], end: "Most physicists think there is a large amount of matter that gives no light, and call it dark matter. Nobody has yet caught a piece of it, and a few ask instead whether the law itself changes at such sizes." },
    { kind: "read", title: "A strange coincidence", body: [
      "Mass does two jobs. It decides how hard gravity pulls on a thing. It also decides how hard the thing is to get moving, which is called inertia. Why should these be the same number? A heavy stone is pulled ten times as hard as a light one, and is ten times as hard to move, so the two fall side by side.",
      "It need not be like that. With electric forces the pull on a thing depends on its charge, and the charge has nothing to do with how hard the thing is to move. Two things with the same charge and different masses do not move side by side. Only gravity pulls on just the thing that also resists.",
    ] },
    { kind: "read", title: "How exact is it?", body: [
      "But is it exact? Suppose the two jobs of mass agreed for gold, and failed by a little for wood. Then gold and wood would not fall quite side by side. So test different materials, and look for the smallest difference.",
      "Newton hung equal weights of different materials, such as gold, wood and salt, as pendulums, and saw no difference to one part in a thousand.",
      "By 1909 Loránd Eötvös, with a balance on a twisting wire, got to a few parts in a billion. At the ends of his rod were two different materials. The Earth's gravity pulls on both, and the turning Earth carries both around with it, which takes a little force that goes with their inertia. If one material had more pull for its inertia than the other, the rod would twist. It did not.",
      "In the 1960s Robert Dicke's group did about a hundred times better again. By 2022 two cylinders of different metals, falling around the Earth in a satellite, had agreed to a few parts in 10¹⁵, a 1 with 15 zeros.",
    ] },
    { kind: "ask", question: "Suppose gravity pulled a little harder on gold than on wood, for the same inertia. A gold ball and a wooden ball of the same size hang on strings of the same length, in a vacuum, and are let go together. What would you see?", answer: 0, options: [
      { text: "They would slowly get out of step", why: "Right. The gold ball would be pulled back a little more strongly for its inertia, so each swing would take a little less time. After many swings even a tiny difference adds up. That is why a pendulum is such a good test." },
      { text: "The gold ball would swing faster in any case, because it is heavier", why: "Being heavier does not matter by itself. The gold ball is pulled harder but is also harder to move, and in our world the two cancel. Real pendulums of one length stay in step." },
      { text: "Nothing, since a pendulum depends only on its length", why: "That rule is true only because gravity and inertia go exactly together. Here we supposed that they do not." },
    ] },
    { kind: "read", title: "But what is it?", body: [
      "The law tells us how strong the pull is, and nothing about how the Sun manages it across empty space. Newton was asked, and answered that he did not know and would not guess in print. Has anyone since found some machinery underneath?",
      "Here is a clever try, worked out by Georges-Louis Le Sage in the 1700s. Suppose space is full of tiny particles flying fast in all directions, hitting everything. Normally the hits balance, as many from the left as from the right. But the Sun would block some, so on the side facing the Sun the Earth is hit less, and it gets pushed toward the Sun, along the orange arrow.",
      "And the shadow does weaken as the square of the distance. Seen from twice as far, the Sun looks half as wide and half as tall. So it covers a quarter as much of the sky, and blocks a quarter as many particles.",
      "No mysterious pull, only bumps. But the Earth is moving through this rain at 30 km/s. Can you see what is wrong?",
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
      { text: "It gives the wrong weakening with distance", why: "That is the part that works. The Sun's shadow covers a quarter as much of the sky at twice the distance." },
      { text: "Nobody has seen the particles", why: "That alone would not sink it. Atoms were a good idea long before anyone could see one. An idea fails when it predicts something that does not happen." },
      { text: "The moving Earth would hit more particles in front than behind and be slowed down", why: "Right. Ride a bicycle on a calm day and you feel wind on your face, not on your back. A drag like that would long ago have made the Earth spiral down into the Sun, and it has been going around for over 4 billion years." },
    ] },
    { kind: "read", title: "How weak is weak?", body: [
      "Electric forces also fall off as 1/r². Is gravity some form of electricity, then? Compare the two. Two electrons push each other apart electrically, and also pull each other together by gravity. The electric push is about 4 × 10⁴² times as strong.",
      "Must we not say how far apart they are? No. Move them twice as far apart, and both forces are 4 times weaker, so one divided by the other stays as it was. Since both weaken in the same way, distance does not matter.",
      "That number is a 4 with 42 zeros. A proton, the core of a hydrogen atom, would fit across the whole visible universe about 5 × 10⁴¹ times, and even that is smaller.",
    ] },
    { kind: "work", title: "Going deeper: where the 42 zeros come from", body: ["Distance does not matter, so take the easiest: two electrons 1 meter apart. An electron has a mass of 9.1 × 10⁻³¹ kg."], lines: [
      { do: "Gravity: 6.67 × 10⁻¹¹ × (9.1 × 10⁻³¹)² = 5.5 × 10⁻⁷¹ N", why: "This is the law with r = 1 and with the mass of an electron for both bodies." },
      { do: "Electricity: 2.3 × 10⁻²⁸ N", why: "The law for this force comes in a later lesson. It has the same form, with charges in the place of masses, and it was measured in the same way, with a rod on a wire." },
      { do: "2.3 × 10⁻²⁸ / (5.5 × 10⁻⁷¹) = 4 × 10⁴²", why: "2.3 / 5.5 is 0.42. For the powers of ten, −28 − (−71) = 43. And 0.42 × 10⁴³ is 4.2 × 10⁴²." },
    ], end: "So between two electrons you can forget gravity altogether." },
    { kind: "read", title: "Where could such a number come from?", body: [
      "Where could such a number come from? Nobody knows. And if gravity is so weak, why is it what we feel all day? We notice gravity at all only because electric charges come in two kinds that cancel, while mass always adds up. A stone holds as much plus as minus, so its electric pulls and pushes on you cancel. But there is no minus mass. Every kilogram of the Earth pulls, and all the tiny pulls together become your weight.",
      "Some people wondered whether the huge number has to do with the age of the universe. Counted in the time that light needs to cross a proton, that age is a huge number too, about 10⁴¹. The age grows. So perhaps the other number grows with it, so that G slowly gets weaker as the universe ages.",
      "But with a stronger G long ago the Sun would have been squeezed harder by its own weight. It would have burned brighter and the Earth would have been hotter, and the rocks and fossils do not show it. We can also check directly, by timing laser light bounced off mirrors on the Moon. With a weaker pull the Moon's orbit would grow. If G changes at all, it is by less than about one part in ten trillion each year.",
    ] },
    { kind: "read", title: "Einstein's correction", body: [
      "In Newton's law, if the Sun moved, we would feel it at once. The formula holds the distance r as it is now, and no waiting time. Einstein found that nothing can carry news faster than light, and even light needs 8 minutes from the Sun to us. So Newton's law cannot be the last word.",
      "In his theory of 1915, mass bends space and time, and things moving freely follow the bends. Here is a picture for that. Two people start at the equator, some way apart, and both walk straight north. Neither turns, and nobody pulls them. Still they come closer and closer, and at the pole they meet, as the two orange lines do, because the ground they walk on is curved. In the same way a planet goes as straight as it can. It is space and time around the Sun that are bent.",
      "Light has energy, energy acts like mass, and so light must fall too. Starlight passing the Sun bends by twice what you would get by treating light as a fast Newtonian stone, and measurements agree with Einstein.",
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
      "Mercury showed the same thing. Its ellipse turns slowly, so that its nearest point to the Sun moves on a little with every trip. After all the tugs of the other planets were counted, 43 seconds of arc in a century were left over. A degree has 3,600 seconds of arc, so that is about 1/84 of a degree. There was no unseen planet this time. The law itself needed the change.",
      "In 2017 ripples of gravity from two colliding stars reached us about 2 seconds before a flash of gamma rays, a kind of light, from the same crash. Both had been on the way for some 130 million years. After such a trip 2 seconds are nothing, and the flash may well have started a moment later than the ripples. So gravity does travel at the speed of light.",
      "For planets, bridges and tides Newton is enough. Satellite navigation needs Einstein. It works by timing signals from clocks in orbit, and by Einstein's rules those clocks run ahead of ours by 38 millionths of a second each day. In that time light goes 11 km.",
      "And there is an open end: matter follows the rules of quantum mechanics, and nobody has yet worked out and tested a theory of gravity that does.",
    ] },
  ],
  recap: [
    "Kepler found three patterns: ellipses, equal areas in equal times, and T² = a³.",
    "Equal areas mean that the force points at the Sun. The third pattern means that it falls as the distance squared.",
    "F = G m₁ m₂ / r², between all masses. It holds the Moon as well as the apple.",
    "An orbit is a fall that keeps missing. Floating in orbit is free fall, not zero gravity.",
    "Tides come from the difference in the Moon's pull across the Earth, so there are two a day.",
    "Measuring G in a laboratory gave us the mass of the Earth.",
    "The law says how much, not how. Einstein improved it, and gravity still does not fit with quantum mechanics.",
    "What comes next: two lessons that make motion and force exact, so that you can work out an orbit yourself. Later, electric forces will turn out to fall as 1/r² too.",
  ],
};
