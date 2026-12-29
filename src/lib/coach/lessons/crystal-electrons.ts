import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "little-ball", habit: "picture", name: "Thought of a little ball",
    thinking: "A small ball among so many atoms ought to bump into them, and to get from one atom to the next it would have to climb the hill between them. That's how marbles behave, so it's natural to expect it here.",
    why: [
      "Light goes straight through a thick window pane, but not through a heap of the same glass crushed to bits. The heap has just as many atoms. What stops the light there isn't the glass, it's the disorder.",
      "An electron in a crystal is a wave, too. Each atom passes a little of it on, and in a regular row all those little parts stay in step. It doesn't need a push to get across, either. It leaks through the hill, just as it did in ammonia.",
    ],
    fix: "Picture an amplitude being handed from atom to atom, and ask whether the atoms are all alike. If they are, nothing throws the wave back.",
    always: "Atoms aren't in the way. Breaks in their pattern are.",
  },
  {
    id: "asks-for-place", habit: "picture", name: "Looked for a place",
    thinking: "Things usually have a place, so you looked for the spot in the crystal that the words must mean. The word “band” doesn't help, because in everyday life a band is a strip of something.",
    why: [
      "Think of a singer's range. It goes from a low note to a high one, and nobody asks where in the room it is. An energy band is that kind of range. It runs from the lowest energy an electron can have in this crystal to the highest.",
      "And a wave with one definite energy is equally strong at every atom. So we know its energy exactly, but it isn't in any particular place.",
    ],
    fix: "Check the unit. A band is measured in electronvolts, and a place would be measured in nanometers.",
    always: "Electronvolts measure an energy, never a place.",
  },
  {
    id: "one-part-only", habit: "part", name: "Missed a part, or took one twice",
    thinking: "One piece stood out, and you worked with that. Another is easy to overlook, like the second neighbor, another direction in the crystal, or what the ordinary atoms contribute. Or a piece got counted twice because it was already hidden in another number.",
    why: [
      "Count who feeds an atom. In a row it has one neighbor on the left and one on the right, and both of them feed it. With only one neighbor you'd have a pair of atoms, and a pair has just the two levels E₀ − A and E₀ + A.",
      "Here's a quick test. Set the piece you used to zero and ask what's left. For a wave that meets an odd atom, the links are still there. For a crystal in three dimensions, two more directions are.",
    ],
    fix: "Sketch the atom with all its neighbors and draw a line for each link. Then go through the lines one by one.",
    always: "Draw the atom with all its neighbors, and count every link once.",
  },
  {
    id: "wrong-zero", habit: "names", name: "Measured from the wrong place",
    thinking: "Nearly every number here is measured from something, such as the middle of the band, its bottom, or the total. The size you found means something, but it's measured from a different place than the question had in mind.",
    why: [
      "A diver 5 m below the boat is only 2 m below a rope that hangs 3 m deep, and both numbers are true. In the same way, an electron can be 2.5 eV below E₀ and only 0.5 eV below the band.",
      "It happens with fractions, too. If one wave in five comes back, that's one for every four that go on. One fifth and one quarter tell the same story, but only one of them fits your formula.",
    ],
    fix: "Draw three lines, for the top of the band, E₀ and the bottom, and mark the energy. For a percentage, say what the whole is. Then measure from where the question does.",
    always: "Before you use a number, say what it's measured from.",
  },
  {
    id: "whole-turns", habit: "picture", name: "Counted turns that nobody can see",
    thinking: "An arrow that turns by 270° has turned farther than one that turns by 90°, so the two waves ought to be different. That would be right if you could watch the arrow the whole time.",
    why: [
      "Close your eyes while a friend turns the hand of a clock that's at 12. When you open them, it's at 9. Did it go three quarters forward or one quarter back? You can't know, and nothing you do afterward will tell you.",
      "Between two atoms there's no arrow to watch. All we have is the arrow at one atom and the arrow at the next. If two waves agree at every atom, they're the same wave.",
    ],
    fix: "Take away full turns of 360° until the angle is between −180° and +180°. A negative angle means the arrow turns backward.",
    always: "Take away whole turns until at most half a turn is left.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Got the direction backward",
    thinking: "You had the right pieces, but one sign went the other way. That's easy to do here, with a cosine that's negative beyond a quarter turn, waves that run backward, and a square that sometimes has to be subtracted instead of added.",
    why: [
      "At kb = 0 all the arrows agree and the energy is as low as it gets, E₀ − 2A. As kb grows to half a turn, the energy has to climb to the top, E₀ + 2A. If yours goes down along the way, a minus sign got lost.",
      "It's the same with the speed. On the right side of the graph the curve rises and the lump moves right. On the left side the curve falls, and the lump moves left.",
    ],
    fix: "Before you calculate, decide whether the answer should be above or below E₀, to the right or to the left. Compare when you're done.",
    always: "Decide above or below, right or left, before you calculate.",
  },
  {
    id: "height-for-slope", habit: "change", name: "Took the height for the slope",
    thinking: "For a ball or a car, more energy always means more speed. So it seems that the electron with the highest energy in the band should also be the fastest.",
    why: [
      "Think of a road over a hill. At the top you're as high as you can get, but the road there is level. It's steepest somewhere on the way up. How high and how steep are two different things.",
      "The speed of a lump is the slope of the energy curve. The curve is flat at the bottom and at the top of the band, so the lump stands still there. It's fastest halfway up.",
    ],
    fix: "For the energy, read the height of the curve, which comes from the cosine. For the speed, read how steep it is, which comes from the sine.",
    always: "Energy is the height of the curve, speed is its slope.",
  },
  {
    id: "always-forward", habit: "everyday", name: "Expected a push to speed it up",
    thinking: "Whatever you push speeds up in the direction of the push. You've seen it ten thousand times, with every cart and every door, so an electron should do it, too.",
    why: [
      "The push makes k grow, and it grows steadily. But k isn't the speed. The speed is the slope of the band, and past the middle that slope gets smaller. So up there, a larger k means a slower electron.",
      "Don't forget the crystal. Near the top of the band each atom sends back a little of the wave, and all those returns are nearly in step. The closer your push brings the wave to that point, the harder the crystal pushes back.",
    ],
    fix: "Take it in two steps. First, the push makes k larger. Then look at the speed curve and see what a larger k does there.",
    always: "The push changes k, and the band turns k into a speed.",
  },
  {
    id: "still-means-stays", habit: "change", name: "Took standing still for staying still",
    thinking: "Its speed is zero, so nothing seems to be going on there. In a snapshot that looks like rest, and we're used to things at rest staying at rest.",
    why: [
      "Throw a ball straight up. At the highest point its speed is zero for an instant, but it doesn't hang there, because gravity keeps pulling.",
      "An electron at the top of the band is like that. Its speed is zero, but the force keeps changing k. A moment later it's a different wave, and that one moves.",
    ],
    fix: "Ask two questions: how fast is it now, and is anything changing it? The second one tells you what happens next.",
    always: "Zero speed doesn't mean zero change. Is something still pushing?",
  },
  {
    id: "upside-down", habit: "sums", name: "Had the fraction upside down",
    thinking: "You had the right numbers but put the wrong one on top, or multiplied where you needed to divide. With things as unfamiliar as a link or an effective mass, nothing warns you when that happens.",
    why: [
      "Say it in words. A large link means the electron gets across easily, and something that gets going easily is light. So in the mass, the link belongs on the bottom.",
      "Or try an extreme case. If the link is zero, the electron can never leave its atom, no matter how hard you push. That's an infinite mass, and you only get it with the link on the bottom.",
    ],
    fix: "Make one number huge, or zero, and ask what would have to happen. Then see whether your fraction does that.",
    always: "Make one number huge and see if the answer goes the right way.",
  },
  {
    id: "not-squared", habit: "scaling", name: "Missed how it grows",
    thinking: "Twice the distance, twice the effect is a natural first guess for anything. But here some numbers come in squared and others through a sine or a cosine, and one small ² is easily lost or put in the wrong place.",
    why: [
      "Try the chance to be thrown back with F = 1 and A = 1. Without the squares, 1/(1 + 2) is a third. But a chance is a length squared, and 1² over 1² + 2² is a fifth. Only with the squares do both chances come from the same triangle.",
      "In the mass, it's the distance. The energy near the bottom of the band grows as (kb)², so b comes in twice.",
      "And the speed follows a sine. From 30° to 90° the angle gets three times as large, but the sine only doubles, from 0.5 to 1.",
    ],
    fix: "Write down the formula with its squares, sines and cosines before you put in any numbers. Then work out each of them separately.",
    always: "Mark every ² and every sine before you put in the numbers.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is right, and you do need it along the way. After some work it's easy to feel you're finished. But the question wants the next step, or the other part.",
    why: [
      "Say what your number is. The angle kb isn't a speed yet. The link A isn't the width, because the band is four links wide. And the fraction that's thrown back isn't the fraction that goes on.",
      "The units give it away, too. An angle has no kilometers in it, and link times distance squared isn't a mass.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Say what your number is, then read the question once more.",
  },
  {
    id: "charge-travels", habit: "picture", name: "Thought that matter must have moved",
    thinking: "Something arrived at the other end, so it seems that something must have gone there, a charge or a whole atom. That's how it works in a pipe or on a road.",
    why: [
      "Pass a rumor down a long line of people. A minute later it's at the other end, and nobody has moved. A wave going around a stadium does the same.",
      "So watch one atom in the middle while the thing goes by. If the atom stays in its place and keeps all its own electrons, then no matter and no charge came through. Only its state changed for a moment.",
    ],
    fix: "Pick one atom in the middle and write down what it has before, during and after. Whatever it handed on is what traveled.",
    always: "Watch one atom as it goes by. What does it hand on?",
  },
  {
    id: "blames-electron", habit: "cause", name: "Looked for the cause in the electron",
    thinking: "The current gets weaker, so something must be wrong with the electrons. Maybe there are fewer of them, or they're heavier or worn out. They carry the current, so it's natural to start with them.",
    why: [
      "Count them. In copper, one electron per atom is free, hot or cold. And the effective mass comes from the link and the distance between atoms, which hardly change when the wire warms up.",
      "Now look at what does change. In a hot wire the atoms shake, so the row isn't regular anymore. If the wire is pure copper and you cool it far down, the same electrons conduct a hundred times better.",
    ],
    fix: "First ask what happened to the pattern of the atoms. The electrons are the same as before.",
    always: "Ask what broke the pattern before you blame the electrons.",
  },
  {
    id: "adds-plainly", habit: "adding", name: "Added where a triangle belongs",
    thinking: "The odd atom lowers the energy and so do the links, so you gave the electron the full benefit of both. Adding them up like two prices seems natural.",
    why: [
      "The electron can't have both in full. To gain from the odd atom it has to sit there, and to gain from the links it has to spread out. So it compromises, and it gets less than the sum.",
      "In the formula, 2A and F are the short sides of a right triangle. With 2A = 4 and F = 3 the long side is 5, not 7.",
    ],
    fix: "Square 2A, square F, add them and take the root. Only then measure from where the question wants.",
    always: "2A and F are short sides: square, add, take the root.",
  },
  {
    id: "two-stories", habit: "limits", name: "Split up what one law covers",
    thinking: "The two things look so different, like something flying past and something that's caught, or an electron and a mere excitation. So it seems that each must have its own rules, and that one tells you nothing about the other.",
    why: [
      "Look at what goes into the equation: a row of identical places, a link and one odd place. It doesn't say whether the energy is inside the band or below it. The same line gives a traveling wave in one case and a fading wave in the other.",
      "All that matters about the odd atom is one number, F. Measure it by scattering, and you know how deep the trap is without ever looking into it.",
    ],
    fix: "Ask what goes into the equation for each of them. If it's the same, then what you learn from one is true for the other.",
    always: "If the equation is the same, one case tells you about the other.",
  },
];

const RAD = Math.PI / 180;
/** ħ²/m in eV nm², ħ in eV times a millionth of a millionth of a second, and 2/ħ as km/s for each eV and nm. */
const FREE = 0.0762, HBAR_PS = 6.582e-4, SPEED = 2 / 0.6582 * 1000;
/** The energy above E₀ that the rule of the row gives for a wave, from three atoms next to each other. It fits only if the imaginary part vanishes. */
const byHand = (A: number, degrees: number, at = 5) => {
  const hand = (n: number) => [Math.cos(n * degrees * RAD), Math.sin(n * degrees * RAD)], [l, c, r] = [hand(at - 1), hand(at), hand(at + 1)], fed = [-A * (l[0] + r[0]), -A * (l[1] + r[1])];
  return fed[0] * c[0] + fed[1] * c[1];
};
/** Lowest state of a long row with an atom in the middle that is lower by F, by letting the rule act again and again: its energy above E₀ and the share on that atom. */
const lowest = (A: number, F: number, atoms = 121) => {
  const middle = (atoms - 1) / 2, high = 2 * A + Math.abs(F);
  let row = Array.from({ length: atoms }, (_, i) => Math.exp(-Math.abs(i - middle) / 3)), energy = 0;
  for (let round = 0; round < 1500; round++) {
    const next = row.map((c, i) => high * c + A * ((row[i - 1] ?? 0) + (row[i + 1] ?? 0)) - (i === middle ? -F * c : 0)), size = Math.sqrt(next.reduce((s, c) => s + c * c, 0));
    energy = high - size; row = next.map((c) => c / size);
  }
  return { energy, share: row[middle] ** 2 };
};
/** Sends a wave through a row with one odd atom, atom by atom from the far side, and splits what is found in front into coming and going. */
const thrownBack = (A: number, F: number, degrees: number) => {
  const q = degrees * RAD, E = -2 * A * Math.cos(q), at = new Map<number, [number, number]>([[1, [Math.cos(q), Math.sin(q)]], [0, [1, 0]]]);
  for (let n = 0; n > -6; n--) { const [c, right] = [at.get(n)!, at.get(n + 1)!], own = (n === 0 ? F : 0) - E; at.set(n - 1, [(own * c[0]) / A - right[0], (own * c[1]) / A - right[1]]); }
  // In front: a e^(iqn) + b e^(−iqn) at two neighboring atoms.
  const [x, y] = [at.get(-5)!, at.get(-4)!], turn = (z: [number, number], w: number): [number, number] => [z[0] * Math.cos(w) - z[1] * Math.sin(w), z[0] * Math.sin(w) + z[1] * Math.cos(w)];
  const minus = (u: [number, number], v: [number, number]) => (u[0] - v[0]) ** 2 + (u[1] - v[1]) ** 2, coming = minus(turn(x, -q), y), going = minus(turn(x, q), y);
  return going / coming;
};

/** Rows in which something hops: the link, and the unit it is given in. */
const ROWS = [
  ["a row of metal atoms", "eV", [0.4, 0.5, 0.75, 0.8, 1.2, 1.5, 2]], ["a chain of carbon atoms", "eV", [2.4, 2.5, 2.8]], ["a row of large atoms with loose outer electrons", "eV", [0.6, 0.9, 1.1]],
  ["a stack of flat molecules in an organic crystal", "eV", [0.05, 0.08, 0.1, 0.15]], ["a row of tiny traps on a chip", "thousandths of an eV", [2, 5, 8, 12]], ["the inner shells of a row of atoms", "thousandths of an eV", [1.5, 3, 4]],
] as const;
/** "1 thousandth", "2 thousandths". */
const amount = (n: number, unit: string) => `${num(n)} ${Math.abs(round(n, 9)) === 1 ? unit.replace("thousandths", "thousandth") : unit}`;
/** Energies in units of A as the lesson writes them: A, −A, 0 and 1.53 A. */
const inA = (n: number) => { const x = round(n, 9); return x === 0 ? "0" : Math.abs(x) === 1 ? `${x < 0 ? "−" : ""}A` : `${num(x)} A`; };
/** A number below the line: a power of ten needs brackets there. */
const under = (n: number) => (num(n).includes("×") ? `(${num(n)})` : num(n));
const opts = (text: (n: number) => string) => (n: number, why: string, mistake: string, work?: string[]) => ({ text: text(n), value: n, why, mistake, ...(work && { work }) });
/** "above" or "below" for the solution lines. */
const side = (n: number) => (n < 0 ? "below" : "above");

const band: Idea = {
  id: "band", name: "One level becomes a band",
  spot: "You're given the link A, or a band's width, top or bottom, or an energy inside it. Or the question asks what a band is.",
  teach: [
    "A single pendulum has one rhythm. Join two identical ones with a rubber band and you get two rhythms, a slower one when they swing together and a quicker one when they swing against each other. Join a hundred in a row and there are a hundred rhythms, all between a slowest and a quickest. An electron in a row of atoms does the same thing with its energy.",
    "The lowest energy belongs to the wave where all the neighbors agree. Each atom is fed from the left and from the right, and each neighbor lowers the energy by A, so it's E₀ − 2A. The highest belongs to the wave where every atom is opposite to both neighbors, and that's E₀ + 2A. From one end to the other it's 4A.",
    "For a wave in between, the arrow turns by an angle kb from atom to atom, and the cosine of that angle tells you how much the neighbors agree. So E = E₀ − 2A cos kb. At 60° they agree by half, and the energy is E₀ − A.",
    "So the width depends only on how easily the electron gets across. If you move the atoms closer together, the link gets larger and the band gets wider.",
  ],
  see: {
    demo: { plot: "band" },
    guess: "Set the ease of hopping to 0.6 and read off the width of the band. Then halve it, to 0.3. Will the band get half as wide, or a quarter as wide? And will its lowest point move up or down?",
    saw: "At 0.6 the band is 2.4 wide, and at 0.3 it's 1.2. It's always four times the link. The lowest point moves up from −1.2 to −0.6, because an electron that hops less easily gains less by hopping.",
  },
  plan: [
    "Draw three lines, with E₀ in the middle, the bottom at E₀ − 2A and the top at E₀ + 2A.",
    "For a wave, find how far the arrow turns from one atom to the next, and take the cosine.",
    "Work out E = E₀ − 2A cos kb and mark it between your lines.",
    "In two or three directions, each direction adds its own −2A cos.",
    "Check which line the question measures from.",
  ],
  say: {
    ask: "A single atom has sharp levels. Why does a crystal have whole bands?",
    points: ["An electron can leak from one atom to the next", "The energy depends on how much neighboring amplitudes agree", "There are as many waves as atoms, with energies very close together", "They all lie between full agreement and full disagreement of neighbors"],
    model: "In a crystal the electron doesn't stay with one atom. It leaks to the neighbors, so its state is a wave over all of them. If neighboring amplitudes agree, the energy is lower than for a single atom, and if they're opposite, it's higher. There are as many different waves as atoms, with energies all the way from one extreme to the other. With billions of atoms, those energies are so close together that they look like one continuous band.",
  },
  step: "Three easy waves",
  before: { lesson: "hamiltonian", what: "two identical places joined by a link A, and the two levels E₀ − A and E₀ + A" },
  make: (r, level): Made | null => {
    const [what, unit, links] = r.pick(ROWS), A = r.pick(links);
    if (level === 1) {
      const kind = r.pick(["width", "link", "bottom", "top"] as const), W = 4 * A, back = kind === "link", value = { width: W, link: A, bottom: 2 * A, top: 2 * A }[kind];
      return {
        question: `An electron can move along ${what}. ${back ? `Its band is ${num(W)} ${unit} wide. How large is the link A from one to the next?` : `The link A from one to the next is ${amount(A, unit)}. ${{ width: "How wide is the band?", bottom: "How far below E₀ is the lowest energy the electron can have?", top: "How far above E₀ is the highest energy in the band?" }[kind]}`}`,
        right: { value, why: back ? `The band is four links wide, so A = ${num(W)} / 4 = ${num(A)}.` : kind === "width" ? `From E₀ − 2A to E₀ + 2A is 4A = 4 × ${num(A)} = ${num(W)}.` : `There are two neighbors and each contributes A, so it's 2 × ${num(A)} = ${num(2 * A)}.` },
        wrong: back
          ? [
              { value: W / 2, why: "Half the width is 2A. That comes from two neighbors, so A is half of it.", mistake: "one-part-only", work: [`${num(W)} / 2 = ${num(W / 2)}`] },
              { value: W, why: "That's the whole width, from bottom to top. A is a quarter of it.", mistake: "stopped-early" },
              { value: 4 * W, why: "You multiplied by 4. The band is wider than the link, so the link has to be smaller.", mistake: "upside-down", work: [`4 × ${num(W)} = ${num(4 * W)}`] },
            ]
          : kind === "width"
            ? [
                { value: 2 * A, why: "That's only from the middle to one edge, or the splitting of a pair of atoms. In a row there's 2A on each side of E₀.", mistake: "wrong-zero", work: [`2 × ${num(A)} = ${num(2 * A)}`] },
                { value: A, why: "A is the link to one neighbor. The band extends 2A to each side.", mistake: "one-part-only" },
                { value: 8 * A, why: "The 2A already includes both neighbors. From −2A to +2A is 4A.", mistake: "one-part-only", work: [`8 × ${num(A)} = ${num(8 * A)}`] },
              ]
            : [
                { value: A, why: "That's what one neighbor contributes. In a row each atom has two.", mistake: "one-part-only" },
                { value: 4 * A, why: `That's from the bottom to the top. E₀ is in the middle.`, mistake: "wrong-zero", work: [`4 × ${num(A)} = ${num(4 * A)}`] },
              ],
        typed: { unit, hint: "Each atom is fed by two neighbors. If both agree with it, the energy is 2A below E₀. If both are opposite, it's 2A above." },
        solution: ["At the bottom of the band all the arrows agree. Two neighbors feed each atom, so the energy is E₀ − 2A. At the top neighbors are opposite, and it's E₀ + 2A.", back ? `So the width is 4A, and A = ${num(W)} / 4 = ${num(A)} ${unit}.` : kind === "width" ? `So from one end to the other it's 4A = 4 × ${num(A)} = ${num(W)} ${unit}.` : `So the ${kind === "bottom" ? "lowest" : "highest"} energy is 2 × ${num(A)} = ${num(2 * A)} ${unit} ${kind === "bottom" ? "below" : "above"} E₀.`],
        sense: unit === "eV" && A >= 0.4 ? "The bands of outer electrons are typically a few electronvolts wide." : "The link is small here, so the band is narrow. With no link at all it would be a sharp level.",
        proof: () => { let [low, high] = [0, 0]; for (let d = -180; d <= 180; d++) { const e = byHand(1, d); low = Math.min(low, e); high = Math.max(high, e); } const wide = high - low; return { width: wide * A, link: W / wide, bottom: -low * A, top: high * A }[kind]; },
      };
    }
    if (level === 2) {
      if (r.chance(0.35)) {
        const [a, b, c] = [A, round(A * r.pick([0.25, 0.4, 0.5, 0.75, 1]), 3), round(A * r.pick([0.05, 0.1, 0.2, 0.5]), 3)], flat = r.chance(0.4), sum = a + b + (flat ? 0 : c), value = 4 * sum;
        return {
          question: `${flat ? "A single flat layer of atoms has a rectangular pattern" : "The atoms of a crystal are stacked in a box pattern"}. The links to the nearest atoms are ${num(a)} ${unit} in the first direction${flat ? ` and ${num(b)} in the second` : `, ${num(b)} in the second and ${num(c)} in the third`}. How wide is the band?`,
          right: { value, why: `Each direction contributes something between −2A and +2A, which is 4A of its own: 4 × (${num(a)} + ${num(b)}${flat ? "" : ` + ${num(c)}`}) = ${num(value)}.` },
          wrong: [
            { value: 4 * a, why: "That's a row in the first direction only. The other neighbors feed the atom, too.", mistake: "one-part-only", work: [`4 × ${num(a)} = ${num(4 * a)}`] },
            { value: 2 * sum, why: "That's from E₀ to one edge of the band. The other edge is just as far away on the other side.", mistake: "wrong-zero", work: [`2 × ${num(sum)} = ${num(2 * sum)}`] },
            ...(flat ? [] : [{ value: 4 * (a + b), why: "You left out the third direction. Its link is weaker, but those neighbors feed the atom, too.", mistake: "one-part-only", work: [`4 × ${num(a + b)} = ${num(4 * (a + b))}`] }]),
            { value: 8 * sum, why: "The 2A already includes both neighbors in that direction. From −2A to +2A is 4A.", mistake: "one-part-only", work: [`8 × ${num(sum)} = ${num(8 * sum)}`] },
          ],
          typed: { unit, hint: `Each atom has ${flat ? "four" : "six"} neighbors now, two in each direction. What does each pair contribute at the bottom, and what at the top?` },
          solution: [`The energy is E₀ plus a term −2A cos for each direction, each with its own link.`, "At the bottom of the band all the cosines are 1, and at the top they're all −1.", `So the width is 4 × ${num(a)} + 4 × ${num(b)}${flat ? "" : ` + 4 × ${num(c)}`} = ${num(value)} ${unit}.`],
          sense: "The more neighbors there are to agree or disagree with, the wider the band, so it's wider than for a single row.",
          proof: () => { let [low, high] = [9e9, -9e9]; for (let i = -180; i <= 180; i += 15) for (let j = -180; j <= 180; j += 15) for (let k = -180; k <= 180; k += 60) { const e = byHand(a, i) + byHand(b, j) + (flat ? 0 : byHand(c, k)); low = Math.min(low, e); high = Math.max(high, e); } return high - low; },
        };
      }
      const degrees = r.pick([20, 30, 40, 45, 50, 60, 70, 110, 120, 130, 135, 140, 150, 160]), cos = Math.cos(degrees * RAD), E = -2 * A * cos, bottom = r.chance(0.5), value = bottom ? E + 2 * A : E, low = num(E, bottom && value < 0.6 * A ? 4 : 3), text = (n: number) => amount(n, unit), opt = opts(text);
      return {
        question: `An electron moves along ${what}, with a link A of ${num(A)} ${unit}. Its arrow turns by ${degrees}° from one atom to the next. ${bottom ? "How far above the bottom of the band is its energy?" : "What is its energy, measured from E₀, with a minus sign if it's below?"} (cos ${degrees}° = ${num(cos)}.)`,
        right: { text: text(value), value, why: `E − E₀ = −2 × ${num(A)} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${low}.${bottom ? ` The bottom is at −${num(2 * A)}, so that's ${num(value)} above it.` : ""}` },
        wrong: [
          opt(bottom ? 2 * A - E : -E, `The minus sign in front of the cosine got lost. ${cos > 0 ? "The neighbors agree more than they disagree, so the energy is below E₀" : "The neighbors disagree more than they agree, so the energy is above E₀"}.`, "lost-direction", [`2 × ${num(A)} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(-E)}`, ...(bottom ? [`${num(-E, 4)} + ${num(2 * A)} = ${num(2 * A - E)}`] : [])]),
          opt(bottom ? E : E + 2 * A, bottom ? "That's measured from E₀. The bottom of the band is 2A lower." : "That's measured from the bottom of the band. E₀ is 2A higher.", "wrong-zero"),
          opt(bottom ? E / 2 + 2 * A : E / 2, "You let only one neighbor feed the atom. There are two, one on each side.", "one-part-only", [`−${num(A)} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(E / 2)}`, ...(bottom ? [`${num(E / 2)} + ${num(2 * A)} = ${num(E / 2 + 2 * A)}`] : [])]),
        ],
        solution: [`The arrow turns by ${degrees}° from one atom to the next, so kb = ${degrees}°, and its cosine is ${num(cos)}.`, `E = E₀ − 2A cos kb, so E − E₀ = −2 × ${num(A)} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${low} ${unit}.`, bottom ? `The bottom of the band is at −2A = −${num(2 * A)}. Measured from there, the energy is ${low} + ${num(2 * A)} = ${num(value)} ${unit}.` : `That's ${side(E)} E₀.`],
        sense: `The energy has to be between ${bottom ? `0 and ${num(4 * A)}` : `−${num(2 * A)} and +${num(2 * A)}`}, and it is. At 90° it would be ${bottom ? `${num(2 * A)}, halfway up` : "exactly E₀"}.`,
        proof: () => byHand(A, degrees) + (bottom ? 2 * A : 0),
      };
    }
    if (r.chance(0.5)) {
      const apart = r.pick([5, 6, 8, 9, 10]), low = r.pick([0.2, 0.3, 0.4, 0.5, 0.75]), high = r.pick([0.6, 0.8, 0.9, 1, 1.2, 1.5]), gap = apart - 2 * low - 2 * high, squeeze = r.chance(0.4), times = apart / (2 * (low + high));
      if (gap < 0.6) return null;
      if (squeeze) return {
        question: `The atoms of a substance have two levels, ${apart} eV apart. When they form a row, the link is ${num(low)} eV for the lower level and ${num(high)} eV for the upper one. Now the row is squeezed, and both links grow by the same factor. At what factor do the two bands touch?`,
        right: { value: times, why: `The middles of the bands are ${apart} eV apart. The bands touch when 2A of one plus 2A of the other fills that distance, and right now it's ${num(2 * (low + high))} eV.` },
        wrong: [
          { value: apart / (4 * (low + high)), why: "You used the full widths. Only the upper half of the lower band and the lower half of the upper band are between the two levels.", mistake: "wrong-zero", work: [`${apart} / (4 × ${num(low + high)}) = ${num(apart / (4 * (low + high)))}`] },
          { value: apart / (low + high), why: "Each atom has two neighbors, so each band extends 2A from its middle, not A.", mistake: "one-part-only", work: [`${apart} / ${num(low + high)} = ${num(apart / (low + high))}`] },
          { value: apart / (2 * high), why: "You let only the upper band spread. The lower one spreads toward it, too.", mistake: "one-part-only", work: [`${apart} / ${num(2 * high)} = ${num(apart / (2 * high))}`] },
        ],
        typed: { unit: "times", hint: "How far does each band extend from its own middle toward the other one? Together, those two distances have to fill the space between the middles." },
        solution: [`The top of the lower band is 2 × ${num(low)} = ${num(2 * low)} eV above its middle. The bottom of the upper band is 2 × ${num(high)} = ${num(2 * high)} eV below its middle.`, `Together they take up ${num(2 * (low + high))} eV of the ${apart} eV between the middles.`, `If both links grow by some factor, this grows by the same factor. It has to become ${apart}, so the factor is ${apart} / ${num(2 * (low + high))} = ${num(times)}.`],
        sense: "Links grow very quickly as atoms get closer, so this really happens under great pressure, and some insulators become metals.",
        proof: () => solve((f) => { let [top, floor] = [-9e9, 9e9]; for (let d = 0; d <= 180; d += 5) { top = Math.max(top, byHand(low * f, d)); floor = Math.min(floor, apart + byHand(high * f, d)); } return top - floor; }, 0, 60),
      };
      return {
        question: `The atoms of a substance have two levels, ${apart} eV apart. In a row of these atoms each level spreads into a band around its own middle. The link is ${num(low)} eV for the lower level and ${num(high)} eV for the upper one. How large is the gap left between the two bands?`,
        right: { value: gap, why: `The lower band extends ${num(2 * low)} up, and the upper one ${num(2 * high)} down. That leaves ${apart} − ${num(2 * low)} − ${num(2 * high)} = ${num(gap)} eV.` },
        wrong: [
          { value: apart - 4 * low - 4 * high, why: "You subtracted the full widths. Only one half of each band is between the two levels.", mistake: "wrong-zero", work: [`${apart} − ${num(4 * low)} − ${num(4 * high)} = ${num(apart - 4 * low - 4 * high)}`] },
          { value: apart - low - high, why: "Each atom has two neighbors, so each band extends 2A from its middle, not A.", mistake: "one-part-only", work: [`${apart} − ${num(low)} − ${num(high)} = ${num(apart - low - high)}`] },
          { value: apart, why: "That's the distance between the levels in single atoms. In the crystal both of them spread toward each other.", mistake: "stopped-early" },
          { value: apart - 2 * high, why: "The lower level spreads, too.", mistake: "one-part-only", work: [`${apart} − ${num(2 * high)} = ${num(apart - 2 * high)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "eV", hint: "Draw both middles. Where is the top of the lower band, and where is the bottom of the upper one?" },
        solution: [`Put the middle of the lower band at 0. Its top is then at 2 × ${num(low)} = ${num(2 * low)} eV.`, `The middle of the upper band is at ${apart} eV. Its bottom is 2 × ${num(high)} = ${num(2 * high)} lower, at ${num(apart - 2 * high)} eV.`, `That leaves ${num(apart - 2 * high)} − ${num(2 * low)} = ${num(gap)} eV between them, where no wave can travel.`],
        sense: gap >= 3.2 ? "A photon of visible light has at most about 3.1 eV. It can't lift an electron across this gap, so the crystal could be as clear as glass." : "A photon of visible light has about 1.7 to 3.1 eV, so at least some of it can lift electrons across this gap.",
        proof: () => { let [top, floor] = [-9e9, 9e9]; for (let d = -180; d <= 180; d++) { top = Math.max(top, byHand(low, d)); floor = Math.min(floor, apart + byHand(high, d)); } return floor - top; },
      };
    }
    const share = r.pick([-0.9, -0.75, -0.6, -0.5, -0.3, 0.25, 0.4, 0.5, 0.7, 0.8]), E = round(2 * A * share, 3), cos = -E / (2 * A), degrees = Math.acos(cos) / RAD, value = 360 / degrees;
    return {
      question: `An electron in ${what} has an energy ${amount(Math.abs(E), unit)} ${side(E)} E₀. The link A is ${num(A)} ${unit}. How many atoms long is its wave? (Over one wavelength the arrow makes one full turn.)`,
      right: { value, why: `cos kb = ${num(cos)}, so the arrow turns by ${num(degrees)}° from atom to atom. A full turn takes 360 / ${num(degrees)} = ${num(value)} atoms.` },
      wrong: [
        { value: 360 / (180 - degrees), why: `The sign got flipped. ${E < 0 ? "Below E₀ the neighbors agree more than they disagree, so the cosine is positive" : "Above E₀ the neighbors disagree more than they agree, so the cosine is negative"}.`, mistake: "lost-direction", work: [`cos kb = ${num(-cos)}, so kb = ${num(180 - degrees)}°`, `360 / ${num(180 - degrees)} = ${num(360 / (180 - degrees))}`] },
        { value: degrees, why: "That's the angle in degrees from one atom to the next. How many of those steps make a full turn?", mistake: "stopped-early", work: [`kb = ${num(degrees)}°`] },
        ...(Math.abs(E) < A ? [{ value: 360 / (Math.acos((-E) / A) / RAD), why: "You let only one neighbor feed the atom, so you divided by A. There are two of them, which makes it 2A.", mistake: "one-part-only", work: [`cos kb = ${num(-E / A)}, so kb = ${num(Math.acos(-E / A) / RAD)}°`, `360 / ${num(Math.acos(-E / A) / RAD)} = ${num(360 / (Math.acos(-E / A) / RAD))}`] }] : []),
        { value: 180 / degrees, why: "That's half a wave. After 180° the arrow points the opposite way, and it takes 360° to get back.", mistake: "one-part-only", work: [`180 / ${num(degrees)} = ${num(180 / degrees)}`] },
      ],
      typed: { unit: "atoms", hint: "Get the cosine from E − E₀ = −2A cos kb, and then the angle. How many of those angles fit into 360°?" },
      solution: [`From E − E₀ = −2A cos kb: ${num(E)} = −${num(2 * A)} × cos kb, so cos kb = ${num(cos)}.`, `The angle with this cosine is ${num(degrees)}°. That's how far the arrow turns from one atom to the next.`, `A full turn takes 360 / ${num(degrees)} = ${num(value)} steps.`],
      sense: E < 0 ? "Low in the band the waves are long. The very lowest one is infinitely long, because there all the arrows agree." : "High in the band the waves are short. The shortest one that means anything is two atoms long.",
      proof: () => 360 / solve((d) => byHand(A, d) - E, 0.5, 179.5),
    };
  },
};

const waves: Idea = {
  id: "waves", name: "Arrows along a row",
  spot: "An arrow turns by some angle from atom to atom, and you're asked which waves are the same, how many there are, or which ones fit on a ring.",
  teach: [
    "Lay a row of small paper clocks on the table, each with a single hand. The hands are the arrows of the electron, one for each atom, with nothing in between. For a wave, turn each hand by the same angle compared with the one before, say 30°. After twelve clocks the hand is back where it was, so this wave is twelve atoms long.",
    "Now turn each hand 330° farther than the one before. When you lay them out, you'll find a row that turns the other way by 30° each time. Clock for clock, it's the same picture. You can't tell 330° forward from 30° back, because there's nothing to see between two clocks.",
    "So every angle that means something is between −180° and +180°. At 180° each hand is opposite to the next. That makes a wave two atoms long, and none can be shorter.",
    "Close the row into a ring, and the last clock has to fit the first. So all the steps together must add up to a whole number of turns: none, one, two and so on. With N clocks there are N ways to do that, and after that they repeat.",
  ],
  see: {
    demo: { plot: "ringlevels" },
    guess: "The corners of this figure are the levels of a ring, measured from E₀ in units of A. (Ignore the numbers beside it for now.) How many corners will a ring of 6 atoms have, and at how many different heights? And a ring of 4? Guess, then set the number of atoms.",
    saw: "Six atoms give six corners at four heights: −2, −1 twice, +1 twice and +2. Four atoms give −2, 0 twice and +2. There are as many waves as atoms, and the pairs are waves that run around the ring in opposite directions.",
  },
  plan: [
    "Write down the angle the arrow turns from one atom to the next.",
    "Take away full turns until it's between −180° and +180°. A minus sign means backward, so that wave runs to the left.",
    "The length of the wave, in atoms, is 360° divided by the size of this angle.",
    "On a ring of N atoms, the angle has to be a whole number of turns divided by N.",
    "For the energy, take the cosine of the angle: E₀ − 2A cos.",
  ],
  say: {
    ask: "Why can't an electron's wave in a crystal be shorter than two atoms, when light can have any wavelength?",
    points: ["The wave exists only at the atoms, with nothing in between", "What counts is how far the arrow turns from one atom to the next", "The largest turn is half a turn, where each arrow is opposite to the next", "Turning more than that is the same as turning less the other way"],
    model: "In a crystal the electron has an amplitude at each atom and none in between. So all a wave can do is turn its arrow by some angle from one atom to the next. The most it can turn is half a turn, and then every second arrow points the same way, which is a wave two atoms long. If I turn it farther, that's the same as turning it less in the other direction. So a shorter wave would really be a longer one in disguise.",
  },
  step: "Why k ends at π",
  before: { lesson: "algebra", what: "turning an arrow by multiplying it by e to the power i times an angle" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const big = r.pick([190, 200, 210, 225, 230, 240, 250, 260, 270, 280, 290, 300, 310, 315, 320, 330, 340, 380, 390, 400, 405, 420, 440, 450, 480, 500, 510, 530, 560, 600, 630, 660]), sign = r.sign(), fold = ((big + 180) % 360) - 180, right = sign * fold;
      const say = (d: number) => (d === 180 || d === -180 ? "Half a turn" : `${Math.abs(d)}° ${d > 0 ? "forward" : "backward"}`), text = say(right), how = r.pick(["the arrow of a wave turns", "an electron's arrow turns", "the amplitude of an electron turns"]);
      const wrong: [string, string, string][] = [
        [say(-right), fold < 0 ? `The size is right. But ${big}° ${sign > 0 ? "forward" : "backward"} falls short of ${big > 360 ? "two full turns" : "a full turn"}, so it's the same as a turn the other way.` : "The size is right, but taking away full turns doesn't flip the direction here.", "lost-direction"],
        [say(sign * (big - 180)), "You took away half a turn, which leaves the arrow pointing the opposite way. Only full turns of 360° change nothing.", "whole-turns"],
        ["No other one, since every angle gives its own wave", "Nothing tells you what the arrow does between two atoms. If the arrows agree at every atom, it's the same wave.", "whole-turns"],
        [say(-sign * big), "The same angle the other way ends up somewhere else, unless it's half a turn or a full one.", "whole-turns"],
      ];
      return {
        question: `Along a row of atoms, ${how} ${big}° ${sign > 0 ? "forward" : "backward"} from each atom to the next. Which wave is that the same as?`,
        right: { text, value: text, why: `${big}° and ${big > 540 ? "two full turns" : "one full turn"} differ by ${Math.abs(big - (big > 540 ? 720 : 360))}°. So at every atom the arrow points as if it had turned ${text} each time.` },
        wrong: wrong.map(([t, why, mistake]) => ({ text: t, value: t, why, mistake })),
        solution: [`A full turn is 360°, and it changes nothing at the atoms.`, `Take ${big > 540 ? "two full turns" : "one full turn"} away: ${big} − ${big > 540 ? 720 : 360} = ${num(big - (big > 540 ? 720 : 360))}°${sign < 0 ? ", counted backward" : ""}.`, `${fold < 0 ? "The minus sign flips the direction" : "What's left goes the same way"}. So the arrow really turns ${text} from atom to atom.`],
        sense: "The answer has to be between half a turn forward and half a turn backward. Every other angle is one of these in disguise.",
        proof: () => { for (let d = -179; d <= 180; d++) if (Array.from({ length: 9 }, (_, n) => n).every((n) => Math.hypot(Math.cos(n * d * RAD) - Math.cos(n * sign * big * RAD), Math.sin(n * d * RAD) - Math.sin(n * sign * big * RAD)) < 1e-6)) return say(d); return "none"; },
      };
    }
    if (level === 2) {
      const N = r.pick([5, 6, 8, 9, 10, 12, 15, 16, 18, 20]), s = r.int(1, Math.floor(N / 2)), kind = r.pick(["energy", "energy", "count", "angle"] as const), degrees = (360 * s) / N, cos = round(Math.cos(degrees * RAD), 12) * (4 * s === N ? 0 : 1), turns = s === 1 ? "one full turn" : `${s} full turns`;
      if (kind === "count") {
        const M = r.pick([7, 11, 14, 24, 30, 50, 100]) + r.int(0, 9);
        return {
          question: `${M} identical atoms form a ring, and one extra electron can hop from each atom to the next. How many different waves with a definite energy are there?`,
          right: { value: M, why: `The arrow can make 0, 1, 2 and so on up to ${M - 1} full turns on its way around. ${M} turns are the same as none.` },
          wrong: [
            { value: Math.floor(M / 2) + 1, why: "That's how many different energies there are. Two waves running in opposite directions share an energy, but they're still two states.", mistake: "one-part-only" },
            { value: 2 * M, why: "You counted each wave twice. One extra full turn in every step gives nothing new.", mistake: "whole-turns", work: [`2 × ${M} = ${2 * M}`] },
            { value: M * M, why: "That's how many entries the table of all the links has. The number of states is the number of atoms.", mistake: "stopped-early", work: [`${M} × ${M} = ${num(M * M)}`] },
          ],
          typed: { unit: "waves", hint: "How many full turns can the arrow make on the way around before the picture repeats itself?" },
          solution: ["When you've gone once around the ring, the arrow has to be back where it began, so it has made a whole number of turns.", `With 0, 1, 2 and so on up to ${M - 1} turns, the steps from atom to atom are all different.`, `With ${M} turns each step would be a full turn, which is the same as none. So there are ${M} waves.`],
          sense: "There are as many waves as places. Whether you list the electron's places or its waves, nothing is lost or added.",
          proof: () => { const seen = new Set<string>(); for (let k = 0; k < 3 * M; k++) seen.add([Math.cos((2 * Math.PI * k) / M), Math.sin((2 * Math.PI * k) / M)].map((x) => Math.round(x * 1e6) / 1e6 + 0).join()); return seen.size; },
        };
      }
      const angle = kind === "angle", value = angle ? degrees : -2 * cos, text = (n: number) => (angle ? `${num(n)}°` : inA(n)), opt = opts(text);
      return {
        question: `${N} identical atoms form a ring. One extra electron is in a wave whose arrow makes ${turns} on the way around. ${angle ? "By what angle does the arrow turn from one atom to the next?" : "What is its energy, measured from E₀ in units of the link A, with a minus sign if it's below?"}`,
        right: { text: text(value), value, why: `${s === 1 ? "One turn" : `${s} turns`} spread over ${N} steps: ${num(360 * s)} / ${N} = ${num(degrees)}°.${angle ? "" : ` And −2 cos ${num(degrees)}° = ${num(value)}.`}` },
        wrong: angle
          ? [opt(360 / N, `That's the step for a single turn around the ring. This wave makes ${s}.`, "one-part-only", [`360 / ${N} = ${num(360 / N)}°`]), opt((360 * s) / (N - 1), `A ring of ${N} atoms has ${N} steps, because the last atom is a neighbor of the first.`, "one-part-only", [`${num(360 * s)} / ${N - 1} = ${num((360 * s) / (N - 1))}°`]), opt((180 * s) / N, "A full turn is 360°, not 180°.", "one-part-only", [`${num(180 * s)} / ${N} = ${num((180 * s) / N)}°`]), opt(s > 1 ? 360 / s : 180 / N, "You divided one full turn by the number of turns. It's all the turns together that get divided among the atoms.", "upside-down", [`360 / ${s} = ${num(360 / s)}°`])]
          : [opt(2 * cos, "The sign got flipped. When neighbors agree, the energy is below E₀.", "lost-direction", [`2 cos ${num(degrees)}° = ${num(2 * cos)}`]), opt(-cos, "Each atom has two neighbors in the ring, and both of them feed it.", "one-part-only", [`−cos ${num(degrees)}° = ${num(-cos)}`]), opt(-2 * Math.cos((360 / N) * RAD), "That's the wave with a single turn.", "one-part-only", [`−2 cos ${num(360 / N)}° = ${num(-2 * Math.cos((360 / N) * RAD))}`]), opt(-2 * round(Math.sin(degrees * RAD), 12) * (2 * s === N ? 0 : 1), "The energy comes from the cosine. The sine tells you how fast the lump moves.", "height-for-slope", [`−2 sin ${num(degrees)}° = ${num(-2 * Math.sin(degrees * RAD) * (2 * s === N ? 0 : 1))}`])],
        solution: [`There are ${N} steps on the way around, because the last atom is a neighbor of the first.`, `${s === 1 ? "One full turn is" : `${s} full turns are`} ${num(360 * s)}°, so each step gets ${num(360 * s)} / ${N} = ${num(degrees)}°.`, angle ? "That's the angle kb of this wave." : `The energy is −2A cos kb, and the cosine of ${num(degrees)}° is ${num(cos)}. So the energy is ${inA(value)}, measured from E₀.`],
        sense: angle ? `${N} steps of ${num(degrees)}° make ${num(360 * s)}°, so the arrow is back where it began.` : 2 * s === N ? "This is the top of the band. Every arrow is opposite to its neighbors, and running the other way around would be the very same wave." : `All the levels are between −2A and +2A. The wave with ${s} ${s === 1 ? "turn" : "turns"} the other way around has the same energy.`,
        proof: () => (angle ? solve((d) => d * N - 360 * s, 0, 400) : Math.round(byHand(1, degrees) * 1e9) / 1e9),
      };
    }
    if (r.chance(0.5)) {
      const degrees = r.pick([200, 210, 216, 225, 240, 252, 260, 270, 280, 288, 300, 306, 315, 320, 324, 330, 336, 340]), length = round(360 / degrees, 4), step = 360 / length, back = 360 - step, value = 360 / back, solid = r.pick(["a row of atoms", "a chain of carbon atoms", "a crystal, straight along one row of atoms"]);
      return {
        question: `Someone writes down a wave for an electron in ${solid}. It's ${num(length, 4)} atoms long and runs to the right. But a wave shorter than two atoms is always a longer one in disguise. How long is that longer wave, in atoms?`,
        right: { value, why: `From atom to atom the arrow turns by 360 / ${num(length, 4)} = ${num(step)}°. That's the same as ${num(back)}° backward, and 360 / ${num(back)} = ${num(value)} atoms.` },
        wrong: [
          { value: length, why: "At every atom the arrows of this short wave match those of a longer one that runs the other way.", mistake: "whole-turns" },
          { value: 2, why: "Two atoms is the shortest wave there is, with half a turn from atom to atom. This one turns by a different angle.", mistake: "one-part-only" },
          { value: back, why: "That's the angle from atom to atom, in degrees. How many of those steps make a full turn?", mistake: "stopped-early", work: [`360 − ${num(step)} = ${num(back)}`] },
        ],
        typed: { unit: "atoms", hint: "How far does the arrow turn from one atom to the next? Then take away a full turn." },
        solution: [`The wave as written is ${num(length, 4)} atoms long, so from one atom to the next the arrow turns by 360 / ${num(length, 4)} = ${num(step)}°.`, `A full turn changes nothing at the atoms, so this is the same as ${num(step)} − 360 = −${num(back)}°, a turn backward.`, `At ${num(back)}° per atom, a full turn takes 360 / ${num(back)} = ${num(value)} atoms.`, "The minus sign says that this wave runs to the left, even though it was written down as running to the right."],
        sense: "It's the wagon wheel in the movie again. It makes almost a full turn forward between pictures, so it seems to turn slowly backward.",
        proof: () => { const far = Array.from({ length: 8 }, (_, n) => n + 1), miss = (w: number) => far.reduce((sum, n) => sum + (Math.cos((n * 2 * Math.PI) / length) - Math.cos((n * 2 * Math.PI) / w)) ** 2, 0); let best = 2; for (let w = 2; w < 20; w += 0.005) if (miss(w) < miss(best)) best = w; return best; },
      };
    }
    const N = r.pick([5, 6, 7, 8, 9, 10, 12, 14, 16, 20, 24, 30]), [who, unit, links] = r.pick([["A molecule is a ring of carbon atoms", "eV", [2.4, 2.5, 2.8]], ["Tiny traps on a chip are set in a ring", "thousandths of an eV", [2, 5, 8, 12]], ["Dye molecules in a ring pass on an excitation", "eV", [0.05, 0.08, 0.1]]] as const), A = r.pick(links), cos = Math.cos((360 / N) * RAD), value = 2 * A * (1 - cos);
    return {
      question: `${who}. There are ${N} of them, all alike, and the link from each to the next is ${num(A)} ${unit}. How far above the lowest level is the next one? (cos ${num(360 / N)}° = ${num(cos)}.)`,
      right: { value, why: `The lowest wave makes no turn around the ring. The next one makes one full turn, so ${num(360 / N)}° per step, and that raises the energy by 2A (1 − ${num(cos)}) = ${num(value)}.` },
      wrong: [
        { value: (4 * A) / N, why: "You divided the band evenly among the waves. But the levels follow a cosine, so they aren't evenly spaced, and most of them come in pairs.", mistake: "not-squared", work: [`4 × ${num(A)} / ${N} = ${num((4 * A) / N)}`] },
        { value: 2 * A * cos, why: "That's how far the level is from E₀. The lowest one is 2A below E₀.", mistake: "wrong-zero", work: [`2 × ${num(A)} × ${num(cos)} = ${num(2 * A * cos)}`] },
        { value: A * (1 - cos), why: "Each place in the ring has two neighbors, and both feed it.", mistake: "one-part-only", work: [`${num(A)} × (1 − ${num(cos)}) = ${num(A * (1 - cos))}`] },
      ],
      typed: { unit, hint: "Which two waves are lowest? How many turns does the arrow make around the ring in each of them?" },
      solution: ["In the lowest wave all the arrows are the same. There's no turn, and the energy is E₀ − 2A.", `The next one makes one full turn around the ring. With ${N} steps that's 360 / ${N} = ${num(360 / N)}° each.`, `Its energy is E₀ − 2A × ${num(cos)}.`, `The difference is 2A × (1 − ${num(cos)}) = ${num(value)} ${unit}.`],
      sense: "There are two such waves, one for each way around. The larger the ring, the smaller this step gets. In a real crystal it's far too small to see, so the band looks continuous.",
      // Another way: let the ring act on a list that has no part in common with the lowest wave, until only the next one is left.
      proof: () => { let row = Array.from({ length: N }, (_, i) => Math.cos((2 * Math.PI * i) / N) + 0.2 * Math.sin(i * 1.7)), size = 1; for (let t = 0; t < 4000; t++) { const mean = row.reduce((s, c) => s + c, 0) / N; row = row.map((c) => c - mean); const next = row.map((c, i) => 3 * c + row[(i + 1) % N] + row[(i + N - 1) % N]); size = Math.sqrt(next.reduce((s, c) => s + c * c, 0) / row.reduce((s, c) => s + c * c, 0)); row = next.map((c) => c / size); } return A * (5 - size); },
    };
  },
};

/** How strongly the energy curves near the bottom, taken from three points of the true curve, turned into a mass. */
const massOf = (A: number, b: number) => { const small = 0.5; return FREE / ((byHand(A, small) + byHand(A, -small) - 2 * byHand(A, 0)) / ((small * RAD) / b) ** 2); };

const mass: Idea = {
  id: "mass", name: "The mass a push feels",
  spot: "You're given the link A and the distance b and asked for the effective mass, or the other way around. Or an electron is light in one direction and heavy in another.",
  teach: [
    "Sit in a boat and push off from the dock. How quickly you get going depends on the boat, but also on the water that has to move along with it. For an electron, the crystal is the water. What you find by pushing is a mass for both together, and we call it m*. But a crystal can also help the electron along, and then m* is smaller than the electron's own mass.",
    "How do we find it? For any free particle the energy grows as the square of k, and the lighter the particle, the steeper the bowl. So look at how sharply the bottom of the band curves. The energy there is A (kb)² above the lowest point. A larger link makes the bowl steeper, and so does a larger distance, which counts twice because it's inside the square.",
    "So m* = ħ²/(2A b²). The link and the squared distance are on the bottom, which means that easy hopping over long steps makes a light electron. The handy form is m*/m = 0.0762/(2A b²), with A in eV and b in nanometers.",
    "If a crystal has different links along and across, there are two such numbers. The same electron is then easy to push one way and hard to push the other.",
  ],
  see: {
    demo: { plot: "bandspeed" },
    guess: "The atoms are 0.3 nm apart. Set the wave number times spacing to 0.1, near the bottom, and the link to 1 eV. Read off the mass. Now make the link five times smaller, 0.2 eV. Will the electron act lighter or heavier, and by how much?",
    saw: "At 1 eV it responds as if it had 0.4 times its mass, and at 0.2 eV as if it had 2.1 times its mass. A fifth of the link means five times the mass. The curve shows it, too, because the band is much flatter now.",
  },
  plan: [
    "Write down the link A in eV and the distance b in nanometers, for the direction in question.",
    "Square the distance.",
    "m*/m = 0.0762 / (2 A b²). To compare two directions, you only need A b².",
    "Check that a larger link or a larger distance makes it lighter.",
  ],
  say: {
    ask: "How can the same electron be light in one crystal and heavy in another?",
    points: ["The electron itself doesn't change", "When you push the electron, the crystal pushes on it, too", "If it hops easily to the next atom, it gets going easily", "Its effective mass only tells us how quickly it speeds up for a given push"],
    model: "Nothing happens to the electron itself. But in a crystal it can only get ahead by passing from atom to atom. If that's easy, a small push gets it going quickly, and we say it has a small effective mass. If the atoms hardly let it pass, the same push does very little, and it acts like something heavy. So the number tells you as much about the crystal as about the electron.",
  },
  step: "Light or heavy?",
  before: { lesson: "newtons-laws", what: "that mass tells you how hard it is to speed something up" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const A = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5, 2]), b = r.pick([0.25, 0.3, 0.35, 0.4, 0.45, 0.5]), value = FREE / (2 * A * b * b), what = r.pick(["an electron in a row of identical atoms", "an electron in a chain of identical molecules", "an electron that moves along one row of a crystal, with atoms"]);
      if (value > 8 || value < 0.05) return null;
      return {
        question: `Take ${what} ${num(b)} nm apart. The link from one to the next is ${num(A)} eV. How does its effective mass near the bottom of the band compare with the mass of a free electron? (ħ²/m = 0.0762 eV nm² for a free electron.)`,
        right: { value, why: `m*/m = 0.0762 / (2 × ${num(A)} × ${num(b)}²) = ${num(value)}.` },
        wrong: [
          { value: FREE / (2 * A * b), why: "The distance has to be squared, because it's inside the square of kb.", mistake: "not-squared", work: [`0.0762 / (2 × ${num(A)} × ${num(b)}) = ${num(FREE / (2 * A * b))}`] },
          { value: FREE / (A * b * b), why: "The 2 is missing. A free particle's energy is ħ²k² over twice its mass.", mistake: "one-part-only", work: [`0.0762 / (${num(A)} × ${num(b * b)}) = ${num(FREE / (A * b * b))}`] },
          { value: (2 * A * b * b) / FREE, why: "The fraction is upside down. A larger link has to make the electron lighter.", mistake: "upside-down", work: [`2 × ${num(A)} × ${num(b * b)} / 0.0762 = ${num((2 * A * b * b) / FREE)}`] },
          { value: 2 * A * b * b, why: "That's only the bottom of the fraction. Divide 0.0762 by it.", mistake: "stopped-early", work: [`2 × ${num(A)} × ${num(b * b)} = ${num(2 * A * b * b)}`] },
        ],
        typed: { unit: "× the free mass", hint: "m*/m = 0.0762 / (2 A b²). Square the distance first." },
        solution: ["Near the bottom of the band the energy is A b² k² above the lowest point. A free particle with the mass m* would have ħ²k²/(2m*). Set the two equal, and you get m* = ħ²/(2A b²).", `The distance squared is ${num(b)}² = ${num(b * b)} nm².`, `2 × ${num(A)} × ${num(b * b)} = ${num(2 * A * b * b)}, and 0.0762 / ${num(2 * A * b * b)} = ${num(value)}.`],
        sense: value < 1 ? "It's less than 1. This crystal passes the electron along so easily that it seems lighter than in empty space." : "It's more than 1. The electron has a hard time getting from atom to atom, so it seems heavy.",
        proof: () => massOf(A, b),
      };
    }
    if (level === 2) {
      if (r.chance(0.6)) {
        const [thing, one, two, near, steps] = r.pick([["A crystal is made of sheets", "within a sheet", "from sheet to sheet", [0.4, 0.5, 0.8, 1, 1.5, 2], [0.25, 0.3, 0.4]], ["A crystal is made of long chains", "along a chain", "from chain to chain", [0.8, 1, 1.5, 2, 2.5], [0.25, 0.3]], ["A crystal is made of stacks of flat molecules", "along a stack", "from stack to stack", [0.1, 0.15, 0.2, 0.25], [0.35, 0.4]]] as const);
        const [a1, b1] = [r.pick(near), r.pick(steps)], [a2, b2] = [r.pick(near[0] < 0.2 ? [0.002, 0.005, 0.01, 0.02] : [0.01, 0.02, 0.04, 0.05, 0.1]), r.pick([0.5, 0.6, 0.7, 0.8])], value = (a1 * b1 * b1) / (a2 * b2 * b2);
        if (value < 1.5 || value > 90) return null;
        return {
          question: `${thing}. The step ${one} is ${num(b1)} nm long, with a link of ${num(a1)} eV. The step ${two} is ${num(b2)} nm long, with a link of ${num(a2)} eV. How many times heavier is an electron ${two} than ${one}?`,
          right: { value, why: `The mass is proportional to 1/(A b²). So compare ${num(a1)} × ${num(b1 * b1)} = ${num(a1 * b1 * b1)} with ${num(a2)} × ${num(b2 * b2)} = ${num(a2 * b2 * b2)}.` },
          wrong: [
            { value: a1 / a2, why: "You compared only the links. The distances are different, too, and a longer step makes the electron lighter.", mistake: "one-part-only", work: [`${num(a1)} / ${num(a2)} = ${num(a1 / a2)}`] },
            { value: (a1 * b1) / (a2 * b2), why: "The distances have to be squared.", mistake: "not-squared", work: [`${num(a1 * b1)} / ${under(a2 * b2)} = ${num((a1 * b1) / (a2 * b2))}`] },
            { value: 1 / value, why: "The fraction is upside down. The electron is heavier where it's harder to hop.", mistake: "upside-down", work: [`${num(a2 * b2 * b2)} / ${under(a1 * b1 * b1)} = ${num(1 / value)}`] },
            { value: (a1 * b2 * b2) / (a2 * b1 * b1), why: "You used the distances the wrong way around. A longer step makes the electron lighter in that direction, not heavier.", mistake: "upside-down", work: [`${num(a1 * b2 * b2)} / ${under(a2 * b1 * b1)} = ${num((a1 * b2 * b2) / (a2 * b1 * b1))}`] },
          ],
          typed: { unit: "times", hint: "The ħ² and the 2 are the same in both directions, so just compare link × distance²." },
          solution: ["In each direction the mass is ħ² / (2 × link × distance²).", `${one[0].toUpperCase()}${one.slice(1)}: ${num(a1)} × ${num(b1)}² = ${num(a1 * b1 * b1)} eV nm².`, `${two[0].toUpperCase()}${two.slice(1)}: ${num(a2)} × ${num(b2)}² = ${num(a2 * b2 * b2)} eV nm².`, `The mass has these on the bottom, so it's ${num(a1 * b1 * b1)} / ${under(a2 * b2 * b2)} = ${num(value)} times larger ${two}.`],
          sense: "That's why crystals like this conduct well one way and badly the other. Graphite is the best-known example.",
          proof: () => massOf(a2, b2) / massOf(a1, b1),
        };
      }
      const [stuff, m, b] = r.pick([["gallium arsenide", 0.067, 0.565], ["indium phosphide", 0.08, 0.587], ["gallium nitride", 0.2, 0.45], ["a crystal of organic molecules", 1.5, 0.6], ["a crystal of organic molecules", 2.2, 0.55], ["a metal oxide", 0.3, 0.42], ["a metal oxide", 3, 0.4], ["zinc oxide", 0.24, 0.52]] as const), A = FREE / (2 * m * b * b), wide = r.chance(0.5), value = wide ? 4 * A : A;
      return {
        question: `In ${stuff} an electron at the bottom of the band has an effective mass of ${num(m)} times the free mass. Treat the crystal as rows of identical places ${num(b)} nm apart. ${wide ? "How wide would the band of one row be, in eV?" : "How large is the link A from one place to the next, in eV?"} (ħ²/m = 0.0762 eV nm² for a free electron.)`,
        right: { value, why: `Solving m*/m = 0.0762 / (2 A b²) for A gives A = 0.0762 / (2 × ${num(m)} × ${num(b)}²) = ${num(A)} eV.${wide ? ` The band is 4A wide, so ${num(value)} eV.` : ""}` },
        wrong: [
          { value: value * b, why: "The distance has to be squared.", mistake: "not-squared", work: [`0.0762 / (2 × ${num(m)} × ${num(b)}) = ${num(A * b)}`, ...(wide ? [`4 × ${num(A * b)} = ${num(4 * A * b)}`] : [])] },
          { value: 2 * value, why: "The 2 on the bottom got left out.", mistake: "one-part-only", work: [`0.0762 / (${num(m)} × ${num(b * b)}) = ${num(2 * A)}`, ...(wide ? [`4 × ${num(2 * A)} = ${num(8 * A)}`] : [])] },
          { value: value * m * m, why: "You put the mass on top. But a light electron hops easily, so a small mass means a large link.", mistake: "upside-down", work: [`0.0762 × ${num(m)} / (2 × ${num(b * b)}) = ${num(A * m * m)}`, ...(wide ? [`4 × ${num(A * m * m)} = ${num(4 * A * m * m)}`] : [])] },
          ...(wide ? [{ value: A, why: "That's the link. The band goes from 2A below the middle to 2A above it.", mistake: "stopped-early", work: [`A = ${num(A)}`] }] : []),
        ],
        typed: { unit: "eV", hint: `Solve the formula for A: A = 0.0762 / (2 × mass ratio × distance²).${wide ? " Then the width." : ""}` },
        solution: ["m*/m = 0.0762 / (2 A b²). Solve for the link: A = 0.0762 / (2 × m*/m × b²).", `The distance squared is ${num(b * b)} nm².`, `A = 0.0762 / (2 × ${num(m)} × ${num(b * b)}) = ${num(A)} eV.`, ...(wide ? [`The band is 4A = ${num(value)} eV wide.`] : [])],
        sense: m < 0.5 ? "The electron is light, so the link is large and the band is wide." : "The electron is heavy, so the link is small and the band is narrow.",
        proof: () => { const found = solve((a) => m - massOf(a, b), 1e-3, 100); return wide ? byHand(found, 180) - byHand(found, 0) : found; },
      };
    }
    if (r.chance(0.5)) {
      const ratio = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8]), push = r.pick([20, 30, 40, 45, 50, 60, 70]), tan = Math.tan(push * RAD) / ratio, value = Math.atan(tan) / RAD, [thing, light, heavy, line] = r.pick([["A crystal made of sheets", "along the sheets", "across the sheets", "the sheets"], ["A crystal made of chains", "along the chains", "across the chains", "the chains"], ["A box-shaped crystal", "in the first direction", "in the second direction", "the first direction"]] as const);
      if (value < 5) return null;
      return {
        question: `${thing} has electrons that are ${num(ratio)} times as heavy ${heavy} as ${light}. One of them, at rest at the bottom of the band, is pushed at a slant, at ${push}° to ${line}. At what angle to ${line} does it start to move?`,
        right: { value, why: `The push has a part in each direction. In the heavy one the electron gains ${num(ratio)} times less speed for the same push. So the tangent of its angle is tan ${push}° / ${num(ratio)} = ${num(tan)}, which means ${num(value)}°.` },
        wrong: [
          { value: push, why: "That would be right if it were equally heavy in all directions. Here it veers off toward the direction in which it's light.", mistake: "always-forward" },
          { value: Math.atan(Math.tan(push * RAD) * ratio) / RAD, why: "You made it veer toward the heavy direction. But it picks up less speed there for the same push.", mistake: "upside-down", work: [`tan ${push}° × ${num(ratio)} = ${num(Math.tan(push * RAD) * ratio)}`, `The angle with this tangent is ${num(Math.atan(Math.tan(push * RAD) * ratio) / RAD)}°.`] },
          { value: push / ratio, why: "It's the speed that gets divided by this number, not the angle. Work out both parts of the speed first, and then the angle.", mistake: "one-part-only", work: [`${push} / ${num(ratio)} = ${num(push / ratio)}°`] },
        ],
        typed: { unit: "degrees", hint: "Split the push into its two parts. In each direction, the speed gained is proportional to push divided by mass." },
        solution: [`Call the push 1. Its part ${light} is cos ${push}° = ${num(Math.cos(push * RAD))}, and the other part is sin ${push}° = ${num(Math.sin(push * RAD))}.`, `Call the light mass 1. In one unit of time the electron gains ${num(Math.cos(push * RAD))} in the light direction and ${num(Math.sin(push * RAD))} / ${num(ratio)} = ${num(Math.sin(push * RAD) / ratio)} in the heavy one.`, `The tangent of its angle is ${num(Math.sin(push * RAD) / ratio)} / ${num(Math.cos(push * RAD))} = ${num(tan)}.`, `The angle with this tangent is ${num(value)}°.`],
        sense: "The angle is smaller than that of the push. The electron slips off toward the easy direction, the way a sled follows the ruts in a slope.",
        proof: () => { let [vx, vy] = [0, 0]; const A = 1, B = 1 / ratio; let [kx, ky] = [0, 0]; for (let i = 0; i < 100; i++) { kx += 1e-4 * Math.cos(push * RAD); ky += 1e-4 * Math.sin(push * RAD); } vx = 2 * A * Math.sin(kx); vy = 2 * B * Math.sin(ky); return Math.atan2(vy, vx) / RAD; },
      };
    }
    const b0 = r.pick([0.3, 0.35, 0.4, 0.5]), closer = r.pick([4, 5, 8, 10]), times = r.pick([1.2, 1.3, 1.4, 1.5, 1.8]), b1 = b0 * (1 - closer / 100), before = r.pick([0.2, 0.4, 0.5, 0.8, 1.2]), value = before / (times * (b1 / b0) ** 2);
    return {
      question: `In a certain crystal the effective mass is ${num(before)} times the free mass. The crystal is squeezed until all distances have shrunk by ${closer} percent. With the atoms closer together, the link becomes ${num(times)} times as large. How does the effective mass compare with the free mass now?`,
      right: { value, why: `The mass is proportional to 1/(A b²). The link contributes a factor ${num(times)}, and the distance ${num(b1 / b0)}² = ${num((b1 / b0) ** 2)}. Together that's ${num(times * (b1 / b0) ** 2)}, and ${num(before)} / ${num(times * (b1 / b0) ** 2)} = ${num(value)}.` },
      wrong: [
        { value: before * times * (b1 / b0) ** 2, why: "The factor is upside down. If the electron hops more easily, it gets lighter.", mistake: "upside-down", work: [`${num(before)} × ${num(times * (b1 / b0) ** 2)} = ${num(before * times * (b1 / b0) ** 2)}`] },
        { value: before / times, why: "You took care of the link, but the step from atom to atom got shorter, too, and that makes the electron a bit heavier.", mistake: "one-part-only", work: [`${num(before)} / ${num(times)} = ${num(before / times)}`] },
        { value: before / (times * (b0 / b1) ** 2), why: "You used the distance the wrong way around. Shorter steps make the electron heavier.", mistake: "upside-down", work: [`${num(before)} / (${num(times)} × ${num((b0 / b1) ** 2)}) = ${num(before / (times * (b0 / b1) ** 2))}`] },
        { value: before * times, why: "A larger link makes it lighter, not heavier. And the distances changed, too.", mistake: "upside-down", work: [`${num(before)} × ${num(times)} = ${num(before * times)}`] },
      ],
      typed: { unit: "× the free mass", hint: "By what factor does A b² change? The mass changes by one over that factor." },
      solution: ["Since m* = ħ²/(2A b²), only the product A b² matters.", `The link becomes ${num(times)} times as large. The distance becomes ${num(b1 / b0)} of what it was, and squared that's ${num((b1 / b0) ** 2)}.`, `So A b² changes by the factor ${num(times)} × ${num((b1 / b0) ** 2)} = ${num(times * (b1 / b0) ** 2)}.`, `The mass has it on the bottom: ${num(before)} / ${num(times * (b1 / b0) ** 2)} = ${num(value)}.`],
      sense: "The link depends on the distance much more strongly than b² does, so squeezing a crystal usually makes its electrons lighter.",
      proof: () => { const A = solve((a) => before - massOf(a, b0), 1e-3, 100); return massOf(times * A, b1); },
    };
  },
};

const push: Idea = {
  id: "push", name: "Pushed through the band",
  spot: "An electron has a certain wave number, or a force pushes it for a while, and you're asked how fast it moves and which way.",
  teach: [
    "Take it in two parts. First, the push moves the electron along the k axis. That part is dull and steady, the same step every second, like a clock ticking. Then the band says how fast an electron with that k moves, and that part is anything but dull.",
    "The speed is the slope of the band. At the bottom the band is flat, so the speed is zero. By kb = 90° it's at its steepest, and the electron has its greatest speed, 2A b/ħ. Keep pushing, and the band flattens out again. At kb = 180° the electron stands still, even though you've been pushing the whole time.",
    "What happens then? Past 180° the wave is the same as one that turns backward, so it moves to the left. You're still pushing to the right, and it comes back toward you! At 360° it's back where it began. So in a perfect crystal a steady push doesn't make a steady current. It makes the electron swing back and forth.",
    "You never see this in a wire. Long before the arrow has turned even a quarter turn farther, a shaking atom knocks the electron off course and it starts over.",
  ],
  see: {
    demo: { plot: "bandspeed" },
    guess: "With the link at 1 eV, step the wave number up the way a steady push would: 0.3, then 1.6, then 3.0, and then −3.1, which is just past the end. Guess the speed each time. Does it keep rising? And which way does the electron move at −3.1?",
    saw: "You get 269, then 911, then 129 km/s, and then −38. The electron speeds up only as far as the middle of the band. After that the same push slows it down, and past the end it moves backward.",
  },
  plan: [
    "Find where it is on the kb axis now, with 0° as the bottom of the band and 180° as the top.",
    "Find how far the push takes it. The angle grows by force × distance b × time / ħ.",
    "If it went past 180°, take away 360°.",
    "The speed is (2A b/ħ) sin kb. It points forward from 0° to 180°, and backward past that.",
    "Ask whether more pushing would make the sine larger or smaller there.",
  ],
  say: {
    ask: "How can pushing an electron to the right slow it down?",
    points: ["The push makes its wave number k grow steadily", "The speed isn't k, it's the slope of the band at that k", "In the upper half of the band the curve gets flatter as k grows", "Near the top the atoms throw back more and more of the wave, all in step"],
    model: "The push does what it always does and makes k larger. But in a crystal the speed isn't the same thing as k. It's how steep the energy curve is at that k. In the lower half of the band the curve gets steeper, so the electron speeds up. In the upper half it gets flatter, because the wave is getting close to the one that every atom throws back in step. So there the same push takes speed away. It's the crystal that is pushing back.",
  },
  step: "Pushed forward, it slows down",
  before: { lesson: "beats", what: "that the speed of a lump of waves is the rate at which the frequency changes with the wave number" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const A = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5]), b = r.pick([0.25, 0.3, 0.4, 0.5]), degrees = r.pick([20, 30, 45, 60, 90, 120, 135, 150, 160, -30, -45, -60, -90, -120, -150]), top = SPEED * A * b, sin = Math.sin(degrees * RAD), v = top * sin, given = r.chance(0.6), text = (n: number) => (n === 0 ? "It stands still" : `${num(Math.abs(n))} km/s, to the ${n > 0 ? "right" : "left"}`);
      const wrong: [number, string, string, string[]?][] = [
        [top * Math.cos(degrees * RAD) * (Math.abs(degrees) === 90 ? 0 : 1), "You took the cosine, which gives the height of the energy curve. The speed is its slope, and that comes from the sine.", "height-for-slope", [`${num(top)} × cos ${degrees < 0 ? `(${num(degrees)}°)` : `${degrees}°`}`]],
        [-v, `The size is right. ${degrees > 0 ? "But the arrow turns forward, and up to half a turn that means moving to the right" : "But the arrow turns backward, so the wave runs to the left"}.`, "lost-direction"],
        [Math.sign(degrees) * top, "That's the greatest speed, and only a wave with a quarter turn per atom has it.", "one-part-only"],
        [(top * degrees) / 90, "You let the speed grow in proportion to the turn. It really follows a sine, which rises quickly at first, levels off at 90° and then falls.", "not-squared", [`${num(top)} × ${degrees < 0 ? `(${num(degrees)})` : degrees} / 90`]],
      ];
      return {
        question: `${given ? `In a row of atoms the fastest electrons move at ${num(top)} km/s.` : `In a row of atoms ${num(b)} nm apart the link is ${num(A)} eV. (2/ħ is ${num(SPEED, 4)} km/s for each eV and nanometer.)`} An electron is a lump of waves whose arrow turns by ${Math.abs(degrees)}° ${degrees > 0 ? "forward" : "backward"} from each atom to the next one on its right. How does it move?`,
        right: { text: text(v), value: text(v), why: `The speed is ${given ? "the greatest speed" : "(2A b/ħ)"} times the sine of ${num(degrees)}°: ${num(top)} × ${sin < 0 ? `(${num(sin)})` : num(sin)} = ${num(v)} km/s.` },
        wrong: wrong.map(([n, why, mistake, work]) => ({ text: text(n), value: text(n), why, mistake, ...(work && { work }) })),
        solution: ["The speed of a lump is the slope of the band, (2A b/ħ) sin kb. It's greatest where the sine is 1.", ...(given ? [] : [`The greatest speed is ${num(SPEED, 4)} × ${num(A)} × ${num(b)} = ${num(top)} km/s.`]), `The sine of ${num(degrees)}° is ${num(sin)}.`, `${num(top)} × ${sin < 0 ? `(${num(sin)})` : num(sin)} = ${num(v)} km/s. ${v > 0 ? "It's positive, so it moves to the right" : "It's negative, so it moves to the left"}.`],
        sense: Math.abs(degrees) > 90 ? "This is the upper half of the band. The electron has more energy than one at 90°, and yet it's slower." : Math.abs(degrees) === 90 ? "This is the middle of the band, where the curve is steepest." : "This is the lower half of the band, so turning more would make it faster.",
        proof: () => { const small = 1e-3, slope = (byHand(A, degrees + small) - byHand(A, degrees - small)) / (2 * small * RAD), out = (slope * b * 1000) / 0.6582; return Math.abs(out / v - 1) < 0.004 ? text(v) : text(out); },
      };
    }
    // The energy that the push gives from one place to the next, in thousandths of an eV, and the angle it adds in each picosecond.
    const W = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), rate = round((W * 1e-3) / HBAR_PS / RAD, 3), layered = r.pick([["a perfect crystal made of thin layers", "layer"], ["a very pure row of tiny traps", "trap"], ["a perfect stack of thin films", "film"]] as const);
    const round1 = (W * 1e-3) / HBAR_PS;
    if (level === 2) {
      const t = round(r.pick([0.2, 0.25, 0.35, 0.7, 0.8, 0.85, 1.15, 1.3, 1.5, 1.7]) * (180 / rate), 2), total = rate * t, from = r.chance(0.5), top = r.pick([20, 30, 40, 50, 60, 80]), v = top * Math.sin(total * RAD), text = (n: number) => `${num(Math.abs(n))} km/s, ${n > 0 ? "with the push" : "against the push"}`;
      if (from) {
        const opt = (n: number, why: string, mistake: string, work?: string[]) => ({ text: text(n), value: text(n), why, mistake, ...(work && { work }) }), early = (top * rate * t * RAD);
        return {
          question: `An electron stands still at the bottom of the band in ${layered[0]}. Then a steady push sets in that gives it ${amount(W, "thousandths of an eV")} from each ${layered[1]} to the next, so the angle kb grows by ${num(rate)}° every picosecond (a trillionth of a second). The greatest speed in this band is ${top} km/s. How is the electron moving after ${num(t)} picoseconds?`,
          right: { text: text(v), value: text(v), why: `By then kb has grown to ${num(total)}°, so the speed is ${top} × sin ${num(total)}° = ${num(v)} km/s.` },
          wrong: [
            opt(early, "You let it speed up steadily, as it does at the bottom of the band. But the slope of the band doesn't keep growing. It's greatest at 90° and falls after that.", "always-forward", [`${top} × ${num(total * RAD)} (the angle in radians) = ${num(early)}`]),
            opt(top, "That's the greatest speed. The electron has it only for a moment, when kb is 90°.", "one-part-only"),
            opt(-v, total < 180 ? "The size is right, but up to 180° it moves with the push." : "The size is right, but past 180° the wave is the same as one that runs the other way.", "lost-direction"),
            opt(-top * Math.cos(total * RAD), "You took the height of the band. The speed is its slope, so it comes from the sine.", "height-for-slope"),
          ],
          solution: [`The push makes kb grow at a steady rate: ${num(rate)}° × ${num(t)} = ${num(total)}°.`, `The speed is the greatest speed times the sine of this angle: ${top} × ${v < 0 ? `(${num(Math.sin(total * RAD))})` : num(Math.sin(total * RAD))} = ${num(v)} km/s.`, total < 90 ? "It's still in the lower half of the band, so the push is making it faster." : total < 180 ? "It has passed the middle of the band, so by now the push is slowing it down." : "It has gone past the top of the band, so it moves against the push."],
          sense: "In an ordinary wire it never gets this far, because an electron is knocked off course after a few hundredths of a picosecond.",
          proof: () => { let k = 0; for (let i = 0; i < 2000; i++) k += ((W * 1e-3) / HBAR_PS) * (t / 2000); const d = k / RAD, small = 1e-3, out = (top * (byHand(0.5, d + small) - byHand(0.5, d - small))) / (2 * small * RAD); return Math.abs(out / v - 1) < 0.03 ? text(v) : text(out); },
        };
      }
      const goal = r.pick([60, 90, 120, 150, 180]), value = goal / rate, name = goal === 90 ? "is it moving fastest" : goal === 180 ? "does it first stand still again" : `does the arrow of its wave turn by ${goal}° from ${layered[1]} to ${layered[1]}`;
      return {
        question: `An electron is at rest at the bottom of the band in ${layered[0]}. A steady push gives it ${amount(W, "thousandths of an eV")} from each ${layered[1]} to the next. After how many picoseconds (trillionths of a second) ${name}? (ħ is 0.658 thousandths of an eV times a picosecond, and 1 radian is 57.3°.)`,
        right: { value, why: `kb grows by ${num(W)} / 0.658 = ${num(round1)} radians every picosecond, which is ${num(rate)}°. It has to reach ${goal}°.` },
        wrong: [
          { value: (goal * RAD) / W, why: "The ħ is missing. Force × time gives ħk, so divide by ħ to get k.", mistake: "one-part-only", work: [`${num(goal * RAD)} / ${num(W)} = ${num((goal * RAD) / W)}`] },
          { value: (goal === 180 ? 2 : 180 / goal) * value, why: goal === 90 ? "That's when it stands still again, at 180°. It's fastest halfway there." : goal === 180 ? "That's a full round, back at the bottom of the band. It first stands still at the top." : "That's when it reaches the top of the band, at 180°.", mistake: goal === 90 ? "height-for-slope" : "stopped-early", work: [`${goal === 180 ? 360 : 180} / ${num(rate)} = ${num((goal === 180 ? 360 : 180) / rate)}`] },
          { value: (W / 0.658) * goal * RAD, why: "You multiplied. A stronger push has to take less time, so it belongs on the bottom.", mistake: "upside-down" },
        ],
        typed: { unit: "picoseconds", hint: "How many radians does kb gain every picosecond, and how many does it need?" },
        solution: [`From one ${layered[1]} to the next the push gives ${amount(W, "thousandths of an eV")}. That's force × b.`, `ħ × (growth of k) = force × time. So kb grows by ${num(W)} / 0.658 = ${num(round1)} radians every picosecond, or ${num(rate)}°.`, goal === 90 ? "The electron is fastest where the band is steepest, at 90°." : goal === 180 ? "It stands still where the band is flat. After the bottom, the next flat place is the top, at 180°." : `It has to reach ${goal}°.`, `That takes ${goal} / ${num(rate)} = ${num(value)} picoseconds.`],
        sense: "Swings like this were first seen in 1992, in crystals grown from thin layers. The electron has to stay undisturbed the whole time, so the crystals must be very pure and very cold.",
        proof: () => { let [k, t] = [0, 0]; const dt = 1e-4; while (k < goal * RAD) { k += ((W * 1e-3) / HBAR_PS) * dt; t += dt; } return t; },
      };
    }
    const A = r.pick([4, 5, 6, 8, 10, 12, 15]), far = (4 * A) / W, period = 360 / rate, kind = r.pick(["far", "period", "far"] as const), b = r.pick([5, 6, 8, 10]);
    if (far < 4) return null;
    const inNm = r.chance(0.5), value = kind === "period" ? period : inNm ? far * b : far;
    return {
      question: `In ${layered[0]} the link from one ${layered[1]} to the next is ${num(A)} thousandths of an eV. A steady push gives an electron ${amount(W, "thousandths of an eV")} from each ${layered[1]} to the next. It starts at the bottom of the band, and nothing disturbs it. ${kind === "period" ? "After how many picoseconds (trillionths of a second) is it back at the bottom of the band? (ħ is 0.658 thousandths of an eV times a picosecond.)" : `How ${inNm ? "far does it get" : `many ${layered[1]}s does it pass`} before it turns around${inNm ? `, in nanometers? The distance from ${layered[1]} to ${layered[1]} is ${b} nm.` : "?"}`}`,
      right: { value, why: kind === "period" ? `kb has to grow by a full turn, 6.28 radians. Every picosecond it grows by ${num(W)} / 0.658 = ${num(round1)}.` : `It can gain energy only until it reaches the top of the band, 4A = ${num(4 * A)} above the bottom. At ${num(W)} per ${layered[1]} that takes ${num(far)} ${layered[1]}s${inNm ? `, or ${num(value)} nm` : ""}.` },
      wrong: kind === "period"
        ? [
            { value: period / 2, why: "By then it's at the top of the band, where it stands still for a moment. It still has the other half to go through.", mistake: "still-means-stays", work: [`3.14 / ${num(round1)} = ${num(period / 2)}`] },
            { value: 1 / round1, why: "That's the time for one radian. A full turn is 6.28 of them.", mistake: "one-part-only", work: [`0.658 / ${num(W)} = ${num(1 / round1)}`] },
            { value: (4 * A) / W, why: "That's how many places it passes before it turns around. It isn't a time.", mistake: "stopped-early", work: [`4 × ${num(A)} / ${num(W)} = ${num((4 * A) / W)}`] },
          ]
        : [
            { value: value / 2, why: "You let it rise only to the middle of the band, where it's fastest. It turns around at the top, 4A above the bottom.", mistake: "wrong-zero", work: [`2 × ${num(A)} / ${num(W)} = ${num(far / 2)}`, ...(inNm ? [`${num(far / 2)} × ${b} = ${num(value / 2)}`] : [])] },
            { value: value / 4, why: "A is only the link. The band is 4A from bottom to top.", mistake: "stopped-early", work: [`${num(A)} / ${num(W)} = ${num(far / 4)}`, ...(inNm ? [`${num(far / 4)} × ${b} = ${num(value / 4)}`] : [])] },
            { value: (inNm ? b : 1) * W * 4 * A, why: "You multiplied. A stronger push gets it to the top of the band sooner, so it doesn't get as far.", mistake: "upside-down", work: [`4 × ${num(A)} × ${num(W)} = ${num(4 * A * W)}`, ...(inNm ? [`${num(4 * A * W)} × ${b} = ${num(4 * A * W * b)}`] : [])] },
            ...(inNm ? [{ value: far, why: `That's the number of ${layered[1]}s. Each of them is ${b} nm from the next.`, mistake: "stopped-early", work: [`${num(4 * A)} / ${num(W)} = ${num(far)}`] }] : []),
          ],
      typed: { unit: kind === "period" ? "picoseconds" : inNm ? "nm" : `${layered[1]}s`, hint: kind === "period" ? "In one full round kb grows by 360°, which is 6.28 radians. How much does it grow every picosecond?" : "How much energy can the electron gain at most within this band? And how much does it gain from each place to the next?" },
      solution: kind === "period"
        ? [`Force × time is the change in ħk, so kb grows by ${num(W)} / 0.658 = ${num(round1)} radians every picosecond.`, "After half a turn it's at the top of the band and stands still for a moment. But the push goes on, so k keeps growing.", "Past the top it moves backward, and after a full turn everything is as it was at the start.", `That takes 6.28 / ${num(round1)} = ${num(period)} picoseconds.`]
        : ["As the electron moves with the push, it gains energy, like anything that's pushed the way it's going.", `But from the bottom to the top of this band there's room for only 4A = 4 × ${num(A)} = ${num(4 * A)} thousandths of an eV.`, `From each ${layered[1]} to the next it gains ${num(W)}. So after ${num(4 * A)} / ${num(W)} = ${num(far)} ${layered[1]}s it's at the top, where it stands still and turns around.`, ...(inNm ? [`That's ${num(far)} × ${b} = ${num(value)} nm.`] : [])],
      sense: kind === "period" ? "The link doesn't matter here. In a wider band the electron moves faster and gets farther, but the round takes just as long." : "A stronger push means it gets less far! In an ordinary wire you never see this, because the electron is knocked off course long before.",
      proof: () => { let [k, x, t, far1] = [0, 0, 0, 0]; const dt = period / 4000, w = (W * 1e-3) / HBAR_PS; for (; k < 2 * Math.PI; t += dt) { const d = (k + (w * dt) / 2) / RAD, small = 0.01; x += (((byHand(A * 1e-3, d + small) - byHand(A * 1e-3, d - small)) / (2 * small * RAD)) / HBAR_PS) * dt; k += w * dt; far1 = Math.max(far1, x); } return kind === "period" ? t : inNm ? far1 * b : far1; },
    };
  },
};

const travels: Idea = {
  id: "travels", name: "What is it that travels?", concept: true,
  spot: "A hole, an exciton or some other change runs through a crystal, and you're asked what was carried, which way it goes, or whether it has a band.",
  teach: [
    "Picture a row of people on chairs, with one empty chair in the middle. The person to the right of it moves over, then the next one, and so on. From above, you see the empty chair move to the right, while the people each move one seat to the left. In a crystal the empty place is called a hole. It's real enough that you can say where it is, how fast it goes and which way.",
    "Now suppose all the chairs are taken and each person holds a lamp, but only one lamp is lit. That person lights the neighbor's lamp and puts out their own, and the neighbor does the same. The light runs along the row, and nobody has moved at all. That's an exciton. One atom after another is excited, so energy travels, but no charge and no atoms do.",
    "Why do all of these have a band? For the electron we needed only identical places and a link that passes something on from each one to the next. So anything that can be passed along a row obeys the same equation, travels as a wave, and has the energies E₀ − 2A cos kb.",
  ],
  see: {
    demo: { plot: "coupled" },
    guess: "Two pendulums are linked, and only the first one swings at the start. After a while, will both swing half as much and stay that way? Or will the second one take over all the motion? And will any part of the first pendulum have gone across?",
    saw: "With a link of 0.06 the first one stands still after about 9 swings, and the second one has all the motion. After 17 swings the motion is back. It traveled, while the pendulums stayed where they were. In a long row of atoms it wouldn't come back so soon. It would keep going.",
  },
  plan: [
    "Pick one atom in the middle. Write down what it has before the thing passes, during, and after.",
    "Ask what it handed on: an electron, a missing electron, or only its excitation?",
    "That tells you what is carried, either charge or only energy.",
    "A hole goes the opposite way from the electrons that fill it, and it counts as a positive charge.",
    "If there are identical places and a link, it travels as a wave and has a band.",
  ],
  say: {
    ask: "If no atom and no electron moves along a crystal, how can energy get from one end to the other?",
    points: ["One atom is lifted to a higher level", "It can hand this energy to its neighbor and drop back", "The neighbor hands it on in turn", "So the excited state travels, while each atom stays put and stays neutral"],
    model: "It works like a rumor going down a line of people. One atom is excited. It passes its energy to a neighbor and falls back to its usual state. Now the neighbor is the excited one, and it passes the energy on in turn. When it's over, each atom is just as it was, in its place and with all its electrons. Only the excitation has traveled through the crystal.",
  },
  step: "Other things that hop",
  before: { lesson: "beats", what: "two linked pendulums that pass their motion back and forth" },
  make: fromCases({
    1: [
      (r) => {
        const way = r.pick(["left", "right"] as const), other = way === "left" ? "right" : "left";
        return {
          question: `In a row of atoms one electron is missing. The electron on the ${way} of the empty place moves into it. Which way has the hole moved?`,
          right: [`To the ${way}`, `The empty place is now where that electron came from, which is on the ${way}.`],
          wrong: [[`To the ${other}`, `That's the way the electron went. The hole ends up where the electron came from.`, "lost-direction"], ["Nowhere, because it's filled now", "The old place is filled. But the electron left an empty place behind, and that's where the hole is now.", "one-part-only"]],
          solution: [`Draw the row as it was, with an electron on the ${way} of the empty place.`, `The electron steps to the ${other}, into the empty place.`, `Draw it again afterward. Now the empty place is on the ${way}, so the hole has moved to the ${way}.`],
          sense: "An air bubble in water does the same thing. When it goes up, some water has gone down.",
          because: `The electron and the hole have traded places. If one goes to the ${other}, the other has to go to the ${way}.`,
        };
      },
      (r) => {
        const [thing, right, why, wrong1, why1, slip] = r.pick([
          ["An exciton", "Energy only", "Each atom hands on its excitation, and afterward it's just as it was before.", "A negative charge", "Every atom keeps all its electrons, so none of them is ever charged.", "charge-travels"],
          ["A hole", "A positive charge", "Where an electron is missing, the atom has one positive charge too many, and that spot moves along.", "Nothing, since it's only an empty place", "The empty place moves, and the positive charge that's no longer balanced moves with it. A meter shows it as a current.", "one-part-only"],
          ["An extra electron", "A negative charge", "The electron itself is passed from atom to atom, and it brings its charge along.", "A positive charge", "That would be a hole, where an electron is missing. Here there's one too many.", "lost-direction"],
        ] as const);
        return {
          question: `${thing} has traveled through a crystal from one end to the other. What was carried there?`,
          right: [right, why],
          wrong: [[wrong1, why1, slip], ["A few atoms", "All the atoms stay in their places. They only hand something on.", "charge-travels"]],
          solution: ["Pick one atom in the middle and compare it before and after.", thing === "An exciton" ? "Before and after, it's neutral and in its usual state. In between, it was excited." : `Before and after, it's in its usual state. In between, it had ${thing === "A hole" ? "one electron too few" : "one electron too many"}.`, `So what it handed on was ${right.toLowerCase()}.`],
          sense: "Physicists call all three of these particles. They're ways in which a crystal can differ from its resting state.",
          because: `Put a charge counter at the far end. It shows ${right === "Energy only" ? "nothing, though a photon may come out there" : right === "A positive charge" ? "one plus" : "one minus"}.`,
        };
      },
      (r) => {
        const [crowd, thing] = r.pick([["Dominoes stand in a row, and someone tips the first one over", "the falling"], ["In a stadium people stand up and sit down one after the other, so a wave runs around it", "the standing up"], ["A line of people pass a secret along", "the secret"], ["To put out a fire, people stand in a line and pass buckets of water along", "the water"]] as const), bucket = thing === "the water";
        return {
          question: `${crowd}. Which of these travelers in a crystal is most like that?`,
          right: bucket ? ["An extra electron passed from atom to atom", "Something real is handed on here, and the people stay where they are."] : ["An exciton", `Only ${thing} moves along. Everyone who takes part stays in place, and no object is handed over.`],
          wrong: bucket ? [["An exciton", "With an exciton, nothing you could hold in your hand is passed on. Here it's water.", "one-part-only"], ["A single atom that wanders through the crystal", "Then one of the people would have to walk along the line, but they all stay put.", "charge-travels"]] : [["An extra electron", "Then an object would have to be passed on. Here only a state goes from one to the next.", "charge-travels"], ["A single atom that wanders through the crystal", "Nothing walks along the row here. Each one stays in place.", "charge-travels"]],
          solution: ["Ask what each one in the row hands on to the next.", bucket ? "Here it's a bucket of water, an object that wasn't there before and is gone afterward." : `Here it's only ${thing}, which isn't an object.`, bucket ? "That's like an electron, which one atom after another takes over and gives away." : "That's like the excitation of an atom, which its neighbor takes over."],
          sense: "Comparisons like this work in one way and fail in others. An exciton in a good crystal travels as a wave, not in single steps.",
          because: bucket ? "At the far end you can weigh the water, just as you could measure the charge of an electron that arrives." : "Nothing you could weigh has arrived at the far end, and yet something has changed there.",
        };
      },
      {
        question: "What does it take for something to travel through a crystal as a wave and have a band of energies?",
        right: ["Identical places, and a link from each one to the next", "Nothing else went into the equation of the row, so the same solution fits."],
        wrong: [["An electric charge", "Charge appears nowhere in the equation. An exciton has none, and it has a band.", "charge-travels"], ["Enough energy to get over the hill between two atoms", "It doesn't climb over. It's passed on, no matter how small its energy is.", "little-ball"]],
        solution: ["Look at the equation: iħ dC/dt = E₀ C − A L − A R.", "It contains the energy at one place, E₀, and the link A to the two neighbors.", "It doesn't say what C is the amplitude of. So anything with identical places and a link has the energies E₀ − 2A cos kb."],
        sense: "Physicists have found many of these in crystals, including holes, excitons, flipped spins and lumps of vibration.",
        because: "Change the name of the thing in the derivation, and not one line has to be rewritten.",
      },
    ],
    2: [
      (r) => {
        const way = r.pick(["left", "right"] as const), other = way === "left" ? "right" : "left";
        return {
          question: `In a certain crystal, one electron is missing for every million atoms. An electric field pushes the electrons to the ${way}. Which way do the holes go, and which way does the current flow? (Current is the flow of positive charge.)`,
          right: [`Both to the ${other}`, `When electrons fill the empty places from the ${other}, the empty places move to the ${other}. And positive charge moving that way is a current that way.`],
          wrong: [[`The holes to the ${other}, the current to the ${way}`, `The hole counts as a positive charge, so the current goes the same way as the hole.`, "lost-direction"], [`Both to the ${way}`, `The electrons go to the ${way}. The empty places go the other way, and so does the current, because it's defined for positive charge.`, "lost-direction"]],
          solution: [`Each electron that moves to the ${way} into a hole leaves an empty place behind it, on the ${other}.`, `So the holes go to the ${other}.`, `A missing electron acts like one positive charge. It moves to the ${other}, so the current flows to the ${other}.`],
          sense: `Negative charge moving to the ${way} and positive charge moving to the ${other} are the same current, so it all fits together.`,
          because: `Count the charge at the ${other} end. Electrons leave it, so it gets more positive, and that's exactly what a current of positive charge toward it would do.`,
        };
      },
      (r) => {
        const [deep, wide] = r.pick([["the innermost electrons of a metal", "its outermost electrons"], ["electrons that sit deep inside their atoms", "electrons that sit far out"], ["the electrons of the first shell", "the electrons of the last shell"]] as const);
        return {
          question: `The band of ${deep} is as narrow as a line, and the band of ${wide} is several electronvolts wide. Why?`,
          right: ["The inner ones hardly reach the next atom, so their link is tiny", "How far an electron's wave reaches sets the link, and the band is four links wide."],
          wrong: [["The inner ones have only one neighbor to hop to", "Each atom has a neighbor on both sides, for its inner electrons as well as its outer ones. What's so small is the link itself.", "one-part-only"], ["The inner ones are packed into a smaller part of the crystal", "Every atom has its inner electrons. A band is a range of energies, not a place.", "asks-for-place"]],
          solution: ["In a row the width of a band is 4A.", "The link A depends on how much of the electron's wave is left at the next atom.", "Inner electrons are held tightly, and their waves fade out long before the neighbor, so A is nearly zero.", "The waves of outer electrons reach well into the next atom, so A is large and the band is wide."],
          sense: "So an inner electron stays with its atom for a very long time, almost as if there were no crystal.",
          because: "Pull all the atoms far apart, and even the outer electrons get sharp levels, though they're still outer electrons. So it's the reach to the next atom that counts.",
        };
      },
      (r) => {
        const what = r.pick(["one atom that has been lifted to a higher level", "one spin that points the opposite way from all the others", "one atom that vibrates more strongly than its neighbors"]);
        return {
          question: `In a crystal of identical atoms there is ${what}, and each atom can hand this on to the next. Suppose it starts out at one single atom. What energy does that state have?`,
          right: ["It has no definite energy, because it mixes all the waves in the band", "Each wave in the band turns at its own rate, so the mixture falls apart and spreads out."],
          wrong: [["The lowest energy in the band, because it's at rest at that one atom", "Being in one place isn't the same as being at rest. The lowest state is spread evenly over all the atoms.", "still-means-stays"], ["It has no band, because it isn't a particle", "A band only needs identical places and a link. It doesn't matter what is handed on.", "two-stories"]],
          solution: ["A state with a definite energy is a wave, with the same size at every atom.", "To get something at one atom alone, you have to add up all these waves so that they cancel everywhere else.", "They have different energies, so their arrows turn at different rates. After a short time they no longer cancel, and the thing has spread out."],
          sense: "This is the graph in “Let it go” from the lesson, where the electron starts at atom 0 for certain and is soon spread along the row.",
          because: "The average energy is E₀, the middle of the band, but a measurement could give any value in the band.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `${who} puts an insulating crystal into a strong electric field. There are excitons in it, but no free electrons and no holes. What does the field do to the excitons?`,
          right: ["It doesn't drive them along, because they carry no charge", "A field pushes on charge. An exciton has equal amounts of plus and minus, and all it carries along is energy."],
          wrong: [["It drives them toward the plus side, as it drives electrons", "An excited atom still has all its electrons. It's neutral, so there's no push to either side.", "charge-travels"], ["It drives them toward the minus side, as it drives holes", "A hole is a missing electron, and none is missing here. One of them is just in a higher level.", "charge-travels"]],
          solution: ["A field pushes on things in proportion to their charge.", "An excited atom has as many electrons as before, with one of them in a higher level.", "So its charge is zero and there's no overall push. The excitons wander in no particular direction."],
          sense: "That's why a solar cell made of organic material has to tear the excitons apart first. Only then can a current flow.",
          because: "If the field could drive excitons along, it would keep doing work on them without any current in the circuit, so nothing would supply that energy.",
        };
      },
    ],
    3: [
      (r) => {
        const crossing = r.chance(0.5);
        return {
          question: crossing ? "Two crystals touch. One has a band from 2 to 5 eV, the other from 6 to 9 eV. In the first crystal, an electron with 4 eV is heading for the second. What happens at the border?" : "Two crystals touch. One has a band from 2 to 6 eV, the other from 5 to 9 eV. In the first crystal, an electron with 5.5 eV is heading for the second. What can happen at the border?",
          right: crossing ? ["All of it is thrown back into the first crystal", "No wave in the second crystal has 4 eV, so there's nothing there to carry the electron."] : ["Part of it can go on, and part is thrown back", "Both crystals have waves with 5.5 eV. But the two rows are different, so the pattern breaks at the border, and that throws part of the wave back."],
          wrong: crossing ? [["It goes on with 6 eV, the lowest energy there", "Nothing gives it the missing 2 eV. Its energy is the same on both sides.", "little-ball"], ["It goes on, since the second crystal is as regular as the first", "It's regular, but it has no waves at this energy. A band tells you which energies can travel.", "one-part-only"]] : [["All of it goes on, since both crystals are perfect", "The border itself breaks the pattern. The links are different on the two sides, and that throws part of the wave back.", "one-part-only"], ["Nothing goes on, since the two bands aren't the same", "They don't have to be the same. It's enough that both have a wave with this energy.", "two-stories"]],
          solution: ["The electron's energy is the same on both sides, because the border doesn't change with time.", crossing ? "In the second crystal the waves have energies from 6 to 9 eV, and 4 eV isn't among them." : "5.5 eV is inside the first band, from 2 to 6, and also inside the second, from 5 to 9.", crossing ? "So the amplitude there can only fade from atom to atom, and the whole wave comes back." : "So there's a wave on both sides, and the electron has a certain chance of getting across."],
          sense: crossing ? "Layers with borders like this can hold electrons the way walls do, and chips are built with them." : "The better the two bands match, the less is thrown back.",
          because: crossing ? "If some of it went on for good, the second crystal would need a state with 4 eV, and it has none." : "If you shifted the second band until it matched the first, nothing at all would come back. So for a small difference, most of it goes on.",
        };
      },
      {
        question: "A hole sits at the top of a band that's otherwise full, where a single electron would have a negative effective mass. How does the hole behave when an electric field pushes?",
        right: ["Like a positive charge with an ordinary, positive mass", "The empty place moves along with the electrons around it. Flipping the sign of both the charge and the mass leaves the motion the same."],
        wrong: [["Like a negative charge with a positive mass, as any electron", "The hole is a missing electron. What's missing is a negative charge, so it counts as a positive one.", "lost-direction"], ["Not at all, because nothing moves at the top of a band", "The speed is zero right at the top. But the push changes k for all the electrons, and the empty place goes along with them.", "still-means-stays"]],
        solution: ["An electron near the top speeds up against the push, as if its mass were negative.", "The hole goes where the electrons around it go, so it speeds up in the same direction.", "In an electric field, a negative charge with a negative mass speeds up just as a positive charge with a positive mass would.", "So that's how we describe a hole, with one positive charge and a positive mass."],
        sense: "Measurements in magnetic fields show that in some metals and semiconductors the moving charges look positive. That was a mystery until people understood bands.",
        because: "In a = q E/m, nothing changes if q and m both flip their signs.",
      },
      (r) => {
        const [n, few] = r.pick([[300, "about seven"], [200, "about six"], [1000, "about ten"]] as const);
        return {
          question: `In a leaf, light is caught by one of about ${num(n)} molecules, and the energy has to get to one particular place. Suppose it only stumbles from molecule to molecule at random and needs about a thousand steps, each taking 10⁻¹³ seconds. After about 10⁻⁹ seconds the excitation is lost. What can you conclude?`,
          right: ["Even random stumbling gets the energy there in time", "A thousand steps take 10⁻¹⁰ seconds, only a tenth of the time the excitation lasts. A leaf doesn't need a perfect wave."],
          wrong: [["The energy must travel as one neat wave, or it would be lost", "People used to think so. But the numbers show there's enough time for stumbling.", "one-part-only"], ["The molecules must carry it there themselves", "They stay in their places. Only their excitation is passed on.", "charge-travels"]],
          solution: ["A thousand steps of 10⁻¹³ seconds take 10⁻¹⁰ seconds.", "The excitation lasts about 10⁻⁹ seconds, ten times longer.", "So nearly all of the energy arrives, even if each step goes in a random direction."],
          sense: `If each molecule passed it on in the best possible way, ${few} steps would do. A random path takes many more, and it still works.`,
          because: "Real leaves get more than nine tenths of the caught light to the right place, and measurements show a wave over a few molecules at most.",
        };
      },
      {
        question: "In a perfect crystal, an exciton and an extra electron both have kb = 90°. The exciton's link is a hundredth of the electron's link. How do the two compare?",
        right: ["Both glide steadily, but the exciton is a hundred times slower", "The same formula works for both, (2A b/ħ) sin kb. Only the link A is different."],
        wrong: [["The exciton has no steady speed, because it's not a real particle", "The equation is the same, and so is its solution. A lump of excitation glides past the atoms just as an electron does.", "two-stories"], ["Both are equally fast, since kb and b are the same", "The link matters, too. If something is harder to pass on, the lump is slower.", "one-part-only"]],
        solution: ["Both obey the same law of a row of identical places.", "So both have the speed (2A b/ħ) sin kb, and neither slows down along the way.", "The distance b and the turn kb are the same. The exciton's link is a hundred times smaller, and so is its speed."],
        sense: "Its band is also a hundred times narrower, and its effective mass is a hundred times larger.",
        because: "Measure time in units of ħ/A. In one unit both get equally many atoms far, and the exciton's unit is a hundred times longer.",
      },
    ],
  }),
};

const resist: Idea = {
  id: "resist", name: "What slows a current",
  concept: true,
  spot: "You're asked why a wire has resistance, how it changes with heat or foreign atoms, or why an electron gets so far in a good crystal.",
  teach: [
    "Drive over a road with the same little ripple every meter. At a steady speed your car settles into a rhythm, and the ripples don't slow you down more and more. What jolts you is the one pothole that breaks the pattern. A wave in a row of identical atoms is a lot like that.",
    "So don't ask how many atoms there are. Ask what's out of line. Foreign atoms, missing atoms and borders between crystal grains are always there, hot or cold. And in a warm wire every atom shakes a little, so it's never quite in its place. That second kind of disorder you can turn off by cooling.",
    "So a resistance is a sum of two parts, one that grows with temperature and one that stays. If you cool a very pure copper wire, the first part dies away and the wire conducts a hundred or a thousand times better. Do the same with brass, where every third atom is zinc, and not much changes.",
    "The electrons themselves are the same the whole time. There are as many as before, and they're just as light.",
  ],
  see: {
    demo: { plot: "hopspread" },
    guess: "An electron starts at atom 0 in a row without any flaws. At time 2 it's spread over a few atoms. How far will it have spread at time 4? Twice as far, or less, since it has to pass more and more atoms? Read off the typical distance.",
    saw: "It's 2.8 atoms at time 2 and 5.7 at time 4, so in twice the time it gets twice as far. Passing more atoms doesn't slow it down at all, as long as they're all alike.",
  },
  plan: [
    "Leave the electrons as they are, with the same number and the same effective mass.",
    "Ask what breaks the regular pattern: shaking, foreign atoms, missing atoms, borders between grains.",
    "Shaking goes away in the cold. The other flaws stay.",
    "Compare the two parts, and you'll know how much cooling helps.",
  ],
  say: {
    ask: "A piece of copper has billions of atoms in every electron's way. Why does cooling it make it conduct so much better, when all the atoms are still there?",
    points: ["An electron is a wave, and identical atoms in a regular row don't throw it back", "Only what breaks the pattern scatters it", "In a warm wire every atom shakes and is a little out of place", "Cooling quiets the shaking, and only foreign atoms and other flaws are left"],
    model: "The atoms themselves aren't in the way. The electron is a wave, and in a perfectly regular row all the little parts that the atoms pass on stay in step, so it glides through. What knocks it off course is disorder. In a warm wire every atom shakes and is a little out of place. When I cool the wire, the shaking dies down and the pattern becomes regular. What's left are foreign atoms and other flaws, and in pure copper there are very few of those.",
  },
  step: "Nothing in the way",
  before: { lesson: "refractive-index", what: "how light gets through glass even though every atom in it scatters a little" },
  make: fromCases({
    1: [
      (r) => {
        const metal = r.pick(["a copper wire", "an aluminum wire", "the silver track on a circuit board", "the tungsten wire in a light bulb"]);
        return {
          question: `Why does ${metal} resist more when it gets hotter?`,
          right: ["Its atoms shake more, and that breaks the regular pattern", "An atom that's out of place scatters the wave a little, as a foreign atom does. The hotter it is, the farther out of place they get."],
          wrong: [["The electrons wear out and get heavier in the heat", "Their effective mass comes from the link and the distance between atoms, and neither changes much.", "blames-electron"], ["The atoms swell up and fill the gaps between them", "The electron never needed gaps to slip through. It's passed on from atom to atom.", "little-ball"]],
          solution: ["In a regular row of identical atoms, the electron's wave isn't thrown back.", "Heat makes every atom jiggle around its place, so at any moment the row is uneven.", "Each little unevenness scatters part of the wave. The hotter the wire, the more scattering and the more resistance."],
          sense: "An old-fashioned light bulb shows it well. Its glowing wire resists more than ten times as much as when it's cold.",
          because: "If you cool it again, the old resistance comes back. So it isn't lasting damage. It's something that comes and goes with the temperature, and that's the shaking.",
        };
      },
      (r) => {
        const n = r.pick([1000, 10000, 100000]), few = n * r.pick([2, 3, 5]);
        return {
          question: `In a very pure, very cold crystal an electron glides past ${num(n)} atoms without being disturbed. Now take a longer crystal, just as perfect, with ${num(few)} atoms in its way. What happens to the electron?`,
          right: ["The same thing: it glides past every one of them", "Identical atoms in a regular row don't scatter it, no matter how many there are."],
          wrong: [[`It must be stopped somewhere, because ${num(few)} atoms are too many`, "Not one of them is in its way. Only a break in the pattern could stop it.", "little-ball"], ["It arrives more slowly, since each atom takes away a bit of its speed", "The formula for the speed has no time in it and no distance traveled. The lump keeps its speed.", "little-ball"]],
          solution: ["A lump of waves has the speed (2A b/ħ) sin kb.", "Nothing in that formula depends on how many atoms it has already passed.", "So it keeps going, as long as every atom is like the last one."],
          sense: "Light does the same thing in glass fibers. It travels for many kilometers, past more atoms than anyone could count.",
          because: "Move the whole picture over by one atom and nothing is different. So if the lump keeps its speed past one atom, it keeps it past the next one, too.",
        };
      },
      (r) => {
        const [a, b, short] = r.pick([["pure copper", "brass, which is copper with a third of zinc", "The brass"], ["pure gold", "gold with a tenth of silver mixed in", "The gold with silver"], ["pure copper", "copper with a tenth of nickel mixed in", "The copper with nickel"], ["pure iron", "stainless steel, which is iron with a lot of chromium and nickel", "The stainless steel"]] as const);
        return {
          question: `Which conducts better at room temperature, ${a} or ${b}?`,
          right: [`The ${a}`, "In the other one, foreign atoms are scattered around at random, and each of them scatters the wave."],
          wrong: [[short, "More kinds of atoms don't help. What matters is the pattern, and here it's broken again and again.", "one-part-only"], ["Both the same, because they have about as many free electrons", "The number of electrons is about the same. But in one of them they get much farther before they're knocked off course.", "one-part-only"]],
          solution: ["Compare the patterns. In the pure metal every atom is like the next one.", "In the mixture, foreign atoms sit here and there at random.", "Each of them throws part of the wave back, so the electrons don't get as far and the resistance is larger."],
          sense: "That's why the wires in your walls are made of very pure copper, while the glowing wires in a toaster are made of a mixture on purpose.",
          because: "Pure silver conducts even better than gold, and yet a little silver makes gold worse. So it isn't the kind of atom that matters, it's the disorder.",
        };
      },
      {
        question: "An electron in a perfect, cold crystal passes millions of atoms without a collision. How can that be, when the atoms are packed shoulder to shoulder?",
        right: ["It's a wave, and each atom in the regular row hands it on to the next", "The atoms aren't obstacles it has to get past. They're what it travels on."],
        wrong: [["It's so small that it always finds a way through the gaps between them", "Atoms are full of electric fields, and a small ball would get knocked around by them. Being small wouldn't save it.", "little-ball"], ["It's so fast that it breaks right through", "Speed isn't what does it. The fastest electrons in a band move at some hundreds of km/s, and slow ones glide just as well.", "little-ball"]],
        solution: ["Each atom passes on part of the amplitude to its neighbors, forward and backward.", "In a regular row, the backward parts from all the atoms cancel for most waves, and the forward parts add up.", "So the wave goes on as a whole, and nothing is left behind."],
        sense: "The same thing happens with light in clear glass, and with sound in a steel rail.",
        because: "Make the electron slower, and it still glides. Put in one foreign atom, and some of the wave is thrown back. So what counts isn't its size or its speed but the pattern.",
      },
    ],
    2: [
      (r) => {
        const [pure, brass] = r.pick([[100, 1.6], [300, 1.5], [1000, 1.8]] as const);
        return {
          question: `At 4 K, a very pure copper wire conducts ${num(pure)} times better than at room temperature, but a brass wire only ${brass} times better. What does that tell you about the brass?`,
          right: ["Its resistance comes mostly from lasting disorder", "Cooling only takes away the shaking. In brass, the zinc atoms scatter more than that, and they're still there in the cold."],
          wrong: [["Its atoms keep on shaking hard even in the cold", "They calm down just as the atoms in copper do. What stays is that zinc and copper are mixed at random.", "one-part-only"], ["It has far fewer free electrons than copper does", "Then it would conduct worse at every temperature, but cooling would help it as much as it helps copper.", "blames-electron"]],
          solution: ["Split the resistance into two parts, the shaking, which goes away in the cold, and the flaws, which stay.", `In pure copper the flaws cause about 1 part in ${num(pure)}, so nearly all of the resistance goes away.`, `Cooling the brass brings its resistance down to 1/${brass} of what it was, about ${num(100 / brass, 2)} percent. All of that comes from the flaws.`],
          sense: "People really do use this number, how many times better a metal conducts in the cold, to say how pure the metal is.",
          because: "You could keep the brass cold for years, and the zinc atoms would still sit at random. Cooling can't put them in order.",
        };
      },
      (r) => {
        const up = r.pick(["higher", "lower"] as const), down = up === "higher" ? "lower" : "higher";
        return {
          question: `A piece of copper contains a few foreign atoms where an electron's energy is ${up} than at a copper atom. A second piece contains just as many of another kind, where the energy is ${down} by the same amount. Which piece resists more in the cold?`,
          right: ["Both resist the same", "The fraction that's thrown back depends on F², so the sign of F drops out."],
          wrong: [[up === "higher" ? "The one with the higher energy, because the electrons must climb" : "The one with the higher energy, because the electrons must climb over", "The electron is a wave, and a dip in its way throws it back just as a bump does.", "little-ball"], [up === "higher" ? "The one with the lower energy, because electrons fall in and stay" : "The one with the lower energy, because electrons fall in", "To stay in the dip, the electron would have to give energy away. If it keeps an energy inside the band, it goes on or comes back.", "little-ball"]],
          solution: ["The chance to be thrown back is F²/(F² + 4A² sin² kb).", `F is positive for one kind and negative for the other, but squared it's the same.`, "So each foreign atom throws back the same fraction, and both pieces have the same resistance."],
          sense: "Light does this, too. A thin crack in glass reflects some of it, even though light is faster in the crack, not slower.",
          because: "The wave comes back only where the row is uneven, and a step up is just as uneven as a step down.",
        };
      },
      (r) => {
        const x = r.pick([1, 2, 3]);
        return {
          question: `In a copper wire, ${x} out of every hundred atoms ${x === 1 ? "is" : "are"} a foreign metal. In a second wire it's only 1 in ten thousand. How does the resistance of the first compare with the second at very low temperature?`,
          right: [`It's roughly ${x * 100} times as large`, "In the cold only the flaws matter. There are that many times more of them, and each one scatters on its own."],
          wrong: [["Nearly the same, because most atoms in both are copper", "Copper atoms in a regular pattern don't scatter at all. Only the foreign ones do.", "little-ball"], [`It's roughly ${x} percent larger`, "You compared the foreign atoms with all the atoms. Compare them with the foreign atoms in the other wire.", "wrong-zero"]],
          solution: ["At very low temperature the shaking has died down, so only the foreign atoms are left.", "Each foreign atom throws back its own small fraction of the waves.", `${x} in a hundred is ${x * 100} in ten thousand, so there are ${x * 100} times as many of them, and the resistance is larger by about the same factor.`],
          sense: "So a trace of impurity can spoil a very cold wire. At room temperature you'd hardly notice 1 in ten thousand, because the shaking matters far more there.",
          because: `The foreign atoms are ${x * 100} times as close together along the electron's path, and the shorter its free run, the smaller the current.`,
        };
      },
      {
        question: "Glass is a solid like copper, and its atoms are packed just as closely, but in no regular pattern. If you could put free electrons into glass, how well would they get through?",
        right: ["Badly, because they'd be knocked off course every few atoms", "Without a pattern, the parts of the wave don't stay in step. Every spot is like a foreign atom."],
        wrong: [["As well as in copper, because the atoms are just as close", "Being close isn't enough. What counts is that every step is like the one before.", "one-part-only"], ["Better than in copper, because there are more gaps to slip through", "The electron doesn't need gaps. It needs a regular row that hands it on.", "little-ball"]],
        solution: ["An electron glides only if each step is like the last, with the same distance and the same link.", "In glass each step is a little different, and so is the energy at each atom.", "So part of the wave is scattered everywhere, and soon it's going in all directions."],
        sense: "Some metal mixtures can be cooled so fast that they become a glass. They then resist much more than the same metal does as a crystal.",
        because: "When a metal melts, its resistance usually jumps up, even though the atoms are hardly farther apart than before. What it lost is the pattern.",
      },
    ],
    3: [
      (r) => {
        const [mixed, ordered] = r.pick([["half iron and half cobalt", "each iron atom has only cobalt atoms as nearest neighbors, and each cobalt atom only iron atoms, through the whole crystal"], ["three parts of copper and one part of gold", "gold sits at every corner of a box and copper in the middle of each face, box after box"], ["half copper and half gold", "layers of copper alternate with layers of gold"]] as const);
        return {
          question: `An alloy of ${mixed} can be made in two ways. If you cool it very fast, the atoms end up at random. If you cool it very slowly, ${ordered}. Which piece conducts better in the cold?`,
          right: ["The ordered one, because its pattern repeats", "The pattern is more complicated, but it still repeats, so a wave can glide through it. The ordered piece wins by far."],
          wrong: [["Both the same, because they have the same atoms in the same numbers", "They're the same atoms, but not in the same pattern, and the pattern decides.", "one-part-only"], ["The random one, because electrons find more ways through", "They don't look for openings. In a random row, every atom throws back part of the wave.", "little-ball"]],
          solution: ["An electron is scattered by what breaks the pattern, not by foreign atoms as such.", "In the ordered crystal the same group of atoms repeats again and again, so there are bands and steady waves, as in a row of one kind.", "In the random one no step is like the last, so the wave is scattered all the time."],
          sense: "This has been measured. When copper and gold atoms sort themselves out, the resistance drops to less than half, even though not one atom was added or taken away.",
          because: "All our derivation needed was that everything looks the same after one step. That step can just as well lead past two or four different atoms.",
        };
      },
      (r) => {
        const cold = r.pick([2, 3, 5]), warm = r.pick([15, 16, 17]);
        return {
          question: `A copper wire has a resistance of ${warm + cold} units at room temperature, and at 4 K it still has ${cold} units. A second wire of the same size has twice as many foreign atoms. What is its resistance at room temperature?`,
          right: [`${warm + 2 * cold} units`, `The shaking adds ${warm} units in both wires. The foreign atoms add ${cold} in the first and ${2 * cold} in the second.`],
          wrong: [[`${2 * (warm + cold)} units`, "You doubled everything. The shaking is the same in both, because it depends only on the temperature.", "one-part-only"], [`${warm + cold} units, because only the shaking matters at room temperature`, "It matters most, but the foreign atoms are there, too, hot or cold.", "one-part-only"]],
          solution: [`At 4 K the shaking is gone, so ${cold} units come from the foreign atoms.`, `At room temperature there are ${warm + cold} units, so the shaking accounts for ${warm + cold} − ${cold} = ${warm}.`, `In the second wire the foreign atoms add 2 × ${cold} = ${2 * cold}, and the shaking adds ${warm} again.`, `Together that's ${warm + 2 * cold} units.`],
          sense: "The rule that the two parts add up was found by measuring, long before anyone had a theory of electron waves.",
          because: `Start from the cold. There the second wire should have ${2 * cold} units, twice as many as the first. On the way up to room temperature, both have to gain the same ${warm}.`,
        };
      },
      (r) => {
        const [kind, mass1] = r.pick([["copper, a mixture of two kinds of atoms that differ in mass but have the same charge in the nucleus", "copper"], ["silicon, a mixture of three kinds of atoms that differ in mass but have the same charge in the nucleus", "silicon"]] as const);
        return {
          question: `Take natural ${kind}. They're mixed at random. Does this disorder scatter electrons the way foreign atoms do?`,
          right: ["Hardly, because these atoms all look alike to an electron", "What the electron feels is the charge. If the charge is the same, the energy at the atom is the same, so F is nearly zero."],
          wrong: [["Yes, because every kind of disorder in the atoms scatters", "It has to be a disorder the electron can notice. A nucleus that's just heavier holds an electron just as tightly.", "one-part-only"], ["Yes, because the heavier atoms are more in the way", "Atoms aren't in the way. What scatters is a different energy at the atom, and here there's almost no difference.", "little-ball"]],
          solution: ["A foreign atom scatters because the electron's energy there differs by F.", "That energy comes from the electric pull of the nucleus and the push of the other electrons.", "Atoms with the same charge and different masses pull on the electron equally, so F is practically zero.", "Then F²/(F² + 4A² sin² kb) is practically zero, too, so almost nothing is thrown back."],
          sense: `Shaking is a different matter. Heavier atoms vibrate more slowly, so the heat traveling through ${mass1} does notice the difference.`,
          because: "If they did scatter, even the purest natural copper would keep a large resistance in the cold. It doesn't.",
        };
      },
      {
        question: "If you cool a wire, its resistance goes all the way to zero only if two things are true of the wire. Which ones? (Leave superconductors aside.)",
        right: ["Every atom is the right kind, and each is in its right place", "Then nothing breaks the pattern once the shaking has died down."],
        wrong: [["It's very thick, and it has a huge number of free electrons", "That makes the resistance small, but not zero. As long as anything scatters, some resistance is left.", "blames-electron"], ["Its atoms are small, and there's plenty of room between them", "An electron doesn't need room between the atoms. A regular row is enough, however dense it is.", "little-ball"]],
        solution: ["The part of the resistance that comes from shaking goes away in the cold.", "What stays comes from everything that breaks the pattern for good, like foreign atoms, missing atoms and borders between grains.", "So to reach zero, there can't be a single foreign atom or a single atom out of place."],
        sense: "No real wire is that perfect. The best ones conduct more than ten thousand times better at 4 K than at room temperature.",
        because: "Take a perfect crystal and change a single atom, and the formula says that some waves are thrown back. So even one flaw is too many for zero.",
      },
    ],
  }),
};

const oddAtom: Idea = {
  id: "odd-atom", name: "One odd atom in the way",
  spot: "A wave in a row meets an atom whose energy differs by F, and you're asked how much is thrown back or goes on.",
  teach: [
    "Tie a thick rope to a thin one and send a jerk along it. At the knot, part of the jerk comes back. It didn't run into anything there. It's just that the rope continues differently past the knot. An odd atom is a knot like that in a crystal.",
    "Two things compete for the electron. The odd atom disturbs it by an amount F. The links carry it onward with a strength 2A sin kb, which is proportional to the speed of the lump. So fast electrons have the best chance of getting past, while slow ones, near the bottom and the top of the band, are mostly turned back.",
    "Draw a right triangle with the short sides F and 2A sin kb. Divide each short side's square by the square of the long side. The one from F is the chance to come back, and the other is the chance to go on. By Pythagoras, they add up to 1.",
    "So the sign of F doesn't matter. A dip in the way turns back just as much as a bump.",
  ],
  see: {
    demo: { plot: "oddatom" },
    guess: "Set the oddness to 1 and look in the middle, at 1.5. How much comes back? Then go to 0.3, where the electron is slow. Will more come back, or less? Finally, make the atom hardly odd at all, 0.1, and go to the very edge, 0.1.",
    saw: "In the middle 20 percent comes back, and at 0.3 it's 74 percent. At the edge, even an oddness of 0.1 throws back 20 percent. A slow electron notices the smallest flaw.",
  },
  plan: [
    "Find F, how much the energy differs at the odd atom, and square it.",
    "Find 2A sin kb and square it. Don't forget the 2.",
    "The chance to come back is F² over the sum of both squares. The chance to go on is the other square over the same sum.",
    "Check that nothing comes back if F = 0, and that everything does if sin kb = 0.",
  ],
  say: {
    ask: "Why does an atom that holds the electron more tightly throw it back? You'd think it would pull the electron in.",
    points: ["The electron is a wave, not a ball", "Part of a wave is thrown back wherever the row changes", "It doesn't matter whether the odd atom is higher or lower, only by how much", "F is squared in the formula"],
    model: "A ball would speed up over a dip and roll on. But the electron is a wave, and part of a wave comes back from any place where the row changes. The odd atom responds to its neighbors differently than the others do, so the parts of the wave going backward no longer cancel. It makes no difference whether the atom is lower or higher, because only F squared shows up in the formula.",
  },
  step: "From arrows to chances",
  before: { lesson: "refractive-index", what: "that part of a wave is turned back where its path changes" },
  make: (r, level): Made | null => {
    const A = r.pick([0.05, 0.1, 0.2, 0.4, 0.5, 0.8, 1, 1.2, 1.5, 2]), who = r.pick(A < 0.3 ? ["An electron in a chain of molecules", "An exciton in a row of molecules"] : ["An electron in a row of atoms", "An electron in a row of copper atoms", "An electron in a chain of carbon atoms"]), odd = r.pick(A < 0.3 ? ["a foreign molecule", "an odd place"] : ["a foreign atom", "an odd place", "a flaw"]);
    const triangle = (F: number, C: number, on: boolean) => 100 * (on ? C * C : F * F) / (F * F + C * C);
    const misses = (F: number, sin: number, on: boolean) => {
      const C = 2 * A * sin;
      return [
        { value: triangle(F, C, !on), why: `That's the part that ${on ? "is thrown back" : "goes on"}. The two add up to 100 percent.`, mistake: "stopped-early" },
        { value: triangle(F, C / 2, on), why: "The 2 is missing. The odd place has a neighbor on each side, so it's 2A.", mistake: "one-part-only", work: [`${num(on ? (C * C) / 4 : F * F)} / (${num(F * F)} + ${num((C * C) / 4)}) = ${num(triangle(F, C / 2, on) / 100)}`] },
        { value: (100 * (on ? C : F)) / (F + C), why: "The squares are missing. The chances come from the squares of the two short sides.", mistake: "not-squared", work: [`${num(on ? C : F)} / (${num(F)} + ${num(C)}) = ${num((on ? C : F) / (F + C))}`] },
        ...(sin < 0.97 ? [{ value: triangle(F, 2 * A, on), why: "You left out the sine. It's 1 only in the middle of the band.", mistake: "one-part-only", work: [`${num(on ? 4 * A * A : F * F)} / (${num(F * F)} + ${num(4 * A * A)}) = ${num(triangle(F, 2 * A, on) / 100)}`] }] : []),
      ];
    };
    if (level === 1) {
      const F = round(A * r.pick([0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 4]), 5), on = r.chance(0.35), low = r.chance(0.4), value = triangle(F, 2 * A, on);
      if (value < 1 || value > 99 || F > 5) return null;
      return {
        question: `${who} is in the middle of its band, where sin kb = 1. The link A is ${num(A)} eV. It meets ${odd} where its energy is ${num(F)} eV ${low ? "lower" : "higher"}. What percentage of such waves ${on ? "goes on" : "is thrown back"}?`,
        right: { value, why: `F² = ${num(F * F)} and 4A² = ${num(4 * A * A)}. So it's ${num(on ? 4 * A * A : F * F)} / ${under(F * F + 4 * A * A)} = ${num(value / 100)}.` },
        wrong: misses(F, 1, on),
        typed: { unit: "%", hint: "The part that comes back is F² / (F² + 4A² sin² kb). The rest goes on." },
        solution: [`The two short sides are F = ${num(F)} and 2A sin kb = 2 × ${num(A)} × 1 = ${num(2 * A)}.`, `Their squares are ${num(F * F)} and ${num(4 * A * A)}, and the sum is ${num(F * F + 4 * A * A)}.`, `${on ? "What goes on comes from the links" : "What comes back comes from F"}: ${num(on ? 4 * A * A : F * F)} / ${under(F * F + 4 * A * A)} = ${num(value / 100)}, so ${num(value)}%.`],
        sense: `${F < 2 * A ? "F is smaller than 2A, so more than half goes on" : F === 2 * A ? "F is exactly as large as 2A, so it's half and half" : "F is larger than 2A, so more than half comes back"}.${low ? " It makes no difference that the place is lower, not higher." : ""}`,
        proof: () => { const back = thrownBack(A, low ? -F : F, 90); return 100 * (on ? 1 - back : back); },
      };
    }
    if (level === 2) {
      const degrees = r.pick([10, 15, 20, 30, 40, 45, 50, 60, 70, 110, 120, 135, 150, 160, 165]), sin = Math.sin(degrees * RAD), F = round(A * r.pick([0.2, 0.3, 0.5, 0.75, 1, 1.5, 2]), 5), on = r.chance(0.35), C = 2 * A * sin, value = triangle(F, C, on);
      if (value < 2 || value > 98) return null;
      return {
        question: `${who} is a wave whose arrow turns by ${degrees}° from each place to the next. The link A is ${num(A)} eV. It meets ${odd} where its energy differs by ${num(F)} eV. What is the chance that it ${on ? "goes on" : "is thrown back"}, in percent? (sin ${degrees}° = ${num(sin)}.)`,
        right: { value, why: `F² = ${num(F * F)}, and (2 × ${num(A)} × ${num(sin)})² = ${num(C * C)}. So it's ${num(on ? C * C : F * F)} / ${under(F * F + C * C)} = ${num(value / 100)}.` },
        wrong: misses(F, sin, on),
        typed: { unit: "%", hint: "The two short sides are F and 2A sin kb. Square both. Which one goes with what you're asked for?" },
        solution: [`One short side is F = ${num(F)}, and its square is ${num(F * F)}.`, `The other one is 2A sin kb = 2 × ${num(A)} × ${num(sin)} = ${num(C)}, and its square is ${num(C * C)}.`, `The two squares add up to ${num(F * F + C * C)}.`, `The chance that it ${on ? "goes on" : "is thrown back"} is ${num(on ? C * C : F * F)} / ${under(F * F + C * C)} = ${num(value / 100)}, so ${num(value)}%.`],
        sense: sin < 0.55 ? "The waves are slow near an edge of the band, so a flaw turns back much more than in the middle." : "The waves are fast near the middle of the band, so they get past more easily.",
        proof: () => { const back = thrownBack(A, F, degrees); return 100 * (on ? 1 - back : back); },
      };
    }
    if (r.chance(0.5)) {
      const back = r.pick([2, 5, 10, 20, 30, 40, 50, 60, 75, 80, 90]), F = 2 * A * Math.sqrt(back / (100 - back));
      if (F > 5) return null;
      return {
        question: `Waves are sent through a row with a link of ${num(A)} eV and a single odd place. In the middle of the band, where sin kb = 1, ${back}% of them come back. By how many eV does the energy at the odd place differ from the others?`,
        right: { value: F, why: `For every ${back} that come back, ${100 - back} go on, so F²/4A² = ${back}/${100 - back}. That makes F = 2 × ${num(A)} × √(${back}/${100 - back}) = ${num(F)}.` },
        wrong: [
          { value: (2 * A * back) / (100 - back), why: "The root is missing. The chances go with the squares of F and 2A.", mistake: "not-squared", work: [`2 × ${num(A)} × ${back} / ${100 - back} = ${num((2 * A * back) / (100 - back))}`] },
          { value: 2 * A * Math.sqrt(back / 100), why: "You compared what comes back with the total. F² over 4A² is what comes back over what goes on.", mistake: "wrong-zero", work: [`2 × ${num(A)} × √${num(back / 100)} = ${num(2 * A * Math.sqrt(back / 100))}`] },
          { value: F / 2, why: "The 2 in 2A got left out.", mistake: "one-part-only", work: [`${num(A)} × √(${back}/${100 - back}) = ${num(F / 2)}`] },
          { value: (4 * A * A) / F, why: "The two parts are swapped. What comes back goes with F.", mistake: "upside-down", work: [`2 × ${num(A)} × √(${100 - back}/${back}) = ${num((4 * A * A) / F)}`] },
        ],
        typed: { unit: "eV", hint: "What comes back divided by what goes on is F² / (2A)². Find that ratio and take the root." },
        solution: [`${back}% come back and ${100 - back}% go on. The first goes with F², the second with 4A² sin² kb = 4A².`, `So F² / (2A)² = ${back} / ${100 - back} = ${num(back / (100 - back))}.`, `Take the root, and F / 2A = ${num(Math.sqrt(back / (100 - back)))}.`, `F = ${num(Math.sqrt(back / (100 - back)))} × 2 × ${num(A)} = ${num(F)} eV.`],
        sense: "This doesn't tell you whether the place is higher or lower, because what comes back depends only on the square of F.",
        proof: () => solve((f) => 100 * thrownBack(A, f, 90) - back, 1e-4, 40 * A),
      };
    }
    const part = r.pick([-0.95, -0.9, -0.8, -0.6, -0.4, 0.3, 0.5, 0.7, 0.85, 0.95]), E = round(2 * A * part, 3), F = round(A * r.pick([0.3, 0.5, 0.8, 1, 1.5, 2]), 3), C2 = 4 * A * A - E * E, value = (100 * F * F) / (F * F + C2), degrees = Math.acos(-E / (2 * A)) / RAD;
    return {
      question: `${who} has an energy ${num(Math.abs(E))} eV ${side(E)} the middle E₀ of its band. The link A is ${num(A)} eV. It meets ${odd} where its energy differs by ${num(F)} eV. What is the chance that it's thrown back, in percent?`,
      right: { value, why: `The energy gives cos kb = ${num(-E / (2 * A))}, so 4A² sin² kb = 4A² − (E − E₀)² = ${num(C2)}. And ${num(F * F)} / (${num(F * F)} + ${num(C2)}) = ${num(value / 100)}.` },
      wrong: [
        { value: triangle(F, 2 * A, false), why: "You took sin kb = 1. That's true only at the energy E₀, and this wave is slower.", mistake: "one-part-only", work: [`${num(F * F)} / (${num(F * F)} + ${num(4 * A * A)}) = ${num(triangle(F, 2 * A, false) / 100)}`] },
        { value: (100 * F * F) / (F * F + E * E), why: "You put the energy where the speed belongs. How high the energy is and how steep the band is there are two different things.", mistake: "height-for-slope", work: [`${num(F * F)} / (${num(F * F)} + ${num(E * E)}) = ${num((F * F) / (F * F + E * E))}`] },
        { value: 100 - value, why: "That's the chance that it goes on.", mistake: "stopped-early" },
        { value: (100 * F) / (F + Math.sqrt(C2)), why: "The squares are missing. The chances come from the squares of the two short sides.", mistake: "not-squared" },
      ],
      typed: { unit: "%", hint: "First find cos kb from the energy. Then sin² kb = 1 − cos² kb." },
      solution: [`E − E₀ = −2A cos kb, so cos kb = ${num(-E)} / ${num(2 * A)} = ${num(-E / (2 * A))}.`, `sin² kb = 1 − cos² kb = ${num(1 - (E / (2 * A)) ** 2)}.`, `So 4A² sin² kb = ${num(4 * A * A)} × ${num(1 - (E / (2 * A)) ** 2)} = ${num(C2)}. F² is ${num(F * F)}.`, `The chance is ${num(F * F)} / (${num(F * F)} + ${num(C2)}) = ${num(value / 100)}, so ${num(value)}%.`],
      sense: Math.abs(part) > 0.75 ? "This energy is close to an edge of the band, so the wave is slow and more of it is thrown back." : "This energy isn't near an edge of the band, so the wave is fairly fast.",
      proof: () => 100 * thrownBack(A, F, degrees),
    };
  },
};

/** A long side, with more digits when something nearly as large is taken away from it. */
const sharp = (long: number, ...less: number[]) => num(long, Math.min(...less.map((n) => long - n)) < 0.4 * long ? 5 : 3);

const caught: Idea = {
  id: "caught", name: "Caught by a low atom",
  spot: "One atom is lower (or higher) by F, and you're asked for the energy of a trapped electron or how it's spread out. Or you're asked what scattering tells you about binding.",
  teach: [
    "A dog is on a big cold lawn with one warm stone. If it lies on the stone it stays warm, but it hates keeping still. If it runs around it's happy, but cold most of the time. So it settles for something in between and stays near the stone, making small rounds. The electron at a low atom does the same.",
    "The electron would like both the F of the odd atom and the 2A it gains by spreading out, but it can't have both in full. They're the short sides of a right triangle, and what it gets is the long side, √(4A² + F²), measured down from E₀.",
    "It would have 2A of that anyway, at the bottom of the band, without any odd atom. So what really holds it is only the difference, √(4A² + F²) − 2A. For a small F that's very little, about F²/4A.",
    "From each atom to the next, the amplitude shrinks by the same factor. And here's a surprise: the formula for what an odd atom throws back contains the trapped state, too, with the same F. So if you've measured the scattering, you know the trap.",
  ],
  see: {
    demo: { plot: "trapped" },
    guess: "Set the odd atom lower by 1.5, measured in units of A. How much of the time is the electron there, and how far is it below the band? Then take 0.5, a third of that. Will the electron be held a third as strongly?",
    saw: "At 1.5 it's there 60 percent of the time and held by 0.50 A. At 0.5 it's there only 24 percent of the time and held by 0.06 A, which is an eighth as much. With a third of the dip, the electron is held much less than a third as strongly.",
  },
  plan: [
    "Square 2A, square F, add them and take the root.",
    "That's how far the trapped state is below E₀ (or above it, if the odd atom is higher).",
    "To measure from the edge of the band, subtract 2A.",
    "The chance to be at the odd atom is F divided by that root.",
    "From atom to atom the amplitude shrinks by the factor (root − F) / 2A.",
  ],
  say: {
    ask: "An atom that's lower by 1.5 eV, in a row with a link of 1 eV, holds an electron by only half an electronvolt. Where did the rest go?",
    points: ["The electron gains from the odd atom only while it's there", "It's there only part of the time, because it also leaks to the neighbors", "Being squeezed together costs some of what it gained by spreading out", "The compromise is the long side of a triangle, minus 2A"],
    model: "The electron would gain the full 1.5 only if it sat on the odd atom all the time. But then it would lose everything it gains by spreading out, and that's more. So it compromises and is on the odd atom sixty percent of the time. That gains it 0.9. It pays 0.4 of that for being squeezed into a small space, and half an electronvolt is left.",
  },
  step: "Below the band",
  before: { lesson: "time-and-amplitudes", what: "waves that fade where the energy is too low for them to travel" },
  make: (r, level): Made | null => {
    const A = r.pick([0.2, 0.4, 0.5, 0.75, 1, 1.25, 1.5, 2]), F = round(A * r.pick([0.4, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 4]), 5), root = Math.hypot(2 * A, F), rootText = sharp(root, 2 * A, F), what = r.pick(["a row of atoms", "a chain of carbon atoms", "a row of atoms on a surface", "a crystal, along one row of its atoms,"]);
    if (F > 5) return null;
    if (level === 1) {
      const from = r.chance(0.65), value = from ? root - 2 * A : root;
      return {
        question: `In ${what} the link A is ${num(A)} eV. At one place the energy is lower by ${num(F)} eV, and an electron is caught there. How many eV below ${from ? "the bottom of the band" : "the middle of the band, E₀,"} is its energy?`,
        right: { value, why: `The long side is √(${num(2 * A)}² + ${num(F)}²) = ${rootText}, measured from E₀.${from ? ` The bottom of the band is already ${num(2 * A)} below E₀, which leaves ${num(value)}.` : ""}` },
        wrong: from
          ? [
              { value: root, why: "That's measured from E₀, the middle of the band. The bottom is 2A lower.", mistake: "wrong-zero", work: [`√(${num(4 * A * A)} + ${num(F * F)}) = ${rootText}`] },
              { value: F, why: "It would gain all of F only if it were on the odd atom all the time. But it leaks to the neighbors, and being squeezed together costs something.", mistake: "adds-plainly", work: [`2A + F − 2A = ${num(F)}`] },
              { value: Math.hypot(A, F) - A, why: "The 2 is missing. Every atom in a row has two neighbors, so the band goes down by 2A.", mistake: "one-part-only", work: [`√(${num(A * A)} + ${num(F * F)}) − ${num(A)} = ${num(Math.hypot(A, F) - A)}`] },
            ]
          : [
              { value: root - 2 * A, why: "That's measured from the bottom of the band. E₀ is 2A higher.", mistake: "wrong-zero", work: [`${rootText} − ${num(2 * A)} = ${num(root - 2 * A)}`] },
              { value: 2 * A + F, why: "It can't have both in full. 2A and F are the short sides of a triangle.", mistake: "adds-plainly", work: [`${num(2 * A)} + ${num(F)} = ${num(2 * A + F)}`] },
              { value: root * root, why: "That's the square of the long side. You still need to take the root.", mistake: "stopped-early", work: [`${num(4 * A * A)} + ${num(F * F)} = ${num(root * root)}`] },
            ],
        typed: { unit: "eV", hint: `The trapped state is √(4A² + F²) below E₀.${from ? " And where is the bottom of the band?" : ""}` },
        solution: [`2A = ${num(2 * A)} and F = ${num(F)} are the short sides of a right triangle.`, `The long side is √(${num(4 * A * A)} + ${num(F * F)}) = ${rootText} eV. That's how far the state is below E₀.`, ...(from ? [`The bottom of the band is ${num(2 * A)} eV below E₀.`, `Measured from there, it's ${rootText} − ${num(2 * A)} = ${num(value)} eV.`] : [])],
        sense: from ? `It's less than F = ${num(F)}, as it has to be, because the electron can't be on the odd atom all the time.` : `It's more than 2A = ${num(2 * A)}, so it's below the band, and it's less than the plain sum ${num(2 * A + F)}.`,
        proof: () => -lowest(A, F).energy - (from ? 2 * A : 0),
      };
    }
    if (level === 2) {
      const kind = r.pick(["share", "above", "factor"] as const), factor = (root - F) / (2 * A);
      if (kind === "above") {
        const edge = r.chance(0.5), value = edge ? root - 2 * A : root;
        return {
          question: `In ${what} the link A is ${num(A)} eV. At one place the energy is higher than elsewhere by ${num(F)} eV, and that place has a trapped state, too. How many eV above ${edge ? "the top of the band" : "the middle of the band, E₀,"} is it?`,
          right: { value, why: `In this state neighboring arrows point opposite ways, and its energy is √(4A² + F²) = ${rootText} above E₀.${edge ? ` The top of the band is already ${num(2 * A)} above E₀, which leaves ${num(value)}.` : ""}` },
          wrong: [
            { value: edge ? root : root - 2 * A, why: edge ? "That's measured from E₀. The top of the band is 2A higher." : "That's measured from the top of the band. E₀ is 2A lower.", mistake: "wrong-zero" },
            { value: edge ? F : 2 * A + F, why: "2A and F don't add up in full. They're the short sides of a triangle.", mistake: "adds-plainly" },
            { value: edge ? root + 2 * A : root + F, why: edge ? "You measured from the bottom of the band. The question asks for the distance from its top." : "F is already in the root, and it counts only once.", mistake: edge ? "wrong-zero" : "one-part-only" },
          ],
          typed: { unit: "eV", hint: "The state is outside the band, this time above it. Use the same triangle as for a low atom." },
          solution: ["A high atom has a state around it, too. Each arrow is opposite to its neighbors, as at the top of the band, and the arrows get shorter with distance.", `Its energy is E₀ + √(4A² + F²) = E₀ + √(${num(4 * A * A)} + ${num(F * F)}) = E₀ + ${rootText}.`, edge ? `The top of the band is at E₀ + ${num(2 * A)}, so the state is ${rootText} − ${num(2 * A)} = ${num(value)} eV above it.` : `That's above the top of the band, which is at E₀ + ${num(2 * A)}.`],
          sense: "An electron there can't get away, even though it has more energy than any wave in the band. No wave in the crystal has that energy, so nothing can carry it off.",
          // Turn every second arrow around, and the high atom becomes a low one.
          proof: () => -lowest(A, F).energy - (edge ? 2 * A : 0),
        };
      }
      const share = kind === "share", value = share ? (100 * F) / root : 100 * factor * factor;
      return {
        question: `In ${what} the link A is ${num(A)} eV. One place is lower by ${num(F)} eV and has caught an electron. ${share ? "What percentage of the time is the electron at this place?" : "For every 100 times you'd find the electron at the low place itself, how many times would you find it at the next place to the right?"}`,
        right: { value, why: share ? `The chance is F / √(4A² + F²) = ${num(F)} / ${rootText} = ${num(F / root)}.` : `From one place to the next the amplitude is multiplied by (${rootText} − ${num(F)}) / ${num(2 * A)} = ${num(factor)}, and the chance by the square of that, ${num(factor * factor)}.` },
        wrong: share
          ? [
              { value: (100 * F * F) / (root * root), why: "You squared where you shouldn't. The chance is F over the long side, both as they are.", mistake: "not-squared", work: [`${num(F * F)} / ${num(root * root)} = ${num((F * F) / (root * root))}`] },
              { value: (100 * F) / (2 * A + F), why: "You just added 2A and F. The long side of the triangle belongs on the bottom.", mistake: "adds-plainly", work: [`${num(F)} / ${num(2 * A + F)} = ${num(F / (2 * A + F))}`] },
              { value: 100 - (100 * F) / root, why: "That's how much of the time it's at all the other places together.", mistake: "stopped-early" },
              { value: 100, why: "It leaks to the neighbors, too. It would stay here all the time only if there were no link.", mistake: "little-ball" },
            ]
          : [
              { value: 100 * factor, why: "That comes from the amplitude. Square the factor to get the chance.", mistake: "not-squared", work: [`(${rootText} − ${num(F)}) / ${num(2 * A)} = ${num(factor)}`] },
              { value: 200 * factor * factor, why: "You counted both neighbors, but the question asks only about the right one.", mistake: "stopped-early" },
              { value: (100 * F) / root, why: "That's how much of the time it's at the low place itself.", mistake: "stopped-early", work: [`${num(F)} / ${rootText} = ${num(F / root)}`] },
            ],
        typed: { unit: share ? "%" : "times", hint: share ? "The chance is F over the long side of the triangle whose short sides are 2A and F." : "At the low place the rule says E = E₀ − F − 2A × (factor). And you know E, because it's √(4A² + F²) below E₀." },
        solution: share
          ? [`The trapped state is √(4A² + F²) = √(${num(4 * A * A)} + ${num(F * F)}) = ${rootText} below E₀.`, "From place to place the chances shrink by a fixed factor. If you add them up over the whole row, the part at the low place comes out as F / √(4A² + F²).", `That's ${num(F)} / ${rootText} = ${num(F / root)}.`, `So the electron is there ${num(value)}% of the time.`]
          : [`The energy is √(4A² + F²) = ${rootText} below E₀.`, `At the low place the rule adds up the energy: ${num(F)} from the place itself and 2A × (factor) from the two neighbors, together ${rootText}.`, `So the factor is (${rootText} − ${num(F)}) / ${num(2 * A)} = ${num(factor)}. Each step outward multiplies the amplitude by that.`, `The chance gets multiplied by the square, ${num(factor)}² = ${num(factor * factor)}. That's ${num(value)} times for every 100.`],
        sense: share ? (value > 75 ? "F is large compared with 2A, so the electron sits there most of the time." : value > 50 ? "F and 2A aren't far apart in size, so the electron is there more often than not, but it also leaks out to the neighbors." : "F isn't very large compared with 2A, so the electron is more often at the other places than at this one.") : "It shrinks by the same factor again at the next place, and so on, so the electron is held in a small region.",
        proof: () => { const { energy, share: s } = lowest(A, F); if (share) return 100 * s; const x = (-energy - F) / (2 * A); return 100 * x * x; },
      };
    }
    if (r.chance(0.55)) {
      const back = r.pick([4, 5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80]), f = 2 * A * Math.sqrt(back / (100 - back)), long = Math.hypot(2 * A, f), longText = sharp(long, 2 * A), value = long - 2 * A;
      const holds = (g: number) => { const all = Math.hypot(2 * A, g); return `√(${num(4 * A * A)} + ${num(g * g)}) − ${num(2 * A)} = ${num(all - 2 * A)}`; };
      if (f > 5) return null;
      return {
        question: `Nobody has ever seen an electron caught at a certain low place in ${what.replace(/,$/, "")}. But people have measured how the place scatters waves. In the middle of the band, where sin kb = 1, it throws ${back}% of them back. The link A is ${num(A)} eV. How many eV below the bottom of the band would an electron be caught there?`,
        right: { value, why: `The scattering gives you F, because F² / 4A² = ${back}/${100 - back}, so F = ${num(f)}. The same F gives you the trap: √(4A² + F²) − 2A = ${num(value)}.` },
        wrong: [
          { value: f, why: "That's F, how much lower the place is. The electron gains less, because it can't be there all the time.", mistake: "stopped-early", work: [`2 × ${num(A)} × √(${back}/${100 - back}) = ${num(f)}`] },
          { value: long, why: "That's measured from E₀. The bottom of the band is 2A lower.", mistake: "wrong-zero", work: [`√(${num(4 * A * A)} + ${num(f * f)}) = ${longText}`] },
          { value: Math.hypot(2 * A, 2 * A * Math.sqrt(back / 100)) - 2 * A, why: "You compared what comes back with the total. F² over 4A² is what comes back over what goes on.", mistake: "wrong-zero", work: [`F = 2 × ${num(A)} × √${num(back / 100)} = ${num(2 * A * Math.sqrt(back / 100))}`, holds(2 * A * Math.sqrt(back / 100))] },
          { value: Math.hypot(2 * A, (2 * A * back) / (100 - back)) - 2 * A, why: "The chances go with the squares. Take the root to find F.", mistake: "not-squared", work: [`F = 2 × ${num(A)} × ${back}/${100 - back} = ${num((2 * A * back) / (100 - back))}`, holds((2 * A * back) / (100 - back))] },
        ],
        typed: { unit: "eV", hint: "Take two steps. The percentage that comes back gives you F, and F gives you the trapped state." },
        solution: [`What comes back divided by what goes on is F² / 4A², and that's ${back}/${100 - back}.`, `So F = 2A × √(${back}/${100 - back}) = ${num(2 * A)} × ${num(Math.sqrt(back / (100 - back)))} = ${num(f)} eV.`, `The trapped state is √(4A² + F²) = √(${num(4 * A * A)} + ${num(f * f)}) = ${longText} eV below E₀.`, `The bottom of the band is ${num(2 * A)} eV below E₀. So the electron is held by ${longText} − ${num(2 * A)} = ${num(value)} eV.`],
        sense: "Nobody measured a caught electron, and yet we know how strongly it would be held. In the same way, scattering neutrons from protons tells us about the nucleus of heavy hydrogen.",
        proof: () => { const found = solve((x) => 100 * thrownBack(A, x, 90) - back, 1e-4, 40 * A); return -lowest(A, found, 161).energy - 2 * A; },
      };
    }
    const hold = round(A * r.pick([0.25, 0.4, 0.5, 0.75, 1, 1.5, 2]), 3), total = 2 * A + hold, need = Math.sqrt(total * total - 4 * A * A);
    if (need > 5) return null;
    return {
      question: `In ${what} the link A is ${num(A)} eV. One foreign place has caught an electron, and it takes a photon with at least ${num(hold)} eV to lift it out into the band. How many eV lower is the energy at the foreign place than at the others?`,
      right: { value: need, why: `The state is ${num(2 * A)} + ${num(hold)} = ${num(total)} below E₀, and that's the long side. So F = √(${num(total)}² − ${num(2 * A)}²) = ${num(need)}.` },
      wrong: [
        { value: hold, why: "That's how strongly the electron is held. The place must be lower than that, because the electron is there only part of the time.", mistake: "adds-plainly", work: [`F = ${num(hold)}`] },
        { value: total, why: "That's how far the state is below E₀. It's the long side of the triangle, and F is a short one.", mistake: "stopped-early", work: [`${num(2 * A)} + ${num(hold)} = ${num(total)}`] },
        { value: Math.hypot(total, 2 * A), why: "Here you know the long side, so you have to subtract the squares, not add them.", mistake: "lost-direction", work: [`√(${num(total * total)} + ${num(4 * A * A)}) = ${num(Math.hypot(total, 2 * A))}`] },
        { value: Math.sqrt((A + hold) ** 2 - A * A), why: "The bottom of the band is 2A below E₀, not A.", mistake: "one-part-only", work: [`√(${num((A + hold) ** 2)} − ${num(A * A)}) = ${num(Math.sqrt((A + hold) ** 2 - A * A))}`] },
      ],
      typed: { unit: "eV", hint: "To be free, the electron needs at least the energy at the bottom of the band. So how far below E₀ is the trapped state?" },
      solution: [`The lowest energy at which it can travel is the bottom of the band, ${num(2 * A)} eV below E₀.`, `So the trapped state is ${num(2 * A)} + ${num(hold)} = ${num(total)} eV below E₀.`, `That's √(4A² + F²). Square it, and you get ${num(total * total)} = ${num(4 * A * A)} + F².`, `F² = ${num(total * total - 4 * A * A)}, and F = ${num(need)} eV.`],
      sense: `F is ${num(need / hold, 2)} times the energy that holds the electron. The more weakly it's held, the larger this factor gets.`,
      // Another way: at an ordinary atom the energy tells by which factor the arrows fade. Then the odd atom tells its own energy.
      proof: () => { const fade = solve((x) => total / A - x - 1 / x, 1e-6, 1); return total - 2 * A * fade; },
    };
  },
};

export const coach: LessonCoach = {
  lesson: "crystal-electrons", mistakes, ideas: [band, waves, mass, push, travels, resist, oddAtom, caught],
  questions: {
    // The band reaches from E₀ − 2A to E₀ + 2A. The link A is 0.5 eV.
    "9ci1zq": {
      idea: "band", level: 1,
      typed: [
        { value: 1, why: "That's only from the middle to one edge, or the splitting of a pair of atoms. In a row there's 2A on each side of E₀.", mistake: "wrong-zero", work: ["2 × 0.5 = 1 eV"] },
        { value: 0.5, why: "0.5 eV is the link to one neighbor. The band extends 2A to each side.", mistake: "one-part-only", work: ["A = 0.5 eV"] },
        { value: 4, why: "The 2A already includes both neighbors. From −2A to +2A is 4A, not 8A.", mistake: "one-part-only", work: ["8 × 0.5 = 4 eV"] },
      ],
      solution: ["The lowest energy is E₀ − 2A = E₀ − 1 eV, where all the arrows agree.", "The highest is E₀ + 2A = E₀ + 1 eV, where each arrow is opposite to its neighbors.", "From one to the other is 4A = 4 × 0.5 = 2 eV."],
      sense: "The value of E₀ doesn't matter. It moves the whole band up or down without changing its width.",
    },
    // What is an energy band?
    "1jq9ql8": {
      idea: "band", level: 1, options: [null, { mistake: "asks-for-place" }, { mistake: "little-ball" }],
      solution: ["In a single atom the electron has sharp levels.", "In a row it can leak from atom to atom, so its states are waves over the whole row.", "The energy of a wave is E₀ − 2A cos kb, and since a cosine is always between −1 and 1, the energies fill a range.", "That range of energies is the band."],
      sense: "It's measured in electronvolts. A layer of atoms would be measured in nanometers.",
    },
    // In a certain wave, the arrow makes three quarters of a turn forward from each atom to the next.
    "il4q38": {
      idea: "waves", level: 1, options: [{ mistake: "whole-turns", work: ["270° one way, 270° the other way"] }, { mistake: "whole-turns" }, null],
      solution: ["Three quarters of a turn are 270°.", "A full turn of 360° changes nothing at the atoms, and there's no arrow in between that could show it.", "270° − 360° = −90°. So at every atom the arrow points as if it had turned a quarter backward each time.", "Try it with an arrow that starts out pointing up, and count counterclockwise as forward. Either way you get up, right, down, left."],
      sense: "Four atoms make a full turn, so this wave is four atoms long, and it runs to the left.",
    },
    // For a free electron ħ²/m is 0.0762 eV nm². In a row with b = 0.3 nm the link is A = 1 eV.
    "1afcxyp": {
      idea: "mass", level: 1,
      typed: [
        { value: 0.127, why: "The distance has to be squared, because it's inside the square of kb.", mistake: "not-squared", work: ["0.0762 / (2 × 1 × 0.3) = 0.127"] },
        { value: 0.847, why: "The 2 is missing. A free particle's energy is ħ²k² over twice its mass.", mistake: "one-part-only", work: ["0.0762 / 0.09 = 0.847"] },
        { value: 2.36, why: "The fraction is upside down. A larger link has to make the electron lighter.", mistake: "upside-down", work: ["0.18 / 0.0762 = 2.36"] },
        { value: 0.18, why: "That's only the bottom of the fraction. Divide 0.0762 by it.", mistake: "stopped-early", work: ["2 × 1 × 0.09 = 0.18"] },
      ],
      solution: ["Near the bottom of the band the energy is A b² k² above the lowest point. A free particle has ħ²k²/(2m).", "For the two to be equal, the mass has to be m* = ħ²/(2A b²). Compared with m, that's 0.0762/(2A b²).", "b² = 0.3 × 0.3 = 0.09, and 2 × 1 × 0.09 = 0.18.", "0.0762 / 0.18 = 0.423."],
      sense: "It's less than 1, so the electron is easier to push than in empty space. A link of 1 eV is large, so it passes easily from atom to atom.",
    },
    // An electron sits right at the top of the band, at kb = π, and stands still.
    "76r8sb": {
      idea: "push", level: 2, options: [{ mistake: "always-forward" }, null, { mistake: "still-means-stays" }],
      solution: ["The push keeps going, so k grows. From exactly half a turn, kb gets a little larger, say 190° instead of 180°.", "190° forward is the same as 170° backward, because a full turn changes nothing at the atoms.", "An arrow that turns backward belongs to a wave that runs to the left. So the electron sets off to the left.", "The slope tells you the same thing, because just past the top the energy curve falls."],
      sense: "It's pushed to the right and moves off to the left, which is just what something with a negative mass would do.",
    },
    // Take a crystal made of sheets. Within a sheet the atoms are 0.3 nm apart and the link is 1 eV.
    "1yg7ygw": {
      idea: "mass", level: 2,
      typed: [
        { value: 50, why: "You compared only the links. The distances are different, too, and a longer step makes the electron lighter.", mistake: "one-part-only", work: ["1 / 0.02 = 50"] },
        { value: 25, why: "The distances have to be squared.", mistake: "not-squared", work: ["(1 × 0.3) / (0.02 × 0.6) = 25"] },
        { value: 0.08, why: "The fraction is upside down. It's harder for the electron to hop across the sheets, so it's heavier in that direction.", mistake: "upside-down", work: ["0.0072 / 0.09 = 0.08"] },
        { value: 200, why: "You used the distances the wrong way around. A longer step makes the electron lighter in that direction, not heavier.", mistake: "upside-down", work: ["50 × 0.36 / 0.09 = 200"] },
      ],
      solution: ["In each direction the mass is ħ²/(2 × link × distance²). The ħ² and the 2 are the same for both.", "Along a sheet, link × distance² is 1 × 0.3² = 0.09. Across the sheets it's 0.02 × 0.6² = 0.0072.", "The mass has these numbers on the bottom, so across the sheets it's 0.09 / 0.0072 = 12.5 times larger."],
      sense: "The link alone would make it 50 times heavier. But the step across is twice as long, and squared that takes back a factor of 4.",
    },
    // An exciton arrives at the end of a crystal. What has been carried there?
    "1hc8kvu": {
      idea: "travels", level: 1, options: [{ mistake: "charge-travels" }, null, { mistake: "charge-travels" }],
      solution: ["Pick an atom in the middle and follow it. It starts in its usual state. Then a neighbor hands over the excitation, and now this atom is excited. It passes that on and is as it was before.", "It kept all its electrons, so no charge went through. It never left its place, so no atom went through.", "What went through is the energy of the excitation."],
      sense: "At the end it can come out as a photon of light or drive some chemistry. In a leaf, that's the first step toward making sugar.",
    },
    // An electron in a row has kb = π/2, so sin kb = 1. It meets a foreign atom with F = A.
    "v36db0": {
      idea: "odd-atom", level: 1,
      typed: [
        { value: 80, why: "That's the part that goes on. The question asks for what comes back.", mistake: "stopped-early", work: ["4 / (1 + 4) = 0.8"] },
        { value: 50, why: "The 2 is missing. The odd atom has a neighbor on each side, so it's 2A, and squared that's 4A².", mistake: "one-part-only", work: ["1 / (1 + 1) = 0.5"] },
        { value: 33.3, why: "The squares are missing. The chances come from the squares of the two short sides, F and 2A.", mistake: "not-squared", work: ["1 / (1 + 2) = 0.333"] },
        { value: 25, why: "You compared F² with 4A² alone. The sum of both belongs on the bottom.", mistake: "wrong-zero", work: ["1 / 4 = 0.25"] },
      ],
      solution: ["The chance to come back is F²/(F² + 4A² sin² kb).", "Here sin kb = 1 and F = A. So the top is A², and the bottom is A² + 4A² = 5A².", "The A² cancels and leaves 1/5, which is 20 percent."],
      sense: "It doesn't matter how large A is by itself. Only the size of F compared with A counts.",
    },
    // Why does a copper wire resist more when it is hot?
    qj7ln1: {
      idea: "resist", level: 1, options: [{ mistake: "blames-electron" }, { mistake: "blames-electron" }, null],
      solution: ["In a perfectly regular row an electron isn't knocked off course at all.", "In a hot wire every atom shakes and is a little out of place, so the row isn't regular.", "Every atom that's out of place scatters part of the wave, as a foreign atom does. The hotter the wire, the more scattering there is."],
      sense: "If you cool pure copper to a few degrees above absolute zero, it conducts a hundred times better or more, and the electrons are still the same.",
    },
    // In a row A is 1 eV. One atom is lower by 1.5 eV, so F = −1.5 eV.
    "69eej3": {
      idea: "caught", level: 1,
      typed: [
        { value: 2.5, why: "That's measured from E₀, the middle of the band. The bottom is 2A = 2 eV lower.", mistake: "wrong-zero", work: ["√(4 + 2.25) = 2.5"] },
        { value: 1.5, why: "It would gain the whole 1.5 only if it were on the odd atom all the time. But it leaks to the neighbors, and being squeezed together costs something.", mistake: "adds-plainly", work: ["2 + 1.5 − 2 = 1.5"] },
        { value: 0.803, why: "The 2 is missing. Every atom in a row has two neighbors, so it's 2A, not A.", mistake: "one-part-only", work: ["√(1 + 2.25) = 1.803", "1.803 − 1 = 0.803"] },
        { value: 4.25, why: "The root is missing. 6.25 is the square of the long side.", mistake: "stopped-early", work: ["4 + 2.25 = 6.25", "6.25 − 2 = 4.25"] },
      ],
      solution: ["2A = 2 and F = 1.5 are the short sides of a right triangle. The sign of F drops out when it's squared.", "The long side is √(4 + 2.25) = √6.25 = 2.5. So the trapped state is 2.5 eV below E₀.", "The bottom of the band is 2 eV below E₀.", "So the electron is 2.5 − 2 = 0.5 eV below the band."],
      sense: "It takes at least 0.5 eV to set it free. An infrared photon with a wavelength of 2,400 nm would do.",
    },
    // You know exactly how neutrons of every energy scatter from protons.
    "1er7i7n": {
      idea: "caught", level: 3, options: [null, { mistake: "two-stories" }, { mistake: "asks-for-place" }],
      solution: ["Scattering and binding come from the same equation with the same force.", "You saw it in the row with one odd atom, where the amplitude for what comes back is −F/(F − 2iA sin kb).", "If you put in a wave that fades instead of one that travels, the bottom of the fraction becomes zero exactly at the energy of the trapped state.", "It works the same way for a neutron and a proton. So the scattering tells you that there's a bound pair, and how strongly it's held."],
      sense: "Think of a bell. From how it responds to all kinds of tones, you can tell which one it will ring at by itself.",
    },
  },
};
