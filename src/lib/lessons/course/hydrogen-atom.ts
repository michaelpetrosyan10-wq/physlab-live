import type { Of, Part, Tone } from "../sketch";
import { ask, graph, lesson, number, point, read, work } from "../write";

type Place = [x: number, y: number];
const RAD = Math.PI / 180;
/** `shows` tells all there is to see, so the list of parts is left out of the description. */
const said = (sketch: Of<"free">): Of<"free"> => ({ ...sketch, alt: `${sketch.shows}.` });
/** Two sketches to compare, described by what each of them shows. */
const compare = (names: [string, string], left: Of<"free">, right: Of<"free">, stacked = false): Of<"pair"> => ({ kind: "pair", names, left, right, ...(stacked && { stacked }), alt: `Two pictures to compare. ${names[0]}: ${left.shows}. ${names[1]}: ${right.shows}.` });
/** So far from a place, so many degrees away from straight up. */
const out = (r: number, degrees: number, [x, y]: Place = [0, 0]): Place => [x + r * Math.sin(degrees * RAD), y + r * Math.cos(degrees * RAD)];
/** A place, so far from another and turned by so many degrees against the clock from the right. */
const around = (r: number, degrees: number, at: Place = [0, 0]): Place => out(r, 90 - degrees, at);
/** The amplitude for each direction as the length of an arm from the center. Plus is orange, minus is blue. */
const arms = (of: (cos: number, sin: number) => number, name: string, at: Place = [0, 0], [plus, minus]: [Tone, Tone] = ["orange", "blue"]): Part[] => {
  const long = (d: number) => of(Math.cos(d * RAD), Math.abs(Math.sin(d * RAD)));
  const turns = Array.from({ length: 180 }, (_, i) => 2 * i + 1);
  // It begins where the arm is shortest, so that no lobe is cut in two.
  const first = turns.reduce((best, d) => (Math.abs(long(d)) < Math.abs(long(best)) - 1e-9 ? d : best));
  const runs: { up: boolean; line: Place[] }[] = [];
  for (const d of turns.map((turn) => turn + first)) {
    if (runs.at(-1)?.up !== long(d) > 0) runs.push({ up: long(d) > 0, line: [at] });
    runs.at(-1)!.line.push(out(Math.abs(long(d)), d, at));
  }
  return runs.map(({ up, line }) => ({ line, closed: true, fill: true, tone: up ? plus : minus, name }));
};
/** The line around the upper half of the 2p cloud on which r e^(−r/2) cos θ has the value c, in units of 0.053 nm. */
const cloudLine = (c: number): Place[] => {
  // In every direction the value rises up to r = 2 and falls from there on, so it is met twice.
  const far = (degrees: number, [a, b]: [number, number]): Place => {
    let [low, high] = [a, b];
    for (let i = 0; i < 40; i++) {
      const r = (low + high) / 2;
      if (r * Math.exp(-r / 2) * Math.cos(degrees * RAD) < c) low = r;
      else high = r;
    }
    return out(low, degrees);
  };
  const widest = Math.acos((c * Math.E) / 2) / RAD;
  const turns = Array.from({ length: 25 }, (_, i) => widest * Math.sin((i / 24 - 0.5) * Math.PI));
  return [...turns.map((d) => far(d, [20, 2])), ...turns.reverse().map((d) => far(d, [0, 2]))];
};
/** A 2p cloud along x (0), y (1) or z (2), seen a little from the side and from above. */
const dumbbell = (along: 0 | 1 | 2, label: string, right: number): Part[] => {
  const seen = (p: number[]): Place => [right + 0.82 * p[0] + 0.57 * p[1], -0.29 * p[0] + 0.41 * p[1] + 0.87 * p[2]];
  const axis = (far: number): Place => seen([0, 1, 2].map((i) => (i === along ? far : 0)));
  const lobe = (sign: 1 | -1): Part => {
    const places = cloudLine(0.6).flatMap(([s, a]) => Array.from({ length: 40 }, (_, i): Place => {
      const [u, v] = around(s, i * 9);
      return seen(along === 0 ? [sign * a, u, v] : along === 1 ? [u, sign * a, v] : [u, v, sign * a]);
    })).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    // The outline: from left to right below, and back above.
    const edge = (list: Place[]) => list.reduce<Place[]>((line, p) => {
      while (line.length > 1) {
        const [a, b] = line.slice(-2);
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        line.pop();
      }
      return [...line, p];
    }, []).slice(0, -1);
    return { line: [...edge(places), ...edge(places.reverse())], closed: true, fill: true, tone: sign > 0 ? "orange" : "blue", name: label };
  };
  // What is farther away comes first.
  const near = along === 1 ? -1 : 1;
  const thin = { tone: "quiet", weight: "thin", name: label } as const;
  return [
    { line: [axis(-5), axis(5)], ...thin }, lobe(near === 1 ? -1 : 1), { line: [axis(0), axis(1.2 * near)], ...thin }, { dot: [right, 0], name: label }, lobe(near),
    { line: [axis(3.5 * near), axis(5 * near)], ...thin }, { text: label, at: axis(along === 1 ? 6.2 : 5.8), name: label },
  ];
};
/** Eight places around an axis that points at you, and the amplitude at each of them: it turns m times in one round. */
const round = (m: number): Of<"free"> => said({ kind: "free", shows: `An axis that points at you, and a ring of eight places around it with an arrow at each. ${m ? "As you walk around, the arrow turns with you, once in one round" : "All eight arrows point the same way"}`, parts: [
  { circle: [0, 0], r: 1.7, dash: true, tone: "quiet" }, { dot: [0, 0], sign: "out", name: "axis" },
  ...Array.from({ length: 8 }, (_, i): Part => ({ arrow: [around(1.7, 45 * i), around(0.95, 45 * i * m, around(1.7, 45 * i))], tone: "orange", name: "arrows" })),
] });
/** A wave with so many turns to 2π. Around its crest: two neighbors, equally far away, and how much lower their average is. */
const crest = (k: number): Of<"free"> => {
  const s = 0.75, low = Math.cos(k * s);
  return said({ kind: "free", shows: `A crest of a wave and two neighbors, equally far to the left and to the right. Their average lies ${(1 - low).toFixed(2)} below the crest, where 1 is the height of the crest`, parts: [
    { curve: `cos(${k} x)`, from: -Math.PI, to: Math.PI, tone: "blue", name: "wave" }, { line: [[-Math.PI, 0], [Math.PI, 0]], tone: "quiet", weight: "thin" },
    { line: [[-s, low], [s, low]], dash: true, tone: "quiet", name: "neighbors" }, { line: [[0, low], [0, 1]], tone: "purple", weight: "thick", name: "lower" },
    { dot: [-s, low], tone: "gold", size: 1.3, name: "neighbors" }, { dot: [s, low], tone: "gold", size: 1.3, name: "neighbors" }, { dot: [0, 1], tone: "orange", size: 1.5, name: "crest" },
  ] });
};
/** The slope of a hollow (1) or a hill (−1), as arrows below the curve. They point to where the curve is higher. */
const bowl = (up: 1 | -1): Of<"free"> => said({ kind: "free", shows: up > 0 ? "A hollow of the wave. Below it, arrows for the slope. They point away from the middle on both sides, and they get longer on the way out" : "A hill of the wave. Below it, arrows for the slope. They point to the middle from both sides", parts: [
  { curve: up > 0 ? "0.4 x^2" : "1.6 - 0.4 x^2", from: -2, to: 2, tone: "blue", name: "wave" }, { dot: [0, up > 0 ? 0 : 1.6], tone: "blue", name: "wave" },
  ...[-1.55, -0.65, 0.65, 1.55].map((x): Part => ({ arrow: [[x - 0.26 * x * up, -0.75], [x + 0.26 * x * up, -0.75]], tone: "orange", name: "slope" })),
] });
/** A shape with a point in one lobe and the opposite point, straight through the center. */
const across = (of: (cos: number, sin: number) => number, shows: string, [here, there]: [string, string]): Of<"free"> => said({ kind: "free", shows, parts: [
  { line: [[0, -1.15], [0, 1.15]], tone: "quiet", weight: "thin" }, ...arms(of, "shape"),
  { line: [out(0.62, 20), out(0.62, 200)], dash: true, name: "through" }, { dot: out(0.62, 20), name: "through" }, { dot: out(0.62, 200), name: "through" }, { dot: [0, 0], tone: "quiet" },
  { text: here, at: [-0.12, 0.72], name: "here" }, { text: there, at: [0.12, -0.72], name: "there" },
] });
/** The levels of hydrogen at their true heights, 0.42 for each eV, with the drops that end on 1, 2 and 3. */
const ladder = (): Of<"free"> => {
  const high = (n: number) => -5.71 / n ** 2;
  const drop = (x: number, from: number, to: number, tone: Tone, name: string): Part => ({ arrow: [[x, high(from)], [x, high(to)]], tone, weight: to === 1 ? "normal" : "thin", name });
  return said({ kind: "free", shows: "The levels 1 to 6 of hydrogen at their true heights. Level 1 lies far below all the others, and from level 3 on they crowd together below zero. On the left three long arrows drop to level 1: ultraviolet light. In the middle four arrows drop to level 2, from 3, 4, 5 and 6: light that you see. On the right two short ones drop to level 3: infrared", parts: [
    ...[1, 2, 3, 4, 5, 6].map((n): Part => ({ line: [[0, high(n)], [8, high(n)]], weight: n < 4 ? "normal" : "thin", name: "levels" })),
    { line: [[0, 0], [8, 0]], dash: true, tone: "quiet", name: "zero" },
    ...[1, 2, 3].map((n): Part => ({ text: `${n}`, at: [-0.4, high(n)], name: "levels" })), { text: "0", at: [-0.4, 0.12], tone: "quiet", name: "zero" },
    ...[2, 3, 4].map((n) => drop(0.2 + 0.55 * (n - 1), n, 1, "purple", "ultraviolet")), { text: "ultraviolet", at: [3.4, -3.4], tone: "purple", name: "ultraviolet" },
    ...[3, 4, 5, 6].map((n) => drop(1.4 + 0.6 * n, n, 2, "orange", "visible")), { text: "you see these", at: [4.7, -1.85], tone: "orange", name: "visible" },
    ...[4, 6].map((n) => drop(5.2 + 0.35 * n, n, 3, "gold", "infrared")), { text: "infrared", at: [7, -1.02], tone: "gold", name: "infrared" },
  ] });
};
/** The twelve edges of a cube from −1 to 1. */
const cubeEdges = [-1, 1].flatMap((u) => [-1, 1].flatMap((v): [number, number, number][][] => [[[-1, u, v], [1, u, v]], [[u, -1, v], [u, 1, v]], [[u, v, -1], [u, v, 1]]]));
/** Two hydrogens and an oxygen with this angle between the bonds. The electrons are pulled to the oxygen, and the two pulls are added. */
const molecule = (open: number): Of<"free"> => {
  const [one, two] = [180 - open / 2, 180 + open / 2].map((d) => out(2, d));
  const pull = (h: Place): Part => ({ arrow: [[h[0] * 0.76, h[1] * 0.76], [h[0] * 0.27, h[1] * 0.27]], tone: "blue", name: "pulls" });
  // The sum of two arrows of length 0.98, beginning above the oxygen.
  const sum = 2 * 0.98 * Math.cos((open / 2) * RAD);
  return said({ kind: "free", shows: open === 180 ? "The two hydrogens stand on opposite sides of the oxygen. The two arrows of the pull point against each other and cancel" : `Both hydrogens stand below the oxygen, ${open} degrees apart. The two arrows of the pull add up to one that points up, to the side of the oxygen. That end is a little negative, and the end with the hydrogens a little positive`, parts: [
    ...[one, two].map((h): Part => ({ line: [[0, 0], h], tone: "quiet", weight: "thin", name: "bonds" })), pull(one), pull(two),
    ...[one, two].map((h): Part => ({ circle: h, r: 0.36, fill: true, tone: "gold", label: "H", plain: true, side: "in", name: "hydrogens" })), { circle: [0, 0], r: 0.46, fill: true, tone: "purple", label: "O", plain: true, side: "in", name: "oxygen" },
    ...(sum > 0.01 ? [{ arrow: [[0, 0.56], [0, 0.56 + sum]], tone: "orange", name: "sum" }, { text: "−", at: [0.5, 1.2], name: "ends" }, { text: "+", at: [0, -1.25], name: "ends" }] as Part[] : [{ text: "nothing left", at: [0, 1.1], tone: "orange", name: "sum" } as Part]),
  ] });
};
/** The three 2p clouds as three rungs, with so many electrons on each. */
const places = (holds: [number, number, number]): Of<"free"> => ({ kind: "free", shows: `Three rungs for the 2p clouds with ${holds.join(", ")} electrons`, parts: holds.flatMap((n, i): Part[] => [
  { line: [[1.5 * i, 0], [1.5 * i + 1.1, 0]], weight: "thick", name: "clouds" }, { text: "xyz"[i], at: [1.5 * i + 0.55, -0.42], name: "clouds" },
  ...Array.from({ length: n }, (_, k): Part => ({ arrow: [[1.5 * i + (n > 1 ? 0.3 + 0.5 * k : 0.55), k ? 1.25 : 0.2], [1.5 * i + (n > 1 ? 0.3 + 0.5 * k : 0.55), k ? 0.2 : 1.25]], tone: k ? "orange" : "blue", name: "electrons" })),
]) });
/** A single electron around a nucleus of this charge: the stronger pull holds it closer. */
const held = (charge: 1 | 2): Of<"free"> => ({ kind: "free", shows: `A nucleus with charge ${charge} and a round cloud around it, ${charge === 1 ? "of the size 1" : "half as wide as the other one"}`, parts: [
  { circle: [0, 0], r: 2 / charge, fill: true, tone: "blue", name: "cloud" }, { line: [[0, 0], [2 / charge, 0]], name: "cloud, size" }, { text: charge === 1 ? "1" : "½", at: [1 / charge, 0.36], name: "cloud, size" },
  { dot: [0, 0], tone: "orange", size: 1.6, name: "nucleus" }, { text: `charge ${charge}`, at: [0, -2.45], tone: "orange", name: "nucleus" },
] });
/** One row of the table of elements, with a piece for each kind of state: where it begins, how many places it has, its letter and its color. */
const tableRow = (row: number, pieces: [from: number, count: number, letter: string, tone: Tone][], long: number): Part[] => [
  ...pieces.flatMap(([from, count, letter, tone]): Part[] => [
    { line: [[from, -2.3 * row], [from + count, -2.3 * row], [from + count, 2.3 - 2.3 * row], [from, 2.3 - 2.3 * row]], closed: true, fill: true, tone, weight: "thin", name: `row${row}` },
    ...(letter ? [{ text: letter, at: [from + count / 2, 1.25 - 2.3 * row], tone, plain: true, name: `row${row}` } as Part] : []),
  ]),
  { text: `${long}`, at: [34.4, 1.1 - 2.3 * row], name: `row${row}` },
];
const [S, F, D, P] = [[0, 2, "", "gold"], [2, 14, "", "purple"], [16, 10, "", "blue"], [26, 6, "", "orange"]] as [number, number, string, Tone][];
const lettered = ([from, count, , tone]: [number, number, string, Tone], letter: string): [number, number, string, Tone] => [from, count, letter, tone];

export const LESSON = lesson("hydrogen-atom", "Hydrogen and the table of elements", "Why does the periodic table have its shape?", "Solve the hydrogen atom step by step, learn what electron clouds look like, and see how the exclusion principle builds the table of elements.", 194, [
  read("Four colored lines",
    "Send an electric current through a tube of thin hydrogen gas and it glows pink. Look at that glow through a prism and you might expect a rainbow, but you get only a few sharp lines: a red one, a blue-green one and two violets. Everything in between is dark.",
    "That's a strong clue. Light comes in photons, and the color tells you how much energy each photon carries. If the atom could give off any amount of energy it liked, it would glow in every color, the way a hot wire does. Since we see only a few colors, a hydrogen atom must be able to give off only a few exact amounts.",
    "In 1885 a Swiss schoolteacher named Johann Balmer played with the numbers until he found a short formula that fit the colors. Nobody knew why it worked. Then in 1913 Niels Bohr got the same formula out of a clever guess about orbits. The atom, he said, can only have the energies −13.6 eV ÷ n², where n is 1, 2, 3 and so on, and each line in the light is a jump from one of these levels down to another. An electronvolt, eV, is the energy an electron gains from 1 volt, and the minus sign means the electron is bound to the atom.",
    { kind: "levels", levels: [{ energy: -3.4, label: "2: −3.4 eV", name: "2" }, { energy: -1.511, label: "3" }, { energy: -0.85, label: "4: −0.85 eV", name: "4" }], jumps: [{ from: 2, to: 0, light: "2.55 eV" }] },
    "Take the blue-green line. Level 4 is at −13.6 ÷ 16 = −0.85 eV and level 2 is at −13.6 ÷ 4 = −3.4 eV, so an electron that drops from 4 to 2 gives off a photon of 2.55 eV, and that's blue-green. It works beautifully. But why should an atom care about whole numbers? Bohr couldn't say."),
  read("An atom that can be solved",
    "The answer came in 1926, when Erwin Schrödinger put the pull of a proton into his wave equation. Out came the same energies, without any special rule about orbits. We're going to do that calculation ourselves.",
    "We can, because hydrogen is as simple as an atom gets, with one electron and one proton. It's an atom we can solve exactly, which means finding every state its electron can be in. For each state we want two things: its energy, and its wave, which tells us where the electron is likely to be.",
    "That turns out to be worth far more than one atom. Once we know the states of hydrogen, we can fill similar states with more and more electrons and build the other elements, all the way up to iron and gold. That's where the shape of the periodic table comes from."),
  read("Write it down",
    "First we strip the problem down. The proton is 1836 times heavier than the electron, so although each pulls on the other equally hard, the proton hardly moves, and we'll let it stand still. We'll also ignore spin for now, because the magnetic forces that come with it are tiny. What's left is one electron at a distance r from a point that attracts it.",
    { kind: "curves", x: [0, 4.6], y: [-2.35, 0.32], names: ["", "electric energy"], curves: [{ of: "-1/x", from: 0.43 }], marks: [{ x: 2, name: "r", drop: ["r", "−e²/r"] }, { x: 1, name: "half", drop: ["½ r", "−2e²/r"] }], also: [{ text: "distance", at: [3.8, 0.17] }] },
    "Its electric energy is −e²/r, where e² is short for the charge squared with the electric constant already built in. The energy is negative because we call it zero when the two are infinitely far apart. Anywhere closer, the electron has less than that, since you'd have to do work to pull it back out. And at half the distance, the energy is twice as far below zero, as the two dots on the curve show."),
  read("A state that keeps its shape",
    "We're looking for states with a definite energy E. In a state like that, the wave ψ (psi) never changes its shape. The only thing that changes is its phase: if you picture the amplitude at each place as a little arrow, all the arrows turn at the same rate, like the hands of a roomful of identical clocks.",
    "Turning doesn't change the length of an arrow, so |ψ|², the chance of finding the electron at a place, stays the same forever. That's why a hydrogen atom sitting in its lowest state looks exactly the same after a billion years.",
    "For such a state, Schrödinger's equation says",
    "−(ħ²/2m) ∇²ψ − (e²/r) ψ = E ψ",
    "This is the equation from the lesson “The wave function”. There we wrote V for the potential energy, and here that's the electric energy we just met, −e²/r."),
  work("What the equation says", [
    "It looks fierce, but it's only bookkeeping. At every place, the energy of motion plus the electric energy has to equal the total energy. Let's find those three pieces, starting with the easiest one on the right. Here m is the mass of the electron, and ħ is Planck's constant divided by 2π.",
    compare(["A long wave", "A short wave"], crest(1), crest(2), true),
  ], [
    ["E ψ is the total energy", "It's just the number E, the same everywhere, times the wave."],
    ["−(e²/r) ψ is the electric energy", "This one does depend on where you are, and close to the proton it gets very large and negative."],
    ["∇²ψ tells how sharply the wave is bent", "The symbol ∇², read “del squared”, compares ψ at a point with its average just around that point. At the top of a crest all the neighbors are lower, so ∇²ψ is negative. The purple piece shows how far below the crest their average lies.", point("left.crest", "left.neighbors", "left.lower")],
    ["−(ħ²/2m) ∇²ψ is the energy of motion", "A sharply bent wave has a short wavelength, and a short wavelength means a large momentum. So in a wave, motion shows up as bending, and you can see that the purple piece is much longer in the short wave. Since ∇²ψ is negative at a crest, we need the minus sign in front to get a positive energy.", "What does the bending of a wave have to do with motion? And why is there a minus sign in front?", point("right.wave", "right.crest", "right.neighbors", "right.lower")],
  ], "This won't work for just any wave and any E. We have to find pairs that belong together, a wave and the energy that goes with it."),
  read("Units made for this atom",
    "We don't want to drag ħ, m and e through every line, and we can get rid of them by measuring in units that suit the atom.",
    "In an earlier lesson we found that hydrogen has a natural size, ħ²/(m e²) = 0.053 nm, which is called the Bohr radius, and a natural energy, 13.6 eV. From now on, those are our units of distance and energy. So r = 2 means 0.106 nm, and E = −1 means −13.6 eV. The equation becomes",
    "−∇²ψ − (2/r) ψ = E ψ",
    "The 2 is there because at one unit of distance the electric energy is −27.2 eV, which is two units of energy. And in the first term, ħ²/2m has turned into plain 1."),
  work("Going deeper: Where ħ, m and e have gone", [
    "Let's put the new units into the old equation and watch the letters disappear. Write a for 0.053 nm, so that the real distance is r times a, where r is now a plain number.",
  ], [
    ["∇² brings a factor 1/a²", "A slope is a change divided by a distance, and ∇² takes the slope of a slope, so it divides by a distance twice."],
    ["ħ²/(2m a²) = 13.6 eV, one unit of energy", "This is now the number in front of the first term. You can check it: in the lesson on the wave function we had ħ²/2m = 0.0381 eV nm², and dividing that by 0.053 twice gives 13.6 eV."],
    ["e²/a = 27.2 eV, two units of energy", "In electronvolts and nanometers e² is 1.44, and 1.44 ÷ 0.053 = 27.2.", "How large is the electric energy at one unit of distance?"],
    ["At the distance r it is −2/r units", "The electric energy goes as 1/r, so twice as far away it's half as big."],
    ["−∇²ψ − (2/r) ψ = E ψ", "Every term is now counted in units of 13.6 eV, so we can leave the unit out."],
  ]),
  read("First, the round ones",
    "We'll start with states that look the same from every side. For those, ψ depends only on the distance r, so instead of three coordinates we have just one to worry about.",
    "Even then, the equation is awkward in terms of ψ. But there's a trick, which you may remember from round waves of light: work with u = r ψ instead, the distance times the wave.",
    "The number u has a nice meaning. A thin shell around the nucleus has the area 4π r², so a shell farther out has more room in it. Multiply that room by |ψ|², the chance per volume, and you get the chance of finding the electron somewhere in the shell: 4π r² × |ψ|², which is just 4π u². So where u is large, the electron is often found at that distance, counting all directions together.",
    "The better reason for using u is that its equation will turn out to be the equation of a wave along a single line, and we know how to handle those. To get there, we need to know what ∇²ψ is for a round wave."),
  read("The bend as a flow",
    "We worked this out once before, in the lesson “Waves in empty space”, but everything that follows depends on it, so let's do it again.",
    "The idea is to treat the slope of ψ as if it were something flowing. Then ∇²ψ tells you how much more flows out of a small region than into it.",
    compare(["In a hollow", "On a hill"], bowl(1), bowl(-1)),
    "This is the same ∇² as before. In a hollow of the wave, ψ rises in every direction, so the slope points outward on all sides. More flows out than in, and ∇²ψ is positive. On a hill the slope points inward from all sides, and ∇²ψ is negative.",
    "For a round wave, the natural region to choose is a thin round shell. Something flows in through its inner wall and something flows out through its outer wall, and we want the difference between the two, divided by the volume of the shell."),
  work("What ∇² does to a round wave", [
    "So we need to know how much flows through a wall at the distance r, and how that changes from the inner wall to the outer one. The drawing shows the shell cut through the middle, with blue arrows for the flow in and orange ones for the flow out.",
    said({ kind: "free", shows: "A thin round shell, cut through the middle. Eight blue arrows come in through its inner wall, at the distance r from the center, and eight longer orange arrows go out through its outer wall", points: { O: [0, 0], wall: around(1.7, 22.5) }, parts: [
      { line: [...Array.from({ length: 61 }, (_, i) => around(2.4, 6 * i)), ...Array.from({ length: 61 }, (_, i) => around(1.7, -6 * i))], closed: true, fill: true, tone: "gold", weight: "none", name: "shell" },
      { circle: "O", r: 2.4, tone: "gold", name: "shell, out" }, { circle: "O", r: 1.7, tone: "gold", name: "shell, in" },
      ...Array.from({ length: 8 }, (_, i): Part[] => [{ arrow: [around(1.45, 45 * i), around(1.95, 45 * i)], tone: "blue", name: "in" }, { arrow: [around(2.12, 45 * i), around(2.92, 45 * i)], tone: "orange", name: "out" }]).flat(),
      { line: "O wall", tone: "ink", weight: "thin", label: "r" }, { dot: "O" },
    ] }),
    "Along the way we'll need the slope of the slope of u. That's a mouthful, so let's call it the curvature of u, as we did in the lesson on the wave function. It's positive where a curve bends like a bowl and negative where it bends like a hill.",
  ], [
    ["Outward through a sphere of radius r goes 4π r² × (slope of ψ)", "The slope is what flows through each bit of the sphere, and the whole sphere has the area 4π r².", point("r", "in")],
    ["slope of ψ = (slope of u)/r − u/r²", "We want everything in terms of u, and ψ is u times 1/r. For a product, you let one factor change at a time and add the results, and the slope of 1/r is −1/r²."],
    ["r² × (slope of ψ) = r × (slope of u) − u", "The flow has r² in it, so we multiply by r². We'll put the 4π back at the end."],
    ["For each small step outward this grows by r × (curvature of u)", "This is the difference between the two walls. By the product rule, r × (slope of u) changes by the slope of u plus r × (curvature of u). The −u changes by minus the slope of u, so the two slopes cancel.", "The slope of u will show up twice, once with a plus and once with a minus. What happens to it?", point("in", "out")],
    ["∇²ψ = (1/r) × (curvature of u)", "Now we put the 4π back and divide by the volume of the shell, which is 4π r² for each bit of thickness. The 4π cancels, and r divided by r² leaves 1/r.", point("shell")],
    ["A test: ψ = r² gives 6", "We can check this one directly, because r² = x² + y² + z² and each of the three squares has a curvature of 2, which makes 6. With our rule, u is r³, its slope is 3r² and its curvature is 6r. Divide by r and you get 6 again."],
  ]),
  work("The equation along a line", [
    "Now we can go back to the atom. We have ∇²ψ in terms of u, and since u = r ψ, we can write u/r wherever ψ stands.",
  ], [
    ["−∇²ψ − (2/r) ψ = E ψ", "This is the equation in our new units."],
    ["−(1/r) × (curvature of u) − (2/r) × (u/r) = E × (u/r)", "We've replaced ∇²ψ by what we just found, and ψ by u/r."],
    ["−(curvature of u) − (2/r) u = E u", "Every term had one extra factor of 1/r, so multiplying the whole equation by r removes it."],
    ["curvature of u = −(E + 2/r) u", "We keep the curvature alone on the left, because then the equation tells us how the curve has to bend."],
  ], "The three-dimensional atom has become a wave along a single line, just like the electron in a trap."),
  read("A rule for drawing",
    "This little equation is really a set of instructions for drawing a curve. The key is the quantity E + 2/r. It's the total energy minus the electric energy, so it's the energy of motion the electron would have at the distance r.",
    { kind: "curves", x: [0, 12], y: [-1.45, 0.25], names: ["", "energy"], curves: [{ of: "-2/x", from: 1.38, label: "−2/r", tone: "blue" }], levels: [{ y: -0.25, label: "E", tone: "orange", from: 0, to: 12 }], ticks: { x: [[2, "2"], [8, "8"]] }, also: [
      { line: [[8, -0.25], [8, -1.45]], dash: true, tone: "quiet" }, { dot: [8, -0.25], size: 1.3 }, { arrow: [[2, -1], [2, -0.25]], tone: "purple", label: "¾", name: "motion" }, { text: "r", at: [11.8, 0.1] },
      { text: "u swings", at: [5.6, -1.05] }, { text: "u bends away", at: [10.2, -1.05] }] },
    "In the drawing E is −¼, the orange line. At r = 2 the energy of motion is −¼ + 1 = ¾, the purple arrow. At r = 8 it's down to −¼ + ¼ = 0, and beyond that it's negative.",
    "Where it's positive, the curve always bends back toward zero. If u is above the axis its curvature is negative, so the slope keeps getting smaller until the curve levels off, turns down and heads back. Below the axis the same thing happens upside down. So in this region the wave swings back and forth.",
    "Where it's negative, far from the nucleus, the curve bends away from zero. If u is above the axis, its slope keeps growing, and even a curve that was coming down can turn around and shoot off upward. A ball with that energy could never get out there at all. A wave can reach that far, but it only stays with the atom if it dies away."),
  read("Where the curve begins",
    "To draw the curve we need to know where it starts. Since u = r ψ, and ψ has no reason to be infinite at the center, u has to be zero at r = 0.",
    "We also need to know how steeply it starts, but there we're free to choose. If you make u twice as tall everywhere, both sides of the equation double and it's still satisfied, so the starting slope only sets the overall height.",
    "That's everything we need. Choose an energy, start at the nucleus, and the equation tells you where to go next, one small step at a time."),
  work("Draw the first steps by hand", [
    "Let's do three steps ourselves, each 0.1 long, with E = −1. We start at height 0 with a slope of 1. The dashed line shows where the curve would go if nothing bent it.",
    { kind: "curves", x: [0, 0.35], y: [0, 0.35], names: ["r", "u"], curves: [{ of: "x", name: "slope 1", tone: "quiet", dash: true }], ticks: { x: [[0.1, "0.1"], [0.2, "0.2"], [0.3, "0.3"]] }, also: [
      { text: "slope 1", at: [0.262, 0.312], tone: "quiet", name: "slope 1" },
      { line: [[0, 0], [0.1, 0.1]], tone: "orange", weight: "thick", name: "first" }, { line: [[0.1, 0.1], [0.2, 0.18]], tone: "orange", weight: "thick", name: "second" }, { line: [[0.2, 0.18], [0.3, 0.241]], tone: "orange", weight: "thick", name: "third" },
      { dot: [0, 0], size: 1.3, name: "start" }, { dot: [0.1, 0.1], label: "0.1", side: "above", size: 1.3, name: "first" }, { dot: [0.2, 0.18], label: "0.18", side: "below", size: 1.3, name: "second" }, { dot: [0.3, 0.241], label: "0.241", side: "below", size: 1.3, name: "third" }] },
  ], [
    ["At r = 0 the curvature is −2", "This one needs care, because 2/r is infinite there and u is zero. But close to the center u is nearly equal to r, since the slope is 1. So (2/r) × u is 2, and E × u is zero.", point("start", "slope 1")],
    ["At r = 0.1: height 0.1, slope 0.8", "The height grows by the slope times the step, 1 × 0.1. The slope changes by the curvature times the step, −2 × 0.1, so it drops from 1 to 0.8.", point("+first")],
    ["Curvature there: −(−1 + 20) × 0.1 = −1.9", "Now we can use the equation. At this place 2/r is 20 and u is 0.1.", point("first")],
    ["At r = 0.2: height 0.18, slope 0.61", "The height grows by 0.8 × 0.1, and the slope drops by 1.9 × 0.1.", "Try the next step yourself. What are the height and the slope?", point("+second")],
    ["At r = 0.3: height 0.241, slope 0.448", "The curvature at 0.2 is −(−1 + 10) × 0.18 = −1.62, so the slope drops by 0.162, while the height grows by 0.61 × 0.1.", point("+third")],
  ], "The curve keeps rising, but more and more slowly. A computer does exactly this, only with much smaller steps, and it can do it for any energy you give it. So is every energy allowed? Try it and see."),
  graph("Try an energy", "This is the curve the equation draws for the energy you choose. Look for energies where it settles down to zero on the right instead of running off.", "fitwave", "Almost every energy fails. The curve swings for a while and then runs off, up or down, which would mean the electron is almost certainly infinitely far away, and that isn't an atom. Only at −13.6 eV, at −3.4 eV and close to −1.5 eV does it die away. Look at the number in the readout when that happens: 1, 2 and 3. Those are Bohr's whole numbers."),
  ask("What is wrong with an energy of −10 eV for hydrogen?", 1, [["The equation has no solution at all for that energy", "It does have one, and you just drew it. The trouble is what that solution does far from the nucleus."], ["Its wave grows without limit far from the nucleus", "Right. A wave like that doesn't describe an electron that belongs to an atom. Only at special energies does the inner part, which swings, join smoothly onto an outer part that dies away."], ["The electron would fall into the proton", "This energy is higher than the lowest level, −13.6 eV, so falling in isn't the problem. There's just no wave that fits."]]),
  read("A recipe for the wave",
    "The computer can only try one energy after another. We'd like to find all the good ones at once, with pencil and paper, and see where the 1, 2, 3 come from.",
    "Here's the plan. Far from the nucleus the equation gets very simple, so we first find a curve that's right out there. Closer in it won't be right, so we multiply it by a second curve that corrects it. Then we ask the equation what that second curve has to be."),
  work("Far away from the nucleus", [
    "At a distance of 1000 units, 2/r is only 0.002. So far out we can simply ignore the pull. We're hoping to find a curve that dies away, like the blue one.",
    { kind: "curves", x: [0, 3.4], y: [0, 1.1], names: ["r", "u"], curves: [{ of: "exp(-x)", label: "e^(−αr)", tone: "blue", name: "dying" }, { of: "0.03 exp(x)", label: "a little e^(αr)", tone: "gold", name: "growing" }, { of: "exp(-x) + 0.03 exp(x)", label: "both", tone: "orange" }] },
  ], [
    ["curvature of u = −E u", "This is our equation with the 2/r left out."],
    ["α² = −E, so curvature of u = α² u", "A bound electron has a negative E, so −E is positive and has a square root. We'll call that root α (alpha)."],
    ["Slope of e^(−α r): −α times itself", "We need a curve that's proportional to its own curvature, and that's what exponentials are good at. The slope of e^(something × r) is that something times the curve itself.", point("dying")],
    ["Curvature of e^(−α r): α² times itself", "Taking the slope again brings in another −α, and −α times −α is α².", "What do you get if you take the slope once more?", point("dying")],
    ["So u = e^(−α r) fits", "This is the curve we hoped for. It dies away, and α tells us how fast.", point("dying")],
    ["But e^(α r) fits too", "It has the same curvature, because α times α is also α². But this one grows without limit, so if even a little of it is mixed in, it wins in the end. That's what the orange curve shows.", point("dying", "+growing", "+both")],
  ], "Far out, every solution is a mixture of these two. You can see why: a curve is fixed by its height and slope at one place, and with the right amounts of the two exponentials you can match any height and any slope. At almost every energy some of the growing one gets in, and that's what you saw running off. We need the energies where none of it does."),
  read("The part that repairs it",
    "Closer in, the decaying curve isn't exactly right, so we multiply it by another curve, g. We don't know g yet, so we write it as a sum of powers of r with unknown numbers in front:",
    "u = e^(−α r) × g, with g = a₁ r + a₂ r² + a₃ r³ + …",
    "We use powers because you can build almost any smooth curve out of them. The first term is a straight line, the r² term bends it, the r³ term changes the bending as you go, and so on. The equation will have to tell us how much of each we need, which means finding a₁, a₂, a₃ and the rest.",
    "There's no plain number at the front of the list, because u has to be zero at r = 0."),
  work("Put it into the equation", [
    "The equation is about the curvature of u, and u is now a product of two things that both change. So we use the product rule twice, once for the slope and once for the slope of the slope.",
  ], [
    ["slope of u = e^(−α r) × (slope of g − α g)", "When g changes we get the slope of g, and when e^(−α r) changes we get −α g. Both terms contain the exponential, so we pull it out in front."],
    ["curvature of u = e^(−α r) × (curvature of g − 2α × slope of g + α² g)", "Now we do the same thing to that result. The bracket changes by curvature of g − α × slope of g, and the exponential brings in −α times the bracket, which is −α × slope of g + α² g."],
    ["curvature of g − 2α × slope of g + α² g = −E g − (2/r) g", "The equation says this has to equal −(E + 2/r) u. Both sides contain e^(−α r), which is never zero, so we can divide it out."],
    ["α² g cancels against −E g", "We chose α² = −E, so they're the same thing. This is what the decaying curve was for: it has taken care of the energy.", "Compare the last term on the left with the first one on the right. What do you notice?"],
    ["curvature of g − 2α × (slope of g) + (2/r) g = 0", "We bring the pull over to the left, and this is what g has to satisfy."],
  ], "Remember one thing from this, because we'll use it again. The curvature of a product always has three parts: the first factor bends, the second factor bends, and then there's twice the slope of one times the slope of the other."),
  work("One power at a time", [
    "Now we put in the sum of powers. The slope of r^k is k r^(k−1), and its curvature is k (k − 1) r^(k−2), so for r³ they're 3r² and 6r. To see the pattern, let's use only the first three terms, g = a₁ r + a₂ r² + a₃ r³, and work out the three pieces of the equation.",
  ], [
    ["curvature of g = 2 a₂ + 6 a₃ r + …", "A straight line has no curvature, so a₁ drops out. The curvature of r² is 2, and that of r³ is 6r."],
    ["−2α × (slope of g) = −2α a₁ − 4α a₂ r − …", "The slopes are a₁, then 2 a₂ r, and so on, and each gets multiplied by −2α."],
    ["(2/r) g = 2 a₁ + 2 a₂ r + …", "Dividing by r lowers each power by one."],
    ["Each power must cancel by itself", "At r = 0 only the plain numbers survive, so they have to add up to zero on their own. Once they're gone, you can divide everything by r and make the same argument for the next power, and the next.", "These three lines have to add up to zero at every distance, near and far. How can a sum of different powers do that?"],
    ["Plain numbers: 2 a₂ − 2α a₁ + 2 a₁ = 0, so a₂ = a₁ × (α − 1)", "These are the first terms of the three lines. If you know a₁, you know a₂."],
    ["In front of r: 6 a₃ − 4α a₂ + 2 a₂ = 0, so a₃ = a₂ × (4α − 2)/6", "These are the second terms. If you know a₂, you know a₃."],
  ], "So each number gives us the next one."),
  work("All powers at once", [
    "We could go on to a₄ and a₅, but we'd never be finished. It's better to do it once for all of them. Let k be any whole number, and write a for the number in front of r^k. We'll collect everything that ends up in front of r^(k−1).",
  ], [
    ["The slope of a r^k brings −2α k a", "The slope is k a r^(k−1), and the equation multiplies it by −2α."],
    ["The pull brings 2 a", "(2/r) × a r^k is 2 a r^(k−1), which is the same power."],
    ["The next number brings (k + 1) k from its curvature", "The next number stands in front of r^(k+1). Taking the curvature lowers the power by two, so it ends up at r^(k−1) as well."],
    ["(next a) × (k + 1) k − 2α k a + 2 a = 0", "Nothing else has this power, so these three have to add up to zero."],
    ["next a = a × 2(α k − 1)/(k (k + 1))", "We move the two terms with a to the other side, where they make a × 2(α k − 1), and divide by k (k + 1)."],
    ["With k = 1: a₂ = a₁ × 2(α − 1)/2", "That's a₁ × (α − 1), just as we found before, and k = 2 gives (4α − 2)/6, which also matches."],
  ], "That's our recipe. Pick any α, start with a₁ = 1, and you can work out as many numbers as you like. A different a₁ would only make the whole curve taller."),
  work("If the list never ends", [
    "But is every curve we make this way a good wave? That depends on what it does far out, and there the high powers matter most, because at r = 100 each power is a hundred times larger than the one before. So we have to look at numbers far down the list, and compare them with a list we already understand, the one for e^x.",
  ], [
    ["e^x = 1 + x + x²/2 + x³/6 + x⁴/24 + …", "You can check that this is the right list. The curve e^x is its own slope, and so is the list: the slope of x is 1, the slope of x²/2 is x, and the slope of x³/6 is x²/2."],
    ["There each number is 1/k times the one before", "½ is half of 1, a sixth is a third of ½, and 1/24 is a quarter of a sixth."],
    ["In e^(2α r) each number is 2α/k times the one before", "Put 2α r in place of x, and each new power brings along one more factor of 2α."],
    ["Our recipe, far along: 2(α k − 1)/(k (k + 1)) ≈ 2α/k", "When k is large, the −1 hardly matters and k + 1 is almost the same as k. With α = 0.8 and k = 100, for example, the recipe gives 0.0156 and 2α/k gives 0.0160.", "Suppose k is 100. Which parts of the recipe can you ignore?"],
    ["So g grows like e^(2α r)", "Far down the list, the numbers follow the same pattern, so the curves grow the same way."],
    ["u grows like e^(−α r) × e^(2α r) = e^(α r)", "When you multiply exponentials you add the exponents, and the growth beats the decay."],
  ], "So this is what makes the curve run off. If the list never ends, the growing exponential gets in."),
  read("The list must stop",
    "There's one way out, and it's to make the list stop. In our recipe every number is the one before it times something. If that something is ever zero, the next number is zero, and so are all the numbers after it.",
    "Then g is just a few powers of r with a highest one, and the decaying exponential beats any fixed power in the end. Take r³ e^(−r) at r = 20. The power has grown to 8000, but e^(−20) is two billionths, so the product is less than 0.00002.",
    "The list stops when α k − 1 = 0. So α has to be 1/n for some whole number n, and the last term in the list is the one with r^n. Since E = −α², that means E = −1/n² in our units, or",
    "E = −13.6 eV/n²",
    "That's Bohr's formula, and this time nobody put the whole numbers in. All we asked was that the wave stay near the nucleus. The whole numbers came out of that by themselves, much as a string held at both ends can only play certain notes."),
  read("And above zero?",
    "So far E was negative. What if it's positive? Then the energy of motion, E + 2/r, is positive everywhere, even infinitely far out, so the curve always bends back toward the axis. It swings forever and never runs off.",
    "That means every positive energy is allowed. These states describe an electron that flies past the proton and leaves again, so it isn't bound at all."),
  work("Work one through: the light", [
    "Now that we have the levels, let's use them. An electron in hydrogen drops from level 2 to level 1. What light comes out?",
  ], [
    ["Level 2 lies at −13.6 ÷ 4 = −3.4 eV and level 1 at −13.6 eV", "We start with the energies, because the photon carries away exactly what the atom loses."],
    ["The difference is 10.2 eV", "That's 13.6 − 3.4, the energy of the photon."],
    ["Light with an energy of 1 eV has a wavelength of 1240 nm", "A photon's energy is h f, Planck's constant times the frequency, so twice the energy means half the wavelength. Energy times wavelength is therefore always the same number, and in eV and nm it's 1240."],
    ["1240 ÷ 10.2 = 122 nm", "More energy means a shorter wave, so we divide.", "Do you have to multiply 1240 by 10.2, or divide by it?"],
  ], "Your eye sees from about 400 to 700 nm. This light is far into the ultraviolet, so you'd never notice it."),
  read("Why just four",
    ladder(),
    "Any other drop to level 1 gives off even more energy, so all of that light is ultraviolet too. Drops that end on level 3 have the opposite problem. Level 3 lies at −13.6 ÷ 9 = −1.51 eV, so they give off 1.51 eV at most, and 1240 ÷ 1.51 is 821 nm, which is infrared. Drops that end higher up give off even less.",
    "That leaves the drops that end on level 2, the orange arrows, and even there you can see only the first four, from levels 3, 4, 5 and 6. The drop from 7 gives 3.12 eV, or 397 nm, which is just past the violet end of what the eye can see. All the others are crowded together between there and 365 nm.",
    "So that's why the prism showed four colored lines."),
  number("An electron drops from level 3 to level 2. What is the wavelength of the light, in nanometers? (Light with an energy of 1 eV has a wavelength of 1240 nm, and more energy means a shorter wave.)", 656.5, "nm", "Start with the energy: 13.6 × (1/4 − 1/9). Then divide 1240 by it.", "13.6 × 0.1389 = 1.889 eV, and 1240 ÷ 1.889 = 656 nm. This is the red line of hydrogen, and it's what gives the glowing clouds in photographs of the night sky their color. The drops from 4, 5 and 6 to level 2 make the blue-green line and the two violets."),
  work("Work one through: the wave", [
    "We know the energy of level 1, but what does its wave look like? The recipe tells us that too.",
    { kind: "curves", x: [0, 5], y: [0, 1.12], names: ["r", ""], curves: [{ of: "exp(-x)", label: "e^(−r)", tone: "blue", name: "dying" }, { of: "x", label: "r", tone: "gold", name: "straight", to: 1.12 }, { of: "x exp(-x)", label: "u", tone: "orange", name: "u" }], marks: [{ x: 1, name: "one", drop: ["1", "0.37"] }] },
  ], [
    ["For level 1, α = 1", "α is 1/n, and n is 1. So the decaying curve is e^(−r).", point("dying")],
    ["a₁ = 1", "We can start with any number, since it only sets the height of the curve."],
    ["a₂ = 1 × 2(1 × 1 − 1) ÷ (1 × 2) = 0", "This is the recipe with k = 1."],
    ["All later numbers are 0 too", "Each number is made from the one before, so the list has stopped right away.", "What are a₃, a₄ and all the others?"],
    ["u = e^(−r) × r", "Only the first term of g is left. Near the center u follows the straight line r, and far out the exponential takes over.", point("dying", "+straight", "+u")],
    ["ψ = e^(−r)", "Since u is r ψ, we divide by r and have the wave itself. You'd multiply it by a fixed number to make all the chances add up to 1, but that doesn't change its shape.", point("dying", "+one")],
  ], "So the wave is largest at the center, and for every 0.053 nm you move outward it drops to 37 percent of what it was, because e^(−1) is 1 ÷ 2.718. That's the most common atom in the universe, in one short formula. Level 2 is yours to work out."),
  work("Going deeper: Does it really fit?", [
    "It took a lot of steps to get here, so let's check the result. We put u = r e^(−r) into curvature of u = −(E + 2/r) u, with E = −1, and see whether the two sides agree.",
  ], [
    ["slope of u = e^(−r) − r e^(−r)", "By the product rule, r changes with a slope of 1 and e^(−r) changes with a slope of −e^(−r)."],
    ["curvature of u = −2 e^(−r) + r e^(−r)", "Now the slope of that. The first term gives −e^(−r), and the second gives −e^(−r) + r e^(−r)."],
    ["The other side: −(−1 + 2/r) × r e^(−r)", "We put in E = −1 and our u."],
    ["= r e^(−r) − 2 e^(−r)", "Multiply it out, and in the second term the r cancels against 1/r."],
  ], "Both sides are the same, at every distance. The wave really does fit."),
  number("Use the recipe for level 2, where α = ½. Begin with a₁ = 1 and take k = 1 to get a₂. The list stops there, so u = e^(−r/2) × (r + a₂ r²). At which distance, apart from the center, is u zero? Give it in units of 0.053 nm.", 2, "units", "a₂ = 2 × (½ × 1 − 1) ÷ (1 × 2). Then ask when 1 + a₂ r is zero.", "a₂ = 2 × (−½) ÷ 2 = −½. So u = e^(−r/2) × r (1 − r/2), which is zero at r = 2, or 0.106 nm. You'll never find the electron at that distance, even though you can find it both closer in and farther out. And you've just worked out a real atom by hand."),
  read("Thick in the middle, yet seldom there",
    "The wave e^(−r) is largest at the center. Does that mean the center is where you'll find the electron most often? It depends on what you're asking. If you compare many small boxes of equal size, the box right at the center does have the best chance, because |ψ|² is the chance per volume.",
    { kind: "curves", x: [0, 3.5], y: [0, 1.1], names: ["r", ""], curves: [{ of: "exp(-2 x)", label: "|ψ|²", tone: "blue", name: "box" }, { of: "0.22 x^2", label: "room in a shell", tone: "gold", name: "room", to: 2.236 }, { of: "4.4 x^2 exp(-2 x)", label: "u²", tone: "orange", name: "shell" }], marks: [{ x: 1, on: 2, name: "top" }], ticks: { x: [[1, "1"]] }, rough: "Each curve has its own scale." },
    "But if you ask which distance is the most likely, you're comparing whole shells, and close to the center a shell has hardly any room in it. That's the gold curve. The chance for a shell is u², and since u is r e^(−r), that's r² e^(−2r), the orange curve. At r = 0.1 it's 0.008, at r = 1 it's 0.135 and at r = 3 it's 0.022. Closer in there's too little room, and farther out there's too little wave."),
  graph("Where is the electron?", "Step through the levels. The curve is u squared, so it tells you how likely the electron is to be found at each distance, counting all directions together.", "hydrogen", "There are no orbits here, only a cloud. In the lowest state you find the electron most often at 1 on the axis, which is 0.053 nm. The higher states reach farther out, and they have distances where the electron is never found: one for n = 2, right where you calculated it, and two for n = 3."),
  ask("What does an electron in the lowest state of hydrogen look like?", 2, [["A planet circling the proton on a fixed path", "You see that picture on a lot of logos, but it's wrong. In this state the electron isn't going around at all, because its angular momentum is zero."], ["A ball at rest", "It has plenty of energy of motion, 13.6 eV on average."], ["A round cloud, thickest at the center", "Right. The wave is e^(−r), which is largest at the nucleus. The graph dropped to zero there only because there's so little room close to the center."]]),
  read("Clouds that are not round",
    "So far we've only looked at round states. Turn a round cloud and nothing changes, and in quantum mechanics that tells you something about its motion: it has no angular momentum. Here's why.",
    "When you turn a state about an axis by some angle, its amplitudes get multiplied by e^(i m × angle), an arrow that goes around m times in one full turn. This m isn't the mass. It tells you how much angular momentum the state has about that axis, in units of ħ. The drawing shows the arrow at eight places around an axis that points at you, for m = 0 and for m = 1.",
    compare(["m = 0", "m = 1"], round(0), round(1)),
    "If turning changes nothing, the arrow doesn't go around, so m = 0. For a round cloud that's true about every axis, so it has no angular momentum at all. We write that as l = 0, where l is the number that tells us the total amount.",
    "In the last lesson we saw that a state with angular momentum l comes in 2l + 1 kinds, told apart by m, which gives the part along a chosen axis and runs from −l to +l. So for l = 1 there are three kinds, with m = −1, 0 and 1, and for l = 2 there are five. What do those clouds look like?"),
  work("Look along the axis", [
    "Surprisingly, we can find out a lot without solving any equation. Let's start with one special question: what's the chance of finding the electron exactly on the axis?",
    said({ kind: "free", shows: "A vertical axis with a point on it, high above the middle. Another point, beside the axis, runs around it on a level circle. At the point on the axis an arrow stands for the amplitude, and a second arrow points the opposite way", view: { turn: 0, lift: 24 }, points: { pole: [0, 0, 1.9] }, parts: [
      { line: [[0, 0, -1.2], [0, 0, 2.9]], tone: "quiet", weight: "thin", label: "axis", side: "above" }, { circle: [0, 0, 0], r: 2.1, around: [0, 0, 1], dash: true, tone: "quiet", name: "beside" },
      { arc: [0, 0, 0], r: 2.1, from: -60, to: 20, around: [0, 0, 1], tip: true, tone: "blue", name: "beside" }, { dot: [1.05, -1.819, 0], tone: "blue", size: 1.6, label: "goes around", side: "below", name: "beside" },
      { arrow: ["pole", [1.5, 0, 1.9]], tone: "orange", label: "before", name: "before" }, { arrow: ["pole", [-1.5, 0, 1.9]], tone: "purple", label: "after", name: "after" }, { dot: "pole", tone: "ink", size: 1.7, name: "pole" }] }),
  ], [
    ["Turn everything about that axis, and a point on it stays where it is", "It's like the North Pole on a globe. Everything else goes around, but the pole stays put.", point("pole", "beside")],
    ["So the amplitude there cannot change", "The turned cloud has to have the same amplitude at the pole that it had before, because that point hasn't gone anywhere.", point("pole", "+before")],
    ["But a state with part m is multiplied by e^(i m × angle)", "That's what m means, and it applies at every point, including the ones on the axis."],
    ["So amplitude = e^(i m × angle) × amplitude", "Both statements have to be true at once, whatever the angle is."],
    ["m = 1, half a turn: amplitude = −amplitude", "Half a turn makes the arrow point the opposite way, which multiplies it by −1. The only number equal to its own opposite is zero, so the amplitude on the axis has to be zero.", "Which number is equal to its own opposite?", point("before", "+after")],
    ["m = 0: the factor is 1", "Now there's no conflict, so the amplitude can be anything."],
  ], "The same thing happens for any other m, because you can always pick an angle at which the arrow has gone halfway around. So you can find the electron on the axis only if its m is zero."),
  ask("An electron has l = 2, and its part along the vertical axis is m = 1. Can you ever find it straight above the nucleus?", 1, [["Yes, as often as in any other direction", "Only the clouds with l = 0 are the same in all directions."], ["No, never", "Right. When you turn everything about the vertical axis, the point straight above stays where it is, so the amplitude there can't change. But a state with m = 1 has to pick up the factor e^(i × angle), and only zero can do both."], ["Yes, but half of the time it is straight below", "That would be true for m = 0. But the argument works just as well below the nucleus, since that point doesn't move either when you turn about the axis."]]),
  read("In every direction",
    said({ kind: "free", shows: "The old axis stands upright. A new axis leans away from it by the angle θ and runs through the place where you look for the electron", points: { O: [0, 0], up: [0, 3], P: out(2.5, 50), far: out(3.4, 50) }, parts: [
      { line: [out(-0.7, 0), out(3.2, 0)], tone: "blue", label: "old axis", side: "above", name: "old" }, { line: [out(-0.7, 50), out(3.4, 50)], tone: "orange", name: "new" }, { text: "new axis", at: [3.55, 2.02], tone: "orange", name: "new" },
      { angle: "up O P", label: "θ" }, { dot: "O" }, { text: "nucleus", at: [0.85, -0.3] }, { dot: "P", size: 1.6, name: "place" }, { text: "you look here", at: [3.25, 1.52], name: "place" }] }),
    "That settles the axis, but we want to know about every direction. Luckily, any direction can serve as an axis. So draw a new axis, the orange one, right through the place where you're looking. The same argument applies to it: the electron can be there only if its m along this new axis is zero.",
    "Of course, our state had a definite m along the old axis, not the new one. Seen from the new axis it's a mixture, with one amplitude for each possible new m. We know that from tilting one magnet against another. But only one part of that mixture can put the electron where we're looking, and that's the part with m = 0.",
    "So the amplitude to find the electron in some direction is proportional to its amplitude for having m = 0 along that direction."),
  read("Shapes that you know",
    "And we've already worked out those amplitudes, in the lesson where we tilted magnets. Let θ (theta) be the angle from the old axis, so 0° is straight up, 90° is level and 180° is straight down.",
    said({ kind: "free", shows: "Three shapes around a vertical axis. The amplitude in a direction is the length of an arm from the center. For cos θ there is a plus lobe straight up and a minus lobe straight down. For sin θ there are lobes to the sides and nothing along the axis. For (3 cos² θ − 1)/2 there are long plus lobes up and down and a short minus lobe around the waist", parts: [
      ...[0, 2.1, 4.15].map((x): Part => ({ line: [[x, -1.25], [x, 1.25]], tone: "quiet", weight: "thin", name: "axis" })),
      ...arms((cos) => cos, "first"), ...arms((_, sin) => sin, "second", [2.1, 0], ["gold", "gold"]), ...arms((cos) => (3 * cos * cos - 1) / 2, "third", [4.15, 0]),
      { arrow: [[0, 0], out(0.5, 60)], tone: "ink", weight: "thin", name: "arm" }, { angle: [[0, 1], [0, 0], out(1, 60)], is: 60, label: "θ", out: 0.75 },
      { text: "cos θ", at: [0, -1.5], name: "first" }, { text: "sin θ", at: [2.1, -1.5], name: "second" }, { text: "(3 cos² θ − 1)/2", at: [4.15, -1.5], name: "third" }] }),
    "In the drawing, the length of an arm from the center gives the size of the amplitude in that direction. Orange means plus and blue means minus. The small arrow is the arm at 60°.",
    "For l = 1 and m = 0, the amplitude is cos θ. That's 1 straight up, ½ at 60°, 0 on the level and −1 straight down.",
    "For l = 1 and m = +1 or −1, its size goes as sin θ, the gold shape, and its arrow turns once as you walk around the axis. It's largest on the level and zero on the axis, as it has to be.",
    "For l = 2 and m = 0, it's (3 cos² θ − 1)/2. That's 1 straight up and −½ on the level, so somewhere in between it has to pass through zero, and it does so at 54.7°. These are the very curves you used to find the hidden spin of a nucleus."),
  read("Distance times direction",
    "We found those shapes at one distance from the nucleus. At a different distance the argument is exactly the same, because turning something never changes how far it is from the center. So the pattern over the directions is the same at every distance, and only its strength can change. That makes the whole wave a product:",
    "ψ = (part for the distance) × (part for the direction)",
    "For the round states, the second factor was just 1.",
    "Notice what we never used: the pull of the proton. The shapes come from turning and nothing else, so they show up in every problem with a round symmetry, from atoms and nuclei to the ringing of the Sun. They're called spherical harmonics, and later in this lesson there's a recipe for all of them."),
  graph("Shapes", "The graph shows the square of the amplitude, which is the chance for each direction. Set l to 1 and compare m = 0 with m = 1, then try 2 and 3. The axis is at 0° and 180°.", "cloudshape", "With m = 0 the electron favors the axis. With the largest m it stays around the waist and is never on the axis. In between you get several lobes, separated by directions where the electron is never found. And there's something the graph doesn't show: if you add up the chances for all m from −l to +l, the sum is perfectly round. For l = 1 it's cos² θ + ½ sin² θ + ½ sin² θ = 1. The halves are there because the amplitudes for m = 1 and −1 have the size sin θ/√2."),
  read("Letters",
    "These states have names that come from long before anyone understood them. People who studied spectra sorted the lines into sharp, principal, diffuse and fundamental, and the first letters stuck. So s means l = 0, p means l = 1, d means l = 2 and f means l = 3.",
    "The number in front is the level n. A “3d electron” has n = 3 and l = 2, and a hydrogen atom that's left alone ends up with its electron in 1s, with n = 1 and l = 0. Chemists call these states orbitals."),
  read("Three dumbbells",
    "For l = 1 there are 2l + 1 = 3 states, and we told them apart by m = +1, 0 and −1. The one with m = 0 goes as cos θ, so its cloud is thick above and below the nucleus and empty on the level. It looks like a dumbbell standing along the z axis.",
    said({ kind: "free", shows: "Three equal dumbbells, each with a plus lobe and a minus lobe on opposite sides of the nucleus. The first lies along the axis x, the second along y, and the third stands along z", parts: [...dumbbell(0, "x", 0), ...dumbbell(1, "y", 9.6), ...dumbbell(2, "z", 16)] }),
    "But nature doesn't know which direction we called z. So there has to be a dumbbell like that along x too, and another along y. You get them by mixing the states with m = +1 and m = −1.",
    "So instead of m = +1, 0 and −1, you can describe the p states by one dumbbell along each of x, y and z. They're the same set of states described with different base states, just as you can describe the same place on a map with different axes. The dumbbells will come in handy when we get to molecules."),
  read("Plus on one side, minus on the other",
    "The two lobes of a p state look alike, but they aren't quite the same. The amplitude is plus on one side and minus on the other, since cos θ is 1 straight up and −1 straight down. You can't see that in the chance, because (−1)² is 1, but it matters as soon as you add two amplitudes together.",
    compare(["l = 1", "l = 2"], across((cos) => cos, "A plus lobe above and a minus lobe below. A dashed line runs from a point in the plus lobe through the center to a point in the minus lobe", ["+", "−"]), across((cos) => (3 * cos * cos - 1) / 2, "Plus lobes above and below, and a small minus lobe around the waist. A dashed line runs from a point in the upper plus lobe through the center to a point in the lower one", ["+", "+"])),
    "There's a general rule here. Go straight through the center to the opposite point, along the dashed line in the drawing. If l is odd the amplitude changes sign, and if l is even it stays the same. You can check this with the shapes we have. At the opposite point cos θ has the opposite sign, so for l = 1 the amplitude flips. For l = 2 only cos² θ appears, so nothing changes.",
    "This property is called the parity of the state."),
  work("Going around costs energy", [
    "So much for direction. What does angular momentum do to the part of the wave that depends on distance? If the electron has some energy of motion tied up in going around, there's less left for moving in and out. To see how much, let's borrow a planet at a distance r, moving with a speed v at right angles to the line to the Sun. For the moment, m is a mass again.",
    said({ kind: "free", shows: "The Sun, and a planet at the distance r from it. The arrow v of its speed stands at a right angle to the line between them", points: { S: [0, 0], P: [3.4, 0], V: [3.4, 1.7] }, parts: [
      { thing: "sun", at: "S", size: 0.9 }, { line: "S P", label: "r", side: "below" }, { dot: "S", name: "r" }, { line: [[2.96, 0], [2.96, 0.44], [3.4, 0.44]], weight: "thin", name: "v" }, { arrow: "P V", tone: "orange", label: "v", side: "right" }, { thing: "planet", at: "P", size: 0.5, label: "m", side: "below", name: "planet" }] }),
  ], [
    ["Its angular momentum is m v r", "That's momentum times distance, as in the lesson on rotation, and all of the speed counts because it's at right angles to r.", point("planet", "v", "r")],
    ["Its energy of motion is ½ m v² = (angular momentum)²/(2m r²)", "You can check it by going backward. The square of m v r is m² v² r², and dividing by 2m r² leaves ½ m v²."],
    ["For the electron, (angular momentum)² = l(l + 1)ħ²", "This is the square of the whole arrow, not only of the part along one axis. We found it in the lesson on magnetism in matter by averaging. For l = 1 the parts along an axis are 1, 0 and −1, so their squares average 2/3, and three directions add up to 2, which is 1 × 2."],
    ["So going around costs l(l + 1)ħ²/(2m r²)", "We put the second result into the first. The closer in the electron is, the more it costs."],
    ["In our units: l(l + 1)/r²", "With r counted in units of 0.053 nm, ħ²/2m is our unit of energy, 13.6 eV."],
  ], "Before, we had E + 2/r for the energy of motion. Now we have to subtract what's tied up in going around."),
  read("May we trust a planet?",
    "So in our units the equation for u becomes",
    "curvature of u = −(E + 2/r − l(l + 1)/r²) u",
    "But we got that new term by thinking about a planet, and an electron isn't one, so we'd better test it. The simplest case is l = 1 with m = 0, where ψ is cos θ times some function of r. For a wave like that we can work out ∇²ψ directly, with no planet anywhere, and see if the extra term shows up by itself.",
    "It helps to notice that r cos θ is just z, the height above the nucleus. So we can write ψ = z f, where f depends only on r. (It's the function of r we started with, divided by r.)"),
  work("Test it on l = 1", [
    "We want ∇²ψ for the product ψ = z f. As before, there are three parts: the curvature of the first factor times the second, the curvature of the second times the first, and twice slope times slope.",
    said({ kind: "free", shows: "A place at the distance r from the nucleus O and at the height z above it. The angle between r and the vertical axis is θ. A small step leads straight up from the place. Only a part of it, cos θ times the step, lies along r and leads away from the nucleus", points: { O: [0, 0], P: out(3, 42), Q: [out(3, 42)[0], out(3, 42)[1] + 1.1], F: out(3 + 1.1 * Math.cos(42 * RAD), 42), G: [out(3, 42)[0], 0], up: [0, 3.2] }, parts: [
      { line: [[-0.3, 0], [3, 0]], tone: "quiet", weight: "thin" }, { line: "O up", tone: "quiet", weight: "thin" }, { line: "O P", label: "r", tone: "ink" }, { line: "G P", label: "z", tone: "blue", side: "right" }, { angle: "up O P", label: "θ" },
      { arrow: "P Q", tone: "purple", label: "step", side: "left", name: "step" }, { line: "P F", tone: "orange", weight: "thick", label: "farther out", side: "right", name: "share" }, { line: "Q F", dash: true, tone: "quiet", name: "share" }, { angle: "Q F P", name: "share" }, { angle: "Q P F", name: "share, θ", out: 0.7 }, { dot: "O", label: "O", side: "below" }, { dot: "P" }], rough: "The step is drawn much too large." }),
  ], [
    ["The factor z has the slope 1 along z and does not bend", "It's a straight ramp, so its curvature is zero and the first part is gone. And since it's flat along x and y, the slope-times-slope part only counts along z.", point("z")],
    ["∇²ψ = z ∇²f + 2 × (slope of f along z)", "These are the two parts that are left."],
    ["The slope of f along z is z/r × slope of f", "f changes only when r changes, so we need to know how much a small step up changes r. Straight above the center the whole step counts, and straight out to the side none of it does. In general the share is cos θ, which is z/r. In the drawing the step is purple and the part that counts is orange.", point("+step", "+share", "θ")],
    ["∇²f = curvature of f + 2/r × slope of f", "f is round, so we can use our rule, (1/r) × curvature of r f. By the product rule, the curvature of r f is r × curvature of f + 2 × slope of f."],
    ["∇²ψ = z × (curvature of f + 4/r × slope of f)", "One 2/r comes from ∇²f, and the other comes from the slope along z. Together they make 4/r.", "How many times does 2/r × slope of f come up?"],
  ], "That's the direct answer, and there was no guessing in it."),
  work("The other way, with u", [
    "Now let's see what the planet rule says. For l = 1 the cost l(l + 1)/r² is 2/r². So if the rule is right, ∇²ψ should be (1/r) × (curvature of u − 2u/r²), times the part for the direction, cos θ. Do we get the same thing?",
  ], [
    ["u = r² f", "ψ is z f, which is cos θ × r f. So the part of ψ for the distance is r f, and u is r times that."],
    ["curvature of u = r² × curvature of f + 4r × slope of f + 2f", "Three parts again. The slope of r² is 2r, so twice slope times slope gives 4r × slope of f, and the curvature of r² is 2, which gives the 2f."],
    ["Take away 2u/r², which is 2f. Left: r² × curvature of f + 4r × slope of f", "The 2f cancels exactly."],
    ["Divide by r: r × (curvature of f + 4/r × slope of f)", "The rule has a 1/r in front."],
    ["Times cos θ: z × (curvature of f + 4/r × slope of f)", "r cos θ is z, and now we have exactly what we found directly."],
  ], "So the wave equation agrees with the planet, at least for l = 1, where the extra term is 2/r² and 2 is l(l + 1). The next few steps show that it works for every l."),
  read("Going deeper: Why l(l + 1) for every l",
    "For l = 1, the height z did all the work, because it carries the direction and doesn't bend. What could play that part for another l?",
    "We use a sum of products of x, y and z in which every product has l factors, such as z² or x y for l = 2. Call it P. And we ask for one more thing, that it have no curvature when you add up all three directions, so ∇²P = 0. The height z had that for free, since it's a straight ramp.",
    "Such P do exist. One for l = 2 is 2z² − x² − y², because its three curvatures are 4, −2 and −2. In a few steps we'll find them for every l.",
    "What does P have to do with direction? Go twice as far out in the same direction, and x, y and z all double. Each product has l of them, so P becomes 2^l times as large. That means P is r^l times something that depends only on the direction, and that something is our part for the direction."),
  work("Going deeper: The bend of P times f", [
    "Now we try ψ = P f, where f depends only on r. The curvature of the product has its usual three parts.",
  ], [
    ["The first is f ∇²P, and that is zero", "That's exactly what we asked of P."],
    ["The second is P ∇²f = P × (curvature of f + 2/r × slope of f)", "f is round, so this is the same rule we used for l = 1."],
    ["The third is twice the slope of P times the slope of f", "f changes only along the line straight out from the center, so only the outward slope of P matters here."],
    ["The outward slope of P is l P/r", "Going outward, P grows as r^l. The slope of r^l is l r^(l − 1), which is l/r times r^l."],
    ["∇²ψ = P × (curvature of f + (2l + 2)/r × slope of f)", "The second part has 2/r in front of the slope of f and the third has 2l/r, so we add them."],
  ]),
  work("Going deeper: With u, for every l", [
    "That was the direct way. Now we do it with u and see whether the planet's term turns up. The part of ψ for the distance is r^l f, so u = r^(l + 1) f, and its curvature has three parts too.",
  ], [
    ["r^(l + 1) × curvature of f", "Here f bends and the power is left alone."],
    ["2(l + 1) r^l × slope of f", "This is twice slope times slope, and the slope of r^(l + 1) is (l + 1) r^l."],
    ["(l + 1) l r^(l − 1) f", "Here the power bends and f is left alone."],
    ["The last part is l(l + 1)/r² times u", "Divide r^(l + 1) by r² and you get r^(l − 1). So there it is, the cost of going around, without a planet in sight."],
    ["Take it away. What is left is r^(l + 1) × (curvature of f + (2l + 2)/r × slope of f)", "The bracket is the same one we found the direct way."],
    ["∇²ψ = (part for the direction) × (1/r) × (curvature of u − l(l + 1)/r² × u)", "Divide r^(l + 1) by r and you have r^l, which together with the part for the direction makes P. So both ways agree."],
  ], "The planet gave us the right term after all, as long as we use l(l + 1)ħ² for the square of the angular momentum. For l = 1, 2l + 2 is the 4 we found before."),
  read("Close to the nucleus",
    "What does the new term do to the cloud? You've felt the same thing on a spinning office chair. Pull your arms in and you spin faster, and it takes effort, because keeping the same angular momentum at a smaller distance takes more energy. For the electron, that cost goes as 1/r², while the pull of the nucleus only gives back 1/r.",
    "Far out the pull is the stronger of the two. For l = 1 they break even at r = 1, where both are 2. Closer in the cost runs away: at r = 0.1 it's 2 ÷ 0.01 = 200, while the pull is only 20. The orange curve is the two together, and near the nucleus it turns into a steep wall that keeps the electron away.",
    { kind: "curves", x: [0, 9], y: [-1.1, 1.9], names: ["", "energy"], curves: [{ of: "-2/x", from: 1.85, label: "the pull", tone: "blue", name: "pull" }, { of: "2/x^2", from: 1.125, tone: "gold", name: "cost" }, { of: "2/x^2 - 2/x", from: 0.66, label: "both", tone: "orange" }], also: [{ text: "r", at: [8.8, 0.24] }, { text: "going around", at: [3.3, 1.0], tone: "gold", name: "cost" }] },
    "The larger l is, the farther out the wall stands. For l = 2 the cost is 6/r², so it already matches the pull at r = 3. And for l = 0 there's no wall at all, so nothing keeps an s electron from going right to the center.",
    "How well the wall works is going to matter a lot when we get to atoms with many electrons. So let's find out how u starts at the center."),
  work("How a cloud begins", [
    "Suppose u starts out as r^k. For the round states we already know that u starts out as r, so ψ starts at its full height, like the orange line s. What's k for the others?",
    { kind: "curves", x: [0, 0.6], y: [0, 1.12], names: ["r", "ψ"], curves: [{ of: "1", label: "s", tone: "orange" }, { of: "x", label: "p", tone: "blue" }, { of: "x^2", label: "d", tone: "gold" }], ticks: { x: [[0.1, "0.1"]] }, rough: "Only the first power of each curve is drawn.", alt: "Three curves for how the wave ψ starts out at the nucleus. The s wave starts at its full height. The p wave starts at zero and rises in a straight line, as r. The d wave starts at zero too, and rises as r², so close to the center it stays below the p wave." },
  ], [
    ["The curvature of u is k (k − 1) r^(k − 2)", "As before, taking the curvature lowers the power by two."],
    ["The new term gives l(l + 1) r^(k − 2)", "That's l(l + 1)/r² times r^k, and it has the same power."],
    ["2/r × u and E × u have higher powers", "They go as r^(k − 1) and r^k. Each time you go ten times closer in, they get ten and a hundred times weaker compared with the new term. So very close to the center we can forget them, and only the new term can balance the curvature."],
    ["k (k − 1) = l(l + 1)", "The two terms have the same power, so the numbers in front have to be equal."],
    ["k = l + 1", "Put it in and you get (l + 1) × l, which works. So does k = −l, but then ψ would be infinite at the center, so we throw that one out."],
    ["ψ starts out as r^l", "Since u is r ψ, we divide by r once. The letters s, p and d in the drawing stand for l = 0, 1 and 2.", point("s", "+p", "+d")],
  ], "So an s wave can be at its highest right at the nucleus, while a p wave is zero there. A d wave is zero there too, and stays even smaller nearby: at r = 0.1 it goes as r², which is 0.01. Only s electrons ever really visit the nucleus."),
  read("Going deeper: A recipe for every shape",
    "We still owe ourselves the P for every l. Let's start with m. A state with a given m picks up the factor e^(imφ) when you go around the axis by the angle φ, so P needs a piece that does that.",
    "For m = 1, the combination x + iy does it. Think of the level plane as the plane of complex numbers, with x along the real direction and y along the imaginary one. Then x + iy is an arrow from the axis to the place where you're standing, and as you walk around the axis it turns with you. If you multiply it by itself the angles add, so (x + iy)^m turns m times as fast, which is just what a state with a given m has to do."),
  read("Going deeper: What is left for the height",
    said({ kind: "free", shows: "A place in space above a level plane with the axes x and y. The line ρ runs in the plane from the center to the spot below the place, at the angle φ from x. The line z leads from there straight up to the place", view: { turn: 105, lift: 26 }, points: { O: [0, 0, 0], F: [1.26, 1.8, 0], P: [1.26, 1.8, 1.9], X: [2.9, 0, 0], Y: [0, 2.9, 0] }, parts: [
      { circle: "O", r: 2.197, around: [0, 0, 1], dash: true, tone: "quiet" }, { line: "O X", tone: "quiet", weight: "thin" }, { text: "x", at: [3.25, 0, 0], tone: "quiet" }, { line: "O Y", tone: "quiet", weight: "thin", label: "y", side: "right" }, { line: [[0, 0, 0], [0, 0, 2.7]], tone: "quiet", weight: "thin", label: "axis", side: "above" },
      { line: "O F", tone: "orange", name: "ρ" }, { text: "ρ", at: [0.94, 1.02, 0], tone: "orange", name: "ρ" }, { line: "F P", tone: "blue", label: "z", side: "right" }, { angle: "X O F", out: 1.5, name: "φ" }, { text: "φ", at: [1.36, 0.62, 0], name: "φ" }, { dot: "P", size: 1.4 }, { dot: "O" }] }),
    "So we start with (x + iy)^m and let the rest of P depend only on the height z, the blue line, and the distance ρ (rho) from the axis, the orange one, where ρ² = x² + y². We'll take m = 0 first. Every product needs l factors, so we try",
    "P = z^l + a₂ z^(l − 2) ρ² + a₄ z^(l − 4) ρ⁴ + …",
    "Only even powers of ρ can appear, because ρ² is a sum of products of x and y, but ρ itself isn't. The numbers a₂, a₄ and so on are unknown, and we have to choose them so that ∇²P = 0."),
  work("Going deeper: How one term bends", [
    "Every term looks like z^c times ρ^b, with whole numbers c and b. So we need its curvature along z, and its curvature in the level plane, which the drawing shows from above.",
    said({ kind: "free", shows: "The level plane from above. From the axis O a line of length ρ leads to the right, to a place on a circle around the axis. A small step s leads from there at a right angle to a new place. It lies a bit outside the circle, by about s²/(2ρ)", points: { O: [0, 0], P: [3, 0], Q: [3, 1.5], C: around(3, 26.565) }, parts: [
      { arc: "O", r: 3, from: -14, to: 52, dash: true, tone: "quiet" }, { line: "O P", label: "ρ", side: "below", tone: "ink" }, { arrow: "P Q", label: "s", tone: "blue", side: "right" }, { line: "O C", tone: "quiet", weight: "thin", name: "new" }, { angle: "O P Q" },
      { line: "C Q", tone: "orange", weight: "thick", name: "gap" }, { text: "s²/(2ρ)", at: [3.36, 1.78], tone: "orange", name: "gap" }, { dot: "O", label: "axis", plain: true, side: "below" }, { dot: "P" }, { dot: "Q", name: "s" }], rough: "The step s is drawn much too large." }),
  ], [
    ["Along z, the power z^c gives c(c − 1) z^(c − 2)", "This is the usual rule for a power."],
    ["Outward from the axis, ρ^b gives b(b − 1) ρ^(b − 2)", "It's the same rule again. But the level plane has a second direction, at right angles to this one."],
    ["A small step s to the side takes you farther out, by s²/(2ρ)", "By Pythagoras the new distance is √(ρ² + s²), which for a small s is ρ + s²/(2ρ). For ρ = 1 and s = 0.1, for example, it's √1.01 = 1.005.", point("ρ", "s", "new", "+gap")],
    ["So going around adds the slope divided by ρ, which is b ρ^(b − 2)", "Because of that step, ρ^b rises by its slope times s²/(2ρ). A curve with the curvature B rises by B s²/2 in a step s, so here B is the slope divided by ρ, and the slope is b ρ^(b − 1)."],
    ["Together that is b² ρ^(b − 2)", "b(b − 1) + b = b²."],
    ["Try it on ρ² = x² + y²", "Its curvature should be 2 + 2, and b² is indeed 4."],
  ]),
  read("Going deeper: Equal powers cancel",
    "All of this has to add up to zero at every place, so equal powers have to cancel, just as they did in the recipe for the distance. Take the term with the number a in front of z^(l − b) ρ^b. Its curvature along z brings (l − b)(l − b − 1) and takes away two powers of z.",
    "The next term has ρ^(b + 2) and two fewer powers of z. Its curvature in the plane brings (b + 2)² and takes away two powers of ρ. So both end up at the same powers, and they have to cancel:",
    "a × (l − b)(l − b − 1) + (next a) × (b + 2)² = 0",
    "Solve that for the next number and you have the recipe:",
    "next a = −a × (l − b)(l − b − 1)/(b + 2)²",
    "This list stops by itself, when it runs out of z."),
  work("Going deeper: Two shapes from the recipe", [
    "Let's try it for l = 2 and l = 3, with m = 0. We start with 1 in front of z^l, where b is 0.",
  ], [
    ["l = 2: a₂ = −(2 × 1)/4 = −½, and P = z² − ½ρ²", "Put l = 2 and b = 0 into the recipe. After that there's no z left, so the list stops."],
    ["With z = r cos θ and ρ = r sin θ this is r² (3 cos² θ − 1)/2", "We get cos² θ − ½ sin² θ, and replacing sin² θ by 1 − cos² θ turns that into cos² θ + ½ cos² θ − ½.", "Put in z and ρ, and use sin² θ = 1 − cos² θ. What do you get?"],
    ["l = 3: a₂ = −(3 × 2)/4 = −3/2, so P = z³ − (3/2) z ρ²", "The next number contains (3 − 2)(3 − 2 − 1) = 0, so the list stops here."],
    ["This is r³ (5 cos³ θ − 3 cos θ)/2", "In the same way, it comes from cos³ θ − (3/2) cos θ (1 − cos² θ)."],
  ], "We first got the shape for l = 2 by tilting magnets, and here the wave equation gives it to us with no magnets at all. The shape for l = 3 is the one you saw in the graph."),
  read("Going deeper: The other m",
    "With (x + iy)^m in front, only the numbers change. Above the line, l − m takes the place of l, because m of the l factors are already used up. Below the line you get (b + 2)(b + 2 + 2m):",
    "next a = −a × (l − m − b)(l − m − b − 1)/((b + 2)(b + 2 + 2m))",
    "The 2m comes from the slope-times-slope part. Going outward, ρ^b has the slope b/ρ times itself and (x + iy)^m has m/ρ times itself, so twice the product is 2 b m/ρ². Together with the b² we had before, that's b(b + 2m), and for the next number b is larger by two.",
    "The factor (x + iy)^m adds nothing by itself, because its curvature along y is i × i times its curvature along x, and the two cancel. For a negative m you use x − iy and count m as positive.",
    "The recipe also shows why m can't be larger than l. The list starts with z^(l − m), and a negative power would be infinite at z = 0. So each m from −l to l has exactly one P, and there are your 2l + 1 kinds. For m = l only (x + iy)^l is left, which is the cloud around the waist."),
  number("An electron has l = 3 and m = 0, so its cloud goes as z³ − (3/2) z ρ². It is never found on the level plane, where z = 0. In which other direction is it never found? Give the angle from the axis, below 90°.", 39.23, "°", "Divide by z. What is left is zero when z² = (3/2) ρ². And ρ/z is the tangent of the angle.", "ρ/z = √(2/3) = 0.816, which is the tangent of 39.2°. You get the same angle from 5 cos² θ = 3. There's a third gap at 140.8°, the mirror image below the plane. So l = 3 has three gaps, just like the pieces that fly off from a hidden spin 3."),
  work("The complete list", [
    "Now that we have the shapes, let's get back to the energies. For the part of the wave that depends on distance we do what we did before: write u = e^(−α r) × g and look for a list of numbers that stops. The only new thing is the term l(l + 1)/r². What does it change?",
  ], [
    ["The equation for g gets one more term, −l(l + 1)/r² × g", "Everything else stays the way it was."],
    ["In the power r^(k − 1) it brings −l(l + 1) × (next a)", "The next number stands in front of r^(k + 1), and dividing by r² brings that down to r^(k − 1). So the new term joins the curvature of the same number."],
    ["next a = a × 2(α k − 1)/(k (k + 1) − l(l + 1))", "Only the bottom of the fraction has changed. Where we had k (k + 1), we now subtract l(l + 1)."],
    ["The list begins later, at the power l + 1", "We already saw that u starts out as r^(l + 1). The recipe agrees: at k = l the bottom is zero, so no lower number can lead up to this one."],
    ["It still stops at the power n, when α = 1/n", "The list still has to stop, because far along it the l(l + 1) hardly matters and the numbers grow just as they did before. And the top of the fraction hasn't changed, so the energy is still −13.6 eV/n²."],
    ["n has to be at least l + 1", "A list can't stop before it begins.", "It begins at l + 1 and stops at n. What does that tell you about n and l?"],
  ], "So level n has states with l = 0, 1, 2 and so on up to n − 1, and in hydrogen they all have the same energy. Level 1 has only l = 0."),
  ask("Which of these electrons cannot exist?", 1, [["3s", "Here n is 3 and l is 0, so the list begins at the first power and stops at the third. There's nothing wrong with that."], ["2d", "Right. The letter d means l = 2, so the list would begin at the third power, but for n = 2 it has to stop at the second. A d electron needs at least n = 3."], ["4p", "Here n is 4 and l is 1, so the list begins at the second power and stops at the fourth. A p electron can have any n from 2 up."]]),
  work("Work one through: a p cloud", [
    "Let's put distance and direction together and work out a complete cloud, the one with n = 2, l = 1 and m = 0.",
    said({ kind: "free", shows: "The nucleus on a horizontal line, and a place at the distance r from it, at the angle θ from the vertical axis and at the height z. The cloud with n = 2 and l = 1 is drawn as on a map, with three lines of equal height in each half: a plus lobe above the horizontal line, thickest at the distance 2, and an equal minus lobe below it", points: { O: [0, 0], P: out(4.4, 48), G: [out(4.4, 48)[0], 0] }, parts: [
      ...[0.2, 0.4, 0.6].flatMap((c): Part[] => [{ line: cloudLine(c), closed: true, smooth: true, fill: true, tone: "orange", weight: "thin", name: "cloud" }, { line: cloudLine(c).map(([x, y]): Place => [x, -y]), closed: true, smooth: true, fill: true, tone: "blue", weight: "thin", name: "cloud" }]),
      { line: [[-5.5, 0], [5.5, 0]], tone: "quiet", weight: "thin" }, { line: [[0, -7.6], [0, 7.8]], tone: "quiet", weight: "thin" },
      { text: "+", at: [-0.8, 2.3], name: "cloud" }, { text: "−", at: [-0.8, -2.3], name: "cloud" },
      { line: "O P", label: "r" }, { line: "G P", label: "z", side: "right", tone: "purple" }, { angle: [[0, 7], "O", "P"], label: "θ" }, { dot: "O" }, { dot: "P" }] }),
  ], [
    ["The list begins at the power l + 1 = 2, so set a₂ = 1", "This time there's no a₁."],
    ["α = ½ and k = 2: α k − 1 = 0", "So the list stops right away, and g is just r²."],
    ["u = r² e^(−r/2)", "That's the decaying exponential times g."],
    ["Part for the distance: r e^(−r/2)", "We divide u by r.", point("r")],
    ["Part for the direction: cos θ", "That's the shape for l = 1 and m = 0.", point("θ")],
    ["ψ = z e^(−r/2)", "Multiply the two, and r cos θ is just the height z above the nucleus. The drawing shows the cloud the way a map shows a mountain, with ψ the same all along each line.", point("z", "+cloud")],
  ], "You can see the dumbbell right in the formula. It's plus above the nucleus, minus below it, and zero on the level plane in between."),
  read("The other two",
    "Since no direction is special, x e^(−r/2) and y e^(−r/2) have to be good states too. Together with z e^(−r/2), those are our three dumbbells.",
    "And if you mix the last two as x + i y, you get the state with m = 1, because x + i y is the arrow that turns once as you walk around the axis. The same thing happens with light, where two straight polarizations mixed with an i make circular light."),
  work("Where is the p electron most often?", [
    "How far from the nucleus do you usually find this electron? We want the distance where u² is largest. At its highest point a curve is level, so we look for the place where the slope of u is zero.",
    { kind: "curves", x: [0, 13], y: [0, 2.6], names: ["r", "u"], curves: [{ of: "x^2 exp(-x/2)" }], also: [{ line: [[2.4, 2.1654], [5.6, 2.1654]], tone: "purple", name: "top" }, { line: [[4, 0], [4, 2.1654]], dash: true, tone: "quiet", name: "top" }, { dot: [4, 2.1654], size: 1.3, name: "top" }, { text: "4", at: [4, -0.2], name: "top" }], alt: "A graph of u against r. The curve starts at zero, rises to its top at r = 4 and then dies away slowly. At the top a short horizontal line touches it." },
  ], [
    ["The slope of r² is 2r, which is (2/r) × r²", "We write the slope as something times r² itself, because that will make it easy to combine with the other factor."],
    ["The slope of e^(−r/2) is −½ × e^(−r/2)", "This one already has that form."],
    ["slope of u = (2/r − ½) × u", "By the product rule the two just add. The 2/r comes from the power, which pushes the curve up, and the −½ comes from the exponential, which pulls it down."],
    ["It is zero at r = 4", "That's where 2/r = ½. Closer in the power wins and the curve rises, and farther out the exponential wins and it falls.", "At which r are the two equally strong?", point("+top")],
    ["4 × 0.053 nm = 0.21 nm", "And that's the distance in nanometers."],
  ]),
  number("Now the 3d cloud, with n = 3, l = 2 and α = ⅓. Its list begins at the third power and stops at once. At what distance is the electron found most often, in units of 0.053 nm?", 9, "units", "u = r³ e^(−r/3). The slope is (3/r − ⅓) times u itself.", "3/r = ⅓ gives r = 9, or 0.48 nm. For 1s it's 1, for 2p it's 4 and for 3d it's 9, so for the largest l in a level it's always n². Those are exactly the sizes Bohr had for his orbits! He was right about the size, but what's there is a thick shell of cloud, not a path."),
  read("An address for every electron",
    "The numbers n, l and m are called quantum numbers. Together with the spin, they're the complete address of an electron in an atom: n gives the level, l the kind of cloud, m which way the cloud lies, and the spin is up or down. In the drawing, the height is the energy and each column is one value of l.",
    { kind: "levels", columns: ["l = 0", "l = 1", "l = 2"], levels: [{ energy: -13.6, label: "1s", column: 0 }, { energy: -3.4, label: "2s", column: 0 }, { energy: -3.4, label: "2p", column: 1 }, { energy: -1.51, label: "3s", column: 0 }, { energy: -1.51, label: "3p", column: 1 }, { energy: -1.51, label: "3d", column: 2 }] },
    "The address even tells you how many gaps the cloud has on the way out, distances where the electron is never found. The number is n − l − 1. To see why, remember that the list runs from the power l + 1 up to the power n. Take r^(l + 1) out in front and the rest is a sum with the highest power n − l − 1. A sum like that can be zero at no more than n − l − 1 distances, and in hydrogen it uses every one of them.",
    "You saw that in the graph, with one gap for n = 2 and two for n = 3. For 2s the sum was 1 − r/2, with its one zero at 2. In the third level, 3s has two gaps, 3p has one and 3d has none."),
  read("Count the clouds",
    "Next we need to know how many states there are, because soon we'll be filling them. Each l has 2l + 1 of them, so level 1 has 1 state, level 2 has 1 + 3 = 4 and level 3 has 1 + 3 + 5 = 9. In general level n has n².",
    said({ kind: "free", shows: "Nine coins in a square of 3 by 3. One gold coin lies in the corner. Three blue ones around it make a square of 2 by 2, and five orange ones around those make the square of 3 by 3. The coins are numbered in this order, from 1 to 9", parts: [0, 1, 2].flatMap((k) =>
      Array.from({ length: 2 * k + 1 }, (_, i): Part => ({ circle: i <= k ? [k, -i] : [2 * k - i, -k], r: 0.42, fill: true, tone: (["gold", "blue", "orange"] as const)[k], label: `${k * k + i + 1}`, side: "in", name: `border${k}` }))) }),
    "You can see with coins why odd numbers add up to squares. Start with the gold one. Put 3 blue ones around its corner and you have a square of 2 by 2. Put 5 more around that and it's 3 by 3. Each new border needs two more coins than the last."),
  number("An electron can also have its spin up or down. How many different states does level 3 have, with spin counted?", 18, "states", "l can be 0, 1 or 2. Each l gives 2l + 1 states. Then count each one twice.", "1 + 3 + 5 = 9, and 9 × 2 = 18. For the first four levels it's 2, 8, 18 and 32. You'll see those numbers again in the periodic table."),
  read("How good is it?",
    "Before we use all this for bigger atoms, we should ask how well it does for hydrogen itself. One of its claims is that states with different l have the same energy. That's a special feature of a force that goes exactly as 1/r². If the pull is even slightly different close to the nucleus, an s electron, which goes there, notices it, and a d electron, which stays away, doesn't. Then their energies split apart.",
    "Even in hydrogen they're split very slightly, because we left out two things, relativity and the magnetism of the spin. Those shift the lowest levels by one or two parts in 100,000. In 1947 Willis Lamb found a shift that's smaller still. It comes from the restless electric field of empty space, and explaining it was the start of modern quantum electrodynamics."),
  read("Even the proton counts",
    "We also said the proton stands still, and that isn't quite true. It sways a little, with 1/1836 of the electron's speed, and that raises all the levels by one part in 1836. A nucleus twice as heavy sways only half as much, which shifts the red line by 0.18 nm. In 1931 Harold Urey used faint extra lines like that to discover heavy hydrogen.",
    "Today one line of hydrogen has been measured to about 15 digits. That's like knowing the distance to the Moon to much less than the width of a hair. Theory agrees for about the first 12 of those digits, and very few things in science are known that well. So we have good reason to trust the method, and to try it on other atoms."),
  work("Going deeper: Where the 0.18 nm comes from", [
    "How much does the swaying proton change the light?",
  ], [
    ["The proton's energy of motion is 1/1836 of the electron's", "The two pull on each other equally hard, so they have equal and opposite momentum p. The energy of motion is p²/2m, and the proton's mass is 1836 times larger."],
    ["That raises all levels by one part in 1836", "Together the two have 1 + 1/1836 times the electron's p²/2m, which is what a single electron with a slightly smaller mass would have. The energy of every level is proportional to the mass, so −13.6 eV becomes about −13.593 eV."],
    ["The red line gets longer by 656 ÷ 1836 = 0.36 nm", "All the energies are smaller by this one part in 1836, so all the wavelengths are longer by the same part."],
    ["In heavy hydrogen it is only 0.18 nm", "Its nucleus has a neutron along with the proton, so it's twice as heavy and sways half as much."],
    ["So the two red lines lie 0.36 − 0.18 = 0.18 nm apart", "In every other way the two atoms are alike.", "How far apart are the two red lines?"],
  ]),
  read("More electrons, and a cheat",
    "Now for the rest of the elements. Helium has two electrons, and they push on each other, so the force on one depends on where the other one happens to be. A single wave has to keep track of both positions at once, which takes six coordinates, and nobody has ever found an exact formula for it. Iron, with 26 electrons, is hopeless.",
    "So we cheat, the way we did in the lesson on independent particles. We pretend that each electron moves on its own, pulled by the nucleus and pushed by the average cloud of all the others. That combined pull is again round, so it depends only on the distance, and everything we learned about direction still holds. Once again there are states labeled by n and l, and we fill them from the bottom up.",
    "How many electrons fit in each one? The exclusion principle says that no two electrons can be in the same state. Since the spin can be up or down, each cloud has room for two."),
  work("Test it on helium", [
    "Helium's nucleus has charge 2, and both electrons sit in the 1s cloud with opposite spins. How tightly are they held? Let's start with just one electron around that nucleus, and compare it with hydrogen, drawn to the same scale.",
    compare(["Hydrogen", "Helium"], held(1), held(2)),
  ], [
    ["The cloud is half as wide", "The natural size was ħ²/(m e²), and one factor of e in that e² was the charge of the nucleus. Now that charge is twice as large, so the size is half as large.", point("left.size", "+right.cloud")],
    ["The electric energy is 4 times as deep", "The pull is twice as strong and the electron is twice as close, and two times two is four.", point("right.nucleus", "right.size")],
    ["The energy of motion is 4 times as large", "Half the size means half the wavelength and twice the momentum p, and the energy goes as p²."],
    ["A single electron would be held with 4 × 13.6 = 54.4 eV", "Both parts of the energy are four times as large, so the total is too.", "How many times as tightly as in hydrogen is it held?"],
    ["In fact you need only 24.6 eV to take the first electron away", "The other electron partly shields the nucleus. From Gauss's law we know that a round cloud of charge acts on everything outside it as if it were all at the center, and does nothing to what's inside it. So whenever the other electron is closer in, its minus charge cancels one of the two plus charges."],
    ["For the second you do need the full 54.4 eV", "Now there's no other electron left to shield anything."],
  ], "Still, 24.6 eV is more than for any other atom, and helium's shell is full. That's why helium doesn't react with anything."),
  number("If the two electrons of helium did not feel each other, taking both away would cost 54.4 eV twice. The true cost is 24.6 + 54.4 eV. How much energy does their pushing contribute, in eV?", 29.8, "eV", "Compare 2 × 54.4 with 24.6 + 54.4.", "108.8 − 79.0 = 29.8 eV, which isn't a small correction. Our cheat works because most of it can be included in the average. What the average misses is only about 1 eV, though getting that last bit right takes long computer calculations."),
  read("The third electron",
    "Lithium has three electrons and a nucleus with charge 3. The first two fill the 1s cloud. There's no room in it for the third, so that one has to go to level 2.",
    said({ kind: "free", shows: "A cut through a lithium atom, with sizes in proportion. A tiny nucleus, close around it a small round cloud with two electrons, and far outside a wide pale shell, about ten times as far out, in which the third electron is mostly found", parts: [
      { line: [...Array.from({ length: 61 }, (_, i) => around(5.6, 6 * i)), ...Array.from({ length: 61 }, (_, i) => around(3, -6 * i))], closed: true, fill: true, tone: "gold", weight: "none", name: "third" },
      { circle: [0, 0], r: 0.75, fill: true, tone: "blue", weight: "thin", name: "inner" }, { dot: [0, 0], size: 0.8, tone: "orange", name: "nucleus" },
      { text: "two electrons", at: [0, 1.35], tone: "blue", name: "inner" }, { text: "charge 3", at: [0, -1.4], tone: "orange", name: "nucleus" }, { text: "the third", at: [0, 4.35], tone: "gold", name: "third" }] }),
    "That puts it far from the center, in the pale ring of the drawing. In hydrogen, level 2 is already about four times as far out as level 1, and here the two inner electrons are pulled in nearly three times closer as well. So most of the time the third electron has both of the others inside it, and they cancel two of the three charges of the nucleus. It should be easy to remove.",
    "How easy? Make an estimate before you look at the measured value."),
  number("Suppose the two inner electrons of lithium hid exactly two of the three charges, all the time. The outer electron, in level 2, would then feel a single charge, as in hydrogen. How many eV would it take to remove it?", 3.4, "eV", "Level n of hydrogen lies at −13.6 eV ÷ n².", "13.6 ÷ 4 = 3.4 eV. The measured value is 5.4 eV, which is still small, and lithium does give this electron away easily. But it's more than 3.4, so the electron must sometimes feel more than a single charge. Where does that happen?"),
  read("Down the second row",
    "It happens close to the nucleus. Level 2 has one s state and three p states, and in hydrogen they all have the same energy. In lithium they don't.",
    "An s electron sometimes dives through the inner cloud, right down to the nucleus, where it feels the full charge. That's where the extra energy comes from. A p electron is hardly ever that close, because its cloud starts out as r and is zero at the center. So 2s ends up lower than 2p, as you can see on the right in the drawing, and lithium's third electron, the blue arrow, goes into 2s.",
    { kind: "levels", columns: ["hydrogen", "lithium"], levels: [{ energy: -3.4, label: "", name: "both", column: 0 }, { energy: -5.4, label: "2s", column: 1, holds: 1 }, { energy: -3.54, label: "2p", column: 1 }], joins: [[0, 1], [0, 2]], also: [{ text: "2s and 2p", at: [1.15, 4.92] }] },
    "Next comes beryllium. Its fourth electron joins the third in 2s, since there's room for two. The nucleus has one more charge, and an electron in the same shell doesn't shield much of it, so the electrons are held tighter, at 9.3 eV.",
    "Boron's fifth electron finds 2s full, so it has to start 2p. That state is higher, and the energy needed to remove the electron falls back to 8.3 eV."),
  read("From boron to neon",
    "From boron to neon the 2p states fill up. There are three clouds with room for two spins each, so that's six electrons. With each new atom the nucleus gets one more charge. The new electron does little to shield it, because electrons in the same shell are all about equally far out and rarely get between each other and the nucleus. So the electrons are held tighter and tighter, until it takes 21.6 eV to remove one from neon.",
    { kind: "pair", names: ["Nitrogen", "Oxygen"], left: places([1, 1, 1]), right: places([2, 1, 1]), alt: "Two pictures to compare. The three 2p clouds, along x, y and z, are drawn as three short lines, and each electron as an arrow for its spin. Nitrogen has one electron on each line. Oxygen has two electrons with opposite spins on the first line and one on each of the others." },
    "There's one small dip on the way, at oxygen. Nitrogen's three p electrons can each have a cloud to themselves, which keeps them out of each other's way. Oxygen's fourth, one of the two in the x cloud, has to share, and its partner pushes on it. That makes it a little easier to remove.",
    "Fluorine is one electron short of a full shell. It has an empty place where the pull of the nucleus is strong, so it grabs an electron wherever it can. Neon's shell is full. And the next element, sodium, has to start the third shell with a single electron outside all the full ones, just like lithium. So the whole story starts over."),
  graph("Who dives deepest?", "These are the three kinds of state in hydrogen's third level. In a big atom, the inner electrons would fill the first little stretch of the axis. Change how far in you look.", "nearcore", "The 3s electron has a small bump close to the nucleus, the 3p electron has less there, and the 3d electron has almost nothing. So in a big atom the 3s electron feels the full charge of the nucleus more often. That puts 3s below 3p, and 3p below 3d."),
  ask("In hydrogen the 2s and the 2p state have the same energy. Why is 2s lower in lithium?", 0, [["An s electron gets inside the inner cloud and feels more of the nucleus", "Right. The inner electrons shield the nucleus only from an electron that stays outside them."], ["The s cloud is smaller, so it holds fewer electrons and lies lower", "It does hold only two electrons instead of six, but that doesn't set its energy. What matters is how strong a pull one electron feels."], ["Spinning around the nucleus makes p electrons lighter", "Their mass is the same. What's different is how often they get close to the nucleus."]]),
  graph("The staircase of the elements", "This is the energy needed to remove one electron from an atom, for every element from hydrogen to krypton. Step through them. In the readout, 2p³ means three electrons in the 2p clouds.", "takeone", "The peaks are at 2, 10, 18 and 36. Those are helium, neon, argon and krypton, the gases that hardly react with anything. Right after each peak comes a deep drop, at 3, 11 and 19: lithium, sodium and potassium, soft metals that easily give one electron away. The pattern repeats, and that's why the periodic table has columns."),
  read("It gets untidy",
    "By argon, with 18 electrons, 3s and 3p are full. The first shell has 2, the second has 8, and the third has 2 + 6. You'd expect 3d to come next, with its five clouds and 10 places.",
    "But a d electron stays away from the nucleus, and the 18 inner electrons shield nearly all of the charge from it. A 4s electron is farther out most of the time, but now and then it dives all the way in, and what it gains there is more than what it loses by being far out. So 4s ends up lower than 3d, even though it belongs to the next shell. The drawing compares hydrogen with potassium: 3d hardly moves, while 4s drops far below it.",
    { kind: "levels", columns: ["hydrogen", "potassium"], levels: [{ energy: -1.51, label: "", name: "3d", column: 0 }, { energy: -0.85, label: "", name: "4s", column: 0 }, { energy: -1.67, label: "3d", column: 1 }, { energy: -4.34, label: "4s", column: 1, holds: 1 }], joins: [[0, 2], [1, 3]], also: [{ text: "4s", at: [1.15, 4.95], name: "4s" }, { text: "3d", at: [1.15, 3.93], name: "3d" }],
      alt: "Levels of energy at their true heights, for hydrogen on the left and for the last electron of potassium on the right. In hydrogen 4s lies a little above 3d. In potassium 3d is nearly where it was, but 4s has dropped far below it, and the last electron sits there." },
    "So the last electron of potassium, the blue arrow, goes into 4s, and calcium's last one joins it there. That's why the third row of the table has 8 elements and not 18."),
  read("Filled from the inside",
    "As we go on, the nucleus keeps gaining charge. From scandium on it pulls the 3d electrons in so strongly that 3d drops a little below 4s, and now 3d gets filled, inside the 4s cloud.",
    "If 3d is lower, why don't the two 4s electrons drop into it too? The 3d clouds are small, and electrons crowded together in them push each other hard, so it costs less energy to leave two outside. It's a close call, though. Chromium and copper each move one electron from 4s to 3d.",
    "What other atoms run into is the outside of an atom, and these ten metals, from scandium to zinc, all have nearly the same outside, with two 4s electrons or one. That's why iron, cobalt and nickel are so much alike.",
    "After that 4p fills, up to krypton. Farther along come the 4f states, seven clouds with room for 14 electrons, buried deep inside the atom. They give us fourteen metals that are hard to tell apart."),
  work("How long are the rows?", [
    "Now we can answer the question we started with, and explain the shape of the periodic table. An s state has room for 2 electrons, p for 6, d for 10 and f for 14. The dashed line in the drawing is the outline of the table, and we'll fill it in row by row.",
    said({ kind: "free", shows: "The outline of the table of elements, with seven rows. Row 1 has two places for s, one at each end. Rows 2 and 3 have 2 places for s on the left and 6 for p on the right, 8 in all. Rows 4 and 5 have 10 places for d between them, 18 in all. Rows 6 and 7 have 14 more for f, 32 in all", parts: [
      { line: [[0, 0], [1, 0], [1, -2.3], [2, -2.3], [2, -11.5], [16, -11.5], [16, -6.9], [26, -6.9], [26, -2.3], [31, -2.3], [31, 0], [32, 0], [32, -16.1], [0, -16.1]], closed: true, dash: true, weight: "thin", tone: "quiet", name: "outline" },
      ...tableRow(1, [[0, 1, "", "gold"], [31, 1, "", "gold"]], 2), ...tableRow(2, [lettered(S, "s"), lettered(P, "p")], 8), ...tableRow(3, [S, P], 8),
      ...tableRow(4, [S, lettered(D, "d"), P], 18), ...tableRow(5, [S, D, P], 18), ...tableRow(6, [S, lettered(F, "f"), D, P], 32), ...tableRow(7, [S, F, D, P], 32)] }),
  ], [
    ["First row: 1s, so 2", "That's hydrogen and helium. Helium sits at the far right because it belongs with the other gases that don't react.", point("+row1")],
    ["Second row: 2s and 2p, so 2 + 6 = 8", "Lithium to neon.", point("+row2")],
    ["Third row: 3s and 3p, so 8 again", "Sodium to argon. As we saw, 3d has to wait.", point("+row3")],
    ["Fourth and fifth row: 2 + 10 + 6 = 18", "First 4s, then 3d, which comes late, and then 4p. In the row after that it's 5s, 4d and 5p.", "Which states fill in the row from potassium to krypton?", point("+row4", "+row5")],
    ["Sixth and seventh row: 2 + 14 + 10 + 6 = 32", "Here the f states come in as well, two shells late.", point("+row6", "+row7")],
  ], "So the rows have 2, 8, 8, 18, 18, 32 and 32 elements. Those are the numbers from our count, 2, 8, 18 and 32, except that every one after the first shows up twice. There's no new law behind that. The levels lie close together, so small effects decide which one fills first, and you have to calculate to find out."),
  ask("Why are sodium and potassium so alike?", 2, [["They weigh nearly the same", "Potassium is much heavier, 39 compared with 23."], ["They have the same number of electrons, so they react alike", "Sodium has 11 and potassium has 19."], ["Both have one loosely held s electron outside full shells", "Right. Atoms meet at their outsides, and there the two are the same, 3s¹ and 4s¹."]]),
  work("Why molecules have corners", [
    "The clouds explain more than the table. Since p clouds point in certain directions, chemical bonds do too. A bond is two electrons with opposite spins shared by two atoms, and in the lesson “Two states are everywhere” we saw why sharing lowers the energy. So what shape should water have, H₂O?",
    said({ kind: "free", shows: "An oxygen nucleus in the middle and two of its p clouds: one dumbbell lies along x, the other stands along y. A hydrogen atom sits at the right end of the first and another at the upper end of the second, so the lines to them make a right angle", points: { O: [0, 0], X: [3.75, 0], Y: [0, 3.75] }, parts: [
      ...[1, -1].flatMap((sign): Part[] => [{ line: cloudLine(0.6).map(([s, a]): Place => [sign * a, s]), closed: true, fill: true, tone: "blue", weight: "thin", name: "x" }, { line: cloudLine(0.6).map(([s, a]): Place => [s, sign * a]), closed: true, fill: true, tone: "gold", weight: "thin", name: "y" }]),
      { line: "O X", tone: "ink", name: "angle" }, { line: "O Y", tone: "ink", name: "angle" }, { angle: "X O Y", name: "angle" }, { dot: "O", size: 1.6, label: "O", plain: true, side: "below", name: "oxygen" },
      { text: "x", at: [-3.9, 0], tone: "blue" }, { text: "y", at: [0, -3.95], tone: "gold" },
      { circle: "X", r: 0.52, fill: true, tone: "orange", label: "H", plain: true, side: "in", name: "hydrogens" }, { circle: "Y", r: 0.52, fill: true, tone: "orange", label: "H", plain: true, side: "in", name: "hydrogens" }] }),
  ], [
    ["Oxygen has four electrons in its three p clouds", "It has eight altogether, with two in 1s and two in 2s, which leaves four for 2p."],
    ["One cloud is full, and in the two others there is a single electron", "That keeps them as far out of each other's way as possible. The drawing shows the two clouds with a single electron. The full one points straight at you.", point("x", "y")],
    ["Each single electron can pair up with the electron of a hydrogen atom", "A full cloud has no room for another electron, so there are exactly two bonds. That's why it's H₂O and not H₃O.", "How many bonds can oxygen make?", point("+hydrogens")],
    ["The two clouds stand at right angles, say one along x and one along y", "Each hydrogen sits at the end of a dumbbell, because that's where the clouds overlap most.", point("x", "y", "hydrogens", "+angle")],
  ], "So water should be a bent molecule with an angle of 90°."),
  read("Wider than it should be",
    "It is bent, but the angle is 104.5°. Why is it wider? One reason is that the hydrogens have partly given up their electrons, so they're partly bare charges, and they push each other apart.",
    "We can test that idea. If oxygen were replaced by a bigger atom, the hydrogens would be farther from each other and push less, so the angle should be closer to 90°. Sulfur is right below oxygen in the table, so its outside is the same, and in hydrogen sulfide, H₂S, the angle is 92°."),
  read("Three bonds, four bonds",
    "The same reasoning works for oxygen's neighbors. Nitrogen has three single p electrons, along x, y and z, so ammonia has three bonds and is shaped like a low pyramid, with angles of about 107°.",
    "Carbon does something more interesting. It has only two single p electrons, so you'd expect two bonds, but it makes four. It lifts one of its s electrons and mixes the s cloud with the three p clouds, which gives four equal clouds that point to the corners of a tetrahedron, 109.5° apart. That costs some energy, but four bonds instead of two more than pay for it. In the drawing the carbon sits in the middle of a cube, and its bonds go to four of the eight corners.",
    said({ kind: "free", shows: "A carbon atom in the middle of a cube. Four bonds lead to four of the eight corners, so that no two of these corners share an edge. The angle between any two bonds is 109.5 degrees", view: { turn: 24, lift: 17 }, points: { C: [0, 0, 0], a: [-1, -1, 1], b: [1, 1, 1], c: [1, -1, -1], d: [-1, 1, -1] }, parts: [
      ...cubeEdges.map((edge): Part => ({ line: edge, dash: true, tone: "quiet" })), ...["d", "b", "c", "a"].map((corner): Part => ({ line: `C ${corner}`, tone: "blue", weight: "thick", name: "bonds" })),
      { angle: "a C b", label: "109.5°", tone: "orange" }, ...["d", "b", "c", "a"].map((corner): Part => ({ dot: corner, size: 2.2, tone: "gold", name: "corners" })), { dot: "C", size: 2.8, tone: "orange", name: "carbon" }] }),
    "Put another carbon at the end of each bond, give it four bonds of its own, and keep going, and you have a diamond.",
    "Oxygen does some of this mixing too, and calculations show that it widens the angle in water at least as much as the push between the hydrogens. So our simple story about water is only part of the truth."),
  read("What the bend does",
    "The bend in water has big consequences. Oxygen pulls the shared electrons toward itself, as the blue arrows show. If water were a straight molecule, the two pulls would point in opposite directions and cancel. But it's bent, with both hydrogens on the same side, so the pulls add up to the orange arrow. That leaves the oxygen end a little negative and the hydrogen end a little positive.",
    compare(["Straight", "Bent"], molecule(180), molecule(104.5)),
    "That's why water dissolves salt. Its ends turn toward the charged atoms in the salt and pull them loose. It's also why ice floats. In ice, each molecule holds on to its neighbors with its plus and minus ends, and that makes an open framework with a lot of empty space in it. When ice melts, the framework collapses, so the water is denser than the ice."),
  ask("What stops all of the electrons in gold from going into the lowest state?", 1, [["They repel one another and keep each other out", "They do repel, but that wouldn't be enough. With 79 charges in the nucleus, they'd all still crowd into a tiny ball."], ["No two electrons can be in the same state", "Right. Two fit into the lowest cloud, one for each spin, and the others have to go higher. The whole periodic table is built on that."], ["There is no room in space", "Atoms are mostly empty. What's taken is the state, not the space."]]),
], [
  "In hydrogen, a wave that dies away far from the nucleus exists only at the energies −13.6 eV/n².",
  "Electrons in atoms are clouds, not planets. The s clouds are round, and only s electrons really reach the nucleus.",
  "The shape of a cloud over the directions depends only on l and m, and it's the same for any round pull.",
  "Level n has the values l = 0 up to n − 1. That makes n² clouds, with room for two electrons in each.",
  "In bigger atoms the electrons shield the nucleus from each other. States with small l dive inside the others, so they lie lower.",
  "Shells fill one after another, so the outermost electrons repeat, and the chemistry repeats with them.",
  "The p clouds point in certain directions, and that gives molecules like water their angles.",
]);
