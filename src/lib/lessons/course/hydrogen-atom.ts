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

export const LESSON = lesson("hydrogen-atom", "Hydrogen and the table of elements", "Why does the periodic table have its shape?", "Solve the hydrogen atom step by step, learn what electron clouds look like, and see how the exclusion principle builds the table of elements.", 187, [
  read("Four colored lines",
    "Send an electric current through thin hydrogen and look at the glow through a prism. You do not see a rainbow. You see a few sharp lines: red, blue-green and two violets. Why just these?",
    "Light comes in portions, the photons, and a color tells how much energy one of its photons carries. So a few sharp colors mean that the atom gives away only a few exact amounts of energy. If it could give away any amount, it would glow in all colors, like a hot wire.",
    "In 1885 a Swiss schoolteacher, Johann Balmer, found a short formula for the colors by trying out numbers. In 1913 Niels Bohr got the formula from a clever guess about orbits. The energies of the atom are −13.6 eV ÷ n², with n = 1, 2, 3 and so on, and each line is a jump between two of them. (An electronvolt, eV, is the energy one electron gains from 1 volt. The minus sign means that the electron is bound.)",
    { kind: "levels", levels: [{ energy: -3.4, label: "2: −3.4 eV", name: "2" }, { energy: -1.511, label: "3" }, { energy: -0.85, label: "4: −0.85 eV", name: "4" }], jumps: [{ from: 2, to: 0, light: "2.55 eV" }] },
    "Take the second line. Level 4 lies at −13.6 ÷ 16 = −0.85 eV and level 2 at −13.6 ÷ 4 = −3.4 eV. A drop from 4 to 2, the orange arrow in the sketch, sets 2.55 eV free, and that is a blue-green photon. (Level 1 lies far below the sketch.) But nobody could say why the guess worked."),
  read("An atom that can be solved",
    "In 1926 Erwin Schrödinger put the pull of a proton into his equation, and the same energies came out. He did not need a special rule about orbits.",
    "One electron and one proton: this is an atom that can be solved exactly, and we will do it here. To solve it means to find every state that its electron can be in. For each state we want its energy, and its wave, which tells where the electron may be found.",
    "From it we will then climb to iron and gold, by filling the states with more and more electrons."),
  read("Write it down",
    "We make it as simple as we can. The proton is 1836 times heavier than the electron, so we let it stand still. (Each pulls the other equally hard, but the heavy one hardly moves.) We forget about spin for now, because the magnetic forces it brings are tiny. What is left is an electron at the distance r from a point that pulls it.",
    { kind: "curves", x: [0, 4.6], y: [-2.35, 0.32], names: ["", "electric energy"], curves: [{ of: "-1/x", from: 0.43 }], marks: [{ x: 2, name: "r", drop: ["r", "−e²/r"] }, { x: 1, name: "half", drop: ["½ r", "−2e²/r"] }], also: [{ text: "distance", at: [3.8, 0.17] }] },
    "Its electric energy is −e²/r, where e² stands for the charge squared with the electric constant already in it. Why the minus sign? We count from zero, the level line in the sketch, when the two are endlessly far apart. Closer in, the electron has less than that, because it would take work to pull it out again. At half the distance the energy lies twice as deep. Compare the two dots."),
  read("A state that keeps its shape",
    "We look for states of definite energy E. In them the wave ψ (psi) keeps its shape and only its phase turns: the arrows at all places go around together at the same rate, like the hands of many equal clocks. The length of an arrow never changes, so the chance |ψ|² to find the electron at a place never changes either. That is why an atom can be left alone for a billion years and still look the same.",
    "For such a state Schrödinger's equation says",
    "−(ħ²/2m) ∇²ψ − (e²/r) ψ = E ψ",
    "You had it in the lesson “The wave function”, with V for the potential energy. Now V is the pull of the proton, −e²/r."),
  work("What the equation says", ["In words: energy of motion plus electric energy is the total energy, at every place. Let us find these three in the line, from the right to the left. (There m is the mass of the electron, and ħ is Planck's constant divided by 2π.) The sketch shows two waves for the third part, a long one and a short one.",
    compare(["A long wave", "A short wave"], crest(1), crest(2), true)], [
    ["E ψ is the total energy", "One number E, the same at every place, times the wave at that place."],
    ["−(e²/r) ψ is the electric energy", "This one does change from place to place. Close to the proton it lies very deep."],
    ["∇²ψ tells how sharply the wave is bent", "The sign ∇² (say “del squared”) measures how much ψ at a point differs from its average just around it. On the top of a crest all the neighbors are lower, so ∇²ψ is negative there. The purple piece shows how far their average lies below the crest.", point("left.crest", "left.neighbors", "left.lower")],
    ["−(ħ²/2m) ∇²ψ is the energy of motion", "A sharply bent wave has a short wavelength, so a large momentum. In the short wave the purple piece is much longer. Bending is what motion looks like in a wave. And the minus sign turns the negative number at a crest into a positive energy.", "What has the bending of a wave to do with motion? And why does a minus sign stand in front?", point("right.wave", "right.crest", "right.neighbors", "right.lower")],
  ], "The equation does not hold for just any wave and any E. We have to find pairs that belong together: a wave, and the energy that goes with it."),
  read("Units made for this atom",
    "The letters ħ, m and e make every line long. We can get rid of them by measuring with rulers that fit the atom.",
    "In an earlier lesson we found the natural size of this atom, ħ²/(m e²) = 0.053 nm, and its natural energy, 13.6 eV. From now on we measure all distances and energies in these two units. So r = 2 means 0.106 nm. Then ħ, m and e disappear from the page:",
    "−∇²ψ − (2/r) ψ = E ψ",
    "The 2 is there because at a distance of one unit the electric energy is −27.2 eV, which is two units of energy. In front of the first term only a 1 is left. There stood ħ²/2m, and measured with these rulers that is just one unit. An answer of E = −1 now means −13.6 eV."),
  work("Going deeper: Where ħ, m and e have gone", ["We put the new units into the old equation, one term after the other. Write a for 0.053 nm. The distance is now r times a, where r is a plain number."], [
    ["∇² brings a factor 1/a²", "A slope is a change divided by a distance. The bend is the slope of a slope, so it is divided by a distance twice."],
    ["ħ²/(2m a²) = 13.6 eV, one unit of energy", "This is what stands in front of the first term now. Check it with numbers: ħ²/2m is 0.0381 eV nm², as in the lesson on the wave function. Divide by 0.053 twice, and you have 13.6 eV."],
    ["e²/a = 27.2 eV, two units of energy", "Now the electric term. In electronvolts and nanometers e² is 1.44, and 1.44 ÷ 0.053 = 27.2.", "How large is the electric energy at a distance of one unit?"],
    ["At the distance r it is −2/r units", "Twice as far away, half as much."],
    ["−∇²ψ − (2/r) ψ = E ψ", "Every term now counts units of 13.6 eV, so we need not write them."],
  ]),
  read("First, the round ones",
    "Start with the simplest clouds, those that look the same from all sides. Then ψ depends only on the distance r. One number instead of three: that is a great help.",
    "There is a trick that makes the equation easier, and you know it from the round waves of light. Do not look at ψ itself but at u = r ψ, distance times wave.",
    "What does u mean? A shell far out has more room than one close in. Its area is 4π r². And |ψ|² is a chance per volume. So the chance to find the electron in a thin shell goes as 4π r² × |ψ|², and that is 4π u². So where u is large, the electron is often found at that distance, all directions taken together.",
    "And why is it easier? Because the equation for u runs along a single line. To see that, we need ∇²ψ for a round wave."),
  read("The bend as a flow",
    "We did this in the lesson “Waves in empty space”. Here it is once more, for everything that follows stands on it.",
    "Take the slope of ψ as if it were a flow. Then ∇²ψ tells how much more flows out of a small region than flows in. It is the same ∇² as before. In a hollow of the wave all the neighbors lie higher. So the slope points outward on all sides, as the orange arrows do, more flows out than in, and ∇²ψ is positive. On a hill the arrows all point in, and it is negative.",
    compare(["In a hollow", "On a hill"], bowl(1), bowl(-1)),
    "Our region is a thin round shell. Something comes in through its inner wall, and something goes out through its outer wall. We want the difference, for each bit of room in the shell."),
  work("What ∇² does to a round wave", ["How much flows through one wall, and how does it change from one wall to the next? In the sketch the shell is cut through the middle. The blue arrows come in through the inner wall, and the orange ones go out through the outer wall.",
    said({ kind: "free", shows: "A thin round shell, cut through the middle. Eight blue arrows come in through its inner wall, at the distance r from the center, and eight longer orange arrows go out through its outer wall", points: { O: [0, 0], wall: around(1.7, 22.5) }, parts: [
      { line: [...Array.from({ length: 61 }, (_, i) => around(2.4, 6 * i)), ...Array.from({ length: 61 }, (_, i) => around(1.7, -6 * i))], closed: true, fill: true, tone: "gold", weight: "none", name: "shell" },
      { circle: "O", r: 2.4, tone: "gold", name: "shell, out" }, { circle: "O", r: 1.7, tone: "gold", name: "shell, in" },
      ...Array.from({ length: 8 }, (_, i): Part[] => [{ arrow: [around(1.45, 45 * i), around(1.95, 45 * i)], tone: "blue", name: "in" }, { arrow: [around(2.12, 45 * i), around(2.92, 45 * i)], tone: "orange", name: "out" }]).flat(),
      { line: "O wall", tone: "ink", weight: "thin", label: "r" }, { dot: "O" },
    ] })], [
    ["Outward through a sphere of radius r goes 4π r² × (slope of ψ)", "The slope is what flows through each bit of the sphere, and the sphere has the area 4π r².", point("r", "in")],
    ["slope of ψ = (slope of u)/r − u/r²", "ψ is u times 1/r. In a product, let one factor change while the other waits, then the other way around, and add. The slope of 1/r is −1/r²."],
    ["r² × (slope of ψ) = r × (slope of u) − u", "Multiply by r². The 4π comes back at the end."],
    ["For each small step outward this grows by r × (slope of the slope of u)", "That is the difference between the two walls. The rule for products again: the part r × slope of u changes by slope of u and by r × slope of the slope. The part −u changes by −slope of u. So two pieces cancel.", "The slope of u comes up twice, once with plus and once with minus. What does that do?", point("in", "out")],
    ["∇²ψ = (1/r) × (rate of change of the slope of u)", "Put the 4π back, and divide by the room in the shell, 4π r² for each bit of thickness. The 4π cancels, and r divided by r² is 1/r.", point("shell")],
    ["A test: ψ = r² gives 6", "r² is x² + y² + z², and each of these bends by 2. So ∇²ψ must be 6. With the rule: u is r³, its slope is 3r², and the slope of that is 6r. Divide by r, and it is 6."],
  ]),
  read("A short name",
    "The rate of change of the slope will come up in nearly every line from now on. We call it the bending. (In the lesson on the wave function it was called the curvature.) Where it is positive, the curve is bent like a bowl, and where it is negative, like a hill.",
    "So for a round wave ∇²ψ is 1/r times the bending of u. Now put this into the equation of the atom."),
  work("The equation along a line", ["We have u = r ψ, so we may write u/r for ψ. We want an equation in which only u is left."], [
    ["−∇²ψ − (2/r) ψ = E ψ", "This is where we stand."],
    ["−(1/r) × (bending of u) − (2/r) × (u/r) = E × (u/r)", "For ∇²ψ we write what we just found, and u/r for ψ."],
    ["−(bending of u) − (2/r) u = E u", "Multiply the whole equation by r. There was one factor 1/r too many in every term, and now it is gone."],
    ["rate of change of the slope of u = −(E + 2/r) u", "Leave the bending alone on the left, bring the pull to the right, and turn all the signs around."],
  ], "What is left is a wave along a single line, like the electron in a trap."),
  read("A rule for drawing",
    "Read it like this. E + 2/r is the energy of motion that the electron has at the distance r, in our units. For E is the whole energy and −2/r is the electric part. Take the electric part away from the whole, and the motion is left. Say E is −¼, the dotted line in the sketch. Then at r = 2 it is −¼ + 1 = ¾, the purple arrow. At r = 8 it is −¼ + ¼ = 0, and there the two lines cross. Farther out it is negative.",
    { kind: "curves", x: [0, 12], y: [-1.45, 0.25], names: ["", "energy"], curves: [{ of: "-2/x", from: 1.38, label: "−2/r", tone: "blue" }], levels: [{ y: -0.25, label: "E", tone: "orange", from: 0, to: 12 }], ticks: { x: [[2, "2"], [8, "8"]] }, also: [
      { line: [[8, -0.25], [8, -1.45]], dash: true, tone: "quiet" }, { dot: [8, -0.25], size: 1.3 }, { arrow: [[2, -1], [2, -0.25]], tone: "purple", label: "¾", name: "motion" }, { text: "r", at: [11.8, 0.1] },
      { text: "u swings", at: [5.6, -1.05] }, { text: "u bends away", at: [10.2, -1.05] }] },
    "Where it is positive, the curve bends back toward zero, and the wave swings. Say u is above the line. Then the right side is negative, so the slope gets smaller and smaller. The curve levels off, turns down and comes back to the line. Below the line everything is the other way around.",
    "Where it is negative, far out, the curve bends away from zero. Above the line the slope now grows and grows. Even a curve that comes down may be turned around and shoot up again."),
  read("Where the curve begins",
    "To draw the curve we need a place to begin. Since u = r ψ, and ψ has no reason to be endless at the center, u must be zero at r = 0.",
    "And how steeply does it start? That only sets how tall the whole curve is. Make u twice as tall everywhere, and both sides of the rule double, so it still holds. So we may pick any slope.",
    "Now choose an energy, start at the nucleus, and let the equation tell you how to go on, one small step after the other."),
  work("Draw the first steps by hand", ["Let us do three steps for E = −1, each 0.1 long. We begin at height 0 with the slope 1. The dotted line in the sketch keeps this slope all the way, as if nothing bent the curve.",
    { kind: "curves", x: [0, 0.35], y: [0, 0.35], names: ["r", "u"], curves: [{ of: "x", name: "slope 1", tone: "quiet", dash: true }], ticks: { x: [[0.1, "0.1"], [0.2, "0.2"], [0.3, "0.3"]] }, also: [
      { text: "slope 1", at: [0.262, 0.312], tone: "quiet", name: "slope 1" },
      { line: [[0, 0], [0.1, 0.1]], tone: "orange", weight: "thick", name: "first" }, { line: [[0.1, 0.1], [0.2, 0.18]], tone: "orange", weight: "thick", name: "second" }, { line: [[0.2, 0.18], [0.3, 0.241]], tone: "orange", weight: "thick", name: "third" },
      { dot: [0, 0], size: 1.3, name: "start" }, { dot: [0.1, 0.1], label: "0.1", side: "above", size: 1.3, name: "first" }, { dot: [0.2, 0.18], label: "0.18", side: "below", size: 1.3, name: "second" }, { dot: [0.3, 0.241], label: "0.241", side: "below", size: 1.3, name: "third" }] }], [
    ["At r = 0 the bending is −2", "Here 2/r is endless and u is zero. But close to the center u is as good as r, because the slope is 1. So (2/r) × u is 2, and E × u is nothing.", point("start", "slope 1")],
    ["At r = 0.1: height 0.1, slope 0.8", "Height: slope times step, 1 × 0.1. Slope: it changes by bending times step, −2 × 0.1, so 1 becomes 0.8.", point("+first")],
    ["Bending there: −(−1 + 20) × 0.1 = −1.9", "Now use the rule. 2/r is 2 ÷ 0.1 = 20, and u is 0.1.", point("first")],
    ["At r = 0.2: height 0.18, slope 0.61", "The height grows by 0.8 × 0.1. The slope falls by 1.9 × 0.1.", "Do the next step yourself: what are the height and the slope?", point("+second")],
    ["At r = 0.3: height 0.241, slope 0.448", "The bending at 0.2 is −(−1 + 10) × 0.18 = −1.62. So the slope falls by 0.162, and the height grows by 0.61 × 0.1.", point("+third")],
  ], "The curve rises, but less and less. This is all the computer does, only with much smaller steps. For every energy you get a curve. Does that mean that every energy is allowed? You know this game from the electron in a trap. Try it with the pull of a proton."),
  graph("Try an energy", "The curve is what the equation draws for the energy you choose. Look for energies at which it dies away to zero on the right instead of running off.", "fitwave", "Nearly every energy fails. The curve swings, then runs off up or down, and it would mean that the electron is almost surely endlessly far away. That is no atom. It dies away only at −13.6 eV, at −3.4 eV and close to −1.5 eV. And look at the number in the readout: it is 1, 2 and 3 there."),
  ask("What is wrong with an energy of −10 eV for hydrogen?", 1, [["The equation has no solution for it", "It has one. You have just drawn it. The trouble is what the solution does far out."], ["Its wave grows without end far from the nucleus, so it does not describe an electron in an atom", "Right. Only at special energies do the inner part, which swings, and the outer part, which dies away, fit together."], ["The electron would fall into the proton", "It is higher than the lowest level, −13.6 eV, so falling in is not the point. There is just no wave that fits."]]),
  read("A recipe for the wave",
    "Let us see where the 1, 2, 3 come from. The computer can only try one energy after the other. We want to find all the good ones at once, with a pencil.",
    "The plan has three steps. First we look far out, where the equation gets simple, and find a curve that is right there. Then we multiply it by a second curve that repairs it closer in. And then we ask the equation what this second curve must be."),
  work("Far away from the nucleus", ["At a distance of 1000 units 2/r is only 0.002. So far out, 2/r is as good as zero, and we leave it away. We hope for a curve that dies away, like the blue one in the sketch.",
    { kind: "curves", x: [0, 3.4], y: [0, 1.1], names: ["r", "u"], curves: [{ of: "exp(-x)", label: "e^(−αr)", tone: "blue", name: "dying" }, { of: "0.03 exp(x)", label: "a little e^(αr)", tone: "gold", name: "growing" }, { of: "exp(-x) + 0.03 exp(x)", label: "both", tone: "orange" }] }], [
    ["bending of u = −E u", "This is our rule for drawing without the pull."],
    ["α² = −E, so bending of u = α² u", "E is negative for a bound electron, so −E is positive, and a positive number has a root. We call the root α (alpha)."],
    ["Slope of e^(−α r): −α times itself", "This is what the number e is good for. A curve e^(something × r) has a slope of that something times its own height.", point("dying")],
    ["Bending of e^(−α r): α² times itself", "The slope of the slope brings another −α. And −α times −α is α².", "What do you get if you take the slope once more?", point("dying")],
    ["So u = e^(−α r) fits", "The equation is solved by a dying curve e^(−α r), with α² = −E. And α says how fast it dies.", point("dying")],
    ["But e^(α r) fits too", "α times α is α² as well. This curve grows without end. Mix a little of it into the dying one, and in the end it wins: that is the orange curve.", point("dying", "+growing", "+both")],
  ], "Every curve that fits far out is a mixture of these two. (A curve is fixed once you know its height and its slope at one place, and with the right amounts of the two you can make any height and any slope.) With nearly every energy some of the growing one is in it. This is what you saw running off. We must find the energies at which only the dying one is left."),
  read("The part that repairs it",
    "Closer in the dying curve is not exact, so multiply it by another curve g, and write g as a sum of powers of r with unknown numbers in front:",
    "u = e^(−α r) × g, with g = a₁ r + a₂ r² + a₃ r³ + …",
    "Why a sum of powers? Because you can build nearly any smooth curve in this way. The first term is a straight line. A bit of r² bends it, and a bit of r³ changes the bending on the way. How much of each we need, a₁, a₂, a₃, we do not know yet. The equation must tell us.",
    "And why is there no plain number at the front, without any r? Because u must be zero at r = 0."),
  work("Put it into the equation", ["For the equation we need the bending of u = e^(−α r) × g. In a product both factors change, so we use the rule for products twice."], [
    ["slope of u = e^(−α r) × (slope of g − α g)", "Let g change while e^(−α r) waits: that gives the slope of g. Then let e^(−α r) change while g waits: that gives −α g. The factor e^(−α r) stands in both, so we write it once in front."],
    ["bending of u = e^(−α r) × (bending of g − 2α × slope of g + α² g)", "The same once more, with the bracket in place of g. Let the bracket change: bending of g − α × slope of g. Then let e^(−α r) change, and that is −α times the bracket: −α × slope of g + α² g. Add them up."],
    ["bending of g − 2α × slope of g + α² g = −E g − (2/r) g", "On the right side of our rule stands −(E + 2/r) u. Now e^(−α r) stands in front of everything, on both sides, and it is never zero. So we can drop it."],
    ["α² g cancels against −E g", "They are the same thing, for we chose α² = −E. That is what the dying curve was good for: it has taken care of the energy.", "Compare the last term on the left with the first one on the right. What do you notice?"],
    ["bending of g − 2α × (slope of g) + (2/r) g = 0", "Bring the pull to the left. This is what is left."],
  ]),
  read("What is left to do",
    "Keep one thing from this, for it will come back. The bending of a product has three parts: the first factor bends, the second factor bends, and there is twice slope times slope. Here they were α² g, the bending of g and −2α × slope of g. The first has gone, and with it the energy, which now hides in α.",
    "Now we put the sum of powers in and look at one power at a time. The slope of r^k is k r^(k−1), and its bending is k (k − 1) r^(k−2). (For r³ that is 3r² and 6r.)"),
  work("One power at a time", ["Let us do it first with g = a₁ r + a₂ r² + a₃ r³ and leave the rest for later."], [
    ["bending of g = 2 a₂ + 6 a₃ r + …", "A straight line does not bend. r² bends by 2, and r³ by 6r."],
    ["−2α × (slope of g) = −2α a₁ − 4α a₂ r − …", "The slopes are a₁, then 2 a₂ r, and so on. Each is multiplied by −2α."],
    ["(2/r) g = 2 a₁ + 2 a₂ r + …", "Dividing by r takes one r away from each term."],
    ["Each power must cancel by itself", "The sum must be zero at every distance. At r = 0 only the plain numbers are left, so they must make zero alone. Take them away, divide by r, and look at r = 0 again. So everything in front of one and the same power must cancel by itself.", "The three lines together must make zero at every distance, near and far. How can a sum of different powers do that?"],
    ["Plain numbers: 2 a₂ − 2α a₁ + 2 a₁ = 0, so a₂ = a₁ × (α − 1)", "These are the first terms of the three lines. If you know a₁, you know a₂."],
    ["In front of r: 6 a₃ − 4α a₂ + 2 a₂ = 0, so a₃ = a₂ × (4α − 2)/6", "These are the second terms. If you know a₂, you know a₃."],
  ]),
  read("Once for all of them",
    "Every number follows from the one before it. We could go on like this, from a₃ to a₄ and so on, but it would never end.",
    "Do it once for all of them instead. Take the power r^(k−1), where k may be any whole number, and write a for the number in front of r^k. Which terms of g end up at this power?"),
  work("All powers at once", ["We collect everything that stands in front of r^(k−1)."], [
    ["The slope of a r^k brings −2α k a", "The slope is k a r^(k−1), and the equation multiplies it by −2α."],
    ["The pull brings 2 a", "(2/r) × a r^k is 2 a r^(k−1). It has the same power."],
    ["The next number brings (k + 1) k from its bending", "The next number stands in front of r^(k+1). Bending takes away two powers, so it lands on r^(k−1) as well."],
    ["(next a) × (k + 1) k − 2α k a + 2 a = 0", "These must add up to zero. Nothing else has this power."],
    ["next a = a × 2(α k − 1)/(k (k + 1))", "Bring the two parts with a to the right side. There you have 2α k a − 2a, or a × 2(α k − 1). Then divide by k (k + 1)."],
    ["With k = 1: a₂ = a₁ × 2(α − 1)/2", "And that is a₁ × (α − 1), as before. With k = 2 you get (4α − 2)/6."],
  ]),
  read("Does every α work?",
    "That is a recipe. Pick α, begin with a₁ = 1, and work out as many numbers as you like. (Another a₁ would only make the whole curve taller.)",
    "But is every such curve a good wave? What counts is what it does far out, and there the high powers count most: at r = 100 each power is a hundred times the one before. So we must look at numbers far along the list, and compare them with a list that we know."),
  work("If the list never ends", ["The list that we know is the one for e^x."], [
    ["e^x = 1 + x + x²/2 + x³/6 + x⁴/24 + …", "Why this list? The curve e^x is its own slope. Take the slope of each term: x gives 1, x²/2 gives x, x³/6 gives x²/2. So the list, too, is its own slope."],
    ["There each number is 1/k times the one before", "½ is half of 1. A sixth is a third of ½. And 1/24 is a quarter of a sixth."],
    ["In e^(2α r) each number is 2α/k times the one before", "Put 2α r in the place of x. Then each new power brings one more factor 2α along."],
    ["Our recipe, far along: 2(α k − 1)/(k (k + 1)) ≈ 2α/k", "For a large k the −1 hardly counts, and k + 1 is nearly k. With α = 0.8 and k = 100 the recipe gives 0.0156, and 2α/k is 0.0160.", "Say k is 100. Which parts of the recipe can you forget?"],
    ["So g grows like e^(2α r)", "Far along each number is about 2α/k times the one before, and that is just how the powers of e^(2α r) go."],
    ["u grows like e^(−α r) × e^(2α r) = e^(α r)", "When you multiply powers of e, you add what stands above. That growth beats the dying curve."],
  ], "This is the running off that you saw. A list without an end brings the growing curve in."),
  read("The list must stop",
    "There is one way out: the list must stop. Look at the recipe again. Every number is the one before it, times something. So if this something is zero just once, the next number is zero, and then every number after it is zero.",
    "Then g is a short sum with a highest power, and the dying curve wins against any fixed power. Take r³ e^(−r) at r = 20. The power has grown to 8000, but e^(−20) is two billionths. The product is not even 0.00002.",
    "When does it stop? When α k − 1 = 0, that is, when α = 1/n for some whole number n. The last number is then the one in front of r^n. And since E = −α², we have E = −1/n² in our units, or",
    "E = −13.6 eV/n²",
    "That is Bohr's formula, and nobody put a whole number in. It came from asking that the wave stay near the atom, just as a string held at both ends has only certain tones."),
  read("And above zero?",
    "And if E is more than zero? Go back to the rule for drawing. The energy of motion is E + 2/r, and now it is positive everywhere, far out too. So the curve always bends back toward the line. Then the wave swings on forever and never runs off.",
    "So every energy is allowed. That is an electron which flies past the proton and is not bound."),
  work("Work one through: the light", ["An electron in hydrogen drops from level 2 to level 1. What light comes out?"], [
    ["Level 2 lies at −13.6 ÷ 4 = −3.4 eV and level 1 at −13.6 eV", "First the energy, because the light carries off just what the atom loses."],
    ["The difference is 10.2 eV", "13.6 − 3.4. The electron ends up so much deeper."],
    ["Light with an energy of 1 eV has a wavelength of 1240 nm", "Now the wavelength. A photon has the energy h f, Planck's constant times the frequency. A higher frequency means a shorter wave: twice the energy, half the wavelength. So energy times wavelength is always the same number, and it is 1240 if you count in eV and nm."],
    ["1240 ÷ 10.2 = 122 nm", "More energy means a shorter wave. So we divide.", "Do you have to multiply 1240 by 10.2, or divide it?"],
  ], "Your eye sees from about 400 to 700 nm. This light is far in the ultraviolet, and you see nothing of it."),
  read("Why just four",
    ladder(),
    "The other drops to level 1, on the left in the sketch, give still more energy, so you miss them too. And a drop that ends on level 3 gives at most 1.51 eV, which is infrared. (Level 3 lies at −13.6 ÷ 9 = −1.51 eV, and all the levels above it lie between that and zero. 1240 ÷ 1.51 is 821 nm.) Drops that end higher up give even less.",
    "Only drops that end on level 2 can be seen, the orange arrows, and of these only the first four, from the levels 3, 4, 5 and 6. The drop from 7 gives 3.12 eV. That makes 397 nm, just past the violet end of what your eye can see. All the higher ones crowd together between there and 365 nm.",
    "That is why there are just four colored lines."),
  number("An electron drops from level 3 to level 2. What is the wavelength of the light, in nanometers? (Light with an energy of 1 eV has a wavelength of 1240 nm, and more energy means a shorter wave.)", 656.5, "nm", "First the energy: 13.6 × (1/4 − 1/9). Then divide 1240 by it.", "13.6 × 0.1389 = 1.889 eV, and 1240 ÷ 1.889 = 656 nm. This is the red line of hydrogen. It colors the glowing clouds in photographs of the sky. The drops from 4, 5 and 6 to 2 give the blue-green line and the two violets."),
  work("Work one through: the wave", ["We know the energy of level 1. What does its wave look like? Now use the recipe.",
    { kind: "curves", x: [0, 5], y: [0, 1.12], names: ["r", ""], curves: [{ of: "exp(-x)", label: "dying curve", tone: "blue", name: "dying" }, { of: "x", label: "r", tone: "gold", name: "straight", to: 1.12 }, { of: "x exp(-x)", label: "u", tone: "orange", name: "u" }], marks: [{ x: 1, name: "one", drop: ["1", "0.37"] }] }], [
    ["For level 1, α = 1", "α is 1/n, and n is 1. So the dying curve is e^(−r).", point("dying")],
    ["a₁ = 1", "We may begin with any number. It only sets how tall the curve is."],
    ["a₂ = 1 × 2(1 × 1 − 1) ÷ (1 × 2) = 0", "Take k = 1 in the recipe."],
    ["All later numbers are 0 too", "Every later number is made from this one. So the list stops at once.", "What are a₃, a₄ and all the others?"],
    ["u = e^(−r) × r", "The dying curve times g, and of g only the first term is left. Close to the center the straight line r sets the height, and far out the dying curve does.", point("dying", "+straight", "+u")],
    ["ψ = e^(−r)", "Since u is r ψ, divide by r, and you have the wave itself. (A fixed number in front makes all the chances add up to 1. It does not change the shape.)", point("dying", "+one")],
  ], "In words: the wave is largest at the center, and for each 0.053 nm you go outward it falls to 37 percent of what it was. (That is e^(−1), or 1 ÷ 2.718.) That is the most common atom in the universe, on one line. Level 2 is your turn."),
  work("Going deeper: Does it really fit?", ["We took many steps to get here. So let us put u = r e^(−r) into the rule, bending of u = −(E + 2/r) u, and see if it is true. The energy should be E = −1."], [
    ["slope of u = e^(−r) − r e^(−r)", "The rule for products. First r changes, with the slope 1. Then e^(−r) changes, with the slope −e^(−r)."],
    ["bending of u = −2 e^(−r) + r e^(−r)", "Once more. The slope of e^(−r) is −e^(−r). The slope of −r e^(−r) is −e^(−r) + r e^(−r)."],
    ["The other side: −(−1 + 2/r) × r e^(−r)", "Put in E = −1 and u."],
    ["= r e^(−r) − 2 e^(−r)", "Multiply out. In the second part r cancels against 1/r."],
  ], "Both sides are the same, at every distance."),
  number("Use the recipe for level 2, where α = ½. Begin with a₁ = 1 and take k = 1 to get a₂. The list stops there, so u = e^(−r/2) × (r + a₂ r²). At which distance, apart from the center, is u zero? Give it in units of 0.053 nm.", 2, "units", "a₂ = 2 × (½ × 1 − 1) ÷ (1 × 2). Then ask when 1 + a₂ r is zero.", "a₂ = 2 × (−½) ÷ 2 = −½. So u = e^(−r/2) × r (1 − r/2), and it is zero at r = 2, or 0.106 nm. On that shell you never find the electron, though you find it both inside and outside. You have just worked out a real atom by hand."),
  read("Thick in the middle, yet seldom there",
    "The wave e^(−r) is largest at the center. Is the electron most often at the center, then? It depends on how you ask. Take many small boxes of the same size. The box right at the center has the best chance, for |ψ|² is a chance per volume.",
    { kind: "curves", x: [0, 3.5], y: [0, 1.1], names: ["r", ""], curves: [{ of: "exp(-2 x)", label: "|ψ|²", tone: "blue", name: "box" }, { of: "0.22 x^2", label: "room in a shell", tone: "gold", name: "room", to: 2.236 }, { of: "4.4 x^2 exp(-2 x)", label: "u²", tone: "orange", name: "shell" }], marks: [{ x: 1, on: 2, name: "top" }], ticks: { x: [[1, "1"]] }, rough: "Each curve has its own scale." },
    "But ask at which distance it is found most often. Now you compare whole shells, and close to the center a shell has hardly any room, as the gold curve shows. The chance, the orange curve, goes as u², and r e^(−r) times itself is r² e^(−2r). At r = 0.1 that is 0.008, at r = 1 it is 0.135, and at r = 3 it is 0.022. Closer in there is too little room, and farther out there is too little wave."),
  graph("Where is the electron?", "Go up through the levels. The curve is u squared. It tells how likely the electron is to be found at each distance, with all directions taken together.", "hydrogen", "There are no circles and no orbits, only a cloud. In the lowest state you find the electron most often at 0.053 nm, which is 1 on the axis. The higher clouds reach farther out, and between their rings are distances where the electron is never found: one for n = 2, just where you worked it out, and two for n = 3."),
  ask("What does an electron in the lowest state of hydrogen look like?", 2, [["A planet circling the proton", "That picture is on many logos, and it is wrong. In this state there is no going around at all: the angular momentum is zero."], ["A ball at rest", "It has plenty of energy of motion, 13.6 eV on average."], ["A round cloud, thickest at the center", "Right. The wave is e^(−r), largest at the nucleus. The graph drops to zero there only because there is so little space close to the center."]]),
  read("Clouds that are not round",
    "Turn a round cloud and nothing changes. A state that stays the same when it is turned has no angular momentum. Remember why. When you turn a state about an axis, its amplitudes pick up the factor e^(i m × angle), an arrow that goes around m times in one full turn. The sketch shows it at eight places around an axis that points at you. The number m tells how much angular momentum the state has about this axis, in units of ħ. (It is not the mass this time.) If nothing changes, the arrow does not go around, so m is zero. And for a round cloud that is true about every axis.",
    compare(["m = 0", "m = 1"], round(0), round(1)),
    "So the clouds up to now all have l = 0, where l is the number for angular momentum.",
    "In the last lesson we saw that a state with angular momentum l comes in 2l + 1 kinds. They are told apart by the number m. It gives the part along a chosen axis and runs from −l to +l. So for l = 1 there are three kinds, with m = −1, 0 and 1. For l = 2 there are five."),
  work("Look along the axis", ["How is such an electron spread over the directions? Here is a neat argument. Look for the electron exactly on the axis.",
    said({ kind: "free", shows: "An upright axis with a point on it, high above the middle. Another point, beside the axis, runs around it on a level circle. At the point on the axis an arrow stands for the amplitude, and a second arrow points the opposite way", view: { turn: 0, lift: 24 }, points: { pole: [0, 0, 1.9] }, parts: [
      { line: [[0, 0, -1.2], [0, 0, 2.9]], tone: "quiet", weight: "thin", label: "axis", side: "above" }, { circle: [0, 0, 0], r: 2.1, around: [0, 0, 1], dash: true, tone: "quiet", name: "beside" },
      { arc: [0, 0, 0], r: 2.1, from: -60, to: 20, around: [0, 0, 1], tip: true, tone: "blue", name: "beside" }, { dot: [1.05, -1.819, 0], tone: "blue", size: 1.6, label: "goes around", side: "below", name: "beside" },
      { arrow: ["pole", [1.5, 0, 1.9]], tone: "orange", label: "before", name: "before" }, { arrow: ["pole", [-1.5, 0, 1.9]], tone: "purple", label: "after", name: "after" }, { dot: "pole", tone: "ink", size: 1.7, name: "pole" }] })], [
    ["Turn everything about that axis, and a point on it stays where it is", "Like the North Pole on a globe. Everything else goes around, and the pole stays.", point("pole", "beside")],
    ["So the amplitude there cannot change", "It is the same cloud at the same place.", point("pole", "+before")],
    ["But a state with part m is multiplied by e^(i m × angle)", "That is what m means, and it holds at every point, also on the axis."],
    ["So amplitude = e^(i m × angle) × amplitude", "The one before and the one after must be equal, for every angle."],
    ["m = 1, half a turn: amplitude = −amplitude", "Half a turn makes an arrow point the opposite way, so the factor is −1. Only one number is equal to its own opposite, and that is zero.", "Which number is equal to its own opposite?", point("before", "+after")],
    ["m = 0: the factor is 1", "Now nothing is forbidden. The amplitude may be anything."],
  ], "These two agree only if m = 0. (For any other m, choose an angle at which the arrow has gone half way around.) So on the axis you find an electron only if its m is zero."),
  ask("An electron has l = 2, and its part along the vertical axis is m = 1. Can you ever find it straight above the nucleus?", 1, [["Yes, as often as in any other direction", "Only the clouds with l = 0 are the same in all directions."], ["No, never", "Right. Turn everything about the vertical axis. The point straight above stays where it is, so the amplitude there cannot change. But a state with m = 1 must pick up the factor e^(i × angle). Only zero can do both."], ["Yes, but half of the time it is straight below", "That would be fair for m = 0. But the argument works above and below alike: neither point moves when you turn about the axis."]]),
  read("In every direction",
    said({ kind: "free", shows: "The old axis stands upright. A new axis leans away from it by the angle θ and runs through the place where you look for the electron", points: { O: [0, 0], up: [0, 3], P: out(2.5, 50), far: out(3.4, 50) }, parts: [
      { line: [out(-0.7, 0), out(3.2, 0)], tone: "blue", label: "old axis", side: "above", name: "old" }, { line: [out(-0.7, 50), out(3.4, 50)], tone: "orange", name: "new" }, { text: "new axis", at: [3.55, 2.02], tone: "orange", name: "new" },
      { angle: "up O P", label: "θ" }, { dot: "O" }, { text: "nucleus", at: [0.85, -0.3] }, { dot: "P", size: 1.6, name: "place" }, { text: "you look here", at: [3.25, 1.52], name: "place" }] }),
    "What about the other directions? Any direction can serve as an axis, so let a new axis, the orange one, point to the place where you look. For this axis our argument holds as well. The electron can be there only if its m, measured along this new axis, is zero.",
    "But the state had a certain m along the old axis, not along the new one. Seen along the new axis it is a mixture: it has one amplitude for each new m. We know this from tilting a magnet. Only one part of the mixture can put the electron where we look, the part with m = 0.",
    "So the amplitude to find it in some direction goes as the amplitude for m = 0 along that direction."),
  read("Shapes that you know",
    "And we already know such numbers, from tilting one magnet against another. The angle θ (theta) is measured from the old axis: 0° is straight up, 90° is level, 180° is straight down.",
    said({ kind: "free", shows: "Three shapes around an upright axis. The amplitude in a direction is the length of an arm from the center. For cos θ there is a plus lobe straight up and a minus lobe straight down. For sin θ there are lobes to the sides and nothing along the axis. For (3 cos² θ − 1)/2 there are long plus lobes up and down and a short minus lobe around the waist", parts: [
      ...[0, 2.1, 4.15].map((x): Part => ({ line: [[x, -1.25], [x, 1.25]], tone: "quiet", weight: "thin", name: "axis" })),
      ...arms((cos) => cos, "first"), ...arms((_, sin) => sin, "second", [2.1, 0], ["gold", "gold"]), ...arms((cos) => (3 * cos * cos - 1) / 2, "third", [4.15, 0]),
      { arrow: [[0, 0], out(0.5, 60)], tone: "ink", weight: "thin", name: "arm" }, { angle: [[0, 1], [0, 0], out(1, 60)], is: 60, label: "θ", out: 0.75 },
      { text: "cos θ", at: [0, -1.5], name: "first" }, { text: "sin θ", at: [2.1, -1.5], name: "second" }, { text: "(3 cos² θ − 1)/2", at: [4.15, -1.5], name: "third" }] }),
    "The sketch draws the amplitude as an arm from the center: the longer the arm in a direction, the larger the amplitude there. Orange is plus, and blue is minus. The small arrow is the arm at 60°.",
    "For l = 1 and m = 0 along the old axis, the amplitude at the angle θ is cos θ. That is 1 straight up, ½ at 60°, 0 on the level, and −1 straight down.",
    "For m = +1 or −1, the gold shape, its size goes as sin θ, and the arrow turns once as you walk around the axis. It is zero straight up, as it must be on the axis, and largest on the level.",
    "For l = 2 and m = 0 it is (3 cos² θ − 1)/2. That is 1 straight up and −½ on the level. In between it must pass through zero, and it does so at 54.7°. You used these very curves to find the hidden spin of a nucleus."),
  read("Distance times direction",
    "We have asked about one distance. Go out to another one, and the whole argument stays the same, because turning never changes a distance. So the pattern over the directions is the same at every distance. Only its strength can be different, larger here and smaller there. And strength times pattern is a product:",
    "ψ = (part for the distance) × (part for the direction)",
    "So the whole wave is a product. One factor depends only on the distance, the other only on the direction. For the round clouds the second factor was 1.",
    "Notice what we did not use. We never used the pull of the proton. These shapes for the direction, called spherical harmonics, belong to every round problem: atoms, nuclei, even the ringing of the Sun. (A step further on has a recipe for all of them.)"),
  graph("Shapes", "The graph shows the square of the amplitude, so the chance for each direction. Set l to 1 and compare m = 0 with m = 1. Then try 2 and 3. The axis is at 0° and at 180°.", "cloudshape", "With m = 0 the electron favors the axis. With the largest m it keeps to the middle, around the waist, and is never on the axis. In between there are lobes, with directions where it never is. For the largest l the lobes along the axis are the sharpest. One more thing, which the graph does not show: add the chances for all m from −l to +l, and the sum is perfectly round. For l = 1 that is cos² θ + ½ sin² θ + ½ sin² θ = 1. (The amplitudes for m = 1 and −1 are sin θ/√2 in size, and squared that gives the ½.)"),
  read("Letters",
    "Long before anyone understood them, people sorted the lines of light into sharp, principal, diffuse and fundamental. The first letters have stuck. So s means l = 0, p means l = 1, d means l = 2 and f means l = 3.",
    "The number in front is the level n. A “3d electron” has n = 3 and l = 2. And the electron of a hydrogen atom that is left alone is a 1s electron, with n = 1 and l = 0."),
  read("Three dumbbells",
    "There are three p states, since l = 1 gives 2l + 1 = 3. We told them apart by m = +1, 0 and −1. The one with m = 0 goes as cos θ. Its cloud is thick straight up and straight down and has nothing on the level. It is like a dumbbell, with two lobes on opposite sides, and it stands along the axis z.",
    said({ kind: "free", shows: "Three equal dumbbells, each with a plus lobe and a minus lobe on opposite sides of the nucleus. The first lies along the axis x, the second along y, and the third stands along z", parts: [...dumbbell(0, "x", 0), ...dumbbell(1, "y", 9.6), ...dumbbell(2, "z", 16)] }),
    "But no direction is special. So there must be such a dumbbell along x too, and one along y. The sketch shows all three. You get them by mixing the states with m = +1 and m = −1.",
    "So instead of m = +1, 0 and −1 you may also use one that points along x, one along y and one along z. This is the same set of states, only described with other base states, just as you may describe a place with other axes. It will be handy for molecules."),
  read("Plus on one side, minus on the other",
    "Look at the two lobes of a p state. The amplitude is plus on one side and minus on the other, for cos θ is 1 straight up and −1 straight down. You do not see it in the chance, because the square of −1 is 1. But it counts as soon as two amplitudes are added.",
    compare(["l = 1", "l = 2"], across((cos) => cos, "A plus lobe above and a minus lobe below. A dotted line runs from a point in the plus lobe through the center to a point in the minus lobe", ["+", "−"]), across((cos) => (3 * cos * cos - 1) / 2, "Plus lobes above and below, and a small minus lobe around the waist. A dotted line runs from a point in the upper plus lobe through the center to a point in the lower one", ["+", "+"])),
    "In general, go straight through the center to the opposite point, along the dotted line in the sketch, and the amplitude changes sign if l is odd and stays the same if l is even. Check it. At the opposite point cos θ has the opposite sign. For l = 1 that is all there is, so the sign changes. For l = 2 there is only cos² θ, and its sign does not change.",
    "That is called the parity of the state."),
  work("Going around costs energy", ["So much for the directions. Now the distance, when l is not zero. Then something in the cloud goes around, and that costs energy of motion, which is missing for moving in and out. How much? Think of a planet at the distance r, with the speed v across the line to the Sun. (Here m is the mass again.)",
    said({ kind: "free", shows: "The Sun, and a planet at the distance r from it. The arrow v of its speed stands at a right angle to the line between them", points: { S: [0, 0], P: [3.4, 0], V: [3.4, 1.7] }, parts: [
      { thing: "sun", at: "S", size: 0.9 }, { line: "S P", label: "r", side: "below" }, { dot: "S", name: "r" }, { line: [[2.96, 0], [2.96, 0.44], [3.4, 0.44]], weight: "thin", name: "v" }, { arrow: "P V", tone: "orange", label: "v", side: "right" }, { thing: "planet", at: "P", size: 0.5, label: "m", side: "below", name: "planet" }] })], [
    ["Its angular momentum is m v r", "Momentum times distance, as in the lesson on rotation. All of the speed counts, because it goes straight across.", point("planet", "v", "r")],
    ["Its energy of motion is ½ m v² = (angular momentum)²/(2m r²)", "Check it from the right. The square of m v r is m² v² r². Divide by 2m r²: r² cancels and so does one m, and ½ m v² is left."],
    ["For the electron, (angular momentum)² = l(l + 1)ħ²", "This is the square of the whole arrow, and not only of its part along an axis. We found it in the lesson on magnetism in matter, by averaging over all the positions of the arrow. For l = 1 the parts are 1, 0 and −1. Their squares have the average 2/3, and three directions make 2, which is 1 × 2."],
    ["So going around costs l(l + 1)ħ²/(2m r²)", "Put the one into the other. The closer in, the more it costs."],
    ["In our units: l(l + 1)/r²", "The number ħ²/2m, with r counted in units of 0.053 nm, is our unit of energy, 13.6 eV."],
  ], "We had E + 2/r for the energy of motion. Now the cost of going around comes off."),
  read("May we trust a planet?",
    "So in our units the equation for u becomes",
    "rate of change of the slope of u = −(E + 2/r − l(l + 1)/r²) u",
    "But we took the cost from a planet. May we trust a rule for planets here? Test it on l = 1 and m = 0. There ψ is cos θ times a curve in r. For this wave we can work out ∇²ψ directly, without any planet, and see if the extra term comes out.",
    "Here is a trick for it: r cos θ is z, the height above the nucleus. So we may also write ψ = z f, where f depends only on r. (It is the curve in r, divided by r.)"),
  work("Test it on l = 1", ["We want ∇²ψ for ψ = z f, a product. The bend of a product has three parts, as with e^(−α r) × g before: the bending of the first times the second, the bending of the second times the first, and twice slope times slope.",
    said({ kind: "free", shows: "A place at the distance r from the nucleus O and at the height z above it. The angle between r and the upright axis is θ. A small step leads straight up from the place. Only a part of it, cos θ times the step, lies along r and leads away from the nucleus", points: { O: [0, 0], P: out(3, 42), Q: [out(3, 42)[0], out(3, 42)[1] + 1.1], F: out(3 + 1.1 * Math.cos(42 * RAD), 42), G: [out(3, 42)[0], 0], up: [0, 3.2] }, parts: [
      { line: [[-0.3, 0], [3, 0]], tone: "quiet", weight: "thin" }, { line: "O up", tone: "quiet", weight: "thin" }, { line: "O P", label: "r", tone: "ink" }, { line: "G P", label: "z", tone: "blue", side: "right" }, { angle: "up O P", label: "θ" },
      { arrow: "P Q", tone: "purple", label: "step", side: "left", name: "step" }, { line: "P F", tone: "orange", weight: "thick", label: "farther out", side: "right", name: "share" }, { line: "Q F", dash: true, tone: "quiet", name: "share" }, { angle: "Q F P", name: "share" }, { angle: "Q P F", name: "share, θ", out: 0.7 }, { dot: "O", label: "O", side: "below" }, { dot: "P" }], rough: "The step is drawn much too large." })], [
    ["The factor z has the slope 1 along z and does not bend", "It is a straight ramp. So its part of the bending is zero. And along x and y it is level, so slope times slope counts only along z.", point("z")],
    ["∇²ψ = z ∇²f + 2 × (slope of f along z)", "These are the two parts that are left."],
    ["The slope of f along z is z/r × slope of f", "f changes only if r changes. How much farther from the center does a small step up bring you? Straight above the center, all of the step. Beside the center, nothing. In general the share is cos θ, and that is z/r. In the sketch the step is purple, and its share is orange.", point("+step", "+share", "θ")],
    ["∇²f = bending of f + 2/r × slope of f", "f is round, so our rule holds: (1/r) × bending of r f. By the rule for products the bending of r f is r × bending of f + 2 × slope of f."],
    ["∇²ψ = z × (bending of f + 4/r × slope of f)", "One 2/r comes from ∇²f, and another 2/r from the slope along z. Together 4/r.", "How often does 2/r × slope of f come up?"],
  ]),
  read("What the rule would say",
    "That is the direct way, and there is nothing in it that we guessed. Now the other way, with u and the rule of the planets.",
    "For l = 1 the cost l(l + 1)/r² is 2/r². So if the rule is right, ∇²ψ is (1/r) × (bending of u − 2u/r²), times the part for the direction, cos θ. Do we get the same?"),
  work("The other way, with u", ["First we need u. Then we do what the rule says, one move at a time."], [
    ["u = r² f", "ψ is z f, which is cos θ × r f. So the part of ψ for the distance is r f, and u is r times that."],
    ["bending of u = r² × bending of f + 4r × slope of f + 2f", "Three parts again. The slope of r² is 2r, and twice slope times slope makes 4r × slope of f. The bending of r² is 2, and that makes 2f."],
    ["Take away 2u/r², which is 2f. Left: r² × bending of f + 4r × slope of f", "The 2f has gone, exactly."],
    ["Divide by r: r × (bending of f + 4/r × slope of f)", "The rule says so, because ∇² is 1/r times the bending."],
    ["Times cos θ: z × (bending of f + 4/r × slope of f)", "r cos θ is z. That is exactly the line of the last step."],
  ], "So the extra term for l = 1 is 2/r², and 2 is l(l + 1). The rule holds here, and the next step shows it for every l."),
  read("Going deeper: Why l(l + 1) for every l",
    "For l = 1 the height z did all the work. What can take its place for another l?",
    "Use a sum of products of x, y and z in which every product has l factors, such as z² or x y for l = 2. Call it P. And ask one thing more of it: added up over the three directions, it must not bend, so ∇²P = 0. The height z had that for nothing, being a straight ramp.",
    "Are there such P? One for l = 2 is 2z² − x² − y², for its three bends are 4, −2 and −2. (The bend of z² is 2, so 2z² bends by 4.) A later step makes them for every l.",
    "Go twice as far out in the same direction. Then x, y and z are all doubled, and each product has l such factors. So P is 2^l times as large. This means that P is r^l times something that depends only on the direction. And this something is our part for the direction."),
  work("Going deeper: The bend of P times f", ["Now try ψ = P f, where f depends only on r. The bend of a product has three parts."], [
    ["The first is f ∇²P, and that is zero", "We asked for it when we chose P."],
    ["The second is P ∇²f = P × (bending of f + 2/r × slope of f)", "f is round, and for that we have the rule from the last steps."],
    ["The third is twice the slope of P times the slope of f", "Since f changes only straight outward, only the outward slope of P counts."],
    ["The outward slope of P is l P/r", "Outward, P grows as r^l. The slope of r^l is l r^(l − 1), and that is l/r times r^l."],
    ["∇²ψ = P × (bending of f + (2l + 2)/r × slope of f)", "The second part has 2/r in front of the slope of f, and the third has 2l/r. Add them."],
  ]),
  read("Going deeper: And the rule?",
    "That was the direct way, for every l. Now the other way, with u. The part of ψ for the distance is r^l f, so u = r^(l + 1) f.",
    "The rule says that ∇²ψ comes from the bending of u if we take away l(l + 1)/r² × u. So let us bend u and see if just this piece turns up."),
  work("Going deeper: With u, for every l", ["The bending of u = r^(l + 1) f also has three parts."], [
    ["r^(l + 1) × bending of f", "f bends, and the power waits."],
    ["2(l + 1) r^l × slope of f", "Twice slope times slope. The slope of r^(l + 1) is (l + 1) r^l."],
    ["(l + 1) l r^(l − 1) f", "The power bends, and f waits."],
    ["The last part is l(l + 1)/r² times u", "r^(l − 1) is r^(l + 1) divided by r². Here is the cost of going around, and no planet was needed."],
    ["Take it away. What is left is r^(l + 1) × (bending of f + (2l + 2)/r × slope of f)", "That is r^(l + 1) times the bracket above."],
    ["∇²ψ = (part for the direction) × (1/r) × (bending of u − l(l + 1)/r² × u)", "So for every l. Divide r^(l + 1) by r, and r^l is left. Times the part for the direction, that is P, just as above."],
  ], "That is the extra term. The rule for planets was right, with l(l + 1)ħ² for the square of the angular momentum. Put in l = 1, and 2l + 2 is the 4 that we found."),
  read("Close to the nucleus",
    "What does the new term do to the cloud? Close to the nucleus it is huge. For l = 1 and r = 0.1 it is 2 ÷ 0.01 = 200, while the pull, 2/r, is only 20. So it keeps the electron away. The orange curve is both together: close in there is a steep wall.",
    { kind: "curves", x: [0, 9], y: [-1.1, 1.9], names: ["", "energy"], curves: [{ of: "-2/x", from: 1.85, label: "the pull", tone: "blue", name: "pull" }, { of: "2/x^2", from: 1.125, tone: "gold", name: "cost" }, { of: "2/x^2 - 2/x", from: 0.66, label: "both", tone: "orange" }], also: [{ text: "r", at: [8.8, 0.24] }, { text: "going around", at: [3.3, 1.0], tone: "gold", name: "cost" }] },
    "How well does it do that? That will be important when we come to atoms with many electrons. So let us find out how u begins at the center."),
  work("How a cloud begins", ["Say u starts out as r^k. We look for k. For the round clouds we know it: ψ begins at its full height, like the orange line s in the sketch.",
    { kind: "curves", x: [0, 0.6], y: [0, 1.12], names: ["r", "ψ"], curves: [{ of: "1", label: "s", tone: "orange" }, { of: "x", label: "p", tone: "blue" }, { of: "x^2", label: "d", tone: "gold" }], ticks: { x: [[0.1, "0.1"]] }, rough: "Only the first power of each curve is drawn.", alt: "Three curves for how the wave ψ starts out at the nucleus. The s wave starts at its full height. The p wave starts at zero and rises in a straight line, as r. The d wave starts at zero too, and rises as r², so close to the center it stays below the p wave." }], [
    ["The bending of u is k (k − 1) r^(k − 2)", "As before: bending takes two powers away."],
    ["The new term gives l(l + 1) r^(k − 2)", "l(l + 1)/r² times r^k. It has the same power."],
    ["2/r × u and E × u have higher powers", "They are r^(k − 1) and r^k. Go ten times closer in, and compared with the new term the first gets ten times weaker and the second a hundred times. So very close in only the new term can match the bending."],
    ["k (k − 1) = l(l + 1)", "The numbers in front must be equal."],
    ["k = l + 1", "Put it in: (l + 1) × l. It fits. (k = −l would fit too. But then ψ, which is u/r, would be endless at the center.)"],
    ["ψ starts out as r^l", "Since u is r ψ, divide by r once. The letters s, p and d mean l = 0, 1 and 2.", point("s", "+p", "+d")],
  ], "An s wave can be at its highest right at the center, for r⁰ is 1. A p wave is zero there. A d wave is also zero there, and still smaller close by: at r = 0.1 it is as r², which is 0.01. Only s electrons ever visit the nucleus."),
  read("Going deeper: A recipe for every shape",
    "Now we find those P. A state with the part m turns as e^(imφ) when you go around the axis by the angle φ.",
    "For m = 1 that is what x + iy does. Take the level plane as the sheet on which you draw such numbers, with x in one direction and i y across it. Then x + iy is an arrow from the axis to the place where you stand. Go around, and it goes around with you. Multiply it by itself, and the angles add. So (x + iy)^m turns m times as fast, and that is what a state with the part m must do."),
  read("Going deeper: What is left for the height",
    said({ kind: "free", shows: "A place in space above a level plane with the axes x and y. The line ρ runs in the plane from the center to the spot below the place, at the angle φ from x. The line z leads from there straight up to the place", view: { turn: 105, lift: 26 }, points: { O: [0, 0, 0], F: [1.26, 1.8, 0], P: [1.26, 1.8, 1.9], X: [2.9, 0, 0], Y: [0, 2.9, 0] }, parts: [
      { circle: "O", r: 2.197, around: [0, 0, 1], dash: true, tone: "quiet" }, { line: "O X", tone: "quiet", weight: "thin" }, { text: "x", at: [3.25, 0, 0], tone: "quiet" }, { line: "O Y", tone: "quiet", weight: "thin", label: "y", side: "right" }, { line: [[0, 0, 0], [0, 0, 2.7]], tone: "quiet", weight: "thin", label: "axis", side: "above" },
      { line: "O F", tone: "orange", name: "ρ" }, { text: "ρ", at: [0.94, 1.02, 0], tone: "orange", name: "ρ" }, { line: "F P", tone: "blue", label: "z", side: "right" }, { angle: "X O F", out: 1.5, name: "φ" }, { text: "φ", at: [1.36, 0.62, 0], name: "φ" }, { dot: "P", size: 1.4 }, { dot: "O" }] }),
    "So start with (x + iy)^m, and let the rest depend only on the height z, the blue line, and on the distance ρ (rho) from the axis, the orange one, where ρ² = x² + y². First take m = 0. Every product must have l factors, so try",
    "P = z^l + a₂ z^(l − 2) ρ² + a₄ z^(l − 4) ρ⁴ + …",
    "Only even powers of ρ can come in, for ρ² is a sum of products of x and y, and ρ itself is not. The numbers a₂, a₄ and so on we do not know yet. They must make ∇²P = 0."),
  work("Going deeper: How one term bends", ["One term is z^c times ρ^b, with some whole numbers c and b. How does it bend along z, and how in the level plane? The sketch shows the level plane from above.",
    said({ kind: "free", shows: "The level plane from above. From the axis O a line of length ρ leads to the right, to a place on a circle around the axis. A small step s leads from there at a right angle to a new place. It lies a bit outside the circle, by about s²/(2ρ)", points: { O: [0, 0], P: [3, 0], Q: [3, 1.5], C: around(3, 26.565) }, parts: [
      { arc: "O", r: 3, from: -14, to: 52, dash: true, tone: "quiet" }, { line: "O P", label: "ρ", side: "below", tone: "ink" }, { arrow: "P Q", label: "s", tone: "blue", side: "right" }, { line: "O C", tone: "quiet", weight: "thin", name: "new" }, { angle: "O P Q" },
      { line: "C Q", tone: "orange", weight: "thick", name: "gap" }, { text: "s²/(2ρ)", at: [3.36, 1.78], tone: "orange", name: "gap" }, { dot: "O", label: "axis", plain: true, side: "below" }, { dot: "P" }, { dot: "Q", name: "s" }], rough: "The step s is drawn much too large." })], [
    ["Along z, the power z^c gives c(c − 1) z^(c − 2)", "The usual rule for the bending of a power."],
    ["Outward from the axis, ρ^b gives b(b − 1) ρ^(b − 2)", "The same rule. But the level plane has a second direction, the one around the axis."],
    ["A small step s to the side takes you farther out, by s²/(2ρ)", "Pythagoras: the new distance is √(ρ² + s²), and for a small s that is ρ + s²/(2ρ). Try ρ = 1 and s = 0.1. The root of 1.01 is 1.005.", point("ρ", "s", "new", "+gap")],
    ["So going around adds the slope divided by ρ, which is b ρ^(b − 2)", "The curve goes up by slope × s²/(2ρ). A curve with the bending B goes up by B s²/2 in a step s. So here B is the slope divided by ρ, and the slope is b ρ^(b − 1)."],
    ["Together that is b² ρ^(b − 2)", "b(b − 1) + b = b²."],
    ["Try it on ρ² = x² + y²", "It must give 2 + 2, and b² is 4."],
  ]),
  read("Going deeper: Equal powers cancel",
    "All of this must add up to zero at every place, so equal powers must cancel, as they did for the distance. Take one place in the list, where the number a stands in front of z^(l − b) ρ^b. It brings (l − b)(l − b − 1) from its z. That takes two z away and leaves ρ^b.",
    "The next number stands in front of ρ^(b + 2), with two z fewer. It brings (b + 2)² from its ρ, and that takes two ρ away. So both land on the same powers, and they must add up to zero:",
    "a × (l − b)(l − b − 1) + (next a) × (b + 2)² = 0",
    "Bring the first part to the other side and divide by (b + 2)²:",
    "next a = −a × (l − b)(l − b − 1)/(b + 2)²",
    "The list stops by itself when no z is left."),
  work("Going deeper: Two shapes from the recipe", ["Try l = 2 and l = 3, with m = 0. Begin with 1 in front of z^l, where b is 0."], [
    ["l = 2: a₂ = −(2 × 1)/4 = −½, and P = z² − ½ρ²", "Put l = 2 and b = 0 into the recipe. Then no z is left, and the list stops."],
    ["With z = r cos θ and ρ = r sin θ this is r² (3 cos² θ − 1)/2", "cos² θ − ½ sin² θ, and sin² θ is 1 − cos² θ. So it is cos² θ + ½ cos² θ − ½.", "Put in z and ρ, and use sin² θ = 1 − cos² θ."],
    ["l = 3: a₂ = −(3 × 2)/4 = −3/2, so P = z³ − (3/2) z ρ²", "Then the next one has (3 − 2)(3 − 2 − 1) = 0, and the list stops."],
    ["This is r³ (5 cos³ θ − 3 cos θ)/2", "In the same way: cos³ θ − (3/2) cos θ (1 − cos² θ)."],
  ], "We knew the shape for l = 2 from tilting magnets, and here it comes out of the wave equation alone. The one for l = 3 is the curve for l = 3 in the graph."),
  read("Going deeper: The other m",
    "With (x + iy)^m in front, only the numbers change. Put l − m in place of l above the line, for m of the l factors are used up already. And below the line put (b + 2)(b + 2 + 2m):",
    "next a = −a × (l − m − b)(l − m − b − 1)/((b + 2)(b + 2 + 2m))",
    "Where does the 2m come from? From twice the slope of ρ^b times the slope of (x + iy)^m. Both grow outward, the one as b/ρ and the other as m/ρ times itself, and that makes 2 b m/ρ². With the b² from before, it is b(b + 2m). For the next number b is two larger.",
    "By itself (x + iy)^m does not bend. Its bend along y is i × i times its bend along x, and the two cancel. For a negative m use x − iy, and count m as positive."),
  read("Going deeper: Why m stops at l",
    "The list begins with z^(l − m), and a power below zero would be endless at z = 0. So m can go no higher than l, and each m from −l to l has just one P. There are your 2l + 1 kinds. For m = l only (x + iy)^l is left, the cloud around the waist."),
  number("An electron has l = 3 and m = 0, so its cloud goes as z³ − (3/2) z ρ². It is never found on the level plane, where z = 0. In which other direction is it never found? Give the angle from the axis, below 90°.", 39.23, "°", "Divide by z. What is left is zero when z² = (3/2) ρ². And ρ/z is the tangent of the angle.", "ρ/z = √(2/3) = 0.816, and that is the tangent of 39.2°. With 5 cos² θ = 3 you get the same. There is a third gap at 140.8°, the mirror image below. Three gaps for l = 3, just like the pieces that fly off from a hidden spin 3."),
  work("The complete list", ["Now back to the distance. Then you go on as before, with u = e^(−α r) × g and a list of numbers that must stop. Only the new term, l(l + 1)/r², has come in. What does it change?"], [
    ["The equation for g gets one more term, −l(l + 1)/r² × g", "Everything else stays as it was."],
    ["In the power r^(k − 1) it brings −l(l + 1) × (next a)", "The next number stands in front of r^(k + 1). Divide by r², and you are at r^(k − 1). So it goes together with the bending of the same number."],
    ["next a = a × 2(α k − 1)/(k (k + 1) − l(l + 1))", "The new term only changes what stands below. There was k (k + 1), and now l(l + 1) comes off."],
    ["The list begins later, at the power l + 1", "We saw that u starts out as r^(l + 1). The recipe says the same: at k = l there is a zero below the line, so no lower number can lead up to it."],
    ["It still stops at the power n, when α = 1/n", "What stands above is the same as before. So the energy is again −13.6 eV/n²."],
    ["n has to be at least l + 1", "A list cannot stop before it begins.", "It begins at l + 1 and stops at n. What does that say about n and l?"],
  ], "In words: level n has the states l = 0, 1, 2, up to n − 1, and in hydrogen all of them have the same energy. Level 1 has only l = 0."),
  ask("Which of these electrons cannot exist?", 1, [["3s", "Here n is 3 and l is 0. The list begins at the first power and stops at the third. Nothing is wrong with that."], ["2d", "Right. The letter d means l = 2, so the list begins at the third power. But for n = 2 it would have to stop at the second. A d electron needs at least n = 3."], ["4p", "Here n is 4 and l is 1. The list begins at the second power and stops at the fourth. A p electron can have any n from 2 up."]]),
  work("Work one through: a p cloud", ["Take n = 2 and l = 1. What does this cloud look like?",
    said({ kind: "free", shows: "The nucleus on a level line, and a place at the distance r from it, at the angle θ from the upright axis and at the height z. The cloud with n = 2 and l = 1 is drawn as on a map, with three lines of equal height in each half: a plus lobe above the level line, thickest at the distance 2, and an equal minus lobe below it", points: { O: [0, 0], P: out(4.4, 48), G: [out(4.4, 48)[0], 0] }, parts: [
      ...[0.2, 0.4, 0.6].flatMap((c): Part[] => [{ line: cloudLine(c), closed: true, smooth: true, fill: true, tone: "orange", weight: "thin", name: "cloud" }, { line: cloudLine(c).map(([x, y]): Place => [x, -y]), closed: true, smooth: true, fill: true, tone: "blue", weight: "thin", name: "cloud" }]),
      { line: [[-5.5, 0], [5.5, 0]], tone: "quiet", weight: "thin" }, { line: [[0, -7.6], [0, 7.8]], tone: "quiet", weight: "thin" },
      { text: "+", at: [-0.8, 2.3], name: "cloud" }, { text: "−", at: [-0.8, -2.3], name: "cloud" },
      { line: "O P", label: "r" }, { line: "G P", label: "z", side: "right", tone: "purple" }, { angle: [[0, 7], "O", "P"], label: "θ" }, { dot: "O" }, { dot: "P" }] })], [
    ["The list begins at the power l + 1 = 2, so set a₂ = 1", "There is no a₁ this time."],
    ["α = ½ and k = 2: α k − 1 = 0", "So the list stops at once, and g is just r²."],
    ["u = r² e^(−r/2)", "The dying curve times g."],
    ["Part for the distance: r e^(−r/2)", "Divide u by r.", point("r")],
    ["Part for the direction: cos θ", "That is the shape for l = 1 and m = 0.", point("θ")],
    ["ψ = z e^(−r/2)", "Multiply the two. And r cos θ is just the height z above the nucleus! So this is the whole cloud. The sketch draws it like a mountain on a map: on each line ψ has the same size.", point("z", "+cloud")],
  ], "You can see the dumbbell in it: plus above, minus below, and zero on the level plane through the nucleus."),
  read("The other two",
    "No direction is special, so x e^(−r/2) and y e^(−r/2) are good clouds too. These are the three p states, each with two lobes along its own line.",
    "And if you mix the last two as x + i y, you get the one with m = 1. For x + i y is an arrow that goes around once as you walk around the axis. It is just as two straight polarizations mixed with an i made circular light."),
  work("Where is the p electron most often?", ["At what distance is it found most often? Where u² is largest, and there the curve u is level: it has stopped rising and has not begun to fall. So we look for the place where its slope is zero.",
    { kind: "curves", x: [0, 13], y: [0, 2.6], names: ["r", "u"], curves: [{ of: "x^2 exp(-x/2)" }], also: [{ line: [[2.4, 2.1654], [5.6, 2.1654]], tone: "purple", name: "top" }, { line: [[4, 0], [4, 2.1654]], dash: true, tone: "quiet", name: "top" }, { dot: [4, 2.1654], size: 1.3, name: "top" }, { text: "4", at: [4, -0.2], name: "top" }], alt: "A graph of u against r. The curve starts at zero, rises to its top at r = 4 and then dies away slowly. At the top a short level line touches it." }], [
    ["The slope of r² is 2r, which is (2/r) × r²", "We write it as something times itself, so that it can be put together with the other factor."],
    ["The slope of e^(−r/2) is −½ × e^(−r/2)", "This one is already something times itself."],
    ["slope of u = (2/r − ½) × u", "The rule for products: first the one changes, then the other. 2/r comes from the power, and −½ from the dying curve."],
    ["It is zero at r = 4", "2/r = ½. Closer in the power wins and the curve rises. Farther out the dying curve wins.", "At which r are the two equally strong?", point("+top")],
    ["4 × 0.053 nm = 0.21 nm", "Back to nanometers."],
  ]),
  number("Now the 3d cloud, with n = 3, l = 2 and α = ⅓. Its list begins at the third power and stops at once. At what distance is the electron found most often, in units of 0.053 nm?", 9, "units", "u = r³ e^(−r/3). The slope is (3/r − ⅓) times u itself.", "3/r = ⅓ gives r = 9, or 0.48 nm. For 2p it was 4, for 1s it is 1. So for the state with the largest l in a level it is n², and that is just where Bohr had drawn his orbits! He was right about the size. But what is there is a thick shell of cloud, and not a path."),
  read("An address for every electron",
    "The numbers n, l and m are called quantum numbers. Together with the spin they are the full address of an electron in an atom: n for the level, l for the kind of cloud, m for the way it lies, and the spin for up or down.",
    { kind: "levels", columns: ["l = 0", "l = 1", "l = 2"], levels: [{ energy: -13.6, label: "1s", column: 0 }, { energy: -3.4, label: "2s", column: 0 }, { energy: -3.4, label: "2p", column: 1 }, { energy: -1.51, label: "3s", column: 0 }, { energy: -1.51, label: "3p", column: 1 }, { energy: -1.51, label: "3d", column: 2 }] },
    "In the sketch n is the height and l is the column. You can even read the picture off them: the curve for the distance is zero n − l − 1 times on its way out. Why? The list goes from the power l + 1 to the power n. Take r^(l + 1) out in front, and what is left has the highest power n − l − 1. Such a sum can be zero at so many distances and no more, and here it uses them all. You saw it in the graph: one gap for n = 2 and two for n = 3. For 2s the sum was 1 − r/2, with its one zero at 2.",
    "So 3s has two empty shells, 3p has one, and 3d has none."),
  read("Count the clouds",
    "Now count the states. Each l gives 2l + 1 of them. Level 1 has 1 state, level 2 has 1 + 3 = 4, level 3 has 1 + 3 + 5 = 9. In general there are n².",
    said({ kind: "free", shows: "Nine coins in a square of 3 by 3. One gold coin lies in the corner. Three blue ones around it make a square of 2 by 2, and five orange ones around those make the square of 3 by 3. The coins are numbered in this order, from 1 to 9", parts: [0, 1, 2].flatMap((k) =>
      Array.from({ length: 2 * k + 1 }, (_, i): Part => ({ circle: i <= k ? [k, -i] : [2 * k - i, -k], r: 0.42, fill: true, tone: (["gold", "blue", "orange"] as const)[k], label: `${k * k + i + 1}`, side: "in", name: `border${k}` }))) }),
    "Why do odd numbers add up to squares? Lay out coins in a square. Take one coin, the gold one, and put 3 more around its corner, the blue ones: a square of 2 by 2. Put 5 more around that: a square of 3 by 3. Every new border has two coins more than the last one."),
  number("An electron can also have its spin up or down. How many different states does level 3 have, with spin counted?", 18, "states", "l can be 0, 1 or 2. Each l gives 2l + 1 states. Then count each one twice.", "1 + 3 + 5 = 9, and 9 × 2 = 18. For the first four levels it is 2, 8, 18 and 32. You will meet them again in the table of elements."),
  read("How good is it?",
    "In hydrogen states with different l have the same energy. That is a special gift of a pull that goes exactly as 1/r². With almost any other pull they come apart. An s electron comes close to the center and a d electron does not. So if the pull is a little different close in, the s electron notices it and the d electron does not.",
    "Even in hydrogen they come apart very slightly, because of two things that we left out: relativity and the magnetism of the spin. These shift the lowest levels by one or two parts in 100,000. In 1947 Willis Lamb found a smaller shift still. It comes from the restless electric field of empty space, and it started modern quantum electrodynamics."),
  read("Even the proton counts",
    "The proton does not quite stand still either. It sways a little, 1836 times slower than the electron because it is 1836 times heavier, and that raises all levels by one part in 1836. If the nucleus is twice as heavy it sways half as much, and the red line shifts by 0.18 nm. By such faint extra lines Harold Urey discovered heavy hydrogen in 1931.",
    "Today one line of hydrogen is measured to about 15 digits. That is like knowing the distance to the Moon to much less than the width of a hair. And theory agrees with the measurement for about the first 12 digits. Few things in science are known so well. So we have good reason to trust the method."),
  work("Going deeper: Where the 0.18 nm come from", ["How much does the swaying proton change the light?"], [
    ["The proton's energy of motion is 1/1836 of the electron's", "The pull on both is equal and opposite, so both have the same momentum p. Energy of motion is p²/2m, and the proton's mass is 1836 times larger."],
    ["That raises all levels by one part in 1836", "The two together have 1 + 1/1836 times the electron's p²/2m. That is just what an electron would have whose mass is smaller by this part. Every level goes with the mass, so −13.6 eV becomes −13.593 eV. That is a little less deep."],
    ["The red line gets longer by 656 ÷ 1836 = 0.36 nm", "All energies are smaller by this part, so all wavelengths are longer by it."],
    ["In heavy hydrogen it is only 0.18 nm", "Its nucleus has a neutron beside the proton. It is twice as heavy and sways half as much."],
    ["So the two red lines lie 0.36 − 0.18 = 0.18 nm apart", "For everything else the two atoms are alike.", "How far apart do the two red lines lie?"],
  ]),
  read("More electrons, and a cheat",
    "Helium has two electrons. They push each other, so the pull on the one depends on where the other is just now. One wave must hold both places at once, six numbers. For that nobody has ever found an exact solution in a formula. With 26 electrons, as in iron, it is worse.",
    "So we cheat, as in the lesson on independent particles. We say: each electron moves by itself in the pull of the nucleus, weakened by the average cloud of the others. This pull is round again, and depends only on the distance. Then there are again states with n and l, and we fill them from the bottom.",
    "How many electrons go into each? The exclusion principle says that no two can be in the same state. The spin can be up or down, so it allows two electrons in each cloud, one for each spin."),
  work("Test it on helium", ["Both electrons sit in the 1s cloud, with opposite spins. The nucleus has charge 2. How strongly is an electron held? Begin with one that is alone there. The sketch puts it beside the electron of hydrogen, with both clouds at the same scale.",
    compare(["Hydrogen", "Helium"], held(1), held(2))], [
    ["The cloud is half as wide", "The natural size was ħ²/(m e²), and one e² in it came from the pull. The pull is twice as strong, so the size is half as large.", point("left.size", "+right.cloud")],
    ["The electric energy is 4 times as deep", "The pull is twice as strong, and it acts at half the distance. Two times two.", point("right.nucleus", "right.size")],
    ["The energy of motion is 4 times as large", "Half the size means half the wavelength, so twice the momentum p. And the energy goes as p²."],
    ["A single electron would be held with 4 × 13.6 = 54.4 eV", "Both parts are four times as large, so the whole is too.", "How many times as strongly as in hydrogen is it held?"],
    ["In fact you need only 24.6 eV to take the first electron away", "The other electron hides part of the nucleus. From Gauss's law you know that a round cloud pulls or pushes from its center on everything outside it, and does nothing to what is inside. So when the other electron happens to be closer in, its minus charge takes away one of the two plus charges."],
    ["For the second you do need the full 54.4 eV", "Now nobody is left who could hide anything."],
  ], "Still, 24.6 eV is more than for any other atom, and the shell is full. Helium wants nothing from anyone."),
  number("If the two electrons of helium did not feel each other, taking both away would cost 54.4 eV twice. The true cost is 24.6 + 54.4 eV. How much energy does their pushing contribute, in eV?", 29.8, "eV", "Compare 2 × 54.4 with 24.6 + 54.4.", "108.8 − 79.0 = 29.8 eV. That is not a small correction. Our cheat works because most of it can be put into the average. What is left over is about 1 eV, and to get it right takes long computer calculations."),
  read("The third electron",
    "Lithium has three electrons, and its nucleus has charge 3. Two electrons fill the 1s cloud. There is no room there for a third, so it must go to level 2.",
    said({ kind: "free", shows: "A cut through a lithium atom, with sizes in proportion. A tiny nucleus, close around it a small round cloud with two electrons, and far outside a wide pale shell, about ten times as far out, in which the third electron is mostly found", parts: [
      { line: [...Array.from({ length: 61 }, (_, i) => around(5.6, 6 * i)), ...Array.from({ length: 61 }, (_, i) => around(3, -6 * i))], closed: true, fill: true, tone: "gold", weight: "none", name: "third" },
      { circle: [0, 0], r: 0.75, fill: true, tone: "blue", weight: "thin", name: "inner" }, { dot: [0, 0], size: 0.8, tone: "orange", name: "nucleus" },
      { text: "two electrons", at: [0, 1.35], tone: "blue", name: "inner" }, { text: "charge 3", at: [0, -1.4], tone: "orange", name: "nucleus" }, { text: "the third", at: [0, 4.35], tone: "gold", name: "third" }] }),
    "There it is mostly far out, in the pale ring of the sketch. In hydrogen level 2 lies about four times as far out as level 1, and here the two inner electrons are pulled in nearly three times as close as well. So most of the time the third electron has both of them inside of it, and they hide two of the three charges of the nucleus. So it should be easy to take away.",
    "How easy? Make an estimate before you look at what is measured."),
  number("Suppose the two inner electrons of lithium hid exactly two of the three charges, all the time. The outer electron, in level 2, would then feel a single charge, as in hydrogen. How many eV would it take to remove it?", 3.4, "eV", "Level n of hydrogen lies at −13.6 eV ÷ n².", "13.6 ÷ 4 = 3.4 eV. The measured value is 5.4 eV. That is little, and lithium does give this electron away easily. But it is more than 3.4. So now and then the electron must feel more of the nucleus than a single charge. Where does that happen?"),
  read("Down the second row",
    "So where does it feel more of the nucleus? Level 2 has one s state and three p states. In hydrogen their energies are equal. Not here.",
    "An s electron now and then dives through the inner cloud, right up to the nucleus, and there it feels the full charge. That is where the 5.4 eV come from. A p electron is hardly ever so close in. Its cloud starts out as r, and is zero at the center. So 2s lies lower than 2p, on the right in the sketch, and the third electron of lithium, the blue arrow, is a 2s electron.",
    { kind: "levels", columns: ["hydrogen", "lithium"], levels: [{ energy: -3.4, label: "", name: "both", column: 0 }, { energy: -5.4, label: "2s", column: 1, holds: 1 }, { energy: -3.54, label: "2p", column: 1 }], joins: [[0, 1], [0, 2]], also: [{ text: "2s and 2p", at: [1.15, 4.92] }] },
    "Beryllium's fourth electron joins the third in 2s, for there is room for two. Its nucleus has one charge more, and the partner in the same shell hides little of it. So the hold is stronger: 9.3 eV.",
    "Boron's fifth electron finds 2s full. It has to start 2p, which lies higher, and the energy to take it away falls back to 8.3 eV."),
  read("From boron to neon",
    "From boron to neon the six p places fill up: three clouds, two spins in each. The charge of the nucleus grows by one from each atom to the next. And electrons in the same shell hide it badly from each other. They are all about equally far out, so they are seldom between each other and the nucleus. So the hold gets tighter, up to 21.6 eV for neon.",
    { kind: "pair", names: ["Nitrogen", "Oxygen"], left: places([1, 1, 1]), right: places([2, 1, 1]), alt: "Two pictures to compare. The three 2p clouds, along x, y and z, are drawn as three short lines, and each electron as an arrow for its spin. Nitrogen has one electron on each line. Oxygen has two electrons with opposite spins on the first line and one on each of the others." },
    "There is one small dip at oxygen. In the sketch every arrow is an electron with its spin, and every short line is a cloud. In nitrogen the three p electrons sit in three different clouds, and so they keep out of each other's way. Oxygen's fourth, the orange arrow, must share one, and there it is pushed by its partner. So it is a little easier to take away."),
  read("One too few, one too many",
    "Fluorine lacks one electron for a full shell. A place is free at which the nucleus pulls strongly, so it takes an electron wherever it can get one.",
    "After neon the shell is full. The next electron is alone again, far outside of full shells. Sodium begins the third, and the story starts again."),
  graph("Who dives deepest?", "These are the three kinds of state in hydrogen's third level. In a big atom the inner electrons would fill the first bit of the axis. Change how far in you look.", "nearcore", "The 3s electron has a small bump close to the nucleus, the 3p electron has less there, and the 3d electron almost nothing. So in a big atom the 3s electron feels the full nucleus more often. That pulls 3s below 3p, and 3p below 3d."),
  ask("In hydrogen the 2s and the 2p state have the same energy. Why is 2s lower in lithium?", 0, [["An s electron comes close to the nucleus, inside the other electrons, and feels more of its charge", "Right. The inner cloud hides the nucleus only from those who stay outside it."], ["The s cloud is smaller, so it holds fewer electrons", "It does hold only two against six, but that does not set its energy. The question is how strong a pull one electron feels."], ["Spinning around the nucleus makes p electrons lighter", "Their mass is the same. What differs is how often they are found close to the nucleus."]]),
  graph("The staircase of the elements", "Here is the energy needed to take one electron from each atom, from hydrogen to krypton. Step through them. (In the readout, 2p³ means three electrons in the 2p clouds.)", "takeone", "The peaks are at 2, 10, 18 and 36: helium, neon, argon and krypton, the gases that hardly react with anything. Right after each peak comes a deep drop, at 3, 11 and 19: lithium, sodium and potassium, soft metals that give one electron away. The curve repeats, and that is why the table has columns."),
  read("It gets untidy",
    "At argon, with 18 electrons, 3s and 3p are full: 2 in the first shell, 8 in the second, and 2 + 6 in the third. Next should come 3d, with 10 places. (l is 2, so there are five clouds, two spins in each.)",
    "But a d electron keeps away from the nucleus, and the 18 inner electrons hide nearly all of the charge from it. A 4s electron is farther out most of the time, but now and then it dives all the way in. What it gains there is more than what it loses outside. So 3d now lies higher than 4s, one shell farther out. Go from hydrogen to potassium in the sketch: 3d hardly moves, and 4s drops below it.",
    { kind: "levels", columns: ["hydrogen", "potassium"], levels: [{ energy: -1.51, label: "", name: "3d", column: 0 }, { energy: -0.85, label: "", name: "4s", column: 0 }, { energy: -1.67, label: "3d", column: 1 }, { energy: -4.34, label: "4s", column: 1, holds: 1 }], joins: [[0, 2], [1, 3]], also: [{ text: "4s", at: [1.15, 4.95], name: "4s" }, { text: "3d", at: [1.15, 3.93], name: "3d" }],
      alt: "Levels of energy at their true heights, for hydrogen on the left and for the last electron of potassium on the right. In hydrogen 4s lies a little above 3d. In potassium 3d is nearly where it was, but 4s has dropped far below it, and the last electron sits there." },
    "So the last electron of potassium, the blue arrow, goes into 4s, and so does that of calcium. This is why the third row of the table has 8 elements and not 18."),
  read("Filled from the inside",
    "With each step the nucleus gets one charge more. From scandium on, the 3d electrons are pulled in so much that 3d is a little lower, and it is filled inside the 4s cloud.",
    "What other atoms meet is the outside. The ten metals from scandium to zinc all show nearly the same outside, two 4s electrons, or one. So they are much alike: iron, cobalt, nickel. Why do the two 4s electrons not drop into 3d as well, if it is lower? The 3d clouds are small, and electrons that are crowded together in there push each other hard. So it pays to leave two outside.",
    "It is a close race, though. Chromium and copper each take one electron out of 4s to put it into 3d.",
    "Then 4p fills, up to krypton. Farther on the 4f states fill deep inside the atom, and we get fourteen metals that are hard to tell apart. (l is 3, so there are seven clouds, two spins in each.)"),
  work("How long are the rows?", ["Now we can say where the shape of the table comes from. An s state has room for 2 electrons, p for 6, d for 10 and f for 14. The dotted line in the sketch is the outline of the table. We fill it row by row.",
    said({ kind: "free", shows: "The outline of the table of elements, with seven rows. Row 1 has two places for s, one at each end. Rows 2 and 3 have 2 places for s on the left and 6 for p on the right, 8 in all. Rows 4 and 5 have 10 places for d between them, 18 in all. Rows 6 and 7 have 14 more for f, 32 in all", parts: [
      { line: [[0, 0], [1, 0], [1, -2.3], [2, -2.3], [2, -11.5], [16, -11.5], [16, -6.9], [26, -6.9], [26, -2.3], [31, -2.3], [31, 0], [32, 0], [32, -16.1], [0, -16.1]], closed: true, dash: true, weight: "thin", tone: "quiet", name: "outline" },
      ...tableRow(1, [[0, 1, "", "gold"], [31, 1, "", "gold"]], 2), ...tableRow(2, [lettered(S, "s"), lettered(P, "p")], 8), ...tableRow(3, [S, P], 8),
      ...tableRow(4, [S, lettered(D, "d"), P], 18), ...tableRow(5, [S, D, P], 18), ...tableRow(6, [S, lettered(F, "f"), D, P], 32), ...tableRow(7, [S, F, D, P], 32)] })], [
    ["First row: 1s, so 2", "Hydrogen and helium. (Helium is put at the far right, above the other gases that react with nothing.)", point("+row1")],
    ["Second row: 2s and 2p, so 2 + 6 = 8", "Lithium to neon.", point("+row2")],
    ["Third row: 3s and 3p, so 8 again", "3d has to wait, as we saw. Sodium to argon.", point("+row3")],
    ["Fourth and fifth row: 2 + 10 + 6 = 18", "4s, then 3d, which was late, then 4p. One row on it is 5s, 4d and 5p.", "Which states fill in the row from potassium to krypton?", point("+row4", "+row5")],
    ["Sixth and seventh row: 2 + 14 + 10 + 6 = 32", "Here the f states come in as well, two shells late.", point("+row6", "+row7")],
  ], "So the rows have 2, 8, 8, 18, 18, 32 and 32 elements. All are numbers from our count, only not in the simple order. There is no new law here. The levels lie close together, and small pushes decide. To say which is lower one has to calculate."),
  ask("Why are sodium and potassium so alike?", 2, [["They weigh nearly the same", "Potassium is much heavier, 39 against 23."], ["They have the same number of electrons", "Sodium has 11 and potassium 19."], ["Both have a single, loosely held s electron outside full shells", "Right. What goes on between atoms goes on at the outside, and there the two are the same, 3s¹ and 4s¹."]]),
  work("Why molecules have corners", ["Clouds have directions, and so do bonds. A bond is two electrons with opposite spins, shared by two atoms. (You saw in the lesson “Two states are everywhere” why sharing lowers the energy.) What shape should water have, H₂O?",
    said({ kind: "free", shows: "An oxygen nucleus in the middle and two of its p clouds: one dumbbell lies along x, the other stands along y. A hydrogen atom sits at the right end of the first and another at the upper end of the second, so the lines to them make a right angle", points: { O: [0, 0], X: [3.75, 0], Y: [0, 3.75] }, parts: [
      ...[1, -1].flatMap((sign): Part[] => [{ line: cloudLine(0.6).map(([s, a]): Place => [sign * a, s]), closed: true, fill: true, tone: "blue", weight: "thin", name: "x" }, { line: cloudLine(0.6).map(([s, a]): Place => [s, sign * a]), closed: true, fill: true, tone: "gold", weight: "thin", name: "y" }]),
      { line: "O X", tone: "ink", name: "angle" }, { line: "O Y", tone: "ink", name: "angle" }, { angle: "X O Y", name: "angle" }, { dot: "O", size: 1.6, label: "O", plain: true, side: "below", name: "oxygen" },
      { text: "x", at: [-3.9, 0], tone: "blue" }, { text: "y", at: [0, -3.95], tone: "gold" },
      { circle: "X", r: 0.52, fill: true, tone: "orange", label: "H", plain: true, side: "in", name: "hydrogens" }, { circle: "Y", r: 0.52, fill: true, tone: "orange", label: "H", plain: true, side: "in", name: "hydrogens" }] })], [
    ["Oxygen has four electrons in its three p clouds", "Eight electrons: two in 1s, two in 2s, and four are left for 2p."],
    ["One cloud is full, and in the two others there is a single electron", "That is how they keep farthest out of each other's way. The sketch shows those two. The full one stands straight out of it, toward you.", point("x", "y")],
    ["Each single electron can pair up with the electron of a hydrogen atom", "A full cloud has no room for another electron. So there are two bonds, and that is why it is H₂O and not H₃O.", "How many bonds can oxygen make?", point("+hydrogens")],
    ["The two clouds stand at right angles, say one along x and one along y", "Each hydrogen sits at the end of a dumbbell, where the clouds overlap most.", point("x", "y", "hydrogens", "+angle")],
  ], "So water should be a bent molecule with an angle of 90°."),
  read("Wider than it should be",
    "It is bent, and the angle is 104.5°. Why more? The hydrogens have lent out their electrons, so they are partly bare charges and push each other apart.",
    "How could we test that? If this is right, a bigger atom in place of oxygen, which keeps them farther apart, should come closer to 90°. Sulfur stands right below oxygen in the table, with the same outside. And in hydrogen sulfide, H₂S, the angle is 92°."),
  read("Three bonds, four bonds",
    "Nitrogen has three single p electrons, along x, y and z. So ammonia is a low pyramid with three bonds, at angles of about 107°.",
    "Carbon does something more. It has only two single p electrons, so you would expect two bonds. But it lifts an s electron and mixes the one s and three p clouds into four equal ones, which point to the corners of a tetrahedron, 109.5° apart. The energy of four bonds instead of two pays for it. In the sketch the carbon sits in the middle of a cube, and its bonds go to four of the eight corners, no two of them neighbors.",
    said({ kind: "free", shows: "A carbon atom in the middle of a cube. Four bonds lead to four of the eight corners, so that no two of these corners share an edge. The angle between any two bonds is 109.5 degrees", view: { turn: 24, lift: 17 }, points: { C: [0, 0, 0], a: [-1, -1, 1], b: [1, 1, 1], c: [1, -1, -1], d: [-1, 1, -1] }, parts: [
      ...cubeEdges.map((edge): Part => ({ line: edge, dash: true, tone: "quiet" })), ...["d", "b", "c", "a"].map((corner): Part => ({ line: `C ${corner}`, tone: "blue", weight: "thick", name: "bonds" })),
      { angle: "a C b", label: "109.5°", tone: "orange" }, ...["d", "b", "c", "a"].map((corner): Part => ({ dot: corner, size: 2.2, tone: "gold", name: "corners" })), { dot: "C", size: 2.8, tone: "orange", name: "carbon" }] }),
    "Put another carbon atom at each corner, with four corners of its own, and so on without end, and you have a diamond.",
    "In oxygen too there is some of this mixing, and calculations show that it widens the angle at least as much as the push does. So our simple story of water is only part of the truth."),
  read("What the bend does",
    "The oxygen pulls the shared electrons toward itself, along the blue arrows. If water were a straight molecule, the two hydrogens would stand on opposite sides, and the pulls would cancel. But it is bent, and both hydrogens are on one side. So the two pulls add up to the orange arrow, and the bend in water leaves one end a little negative and the other a little positive.",
    compare(["Straight", "Bent"], molecule(180), molecule(104.5)),
    "That is why water dissolves salt: its ends turn toward the charged atoms of the salt and pull them loose. And that is why ice floats. In ice each molecule holds on to its neighbors with its plus and minus ends, and that makes an open frame with a lot of room in it. When it melts, the frame falls in, and the water is denser than the ice."),
  ask("What stops all of the electrons in gold from going into the lowest state?", 1, [["They repel one another", "They do, but that alone would not be enough. With 79 charges in the nucleus all of them would still crowd into a tiny ball."], ["No two electrons can be in the same state", "Right. Two fit into the lowest cloud, one for each spin, and the others must go up. Exclusion builds the whole table."], ["There is no room in space", "Atoms are mostly empty. What is taken is not the space but the state."]]),
], ["In hydrogen a wave that dies away far out exists only at the energies −13.6 eV/n².", "Electrons are clouds, not planets. The s clouds are round, and only they reach the nucleus.", "The angular shape of a cloud follows from l and m alone, for any round pull.", "Level n has the values l = 0 up to n − 1. That is n² clouds, with two electrons in each.", "In bigger atoms electrons hide the nucleus from each other. States with small l dive inside and lie lower.", "Shells fill one after the other, so the outermost electrons repeat, and with them the chemistry.", "The directions of the p clouds give molecules like water their angles."]);
