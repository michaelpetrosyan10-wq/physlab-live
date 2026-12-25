import type { Part } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

/** For the sketches: places on a circle, on a round rod in space, and on a ruler that is pushed at its ends. */
type Place = [number, number];
type Space = [number, number, number];
const RAD = Math.PI / 180;
const count = (n: number) => Array.from({ length: n + 1 }, (_, i) => i / n);
const bow = (r: number, from: number, to: number): Place[] => count(16).map((t): Place => [r * Math.cos((from + (to - from) * t) * RAD), r * Math.sin((from + (to - from) * t) * RAD)]);
const onRod = (x: number, degrees: number): Space => [x, Math.cos(degrees * RAD), Math.sin(degrees * RAD)];
/** The top of a strip that is bent down at its ends: across it, the edges curl up half as strongly. */
const onSaddle = (x: number, y: number): Space => [x, y, 0.18 * y * y - 0.36 * x * x];
/** The faces of a box that one can see, and its lower edges. */
const faces = ([x0, y0, z0]: Space, [x1, y1, z1]: Space): Part[] => [
  { line: [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], closed: true, fill: true, tone: "gold", weight: "thin" },
  { line: [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], closed: true, fill: true, tone: "gold", weight: "thin" },
  { line: [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], closed: true, fill: true, tone: "gold", weight: "thin" },
];
/** A ruler of length 1 whose angle follows the pendulum equation. It starts with this angle, in degrees, and is walked along to the other hand. */
const RULER = ((start: number) => {
  const walk = (push: number) => {
    let [angle, turning, x, y] = [start * RAD, 0, 0, 0];
    return [[0, 0, angle], ...Array.from({ length: 1000 }, () => {
      turning -= push * Math.sin(angle) * 0.001;
      angle += turning * 0.001;
      x += Math.cos(angle) * 0.001;
      y += Math.sin(angle) * 0.001;
      return [x, y, angle];
    })];
  };
  // The push that brings the other end back to the line between the hands.
  let [low, high] = [Math.PI ** 2 * 0.8, Math.PI ** 2 * 3];
  for (let i = 0; i < 40; i++) {
    const push = (low + high) / 2;
    if (walk(push)[1000][1] > 0) low = push;
    else high = push;
  }
  return walk(low);
})(62);

export const LESSON = lesson("elasticity", "Stretch and bend", "Why is a thick shelf so much stiffer than a thin one?", "Learn elasticity: how two numbers describe stretching, squeezing, shearing and twisting, how sound runs through a rod, why beams have the shape of an I, and why columns suddenly buckle.", 118, [
  read("Everything gives a little",
    "Stand on a steel bridge and it sags. Take your weight off and it comes back. It happens even when a fly lands on it, though you would need a very fine instrument to see it. A body that comes back like this is called elastic.",
    "For small loads the stretch is proportional to the force: pull twice as hard, and it stretches twice as much. This is Hooke's law, from about 1660.",
    "But a long wire stretches more than a short one, and a thick one less than a thin one. Can we get rid of the size and keep only the material?"),
  read("Get rid of the size",
    "Hang two equal rods end to end and pull, as on the left. Each feels the whole force F, since the upper one has to hold whatever pulls on the lower one. Say that each gets 1 mm longer: the orange pieces. Then together they get 2 mm longer. Twice the length, twice the stretch. So only the stretch divided by the length counts, ΔL/L. This is called the strain.",
    {
      kind: "pair", names: ["End to end", "Side by side"], rough: "The stretch is drawn much too large.",
      left: { kind: "free", shows: "Two equal rods hang end to end from a ceiling, and a force F pulls down on the lower one. Each has got 1 mm longer, so the lower end has moved by 2 mm", parts: [
        { ground: [[0.9, 0], [-0.9, 0]] },
        ...[0, -2.3].flatMap((top): Part[] => [
          { line: [[-0.35, top], [0.35, top], [0.35, top - 2], [-0.35, top - 2]], closed: true, fill: true, tone: "gold", weight: "thin" },
          { line: [[-0.35, top - 2], [0.35, top - 2], [0.35, top - 2.3], [-0.35, top - 2.3]], closed: true, fill: true, tone: "orange", weight: "thin" },
          { span: [[0.35, top - 2], [0.35, top - 2.3]], away: 12, label: "1 mm", side: "right", tone: "orange" },
        ]),
        { line: [[-1.1, -4], [0.35, -4]], dash: true, tone: "quiet" }, { span: [[-0.35, -4], [-0.35, -4.6]], away: -16, label: "2 mm", side: "left" },
        { arrow: [[0, -4.6], [0, -5.4]], label: "F", side: "right", tone: "blue" },
      ] },
      right: { kind: "free", shows: "Two equal rods hang side by side from a ceiling. It takes the force 2 F to make each of them 1 mm longer", parts: [
        { ground: [[1.4, 0], [-1.4, 0]] },
        ...[-0.5, 0.5].flatMap((x): Part[] => [
          { line: [[x - 0.35, 0], [x + 0.35, 0], [x + 0.35, -2], [x - 0.35, -2]], closed: true, fill: true, tone: "gold", weight: "thin" },
          { line: [[x - 0.35, -2], [x + 0.35, -2], [x + 0.35, -2.3], [x - 0.35, -2.3]], closed: true, fill: true, tone: "orange", weight: "thin" },
        ]),
        { span: [[0.85, -2], [0.85, -2.3]], away: 12, label: "1 mm", side: "right", tone: "orange" },
        { line: [[-0.95, -2.3], [0.95, -2.3]], weight: "thick" }, { arrow: [[0, -2.3], [0, -3.9]], label: "2 F", side: "right", tone: "blue" },
      ] },
    },
    "Now put two equal rods side by side, as on the right. They share the force, so for the same stretch you need twice as much. Twice the area, twice the force. So only force divided by area counts, F/A. This is the stress. The rule for the material alone is",
    "F/A = Y ΔL/L",
    "In words: stress equals a fixed number Y times strain. Y is called Young's modulus. Since ΔL/L has no unit, Y is measured in newtons per square meter, or pascals (Pa). Steel has 200 billion, or 200 GPa. Glass has 70, wood along the grain about 10, and soft rubber less than 0.01.",
    "What does 200 GPa feel like? To make a steel wire longer by one part in a thousand, you need a thousandth of it, 200 million newtons on each square meter. That is 200 newtons on each square millimeter, as if you hung 20 kg on it."),
  work("Work one through: your thighbone", ["A load of 600 N, about the weight of a person, presses on a thighbone. The bone is 0.45 m long, and the cross section of its hard part is about 4 square cm, or 4 × 10⁻⁴ m². Along its length bone has Y = 1.8 × 10¹⁰ Pa. How much shorter does it get?"], [
    ["Stress = 600/(4 × 10⁻⁴) = 1.5 × 10⁶ Pa", "Begin with the stress, because the material only notices the force on each square meter."],
    ["Strain = 1.5 × 10⁶/(1.8 × 10¹⁰) = 8.3 × 10⁻⁵", "Stress is Y times strain, so divide by Y to get the strain. That is the share by which every piece of the bone gets shorter, 83 parts in a million."],
    ["ΔL = 8.3 × 10⁻⁵ × 0.45 = 3.7 × 10⁻⁵ m", "To get from the share to a length, multiply by the whole length.", "The strain is a share. How do you get the millimeters?"],
    ["ΔL = F L/(A Y)", "Put the three steps in one line: F divided by A, divided by Y, times L. You have a rule for pulling and for pressing alike."],
  ], "That is 0.037 mm. You do shrink when you stand up, but by less than the width of a hair."),
  number("A steel wire is 2 m long, with a cross section of 1 square mm, which is 10⁻⁶ m². You hang 10 kg on it, so the force is about 100 N. By how many millimeters does it stretch?", 1, "mm", "First the stress, then the strain, then the length. Steel has Y = 2 × 10¹¹ Pa.", "100 × 2 ÷ (10⁻⁶ × 2 × 10¹¹) = 0.001 m, or 1 mm. The stress is 100 million pascals. Such a wire can carry two to ten times this before it gives, depending on the steel."),
  read("Thinner as it gets longer",
    "Pull a rubber band and it gets thinner. Nearly everything does. If the length grows by some small share, the width w and the height h shrink by a share that is proportional to it:",
    "Δw/w = Δh/h = −σ ΔL/L",
    { kind: "free", shows: "A band in space that is pulled to the right. Dotted lines show it before: length L, width w and height h. Now it is longer by ΔL, and both narrower and lower", view: { turn: 24, lift: 24 }, rough: "Drawn for rubber, with changes much too large.", parts: [
      ...faces([0, -0.68, -0.51], [5.2, 0.68, 0.51]),
      { line: [[0, -0.8, -0.6], [4, -0.8, -0.6], [4, -0.8, 0.6], [0, -0.8, 0.6]], closed: true, dash: true, tone: "ink" }, { line: [[4, -0.8, -0.6], [4, 0.8, -0.6], [4, 0.8, 0.6], [4, -0.8, 0.6]], closed: true, dash: true, tone: "ink" }, { line: [[0, -0.8, 0.6], [0, 0.8, 0.6], [4, 0.8, 0.6]], dash: true, tone: "ink" },
      { span: [[0, -0.8, -0.6], [4, -0.8, -0.6]], away: -14, label: "L", side: "below" }, { line: [[4, -0.68, -0.51], [5.2, -0.68, -0.51]], weight: "thick", tone: "orange", label: "ΔL", side: "below" },
      { span: [[0, -0.8, -0.6], [0, -0.8, 0.6]], away: 12, label: "h", side: "left" }, { span: [[0, -0.8, 0.6], [0, 0.8, 0.6]], away: 10, label: "w", side: "left" },
      { arrow: [[5.2, 0, 0], [6.6, 0, 0]], tone: "blue", label: "pull", side: "above" },
    ] },
    "The minus sign says that the one shrinks when the other grows. The number σ (sigma) tells how much. It is called Poisson's ratio. For steel it is about 0.3, for glass 0.2, for rubber almost 0.5, for cork nearly zero. So make a glass rod longer by 10 parts in a million, and it gets thinner by 2 parts in a million, both in width and in height. In the sketch the dotted box is a piece of rubber before the pull.",
    "And what happens to the volume when the three sides change by small shares? The shares simply add. Take 1% off each side of a box. Then 0.99 × 0.99 × 0.99 = 0.970 is left, so 3% are gone."),
  read("Two numbers are enough",
    "Here is a remarkable thing. For a material that is the same in all directions, Y and σ are all you need. Squeezing, shearing, twisting, bending: everything can be worked out from these two numbers.",
    "The key is that the rules are proportions. Say that 100 N stretch a rod by 1 mm. Another 50 N stretch it by another half a millimeter, whether the first 100 N are pulling or not. So if two forces act at once, you may work out each one alone and add the results. That is called superposition, and we shall use it again and again."),
  ask("You pull a steel rod (σ = 0.3) and it gets 1 part in 1,000 longer. What happens to its volume?", 2, [
    ["It stays the same, because the rod gets thinner to make up for it", "It does get thinner, but by only 0.3 parts in 1,000 in width and 0.3 in height. That makes up for 0.6, not for 1."],
    ["It shrinks, because pulling makes the rod thin", "The thinning takes away 0.6 parts in 1,000. The stretching adds 1."],
    ["It grows a little", "Right. Plus 1 for the length, minus 0.3 for each of the two sides: 0.4 parts in 1,000. In general the share is (1 − 2σ) times the strain. For rubber, with σ near 0.5, nothing is left, and its volume hardly changes."],
  ]),
  work("Squeezed from all sides", ["Sink a block deep in the sea. The water presses with pressure p on all its faces. How much does it shrink? Use superposition: take the three pairs of pushes one after the other. And think only of the length.", {
    kind: "free", shows: "A block that is pressed on all its faces", alt: "A block in space with an arrow p pushing on the middle of each face: two on the ends, two from front and back, two from the top and the bottom. Its long edge is marked length.", view: { turn: 27, lift: 22 }, parts: [
      { arrow: [[0, 2.1, 0], [0, 0.9, 0]], tone: "blue", name: "front and back" },
      ...faces([-1.5, -0.9, -0.9], [1.5, 0.9, 0.9]),
      // These two press on sides that cannot be seen. They end at the outline, so that their heads show.
      { arrow: [[-3.2, 0, 0], [-2, 0, 0]], tone: "orange", name: "ends" }, { arrow: [[0, 0, -2.55], [0, 0, -1.35]], tone: "purple", name: "top and bottom" },
      { arrow: [[2.7, 0, 0], [1.5, 0, 0]], tone: "orange", label: "p", name: "ends" }, { arrow: [[0, -2.1, 0], [0, -0.9, 0]], tone: "blue", label: "p", name: "front and back" }, { arrow: [[0, 0, 2.1], [0, 0, 0.9]], tone: "purple", label: "p", name: "top and bottom" },
      { line: [[-1.5, -0.9, 0.9], [1.5, -0.9, 0.9]], weight: "thick", label: "length", side: "above", name: "length" },
    ],
  }], [
    ["Push on the two ends: shorter by p/Y", "Here the stress is p. Divide it by Y and you have the strain.", point("ends", "length")],
    ["Push on front and back: longer by σ p/Y", "This push squeezes the block from front to back, by p/Y. When a thing gets shorter in one direction, it gets thicker in the others, by σ times as much. And our length is one of these others.", point("front and back", "length")],
    ["Push on top and bottom: longer by σ p/Y", "The same once more.", point("top and bottom", "length")],
    ["The length shrinks by the share (p/Y)(1 − 2σ)", "Take the two gains away from the loss.", "What is left for the length when you take all three together?", point("ends", "front and back", "top and bottom", "length")],
    ["The volume shrinks by 3 (p/Y)(1 − 2σ)", "The width and height shrink by the same share, and small shares simply add. So the volume loses three times as much."],
    ["K = Y / (3 (1 − 2σ))", "Write p = K × (share of volume lost). Then K is p divided by that share, and p cancels."],
  ], "K is called the bulk modulus: the stiffness against squeezing from all sides."),
  read("How large can σ be?",
    "Look at what happens when σ gets near ½. Then 1 − 2σ is nearly zero, and K becomes huge. That is rubber. It is easy to stretch, but as hard to compress as water.",
    "Could σ be more than ½? Then K would be negative, and pressing on the block would make it swell. It would push back the water and do work, though you never put any in. You could run an engine on it for nothing. So no."),
  number("Steel has Y = 200 GPa and σ = 0.3. What is its bulk modulus K, in GPa?", 167, "GPa", "First work out 1 − 2σ. Then K = Y/(3 (1 − 2σ)).", "1 − 0.6 = 0.4, and 200 ÷ (3 × 0.4) = 167 GPa. At the bottom of the deepest ocean the pressure is about 0.11 GPa. So there a steel block loses only 0.07% of its volume."),
  read("Pushed out of square",
    "Put a thick book on the table and push its top cover sideways. The pages slide, and the square end becomes a slanted one, as on the left. This is shear. How stiff is a solid against it?",
    { kind: "pair", names: ["A book", "A block"], rough: "Both changes are drawn much too large. Dotted: before.",
      left: { kind: "free", shows: "The end of a thick book, seen from the side. A push to the right on its top cover has made a slanted shape of the square", parts: [
        { ground: [[-0.5, 0], [2.8, 0]] }, { line: [[0, 0], [2, 0], [2.6, 2], [0.6, 2]], closed: true, fill: true, tone: "gold" },
        ...[0.4, 0.8, 1.2, 1.6].map((y): Part => ({ line: [[0.3 * y, y], [2 + 0.3 * y, y]], tone: "gold", weight: "thin" })),
        { line: [[0, 0], [0, 2], [2, 2], [2, 0]], dash: true, tone: "ink" }, { arrow: [[-0.75, 2], [0.5, 2]], tone: "orange", label: "push", side: "above" },
      ] },
      right: { kind: "free", shows: "A square block that is pulled at top and bottom with the stress S and pressed on its left and right sides with the same S. It has become taller and narrower", parts: [
        { line: [[0.18, -0.18], [1.82, -0.18], [1.82, 2.18], [0.18, 2.18]], closed: true, fill: true, tone: "gold" }, { line: [[0, 0], [2, 0], [2, 2], [0, 2]], closed: true, dash: true, tone: "ink" },
        { arrow: [[1, 2.18], [1, 3.03]], tone: "orange", label: "S", side: "right" }, { arrow: [[1, -0.18], [1, -1.03]], tone: "orange", label: "S", side: "right" },
        { arrow: [[-0.67, 1], [0.18, 1]], tone: "blue", label: "S", side: "above" }, { arrow: [[2.67, 1], [1.82, 1]], tone: "blue", label: "S", side: "above" },
      ] },
    },
    "We need no new number, because a shear is a pull and a push in disguise. Take a square block, as on the right. Pull its top and bottom with a stress S, and press its left and right sides with the same S. By superposition it gets taller by the share S/Y from the pull, and by σ S/Y more from the push, since what is squeezed from the sides swells upward. So the strain is e = (1 + σ) S/Y upward, and just as much inward from the sides.",
    "Where is the shear in that? Every edge of the block is still level or upright. We have to look at a slant."),
  work("The square inside", ["Draw a smaller square inside the block, standing on one corner, so that its sides are slanted by 45 degrees. In the sketch the block is gray, as it was before the pull, and the smaller square is dotted. What happens to its right angles? Follow one side of it, the blue one. It runs one step across and one step up.", {
    kind: "free", shows: "A square that stands on one corner, dotted. After the pull it is narrower and taller, and both sides at its lowest corner are steeper than before", rough: "The change e is drawn much too large.",
    points: { O: [0, 0], P: [1, 1], T: [0, 2], Q: [-1, 1], P2: [0.8, 1.2], T2: [0, 2.4], Q2: [-0.8, 1.2] }, parts: [
      { line: [[-1, 0], [1, 0], [1, 2], [-1, 2]], closed: true, fill: true, tone: "quiet", weight: "none", name: "block" },
      { line: "O P2 T2 Q2", closed: true, fill: true, tone: "gold", name: "after" }, { line: "O P T Q", closed: true, dash: true, tone: "ink", name: "before" }, { line: "O P", tone: "blue", weight: "thick", name: "side" },
      { line: [[0, 0], [0.8, 0]], tone: "purple", label: "1 − e", side: "below", name: "steps" }, { line: [[0.8, 0], [0.8, 1.2]], tone: "purple", label: "1 + e", side: "right", name: "steps" },
      { arrow: "P P2", tone: "orange", label: "√2 e", side: "right", name: "moved" }, { angle: "P O P2", label: "e", name: "turned", out: 1.5 }, { angle: "Q O Q2", label: "e", name: "other", out: 1.5 },
    ],
  }], [
    ["After the pull: 1 − e across and 1 + e up", "The whole block has become narrower by the share e and taller by the share e, and the little square with it.", point("+after", "+steps", "side")],
    ["Its end has moved by √2 e", "It went e to the left and e upward: the orange arrow. By Pythagoras that is √(e² + e²). And left and up is at right angles to the side, which runs right and up.", point("+moved", "side")],
    ["The side has turned by the angle e", "An angle in radians is the way sideways divided by the length. The side is √2 long, so √2 e/√2 = e.", "By what angle has the side turned?", point("+turned", "side", "moved")],
    ["θ = 2 e = 2 (1 + σ) S/Y", "The other side at the same corner runs up to the left. It gets steeper too, so it has turned by as much the other way, toward the first. The corner between them has changed by both together, and that is what we call θ (theta).", point("turned", "+other", "before", "after")],
  ], "So the inner square is a square no longer. It has been pushed out of its right angles, like the book."),
  read("What the inner square feels",
    "And what forces does this inner square feel? Cut off a corner of the big block along one slanted side, say the upper right one. The corner is pulled up on its top edge and pushed in on its side edge, to the left, both equally hard. Up and sideways together, the purple arrow, point exactly along the slanted cut. Only the rest of the block can hold the corner against that, through the cut: the blue arrow. So on that cut there is no pull and no push, only sliding.",
    { kind: "free", shows: "The upper right corner of a block, cut off along a slanted line. 100 N pull its top edge up, 100 N push its right edge to the left. Together they are 141 N up and to the left, along the cut. The rest of the block holds against it with 141 N down and to the right", parts: [
      { line: [[-1.2, 2], [0, 2], [2, 0], [2, -1.2], [-1.2, -1.2]], closed: true, fill: true, tone: "quiet", weight: "none" }, { text: "the rest", at: [-0.1, -0.35] },
      { line: [[0, 2], [2, 2], [2, 0]], closed: true, fill: true, tone: "gold" },
      { arrow: [[1, 2], [1, 3.3]], tone: "orange", label: "100 N", side: "right" }, { arrow: [[3.3, 1], [2, 1]], tone: "orange", label: "100 N", side: "above" },
      { arrow: [[1.95, 0.65], [0.65, 1.95]], tone: "purple", label: "141 N", side: "right" }, { arrow: [[0.1, 1.4], [1.4, 0.1]], tone: "blue", label: "141 N", side: "left" },
    ] },
    "How strong is it? Let each edge have 1 square meter, and let S be 100 N on it. The two forces of 100 N at right angles add up to √2 × 100 = 141 N. But the slanted cut is also √2 times longer than an edge, so it has 1.41 square meters. 141 divided by 1.41 is 100. So the strength of the sliding is again S on each square meter."),
  read("The stiffness against shear",
    "So we have just sheared the inner square, with a sliding stress S, and its corners gave way by θ. Stiffness is the one divided by the other. We call it μ (mu), so that stress = μ θ. Divide S by θ = 2 (1 + σ) S/Y, and S cancels:",
    "μ = Y / (2 (1 + σ))",
    "This μ is the shear modulus. For steel it is 200/2.6 = 77 GPa. For ordinary materials it lies between a third and a half of Y: σ = ½ gives a third, and σ = 0 gives a half. A liquid at rest has μ = 0. It cannot hold against a steady shear at all, and that is what makes it a liquid.",
    "Can σ be less than zero? This formula allows it, down to −1. Below that μ would be negative. Then the smallest slant would push itself farther, and the solid would tear itself out of shape. And materials with σ below zero do exist. There are foams with folded cells that unfold when you pull them. They get longer and fatter at once."),
  number("Glass has Y = 70 GPa and σ = 0.2. How stiff is it against shear? Give μ in GPa.", 29.2, "GPa", "μ = Y/(2 (1 + σ)). Do the bracket first.", "70 ÷ (2 × 1.2) = 29 GPa. That is 0.42 of Y, between a third and a half, as it should be. Two numbers were measured, and the third came for nothing."),
  read("Held at the sides",
    "One more case, because it surprises people. Pull a block lengthwise, but do not let its sides move in. Glue does this. A thin layer of glue between two steel plates cannot get narrower, because the steel holds it.",
    "The sides must be pulled outward to keep them in place, and by Poisson's rule each sideways pull makes the block shorter in our direction. So you have to pull harder for the same stretch. How much harder?"),
  work("How much harder you must pull", ["Call the stress of our pull S, and the stress on each pair of sides T. We do not know T yet. But we know that the width must not change, and that will tell us.", {
    kind: "free", shows: "A block that is pulled on all its faces", alt: "A block in space that is pulled outward on all its faces: with S on the two ends, along its length, and with T on the other two pairs of sides.", view: { turn: 27, lift: 22 }, parts: [
      { arrow: [[-1.5, 0, 0], [-3.1, 0, 0]], tone: "orange", name: "S" }, { arrow: [[0, 0.9, 0], [0, 2.3, 0]], tone: "blue", name: "T, T on the width" }, { arrow: [[0, 0, -0.9], [0, 0, -1.9]], tone: "blue", name: "T, the other T" },
      ...faces([-1.5, -0.9, -0.9], [1.5, 0.9, 0.9]),
      { arrow: [[1.5, 0, 0], [3.1, 0, 0]], tone: "orange", label: "S" }, { arrow: [[0, -0.9, 0], [0, -1.9, 0]], tone: "blue", label: "T", name: "T, T on the width" }, { arrow: [[0, 0, 0.9], [0, 0, 1.9]], tone: "blue", label: "T", name: "T, the other T" },
      { line: [[-1.5, -0.9, -0.9], [1.5, -0.9, -0.9]], weight: "thick", label: "length", side: "below", name: "length" }, { line: [[1.5, -0.9, -0.9], [1.5, 0.9, -0.9]], tone: "purple", weight: "thick", label: "width", side: "below", name: "width" },
    ],
  }], [
    ["Width: T − σ T − σ S = 0", "All three stresses act on it. The T along the width makes it grow. The T on the other pair of sides and our own S make it shrink, each by σ. Together they must give zero. (Each strain has a 1/Y in it. We have multiplied it away.)", point("width", "T", "S")],
    ["T = σ S/(1 − σ)", "T (1 − σ) = σ S, and then divide."],
    ["Length: Y ΔL/L = S − 2 σ T", "Now the length. S makes it grow, and two pairs of sides take something away.", point("length", "S", "T")],
    ["Y ΔL/L = S (1 − σ − 2 σ²)/(1 − σ)", "Put in T. The last part becomes 2 σ² S/(1 − σ). To take it from S, write S as S (1 − σ)/(1 − σ)."],
    ["1 − σ − 2 σ² = (1 + σ)(1 − 2σ)", "Multiply out the right side to check it: 1 − 2σ + σ − 2 σ².", "Can the bracket be written as a product?"],
    ["F/A = Y (1 − σ) / ((1 + σ)(1 − 2σ)) × ΔL/L", "Solve for S, and S is F/A."],
  ], "For steel, with σ = 0.3, the new factor is 0.7/(1.3 × 0.4) = 1.35. So it is 1.35 times stiffer than a free rod."),
  read("Soft rubber, stiff pads",
    "For something close to rubber it can be hundreds of times stiffer, because the bracket 1 − 2σ in the bottom is nearly zero. With σ = 0.499 it is 0.002, and the block is 167 times stiffer than when it is free.",
    "A free rubber cord is soft. A thin wide rubber pad between two plates of steel is not. Bridges and tall buildings rest on such pads, which let them shake sideways and yet do not sink."),
  ask("The rubber pads under a bridge are not one thick block. They are a stack of thin rubber layers with steel sheets glued between them. Why?", 0, [
    ["The steel keeps the rubber from bulging out at the sides, so it hardly gives under the weight", "Right. A thick block could get shorter by getting fatter. A thin layer glued to steel cannot. But each layer can still be sheared, so the bridge may move sideways when it warms up or when the ground shakes."],
    ["The steel sheets carry the weight in place of the rubber", "Each layer carries the full weight, rubber and steel alike, since they lie one on top of the other."],
    ["The steel makes the stack stiff in every direction", "Not for sliding. The rubber between the sheets shears as easily as before, and that is just what you want."],
  ]),
  graph("Two numbers make all the rest", "Move the ratio σ from cork, at 0, through glass and steel to rubber, near 0.5.", "squash", "Shearing gets a little easier as σ grows. But the other two shoot up near 0.5, because there the volume refuses to change. Every stiffness here comes from the same Y and σ. An engineer measures two of them and knows the others."),
  read("Twist a rod",
    "Hold one end of a round rod and turn the other by an angle φ (phi), in radians. What is the twist, or torque, that you need? Think of the rod as many thin tubes, one inside the other.",
    {
      kind: "free", shows: "A round rod in space. A straight dotted line runs along it. After a twist the painted line is slanted: its far end has been carried around the rim by r φ", view: { turn: 46, lift: 18 }, rough: "The twist is drawn much too large.",
      points: { O: [0, 0, 0], C: [5, 0, 0], A: onRod(0, 190), B: onRod(5, 190), D: onRod(5, 142) }, parts: [
        { line: [...count(24).map((t) => onRod(0, 64 + 184 * t)), ...count(24).map((t) => onRod(5, 248 - 184 * t))], closed: true, fill: true, tone: "gold", weight: "thin" },
        { circle: "C", r: 1, around: [1, 0, 0], fill: true, tone: "gold" },
        { line: "A B", dash: true, tone: "ink" }, { line: count(12).map((t) => onRod(5 * t, 190 - 48 * t)), tone: "orange", weight: "thick" },
        { line: "C B", tone: "blue", label: "r", side: "below" }, { line: "C D", tone: "blue" }, { angle: "B C D", label: "φ", out: 0.5 },
        { arc: "C", r: 1, from: 190, to: 142, around: [1, 0, 0], tone: "purple", weight: "thick", label: "r φ", side: "left" }, { angle: ["B", "A", onRod(1, 180.4)], label: "θ", out: 2 },
        { span: [onRod(0, 248), onRod(5, 248)], away: -14, label: "L", side: "below" },
      ],
    },
    "Take one tube with radius r, the one in the sketch, and paint a straight line along it, the dotted one. When you twist, one end of the line stays where it is, and the other is carried around by r φ, since an angle in radians times the radius is the way around. If the rod is L long, the line becomes slanted, the orange one, by the angle θ = r φ/L. Turn the end of a rod 1 m long by 0.1 radians, and a line 1 cm from the axis moves by 1 mm at the end, so its slant is 0.001. That is a shear, and we know how stiff the rod is against it."),
  work("Add up the tubes", ["First the torque for one tube, then for all of them. The sketch looks straight at the end of the rod.", {
    kind: "free", shows: "The round end of a rod with the outer radius a. A thin ring in it has the radius r and the thickness Δr. Small arrows on the ring show the force, which runs around the axis", parts: [
      { circle: [0, 0], r: 2.5, fill: true, tone: "quiet", name: "whole" }, { circle: [0, 0], r: 1.75, fill: true, tone: "orange", weight: "thin", name: "ring" }, { circle: [0, 0], r: 1.4, fill: true, tone: "quiet", weight: "thin", name: "ring" },
      ...[45, 135, 225, 315].map((a): Part => ({ arc: [0, 0], r: 1.575, from: a - 22, to: a + 22, tip: true, tone: "blue", weight: "normal", name: "force", ...(a === 135 && { label: "force", side: "left" as const }) })),
      { dot: [0, 0] }, { line: [[0, 0], [1.4, 0]], label: "r", side: "above", name: "r" }, { line: [[0, 0], [0, -2.5]], tone: "purple", label: "a", side: "right", name: "a, whole" },
      { span: [[1.4, 0], [1.75, 0]], label: "Δr", tone: "orange", side: "right", name: "ring" },
    ],
  }], [
    ["Force on each square meter: μ r φ/L", "Stress is μ times the slant θ. This force runs sideways, around the axis.", point("force")],
    ["Area of the ring: 2π r Δr", "The end of the tube is a thin ring. It is 2π r long, once around, and Δr is its thickness.", point("ring", "r")],
    ["Torque of this ring: 2π μ (φ/L) r³ Δr", "Force times area, and then times the lever arm, which is r. So r comes in three times.", point("force", "r")],
    ["The sum of r³ Δr is a⁴/4", "Add up all the rings from the middle to the outer radius a. That is the area under the curve r³. The slope of r⁴/4 is r³, so the area is a⁴/4.", point("whole", "ring")],
    ["torque = π μ a⁴ φ / (2 L)", "2π times ¼ is π/2.", "Put the ¼ into the torque. What is left of the 2π?"],
  ], "The fourth power! Twice as thick, sixteen times as stiff."),
  read("The outer rings do the work",
    "The outer rings do nearly all the work, since they are sheared most, have the most material and the longest lever. So drive shafts can be hollow. Take the inner half out of a shaft, up to half its radius. A quarter of the steel is gone, but the stiffness has lost only (½)⁴, one part in sixteen.",
    "And going the other way, a hair of quartz a few thousandths of a millimeter thick twists for almost nothing. With threads like that, people have measured the pull of gravity between two balls of metal."),
  number("A steel rod 2 mm thick needs a torque of 0.01 N·m to turn its end by a certain angle. What torque does a rod of the same length but 6 mm thick need for the same angle?", 0.81, "N·m", "Three times as thick. The torque goes as the fourth power.", "3 × 3 × 3 × 3 = 81, and 81 × 0.01 = 0.81 N·m."),
  read("Knock on the end",
    "Hit one end of a long rod with a hammer. The other end does not move at once. A squeeze runs along the rod. How fast?",
    "Let u be how far the material at the place x has moved. If u is the same all along, nothing is stretched. But take a piece 1 m long, the blue one. Say that its near end, on the side of the hammer, has moved by 3 mm, and its far end only by 2 mm. Then this piece is 1 mm shorter: the orange one. So the strain is how u changes along the rod, ∂u/∂x.",
    { kind: "free", shows: "A long rod before a hammer hits its left end, and a moment after. A piece of it 1 m long has moved to the right, its near end by 3 mm and its far end by 2 mm, so now the piece is shorter", rough: "The moves are drawn much too large.", parts: [
      { line: [[0, 2], [7.4, 2], [7.4, 2.6], [0, 2.6]], closed: true, fill: true, tone: "quiet", weight: "thin" }, { line: [[2, 2], [5, 2], [5, 2.6], [2, 2.6]], closed: true, fill: true, tone: "blue" }, { span: [[2, 2.6], [5, 2.6]], away: 12, label: "1 m", side: "above" },
      { line: [[1.15, 0], [7.4, 0], [7.4, 0.6], [1.15, 0.6]], closed: true, fill: true, tone: "quiet", weight: "thin" }, { line: [[2.9, 0], [5.6, 0], [5.6, 0.6], [2.9, 0.6]], closed: true, fill: true, tone: "orange" }, { arrow: [[-0.3, 0.3], [1.15, 0.3]], weight: "thick", label: "hit", side: "above" },
      { line: [[2, 2], [2, -0.55]], dash: true, tone: "quiet" }, { line: [[5, 2], [5, -0.55]], dash: true, tone: "quiet" }, { line: [[2.9, 0], [2.9, -0.55]], dash: true, tone: "quiet" }, { line: [[5.6, 0], [5.6, -0.55]], dash: true, tone: "quiet" },
      { arrow: [[2, -0.5], [2.9, -0.5]], tone: "purple", label: "3 mm", side: "below" }, { arrow: [[5, -0.5], [5.6, -0.5]], tone: "purple", label: "2 mm", side: "below" },
    ] }),
  work("The force on one slice", ["We do what we did for sound in air. Take a thin slice of the rod, the orange one, of thickness Δx, and use force = mass × acceleration. A is the cross section, and ρ (rho) is the density.", {
    kind: "free", shows: "A piece of a long rod, seen from the side. A thin slice of it lies between the place x and the place x + Δx. The rod on its left pulls it back, and the rod on its right pulls it forward a little harder", rough: "The slice is drawn much too thick.", parts: [
      { line: [[0, 0], [8, 0], [8, 1.6], [0, 1.6]], closed: true, fill: true, tone: "quiet", weight: "none", name: "rod" }, { line: [[0, 0], [8, 0]], tone: "quiet", name: "rod" }, { line: [[0, 1.6], [8, 1.6]], tone: "quiet", name: "rod" },
      { line: [[3.4, 0], [4.5, 0], [4.5, 1.6], [3.4, 1.6]], closed: true, fill: true, tone: "orange", name: "slice" }, { span: [[3.4, 1.6], [4.5, 1.6]], away: 12, label: "Δx", side: "above", name: "slice" },
      { line: [[3.4, 0], [3.4, -0.45]], dash: true, tone: "quiet", name: "x" }, { text: "x", at: [3.4, -0.75], name: "x" },
      { arrow: [[3.4, 0.6], [2, 0.6]], tone: "blue", label: "back", side: "above", name: "back" }, { arrow: [[4.5, 0.6], [6.4, 0.6]], tone: "purple", label: "forward", side: "above", name: "forward" },
    ],
  }], [
    ["Force at the place x: A Y ∂u/∂x", "Stress is Y times strain. Times the area it is a force.", point("back", "x")],
    ["On the slice: A Y (∂²u/∂x²) Δx", "The rod to the right of the slice pulls it forward, and the rod to the left pulls it back. So it feels the force on its right side minus the force on its left. That is how much the force changes on the way Δx. And the force changes as ∂u/∂x does, so we need the slope of a slope.", point("+forward", "back", "slice")],
    ["Mass of the slice: ρ A Δx", "Density times volume.", point("slice")],
    ["ρ A Δx ∂²u/∂t² = A Y (∂²u/∂x²) Δx", "Mass times acceleration equals force."],
    ["ρ ∂²u/∂t² = Y ∂²u/∂x²", "A and Δx stand on both sides and cancel. So it does not matter how thick the rod is.", "What cancels here?"],
  ], "You have met this equation before. It is the wave equation, just as for sound in air."),
  read("How fast the knock runs",
    "In air it was ∂²s/∂t² = c² ∂²s/∂x², with the speed c. Divide ours by ρ, and Y/ρ stands in the place of c². So the speed is √(Y/ρ): the square root of stiffness divided by density. A stiff material passes the push on quickly, and a heavy one is slow to get going.",
    "Steel has Y = 2 × 10¹¹ and 7,850 kg in each cubic meter. That makes 25 million, and the root of it is about 5,000 meters a second in a thin steel rod (5,050, to be more exact)."),
  work("Send a twist along", ["Now give the end a sudden twist, and the twist runs along the rod. How fast? A slice turns now, so we use torque = moment of inertia × turning acceleration. Let φ be how far the rod has turned at the place x."], [
    ["Torque at the place x: (π/2) μ a⁴ ∂φ/∂x", "This is our formula for the twisted rod, where the torque goes as μ a⁴. It had φ/L in it, how much the twist changes on each meter. Here that is ∂φ/∂x."],
    ["On the slice: (π/2) μ a⁴ (∂²φ/∂x²) Δx", "Again a slice feels the torque on one side minus the torque on the other."],
    ["Moment of inertia: ½ × ρ π a² Δx × a² = (π/2) ρ a⁴ Δx", "For a disc it is ½ × mass × radius², and the mass is ρ times the volume π a² Δx. So it goes as ρ a⁴, with the same factor π/2.", "How hard is it to set the slice turning?"],
    ["ρ ∂²φ/∂t² = μ ∂²φ/∂x²", "Put the two together. The π/2, the a⁴ and Δx drop out, so thick and thin rods are alike."],
    ["The speed is √(μ/ρ), only 3,100 m/s for steel", "It is the same wave equation, with μ in the place of Y. And 77 billion divided by 7,850 is 9.8 million."],
  ], "This is a shear wave. It is slower than the squeeze, because a solid gives way to shear more easily."),
  read("A squeeze in a big block",
    "In a big block of steel a squeeze runs faster than in the rod. A thin rod can swell at the sides while it is squeezed, and that makes it softer. In a big block the sides cannot move in or out in time, because there is steel all around.",
    "So there a squeeze feels the stiffness for held sides, which for steel is 1.35 times as large. The speed goes as the root of that, which is 1.16. So there it runs at 5,900 m/s, faster than in the rod."),
  number("A glass rod has Y = 7 × 10¹⁰ Pa and a density of 2,500 kg/m³. How fast does a knock run along it, in m/s?", 5290, "m/s", "The square root of Y divided by the density.", "7 × 10¹⁰ ÷ 2,500 = 28 million, and the square root is about 5,290 m/s. That is more than 15 times as fast as sound in air, though glass is 2,000 times denser. It is so very much stiffer."),
  read("Bend a beam",
    "Bend a bar into a gentle arc. The outer side is stretched, the inner side is squeezed, and somewhere in the middle a layer keeps its length, the dotted one. Call it the neutral layer.",
    { kind: "free", shows: "A bar bent into an arc, with the center of its circle below. Its outer side on top is stretched, its inner side is squeezed. In the middle runs the dotted neutral layer, at the distance R from the center", parts: [
      { line: [...bow(4.7, 118, 62), ...bow(3.5, 62, 118)], closed: true, fill: true, tone: "gold", weight: "none" },
      { line: bow(4.7, 118, 62), tone: "orange", weight: "thick", label: "stretched", side: "above" }, { line: bow(3.5, 118, 62), tone: "blue", weight: "thick", label: "squeezed", side: "below" }, { line: bow(4.1, 118, 62), dash: true, weight: "normal" },
      { dot: [0, 0], label: "center", side: "left" }, { line: ["center", [1.925, 3.62]], tone: "purple", label: "R", side: "right" },
    ], points: { center: [0, 0] } },
    "In a bar with equal top and bottom halves it runs exactly through the center, because the pulls on one side must balance the pushes on the other. Say that it is curved with radius R, like part of a big circle. The sharper the bend, the smaller is R. Now, what torque does it take to hold the bar in this shape?"),
  work("How hard is it to bend?", ["Look at one layer, the orange one, at the height y above the neutral one. Then add up all layers.", {
    kind: "free", shows: "A piece of a bent bar", alt: "A piece of the bent bar between two lines from the center. The dotted neutral layer has the radius R, and an orange layer lies y farther out.", parts: [
      { line: [...bow(4.9, 108, 72), ...bow(3.3, 72, 108)], closed: true, fill: true, tone: "gold", weight: "thin", name: "bar" }, { line: [[0, 0], [-1.51, 4.66]], tone: "quiet", weight: "thin", name: "center" }, { line: [[0, 0], [1.02, 3.13]], tone: "quiet", weight: "thin", name: "center" },
      { line: bow(4.1, 108, 72), dash: true, weight: "normal", name: "neutral" }, { line: bow(4.65, 108, 72), tone: "orange", weight: "thick", name: "layer" },
      { line: [[0, 0], [0, 4.1]], tone: "purple", label: "R", side: "left", name: "R" }, { line: [[0, 4.1], [0, 4.65]], tone: "blue", weight: "thick", label: "y", side: "right", name: "y" }, { dot: [0, 0], name: "center" },
      { arrow: [[1.437, 4.422], [2.67, 4.02]], tone: "blue", label: "pull", side: "above", name: "pull" },
    ],
  }], [
    ["The layer lies on a circle of radius R + y", "It lies y farther out than the neutral layer.", point("layer", "R", "y")],
    ["Its strain is y/R", "Arcs of the same angle are as long as their radius says. So the layer is longer in the ratio (R + y)/R, which is 1 + y/R. With R = 1 m, a layer 1 cm out is 1% longer.", point("layer", "neutral")],
    ["Its stress is Y y/R", "Stress is Y times strain."],
    ["Torque of a strip: Y (y/R) ΔA × y", "Each strip of the cross section, with the small area ΔA, pulls with a force Y (y/R) ΔA. Its lever arm about the middle is again y.", point("+pull", "y")],
    ["bending torque = Y I/R", "Add up all strips. Y/R is the same for every one of them, so it stays in front, and I is the sum of y² ΔA over the whole cross section.", "Which part is the same for all the strips?"],
  ], "So Y I tells how stiff the beam is: Y for the material, I for the shape."),
  read("Why y comes in twice",
    "The y comes in twice: a layer farther out is stretched more, and it also has a longer lever. So a strip twice as far out, at 2 y, counts four times.",
    { kind: "free", shows: "The end of a bent bar", alt: "The end of a bent bar, seen from the side. Above the neutral layer the strips are pulled to the right, below it they are pushed to the left, and the arrows grow with the distance from the middle. Both turn the end the same way, with the clock.", parts: [
      { line: [[-2.6, -2], [0, -2], [0, 2], [-2.6, 2]], closed: true, fill: true, tone: "gold", weight: "none" }, { line: [[-2.6, 2], [0, 2], [0, -2], [-2.6, -2]], tone: "ink" }, { line: [[-2.6, 0], [0.4, 0]], dash: true, weight: "normal" },
      ...[0.5, 1, 1.5, 2].flatMap((y): Part[] => [{ arrow: [[0, y], [y, y]], tone: "orange" }, { arrow: [[y, -y], [0, -y]], tone: "blue" }]),
      { text: "pull", at: [1.95, 0.95] }, { text: "push", at: [1.95, -0.95] },
      { span: [[-0.5, 0], [-0.5, 1]], away: 0, label: "y", side: "left" }, { span: [[-1.4, 0], [-1.4, 2]], away: 0, label: "2 y", side: "left" },
      { arc: [0, 0], r: 3, from: 32, to: -32, tip: true, tone: "purple", label: "turns", side: "right", weight: "normal" },
    ] },
    "Do not mix this I up with an electric current. It is a cousin of the moment of inertia, where each bit of mass counted with the square of its distance from the axis. Here it is each bit of area.",
    "Below the neutral layer y is negative. But there the layers push where the others pull, and they turn the bar the same way, as the purple arrow shows. The square of y takes care of that."),
  work("I for a plain bar", ["Now find I for a bar of width w and height h. This time we look straight at its end. The dotted line is the neutral layer.", {
    kind: "free", shows: "The end of a bar of width w and height h. A dotted line runs through its middle. A thin layer as wide as the bar lies at the height y above this line and is Δy high", rough: "The layer is drawn much too thick.", parts: [
      { line: [[0, 0], [3.4, 0], [3.4, 1.5], [0, 1.5]], closed: true, fill: true, tone: "gold", weight: "none", name: "upper half" }, { line: [[0, 0], [3.4, 0], [3.4, -1.5], [0, -1.5]], closed: true, fill: true, tone: "gold", weight: "none", name: "lower half" },
      { line: [[0, 0], [0, 1.5], [3.4, 1.5], [3.4, 0]], tone: "gold", name: "upper half" }, { line: [[0, 0], [0, -1.5], [3.4, -1.5], [3.4, 0]], tone: "gold", name: "lower half" },
      { line: [[0, 0.9], [3.4, 0.9], [3.4, 1.1], [0, 1.1]], closed: true, fill: true, tone: "orange", weight: "thin", name: "layer" }, { line: [[0, 0], [3.8, 0]], dash: true, tone: "ink", name: "middle" },
      { arrow: [[1.7, 0], [1.7, 0.9]], tone: "blue", label: "y", side: "right", name: "y" }, { span: [[3.4, 1.1], [3.4, 0.9]], away: 10, label: "Δy", side: "right", tone: "orange", name: "layer" },
      { span: [[0, -1.5], [3.4, -1.5]], away: -12, label: "w", side: "below", name: "w" }, { span: [[0, -1.5], [0, 1.5]], away: 22, label: "h", side: "left", name: "h" },
    ],
  }], [
    ["A thin layer: ΔA = w Δy", "It is w wide and Δy high. So we need the sum of y² Δy, and then w times that.", point("layer", "w", "y")],
    ["Upper half: ⅓ (h/2)³ = h³/24", "From the middle up to h/2 this sum is the area under the curve y². The slope of y³/3 is y², so the area is a third of (h/2)³. And 3 times 8 is 24.", point("upper half", "h")],
    ["Both halves: h³/12", "The lower half gives as much again.", point("upper half", "lower half", "h")],
    ["I = w h³/12", "And the width in front. Twice as wide is twice as stiff.", "How does the width come in?", point("upper half", "lower half", "h", "w")],
  ], "Twice as high is eight times as stiff. That is where the cube of the height comes from: stretch, lever, and more layers to add."),
  read("A saddle of candy",
    "Try this with a wide, thick strip of gummy candy. Bend its two ends down. Its top is stretched, so there it gets narrower. Its bottom is squeezed, so there it gets wider. So the long edges, drawn in orange, curl up! Follow the blue line from one edge to the other: it hangs low in the middle. The bent top has the shape of a saddle. That is Poisson's ratio, plain to see.",
    { kind: "free", shows: "A saddle", alt: "The top of a bent strip of candy, drawn in space. Along the strip it bends down at both ends. Across it the two long edges stand higher than the middle: a saddle.", rough: "The bend is drawn too strong.", view: { turn: 26, lift: 28 }, parts: [
      // From the far side to the near one, so that the near patches cover the others.
      ...[0.8, 0, -0.8, -1.6].flatMap((y): Part[] => [
        ...[0, 1, 2, 3, 4, 5, 6, 7].map((i): Part => {
          const [x0, x1] = [0.55 * i - 2.2, 0.55 * i - 1.65];
          return { line: [onSaddle(x0, y), onSaddle(x1, y), onSaddle(x1, y + 0.8), onSaddle(x0, y + 0.8)], closed: true, fill: true, tone: "gold", weight: "thin" };
        }),
        ...(y > 0.5 ? [{ line: count(12).map((t) => onSaddle(4.4 * t - 2.2, 1.6)), smooth: true, tone: "orange" as const, weight: "thick" as const }] : []),
      ]),
      { line: count(10).map((t) => onSaddle(0, 3.2 * t - 1.6)), smooth: true, tone: "blue", weight: "thick" }, { line: count(12).map((t) => onSaddle(4.4 * t - 2.2, -1.6)), smooth: true, tone: "orange", weight: "thick" },
      { arrow: [onSaddle(-2.2, -1.6), [-2.2, -1.6, -2.2]], label: "down", side: "left" }, { arrow: [onSaddle(2.2, -1.6), [2.2, -1.6, -2.2]], label: "down", side: "right" },
    ] }),
  read("How far does it sag?",
    "Fix one end of a beam in a wall and hang a weight W on the other end. How far does the end go down? Such a beam is called a cantilever. A balcony is one. Let the beam itself weigh almost nothing.",
    { kind: "free", shows: "A beam that sticks out of a wall on the left and sags under a weight W at its right end. The dotted line is the beam without the weight. At the distance x from the wall the beam has gone down by z, and from there to the weight it is L − x", rough: "The sag is drawn much too large.", parts: [
      { ground: [[0, 1.1], [0, -1.6]] }, { line: [[0, 0], [5, 0]], dash: true, tone: "ink" }, { curve: "-0.0312 (2.5 x^2 - x^3 / 6)", from: 0, to: 5, tone: "gold", weight: "thick" },
      { span: [[0, 0], [3, 0]], away: 26, label: "x", side: "above" }, { span: [[3, 0], [5, 0]], away: 26, label: "L − x", side: "above", tone: "blue" }, { line: [[3, 0], [3, -0.562]], tone: "orange", weight: "thick", label: "z", side: "left" },
      { arrow: [[5, -1.3], [5, -2.4]], tone: "purple", label: "W", side: "right" },
    ] },
    "Let x be the distance from the wall, and L the length. At x the weight has a lever arm of L − x. So the bending torque there is W (L − x). It is greatest at the wall, and that is where a beam breaks. This torque sets the curve. Since bending torque = Y I/R, we have 1/R = W (L − x)/(Y I).",
    "Let z be how far the beam has gone down at x. Walk once around a circle of radius R. On those 2π R meters your direction turns by 2π radians, so on each meter by 1/R. In a gentle bend this direction, in radians, is just the slope of the beam. So 1/R is the change of the slope along the beam, d²z/dx²."),
  work("From the bend to the sag", ["So we know the change of the slope at every place. Add it up once, and you have the slope. Add that up again, and you have z.", {
    kind: "curves", alt: "Three curves along the beam, from the wall at x = 0 to the end at x = L. The change of the slope is a straight line that starts high at the wall and falls to zero at the end. The slope starts at zero, rises fast and then ever more gently. The sag z starts at zero and level, and grows ever faster.", rough: "Each curve has a scale of its own.",
    x: [0, 1.12], y: [0, 1.12], names: ["", ""], curves: [{ of: "1 - x", to: 1, tone: "blue", name: "change" }, { of: "x - x^2/2", to: 1, tone: "orange", name: "slope" }, { of: "x^2/2 - x^3/6", to: 1, tone: "purple", name: "sag" }], area: { from: 0, to: 0.4 }, ticks: { x: [[0.4, "x"], [1, "L"]] },
    also: [{ text: "change of slope", at: [0.42, 0.88], tone: "blue", name: "change" }, { text: "slope", at: [0.86, 0.59], tone: "orange", name: "slope" }, { text: "z", at: [0.9, 0.2], tone: "purple", name: "sag" }],
  }], [
    ["d²z/dx² = (W/(Y I)) (L − x)", "The bend, from the torque of the weight. The fixed part stays in front.", point("change")],
    ["Slope: (W/(Y I)) (L x − x²/2)", "Add it up from the wall, where the beam is level: the gold area. L is the same at every place, so after a way x its sum is L x. The sum of x is x²/2, since the slope of x²/2 is x.", point("+slope", "change", "area")],
    ["z = (W/(Y I)) (L x²/2 − x³/6)", "Add up once more. The sum of x is x²/2, and the sum of x²/2 is x³/6.", point("+sag", "slope")],
    ["At the end: L³/2 − L³/6 = L³/3", "There x = L. And 3/6 less 1/6 is 2/6.", "What does the bracket give at x = L?"],
    ["sag at the end = W L³ / (3 Y I)", "Put it together."],
  ], "The length comes in three times: once because the lever is longer, and twice because the bend adds up over a longer way."),
  read("A shelf on two supports",
    "Now a shelf that lies on two supports, with its load in the middle. Turn it upside down, as in the lower half of the sketch. The middle is level, as if it were held in a wall. From there each half sticks out by L/2, and the support pushes on its end with W/2.",
    { kind: "pair", stacked: true, names: ["The shelf", "Upside down"], rough: "The sag is drawn much too large.",
      left: { kind: "free", shows: "A shelf that lies on two supports. The weight W pulls its middle down, and each support pushes up on one end with W/2", parts: [
        { curve: "-0.7 + 0.0778 (1.5 x^2 - abs(x)^3 / 6)", from: -3, to: 3, tone: "gold", weight: "thick" },
        { arrow: [[0, -0.7], [0, -2]], tone: "purple", label: "W", side: "right" }, { arrow: [[-3, -0.75], [-3, -0.1]], tone: "blue", label: "W/2", side: "left" }, { arrow: [[3, -0.75], [3, -0.1]], tone: "blue", label: "W/2", side: "right" },
      ] },
      right: { kind: "free", shows: "The same shelf turned upside down. Its middle is level and held, both halves stick out by L/2, and W/2 pushes each end down", parts: [
        { curve: "-0.0778 (1.5 x^2 - abs(x)^3 / 6)", from: -3, to: 3, tone: "gold", weight: "thick" }, { line: [[0, 0.55], [0, -0.55]], weight: "thick" },
        { span: [[0, 0], [3, 0]], away: 14, label: "L/2", side: "above" }, { arrow: [[-3, -0.65], [-3, -1.3]], tone: "blue", label: "W/2", side: "left" }, { arrow: [[3, -0.65], [3, -1.3]], tone: "blue", label: "W/2", side: "right" },
      ] },
    },
    "Put that into the formula: W/2 for W, and L/2 for L. The cube of L/2 is L³/8. So we divide by 2 and by 8 and by the 3 that was there, and 2 × 8 × 3 is 48. The sag is W L³/(48 Y I).",
    "So the same board with the same load sags sixteen times less than when it sticks out of a wall with the load at its end."),
  number("A square steel bar, 10 mm by 10 mm, sticks 1 m out of a wall. For it, Y I = 167 N·m². You hang 1 kg on its end, so W is about 10 N. By how many mm does this weight pull the end down?", 20, "mm", "W L³/(3 Y I), with L = 1 m. Then turn meters into millimeters.", "10 × 1 ÷ (3 × 167) = 0.02 m, or 20 mm. The stretching along the bar is tiny, only 0.03% at the wall. Bending turns tiny strains into large movements."),
  graph("Bend a shelf", "Change the length, thickness and load of a wooden shelf on two supports.", "beam", "Twice as thick is 8 times as stiff. Twice as long sags 8 times as much. That is why a shelf needs a support in the middle more than it needs better wood."),
  number("A board 2 cm thick sags 16 mm under some load. How much would a board 4 cm thick sag under the same load, in mm?", 2, "mm", "The stiffness of a board goes with the cube of its thickness. How many times stiffer is it then?", "Twice as thick is 2 × 2 × 2 = 8 times as stiff, so it sags 8 times less: 16 ÷ 8 = 2 mm."),
  ask("A shelf sags too much. What helps most, for the same amount of wood?", 1, [["Make it wider", "The same wood would then be thinner, and that makes it far worse. Even with extra wood, twice the width is only twice as stiff."], ["Make it thicker and narrower", "Right. Thickness counts as its cube, width only once. That is why floor beams stand on edge."], ["Use the same wood in two thin boards, one lying on the other", "If they can slide over each other, each bends on its own, and you lose. Glue them, and they work as one thick board."]]),
  read("Why beams look like an I",
    "In a bent beam the middle layers are hardly stretched. The material there is wasted. So take it from the middle and put it far out, at the top and bottom. That gives the I shape you see in buildings.",
    "Let us put in numbers. A solid steel bar of 10 cm by 10 cm has I = 10 × 10³/12 = 833, in cm⁴. Now use the same steel for an I beam: two plates 20 cm wide and 2 cm thick, held apart by an upright wall 20 cm high and 1 cm thick. The sketch shows both ends at one scale. That is 40 + 40 + 20, or 100 square cm again, and I comes to about 10,400 cm⁴. It is 12 times as stiff, for the same weight and the same money.",
    { kind: "pair", names: ["Solid bar", "I beam"],
      left: { kind: "free", shows: "The end of a solid bar, a square of 10 by 10 cm", parts: [{ line: [[-5, -5], [5, -5], [5, 5], [-5, 5]], closed: true, fill: true, tone: "gold" }, { span: [[-5, -5], [5, -5]], away: -10, label: "10 cm", side: "below" }] },
      right: { kind: "free", shows: "The end of an I beam: two level plates 20 cm wide and 2 cm thick, and between them an upright wall 20 cm high and 1 cm thick", parts: [
        { line: [[-10, 10], [10, 10], [10, 12], [-10, 12]], closed: true, fill: true, tone: "gold" }, { line: [[-10, -10], [10, -10], [10, -12], [-10, -12]], closed: true, fill: true, tone: "gold" }, { line: [[-0.5, -10], [0.5, -10], [0.5, 10], [-0.5, 10]], closed: true, fill: true, tone: "gold" },
        { span: [[-10, 12], [10, 12]], away: 10, label: "20 cm", side: "above" }, { span: [[0.5, 10], [0.5, -10]], away: 14, label: "20 cm", side: "right" },
      ] },
    },
    "Then why not make it still taller and thinner? Because the wall in the middle does have a job. It keeps the two plates from sliding past each other, and it must not crumple. Bones, bicycle frames and bamboo are hollow for the same reason, and a round tube does it equally well in every direction."),
  work("Going deeper: where the 10,400 comes from", ["(Steps called “Going deeper” work out in full what the others only use. You can pass them by.) I is the sum of area times y², with y counted from the middle of the beam. Take the I beam apart into its two plates and its wall.", {
    kind: "free", shows: "The end of the I beam with a dotted line through its middle. The middle of each plate is 11 cm away from this line", parts: [
      { line: [[-10, 10], [10, 10], [10, 12], [-10, 12]], closed: true, fill: true, tone: "gold", name: "plates" }, { line: [[-10, -10], [10, -10], [10, -12], [-10, -12]], closed: true, fill: true, tone: "gold", name: "plates" }, { line: [[-0.5, -10], [0.5, -10], [0.5, 10], [-0.5, 10]], closed: true, fill: true, tone: "blue", name: "wall" },
      { line: [[-13, 0], [13, 0]], dash: true, tone: "ink", label: "middle", side: "left" }, { arrow: [[6, 0], [6, 11]], tone: "orange", label: "11 cm", side: "right", name: "11 cm" }, { arrow: [[6, 0], [6, -11]], tone: "orange", label: "11 cm", side: "right", name: "11 cm" },
    ],
  }], [
    ["The wall: 1 × 20³/12 = 667", "It is a plain bar, 1 cm wide and 20 cm high, so we can use w h³/12.", point("wall")],
    ["Each plate has 20 × 2 = 40 square cm", "It begins 10 cm from the middle and ends at 12. So on average it lies 11 cm away.", point("plates", "11 cm")],
    ["Each plate: 40 × 11² = 4,840", "Area times the square of the distance. (Not all of the plate is at 11 cm. Done exactly, it is 13 more.)", point("plates", "11 cm")],
    ["4,853 + 4,853 + 667 ≈ 10,400", "Two plates and the wall.", point("plates", "wall")],
    ["10,400/833 = 12", "Compare it with the solid bar.", "How many times stiffer than the solid bar?"],
  ], "The wall has a fifth of the steel and gives only 6 percent of the stiffness. The plates do the rest."),
  read("Suddenly, sideways",
    "Press on the two ends of a thin ruler, with ends that are free to tilt. At first nothing seems to happen. Then it bows out, all at once. What decides when?",
    "Say it has bowed a little. At a place x along it, it is a distance y away from the straight line between your hands. The push F of your hands acts along that line. So at this place F has a lever arm y, and bends the ruler with the torque F y. The ruler answers with Y I/R.",
    { kind: "free", shows: "A thin ruler that bows upward between two hands. Both hands push inward with F, along the dotted straight line that joins them. At the distance x along this line the ruler is y away from it", parts: [
      { line: [[0, 0], [6, 0]], dash: true, tone: "ink" }, { curve: "1.5 sin(pi x / 6)", from: 0, to: 6, tone: "gold", weight: "thick" },
      { arrow: [[-1.4, 0], [0, 0]], tone: "purple", label: "F", side: "above" }, { arrow: [[7.4, 0], [6, 0]], tone: "purple", label: "F", side: "above" },
      { span: [[0, 0], [2, 0]], away: -14, label: "x", side: "below" }, { line: [[2, 0], [2, 1.299]], tone: "orange", weight: "thick", label: "y", side: "right" },
    ] },
    "Two things fight here. The more the ruler bows, the longer is the lever of your push, and the harder the ruler springs back. Let us see when they are equal."),
  work("What force can hold the bow?", ["A small bow stays as it is if the two torques are equal at every place."], [
    ["Y I/R = F y", "The answer of the ruler equals the torque of your push."],
    ["1/R = −d²y/dx²", "For a gentle bow 1/R is the change of the slope, as in the sagging beam. Here the ruler first goes up and then comes down, so the slope gets smaller all the way. That is the minus."],
    ["d²y/dx² = −(F/(Y I)) y", "Put it in and divide by Y I."],
    ["y goes as sin(k x), and k² = F/(Y I)", "You know this one too. It is the equation of a weight on a spring, with distance in place of time. The answer is a sine wave, sin(k x). Each time you take the slope, one k comes out in front, and after two times the sine is back with a minus. So its change of slope is −k² times the wave itself, and k² must be F/(Y I).", "Where have you seen this equation, with time in place of distance?"],
    ["k = π/L", "At both hands y must be zero. The sine is zero at 0 and then again at π. So exactly half a wave must fit into the length L, which means k L = π. (A whole wave would fit too. But there k is twice as large, and it takes four times the force. The ruler gives way long before.)"],
    ["F = π² Y I/L²", "That fixes the force: k² is π²/L², and F is k² times Y I."],
  ], "Leonhard Euler found this in the 1700s. For a steel ruler 40 cm long, 25 mm wide and 1 mm thick it gives about 26 N. That is a weight of 2.6 kg."),
  read("What is missing in Euler's rule",
    "Now see what is missing. The size of the bow has dropped out! With less than this force the ruler springs straight again. With this force it will stay in any small bow. So with only a little more, it goes a long way.",
    "Why so suddenly? The torque of your push and the answer of the ruler both grow in step with the bow. So a push that is too weak for a tiny bow is too weak for one ten times as large. And a push that wins, goes on winning.",
    "And notice what else is missing: how strong the material is. Only its stiffness counts. The best steel buckles just as soon as the cheapest."),
  graph("Push harder and harder", "A steel ruler, 25 mm wide, is pushed at its ends. Follow the curve from left to right. Then change the length and the thickness.", "buckle", "Nothing, nothing, and then it shoots up. Push 2% beyond the limit, and a 40 cm ruler already bows out by 5 cm. That is why buckling is so dangerous. Roofs and cranes give little warning. For large bows the simple equation is no longer true, and this graph uses the exact one. It stops where the two ends touch and the ruler has become a loop."),
  read("When the bow is large",
    "Where does that curve come from? We said that 1/R is −d²y/dx². That is true only while the ruler stays nearly flat. For a large bow we need the exact way to say how sharply a line bends: how fast its direction turns as you walk along it.",
    "Say the ruler points upward by 0.30 radians here, and by 0.28 radians one centimeter farther on. It has turned by 0.02 radians in a centimeter, so by 2 radians for each meter. That is 1/R, and R is half a meter.",
    "So let s be the distance along the ruler itself, and θ the angle between the ruler and the line that joins your hands, the dotted one. Then dθ/ds is how much the direction changes on each meter, and 1/R is −dθ/ds, exactly. The minus is there for the same reason as before: the ruler starts out upward and turns down all the way, so θ gets smaller, like our 0.30 and 0.28.",
    { kind: "free", shows: "A ruler with a large bow between two hands. The distance s is measured along the ruler from the left hand. There the ruler makes the angle θ with the dotted line that joins the hands, and farther on it is less steep", parts: [
      { line: [[0, 0], [RULER[1000][0], 0]], dash: true, tone: "ink" }, { line: RULER.filter((_, i) => i % 25 === 0).map(([x, y]): Place => [x, y]), tone: "gold", weight: "thick" }, { line: RULER.filter((_, i) => i % 25 === 0 && i <= 250).map(([x, y]): Place => [x, y]), tone: "orange", weight: "thick", label: "s", side: "left" },
      ...[250].flatMap((i): Part[] => {
        const [x, y, angle] = RULER[i], here: Place = [x, y], ahead: Place = [x + 0.3 * Math.cos(angle), y + 0.3 * Math.sin(angle)];
        return [{ line: [here, [x + 0.3, y]], dash: true, tone: "quiet" }, { arrow: [here, ahead], tone: "blue", weight: "thin" }, { angle: [[x + 0.3, y], here, ahead], label: "θ" }, { dot: here }];
      }),
      { arrow: [[-0.2, 0], [0, 0]], tone: "purple", label: "F", side: "above" }, { arrow: [[RULER[1000][0] + 0.2, 0], [RULER[1000][0], 0]], tone: "purple", label: "F", side: "above" },
    ] }),
  work("An old friend in the ruler", ["The torques must still be equal, Y I/R = F y. But now we use the exact 1/R.", {
    kind: "pair", names: ["Along the ruler", "A pendulum"], alt: "Two sketches. Along the ruler: a small triangle with a right angle. Its slanted side is one step ds along the ruler, at the angle θ, and its upright side is dy. A pendulum: a ball on a string, at the angle θ to the upright line, with its path to both sides.",
    left: { kind: "triangle", base: 1.6, high: 1.6, labels: { base: "", high: "dy", long: "ds", angle: "θ" } },
    right: { kind: "pendulum", angle: 45, show: ["length", "angle"], labels: { length: "length", angle: "θ" } },
  }], [
    ["Y I dθ/ds = −F y", "The bending rule, with −dθ/ds in place of 1/R."],
    ["dy/ds = sin θ", "One step ahead along the ruler takes you sideways by the sine of its angle.", point("left")],
    ["Y I d²θ/ds² = −F dy/ds", "Now ask how both sides change along the ruler. Two things that are equal everywhere must also change by the same amount. Y I and F are fixed, so dθ/ds and y are all that changes."],
    ["d²θ/ds² = −(F/(Y I)) sin θ", "Put sin θ in place of dy/ds, and divide by Y I."],
    ["Pendulum: d²θ/dt² = −(g/length) sin θ", "This is the equation of a pendulum that hangs at the angle θ. Gravity pulls it back with the share sin θ of its weight. In a small swing sin θ is θ, and we get the ω² = g/L that you know.", "Have you seen this equation? Think of time in place of s.", point("+right")],
  ], "The angle of the ruler, as you walk along it, does just what the angle of a pendulum does as time goes by. And the push stands where gravity stands."),
  read("Half a swing from hand to hand",
    "At your hands y is zero, so there the ruler is not bent at all, and for a tiny step θ stays as it is. The angle of a pendulum stays as it is, for a moment, where it turns around. So from hand to hand is half a swing.",
    { kind: "pair", names: ["Along the ruler", "Half a swing"], alt: "Two sketches with the same three dots. Along the ruler: at the left hand, the orange dot, the ruler points steeply up. In the middle, the blue dot, it is level. At the right hand, the purple dot, it points down just as steeply. Half a swing: at the orange dot the pendulum stands far to the right, at the blue dot it hangs straight down, and at the purple dot it stands just as far to the left.",
      left: { kind: "free", shows: "A bowed ruler", parts: [
        { line: RULER.filter((_, i) => i % 25 === 0).map(([x, y]): Place => [1.6 * x, 1.6 * y - 0.65]), tone: "gold", weight: "thick" },
        ...([[0, "orange"], [500, "blue"], [1000, "purple"]] as const).flatMap(([i, tone]): Part[] => {
          const [x, y, angle] = [1.6 * RULER[i][0], 1.6 * RULER[i][1] - 0.65, RULER[i][2]];
          return [{ arrow: [[x, y], [x + 0.36 * Math.cos(angle), y + 0.36 * Math.sin(angle)]], tone }, { dot: [x, y], tone, size: 2 }];
        }),
      ] },
      right: { kind: "free", shows: "A pendulum", parts: [
        { ground: [[0.22, 0], [-0.22, 0]] }, { arc: [0, 0], r: 0.7, from: -90 + 62, to: -90 - 62, dash: true, tone: "quiet" },
        ...([[62, "orange"], [0, "blue"], [-62, "purple"]] as const).flatMap(([angle, tone]): Part[] => {
          const bob: Place = [0.7 * Math.sin(angle * RAD), -0.7 * Math.cos(angle * RAD)];
          return [{ line: [[0, 0], bob], tone }, { dot: bob, tone, size: 2 }];
        }),
      ] },
    },
    "Follow the three dots. At the orange one, your left hand, the ruler points up as steeply as it ever does, and the pendulum stands at the right end of its swing. At the blue one the ruler is level, and the pendulum hangs straight down. At the purple one, your right hand, the ruler points down just as steeply, and the pendulum has come to the left end.",
    "That explains everything in the graph. For small swings a pendulum takes the same time whatever the size of the swing. In the same way, for small bows the length that fits one force does not depend on the size of the bow. That is why the size dropped out of our sum.",
    "But a wide swing takes longer. So a wide bow would need a longer ruler, or for the same ruler a larger force. The curve leans over to the right, and each force beyond the limit has one bow that belongs to it."),
  ask("You push the same bent ruler harder. What changes in the pendulum that goes with it?", 2, [
    ["It becomes a longer pendulum", "Here length along the ruler plays the part of time. The ruler has not changed, so the half swing has just as much time as before."],
    ["It swings faster, and just as wide", "A larger push is like stronger gravity, so faster is half right. But then the half swing would be over before the end of the ruler."],
    ["It swings wider", "Right. A larger push is like stronger gravity, so a small half swing would end too soon. Only a wide one takes long enough to fill the whole ruler. So the ruler bows out more."],
  ]),
  ask("Press on both ends of a thin ruler. At first nothing, then suddenly it bows out. Why?", 0, [["Beyond a certain force, bending costs less than squeezing", "Right. This is buckling. Thin columns fail this way long before they are crushed."], ["The ruler becomes tired", "It would do the same on the first try, and it springs back when you let go."], ["Your hands push unevenly", "Uneven hands decide to which side it goes. But a perfect machine finds the same limit."]]),
  number("A thin rod buckles when you push its ends with 200 N. With what force does a rod of the same kind buckle if it is twice as long?", 50, "N", "The force goes as 1/L².", "200 ÷ 4 = 50 N. So tie a long thin column to something in the middle, and it can carry four times as much. It must then buckle in two half waves in place of one."),
], [
  "Stress is force per area, strain is stretch per length, and for small loads stress = Y × strain.",
  "With Poisson's ratio σ, Y gives every other stiffness: K = Y/(3 (1 − 2σ)) and μ = Y/(2 (1 + σ)).",
  "Things with σ near ½, like rubber, change shape easily but not volume.",
  "Waves in a solid run at the square root of stiffness divided by density.",
  "Twisting stiffness grows as the radius to the fourth power, bending stiffness as thickness cubed.",
  "In bending, the material far from the middle does the work. So beams look like an I.",
  "A thin column buckles suddenly, at F = π² Y I/L².",
  "Here the solid was one smooth stuff, pulled in simple ways. Next we ask what happens at each point in it, and what its atoms do.",
]);
