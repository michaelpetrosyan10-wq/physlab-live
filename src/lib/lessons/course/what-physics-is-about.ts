import type { Part, Sketch, Tone } from "../sketch";
import type { Lesson } from "../types";

type Place = [right: number, up: number];
const up = (degrees: number) => Math.sin((degrees * Math.PI) / 180), along = (degrees: number) => Math.cos((degrees * Math.PI) / 180);
/** The place at this distance and angle from another. */
const from = ([x, y]: Place, far: number, degrees: number): Place => [x + far * along(degrees), y + far * up(degrees)];

/** Two charges and the forces between them, always at the same distance: `apart` says that they push. */
const twoCharges = (y: number, signs: ["+" | "−", "+" | "−"], apart: boolean, name: string): Part[] => [-1, 1].flatMap((side, i): Part[] => {
  const near = side * (1.9 + (apart ? 0.42 : -0.42)), far = side * (1.9 + (apart ? 1.4 : -1.4));
  return [{ dot: [side * 1.9, y], sign: signs[i], size: 1.3, name }, { arrow: [[near, y], [far, y]], tone: "orange", name }];
});

/** A path around the Sun, which stands in one focus, and the dot where it comes nearest. `turned` in degrees. */
const round = (turned: number, tone: Tone, name: string): Part[] => {
  const a = 3, e = 0.45;
  return [{ circle: from([0, 0], a * e, turned + 180), r: [a, a * Math.sqrt(1 - e * e)], turn: turned, tone, name, ...(turned ? { dash: true, weight: "thin" } : {}) }, { dot: from([0, 0], a * (1 - e), turned), tone, size: 1.5, name }];
};

/** Carbon: 6 protons and 6 neutrons in a cluster, and 6 electrons far out. The places are parts of the width of a proton. */
const CARBON: Part[] = [
  { circle: [0, 0], r: 3.3, fill: true, weight: "none", tone: "blue", name: "atom" },
  ...[[-1, 1.4], [0, 1.4], [1, 1.4], [-1.5, 0.4], [-0.5, 0.4], [0.5, 0.4], [1.5, 0.4], [-1, -0.6], [0, -0.6], [1, -0.6], [-0.5, -1.5], [0.5, -1.5]]
    .map(([x, y], i): Part => ({ dot: [x * 0.46, y * 0.43], ...(i % 2 ? { tone: "quiet", size: 2.2, name: "neutrons, nucleus" } : { sign: "+", size: 0.95, name: "protons, nucleus" }) })),
  ...[[2.3, 25], [2.4, 100], [1.75, 150], [2.6, 205], [2.1, 262], [2.85, 322]].map(([far, a]): Part => ({ dot: from([0, 0], far, a), sign: "−", size: 0.8, name: "electrons" })),
  { text: "nucleus", at: [0, -1.25], name: "nucleus" }, { text: "electron", at: [0.95, 2.36], name: "electrons" },
];

/** Three layers of gold atoms from the side, each a wide ring with a tiny nucleus. */
const GOLD: Part[] = [0, 1, 2].flatMap((i) => [-2, -1, 0, 1, 2].flatMap((j): Part[] => {
  const at: Place = [i * 1.15, j * 1.15 - 0.29 + (i % 2) * 0.575];
  return [{ circle: at, r: 0.55, weight: "thin", tone: "quiet", name: "atoms" }, { dot: at, tone: "orange", size: 0.8, name: "nuclei" }];
}));

/** A piece of a material with twelve small loops of current, each with its field, an arrow square to the loop. */
const loops = (angles: number[]): Sketch & { kind: "free" } => ({
  kind: "free", shows: "Twelve small loops of current, each with an arrow for its field",
  parts: [{ line: [[-0.95, -0.75], [3.95, -0.75], [3.95, 4.95], [-0.95, 4.95]], closed: true, tone: "quiet", weight: "thin", name: "piece" }, ...angles.flatMap((a, i): Part[] => {
    const at: Place = [(i % 3) * 1.5, Math.floor(i / 3) * 1.35];
    return [{ circle: at, r: [0.42, 0.15], turn: a - 90, weight: "thin", tone: "blue", name: "loops" }, { arrow: [from(at, -0.1, a), from(at, 0.62, a)], weight: "thin", tone: "orange", name: "fields" }];
  })],
});

/** A line on which each step up means ten times as many shakes a second. A power of ten is half a unit. */
const FREQUENCIES: Part[] = [
  { arrow: [[0, 2.6], [0, 10.6]], weight: "thin", name: "line" }, { text: "shakes a second", at: [-2.3, 10.75], small: true, name: "line" }, ...Array.from({ length: 15 }, (_, i): Part => ({ line: [[-0.08, 3 + i / 2], [0.08, 3 + i / 2]], weight: "thin", name: "line" })),
  { line: [[-0.32, 7.3], [0.32, 7.3], [0.32, 7.45], [-0.32, 7.45]], closed: true, fill: true, tone: "orange", name: "seen" }, { text: "light we see", at: [2.2, 7.47], name: "seen" },
  ...([[6, "10⁶", "AM radio"], [8, "10⁸", "FM radio"], [10, "10¹⁰", "radar"], [13.48, "3 × 10¹³", "a warm wall"], [18, "10¹⁸", "X-rays"], [20, "10²⁰", "gamma rays"]] satisfies [number, string, string][])
    .flatMap(([power, often, name]): Part[] => [{ dot: [0, power / 2], tone: "blue", name }, { text: often, at: [-1.25, power / 2], small: true, name }, { text: name, at: [2.05, power / 2], name }]),
];

/** A ring of detectors around a head, and four pairs of gamma rays that start in a tumor. */
const SCANNER: Part[] = [
  ...Array.from({ length: 24 }, (_, i): Part => ({ line: [[3, 1.5], [3, 13.5], [3.35, 13.5], [3.35, 1.5]].map(([far, a]) => from([0, 0], far, i * 15 + a)), closed: true, fill: true, weight: "thin", tone: "blue", name: "ring" })),
  { circle: [0, 0], r: [1.65, 2], fill: true, tone: "gold", weight: "thin", name: "head" }, { circle: [0.95, 0.7], r: 0.36, fill: true, tone: "orange", name: "tumor" },
  ...[[1.05, 0.75, 14], [0.85, 0.8, 62], [1.03, 0.6, 103], [0.9, 0.65, 151]].flatMap(([x, y, a]) => [a, a + 180].map((way): Part => {
    // Straight on, up to the ring.
    const ahead = x * along(way) + y * up(way);
    return { arrow: [[x, y], from([x, y], Math.sqrt(ahead * ahead - x * x - y * y + 2.88 ** 2) - ahead, way)], weight: "thin", tone: "purple", name: "rays" };
  })),
  { text: "ring", at: [4, 0], name: "ring" }, { text: "tumor", at: [-0.62, 0.86], name: "tumor" }, { text: "head", at: [0.5, -1.42], small: true, name: "head" },
];

/** Three quarks in one particle. */
const three = (shows: string, quarks: [name: string, charge: string, tone: Tone][]): Sketch & { kind: "free" } => ({
  kind: "free", shows,
  parts: [{ circle: [0, 0], r: 1.86, fill: true, weight: "thin", tone: "quiet", name: "whole" }, ...quarks.flatMap(([name, charge, tone], i): Part[] => {
    const [x, y] = from([0, 0], 1, 150 - 120 * i);
    return [{ circle: [x, y], r: 0.8, fill: true, tone, name }, { text: name, at: [x, y + 0.24], small: true, name }, { text: charge, at: [x, y - 0.26], small: true, name }];
  })],
});

/** A quark (orange) and an antiquark (blue) with the pull between them. */
const couple = (left: number, right: number, y: number, name: string): Part[] => [
  { line: [[left + 0.35, y], [right - 0.35, y]], weight: "thick", tone: "gold", name }, { thing: "ball", at: [left, y], size: 0.7, tone: "orange", name }, { thing: "ball", at: [right, y], size: 0.7, tone: "blue", name },
];

export const LESSON: Lesson = {
  slug: "what-physics-is-about", title: "What physics is about", question: "How do we work out nature's rules?", minutes: 81,
  description: "How physicists test ideas, the four fundamental forces, fields and light, quantum rules, and the particles everything is made of.",
  steps: [
    { kind: "read", title: "Watching a game without the rulebook", body: [
      "Imagine watching a board game nobody has explained to you. By watching long enough you could guess some rules, then test them on later moves. If a move breaks your rule, the rule was wrong. Physics works like that. We watch, guess a rule, work out what it predicts, and check. Experiment has the last word, however beautiful the idea.",
      "Knowing the rules is not the same as following the game. You may know how every piece moves and still have no idea why a player made that move. Nature is like this too. In most real situations so much goes on at once that we cannot trace it all, even with the right rules. We know very well how one water molecule acts on the next. Yet nobody can say where each drop of a splash will land.",
    ] },
    { kind: "read", title: "Three ways to test a rule", body: [
      "So how can we ever test a rule? In three ways.",
      "First, look for simple corners where only a few pieces are left, or build one in a laboratory. That may be a single ball that falls in a tube with the air pumped out. So little goes on there that you can follow all of it.",
      "Second, check things that follow from the rule. If pieces can be captured but never brought back, the number on the board can only go down, and you can check that even if you left the room for half the game. Physics has totals too, which stay the same whatever happens. You will meet some of them today.",
      "Third, use rough rules that work for big crowds, even when you cannot follow the members. The gas rule from the last lesson is one: it gives the pressure and says nothing about any single atom.",
    ] },
    { kind: "read", title: "The move that does not fit", body: [
      "And stay alert for surprises. For a hundred games you see one piece move at each turn. Then one day two pieces move together in a single turn. The old rule was not silly: it holds for nearly every turn. But the full rule is richer, and you found that out only because you looked hard at the one move that did not fit.",
      "The great steps in physics came from such moves. The planet Mercury made one. For two hundred years the old rule of gravity had been right about nearly everything in the sky. But Mercury's path turned a little more than the rule allowed: about a hundredth of a degree too much in a hundred years. (The sketch shows what such a turning is: after many rounds, the place nearest to the Sun, marked with a dot, has moved on.) In 1915 Einstein found a new rule of gravity, and it gave exactly that hundredth of a degree.",
    ], sketch: {
      after: 2, kind: "free", shows: "Two paths of a planet around the Sun", rough: "The real path is rounder than this, and it turns far less.",
      parts: [
        ...round(0, "blue", "first"), ...round(24, "orange", "later"), { arrow: [[-2.08, 2.6], [-2.38, 2.52], [-2.67, 2.41], [-2.94, 2.27], [-3.2, 2.11]], tone: "blue", name: "first" },
        { thing: "sun", at: [0, 0], size: 0.62, name: "sun" }, { text: "at first", at: [2.62, -0.3], name: "first" }, { text: "later", at: [2.12, 1.22], name: "later" },
      ],
      alt: "Two long, narrow rounds around the Sun, which does not sit in the middle but near one end. A dot marks the place nearest to the Sun on each. The second round has turned a little, so its dot lies farther on, in the direction in which the planet runs.",
    } },
    { kind: "ask", question: "An experiment, repeated carefully by many people, disagrees with a famous theory. What should change?", answer: 1, options: [
      { text: "The experiment, because the theory is famous", why: "Fame is not evidence. If careful tests keep disagreeing, the theory is wrong or incomplete." },
      { text: "The theory", why: "Right. It may still be useful in many cases, but it needs a limit or a replacement." },
      { text: "Nothing, both can be right", why: "They make different claims about the same event, so they cannot both be right." },
    ] },
    { kind: "read", title: "Fewer and fewer rules", body: [
      "Look around a kitchen at breakfast. The kettle hisses, the toast turns brown, sunlight falls on the table, a magnet holds a note on the fridge. Each seems to need a science of its own: heat, sound, chemistry, light, magnets. Physics has moved forward by discovering that some of these are the same thing seen from different sides.",
      "Heat turned out to be the motion of atoms. Sound is also motion of atoms, passed along in step. Electricity and magnetism turned out to be two faces of one thing, and light is a wave of that same thing. The first hint was small: switch on the current in a wire, and a compass needle beside it turns. Chemistry turned out to be the behavior of electrons in atoms. You saw some of it in the last lesson, when sodium gave an electron to chlorine.",
      "Will it all come down to one rule in the end? Nobody knows. It is a hope that has paid off many times, not a promise. Gravity, for one, has so far refused to join the others.",
    ] },
    { kind: "read", title: "The picture around 1900", body: [
      "Here is how the world looked to physicists before quantum physics. Space is like an endless empty room, with three directions to move in. Time is like one great clock, ticking the same for everybody. In the room there are particles, the atoms. There are about ninety kinds in nature.",
    ] },
    { kind: "read", title: "What the particles do", body: [
      "Particles have inertia: left alone, a moving particle keeps going in a straight line at the same speed. That may sound wrong, because a ball on the grass soon stops. But that ball is not left alone. The grass rubs against it all the time. On a smooth floor it rolls much farther, and a puck on ice hardly slows down at all. If nothing rubbed, nothing would stop it.",
      "To change that motion takes a force. One kind of force, complicated and reaching only across tiny distances, holds atoms together in lumps. It is the one you saw in the first graph of the last lesson. The other is gravity, which reaches across all of space. It weakens with distance in a simple way: twice as far apart, one quarter of the pull.",
    ] },
    { kind: "read", title: "Why a quarter and not a half?", body: [
      "Think of a can of spray paint. Hold it in front of a wall and press for one second. You get a round spot. Now go twice as far away and press for one second again. The spot is twice as wide, and it is also twice as high. So the same paint covers 2 × 2 = 4 times the area, and each bit of the wall gets only a quarter of it. The sketch has square spots, because they are easier to count: the orange one fits four times into the blue one.",
      "Anything that spreads out evenly from one place thins out like this. The light of a lamp does. And gravity becomes weaker with distance by just the same rule.",
    ], sketch: { after: 1, kind: "spread", labels: { near: "once as far", far: "twice as far" } } },
    { kind: "ask", question: "Two stars drift apart until the distance between them is three times what it was. What happens to the pull of gravity between them?", answer: 0, options: [
      { text: "It drops to one ninth", why: "Right. Twice as far gives one quarter, which is 1 ÷ (2 × 2). Three times as far gives 1 ÷ (3 × 3). The pull goes as one over the distance squared." },
      { text: "It drops to one third", why: "That would be right if the pull simply shrank in step with distance. But at twice the distance it is a quarter, not a half." },
      { text: "It drops to zero, because they are too far apart", why: "Gravity gets weaker and weaker but never stops at some edge. It holds whole galaxies together." },
    ] },
    { kind: "read", title: "What the old picture explains", body: [
      "This picture already explains a lot. Take the air in your room. Its molecules drum on the walls, and that is pressure. If they all drift one way, it is wind. If they rush about in every direction at random, it is heat. If a squeeze is handed on from neighbor to neighbor, it is sound.",
      "But where does the complicated force between atoms come from?",
    ] },
    { kind: "read", title: "A force that hides itself", body: [
      "It comes from electricity. Like gravity, the electric force falls to a quarter at twice the distance, but it differs in two ways.",
      "First, there are two kinds of charge, called positive and negative. Like charges push each other away and unlike charges pull together: the arrows in the sketch are the forces, + stands for positive and − for negative. Gravity only pulls.",
      "And second, it is fantastically strong. Between two protons (the positive particles in the middle of atoms, which we meet in a moment), the electric push is about a million million million million million million times (10³⁶, a 1 followed by 36 zeros) as strong as their gravity. This is so at any distance, because both forces weaken in the same way.",
    ], sketch: {
      after: 2, kind: "free", shows: "Three pairs of charges",
      parts: [...twoCharges(1.3, ["+", "+"], true, "like"), ...twoCharges(0, ["−", "−"], true, "like"), ...twoCharges(-1.3, ["+", "−"], false, "unlike")],
      alt: "Three pairs of charges. Two plus charges push each other apart. Two minus charges push each other apart. A plus and a minus pull each other together.",
    } },
    { kind: "work", title: "Counting zeros", body: [
      "Numbers like 10³⁶ will come up all the time from now on, very large ones and very small ones. Nobody wants to write down 36 zeros. So let us learn to count them instead.",
    ], lines: [
      { do: "10⁸ = 100,000,000", why: "The small number says how many tens are multiplied with each other. That is also the number of zeros. So 3 × 10⁸ is 300,000,000." },
      { do: "10² × 10³ = 10⁵", why: "To multiply, add the small numbers: 2 + 3 = 5. Check it the long way: 100 × 1,000 = 100,000." },
      { do: "10⁵ ÷ 10² = 10³", why: "To divide, subtract the small numbers: 5 − 2 = 3. The long way: 100,000 ÷ 100 = 1,000.", ask: "What do we have to do with the small numbers when we divide?" },
      { do: "10² ÷ 10³ = 10⁻¹ = 0.1", why: "Now the second number is larger. The rule still works, and gives 2 − 3 = −1. The long way: 100 ÷ 1,000 is one tenth. So a minus sign up there means “one divided by”. 10⁻¹ is 1 ÷ 10." },
      { do: "10⁻⁹ = 1 ÷ 1,000,000,000", why: "One billionth, in the same way. A nanometer is a billionth of a meter, so it is 10⁻⁹ meters." },
    ], end: "Multiply: add the powers. Divide: subtract them. That is all you need for the largest and the smallest numbers in the world." },
    { kind: "read", title: "Why nobody feels it", body: [
      "If electricity is so strong, why do we not notice it all the time? Because ordinary matter holds equal amounts of both charges, mixed so finely that from outside the pulls and pushes cancel.",
      "How exact is the balance? Suppose you held two 1 kg lumps of copper a meter apart and could remove just one electron in every billion from each. They would push apart with a force equal to the weight of about 1,800 tonnes. That is 1,800 small cars. Since nothing of the kind ever happens, the balance in ordinary things must be nearly perfect.",
    ] },
    { kind: "work", title: "Going deeper: one electron in a billion", body: [
      "Where do the 1,800 tonnes come from? We need two numbers that others have measured. In 1 kg of copper there are 2.75 × 10²⁶ electrons. And two charges, each as large as that of one electron, push on each other with 2.3 × 10⁻²⁸ newtons when they are 1 meter apart.",
    ], lines: [
      { do: "2.75 × 10²⁶ ÷ 10⁹ = 2.75 × 10¹⁷", why: "A billion is 10⁹, and 26 − 9 = 17. So many electrons are missing in each lump, and just as many positive charges are left without a partner.", ask: "One electron in every billion is taken away. How many is that?" },
      { do: "2.75 × 10¹⁷ × 2.75 × 10¹⁷ = 7.56 × 10³⁴ pushes", why: "Each lonely charge in one lump pushes on each one in the other lump. So we multiply. 2.75 × 2.75 is about 7.56, and 17 + 17 = 34." },
      { do: "7.56 × 10³⁴ × 2.3 × 10⁻²⁸ = 17.4 × 10⁶ newtons", why: "The number of pushes times the strength of one. 7.56 × 2.3 is about 17.4. The powers add up with the minus sign too: 34 − 28 = 6. So it is 17.4 million newtons." },
      { do: "17.4 million ÷ 9.8 = 1.8 million kg", why: "How heavy is a thing that weighs so much? One kilogram weighs 9.8 newtons. (In the last lesson we rounded that to 10.) And 1.8 million kilograms are 1,800 tonnes." },
    ], end: "All this comes from one electron in a billion. The other 999,999,999 still have their partners, and they cancel." },
    { kind: "work", title: "What is left over between atoms", body: [
      "When two atoms come very close, the canceling is no longer perfect, because the charges in one are at slightly different distances from the charges in the other. How does that leave a force?",
      "Take easy numbers. Opposite a minus charge sits a pair that is neutral as a whole: a plus at distance 1, and a minus just behind it, at distance 1.1. Let the force between two charges at distance 1 be 1. The arrows in the sketch will be the forces on the single minus at the left.",
    ], sketch: {
      after: 2, kind: "free", shows: "One charge, and beside it a pair that is neutral as a whole",
      parts: [
        { dot: [0, 0], sign: "−", name: "alone" }, { dot: [1, 0], sign: "+", size: 0.95, name: "plus" }, { dot: [1.1, 0], sign: "−", size: 0.95, name: "minus" }, { span: [[0, 0], [1, 0]], away: 26, label: "distance 1", side: "above", name: "plus" }, { span: [[0, 0], [1.1, 0]], away: 62, label: "distance 1.1", side: "above", name: "minus" },
        { arrow: [[0, -0.2], [0.9, -0.2]], is: 1, label: "pull 1", side: "above", tone: "orange", name: "pull" }, { arrow: [[0.9, -0.36], [0.153, -0.36]], is: 0.83, label: "push 0.83", side: "below", tone: "blue", name: "push" }, { arrow: [[0, -0.36], [0.153, -0.36]], is: 0.17, label: "0.17", side: "below", tone: "purple", name: "rest" },
      ],
      alt: "A minus charge on the left. To the right of it, at distance 1, a plus, and just behind that, at distance 1.1, a minus. Below, three arrows show the forces on the first charge: a pull of 1 to the right, a push of 0.83 back to the left, and the pull of 0.17 to the right that is left over.",
    }, lines: [
      { do: "Pull of the plus: 1. Push of the minus: 1 ÷ (1.1 × 1.1) = 0.83", why: "The minus is a little farther away, so it is a little weaker. Twice as far would divide by 2 × 2, so 1.1 times as far divides by 1.1 × 1.1 = 1.21.", point: ["+pull", "+push", "alone", "plus", "minus"] },
      { do: "1 − 0.83 = 0.17: a pull is left over", why: "The pair is neutral, and still it pulls, because the unlike charge happens to be nearer.", point: ["alone", "pull", "push", "+rest"] },
      { do: "Ten times as far: 0.0100 − 0.0098 = 0.0002", why: "Now the distances are 10 and 10.1. The pull is 1 ÷ (10 × 10) = 0.0100, and the push is 1 ÷ (10.1 × 10.1) = 0.0098.", ask: "Move the pair to ten times the distance. Will more be left over, or less?" },
      { do: "What is left over is more than 800 times weaker", why: "A single charge became only 100 times weaker. But seen from far away, the plus and the minus are at almost the same distance, and so they cancel almost perfectly. In real atoms both sides are such mixtures, and the leftover fades even faster." },
    ], end: "That is why the force between atoms reaches only across tiny distances, although electricity itself reaches across space. The electrons also shift a little in answer to their new neighbors. What is left over is the complicated force that makes atoms cling. To get its exact size you need the quantum rules that come later in this lesson." },
    { kind: "ask", question: "Two apples lie side by side. Both are full of electric charge. Why don't they fly together or apart?", answer: 2, options: [
      { text: "Electric forces reach only across tiny distances", why: "They reach just as far as gravity does, weakening in the same way. Something else is going on." },
      { text: "Electric forces are weaker than gravity", why: "Particle for particle they are about 10³⁶ times stronger. If the charges were not balanced, the apples would shoot across the room." },
      { text: "Each holds equal positive and negative charge, so pushes and pulls cancel", why: "Right. The balance is so exact that only gravity is left between them, and that is too weak to notice." },
    ] },
    { kind: "read", title: "Inside the atom", body: [
      "An atom has a tiny core, the nucleus, with positive charge and nearly all the mass. Around it are light, negative electrons. The nucleus is built from two kinds of particle: protons, which are positive, and neutrons, which have no charge. Each is about 1,840 times as heavy as an electron.",
      "Take carbon, the atom in the sketch, with 6 protons (orange) and 6 neutrons (gray) in its nucleus and 6 electrons around it. The nucleus is as heavy as 12 × 1,840 = 22,080 electrons, so the 6 real ones are less than a thousandth of the whole atom.",
      "A normal atom has as many electrons as protons. Then the charges balance. That number, from 1 for hydrogen and 6 for carbon to 92 for uranium, decides nearly everything the atom does in chemistry, because when atoms meet it is their electrons that meet. Neutrons add weight but hardly change the chemistry.",
    ], sketch: {
      after: 2, kind: "free", shows: "A carbon atom", rough: "The nucleus is drawn more than 20,000 times too large. In true size you could not see it.", parts: CARBON,
      alt: "A carbon atom. In the middle is a tight cluster of twelve particles, six protons with a plus sign and six neutrons without a sign. Around it, far out, are six electrons with a minus sign, spread through a round space.",
    } },
    { kind: "read", title: "Mostly empty", body: [
      "The nucleus is about 100,000 times smaller across than the atom.",
      "How can anyone know that? By shooting at it. Around 1910 fast, tiny particles were fired at a very thin sheet of gold. Nearly all of them flew through as if nothing were there, like the blue arrows in the sketch. But now and then one bounced straight back, like the purple one. So there is something hard and heavy in there, and it is so small that it is hardly ever hit. From how seldom that happens you can work out its size.",
    ], sketch: {
      after: 2, kind: "free", shows: "Fast particles that meet a thin sheet of gold", rough: "Even these dots are far too large.",
      parts: [...GOLD, ...[2.3, 1.15, 0, -1.73].map((y): Part => ({ arrow: [[-3.2, y], [5.4, y]], tone: "blue", weight: "thin", name: "through" })), { arrow: [[-3.2, -0.76], [1, -0.76], [1, -0.97], [-3.2, -0.97]], tone: "purple", name: "back" }],
      alt: "A thin sheet of gold, three layers of atoms, each a wide circle with a tiny dot in the middle, its nucleus. Four fast particles fly straight through the circles. One hits a dot and bounces straight back.",
    } },
    { kind: "number", question: "Suppose the nucleus were as big as a football, 22 cm across. How far across would the whole atom be, in kilometers?", answer: 22, unit: "km", hint: "Multiply 22 cm by 100,000 to get centimeters. There are 100,000 centimeters in a kilometer.", why: "22 cm × 100,000 = 2,200,000 cm = 22 km. A football in the middle of a city, and a few electrons out to the edge of town." },
    { kind: "read", title: "Fields: how a charge reaches across space", body: [
      "How does one charge know another is there? Here is a better way to think than “push from a distance”. A charge changes the space around it. We call that change a field. Another charge placed there feels the field at its own spot. So there are two rules: how charges make fields, and how fields push charges.",
      "Think of a weather map with many small arrows. Each arrow tells how hard the wind blows at that spot, and which way. You can draw a field in the same way. Put a small charge at some spot, see how hard it is pushed and which way, and draw that as an arrow. Then go on to the next spot. All the arrows together are the field. The sketch shows the field of one positive charge: every arrow points away from it, and the farther out, the shorter they get. The wind blows whether or not somebody stands in it, and the field is there whether or not a second charge feels it.",
    ], sketch: { after: 2, kind: "charges", charges: [{ q: 1, at: [0, 0] }], show: "arrows", rough: "In truth the arrows shrink even faster: at twice the distance to a quarter." } },
    { kind: "read", title: "Two kinds of field", body: [
      "A charge at rest makes an electric field. A moving charge makes a second kind as well, the magnetic field, and that one pushes only on other moving charges.",
      "Charges that move along together are called a current. The current in a wire is a stream of electrons, and that is why the compass needle turned. But what about an iron magnet, with no wire and no battery? An iron magnet gets its field from the electrons in its atoms, which act like tiny loops of current. In the sketch each loop has an arrow for its field. In most materials these loops point every way, and their fields cancel. In a magnet very many of them point the same way, and their fields add up.",
    ], sketch: {
      after: 2, kind: "pair", names: ["Most materials", "A magnet"], left: loops([0, 210, 90, 300, 120, 240, 30, 180, 330, 60, 270, 150]), right: loops(Array(12).fill(90)),
      alt: "Two pictures of twelve small loops of current, each with an arrow for its magnetic field. In most materials the arrows point every way. In a magnet they all point the same way.",
    } },
    { kind: "read", title: "The field has a life of its own", body: [
      "Why bother with fields, if in the end one charge pushes another? Because the field has a life of its own. Think of a spider waiting at the edge of its web. A fly lands on the far side, and a moment later the spider knows, because a tremble ran through the threads.",
      "Shake a charge, and a ripple in the electric field, together with a magnetic one, runs outward at 300,000 kilometers a second. That is very fast, but it is not at once. Shake a charge here, and a charge on the Moon feels nothing for more than a second. In that second the shake is on its way, no longer here and not yet there. It is the orange ring in the sketch. Something real is traveling between the two charges.",
    ], sketch: {
      after: 2, kind: "free", shows: "A shaken charge, the ripple that runs away from it, and the Moon", rough: "The distances are right. The charge and the Moon are drawn far too large.",
      parts: [
        ...[2.86, 3, 3.14].map((r): Part => ({ circle: [0, 0], r, tone: "orange", weight: r === 3 ? "normal" : "thin", name: "ring" })), { arrow: [[0.45, 0], [2.7, 0]], weight: "thin", label: "1 second", side: "above", name: "ring" },
        { dot: [0, 0], sign: "+", size: 1.3, name: "charge" }, { arrow: [[0, 0.5], [0, 0.95]], both: true, weight: "thin", tone: "blue", name: "charge" }, { thing: "moon", at: [3.84, 0], size: 0.7, label: "Moon", side: "below", name: "moon" },
      ],
      alt: "A charge in the middle of a ring. The ring is the shake one second later, 300,000 kilometers out on all sides. The Moon stands farther away, at 384,000 kilometers, and the ring has not reached it yet.",
    } },
    { kind: "try", title: "A ripple in the field", body: [
      "Here is such a wave, frozen at one moment. Along the bottom is the distance, in meters. The height of a curve tells how strong the field is there. Below zero it points the other way.",
      "Frequency is how many times a second the charge was shaken. One million times a second is 1 MHz. The distance from one crest to the next is the wavelength. Change the frequency, then move time forward.",
    ], demo: { plot: "emwave" },
      saw: "The electric and magnetic parts rise and fall together. As time passes the whole pattern slides along. Shake faster and the crests are closer together, because every wave of this kind travels at the same speed." },
    { kind: "work", title: "How long is one wave?", body: [
      "Faster shaking makes shorter waves. How short exactly? Work one through. An FM station shakes its electrons 100 million times a second, which is 10⁸. The ripples run away from it at the speed of light, 300 million meters a second. How far is it from one crest to the next?",
    ], lines: [
      { do: "After 1 second: 100 million crests on 300 million meters", why: "One crest left with every shake, and the first of them has come 300 million meters by now. That is what the speed means." },
      { do: "300 million ÷ 100 million = 3 meters", why: "The crests are spread evenly, so each has 3 meters to itself. That is the wavelength. (In powers of ten: 3 × 10⁸ ÷ 10⁸ = 3.)", ask: "All these crests share the 300 million meters. How far is it from one to the next?" },
      { do: "wavelength = speed ÷ frequency", why: "We divided the distance covered in one second by the number of crests sent out in one second. So the rule holds for every kind of wave." },
      { do: "AM: 3 × 10⁸ ÷ 10⁶ = 3 × 10² = 300 meters", why: "An AM station shakes its electrons only about 10⁶ times a second. The speed is the same, 3 × 10⁸ meters a second. To divide powers of ten, just subtract: 10⁸ ÷ 10⁶ = 10², which is 100." },
      { do: "At 10⁹: 3 × 10⁸ ÷ 10⁹ = 3 × 10⁻¹ = 0.3 meters", why: "If the second power is larger, the answer is small: 8 − 9 = −1, and 10⁻¹ is 1 ÷ 10, or 0.1." },
    ], end: "In empty space the speed is always that of light, so the wavelength depends on nothing but the frequency: ten times as many shakes, a wave ten times shorter." },
    { kind: "read", title: "One family of waves", body: [
      "Now go up in frequency and meet the family. In the sketch each step up means ten times as many shakes. Around 10⁶ shakes a second is AM radio, around 10⁸ FM radio, around 10¹⁰ radar. Heat rays from a warm wall are near 3 × 10¹³. Then comes a narrow window, from 4 × 10¹⁴ (red) to 8 × 10¹⁴ (violet), that our eyes can see: the thin orange band. Beyond it are ultraviolet, X-rays near 10¹⁸, and gamma rays from nuclei near 10²⁰ and above.",
      "Take green light, near 6 × 10¹⁴. Our rule gives 3 × 10⁸ ÷ (6 × 10¹⁴) = 0.5 × 10⁻⁶ meters for its wave, because 3 ÷ 6 is 0.5 and 8 − 14 is −6. That is half a thousandth of a millimeter.",
      "Radio, light and X-rays seem like different things. They are one thing, shaken at different rates. They seem different because different things answer to them: an antenna of a meter or two to FM waves, and the molecules in our eyes only to that narrow window.",
    ], sketch: {
      after: 1, kind: "free", shows: "The family of waves, one above the other", parts: FREQUENCIES,
      alt: "An upright line of frequencies, ten times as many shakes a second with each step up. From the bottom: AM radio at 10 to the 6, FM radio at 10 to the 8, radar at 10 to the 10, a warm wall at 3 times 10 to the 13, then a narrow band for the light we see, X-rays at 10 to the 18, gamma rays at 10 to the 20.",
    } },
    { kind: "read", title: "No end to the family", body: [
      "Nobody has found an end to the family.",
      "At the slow side, the field around the wires in your wall shakes 60 times a second (50 in many countries). By our rule one such wave would be 300 million ÷ 60 = 5 million meters long. That is 5,000 km, farther than from New York to Los Angeles.",
      "At the fast side, gamma rays from space have been caught at more than 10²⁹.",
    ] },
    { kind: "number", question: "A wireless router shakes its field 2.4 billion times a second (2.4 × 10⁹). With a speed of 3 × 10⁸ m/s, how long is one wave, in centimeters?", answer: 12.5, unit: "cm", hint: "Divide speed by frequency to get meters: 3 ÷ 2.4 first, then the powers of ten. Multiply by 100 for centimeters.", why: "3 ÷ 2.4 = 1.25, and 10⁸ ÷ 10⁹ = 0.1. That gives 0.125 m, which is 12.5 cm. About the width of a hand." },
    { kind: "read", title: "Space bends, and small things follow other rules", body: [
      "In the early 1900s this neat picture broke in two places. First the empty room and its clock. Einstein found that time does not flow the same for everybody, that space and time are parts of one thing, and that gravity is a bending of it. Later lessons show why.",
      "Then the particles. For things the size of a ball, the older rules work beautifully. For atoms they fail completely. Very small things behave partly like waves and partly like particles, and really like neither. The rules for them are called quantum mechanics.",
    ] },
    { kind: "read", title: "Place and motion cannot both be exact", body: [
      "One of those rules is the uncertainty principle. It is about two things, position and momentum. Position is the place where a particle is. Momentum is mass times velocity, and velocity is speed in a certain direction. So momentum tells how much motion there is and which way it goes. A truck has more of it than a bicycle at the same speed.",
      "You cannot have a particle with both an exact position and an exact momentum. What does “not exact” mean? Prepare the same particle in the same way a thousand times, and measure each time where it is. The results are scattered.",
      "In the sketch every dot is one result, and it stands farther right where the particle was found farther right. (Up and down mean nothing here.) The hill below shows how many there are at each place. How widely they are scattered is the spread in position, written Δx. (Δ is the Greek letter delta.) The spread in momentum is written Δp.",
    ], sketch: {
      after: 2, kind: "dots", count: 420, across: "exp(-x^2 / 2)",
      also: [{ line: [[0, -4.8], [0, -3.2]], dash: true, tone: "quiet", name: "Δx" }, { arrow: [[0, -3.83], [1.53, -3.83]], both: true, weight: "thin", tone: "purple", label: "Δx", side: "above", name: "Δx" }],
      alt: "Several hundred dots, each one a result. From left to right they stand where the particle was found: close together in the middle, rare farther out. The hill below shows how many there are at each place. An arrow from the middle of the hill to its flank is marked Δx.",
    } },
    { kind: "read", title: "The smallest spread there is", body: [
      "Now the rule. In symbols, Δx × Δp is at least ħ/2. Read it so: the spread in position, times the spread in momentum, can never be smaller than a certain tiny number. So if one of them is very small, the other has to be large.",
      "(ħ, said “h-bar”, is about 10⁻³⁴ in standard units: a decimal point, 33 zeros, and then a 1. Standard units are meters, kilograms and seconds.)",
      "That is not a fault in our tools. It is how nature is.",
    ] },
    { kind: "work", title: "Count the crests", body: [
      "Why should nature be like that? Shoot electrons through a crystal, and they make a pattern of spots, just as X-rays do. So something about an electron is a wave. And the faster it goes, the closer together the crests: twice the momentum, twice as many crests in each meter.",
      "So to know the momentum, we have to count crests. Let us try it on a long wave and on a short one.",
    ], sketch: {
      after: 2, kind: "free", shows: "A long and a short train of waves",
      parts: [
        { line: Array.from({ length: 641 }, (_, i): Place => [i / 64, 2.6 + 0.62 * along(22.5 * i - 180) * Math.exp(-((Math.abs(i / 64 - 5) / 4.85) ** 10))]), weight: "thin", tone: "blue", name: "long" }, { span: [[0, 1.55], [10, 1.55]], label: "10 m", side: "below", name: "long" },
        { curve: "-0.6 + 0.62 cos(8 pi (x - 0.125)) exp(-((x - 5) / 0.45)^4)", from: 4.4, to: 5.6, weight: "thin", tone: "orange", name: "short" }, { span: [[4.5, -1.6], [5.5, -1.6]], label: "1 m", side: "below", name: "short" },
      ],
      alt: "Two trains of waves with the same distance from crest to crest. The long one is 10 meters long and has 40 crests. The short one is 1 meter long and has 4. Both fade away at their ends.",
    }, lines: [
      { do: "Long train: 40 crests on 10 meters", why: "Think of a train of waves, 10 meters long, like the blue one. 40 ÷ 10 makes 4 crests for each meter.", point: ["long"] },
      { do: "But is it 40? Perhaps 39 or 41", why: "The train fades away at both ends, and nobody can say whether one more faint crest should count. So we are unsure by about 1 crest.", point: ["long"] },
      { do: "1 ÷ 10 = 0.1 crests per meter in doubt", why: "The one crest in doubt is shared by 10 meters. So there are between 3.9 and 4.1 for each meter. That is quite exact.", point: ["long"] },
      { do: "Short train: 4 crests on 1 meter, and 1 in doubt", why: "Again one crest is in doubt, but now it falls on a single meter. There could be anything from 3 to 5.", ask: "Now the train is only 1 meter long and has 4 crests. How sure can we be?", point: ["+short"] },
      { do: "10 × 0.1 = 1 and 1 × 1 = 1", why: "Multiply the length of the train by the doubt about the crests per meter. It comes out the same both times. Make the train ten times shorter, and the doubt becomes ten times larger.", point: ["long", "short"] },
    ], end: "That is the uncertainty principle. The particle is somewhere in the train, so the length of the train is the spread in position, and the doubt about the crests is the spread in momentum. A wave cannot be short and also have a clear number of crests per meter. No better tool will change that. (Our count was rough. Worked out exactly, the smallest product of the two spreads is the ħ/2 of our rule.)" },
    { kind: "try", title: "Squeeze a wave", body: ["This graph shows a particle as a short train of waves. The particle may be found wherever the wave is large. The number of crests per meter tells its momentum. Make the train shorter to pin down the position, and watch the smallest spread in momentum. (The momentum is counted in units of ħ, so the product to look for is one half.)"], demo: { plot: "packet" },
      saw: "Pin down the position and the momentum gets vaguer, by just enough to keep the product the same. A very short train has too few crests for you to say what its wavelength is. This also settles a puzzle from the first lesson: why atoms keep jiggling even at absolute zero. An atom standing perfectly still at one exact spot would have an exact position and an exact momentum, and that is not allowed." },
    { kind: "read", title: "An electron in a small space", body: [
      "Here is a puzzle the old rules could not solve. The electron is pulled toward the nucleus. Why does it not fall in? The uncertainty principle has the answer.",
      "Shut the electron up in a smaller and smaller space. Its position gets sharper, so the spread in its momentum must grow. And a large spread in momentum means that the electron moves fast. It cannot sit still there. In a space as small as an atom it has a speed of about a million meters a second.",
      "What does that cost? In half the space the smallest spread in momentum is twice as large, so the electron moves about twice as fast. And energy of motion goes with the speed times itself. (A car at twice the speed needs four times the distance to brake.) So half the space costs 2 × 2 = 4 times the energy. The price of squeezing goes up steeply. Is it enough to stop the fall?",
    ] },
    { kind: "work", title: "Going deeper: how fast is an electron in an atom?", body: [
      "Where do the million meters a second come from? Say that the position of the electron is spread over Δx = 5 × 10⁻¹¹ meters. That is 0.05 nanometers, about the size of a hydrogen atom. And ħ is about 10⁻³⁴.",
    ], lines: [
      { do: "Δp = ħ ÷ (2 × Δx)", why: "The rule says that Δx × Δp is at least ħ/2. Divide by Δx, and you have the smallest Δp that is allowed." },
      { do: "2 × 5 × 10⁻¹¹ = 10⁻¹⁰", why: "2 × 5 = 10. And 10 × 10⁻¹¹ is 10⁻¹⁰, because 1 − 11 = −10." },
      { do: "Δp = 10⁻³⁴ ÷ 10⁻¹⁰ = 10⁻²⁴", why: "To divide, subtract the powers. Taking away −10 is the same as adding 10: −34 + 10 = −24." },
      { do: "10⁻²⁴ ÷ 10⁻³⁰ = 10⁶ meters a second", why: "Momentum is mass times velocity. So divide it by the mass, and you have the velocity. An electron has a mass of about 10⁻³⁰ kg, and −24 + 30 = 6." },
    ], end: "So this is what it costs to be in so small a place: a million meters a second, with nothing pushing it." },
    { kind: "read", title: "Two energies in a contest", body: [
      "An atom of hydrogen has only one electron, so it is the best one to try. The next graph shows two energies of this electron for every size that the atom might have.",
      "One is the energy of motion. The smaller the atom, the higher it gets.",
      "The other is the electric energy. It is like the energy of a stone near a deep hole. Beside the hole we call it zero. The deeper the stone falls, the further its energy goes below zero, and that much work you must do to get it out again. In the same way the electric energy is zero when the electron is far away, and it goes below zero as the electron comes close to the nucleus. At half the distance it is twice as far below zero.",
      "The third curve is the total of the two. A stone rolls down until it lies at the lowest place. In the same way an atom gives energy away until its total is as low as it can be. So hydrogen takes the size where the third curve is lowest.",
    ] },
    { kind: "try", title: "Why atoms do not collapse", body: ["Squeezed into a tiny space, the electron would have a sharp position, so a large spread in momentum, and that means fast motion and high energy. The graph shows both effects for hydrogen. Find the size with the lowest total energy. (An electronvolt, eV, is the energy an electron gains from 1 volt.)"], demo: { plot: "atomsize" },
      saw: "The electric energy drops as the atom shrinks, but the energy of motion climbs faster. The total is lowest at about 0.053 nanometers. That is close to the typical distance of the electron from the nucleus in a real hydrogen atom, and the energy there, 13.6 eV below zero, is just what it takes to pull the electron away." },
    { kind: "work", title: "Going deeper: why the total has a lowest point", body: ["Halving the size makes the energy of motion 4 times as large and the electric energy only twice. Let us see with three sizes what comes of that: the best one, half of it, and twice it. At the best size, 0.053 nanometers, the energy of motion is 13.6 eV and the electric energy is −27.2 eV."], lines: [
      { do: "Best size: 13.6 − 27.2 = −13.6 eV", why: "The two added up. The minus sign says that the electron is held: it takes 13.6 eV to pull it out." },
      { do: "Half the size: 4 × 13.6 = 54.4 eV of motion", why: "Half the space, twice the speed, four times the energy." },
      { do: "Half the size: 2 × (−27.2) = −54.4 eV electric", why: "Energy is force times the way over which it acts. At half the distance the force is 4 times as strong, but every way is half as long, and 4 × ½ = 2. So the electric energy only doubles, while the energy of motion is multiplied by 4." },
      { do: "Together: 54.4 − 54.4 = 0", why: "Zero is much higher than −13.6. The atom would have to be given energy to get so small. It never falls in by itself.", ask: "What is the total at half the size? Higher than −13.6, or lower?" },
      { do: "Twice the size: 3.4 − 13.6 = −10.2 eV", why: "Now the motion has only a quarter, 13.6 ÷ 4 = 3.4, and the electric energy only half, −13.6. The total is higher than −13.6 again." },
    ], end: "Smaller costs energy and larger costs energy. So the atom keeps its size, and nothing else is needed to hold the electron up." },
    { kind: "read", title: "Why your feet do not sink through the floor", body: [
      "Atoms are mostly empty. So why do your feet not sink through the floor? What we just found is part of the reason: squeezed electrons resist. Press two atoms together, and their electrons have less room. So they must move faster, and that costs energy.",
      "The other part is a second quantum rule, that no two electrons can be in exactly the same state. The electrons in your shoe cannot move in with those in the floor. Their places are taken. This is the wall that you saw in the graph of the force between two atoms.",
    ] },
    { kind: "ask", question: "Why don't we notice quantum effects when we throw a ball?", answer: 2, options: [
      { text: "Quantum rules do not apply to balls", why: "They do apply. They just give the same answer as the everyday rules to incredible precision." },
      { text: "Balls move too fast", why: "Speed is not the reason. A ball at rest shows no visible quantum fuzziness either." },
      { text: "The ball is so heavy that the uncertainty is far too small to see", why: "Right. Know where a 0.2 kg ball is to a thousandth of a millimeter, and its speed need only be uncertain by about 10⁻²⁸ m/s. In the whole age of the universe that shifts it by the width of an atom." },
    ] },
    { kind: "read", title: "Only the chances", body: [
      "Quantum mechanics brought an even bigger shock. Shine light on a window. About 4% bounces back from the front surface and the rest goes in. That is easy to picture with a wave.",
      "Now make the light so faint that it arrives in single lumps. It does arrive in lumps, called photons. You can hear them. A very good light detector makes a click for each. Make the light fainter still, and the clicks do not get softer. They only come less often.",
      "So what does the window do with a single lump? You never get 4% of a photon, for there is no such thing as a small click. Each one either bounces or goes in: it takes one of the two dotted ways in the sketch, and takes it whole.",
    ], sketch: {
      after: 3, kind: "free", shows: "One photon at the front of a sheet of glass",
      parts: [
        { line: [[0, -2], [0, 2.1], [4.2, 2.1], [4.2, -2]], closed: true, fill: true, tone: "blue", weight: "thin", name: "glass" }, { text: "glass", at: [2.1, 1.55], name: "glass" }, { wave: [[-4.2, 1.6], [-0.08, 0.05]], tip: true, tone: "gold", label: "one photon", side: "above", name: "photon" },
        { arrow: [[-0.12, -0.1], [-3.3, -1.3]], dash: true, tone: "purple", label: "4 in 100", side: "below", name: "back" }, { arrow: [[0.12, -0.03], [3.7, -0.9]], dash: true, tone: "orange", label: "96 in 100", side: "above", name: "in" },
      ],
      alt: "A photon flies toward the front of a sheet of glass. From there two dotted ways lead on: one back, marked 4 in 100, and one into the glass, marked 96 in 100.",
    } },
    { kind: "read", title: "How big is a lump?", body: [
      "Each photon carries an energy h × f: a fixed number h times the frequency. In electronvolts, h is 4.1 × 10⁻¹⁵ for each shake a second. (The ħ from before is this same h, divided by 6.28.)",
      "Red light has 4 × 10¹⁴ shakes a second. So one red photon has 4.1 × 10⁻¹⁵ × 4 × 10¹⁴ = 1.6 eV. An FM wave shakes only 10⁸ times a second, and its photon has 0.0000004 eV. A gamma ray at 10²⁰ has 410,000 eV in one lump.",
      "So waves come in lumps, and particles have waves. The higher the frequency, the bigger each lump, which is why gamma rays seem like particles and radio seems like waves. A single gamma photon is enough to set off a counter. The photons of a radio station are so tiny and so many that you never notice the single ones, just as you do not feel the single molecules in the wind.",
    ] },
    { kind: "read", title: "Nothing decides it beforehand", body: [
      "Back to the photon at the window. Will it bounce or go in? As far as anyone can tell, nothing decides it beforehand. Prepare two photons in exactly the same way, and one may bounce while the other goes in. We can only give the chances, and those we can work out extremely well.",
      "Many thinkers had taken it for granted that equal causes give equal effects, and that without this there could be no science. For single photons it is not so. Science goes on all the same, because the chances themselves follow exact laws. Send in a million photons, and very nearly 40,000 come back, every time you try.",
    ] },
    { kind: "ask", question: "Quantum mechanics says a certain photon has a 4% chance of bouncing off a window. What does that mean?", answer: 0, options: [
      { text: "Of many identical photons, about 4 in 100 will bounce, and nobody can say which", why: "Right. The prediction is about the crowd. For a single photon there is only a chance." },
      { text: "4% of the photon bounces and 96% goes through", why: "A detector never finds part of a photon. It finds a whole one or none." },
      { text: "The photon already knows, and we lack the instruments to find out", why: "A natural guess, and Einstein hoped for something like it. But careful tests have ruled out the simple versions of this idea." },
    ] },
    { kind: "read", title: "Light meets matter", body: [
      "Put quantum rules together with electric fields, electrons and photons, and you get quantum electrodynamics. In principle it covers all of chemistry and nearly everything around you, except gravity and what happens inside nuclei. For electrons and light it needs only two numbers that have to be measured, the mass and the charge of the electron. Everything else can be worked out from there.",
      "Some of its predictions agree with experiment to better than one part in a billion. It is as if you had worked out the distance from New York to Los Angeles, about 4,000 kilometers, and were off by less than 4 millimeters.",
    ] },
    { kind: "read", title: "A partner for every particle", body: [
      "It also made a strange prediction: every particle has a partner of the same mass and opposite charge, an antiparticle. (A few with no charge, such as the photon, are their own partners.) The electron's partner, the positron, was found in 1932. When the two meet they vanish and become gamma rays. The charges cancel, minus one and plus one, and the mass of both turns into the energy of the gamma rays.",
      "Hospitals use this: a PET scanner finds a tumor by the gamma rays from positrons meeting electrons in the body. The patient gets a sugar with a few special atoms in it, which give off positrons. A tumor uses a lot of sugar, so especially many of them meet their electrons there. Each time two gamma rays fly off in opposite directions. The scanner, a ring around the patient as in the sketch, catches both and draws the line between them. Many such lines cross in the tumor.",
    ], sketch: {
      after: 2, kind: "free", shows: "A head in a ring of detectors, seen from above", parts: SCANNER,
      alt: "A head seen from above, inside a round ring of detectors. In the head is a tumor. Four pairs of gamma rays start in the tumor, and the two rays of a pair run in opposite directions to the ring. All four lines cross in the tumor.",
    } },
    { kind: "read", title: "What holds the nucleus together?", body: [
      "The protons in a nucleus push each other away, hard. They are all positive, and they sit extremely close together. So a stronger force must hold them, and the neutrons, together. It acts only over tiny distances, a few millionths of a millionth of a millimeter.",
      "It also explains the scale of nuclear energy: a changed nucleus gives out a million times the energy of a burning molecule, or more. A new molecule in a fire gives about 4 eV. A nucleus that changes gives several million eV. Stronger pull, bigger rush, more energy.",
      "But why does this force reach so short a way, when electricity reaches across space?",
    ] },
    { kind: "read", title: "Yukawa's idea", body: [
      "In 1935 Hideki Yukawa thought like this. Electric forces are carried by photons, which have no mass. (Such a particle can never sit still. It always goes at the speed of light.) How can they carry a force? Fields come in lumps, as you have seen, and when one charge pushes another, lumps of the field go from the one to the other. (How such a trade can also pull is worked out much later, in the lesson “Two states are everywhere”.)",
      "Perhaps the nuclear force is carried by a particle that has mass. By Einstein's E = m c² (energy is mass times the speed of light squared), making one costs energy. Where should it come from?",
      "The uncertainty principle has a version for energy and time, and roughly speaking it lets that energy be “borrowed”, but only briefly: the more you borrow, the sooner it must be back. Even at the speed of light the carrier cannot get far in so short a time. Read the sketch from the top down, and you have the whole thought. Photons have no mass, so the loan can be as small as you like, and then it can run as long as you like. That is why electricity reaches across space.",
    ], sketch: { after: 3, kind: "chain", steps: ["The carrier has mass", "Making it costs energy: a loan", "The loan must be back soon", "So the carrier cannot get far"], because: ["E = m c²", "much borrowed, little time", "nothing beats light"] } },
    { kind: "work", title: "How far can the carrier get?", body: ["Now put it in symbols. Let m be the mass of the carrier, and c the speed of light. We want its reach, the farthest it can get before the energy must be back."], lines: [
      { do: "Energy borrowed: m c²", why: "That is what it costs to make a particle of mass m." },
      { do: "Time: ħ ÷ (m c²)", why: "Energy times time is about ħ. That is the rule for borrowing. So the time is ħ divided by the energy. Twice the energy, half the time." },
      { do: "Distance: c × ħ ÷ (m c²)", why: "The distance covered is speed times time, and nothing goes faster than c.", ask: "How far does it get in that time, even at the speed of light?" },
      { do: "reach = ħ ÷ (m c)", why: "c² is c × c. One c above the line and one below it cancel, and one c is left below." },
    ], end: "In words, the heavier the carrier, the shorter the reach. Twice the mass, half the reach. And the lighter the carrier, the farther it gets. With no mass at all there is no limit, and that is the photon." },
    { kind: "read", title: "The rule in handy numbers", body: [
      "Physicists give the mass of a particle as an energy, in millions of electronvolts (MeV). They mean m c², the energy it takes to make one. An electron is 0.511 MeV and a proton 938 MeV.",
      "To use these numbers we write our rule a little differently. Multiply above and below by c. That changes nothing, and we get reach = ħ c ÷ (m c²). Now the mass in MeV stands below. And ħ c above is the same number for every particle. If we give the reach in units of 10⁻¹⁵ m, which is about the size of a proton, it is 197. So the rule is",
      "reach = 197 ÷ (mass in MeV)",
    ] },
    { kind: "read", title: "Going deeper: where the 197 comes from", body: [
      "ħ c is a product of two measured numbers. ħ is about 10⁻³⁴ in standard units. If we count energy in MeV instead, it is 6.58 × 10⁻²². And c, the speed of light, is 3.00 × 10⁸ meters a second.",
      "ħ c = 6.58 × 10⁻²² × 3.00 × 10⁸ = 19.7 × 10⁻¹⁴",
      "For 6.58 × 3.00 is 19.7, and −22 + 8 = −14. Our unit, 10⁻¹⁵ m, is ten times smaller than 10⁻¹⁴ m, so we need ten times as many of them: 19.7 × 10⁻¹⁴ = 197 × 10⁻¹⁵.",
    ] },
    { kind: "work", title: "Try it on particles you know", body: [
      "Could a proton carry the nuclear force? Or something as light as an electron?",
    ], lines: [
      { do: "As heavy as a proton: 197 ÷ 938 = 0.21 units", why: "It gets only a fifth of a unit far. That is too short to hold a nucleus together, because the protons and neutrons in it sit farther apart than that." },
      { do: "As light as an electron: 197 ÷ 0.511 = 386 units", why: "Far too long. Then the nuclear force would reach far out of the nucleus, and nobody has seen that.", ask: "And a carrier as light as an electron? Would the reach be longer or shorter?" },
      { do: "mass = 197 ÷ reach", why: "Now turn the rule around. Multiply both sides by the mass, and divide both by the reach. So whoever knows how far a force reaches can say how heavy its carrier is." },
    ], end: "The real one must lie in between: heavier than an electron, and lighter than a proton." },
    { kind: "number", question: "Do what Yukawa did. The nuclear force reaches about 1.4 × 10⁻¹⁵ m. What mass should its carrier have, in MeV?", answer: 140.7, unit: "MeV", hint: "If reach = 197 ÷ mass, then mass = 197 ÷ reach.", why: "197 ÷ 1.4 is about 141 MeV, some 275 times an electron. In 1947 such a particle was found in cosmic rays, the fast particles that rain on us from space. It is called the pion, and its mass is 140 MeV. The borrowing picture is rough, but the hint was good." },
    { kind: "read", title: "Too many particles", body: [
      "There was a twist. Ten years before the pion, another particle of nearly that mass had turned up, at 106 MeV, and many took it for Yukawa's. But it flew through nuclei almost without noticing them, so it could not be what holds them together. It was the muon, a heavy cousin of the electron, and nobody had asked for it.",
      "The pion was only the start of the real surprise. When physicists smashed nuclei together at higher and higher energy, unexpected particles came out, by the hundred. They had not been hiding inside. The energy of the crash had turned into new mass, by E = m c². Most live for less than a millionth of a second.",
      "What do you do with such a zoo? You sort it, as chemists once sorted the elements, and look for what never changes.",
    ] },
    { kind: "work", title: "What never changes", body: [
      "Some totals always balance, however violent the collision. Electric charge is one. So is the number of heavy particles of the proton's kind, called baryons, if you count each antiparticle as minus one. Protons and neutrons are baryons, and electrons are not.",
      "Let us check it on a real collision. Two fast protons crash, and out come three protons and one antiproton.",
    ], lines: [
      { do: "Charge: 1 + 1 = 2 before, and 1 + 1 + 1 − 1 = 2 after", why: "Each proton has charge +1, and the antiproton has the opposite charge, −1. The total has not changed." },
      { do: "Baryons: 1 + 1 = 2 before, and 1 + 1 + 1 − 1 = 2 after", why: "The antiproton counts as minus one, so the total is the same again. A crash with three protons alone at the end has never been seen.", ask: "Four heavy particles came out where two went in. Can the number of baryons still be the same?" },
      { do: "A lone proton: it stays", why: "Nothing can fall apart into something heavier, for where should the energy come from? So it would have to become lighter particles, and one of them would have to be a baryon. But the proton is the lightest of its kind, so there is nothing for it to turn into." },
    ], end: "That is why a lone proton has never been seen to fall apart. And this is the second way to test a rule, from the start of the lesson: you check the total, and you do not need to follow every move." },
    { kind: "read", title: "Strange particles and a gap in the pattern", body: [
      "Some of the new particles behaved oddly. They were made in an instant, but they took about ten million million times longer than that to fall apart. And they always came in pairs. So people guessed that there is a third total, besides charge and baryons, and named it strangeness. In a crash one particle gets +1 and the other −1, and together that is still zero. But one of them alone cannot get rid of its strangeness, so it has to wait.",
      "It does fall apart in the end, so the rule must have a gap. Strangeness is kept in the strong force's collisions, but not when particles slowly fall apart by themselves. Another, much weaker force does that.",
      "Laid out by charge and strangeness, the particles fall into neat patterns. One of them is the triangle in the sketch, with rows of four, three, two and one, like the pins in a bowling alley. It had an empty place, at the tip. In 1964 the missing particle turned up, with very nearly the mass that had been predicted.",
    ], sketch: {
      after: 3, kind: "free", shows: "Ten places in a triangle that stands on its tip",
      parts: [
        ...[[-1, 0, 1, 2], [-1, 0, 1], [-1, 0]].flatMap((row, j) => row.map((q, i): Part => ({ circle: [(i - (row.length - 1) / 2) * 1.35, -1.2 * j], r: 0.44, fill: true, weight: "thin", tone: q < 0 ? "blue" : q > 0 ? "orange" : "gold", label: q < 0 ? "−1" : q > 0 ? `+${q}` : "0", side: "in", name: "particles" }))),
        { circle: [0, -3.6], r: 0.44, dash: true, tone: "orange", label: "?", side: "in", name: "tip" }, ...["0", "−1", "−2", "−3"].map((text, j): Part => ({ text, at: [-3.7, -1.2 * j], name: "strangeness" })), { text: "strangeness", at: [-3.7, 0.95], name: "strangeness" }, { text: "charge in the balls", at: [0.6, 0.95], name: "charge" },
      ],
      alt: "Ten places in a triangle that stands on its tip. The top row has strangeness 0 and four particles with the charges −1, 0, +1 and +2. The next has strangeness −1 and three, with −1, 0 and +1. The next has strangeness −2 and two, with −1 and 0. The tip, with strangeness −3, is empty and marked with a question mark.",
    } },
    { kind: "read", title: "Three quarks", body: [
      "The patterns have a simple cause: most of these particles are built from a few smaller pieces called quarks. An “up” quark has charge +2/3, counted in proton charges, and a “down” quark has −1/3. A proton is two ups and one down: 2/3 + 2/3 − 1/3 = 1.",
      "And strangeness? A particle is strange if there is a third sort of quark in it, the “strange” quark, with charge −1/3. The particle at the tip of the triangle is made of three of them, as the sketch shows beside the proton. Its charge is −1/3 − 1/3 − 1/3 = −1, and that is what was found.",
    ], sketch: {
      after: 2, kind: "pair", names: ["Proton: +1", "At the tip: −1"], left: three("A proton", [["up", "+2/3", "orange"], ["up", "+2/3", "orange"], ["down", "−1/3", "blue"]]), right: three("The particle at the tip", [["strange", "−1/3", "purple"], ["strange", "−1/3", "purple"], ["strange", "−1/3", "purple"]]),
      alt: "The proton has charge +1. It holds two up quarks with +2/3 each and one down quark with −1/3. The particle at the tip of the triangle has charge −1. It holds three strange quarks with −1/3 each.",
    } },
    { kind: "read", title: "Pairs of quarks, and never one alone", body: [
      "Three quarks make a baryon. A quark together with an antiquark makes a meson, and the pion is one of those. Take an up quark and an antidown. The antidown has the opposite charge of a down, so +1/3, and 2/3 + 1/3 = 1. That is the positive pion.",
      "Nobody has ever caught a quark alone. The pull between two quarks does not get weaker as you draw them apart (the middle row of the sketch). So it takes more and more energy, until there is enough to make a new quark and a new antiquark (the last row). Then you hold two whole particles in your hands, and still no single quark.",
    ], sketch: {
      after: 2, kind: "free", shows: "A quark and an antiquark that are pulled apart, in three stages",
      parts: [
        ...couple(-0.7, 0.7, 2.6, "near"), { text: "quark", at: [-1.95, 2.6], name: "near" }, { text: "antiquark", at: [2.25, 2.6], name: "near" }, ...couple(-3, 3, 1.2, "far"), ...[-1, 1].map((side): Part => ({ arrow: [[side * 3.45, 1.2], [side * 4.4, 1.2]], weight: "thin", name: "far" })),
        ...couple(-3.4, -2, -0.2, "two"), ...couple(2, 3.4, -0.2, "two"), ...[-2, 2].map((x): Part => ({ text: "new", at: [x, -0.9], name: "new" })),
      ],
      alt: "Three stages. A quark and an antiquark close together, joined by a band. The same two drawn far apart, with the band stretched. Then the band has broken, and at the break a new antiquark and a new quark have appeared, so that there are two pairs.",
    } },
    { kind: "read", title: "The other family", body: [
      "The electron is not made of quarks. As far as anyone can tell, it is not made of anything smaller. It belongs to another family, the leptons, with heavier cousins such as the muon, and with neutrinos, which have almost no mass and pass through the Earth as if it were hardly there.",
      "So the matter around you needs only three things to be built. Up and down quarks make the protons and neutrons, those make the nuclei, and electrons fly around them.",
    ] },
    { kind: "ask", question: "A neutron has no electric charge. Which three quarks could it be made of?", answer: 1, options: [
      { text: "Two ups and one down", why: "That adds up to 2/3 + 2/3 − 1/3 = 1, which is the proton." },
      { text: "One up and two downs", why: "Right. 2/3 − 1/3 − 1/3 = 0. It holds charged pieces that cancel, and that is why a neutron, though neutral, acts like a tiny magnet." },
      { text: "None, because something neutral cannot hold charges", why: "Neutral means that the charges add up to zero, not that there are none. An atom is neutral in the same way." },
    ] },
    { kind: "read", title: "Four forces", body: [
      "So as far as we know, everything that happens comes from four basic forces.",
      "The strong force holds quarks and nuclei together. The electromagnetic force, about a hundred times weaker at that distance, holds atoms together and is behind touch, friction, light and chemistry. The other two are the weak force and gravity.",
    ] },
    { kind: "read", title: "The force that changes things", body: [
      "The weak force, about a million times weaker than the strong one, lets some nuclei change type, which helps the Sun shine. In the Sun single protons join into larger nuclei, and on the way some of them have to turn into neutrons. Only the weak force can do that.",
      "It is also why a neutron left alone falls apart, after about 15 minutes on average, into a proton, an electron and an antineutrino. (Check the charge: the neutron has 0, and the pieces have +1, −1 and 0.) Inside the neutron one of the down quarks turns into an up quark.",
      "No other force can change one sort of quark into another. So this is also how a strange particle gets rid of its strangeness in the end.",
    ] },
    { kind: "read", title: "The weakest one rules the sky", body: [
      "Gravity between two particles is weaker than all of these beyond imagination, about 10³⁸ times weaker than the strong force for two protons. (It is 10³⁶ times weaker than electricity, and that is 10² times weaker than the strong force. 36 + 2 = 38.)",
      "But it always adds up, so it rules planets and stars. The strong and the weak force do not reach beyond a nucleus. Electricity reaches far, but it has two kinds of charge, and in anything large they cancel. Gravity has only one kind, and it always pulls. Every atom of the Earth adds its little bit, and nothing takes any away.",
    ] },
    { kind: "work", title: "What carries the forces", body: [
      "Each force seems to have carriers. Electric and magnetic forces have the photon. The weak force has carriers over 80 times as heavy as a proton. What does Yukawa's rule say about them?",
    ], lines: [
      { do: "80 × 938 ≈ 75,000 MeV", why: "That is their mass, for a proton has 938 MeV." },
      { do: "197 ÷ 75,000 = 0.0026 units", why: "Our rule for the reach. It is hundreds of times smaller than a proton.", ask: "The pion gets 1.4 units far. How will it be with these carriers?" },
    ], end: "So the reach of the weak force is extremely short. Two particles hardly ever come so close, which is why it looks weak." },
    { kind: "read", title: "Gluons, pions and gravitons", body: [
      "Quarks are held by gluons. Gluons have no mass, but they pull on each other too, and so they stay together in a bundle instead of spreading out. The pull between protons and neutrons is what leaks out, much as the force between neutral atoms is what is left over from electricity. Yukawa's pion, a quark with an antiquark, carries the part of it that reaches farthest. (The theory of quarks and gluons is from 1973. Its sums are so hard that only in 2008 could computers get the mass of the proton out of it, to within a few percent.)",
      "Gravity may have a carrier too, the graviton. Ripples of gravity were first caught in 2015, but nobody has ever detected a single graviton.",
    ] },
    { kind: "ask", question: "You push a door open. Which basic force is really doing the pushing?", answer: 0, options: [
      { text: "Electromagnetic", why: "Right. The electrons in your hand and in the door resist being crowded together, and they act on each other through their charge." },
      { text: "Strong", why: "The strong force reaches only across a nucleus, about 100,000 times smaller than an atom." },
      { text: "Gravity", why: "Gravity between you and the door exists, but it only attracts and is far too weak to notice." },
    ] },
    { kind: "read", title: "What we do not know", body: [
      "The table of quarks, leptons and forces is called the standard model. In 2012 its last missing piece, the Higgs particle, was found. In the standard model there is a field that fills all of space. Quarks, electrons and the carriers of the weak force have their mass because they feel this field, and the Higgs particle is a ripple in it. The model has passed almost every test. Yet nobody thinks it is the end of the story.",
      "Nobody knows why the particles have the masses they have. Why is a muon 207 times as heavy as an electron, and otherwise just the same? And nobody has a tested theory that joins gravity with quantum mechanics.",
    ] },
    { kind: "read", title: "The dark part", body: [
      "The sky holds a riddle as well. Stars and galaxies move as if pulled by far more matter than we can see. The stars at the rim of a galaxy go around so fast that the pull of everything we see there could not keep them on their paths. They should fly away, and they do not.",
      "Over the whole universe the unseen kind seems to outweigh all ordinary matter about five to one. We call it dark matter, which is a name, not an explanation. On top of that, the expansion of the universe is speeding up, and nobody knows what drives it.",
      "We have watched the game for a few hundred years and worked out many of the rules. Some are still missing.",
    ] },
  ],
  recap: [
    "Physics guesses rules and tests them. Experiment decides.",
    "Progress often means finding that two things are really one, as with light and electricity.",
    "Charges make fields, and shaken charges send out waves: radio, light and X-rays are one family.",
    "At atomic size nature follows quantum rules. Position and momentum cannot both be exact, and only chances can be predicted. This keeps atoms from collapsing.",
    "Four basic forces: strong, electromagnetic, weak and gravity.",
    "The heavier a force's carrier, the shorter its reach.",
    "Matter is made of quarks and leptons. Gravity's quantum rules and dark matter are still unsolved.",
  ],
};
