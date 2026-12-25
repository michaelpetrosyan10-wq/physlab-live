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

export const LESSON = lesson("cavities", "From circuits to cavities", "What happens to a capacitor at very high frequency?", "Learn how real coils and capacitors change their nature at high frequency, how a capacitor turns into a closed can that rings with radio waves, which patterns fit in the can, and what cavities are used for.", 126, [
  read("When boxes stop working",
    "In the last lesson a coil was a box that did one thing, and a capacitor a box that did another. Drive them faster and faster, and look again.",
    "What did the boxes do? For each we asked for the impedance, how many volts it takes to drive one ampere through. For a coil it is ω L, where ω is 2π times the frequency. The faster the current changes, the harder the coil resists, so its impedance climbs with frequency. For a capacitor it is 1/(ω C). The faster the swing, the less time the plates have to fill up and push back, so its impedance falls.",
    "That is true for ideal parts. Now we take a real one in the hand."),
  read("A coil has a capacitor in it",
    "A real coil has turns of wire lying side by side, with a voltage between them. Why? A quickly changing current needs many volts from one end of the coil to the other, and each turn takes its share. So each turn is at a somewhat higher voltage than its neighbor.",
    { kind: "free", shows: "Two ways through a coil", alt: "Five turns of a coil, side by side. The current goes around and around through the gold wire. Blue arrows lead straight across the gaps, from each turn to the next.", parts: [
      ...[0, 1, 2, 3, 4].map((i): Part => ({ line: turnOf(i, 90, 270), tone: "quiet", weight: "thin", name: "around" })), ...[0, 1, 2, 3, 4].map((i): Part => ({ line: turnOf(i, -90, 90), tone: "gold", weight: "thick", name: "around" })),
      ...[0, 1, 2, 3].map((i): Part => ({ arrow: [[1.25 * i + 0.56, 0], [1.25 * i + 1.6, 0]], tone: "blue", name: "across" })),
      { text: "around through the wire", at: [2.7, 1.7], tone: "gold", name: "around" }, { text: "straight across", at: [2.7, -1.7], tone: "blue", name: "across" },
    ] },
    "Two bits of metal side by side with a voltage between them: that is a capacitor! It is tiny, and at low frequency nothing gets through it. But a capacitor's impedance falls with frequency and a coil's climbs. In the end it is easier for the current to hop from turn to turn, as the blue arrows do, than to go around the wire.",
    "No electron jumps through the varnish on the wire. The turns fill and empty like the plates of a capacitor, and outside that looks the same as a current that runs across."),
  read("Every part is a bit of every other",
    "It is the same for the others. A capacitor has leads, and the current in them makes a magnetic field, so it is a bit of a coil as well. A resistor has some of both.",
    "So we draw a real part as a small network of ideal ones. For the coil we take an ideal coil with a small resistor in a row, for its wire is not perfect, and beside the two a tiny capacitor that joins both ends. The current can then choose: below, around through the wire, or above, straight across.",
    { kind: "circuit", alt: "A real coil as a network. Between its two ends there are two ways: below, an ideal coil and a small resistor in a row, and above them a tiny capacitor.", parts: [
      { from: [-0.6, 0], to: [0, 0] }, { from: [0, 0], to: [0, 1.4] }, { from: [0, 1.4], to: [3, 1.4], is: "capacitor", label: "tiny capacitor", tone: "blue" }, { from: [3, 1.4], to: [3, 0] },
      { from: [0, 0], to: [1.5, 0], is: "coil", tone: "gold" }, { from: [1.5, 0], to: [3, 0], is: "resistor", tone: "gold" }, { from: [3, 0], to: [3.6, 0] },
    ], also: [{ text: "ideal coil", at: [1.31, -0.6], tone: "gold" }, { text: "small resistor", at: [3.94, -0.6], tone: "gold" }] },
    "How good is that? Good enough up to a point, and the faster you go, the more boxes you must add."),
  graph("A coil that changes its mind", "The straight line is the coil from the last lesson. The other curve has 50 Ω in the wire and a few million-millionths of a farad (pF) between the turns. The height is the impedance, the volts you need for each ampere. Coils are given here in millionths of a henry (µH). Change both.", "realcoil", "For low frequencies the curves agree. Then the real coil shoots up to a peak, off the top of the graph, where the coil and its own capacitance are in resonance. Beyond the peak it falls. More frequency makes it easier for the current, which is what a capacitor does. A bigger coil gives up sooner."),
  work("Why a peak this time?", ["In the last lesson resonance made things easy for the current: coil and capacitor in a row canceled, and it ran as if neither were there. Here resonance makes it nearly impossible. What is different? This time the two lie side by side, with the same voltage V across both. Leave the 50 Ω aside, they are small.",
    { kind: "circuit", alt: "A voltage V that swings, and across it, side by side, a coil L and a capacitor C. At the moment that is drawn the current runs down through the coil and up through the capacitor, so it goes around between the two.", parts: [
      { from: [0, 0], to: [0, 2], is: "generator", label: "V", side: "left" }, { from: [0, 2], to: [1.5, 2] }, { from: [1.5, 2], to: [3, 2] }, { from: [0, 0], to: [1.5, 0] }, { from: [1.5, 0], to: [3, 0] },
      { from: [1.5, 0], to: [1.5, 2], is: "coil", label: "L", tone: "gold", side: "left" }, { from: [3, 0], to: [3, 2], is: "capacitor", label: "C", tone: "blue" },
    ], also: [
      { arrow: [[2.625, 3.35], [2.625, 2.5]], tone: "gold", name: "down" }, { arrow: [[5.25, 2.2], [5.25, 3.05]], tone: "blue", name: "up" },
      { arc: [3.94, 1.75], r: 0.6, from: 100, to: 390, tip: true, tone: "orange", name: "around" },
    ] }], [
    ["Through the coil: V/(ω L), a quarter cycle late", "The volts, divided by the volts for each ampere. In a coil the current runs behind the voltage.", point("L")],
    ["Through the capacitor: V ω C, a quarter cycle early", "Dividing by 1/(ω C) is multiplying by ω C. In a capacitor the current runs ahead.", point("C")],
    ["The two run opposite ways", "Together that makes half a cycle. While one flows down in the sketch, the other flows up.", "One current is a quarter cycle late and the other a quarter cycle early. How do they stand to each other?", point("+down", "+up")],
    ["If they are equally large, hardly any current comes from outside", "What flows down through the coil flows back up through the capacitor, around and around. Many volts and almost no amperes: that is a huge impedance, the peak. Only the resistance in the wire keeps it from being endless.", point("+around", "down", "up")],
    ["ω L = 1/(ω C), so ω = 1/√(L C)", "Equal currents need equal impedances. Multiply by ω and divide by L: ω² is 1/(L C). It is the same rhythm at which the two cancel in a row."],
    ["100 µH and 4 pF: f = 1/(6.283 × 2 × 10⁻⁸) = 8 MHz", "L C is 10⁻⁴ × 4 × 10⁻¹² = 4 × 10⁻¹⁶, and its root is 2 × 10⁻⁸. One divided by that is ω, and the frequency f is ω divided by 2π. MHz means millions a second."],
  ], "A bigger L makes the root larger and the frequency smaller. That is why a bigger coil gives up sooner. Set the graph to 100 µH and 4 pF, and you can check the 8 MHz."),
  number("A coil of 10 millionths of a henry has 4 million-millionths of a farad between its turns. At what frequency is the peak, in MHz?", 25.2, "MHz", "f = 1/(2π √(L C)), with L = 10⁻⁵ and C = 4 × 10⁻¹².", "L C = 4 × 10⁻¹⁷ and its root is 6.32 × 10⁻⁹. So f = 1 ÷ (6.283 × 6.32 × 10⁻⁹) = 25.2 million per second. That is well below an FM station."),
  read("Fields that get away",
    "There is a second trouble. An open circuit with fast currents is an aerial. We met the reason in the lessons on radiation: a charge that is shaken sends out waves, and at the same size of swing it sends far more when it is shaken faster.",
    "So the circuit loses energy, and it pushes on every other circuit in the room. What was meant to be in a box is everywhere."),
  read("Shut them in",
    "The cure is to put metal all around. Fields inside a closed metal box stay there. Why? A field that comes to the wall pushes the free electrons in the metal. They move until their own field cancels the one that came, and this happens in a very thin layer. Behind that layer there is nothing left that could go on.",
    "For a pair of wires, let one of them be a tube around the other. In such a cable all the fields are between the two, and none outside. Look at the cable from its end. The current runs out along the wire, toward you (the dot), and back along the tube (the crosses), just as much each way. Walk around the whole cable on the dotted circle, and the current through your loop adds up to zero, so no magnetic field circles outside. The charges on wire and tube cancel in the same way, and no electric field comes out.",
    { kind: "free", shows: "A cable from its end", alt: "A cable, seen from its end. In the middle is the wire, and its current comes toward you. Around it lies the tube, and there the same current goes away from you. Blue circles of the magnetic field B run against the clock between the two. A dotted circle leads around the whole cable, and there is no field on it.", parts: [
      { circle: [0, 0], r: 2.2, fill: true, tone: "quiet", weight: "thick", name: "tube" }, { line: [[2.25, 0], [3.2, 0]], tone: "quiet", weight: "thin", name: "tube" }, { text: "tube", at: [3.7, 0], tone: "quiet", name: "tube" },
      ...[0.85, 1.4].map((r): Part => ({ arc: [0, 0], r, from: -60, to: 285, tip: true, tone: "blue", name: "B" })), { text: "B", at: [-1.05, 1.42], tone: "blue", name: "B" },
      { dot: [0, 0], sign: "out", tone: "orange", size: 1.25, name: "wire" }, ...[30, 90, 150, 210, 270, 330].map((a): Part => ({ dot: [2.2 * Math.cos((a * Math.PI) / 180), 2.2 * Math.sin((a * Math.PI) / 180)], sign: "into", tone: "orange", name: "tube" })),
      { circle: [0, 0], r: 2.95, dash: true, tone: "purple", name: "walk" }, { text: "once around the cable", at: [0, -3.35], tone: "purple", name: "walk" },
    ] },
    "Keep this idea in mind: at high frequency, it pays to close everything in with metal. We are about to see where it leads."),
  read("Look between the plates",
    "Take the simplest part, a capacitor made of two round plates, a small distance h apart. We do not ask how much charge it holds. We look into the gap and ask what the fields do there.",
    "Let the field in the center swing as E = E₀ cos ωt. So it goes up to E₀, down through zero to −E₀, and back, and the angle ωt grows by ω radians each second. At low frequency we said it is the same everywhere between the plates. Is it?",
    "A changing electric field makes a magnetic field. That was Maxwell's addition. So there must be some B in the gap as well. We find it first, and then we ask what this B does."),
  work("Circles of magnetic field", ["Go around a circle of radius r between the plates, with its middle on the line through their centers. The fourth law tells us what B adds up to on this walk: (current through the circle)/(ε₀ c²) + (how fast the flux of E through it changes)/c².",
    { kind: "free", shows: "A circle between two round plates", alt: "Two round plates, one above the other, with the field E pointing up between them, equally strong everywhere. In the gap lies a level circle of radius r around the middle. Blue arrows of B run along the circle, against the clock as seen from above.", view: PLATES.view, parts: [
      PLATES.lower,
      ...[-2.1, -0.85, 0.85, 2.1].map((x): Part => ({ line: [[x, 0, 0], [x, 0, GAP / 2]], tone: "orange", weight: "normal", name: "E" })),
      { circle: [0, 0, GAP / 2], r: 1.55, around: [0, 0, 1], fill: true, tone: "gold", name: "circle" },
      ...[-2.1, -0.85, 0.85, 2.1].map((x): Part => ({ arrow: [[x, 0, GAP / 2], [x, 0, GAP - 0.05]], tone: "orange", weight: "thin", name: "E" })), { text: "E", at: [-2.42, 0, GAP / 2], tone: "orange", name: "E" },
      { line: [[0, 0, GAP / 2], [1.55, 0, GAP / 2]], name: "r" }, { text: "r", at: [0.45, 0, GAP / 2 + 0.17], name: "r" }, { dot: [0, 0, GAP / 2] },
      ...[-70, 20, 110, 200].map((a): Part => ({ arc: [0, 0, GAP / 2], r: 1.55, from: a - 30, to: a + 30, around: [0, 0, 1], tip: true, weight: "normal", tone: "blue", name: "B" })), { text: "B", at: [0.3, -1.55, GAP / 2 - 0.36], tone: "blue", name: "B" },
      PLATES.upper,
    ] }], [
    ["Current through the circle: 0", "No charge crosses the gap. Only Maxwell's part of the law is left.", point("circle")],
    ["B added up around the circle: B × 2π r", "Everything is round, so B is equally strong all the way and points along each step. Then we need only its strength times the length of the way around.", point("+B", "r")],
    ["Flux of E through the circle: π r² E", "The flux is the area of the circle times the field that goes straight through it. For now we take E to be even.", point("circle", "E")],
    ["2π r B = (1/c²) × π r² × (how fast E changes)", "The circle does not change, so the flux changes only because E does.", point("B", "circle", "E")],
    ["B = (r/2c²) × (how fast E changes)", "Divide by 2π r. The π cancels, r² leaves one r, and the 2 stays below the line.", "Divide both sides by 2π r yourself. What is left?", point("B", "r")],
  ], "There is a magnetic field in circles, zero in the middle and growing outward. A larger circle catches more of the changing field."),
  read("How strong, and when?",
    "Now put in our swing, E = E₀ cos ωt. The rate of change of cos ωt is −ω sin ωt. A faster swing changes faster, and that is where the ω in front comes from. So E changes at the rate −ω E₀ sin ωt, and never faster than ω E₀.",
    "Put this into the line for B. Its size is ω r E₀/(2c²), and it is a quarter cycle out of step. For at the moment when E is at its top, it does not change at all, and then it makes no B. A quarter cycle later E passes through zero. There it changes fastest, and B is largest.",
    "How large is that? In a light wave E is c B, so c B is the fair number to set beside E₀. That gives ω r/(2c). At 50 Hz and 10 cm from the center it is 314 × 0.1/(2 × 3 × 10⁸), or 5 parts in a hundred million. At 50 Hz it is ridiculously small. But it is there, and it swings as well."),
  read("Correcting the correction",
    "A changing magnetic field makes an electric field. That is Faraday's law. So our B, small as it is, puts something on top of the field we began with, and E cannot be quite even between the plates. How large is the difference between E at the center and E at the distance r?",
    "Faraday's law speaks of a walk once around a loop. Add up E along the way, and what comes out is the rate at which the flux of B through the loop grows, with a minus sign.",
    "So walk around a different loop, the upright one in the sketch. It has both places on its way, up along the center and down at the distance r, and the circles of B go straight through it.",
    { kind: "free", shows: "An upright loop between the plates", alt: "The same two round plates. A loop stands upright between them: up along the line through the centers, out along the upper plate to the right, down again, and back along the lower plate. The level circles of B around the middle pass straight through it, away from you.", view: PLATES.view, parts: [
      PLATES.lower,
      ...[0.75, 1.45].map((r): Part => ({ arc: [0, 0, GAP / 2], r, from: 0, to: 180, around: [0, 0, 1], tone: "blue", weight: "thin", name: "B" })),
      { line: [[0, 0, 0], [0, 0, GAP], [2, 0, GAP], [2, 0, 0]], closed: true, fill: true, tone: "purple", name: "loop" }, { text: "loop", at: [1.62, 0, GAP - 0.26], tone: "purple", name: "loop" }, { text: "r", at: [1, 0, -0.26], name: "r" },
      ...[0.75, 1.45].map((r): Part => ({ arc: [0, 0, GAP / 2], r, from: 180, to: 360, around: [0, 0, 1], tip: true, tone: "blue", name: "B" })), { text: "B", at: [-1.1, 0, GAP / 2], tone: "blue", name: "B" },
      { text: "center", at: [0, 0, GAP + 0.3], name: "center" }, PLATES.upper,
    ] }),
  work("Once around the upright loop", ["The plates are h apart. Call the field E₁ at the center and E₂ at r, both counted upward. On each of the four sides we take the field along our way, times the length of the side. The sketch shows the loop from the front, with B going away from you.",
    { kind: "free", shows: "Once around the upright loop", alt: "The loop from the front, between the two plates. It is h high and r wide. Purple arrows show the walk: up at the center, out to the right along the upper plate, down at the distance r, and back along the lower plate. The field points up on both sides, E₁ at the center and E₂ at the distance r. Inside the loop B goes away from you.", parts: [
      { ground: [[-1.3, 0], [4.7, 0]], name: "plates" }, { ground: [[4.7, 2.4], [-1.3, 2.4]], name: "plates" },
      { arrow: [[0, 0.1], [0, 2.3]], tone: "purple", name: "up" }, { arrow: [[0.1, 2.3], [3.3, 2.3]], tone: "purple", name: "out" }, { arrow: [[3.4, 2.3], [3.4, 0.1]], tone: "purple", name: "down" }, { arrow: [[3.3, 0.1], [0.1, 0.1]], tone: "purple", name: "back" },
      { arrow: [[-0.55, 0.45], [-0.55, 1.95]], tone: "orange", weight: "thick", label: "E₁", side: "left" }, { arrow: [[3.95, 0.45], [3.95, 1.95]], tone: "orange", weight: "thick", label: "E₂", side: "right" },
      ...[0.9, 1.7, 2.5].flatMap((x) => [0.75, 1.65].map((y): Part => ({ dot: [x, y], sign: "into", tone: "blue", name: "B" }))), { text: "B", at: [1.3, 1.2], tone: "blue", name: "B" },
      { span: [[0, 0], [3.4, 0]], away: -26, label: "r" }, { span: [[-1.3, 0], [-1.3, 2.4]], away: 16, label: "h" },
    ] }], [
    ["Up along the center: h E₁", "The side has the length h, and we walk with the field.", point("up", "E₁", "h")],
    ["Out along one plate and back along the other: 0", "Along metal there is no field.", point("out", "back", "plates")],
    ["Down at the distance r: −h E₂", "The length is h again, but we walk against the field, and that counts as minus.", "The field E₂ points up, and now we walk down. What does that do to the sign?", point("down", "E₂", "h")],
    ["h E₁ − h E₂ = −(how fast the flux grows)", "Faraday's law for the whole way around. The flux counts as plus if your right thumb points along it when the fingers follow the walk. That is just the way B runs while E grows.", point("up", "out", "down", "back", "B")],
    ["E₂ = E₁ + (how fast the flux grows)/h", "Bring h E₂ to the right and the rate to the left. Then divide by h.", point("E₁", "E₂")],
  ], "In words: a growing flux adds to the field at r, compared with the center."),
  read("With the field or against it?",
    "And a shrinking flux takes away from it. Which of the two is it at the moment when the field in the center is strongest?",
    "Follow the swing. While E climbs, B circles one way around, the way we count as plus. While E falls, B circles the other way. At its very top E has just stopped climbing and begins to fall. So there B, and its flux with it, passes through zero, on the way from plus to minus. The flux is shrinking, and just then it shrinks fastest. In the sketch this is the dotted line.",
    { kind: "curves", x: [0, 6.6], y: [-1.15, 1.25], names: ["time", ""], curves: [{ of: "cos(x - 2)", label: "E", name: "E" }, { of: "-sin(x - 2)", label: "flux of B", name: "flux" }], also: [{ line: [[2, -1.1], [2, 1.2]], dash: true, tone: "ink", name: "top" }, { dot: [2, 1], tone: "orange", name: "top" }, { dot: [2, 0], tone: "blue", name: "top" }],
      alt: "Two curves over time. The field E climbs to its top and falls. The flux of B is above zero while E climbs and below zero while E falls. A dotted line marks the moment when E is at its top: there the flux passes through zero, on its steepest way down." },
    "So when the field in the center is at its strongest, something is taken away at r. The field out there is weaker. Now let us see by how much."),
  work("How much flux, and how fast?", ["The loop is h high and r wide, so its area is h r. B goes through it, from zero at the center to ω r E₀/(2c²) at the outer side."], [
    ["Average of B in the loop: ω r E₀/(4c²)", "B grows evenly from 0 to ω r E₀/(2c²), so its average is half of that."],
    ["The flux swings up to h ω r² E₀/(4c²)", "The average field, times the area h r."],
    ["How fast it changes: up to h ω² r² E₀/(4c²)", "A swing at the rhythm ω changes at most at ω times its size. So this brings one more ω."],
    ["Divide by h: ω² r² E₀/(4c²)", "The walk around the loop gave us this rate divided by h. And h drops out. Remember that, it will be important.", "The loop with twice the height has twice the flux. What does that do to the field we are after?"],
    ["The sign: minus", "We have just seen it in the swing, and the letters say the same. The flux goes with how fast E changes. So we have taken a rate of change twice, and that turns cos ωt into −ω² cos ωt. When E is up, what is added points down. It works against the field we began with."],
    ["−ω² r²/(4c²)", "Divide by E₀. At r the field is changed by this share of the field at the center."],
  ], "The field is weaker away from the center."),
  read("How much weaker?",
    "Take plates with a radius of 10 cm, and look at the edge, r = 0.1 m. Work out ω r/c, square it and divide by 4.",
    "At 50 Hz, ω is 314 and ω r/c is 314 × 0.1/(3 × 10⁸), about one ten-millionth. The change at the edge is a few parts in 10¹⁵, far too small to notice.",
    "At 100 MHz, the middle of FM radio, ω is two million times as large, and so is ω r/c. Now it is 0.21, and 0.21² / 4 = 0.011. The change is about 1%.",
    "And at 1 GHz (a thousand million swings a second) ω r/c is 2.1, and 2.1² / 4 = 1.1. The change is larger than the field we started with! So one correction cannot be the whole story."),
  ask("At 100 MHz the field at the edge of these plates is about 1% weaker than in the center. About how much weaker is it at 200 MHz?", 1, [
    ["2%", "Twice the frequency does make the magnetic field twice as strong. But that field also changes twice as fast, so the electric field it makes gains another factor of two."],
    ["4%", "Right. One factor of two comes from E making B, and another from B making E. That is why the share goes as ω²."],
    ["1%, since the plates are the same", "The size of the plates alone does not decide it. What counts is ω r/c, which compares the plates with the length of the wave."],
  ]),
  read("Again and again",
    "What did we forget? Our B was not quite right, because we worked it out from an even E. But E is not even, as we now know. So correct B. That changes E again, and so on. Each round is smaller than the one before, once you have made enough of them.",
    "Write x for ω r/c, a plain number. It has a meaning. A radio wave with this rhythm has the length λ = 2π c/ω, so x is 2π r/λ. That is the way around our circle, counted in wavelengths. Small x means plates much smaller than a wave, and then the first field is nearly right.",
    "The first correction was −x²/4. The rounds build up a sum:",
    "E = E₀ (1 − x²/4 + x⁴/64 − x⁶/2304 + …)",
    "Do you see the rule? The bottoms are 2², then 2² × 4², then 2² × 4² × 6². That is 4, then 4 × 16 = 64, then 64 × 36 = 2304."),
  read("Where the rule comes from",
    "Each round adds up twice, going outward from the center: once over rings, to get B from E, and once along the plate, to get E from B.",
    "Adding up means: take a value at each small step on the way out, times the length of the step, and collect it all. In the sketch each step is one narrow strip. If the value is r itself, the strips fill a triangle that is r wide and r high, and its area is r²/2. Adding up r³ gives r⁴/4, and adding up r⁵ gives r⁶/6. The power goes up by one, and you divide by the new power.",
    { kind: "curves", x: [0, 5], y: [0, 5], names: ["way out", "value"], curves: [{ of: "x", name: "line" }], area: { from: 0, to: 4, strips: 10, strip: 6 }, marks: [{ x: 4, drop: ["r", "r"], name: "end" }], also: [{ text: "area r²/2", at: [1.5, 3.4], tone: "blue", name: "area" }], alt: "A line that rises evenly from zero: the value is as large as the way out. Under it narrow upright strips stand side by side, one for each small step, and one of them stands out. Up to r they fill a triangle that is r wide and r high. Its area is r²/2." },
    "Between the two sums of a round we divide by the way around the circle, and that takes one r away again. So both sums of the first round end with r², and we divide by 2 twice. Those of the second round end with r⁴: by 4 twice. Those of the third end with r⁶: by 6 twice. And each round brings in −ω²/c² once more, for it takes two rates of change. So the signs take turns.",
    "This sum is called the Bessel function J₀(x). The name sounds grand, but it is a wavy curve like a cosine, with its values in tables. It belongs to round things, as sines belong to straight ones. A round drum skin has the same curve."),
  work("Going deeper: the second round", ["The first round gave the extra field −ω² r²/(4c²) times the field at the center. This extra field swings too, so it makes a B of its own, and that B makes one more bit of E. We follow only the powers of r, first through the first round once more, then through the second.",
    { kind: "free", shows: "A ring and a way out", alt: "A round plate from above. One thin ring in it is colored. It has the radius r and the width dr, and once around it is 2π r long. An arrow leads from the middle straight out.", rough: "The ring is drawn much too wide.", parts: [
      { circle: [0, 0], r: 2.8, fill: true, tone: "quiet", weight: "thin", name: "disc" }, { circle: [0, 0], r: 2, fill: true, tone: "gold", weight: "thin", name: "ring" }, { circle: [0, 0], r: 1.65, fill: true, tone: "quiet", weight: "thin", name: "ring" },
      { arrow: [[0, 0], [1.65, 0]], tone: "purple", label: "r", side: "above", name: "plate" }, { dot: [0, 0] },
      { arc: [0, 0], r: 1.825, from: 12, to: 345, tip: true, tone: "gold", name: "ring" }, { text: "2π r long", at: [0, -0.95], tone: "gold", name: "ring" }, { span: [[1.65, 0], [2, 0]], away: -10, label: "dr", side: "right", name: "ring" },
    ] }], [
    ["The first round, over the rings: r²/2, so B goes as r/2", "Cut the circle into thin rings. A ring has the area 2π r dr, its length times its width. So for an even field we add up r, and that gives 2π × r²/2. Then divide by the way around, 2π r.", point("ring")],
    ["Along the plate: r²/4", "Add up r/2 on the way out. There is the 4 of the first correction: it is 2 × 2.", point("plate")],
    ["The extra field, over the rings: r⁴/4, so B goes as r³/4", "The extra field goes as r², and the ring brings one more r. So now we add up r³. (Why does that give r⁴/4? Because the slope of r⁴ is 4 r³, so a quarter of r⁴ grows by just r³ dr at each step.)", point("ring")],
    ["Along the plate: r⁴/16", "Adding up r³/4 gives r⁴/(4 × 4).", "Now add up B along the plate. What do you get?", point("plate")],
    ["Once more −ω²/c²", "Making B took a rate of change and 1/c². Making E from it took another rate of change. Two rates of change turn a swing into −ω² times itself."],
    ["ω⁴ r⁴/(4 × 16 c⁴) = x⁴/64", "The first round brought −ω²/(4c²), the second −ω²/(16c²). Minus times minus is plus, and 4 × 16 = 64."],
  ], "The third round begins with r⁴, adds up r⁵, and divides by 6 twice."),
  number("At some frequency the edge of the plates has x = ω r/c = 0.4. By what percent is the field weaker there than in the center? The first correction is enough.", 4, "%", "x²/4.", "0.16 ÷ 4 = 0.04, or 4%. The next correction, x⁴/64, is only 0.0004. For plates 10 cm in radius this happens near 190 MHz."),
  graph("Round after round", "Add corrections one by one. Then raise the frequency.", "canfield", "Each new round follows the true curve a bit farther out, and then flies off. The true curve does not. It falls to zero, turns negative and wiggles on. At 1 GHz it is zero at 11.5 cm. There, at the zero, something wonderful can be done."),
  work("Going deeper: find the zero yourself", ["The curve falls to zero at x = 2.405. That number stands in the tables, but you can test it with the sum alone."], [
    ["x² = 5.784, and a quarter of it is 1.446", "The first correction. From 1 it leaves −0.446. Far too much is taken away."],
    ["x⁴/64 = 0.523", "x⁴ is 5.784 squared, or 33.45. Now we stand at 0.077."],
    ["x⁶/2304 = 0.084", "This one is taken away again: −0.007."],
    ["x⁸/147,456 = 0.0076", "The next bottom is 2304 × 8². We are at 0.0003.", "By which number is the next bottom larger than 2304? Follow the rule."],
    ["The next term is 0.0004", "It is taken away, and −0.0001 is left. All that follows is smaller still."],
  ], "The sum closes in on zero."),
  read("A can",
    "At a certain distance from the center the electric field is always zero, at every moment. The curve gives x = 2.405. (At 1 GHz that is 11.5 cm.) So put a metal wall just there, all around, from the lower plate to the upper. (It is blue in the sketch.) It changes nothing.",
    { kind: "free", shows: "The plates, cut through the middle", alt: "The two plates, cut through the middle and seen from the side. The arrows of the field are longest at the center and get shorter outward. At 11.5 cm from the center there is no field, and there stands a wall on both sides, from plate to plate. Farther out the arrows are gray and point the other way.", parts: [
      ...[1.35, -1.35].map((y): Part => ({ line: [[-3.9, y], [3.9, y]], dash: true, tone: "quiet", name: "outside" })), { line: [[-2.405, -1.35], [2.405, -1.35], [2.405, 1.35], [-2.405, 1.35]], closed: true, fill: true, tone: "gold", weight: "none", name: "can" },
      ...[1.35, -1.35].map((y): Part => ({ line: [[-2.405, y], [2.405, y]], weight: "thick", name: "plates" })), ...[-2.405, 2.405].map((x): Part => ({ line: [[x, -1.35], [x, 1.35]], tone: "blue", weight: "thick", name: "wall" })),
      ...upright([-1.8, -1.2, -0.6, 0, 0.6, 1.2, 1.8], (x) => bessel(0, Math.abs(x)), 2.2, "E"), ...upright([-3.7, -3.1, 3.1, 3.7], (x) => bessel(0, Math.abs(x)), 2.2, "outside", "quiet"),
      { span: [[0, -1.35], [2.405, -1.35]], away: -20, label: "11.5 cm", name: "a" }, { text: "wall", at: [-2.405, 1.75], tone: "blue", name: "wall" }, { text: "center", at: [0, 1.75], name: "center" },
    ] },
    "Why not? Metal insists on one thing only: there must be no electric field along it. If there were one, currents would run and change everything. But along this wall there is no field, wall or no wall. So it has nothing to object to.",
    "Now everything outside the wall can be thrown away, since no field gets through the metal from there. And the wires that fed the capacitor? Take them off. Inside, E keeps making B and B keeps making E, and they need no help. You have a closed can with fields swinging inside it, and nothing else. The capacitor has turned into a cavity."),
  work("The note of the can", ["The can does not swing at just any rhythm. The zero must sit on the wall. Let a be the radius of the can."], [
    ["ω a/c = 2.405", "At the wall r is a, and there x has to be 2.405."],
    ["ω = 2.405 c/a", "Multiply by c and divide by a. A larger can has a slower swing."],
    ["f = 2.405 × 30/(6.283 × a) = 11.5/a", "The frequency is ω divided by 2π. With c in centimeters for each billionth of a second and a in centimeters, f comes out in billions a second, and that is GHz.", "Light goes 30 cm in a billionth of a second, so let us take 30 for c. What do you get for 2.405 × 30 ÷ 6.283?"],
    ["The height is not there", "When we worked out the first correction, we divided by h and it dropped out. So it went in every round."],
  ], "In handy units, the frequency in GHz is 11.5 divided by the radius in centimeters. The height of the can does not appear at all. (The curve has more zeros farther out. We come back to them.)"),
  ask("Why can you put a metal wall where the electric field is zero, without changing anything?", 0, [
    ["A metal wall only asks that the field along it be zero, and it already is", "Right. The wall also has a magnetic field on its inside, and currents in its skin take care of that."],
    ["Metal does not affect fields", "It affects them a great deal, everywhere else."],
    ["The wall is too thin to matter", "Thickness has nothing to do with it."],
  ]),
  number("A can has a radius of 5 cm. What is the frequency of its lowest upright swing, in GHz?", 2.3, "GHz", "11.5 divided by the radius in centimeters.", "11.5 ÷ 5 = 2.3 GHz, close to what a microwave oven uses."),
  graph("Who has the energy?", "The electric field in the can swings as cos ωt and the magnetic one as sin ωt. Energy goes as the square of a field. Follow one full swing in the can. Move the time slowly from 0 to 0.25.", "canswing", "At the start all the energy is in the electric field, strongest in the middle. A quarter of a cycle later the electric field is gone everywhere, and all the energy is in the magnetic field, which is strongest between the middle and the wall. Then back again, with the signs turned around."),
  read("It is still a circuit",
    "What do the electric charges do? The lid is plus and the floor minus. They want to come together, so a current runs from the lid down the side wall to the floor.",
    { kind: "free", shows: "The can as a circuit", alt: "The can, cut through the middle. The lid has plus charges and the floor minus charges. Arrows show the current: outward along the lid, down the side walls, and inward along the floor. The magnetic field circles around the middle, so it goes away from you on the right and comes toward you on the left.", parts: [
      { line: [[-3, -1.7], [3, -1.7], [3, 1.7], [-3, 1.7]], closed: true, weight: "thick", name: "walls" },
      ...[-2.1, -0.7, 0.7, 2.1].flatMap((x): Part[] => [{ dot: [x, 1.7], sign: "+", name: "lid" }, { dot: [x, -1.7], sign: "−", name: "floor" }]),
      ...[1, -1].flatMap((s): Part[] => [{ arrow: [[0.3 * s, 1.27], [2.3 * s, 1.27]], tone: "gold", name: "current" }, { arrow: [[2.62 * s, 1], [2.62 * s, -1]], tone: "gold", name: "current" }, { arrow: [[2.3 * s, -1.27], [0.3 * s, -1.27]], tone: "gold", name: "current" }]),
      { text: "current", at: [0, 0.8], tone: "gold", name: "current" },
      ...[1, -1].flatMap((s) => [1.05, 1.95].map((x): Part => ({ dot: [x * s, 0], sign: s > 0 ? "into" : "out", tone: "blue", name: "B" }))), { text: "B", at: [1.5, -0.65], tone: "blue", name: "B" },
    ] },
    "The current makes the magnetic field. It circles around the middle. Dots come toward you, crosses go away. And like the current in a coil it does not stop when the charges are even. For then the magnetic field is at its strongest, and as soon as it begins to die, it drives the current on. It runs on, until the floor is plus and the lid is minus.",
    "So this is the old circuit of a coil and a capacitor after all. The lid and the floor are the capacitor, the wall is the coil. Only you can no longer say where one ends and the other begins."),
  ask("Make the can twice as tall and keep its radius. We saw that the note stays the same. How does the picture of a coil and a capacitor explain that?", 2, [
    ["The height changes neither the capacitance nor the inductance", "It changes both. Think of plates that move apart: they hold less charge for each volt."],
    ["Twice the capacitance and half the inductance, so L C stays the same", "The product would come out right, but both halves are upside down. Plates that are farther apart have less capacitance, not more."],
    ["Half the capacitance and twice the inductance, so L C stays the same", "Right. Lid and floor are twice as far apart, so the same charge makes twice the voltage. And the same current now fills twice the height with magnetic field, so there is twice the flux. The two changes cancel in ω = 1/√(L C)."],
  ]),
  read("From a coil to a can",
    "Here is another road to the same place. Start with a coil and a capacitor and make them ring faster. ω = 1/√(L C), so make both small. A capacitor with two small plates, and a coil with a single loop of wire. Now what?",
    "Put a second loop next to the first, joined to the same plates. Side by side, two coils have less inductance than one. For the same voltage drives a current in each of them, so it makes twice the change of current, and that is what half the inductance means. So it rings faster.",
    { kind: "pair", names: ["One loop", "Loops all around"], alt: "Two pictures. Left: a capacitor of two small round plates, and one loop of wire that leads from the upper plate out to the side, down, and back to the lower plate. Right: the same two plates with eight such loops that stand all around them, like the ribs of a pumpkin.",
      left: { kind: "free", shows: "Two small plates with one loop of wire", view: { turn: 0, lift: 20 }, parts: pumpkin([0]) },
      right: { kind: "free", shows: "The same plates with eight loops all around", view: { turn: 0, lift: 20 }, parts: pumpkin([22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5]) } },
    "Add a third, a fourth, loops all the way around, like the ribs of a pumpkin (on the right). At last the ribs touch and make a solid wall: a hollow doughnut of metal with a capacitor in its middle. And the fields that leaked from the wires are now shut in."),
  read("A gap for electrons",
    "You can keep the narrow gap in the middle. There the electric field is strongest, and a hole through the plates lets a beam of electrons fly across it.",
    "The field speeds them up or slows them down, or the beam gives its energy to the field. How can it do that? Let the electrons come in bunches, each at the moment when the field holds them back. In the sketch E points up just then, the way they fly. Their charge is minus, so E pushes them down. They leave the gap slower than they came, and what they have lost is now in the field. Radar tubes called klystrons work like this.",
    { kind: "free", shows: "Electrons in the gap", alt: "A hollow doughnut of metal, cut through the middle. In the center its upper and lower wall come close together and leave a narrow gap. A hole leads through both. Bunches of electrons fly up through the hole. One of them is just in the gap, and there the field E points up, the way they fly.", parts: [
      { line: [[-3, 1.2], [-0.95, 1.2], [-0.95, 0.5], [0.95, 0.5], [0.95, 1.2], [3, 1.2], [3, -1.2], [0.95, -1.2], [0.95, -0.5], [-0.95, -0.5], [-0.95, -1.2], [-3, -1.2]], closed: true, fill: true, tone: "gold", weight: "none", name: "hollow" },
      ...[1, -1].map((s): Part => ({ line: [[0.42 * s, 1.75], [0.42 * s, 0.5], [0.95 * s, 0.5], [0.95 * s, 1.2], [3 * s, 1.2], [3 * s, -1.2], [0.95 * s, -1.2], [0.95 * s, -0.5], [0.42 * s, -0.5], [0.42 * s, -1.75]], weight: "thick", name: "wall" })),
      ...[-0.7, 0.7].map((x): Part => ({ arrow: [[x, -0.42], [x, 0.42]], tone: "orange", label: x > 0 ? "E" : undefined, side: "right", name: "E" })),
      ...[-2.1, 0, 2.1].flatMap((y) => [[-0.15, -0.12], [0.15, -0.12], [0, 0.14]].map(([x, up]): Part => ({ dot: [x, y + up], sign: "−", size: 0.6, name: "bunches" }))),
      { arrow: [[0, -1.65], [0, -0.75]], tone: "blue", name: "way" }, { arrow: [[0, 0.75], [0, 1.5]], tone: "blue", name: "way" }, { text: "bunches", at: [1.25, -2.1], tone: "blue", name: "bunches" }, { text: "hollow", at: [2.15, 0], tone: "gold", name: "hollow" },
    ] },
    "And you can tune it. Bring the plates closer, and they hold more charge for each volt. So the capacitance grows, and with a larger C in ω = 1/√(L C) the note falls."),
  read("Ringing for a long time",
    "What makes it die away? In a closed can, only the walls. The currents flow in a very thin skin of the metal, about a thousandth of a millimeter deep in copper at these frequencies, and warm it a little.",
    "Why only in a skin? A changing magnetic field that enters the metal drives swirls of current there. By Lenz's rule they work against the change, so each layer weakens the field for the layers below it.",
    "The energy fills the whole can, while the loss is only in the skin. So the loss is small.",
    "How small? In the lesson on resonance we met Q, which says how pure a resonance is. It is also the number of radians a thing goes on ringing before its energy is down to 37 percent. A good circuit with a coil has a Q of a few hundred. For a clean copper can as high as its radius, at 2.3 GHz, it comes out near 18,000."),
  work("Going deeper: where the 18,000 comes from", ["Q compares the energy in a thing with what it loses in each radian of its swing. In the can the energy fills the space, and the loss sits in the skin. So compare the two volumes. Radius and height are both 5 cm, and at 2.3 GHz the skin of copper is 0.0014 mm deep."], [
    ["Volume of the can: 393 cm³", "π a² h, with 5 cm for both."],
    ["Inner surface: 314 cm²", "Lid and floor have 2π a², and the wall has 2π a h. For h = a that is 4π a²."],
    ["Volume of the skin: 314 × 0.00014 = 0.044 cm³", "The surface times the depth, now in centimeters."],
    ["393 / 0.044 ≈ 9,000", "The can holds about 9,000 times as much space as the skin."],
    ["Q ≈ 2 × 9,000 = 18,000", "The full calculation, which we leave out, adds up the heat of the currents all over the walls. For this can it gives twice the ratio of the two volumes."],
  ], "A lot of room for energy, and little room for loss."),
  work("How long is that?", ["Take the can with Q = 18,000 at 2.3 GHz. We want the number of full swings, and the time."], [
    ["18,000 / 6.283: about 3000 swings", "Q counts radians, and one full swing is 2π radians.", "Q counts radians. How many full swings are that?"],
    ["ω = 6.283 × 2.3 × 10⁹ = 1.45 × 10¹⁰ radians each second", "2π times the frequency."],
    ["Time: Q/ω = 18,000/(1.45 × 10¹⁰) = 1.2 × 10⁻⁶ seconds", "So many radians, divided by the radians of each second. That is a little more than a millionth of a second."],
  ], "That sounds short. But in this time the field has turned over and back 3000 times, and a good circuit with a coil manages some 50. Cavities of very cold superconductors, metals with almost no loss even at these frequencies, reach Q above ten thousand million."),
  read("In through a small hole",
    "How do you get energy in? Through a small hole in the wall, put a little loop of wire. The magnetic lines must pass through it, as on the left. Then the current in the loop and the field in the can feel each other, like the two coils of a transformer. The changing current in the loop makes a changing flux, and that drives the fields in the can.",
    { kind: "pair", names: ["lines pass through", "lines slide past"], alt: "Two pictures of a loop of wire among magnetic lines B that run to the right. Left: the loop stands across the lines, and they pass through it. Right: the loop lies flat among the lines. They slide along its plane, and none passes through.",
      left: { kind: "free", shows: "A loop that stands across the lines", view: { turn: 30, lift: 28 }, parts: loopIn(true) }, right: { kind: "free", shows: "A loop that lies flat among the lines", view: { turn: 30, lift: 28 }, parts: loopIn(false) } },
    "A short straight wire works too, if you poke it in where the electric field is strong, and along the field. Charges run up and down in it, and the field pushes only along itself."),
  ask("You want to start the upright swing in a can with a small loop of wire. Where do you put it?", 2, [
    ["In the very center, lying flat", "The magnetic field is zero in the center, and flat loops are not crossed by lines that lie flat themselves."],
    ["Near the wall, lying flat like a coin on the floor", "The place is fine, but the magnetic lines run in flat circles around the axis. They slide along the plane of the loop and not through it."],
    ["Near the wall, standing upright, so that the circles of magnetic field pass through it", "Right. Its flat side must face along the circles. Turn the loop by 90° and it catches nothing."],
  ]),
  work("How sharp is the note?", ["Now put a second loop on the other side of the can and lead it to a detector. There it works the other way around: the changing field of the can drives a voltage in the loop. So we can listen to the can while we drive it. Sweep the frequency: nothing, nothing, then a sharp peak, then nothing again. How sharp is it, and what happens if we miss it by one part in ten thousand?",
    { kind: "curves", x: [0, 10], y: [0, 1.12], names: ["frequency", "energy in the can"], curves: [{ of: "1 / (1 + (x - 5)^2)", name: "peak" }], ticks: { x: [[5, "2.3 GHz"]] }, marks: [{ x: 8.5, name: "off" }],
      also: [{ line: [[4, 0.5], [6, 0.5]], tone: "blue", weight: "thick", name: "width" }, { text: "0.13 MHz", at: [2.35, 0.5], tone: "blue", name: "width" }, { line: [[5, 0.28], [8.5, 0.28]], tone: "purple", weight: "thick", name: "miss" }, { text: "0.23 MHz", at: [8, 0.37], tone: "purple", name: "miss" }, { text: "1/13", at: [9.25, 0.17], name: "off" }, { line: [[8.5, 0.28], [8.5, 0]], dash: true, tone: "purple", name: "miss" }, { line: [[5, 0], [5, 1]], dash: true, tone: "quiet", name: "top" }],
      alt: "The energy in the can against the frequency: a peak at 2.3 GHz. At half its height it is 0.13 MHz wide. A place 0.23 MHz to the right of the top is marked, and there the curve is very low.", rough: "The peak is drawn much too wide for the 2.3 GHz beside it." }], [
    ["Width of the peak: 2.3 GHz ÷ 18,000, about 0.13 MHz", "The width of the peak is the frequency divided by Q, as for every resonance. That is the width at half its height, the blue line: at both its ends the can takes up half the energy.", point("+width", "peak")],
    ["One part in ten thousand: 0.23 MHz", "2.3 GHz is 2300 MHz. Divide by 10,000.", point("+miss")],
    ["0.23 / 0.065 = 3.5 half widths from the top", "The curve falls to half its height at half a width from the top. So half the width, 0.065 MHz, is the step to measure with.", "Half the width is 0.065 MHz. How many times does it go into 0.23 MHz?", point("width", "miss")],
    ["Energy there: about 1/(1 + 3.5²) = 1/13 of the peak", "In the lesson on resonance the energy went as 1 ÷ (distance² + (half width)²). Count the distance n in half widths, and compare with the top, and that is 1/(1 + n²). Check it: for n = 0 it is 1, and for n = 1 it is ½.", point("+off", "peak")],
  ], "Miss the note by one part in ten thousand, and the can takes up less than a tenth of the energy that it takes at the peak."),
  number("A cavity rings at 3 GHz with a Q of 15,000. After how many microseconds (millionths of a second) is its energy down to 37%?", 0.796, "µs", "The time is Q/ω, with ω = 2π f.", "15,000 ÷ (6.283 × 3 × 10⁹) = 8 × 10⁻⁷ s, or about 0.8 microseconds. That is some 2400 swings."),
  read("More than one note",
    "Go on raising the frequency past the first peak. After a while there is another peak, and another. The coil and capacitor picture did not promise that. But the wavy curve did.",
    "It crosses zero again at x = 5.520. Put the wall there instead, and the field is up in the middle and down in a ring around it, as on the right. For the same can this means a faster swing, ω = 5.520 c/a. The wave is shorter, so that more of the curve fits inside.",
    { kind: "pair", names: ["wall at 2.405", "wall at 5.520"], alt: "The same can twice, cut through the middle. Left, with the wall at the first zero: all arrows point up, longest in the middle. Right, with the wall at the second zero: a few arrows in the middle point up, and between them and the wall, all around, the arrows point down and are shorter.",
      left: { kind: "free", shows: "The can with the first zero at the wall", parts: [CAN(1.5, 2.5), ...upright([-1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2], (x) => bessel(0, (2.405 * Math.abs(x)) / 1.5), 2.1, "E")] },
      right: { kind: "free", shows: "The can with the second zero at the wall", parts: [CAN(1.5, 2.5), ...upright([-1.25, -1.05, -0.8, -0.3, 0, 0.3, 0.8, 1.05, 1.25], (x) => bessel(0, (5.52 * Math.abs(x)) / 1.5), 2.1, "E")] } }),
  number("The lowest upright mode of a flat can is at 2 GHz. At what frequency is the one with a ring of opposite field around the middle, in GHz?", 4.59, "GHz", "The zeros are at 2.405 and 5.520, and the can is the same.", "2 × 5.520 ÷ 2.405 = 4.59 GHz. It is not a whole multiple, just as with a drum."),
  read("Patterns that turn over",
    "And there are patterns that are not the same all around, or not the same from floor to lid. The sketch shows three cans, cut through the middle. The upright field can be up on one side and down on the other, as on the left. It can turn over between floor and lid, up in the lower half and down in the upper half, as in the middle. Or it can lie straight across the can, from wall to wall, and fade to zero at the floor and the lid, as on the right.",
    { kind: "free", shows: "Three cans, cut through the middle", alt: "Three cans, cut through the middle. In the left one the arrows of the field point up on the right side and down on the left side. In the middle one they come up out of the floor and down out of the lid, and bend outward to the side walls. In the right one they run straight across from wall to wall, longest at half the height, and there are none at the floor and the lid.", parts: [
      CAN(1, 2.2, -2.45), CAN(1, 2.2), CAN(1, 2.2, 2.45),
      ...upright([-0.8, -0.48, -0.18, 0.18, 0.48, 0.8], (x) => (x > 0 ? 1 : -1) * 1.72 * bessel(1, 3.832 * Math.abs(x)), 1.8, "first").map((part): Part => ("arrow" in part ? { ...part, arrow: (part.arrow as [number, number][]).map(([x, y]): [number, number] => [x - 2.45, y]) } : part)),
      ...[1, -1].flatMap((up) => [1, -1].flatMap((side) => [0.3, 0.62].map((from): Part => ({ arrow: outward(from).map(([x, y]): [number, number] => [x * side, y * up]), tone: "orange", weight: "thin", name: "second" })))), ...[1, -1].map((up): Part => ({ arrow: [[0, 1.1 * up], [0, 0.3 * up]], tone: "orange", weight: "thin", name: "second" })),
      ...[-0.75, -0.4, 0, 0.4, 0.75].map((y): Part => ({ arrow: [[2.45 - 0.85 * Math.cos((Math.PI * y) / 2.2), y], [2.45 + 0.85 * Math.cos((Math.PI * y) / 2.2), y]], tone: "orange", weight: "thin", name: "third" })),
    ] },
    "Each pattern that satisfies the walls, with no electric field along the metal, is a mode, with its own frequency. You know modes from strings and drums. All parts of the pattern swing at one rhythm, and it keeps its shape.",
    "Close to that frequency it behaves just like a circuit of one coil and one capacitor, with a Q of its own. For its energy goes to and fro between two forms, and a little is lost each time. So to the wires outside, a single can looks like a whole row of such circuits, and the row has no end."),
  graph("Which note is the lowest?", "Four modes of a can. Change the radius, and compare flat cans with tall ones.", "canmodes", "The two flat lines are fields that are the same from floor to lid, so the height does not matter to them. The other two must turn over or vanish at the ends, and in a flat can that costs a high frequency. In a can more than about twice as high as its radius, the field across has the lowest note of all."),
  read("Going deeper: three notes from one curve",
    "Where do the other lines in that graph come from? From the same wavy curve J₀. We need no new one.",
    "One flat line we know, the first zero at x = 2.405. Here we find the other flat line, for the field that is up on one side and down on the other. The field that lies straight across, and the height of the can, come in a second deeper part a little farther on.",
    "All we need is one idea: how to turn one field that is allowed into another. For that we must first know what “allowed” asks of a field."),
  read("Going deeper: the rule for one rhythm",
    "Fields in empty space obey the wave equation, ∂²E/∂t² = c² ∇²E. On the left is the rate of change of the rate of change. On the right is the slope of the slope, in all three directions together. We called the slope of the slope the bend.",
    "In a mode every place swings as cos ωt, and two rates of change make −ω² times itself of that. So the left side is −ω² E. Divide by c². For a swing at the rhythm ω the equation says: the bends of the field in all directions add up to −ω²/c² times the field.",
    "The round upright field J₀ obeys this, since we built it from the same laws. You can check it near the middle, where the first correction is enough. Go X to the right and Y forward. By Pythagoras r² is X² + Y², so the field is 1 − ω² (X² + Y²)/(4c²). The slope of X² is 2 X, and the slope of that is 2. So the bend along X is −ω²/(2c²), and along Y it is the same. Together they make −ω²/c², and the field there is 1. It fits."),
  work("Going deeper: the slope is a field too", ["Now look at the slope of this field from left to right. A slope is only the difference between two neighboring places, divided by the step. Take a rhythm for which the rule says: the bends add up to −4 times the field."], [
    ["Here the field is 5, so its bends add up to −20", "−4 × 5."],
    ["A step of 0.1 to the right it is 4.7, and the bends are −18.8", "−4 × 4.7. The rule holds at both places."],
    ["The difference of the fields: −0.3. The difference of the bends: +1.2", "Take the place on the right, less the place here."],
    ["1.2 = −4 × (−0.3)", "So the difference obeys the same rule as the field.", "Compare 1.2 with −0.3. What do you notice?"],
    ["Divide both by 0.1: slope −3, bends +12", "Dividing both sides by the same step changes nothing in the rule. And the bend of a slope is the slope of the bend, for it does not matter which difference you take first."],
  ], "If the field obeys the rule at both places, so does the difference. So the slope, taken at every point, is one more field that is allowed!"),
  read("Going deeper: up on one side, down on the other",
    "What does it look like? Draw J₀ as a landscape over the floor of the can. It is like a round hill. The ground falls straight outward from the top, and its steepness depends only on how far out you are.",
    "Now take a small step to the right. The sketch shows it from above, much too large. The circles are lines of equal height. If you stand to the right of the top, the step leads straight down the hill. If you stand in front of the top or behind it, the step leads along the side of the hill, and you stay level. In between, only a part of the step leads outward. This part is cos θ of it, where θ is the angle between “right” and the way from the middle to you.",
    { kind: "free", shows: "The hill from above", alt: "The hill from above, drawn as circles of equal height around the top. Three equal steps to the right are drawn. The one that starts to the right of the top leads straight outward. The one that starts in front of the top runs along a circle and stays level. The one in between starts at a place that lies 45 degrees up from the right, and a shorter arrow shows the part of it that leads straight away from the top.", parts: [
      ...[0.9, 1.7, 2.5].map((r): Part => ({ circle: [0, 0], r, tone: "quiet", weight: "thin", name: "hill" })), { dot: [0, 0], label: "top", side: "below", name: "top" },
      { line: [[0, 0], [1.2021, 1.2021]], dash: true, tone: "quiet", name: "way" }, { angle: [[1, 0], [0, 0], [1, 1]], label: "θ", name: "angle" }, { line: [[0, 0], [1.7, 0]], dash: true, tone: "quiet", name: "way" },
      { arrow: [[1.2021, 1.2021], [2.8021, 1.2021]], tone: "orange", label: "step", side: "below", name: "step" }, { arrow: [[1.2021, 1.2021], [2.0021, 2.0021]], tone: "blue", name: "part" }, { text: "cos θ of it", at: [2.75, 2.35], tone: "blue", name: "part" }, { line: [[2.0021, 2.0021], [2.8021, 1.2021]], dash: true, tone: "quiet", name: "part" },
      { arrow: [[1.7, 0], [3.3, 0]], tone: "orange", name: "right" }, { arrow: [[0, -1.7], [1.6, -1.7]], tone: "orange", name: "front" },
    ] },
    "So the slope to the right is the steepness of the hill times cos θ. On the right side cos θ is plus, on the left it is minus. So the new field is up on one side and down on the other.",
    "At the metal wall it must vanish all the way around, so there the steepness must be zero. That means that the wall stands where J₀ is level, at the first low point of the curve."),
  work("Going deeper: the first low point", ["Where is the curve level? Take the slope of each term of our sum. The slope of xⁿ is n times the next lower power. So x² gives 2 x, and x⁴ gives 4 x³."], [
    ["−x²/4 gives −x/2, and x⁴/64 gives x³/16", "2/4 is ½, and 4/64 is 1/16. The 1 in front is a fixed number and has no slope."],
    ["x⁶/2304 gives x⁵/384", "2304 / 6 = 384.", "Do this one yourself: divide 2304 by the power."],
    ["The next term, x⁸/147,456, gives x⁷/18432", "147,456 is 2304 × 8², and divided by 8 it is 18432."],
    ["slope of J₀ = −x/2 + x³/16 − x⁵/384 + x⁷/18432 − …", "All together, with the signs taking turns as before."],
    ["It gets back to zero at x = 3.832", "You can check it with a few more terms: −1.916 + 3.517 − 2.152 + 0.658 − 0.121 + 0.015 − 0.001 = 0.000."],
    ["ω = 3.832 c/a", "The wall is at x = ω a/c, so this is the note of the mode. And 3.832 / 2.405 = 1.59."],
  ], "So the note is 1.59 times the lowest upright one. That is the second flat line in the graph. It is also the second mode of a round drum."),
  read("A bead on a thread",
    "You find many peaks. How do you tell which one a peak belongs to? Lower a tiny metal bead into the can on a thread, and watch the note. Where the electric field is strong, the bead lowers the note. Where the magnetic field is strong, it raises it.",
    { kind: "free", shows: "Beads in the can", alt: "The can, cut through the middle, with the lowest upright pattern. The arrows of the electric field are long in the middle. The magnetic field circles around the middle and is strong near the walls. Two beads hang from the lid on threads: one in the middle, where the note gets lower, and one near the wall, where it gets higher.", parts: [
      CAN(2.4, 2.6), ...upright([-1.2, -0.8, -0.4, 0.4, 0.8, 1.2], bessel0, 2.1, "E"), { text: "E", at: [-1.62, -0.5], tone: "orange", name: "E" },
      ...[-0.75, 0, 0.75].flatMap((y): Part[] => [{ dot: [2, y], sign: "into", tone: "blue", name: "B" }, { dot: [-2, y], sign: "out", tone: "blue", name: "B" }]), { text: "B", at: [2.7, 0], tone: "blue", name: "B" },
      { line: [[0, 1.75], [0, 0]], tone: "purple", weight: "thin", name: "bead" }, { dot: [0, 0], tone: "purple", size: 1.9, name: "bead" }, { line: [[1.65, 1.75], [1.65, -0.35]], tone: "purple", weight: "thin", name: "bead" }, { dot: [1.65, -0.35], tone: "purple", size: 1.9, name: "bead" },
      { text: "lower note", at: [-0.35, 2], tone: "purple", name: "bead" }, { text: "higher note", at: [2.15, 2], tone: "purple", name: "bead" },
    ] },
    "Think of the coil and capacitor. Metal in the electric field is like moving the plates closer: more capacitance, lower note. Metal in the magnetic field pushes the lines aside and leaves them less room, for the currents in its skin keep the changing field out: less inductance, higher note. So you can map the field without ever seeing it. A dent in the wall works in the same way.",
    "A bit of thin wire tells you the direction of the field as well. Held along the electric field, it lets a current run back and forth in it. That eats up energy, and the peak is spoiled. Held across the field, it hardly matters, for the charges can move only across the thin wire, and there is nowhere to go."),
  read("Going deeper: a field that lies flat",
    "The last deeper part gave us the field that is up on one side and down on the other, and the rule that the slope of an allowed field is allowed too. Now the field that lies straight across. It has no upright part, so at each point of the floor plan it is an arrow lying flat. Such a field must obey two things: the wave equation, and no field line may begin or end in empty space.",
    "Draw it with a number W at each point, much as in “Tricks for finding fields”. Think of W as the height of a landscape. At each point take the slope of W, the arrow that points straight uphill, and turn it by a quarter circle. Let this turned arrow be E.",
    "What have we won? A quarter turn from uphill is level. So E runs along the lines of equal W, the contour lines of the map. The sketch shows one such map from above. The blue arrow points uphill, and the orange lines are contour lines. A contour line never stops in the middle of nowhere: it closes on itself or runs to the edge. So no field line has a loose end.",
    { kind: "free", shows: "A map with contour lines in a can", alt: "The can from above, with the contour lines of a landscape that is high on the right side and low on the left side. The lines run from one side of the round wall to the other, straight in the middle and bent outward at the sides, and each meets the wall at a right angle. In the middle a blue arrow points uphill, to the right. Turned by a quarter circle it is E, which points along the contour line.", parts: [
      { circle: [0, 0], r: 2.4, weight: "thick", name: "wall" },
      ...[-0.47, -0.34, -0.19, 0, 0.19, 0.34, 0.47].map((height): Part => ({ line: contour(height), tone: "orange", weight: "thin", name: "lines" })),
      { text: "high", at: [2.95, 0], tone: "blue", name: "high" }, { text: "low", at: [-2.9, 0], tone: "blue", name: "low" }, { text: "wall", at: [2.25, 1.9], name: "wall" },
      { arrow: [[0, 0], [1.05, 0]], tone: "blue", name: "uphill" }, { arrow: [[0, 0], [0, 1.05]], tone: "orange", weight: "thick", name: "E" }, { text: "E", at: [-0.29, 0.55], tone: "orange", name: "E" }, { angle: [[1, 0], [0, 0], [0, 1]], name: "turn" },
    ] },
    "And the parts of E are slopes of W. So if W obeys the wave equation, so does E. Both demands are met, whatever allowed W we take."),
  work("Going deeper: what the wall asks for", ["For W take the pattern we found before, the steepness of J₀ times cos θ. It is up on one side and down on the other, so the contour lines in the middle run straight across the can, between the hill and the hollow. That is the last sketch, and the field we want. Now fit it to the wall.",
    { kind: "curves", x: [0, 4.4], y: [-0.5, 1.12], names: ["x", ""], curves: [{ of: "1 - x^2/4 + x^4/64 - x^6/2304 + x^8/147456 - x^10/14745600 + x^12/2123366400", label: "J₀", name: "J₀", tone: "blue" }, { of: "x/2 - x^3/16 + x^5/384 - x^7/18432 + x^9/1474560 - x^11/176947200 + x^13/29727129600", name: "steepness", tone: "orange" }],
      marks: [{ x: 1.841, on: 1, name: "steepest" }, { x: 2.405, on: 0, name: "zero" }, { x: 3.832, on: 1, name: "low" }], also: [{ line: [[1.841, 0], [1.841, 0.582]], dash: true, tone: "orange", name: "steepest" }, { text: "1.841", at: [1.841, 0.76], tone: "orange", name: "steepest" }, { text: "2.405", at: [2.78, 0.13], tone: "blue", name: "zero" }, { text: "3.832", at: [4.08, 0.14], tone: "orange", name: "low" }, { text: "steepness", at: [3.1, 0.62], tone: "orange", name: "steepness" }],
      alt: "Two curves against x. J₀ starts at 1, falls, passes through zero at 2.405 and goes on down to a low point at 3.832. Its steepness starts at zero, climbs to its largest value at 1.841, where it is level, and falls back to zero at 3.832." }], [
    ["E may stand upright on metal, but it may not run along it", "The charges in the wall can end a field line that comes straight at them. A field along the wall would make them run."],
    ["The part of E along the wall is the slope of W outward", "E is the slope of W turned by a quarter circle. So what points outward in the slope points along the wall in E."],
    ["So this time W need not be zero at the wall, only level", "Going straight outward, W must neither rise nor fall when you reach the wall.", "What must W do at the wall, if its slope outward has to be zero?"],
    ["W goes like the steepness of J₀, and the steepness is level where it is greatest", "At its largest value it has stopped growing and has not begun to fall. That is at the steepest place of the curve.", point("steepness")],
    ["Steepness at x = 1.8: 0.5815. At 1.841: 0.5819. At 1.9: 0.5812", "These come from the sum for the slope, taken without its minus sign. The largest is at x = 1.841.", point("steepness", "+steepest")],
  ], "So the three modes sit at three places of one curve: its steepest place, 1.841, its first zero, 2.405, and its first low point, 3.832."),
  read("Going deeper: and the height",
    "Last, the height h. The field across runs along the floor and along the lid, so it must be zero on both. So half a wave fits between them. If z is the height above the floor, the field goes as sin(π z/h): at the floor the angle is 0, at the lid it is π, and both sines are zero.",
    "How does it bend? The slope of sin K z is K cos K z, and the slope of that is −K² sin K z. Here K is π/h. So the bend is −π²/h² times the field.",
    "The bends in the two flat directions bring −x²/a². For in a field that does not change with height, these two alone must make −ω²/c², and there ω/c was x/a. The flat pattern is the same now, so its bends are too. All three together must make −ω²/c². Turn all the signs around:",
    "ω²/c² = x²/a² + π²/h²",
    "An upright field that turns over between floor and lid follows the same rule, with x = 2.405. For an upright field that is the same from floor to lid, the second term is missing."),
  work("Going deeper: in handy units", ["We want the frequency f in GHz, with lengths in centimeters. (Here c is 30, to be exact 29.98.) And we want to know when the field across has the lowest note of all."], [
    ["f² = (c x/(2π a))² + (c/(2h))²", "Since f is ω/(2π), multiply the rule by c² and divide it by (2π)². In the second term the π cancels."],
    ["f² = (8.78/a)² + (15/h)²", "For the field across, the first number is c x/(2π) = 29.98 × 1.841/6.283 = 8.78. The second is c/2, or 15."],
    ["The lowest upright one: f² = (11.47/a)²", "29.98 × 2.405/6.283 = 11.47. The second term is missing."],
    ["The field across is lower if (8.78/a)² + (15/h)² is less than (11.47/a)²", "Compare the two lines.", "When is the field across the lower of the two? Write it with these numbers."],
    ["(15/h)² is less than 54.5/a²", "Bring the first term to the other side: 11.47² − 8.78² = 131.6 − 77.1 = 54.5."],
    ["h is larger than 2.03 a", "h²/a² must be more than 225/54.5 = 4.13, and the root of that is 2.03."],
  ], "That is where the lines cross in the graph."),
  number("For those who went deeper: a can has a radius of 4 cm and a height of 10 cm. What is the frequency of the field that lies straight across, in GHz?", 2.66, "GHz", "f² = (8.78/a)² + (15/h)², with a and h in centimeters.", "8.78 ÷ 4 = 2.195 and 15 ÷ 10 = 1.5. So f = √(4.82 + 2.25) = 2.66 GHz. The lowest upright field in this can is at 11.47 ÷ 4 = 2.87 GHz, so here the field across is the lowest of all."),
  lab("The same idea on a string", "The waves in a can have to fit it, like the waves on a string. Try several loops.", "waves", { harmonic: 2 }, ["harmonic", "length"], "Here too every pattern has its own frequency. A bigger can has lower ones, just as a longer string does."),
  ask("You build a copy of a can, twice as large in every direction. What happens to its notes?", 1, [
    ["They stay the same, because the shape is the same", "The shape fixes the ratios between the notes. The size fixes how long the waves must be to fit."],
    ["All of them are at half the frequency", "Right. Every pattern is twice as large, so every wave is twice as long, and light still has the same speed."],
    ["Only the lowest one changes", "Every pattern fills the can, so all of them are stretched alike."],
  ]),
  read("Cavities at work",
    "In particle accelerators, rows of cavities push the particles along, each kick timed to their passing. The particle must be in the gap while the field points forward, and out of it before the field turns.",
    "In radar and in microwave ovens there is a tube called a magnetron. It has a ring of small cavities cut into one block of copper, each open toward the middle. Electrons from the hot rod in the center whirl past and make them ring, much as you blow across a bottle.",
    { kind: "free", shows: "A magnetron from its end", alt: "A round block of copper, seen from its end. In its middle is a wide round hole, and around it eight small round cavities are cut into the copper. Each is open to the hole through a narrow slot. In the center stands a rod, and electrons whirl around it, past the slots.", parts: [
      { circle: [0, 0], r: 3, fill: true, tone: "gold", name: "copper" }, { text: "copper", at: [3.75, 1.9], tone: "gold", name: "copper" },
      ...[0, 45, 90, 135, 180, 225, 270, 315].flatMap((d): Part[] => [{ line: ([[1.1, -0.13], [1.9, -0.13], [1.9, 0.13], [1.1, 0.13]] as const).map(([r, side]) => onRing(r, d, side)), closed: true, fill: true, tone: "blue", weight: "none", name: "cavities" }, { circle: onRing(2.2, d), r: 0.43, fill: true, tone: "blue", weight: "none", name: "cavities" }]),
      { circle: [0, 0], r: 1.35, fill: true, tone: "blue", weight: "none", name: "hole" }, { line: [[2.5, 0], [3.25, 0]], tone: "blue", weight: "thin", name: "cavities" }, { text: "cavity", at: [3.95, 0], tone: "blue", name: "cavities" },
      { arc: [0, 0], r: 0.95, from: 20, to: 170, tip: true, tone: "purple", name: "electrons" }, { arc: [0, 0], r: 0.95, from: 200, to: 350, tip: true, tone: "purple", name: "electrons" }, ...[10, 190].map((d): Part => ({ dot: onRing(0.95, d), sign: "−", size: 0.8, name: "electrons" })), { dot: [0, 0], tone: "ink", size: 2.4, name: "middle" },
    ] },
    "The oven itself is a cavity too, a large box. A box of 33 by 32 by 21 cm has 14 patterns between 2.4 and 2.5 GHz alone, if you count them for an empty box. Each has places where the field never swings. Food changes the picture, but cold spots remain."),
  work("Going deeper: count the patterns in an oven", ["A box with straight walls is easier than a can: the waves along each side must fit it, as on a drum with corners. Now there is a third side, so there are three whole numbers, m, n and p. The sides are 33, 32 and 21 cm."], [
    ["f = (c/2) √((m/33)² + (n/32)² + (p/21)²)", "The rule of the drum, with a third square under the root. With c/2 = 15 and lengths in centimeters it gives GHz."],
    ["m = 5, n = 1, p = 1: 15 × √(0.0230 + 0.0010 + 0.0023) = 2.43 GHz", "Five half waves fit along the first side, and one along each of the others.", "Work out the three squares. Does this pattern fall between 2.4 and 2.5 GHz?"],
    ["Eight such triples lie between 2.4 and 2.5 GHz", "Try all small whole numbers, a dull job for a computer. One of the three may be zero, but not two of them."],
    ["Six of them count twice: 6 × 2 + 2 = 14 patterns", "With none of the numbers zero, the field can lie in two different ways, like the two polarizations of light."],
  ], "The tube of the oven sends close to 2.45 GHz, so it can wake several of them."),
  read("The box that began quantum mechanics",
    "The laser has a cavity made of two mirrors, usually many thousands of waves apart. Light runs to and fro between them, and only waves that fit are built up.",
    "And a hot, empty box is one as well. How much light does such a box hold? You have to count exactly these patterns and give each its share of heat. In the old physics every pattern gets the same share, k T, whatever its frequency.",
    "But count on upward, and there are always more. Shorter waves fit into the box in more and more ways, without any limit. With the old physics the sum has no end, which is nonsense: every warm oven would hold endless energy. Quantum mechanics began with the puzzle of this box."),
  ask("Why do microwave ovens have a turning plate?", 1, [
    ["The waves come from one side only, so each side of the food must face them in turn", "They do enter at one place, but the metal walls throw them back and forth, so they fill the whole box."],
    ["Standing waves leave cold spots, so the food has to be moved through them", "Right. Stop the plate and lay in a chocolate bar: it melts in spots a few centimeters apart."],
    ["The plate stirs the waves until they are even", "The plate hardly touches the pattern. The pattern mostly stays, and the food moves through it. Some ovens do have a turning metal fan that stirs the waves."],
  ]),
  number("Melted spots in an oven are roughly half a wavelength apart. At 2.45 GHz the waves are 12.2 cm. How far apart are the spots?", 6.1, "cm", "Half.", "12.2 ÷ 2 = 6.1 cm. Measure it with chocolate, multiply twice the distance by the frequency, and you have a rough value for the speed of light."),
], [
  "At high frequency a real coil acts as a capacitor, and a capacitor has a magnetic field too.",
  "Between round plates, E and B keep correcting each other. The sum is a wavy curve, J₀(ω r/c).",
  "Put a metal wall at its first zero and you have a cavity that rings at ω = 2.405 c/a, whatever its height.",
  "The energy goes back and forth between electric and magnetic field, as in a coil and a capacitor.",
  "Losses are only in the skin of the walls, so Q can be above ten thousand.",
  "A cavity has many modes, each with its own pattern and note. Twice the size means half the frequency.",
  "Accelerators, radar tubes, ovens and lasers all use cavities.",
  "A cavity is a string or a drum for light: only waves that fit can ring. Open its ends and the waves run through. That is a waveguide, the next lesson.",
]);
