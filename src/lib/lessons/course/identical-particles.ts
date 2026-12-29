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

export const LESSON = lesson("identical-particles", "Identical particles", "What if you can't tell two things apart?", "Learn about bosons and fermions, and how they explain lasers, the glow of hot things, liquid helium, chemistry and why matter takes up space.", 106, [
  read("Truly the same",
    "Two new coins may look identical, but you could always scratch one of them and recognize it later. You can't do that to an electron. Every electron has the same mass, the same charge and the same amount of spin, and there's nowhere on it to put a scratch. If two of them traded places behind your back, nothing in the world would be different.",
    "How can we be so sure? Maybe every electron carries a tiny mark that we just haven't found. But the collisions in the last lesson rule that out. When two electrons with the same spin collide, neither one ever reaches a counter at 90°, because the two ways of getting there cancel. They can only cancel if nothing in the universe tells the two ways apart, so a secret mark would give itself away by making that counter click.",
    "Now remember the rule for amplitudes. If something can happen in two ways and nothing could ever tell you which one it was, you add the amplitudes first and square afterward. With identical particles, that situation comes up all the time. Say one of them ends up here and the other over there. It could be the first one here and the second one there, or the other way around, and there's no way to know.",
    "So the fact that particles are identical changes how often things happen. In this lesson we'll follow that one idea, and it will take us to lasers, the glow of a hot oven, all of chemistry, and the reason you don't sink into the floor."),
  read("Swap them twice",
    "In the last lesson we counted particles at 90° after a collision and got three different answers. Call the amplitude for one of the two ways f. If the particles are of different kinds, the chances add and the count is 2 |f|². For two helium nuclei the amplitudes add first, which gives 4 |f|². For two electrons with the same spin the amplitudes subtract, and the count is zero.",
    "Why should adding and subtracting be the only choices? An amplitude is an arrow, and you could imagine the second arrow joining the first at any angle at all. There's a short argument that rules out everything in between, and it starts with a swap.",
    "If we swap two identical particles, no measurement can notice. Every chance has to come out the same as before, so the arrow keeps its length, and the most a swap can do is turn it. Turning an arrow means multiplying it by a number that is itself an arrow of length 1. We don't know that number yet, so let's call it s. Whatever it is, it's always the same for one kind of particle."),
  work("What can the number be?", ["One swap turns the amplitude f into s f. To find out what s can be, we'll swap a second time. The first dial in the drawing tries it with a swap that turns the arrow by 70°.",
    drawn({ shows: "Three dials. On the first a swap turns the arrow f by 70 degrees into s f, and a second swap turns it by 70 degrees more, so that it does not point as before. On the second a swap turns the arrow by nothing. On the third a swap turns it by 180 degrees, halfway around, and a second swap brings it back to f", parts: [
      ...dial(0, 70, "try", ["f", "s f", "s s f"]), ...dial(3.6, 0, "none", ["", "", ""]), { text: "f, s f", at: [5.22, 0.72], tone: "blue", name: "none" }, ...dial(6.8, 180, "half", ["f", "s f", ""]),
      { text: "70°", at: [0, -1.4], name: "try" }, { text: "0°", at: [3.6, -1.4], name: "none" }, { text: "180°", at: [6.8, -1.4], name: "half" },
    ] })], [
    ["Two swaps: f becomes s × s × f", "Each swap multiplies by the same number s, so each one turns the arrow by the same angle.", point("try", "+twice")],
    ["s × s = 1", "The second swap puts both particles back where they started, so the arrow has to be back where it started too. With a turn of 70° it isn't, so 70° is ruled out.", "After two swaps every particle is back in its place. What must s × s be?", point("try", "twice")],
    ["(s − 1)(s + 1) = 0", "To solve for s, we move the 1 to the left side, which gives s × s − 1 = 0, and then factor it."],
    ["s = +1 or s = −1", "A product is zero only if one of its factors is zero, so there are just two solutions."],
    ["In arrows: a turn of 0° or of 180°", "You can see the same thing on the dials. Two equal turns have to bring the arrow back to where it was, so together they make either nothing or a full 360°, and one swap is half of that.", point("+none", "+half")],
  ], "So a swap either leaves the arrow alone or flips it around completely. Nothing in between is possible."),
  work("From the swap to the count", ["Now let's connect this with adding and subtracting. Go back to the counter at 90°, and let f be the arrow for one of the two ways, where the first particle lands in the counter and the second flies off in the opposite direction."], [
    ["The other way: s f", "Now the second particle lands in the counter and the first one flies off. It's the same picture with the two swapped, and a swap multiplies the arrow by s.", "In the other way, the two particles have traded places. What's its arrow?"],
    ["Together: f + s f", "The particles are identical, so both ways lead to exactly the same result, and we add the arrows before squaring."],
    ["s = +1: f + f = 2f, and the count is 4 |f|²", "This is what we saw with helium nuclei."],
    ["s = −1: f − f = 0, and the count is 0", "And this is what we saw with two electrons of the same spin."],
  ], "So when we say that the amplitudes subtract, we're really saying that a swap flips the arrow."),
  read("Bosons and fermions",
    "Both possibilities exist in nature, and every kind of particle sticks to one of them. Particles whose amplitudes add are called bosons, after Satyendra Nath Bose. Particles whose amplitudes subtract are called fermions, after Enrico Fermi. The choice belongs to the kind of particle, just like its charge, and nobody has ever found an electron that adds.",
    "Photons, the particles of light, are bosons. So are pions, which play a part in the force between protons and neutrons. Among the fermions are the particles that matter is built from, electrons and the quarks inside protons and neutrons. Neutrinos, which hardly touch anything, are fermions too.",
    "But what about something put together from smaller pieces, like a proton or a whole atom? If you swap two atoms, you swap all their parts at once, and each pair of fermions that trades places contributes one minus sign. So all you have to do is count the fermions inside."),
  work("Count the minus signs", ["Take two things of the same kind and swap them. Each fermion in one trades places with its partner in the other, and each arrow in the drawing is one of those trades.",
    drawn({ shows: "Three rows, each with two equal things side by side. In the first each is made of 2 fermions. Two arrows join the partners, and the sign is plus 1. In the second each is made of 3 fermions, there are three arrows, and the sign is minus 1. In the third each is a helium-4 nucleus of 2 protons and 2 neutrons, there are four arrows, and the sign is plus 1", parts: [
      ...partners(0, ["blue", "blue"], "+1", "two"), ...partners(-1.5, ["blue", "blue", "blue"], "−1", "three"), ...partners(-3.5, ["orange", "orange", "blue", "blue"], "+1", "four"),
    ] })], [
    ["2 fermions in each: (−1) × (−1) = +1", "Two pairs trade places, which gives two minus signs, and they cancel. That happens with any even number of fermions, so the whole thing is a boson.", point("two")],
    ["3 fermions in each: (−1) × (−1) × (−1) = −1", "With an odd number, one minus sign is always left over, and the whole thing is a fermion.", "And with three in each?", point("+three")],
    ["Proton and neutron: 3 quarks, a fermion", "Protons and neutrons are each made of three quarks. That makes them fermions, so from here on we can count each of them as one.", point("three")],
    ["Helium-4 nucleus: 2 + 2 = 4, a boson", "It has 2 protons, orange in the drawing, and 2 neutrons. So the plus sign we found for helium nuclei in the last lesson is really four minus signs multiplied together.", point("+four")],
  ], "This works as long as the collision is too gentle to disturb what's inside. A nucleus that has been stirred up is different from a calm one, and then you could tell the two apart."),
  read("The same in every way",
    "We have to be careful with the word “identical.” An electron's spin can point up or down. Suppose one electron comes in with spin up and the other with spin down, and the collision doesn't change the spins. Then you could look at the spin afterward and know which electron you've got, so the chances add, just as they would for two different kinds of particle.",
    "The amplitudes of two electrons subtract only if their spins are the same. So being the same kind of particle isn't enough. If anything at all about the particles at the end could tell you which is which, even in principle, the chances add."),
  number("Two beams of electrons are prepared so that 80 percent of the pairs that meet have equal spins, and the rest have opposite spins. If electrons were different particles, a counter at 90° would get 100 an hour. How many does it really get?", 20, "an hour", "Take the two groups separately. What do pairs with equal spins give at 90°?", "The pairs with equal spins would have given 80 an hour, but their amplitudes cancel at 90°, so they give nothing. The pairs with opposite spins can be told apart, so all 20 of theirs arrive. That means you can use this counter to measure how well the spins in two beams are lined up."),
  ask("Count protons, neutrons and electrons. Which of these whole atoms is a fermion?", 2, [["Hydrogen: 1 proton, 1 electron", "That's two fermions, so swapping two of these atoms gives two minus signs, and they cancel. Hydrogen is a boson."], ["Helium-4: 2 protons, 2 neutrons, 2 electrons", "Six is an even number, so all the minus signs cancel and the atom is a boson."], ["Helium-3: 2 protons, 1 neutron, 2 electrons", "Right. Five is odd, so one minus sign is left over. A chemist can hardly tell helium-3 from helium-4, but we'll see that the two liquids behave very differently when they get cold."]]),
  read("Bosons like company",
    "Let's start with the plus sign and see what it does. What's the chance that two bosons end up in the same state, such as flying off in the same direction with the same energy? By a state we mean everything there is to say about a particle: how it moves, where it's likely to be found and how its spin points.",
    "Call the amplitude for the first particle to go there a, and the amplitude for the second one b. We'll work out how often two different particles would end up together there, then how often two bosons would, and compare the two. The only difference will be in how we add."),
  work("Two in the same state", ["If we started with a single state, “both go there” would look like just one way for it to happen, and we'd count wrong. So we'll begin with two states, 1 and 2, that are nearly the same, and let them merge at the end. Because they're so close, a is the same for both of them, and so is b. The drawing shows the two ways to put one particle in each.",
    { kind: "pair", names: ["Straight", "Crossed"], left: pairing(false), right: pairing(true), alt: "Two pictures to compare. On the left the first particle goes to state 1 with the amplitude a, and the second to state 2 with the amplitude b. On the right the first goes to state 2 and the second to state 1, so that their arrows cross. The amplitudes are a and b again." }], [
    ["First to 1, second to 2: a b", "Both of these have to happen, so we multiply their amplitudes.", point("left")],
    ["First to 2, second to 1: a b", "This is the other way to fill the two states, and its amplitude is also a times b.", point("+right")],
    ["Different particles: 2 |a|² |b|²", "If you can tell the particles apart, the two ways end differently, so we square each one and add the chances.", point("left", "right")],
    ["Bosons: 2 a b, and squared that is 4 |a|² |b|²", "If they're bosons, both ways end the same, so we add the amplitudes first. Squaring the 2 is what gives us the 4.", "For bosons, both ways end the same. What do you add now?", point("left", "right")],
    ["4 ÷ 2 = 2 times as often", "As we bring the two states closer together this ratio stays 2, so it's still 2 when they merge into one."],
  ], "So two bosons end up together twice as often as two different particles would. If each one alone gets into some state once in 10 tries, two different particles are both there once in 100 tries, and two bosons twice in 100."),
  work("Three, and any number", ["What happens with three bosons? We'll use three states close together, with one particle going to each. If the third particle has the amplitude c, every way of doing this has the amplitude a b c.",
    drawn({ shows: "Three particles, blue, gold and green, go to three states, one to each. There are six ways to do so, and each has its own little picture", parts: 
      [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].flatMap((goes, i): Part[] => {
        const [x, y] = [3.1 * (i % 3), i < 3 ? 0 : -2.6], name = i ? "others" : "one";
        return goes.flatMap((to, k): Part[] => { const tone = (["blue", "gold", "green"] as const)[k]; return [{ line: [[x + 1.65, y - 0.75 * k], [x + 2.15, y - 0.75 * k]], weight: "thick", name }, { arrow: [[x + 0.15, y - 0.75 * k], [x + 1.55, y - 0.75 * to]], tone, name }, { dot: [x, y - 0.75 * k], tone, size: 1.5, name }]; });
      }),
    })], [
    ["3 × 2 × 1 = 6 ways to place them", "The first particle can take any of 3 states. That leaves 2 for the second and only 1 for the third. The drawing shows all six ways.", "How many ways are there to put three particles into three states, one in each?", point("one", "+others")],
    ["Different particles: 6 equal chances", "If you can tell the particles apart, these are six different results, so the chances add up to 6 |a b c|².", point("one", "others")],
    ["Bosons: 6 equal amplitudes, so 6² = 36", "For bosons they're all the same result. The six arrows add up to 6 a b c, and squaring that gives 36 |a b c|²."],
    ["36 ÷ 6 = 6 times as often", "Now we compare the two, as we did before."],
    ["With n particles: n × (n − 1) × … × 1 times as often", "The number of ways is always this product. For different particles the chance grows by that number, and for bosons by its square, so bosons come out ahead by the number itself. Mathematicians write it n!, and call it n factorial."],
  ]),
  number("Suppose three particles ignore each other completely, and the chance that all three end up in one particular state is 1 in 1,000. What would it be for three bosons with the same single amplitudes? Answer with the number of times in 1,000.", 6, "in 1,000", "How many ways are there to put three particles into three states, one in each?", "It's 3 × 2 × 1 = 6 times as likely. This bunching has really been seen. In the 1950s Robert Hanbury Brown and Richard Twiss found that photons from a lamp or a star tend to arrive close together. In 2007 the same was done with atoms, and helium-4 atoms came in bunches while helium-3 atoms, which are fermions, kept apart."),
  work("How likely is one more to join?", ["There's a more useful way to say this. Suppose some bosons are already in a state. How much more likely is another one to go there, just because the others are there?"], [
    ["Two together: 2 times. Three together: 6 times", "These are the two factors we just found."],
    ["6 = 2 × 3", "To get three together, you first need two together, and then the third has to join them. Those steps happen one after the other, so their factors multiply."],
    ["If 2 are already there, the third is 6 ÷ 2 = 3 times as likely to join", "That's compared with its chance of going there if the state were empty."],
    ["If n are there, the next one is n + 1 times as likely", "The factor for n + 1 particles is (n + 1) × n × … × 1. When we divide it by the factor for n particles, everything cancels except n + 1.", "Four together have the factor 4 × 3 × 2 × 1 = 24. How much more likely is the fourth, if three are there?"],
    ["The amplitude is larger by √(n + 1)", "The chance is the square of the amplitude, so the amplitude grows by the square root."],
  ], "It's tempting to think that the crowd pulls the new one in, but there's no force here at all. It comes entirely from the way the arrows add."),
  graph("One more, please", "See how the chance of one more joining depends on how many are already there.", "crowd", "The more bosons there are in a state, the more likely it is that another one goes there. Ordinary objects don't care how many others there are. Electrons do the opposite, because once one of them is in the state, there's no room for a second."),
  read("Light makes more light",
    "Photons are bosons, so let's see what this rule means for light. An atom with some extra energy can give it off as a photon. The photon could go into any of a huge number of states, each with its own direction and color. Pick one of those states, and call the amplitude for the photon to go there a, when the state is empty.",
    "If there are already n photons in that state, the new one is the next boson to join them. So the amplitude becomes √(n + 1) a, and the chance becomes (n + 1) |a|². With 3 photons there, for example, the atom is 4 times as likely to add another.",
    "Look at the two parts of n + 1. The 1 is there even in complete darkness, which means that an atom can give off light all by itself. The n is extra light, brought out by the photons that are already there. Einstein needed both of these in 1916 to make sense of heat and light, and he had to put them in separately. Here they come out of one rule."),
  work("Now run the film backwards", ["Atoms also absorb light, and we can get the chance of that from what we already know. In the drawing, the lower line is the atom without the extra energy, and the upper line is the atom with it.",
    { kind: "pair", names: ["Taking in", "Backwards"], left: atomAndLight(true), right: atomAndLight(false), alt: "Two pictures to compare. On the left an atom takes in a photon and goes from its lower to its upper level. Where there were n photons, n − 1 are left. On the right the same film runs backwards: the atom goes from the upper level to the lower one and gives out a photon. From n − 1 photons it becomes n." }], [
    ["Taking in: from n photons to n − 1", "The atom absorbs one of the n photons and moves up.", point("left")],
    ["The film backwards: from n − 1 photons to n", "Run in reverse, this is an atom giving off a photon into a state that already holds n − 1 of them.", point("+right")],
    ["Amplitude of that: √n a", "Our rule says to take the square root of one more than the number already there. With n − 1 there, that's √n.", "With n photons there it was √(n + 1) a. What is it with n − 1?", point("right")],
    ["Taking in has the same size, √n a", "An event and its reverse always have amplitudes of the same size. We'll see why in the next lesson.", point("left", "right")],
    ["So the chance of taking in light is n |a|²", "The chance is proportional to n, which makes sense. If you shine twice as much light on an atom, it absorbs twice as much."],
  ]),
  read("Three processes, one number",
    "When we balanced atoms and light in the lesson on rare events, we had three separate processes, each with its own rate. An atom could absorb light, it could give off light because other light was there, or it could give off light on its own.",
    "Now we know how the three are related. Their chances are in the ratio n to n to 1, and the single number |a|² sets the size of all of them. With 3 photons in the state, an atom in the lower level absorbs one with a chance of 3 |a|², and an atom in the upper level gives one off with a chance of (3 + 1) |a|²."),
  ask("What makes a laser work?", 0, [["Photons already there make atoms more likely to emit matching ones", "Right. If more atoms are in the upper level than in the lower one, each photon brings out more photons in the same state, and those bring out more still. That avalanche is the beam. It's the n + 1 rule with an enormous n."], ["Mirrors at both ends squeeze ordinary light together into a single thin line", "Mirrors do help, because they keep the photons in one state, but they can't make copies of them."], ["Red light is naturally stronger than light of other colors", "Lasers come in many colors. What counts is how many photons share one state."]]),
  read("A box full of light",
    "Quantum mechanics began with a puzzle about the glow of hot things, and we can now solve it using n + 1.",
    "Take a closed box at temperature T with atoms and light inside, and look at just one state of the light, with frequency f. Each photon in it carries the energy h f, where h is Planck's constant. We want to know n, the average number of photons in that state.",
    "Suppose the atoms have two levels, and the step between them is exactly h f. Then an atom goes up by absorbing one of our photons and comes back down by giving one off. If we leave the box alone, it settles down until just as many atoms go up each second as come down. It has to, because if more were going up, they'd use up the photons, and that would slow down the upward traffic until the two matched."),
  work("Planck's law in four lines", ["Say that N₁ atoms are in the lower level and N₂ are in the upper one. Each dot in the drawing is an atom. We'll set the traffic up equal to the traffic down and solve for n.",
    drawn({ shows: "Two levels, h f apart. On the lower one are N₁ atoms, on the upper one fewer, N₂. An arrow up is marked N₁ n, an arrow down is marked N₂ (n + 1), and both stand for the same number of atoms in each second", parts: [
      { line: [[0, 0], [6, 0]], weight: "thick" }, { line: [[0, 2.6], [6, 2.6]], weight: "thick" }, { span: [[-0.4, 0], [-0.4, 2.6]], label: "h f", side: "left" },
      ...[0, 1, 2, 3, 4, 5].map((i): Part => ({ dot: [0.6 + 0.96 * i, -0.3], tone: "blue", size: 1.6, name: "down" })), ...[0, 1].map((i): Part => ({ dot: [2.5 + i, 2.9], tone: "blue", size: 1.6, name: "up" })),
      { text: "N₁", at: [6.6, 0], name: "down" }, { text: "N₂", at: [6.6, 2.6], name: "up" },
      { arrow: [[2.2, 0], [2.2, 2.55]], tone: "orange", label: "N₁ n", side: "left", name: "traffic" }, { arrow: [[3.6, 2.6], [3.6, 0.05]], tone: "gold", label: "N₂ (n + 1)", side: "right", name: "traffic" },
    ] })], [
    ["N₁ n = N₂ (n + 1)", "The traffic is the number of atoms times the chance for each one. That chance is n |a|² going up and (n + 1) |a|² coming down. When we set the two equal, |a|² cancels.", "What's the traffic up, and what's the traffic down? Set them equal.", point("+traffic")],
    ["n/(n + 1) = N₂/N₁", "We divide both sides by N₁ and by n + 1, to get the photons on one side and the atoms on the other."],
    ["N₂/N₁ = e^(−h f/(k T))", "Boltzmann already told us how many atoms are up. At temperature T, a state that costs an extra energy E is rarer by the factor e^(−E/(k T)), where k is his constant. Here the extra energy is h f.", point("up", "down", "h f")],
    ["n = 1/(e^(h f/(k T)) − 1)", "Putting the third line into the second and solving for n gives us this. The next screen does the algebra slowly."],
  ], "So this is how many photons there are, on average, in one state of light."),
  work("Solve for n, slowly", ["The physics was all in the first three lines, and the rest is algebra. We know that n/(n + 1) is some number x, which here is e^(−h f/(k T)), and we want n by itself. With an easy number you could guess: if n/(n + 1) is ¾, then n is 3. Let's find a rule that works for any x."], [
    ["n = x (n + 1)", "We multiply both sides by n + 1 to get rid of the fraction."],
    ["n − x n = x", "The right side is x n + x. We subtract x n from both sides, so that everything with an n is on the left."],
    ["n (1 − x) = x", "Now we can factor out the n."],
    ["n = x/(1 − x)", "Dividing by 1 − x leaves n alone. You can try it with ¾: 0.75 ÷ 0.25 is 3, just as we guessed."],
    ["n = 1/(1/x − 1)", "Dividing the top and bottom by x doesn't change the value, and it gets x into just one place.", "The top is x and the bottom is 1 − x. What do they turn into if you divide both by x?"],
    ["1/x = e^(h f/(k T))", "Taking 1 over a power just changes the sign of the exponent. Put this in, and you have the formula for n."],
  ]),
  read("What the formula says",
    "Everything in this formula depends on one comparison: how much a photon costs, h f, against kT, which is roughly the energy that the jiggling of heat gives to a single atom at temperature T.",
    "If a photon costs exactly kT, for example, then n is 1/(2.718 − 1), or about 0.58. There's no such thing as 0.58 of a photon, of course, but this is an average. Much of the time the state is empty, sometimes it holds one photon, and now and then it holds two or more.",
    "Notice that the atoms have dropped out of the answer. We used them to find n, but any other kind of matter would have given the same result. That's why an iron oven and a clay oven at the same temperature glow with the same light."),
  number("For some microwave in a very cold box, e^(h f/(k T)) is 1.25. How many photons are in that state, on average?", 4, "photons", "Subtract 1, then divide 1 by what's left.", "1.25 − 1 is 0.25, and 1 ÷ 0.25 = 4. You can check it with the balance we started from: n/(n + 1) = 4/5 = 0.8, and 1/1.25 is also 0.8."),
  graph("How full is each state?", "Follow the number of photons in one state from low frequency to high, and then change the temperature.", "photoncount", "At low frequencies each state holds many photons, and there the old theory, which gave every wave the energy kT, is nearly right. Once a photon costs much more than kT, there are hardly any. The old theory missed that. It gave kT to every wave no matter how high its frequency, so even a warm box would have held an infinite amount of energy."),
  work("Going deeper: slow waves and fast waves", ["Let's put numbers on the two ends of that graph. The old theory says that every state has the energy kT. The true energy is n times h f, so we'll work it out for a cheap photon and for an expensive one."], [
    ["A photon costs 0.1 kT: n = 1/(1.105 − 1) = 9.5", "e^0.1 is 1.105. Photons this cheap are plentiful."],
    ["Their energy: 9.5 × 0.1 kT = 0.95 kT", "That's almost the kT of the old theory, and with even slower waves it gets closer still."],
    ["A photon costs 10 kT: n = 1/(22,026 − 1) = 0.000045", "Now the exponential is so big that subtracting 1 hardly matters. The state is almost always empty.", "e^10 is 22,026. About how many photons does the state hold?"],
    ["Their energy: 0.000045 × 10 kT = 0.00045 kT", "The old theory still says kT, so here it's wrong by a factor of more than 2,000."],
  ]),
  read("How many states are there?",
    "We know how many photons one state holds, but that isn't enough to tell us the color of a glowing oven. We also need to know how many states there are of each color.",
    "Light in a box with sides of length L makes standing waves, and a whole number of half waves has to fit along each side. So every wave is described by three whole numbers, m₁, m₂ and m₃. The one in the drawing has 2 half waves from left to right, 1 from front to back and 2 from bottom to top.",
    drawn({ shows: "A box in space. Along its lower front edge, m₁, two half waves fit. Along the edge that runs to the back, m₂, one half wave fits. Along the upright edge, m₃, two half waves fit", view: { turn: -25, lift: 22 }, points: { O: [0, 0, 0], A: [4, 0, 0], B: [4, 4, 0], C: [0, 4, 0], E: [0, 0, 4], F: [4, 0, 4], G: [4, 4, 4], H: [0, 4, 4] }, parts: [
      ...["O A B C", "E F G H"].map((line): Part => ({ line, closed: true, tone: "quiet", weight: "thin", name: "box" })), ...["O E", "A F", "B G", "C H"].map((line): Part => ({ line, tone: "quiet", weight: "thin", name: "box" })),
      { line: halfWaves(2, (t, h) => [t, 0, h]), tone: "orange", weight: "thick", name: "m₁" }, { line: halfWaves(1, (t, h) => [0, t, h]), tone: "gold", weight: "thick", name: "m₂" }, { line: halfWaves(2, (t, h) => [h, 0, t]), tone: "blue", weight: "thick", name: "m₃" },
      { text: "m₁ = 2", at: [2.2, 0, -0.75], tone: "orange", name: "m₁" }, { text: "m₂ = 1", at: [-0.9, 2.2, -0.6], tone: "gold", name: "m₂" }, { text: "m₃ = 2", at: [1.12, 0, 2.62], tone: "blue", name: "m₃" },
    ] }),
    "On a string held at both ends, m half waves give the frequency f = m c/(2 L), where c is the speed of the wave. A square drum has two directions, and in the lesson on modes we saw them combine like the sides of a right triangle. That gives √(m₁² + m₂²) in place of m. A box just adds one more direction, so the frequency is (c/(2 L)) √(m₁² + m₂² + m₃²), and c is now the speed of light."),
  work("Count the dots", ["How many of these waves have a frequency up to f? There's a nice trick for counting them. Turn each set of three numbers into a dot in space, m₁ steps to the right, m₂ steps back and m₃ steps up. Then every wave is one dot, and the dots are spread out evenly.",
    drawn({ shows: "Three directions at right angles: m₁ to the right, m₂ to the back, m₃ up. A dot lies 2 steps to the right, 1 step back and 2 steps up from the corner. All dots up to a certain distance from the corner fill one eighth of a ball", view: { turn: -25, lift: 22 }, points: { O: [0, 0, 0], F: [2, 0, 0], G: [2, 1, 0], P: [2, 1, 2] }, parts: [
      { line: [[0, 0, 0], ...eighth.rim], closed: true, fill: true, weight: "none", tone: "blue", name: "ball" }, { line: eighth.rim, tone: "blue", name: "ball" },
      ...[eighth.floor, eighth.right, eighth.back].map((line): Part => ({ line, tone: "blue", weight: "thin", name: "ball" })),
      { arrow: [[0, 0, 0], [5.2, 0, 0]], weight: "thin" }, { arrow: [[0, 0, 0], [0, 5.6, 0]], weight: "thin" }, { arrow: [[0, 0, 0], [0, 0, 5.1]], weight: "thin" }, { text: "m₁", at: [5.7, 0, 0] }, { text: "m₂", at: [0, 6.6, 0] }, { text: "m₃", at: [0, 0, 5.5] },
      ...[1, 2, 3, 4].flatMap((x) => [1, 2, 3, 4].flatMap((y) => [1, 2, 3, 4].flatMap((z): Part[] => (x * x + y * y + z * z < 4.3 ** 2 ? [{ dot: [x, y, z], tone: "quiet", size: 0.7, name: "dots" }] : [])))),
      { span: [[0, 0, 0], [4.3, 0, 0]], away: -14, tone: "blue", label: "2 L f/c", side: "below", name: "reach" }, { line: "O F G P", dash: true, tone: "gold", name: "steps" }, { line: "O P", tone: "orange", weight: "thick", name: "radius" }, { dot: "P", tone: "orange", size: 1.6, name: "radius" },
    ] })], [
    ["From the corner to a dot: √(m₁² + m₂² + m₃²)", "This is the Pythagorean theorem in three dimensions. The orange dot is the wave from the last drawing, and its distance from the corner is √(4 + 1 + 4) = 3.", point("radius", "steps")],
    ["At the frequency f it is 2 L f/c", "The same square root appears in the formula for the frequency, so we can solve for it. All the waves up to frequency f are the dots within this distance of the corner.", point("dots", "+reach")],
    ["That is one eighth of a ball", "The dots within a certain distance would fill a ball, but our three numbers are never negative. We only go right, back and up, and that leaves half of a half of a half.", point("reach", "+ball")],
    ["The number of dots is the volume", "Each dot has a cube of volume 1 to itself, so counting dots is the same as measuring volume. A few cubes get cut at the surface, but for green light in a 1 cm box the radius is about 40,000 steps, and those cuts don't matter.", point("dots", "ball")],
    ["⅛ × 4π R³/3 = (4π/3) (L f/c)³", "A whole ball of radius R has the volume 4π R³/3. With R = 2 L f/c, the 2 gets cubed to 8 and cancels the ⅛.", "Put R = 2 L f/c into R³. What happens to the ⅛?"],
    ["Double it: (8π/3) (L f/c)³", "Light has two polarizations. It can vibrate up and down or from side to side, for example, and each of those counts as a separate state."],
    ["In each cubic meter: (8π/3) f³/c³", "We divide by the volume of the box, L³, and the size of the box drops out."],
  ], "That's the number of states with frequencies up to f, and it's the same for a box of any size."),
  read("Why a strip?",
    "We wanted the light of one color, though, and not of every color up to f. So how many waves have exactly the frequency f? Most likely none, because the dots are separate, and hardly any of them will be at precisely that distance from the corner. It's like asking how many raindrops hit one exact point on the sidewalk.",
    "The sensible question is how many waves have frequencies in a narrow strip from f to f + Δf, where Δf (“delta f”) means a small step in frequency. In our picture, those dots lie in a thin layer around the ball, like the peel of an orange. The drawing shows one flat slice of it, with the dots in the strip marked in orange.",
    drawn({ shows: "One flat layer of evenly spread dots, with two quarter circles around the corner, one for the frequency f and one a little farther out for f + Δf. No dot lies on the inner circle, but several lie in the narrow strip between the two", parts: [
      { line: [...quarter(6.88), ...quarter(7.93).reverse()], closed: true, fill: true, weight: "none", tone: "orange", name: "strip" }, { line: quarter(6.88), tone: "blue", name: "f" }, { line: quarter(7.93), tone: "purple", name: "f + Δf" },
      { arrow: [[0, 0], [10, 0]], weight: "thin" }, { arrow: [[0, 0], [0, 9.6]], weight: "thin" }, { text: "f", at: [6.7, -0.75], tone: "blue", name: "f" }, { text: "f + Δf", at: [8.7, -0.75], tone: "purple", name: "f + Δf" },
      ...Array.from({ length: 81 }, (_, i): Part => { const [x, y] = [1 + (i % 9), 1 + Math.floor(i / 9)], r = Math.hypot(x, y), on = r > 6.88 && r < 7.93; return { dot: [x, y], tone: on ? "orange" : "quiet", size: on ? 1.2 : 0.7, name: on ? "strip" : "dots" }; }),
    ] })),
  work("A narrow strip of color", ["To count the dots in the peel, we take the count up to f + Δf and subtract the count up to f. Both counts depend on the cube of the frequency, so what we need to know is how much a cube grows when its side gets a little longer.",
    drawn({ shows: "A cube with the side f, and three plates on three of its faces, one on top, one on the right and one in front. Each plate is f long, f wide and Δf thick. They are drawn a little away from the cube", view: { turn: 30, lift: 24 }, parts: [
      ...brick([0, 3], [0, 3], [0, 3], "blue", "cube"), { text: "f", at: [1.5, -0.75, -0.4], tone: "blue", name: "cube" }, { text: "f", at: [3.85, 1.7, -0.4], tone: "blue", name: "cube" }, { text: "f", at: [-0.3, -0.75, 1.5], tone: "blue", name: "cube" },
      ...brick([0, 3], [0, 3], [3.45, 3.75], "orange", "plates"), ...brick([3.45, 3.75], [0, 3], [0, 3], "orange", "plates"), ...brick([0, 3], [-0.75, -0.45], [0, 3], "orange", "plates"),
      { text: "Δf", at: [-0.5, 0, 3.62], tone: "orange", name: "plates" },
    ] })], [
    ["Try it: 10.1³ − 10³ = 30.3", "Let's start with numbers, f = 10 and Δf = 0.1. The two cubes are 1,030.3 and 1,000.", point("cube")],
    ["3 f² Δf = 3 × 100 × 0.1 = 30", "This simple formula gets almost the same answer. The next line shows where it comes from."],
    ["(f + Δf)³ ≈ f³ + 3 f² Δf", "To make the cube bigger, you add a plate to three of its faces, each one f by f and Δf thick. That leaves small gaps along the edges and at the corner, which is the 0.3 we missed. The thinner the plates, the less those gaps matter.", "Where does the 3 come from?", point("cube", "+plates")],
    ["The strip holds 8π f² Δf/c³ states", "We multiply 3 f² Δf by the 8π/3 from before and divide by c³. The 3s cancel."],
  ], "At twice the frequency, a strip of the same width holds four times as many states."),
  read("Multiply three things",
    "Now we have everything we need. The energy of the light is the number of states, times the average number of photons in each, times the energy h f of one photon. Let u be the energy in each cubic meter for each unit of frequency.",
    "In a strip 1 unit wide, each cubic meter has 8π f²/c³ states. With exactly one photon in each, the energy would be 8π h f³/c³. But each state really holds n photons, and n is 1 divided by e^(h f/(k T)) − 1, so that goes on the bottom:",
    "u = (8π h f³/c³)/(e^(h f/(k T)) − 1)",
    "This is Planck's law, and it fits every measurement anyone has made. As the frequency goes up, the top grows, because there are more states and each photon carries more energy. The bottom grows too, and in the end it grows much faster, because such expensive photons are so rare. The light is brightest somewhere in between, and that decides the color of the glow. In the graph, the dashed line is the top by itself, and the orange curve is u.",
    { kind: "curves", x: [0, 10], y: [0, 1.75], names: ["frequency f", "energy u"], curves: [{ of: "x^3", to: 1.12, tone: "blue", dash: true, name: "top" }, { of: "x^3 / (exp(x) - 1)", from: 0.01, tone: "orange", name: "u" }], marks: [{ x: 2.821, on: 1, label: "brightest", name: "brightest" }],
      alt: "A graph of the energy u against the frequency f. The orange line u rises from the corner to one highest place, marked brightest, and then falls off slowly toward zero. The dashed line, the top of the formula alone, starts below it, soon crosses it and shoots up out of the picture." }),
  read("Two ways of saying one thing",
    "This isn't the first time we've found Planck's law. In an earlier lesson we got it by treating each wave of light as an oscillator, with energy that goes up in even steps of h f, like the rungs of a ladder. This time we started from particles and the rule for bosons, and we ended up in the same place.",
    "That's because a wave on rung n of its ladder and a state with n photons in it are two descriptions of the same thing. So we don't have to decide whether light is really waves or really particles. If you count correctly, you get the same answer either way.",
    drawn({ shows: "A ladder with four rungs, h f apart, called 0, 1, 2 and 3. The lowest stands half a step above the energy zero. Beside each rung are as many photons as its number says, from none beside rung 0 to three beside rung 3", points: { zero: [0, 0], low: [0, 0.8], next: [0, 2.4] }, parts: [
      { line: [[0, 0], [2.4, 0]], dash: true, tone: "quiet", name: "zero" }, ...[0, 1, 2, 3].flatMap((n): Part[] => [{ line: [[0, 1.6 * n + 0.8], [2.4, 1.6 * n + 0.8]], weight: "thick", tone: "blue", name: "rungs" }, { text: `rung ${n}`, at: [3.4, 1.6 * n + 0.8], tone: "blue", name: "rungs" }, ...Array.from({ length: n }, (_, k): Part => ({ wave: [[4.6 + 1.1 * k, 1.6 * n + 0.8], [5.5 + 1.1 * k, 1.6 * n + 0.8]], waves: 2, high: 0.12, tip: true, tone: "gold", name: "photons" }))]),
      { text: "no photon", at: [5.6, 0.8], tone: "gold", name: "photons" }, { span: "zero low", away: 12, label: "½ h f", side: "left" }, { span: "low next", away: 12, label: "h f", side: "left" }, { text: "energy 0", at: [3.55, 0] },
    ] }),
    "There's one detail in the drawing we haven't needed. The lowest rung isn't at zero but half a step above it, so a wave with no photons at all still has the energy ½ h f. That energy is there whether the box is hot or cold, so it doesn't affect the balance, and no counter ever clicks because of it."),
  read("A liquid without friction",
    "Atoms can be bosons too, and helium-4 shows what that leads to. Cool it below about 2.2 degrees above absolute zero and it becomes a very strange liquid. It runs through cracks too fine for any other liquid, and it seems to flow without friction. We call it a superfluid.",
    "Ordinarily, friction happens because atoms bump into the wall and get knocked into some other state of motion. But suppose a crowd of n bosons is sharing one state. After a bump, an atom is n + 1 times as likely to go back to the crowd as it would be if the state were empty, and even in a tiny drop, n is more than a million billion.",
    drawn({ shows: "Three states as short lines, one below the other. The middle one holds a crowd of blue atoms, and the others are empty. An orange atom that has bumped into the wall can go three ways: a thick arrow, marked n + 1, leads back to the crowd, and thin arrows, marked 1, lead to the empty states", parts: [
      ...[1.5, 0, -1.5].map((y): Part => ({ line: [[2.6, y], [6.2, y]], weight: "thick" })), ...Array.from({ length: 9 }, (_, i): Part => ({ dot: [2.85 + 0.39 * i, 0.24], tone: "blue", size: 1.4, name: "crowd" })),
      { arrow: [[0.35, 0], [2.4, 0]], tone: "orange", weight: "thick", name: "back" }, { arrow: [[0.3, 0.2], [2.4, 1.45]], tone: "orange", weight: "thin", name: "away" }, { arrow: [[0.3, -0.2], [2.4, -1.45]], tone: "orange", weight: "thin", name: "away" }, { dot: [0, 0], tone: "orange", size: 1.7 },
      { text: "n + 1", at: [1.45, 0.34], tone: "orange", name: "back" }, { text: "1", at: [1.15, 1.05], tone: "orange", name: "away" }, { text: "1", at: [1.15, -1.05], tone: "orange", name: "away" }, { text: "n atoms", at: [4.4, 0.72], tone: "blue", name: "crowd" },
    ] }),
    "The atom could still leave, along one of the thin arrows in the drawing. But going back to the crowd is so much more likely that single bumps hardly count, and the whole liquid flows as one."),
  read("What this picture leaves out",
    "This is only a rough outline. The atoms in a liquid push hard on each other, which makes the full theory difficult, and we'll soon see that without that push helium wouldn't be a superfluid at all. Even close to absolute zero, fewer than one atom in ten is actually in the shared state, and yet the whole liquid flows without friction.",
    "A thin gas is a cleaner example, because its atoms are far apart and hardly affect each other. In 1995 physicists cooled a cloud of rubidium atoms to less than a millionth of a degree above absolute zero, and a large share of them dropped into one single state. Einstein had predicted it 70 years earlier.",
    "What about helium-3, with its odd number of fermions? It can't form a crowd like that, so it stays an ordinary liquid down to between one and three thousandths of a degree above absolute zero, depending on the pressure. There its atoms finally pair up, and since two odd numbers add up to an even one, each pair acts as a boson."),
  ask("At 1 degree above absolute zero, helium-4 flows without friction and helium-3 doesn't, even though a chemist can hardly tell them apart. What makes the difference?", 0, [["Helium-3 atoms are fermions, so they can't all crowd into one state", "Right. Two electrons, two protons and one neutron make five, which is odd. Helium-3 can only flow like that after its atoms pair up, and that takes a far lower temperature."], ["Helium-3 is lighter, and light atoms are harder to bring into one state", "It's the other way around. At the same temperature lighter atoms have longer waves, which would make it easier for them to share a state."], ["The atoms of helium-3 pull on each other in a different way", "The pull between two atoms comes from their charges, and those are the same in both kinds of helium."]]),
  read("Going deeper: why a slow flow has no friction",
    "The crowd is only half of the explanation. Lev Landau found the other half in 1941, by asking what friction actually has to do. To slow a flow down, something has to get stirred up in the liquid, such as a ripple or a loose atom, and the flow has to supply its energy and its momentum. So the question is whether the flow can afford it.",
    "It's easier to picture this the other way around, with the liquid at rest and a stone moving through it. The physics is the same, because if you floated along with a flowing liquid, you'd see the wall move past you. Say the stone has mass M and speed V, and it stirs up something with energy ε (epsilon) and momentum p, straight ahead.",
    "Energy and momentum are both conserved, so the stone has to lose exactly ε and exactly p. Can it lose just those two amounts at the same time? The drawing shows the momentum part: whatever the stone loses, the ripple carries away.",
    drawn({ shows: "Before: a stone with an arrow marked M V, its momentum. After: the arrow of the stone is shorter, M V − p, and a ripple beside it carries the short arrow p. The two arrows together are as long as the one before", parts: [
      { text: "before", at: [-1.6, 2] }, { dot: [0, 2], tone: "quiet", size: 3.4, name: "stone" }, { arrow: [[0.6, 2], [5.6, 2]], tone: "blue", weight: "thick", label: "M V", side: "above", name: "before" },
      { text: "after", at: [-1.6, 0] }, { dot: [0, 0], tone: "quiet", size: 3.4, name: "stone" }, { arrow: [[0.6, 0], [4.4, 0]], tone: "blue", weight: "thick", label: "M V − p", side: "above", name: "after" }, { arrow: [[4.4, 0], [5.6, 0]], tone: "orange", weight: "thick", label: "p", side: "above", name: "ripple" },
      { wave: [[4.4, -0.55], [6, -0.55]], waves: 3, high: 0.16, tone: "orange", name: "ripple" }, { line: [[5.6, 2.35], [5.6, 0.2]], dash: true, tone: "quiet" },
    ] })),
  work("Going deeper: what the stone can pay", ["Let the stone give up the momentum p, and we'll work out how much energy it loses when it does."], [
    ["Momentum: from M V to M V − p", "The ripple carries off p, so the stone has that much less."],
    ["Energy: from (M V)²/(2M) to (M V − p)²/(2M)", "Kinetic energy is the momentum squared divided by twice the mass."],
    ["(M V − p)² = (M V)² − 2 M V p + p²", "We multiply out the square so that we can compare the two energies."],
    ["The loss is V p − p²/(2M)", "When we subtract the new energy from the old one, the (M V)² terms cancel, and 2 M V p divided by 2M is V p.", "Subtract the new energy from the old. What is left?"],
    ["For a heavy stone: V p", "The other term is tiny, because the stone's huge mass M is on the bottom and p is only the momentum of an atom or a ripple."],
    ["V p = ε, and so V = ε/p", "The energy the stone loses has to pay for ε. Dividing by p gives the speed the stone needs."],
  ], "So if something costs a lot of energy but carries little momentum, only a fast stone can make it. A slower stone that gives up p doesn't lose enough energy to pay for it. If the thing goes off at an angle, the stone has to be faster still, because then only part of p is along its path."),
  read("Going deeper: the cheapest thing to stir up",
    "Now we look at everything that could be stirred up in the liquid and find the one with the smallest ε/p. Below that speed the stone can't stir up anything, so it feels no friction.",
    "Let's first imagine bosons that don't push on each other. The only thing you can do to them is knock out a single atom, with energy ε = p²/(2m), where m is the mass of the atom. Then ε/p is p/(2m), and you can make that as small as you like by nudging the atom gently enough.",
    "So there's always something the stone can afford, and even the slowest stone loses speed. The crowd by itself doesn't prevent friction."),
  read("Going deeper: a nudge becomes a sound",
    "Real helium atoms do push on each other. If you nudge one gently, its neighbors move along with it, and what you get is a sound wave.",
    "Sound comes in lumps just as light does, each with energy h f and momentum h/λ. When we divide them the h cancels, and ε/p is f λ, which is the speed of the wave. For sound in cold helium that's 238 meters per second, so a stone moving slower than that can't make any.",
    "The graph shows why this changes everything. For a single atom, the blue curve, half the momentum costs only a quarter of the energy, so gentle nudges are cheap. For sound, the orange line, half the momentum costs half the energy. The ratio stays the same no matter how gentle you are, so nothing you can do to the liquid is cheap.",
    { kind: "curves", x: [0, 1.6], y: [0, 1.15], names: ["momentum", "energy"], curves: [{ of: "x^2", to: 1.07, tone: "blue", name: "atom" }, { of: "x", to: 1.13, tone: "orange", name: "sound" }], marks: [{ x: 0.5, on: 0, drop: ["½ p", "¼ ε"], name: "half" }, { x: 0.5, on: 1, drop: ["", "½ ε"], name: "half" }, { x: 1, on: 1, drop: ["p", "ε"], name: "whole" }], also: [{ text: "atom", at: [0.82, 0.41], tone: "blue", name: "atom" }, { text: "sound", at: [0.58, 0.87], tone: "orange", name: "sound" }],
      alt: "A graph of energy against momentum with two lines that start in the corner and meet at the momentum p and the energy ε. The orange line for sound is straight: at ½ p it has ½ ε. The blue curve for a single atom starts flat: at ½ p it has only ¼ ε." }),
  read("Going deeper: the smallest of all",
    "Is there anything else in the liquid to stir up? You can find out by bouncing neutrons off very cold helium, because they give their energy and momentum to whatever is there. Slow single atoms never turn up. Sound does, and so does one more kind of lump with a shorter wavelength, called a roton.",
    "A roton has an energy of 1.19 × 10⁻²² joules and a momentum of 2.02 × 10⁻²⁴ kilogram meters per second. Divide them and you get 59 meters per second, which is lower than for sound and is the smallest ratio there is. A flow slower than that has nothing it can stir up.",
    { kind: "curves", x: [0, 2.65], y: [0, 2.5], names: ["momentum p", "energy ε"], curves: [{ of: "2.38 x - 0.18384 x^2 + 0.33978 x^3 - 0.99889 x^4 + 0.32597 x^5", to: 2.42, tone: "blue", name: "helium" }, { of: "2.38 x", to: 1.02, tone: "gold", dash: true, name: "sound" }, { of: "0.58911 x", tone: "orange", dash: true, name: "smallest" }], marks: [{ x: 2.02, label: "roton", name: "roton" }], also: [{ text: "238 m/s", at: [0.5, 2.05], tone: "gold", name: "sound" }, { text: "59 m/s", at: [1.45, 0.45], tone: "orange", name: "smallest" }],
      alt: "Energy against momentum for what can be stirred up in very cold helium. From the corner the curve rises along a straight line with the steepness 238 meters a second, which is sound. It bends over, comes down to a dip, the roton, and rises again. The line from the corner to the dip is the least steep of all, 59 meters a second." },
    "In the graph, ε/p is the steepness of a line from the corner to a point on the curve, and the line to the bottom of the dip is very nearly the flattest one you can draw.",
    "People have tested this by pulling tiny charged bubbles through very cold helium under pressure, and the bubbles begin to lose energy at just the speed this rule predicts. In a pipe friction starts much sooner, because the flow can also make tiny whirlpools."),
  ask("Think of a liquid of bosons that don't push on each other at all, so cold that all its atoms share one state. You pull a stone through it slowly. What happens?", 1, [["The stone glides without friction, since the crowd holds on to its atoms", "That's a natural guess after what we said about the crowd. But look at what it costs to knock out one atom, ε = p²/(2m). For a small p that's so little that even a slow stone can pay for it."], ["The stone slows down, since it can always knock out single atoms", "Right. Here ε/p can be as small as you like, so no stone is too slow. It takes the push between the atoms to turn gentle nudges into sound, which a slow stone can't make."], ["Nothing at first, but heat slowly builds up friction", "The energy comes from the stone itself, so it would slow down even at absolute zero."]]),
  work("Fermions keep apart", ["That's what the plus sign can do. Now let's try the minus sign. Two electrons with the same spin go to two states, 1 and 2. There are two ways again, but this time we subtract one from the other. Let's use some numbers: the amplitudes are written next to the arrows in the drawing.",
    drawn({ shows: "Two electrons on the left, the first above and the second below, and two states on the right, 1 above and 2 below. Four arrows lead across. The first goes to state 1 with 0.5 and to state 2 with 0.3. The second goes to state 1 with 0.2 and to state 2 with 0.4", parts: [
      { line: [[5.2, 2.4], [6.4, 2.4]], weight: "thick", name: "states" }, { line: [[5.2, 0], [6.4, 0]], weight: "thick", name: "states" }, { text: "1", at: [6.8, 2.4], name: "states" }, { text: "2", at: [6.8, 0], name: "states" },
      { arrow: [[0.3, 2.4], [5, 2.4]], tone: "blue", name: "straight" }, { arrow: [[0.3, 0], [5, 0]], tone: "blue", name: "straight" }, { arrow: [[0.3, 2.3], [5, 0.15]], tone: "gold", name: "crossed" }, { arrow: [[0.3, 0.1], [5, 2.25]], tone: "gold", name: "crossed" },
      { text: "0.5", at: [2.6, 2.75], tone: "blue", name: "straight" }, { text: "0.4", at: [2.6, -0.35], tone: "blue", name: "straight" }, { text: "0.3", at: [2, 1.98], tone: "gold", name: "crossed" }, { text: "0.2", at: [2, 0.42], tone: "gold", name: "crossed" },
      { dot: [0, 2.4], size: 1.8, label: "first", side: "left" }, { dot: [0, 0], size: 1.8, label: "second", side: "left" },
    ] })], [
    ["First to 1, second to 2: 0.5 × 0.4 = 0.20", "Both of these have to happen, so we multiply their amplitudes.", point("straight")],
    ["First to 2, second to 1: 0.3 × 0.2 = 0.06", "We do the same for the way with the places switched.", point("crossed")],
    ["0.20 − 0.06 = 0.14", "The two states are different, so the two amplitudes are different, and something is left when we subtract.", point("straight", "crossed")],
    ["Let the two states merge: a b − a b = 0", "When the two states are the same, the first electron has the same amplitude a for both, and the second has the same b. Now the two ways cancel exactly.", "The closer the two states are, the more alike the two amplitudes. What's left when the states are the same?", point("states")],
  ], "So two electrons can never be in the same state. This is the exclusion principle, found by Wolfgang Pauli in 1925. There's no force keeping them apart, only amplitudes that cancel. And it doesn't switch on suddenly, because even when two states are just nearly the same, very little is left."),
  read("The first shell",
    "All of chemistry is built on this. In hydrogen, one electron sits in the lowest state, a cloud around the nucleus. Helium has a second electron, and it can join the first one in the same cloud if its spin is opposite, because that makes its state different. Now the first shell is full, which is why helium almost never reacts with anything.",
    "Lithium has a third electron, and it's in trouble. It would need a third direction of spin, and there isn't one. So it has to go into a higher state, much farther out. The nucleus has 3 plus charges, but from out there the two inner electrons hide most of that, so the third electron is held loosely and lithium gives it away easily.",
    { kind: "levels", columns: ["hydrogen", "helium", "lithium"], levels: [{ energy: 0, name: "hydrogen", column: 0, holds: 1 }, { energy: 0, name: "helium", column: 1, holds: 2 }, { energy: 0, name: "lithium", column: 2, holds: 2 }, { energy: 1, name: "third", column: 2, holds: 1 }], rough: "Only the order is drawn. In reality, each nucleus holds its electrons with a different strength.",
      alt: "Three columns. Hydrogen has one electron in the lowest state. Helium has two there, one with spin up and one with spin down, and the state is full. Lithium has two in the lowest state and the third electron in a higher one." },
    "Each short line in the drawing is a state, with higher lines for more energy, and the arrows are the spins of the electrons in it."),
  read("Why the table repeats",
    "Let's keep adding electrons. The next shell has four clouds of nearly the same energy. One is round, and the other three have two lobes each, one for each direction in space. Every cloud has room for two electrons with opposite spins, so this shell holds 4 × 2 = 8. With the 2 below, it's full at 10 electrons. That's neon, and neon is as unreactive as helium.",
    drawn({ shows: "The clouds of a sodium atom in three rows, with the electrons in them as arrows for their spins. Below, the first shell: one round cloud with two electrons. In the middle, the second shell: a round cloud and three clouds with two lobes, each in a direction of its own, and two electrons in every one, eight in all. Above, the third shell: a round cloud with a single electron", rough: "The clouds are drawn side by side. In the atom they all lie around the same nucleus.", parts: [
      ...cloud([0, 0], 0.42, null, 2, "first"), { text: "2", at: [7.6, -0.1], tone: "blue", name: "first" },
      ...cloud([0, 2.1], 0.62, null, 2, "second"), ...cloud([2, 2.1], 0.62, 0, 2, "second"), ...cloud([4, 2.1], 0.62, 90, 2, "second"), ...cloud([6, 2.1], 0.62, 40, 2, "second"), { text: "8", at: [7.6, 2], tone: "gold", name: "second" },
      ...cloud([0, 4.4], 0.8, null, 1, "third"), { text: "1", at: [7.6, 4.4], tone: "orange", name: "third" },
    ] }),
    "Sodium comes next, with 11. Its last electron has to start a new shell, all alone and loosely held, so sodium behaves a lot like lithium. The drawing shows a sodium atom, and if you cover its top row, you've got neon. Every time a shell fills up the same story starts over, and that's why the periodic table repeats."),
  ask("What would atoms be like if electrons were bosons?", 1, [["Exactly the same as now, since the charges wouldn't change", "The charges wouldn't change, but think about where all the electrons would go."], ["Small and all much alike, with hardly any chemistry", "Right. All the electrons would crowd into the lowest state, so there would be no shells and no loose outer electrons."], ["They would fly apart, with nothing to hold the electrons in", "They'd hold together even more tightly, since every electron could sit in the lowest state."]]),
  read("Why the floor holds you up",
    "Atoms are mostly empty space, so why don't you sink into the floor? People usually say it's because the electrons repel each other. But every atom also has a nucleus that attracts electrons, and the two effects just about balance. So electric repulsion can't be the whole answer.",
    "Think about what happens when two atoms are pushed together. Their electrons have to share the same space, and the ones with equal spins need different states there. The only free states have more energy, and somebody has to supply it. When you stand on the floor, that somebody is you.",
    "How much energy does it take? We can get a good idea by squeezing an electron in a box."),
  work("Squeeze an electron", ["In a box 1 nanometer long, the lowest energy an electron can have is 0.376 electronvolts (eV), where 1 eV is the energy an electron gains from 1 volt. Now let's make the box half as wide. The curve in each box is the electron's wave.",
    drawn({ shows: "Three boxes between upright walls. The first is 1 nanometer wide and holds one half wave, with 0.376 electronvolts. The second is half as wide and holds one half wave, half as long, with 1.50 electronvolts. The third is as narrow as the second and holds two half waves, with 6.0 electronvolts", parts: [
      ...box(0, 5, 1, "wide"), { text: "0.376 eV", at: [7.4, 0.35], tone: "blue", name: "wide" }, { span: [[0, 0], [5, 0]], away: -14, label: "1 nm", side: "below", name: "wide" },
      ...box(-3, 2.5, 1, "narrow"), { text: "1.50 eV", at: [7.4, -2.65], tone: "orange", name: "energy" }, { span: [[0, -3], [2.5, -3]], away: -14, label: "0.5 nm", side: "below", name: "narrow" },
      ...box(-6, 2.5, 2, "second"), { text: "6.0 eV", at: [7.4, -5.65], tone: "purple", name: "second" },
    ] })], [
    ["Half the wavelength", "In the lowest state, exactly one half wave fits between the walls. When the walls are half as far apart, the wave has to be half as long.", point("wide", "narrow")],
    ["Twice the momentum", "The momentum is p = h/λ, so halving the wavelength doubles it.", "p = h/λ. What does half the wavelength do to the momentum?", point("narrow")],
    ["Four times the kinetic energy", "This energy is p²/(2m), and doubling p makes p² four times as large."],
    ["4 × 0.376 = 1.50 eV", "This is the least energy any electron can have in the smaller box.", point("narrow", "+energy")],
    ["A second one with the same spin: 4 × 1.50 = 6.0 eV", "The lowest state is taken, so this electron needs the next one, with two half waves in the box. That cuts the wavelength in half again, and the energy goes up by another factor of four.", point("+second")],
  ], "So squeezing electrons costs energy in two ways. Each one needs a shorter wave, and when many of them share the space, exclusion sends most of them into higher states still. That's what you feel when the floor pushes back."),
  read("Is it enough?",
    "A chunk of matter contains an enormous number of electrons and nuclei, all pushing and pulling on each other. Is exclusion really enough to keep the whole thing from collapsing? In 1967 Freeman Dyson and Andrew Lenard proved that it is, though the proof turned out to be long and hard.",
    "Dyson also worked out what would happen if electrons and nuclei were all bosons. The electrons wouldn't be forced into higher states, and the more matter you put together, the more tightly it would pack. Bring two pieces near each other, and they'd collapse into one denser clump with a huge burst of energy.",
    "So it really is the minus sign that keeps your floor solid."),
  read("Spins that line up",
    "Exclusion can also do something that looks a lot like a force between spins. Two electrons with equal spins are never found at the same place, because that would be the same state for both. Even when they're just close together their amplitudes nearly cancel, so they tend to stay out of each other's way. The orange curve shows that gap. Electrons with opposite spins, on the dashed line, don't have one.",
    { kind: "curves", x: [0, 6], y: [0, 1.35], names: ["distance between the two", "how often"], curves: [{ of: "1", tone: "blue", dash: true, name: "opposite" }, { of: "1 - 9 ((sin(x) - x cos(x)) / x^3)^2", from: 0.03, tone: "orange", name: "equal" }], also: [{ text: "opposite spins", at: [1.35, 1.12], tone: "blue", name: "opposite" }, { text: "equal spins", at: [2.9, 0.5], tone: "orange", name: "equal" }], rough: "Drawn without the electric push, which keeps all pairs a little farther apart.",
      alt: "How often two electrons are found at each distance from each other. With opposite spins it is the same at every distance, a horizontal dashed line. With equal spins the curve starts at zero where the distance is zero, rises, and reaches the dashed line only farther out." },
    "Since the electric energy depends on how far apart the charges are, it also depends on whether the spins are equal. Often it's lower when they are, so the electrons line up their spins just to save electric energy.",
    "From the outside it looks as if the spins were turning each other. But the force doing the work is the ordinary electric one, and the minus sign decides where the electrons can be."),
  read("Helium with one electron raised",
    "Helium shows how big this effect is. Raise one of its electrons to the next level, and the atom has about 0.8 eV less energy when the two spins are equal than when they're opposite. That's about a third of the energy of a photon of green light. Electrons are also tiny magnets, but the magnetic force between the two spins is thousands of times too weak to explain it.",
    "So where does the saving come from? You'd guess that the electrons repel each other less because they stay farther apart, but careful calculations show that it's more roundabout. When one electron gets between the nucleus and the other one, it hides part of the nucleus's charge. Electrons with equal spins avoid each other, so they do less of that hiding. The nucleus can then pull them in closer, and that's what lowers the energy."),
  read("How one atom tells the next",
    "In iron, this kind of saving lines up the electrons across whole regions of the metal, and that's what makes a magnet. But for that to happen, each atom somehow has to know which way its neighbors' spins are pointing.",
    "In some metals, such as gadolinium, the spins that line up are buried deep inside their atoms and never touch each other. There, the electrons that move freely through the metal carry the message. When one passes an atom, its energy is lower with its spin one way than the other, and it brings that preference along to the next atom."),
  read("Sometimes opposite spins win",
    "In a hydrogen molecule it goes the other way. Both electrons do best between the two protons, where both protons pull on them. Two electrons can share that one cloud only if their spins are opposite, so that their states are different. That's a chemical bond: two electrons with opposite spins sharing a cloud.",
    "A third electron wouldn't fit. Just as in lithium, there's no third direction of spin for it, so it would have to go into a higher state. That's why helium atoms don't join up this way. Two of them bring four electrons. Two would fit into the shared cloud and save energy, but the other two would have to go higher, and that costs more than the first two save.",
    { kind: "levels", columns: ["2 hydrogen", "2 helium"], levels: [
      ...[0, 1].flatMap((column) => [{ energy: -1, name: "shared", column, holds: 2, ...(column && { label: "shared" }) }, { energy: 0, name: "alone", column, ...(column && { label: "alone" }) }, { energy: 1.25, name: "higher", column, holds: 2 * column, ...(column && { label: "higher" }) }]),
    ], alt: "Two columns, one for two hydrogen atoms and one for two helium atoms, each with three levels of energy: the shared cloud at the bottom, the state in an atom alone in the middle, and a higher state at the top, farther above the middle than the shared cloud lies below it. Two hydrogen atoms have both electrons in the shared cloud, with opposite spins. Two helium atoms have two electrons there and two in the higher state." },
    "In the drawing, the middle line is the state in an atom by itself. You can see that the higher state is farther above it than the shared one is below it."),
  read("The same rule in the nucleus",
    "Exclusion works inside the nucleus too. Protons and neutrons are both fermions, but a proton and a neutron are different particles, so they're allowed to share a state. A proton can hold on to two neutrons as long as those two have opposite spins, which makes hydrogen-3. In the same way, a neutron can hold on to two protons, and that's helium-3.",
    "The most stable small group is helium-4, with 2 protons and 2 neutrons all in the lowest state. That state has room for a proton with spin up, one with spin down, a neutron with spin up and one with spin down, and then it's full. If you add a fifth particle of either kind, like the neutron at the top of the drawing, it doesn't stay.",
    { kind: "levels", columns: ["protons", "neutrons"], levels: [{ energy: 0, name: "protons", column: 0, holds: 2 }, { energy: 0, name: "neutrons", column: 1, holds: 2 }, { energy: 1, name: "next", column: 0 }, { energy: 1, name: "fifth", column: 1, holds: 1 }], also: [{ text: "no room\nbelow", at: [7.7, 5.4], name: "fifth" }],
      alt: "Two columns, one for protons and one for neutrons. In the lowest state are two protons with opposite spins and two neutrons with opposite spins, and it is full. A fifth particle, here a neutron, would have to go to a higher state." }),
  ask("A proton and a neutron hold together, but only with their spins parallel, since the nuclear force is strongest that way. Two neutrons do not hold together at all. Why not?", 2, [["Neutrons have no charge, so nothing can hold them", "The nuclear force doesn't need charge. It holds the neutron to the proton, after all."], ["Neutrons repel each other electrically at such short distances", "They have no charge, so there's no electric push between them."], ["With parallel spins, they'd both be in the same state", "Right. Exclusion doesn't allow that, so two neutrons can only try it with opposite spins. The force is weaker that way, and it just barely fails to hold them together."]]),
  read("Why should it be so?",
    "What decides which family a particle belongs to? It turns out to be its spin. Spin comes in steps of one half. Particles whose spin is a whole number are bosons, such as the photon with spin 1 or the helium-4 nucleus with spin 0. If there's a half left over, as with electrons, protons and neutrons, which all have spin ½, the particle is a fermion. Nobody has ever found an exception.",
    "In 1940 Pauli proved that it has to be this way. His proof needs quantum mechanics and relativity together, and it's hard going even for physicists. If you ask one of them for the short version, and want to know what spin has to do with adding or subtracting, you probably won't get an answer that satisfies either of you.",
    "We can get part of the way, though. The lesson “Spin one half” connects the sign of a swap with what happens when you turn a spin, and it shows which gap is left."),
  read("The fine print",
    "One step in our argument deserves a second look. We said that swapping twice is the same as doing nothing. But suppose you swap two particles by leading each one halfway around the other. If you do that twice, one of them has gone all the way around the other. Is that really the same as staying put?",
    "Think of its path as a loop of string lying around the other particle. In three dimensions you can lift the loop over the particle and shrink it down to nothing, as on the left. So a trip all the way around can be turned smoothly into no trip at all, and s × s has to be 1.",
    { kind: "pair", names: ["In space", "In a plane"], left: string(true), right: string(false), alt: "Two pictures to compare. In space, a loop lies around a particle. It is lifted higher and higher and gets smaller, until only a point is left above the particle. In a plane, the loop lies around the particle and has nowhere to go." },
    "Now imagine a layer so thin that things can only move in a flat plane. There the loop can't be lifted, and it stays caught around the particle. Two swaps don't have to be the same as nothing, so the arrow is allowed to turn by some angle in between. This has been seen in experiments, though not with single particles. It happens when large groups of electrons in a thin layer act together."),
], [
  "Identical particles can't be told apart even in principle, so we combine their amplitudes before squaring.",
  "Swapping twice changes nothing, so a swap multiplies the amplitude by +1 (bosons) or −1 (fermions).",
  "If n bosons are already in a state, the next one is n + 1 times as likely to join them. That gives us lasers and Planck's law.",
  "One state of light holds 1/(e^(h f/(k T)) − 1) photons on average.",
  "Two fermions are never in the same state. That gives us electron shells, the periodic table and solid matter.",
  "Exclusion also makes the energy depend on spin, which matters in magnets, chemical bonds and nuclei.",
  "Something made of an even number of fermions is a boson, and with an odd number it's a fermion.",
]);
