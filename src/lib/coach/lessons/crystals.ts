/** Crystals: what holds them, how they grow, which patterns are possible, and why metals bend. */
import { fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { AVOGADRO as NA, an, capital, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "which-bond", habit: "names", name: "Looked at the wrong bond",
    thinking: "There are several kinds of glue in solids, and all of them are called bonds. You picked one that is real somewhere, but not the one that holds on or lets go here.",
    why: [
      "Lift a tangle of cooked noodles with a fork and pull. The noodles slide away from each other long before a single noodle tears. What holds one noodle together and what holds it to the next are two different things.",
      "Candle wax is like that. It melts at 60 °C, and when it cools you have the same wax again. Nothing inside its molecules was broken. Only their hold on each other let go.",
    ],
    fix: "Ask first what the pieces are: whole molecules, charged atoms, one single net of atoms, or atoms in a sea of electrons. Then ask what holds one piece to the next.",
    always: "Name the pieces first, and then what holds one piece to the next.",
  },
  {
    id: "blame-the-bonds", habit: "cause", name: "Blamed the strength of the bonds",
    thinking: "How much a thing can stand seems to be settled by the glue between its atoms. So when something bends, slides or gives way, the glue should be weak, and equal glue should make things equally strong. For some solids that is true.",
    why: [
      "Think of a drawer in a strong oak table. One finger slides it out, though nobody could pull the wood apart. Sliding past each other and coming apart are two different tasks.",
      "To pull one atom out of gold costs nearly 4 eV, and in salt it is about 4 eV for each atom as well. Both are held equally well. When gold gets flat, no atom is left without neighbors. Each one only gets new ones.",
    ],
    fix: "Ask whether the atoms come apart or only change neighbors. When the new neighbor is as good as the old one, sliding can be easy even though every bond is strong.",
    always: "Ask whether the neighbors part or only change places.",
  },
  {
    id: "from-outside", habit: "cause", name: "Looked for the reason outside",
    thinking: "In daily life shapes come from outside: someone cuts, water wears away, a mold presses. And we judge a thing by its look and by what is around it. So you looked there for the answer.",
    why: [
      "Crush a few grains of salt under a spoon and look at the dust through a magnifying glass. Nobody cut it, and still it is made of little blocks with square corners. Do the same with a bit of glass, and you get curved splinters.",
      "Quartz from Brazil and quartz from the Alps grew in different rocks, at different times. Still the same two faces always meet at the same angle. What they share is not the place, but the way their atoms are stacked.",
    ],
    fix: "Ask how the atoms are stacked, and what a new atom would find at this very spot. The outside follows from that.",
    always: "Look at the stack of atoms first, and only then at the outside.",
  },
  {
    id: "fast-is-big", habit: "everyday", name: "The fastest must get the largest",
    thinking: "What grows fastest usually ends up largest, whether it is a plant or a pile of savings. So the face that grows fastest should be the largest one.",
    why: [
      "Draw a square on paper. Now push its right side outward quickly and leave the other sides where they are. You get a long bar. Which of its sides are long? The ones that stayed. The fast side is still just the small end.",
      "Now draw a square with its four corners cut off, and push only the slanted sides outward. They get shorter and shorter, until each one ends in a point. The fast sides are gone, and the slow ones are all that is left.",
    ],
    fix: "A face does not spread, it moves outward. Ask what its slower neighbors leave of it.",
    always: "Fast faces run off and vanish. The slow ones are what you see.",
  },
  {
    id: "not-the-difference", habit: "change", name: "Used the whole, not the difference",
    thinking: "The question tells how strongly an atom is held, so you put all of that energy into the rule. For one place alone this is right. Here two places are compared, and the other one holds its atom too.",
    why: [
      "Two children stand back to back on the same stool to see who is taller. The height of the stool is in both, so it drops out. An atom with three neighbors and an atom with one also have something in common: one neighbor. Only the two others can make a difference.",
      "Test it with two equal places. Both hold their atom with 0.6 eV, so both keep it equally long, and the answer must be 1 time as long. The difference is 0, and e⁰ = 1. If you put in the whole 0.6 eV, you get 26 billion.",
    ],
    fix: "Write down the energy at each place. Take one from the other, and only then divide by k T.",
    always: "Comparing two places? Take the difference of the energies first.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other, or a plain share of it. That works for prices and for distances, so it is the first thing that comes to mind.",
    why: [
      "Fold a sheet of paper. One fold gives 2 layers, two folds give 4, and ten folds would give 1,024. Each fold multiplies. In e^(W/(k T)) every further k T of energy multiplies the time by 2.7. Ten of them give 22,000 times, not 10 or 27.",
      "Roots go the other way. A box that holds 8 times as much is only 2 times as wide, since 2 × 2 × 2 = 8. And 100 times as many faults in a metal make it only 10 times as strong.",
    ],
    fix: "Ask how the two are joined: by a power, a root, or by standing in an exponent. Then work out just that.",
    always: "Ask which power, root or exponent joins the two before you scale.",
  },
  {
    id: "pattern-is-not-lattice", habit: "names", name: "Took pattern and lattice for one",
    thinking: "A pattern that repeats and a lattice sound like one and the same thing. So it seems that a neat arrangement must be both, or else neither.",
    why: [
      "Make yourself tiny and stand on an atom of a honeycomb. One neighbor is straight ahead, and two are behind you, to the left and right. Walk to the one ahead and keep looking the same way. Now two are ahead of you and one is behind. By the view alone you can tell where you are.",
      "On a lattice nobody can tell. The pattern of the honeycomb does repeat, but what repeats is a pair of atoms, not one. The pairs sit on a lattice. The single atoms do not.",
    ],
    fix: "Keep two things apart: the lattice says where, and the motif says what is put there. Test the points alone, without turning your head.",
    always: "Same view from every point, without turning your head: that is a lattice.",
  },
  {
    id: "one-image-only", habit: "part", name: "Stopped after the first copy",
    thinking: "You took one move, such as a turn, and found where it leads the first time. That is just the right way to begin. Then it felt finished, but the same rule holds for what you have just found.",
    why: [
      "Think of a ceiling fan that looks the same after a third of a turn. The turn carries the first blade to the second. But it carries the second on as well, so there has to be a third one. With two blades the fan would look different after the turn.",
      "It is the same with lines, faces and points. A move that is allowed once is allowed again and again, and together with every other move. You are done only when all of them carry what you have onto itself.",
    ],
    fix: "Repeat every allowed move until nothing new appears. Then count.",
    always: "Repeat the turn until it brings nothing new.",
  },
  {
    id: "whole-atoms", habit: "part", name: "Miscounted who shares an atom",
    thinking: "The drawing shows one cube standing alone, with whole balls at its corners, so it is natural to count what you see. But in the crystal the cubes touch on all sides, and the neighbors count the same balls.",
    why: [
      "Think of a fence. Ten sections stand in a row, and every section has a post at both ends. That looks like 20 posts, but there are only 11. Each post between two sections belongs to both.",
      "In space more of them meet. At a corner it is eight cubes, four below and four above. Along an edge it is four, and at a face two. So a corner atom counts an eighth, an edge atom a quarter and a face atom a half. Only an atom inside belongs to its cube alone.",
    ],
    fix: "For each atom ask how many cubes touch it, and count one part in that many.",
    always: "Corner an eighth, edge a quarter, face a half, inside a whole.",
  },
  {
    id: "rule-piece", habit: "sums", name: "Lost a piece of the rule",
    thinking: "You had the right rule. One piece of it got lost on the way, or it ended up on the wrong side of the line. A 1 or a 2 is so small that it seems not to matter.",
    why: [
      "Each piece stands for something. In 2 d sin θ = m λ the 2 is there because the wave goes down to the next layer and comes up again, d sin θ each way. Without it, the layers seem to lie twice as far apart as they do.",
      "In 1/p + 1/p′ + 1/p″ = 1 + 2/N the 2 is there because every axis comes out of the ball at two places. And the 1 is what is left over when N gets huge. Try it with a cube: ½ + ⅓ + ¼ = 13/12, and only 1 + 2/24 gives that.",
    ],
    fix: "Write down the whole rule before you put in numbers, and say what each piece of it stands for.",
    always: "Write the whole rule first, with every small number in it.",
  },
  {
    id: "lost-powers", habit: "units", name: "Lost a power of ten",
    thinking: "The numbers here come with powers like 10⁻²⁹ and with nanometers, grams and millions. Nobody can feel whether such a size is right, so a wrong power slips by without a warning.",
    why: [
      "Give yourself something to compare with. Atoms are 0.1 to 0.5 nanometers wide. Layers 2.8 nm apart would leave room for ten atoms between them, and layers 0.03 nm apart would squeeze the atoms to a tenth of their size.",
      "A cube root has a trap of its own. Only powers that can be divided by 3 come out smoothly. So write 2.24 × 10⁻²⁹ as 22.4 × 10⁻³⁰ first. The cube root of 10⁻³⁰ is 10⁻¹⁰, but 10⁻²⁹ has no such neat root.",
    ],
    fix: "Carry the power of ten and the unit through every line, and hold the result next to something you know.",
    always: "Keep the power of ten in every line, and compare the end with an atom.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true, and you need it. But it is a number from the middle of the way. After all that work it feels like the end.",
    why: [
      "A volume is not a length. A little box that holds 0.0224 cubic nanometers is 0.28 nanometers wide. The numbers differ by more than ten times, and their units differ too.",
      "The same with an exponent. If an energy is 16 times k T, then 16 is only what stands in the power. The time grows by e¹⁶, which is nearly nine million. The 16 was right, but it answers another question.",
    ],
    fix: "Say in words what your number is, and in which unit. Then read the last sentence of the question again.",
    always: "Say what your number is, then read the question once more.",
  },
  {
    id: "stuff-not-symmetry", habit: "cause", name: "Gave a reason without trying the turn",
    thinking: "You gave a reason that sounds like physics: which atoms are in it, how much room they have, what shape the cell is. Such reasons are often right, so it is natural to reach for them first.",
    why: [
      "Look at scales with two equal arms and two equal weights. You know that they will not tip, whether they are made of brass or of wood. Left and right are alike, so nothing says which side should go down. Symmetry gives the answer without asking what the thing is made of.",
      "And the shape alone does not settle it. Salt and zinc sulfide both have cubes for cells. Squeeze zinc sulfide and you can get a voltage. Squeeze salt and you get none, because in salt every atom has an equal one straight across the center.",
    ],
    fix: "Do the turn, the mirror or the swap in your mind. What must be the same afterward, and is it?",
    always: "Do the turn in your mind before you look for another reason.",
  },
  {
    id: "any-turn-goes", habit: "limits", name: "Took one shape for a whole pattern",
    thinking: "Starfish, flowers and soccer balls have five equal parts, so a fifth of a turn seems as natural as a quarter. For a single thing it is, and you carried that over to a pattern that fills all space.",
    why: [
      "Cut regular five-sided tiles out of cardboard and lay them around one point. Three of them leave a gap of 36 degrees, and a fourth does not fit in. One tile comes back to itself after a fifth of a turn. A floor made of them does not exist.",
      "The trouble is the repeating. A turned step must again be a step. Turn one by a fifth to the left and one by a fifth to the right, and take both: you are 0.618 steps farther along the row. But the row has points only at whole steps.",
    ],
    fix: "Ask whether it is one thing, or a pattern that goes on forever. For the pattern work out 2 cos θ and see if it is a whole number.",
    always: "Patterns that repeat turn only by halves, thirds, quarters and sixths.",
  },
  {
    id: "fault-is-damage", habit: "everyday", name: "A fault can only do harm",
    thinking: "A crack in a cup, a hole in a net, a loose stone in a wall: in daily life a flaw is where things fail. So the perfect one should do better in every way, and a weak thing should have a gap in it somewhere.",
    why: [
      "Think of a zipper. Pull the two closed halves apart sideways, and nothing happens. Open it tooth by tooth, and it is easy. The place where it is half open is not damage. It is the only place where something can move.",
      "In a growing crystal the end of an unfinished row is such a place. An atom that lands there has neighbors on three sides and stays. A smooth and perfect face has no place like that, so it hardly grows.",
    ],
    fix: "Ask what the fault lets the atoms do that they could not do in the perfect crystal.",
    always: "Ask what a fault makes possible, not only what it spoils.",
  },
  {
    id: "tired-metal", habit: "everyday", name: "Treated the metal like a tired body",
    thinking: "After hard work people need rest, and hot machines need cooling. So for a metal that has become stiff it sounds right to go easy on it, to leave it alone or to cool it.",
    why: [
      "Bend a paper clip back and forth until it is stiff. Put it in the freezer, or leave it in a drawer for a month. It will be as stiff as before. Then hold it in a flame with pliers until it glows, let it cool slowly, and it bends like new.",
      "What makes it stiff sits inside: millions of faults that have run into each other. Rest does not untangle them, and cold keeps the atoms even more firmly in place. Only when the atoms can jump about do the tangles dissolve.",
    ],
    fix: "Ask what happens to the tangles. Do they grow in number, stay, or dissolve?",
    always: "Only heat dissolves the tangles. Rest and cold leave them there.",
  },
];

/** Metals and salts: mass of N_A atoms (or pairs) in grams, density in kg/m³, edge of the cubic cell in nm. */
type Metal = readonly [name: string, grams: number, density: number, edge: number];
const FACES: Metal[] = [["copper", 63.55, 8960, 0.3615], ["aluminum", 26.98, 2700, 0.405], ["gold", 196.97, 19300, 0.4079], ["silver", 107.87, 10490, 0.4086], ["nickel", 58.69, 8908, 0.3524], ["lead", 207.2, 11340, 0.4951], ["platinum", 195.08, 21450, 0.3924], ["palladium", 106.42, 12020, 0.3891]];
const MIDDLE: Metal[] = [["iron", 55.85, 7874, 0.2867], ["tungsten", 183.84, 19250, 0.3165], ["chromium", 52, 7190, 0.2885], ["sodium", 22.99, 968, 0.4291], ["tantalum", 180.95, 16650, 0.3303], ["vanadium", 50.94, 6110, 0.3024]];
const DIAMONDS: Metal[] = [["diamond", 12.011, 3515, 0.3567], ["silicon", 28.086, 2329, 0.5431], ["germanium", 72.63, 5323, 0.5658]];
const SALTS = [["table salt", 58.44, 0.564], ["potassium chloride", 74.55, 0.6293], ["lithium fluoride", 25.94, 0.4026], ["magnesium oxide", 40.3, 0.4212], ["potassium bromide", 119, 0.66], ["sodium fluoride", 41.99, 0.4634], ["calcium oxide", 56.08, 0.4811], ["lead sulfide", 239.3, 0.5936]] as const;
const RAYS = [0.154, 0.179, 0.229] as const;
const rad = Math.PI / 180;
/** The angle of a strong spot in degrees, as a book prints it. */
const spot = (d: number, wave: number, m = 1): number => round(Math.asin((m * wave) / (2 * d)) / rad, 4);

/** Where the atoms of a cubic cell sit. Two places that differ by whole edges are the same atom, so what is left can be counted. */
type Place = [x: number, y: number, z: number];
const three = [0, 1, 2] as const;
const CORNERS: Place[] = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => [n & 1, (n >> 1) & 1, n >> 2]);
const EDGES: Place[] = three.flatMap((axis) => [0, 1, 2, 3].map((n) => { const p = [n & 1, n >> 1]; p.splice(axis, 0, 0.5); return p as Place; }));
const SIDES: Place[] = three.flatMap((axis) => [0, 1].map((n) => { const p = [0.5, 0.5]; p.splice(axis, 0, n); return p as Place; }));
const CENTER: Place[] = [[0.5, 0.5, 0.5]];
const FOUR: Place[] = [[0.25, 0.25, 0.25], [0.75, 0.75, 0.25], [0.75, 0.25, 0.75], [0.25, 0.75, 0.75]];
const EIGHT: Place[] = CORNERS.map(([x, y, z]) => [0.25 + x / 2, 0.25 + y / 2, 0.25 + z / 2]);
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const kept = (places: Place[]): number => new Set(places.map((p) => p.map((v) => v % 1).join())).size;
const SPOTS = {
  corners: [CORNERS, 1 / 8, "one at each of the 8 corners"], edges: [EDGES, 1 / 4, "one in the middle of each of the 12 edges"], faces: [SIDES, 1 / 2, "one in the middle of each of the 6 faces"],
  center: [CENTER, 1, "one in the very middle of the cube"], four: [FOUR, 1, "4 inside the cube"], eight: [EIGHT, 1, "8 inside the cube"],
} as const;
type SpotName = keyof typeof SPOTS;
const COMPOUNDS: [crystal: string, a: string, whereA: SpotName[], b: string, whereB: SpotName[]][] = [
  ["table salt", "chlorine", ["corners", "faces"], "sodium", ["edges", "center"]], ["cesium chloride", "chlorine", ["corners"], "cesium", ["center"]], ["the oxide of rhenium", "rhenium", ["corners"], "oxygen", ["edges"]],
  ["fluorite", "calcium", ["corners", "faces"], "fluorine", ["eight"]], ["zinc sulfide", "sulfur", ["corners", "faces"], "zinc", ["four"]], ["red copper oxide", "oxygen", ["corners", "center"], "copper", ["four"]],
  ["an alloy of gold and copper", "gold", ["corners"], "copper", ["faces"]], ["copper nitride", "nitrogen", ["corners"], "copper", ["edges"]], ["an alloy of nickel and aluminum", "aluminum", ["corners"], "nickel", ["faces"]],
];

/** e^x without the key for it: many tiny gains, one after the other. */
const compound = (x: number): number => { let value = 1; for (let i = 0; i < 100_000; i++) value *= 1 + x / 100_000 + (x / 100_000) ** 2 / 2; return value; };
/** The power of e that gives R: take square roots until hardly more than 1 is left. */
const powerOf = (R: number): number => { let v = R; for (let i = 0; i < 20; i++) v = Math.sqrt(v); return (v - 1) * 2 ** 20 / (1 + (v - 1) / 2); };

type Turn = number[];
const turnAbout = ([x, y, z]: Place, degrees: number): Turn => {
  const r = Math.hypot(x, y, z), [a, b, c] = [x / r, y / r, z / r], C = Math.cos(degrees * rad), S = Math.sin(degrees * rad), D = 1 - C;
  return [C + a * a * D, a * b * D - c * S, a * c * D + b * S, b * a * D + c * S, C + b * b * D, b * c * D - a * S, c * a * D - b * S, c * b * D + a * S, C + c * c * D];
};
const after = (p: Turn, q: Turn): Turn => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const row = 3 * Math.floor(i / 3), col = i % 3; return p[row] * q[col] + p[row + 1] * q[col + 3] + p[row + 2] * q[col + 6]; });
const keyOf = (t: number[]): string => t.map((v) => Math.round(v * 1000) + 0).join();
const known = new Map<string, Turn[]>();
/** Every turn that comes out when two turns are done again and again, in every order. */
function allTurns(name: string, first: Turn, second: Turn): Turn[] {
  const old = known.get(name);
  if (old) return old;
  const found = new Map([[keyOf([1, 0, 0, 0, 1, 0, 0, 0, 1]), [1, 0, 0, 0, 1, 0, 0, 0, 1]]]);
  for (const t of found.values()) for (const g of [first, second]) { const next = after(g, t); if (!found.has(keyOf(next))) found.set(keyOf(next), next); }
  const list = [...found.values()];
  known.set(name, list);
  return list;
}
const PYRAMID = () => allTurns("pyramid", turnAbout([1, 1, 1], 120), turnAbout([0, 0, 1], 180));
const CUBE = () => allTurns("cube", turnAbout([1, 0, 0], 90), turnAbout([0, 0, 1], 90));
const BALL = () => allTurns("ball", turnAbout([0, 0, 1], 72), turnAbout([Math.sin(Math.atan(2)), 0, Math.cos(Math.atan(2))], 72));
const PRISM = (p: number) => allTurns(`prism ${p}`, turnAbout([0, 0, 1], 360 / p), turnAbout([1, 0, 0], 180));
const moved = (t: Turn, [x, y, z]: Place): Place => [t[0] * x + t[1] * y + t[2] * z, t[3] * x + t[4] * y + t[5] * z, t[6] * x + t[7] * y + t[8] * z];
/** How many different places the turns make out of one. */
const copies = (turns: Turn[], at: Place): number => new Set(turns.map((t) => keyOf(moved(t, at)))).size;
const OFF: Place = [0.37, 0.61, 0.83];
/** A place on an axis of order p: one that exactly p of the turns leave where it is. */
function onAxis(turns: Turn[], p: number): Place {
  for (const t of turns) {
    let sum = [0, 0, 0, 0, 0, 0, 0, 0, 0], power = turns[0];
    for (let i = 0; i < p; i++) { sum = sum.map((v, k) => v + power[k]); power = after(t, power); }
    for (const c of three) {
      const at: Place = [sum[c], sum[c + 3], sum[c + 6]];
      if (Math.hypot(...at) > 0.1 && turns.filter((u) => keyOf(moved(u, at)) === keyOf(at)).length === p) return at;
    }
  }
  throw new Error(`no axis of order ${p}`);
}
const SETS: { shape: string; orders: [number, number, number]; N: number; turns: () => Turn[] }[] = [
  { shape: "a pyramid with four equal sides", orders: [2, 3, 3], N: 12, turns: PYRAMID },
  { shape: "a cube", orders: [2, 3, 4], N: 24, turns: CUBE },
  { shape: "a soccer ball", orders: [2, 3, 5], N: 60, turns: BALL },
];
const FRACTIONS: Record<number, string> = { 2: "½", 3: "⅓", 4: "¼", 5: "⅕", 6: "⅙", 8: "⅛" };
const part = (n: number): string => FRACTIONS[n] ?? `1/${n}`;
const WAYS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

const METALS: [name: string, G: number, real: number][] = [["copper", 48, 0.6], ["silver", 30, 0.4], ["gold", 27, 0.9], ["aluminum", 26, 0.8], ["nickel", 76, 5], ["magnesium", 17, 0.5], ["iron", 82, 28], ["molybdenum", 126, 70]];

const glue: Idea = {
  id: "glue", name: "Which glue holds it", concept: true,
  spot: "Something melts, bends, splits, shatters or conducts, and you are asked which bond is behind it.",
  teach: [
    "Take any solid and ask two questions. What are its pieces? And what does each piece feel from the next one?",
    "The pieces may be whole molecules, as in wax, sugar or ice. Each is complete in itself, and they only cling to each other. A little warmth is enough to loosen them, and they leave as whole molecules. The pieces may be charged atoms, as in salt, plus and minus side by side like the colors of a chessboard. They hold firmly, but only as long as each stays beside the other color.",
    "In diamond there are no pieces. Every atom is tied to four others by shared electrons that point in fixed directions, and so on through the whole stone. And in a metal the outer electrons belong to all atoms together. No atom cares which neighbor it has, so layers can slide, and the free electrons can carry a current.",
    "Then compare the energies with what heat has to offer. At room temperature that is about 0.025 eV. A bond of less than 0.1 eV holds only in the cold, one of half an eV holds ice, and bonds of 3 to 7 eV hold until the metal glows or the stone burns.",
  ],
  see: {
    demo: { plot: "saltwell" },
    guess: "This is salt. The deeper the line “Total” goes, the firmer the ions sit. Heat has about 0.025 eV on offer at room temperature. How many times as much does it take to pull one pair of ions out: 3 times, 30 times or 300 times?",
    saw: "It takes 7.96 eV, more than 300 times what heat has on offer. That is why salt stays solid until it glows. The line “Electric only” shows where this strength comes from: plus and minus do nearly all of the work. The push of the touching ions only stops them from coming closer, and takes back a ninth.",
  },
  plan: [
    "Name the pieces: molecules, charged atoms, one net without pieces, or atoms in a sea of electrons.",
    "Ask what really happens: do pieces come apart, or do layers only slide?",
    "Find the bond that has to let go for that. It is the weakest one in the way.",
    "Compare its energy with the 0.025 eV that heat offers at room temperature.",
  ],
  say: {
    ask: "Water boils at 100 °C. Why does steam come out of the kettle, and not hydrogen and oxygen?",
    points: ["The pieces of water are whole molecules", "One molecule clings to the next with about half an eV", "Inside the molecule the atoms share electrons, and that takes about ten times as much", "Boiling needs only the weak hold to let go"],
    model: "Water is made of whole molecules. They cling to each other with only about half an electron volt, and at 100 °C enough of them get loose. Inside a molecule the atoms share electrons, and to break that takes about ten times as much. The kettle never offers so much. So the molecules leave whole, and steam is still water.",
  },
  step: "Weak glue, and the glue of metals",
  before: { lesson: "atoms", what: "how atoms and molecules stick together in ice, water and steam" },
  make: fromCases({
    1: [
      (r) => {
        const [what, piece, back] = r.pick([["Butter melts in a warm pan", "fat", "In the refrigerator it becomes butter again"], ["Mothballs in a drawer slowly turn into vapor", "naphthalene", "On a cold window the vapor becomes the same white crystals again"], ["Dry ice, which is frozen carbon dioxide, turns into gas at −78 °C", "carbon dioxide", "Cool the gas below that, and it becomes dry ice again"], ["An ice cube melts in a glass", "water", "In the freezer it becomes ice again"], ["Cocoa butter in a piece of chocolate melts on your tongue", "fat", "When it cools it gets hard again"]] as const);
        return {
          question: `${what}. What has let go?`,
          right: ["The hold of one molecule on the next", `The pieces are molecules of ${piece}. They stay whole and only lose their hold on each other.`],
          wrong: [["The shared electrons inside each molecule", `Then the molecules of ${piece} would be destroyed. ${back}, so they were whole all the time.`, "which-bond"], ["The attraction between ions, as in salt", "There are no ions here. The molecules are neutral, and each is complete in itself.", "which-bond"]],
          solution: [`The pieces are whole molecules of ${piece}. Inside each one atoms share electrons, which takes several eV to break.`, "One molecule clings to the next only weakly.", "Little warmth is offered here, so only the weak hold can let go."],
          sense: `${back}. That works only because nothing inside the molecules was broken.`,
          because: "Heat at such a low temperature has only a few hundredths of an eV for each atom, and that is a hundred times too little to break a shared bond in any number.",
        };
      },
      (r) => {
        const i = r.int(0, 3), KINDS = [
          ["shared electrons, from atom to atom through the whole piece", "It has no smaller pieces that could come loose, so only a net of shared electrons fits."],
          ["opposite charges, plus beside minus", "It is brittle, and as soon as its pieces can move, melted or in water, they carry a current. So the pieces themselves are charged."],
          ["free electrons that belong to all atoms", "A current flows and layers slide. Both come from electrons that belong to no single atom."],
          ["a weak hold between complete molecules", "It gets soft at a low temperature and carries no current, so the pieces are neutral molecules."],
        ] as const, CLUES = [["A clear stone scratches steel and glass. It carries no current, and no oven can melt it", "A gray crystal scratches glass, is brittle, melts only at 1,410 °C, and has four neighbors around each atom"], ["White crystals melt at 801 °C. They split along flat faces, and dissolved in water they carry a current", "Clear crystals melt at 773 °C and shatter under a hammer. When molten they carry a current"], ["A shiny gray piece carries a current well and can be rolled into thin foil", "A reddish wire carries a current well. You can bend it and draw it thinner without breaking it"], ["A soft white block melts at 60 °C and carries no current", "Colorless crystals smell strongly, melt at 80 °C and carry no current"]] as const;
        const others = r.some([0, 1, 2, 3].filter((k) => k !== i), 2);
        return {
          question: `${r.pick(CLUES[i])}. What holds it together?`,
          right: [capital(KINDS[i][0]), KINDS[i][1]],
          wrong: others.map((k) => [capital(KINDS[k][0]), ["Such a net does not get soft or slide, it does not dissolve into charged atoms, and it has no free electrons to carry a current.", "Then it would be hard and brittle, and it would carry a current only when molten or dissolved.", "Then it would be shiny, carry a current as a solid, and bend before it breaks.", "Such a hold is weak. The thing would get soft or melt with little warmth, and it would be neither hard nor a conductor."][k], "which-bond"]),
          solution: ["Ask what the clues say about the pieces: do they come loose easily, are they charged, are there free electrons?", KINDS[i][1], `So it is held by ${KINDS[i][0]}.`],
          sense: "Melting point, current and behavior under a hammer together nearly always give the kind of bond away.",
          because: `Go through the other kinds one by one. Each of them would show itself in another way when the thing is warmed, struck or put in a circuit, and this one alone fits all the clues.`,
        };
      },
      (r) => {
        const [metal, other, why] = r.pick([["copper wire", "diamond", "In diamond every outer electron sits in a bond between two atoms and cannot leave it"], ["silver spoon", "piece of quartz", "In quartz every outer electron sits in a bond between two atoms and cannot leave it"], ["strip of aluminum foil", "crystal of salt", "In salt every electron belongs to one ion and stays there"], ["gold ring", "block of ice", "In ice every electron belongs to one molecule and stays there"]] as const);
        return {
          question: `A ${metal} carries an electric current, and a ${other} does not. Why?`,
          right: ["In the metal the outer electrons belong to no single atom and can flow", `${why}. In the metal they are free, and the same electrons also hold it together.`],
          wrong: [["In the metal the atoms are held more weakly, so they can wander through it", "The atoms of the metal stay in their places. If they flowed, the metal would slowly be carried away.", "blame-the-bonds"], [`In the metal the atoms share electrons in pairs, and these run from bond to bond`, "Electrons that two atoms share stay between these two. In a metal they are not shared in pairs. They belong to all atoms at once.", "which-bond"]],
          solution: ["A current is charge that moves, so something charged must be free to move.", `${why}.`, "In a metal the outer electrons belong to all atoms together. A small push from a battery makes them drift."],
          sense: "The best conductors are all metals, and all metals conduct.",
          because: "Wires carry currents for a hundred years without losing any metal at one end or gaining it at the other, so it is not the atoms that move.",
        };
      },
    ],
    2: [
      (r) => {
        const [metal, salt, use] = r.pick([["silver", "rock salt", "A silversmith beats a sheet of silver thinner and thinner"], ["lead", "fluorite", "A roofer hammers a sheet of lead around a corner"], ["copper", "rock salt", "A press squeezes a copper disk into a coin"], ["aluminum", "magnesium oxide", "A mill rolls a block of aluminum into foil"]] as const);
        return {
          question: `${use}. The same treatment turns a crystal of ${salt} into powder. Both are made of layers of atoms. What makes the difference?`,
          right: [`After a slide, the atoms of ${metal} have neighbors as good as before, but in ${salt} equal charges can meet`, "The free electrons hold any neighbor. Plus and minus hold only the other kind, so a shifted layer is pushed away and the crystal splits."],
          wrong: [[`The atoms of ${metal} are held together more weakly`, "It takes 2 eV or more to pull an atom out of either one, and that is a lot. Sliding does not pull atoms out, it only gives them new neighbors.", "blame-the-bonds"], [`${capital(metal)} has no layers of atoms, since it is not a real crystal`, "It does not look like one, but it is made of many small crystals grown together.", "from-outside"]],
          solution: ["Under the blow, layers of atoms are shifted past each other in both.", `In ${salt} plus sits beside minus. One step along the row, and plus stands beside plus. The layers push each other away.`, `In ${metal} all atoms are alike, and the free electrons hold them whatever their neighbors are.`, "So the metal gets a new shape, and the other crystal splits."],
          sense: "It is the reason why cups are pressed from metal, while a china cup breaks.",
          because: `Even a crystal of ${salt} can be bent a little if the layers slide in just the one direction that never brings equal charges face to face, which shows that the charges are what matters.`,
        };
      },
      (r) => {
        const [low, high] = r.shuffle([["0.5 eV", "pull one molecule away from the others"], ["5 eV", "tear one hydrogen off the molecule"]]) as [string, string][], T = r.pick(["0 °C", "20 °C", "100 °C"]), smaller = low[0] === "0.5 eV" ? low : high;
        return {
          question: `For water, it takes about ${low[0]} to ${low[1]}, and about ${high[0]} to ${high[1]}. What do you expect to rise from ${T === "0 °C" ? "melting ice at 0 °C" : `water at ${T}`}?`,
          right: ["Whole water molecules, and practically no hydrogen", `To ${smaller[1]} costs ten times less. In an exponent that makes a gigantic difference.`],
          wrong: [["Hydrogen and oxygen, since heat breaks the bonds", "Heat breaks the weakest hold first, and that is the one between molecules. The shared bonds stay.", "which-bond"], ["About ten water molecules for each hydrogen", "Ten times the energy does not make it ten times as rare. The chance falls as e to the power of the energy over k T, so it is rarer by more than 10⁵⁰ times.", "grows-evenly"]],
          solution: ["Heat offers about 0.03 eV for each atom, and now and then a molecule gets much more.", "How often goes as e^(−W/(k T)), with the energy W needed.", "For 0.5 eV that is rare, and it is what we call evaporating. For 5 eV it practically never happens."],
          sense: "You can boil a kettle beside a candle flame without an explosion. With hydrogen you could not.",
          because: "Catch the vapor on a cold plate, and drops of plain water run down. Nothing has to be put together again first.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), [a, b, ka, kb] = r.pick([["melts at 80 °C and carries no current, solid or molten", "melts at 801 °C and carries a current when molten", "whole molecules", "ions"], ["melts at 801 °C and carries a current only when molten", "melts at 660 °C and carries a current even when solid", "ions", "a metal"], ["melts at 186 °C, and the melt carries no current", "does not melt in any oven and carries no current", "whole molecules", "a net of shared electrons"]] as const);
        return {
          question: `${who} has two unknown powders. The first one ${a}. The second one ${b}. What are they made of?`,
          right: [`The first of ${ka}, the second of ${kb}`, "The melting point tells how strongly the pieces hold, and the current tells whether charges can move."],
          wrong: [[`The first of ${kb}, the second of ${ka}`, "It is just the other way around. Go through the clues again, one by one.", "which-bond"], ["Both of the same, since both are powders", "Powder is only the shape from outside. Any solid can be ground.", "from-outside"]],
          solution: ["Low melting point: the pieces hold weakly. That points to whole molecules.", "High melting point: charged atoms, a metal, or a net of shared electrons.", "A current in the solid means free electrons, a current only in the melt means charged atoms that are now free to move, and no current at all means that no charge is free."],
          sense: "These two small tests, a flame and a battery, were among the first that chemists used.",
          because: "Test the claim backward. Naphthalene and sugar, salt, aluminum and diamond show just these pairs of properties, and their bonds are known.",
        };
      },
      (r) => {
        const [thing, split, tear] = r.pick([["Mica", "You can peel it into thin clear leaves with a fingernail", "a leaf itself is hard to tear"], ["Graphite", "It rubs off on paper in tiny flakes", "a single sheet of its atoms is one of the strongest things known"], ["Talc", "It feels slippery, because thin plates slide off", "the plates themselves stay whole"]] as const);
        return {
          question: `${thing} is an odd mineral. ${split}, but ${tear}. What must its bonds be like?`,
          right: ["Strong along the sheets, weak from one sheet to the next", "One crystal can use two kinds of glue. What gives way is the weak kind between the sheets."],
          wrong: [["Weak everywhere, since it comes apart so easily", `Then the sheets would fall apart too, and ${tear}.`, "blame-the-bonds"], ["Equally strong everywhere, but the rock around it pressed it into leaves", "Pressure from outside does not make smooth leaves that are only a few atoms thick. The layers come from the way its atoms are bound.", "from-outside"]],
          solution: [`Two facts are given. Between the sheets it comes apart easily, and ${tear}.`, "So there are two different holds in one crystal.", "Along the sheet atoms share electrons or attract as ions. From sheet to sheet there is only a weak hold."],
          sense: "Pencils, powder and the windows of old stoves all use this.",
          because: "If all bonds were equal, it would split in every direction equally well, and the pieces would be grains and not leaves.",
        };
      },
    ],
    3: [
      (r) => {
        const [right, up] = r.pick([[1, 0], [0, 1], [1, 1], [2, 0], [0, 2], [2, 1], [1, 2], [3, 1], [2, 2], [3, 2]]), odd = (right + up) % 2 === 1, salt = r.pick(["table salt", "magnesium oxide", "lithium fluoride"]);
        const slide = [right ? `${right} ${right === 1 ? "place" : "places"} to the right` : "", up ? `${up} ${up === 1 ? "place" : "places"} forward` : ""].filter(Boolean).join(" and "), both: [string, string] = ["Every plus has a plus below it, and the layers push each other away", "Every plus has a minus below it again, and the layers hold as before"];
        return {
          question: `A layer in a crystal of ${salt} looks like a chessboard of plus and minus charges. The layer above has the colors swapped, so that every plus lies on a minus. Now the upper layer is shifted ${slide}. What does each plus lie on?`,
          right: [both[odd ? 0 : 1], `Each single place swaps the colors once. ${right + up} ${right + up === 1 ? "swap leaves them wrong" : odd ? "swaps leave them wrong" : "swaps bring them back"}.`],
          wrong: [[both[odd ? 1 : 0], `Count the places: ${right + up} in all. Each one swaps plus and minus, and an ${odd ? "odd number leaves them swapped" : "even number brings them back"}.`, right + up === 1 ? "which-bond" : "one-image-only"], ["It makes no difference, since the glue holds any neighbor equally well", "That is so in a metal, where free electrons hold everything. Here a plus attracts only a minus.", "which-bond"]],
          solution: ["On a chessboard, every step along a row or a column goes to the other color.", `The shift is ${right} + ${up} = ${right + up} such steps.`, `So the colors have changed ${right + up} ${right + up === 1 ? "time" : "times"}, and in the end each plus lies on a ${odd ? "plus" : "minus"}.`, odd ? "Equal charges push each other away, and the crystal splits here." : "The layers hold as before the shift."],
          sense: "It fits what a hammer shows: on the way, most shifts bring equal charges face to face, and few crystals of ions survive that.",
          because: `Draw two small chessboards on clear paper, lay one on the other, and shift it. After a shift of ${right + up} ${right + up === 1 ? "place" : "places"} in all, ${odd ? "equal colors cover each other" : "opposite colors cover each other"}.`,
        };
      },
      (r) => {
        const [loose, tight] = r.pick([["diamond", "copper"], ["silicon", "gold"], ["germanium", "aluminum"]] as const);
        return {
          question: `In ${loose} each atom has only 4 neighbors and most of the space is empty. In ${tight} each atom has 12 neighbors, packed like oranges. Why does ${loose} not pack as tightly?`,
          right: ["Its bonds point in fixed directions, four to an atom", "Shared electrons sit between two atoms, in four directions. A tighter pile would have the neighbors where no bond points."],
          wrong: [["Its bonds are weaker, so they cannot pull the atoms together", `Each of its bonds is strong, stronger than what one single neighbor adds in ${tight}. What keeps the atoms apart is that the bonds have directions.`, "blame-the-bonds"], ["Its atoms are too large to have 12 neighbors", "Equal balls can always be packed with 12 neighbors, however large they are. Size cannot be the reason.", "stuff-not-symmetry"]],
          solution: [`In ${tight} the glue is the free electrons. It has no direction, so the atoms get as close to as many others as they can: 12.`, `In ${loose} each bond is a pair of shared electrons between two atoms, and an atom has just four of them, in fixed directions.`, "So each atom can hold four neighbors, and the space between must stay empty."],
          sense: "The same thing happens in ice. Its bonds have directions too, so it has holes, and it floats.",
          because: "Silicon and germanium shrink when they melt: once the fixed directions are lost, the atoms do move closer together and get more neighbors.",
        };
      },
      (r) => {
        const cup = r.pick(["a glass", "a lake", "a bucket", "a pond"]);
        return {
          question: `Ice floats in ${cup}, so it takes more room than the same amount of water. When it melts, it shrinks by about 8%. What happens to the molecules?`,
          right: ["Some of their bonds let go, and molecules move into the open spaces of the pattern", "In ice each molecule is held by four neighbors in an open, six-sided pattern. When that breaks down, they crowd closer."],
          wrong: [["The molecules themselves get smaller", "Nothing happens inside a molecule at 0 °C. Its atoms share electrons, and that takes ten times as much energy to change.", "which-bond"], ["Air that was frozen in escapes", "Perfectly clear ice without any air floats just as well. The room is in the pattern.", "from-outside"]],
          solution: ["In ice each molecule is held by hydrogen bonds to four neighbors, in fixed directions.", "That makes an open pattern with six-sided holes.", "Heat loosens some of these bonds. The pattern gives way, and molecules slip into the holes.", "The same molecules now take less room."],
          sense: "Nearly every other solid sinks in its own melt, because its pattern is packed more tightly than the liquid.",
          because: "Press very hard on ice near 0 °C and it melts, for pressure favors whatever takes less room, and here that is the liquid.",
        };
      },
    ],
  }),
};

const cell: Idea = {
  id: "cell", name: "Count the atoms, measure the cell",
  spot: "Atoms at corners, edges or faces of a cube are to be counted, or a distance between atoms is to be found from a density or an X-ray angle.",
  teach: [
    "Suppose you want to know how large one brick is, but you may only look at the whole wall from far away. Weigh the wall, measure it, and count the bricks. The size of one brick follows. With crystals it works in the same way, and it needs three small tools.",
    "The first is honest counting. The cell is drawn as a cube, but its walls are only lines in our mind, and an atom on such a line belongs to every cube that touches it. At a corner eight cubes meet, along an edge four, at a face two.",
    "The second is weighing. The mass of one mole, divided by the number of atoms in it, is the mass of one atom. The mass of the atoms in the cube, divided by the density, gives the room that the cube takes. The cube root of this room is its edge.",
    "The third is X-rays. A wave that goes down to the next layer and up again has 2 d sin θ farther to go. The first strong spot is where this is one whole wavelength. So d = λ / (2 sin θ). Two ways that have nothing in common, scales and waves, give the same distance. That is how we know that atoms are really there.",
  ],
  see: {
    demo: { plot: "bragg" },
    guess: "With the slider at 1 the wave is as long as the distance between the layers, and the first strong beam comes at 30°. Now take layers twice as far apart, which is 0.5 on the slider. Will the first beam come at a larger or a smaller angle, and will there be more beams or fewer?",
    saw: "It moves down to 14.5°, and there are 4 strong beams instead of 2. Wide layers crowd their beams together near small angles. That is why large molecules, with cells many nanometers wide, give pictures with thousands of fine spots.",
  },
  plan: [
    "Draw the cube and mark each atom. Corners count an eighth, edges a quarter, faces a half, inside a whole.",
    "For a density: mass of the atoms in the cube, divided by the density, is the volume. Then take the cube root.",
    "For X-rays: write 2 d sin θ = m λ first, then solve for what is asked.",
    "Check that the result is a few tenths of a nanometer.",
  ],
  say: {
    ask: "How can anyone know how far apart two atoms are, when nobody can put a ruler between them?",
    points: ["X-rays are about as long as the distance between atoms", "Reflections from all layers add up only at certain angles", "The angle and the wavelength give the distance", "Weighing and counting atoms gives the same number"],
    model: "You send X-rays through the crystal. Every layer of atoms reflects a little, and only at certain angles do all the reflections arrive in step. From the angle and the wavelength you work out the distance between the layers. And you can check it: the density and the number of atoms tell how much room each atom has, and that gives the same distance.",
  },
  step: "How much room has one atom?",
  before: { lesson: "diffraction", what: "why waves from many equal layers add up only at certain angles" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const kind = r.int(0, 4);
      if (kind === 0) {
        const four = r.chance(0.6), [name, , , a] = four ? r.pick([...FACES, ...DIAMONDS]) : r.pick(MIDDLE), spots: SpotName[] = !four ? ["corners", "center"] : a === 0.3567 || a > 0.54 ? ["corners", "faces", "four"] : ["corners", "faces"];
        const million = r.pick([1, 5, 20, 30, 50, 200]), z = spots.reduce((n, s) => n + SPOTS[s][0].length * SPOTS[s][1], 0), balls = spots.reduce((n, s) => n + SPOTS[s][0].length, 0), one = million === 1;
        return {
          question: `In ${name} the atoms sit like this: ${spots.map((s) => SPOTS[s][2]).join(", ").replace(/, ([^,]*)$/, " and $1")}. ${one ? "How many atoms does that make for one cube?" : `A tiny grain is made of ${million} million such cubes. How many million atoms are in it?`}`,
          right: { value: z * million, why: `One cube has ${spots.map((s) => `${SPOTS[s][0].length} × ${SPOTS[s][1] === 1 ? 1 : part(1 / SPOTS[s][1])}`).join(" + ")} = ${z} atoms${one ? "." : `, and ${million} × ${z} = ${num(z * million)}.`}` },
          wrong: [
            { value: balls * million, why: "You counted every ball in the drawing as a whole one. The cubes next door count the same balls.", mistake: "whole-atoms", work: [`${spots.map((s) => SPOTS[s][0].length).join(" + ")} = ${balls}`, ...(one ? [] : [`${balls} × ${million} = ${num(balls * million)}`])] },
            { value: (z + 1) * million, why: "You gave each corner atom to 4 cubes. That holds on squared paper. In space there are 4 more cubes above.", mistake: "whole-atoms", work: [`8 × ¼ = 2 for the corners`, `Together ${z + 1}${one ? "" : `, times ${million} = ${num((z + 1) * million)}`}`] },
            ...(one ? [{ value: z - 1, why: "The corners are missing. Eight eighths make one more atom.", mistake: "stopped-early", work: [`${z} − 1 = ${z - 1}`] }] : [{ value: z, why: `${z} is the number for one cube. The grain has ${million} million of them.`, mistake: "stopped-early", work: [`One cube: ${z}`] }]),
          ],
          typed: { unit: one ? "atoms" : "million atoms", hint: "A corner belongs to 8 cubes and a face to 2. An atom inside belongs to one cube alone." },
          solution: [`Corners: 8 cubes meet at each, so 8 × ⅛ = 1 atom.`, ...(spots.includes("faces") ? ["Faces: 2 cubes share each, so 6 × ½ = 3 atoms."] : []), ...(spots.length > (four ? 2 : 1) ? [`Inside: ${four ? "4 atoms belong" : "1 atom belongs"} to this cube alone.`] : []), `Together ${z}${one ? " atoms." : `, and in the grain ${million} million × ${z} = ${num(z * million)} million.`}`],
          sense: `So ${z === 2 ? "less than a quarter" : z === 4 ? "less than a third" : "less than half"} of the ${balls} balls in the drawing belong to the cube.`,
          proof: () => kept(spots.flatMap((s) => [...SPOTS[s][0]])) * million,
        };
      }
      if (kind === 1) {
        const [crystal, a, whereA, b, whereB] = r.pick(COMPOUNDS), first = r.chance(0.5), [atom, where, other, elsewhere] = first ? [a, whereA, b, whereB] : [b, whereB, a, whereA], count = (w: SpotName[]) => w.reduce((n, s) => n + SPOTS[s][0].length * SPOTS[s][1], 0), balls = where.reduce((n, s) => n + SPOTS[s][0].length, 0), z = count(where), rest = count(elsewhere), both = r.chance(0.4), answer = both ? z + rest : z;
        const say = (w: SpotName[]) => w.map((s) => SPOTS[s][2]).join(" and "), allBalls = balls + elsewhere.reduce((n, s) => n + SPOTS[s][0].length, 0);
        return {
          question: `The cube of ${crystal} has atoms of ${atom}, ${say(where)}. And it has atoms of ${other}, ${say(elsewhere)}. How many atoms ${both ? "of both kinds together" : `of ${atom}`} belong to one cube?`,
          right: { value: answer, why: `${capital(atom)}: ${where.map((s) => `${SPOTS[s][0].length} × ${SPOTS[s][1] === 1 ? 1 : part(1 / SPOTS[s][1])}`).join(" + ")} = ${z}.${both ? ` ${capital(other)}: ${rest}. Together ${answer}.` : ""}` },
          wrong: [
            { value: both ? allBalls : balls, why: "You counted every ball as a whole one. Most of them are shared with the cubes next door.", mistake: "whole-atoms", work: [`All the balls in the drawing: ${both ? allBalls : balls}`] },
            { value: both ? z : z + rest, why: both ? `That is ${atom} alone. The question asks for both kinds.` : `That is both kinds together. The question asks for ${atom}.`, mistake: "stopped-early", work: [both ? `${capital(atom)}: ${z}` : `${z} + ${rest} = ${z + rest}`] },
            { value: (both ? allBalls : balls) / 2, why: "You gave every atom to two cubes. That is right only for a face.", mistake: "whole-atoms", work: [`${both ? allBalls : balls} ÷ 2 = ${num((both ? allBalls : balls) / 2)}`] },
            { value: (both ? allBalls : balls) / 8, why: "You gave every atom to eight cubes. That is right only for a corner.", mistake: "whole-atoms", work: [`${both ? allBalls : balls} ÷ 8 = ${num((both ? allBalls : balls) / 8)}`] },
          ],
          typed: { unit: "atoms", hint: "Corners count an eighth, edges a quarter, faces a half, and atoms inside a whole." },
          solution: [`${capital(atom)}: ${where.map((s) => `${SPOTS[s][0].length} × ${SPOTS[s][1] === 1 ? 1 : part(1 / SPOTS[s][1])}`).join(" + ")} = ${z}.`, `${capital(other)}: ${elsewhere.map((s) => `${SPOTS[s][0].length} × ${SPOTS[s][1] === 1 ? 1 : part(1 / SPOTS[s][1])}`).join(" + ")} = ${rest}.`, both ? `Together ${z} + ${rest} = ${answer}.` : `The question asks for ${atom}: ${z}.`],
          sense: `So ${atom} and ${other} come as ${z} to ${rest}${gcd(z, rest) > 1 ? `, which is ${z / gcd(z, rest)} to ${rest / gcd(z, rest)}` : ""}. The whole crystal has them in the same ratio, and that is its chemical formula.`,
          proof: () => kept(where.flatMap((s) => [...SPOTS[s][0]])) + (both ? kept(elsewhere.flatMap((s) => [...SPOTS[s][0]])) : 0),
        };
      }
      if (kind === 2) {
        const [name, M, rho] = r.pick([...FACES, ...MIDDLE, ...DIAMONDS]), room = round((M / 1000 / rho / NA) * 1e29, 3), nm3 = room / 100, side = Math.cbrt(nm3);
        return {
          question: `From its density you find that each atom of ${name} has ${num(room)} × 10⁻²⁹ cubic meters for itself. Picture this room as a little cube. How long is its side, in nanometers?`,
          right: { value: side, why: `${num(room)} × 10⁻²⁹ is ${num(room * 10)} × 10⁻³⁰. The cube root is ${num(side * 10)} × 10⁻¹⁰ m, which is ${num(side)} nm.` },
          wrong: [
            { value: nm3, why: `${num(nm3)} is the room in cubic nanometers. The side is its cube root.`, mistake: "stopped-early", work: [`${num(room)} × 10⁻²⁹ m³ = ${num(nm3)} nm³`] },
            { value: side * 10, why: "The digits are right. 10⁻¹⁰ m is only a tenth of a nanometer.", mistake: "lost-powers", work: [`${num(side * 10)} × 10⁻¹⁰ m`] },
            { value: Math.cbrt(room) / 10, why: `The cube root of ${num(room)} goes with 10⁻³⁰ or 10⁻²⁷, not with 10⁻²⁹. Make the power divisible by 3 first.`, mistake: "lost-powers", work: [`The cube root of ${num(room)} is ${num(Math.cbrt(room))}`, `${num(Math.cbrt(room))} × 10⁻¹⁰ m = ${num(Math.cbrt(room) / 10)} nm`] },
            { value: Math.sqrt(nm3), why: "You took the square root. That gives the side of a square. A cube needs the cube root.", mistake: "grows-evenly", work: [`√${num(nm3)} = ${num(Math.sqrt(nm3))}`] },
          ],
          typed: { unit: "nm", hint: "Write the room with 10⁻³⁰. Its cube root is 10⁻¹⁰." },
          solution: [`A cube with side s has the volume s × s × s. So the side is the cube root of the room.`, `Make the power divisible by 3: ${num(room)} × 10⁻²⁹ = ${num(room * 10)} × 10⁻³⁰.`, `The cube root of ${num(room * 10)} is ${num(side * 10)}, and that of 10⁻³⁰ is 10⁻¹⁰.`, `So s = ${num(side * 10)} × 10⁻¹⁰ m = ${num(side)} nm.`],
          sense: "Atoms are a few tenths of a nanometer wide, so this is just the size to expect.",
          proof: () => solve((s) => s * s * s - nm3, 0, 5),
        };
      }
      const [name, a] = r.chance(0.5) ? (([n, , , e]) => [n, e] as const)(r.pick([...FACES, ...MIDDLE])) : (([n, , e]) => [n, e] as const)(r.pick(SALTS)), wave = r.pick(RAYS), angle = spot(a / 2, wave), d = wave / (2 * Math.sin(angle * rad));
      return {
        question: `X-rays with a wavelength of ${wave} nm fall on a crystal of ${name}. One set of layers gives its first strong spot when the rays make an angle of ${num(angle, 4)}° with them. How far apart are these layers?`,
        right: { value: d, why: `The way down and up is 2 d sin θ, and it is one wavelength. So d = ${wave} / (2 × ${num(Math.sin(angle * rad), 4)}) = ${num(d)} nm.` },
        wrong: [
          { value: 2 * d, why: "The 2 is missing. The wave goes down to the next layer and comes up again, so the extra way is there twice.", mistake: "rule-piece", work: [`${wave} / ${num(Math.sin(angle * rad), 4)} = ${num(2 * d)} nm`] },
          { value: 2 * wave * Math.sin(angle * rad), why: "The sine ended up on the wrong side. A smaller angle must mean wider layers.", mistake: "rule-piece", work: [`2 × ${wave} × ${num(Math.sin(angle * rad), 4)} = ${num(2 * wave * Math.sin(angle * rad))} nm`] },
          { value: d * 10, why: "The digits are right, but a power of ten slipped. Layers this far apart would have room for ten atoms between them.", mistake: "lost-powers", work: [`d = ${num(d * 10)} nm`] },
        ],
        typed: { unit: "nm", hint: "Write 2 d sin θ = m λ. For the first spot m is 1." },
        solution: [`The wave from the next layer has gone 2 d sin θ farther. At the first strong spot this is one wavelength: 2 d sin θ = λ.`, `So d = λ / (2 sin θ), with sin ${num(angle, 4)}° = ${num(Math.sin(angle * rad), 4)}.`, `d = ${wave} / ${num(2 * Math.sin(angle * rad), 4)} = ${num(d)} nm.`],
        sense: "A few tenths of a nanometer, as it must be for layers of atoms.",
        proof: () => solve((x) => 2 * x * Math.sin(angle * rad) - wave, 0, 50),
      };
    }
    if (level === 2) {
      if (r.chance(0.55)) {
        const kind = r.int(0, 2), [name, M, rho] = r.pick(kind === 0 ? FACES : kind === 1 ? MIDDLE : DIAMONDS), z = [4, 2, 8][kind], where = [["corners", "faces"], ["corners", "center"], ["corners", "faces", "four"]][kind] as SpotName[], balls = [14, 9, 18][kind];
        const grams = M / NA, room = (z * grams) / 1000 / rho, edge = Math.cbrt(room) * 1e9, E = Math.cbrt(room * 1e30);
        return {
          question: `${num(M, 4)} grams of ${name} are 6.022 × 10²³ atoms, and one cubic meter weighs ${num(rho)} kg. Its cubes have an atom at each corner${kind === 1 ? " and one in the very middle" : ` and one in the middle of each face${kind === 2 ? ", and 4 more inside" : ""}`}. How long is the edge of such a cube, in nanometers?`,
          right: { value: edge, why: `The cube holds ${z} atoms of ${num(grams, 4)} g each. They fill ${num(room, 4)} m³, and the cube root is ${num(edge)} nm.` },
          wrong: [
            { value: edge * Math.cbrt(balls / z), why: `You put ${balls} atoms into the cube. Only ${z} belong to it, the others belong to its neighbors.`, mistake: "whole-atoms", work: [`${balls} atoms weigh ${num(balls * grams, 4)} g`, `Cube root of their room: ${num(edge * Math.cbrt(balls / z))} nm`] },
            { value: edge / Math.cbrt(z), why: `That is the side of the room for one atom. This cube holds ${z} of them.`, mistake: "stopped-early", work: [`One atom: ${num(grams, 4)} g`, `Cube root of its room: ${num(edge / Math.cbrt(z))} nm`] },
            { value: E, why: "That is in units of 10⁻¹⁰ m. A nanometer is ten times as long.", mistake: "lost-powers", work: [`${num(E, 4)} × 10⁻¹⁰ m`] },
            { value: room * 1e27, why: "That is the volume of the cube in cubic nanometers. The edge is its cube root.", mistake: "stopped-early", work: [`${num(room, 4)} m³ = ${num(room * 1e27)} nm³`] },
          ],
          typed: { unit: "nm", hint: "How many atoms belong to one cube, and what do they weigh? Their mass divided by the density is the volume." },
          solution: [
            `Count: ${where.map((s) => `${SPOTS[s][0].length} × ${SPOTS[s][1] === 1 ? 1 : part(1 / SPOTS[s][1])}`).join(" + ")} = ${z} atoms belong to one cube.`,
            `One atom weighs ${num(M, 4)} / (6.022 × 10²³) = ${num(grams, 4)} g, so ${z} of them weigh ${num(z * grams, 4)} g, or ${num((z * grams) / 1000, 4)} kg.`,
            `Their room is the mass divided by the density: ${num((z * grams) / 1000, 4)} / ${num(rho)} = ${num(room, 4)} m³.`,
            `The edge is the cube root of ${num(room * 1e30, 4)} × 10⁻³⁰, which is ${num(E, 4)} × 10⁻¹⁰ m = ${num(edge)} nm.`,
          ],
          sense: `So one millimeter of ${name} is about ${num(round(1 / edge, 2))} million cubes long.`,
          // Another way: how many cubes fill one cubic meter, and how many of them stand along one meter?
          proof: () => 1e9 / Math.cbrt((((rho * 1000) / M) * NA) / z),
        };
      }
      const [name, , a] = r.pick(SALTS), wave = r.pick([0.071, ...RAYS]), m = r.pick([2, 2, 3]), d = round(a / 2, 3), S = (m * wave) / (2 * d);
      if (S > 0.97) return null;
      const angle = Math.asin(S) / rad, first = Math.asin(wave / (2 * d)) / rad;
      return {
        question: `The layers in ${name} are ${num(d)} nm apart. X-rays of ${wave} nm are used. At which angle to the layers does the ${m === 2 ? "second" : "third"} strong spot come?`,
        right: { value: angle, why: `The extra way must be ${m} wavelengths: sin θ = ${m} × ${wave} / (2 × ${num(d)}) = ${num(S, 4)}, so θ = ${num(angle)}°.` },
        wrong: [
          { value: first, why: `That is the first spot. For the ${m === 2 ? "second" : "third"} one the extra way is ${m} wavelengths.`, mistake: "stopped-early", work: [`sin θ = ${wave} / ${num(2 * d)} = ${num(S / m, 4)}`, `θ = ${num(first)}°`] },
          { value: m * first, why: `The sine grows evenly, the angle does not. So the ${m === 2 ? "second" : "third"} spot is not at ${m} times the first angle.`, mistake: "grows-evenly", work: [`First spot at ${num(first, 4)}°`, `${m} × ${num(first, 4)} = ${num(m * first)}°`] },
          ...(2 * S < 1 ? [{ value: Math.asin(2 * S) / rad, why: "The 2 for the way down and up is missing, so the sine came out twice too large.", mistake: "rule-piece", work: [`sin θ = ${m} × ${wave} / ${num(d)} = ${num(2 * S, 4)}`, `θ = ${num(Math.asin(2 * S) / rad)}°`] }] : []),
          { value: S, why: `${num(S)} is the sine of the angle. The angle itself is still to be found.`, mistake: "stopped-early", work: [`${m} × ${wave} / ${num(2 * d)} = ${num(S)}`] },
        ],
        typed: { unit: "°", hint: `Use 2 d sin θ = m λ with m = ${m}. Find the sine first, then the angle.` },
        solution: [`At the ${m === 2 ? "second" : "third"} spot the wave from the next layer comes ${m} whole wavelengths late: 2 d sin θ = ${m} λ.`, `sin θ = ${m} × ${wave} / (2 × ${num(d)}) = ${num(S, 4)}.`, `The angle with this sine is ${num(angle)}°.`],
        sense: `It is more than ${m} times the first angle of ${num(first)}°, since the sine flattens out toward 90°.`,
        proof: () => solve((t) => 2 * d * Math.cos((90 - t) * rad) - m * wave, 0, 90),
      };
    }
    const wave = r.pick(RAYS);
    if (r.chance(0.5)) {
      const four = r.chance(0.5), [name, M, rho, a] = r.pick(four ? FACES : MIDDLE), angle = spot(a / 2, wave), d = wave / (2 * Math.sin(angle * rad)), edge = 2 * d, mass = rho * 1000 * (edge * 1e-9) ** 3, one = M / NA, z = mass / one, whole = four ? 4 : 2;
      return {
        question: `X-rays of ${wave} nm on ${name} give a strong spot at ${num(angle, 4)}° to the layers. It comes from layers that are half an edge of its cubic cell apart. One cubic meter of ${name} weighs ${num(rho)} kg, and ${num(M, 4)} grams are 6.022 × 10²³ atoms. How many atoms belong to one cell? (Give a whole number.)`,
        right: { value: whole, why: `The edge is ${num(edge)} nm, so the cell weighs ${num(mass, 4)} g. One atom weighs ${num(one, 4)} g, and that fits ${whole} times.` },
        wrong: [
          { value: whole / 8, why: `You took the ${num(d)} nm for the edge. The layers are only half an edge apart, so the cell is 8 times as large.`, mistake: "stopped-early", work: [`Cube of ${num(d)} nm: ${num(mass / 8, 4)} g`, `${num(mass / 8, 4)} / (${num(one, 4)}) = ${num(z / 8, 2)}`] },
          { value: whole * 8, why: "The 2 in 2 d sin θ is missing, so the layers came out twice too far apart, and the cell 8 times too large.", mistake: "rule-piece", work: [`d = ${wave} / ${num(Math.sin(angle * rad), 4)} = ${num(2 * d)} nm`, `Edge ${num(4 * d)} nm, mass ${num(mass * 8, 4)} g, which is ${num(z * 8, 2)} atoms`] },
          { value: four ? 14 : 9, why: "You counted the balls in a drawing. Most of them are shared with the cells next door. The scales count only what is really there.", mistake: "whole-atoms", work: [four ? "8 corners + 6 faces = 14" : "8 corners + 1 in the middle = 9"] },
        ],
        typed: { unit: "atoms", hint: "From the angle find the distance of the layers, then the edge and the volume of the cell. How much does it weigh, and how much does one atom weigh?" },
        solution: [
          `The layers: d = λ / (2 sin θ) = ${wave} / (2 × ${num(Math.sin(angle * rad), 4)}) = ${num(d)} nm.`, `The edge is twice that: ${num(edge)} nm, or ${num(edge * 1e-7)} cm.`,
          `The cell has a volume of ${num((edge * 1e-7) ** 3)} cm³. With ${num(rho / 1000, 4)} g for each cubic centimeter it weighs ${num(mass, 4)} g.`,
          `One atom weighs ${num(M, 4)} / (6.022 × 10²³) = ${num(one, 4)} g.`, `${num(mass, 4)} divided by ${num(one, 4)} is ${num(z, 3)}, so ${whole} atoms.`,
        ],
        sense: four ? "Four fits a cube with atoms at the corners and in the middle of all faces: 1 + 3." : "Two fits a cube with atoms at the corners and one in the middle: 1 + 1.",
        proof: () => kept([...CORNERS, ...(four ? SIDES : CENTER)]),
      };
    }
    const [name, M, a] = r.pick(SALTS), angle = spot(a / 2, wave), d = wave / (2 * Math.sin(angle * rad)), room = (d * 1e-9) ** 3, pair = M / 1000 / NA, rho = pair / (2 * room);
    return {
      question: `${capital(name)} is built like a chessboard in three dimensions: plus and minus ions in turn, each with a little cube of its own whose side is the distance between the layers. X-rays of ${wave} nm give the first strong spot at ${num(angle, 4)}°. One pair of ions weighs ${num(pair, 4)} kg. What density does that give, in kg for each cubic meter?`,
      right: { value: rho, why: `The layers are ${num(d)} nm apart. A pair fills two little cubes, ${num(2 * room, 4)} m³, and ${num(pair, 4)} / (${num(2 * room, 4)}) is about ${num(rho)} kg/m³.` },
      wrong: [
        { value: 2 * rho, why: "You put a whole pair into one little cube. Each ion has a cube of its own, so a pair needs two.", mistake: "whole-atoms", work: [`${num(pair, 4)} / (${num(room, 4)}) = ${num(2 * rho)}`] },
        { value: rho / 8, why: "The 2 in 2 d sin θ is missing. The layers came out twice too far apart, and the cubes 8 times too large.", mistake: "rule-piece", work: [`d = ${wave} / ${num(Math.sin(angle * rad), 4)} = ${num(2 * d)} nm`, `Density ${num(rho / 8)}`] },
        { value: rho / 1000, why: "That is in grams for each cubic centimeter. The question asks for kilograms in a cubic meter, a thousand times as many.", mistake: "lost-powers", work: [`${num(rho / 1000)} g/cm³`] },
      ],
      typed: { unit: "kg/m³", hint: "Find the side of the little cube from the angle. How many little cubes does one pair of ions fill?" },
      solution: [`d = λ / (2 sin θ) = ${wave} / (2 × ${num(Math.sin(angle * rad), 4)}) = ${num(d, 4)} nm.`, `Each ion has a cube of ${num(d, 4)} nm, which is ${num(room, 4)} m³.`, `A pair has two of them: ${num(2 * room, 4)} m³.`, `Density is mass divided by volume: ${num(pair, 4)} / (${num(2 * room, 4)}) = ${num(rho)} kg/m³.`],
      sense: `That is ${num(rho / 1000, 2)} times the density of water, and scales show the same. X-rays and scales agree.`,
      proof: () => { const perMeter = (2 * Math.sin(angle * rad)) / (wave * 1e-9); return ((perMeter * perMeter * perMeter) / 2) * pair; },
    };
  },
};

const growth: Idea = {
  id: "growth", name: "Where a new atom finds a hold", concept: true,
  spot: "The question asks how a crystal got its faces, which faces are left in the end, or why one crystal grows and another does not.",
  teach: [
    "Watch dry leaves on a windy day. On the open pavement no leaf stays where it lands. In a corner between two walls they pile up. The wind blows everywhere alike, but the corner offers a hold on several sides. For atoms the wind is heat. On a smooth face an atom has a neighbor only below and is soon gone. At the end of an unfinished row it has neighbors on three sides, and it stays.",
    "So crystals do not grow like a snowball that collects whatever hits it. They grow at the ends of rows. Row by row a layer is filled, and when it is full, the good places are gone. That is why finished faces are so smooth, and why the outside shows the layers inside.",
    "Rough faces, cut at a slant through the layers, are full of such corners and move outward quickly. Smooth faces wait. And the quick ones cut themselves off: the farther a face runs ahead, the smaller it gets between its slow neighbors, until it is only an edge.",
    "A smooth face that wants to go on needs a corner that never closes. A screw fault gives it one: a ramp that winds up around a point, with a step that turns and turns.",
  ],
  plan: [
    "Forget the outside. Ask what an atom finds at each place: how many neighbors would hold it?",
    "Rough places and unfinished rows hold it well and grow fast. Smooth full layers hardly grow.",
    "For the final shape follow the slow faces. The fast ones cut themselves off.",
    "When a layer is full, ask where the next corner comes from.",
  ],
  say: {
    ask: "A friend breaks a corner off a crystal and hangs it into strong salt water again. Why does the corner grow back first?",
    points: ["The broken place is rough and full of corners", "There an atom has several neighbors and stays", "On the smooth faces it has only one and leaves again", "When the broken place is smooth too, the fast growth is over"],
    model: "The break is rough. It is full of steps and corners where a new atom has neighbors on several sides, so nearly every atom that lands there stays. On the smooth faces an atom has only the one below it and is soon knocked off again. So the broken place fills up first, and once it is smooth it grows as slowly as the rest.",
  },
  step: "The notch",
  make: (r, level): Made | null => (level === 3 && r.chance(0.3) ? spiral(r) : growthCases(r, level)),
};

/** A numerical one among the situations: how fast the ramp of a screw fault carries a face outward. */
function spiral(r: Random): Made {
  const [name, layer] = r.pick([["salt", 0.28], ["silicon carbide", 0.25], ["alum", 0.61], ["sugar", 0.77]] as const), turns = r.pick([2, 3, 5, 8, 10, 20]), hours = r.pick([10, 12, 24, 48]), seconds = hours * 3600, thick = (layer * turns * seconds) / 1e6;
  return {
    question: `A screw fault comes out of a growing face of ${name}. The step winds around it ${turns} times in every second, and each time the face rises by one layer of ${layer} nanometers. By how many millimeters does the face grow in ${hours} hours?`,
    right: { value: thick, why: `In ${hours} hours there are ${num(turns * seconds)} turns, and ${num(turns * seconds)} × ${layer} nm is ${num(thick)} mm.` },
    wrong: [
      { value: thick / 60, why: "You counted minutes as if they were seconds. An hour has 3,600 seconds.", mistake: "lost-powers", work: [`${hours} × 60 = ${num(hours * 60)}`, `${num(hours * 60)} × ${turns} × ${layer} nm = ${num(thick / 60)} mm`] },
      { value: thick * 1000, why: "That is in micrometers. A millimeter is 1,000 of them, or a million nanometers.", mistake: "lost-powers", work: [`${num(turns * seconds * layer)} nm = ${num(thick * 1000)} micrometers`] },
      { value: thick / turns, why: `You let the step go around once in a second. It does so ${turns} times.`, mistake: "stopped-early", work: [`${num(seconds)} × ${layer} nm = ${num(thick / turns)} mm`] },
    ],
    typed: { unit: "mm", hint: "How many times does the step go around in all? Each time adds one layer. A millimeter is a million nanometers." },
    solution: [`${hours} hours are ${hours} × 3,600 = ${num(seconds)} seconds.`, `In that time the step goes around ${num(seconds)} × ${turns} = ${num(turns * seconds)} times. Each time adds one layer.`, `${num(turns * seconds)} × ${layer} nm = ${num(turns * seconds * layer)} nm.`, `A millimeter is 1,000,000 nm, so that is ${num(thick)} mm.`],
    sense: "One thin layer at a time sounds hopeless, and still it makes a crystal that you can hold in your hand after a few weeks.",
    proof: () => { let height = 0; for (let h = 0; h < hours; h++) for (let m = 0; m < 60; m++) height += 60 * turns * layer * 1e-9; return height * 1000; },
  };
}

const growthCases = fromCases({
  1: [
    (r) => {
      const [stone, shape, place] = r.pick([["Pyrite", "shiny cubes with sharp edges", "in soft clay"], ["Quartz", "six-sided columns with a pointed end", "in hollows of the rock"], ["Garnet", "balls with twelve flat faces", "in a flaky gray rock"], ["Fluorite", "clear cubes", "in old mines"], ["Alum", "eight-sided double pyramids", "in a jar on the windowsill"]] as const);
      return {
        question: `${stone} is found as ${shape}, ${place}. Nobody has touched it. Where do the flat faces come from?`,
        right: ["From layers of atoms that were filled up one after the other", "A layer grows at its edge until it is full. What you see is a full layer."],
        wrong: [["The stuff around it pressed it flat", "Pressure from outside gives dents and cracks. It cannot give the same angles in every place on Earth.", "from-outside"], ["It was once a round lump, and its sides wore off", "Wearing makes things rounder, as you see on every beach. Edges go first.", "from-outside"]],
        solution: ["Inside, the atoms lie in regular layers.", "New atoms stay where they have several neighbors, so they fill one layer up before the next begins.", "A finished layer is flat, and that is the face."],
        sense: "Break it, and many crystals show new flat faces inside, along the same layers.",
        because: `Every piece of ${stone.toLowerCase()} has the same angles between its faces, wherever it grew. Only something that all pieces share can cause that, and that is their pattern of atoms.`,
      };
    },
    (r) => {
      const [crystal, pieces] = r.pick([["rock salt", "little blocks with square corners"], ["calcite", "slanted blocks, all leaning at the same angle"], ["lead sulfide", "small shiny cubes"], ["mica", "thin flat leaves"]] as const), k = r.pick(["a paperweight", "a bottle", "a window pane"]);
      return {
        question: `Hit a lump of ${crystal}, and you get ${pieces}. Hit ${k} made of glass, and you get curved splinters of every shape. Why?`,
        right: [`${capital(crystal)} splits along its layers, and glass has no layers`, "Glass stopped in disorder when it cooled. No direction in it is easier to split than another."],
        wrong: [[`The bonds in ${crystal} are weaker than in glass`, "Weaker bonds would make it break sooner, but they would not make the pieces flat and alike.", "blame-the-bonds"], [`${capital(crystal)} was formed in flat pieces, and they were only glued together`, "It grew as one crystal. The pieces show the layers that run through all of it.", "from-outside"]],
        solution: [`In ${crystal} the atoms lie in regular layers, and between some layers the hold is weakest.`, "A crack runs along such a layer, so every piece has flat sides at the same angles.", "In glass the atoms lie in disorder. A crack finds no layer to follow, so it curves."],
        sense: "Diamond cutters use this. One tap along the layers splits the hardest stone.",
        because: "Break the pieces again and again, and the smaller ones have the same angles, down to the finest dust. So the direction of the splits is built in everywhere.",
      };
    },
    (r) => {
      const what = r.pick(["An atom of gold lands on a gold crystal", "A pair of ions lands on a crystal of salt", "A water molecule from the air lands on a snowflake", "A silicon atom lands on a silicon wafer"]);
      return {
        question: `${what}. One layer on it is unfinished: rows are complete up to a certain place. Where will the newcomer stay longest?`,
        right: ["At the end of the unfinished row", "There it has neighbors below, behind and beside. Each of them has to be overcome before it can leave."],
        wrong: [["In the middle of the smooth part, where nothing disturbs it", "There it touches only what lies below. The place looks best to us, but it holds worst.", "fault-is-damage"], ["Everywhere equally long, since it is the same stuff everywhere", "The stuff is the same, but the number of neighbors is not, and they do the holding.", "from-outside"]],
        solution: ["What holds it are its neighbors.", "On the smooth part there is one, below. At the edge of a layer there are two. At the end of a row there are three.", "Heat shakes all of them alike, so the one with the most neighbors stays longest."],
        sense: "The time grows with e to the power of the energy, so three neighbors hold not three times but thousands of times as long.",
        because: "Build it with sugar cubes and count the sides that touch another cube. On the smooth part it is one, at the edge of a layer two, and at the end of a row three.",
      };
    },
    (r) => {
      const [name, angle] = r.pick([["quartz", 120], ["ice", 120], ["salt", 90], ["beryl", 120], ["pyrite", 90]] as const), k = r.pick([5, 10, 20, 50]);
      return {
        question: `In a small crystal of ${name} two side faces meet at ${angle}°. A second crystal of ${name} is ${k} times as large. At which angle do these faces meet there?`,
        right: [`${angle}°`, "The angle belongs to the pattern of the atoms. More layers make the crystal larger and leave the angle as it is."],
        wrong: [[`More than ${angle}°, since everything is larger`, "Lengths grow, angles do not. A large sheet of paper has the same corners as a small one.", "grows-evenly"], ["At any angle, depending on the place where it grew", "Size and length of the faces do depend on the place. The angles are the same all over the world.", "from-outside"]],
        solution: ["The faces lie along layers of atoms.", "How the layers slant against each other is fixed by the pattern, and it is the same in both crystals.", `So the angle is ${angle}° again.`],
        sense: "This was noticed in 1669, long before anyone could see atoms.",
        because: "Lay the small crystal into the corner of the large one. The rows of atoms run on from one into the other, so both faces fit exactly.",
      };
    },
  ],
  2: [
    (r) => {
      const slow = r.pick([0.1, 0.2, 0.3]), k = r.pick([4, 5, 8, 10]), fast = round(slow * k, 2), days = r.pick([10, 14, 20]);
      return {
        question: `A young crystal has two kinds of faces. Those of kind A move outward by ${slow} mm a day, those of kind B by ${num(fast)} mm a day. Which faces cover it after ${days} days?`,
        right: ["Nearly only those of kind A", "The B faces run ahead and get smaller between their slow neighbors, until they end in edges or points."],
        wrong: [["Nearly only those of kind B, since they grow fastest", "They move outward fastest. But a face that runs ahead is cut off by its neighbors, like the end of a pencil that gets sharper.", "fast-is-big"], ["Both kinds equally, since all of them grow", "That would happen only if they moved outward at the same speed.", "from-outside"]],
        solution: ["A face does not spread sideways. It moves outward, and its neighbors cut it off.", `In ${days} days the B faces have gone ${num(fast * days)} mm and the A faces only ${num(slow * days)} mm.`, "So the A faces stay close to the middle and stretch far. The B faces end in edges and points."],
        sense: "The slow faces are the smooth, tightly packed layers, and these are what you see on real crystals.",
        because: "Draw a small eight-sided figure on squared paper. Shift every second side out by one square and the others by five, and look at what the lines enclose: four sides are left.",
      };
    },
    (r) => {
      const [salt, a, b] = r.pick([["salt", "on a hot stove, where the water is gone in ten minutes", "under a loose lid, where it takes two weeks"], ["alum", "in a wind from a fan, where it dries in an hour", "in a cool cupboard, where it takes a month"], ["sugar", "on a radiator, where it dries overnight", "in a jar with a cloth on top, where it takes three weeks"]] as const);
      return {
        question: `Two dishes hold the same strong solution of ${salt}. One stands ${a}. The other stands ${b}. Where do you find the large, well-formed crystals?`,
        right: ["In the slow one", "Few crystals start there, and every atom has time to leave a bad place and find the end of a row."],
        wrong: [["In the fast one, because crystals grow faster there", "They do grow faster, but thousands start at once and take the atoms from each other. The result is a crust of tiny grains.", "fast-is-big"], [`In both alike, since the same amount of ${salt} is in them`, "The same amount can make a few large crystals or thousands of small ones. How it happens decides.", "from-outside"]],
        solution: ["If the water goes quickly, far too much is dissolved at every moment. New crystals start everywhere.", "Atoms are buried before they have found a good place, so the crystals are small and full of mistakes.", "If it goes slowly, atoms land and leave many times. They stay only where they fit, on the few crystals that are there."],
        sense: "In nature the largest crystals, some as long as a bus, grew in quiet warm water for hundreds of thousands of years.",
        because: "Rocks tell the same story. Lava that cooled within days is a mass of fine grains, and granite that cooled deep down over a very long time has crystals as large as a thumbnail.",
      };
    },
    (r) => {
      const [name, over] = r.pick([["salt", "1%"], ["alum", "half a percent"], ["sugar", "2%"]] as const);
      return {
        question: `A perfect crystal of ${name} hangs in water that holds ${over} more ${name} than it can keep for long. On one face a layer has just been completed. What happens next on this face?`,
        right: ["Hardly anything, for a long time", "All corners are gone. The first few atoms of a new layer have hardly any neighbors, and they leave again before others join them."],
        wrong: [["The next layer begins at once, since atoms arrive all the time", "They do arrive all the time. But on a full layer they find no place that keeps them.", "from-outside"], ["Atoms stick to it better than ever, since it is perfect now", "Perfect means smooth, and smooth means only one neighbor for a newcomer. A flaw would hold it better.", "fault-is-damage"]],
        solution: ["The last layer grew at its edge, where a new atom had neighbors on several sides.", "Now this edge has reached the end of the face and is gone.", "A newcomer on the full layer touches only what lies below, and it leaves again.", "A new layer needs a whole island of atoms that happen to meet, and with so little too much in the water that is very rare."],
        sense: "Without faults that offer a lasting step, crystals would need water with 25% or more too much in it.",
        because: "Drop some crumbs of the same crystal on the face, and it grows at once. So atoms were never missing. What was missing was a place to begin.",
      };
    },
    (r) => {
      const [name, how] = r.pick([["alum", "falls on the floor and loses a corner"], ["salt", "gets a deep scratch from a needle"], ["sugar", "is chipped at one edge"], ["copper sulfate", "is broken in two"]] as const);
      return {
        question: `A large crystal of ${name} ${how}. You hang it back into the strong solution. Where does it grow first?`,
        right: ["At the damaged place", "It is rough there, full of steps and corners where a new atom has neighbors on several sides."],
        wrong: [["At the smooth faces, and the damaged place stays as it is", "On smooth faces a new atom has only one neighbor. The rough place holds it far better.", "fault-is-damage"], ["Everywhere equally, so the damage stays and only gets larger", "The solution is the same everywhere, but the places are not. Only some of them keep an atom.", "from-outside"]],
        solution: ["Atoms arrive from the solution at every place alike.", "What counts is how many of them stay. At a rough place they find neighbors below, behind and beside.", "So the damage fills up first. When it is smooth, the fast growth there is over."],
        sense: "People who grow crystals use this to mend broken ones.",
        because: "The same crystal in plain water dissolves fastest at its sharp corners and edges, where atoms have the fewest neighbors left, so the outcome depends on the place in both directions.",
      };
    },
  ],
  3: [
    (r) => {
      const [name, tool] = r.pick([["silicon carbide", "a good light microscope"], ["paraffin wax", "an electron microscope"], ["gold", "a needle that feels single atoms"], ["cadmium iodide", "a good light microscope"]] as const);
      return {
        question: `On a face of a ${name} crystal, ${tool} shows a very low step. It winds in a spiral around one point, like a snail shell. What does it tell you?`,
        right: ["A screw fault comes out at this point, and the face grew by the winding of its step", "The step can never reach an edge and vanish. Atoms fill in along it, and it only turns."],
        wrong: [["The face was scratched when it was cleaned", "A scratch is a groove with rough sides. This step is only one or a few atoms high, and its turns are evenly spaced.", "from-outside"], ["The crystal was about to fall apart at this point", "The fault does not weaken its growth, it makes it possible. Around the point the atoms are held nearly as well as elsewhere.", "fault-is-damage"]],
        solution: ["On a perfect face a step moves outward until it reaches the edge. Then it is gone.", "Where a screw fault comes out, one end of the step is held fast at a point. The rest runs on around it.", "Near the point a turn is short, farther out it is long, so the step winds up into a spiral."],
        sense: "These spirals were predicted in 1949, and soon after people found them on many crystals.",
        because: "Count the steps on the way from the outside to the middle: the face is one layer higher after each, so it forms a hill with a ramp, just as a stack of cut and shifted paper does.",
      };
    },
    (r) => {
      const [stuff, slowed, plain, now] = r.pick([["a little urea", "the faces that cut off the corners", "cubes", "The corners get cut off more and more, until eight slanted faces are left"], ["a dye", "the four upright sides", "cubes", "Upright columns, long and thin"], ["a trace of glue", "the floor and the top", "cubes", "Flat square plates"]] as const);
      return {
        question: `In clean water a certain salt grows as ${plain}. Now you add ${stuff}. It sticks only to ${slowed} and nearly stops the growth there. What do the crystals look like now?`,
        right: [now, "The faces that hardly move are the ones that are left in the end. All others run ahead and shrink."],
        wrong: [["Cubes as before, since the salt is the same", "The pattern inside is the same, and so are the angles. But which faces are large depends on how fast each one grows.", "stuff-not-symmetry"], [`${capital(slowed)} become tiny, since they hardly grow`, "It is the other way around. A face that hardly moves is not cut off by its neighbors, and it gets large.", "fast-is-big"]],
        solution: [`The stuff blocks the places where new atoms would stay, but only on ${slowed}.`, "These faces now move outward very slowly, the others as before.", "Slow faces win: the others run ahead and cut themselves off.", `What you get: ${now.charAt(0).toLowerCase()}${now.slice(1)}.`],
        sense: "Living things use the same trick. Shells and bones are built of crystals whose shape is steered by proteins that stick to certain faces.",
        because: "Take it to the extreme. If certain faces do not move at all while the rest grows, they stay as close to the middle as they were, and all the new stuff goes on beside them. So they get wider and wider.",
      };
    },
    (r) => {
      const [name, shape] = r.pick([["salt", "a cube"], ["alum", "an eight-sided double pyramid"], ["quartz", "a six-sided column with points"]] as const);
      return {
        question: `Someone grinds a crystal of ${name} into a perfect ball and hangs it into a strong solution of ${name}. What will it look like after it has grown to twice its size and more?`,
        right: [`${capital(shape)}`, "Flat spots appear where the smooth layers touch the ball. They move slowly, and in the end they are all that is left."],
        wrong: [["A larger ball, since the solution is the same on all sides", "The solution is the same, but the ball is not: at each place it cuts the layers at another slant, and holds new atoms differently.", "from-outside"], ["A ball with long spikes in the directions that grow fastest", "The fastest directions do run ahead, but they are cut off by the slow faces beside them. They end in corners.", "fast-is-big"]],
        solution: ["The ball lost its faces, but inside the layers are still there.", "Where a layer just touches the ball, the surface is smooth and hardly grows. Everywhere else it is a staircase of steps, and it grows fast.", "So the round parts run ahead and fill up, and flat faces spread from the smooth spots.", `In the end only the slow faces are left: ${shape}.`],
        sense: "It has been done many times, and it is a favorite experiment of crystal growers.",
        because: "The shape can depend only on the speed in each direction, and that is fixed by the layers inside, which the grinding did not touch.",
      };
    },
  ],
});

const PLACES = [["alone on a smooth face", 1], ["beside a finished edge", 2], ["in a notch", 3], ["in the outermost row of a layer", 4], ["in the middle of a full layer", 5]] as const;
const staying: Idea = {
  id: "staying", name: "How long an atom stays",
  spot: "Energies in electron volts and k T are given, and you are asked how many times longer an atom stays, or what warming does to it.",
  teach: [
    "Try to roll sixes. One six comes after about 6 throws. Two sixes at once need 36 throws, three at once 216. Each further six does not add 6 throws, it multiplies by 6.",
    "An atom that wants to leave plays such a game against its bonds. Heat throws the dice for it, a million million times and more in each second. For each further portion of energy the size of k T, a lucky throw gets rarer by a factor of 2.718, the number e. So the time goes as e^(W/(k T)), where W/(k T) counts the portions.",
    "Now compare two places. If the one holds the atom with 24 portions and the other with 8, then the first 8 are the same for both. What makes the difference are the 16 more, and the time is e¹⁶ times as long. That is how three neighbors in place of one turn into nearly nine million.",
    "Warming makes each portion larger, so the same bond is worth fewer of them. A few degrees can cut the time in half.",
  ],
  see: {
    demo: { plot: "reactionhill" },
    guess: "Here molecules climb over a hill, and a helper lowers the hill. It is the same law, with the energy saved in place of the energy that holds. The readout says that 0.1 eV less makes it 48 times faster. What will 0.2 eV less do: 96 times, or more?",
    saw: "It becomes about 2,300 times faster, which is 48 × 48. Every further tenth of an electron volt multiplies again. Equal steps in energy give equal factors, not equal amounts.",
  },
  plan: [
    "Work out the energy that holds the atom at each place: neighbors times energy for each.",
    "Take the difference between the two places.",
    "Divide by k T. That number of portions stands in the exponent.",
    "Work out e to this power. When temperatures differ, do it for each one by itself.",
  ],
  say: {
    ask: "Three neighbors instead of one hold an atom three times as strongly. Why does it stay millions of times longer, and not three times?",
    points: ["To leave, it must get all of the energy in one lucky kick", "Each further portion of k T makes such a kick 2.7 times rarer", "The portions multiply, they do not add", "Two more neighbors mean 16 more portions, so e¹⁶"],
    model: "The atom does not get loose bit by bit. It needs one kick that is strong enough. Every further portion of energy the size of k T makes such a kick 2.7 times rarer. Two more neighbors are worth 16 portions, and 2.7 multiplied by itself 16 times is nearly nine million. So the time grows by that factor.",
  },
  step: "How long does an atom stay?",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law: why things that need more energy than k T get rare so quickly" },
  make: (r, level): Made | null => {
    // Powers of e are touchy: a power of 10 or more needs four digits, or the sum does not come out as written.
    const power = (x: number) => num(x, x >= 10 ? 4 : 3), e = (x: number) => (Number.isInteger(x) ? `e${raised(x)}` : `e^${power(x)}`);
    if (level === 1) {
      const kT = r.pick([0.02, 0.025, 0.03, 0.04, 0.05]), low = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1]), more = r.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25]), x = round(more / kT, 6), high = round(low + more, 6), factor = Math.exp(x);
      if (x < 1.5 || x > 9 || high / kT > 45) return null;
      const cool = kT <= 0.03, [thing, one, two] = r.pick([["A silver atom on a silver crystal", "on a smooth face", "beside a step"], ["A gold atom on glass", "on a clean spot", "at a scratch"], ["A copper atom on copper", "on a smooth face", "at an edge"], ["A molecule of a perfume on paper", "on a dry spot", "at a greasy spot"], ["A water molecule on dust", "on a bare grain", "on a grain with a trace of salt"]].slice(0, cool ? 5 : 3));
      return {
        question: `${thing} is held by ${num(low)} eV ${one} and by ${num(high)} eV ${two}. With k T = ${kT} eV, how many times longer does it stay ${two}?`,
        right: { value: factor, why: `Only the difference counts: ${num(more)} / ${kT} = ${power(x)} portions, and ${e(x)} = ${num(factor)}.` },
        wrong: [
          { value: Math.exp(high / kT), why: `You put in all of the ${num(high)} eV. But ${num(low)} eV ${low === 1 ? "holds" : "hold"} it at the other place too.`, mistake: "not-the-difference", work: [`${num(high)} / ${kT} = ${power(high / kT)}`, `${e(round(high / kT, 6))} = ${num(Math.exp(high / kT))}`] },
          { value: x, why: `${power(x)} is the number of portions of k T. It stands in the exponent.`, mistake: "stopped-early", work: [`${num(more)} / ${kT} = ${power(x)}`] },
          { value: high / low, why: "You compared the energies. The time does not grow evenly with them, it goes as e to their power.", mistake: "grows-evenly", work: [`${num(high)} / ${num(low)} = ${num(high / low)}`] },
        ],
        typed: { unit: "times", hint: "How much more energy holds it at the second place? How many times does k T go into that?" },
        solution: [`At the second place it is held by ${num(high)} − ${num(low)} = ${num(more)} eV more.`, `In portions of k T that is ${num(more)} / ${kT} = ${power(x)}.`, `Each portion makes the time 2.718 times as long, so it is ${e(x)} = ${num(factor)} times as long.`],
        sense: `${num((100 * more) / low, 2)}% more energy, and ${num(factor, 2)} times the time. That is what an exponent does.`,
        proof: () => compound(high / kT) / compound(low / kT),
      };
    }
    if (level === 2) {
      const [here, there] = r.some([1, 2, 3, 4, 5], 2).toSorted((a, b) => b - a), w = r.pick([0.08, 0.1, 0.12, 0.15, 0.18, 0.2, 0.25, 0.3]), kT = r.pick([0.025, 0.03, 0.04, 0.05]), gap = here - there, x = round((gap * w) / kT, 6), factor = Math.exp(x), at = (n: number) => PLACES[n - 1][0];
      if (x < 2.5 || x > 13) return null;
      return {
        question: `In a crystal each neighbor holds an atom with ${w} eV, and k T is ${kT} eV. An atom ${at(here)} has ${here} neighbors, an atom ${at(there)} has ${there}. How many times longer does the first one stay?`,
        right: { value: factor, why: `${here} − ${there} = ${gap} more ${gap === 1 ? "neighbor is" : "neighbors are"} worth ${num(gap * w)} eV, which is ${power(x)} portions of k T. And ${e(x)} = ${num(factor)}.` },
        wrong: [
          { value: Math.exp((here * w) / kT), why: `You counted ${here === 2 ? "both" : `all ${here}`} neighbors. The other atom has ${there} of its own, and only the difference counts.`, mistake: "not-the-difference", work: [`${here} × ${w} / ${kT} = ${power((here * w) / kT)}`, `${e(round((here * w) / kT, 6))} = ${num(Math.exp((here * w) / kT))}`] },
          ...(gap > 1 ? [{ value: Math.exp(w / kT), why: `That is the factor for one neighbor. The first atom has ${gap} more.`, mistake: "stopped-early", work: [`${w} / ${kT} = ${num(w / kT)}`, `${e(round(w / kT, 6))} = ${num(Math.exp(w / kT))}`] }] : []),
          { value: here / there, why: "The holding energies are in this ratio. The time goes as e to the power of the energy, and that grows far faster.", mistake: "grows-evenly", work: [`${here} / ${there} = ${num(here / there)}`] },
          { value: x, why: `${power(x)} is what stands in the exponent. Now work out ${e(x)}.`, mistake: "stopped-early", work: [`${num(gap * w)} / ${kT} = ${power(x)}`] },
        ],
        typed: { unit: "times", hint: "How many neighbors more does the first atom have? What is their energy, divided by k T?" },
        solution: [`The first atom is held by ${here} × ${w} = ${num(here * w)} eV, the other by ${there} × ${w} = ${num(there * w)} eV.`, `The difference is ${num(gap * w)} eV.`, `Divided by k T that is ${num(gap * w)} / ${kT} = ${power(x)}.`, `So the first one stays ${e(x)} = ${num(factor)} times as long.`],
        sense: factor > 500 ? "While one atom sits at the better place, the other place has been taken and left again and again. So crystals grow neatly." : "Such a factor is modest. In warm surroundings, or with weak bonds, crystals do not sort their atoms very well.",
        proof: () => compound((here * w) / kT) / compound((there * w) / kT),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const kT = r.pick([0.025, 0.03, 0.04]), more = r.pick([1, 2, 2, 3]), w = r.pick([0.08, 0.1, 0.12, 0.15, 0.2, 0.25]), R = round(Math.exp((more * w) / kT), 2);
      if (R < 40 || R > 3e6) return null;
      const all = kT * Math.log(R), answer = all / more;
      return {
        question: `A microscope that shows single atoms finds this: with ${more} more ${more === 1 ? "neighbor" : "neighbors"} an atom stays ${num(R)} times as long. There k T is ${kT} eV. How strongly does one neighbor hold, in eV?`,
        right: { value: answer, why: `${num(R)} is e to the power ${num(Math.log(R))}. So ${more === 1 ? "the neighbor is" : `the ${more} neighbors are`} worth ${num(Math.log(R))} × ${kT} = ${num(all)} eV${more === 1 ? "." : `, and one of them ${num(answer)} eV.`}` },
        wrong: [
          ...(more > 1 ? [{ value: all, why: `That is the energy of ${more === 2 ? "both" : "all three"} further neighbors. The question asks for one.`, mistake: "stopped-early", work: [`${num(Math.log(R))} × ${kT} = ${num(all)} eV`] }] : []),
          { value: (R * kT) / more, why: "You let the time grow evenly with the energy. The energy stands in an exponent, so you have to ask which power of e gives this number.", mistake: "grows-evenly", work: [`${num(R)} × ${kT}${more === 1 ? "" : ` / ${more}`} = ${num((R * kT) / more)} eV`] },
          { value: Math.log(R) / more, why: "That is counted in portions of k T. Multiply by k T to get electron volts.", mistake: "stopped-early", work: [`The power is ${num(Math.log(R))}${more === 1 ? "" : `, and for one neighbor ${num(Math.log(R) / more)}`}`] },
          { value: (kT * Math.log10(R)) / more, why: "You asked which power of 10 gives this number. The rule has e in it, so the natural logarithm is needed.", mistake: "rule-piece", work: [`${num(R)} is 10 to the power ${num(Math.log10(R))}`, `${num(Math.log10(R))} × ${kT}${more === 1 ? "" : ` / ${more}`} = ${num((kT * Math.log10(R)) / more)} eV`] },
        ],
        typed: { unit: "eV", hint: "Go backward. Which power of e gives this number? (On a calculator: ln.) That is the energy divided by k T." },
        solution: [`The rule says ${num(R)} = e^(W/(k T)), where W is the energy of the ${WAYS[more]} further ${more === 1 ? "neighbor" : "neighbors"}.`, `Which power of e gives ${num(R)}? The natural logarithm says: ${num(Math.log(R))}.`, `So W = ${num(Math.log(R))} × ${kT} = ${num(all)} eV.`, ...(more === 1 ? [`There is one neighbor more, so each one holds with ${num(answer)} eV.`] : [`That is for ${more} neighbors. One of them holds with ${num(all)} / ${more} = ${num(answer)} eV.`])],
        sense: "Bonds that make a whole crystal are a few tenths of an eV up to a few eV for each atom. One neighbor's share of that fits.",
        proof: () => (powerOf(R) * kT) / more,
      };
    }
    if (kind === 1) {
      const cold = r.pick([0.02, 0.025]), warm = r.pick([0.03, 0.035, 0.04]), portions = r.pick([20, 22, 24, 25, 26, 28, 30, 32]), W = round(portions * cold, 6), tries = 1e-13, t1 = tries * Math.exp(W / cold), t2 = tries * Math.exp(W / warm);
      const T1 = Math.round(cold / 8.617e-5), T2 = Math.round(warm / 8.617e-5);
      if (t2 < 1e-4 || t1 / t2 < 5) return null;
      const time = (t: number) => (t >= 1 ? `${num(t)} s` : t >= 1e-3 ? `${num(t * 1000)} thousandths of a second` : `${num(t * 1e6)} millionths of a second`);
      return {
        question: `An atom on a crystal is held by ${num(W)} eV. It shakes, and every 10⁻¹³ seconds it gets one try to leave, so on average it stays 10⁻¹³ s × e^(W/(k T)). At ${T1} K, where k T = ${cold} eV, that is ${time(t1)}. How many seconds does it stay at ${T2} K, where k T = ${warm} eV?`,
        right: { value: t2, why: `${num(W)} / ${warm} = ${power(W / warm)}, and 10⁻¹³ × ${e(round(W / warm, 6))} = ${num(t2)} s.` },
        wrong: [
          { value: (t1 * cold) / warm, why: "You let the time shrink evenly with the temperature. The temperature stands in the exponent, so a little warmth cuts the time by a large factor.", mistake: "grows-evenly", work: [`${num(t1)} × ${cold} / ${warm} = ${num((t1 * cold) / warm)} s`] },
          { value: t2 * 1000, why: "That is in thousandths of a second. The question asks for seconds.", mistake: "lost-powers", work: [`${num(t2)} s = ${num(t2 * 1000)} thousandths of a second`] },
          { value: Math.exp(W / warm), why: `That is the number of tries. Each of them lasts 10⁻¹³ seconds.`, mistake: "stopped-early", work: [`${e(round(W / warm, 6))} = ${num(Math.exp(W / warm))}`] },
        ],
        typed: { unit: "s", hint: "Put the new k T into the exponent and begin again. Do not scale the old time." },
        solution: [`The energy that holds the atom is the same, ${num(W)} eV. What changes is the size of one portion, k T.`, `At ${T2} K the bond is worth ${num(W)} / ${warm} = ${power(W / warm)} portions, in place of ${power(W / cold)}.`, `${e(round(W / warm, 6))} = ${num(Math.exp(W / warm))} tries on average.`, `Each try takes 10⁻¹³ s, so the atom stays ${num(t2)} s.`],
        sense: `It is ${num(t1 / t2, 2)} times shorter than before, though the temperature rose only by a factor of ${num(warm / cold)}. This is why crystals are grown at carefully chosen temperatures.`,
        proof: () => tries * compound(W / warm),
      };
    }
    const T1 = r.pick([290, 300, 320]), change = r.pick([-60, -50, -40, 40, 60, 80, 100]), T2 = T1 + change, R1 = r.pick([50, 200, 1000, 3000, 10_000, 50_000]), scale = T1 / T2, R2 = R1 ** scale;
    if (Math.abs(R2 / R1 - scale) < 0.2 * scale) return null;
    return {
      question: `At ${T1} K an atom in a notch of a certain crystal stays ${num(R1)} times as long as one on the smooth face. The crystal is ${change < 0 ? "cooled" : "warmed"} to ${T2} K. How many times as long does it stay there now?`,
      right: { value: R2, why: `The energy stays the same, so the exponent changes by the factor ${T1}/${T2} = ${num(scale, 4)}. And ${num(R1)} to the power ${num(scale, 4)} is ${num(R2)}.` },
      wrong: [
        { value: R1 * scale, why: "You scaled the number of times itself. The temperature stands in the exponent, so it is the exponent that scales.", mistake: "grows-evenly", work: [`${num(R1)} × ${T1} / ${T2} = ${num(R1 * scale)}`] },
        { value: R1 ** (1 / scale), why: `Turned around. ${change < 0 ? "In the cold" : "In the warmth"} each portion k T is ${change < 0 ? "smaller, so the same energy is worth more of them" : "larger, so the same energy is worth fewer of them"}.`, mistake: "rule-piece", work: [`${num(R1)} to the power ${T2}/${T1} = ${num(R1 ** (1 / scale))}`] },
        { value: Math.log(R1) * scale, why: "That is the new exponent. The number of times is e to this power.", mistake: "stopped-early", work: [`ln ${num(R1)} = ${num(Math.log(R1), 4)}`, `${num(Math.log(R1), 4)} × ${T1} / ${T2} = ${num(Math.log(R1) * scale)}`] },
      ],
      typed: { unit: "times", hint: "Find the exponent at the first temperature (ln). It goes as 1 over the temperature. Then go back with e." },
      solution: [`${num(R1)} is e to the power ${num(Math.log(R1), 4)}. So the notch holds the atom better by ${num(Math.log(R1), 4)} portions of k T.`, `The energy itself does not change. But k T is ${change < 0 ? "smaller" : "larger"} now, so it is worth ${num(Math.log(R1), 4)} × ${T1} / ${T2} = ${num(Math.log(R1) * scale, 4)} portions.`, `e to this power is ${num(R2)}.`],
      sense: `${change < 0 ? "Cold makes the choice between good and bad places sharper, though everything also happens more slowly" : "Warmth makes the choice between good and bad places less sharp"}. The number must ${change < 0 ? "grow" : "shrink"}, and it does.`,
      proof: () => compound((powerOf(R1) * T1) / T2),
    };
  },
};

const lattice: Idea = {
  id: "lattice", name: "Lattice, motif and allowed turns", concept: true,
  spot: "You are asked whether points form a lattice, what repeats in a pattern, or whether a pattern can look the same after a certain turn.",
  teach: [
    "Take a sheet of squared paper and a rubber stamp. The crossings of the lines say where to stamp. The stamp says what goes there. Stamp a cat at every crossing, and you have a pattern. The crossings are the lattice, the cat is the motif. Change the cat into a fish, and the lattice stays as it was.",
    "Not every neat set of points can play the part of the crossings. Shrink until you can stand on one of them and look around. Then jump to another one, still looking north. If you can notice any difference at all, the points are not a lattice.",
    "Now turn the paper. Say the crossings are 1 cm apart, and the paper looks the same after a turn of 72°. Then a step turned 72° to the left ends on a crossing, and one turned to the right does too. Take one after the other: you have moved 0.31 + 0.31 = 0.62 cm along the row. But the row has crossings only at 0, 1, 2 cm and so on. So it cannot be.",
    "With 60° it is 0.5 + 0.5 = 1 cm, and there is a crossing. With 90° it is 0, which fits too. That small sum decides which turns a crystal can have.",
  ],
  see: {
    demo: { plot: "turncheck" },
    guess: "A clock face looks the same after a twelfth of a turn, if you leave out the numbers. Could a floor pattern do that as well? Guess, then set the slider to 12 and read off 2 cos θ.",
    saw: "It shows 1.732, which is no whole number. So no pattern that repeats can do it, though a single clock face can. Go back to 6 and you get exactly 1. The slider finds only 2, 3, 4 and 6.",
  },
  plan: [
    "Separate the two questions: where is it put, and what is put there?",
    "For a lattice stand on one point, then on another, always looking the same way. Is the view the same?",
    "For a turn work out 2 cos θ. Only 2, 1, 0, −1 and −2 are possible in a pattern that repeats.",
    "Remember that the pattern keeps only the turns that lattice and motif both allow.",
  ],
  say: {
    ask: "Flowers with five petals are everywhere. Why is there no crystal whose pattern looks the same after a fifth of a turn?",
    points: ["A single thing may have any symmetry", "A crystal repeats in equal steps", "A step turned by a fifth to each side would have to end on lattice points", "Together they lead 0.62 steps along the row, and there is no point"],
    model: "A flower is one thing, and one thing may look the same after any turn. A crystal has to repeat. If its pattern came back after a fifth of a turn, I could turn one step to the left and one to the right. Both would end on points of the pattern. One after the other they lead 0.62 of a step along the row, where there is no point. So it cannot be.",
  },
  step: "The test for a lattice",
  make: fromCases({
    1: [
      (r) => {
        const [what, isOne, why, wrongText, wrongWhy] = r.pick([
          ["the crossings of the lines on squared paper", true, "From each crossing the next ones lie one step to the right, left, up and down. No crossing is special.", "No, because the lines are only drawn by people", "Who made the points does not matter. The test is only whether each of them has the same view."],
          ["the middles of the cells of a honeycomb", true, "Each middle has six others around it, in the same six directions. All of them have the same view.", "No, because the cells have six sides", "Six sides are no obstacle. The middles form a net of triangles, which is a lattice."],
          ["the middles of the black squares of a chessboard without an edge", true, "Each black square has four black ones at its corners, in the same directions. The net is only turned by 45°.", "No, because the white squares are left out", "Leave them out and look at the black ones alone. Each of them still has the same view as every other."],
          ["the middles of the bricks in a wall where each row is shifted by half a brick", true, "Every brick has one to the left and right, and two above and below at the same distances. The rows above and below are alike.", "No, because the rows are shifted", "A shift is no obstacle if every row shifts in the same way. One of the steps then points at a slant."],
          ["the corners of the cells of a honeycomb", false, "At one corner the three walls make a Y, at the next one an upside-down Y. The views differ.", "Yes, because all walls are equally long", "Equal distances are not enough. The directions must be the same at every point as well."],
          ["the middles of all squares of a chessboard, if black and white count as different", false, "From a black square you see white ones next to you, from a white one black ones. The views differ.", "Yes, because all squares are equally large", "Equal size is not enough. On a black square you see white around you, and on a white one you see black."],
        ] as const);
        return {
          question: `Think of ${what}. Do these points form a lattice?`,
          right: [isOne ? "Yes" : "No, the points are of two kinds", why],
          wrong: [[wrongText, wrongWhy, "pattern-is-not-lattice"], [isOne ? "Nobody can say without knowing what sits at the points" : "No, because the pattern does not repeat", isOne ? "The lattice is only about the places. What you put there is the motif, and it comes later." : "It does repeat. Slide it by the right step and it falls on itself. But what repeats is a pair, not a single point.", "pattern-is-not-lattice"]],
          solution: ["The test: stand on one point and look around, then stand on another and look the same way.", why, isOne ? "So it passes the test, and it is a lattice." : "So it fails the test. Take two neighboring points together as the motif, and the pairs do form a lattice."],
          sense: "Whether something looks neat is not the question. The question is whether every point is equal.",
          because: isOne ? "Slide the whole set so that any point lands on any other point you like. It always covers itself." : "Slide the whole set so that a point lands on its neighbor. The set does not cover itself, so the two places cannot be equal.",
        };
      },
      (r) => {
        const [thing, right, up] = r.pick([["a pair of cherries", 12, 20], ["a sailing boat with a gull above it", 30, 25], ["a rose with two leaves", 16, 24], ["three dots and a star", 5, 8]] as const);
        return {
          question: `On a wallpaper the same picture, ${thing}, comes back every ${right} cm to the right and every ${up} cm upward. What is the lattice here, and what is the motif?`,
          right: [`The lattice is the points ${right} cm and ${up} cm apart, the motif is ${thing}`, "The lattice says where, the motif says what."],
          wrong: [[`The lattice is ${thing}, the motif is the whole wallpaper`, "What is put there is the motif. The lattice is only the set of places.", "pattern-is-not-lattice"], [`Lattice and motif are both the whole pattern`, "The whole pattern is made of the two together. Each alone is only half of the recipe.", "pattern-is-not-lattice"]],
          solution: ["Ask first what is put there: that is the motif.", `Here it is ${thing}.`, `Then ask where: at points ${right} cm apart to the right and ${up} cm apart upward. That is the lattice.`],
          sense: "A printer needs just these two things: one roller with the picture, and the distance at which it repeats.",
          because: `Paint another picture in place of ${thing}, and the places stay as they are. So the places and the picture are two independent things.`,
        };
      },
      (r) => {
        const [tiles, about, angle, others] = r.pick([["square tiles", "the middle of a tile", 90, [45, 60]], ["square tiles", "a corner where four tiles meet", 90, [45, 180]], ["six-sided tiles", "the middle of a tile", 60, [30, 72]], ["six-sided tiles", "a corner where three tiles meet", 120, [60, 90]], ["triangular tiles", "a corner where six tiles meet", 60, [30, 45]], ["triangular tiles", "the middle of a tile", 120, [60, 90]]] as const);
        return {
          question: `A floor is covered without gaps. All its ${tiles} are equal, and so are their sides. You turn it about ${about}. What is the smallest turn after which the floor looks the same?`,
          right: [`${angle}°`, `Around this point ${360 / angle} equal parts make the full circle, and 360 / ${360 / angle} = ${angle}.`],
          wrong: others.map((o) => [`${o}°`, o % angle === 0 ? `After ${o}° it does look the same, but it already does so after ${angle}°.` : `Turn a sketch by ${o}°. ${o === 72 ? "A fifth of a turn fits no floor that repeats." : "Lines come to lie where there were none before."}`, o % angle === 0 ? "stopped-early" : "any-turn-goes"]),
          solution: [`Look at what lies around this point: ${360 / angle} equal parts.`, `A full circle has 360°, so one part is 360 / ${360 / angle} = ${angle}°.`, "A smaller turn would put lines where no lines are."],
          sense: `2 cos ${angle}° is ${num(Math.round(2 * Math.cos(angle * rad)))}, a whole number, as it must be for a pattern that repeats.`,
          because: `Mark one part with chalk. After ${360 / angle} turns of ${angle}° it is back where it began, and on the way it has covered every other part once.`,
        };
      },
    ],
    2: [
      (r) => {
        const angle = r.pick([72, 45, 40, 36, 30, 60, 90, 120, 135, 144]), value = 2 * Math.cos(angle * rad), fits = Math.abs(value - Math.round(value)) < 1e-9, who = r.pick(PEOPLE), what = r.pick(["wrapping paper", "a wallpaper", "a carpet pattern", "a floor of tiles"]);
        const yes: [string, string] = ["Yes, such patterns exist", `2 cos ${angle}° is ${num(Math.round(value))}, a whole number, and a net with this turn can be drawn.`], no: [string, string] = ["No, that is impossible", `2 cos ${angle}° is ${num(value)}. Two turned steps would lead to a place between the points.`];
        return {
          question: `${who} wants to design ${what} that repeats in both directions and looks the same after a turn of ${angle}°. Can that be done?`,
          right: fits ? yes : no,
          wrong: [fits ? ["No, that is impossible", `Work out 2 cos ${angle}°. It is ${num(Math.round(value))}, a whole number, so nothing stands in the way.`, "rule-piece"] : ["Yes, if the motif itself has this symmetry", `A single motif may have it. But the net on which it repeats cannot, since 2 cos ${angle}° is ${num(value)}.`, "any-turn-goes"], [`Yes, but only if the motifs are small enough`, "The size drops out of the argument. Only the angle counts.", "stuff-not-symmetry"]],
          solution: [`Turn a shortest step by ${angle}° to the left and one by ${angle}° to the right. Both must end on points of the net.`, `One after the other they lead 2 cos ${angle}° = ${num(fits ? Math.round(value) : value)} ${Math.round(value) === 1 && fits ? "step" : "steps"} along the row.`, fits ? "That is a whole number, so there is a point. This turn is one of the few that work." : "The row has points only at whole steps. So no net can have this turn."],
          sense: "Only half, third, quarter and sixth turns are possible: 180°, 120°, 90° and 60°.",
          because: fits ? `The net of ${angle === 90 ? "squares" : "triangles"} has this turn, and everyone can draw it.` : angle === 135 || angle === 144 ? `If ${angle}° worked, repeating it would also give a turn of ${angle === 135 ? "45°, since three times 135° is one full turn and 45° more" : "72°, since three times 144° is one full turn and 72° more"}, and for that you see at once that tiles leave gaps.` : `Try to lay equal tiles with ${num(360 / angle)} equal sides around a point: they leave a gap or overlap.`,
        };
      },
      (r) => {
        const [n, spots] = r.pick([[10, "ten"], [8, "eight"], [12, "twelve"]] as const), value = 2 * Math.cos((2 * Math.PI) / n);
        return {
          question: `An X-ray picture of a new alloy shows sharp spots, and around the middle the same picture comes back after every ${n === 8 ? "eighth" : n === 10 ? "tenth" : "twelfth"} of a turn. What do you conclude?`,
          right: ["Its atoms are in order, but the pattern does not repeat in equal steps", `Sharp spots need order. But 2 cos ${360 / n}° is ${num(value)}, no whole number, so it cannot be a lattice.`],
          wrong: [[`It is a crystal with cells of ${spots} sides`, "Cells with that many equal sides cannot fill space without gaps.", "any-turn-goes"], ["It is a kind of glass, without any order", "In disorder the waves never add up at certain angles. A glass gives blurred rings and no sharp spots.", "pattern-is-not-lattice"]],
          solution: ["Sharp spots come only when waves from very many atoms arrive in step. So there is long order.", `A lattice with this turn would need 2 cos ${360 / n}° to be a whole number, but it is ${num(value)}.`, "So the order is of another kind. It never repeats exactly. Such a solid is called a quasicrystal."],
          sense: "It sounds like a contradiction, and for years many experts did not believe it.",
          because: "One can lay floors with two kinds of tiles by a strict rule, so that every tile has its place and still no part repeats forever. Such floors give sharp spots too.",
        };
      },
      (r) => {
        const [salt, a, b] = r.pick([["table salt", "sodium", "chlorine"], ["magnesium oxide", "magnesium", "oxygen"], ["lithium fluoride", "lithium", "fluorine"], ["lead sulfide", "lead", "sulfur"]] as const);
        return {
          question: `In ${salt}, ${a} and ${b} follow each other in turn along every row, all at the same distance. Do all these atoms together form a lattice?`,
          right: ["No, the motif is a pair of one each", `Next to ${an(a)} there is ${b}, next to ${an(b)} there is ${a}. The two places have different views.`],
          wrong: [["Yes, since all distances are equal", `The distances are, but not what you see there. Standing on ${a} and standing on ${b} are two different things.`, "pattern-is-not-lattice"], ["No, since two kinds of atoms can never repeat in order", `They repeat in perfect order. Slide the crystal by two places and it falls on itself.`, "pattern-is-not-lattice"]],
          solution: [`Stand on ${an(a)} and look to the right: the next atom is ${b}.`, `Stand on that ${b} and look to the right: the next one is ${a}. The view is another one.`, `So single atoms do not pass the test. Take one ${a} and one ${b} together as the motif, and the pairs sit on a lattice.`],
          sense: `The places alone, if you do not ask which atom sits there, would form a lattice with half the step. X-rays do ask.`,
          because: `If you slide the crystal by one place, every ${a} lands on a ${b}. A lattice would cover itself after every step from one point to another.`,
        };
      },
      (r) => {
        const a = r.pick([2, 3, 4, 5]), b = r.pick([3, 4, 6, 7].filter((n) => n !== a)), k = r.pick([1, 2, 3]), who = r.some(PEOPLE, 2), long = Math.hypot(k * a, b);
        return {
          question: `A pattern repeats every ${a} cm to the right and every ${b} cm up. ${who[0]} takes these two steps as the edges of a cell. ${who[1]} keeps the first step, but goes ${k * a} cm to the right and ${b} cm up for the second one, which is ${num(long)} cm long. Whose cell is larger?`,
          right: [`Both have ${a * b} cm²`, "Each cell has just one point of the lattice to itself, so both are equally large."],
          wrong: [[`${who[1]}'s, because its edge is longer`, "It is longer, but it leans. The area is the base times the height, and the height is the same.", "grows-evenly"], [`${who[0]}'s, because a leaning cell cannot fill the plane`, "Leaning cells fill the plane just as well. Lay some matchboxes in slanted rows, and look from above.", "stuff-not-symmetry"]],
          solution: [`${who[0]}'s cell is a box: ${a} × ${b} = ${a * b} cm².`, `${who[1]}'s cell leans. Its base is ${a} cm, and its height is still ${b} cm, so it has ${a} × ${b} = ${a * b} cm² as well.`, "That is no accident. The cells fill the plane without gaps, one for each point of the lattice. So every smallest cell has the room that belongs to one point."],
          sense: "Push a stack of cards to a slant. Its side gets longer, and it still has the same amount of paper in it.",
          because: `Count on a large piece of the pattern: a square meter has ${num(10000 / (a * b), 4)} points, whoever draws the cells, and each point goes with one cell.`,
        };
      },
    ],
    3: [
      (r) => {
        const [thing, turn] = r.pick([["a virus shell that looks the same after a fifth of a turn", "fifth"], ["the ball of 60 carbon atoms, built like a soccer ball, which has fifth turns", "fifth"], ["a ring-shaped molecule that looks the same after a seventh of a turn", "seventh"], ["a ring of eight equal proteins, which has eighth turns", "eighth"]] as const);
        return {
          question: `Take ${thing}. Can it form crystals, and what would their symmetry be?`,
          right: [`Yes, but the crystal as a whole cannot have ${turn} turns`, "It can serve as the motif on an ordinary lattice. The pattern keeps only those turns that the lattice has too."],
          wrong: [[`No, since ${turn} turns are impossible in crystals`, "They are impossible for the pattern, not for what is put at its points. Any motif can be repeated.", "pattern-is-not-lattice"], [`Yes, and the crystal takes over the ${turn} turns`, "Turn the crystal so, and each single motif would look right. But the places where they sit would not match any more.", "any-turn-goes"]],
          solution: ["A motif may have any shape and any symmetry at all.", "The lattice on which it repeats allows only half, third, quarter and sixth turns.", `So such crystals exist, but after ${an(turn)} of a turn the places of the motifs do not match.`],
          sense: "X-ray pictures of crystals made of just such things are how their shapes were found.",
          because: "Put coins with five corners in straight rows on a table. That is a repeating pattern of things with fifth turns, and nobody would say that the rows have fifth turns.",
        };
      },
      (r) => {
        const [letter, own, a] = r.pick([["F", 1, "an"], ["R", 1, "an"], ["H", 2, "an"], ["S", 2, "an"], ["N", 2, "an"], ["Z", 2, "a"], ["A", 1, "an"], ["T", 1, "a"]] as const), quarter = r.chance(0.5), angle = quarter ? 90 : 180, same = !quarter && own === 2;
        return {
          question: `A pattern has the letter ${letter} at every crossing of a square net, always upright. Does the pattern look the same after a turn of ${angle}°?`,
          right: same ? ["Yes, the net and the letter both allow it", `The square net allows ${angle}°, and ${a} ${letter} on its head is ${a} ${letter} again.`] : ["No, the letter does not allow it", `The net alone would allow it, but a turned ${letter} does not look like an upright one.`],
          wrong: [same ? ["No, only a pattern without letters could", `Turn ${a} ${letter} upside down on paper. It looks the same, so the letters do not disturb this turn.`, "pattern-is-not-lattice"] : ["Yes, because the net is square", `That is true for the places. But at every place there is now a letter that lies on its ${quarter ? "side" : "head"}.`, "pattern-is-not-lattice"], ["Only if the letters stand close together", "Distances do not matter for this. The turn either carries the picture onto itself or it does not.", "stuff-not-symmetry"]],
          solution: ["A pattern looks the same after a turn only if the places and the motif both do.", `The square net looks the same after ${angle}°.`, same ? `An upright ${letter}, turned upside down, looks the same too.` : `An upright ${letter} turned by ${angle}° looks different.`, same ? "So the whole pattern has this turn." : "So the pattern does not have this turn."],
          sense: "The motif can only take symmetry away from the net. It can never add any.",
          because: `Write a few of the letters in rows on a sheet of paper and turn the sheet by ${angle}°. ${same ? "You cannot tell that it was turned." : "You see at once that it was turned."}`,
        };
      },
      (r) => {
        const zigzag = r.chance(0.5), share = r.pick(["a third", "a quarter", "a fifth"]);
        return {
          question: `A bricklayer shifts each new row by ${share} of a brick, ${zigzag ? "one row to the right, the next one back to the left, and so on" : "always to the right"}. Do the middles of the bricks form a lattice?`,
          right: zigzag ? ["No, the bricks sit in two kinds of rows", "In one kind the row above is shifted to the right, in the other to the left. The views differ."] : ["Yes", "From every brick the row above is shifted in the same way. All have the same view."],
          wrong: [zigzag ? ["Yes, because the pattern repeats", "It repeats, but only after two rows. The motif is a pair of bricks, one from each kind of row.", "pattern-is-not-lattice"] : ["No, because the pattern leans", "Leaning is allowed. One of the steps then points at a slant.", "pattern-is-not-lattice"], [`Only a shift of half a brick gives a lattice`, "Half a brick looks the most even, but it is not needed. What counts is that every brick has the same view.", "stuff-not-symmetry"]],
          solution: ["Stand on a brick and look at the row above and the row below.", zigzag ? "If the row above is shifted to the right, then so is the row below. In the next row both are shifted to the left." : "The row above is shifted to the right, the row below to the left. It is so for every brick.", zigzag ? "So there are two kinds of bricks, and the single bricks do not form a lattice." : `So all bricks have the same view. The two steps are one brick along, and one row up with ${share} of a brick to the side.`],
          sense: "With a shift of exactly half a brick, right and left come to the same, and then both ways of building give a lattice.",
          because: zigzag ? "Slide the wall so that a brick lands on one of the next row. The other rows then do not match, so these two places are not equal." : "Slide the wall so that a brick lands on any other one. Everything matches, since each row is shifted by the same amount against the last.",
        };
      },
      (r) => {
        const n = r.pick([2, 3, 4]), word = ["", "", "twice", "three times", "four times"][n];
        return {
          question: `The proof about turns uses the shortest step of the lattice. Suppose somebody takes a step that is ${word} as long instead, and finds that two turned steps lead to a place ${n === 2 ? "half" : n === 3 ? "a third" : "a quarter"} of this step away. Does that show that the turn is impossible?`,
          right: ["No, there may well be a point at that place", `Between two points that are ${n} shortest steps apart there are others. Only for the shortest step do we know that nothing lies in between.`],
          wrong: [["Yes, because only whole numbers of steps are allowed", "Whole numbers of shortest steps. This step is made of several, and a part of it can be a step as well.", "rule-piece"], ["Yes, because lengths do not matter in the proof", "The length in centimeters does not matter. But it does matter that no point lies between, and this is so only for the shortest step.", "stuff-not-symmetry"]],
          solution: ["Two turned steps always lead to a point of the lattice.", "The proof works because along the row the points are a shortest step apart, with none between them.", `With a step ${word} as long, ${n === 2 ? "one point lies" : `${n - 1} points lie`} in between.`, "So a fraction of this long step can be a real step, and nothing is shown."],
          sense: "The word shortest looks like a detail. It carries the whole proof.",
          because: "The square net shows it. Its quarter turn is certainly allowed, whichever step you begin with, so a way of arguing that depends on the step must have a gap.",
        };
      },
    ],
  }),
};

const mirrorNames: Record<number, string> = { 2: "half", 3: "third", 4: "quarter", 5: "fifth", 6: "sixth", 7: "seventh" };
const demands: Idea = {
  id: "demands", name: "What symmetry demands and forbids", concept: true,
  spot: "A turn, a mirror or a center is given, and you are asked what else must be there, or what can never happen.",
  teach: [
    "Play this game. A square table stands in the room. You close your eyes, and a friend turns it by a quarter, or leaves it. You look again and cannot tell. That is what symmetry means: after the turn nothing is different.",
    "It demands something. If there is a scratch at the north side, there must be one at the east, south and west as well, or you could tell. So take whatever you have found, do the turn, and what comes out has to be there too. Go on until nothing new comes.",
    "And it forbids something. Say someone claims that the table has a favorite side toward which marbles roll. Turn it: now they would have to roll another way. But it is the same table. So there is no favorite side. A thing cannot do what its own symmetry would turn into something else.",
    "It works for crystals without knowing any force. Squeeze a crystal that looks the same from both ends. If the left end became plus, then by the same right the right end would. So neither does.",
  ],
  plan: [
    "Name the moves that leave the crystal as it is: turns, mirrors, the center.",
    "Does what you do to it, a squeeze or warmth, also look the same after the move?",
    "Do the move with the thing in question: a point, a line, an arrow. What comes out must be there as well.",
    "Repeat until nothing new comes. If the arrow would have to point two ways at once, it does not exist.",
  ],
  say: {
    ask: "How can you know that squeezing salt gives no voltage, without ever trying it?",
    points: ["Salt has a center: straight across from every atom there is an equal one", "A squeeze from both sides also looks the same from both ends", "A voltage would make one end plus and the other minus", "Nothing says which end, so there is none"],
    model: "Salt has a center. If I move every atom straight through the middle to the other side, the crystal is the same as before. A squeeze from two sides looks the same after that move too. But a voltage would not, because plus and minus would change places. So the same cause would give two opposite results. The only way out is that there is no voltage at all.",
  },
  step: "Symmetry decides what a crystal can do",
  before: { lesson: "symmetry", what: "what it means that something looks the same after a turn or in a mirror" },
  make: fromCases({
    1: [
      (r) => {
        const [thing, n] = r.pick([["A clover leaf", 3], ["A starfish", 5], ["The sign on a car, a star with three rays,", 3], ["A flower with five petals", 5], ["A tile with three equal sides", 3], ["A coin with seven corners", 7], ["A fan with three straight blades", 3]] as const);
        return {
          question: `${thing} looks the same after a ${mirrorNames[n]} of a turn about its middle. One mirror line runs through the middle. How many mirror lines are there at least?`,
          right: [WAYS[n], `Each turn carries a line to the next one. Only after ${n} of them are you back at the first.`],
          wrong: [["one", "Turn it once. The line now lies in another direction, and there has to be a mirror line in that direction too.", "one-image-only"], ["two", "The turn carries the first line to the second, and it carries the second on as well.", "one-image-only"]],
          solution: [`Take the one line and turn everything by a ${mirrorNames[n]}. It looks the same, so there is a mirror line in the new direction too.`, "Turn again, and again, until the first line is reached.", `That gives ${WAYS[n]} lines.`],
          sense: `The lines divide the circle evenly, ${num(180 / n)}° from each to the next.`,
          because: `Count it on a drawing: there is one line for each of the ${n} equal parts, running through its middle.`,
        };
      },
      (r) => {
        const [thing, has, why] = r.pick([["a plain brick", true, "Every corner has another one straight across the middle, and so has every other point."], ["an egg", false, "One end is pointed and the other is round, so points across the middle do not match."], ["a cone, like a paper hat,", false, "Across the middle from the tip there would have to be another tip."], ["a plain ball", true, "Every point has one just as far on the other side."], ["a six-sided pencil, not sharpened,", true, "Each corner has one straight across, at the other end and on the other side."], ["a pyramid with a square floor", false, "Straight across the middle from its tip there is no second tip."], ["a hammer", false, "Straight across the middle from its head there is only handle."], ["a cube-shaped die without its dots", true, "Straight across from each corner lies the opposite corner."]] as const);
        return {
          question: `Move every point of ${thing} straight through the middle to the other side, just as far. Does it look the same afterward?`,
          right: [has ? "Yes, it has a center of symmetry" : "No, it has no center of symmetry", why],
          wrong: [[has ? "No, since left and right have changed places" : "Yes, since it is quite regular", has ? "They have, but what comes to the left is just like what was there before. So nobody can tell." : "It does have some symmetry, such as turns or mirrors. But this move is another one, and it changes the look.", "stuff-not-symmetry"], ["That depends on what it is made of", "Only the places count. A wooden one and an iron one give the same answer.", "stuff-not-symmetry"]],
          solution: ["Pick a point that stands out, such as a tip or a corner.", "Go from it straight to the middle and the same way on. Is there an equal point?", why],
          sense: "Turning a thing upside down is a different move. Here every single point crosses the middle on its own line.",
          because: has ? "Draw a line through the middle in any direction. It leaves the body at the same distance on both sides." : "Draw the line through the middle that hits the point that stands out. It leaves the body at two different distances or at two different shapes.",
        };
      },
      (r) => {
        const [spotName, all, extra] = r.pick([["in the middle of the front face", "in the middle of all four upright faces", "Floor and top are not reached by this turn"], ["in the middle of the front edge of the floor", "in the middle of all four edges of the floor", "The top edges are not reached by this turn"], ["at the left front corner of the floor", "at all four corners of the floor", "The upper corners are not reached by this turn"], ["halfway up the left front edge", "halfway up all four upright edges", "The lying edges are not reached by this turn"]] as const);
        const [box, mark] = r.pick([["jewel box", "pearl"], ["wooden lantern", "brass nail"], ["glass box", "red dot"]] as const);
        return {
          question: `A ${box} has a square floor. It looks the same after a quarter of a turn about the upright line through its middle. There is a ${mark} ${spotName}. Where must there be equal ones?`,
          right: [capital(all), `Four quarter turns carry it all the way around. ${extra}.`],
          wrong: [["There and at the next place, a quarter of a turn on", "That one is carried on as well, to the third place and then to the fourth.", "one-image-only"], [`Nowhere else, one ${mark} is enough`, "Then it would look different after the turn, and you could tell that it was turned.", "stuff-not-symmetry"]],
          solution: [`Do the turn: the ${mark} comes to a new place. Since the ${box} looks the same, there is an equal one there.`, "Do it again, and once more. After the fourth time you are back at the first one.", `So there is a ${mark} ${all}.`],
          sense: `${extra}, so about those we know nothing yet. In a crystal one more rule comes in: its cells repeat, so what sits on the floor of a cell also sits on its top.`,
          because: "Stand at the axis and turn yourself in place of the box. In each of the four directions you have to see the very same thing.",
        };
      },
    ],
    2: [
      (r) => {
        const centered = r.chance(0.5), name = r.pick(centered ? ["salt", "calcite", "fluorite", "magnesium oxide", "diamond"] : ["quartz", "sugar", "zinc sulfide", "tourmaline"]), use = r.pick(["the spark of a gas lighter", "a sensor that weighs trucks", "a pickup under a guitar string"]);
        return {
          question: `For ${use} you need a crystal that gives a voltage when it is squeezed. ${centered ? `In ${name}, there is for every atom an equal one straight across the center.` : `${capital(name)} has no center: straight across from an atom there is not always an equal one.`} Could ${name} work?`,
          right: centered ? ["No, however hard you squeeze", "Both ends look the same, before and during the squeeze. So no end can become the plus side."] : ["Possibly, since nothing forbids it", "Without a center the two ends of a line can differ, and a squeeze can shift the charges to one side."],
          wrong: centered ? [["Yes, if you squeeze hard enough", "More force makes a voltage larger only where there is one. Here it is zero for every force, since the two ends stay alike.", "grows-evenly"], ["Yes, if its atoms carry charges", "Charges alone do not help. For every one there is an equal one straight across, and their shifts cancel.", "stuff-not-symmetry"]] : [["No, only metals give a voltage", "Quite the opposite. In a metal free electrons would wipe out every voltage at once.", "stuff-not-symmetry"], ["Certainly, and equally in every direction", "Symmetry only says what is forbidden. How strong the effect is, and along which lines, has to be measured or worked out.", "stuff-not-symmetry"]],
          solution: centered ? ["A squeeze from two sides looks the same from both ends.", "The crystal looks the same from both ends too, because it has a center.", "So nothing singles out one end. But a voltage would need a plus end. It must be zero."] : ["A squeeze looks the same from both ends.", "But this crystal does not, since it has no center.", "So one end can become plus and the other minus. Symmetry does not forbid it."],
          sense: centered ? "This is why such crystals are never found in lighters or watches." : "Quartz, sugar and tourmaline really do it. The effect was found in 1880.",
          because: centered ? "Suppose the left end became plus. Move everything through the center: the same squeezed crystal, and now the right end is plus. The same thing cannot do both." : "Try to repeat the proof for crystals with a center. It stops at the first line, for this crystal does not look the same after that move.",
        };
      },
      (r) => {
        const [name, more, part] = r.pick([["salt", 0.4, "100"], ["copper", 0.17, "100"], ["silver", 0.19, "100"], ["fluorite", 0.38, "200"], ["aluminum", 0.23, "100"]] as const);
        return {
          question: `A cube is cut from one single crystal of ${name}, along the edges of its cubic cells. Warm it by ${part} degrees, and one edge gets ${more}% longer. What about the others?`,
          right: [`They also get ${more}% longer, so it stays a cube`, "A third of a turn about the long diagonal carries each edge into the next. So all three do the same."],
          wrong: [["They get shorter, so that the volume stays the same", "Nothing keeps the volume fixed. Warm things take more room.", "stuff-not-symmetry"], ["Nobody can say without measuring each one", "For a crystal with three different edges that would be so. Here the turn makes the edges equal.", "stuff-not-symmetry"]],
          solution: ["Warmth has no direction. It is the same for every edge.", "The crystal looks the same after a third of a turn about its long diagonal, and this turn carries edge to edge to edge.", `If one edge grows by ${more}%, the other two must do so too.`],
          sense: `The volume grows by about ${num(3 * more)}%, three times as much as each edge.`,
          because: "If the cube became a longer box, someone who turned it while you looked away could be found out. But warmth and crystal both look the same after the turn.",
        };
      },
      (r) => {
        const where = r.pick([["the middle of the four upright edges", "the middle of all 12 edges", "carries the upright edges into edges that lie down"], ["the middle of the front face and the back face", "the middle of all 6 faces", "carries the front face to the top and to the side"], ["a point halfway from the center to the top face", "six such points, halfway from the center to each face", "carries the line to the top into the lines to the front and to the side"]] as const);
        return {
          question: `Someone describes a cubic crystal with extra atoms only at ${where[0]}. After which correction could it be right?`,
          right: [`There must be such atoms at ${where[1]}`, `A third of a turn about the long diagonal ${where[2]}. What is at one must be at all.`],
          wrong: [["None. In a cube atoms can sit only at the corners", "They can sit elsewhere, as long as every turn of the cube finds an equal one. Copper has them in all its faces.", "stuff-not-symmetry"], ["The atoms must be smaller, so that they have enough room", "Room is not the trouble. Even points without any size would break the turn.", "stuff-not-symmetry"]],
          solution: ["A cubic crystal must look the same after a third of a turn about a long diagonal.", `This turn ${where[2]}.`, "Do it twice, and all three directions of the cube have been reached.", `So the atoms must be at ${where[1]}, or at none of these places.`],
          sense: "What makes a crystal cubic are these turns, not only the shape of a box with equal edges.",
          because: "Hold a die at two opposite corners and turn it by a third: 1, 2 and 3 change places. A mark on one of these faces has to be on all of them if nobody is to notice.",
        };
      },
      (r) => {
        const name = r.pick(["white tin", "the mineral zircon", "the mineral rutile"]);
        return {
          question: `The cell of ${name} is a box with a square floor, and the crystal looks the same after a quarter of a turn about the upright axis. You measure how well heat flows along one edge of the floor. What do you know about the other edge of the floor and about the upright one?`,
          right: ["The other floor edge is the same, the upright one can be different", "The quarter turn carries one floor edge into the other. No turn carries it into the upright one."],
          wrong: [["All three are the same, since it is one single crystal", "One crystal, but not one direction. Only a turn that carries one edge into another makes them equal.", "stuff-not-symmetry"], ["All three are different, since direction matters in a crystal", "It does matter in general. But here the turn makes two of the directions equal.", "one-image-only"]],
          solution: ["Do the quarter turn: floor edge one becomes floor edge two, and the crystal looks the same. So both carry heat equally well.", "Is there a turn that carries a floor edge into the upright edge? In a cube there is, here there is none.", "So nothing forces the upright edge to be the same."],
          sense: "When it is measured, the upright direction really is different.",
          because: "Stretch a cube a little along one edge. That edge loses its equality with the others, and the two others still have each other.",
        };
      },
    ],
    3: [
      (r) => {
        const n = r.pick([2, 4, 6]), thing = { 2: r.pick(["A pattern on a rug", "The letter-like sign of a company"]), 4: r.pick(["A square floor tile with an ornament", "A window with four equal panes"]), 6: r.pick(["A snowflake", "A six-sided paper star"]) }[n]!, turned = n / 2;
        return {
          question: `${thing} looks the same after a ${mirrorNames[n]} ${n === 2 ? "turn" : "of a turn"} about its middle, and it has a mirror line through the middle. How many mirror lines through the middle does it have at least?`,
          right: [WAYS[n], `The turns alone make ${WAYS[turned]} out of one. Mirror first and turn afterward, and you get mirrors in the directions between them as well.`],
          wrong: [[WAYS[turned], `Turning gives only ${turned === 1 ? "this one" : "these"}. But a mirror followed by a turn is also a move that leaves it the same, and it is a mirror along another line.`, "one-image-only"], [n === 2 ? "one or two, nobody can say" : "two or more, nobody can say", "It can be said exactly. Combine all moves you have, until nothing new comes.", "one-image-only"]],
          solution: [n === 2 ? "Half a turn carries the line onto itself, so the turn alone gives nothing new." : `The turns carry the line into ${turned} directions, for after half a circle a line lies on itself again.`, `Now combine: mirror first, then turn by ${360 / n}°. Both leave it the same, so together they do too.`, `The result is again a mirror, along a line that lies ${180 / n}° from the first.`, `So there is a line every ${180 / n}°, and that makes ${n}.`],
          sense: `Count on ${n === 2 ? "a plain rectangle: one line runs along and one across" : n === 4 ? "a square: two lines through the sides and two through the corners" : "a six-sided nut: three lines through the corners and three through the sides"}.`,
          because: `Put a point near the first line and collect all its images under turns and mirrors. There are ${2 * n} of them, and they lie in pairs left and right of ${n} lines.`,
        };
      },
      () => ({
        question: "Quartz has third turns about one axis and half turns about axes across it. It gives a voltage when it is squeezed. You warm it evenly from all sides, without pressing. Does a voltage appear?",
        right: ["No", "Warmth has no direction. A voltage would be an arrow in the crystal, and no arrow survives all of these turns."],
        wrong: [["Yes, since quartz has no center of symmetry", "Having no center allows a voltage from a squeeze. But even warmth looks the same after every turn of the crystal, so the arrow of a voltage would have to look the same too. Here there is no such arrow.", "stuff-not-symmetry"], ["Yes, along the axis of the third turns", "The third turns would allow an arrow there. But half a turn about an axis across it points the arrow the other way.", "one-image-only"]],
        solution: ["Even warmth looks the same after every turn. So whatever comes of it must look the same after every turn of the crystal.", "An arrow that survives third turns must lie along their axis. Any other one is carried to a new direction.", "Half a turn about an axis across it turns that arrow around.", "So it would have to be equal to its opposite, and that is only so for zero."],
        sense: "Quartz can lie in the sun without attracting dust. Tourmaline has no such half turns, and warm tourmaline does attract it.",
        because: "Suppose the upper end became plus. Hold the crystal upside down, which is one of its half turns: it is the same warm crystal, and now the lower end is plus. That cannot be.",
      }),
      () => ({
        question: "Tourmaline has third turns about one axis, and mirrors that contain this axis, but no half turns across it and no center. If you warm it evenly, a voltage appears. Along which line?",
        right: ["Along the axis of the third turns", "It is the only line that all turns and mirrors leave as it is, with both its ends."],
        wrong: [["Across the axis", "A third of a turn would carry it to another direction, and another. It would have to point three ways at once.", "one-image-only"], ["Along any line, a different one in each piece", "All pieces have the same pattern, and the pattern leaves only one line free.", "stuff-not-symmetry"]],
        solution: ["Warmth has no direction, so the arrow of the voltage must look the same after every move that the crystal allows.", "A third of a turn carries every arrow to a new direction, except one along the axis.", "The mirrors contain the axis, so they leave it alone too.", "No move turns the axis around. So an arrow along it is allowed, and nowhere else."],
        sense: "Warm tourmaline attracts ash and dust at its ends, not at its sides. Dutch traders in Ceylon noticed it around 1700.",
        because: "Add up three equal arrows that are a third of a turn apart across the axis. They cancel completely. Only what points along the axis is left.",
      }),
      (r) => {
        const name = r.pick(["salt", "calcite", "fluorite"]), V = r.pick([500, 1000, 2000]);
        return {
          question: `A plate of ${name} has a center of symmetry. A voltage of ${num(V)} V across it makes it very slightly thicker. You now connect the voltage the other way around. What happens?`,
          right: ["It gets thicker again, by the same amount", "Move everything through the center. The crystal is the same, the field is reversed, and thicker is still thicker."],
          wrong: [["It gets thinner by the same amount", "That would be so in quartz. With a center the crystal cannot tell the one field from the other.", "stuff-not-symmetry"], ["Nothing, since a crystal with a center does not react to a voltage", "It cannot give a voltage when it is squeezed. That it changes its thickness a little in a field is not forbidden.", "stuff-not-symmetry"]],
          solution: ["Do the move through the center, with everything: the crystal and the field.", "The crystal looks the same. The arrow of the field points the other way.", "The thickness looks the same from both ends, so the move does not change it.", "So both fields must give the same thickness."],
          sense: "The change then goes with the square of the voltage. In quartz it goes with the voltage itself, and turns around with it.",
          because: `Turn the plate over instead of changing the wires. With a center, nobody can tell which side is up, so the result must be the same as before.`,
        };
      },
    ],
  }),
};

/** Things with flat faces: name, equal faces, ways to put one face onto itself, what a face is. */
const SOLIDS: [name: string, faces: number, ways: number, face: string, turns: () => Turn[]][] = [
  ["a die without dots", 6, 4, "square", CUBE], ["an eight-sided die without numbers", 8, 3, "triangle", CUBE], ["a pyramid with four equal sides", 4, 3, "triangle", PYRAMID],
  ["a twelve-sided die without numbers", 12, 5, "five-sided face", BALL], ["a twenty-sided die without numbers", 20, 3, "triangle", BALL],
  ...([3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const).map((p): [string, number, number, string, () => Turn[]] => [({ 3: "a chocolate box with two equal triangles as ends", 4: "a flat box with a square floor", 5: "a building block with two equal five-sided ends", 6: "an unsharpened six-sided pencil without print", 7: "a blank coin with seven equal corners", 8: "a flat tile with eight equal corners", 9: "a candle block with two equal nine-sided ends", 10: "a glass weight with two equal ten-sided ends", 11: "a blank coin with eleven equal corners", 12: "a blank coin with twelve equal corners" } as Record<number, string>)[p], 2, p, "end", () => PRISM(p)] as [string, number, number, string, () => Turn[]]),
];
/** The orders of all poles: for each place where an axis comes out, how many turns leave it alone. */
function polesOf(turns: Turn[]): number[] {
  const found = new Map<string, number>();
  for (const t of turns.slice(1)) {
    const half = [t[0] + t[4] + t[8] - 1, 0, 0], both = t.map((v, i) => v + t[3 * (i % 3) + Math.floor(i / 3)] - (i % 4 === 0 ? half[0] : 0));
    const at = three.map((c): Place => [both[c], both[c + 3], both[c + 6]]).toSorted((x, y) => Math.hypot(...y) - Math.hypot(...x))[0], long = Math.hypot(...at);
    for (const s of [1, -1]) { const pole = at.map((v) => (s * v) / long) as Place; found.set(keyOf(pole), turns.filter((u) => keyOf(moved(u, pole)) === keyOf(pole)).length); }
  }
  return [...found.values()];
}
const lcm = (a: number, b: number): number => { let n = a; while (n % b) n += a; return n; };

const turnSets: Idea = {
  id: "turn-sets", name: "Counting the turns of a shape",
  spot: "You are asked how many turns bring a shape back to itself, or how many equal corners, faces or atoms its turns make out of one.",
  teach: [
    "Cut a hollow in clay with a wooden die. In how many ways does the die fit back into its hollow? Choose which of the 6 faces goes to the bottom. Then you can still turn it in 4 ways. That makes 6 × 4 = 24. Each way is one turn of the set, and leaving it alone counts as one.",
    "Now look at one face with its 4 ways. The 24 turns carry this face to all 6 places, and 24 / 4 = 6. This holds for everything on the die. A corner sits on an axis of third turns, so there are 24 / 3 = 8 of them. The middle of an edge has 2, so there are 24 / 2 = 12. And a point off every axis has nothing that keeps it in place, so there are 24 copies of it.",
    "The rule 1/p + 1/p′ + 1/p″ = 1 + 2/N says the same thing from the other side. It takes the orders of the three kinds of axes, here 2, 3 and 4, and gives the number of turns. ½ + ⅓ + ¼ is 13/12. That is 1/12 more than 1, so 2/N = 1/12 and N = 24.",
    "This is how a virus builds a shell with one small protein. Its turns make 60 places out of one.",
  ],
  plan: [
    "Find N, the number of all turns: equal faces times the ways to put one face onto itself. Leaving it alone counts.",
    "Or use the orders: add 1/p for the three kinds, take 1 away, and what is left is 2/N.",
    "For the copies of a point ask how many turns leave it where it is. On an axis of order p there are p.",
    "The number of copies is N divided by that. Off every axis it is N.",
  ],
  say: {
    ask: "Why do the turns of a cube make 8 corners, but 12 edges?",
    points: ["The cube has 24 turns, with leaving it alone", "A corner lies on an axis of third turns, so 3 turns keep it in place", "The middle of an edge is kept by only 2", "The rest of the turns carry it to new places: 24 / 3 and 24 / 2"],
    model: "A cube fits into its own hollow in 24 ways. Take one corner. Three of these ways leave it where it is, because it lies on an axis of third turns. So the 24 ways are shared out among the corners, three for each, and that makes 8. The middle of an edge is left in place by only two of them, so there are 24 / 2 = 12 edges.",
  },
  step: "Going deeper: three kinds",
  make: (r, level): Made | null => {
    if (level === 1) {
      const [name, faces, ways, face, turns] = r.pick(SOLIDS), N = faces * ways, who = r.pick(PEOPLE), back = r.chance(0.35);
      if (back) return {
        question: `There are exactly ${N} ways to put ${name} back into a hollow that fits it closely. ${faces === 2 ? "Either of its two equal ends" : `Any of its ${faces} equal faces`} can go to the bottom. In how many ways does one such ${face} fit onto itself?`,
        right: { value: ways, why: `The ${N} ways are shared out among ${faces} ${face}s, and ${N} / ${faces} = ${ways}.` },
        wrong: [
          { value: N, why: `${N} is the number for the whole shape. The question is about one ${face}.`, mistake: "stopped-early", work: [`All ways: ${N}`] },
          { value: N / 2, why: `You halved the number. It has to be shared out among all ${faces}.`, mistake: "rule-piece", work: [`${N} / 2 = ${N / 2}`] },
          { value: N - faces, why: "Taking away does not share out. Each of the ways puts some face to the bottom, so divide.", mistake: "rule-piece", work: [`${N} − ${faces} = ${N - faces}`] },
        ],
        typed: { unit: "ways", hint: "Every way puts one of the equal faces to the bottom. How many ways are there for each?" },
        solution: [`Each of the ${N} ways puts one of the ${faces} equal ${face}s to the bottom.`, `None is special, so each gets the same share: ${N} / ${faces} = ${ways}.`],
        sense: `It is the number of equal corners of one ${face}, as it must be.`,
        proof: () => { const all = turns(), at = onAxis(all, ways); return all.filter((t) => keyOf(moved(t, at)) === keyOf(at)).length; },
      };
      return {
        question: `${who} has ${name} and a hollow in clay that fits it closely. In how many different ways can ${who} put it into the hollow?`,
        right: { value: N, why: `${faces === 2 ? "Either of the two ends" : `Any of the ${faces} faces`} can go to the bottom, and then there are ${ways} ways to turn it: ${faces} × ${ways} = ${N}.` },
        wrong: [
          { value: faces, why: `That is the number of ways to choose which ${face} goes to the bottom. Each time it can still be turned.`, mistake: "one-image-only", work: [`One way for each ${face}: ${faces}`] },
          { value: ways, why: `That is with one ${face} at the bottom. ${faces === 2 ? "The other end fits as well" : `The other ${faces - 1} fit as well`}.`, mistake: "one-image-only", work: [`One ${face} has ${ways} ways`] },
        ],
        typed: { unit: "ways", hint: `Choose the ${face} that goes to the bottom. In how many ways can it then still be turned?` },
        solution: [`First choose what goes to the bottom. There are ${faces} equal ${face}s, so ${faces} choices.`, `Then turn it about the upright axis. ${capital(an(face))} with ${ways} equal corners fits onto itself in ${ways} ways.`, `Each choice goes with each way: ${faces} × ${ways} = ${N}.`],
        sense: "Leaving it as it was is one of them. The others are real turns.",
        proof: () => turns().length,
      };
    }
    if (level === 2) {
      const p = r.int(2, 12), flat = r.chance(0.5), set = flat ? { shape: p === 2 ? "a matchbox" : `a flat plate with ${WAYS[p]} equal corners`, orders: [2, 2, p] as [number, number, number], N: 2 * p, turns: () => PRISM(p) } : r.pick(SETS);
      const [a, b, c] = set.orders, N = set.N, sum = 1 / a + 1 / b + 1 / c, below = lcm(lcm(a, b), c), top = below / a + below / b + below / c, half = N / 2, kind = r.int(0, 2), list = `${a}, ${b} and ${c}`;
      const thing = r.pick(["a molecule", "a polished stone", "a carved toy", "a glass weight", N === 60 ? "a virus shell" : set.orders.every((o) => o < 5 || o === 6) ? "a crystal" : "a paper model"]), one = flat ? 0 : r.pick([0, ...new Set(set.orders)]), kinds = one ? set.orders.filter((o) => o === one) : set.orders, poles = kinds.reduce((n, o) => n + N / o, 0);
      const steps = [`Add the parts: ${part(a)} + ${part(b)} + ${part(c)} = ${top}/${below}.`, `That is ${top - below}/${below} more than 1, so 2/N = ${(top - below) === 1 ? `1/${below}` : `${top - below}/${below}`}, and N = ${N}.`];
      if (kind === 0) return {
        question: `The axes of ${thing} are of three kinds, with the orders ${list}. (Order 3 means third turns, and so on.) How many turns are in its set, with “no turn” counted as one? Use 1/p + 1/p′ + 1/p″ = 1 + 2/N.`,
        right: { value: N, why: `The sum is ${top}/${below}, which is 1/${num(half)} more than 1. So 2/N = 1/${num(half)}, and N = ${N}.` },
        wrong: [
          { value: half, why: `What is left over is 2/N, not 1/N. So N is twice as large.`, mistake: "rule-piece", work: [`${top}/${below} − 1 = 1/${num(half)}`, `N = ${num(half)}`] },
          { value: 2 / sum, why: "The 1 is missing. Take it away from the sum before you work out N.", mistake: "rule-piece", work: [`${top}/${below} = 2/N`, `N = ${num(2 / sum)}`] },
          { value: N / 4, why: `You halved where you should double. If 2/N is 1/${num(half)}, then N is 2 × ${num(half)}.`, mistake: "rule-piece", work: [`N = ${num(half)} / 2 = ${num(N / 4)}`] },
        ],
        typed: { unit: "turns", hint: "Add the three parts and take 1 away. What is left is 2/N." },
        solution: [...steps, `Check: 1 + 2/${N} is ${num(1 + 2 / N)}, and the sum is ${num(sum)} too.`],
        sense: `It is the set of ${set.shape}.`,
        proof: () => set.turns().length,
      };
      if (kind === 1) return {
        question: `The axes of ${thing} are of three kinds, with the orders ${list}. Put it into a ball, and mark every place where an axis comes out. How many ${one ? `poles of order ${one}` : "poles"} are there${one ? "" : " in all"}?`,
        right: { value: poles, why: `There are ${N} turns, and p of them leave a pole of order p in place. So there are ${kinds.map((o) => `${N}/${o}`).join(" + ")} = ${poles}.` },
        wrong: [
          { value: N, why: `${N} is the number of turns. Several of them leave a pole where it is, so there is not one pole for each turn.`, mistake: "stopped-early", work: [`N = ${N}`] },
          { value: poles / 2, why: "That is the number of axes. Each axis comes out of the ball at two places.", mistake: "rule-piece", work: [`${poles} / 2 = ${num(poles / 2)} axes`] },
          { value: one || a + b + c, why: "You gave the orders. An order says how many turns belong to a pole, not how many poles there are.", mistake: "stopped-early", work: [one ? `Order ${one}` : `${a} + ${b} + ${c} = ${a + b + c}`] },
        ],
        typed: { unit: "poles", hint: "Find N first. Then ask how many turns leave a pole of order p where it is." },
        solution: [...steps, `Of all ${N} turns, p leave a pole of order p where it is. So there are N/p poles of each kind.`, `${kinds.map((o) => `${N}/${o}`).join(" + ")} = ${kinds.length > 1 ? `${kinds.map((o) => N / o).join(" + ")} = ` : ""}${poles}.`],
        sense: `Check it on ${set.shape}: ${flat ? "one pole above, one below, and the others around the rim" : "the poles sit over its corners, faces and edges"}.`,
        proof: () => polesOf(set.turns()).filter((o) => !one || o === one).length,
      };
      return {
        question: `The axes of ${thing} are of three kinds, with the orders ${list}. It has a small mark at a place that lies on none of the axes. How many such marks must it have at least, if all its turns are to leave it looking the same?`,
        right: { value: N, why: `Off every axis no real turn leaves the mark in place, so each of the N = ${N} turns gives another copy.` },
        wrong: [
          { value: N / c, why: `That would be so for a mark on an axis of order ${c}. This one is on no axis, so nothing keeps it in place.`, mistake: "one-image-only", work: [`${N} / ${c} = ${num(N / c)}`] },
          { value: half, why: "What is left over in the rule is 2/N, not 1/N.", mistake: "rule-piece", work: [`${top}/${below} − 1 = 1/${num(half)}`, `N = ${num(half)}`] },
          { value: a + b + c, why: "You added the orders. After one turn you can do another one, about another axis, and that makes many more copies.", mistake: "one-image-only", work: [`${a} + ${b} + ${c} = ${a + b + c}`] },
        ],
        typed: { unit: "marks", hint: "How many turns are in the set? Each of them carries the mark to a new place." },
        solution: [...steps, `The mark lies on no axis, so every real turn carries it somewhere else, and no two turns carry it to the same place.`, `With the first one that makes ${N} marks.`],
        sense: `It is the set of ${set.shape}.`,
        proof: () => copies(set.turns(), OFF),
      };
    }
    const p = r.pick([3, 4, 5, 6, 7, 8]), set = r.chance(0.65) ? r.pick(SETS) : { shape: `a flat plate with ${WAYS[p]} equal corners`, orders: [2, 2, p] as [number, number, number], N: 2 * p, turns: () => PRISM(p) }, N = set.N;
    if (r.chance(0.5)) {
      const k = r.int(1, 4), order = r.pick([...new Set(set.orders)]), on = N / order, total = k * N + on, [thing, unit] = N === 60 ? ["A virus shell", "proteins"] : set.orders[1] === 2 ? r.pick([["A ring of proteins in a cell", "proteins"], ["A molecule built like a sandwich", "atoms"]] as const) : r.pick([["A cage-like molecule", "atoms"], ["A cluster of metal atoms", "atoms"], ["A hollow box of proteins in a cell", "proteins"]] as const), one = unit.slice(0, -1);
      return {
        question: `${thing} looks the same after each of the ${N} turns of ${set.shape} (“no turn” is one of them). It has ${k === 1 ? `one kind of ${one}` : `${WAYS[k]} different kinds of ${unit}`} at places off every axis, and one more kind that sits on axes of order ${order}, but not in the very middle, where all axes meet. How many ${unit} does it have at least?`,
        right: { value: total, why: `Off the axes each kind has ${N} copies, and on an axis of order ${order} it has ${N} / ${order} = ${on}. That makes ${k === 1 ? "" : `${k} × `}${N} + ${on} = ${total}.` },
        wrong: [
          { value: (k + 1) * N, why: `You gave ${N} copies to the kind on the axes as well. But ${order} turns leave such ${one === "atom" ? "an atom" : "a protein"} where it is, so it has fewer copies.`, mistake: "rule-piece", work: [`${k + 1} × ${N} = ${(k + 1) * N}`] },
          { value: N + on, why: `Each of the ${WAYS[k]} kinds off the axes has its own ${N} copies.`, mistake: "one-image-only", work: [`${N} + ${on} = ${N + on}`] },
          { value: k * N + order, why: `The order says how many turns leave it in place, not how many copies there are. The copies are ${N} / ${order}.`, mistake: "rule-piece", work: [`${k} × ${N} + ${order} = ${k * N + order}`] },
          { value: k * N, why: `The kind on the axes is missing. It has ${on} copies.`, mistake: "stopped-early", work: [`${k} × ${N} = ${k * N}`] },
        ],
        typed: { unit, hint: `How many of the ${N} turns leave ${one === "atom" ? "an atom" : "a protein"} in place, off the axes and on one?` },
        solution: [`Off every axis each of the ${N} turns carries it to a new place, so a kind there has ${N} copies.`, `On an axis of order ${order}, ${order} of the turns leave it where it is. So the ${N} turns share out among ${N} / ${order} = ${on} places.`, `Together ${k} × ${N} + ${on} = ${total}.`],
        sense: N === 60 ? "Small viruses really are built like this. With few instructions they get a large and closed shell." : "This is also how a chemist can guess the symmetry of a molecule from the number of its atoms.",
        proof: () => { const t = set.turns(); let n = copies(t, onAxis(t, order)); for (let i = 0; i < k; i++) n += copies(t, [0.37 + 0.1 * i, 0.61, 0.83 - 0.07 * i]); return n; },
      };
    }
    const [a, b, c] = set.orders, kinds = [a, b, c].map((o) => [o, N / o / 2] as const), axesOf = new Map<number, number>();
    for (const [o, n] of kinds) axesOf.set(o, (axesOf.get(o) ?? 0) + n);
    if ([...axesOf.values()].some((n) => !Number.isInteger(n))) return null;
    const rows = [...axesOf].toSorted((x, y) => y[0] - x[0]), real = rows.reduce((s, [o, n]) => s + n * (o - 1), 0), [what, model] = r.pick([["A gem cutter", "stone"], ["A sculptor", "figure"], ["A toy maker", "building block"], ["A chemist", "molecule"], ["A student", "paper model"]] as const);
    const say = rows.map(([o, n]) => `${n} ${n === 1 ? "axis" : "axes"} of order ${o}`).join(", ").replace(/, ([^,]*)$/, " and $1");
    return {
      question: `${what} counts the axes about which a ${model} can be turned and look the same: ${say}. How many turns are in the set, with “no turn” as one of them?`,
      right: { value: N, why: `An axis of order p has p − 1 real turns. That makes ${rows.map(([o, n]) => `${n} × ${o - 1}`).join(" + ")} = ${real}, and with “no turn” ${N}.` },
      wrong: [
        { value: rows.reduce((s, [o, n]) => s + n * o, 0), why: "You counted “no turn” once for every axis. It is one and the same for all of them.", mistake: "rule-piece", work: [`${rows.map(([o, n]) => `${n} × ${o}`).join(" + ")} = ${rows.reduce((s, [o, n]) => s + n * o, 0)}`] },
        { value: rows.reduce((s, [, n]) => s + n, 0) + 1, why: "You counted one turn for each axis. An axis of order 4, for example, has three: a quarter, a half and three quarters.", mistake: "one-image-only", work: [`${rows.map(([, n]) => n).join(" + ")} + 1 = ${rows.reduce((s, [, n]) => s + n, 0) + 1}`] },
        { value: 2 * real + 1, why: "You counted both ends of each axis. A turn seen from the other end is the same turn.", mistake: "rule-piece", work: [`2 × ${real} + 1 = ${2 * real + 1}`] },
      ],
      typed: { unit: "turns", hint: "How many real turns belong to one axis of order p? And count “no turn” only once." },
      solution: [`About an axis of order p there are p − 1 real turns. (After p of them it is back where it was.)`, ...rows.map(([o, n]) => `Order ${o}: ${n} × ${o - 1} = ${n * (o - 1)}.`), `Together ${real} real turns, and with “no turn” ${N}.`],
      sense: `Check it with the rule: ${part(a)} + ${part(b)} + ${part(c)} = ${num(1 / a + 1 / b + 1 / c)}, and 1 + 2/${N} = ${num(1 + 2 / N)}.`,
      proof: () => set.turns().length,
    };
  },
};

const faultCases = fromCases({
  1: [
    (r) => {
      const [thing, how] = r.pick([["a paper clip", "Bend it back and forth a few times at the same place"], ["a copper wire", "Wind it around a pencil and straighten it again, three times"], ["an aluminum strip", "Fold it and unfold it a few times"], ["a brass key ring", "Pull it open and press it closed again and again"]] as const);
      return {
        question: `Take ${thing}. ${how}. It gets stiffer each time. What has changed inside?`,
        right: ["There are many more dislocations, and they block each other", "Bending makes new ones by the million. They run into each other and tangle, so none of them can run on."],
        wrong: [["The bonds between its atoms have become stronger", "The bonds are the same. The metal springs back as softly as before for a tiny push. Only the sliding has become harder.", "blame-the-bonds"], ["It is tired, and it needs a rest", "A month in a drawer changes nothing. The tangles stay where they are.", "tired-metal"]],
        solution: ["A metal bends because dislocations run through it.", "Bending does not use them up. It makes new ones.", "The more there are, the more often they meet and block each other. So each bend takes more force."],
        sense: "In the end nothing can slide any more, and it breaks.",
        because: "Let it glow in a flame and cool: it is soft again, with the same atoms and the same bonds. So the stiffness sat in the disorder, not in the bonds.",
      };
    },
    (r) => {
      const [metal, use] = r.pick([["iron", "thinner than a hair"], ["copper", "a hundredth of a millimeter thick"], ["tin", "that grew by itself on a solder joint"]] as const);
      return {
        question: `A whisker of ${metal}, ${use}, has grown atom by atom without a fault that could move. Compare it with an ordinary drawn wire of the same thickness. Which one holds the larger load?`,
        right: ["The whisker, by far", "In the wire faults run through at a small stress. In the whisker whole layers would have to slide at once."],
        wrong: [["Both the same, since they have the same bonds", "The bonds are the same. But the wire gives way by moving its faults, long before its bonds are really tested.", "blame-the-bonds"], ["The wire, since drawing has made it tough, while the whisker only grew", "Drawing does make it stronger than soft metal. But it still has faults, and it stays far below what the bonds could hold.", "from-outside"]],
        solution: ["A metal gives way when layers slide.", "With faults a few atoms slide at a time, and that takes little force.", "Without a fault that moves, all atoms of a layer must climb out of their hollows together. That takes hundreds of times as much."],
        sense: "Such whiskers have been bent like a bow, and they sprang back straight.",
        because: "The strength worked out from the bonds alone is thousands of times that of a soft crystal. The whisker comes close to it, so what is missing in the wire is not bonding.",
      };
    },
    (r) => {
      const n = r.pick([1, 5, 20, 100]), size = r.pick(["1 mm", "2 cm", "5 mm"]);
      return {
        question: `A metal crystal is ${size} long. ${n === 1 ? "One dislocation has" : `${n} dislocations, one after the other, have`} run all the way through it and come out at the side. How far has the upper half moved over the lower one?`,
        right: [`${n === 1 ? "One step" : `${n} steps`} from atom to atom`, "Every dislocation that runs through shifts the upper half by just one step."],
        wrong: [["Not at all, only the faults have moved", "The fault is the border between the part that has moved and the part that has not. When it has gone through, all of it has moved.", "stopped-early"], [`${size}, the whole length`, "That is how far the fault ran. Behind it every atom has moved only one step.", "stopped-early"]],
        solution: ["In front of the fault the atoms still sit in their old hollows. Behind it they have moved on by one.", "When the fault has reached the other side, all of them have moved by one step.", ...(n === 1 ? [] : [`After ${n} faults it is ${n} steps.`])],
        sense: `A step is about 0.25 nanometers. ${n === 1 ? "One fault" : `Even ${n} faults`} would not be seen with bare eyes.`,
        because: "Push a wrinkle through a rug, and the rug has moved by the length that was in the wrinkle, not by its own length.",
      };
    },
  ],
  2: [
    (r) => {
      const [who, job] = r.pick([["A wire maker pulls copper wire through smaller and smaller holes", "wire"], ["A silversmith beats a cup out of a flat sheet", "silver"], ["A factory presses deep pots out of flat aluminum", "aluminum"], ["A jeweler bends a gold band into a narrow ring", "gold"]] as const);
      return {
        question: `${who}. After a while the ${job} is so stiff that the next step would tear it. What helps?`,
        right: ["Heat it well and let it cool, then go on", "In the heat the atoms can jump about, the tangles dissolve and new clean grains grow. The metal is soft again."],
        wrong: [["Let it rest until the next day", "Rest does not move the atoms. The tangles are the same tomorrow.", "tired-metal"], ["Cool it with ice water, so that it does not overheat", "Heat is not the trouble but the cure. In the cold the tangles stay.", "tired-metal"], ["Work on, but with more and smaller steps", "Small steps make new dislocations as well. The old ones stay, and in the end it cracks.", "tired-metal"]],
        solution: ["Each step has made new dislocations, and they have tangled. That is the stiffness.", "To make it soft again the tangles must go.", "Only heat does that: atoms jump to better places, and new grains without tangles grow."],
        sense: "Every workshop that shapes metal has an oven for this.",
        because: "A piece of the stiff metal and a piece that was heated look alike. Bend both by hand: only the heated one gives way easily.",
      };
    },
    (r) => {
      const [alloy, base, added, use] = r.pick([["Bronze", "copper", "tin", "swords and bells"], ["Steel", "iron", "carbon", "springs"], ["Sterling silver", "silver", "copper", "forks"], ["The metal of airplanes", "aluminum", "copper", "wings"]] as const);
      return {
        question: `${alloy} is ${base} with a little ${added} in it, and it is much harder than pure ${base}, so it is used for ${use}. Why does the ${added} help?`,
        right: ["Its atoms have another size and hold the dislocations fast", "Around a foreign atom the rows are bent. A dislocation gets caught there and needs an extra push."],
        wrong: [[`${capital(added)} atoms have stronger bonds than ${base} atoms`, `There are only a few of them, and most bonds are still between ${base} atoms. What they do is stand in the way.`, "blame-the-bonds"], [`${capital(added)} fills up the holes in the ${base}`, `Pure ${base} has no holes that make it weak. It is soft because its faults run so easily.`, "fault-is-damage"]],
        solution: [`Pure ${base} is soft because dislocations run through it with little force.`, `An atom of ${added} does not fit exactly, so it bends the rows of atoms around it.`, "A dislocation that comes by gets caught. To tear it loose takes more stress, and that is what we call harder."],
        sense: "Very little is enough. In many steels less than one atom in a hundred is carbon.",
        because: `Atoms that fit almost perfectly into ${base} harden it very little, and those that fit badly harden it a lot. So it is the disturbance that counts.`,
      };
    },
  ],
  3: [
    (r) => {
      const metal = r.pick(["copper", "aluminum", "zinc", "silver"]);
      return {
        question: `A finger-thick bar of ${metal} was grown as one single crystal. You can bend it easily with two hands. When you try to bend it back, you cannot. Why?`,
        right: ["The bending filled it with dislocations, and now they block each other", "At first a few faults could run freely through the whole bar. Now millions of them are tangled."],
        wrong: [["The bending has used up its faults, and a crystal without faults is strong", "It is true that a perfect crystal would be strong. But bending makes faults, it does not use them up.", "fault-is-damage"], ["The bonds were stretched, and now they pull harder", "Stretched bonds would spring back by themselves. The bend stays, because the atoms sit in new hollows.", "blame-the-bonds"]],
        solution: ["In a single crystal there are no borders of grains, so the few faults run easily. It bends at a small force.", "While it bends, each fault makes new ones, a thousand times as many and more.", "They run in different directions, meet, and hold each other fast.", "So the second bend needs many times the force."],
        sense: "An ordinary bar has been through this already, for it was rolled or drawn. That is why it feels stiff from the start.",
        because: "Heat the bent bar until it glows and cool it: it bends easily again. If the faults had been used up, heating could not help.",
      };
    },
    (r) => {
      const [soft, k] = r.pick([["copper", "ten"], ["iron", "a hundred"], ["gold", "ten"]] as const);
      return {
        question: `Someone says: “Dislocations make ${soft} weak. So ${soft} with ${k} times as many must be weaker still.” What is wrong with this?`,
        right: ["Few faults run freely and make it soft, but many get in each other's way and make it hard", "What counts is how far a fault can run. The strength even grows with the root of their total length."],
        wrong: [["Nothing, more faults always mean less strength", "Then hammering would make metal softer. It makes it harder, as every smith knows.", "fault-is-damage"], ["The strength depends only on the bonds, and faults do not matter", "Then every piece of the metal would be equally strong. A soft crystal and a hammered one differ up to a hundred times.", "blame-the-bonds"]],
        solution: [`With no movable fault at all, ${soft} is as strong as its bonds allow.`, "With a few, layers slide easily, because nothing stops the faults. That is the weakest state.", "With very many, each fault soon meets another one and is stopped. The metal gets strong again."],
        sense: "It is like traffic. With no cars nothing is carried, a few cars run freely, and with very many everything stands still.",
        because: "Follow one piece of metal: grown as a perfect whisker it is strong, as a soft single crystal weak, and after hammering strong once more. A rule that goes only one way cannot describe that.",
      };
    },
    (r) => {
      const [turnTo, metal] = r.pick([["along the layers", "zinc"], ["at 45° to the layers", "zinc"], ["at 45° to the layers", "magnesium"], ["along the layers", "magnesium"]] as const), slides = turnTo.startsWith("at");
      return {
        question: `In ${metal} dense layers of atoms lie in only one direction, while copper has them in four. You pull a single crystal of ${metal} ${turnTo}. What do you expect, compared with copper?`,
        right: slides ? ["It stretches easily, because the layers slide", "On a slant a pull has a part that slides the layers along each other, and here it is as large as it can be."] : ["It hardly stretches and may crack, because no layer is pushed to slide", "A pull straight along the layers does not shift them against each other. Copper always has another set at a slant."],
        wrong: [slides ? ["It cracks, because it has fewer layers than copper that can slide", "Fewer, but the one set it has lies just right for this pull. In another direction you would be right.", "stuff-not-symmetry"] : ["It stretches easily, because its layers are dense and smooth", "They are, but the pull runs along them on both sides alike. Nothing shifts one against the next.", "stuff-not-symmetry"], ["The same as copper, since both are metals", "The glue is of the same kind. But bending needs layers that can slide in the right direction.", "stuff-not-symmetry"]],
        solution: ["To stretch, a metal has to slide its dense layers.", slides ? "Pull at 45° to them, and half of the pull per area goes into sliding. That is the most there can be." : "Pull along them, and there is no sliding force between one layer and the next.", slides ? "So the layers slip like a slanted deck of cards, and the crystal gets longer and flatter." : "Copper has four sets of layers in different directions, so one of them always lies at a slant. Here there is only one set.", `So for ${metal} everything depends on how you hold it.`],
        sense: "A piece made of many grains always has some that lie badly. That is why sheets of such metals are more brittle than copper.",
        because: "Try it with a deck of cards. Pull it along the cards and nothing moves. Pull it at a slant, and the cards slide.",
      };
    },
  ],
});

/** The calculations of this idea: strength from the wave, from the length of all lines, and counting faults. */
function faultNumbers(r: Random, level: Level): Made | null {
  if (level === 1 || (level === 2 && r.chance(0.4))) {
    const less = level === 2, k = r.pick(less ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 6, 8, 10, 20, 30, 50]), metal = r.pick(["copper", "aluminum", "silver", "gold", "nickel"]), start = r.pick([5, 10, 20, 40]), now = less ? start * 50 : start * k * k, lines = less ? now * k * k : start;
    const [story, ask] = less ? [`In each cubic centimeter of hammered ${metal}, all the dislocation lines together are ${num(lines)} km long. After an hour in the oven it is ${num(now)} km.`, "To how many percent of its strength has it fallen?"] : [`In each cubic centimeter of soft ${metal}, all the dislocation lines together are ${lines} km long. After rolling it is ${num(now)} km.`, "How many times stronger is it now?"];
    const value = less ? 100 / k : k, linear = less ? 100 / (k * k) : k * k;
    return {
      question: `${story} The strength goes as the square root of this length. ${ask}`,
      right: { value, why: `The length has changed by a factor of ${k * k}, and √${k * k} = ${k}. ${less ? `So 1/${k} is left, or ${num(100 / k)}%.` : `So it is ${k} times as strong.`}` },
      wrong: [
        { value: linear, why: "You let the strength go evenly with the length. It goes with the square root.", mistake: "grows-evenly", work: [`${num(lines)} km to ${num(now)} km is a factor of ${k * k}`, less ? `100 / ${k * k} = ${num(linear)}%` : `So ${k * k} times`] },
        { value: linear / 2, why: "You halved the factor. The square root of a number is the one that gives it when multiplied by itself.", mistake: "grows-evenly", work: [less ? `${num(linear)}% / 2 = ${num(linear / 2)}%` : `${k * k} / 2 = ${num((k * k) / 2)}`] },
        ...(less ? [{ value: 100 - 100 / k, why: "That is how much has been lost. The question asks what is left.", mistake: "stopped-early", work: [`100 − ${num(100 / k)} = ${num(100 - 100 / k)}%`] }] : [{ value: k ** 4, why: "You squared the factor in place of taking its root.", mistake: "grows-evenly", work: [`${k * k} × ${k * k} = ${num(k ** 4)}`] }]),
      ],
      typed: { unit: less ? "%" : "times", hint: "By which factor has the length changed? Take the square root of that." },
      solution: [`The length has changed by a factor of ${less ? `${num(lines)} / ${num(now)}` : `${num(now)} / ${num(lines)}`} = ${k * k}.`, `The strength goes as the root: √${k * k} = ${k}.`, less ? `So it is ${k} times weaker than before, which leaves 100 / ${k} = ${num(100 / k)}%.` : `So it is ${k} times as strong.`],
      sense: less ? "It is softer now and can be shaped again without cracking." : "The metal and its bonds are the same. Only the tangle has grown.",
      proof: () => (less ? 100 * solve((s) => s * s * lines - now, 0, 1) : solve((s) => s * s * lines - now, 0, 1e4)),
    };
  }
  if (level === 2) {
    const [metal, G, real] = r.pick(METALS), top = G / (2 * Math.PI), share = r.pick([1, 1.2, 1.5, 2]), found = round(real * share, 2), times = (top * 1000) / found;
    return {
      question: `The stiffness G of ${metal} is ${G} billion N/m². If a whole layer had to slide at once, that would take G/2π. A real crystal of pure ${metal} begins to slip at ${num(found)} million N/m². How many times weaker is it than the perfect one?`,
      right: { value: times, why: `G/2π is ${num(top, 4)} billion, which is ${num(top * 1000, 4)} million N/m². Divided by ${num(found)} million that is ${num(times)}.` },
      wrong: [
        { value: (G * 1000) / found, why: "The 2π is missing. The top of the wave is about a sixth of G.", mistake: "rule-piece", work: [`${num(G * 1000)} million / ${num(found)} million = ${num((G * 1000) / found)}`] },
        { value: top / found, why: "A billion is a thousand million. Both stresses must be in the same unit before you divide.", mistake: "lost-powers", work: [`${num(top)} / ${num(found)} = ${num(top / found)}`] },
        { value: times * 4 * Math.PI ** 2, why: "You multiplied by 2π. The layer gives way at a sixth of G, not at six times G.", mistake: "rule-piece", work: [`${G} × 6.28 = ${num(G * 2 * Math.PI)} billion`, `${num(G * 2 * Math.PI * 1000)} / ${num(found)} = ${num((G * 2 * Math.PI * 1000) / found)}`] },
      ],
      typed: { unit: "times", hint: "Work out G divided by 6.28, turn it into millions, and compare." },
      solution: [`The top of the wave: ${G} billion / 6.28 = ${num(top, 4)} billion N/m².`, `A billion is a thousand million, so that is ${num(top * 1000, 4)} million N/m².`, `${num(top * 1000, 4)} / ${num(found)} = ${num(times)} times.`],
      sense: times > 1000 ? "Thousands of times. The bonds cannot be so wrong, so the layers must slide in another way: a few atoms at a time." : `Not as extreme as in copper, for in ${metal} the faults run less easily.`,
      // Another way: find the highest point of the wave by walking along it.
      proof: () => { let most = 0; for (let i = 0; i <= 5000; i++) most = Math.max(most, (G * 1e9 * Math.sin((2 * Math.PI * i) / 5000)) / (2 * Math.PI)); return most / (found * 1e6); },
    };
  }
  if (r.chance(0.5)) {
    const k = r.pick([1.5, 2, 2.5, 3, 4, 5, 7]), start = r.pick([10, 20, 50, 100, 200, 500]), metal = r.pick(["copper", "aluminum", "brass", "nickel"]), need = start * k * k;
    return {
      question: `A sheet of ${metal} has ${start} km of dislocation lines in each cubic centimeter. A design needs it ${k} times as strong, and rolling is the only way. To how many kilometers must the lines grow? (The strength goes as the square root of the length.)`,
      right: { value: need, why: `For ${k} times the strength the length must grow by ${k} × ${k} = ${num(k * k)}, and ${start} × ${num(k * k)} = ${num(need)} km.` },
      wrong: [
        { value: start * k, why: `With ${k} times the length the strength grows only by √${k}, about ${num(Math.sqrt(k))}. More is needed.`, mistake: "grows-evenly", work: [`${start} × ${k} = ${num(start * k)} km`] },
        { value: start * Math.sqrt(k), why: "You took the root of the factor. The root leads from length to strength. Here you go the other way, so square it.", mistake: "rule-piece", work: [`${start} × √${k} = ${num(start * Math.sqrt(k))} km`] },
        { value: need - start, why: `That is how much must be added. The question asks how long the lines are in the end.`, mistake: "stopped-early", work: [`${num(need)} − ${start} = ${num(need - start)} km`] },
      ],
      typed: { unit: "km", hint: "If the strength goes as the root of the length, the length goes as the square of the strength." },
      solution: ["The strength goes as the square root of the length. So the length goes as the square of the strength.", `For ${k} times the strength: ${k} × ${k} = ${num(k * k)} times the length.`, `${start} × ${num(k * k)} = ${num(need)} km in each cubic centimeter.`],
      sense: "It sounds absurd, so many kilometers in a cube as small as a sugar lump. But the lines are only an atom or so wide, and there is room for far more.",
      proof: () => solve((L) => Math.sqrt(L / start) - k, start, start * 100),
    };
  }
  const [metal, b] = r.pick([["copper", 0.256], ["aluminum", 0.286], ["silver", 0.289], ["zinc", 0.266], ["gold", 0.288]] as const), slip = r.pick([0.1, 0.2, 0.5, 1, 2, 3]), planes = r.pick([1000, 2000, 5000, 10_000]), all = (slip * 1e6) / b, each = all / planes;
  return {
    question: `A single crystal of ${metal} is pulled, and its upper half slides ${slip} mm over the lower half. The sliding is spread over ${num(planes)} layers. Each dislocation that runs through a layer moves it by one step of ${b} nm. How many dislocations have run through each of these layers?`,
    right: { value: each, why: `${slip} mm is ${num(slip * 1e6)} nm, or ${num(all)} steps in all. Shared among ${num(planes)} layers that is ${num(each)} for each.` },
    wrong: [
      { value: all, why: `That is the number for all layers together. They share the work.`, mistake: "stopped-early", work: [`${num(slip * 1e6)} / ${b} = ${num(all)}`] },
      { value: each / 1000, why: "A millimeter is a million nanometers, not a thousand.", mistake: "lost-powers", work: [`${num(slip * 1000)} / ${b} / ${num(planes)} = ${num(each / 1000)}`] },
      { value: (slip * 1e6) / planes, why: `That is how far one layer slides, in nanometers. Each dislocation gives only ${b} nm of it.`, mistake: "stopped-early", work: [`${num(slip * 1e6)} / ${num(planes)} = ${num((slip * 1e6) / planes)} nm`] },
    ],
    typed: { unit: "dislocations", hint: "How far does one layer slide, in nanometers? And how far does one dislocation move it?" },
    solution: [`${slip} mm is ${num(slip * 1e6)} nm, for a millimeter has a million nanometers.`, `Shared among ${num(planes)} layers, each one slides ${num(slip * 1e6)} / ${num(planes)} = ${num((slip * 1e6) / planes)} nm.`, `One dislocation moves it by ${b} nm, so ${num((slip * 1e6) / planes)} / ${b} = ${num(each)} have run through.`],
    sense: "So many cannot have been there from the start. New ones must be made while the metal slides, and that is just what is found.",
    proof: () => { const perLayer = b * 1e-9 * planes; let far = 0, n = 0; const packs = Math.max(1, Math.floor(each / 1000)); while (far < slip * 1e-3) { far += perLayer * packs; n += packs; } return n - ((far - slip * 1e-3) / perLayer); },
  };
}

const faults: Idea = {
  id: "faults", name: "Faults make metals soft, tangles make them hard", concept: true,
  spot: "A metal bends, gets stiff, is hammered or heated, or its strength is compared with what a perfect crystal could hold.",
  teach: [
    "Do you know the puzzle with 15 numbered tiles in a tray for 16? Fill in the last tile, and nothing moves, however you push. Take one out, and every tile can be moved, one after the other into the gap. The gap is a fault. It is what makes the puzzle move.",
    "A metal crystal is like that. To slide one full layer over the next, all its atoms would have to climb out of their hollows at the same moment. That would take about a sixth of the stiffness G, billions of newtons on each square meter. But where a layer ends in the middle, a few atoms sit halfway already. They move on, then the next few, and the fault runs through. A million newtons are enough.",
    "Now put very many faults into the same crystal, running in all directions. They meet and hold each other fast. The metal is hard again. This is what hammering does. The strength goes as the square root of the total length of all fault lines.",
    "So there are two ways to a strong metal: no movable faults at all, or so many that none can move. Heat clears the tangle away and makes the metal soft.",
  ],
  see: {
    demo: { plot: "wrinkle" },
    guess: "Each point is an atom of a row that slides over the row below. How many of them are on their way at the same moment? Guess, then read it off. After that make the fault wider and see what changes.",
    saw: "With a width of 0.8 only about 5 atoms are between two resting places. All others lie quietly in a hollow, the old one or the new one. With a width of 2 it is about 12. The wider the fault, the more gently each atom is lifted, and the easier it runs. In copper faults are wide, in diamond they are narrow.",
  },
  plan: [
    "Ask how it gives way: does a whole layer slide at once, or a fault with a few atoms at a time?",
    "Ask what the treatment does to the faults: more of them, held fast, or dissolved?",
    "For a perfect layer the stress needed is G/2π. Mind millions and billions.",
    "With tangles the strength goes as the square root of the total length of the lines.",
  ],
  say: {
    ask: "If faults make a metal weak, why does hammering make it strong, when hammering puts in more faults?",
    points: ["A few faults run freely, so layers slide easily", "Hammering makes millions of new ones", "They run into each other and are held fast", "What counts is whether a fault can run, not that it is there"],
    model: "A fault makes a metal weak only as long as it can run. With a few of them the way is free, and the layers slide with little force. Hammering makes millions of new ones. They cross and tangle, and none of them gets far. So a push has to be much larger to move anything. It is like a street: a few cars run freely, and too many of them stand still.",
  },
  step: "The wrinkle in the carpet",
  make: (r, level): Made | null => (r.chance(0.5) ? faultNumbers(r, level) : faultCases(r, level)),
};

const ideas: Idea[] = [glue, cell, growth, staying, lattice, demands, turnSets, faults];

const questions: LessonCoach["questions"] = {
  // Why does a crystal have flat faces?
  r49pgn: {
    idea: "growth", level: 1,
    options: [{ mistake: "from-outside" }, null, { mistake: "from-outside" }],
    solution: ["Inside a crystal the atoms lie in layers, one on top of the other, all in the same pattern.", "While it grows, a new atom stays best where it has several neighbors, at the edge of an unfinished layer. So a layer is filled up before the next one begins.", "A full layer is flat. That is the face you see."],
    sense: "Even the smallest crushed grains of salt are little blocks. Nobody could have cut those.",
  },
  // The side of the little cube of one atom in salt
  "1qipcvw": {
    idea: "cell", level: 2,
    typed: [
      { value: 0.0224, why: "That is the volume of the little cube in cubic nanometers. Its side is the cube root.", mistake: "stopped-early", work: ["2.24 × 10⁻²⁹ m³ = 0.0224 nm³"] },
      { value: 2.82, why: "The digits are right, but this is in units of 10⁻¹⁰ m. A nanometer is ten times as long.", mistake: "lost-powers", work: ["The cube root of 22.4 is 2.82", "2.82 × 10⁻¹⁰ m"] },
      { value: 0.131, why: "You took the cube root of 2.24. But it stands with 10⁻²⁹, and that power cannot be divided by 3. Write 22.4 × 10⁻³⁰ first.", mistake: "lost-powers", work: ["The cube root of 2.24 is 1.31", "1.31 × 10⁻¹⁰ m = 0.131 nm"] },
      { value: 0.15, why: "That is the square root. It gives the side of a square, and here we have a cube.", mistake: "grows-evenly", work: ["√0.0224 = 0.15"] },
    ],
    solution: ["A cube with the side s has the volume s × s × s. So the side is the cube root of 2.24 × 10⁻²⁹.", "Make the power divisible by 3: 2.24 × 10⁻²⁹ = 22.4 × 10⁻³⁰.", "The cube root of 22.4 is 2.82, since 2.82 × 2.82 × 2.82 = 22.4. The cube root of 10⁻³⁰ is 10⁻¹⁰.", "So s = 2.82 × 10⁻¹⁰ m. A nanometer is 10 × 10⁻¹⁰ m, so s = 0.282 nm."],
    sense: "Atoms are a few tenths of a nanometer wide, so this is the right size. X-rays give the same number.",
  },
  // Candle wax and diamond
  h9wzdb: {
    idea: "glue", level: 2,
    options: [{ mistake: "which-bond" }, null, { mistake: "which-bond" }],
    solution: ["Ask what the pieces of wax are: long molecules. Each one is complete in itself.", "Inside a molecule the carbon atoms share electrons. Each such bond takes more than 3 eV to break.", "Between the molecules there is only a weak sticking.", "At 60 °C heat offers about 0.03 eV for each atom. It loosens the weak hold and leaves the strong one alone.", "A diamond has no separate pieces. Whatever comes loose from it has to break shared bonds."],
    sense: "Melted wax becomes the same wax again when it cools. So its molecules were never broken.",
  },
  // Salt shatters, gold gets flat
  "1y33jni": {
    idea: "glue", level: 2,
    options: [{ mistake: "blame-the-bonds" }, { mistake: "from-outside" }, null],
    solution: ["A blow tries to slide layers of atoms past each other, in salt and in gold.", "In salt, plus sits beside minus like the colors of a chessboard. After one step along the row, plus faces plus and minus faces minus.", "Equal charges push each other away, and the crystal splits.", "In gold all atoms are alike, and free electrons hold them together. After a step each atom has neighbors just as good as before.", "So the layers of gold slide on, and it gets flat."],
    sense: "It costs nearly 4 eV to pull an atom out of gold and about as much out of salt. So the strength of the bonds cannot be the reason.",
  },
  // How many million times longer does the atom in the notch stay?
  "1i5qrr1": {
    idea: "staying", level: 2,
    typed: [
      { value: 26_500, why: "You counted all three neighbors. The other atom has one as well, so only two of them make a difference.", mistake: "not-the-difference", work: ["3 × 0.2 = 0.6 eV", "0.6 / 0.025 = 24", "e²⁴ = 26,500 million"] },
      { value: 16, why: "16 is the number that stands in the exponent. Now work out e¹⁶.", mistake: "stopped-early", work: ["0.4 / 0.025 = 16"] },
      { value: 3, why: "It is held three times as strongly. But the time goes as e to the power of the energy, not evenly with it.", mistake: "grows-evenly", work: ["3 neighbors against 1"] },
      { value: 8_886_000, why: "The number is right. The question asks how many million, so 8.89.", mistake: "lost-powers", work: ["e¹⁶ = 8,886,000"] },
      { value: 0.00298, why: "That is the factor for one more neighbor. The notch has two more.", mistake: "stopped-early", work: ["0.2 / 0.025 = 8", "e⁸ = 2,980 = 0.00298 million"] },
    ],
    solution: ["The time an atom stays goes as e^(W/(k T)), where W is the energy that holds it.", "In the notch W = 3 × 0.2 = 0.6 eV, alone on the face W = 0.2 eV.", "To compare the two, take the difference: 0.6 − 0.2 = 0.4 eV.", "That is 0.4 / 0.025 = 16 times k T.", "So the atom in the notch stays e¹⁶ times as long, which is 8.89 million."],
    sense: "If the lone atom stays a millionth of a second, the one in the notch stays about 9 seconds. That is time enough for the next neighbor to come.",
  },
  // Which faces do you see on the finished crystal?
  "1onghd7": {
    idea: "growth", level: 2,
    options: [null, { mistake: "fast-is-big" }, { mistake: "from-outside" }],
    solution: ["A face does not spread sideways. It moves outward, layer by layer, and its neighbors cut it off.", "A fast face runs ahead between slow ones. The farther it gets, the smaller it is, until it ends in an edge or a point.", "The slow faces hardly move, and so they stretch along the whole crystal.", "They are the smooth, tightly packed layers, where a new atom finds the least hold."],
    sense: "Draw a square with cut corners and push the slanted sides out quickly. They shrink to points, and four slow sides are left.",
  },
  // Do the atoms of graphene form a lattice?
  "17iwl02": {
    idea: "lattice", level: 2,
    options: [{ mistake: "pattern-is-not-lattice" }, null, { mistake: "pattern-is-not-lattice" }],
    solution: ["In a lattice every point must have the same view, in the same directions.", "Stand on one atom. Its three neighbors form a Y.", "Go to one of these neighbors, still looking the same way. Its three neighbors form an upside-down Y. The view is different.", "So there are two kinds of places, and the atoms alone form no lattice.", "Take one atom of each kind together as the motif. These pairs do have the same view everywhere."],
    sense: "The honeycomb does repeat. What repeats is a pair of atoms and not a single one.",
  },
  // How many mirror lines at least, with third turns?
  "89wt0v": {
    idea: "demands", level: 2,
    options: [{ mistake: "one-image-only" }, { mistake: "one-image-only" }, null],
    solution: ["Turn the wallpaper by a third. It looks the same, so where the first mirror line has gone there must be a mirror line too.", "Turn it by another third. That gives a third line.", "After the next third you are back at the first one. So there are at least three."],
    sense: "Try it on a triangle with equal sides. It has just these turns, and three mirror lines, one through each corner.",
  },
  // A cube with points only in floor and top
  "1y54nb1": {
    idea: "demands", level: 2,
    options: [null, { mistake: "stuff-not-symmetry" }, { mistake: "stuff-not-symmetry" }],
    solution: ["A cubic crystal has to look the same after a third of a turn about a long diagonal of the cube.", "Hold a die at two opposite corners and turn it by a third. The top becomes a side, and that side becomes the next one.", "So if floor and top have a point in the middle, all side faces must have one too.", "In the drawing they have none. After the turn it looks different, so it is not cubic."],
    sense: "It is a box with a square floor, though its edges happen to be equal. And the points in floor and top only make a smaller square net.",
  },
  // How many atoms for one cube of copper?
  "15ggjw6": {
    idea: "cell", level: 1,
    typed: [
      { value: 14, why: "You counted every ball in the drawing as a whole one. But the cubes next door use the same atoms.", mistake: "whole-atoms", work: ["8 + 6 = 14"] },
      { value: 11, why: "You shared the atoms on the faces, but not those at the corners. A corner belongs to 8 cubes.", mistake: "whole-atoms", work: ["8 + 6 × ½ = 11"] },
      { value: 7, why: "You gave each atom to two cubes. That is right for the faces. At a corner eight cubes meet.", mistake: "whole-atoms", work: ["14 × ½ = 7"] },
      { value: 5, why: "You gave each corner to 4 cubes. That holds on squared paper. In space there are 4 more above.", mistake: "whole-atoms", work: ["8 × ¼ + 6 × ½ = 2 + 3 = 5"] },
      { value: 3, why: "Those are the ones on the faces. The eight corners add one more.", mistake: "stopped-early", work: ["6 × ½ = 3"] },
    ],
    solution: ["Eight cubes meet at each corner, so each of them owns an eighth of that atom: 8 × ⅛ = 1.", "Two cubes share each face: 6 × ½ = 3.", "Together 1 + 3 = 4 atoms for each cube."],
    sense: "Check it with the scales: 4 atoms of copper in a cube of 0.3615 nm give 8,940 kg for each cubic meter, and copper weighs 8,960.",
  },
  // How many turns does the soccer ball have?
  "1gb2oy5": {
    idea: "turn-sets", level: 2,
    typed: [
      { value: 30, why: "What is left over is 1/30, and that is 2/N and not 1/N. So N is twice as large.", mistake: "rule-piece", work: ["31/30 − 1 = 1/30", "N = 30"] },
      { value: 1.94, why: "The 1 on the right side is missing. Take it away from the sum first.", mistake: "rule-piece", work: ["31/30 = 2/N", "N = 60/31 = 1.94"] },
      { value: 15, why: "You halved where you should double. If 2/N is 1/30, then N is 2 × 30.", mistake: "rule-piece", work: ["2/N = 1/30", "N = 30 / 2 = 15"] },
      { value: 59, why: "Those are the turns that really move the ball. The question counts “no turn” as well, and so does the N of the rule.", mistake: "rule-piece", work: ["60 − 1 = 59"] },
      { value: 12, why: "That is the number of black patches. Each one also fits onto itself in 5 ways.", mistake: "one-image-only", work: ["12 patches, one way each"] },
    ],
    solution: ["Add the three parts: ½ + ⅓ + ⅕ = 15/30 + 10/30 + 6/30 = 31/30.", "The rule says that this is 1 + 2/N. So 2/N = 31/30 − 1 = 1/30.", "If 2 parts in N are 1 in 30, then N = 60."],
    sense: "Count on the ball: any of the 12 black patches can come to the top, and then there are 5 ways to turn it. 12 × 5 = 60.",
  },
  // A crystal that gives a voltage when squeezed
  tv611a: {
    idea: "demands", level: 1,
    options: [{ mistake: "stuff-not-symmetry" }, { mistake: "stuff-not-symmetry" }, null],
    solution: ["Suppose it had a center: straight across from every atom an equal one.", "Then both ends of the crystal look the same, and a squeeze from two sides looks the same from both ends too.", "Nothing would say which end becomes plus, so there could be no voltage.", "But there is one. So the crystal has no center of symmetry."],
    sense: "You have learned something about the places of the atoms with only a clamp and a voltmeter.",
  },
  // Why is a real metal weaker than a perfect crystal?
  bz63sn: {
    idea: "faults", level: 1,
    options: [null, { mistake: "blame-the-bonds" }, { mistake: "fault-is-damage" }],
    solution: ["To slide a perfect layer, all of its atoms must climb out of their hollows at the same moment. That takes billions of newtons on each square meter.", "In a real crystal some layers end in the middle. At the end of such a layer a few atoms sit halfway between two hollows.", "A small push moves these few on, then the next few, and so the fault runs through.", "In the end the whole layer has moved by one step, and never more than a few atoms had to climb at once."],
    sense: "A whisker without movable faults comes close to the full strength. So the bonds were as strong as we thought.",
  },
  // How many times stronger is hammered copper?
  kj928d: {
    idea: "faults", level: 2,
    typed: [
      { value: 10_000, why: "That is how much longer the lines are. The strength goes as the square root of it.", mistake: "grows-evenly", work: ["10,000 times the length, 10,000 times the strength"] },
      { value: 5_000, why: "You halved the number. The square root is the number that gives 10,000 when it is multiplied by itself.", mistake: "grows-evenly", work: ["10,000 / 2 = 5,000"] },
      { value: 1e8, why: "You squared it. To go from length to strength you take the root.", mistake: "grows-evenly", work: ["10,000 × 10,000 = 10⁸"] },
    ],
    solution: ["The total length of the lines has grown by a factor of 10,000.", "The strength goes as the square root of this length.", "√10,000 = 100, because 100 × 100 = 10,000. So the hammered copper is 100 times as strong."],
    sense: "Soft crystals of copper slip at about 1 million N/m², hammered copper holds some hundred million. That fits.",
  },
  // The stiff copper bowl
  vg0prt: {
    idea: "faults", level: 2,
    options: [{ mistake: "tired-metal" }, null, { mistake: "tired-metal" }],
    solution: ["Every blow has made new dislocations, and they have tangled. That is why the copper is stiff.", "To go on, the tangles must go away.", "In glowing copper the atoms jump about. The tangles dissolve, and new grains without tangles grow.", "After cooling it is soft again."],
    sense: "Coppersmiths have done it this way for thousands of years, blow and fire in turn.",
  },
  // Two salt crystals in water with 1% too much salt
  "45y80c": {
    idea: "growth", level: 3,
    options: [{ mistake: "from-outside" }, { mistake: "fault-is-damage" }, null],
    solution: ["The water brings atoms to both crystals. What counts is where they can stay.", "On a perfect crystal every layer is complete. A lone atom on it has one neighbor and leaves again. To start a new layer an island of many atoms would have to form by chance, and with 1% too much salt that hardly ever happens.", "At a screw dislocation the layers form one winding ramp, and its step can never be finished.", "So there is always a notch where a new atom has three neighbors. The step turns and turns, and the face grows."],
    sense: "Without faults, crystals would need water with 25% and more too much in it. Real ones grow with less than 1%.",
  },
};

export const coach: LessonCoach = { lesson: "crystals", mistakes, ideas, questions };
