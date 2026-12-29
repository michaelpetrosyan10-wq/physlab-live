/** Crystals: what holds them, how they grow, which patterns are possible, and why metals bend. */
import { fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { AVOGADRO as NA, an, capital, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "which-bond", habit: "names", name: "Looked at the wrong bond",
    thinking: "Solids are held together in several different ways, and all of them get called bonds. You picked one that really does exist somewhere, but it isn't the one that holds on or lets go here.",
    why: [
      "Lift a tangle of cooked noodles with a fork and pull. The noodles slide apart long before any single noodle tears, because what holds one noodle together isn't what holds it to the next.",
      "Candle wax is like that. It melts at 60 °C, and when it cools you have the same wax again. So nothing inside its molecules was broken. They only lost their hold on each other.",
    ],
    fix: "First ask what the pieces are: whole molecules, ions, one big network of atoms, or atoms in a sea of electrons. Then ask what holds one piece to the next.",
    always: "Name the pieces first, then what holds one piece to the next.",
  },
  {
    id: "blame-the-bonds", habit: "cause", name: "Blamed the strength of the bonds",
    thinking: "It makes sense that the glue between the atoms decides how much something can take. So when a thing bends, slides or gives way, you'd expect weak glue, and equal glue should make things equally strong. For some solids that's even true.",
    why: [
      "Think of a drawer in a solid oak table. You can slide it out with one finger, though nobody could pull the wood itself apart. Sliding past something and tearing it apart are two different jobs.",
      "Pulling an atom out of gold costs nearly 4 eV, and in salt it's also about 4 eV for each atom, so both are held equally well. But when you hammer gold flat, no atom has to leave. Each one just gets new neighbors.",
    ],
    fix: "Ask whether the atoms come apart or only change neighbors. If the new neighbor is as good as the old one, sliding can be easy even though every bond is strong.",
    always: "Ask whether the atoms come apart or only change neighbors.",
  },
  {
    id: "from-outside", habit: "cause", name: "Looked for the reason outside",
    thinking: "In daily life, shapes come from outside: someone cuts a thing, water wears it down, a mold presses it. And we judge things by how they look and what's around them, so that's where you looked for the answer.",
    why: [
      "Crush a few grains of salt under a spoon and look at the dust through a magnifying glass. Nobody cut it, and it's still made of little blocks with square corners. Crushed glass gives you curved splinters instead.",
      "Quartz from Brazil and quartz from the Alps grew in different rocks at different times, and yet the same two faces always meet at the same angle. What the stones have in common is how their atoms are stacked.",
    ],
    fix: "Ask how the atoms are stacked and what a new atom would find at this exact spot. The outside follows from that.",
    always: "Look at how the atoms are stacked first, and at the outside after that.",
  },
  {
    id: "fast-is-big", habit: "everyday", name: "Thought the fastest ends up largest",
    thinking: "Whatever grows fastest usually ends up largest, whether it's a plant or a savings account. So it's natural to expect that of the faces of a crystal too.",
    why: [
      "Draw a square and push its right side outward quickly, leaving the other sides where they are. You get a long bar. Its long sides are the ones that got left behind, and the fast side is still just the short end.",
      "Now draw a square with its four corners cut off, and push only the slanted sides outward. They get shorter and shorter until each one shrinks to a point. The fast sides are gone, and only the slow ones are left.",
    ],
    fix: "A face doesn't spread out, it moves outward. Ask how much of it its slower neighbors leave.",
    always: "Fast faces run ahead and vanish. The slow ones are what you see.",
  },
  {
    id: "not-the-difference", habit: "change", name: "Used the whole, not the difference",
    thinking: "The question says how strongly an atom is held, so you put all of that energy into the rule. For one place on its own that's right. But here we're comparing two places, and the other one holds its atom too.",
    why: [
      "Two children stand back to back on the same bench to see who's taller. The bench lifts them both, so its height drops out. An atom with three neighbors and an atom with one also share something, namely one neighbor. Only the other two can make a difference.",
      "Try it with two identical places that both hold their atom with 0.6 eV. They keep it equally long, so the answer has to be 1. The difference is 0, and e⁰ = 1, as it should be. With the whole 0.6 eV you'd get 26 billion.",
    ],
    fix: "Write down the energy at each place, subtract one from the other, and only then divide by k T.",
    always: "Comparing two places? Take the difference of the energies first.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it grows in proportion",
    thinking: "Twice as much of one thing gives twice as much of the other. Prices work like that, and so do lots of other things, so it's the first idea that comes to mind.",
    why: [
      "Fold a sheet of paper. One fold gives 2 layers, two folds give 4, and ten folds would give 1,024, because each fold multiplies. In e^(W/(k T)), every extra k T of energy multiplies the time by 2.7. Ten of them give a factor of 22,000, not 10 or 27.",
      "Roots hold things back instead. A box with 8 times the volume is only 2 times as wide, since 2 × 2 × 2 = 8. And 100 times as many faults make a metal only 10 times as strong.",
    ],
    fix: "Ask how the two are connected: by a power, by a root, or through an exponent. Then work out that and nothing else.",
    always: "Is it a power, a root or an exponent? Ask before you scale.",
  },
  {
    id: "pattern-is-not-lattice", habit: "names", name: "Mixed up pattern and lattice",
    thinking: "A repeating pattern and a lattice sound like the same thing. So it seems that a neat arrangement has to be both, or else neither.",
    why: [
      "Imagine you're tiny and standing on an atom of a honeycomb. One neighbor is straight ahead, and two are behind you, to the left and right. Walk to the one ahead and keep facing the same way. Now two are ahead of you and one is behind. So the view alone tells you which atom you're on.",
      "On a lattice you couldn't tell. The honeycomb does repeat, but what repeats is a pair of atoms. The pairs sit on a lattice, and the single atoms don't.",
    ],
    fix: "Keep two things apart: the lattice says where, and the motif says what goes there. Test the points on their own, always facing the same way.",
    always: "Same view from every point, facing the same way: that's a lattice.",
  },
  {
    id: "one-image-only", habit: "part", name: "Stopped after the first copy",
    thinking: "You took a symmetry, such as a turn, and worked out where it leads the first time. That's exactly how to begin. Then it felt finished, but the same rule applies to what you just found.",
    why: [
      "Think of a ceiling fan that looks the same after a third of a turn. The turn carries the first blade to the second. But it carries the second one on as well, so there has to be a third. With only two blades, the fan would look different after the turn.",
      "Lines, faces and points work the same way. If you're allowed to do something once, you can do it again and again, and combine it with everything else you're allowed to do. You're done when all of that gives you nothing new.",
    ],
    fix: "Repeat every allowed turn and mirror until nothing new appears. Then count.",
    always: "Keep repeating the turn until it brings nothing new.",
  },
  {
    id: "whole-atoms", habit: "part", name: "Miscounted who shares an atom",
    thinking: "The drawing shows one cube on its own, with whole balls at its corners, so it's natural to count what you see. But in the crystal there are cubes on every side, and they count the same balls.",
    why: [
      "Think of a fence with ten sections in a row and a post at both ends of every section. That sounds like 20 posts, but there are only 11, because each post between two sections belongs to both.",
      "In a crystal even more of them meet. Eight cubes meet at a corner, four below and four above. Four meet along an edge, and two at a face. So a corner atom counts as an eighth, an edge atom as a quarter and a face atom as a half. Only an atom inside belongs to its cube alone.",
    ],
    fix: "For each atom, ask how many cubes touch it. If it's eight, count an eighth of the atom, and so on.",
    always: "Corner an eighth, edge a quarter, face a half, inside a whole.",
  },
  {
    id: "rule-piece", habit: "sums", name: "Lost a piece of the rule",
    thinking: "You had the right rule, but one piece of it got lost along the way or ended up on the wrong side. A 1 or a 2 is so small that it hardly seems to matter.",
    why: [
      "Each piece stands for something. In 2 d sin θ = m λ, the 2 is there because the wave goes down to the next layer and comes back up, d sin θ each way. Leave it out, and the layers seem to be twice as far apart as they are.",
      "In 1/p + 1/p′ + 1/p″ = 1 + 2/N, the 2 is there because every axis comes out of the ball in two places. The 1 is what's left when N gets huge. Try it on a cube: ½ + ⅓ + ¼ = 13/12, and only 1 + 2/24 gives that.",
    ],
    fix: "Write down the whole rule before you put in numbers, and say what each piece of it stands for.",
    always: "Write the whole rule first, with every small number in it.",
  },
  {
    id: "lost-powers", habit: "units", name: "Lost a power of ten",
    thinking: "These numbers come with powers like 10⁻²⁹, and with nanometers, grams and millions. Nobody has a feeling for sizes like that, so a wrong power slips by without setting off any alarm.",
    why: [
      "It helps to have something to compare with. Atoms are 0.1 to 0.5 nanometers wide. If your layers are 2.8 nm apart, there'd be room for about ten atoms between them, and at 0.03 nm the atoms would be squeezed to a tenth of their size.",
      "Cube roots have a trap of their own, because they only come out neatly if the power can be divided by 3. So write 2.24 × 10⁻²⁹ as 22.4 × 10⁻³⁰ first. The cube root of 10⁻³⁰ is 10⁻¹⁰, but 10⁻²⁹ has no neat root like that.",
    ],
    fix: "Carry the power of ten and the unit through every line, and compare the result with something you know.",
    always: "Keep the power of ten in every line, and compare the result with an atom.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true, and you do need it. But it's a number from the middle of the calculation, and after all that work it can easily feel like the end.",
    why: [
      "A volume isn't a length. A little box with a volume of 0.0224 cubic nanometers is 0.28 nanometers wide. Those numbers differ by more than a factor of ten, and their units are different too.",
      "It's the same with an exponent. If an energy is 16 times k T, then 16 is only what goes in the exponent. The time grows by e¹⁶, which is nearly nine million. So the 16 was right, but it answers another question.",
    ],
    fix: "Say in words what your number is and what unit it has. Then read the last sentence of the question again.",
    always: "Say what your number is, then read the question once more.",
  },
  {
    id: "stuff-not-symmetry", habit: "cause", name: "Gave a reason without checking the symmetry",
    thinking: "You gave a reason that sounds like physics, such as which atoms are in it, how much room they have or what shape the cell is. Reasons like that are often right, so it's natural to reach for them first.",
    why: [
      "Picture a balance with two equal arms and two equal weights. You know it won't tip, whether it's made of brass or wood. Left and right are the same, so nothing can decide which side goes down. Symmetry gives you the answer without knowing what the thing is made of.",
      "The shape of the cell doesn't settle it either. Salt and zinc sulfide both have cubes for cells. Squeeze zinc sulfide and you can get a voltage. Squeeze salt and you get none, because every atom in salt has an identical partner straight across the center.",
    ],
    fix: "Do the turn, the mirror or the inversion in your mind. What has to be the same afterward, and is it?",
    always: "Try the symmetry in your mind before you look for another reason.",
  },
  {
    id: "any-turn-goes", habit: "limits", name: "Took one shape for a whole pattern",
    thinking: "Starfish, flowers and soccer balls have five equal parts, so a fifth of a turn seems as natural as a quarter. For a single thing it is, and you carried that over to a pattern that fills all of space.",
    why: [
      "Cut regular five-sided tiles out of cardboard and lay them around one point. Three of them leave a gap of 36 degrees, and a fourth won't fit in. A single tile looks the same after a fifth of a turn, but you can't cover a floor with tiles like that.",
      "The trouble comes from repeating. In a lattice, a step that's been turned has to be a step again. Turn one by a fifth to the left and another by a fifth to the right, take both, and you've moved 0.618 steps along the row. But the row only has points at whole steps.",
    ],
    fix: "Ask whether it's a single thing or a pattern that goes on forever. For a pattern, work out 2 cos θ and see if it's a whole number.",
    always: "Repeating patterns turn only by halves, thirds, quarters and sixths.",
  },
  {
    id: "fault-is-damage", habit: "everyday", name: "Thought a fault can only do harm",
    thinking: "A crack in a cup, a hole in a net, a loose stone in a wall: in daily life, things fail where they have a flaw. So a perfect one should be better in every way, and a weak one should have a gap in it somewhere.",
    why: [
      "Think of a zipper. If you pull the two closed halves apart sideways, nothing happens, but opening it tooth by tooth is easy. The spot where it's half open isn't damage. It's the only place where anything can move.",
      "In a growing crystal, the end of an unfinished row is a place like that. An atom that lands there has neighbors on three sides, so it stays. A smooth, perfect face has nothing like it to offer, and that's why it hardly grows.",
    ],
    fix: "Ask what the fault lets the atoms do that they couldn't do in a perfect crystal.",
    always: "Ask what a fault makes possible, and not only what it spoils.",
  },
  {
    id: "tired-metal", habit: "everyday", name: "Treated the metal like a tired body",
    thinking: "People need rest after hard work, and hot machines need to cool down. So when a metal has become stiff, it sounds right to go easy on it, leave it alone or cool it.",
    why: [
      "Bend a paper clip back and forth until it's stiff. Put it in the freezer or leave it in a drawer for a month, and it'll be as stiff as before. But if you hold it in a flame with pliers until it glows and let it cool slowly, it bends like new.",
      "What makes it stiff is inside: millions of dislocations that have run into each other. Rest doesn't untangle them, and cold only keeps the atoms more firmly in place. The tangles dissolve when the atoms are hot enough to move around.",
    ],
    fix: "Ask what happens to the tangles. Do you get more of them, do they stay, or do they dissolve?",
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
  center: [CENTER, 1, "one in the center of the cube"], four: [FOUR, 1, "4 inside the cube"], eight: [EIGHT, 1, "8 inside the cube"],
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
  id: "glue", name: "What holds a solid together", concept: true,
  spot: "Something melts, bends, splits, shatters or conducts, and you're asked which bond is behind it.",
  teach: [
    "For any solid, ask two questions. What are its pieces? And what holds one piece to the next?",
    "The pieces may be whole molecules, as in wax, sugar or ice. Each one is complete in itself and only clings to the others, so a little warmth is enough to loosen them, and they leave as whole molecules. Or the pieces may be ions, as in salt, plus and minus side by side like the colors of a chessboard. Those hold firmly, but only as long as each one stays next to the opposite charge.",
    "Diamond has no pieces at all. Every atom is tied to four others by shared electrons that point in fixed directions, and it goes on like that through the whole stone. In a metal, the outer electrons belong to all the atoms together. No atom cares which neighbor it has, so layers can slide, and the free electrons can carry a current.",
    "Then compare the energies with what heat has to offer, about 0.025 eV at room temperature. A bond of less than 0.1 eV survives only in the cold. Half an eV is enough to hold ice together, and bonds of 3 to 7 eV hold until the metal glows or the stone burns.",
  ],
  see: {
    demo: { plot: "saltwell" },
    guess: "This is salt. The deeper the “Total” line goes, the more firmly the ions are held. At room temperature heat has about 0.025 eV to offer. How many times as much does it take to pull out one pair of ions: 3 times, 30 times or 300 times?",
    saw: "It takes 7.96 eV, which is more than 300 times what heat has to offer. That's why salt stays solid until it glows. The “Electric only” line shows where this strength comes from: the attraction between plus and minus does nearly all of it. When the ions touch they push back, but that only takes away about a ninth.",
  },
  plan: [
    "Name the pieces: molecules, ions, one network without pieces, or atoms in a sea of electrons.",
    "Ask what really happens. Do the pieces come apart, or do layers only slide?",
    "Find the bond that has to let go for that. It's the weakest one in the way.",
    "Compare its energy with the 0.025 eV that heat has to offer at room temperature.",
  ],
  say: {
    ask: "Water boils at 100 °C. Why does steam come out of the kettle, and not hydrogen and oxygen?",
    points: ["Water is made of whole molecules", "Each molecule clings to the next with about half an eV", "Inside a molecule the atoms share electrons, and breaking that takes about ten times as much", "For boiling, only the weak hold has to let go"],
    model: "Water is made of whole molecules. They cling to each other with only about half an electron volt, and at 100 °C plenty of them get loose. Inside a molecule the atoms share electrons, and breaking those bonds takes about ten times as much, which is far more than the kettle can offer. So the molecules leave whole, and steam is still water.",
  },
  step: "Weak glue, and the glue of metals",
  before: { lesson: "atoms", what: "how atoms and molecules stick together in ice, water and steam" },
  make: fromCases({
    1: [
      (r) => {
        const [what, piece, back] = r.pick([["Butter melts in a warm pan", "fat", "Put it in the refrigerator and it's butter again"], ["Mothballs in a drawer slowly turn into vapor", "naphthalene", "On a cold window the vapor turns back into the same white crystals"], ["Dry ice, which is frozen carbon dioxide, turns into gas at −78 °C", "carbon dioxide", "Cool the gas below that and it's dry ice again"], ["An ice cube melts in a glass", "water", "Put it in the freezer and it's ice again"], ["The cocoa butter in a piece of chocolate melts on your tongue", "fat", "When it cools it gets hard again"]] as const);
        return {
          question: `${what}. What has let go?`,
          right: ["The hold of one molecule on the next", `The pieces are molecules of ${piece}. They stay whole and only lose their hold on each other.`],
          wrong: [["The shared electrons inside each molecule", `That would destroy the molecules of ${piece}. ${back}, so they were whole all along.`, "which-bond"], ["The attraction between ions, as in salt", "There are no ions here. The molecules are neutral, and each one is complete in itself.", "which-bond"]],
          solution: [`The pieces are whole molecules of ${piece}. Inside each one, atoms share electrons, and breaking that takes several eV.`, "But one molecule clings only weakly to the next.", "At this temperature heat doesn't have much to offer, so only the weak hold can let go."],
          sense: `${back}. That only works because nothing inside the molecules was broken.`,
          because: "At such a low temperature, heat has only a few hundredths of an eV for each atom. That's about a hundred times too little to break shared bonds in any number.",
        };
      },
      (r) => {
        const i = r.int(0, 3), KINDS = [
          ["shared electrons, from atom to atom through the whole piece", "It has no smaller pieces that could come loose, and only a network of shared electrons is like that."],
          ["opposite charges, plus beside minus", "It's brittle, and once its pieces can move, melted or in water, they carry a current. So the pieces themselves must be charged."],
          ["free electrons that belong to all the atoms", "A current flows and layers slide, and both of those come from electrons that belong to no single atom."],
          ["a weak hold between complete molecules", "It gets soft at a low temperature and carries no current, so the pieces must be neutral molecules."],
        ] as const, CLUES = [["A clear stone scratches steel and glass. It carries no current, and no oven can melt it", "A gray crystal scratches glass, is brittle, melts only at 1,410 °C, and has four neighbors around each atom"], ["White crystals melt at 801 °C. They split along flat faces, and when dissolved in water they carry a current", "Clear crystals melt at 773 °C and shatter under a hammer. When molten they carry a current"], ["A shiny gray piece carries a current well and can be rolled into thin foil", "A reddish wire carries a current well. You can bend it and draw it thinner without breaking it"], ["A soft white block melts at 60 °C and carries no current", "Colorless crystals have a strong smell, melt at 80 °C and carry no current"]] as const;
        const others = r.some([0, 1, 2, 3].filter((k) => k !== i), 2);
        return {
          question: `${r.pick(CLUES[i])}. What holds this solid together?`,
          right: [capital(KINDS[i][0]), KINDS[i][1]],
          wrong: others.map((k) => [capital(KINDS[k][0]), ["A network like that doesn't get soft or let its layers slide, it doesn't dissolve into ions, and it has no free electrons to carry a current.", "Then it would be hard and brittle, and it would carry a current only when molten or dissolved.", "Then it would be shiny, carry a current as a solid, and bend before it breaks.", "A hold like that is weak. The thing would soften or melt with a little warmth, and it wouldn't be hard or carry a current."][k], "which-bond"]),
          solution: ["Ask what the clues say about the pieces. Do they come loose easily, are they charged, are there free electrons?", KINDS[i][1], `So it's held together by ${KINDS[i][0]}.`],
          sense: "The melting point, the current and what a hammer does will nearly always tell you the kind of bond.",
          because: `Go through the other kinds one by one. Each of them would behave differently when you warm it, hit it or put it in a circuit. This is the only one that fits all the clues.`,
        };
      },
      (r) => {
        const [metal, other, why] = r.pick([["copper wire", "diamond", "In diamond every outer electron sits in a bond between two atoms and can't leave it"], ["silver spoon", "piece of quartz", "In quartz every outer electron sits in a bond between two atoms and can't leave it"], ["strip of aluminum foil", "crystal of salt", "In salt every electron belongs to one ion and stays there"], ["gold ring", "block of ice", "In ice every electron belongs to one molecule and stays there"]] as const);
        return {
          question: `A ${metal} carries an electric current, and a ${other} doesn't. Why?`,
          right: ["In the metal the outer electrons belong to no single atom and can flow", `${why}. In the metal they're free, and those same electrons also hold it together.`],
          wrong: [["In the metal the atoms are held more weakly, so they can wander through it", "The atoms of the metal stay in their places. If they flowed, the metal would slowly get carried away.", "blame-the-bonds"], [`In the metal the atoms share electrons in pairs, and these run from bond to bond`, "Electrons shared by two atoms stay between those two. In a metal they aren't shared in pairs, they belong to all the atoms at once.", "which-bond"]],
          solution: ["A current is moving charge, so something charged has to be free to move.", `${why}.`, "In a metal the outer electrons belong to all the atoms together, and a small push from a battery makes them drift."],
          sense: "The best everyday conductors are all metals, and all metals conduct.",
          because: "Wires carry currents for a hundred years without losing metal at one end or gaining it at the other, so it can't be the atoms that move.",
        };
      },
    ],
    2: [
      (r) => {
        const [metal, salt, use] = r.pick([["silver", "rock salt", "A silversmith hammers a sheet of silver thinner and thinner"], ["lead", "fluorite", "A roofer hammers a sheet of lead around a corner"], ["copper", "rock salt", "A press squeezes a copper disk into a coin"], ["aluminum", "magnesium oxide", "A mill rolls a block of aluminum into foil"]] as const);
        return {
          question: `${use}. The same treatment turns a crystal of ${salt} into powder. Both are made of layers of atoms, so what makes the difference?`,
          right: [`A slide can bring equal charges together in ${salt}, but not in ${metal}`, "Free electrons hold any neighbor. Plus and minus only hold the opposite kind, so a shifted layer gets pushed away and the crystal splits."],
          wrong: [[`The atoms of ${metal} are held together more weakly`, "Pulling an atom out of either one takes 2 eV or more, and that's a lot. But sliding doesn't pull atoms out, it only gives them new neighbors.", "blame-the-bonds"], [`${capital(metal)} has no layers of atoms, since it isn't a real crystal`, "It doesn't look like one, but it's made of many small crystals that grew together.", "from-outside"]],
          solution: ["In both of them, the force shifts layers of atoms past each other.", `In ${salt}, plus sits beside minus. Move one step along the row and plus faces plus, so the layers push each other away.`, `In ${metal} all the atoms are alike, and the free electrons hold them no matter who their neighbors are.`, "So the metal gets a new shape, and the other crystal splits."],
          sense: "That's why you can press a cup out of metal, while a china cup breaks.",
          because: `Even a crystal of ${salt} can bend a little if its layers slide in the one direction that never brings equal charges face to face. So it's the charges that matter.`,
        };
      },
      (r) => {
        const [low, high] = r.shuffle([["0.5 eV", "pull one molecule away from the others"], ["5 eV", "tear one hydrogen off the molecule"]]) as [string, string][], T = r.pick(["0 °C", "20 °C", "100 °C"]), smaller = low[0] === "0.5 eV" ? low : high;
        return {
          question: `In water, it takes about ${low[0]} to ${low[1]}, and about ${high[0]} to ${high[1]}. What do you expect to rise from ${T === "0 °C" ? "melting ice at 0 °C" : `water at ${T}`}?`,
          right: ["Whole water molecules, and practically no hydrogen", `It costs ten times less to ${smaller[1]}, and in an exponent that makes a gigantic difference.`],
          wrong: [["Hydrogen and oxygen, since heat breaks the bonds", "Heat breaks the weakest hold first, and that's the one between molecules. The shared bonds stay.", "which-bond"], ["About ten water molecules for each hydrogen", "Ten times the energy doesn't make it ten times as rare. The energy stands in the exponent, so it's more than 10⁵⁰ times as rare.", "grows-evenly"]],
          solution: ["Heat offers about 0.03 eV for each atom, though now and then a molecule gets much more.", "How often that happens goes as e^(−W/(k T)), where W is the energy it needs.", "For 0.5 eV it's rare, but it happens, and we call it evaporation. For 5 eV it practically never happens."],
          sense: "You can boil a kettle next to a candle flame without an explosion. With hydrogen you couldn't.",
          because: "Hold a cold plate in the vapor, and drops of plain water run down it. Nothing had to be put back together first.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE), [a, b, ka, kb] = r.pick([["melts at 80 °C and carries no current, solid or molten", "melts at 801 °C and carries a current when molten", "whole molecules", "ions"], ["melts at 801 °C and carries a current only when molten", "melts at 660 °C and carries a current even when solid", "ions", "a metal"], ["melts at 186 °C, and the melt carries no current", "doesn't melt in any oven and carries no current", "whole molecules", "a network of shared electrons"]] as const);
        return {
          question: `${who} has two unknown powders. The first one ${a}. The second one ${b}. What are they made of?`,
          right: [`The first of ${ka}, the second of ${kb}`, "The melting point tells you how strongly the pieces hold on, and the current tells you whether charges can move."],
          wrong: [[`The first of ${kb}, the second of ${ka}`, "It's the other way around. Go through the clues again, one by one.", "which-bond"], ["Both of the same, since both are powders", "Powder is only what it looks like from outside. You can grind up any solid.", "from-outside"]],
          solution: ["A low melting point means the pieces hold on weakly, which points to whole molecules.", "A high melting point means ions, a metal, or a network of shared electrons.", "A current in the solid means free electrons. A current only in the melt means ions that have become free to move. No current at all means that no charge is free."],
          sense: "All it takes is a flame and a battery, and chemists were already using both two hundred years ago.",
          because: "Try it the other way around. Naphthalene, sugar, salt, aluminum and diamond behave in just these ways, and we know what holds each of them together.",
        };
      },
      (r) => {
        const [thing, split, tear] = r.pick([["Mica", "You can peel it into thin clear leaves with a fingernail", "a leaf itself is hard to tear"], ["Graphite", "It rubs off on paper in tiny flakes", "a single sheet of its atoms is one of the strongest things known"], ["Talc", "It feels slippery, because thin plates slide off", "the plates themselves stay whole"]] as const);
        return {
          question: `${thing} is an odd mineral. ${split}, but ${tear}. What must its bonds be like?`,
          right: ["Strong along the sheets, weak from one sheet to the next", "One crystal can use two kinds of glue, and what gives way is the weak kind between the sheets."],
          wrong: [["Weak everywhere, since it comes apart so easily", `Then the sheets would fall apart too, but ${tear}.`, "blame-the-bonds"], ["Equally strong everywhere, but the rock around it pressed it into leaves", "Pressure from outside can't make smooth leaves only a few atoms thick. The layers come from how its atoms are bonded.", "from-outside"]],
          solution: [`We know two things. It comes apart easily between the sheets, but ${tear}.`, "So there must be two different kinds of glue in one crystal.", "Within a sheet, the atoms share electrons or attract each other as ions. From one sheet to the next there's only a weak hold."],
          sense: "It's what makes pencils write and talcum powder feel smooth.",
          because: "If all the bonds were equal, it would split equally well in every direction, and you'd get grains, not leaves.",
        };
      },
    ],
    3: [
      (r) => {
        const [right, up] = r.pick([[1, 0], [0, 1], [1, 1], [2, 0], [0, 2], [2, 1], [1, 2], [3, 1], [2, 2], [3, 2]]), odd = (right + up) % 2 === 1, salt = r.pick(["table salt", "magnesium oxide", "lithium fluoride"]);
        const slide = [right ? `${right} ${right === 1 ? "place" : "places"} to the right` : "", up ? `${up} ${up === 1 ? "place" : "places"} forward` : ""].filter(Boolean).join(" and "), both: [string, string] = ["Every plus has a plus below it, and the layers push each other away", "Every plus has a minus below it again, and the layers hold as before"];
        return {
          question: `A layer in a crystal of ${salt} looks like a chessboard of plus and minus charges. The layer above has the colors swapped, so every plus lies on a minus. Now the upper layer shifts ${slide}. What does each plus lie on?`,
          right: [both[odd ? 0 : 1], `Moving by one place swaps the colors. ${right + up} ${right + up === 1 ? "swap leaves them wrong" : odd ? "swaps leave them wrong" : "swaps bring them back"}.`],
          wrong: [[both[odd ? 1 : 0], `Count the places: ${right + up} in all. Each one swaps plus and minus, and an ${odd ? "odd number leaves them swapped" : "even number brings them back"}.`, right + up === 1 ? "which-bond" : "one-image-only"], ["It makes no difference, since the glue holds any neighbor equally well", "That's true in a metal, where free electrons hold everything. Here a plus is only attracted to a minus.", "which-bond"]],
          solution: ["On a chessboard, every step along a row or a column takes you to the other color.", `The shift is ${right} + ${up} = ${right + up} of these steps.`, `So the colors have swapped ${right + up} ${right + up === 1 ? "time" : "times"}, and in the end each plus lies on a ${odd ? "plus" : "minus"}.`, odd ? "Equal charges push each other away, and the crystal splits here." : "The layers hold just as they did before the shift."],
          sense: "It fits what a hammer does. Most shifts bring equal charges face to face somewhere along the way, and few ionic crystals survive that.",
          because: `Draw two small chessboards on clear paper, lay one on the other, and shift it. After ${right + up} ${right + up === 1 ? "place" : "places"} in all, ${odd ? "equal colors cover each other" : "opposite colors cover each other"}.`,
        };
      },
      (r) => {
        const [loose, tight] = r.pick([["diamond", "copper"], ["silicon", "gold"], ["germanium", "aluminum"]] as const);
        return {
          question: `In ${loose} each atom has only 4 neighbors, and most of the space is empty. In ${tight} each atom has 12 neighbors, packed like oranges. Why doesn't ${loose} pack as tightly?`,
          right: ["Its bonds point in fixed directions, four to an atom", "Shared electrons sit between two atoms, in four directions. In a tighter pile, there would be neighbors where no bond points."],
          wrong: [["Its bonds are weaker, so they can't pull the atoms together", `Each of its bonds is strong, stronger than what a single neighbor adds in ${tight}. It's the fixed directions that keep the atoms from crowding in.`, "blame-the-bonds"], ["Its atoms are too large to have 12 neighbors", "Equal balls can always be packed with 12 neighbors, however large they are. So size can't be the reason.", "stuff-not-symmetry"]],
          solution: [`In ${tight} the glue is the free electrons. They don't care about direction, so each atom gathers as many neighbors as will fit around it, and that's 12.`, `In ${loose} each bond is a pair of shared electrons between two atoms, and an atom has just four of them, in fixed directions.`, "So each atom can hold four neighbors, and the space between them stays empty."],
          sense: "The same thing happens in ice. Its bonds have directions too, so the pattern has holes in it, and ice floats.",
          because: "Silicon and germanium shrink when they melt. Once the fixed directions are lost, the atoms really do move closer together and get more neighbors.",
        };
      },
      (r) => {
        const cup = r.pick(["a glass", "a lake", "a bucket", "a pond"]);
        return {
          question: `Ice floats in ${cup}, so it takes up more room than the same amount of water. When it melts, it shrinks by about 8%. What happens to the molecules?`,
          right: ["Some bonds let go, and molecules move into the open spaces", "In ice four neighbors hold each molecule in an open, six-sided pattern. When that breaks down, they crowd closer together."],
          wrong: [["The molecules themselves get smaller", "Nothing happens inside a molecule at 0 °C. Its atoms share electrons, and changing that takes ten times as much energy.", "which-bond"], ["Air that was frozen into the ice escapes as it melts", "Perfectly clear ice without any air floats just as well. The extra room is in the pattern.", "from-outside"]],
          solution: ["In ice, hydrogen bonds hold each molecule to four neighbors, in fixed directions.", "That makes an open pattern with six-sided holes.", "Heat loosens some of these bonds, the pattern gives way, and molecules slip into the holes.", "So the same molecules now take up less room."],
          sense: "Nearly every other solid sinks in its own melt, because its atoms are packed more tightly than in the liquid.",
          because: "Press very hard on ice near 0 °C and it melts. Pressure favors whatever takes up less room, and here that's the liquid.",
        };
      },
    ],
  }),
};

const cell: Idea = {
  id: "cell", name: "Count the atoms, measure the cell",
  spot: "You have to count the atoms at the corners, edges or faces of a cube, or find a distance between atoms from a density or an X-ray angle.",
  teach: [
    "Suppose you want to know how big one brick is, but you can only look at the whole wall from far away. Weigh the wall, measure it, count the bricks, and you can work out the size of one. Crystals work the same way, and you need three small tools.",
    "The first is honest counting. We draw the cell as a cube, but its walls are only lines in our minds, and an atom on such a line belongs to every cube that touches it. Eight cubes meet at a corner, four along an edge, two at a face.",
    "The second is weighing. Divide the mass of one mole by the number of atoms in it, and you have the mass of one atom. Divide the mass of the atoms in the cube by the density, and you have the volume of the cube. Its cube root is the edge.",
    "The third is X-rays. A wave that goes down to the next layer and back up travels 2 d sin θ farther. The first strong spot comes when that's one whole wavelength, so d = λ / (2 sin θ). Scales and waves have nothing to do with each other, and yet they give the same distance. That's how we know the atoms are really there.",
  ],
  see: {
    demo: { plot: "bragg" },
    guess: "With the slider at 1, the wave is as long as the distance between the layers, and the first strong beam comes at 30°. Now take layers twice as far apart, which is 0.5 on the slider. Will the first beam come at a larger or a smaller angle, and will there be more beams or fewer?",
    saw: "It moves down to 14.5°, and there are 4 strong beams instead of 2. Layers that are far apart crowd their beams together at small angles. That's why large molecules, with cells many nanometers wide, give pictures with thousands of fine spots.",
  },
  plan: [
    "Draw the cube and mark each atom. Corners count as an eighth, edges as a quarter, faces as a half, inside as a whole.",
    "With a density, divide the mass of the atoms in the cube by it to get the volume. Then take the cube root.",
    "With X-rays, write 2 d sin θ = m λ first, then solve for what you need.",
    "Check that the result is a few tenths of a nanometer.",
  ],
  say: {
    ask: "How can anyone know how far apart two atoms are, when nobody can hold a ruler between them?",
    points: ["X-ray wavelengths are about the same as the distance between atoms", "Reflections from all the layers add up only at certain angles", "The angle and the wavelength give you the distance", "Weighing and counting atoms gives the same number"],
    model: "You send X-rays through the crystal. Every layer of atoms reflects a little, and only at certain angles do all those reflections arrive in step. From the angle and the wavelength you can work out how far apart the layers are. And you can check it: the density and the number of atoms tell you how much room each atom has, and that gives the same distance.",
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
          question: `In ${name}, the atoms of each cube sit like this: ${spots.map((s) => SPOTS[s][2]).join(", ").replace(/, ([^,]*)$/, " and $1")}. ${one ? "How many atoms belong to one cube?" : `A tiny grain is made of ${million} million of these cubes. How many million atoms are in it?`}`,
          right: { value: z * million, why: `One cube has ${spots.map((s) => `${SPOTS[s][0].length} × ${SPOTS[s][1] === 1 ? 1 : part(1 / SPOTS[s][1])}`).join(" + ")} = ${z} atoms${one ? "." : `, and ${million} × ${z} = ${num(z * million)}.`}` },
          wrong: [
            { value: balls * million, why: "You counted every atom as a whole one, but the cubes next door use the same atoms.", mistake: "whole-atoms", work: [`${spots.map((s) => SPOTS[s][0].length).join(" + ")} = ${balls}`, ...(one ? [] : [`${balls} × ${million} = ${num(balls * million)}`])] },
            { value: (z + 1) * million, why: "You shared each corner atom among 4 cubes. That works on flat graph paper, but in a crystal there are 4 more cubes above.", mistake: "whole-atoms", work: [`8 × ¼ = 2 for the corners`, `That makes ${z + 1}${one ? "" : `, times ${million} = ${num((z + 1) * million)}`}`] },
            ...(one ? [{ value: z - 1, why: "You left out the corners. Eight eighths make one more atom.", mistake: "stopped-early", work: [`${z} − 1 = ${z - 1}`] }] : [{ value: z, why: `${z} is the number for one cube, and the grain has ${million} million of them.`, mistake: "stopped-early", work: [`One cube: ${z}`] }]),
          ],
          typed: { unit: one ? "atoms" : "million atoms", hint: "A corner belongs to 8 cubes and a face to 2. An atom inside belongs to just one." },
          solution: [`At each corner 8 cubes meet, so the corners give 8 × ⅛ = 1 atom.`, ...(spots.includes("faces") ? ["Each face is shared by 2 cubes, so the faces give 6 × ½ = 3 atoms."] : []), ...(spots.length > (four ? 2 : 1) ? [`Inside, ${four ? "4 atoms belong" : "1 atom belongs"} to this cube alone.`] : []), `That makes ${z}${one ? " atoms." : `, and in the grain ${million} million × ${z} = ${num(z * million)} million.`}`],
          sense: `If you draw the cube, you draw ${balls} balls, but ${z === 2 ? "less than a quarter" : z === 4 ? "less than a third" : "less than half"} of that really belongs to it.`,
          proof: () => kept(spots.flatMap((s) => [...SPOTS[s][0]])) * million,
        };
      }
      if (kind === 1) {
        const [crystal, a, whereA, b, whereB] = r.pick(COMPOUNDS), first = r.chance(0.5), [atom, where, other, elsewhere] = first ? [a, whereA, b, whereB] : [b, whereB, a, whereA], count = (w: SpotName[]) => w.reduce((n, s) => n + SPOTS[s][0].length * SPOTS[s][1], 0), balls = where.reduce((n, s) => n + SPOTS[s][0].length, 0), z = count(where), rest = count(elsewhere), both = r.chance(0.4), answer = both ? z + rest : z;
        const say = (w: SpotName[]) => w.map((s) => SPOTS[s][2]).join(" and "), allBalls = balls + elsewhere.reduce((n, s) => n + SPOTS[s][0].length, 0);
        return {
          question: `The cube of ${crystal} has atoms of ${atom}, ${say(where)}. It also has atoms of ${other}, ${say(elsewhere)}. How many atoms ${both ? "of both kinds together" : `of ${atom}`} belong to one cube?`,
          right: { value: answer, why: `${capital(atom)}: ${where.map((s) => `${SPOTS[s][0].length} × ${SPOTS[s][1] === 1 ? 1 : part(1 / SPOTS[s][1])}`).join(" + ")} = ${z}.${both ? ` ${capital(other)}: ${rest}. That makes ${answer}.` : ""}` },
          wrong: [
            { value: both ? allBalls : balls, why: "You counted every atom as a whole one, but most of them are shared with the cubes next door.", mistake: "whole-atoms", work: [`Every atom you'd draw: ${both ? allBalls : balls}`] },
            { value: both ? z : z + rest, why: both ? `That's only the ${atom}. The question asks for both kinds.` : `That's both kinds together. The question asks only for ${atom}.`, mistake: "stopped-early", work: [both ? `${capital(atom)}: ${z}` : `${z} + ${rest} = ${z + rest}`] },
            { value: (both ? allBalls : balls) / 2, why: "You shared every atom between two cubes, but that's only right for a face.", mistake: "whole-atoms", work: [`${both ? allBalls : balls} ÷ 2 = ${num((both ? allBalls : balls) / 2)}`] },
            { value: (both ? allBalls : balls) / 8, why: "You shared every atom among eight cubes, but that's only right for a corner.", mistake: "whole-atoms", work: [`${both ? allBalls : balls} ÷ 8 = ${num((both ? allBalls : balls) / 8)}`] },
          ],
          typed: { unit: "atoms", hint: "Corners count as an eighth, edges as a quarter, faces as a half, and atoms inside as a whole." },
          solution: [`${capital(atom)}: ${where.map((s) => `${SPOTS[s][0].length} × ${SPOTS[s][1] === 1 ? 1 : part(1 / SPOTS[s][1])}`).join(" + ")} = ${z}.`, `${capital(other)}: ${elsewhere.map((s) => `${SPOTS[s][0].length} × ${SPOTS[s][1] === 1 ? 1 : part(1 / SPOTS[s][1])}`).join(" + ")} = ${rest}.`, both ? `Both together: ${z} + ${rest} = ${answer}.` : `The question asks only for ${atom}, so the answer is ${z}.`],
          sense: `So the ratio of ${atom} to ${other} is ${z} to ${rest}${gcd(z, rest) > 1 ? `, or ${z / gcd(z, rest)} to ${rest / gcd(z, rest)}` : ""}. It's the same in the whole crystal, and that gives you its chemical formula.`,
          proof: () => kept(where.flatMap((s) => [...SPOTS[s][0]])) + (both ? kept(elsewhere.flatMap((s) => [...SPOTS[s][0]])) : 0),
        };
      }
      if (kind === 2) {
        const [name, M, rho] = r.pick([...FACES, ...MIDDLE, ...DIAMONDS]), room = round((M / 1000 / rho / NA) * 1e29, 3), nm3 = room / 100, side = Math.cbrt(nm3);
        return {
          question: `From the density of ${name} you find that each atom has ${num(room)} × 10⁻²⁹ cubic meters to itself. Picture that room as a little cube. How long is its side, in nanometers?`,
          right: { value: side, why: `${num(room)} × 10⁻²⁹ is ${num(room * 10)} × 10⁻³⁰. Its cube root is ${num(side * 10)} × 10⁻¹⁰ m, which is ${num(side)} nm.` },
          wrong: [
            { value: nm3, why: `${num(nm3)} is the volume in cubic nanometers. The side is its cube root.`, mistake: "stopped-early", work: [`${num(room)} × 10⁻²⁹ m³ = ${num(nm3)} nm³`] },
            { value: side * 10, why: "The digits are right, but 10⁻¹⁰ m is only a tenth of a nanometer.", mistake: "lost-powers", work: [`${num(side * 10)} × 10⁻¹⁰ m`] },
            { value: Math.cbrt(room) / 10, why: `You took the cube root of ${num(room)}, but 10⁻²⁹ has no neat cube root to go with it. Rewrite the power so that it can be divided by 3.`, mistake: "lost-powers", work: [`The cube root of ${num(room)} is ${num(Math.cbrt(room))}`, `${num(Math.cbrt(room))} × 10⁻¹⁰ m = ${num(Math.cbrt(room) / 10)} nm`] },
            { value: Math.sqrt(nm3), why: "You took the square root, which gives the side of a square. For a cube you need the cube root.", mistake: "grows-evenly", work: [`√${num(nm3)} = ${num(Math.sqrt(nm3))}`] },
          ],
          typed: { unit: "nm", hint: "Rewrite the volume with 10⁻³⁰, because the cube root of that is 10⁻¹⁰." },
          solution: [`A cube with side s has the volume s × s × s, so the side is the cube root of the volume.`, `Rewrite the power so that it can be divided by 3: ${num(room)} × 10⁻²⁹ = ${num(room * 10)} × 10⁻³⁰.`, `The cube root of ${num(room * 10)} is ${num(side * 10)}, and that of 10⁻³⁰ is 10⁻¹⁰.`, `So s = ${num(side * 10)} × 10⁻¹⁰ m = ${num(side)} nm.`],
          sense: "Atoms are a few tenths of a nanometer wide, so that's the size you'd expect.",
          proof: () => solve((s) => s * s * s - nm3, 0, 5),
        };
      }
      const [name, a] = r.chance(0.5) ? (([n, , , e]) => [n, e] as const)(r.pick([...FACES, ...MIDDLE])) : (([n, , e]) => [n, e] as const)(r.pick(SALTS)), wave = r.pick(RAYS), angle = spot(a / 2, wave), d = wave / (2 * Math.sin(angle * rad));
      return {
        question: `X-rays with a wavelength of ${wave} nm fall on a crystal of ${name}. One set of layers gives its first strong spot when the rays make an angle of ${num(angle, 4)}° with them. How far apart are these layers?`,
        right: { value: d, why: `The extra distance down and up is 2 d sin θ, and here it's one wavelength. So d = ${wave} / (2 × ${num(Math.sin(angle * rad), 4)}) = ${num(d)} nm.` },
        wrong: [
          { value: 2 * d, why: "You left out the 2. The wave goes down to the next layer and comes back up, so it travels the extra distance twice.", mistake: "rule-piece", work: [`${wave} / ${num(Math.sin(angle * rad), 4)} = ${num(2 * d)} nm`] },
          { value: 2 * wave * Math.sin(angle * rad), why: "The sine ended up on the wrong side. A smaller angle has to mean that the layers are farther apart.", mistake: "rule-piece", work: [`2 × ${wave} × ${num(Math.sin(angle * rad), 4)} = ${num(2 * wave * Math.sin(angle * rad))} nm`] },
          { value: d * 10, why: "The digits are right, but you lost a power of ten. Between layers this far apart there'd be room for several more layers of atoms.", mistake: "lost-powers", work: [`d = ${num(d * 10)} nm`] },
        ],
        typed: { unit: "nm", hint: "Start from 2 d sin θ = m λ. For the first spot, m is 1." },
        solution: [`The wave from the next layer has traveled 2 d sin θ farther. At the first strong spot that's one wavelength, so 2 d sin θ = λ.`, `So d = λ / (2 sin θ), with sin ${num(angle, 4)}° = ${num(Math.sin(angle * rad), 4)}.`, `d = ${wave} / ${num(2 * Math.sin(angle * rad), 4)} = ${num(d)} nm.`],
        sense: "It's a fraction of a nanometer, which is right for layers of atoms.",
        proof: () => solve((x) => 2 * x * Math.sin(angle * rad) - wave, 0, 50),
      };
    }
    if (level === 2) {
      if (r.chance(0.55)) {
        const kind = r.int(0, 2), [name, M, rho] = r.pick(kind === 0 ? FACES : kind === 1 ? MIDDLE : DIAMONDS), z = [4, 2, 8][kind], where = [["corners", "faces"], ["corners", "center"], ["corners", "faces", "four"]][kind] as SpotName[], balls = [14, 9, 18][kind];
        const grams = M / NA, room = (z * grams) / 1000 / rho, edge = Math.cbrt(room) * 1e9, E = Math.cbrt(room * 1e30);
        return {
          question: `${num(M, 4)} grams of ${name} contain 6.022 × 10²³ atoms, and one cubic meter weighs ${num(rho)} kg. Its cubes have an atom at each corner${kind === 1 ? " and one in the center" : ` and one in the middle of each face${kind === 2 ? ", and 4 more inside" : ""}`}. How long is the edge of one cube, in nanometers?`,
          right: { value: edge, why: `The cube holds ${z} atoms of ${num(grams, 4)} g each. They take up ${num(room, 4)} m³, and the cube root of that is ${num(edge)} nm.` },
          wrong: [
            { value: edge * Math.cbrt(balls / z), why: `You put ${balls} whole atoms into the cube. Most of them are shared with its neighbors, so it really owns only ${z}.`, mistake: "whole-atoms", work: [`${balls} atoms weigh ${num(balls * grams, 4)} g`, `Cube root of their volume: ${num(edge * Math.cbrt(balls / z))} nm`] },
            { value: edge / Math.cbrt(z), why: `That's the cube that would hold just one atom. This one holds ${z} of them.`, mistake: "stopped-early", work: [`One atom: ${num(grams, 4)} g`, `Cube root of its volume: ${num(edge / Math.cbrt(z))} nm`] },
            { value: E, why: "That's in units of 10⁻¹⁰ m, and a nanometer is ten times as long.", mistake: "lost-powers", work: [`${num(E, 4)} × 10⁻¹⁰ m`] },
            { value: room * 1e27, why: "That's the volume of the cube in cubic nanometers. The edge is its cube root.", mistake: "stopped-early", work: [`${num(room, 4)} m³ = ${num(room * 1e27)} nm³`] },
          ],
          typed: { unit: "nm", hint: "How many atoms belong to one cube, and how much do they weigh? Divide that mass by the density to get the volume." },
          solution: [
            `First count the atoms: ${where.map((s) => `${SPOTS[s][0].length} × ${SPOTS[s][1] === 1 ? 1 : part(1 / SPOTS[s][1])}`).join(" + ")} = ${z} atoms belong to one cube.`,
            `One atom weighs ${num(M, 4)} / (6.022 × 10²³) = ${num(grams, 4)} g, so ${z} of them weigh ${num(z * grams, 4)} g, or ${num((z * grams) / 1000, 4)} kg.`,
            `Their volume is the mass divided by the density: ${num((z * grams) / 1000, 4)} / ${num(rho)} = ${num(room, 4)} m³.`,
            `The edge is the cube root of ${num(room * 1e30, 4)} × 10⁻³⁰, which is ${num(E, 4)} × 10⁻¹⁰ m = ${num(edge)} nm.`,
          ],
          sense: `So in one millimeter of ${name} there are about ${num(round(1 / edge, 2))} million cubes in a row.`,
          // Another way: how many cubes fill one cubic meter, and how many of them stand along one meter?
          proof: () => 1e9 / Math.cbrt((((rho * 1000) / M) * NA) / z),
        };
      }
      const [name, , a] = r.pick(SALTS), wave = r.pick([0.071, ...RAYS]), m = r.pick([2, 2, 3]), d = round(a / 2, 3), S = (m * wave) / (2 * d);
      if (S > 0.97) return null;
      const angle = Math.asin(S) / rad, first = Math.asin(wave / (2 * d)) / rad;
      return {
        question: `The layers in ${name} are ${num(d)} nm apart, and you use X-rays with a wavelength of ${wave} nm. At what angle to the layers does the ${m === 2 ? "second" : "third"} strong spot come?`,
        right: { value: angle, why: `The extra distance has to be ${m} wavelengths: sin θ = ${m} × ${wave} / (2 × ${num(d)}) = ${num(S, 4)}, so θ = ${num(angle)}°.` },
        wrong: [
          { value: first, why: `That's the first spot. For the ${m === 2 ? "second" : "third"} one, the extra distance is ${m} wavelengths.`, mistake: "stopped-early", work: [`sin θ = ${wave} / ${num(2 * d)} = ${num(S / m, 4)}`, `θ = ${num(first)}°`] },
          { value: m * first, why: `It's the sine that gets ${m} times as large, not the angle. So the ${m === 2 ? "second" : "third"} spot isn't at ${m} times the first angle.`, mistake: "grows-evenly", work: [`First spot at ${num(first, 4)}°`, `${m} × ${num(first, 4)} = ${num(m * first)}°`] },
          ...(2 * S < 1 ? [{ value: Math.asin(2 * S) / rad, why: "You left out the 2 for going down and up, so your sine is twice as large as it should be.", mistake: "rule-piece", work: [`sin θ = ${m} × ${wave} / ${num(d)} = ${num(2 * S, 4)}`, `θ = ${num(Math.asin(2 * S) / rad)}°`] }] : []),
          { value: S, why: `${num(S)} is the sine of the angle. You still have to find the angle itself.`, mistake: "stopped-early", work: [`${m} × ${wave} / ${num(2 * d)} = ${num(S)}`] },
        ],
        typed: { unit: "°", hint: `Use 2 d sin θ = m λ with m = ${m}. Find the sine first, then the angle.` },
        solution: [`At the ${m === 2 ? "second" : "third"} spot the wave from the next layer is ${m} whole wavelengths behind: 2 d sin θ = ${m} λ.`, `sin θ = ${m} × ${wave} / (2 × ${num(d)}) = ${num(S, 4)}.`, `The angle with that sine is ${num(angle)}°.`],
        sense: `That's more than ${m} times the first angle of ${num(first)}°, because the sine curve flattens out toward 90°.`,
        proof: () => solve((t) => 2 * d * Math.cos((90 - t) * rad) - m * wave, 0, 90),
      };
    }
    const wave = r.pick(RAYS);
    if (r.chance(0.5)) {
      const four = r.chance(0.5), [name, M, rho, a] = r.pick(four ? FACES : MIDDLE), angle = spot(a / 2, wave), d = wave / (2 * Math.sin(angle * rad)), edge = 2 * d, mass = rho * 1000 * (edge * 1e-9) ** 3, one = M / NA, z = mass / one, whole = four ? 4 : 2;
      return {
        question: `X-rays with a wavelength of ${wave} nm give a first strong spot at ${num(angle, 4)}° to the layers of ${name}. These layers are half an edge of the cubic cell apart. One cubic meter of ${name} weighs ${num(rho)} kg, and ${num(M, 4)} grams contain 6.022 × 10²³ atoms. How many atoms belong to one cell? (Round to a whole number.)`,
        right: { value: whole, why: `The edge is ${num(edge)} nm, so the cell weighs ${num(mass, 4)} g. One atom weighs ${num(one, 4)} g, so there are ${whole} of them.` },
        wrong: [
          { value: whole / 8, why: `You used ${num(d)} nm as the edge. But the layers are only half an edge apart, so the cell has 8 times that volume.`, mistake: "stopped-early", work: [`Cube of ${num(d)} nm: ${num(mass / 8, 4)} g`, `${num(mass / 8, 4)} / (${num(one, 4)}) = ${num(z / 8, 2)}`] },
          { value: whole * 8, why: "You left out the 2 in 2 d sin θ. That doubles the distance between the layers and makes the cell 8 times too large.", mistake: "rule-piece", work: [`d = ${wave} / ${num(Math.sin(angle * rad), 4)} = ${num(2 * d)} nm`, `Edge ${num(4 * d)} nm, mass ${num(mass * 8, 4)} g, which is ${num(z * 8, 2)} atoms`] },
          { value: four ? 14 : 9, why: "That's every atom you'd draw, but most of them are shared with the cells next door. Work it out from the mass instead.", mistake: "whole-atoms", work: [four ? "8 corners + 6 faces = 14" : "8 corners + 1 in the center = 9"] },
        ],
        typed: { unit: "atoms", hint: "The angle gives you the distance between the layers, and then the edge and the volume of the cell. How much does the cell weigh, and how much does one atom?" },
        solution: [
          `For the layers, d = λ / (2 sin θ) = ${wave} / (2 × ${num(Math.sin(angle * rad), 4)}) = ${num(d)} nm.`, `The edge is twice that, ${num(edge)} nm, or ${num(edge * 1e-7)} cm.`,
          `The cell has a volume of ${num((edge * 1e-7) ** 3)} cm³. At ${num(rho / 1000, 4)} g for each cubic centimeter, it weighs ${num(mass, 4)} g.`,
          `One atom weighs ${num(M, 4)} / (6.022 × 10²³) = ${num(one, 4)} g.`, `${num(mass, 4)} divided by ${num(one, 4)} is ${num(z, 3)}, so there are ${whole} atoms.`,
        ],
        sense: four ? "Four is right for a cube with atoms at the corners and in the middle of every face: 1 + 3." : "Two is right for a cube with atoms at the corners and one in the center: 1 + 1.",
        proof: () => kept([...CORNERS, ...(four ? SIDES : CENTER)]),
      };
    }
    const [name, M, a] = r.pick(SALTS), angle = spot(a / 2, wave), d = wave / (2 * Math.sin(angle * rad)), room = (d * 1e-9) ** 3, pair = M / 1000 / NA, rho = pair / (2 * room);
    return {
      question: `${capital(name)} is built like a chessboard in three dimensions, with plus and minus ions taking turns. Each ion has a little cube to itself, whose side is the distance between the layers. X-rays with a wavelength of ${wave} nm give the first strong spot at ${num(angle, 4)}°. One pair of ions weighs ${num(pair, 4)} kg. What density does that give, in kg/m³?`,
      right: { value: rho, why: `The layers are ${num(d)} nm apart. A pair takes up two little cubes, or ${num(2 * room, 4)} m³, and ${num(pair, 4)} / (${num(2 * room, 4)}) is about ${num(rho)} kg/m³.` },
      wrong: [
        { value: 2 * rho, why: "You put a whole pair into one little cube. Each ion has a cube to itself, so a pair needs two.", mistake: "whole-atoms", work: [`${num(pair, 4)} / (${num(room, 4)}) = ${num(2 * rho)}`] },
        { value: rho / 8, why: "You left out the 2 in 2 d sin θ. That doubles the distance between the layers and makes the cubes 8 times too large.", mistake: "rule-piece", work: [`d = ${wave} / ${num(Math.sin(angle * rad), 4)} = ${num(2 * d)} nm`, `Density ${num(rho / 8)}`] },
        { value: rho / 1000, why: "That's in grams per cubic centimeter. In kilograms per cubic meter the number is a thousand times as large.", mistake: "lost-powers", work: [`${num(rho / 1000)} g/cm³`] },
      ],
      typed: { unit: "kg/m³", hint: "Find the side of the little cube from the angle. How many of those cubes does one pair of ions take up?" },
      solution: [`d = λ / (2 sin θ) = ${wave} / (2 × ${num(Math.sin(angle * rad), 4)}) = ${num(d, 4)} nm.`, `Each ion has a cube with that side, which is ${num(room, 4)} m³.`, `A pair takes up two of them: ${num(2 * room, 4)} m³.`, `Density is mass divided by volume: ${num(pair, 4)} / (${num(2 * room, 4)}) = ${num(rho)} kg/m³.`],
      sense: `That's ${num(rho / 1000, 2)} times the density of water, and you get the same if you weigh a piece. X-rays and scales agree.`,
      proof: () => { const perMeter = (2 * Math.sin(angle * rad)) / (wave * 1e-9); return ((perMeter * perMeter * perMeter) / 2) * pair; },
    };
  },
};

const growth: Idea = {
  id: "growth", name: "Where a new atom finds a hold", concept: true,
  spot: "You're asked how a crystal got its faces, which faces are left in the end, or why one crystal grows and another doesn't.",
  teach: [
    "Watch dry leaves on a windy day. Out on the open pavement no leaf stays where it lands, but in a corner between two walls they pile up. The wind is the same, but the corner holds a leaf from several sides. For atoms, the wind is heat. On a smooth face an atom only has a neighbor below, and it's soon gone. At the end of an unfinished row it has neighbors on three sides, and it stays.",
    "So a crystal doesn't grow like a snowball that picks up whatever it hits. It grows at the ends of its rows. Row by row a layer fills up, and once it's full, the good places are gone. That's why finished faces are so smooth, and why the outside shows you the layers inside.",
    "Rough faces, the ones that cut through the layers at a slant, are full of these corners, so they move outward quickly. Smooth faces hardly move. But the fast faces cut themselves off: the farther one runs ahead, the smaller it gets between its slow neighbors, until it's only an edge.",
    "To keep growing, a smooth face needs a corner that never gets filled. A screw dislocation provides one. It's a ramp that winds up around a point, and its step just keeps going around.",
  ],
  plan: [
    "Forget the outside. What does an atom find at each place, and how many neighbors would hold it?",
    "Rough places and unfinished rows hold it well, so they grow fast. Smooth, full layers hardly grow.",
    "For the final shape, follow the slow faces. The fast ones cut themselves off.",
    "When a layer is full, ask where the next corner will come from.",
  ],
  say: {
    ask: "A friend breaks a corner off a crystal and hangs it back in strong salt water. Why does the corner grow back first?",
    points: ["The broken place is rough and full of corners", "An atom has several neighbors there, so it stays", "On the smooth faces it has only one and leaves again", "Once the broken place is smooth too, the fast growth is over"],
    model: "The break is rough. It's full of steps and corners where a new atom has neighbors on several sides, so many of the atoms that land there stay. On the smooth faces an atom has only the one below it, and it soon gets knocked off again. So the broken place fills up first, and once it's smooth it grows as slowly as the rest.",
  },
  step: "The notch",
  make: (r, level): Made | null => (level === 3 && r.chance(0.3) ? spiral(r) : growthCases(r, level)),
};

/** A numerical one among the situations: how fast the ramp of a screw fault carries a face outward. */
function spiral(r: Random): Made {
  const [name, layer] = r.pick([["salt", 0.28], ["silicon carbide", 0.25], ["alum", 0.61], ["sugar", 0.77]] as const), turns = r.pick([2, 3, 5, 8, 10, 20]), hours = r.pick([10, 12, 24, 48]), seconds = hours * 3600, thick = (layer * turns * seconds) / 1e6;
  return {
    question: `A screw dislocation comes out of a growing face of ${name}. Its step goes around ${turns} times every second, and each time the face rises by one layer of ${layer} nanometers. By how many millimeters does the face grow in ${hours} hours?`,
    right: { value: thick, why: `In ${hours} hours the step goes around ${num(turns * seconds)} times, and ${num(turns * seconds)} × ${layer} nm is ${num(thick)} mm.` },
    wrong: [
      { value: thick / 60, why: "You turned the hours into minutes, but the step's rate is per second. An hour has 3,600 seconds.", mistake: "lost-powers", work: [`${hours} × 60 = ${num(hours * 60)}`, `${num(hours * 60)} × ${turns} × ${layer} nm = ${num(thick / 60)} mm`] },
      { value: thick * 1000, why: "That's in micrometers. A millimeter is 1,000 of them, or a million nanometers.", mistake: "lost-powers", work: [`${num(turns * seconds * layer)} nm = ${num(thick * 1000)} micrometers`] },
      { value: thick / turns, why: `That would be right if the step went around once a second, but it goes around ${turns} times.`, mistake: "stopped-early", work: [`${num(seconds)} × ${layer} nm = ${num(thick / turns)} mm`] },
    ],
    typed: { unit: "mm", hint: "How many times does the step go around in all? Each time adds one layer, and a millimeter is a million nanometers." },
    solution: [`First the time: ${hours} hours are ${hours} × 3,600 = ${num(seconds)} seconds.`, `In that time the step goes around ${num(seconds)} × ${turns} = ${num(turns * seconds)} times, and each time adds one layer.`, `${num(turns * seconds)} × ${layer} nm = ${num(turns * seconds * layer)} nm.`, `A millimeter is 1,000,000 nm, so that's ${num(thick)} mm.`],
    sense: "One thin layer at a time sounds hopeless, and still, after a few weeks you have a crystal you can hold in your hand.",
    proof: () => { let height = 0; for (let h = 0; h < hours; h++) for (let m = 0; m < 60; m++) height += 60 * turns * layer * 1e-9; return height * 1000; },
  };
}

const growthCases = fromCases({
  1: [
    (r) => {
      const [stone, shape, place] = r.pick([["Pyrite", "shiny cubes with sharp edges", "in soft clay"], ["Quartz", "six-sided columns with a pointed end", "in hollows of the rock"], ["Garnet", "balls with twelve flat faces", "in a flaky gray rock"], ["Fluorite", "clear cubes", "in old mines"], ["Alum", "eight-sided double pyramids", "in a jar on the windowsill"]] as const);
      return {
        question: `You can find ${stone.toLowerCase()} as ${shape}, ${place}. Nobody has cut or polished it. Where do the flat faces come from?`,
        right: ["From layers of atoms that filled up one after the other", "A layer grows at its edge until it's full, and the face you see is a full layer."],
        wrong: [["The stuff around it pressed it flat", "Pressure from outside makes dents and cracks. It can't make the same angles everywhere on Earth.", "from-outside"], ["It was once a round lump, and its sides wore off", "Wear makes things rounder, as you can see on any beach. The edges go first.", "from-outside"]],
        solution: ["Inside, the atoms lie in regular layers.", "New atoms stay where they have several neighbors, so one layer fills up before the next one begins.", "A finished layer is flat, and that's the face."],
        sense: "Break it, and in many crystals you'll see new flat faces inside.",
        because: `Every piece of ${stone.toLowerCase()} has the same angles between its faces, wherever it grew. Only something that all the pieces share can cause that, and what they share is their pattern of atoms.`,
      };
    },
    (r) => {
      const [crystal, pieces] = r.pick([["rock salt", "little blocks with square corners"], ["calcite", "slanted blocks, all leaning at the same angle"], ["lead sulfide", "small shiny cubes"], ["mica", "thin flat leaves"]] as const), k = r.pick(["a paperweight", "a bottle", "a window pane"]);
      return {
        question: `Hit a lump of ${crystal}, and you get ${pieces}. Hit ${k} made of glass, and you get curved splinters of every shape. Why?`,
        right: [`${capital(crystal)} splits along its layers, and glass has no layers`, "The atoms in glass got stuck in a jumble as it cooled, so no direction in it is easier to split than another."],
        wrong: [[`The bonds in ${crystal} are weaker than in glass`, "Weaker bonds would make it break sooner, but they wouldn't make the pieces flat and alike.", "blame-the-bonds"], [`${capital(crystal)} was formed in flat pieces, and they were only glued together`, "It grew as one crystal. The pieces show you the layers that run all the way through it.", "from-outside"]],
        solution: [`In ${crystal} the atoms lie in regular layers, and between some of them the hold is weakest.`, "A crack runs along one of those layers, so every piece has flat sides at the same angles.", "In glass the atoms are in a jumble. A crack finds no layer to follow, so it curves."],
        sense: "Diamond cutters rely on this. One tap along the layers splits the hardest stone there is.",
        because: "Break the pieces again and again, and you keep getting the same angles, down to the finest dust. So the directions where it splits are built in everywhere.",
      };
    },
    (r) => {
      const what = r.pick(["An atom of gold lands on a gold crystal", "A pair of ions lands on a crystal of salt", "A water molecule from the air lands on a snowflake", "A silicon atom lands on a silicon wafer"]);
      return {
        question: `${what}. The top layer isn't finished, and one of its rows stops partway. Where will the newcomer stay longest?`,
        right: ["At the end of the unfinished row", "There it has neighbors below, behind and beside it, and it has to break free from all of them to leave."],
        wrong: [["In the middle of the smooth part, where nothing disturbs it", "There it only touches what lies below. The place looks best to us, but it has the weakest hold.", "fault-is-damage"], ["Everywhere equally long, since it's the same stuff everywhere", "The stuff is the same, but the number of neighbors isn't, and the neighbors do the holding.", "from-outside"]],
        solution: ["What holds it are its neighbors.", "On the smooth part there's one, below it. At the edge of a layer there are two. At the end of a row there are three.", "Heat shakes it equally hard everywhere, so it stays longest where it has the most neighbors."],
        sense: "The time grows exponentially with the energy, so three neighbors hold it thousands of times as long, not just three times.",
        because: "Build it with sugar cubes and count the sides that touch another cube. It's one on the smooth part, two at the edge of a layer, and three at the end of a row.",
      };
    },
    (r) => {
      const [name, angle] = r.pick([["quartz", 120], ["ice", 120], ["salt", 90], ["beryl", 120], ["pyrite", 90]] as const), k = r.pick([5, 10, 20, 50]);
      return {
        question: `In a small crystal of ${name}, two side faces meet at ${angle}°. A second crystal of ${name} is ${k} times as large. At what angle do the same faces meet there?`,
        right: [`${angle}°`, "The angle comes from the pattern of the atoms. More layers make the crystal larger, but they don't change the angle."],
        wrong: [[`More than ${angle}°, since everything is larger`, "Lengths grow, but angles don't. A large sheet of paper has the same corners as a small one.", "grows-evenly"], ["At any angle, depending on the place where it grew", "The size of the faces does depend on where it grew. The angles are the same all over the world.", "from-outside"]],
        solution: ["The faces lie along layers of atoms.", "The pattern fixes the angle between those layers, and it's the same pattern in both crystals.", `So the angle is ${angle}° again.`],
        sense: "People noticed this in 1669, long before anyone could see atoms.",
        because: "Fit the small crystal into the corner of the large one. The rows of atoms run on from one into the other, so both faces line up exactly.",
      };
    },
  ],
  2: [
    (r) => {
      const slow = r.pick([0.1, 0.2, 0.3]), k = r.pick([4, 5, 8, 10]), fast = round(slow * k, 2), days = r.pick([10, 14, 20]);
      return {
        question: `A young crystal has two kinds of faces. The A faces move outward by ${slow} mm a day, and the B faces by ${num(fast)} mm a day. Which ones cover it after ${days} days?`,
        right: ["Almost only the A faces", "The B faces run ahead and get smaller between their slow neighbors, until they end in edges or points."],
        wrong: [["Almost only the B faces, since they grow fastest", "They do move outward fastest. But a face that runs ahead gets cut off by its neighbors, like the end of a pencil as you sharpen it.", "fast-is-big"], ["Both kinds equally, since all of them grow", "That could only happen if they moved outward at the same speed.", "from-outside"]],
        solution: ["A face doesn't spread sideways. It moves outward, and its neighbors cut it off.", `In ${days} days the B faces have moved ${num(fast * days)} mm and the A faces only ${num(slow * days)} mm.`, "So the A faces stay close to the middle and stretch out wide, while the B faces end in edges and points."],
        sense: "The slow faces are the smooth, tightly packed layers, and those are the ones you see on real crystals.",
        because: "Draw a small eight-sided figure on graph paper. Move every second side out by one square and the others by five, and see what the lines enclose. Only four sides are left.",
      };
    },
    (r) => {
      const [salt, a, b] = r.pick([["salt", "on a hot stove, where the water is gone in ten minutes", "under a loose lid, where it takes two weeks"], ["alum", "in the wind from a fan, where it dries in an hour", "in a cool cupboard, where it takes a month"], ["sugar", "on a radiator, where it dries overnight", "in a jar with a cloth on top, where it takes three weeks"]] as const);
      return {
        question: `Two dishes hold the same strong solution of ${salt}. One stands ${a}. The other stands ${b}. Where do you find the large, well-formed crystals?`,
        right: ["In the slow one", "Only a few crystals start there, and every atom has time to leave a bad place and find the end of a row."],
        wrong: [["In the fast one, because crystals grow faster there", "They do grow faster, but thousands of them start at once and compete for the same atoms. You get a crust of tiny grains.", "fast-is-big"], [`In both alike, since the same amount of ${salt} is in them`, "The same amount can make a few large crystals or thousands of small ones. It depends on how fast it happens.", "from-outside"]],
        solution: ["If the water disappears quickly, there's always far too much dissolved in what's left, so new crystals start everywhere.", "Atoms get buried before they've found a good place, and the crystals end up small and full of mistakes.", "If it goes slowly, atoms land and leave many times. They only stay where they fit, on the few crystals that are there."],
        sense: "The largest crystals in nature, some as long as a bus, grew in quiet warm water over hundreds of thousands of years.",
        because: "Rocks tell the same story. Lava that cooled within days is a mass of fine grains, while granite that cooled deep down over a very long time has crystals as large as a thumbnail.",
      };
    },
    (r) => {
      const [name, over] = r.pick([["salt", "1%"], ["alum", "half a percent"], ["sugar", "2%"]] as const);
      return {
        question: `A perfect crystal of ${name} hangs in water that holds ${over} more ${name} than it can normally keep dissolved. On one face, a layer has just been completed. What happens next on this face?`,
        right: ["Hardly anything, for a long time", "The corners are all gone. The first few atoms of a new layer have hardly any neighbors, so they leave before others can join them."],
        wrong: [["The next layer begins at once, since atoms arrive all the time", "They do arrive all the time. But on a full layer there's no place that keeps them.", "from-outside"], ["Atoms stick to it better than ever, since it's perfect now", "Perfect means smooth, and on a smooth face a newcomer has only one neighbor. A flaw would hold it better.", "fault-is-damage"]],
        solution: ["The last layer grew at its edge, where a new atom had neighbors on several sides.", "Now that edge has reached the end of the face and disappeared.", "A newcomer on the full layer only touches what lies below, so it leaves again.", `To start a new layer, a whole island of atoms has to come together by chance, and with so little extra ${name} in the water that's very rare.`],
        sense: "Without dislocations to provide a step that never ends, crystals would only grow in water with 25% extra or more.",
        because: "Drop some crumbs of the same crystal on the face, and it grows at once. So there were always enough atoms. What was missing was a place to begin.",
      };
    },
    (r) => {
      const [name, how] = r.pick([["alum", "falls on the floor and loses a corner"], ["salt", "gets a deep scratch from a needle"], ["sugar", "is chipped at one edge"], ["copper sulfate", "is broken in two"]] as const);
      return {
        question: `A large crystal of ${name} ${how}. You hang it back in the strong solution. Where does it grow first?`,
        right: ["At the damaged place", "It's rough there, full of steps and corners where a new atom has neighbors on several sides."],
        wrong: [["At the smooth faces, and the damaged place stays as it is", "On a smooth face a new atom has only one neighbor. The rough place holds it far better.", "fault-is-damage"], ["Everywhere equally, so the damage stays and only gets larger", "The solution is the same everywhere, but the surface isn't. Only some places can hold on to an atom.", "from-outside"]],
        solution: ["Atoms from the solution arrive equally often everywhere.", "What counts is how many of them stay. At a rough place they find neighbors below, behind and beside them.", "So the damage fills up first. Once it's smooth, the fast growth there is over."],
        sense: "People who grow crystals use this to repair broken ones.",
        because: "In plain water the same crystal dissolves fastest at its sharp corners and edges, where atoms have the fewest neighbors. So the place matters both for growing and for dissolving.",
      };
    },
  ],
  3: [
    (r) => {
      const [name, tool] = r.pick([["silicon carbide", "a good light microscope"], ["paraffin wax", "an electron microscope"], ["gold", "a needle that feels single atoms"], ["cadmium iodide", "a good light microscope"]] as const);
      return {
        question: `On a face of a ${name} crystal, ${tool} shows a very low step. It winds in a spiral around one point, like a snail shell. What does it tell you?`,
        right: ["A screw dislocation comes out here, and the face grew as its step wound around", "The step can never reach an edge and disappear. Atoms fill in along it, and all it can do is wind around."],
        wrong: [["The face got scratched in a spiral while someone was cleaning it", "A scratch is a groove with rough sides. This step is only one or a few atoms high, and its turns are evenly spaced.", "from-outside"], ["The crystal has a weak spot here, and it was about to fall apart", "The dislocation doesn't stop the crystal from growing, it's what lets it grow. The atoms around the point are held almost as well as anywhere else.", "fault-is-damage"]],
        solution: ["On a perfect face, a step moves outward until it reaches the edge, and then it's gone.", "Where a screw dislocation comes out, one end of the step is pinned at a point, and the rest runs around it.", "Going around takes less time near the point than farther out, so the step winds up into a spiral."],
        sense: "These spirals were predicted in 1949, and soon afterward people found them on many crystals.",
        because: "Count the steps as you go from the outside to the middle. Each one takes you a layer higher, so the face is a hill with a ramp, just like a stack of paper that's been cut and shifted.",
      };
    },
    (r) => {
      const [stuff, slowed, plain, now] = r.pick([["a little urea", "the faces that cut off the corners", "cubes", "The corners get cut off more and more, until eight slanted faces are left"], ["a dye", "the four vertical sides", "cubes", "Upright columns, long and thin"], ["a trace of glue", "the floor and the top", "cubes", "Flat square plates"]] as const);
      return {
        question: `In clean water a certain salt grows as ${plain}. Now you add ${stuff}. It sticks only to ${slowed} and nearly stops the growth there. What do the crystals look like now?`,
        right: [now, "The faces that hardly move are the ones left in the end. All the others run ahead and shrink."],
        wrong: [["Cubes as before, since the salt is the same", "The pattern inside is the same, and so are the angles. But which faces end up large depends on how fast each one grows.", "stuff-not-symmetry"], [`${capital(slowed)} become tiny, since they hardly grow`, "It's the other way around. A face that hardly moves doesn't get cut off by its neighbors, so it ends up large.", "fast-is-big"]],
        solution: [`The stuff blocks the places where new atoms would stay, but only on ${slowed}.`, "So these faces now move outward very slowly, while the others move as before.", "Slow faces win, because the others run ahead and cut themselves off.", `This is what you get: ${now.charAt(0).toLowerCase()}${now.slice(1)}.`],
        sense: "Living things use the same trick. Shells and bones are built of crystals, and proteins that stick to certain faces control their shape.",
        because: "Take it to the extreme. If certain faces don't move at all while the rest grows, they stay as close to the middle as they were, and all the new material goes on beside them. So they get wider and wider.",
      };
    },
    (r) => {
      const [name, shape] = r.pick([["salt", "a cube"], ["alum", "an eight-sided double pyramid"], ["quartz", "a six-sided column with points"]] as const);
      return {
        question: `Someone grinds a crystal of ${name} into a perfect ball and hangs it in a strong solution of ${name}. What will it look like once it has more than doubled in size?`,
        right: [`${capital(shape)}`, "Flat spots appear where the smooth layers touch the ball. They move slowly, and in the end they're all that's left."],
        wrong: [["A larger ball, since the solution is the same on all sides", "The solution is the same, but the ball isn't. At each place its surface cuts the layers at a different slant and holds new atoms differently.", "from-outside"], ["A ball with long spikes in the directions that grow fastest", "The fastest directions do run ahead, but the slow faces beside them cut them off, so they end in corners.", "fast-is-big"]],
        solution: ["The ball lost its faces, but the layers inside are still there.", "Where a layer just touches the ball, the surface is smooth and hardly grows. Everywhere else it's a staircase of steps, and it grows fast.", "So the round parts run ahead and fill up, and flat faces spread from the smooth spots.", `In the end only the slow faces are left: ${shape}.`],
        sense: "This has been done many times, and crystal growers love the experiment.",
        because: "The shape can only depend on how fast each direction grows. That's set by the layers inside, and grinding didn't touch those.",
      };
    },
  ],
});

const PLACES = [["alone on a smooth face", 1], ["beside a finished edge", 2], ["in a notch", 3], ["in the outermost row of a layer", 4], ["in the middle of a full layer", 5]] as const;
const staying: Idea = {
  id: "staying", name: "How long an atom stays",
  spot: "You're given energies in electron volts and k T, and you're asked how many times longer an atom stays, or what warming does to it.",
  teach: [
    "Try to roll sixes. One six takes about 6 throws. To get two at once you need about 36 throws, and for three at once 216. Every extra six multiplies the wait by 6.",
    "An atom that wants to leave is playing the same game. Heat throws the dice for it, more than a million million times a second. For each extra portion of energy of size k T that it needs, a lucky throw gets rarer by a factor of 2.718, the number e. So the time goes as e^(W/(k T)), where W/(k T) counts the portions.",
    "Now compare two places. Say one holds the atom with 24 portions and the other with 8. The first 8 are the same for both, so only the other 16 make a difference, and the time is e¹⁶ times as long. That's how having three neighbors instead of one can mean nearly nine million times.",
    "Warming makes each portion larger, so the same bond is worth fewer of them. A few degrees can cut the time in half.",
  ],
  see: {
    demo: { plot: "reactionhill" },
    guess: "Here molecules climb over a hill, and a helper lowers the hill. It's the same law, except that now we count the energy that's saved. The readout says that 0.1 eV less makes it 48 times faster. What will 0.2 eV less do? Will it be 96 times, or more?",
    saw: "It gets about 2,300 times faster, which is 48 × 48. Every extra tenth of an electron volt multiplies again. So equal steps in energy give you equal factors, not equal amounts.",
  },
  plan: [
    "Work out the energy that holds the atom at each place: the number of neighbors times the energy of each.",
    "Take the difference between the two places.",
    "Divide by k T. That number of portions is your exponent.",
    "Work out e to this power. If the temperatures differ, do it for each one separately.",
  ],
  say: {
    ask: "Three neighbors instead of one hold an atom three times as strongly. So why does it stay millions of times longer, and not three times?",
    points: ["To leave, it has to get all of the energy in one lucky kick", "Each extra portion of k T makes a kick like that 2.7 times rarer", "The factors multiply, they don't add", "Two more neighbors mean 16 more portions, so e¹⁶"],
    model: "The atom doesn't get loose bit by bit. It needs one kick that's strong enough. Every extra portion of energy of size k T makes a kick like that 2.7 times rarer. Two more neighbors are worth 16 portions, and 2.7 multiplied by itself 16 times gives you millions. So that's how many times longer the atom stays.",
  },
  step: "How long does an atom stay?",
  before: { lesson: "statistical-mechanics", what: "Boltzmann's law: why things that need more energy than k T get rare so quickly" },
  make: (r, level): Made | null => {
    // Powers of e are touchy: a power of 10 or more needs four digits, or the sum does not come out as written.
    const power = (x: number) => num(x, x >= 10 ? 4 : 3), e = (x: number) => (Number.isInteger(x) ? `e${raised(x)}` : `e^${power(x)}`);
    if (level === 1) {
      const kT = r.pick([0.02, 0.025, 0.03, 0.04, 0.05]), low = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 1]), more = r.pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25]), x = round(more / kT, 6), high = round(low + more, 6), factor = Math.exp(x);
      if (x < 1.5 || x > 9 || high / kT > 45) return null;
      const cool = kT <= 0.03, [thing, one, two] = r.pick([["A silver atom on a silver crystal", "on a smooth face", "beside a step"], ["A gold atom on glass", "on a clean spot", "at a scratch"], ["A copper atom on copper", "on a smooth face", "at an edge"], ["A molecule of perfume on paper", "on a dry spot", "at a greasy spot"], ["A water molecule on dust", "on a bare grain", "on a grain with a trace of salt"]].slice(0, cool ? 5 : 3));
      return {
        question: `${thing} is held by ${num(low)} eV ${one} and by ${num(high)} eV ${two}. With k T = ${kT} eV, how many times longer does it stay ${two}?`,
        right: { value: factor, why: `Only the difference counts. That's ${num(more)} / ${kT} = ${power(x)} portions, and ${e(x)} = ${num(factor)}.` },
        wrong: [
          { value: Math.exp(high / kT), why: `You used all of the ${num(high)} eV. But the other place holds it with ${num(low)} eV too, so only the difference counts.`, mistake: "not-the-difference", work: [`${num(high)} / ${kT} = ${power(high / kT)}`, `${e(round(high / kT, 6))} = ${num(Math.exp(high / kT))}`] },
          { value: x, why: `${power(x)} is the number of portions of k T, so it's only the exponent.`, mistake: "stopped-early", work: [`${num(more)} / ${kT} = ${power(x)}`] },
          { value: high / low, why: "You compared the energies. But the energy is in the exponent, so the time doesn't grow in proportion to it.", mistake: "grows-evenly", work: [`${num(high)} / ${num(low)} = ${num(high / low)}`] },
        ],
        typed: { unit: "times", hint: "How much more energy holds it at the second place, and how many times does k T go into that?" },
        solution: [`At the second place it's held by ${num(high)} − ${num(low)} = ${num(more)} eV more.`, `In portions of k T, that's ${num(more)} / ${kT} = ${power(x)}.`, `Each portion makes the time 2.718 times as long, so together they make it ${e(x)} = ${num(factor)} times as long.`],
        sense: `It takes just ${num((100 * more) / low, 2)}% more energy to get ${num(factor, 2)} times the time. That's what an exponent does.`,
        proof: () => compound(high / kT) / compound(low / kT),
      };
    }
    if (level === 2) {
      const [here, there] = r.some([1, 2, 3, 4, 5], 2).toSorted((a, b) => b - a), w = r.pick([0.08, 0.1, 0.12, 0.15, 0.18, 0.2, 0.25, 0.3]), kT = r.pick([0.025, 0.03, 0.04, 0.05]), gap = here - there, x = round((gap * w) / kT, 6), factor = Math.exp(x), at = (n: number) => PLACES[n - 1][0];
      if (x < 2.5 || x > 13) return null;
      return {
        question: `In a crystal each neighbor holds an atom with ${w} eV, and k T is ${kT} eV. An atom ${at(here)} has ${here} neighbors, and an atom ${at(there)} has ${there}. How many times longer does the first one stay?`,
        right: { value: factor, why: `${here} − ${there} = ${gap} more ${gap === 1 ? "neighbor is" : "neighbors are"} worth ${num(gap * w)} eV, which is ${power(x)} portions of k T. And that gives ${e(x)} = ${num(factor)}.` },
        wrong: [
          { value: Math.exp((here * w) / kT), why: `You counted ${here === 2 ? "both" : `all ${here}`} neighbors. But the other atom has ${there} of its own, and only the difference counts.`, mistake: "not-the-difference", work: [`${here} × ${w} / ${kT} = ${power((here * w) / kT)}`, `${e(round((here * w) / kT, 6))} = ${num(Math.exp((here * w) / kT))}`] },
          ...(gap > 1 ? [{ value: Math.exp(w / kT), why: `That's the factor for one extra neighbor. The first atom has ${gap} more.`, mistake: "stopped-early", work: [`${w} / ${kT} = ${num(w / kT)}`, `${e(round(w / kT, 6))} = ${num(Math.exp(w / kT))}`] }] : []),
          { value: here / there, why: "That's the ratio of the energies. The energy is in the exponent, so the time grows far faster than that.", mistake: "grows-evenly", work: [`${here} / ${there} = ${num(here / there)}`] },
          { value: x, why: `${power(x)} is only the exponent. Now work out ${e(x)}.`, mistake: "stopped-early", work: [`${num(gap * w)} / ${kT} = ${power(x)}`] },
        ],
        typed: { unit: "times", hint: "How many more neighbors does the first atom have? Take their energy and divide it by k T." },
        solution: [`The first atom is held by ${here} × ${w} = ${num(here * w)} eV, and the other by ${there} × ${w} = ${num(there * w)} eV.`, `The difference is ${num(gap * w)} eV.`, `Divide that by k T: ${num(gap * w)} / ${kT} = ${power(x)}.`, `So the first one stays ${e(x)} = ${num(factor)} times as long.`],
        sense: factor > 500 ? "While one atom sits in the better place, a great many others come and go at the worse one. That's how crystals grow so neatly." : "That's a modest factor. When it's warm or the bonds are weak, crystals don't sort their atoms very well.",
        proof: () => compound((here * w) / kT) / compound((there * w) / kT),
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const kT = r.pick([0.025, 0.03, 0.04]), more = r.pick([1, 2, 2, 3]), w = r.pick([0.08, 0.1, 0.12, 0.15, 0.2, 0.25]), R = round(Math.exp((more * w) / kT), 2);
      if (R < 40 || R > 3e6) return null;
      const all = kT * Math.log(R), answer = all / more;
      return {
        question: `With a microscope that shows single atoms, you see that ${more} more ${more === 1 ? "neighbor makes" : "neighbors make"} an atom stay ${num(R)} times as long. Here k T is ${kT} eV. How strongly does each neighbor hold it, in eV?`,
        right: { value: answer, why: `${num(R)} is e to the power ${num(Math.log(R))}. So ${more === 1 ? "the neighbor is" : `the ${more} neighbors are`} worth ${num(Math.log(R))} × ${kT} = ${num(all)} eV${more === 1 ? "." : `, or ${num(answer)} eV each.`}` },
        wrong: [
          ...(more > 1 ? [{ value: all, why: `That's the energy of ${more === 2 ? "both" : "all three"} extra neighbors together. The question asks for one.`, mistake: "stopped-early", work: [`${num(Math.log(R))} × ${kT} = ${num(all)} eV`] }] : []),
          { value: (R * kT) / more, why: "You let the time grow in proportion to the energy. But the energy is in an exponent, so you have to ask which power of e gives this number.", mistake: "grows-evenly", work: [`${num(R)} × ${kT}${more === 1 ? "" : ` / ${more}`} = ${num((R * kT) / more)} eV`] },
          { value: Math.log(R) / more, why: "That's counted in portions of k T. Multiply by k T to get electron volts.", mistake: "stopped-early", work: [`The power is ${num(Math.log(R))}${more === 1 ? "" : `, and for one neighbor ${num(Math.log(R) / more)}`}`] },
          { value: (kT * Math.log10(R)) / more, why: "You found which power of 10 gives this number. But the rule has e in it, so you need the natural logarithm.", mistake: "rule-piece", work: [`${num(R)} is 10 to the power ${num(Math.log10(R))}`, `${num(Math.log10(R))} × ${kT}${more === 1 ? "" : ` / ${more}`} = ${num((kT * Math.log10(R)) / more)} eV`] },
        ],
        typed: { unit: "eV", hint: "Work backward. Which power of e gives this number? (On a calculator, that's ln.) It equals the energy divided by k T." },
        solution: [`The rule says ${num(R)} = e^(W/(k T)), where W is the energy of the ${WAYS[more]} extra ${more === 1 ? "neighbor" : "neighbors"}.`, `Which power of e gives ${num(R)}? The natural logarithm tells you: ${num(Math.log(R))}.`, `So W = ${num(Math.log(R))} × ${kT} = ${num(all)} eV.`, ...(more === 1 ? [`That's for one extra neighbor, so each neighbor holds with ${num(answer)} eV.`] : [`That's for ${more} neighbors, so one of them holds with ${num(all)} / ${more} = ${num(answer)} eV.`])],
        sense: "Holding a crystal together takes from a few tenths of an eV to a few eV for each atom, so this is a sensible share for one neighbor.",
        proof: () => (powerOf(R) * kT) / more,
      };
    }
    if (kind === 1) {
      const cold = r.pick([0.02, 0.025]), warm = r.pick([0.03, 0.035, 0.04]), portions = r.pick([20, 22, 24, 25, 26, 28, 30, 32]), W = round(portions * cold, 6), tries = 1e-13, t1 = tries * Math.exp(W / cold), t2 = tries * Math.exp(W / warm);
      const T1 = Math.round(cold / 8.617e-5), T2 = Math.round(warm / 8.617e-5);
      if (t2 < 1e-4 || t1 / t2 < 5) return null;
      const time = (t: number) => (t >= 1 ? `${num(t)} s` : t >= 1e-3 ? `${num(t * 1000)} thousandths of a second` : `${num(t * 1e6)} millionths of a second`);
      return {
        question: `An atom on a crystal is held by ${num(W)} eV. As it jiggles, it gets one try at leaving every 10⁻¹³ seconds, so on average it stays 10⁻¹³ s × e^(W/(k T)). At ${T1} K, where k T = ${cold} eV, that's ${time(t1)}. How many seconds does it stay at ${T2} K, where k T = ${warm} eV?`,
        right: { value: t2, why: `${num(W)} / ${warm} = ${power(W / warm)}, and 10⁻¹³ × ${e(round(W / warm, 6))} = ${num(t2)} s.` },
        wrong: [
          { value: (t1 * cold) / warm, why: "You let the time shrink in proportion to the temperature. But the temperature is in the exponent, so a little warmth cuts the time by a large factor.", mistake: "grows-evenly", work: [`${num(t1)} × ${cold} / ${warm} = ${num((t1 * cold) / warm)} s`] },
          { value: t2 * 1000, why: "That's in thousandths of a second, and the question asks for seconds.", mistake: "lost-powers", work: [`${num(t2)} s = ${num(t2 * 1000)} thousandths of a second`] },
          { value: Math.exp(W / warm), why: `That's the number of tries. Each one takes 10⁻¹³ seconds.`, mistake: "stopped-early", work: [`${e(round(W / warm, 6))} = ${num(Math.exp(W / warm))}`] },
        ],
        typed: { unit: "s", hint: "Put the new k T into the exponent and start over. Don't scale the old time." },
        solution: [`The atom is still held by ${num(W)} eV. What changes is the size of one portion, k T.`, `At ${T2} K the bond is worth ${num(W)} / ${warm} = ${power(W / warm)} portions, instead of ${power(W / cold)}.`, `${e(round(W / warm, 6))} = ${num(Math.exp(W / warm))} tries on average.`, `Each try takes 10⁻¹³ s, so the atom stays ${num(t2)} s.`],
        sense: `That's ${num(t1 / t2, 2)} times shorter than before, though the temperature only rose by a factor of ${num(warm / cold)}. So if you want to grow good crystals, you have to choose the temperature with care.`,
        proof: () => tries * compound(W / warm),
      };
    }
    const T1 = r.pick([290, 300, 320]), change = r.pick([-60, -50, -40, 40, 60, 80, 100]), T2 = T1 + change, R1 = r.pick([50, 200, 1000, 3000, 10_000, 50_000]), scale = T1 / T2, R2 = R1 ** scale;
    if (Math.abs(R2 / R1 - scale) < 0.2 * scale) return null;
    return {
      question: `At ${T1} K an atom in a notch of a certain crystal stays ${num(R1)} times as long as one on the smooth face. Now you ${change < 0 ? "cool" : "warm"} the crystal to ${T2} K. How many times as long as the one on the face does it stay now?`,
      right: { value: R2, why: `The energy stays the same, so the exponent changes by the factor ${T1}/${T2} = ${num(scale, 4)}. And ${num(R1)} to the power ${num(scale, 4)} is ${num(R2)}.` },
      wrong: [
        { value: R1 * scale, why: "You scaled the number itself. But the temperature is in the exponent, so it's the exponent that you have to scale.", mistake: "grows-evenly", work: [`${num(R1)} × ${T1} / ${T2} = ${num(R1 * scale)}`] },
        { value: R1 ** (1 / scale), why: `You scaled the exponent the wrong way. ${change < 0 ? "In the cold" : "When it's warm"}, each portion k T is ${change < 0 ? "smaller, so the same energy is worth more of them" : "larger, so the same energy is worth fewer of them"}.`, mistake: "rule-piece", work: [`${num(R1)} to the power ${T2}/${T1} = ${num(R1 ** (1 / scale))}`] },
        { value: Math.log(R1) * scale, why: "That's the new exponent. Now work out e to this power.", mistake: "stopped-early", work: [`ln ${num(R1)} = ${num(Math.log(R1), 4)}`, `${num(Math.log(R1), 4)} × ${T1} / ${T2} = ${num(Math.log(R1) * scale)}`] },
      ],
      typed: { unit: "times", hint: "Use ln to find the exponent at the first temperature, and scale it as 1 over the temperature. Then take e to that power." },
      solution: [`${num(R1)} is e to the power ${num(Math.log(R1), 4)}. So the extra hold of the notch is worth ${num(Math.log(R1), 4)} portions of k T.`, `The energy itself doesn't change. But k T is ${change < 0 ? "smaller" : "larger"} now, so it's worth ${num(Math.log(R1), 4)} × ${T1} / ${T2} = ${num(Math.log(R1) * scale, 4)} portions.`, `e to this power is ${num(R2)}.`],
      sense: `${change < 0 ? "In the cold, a crystal is choosier about good and bad places, though everything also happens more slowly" : "When it's warm, a crystal is less choosy about good and bad places"}. So the number has to ${change < 0 ? "grow" : "shrink"}, and it does.`,
      proof: () => compound((powerOf(R1) * T1) / T2),
    };
  },
};

const lattice: Idea = {
  id: "lattice", name: "Lattice, motif and allowed turns", concept: true,
  spot: "You're asked whether points form a lattice, what repeats in a pattern, or whether a pattern can look the same after a certain turn.",
  teach: [
    "Take a sheet of graph paper and a rubber stamp. The points where the lines cross tell you where to stamp, and the stamp is what goes there. Stamp a cat at every crossing and you have a pattern. The crossings are the lattice, and the cat is the motif. Swap the cat for a fish, and the lattice stays the same.",
    "Not every neat set of points can play the part of the crossings. Shrink until you can stand on one of them and look around. Then jump to another one, still facing north. If you notice any difference at all, the points aren't a lattice.",
    "Now for the turns. Say the crossings are 1 cm apart, and suppose the paper looked the same after a turn of 72°. Then a step turned 72° to the left would end on a crossing, and so would one turned to the right. Take one after the other, and you've moved 0.31 + 0.31 = 0.62 cm along the row. But the row only has crossings at 0, 1, 2 cm and so on, so it's impossible.",
    "With 60° you get 0.5 + 0.5 = 1 cm, and there is a crossing. With 90° you get 0, which works too. That little sum decides which turns a crystal can have.",
  ],
  see: {
    demo: { plot: "turncheck" },
    guess: "If you leave out the numbers, a clock face looks the same after a twelfth of a turn. Could a floor pattern do that too? Guess, then set the slider to 12 and read off 2 cos θ.",
    saw: "It shows 1.732, which isn't a whole number. So a single clock face can do it, but no repeating pattern can. Go back to 6 and you get exactly 1. The slider only finds 2, 3, 4 and 6.",
  },
  plan: [
    "Separate the two questions: where does it go, and what goes there?",
    "For a lattice, stand on one point and then on another, always facing the same way. Is the view the same?",
    "For a turn, work out 2 cos θ. In a repeating pattern it can only be 2, 1, 0, −1 or −2.",
    "Remember that the pattern keeps only the turns that both the lattice and the motif allow.",
  ],
  say: {
    ask: "Flowers with five petals are everywhere. So why is there no crystal whose pattern looks the same after a fifth of a turn?",
    points: ["A single thing can have any symmetry", "A crystal repeats in equal steps", "A step turned by a fifth to either side would have to end on a lattice point", "Together they take you 0.62 steps along the row, and there's no point there"],
    model: "A flower is a single thing, and a single thing can look the same after any turn. A crystal has to repeat. If its pattern looked the same after a fifth of a turn, I could turn one step to the left and one to the right, and both would end on lattice points. Take one after the other, and you've gone 0.62 of a step along the row. But there's no point there, so it's impossible.",
  },
  step: "The test for a lattice",
  make: fromCases({
    1: [
      (r) => {
        const [what, isOne, why, wrongText, wrongWhy] = r.pick([
          ["the points where the lines cross on graph paper", true, "From each crossing, the next ones are one step to the right, left, up and down. No crossing is special.", "No, because the lines are only drawn by people", "It doesn't matter who made the points. All that counts is whether each of them has the same view."],
          ["the centers of the cells of a honeycomb", true, "Each center has six others around it, in the same six directions, so all of them have the same view.", "No, because the cells have six sides", "Six sides are no problem. The centers form a net of triangles, and that's a lattice."],
          ["the centers of the black squares on an endless chessboard", true, "Each black square has four black ones at its corners, in the same directions. It's just a net of squares turned by 45°.", "No, because the white squares are left out", "You can leave them out and look at the black ones alone. Each of them still has the same view as every other."],
          ["the centers of the bricks in a wall where each row is shifted by half a brick", true, "Every brick has one to the left and one to the right, and two above and two below at the same distances. It's the same for every row.", "No, because the rows are shifted", "A shift is no problem if every row does it in the same way. One of the steps then points at a slant."],
          ["the corners of the cells of a honeycomb", false, "At one corner the three walls make a Y, and at the next one an upside-down Y, so the views differ.", "Yes, because all the walls are equally long", "Equal distances aren't enough. The directions have to be the same at every point as well."],
          ["the centers of all the squares on a chessboard, if black and white count as different", false, "From a black square you see white ones next to you, and from a white one you see black ones, so the views differ.", "Yes, because all the squares are equally large", "Equal size isn't enough. On a black square you see white around you, and on a white one you see black."],
        ] as const);
        return {
          question: `Think of ${what}. Do these points form a lattice?`,
          right: [isOne ? "Yes" : "No, there are two kinds of points", why],
          wrong: [[wrongText, wrongWhy, "pattern-is-not-lattice"], [isOne ? "Nobody can say without knowing what sits at the points" : "No, because the pattern doesn't repeat", isOne ? "The lattice is only about the places. What you put there is the motif, and that comes later." : "It does repeat. Slide it by the right step and it lands exactly on itself. But what repeats is a pair, not a single point.", "pattern-is-not-lattice"]],
          solution: ["Here's the test: stand on one point and look around, then stand on another one, facing the same way.", why, isOne ? "So it passes the test, and it's a lattice." : "So it fails the test. But if you take two neighboring points together as the motif, the pairs do form a lattice."],
          sense: "It doesn't matter whether something looks neat. What matters is whether every point has the same view.",
          because: isOne ? "Slide the whole set so that any point lands on any other point you like. It always lands exactly on itself." : "Slide the whole set so that a point lands on its neighbor. The set doesn't land on itself, so the two places can't be equivalent.",
        };
      },
      (r) => {
        const [thing, right, up] = r.pick([["a pair of cherries", 12, 20], ["a sailboat with a gull above it", 30, 25], ["a rose with two leaves", 16, 24], ["three dots and a star", 5, 8]] as const);
        return {
          question: `On a wallpaper the same picture, ${thing}, comes back every ${right} cm to the right and every ${up} cm up. What's the lattice here, and what's the motif?`,
          right: [`The lattice is the points ${right} cm and ${up} cm apart, the motif is ${thing}`, "The lattice says where, and the motif says what."],
          wrong: [[`The lattice is ${thing}, the motif is the whole wallpaper`, "What gets put there is the motif. The lattice is only the set of places.", "pattern-is-not-lattice"], [`Lattice and motif are both the whole pattern`, "It takes both of them together to make the whole pattern. Each one is only half of the recipe.", "pattern-is-not-lattice"]],
          solution: ["First ask what gets put there. That's the motif.", `Here it's ${thing}.`, `Then ask where it goes: to points ${right} cm apart to the right and ${up} cm apart upward. That's the lattice.`],
          sense: "A printer needs just these two things: the picture, and the distances at which it repeats.",
          because: `Paint another picture in place of ${thing}, and the places stay as they are. So the places and the picture have nothing to do with each other.`,
        };
      },
      (r) => {
        const [tiles, about, angle, others] = r.pick([["square tiles", "the center of a tile", 90, [45, 60]], ["square tiles", "a corner where four tiles meet", 90, [45, 180]], ["six-sided tiles", "the center of a tile", 60, [30, 72]], ["six-sided tiles", "a corner where three tiles meet", 120, [60, 90]], ["triangular tiles", "a corner where six tiles meet", 60, [30, 45]], ["triangular tiles", "the center of a tile", 120, [60, 90]]] as const);
        return {
          question: `A floor is covered without gaps by identical ${tiles} with equal sides. You turn it about ${about}. What's the smallest turn after which the floor looks the same?`,
          right: [`${angle}°`, `Around this point, ${360 / angle} equal parts make up the full circle, and 360 / ${360 / angle} = ${angle}.`],
          wrong: others.map((o) => [`${o}°`, o % angle === 0 ? `It does look the same after ${o}°, but it already does after ${angle}°.` : `Turn a sketch by ${o}°. ${o === 72 ? "A fifth of a turn is impossible for any repeating floor." : "Lines end up where there were none before."}`, o % angle === 0 ? "stopped-early" : "any-turn-goes"]),
          solution: [`Look at what lies around this point. It's ${360 / angle} equal parts.`, `A full circle has 360°, so one part is 360 / ${360 / angle} = ${angle}°.`, "A smaller turn would put lines where there are none."],
          sense: `2 cos ${angle}° is ${num(Math.round(2 * Math.cos(angle * rad)))}, a whole number, as it has to be for a repeating pattern.`,
          because: `Mark one part with chalk. After ${360 / angle} turns of ${angle}° it's back where it began, and on the way it has covered every other part once.`,
        };
      },
    ],
    2: [
      (r) => {
        const angle = r.pick([72, 45, 40, 36, 30, 60, 90, 120, 135, 144]), value = 2 * Math.cos(angle * rad), fits = Math.abs(value - Math.round(value)) < 1e-9, who = r.pick(PEOPLE), what = r.pick(["wrapping paper", "a wallpaper", "a carpet pattern", "a floor of tiles"]);
        const yes: [string, string] = ["Yes, patterns like that exist", `2 cos ${angle}° is ${num(Math.round(value))}, a whole number, and you can draw a net that has this turn.`], no: [string, string] = ["No, that's impossible", `2 cos ${angle}° is ${num(value)}. Two turned steps would take you to a place between the points.`];
        return {
          question: `${who} wants to design ${what} that repeats in both directions and looks the same after a turn of ${angle}°. Is that possible?`,
          right: fits ? yes : no,
          wrong: [fits ? ["No, that's impossible", `Work out 2 cos ${angle}°. It's ${num(Math.round(value))}, a whole number, so nothing stands in the way.`, "rule-piece"] : ["Yes, if the motif itself has this symmetry", `A single motif can have it. But the net it repeats on can't, since 2 cos ${angle}° is ${num(value)}.`, "any-turn-goes"], [`Yes, but only if the motifs are small enough`, "The size drops out of the argument. Only the angle counts.", "stuff-not-symmetry"]],
          solution: [`Turn a shortest step by ${angle}° to the left and another by ${angle}° to the right. Both have to end on lattice points.`, `Take one after the other, and you've moved 2 cos ${angle}° = ${num(fits ? Math.round(value) : value)} ${Math.round(value) === 1 && fits ? "step" : "steps"} along the row.`, fits ? "That's a whole number, so there's a point there. This turn is one of the few that work." : "The row only has points at whole steps, so no net can have this turn."],
          sense: "Only half, third, quarter and sixth turns are possible: 180°, 120°, 90° and 60°.",
          because: fits ? `A net of ${angle === 90 ? "squares" : "triangles"} has this turn, and anyone can draw one.` : angle === 135 || angle === 144 ? `If ${angle}° worked, repeating it would also give a turn of ${angle === 135 ? "45°, since three times 135° is one full turn and 45° more" : "72°, since three times 144° is one full turn and 72° more"}. And you can see right away that tiles with a turn like that leave gaps.` : `Try to lay equal tiles with ${num(360 / angle)} equal sides around a point: they leave a gap or overlap.`,
        };
      },
      (r) => {
        const [n, spots] = r.pick([[10, "ten"], [8, "eight"], [12, "twelve"]] as const), value = 2 * Math.cos((2 * Math.PI) / n);
        return {
          question: `An X-ray picture of a new alloy shows sharp spots, and the picture looks the same after every ${n === 8 ? "eighth" : n === 10 ? "tenth" : "twelfth"} of a turn about its center. What do you conclude?`,
          right: ["Its atoms are in order, but the pattern never repeats", `Sharp spots mean order. But 2 cos ${360 / n}° is ${num(value)}, which isn't a whole number, so it can't be a lattice.`],
          wrong: [[`It's a crystal whose cells have ${spots} equal sides`, "Cells with that many equal sides can't fill space without gaps.", "any-turn-goes"], ["It's a kind of glass, without any order", "In a jumble of atoms the waves never add up at sharp angles. Glass gives blurred rings and no sharp spots.", "pattern-is-not-lattice"]],
          solution: ["You only get sharp spots when waves from very many atoms arrive in step. So the atoms must be in order over long distances.", `A lattice with this turn would need 2 cos ${360 / n}° to be a whole number, but it's ${num(value)}.`, "So it's another kind of order, one that never repeats exactly. A solid like that is called a quasicrystal."],
          sense: "It sounds like a contradiction, and for years many experts didn't believe it.",
          because: "You can cover a floor with two kinds of tiles by a strict rule, so that every tile has its place and the pattern still never repeats. Floors like that give sharp spots too.",
        };
      },
      (r) => {
        const [salt, a, b] = r.pick([["table salt", "sodium", "chlorine"], ["magnesium oxide", "magnesium", "oxygen"], ["lithium fluoride", "lithium", "fluorine"], ["lead sulfide", "lead", "sulfur"]] as const);
        return {
          question: `In ${salt}, ${a} and ${b} take turns along every row, all at the same distance. Do all these atoms together form a lattice?`,
          right: ["No, the motif is a pair, one of each", `Next to ${an(a)} there's ${b}, and next to ${an(b)} there's ${a}. So the two places have different views.`],
          wrong: [["Yes, since all distances are equal", `The distances are, but the views aren't. Standing on ${a} and standing on ${b}, you see different things.`, "pattern-is-not-lattice"], ["No, since two kinds of atoms can never repeat in order", `They repeat in perfect order. Slide the crystal by two places and it lands exactly on itself.`, "pattern-is-not-lattice"]],
          solution: [`Stand on ${an(a)} and look to the right. The next atom is ${b}.`, `Now stand on that ${b} and look to the right. The next one is ${a}, so the view is different.`, `So the single atoms don't pass the test. But take one ${a} and one ${b} together as the motif, and the pairs sit on a lattice.`],
          sense: `If you didn't care which atom sits where, the places alone would form a lattice with half the step. But X-rays do notice the difference.`,
          because: `If you slide the crystal by one place, every ${a} lands on ${an(b)}. A lattice would land on itself after any step from one point to another.`,
        };
      },
      (r) => {
        const a = r.pick([2, 3, 4, 5]), b = r.pick([3, 4, 6, 7].filter((n) => n !== a)), k = r.pick([1, 2, 3]), who = r.some(PEOPLE, 2), long = Math.hypot(k * a, b);
        return {
          question: `A pattern repeats every ${a} cm to the right and every ${b} cm up. ${who[0]} uses these two steps as the edges of a cell. ${who[1]} keeps the first step, but for the second one goes ${k * a} cm to the right and ${b} cm up, which makes it ${num(long)} cm long. Whose cell is larger?`,
          right: [`Both have ${a * b} cm²`, "Each cell has exactly one lattice point to itself, so both have the same size."],
          wrong: [[`${who[1]}'s, because its edge is longer`, "It's longer, but it leans. The area is the base times the height, and the height is the same.", "grows-evenly"], [`${who[0]}'s, because a leaning cell can't fill the plane`, "Leaning cells fill the plane just as well. Think of a floor covered with slanted tiles.", "stuff-not-symmetry"]],
          solution: [`${who[0]}'s cell is a box: ${a} × ${b} = ${a * b} cm².`, `${who[1]}'s cell leans. Its base is ${a} cm and its height is still ${b} cm, so it also has ${a} × ${b} = ${a * b} cm².`, "That's no accident. The cells fill the plane without gaps, one for each lattice point. So every smallest cell has the area that belongs to one point."],
          sense: "Push a stack of cards to a slant. Its side gets longer, but there's still the same amount of paper in it.",
          because: `Take a large piece of the pattern. A square meter has ${num(10000 / (a * b), 4)} points, no matter who draws the cells, and there's one cell for each point.`,
        };
      },
    ],
    3: [
      (r) => {
        const [thing, turn] = r.pick([["a virus shell that looks the same after a fifth of a turn", "fifth"], ["the ball of 60 carbon atoms, built like a soccer ball, which has fifth turns", "fifth"], ["a ring-shaped molecule that looks the same after a seventh of a turn", "seventh"], ["a ring of eight equal proteins, which has eighth turns", "eighth"]] as const);
        return {
          question: `Take ${thing}. Can it form crystals, and what symmetry would they have?`,
          right: [`Yes, but the crystal as a whole can't have ${turn} turns`, "It can be the motif on an ordinary lattice. The pattern keeps only the turns that the lattice has too."],
          wrong: [[`No, since ${turn} turns are impossible in crystals`, "They're impossible for the pattern, not for what you put at its points. You can repeat any motif.", "pattern-is-not-lattice"], [`Yes, and the crystal takes over the ${turn} turns`, "If you turned the crystal like that, each single motif would look right, but the places where they sit wouldn't match any more.", "any-turn-goes"]],
          solution: ["A motif can have any shape and any symmetry at all.", "The lattice it repeats on allows only half, third, quarter and sixth turns.", `So crystals like that exist, but after ${an(turn)} of a turn the places of the motifs don't match.`],
          sense: "X-ray pictures of crystals like these showed people what such rings and shells look like.",
          because: "Put coins with five corners in straight rows on a table. Each coin has fifth turns, and the pattern repeats, but nobody would say that the rows have fifth turns.",
        };
      },
      (r) => {
        const [letter, own, a] = r.pick([["F", 1, "an"], ["R", 1, "an"], ["H", 2, "an"], ["S", 2, "an"], ["N", 2, "an"], ["Z", 2, "a"], ["A", 1, "an"], ["T", 1, "a"]] as const), quarter = r.chance(0.5), angle = quarter ? 90 : 180, same = !quarter && own === 2;
        return {
          question: `A pattern has the letter ${letter} at every point of a square net, always upright. Does the pattern look the same after a turn of ${angle}°?`,
          right: same ? ["Yes, the net and the letter both allow it", `The square net allows ${angle}°, and ${a} ${letter} turned upside down is still ${a} ${letter}.`] : ["No, the letter doesn't allow it", `The net alone would allow it, but a turned ${letter} doesn't look like an upright one.`],
          wrong: [same ? ["No, only a pattern without letters could", `Turn ${a} ${letter} upside down on paper. It looks the same, so the letters don't get in the way of this turn.`, "pattern-is-not-lattice"] : ["Yes, because the net is square", `That's true of the places. But now the letter at every place is ${quarter ? "lying on its side" : "standing on its head"}.`, "pattern-is-not-lattice"], ["Only if the letters stand close together", "Distances don't matter here. Either the turn makes the pattern land on itself or it doesn't.", "stuff-not-symmetry"]],
          solution: ["A pattern looks the same after a turn only if both the places and the motif do.", `The square net looks the same after ${angle}°.`, same ? `Turn an upright ${letter} upside down, and it looks the same too.` : `But an upright ${letter} turned by ${angle}° looks different.`, same ? "So the whole pattern has this turn." : "So the pattern doesn't have this turn."],
          sense: "The motif can only take symmetry away from the net. It can never add any.",
          because: `Write a few of the letters in rows on a sheet of paper and turn the sheet by ${angle}°. ${same ? "You can't tell that it was turned." : "You can see right away that it was turned."}`,
        };
      },
      (r) => {
        const zigzag = r.chance(0.5), share = r.pick(["a third", "a quarter", "a fifth"]);
        return {
          question: `A bricklayer shifts each new row by ${share} of a brick, ${zigzag ? "one row to the right, the next one back to the left, and so on" : "always to the right"}. Do the centers of the bricks form a lattice?`,
          right: zigzag ? ["No, the bricks sit in two kinds of rows", "In one kind the row above is shifted to the right, and in the other to the left. So the views differ."] : ["Yes", "From every brick, the row above is shifted in the same way, so all the bricks have the same view."],
          wrong: [zigzag ? ["Yes, because the pattern repeats", "It does repeat, but only after two rows. The motif is a pair of bricks, one from each kind of row.", "pattern-is-not-lattice"] : ["No, because the pattern leans", "It's allowed to lean. One of the steps then points at a slant.", "pattern-is-not-lattice"], [`Only a shift of half a brick gives a lattice`, "Half a brick looks the most even, but you don't need it. What counts is that every brick has the same view.", "stuff-not-symmetry"]],
          solution: ["Stand on a brick and look at the row above and the row below.", zigzag ? "If the row above is shifted to the right, so is the row below. From the next row, both are shifted to the left." : "The row above is shifted to the right and the row below to the left. That's the same for every brick.", zigzag ? "So there are two kinds of bricks, and the single bricks don't form a lattice." : `So all the bricks have the same view. The two steps are one brick along, and one row up with ${share} of a brick to the side.`],
          sense: "With a shift of exactly half a brick, right and left come to the same thing, and then both ways of building give a lattice.",
          because: zigzag ? "Slide the wall so that a brick lands on one in the next row. The other rows don't match then, so these two places aren't equivalent." : "Slide the wall so that a brick lands on any other one. Everything matches, since each row is shifted by the same amount from the last.",
        };
      },
      (r) => {
        const n = r.pick([2, 3, 4]), word = ["", "", "twice", "three times", "four times"][n];
        return {
          question: `The proof about turns uses the shortest step of the lattice. Suppose somebody takes a step ${word} as long instead, and finds that two turned steps lead to a place ${n === 2 ? "half" : n === 3 ? "a third" : "a quarter"} of this step away. Does that show that the turn is impossible?`,
          right: ["No, there may well be a point at that place", `Two points that are ${n} shortest steps apart have others between them. Only for the shortest step do we know that there's nothing in between.`],
          wrong: [["Yes, because only whole numbers of steps are allowed", "That means whole numbers of shortest steps. This step is made of several, so a part of it can be a step as well.", "rule-piece"], ["Yes, because lengths don't matter in the proof", "The length in centimeters doesn't matter. But it does matter that there's no point in between, and that's only true of the shortest step.", "stuff-not-symmetry"]],
          solution: ["Two turned steps always take you to a lattice point.", "The proof works because the points along the row are one shortest step apart, with none between them.", `With a step ${word} as long, ${n === 2 ? "there's one point" : `there are ${n - 1} points`} in between.`, "So a fraction of this long step can be a real step, and we haven't shown anything."],
          sense: "The word “shortest” looks like a detail, but the whole proof depends on it.",
          because: "Look at the square net. Its quarter turn is certainly allowed, whichever step you begin with. So an argument that depends on which step you pick must have a gap.",
        };
      },
    ],
  }),
};

const mirrorNames: Record<number, string> = { 2: "half", 3: "third", 4: "quarter", 5: "fifth", 6: "sixth", 7: "seventh" };
const demands: Idea = {
  id: "demands", name: "What symmetry demands and forbids", concept: true,
  spot: "You're given a turn, a mirror or a center of symmetry, and you're asked what else must be there, or what can never happen.",
  teach: [
    "Try this game. There's a square table in the room. You close your eyes, and a friend either gives it a quarter turn or leaves it alone. You look again, and you can't tell. That's what symmetry means: after the turn, nothing is different.",
    "Symmetry demands something. If there's a scratch on the north side, there has to be one on the east, south and west as well, or you could tell. So take whatever you've found and do the turn, and what comes out has to be there too. Go on until nothing new appears.",
    "Symmetry also forbids something. Suppose someone claims that marbles always roll toward one favorite side of the table. Turn the table, and now they'd have to roll another way. But it's the same table as before, so it can't have a favorite side. A thing can't do what its own symmetry would turn into something different.",
    "This works for crystals without knowing any of the forces. Squeeze a crystal that looks the same from both ends. If the left end became plus, the right end would have just as much reason to. So neither one does.",
  ],
  plan: [
    "Name the symmetries of the crystal: turns, mirrors, a center.",
    "What are you doing to it, squeezing or warming? Does that also look the same after the turn or mirror?",
    "Apply the symmetry to the thing in question: a point, a line, an arrow. What comes out has to be there as well.",
    "Repeat until nothing new appears. If an arrow would have to point two ways at once, it doesn't exist.",
  ],
  say: {
    ask: "How can you know that squeezing salt gives no voltage, without ever trying it?",
    points: ["Salt has a center: straight across from every atom there's an identical one", "A squeeze from both sides also looks the same from both ends", "A voltage would make one end plus and the other minus", "Nothing decides which end, so there's no voltage"],
    model: "Salt has a center. If I move every atom straight through the middle to the other side, the crystal looks the same as before. A squeeze from two sides looks the same after that too. But a voltage wouldn't, because plus and minus would trade places. So the same cause would have to give two opposite results, and the only way out is that there's no voltage at all.",
  },
  step: "Symmetry decides what a crystal can do",
  before: { lesson: "symmetry", what: "what it means for something to look the same after a turn or in a mirror" },
  make: fromCases({
    1: [
      (r) => {
        const [thing, n] = r.pick([["A clover leaf", 3], ["A starfish", 5], ["A car's emblem, a star with three rays,", 3], ["A flower with five petals", 5], ["A tile with three equal sides", 3], ["A coin with seven corners", 7], ["A fan with three straight blades", 3]] as const);
        return {
          question: `${thing} looks the same after a ${mirrorNames[n]} of a turn about its center. A mirror line runs through the center. What's the smallest number of mirror lines it can have?`,
          right: [WAYS[n], `Each turn carries a line to the next one, and only after ${n} of them are you back at the first.`],
          wrong: [["one", "Turn it once. The line now points in another direction, and there has to be a mirror line in that direction too.", "one-image-only"], ["two", "The turn carries the first line to the second, but it also carries the second one on.", "one-image-only"]],
          solution: [`Take the one line and turn everything by a ${mirrorNames[n]}. It looks the same, so there has to be a mirror line in the new direction too.`, "Turn again, and again, until you're back at the first line.", `That gives ${WAYS[n]} lines.`],
          sense: `The lines divide the circle evenly, with ${num(180 / n)}° from each one to the next.`,
          because: `Count it on a drawing. There's one line for each of the ${n} equal parts, running through its middle.`,
        };
      },
      (r) => {
        const [thing, has, why] = r.pick([["a plain brick", true, "Every corner has another one straight across the center, and so does every other point."], ["an egg", false, "One end is more pointed than the other, so points across the center don't match."], ["a cone, like a paper hat,", false, "Straight across the center from the tip there would have to be another tip."], ["a plain ball", true, "Every point has one just as far away on the other side."], ["a six-sided pencil, not sharpened,", true, "Each corner has one straight across, at the other end and on the other side."], ["a pyramid with a square floor", false, "Straight across the center from its tip there's no second tip."], ["a hammer", false, "Straight across the center from its head there's only handle."], ["a cube-shaped die without its dots", true, "Straight across from each corner is the opposite corner."]] as const);
        return {
          question: `Move every point of ${thing} straight through the center to the other side, just as far out. Does it look the same afterward?`,
          right: [has ? "Yes, it has a center of symmetry" : "No, it has no center of symmetry", why],
          wrong: [[has ? "No, since left and right have changed places" : "Yes, since it's quite regular", has ? "They have, but what ends up on the left is just like what was there before, so nobody can tell." : "It does have some symmetry, such as turns or mirrors. But moving everything through the center is something else, and it changes how it looks.", "stuff-not-symmetry"], ["That depends on what it's made of", "Only the places count. A wooden one and an iron one give the same answer.", "stuff-not-symmetry"]],
          solution: ["Pick a point that stands out, such as a tip or a corner.", "Go from there straight to the center and the same distance on. Is there a matching point?", why],
          sense: "This isn't the same as turning a thing upside down. Here every single point crosses the center on its own line.",
          because: has ? "Draw a line through the center in any direction. It comes out at the same distance on both sides." : "Draw the line through the center that hits the point that stands out. On the other side it comes out at a different distance, or where the shape is different.",
        };
      },
      (r) => {
        const [spotName, all, extra] = r.pick([["in the middle of the front face", "in the middle of all four upright faces", "This turn doesn't carry it to the floor or the top"], ["in the middle of the front edge of the floor", "in the middle of all four edges of the floor", "This turn doesn't carry it to the top edges"], ["at the left front corner of the floor", "at all four corners of the floor", "This turn doesn't carry it to the upper corners"], ["halfway up the left front edge", "halfway up all four upright edges", "This turn doesn't carry it to the edges that lie flat"]] as const);
        const [box, mark] = r.pick([["jewel box", "pearl"], ["wooden lantern", "brass nail"], ["glass box", "red dot"]] as const);
        return {
          question: `A ${box} has a square floor. It looks the same after a quarter of a turn about the vertical line through its center. There's a ${mark} ${spotName}. Where else must there be one?`,
          right: [capital(all), `Four quarter turns carry it all the way around. ${extra}.`],
          wrong: [["There and at the next place, a quarter of a turn on", "The turn carries that one on as well, to the third place and then to the fourth.", "one-image-only"], [`Nowhere else, one ${mark} is enough`, "Then it would look different after the turn, and you could tell that it had been turned.", "stuff-not-symmetry"]],
          solution: [`Do the turn, and the ${mark} moves to a new place. Since the ${box} looks the same, there has to be one there too.`, "Do it again, and once more. After the fourth time you're back at the first one.", `So there's a ${mark} ${all}.`],
          sense: `${extra}, so we don't know anything about those places yet. In a crystal there's one more rule. Its cells repeat, so whatever sits on the floor of a cell also sits on its top.`,
          because: "Instead of turning the box, imagine standing at the axis and turning yourself. In each of the four directions you have to see exactly the same thing.",
        };
      },
    ],
    2: [
      (r) => {
        const centered = r.chance(0.5), name = r.pick(centered ? ["salt", "calcite", "fluorite", "magnesium oxide", "diamond"] : ["quartz", "sugar", "zinc sulfide", "tourmaline"]), use = r.pick(["the spark of a gas lighter", "a sensor that weighs trucks", "a pickup under a guitar string"]);
        return {
          question: `For ${use} you need a crystal that gives a voltage when you squeeze it. ${centered ? `In ${name}, every atom has an identical one straight across the center.` : `${capital(name)} has no center of symmetry, so straight across from an atom there isn't always an identical one.`} Could ${name} work?`,
          right: centered ? ["No, however hard you squeeze", "Both ends look the same, before the squeeze and during it. So neither end can become the plus side."] : ["Possibly, since nothing forbids it", "Without a center the two ends can be different, and a squeeze can shift the charges toward one of them."],
          wrong: centered ? [["Yes, if you squeeze hard enough", "More force only makes a voltage larger if there is one. Here it's zero for every force, since the two ends stay alike.", "grows-evenly"], ["Yes, if its atoms carry charges", "Charges alone don't help. For every one there's an identical one straight across, and their shifts cancel.", "stuff-not-symmetry"]] : [["No, only metals give a voltage", "It's the other way around. In a metal the free electrons would wipe out any voltage at once.", "stuff-not-symmetry"], ["Certainly, and equally in every direction", "Symmetry only tells you what's forbidden. How strong the effect is, and in which directions, has to be measured or worked out.", "stuff-not-symmetry"]],
          solution: centered ? ["A squeeze from two sides looks the same from both ends.", "The crystal looks the same from both ends too, because it has a center.", "So nothing sets one end apart. But a voltage would need a plus end, so it has to be zero."] : ["A squeeze looks the same from both ends.", "But this crystal doesn't, since it has no center.", "So one end can become plus and the other minus. Symmetry doesn't forbid it."],
          sense: centered ? "That's why you never find such crystals in lighters or watches doing this job." : "Quartz, sugar and tourmaline really do it. The effect was discovered in 1880.",
          because: centered ? "Suppose the left end became plus. Move everything through the center, and you have the same squeezed crystal, but now the right end is plus. The same thing can't do both." : "Try to use the proof for crystals with a center. It fails at the first line, because this crystal doesn't look the same after you move everything through the center.",
        };
      },
      (r) => {
        const [name, more, part] = r.pick([["salt", 0.4, "100"], ["copper", 0.17, "100"], ["silver", 0.19, "100"], ["fluorite", 0.38, "200"], ["aluminum", 0.23, "100"]] as const);
        return {
          question: `You cut a cube from a single crystal of ${name}, along the edges of its cubic cells. When you warm it by ${part} degrees, one edge gets ${more}% longer. What about the others?`,
          right: [`They also get ${more}% longer, so it stays a cube`, "A third of a turn about the long diagonal carries each edge to the next, so all three have to do the same."],
          wrong: [["They get shorter, so that the volume stays the same", "Nothing keeps the volume fixed. Most things take up more room when they're warm.", "stuff-not-symmetry"], ["Nobody can say without measuring each one", "That would be true for a crystal with three different edges. Here the turn makes the edges equivalent.", "stuff-not-symmetry"]],
          solution: ["Warmth has no direction. It's the same for every edge.", "The crystal looks the same after a third of a turn about its long diagonal, and this turn carries each edge to the next.", `So if one edge grows by ${more}%, the other two have to do the same.`],
          sense: `The volume grows by about ${num(3 * more)}%, three times as much as each edge.`,
          because: "Suppose the cube became a longer box. Then you could tell if someone had turned it while you looked away. But the crystal and the warmth both look the same after the turn.",
        };
      },
      (r) => {
        const where = r.pick([["the middle of the four upright edges", "the middle of all 12 edges", "carries the upright edges to edges that lie flat"], ["the middle of the front face and the back face", "the middle of all 6 faces", "carries the front face to the top and to the side"], ["a point halfway from the center to the top face", "six such points, one toward each face", "carries the line to the top into the lines to the front and to the side"]] as const);
        return {
          question: `Someone describes a cubic crystal with extra atoms only at ${where[0]}. What would have to change to make it possible?`,
          right: [`There would have to be atoms at ${where[1]}`, `A third of a turn about the long diagonal ${where[2]}. So if there's an atom at one, there has to be one at all of them.`],
          wrong: [["It can't be fixed, since in a cube atoms only sit at the corners", "They can sit elsewhere, as long as every turn of the cube finds a matching one. Copper has them in all its faces.", "stuff-not-symmetry"], ["The atoms would have to be smaller, so that they have enough room", "Room isn't the problem. Even points with no size at all would break the symmetry.", "stuff-not-symmetry"]],
          solution: ["A cubic crystal has to look the same after a third of a turn about a long diagonal.", `This turn ${where[2]}.`, "Do it twice, and you've been through all three directions of the cube.", `So the atoms must be at ${where[1]}, or at none of these places.`],
          sense: "What makes a crystal cubic is that it has these turns. A box with equal edges isn't enough.",
          because: "Hold a die by two opposite corners and give it a third of a turn. The three faces around a corner change places. So if you mark one of them, you have to mark all three, or people will notice.",
        };
      },
      (r) => {
        const name = r.pick(["white tin", "the mineral zircon", "the mineral rutile"]);
        return {
          question: `The cell of ${name} is a box with a square floor, and the crystal looks the same after a quarter of a turn about the vertical axis. You measure how well heat flows along one edge of the floor. What do you know about the other edge of the floor, and about the upright one?`,
          right: ["The other floor edge is the same, the upright one can be different", "The quarter turn carries one floor edge to the other. No turn carries it to the upright one."],
          wrong: [["All three are the same, since it's one single crystal", "It's one crystal, but its directions aren't all alike. Two edges are only equivalent if a turn carries one to the other.", "stuff-not-symmetry"], ["All three are different, since direction matters in a crystal", "It often does. But here the turn makes two of the directions equivalent.", "one-image-only"]],
          solution: ["Do the quarter turn. One floor edge lands on the other, and the crystal looks the same. So both conduct heat equally well.", "Is there a turn that carries a floor edge to the upright edge? In a cube there is, but here there isn't.", "So nothing forces the upright edge to be the same."],
          sense: "When you measure it, the upright direction really is different.",
          because: "Stretch a cube a little along one edge. That edge is now different from the others, but the other two are still equivalent to each other.",
        };
      },
    ],
    3: [
      (r) => {
        const n = r.pick([2, 4, 6]), thing = { 2: r.pick(["A pattern on a rug", "A company logo"]), 4: r.pick(["A square floor tile with an ornament", "A window with four equal panes"]), 6: r.pick(["A snowflake", "A six-sided paper star"]) }[n]!, turned = n / 2;
        return {
          question: `${thing} looks the same after a ${mirrorNames[n]} ${n === 2 ? "turn" : "of a turn"} about its center, and it has a mirror line through the center. What's the smallest number of mirror lines that can run through the center?`,
          right: [WAYS[n], `The turns alone give you only ${WAYS[turned]}. But if you mirror first and then turn, you get mirror lines in other directions as well.`],
          wrong: [[WAYS[turned], `That's all you get from turning. But if you mirror it and then turn it, it also looks the same, and the two together are a mirror along another line.`, "one-image-only"], [n === 2 ? "one or two, nobody can say" : "two or more, nobody can say", "You can say exactly. Combine all the turns and mirrors you have, until nothing new appears.", "one-image-only"]],
          solution: [n === 2 ? "Half a turn carries the line onto itself, so the turn alone gives nothing new." : `The turns carry the line to ${turned} directions, because after half a circle a line lies on itself again.`, `Now combine them: mirror first, then turn by ${360 / n}°. It looks the same after each one, so it looks the same after both.`, `The two together are again a mirror, along a line that's ${180 / n}° from the first.`, `So there's a line every ${180 / n}°, and that makes ${n}.`],
          sense: `Count them on ${n === 2 ? "a plain rectangle: one line runs along it and one across" : n === 4 ? "a square: two lines through the sides and two through the corners" : "a six-sided nut: three lines through the corners and three through the sides"}.`,
          because: `Put a point near the first line and collect all its images under turns and mirrors. There are ${2 * n} of them, and they lie in pairs to the left and right of ${n} lines.`,
        };
      },
      () => ({
        question: "Quartz has third turns about one axis and half turns about axes at right angles to it. It gives a voltage when you squeeze it. Now you warm it evenly from all sides, without pressing. Does a voltage appear?",
        right: ["No", "Warmth has no direction. A voltage would be an arrow in the crystal, and no arrow survives all of these turns."],
        wrong: [["Yes, since quartz has no center of symmetry", "Without a center, a squeeze can give a voltage. But even warmth looks the same after every turn of the crystal, so the arrow of a voltage would have to look the same too. Here no arrow does.", "stuff-not-symmetry"], ["Yes, along the axis of the third turns", "The third turns would allow an arrow there. But half a turn about one of the other axes makes that arrow point the other way.", "one-image-only"]],
        solution: ["Even warmth looks the same after every turn. So whatever it causes has to look the same after every turn of the crystal.", "An arrow that survives third turns has to lie along their axis, because any other arrow gets carried to a new direction.", "But half a turn about one of the other axes flips that arrow around.", "So it would have to equal its own opposite, and only zero does that."],
        sense: "Quartz can lie in the sun without attracting dust. Tourmaline doesn't have those half turns, and warm tourmaline does attract it.",
        because: "Suppose the upper end became plus. Turn the crystal upside down, which is one of its half turns. It's the same warm crystal, but now the lower end is plus. That's impossible.",
      }),
      () => ({
        question: "Tourmaline has third turns about one axis, and mirrors that contain this axis, but it has no center and no half turns at right angles to the axis. If you warm it evenly, a voltage appears. Along which line?",
        right: ["Along the axis of the third turns", "It's the only line that all the turns and mirrors leave as it is, without swapping its ends."],
        wrong: [["Across the axis", "A third of a turn would carry it to another direction, and then to another. It would have to point three ways at once.", "one-image-only"], ["Along any line, a different one in each piece", "All the pieces have the same pattern, and the pattern leaves only one line free.", "stuff-not-symmetry"]],
        solution: ["Warmth has no direction, so the arrow of the voltage has to look the same after every turn and mirror of the crystal.", "A third of a turn carries every arrow to a new direction, except one along the axis.", "The mirrors contain the axis, so they leave that arrow alone too.", "Nothing turns the axis around. So an arrow is allowed along it, and nowhere else."],
        sense: "Warm tourmaline attracts ash and dust at its ends, not at its sides. Dutch traders noticed it in stones from Ceylon around 1700.",
        because: "Add up three equal arrows that lie across the axis, a third of a turn apart. They cancel completely, so only an arrow along the axis can be left.",
      }),
      (r) => {
        const name = r.pick(["salt", "calcite", "fluorite"]), V = r.pick([500, 1000, 2000]);
        return {
          question: `A plate of ${name} has a center of symmetry. When you put ${num(V)} V across it, it gets very slightly thicker. Now you connect the voltage the other way around. What happens?`,
          right: ["It gets thicker again, by the same amount", "Move everything through the center. The crystal is the same and the field is reversed, but thicker is still thicker."],
          wrong: [["It gets thinner by the same amount", "That's what quartz would do. But a crystal with a center can't tell one field from the other.", "stuff-not-symmetry"], ["Nothing, since a crystal with a center doesn't react to a voltage", "It can't give a voltage when you squeeze it. But nothing forbids it from changing its thickness a little in a field.", "stuff-not-symmetry"]],
          solution: ["Move everything through the center, the crystal and the field.", "The crystal looks the same, but the arrow of the field now points the other way.", "The thickness looks the same from both ends, so it hasn't changed.", "So both fields must give the same thickness."],
          sense: "So the change goes as the square of the voltage. In quartz it's proportional to the voltage itself, and flips along with it.",
          because: `Turn the plate over instead of switching the wires. With a center, nobody can tell which side is up, so the result has to be the same as before.`,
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
  spot: "You're asked how many turns leave a shape looking the same, or how many identical corners, faces or atoms its turns make out of one.",
  teach: [
    "Press a wooden die into clay, so that it leaves a hollow. In how many ways does the die fit back in? First choose which of the 6 faces goes to the bottom. Then you can still turn it in 4 ways, and that makes 6 × 4 = 24. Each way is one turn of the set, and leaving the die alone counts as one.",
    "Now look at one face with its 4 ways. The 24 turns carry this face to all 6 places, and 24 / 4 = 6. The same is true of everything on the die. A corner sits on an axis of third turns, so there are 24 / 3 = 8 of them. The middle of an edge has 2 turns that leave it in place, so there are 24 / 2 = 12. And a point that's on no axis has nothing to keep it in place, so there are 24 copies of it.",
    "The rule 1/p + 1/p′ + 1/p″ = 1 + 2/N tells you the same thing from the other side. You put in the orders of the three kinds of axes, here 2, 3 and 4, and out comes the number of turns. ½ + ⅓ + ¼ is 13/12. That's 1/12 more than 1, so 2/N = 1/12 and N = 24.",
    "It's how a virus builds a whole shell from one small protein. The turns make 60 places out of one.",
  ],
  plan: [
    "Find N, the number of all the turns: identical faces times the ways to fit one face onto itself. Leaving it alone counts.",
    "Or use the orders. Add 1/p for the three kinds and subtract 1. What's left is 2/N.",
    "For the copies of a point, ask how many turns leave it where it is. On an axis of order p there are p.",
    "The number of copies is N divided by that. For a point that's on no axis, it's N.",
  ],
  say: {
    ask: "Why do the turns of a cube make 8 corners, but 12 edges?",
    points: ["The cube has 24 turns, counting “no turn”", "A corner lies on an axis of third turns, so 3 turns leave it in place", "Only 2 turns leave the middle of an edge in place", "The other turns carry it to new places: 24 / 3 and 24 / 2"],
    model: "A cube fits into its own hollow in 24 ways. Take one corner. Three of these ways leave it where it is, because it lies on an axis of third turns, and another three take it to each of its other places. So 24 ways, three for each corner, make 8 corners. For the middle of an edge it's only two at each place, so there are 24 / 2 = 12 edges.",
  },
  step: "Going deeper: three kinds",
  make: (r, level): Made | null => {
    if (level === 1) {
      const [name, faces, ways, face, turns] = r.pick(SOLIDS), N = faces * ways, who = r.pick(PEOPLE), back = r.chance(0.35);
      if (back) return {
        question: `There are exactly ${N} ways to put ${name} back into a hollow that fits it tightly. ${faces === 2 ? "Either of its two identical ends" : `Any of its ${faces} identical faces`} can go to the bottom. In how many ways does one such ${face} fit onto itself?`,
        right: { value: ways, why: `The ${N} ways are shared equally among ${faces} ${face}s, and ${N} / ${faces} = ${ways}.` },
        wrong: [
          { value: N, why: `${N} is the number for the whole shape, but the question is about one ${face}.`, mistake: "stopped-early", work: [`All ways: ${N}`] },
          { value: N / 2, why: `You divided by 2, but the ways are shared among all ${faces} ${face}s.`, mistake: "rule-piece", work: [`${N} / 2 = ${N / 2}`] },
          { value: N - faces, why: `You subtracted. But the ways are shared equally among the ${face}s, so you have to divide.`, mistake: "rule-piece", work: [`${N} − ${faces} = ${N - faces}`] },
        ],
        typed: { unit: "ways", hint: `Every way puts one of the ${faces} ${face}s at the bottom. How many ways does each of them get?` },
        solution: [`Each of the ${N} ways puts one of the ${faces} identical ${face}s at the bottom.`, `None of them is special, so each gets the same share: ${N} / ${faces} = ${ways}.`],
        sense: `That's also the number of corners of one ${face}, as it should be.`,
        proof: () => { const all = turns(), at = onAxis(all, ways); return all.filter((t) => keyOf(moved(t, at)) === keyOf(at)).length; },
      };
      return {
        question: `${who} has ${name} and a hollow in clay that fits it tightly. In how many different ways can ${who} put it into the hollow?`,
        right: { value: N, why: `${faces === 2 ? "Either of the two ends" : `Any of the ${faces} faces`} can go to the bottom, and then you can turn it in ${ways} ways: ${faces} × ${ways} = ${N}.` },
        wrong: [
          { value: faces, why: `That's how many ways there are to choose which ${face} goes to the bottom. But after that you can still turn it.`, mistake: "one-image-only", work: [`One way for each ${face}: ${faces}`] },
          { value: ways, why: `That's with one ${face} at the bottom. ${faces === 2 ? "But the other end fits as well" : `But the other ${faces - 1} fit as well`}.`, mistake: "one-image-only", work: [`One ${face} has ${ways} ways`] },
        ],
        typed: { unit: "ways", hint: `Choose the ${face} that goes to the bottom. In how many ways can you still turn it then?` },
        solution: [`First choose what goes to the bottom. There are ${faces} identical ${face}s, so you have ${faces} choices.`, `Then turn it about the vertical axis. ${capital(an(face))} with ${ways} equal corners fits onto itself in ${ways} ways.`, `You can combine any choice with any of those ways: ${faces} × ${ways} = ${N}.`],
        sense: "One of them is leaving it as it was. The others are real turns.",
        proof: () => turns().length,
      };
    }
    if (level === 2) {
      const p = r.int(2, 12), flat = r.chance(0.5), set = flat ? { shape: p === 2 ? "a matchbox" : `a flat plate with ${WAYS[p]} equal corners`, orders: [2, 2, p] as [number, number, number], N: 2 * p, turns: () => PRISM(p) } : r.pick(SETS);
      const [a, b, c] = set.orders, N = set.N, sum = 1 / a + 1 / b + 1 / c, below = lcm(lcm(a, b), c), top = below / a + below / b + below / c, half = N / 2, kind = r.int(0, 2), list = `${a}, ${b} and ${c}`;
      const thing = r.pick(["a molecule", "a polished stone", "a carved toy", "a glass weight", N === 60 ? "a virus shell" : set.orders.every((o) => o < 5 || o === 6) ? "a crystal" : "a paper model"]), one = flat ? 0 : r.pick([0, ...new Set(set.orders)]), kinds = one ? set.orders.filter((o) => o === one) : set.orders, poles = kinds.reduce((n, o) => n + N / o, 0);
      const steps = [`Add the fractions: ${part(a)} + ${part(b)} + ${part(c)} = ${top}/${below}.`, `That's ${top - below}/${below} more than 1, so 2/N = ${(top - below) === 1 ? `1/${below}` : `${top - below}/${below}`}, and N = ${N}.`];
      if (kind === 0) return {
        question: `The axes of ${thing} come in three kinds, with the orders ${list}. (Order 3 means third turns, and so on.) How many turns are in its set, counting “no turn” as one? Use 1/p + 1/p′ + 1/p″ = 1 + 2/N.`,
        right: { value: N, why: `The sum is ${top}/${below}, which is 1/${num(half)} more than 1. So 2/N = 1/${num(half)}, and N = ${N}.` },
        wrong: [
          { value: half, why: `What's left over is 2/N, not 1/N, so N is twice as large.`, mistake: "rule-piece", work: [`${top}/${below} − 1 = 1/${num(half)}`, `N = ${num(half)}`] },
          { value: 2 / sum, why: "You left out the 1. Subtract it from the sum before you work out N.", mistake: "rule-piece", work: [`${top}/${below} = 2/N`, `N = ${num(2 / sum)}`] },
          { value: N / 4, why: `You halved where you should double. If 2/N is 1/${num(half)}, then N is 2 × ${num(half)}.`, mistake: "rule-piece", work: [`N = ${num(half)} / 2 = ${num(N / 4)}`] },
        ],
        typed: { unit: "turns", hint: "Add the three fractions and subtract 1. What's left is 2/N." },
        solution: [...steps, `Check: 1 + 2/${N} is ${num(1 + 2 / N)}, and the sum is ${num(sum)} too.`],
        sense: `These are the turns of ${set.shape}.`,
        proof: () => set.turns().length,
      };
      if (kind === 1) return {
        question: `The axes of ${thing} come in three kinds, with the orders ${list}. Imagine a ball around it, and mark a pole wherever an axis comes out. How many ${one ? `poles of order ${one}` : "poles"} are there${one ? "" : " in all"}?`,
        right: { value: poles, why: `There are ${N} turns, and p of them leave a pole of order p in place. That gives ${kinds.map((o) => `${N}/${o}`).join(" + ")} = ${poles}.` },
        wrong: [
          { value: N, why: `${N} is the number of turns. But several of them leave the same pole where it is, so there isn't one pole for each turn.`, mistake: "stopped-early", work: [`N = ${N}`] },
          { value: poles / 2, why: "That's the number of axes. Each axis comes out of the ball in two places.", mistake: "rule-piece", work: [`${poles} / 2 = ${num(poles / 2)} axes`] },
          { value: one || a + b + c, why: "You gave the orders. An order says how many turns belong to a pole, not how many poles there are.", mistake: "stopped-early", work: [one ? `Order ${one}` : `${a} + ${b} + ${c} = ${a + b + c}`] },
        ],
        typed: { unit: "poles", hint: "Find N first. Then ask how many turns leave a pole of order p where it is." },
        solution: [...steps, `Of the ${N} turns, p leave a pole of order p where it is, so there are N/p poles of each kind.`, `${kinds.map((o) => `${N}/${o}`).join(" + ")} = ${kinds.length > 1 ? `${kinds.map((o) => N / o).join(" + ")} = ` : ""}${poles}.`],
        sense: `Check it on ${set.shape}: ${flat ? "one pole above, one below, and the others around the edge" : "the poles sit over its corners, faces and edges"}.`,
        proof: () => polesOf(set.turns()).filter((o) => !one || o === one).length,
      };
      return {
        question: `The axes of ${thing} come in three kinds, with the orders ${list}. It has a small mark at a place that's on none of the axes. All its turns leave it looking the same. What's the smallest number of these marks it can have?`,
        right: { value: N, why: `The mark is on no axis, so no real turn leaves it in place, and each of the N = ${N} turns gives another copy.` },
        wrong: [
          { value: N / c, why: `That would be right for a mark on an axis of order ${c}. But this one is on no axis, so nothing keeps it in place.`, mistake: "one-image-only", work: [`${N} / ${c} = ${num(N / c)}`] },
          { value: half, why: "What's left over in the rule is 2/N, not 1/N, so N is twice as large.", mistake: "rule-piece", work: [`${top}/${below} − 1 = 1/${num(half)}`, `N = ${num(half)}`] },
          { value: a + b + c, why: "You added the orders. But you can also do one turn after another, about different axes, and that gives a different number of copies.", mistake: "one-image-only", work: [`${a} + ${b} + ${c} = ${a + b + c}`] },
        ],
        typed: { unit: "marks", hint: "How many turns are in the set? Each of them carries the mark to a new place." },
        solution: [...steps, `The mark is on no axis, so every real turn carries it somewhere else, and no two turns carry it to the same place.`, `Together with the first one, that makes ${N} marks.`],
        sense: `These are the turns of ${set.shape}.`,
        proof: () => copies(set.turns(), OFF),
      };
    }
    const p = r.pick([3, 4, 5, 6, 7, 8]), set = r.chance(0.65) ? r.pick(SETS) : { shape: `a flat plate with ${WAYS[p]} equal corners`, orders: [2, 2, p] as [number, number, number], N: 2 * p, turns: () => PRISM(p) }, N = set.N;
    if (r.chance(0.5)) {
      const k = r.int(1, 4), order = r.pick([...new Set(set.orders)]), on = N / order, total = k * N + on, [thing, unit] = N === 60 ? ["A virus shell", "proteins"] : set.orders[1] === 2 ? r.pick([["A ring of proteins in a cell", "proteins"], ["A molecule built like a sandwich", "atoms"]] as const) : r.pick([["A cage-like molecule", "atoms"], ["A cluster of metal atoms", "atoms"], ["A hollow box of proteins in a cell", "proteins"]] as const), one = unit.slice(0, -1);
      return {
        question: `${thing} looks the same after each of the ${N} turns of ${set.shape} (counting “no turn”). It has ${k === 1 ? `one kind of ${one}` : `${WAYS[k]} different kinds of ${unit}`} at places that are on no axis. One more kind sits on axes of order ${order}, but not at the center, where all the axes meet. What's the smallest number of ${unit} it can have?`,
        right: { value: total, why: `Off the axes, each kind has ${N} copies, and on an axis of order ${order} it has ${N} / ${order} = ${on}. That makes ${k === 1 ? "" : `${k} × `}${N} + ${on} = ${total}.` },
        wrong: [
          { value: (k + 1) * N, why: `You also gave ${N} copies to the kind on the axes. But ${order} turns leave ${one === "atom" ? "an atom" : "a protein"} there where it is, so it has fewer copies.`, mistake: "rule-piece", work: [`${k + 1} × ${N} = ${(k + 1) * N}`] },
          { value: N + on, why: `Each of the ${WAYS[k]} kinds off the axes has its own ${N} copies.`, mistake: "one-image-only", work: [`${N} + ${on} = ${N + on}`] },
          { value: k * N + order, why: `The order tells you how many turns leave it in place, not how many copies there are. That's ${N} / ${order}.`, mistake: "rule-piece", work: [`${k} × ${N} + ${order} = ${k * N + order}`] },
          { value: k * N, why: `You left out the kind on the axes. It has ${on} copies.`, mistake: "stopped-early", work: [`${k} × ${N} = ${k * N}`] },
        ],
        typed: { unit, hint: `How many of the ${N} turns leave ${one === "atom" ? "an atom" : "a protein"} in place if it's on no axis, and how many if it's on one?` },
        solution: [`If it's on no axis, each of the ${N} turns carries it to a different place, so that kind has ${N} copies.`, `If it's on an axis of order ${order}, there are ${order} turns that leave it where it is. So the ${N} turns only lead to ${N} / ${order} = ${on} different places.`, `Together ${k} × ${N} + ${on} = ${total}.`],
        sense: N === 60 ? "Small viruses really are built like this. With only a few instructions they get a large, closed shell." : "It works backward too. If you count identical pieces, you get a hint about the symmetry of the whole.",
        proof: () => { const t = set.turns(); let n = copies(t, onAxis(t, order)); for (let i = 0; i < k; i++) n += copies(t, [0.37 + 0.1 * i, 0.61, 0.83 - 0.07 * i]); return n; },
      };
    }
    const [a, b, c] = set.orders, kinds = [a, b, c].map((o) => [o, N / o / 2] as const), axesOf = new Map<number, number>();
    for (const [o, n] of kinds) axesOf.set(o, (axesOf.get(o) ?? 0) + n);
    if ([...axesOf.values()].some((n) => !Number.isInteger(n))) return null;
    const rows = [...axesOf].toSorted((x, y) => y[0] - x[0]), real = rows.reduce((s, [o, n]) => s + n * (o - 1), 0), [what, model] = r.pick([["A gem cutter", "stone"], ["A sculptor", "figure"], ["A toy maker", "building block"], ["A chemist", "molecule"], ["A student", "paper model"]] as const);
    const say = rows.map(([o, n]) => `${n} ${n === 1 ? "axis" : "axes"} of order ${o}`).join(", ").replace(/, ([^,]*)$/, " and $1");
    return {
      question: `${what} counts the axes about which a ${model} can turn and look the same: ${say}. How many turns are in the set, counting “no turn” as one?`,
      right: { value: N, why: `An axis of order p has p − 1 real turns. That gives ${rows.map(([o, n]) => `${n} × ${o - 1}`).join(" + ")} = ${real}, and with “no turn” ${N}.` },
      wrong: [
        { value: rows.reduce((s, [o, n]) => s + n * o, 0), why: "You counted “no turn” once for every axis, but it's the same one for all of them.", mistake: "rule-piece", work: [`${rows.map(([o, n]) => `${n} × ${o}`).join(" + ")} = ${rows.reduce((s, [o, n]) => s + n * o, 0)}`] },
        { value: rows.reduce((s, [, n]) => s + n, 0) + 1, why: "You counted one turn for each axis. An axis of order 4, for example, has three: a quarter, a half and three quarters.", mistake: "one-image-only", work: [`${rows.map(([, n]) => n).join(" + ")} + 1 = ${rows.reduce((s, [, n]) => s + n, 0) + 1}`] },
        { value: 2 * real + 1, why: "You counted both ends of each axis, but a turn seen from the other end is still the same turn.", mistake: "rule-piece", work: [`2 × ${real} + 1 = ${2 * real + 1}`] },
      ],
      typed: { unit: "turns", hint: "How many real turns belong to one axis of order p? Add them all up, and count “no turn” just once." },
      solution: [`About an axis of order p there are p − 1 real turns, because one more would bring it back to where it started.`, ...rows.map(([o, n]) => `Order ${o}: ${n} × ${o - 1} = ${n * (o - 1)}.`), `That's ${real} real turns, and with “no turn” it makes ${N}.`],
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
        right: ["There are many more dislocations, and they block each other", "Bending makes new ones by the million. They run into each other and tangle, so none of them can get through."],
        wrong: [["The bonds between its atoms have become stronger", "The bonds are the same. For a tiny push the metal springs back just as it did before. It's only the sliding that has become harder.", "blame-the-bonds"], ["It's tired, and it needs a rest", "A month in a drawer changes nothing. The tangles stay where they are.", "tired-metal"]],
        solution: ["A metal bends because dislocations run through it.", "Bending doesn't use them up. It makes new ones.", "The more there are, the more often they meet and block each other, so each bend takes more force."],
        sense: "In the end nothing can slide any more, and it breaks.",
        because: "Let it glow in a flame and cool, and it's soft again, with the same atoms and the same bonds. So the stiffness came from the tangles, not from the bonds.",
      };
    },
    (r) => {
      const [metal, use] = r.pick([["iron", "thinner than a hair"], ["copper", "a hundredth of a millimeter thick"], ["tin", "that grew by itself on a solder joint"]] as const);
      return {
        question: `Here's a whisker of ${metal} ${use}. It grew atom by atom, without any dislocation that could move. Compare it with an ordinary drawn wire of the same thickness. Which one holds the larger load?`,
        right: ["The whisker, by far", "In the wire, dislocations run through at a small stress. In the whisker, whole layers would have to slide at once."],
        wrong: [["Both the same, since they have the same bonds", "The bonds are the same. But the wire gives way by moving its dislocations, long before its bonds are really tested.", "blame-the-bonds"], ["The wire, since drawing has made it tough, while the whisker only grew", "Drawing does make it stronger than soft metal. But its dislocations can still move, so it stays far below what the bonds could hold.", "from-outside"]],
        solution: ["A metal gives way when its layers slide.", "With dislocations, only a few atoms slide at a time, and that takes little force.", "If no dislocation can move, all the atoms of a layer have to climb out of their hollows together, and that takes far more."],
        sense: "People have bent whiskers like a bow, and they sprang back straight.",
        because: "The strength calculated from the bonds alone is thousands of times that of a soft crystal, and the whisker comes close to it. So the wire's bonds aren't what makes it weak.",
      };
    },
    (r) => {
      const n = r.pick([1, 5, 20, 100]), size = r.pick(["1 mm", "2 cm", "5 mm"]);
      return {
        question: `A metal crystal is ${size} long. ${n === 1 ? "One dislocation has" : `${n} dislocations, one after the other, have`} run all the way through it and come out at the side. How far has the upper half moved over the lower one?`,
        right: [`${n === 1 ? "One step" : `${n} steps`} from atom to atom`, "Every dislocation that runs through moves the upper half by just one step."],
        wrong: [["Not at all, only the dislocations have moved", "A dislocation is the border between the part that has moved and the part that hasn't. Once it's gone all the way through, everything has moved.", "stopped-early"], [`${size}, the whole length`, "That's how far a dislocation ran. The atoms behind it have moved only one step.", "stopped-early"]],
        solution: ["Ahead of a dislocation, the atoms still sit in their old hollows. Behind it, they've moved on by one.", "When it has reached the other side, all of them have moved by one step.", ...(n === 1 ? [] : [`After ${n} dislocations that makes ${n} steps.`])],
        sense: `A step is about 0.25 nanometers, so you couldn't see ${n === 1 ? "this" : `the shift from ${n} of them`} with the naked eye.`,
        because: "Push a wrinkle through a rug, and the rug moves by the length that was in the wrinkle, not by its own length.",
      };
    },
  ],
  2: [
    (r) => {
      const [who, job] = r.pick([["A wire maker pulls copper wire through smaller and smaller holes", "wire"], ["A silversmith hammers a cup out of a flat sheet", "silver"], ["A factory presses deep pots out of flat aluminum", "aluminum"], ["A jeweler bends a gold band into a narrow ring", "gold"]] as const);
      return {
        question: `${who}. After a while the ${job} is so stiff that the next step would tear it. What helps?`,
        right: ["Heat it well and let it cool, then go on", "The hot atoms can move around, so the tangles dissolve and new, clean grains grow. The metal is soft again."],
        wrong: [["Let it rest until the next day", "Rest doesn't move the atoms. The same tangles will be there tomorrow.", "tired-metal"], ["Cool it with ice water, so that it doesn't overheat", "Heat isn't the problem here, it's the cure. In the cold the tangles stay.", "tired-metal"], ["Go on working, but with more and smaller steps", "Small steps make new dislocations as well, and the old ones stay. In the end it cracks.", "tired-metal"]],
        solution: ["Each step has made new dislocations, and they've tangled. That's why it's stiff.", "To make it soft again, the tangles have to go.", "Only heat does that. The atoms move to better places, and new grains without tangles grow."],
        sense: "That's why workshops that shape metal have an oven.",
        because: "A piece of the stiff metal and a piece that's been heated look alike. But bend both by hand, and only the heated one gives way easily.",
      };
    },
    (r) => {
      const [alloy, base, added, use] = r.pick([["Bronze", "copper", "tin", "swords and bells"], ["Steel", "iron", "carbon", "springs"], ["Sterling silver", "silver", "copper", "forks"], ["The metal of airplanes", "aluminum", "copper", "wings"]] as const);
      return {
        question: `${alloy} is ${base} with a little ${added} in it. It's much harder than pure ${base}, so people use it for ${use}. Why does the ${added} help?`,
        right: ["Its atoms have a different size and block the dislocations", "The rows are distorted around a foreign atom. A dislocation gets caught there and needs an extra push."],
        wrong: [[`${capital(added)} atoms have stronger bonds than ${base} atoms`, `There are only a few of them, and most of the bonds are still between ${base} atoms. What they do is get in the way.`, "blame-the-bonds"], [`${capital(added)} fills up the holes in the ${base}`, `Pure ${base} has no holes that make it weak. It's soft because its dislocations run so easily.`, "fault-is-damage"]],
        solution: [`Pure ${base} is soft because dislocations run through it with little force.`, `${capital(an(added))} atom doesn't fit exactly, so it distorts the rows of atoms around it.`, "A dislocation that comes by gets caught there. Tearing it loose takes more stress, and that's what we call harder."],
        sense: "It doesn't take much. In many steels, fewer than one atom in a hundred is carbon.",
        because: `Atoms that fit almost perfectly into ${base} hardly harden it at all, and those that fit badly harden it a lot. So it's the distortion that counts.`,
      };
    },
  ],
  3: [
    (r) => {
      const metal = r.pick(["copper", "aluminum", "zinc", "silver"]);
      return {
        question: `A finger-thick bar of ${metal} was grown as one single crystal. You can easily bend it with your two hands. But when you try to bend it back, you can't. Why?`,
        right: ["The bending filled it with dislocations, and now they block each other", "At first a few dislocations could run freely through the whole bar. Now there are millions of them, all tangled."],
        wrong: [["The bending has used up its faults, and a crystal without faults is strong", "It's true that a perfect crystal would be strong. But bending makes new faults, it doesn't use them up.", "fault-is-damage"], ["The bonds were stretched, and now they pull harder", "Stretched bonds would spring back by themselves. The bend stays because the atoms sit in new hollows.", "blame-the-bonds"]],
        solution: ["A single crystal has no borders between grains, so its few dislocations run easily, and a small force bends it.", "While it bends, they multiply a thousandfold and more.", "They run in different directions, meet, and block each other.", "So bending it a second time takes many times the force."],
        sense: "An ordinary bar has been through this already, because it was rolled or drawn. That's why it feels stiff from the start.",
        because: "Heat the bent bar until it's soft, let it cool, and it bends easily again. If the dislocations had been used up, heating couldn't help.",
      };
    },
    (r) => {
      const [soft, k] = r.pick([["copper", "ten"], ["iron", "a hundred"], ["gold", "ten"]] as const);
      return {
        question: `Someone says: “Dislocations make ${soft} weak. So ${soft} with ${k} times as many must be weaker still.” What's wrong with this?`,
        right: ["A few make it soft, but a great many block each other and make it hard", "What counts is how far a dislocation can run. With many of them, the strength even grows as the square root of their total length."],
        wrong: [["Nothing, more faults always mean less strength", "Then hammering would make metal softer. It makes it harder, as every blacksmith knows.", "fault-is-damage"], ["The strength depends only on the bonds, and faults don't matter", "Then every piece of the metal would be equally strong. But a hammered crystal can be up to a hundred times as strong as a soft one.", "blame-the-bonds"]],
        solution: [`If no dislocation can move, ${soft} is as strong as its bonds allow.`, "With a few of them, layers slide easily, because nothing stops the dislocations. That's when it's weakest.", "With a great many, each one soon runs into another and gets stuck, so the metal is strong again."],
        sense: "It's like traffic. A few cars run freely, but with too many of them everything stands still.",
        because: "Follow one metal. Grown as a perfect whisker it's strong, as a soft single crystal it's weak, and after hammering it's strong once more. A rule that only goes one way can't describe that.",
      };
    },
    (r) => {
      const [turnTo, metal] = r.pick([["along the layers", "zinc"], ["at 45° to the layers", "zinc"], ["at 45° to the layers", "magnesium"], ["along the layers", "magnesium"]] as const), slides = turnTo.startsWith("at");
      return {
        question: `In ${metal}, the dense layers of atoms lie in only one direction, while copper has them in four. You pull a single crystal of ${metal} ${turnTo}. What do you expect, compared with copper?`,
        right: slides ? ["It stretches easily, because the layers slide", "When you pull at a slant, part of the pull slides the layers along each other, and at this angle that part is as large as it can be."] : ["It hardly stretches and may crack, because no layer is pushed to slide", "A pull straight along the layers doesn't shift them against each other. Copper always has other layers that lie at a slant."],
        wrong: [slides ? ["It cracks, because it has fewer layers than copper that can slide", "It does have fewer, but the ones it has lie just right for this pull. If you pulled in another direction, you'd be right.", "stuff-not-symmetry"] : ["It stretches easily, because its layers are dense and smooth", "They are, but you're pulling every layer the same way. Nothing shifts one against the next.", "stuff-not-symmetry"], ["The same as copper, since both are metals", "They do have the same kind of glue. But to stretch, a metal needs layers that can slide in the right direction.", "stuff-not-symmetry"]],
        solution: ["To stretch, a metal has to slide its dense layers.", slides ? "Pull at 45° to them, and half of the stress goes into sliding. That's the most you can get." : "Pull along them, and nothing makes one layer slide over the next.", slides ? "So the layers slip like a slanted deck of cards, and the crystal gets longer and flatter." : "Copper has dense layers in four directions, so some of them always lie at a slant. Here there's only one direction.", `So with ${metal}, everything depends on how you hold it.`],
        sense: "In a piece made of many grains, some of them always lie the wrong way. That's why sheets of metals like this are more brittle than copper.",
        because: "Try it with a deck of cards. If you pull along the cards, nothing slides. If you pull at a slant, they do.",
      };
    },
  ],
});

/** The calculations of this idea: strength from the wave, from the length of all lines, and counting faults. */
function faultNumbers(r: Random, level: Level): Made | null {
  if (level === 1 || (level === 2 && r.chance(0.4))) {
    const less = level === 2, k = r.pick(less ? [2, 3, 4, 5, 10] : [2, 3, 4, 5, 6, 8, 10, 20, 30, 50]), metal = r.pick(["copper", "aluminum", "silver", "gold", "nickel"]), start = r.pick([5, 10, 20, 40]), now = less ? start * 50 : start * k * k, lines = less ? now * k * k : start;
    const [story, ask] = less ? [`In each cubic centimeter of hammered ${metal}, all the dislocation lines together are ${num(lines)} km long. After an hour in the oven they add up to only ${num(now)} km.`, "What percentage of its strength is left?"] : [`In each cubic centimeter of soft ${metal}, all the dislocation lines together are ${lines} km long. After rolling they add up to ${num(now)} km.`, "How many times as strong is it now?"];
    const value = less ? 100 / k : k, linear = less ? 100 / (k * k) : k * k;
    return {
      question: `${story} The strength goes as the square root of this length. ${ask}`,
      right: { value, why: `The length has changed by a factor of ${k * k}, and √${k * k} = ${k}. ${less ? `So 1/${k} is left, or ${num(100 / k)}%.` : `So it's ${k} times as strong.`}` },
      wrong: [
        { value: linear, why: "You let the strength change in proportion to the length, but it goes as the square root.", mistake: "grows-evenly", work: [`${num(lines)} km to ${num(now)} km is a factor of ${k * k}`, less ? `100 / ${k * k} = ${num(linear)}%` : `So ${k * k} times`] },
        { value: linear / 2, why: "You divided by 2. The square root is the number that gives you the factor when you multiply it by itself.", mistake: "grows-evenly", work: [less ? `${num(linear)}% / 2 = ${num(linear / 2)}%` : `${k * k} / 2 = ${num((k * k) / 2)}`] },
        ...(less ? [{ value: 100 - 100 / k, why: "That's how much has been lost. The question asks what's left.", mistake: "stopped-early", work: [`100 − ${num(100 / k)} = ${num(100 - 100 / k)}%`] }] : [{ value: k ** 4, why: "You squared the factor instead of taking its root.", mistake: "grows-evenly", work: [`${k * k} × ${k * k} = ${num(k ** 4)}`] }]),
      ],
      typed: { unit: less ? "%" : "times", hint: "By what factor has the length changed? Take the square root of that." },
      solution: [`The length has changed by a factor of ${less ? `${num(lines)} / ${num(now)}` : `${num(now)} / ${num(lines)}`} = ${k * k}.`, `The strength goes as the root: √${k * k} = ${k}.`, less ? `So it's ${k} times weaker than before, which leaves 100 / ${k} = ${num(100 / k)}%.` : `So it's ${k} times as strong.`],
      sense: less ? "It's softer now, so you can shape it again without cracking it." : "It's the same metal with the same bonds. Only the tangles have grown.",
      proof: () => (less ? 100 * solve((s) => s * s * lines - now, 0, 1) : solve((s) => s * s * lines - now, 0, 1e4)),
    };
  }
  if (level === 2) {
    const [metal, G, real] = r.pick(METALS), top = G / (2 * Math.PI), share = r.pick([1, 1.2, 1.5, 2]), found = round(real * share, 2), times = (top * 1000) / found;
    return {
      question: `The stiffness G of ${metal} is ${G} billion N/m². If a whole layer had to slide at once, that would take G/2π. But a real crystal of pure ${metal} begins to slip at ${num(found)} million N/m². How many times weaker is it than a perfect one?`,
      right: { value: times, why: `G/2π is ${num(top, 4)} billion, which is ${num(top * 1000, 4)} million N/m². Divided by ${num(found)} million, that's ${num(times)}.` },
      wrong: [
        { value: (G * 1000) / found, why: "You left out the 2π. The peak of the wave is only about a sixth of G.", mistake: "rule-piece", work: [`${num(G * 1000)} million / ${num(found)} million = ${num((G * 1000) / found)}`] },
        { value: top / found, why: "You divided billions by millions. Put both stresses in the same unit first.", mistake: "lost-powers", work: [`${num(top)} / ${num(found)} = ${num(top / found)}`] },
        { value: times * 4 * Math.PI ** 2, why: "You multiplied by 2π instead of dividing. The layer gives way at a sixth of G, not at six times G.", mistake: "rule-piece", work: [`${G} × 6.28 = ${num(G * 2 * Math.PI)} billion`, `${num(G * 2 * Math.PI * 1000)} / ${num(found)} = ${num((G * 2 * Math.PI * 1000) / found)}`] },
      ],
      typed: { unit: "times", hint: "Divide G by 6.28, turn the result into millions, and compare." },
      solution: [`The peak of the wave is ${G} billion / 6.28 = ${num(top, 4)} billion N/m².`, `A billion is a thousand million, so that's ${num(top * 1000, 4)} million N/m².`, `${num(top * 1000, 4)} / ${num(found)} = ${num(times)} times.`],
      sense: times > 1000 ? "It's thousands of times weaker. We can't be that wrong about the bonds, so the layers must slide in another way, a few atoms at a time." : `That's not as extreme as in copper, because in ${metal} the dislocations don't run as easily.`,
      // Another way: find the highest point of the wave by walking along it.
      proof: () => { let most = 0; for (let i = 0; i <= 5000; i++) most = Math.max(most, (G * 1e9 * Math.sin((2 * Math.PI * i) / 5000)) / (2 * Math.PI)); return most / (found * 1e6); },
    };
  }
  if (r.chance(0.5)) {
    const k = r.pick([1.5, 2, 2.5, 3, 4, 5, 7]), start = r.pick([10, 20, 50, 100, 200, 500]), metal = r.pick(["copper", "aluminum", "brass", "nickel"]), need = start * k * k;
    return {
      question: `A sheet of ${metal} has ${start} km of dislocation lines in each cubic centimeter. You need it to be ${k} times as strong, and all you can do is roll it. How many kilometers of lines does it need in each cubic centimeter? (The strength goes as the square root of the length.)`,
      right: { value: need, why: `For ${k} times the strength you need ${k} × ${k} = ${num(k * k)} times the length, and ${start} × ${num(k * k)} = ${num(need)} km.` },
      wrong: [
        { value: start * k, why: `With ${k} times the length, the strength only grows by a factor of √${k} = ${num(Math.sqrt(k))}. You need more than that.`, mistake: "grows-evenly", work: [`${start} × ${k} = ${num(start * k)} km`] },
        { value: start * Math.sqrt(k), why: "You took the root of the factor. That takes you from length to strength, but here you're going the other way, so square it.", mistake: "rule-piece", work: [`${start} × √${k} = ${num(start * Math.sqrt(k))} km`] },
        { value: need - start, why: `That's how much you have to add. The question asks for the whole length in the end.`, mistake: "stopped-early", work: [`${num(need)} − ${start} = ${num(need - start)} km`] },
      ],
      typed: { unit: "km", hint: "If the strength goes as the root of the length, the length goes as the square of the strength." },
      solution: ["The strength goes as the square root of the length, so the length goes as the square of the strength.", `For ${k} times the strength, that's ${k} × ${k} = ${num(k * k)} times the length.`, `${start} × ${num(k * k)} = ${num(need)} km in each cubic centimeter.`],
      sense: "It sounds absurd to have that many kilometers in a cube the size of a sugar lump. But the lines are only a few atoms wide, so there's room for far more.",
      proof: () => solve((L) => Math.sqrt(L / start) - k, start, start * 100),
    };
  }
  const [metal, b] = r.pick([["copper", 0.256], ["aluminum", 0.286], ["silver", 0.289], ["zinc", 0.266], ["gold", 0.288]] as const), slip = r.pick([0.1, 0.2, 0.5, 1, 2, 3]), planes = r.pick([1000, 2000, 5000, 10_000]), all = (slip * 1e6) / b, each = all / planes;
  return {
    question: `You pull on a single crystal of ${metal}, and its upper half slides ${slip} mm over the lower half. The sliding is spread over ${num(planes)} layers. Each dislocation that runs through a layer moves it by one step of ${b} nm. How many dislocations have run through each of these layers?`,
    right: { value: each, why: `${slip} mm is ${num(slip * 1e6)} nm, or ${num(all)} steps in all. Shared among ${num(planes)} layers, that's ${num(each)} for each.` },
    wrong: [
      { value: all, why: `That's the number for all the layers together, but the question asks about one of them.`, mistake: "stopped-early", work: [`${num(slip * 1e6)} / ${b} = ${num(all)}`] },
      { value: each / 1000, why: "You counted a thousand nanometers in a millimeter, but there are a million.", mistake: "lost-powers", work: [`${num(slip * 1000)} / ${b} / ${num(planes)} = ${num(each / 1000)}`] },
      { value: (slip * 1e6) / planes, why: `That's how far one layer slides, in nanometers. Each dislocation gives only ${b} nm of it.`, mistake: "stopped-early", work: [`${num(slip * 1e6)} / ${num(planes)} = ${num((slip * 1e6) / planes)} nm`] },
    ],
    typed: { unit: "dislocations", hint: "How far does one layer slide, in nanometers, and how far does one dislocation move it?" },
    solution: [`${slip} mm is ${num(slip * 1e6)} nm, because a millimeter has a million nanometers.`, `Shared among ${num(planes)} layers, each one slides ${num(slip * 1e6)} / ${num(planes)} = ${num((slip * 1e6) / planes)} nm.`, `One dislocation moves it by ${b} nm, so ${num((slip * 1e6) / planes)} / ${b} = ${num(each)} have run through.`],
    sense: "There can't have been that many from the start. New ones must form while the metal slides, and that's what people find.",
    proof: () => { const perLayer = b * 1e-9 * planes; let far = 0, n = 0; const packs = Math.max(1, Math.floor(each / 1000)); while (far < slip * 1e-3) { far += perLayer * packs; n += packs; } return n - ((far - slip * 1e-3) / perLayer); },
  };
}

const faults: Idea = {
  id: "faults", name: "Faults make metals soft, tangles make them hard", concept: true,
  spot: "A metal bends, gets stiff, or is hammered or heated, or you have to compare its strength with what a perfect crystal could hold.",
  teach: [
    "Do you know the puzzle with 15 numbered tiles in a tray for 16? Put in the last tile, and nothing moves, however hard you push. Take one out, and you can move every tile, one after the other, into the gap. The gap is a fault, and it's what makes the puzzle work.",
    "A metal crystal is like that. To slide a full layer over the next one, all its atoms would have to climb out of their hollows at the same moment. That would take about a sixth of the stiffness G, billions of newtons on each square meter. But where a layer stops partway in, there's a dislocation, and a few atoms are already halfway out. They move on, then the next few, and the dislocation runs through. A million newtons are enough for that.",
    "Now put a huge number of dislocations into the same crystal, running in all directions. They meet and block each other, and the metal is hard again. That's what hammering does. The strength goes as the square root of the total length of all the dislocation lines.",
    "So there are two ways to get a strong metal. Either no dislocation is able to move, or there are so many that they block each other. Heat clears the tangles away and makes the metal soft.",
  ],
  see: {
    demo: { plot: "wrinkle" },
    guess: "Each point is an atom in a row that slides over the row below. How many of them are on their way at the same moment? Guess, then read it off. After that, make the fault wider and see what changes.",
    saw: "With a width of 0.8, only about 5 atoms are on their way between two hollows. All the others sit quietly in a hollow, either the old one or the new one. With a width of 2 it's about 12. The wider the fault, the more gently each atom gets lifted, and the easier the fault runs. In copper the faults are wide, and in diamond they're narrow.",
  },
  plan: [
    "Ask how it gives way. Does a whole layer slide at once, or does a dislocation move a few atoms at a time?",
    "Ask what the treatment does to the dislocations. Does it make more of them, block them, or dissolve them?",
    "For a perfect layer you need a stress of G/2π. Watch out for millions and billions.",
    "With tangles, the strength goes as the square root of the total length of the lines.",
  ],
  say: {
    ask: "If faults make a metal weak, why does hammering make it strong, when hammering puts in more faults?",
    points: ["A few dislocations run freely, so layers slide easily", "Hammering makes millions of new ones", "They run into each other and get stuck", "What counts is whether a dislocation can run, not whether it's there"],
    model: "A dislocation only makes a metal weak as long as it can run. When there are just a few, nothing is in their way, and the layers slide with little force. Hammering makes millions of new ones. They cross and tangle, and none of them gets far, so it takes a much larger push to move anything. It's like a street, where a few cars run freely but too many get stuck.",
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
    solution: ["Inside a crystal the atoms lie in layers, one on top of the other, all in the same pattern.", "As it grows, a new atom is held best where it has several neighbors, at the edge of an unfinished layer. So one layer fills up before the next one begins.", "A full layer is flat, and that's the face you see."],
    sense: "Even the smallest crumbs of crushed salt are little blocks, and nobody could have cut those.",
  },
  // The side of the little cube of one atom in salt
  "1qipcvw": {
    idea: "cell", level: 2,
    typed: [
      { value: 0.0224, why: "That's the volume of the little cube in cubic nanometers. Its side is the cube root.", mistake: "stopped-early", work: ["2.24 × 10⁻²⁹ m³ = 0.0224 nm³"] },
      { value: 2.82, why: "The digits are right, but that's in units of 10⁻¹⁰ m, and a nanometer is ten times as long.", mistake: "lost-powers", work: ["The cube root of 22.4 is 2.82", "2.82 × 10⁻¹⁰ m"] },
      { value: 0.131, why: "You took the cube root of 2.24. But it comes with 10⁻²⁹, and you can't divide that power by 3. Write 22.4 × 10⁻³⁰ first.", mistake: "lost-powers", work: ["The cube root of 2.24 is 1.31", "1.31 × 10⁻¹⁰ m = 0.131 nm"] },
      { value: 0.15, why: "That's the square root, which gives the side of a square. Here we have a cube.", mistake: "grows-evenly", work: ["√0.0224 = 0.15"] },
    ],
    solution: ["A cube with side s has the volume s × s × s, so the side is the cube root of 2.24 × 10⁻²⁹.", "Rewrite the power so that it can be divided by 3: 2.24 × 10⁻²⁹ = 22.4 × 10⁻³⁰.", "The cube root of 22.4 is 2.82, since 2.82 × 2.82 × 2.82 = 22.4. The cube root of 10⁻³⁰ is 10⁻¹⁰.", "So s = 2.82 × 10⁻¹⁰ m. A nanometer is 10 × 10⁻¹⁰ m, so s = 0.282 nm."],
    sense: "Atoms are a few tenths of a nanometer wide, so this is the right size. X-rays give the same number.",
  },
  // Candle wax and diamond
  h9wzdb: {
    idea: "glue", level: 2,
    options: [{ mistake: "which-bond" }, null, { mistake: "which-bond" }],
    solution: ["Ask what the pieces of wax are. They're long molecules, each one complete in itself.", "Inside a molecule the carbon atoms share electrons, and each of those bonds takes more than 3 eV to break.", "Between the molecules there's only weak sticking.", "At 60 °C heat has about 0.03 eV to offer for each atom. That loosens the weak hold and leaves the strong one alone.", "A diamond has no separate pieces, so nothing can come loose from it without breaking shared bonds."],
    sense: "When melted wax cools, it's the same wax again, so its molecules were never broken.",
  },
  // Salt shatters, gold gets flat
  "1y33jni": {
    idea: "glue", level: 2,
    options: [{ mistake: "blame-the-bonds" }, { mistake: "from-outside" }, null],
    solution: ["In salt and in gold, a blow tries to slide layers of atoms past each other.", "In salt, plus sits beside minus like the colors of a chessboard. Move one step along the row, and plus faces plus and minus faces minus.", "Equal charges push each other away, so the crystal splits.", "In gold all the atoms are alike, and free electrons hold them together. After a step, each atom has neighbors just as good as before.", "So the layers of gold keep sliding, and it gets flat."],
    sense: "It costs nearly 4 eV to pull an atom out of gold, and about as much in salt. So the strength of the bonds can't be the reason.",
  },
  // How many million times longer does the atom in the notch stay?
  "1i5qrr1": {
    idea: "staying", level: 2,
    typed: [
      { value: 26_500, why: "You counted all three neighbors. But the other atom has one as well, so only two of them make a difference.", mistake: "not-the-difference", work: ["3 × 0.2 = 0.6 eV", "0.6 / 0.025 = 24", "e²⁴ = 26,500 million"] },
      { value: 16, why: "16 is only the exponent. Now work out e¹⁶.", mistake: "stopped-early", work: ["0.4 / 0.025 = 16"] },
      { value: 3, why: "It's held three times as strongly. But the energy is in the exponent, so the time grows far more than that.", mistake: "grows-evenly", work: ["3 neighbors against 1"] },
      { value: 8_886_000, why: "The number is right, but the question asks how many million, so it's 8.89.", mistake: "lost-powers", work: ["e¹⁶ = 8,886,000"] },
      { value: 0.00298, why: "That's the factor for one extra neighbor. The notch has two.", mistake: "stopped-early", work: ["0.2 / 0.025 = 8", "e⁸ = 2,980 = 0.00298 million"] },
    ],
    solution: ["The time an atom stays goes as e^(W/(k T)), where W is the energy that holds it.", "In the notch W = 3 × 0.2 = 0.6 eV, and alone on the face W = 0.2 eV.", "To compare the two, take the difference: 0.6 − 0.2 = 0.4 eV.", "That's 0.4 / 0.025 = 16 times k T.", "So the atom in the notch stays e¹⁶ times as long, which is 8.89 million."],
    sense: "If the lone atom stays a millionth of a second, the one in the notch stays about 9 seconds. That's plenty of time for the next neighbor to arrive.",
  },
  // Which faces do you see on the finished crystal?
  "1onghd7": {
    idea: "growth", level: 2,
    options: [null, { mistake: "fast-is-big" }, { mistake: "from-outside" }],
    solution: ["A face doesn't spread sideways. It moves outward, layer by layer, and its neighbors cut it off.", "A fast face runs ahead between slow ones. The farther it gets, the smaller it is, until it ends in an edge or a point.", "The slow faces hardly move, so they stretch out along the whole crystal.", "They're the smooth, tightly packed layers, where a new atom has the weakest hold."],
    sense: "Draw a square with its corners cut off and push the slanted sides out quickly. They shrink to points, and the four slow sides are left.",
  },
  // Do the atoms of graphene form a lattice?
  "17iwl02": {
    idea: "lattice", level: 2,
    options: [{ mistake: "pattern-is-not-lattice" }, null, { mistake: "pattern-is-not-lattice" }],
    solution: ["In a lattice every point must have the same view, in the same directions.", "Stand on one atom. Its three neighbors form a Y.", "Go to one of those neighbors, still facing the same way. Its three neighbors form an upside-down Y, so the view is different.", "That means there are two kinds of places, and the atoms alone don't form a lattice.", "Take one atom of each kind together as the motif, and those pairs do have the same view everywhere."],
    sense: "The honeycomb does repeat, but what repeats is a pair of atoms and not a single one.",
  },
  // How many mirror lines at least, with third turns?
  "89wt0v": {
    idea: "demands", level: 2,
    options: [{ mistake: "one-image-only" }, { mistake: "one-image-only" }, null],
    solution: ["Turn the wallpaper by a third. It looks the same, so there has to be a mirror line where the first one has gone.", "Turn it by another third, and you get a third line.", "After one more third you're back at the first line. So there are at least three."],
    sense: "Try it on a triangle with equal sides. It has exactly these turns, and three mirror lines, one through each corner.",
  },
  // A cube with points only in floor and top
  "1y54nb1": {
    idea: "demands", level: 2,
    options: [null, { mistake: "stuff-not-symmetry" }, { mistake: "stuff-not-symmetry" }],
    solution: ["A cubic crystal has to look the same after a third of a turn about a long diagonal of the cube.", "Hold a die by two opposite corners and turn it by a third. The top becomes a side, and that side becomes the next one.", "So if the floor and the top have a point in the middle, all the side faces must have one too.", "In the drawing they don't. It looks different after the turn, so it isn't cubic."],
    sense: "It's really a box with a square floor whose edges happen to be equal. And the points in the floor and the top only make a smaller square net.",
  },
  // How many atoms for one cube of copper?
  "15ggjw6": {
    idea: "cell", level: 1,
    typed: [
      { value: 14, why: "You counted every atom as a whole one, but the cubes next door use the same atoms.", mistake: "whole-atoms", work: ["8 + 6 = 14"] },
      { value: 11, why: "You shared the atoms on the faces, but not the ones at the corners. A corner belongs to 8 cubes.", mistake: "whole-atoms", work: ["8 + 6 × ½ = 11"] },
      { value: 7, why: "You shared each atom between two cubes. That's right for the faces, but eight cubes meet at a corner.", mistake: "whole-atoms", work: ["14 × ½ = 7"] },
      { value: 5, why: "You shared each corner among 4 cubes. That works on flat graph paper, but in a crystal there are 4 more above.", mistake: "whole-atoms", work: ["8 × ¼ + 6 × ½ = 2 + 3 = 5"] },
      { value: 3, why: "That's only the ones on the faces. The eight corners add one more.", mistake: "stopped-early", work: ["6 × ½ = 3"] },
    ],
    solution: ["Eight cubes meet at each corner, so each cube owns an eighth of that atom: 8 × ⅛ = 1.", "Two cubes share each face: 6 × ½ = 3.", "That makes 1 + 3 = 4 atoms for each cube."],
    sense: "Check it by weighing: 4 atoms of copper in a cube with an edge of 0.3615 nm come to 8,940 kg for each cubic meter, and copper really weighs 8,960.",
  },
  // How many turns does the soccer ball have?
  "1gb2oy5": {
    idea: "turn-sets", level: 2,
    typed: [
      { value: 30, why: "What's left over is 1/30, but that's 2/N, not 1/N. So N is twice as large.", mistake: "rule-piece", work: ["31/30 − 1 = 1/30", "N = 30"] },
      { value: 1.94, why: "You left out the 1 on the right side. Subtract it from the sum first.", mistake: "rule-piece", work: ["31/30 = 2/N", "N = 60/31 = 1.94"] },
      { value: 15, why: "You halved where you should double. If 2/N is 1/30, then N is 2 × 30.", mistake: "rule-piece", work: ["2/N = 1/30", "N = 30 / 2 = 15"] },
      { value: 59, why: "Those are the turns that really move the ball. But the question counts “no turn” as well, and so does the N in the rule.", mistake: "rule-piece", work: ["60 − 1 = 59"] },
      { value: 12, why: "That's the number of black patches. But each one also fits onto itself in 5 ways.", mistake: "one-image-only", work: ["12 patches, one way each"] },
    ],
    solution: ["Add the three fractions: ½ + ⅓ + ⅕ = 15/30 + 10/30 + 6/30 = 31/30.", "The rule says that this is 1 + 2/N, so 2/N = 31/30 − 1 = 1/30.", "If 2/N is 1/30, then N = 2 × 30 = 60."],
    sense: "Count on the ball. Any of the 12 black patches can be on top, and then you can turn the ball in 5 ways: 12 × 5 = 60.",
  },
  // A crystal that gives a voltage when squeezed
  tv611a: {
    idea: "demands", level: 1,
    options: [{ mistake: "stuff-not-symmetry" }, { mistake: "stuff-not-symmetry" }, null],
    solution: ["Suppose it had a center, so that straight across from every atom there's an identical one.", "Then both ends of the crystal would look the same, and a squeeze from two sides looks the same from both ends too.", "Nothing would decide which end becomes plus, so there couldn't be a voltage.", "But there is one. So the crystal has no center of symmetry."],
    sense: "All you had was a clamp and a voltmeter, and you've learned something about how the atoms are arranged.",
  },
  // Why is a real metal weaker than a perfect crystal?
  bz63sn: {
    idea: "faults", level: 1,
    options: [null, { mistake: "blame-the-bonds" }, { mistake: "fault-is-damage" }],
    solution: ["To slide a perfect layer, all of its atoms have to climb out of their hollows at the same moment. That takes billions of newtons on each square meter.", "In a real crystal some layers stop partway in. At the end of a layer like that, a few atoms are already about halfway between two hollows.", "A small push moves those few on, then the next few, and so the dislocation runs through.", "In the end the whole layer has moved by one step, but only a few atoms ever had to climb at once."],
    sense: "A whisker without any dislocation that can move comes close to the full strength. So we were right about the bonds.",
  },
  // How many times stronger is hammered copper?
  kj928d: {
    idea: "faults", level: 2,
    typed: [
      { value: 10_000, why: "That's how many times as long the lines are. The strength only goes as the square root of that.", mistake: "grows-evenly", work: ["10,000 times the length, 10,000 times the strength"] },
      { value: 5_000, why: "You divided by 2. The square root is the number that gives you 10,000 when you multiply it by itself.", mistake: "grows-evenly", work: ["10,000 / 2 = 5,000"] },
      { value: 1e8, why: "You squared it. To get from length to strength, you take the root.", mistake: "grows-evenly", work: ["10,000 × 10,000 = 10⁸"] },
    ],
    solution: ["The total length of the lines has grown by a factor of 10,000.", "The strength goes as the square root of this length.", "√10,000 = 100, because 100 × 100 = 10,000. So the hammered copper is 100 times as strong."],
    sense: "Soft crystals of copper begin to slip at about 1 million N/m², and hammered copper holds a hundred million or more. That fits.",
  },
  // The stiff copper bowl
  vg0prt: {
    idea: "faults", level: 2,
    options: [{ mistake: "tired-metal" }, null, { mistake: "tired-metal" }],
    solution: ["Every blow has made new dislocations, and they've tangled. That's why the copper is stiff.", "Before the coppersmith can go on, those tangles have to go.", "In glowing copper the atoms move around. The tangles dissolve, and new grains without tangles grow.", "After cooling it's soft again."],
    sense: "Coppersmiths have worked like this for thousands of years, hammering and heating in turn.",
  },
  // Two salt crystals in water with 1% too much salt
  "45y80c": {
    idea: "growth", level: 3,
    options: [{ mistake: "from-outside" }, { mistake: "fault-is-damage" }, null],
    solution: ["The water brings atoms to both crystals. What counts is where they can stay.", "On the perfect crystal every layer is complete. A lone atom on it has one neighbor and leaves again. To start a new layer, an island of many atoms would have to form by chance, and with 1% too much salt that hardly ever happens.", "At a screw dislocation the layers form one winding ramp, and its step never comes to an end.", "So there's always a notch where a new atom has three neighbors. The step winds around and around, and the face grows."],
    sense: "Without screw dislocations, crystals would need water with 25% too much in it or more. Real ones grow with less than 1%.",
  },
};

export const coach: LessonCoach = { lesson: "crystals", mistakes, ideas, questions };
