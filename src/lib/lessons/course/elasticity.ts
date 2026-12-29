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

export const LESSON = lesson("elasticity", "Stretch and bend", "Why is a thick shelf so much stiffer than a thin one?", "Learn elasticity: how two numbers describe stretching, squeezing, shearing and twisting, how sound runs through a rod, why beams have the shape of an I, and why columns suddenly buckle.", 131, [
  read("Everything gives a little",
    "Lay a thin board across two chairs, sit on it, and it sags alarmingly. Try it with a board twice as thick and you'll hardly see it move. It isn't twice as stiff, though. It's eight times as stiff. Why eight?",
    "To answer that, we have to understand what a load does to solid things. They all change shape under it, at least a little. A steel bridge sags when you walk onto it and comes back up when you step off. Even a fly bends it, though you'd need a very fine instrument to notice. Anything that springs back like this when the load is gone is called elastic.",
    "The simplest load is a straight pull, so we'll start there. As long as the pull is small, the stretch is proportional to it: pull twice as hard and you get twice the stretch. Robert Hooke found this around 1660, and it's called Hooke's law.",
    "But the amount of stretch also depends on what you're pulling. A long wire stretches more than a short one, and a thick wire stretches less than a thin one, even if they're made of the same steel. We'd like a number that describes the steel itself, whatever its shape."),
  read("Get rid of the size",
    "First let's get rid of the length. Hang two identical rods end to end and pull with a force F, as on the left. Both rods feel the full force, because the upper one has to hold up whatever is pulling on the lower one. If each gets 1 mm longer, the pair gets 2 mm longer. So twice the length gives twice the stretch, and what stays the same is the stretch divided by the length, ΔL/L. That's called the strain.",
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
    "Now the thickness. Put the two rods side by side, as on the right, and they share the load, so it takes twice the force to stretch them by the same 1 mm. Twice the area needs twice the force, and what stays the same is the force divided by the area, F/A. That's called the stress. With these two, Hooke's law no longer mentions the size of the rod:",
    "F/A = Y ΔL/L",
    "Stress is proportional to strain, and the constant Y, called Young's modulus, tells you how stiff the material is. A strain is just a ratio with no units, so Y has the units of stress, newtons per square meter, which are also called pascals (Pa). For steel, Y is about 200 billion pascals, or 200 GPa. For glass it's about 70 GPa, for wood along the grain about 10, and for soft rubber less than 0.01.",
    "To get a feeling for 200 GPa, suppose you want to stretch a steel wire by one part in a thousand. That takes a thousandth of Y, which is 200 million newtons on every square meter, or 200 newtons on every square millimeter. So for a wire with a cross section of 1 square millimeter, you have to hang about 20 kg on it, and all that weight makes a meter of the wire just 1 mm longer."),
  work("Work one through: your thighbone", ["Your bones give a little too. Suppose a load of 600 N, about the weight of a person, presses on a thighbone. The bone is 0.45 m long, and the hard part of its cross section has an area of about 4 square cm, or 4 × 10⁻⁴ m². Along its length, bone has Y = 1.8 × 10¹⁰ Pa. How much shorter does it get?"], [
    ["Stress = 600/(4 × 10⁻⁴) = 1.5 × 10⁶ Pa", "We start with the stress, because the material only knows about the force on each bit of its area."],
    ["Strain = 1.5 × 10⁶/(1.8 × 10¹⁰) = 8.3 × 10⁻⁵", "Stress is Y times strain, so dividing by Y gives the strain. Every piece of the bone gets shorter by about 83 parts in a million."],
    ["ΔL = 8.3 × 10⁻⁵ × 0.45 = 3.7 × 10⁻⁵ m", "The strain tells us how much each meter shrinks, so we multiply by the length of the bone.", "The strain is only a ratio. How do you get the actual change in length?"],
    ["ΔL = F L/(A Y)", "This is what we just did, written as one formula. It works for pushing as well as for pulling."],
  ], "That's 0.037 mm. So your thighbone really does get shorter when you stand up, but by less than the width of a hair."),
  number("A steel wire is 2 m long, with a cross section of 1 square mm, which is 10⁻⁶ m². You hang 10 kg on it, so the force is about 100 N. By how many millimeters does it stretch?", 1, "mm", "Find the stress first, then the strain, then the stretch. For steel, Y = 2 × 10¹¹ Pa.", "100 × 2 ÷ (10⁻⁶ × 2 × 10¹¹) = 0.001 m, which is 1 mm. The stress is 100 million pascals. Depending on the steel, a wire can take two to ten times that before it gives way."),
  read("Thinner as it gets longer",
    "When you stretch a rubber band, it also gets thinner. Nearly every material does this, and for small stretches it follows a simple rule: the width w and the height h shrink in proportion to the stretch.",
    "Δw/w = Δh/h = −σ ΔL/L",
    { kind: "free", shows: "A band in space that is pulled to the right. Dotted lines show it before: length L, width w and height h. Now it is longer by ΔL, and both narrower and lower", view: { turn: 24, lift: 24 }, rough: "Drawn for rubber, with changes much too large.", parts: [
      ...faces([0, -0.68, -0.51], [5.2, 0.68, 0.51]),
      { line: [[0, -0.8, -0.6], [4, -0.8, -0.6], [4, -0.8, 0.6], [0, -0.8, 0.6]], closed: true, dash: true, tone: "ink" }, { line: [[4, -0.8, -0.6], [4, 0.8, -0.6], [4, 0.8, 0.6], [4, -0.8, 0.6]], closed: true, dash: true, tone: "ink" }, { line: [[0, -0.8, 0.6], [0, 0.8, 0.6], [4, 0.8, 0.6]], dash: true, tone: "ink" },
      { span: [[0, -0.8, -0.6], [4, -0.8, -0.6]], away: -14, label: "L", side: "below" }, { line: [[4, -0.68, -0.51], [5.2, -0.68, -0.51]], weight: "thick", tone: "orange", label: "ΔL", side: "below" },
      { span: [[0, -0.8, -0.6], [0, -0.8, 0.6]], away: 12, label: "h", side: "left" }, { span: [[0, -0.8, 0.6], [0, 0.8, 0.6]], away: 10, label: "w", side: "left" },
      { arrow: [[5.2, 0, 0], [6.6, 0, 0]], tone: "blue", label: "pull", side: "above" },
    ] },
    "The minus sign is there because the sides shrink when the length grows. The number σ (sigma) is called Poisson's ratio, and it tells you how strong the effect is. It's about 0.3 for steel, 0.2 for glass, almost 0.5 for rubber, and nearly zero for cork. So if you stretch a glass rod by 10 parts in a million, its width and its height each shrink by 2 parts in a million. The drawing shows a piece of rubber, with a dotted box for its shape before the pull.",
    "We'll also want to know what happens to the volume, and for small changes that's easy, because the changes of the three sides just add. For example, if you take 1% off each side of a box, you're left with 0.99 × 0.99 × 0.99 = 0.970 of the volume, so you've lost 3%."),
  read("Two numbers are enough",
    "You might expect to need a new number for every new way of deforming something: one for squeezing it, one for twisting it, one for bending it. But if a material is the same in all directions, Y and σ are enough. Everything else in this lesson can be worked out from those two.",
    "What makes this possible is that everything is proportional. If 100 N stretches a rod by 1 mm, then another 50 N stretches it by another half millimeter, and it would do the same if the first 100 N weren't there. So when several forces act at once, we can work out what each one does alone and add up the results. That's superposition, and we'll use it to build complicated loads out of simple pulls and pushes."),
  ask("You pull a steel rod (σ = 0.3) and it gets 1 part in 1,000 longer. What happens to its volume?", 2, [
    ["It stays the same, because the rod gets thinner to make up for it", "It does get thinner, but its width and height each shrink by only 0.3 parts in 1,000. Together that makes up for 0.6 of the stretch, not all of it."],
    ["It shrinks, because pulling makes the rod thin", "The thinning takes away only 0.6 parts in 1,000, while the stretching adds 1."],
    ["It grows a little", "Right. The length adds 1, and the two sides take away 0.3 each, so the volume grows by 0.4 parts in 1,000. In general it grows by (1 − 2σ) times the strain. For rubber σ is close to 0.5, so that's almost zero and the volume hardly changes."],
  ]),
  work("Squeezed from all sides", ["Let's try superposition on a block that has sunk deep into the sea, where the water presses on every face with the same pressure p. How much does the block shrink? We'll take the three pairs of faces one at a time, and at first we'll only watch the length and ask by what fraction it changes.", {
    kind: "free", shows: "A block that is pressed on all its faces", alt: "A block in space with an arrow p pushing on the middle of each face: two on the ends, two from front and back, two from the top and the bottom. Its long edge is marked length.", view: { turn: 27, lift: 22 }, parts: [
      { arrow: [[0, 2.1, 0], [0, 0.9, 0]], tone: "blue", name: "front and back" },
      ...faces([-1.5, -0.9, -0.9], [1.5, 0.9, 0.9]),
      // These two press on sides that cannot be seen. They end at the outline, so that their heads show.
      { arrow: [[-3.2, 0, 0], [-2, 0, 0]], tone: "orange", name: "ends" }, { arrow: [[0, 0, -2.55], [0, 0, -1.35]], tone: "purple", name: "top and bottom" },
      { arrow: [[2.7, 0, 0], [1.5, 0, 0]], tone: "orange", label: "p", name: "ends" }, { arrow: [[0, -2.1, 0], [0, -0.9, 0]], tone: "blue", label: "p", name: "front and back" }, { arrow: [[0, 0, 2.1], [0, 0, 0.9]], tone: "purple", label: "p", name: "top and bottom" },
      { line: [[-1.5, -0.9, 0.9], [1.5, -0.9, 0.9]], weight: "thick", label: "length", side: "above", name: "length" },
    ],
  }], [
    ["Push on the two ends: shorter by p/Y", "The stress is the pressure p, and dividing by Y gives the strain.", point("ends", "length")],
    ["Push on front and back: longer by σ p/Y", "This pair squeezes the block from front to back by p/Y. When something gets shorter in one direction it bulges in the others, by σ times as much, and the length is one of those other directions.", point("front and back", "length")],
    ["Push on top and bottom: longer by σ p/Y", "The same thing happens when the block is squeezed from top to bottom.", point("top and bottom", "length")],
    ["The length shrinks by the fraction (p/Y)(1 − 2σ)", "We subtract the two small gains from the loss.", "What do you get for the length when all three pairs push at once?", point("ends", "front and back", "top and bottom", "length")],
    ["The volume shrinks by 3 (p/Y)(1 − 2σ)", "The pressure is the same all around, so the width and the height shrink by the same fraction as the length. For small changes the three just add."],
    ["K = Y / (3 (1 − 2σ))", "We define K by saying that p is K times the fraction of the volume that's lost. When we divide p by that fraction, p cancels."],
  ], "K is called the bulk modulus. It tells you how hard it is to compress a material from all sides, and we got it from Y and σ without any new measurement."),
  read("How large can σ be?",
    "Look at what the formula says when σ gets close to ½. Then 1 − 2σ is almost zero, so K becomes enormous compared with Y. Rubber is like that. You can stretch it with your fingers, but compressing it is about as hard as compressing water.",
    "Could σ be bigger than ½? Then K would be negative, and a block would swell when you pressed on it. While it swelled it would push the water back and do work for you, even though you hadn't put any energy in. You could run an engine on that for free, and nature doesn't allow it. So ½ is the limit."),
  number("Steel has Y = 200 GPa and σ = 0.3. What is its bulk modulus K, in GPa?", 167, "GPa", "Work out 1 − 2σ first, and then use K = Y/(3 (1 − 2σ)).", "1 − 0.6 = 0.4, and 200 ÷ (3 × 0.4) = 167 GPa. At the bottom of the deepest ocean the pressure is about 0.11 GPa, so even there a block of steel loses only 0.07% of its volume."),
  read("Pushed out of square",
    "There's another way to deform something. Lay a thick book on the table and push its top cover sideways. The pages slide over each other, and the square end of the book leans over, as on the left. This is called shear. A solid can be sheared too, and we'd like to know how stiff it is against that.",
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
    "It turns out that a shear is really a pull and a push in disguise. To see that, take a square block, as on the right. Pull on its top and bottom with a stress S, and press on its left and right sides with the same stress S. The pull makes it taller by S/Y, and the push from the sides makes it bulge upward by another σ S/Y. So the height grows by the strain e = (1 + σ) S/Y, and by the same reasoning the width shrinks by e.",
    "That doesn't look like shear, because all the corners of the block are still right angles. To find the shear, we have to look at lines that run at a slant across the block."),
  work("The square inside", ["Before we pull, draw a smaller square on the block, standing on one corner, so that its sides run at 45 degrees. That's the dotted square in the drawing. What happens to its right angles? Let's follow the blue side, which goes 1 unit across and 1 unit up.", {
    kind: "free", shows: "A square that stands on one corner, dotted. After the pull it is narrower and taller, and both sides at its lowest corner are steeper than before", rough: "The change e is drawn much too large.",
    points: { O: [0, 0], P: [1, 1], T: [0, 2], Q: [-1, 1], P2: [0.8, 1.2], T2: [0, 2.4], Q2: [-0.8, 1.2] }, parts: [
      { line: [[-1, 0], [1, 0], [1, 2], [-1, 2]], closed: true, fill: true, tone: "quiet", weight: "none", name: "block" },
      { line: "O P2 T2 Q2", closed: true, fill: true, tone: "gold", name: "after" }, { line: "O P T Q", closed: true, dash: true, tone: "ink", name: "before" }, { line: "O P", tone: "blue", weight: "thick", name: "side" },
      { line: [[0, 0], [0.8, 0]], tone: "purple", label: "1 − e", side: "below", name: "steps" }, { line: [[0.8, 0], [0.8, 1.2]], tone: "purple", label: "1 + e", side: "right", name: "steps" },
      { arrow: "P P2", tone: "orange", label: "√2 e", side: "right", name: "moved" }, { angle: "P O P2", label: "e", name: "turned", out: 1.5 }, { angle: "Q O Q2", label: "e", name: "other", out: 1.5 },
    ],
  }], [
    ["After the pull: 1 − e across and 1 + e up", "The whole block gets narrower by the fraction e and taller by the fraction e, and whatever we've drawn on it changes with it.", point("+after", "+steps", "side")],
    ["Its end has moved by √2 e", "The end moves e to the left and e up, and by Pythagoras that's a distance of √(e² + e²) = √2 e. That motion, up and to the left, is at right angles to the side, which runs up and to the right.", point("+moved", "side")],
    ["The side has turned by the angle e", "For a small turn, the angle in radians is the sideways distance divided by the length. The side is √2 long, and √2 e/√2 = e.", "By what angle has the side turned?", point("+turned", "side", "moved")],
    ["θ = 2 e = 2 (1 + σ) S/Y", "The other side at the bottom corner turns by e as well, in the opposite direction, because it gets steeper too. The angle between them has changed by both together, and we'll call that change θ (theta).", point("turned", "+other", "before", "after")],
  ], "So the little square isn't a square anymore. Its corners have been pushed out of their right angles, just like the end of the book."),
  read("What the inner square feels",
    "So the inner square is deformed like something that's been sheared. Does it also feel the forces of a shear? To find out, imagine cutting off the upper right corner of the big block along one of the slanted sides. The corner is pulled up on its top edge and pushed to the left on its right edge, equally hard. Those two forces add up to the purple arrow, which points exactly along the cut. The rest of the block has to balance it with the blue arrow, which runs along the cut too. Nothing pulls the cut open and nothing presses it together. The two sides are only trying to slide past each other.",
    { kind: "free", shows: "The upper right corner of a block, cut off along a slanted line. 100 N pull its top edge up, 100 N push its right edge to the left. Together they are 141 N up and to the left, along the cut. The rest of the block holds against it with 141 N down and to the right", parts: [
      { line: [[-1.2, 2], [0, 2], [2, 0], [2, -1.2], [-1.2, -1.2]], closed: true, fill: true, tone: "quiet", weight: "none" }, { text: "the rest", at: [-0.1, -0.35] },
      { line: [[0, 2], [2, 2], [2, 0]], closed: true, fill: true, tone: "gold" },
      { arrow: [[1, 2], [1, 3.3]], tone: "orange", label: "100 N", side: "right" }, { arrow: [[3.3, 1], [2, 1]], tone: "orange", label: "100 N", side: "above" },
      { arrow: [[1.95, 0.65], [0.65, 1.95]], tone: "purple", label: "141 N", side: "right" }, { arrow: [[0.1, 1.4], [1.4, 0.1]], tone: "blue", label: "141 N", side: "left" },
    ] },
    "How big is that sliding stress? Say each edge of the corner has an area of 1 square meter and S is 100 N per square meter. Two forces of 100 N at right angles add up to √2 × 100 = 141 N. But the slanted cut is also √2 times as long as an edge, so its area is 1.41 square meters, and 141 divided by 1.41 is 100 again. The sliding stress along the cut is just S."),
  read("The stiffness against shear",
    "Now we have both halves of the answer. A shear stress S has changed the corners of the inner square by the angle θ. The stiffness against shear is called μ (mu), and we define it by saying that the stress is μ θ. Since θ = 2 (1 + σ) S/Y, we divide S by that, and S cancels:",
    "μ = Y / (2 (1 + σ))",
    "This is the shear modulus, and for steel it's 200/2.6 = 77 GPa. For ordinary materials it lies between a third of Y, when σ is ½, and half of Y, when σ is 0. A liquid at rest has μ = 0. It can't resist a steady shear at all, which is really what we mean when we call something a liquid.",
    "Could σ be negative? This formula allows it down to −1. Below that μ would be negative, so the slightest slant would push itself further and the solid would tear itself out of shape. Materials with a negative σ really exist. Some foams have folded cells that open up when you pull on them, so they get longer and fatter at the same time."),
  number("Glass has Y = 70 GPa and σ = 0.2. How stiff is it against shear? Give μ in GPa.", 29.2, "GPa", "Use μ = Y/(2 (1 + σ)), and work out the bracket first.", "70 ÷ (2 × 1.2) = 29 GPa. That's 0.42 of Y, between a third and a half, as it should be. Notice that nobody had to shear the glass to find this out."),
  read("Held at the sides",
    "So far the sides of our block have been free to move. What if they aren't? Think of a thin layer of glue between two steel plates. When you pull the plates apart, the glue would like to get narrower as it stretches, but it's stuck to the steel, and the steel won't let it.",
    "So the steel has to be pulling outward on the glue to keep it wide. By Poisson's rule, those sideways pulls make the glue thinner in the direction we're stretching it, so they work against us, and we have to pull harder to get the same stretch. How much harder?"),
  work("How much harder you must pull", ["Let S be the stress we pull with, and T the stress that holds each pair of sides in place. We don't know T yet, but we know what it does: it keeps the width from changing. That's enough to find it.", {
    kind: "free", shows: "A block that is pulled on all its faces", alt: "A block in space that is pulled outward on all its faces: with S on the two ends, along its length, and with T on the other two pairs of sides.", view: { turn: 27, lift: 22 }, parts: [
      { arrow: [[-1.5, 0, 0], [-3.1, 0, 0]], tone: "orange", name: "S" }, { arrow: [[0, 0.9, 0], [0, 2.3, 0]], tone: "blue", name: "T, T on the width" }, { arrow: [[0, 0, -0.9], [0, 0, -1.9]], tone: "blue", name: "T, the other T" },
      ...faces([-1.5, -0.9, -0.9], [1.5, 0.9, 0.9]),
      { arrow: [[1.5, 0, 0], [3.1, 0, 0]], tone: "orange", label: "S" }, { arrow: [[0, -0.9, 0], [0, -1.9, 0]], tone: "blue", label: "T", name: "T, T on the width" }, { arrow: [[0, 0, 0.9], [0, 0, 1.9]], tone: "blue", label: "T", name: "T, the other T" },
      { line: [[-1.5, -0.9, -0.9], [1.5, -0.9, -0.9]], weight: "thick", label: "length", side: "below", name: "length" }, { line: [[1.5, -0.9, -0.9], [1.5, 0.9, -0.9]], tone: "purple", weight: "thick", label: "width", side: "below", name: "width" },
    ],
  }], [
    ["Width: T − σ T − σ S = 0", "All three stresses affect the width. The T along the width makes it grow, while the other T and our own S each make it shrink by σ times as much. The total has to be zero. Every strain here has the same 1/Y in it, so we've multiplied that away.", point("width", "T", "S")],
    ["T = σ S/(1 − σ)", "Collect the two T terms to get T (1 − σ) = σ S, and divide."],
    ["Length: Y ΔL/L = S − 2 σ T", "Now we can look at the length. S stretches it, and the pulls on the two pairs of sides each take a little of that back.", point("length", "S", "T")],
    ["Y ΔL/L = S (1 − σ − 2 σ²)/(1 − σ)", "We put in the T we just found, which turns 2 σ T into 2 σ² S/(1 − σ). To subtract that from S, we write S as S (1 − σ)/(1 − σ), so both have the same denominator."],
    ["1 − σ − 2 σ² = (1 + σ)(1 − 2σ)", "You can check this by multiplying out the right side: 1 − 2σ + σ − 2 σ².", "Can the bracket 1 − σ − 2 σ² be written as a product?"],
    ["F/A = Y (1 − σ) / ((1 + σ)(1 − 2σ)) × ΔL/L", "Now we solve for S, which is the force on each unit of area, F/A."],
  ], "For steel, with σ = 0.3, the new factor is 0.7/(1.3 × 0.4) = 1.35. Just holding the sides makes the steel 1.35 times as stiff."),
  read("Soft rubber, stiff pads",
    "For steel that's a modest change, but look at the 1 − 2σ in the denominator. For rubber it's nearly zero. If σ = 0.499, it's only 0.002, and holding the sides makes the rubber 167 times as stiff.",
    "It makes sense if you remember that rubber changes its shape easily but not its volume. A rubber cord can get longer by getting thinner. A wide, thin pad stuck between two steel plates has nowhere to go, so squeezing it means compressing the rubber itself, and that's very hard. Bridges and tall buildings stand on pads like that. The pads let them move sideways, but they hardly sink at all."),
  ask("The rubber pads under a bridge are not one thick block. They are a stack of thin rubber layers with steel sheets glued between them. Why?", 0, [
    ["The steel keeps the rubber from bulging out sideways", "Right. A thick block could get shorter by getting fatter, but a thin layer glued to steel can't, so it hardly gives under the weight. Each layer can still be sheared, though, so the bridge is free to move sideways when it warms up or when the ground shakes."],
    ["The steel sheets carry the weight so that the rubber doesn't have to", "The layers lie on top of each other, so every one of them carries the full weight, rubber and steel alike."],
    ["The steel makes the stack stiff in every direction", "The rubber between the sheets shears as easily as before, and that's exactly what the engineers want."],
  ]),
  graph("Two numbers make all the rest", "Here are all three stiffnesses, compared with Y. Move σ from cork, at 0, through glass and steel to rubber, near 0.5.", "squash", "As σ grows, shearing gets a little easier, but the other two curves shoot up near 0.5, because both of them ask the material to change its volume. All of it comes from the same Y and σ. An engineer can measure any two of these numbers and calculate the others."),
  read("Twist a rod",
    "Now that we know about shear, we can work out what happens when you twist something. Hold one end of a round rod and turn the other end through an angle φ (phi), measured in radians. What torque does that take? It's easiest to think of the rod as a lot of thin tubes, one inside the other.",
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
    "Take the tube with radius r and paint a straight line along it, the dotted line in the drawing. When you twist the rod, one end of the line stays put and the other gets carried around the rim by a distance r φ. If the rod has length L, the line now slants by the angle θ = r φ/L, like the orange one. For example, turn the end of a rod 1 m long by 0.1 radians, and a line 1 cm from the axis moves 1 mm at its end, so its slant is 0.001. And a slant like that is a shear, which we already know how to handle."),
  work("Add up the tubes", ["We'll find the torque for one thin tube and then add up all the tubes. In the drawing we're looking straight at the end of the rod.", {
    kind: "free", shows: "The round end of a rod with the outer radius a. A thin ring in it has the radius r and the thickness Δr. Small arrows on the ring show the force, which runs around the axis", parts: [
      { circle: [0, 0], r: 2.5, fill: true, tone: "quiet", name: "whole" }, { circle: [0, 0], r: 1.75, fill: true, tone: "orange", weight: "thin", name: "ring" }, { circle: [0, 0], r: 1.4, fill: true, tone: "quiet", weight: "thin", name: "ring" },
      ...[45, 135, 225, 315].map((a): Part => ({ arc: [0, 0], r: 1.575, from: a - 22, to: a + 22, tip: true, tone: "blue", weight: "normal", name: "force", ...(a === 135 && { label: "force", side: "left" as const }) })),
      { dot: [0, 0] }, { line: [[0, 0], [1.4, 0]], label: "r", side: "above", name: "r" }, { line: [[0, 0], [0, -2.5]], tone: "purple", label: "a", side: "right", name: "a, whole" },
      { span: [[1.4, 0], [1.75, 0]], label: "Δr", tone: "orange", side: "right", name: "ring" },
    ],
  }], [
    ["Force on each square meter: μ r φ/L", "The shear stress is μ times the slant θ = r φ/L. It acts sideways, around the axis.", point("force")],
    ["Area of the ring: 2π r Δr", "The end of the tube is a thin ring. Its area is its circumference, 2π r, times its thickness, Δr.", point("ring", "r")],
    ["Torque of this ring: 2π μ (φ/L) r³ Δr", "Stress times area is the force, and the force times its lever arm r is the torque. That makes three factors of r: one because the outer tubes are sheared more, one because they contain more material, and one because they have a longer lever.", point("force", "r")],
    ["The sum of r³ Δr is a⁴/4", "We add up all the rings from the center out to the outer radius a. That's the area under the curve r³, and since the slope of r⁴/4 is r³, the area is a⁴/4.", point("whole", "ring")],
    ["torque = π μ a⁴ φ / (2 L)", "We multiply 2π μ φ/L by a⁴/4, and 2π/4 is π/2.", "What do you get for the whole rod?"],
  ], "The stiffness goes as the fourth power of the radius, so a rod that's twice as thick is sixteen times as hard to twist."),
  read("The outer rings do the work",
    "Since the outer rings do nearly all the work, a drive shaft doesn't need its middle. Drill it out to half the radius, and you've removed a quarter of the steel but lost only (½)⁴ of the stiffness, which is one part in sixteen.",
    "The fourth power works just as dramatically in the other direction. A quartz fiber a few thousandths of a millimeter thick twists at the slightest touch. With fibers like that, people have measured the gravity between two balls of metal."),
  number("A steel rod 2 mm thick needs a torque of 0.01 N·m to turn its end by a certain angle. What torque does a rod of the same length but 6 mm thick need for the same angle?", 0.81, "N·m", "It's three times as thick, and the torque goes as the fourth power of the thickness.", "3 × 3 × 3 × 3 = 81, and 81 × 0.01 = 0.81 N·m."),
  read("Knock on the end",
    "So far everything has been standing still. Now hit one end of a long steel rod with a hammer. The far end doesn't move right away, because each piece of the rod has to push the next one. A squeeze travels down the rod, and we'd like to know how fast.",
    "Let u be the distance that the material at position x has moved. If u is the same everywhere, the whole rod has just shifted and nothing is squeezed. What matters is how u differs from place to place. In the drawing, the near end of a 1 m piece has moved 3 mm and its far end only 2 mm, which makes the piece 1 mm shorter than it was. So the strain is the change of u along the rod, ∂u/∂x, and it's negative where the rod is squeezed.",
    { kind: "free", shows: "A long rod before a hammer hits its left end, and a moment after. A piece of it 1 m long has moved to the right, its near end by 3 mm and its far end by 2 mm, so now the piece is shorter", rough: "The moves are drawn much too large.", parts: [
      { line: [[0, 2], [7.4, 2], [7.4, 2.6], [0, 2.6]], closed: true, fill: true, tone: "quiet", weight: "thin" }, { line: [[2, 2], [5, 2], [5, 2.6], [2, 2.6]], closed: true, fill: true, tone: "blue" }, { span: [[2, 2.6], [5, 2.6]], away: 12, label: "1 m", side: "above" },
      { line: [[1.15, 0], [7.4, 0], [7.4, 0.6], [1.15, 0.6]], closed: true, fill: true, tone: "quiet", weight: "thin" }, { line: [[2.9, 0], [5.6, 0], [5.6, 0.6], [2.9, 0.6]], closed: true, fill: true, tone: "orange" }, { arrow: [[-0.3, 0.3], [1.15, 0.3]], weight: "thick", label: "hit", side: "above" },
      { line: [[2, 2], [2, -0.55]], dash: true, tone: "quiet" }, { line: [[5, 2], [5, -0.55]], dash: true, tone: "quiet" }, { line: [[2.9, 0], [2.9, -0.55]], dash: true, tone: "quiet" }, { line: [[5.6, 0], [5.6, -0.55]], dash: true, tone: "quiet" },
      { arrow: [[2, -0.5], [2.9, -0.5]], tone: "purple", label: "3 mm", side: "below" }, { arrow: [[5, -0.5], [5.6, -0.5]], tone: "purple", label: "2 mm", side: "below" },
    ] }),
  work("The force on one slice", ["We can do what we did for sound in air: pick out a thin slice, of thickness Δx, and use force = mass × acceleration. The rod has the cross section A and the density ρ (rho).", {
    kind: "free", shows: "A piece of a long rod, seen from the side. A thin slice of it lies between the place x and the place x + Δx. The rod on its left pulls it back, and the rod on its right pulls it forward a little harder", rough: "The slice is drawn much too thick.", parts: [
      { line: [[0, 0], [8, 0], [8, 1.6], [0, 1.6]], closed: true, fill: true, tone: "quiet", weight: "none", name: "rod" }, { line: [[0, 0], [8, 0]], tone: "quiet", name: "rod" }, { line: [[0, 1.6], [8, 1.6]], tone: "quiet", name: "rod" },
      { line: [[3.4, 0], [4.5, 0], [4.5, 1.6], [3.4, 1.6]], closed: true, fill: true, tone: "orange", name: "slice" }, { span: [[3.4, 1.6], [4.5, 1.6]], away: 12, label: "Δx", side: "above", name: "slice" },
      { line: [[3.4, 0], [3.4, -0.45]], dash: true, tone: "quiet", name: "x" }, { text: "x", at: [3.4, -0.75], name: "x" },
      { arrow: [[3.4, 0.6], [2, 0.6]], tone: "blue", label: "back", side: "above", name: "back" }, { arrow: [[4.5, 0.6], [6.4, 0.6]], tone: "purple", label: "forward", side: "above", name: "forward" },
    ],
  }], [
    ["Force at the place x: A Y ∂u/∂x", "The stress is Y times the strain, and multiplying by the area gives the force.", point("back", "x")],
    ["On the slice: A Y (∂²u/∂x²) Δx", "The rod on the right pulls the slice forward and the rod on the left pulls it back, so what counts is the difference between the two forces. That's how much A Y ∂u/∂x changes over the distance Δx, which is its slope times Δx. Since ∂u/∂x is already a slope, we end up with the slope of a slope.", point("+forward", "back", "slice")],
    ["Mass of the slice: ρ A Δx", "This is the density times the volume of the slice.", point("slice")],
    ["ρ A Δx ∂²u/∂t² = A Y (∂²u/∂x²) Δx", "Now we set mass times acceleration equal to the force."],
    ["ρ ∂²u/∂t² = Y ∂²u/∂x²", "A and Δx appear on both sides, so they cancel. The thickness of the rod doesn't matter.", "What cancels here?"],
  ], "We've seen this equation before. It's the wave equation, the same one we found for sound in air."),
  read("How fast the knock runs",
    "For sound in air we had ∂²s/∂t² = c² ∂²s/∂x², where c is the speed of the wave. If we divide our equation by ρ, then Y/ρ sits where c² was, so the speed is √(Y/ρ). That's reasonable. In a stiff material each piece pushes hard on the next one, so the wave runs fast. In a dense material each piece is slow to get moving, and that holds the wave back.",
    "For steel, Y is 2 × 10¹¹ Pa and the density is 7,850 kg per cubic meter. Dividing gives about 25 million, and its square root is about 5,000 meters per second (5,050, to be more precise). So a knock runs through a kilometer of thin steel rod in a fifth of a second."),
  work("Send a twist along", ["Instead of hitting the end of the rod, you could give it a sudden twist, and the twist would travel down the rod too. To find its speed we follow a slice again, but now the slice turns, so we use torque = moment of inertia × angular acceleration. Let φ be the angle the rod has turned at position x."], [
    ["Torque at the place x: (π/2) μ a⁴ ∂φ/∂x", "This is the formula for the twisted rod. There we had φ/L, the twist per meter, and when the twist varies along the rod that becomes ∂φ/∂x."],
    ["On the slice: (π/2) μ a⁴ (∂²φ/∂x²) Δx", "Just as before, what counts is the torque on one side of the slice minus the torque on the other."],
    ["Moment of inertia: ½ × ρ π a² Δx × a² = (π/2) ρ a⁴ Δx", "The slice is a disk, and a disk has a moment of inertia of ½ × mass × radius². Its mass is ρ times its volume, π a² Δx.", "What is the moment of inertia of the slice?"],
    ["ρ ∂²φ/∂t² = μ ∂²φ/∂x²", "When we set the two equal, π/2, a⁴ and Δx all cancel, so once again the thickness of the rod doesn't matter."],
    ["The speed is √(μ/ρ), only 3,100 m/s for steel", "It's the same wave equation, with μ where Y used to be. 77 billion divided by 7,850 is 9.8 million, and the square root of that is about 3,100."],
  ], "This is a shear wave. It's slower than the squeeze because μ is smaller than Y: a solid gives way to shear more easily."),
  read("A squeeze in a big block",
    "A squeeze travels faster through a big block of steel than along a thin rod. The rod can bulge at the sides while it's being squeezed, which makes it a little softer. Deep inside a block there's steel all around, and it keeps the sides from moving.",
    "That's the case we worked out for the glue, a material held at its sides. For steel that made it 1.35 times as stiff, and since the speed goes as the square root of the stiffness, the wave is 1.16 times as fast. In a big block it runs at about 5,900 m/s."),
  number("A glass rod has Y = 7 × 10¹⁰ Pa and a density of 2,500 kg/m³. How fast does a knock run along it, in m/s?", 5290, "m/s", "Take the square root of Y divided by the density.", "7 × 10¹⁰ ÷ 2,500 = 28 million, and the square root of that is about 5,290 m/s. That's more than 15 times the speed of sound in air. Glass is 2,000 times as dense as air, which ought to make it slower, but it's so much stiffer that it wins easily."),
  read("Bend a beam",
    "Now we're ready for the shelf. When you bend a bar, the outside of the curve gets stretched and the inside gets squeezed. Somewhere in between there must be a layer that keeps its original length. It's called the neutral layer, and it's the dotted line in the drawing.",
    { kind: "free", shows: "A bar bent into an arc, with the center of its circle below. Its outer side on top is stretched, its inner side is squeezed. In the middle runs the dotted neutral layer, at the distance R from the center", parts: [
      { line: [...bow(4.7, 118, 62), ...bow(3.5, 62, 118)], closed: true, fill: true, tone: "gold", weight: "none" },
      { line: bow(4.7, 118, 62), tone: "orange", weight: "thick", label: "stretched", side: "above" }, { line: bow(3.5, 118, 62), tone: "blue", weight: "thick", label: "squeezed", side: "below" }, { line: bow(4.1, 118, 62), dash: true, weight: "normal" },
      { dot: [0, 0], label: "center", side: "left" }, { line: ["center", [1.925, 3.62]], tone: "purple", label: "R", side: "right" },
    ], points: { center: [0, 0] } },
    "If the top and bottom halves of the bar have the same shape, the neutral layer runs exactly through the middle, because the pulls on one side have to balance the pushes on the other. We'll describe the bend by its radius R, as if the bar were part of a big circle, so a sharper bend means a smaller R. What torque does it take to hold the bar in that shape?"),
  work("How hard is it to bend?", ["We'll look at one thin layer, at a height y above the neutral one, and then add up all the layers.", {
    kind: "free", shows: "A piece of a bent bar", alt: "A piece of the bent bar between two lines from the center. The dotted neutral layer has the radius R, and an orange layer lies y farther out.", parts: [
      { line: [...bow(4.9, 108, 72), ...bow(3.3, 72, 108)], closed: true, fill: true, tone: "gold", weight: "thin", name: "bar" }, { line: [[0, 0], [-1.51, 4.66]], tone: "quiet", weight: "thin", name: "center" }, { line: [[0, 0], [1.02, 3.13]], tone: "quiet", weight: "thin", name: "center" },
      { line: bow(4.1, 108, 72), dash: true, weight: "normal", name: "neutral" }, { line: bow(4.65, 108, 72), tone: "orange", weight: "thick", name: "layer" },
      { line: [[0, 0], [0, 4.1]], tone: "purple", label: "R", side: "left", name: "R" }, { line: [[0, 4.1], [0, 4.65]], tone: "blue", weight: "thick", label: "y", side: "right", name: "y" }, { dot: [0, 0], name: "center" },
      { arrow: [[1.437, 4.422], [2.67, 4.02]], tone: "blue", label: "pull", side: "above", name: "pull" },
    ],
  }], [
    ["The layer lies on a circle of radius R + y", "The neutral layer has radius R, and this one is y farther from the center.", point("layer", "R", "y")],
    ["Its strain is y/R", "The arcs cover the same angle, so their lengths are in the ratio of their radii, (R + y)/R, which is 1 + y/R. For example, if R is 1 m, a layer 1 cm from the middle is stretched by 1%.", point("layer", "neutral")],
    ["Its stress is Y y/R", "Once again, stress is Y times strain."],
    ["Torque of a strip: Y (y/R) ΔA × y", "A strip of the cross section with a small area ΔA pulls with the force Y (y/R) ΔA. Its lever arm, measured from the neutral layer, is y.", point("+pull", "y")],
    ["bending torque = Y I/R", "Y/R is the same for every strip, so we can take it out of the sum. What's left is the sum of y² ΔA over the whole cross section, and we'll call that I.", "Which part is the same for all the strips?"],
  ], "So the stiffness of a beam is Y times I. Y depends only on what the beam is made of, and I depends only on its shape."),
  read("Why y comes in twice",
    "The y² is the important part. One y is there because a layer farther from the middle gets stretched more, and the other because it has a longer lever. So a strip that's twice as far out counts four times as much.",
    { kind: "free", shows: "The end of a bent bar", alt: "The end of a bent bar, seen from the side. Above the neutral layer the strips are pulled to the right, below it they are pushed to the left, and the arrows grow with the distance from the middle. Both turn the end the same way, with the clock.", parts: [
      { line: [[-2.6, -2], [0, -2], [0, 2], [-2.6, 2]], closed: true, fill: true, tone: "gold", weight: "none" }, { line: [[-2.6, 2], [0, 2], [0, -2], [-2.6, -2]], tone: "ink" }, { line: [[-2.6, 0], [0.4, 0]], dash: true, weight: "normal" },
      ...[0.5, 1, 1.5, 2].flatMap((y): Part[] => [{ arrow: [[0, y], [y, y]], tone: "orange" }, { arrow: [[y, -y], [0, -y]], tone: "blue" }]),
      { text: "pull", at: [1.95, 0.95] }, { text: "push", at: [1.95, -0.95] },
      { span: [[-0.5, 0], [-0.5, 1]], away: 0, label: "y", side: "left" }, { span: [[-1.4, 0], [-1.4, 2]], away: 0, label: "2 y", side: "left" },
      { arc: [0, 0], r: 3, from: 32, to: -32, tip: true, tone: "purple", label: "turns", side: "right", weight: "normal" },
    ] },
    "What about the layers below the neutral one, where y is negative? They push instead of pulling, but they're also on the other side, so they turn the bar in the same direction, as the purple arrow shows. The square takes care of that, because y² is positive either way.",
    "This I has nothing to do with electric current. It's a relative of the moment of inertia, where each bit of mass counts by the square of its distance from the axis. Here each bit of area does."),
  work("I for a plain bar", ["Let's work out I for a plain board with width w and height h. In the drawing we're looking straight at its end, and the dotted line is the neutral layer.", {
    kind: "free", shows: "The end of a bar of width w and height h. A dotted line runs through its middle. A thin layer as wide as the bar lies at the height y above this line and is Δy high", rough: "The layer is drawn much too thick.", parts: [
      { line: [[0, 0], [3.4, 0], [3.4, 1.5], [0, 1.5]], closed: true, fill: true, tone: "gold", weight: "none", name: "upper half" }, { line: [[0, 0], [3.4, 0], [3.4, -1.5], [0, -1.5]], closed: true, fill: true, tone: "gold", weight: "none", name: "lower half" },
      { line: [[0, 0], [0, 1.5], [3.4, 1.5], [3.4, 0]], tone: "gold", name: "upper half" }, { line: [[0, 0], [0, -1.5], [3.4, -1.5], [3.4, 0]], tone: "gold", name: "lower half" },
      { line: [[0, 0.9], [3.4, 0.9], [3.4, 1.1], [0, 1.1]], closed: true, fill: true, tone: "orange", weight: "thin", name: "layer" }, { line: [[0, 0], [3.8, 0]], dash: true, tone: "ink", name: "middle" },
      { arrow: [[1.7, 0], [1.7, 0.9]], tone: "blue", label: "y", side: "right", name: "y" }, { span: [[3.4, 1.1], [3.4, 0.9]], away: 10, label: "Δy", side: "right", tone: "orange", name: "layer" },
      { span: [[0, -1.5], [3.4, -1.5]], away: -12, label: "w", side: "below", name: "w" }, { span: [[0, -1.5], [0, 1.5]], away: 22, label: "h", side: "left", name: "h" },
    ],
  }], [
    ["A thin layer: ΔA = w Δy", "The layer is w wide and Δy high. So we need the sum of y² Δy, and then we multiply by w.", point("layer", "w", "y")],
    ["Upper half: ⅓ (h/2)³ = h³/24", "The sum of y² Δy from the middle up to h/2 is the area under the curve y². The slope of y³/3 is y², so that area is a third of (h/2)³.", point("upper half", "h")],
    ["Both halves: h³/12", "The lower half is the same as the upper half, so it doubles the result.", point("upper half", "lower half", "h")],
    ["I = w h³/12", "Every layer is w wide, so w just multiplies the whole thing.", "How does the width come in?", point("upper half", "lower half", "h", "w")],
  ], "Here's the eight we were looking for. The height comes in cubed: once because the outer layers stretch more, once because they have a longer lever, and once because there are more of them. So a board that's twice as thick is 2 × 2 × 2 = 8 times as stiff, while one that's twice as wide is only twice as stiff."),
  read("A saddle of candy",
    "Poisson's ratio shows up in bending too, and you can see it with a wide, thick strip of gummy candy. Bend the two ends down. The top gets stretched, so it also gets narrower, and the bottom gets squeezed, so it gets wider. The only way the strip can do both is to curl up along its long edges, drawn in orange. If you follow the blue line across the strip, it's lowest in the middle. So the candy curves down along its length and up across its width, like a saddle.",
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
    "We know how stiff a beam is, but how far does it actually sag? Let's start with a beam that has one end fixed in a wall and a weight W hanging from the other. That's called a cantilever, and a balcony is a good example. We'll ignore the weight of the beam itself.",
    { kind: "free", shows: "A beam that sticks out of a wall on the left and sags under a weight W at its right end. The dotted line is the beam without the weight. At the distance x from the wall the beam has gone down by z, and from there to the weight it is L − x", rough: "The sag is drawn much too large.", parts: [
      { ground: [[0, 1.1], [0, -1.6]] }, { line: [[0, 0], [5, 0]], dash: true, tone: "ink" }, { curve: "-0.0312 (2.5 x^2 - x^3 / 6)", from: 0, to: 5, tone: "gold", weight: "thick" },
      { span: [[0, 0], [3, 0]], away: 26, label: "x", side: "above" }, { span: [[3, 0], [5, 0]], away: 26, label: "L − x", side: "above", tone: "blue" }, { line: [[3, 0], [3, -0.562]], tone: "orange", weight: "thick", label: "z", side: "left" },
      { arrow: [[5, -1.3], [5, -2.4]], tone: "purple", label: "W", side: "right" },
    ] },
    "At a distance x from the wall, the weight has a lever arm of L − x, where L is the length of the beam. So the bending torque there is W (L − x). It's largest at the wall, which is where an overloaded beam breaks. Since the bending torque is also Y I/R, we know how sharply the beam is bent at every point: 1/R = W (L − x)/(Y I).",
    "Now we need to get from the bend to the sag z, which is how far the beam has come down at x. Imagine walking once around a circle of radius R. You cover 2π R meters and your direction turns by 2π radians, so it turns by 1/R on every meter. For a beam that's only slightly bent, its direction in radians is practically the same as its slope. So 1/R is how fast the slope changes along the beam, d²z/dx²."),
  work("From the bend to the sag", ["We know how fast the slope changes at every point. If we add up those changes starting from the wall, we get the slope, and if we add up the slope, we get the sag z.", {
    kind: "curves", alt: "Three curves along the beam, from the wall at x = 0 to the end at x = L. The change of the slope is a straight line that starts high at the wall and falls to zero at the end. The slope starts at zero, rises fast and then ever more gently. The sag z starts at zero and level, and grows ever faster.", rough: "Each curve has a scale of its own.",
    x: [0, 1.12], y: [0, 1.12], names: ["", ""], curves: [{ of: "1 - x", to: 1, tone: "blue", name: "change" }, { of: "x - x^2/2", to: 1, tone: "orange", name: "slope" }, { of: "x^2/2 - x^3/6", to: 1, tone: "purple", name: "sag" }], area: { from: 0, to: 0.4 }, ticks: { x: [[0.4, "x"], [1, "L"]] },
    also: [{ text: "change of slope", at: [0.42, 0.88], tone: "blue", name: "change" }, { text: "slope", at: [0.86, 0.59], tone: "orange", name: "slope" }, { text: "z", at: [0.9, 0.2], tone: "purple", name: "sag" }],
  }], [
    ["d²z/dx² = (W/(Y I)) (L − x)", "This is 1/R from the torque of the weight, with the constant part in front.", point("change")],
    ["Slope: (W/(Y I)) (L x − x²/2)", "We add up from the wall, where the beam is level. This is the gold area in the drawing. L is a constant, so it adds up to L x, and x adds up to x²/2, because the slope of x²/2 is x.", point("+slope", "change", "area")],
    ["z = (W/(Y I)) (L x²/2 − x³/6)", "We add up once more. Now x becomes x²/2, and x²/2 becomes x³/6.", point("+sag", "slope")],
    ["At the end: L³/2 − L³/6 = L³/3", "At the end of the beam x = L, and ½ − 1/6 is a third.", "What does the bracket give at x = L?"],
    ["sag at the end = W L³ / (3 Y I)", "Now we put the constant part back in front."],
  ], "The length is cubed as well. One L comes from the lever arm, and the other two come from adding up the bend twice along the beam. A beam twice as long sags eight times as far."),
  read("A shelf on two supports",
    "A shelf usually rests on two supports, with the load somewhere in between. If the load is in the middle, we don't have to start over. Turn the picture upside down, as in the lower drawing. The middle of the shelf is level, just as if it were fixed in a wall, and each half sticks out from there by L/2. What bends each half is the support, which pushes on its end with W/2.",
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
    "So we use the cantilever formula with W/2 in place of W and L/2 in place of L. The cube of L/2 is L³/8, so in the denominator we get 2 × 8 × 3 = 48, and the sag is W L³/(48 Y I).",
    "That's sixteen times less than the same board would sag if it stuck out of a wall with the same load at its end."),
  number("A square steel bar, 10 mm by 10 mm, sticks 1 m out of a wall. For it, Y I = 167 N·m². You hang 1 kg on its end, so W is about 10 N. By how many mm does this weight pull the end down?", 20, "mm", "Use W L³/(3 Y I) with L = 1 m, and then turn meters into millimeters.", "10 × 1 ÷ (3 × 167) = 0.02 m, or 20 mm. Yet even at the wall, where the bend is sharpest, the steel is stretched by only 0.03%. When something long and thin bends, tiny strains add up to a large movement."),
  graph("Bend a shelf", "This is a wooden shelf on two supports. Change its length, its thickness and its load, and watch how far it sags.", "beam", "A shelf that's twice as thick sags 8 times less, and a shelf that's twice as long sags 8 times more. That's why a third support in the middle does more for a sagging shelf than better wood would."),
  number("A board 2 cm thick sags 16 mm under some load. How much would a board 4 cm thick sag under the same load, in mm?", 2, "mm", "The stiffness goes as the cube of the thickness. How many times stiffer is the thicker board?", "A board twice as thick is 2 × 2 × 2 = 8 times as stiff, so it sags 8 times less: 16 ÷ 8 = 2 mm."),
  ask("A shelf sags too much. What helps most, for the same amount of wood?", 1, [["Make it wider and thinner", "Width counts only once but thickness counts three times, so you lose far more than you gain."], ["Make it thicker and narrower", "Right. The thickness counts as its cube and the width only once. That's why floor beams are set on edge."], ["Cut it into two thin boards and stack them", "If the boards can slide over each other, each one bends on its own, and two thin boards are much weaker than one thick one. If you glue them together, they work as a single thick board again."]]),
  read("Why beams look like an I",
    "Our formula also tells us how to build a better beam. The layers near the middle are hardly stretched and have hardly any lever, so the material there is mostly wasted. It would do much more good at the top and bottom, as far from the middle as we can get it. If we move it there, we get the I shape you see in steel buildings.",
    "Let's see how much that helps. A solid steel bar 10 cm by 10 cm has I = 10 × 10³/12 = 833, measured in cm⁴. Now take the same amount of steel and make two plates, 20 cm wide and 2 cm thick, joined by an upright wall 20 cm high and 1 cm thick. The cross section is 40 + 40 + 20 = 100 square cm, the same as before, but I is now about 10,400 cm⁴. With no extra steel, the beam has become 12 times as stiff.",
    { kind: "pair", names: ["Solid bar", "I beam"],
      left: { kind: "free", shows: "The end of a solid bar, a square of 10 by 10 cm", parts: [{ line: [[-5, -5], [5, -5], [5, 5], [-5, 5]], closed: true, fill: true, tone: "gold" }, { span: [[-5, -5], [5, -5]], away: -10, label: "10 cm", side: "below" }] },
      right: { kind: "free", shows: "The end of an I beam: two level plates 20 cm wide and 2 cm thick, and between them an upright wall 20 cm high and 1 cm thick", parts: [
        { line: [[-10, 10], [10, 10], [10, 12], [-10, 12]], closed: true, fill: true, tone: "gold" }, { line: [[-10, -10], [10, -10], [10, -12], [-10, -12]], closed: true, fill: true, tone: "gold" }, { line: [[-0.5, -10], [0.5, -10], [0.5, 10], [-0.5, 10]], closed: true, fill: true, tone: "gold" },
        { span: [[-10, 12], [10, 12]], away: 10, label: "20 cm", side: "above" }, { span: [[0.5, 10], [0.5, -10]], away: 14, label: "20 cm", side: "right" },
      ] },
    },
    "Why not go further and make the beam even taller and thinner? Because the wall in the middle has a job too. It keeps the two plates from sliding past each other, and if it's too thin it crumples. Bones, bicycle frames and bamboo use the same trick in another shape. They're hollow tubes, with their material far from the middle in every direction, so they're about equally stiff whichever way you bend them."),
  work("Going deeper: where the 10,400 comes from", ["I is the sum of area times y², with y measured from the middle of the beam. We can work it out by taking the I beam apart into its two plates and its wall.", {
    kind: "free", shows: "The end of the I beam with a dotted line through its middle. The middle of each plate is 11 cm away from this line", parts: [
      { line: [[-10, 10], [10, 10], [10, 12], [-10, 12]], closed: true, fill: true, tone: "gold", name: "plates" }, { line: [[-10, -10], [10, -10], [10, -12], [-10, -12]], closed: true, fill: true, tone: "gold", name: "plates" }, { line: [[-0.5, -10], [0.5, -10], [0.5, 10], [-0.5, 10]], closed: true, fill: true, tone: "blue", name: "wall" },
      { line: [[-13, 0], [13, 0]], dash: true, tone: "ink", label: "middle", side: "left" }, { arrow: [[6, 0], [6, 11]], tone: "orange", label: "11 cm", side: "right", name: "11 cm" }, { arrow: [[6, 0], [6, -11]], tone: "orange", label: "11 cm", side: "right", name: "11 cm" },
    ],
  }], [
    ["The wall: 1 × 20³/12 = 667", "The wall is a plain bar, 1 cm wide and 20 cm high, so we can use w h³/12.", point("wall")],
    ["Each plate has 20 × 2 = 40 square cm", "Each plate starts 10 cm from the middle and ends at 12, so on average it's 11 cm away.", point("plates", "11 cm")],
    ["Each plate: 40 × 11² = 4,840", "This is the area times the square of the distance. Not all of the plate is exactly 11 cm away, and if you do the sum properly you get 13 more, or 4,853.", point("plates", "11 cm")],
    ["4,853 + 4,853 + 667 ≈ 10,400", "We add up the two plates and the wall.", point("plates", "wall")],
    ["10,400/833 = 12", "The solid bar had 833, so we divide.", "How many times stiffer is it than the solid bar?"],
  ], "The wall uses a fifth of the steel and gives only 6 percent of the stiffness. The plates do the rest."),
  read("Suddenly, sideways",
    "There's one more way to bend a ruler, and it's a strange one, because you don't push sideways at all. Hold a thin ruler between your palms and press on its two ends, letting the ends tilt freely. At first nothing seems to happen. You press harder, and suddenly the ruler bows out to the side. What decides when that happens?",
    "Suppose the ruler has already bowed out a little. Your hands push with a force F along the straight line between them. At a place where the ruler is a distance y away from that line, the force has a lever arm y, so it bends the ruler with a torque F y. The ruler resists with its bending torque, Y I/R.",
    { kind: "free", shows: "A thin ruler that bows upward between two hands. Both hands push inward with F, along the dotted straight line that joins them. At the distance x along this line the ruler is y away from it", parts: [
      { line: [[0, 0], [6, 0]], dash: true, tone: "ink" }, { curve: "1.5 sin(pi x / 6)", from: 0, to: 6, tone: "gold", weight: "thick" },
      { arrow: [[-1.4, 0], [0, 0]], tone: "purple", label: "F", side: "above" }, { arrow: [[7.4, 0], [6, 0]], tone: "purple", label: "F", side: "above" },
      { span: [[0, 0], [2, 0]], away: -14, label: "x", side: "below" }, { line: [[2, 0], [2, 1.299]], tone: "orange", weight: "thick", label: "y", side: "right" },
    ] },
    "So there's a contest. The more the ruler bows out, the longer the lever arm of your push, but the harder the ruler springs back. Let's see when the two are equal."),
  work("What force can hold the bow?", ["The ruler can stay bowed only if the two torques balance at every point along it."], [
    ["Y I/R = F y", "The ruler's resistance has to equal the torque of your push."],
    ["1/R = −d²y/dx²", "For a gentle bow, 1/R is how fast the slope changes, as it was for the sagging beam. Here the ruler starts out going up and ends up going down, so its slope keeps decreasing, and that's why there's a minus sign."],
    ["d²y/dx² = −(F/(Y I)) y", "We put that into the first line and divide by Y I."],
    ["y goes as sin(k x), and k² = F/(Y I)", "This is the equation of a weight on a spring, with distance in place of time, so the solution is a sine wave. Each time you take the slope of sin(k x), a factor k comes out in front, and after two times you're back at the sine with a minus sign. So its second derivative is −k² times itself, and k² has to be F/(Y I).", "Where have you seen this equation before, with time in place of distance?"],
    ["k = π/L", "At both hands y has to be zero. The sine is zero at 0 and next at π, so exactly half a wave has to fit between your hands, and k L = π. A whole wave would fit too, but k would be twice as large and the force four times as large, and the ruler gives way long before that."],
    ["F = π² Y I/L²", "We have k² = F/(Y I) and also k² = π²/L², so now we know F."],
  ], "Leonhard Euler worked this out in the 1700s. For a steel ruler 40 cm long, 25 mm wide and 1 mm thick, it gives about 26 N, the weight of 2.6 kg."),
  read("What is missing in Euler's rule",
    "Look at what isn't in the formula. We asked what force could hold a bow, and the size of the bow dropped out. Below this force the ruler always springs back straight. At exactly this force it stays in any small bow you give it, and with only a little more it bows out a long way.",
    "That explains why it happens so suddenly. If you double the bow, you double the torque of your push, but you also double the ruler's resistance. That means a push that's too weak to hold a tiny bow is also too weak to hold a bigger one, and a push that's strong enough to win at the start keeps on winning until the bow is large.",
    "Something else is missing from the formula: the strength of the material. Only its stiffness counts. All steels have nearly the same Y, so a thin column of the best and most expensive steel buckles at about the same load as one of the cheapest. Among columns, the stronger steel pays off only in short, thick ones, which get crushed before they can buckle."),
  graph("Push harder and harder", "This is a steel ruler, 25 mm wide, pushed at its ends. Follow the curve from left to right, and then try changing the length and the thickness.", "buckle", "The curve lies flat at zero and then shoots up. Push just 2% harder than the limit, and a 40 cm ruler already bows out by 5 cm. That's why buckling is so dangerous in roofs and cranes: there's hardly any warning. For bows this large our simple equation isn't accurate anymore, so the graph uses the exact one. It stops where the two ends touch and the ruler has become a loop."),
  read("When the bow is large",
    "Where does that curve come from? We used −d²y/dx² for 1/R, and that's only right while the ruler is nearly flat. For a large bow we need an exact way to say how sharply it's bent, and the best one is how fast its direction turns as you walk along it.",
    "For example, suppose the ruler points upward at 0.30 radians here and at 0.28 radians one centimeter farther along. It has turned by 0.02 radians in a centimeter, which would be 2 radians in a meter. That's 1/R, so R is half a meter.",
    "So let s be the distance measured along the ruler itself, and let θ be the angle between the ruler and the dotted line that joins your hands. Then 1/R is exactly −dθ/ds. The minus sign is there because the ruler starts out pointing up and turns downward all the way along, so θ keeps getting smaller.",
    { kind: "free", shows: "A ruler with a large bow between two hands. The distance s is measured along the ruler from the left hand. There the ruler makes the angle θ with the dotted line that joins the hands, and farther on it is less steep", parts: [
      { line: [[0, 0], [RULER[1000][0], 0]], dash: true, tone: "ink" }, { line: RULER.filter((_, i) => i % 25 === 0).map(([x, y]): Place => [x, y]), tone: "gold", weight: "thick" }, { line: RULER.filter((_, i) => i % 25 === 0 && i <= 250).map(([x, y]): Place => [x, y]), tone: "orange", weight: "thick", label: "s", side: "left" },
      ...[250].flatMap((i): Part[] => {
        const [x, y, angle] = RULER[i], here: Place = [x, y], ahead: Place = [x + 0.3 * Math.cos(angle), y + 0.3 * Math.sin(angle)];
        return [{ line: [here, [x + 0.3, y]], dash: true, tone: "quiet" }, { arrow: [here, ahead], tone: "blue", weight: "thin" }, { angle: [[x + 0.3, y], here, ahead], label: "θ" }, { dot: here }];
      }),
      { arrow: [[-0.2, 0], [0, 0]], tone: "purple", label: "F", side: "above" }, { arrow: [[RULER[1000][0] + 0.2, 0], [RULER[1000][0], 0]], tone: "purple", label: "F", side: "above" },
    ] }),
  work("An old friend in the ruler", ["The torques still have to balance, Y I/R = F y, but this time we use the exact 1/R.", {
    kind: "pair", names: ["Along the ruler", "A pendulum"], alt: "Two sketches. Along the ruler: a small triangle with a right angle. Its slanted side is one step ds along the ruler, at the angle θ, and its vertical side is dy. A pendulum: a ball on a string, at the angle θ to the vertical line, with its path to both sides.",
    left: { kind: "triangle", base: 1.6, high: 1.6, labels: { base: "", high: "dy", long: "ds", angle: "θ" } },
    right: { kind: "pendulum", angle: 45, show: ["length", "angle"], labels: { length: "length", angle: "θ" } },
  }], [
    ["Y I dθ/ds = −F y", "This is the torque balance with −dθ/ds in place of 1/R."],
    ["dy/ds = sin θ", "When you go a step ds along the ruler, at the angle θ, you move away from the dotted line by ds times the sine of θ.", point("left")],
    ["Y I d²θ/ds² = −F dy/ds", "Two things that are equal everywhere along the ruler must also change at the same rate. So we take the rate of change of both sides. Y I and F are constants, so they stay in front."],
    ["d²θ/ds² = −(F/(Y I)) sin θ", "We put in sin θ for dy/ds and divide by Y I."],
    ["Pendulum: d²θ/dt² = −(g/length) sin θ", "A pendulum at the angle θ is pulled back by the part of its weight that points along its path, and that part goes as sin θ. For a small swing sin θ is practically θ, and we get the familiar ω² = g/length.", "Have you seen this equation before? Try time in place of s.", point("+right")],
  ], "It's the same equation. As you walk along the ruler, its angle changes exactly the way a pendulum's angle changes as time goes by, and your push plays the part of gravity."),
  read("Half a swing from hand to hand",
    "Which part of the swing do we need? At your hands y is zero, so there's no torque and the ruler isn't bent, which means that for a moment its angle isn't changing. A pendulum's angle does that at the two ends of its swing, where it stops and turns around. So the ruler, from one hand to the other, is half a swing.",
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
    "The colored dots show how they match. At your left hand, the orange dot, the ruler points up as steeply as it ever does, and the pendulum is at the right end of its swing. In the middle, at the blue dot, the ruler is level and the pendulum hangs straight down. At your right hand, the purple dot, the ruler points down just as steeply, and the pendulum has reached the left end.",
    "Now we can understand the graph. A pendulum takes the same time for every small swing, no matter how wide. For the ruler this means that every small bow, whatever its size, fits the same length at the same force. That's why the size of the bow dropped out of our calculation.",
    "A really wide swing takes longer, though. So a large bow would need a longer ruler, or, if the ruler stays the same, a stronger push to speed the swing up. That's why the curve leans over to the right, and why every push beyond the limit has one particular bow that goes with it."),
  ask("You push the same bent ruler harder. What changes in the pendulum that goes with it?", 2, [
    ["It becomes a longer pendulum", "Length along the ruler plays the part of time here. The ruler hasn't changed, so the half swing still has the same amount of time."],
    ["It swings faster but no wider", "You're right that a harder push is like stronger gravity, which makes the swing faster. But then the half swing would be over before you reached the end of the ruler."],
    ["It swings wider", "Right. A harder push is like stronger gravity, so a small half swing would be over too soon. Only a wider one takes long enough to fill the whole ruler, and that means the ruler bows out more."],
  ]),
  ask("Press on both ends of a thin ruler. At first nothing, then suddenly it bows out. Why?", 0, [["Beyond a certain force, bending is easier than squeezing", "Right. This is buckling, and thin columns fail this way long before the material is crushed."], ["The ruler gets tired after being pressed for a while", "It does this the very first time you press, and it springs back when you let go."], ["Your hands don't push evenly, so it tips over", "Uneven hands may decide which side it bows to, but a perfectly even machine would run into the same limit."]]),
  number("A thin rod buckles when you push its ends with 200 N. With what force does a rod of the same kind buckle if it is twice as long?", 50, "N", "The buckling force goes as 1/L².", "200 ÷ 4 = 50 N. It works the other way too. If you brace a long thin column at its middle so it can't move sideways there, it has to buckle in two half waves instead of one, and it can carry four times the load."),
], [
  "Stress is force per area and strain is stretch per length. For small loads, stress = Y × strain.",
  "If a material is the same in all directions, Y and Poisson's ratio σ give every other stiffness, such as K = Y/(3 (1 − 2σ)) and μ = Y/(2 (1 + σ)).",
  "Materials with σ near ½, like rubber, change their shape easily but hardly change their volume.",
  "The speed of a wave in a solid is the square root of the stiffness divided by the density.",
  "The stiffness of a rod against twisting goes as the fourth power of its radius. The stiffness of a board against bending goes as the cube of its thickness.",
  "When a beam bends, the material far from the middle does most of the work, and that's why beams are shaped like an I.",
  "A thin column buckles suddenly when the force on its ends reaches F = π² Y I/L².",
  "So far we've treated a solid as one smooth material and pulled on it in simple ways. Next we'll ask what happens at each point inside it, and what its atoms are doing.",
]);
