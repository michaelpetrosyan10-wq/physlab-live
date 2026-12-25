import type { Of, Part, Spot, Tone } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

/** A drawing that is described in whole sentences, because its many small lines say nothing one by one. */
const drawn = (sketch: Omit<Of<"free">, "kind">): Of<"free"> => ({ kind: "free", alt: `${sketch.shows}.`, ...sketch });
/** So far from a place, in this direction in degrees. */
const from = ([x, y]: [number, number], far: number, angle: number): [number, number] => [x + far * Math.cos((angle * Math.PI) / 180), y + far * Math.sin((angle * Math.PI) / 180)];

/** A dial with the arrow f, and where it points after one and after two equal turns. */
const dial = (x: number, turn: number, name: string, labels: [string, string, string]): Part[] => {
  const [f, one, two] = [30, 30 + turn, 30 + 2 * turn].map((angle) => from([x, 0], 1, angle));
  const at = (angle: number) => from([x, 0], 1.3, angle);
  return [
    { circle: [x, 0], r: 1, tone: "quiet", weight: "thin", name },
    ...(turn ? [{ arrow: [[x, 0], one], tone: "gold", name }, { text: labels[1], at: at(30 + turn), tone: "gold", name }] as Part[] : []),
    ...(turn % 180 ? [{ arrow: [[x, 0], two], tone: "orange", name: `${name}, twice` }, { text: labels[2], at: from([x, 0], 1.55, 30 + 2 * turn), tone: "orange", name: `${name}, twice` }] as Part[] : []),
    { arrow: [[x, 0], f], tone: "blue", name }, { text: labels[0], at: at(30), tone: "blue", name },
  ];
};

/** Two equal things made of fermions, side by side. Each part trades places with its partner. */
const partners = (y: number, tones: Tone[], sign: string, name: string): Part[] => {
  const high = 0.5 * (tones.length - 1);
  return [
    ...[0, 3.4].map((x): Part => ({ circle: [x, y - high / 2], r: [0.42, high / 2 + 0.34], fill: true, tone: "quiet", weight: "thin", name })),
    ...tones.flatMap((tone, i): Part[] => [{ arrow: [[0.3, y - 0.5 * i], [3.1, y - 0.5 * i]], both: true, tone: "quiet", weight: "thin", name }, { dot: [0, y - 0.5 * i], tone, size: 1.7, name }, { dot: [3.4, y - 0.5 * i], tone, size: 1.7, name }]),
    { text: sign, at: [5, y - high / 2], name },
  ];
};

/** Two particles and the two states they go to, straight across or crossed. */
const pairing = (crossed: boolean): Of<"free"> => ({ kind: "free", shows: "Two particles go to two states", parts: [
  { line: [[2.1, 1.2], [3.1, 1.2]], weight: "thick" }, { line: [[2.1, 0], [3.1, 0]], weight: "thick" }, { text: "1", at: [3.45, 1.2] }, { text: "2", at: [3.45, 0] },
  { arrow: [[0.25, 1.2], [1.95, crossed ? 0 : 1.2]], tone: "blue", name: "first" }, { arrow: [[0.25, 0], [1.95, crossed ? 1.2 : 0]], tone: "gold", name: "second" },
  { dot: [0, 1.2], tone: "blue", size: 1.8, name: "first" }, { dot: [0, 0], tone: "gold", size: 1.8, name: "second" }, { text: "a", at: crossed ? [0.62, 1.32] : [1, 1.52], tone: "blue", name: "first" }, { text: "b", at: crossed ? [0.62, -0.1] : [1, -0.28], tone: "gold", name: "second" },
] });

/** An atom that takes in a photon and goes up, or the same film backwards. */
const atomAndLight = (takes: boolean): Of<"free"> => ({ kind: "free", shows: "An atom with two levels and a photon", parts: [
  { line: [[0, 0], [1.7, 0]], weight: "thick", name: "atom" }, { line: [[0, 1.9], [1.7, 1.9]], weight: "thick", name: "atom" }, { arrow: takes ? [[1.15, 0], [1.15, 1.8]] : [[1.15, 1.9], [1.15, 0.1]], tone: "blue", name: "atom" }, { dot: [1.15, takes ? 0 : 1.9], tone: "blue", size: 1.5, name: "atom" },
  { wave: takes ? [[-1.7, 0.95], [0.9, 0.95]] : [[0.9, 0.95], [-1.7, 0.95]], high: 0.13, waves: 4, tip: true, tone: "gold", name: "light" }, { text: takes ? "n → n − 1" : "n − 1 → n", at: [0.1, -0.65], name: "photons" },
] });

/** One eighth of a ball with the radius 4.3: its three edges, and the rim that one sees from the front, turned by −25° and from 22° above. */
const eighth = (() => {
  const line = (way: (angle: number) => [number, number, number]) => Array.from({ length: 16 }, (_, i): Spot => { const p = way((i * Math.PI) / 30), r = 4.3 / Math.hypot(...p); return [p[0] * r, p[1] * r, p[2] * r]; });
  const [cos, sin] = [Math.cos, Math.sin], tilt = Math.atan(1.046), steep = Math.atan(2.243);
  return {
    floor: line((a) => [cos(a), sin(a), 0]), right: line((a) => [cos(a), 0, sin(a)]), back: line((a) => [0, cos(a), sin(a)]),
    rim: [...line((a) => [cos((a * tilt * 2) / Math.PI), 0, sin((a * tilt * 2) / Math.PI)]), ...line((a) => [cos(a), sin(a), 1.046 * cos(a) + 2.243 * sin(a)]), ...line((a) => [0, cos(steep - (a * steep * 2) / Math.PI), sin(steep - (a * steep * 2) / Math.PI)])],
  };
})();

/** So many half waves along an edge 4 long. `at` puts them on that edge: how far along it, and how far aside. */
const halfWaves = (count: number, at: (along: number, aside: number) => [number, number, number]): Spot[] => Array.from({ length: 33 }, (_, i): Spot => at(i / 8, 0.5 * Math.sin((count * Math.PI * i) / 32)));

/** A quarter of a circle around the corner. */
const quarter = (r: number): Spot[] => Array.from({ length: 25 }, (_, i): Spot => from([0, 0], r, 3.75 * i));

/** A brick in space, seen from the front, from the right and from above. */
const brick = ([x0, x1]: [number, number], [y0, y1]: [number, number], [z0, z1]: [number, number], tone: Tone, name: string): Part[] =>
  ([[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]] as Spot[][])
    .map((line): Part => ({ line, closed: true, fill: true, tone, name }));

/** A round cloud, or one with two lobes along a direction in degrees, and below it its electrons, as arrows for their spins. */
const cloud = ([x, y]: [number, number], r: number, along: number | null, electrons: 1 | 2, name: "first" | "second" | "third"): Part[] => {
  const tone: Tone = { first: "blue", second: "gold", third: "orange" }[name] as Tone;
  return [
    ...(along === null ? [{ circle: [x, y], r, fill: true, tone, weight: "thin", name } as Part] : [0, 180].map((turn): Part => ({ circle: from([x, y], r * 0.52, along + turn), r: [r * 0.5, r * 0.3], turn: along, fill: true, tone, weight: "thin", name }))),
    { dot: [x, y], size: 0.5, name }, ...Array.from({ length: electrons }, (_, i): Part => { const at = x + r + 0.22 + 0.26 * i, [low, high] = [y - 0.34, y + 0.34]; return { arrow: i ? [[at, high], [at, low]] : [[at, low], [at, high]], weight: "thin", name }; }),
  ];
};

/** A box with two walls and some half waves between them. */
const box = (y: number, wide: number, halves: number, name: "wide" | "narrow" | "second"): Part[] => [
  { line: [[0, y + 1.1], [0, y], [wide, y], [wide, y + 1.1]], weight: "thick", name }, { line: [[0, y + 0.55], [wide, y + 0.55]], dash: true, tone: "quiet", name }, { curve: `${y + 0.55} + 0.42 sin(${(halves * Math.PI) / wide} x)`, from: 0, to: wide, tone: ({ wide: "blue", narrow: "orange", second: "purple" } as const)[name], weight: "thick", name },
];

/** A loop around a particle, which can be lifted over it, or is caught in a thin layer. */
const string = (lifted: boolean): Of<"free"> => ({ kind: "free", shows: "A loop of string around a particle", view: { turn: 0, lift: 28 }, parts: [
  { line: [[-2, -1.9, 0], [2, -1.9, 0], [2, 1.9, 0], [-2, 1.9, 0]], closed: true, tone: "quiet", weight: "thin", ...(!lifted && { fill: true }) }, { circle: [0, 0, 0], r: 1.5, around: [0, 0, 1], tone: "orange", weight: "thick", name: "loop" }, { dot: [0, 0, 0], tone: "blue", size: 2.4, name: "particle" },
  ...(lifted ? [[1.25, 1.2], [0.8, 2.2]].map(([r, z]): Part => ({ circle: [0, 0, z], r, around: [0, 0, 1], tone: "orange", weight: "thin", name: "lifted" })) : []), ...(lifted ? [{ dot: [0, 0, 3], tone: "orange", size: 1.1, name: "lifted" }, { arrow: [[1.75, 0, 0.3], [1.75, 0, 2.6]], tone: "gold", weight: "thin", name: "lifted" }] as Part[] : []),
] });

export const LESSON = lesson("identical-particles", "Identical particles", "What if you can't tell two things apart?", "Learn bosons and fermions, and how they explain lasers, the glow of hot things, liquid helium, chemistry and why matter fills space.", 100, [
  read("Truly the same",
    "Two coins may look alike, but you could scratch one. You cannot scratch an electron. Every electron has the same mass, the same charge and the same spin, and there is no place on it to put a mark. All electrons are the same, so completely that if two of them change places, nothing at all has happened.",
    "How can anyone know that? Perhaps each has a secret mark that we have not found. The counter at 90° in the last lesson gives the answer. If anything at all told two electrons apart, they would be counted like strangers. But two electrons with the same spin never get there. So nature itself finds no difference between them.",
    "That sounds harmless. But remember the rule for amplitudes: when something can happen in two ways and nothing could ever tell which, add the amplitudes first and square afterwards.",
    "If two particles cannot be told apart, there are always two ways. Say that one of them ends up here and the other there. Then either the first is here and the second there, or the other way around. This has consequences you would never guess."),
  read("Swap them twice",
    "In the last lesson two nuclei flew at each other and we counted at 90°. For two different kinds the chances add, and the count is 2 |f|², where f is the amplitude for one way. For two helium nuclei the amplitudes add first, and we got 4 |f|². For two electrons with the same spin they subtract, and we got nothing.",
    "Why only those two choices, add or subtract? Two amplitudes are arrows, and the second might join the first at any angle. Here is an argument.",
    "Swap two identical particles, and no measurement can find a difference. So every chance is the same as before, and the arrow keeps its length. All the swap can do is turn the arrow. To turn an arrow is to multiply it by a number, one that stands for an arrow of length 1. We do not know this number, so call it s. It is a fixed number, always the same for one kind of particle."),
  work("What can the number be?", ["One swap turns the amplitude f into s f. What happens if we swap a second time? In the sketch we try it with a swap that turns the arrow by 70°.",
    drawn({ shows: "Three dials. On the first a swap turns the arrow f by 70 degrees into s f, and a second swap turns it by 70 degrees more, so that it does not point as before. On the second a swap turns the arrow by nothing. On the third a swap turns it by 180 degrees, half around, and a second swap brings it back to f", parts: [
      ...dial(0, 70, "try", ["f", "s f", "s s f"]), ...dial(3.6, 0, "none", ["", "", ""]), { text: "f, s f", at: [5.22, 0.72], tone: "blue", name: "none" }, ...dial(6.8, 180, "half", ["f", "s f", ""]),
      { text: "70°", at: [0, -1.4], name: "try" }, { text: "0°", at: [3.6, -1.4], name: "none" }, { text: "180°", at: [6.8, -1.4], name: "half" },
    ] })], [
    ["Two swaps: f becomes s × s × f", "Each swap multiplies by the same number s, so each turns the arrow by the same angle.", point("try", "+twice")],
    ["s × s = 1", "Now swap them again, and everything is back where it was. So the amplitude must be back too. With a turn of 70° it is not, so no particle does that.", "After two swaps every particle is back in its place. What must s × s be?", point("try", "twice")],
    ["(s − 1)(s + 1) = 0", "Take 1 away on both sides: s × s − 1 = 0. That is the same as this product. Multiply it out and see: s × s + s − s − 1, and the two in the middle cancel."],
    ["s = +1 or s = −1", "A product is zero only if one of its brackets is zero. So there are only two such numbers."],
    ["In arrows: a turn of 0° or of 180°", "Two swaps turn the arrow twice as far as one. After two it must point as before, so it has turned by nothing or by a whole 360°. Half of that is 0° or 180°.", point("+none", "+half")],
  ], "So a swap leaves the arrow as it is, or it turns it half around. Nothing between is possible."),
  work("From the swap to the count", ["What has this to do with adding and subtracting? Go back to the counter at 90°. One way to a click has the arrow f: the first particle is in the counter, and the second flies off the other way."], [
    ["The other way: s f", "It is the same picture with the two particles swapped.", "In the other way the two have changed places. What is its arrow?"],
    ["Together: f + s f", "The particles are identical, so it is one and the same end. We add the arrows."],
    ["s = +1: f + f = 2f, and the count is 4 |f|²", "This is what helium nuclei do."],
    ["s = −1: f − f = 0, and the count is 0", "This is what two electrons with the same spin do."],
  ], "So “the amplitudes subtract” and “a swap turns the arrow half around” are two ways to say the same thing."),
  read("Bosons and fermions",
    "Nature uses both. Every kind of particle does always the one or always the other. Those that add are called bosons, after Satyendra Nath Bose. Those that subtract are called fermions, after Enrico Fermi.",
    "Always, because s belongs to the kind of particle, like its charge. Nobody has ever found an electron that adds."),
  read("Two families",
    "Bosons: photons, the particles of light, and also the pions, which play a part in the force between protons and neutrons.",
    "Fermions: electrons, neutrinos, which hardly touch matter, and quarks, the pieces inside protons and neutrons.",
    "And what about things that are put together from others, like a proton, a nucleus or a whole atom? Swap two whole atoms and you swap all their parts at once. Each pair of fermions that trades places gives one minus sign. So count the fermions in it."),
  work("Count the minus signs", ["Take two things of the same kind and swap them. Each fermion in the one trades places with its partner in the other. Every arrow in the sketch is one such trade.",
    drawn({ shows: "Three rows, each with two equal things side by side. In the first each is made of 2 fermions. Two arrows join the partners, and the sign is plus 1. In the second each is made of 3 fermions, there are three arrows, and the sign is minus 1. In the third each is a helium-4 nucleus of 2 protons and 2 neutrons, there are four arrows, and the sign is plus 1", parts: [
      ...partners(0, ["blue", "blue"], "+1", "two"), ...partners(-1.5, ["blue", "blue", "blue"], "−1", "three"), ...partners(-3.5, ["orange", "orange", "blue", "blue"], "+1", "four"),
    ] })], [
    ["2 fermions in each: (−1) × (−1) = +1", "Two pairs trade places, so there are two minus signs. With an even number the minus signs cancel and you have a boson.", point("two")],
    ["3 fermions in each: (−1) × (−1) × (−1) = −1", "With an odd number one is left over, and you have a fermion.", "And with three in each?", point("+three")],
    ["Proton and neutron: 3 quarks, a fermion", "A proton is three quarks, and so is a neutron. Three is odd, so both are fermions, and from here on we may count them as one each.", point("three")],
    ["Helium-4 nucleus: 2 + 2 = 4, a boson", "It has 2 protons, orange in the sketch, and 2 neutrons. Four is even. So the plus sign of the helium nuclei in the last lesson comes from four minus signs.", point("+four")],
  ], "This is right as long as nothing hits the thing hard enough to disturb its insides. A nucleus that has been stirred up is not the same as a calm one, and then the two could be told apart."),
  read("The same in every way",
    "Identical must mean identical in every way. An electron has a spin, which can point up or down. If one electron has spin up and the other spin down, and the collision leaves the spins alone, then you could look at the spin and tell which is which. So the chances add, as for different things.",
    "Only two electrons with the same spin subtract.",
    "In other words, what counts is not only the kind of particle but everything that could be known about it at the end."),
  number("Two beams of electrons are prepared so that 80 percent of the pairs that meet have equal spins, and the rest have opposite spins. If electrons were different particles, a counter at 90° would get 100 an hour. How many does it really get?", 20, "an hour", "Take the two groups separately. What do pairs with equal spins give at 90°?", "The 80 that would come from pairs with equal spins do not come at all, since two equal amplitudes subtract to nothing. The 20 from pairs with opposite spins do come. So the count tells you how well the spins are lined up."),
  ask("Count protons, neutrons and electrons. Which of these whole atoms is a fermion?", 2, [["Hydrogen: 1 proton, 1 electron", "It is made of two fermions. Swapping two such atoms gives two minus signs, and they cancel."], ["Helium-4: 2 protons, 2 neutrons, 2 electrons", "Six is even, so all the minus signs cancel. It is a boson."], ["Helium-3: 2 protons, 1 neutron, 2 electrons", "Right. Five is odd, so one minus sign is left. Helium-3 and helium-4 look the same to a chemist, yet as liquids in the cold they behave quite differently, as we shall see."]]),
  read("Bosons like company",
    "What is the chance that two bosons end up in the same state, say flying off in the same direction with the same energy? By a state we mean all that can be said about a particle: how it moves, where it is likely to be found, and how its spin points.",
    "Call the amplitude for the first one to go there a, and for the second one b.",
    "We will compare. How often do two different things end up together there, and how often do two bosons? The difference comes only from the way we add."),
  work("Two in the same state", ["To count the ways safely, begin with two states, 1 and 2, and let them merge at the end. They lie so close together that a is the same for both, and so is b. Now put one particle in each. In the sketch the first particle is blue, the second gold, and the two states are the short lines.",
    { kind: "pair", names: ["Straight", "Crossed"], left: pairing(false), right: pairing(true), alt: "Two pictures to compare. On the left the first particle goes to state 1 with the amplitude a, and the second to state 2 with the amplitude b. On the right the first goes to state 2 and the second to state 1, so that their arrows cross. The amplitudes are a and b again." }], [
    ["First to 1, second to 2: a b", "Both must happen, so multiply.", point("left")],
    ["First to 2, second to 1: a b", "Either the first goes to 1 and the second to 2, or the other way around. That makes two ways, each with the amplitude a b.", point("+right")],
    ["Different things: 2 |a|² |b|²", "If the particles are different things, the two ways are different ends, and the chances add. Each chance is the square of a b.", point("left", "right")],
    ["Bosons: 2 a b, and squared that is 4 |a|² |b|²", "If they are bosons, it is one and the same end. The amplitudes add first, and 2² = 4.", "For bosons the two ways have the same end. What do you add now?", point("left", "right")],
    ["4 ÷ 2 = 2 times as often", "Bring the two states closer and closer, and the ratio stays 2. So it is still 2 when they merge into one."],
  ], "So bosons end up together twice as often as other things would."),
  read("Twice as often, in numbers",
    "Say that each particle, sent alone, gets into a certain state once in 10 tries. Two strangers are then both there in 1/10 × 1/10 of the tries, once in 100. Two bosons are both there twice in 100 tries.",
    "And why did we begin with two states, and not with one? With one state alone, “both go there” looks like a single way, and we would have missed that there are two."),
  work("Three, and any number", ["Now three. There are three states close together, and one particle goes to each. Say the third has the amplitude c, so each way has the amplitude a b c.",
    drawn({ shows: "Three particles, blue, gold and green, go to three states, one to each. There are six ways to do so, and each has its own little picture", parts: 
      [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].flatMap((goes, i): Part[] => {
        const [x, y] = [3.1 * (i % 3), i < 3 ? 0 : -2.6], name = i ? "others" : "one";
        return goes.flatMap((to, k): Part[] => { const tone = (["blue", "gold", "green"] as const)[k]; return [{ line: [[x + 1.65, y - 0.75 * k], [x + 2.15, y - 0.75 * k]], weight: "thick", name }, { arrow: [[x + 0.15, y - 0.75 * k], [x + 1.55, y - 0.75 * to]], tone, name }, { dot: [x, y - 0.75 * k], tone, size: 1.5, name }]; });
      }),
    })], [
    ["3 × 2 × 1 = 6 ways to share them out", "The first particle can take any of 3 states. For the second, 2 are left, and for the third only 1. The sketch shows all six ways.", "In how many ways can three particles be shared out over three states?", point("one", "+others")],
    ["Different things: 6 equal chances", "Six different ends. Together 6 times |a b c|².", point("one", "others")],
    ["Bosons: 6 equal amplitudes, so 6² = 36", "One end. The arrows add to 6 a b c, and then we square."],
    ["36 ÷ 6 = 6 times as often", "Compare the two lines."],
    ["With n particles: n × (n − 1) × … × 1 times as often", "The same with n states. The number of ways is this product. Bosons get its square, other things get it once, so the product itself is left over. Mathematicians write this n!."],
  ]),
  number("Take three particles that do not care about each other. The chance that all three end up in one certain state is 1 in 1,000. What would it be for three bosons with the same single amplitudes? Answer with the number of times in 1,000.", 6, "in 1,000", "How many ways are there to share out three particles?", "3 × 2 × 1 = 6 times as likely. This has been seen. In the 1950s Robert Hanbury Brown and Richard Twiss found that photons from a lamp or a star tend to arrive close together. In 2007 it was done with atoms: helium-4 atoms came in bunches, and helium-3 atoms, which are fermions, kept apart."),
  work("How likely is one more to join?", ["Put it another way. Some bosons are in a state already. How much more likely is the next one to go there, just because the others are there?"], [
    ["Two together: 2 times. Three together: 6 times", "For two particles the factor was 2, for three it is 6."],
    ["6 = 2 × 3", "For three to be together, first two must be together, and then the third must join them. One after the other, so the factors multiply."],
    ["If 2 are already there, the third is 6 ÷ 2 = 3 times as likely to join", "As likely as what? As it would be alone, with nobody there."],
    ["If n are there, the next one is n + 1 times as likely", "The factor for n + 1 particles is (n + 1) × n × … × 1. Divide by the one for n, and only n + 1 is left. For example 24 ÷ 6 = 4: with three there, the fourth is 4 times as likely.", "Four together have the factor 4 × 3 × 2 × 1 = 24. How much more likely is the fourth, if three are there?"],
    ["The amplitude is larger by √(n + 1)", "The chance is the square of the amplitude. So the amplitude grows by the root."],
  ], "Nothing pulls it in. There is no force here at all, only arrows that add."),
  graph("One more, please", "See how likely one more is to join.", "crowd", "The more there are in one state, the more likely it is that another goes there. Ordinary objects do not care. Electrons do the opposite: if one is in the state, there is no room for a second."),
  read("Light makes more light",
    "Photons are bosons. An atom with some extra energy can give out a photon into any of a great many states, that is, directions and colors. Let the amplitude for one certain state be a when that state is empty.",
    "Now use the rule we have just found. The new photon is the next boson to join. If n photons are in the state already, the amplitude is √(n + 1) a, and the chance is (n + 1) |a|². With 3 photons there, the amplitude is √4 = 2 times as large and the chance 4 times.",
    "Look at the n + 1. The 1 is there even in complete darkness. The atom gives out light by itself. The n is extra, called forth by the photons that are there. Einstein needed both in 1916 to make sense of heat and light. Here they are one thing."),
  work("Now run the film backwards", ["Atoms also take in light. We want the chance of that too, and we can get it from what we know. In the sketch the lower line is the atom without the extra energy, and the upper line is the atom with it.",
    { kind: "pair", names: ["Taking in", "Backwards"], left: atomAndLight(true), right: atomAndLight(false), alt: "Two pictures to compare. On the left an atom takes in a photon and goes from its lower to its upper level. Where there were n photons, n − 1 are left. On the right the same film runs backwards: the atom goes from the upper level to the lower one and gives out a photon. From n − 1 photons it becomes n." }], [
    ["Taking in: from n photons to n − 1", "An atom takes in one photon where there were n, and leaves n − 1.", point("left")],
    ["The film backwards: from n − 1 photons to n", "Now the atom gives out a photon, into a state where n − 1 are already.", point("+right")],
    ["Amplitude of that: √n a", "Our rule is the root of one more than are there. If n − 1 are there, that is the root of n.", "With n photons there it was √(n + 1) a. What is it with n − 1?", point("right")],
    ["Taking in has the same size, √n a", "It is the same event in reverse. (Forward and backward always have arrows of the same length. The next lesson shows why.)", point("left", "right")],
    ["So the chance of taking in light is n |a|²", "It goes as n. That is what you would expect: twice the light, twice as much absorbed."],
  ]),
  read("Three processes, one number",
    "When we balanced atoms and light in the lesson on rare events, these were three separate processes, each with a rate of its own: taking light in, giving it out because light is there, and giving it out alone.",
    "Now they stand to each other as n to n to 1, and the one number |a|² gives them all. With 3 photons in the state it is 3 to 3 to 1. An atom that is down takes one in with a chance of 3 |a|², and an atom that is up gives one out with a chance of (3 + 1) |a|²."),
  ask("What makes a laser work?", 0, [["Photons already present make atoms more likely to give out others just like them", "Right. If more atoms are lifted than not, each photon calls forth more in the same state, and the avalanche makes a beam. This is n + 1 with a very large n."], ["Mirrors squeeze light into a line", "Mirrors help to keep the photons in one state, but they do not make copies."], ["Red light is stronger than other light", "Lasers come in many colors. What counts is how many photons share one state."]]),
  read("A box full of light",
    "The glow of hot things started the whole of quantum mechanics. Now it follows from n + 1.",
    "Take a closed box at temperature T, with atoms and light in it. Look at one state of light with frequency f. On average it holds n photons. Each carries the energy h f, where h is Planck's constant. We want to know n.",
    "The atoms can be down or up, and the step between the two is just h f. So an atom goes up by taking in one of our photons, and it goes down by giving one out. Leave the box alone until it has settled. From then on, just as many atoms go up in each second as go down. If more went up, the photons would get fewer, and that would slow the traffic up until the two agree."),
  work("Planck's law in four lines", ["Say that N₁ atoms are down and N₂ are up. The step between them is h f. In the sketch each dot is one atom.",
    drawn({ shows: "Two levels, h f apart. On the lower one are N₁ atoms, on the upper one fewer, N₂. An arrow up is marked N₁ n, an arrow down is marked N₂ (n + 1), and both stand for the same number of atoms in each second", parts: [
      { line: [[0, 0], [6, 0]], weight: "thick" }, { line: [[0, 2.6], [6, 2.6]], weight: "thick" }, { span: [[-0.4, 0], [-0.4, 2.6]], label: "h f", side: "left" },
      ...[0, 1, 2, 3, 4, 5].map((i): Part => ({ dot: [0.6 + 0.96 * i, -0.3], tone: "blue", size: 1.6, name: "down" })), ...[0, 1].map((i): Part => ({ dot: [2.5 + i, 2.9], tone: "blue", size: 1.6, name: "up" })),
      { text: "N₁", at: [6.6, 0], name: "down" }, { text: "N₂", at: [6.6, 2.6], name: "up" },
      { arrow: [[2.2, 0], [2.2, 2.55]], tone: "orange", label: "N₁ n", side: "left", name: "traffic" }, { arrow: [[3.6, 2.6], [3.6, 0.05]], tone: "gold", label: "N₂ (n + 1)", side: "right", name: "traffic" },
    ] })], [
    ["N₁ n = N₂ (n + 1)", "The traffic is the number of atoms times the chance for each. Atoms go up by taking a photon, with the chance n |a|², and down by giving one, with the chance (n + 1) |a|². In balance both happen equally often, and |a|² drops out.", "Write down the traffic up and the traffic down. What must be equal?", point("+traffic")],
    ["n/(n + 1) = N₂/N₁", "Divide both sides by N₁ and by n + 1."],
    ["N₂/N₁ = e^(−h f/(k T))", "Boltzmann told us how many are up. In heat, a state that costs the energy E more is rarer by the factor e^(−E/(k T)), where k is his constant. Here the cost is h f.", point("up", "down", "h f")],
    ["n = 1/(e^(h f/(k T)) − 1)", "Put the third line into the second and solve for n. How that goes, you will see in a moment."],
  ], "And there it is, the number of photons in one state of light."),
  read("What is n, if n/(n + 1) is ¾?",
    "The first three lines are physics, and the last one is algebra. Lines two and three together say that n/(n + 1) is a number we know. We want n by itself.",
    "With an easy number you can guess. If n/(n + 1) is ¾, then n is 3, for 3 + 1 is 4. If it is ½, then n is 1.",
    "For any other number we need a rule. Call the number x. The rule will be n = x/(1 − x). Try it with ¾: 0.75 ÷ 0.25 is 3, as it should be. Now see where the rule comes from."),
  work("Solve for n, slowly", ["We know that n/(n + 1) = x, and here the number x is e^(−h f/(k T)). Solve for n."], [
    ["n = x (n + 1)", "Multiply both sides by n + 1."],
    ["n − x n = x", "Open the bracket: x n + x. Then take x n away on both sides, so that every n stands on the left."],
    ["n (1 − x) = x", "Take n out of the two pieces on the left."],
    ["n = x/(1 − x)", "Divide by 1 − x."],
    ["n = 1/(1/x − 1)", "Divide top and bottom by x. The top becomes 1. On the bottom, 1 becomes 1/x, and x becomes 1.", "The top is x and the bottom is 1 − x. What becomes of them if you divide both by x?"],
    ["1/x = e^(h f/(k T))", "One divided by a power only turns the sign of the exponent around. Put it in, and you have the fourth line."],
  ]),
  read("What the formula says",
    "In words: raise e to the energy of one photon compared with kT, take away 1, and turn it upside down.",
    "Here kT is the usual share of heat energy at the temperature T. If a photon costs just kT, for example, n is 1/(2.718 − 1), about 0.58 photons on average. A photon cannot be 0.58 there, but an average can. Often the state is empty, sometimes it holds one, and now and then two or more.",
    "Nothing about the atom is left in the answer. Any kind of matter gives the same light at the same temperature. An iron oven and a clay oven glow alike."),
  number("For some microwave in a very cold box, e^(h f/(k T)) is 1.25. How many photons are in that state, on average?", 4, "photons", "Take away 1, then divide 1 by the rest.", "1 ÷ 0.25 = 4. Check it: n/(n + 1) = 4/5 = 0.8, and 1/1.25 is also 0.8."),
  graph("How full is each state?", "Follow the number of photons in one state from low frequency to high. Change the temperature.", "photoncount", "Slow waves hold many photons, and there the old theory, energy kT for each wave, is nearly right. When one photon costs much more than kT, there are hardly any. The old theory gave kT to every wave, however fast, and so a warm box would have held endless energy. The curves agree on the left and part on the right."),
  work("Going deeper: slow waves and fast waves", ["Let us put numbers into the two ends of the graph. The old theory gave each wave the energy kT, whatever its frequency. In truth the energy in one state is n times h f."], [
    ["A photon costs 0.1 kT: n = 1/(1.105 − 1) = 9.5", "e^0.1 is 1.105. Photons that cost little are there in numbers."],
    ["Their energy: 9.5 × 0.1 kT = 0.95 kT", "Nearly the kT of the old theory. With still slower waves you come closer and closer to it."],
    ["A photon costs 10 kT: n = 1/(22,026 − 1) = 0.000045", "Taking 1 away from so large a number changes nothing you would notice. The state is almost always empty.", "e^10 is 22,026. About how many photons does the state hold?"],
    ["Their energy: 0.000045 × 10 kT = 0.00045 kT", "The old theory still says kT. It is wrong by a factor of more than 2,000."],
  ]),
  read("How many states are there?",
    "We know how many photons one state holds. To get the color of a glowing oven we must also count the states. How much light there is of one color depends on both: how many states have this color, and how many photons sit in each.",
    "Light in a box with sides L makes standing waves. Along each side a whole number of half waves has to fit. So each wave has three whole numbers, m₁, m₂ and m₃, one for each side. The sketch shows a wave with 2 half waves from left to right, 1 from front to back, and 2 from the floor up.",
    drawn({ shows: "A box in space. Along its lower front edge, m₁, two half waves fit. Along the edge that runs to the back, m₂, one half wave fits. Along the upright edge, m₃, two half waves fit", view: { turn: -25, lift: 22 }, points: { O: [0, 0, 0], A: [4, 0, 0], B: [4, 4, 0], C: [0, 4, 0], E: [0, 0, 4], F: [4, 0, 4], G: [4, 4, 4], H: [0, 4, 4] }, parts: [
      ...["O A B C", "E F G H"].map((line): Part => ({ line, closed: true, tone: "quiet", weight: "thin", name: "box" })), ...["O E", "A F", "B G", "C H"].map((line): Part => ({ line, tone: "quiet", weight: "thin", name: "box" })),
      { line: halfWaves(2, (t, h) => [t, 0, h]), tone: "orange", weight: "thick", name: "m₁" }, { line: halfWaves(1, (t, h) => [0, t, h]), tone: "gold", weight: "thick", name: "m₂" }, { line: halfWaves(2, (t, h) => [h, 0, t]), tone: "blue", weight: "thick", name: "m₃" },
      { text: "m₁ = 2", at: [2.2, 0, -0.75], tone: "orange", name: "m₁" }, { text: "m₂ = 1", at: [-0.9, 2.2, -0.6], tone: "gold", name: "m₂" }, { text: "m₃ = 2", at: [1.12, 0, 2.62], tone: "blue", name: "m₃" },
    ] }),
    "Its frequency is (c/(2 L)) √(m₁² + m₂² + m₃²), with c the speed of light. You know the start of this from a string held at both ends, where m half waves give f = m c/(2 L). For a drum the two directions went together like the sides of a right triangle, and that made a root of squares. This is the rule for the drum in the lesson on modes, with one more side."),
  work("Count the dots", ["Think of these triples as dots, evenly spread in space. Go m₁ steps to the right, m₂ steps back and m₃ steps up, and put a dot there. Each dot is one wave. How many waves have a frequency up to f?",
    drawn({ shows: "Three directions at right angles: m₁ to the right, m₂ to the back, m₃ up. A dot lies 2 steps to the right, 1 step back and 2 steps up from the corner. All dots up to a certain distance from the corner fill one eighth of a ball", view: { turn: -25, lift: 22 }, points: { O: [0, 0, 0], F: [2, 0, 0], G: [2, 1, 0], P: [2, 1, 2] }, parts: [
      { line: [[0, 0, 0], ...eighth.rim], closed: true, fill: true, weight: "none", tone: "blue", name: "ball" }, { line: eighth.rim, tone: "blue", name: "ball" },
      ...[eighth.floor, eighth.right, eighth.back].map((line): Part => ({ line, tone: "blue", weight: "thin", name: "ball" })),
      { arrow: [[0, 0, 0], [5.2, 0, 0]], weight: "thin" }, { arrow: [[0, 0, 0], [0, 5.6, 0]], weight: "thin" }, { arrow: [[0, 0, 0], [0, 0, 5.1]], weight: "thin" }, { text: "m₁", at: [5.7, 0, 0] }, { text: "m₂", at: [0, 6.6, 0] }, { text: "m₃", at: [0, 0, 5.5] },
      ...[1, 2, 3, 4].flatMap((x) => [1, 2, 3, 4].flatMap((y) => [1, 2, 3, 4].flatMap((z): Part[] => (x * x + y * y + z * z < 4.3 ** 2 ? [{ dot: [x, y, z], tone: "quiet", size: 0.7, name: "dots" }] : [])))),
      { span: [[0, 0, 0], [4.3, 0, 0]], away: -14, tone: "blue", label: "2 L f/c", side: "below", name: "reach" }, { line: "O F G P", dash: true, tone: "gold", name: "steps" }, { line: "O P", tone: "orange", weight: "thick", name: "radius" }, { dot: "P", tone: "orange", size: 1.6, name: "radius" },
    ] })], [
    ["From the corner to a dot: √(m₁² + m₂² + m₃²)", "This is Pythagoras in three directions. The orange dot lies 2 steps to the right, 1 back and 2 up, so its distance is √(4 + 1 + 4) = 3. It stands for the wave in the last sketch.", point("radius", "steps")],
    ["At the frequency f it is 2 L f/c", "Turn the rule for the frequency around. So all waves up to the frequency f are the dots within the distance 2 L f/c from the corner.", point("dots", "+reach")],
    ["That is one eighth of a ball", "The three numbers are never negative. We go only right and not left, only back and not forward, only up and not down. Half of a half of a half is an eighth.", point("reach", "+ball")],
    ["The number of dots is the volume", "Each dot has a cube of volume 1 to itself. (At the skin of the ball some cubes are cut. That does not matter: for green light in a box of 1 cm the radius is 40,000 steps.)", point("dots", "ball")],
    ["⅛ × 4π R³/3 = (4π/3) (L f/c)³", "A whole ball of radius R has the volume 4π R³/3. With R = 2 L f/c, R³ is 8 (L f/c)³. The 8 and the ⅛ cancel.", "Put R = 2 L f/c into R³. What becomes of the ⅛?"],
    ["Double it: (8π/3) (L f/c)³", "Light can shake in two directions, for example up and down or from side to side. Each of them is a state of its own."],
    ["In each cubic meter: (8π/3) f³/c³", "Divide by the volume L³ of the box and the box drops out."],
  ], "That is all states up to f, for a box of any size."),
  read("Why a strip?",
    "What we want is the light of one color. But how many waves have exactly the frequency f? Most likely none. The dots are separate, and hardly any of them lies at just that distance from the corner. It is as with the rain: nobody asks how many drops fall on a point.",
    "So give the question a little room. How many waves lie in a narrow strip of frequencies, from f to f + Δf? (Δ, say delta, stands for a small step.) Among the dots this is a thin skin of the ball, like the peel of an orange. The sketch shows one flat layer of the dots, with those in the skin in orange.",
    drawn({ shows: "One flat layer of evenly spread dots, with two quarter circles around the corner, one for the frequency f and one a little farther out for f + Δf. No dot lies on the inner circle, but several lie in the narrow strip between the two", parts: [
      { line: [...quarter(6.88), ...quarter(7.93).reverse()], closed: true, fill: true, weight: "none", tone: "orange", name: "strip" }, { line: quarter(6.88), tone: "blue", name: "f" }, { line: quarter(7.93), tone: "purple", name: "f + Δf" },
      { arrow: [[0, 0], [10, 0]], weight: "thin" }, { arrow: [[0, 0], [0, 9.6]], weight: "thin" }, { text: "f", at: [6.7, -0.75], tone: "blue", name: "f" }, { text: "f + Δf", at: [8.7, -0.75], tone: "purple", name: "f + Δf" },
      ...Array.from({ length: 81 }, (_, i): Part => { const [x, y] = [1 + (i % 9), 1 + Math.floor(i / 9)], r = Math.hypot(x, y), on = r > 6.88 && r < 7.93; return { dot: [x, y], tone: on ? "orange" : "quiet", size: on ? 1.2 : 0.7, name: on ? "strip" : "dots" }; }),
    ] })),
  work("A narrow strip of color", ["How many dots are in the peel? Take the count up to f + Δf minus the count up to f. Both counts go as the cube of the frequency, so first see how a cube grows. The sketch has a cube with the side f.",
    drawn({ shows: "A cube with the side f, and three plates on three of its faces, one on top, one on the right and one in front. Each plate is f long, f wide and Δf thick. They are drawn a little away from the cube", view: { turn: 30, lift: 24 }, parts: [
      ...brick([0, 3], [0, 3], [0, 3], "blue", "cube"), { text: "f", at: [1.5, -0.75, -0.4], tone: "blue", name: "cube" }, { text: "f", at: [3.85, 1.7, -0.4], tone: "blue", name: "cube" }, { text: "f", at: [-0.3, -0.75, 1.5], tone: "blue", name: "cube" },
      ...brick([0, 3], [0, 3], [3.45, 3.75], "orange", "plates"), ...brick([3.45, 3.75], [0, 3], [0, 3], "orange", "plates"), ...brick([0, 3], [-0.75, -0.45], [0, 3], "orange", "plates"),
      { text: "Δf", at: [-0.5, 0, 3.62], tone: "orange", name: "plates" },
    ] })], [
    ["Try it: 10.1³ − 10³ = 30.3", "Let f be 10 and Δf be 0.1. The cubes are 1,030.3 and 1,000.", point("cube")],
    ["3 f² Δf = 3 × 100 × 0.1 = 30", "Nearly the same, and much easier to work with."],
    ["(f + Δf)³ ≈ f³ + 3 f² Δf", "Multiply three brackets, each f + Δf. Take Δf from one of them and f from the other two. There are three ways to do so, and they are the three plates in the sketch, each f by f and Δf thick. (They are drawn much too thick, and a little away from the cube.) What is left has Δf twice or three times, and that is tiny. It is what the edges and the corner still lack. In our example it is the missing 0.3.", "Where does the 3 come from?", point("cube", "+plates")],
    ["The strip holds 8π f² Δf/c³ states", "Multiply 3 f² Δf by 8π/3 and divide by c³. The 3 cancels."],
  ], "At twice the frequency there are four times as many states in a strip of the same width."),
  read("Multiply three things",
    "Now multiply three things: the number of states, the energy h f of one photon, and the average number n. For the energy in each cubic meter and each strip of frequency we will write u.",
    "Divide the last result by Δf, and you have the states in a strip that is 1 wide: 8π f²/c³. With just one photon in each of them, the energy would be 8π h f³/c³. But there are n photons in each, and n is 1 divided by e^(h f/(k T)) − 1. So this bracket goes below the line:",
    "u = (8π h f³/c³)/(e^(h f/(k T)) − 1)",
    "This is Planck's law, which fits every measurement. The top grows with the frequency, since there are more states and each photon costs more. The bottom grows too, and in the end much faster. So the light is brightest somewhere between, and that is the color of the glow. The dotted line in the sketch is the top alone, one photon in each state. The orange line is u.",
    { kind: "curves", x: [0, 10], y: [0, 1.75], names: ["frequency f", "energy u"], curves: [{ of: "x^3", to: 1.12, tone: "blue", dash: true, name: "top" }, { of: "x^3 / (exp(x) - 1)", from: 0.01, tone: "orange", name: "u" }], marks: [{ x: 2.821, on: 1, label: "brightest", name: "brightest" }],
      alt: "A graph of the energy u against the frequency f. The orange line u rises from the corner to one highest place, marked brightest, and then falls off slowly toward zero. The dotted line, the top of the formula alone, starts below it, soon crosses it and shoots up out of the picture." }),
  read("Two ways of saying one thing",
    "One thing is worth noticing. In an earlier lesson we got the same from waves treated as oscillators with evenly spaced rungs of energy h f. Now we got it from bosons.",
    "A wave on rung n and a state with n photons are two ways of saying one thing. So we need not choose between waves and particles of light. Counted properly, they give the same answer. The sketch has both side by side, the rungs of the wave and the photons in the state.",
    drawn({ shows: "A ladder with four rungs, h f apart, called 0, 1, 2 and 3. The lowest stands half a step above the energy zero. Beside each rung are as many photons as its number says, from none beside rung 0 to three beside rung 3", points: { zero: [0, 0], low: [0, 0.8], next: [0, 2.4] }, parts: [
      { line: [[0, 0], [2.4, 0]], dash: true, tone: "quiet", name: "zero" }, ...[0, 1, 2, 3].flatMap((n): Part[] => [{ line: [[0, 1.6 * n + 0.8], [2.4, 1.6 * n + 0.8]], weight: "thick", tone: "blue", name: "rungs" }, { text: `rung ${n}`, at: [3.4, 1.6 * n + 0.8], tone: "blue", name: "rungs" }, ...Array.from({ length: n }, (_, k): Part => ({ wave: [[4.6 + 1.1 * k, 1.6 * n + 0.8], [5.5 + 1.1 * k, 1.6 * n + 0.8]], waves: 2, high: 0.12, tip: true, tone: "gold", name: "photons" }))]),
      { text: "no photon", at: [5.6, 0.8], tone: "gold", name: "photons" }, { span: "zero low", away: 12, label: "½ h f", side: "left" }, { span: "low next", away: 12, label: "h f", side: "left" }, { text: "energy 0", at: [3.55, 0] },
    ] }),
    "One thing I set aside. The lowest rung of an oscillator does not lie at zero, but half a step up. So a wave with no photon at all still has the energy ½ h f. It is there in the cold and in the heat, so it plays no part in the balance, and no counter ever clicks for it."),
  read("A liquid that forgets to rub",
    "Cool helium-4 below about 2.2 degrees above absolute zero and it turns strange. It runs through gaps so fine that no other liquid passes, and it seems to feel no friction. We call it superfluid.",
    "Friction means that an atom bumps into the wall and goes off into some other state of motion. But if a large crowd of n bosons shares one state, each atom is drawn to that state by the factor n + 1. Even in a tiny drop, n is more than a million billion.",
    drawn({ shows: "Three states as short lines, one below the other. The middle one holds a crowd of blue atoms, and the others are empty. An orange atom that has bumped into the wall can go three ways: a thick arrow, marked n + 1, leads back to the crowd, and thin arrows, marked 1, lead to the empty states", parts: [
      ...[1.5, 0, -1.5].map((y): Part => ({ line: [[2.6, y], [6.2, y]], weight: "thick" })), ...Array.from({ length: 9 }, (_, i): Part => ({ dot: [2.85 + 0.39 * i, 0.24], tone: "blue", size: 1.4, name: "crowd" })),
      { arrow: [[0.35, 0], [2.4, 0]], tone: "orange", weight: "thick", name: "back" }, { arrow: [[0.3, 0.2], [2.4, 1.45]], tone: "orange", weight: "thin", name: "away" }, { arrow: [[0.3, -0.2], [2.4, -1.45]], tone: "orange", weight: "thin", name: "away" }, { dot: [0, 0], tone: "orange", size: 1.7 },
      { text: "n + 1", at: [1.45, 0.34], tone: "orange", name: "back" }, { text: "1", at: [1.15, 1.05], tone: "orange", name: "away" }, { text: "1", at: [1.15, -1.05], tone: "orange", name: "away" }, { text: "n atoms", at: [4.4, 0.72], tone: "blue", name: "crowd" },
    ] }),
    "Leaving is not forbidden. In the sketch these are the thin arrows. But the chance of staying with the crowd, the thick one, is so much larger that single bumps hardly count. The liquid flows as one."),
  read("What this picture leaves out",
    "To be honest, this is only the outline. The atoms in a liquid push hard on each other, and that makes the full theory difficult. (Without this push it would not even be a superfluid, as a later step shows.) Even close to absolute zero fewer than one atom in ten sits in the shared state itself, and yet the whole liquid flows without rubbing.",
    "A thin gas is a cleaner case, because there the atoms are far apart and hardly push. In 1995 a cloud of rubidium atoms was cooled to less than a millionth of a degree, and a large share of them fell into one single state. Einstein had predicted that 70 years before.",
    "And helium-3, with its odd neutron? A fermion, so no crowd. It stays an ordinary liquid down to one or two thousandths of a degree above zero, depending on the pressure. There its atoms join in pairs, and a pair counts as a boson. Two odd numbers together are even."),
  ask("At 1 degree above absolute zero, helium-4 flows without friction and helium-3 does not. To a chemist they are the same. What makes the difference?", 0, [["One neutron less makes helium-3 a fermion, so its atoms cannot crowd into one state", "Right. Two electrons, two protons and one neutron make five, an odd number. Only when its atoms pair up, at a far lower temperature, can helium-3 flow like that."], ["Helium-3 is lighter, and light atoms are harder to bring into one state", "It is the other way around. Lighter atoms have longer waves at the same temperature, and that would help them to share a state."], ["The atoms of helium-3 pull on each other in a different way", "The pull between two atoms comes from their electrons and charges, and those are the same in both."]]),
  read("Going deeper: Why a slow flow cannot rub",
    "The crowd is only half of the reason. Lev Landau found the other half in 1941. What is friction? The flow stirs something up in the liquid, a ripple or a loose atom, and pays for it with energy and momentum. So let us see when it can pay.",
    "It does not matter whether the liquid flows past a wall or a stone moves through liquid at rest. (Float along with the liquid, and it is the wall that moves.) Take the stone, with the mass M and the speed V. It stirs up something with the energy ε (epsilon) and the momentum p, straight ahead.",
    "Both must come from the stone. Energy and momentum are conserved, so the stone loses exactly ε and exactly p. Can it lose just these two amounts together? That is the whole question. The arrows in the sketch are momenta: what the stone has lost, the ripple has.",
    drawn({ shows: "Before: a stone with an arrow marked M V, its momentum. After: the arrow of the stone is shorter, M V − p, and a ripple beside it carries the short arrow p. The two arrows together are as long as the one before", parts: [
      { text: "before", at: [-1.6, 2] }, { dot: [0, 2], tone: "quiet", size: 3.4, name: "stone" }, { arrow: [[0.6, 2], [5.6, 2]], tone: "blue", weight: "thick", label: "M V", side: "above", name: "before" },
      { text: "after", at: [-1.6, 0] }, { dot: [0, 0], tone: "quiet", size: 3.4, name: "stone" }, { arrow: [[0.6, 0], [4.4, 0]], tone: "blue", weight: "thick", label: "M V − p", side: "above", name: "after" }, { arrow: [[4.4, 0], [5.6, 0]], tone: "orange", weight: "thick", label: "p", side: "above", name: "ripple" },
      { wave: [[4.4, -0.55], [6, -0.55]], waves: 3, high: 0.16, tone: "orange", name: "ripple" }, { line: [[5.6, 2.35], [5.6, 0.2]], dash: true, tone: "quiet" },
    ] })),
  work("Going deeper: what the stone can pay", ["Let the stone give away the momentum p, and see how much energy it loses by that."], [
    ["Momentum: from M V to M V − p", "The stone's momentum falls by p."],
    ["Energy: from (M V)²/(2M) to (M V − p)²/(2M)", "The energy of motion is the square of the momentum divided by twice the mass, as in the last lesson."],
    ["(M V − p)² = (M V)² − 2 M V p + p²", "Multiply out the square."],
    ["The loss is V p − p²/(2M)", "Subtract the new energy from the old one. (M V)² drops out, and 2 M V p divided by 2M is V p.", "Subtract the new energy from the old. What is left?"],
    ["For a heavy stone: V p", "The last part is as good as nothing. The stone's mass M stands below the line, and p is only the momentum of an atom or a ripple."],
    ["V p = ε, and so V = ε/p", "The loss must pay for ε. Then divide by p. This is the speed the stone must have."],
  ], "In words: if a thing costs much energy and carries little momentum, only a fast stone can make it. A slower stone that gives away p does not lose enough energy to pay. (If it goes off at a slant, the stone must be faster still. For then only a part of p points along the stone's way, and only that part brings in energy.)"),
  read("Going deeper: the cheapest thing to stir up",
    "Now look through everything that can be stirred up, and find the smallest ε/p. Below that speed the stone can make nothing at all, and it feels no friction.",
    "First take bosons that do not push on one another. All you can stir up is a single atom, with ε = p²/(2m), where m is the mass of the atom. Divide by p, and ε/p is p/(2m), as small as you like. An atom that is nudged very gently costs almost nothing.",
    "So even the slowest stone loses speed, and the crowd does not help."),
  read("Going deeper: a nudge becomes a sound",
    "But helium atoms do push on one another. Nudge one gently, and its neighbors go along. What you get is a sound wave.",
    "Sound comes in lumps like light, with the energy h f and the momentum h/λ. Divide the one by the other. The h drops out, so here ε/p is f λ. In each second f waves go by, each λ long, so that is how far the sound gets in a second. It is the speed of sound, 238 meters a second. A slower stone cannot make sound.",
    "See what the push between the atoms has changed. A single atom with half the momentum costs a quarter of the energy, so gentle nudges are cheap: that is the blue curve. A lump of sound with half the momentum costs half the energy: that is the orange line. The ratio stays the same, however gentle you are. There is nothing cheap to be had.",
    { kind: "curves", x: [0, 1.6], y: [0, 1.15], names: ["momentum", "energy"], curves: [{ of: "x^2", to: 1.07, tone: "blue", name: "atom" }, { of: "x", to: 1.13, tone: "orange", name: "sound" }], marks: [{ x: 0.5, on: 0, drop: ["½ p", "¼ ε"], name: "half" }, { x: 0.5, on: 1, drop: ["", "½ ε"], name: "half" }, { x: 1, on: 1, drop: ["p", "ε"], name: "whole" }], also: [{ text: "atom", at: [0.82, 0.41], tone: "blue", name: "atom" }, { text: "sound", at: [0.58, 0.87], tone: "orange", name: "sound" }],
      alt: "A graph of energy against momentum with two lines that start in the corner and meet at the momentum p and the energy ε. The orange line for sound is straight: at ½ p it has ½ ε. The blue curve for a single atom starts flat: at ½ p it has only ¼ ε." }),
  read("Going deeper: the smallest of all",
    "Is that all? Neutrons that bounce off very cold helium can tell, for they give their energy and momentum to whatever can be stirred up. Slow single atoms never turn up. There is sound, and there is one more kind of lump, with a shorter wave. It is called a roton.",
    "It has the energy 1.19 × 10⁻²² joules and the momentum 2.02 × 10⁻²⁴ kilogram meters a second. Divide, and you get 59 meters a second, the smallest of all. So a flow slower than that has nothing to rub with.",
    { kind: "curves", x: [0, 2.65], y: [0, 2.5], names: ["momentum p", "energy ε"], curves: [{ of: "2.38 x - 0.18384 x^2 + 0.33978 x^3 - 0.99889 x^4 + 0.32597 x^5", to: 2.42, tone: "blue", name: "helium" }, { of: "2.38 x", to: 1.02, tone: "gold", dash: true, name: "sound" }, { of: "0.58911 x", tone: "orange", dash: true, name: "smallest" }], marks: [{ x: 2.02, label: "roton", name: "roton" }], also: [{ text: "238 m/s", at: [0.5, 2.05], tone: "gold", name: "sound" }, { text: "59 m/s", at: [1.45, 0.45], tone: "orange", name: "smallest" }],
      alt: "Energy against momentum for what can be stirred up in very cold helium. From the corner the curve rises along a straight line with the steepness 238 meters a second, which is sound. It bends over, comes down to a dip, the roton, and rises again. The line from the corner to the dip is the least steep of all, 59 meters a second." },
    "In the sketch, ε/p is the steepness of the line from the corner to a place on the curve. The line to the bottom of the dip is very nearly the flattest you can find.",
    "It has been tested: tiny charged bubbles, pulled through very cold helium under pressure, begin to lose energy at the speed that this rule gives. In a pipe the friction begins much sooner, because the flow can also make small whirls."),
  ask("Think of a liquid of bosons that do not push on each other at all. It is so cold that all its atoms share one state. You pull a stone through it, slowly. What happens?", 1, [["The stone glides without friction, since the crowd holds on to its atoms", "That is the natural guess after what we said about the crowd. But ask what it costs to knock out one atom: ε = p²/(2m). For a small p that is so little that even a slow stone can pay."], ["The stone is slowed down, since it can always knock out single atoms", "Right. Here ε/p can be as small as you like, so no stone is too slow. Only the push between the atoms turns small kicks into sound, and a slow stone cannot make sound."], ["Nothing at first, but heat slowly builds up friction", "The stone itself brings the energy. It would be slowed even at absolute zero."]]),
  work("Fermions keep apart", ["Now the minus sign. Let two electrons with the same spin go to two states, 1 and 2. Again there are two ways, but now we take the arrow for “first to 1, second to 2” minus the arrow for “first to 2, second to 1”. Try it with numbers. The first has the amplitudes 0.5 for state 1 and 0.3 for state 2. The second has 0.2 and 0.4. In the sketch each arrow has its amplitude beside it.",
    drawn({ shows: "Two electrons on the left, the first above and the second below, and two states on the right, 1 above and 2 below. Four arrows lead across. The first goes to state 1 with 0.5 and to state 2 with 0.3. The second goes to state 1 with 0.2 and to state 2 with 0.4", parts: [
      { line: [[5.2, 2.4], [6.4, 2.4]], weight: "thick", name: "states" }, { line: [[5.2, 0], [6.4, 0]], weight: "thick", name: "states" }, { text: "1", at: [6.8, 2.4], name: "states" }, { text: "2", at: [6.8, 0], name: "states" },
      { arrow: [[0.3, 2.4], [5, 2.4]], tone: "blue", name: "straight" }, { arrow: [[0.3, 0], [5, 0]], tone: "blue", name: "straight" }, { arrow: [[0.3, 2.3], [5, 0.15]], tone: "gold", name: "crossed" }, { arrow: [[0.3, 0.1], [5, 2.25]], tone: "gold", name: "crossed" },
      { text: "0.5", at: [2.6, 2.75], tone: "blue", name: "straight" }, { text: "0.4", at: [2.6, -0.35], tone: "blue", name: "straight" }, { text: "0.3", at: [2, 1.98], tone: "gold", name: "crossed" }, { text: "0.2", at: [2, 0.42], tone: "gold", name: "crossed" },
      { dot: [0, 2.4], size: 1.8, label: "first", side: "left" }, { dot: [0, 0], size: 1.8, label: "second", side: "left" },
    ] })], [
    ["First to 1, second to 2: 0.5 × 0.4 = 0.20", "Both must happen, so multiply.", point("straight")],
    ["First to 2, second to 1: 0.3 × 0.2 = 0.06", "The same with the places changed.", point("crossed")],
    ["0.20 − 0.06 = 0.14", "The states are different, so the two arrows are different too, and something is left.", point("straight", "crossed")],
    ["Let the two states merge: a b − a b = 0", "Now the first has the same amplitude a for both, and the second the same b. The two arrows become the same, and nothing is left.", "The nearer the two states, the more alike the two arrows. What is left when the states are one?", point("states")],
  ], "So two electrons can never be in the same state. That is the exclusion principle, found by Wolfgang Pauli in 1925. It is not a force. The amplitudes cancel, that is all. And it does not come all at once. Already when two states are nearly the same, little is left."),
  read("The first shell",
    "Chemistry is built on it. In hydrogen one electron sits in the lowest state, a cloud around the nucleus. In helium a second joins it, in the same cloud but with opposite spin, so its state is different. The first shell is now full, and helium wants nothing from anyone.",
    "Lithium's third electron would need a third kind of spin, and there is none. It must go to a higher state, much farther out, held loosely. The nucleus has 3 plus charges, but the two inner electrons sit in front of it and hide most of that. So lithium gives its third electron away easily.",
    { kind: "levels", columns: ["hydrogen", "helium", "lithium"], levels: [{ energy: 0, name: "hydrogen", column: 0, holds: 1 }, { energy: 0, name: "helium", column: 1, holds: 2 }, { energy: 0, name: "lithium", column: 2, holds: 2 }, { energy: 1, name: "third", column: 2, holds: 1 }], rough: "Only the order is drawn. In truth each nucleus holds its electrons at a depth of its own.",
      alt: "Three columns. Hydrogen has one electron in the lowest state. Helium has two there, one with spin up and one with spin down, and the state is full. Lithium has two in the lowest state and the third electron in a higher one." },
    "In the sketch each short line is a state. The higher it lies, the more energy it has. The arrows are the spins of the electrons in it."),
  read("Why the table repeats",
    "Go on. The next shell has four clouds of nearly the same energy: a round one, and three with two lobes, one along each direction of space. Each takes two electrons, one of each spin.",
    "That makes room for 4 × 2 = eight, and the shell is full at neon, with 2 + 8 = 10 electrons. Neon is as aloof as helium.",
    drawn({ shows: "The clouds of a sodium atom in three rows, with the electrons in them as arrows for their spins. Below, the first shell: one round cloud with two electrons. In the middle, the second shell: a round cloud and three clouds with two lobes, each in a direction of its own, and two electrons in every one, eight in all. Above, the third shell: a round cloud with a single electron", rough: "The clouds are drawn side by side. In the atom they all lie around the same nucleus.", parts: [
      ...cloud([0, 0], 0.42, null, 2, "first"), { text: "2", at: [7.6, -0.1], tone: "blue", name: "first" },
      ...cloud([0, 2.1], 0.62, null, 2, "second"), ...cloud([2, 2.1], 0.62, 0, 2, "second"), ...cloud([4, 2.1], 0.62, 90, 2, "second"), ...cloud([6, 2.1], 0.62, 40, 2, "second"), { text: "8", at: [7.6, 2], tone: "gold", name: "second" },
      ...cloud([0, 4.4], 0.8, null, 1, "third"), { text: "1", at: [7.6, 4.4], tone: "orange", name: "third" },
    ] }),
    "The next one, sodium, has 11 electrons, so again there is a single loose electron, and it behaves like lithium. That is the atom in the sketch. Cover its top row, and you have neon. That is why the table of elements repeats."),
  ask("What would atoms be like if electrons were bosons?", 1, [["Exactly the same", "The charges would be the same, but think about where all the electrons would go."], ["All electrons would crowd into the lowest state, and there would be no varied chemistry", "Right. No shells, no loose outer electrons. The elements would be small, tightly held and much alike."], ["They would fly apart", "They would hold together even more tightly, since every electron could sit in the lowest state."]]),
  read("Why the floor holds you up",
    "Atoms are mostly empty. Why do you not sink into the floor? The usual answer is that the electrons repel. But every atom also has a nucleus that pulls, and the two just about balance.",
    "Here is the better answer. Push two atoms together and their electrons share the same space. Those with equal spins need different states there, and the only free ones have more energy. Someone must supply that energy, and it is you.",
    "How much more energy? Let us look at electrons that are squeezed."),
  work("Squeeze an electron", ["Think of an electron shut in a box, as in the lesson on what waves tell us about size. In a box 1 nanometer long its lowest energy is 0.376 electronvolts (eV). An electronvolt is the energy one electron gains from 1 volt. Now make the box half as wide. In the sketch the curve in each box is the wave of the electron.",
    drawn({ shows: "Three boxes between upright walls. The first is 1 nanometer wide and holds one half wave, with 0.376 electronvolts. The second is half as wide and holds one half wave, half as long, with 1.50 electronvolts. The third is as narrow as the second and holds two half waves, with 6.0 electronvolts", parts: [
      ...box(0, 5, 1, "wide"), { text: "0.376 eV", at: [7.4, 0.35], tone: "blue", name: "wide" }, { span: [[0, 0], [5, 0]], away: -14, label: "1 nm", side: "below", name: "wide" },
      ...box(-3, 2.5, 1, "narrow"), { text: "1.50 eV", at: [7.4, -2.65], tone: "orange", name: "energy" }, { span: [[0, -3], [2.5, -3]], away: -14, label: "0.5 nm", side: "below", name: "narrow" },
      ...box(-6, 2.5, 2, "second"), { text: "6.0 eV", at: [7.4, -5.65], tone: "purple", name: "second" },
    ] })], [
    ["Half the wavelength", "In the lowest state just one half wave fits between the walls. The walls are half as far apart, so the wave is half as long.", point("wide", "narrow")],
    ["Twice the momentum", "p = h/λ. Divide by half as much, and you get twice as much.", "p = h/λ. What does half the wavelength do to the momentum?", point("narrow")],
    ["Four times the energy of motion", "The energy is p²/(2m), and 2² = 4."],
    ["4 × 0.376 = 1.50 eV", "This is what each electron must have at least in the smaller box.", point("narrow", "+energy")],
    ["A second one with the same spin: 4 × 1.50 = 6.0 eV", "The lowest state is taken. So it needs the next wave, with two half waves in the box. That is half the wavelength again, and four times the energy again.", point("+second")],
  ], "In general, squeeze electrons into a box half as wide and each must have half the wavelength, so twice the momentum and four times the energy of motion. And where many share the space, exclusion sends most of them to higher states still. This is what you feel when the floor pushes back."),
  read("Is it enough?",
    "In 1967 Freeman Dyson and Andrew Lenard proved that this is enough to keep matter from shrinking. That took a long proof, for a piece of matter holds countless electrons and nuclei, and all of them push and pull on all the others.",
    "Dyson also showed what would happen if the electrons and the nuclei were all bosons. Two pieces brought together would fall into one tighter clump, with a huge burst of energy. For then nothing sends the electrons to higher states, and the more of them there are, the tighter they can sit.",
    "Without the minus sign there would be no tables, and no one to sit at them."),
  read("Spins that line up",
    "Exclusion can do something that looks like a force between spins. Two electrons with equal spins are never found at the same place, since that would be the same state for both. And little is left of their amplitude when they are close, so they keep out of each other's way. In the sketch this is the orange curve. For opposite spins, the dotted line, there is no such gap.",
    { kind: "curves", x: [0, 6], y: [0, 1.35], names: ["distance between the two", "how often"], curves: [{ of: "1", tone: "blue", dash: true, name: "opposite" }, { of: "1 - 9 ((sin(x) - x cos(x)) / x^3)^2", from: 0.03, tone: "orange", name: "equal" }], also: [{ text: "opposite spins", at: [1.35, 1.12], tone: "blue", name: "opposite" }, { text: "equal spins", at: [2.9, 0.5], tone: "orange", name: "equal" }], rough: "Drawn without the electric push, which keeps all pairs a little farther apart.",
      alt: "How often two electrons are found at each distance from each other. With opposite spins it is the same at every distance, a level dotted line. With equal spins the curve starts at zero where the distance is zero, rises, and reaches the dotted line only farther out." },
    "That changes the electric energy, because the electric push and pull depend on how far apart the charges are. Often it comes out lower. So electrons may line up their spins only to save electric energy.",
    "It looks as if the spins turned each other. But the force at work is the electric one, and the minus sign decides where the electrons may be."),
  read("Helium with one electron raised",
    "Raise one electron of helium to the next level: with equal spins the atom has about 0.8 electronvolts (eV) less energy than with opposite spins. That is about a third of the energy of one photon of green light. The true magnetic force between the two spins is thousands of times weaker.",
    "Where does the saving come from? You would guess that the two push on each other less. Careful reckoning shows a longer road. An electron that sits between the nucleus and the other electron hides a part of the nucleus from it. Since they dodge each other, they hide less. The nucleus can pull them in closer, and that is what pays."),
  read("How one atom tells the next",
    "In iron this kind of saving lines up the electrons of whole regions, and that is what makes a magnet. How does one atom tell the next?",
    "In some metals, such as gadolinium, the spins that line up sit deep inside their atoms and never touch. There the free electrons carry the news. As they pass an atom, one direction of their spin costs less than the other, and they bring this preference along to the next atom."),
  read("Sometimes opposite spins win",
    "In a hydrogen molecule both electrons want to be between the two protons, since there both protons pull on them. They can both be there only if their spins are opposite. For then they are in different states, although they share the same cloud. That is a chemical bond, two electrons with opposite spins in one shared cloud.",
    "Add a third electron and it finds no room. It would need a third kind of spin, as in lithium, so it must go to a higher state.",
    "So helium atoms do not join up like this. Two of them bring four electrons. Two would find room in the shared cloud between the nuclei, but the other two would have to go higher, and that costs more than the first two save.",
    { kind: "levels", columns: ["2 hydrogen", "2 helium"], levels: [
      ...[0, 1].flatMap((column) => [{ energy: -1, name: "shared", column, holds: 2, ...(column && { label: "shared" }) }, { energy: 0, name: "alone", column, ...(column && { label: "alone" }) }, { energy: 1.25, name: "higher", column, holds: 2 * column, ...(column && { label: "higher" }) }]),
    ], alt: "Two columns, one for two hydrogen atoms and one for two helium atoms, each with three levels of energy: the shared cloud at the bottom, the state in an atom alone in the middle, and a higher state at the top, farther above the middle than the shared cloud lies below it. Two hydrogen atoms have both electrons in the shared cloud, with opposite spins. Two helium atoms have two electrons there and two in the higher state." },
    "In the sketch the middle line is the state in an atom alone. The higher state lies farther above it than the shared cloud lies below it."),
  read("The same rule in the nucleus",
    "It works in nuclei as well. Protons and neutrons are fermions, but a proton and a neutron are different, so they may share a state.",
    "One proton can hold on to two neutrons, if those two have opposite spins, and one neutron to two protons in the same way. These are the nuclei of hydrogen-3 and helium-3.",
    "The most stable little group is 2 protons and 2 neutrons, all in the lowest state: helium-4. That state has room for a proton up, a proton down, a neutron up and a neutron down, and then it is full. Add a fifth, of either kind, like the neutron at the top of the sketch, and it does not stay.",
    { kind: "levels", columns: ["protons", "neutrons"], levels: [{ energy: 0, name: "protons", column: 0, holds: 2 }, { energy: 0, name: "neutrons", column: 1, holds: 2 }, { energy: 1, name: "next", column: 0 }, { energy: 1, name: "fifth", column: 1, holds: 1 }], also: [{ text: "no room\nbelow", at: [7.7, 5.4], name: "fifth" }],
      alt: "Two columns, one for protons and one for neutrons. In the lowest state are two protons with opposite spins and two neutrons with opposite spins, and it is full. A fifth particle, here a neutron, would have to go to a higher state." }),
  ask("A proton and a neutron hold together, but only with their spins parallel, since the nuclear force is strongest that way. Two neutrons do not hold together at all. Why not?", 2, [["Neutrons have no charge, so nothing can hold them", "The nuclear force does not need charge. It holds the neutron to the proton."], ["Neutrons repel each other electrically", "They have no charge, so there is no electric push."], ["With parallel spins, both would be in the same state, and that is excluded", "Right. The two neutrons may only try it with opposite spins. That way the force is a bit too weak, and they just fail to stay together."]]),
  read("Why should it be so?",
    "Which family a particle belongs to depends on its spin. Spin comes in steps of one half. Whole numbers are bosons: 0 for a helium-4 nucleus, 1 for a photon. Halves are fermions: electrons, protons, neutrons, all with ½. No exception has ever been found.",
    "Pauli proved in 1940 that it must be so. The proof is hard, and it needs both quantum mechanics and relativity. Nobody has yet found a way to say in a few plain words why spin should decide whether to add or subtract. The rule is short and the reason is long, and many physicists find that unsatisfying.",
    "But you can get part of the way. The lesson “Spin one half” ties the sign of a swap to the turning of spins, and shows which gap is left."),
  read("One small print",
    "The argument with the double swap holds in our space of three dimensions. Swap two particles by leading each half around the other. Do it twice, and one has gone once around the other. Is that really the same as nothing?",
    "Think of the path as a loop of string around the other particle. In three dimensions you can lift the loop over the particle and pull it together until it is gone, as on the left. So going around is as good as staying at home, and s × s must be 1.",
    { kind: "pair", names: ["In space", "In a plane"], left: string(true), right: string(false), alt: "Two pictures to compare. In space, a loop lies around a particle. It is lifted higher and higher and gets smaller, until only a point is left above the particle. In a plane, the loop lies around the particle and has nowhere to go." },
    "In a layer so thin that things can only move in a plane, the loop cannot be lifted. It stays caught around the other particle. So two swaps need not be the same as nothing, and there are in-between cases, where the arrow turns by some other angle. They have been seen in experiments. They are groups of electrons acting together, not single particles."),
], [
  "Identical particles cannot be told apart, even in principle, so their amplitudes combine.",
  "Swapping twice changes nothing, so the sign is +1 (bosons) or −1 (fermions).",
  "With n bosons in a state, the next one is n + 1 times as likely to join. That gives lasers and Planck's law.",
  "In one state of light there are on average 1/(e^(h f/(k T)) − 1) photons.",
  "Two fermions are never in the same state. That gives shells, the table of elements and solid matter.",
  "Exclusion also acts through spin: in magnets, chemical bonds and nuclei.",
  "An even number of fermions makes a boson, an odd number a fermion.",
]);
