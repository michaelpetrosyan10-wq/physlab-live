import type { Part, Sketch, Spot } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180), sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180);
/** The place so far from another one, in degrees from the right and against the clock. */
const from = ([x, y]: [number, number], far: number, angle: number): [number, number] => [x + far * cos(angle), y + far * sin(angle)];

/** A small magnet that lies along the field, and the pushes on its two poles. The field runs to the right. */
const smallMagnet = (y: number, name: string, left: "N" | "S", pushes: [left: number, right: number]): Part[] => {
  const pole = (x: number, sign: "N" | "S"): Part[] => [{ line: [[x, y - 0.32], [x + 1, y - 0.32], [x + 1, y + 0.32], [x, y + 0.32]], closed: true, fill: true, tone: sign === "N" ? "orange" : "blue", weight: "thin", name }, { text: sign, at: [x + 0.5, y], plain: true, tone: sign === "N" ? "orange" : "blue", name }];
  // A south pole is pushed against the field, a north pole along it.
  const push = (end: number, sign: "N" | "S", size: number): Part[] => {
    const far = end * (1.1 + 0.36 * size), out = (sign === "N") === end > 0;
    return [{ arrow: out ? [[end * 1.1, y], [far, y]] : [[far, y], [end * 1.1, y]], is: size, tone: "green", name }, { text: String(size), at: [far + 0.22 * end, y], tone: "green", name }];
  };
  return [...pole(-1, left), ...pole(0, left === "N" ? "S" : "N"), ...push(-1, left, pushes[0]), ...push(1, left === "N" ? "S" : "N", pushes[1])];
};
/** The rungs of a ladder at their heights, with the middle, and one that is missed. */
const ladder = (rungs: [number, string][], missed?: [number, string]): Sketch & { kind: "free" } => ({
  kind: "free", shows: "A ladder of rungs", parts: [
    { line: [[-0.35, 0], [1.75, 0]], tone: "quiet", weight: "thin", name: "middle" }, { text: "0", at: [2.05, 0], small: true, name: "middle" },
    ...rungs.map(([at]): Part => ({ line: [[0, at], [1.4, at]], tone: "orange", weight: "thick", name: "rungs" })), ...rungs.map(([at, label]): Part => ({ text: label, at: [-0.16 - 0.13 * label.length, at], tone: "orange", name: "rungs" })),
    ...rungs.slice(1).map(([at]): Part => ({ arrow: [[0.7, at + 0.93], [0.7, at + 0.1]], tone: "blue", weight: "thin", name: "steps" })),
    ...(missed ? [{ line: [[0, missed[0]], [1.4, missed[0]]], tone: "ink", dash: true, name: "missed" }, { text: missed[1], at: [1.95, missed[0]], name: "missed" }] satisfies Part[] : []),
  ],
});
/** An arrow J as long as that of an atom with j = 1½, and its part along the upright axis z. */
const shadow = (values: Part[], part: number): Sketch & { kind: "free" } => ({
  kind: "free", shows: "An arrow and its part along an upright axis", points: { O: [0, 0], tip: [Math.sqrt(3.75 - part ** 2), part], foot: [0, part] }, parts: [
    { arrow: [[0, -2.2], [0, 2.5]], tone: "quiet", weight: "thin", label: "z", side: "above", name: "z" }, { line: "tip foot", tone: "quiet", dash: true, name: "part" }, { arrow: "O tip", tone: "orange", label: "J", side: "below", name: "J" }, ...values,
  ],
});
/** An orbit with the nucleus in one focus, turned by so many degrees. */
const ellipse = (turn: number, old = false): Part => ({ circle: [1.05 * cos(turn), 1.05 * sin(turn)], r: [1.35, 0.85], turn, tone: old ? "quiet" : "blue", weight: old ? "thin" : "thick", dash: old, name: old ? "before" : "orbit" });
/** The electron on this orbit. */
const onOrbit = (turn: number): Part => ({ dot: from(from([0, 0], 1.05 + 1.35 * cos(65), turn), 0.85 * sin(65), turn + 90), sign: "−", size: 0.8, name: "electron" });
/** An electron on a circle in a field that comes toward you, against the clock (1) or with it (−1). The magnetic force on it points inward or outward. */
const turned = (way: 1 | -1): Sketch & { kind: "free" } => ({
  kind: "free", shows: `An electron that runs ${way > 0 ? "against" : "with"} the clock`, parts: [
    { circle: [0, 0], r: 1.5, tone: "quiet", dash: true, name: "circle" }, ...[[-0.8, 0.75], [-0.8, -0.75], [0, 1.05], [0, -1.05]].map(([x, y]): Part => ({ dot: [x, y], sign: "out", tone: "quiet", size: 0.6, name: "field" })), { text: "B", at: [-0.8, 0], name: "field" },
    { dot: [0, 0], sign: "+", size: 0.85, name: "nucleus" }, { arrow: [[1.5, 0], [1.5, 1.35 * way]], tone: "green", label: "v", side: way > 0 ? "above" : "below", name: "v" }, { arrow: [[1.5, 0], [0.7, 0]], tone: "blue", weight: "thick", name: "pull" },
    { arrow: way > 0 ? [[0.7, 0], [0.24, 0]] : [[1.5, 0], [2.25, 0]], tone: "orange", weight: "thick", name: "magnetic" }, { text: "q v B", at: way > 0 ? [0.74, -0.5] : [2.35, 0.52], tone: "orange", name: "magnetic" }, { dot: [1.5, 0], sign: "−", size: 0.85, name: "electron" },
  ],
});
/** The arrow J of an electron's atom that leans away from a field B, and the circle of its tip. Seen from above it runs against the clock. */
const LEAN = 50;
const precession = (size: number, more: Part[]): Sketch & { kind: "free" } => {
  const [off, up] = [size * sin(LEAN), size * cos(LEAN)];
  return {
    kind: "free", shows: "The arrow J of an atom that circles around the field B", view: { turn: 12, lift: 22 }, points: { O: [0, 0, 0], tip: [off, 0, up], C: [0, 0, up], T: [0, 0, size * 1.12] }, parts: [
      { line: "O T", tone: "quiet", dash: true, name: "axis" }, { arrow: [[-off * 1.25, 0, size * 0.5], [-off * 1.25, 0, size * 1.35]], tone: "blue", label: "B", side: "left", name: "B" },
      { circle: "C", r: off, around: [0, 0, 1], tone: "purple", dash: true, name: "circle" }, { arc: "C", r: off, from: 8, to: 66, around: [0, 0, 1], tip: true, tone: "purple", weight: "normal", name: "circle, change" },
      { arrow: "O tip", tone: "orange", weight: "thick", label: "J", side: "right", name: "J" }, ...more,
    ],
  };
};
/** Half a circle from one bounce on a wall to the next, with the arrow in its middle. */
const half = (at: [number, number], start: number): Part[] => [{ arc: at, r: 0.6, from: start + 85, to: start + 180, tone: "orange", weight: "thick", name: "wall" }, { arc: at, r: 0.6, from: start, to: start + 108, tip: true, tone: "orange", weight: "normal", name: "wall" }];
/** A charge that runs around a circle, seen from a little above, with its angular momentum and its magnet. */
const circling = (charge: "+" | "−"): Sketch & { kind: "free" } => ({
  kind: "free", shows: `A ${charge === "+" ? "plus charge" : "electron"} on a circle`, view: { turn: 0, lift: 24 }, parts: [
    { circle: [0, 0, 0], r: 1.3, around: [0, 0, 1], fill: true, tone: "gold", name: "orbit" }, { arrow: [[-0.14, 0, 0], [-0.14, 0, 1.6]], tone: "orange", label: "J", side: "left", name: "J" },
    { arrow: [[0.14, 0, 0], [0.14, 0, charge === "+" ? 1.6 : -1.6]], tone: "blue", label: "μ", side: "right", name: "mu" },
    { arrow: [[1.3 * cos(-65), 1.3 * sin(-65), 0], [1.3 * cos(-65) + 1.1 * cos(25), 1.3 * sin(-65) + 1.1 * sin(25), 0]], tone: "green", label: "v", side: "below", name: "v" }, { dot: [1.3 * cos(-65), 1.3 * sin(-65), 0], sign: charge, name: "q" },
  ],
});

export const LESSON = lesson("magnetism-of-matter", "Magnetism in matter", "Are you magnetic?", "Learn why some things are weakly pushed by magnets and others pulled, how atoms turn in a field, and why it all needs quantum physics.", 122, [
  read("Everything is, a little", "Take a strong magnet with one flat pole and one pointed pole. The field is weak at the flat one and crowds together at the point. (The same field lines that are spread out over the flat pole must all squeeze into the tip, as you see in the sketch.) Now hang small pieces of different things on a thread between them.",
    { kind: "free", shows: "A flat pole on the left and a pointed pole on the right, with a small piece on a thread between them", alt: "A flat pole on the left and a pointed pole on the right. The field lines start far apart on the flat pole and crowd together at the point. A small piece hangs on a thread between them. An arrow to the right, toward the point, is marked aluminum. An arrow to the left, away from it, is marked bismuth.", parts: [
      { line: [[-4.6, -1.9], [-3.4, -1.9], [-3.4, 1.9], [-4.6, 1.9]], closed: true, fill: true, tone: "blue", weight: "normal", name: "poles" }, { line: [[4.7, -1.7], [2.8, 0], [4.7, 1.7]], closed: true, fill: true, tone: "blue", weight: "normal", name: "poles" },
      ...[1, -1].flatMap((s): Part[] => [{ line: [[-3.4, 1.65 * s], [-1.5, 1.62 * s], [0.3, 1.5 * s], [1.8, 1.22 * s], [2.75, 0.86 * s], [3.28, 0.43 * s]], smooth: true, tone: "gold", weight: "thin", name: "field" }, { line: [[-3.4, 1.05 * s], [-1.5, 1.03 * s], [0.3, 0.98 * s], [1.8, 0.8 * s], [2.6, 0.45 * s], [2.98, 0.16 * s]], smooth: true, tone: "gold", weight: "thin", name: "field" }]),
      { ground: [[0.6, 2.5], [-1.4, 2.5]] }, { line: [[-0.4, 2.5], [-0.4, 0.2]], weight: "thin", name: "thread" }, { line: [[-0.64, -0.24], [-0.16, -0.24], [-0.16, 0.24], [-0.64, 0.24]], closed: true, fill: true, tone: "ink", weight: "normal", name: "piece" },
      { arrow: [[-0.1, 0], [1.8, 0]], tone: "orange", label: "aluminum", side: "below", name: "in" }, { arrow: [[-0.7, 0], [-2.6, 0]], tone: "purple", label: "bismuth", side: "below", name: "out" },
    ] },
    "Iron leaps to the point. But look closely at the others. A bit of aluminum is pulled very gently toward the point. A bit of bismuth is pushed very gently away. So is water, and so are you.",
    "Things that are pushed toward the weak field are called diamagnetic. Things that are gently pulled toward the strong field are paramagnetic. Iron and a few others are in a class of their own, ferromagnetic, and get their own lesson."),
  work("Why one pole has to be pointed", ["The field makes each piece into a weak magnet with two poles. It pushes a north pole along its own direction, and a south pole against it. Let the field run from the flat pole to the point, and let us use simple numbers for the strength of the push. In the sketch the field runs to the right, and the green arrows are the pushes.",
    { kind: "free", shows: "A small magnet in three places, one below the other", alt: "A small magnet in a field that runs to the right, three times. In an even field, south on the left and north on the right: 5 to the left and 5 to the right. In a field that is stronger on the right, south on the left and north on the right: 5 to the left and 6 to the right. In the same field, turned around, with north on the left and south on the right: 5 to the right and 6 to the left.", parts: [
      ...[0.62, -0.62].flatMap((s): Part[] => [
        { arrow: [[-3.4, 4 + s], [3.6, 4 + s]], tone: "gold", weight: "thin", name: "even" }, { arrow: [[-3.4, 2 + 1.22 * s], [3.6, 2 + 0.7 * s]], tone: "gold", weight: "thin", name: "crowded" }, { arrow: [[-3.4, 1.22 * s], [3.6, 0.7 * s]], tone: "gold", weight: "thin", name: "turned" },
      ]),
      ...smallMagnet(4, "even", "S", [5, 5]), ...smallMagnet(2, "crowded", "S", [5, 6]), ...smallMagnet(0, "turned", "N", [5, 6]),
    ] },
  ], [
    ["Even field: 5 forward, 5 back", "The two poles of a magnet are equally strong. So in an even field the pushes on the two poles cancel. The field may turn the piece, but it does not move it.", point("even")],
    ["Crowded field: 6 toward the point, 5 back", "Only when the field is stronger at one end is something left over. Let the small magnet lie along the field. Then its north pole is in front, near the point, where the push is stronger. So the piece is pulled toward the strong field.", point("+crowded")],
    ["The magnet turned around: 6 back, 5 toward the point", "Now the south pole is in front, and the stronger field pushes it back. So the piece is pushed toward the weak field.", "What if the small magnet inside points the other way, against the field?", point("+turned")],
  ], "So the force needs both a strong field, to make the piece into a strong magnet, and one that changes from place to place. And its direction tells us which way the small magnet inside points: aluminum becomes a magnet along the field, bismuth one against it."),
  read("A clue: cool them down", "Is it one effect with two signs, or two different effects? Change the temperature and see. The push on a diamagnetic material hardly changes. The pull on most paramagnetic salts gets much stronger in the cold. At half the temperature, counted from absolute zero, it is twice as strong. So go from a room at 20 °C, which is 293 K, down to 146 K, and the pull is doubled.",
    "So there are two causes. One does not care about heat. It is at work in every atom, and we will find it below. It does not need the atoms to turn, so there is nothing that heat could upset.",
    "The other needs atoms that are already small magnets by themselves. The field turns them its way, so they are pulled in, and the shaking of heat turns them out of line again. The less they are shaken, the better they line up. In a mixture both are at work, and either can win."),
  graph("Push against pull", "Take a plain crystal that magnets push away, and mix in a little copper sulfate, a blue salt whose copper atoms are small magnets. The curve shows how the mixture responds. Above zero it is pulled, below zero pushed.", "warmmagnet", "Without the salt the line is flat: always pushed, warm or cold. With 5 percent of salt the mixture is pushed at room temperature, and pulled below about 205 K. The push was there all the time. The pull grew over it."),
  work("Going deeper: where push and pull are equal", ["(Steps called “Going deeper” work out in full what the others only use. You can pass them by.) With 5 percent of salt the change came at about 205 K. We can find that ourselves. The response says how strong a magnet the stuff becomes in a given field, counted in millionths. The plain crystal has −12, warm or cold. Each percent of salt adds 1.68 at room temperature, 293 K."], [
    ["The salt at 293 K: 5 × 1.68 = 8.4", "Five percent, and 1.68 for each."],
    ["Together at 293 K: 8.4 − 12 = −3.6", "Below zero, so the mixture is pushed. That is what the graph showed."],
    ["The salt at the temperature T: 8.4 × 293/T", "The pull grows in the cold. At half the temperature 293/T is 2, and the pull is doubled."],
    ["8.4 × 293/T = 12", "Push and pull are equal when the salt adds just as much as the crystal takes away.", "How large must the pull be, to make up for the push?"],
    ["T = 8.4 × 293/12 = 205 K", "Multiply both sides by T and divide by 12."],
  ], "Nothing has changed in the crystal on the way down. Only the salt has."),
  ask("A frog can be made to float in the air above the middle of a very strong magnet. What does that show?", 0, [["Water is weakly pushed away by magnets", "Right. A frog is mostly water. In a field of 16 tesla that fades quickly with height, the tiny push on all of its atoms adds up to its weight. The frog is not harmed."], ["Frogs have iron in them", "There is a little iron in blood, but it does not act like a lump of iron. And iron would be pulled in, not held up."], ["Magnets cancel gravity", "Gravity is still there, as strong as before. It is balanced by a push on every atom."]]),
  read("What kind of magnet is an atom?", "To understand both effects we need one simple fact about atoms. Electrons go around in them, and a charge that goes around is a current in a loop. You know that a loop of current is a small magnet. Its strength is the magnetic moment μ, the current times the area of the loop.",
    "The same electron also has angular momentum, which measures how much turning there is: mass times speed times distance from the center. (We called it L before. For atoms people write J.)",
    "So one motion gives two arrows, one for the magnet and one for the turning. How are they related? The answer is surprisingly simple, and the rest of the lesson hangs on it."),
  work("A circling charge is a magnet", ["Let a charge q with mass m run around a circle of radius r with speed v. We work out μ, then J, and then compare. The sketch shows a plus charge, and you look at the circle from the side and a little from above.",
    { ...circling("+"), alt: "A plus charge q runs around a circle of radius r with the speed v, seen from the side and a little from above. The arrow μ of its magnet and the arrow J of its angular momentum both point straight up out of the circle.", also: [{ line: [[0, 0, 0], [1.14 * cos(-65), 1.14 * sin(-65), 0]], label: "r", side: "left", name: "r" }] },
  ], [
    ["It passes any point v/(2π r) times a second", "Once around is 2π r. In a second the charge runs the distance v, so divide the one by the other. On a circle 1 m around, at 5 m/s, it comes by 5 times a second.", point("orbit", "q", "v")],
    ["I = q v/(2π r)", "Current is the charge that passes in each second. Each time the charge comes by, it brings q.", point("q", "v")],
    ["μ = I × π r² = q v r/2", "Its magnetic moment is current times area, and the area of the circle is π r². The π cancels, and so does one r.", point("orbit", "+mu")],
    ["J = m v r", "The angular momentum: mass times speed times distance.", point("+J", "v", "r")],
    ["μ/J = q/2m", "Divide one by the other. The speed and the radius both drop out!", "Now divide μ by J. What is left?", point("mu", "J")],
    ["μ = (q/2m) J", "Multiply both sides by J."],
  ], "Read it as: the magnetic moment is the angular momentum times the charge over twice the mass. How fast the charge runs and how far out does not matter. Only the kind of particle does."),
  read("Any orbit will do", "We found it for a circle, but it holds for an orbit of any shape and size around a center, and quantum mechanics leaves it unchanged.",
    "Why any shape? Draw a line from the center to the charge, and watch the area that it sweeps over as the charge goes around. For a planet you saw that this area is the same in every second, and that is so for any pull toward a center. How much it is depends on the angular momentum: the area swept in each second is J/(2m). (Check it on the circle. In one second the line sweeps over a thin triangle, v long and r high. Its area is ½ v r, and that is m v r divided by 2m.)",
    "Now the magnet. The current is the charge divided by the time of one round. Multiply it by the area of the orbit, and you have the charge times the area swept in each second, q J/(2m). So both are about the same area, and the shape of the orbit does not come in.",
    "One thing about directions. Curl the fingers of your right hand the way a thing goes around, and your thumb gives J. For μ you must curl them the way the current flows. The electron's charge is negative, so its current runs opposite to its motion, and its magnet points opposite to its angular momentum, as on the right of the sketch.",
    { kind: "pair", names: ["Plus charge", "Electron"], alt: "Two charges that run around a circle the same way. For the plus charge J and μ both point up. For the electron J points up and μ points down.", left: circling("+"), right: circling("−") }),
  number("In atoms, angular momentum comes in units of ħ (read: h-bar), 1.055 × 10⁻³⁴ J·s. For an electron q/2m is 8.79 × 10¹⁰. How strong a magnet is an electron with one unit of angular momentum? Answer in units of 10⁻²⁴ A·m².", 9.27, "× 10⁻²⁴ A·m²", "Multiply 1.055 by 8.79. The powers of ten: −34 + 10 = −24.", "1.055 × 8.79 = 9.27. This natural unit of atomic magnetism is called the Bohr magneton, μ_B. Nearly every atomic magnet is some small number of these."),
  read("Spin counts double", "Electrons do more than circle. Each has a spin of its own that never stops, and that makes it a magnet too. But for spin the rule is different: the moment is twice as large for the same angular momentum.",
    "Classical pictures of a little spinning ball do not give this 2. Cut such a ball into small bits. Each bit runs around in a circle, and for each bit the rule is the one we just found. So the whole ball would have it too, as long as charge and mass are spread out alike. The 2 comes out of the theory that joins quantum mechanics with relativity, and small further effects make it 2.0023.",
    "In an atom, orbits and spins are mixed. So we write",
    "μ = g (q/2m) J",
    "where g is just a number for each kind of atom. It says how many times stronger the magnet is than a plain orbit with the same angular momentum. It is 1 for pure orbit and 2 for pure spin.",
    "A mixture gives another number, often in between. Silver has 2, oxygen 1.5. Now and then it even falls below 1, when spin and orbit stand against each other. For the spin then takes away twice as much magnetism as angular momentum. Praseodymium, a soft, silvery metal, has 0.73. All our ignorance about the inside of the atom is packed into g."),
  work("Going deeper: what a mixture gives", ["Where do these numbers for silver, oxygen and praseodymium come from? We count angular momentum in units of ħ, the natural unit for atoms, and magnetism in Bohr magnetons, the magnet that belongs to one such unit in an orbit. So one unit of orbit gives 1 of magnetism, and one unit of spin gives 2. (We draw the arrows straight along or against each other. Quantum mechanics does this sum with more care.) In the sketch the orbit is blue and the spin is orange.",
    { kind: "free", shows: "Arrows for orbit and spin in oxygen and in praseodymium", alt: "Arrows for orbit and spin, once for the angular momentum J and once for the magnetism μ. Oxygen, J: orbit 1 and spin 1 the same way. Oxygen, μ: orbit 1 and spin 2 the same way. Praseodymium, J: orbit 6 and spin 1½ against it. Praseodymium, μ: orbit 6 and spin 3 against it.", parts: [
      { text: "oxygen", at: [0.72, 5.05], small: true, name: "oxygen, oxygen turning" }, { text: "J", at: [-0.5, 4.05], name: "oxygen, oxygen turning" }, { text: "μ", at: [-0.5, 3.1], name: "oxygen, oxygen magnet" },
      { arrow: [[0, 4.05], [1, 4.05]], tone: "blue", label: "1", side: "above", name: "oxygen, oxygen turning" }, { arrow: [[1, 4.05], [2, 4.05]], tone: "orange", label: "1", side: "above", name: "oxygen, oxygen turning" },
      { arrow: [[0, 3.1], [1, 3.1]], tone: "blue", label: "1", side: "above", name: "oxygen, oxygen magnet" }, { arrow: [[1, 3.1], [3, 3.1]], tone: "orange", label: "2", side: "above", name: "oxygen, oxygen magnet" },
      { text: "praseodymium", at: [1.3, 2.3], small: true, name: "pr" }, { text: "J", at: [-0.5, 1.2], name: "pr" }, { text: "μ", at: [-0.5, -0.15], name: "prmagnet" },
      { arrow: [[0, 1.35], [6, 1.35]], tone: "blue", label: "6", side: "above", name: "pr" }, { arrow: [[6, 1.02], [4.5, 1.02]], is: 1.5, tone: "orange", name: "pr" }, { text: "1½", at: [5.25, 0.65], tone: "orange", name: "pr" },
      { arrow: [[0, 0], [6, 0]], tone: "blue", label: "6", side: "above", name: "prmagnet" }, { arrow: [[6, -0.33], [3, -0.33]], tone: "orange", label: "3", side: "below", name: "prmagnet" },
    ] },
  ], [
    ["Silver: spin ½, no orbit. Magnetism 1, so g = 1/½ = 2", "The orbits of its many electrons cancel. Half a unit of spin is left, and it counts double."],
    ["Oxygen: orbit 1 and spin 1, the same way", "The angular momentum is 1 + 1 = 2. The magnetism is 1 + 2 = 3.", point("oxygen turning", "oxygen magnet")],
    ["g = 3/2 = 1.5", "Magnetism divided by angular momentum.", point("oxygen turning", "oxygen magnet")],
    ["Praseodymium: orbit 6, spin 1½ against it", "Here spin and orbit stand against each other. The angular momentum is 6 − 1½ = 4½.", point("+pr")],
    ["Magnetism: 6 − 3 = 3", "The spin takes away double, 3 and not 1½.", "Spin counts double. How much magnetism does it take away?", point("pr", "+prmagnet")],
    ["g ≈ 3/4½ = 0.67", "So less than 1. With the exact sum of quantum mechanics praseodymium has 0.73."],
  ], "So g tells you how orbit and spin are put together in the atom."),
  read("Nuclei are magnets too", "Protons and neutrons are magnets as well. For them we use the proton's mass, which is 1,836 times larger than the electron's. The mass stands below the line in q/2m. So the same angular momentum makes a magnet 1,836 times weaker.",
    "The proton's g turns out to be 5.59 and not 2, and that wins back a little. So nuclei are magnets roughly a thousand times weaker than atoms."),
  ask("A neutron has no electric charge, and yet it is a magnet. What does that suggest?", 2, [["That the measurement must be wrong", "It has been checked in many ways. Neutrons bend and turn in magnetic fields."], ["That magnetism can come from mass alone", "Nothing we know of works like that. All magnetism we know goes back to electric charges and their spin."], ["That there are charges inside it which cancel in total, but not in their magnetism", "Right. Today we call them quarks. Their charges add up to zero and their spins and motions do not. Computing the exact value from their laws is hard, and is done with large computers."]]),
  read("A magnet that spins does not just turn over", "Put a compass needle in a field and it swings around to point along it. An atomic magnet has angular momentum, so it behaves like a gyroscope instead.",
    "The field B gives a twist, the torque μ B sin θ, where θ is the angle between them. You know this from a loop of current: no twist when it is lined up, the strongest at a right angle.",
    "A twist on a spinning thing sends it off sideways. Remember why. The torque says how fast the arrow J changes, and in which direction. This torque stands at right angles to the magnet and also to the field. So the tip of J moves neither toward the field nor away from it, and J gets neither longer nor shorter. The tip can only go around. The atom's arrow J circles around the direction of B and keeps its angle, as on the right of the sketch. This is precession, as with a toy top that leans over.",
    { kind: "pair", names: ["A compass needle", "An atom"], alt: "Two pictures of an arrow in a field B that points up. On the left a compass needle leans to the right, and a curved arrow shows that it swings up toward B. On the right the arrow J of an atom leans in the same way, and its tip runs around a level circle about B.",
      left: { kind: "free", shows: "A compass needle that swings toward the field", parts: [{ line: [[0, -1.2], [0, 1.6]], tone: "quiet", dash: true, name: "axis" }, { arrow: [[-1, 0.6], [-1, 1.9]], tone: "blue", label: "B", side: "left", name: "B" }, { arrow: [[-1.5 * sin(50) * 0.6, -1.5 * cos(50) * 0.6], [1.5 * sin(50), 1.5 * cos(50)]], tone: "orange", weight: "thick", name: "needle" }, { arc: [0, 0], r: 1.75, from: 40, to: 80, tip: true, tone: "purple", weight: "normal", name: "swing" }] },
      right: precession(1.5, []) }),
  work("How fast does it circle?", ["Let it circle at the rate ω, in radians per second. We say in two ways how fast the arrow J changes: once from the circle that its tip draws, once from the torque.",
    { ...precession(2, [{ angle: ["T", "O", "tip"], label: "θ", name: "angle" }, { line: "C tip", tone: "green", weight: "thick", label: "J sin θ", side: "above", name: "radius" }]), alt: "The field B points up. The arrow J starts at the foot of a dotted upright line and leans away from it by the angle θ. A level line from the axis to the tip of J is marked J sin θ. It is the radius of the dotted circle that the tip runs around." },
  ], [
    ["The tip is J sin θ from the axis", "The axis is the direction of the field. The arrow J leans away from it by θ, so its tip is off to the side by the sine's share.", point("J", "angle", "+radius")],
    ["J changes by ω J sin θ in each second", "On a circle the speed is the rate of turning times the radius. This is the speed of the tip, and so it is how fast J changes.", point("circle", "radius")],
    ["ω J sin θ = μ B sin θ", "That must equal the torque, for a torque is the rate at which angular momentum changes.", point("change", "B", "J")],
    ["ω = μ B/J", "The sin θ drops out! So all angles circle at the same rate.", "What do both sides have in common?"],
    ["ω = μ B/J = g (q/2m) B", "And μ/J we know: it is g (q/2m)."],
  ], "And notice what is not there: nothing tips the arrow toward the field."),
  work("Two rates worth knowing", ["Put in numbers, for a field of 1 tesla. An electron has the charge 1.602 × 10⁻¹⁹ C and the mass 9.109 × 10⁻³¹ kg."], [
    ["Electron: q/2m = 8.79 × 10¹⁰", "1.602 × 10⁻¹⁹ divided by twice 9.109 × 10⁻³¹."],
    ["Its spin: ω = 2 × 8.79 × 10¹⁰ × 1 = 1.76 × 10¹¹", "For spin g is 2. These are radians in each second."],
    ["1.76 × 10¹¹/6.28 = 2.8 × 10¹⁰", "A full turn is 6.28 radians. So for a spinning electron in 1 tesla the rate is 28 billion turns a second."],
    ["Proton: 5.59 × 4.79 × 10⁷/6.28 = 4.26 × 10⁷", "Its mass is 1,836 times larger, so q/2m is 1,836 times smaller, 4.79 × 10⁷. And its g is 5.59. So for a proton it is 42.6 million turns a second."],
  ], "So the frequency tells you g, or if you know g, it tells you the field. Few things in physics can be measured as exactly as a frequency."),
  number("A proton circles 42.6 million times a second in a field of 1 tesla. How many times a second in the Earth's field, about 50 millionths of a tesla?", 2130, "times a second", "The rate goes with the field. Multiply 42.6 million by 50 millionths.", "42.6 × 50 = 2,130 turns a second. Line up the protons in a bottle of water with a strong field, switch it off, and as they circle in the Earth's field they make a tiny voltage at this frequency in a coil. Put it on a loudspeaker and you hear a high whistle. Surveyors hunt for buried iron with it, since iron changes the field and so the pitch."),
  ask("One atomic magnet is alone in empty space. A steady field is there, and the magnet stands at 60° to it. You come back an hour later. What do you find?", 1, [["It points along the field, like a compass needle", "A needle has friction. It swings back and forth and slowly gives its energy away until it rests along the field. Our atom is alone and has nobody to give energy to."], ["It still circles at 60° to the field", "Right. The twist only leads it around, never closer. To line up it must lose energy, and for that it needs neighbors that bump and shake it. Remember this for the next lesson: heat stirs the magnets, but without that jostling they could not settle into line at all."], ["It has stopped, still at 60°", "The field goes on twisting it, and a twist keeps a spinning thing circling. Nothing slows it down."]]),
  read("Pushed away: how it works", "Now the first effect, diamagnetism. Take an atom in which all the little magnets cancel. For each electron that goes around one way, another goes around the other way. Bring up a field.",
    "While B grows, there is an electric field E in circles around it, by the law of induction. An electric field pushes on charges. So it pushes each electron along its circle, forward or back, and changes how fast it goes. The balance is upset, and the atom becomes a small magnet.",
    "We want to know how strong. First we ask how much angular momentum an electron gains, then what magnet that makes."),
  work("A growing field pushes in circles", ["An electron with the charge q runs on a circle of radius r, and the field goes straight through the circle. B grows from nothing to its final value. In a weak field the size of the circle stays the same (a step called “Going deeper” shows why). So r is a fixed number.",
    { kind: "free", shows: "A level circle with the field B going up through it, seen from a little above", alt: "A level circle of radius r, seen from the side and a little from above. The field B goes straight up through it. The electric field E runs around the circle, clockwise as seen from above. An electron sits on the circle. The push on it runs along the circle against E, because its charge is negative.", view: { turn: 0, lift: 28 }, parts: [
      { circle: [0, 0, 0], r: 1.6, around: [0, 0, 1], fill: true, tone: "blue", weight: "none", name: "flux" }, { circle: [0, 0, 0], r: 1.6, around: [0, 0, 1], tone: "quiet", weight: "thin", name: "circle" },
      ...[[-0.8, 0.3], [0, 0.75], [0.8, 0.3]].map(([x, y], i): Part => ({ arrow: [[x, y, 0], [x, y, 1.5]], tone: "blue", name: "flux", ...(i === 0 && { label: "B", side: "left" as const }) })),
      ...[215, 135, 60, 4].map((a, i): Part => ({ arc: [0, 0, 0], r: 1.6, from: a, to: a - 42, around: [0, 0, 1], tip: true, tone: "gold", weight: "normal", name: "E", ...(i === 0 && { label: "E", side: "left" as const }) })),
      { line: [[0, 0, 0], [1.6 * cos(-78), 1.6 * sin(-78), 0]], label: "r", side: "left", name: "r" }, { arrow: [[1.6 * cos(-78), 1.6 * sin(-78), 0], [1.6 * cos(-78) + 1.1 * cos(12), 1.6 * sin(-78) + 1.1 * sin(12), 0]], tone: "orange", label: "q E", side: "below", name: "push" }, { dot: [1.6 * cos(-78), 1.6 * sin(-78), 0], sign: "−", name: "electron" },
    ] },
  ], [
    ["Flux through the circle: π r² B", "The area times the field.", point("flux")],
    ["E × 2π r = π r² × (rate of change of B)", "This is the law of induction: once around the circle, E × 2π r is how fast the flux grows. The area stays the same, so only B changes.", point("+E", "flux")],
    ["E = (r/2) × (rate of change of B)", "Divide by 2π r. The π cancels and one r with it.", point("E")],
    ["Twist = q E r = (q r²/2) × (rate of change of B)", "It pushes an electron along its circle with the force q E. A twist is the force times the distance from the center, and that is r. Then put in E. (In the sketch the push on the electron runs against the arrows of E, because its charge is negative.)", point("+push", "electron", "r", "E")],
    ["Gain in J = (q r²/2) × (gain in B)", "Twist is the rate of change of angular momentum. So whatever B gains in a moment, J gains q r²/2 times as much."],
    ["extra J = q r² B/2", "Add up all the moments. B has gone from 0 to B, so when the field has grown to B, the electron has gained this.", "B grows from 0 to its full value. How much has J gained by then?"],
  ], "It does not matter whether you were quick or slow. Let B grow ten times as fast, and E is ten times as strong, but it pushes for only a tenth of the time."),
  work("Going deeper: does the circle stay the same?", ["We have kept r fixed. But a faster electron should fly wider, should it not? Let us see. An electron on a circle needs an inward pull of m v²/r, and without the field the nucleus gives just that. In the sketch this pull is blue, and the field comes toward you.",
    { kind: "pair", names: ["Sped up", "Slowed down"], alt: "Two electrons that run around a nucleus, with a magnetic field that comes toward you. The one on the left runs against the clock and is sped up. Its magnetic force q v B points inward, like the pull of the nucleus. The one on the right runs with the clock and is slowed down. Its magnetic force points outward.", left: turned(1), right: turned(-1) },
  ], [
    ["Extra speed: Δv = q r B/2m", "The extra J is m r times the extra speed. So divide q r² B/2 by m r.", point("left.v", "left.electron")],
    ["1 tesla, r = 10⁻¹⁰ m: Δv = 8.8 m/s", "8.79 × 10¹⁰ times 10⁻¹⁰. At that distance the pull of one proton holds an electron that does 1.6 million m/s. So Δv is a tiny change."],
    ["m (v + Δv)²/r ≈ m v²/r + 2 m v Δv/r", "This is the pull it needs now. Multiply out the square. We leave out Δv², which is hundreds of thousands of times smaller still."],
    ["Extra pull needed: 2 m v Δv/r = q v B", "Put in Δv. The 2, the m and the r all cancel.", point("left.pull", "left.electron")],
    ["The magnetic force on it: q v B", "And here is the extra pull! The electron now moves through a field, and that pushes it sideways, straight along the radius. (The orange arrows in the sketch are drawn much too long.)", "Is there something new that pulls on the electron with just this force?", point("+left.magnetic", "+right.magnetic")],
  ], "So in a weak field the size of the circle stays the same. An electron that is sped up gets the extra pull inward. For one that is slowed down both turn around: it needs less pull, and the magnetic force points outward."),
  read("A magnet against the field", "The electron has gained the angular momentum q r² B/2. What magnet does that make? Now use μ = (q/2m) J. The extra magnet is q/2m times q r² B/2, and that is q² r² B/4m.",
    "Which way does it point, along the field or against it? Follow the arrows in the sketch. The growing field has pushed the electron around its circle, and the J that it gained points up, along B. For an electron μ points opposite to J. So the extra μ points down.",
    { kind: "free", shows: "The circle of an electron with what the growing field has added", alt: "A level circle with an electron on it, seen from the side and a little from above. The field B points up. The push of the growing field runs around the circle, against the clock as seen from above. The extra J points straight up out of the circle, and the extra μ straight down.", view: { turn: 0, lift: 24 }, parts: [
      { arrow: [[0.14, 0, 0], [0.14, 0, -1.4]], tone: "blue", label: "extra μ", side: "right", name: "mu" }, { circle: [0, 0, 0], r: 1.3, around: [0, 0, 1], fill: true, tone: "gold", name: "orbit" }, { arrow: [[-1.95, 0, -0.35], [-1.95, 0, 1.4]], tone: "quiet", label: "B", side: "left", name: "B" },
      { arrow: [[-0.14, 0, 0], [-0.14, 0, 1.4]], tone: "orange", label: "extra J", side: "right", name: "J" },
      { arrow: [[1.3 * cos(-50), 1.3 * sin(-50), 0], [1.3 * cos(-50) + 1.1 * cos(40), 1.3 * sin(-50) + 1.1 * sin(40), 0]], tone: "green", label: "push", side: "below", name: "push" }, { dot: [1.3 * cos(-50), 1.3 * sin(-50), 0], sign: "−", name: "electron" },
    ] },
    "That is the sign that fights the change, as always with induction. The field grew, so the new magnet points against it:",
    "extra μ = −(q² r²/4m) B",
    "The minus sign says: this new little magnet points against the field, so it is pushed toward where the field is weak. And notice that the charge comes in twice, once in the push and once in the magnet. So for a plus or a minus charge the answer is the same.",
    "A current in a copper wire would now die out, because the wire resists it. In an atom nothing resists. The extra motion stays as long as the field does. Take the field away, and an electric field the other way around takes it back."),
  work("Does the size come out right?", ["An electron does not run in a flat circle, it is spread over a ball. So what do we put in for r²? In our formula r is the distance from the axis, the line through the nucleus along the field. The formula holds r², so it is the average of the squared distance that counts. Let ⟨r²⟩ be this average for the distance from the nucleus itself.",
    { kind: "free", shows: "An electron somewhere in the ball around a nucleus, with an upright axis through the nucleus", alt: "The upper half of the ball around a nucleus, with an electron somewhere in it. An upright axis along the field B goes through the nucleus. The electron is z up from the nucleus along this axis, then x to one side and y to another. One line runs straight from the nucleus to the electron. Another runs level from the axis to the electron.", view: { turn: 20, lift: 20 }, points: { O: [0, 0, 0], Q: [0, 0, 1.3], X: [1.45, 0, 1.3], P: [1.45, -1.4, 1.3] }, parts: [
      { line: Array.from({ length: 37 }, (_, i): Spot => [2.4 * cos(5 * i) * cos(20), 2.4 * cos(5 * i) * sin(20), (2.4 * sin(5 * i)) / cos(20)]), closed: true, fill: true, tone: "blue", weight: "none", name: "ball" }, { arrow: [[0, 0, -0.35], [0, 0, 2.9]], tone: "quiet", weight: "thin", name: "field" }, { text: "B", at: [0.22, 0, 2.85], tone: "quiet", name: "field" },
      { line: "O Q", tone: "gold", weight: "thick", label: "z", side: "left", name: "z" }, { line: "Q X", tone: "purple", weight: "thick", label: "x", side: "above", name: "x" }, { line: "X P", tone: "purple", weight: "thick", label: "y", side: "right", name: "y" }, { angle: "O Q X", tone: "quiet", name: "x" }, { angle: "Q X P", tone: "quiet", name: "y" },
      { line: "O P", tone: "orange", weight: "thick", name: "nucleus" }, { line: "Q P", tone: "green", weight: "thick", name: "axis" }, { dot: "O", sign: "+", name: "nucleus" }, { dot: "P", sign: "−", name: "electron" },
    ] },
  ], [
    ["Distance from the nucleus, squared: x² + y² + z²", "Pythagoras in space. Let z run along the field. The distance itself is the orange line.", point("nucleus", "electron", "x", "y", "z")],
    ["On average each is a third of ⟨r²⟩", "In a ball the three directions share alike.", point("x", "y", "z")],
    ["Distance from the axis, squared: x² + y², or two thirds of ⟨r²⟩", "Only two of the three directions lie across the field. How far up or down the electron is does not count. This distance is the green line.", "Which of x, y and z tell you how far the electron is from the axis?", point("+axis", "electron", "x", "y")],
    ["¼ × 2/3 = 1/6", "Two thirds of a quarter is a sixth. We put it in the place of the ¼ in −(q² r²/4m) B."],
    ["extra μ = −(q²/6m) ⟨r²⟩ B", "And this is the result."],
  ], "Read it: electrons far from the nucleus count most, and heat does not appear at all."),
  read("How weak is it?", "Put in numbers, for an electron some 10⁻¹⁰ m from the nucleus, in 1 tesla. For an electron q²/6m is 4.7 × 10⁻⁹, and ⟨r²⟩ is 10⁻²⁰. So the extra magnet is 4.7 × 10⁻²⁹ A·m². A Bohr magneton is 9.27 × 10⁻²⁴, so this is only 5 millionths of one. That is why you never notice it.",
    "Now turn it around as a test. Take the measured push on water and ask how far out its electrons must be. The answer is about 0.7 × 10⁻¹⁰ m. That is just the size of an atom! The idea works. With a magnet and a scale you have measured how large atoms are."),
  work("Going deeper: ask the water", ["How do we get from the push on water to the size of its atoms? From the push one finds that in 1 tesla a cubic meter of water becomes a magnet of 7.2 A·m², against the field."], [
    ["3.3 × 10²⁸ × 10 = 3.3 × 10²⁹ electrons", "There are 3.3 × 10²⁸ molecules in a cubic meter of water. Each has 10 electrons, 8 from the oxygen and 1 from each hydrogen."],
    ["7.2/(3.3 × 10²⁹) = 2.2 × 10⁻²⁹ for each electron", "All of them point against the field, so they share the 7.2 evenly."],
    ["⟨r²⟩ = 2.2 × 10⁻²⁹/(4.7 × 10⁻⁹) = 4.7 × 10⁻²¹ m²", "Our formula turned around: divide the magnet by q²/6m and by the 1 tesla."],
    ["√(4.7 × 10⁻²¹) = 0.7 × 10⁻¹⁰ m", "The root gives a typical distance."],
  ], "The formula knows nothing about the size of an atom. We have put in only the charge and the mass of an electron, and a push that anyone can measure."),
  ask("Two electrons circle in opposite directions, so their magnets cancel. A magnet comes near. What do the extra pieces of magnetism do?", 1, [["They cancel too, since the electrons go opposite ways", "One electron is sped up and the other slowed down. Speeding up one and slowing down its opposite change the total the same way."], ["They add up, both pointing against the field", "Right. The extra piece depends on q² r² B and not on which way the electron was going. So every atom is diamagnetic."], ["They point along the field and pull the atom in", "Induced currents act against what makes them. Along the field would mean they help it grow."]]),
  read("Look at it from a carousel", "There is a prettier way to see all this. If you sit on something that turns at the rate ω, moving things seem to feel an extra sideways force, 2 m v × ω, the Coriolis force. It is not a push by anything. It only looks like one, because you turn.",
    "A magnetic field also gives a sideways force that goes with the speed, q v × B. They have the same form! (In both, the × says that the push is square to the motion, and that only the part of the motion across the axis or the field counts.) So here is an idea. Sit on a carousel and look at an atom in a magnetic field. If the carousel turns just right, the force that only seems to be there could cancel the one that really is."),
  work("Turn at just the right rate", ["The two forces are q v × B and 2 m v × ω. We want them equal and opposite, for every electron, however it moves. In the sketch we look down on the carousel, with the nucleus at its center. The field B comes toward us.",
    { kind: "free", shows: "A carousel seen from above, with a nucleus at its center and an electron that moves on a slant", alt: "A carousel, seen from above. It turns against the clock at the rate ω, and the field B comes toward you. The nucleus is at its center. An electron below the center moves up and to the right. The magnetic force q v B on it points to its left, square to its motion. The force 2 m v ω, which only seems to be there, is just as long and points to its right. A small arrow m ω² r points away from the center.", points: { O: [0, 0], e: [0, -1.35] }, parts: [
      { circle: "O", r: 2.9, fill: true, tone: "gold", weight: "thin", name: "disc" }, { arc: "O", r: 2.55, from: 100, to: 150, tip: true, tone: "purple", weight: "normal", label: "ω", side: "right", name: "turning" },
      ...[[1.7, 1.1], [2.2, -0.6], [-2.15, -0.95], [0.1, 1.55]].map(([x, y]): Part => ({ dot: [x, y], sign: "out", tone: "quiet", size: 0.7, name: "field" })), { text: "B", at: [2.15, 1.1], name: "field" }, { dot: "O", sign: "+", name: "nucleus" },
      { arrow: ["e", from([0, -1.35], 1.1, -90)], tone: "purple", weight: "thin", label: "m ω² r", side: "left", name: "outward" }, { arrow: ["e", from([0, -1.35], 1.35, 55)], tone: "green", label: "v", side: "right", name: "v" },
      { arrow: ["e", from([0, -1.35], 1.55, 145)], tone: "orange", weight: "thick", name: "magnetic" }, { text: "q v B", at: [-1.45, -0.02], tone: "orange", name: "magnetic" }, { arrow: ["e", from([0, -1.35], 1.55, -35)], tone: "blue", weight: "thick", name: "coriolis" }, { text: "2 m v ω", at: [1.5, -1.5], tone: "blue", name: "coriolis" }, { dot: "e", sign: "−", name: "electron" },
    ] },
  ], [
    ["2 m ω must be as large as q B", "Both forces are the speed times something, and both are square to it. In the sketch they point opposite ways. So if what stands with v is equal, the forces are equal for every speed and every direction.", point("magnetic", "+coriolis", "v", "electron")],
    ["ω = q B/2m", "Divide by 2m. Do it in the right direction, and the two cancel.", point("turning", "magnetic", "coriolis")],
    ["The outward force: m ω² r", "There is also a force outward on a carousel. The pull of the nucleus has the same form, but with the electron's own rate in the place of ω. In 1 tesla that rate is about 180,000 times faster than the carousel, some 1.6 × 10¹⁶ radians in each second against 8.8 × 10¹⁰. (In the sketch m ω² r is drawn much too long.)", point("+outward", "nucleus", "electron")],
    ["180,000² = 3 × 10¹⁰", "So the pull of the nucleus is some 30 billion times stronger. In a weak field the outward force is far too small to matter. (One more small force is left over, because the carousel itself moves through the field. It is of the same size, so it does not matter either.)", "The force goes with the square of the rate. How do the two forces compare?"],
  ], "So on this carousel the magnetic field is gone, as far as the electrons can tell."),
  read("The whole atom turns", "So: put any atom into a weak field, with all its electrons and all their pushes on each other. Seen from the carousel, it does exactly what it did with no field at all. Seen from the ground, it does the same and turns slowly as a whole at the rate q B/2m. This is Larmor's theorem.",
    { kind: "pair", names: ["From the carousel", "From the ground"], alt: "The orbit of an electron around a nucleus, drawn twice. The field comes toward you. From the carousel the orbit is an ellipse that stays where it is. From the ground the same ellipse turns slowly around the nucleus, against the clock.",
      left: { kind: "free", shows: "An ellipse around a nucleus", parts: [ellipse(0), { dot: [0, 0], sign: "+", name: "nucleus" }, onOrbit(0)] },
      right: { kind: "free", shows: "The same ellipse, turned a little farther each time", parts: [ellipse(0, true), ellipse(28, true), ellipse(56), onOrbit(56), { arc: [0, 0], r: 2.55, from: 2, to: 52, tip: true, tone: "orange", weight: "normal", name: "turning" }, { dot: [0, 0], sign: "+", name: "nucleus" }, { dot: [2.1, -1], sign: "out", tone: "quiet", size: 0.8, label: "B", side: "right", name: "field" }] },
    },
    "It covers precession and diamagnetism in one stroke. An orbit that was already there is carried around: precession. Our formula with g = 1 gives the same rate. And the turning itself is a new circling of charge: diamagnetism.",
    "Check that the size agrees. An electron at the distance r from the axis gets the extra speed ω r. So the extra angular momentum is mass times speed times distance, m r² ω. Put in ω = q B/2m, and it is q r² B/2. That is just what we found with the electric field.",
    "Only spin does not fit in, because it turns twice as fast. Its g is 2. From the carousel on which the orbits look undisturbed, you would still see the spins circle."),
  ask("What makes Larmor's theorem work for a complicated atom with many electrons?", 0, [["All electrons have the same charge for their mass, so one rate of turning cancels the magnetic force on every one", "Right. The pushes between them do not change when you look from a carousel, and the nucleus sits at the center."], ["The electrons do not push on each other", "They do, strongly. The theorem works anyway, because those pushes depend only on the distances."], ["The field is so weak that it does nothing to the electrons", "It makes the whole crowd turn. That is small, but it is just what we wanted to know."]]),
  read("Classical physics gives exactly zero", "Now a warning. All these pictures sound sensible, and they mix old physics with a little new. What if we are strict and use only classical physics, the physics from before the quantum, for a body that has settled at some temperature?",
    "The rule for heat is Boltzmann's: the chance of any motion depends only on its energy, as e^(−energy/kT). Here T is the temperature and k a constant. Two motions with the same energy are equally likely, whatever else is different about them.",
    "But a magnetic force always pushes sideways to the motion. It never does work, so it never changes the energy of motion. So the chance of each speed and each direction is the same with the field as without. Without it, as many electrons go left as right. Then so it is with it. No currents, no magnetism, at any temperature, in any material."),
  read("But what about the circles?", "You may object. In the lesson on charges in fields every free charge ran in circles, and a circle is a small magnet. Should they not add up?",
    "In the middle of a body they would. But near the wall a charge cannot finish its circle. It hits the wall, starts a new arc, hits it again, and so it works its way along the wall, the opposite way around. Those charges make one large loop, with the current against that of the small circles. In the sketch the small circles are blue, and the way along the wall is orange.",
    { kind: "free", shows: "A box with charges in a magnetic field, seen from above", alt: "A box with charges in a magnetic field, seen from above. In the middle each charge runs around a small circle, against the clock. Along the walls the charges run in half circles from bounce to bounce, and so they go around the whole box with the clock.", parts: [
      { line: [[0, 0], [7.2, 0], [7.2, 4.8], [0, 4.8]], closed: true, weight: "thick", name: "box" },
      ...[[1.8, 1.65], [3.6, 1.65], [5.4, 1.65], [1.8, 3.15], [3.6, 3.15], [5.4, 3.15]].flatMap(([x, y]): Part[] => [{ circle: [x, y], r: 0.5, tone: "blue", name: "middle" }, { arc: [x, y], r: 0.5, from: 10, to: 100, tip: true, tone: "blue", weight: "normal", name: "middle" }]),
      ...[0.6, 1.8, 3, 4.2, 5.4, 6.6].flatMap((x): Part[] => [...half([x, 4.8], 180), ...half([x, 0], 0)]),
      ...[1.2, 2.4, 3.6].flatMap((y): Part[] => [...half([0, y], -90), ...half([7.2, y], 90)]),
    ] },
    "The two cancel exactly. Boltzmann's rule has told us so without looking.",
    "What about our induced currents? In a classical body, bumps and friction would slowly wipe them out while it settles. (A cloud of charges that turns freely, with nothing to rub against, never settles in this way, and can keep its current.) So a magnet on your refrigerator door is proof that the world is quantum mechanical. The atom's angular momentum comes in fixed amounts, and it cannot run down."),
  read("What were our pictures worth?", "Then what were our pictures worth? They took one thing from the quantum without saying so: motion inside an atom that nothing can wear away. Grant them that, and they lead you right. The full quantum calculation gives the very same formula for the push on every atom."),
  ask("Why can classical physics not explain any magnet?", 1, [["It has no formula for magnetism", "It has very good ones for the fields and for the forces."], ["Magnetic forces do no work, so heat would leave no net current at all", "Right. Only quantum rules keep the atomic currents going."], ["Its numbers come out a little too small", "Not a little. They come out exactly zero."]]),
  read("Only certain directions", "What does quantum mechanics put in its place? Choose any direction, say that of the field, and call it z. Measure how much of an atom's angular momentum lies along it, J_z. (In the sketch a dotted line leads from the tip of the arrow to the axis z, and there you read it off.) For an arrow of the old kind you could find any value, from its full length when it points along z, through zero, to minus the full length.",
    "For an atom you never get just any value. You get one of a ladder of values, one unit ħ apart, from a largest to its opposite:",
    "J_z = j ħ, (j − 1) ħ, ... −j ħ",
    "The number j belongs to the atom. It is 0, ½, 1, 1½ and so on. An atom with j = 1½ gives 1½, ½, −½ or −1½. These are the green dots in the sketch. There are 2j + 1 rungs. The electron by itself has j = ½ and just two answers.",
    { kind: "pair", names: ["An old arrow", "An atom, j = 1½"], alt: "Two pictures of an arrow J beside an upright axis z, with a level line from its tip to the axis, which marks J_z. On the left the line can meet the axis anywhere from the full length up to the full length down. On the right it can meet the axis only at four places: 1½, ½, −½ and −1½.",
      left: shadow([{ line: [[0, -1.94], [0, 1.94]], tone: "green", weight: "thick", name: "values" }], 1), right: shadow([1.5, 0.5, -0.5, -1.5].map((m): Part => ({ dot: [0, m], tone: "green", size: 1.7, label: { 1.5: "1½", 0.5: "½", "-0.5": "−½", "-1.5": "−1½" }[String(m)], side: "left", name: "values" })), 0.5) }),
  read("Which ladders are possible?", "Could j be 0.7? No. Start at the top rung and go down in steps of one: 0.7, −0.3, −1.3. The opposite of 0.7 is −0.7, the dotted rung in the sketch, and we have stepped over it. From 1½ it works. You get 1½, ½, −½, −1½, and you land exactly on the opposite of the first.",
    { kind: "pair", names: ["j = 0.7", "j = 1½"], alt: "Two ladders. For j = 0.7 the rungs are at 0.7, −0.3 and −1.3. The opposite of the first, −0.7, lies between two rungs. For j = 1½ the rungs are at 1½, ½, −½ and −1½, and the last is the opposite of the first.",
      left: ladder([[0.7, "0.7"], [-0.3, "−0.3"], [-1.3, "−1.3"]], [-0.7, "−0.7"]), right: ladder([[1.5, "1½"], [0.5, "½"], [-0.5, "−½"], [-1.5, "−1½"]]) },
    "Why must the lowest rung be the opposite of the highest? Otherwise up and down would not be alike, and nothing in empty space tells them apart. Stand on your head, and the ladder must look the same.",
    "So from j to −j is a whole number of steps. How long is that way? From the top to the middle it is j, and from the middle to the bottom once more j. So 2j is 0, 1, 2, 3 and so on, and j is a whole number or a half more. And there is one rung more than there are steps, as with fence posts. That is why there are 2j + 1."),
  work("How long is the whole arrow?", ["We know what J can be along one direction. How long, then, is the whole arrow? Take a crowd of atoms with j = 1½ that nothing has lined up, so that each rung holds as many of them as any other. We count in units of ħ."], [
    ["J² is J_x² + J_y² + J_z²", "By Pythagoras, in space. The arrow is equally long in every atom of the crowd."],
    ["J² = 3 × the average of J_z²", "No direction is special, so on average the three are equal. And z is the one we know about."],
    ["The four squares: 2¼, ¼, ¼ and 2¼", "The average runs over the rungs: 1½, ½, −½ and −1½, each multiplied by itself."],
    ["Average: 5/4 = 1¼", "Their sum is 5, and there are four."],
    ["J² = 3 × 1¼ = 3¾", "In units of ħ²."],
    ["1½ × 2½ = 3¾", "The same number comes out of j × (j + 1). That is no accident. It works for any j."],
  ], "In general you find J² = j (j + 1) ħ². A step called “Going deeper” below shows why it is so for every j."),
  read("Never quite lined up", "Now compare. On the highest rung the part along the field is j ħ, and its square is j² ħ². But J² is j (j + 1) ħ². That is more than j² ħ², by another j ħ². So something is always left over for the directions sideways. So even on its highest rung an atom is never quite lined up with the field.",
    "For j = ½ it is far from it. The part along the field is 0.5, and the whole arrow is √0.75 = 0.87 long. The part divided by the whole is the cosine of the angle, 0.58. That is an arrow that leans over by 55°, as in the sketch, and this is the best it can do.",
    { kind: "free", shows: "The arrow J of an atom with j = ½ on its highest rung", alt: "The arrow J of an atom with j = ½ on its highest rung. The upright axis is the direction of the field. The arrow is 0.87 long and leans away from the axis by 55 degrees. Its part along the axis is 0.5. A dotted circle around the axis shows all the ways it could lean.", view: { turn: 0, lift: 18 }, points: { O: [0, 0, 0], T: [0.7071, 0, 0.5], C: [0, 0, 0.5], up: [0, 0, 0.95] }, parts: [
      { arrow: "O up", tone: "quiet", weight: "thin", label: "field", side: "above", name: "field" }, { circle: "C", r: 0.7071, around: [0, 0, 1], dash: true, tone: "purple", name: "circle" }, { line: "C T", tone: "quiet", dash: true, name: "circle" },
      { line: "O C", tone: "green", weight: "thick", label: "0.5", side: "left", name: "part" }, { arrow: "O T", tone: "orange", weight: "thick", label: "0.87", side: "right", name: "J" }, { angle: "C O T", label: "55°", name: "angle" },
    ] },
    "An old-fashioned top could point any way at all. For large j you can hardly tell the two apart: a toy top has a j of more than a million million million million million, and nobody could see its rungs. For an atom with j = ½ the difference is everything."),
  number("An atom has j = 2, so J_z can be 2, 1, 0, −1 or −2 units. Average the five squares and take three times that. What is J², in units of ħ²?", 6, "ħ²", "The squares are 4, 1, 0, 1 and 4. Divide their sum by 5, then multiply by 3.", "10 ÷ 5 = 2, and 3 × 2 = 6. The rule says the same: 2 × (2 + 1) = 6. If J pointed fully along z it would be only 4. The part you cannot get rid of lies sideways, in no direction you could name."),
  work("Going deeper: the rule for any j", ["We have tried j = 1½ and j = 2. Does J² = j (j + 1) ħ² hold for every ladder? Let m stand for a rung, as is the custom. (Here it is not the mass.) We need the sum of m² over all of them, and there is an old trick for that: look at the cubes."], [
    ["(m + 1)³ − m³ = 3 m² + 3 m + 1", "Multiply out the cube. The m³ cancels."],
    ["Add up the left side: (j + 1)³ + j³", "Write this line for every rung, from −j up to j, and add them all. Each cube is added in one line and taken away in the next. For j = 1 the three lines give (0³ − (−1)³) + (1³ − 0³) + (2³ − 1³), and that is 2³ + 1³. Only the two ends are left: (j + 1)³ from the top, and from the bottom −(−j)³, which is j³."],
    ["Add up the right side: 3 × (sum of m²) + 2j + 1", "The pieces with 3 m cancel, for each rung above zero has a partner below. And the 1 comes once for each of the 2j + 1 rungs.", "What do the pieces 3 m add up to, from −j to j?"],
    ["3 × (sum of m²) = (j + 1)³ + j³ − (2j + 1)", "The two sides are equal. Bring 2j + 1 over."],
    ["(j + 1)³ + j³ − (2j + 1) = 2 j³ + 3 j² + j", "Multiply out: j³ + 3 j² + 3 j + 1, one more j³, less 2j and less 1."],
    ["2 j³ + 3 j² + j = j (j + 1) (2j + 1)", "Multiply out the right side to check: j² + j times 2j + 1."],
    ["3 × (average of m²) = j (j + 1)", "An average is the sum divided by the number of rungs, and that is just 2j + 1."],
  ], "And three times the average is J², in units of ħ². So the rule holds for every ladder. Try it with j = 2: the sum of the squares is 10, and 3 × 10 = 30 is 2 × 3 × 5."),
  read("A ladder of energies", "A magnet has less energy along the field than against it. You have to work to turn it away, and you get the work back when it swings home. The energy is U = −μ_z B, where μ_z is the part of its moment along the field. (For the loop of current we wrote −μ B cos θ. That is the same, for the cosine gives the part along the field.)",
    "Now put the two together. The angular momentum along the field comes in rungs. The magnet goes with the angular momentum. So the magnet along the field comes in rungs as well, and so does the energy."),
  work("What is a rung worth?", ["We want the energy of an atom on a given rung. We write q for the size of the electron's charge, without its minus sign. The atom in the sketch has j = 1½. Without a field its four rungs all have the same energy. In a field they fan out, and higher up means more energy.",
    { kind: "free", shows: "One level without a field, and four in a field", alt: "Without a field there is one level. In a field dotted lines lead from it to four levels, one above the other and evenly spaced. From top to bottom they carry the numbers 1½, ½, −½ and −1½. The gap between two neighbors is g μ_B B.", parts: [
      { line: [[-3.3, 0], [-1.6, 0]], weight: "thick", name: "one" }, { text: "no field", at: [-2.45, -0.42], small: true, name: "one" }, { text: "field", at: [0.8, -2], small: true, name: "rungs" },
      ...[1.5, 0.5, -0.5, -1.5].flatMap((m, i): Part[] => [{ line: [[-1.6, 0], [0, m]], tone: "quiet", dash: true, name: "fan" }, { line: [[0, m], [1.6, m]], tone: "orange", weight: "thick", name: "rungs" }, { text: ["1½", "½", "−½", "−1½"][i], at: [2.2, m], tone: "blue", name: "numbers" }]),
      { span: [[2.9, 0.5], [2.9, 1.5]], away: 0, label: "g μ_B B", side: "right", name: "step" },
    ] },
  ], [
    ["μ_z = −g (q/2m) J_z", "The rule from the beginning. For an electron in an atom μ points against J, and that is the minus sign."],
    ["U = g (q/2m) B J_z", "Put this into U = −μ_z B. The sign turns around, for two minus signs make a plus."],
    ["(q/2m) ħ = μ_B", "The Bohr magneton is the magnet that belongs to one unit of angular momentum. So q/2m is μ_B/ħ."],
    ["U = g μ_B B × (J_z/ħ)", "Now J_z is counted in units of ħ, and that is the number of the rung.", point("numbers", "rungs")],
    ["One step: g μ_B B", "From rung to rung that number changes by 1. So all the gaps are alike, and they grow with the field.", "How far apart are two neighboring rungs in energy?", point("+step", "rungs")],
    ["A lone electron: +μ_B B and −μ_B B", "Its g is 2 and its rungs are ½ and −½. Twice a half is one."],
  ], "Read it as: g, times the Bohr magneton, times the field, times the number of the rung. So one energy level splits into 2j + 1 levels, evenly spaced."),
  read("Who pays for it?", "But did we not say that a magnetic force never changes an energy? A steady one does not. But while the field is switched on, there is the circling electric field from before, and an electric field can do work. It slows the electrons that circle one way and speeds up the others.",
    "A strictly classical body would shake itself back to where it was. With fixed rungs there is nothing in between to settle into, so the levels stay apart. (For spin there is no such picture. There we only know that the rule holds.)"),
  work("How small are the steps?", ["The steps are small. Compare them with the energy that heat hands around, in 1 tesla and at room temperature. We count in electronvolts, the energy that one electron gets from one volt, 1.6 × 10⁻¹⁹ joules."], [
    ["μ_B B = 9.27 × 10⁻²⁴ × 1 joules", "One Bohr magneton in a field of 1 tesla."],
    ["9.27 × 10⁻²⁴/(1.6 × 10⁻¹⁹) = 5.8 × 10⁻⁵", "Divide by the size of an electronvolt. So in 1 tesla one Bohr magneton is worth 0.058 thousandths of an electronvolt."],
    ["kT = 25.5 thousandths of an electronvolt", "This is the jostling of heat at room temperature. With k = 1.38 × 10⁻²³ and T = 296 K, k T is 4.1 × 10⁻²¹ joules. Divide by the size of an electronvolt again."],
    ["25.5/0.058 = 440", "So kT is some 440 times more. Heat can throw an atom onto any of its rungs, high or low.", "How many times more is that?"],
  ], "Hold on to this number. It decides how well atoms line up, and the next lesson begins there."),
  read("Seen in a flame", "The steps are small, but they can be seen in light. An atom gives off light when it drops from one level to a lower one, and the color tells how large the drop was. In 1896 Pieter Zeeman put a sodium flame between the poles of a magnet, and the sharp yellow lines in its light grew wider.",
    "With better instruments they split into several lines. Where the levels fan out, so do the colors: from each of the split levels the drop is a little different. In the sketch one arrow becomes four, and no two of them are equally long.",
    { kind: "levels", columns: ["no field", "field"], rough: "The split is drawn thousands of times too large.", alt: "Two pictures of an upper and a lower level of an atom. Without a field there is one drop from the upper to the lower level. In a field the upper level is split into two that lie close together, and the lower one into two that lie farther apart. So there are four drops, each of a different length.",
      levels: [{ energy: 0, name: "low", column: 0 }, { energy: 7, name: "high", column: 0 }, { energy: -1, name: "split low", column: 1 }, { energy: 1, name: "split low", column: 1 }, { energy: 6.667, name: "split high", column: 1 }, { energy: 7.333, name: "split high", column: 1 }],
      jumps: [{ from: 1, to: 0 }, { from: 4, to: 3 }, { from: 5, to: 3 }, { from: 4, to: 2 }, { from: 5, to: 2 }] }),
  graph("Fan them out", "Choose the atom's j and g, and raise the field.", "magnetlevels", "With j = ½ there are two levels, with j = 2 there are five. All steps are alike. For g = 2 a photon of 28 GHz climbs one step in a field of 1 tesla."),
  ask("An electron's spin circles 28 billion times a second in 1 tesla. A photon that lifts it from the lower to the upper level in 1 tesla has a frequency of 28 GHz. Is that a coincidence?", 2, [["Yes, one is a motion and the other a gap in energy", "Try other fields and other values of g. They always agree."], ["No, because the photon makes the electron circle", "It circles without any photon."], ["No, both are g (q/2m) B, once as a turning and once as an energy divided by ħ", "Right. The step is ħ times the rate of precession. The classical top and the quantum ladder are two views of one thing, and the next lesson puts it to work."]]),
], [
  "Diamagnetic things are weakly pushed toward weak field, at any temperature. Paramagnetic ones are pulled toward strong field, most of them harder in the cold.",
  "An atomic magnet goes with angular momentum: μ = g (q/2m) J, with g = 1 for orbits and 2 for spin.",
  "In a field it circles like a gyroscope at the rate g (q/2m) B.",
  "Switching on a field makes every atom a weak magnet against it: −(q²/6m) ⟨r²⟩ B. Seen another way, the atom in a weak field simply turns as a whole.",
  "Strict classical physics gives no magnetism at all.",
  "Along any direction J_z can only be j, j − 1, ... −j units of ħ, while J² = j (j + 1) ħ².",
  "In a field each level splits into 2j + 1 evenly spaced ones.",
]);
