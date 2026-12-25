import type { Part, Tone } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

type Place = [number, number];

/**
 * From the side: the surface on which the air has this many volts, where it has 100 for each meter and a post stands
 * on the ground. The post is one half of a slim egg, for which the voltage around it can be worked out exactly.
 */
const surface = (volts: number, [high, wide]: Place, reach: number): Place[] => {
  const a = Math.sqrt(high ** 2 - wide ** 2);
  const fade = (s: number) => Math.log((s + 1) / (s - 1)) / 2 - 1 / s;
  const at = (x: number, y: number) => 100 * y * (1 - fade(Math.max(1 + 1e-9, (Math.hypot(x, y + a) + Math.hypot(x, y - a)) / (2 * a))) / fade(high / a));
  return Array.from({ length: 61 }, (_, i) => {
    const x = reach * (i / 30 - 1) ** 3;
    let [low, top] = [0, high + volts / 100 + 1];
    for (let k = 0; k < 30; k++) if (at(x, (low + top) / 2) < volts) low = (low + top) / 2; else top = (low + top) / 2;
    return [x, low];
  });
};
/** A place on a circle around the middle, from the right and against the clock. */
const around = (r: number, degrees: number): Place => [r * Math.cos((degrees * Math.PI) / 180), r * Math.sin((degrees * Math.PI) / 180)];
/** The post itself. */
const post = ([high, wide]: Place): Place[] => Array.from({ length: 41 }, (_, i): Place => [wide * Math.cos((i * Math.PI) / 40), high * Math.sin((i * Math.PI) / 40)]);

/** A storm cloud with a flat top, from the side: the middle of its base, its width and its height. */
const tower = (x: number, y: number, wide: number, high: number): Place[] =>
  ([[-0.31, 0], [0.31, 0], [0.39, 0.09], [0.365, 0.21], [0.42, 0.32], [0.385, 0.45], [0.43, 0.57], [0.4, 0.7], [0.45, 0.8], [0.62, 0.9], [0.55, 1], [0, 1.02], [-0.55, 1], [-0.62, 0.9], [-0.45, 0.8], [-0.4, 0.7], [-0.43, 0.57], [-0.385, 0.45], [-0.42, 0.32], [-0.365, 0.21], [-0.39, 0.09]] as Place[]).map(([a, b]) => [x + a * wide, y + b * high]);
/** A small crystal of ice around this place. */
const hexagon = (x: number, y: number): Place[] => [0, 60, 120, 180, 240, 300].map((a) => [x + around(0.4, a)[0], y + around(0.4, a)[1]]);
/** Molecules spread through a box of 3.4 by 3.4, each with an arrow for its speed. The pressure goes with their number times the square of the speed. */
const molecules = (count: number, speed: number, tone: Tone): Part[] => Array.from({ length: count }, (_, i): Place => [0.4 + 2.6 * ((0.12 + i * 0.618034) % 1), 0.35 + (2.6 * (i + 0.5)) / count])
  .flatMap(([x, y], i): Part[] => [{ arrow: [[x, y], [x + around(speed, i * 137.5)[0], y + around(speed, i * 137.5)[1]]], tone, weight: "thin", name: "speed" }, { dot: [x, y], tone, size: 1.2, name: "molecules" }]);
/** A chain of straight pieces, each with a length and a direction. */
const zigzag = (from: Place, pieces: Place[]): Place[] => pieces.reduce<Place[]>((line, [long, way]) => [...line, [line.at(-1)![0] + around(long, way)[0], line.at(-1)![1] + around(long, way)[1]]], [from]);
/** A leader that has come down four equal steps from the cloud. */
const LEADER = zigzag([-0.2, 6.35], [[1.1, -70], [1.1, -112], [1.1, -58], [1.1, -100]]);
/** Pieces of the lightning channel between cloud and ground, from below. */
const CHANNEL: Place[] = [[0, 0], [0.12, 0.7], [-0.18, 1.35], [0.25, 2.05], [-0.05, 2.75], [0.3, 3.45], [0.05, 4.2]];

/** How strong the field is this many kilometers up: the curve of the graph "Going up". */
const fieldAt = (km: number) => 93.8 * Math.exp(-4.527 * km) + 44.4 * Math.exp(-0.375 * km) + 11.8 * Math.exp(-0.121 * km);
/** 13 field lines at the ground, in a mixed order, and how high up each of them starts: 5 is 3 km, and the lowest air is stretched. */
const lines = [9, 4, 12, 1, 7, 10, 3, 6, 13, 2, 8, 5, 11].map((k, x): Place => {
  let [low, top] = [0, 60];
  for (let i = 0; i < 40; i++) if (fieldAt((low + top) / 2) / fieldAt(0) > (k - 0.5) / 13) low = (low + top) / 2; else top = (low + top) / 2;
  return [x, 5 * Math.sqrt(low / 3)];
});

export const LESSON = lesson("atmosphere", "Electricity in the sky", "Why is there lightning?", "The air around you is part of a planet-sized electric circuit. Follow the current down, find out what pumps it back up, and see what really happens in a lightning flash.", 95, [
  read("A hundred volts a meter",
    "On a clear day, out in the open, the voltage of the air rises by about 100 volts for every meter you go up. Voltage is a height for charges: it says how much work it takes to carry one coulomb of plus charge to a place. Here we count from the ground, so the ground is at zero.",
    "So 5 meters up, level with the top of a lamp post, it is 500 volts. Yet nobody gets a shock from touching a lamp post, or from standing up. Why not?"),
  read("The zero goes up with the post",
    "Because the post is a good conductor, and it stands on the ground. In a conductor charges are free to move. If its top had another voltage than its foot, charge would run along the post until the difference was gone. So the post takes the voltage of the ground all the way to its top.",
    { kind: "free", shows: "A post on open ground and three surfaces of equal voltage", alt: "A post 5 meters high on open ground, seen from the side. The ground and the post are at 0 volts. Three lines show where the air is at 100, 200 and 300 volts. Far from the post they lie almost flat, about 1, 2 and 3 meters up. Near the post they climb steeply and pass over its top, close together.", parts: [
      { ground: [[-5.4, 0], [5.4, 0]] }, { text: "0 V", at: [-6.7, 0], name: "ground" }, { line: post([5, 0.3]), closed: true, fill: true, tone: "ink", name: "post" },
      ...[100, 200, 300].flatMap((volts): Part[] => [{ line: surface(volts, [5, 0.3], 5.4), tone: "purple", name: "surfaces" }, { text: `${volts} V`, at: [-6.7, surface(volts, [5, 0.3], 5.4)[0][1]], tone: "purple", name: "surfaces" }]),
      { span: [[5.7, 0], [5.7, 5]], label: "5 m", side: "right" },
    ] },
    "The purple lines are surfaces of equal voltage in the air, seen from the side: one at 100 volts, one at 200, one at 300. Over open ground they lie flat, one above the other, like floors in a house. None of them can go through the post, because the post is at zero from bottom to top. So they bend up and over it, like a cloth over a tent pole.",
    "You are a fairly good conductor too, so they do the same over your head, and over trees and houses. There is no voltage between your head and your feet, and so nothing drives a current through you."),
  read("The charge under your feet",
    "The field is the push on a plus charge, and plus charge is pushed from high voltage to low, as a ball rolls downhill. High voltage is up in the air, so the field points down.",
    { kind: "free", shows: "The field over open ground", alt: "Open ground with minus charge along its surface. Dotted lines mark 100 volts, 1 meter up, and 200 volts, 2 meters up. The field lines are arrows that come straight down and end on the minus charges. A small plus charge in the air is pushed down, the same way.", parts: [
      { ground: [[-3.4, 0], [3.4, 0]], label: "0 V", side: "below", name: "ground" },
      ...[1, 2].flatMap((m): Part[] => [{ line: [[-3.4, m], [3.4, m]], dash: true, tone: "purple", name: "surfaces" }, { text: `${m * 100} V`, at: [4.1, m], tone: "purple", name: "surfaces" }]),
      ...[-2.8, -1.4, 0, 1.4, 2.8].flatMap((x): Part[] => [{ arrow: [[x, 2.7], [x, 0.3]], tone: "blue", name: "field" }, { dot: [x, 0.13], sign: "−", name: "charge" }]),
      { text: "E", at: [-3.15, 2.4], tone: "blue", name: "field" },
      { arrow: [[0.7, 2.5], [0.7, 1.75]], tone: "orange", weight: "thick", name: "push" }, { text: "push", at: [0.7, 1.42], tone: "orange", name: "push" }, { dot: [0.7, 2.5], sign: "+", name: "push" },
    ] },
    "Something down there pulls plus charge toward it. So the ground must carry negative charge. The blue field lines come down and end on it.",
    "How much? Gauss's law told us that just outside a conductor the field is the charge on each square meter divided by ε₀, the fixed number of electricity. Turn that around, and the charge is ε₀ times the field: 8.85 × 10⁻¹² × 100 = 8.85 × 10⁻¹⁰. That is just under one billionth of a coulomb on each square meter. Over the whole Earth, 5.1 × 10¹⁴ square meters, that makes about 450,000 coulombs."),
  ask("Could you run a small lamp from the 500 volts between the ground and the air 5 meters up?", 2, [["Yes, 500 volts is plenty", "Voltage is only half of it. A lamp also needs a steady current."], ["Yes, but only on dry days", "The trouble is the same on any day."], ["No, the air can supply almost no current", "Right. Air is a very good insulator. As soon as you connect anything, the voltage collapses."]]),
  read("How do you measure it?",
    "You cannot just hold up a wire, for the wire would spoil what you want to measure. Like the lamp post, it carries the zero of the ground up to its tip. To take on the voltage of the air instead, it would need some charge from the air, and the air hardly gives any. That is what kept the lamp dark, too.",
    "There are two good ways around this. One leaves the voltage alone and looks at the charge on the ground. The other helps the wire to trade charge with the air."),
  read("A plate under a lid",
    "One way is to lay a metal plate flat on the ground and join it to the ground through a sensitive meter. The plate is now a piece of the ground, so it has its share of the minus charge. It is held there by the field, which pulls minus charge upward. The field ends on charge in the plate, as you see on the left.",
    { kind: "pair", names: ["Open", "Under a lid"], alt: "Two pictures of a metal plate that lies level with the ground and is joined to the ground through a meter. On the left the plate is open. The field lines come down and end on minus charge in the plate, and the needle of the meter rests in the middle. On the right a lid, joined to the ground, covers the plate. The field lines end on minus charge in the lid. There is none left in the plate, an arrow shows minus charge flowing down through the meter, and the needle has moved to one side.",
      left: { kind: "free", shows: "An open plate", parts: [
        { ground: [[-2, 0], [-1.05, 0]] }, { ground: [[1.05, 0], [2, 0]] }, { thing: "plate", at: [0, 0], size: 0.85, name: "plate" }, { line: [[0, -0.1], [0, -1.7]], name: "wire" }, { thing: "meter", at: [0, -0.95], size: 0.75, turn: 21, name: "meter" }, { line: [[-0.4, -1.7], [0.4, -1.7]], weight: "thick", name: "wire" },
        ...[-0.6, 0, 0.6].flatMap((x): Part[] => [{ arrow: [[x, 2], [x, 0.42]], tone: "blue", name: "field" }, { dot: [x, 0.22], sign: "−", size: 0.8, name: "charge" }]), { line: [[-2, 2], [2, 2]], weight: "none" },
      ] },
      right: { kind: "free", shows: "A plate under a lid", parts: [
        { ground: [[-2, 0], [-1.05, 0]] }, { ground: [[1.05, 0], [2, 0]] }, { thing: "plate", at: [0, 0], size: 0.85, name: "plate" }, { line: [[0, -0.1], [0, -1.7]], name: "wire" }, { thing: "meter", at: [0, -0.95], size: 0.75, name: "meter" }, { line: [[-0.4, -1.7], [0.4, -1.7]], weight: "thick", name: "wire" },
        { line: [[-1.35, 0], [-1.35, 0.7], [1.35, 0.7], [1.35, 0]], tone: "gold", weight: "thick", name: "lid" }, ...[-0.6, 0, 0.6].flatMap((x): Part[] => [{ arrow: [[x, 2], [x, 1.18]], tone: "blue", name: "field" }, { dot: [x, 0.95], sign: "−", size: 0.8, name: "charge" }]),
        { arrow: [[0.75, -0.5], [0.75, -1.5]], tone: "orange", name: "flow" }, { dot: [0.75, -0.5], sign: "−", size: 0.8, name: "flow" }, { line: [[-2, 2], [2, 2]], weight: "none" },
      ] } },
    "Now cover the plate with a grounded lid, as on the right. The field lines end on the lid instead. The field no longer reaches the plate, nothing holds its charge in place, and so its charge flows off through the meter, whose needle moves. Uncover it, and the charge flows back. From the amount you know the field:",
    "charge per square meter = ε₀ E",
    "So divide by ε₀, and you have the field. It is very little charge to catch. Modern instruments do this with a spinning cover, many times a second, and a steady to and fro is much easier to measure than one tiny push."),
  read("A wire that finds the voltage by itself",
    "The other way is to give a raised wire some means of trading charge with the air, such as a flame or a speck of radioactive material at its tip. Both fill the air around the tip with charged particles, and these can carry charge across.",
    "Say the air at the tip is at 200 volts and the wire, on an insulating handle, is still at zero. Then a field points from the air to the wire and pushes plus charge onto it. That raises the voltage of the wire, as long as there is any difference left. So it leaks until it has the same voltage as the air around it, and then you read that voltage off."),
  number("Fair-weather air has about 100 volts per meter. Over open ground, how many volts between the ground and the air 30 m up?", 3000, "V", "Multiply.", "100 × 30 = 3,000 volts, and quite harmless."),
  read("Air is not a perfect insulator",
    "Leave a charged ball on a good glass stand. After some minutes the charge is gone, and a better stand hardly helps. It has leaked through the air.",
    "A neutral molecule that flies past cannot take charge from the ball. So some molecules in the air must be charged. We call them ions. A molecule that has lost an electron is a plus ion. One that has caught an extra electron is a minus ion. If the ball is plus, it pulls in minus ions, and each one that arrives cancels a little of its charge.",
    "What makes them? To knock an electron off a molecule takes a far harder blow than the bumps between molecules in ordinary air."),
  read("A balloon ride in 1912",
    "For a while people thought it was radioactivity in the ground. Its rays do hit hard enough. But air stops such rays little by little. Then the ions should become fewer as you go up, like the dotted line in the sketch.",
    { kind: "curves", x: [0, 5.2], y: [0, 2.9], names: ["height, km", "ions"], curves: [{ of: "0.93 + 0.07 exp(-x / 0.15) + 0.0026 x^4", label: "found", tone: "orange" }, { of: "exp(-x / 0.8)", label: "expected", tone: "blue", dash: true }], ticks: { x: [[1, "1"], [3, "3"], [5, "5"]], y: [[1, "1"], [2, "2"]] }, rough: "Only the shapes count here. The number at the ground is called 1.", alt: "The number of ions against the height, from the ground to 5 kilometers. If their cause were in the ground, the number would fall toward zero, as a dotted line shows. What Hess found falls only a little at first, then rises faster and faster, to more than twice the number at the ground." },
    "In 1912 Victor Hess went up in a balloon to more than 5 kilometers to check. The orange line shows what he found. At first their number did drop a little. Then it grew and grew, and at the top it was more than twice what it was at the ground. Something was coming from above.",
    "That is how cosmic rays were discovered, fast particles from space that knock electrons off air molecules. (The ground does its share too. In the lowest kilometer over land, radioactive rocks and the gas that seeps from them make many of the ions.)"),
  read("How the ions drift",
    "In the field, these ions drift, plus ones down and minus ones up. Air molecules are always in the way, so they are slow. The pull adds a little speed, the next bump takes it away again, and what is left is a small steady drift. Twice the field gives twice the drift. A small ion in the fair-weather field moves 1 or 2 centimeters a second.",
    { kind: "free", shows: "Plus ions that drift down and minus ions that drift up", alt: "The field E points down to the ground. Plus ions drift down, along with it. Minus ions drift up, against it. A thick arrow for the current points down, and it stands for both streams together.", parts: [
      { ground: [[-3.6, 0], [3.8, 0]] }, { arrow: [[-3.2, 2.9], [-3.2, 0.2]], tone: "blue", label: "E", side: "left" },
      ...([[-2.2, 2.7], [-1.5, 1.9], [-2.1, 1.15]] as Place[]).flatMap(([x, y]): Part[] => [{ arrow: [[x, y], [x, y - 0.75]], tone: "ink", weight: "thin", name: "plus" }, { dot: [x, y], sign: "+", name: "plus" }]),
      ...([[0.2, 0.35], [0.9, 1.15], [0.25, 1.95]] as Place[]).flatMap(([x, y]): Part[] => [{ arrow: [[x, y], [x, y + 0.75]], tone: "ink", weight: "thin", name: "minus" }, { dot: [x, y], sign: "−", name: "minus" }]),
      { arrow: [[2.6, 2.9], [2.6, 0.2]], tone: "orange", weight: "thick", label: "current", side: "right" },
    ] },
    "The two streams do not cancel. Minus charge that leaves the ground makes it more plus, just as plus charge does that arrives. So both are a current that flows down, the thick arrow.",
    "If an ion sticks to a speck of dust or smoke, it becomes hundreds of times slower still. The pull on it is the same as before, but now it has to drag the whole speck along. So dirty air conducts worse than clean air. The same small current then needs a stronger field to push it, for with fewer quick ions each of them has to go faster."),
  work("Going deeper: count the current", ["Clean air near the ground has some 500 plus ions in each cubic centimeter, and about as many minus ions. The same space holds 2.5 × 10¹⁹ molecules, so ions are rare. How much charge comes down through one square meter in a second?", {
    kind: "free", shows: "A square meter with a flat box of air over it", rough: "The box is drawn much too high.", alt: "A square, 1 meter by 1 meter, with a flat box of air standing on it, 0.015 meters high. Every plus ion comes down by the height of the box in one second. Those in the box get through the square. Those above it come too late. A minus ion drifts up.", view: { turn: 28, lift: 20 }, parts: [
      { line: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], closed: true, fill: true, tone: "blue", weight: "thick", name: "square" }, { text: "1 m", at: [0.5, 0, -0.13], name: "square" }, { text: "1 m", at: [1.1, 0.55, -0.1], name: "square" },
      ...([[0, 0], [1, 0], [1, 1], [0, 1]] as Place[]).map(([x, y]): Part => ({ line: [[x, y, 0], [x, y, 0.4]], tone: "gold", name: "box" })), { line: [[0, 0, 0.4], [1, 0, 0.4], [1, 1, 0.4], [0, 1, 0.4]], closed: true, fill: true, tone: "gold", name: "box" },
      ...([[0.2, 0.3, 0.2], [0.3, 0.7, 0.24], [0.66, 0.3, 0.16], [0.3, 0.6, 0.86], [0.85, 0.55, 0.92]] as const).flatMap(([x, y, z]): Part[] => [{ arrow: [[x, y, z], [x, y, z - 0.4]], tone: "orange", weight: "thin", name: "fall" }, { dot: [x, y, z], sign: "+", size: 0.9, name: "ions" }]),
      { arrow: [[1, 1, 0.5], [1, 1, 0.9]], tone: "blue", weight: "thin", name: "minus" }, { dot: [1, 1, 0.5], sign: "−", size: 0.9, name: "minus" },
      { span: [[0, 0, 0], [0, 0, 0.4]], away: 12, label: "0.015 m", side: "left", name: "high" },
    ] }], [
    ["500 × 10⁶ = 5 × 10⁸ ions in each cubic meter", "A cubic meter is a million cubic centimeters. We begin with the plus ions.", point("ions")],
    ["In one second they come down 0.015 m", "That is 1.5 centimeters, in the middle between 1 and 2.", point("+fall", "+high")],
    ["5 × 10⁸ × 0.015 = 7.5 × 10⁶ ions pass", "The ions that get through the square meter in this second are those that were less than 0.015 m over it. They fill the flat gold box of 1 × 0.015 cubic meters.", "Which ions get through our square meter in this one second, and which come too late?", point("square", "+box")],
    ["7.5 × 10⁶ × 1.6 × 10⁻¹⁹ = 1.2 × 10⁻¹² C", "Each plus ion lacks one electron, so it brings a charge of 1.6 × 10⁻¹⁹ coulombs."],
    ["With the minus ions: 2.4 × 10⁻¹² C each second", "They add as much again. A coulomb each second is an ampere, so this is about 2 millionths of a millionth of an ampere.", point("+minus")],
  ], "A current is how many carriers there are, times the charge of each, times how fast they drift. (Our count is for one place. Averaged over the Earth, one measures a little more.)"),
  graph("Going up", "This is the usual strength of the field at each height, from a formula fitted to balloon measurements. Move to the height you want to read off. Under the graph you also find the voltage there: the volts of all the meters below, added together. Guess first: does it climb as quickly at 10 kilometers as it does near the ground?", "skyfield", "The field drops quickly in the first kilometer and is small by 10 kilometers. The voltage still climbs, but more and more slowly, and levels off at a few hundred thousand volts. Measurements differ, from about 200,000 to 400,000. The curve starts at 150 volts per meter and not at 100, because it was fitted over land, where dust and smoke near the ground make the air a poorer conductor."),
  ask("The same small current flows down through every level of the air. Why is the field weaker high up?", 0, [["High air conducts better, so a weaker push drives the same current", "Right. There are more cosmic rays up there, and the ions fly farther between collisions in thin air. Above about 50 kilometers the air conducts so well that it is practically all at one voltage, like the outer plate of a giant capacitor. (That is still below the ionosphere, the layer that throws radio waves back.)"], ["It is farther from the charge on the ground", "The ground is a very wide sheet, and the field of a sheet does not fade with distance. What weakens it is positive charge spread through the lower air."], ["Gravity is weaker up there", "At 10 kilometers gravity is only 0.3 percent weaker, and it has no part in this."]]),
  read("Where the field lines start",
    "The field lines end on the minus charge of the ground. By Gauss's law a line can start only on plus charge. So where is it?",
    "Look at the graph again. A strong field means that many lines pass through each square meter. At the ground the field is 150, and 3 kilometers up it is only about 23. So if you draw 150 lines at the ground, only 23 of them come from higher up. The other 127 must have started on the way.",
    { kind: "free", shows: "Field lines above the ground", rough: "The lowest air is drawn stretched, or the shortest lines could not be seen.", alt: "Thirteen field lines come down and end on the ground. Only two of them come from higher up than 3 kilometers. The other eleven start at plus ions in the air, most of them far below that height.", parts: [
      { ground: [[-0.8, 0], [13.2, 0]] }, { line: [[-0.8, 5], [13.2, 5]], dash: true, tone: "quiet", name: "high" }, { text: "3 km", at: [14.4, 5], name: "high" },
      ...lines.flatMap(([x, y]): Part[] => [{ arrow: [[x, Math.min(y, 6.4)], [x, 0.05]], tone: y > 5 ? "orange" : "blue", weight: "thin", name: y > 5 ? "above" : "below" }, ...(y > 5 ? [] : [{ dot: [x, y], sign: "+", size: 0.72, name: "ions" } as Part])]),
    ] },
    "In the sketch that is two of 13, the orange ones. So of every 100 lines that reach the ground, about 85 have started in those lowest 3 kilometers.",
    "The air near us holds a thin mist of extra plus ions."),
  work("Going deeper: how thin is the mist?", ["Gauss's law can count these ions for us. What comes out of a closed box, less what goes in, is the charge inside it divided by ε₀. Take a tall box that stands on the ground, one square meter wide and 1 kilometer high. On the graph the field is 150 at its bottom and 42 at its top. The two arrows are drawn as long as that.", {
    kind: "free", shows: "A tall box of air on the ground", rough: "The box is drawn much too wide.", alt: "A tall box of air, 1 kilometer high. At its top a short arrow of the length 42 points down into the box. At its bottom a long arrow of the length 150 points down out of it. In the box there are a few extra plus ions.", parts: [
      { line: [[-0.75, 0], [0.75, 0], [0.75, 3.4], [-0.75, 3.4]], closed: true, fill: true, tone: "gold", name: "box" }, { span: [[-0.95, 0], [-0.95, 3.4]], label: "1 km", side: "left", name: "high" },
      { arrow: [[0, 3.72], [0, 3.3]], is: 42, tone: "blue", name: "top" }, { text: "42 in", at: [0.62, 3.75], tone: "blue", name: "top" }, { arrow: [[0, 0.35], [0, -1.15]], is: 150, tone: "orange", name: "bottom" }, { text: "150 out", at: [0.82, -0.75], tone: "orange", name: "bottom" },
      ...([[-0.4, 1.1], [0.35, 1.5], [-0.25, 2.1], [0.4, 2.6], [0, 0.75]] as Place[]).map((at): Part => ({ dot: at, sign: "+", size: 0.8, name: "ions" })),
    ] }], [
    ["150 − 42 = 108", "At the top 42 go in, and at the bottom 150 come out. Nothing passes through the side walls, because the field points straight down. So 108 more come out than go in.", "How much more comes out of the box than goes in?", point("top", "bottom")],
    ["Charge inside: 8.85 × 10⁻¹² × 108 = 9.6 × 10⁻¹⁰ C", "Multiply by ε₀. More comes out than goes in, so the charge is plus.", point("+ions")],
    ["9.6 × 10⁻¹⁰ ÷ (1.6 × 10⁻¹⁹) = 6 × 10⁹ ions", "Each extra plus ion brings 1.6 × 10⁻¹⁹ coulombs.", point("ions")],
    ["6 × 10⁹ ÷ 10⁹ = 6 in each cubic centimeter", "The box holds 1,000 cubic meters, and each of them is a million cubic centimeters. That makes 10⁹.", point("box")],
  ], "So where there are 500 minus ions, there are 506 plus ions. This excess of six is the whole mist, and it is enough to make most of the field at the ground."),
  read("How the mist gathers",
    "How did the extra plus ions get there? Think of a wide road that runs into a narrow one. Plus ions drift down out of air that conducts well into air that conducts badly. At first more arrive than can get through, and they pile up.",
    "Now the pile itself begins to push, for plus repels plus. The pile holds back the ions above it and pushes harder on those below. It grows until the same current gets through at every height, and then it stays as it is.",
    "So nobody has to arrange the field. It sets itself to whatever each layer of air needs."),
  work("The pile-up in numbers", ["Take two layers of air, equally thick. The upper one conducts four times as well as the lower one. At the start the field is 100 volts per meter in both. Let us say that the lower layer then lets 1 unit of charge through each second, and the upper one 4. The sketch will show both at three moments, with a blue arrow for the field.", {
    kind: "free", shows: "Two layers of air, and the field in each at three moments", alt: "Two layers of air, one on the other, at three moments side by side. The upper one conducts well, the lower one badly. At first the field is equally strong in both, 100 and 100, and nothing lies between them. Later there is plus charge where the layers meet. It pushes up into the upper layer and down into the lower one, and the field is 60 above and 140 below. In the end the pile is half as large again, and the field is 40 above and 160 below.", parts: [
      ...[0, 3, 6].flatMap((x): Part[] => [{ line: [[x, 0], [x + 2.7, 0], [x + 2.7, 2.5], [x, 2.5]], closed: true, fill: true, tone: "green", weight: "none", name: "good" }, { line: [[x, 0], [x + 2.7, 0], [x + 2.7, -2.5], [x, -2.5]], closed: true, fill: true, tone: "gold", weight: "none", name: "poor" }, { line: [[x, 0], [x + 2.7, 0]], tone: "quiet", weight: "thin", name: "layers" }]),
      { text: "good\nair", at: [-0.95, 1.25], tone: "green", name: "good" }, { text: "poor\nair", at: [-0.95, -1.25], tone: "gold", name: "poor" },
      // The charge in the pile goes as the difference between the two fields: 0, 80 and 120.
      ...([[0, 100, 100, "at first", "start", "start"], [3, 60, 140, "later", "later", "pile"], [6, 40, 160, "in the end", "end", "end"]] as const).flatMap(([x, above, under, when, name, pile]): Part[] => [
        { text: when, at: [x + 1.35, 2.95], name: pile },
        { arrow: [[x + 2.15, 1.3 + above / 150], [x + 2.15, 1.3 - above / 150]], tone: "blue", label: String(above), side: "left", name }, { arrow: [[x + 2.15, -1.3 + under / 150], [x + 2.15, -1.3 - under / 150]], tone: "blue", label: String(under), side: "left", name },
        ...Array.from({ length: (under - above) / 40 }, (_, i): Part => ({ dot: [x + 0.45 + 0.6 * i, 0], sign: "+", size: 0.8, name: pile })),
      ]),
      { arrow: [[3.45, 0.25], [3.45, 1.15]], tone: "orange", name: "push" }, { arrow: [[3.45, -0.25], [3.45, -1.15]], tone: "orange", name: "push" },
    ] }], [
    ["4 arrive, 1 leaves", "So each second 3 units of plus charge are left behind where the two layers meet.", point("start")],
    ["The field gets weaker above the pile and stronger below it", "The pile pushes plus charge away on both sides. Above it that is up, against the old field. Below it that is down, along with the old field.", "What does the pile do to the field above it, and what to the field below?", point("+pile", "+push")],
    ["Say 60 above and 140 below: 2.4 arrive, 1.4 leave", "The current goes in step with the field, so 4 × 0.6 = 2.4 and 1 × 1.4 = 1.4. The pile still grows, but more slowly. (The two fields always add up to 200, because the voltage over both layers together stays what it was.)", point("+later", "pile")],
    ["40 above and 160 below: 1.6 arrive, 1.6 leave", "4 × 0.4 = 1.6 and 1 × 1.6 = 1.6. Now nothing is left behind any more, and the pile stops growing.", "At which two fields does exactly as much leave as arrives?", point("+end")],
  ], "The poor layer has ended up with four times the field of the good one, and the same current runs through both."),
  ask("On a smoky morning the lowest layer of air conducts only half as well as usual. Higher up nothing has changed. What happens to the field near the ground?", 1, [["It drops to about half, because there are fewer ions to carry charge", "At first the current there is indeed cut in half. But the ions from above keep arriving. What happens when more come in than go out?"], ["It grows to about double", "Right. Plus ions pile up above the smoke until the push is strong enough to drive nearly the old current through bad air. This is so reliable that old records of the field have been used to work out how smoky a city once was."], ["Nothing, because the voltage of the high layer is still the same", "The total voltage is the same, but it is shared out differently. The layer that conducts worst takes the largest share for each meter, as with resistors in a row."]]),
  read("A battery that should be flat",
    "The current is tiny: a few millionths of a millionth of an ampere through each square meter. But the Earth is large. In all it comes to about 1,800 amperes, always flowing down, at a few hundred thousand volts. Coulombs each second times joules for each coulomb are joules each second, or watts. With 300,000 volts that is some 500 million watts, the output of a power station. (These are the classic numbers. Newer estimates of the current run from about 1,000 to 2,000 amperes.)",
    "It carries positive charge to the ground and so uses up the negative charge there. Every plus ion that lands cancels one of the extra electrons. So the Earth and its high air are like a charged battery with a leak. How long can such a battery last?"),
  number("The Earth's surface is 510 million million square meters, 5.1 × 10¹⁴. If 1,800 amperes come down all over it, how many picoamperes (10⁻¹² A) go through each square meter?", 3.53, "pA", "Divide the current by the area.", "1,800 / (5.1 × 10¹⁴) = 3.5 × 10⁻¹² A, or 3.5 picoamperes. So you would need the current from a square field more than half a kilometer on each side to get one millionth of an ampere."),
  number("The ground holds 450,000 coulombs. At a steady 1,800 amperes, how many minutes until it is used up? (An ampere is a coulomb per second.)", 4.17, "min", "Divide to get seconds, then divide by 60.", "450,000 / 1,800 = 250 seconds, about 4 minutes. In truth the current weakens as the charge drains, so it would take longer. But in half an hour practically nothing would be left. Yet the field has been there as long as anyone has measured. So something must be pumping the charge back."),
  work("Going deeper: slower and slower", ["The 250 seconds hold for a steady current: that is the dotted line. But the current weakens as the charge drains. What does that do to the time?", {
    kind: "curves", x: [0, 1900], y: [0, 1.12], names: ["seconds", "charge"], curves: [{ of: "exp(-x / 250)", tone: "orange", name: "true" }, { of: "1 - x / 250", to: 250, tone: "blue", dash: true, name: "steady" }], ticks: { x: [[250, "250"], [1800, "1,800"]], y: [[1, "all"]] }, marks: [{ x: 250, name: "third", drop: ["", "0.37"] }, { x: 1800, name: "end" }], alt: "The charge left on the ground against the time. With a steady current it falls along a straight dotted line and is gone after 250 seconds. The true curve starts just as steeply and then gets flatter and flatter. After 250 seconds 0.37 of the charge is left, and after 1,800 seconds almost nothing.",
  }], [
    ["Half the charge, half the field", "The charge on the ground makes the field: charge on each square meter = ε₀ E."],
    ["Half the field, half the current", "The ions drift half as fast."],
    ["The current is always the charge divided by 250 seconds", "At the start that is 450,000 ÷ 250 = 1,800 amperes. When half of the charge is left, it is half of that.", point("steady")],
    ["Left after the time t: the share e^(−t / 250)", "In each second the same share is lost, one part in 250. Whatever loses the same share in equal times fades like this. You know it from the thin air on a mountain. Here t is in seconds, and e is 2.718.", point("+true")],
    ["After 250 seconds: e^(−1) = 0.37", "More than a third is still there. With a steady current nothing would be left.", point("+third", "steady")],
    ["After half an hour: e^(−7.2) = 0.0007", "Half an hour is 1,800 seconds, and 1,800 ÷ 250 = 7.2. Less than a thousandth is left.", "How much do you think is left after half an hour?", point("+end")],
  ], "So the weakening helps for some minutes, but it does not save the battery. Without a pump the fair-weather field would be gone in half an hour, all over the Earth."),
  read("A clue from the middle of the ocean",
    "What charges the battery? The best clue came from ships. Over land, smoke and dust disturb the field. Over the open sea the air is clean, and there you find a regular daily rise and fall, of 15 to 20 percent up and down from the average.",
    "You might think of the Sun. Then each place should have its peak at the same hour of its own day. But the strange thing is when it really comes. On the Atlantic, on the Pacific, wherever you are, the field is strongest at the same moment: about 19:00 by London time. It does not care about the clock where you are."),
  graph("The whole Earth at once", "A smoothed version of what the ships found, drawn against your own local clock. Change your distance from London time. Keep an eye on two things: when the peak comes on your clock, and when it comes on London's.", "earthclock", "On your clock the peak moves around. On London's clock it stays at 19:00. The high air conducts so well that it has one voltage all around the Earth, so when that voltage rises, it rises everywhere together. (The real curve is less regular than this one. Its low comes near 3 or 4 in the morning, London time.)"),
  read("One voltage all the way around",
    "Pour water into a bathtub at one end, and the level rises at the other end too, because water runs sideways so easily. The high air does the same with charge. Bring plus charge up to it at one place, and it soon spreads around the whole globe.",
    { kind: "free", shows: "The Earth and the layer of high air around it", rough: "The air is drawn much too thick.", alt: "The Earth with a ring around it, the high air that conducts well. At one place plus charge is brought up to the ring. Two bent arrows show how it spreads along the ring both ways around. Everywhere on the ring there is plus charge, and all around the globe equally long arrows of the field point from the ring down to the ground.", parts: [
      { circle: [0, 0], r: 2.55, tone: "purple", weight: "thick", name: "high" }, { thing: "planet", at: [0, 0], size: 2.7, name: "earth" },
      ...[90, 45, 0, -45, -90, -135, 180].map((a): Part => ({ arrow: [around(2.4, a), around(1.45, a)], tone: "blue", name: "field" })), { arrow: [around(1.45, 135), around(2.42, 135)], tone: "orange", weight: "thick", name: "up" },
      { arc: [0, 0], r: 2.95, from: 128, to: 68, tip: true, tone: "orange", name: "spread" }, { arc: [0, 0], r: 2.95, from: 142, to: 202, tip: true, tone: "orange", name: "spread" },
      ...[110, 67, 22, -22, -67, -112, 202, 158].map((a): Part => ({ dot: around(2.55, a), sign: "+", size: 0.75, name: "plus" })), { text: "high air", at: [3.25, 2.25], tone: "purple", name: "high" }, { text: "E", at: [1.95, 0.35], tone: "blue", name: "field" },
    ] },
    "And the blue field where you stand depends on that level. The voltage between the high air and the ground is shared out over all the meters in between. If it goes up by a tenth, each meter gets a tenth more, on every ocean at once."),
  ask("What does it tell us that the peak comes at one moment for the whole Earth?", 1, [["The local Sun causes it", "Then it would come at the same local time everywhere, say noon, and not at the same moment."], ["Something charges the whole high layer, and works hardest at 19:00 London time", "Right. And what is busiest then? It is late afternoon in South America, the time of its great thunderstorms. The classic count is some 40,000 thunderstorms a day around the world, about 1,800 at any one time. If each pumps about one ampere, that makes the 1,800. Newer counts find only about 1,000 at a time, and not all pump alike, so the sum is less neat than it looks. Satellites that count flashes from above confirm the daily rhythm in broad outline. The exact numbers, and the share of rain clouds without lightning, are still being worked on."], ["London makes the electricity", "London only gives us the clock."]]),
  read("The engine of a storm",
    "A thunderstorm is a heat engine that runs on wet air. What lifts the air? Take a lump of air that is warmer than the air around it. Its pressure is the same as outside, for otherwise it would swell or shrink until it was. Warm molecules are faster, as the longer arrows show, and hit harder. So fewer of them in each cubic meter make the same pressure. So the lump is lighter than the air it pushes aside, and it floats up like a hot-air balloon.",
    { kind: "pair", names: ["Air around", "The warm lump"], rough: "The difference is drawn much too large.", alt: "Two boxes of the same size. The one with the air around holds 12 molecules with short arrows for their speed. The one with the warm lump holds only 8 molecules, with longer arrows. Both have the same pressure.",
      left: { kind: "free", shows: "Air around the lump", parts: [{ line: [[0, 0], [3.4, 0], [3.4, 3.4], [0, 3.4]], closed: true, tone: "quiet", name: "box" }, ...molecules(12, 0.5, "blue")] },
      right: { kind: "free", shows: "Air in the warm lump", parts: [{ line: [[0, 0], [3.4, 0], [3.4, 3.4], [0, 3.4]], closed: true, tone: "quiet", name: "box" }, ...molecules(8, 0.5 * Math.sqrt(12 / 8), "orange")] } },
    "But on the way up the lump gets colder. So everything depends on one question: is it still warmer than the air around it when it gets there?"),
  read("How fast does it cool?",
    "Air that rises expands, since less air weighs on it from above. It has to push its surroundings aside, and it pays for that work with its own heat. So it cools, by about 10 degrees for each kilometer. The lump in the sketch starts with 30 °C, and at 1 kilometer it is down to 20.",
    { kind: "free", shows: "A lump of air that rises, swells and cools", rough: "The lump is drawn small, and it swells much less than this.", alt: "A lump of air at four heights, one above the other, a little larger each time. At the ground it has 30 °C. At 1 kilometer, where the cloud begins, it has 20 °C, 10 degrees less. At 2 kilometers it has 14 °C and at 3 kilometers 8 °C, only 6 degrees less each time.", parts: [
      { ground: [[-2.7, 0], [2.7, 0]] }, { line: tower(0.1, 2.68, 5.2, 3.9), closed: true, smooth: true, fill: true, tone: "quiet", weight: "thin", name: "cloud" }, { text: "cloud", at: [0.95, 4.85], tone: "quiet", name: "cloud" },
      ...[0, 1, 2, 3].flatMap((km): Part[] => { const y = 0.6 + 1.7 * km, r = 0.42 + 0.05 * km; return [
        ...(km ? [{ line: [[-2.7, y], [-0.6 - r, y]], dash: true, tone: "quiet", name: "height" } as Part, { text: `${km} km`, at: [-3.4, y], name: "height" } as Part, { arrow: [[-0.6, y - 1.7 + r], [-0.6, y - r - 0.08]], tone: "orange", name: "rise" } as Part, { text: km > 1 ? "6° less" : "10° less", at: [3.35, y - 0.85], tone: km > 1 ? "blue" : "orange", name: "less" } as Part] : []),
        { circle: [-0.6, y], r, fill: true, tone: "orange", name: "lump" }, { text: `${km ? 26 - 6 * km : 30} °C`, at: [0.95, y - 0.05], name: "lump" },
      ]; }),
    ] },
    "But when it gets so cool that its vapor turns to droplets, here at 1 kilometer, the vapor gives back the heat it once took to evaporate the water. That pays for a part of the work. From then on the air cools by only about 6 degrees per kilometer.",
    "If the air around it is colder, it keeps floating up, drawing in more air from the sides. It can climb at 100 kilometers an hour, to 10 or 15 kilometers high."),
  work("Going deeper: where the 10 degrees come from", ["A big lump of air rises too fast for heat to get in or out. That makes it the quick squeeze from the lesson on gases, run backward. Let the lump start at 30 °C and rise by 100 meters."], [
    ["100 m of air weighs 1.2 × 100 × 9.8 = 1,176 N on each square meter", "A cubic meter of air near the ground has a mass of about 1.2 kg, and gravity pulls on each kilogram with 9.8 newtons."],
    ["The pressure falls by 1.16 percent", "At the ground it is about 101,000 newtons on each square meter. After the climb it is lower by 1,176."],
    ["The volume grows by 1.16 ÷ 1.4 = 0.83 percent", "In a quick squeeze of air, one percent less volume makes 1.4 percent more pressure. That was the number γ. Backward it is the same: 1.4 percent less pressure, one percent more volume.", "By how many percent does the lump swell?"],
    ["P × V falls by 1.16 − 0.83 = 0.33 percent", "The pressure P falls by more than the volume V grows. For small changes the percents of two factors add up, here one with a minus and one with a plus."],
    ["0.0033 × 303 = 1 degree", "P × V goes in step with the temperature, counted from absolute zero. So that falls by 0.33 percent too. And 30 °C is 303 K."],
  ], "One degree for every 100 meters makes about 10 degrees for each kilometer. Air keeps to this rate as long as no cloud forms in it."),
  read("Going deeper: and where the 6 comes from",
    "Follow one kilogram of air that climbs 1 kilometer inside the cloud. The colder it is, the less vapor can stay in balance with water, and what is too much becomes droplets. On the way about 1.6 grams of vapor turn to water. (That is a middle value. In very warm, damp air it is more, and high up in the cold much less.)",
    "To evaporate one gram took about 2,500 joules, and the same comes back now. So 1.6 × 2,500 = 4,000 joules are set free. It takes about 1,000 joules to make a kilogram of air one degree warmer. So the vapor pays back 4 of the 10 degrees, and 6 are left."),
  graph("Will there be a storm?", "Both kinds of air start at 30 °C on the ground. One curve is the still air on this day, at each height. (It is warmed from below, by the ground, so it gets colder upward too, on some days faster than on others.) The other is a lump of air that is made to rise. While it is warmer than the still air, it floats. Change the day and the height where cloud begins.", "cloudair", "On every setting the rising air is colder at first, so something has to lift it: a hillside, hot ground, or cold air pushing in below. Then comes a height where it becomes the warmer one, and from there it shoots up by itself. High up, near 11 kilometers, the still air stops getting colder. A little above that the lift is gone, and the cloud spreads sideways into the flat top you can see from far off. If the still air cools by only 6 degrees or less for each kilometer, nothing happens. At 6.5 it depends on how low the cloud begins, that is, on how damp the air is. (Real clouds are less tidy: the 6 degrees grow to almost 10 high up, where little vapor is left, and cold air mixes in from the sides.)"),
  work("Where does it take over?", ["Let us find the height where the rising air becomes the warmer one. Take the day on which the graph began: the still air cools by 7.5 degrees for each kilometer, and cloud begins at 1 kilometer."], [
    ["At 1 km: still air 30 − 7.5 = 22.5 °C, rising air 30 − 10 = 20 °C", "Up to here there is no cloud, so the rising air loses the full 10 degrees. It is 2.5 degrees colder, and whatever lifts it must still push."],
    ["Above that it gains 7.5 − 6 = 1.5 degrees in each kilometer", "Now cloud forms in it, and it loses only 6. The still air goes on losing 7.5.", "From here on, which of the two cools faster?"],
    ["2.5 ÷ 1.5 = 1.7 km more", "It has 2.5 degrees to make up, 1.5 in each kilometer."],
    ["1 + 1.7 = 2.7 km", "From here on it is the warmer one. The graph says the same."],
  ], "In drier air the cloud begins higher up. By then the air is farther behind, and it has to be pushed a much longer way. A storm asks for damp air, still air that gets cold quickly with height, and something to give the first lift."),
  number("Air starts from the ground at 30 °C. It cools by 10 degrees in the first kilometer, then forms cloud and cools by 6 degrees in each of the next 5. The still air at 6 km is at −15 °C. How much warmer than its surroundings is the risen air?", 5, "°C", "Find its temperature first: 30 − 10 − 5 × 6.", "It arrives at −10 °C, 5 degrees warmer than the air around it, so it goes on rising. Dry air would have arrived at −30 °C and would have sunk back long before."),
  read("The life of a storm",
    "A big storm is made of cells, each a few kilometers wide, and each lives for about an hour. The sketch shows one cell three times. First there is only rising air, the orange arrows. Then so much rain and ice has gathered that the wind can no longer hold it up. It begins to fall, the dotted lines, and drags air down with it, the blue arrow.",
    { kind: "free", shows: "One storm cell at three times", alt: "The same storm cell three times. First a young cloud with arrows that point up only. Then a tall cloud with a flat top: on one side the air still rises, on the other side rain and air come down, hit the ground and spread out. In the end all the arrows point down.", parts: [
      { ground: [[-1.6, 0], [9.9, 0]] },
      { line: [[-0.95, 1.4], [0.95, 1.4], [1.05, 1.95], [0.72, 2.5], [0.55, 3.1], [0, 3.4], [-0.55, 3.1], [-0.75, 2.5], [-1.05, 1.95]], closed: true, smooth: true, fill: true, tone: "quiet", name: "first" }, { arrow: [[-0.4, 0.5], [-0.3, 2.5]], tone: "orange", name: "first" }, { arrow: [[0.4, 0.5], [0.3, 2.5]], tone: "orange", name: "first" },
      { line: tower(4, 1.4, 2.6, 3.4), closed: true, smooth: true, fill: true, tone: "quiet", name: "then" }, { arrow: [[3.4, 0.5], [3.55, 3.9]], tone: "orange", name: "then" }, { arrow: [[4.5, 3.2], [4.5, 0.25]], tone: "blue", name: "then" }, ...[4.15, 4.85].map((x): Part => ({ line: [[x, 1.2], [x, 0.2]], dash: true, tone: "blue", name: "then" })), { arrow: [[4.75, 0.2], [5.7, 0.2]], tone: "blue", weight: "thin", name: "then" },
      { line: tower(8.2, 1.4, 2.6, 3.4), closed: true, smooth: true, fill: true, tone: "quiet", name: "end" }, ...[7.75, 8.65].map((x): Part => ({ arrow: [[x, 3.2], [x, 0.25]], tone: "blue", name: "end" })), ...[7.4, 8.2, 9].map((x): Part => ({ line: [[x, 1.2], [x, 0.2]], dash: true, tone: "blue", name: "end" })),
      { text: "first", at: [0, -0.75], name: "first" }, { text: "then", at: [4, -0.75], name: "then" }, { text: "in the end", at: [8.2, -0.75], name: "end" },
    ] },
    "Some of the rain evaporates and cools this air further, for evaporating takes heat. Cold air is heavy, so it falls faster still. It hits the ground and spreads out. That is the cold gust you feel just before the rain.",
    "In the end the downward wind fills the whole lower cell, cuts off the supply of warm air, and the cell dies."),
  read("Where the charge is",
    "Now the electricity. Balloons and aircraft have mapped the charge, as the sketch shows.",
    { kind: "free", shows: "Where the charge sits in a storm cloud", alt: "A tall storm cloud with a flat top. Plus charge is at the top, about 10 kilometers up. As much minus charge is lower down, 6 kilometers above the ground, where it is about −15 °C. A little plus charge sits at the very bottom of the cloud.", parts: [
      { ground: [[-5, 0], [5.4, 0]] }, { line: tower(0, 1.5, 7, 9.5), closed: true, smooth: true, fill: true, tone: "quiet", name: "cloud" },
      ...[-1.65, -0.55, 0.55, 1.65].flatMap((x): Part[] => [{ dot: [x, 10.4], sign: "+", name: "top" }, { dot: [x, 9.4], sign: "+", name: "top" }]), ...[-1.65, -0.55, 0.55, 1.65].flatMap((x): Part[] => [{ dot: [x, 6.5], sign: "−", name: "low" }, { dot: [x, 5.5], sign: "−", name: "low" }]), { dot: [0, 2.2], sign: "+", size: 0.9, name: "patch" },
      { span: [[-3.8, 0], [-3.8, 6]], label: "6 km", side: "left", name: "high" }, { text: "−15 °C", at: [4.75, 6], tone: "blue", name: "cold" },
    ] },
    "The top of a storm is positive. The lower part, about 6 kilometers up where it is around −15 °C, is strongly negative. Often there is a small positive patch at the very bottom."),
  work("Under a storm the field turns around", ["What do these charges do to the ground below? Compare the two large ones: minus about 6 kilometers up, and about as much plus at the top, say 10 kilometers up.", {
    kind: "free", shows: "The two large charges of a storm and the ground below them", alt: "A minus charge 6 kilometers above the ground, and a plus charge straight above it, 10 kilometers up. At the ground the pull of the minus on a plus charge is an arrow up of the length 2.8, and the push of the plus is an arrow down of the length 1. Electrons in the ground move away to both sides, plus charge is left under the storm, and the field E points up.", parts: [
      { ground: [[-5.4, 0], [5.4, 0]], name: "ground" }, { dot: [0, 10], sign: "+", size: 1.5, name: "plus" }, { dot: [0, 6], sign: "−", size: 1.5, name: "minus" },
      { span: [[1, 0], [1, 6]], label: "6 km", side: "right", name: "near" }, { span: [[3.7, 0], [3.7, 10]], label: "10 km", side: "right", name: "far" },
      { arrow: [[-0.7, 0.3], [-0.7, 3.1]], is: 2.8, tone: "purple", name: "up" }, { text: "2.8", at: [-0.7, 3.55], tone: "purple", name: "up" }, { arrow: [[-2.1, 1.3], [-2.1, 0.3]], is: 1, tone: "gold", name: "down" }, { text: "1", at: [-2.1, 1.75], tone: "gold", name: "down" },
      ...[-1, 1].flatMap((side): Part[] => [{ arrow: [[side * 3.2, -0.95], [side * 4.7, -0.95]], weight: "thin", name: "electrons" }, { dot: [side * 3.2, -0.95], sign: "−", name: "electrons" }]),
      ...[-2.9, -1.4, 0.1, 1.9].map((x): Part => ({ dot: [x, 0], sign: "+", size: 0.9, name: "left" })), { arrow: [[-3.9, 0.35], [-3.9, 0.35 + 2 * (2.8 - 1)]], is: 3.6, tone: "blue", weight: "thick", label: "E", side: "left", name: "E" },
    ] }], [
    ["The minus part wins, about 3 to 1", "It is nearer. The push of a charge falls as the square of the distance, and (10/6)² = 2.8. The two arrows show what each of them does to a plus charge at the ground.", "Which of the two is felt more strongly at the ground?", point("plus", "minus", "near", "far", "+up", "+down")],
    ["The negative part pushes electrons in the ground away", "Minus repels minus, and the ground conducts, so its electrons can go.", point("minus", "+electrons")],
    ["The ground under the storm is left positive", "In fair weather it carries extra electrons. Here it now lacks some.", point("+left")],
    ["The field points up", "It goes from the plus in the ground to the minus in the cloud. The new plus in the ground pushes up as well, so E is longer than the other two arrows together would make it. In fair weather it points down.", "Which way is a plus charge pushed now?", point("+E")],
  ], "So under the storm the field is reversed, and up to a hundred times as strong as on a fine day. That is some 10,000 volts for each meter."),
  read("The circle is closed",
    "So the storm works like a battery. From its top, plus charge passes up into the high, conducting air. From its bottom, minus charge passes down to the ground.",
    { kind: "free", shows: "The electric circuit of the whole Earth", rough: "Nothing here is to scale.", alt: "The electric circuit of the whole Earth. On the left stands a storm with plus charge at its top and minus charge at its bottom. Orange arrows show the current. It goes up from the ground to the storm and from the storm to the high air, sideways through the high air, down through the fine weather on the right, and back through the ground.", parts: [
      { line: [[-5.2, 5], [5.2, 5]], tone: "purple", weight: "thick", name: "high" }, { ground: [[-5.2, 0], [5.2, 0]], name: "ground" }, { line: tower(-3.3, 1.35, 2.7, 2.5), closed: true, smooth: true, fill: true, tone: "quiet", name: "storm" },
      ...[-4.2, -3.3, -2.4].map((x): Part => ({ dot: [x, 3.55], sign: "+", size: 0.8, name: "storm" })), ...[-3.95, -3.3, -2.65].map((x): Part => ({ dot: [x, 2.3], sign: "−", size: 0.8, name: "storm" })),
      { arrow: [[-3.3, 4.02], [-3.3, 4.9]], tone: "orange", name: "current" }, { arrow: [[-3.3, 0.1], [-3.3, 1.25]], tone: "orange", name: "current" }, { arrow: [[-2.4, 5.45], [3.2, 5.45]], tone: "orange", name: "current" }, { arrow: [[3.2, -0.75], [-2.4, -0.75]], tone: "orange", name: "current" },
      ...[-0.4, 2.1, 4.6].map((x): Part => ({ arrow: [[x, 4.8], [x, 0.12]], tone: "orange", weight: "thin", name: "current, fine" })), { arrow: [[-2.2, 1.15], [-2.2, 0.2]], weight: "thin", name: "down" }, { dot: [-2.2, 1.15], sign: "−", size: 0.8, name: "down" },
      { text: "high air", at: [4.35, 5.55], tone: "purple", name: "high" }, { text: "fine\nweather", at: [0.85, 2.6], name: "fine" },
    ] },
    "Both mean a current upward, against the fair-weather current. For plus charge going up that is plain. But minus charge going down does the same: it makes the lower end more minus and leaves the upper end more plus.",
    "That pumps up the high layer, and keeps the current coming down everywhere else. So the circle of orange arrows goes up through the storms, sideways through the high air, down through the fine weather, and back through the ground and the sea."),
  read("How is it pulled apart?",
    "We are not sure. Here are the main ideas, and how each stands. All of them have to explain the same thing: something heavy must carry minus charge down, and something light must carry plus charge up.",
    "One is simple: big raindrops break up in the wind, and then the drops are left positive and the air negative. You can show it at a waterfall. But it gives the wrong sign for the heavy part of the cloud. The drops are what falls, so they would bring plus charge down, and what we find down there is minus. At best it helps to explain the positive patch at the bottom."),
  work("Wilson's falling drops", ["C. T. R. Wilson had a clever one. Think of a drop that falls through air with slow ions in it, on a day when the usual field points down.", {
    kind: "free", shows: "A drop that falls through air with ions", alt: "A falling drop in a field E that points down. Plus charge has moved to its lower side and minus charge to its upper side. The drop falls toward some ions. The minus ions among them are pulled to its lower side, and the plus ions are pushed away from it. A second picture of the drop, a moment later, stands to the right and lower. The two minus ions it has caught cancel two of its plus charges, so that more minus than plus is left in it. The two plus ions are now above it. A short arrow points down from them to the drop.", parts: [
      { circle: [0, 0], r: 1.6, fill: true, tone: "blue", name: "drop" }, { arrow: [[-3.6, 1.7], [-3.6, -1.7]], tone: "blue", label: "E", side: "left" }, { arrow: [[2.7, 1.2], [2.7, -1.2]], weight: "thick", label: "falls", side: "right" },
      ...[-0.75, 0, 0.75].flatMap((x): Part[] => [{ dot: [x, x ? -1 : -1.2], sign: "+", size: 0.75, name: "lower" }, { dot: [x, x ? 1 : 1.2], sign: "−", size: 0.75, name: "upper" }]),
      ...([[-0.9, -3.1, -0.5, -1.75], [0.35, -3.3, 0.15, -1.8]] as const).flatMap(([x, y, a, b]): Part[] => [{ arrow: [[x, y], [a, b]], tone: "orange", weight: "thin", name: "caught" }, { dot: [x, y], sign: "−", name: "ions" }]),
      ...([[-1.9, -2.3, -2.7, -3.2], [1.6, -2.4, 2.4, -3.3]] as const).flatMap(([x, y, a, b]): Part[] => [{ arrow: [[x, y], [a, b]], tone: "quiet", weight: "thin", name: "pushed" }, { dot: [x, y], sign: "+", name: "ions" }]),
      // A moment later: 2 of the 3 plus charges are cancelled, and the 2 plus ions are above the drop.
      { circle: [6.6, -1.6], r: 1.6, fill: true, tone: "blue", name: "after" }, ...[-0.75, 0, 0.75].map((x): Part => ({ dot: [6.6 + x, x ? -0.6 : -0.4], sign: "−", size: 0.75, name: "after" })), { dot: [6.6, -2.8], sign: "+", size: 0.75, name: "after" },
      ...[5.4, 7.8].map((x): Part => ({ dot: [x, 1.35], sign: "+", name: "after" })), { arrow: [[6.6, 1.6], [6.6, 0.2]], tone: "blue", name: "new" },
    ] }], [
    ["The lower side of the drop is positive, its upper side negative", "The field pushes plus charge down and minus charge up, so the charge in the drop shifts. The drop as a whole is still neutral.", "The field points down. Where does the plus charge in the drop go?", point("E", "+lower", "+upper")],
    ["It picks up minus ions", "Its lower side meets the ions first. It pulls in the negative ones and pushes away the positive.", point("ions", "+caught", "+pushed")],
    ["So it carries negative charge down", "The plus ions stay behind, higher up, as you see on the right. The minus side on top would like to catch them, but the drop falls faster than they can follow.", point("falls", "+after")],
    ["The field grows", "Plus above and minus below make a field that points down, like the one that began it. So the next drops shift even more.", point("E", "after", "+new")],
  ], "That works on paper, but seems too slow for a real storm. A drop can bring down only the ions it meets, and those are few."),
  read("Hail against crystals",
    "The best supported idea today needs ice. Soft hail falls through small ice crystals carried up by the wind. When they bump and part, the hail usually keeps negative charge and the crystals positive.",
    { kind: "pair", names: ["They bump", "They part"], alt: "Two pictures of a large lump of hail and a small crystal of ice. First the hail comes down from above and the crystal comes up from below, and they touch. Then the hail is below and still falls, now with minus charge, and the crystal is above and still rises, now with plus charge.",
      left: { kind: "free", shows: "Hail and a crystal that touch", parts: [{ circle: [0, 0.75], r: 0.75, fill: true, tone: "gold", name: "hail" }, { text: "hail", at: [0, 0.75], tone: "gold", name: "hail" }, { arrow: [[1.05, 1.3], [1.05, 0.2]], tone: "gold", name: "hail" }, { line: hexagon(0, -0.4), closed: true, fill: true, tone: "blue", name: "crystal" }, { text: "crystal", at: [0, -1.15], tone: "blue", name: "crystal" }, { arrow: [[1.05, -0.95], [1.05, -0.05]], tone: "blue", name: "crystal" }, { line: [[0, 2.3], [0, -2.3]], weight: "none" }] },
      right: { kind: "free", shows: "Hail and a crystal that have parted", parts: [{ circle: [0, -0.75], r: 0.75, fill: true, tone: "gold", name: "hail" }, ...[-0.36, 0.36].map((x): Part => ({ dot: [x, -0.75], sign: "−", name: "hail" })), { arrow: [[0, -1.5], [0, -2.3]], tone: "gold", weight: "thick", name: "hail" }, { line: hexagon(0, 1.2), closed: true, fill: true, tone: "blue", name: "crystal" }, { dot: [0, 1.2], sign: "+", name: "crystal" }, { arrow: [[0, 1.6], [0, 2.3]], tone: "blue", weight: "thick", name: "crystal" }] } },
    "The hail falls, the crystals rise, as the arrows show. So minus goes down and plus goes up, just as the balloons found it.",
    "In warmer air the signs switch, and that too may explain the positive patch. The bottom of the cloud is its warmest part, and hail that falls through it would pick up plus. (The switch is measured in cold rooms in the laboratory. Why it happens is not settled.)"),
  read("Why would hail keep the minus?",
    "One idea starts from ice itself. In ice a few molecules are split into a plus part and a minus part. There are more of them where the ice is warmer, and the plus part travels faster.",
    { kind: "free", shows: "A warmer and a colder piece of ice that touch", alt: "Two pieces of ice that touch. The warmer one, a piece of hail, holds many plus and minus parts. The colder one, a crystal, holds few. Two long arrows show plus parts that cross over into the crystal. A short arrow shows a minus part that has only just reached it.", parts: [
      { circle: [-2.05, 0], r: 2.05, fill: true, tone: "gold", name: "hail" }, { line: [0, 60, 120, 180, 240, 300].map((a): Place => [1.7 + around(1.7, a)[0], around(1.7, a)[1]]), closed: true, fill: true, tone: "blue", name: "crystal" },
      ...([[-3.4, 0.5], [-2.7, -0.9], [-2.3, 1.2], [-2, 0.15], [-1.5, -1.1]] as Place[]).flatMap(([x, y]): Part[] => [{ dot: [x, y], sign: "+", size: 0.75, name: "warm" }, { dot: [x + 0.2, y - 0.5], sign: "−", size: 0.75, name: "warm" }]), { dot: [2.3, 0.95], sign: "+", size: 0.75, name: "cold" }, { dot: [2.5, -0.9], sign: "−", size: 0.75, name: "cold" },
      ...[0.75, 0.05].flatMap((y): Part[] => [{ arrow: [[-0.95, y], [1.75, y]], tone: "orange", name: "plus" }, { dot: [-0.95, y], sign: "+", size: 0.75, name: "plus" }]), { arrow: [[-0.95, -0.65], [0.45, -0.65]], tone: "blue", name: "minus" }, { dot: [-0.95, -0.65], sign: "−", size: 0.75, name: "minus" },
      { text: "hail, warmer", at: [-2.05, 2.5], tone: "gold", name: "hail" }, { text: "crystal, colder", at: [1.9, 2.5], tone: "blue", name: "crystal" },
    ] },
    "So when a warm piece touches a cold one, these parts wander over from the side where there are more of them, as in all diffusion. The plus parts are quicker, the orange arrows, so more plus than minus crosses over, and the cold piece ends up positive.",
    "Hail is the warmer of the two, because droplets freeze onto it and leave their heat there. So the hail keeps the minus."),
  read("Drops that crack",
    "A drop that freezes from the outside in has a cold, positive shell for the same reason: its inside is still warm, and its skin is cold. When the inside freezes too, it swells and cracks the shell, and the light splinters can carry plus charge up.",
    "You can measure all this in the laboratory, but it seems too weak to do the job alone. Exactly what happens where two bits of ice touch is still being worked out."),
  ask("Opposite charges attract. What supplies the energy to pull them apart in the cloud?", 2, [["The electric field in the cloud", "The field pulls them together. It is what has to be overcome."], ["Cosmic rays", "They make a few ions, but carry far too little energy to run a storm."], ["Falling hail and rising air, which do work against the electric pull", "Right. In the end it is the heat of the condensing vapor, and so the Sun. The storm is a huge machine that carries charge uphill."]]),
  read("The leader",
    "The voltage between cloud and ground climbs very high, by most estimates to somewhere between 50 and a few hundred million volts. At some place in the cloud the air gives way. In a very strong field a loose electron picks up so much speed between two bumps that it knocks an electron off the next molecule. Now there are two, then four, then eight, from left to right in the sketch. The molecules that were hit stay behind as plus ions. Air that was an insulator has become a conductor.",
    { kind: "free", shows: "One loose electron that becomes eight", alt: "A loose electron flies to the right, against the arrow of the field E. It hits a molecule and knocks an electron off it, so that a plus ion stays behind and two electrons fly on. Each of the two hits a molecule again, and then there are four, and after the next hits eight.", parts: [
      ...[0, 1, 2, 3].flatMap((k): Part[] => Array.from({ length: 2 ** k }, (_, i) => i).flatMap((i): Part[] => {
        const high = (step: number, j: number) => ((j + 0.5) / 2 ** step - 0.5) * 3.6, [x, y] = [1.9 * k, high(k, i)];
        return [
          ...(k < 3 ? [{ arrow: [[x, y], [x + 0.8, y]], tone: "blue", weight: "thin", name: "electrons" } as Part, ...[0, 1].map((j): Part => ({ line: [[x + 1, y], [x + 1.9, high(k + 1, 2 * i + j)]], tone: "blue", weight: "thin", name: "electrons" })), { dot: [x + 1, y], sign: "+", size: 0.75, name: "ions" } as Part] : []),
          { dot: [x, y], sign: "−", size: 0.75, name: "electrons" },
        ];
      })),
      ...[0, 1, 2, 3].map((k): Part => ({ text: String(2 ** k), at: [1.9 * k, -2.1], name: "count" })), { arrow: [[1.4, 1.65], [-0.1, 1.65]], tone: "blue", label: "E", side: "above" },
    ] },
    "What happens then is too fast for the eye. Cameras with a moving lens or film showed it, by drawing what comes later beside what comes first. The distance between the two on the film tells the time."),
  read("Down in steps",
    "First a faint leader comes down from the cloud. It runs about 50 meters, stops for some 50 millionths of a second, and runs on, often in a new direction, with branches. Behind it lies a channel of air split into ions, filled with negative charge from the cloud.",
    { kind: "free", shows: "The leader on its way down", rough: "The steps are drawn much too large.", alt: "The bottom of a storm cloud, and a channel that comes down from it in straight pieces, each in a new direction and each 50 meters long. The channel is filled with minus charge and has two side branches. It has not reached the ground yet. Small arrows of the field point into its tip from all sides.", parts: [
      { ground: [[-4.4, 0], [4.4, 0]] }, { line: [[-4, 7], [-3.2, 6.35], [-1.9, 6.55], [-0.6, 6.25], [0.9, 6.5], [2.4, 6.3], [3.6, 6.6], [4, 7]], smooth: true, tone: "quiet", weight: "thick", name: "cloud" },
      { line: [LEADER[2], ...zigzag(LEADER[2], [[0.75, -20], [0.6, -60]]).slice(1)], tone: "orange", weight: "thin", name: "branches" }, { line: [LEADER[3], ...zigzag(LEADER[3], [[0.7, -160], [0.6, -110]]).slice(1)], tone: "orange", weight: "thin", name: "branches" },
      { line: LEADER, tone: "orange", weight: "thick", name: "channel" }, { span: [LEADER[1], LEADER[2]], away: -16, label: "50 m", side: "left", name: "step" },
      ...[0, 1, 2, 3].map((i): Part => ({ dot: [(LEADER[i][0] + LEADER[i + 1][0]) / 2, (LEADER[i][1] + LEADER[i + 1][1]) / 2], sign: "−", size: 0.85, name: "charge" })),
      ...[-155, -120, -85, -50, -15].map((a): Part => { const [x, y] = LEADER[4]; return { arrow: [[x + around(1.05, a)[0], y + around(1.05, a)[1]], [x + around(0.2, a)[0], y + around(0.2, a)[1]]], tone: "blue", weight: "thin", name: "field" }; }), { text: "strong field", at: [LEADER[4][0] + 2.5, LEADER[4][1] - 0.35], tone: "blue", name: "field" },
    ] },
    "What drives it on? The channel conducts. So it brings the voltage of the cloud down to its tip, just as the lamp post brings the voltage of the ground up to its top. And a thin tip at a very high voltage has a very strong field around it, the blue arrows. So the air breaks down right in front of the tip, and the channel grows. Why it goes in steps is not fully understood.",
    "While it runs, it goes at about a sixth of the speed of light, but with all the stops it needs a few thousandths to a few hundredths of a second to come down. (From 5 kilometers up it takes at least 100 steps, and 100 rests of 50 millionths are 5 thousandths.)"),
  read("The return stroke",
    "When it is near the ground, the field at high points becomes so strong that sparks rise to meet it. One of them connects. Now there is a conducting wire to the ground, full of charge.",
    { kind: "free", shows: "The channel at three moments", alt: "The lightning channel at three moments, side by side. First it is full of minus charge, and a spark rises from the ground to meet it. Then its lowest third glows. The minus charge there runs down into the ground, while the part above is still full. Then two thirds glow. An arrow beside the glow points up, and a small arrow with a minus charge points down.", parts: [
      { ground: [[-1.1, 0], [6.9, 0]] }, ...[0, 2.9, 5.8].flatMap((x, k): Part[] => {
        const line = CHANNEL.map(([a, b]): Place => [x + a, b]), name = ["meets", "opens", "climbs"][k], lit = [1, 2, 4][k];
        return [
          { line: line.slice(lit), tone: "quiet", name }, ...line.slice(lit, -1).map(([a, b], i): Part => ({ dot: [(a + line[lit + i + 1][0]) / 2, (b + line[lit + i + 1][1]) / 2], sign: "−", size: 0.75, name })), { line: line.slice(0, lit + 1), tone: "orange", weight: k ? "thick" : "normal", name },
          ...(k ? [{ arrow: [[x - 0.75, 0.15], [x - 0.75, line[lit][1]]], tone: "orange", weight: "thin", name } as Part, { arrow: [[x + 0.8, 1.1], [x + 0.8, 0.15]], tone: "blue", weight: "thin", name } as Part, { dot: [x + 0.8, 1.1], sign: "−", size: 0.75, name } as Part] : []),
          { text: ["they meet", "it opens", "glow climbs"][k], at: [x, -0.8], name },
        ];
      }),
    ] },
    "The charge at the bottom rushes out first, then that just above, then that above it, as the three moments in the sketch show. Think of a pipe full of sand that you open at the bottom. The sand falls, but the place where it begins to move climbs up the pipe. And where the charge begins to rush, the air lights up. So the bright glow races upward, at about a third of the speed of light. This is the return stroke.",
    "For a moment the channel is at some 30,000 degrees, about five times as hot as the face of the Sun. It gets hot so quickly that the air has no time to swell. So the pressure jumps, and then the air bursts outward. That is the thunder."),
  ask("Which way does the bright return stroke of an ordinary flash travel?", 1, [["From cloud to ground", "The faint leader does that. The bright part comes after."], ["From ground to cloud", "Right. The lowest part of the channel empties first, and the brightness climbs. The electrons themselves flow down, like cars at a green light: they drive forward, while the start of the motion moves back along the line."], ["Both ways at once", "It moves up as one bright front."]]),
  graph("One stroke", "The current at the bottom of the channel after the stroke connects. A typical peak is 30,000 amperes. Try others, and other times to fade. Guess first how much charge comes down. A battery the size of your finger can deliver several thousand coulombs.", "stroke", "It rises in a few millionths of a second and is over in less than a thousandth. The charge that passes is only a few coulombs. A lamp of 1 ampere passes as much in a few seconds. What makes lightning violent is the hurry."),
  work("Going deeper: the charge in one stroke", ["Where do the few coulombs come from? Take the stroke the graph began with: a peak of 30,000 amperes that fades in 80 millionths of a second. That means: after this time 37 percent of it is left, or 1/e.", {
    kind: "curves", x: [0, 340], y: [0, 34], names: ["millionths of a second", "amperes"], curves: [{ of: "30 exp(-x / 80)", tone: "orange", name: "curve" }], area: { from: 0, to: 340, strips: 17, strip: 2 }, ticks: { x: [[80, "80"]], y: [[30, "30,000"]] }, also: [{ line: [[0, 0], [0, 30], [80, 30], [80, 0]], closed: true, tone: "blue", name: "block" }],
    alt: "The current of a stroke against the time. It starts at 30,000 amperes and fades, fast at first and then ever more slowly. The area under it is cut into thin upright strips. A block, 30,000 amperes high and 80 millionths of a second long, sticks out above the curve, and the long tail of the curve lies outside the block. Both have the same area.",
  }], [
    ["The charge is the area under the curve", "In each short moment the charge that passes is current times time. That is a thin upright strip under the curve. All strips together are the area.", point("strip", "area")],
    ["As much as 30,000 amperes for 80 millionths of a second", "A curve that loses the same share in equal times has the same area as a block that is as high as the peak and as long as the fading time. The curve is lower than the block, but its long tail makes up for that.", point("+block", "curve")],
    ["30,000 × 0.00008 = 2.4 coulombs", "Amperes are coulombs each second, so multiply by the seconds. The graph says 2.6, because it also counts the short rise at the beginning.", "How many coulombs is that?", point("block")],
  ]),
  read("Again and again",
    "It is often not over. A few hundredths of a second later a new leader runs down the old channel, this time without steps, since the way is prepared. It is called a dart leader. Then comes another return stroke. Three or four strokes are usual, and more than twenty have been seen. That is why lightning flickers.",
    "And it is why the saying that lightning never strikes the same place twice is wrong. Most flashes to the ground do it within a second, and a very tall tower is hit many times a year."),
  read("Who recharges the Earth?",
    "In all, a flash brings down about 20 coulombs of negative charge, and that is what recharges the Earth, together with the current that leaks from pointed leaves and grass below the storm. How the work is shared between the two is still being measured. The flashes alone would not be enough. The 1,800 amperes take away 1,800 coulombs each second. At 20 coulombs a flash, that would need 90 flashes to the ground every second, and satellites count only about 45 a second in all.",
    "The storm cell needs well under a minute to be ready again. (At about one ampere, 20 coulombs take 20 seconds.) Most flashes, though, never reach the ground, but jump inside the cloud. And of those that do, about one in ten brings down positive charge, often from high in the storm. They are rarer, but can be the strongest of all."),
  read("What we do not know",
    "Is everything known? No. We do not even know how a flash starts. The fields measured inside clouds are several times too weak to break down plain air. Perhaps the field is stronger close to bits of ice, perhaps fast particles from cosmic rays help.",
    "There are also flashes that begin at tall towers and go up, and faint red glows high above storms. And many people have described glowing balls that drift about for seconds. Ball lightning has no accepted explanation."),
  number("A flash moves 20 coulombs through an average of 90 million volts. How many kilowatt-hours is that? One kilowatt-hour is 3.6 million joules.", 500, "kWh", "Charge times voltage gives joules.", "20 × 90 million = 1,800 million joules, and 1,800 / 3.6 = 500 kilowatt-hours. A home uses that in two to seven weeks. It sounds like a lot in one bang, but most of it heats the air along the way."),
  number("You see a flash, and hear the thunder 9 seconds later. Light arrives at once. Sound goes 340 meters in a second. How many kilometers away was the lightning?", 3.06, "km", "Multiply, then turn meters into kilometers.", "340 × 9 = 3,060 m, about 3 km. So count 3 seconds for each kilometer. The next flash of the same storm can easily strike several kilometers from the last. So if you hear thunder at all, go inside."),
  read("Rods and trees",
    "Benjamin Franklin put up a pointed metal rod joined to the ground by a thick wire. Like the lamp post, the rod carries the zero of the ground up to its tip.",
    { kind: "free", shows: "A rod on the ground and five surfaces of equal voltage", alt: "A tall rod that stands on the ground, and five surfaces of equal voltage. Far from the rod they lie flat with wide gaps between them. They climb up along the rod and pass over its tip, crowded close together.", parts: [
      { ground: [[-5.4, 0], [5.4, 0]] }, { line: post([5, 0.14]), closed: true, fill: true, tone: "ink", name: "rod" }, ...[100, 200, 300, 400, 500].map((volts): Part => ({ line: surface(volts, [5, 0.14], 5.4), tone: "purple", name: "surfaces" })),
      { span: [[-5.7, 1.02], [-5.7, 2.04]], name: "far" }, { text: "far\napart", at: [-7, 1.53], name: "far" }, { text: "crowded", at: [0, 7.3], tone: "orange", name: "near" }, { arrow: [[0, 6.95], [0, 5.3]], tone: "orange", name: "near" },
    ] },
    "The purple surfaces of equal voltage bend over it, and above the tip they are crowded together. Many volts in a short distance is a strong field. So the field is strongest at a high point, and the spark that rises to meet the leader starts there and not on your roof. The wire carries the current away.",
    "The rod does not empty the cloud. It offers a safe place to strike, and protects only what is close below it."),
  read("Why not under a tree?",
    "A lone tree also offers a high point, but it is a bad wire. You are a better one, and so the current can jump from the trunk to you.",
    { kind: "free", shows: "A tree that is struck, and someone who walks nearby", alt: "Lightning strikes a tree. In the ground the current spreads out from the foot of the tree. Half circles around the foot are places of equal voltage, high near the tree and lower farther out. Someone walks nearby, one foot on an inner half circle and one on an outer one. A current goes up the leg nearer to the tree and down the other.", parts: [
      { ground: [[-2.6, 0], [6.4, 0]] }, { circle: [0, 2.7], r: [1.05, 1.25], fill: true, tone: "green", name: "tree" }, { line: [[0, 0], [0, 2.6]], tone: "gold", weight: "thick", name: "tree" }, { line: [[-0.5, 5.4], [-0.05, 4.8], [-0.35, 4.55], [0.05, 3.9]], tone: "orange", weight: "thick", name: "stroke" },
      ...[1.2, 2.3, 3.3, 4.7].map((r, i): Part => ({ arc: [0, 0], r, from: i > 1 ? 318 : 180, to: 360, tone: "purple", weight: "thin", name: "surfaces" })), ...[-150, -110, -70, -35].map((a): Part => ({ arrow: [around(0.25, a), around(1.95, a)], tone: "orange", weight: "thin", name: "spread" })),
      { circle: [4, 3.05], r: 0.33, fill: true, tone: "ink", name: "you" }, { line: [[4, 2.72], [4, 1.5]], tone: "ink", name: "you" }, { line: [[3.4, 1.9], [4, 2.45], [4.6, 1.9]], tone: "ink", name: "you" }, { line: [[3.3, 0], [4, 1.5], [4.7, 0]], tone: "ink", name: "you" },
      { arrow: [[3.0, 0.15], [3.72, 1.7]], tone: "orange", weight: "thin", name: "legs" }, { arrow: [[4.28, 1.7], [5, 0.15]], tone: "orange", weight: "thin", name: "legs" }, { text: "higher", at: [1.7, -2.6], tone: "purple", name: "surfaces" }, { text: "lower", at: [3.2, -3.55], tone: "purple", name: "surfaces" },
    ] },
    "It also spreads through the ground, away from the tree. The voltage in the ground is highest at the tree and falls with every step away from it, from one purple line to the next. So there may be a large voltage between your two feet, and it drives a current up one leg and down the other. (Most flashes bring down minus charge. Then the arrows turn around, and the danger is the same.)",
    "The safe places are a house or a closed car, where metal leads the current around you."),
  ask("A thunderstorm catches you in an open park with one tall tree and a parked car. Where do you go?", 0, [["Into the car, with the windows shut", "Right. The metal body carries the current around you to the ground. The tires have nothing to do with it."], ["Under the tree, since it will be hit instead of you", "It is likely to be hit, and then the current can jump over to you or reach you through the ground."], ["Lie flat in the open", "You are low, but the current spreading through the ground now has your whole length to act along. The car is far better."]]),
], [
  "In fair weather the air has about 100 volts per meter, but gives almost no current.",
  "Ions made by cosmic rays let a current of 1,800 amperes leak down over the whole Earth.",
  "The daily rhythm is the same everywhere at once, and points to the world's thunderstorms as the pump.",
  "A storm runs on the heat of condensing vapor. Hail and ice crystals carry the charges apart, minus below and plus on top, in ways not fully understood.",
  "A faint leader steps down, sparks rise to meet it, and the bright stroke runs upward.",
  "Fields are strongest at high points. A rod gives lightning a safe path, a tree does not.",
]);
