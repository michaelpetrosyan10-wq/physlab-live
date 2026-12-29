import type { Part } from "../sketch";
import { ask, graph, lab, lesson, number, point, read, work } from "../write";

/** The wavy curve J₀ (n = 0) and its steepness J₁ (n = 1), as an average over half a circle. */
const bessel = (n: 0 | 1, x: number) => Array.from({ length: 48 }, (_, i) => ((i + 0.5) * Math.PI) / 48).reduce((sum, t) => sum + Math.cos(n * t - x * Math.sin(t)) / 48, 0);
/** A piece of turn number i of a coil, seen from the side. The near half runs from -90 to 90 degrees. */
const turnOf = (i: number, from: number, to: number): [number, number][] => Array.from({ length: 19 }, (_, k) => from + ((to - from) * k) / 18).map((d) => [1.25 * (i + d / 360) + 0.45 * Math.cos((d * Math.PI) / 180), 1.2 * Math.sin((d * Math.PI) / 180)]);
/** Upright arrows of a field of this strength at so many places, all with their middle at one height. */
const upright = (places: number[], strength: (x: number) => number, long: number, name: string, tone: Part["tone"] = "orange", height = 0): Part[] =>
  places.map((x) => ({ x, half: (long * strength(x)) / 2 })).map(({ x, half }): Part => ({ arrow: [[x, height - half], [x, height + half]], tone, weight: "thin", name }));
/** A can of this radius and height, cut through the middle. */
const CAN = (r: number, high: number, x = 0): Part => ({ line: [[x - r, -high / 2], [x + r, -high / 2], [x + r, high / 2], [x - r, high / 2]], closed: true, fill: true, tone: "gold", name: "can" });
/** A line of the field that turns over between floor and lid, in a can of radius 1 and height 2.2: from the lid, so far from the middle, to the wall. Along it r J₁ cos(π z/h) stays the same. */
const outward = (from: number): [number, number][] => Array.from({ length: 13 }, (_, i) => from + ((1 - from) * i) / 12).map((r) => [r, 1.1 - (2.2 / Math.PI) * Math.acos(Math.min(1, (from * bessel(1, 2.405 * from)) / (r * bessel(1, 2.405 * r))))]);
/** The place so far from the middle of a round thing, in degrees from the right, and a little to the side of that. */
const onRing = (r: number, degrees: number, side = 0): [number, number] => {
  const [c, s] = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)];
  return [r * c - side * s, r * s + side * c];
};
/** The strength of the lowest upright field in a can of radius 2.4. */
const bessel0 = (x: number) => bessel(0, Math.abs(x));
/** A contour line of W = J₁ cos θ in a can of radius 2.4, from wall to wall. The wall stands where J₁ is largest, at 1.841. */
const contour = (height: number): [number, number][] => {
  if (height === 0) return [[0, -2.4], [0, 2.4]];
  const h = Math.abs(height), last = Math.acos(h / bessel(1, 1.841));
  return Array.from({ length: 25 }, (_, i) => last * Math.sin(((i - 12) * Math.PI) / 24)).map((angle): [number, number] => {
    // Halving finds the place where J₁ cos θ has this height.
    let [low, high] = [0, 1.841];
    for (let k = 0; k < 24; k++) [low, high] = bessel(1, (low + high) / 2) * Math.cos(angle) < h ? [(low + high) / 2, high] : [low, (low + high) / 2];
    const r = (2.4 * high) / 1.841;
    return [(height < 0 ? -1 : 1) * r * Math.cos(angle), r * Math.sin(angle)];
  });
};
/** Two small plates, and loops of wire from one to the other that stand out in these directions, in degrees from the right. */
const pumpkin = (ways: number[]): Part[] => {
  const loop = (way: number): Part => ({ line: ([[0, 0.17], [0, 0.75], [0.3, 1.12], [1.1, 1.2], [1.8, 0.75], [1.95, 0], [1.8, -0.75], [1.1, -1.2], [0.3, -1.12], [0, -0.75], [0, -0.17]] as const).map(([r, up]) => [r * Math.cos((way * Math.PI) / 180), r * Math.sin((way * Math.PI) / 180), up]), smooth: true, ...(way > 0 && way < 180 ? { tone: "quiet", weight: "thin" } : { tone: "orange" }), name: "loops" });
  const plate = (up: number): Part => ({ circle: [0, 0, up], r: 0.5, around: [0, 0, 1], fill: true, tone: "blue", name: "plates" });
  return [...ways.filter((way) => way > 0 && way < 180).map(loop), plate(-0.17), plate(0.17), ...ways.filter((way) => way <= 0 || way >= 180).map(loop)];
};
/** A loop of wire that stands across the lines of B, or lies flat among them. The lines run to the right and a little toward you, so behind the first loop they are hidden. */
const loopIn = (across: boolean): Part[] => {
  const loop: Part = { circle: [0, 0, 0], r: 1, around: across ? [1, 0, 0] : [0, 0, 1], fill: true, tone: "gold", weight: "thick", name: "loop" };
  if (!across) return [loop, ...[-0.55, 0, 0.55].map((y): Part => ({ arrow: [[-1.8, y, 0], [1.8, y, 0]], tone: "blue", name: "B" })), { text: "B", at: [-1.8, 0.95, 0.1], tone: "blue", name: "B" }];
  const lines = [-0.5, 0, 0.5];
  return [...lines.map((z): Part => ({ line: [[-1.8, 0, z], [0, 0, z]], tone: "blue", name: "B" })), loop, ...lines.map((z): Part => ({ arrow: [[0, 0, z], [1.8, 0, z]], tone: "blue", name: "B" })), { text: "B", at: [-1.8, 0, 0.9], tone: "blue", name: "B" }];
};
/** Two round plates in space, with the gap this high, seen a little from above. Neither plate covers the middle of the gap. Places in space are right, away and up. */
const GAP = 2.1;
const PLATES = { view: { turn: 0, lift: 14 }, lower: { circle: [0, 0, 0], r: 2.6, around: [0, 0, 1], fill: true, tone: "quiet", name: "plates" } as Part, upper: { circle: [0, 0, GAP], r: 2.6, around: [0, 0, 1], tone: "quiet", name: "plates" } as Part };

export const LESSON = lesson("cavities", "From circuits to cavities", "What happens to a capacitor at very high frequency?", "Turn up the frequency and coils and capacitors stop acting like themselves. See how a capacitor turns into a closed can that rings with radio waves, find out which patterns fit inside, and learn what such cavities are good for.", 132, [
  read("When boxes stop working",
    "In the last lesson we treated a coil as a box that does one thing and a capacitor as a box that does another. We described each box by its impedance, which tells you how many volts it takes to drive one ampere through it.",
    "For a coil the impedance is ω L, where ω is 2π times the frequency. A coil resists changes in the current, so the faster the current swings, the harder it is to drive. For a capacitor the impedance is 1/(ω C). When the swing is fast, the plates don't have time to fill up and push back, so the current gets through more easily.",
    "Those rules are for ideal parts, and at low frequency real parts follow them very well. But suppose we keep turning the frequency up, to millions and then billions of swings per second. The rules start to fail, first a little and then completely, and if we follow a simple capacitor all the way up, it turns into something that isn't a capacitor at all."),
  read("A coil has a capacitor in it",
    "Let's start with the coil. When the current through it changes quickly, there's a large voltage from one end to the other, and each turn of wire takes its share. So each turn is at a slightly different voltage from the turn next to it.",
    { kind: "free", shows: "Two paths through a coil", alt: "Five turns of a coil, side by side. The current goes around and around through the gold wire. Blue arrows lead straight across the gaps, from each turn to the next.", parts: [
      ...[0, 1, 2, 3, 4].map((i): Part => ({ line: turnOf(i, 90, 270), tone: "quiet", weight: "thin", name: "around" })), ...[0, 1, 2, 3, 4].map((i): Part => ({ line: turnOf(i, -90, 90), tone: "gold", weight: "thick", name: "around" })),
      ...[0, 1, 2, 3].map((i): Part => ({ arrow: [[1.25 * i + 0.56, 0], [1.25 * i + 1.6, 0]], tone: "blue", name: "across" })),
      { text: "around through the wire", at: [2.7, 1.7], tone: "gold", name: "around" }, { text: "straight across", at: [2.7, -1.7], tone: "blue", name: "across" },
    ] },
    "But two pieces of metal side by side with a voltage between them are a capacitor. It's a tiny one, and at low frequency almost nothing gets through it. As the frequency goes up, though, the coil gets harder to drive and the tiny capacitor gets easier. Eventually most of the current takes the blue shortcut from turn to turn instead of going around through the wire.",
    "No electrons actually cross the insulation. The turns just charge and discharge like the plates of any capacitor, and from the outside that looks exactly like a current flowing across."),
  read("Every part is a bit of every other",
    "The same thing happens to the other parts. The current in a capacitor's leads makes a magnetic field, so a capacitor is also a bit of a coil. A resistor is a bit of both.",
    "We can still describe a real part if we draw it as a small network of ideal ones. For our coil, we take an ideal coil, add a small resistor in series because the wire isn't perfect, and connect a tiny capacitor across the two. Now the current has a choice between the coil and the shortcut.",
    { kind: "circuit", alt: "A real coil as a network. There are two paths between its ends: below, an ideal coil and a small resistor in series, and above them a tiny capacitor.", parts: [
      { from: [-0.6, 0], to: [0, 0] }, { from: [0, 0], to: [0, 1.4] }, { from: [0, 1.4], to: [3, 1.4], is: "capacitor", label: "tiny capacitor", tone: "blue" }, { from: [3, 1.4], to: [3, 0] },
      { from: [0, 0], to: [1.5, 0], is: "coil", tone: "gold" }, { from: [1.5, 0], to: [3, 0], is: "resistor", tone: "gold" }, { from: [3, 0], to: [3.6, 0] },
    ], also: [{ text: "ideal coil", at: [1.31, -0.6], tone: "gold" }, { text: "small resistor", at: [3.94, -0.6], tone: "gold" }] },
    "This works well up to a point. The higher the frequency, the more little boxes you have to add, and after a while you begin to wonder whether boxes are the right idea."),
  graph("A coil that changes its mind", "The straight line is the ideal coil from the last lesson. The other curve is a real one, with 50 Ω of resistance in its wire and a few picofarads (pF, millionths of a millionth of a farad) between its turns. The height shows the impedance, in thousands of volts per ampere. Try different coils, given in millionths of a henry (µH), and different capacitances.", "realcoil", "At low frequency the two curves agree. Then the real coil's impedance shoots up to a peak, far off the top of the graph, where the coil is in resonance with its own capacitance. After the peak it comes back down, so a higher frequency now makes things easier for the current. The coil is acting like a capacitor. And the bigger the coil, the lower the frequency where that happens."),
  work("Why a peak this time?", ["In the last lesson, resonance made life easy for the current. The coil and the capacitor were in series, their voltages canceled, and the current flowed as if neither one were there. This time resonance almost stops the current. The difference is that the two are now side by side, with the same voltage V across both. The 50 Ω is small, so let's leave it out.",
    { kind: "circuit", alt: "A voltage V that swings, and across it, side by side, a coil L and a capacitor C. At the moment that is drawn the current runs down through the coil and up through the capacitor, so it goes around between the two.", parts: [
      { from: [0, 0], to: [0, 2], is: "generator", label: "V", side: "left" }, { from: [0, 2], to: [1.5, 2] }, { from: [1.5, 2], to: [3, 2] }, { from: [0, 0], to: [1.5, 0] }, { from: [1.5, 0], to: [3, 0] },
      { from: [1.5, 0], to: [1.5, 2], is: "coil", label: "L", tone: "gold", side: "left" }, { from: [3, 0], to: [3, 2], is: "capacitor", label: "C", tone: "blue" },
    ], also: [
      { arrow: [[2.625, 3.35], [2.625, 2.5]], tone: "gold", name: "down" }, { arrow: [[5.25, 2.2], [5.25, 3.05]], tone: "blue", name: "up" },
      { arc: [3.94, 1.75], r: 0.6, from: 100, to: 390, tip: true, tone: "orange", name: "around" },
    ] }], [
    ["Through the coil: V/(ω L), a quarter cycle late", "The current is the voltage divided by the impedance, and in a coil the current lags behind the voltage.", point("L")],
    ["Through the capacitor: V ω C, a quarter cycle early", "Dividing by 1/(ω C) is the same as multiplying by ω C. In a capacitor the current runs ahead of the voltage.", point("C")],
    ["The two run opposite ways", "A quarter cycle late and a quarter cycle early are half a cycle apart. So whenever one current flows down in the drawing, the other flows up.", "One current is a quarter cycle late and the other is a quarter cycle early. How do their directions compare?", point("+down", "+up")],
    ["If they're the same size, hardly any current comes from outside", "Whatever flows down through the coil goes right back up through the capacitor, around and around. We have a lot of voltage and almost no current from the source, and that's what a huge impedance means. Only the resistance of the wire keeps the peak from being infinite.", point("+around", "down", "up")],
    ["ω L = 1/(ω C), so ω = 1/√(L C)", "The currents are the same size when the impedances are. It's the same resonant frequency we found for the two in series."],
    ["100 µH and 4 pF: f = 1/(6.283 × 2 × 10⁻⁸) = 8 MHz", "L C is 10⁻⁴ × 4 × 10⁻¹² = 4 × 10⁻¹⁶, and its square root is 2 × 10⁻⁸. To get from ω to the frequency f we also divide by 2π. MHz means millions of swings per second."],
  ], "A bigger L gives a lower resonant frequency, and that's why bigger coils give up sooner. Set the graph to 100 µH and 4 pF and you'll find the peak at 8 MHz."),
  number("A 10 µH coil has 4 pF of capacitance between its turns. At what frequency does its impedance peak, in MHz?", 25.2, "MHz", "f = 1/(2π √(L C)), with L = 10⁻⁵ and C = 4 × 10⁻¹².", "L C = 4 × 10⁻¹⁷, and its square root is 6.32 × 10⁻⁹. So f = 1 ÷ (6.283 × 6.32 × 10⁻⁹) = 25.2 million swings per second. That's well below the frequency of an FM station, so in an FM radio this coil wouldn't act like a coil at all."),
  read("Fields that get away",
    "High frequency brings a second problem. In the lessons on radiation we saw that a charge sends out waves when you shake it, and that it sends out far more when you shake it faster. So an open circuit with rapidly changing currents is an antenna, whether you want one or not.",
    "The circuit loses energy that way, and its waves disturb every other circuit in the room. We used to say that the magnetic field stays in the coil and the electric field stays in the capacitor. At high frequency they're all over the place."),
  read("Shut them in",
    "The cure is to put metal all around the fields. When a field reaches a metal wall, it pushes on the free electrons there, and they move until their own field cancels the one that came in. All of that happens in a very thin layer at the surface, so nothing gets through to the other side.",
    "For a pair of wires, you can make one of them a tube and run the other down the middle. The drawing shows such a cable from its end. The current comes toward you along the wire (the dot) and goes back along the tube (the crosses).",
    { kind: "free", shows: "A cable from its end", alt: "A cable, seen from its end. In the middle is the wire, and its current comes toward you. Around it is the tube, where the same current goes away from you. Between the two, the magnetic field B runs in blue circles, counterclockwise. A dotted circle goes around the whole cable, and there is no field on it.", parts: [
      { circle: [0, 0], r: 2.2, fill: true, tone: "quiet", weight: "thick", name: "tube" }, { line: [[2.25, 0], [3.2, 0]], tone: "quiet", weight: "thin", name: "tube" }, { text: "tube", at: [3.7, 0], tone: "quiet", name: "tube" },
      ...[0.85, 1.4].map((r): Part => ({ arc: [0, 0], r, from: -60, to: 285, tip: true, tone: "blue", name: "B" })), { text: "B", at: [-1.05, 1.42], tone: "blue", name: "B" },
      { dot: [0, 0], sign: "out", tone: "orange", size: 1.25, name: "wire" }, ...[30, 90, 150, 210, 270, 330].map((a): Part => ({ dot: [2.2 * Math.cos((a * Math.PI) / 180), 2.2 * Math.sin((a * Math.PI) / 180)], sign: "into", tone: "orange", name: "tube" })),
      { circle: [0, 0], r: 2.95, dash: true, tone: "purple", name: "walk" }, { text: "around the whole cable", at: [0, -3.35], tone: "purple", name: "walk" },
    ] },
    "If you go once around the whole cable on the dotted circle, the total current inside your loop is zero, so there's no magnetic field circling out there. The charges on the wire and the tube cancel in the same way, so there's no electric field outside either. Everything stays between the wire and the tube.",
    "So at high frequency it pays to wrap things in metal. Remember that, because we're about to end up with a metal wrapper and nothing in it."),
  read("Look between the plates",
    "Now for the capacitor. Take two round plates a small distance h apart. This time we won't ask how much charge they hold. We'll look into the gap and ask what the fields are doing there.",
    "Let the electric field at the center swing as E = E₀ cos ωt. It goes up to E₀, down through zero to −E₀, and back again. At low frequency we said the field is the same everywhere between the plates. Is that still true when it swings fast?",
    "Maxwell gives us a reason to doubt it. A changing electric field makes a magnetic field, so there must be some B in the gap too. We'll find that B first, and then see what it does to E."),
  work("Circles of magnetic field", ["Picture a level circle of radius r in the gap, centered on the line through the middle of the plates. The fourth law of electromagnetism tells us what B adds up to around that circle: (current through the circle)/(ε₀ c²) + (how fast the flux of E through it changes)/c².",
    { kind: "free", shows: "A circle between two round plates", alt: "Two round plates, one above the other, with the field E pointing up between them, equally strong everywhere. In the gap there is a level circle of radius r around the middle. Blue arrows of B run along the circle, counterclockwise as seen from above.", view: PLATES.view, parts: [
      PLATES.lower,
      ...[-2.1, -0.85, 0.85, 2.1].map((x): Part => ({ line: [[x, 0, 0], [x, 0, GAP / 2]], tone: "orange", weight: "normal", name: "E" })),
      { circle: [0, 0, GAP / 2], r: 1.55, around: [0, 0, 1], fill: true, tone: "gold", name: "circle" },
      ...[-2.1, -0.85, 0.85, 2.1].map((x): Part => ({ arrow: [[x, 0, GAP / 2], [x, 0, GAP - 0.05]], tone: "orange", weight: "thin", name: "E" })), { text: "E", at: [-2.42, 0, GAP / 2], tone: "orange", name: "E" },
      { line: [[0, 0, GAP / 2], [1.55, 0, GAP / 2]], name: "r" }, { text: "r", at: [0.45, 0, GAP / 2 + 0.17], name: "r" }, { dot: [0, 0, GAP / 2] },
      ...[-70, 20, 110, 200].map((a): Part => ({ arc: [0, 0, GAP / 2], r: 1.55, from: a - 30, to: a + 30, around: [0, 0, 1], tip: true, weight: "normal", tone: "blue", name: "B" })), { text: "B", at: [0.3, -1.55, GAP / 2 - 0.36], tone: "blue", name: "B" },
      PLATES.upper,
    ] }], [
    ["Current through the circle: 0", "No charge crosses the gap, so only the part of the law that Maxwell added is left.", point("circle")],
    ["B added up around the circle: B × 2π r", "Everything is round, so B has the same strength all along the circle and points along it. We just multiply by the circumference.", point("+B", "r")],
    ["Flux of E through the circle: π r² E", "Flux is the area times the field going straight through it. For now we'll take E to be the same everywhere.", point("circle", "E")],
    ["2π r B = (1/c²) × π r² × (how fast E changes)", "The circle stays the same size, so the flux changes only because E does.", point("B", "circle", "E")],
    ["B = (r/2c²) × (how fast E changes)", "The π cancels, and one of the two r's does too.", "Divide both sides by 2π r yourself. What's left?", point("B", "r")],
  ], "So there's a magnetic field running in circles. It's zero at the center and grows as you go out, because a larger circle catches more of the changing electric field."),
  read("How strong, and when?",
    "Now put in our swinging field, E = E₀ cos ωt. The rate of change of cos ωt is −ω sin ωt, so E changes at the rate −ω E₀ sin ωt, and never faster than ω E₀. The ω is there because a faster swing changes faster.",
    "That means B swings too, with a size of ω r E₀/(2c²), but a quarter cycle out of step with E. At the instant when E is at its peak, it isn't changing at all, so B is zero. A quarter cycle later E passes through zero, and that's when it changes fastest and B is strongest.",
    "Is this B big or small? In a light wave E equals c B, so it's fair to compare c B with E₀, and that gives ω r/(2c). At 50 Hz, 10 cm from the center, it comes to 314 × 0.1/(2 × 3 × 10⁸), or about 5 parts in a hundred million. No wonder nobody mentions it when they teach you about capacitors. But it's there, and it's changing."),
  read("Correcting the correction",
    "And a changing magnetic field makes an electric field. That's Faraday's law. So our small B adds a little electric field of its own to the one we started with, and E can't be perfectly even after all. We'd like to know how much E at a distance r differs from E at the center.",
    "Faraday's law says that if you go once around a loop and add up E along the path, you get the rate at which the flux of B through the loop grows, with a minus sign. So we need a loop that B passes through. The upright one in the drawing is perfect. It goes up through the center and comes down at the distance r, so it also compares exactly the two places we care about.",
    { kind: "free", shows: "An upright loop between the plates", alt: "The same two round plates. A loop stands upright between them: up along the line through the centers, out along the upper plate to the right, down again, and back along the lower plate. The level circles of B around the middle pass straight through it, away from you.", view: PLATES.view, parts: [
      PLATES.lower,
      ...[0.75, 1.45].map((r): Part => ({ arc: [0, 0, GAP / 2], r, from: 0, to: 180, around: [0, 0, 1], tone: "blue", weight: "thin", name: "B" })),
      { line: [[0, 0, 0], [0, 0, GAP], [2, 0, GAP], [2, 0, 0]], closed: true, fill: true, tone: "purple", name: "loop" }, { text: "loop", at: [1.62, 0, GAP - 0.26], tone: "purple", name: "loop" }, { text: "r", at: [1, 0, -0.26], name: "r" },
      ...[0.75, 1.45].map((r): Part => ({ arc: [0, 0, GAP / 2], r, from: 180, to: 360, around: [0, 0, 1], tip: true, tone: "blue", name: "B" })), { text: "B", at: [-1.1, 0, GAP / 2], tone: "blue", name: "B" },
      { text: "center", at: [0, 0, GAP + 0.3], name: "center" }, PLATES.upper,
    ] }),
  work("Once around the upright loop", ["Here's the same loop from the front, with B going away from you. Call the electric field E₁ at the center and E₂ at the distance r, counting up as positive. We go around the loop, and on each side we multiply the field along our path by the length of that side.",
    { kind: "free", shows: "Once around the upright loop", alt: "The loop from the front, between the two plates. It is h high and r wide. Purple arrows show the path: up at the center, out to the right along the upper plate, down at the distance r, and back along the lower plate. The field points up on both sides, E₁ at the center and E₂ at the distance r. Inside the loop B goes away from you.", parts: [
      { ground: [[-1.3, 0], [4.7, 0]], name: "plates" }, { ground: [[4.7, 2.4], [-1.3, 2.4]], name: "plates" },
      { arrow: [[0, 0.1], [0, 2.3]], tone: "purple", name: "up" }, { arrow: [[0.1, 2.3], [3.3, 2.3]], tone: "purple", name: "out" }, { arrow: [[3.4, 2.3], [3.4, 0.1]], tone: "purple", name: "down" }, { arrow: [[3.3, 0.1], [0.1, 0.1]], tone: "purple", name: "back" },
      { arrow: [[-0.55, 0.45], [-0.55, 1.95]], tone: "orange", weight: "thick", label: "E₁", side: "left" }, { arrow: [[3.95, 0.45], [3.95, 1.95]], tone: "orange", weight: "thick", label: "E₂", side: "right" },
      ...[0.9, 1.7, 2.5].flatMap((x) => [0.75, 1.65].map((y): Part => ({ dot: [x, y], sign: "into", tone: "blue", name: "B" }))), { text: "B", at: [1.3, 1.2], tone: "blue", name: "B" },
      { span: [[0, 0], [3.4, 0]], away: -26, label: "r" }, { span: [[-1.3, 0], [-1.3, 2.4]], away: 16, label: "h" },
    ] }], [
    ["Up along the center: h E₁", "The side has length h, and we're moving with the field.", point("up", "E₁", "h")],
    ["Out along one plate and back along the other: 0", "There's no electric field along the surface of a metal, because the electrons would move until it was gone.", point("out", "back", "plates")],
    ["Down at the distance r: −h E₂", "The length is h again, but now we're moving against the field, so this side counts as negative.", "The field E₂ points up, and now we're going down. What does that do to the sign?", point("down", "E₂", "h")],
    ["h E₁ − h E₂ = −(how fast the flux grows)", "This is Faraday's law for the whole loop. If the fingers of your right hand follow our path, your thumb points in the direction that counts as positive flux. That's away from you, which is the way B goes while E is growing.", point("up", "out", "down", "back", "B")],
    ["E₂ = E₁ + (how fast the flux grows)/h", "Now we just solve for the field we want.", point("E₁", "E₂")],
  ], "So a growing flux makes the field at r stronger than the field at the center, and a shrinking flux makes it weaker."),
  read("With the field or against it?",
    "The field farther out can be stronger or weaker than the field at the center, depending on whether the flux is growing or shrinking. Which is it at the moment when the field at the center is at its peak? We can find out by following one swing.",
    "While E is climbing, B circles in the direction we counted as positive. While E is falling, B circles the other way. The peak of E is exactly where climbing turns into falling, so at that moment the flux of B is passing through zero, on its way from positive to negative. That's the dotted line in the drawing, and it's also where the flux is shrinking fastest.",
    { kind: "curves", x: [0, 6.6], y: [-1.15, 1.25], names: ["time", ""], curves: [{ of: "cos(x - 2)", label: "E", name: "E" }, { of: "-sin(x - 2)", label: "flux of B", name: "flux" }], also: [{ line: [[2, -1.1], [2, 1.2]], dash: true, tone: "ink", name: "top" }, { dot: [2, 1], tone: "orange", name: "top" }, { dot: [2, 0], tone: "blue", name: "top" }],
      alt: "Two curves over time. The field E climbs to its top and falls. The flux of B is above zero while E climbs and below zero while E falls. A dotted line marks the moment when E is at its top: there the flux passes through zero, on its steepest way down." },
    "So when the field at the center is strongest, the changing flux takes something away from the field farther out. The field is weaker toward the edge. Now let's find out how much weaker."),
  work("How much flux, and how fast?", ["The loop is h high and r wide, so its area is h r. We already know the field that goes through it. At its strongest, it runs from zero at the center to ω r E₀/(2c²) at the outer side."], [
    ["Average of B in the loop: ω r E₀/(4c²)", "B grows evenly from zero, so its average is half of its largest value."],
    ["The flux swings up to h ω r² E₀/(4c²)", "This is the average field times the area of the loop."],
    ["How fast it changes: up to h ω² r² E₀/(4c²)", "Anything that swings changes at a rate of up to ω times its size, so we pick up a second ω."],
    ["Divide by h: ω² r² E₀/(4c²)", "Our trip around the loop told us to divide the rate by h, and now h cancels. So the effect is the same for a narrow gap and a wide one, which will turn out to be important.", "A loop twice as high catches twice the flux. What does that do to the field we're looking for?"],
    ["The sign: minus", "We saw this by following the swing, and the math agrees. The flux depends on how fast E changes, and we needed how fast the flux changes, so we've taken a rate of change twice. That turns cos ωt into −ω² cos ωt."],
    ["−ω² r²/(4c²)", "Dividing by E₀ gives the change in the field at r as a fraction of the field at the center."],
  ], "The field really does get weaker as you move out from the center, and the effect grows as the square of the frequency."),
  read("How much weaker?",
    "Let's try it on plates with a radius of 10 cm and look at the edge, where r = 0.1 m. All we need is ω r/c, squared and divided by 4.",
    "At 50 Hz, ω r/c is 314 × 0.1/(3 × 10⁸), about one ten-millionth. The field at the edge is weaker by a few parts in 10¹⁵, which nobody would ever notice.",
    "At 100 MHz, in the middle of the FM band, ω r/c is two million times as large, or 0.21. Then 0.21² / 4 = 0.011, so the field is about 1% weaker at the edge.",
    "At 1 GHz, a billion swings per second, ω r/c is 2.1, and 2.1² / 4 = 1.1. Now the correction is bigger than the field we were correcting, so that can't be the whole story."),
  ask("At 100 MHz the field at the edge of these plates is about 1% weaker than at the center. About how much weaker is it at 200 MHz?", 1, [
    ["2%, because the frequency doubled", "Doubling the frequency does make the magnetic field twice as strong. But that field also changes twice as fast, so the electric field it makes gets another factor of two."],
    ["4%, because the effect goes as ω²", "Right. You get one factor of two when E makes B, and another when B makes E."],
    ["1%, because the plates are the same", "The size of the plates doesn't settle it alone. What matters is ω r/c, which compares the plates with the length of the wave."],
  ]),
  read("Again and again",
    "What did we leave out? We worked out B by assuming that E is the same everywhere, and then we found out that it isn't. So B needs a correction. That changes E again, which changes B again, and we never quite finish. Luckily the corrections sooner or later get smaller and smaller, so we can add up as many as we need.",
    "To keep the formulas short, write x for ω r/c. It's just a number, and it has a nice meaning. A radio wave of this frequency has the wavelength λ = 2π c/ω, so x is 2π r/λ, the circumference of our circle measured in wavelengths. When x is small, the plates are much smaller than a wave, and the ordinary capacitor is a good description.",
    "The first correction was −x²/4. With all the others, the field is",
    "E = E₀ (1 − x²/4 + x⁴/64 − x⁶/2304 + …)",
    "There's a pattern in the denominators. They're 2², then 2² × 4², then 2² × 4² × 6²."),
  read("Where the rule comes from",
    "You can see where those numbers come from without doing all the work. Each round of corrections takes two sums, both going outward from the center. The first goes over rings and gets B from E, and the second goes along the plate and gets E from B.",
    "Think of a sum like that as an area made of narrow strips, one for each small step outward. If the value we're adding up is r itself, the strips fill a triangle that's r wide and r high, with area r²/2. In the same way, adding up r³ gives r⁴/4, and adding up r⁵ gives r⁶/6. The power goes up by one, and you divide by the new power.",
    { kind: "curves", x: [0, 5], y: [0, 5], names: ["distance out", "value"], curves: [{ of: "x", name: "line" }], area: { from: 0, to: 4, strips: 10, strip: 6 }, marks: [{ x: 4, drop: ["r", "r"], name: "end" }], also: [{ text: "area r²/2", at: [1.5, 3.4], tone: "blue", name: "area" }], alt: "A line that rises evenly from zero: the value equals the distance out. Under it are narrow upright strips, one for each small step, and one of them is highlighted. Up to r they fill a triangle that is r wide and r high. Its area is r²/2." },
    "Between the two sums we divide by the circumference, which takes one power of r away again. So in the first round both sums end at r², and we divide by 2 twice. In the second round both end at r⁴, and we divide by 4 twice, and in the third we divide by 6 twice. Each round also takes two rates of change and so brings in another −ω²/c², which is why the signs alternate.",
    "This sum is called the Bessel function J₀(x). Don't let the name scare you. It starts at 1 and then waves up and down much like a cosine, except that each swing is a little smaller than the last. People worked out its values long ago and put them in tables. You'll meet it whenever waves are trapped in something round, such as the skin of a drum."),
  work("Going deeper: the second round", ["Let's check that on the second round. The first round gave an extra field of −ω² r²/(4c²) times the field at the center. That extra field swings too, so it makes its own B, which makes another bit of E. We'll keep track of the powers of r, starting with the first round again so you can compare.",
    { kind: "free", shows: "A ring and a way out", alt: "A round plate from above. One thin ring in it is colored. It has the radius r and the width dr, and its circumference is 2π r. An arrow leads from the middle straight out.", rough: "The ring is drawn much too wide.", parts: [
      { circle: [0, 0], r: 2.8, fill: true, tone: "quiet", weight: "thin", name: "disc" }, { circle: [0, 0], r: 2, fill: true, tone: "gold", weight: "thin", name: "ring" }, { circle: [0, 0], r: 1.65, fill: true, tone: "quiet", weight: "thin", name: "ring" },
      { arrow: [[0, 0], [1.65, 0]], tone: "purple", label: "r", side: "above", name: "plate" }, { dot: [0, 0] },
      { arc: [0, 0], r: 1.825, from: 12, to: 345, tip: true, tone: "gold", name: "ring" }, { text: "2π r long", at: [0, -0.95], tone: "gold", name: "ring" }, { span: [[1.65, 0], [2, 0]], away: -10, label: "dr", side: "right", name: "ring" },
    ] }], [
    ["The first round, over the rings: r²/2, so B goes as r/2", "Cut the circle into thin rings. Each has the area 2π r dr, so for an even field we're adding up r, and we get 2π × r²/2. Then we divide by the circumference 2π r.", point("ring")],
    ["Along the plate: r²/4", "Adding up r/2 on the way out gives r²/4, and that's the 4 in our first correction.", point("plate")],
    ["The extra field, over the rings: r⁴/4, so B goes as r³/4", "The extra field goes as r² and the ring brings in one more r, so now we're adding up r³. That gives r⁴/4 because the slope of r⁴ is 4 r³.", point("ring")],
    ["Along the plate: r⁴/16", "Adding up r³/4 divides by 4 a second time.", "Now add up B along the plate. What do you get?", point("plate")],
    ["Once more −ω²/c²", "Making B took one rate of change and a 1/c², and making E from it took another rate of change. Two rates of change turn a swing into −ω² times itself."],
    ["ω⁴ r⁴/(4 × 16 c⁴) = x⁴/64", "The first round gave −ω²/(4c²) and the second −ω²/(16c²). Multiply them, and the two minus signs make a plus."],
  ], "The third round starts from r⁴, adds up r⁵, and divides by 6 twice."),
  number("At a certain frequency, x = ω r/c is 0.4 at the edge of the plates. By what percent is the field weaker there than at the center? The first correction is enough.", 4, "%", "Work out x²/4 and turn it into a percentage.", "0.16 ÷ 4 = 0.04, or 4%. The next correction, x⁴/64, is only 0.0004, so we were right to ignore it. For plates 10 cm in radius this happens near 190 MHz."),
  graph("Round after round", "Add the corrections one at a time and watch how far out the sum can be trusted. Then raise the frequency.", "canfield", "Each new round follows the true curve a little farther out and then flies off. The true curve never does. It falls to zero, goes negative, and keeps on waving. At 1 GHz it first reaches zero 11.5 cm from the center, and that zero is going to be very useful."),
  work("Going deeper: find the zero yourself", ["The tables say that the curve first reaches zero at x = 2.405. We don't have to take their word for it. Let's put 2.405 into our sum and see whether we get zero."], [
    ["x² = 5.784, and a quarter of it is 1.446", "This is the first correction. Taking it from 1 leaves −0.446, which is far too low."],
    ["x⁴/64 = 0.523", "x⁴ is 5.784 squared, or 33.45. Adding this term brings us up to 0.077."],
    ["x⁶/2304 = 0.084", "This one is subtracted, so we're at −0.007."],
    ["x⁸/147,456 = 0.0076", "The next denominator is 2304 × 8². Adding this term brings us to 0.0003.", "How many times larger than 2304 is the next denominator? Follow the pattern."],
    ["The next term is 0.0004", "Subtracting it leaves −0.0001, and all the terms after this are smaller still."],
  ], "Each term brings the sum closer to zero, so the table is right."),
  read("A can",
    "So there's a distance from the center where the electric field is zero, and it's zero at every moment of the swing. It's where x = 2.405, which at 1 GHz is 11.5 cm out. Now put a metal wall exactly there, all the way around, from the lower plate to the upper one. In the drawing it's blue. What does the wall change?",
    { kind: "free", shows: "The plates, cut through the middle", alt: "The two plates, cut through the middle and seen from the side. The arrows of the field are longest at the center and get shorter outward. At 11.5 cm from the center there is no field, and there stands a wall on both sides, from plate to plate. Farther out the arrows are gray and point the other way.", parts: [
      ...[1.35, -1.35].map((y): Part => ({ line: [[-3.9, y], [3.9, y]], dash: true, tone: "quiet", name: "outside" })), { line: [[-2.405, -1.35], [2.405, -1.35], [2.405, 1.35], [-2.405, 1.35]], closed: true, fill: true, tone: "gold", weight: "none", name: "can" },
      ...[1.35, -1.35].map((y): Part => ({ line: [[-2.405, y], [2.405, y]], weight: "thick", name: "plates" })), ...[-2.405, 2.405].map((x): Part => ({ line: [[x, -1.35], [x, 1.35]], tone: "blue", weight: "thick", name: "wall" })),
      ...upright([-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8], (x) => bessel(0, Math.abs(x)), 2.2, "E"), ...upright([-3.7, -3.1, 3.1, 3.7], (x) => bessel(0, Math.abs(x)), 2.2, "outside", "quiet"),
      { span: [[0, -1.35], [2.405, -1.35]], away: -20, label: "11.5 cm", name: "a" }, { text: "wall", at: [-2.405, 1.75], tone: "blue", name: "wall" }, { text: "center", at: [0, 1.75], name: "center" },
    ] },
    "Nothing at all. Metal makes only one demand on an electric field, that there be none along its surface. If there were, currents would run and change everything. But in this place the electric field was already zero, so the metal gets what it demands and the fields inside can go on exactly as before.",
    "Now we can throw away everything outside the wall, because no field gets through the metal. We can even take off the wires that fed the capacitor. Inside, the changing E keeps making B and the changing B keeps making E, and they don't need any help from us.",
    "What's left is a closed metal can with fields swinging inside it. Our capacitor has turned into a cavity."),
  work("The note of the can", ["A can like this rings at its own frequency, the way a bell does, because the zero of the field has to land exactly on the wall. Let a be the radius of the can, and we can find its note."], [
    ["ω a/c = 2.405", "At the wall r is a, and that's where x has to be 2.405."],
    ["ω = 2.405 c/a", "Solving for ω shows that a larger can has a lower frequency."],
    ["f = 2.405 × 30/(6.283 × a) = 11.5/a", "The frequency f is ω divided by 2π. Light travels 30 cm in a billionth of a second, so if we use c = 30 and measure a in centimeters, f comes out in billions of swings per second, which is GHz.", "Light goes 30 cm in a billionth of a second, so let's use c = 30. What's 2.405 × 30 ÷ 6.283?"],
    ["The height isn't there", "When we worked out the first correction, h canceled. It cancels in every other round for the same reason."],
  ], "So the frequency in GHz is 11.5 divided by the radius in centimeters, and it doesn't matter how tall the can is. The curve has more zeros farther out, and we'll come back to those."),
  ask("Why can you put a metal wall where the electric field is zero, without changing anything?", 0, [
    ["Metal only requires zero electric field along it, and that's already true there", "Right. There's a magnetic field along the inside of the wall too, but currents in the metal's surface take care of that one."],
    ["Metal has no effect on electric or magnetic fields as long as it isn't charged", "It has a huge effect, charged or not. Put the wall almost anywhere else, and its electrons would move and change the field."],
    ["The wall is so thin that it can't have any real effect on the fields", "Even a very thin sheet of metal can stop these fields. It's the place that matters, not the thickness."],
  ]),
  number("A can has a radius of 5 cm. What's the lowest frequency of its upright field, in GHz?", 2.3, "GHz", "Divide 11.5 by the radius in centimeters.", "11.5 ÷ 5 = 2.3 GHz. That's close to the frequency of a microwave oven."),
  graph("Who has the energy?", "In the can the electric field swings as cos ωt and the magnetic field as sin ωt, and the energy of each goes as the square of the field. Move the time slowly from 0 to 0.25 and see where the energy goes.", "canswing", "At the start all the energy is in the electric field, which is strongest at the center. A quarter of a cycle later there's no electric field anywhere, and all the energy is in the magnetic field, which is strongest between the center and the wall. Then it goes back again, with the fields pointing the other way."),
  read("It is still a circuit",
    "Energy going back and forth between an electric and a magnetic field sounds familiar. It's what a capacitor and a coil do. So let's see what the charges in the can are up to. When the lid is plus and the floor is minus, the charges pull on each other, and a current runs from the lid down the side wall to the floor.",
    { kind: "free", shows: "The can as a circuit", alt: "The can, cut through the middle. The lid has plus charges and the floor minus charges. Arrows show the current: outward along the lid, down the side walls, and inward along the floor. The magnetic field circles around the middle, so it goes away from you on the right and comes toward you on the left.", parts: [
      { line: [[-3, -1.7], [3, -1.7], [3, 1.7], [-3, 1.7]], closed: true, weight: "thick", name: "walls" },
      ...[-2.1, -0.7, 0.7, 2.1].flatMap((x): Part[] => [{ dot: [x, 1.7], sign: "+", name: "lid" }, { dot: [x, -1.7], sign: "−", name: "floor" }]),
      ...[1, -1].flatMap((s): Part[] => [{ arrow: [[0.3 * s, 1.27], [2.3 * s, 1.27]], tone: "gold", name: "current" }, { arrow: [[2.62 * s, 1], [2.62 * s, -1]], tone: "gold", name: "current" }, { arrow: [[2.3 * s, -1.27], [0.3 * s, -1.27]], tone: "gold", name: "current" }]),
      { text: "current", at: [0, 0.8], tone: "gold", name: "current" },
      ...[1, -1].flatMap((s) => [1.05, 1.95].map((x): Part => ({ dot: [x * s, 0], sign: s > 0 ? "into" : "out", tone: "blue", name: "B" }))), { text: "B", at: [1.5, -0.65], tone: "blue", name: "B" },
    ] },
    "That current makes the magnetic field, which circles around the middle, away from you at the crosses and toward you at the dots. When the charges have evened out, the current doesn't stop. The magnetic field is at its strongest then, and as it starts to die away, it keeps driving the current on, just as it does in a coil. So the current keeps going until the floor is plus and the lid is minus, and then it all runs backward.",
    "So we still have a coil and a capacitor. The lid and the floor act as the capacitor and the side wall acts as the coil, but you can't point to the place where one ends and the other begins."),
  ask("Make the can twice as tall and keep its radius. We saw that the note stays the same. How does the picture of a coil and a capacitor explain that?", 2, [
    ["The height changes neither the capacitance nor the inductance", "It changes both. For example, plates that are farther apart hold less charge per volt."],
    ["Twice the capacitance and half the inductance, so L C stays the same", "The product would come out right, but you have both halves upside down. Plates that are farther apart have less capacitance, not more."],
    ["Half the capacitance and twice the inductance, so L C stays the same", "Right. The lid and floor are twice as far apart, so the same charge makes twice the voltage. And the same current now fills twice the height with magnetic field, so there's twice the flux. The two changes cancel in ω = 1/√(L C)."],
  ]),
  read("From a coil to a can",
    "You can also get to a cavity by starting with an ordinary circuit and trying to make it ring faster. Since ω = 1/√(L C), you want L and C both small. So you use two small plates for the capacitor and a single loop of wire for the coil. How do you go even higher?",
    "Connect a second loop to the same plates. Now the same voltage drives a current in each loop, so you get twice the change of current for each volt. That's what half the inductance means, and the circuit rings faster.",
    { kind: "pair", names: ["One loop", "Loops all around"], alt: "Two pictures. Left: a capacitor of two small round plates, and one loop of wire that leads from the upper plate out to the side, down, and back to the lower plate. Right: the same two plates with eight such loops that stand all around them, like the ribs of a pumpkin.",
      left: { kind: "free", shows: "Two small plates with one loop of wire", view: { turn: 0, lift: 20 }, parts: pumpkin([0]) },
      right: { kind: "free", shows: "The same plates with eight loops all around", view: { turn: 0, lift: 20 }, parts: pumpkin([22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5]) } },
    "So add a third loop and a fourth, and keep going until they stand all around the plates like the ribs of a pumpkin. In the end the ribs touch and become a solid wall. You have a hollow metal doughnut with a capacitor in its middle, and the fields that used to leak out of the wires are shut inside."),
  read("A gap for electrons",
    "Sometimes it's useful to keep that narrow gap in the middle. The electric field is strongest there, and if you drill a hole through the plates, you can shoot a beam of electrons across it.",
    "The field can speed the electrons up, or it can slow them down and take energy from them. To take energy, you send the electrons in bunches, and you time each bunch to cross the gap when the field holds it back. In the drawing the electrons are flying up and E points up too. But electrons are negative, so the force on them is down. They come out slower than they went in, and the energy they lost is now in the field. Radar tubes called klystrons work this way.",
    { kind: "free", shows: "Electrons in the gap", alt: "A hollow doughnut of metal, cut through the middle. In the center its upper and lower wall come close together and leave a narrow gap. A hole leads through both. Bunches of electrons fly up through the hole. One of them is just in the gap, and there the field E points up, the way they fly.", parts: [
      { line: [[-3, 1.2], [-0.95, 1.2], [-0.95, 0.5], [0.95, 0.5], [0.95, 1.2], [3, 1.2], [3, -1.2], [0.95, -1.2], [0.95, -0.5], [-0.95, -0.5], [-0.95, -1.2], [-3, -1.2]], closed: true, fill: true, tone: "gold", weight: "none", name: "hollow" },
      ...[1, -1].map((s): Part => ({ line: [[0.42 * s, 1.75], [0.42 * s, 0.5], [0.95 * s, 0.5], [0.95 * s, 1.2], [3 * s, 1.2], [3 * s, -1.2], [0.95 * s, -1.2], [0.95 * s, -0.5], [0.42 * s, -0.5], [0.42 * s, -1.75]], weight: "thick", name: "wall" })),
      ...[-0.7, 0.7].map((x): Part => ({ arrow: [[x, -0.42], [x, 0.42]], tone: "orange", label: x > 0 ? "E" : undefined, side: "right", name: "E" })),
      ...[-2.1, 0, 2.1].flatMap((y) => [[-0.15, -0.12], [0.15, -0.12], [0, 0.14]].map(([x, up]): Part => ({ dot: [x, y + up], sign: "−", size: 0.6, name: "bunches" }))),
      { arrow: [[0, -1.65], [0, -0.75]], tone: "blue", name: "way" }, { arrow: [[0, 0.75], [0, 1.5]], tone: "blue", name: "way" }, { text: "bunches", at: [1.25, -2.1], tone: "blue", name: "bunches" }, { text: "hollow", at: [2.15, 0], tone: "gold", name: "hollow" },
    ] },
    "The gap also gives you a way to tune the cavity. Push the plates closer together and they hold more charge per volt, so C goes up and the frequency goes down."),
  read("Ringing for a long time",
    "Once a closed can is ringing, what makes it stop? Nothing can leak out, so the energy can only be lost in the walls, where the currents warm the metal a little.",
    "Those currents flow only in a thin skin. When a changing magnetic field enters the metal, it drives swirling currents there, and by Lenz's rule they work against the change. So every layer weakens the field for the layers behind it. In copper at these frequencies, the skin is only about a thousandth of a millimeter deep.",
    "So the energy fills the whole can, but only that thin skin loses any of it. That's why a can rings for so long.",
    "In the lesson on resonance we measured this with a number called Q. It tells you how sharp a resonance is, and also how many radians the thing swings through before its energy is down to 37 percent. A good circuit with a coil has a Q of a few hundred. A clean copper can that's as tall as its radius, ringing at 2.3 GHz, has a Q of about 18,000."),
  work("Going deeper: where the 18,000 comes from", ["Q compares the energy stored with the energy lost in each radian of the swing. The stored energy fills the volume of the can and the loss is in the skin, so let's compare those two volumes. Take 5 cm for both the radius and the height. At 2.3 GHz the skin in copper is 0.0014 mm deep."], [
    ["Volume of the can: 393 cm³", "This is π a² h, with 5 cm for both."],
    ["Inner surface: 314 cm²", "The lid and floor together have the area 2π a², and the wall has 2π a h. With h = a that adds up to 4π a²."],
    ["Volume of the skin: 314 × 0.00014 = 0.044 cm³", "The skin is so thin that its volume is just the surface times the depth, which is 0.00014 cm."],
    ["393 / 0.044 ≈ 9,000", "There's about 9,000 times as much room for energy as there is skin to lose it in."],
    ["Q ≈ 2 × 9,000 = 18,000", "The full calculation adds up the heating all over the walls. We'll skip it, but for this can it gives twice the ratio of the volumes."],
  ], "That's where the high Q comes from. There's a lot of space to store energy, and only a very thin layer that loses any."),
  work("How long is that?", ["How long does our can ring, then? Take Q = 18,000 at 2.3 GHz."], [
    ["18,000 / 6.283: about 3,000 swings", "Q counts radians, and a full swing is 2π of them.", "How many full swings is 18,000 radians?"],
    ["ω = 6.283 × 2.3 × 10⁹ = 1.45 × 10¹⁰ radians per second", "To turn that into a time, we need to know how many radians go by in a second."],
    ["Time: Q/ω = 18,000/(1.45 × 10¹⁰) = 1.2 × 10⁻⁶ seconds", "Divide the total number of radians by the number per second, and you get a little more than a millionth of a second."],
  ], "That sounds short, but the field has swung back and forth 3,000 times by then, while a good circuit with a coil manages about 50. If you make the walls out of a very cold superconductor, which has almost no loss even at these frequencies, Q can go above ten billion."),
  read("In through a small hole",
    "If the can is closed, how do you get energy into it? You drill a small hole in the wall and stick in a little loop of wire. When you send a changing current through the loop, it makes a changing magnetic flux, and that gets the fields in the can going, much like one coil of a transformer drives the other. For this to work, the can's magnetic field lines have to pass through the loop, as they do on the left.",
    { kind: "pair", names: ["lines pass through", "lines slide past"], alt: "Two pictures of a loop of wire among magnetic lines B that run to the right. Left: the loop stands across the lines, and they pass through it. Right: the loop lies flat among the lines. They slide along its plane, and none passes through.",
      left: { kind: "free", shows: "A loop that stands across the lines", view: { turn: 30, lift: 28 }, parts: loopIn(true) }, right: { kind: "free", shows: "A loop that lies flat among the lines", view: { turn: 30, lift: 28 }, parts: loopIn(false) } },
    "You can also use a short straight wire. Put it where the electric field is strong and line it up with the field, so that the current in the wire runs back and forth in the same direction as the field."),
  ask("You want to start the upright field swinging with a small loop of wire. Where do you put the loop?", 2, [
    ["At the very center of the can, lying flat on the floor", "The magnetic field is zero at the center, so there's nothing there to pass through the loop."],
    ["Near the wall, lying flat like a coin on the floor of the can", "That's a good spot, but the magnetic field runs in level circles around the axis. It slides along the loop and never goes through it."],
    ["Near the wall, standing on edge so that B goes through it", "Right. The magnetic field is strong there, and it goes straight through the loop. Turn the loop by 90° and it catches nothing."],
  ]),
  work("How sharp is the note?", ["Put a second loop on the other side of the can and connect it to a detector. The changing field in the can drives a voltage in that loop, so now we can listen to the can while we drive it. Sweep the frequency and you hear nothing, then a sharp peak, then nothing again. How sharp is that peak, and what happens if we miss it by one part in ten thousand?",
    { kind: "curves", x: [0, 10], y: [0, 1.12], names: ["frequency", "energy in the can"], curves: [{ of: "1 / (1 + (x - 5)^2)", name: "peak" }], ticks: { x: [[5, "2.3 GHz"]] }, marks: [{ x: 8.5, name: "off" }],
      also: [{ line: [[4, 0.5], [6, 0.5]], tone: "blue", weight: "thick", name: "width" }, { text: "0.13 MHz", at: [2.35, 0.5], tone: "blue", name: "width" }, { line: [[5, 0.28], [8.5, 0.28]], tone: "purple", weight: "thick", name: "miss" }, { text: "0.23 MHz", at: [8, 0.37], tone: "purple", name: "miss" }, { text: "1/13", at: [9.25, 0.17], name: "off" }, { line: [[8.5, 0.28], [8.5, 0]], dash: true, tone: "purple", name: "miss" }, { line: [[5, 0], [5, 1]], dash: true, tone: "quiet", name: "top" }],
      alt: "The energy in the can against the frequency: a peak at 2.3 GHz. At half its height it is 0.13 MHz wide. A place 0.23 MHz to the right of the top is marked, and there the curve is very low.", rough: "The peak is drawn much too wide for the 2.3 GHz beside it." }], [
    ["Width of the peak: 2.3 GHz ÷ 18,000, about 0.13 MHz", "As for any resonance, the width is the frequency divided by Q. It's measured at half the peak's height, where the blue line is.", point("+width", "peak")],
    ["One part in ten thousand: 0.23 MHz", "2.3 GHz is 2,300 MHz, and we divide that by 10,000.", point("+miss")],
    ["0.23 / 0.065 = 3.5 half widths from the top", "The energy drops to half when you're half a width from the top, so half a width is the natural unit for measuring how far off we are.", "Half the width is 0.065 MHz. How many times does that go into 0.23 MHz?", point("width", "miss")],
    ["Energy there: about 1/(1 + 3.5²) = 1/13 of the peak", "In the lesson on resonance the energy went as 1 ÷ (distance² + (half width)²). If we measure the distance n in half widths and compare with the top, that's 1/(1 + n²). You can check that it gives 1 at the top and ½ at n = 1.", point("+off", "peak")],
  ], "So if you miss the frequency by just one part in ten thousand, the can takes in less than a tenth of the energy it would at the peak."),
  number("A cavity rings at 3 GHz with a Q of 15,000. After how many microseconds (millionths of a second) is its energy down to 37%?", 0.796, "µs", "The time is Q/ω, with ω = 2π f.", "15,000 ÷ (6.283 × 3 × 10⁹) = 8 × 10⁻⁷ s, or about 0.8 microseconds. That's enough for about 2,400 swings."),
  read("More than one note",
    "If you keep raising the frequency past the first peak, after a while you find another peak, and then another. One coil and one capacitor would never do that, so here the circuit picture lets us down. But our wavy curve told us to expect it, because it has more than one zero.",
    "The curve crosses zero again at x = 5.520. If that zero is the one at the wall, the field points up in the middle and down in a ring around it, as on the right. For the same can that means ω = 5.520 c/a, a higher frequency, because the wave has to be shorter for more of the curve to fit inside.",
    { kind: "pair", names: ["wall at 2.405", "wall at 5.520"], alt: "The same can twice, cut through the middle. Left, with the wall at the first zero: all arrows point up, longest in the middle. Right, with the wall at the second zero: a few arrows in the middle point up, and between them and the wall, all around, the arrows point down and are shorter.",
      left: { kind: "free", shows: "The can with the first zero at the wall", parts: [CAN(1.5, 2.5), ...upright([-1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2], (x) => bessel(0, (2.405 * Math.abs(x)) / 1.5), 2.1, "E")] },
      right: { kind: "free", shows: "The can with the second zero at the wall", parts: [CAN(1.5, 2.5), ...upright([-1.25, -1.05, -0.8, -0.3, 0, 0.3, 0.8, 1.05, 1.25], (x) => bessel(0, (5.52 * Math.abs(x)) / 1.5), 2.1, "E")] } }),
  number("The lowest upright mode of a can is at 2 GHz. At what frequency, in GHz, is the one with a ring of opposite field around the middle?", 4.59, "GHz", "The can is the same, and the zeros are at 2.405 and 5.520.", "2 × 5.520 ÷ 2.405 = 4.59 GHz. It isn't a whole multiple of the first frequency, as it would be on a string. A round drum does the same thing."),
  read("Patterns that turn over",
    "So far our fields have been the same all the way around and the same from floor to lid, but they don't have to be. The drawing shows three other patterns. On the left, the upright field points up on one side and down on the other. In the middle, it flips between the floor and the lid. On the right, the field runs straight across the can from wall to wall, and fades to zero at the floor and the lid.",
    { kind: "free", shows: "Three cans, cut through the middle", alt: "Three cans, cut through the middle. In the left one the arrows of the field point up on the right side and down on the left side. In the middle one they come up out of the floor and down out of the lid, and bend outward to the side walls. In the right one they run straight across from wall to wall, longest at half the height, and there are none at the floor and the lid.", parts: [
      CAN(1, 2.2, -2.45), CAN(1, 2.2), CAN(1, 2.2, 2.45),
      ...upright([-0.8, -0.48, -0.18, 0.18, 0.48, 0.8], (x) => (x > 0 ? 1 : -1) * 1.72 * bessel(1, 3.832 * Math.abs(x)), 1.8, "first").map((part): Part => ("arrow" in part ? { ...part, arrow: (part.arrow as [number, number][]).map(([x, y]): [number, number] => [x - 2.45, y]) } : part)),
      ...[1, -1].flatMap((up) => [1, -1].flatMap((side) => [0.3, 0.62].map((from): Part => ({ arrow: outward(from).map(([x, y]): [number, number] => [x * side, y * up]), tone: "orange", weight: "thin", name: "second" })))), ...[1, -1].map((up): Part => ({ arrow: [[0, 1.1 * up], [0, 0.3 * up]], tone: "orange", weight: "thin", name: "second" })),
      ...[-0.75, -0.4, 0, 0.4, 0.75].map((y): Part => ({ arrow: [[2.45 - 0.85 * Math.cos((Math.PI * y) / 2.2), y], [2.45 + 0.85 * Math.cos((Math.PI * y) / 2.2), y]], tone: "orange", weight: "thin", name: "third" })),
    ] },
    "Any pattern can ring if it has no electric field along the metal and swings everywhere at the same frequency without changing its shape. That's called a mode, and you've met modes before on strings and drums. Each one has its own frequency.",
    "Near that frequency, the can behaves just like a circuit with one coil and one capacitor, because the energy goes back and forth between two forms and a little is lost each time. Each mode even has its own Q. So to someone listening through the wires, a single can looks like a whole row of circuits, one for each mode, and there's no end to the row."),
  graph("Which note is the lowest?", "Here are four modes of a can. Change the radius, and compare flat cans with tall ones.", "canmodes", "Two of the lines are flat. Those fields are the same from floor to lid, so they don't care about the height. The other two have to flip or vanish at the ends, and squeezing that into a flat can takes a high frequency. But once the can is a little more than twice as tall as its radius, the field that runs straight across has the lowest frequency of all."),
  read("Going deeper: three notes from one curve",
    "Where do the other lines in that graph come from? They all come from the curve we already have, J₀. The trick is to turn one allowed field into another, and for that we first have to say what makes a field allowed.",
    "Fields in empty space obey the wave equation, ∂²E/∂t² = c² ∇²E. The left side is the rate of change of the rate of change. The right side has the slope of the slope, which we called the bend, added up over all three directions. In a mode, every place swings as cos ωt, so the left side is just −ω² E. Divide by c², and the rule for a field at one frequency is that its bends add up to −ω²/c² times the field itself.",
    "J₀ obeys this, because we built it from the same laws. Near the center you can check it. The first correction is enough there, so with r² = X² + Y² the field is 1 − ω² (X² + Y²)/(4c²). The slope of X² is 2X, and the slope of that is 2, so the bend along X is −ω²/(2c²). The bend along Y is the same. Together they make −ω²/c², and the field at the center is 1, so it fits.",
    "We'll use this to find the second flat line in the graph, for the field that's up on one side and down on the other."),
  work("Going deeper: the slope is a field too", ["Now look at how fast this field changes from left to right, which is its slope. A slope is just the difference between two neighboring places divided by the step. To see what the rule says about it, let's use easy numbers and pick a frequency where the bends add up to −4 times the field."], [
    ["Where the field is 5, its bends add up to −20", "The rule says −4 × 5."],
    ["A step of 0.1 to the right the field is 4.7, and the bends are −18.8", "The rule holds there too, so it's −4 × 4.7."],
    ["The difference of the fields: −0.3. The difference of the bends: +1.2", "We want a slope, so we subtract the first place from the one on its right."],
    ["1.2 = −4 × (−0.3)", "So the differences obey the same rule as the field.", "Compare 1.2 with −0.3. What do you notice?"],
    ["Divide both by 0.1: slope −3, bends +12", "Dividing both by the same step doesn't change the rule. And the slope of the bends is the same as the bends of the slope, since it doesn't matter which difference you take first."],
  ], "So if a field obeys the rule, its slope does too. Take the slope at every point, and you have a new allowed field."),
  read("Going deeper: up on one side, down on the other",
    "What does this new field look like? Think of J₀ as a landscape over the floor of the can. It's a round hill with its top at the center, and how steep it is depends only on how far you are from the top.",
    "We want the slope toward the right, so imagine taking a small step to the right from different places on the hill. The drawing shows this from above, with the steps much too large. If you're to the right of the top, the step takes you straight downhill. If you're in front of the top or behind it, the step takes you along the side of the hill and you stay level. Anywhere else, only part of the step leads outward, and that part is cos θ of it, where θ is your direction from the top, measured from the right.",
    { kind: "free", shows: "The hill from above", alt: "The hill from above, drawn as circles of equal height around the top. Three equal steps to the right are drawn. The one that starts to the right of the top leads straight outward. The one that starts in front of the top runs along a circle and stays level. The one in between starts at a place that lies 45 degrees up from the right, and a shorter arrow shows the part of it that leads straight away from the top.", parts: [
      ...[0.9, 1.7, 2.5].map((r): Part => ({ circle: [0, 0], r, tone: "quiet", weight: "thin", name: "hill" })), { dot: [0, 0], label: "top", side: "below", name: "top" },
      { line: [[0, 0], [1.2021, 1.2021]], dash: true, tone: "quiet", name: "way" }, { angle: [[1, 0], [0, 0], [1, 1]], label: "θ", name: "angle" }, { line: [[0, 0], [1.7, 0]], dash: true, tone: "quiet", name: "way" },
      { arrow: [[1.2021, 1.2021], [2.8021, 1.2021]], tone: "orange", label: "step", side: "below", name: "step" }, { arrow: [[1.2021, 1.2021], [2.0021, 2.0021]], tone: "blue", name: "part" }, { text: "cos θ of it", at: [2.75, 2.35], tone: "blue", name: "part" }, { line: [[2.0021, 2.0021], [2.8021, 1.2021]], dash: true, tone: "quiet", name: "part" },
      { arrow: [[1.7, 0], [3.3, 0]], tone: "orange", name: "right" }, { arrow: [[0, -1.7], [1.6, -1.7]], tone: "orange", name: "front" },
    ] },
    "So the slope to the right is the steepness of the hill times cos θ. Since cos θ is positive on the right and negative on the left, the new field points one way on one side and the opposite way on the other, which is what we were looking for.",
    "It's an upright field, so it has to be zero at the metal wall, all the way around. That means the steepness has to be zero there. So the wall has to stand where J₀ is level, at the first low point of the curve."),
  work("Going deeper: the first low point", ["To find where the curve is level, we take the slope of each term in our sum. The slope of xⁿ is n times the next lower power, so x² gives 2x and x⁴ gives 4x³."], [
    ["−x²/4 gives −x/2, and x⁴/64 gives x³/16", "We simplify 2/4 to ½ and 4/64 to 1/16. The 1 at the start doesn't change, so it has no slope."],
    ["x⁶/2304 gives x⁵/384", "The 6 comes down, and 2304 / 6 = 384.", "Do this one yourself: divide 2304 by the power."],
    ["The next term, x⁸/147,456, gives x⁷/18,432", "It works the same way, with 8 this time."],
    ["slope of J₀ = −x/2 + x³/16 − x⁵/384 + x⁷/18,432 − …", "Put them together, and the signs alternate as before."],
    ["It gets back to zero at x = 3.832", "You can check it by adding up a few more terms: −1.916 + 3.517 − 2.152 + 0.658 − 0.121 + 0.015 − 0.001 = 0.000."],
    ["ω = 3.832 c/a", "The wall is at x = ω a/c, so this is the frequency of the mode. It's 3.832 / 2.405 = 1.59 times the lowest upright one."],
  ], "That's the second flat line in the graph. A round drum has the same number, 1.59, for its second mode."),
  read("A bead on a thread",
    "When you sweep the frequency of a real can, you find a lot of peaks. How can you tell which pattern belongs to which peak, if you can't see inside? You lower a tiny metal bead into the can on a thread and watch the frequency. If it goes down, the bead is in a strong electric field. If it goes up, the bead is in a strong magnetic field.",
    { kind: "free", shows: "Beads in the can", alt: "The can, cut through the middle, with the lowest upright pattern. The arrows of the electric field are long in the middle. The magnetic field circles around the middle and is strong near the walls. Two beads hang from the lid on threads: one in the middle, where the note gets lower, and one near the wall, where it gets higher.", parts: [
      CAN(2.4, 2.6), ...upright([-1.2, -0.8, -0.4, 0.4, 0.8, 1.2], bessel0, 2.1, "E"), { text: "E", at: [-1.62, -0.5], tone: "orange", name: "E" },
      ...[-0.75, 0, 0.75].flatMap((y): Part[] => [{ dot: [2, y], sign: "into", tone: "blue", name: "B" }, { dot: [-2, y], sign: "out", tone: "blue", name: "B" }]), { text: "B", at: [2.7, 0], tone: "blue", name: "B" },
      { line: [[0, 1.75], [0, 0]], tone: "purple", weight: "thin", name: "bead" }, { dot: [0, 0], tone: "purple", size: 1.9, name: "bead" }, { line: [[1.65, 1.75], [1.65, -0.35]], tone: "purple", weight: "thin", name: "bead" }, { dot: [1.65, -0.35], tone: "purple", size: 1.9, name: "bead" },
      { text: "lower note", at: [-0.35, 2], tone: "purple", name: "bead" }, { text: "higher note", at: [2.15, 2], tone: "purple", name: "bead" },
    ] },
    "The coil and capacitor explain why. Metal in the electric field is like moving the plates closer together, so there's more capacitance and a lower frequency. In the magnetic field, currents in the bead's skin keep the changing field out of it. That leaves the field less room, so there's less inductance and a higher frequency. A dent in the wall works the same way.",
    "So by moving the bead around you can map a field you'll never see. A bit of thin wire will even tell you its direction. Hold it along the electric field, and a current runs back and forth in it, uses up energy, and ruins the peak. Hold it across the field and hardly anything happens, because the charges have nowhere to go."),
  read("Going deeper: a field that lies flat",
    "Now for the field that runs straight across the can. At every point it's an arrow lying flat, and it has to do two things: obey the wave equation, and have no field lines that begin or end in empty space.",
    "Here's a way to get both. Give each point of the floor a number W, as we did in “Tricks for finding fields”, and think of it as the height of a landscape. At each point draw an arrow straight uphill, longer where the ground is steeper, and then turn it by a quarter circle. Let the turned arrow be E.",
    "If you turn a quarter circle away from uphill, you're facing along level ground. So E runs along the contour lines of the landscape, the orange lines in the drawing. And a contour line never stops in the middle of nowhere. It either closes on itself or runs to the edge of the map, so our field lines have no loose ends.",
    { kind: "free", shows: "A map with contour lines in a can", alt: "The can from above, with the contour lines of a landscape that is high on the right side and low on the left side. The lines run from one side of the round wall to the other, straight in the middle and bent outward at the sides, and each meets the wall at a right angle. In the middle a blue arrow points uphill, to the right. Turned by a quarter circle it is E, which points along the contour line.", parts: [
      { circle: [0, 0], r: 2.4, weight: "thick", name: "wall" },
      ...[-0.47, -0.34, -0.19, 0, 0.19, 0.34, 0.47].map((height): Part => ({ line: contour(height), tone: "orange", weight: "thin", name: "lines" })),
      { text: "high", at: [2.95, 0], tone: "blue", name: "high" }, { text: "low", at: [-2.9, 0], tone: "blue", name: "low" }, { text: "wall", at: [2.25, 1.9], name: "wall" },
      { arrow: [[0, 0], [1.05, 0]], tone: "blue", name: "uphill" }, { arrow: [[0, 0], [0, 1.05]], tone: "orange", weight: "thick", name: "E" }, { text: "E", at: [-0.29, 0.55], tone: "orange", name: "E" }, { angle: [[1, 0], [0, 0], [0, 1]], name: "turn" },
    ] },
    "The parts of E are slopes of W, and we just saw that the slope of an allowed field is allowed too. So if W obeys the wave equation, E does as well. We can pick any allowed W we like."),
  work("Going deeper: what the wall asks for", ["For W, let's take the pattern we just found, the steepness of J₀ times cos θ. It's a hill on one side and a hollow on the other, so the contour lines between them run straight across the middle of the can, as in the last drawing. That's the field we want, and all that's left is to fit it to the wall.",
    { kind: "curves", x: [0, 4.4], y: [-0.5, 1.12], names: ["x", ""], curves: [{ of: "1 - x^2/4 + x^4/64 - x^6/2304 + x^8/147456 - x^10/14745600 + x^12/2123366400", label: "J₀", name: "J₀", tone: "blue" }, { of: "x/2 - x^3/16 + x^5/384 - x^7/18432 + x^9/1474560 - x^11/176947200 + x^13/29727129600", name: "steepness", tone: "orange" }],
      marks: [{ x: 1.841, on: 1, name: "steepest" }, { x: 2.405, on: 0, name: "zero" }, { x: 3.832, on: 1, name: "low" }], also: [{ line: [[1.841, 0], [1.841, 0.582]], dash: true, tone: "orange", name: "steepest" }, { text: "1.841", at: [1.841, 0.76], tone: "orange", name: "steepest" }, { text: "2.405", at: [2.78, 0.13], tone: "blue", name: "zero" }, { text: "3.832", at: [4.08, 0.14], tone: "orange", name: "low" }, { text: "steepness", at: [3.1, 0.62], tone: "orange", name: "steepness" }],
      alt: "Two curves against x. J₀ starts at 1, falls, passes through zero at 2.405 and goes on down to a low point at 3.832. Its steepness starts at zero, climbs to its largest value at 1.841, where it is level, and falls back to zero at 3.832." }], [
    ["E may stand upright on metal, but it can't run along it", "Charges in the wall can end a field line that comes straight in. A field along the wall would keep pushing them around."],
    ["The part of E along the wall is the slope of W outward", "E is the slope of W turned by a quarter circle, so the part that pointed outward now points along the wall."],
    ["So this time W doesn't have to be zero at the wall, only level", "As you walk straight out to the wall, W must be neither rising nor falling when you get there.", "What must W do at the wall if its outward slope has to be zero?"],
    ["W goes as the steepness of J₀, and the steepness is level where it's greatest", "At its largest value it has stopped growing and hasn't started to fall. So the wall belongs where J₀ is steepest.", point("steepness")],
    ["Steepness at x = 1.8: 0.5815. At 1.841: 0.5819. At 1.9: 0.5812", "You get these from our sum for the slope, leaving off the minus sign, and the largest value is at x = 1.841.", point("steepness", "+steepest")],
  ], "So all three modes come from one curve. The wall stands at its steepest place, 1.841, at its first zero, 2.405, or at its first low point, 3.832."),
  read("Going deeper: and the height",
    "We still have to deal with the height h. A field that runs straight across also runs along the floor and the lid, so it has to be zero at both. The simplest way is to fit half a wave between them. If z is the height above the floor, the field goes as sin(π z/h), which is zero at z = 0 and again at z = h.",
    "How much does that bend? The slope of sin K z is K cos K z, and the slope of that is −K² sin K z. Here K is π/h, so the bend is −π²/h² times the field.",
    "What about the other two directions? When a field doesn't change with height, their bends have to make −ω²/c² on their own, and we found that ω/c is then x/a. So they add up to −x²/a². The pattern across the can is still the same, so those bends haven't changed. Now all three together have to make −ω²/c², and if we flip all the signs we get",
    "ω²/c² = x²/a² + π²/h²",
    "The upright field that flips between floor and lid follows the same rule, with x = 2.405. If an upright field is the same from floor to lid, the second term is missing."),
  work("Going deeper: in handy units", ["Let's turn that into a formula for the frequency in GHz with lengths in centimeters, so c is 30, or 29.98 to be exact. Then we can find out when the field across has the lowest frequency of all."], [
    ["f² = (c x/(2π a))² + (c/(2h))²", "Since f is ω/(2π), we multiply the rule by c² and divide by (2π)². In the second term the π cancels."],
    ["f² = (8.78/a)² + (15/h)²", "For the field across x is 1.841, so the first number is 29.98 × 1.841/6.283 = 8.78. The second is half of c."],
    ["The lowest upright one: f² = (11.47/a)²", "Here x is 2.405, which gives 29.98 × 2.405/6.283 = 11.47, and there's no second term."],
    ["The field across is lower if (8.78/a)² + (15/h)² is less than (11.47/a)²", "We just compare the two results.", "When is the field across the lower of the two? Write it with these numbers."],
    ["(15/h)² is less than 54.5/a²", "Move the first term to the other side, and 11.47² − 8.78² = 131.6 − 77.1 = 54.5."],
    ["h is larger than 2.03 a", "h²/a² has to be more than 225/54.5 = 4.13, and the square root of that is 2.03."],
  ], "That's where the two lines cross in the graph."),
  number("For those who went deeper: a can has a radius of 4 cm and a height of 10 cm. What is the frequency of the field that lies straight across, in GHz?", 2.66, "GHz", "f² = (8.78/a)² + (15/h)², with a and h in centimeters.", "8.78 ÷ 4 = 2.195 and 15 ÷ 10 = 1.5, so f = √(4.82 + 2.25) = 2.66 GHz. The lowest upright field in this can is at 11.47 ÷ 4 = 2.87 GHz, so in this tall can the field across is the lowest of all."),
  lab("The same idea on a string", "The waves in a can have to fit between its walls, just as the waves on a string have to fit between its ends. Try different numbers of loops, and then change the length.", "waves", { harmonic: 2 }, ["harmonic", "length"], "Every pattern on the string has its own frequency, and more loops mean a higher one. A longer string has lower frequencies, just as a bigger can does."),
  ask("You build a copy of a can, twice as large in every direction. What happens to its notes?", 1, [
    ["They stay the same, because the shape is the same", "The shape sets the ratios between the notes. The size sets how long the waves must be to fit."],
    ["They all drop to half the frequency", "Right. Every pattern is twice as large, so every wave is twice as long, and light still travels at the same speed."],
    ["Only the lowest one changes", "Every pattern fills the can, so all of them get stretched by the same amount."],
  ]),
  read("Cavities at work",
    "In particle accelerators, whole rows of them push particles along. Each kick is timed so that the particle crosses the gap while the field points forward, and is out again before it turns around.",
    "Radar sets and microwave ovens use a tube called a magnetron. It has a ring of small cavities cut into a single block of copper, each one open toward the middle. Electrons come off a hot rod in the center and whirl past the openings, and that makes the cavities ring, a bit like a bottle when you blow across its top.",
    { kind: "free", shows: "A magnetron from its end", alt: "A round block of copper, seen from its end. In its middle is a wide round hole, and around it eight small round cavities are cut into the copper. Each is open to the hole through a narrow slot. In the center stands a rod, and electrons whirl around it, past the slots.", parts: [
      { circle: [0, 0], r: 3, fill: true, tone: "gold", name: "copper" }, { text: "copper", at: [3.75, 1.9], tone: "gold", name: "copper" },
      ...[0, 45, 90, 135, 180, 225, 270, 315].flatMap((d): Part[] => [{ line: ([[1.1, -0.13], [1.9, -0.13], [1.9, 0.13], [1.1, 0.13]] as const).map(([r, side]) => onRing(r, d, side)), closed: true, fill: true, tone: "blue", weight: "none", name: "cavities" }, { circle: onRing(2.2, d), r: 0.43, fill: true, tone: "blue", weight: "none", name: "cavities" }]),
      { circle: [0, 0], r: 1.35, fill: true, tone: "blue", weight: "none", name: "hole" }, { line: [[2.5, 0], [3.25, 0]], tone: "blue", weight: "thin", name: "cavities" }, { text: "cavity", at: [3.95, 0], tone: "blue", name: "cavities" },
      { arc: [0, 0], r: 0.95, from: 20, to: 170, tip: true, tone: "purple", name: "electrons" }, { arc: [0, 0], r: 0.95, from: 200, to: 350, tip: true, tone: "purple", name: "electrons" }, ...[10, 190].map((d): Part => ({ dot: onRing(0.95, d), sign: "−", size: 0.8, name: "electrons" })), { dot: [0, 0], tone: "ink", size: 2.4, name: "middle" },
    ] },
    "The oven itself is a cavity too, just a big one. An empty box of 33 by 32 by 21 cm has 14 different patterns between 2.4 and 2.5 GHz alone, and each has places where the field is always zero. Food changes the patterns, but it doesn't get rid of the cold spots."),
  work("Going deeper: count the patterns in an oven", ["A box with straight walls is easier than a can, because a whole number of half waves has to fit along each side, as on a rectangular drum. There are three sides now, so we need three whole numbers, m, n and p. The sides are 33, 32 and 21 cm."], [
    ["f = (c/2) √((m/33)² + (n/32)² + (p/21)²)", "This is the rule for the drum, with a third square under the root for the third side. With c/2 = 15 it gives the frequency in GHz."],
    ["m = 5, n = 1, p = 1: 15 × √(0.0230 + 0.0010 + 0.0023) = 2.43 GHz", "So this one is in the range, with five half waves along the first side and one along each of the others.", "Work out the three squares. Does this pattern fall between 2.4 and 2.5 GHz?"],
    ["Eight such triples lie between 2.4 and 2.5 GHz", "You find them by trying all the small whole numbers. One of the three may be zero, but not two."],
    ["Six of them count twice: 6 × 2 + 2 = 14 patterns", "When none of the numbers is zero, the field can point in two different ways, like the two polarizations of light."],
  ], "The oven's magnetron runs close to 2.45 GHz, so it can set several of these ringing at once."),
  read("The box that began quantum mechanics",
    "Light can ring in a cavity too. A laser has one made of two mirrors, usually many thousands of wavelengths apart. The light runs back and forth between them, and only the waves that fit can build up.",
    "Even an empty box is full of light, if its walls are hot. How much light does it hold? To find out, you count the patterns that fit in the box, as we just did for the oven, and give each one its share of the heat. In the old physics every pattern gets the same share, k T, no matter what its frequency is.",
    "But there's no end to the patterns. The shorter the waves, the more ways there are to fit them in, so the total energy comes out infinite. Every warm oven should then hold an endless amount of energy. It obviously doesn't, and the search for what was wrong is how quantum mechanics began."),
  ask("Why do microwave ovens have a turntable?", 1, [
    ["The waves come from one side only, so each side of the food has to face them in turn", "They do come in at one place, but the metal walls bounce them back and forth, so they fill the whole box."],
    ["Standing waves leave cold spots, so the food has to move through them", "Right. If you take the turntable out and heat a chocolate bar, it melts in spots a few centimeters apart."],
    ["The turntable stirs the waves until they're even", "The turntable hardly affects the pattern. The pattern mostly stays where it is, and the food moves through it. Some ovens do stir the waves, but they use a rotating metal fan."],
  ]),
  number("Melted spots in an oven are roughly half a wavelength apart. At 2.45 GHz the waves are 12.2 cm long. How far apart are the spots?", 6.1, "cm", "Take half of the wavelength.", "12.2 ÷ 2 = 6.1 cm. You can try this at home with chocolate. Measure the distance between the spots, double it, multiply by the frequency, and you've made a rough measurement of the speed of light."),
], [
  "At high frequency a real coil acts like a capacitor, and a capacitor has a magnetic field in it too.",
  "Between round plates, E and B keep correcting each other. The corrections add up to a wavy curve, J₀(ω r/c).",
  "Put a metal wall at the first zero of that curve and you have a cavity. It rings at ω = 2.405 c/a, no matter how tall it is.",
  "The energy goes back and forth between the electric and the magnetic field, as it does in a coil and a capacitor.",
  "Energy is lost only in the thin skin of the walls, so Q can be above ten thousand.",
  "A cavity has many modes, each with its own pattern and frequency. Make the can twice as large, and all the frequencies drop to half.",
  "Accelerators, radar tubes, microwave ovens and lasers all use cavities.",
  "What comes next: if you open the ends of a cavity, the waves can run straight through. That's a waveguide.",
]);
