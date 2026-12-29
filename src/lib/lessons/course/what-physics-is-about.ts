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
  slug: "what-physics-is-about", title: "What physics is about", question: "How do we work out nature's rules?", minutes: 85,
  description: "How physicists test ideas, the four fundamental forces, fields and light, quantum rules, and the particles everything is made of.",
  steps: [
    { kind: "read", title: "Watching a game without the rulebook", body: [
      "Imagine watching a board game that nobody has explained to you. If you watch long enough, you start to guess some of the rules, and then you can test your guesses on the next few moves. When a move breaks your rule, it's your rule that was wrong, not the move.",
      "That's pretty much what physicists do. We watch nature, guess a rule, work out what it predicts, and then check. The experiment always has the last word, no matter how beautiful the idea was or who thought of it.",
      "Even if you knew every rule, though, you might still have no idea why a player made a certain move. Nature is like that too. We know very well how one water molecule pulls and pushes on the next, and yet nobody can tell you where each drop of a splash will land, because there's simply too much going on at once.",
    ] },
    { kind: "read", title: "Three ways to test a rule", body: [
      "If we usually can't follow everything that happens, how can we ever be sure of a rule? There are three ways to go about it.",
      "One is to find a quiet corner of the board where only a few pieces are left, or to build one in a laboratory. Drop a single ball down a tube with the air pumped out, and so little is going on that you can follow all of it.",
      "Another is to check something that follows from the rule without watching every move. If captured pieces never come back, then the number of pieces on the board can only go down, and you can check that even if you were out of the room for half the game. Physics has some totals like that, which stay the same whatever happens, and we'll use a few of them today.",
      "The third way is to look for rough rules about big crowds. The gas rule from the last lesson is one of those. It tells you the pressure in a tank without saying a word about any single atom.",
    ] },
    { kind: "read", title: "The move that does not fit", body: [
      "Now suppose you've watched a hundred games, and you're sure that a turn means moving one piece. Then one day, somebody moves two pieces in a single turn. Your old rule wasn't silly, since it works for nearly every turn there is. But the real rule has more to it, and you'd never have known if you hadn't paid attention to the one move that didn't fit.",
      "Many of the great steps in physics started that way. For two hundred years, Newton's rule of gravity had worked for nearly everything in the sky, but there was a small problem with Mercury. A planet's orbit isn't quite a circle, and the whole orbit can slowly turn, so that the point closest to the Sun creeps forward, like the dots in the drawing. Mercury's orbit was turning a little more than the rule allowed.",
      "The difference was only about a hundredth of a degree in a hundred years. It would have been easy to shrug that off, but nobody could make it go away. Then in 1915 Einstein found a new rule of gravity, and it gave exactly that hundredth of a degree.",
    ], sketch: {
      after: 2, kind: "free", shows: "Two paths of a planet around the Sun", rough: "The real path is rounder than this, and it turns far less.",
      parts: [
        ...round(0, "blue", "first"), ...round(24, "orange", "later"), { arrow: [[-2.08, 2.6], [-2.38, 2.52], [-2.67, 2.41], [-2.94, 2.27], [-3.2, 2.11]], tone: "blue", name: "first" },
        { thing: "sun", at: [0, 0], size: 0.62, name: "sun" }, { text: "at first", at: [2.62, -0.3], name: "first" }, { text: "later", at: [2.12, 1.22], name: "later" },
      ],
      alt: "Two long, narrow orbits around the Sun, which sits near one end instead of in the middle. A dot on each marks the point closest to the Sun. The second orbit has turned a little, so its dot lies farther along in the direction the planet moves.",
    } },
    { kind: "ask", question: "An experiment, repeated carefully by many people, disagrees with a famous theory. What should change?", answer: 1, options: [
      { text: "The experiment, because the theory is famous", why: "Being famous isn't evidence. If careful experiments keep disagreeing with a theory, then the theory is wrong, or at least incomplete." },
      { text: "The theory, even though it is famous", why: "Right. We may still use it where it works, as we do with Newton's gravity, but now we know it has a limit, and somebody has to find a better one." },
      { text: "Nothing, because both can be right", why: "They say different things about the same event, so at least one of them has to be wrong." },
    ] },
    { kind: "read", title: "Fewer and fewer rules", body: [
      "Look around a kitchen at breakfast. The kettle hisses, the toast turns brown, sunlight falls on the table, and a magnet holds a note on the fridge. You'd think you needed a separate science for each of them: one for heat, one for sound, others for chemistry, light and magnets. But again and again, physicists have discovered that two of these subjects were really the same thing.",
      "Heat turned out to be atoms jiggling around, and sound is atoms too, passing a push along from one to the next. Then somebody noticed that a compass needle turns when you switch on the current in a wire beside it. That was the first hint that electricity and magnetism belong together, and later light turned out to be a wave of the same stuff. Even chemistry is mostly about what the electrons in atoms do, as you saw in the last lesson when sodium gave one to chlorine.",
      "Will it all come down to a single rule in the end? Nobody knows. It's a hope that has paid off many times, but nature never promised us anything, and gravity so far has refused to join the others.",
    ] },
    { kind: "read", title: "The picture around 1900", body: [
      "To see how far this has come, let's start with the world as physicists saw it around 1900. They imagined space as an endless empty room, and time as one great clock that ticks the same for everybody. In that room there are particles, the atoms, and nature uses about ninety kinds of them.",
      "Left alone, a moving particle keeps going in a straight line at the same speed. That's called inertia. It may sound wrong, because a ball rolling on grass soon stops, but that ball hasn't been left alone. The grass keeps rubbing against it. On a smooth floor it rolls much farther, and a puck on ice hardly slows down at all.",
      "So it takes a force to change how something moves, and in this picture there are two of them. One is the force you saw on the first graph of the last lesson, which holds atoms together in lumps. It's complicated, and it only works across tiny distances. The other is gravity, which reaches across all of space and follows a much simpler rule: move two things twice as far apart, and the pull between them drops to a quarter.",
    ] },
    { kind: "read", title: "Why a quarter and not a half?", body: [
      "Think of a can of spray paint. Hold it in front of a wall, press for one second, and you get a round spot. Now stand twice as far away and press for one second again. The new spot is twice as wide, but it's also twice as high, so the same paint has to cover 2 × 2 = 4 times the area. Each bit of wall gets only a quarter as much.",
      "The drawing uses square spots because they're easier to compare, and you can see that the orange one would fit into the blue one four times. Anything that spreads out evenly from one place gets thinner like this, including the light from a lamp, and gravity weakens by exactly the same rule.",
    ], sketch: { after: 1, kind: "spread", labels: { near: "distance 1", far: "distance 2" } } },
    { kind: "ask", question: "Two stars drift apart until the distance between them is three times what it was. What happens to the pull of gravity between them?", answer: 0, options: [
      { text: "It drops to one ninth", why: "Right. Twice as far gives 1 ÷ (2 × 2), or a quarter, so three times as far gives 1 ÷ (3 × 3). We say that the pull goes as one over the distance squared." },
      { text: "It drops to one third", why: "That would be true if the pull just shrank in step with the distance. But then twice as far would give a half, and it really gives a quarter." },
      { text: "It drops to zero, because they are too far apart", why: "Gravity gets weaker and weaker, but there's no edge where it stops. It holds whole galaxies together." },
    ] },
    { kind: "read", title: "A force that hides itself", body: [
      "This simple picture already explains a lot. Take the air in your room. Its molecules drum on the walls, and we call that pressure. When they all drift the same way it's wind, and when they rush around at random it's heat. But where does the complicated force between atoms come from?",
      "It comes from electricity. The electric force weakens with distance just as gravity does, but it's different in two important ways. First, there are two kinds of charge, called positive and negative. Two charges of the same kind push each other apart, and two of opposite kinds pull together. Gravity can only pull.",
      "Second, it's unbelievably strong. Take two protons, which are positive particles from the middle of atoms. They attract each other by gravity and repel each other electrically, and the electric push is about 10³⁶ times as strong. That's a 1 followed by 36 zeros. It doesn't matter how far apart they are, either, because both forces weaken in the same way.",
    ], sketch: {
      after: 2, kind: "free", shows: "Three pairs of charges",
      parts: [...twoCharges(1.3, ["+", "+"], true, "like"), ...twoCharges(0, ["−", "−"], true, "like"), ...twoCharges(-1.3, ["+", "−"], false, "unlike")],
      alt: "Three pairs of charges. Two plus charges push each other apart. Two minus charges push each other apart. A plus and a minus pull each other together.",
    } },
    { kind: "work", title: "Counting zeros", body: [
      "From now on we'll keep running into numbers like 10³⁶, some of them enormous and some incredibly small. Nobody wants to write out 36 zeros, so let's learn to work with the little number instead. It's called the power.",
    ], lines: [
      { do: "10⁸ = 100,000,000", why: "The power tells you how many tens to multiply together, which is also the number of zeros. So 3 × 10⁸ is 300,000,000." },
      { do: "10² × 10³ = 10⁵", why: "When we multiply, the zeros just pile up, so we add the powers. You can check it the long way: 100 × 1,000 = 100,000." },
      { do: "10⁵ ÷ 10² = 10³", why: "Dividing takes zeros away again, so we subtract the powers. The long way, 100,000 ÷ 100 = 1,000.", ask: "What should we do with the powers when we divide?" },
      { do: "10² ÷ 10³ = 10⁻¹ = 0.1", why: "Now we're dividing by the bigger number, and the same rule gives 2 − 3 = −1. Since 100 ÷ 1,000 is one tenth, a minus sign in the power must mean “one divided by”." },
      { do: "10⁻⁹ = 1 ÷ 1,000,000,000", why: "So this is one billionth. A nanometer is a billionth of a meter, which we can now write as 10⁻⁹ meters." },
    ], end: "Add the powers to multiply, and subtract them to divide. With that you can handle anything from the inside of a proton to the whole universe." },
    { kind: "read", title: "Why nobody feels it", body: [
      "If electricity is so strong, why aren't we being thrown around by it all the time? Because ordinary matter contains equal amounts of positive and negative charge, mixed so finely that the pushes and pulls cancel.",
      "They have to cancel amazingly well. Suppose you had two lumps of copper, 1 kg each, a meter apart, and you could take just one electron in every billion out of each lump. They'd push each other apart with a force equal to the weight of about 1,800 tonnes, or more than a thousand cars. Nothing like that ever happens to the pots in your kitchen, so the balance in ordinary things must be nearly perfect.",
    ] },
    { kind: "work", title: "Going deeper: one electron in a billion", body: [
      "Where do those 1,800 tonnes come from? We need two numbers that other people have measured. There are 2.75 × 10²⁶ electrons in 1 kg of copper, and two charges the size of an electron's, 1 meter apart, push on each other with 2.3 × 10⁻²⁸ newtons.",
    ], lines: [
      { do: "2.75 × 10²⁶ ÷ 10⁹ = 2.75 × 10¹⁷", why: "A billion is 10⁹, so this is how many electrons we take out of each lump. They leave the same number of positive charges behind without a partner.", ask: "One electron in every billion is taken away. How many is that?" },
      { do: "2.75 × 10¹⁷ × 2.75 × 10¹⁷ = 7.56 × 10³⁴ pushes", why: "Every one of the leftover charges in one lump pushes on every one in the other lump, so to count the pushes we multiply." },
      { do: "7.56 × 10³⁴ × 2.3 × 10⁻²⁸ = 17.4 × 10⁶ newtons", why: "Now we multiply the number of pushes by the strength of each one. A single push is ridiculously small, but there are so many that together they make 17.4 million newtons." },
      { do: "17.4 million ÷ 9.8 = 1.8 million kg", why: "To get a feeling for that force, let's ask how much mass would weigh that much. Each kilogram weighs 9.8 newtons (we rounded that to 10 in the last lesson), so it's 1.8 million kilograms, which is 1,800 tonnes." },
    ], end: "And that's from one electron in a billion. The other 999,999,999 still have their partners, so their pushes and pulls cancel." },
    { kind: "work", title: "What is left over between atoms", body: [
      "So if atoms are neutral, why do they stick to each other at all? Because when two atoms get very close, the canceling isn't quite perfect. Some charges are a little nearer than others, and the nearer ones count a little more.",
      "Let's try it with easy numbers. We'll put a single minus charge on the left. Across from it is a pair that's neutral as a whole, with a plus at distance 1 and a minus just behind it, at distance 1.1. We'll say that two charges at distance 1 pull or push with a force of 1, and look at the forces on the single minus.",
    ], sketch: {
      after: 2, kind: "free", shows: "One charge, and beside it a pair that is neutral as a whole",
      parts: [
        { dot: [0, 0], sign: "−", name: "alone" }, { dot: [1, 0], sign: "+", size: 0.95, name: "plus" }, { dot: [1.1, 0], sign: "−", size: 0.95, name: "minus" }, { span: [[0, 0], [1, 0]], away: 26, label: "distance 1", side: "above", name: "plus" }, { span: [[0, 0], [1.1, 0]], away: 62, label: "distance 1.1", side: "above", name: "minus" },
        { arrow: [[0, -0.2], [0.9, -0.2]], is: 1, label: "pull 1", side: "above", tone: "orange", name: "pull" }, { arrow: [[0.9, -0.36], [0.153, -0.36]], is: 0.83, label: "push 0.83", side: "below", tone: "blue", name: "push" }, { arrow: [[0, -0.36], [0.153, -0.36]], is: 0.17, label: "0.17", side: "below", tone: "purple", name: "rest" },
      ],
      alt: "A minus charge on the left. To the right of it, at distance 1, a plus, and just behind that, at distance 1.1, a minus. Below, three arrows show the forces on the first charge: a pull of 1 to the right, a push of 0.83 back to the left, and the pull of 0.17 to the right that is left over.",
    }, lines: [
      { do: "Pull of the plus: 1. Push of the minus: 1 ÷ (1.1 × 1.1) = 0.83", why: "The minus is 1.1 times as far away, so its force is divided by 1.1 × 1.1, just as twice as far would divide it by 2 × 2.", point: ["+pull", "+push", "alone", "plus", "minus"] },
      { do: "1 − 0.83 = 0.17: a pull is left over", why: "The pair has no charge overall, and it still pulls, just because the plus happens to be closer.", point: ["alone", "pull", "push", "+rest"] },
      { do: "Ten times as far: 0.0100 − 0.0098 = 0.0002", why: "Now the distances are 10 and 10.1, so the pull is 1 ÷ (10 × 10) and the push is 1 ÷ (10.1 × 10.1). They're almost the same.", ask: "Move the pair to ten times the distance. Will more be left over, or less?" },
      { do: "What is left over is more than 800 times weaker", why: "A single charge would only be 100 times weaker. But from far away the plus and the minus are at nearly the same distance, so they cancel almost completely. In real atoms both sides are mixtures like this, and the leftover force fades even faster." },
    ], end: "So that's the complicated force that makes atoms cling. It's what's left over from electricity, and it only reaches across tiny distances even though electricity itself reaches across space. In real atoms the electrons also shift a little when a neighbor comes close, and to get the exact size of the force you need the quantum rules we'll come to later in this lesson." },
    { kind: "ask", question: "Two apples lie side by side. Both are full of electric charge. Why don't they fly together or apart?", answer: 2, options: [
      { text: "Electric forces reach only across tiny distances", why: "The electric force reaches just as far as gravity and weakens by the same rule. It's only the leftover between neutral atoms that dies out so quickly." },
      { text: "Electric forces are weaker than gravity", why: "It's the other way around. Between two protons, the electric force is about 10³⁶ times stronger. If the charges in the apples weren't balanced, they'd shoot across the room." },
      { text: "The pushes and pulls between their charges cancel", why: "Right. Each apple has as much positive charge as negative. The balance is so good that all you'd have left is gravity, and between two apples that's far too weak to notice." },
    ] },
    { kind: "read", title: "Inside the atom", body: [
      "So where do all these charges sit? An atom has a tiny core, the nucleus, with light, negative electrons around it. The nucleus is made of protons, which are positive, and neutrons, which have no charge. Each of those is about 1,840 times as heavy as an electron, so nearly all of an atom's mass is in its nucleus.",
      "The drawing shows carbon, which has 6 protons (orange), 6 neutrons (gray) and 6 electrons. The 6 electrons together make up less than a thousandth of its mass.",
      "Normally an atom has as many electrons as protons, so the charges balance. The number of protons, which runs from 1 for hydrogen to 92 for uranium, decides almost everything about an atom's chemistry. It sets the number of electrons, and when two atoms meet, it's their electrons that do the meeting. Neutrons add weight, but they hardly change the chemistry.",
    ], sketch: {
      after: 2, kind: "free", shows: "A carbon atom", rough: "The nucleus is drawn more than 20,000 times too large. At its true size you couldn't see it.", parts: CARBON,
      alt: "A carbon atom. In the middle is a tight cluster of twelve particles, six protons with a plus sign and six neutrons without a sign. Around it, far out, are six electrons with a minus sign, spread through a round space.",
    } },
    { kind: "read", title: "Mostly empty", body: [
      "The nucleus is about 100,000 times smaller across than the atom. How could anyone possibly know that? By shooting at it.",
      "Around 1910, people fired tiny, fast particles at a very thin sheet of gold. Nearly all of them went straight through as if nothing were there, like the blue arrows in the drawing. But every now and then, one bounced almost straight back, like the purple one.",
      "So there has to be something hard and heavy inside the atoms, and it must be tiny, because it hardly ever gets hit. By counting how rarely the particles bounce, you can work out how big it is.",
    ], sketch: {
      after: 2, kind: "free", shows: "Fast particles that meet a thin sheet of gold", rough: "Even these dots are far too large.",
      parts: [...GOLD, ...[2.3, 1.15, 0, -1.73].map((y): Part => ({ arrow: [[-3.2, y], [5.4, y]], tone: "blue", weight: "thin", name: "through" })), { arrow: [[-3.2, -0.76], [1, -0.76], [1, -0.97], [-3.2, -0.97]], tone: "purple", name: "back" }],
      alt: "A thin sheet of gold, three layers of atoms, each a wide circle with a tiny dot in the middle, its nucleus. Four fast particles fly straight through the circles. One hits a dot and bounces straight back.",
    } },
    { kind: "number", question: "Suppose the nucleus were as big as a soccer ball, 22 cm across. How far across would the whole atom be, in kilometers?", answer: 22, unit: "km", hint: "Multiply 22 cm by 100,000 to get the answer in centimeters. There are 100,000 centimeters in a kilometer.", why: "22 cm × 100,000 = 2,200,000 cm = 22 km. Picture a soccer ball in the middle of a city, with a few electrons spread out all the way to the edge of town." },
    { kind: "read", title: "Fields: how a charge reaches across space", body: [
      "There's something puzzling about all this pushing and pulling. How does one charge know that another one is there, when there's nothing between them?",
      "Here's a helpful way to think about it. A charge changes the space around it, and we call that change a field. When you put a second charge somewhere, it just feels the field at the spot where it is. That splits the problem into two simpler ones: how charges make fields, and how fields push on charges.",
      "You can picture a field as something like a weather map, with little arrows that show how hard the wind is blowing and which way. To map an electric field, you'd carry a small positive charge from place to place and draw an arrow for the push it feels at each spot. The drawing shows the field of one positive charge. All the arrows point away from it, and they get shorter as you go farther out. And just as the wind blows whether or not you're standing in it, the field is there whether or not a second charge comes along to feel it.",
    ], sketch: { after: 3, kind: "charges", charges: [{ q: 1, at: [0, 0] }], show: "arrows", rough: "The real field shrinks even faster than these arrows. At twice the distance, only a quarter is left." } },
    { kind: "read", title: "Two kinds of field", body: [
      "A charge sitting still makes an electric field. If it moves, it makes a second kind of field too, a magnetic field, which pushes only on other moving charges. The current in a wire is a stream of moving electrons, and that's why the compass needle turned.",
      "But what about a magnet on the fridge, with no wire and no battery? The electrons in its atoms act like tiny loops of current, and each one makes its own little magnetic field, shown by an arrow in the drawing. In most materials the loops point in all directions, so their fields cancel. In a magnet, a great many of them point the same way, and their fields add up. So even a magnet lying still is full of moving charges, and that's how a compass needle can feel the current in a wire.",
    ], sketch: {
      after: 2, kind: "pair", names: ["Most materials", "A magnet"], left: loops([0, 210, 90, 300, 120, 240, 30, 180, 330, 60, 270, 150]), right: loops(Array(12).fill(90)),
      alt: "Two pictures of twelve small loops of current, each with an arrow for its magnetic field. In most materials the arrows point in all directions. In a magnet they all point the same way.",
    } },
    { kind: "read", title: "The field has a life of its own", body: [
      "You might think fields are just bookkeeping, a complicated way to say that one charge pushes another. But they're more than that. Think of a spider waiting at the edge of its web. When a fly lands on the far side, the spider doesn't know right away. First a tremble has to run through the threads.",
      "It's the same with charges. If you shake a charge, a ripple in the electric and magnetic fields spreads out from it at 300,000 kilometers a second. That's extremely fast, but it isn't instant. A charge on the Moon wouldn't feel anything for more than a second.",
      "And during that second, where is the shake? It has already left your charge, and it hasn't reached the Moon. It's on its way, like the orange ring in the drawing. So the field isn't just a way of talking. Something real is traveling through the space between the two charges.",
    ], sketch: {
      after: 3, kind: "free", shows: "A shaken charge, the ripple that runs away from it, and the Moon", rough: "The distances are right. The charge and the Moon are drawn far too large.",
      parts: [
        ...[2.86, 3, 3.14].map((r): Part => ({ circle: [0, 0], r, tone: "orange", weight: r === 3 ? "normal" : "thin", name: "ring" })), { arrow: [[0.45, 0], [2.7, 0]], weight: "thin", label: "1 second", side: "above", name: "ring" },
        { dot: [0, 0], sign: "+", size: 1.3, name: "charge" }, { arrow: [[0, 0.5], [0, 0.95]], both: true, weight: "thin", tone: "blue", name: "charge" }, { thing: "moon", at: [3.84, 0], size: 0.7, label: "Moon", side: "below", name: "moon" },
      ],
      alt: "A charge in the middle of a ring. The ring is the shake one second later, 300,000 kilometers out on all sides. The Moon stands farther away, at 384,000 kilometers, and the ring has not reached it yet.",
    } },
    { kind: "try", title: "A ripple in the field", body: [
      "Here's one of those ripples, frozen at a single moment. Distance runs along the bottom, in meters, and the height of each curve tells you how strong the field is at that place. Below zero, the field points the other way.",
      "How many times a second you shake the charge is called the frequency. A million times a second is 1 MHz. The distance from one crest to the next is called the wavelength. Try changing the frequency, and then let time run forward.",
    ], demo: { plot: "emwave" },
      saw: "The electric and magnetic fields rise and fall together, and as time goes on the whole pattern slides along. When you shake faster, the crests crowd closer together, because each one has less time to get away before the next one leaves." },
    { kind: "work", title: "How long is one wave?", body: [
      "So faster shaking makes shorter waves, but how short exactly? Let's take an FM radio station, which shakes the electrons in its antenna 100 million times a second, or 10⁸. The ripples travel away at the speed of light, 300 million meters a second.",
    ], lines: [
      { do: "After 1 second: 100 million crests in 300 million meters", why: "Every shake sends out one crest, and after a second the first crest has already gone 300 million meters. All the others are strung out behind it." },
      { do: "300 million ÷ 100 million = 3 meters", why: "The crests are evenly spaced, so we just share the distance among them. That gives us the wavelength, about the length of a small car.", ask: "All these crests share the 300 million meters. How far is it from one to the next?" },
      { do: "wavelength = speed ÷ frequency", why: "We never used anything special about radio here. We divided how far the wave gets in a second by how many crests go out in a second, and that works for every kind of wave." },
      { do: "AM: 3 × 10⁸ ÷ 10⁶ = 3 × 10² = 300 meters", why: "An AM station shakes its electrons only about a million times a second, so its crests are much farther apart. That's as long as three football fields." },
      { do: "At 10⁹: 3 × 10⁸ ÷ 10⁹ = 3 × 10⁻¹ = 0.3 meters", why: "Go up to a billion shakes a second and the wave is about as long as a ruler. This is roughly where cell phones work." },
    ], end: "In empty space all these waves travel at the speed of light, so the frequency alone decides the wavelength. Shake ten times as fast, and the wave is ten times shorter." },
    { kind: "read", title: "One family of waves", body: [
      "What happens if we keep shaking faster? In the drawing, each step up means ten times as many shakes a second. We pass AM radio, FM radio and radar, and then the heat you can feel coming from a warm wall. After that comes a narrow band, from 4 × 10¹⁴ to 8 × 10¹⁴ shakes a second, and that's the light we see, from red to violet. Beyond it are ultraviolet, X-rays, and the gamma rays that come out of nuclei.",
      "All of these are the same thing, shaken at different rates. They only seem different because different things respond to them. An antenna a meter or two long picks up FM waves, while the molecules in your eyes respond only to that one narrow band. Green light, near 6 × 10¹⁴, has a wavelength of 3 × 10⁸ ÷ (6 × 10¹⁴) = 0.5 × 10⁻⁶ meters, which is half a thousandth of a millimeter.",
      "Nobody has found an end to the family in either direction. The field around the wires in your wall shakes only 60 times a second (50 in many countries), so one of its waves would be 5,000 km long, farther than from New York to Los Angeles. At the other end, gamma rays from space have been caught with frequencies above 10²⁹.",
    ], sketch: {
      after: 1, kind: "free", shows: "The family of waves, one above the other", parts: FREQUENCIES,
      alt: "An upright line of frequencies, ten times as many shakes a second with each step up. From the bottom: AM radio at 10 to the 6, FM radio at 10 to the 8, radar at 10 to the 10, a warm wall at 3 times 10 to the 13, then a narrow band for the light we see, X-rays at 10 to the 18, gamma rays at 10 to the 20.",
    } },
    { kind: "number", question: "A wireless router shakes its field 2.4 billion times a second (2.4 × 10⁹). With a speed of 3 × 10⁸ m/s, how long is one wave, in centimeters?", answer: 12.5, unit: "cm", hint: "Divide the speed by the frequency to get meters. Do 3 ÷ 2.4 first, and then the powers of ten. Multiply by 100 to get centimeters.", why: "3 ÷ 2.4 = 1.25, and 10⁸ ÷ 10⁹ = 0.1, so the wave is 0.125 m long. That's 12.5 cm, a bit more than the width of your hand." },
    { kind: "read", title: "Space bends, and small things follow other rules", body: [
      "So now the old picture has particles and fields, and rules for both. It looked very good, and then in the early 1900s it broke in two places.",
      "The first was the empty room and its clock. Einstein found that time doesn't run at the same rate for everybody, that space and time belong together, and that gravity is really a bending of the two. We'll see why in later lessons.",
      "The second was the particles. For something the size of a ball, the old rules work beautifully, but for atoms they fail completely. Very small things act partly like waves and partly like particles, and they're not really either one. The rules they follow are called quantum mechanics, and we'll spend the next part of this lesson on them.",
    ] },
    { kind: "read", title: "Place and motion cannot both be exact", body: [
      "One of the strangest quantum rules is about two things you'd expect to know about any particle: its position, which is where it is, and its momentum, which is its mass times its velocity. Velocity is speed in a certain direction, so momentum tells you how much motion there is and which way it's going. A truck has more of it than a bicycle at the same speed.",
      "The rule says that a particle can't have an exact position and an exact momentum at the same time. It's called the uncertainty principle.",
      "What does “not exact” mean here? Imagine preparing a particle in exactly the same way a thousand times, and measuring where it is each time. You don't get the same answer every time. In the drawing, each dot is one result, placed farther left or right depending on where the particle turned up, and the hill below shows how many landed at each place. (Up and down doesn't mean anything for the dots.) The arrow marks how far from the middle a typical result lands. We call that the spread in position and write it Δx, using the Greek letter delta. If you measured the momentum instead, those results would be scattered too, with a spread Δp.",
    ], sketch: {
      after: 3, kind: "dots", count: 420, across: "exp(-x^2 / 2)",
      also: [{ line: [[0, -4.8], [0, -3.2]], dash: true, tone: "quiet", name: "Δx" }, { arrow: [[0, -3.83], [1.53, -3.83]], both: true, weight: "thin", tone: "purple", label: "Δx", side: "above", name: "Δx" }],
      alt: "Several hundred dots, each one a result. From left to right they stand where the particle was found: close together in the middle, rare farther out. The hill below shows how many there are at each place. An arrow from the middle of the hill to its flank is marked Δx.",
    } },
    { kind: "read", title: "The smallest spread there is", body: [
      "Now we can say the rule properly. If you multiply the two spreads together, the result can never be smaller than a certain tiny number:",
      "Δx × Δp ≥ ħ/2",
      "So if one of the spreads is very small, the other has to be large. The symbol ħ is pronounced “h-bar”, and in meters, kilograms and seconds it's about 10⁻³⁴. That's why you've never noticed any of this with a baseball.",
      "It's easy to think this is a problem with our instruments, and that a better microscope would fix it. It wouldn't. A particle with an exact position and an exact momentum just doesn't exist.",
    ] },
    { kind: "work", title: "Count the crests", body: [
      "Why would nature be like that? The clue is that electrons are partly waves. If you shoot them through a crystal, they come out in a pattern of spots, just as X-rays do. And the more momentum an electron has, the closer together its crests are: twice the momentum means twice as many crests in each meter.",
      "So finding the momentum comes down to counting crests per meter. Let's see how well we can do that for a long train of waves and for a short one.",
    ], sketch: {
      after: 2, kind: "free", shows: "A long and a short train of waves",
      parts: [
        { line: Array.from({ length: 641 }, (_, i): Place => [i / 64, 2.6 + 0.62 * along(22.5 * i - 180) * Math.exp(-((Math.abs(i / 64 - 5) / 4.85) ** 10))]), weight: "thin", tone: "blue", name: "long" }, { span: [[0, 1.55], [10, 1.55]], label: "10 m", side: "below", name: "long" },
        { curve: "-0.6 + 0.62 cos(8 pi (x - 0.125)) exp(-((x - 5) / 0.45)^4)", from: 4.4, to: 5.6, weight: "thin", tone: "orange", name: "short" }, { span: [[4.5, -1.6], [5.5, -1.6]], label: "1 m", side: "below", name: "short" },
      ],
      alt: "Two trains of waves with the same distance from crest to crest. The long one is 10 meters long and has 40 crests. The short one is 1 meter long and has 4. Both fade away at their ends.",
    }, lines: [
      { do: "Long train: 40 crests in 10 meters", why: "That's the blue one. If we divide, we get 4 crests per meter.", point: ["long"] },
      { do: "But is it 40? Perhaps 39 or 41", why: "The wave fades away at both ends, so it's hard to say whether one more faint crest should count. We could be off by about one.", point: ["long"] },
      { do: "1 ÷ 10 = 0.1 crests per meter in doubt", why: "One doubtful crest doesn't matter much when it's shared by 10 meters. We know there are between 3.9 and 4.1 crests per meter, which is pretty good.", point: ["long"] },
      { do: "Short train: 4 crests in 1 meter, and 1 in doubt", why: "The ends are just as blurry as before, but now the doubtful crest falls on a single meter. There could be anywhere from 3 to 5 crests per meter.", ask: "Now the train is only 1 meter long and has 4 crests. How sure can we be?", point: ["+short"] },
      { do: "10 × 0.1 = 1 and 1 × 1 = 1", why: "Multiply the length of each train by the doubt in its crests per meter, and you get the same number both times. Make the train ten times shorter, and the doubt gets ten times bigger.", point: ["long", "short"] },
    ], end: "That's the uncertainty principle. The particle is somewhere in the train, so the length of the train is the spread in position, and the doubt about the crests tells us the spread in momentum. No instrument can help, because a short wave simply doesn't have a definite number of crests per meter. Our count was a rough one, and when you do it exactly, the smallest possible product of the two spreads comes out as ħ/2." },
    { kind: "try", title: "Squeeze a wave", body: ["Here's a particle drawn as a short train of waves. You're likely to find the particle where the wave is large, and the number of crests per meter tells you its momentum. Make the train shorter to pin down the position, and watch what happens to the smallest spread in momentum. (Momentum is measured in units of ħ here, so the product to look for is one half.)"], demo: { plot: "packet" },
      saw: "The better you pin down the position, the vaguer the momentum gets, by just enough to keep the product the same. This also explains something from the first lesson: why atoms keep jiggling even at absolute zero. An atom sitting perfectly still in one exact spot would have an exact position and an exact momentum, and nature doesn't allow that." },
    { kind: "read", title: "An electron in a small space", body: [
      "Now we can answer a question that the old rules never could. The nucleus pulls on the electron all the time, so why doesn't the electron just fall in?",
      "Imagine squeezing the electron into a smaller and smaller space. Its position gets more exact, so the spread in its momentum has to grow, and a large spread in momentum means the electron must be moving fast. It can't sit still in there. In a space the size of an atom, it moves at about a million meters a second.",
      "All that motion takes energy. If you cut the space in half, the spread in momentum doubles, so the electron moves about twice as fast. The energy of motion goes as the square of the speed, which makes it 2 × 2 = 4 times as large. So the closer the electron gets to the nucleus, the more it costs, and the price climbs steeply. Is that enough to stop the fall?",
    ] },
    { kind: "work", title: "Going deeper: how fast is an electron in an atom?", body: [
      "Let's see where the million meters a second comes from. Say the electron's position is spread over Δx = 5 × 10⁻¹¹ meters, or 0.05 nanometers, which is about the size of a hydrogen atom.",
    ], lines: [
      { do: "Δp = ħ ÷ (2 × Δx)", why: "We want the smallest spread in momentum the rule allows, so we take Δx × Δp = ħ/2 and divide both sides by Δx." },
      { do: "2 × 5 × 10⁻¹¹ = 10⁻¹⁰", why: "This is the bottom of the fraction. Since 2 × 5 is 10, the power goes up by one." },
      { do: "Δp = 10⁻³⁴ ÷ 10⁻¹⁰ = 10⁻²⁴", why: "Now put in ħ, which is about 10⁻³⁴, and subtract the powers. Taking away −10 is the same as adding 10." },
      { do: "10⁻²⁴ ÷ 10⁻³⁰ = 10⁶ meters a second", why: "Momentum is mass times velocity, so we divide by the electron's mass, about 10⁻³⁰ kg, to get the velocity." },
    ], end: "Nothing is pushing the electron to that speed. A million meters a second is just what it costs to be in such a small space." },
    { kind: "read", title: "Two energies in a contest", body: [
      "Let's look at hydrogen, which has only one electron. If we made the atom smaller or larger, what would happen to its energy? There are two kinds to keep track of.",
      "The first is the energy of motion, which goes up when the atom shrinks, as we just saw.",
      "The second is the electric energy, and that one goes down as the electron gets closer to the nucleus. It works like a stone and a deep hole. If we call the stone's energy zero at the top, then it's below zero down in the hole, because you'd have to do work to get the stone back out. In the same way, the electric energy is zero when the electron is far away and gets more and more negative as it comes closer. At half the distance, it's twice as far below zero.",
      "What matters is the total of the two. A stone rolls downhill until it reaches the lowest place, and an atom gives away energy, usually as light, until its total is as low as it can get. So we're looking for the size where the total is lowest.",
    ] },
    { kind: "try", title: "Why atoms do not collapse", body: ["The graph shows both energies for hydrogen, along with their total, for every size the atom might have. Find the size where the total is lowest. (The energies are in electronvolts, eV. One eV is the energy an electron gains from 1 volt.)"], demo: { plot: "atomsize" },
      saw: "As the atom shrinks, the electric energy drops, but the energy of motion climbs faster. The total is lowest at about 0.053 nanometers, which is close to the typical distance of the electron in a real hydrogen atom. The energy there is 13.6 eV below zero, and 13.6 eV is just what it takes to pull the electron out." },
    { kind: "work", title: "Going deeper: why the total has a lowest point", body: ["Let's check that with numbers by comparing three sizes: the best one, half of it, and twice it. At the best size, 0.053 nanometers, the energy of motion is 13.6 eV and the electric energy is −27.2 eV."], lines: [
      { do: "Best size: 13.6 − 27.2 = −13.6 eV", why: "The total is below zero, which means the electron is held. Somebody would have to supply 13.6 eV to get it out." },
      { do: "Half the size: 4 × 13.6 = 54.4 eV of motion", why: "In half the space the electron moves twice as fast, and that takes four times the energy." },
      { do: "Half the size: 2 × (−27.2) = −54.4 eV electric", why: "At half the distance the force is 4 times as strong, but energy is force times distance, and all the distances are half as long. So the electric energy only doubles." },
      { do: "Together: 54.4 − 54.4 = 0", why: "Zero is a lot higher than −13.6. The atom would need extra energy to get this small, so it never shrinks that far by itself.", ask: "What is the total at half the size? Higher than −13.6, or lower?" },
      { do: "Twice the size: 3.4 − 13.6 = −10.2 eV", why: "Going the other way, the energy of motion drops to a quarter and the electric energy to a half. The total is higher than −13.6 again." },
    ], end: "It costs energy to make the atom smaller, and it costs energy to make it larger. So it stays the size it is, and nothing else is needed to keep the electron from falling in." },
    { kind: "read", title: "Why your feet do not sink through the floor", body: [
      "If atoms are mostly empty, why don't your feet sink through the floor? We've just found part of the reason. When you press two atoms together, their electrons have less room, so they have to move faster, and that costs energy.",
      "The other part is a second quantum rule, which says that no two electrons can ever be in exactly the same state. The electrons in your shoe can't just move in with the ones in the floor, because those places are already taken. Together, these two rules make the steep wall you saw on the graph of the force between two atoms, and they're what you're standing on right now.",
    ] },
    { kind: "ask", question: "Why don't we notice quantum effects when we throw a ball?", answer: 2, options: [
      { text: "Quantum rules apply to atoms, not to balls", why: "They apply to balls too. For something that big, they just give the same answer as the everyday rules, to incredible precision." },
      { text: "A ball moves too fast for us to see them", why: "Speed has nothing to do with it. A ball lying still doesn't look fuzzy either." },
      { text: "The ball's mass makes them far too small to see", why: "Right. The uncertainty is in the momentum, so the heavier something is, the less uncertain its speed has to be. If you know where a 0.2 kg ball is to a thousandth of a millimeter, its speed only has to be uncertain by about 10⁻²⁸ m/s. In the whole age of the universe, that would move it by about the width of an atom." },
    ] },
    { kind: "read", title: "Only the chances", body: [
      "There's an even bigger shock in quantum mechanics, and you can see it in an ordinary window. When light hits the glass, about 4% of it bounces back from the front surface and the rest goes in. If light is a wave, that's easy to imagine, since a wave can split into a small part and a large part.",
      "But now turn the light way down and point a very good detector at it. You hear separate clicks, because light arrives in lumps, called photons. If you make the light even fainter, the clicks don't get any softer. They only come less often.",
      "So what does the window do with a single photon? There's no such thing as 4% of a click. The photon takes one of the two dashed paths in the drawing, back or into the glass, and all of it goes that way.",
    ], sketch: {
      after: 3, kind: "free", shows: "One photon at the front of a sheet of glass",
      parts: [
        { line: [[0, -2], [0, 2.1], [4.2, 2.1], [4.2, -2]], closed: true, fill: true, tone: "blue", weight: "thin", name: "glass" }, { text: "glass", at: [2.1, 1.55], name: "glass" }, { wave: [[-4.2, 1.6], [-0.08, 0.05]], tip: true, tone: "gold", label: "one photon", side: "above", name: "photon" },
        { arrow: [[-0.12, -0.1], [-3.3, -1.3]], dash: true, tone: "purple", label: "4 in 100", side: "below", name: "back" }, { arrow: [[0.12, -0.03], [3.7, -0.9]], dash: true, tone: "orange", label: "96 in 100", side: "above", name: "in" },
      ],
      alt: "A photon flies toward the front of a sheet of glass. From there two dashed arrows lead on: one back, marked 4 in 100, and one into the glass, marked 96 in 100.",
    } },
    { kind: "read", title: "How big is a lump?", body: [
      "The energy of one photon depends only on the frequency f:",
      "E = h × f",
      "Here h is a fixed number, 4.1 × 10⁻¹⁵ if we measure energy in electronvolts. (It's the same h as in ħ, which is just h divided by 2π.) Red light has a frequency of 4 × 10¹⁴, so a red photon has 4.1 × 10⁻¹⁵ × 4 × 10¹⁴ = 1.6 eV. An FM radio photon has only 0.0000004 eV, and a gamma ray photon at 10²⁰ has 410,000 eV.",
      "So light waves come in lumps, just as electrons turned out to have waves. Which side you notice depends on the frequency, and that's why gamma rays seem like particles while radio seems like a wave. A single gamma photon carries enough energy to set off a counter. Radio photons carry so little energy, and there are so many of them, that you never notice them one by one, just as you don't feel the separate molecules in the wind.",
    ] },
    { kind: "read", title: "Nothing decides it beforehand", body: [
      "Let's go back to that photon at the window. Will it bounce, or will it go in? As far as anyone can tell, nothing decides that in advance. You can prepare two photons in exactly the same way, and one bounces while the other goes in.",
      "That bothered a lot of people, and it still does. We're used to thinking that if you set things up the same way, the same thing has to happen, and it might seem that science couldn't work otherwise. But it turns out that science does fine, because the chances follow exact laws. Send a million photons at the window, and very nearly 40,000 come back, every time you try it. We can predict that number extremely well. What we can't do is tell you which ones they'll be.",
    ] },
    { kind: "ask", question: "Quantum mechanics says a certain photon has a 4% chance of bouncing off a window. What does that mean?", answer: 0, options: [
      { text: "Of many such photons, about 4 in 100 will bounce", why: "Right. The prediction is about the crowd. For any single photon all we have is a chance, and nobody can say which ones will bounce." },
      { text: "4% of the photon bounces and 96% goes through", why: "No detector has ever found a piece of a photon. You get a whole one or none at all." },
      { text: "The photon already knows, and we lack the instruments to find out", why: "It's a natural guess, and Einstein hoped for something like it. But careful experiments have ruled out the simple versions of that idea." },
    ] },
    { kind: "read", title: "Light meets matter", body: [
      "When you put the quantum rules together with electrons, photons and electric fields, you get a theory called quantum electrodynamics. In principle it covers nearly everything you see around you, including all of chemistry. The only things it leaves out are gravity and what goes on inside nuclei.",
      "For electrons and light, the theory needs just two measured numbers to start with: the mass of the electron and its charge. Everything else can be worked out from there. Some of its predictions have been checked to better than one part in a billion. That's like predicting the distance around the whole Earth and missing by less than 4 centimeters.",
    ] },
    { kind: "read", title: "A partner for every particle", body: [
      "The theory also predicted something nobody had seen. Every particle should have a partner with the same mass and the opposite charge, called its antiparticle. (A few particles without charge, such as the photon, are their own partners.) In 1932 the electron's partner turned up, and it was named the positron. When an electron meets a positron, both of them disappear, and their mass turns into the energy of gamma rays.",
      "Hospitals use this every day to find tumors, in a machine called a PET scanner. The patient gets an injection of sugar that contains a few atoms that give off positrons. Tumors use a lot of sugar, so that's where most of the positrons meet their electrons. Each time that happens, two gamma rays fly off in opposite directions.",
      "The scanner is a ring of detectors around the patient. It catches both gamma rays and draws the line between them, and where many of those lines cross, there's the tumor.",
    ], sketch: {
      after: 3, kind: "free", shows: "A head in a ring of detectors, seen from above", parts: SCANNER,
      alt: "A head seen from above, inside a round ring of detectors. In the head is a tumor. Four pairs of gamma rays start in the tumor, and the two rays of a pair run in opposite directions to the ring. All four lines cross in the tumor.",
    } },
    { kind: "read", title: "What holds the nucleus together?", body: [
      "We said that quantum electrodynamics leaves out what goes on inside nuclei, and it's easy to see that something else must be happening there. The protons are all positive and packed extremely close together, so they push each other apart very hard. The nucleus ought to fly to pieces.",
      "It doesn't, so there must be an even stronger force holding the protons and neutrons together. This is also why nuclear energy is so enormous, because a stronger pull gives off more energy when things come together. When a new molecule forms in a fire, you get about 4 eV. When a nucleus changes, you can get several million eV, about a million times as much.",
      "But this force has a strange limitation. It only works between neighbors in the nucleus, over a few millionths of a millionth of a millimeter, and beyond that it's gone. Electricity reaches across all of space, so why doesn't this?",
    ] },
    { kind: "read", title: "Yukawa's idea", body: [
      "In 1935 Hideki Yukawa found an answer by thinking about photons. Fields come in lumps, as we've seen, so when one charge pushes another, you can think of photons going back and forth between them. In that sense photons carry the electric force. (How a trade like that can also make a pull is worked out much later, in the lesson “Two states are everywhere”.) Photons have no mass. What if the nuclear force is carried by a particle that does?",
      "Then there's a price to pay, because by Einstein's E = m c² it takes energy to make a particle with mass. Where would that energy come from? The uncertainty principle has a version for energy and time, and roughly speaking, it lets the particle borrow the energy as long as it's paid back quickly. The more you borrow, the sooner it's due.",
      "Even at the speed of light, the carrier can't get far in such a short time, so the force has a short reach. Photons have no mass, so they can get by with a loan as small as you like and keep it as long as you like. That's why electricity can reach across space.",
    ], sketch: { after: 3, kind: "chain", steps: ["The carrier has mass", "Making it costs energy: a loan", "The loan must be back soon", "So the carrier cannot get far"], because: ["E = m c²", "much borrowed, little time", "nothing beats light"] } },
    { kind: "work", title: "How far can the carrier get?", body: ["Now let's turn that story into a formula. Call the mass of the carrier m and the speed of light c. How far can the carrier possibly get before the energy has to be back?"], lines: [
      { do: "Energy borrowed: m c²", why: "This is what it costs to make a particle of mass m." },
      { do: "Time: ħ ÷ (m c²)", why: "The rule for borrowing says that energy times time is about ħ, so we divide ħ by the energy to get the time." },
      { do: "Distance: c × ħ ÷ (m c²)", why: "Distance is speed times time, and we use c because nothing can go faster.", ask: "How far does it get in that time, even at the speed of light?" },
      { do: "reach = ħ ÷ (m c)", why: "One c on top cancels one of the two on the bottom." },
    ], end: "So the heavier the carrier, the shorter the reach. Twice the mass gives half the reach, and with no mass at all there's no limit, which is the case of the photon." },
    { kind: "read", title: "The rule in handy numbers", body: [
      "To use this rule we need numbers that are easy to handle. Physicists like to give the mass of a particle as an energy, m c², which is the energy it takes to make one. The unit is a million electronvolts, or MeV. An electron is 0.511 MeV, and a proton is 938 MeV.",
      "Our rule has m c in it instead of m c², but we can fix that by multiplying the top and the bottom by c, which gives reach = ħ c ÷ (m c²). Now the bottom is the mass in MeV, and the top is the same for every particle. If we measure the reach in units of 10⁻¹⁵ m, about the size of a proton, then ħ c is 197. So we get",
      "reach = 197 ÷ (mass in MeV)",
    ] },
    { kind: "read", title: "Going deeper: where the 197 comes from", body: [
      "The 197 is just ħ times c. In meters, kilograms and seconds, ħ is about 10⁻³⁴, but if we measure energy in MeV it's 6.58 × 10⁻²². The speed of light is 3.00 × 10⁸ meters a second. So",
      "ħ c = 6.58 × 10⁻²² × 3.00 × 10⁸ = 19.7 × 10⁻¹⁴",
      "We wanted to count in units of 10⁻¹⁵ m. Those are ten times smaller than 10⁻¹⁴ m, so we need ten times as many of them, and 19.7 × 10⁻¹⁴ becomes 197 × 10⁻¹⁵.",
    ] },
    { kind: "work", title: "Try it on particles you know", body: [
      "Could the carrier be as heavy as a proton? Or as light as an electron? Let's see how far each of them would get.",
    ], lines: [
      { do: "As heavy as a proton: 197 ÷ 938 = 0.21 units", why: "That's only a fifth of the size of a proton. The particles in a nucleus sit farther apart than that, so this force couldn't hold them together." },
      { do: "As light as an electron: 197 ÷ 0.511 = 386 units", why: "Now it's far too long. The nuclear force would stick out way beyond the nucleus, and we'd have noticed.", ask: "And a carrier as light as an electron? Would the reach be longer or shorter?" },
      { do: "mass = 197 ÷ reach", why: "Instead of guessing, we can turn the rule around. If you know how far a force reaches, you can work out how heavy its carrier must be." },
    ], end: "So the carrier must be somewhere in between, heavier than an electron and lighter than a proton. In 1935 nobody had ever seen a particle like that." },
    { kind: "number", question: "Do what Yukawa did. The nuclear force reaches about 1.4 × 10⁻¹⁵ m. What mass should its carrier have, in MeV?", answer: 140.7, unit: "MeV", hint: "If reach = 197 ÷ mass, then mass = 197 ÷ reach.", why: "197 ÷ 1.4 is about 141 MeV, some 275 times the mass of an electron. In 1947 a particle like that was found in cosmic rays, the fast particles that rain down on us from space. It's called the pion, and its mass is 140 MeV. Borrowing energy is only a rough picture, but it led to the right place." },
    { kind: "read", title: "Too many particles", body: [
      "The real story had a twist in it. Ten years before the pion was found, another particle had turned up with nearly the right mass, 106 MeV, and a lot of people thought it was Yukawa's. But it flew through nuclei almost without noticing them, so it couldn't be what holds them together. It was the muon, which is just like an electron but heavier. Nobody had predicted it, and nobody knew what it was for.",
      "That was only the beginning. When physicists smashed nuclei together at higher and higher energies, new particles came out by the hundred. They hadn't been hiding inside the nuclei. The energy of the crash had turned into new mass, by E = m c². Most of them fall apart in less than a millionth of a second.",
      "What do you do with a zoo like that? We're back to watching the game without the rulebook, and one good way to start is to look for something that never changes.",
    ] },
    { kind: "work", title: "What never changes", body: [
      "No matter how violent a collision is, some totals always come out the same. Electric charge is one of them. Another is the number of baryons, which are protons, neutrons and their heavier relatives, as long as you count each of their antiparticles as minus one.",
      "Let's check both totals in a real collision, where two fast protons crash and out come three protons and one antiproton.",
    ], lines: [
      { do: "Charge: 1 + 1 = 2 before, and 1 + 1 + 1 − 1 = 2 after", why: "Each proton has a charge of +1, and the antiproton has the opposite, −1, so the total hasn't changed." },
      { do: "Baryons: 1 + 1 = 2 before, and 1 + 1 + 1 − 1 = 2 after", why: "The antiproton counts as minus one, so this total stays the same too. Nobody has ever seen a crash like this end with just the three protons.", ask: "Four heavy particles came out where two went in. Can the number of baryons still be the same?" },
      { do: "A lone proton: it stays", why: "By itself, a proton could only fall apart into lighter particles, because there's no energy to make heavier ones. One of those would have to be a baryon, to keep the total at 1. But the proton is the lightest baryon there is, so it has nothing to turn into." },
    ], end: "And indeed, nobody has ever seen a proton fall apart. This is the second way of testing a rule from the start of the lesson. We checked the totals, and we never had to follow what happened during the crash." },
    { kind: "read", title: "Strange particles and a gap in the pattern", body: [
      "Some of the new particles behaved oddly. They were made in an instant, but then they took about ten million million times longer than that to fall apart. And they were always made together with another odd one, never alone.",
      "That suggested a third total, which was named strangeness. In the crash, one particle gets +1 and the other gets −1, so the total is still zero. Once they've separated, though, neither can easily get rid of its strangeness, so they're stuck with it. Each one does fall apart eventually, so the rule can't be perfect. The strong force always keeps the total strangeness the same, but a much weaker force doesn't, and that one takes its time.",
      "When people sorted the particles by charge and strangeness, they fell into neat patterns. One of them is the triangle in the drawing, with rows of four, three, two and one, like bowling pins. The place at the tip was empty. So physicists predicted that a particle belonged there, and even what its mass should be, and in 1964 it turned up.",
    ], sketch: {
      after: 3, kind: "free", shows: "Ten places in a triangle that stands on its tip",
      parts: [
        ...[[-1, 0, 1, 2], [-1, 0, 1], [-1, 0]].flatMap((row, j) => row.map((q, i): Part => ({ circle: [(i - (row.length - 1) / 2) * 1.35, -1.2 * j], r: 0.44, fill: true, weight: "thin", tone: q < 0 ? "blue" : q > 0 ? "orange" : "gold", label: q < 0 ? "−1" : q > 0 ? `+${q}` : "0", side: "in", name: "particles" }))),
        { circle: [0, -3.6], r: 0.44, dash: true, tone: "orange", label: "?", side: "in", name: "tip" }, ...["0", "−1", "−2", "−3"].map((text, j): Part => ({ text, at: [-3.7, -1.2 * j], name: "strangeness" })), { text: "strangeness", at: [-3.7, 0.95], name: "strangeness" }, { text: "charge in the circles", at: [0.6, 0.95], name: "charge" },
      ],
      alt: "Ten places in a triangle that stands on its tip. The top row has strangeness 0 and four particles with the charges −1, 0, +1 and +2. The next has strangeness −1 and three, with −1, 0 and +1. The next has strangeness −2 and two, with −1 and 0. The tip, with strangeness −3, is empty and marked with a question mark.",
    } },
    { kind: "read", title: "Three quarks", body: [
      "When a pattern is that neat, there's usually something simpler underneath it. In this case it was that the particles are built from smaller pieces, called quarks. If we count in proton charges, an “up” quark has a charge of +2/3 and a “down” quark has −1/3. A proton is two ups and a down, which gives 2/3 + 2/3 − 1/3 = 1.",
      "Strangeness turned out to be simple too. A particle is strange if it contains a third sort of quark, the “strange” quark, which also has a charge of −1/3. The particle at the tip of the triangle is made of three strange quarks. Its charge should be −1/3 − 1/3 − 1/3 = −1, and that's what was found.",
    ], sketch: {
      after: 2, kind: "pair", names: ["Proton: +1", "At the tip: −1"], left: three("A proton", [["up", "+2/3", "orange"], ["up", "+2/3", "orange"], ["down", "−1/3", "blue"]]), right: three("The particle at the tip", [["strange", "−1/3", "purple"], ["strange", "−1/3", "purple"], ["strange", "−1/3", "purple"]]),
      alt: "The proton has charge +1. It holds two up quarks with +2/3 each and one down quark with −1/3. The particle at the tip of the triangle has charge −1. It holds three strange quarks with −1/3 each.",
    } },
    { kind: "read", title: "Pairs of quarks, and never one alone", body: [
      "Three quarks make a baryon. A quark can also team up with an antiquark, and then the pair is called a meson. Yukawa's pion is one of those. For example, an up quark and an antidown make a positive pion. The antidown has the opposite charge of a down, so the total is 2/3 + 1/3 = 1.",
      "Naturally, people tried to knock a single quark loose, but nobody has ever managed it. The trouble is that the pull between two quarks doesn't get weaker when you pull them apart, so you have to keep putting in more and more energy. Eventually there's enough energy to make a new quark and a new antiquark. The connection breaks, as in the last row of the drawing, and instead of a single quark you've got two complete mesons.",
    ], sketch: {
      after: 2, kind: "free", shows: "A quark and an antiquark that are pulled apart, in three stages",
      parts: [
        ...couple(-0.7, 0.7, 2.6, "near"), { text: "quark", at: [-1.95, 2.6], name: "near" }, { text: "antiquark", at: [2.25, 2.6], name: "near" }, ...couple(-3, 3, 1.2, "far"), ...[-1, 1].map((side): Part => ({ arrow: [[side * 3.45, 1.2], [side * 4.4, 1.2]], weight: "thin", name: "far" })),
        ...couple(-3.4, -2, -0.2, "two"), ...couple(2, 3.4, -0.2, "two"), ...[-2, 2].map((x): Part => ({ text: "new", at: [x, -0.9], name: "new" })),
      ],
      alt: "Three stages. A quark and an antiquark close together, joined by a band. The same two drawn far apart, with the band stretched. Then the band has broken, and at the break a new antiquark and a new quark have appeared, so that there are two pairs.",
    } },
    { kind: "read", title: "The other family", body: [
      "The electron isn't made of quarks. As far as anyone can tell, it isn't made of anything smaller at all. It belongs to a different family, called the leptons. That family also includes the muon, and the neutrinos, which have almost no mass and fly through the whole Earth as if it were hardly there.",
      "So after all those hundreds of particles, the ordinary matter around you needs only three. Up and down quarks make protons and neutrons, those make nuclei, and electrons surround them.",
    ] },
    { kind: "ask", question: "A neutron has no electric charge. Which three quarks could it be made of?", answer: 1, options: [
      { text: "Two ups and one down", why: "That adds up to 2/3 + 2/3 − 1/3 = 1, which is a proton." },
      { text: "One up and two downs", why: "Right. That adds up to 2/3 − 1/3 − 1/3 = 0. The charges inside cancel, but they're still there, and that's why a neutron acts like a tiny magnet even though it's neutral." },
      { text: "None, because something neutral cannot hold charges", why: "Neutral only means that the charges add up to zero. An atom is neutral too, and it's full of charges." },
    ] },
    { kind: "read", title: "Four forces", body: [
      "Now let's gather up the forces. As far as we know, everything that happens in the world comes from just four of them.",
      "The strong force holds quarks together, and nuclei too. At that distance the electromagnetic force is about a hundred times weaker, but it holds atoms together, and it's behind light, chemistry, friction and everything you touch. The other two are the weak force and gravity, and each of them is important for its own reason.",
    ] },
    { kind: "read", title: "The force that changes things", body: [
      "The weak force is about a million times weaker than the strong one, and it doesn't really hold anything together. What makes it special is that it can change one sort of quark into another, which no other force can do.",
      "A neutron left alone, for example, falls apart after about 15 minutes on average. One of its down quarks turns into an up quark, so the neutron becomes a proton, and an electron and an antineutrino fly out. (The charge still adds up: 0 before, and +1, −1 and 0 after.) The strange particles finally get rid of their strangeness in the same way.",
      "Without the weak force, the Sun wouldn't shine as it does. It gets its energy by joining single protons into larger nuclei, and along the way some of those protons have to turn into neutrons.",
    ] },
    { kind: "read", title: "The weakest one rules the sky", body: [
      "Gravity is by far the weakest of the four. Between two protons it's 10³⁶ times weaker than electricity, which itself is about 10² times weaker than the strong force, so that makes gravity about 10³⁸ times weaker than the strong force.",
      "And yet it's gravity that rules the planets and the stars. The strong and weak forces don't reach beyond a nucleus, so they're out of the running. Electricity reaches far enough, but it has two kinds of charge, and in anything large they cancel. Gravity only pulls. Every atom in the Earth adds its own tiny bit, and nothing ever takes any away.",
    ] },
    { kind: "work", title: "What carries the forces", body: [
      "If photons carry the electromagnetic force, what carries the others? The carriers of the weak force have been found, and they're more than 80 times as heavy as a proton. Let's see what Yukawa's rule says about that.",
    ], lines: [
      { do: "80 × 938 ≈ 75,000 MeV", why: "A proton is 938 MeV, so this is roughly the mass of one of the carriers." },
      { do: "197 ÷ 75,000 = 0.0026 units", why: "That's hundreds of times smaller than a proton.", ask: "The pion's reach was 1.4 units. How far do you think these heavy carriers get?" },
    ], end: "So the weak force has almost no reach at all. Two particles hardly ever get that close to each other, and that's the main reason it looks so weak." },
    { kind: "read", title: "Gluons, pions and gravitons", body: [
      "Quarks are held together by particles called gluons. Gluons have no mass, so you'd expect the strong force to reach across space the way electricity does. But gluons also pull on each other, and that keeps them bundled together between the quarks instead of spreading out.",
      "Then what holds one proton to the next? It's a leftover, much like the force between neutral atoms, which was left over from electricity. The part of it that reaches farthest is carried by pions, so Yukawa was right about that. The theory of quarks and gluons dates from 1973, but it's so hard to calculate with that computers couldn't get the proton's mass out of it to within a few percent until 2008.",
      "Gravity may have a carrier too, called the graviton. Ripples in gravity were first detected in 2015, but nobody has ever caught a single graviton.",
    ] },
    { kind: "ask", question: "You push a door open. Which basic force is really doing the pushing?", answer: 0, options: [
      { text: "The electromagnetic force", why: "Right. The electrons in your hand and in the door resist being crowded together, and they act on each other through their charge." },
      { text: "The strong force", why: "The strong force only reaches across a nucleus, which is about 100,000 times smaller than an atom. The nuclei in your hand never get that close to the ones in the door." },
      { text: "The force of gravity", why: "There is some gravity between you and the door, but it only pulls, and it's far too weak to notice." },
    ] },
    { kind: "read", title: "What we do not know", body: [
      "The whole collection of quarks, leptons and forces, except for gravity, is called the standard model. Its last missing piece was found in 2012. According to the model, there's a field that fills all of space, and quarks, electrons and the carriers of the weak force have mass because they feel it. The Higgs particle, the piece that was missing, is a ripple in that field.",
      "The model has passed almost every test we've given it, and still nobody thinks it's the end of the story. Why do the particles have the masses they have? A muon is 207 times as heavy as an electron and otherwise just the same, and we have no idea why. And nobody has a tested theory that brings gravity and quantum mechanics together.",
    ] },
    { kind: "read", title: "The dark part", body: [
      "There's a puzzle in the sky as well. The stars near the edge of a galaxy orbit so fast that the pull of everything we can see in there couldn't hold them. They should have flown off long ago, but they haven't.",
      "So there seems to be a lot of matter out there that we can't see, about five times as much as all the ordinary matter in the universe. We call it dark matter, but giving it a name doesn't mean we know what it is. On top of that, the universe is expanding faster and faster, and nobody knows what's driving it.",
      "So we've been watching the game for a few hundred years, and we've figured out a surprising number of the rules. But there are moves on the board right now that don't fit any of them, and we've seen what can come from looking hard at one of those.",
    ] },
  ],
  recap: [
    "In physics we guess rules and test them, and the experiment has the last word.",
    "Progress often means finding out that two things are really one, as with light and electricity.",
    "Charges make fields, and a shaken charge sends out waves. Radio, light and X-rays are all one family.",
    "Atoms follow quantum rules. Position and momentum can't both be exact, which keeps atoms from collapsing, and we can only predict the chances of what a particle will do.",
    "There are four basic forces: strong, electromagnetic, weak and gravity. The heavier a force's carrier, the shorter its reach.",
    "All the matter we know is made of quarks and leptons.",
    "We still don't know how gravity fits with quantum mechanics, or what dark matter is.",
  ],
};
