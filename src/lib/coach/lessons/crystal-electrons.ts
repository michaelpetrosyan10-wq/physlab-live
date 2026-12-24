import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "little-ball", habit: "picture", name: "Thought of a little ball",
    thinking: "A small ball between so many atoms would bump into them. And to get from one atom to the next it would first have to climb over the hill between them. This picture works for marbles, so it is natural to use it here.",
    why: [
      "Take a thick window pane and a heap of the same glass, crushed. Light goes straight through the pane, though it holds just as many atoms. What stops the light in the heap is not the glass but the disorder.",
      "An electron in a crystal is a wave too. Each atom passes a little of it on, and in an even row all these little parts keep step. And it needs no push to change over. It leaks through the hill, as in ammonia.",
    ],
    fix: "Think of arrows that are handed on from atom to atom. Ask whether all the atoms are alike. If so, nothing throws the wave back.",
    always: "It is not the atoms that are in the way, but what breaks their pattern.",
  },
  {
    id: "asks-for-place", habit: "picture", name: "Looked for a place",
    thinking: "Things are somewhere. So you looked for the place in the crystal, or the point in space, that the words must mean. The word band helps this along, for in daily life a band is a strip of something.",
    why: [
      "Think of the range of a singer. It goes from a low note to a high one, and nobody asks where in the room it is. An energy band is such a range, from the lowest energy to the highest that an electron can have in this crystal.",
      "A wave with one sharp energy has the same size at every atom. So its energy is known and its place is not at all.",
    ],
    fix: "Ask for the unit. A band is measured in electronvolts, and a place in nanometers.",
    always: "Ask for the unit: electronvolts are no place.",
  },
  {
    id: "one-part-only", habit: "part", name: "Missed a part, or took one twice",
    thinking: "One piece stands out, and with it you did the sum. Another one was easy to overlook: the second neighbor, another direction in the crystal, or the part that the ordinary atoms bring along. Or a piece went in twice, because it was already hidden in another number.",
    why: [
      "Count hands. In a row every atom has one neighbor on the left and one on the right, and both of them feed it. With only one of them it would be a pair of atoms, and a pair has the two levels E₀ − A and E₀ + A.",
      "A quick test finds such a gap. Set the piece that you used to zero, and ask whether anything is left. For a wave that meets an odd atom, the links are left. For a crystal in three directions, two more directions are.",
    ],
    fix: "Sketch the atom with all its neighbors, and draw a line for each link. Then point at every line once.",
    always: "Draw the atom with all its neighbors, and count every link once.",
  },
  {
    id: "wrong-zero", habit: "names", name: "Measured against the wrong thing",
    thinking: "Nearly every number here is counted from something: from the middle of the band, from its bottom, or against a whole. What you found is right as a size, but it was measured against another thing than the one that the question means.",
    why: [
      "A diver who is 5 m below the boat is only 2 m below a rope that hangs 3 m deep. Both numbers are true. In the same way an electron can be 2.5 eV below E₀ and only 0.5 eV below the band.",
      "Shares do it too. If one wave in five comes back, that is one to four against those that go on. One fifth and one quarter tell the same story, but only one of them fits into your formula.",
    ],
    fix: "Draw three lines, for the top, for E₀ and for the bottom, and mark the energy. For a share, say what the whole is. Then measure from where the question does.",
    always: "Say from where you count, and against what you compare.",
  },
  {
    id: "whole-turns", habit: "picture", name: "Counted turns that nobody can see",
    thinking: "A hand that turns by 270° has turned farther than one that turns by 90°, so the two waves must be different. For a hand that you can watch all the time this is so.",
    why: [
      "Close your eyes while a friend turns the hand of a clock from 12. You open them, and it stands at 9. Did it go three quarters forward or one quarter back? You cannot know, and nothing you do later will tell you.",
      "Between two atoms there is nothing that could watch. All that exists is the hand at one atom and the hand at the next. If two waves agree there, at every atom, they are one wave.",
    ],
    fix: "Take away full turns of 360°, until the angle lies between −180° and +180°. A negative angle means backward.",
    always: "Take away whole turns until less than half a turn is left.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Turned the direction around",
    thinking: "You had the right pieces, and one sign went the other way. Signs are easily lost here: a cosine that is negative beyond a quarter turn, a wave that runs backward, or a square that has to be taken away and not added.",
    why: [
      "At kb = 0 all hands agree and the energy is the lowest, E₀ − 2A. Go on to half a turn, and it must climb to the highest, E₀ + 2A. If your number goes down on this way, a minus has slipped.",
      "The same holds for the speed. To the right of the middle the curve rises and the lump runs to the right. To the left of it the curve falls, and it runs to the left.",
    ],
    fix: "Before you calculate, say in words: above or below E₀, to the right or to the left? Compare at the end.",
    always: "Say above or below, right or left, before you calculate.",
  },
  {
    id: "height-for-slope", habit: "change", name: "Took the height for the slope",
    thinking: "More energy means more speed. For a ball or a car this is always true. So the electron with the highest energy in the band should also be the fastest.",
    why: [
      "Think of a road over a hill. At the top you are as high as you can get, and there the road is level. Halfway up it is steepest. How high and how steep are two different things.",
      "The speed of a lump is the slope of the energy curve. At the bottom and at the top of the band the curve is flat, and the lump stands still. It is fastest halfway up.",
    ],
    fix: "For the energy read the height of the curve, with the cosine. For the speed read how steep it is, with the sine.",
    always: "Energy is the height of the curve, speed is its slope.",
  },
  {
    id: "always-forward", habit: "everyday", name: "Pushed means faster that way",
    thinking: "Whatever you push goes faster in the direction of the push. You have seen it ten thousand times, with every cart and every door. So an electron should do the same, all the time.",
    why: [
      "The push changes k, and k does grow steadily. But the speed is not k. It is the slope of the band, and past the middle this slope gets smaller. So more k means less speed there.",
      "The crystal is the third player. Near the top of the band each atom sends back a part of the wave, and all these parts keep step. The closer your push brings the wave to that, the more the crystal pushes back.",
    ],
    fix: "Two steps, always. First: the push makes k larger. Then look at the curve of the speed, and see what a larger k does there.",
    always: "The push changes k. What k does to the speed, the band decides.",
  },
  {
    id: "still-means-stays", habit: "change", name: "Took standing still for staying still",
    thinking: "Its speed is zero, so nothing happens there. In a picture of one moment that looks like rest, and rest seems to go on by itself.",
    why: [
      "Throw a ball straight up. At the highest point its speed is zero, for an instant. It does not hang there, because gravity goes on pulling.",
      "The electron at the top of the band is like that. Its speed is zero, but the force goes on changing k. A moment later it is another wave, and that one moves.",
    ],
    fix: "Ask two questions: how fast is it now, and does something change it? The second one decides what comes next.",
    always: "Zero speed is not zero change. Ask whether something still pushes.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers and put the wrong one on top, or multiplied where you should divide. With things as strange as a link or an effective mass, nothing warns you.",
    why: [
      "Say it in words. A large link means that the electron gets over easily. What gets going easily is light. So the link belongs below the line in the mass.",
      "Or try an extreme. If the link is zero, the electron can never leave its atom, however hard you push. That is an endless mass, and only a link below the line gives it.",
    ],
    fix: "Make one number huge, or zero, and ask in words what has to happen. Then see whether your fraction does it.",
    always: "Make one number huge and see if the answer goes the right way.",
  },
  {
    id: "not-squared", habit: "scaling", name: "Missed how it grows",
    thinking: "Twice the distance, twice the effect: it is the first guess for everything. Here some of the numbers come in with their square, and others through a sine or a cosine. One small ² is quickly lost, or lands where none belongs.",
    why: [
      "Try F = 1 and A = 1 in the chance to be thrown back, without the squares: 1/(1 + 2) is a third. But a chance is a length squared, and 1² over 1² + 2² is a fifth. Only with the squares do both chances come from one triangle.",
      "In the mass it is the distance. The energy near the bottom goes with (kb)², so the b comes twice.",
      "And the speed goes with a sine. From 30° to 90° the angle gets three times as large, but the sine only grows from 0.5 to 1.",
    ],
    fix: "Write the formula down with its squares, sines and cosines before you put in a number. Then work each of them out on its own.",
    always: "Mark every ² and every sine in the formula before the numbers go in.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Gave a number from the way",
    thinking: "What you found is true, and you need it on the way. After some work it feels like the end. But the question asks for what comes after it, or for the other part.",
    why: [
      "Say in words what you have. The angle kb is no speed yet. The link A is no width yet, for the band is four links wide. The share that is thrown back is not the share that goes on.",
      "Units show it too. An angle has no kilometers in it, and a product of link and distance squared is no mass.",
    ],
    fix: "Name your number with its unit. Then read the last sentence of the question again.",
    always: "Say what your number is, then read the question once more.",
  },
  {
    id: "charge-travels", habit: "picture", name: "Thought that matter must have moved",
    thinking: "Something has arrived at the other end, so some thing must have gone there: a charge, or a whole atom. In a pipe or on a road that is how it is.",
    why: [
      "Stand in a long line of people and pass a rumor on. A minute later it is at the other end, and nobody has left the place. A wave that runs through a stadium does the same.",
      "So look at one atom in the middle while the thing goes by. If it stays at its place and keeps all its own electrons, neither matter nor charge has come through. Only something about its state has.",
    ],
    fix: "Look at one atom in the middle and write down what it has before, during and after. What it handed on is what traveled.",
    always: "Look at one atom while it goes by: what does it hand on?",
  },
  {
    id: "blames-electron", habit: "cause", name: "Looked for the cause in the electron",
    thinking: "The current gets weaker, so something must be wrong with the electrons: fewer of them, heavier ones, or tired ones. They carry the current, so it seems natural to begin with them.",
    why: [
      "Count them. In copper one electron for each atom is free, hot or cold. And the effective mass comes from the link and the distance between the atoms, which hardly change when the wire gets warm.",
      "Now see what does change. In a hot wire the atoms shake, and the even row is even no longer. Cool the same wire far down, and with the same electrons it conducts a hundred times better.",
    ],
    fix: "Ask first what has happened to the pattern of the atoms. The electrons are the same as before.",
    always: "Ask what broke the pattern before you blame the electrons.",
  },
  {
    id: "adds-plainly", habit: "adding", name: "Added where a triangle belongs",
    thinking: "The odd atom pulls the energy down and the links pull it down as well, so you let each give its full share. Two pulls that add up like two prices seem natural.",
    why: [
      "The electron cannot win both in full. To gain from the odd atom it has to sit there. To gain from the links it has to be spread out. It must find a middle way, and so it gets less than the sum.",
      "In the formula the two are the short sides of a right triangle. With 2A = 4 and F = 3 the long side is 5, and not 7.",
    ],
    fix: "Square 2A, square F, add, and take the root. Only then count from where the question wants.",
    always: "2A and F are short sides: square, add, take the root.",
  },
  {
    id: "two-stories", habit: "limits", name: "Kept apart what one law holds",
    thinking: "Two things look quite different: something that flies past and something that is caught, or an electron and mere excitement. So it seems that each must have its own rules, and that the one tells nothing about the other.",
    why: [
      "Look at what was put into the equation: a row of equal places, a link, and one odd place. Nothing in it says whether the energy lies inside the band or below it. The same line gives a running wave for the one and a fading wave for the other.",
      "So the odd atom needs only one number, F. Measure it by scattering, and you know how deep the trap is. You need not look into the trap.",
    ],
    fix: "Ask what stands in the equation of both. If it is the same, what you learn from the one holds for the other.",
    always: "Same equation, same numbers: what one tells, the other knows.",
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
  spot: "The link A is given, or the width of a band, its top or its bottom, or an energy inside it. Or the question is what a band is.",
  teach: [
    "Hang up one pendulum, and it has one rhythm. Join two equal ones with a rubber band, and there are two rhythms: slower when they swing together, quicker when they swing against each other. Join a hundred in a row, and there are a hundred rhythms, all between a slowest and a quickest. An electron in a row of atoms does the same with its energy.",
    "The slowest is the wave in which all neighbors agree. Each atom is fed by its left and by its right neighbor, and each brings A of advantage. So this energy is E₀ − 2A. The highest is the wave in which every atom is opposite to both neighbors: E₀ + 2A. From one end to the other it is 4A.",
    "For a wave in between, the hand turns by an angle kb from atom to atom. How much the neighbors agree is the cosine of this angle. So E = E₀ − 2A cos kb. With 60° the neighbors agree by half, and the energy is E₀ − A.",
    "What decides the width is only how easily the electron gets over. Atoms closer together, a larger link, a wider band.",
  ],
  see: {
    demo: { plot: "band" },
    guess: "Set the ease of hopping to 0.6 and read off the width of the band. Then halve it, to 0.3. Will the band get half as wide, or a quarter? And will the lowest point move up or down?",
    saw: "At 0.6 the band is 2.4 wide, at 0.3 it is 1.2. The width goes evenly with the link, always four times. The lowest point moves up from −1.2 to −0.6, for the electron wins less when it hops less easily.",
  },
  plan: [
    "Draw three lines: E₀ in the middle, the bottom at E₀ − 2A, the top at E₀ + 2A.",
    "For a wave, find how far the hand turns from one atom to the next, and take the cosine.",
    "E = E₀ − 2A cos kb. Mark it between your lines.",
    "In two or three directions every direction adds its own −2A cos.",
    "Look from which line the question counts.",
  ],
  say: {
    ask: "A single atom has sharp levels. Why does a crystal have whole bands?",
    points: ["An electron can leak from one atom to the next", "Each way in which neighboring amplitudes go along with each other gives another energy", "Many atoms give as many energies as there are atoms, close together", "They all lie between the case where neighbors agree and the case where they are opposite"],
    model: "In a crystal the electron does not stay with one atom. It leaks to the neighbors, so its state is a wave over all of them. If neighboring amplitudes agree, the energy is lower than for one atom, and if they are opposite, it is higher. There are as many different waves as atoms, with energies all the way from the one end to the other. For billions of atoms these lie so close that they look like one unbroken band.",
  },
  step: "Three easy waves",
  before: { lesson: "hamiltonian", what: "two equal homes with a link A, and the two levels E₀ − A and E₀ + A" },
  make: (r, level): Made | null => {
    const [what, unit, links] = r.pick(ROWS), A = r.pick(links);
    if (level === 1) {
      const kind = r.pick(["width", "link", "bottom", "top"] as const), W = 4 * A, back = kind === "link", value = { width: W, link: A, bottom: 2 * A, top: 2 * A }[kind];
      return {
        question: `An electron can move along ${what}. ${back ? `Its band is ${num(W)} ${unit} wide. How large is the link A from one to the next?` : `The link A from one to the next is ${amount(A, unit)}. ${{ width: "How wide is the band?", bottom: "How far below E₀ is the lowest energy that the electron can have?", top: "How far above E₀ is the highest energy in the band?" }[kind]}`}`,
        right: { value, why: back ? `The band is four links wide, so A = ${num(W)} / 4 = ${num(A)}.` : kind === "width" ? `From E₀ − 2A to E₀ + 2A it is 4A = 4 × ${num(A)} = ${num(W)}.` : `Two neighbors, and each of them brings A: 2 × ${num(A)} = ${num(2 * A)}.` },
        wrong: back
          ? [
              { value: W / 2, why: "Half the width is 2A. It is shared by two neighbors, so A is half of that.", mistake: "one-part-only", work: [`${num(W)} / 2 = ${num(W / 2)}`] },
              { value: W, why: "That is the whole width, from the bottom to the top. A is a quarter of it.", mistake: "stopped-early" },
              { value: 4 * W, why: "You multiplied by 4. The band is wider than the link, so the link must be smaller.", mistake: "upside-down", work: [`4 × ${num(W)} = ${num(4 * W)}`] },
            ]
          : kind === "width"
            ? [
                { value: 2 * A, why: "That is only from the middle to one edge, or the splitting of a pair of atoms. In a row there are 2A on each side of E₀.", mistake: "wrong-zero", work: [`2 × ${num(A)} = ${num(2 * A)}`] },
                { value: A, why: "A is the link to one neighbor. The band reaches 2A to each side.", mistake: "one-part-only" },
                { value: 8 * A, why: "Two neighbors are in the 2A already. From −2A to +2A it is 4A.", mistake: "one-part-only", work: [`8 × ${num(A)} = ${num(8 * A)}`] },
              ]
            : [
                { value: A, why: "That is what one neighbor brings. In a row each atom has two of them.", mistake: "one-part-only" },
                { value: 4 * A, why: `That is from the bottom to the top. E₀ is in the middle.`, mistake: "wrong-zero", work: [`4 × ${num(A)} = ${num(4 * A)}`] },
              ],
        typed: { unit, hint: "Each atom is fed by two neighbors. If both agree with it, the energy is 2A below E₀, and if both are opposite, 2A above." },
        solution: ["At the bottom of the band all hands agree. Two neighbors feed each atom, so the energy is E₀ − 2A. At the top they are opposite: E₀ + 2A.", back ? `So the width is 4A, and A = ${num(W)} / 4 = ${num(A)} ${unit}.` : kind === "width" ? `From one end to the other it is 4A = 4 × ${num(A)} = ${num(W)} ${unit}.` : `So the ${kind === "bottom" ? "lowest" : "highest"} energy is 2 × ${num(A)} = ${num(2 * A)} ${unit} ${kind === "bottom" ? "below" : "above"} E₀.`],
        sense: unit === "eV" && A >= 0.4 ? "Bands of outer electrons are a few electronvolts wide." : "The link is small here, so the band is narrow. With no link at all it would be a sharp level.",
        proof: () => { let [low, high] = [0, 0]; for (let d = -180; d <= 180; d++) { const e = byHand(1, d); low = Math.min(low, e); high = Math.max(high, e); } const wide = high - low; return { width: wide * A, link: W / wide, bottom: -low * A, top: high * A }[kind]; },
      };
    }
    if (level === 2) {
      if (r.chance(0.35)) {
        const [a, b, c] = [A, round(A * r.pick([0.25, 0.4, 0.5, 0.75, 1]), 3), round(A * r.pick([0.05, 0.1, 0.2, 0.5]), 3)], flat = r.chance(0.4), sum = a + b + (flat ? 0 : c), value = 4 * sum;
        return {
          question: `A crystal has a box pattern${flat ? " in a single flat layer" : ""}. The links to the next atoms are ${num(a)} ${unit} in the first direction${flat ? ` and ${num(b)} in the second` : `, ${num(b)} in the second and ${num(c)} in the third`}. How wide is the band?`,
          right: { value, why: `Each direction adds a part that goes from −2A to +2A, so 4A of its own: 4 × (${num(a)} + ${num(b)}${flat ? "" : ` + ${num(c)}`}) = ${num(value)}.` },
          wrong: [
            { value: 4 * a, why: "That is a row in the first direction only. The other neighbors feed the atom too.", mistake: "one-part-only", work: [`4 × ${num(a)} = ${num(4 * a)}`] },
            { value: 2 * sum, why: "That is from E₀ to one edge of the band. The other edge is just as far away on the other side.", mistake: "wrong-zero", work: [`2 × ${num(sum)} = ${num(2 * sum)}`] },
            ...(flat ? [] : [{ value: 4 * (a + b), why: "You left out the third direction. The neighbors there are farther away or harder to reach, but they feed the atom too.", mistake: "one-part-only", work: [`4 × ${num(a + b)} = ${num(4 * (a + b))}`] }]),
            { value: 8 * sum, why: "The two neighbors of each direction are in the 2A already. From −2A to +2A it is 4A.", mistake: "one-part-only", work: [`8 × ${num(sum)} = ${num(8 * sum)}`] },
          ],
          typed: { unit, hint: `Each atom has ${flat ? "four" : "six"} neighbors now, two in each direction. What does each pair add at the bottom, and what at the top?` },
          solution: [`The energy is E₀ with a part −2A cos for each direction, each with its own link.`, "At the bottom all the cosines are 1, and at the top all are −1.", `So the width is 4 × ${num(a)} + 4 × ${num(b)}${flat ? "" : ` + 4 × ${num(c)}`} = ${num(value)} ${unit}.`],
          sense: "More neighbors, more ways to win by agreeing, so a wider band than for a single row.",
          proof: () => { let [low, high] = [9e9, -9e9]; for (let i = -180; i <= 180; i += 15) for (let j = -180; j <= 180; j += 15) for (let k = -180; k <= 180; k += 60) { const e = byHand(a, i) + byHand(b, j) + (flat ? 0 : byHand(c, k)); low = Math.min(low, e); high = Math.max(high, e); } return high - low; },
        };
      }
      const degrees = r.pick([20, 30, 40, 45, 50, 60, 70, 110, 120, 130, 135, 140, 150, 160]), cos = Math.cos(degrees * RAD), E = -2 * A * cos, bottom = r.chance(0.5), value = bottom ? E + 2 * A : E, low = num(E, bottom && value < 0.6 * A ? 4 : 3), text = (n: number) => amount(n, unit), opt = opts(text);
      return {
        question: `An electron moves along ${what}, with a link A of ${num(A)} ${unit}. It is a wave whose hand turns by ${degrees}° from one atom to the next. ${bottom ? "How far above the bottom of the band is its energy?" : "Where is its energy, counted from E₀, with a minus if it lies below?"} (cos ${degrees}° = ${num(cos)}.)`,
        right: { text: text(value), value, why: `E − E₀ = −2 × ${num(A)} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${low}.${bottom ? ` The bottom is at −${num(2 * A)}, so that is ${num(value)} above it.` : ""}` },
        wrong: [
          opt(bottom ? 2 * A - E : -E, `The minus in front of the cosine is lost. ${cos > 0 ? "The neighbors still agree more than not, so the energy is below E₀" : "The neighbors are more opposite than not, so the energy is above E₀"}.`, "lost-direction", [`2 × ${num(A)} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(-E)}`, ...(bottom ? [`${num(-E, 4)} + ${num(2 * A)} = ${num(2 * A - E)}`] : [])]),
          opt(bottom ? E : E + 2 * A, bottom ? "That is counted from E₀. The bottom of the band is 2A lower." : "That is counted from the bottom of the band. E₀ is 2A higher.", "wrong-zero"),
          opt(bottom ? E / 2 + 2 * A : E / 2, "You let only one neighbor feed the atom. There are two, one on each side.", "one-part-only", [`−${num(A)} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${num(E / 2)}`, ...(bottom ? [`${num(E / 2)} + ${num(2 * A)} = ${num(E / 2 + 2 * A)}`] : [])]),
        ],
        solution: [`From one atom to the next the hand turns by ${degrees}°. So kb = ${degrees}°, and the cosine is ${num(cos)}.`, `E = E₀ − 2A cos kb, so E − E₀ = −2 × ${num(A)} × ${cos < 0 ? `(${num(cos)})` : num(cos)} = ${low} ${unit}.`, bottom ? `The bottom of the band is at −2A = −${num(2 * A)}. From there it is ${low} + ${num(2 * A)} = ${num(value)} ${unit}.` : `That is ${side(E)} E₀.`],
        sense: `The energy has to lie between ${bottom ? `0 and ${num(4 * A)}` : `−${num(2 * A)} and +${num(2 * A)}`}, and it does. At 90° it would be ${bottom ? `${num(2 * A)}, halfway up` : "just E₀"}.`,
        proof: () => byHand(A, degrees) + (bottom ? 2 * A : 0),
      };
    }
    if (r.chance(0.5)) {
      const apart = r.pick([5, 6, 8, 9, 10]), low = r.pick([0.2, 0.3, 0.4, 0.5, 0.75]), high = r.pick([0.6, 0.8, 0.9, 1, 1.2, 1.5]), gap = apart - 2 * low - 2 * high, squeeze = r.chance(0.4), times = apart / (2 * (low + high));
      if (gap < 0.6) return null;
      if (squeeze) return {
        question: `Far apart, the atoms of a substance have two levels, ${apart} eV from each other. In the crystal the links are ${num(low)} eV for the lower one and ${num(high)} eV for the upper one, in a row. Now it is squeezed, and both links grow by the same factor. At which factor do the two bands touch?`,
        right: { value: times, why: `Between the middles there are ${apart} eV. The bands touch when 2A of the one and 2A of the other fill them, and now they make ${num(2 * (low + high))}.` },
        wrong: [
          { value: apart / (4 * (low + high)), why: "You used the full widths. Only the upper half of the lower band and the lower half of the upper band lie between the two levels.", mistake: "wrong-zero", work: [`${apart} / (4 × ${num(low + high)}) = ${num(apart / (4 * (low + high)))}`] },
          { value: apart / (low + high), why: "Each atom has two neighbors, so each band reaches 2A from its middle and not A.", mistake: "one-part-only", work: [`${apart} / ${num(low + high)} = ${num(apart / (low + high))}`] },
          { value: apart / (2 * high), why: "You let only the upper band open. The lower one comes to meet it.", mistake: "one-part-only", work: [`${apart} / ${num(2 * high)} = ${num(apart / (2 * high))}`] },
        ],
        typed: { unit: "times", hint: "How far does each band reach from its own middle toward the other one? The two reaches together must fill the distance." },
        solution: [`The top of the lower band is 2 × ${num(low)} = ${num(2 * low)} eV above its middle. The bottom of the upper band is 2 × ${num(high)} = ${num(2 * high)} eV below its middle.`, `Together they reach ${num(2 * (low + high))} eV into the ${apart} eV between the middles.`, `If the links grow by a factor, this grows by the same factor. It must become ${apart}: ${apart} / ${num(2 * (low + high))} = ${num(times)}.`],
        sense: "Links grow very quickly when atoms come closer. So under great pressure this really happens, and an insulator becomes a metal.",
        proof: () => solve((f) => { let [top, floor] = [-9e9, 9e9]; for (let d = 0; d <= 180; d += 5) { top = Math.max(top, byHand(low * f, d)); floor = Math.min(floor, apart + byHand(high * f, d)); } return top - floor; }, 0, 60),
      };
      return {
        question: `The atoms of a substance have two levels, ${apart} eV from each other. In the crystal each level spreads into a band around its own middle. In a row the links are ${num(low)} eV for the lower level and ${num(high)} eV for the upper one. How large is the gap that is left between the two bands?`,
        right: { value: gap, why: `The lower band reaches ${num(2 * low)} up, and the upper one ${num(2 * high)} down. So ${apart} − ${num(2 * low)} − ${num(2 * high)} = ${num(gap)} eV are left.` },
        wrong: [
          { value: apart - 4 * low - 4 * high, why: "You took away the full widths. Only one half of each band lies between the two levels.", mistake: "wrong-zero", work: [`${apart} − ${num(4 * low)} − ${num(4 * high)} = ${num(apart - 4 * low - 4 * high)}`] },
          { value: apart - low - high, why: "Each atom has two neighbors, so each band reaches 2A from its middle and not A.", mistake: "one-part-only", work: [`${apart} − ${num(low)} − ${num(high)} = ${num(apart - low - high)}`] },
          { value: apart, why: "That is the distance of the two levels in single atoms. In the crystal both spread out toward each other.", mistake: "stopped-early" },
          { value: apart - 2 * high, why: "The lower level spreads as well.", mistake: "one-part-only", work: [`${apart} − ${num(2 * high)} = ${num(apart - 2 * high)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: "eV", hint: "Draw both middles. Where is the top of the lower band, and where the bottom of the upper one?" },
        solution: [`Put the middle of the lower band at 0. Its top is at 2 × ${num(low)} = ${num(2 * low)} eV.`, `The middle of the upper band is at ${apart} eV. Its bottom is 2 × ${num(high)} = ${num(2 * high)} lower, at ${num(apart - 2 * high)} eV.`, `Between the two lie ${num(apart - 2 * high)} − ${num(2 * low)} = ${num(gap)} eV, where no wave can travel.`],
        sense: gap >= 3.2 ? "Visible light has at most about 3.1 eV in a photon. So it cannot lift an electron over this gap, and the crystal could be as clear as glass." : "Visible light has about 1.7 to 3.1 eV in a photon. So at least a part of it can lift electrons over this gap.",
        proof: () => { let [top, floor] = [-9e9, 9e9]; for (let d = -180; d <= 180; d++) { top = Math.max(top, byHand(low, d)); floor = Math.min(floor, apart + byHand(high, d)); } return floor - top; },
      };
    }
    const share = r.pick([-0.9, -0.75, -0.6, -0.5, -0.3, 0.25, 0.4, 0.5, 0.7, 0.8]), E = round(2 * A * share, 3), cos = -E / (2 * A), degrees = Math.acos(cos) / RAD, value = 360 / degrees;
    return {
      question: `An electron in ${what} has an energy ${amount(Math.abs(E), unit)} ${side(E)} E₀. The link A is ${num(A)} ${unit}. How long is its wave, counted in atoms? (After one wavelength the hand has made one full turn.)`,
      right: { value, why: `cos kb = ${num(cos)}, so the hand turns by ${num(degrees)}° from atom to atom. A full turn takes 360 / ${num(degrees)} = ${num(value)} atoms.` },
      wrong: [
        { value: 360 / (180 - degrees), why: `The sign went the other way. ${E < 0 ? "Below E₀ the neighbors agree more than not, so the cosine is above zero" : "Above E₀ the neighbors are more opposite than not, so the cosine is below zero"}.`, mistake: "lost-direction", work: [`cos kb = ${num(-cos)}, so kb = ${num(180 - degrees)}°`, `360 / ${num(180 - degrees)} = ${num(360 / (180 - degrees))}`] },
        { value: degrees, why: "That is the angle in degrees from one atom to the next. How many such steps make a full turn?", mistake: "stopped-early", work: [`kb = ${num(degrees)}°`] },
        ...(Math.abs(E) < A ? [{ value: 360 / (Math.acos((-E) / A) / RAD), why: "You let only one neighbor feed the atom, so you divided by A. There are two of them, and it is 2A.", mistake: "one-part-only", work: [`cos kb = ${num(-E / A)}, so kb = ${num(Math.acos(-E / A) / RAD)}°`, `360 / ${num(Math.acos(-E / A) / RAD)} = ${num(360 / (Math.acos(-E / A) / RAD))}`] }] : []),
        { value: 180 / degrees, why: "That is half a wave. After 180° the hand points the opposite way, and only after 360° it is back.", mistake: "one-part-only", work: [`180 / ${num(degrees)} = ${num(180 / degrees)}`] },
      ],
      typed: { unit: "atoms", hint: "First the cosine from E − E₀ = −2A cos kb. Then the angle. How many such angles fit into 360°?" },
      solution: [`From E − E₀ = −2A cos kb: ${num(E)} = −${num(2 * A)} × cos kb, so cos kb = ${num(cos)}.`, `The angle with this cosine is ${num(degrees)}°. That is how far the hand turns from one atom to the next.`, `A full turn needs 360 / ${num(degrees)} = ${num(value)} steps.`],
      sense: E < 0 ? "Low in the band the waves are long. The very lowest is endlessly long, for there all hands agree." : "High in the band the waves are short. The shortest that means anything is two atoms long.",
      proof: () => 360 / solve((d) => byHand(A, d) - E, 0.5, 179.5),
    };
  },
};

const waves: Idea = {
  id: "waves", name: "Hands along a row",
  spot: "A hand turns by some angle from atom to atom, and the question is which waves are the same, how many there are, or which ones fit on a ring.",
  teach: [
    "Lay a row of small paper clocks on the table, each with one hand. That is a state of the electron: one arrow for each atom, and nothing in between. For a wave, each hand is turned by the same angle against the last one. Say 30° each. After twelve clocks the hand is back where it was, so this wave is twelve atoms long.",
    "Now give each hand 330° more than the last. Lay them out, and you will find a row that turns the other way by 30° each time. It is the same picture, clock for clock. 330° forward and 30° back cannot be told apart, for between two clocks there is nothing to see.",
    "So all the angles that mean something lie between −180° and +180°. At 180° each hand is opposite to the next, and no wave can be shorter than these two atoms.",
    "Close the row into a ring, and the last clock must fit the first. So all the steps together must make whole turns: none, one, two, and so on. With N clocks there are N such ways, and then they repeat.",
  ],
  see: {
    demo: { plot: "ringlevels" },
    guess: "The corners of this figure are the levels of a ring, counted in A from E₀. (Leave the numbers beside it aside for now.) How many corners will a ring of 6 atoms have, and how many different heights? And a ring of 4? Guess, then set the number of atoms.",
    saw: "Six atoms give six corners at four heights: −2, −1 twice, +1 twice, and +2. Four atoms give −2, twice 0, and +2. As many waves as atoms. The pairs are the waves that run one way and the other way around.",
  },
  plan: [
    "Write the angle by which the hand turns from one atom to the next.",
    "Take away full turns until it lies between −180° and +180°. Minus means backward, so the wave runs to the left.",
    "The length of the wave is 360° divided by the size of this angle, in atoms.",
    "On a ring of N atoms the angle must be a whole number of turns divided by N.",
    "For the energy take the cosine of the angle: E₀ − 2A cos.",
  ],
  say: {
    ask: "Why can a wave in a crystal not be shorter than two atoms, though light or sound can have any wavelength?",
    points: ["The wave exists only at the atoms, there is nothing between them", "What counts is how the hand turns from one atom to the next", "The largest turn is half a turn, for then each hand is opposite to the next", "Turning more than that is the same as turning less the other way"],
    model: "In a crystal the electron has an amplitude at each atom, and between the atoms there is none. So all that a wave can do is turn its hand by some angle from one atom to the next. The most that this can be is half a turn, and then every second hand points the same way: a wave two atoms long. If I turn further, it is the same as turning less in the other direction. So a shorter wave would only be a longer one in disguise.",
  },
  step: "Why k ends at π",
  before: { lesson: "algebra", what: "turning an arrow by multiplying it with e to the power i times an angle" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const big = r.pick([190, 200, 210, 225, 230, 240, 250, 260, 270, 280, 290, 300, 310, 315, 320, 330, 340, 380, 390, 400, 405, 420, 440, 450, 480, 500, 510, 530, 560, 600, 630, 660]), sign = r.sign(), fold = ((big + 180) % 360) - 180, right = sign * fold;
      const say = (d: number) => (d === 180 || d === -180 ? "Half a turn" : `${Math.abs(d)}° ${d > 0 ? "forward" : "backward"}`), text = say(right), how = r.pick(["the hand of a wave turns by", "each hand is turned against the last one by", "an electron's amplitude turns by"]);
      const wrong: [string, string, string][] = [
        [say(-right), fold < 0 ? `The size is right. But ${big}° ${sign > 0 ? "forward" : "backward"} falls short of ${big > 360 ? "two full turns" : "a full turn"}, so the hand ends on the other side.` : "The size is right. Taking away a full turn does not turn the direction around.", "lost-direction"],
        [say(sign * (big - 180)), "You took away half a turn. Then every second hand would point the opposite way. Only whole turns of 360° change nothing.", "whole-turns"],
        ["No other one, for each angle gives a wave of its own", "Between two atoms nobody can see what the hand does. If the hands at the atoms agree, it is one and the same wave.", "whole-turns"],
        [say(-sign * big), "The same angle the other way ends at another place, unless it is half a turn or a full one.", "whole-turns"],
      ];
      return {
        question: `Along a row of atoms ${how} ${big}° ${sign > 0 ? "forward" : "backward"} from each atom to the next. Which wave is that the same as?`,
        right: { text, value: text, why: `${big}° and ${big > 540 ? "two full turns" : "one full turn"} differ by ${Math.abs(big - (big > 540 ? 720 : 360))}°. So at every atom the hand points as if it had turned ${text}.` },
        wrong: wrong.map(([t, why, mistake]) => ({ text: t, value: t, why, mistake })),
        solution: [`A full turn is 360°, and it changes nothing that can be seen at the atoms.`, `Take ${big > 540 ? "two full turns" : "one full turn"} away: ${big} − ${big > 540 ? 720 : 360} = ${num(big - (big > 540 ? 720 : 360))}°${sign < 0 ? ", counted backward" : ""}.`, `${fold < 0 ? "The minus turns the direction around" : "What is left goes the same way"}. So the hand turns ${text} from atom to atom.`],
        sense: "The answer has to lie between half a turn forward and half a turn backward. Every other angle is one of these in disguise.",
        proof: () => { for (let d = -179; d <= 180; d++) if (Array.from({ length: 9 }, (_, n) => n).every((n) => Math.hypot(Math.cos(n * d * RAD) - Math.cos(n * sign * big * RAD), Math.sin(n * d * RAD) - Math.sin(n * sign * big * RAD)) < 1e-6)) return say(d); return "none"; },
      };
    }
    if (level === 2) {
      const N = r.pick([5, 6, 8, 9, 10, 12, 15, 16, 18, 20]), s = r.int(1, Math.floor(N / 2)), kind = r.pick(["energy", "energy", "count", "angle"] as const), degrees = (360 * s) / N, cos = round(Math.cos(degrees * RAD), 12) * (4 * s === N ? 0 : 1), turns = s === 1 ? "one full turn" : `${s} full turns`;
      if (kind === "count") {
        const M = r.pick([7, 11, 14, 24, 30, 50, 100]) + r.int(0, 9);
        return {
          question: `${M} equal atoms stand in a ring, and one extra electron can hop from each to the next. How many different waves with a definite energy are there?`,
          right: { value: M, why: `The hand may make 0, 1, 2 and so on up to ${M - 1} full turns on its way around. ${M} turns are the same as none.` },
          wrong: [
            { value: Math.floor(M / 2) + 1, why: "That is how many different energies there are. A wave that runs one way and one that runs the other way share an energy, and yet they are two states.", mistake: "one-part-only" },
            { value: 2 * M, why: "You counted each wave twice. One turn more in every step gives nothing new.", mistake: "whole-turns", work: [`2 × ${M} = ${2 * M}`] },
            { value: M * M, why: "That is how many numbers stand in the table of all links. The number of states is the number of atoms.", mistake: "stopped-early", work: [`${M} × ${M} = ${num(M * M)}`] },
          ],
          typed: { unit: "waves", hint: "How many full turns can the hand make on the way around, before the picture repeats itself?" },
          solution: ["Go once around the ring. The hand must be back where it began, so it has made a whole number of turns.", `With 0, 1, 2 up to ${M - 1} turns the steps from atom to atom are all different.`, `With ${M} turns each step is a full turn, and that is the same as none. So there are ${M} waves.`],
          sense: "As many waves as places. Nothing is lost when you go from \"the electron is here\" to \"the electron is this wave\".",
          proof: () => { const seen = new Set<string>(); for (let k = 0; k < 3 * M; k++) seen.add([Math.cos((2 * Math.PI * k) / M), Math.sin((2 * Math.PI * k) / M)].map((x) => Math.round(x * 1e6) / 1e6 + 0).join()); return seen.size; },
        };
      }
      const angle = kind === "angle", value = angle ? degrees : -2 * cos, text = (n: number) => (angle ? `${num(n)}°` : inA(n)), opt = opts(text);
      return {
        question: `${N} equal atoms stand in a ring. One extra electron is a wave whose hand makes ${turns} on the way around the ring. ${angle ? "By which angle does the hand turn from one atom to the next?" : "Where is its energy, counted from E₀ in units of the link A, with a minus if it lies below?"}`,
        right: { text: text(value), value, why: `${s === 1 ? "One turn" : `${s} turns`} shared out over ${N} steps: ${num(360 * s)} / ${N} = ${num(degrees)}°.${angle ? "" : ` And −2 cos ${num(degrees)}° = ${num(value)}.`}` },
        wrong: angle
          ? [opt(360 / N, `That is the step for a single turn around the ring. This wave makes ${s}.`, "one-part-only", [`360 / ${N} = ${num(360 / N)}°`]), opt((360 * s) / (N - 1), `A ring of ${N} atoms has ${N} steps, for the last atom is a neighbor of the first.`, "one-part-only", [`${num(360 * s)} / ${N - 1} = ${num((360 * s) / (N - 1))}°`]), opt((180 * s) / N, "A full turn is 360°, not 180°.", "one-part-only", [`${num(180 * s)} / ${N} = ${num((180 * s) / N)}°`]), opt(s > 1 ? 360 / s : 180 / N, "You shared one full turn among the turns. It is the other way around: all the turns are shared among the atoms.", "upside-down", [`360 / ${s} = ${num(360 / s)}°`])]
          : [opt(2 * cos, "The sign is turned around. If neighbors agree, the energy is below E₀.", "lost-direction", [`2 cos ${num(degrees)}° = ${num(2 * cos)}`]), opt(-cos, "Each atom has two neighbors in the ring, and both feed it.", "one-part-only", [`−cos ${num(degrees)}° = ${num(-cos)}`]), opt(-2 * Math.cos((360 / N) * RAD), "That is the wave with a single turn.", "one-part-only", [`−2 cos ${num(360 / N)}° = ${num(-2 * Math.cos((360 / N) * RAD))}`]), opt(-2 * round(Math.sin(degrees * RAD), 12) * (2 * s === N ? 0 : 1), "The energy goes with the cosine. The sine tells how fast the lump runs.", "height-for-slope", [`−2 sin ${num(degrees)}° = ${num(-2 * Math.sin(degrees * RAD) * (2 * s === N ? 0 : 1))}`])],
        solution: [`On the way around there are ${N} steps, for the last atom is a neighbor of the first.`, `${s === 1 ? "One full turn is" : `${s} full turns are`} ${num(360 * s)}°, so each step gets ${num(360 * s)} / ${N} = ${num(degrees)}°.`, angle ? "That is the angle kb of this wave." : `The energy is −2A cos kb, and the cosine of ${num(degrees)}° is ${num(cos)}. So it is ${inA(value)}, counted from E₀.`],
        sense: angle ? `${N} steps of ${num(degrees)}° make ${num(360 * s)}°, and the hand is back.` : 2 * s === N ? "This is the top of the band. Every hand is opposite to its neighbors, and the other way around it is the very same wave." : `All levels lie between −2A and +2A. The wave with ${s} ${s === 1 ? "turn" : "turns"} the other way around has the same energy.`,
        proof: () => (angle ? solve((d) => d * N - 360 * s, 0, 400) : Math.round(byHand(1, degrees) * 1e9) / 1e9),
      };
    }
    if (r.chance(0.5)) {
      const degrees = r.pick([200, 210, 216, 225, 240, 252, 260, 270, 280, 288, 300, 306, 315, 320, 324, 330, 336, 340]), length = round(360 / degrees, 4), step = 360 / length, back = 360 - step, value = 360 / back, solid = r.pick(["a row of atoms", "a chain of carbon atoms", "a crystal, straight along one row of atoms"]);
      return {
        question: `Somebody writes down a wave for an electron in ${solid}. It is ${num(length, 4)} atoms long and runs to the right. No wave shorter than two atoms means anything new there. How long is the wave that it really is, in atoms?`,
        right: { value, why: `From atom to atom the hand turns by 360 / ${num(length, 4)} = ${num(step)}°. That is the same as ${num(back)}° backward, and 360 / ${num(back)} = ${num(value)} atoms.` },
        wrong: [
          { value: length, why: "At the atoms the hands of this short wave point just as in a longer one that runs the other way.", mistake: "whole-turns" },
          { value: 2, why: "Two atoms is the shortest wave of all, with half a turn from atom to atom. This one turns differently.", mistake: "one-part-only" },
          { value: back, why: "That is the angle from atom to atom, in degrees. How many such steps make a full turn?", mistake: "stopped-early", work: [`360 − ${num(step)} = ${num(back)}`] },
        ],
        typed: { unit: "atoms", hint: "How far does the hand turn from one atom to the next? Then take away a full turn." },
        solution: [`One wave is ${num(length, 4)} atoms long. So from one atom to the next the hand turns by 360 / ${num(length, 4)} = ${num(step)}°.`, `A full turn cannot be seen. So this is ${num(step)} − 360 = −${num(back)}°, a turn backward.`, `With ${num(back)}° for each atom a full turn takes 360 / ${num(back)} = ${num(value)} atoms.`, "The minus says that this wave runs to the left, although it was written down as running to the right."],
        sense: "It is the wheel in the film once more: turning forward by almost a full turn from picture to picture, it seems to turn slowly backward.",
        proof: () => { const far = Array.from({ length: 8 }, (_, n) => n + 1), miss = (w: number) => far.reduce((sum, n) => sum + (Math.cos((n * 2 * Math.PI) / length) - Math.cos((n * 2 * Math.PI) / w)) ** 2, 0); let best = 2; for (let w = 2; w < 20; w += 0.005) if (miss(w) < miss(best)) best = w; return best; },
      };
    }
    const N = r.pick([5, 6, 7, 8, 9, 10, 12, 14, 16, 20, 24, 30]), [who, unit, links] = r.pick([["A molecule is a ring of carbon atoms", "eV", [2.4, 2.5, 2.8]], ["Tiny traps on a chip are set in a ring", "thousandths of an eV", [2, 5, 8, 12]], ["A ring of dye molecules hands on an excitement", "eV", [0.05, 0.08, 0.1]]] as const), A = r.pick(links), cos = Math.cos((360 / N) * RAD), value = 2 * A * (1 - cos);
    return {
      question: `${who}, ${N} of them, all alike. The link from each to the next is ${num(A)} ${unit}. How far above the lowest level is the next one? (cos ${num(360 / N)}° = ${num(cos)}.)`,
      right: { value, why: `The lowest wave makes no turn around the ring, the next one makes one, so ${num(360 / N)}° a step. That costs 2A (1 − ${num(cos)}) = ${num(value)}.` },
      wrong: [
        { value: (4 * A) / N, why: "You shared the band out evenly among the waves. But the levels follow a cosine, so they are not equally far apart. And most of them come in pairs.", mistake: "not-squared", work: [`4 × ${num(A)} / ${N} = ${num((4 * A) / N)}`] },
        { value: 2 * A * cos, why: "That is how far the level is from E₀. The lowest one is at 2A below E₀.", mistake: "wrong-zero", work: [`2 × ${num(A)} × ${num(cos)} = ${num(2 * A * cos)}`] },
        { value: A * (1 - cos), why: "Each place in the ring has two neighbors that feed it.", mistake: "one-part-only", work: [`${num(A)} × (1 − ${num(cos)}) = ${num(A * (1 - cos))}`] },
      ],
      typed: { unit, hint: "Which waves are the lowest two? How many turns does the hand make around the ring in each of them?" },
      solution: ["The lowest wave has equal hands everywhere: no turn, energy E₀ − 2A.", `The next one makes one full turn around the ring. With ${N} steps that is 360 / ${N} = ${num(360 / N)}° each.`, `Its energy is E₀ − 2A × ${num(cos)}.`, `The difference is 2A × (1 − ${num(cos)}) = ${num(value)} ${unit}.`],
      sense: "There are two such waves, one for each way around. The larger the ring, the smaller this step. In a real crystal it is too small to see, and the band looks unbroken.",
      // Another way: let the ring act on a list that has no part in common with the lowest wave, until only the next one is left.
      proof: () => { let row = Array.from({ length: N }, (_, i) => Math.cos((2 * Math.PI * i) / N) + 0.2 * Math.sin(i * 1.7)), size = 1; for (let t = 0; t < 4000; t++) { const mean = row.reduce((s, c) => s + c, 0) / N; row = row.map((c) => c - mean); const next = row.map((c, i) => 3 * c + row[(i + 1) % N] + row[(i + N - 1) % N]); size = Math.sqrt(next.reduce((s, c) => s + c * c, 0) / row.reduce((s, c) => s + c * c, 0)); row = next.map((c) => c / size); } return A * (5 - size); },
    };
  },
};

/** How strongly the energy curves near the bottom, taken from three points of the true curve, turned into a mass. */
const massOf = (A: number, b: number) => { const small = 0.5; return FREE / ((byHand(A, small) + byHand(A, -small) - 2 * byHand(A, 0)) / ((small * RAD) / b) ** 2); };

const mass: Idea = {
  id: "mass", name: "The mass that a push feels",
  spot: "The link A and the distance b are given and the effective mass is asked, or the other way around, or an electron is light in one direction and heavy in another.",
  teach: [
    "Sit in a boat and push off from the shore. How quickly you get going depends on the boat, but also on the water that has to move along. The crystal is the water for the electron. What you find out by pushing is a mass for both together, and we call it m*. Only, this water can also help you along. Then m* is smaller than the mass of the electron alone.",
    "How is it read off? For any moving thing the energy grows with the square of k, and a light thing has the steeper bowl. So look how sharply the bottom of the band curves. The energy there is A (kb)² above the lowest point. A large link makes the bowl steep, and a large distance too, and the distance counts twice, for it stands inside the square.",
    "So m* = ħ²/(2A b²). Link and distance squared stand below the line: easy hopping over long steps means a light electron. The handy form is m*/m = 0.0762/(2A b²), with A in eV and b in nanometers.",
    "In a crystal with different links along and across there are two such numbers. It is one electron, and yet it is easy to push one way and hard to push the other.",
  ],
  see: {
    demo: { plot: "bandspeed" },
    guess: "The atoms are 0.3 nm apart. Set the wave number times spacing to 0.1, near the bottom, and the link to 1 eV. Read off the mass. Now make the link five times smaller, 0.2 eV. Will the electron seem lighter or heavier, and by how much?",
    saw: "At 1 eV it reacts as if it had 0.4 of its mass, at 0.2 eV as if it had 2.1 times its mass. A fifth of the link means five times the mass. Look also at the curve: the band has got much flatter.",
  },
  plan: [
    "Write down the link A in eV and the distance b in nanometers, for the direction that is asked.",
    "Square the distance.",
    "m*/m = 0.0762 / (2 A b²). To compare two directions, compare only A b².",
    "Check: a larger link or a larger distance must make it lighter.",
  ],
  say: {
    ask: "How can the same electron be light in one crystal and heavy in another?",
    points: ["The electron itself does not change", "A push works on the electron and the crystal together", "If it hops easily to the next atom, it gets going easily", "What we measure is how fast it speeds up for a given push, and that we call its mass there"],
    model: "Nothing happens to the electron itself. But in a crystal it can get ahead only by passing from atom to atom. If that is easy, a small push gets it going quickly, and we say that it has a small effective mass. If the atoms hardly let it pass, the same push does very little, and it behaves like something heavy. So the number tells about the crystal as much as about the electron.",
  },
  step: "Light or heavy?",
  before: { lesson: "newtons-laws", what: "that mass says how hard a thing is to speed up" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const A = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.8, 1, 1.5, 2]), b = r.pick([0.25, 0.3, 0.35, 0.4, 0.45, 0.5]), value = FREE / (2 * A * b * b), what = r.pick(["an electron in a row of equal atoms", "an electron in a chain of equal molecules", "an electron that runs along one row of a crystal, with atoms"]);
      if (value > 8 || value < 0.05) return null;
      return {
        question: `Take ${what} ${num(b)} nm apart. The link from one to the next is ${num(A)} eV. What is its effective mass near the bottom of the band, compared with a free electron? (ħ²/m = 0.0762 eV nm² for a free electron.)`,
        right: { value, why: `m*/m = 0.0762 / (2 × ${num(A)} × ${num(b)}²) = ${num(value)}.` },
        wrong: [
          { value: FREE / (2 * A * b), why: "The distance has to be squared. It stands inside the square of kb.", mistake: "not-squared", work: [`0.0762 / (2 × ${num(A)} × ${num(b)}) = ${num(FREE / (2 * A * b))}`] },
          { value: FREE / (A * b * b), why: "The 2 is missing. For a free particle the energy is ħ²k² over twice the mass.", mistake: "one-part-only", work: [`0.0762 / (${num(A)} × ${num(b * b)}) = ${num(FREE / (A * b * b))}`] },
          { value: (2 * A * b * b) / FREE, why: "The fraction is turned over. A larger link must make the electron lighter.", mistake: "upside-down", work: [`2 × ${num(A)} × ${num(b * b)} / 0.0762 = ${num((2 * A * b * b) / FREE)}`] },
          { value: 2 * A * b * b, why: "That is only what belongs below the line. Divide 0.0762 by it.", mistake: "stopped-early", work: [`2 × ${num(A)} × ${num(b * b)} = ${num(2 * A * b * b)}`] },
        ],
        typed: { unit: "× the free mass", hint: "m*/m = 0.0762 / (2 A b²). Square the distance first." },
        solution: ["Near the bottom of the band the energy is A b² k² above the lowest point. For a free particle it is ħ²k²/(2m*). Set the two equal: m* = ħ²/(2A b²).", `The distance squared is ${num(b)}² = ${num(b * b)} nm².`, `2 × ${num(A)} × ${num(b * b)} = ${num(2 * A * b * b)}, and 0.0762 / ${num(2 * A * b * b)} = ${num(value)}.`],
        sense: value < 1 ? "Less than 1: this crystal lets the electron through so easily that it seems lighter than in empty space." : "More than 1: it passes from atom to atom only with difficulty, so it seems heavy.",
        proof: () => massOf(A, b),
      };
    }
    if (level === 2) {
      if (r.chance(0.6)) {
        const [thing, one, two, near, steps] = r.pick([["A crystal is made of sheets", "within a sheet", "from sheet to sheet", [0.4, 0.5, 0.8, 1, 1.5, 2], [0.25, 0.3, 0.4]], ["A crystal is made of long chains", "along a chain", "from chain to chain", [0.8, 1, 1.5, 2, 2.5], [0.25, 0.3]], ["A crystal is made of flat molecules in stacks", "along a stack", "from stack to stack", [0.1, 0.15, 0.2, 0.25], [0.35, 0.4]]] as const);
        const [a1, b1] = [r.pick(near), r.pick(steps)], [a2, b2] = [r.pick(near[0] < 0.2 ? [0.002, 0.005, 0.01, 0.02] : [0.01, 0.02, 0.04, 0.05, 0.1]), r.pick([0.5, 0.6, 0.7, 0.8])], value = (a1 * b1 * b1) / (a2 * b2 * b2);
        if (value < 1.5 || value > 90) return null;
        return {
          question: `${thing}. The distance ${one} is ${num(b1)} nm and the link ${num(a1)} eV. The distance ${two} is ${num(b2)} nm and the link ${num(a2)} eV. How many times heavier is an electron ${two} than ${one}?`,
          right: { value, why: `The mass goes as 1 over A b². So compare ${num(a1)} × ${num(b1 * b1)} = ${num(a1 * b1 * b1)} with ${num(a2)} × ${num(b2 * b2)} = ${num(a2 * b2 * b2)}.` },
          wrong: [
            { value: a1 / a2, why: "You compared only the links. The distances differ too, and a longer step makes the electron lighter.", mistake: "one-part-only", work: [`${num(a1)} / ${num(a2)} = ${num(a1 / a2)}`] },
            { value: (a1 * b1) / (a2 * b2), why: "The distances have to be squared.", mistake: "not-squared", work: [`${num(a1 * b1)} / ${under(a2 * b2)} = ${num((a1 * b1) / (a2 * b2))}`] },
            { value: 1 / value, why: "The fraction is turned over. Where the electron hops with difficulty, it is heavier.", mistake: "upside-down", work: [`${num(a2 * b2 * b2)} / ${under(a1 * b1 * b1)} = ${num(1 / value)}`] },
            { value: (a1 * b2 * b2) / (a2 * b1 * b1), why: "The distances went in the wrong way around. A longer step makes the electron lighter in that direction, not heavier.", mistake: "upside-down", work: [`${num(a1 * b2 * b2)} / ${under(a2 * b1 * b1)} = ${num((a1 * b2 * b2) / (a2 * b1 * b1))}`] },
          ],
          typed: { unit: "times", hint: "The ħ² and the 2 are the same in both directions. So compare link × distance²." },
          solution: ["In each direction the mass is ħ² / (2 × link × distance²).", `${one[0].toUpperCase()}${one.slice(1)}: ${num(a1)} × ${num(b1)}² = ${num(a1 * b1 * b1)} eV nm².`, `${two[0].toUpperCase()}${two.slice(1)}: ${num(a2)} × ${num(b2)}² = ${num(a2 * b2 * b2)} eV nm².`, `The mass goes the other way around, so it is ${num(a1 * b1 * b1)} / ${under(a2 * b2 * b2)} = ${num(value)} times larger ${two}.`],
          sense: "That is why such crystals conduct well one way and badly the other. Graphite is the best known of them.",
          proof: () => massOf(a2, b2) / massOf(a1, b1),
        };
      }
      const [stuff, m, b] = r.pick([["gallium arsenide", 0.067, 0.565], ["indium phosphide", 0.08, 0.587], ["gallium nitride", 0.2, 0.45], ["a crystal of organic molecules", 1.5, 0.6], ["a crystal of organic molecules", 2.2, 0.55], ["a metal oxide", 0.3, 0.42], ["a metal oxide", 3, 0.4], ["zinc oxide", 0.24, 0.52]] as const), A = FREE / (2 * m * b * b), wide = r.chance(0.5), value = wide ? 4 * A : A;
      return {
        question: `In ${stuff} an electron at the bottom of the band reacts to a push with ${num(m)} times its free mass. Treat the crystal as rows of equal places ${num(b)} nm apart. ${wide ? "How wide would the band of one row be, in eV?" : "How large is the link A from one place to the next, in eV?"} (ħ²/m = 0.0762 eV nm² for a free electron.)`,
        right: { value, why: `From m*/m = 0.0762 / (2 A b²) comes A = 0.0762 / (2 × ${num(m)} × ${num(b)}²) = ${num(A)} eV.${wide ? ` The band is 4A wide, so ${num(value)} eV.` : ""}` },
        wrong: [
          { value: value * b, why: "The distance has to be squared.", mistake: "not-squared", work: [`0.0762 / (2 × ${num(m)} × ${num(b)}) = ${num(A * b)}`, ...(wide ? [`4 × ${num(A * b)} = ${num(4 * A * b)}`] : [])] },
          { value: 2 * value, why: "The 2 below the line was left out.", mistake: "one-part-only", work: [`0.0762 / (${num(m)} × ${num(b * b)}) = ${num(2 * A)}`, ...(wide ? [`4 × ${num(2 * A)} = ${num(8 * A)}`] : [])] },
          { value: value * m * m, why: "The mass went on top. But a light electron must hop easily, so a small mass means a large link.", mistake: "upside-down", work: [`0.0762 × ${num(m)} / (2 × ${num(b * b)}) = ${num(A * m * m)}`, ...(wide ? [`4 × ${num(A * m * m)} = ${num(4 * A * m * m)}`] : [])] },
          ...(wide ? [{ value: A, why: "That is the link. The band reaches from 2A below the middle to 2A above it.", mistake: "stopped-early", work: [`A = ${num(A)}`] }] : []),
        ],
        typed: { unit: "eV", hint: `Turn the formula around: A = 0.0762 / (2 × mass ratio × distance²).${wide ? " Then the width." : ""}` },
        solution: ["m*/m = 0.0762 / (2 A b²). Trade the places of the mass and the link: A = 0.0762 / (2 × m*/m × b²).", `The distance squared is ${num(b * b)} nm².`, `A = 0.0762 / (2 × ${num(m)} × ${num(b * b)}) = ${num(A)} eV.`, ...(wide ? [`The band is 4A = ${num(value)} eV wide.`] : [])],
        sense: m < 0.5 ? "A light electron, so a large link and a wide band." : "A heavy electron, so a small link and a narrow band.",
        proof: () => { const found = solve((a) => m - massOf(a, b), 1e-3, 100); return wide ? byHand(found, 180) - byHand(found, 0) : found; },
      };
    }
    if (r.chance(0.5)) {
      const ratio = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8]), push = r.pick([20, 30, 40, 45, 50, 60, 70]), tan = Math.tan(push * RAD) / ratio, value = Math.atan(tan) / RAD, [thing, light, heavy, line] = r.pick([["A crystal made of sheets", "along the sheets", "across them", "the sheets"], ["A crystal made of chains", "along the chains", "across them", "the chains"], ["A box-shaped crystal", "in the first direction", "in the second", "the first direction"]] as const);
      if (value < 5) return null;
      return {
        question: `${thing} has electrons that are ${num(ratio)} times as heavy ${heavy} as ${light}. An electron sits at the bottom of the band. It is pushed at a slant, at ${push}° to ${line}. At which angle to ${line} does it set off?`,
        right: { value, why: `The push has a part along both directions. Across, the electron gains ${num(ratio)} times less for the same push. So the tangent of its angle is tan ${push}° / ${num(ratio)} = ${num(tan)}, and that is ${num(value)}°.` },
        wrong: [
          { value: push, why: "That would be so if it were equally heavy in all directions. Here it turns off toward the direction in which it is light.", mistake: "always-forward" },
          { value: Math.atan(Math.tan(push * RAD) * ratio) / RAD, why: "It turned off toward the heavy direction. But there it picks up less speed for the same push.", mistake: "upside-down", work: [`tan ${push}° × ${num(ratio)} = ${num(Math.tan(push * RAD) * ratio)}`, `The angle with this tangent is ${num(Math.atan(Math.tan(push * RAD) * ratio) / RAD)}°.`] },
          { value: push / ratio, why: "It is the speeds that are shared out in this way, not the angle. Work out both parts, and then the angle between them.", mistake: "one-part-only", work: [`${push} / ${num(ratio)} = ${num(push / ratio)}°`] },
        ],
        typed: { unit: "degrees", hint: "Split the push into its two parts. In each direction the electron gains speed in proportion to push divided by mass." },
        solution: [`Take the push as 1. Its part ${light} is cos ${push}° = ${num(Math.cos(push * RAD))}, and the other one is sin ${push}° = ${num(Math.sin(push * RAD))}.`, `Take the light mass as 1. In one unit of time the electron gains ${num(Math.cos(push * RAD))} in the light direction and ${num(Math.sin(push * RAD))} / ${num(ratio)} = ${num(Math.sin(push * RAD) / ratio)} in the heavy one.`, `The tangent of its angle is ${num(Math.sin(push * RAD) / ratio)} / ${num(Math.cos(push * RAD))} = ${num(tan)}.`, `The angle with this tangent is ${num(value)}°.`],
        sense: "The angle is smaller than that of the push. The electron slips off toward the easy direction, as a sled on a slope with ruts follows the ruts.",
        proof: () => { let [vx, vy] = [0, 0]; const A = 1, B = 1 / ratio; let [kx, ky] = [0, 0]; for (let i = 0; i < 100; i++) { kx += 1e-4 * Math.cos(push * RAD); ky += 1e-4 * Math.sin(push * RAD); } vx = 2 * A * Math.sin(kx); vy = 2 * B * Math.sin(ky); return Math.atan2(vy, vx) / RAD; },
      };
    }
    const b0 = r.pick([0.3, 0.35, 0.4, 0.5]), closer = r.pick([4, 5, 8, 10]), times = r.pick([1.2, 1.3, 1.4, 1.5, 1.8]), b1 = b0 * (1 - closer / 100), before = r.pick([0.2, 0.4, 0.5, 0.8, 1.2]), value = before / (times * (b1 / b0) ** 2);
    return {
      question: `In a certain crystal the effective mass is ${num(before)} times the free mass. The crystal is squeezed, so that all distances shrink by ${closer} percent. The atoms are closer now, and the link gets ${num(times)} times as large. What is the effective mass now, compared with the free mass?`,
      right: { value, why: `The mass goes as 1 over A b². The link brings ${num(times)}, the distances bring ${num(b1 / b0)}² = ${num((b1 / b0) ** 2)}. Together that is ${num(times * (b1 / b0) ** 2)}, and ${num(before)} / ${num(times * (b1 / b0) ** 2)} = ${num(value)}.` },
      wrong: [
        { value: before * times * (b1 / b0) ** 2, why: "The factor went in upside down. If the electron hops more easily, it gets lighter.", mistake: "upside-down", work: [`${num(before)} × ${num(times * (b1 / b0) ** 2)} = ${num(before * times * (b1 / b0) ** 2)}`] },
        { value: before / times, why: "You counted the link. The step from atom to atom got shorter as well, and that makes the electron a bit heavier.", mistake: "one-part-only", work: [`${num(before)} / ${num(times)} = ${num(before / times)}`] },
        { value: before / (times * (b0 / b1) ** 2), why: "The distance went in the wrong way around. Shorter steps make the electron heavier.", mistake: "upside-down", work: [`${num(before)} / (${num(times)} × ${num((b0 / b1) ** 2)}) = ${num(before / (times * (b0 / b1) ** 2))}`] },
        { value: before * times, why: "A larger link makes it lighter, not heavier. And the distances have changed too.", mistake: "upside-down", work: [`${num(before)} × ${num(times)} = ${num(before * times)}`] },
      ],
      typed: { unit: "× the free mass", hint: "By which factor does A b² change? The mass changes by the same factor, turned over." },
      solution: ["m* = ħ²/(2A b²), so only the product A b² counts.", `The link gets ${num(times)} times as large. The distance becomes ${num(b1 / b0)} of what it was, and squared that is ${num((b1 / b0) ** 2)}.`, `So A b² changes by the factor ${num(times)} × ${num((b1 / b0) ** 2)} = ${num(times * (b1 / b0) ** 2)}.`, `The mass goes the other way: ${num(before)} / ${num(times * (b1 / b0) ** 2)} = ${num(value)}.`],
      sense: "The link reacts much more strongly to the distance than b² does. So squeezing a crystal usually makes its electrons lighter.",
      proof: () => { const A = solve((a) => before - massOf(a, b0), 1e-3, 100); return massOf(times * A, b1); },
    };
  },
};

const push: Idea = {
  id: "push", name: "Pushed through the band",
  spot: "An electron has a certain wave number, or a force pushes it for some time, and the question is how fast it runs, and which way.",
  teach: [
    "Two things happen, one after the other. The push moves the electron along the axis of k. That is dull and steady: the same step in every second, as a clock ticks. Then the band says how fast an electron at this place runs. That is anything but dull.",
    "The speed is how steep the band is. At the bottom it is flat: speed zero. A quarter turn further, at kb = 90°, it is steepest: the greatest speed, 2A b/ħ. Go on pushing, and it flattens again. At kb = 180° the electron stands still, though you have pushed all the time.",
    "And then? Past 180° the wave is the same as one that turns backward, and it runs to the left. You go on pushing to the right, and it comes toward you! At 360° it is back where it began. So in a perfect crystal a steady push does not make a current. It makes the electron swing to and fro.",
    "In a wire you never see this. Long before the hand has made a quarter turn, the electron is thrown off course by a shaking atom and starts anew.",
  ],
  see: {
    demo: { plot: "bandspeed" },
    guess: "With the link at 1 eV, step the wave number up as a steady push would: 0.3, then 1.6, then 3.0, and then −3.1, which is just past the end. Guess the speed each time: rising all the way, or not? And which way does it run at −3.1?",
    saw: "269, then 911, then 129 km/s, and then −38. It speeds up only as far as the middle of the band. After that the same push slows it down, and past the end it runs backward.",
  },
  plan: [
    "Where on the axis of kb is it now? Take 0° as the bottom and 180° as the top.",
    "How far does the push carry it? The angle grows by force × distance b × time / ħ.",
    "Take away 360° if it went past the end.",
    "The speed is (2A b/ħ) sin kb. From 0° to 180° it points forward, past that backward.",
    "Ask whether more pushing makes the sine larger or smaller there.",
  ],
  say: {
    ask: "How can pushing an electron to the right make it slower?",
    points: ["The push makes its wave number k grow steadily", "The speed is not k but the slope of the band at that k", "In the upper half of the band the curve gets flatter as k grows", "Near the top the atoms throw back more and more of the wave, all in step"],
    model: "The push does what it always does, it makes k larger. But in a crystal the speed is not the same as k. It is how steep the energy curve is there. In the lower half of the band the curve gets steeper, and the electron speeds up. In the upper half it gets flatter, for the wave comes closer to the one that every atom throws back in step. So there the same push takes speed away. The crystal is pushing back.",
  },
  step: "Pushed forward, it slows down",
  before: { lesson: "beats", what: "that a lump of waves runs at the rate at which the frequency changes with the wave number" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const A = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5]), b = r.pick([0.25, 0.3, 0.4, 0.5]), degrees = r.pick([20, 30, 45, 60, 90, 120, 135, 150, 160, -30, -45, -60, -90, -120, -150]), top = SPEED * A * b, sin = Math.sin(degrees * RAD), v = top * sin, given = r.chance(0.6), text = (n: number) => (n === 0 ? "It stands still" : `${num(Math.abs(n))} km/s, to the ${n > 0 ? "right" : "left"}`);
      const wrong: [number, string, string, string[]?][] = [
        [top * Math.cos(degrees * RAD) * (Math.abs(degrees) === 90 ? 0 : 1), "You took the cosine. That is the height of the energy curve. The speed is its slope, and that goes with the sine.", "height-for-slope", [`${num(top)} × cos ${degrees < 0 ? `(${num(degrees)}°)` : `${degrees}°`}`]],
        [-v, `The size is right. ${degrees > 0 ? "The hand turns forward, and up to half a turn the wave runs to the right" : "The hand turns backward, so the wave runs to the left"}.`, "lost-direction"],
        [Math.sign(degrees) * top, "That is the greatest speed, and only a wave with a quarter turn has it.", "one-part-only"],
        [(top * degrees) / 90, "You let the speed grow evenly with the turn. It follows a sine: it rises fast at first, is flat at 90°, and then it falls.", "not-squared", [`${num(top)} × ${degrees < 0 ? `(${num(degrees)})` : degrees} / 90`]],
      ];
      return {
        question: `${given ? `In a row of atoms the fastest electrons run at ${num(top)} km/s.` : `In a row of atoms ${num(b)} nm apart the link is ${num(A)} eV. (2/ħ is ${num(SPEED, 4)} km/s for each eV and nanometer.)`} An electron is a lump of waves whose hand turns by ${Math.abs(degrees)}° ${degrees > 0 ? "forward" : "backward"} from each atom to the next one on the right. How does it move?`,
        right: { text: text(v), value: text(v), why: `The speed is ${given ? "the greatest speed" : "(2A b/ħ)"} times the sine of ${num(degrees)}°: ${num(top)} × ${sin < 0 ? `(${num(sin)})` : num(sin)} = ${num(v)} km/s.` },
        wrong: wrong.map(([n, why, mistake, work]) => ({ text: text(n), value: text(n), why, mistake, ...(work && { work }) })),
        solution: ["The speed of a lump is the slope of the band: (2A b/ħ) sin kb. It is greatest where the sine is 1.", ...(given ? [] : [`The greatest speed is ${num(SPEED, 4)} × ${num(A)} × ${num(b)} = ${num(top)} km/s.`]), `The sine of ${num(degrees)}° is ${num(sin)}.`, `${num(top)} × ${sin < 0 ? `(${num(sin)})` : num(sin)} = ${num(v)} km/s. ${v > 0 ? "Above zero means to the right" : "Below zero means to the left"}.`],
        sense: Math.abs(degrees) > 90 ? "It is in the upper half of the band. It has more energy than one at 90°, and yet it is slower." : Math.abs(degrees) === 90 ? "This is the middle of the band, where the curve is steepest." : "It is in the lower half of the band, so more turn would make it faster.",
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
          question: `An electron stands still at the bottom of the band in ${layered[0]}. A steady push sets in, which gives it ${amount(W, "thousandths of an eV")} from each ${layered[1]} to the next. So the angle kb grows by ${num(rate)}° in every millionth of a millionth of a second. The greatest speed in this band is ${top} km/s. How does it move after ${num(t)} of these units of time?`,
          right: { text: text(v), value: text(v), why: `kb has grown to ${num(total)}°. The speed is ${top} × sin ${num(total)}° = ${num(v)} km/s.` },
          wrong: [
            opt(early, "You let it speed up evenly, as at the bottom of the band. But the slope of the band does not go on growing. It is greatest at 90° and falls after that.", "always-forward", [`${top} × ${num(total * RAD)} (the angle in radians) = ${num(early)}`]),
            opt(top, "That is the greatest speed. It has it only for a moment, when kb is 90°.", "one-part-only"),
            opt(-v, total < 180 ? "The size is right. But up to 180° it runs with the push." : "The size is right. But past 180° the wave is the same as one that runs the other way.", "lost-direction"),
            opt(-top * Math.cos(total * RAD), "You took the height of the band. The speed is its slope, so it goes with the sine.", "height-for-slope"),
          ],
          solution: [`The push makes kb grow evenly: ${num(rate)}° × ${num(t)} = ${num(total)}°.`, `The speed is the greatest speed times the sine of this angle: ${top} × ${v < 0 ? `(${num(Math.sin(total * RAD))})` : num(Math.sin(total * RAD))} = ${num(v)} km/s.`, total < 90 ? "It is still in the lower half of the band, so the push makes it faster." : total < 180 ? "It has passed the middle of the band. The push is slowing it down by now." : "It has gone past the top of the band, so it runs against the push."],
          sense: "In a common wire this never gets so far. There an electron is thrown off course after a few hundredths of such a unit of time.",
          proof: () => { let k = 0; for (let i = 0; i < 2000; i++) k += ((W * 1e-3) / HBAR_PS) * (t / 2000); const d = k / RAD, small = 1e-3, out = (top * (byHand(0.5, d + small) - byHand(0.5, d - small))) / (2 * small * RAD); return Math.abs(out / v - 1) < 0.03 ? text(v) : text(out); },
        };
      }
      const goal = r.pick([60, 90, 120, 150, 180]), value = goal / rate, name = goal === 90 ? "does it run fastest" : goal === 180 ? "does it stand still again for the first time" : `does the hand of its wave turn by ${goal}° from ${layered[1]} to ${layered[1]}`;
      return {
        question: `An electron is at rest at the bottom of the band in ${layered[0]}. A steady push gives it ${amount(W, "thousandths of an eV")} from each ${layered[1]} to the next. After what time ${name}? Give it in millionths of a millionth of a second. (ħ is 0.658 thousandths of an eV times this unit of time, and an angle of 1 radian is 57.3°.)`,
        right: { value, why: `kb grows by ${num(W)} / 0.658 = ${num(round1)} radians in each unit of time, and that is ${num(rate)}°. It has to get to ${goal}°.` },
        wrong: [
          { value: (goal * RAD) / W, why: "The ħ is missing. Force × time gives ħk, so divide by ħ to get k.", mistake: "one-part-only", work: [`${num(goal * RAD)} / ${num(W)} = ${num((goal * RAD) / W)}`] },
          { value: (goal === 180 ? 2 : 180 / goal) * value, why: goal === 90 ? "That is when it stands still again, at 180°. It is fastest halfway to there." : goal === 180 ? "That is a full round, back at the bottom of the band. It stands still for the first time at the top." : "That is when it has reached the top of the band, at 180°.", mistake: goal === 90 ? "height-for-slope" : "stopped-early", work: [`${goal === 180 ? 360 : 180} / ${num(rate)} = ${num((goal === 180 ? 360 : 180) / rate)}`] },
          { value: (W / 0.658) * goal * RAD, why: "You multiplied. A stronger push must take less time, so it belongs below the line.", mistake: "upside-down" },
        ],
        typed: { unit: "units of time", hint: "How many radians does kb gain in each unit of time? And how many does it need?" },
        solution: [`From one ${layered[1]} to the next the push gives ${amount(W, "thousandths of an eV")}. That is force × b.`, `ħ × (growth of k) = force × time. So kb grows by ${num(W)} / 0.658 = ${num(round1)} radians in each unit of time, or ${num(rate)}°.`, goal === 90 ? "It is fastest where the band is steepest, at 90°." : goal === 180 ? "It stands still where the band is flat. After the bottom that is at the top, at 180°." : `It has to get to ${goal}°.`, `${goal} / ${num(rate)} = ${num(value)} units of time.`],
        sense: "Such swings were first seen in 1992, in crystals grown from thin layers. The electron has to stay undisturbed all that time, so they must be very pure and very cold.",
        proof: () => { let [k, t] = [0, 0]; const dt = 1e-4; while (k < goal * RAD) { k += ((W * 1e-3) / HBAR_PS) * dt; t += dt; } return t; },
      };
    }
    const A = r.pick([4, 5, 6, 8, 10, 12, 15]), far = (4 * A) / W, period = 360 / rate, kind = r.pick(["far", "period", "far"] as const), b = r.pick([5, 6, 8, 10]);
    if (far < 4) return null;
    const inNm = r.chance(0.5), value = kind === "period" ? period : inNm ? far * b : far;
    return {
      question: `In ${layered[0]} the link from one ${layered[1]} to the next is ${num(A)} thousandths of an eV. A steady push gives the electron ${amount(W, "thousandths of an eV")} from each ${layered[1]} to the next. It starts at the bottom of the band, and nothing disturbs it. ${kind === "period" ? "After what time is it back at the bottom of the band? Give it in millionths of a millionth of a second. (ħ is 0.658 thousandths of an eV times this unit of time.)" : `How far does it get before it turns around${inNm ? `, in nanometers? The distance from ${layered[1]} to ${layered[1]} is ${b} nm.` : `, counted in ${layered[1]}s?`}`}`,
      right: { value, why: kind === "period" ? `kb has to grow by a full turn, 6.28 radians. In each unit of time it grows by ${num(W)} / 0.658 = ${num(round1)}.` : `It can take up energy only until it is at the top of the band, 4A = ${num(4 * A)} above the bottom. With ${num(W)} from each ${layered[1]} that takes ${num(far)} ${layered[1]}s${inNm ? `, or ${num(value)} nm` : ""}.` },
      wrong: kind === "period"
        ? [
            { value: period / 2, why: "By then it is at the top of the band, and stands still there. It has to go through the other half as well.", mistake: "still-means-stays", work: [`3.14 / ${num(round1)} = ${num(period / 2)}`] },
            { value: 1 / round1, why: "That is the time for one radian. A full turn has 6.28 of them.", mistake: "one-part-only", work: [`0.658 / ${num(W)} = ${num(1 / round1)}`] },
            { value: (4 * A) / W, why: "That is how many places it passes before it turns around, and not a time.", mistake: "stopped-early", work: [`4 × ${num(A)} / ${num(W)} = ${num((4 * A) / W)}`] },
          ]
        : [
            { value: value / 2, why: "You let it rise only to the middle of the band. There it is fastest. It turns around at the top, 4A above the bottom.", mistake: "wrong-zero", work: [`2 × ${num(A)} / ${num(W)} = ${num(far / 2)}`, ...(inNm ? [`${num(far / 2)} × ${b} = ${num(value / 2)}`] : [])] },
            { value: value / 4, why: "A is the link. The band is 4A high.", mistake: "stopped-early", work: [`${num(A)} / ${num(W)} = ${num(far / 4)}`, ...(inNm ? [`${num(far / 4)} × ${b} = ${num(value / 4)}`] : [])] },
            { value: (inNm ? b : 1) * W * 4 * A, why: "You multiplied. A stronger push fills the band sooner, so it gets less far.", mistake: "upside-down", work: [`4 × ${num(A)} × ${num(W)} = ${num(4 * A * W)}`, ...(inNm ? [`${num(4 * A * W)} × ${b} = ${num(4 * A * W * b)}`] : [])] },
            ...(inNm ? [{ value: far, why: `That is the number of ${layered[1]}s. Each of them is ${b} nm from the next.`, mistake: "stopped-early", work: [`${num(4 * A)} / ${num(W)} = ${num(far)}`] }] : []),
          ],
      typed: { unit: kind === "period" ? "units of time" : inNm ? "nm" : `${layered[1]}s`, hint: kind === "period" ? "In one full round kb grows by 360°, which is 6.28 radians. How much does it grow in one unit of time?" : "How much energy can the electron take up at the most, inside this band? And how much does it get from each place to the next?" },
      solution: kind === "period"
        ? [`Force × time goes into ħk. So kb grows by ${num(W)} / 0.658 = ${num(round1)} radians in each unit of time.`, "At the top of the band, after half a turn, the electron stands still for a moment. But the push goes on, and so does k.", "Past the top it runs back, and after a full turn everything is as at the start.", `6.28 / ${num(round1)} = ${num(period)} units of time.`]
        : ["As it goes along with the push, it takes up energy, as anything does that is pushed along.", `But in this band there is room for only 4A = 4 × ${num(A)} = ${num(4 * A)} thousandths of an eV, from the bottom to the top.`, `From each ${layered[1]} to the next it takes up ${num(W)}. So after ${num(4 * A)} / ${num(W)} = ${num(far)} ${layered[1]}s it is at the top, stands still, and turns around.`, ...(inNm ? [`That is ${num(far)} × ${b} = ${num(value)} nm.`] : [])],
      sense: kind === "period" ? "The link does not come into it. A wider band makes the electron run faster and farther, but the round takes just as long." : "A stronger push makes it get less far! In a common wire the electron never comes to this, for it is thrown off course long before.",
      proof: () => { let [k, x, t, far1] = [0, 0, 0, 0]; const dt = period / 4000, w = (W * 1e-3) / HBAR_PS; for (; k < 2 * Math.PI; t += dt) { const d = (k + (w * dt) / 2) / RAD, small = 0.01; x += (((byHand(A * 1e-3, d + small) - byHand(A * 1e-3, d - small)) / (2 * small * RAD)) / HBAR_PS) * dt; k += w * dt; far1 = Math.max(far1, x); } return kind === "period" ? t : inNm ? far1 * b : far1; },
    };
  },
};

const travels: Idea = {
  id: "travels", name: "What is it that travels?", concept: true,
  spot: "A hole, an exciton or some other change runs through a crystal, and you are asked what has been carried, which way it goes, or whether it has a band.",
  teach: [
    "Look at a row of people on chairs, with one chair empty in the middle. The person on the right of it moves over, then the next one, and so on. If you watch from above, you see the empty chair running to the right, while every person has moved one seat to the left. The empty place is called a hole. It is real enough: you can say where it is, how fast it goes and which way.",
    "Now a row in which all chairs are taken, and each person holds a lamp. One lamp is lit. That person lights the neighbor's lamp and then puts out the first one. The light runs along the row, and nobody has moved at all. That is an exciton: one atom after another is excited, and energy travels, without charge and without atoms.",
    "Why do all of these get a band? Look at what we needed for the electron: equal places, and a link that passes something on from each to the next. Nothing else. So whatever can be passed on in a row obeys the same equation, runs as a wave, and has energies E₀ − 2A cos kb.",
  ],
  see: {
    demo: { plot: "coupled" },
    guess: "Two pendulums are linked, and only the first one swings at the start. After a while, will both swing half as much and stay so? Or will the second one take over everything? And has any part of the first pendulum gone over?",
    saw: "With a link of 0.06 the first one stands still after about 9 swings, and the second has all the motion. After 17 swings it is back. The motion has traveled, and the pendulums hang where they hung. Among many atoms in a row it does not come back so soon. It runs on.",
  },
  plan: [
    "Pick one atom in the middle. Write down what it has before, while the thing passes, and after.",
    "What did it hand on: an electron, a missing electron, or only its excitement?",
    "From that you know what is carried: charge, or energy alone.",
    "For a hole: it goes the opposite way to the electrons that fill it, and counts as a positive charge.",
    "Equal places and a link? Then it runs as a wave and has a band.",
  ],
  say: {
    ask: "If no atom and no electron moves along a crystal, how can energy get from one end to the other?",
    points: ["One atom is lifted to a higher level", "It can hand this energy to its neighbor and drop back", "The neighbor hands it on in turn", "So the excited state travels, and each atom stays where it is, neutral as before"],
    model: "It goes as a rumor goes through a line of people. One atom is excited. It passes its energy to the neighbor and falls back to its usual state. Now the neighbor is the excited one, and it passes the energy on in turn. Each atom is just as before when it is over, at its place and with all its electrons. What has run through the crystal is only the excitement.",
  },
  step: "Other things that hop",
  before: { lesson: "beats", what: "two linked pendulums that hand their swing back and forth" },
  make: fromCases({
    1: [
      (r) => {
        const way = r.pick(["left", "right"] as const), other = way === "left" ? "right" : "left";
        return {
          question: `In a row of atoms one electron is missing. The electron on the ${way} of the empty place moves into it. Which way has the hole moved?`,
          right: [`To the ${way}`, `The empty place is now where that electron came from, and that is on the ${way}.`],
          wrong: [[`To the ${other}`, `That is the way the electron went. The hole takes the electron's old place.`, "lost-direction"], ["Not at all, it is filled now", "It is filled at the old place. But the electron left an empty place behind, and that is the hole now.", "one-part-only"]],
          solution: [`Draw the row before: an electron on the ${way}, then the empty place.`, `The electron steps to the ${other}, into the empty place.`, `Draw it after: the empty place is now on the ${way}. So the hole has gone to the ${way}.`],
          sense: "An air bubble in water does the same. When it goes up, water has gone down.",
          because: `Electron and hole have traded places. If the one goes to the ${other}, the other must go to the ${way}.`,
        };
      },
      (r) => {
        const [thing, right, why, wrong1, why1, slip] = r.pick([
          ["An exciton", "Energy only", "Each atom hands on its excitement and is afterward just as before.", "A negative charge", "Every atom keeps all its electrons, so none is ever charged.", "charge-travels"],
          ["A hole", "A positive charge", "Where an electron is missing, the atom has one positive charge too many. This place moves along.", "Nothing, since it is only an empty place", "The empty place moves, and with it the charge that is no longer balanced. A meter shows it as a current.", "one-part-only"],
          ["An extra electron", "A negative charge", "The electron itself is passed on from atom to atom, and it brings its charge along.", "A positive charge", "That would be a hole, where an electron is missing. Here there is one too many.", "lost-direction"],
        ] as const);
        return {
          question: `${thing} has run through a crystal, from one end to the other. What has been carried there?`,
          right: [right, why],
          wrong: [[wrong1, why1, slip], ["Atoms, a few of them", "All the atoms stay at their places in the pattern. They only hand something on.", "charge-travels"]],
          solution: ["Pick one atom in the middle and compare it before and after.", thing === "An exciton" ? "Before and after it is neutral and in its usual state. In between it was excited." : `Before and after it is as usual. In between it had ${thing === "A hole" ? "one electron too few" : "one electron too many"}.`, `So what it handed on is ${right.toLowerCase()}.`],
          sense: "The word \"particle\" is used for all three. They are ways in which a crystal can be different from its resting state.",
          because: `Put a counter for charge at the far end. It shows ${right === "Energy only" ? "nothing, though a photon may come out there" : right === "A positive charge" ? "one plus" : "one minus"}.`,
        };
      },
      (r) => {
        const [crowd, thing] = r.pick([["Dominoes stand in a row, and the first one is tipped over", "the falling"], ["In a stadium people stand up and sit down, one after the other, and a wave runs around", "the standing up"], ["A line of people passes on a secret", "the secret"], ["In a chain of buckets, full ones are handed from person to person", "the water"]] as const), bucket = thing === "the water";
        return {
          question: `${crowd}. Which of the things that run through a crystal is most like that?`,
          right: bucket ? ["An extra electron that is passed on from atom to atom", "Here something real is handed on, and the people stay."] : ["An exciton", `Only ${thing} runs along. All who take part stay at their places, and nothing real is handed over.`],
          wrong: bucket ? [["An exciton", "With an exciton nothing that you could hold in your hand is passed on. Here it is water.", "one-part-only"], ["A single atom that wanders through the crystal", "Then one of the people would have to walk along the line. They stay.", "charge-travels"]] : [["An extra electron", "Then a thing would have to be passed on. Here only a state goes from one to the next.", "charge-travels"], ["A single atom that wanders through the crystal", "Nobody walks along here. Each one stays in place.", "charge-travels"]],
          solution: ["Ask what each one in the row hands on to the next.", bucket ? "Here it is a bucket of water, a thing that was not there before and is gone afterward." : `Here it is only ${thing}, not a thing.`, bucket ? "That is like an electron, which atom after atom takes over and gives away." : "That is like the excitement of an atom, which its neighbor takes over."],
          sense: "Such pictures fit in one point and fail in others. An exciton in a good crystal runs as a wave and not in single steps.",
          because: bucket ? "At the far end you can weigh the water. In the same way you can count the charge of the electron there." : "At the far end nothing has arrived that you could weigh. And yet something has changed there.",
        };
      },
      {
        question: "What does a thing need, so that it travels through a crystal as a wave and has a band of energies?",
        right: ["Equal places, and a link that can pass it on from each place to the next", "Nothing else went into the equation of the row. So the same solution fits."],
        wrong: [["An electric charge", "The charge appears nowhere in the equation. An exciton has none, and it has a band.", "charge-travels"], ["Enough energy to get over the hill between two atoms", "It does not climb over. It is passed on, however small its energy is.", "little-ball"]],
        solution: ["Look at the equation: iħ dC/dt = E₀ C − A L − A R.", "In it stand the energy at one place, E₀, and the link A to the two neighbors.", "It does not say what C belongs to. So everything with equal places and a link has the energies E₀ − 2A cos kb."],
        sense: "Physicists have found many such things in crystals: holes, excitons, turned spins, and lumps of vibration.",
        because: "Change the name of the thing in the derivation, and not one line of it changes.",
      },
    ],
    2: [
      (r) => {
        const way = r.pick(["left", "right"] as const), other = way === "left" ? "right" : "left";
        return {
          question: `In a crystal with one missing electron in each million atoms, an electric field pushes the electrons to the ${way}. Which way do the holes go, and which way does the current flow? (Current is counted as the flow of positive charge.)`,
          right: [`Both to the ${other}`, `When electrons fill the empty places from the ${other}, the places move to the ${other}. And a positive charge that goes there is a current that way.`],
          wrong: [[`The holes to the ${other}, the current to the ${way}`, `The hole counts as a positive charge. So the current has the direction of the hole.`, "lost-direction"], [`Both to the ${way}`, `The electrons go to the ${way}. The empty places go the other way, and the current is counted for positive charge.`, "lost-direction"]],
          solution: [`Each electron that moves to the ${way} into a hole leaves its old place empty, and that is on the ${other}.`, `So the holes go to the ${other}.`, `A missing electron is like one positive charge. It moves to the ${other}, so the current flows to the ${other}.`],
          sense: `Negative charge to the ${way} and positive charge to the ${other} are the same current. So it all fits together.`,
          because: `Count the charge at the ${other} end: electrons leave it, so it gets more positive. That is just what a current of positive charge toward it does.`,
        };
      },
      (r) => {
        const [deep, wide] = r.pick([["the innermost electrons of a metal", "its outermost electrons"], ["electrons that sit deep inside their atoms", "electrons that sit far outside"], ["the electrons of the first shell", "the electrons of the last shell"]] as const);
        return {
          question: `The band of ${deep} is as narrow as a line, and the band of ${wide} is several electronvolts wide. Why?`,
          right: ["The inner ones hardly reach over to the next atom, so their link is tiny. The width is four links", "How far an electron's wave reaches decides the link, and the link decides the width."],
          wrong: [["The inner ones have only one neighbor to hop to", "Each atom has a neighbor on both sides, for its inner electrons as for its outer ones. What is so small is the link itself.", "one-part-only"], ["The inner ones are packed into a smaller part of the crystal", "Every atom has its inner electrons. A band is a range of energies and no place.", "asks-for-place"]],
          solution: ["In a row the width of a band is 4A.", "The link A tells how much of the electron's wave is left at the next atom.", "Inner electrons are held tightly, and their waves end long before the neighbor. So A is nearly zero.", "Outer electrons reach far beyond the next atom's edge. Their A is large, and so is the width."],
          sense: "So an inner electron stays with its atom for a very long time, almost as if there were no crystal.",
          because: "Pull all the atoms far apart, and even the outer electrons get sharp levels, though their energy is nearly the same. So it is the reaching over that counts.",
        };
      },
      (r) => {
        const what = r.pick(["one atom that is lifted to a higher level", "one spin that points the other way than all the others", "one atom that vibrates more strongly than its neighbors"]);
        return {
          question: `In a crystal of equal atoms there is ${what}, and each atom can hand this on to the next. Somebody tries to keep it at one single atom. Which energy does that state have?`,
          right: ["It has no definite energy. It is a mixture of all the waves of the band, and so it spreads out", "Each wave of the band turns at its own rate. The mixture that sits at one atom falls apart."],
          wrong: [["The lowest of the band, for it is at rest there", "Being at one place is not being at rest. The lowest state is spread evenly over all atoms.", "still-means-stays"], ["It has no band, since it is not a particle", "A band needs only equal places and a link. What is handed on does not matter.", "two-stories"]],
          solution: ["A state with a definite energy is a wave, the same size at every atom.", "To be at one atom alone, all these waves must be added together, so that they cancel everywhere else.", "They have different energies, so their hands turn at different rates. After a short time they no longer cancel, and the thing is spread out."],
          sense: "It is the picture \"Let it go\" of the lesson: at the start surely at atom 0, and soon all over the row.",
          because: "The average energy is E₀, the middle of the band. But a measurement of the energy could give any value in the band.",
        };
      },
      (r) => {
        const who = r.pick(PEOPLE);
        return {
          question: `${who} puts an insulating crystal into a strong electric field. It holds excitons, but no free electrons and no holes. What does the field do to the excitons?`,
          right: ["It does not drive them along, since they carry no charge", "A field pushes on charge. An exciton brings plus and minus in equal parts, and hands on only energy."],
          wrong: [["It drives them toward the plus side, as it drives electrons", "An excited atom has all its electrons. It is neutral, so there is no push to either side.", "charge-travels"], ["It drives them toward the minus side, as it drives holes", "A hole is a missing electron. Here none is missing. One is only in a higher level.", "charge-travels"]],
          solution: ["A field pushes a thing in proportion to its charge.", "An excited atom has as many electrons as before, and one of them is in a higher level.", "So its charge is zero, and there is no overall push. The excitons wander without a direction."],
          sense: "For this reason a solar cell made of organic material has to tear the excitons apart first. Only then can a current flow.",
          because: "If the field could drive it, energy would be carried along without any current in the circuit, and nobody would pay for it with a voltage.",
        };
      },
    ],
    3: [
      (r) => {
        const crossing = r.chance(0.5);
        return {
          question: crossing ? "Two crystals touch. The one has a band from 2 to 5 eV, the other from 6 to 9 eV. An electron with 4 eV runs in the first toward the second. What happens at the border?" : "Two crystals touch. The one has a band from 2 to 6 eV, the other from 5 to 9 eV. An electron with 5.5 eV runs in the first toward the second. What can happen at the border?",
          right: crossing ? ["It is thrown back completely", "In the second crystal no wave has 4 eV. So there is nothing for it to run on."] : ["Part of its wave can go on, for both crystals have waves with 5.5 eV", "Its energy lies in both bands. At the border a part is thrown back, since the rows are different."],
          wrong: crossing ? [["It goes on with 6 eV, the lowest energy there", "Nobody gives it the missing 2 eV. The energy stays the same on both sides.", "little-ball"], ["It goes on, since the second crystal is as regular as the first", "It is regular, but at this energy it has no waves. A band says which energies can travel.", "one-part-only"]] : [["All of it goes on, since both crystals are perfect", "The pattern is broken at the border itself. Different links on the two sides throw a part back.", "one-part-only"], ["Nothing goes on, since the two bands are not the same", "They need not be the same. It is enough that both have a wave with this energy.", "two-stories"]],
          solution: ["The energy of the electron is the same on both sides, for the border does not change with time.", crossing ? "In the second crystal waves have energies from 6 to 9 eV, and 4 eV is not among them." : "5.5 eV lies in the first band, from 2 to 6, and also in the second, from 5 to 9.", crossing ? "So there the amplitude can only fade away from atom to atom, and all of the wave comes back." : "So there is a wave on both sides, and the electron can get across with a certain chance."],
          sense: crossing ? "Layers with such borders can hold electrons as walls do. Chips are built with them." : "The closer the two bands fit together, the less is thrown back.",
          because: crossing ? "If some went on for good, there would have to be a state in the second crystal with 4 eV. There is none." : "If the second band were moved until it is just the first, nothing at all would come back. So for a small difference most goes on.",
        };
      },
      {
        question: "A hole sits at the top of a full band, where a single electron would have a negative effective mass. All the other electrons are there. How does the hole behave when a field pushes?",
        right: ["Like a positive charge with an ordinary, positive mass", "All the others move together, and the empty place moves with them. Negative charge and negative mass turn around together."],
        wrong: [["Like a negative charge with a positive mass, as any electron", "The hole is a missing electron. What is missing is a negative charge, so it counts as a positive one.", "lost-direction"], ["Not at all, for at the top of a band nothing moves", "The speed is zero right at the top. But the push changes k for all the electrons, and the empty place goes along.", "still-means-stays"]],
        solution: ["An electron near the top speeds up against the push, as if its mass were negative.", "The hole goes where the electrons around it go, so it speeds up in the same way.", "Take the field as the cause: a negative charge with a negative mass speeds up just as a positive charge with a positive mass would.", "And that is how we speak of a hole: plus one charge, and a positive mass."],
        sense: "In measurements in a magnetic field, some metals and semiconductors do look as if their moving charges were positive. That was a riddle until bands were understood.",
        because: "In a = q E/m it changes nothing if q and m both change their sign.",
      },
      (r) => {
        const [n, few] = r.pick([[300, "about seven"], [200, "about six"], [1000, "about ten"]] as const);
        return {
          question: `In a leaf light is caught by one of some ${num(n)} molecules, and the energy has to get to one certain place. Suppose it only stumbles from molecule to molecule by chance and needs about a thousand steps. One step takes 10⁻¹³ seconds. The excitement would last about 10⁻⁹ seconds, and then it is lost. What follows?`,
          right: ["Even stumbling is quick enough, so a leaf does not need a perfect wave", "A thousand steps take 10⁻¹⁰ seconds. That is only a tenth of the time for which the excitement lasts."],
          wrong: [["The energy must run as one neat wave, or it would be lost", "That was once thought. But the sum shows that there is time enough for stumbling.", "one-part-only"], ["The molecules must carry it there themselves", "They stay at their places. Only their excitement is passed on.", "charge-travels"]],
          solution: ["A thousand steps of 10⁻¹³ seconds take 10⁻¹⁰ seconds.", "The excitement would last about 10⁻⁹ seconds, ten times longer.", "So nearly all of it arrives, even if each step goes in a random direction."],
          sense: `If each molecule passed it to the next one in the best way, ${few} steps would do. Chance needs many more, and it still works.`,
          because: "Leaves really get more than nine tenths of the caught light to the right place, and measurements show a wave over a few molecules at most.",
        };
      },
      {
        question: "In a certain crystal an exciton with kb = 90° meets no odd atom. In the same crystal an extra electron with the same kb runs along. The link for the exciton is a hundredth of the electron's link. How do the two compare?",
        right: ["Both run as steady waves, and the exciton is a hundred times slower", "The same formula holds for both, (2A b/ħ) sin kb. Only the link A differs."],
        wrong: [["The exciton does not run at a steady speed, for it is no real particle", "The equation is the same, and so is its solution. A lump of excitement glides past the atoms as an electron does.", "two-stories"], ["Both run equally fast, since kb and b are the same", "The link counts as well. If it is harder to pass on, the lump is slower.", "one-part-only"]],
        solution: ["Both obey the same law of a row of equal places.", "So both have the speed (2A b/ħ) sin kb, and neither gets slower on the way.", "The distance b and the turn kb are the same. The link is a hundred times smaller for the exciton, and so is its speed."],
        sense: "Its band is a hundred times narrower as well, and its effective mass a hundred times larger.",
        because: "Count in units of time ħ/A. In one such unit both get equally many atoms far, and the unit of the exciton is a hundred times longer.",
      },
    ],
  }),
};

const resist: Idea = {
  id: "resist", name: "What slows a current",
  concept: true,
  spot: "The question asks why a wire has resistance, how it changes with heat or with foreign atoms, or why an electron gets so far in a good crystal.",
  teach: [
    "Drive over a road with a ripple on it, the same little wave every meter. At a steady speed your car settles into a rhythm, and the road does not slow you down more and more. What jolts you is the one hole that breaks the pattern. It is much like this for a wave in a row of equal atoms.",
    "So do not ask how many atoms there are. Ask how many are out of line. There are two kinds of them. Foreign atoms, gaps and borders between crystal grains are always there, hot or cold. And in the warmth every atom shakes a little and is never quite at its place. That is a disorder that you can switch off by cooling.",
    "Now you can read a resistance like a sum: one part that grows with the temperature, and one that stays. Cool a very pure copper wire, and the first part dies away, and it conducts a hundred or a thousand times better. Do the same with brass, where every third atom is a zinc atom, and hardly anything changes.",
    "The electrons themselves are the same all the time: as many as before, and just as light.",
  ],
  see: {
    demo: { plot: "hopspread" },
    guess: "An electron starts at atom 0 in a row without any fault. At time 2 it is spread over a few atoms. How far will it be at time 4: twice as far, or less, since it has to pass more and more atoms? Read off the typical distance.",
    saw: "2.8 atoms at time 2 and 5.7 at time 4. Twice the time, twice the way. Passing more atoms does not slow it at all, as long as they are all alike.",
  },
  plan: [
    "Leave the electrons as they are: the same number, the same effective mass.",
    "Ask what breaks the even pattern: shaking, foreign atoms, gaps, borders of grains.",
    "Shaking goes away in the cold. The other faults stay.",
    "Compare the two parts, and you know how much cooling will help.",
  ],
  say: {
    ask: "A piece of copper has billions of atoms in each electron's way. Why does cooling it, with all the atoms still there, make it conduct so much better?",
    points: ["An electron is a wave, and equal atoms in an even row do not throw it back", "Only what breaks the pattern scatters it", "In a warm wire every atom shakes and is a little out of place", "Cooling stops the shaking, and only foreign atoms and other faults are left"],
    model: "The atoms themselves are not in the way. The electron is a wave, and in a perfectly even row all the little parts that the atoms pass on keep step, so it glides through. What throws it off course is disorder. In a warm wire every atom shakes and stands a bit wrong. When I cool the wire, the shaking stops, and the pattern becomes even. What is left are foreign atoms and other faults, and in pure copper there are very few of them.",
  },
  step: "Nothing in the way",
  before: { lesson: "refractive-index", what: "how light gets through glass although every atom in it scatters a little" },
  make: fromCases({
    1: [
      (r) => {
        const metal = r.pick(["a copper wire", "an aluminum wire", "the silver track on a circuit board", "the tungsten wire of a lamp"]);
        return {
          question: `Why does ${metal} resist more when it gets hotter?`,
          right: ["Its atoms shake more, and that breaks the even pattern", "An atom out of its place scatters the wave a little, as a foreign atom does. The hotter, the farther out."],
          wrong: [["The electrons get tired and heavier in the heat", "Their effective mass comes from the link and the distance of the atoms, and both hardly change.", "blames-electron"], ["The atoms swell up and fill the gaps between them", "The electron never needed gaps to slip through. It is passed on from atom to atom.", "little-ball"]],
          solution: ["In an even row of equal atoms the wave of the electron is not thrown back.", "Heat makes every atom swing about its place, so the row is uneven at each moment.", "Each small unevenness throws a part of the wave off course. More heat, more of that, more resistance."],
          sense: "A lamp shows it well. Its hot wire resists more than ten times as much as the cold one.",
          because: "Cool it again and the old resistance comes back. So it is not lasting damage, but something that comes and goes with the temperature, and that is the shaking.",
        };
      },
      (r) => {
        const n = r.pick([1000, 10000, 100000]), few = n * r.pick([2, 3, 5]);
        return {
          question: `In a very pure, very cold crystal an electron glides past ${num(n)} atoms without being disturbed. Now take a crystal with ${num(few)} atoms in its way, just as perfect. What happens on the way?`,
          right: ["The same: it glides past all of them", "Equal atoms in an even row do not scatter it, however many there are."],
          wrong: [[`It must be stopped somewhere, for ${num(few)} atoms are too many`, "Not one of them is in its way. Only something that breaks the pattern could stop it.", "little-ball"], ["It arrives more slowly, since each atom takes away a bit of its speed", "In the formula for the speed there is no time and no way traveled. The lump keeps its speed.", "little-ball"]],
          solution: ["A lump of waves has the speed (2A b/ħ) sin kb.", "In this formula there is nothing about how many atoms it has passed already.", "So it goes on, as long as every atom is like the last one."],
          sense: "Light does the same in glass fibers. It runs for many kilometers, past more atoms than anybody can count.",
          because: "Shift the whole picture by one atom, and nothing is different. So if the lump keeps its speed past one atom, it keeps it past the next as well.",
        };
      },
      (r) => {
        const [a, b, short] = r.pick([["pure copper", "brass, copper with a third of zinc", "The brass"], ["pure gold", "gold with a tenth of silver", "The gold with silver"], ["pure copper", "copper with a tenth of nickel", "The copper with nickel"], ["pure iron", "stainless steel, iron with much chromium and nickel", "The stainless steel"]] as const);
        return {
          question: `Which conducts better at room temperature, ${a} or ${b}?`,
          right: [`The ${a}`, "Foreign atoms are spread through the other one without any order, and each of them scatters the wave."],
          wrong: [[short, "More kinds of atoms do not help. The pattern counts, and here it is broken again and again.", "one-part-only"], ["Both alike, for they have about as many free electrons", "The number of electrons is about the same. But in the one they get much farther before they are thrown off course.", "one-part-only"]],
          solution: ["Compare the patterns. In the pure metal every atom is like the next.", "In the mixture foreign atoms sit here and there, at random.", "Each of them throws a part of the wave back. So the electrons get less far, and the resistance is larger."],
          sense: "Wires in the wall are therefore made of very pure copper. The threads that glow in a toaster are made of a mixture, on purpose.",
          because: "Silver by itself is an even better conductor than gold, and still a little silver makes gold worse. So it is not the kind of atom but the disorder.",
        };
      },
      {
        question: "An electron in a perfect cold crystal runs through millions of atoms without a collision. How can that be, when the atoms stand shoulder to shoulder?",
        right: ["It is a wave that is handed on from atom to atom, and in an even row all the parts keep step", "The atoms are not what it has to get past. They are what it travels on."],
        wrong: [["It is so small that it always finds a way between them", "Atoms are filled with electric fields, and a small ball would be thrown about by them. Its size does not save it.", "little-ball"], ["It is so fast that it breaks through", "There is no such rule. The fastest electrons in a band run at some hundreds of km/s, and slow ones glide just as well.", "little-ball"]],
        solution: ["Each atom passes on a part of the amplitude to its neighbors, forward and backward.", "In an even row the backward parts of all the atoms cancel for most waves, and the forward parts add up.", "So the wave goes on as a whole, and nothing is left behind."],
        sense: "The same happens with light in clear glass, and with sound in a steel rail.",
        because: "Make the electron slower, and it still glides. Put in one foreign atom, and some of it is thrown back. So neither its size nor its speed is the point, but the pattern.",
      },
    ],
    2: [
      (r) => {
        const [pure, brass] = r.pick([[100, 1.6], [300, 1.5], [1000, 1.8]] as const);
        return {
          question: `Cooled from room temperature to 4 K, a very pure copper wire conducts ${num(pure)} times better, and a brass wire only ${brass} times better. What does that tell about the brass?`,
          right: ["Most of its resistance comes from the disorder of its atoms, and that stays in the cold", "Cooling takes away only the shaking. In brass the zinc atoms scatter far more than the shaking does."],
          wrong: [["Its atoms go on shaking in the cold", "They calm down just as those of copper do. What stays is that zinc and copper sit side by side at random.", "one-part-only"], ["It has far fewer free electrons than copper", "Then it would conduct worse at all temperatures, but cooling would help it as much as copper.", "blames-electron"]],
          solution: ["Write the resistance as two parts: shaking, which goes away in the cold, and faults, which stay.", `In pure copper the faults make about 1 part in ${num(pure)}. So nearly everything goes away.`, `In brass cooling takes the resistance down to 1/${brass} of what it was, about ${num(100 / brass, 2)} percent. So this large part belongs to the faults.`],
          sense: "The number by which a wire gets better in the cold is really used to say how pure a metal is.",
          because: "Melt the brass and let it cool, or wait for years: the zinc atoms still sit at random. No cooling can put them in order.",
        };
      },
      (r) => {
        const up = r.pick(["higher", "lower"] as const), down = up === "higher" ? "lower" : "higher";
        return {
          question: `A piece of copper gets a few foreign atoms, at which an electron has a ${up} energy than at copper atoms. A second piece gets equally many of another kind, at which the energy is ${down} by the same amount. Which piece resists more in the cold?`,
          right: ["Both alike", "The share that is thrown back goes with F². The sign of F drops out."],
          wrong: [[up === "higher" ? "The one with the higher energy, for there the electrons must climb" : "The one with the higher energy, for there the electrons must climb over", "The electron is a wave. A dip in its way throws it back just as a bump does.", "little-ball"], [up === "higher" ? "The one with the lower energy, for there the electrons fall in and stay" : "The one with the lower energy, for there the electrons fall in", "To stay in the dip the electron would have to give energy away. A wave that comes along with an energy in the band goes past or back.", "little-ball"]],
          solution: ["The chance to be thrown back is F²/(F² + 4A² sin² kb).", `For the one kind F is above zero, for the other below. Squared they are the same.`, "So each foreign atom throws back the same share, and both pieces resist alike."],
          sense: "Light does this too. A thin crack in glass reflects, though the light in it is faster and not slower.",
          because: "Only where the row is uneven does anything come back. A step up and a step down are equally uneven.",
        };
      },
      (r) => {
        const x = r.pick([1, 2, 3]);
        return {
          question: `${x} in each hundred atoms of a copper wire ${x === 1 ? "is" : "are"} replaced by a foreign metal. At very low temperature, how does the resistance compare with a wire in which ${x === 1 ? "it is" : "they are"} 1 in ten thousand?`,
          right: [`Roughly ${x * 100} times as large`, "In the cold only the faults count. There are so many times more of them, and each one scatters by itself."],
          wrong: [["Nearly the same, for in both most atoms are copper", "The copper atoms do not scatter at all when they stand in an even pattern. Only the foreign ones do.", "little-ball"], [`Roughly ${x} percent larger`, "You compared the foreign atoms with all atoms. Compare them with the foreign atoms in the other wire.", "wrong-zero"]],
          solution: ["At very low temperature the shaking has died down, so only the foreign atoms are left.", "Each foreign atom throws back its own small share of the waves.", `${x} in a hundred is ${x * 100} in ten thousand, so there are ${x * 100} times more of them, and about as many times more resistance.`],
          sense: "So a tiny bit of dirt can spoil a very cold wire. At room temperature you would hardly notice the 1 in ten thousand, for there the shaking counts far more.",
          because: `An electron gets ${x * 100} times less far until it meets the next foreign atom. The current goes with how far it gets.`,
        };
      },
      {
        question: "Glass is a solid like copper, and its atoms stand just as close together. But they stand in no regular pattern. If one could put free electrons into glass, how would they get along?",
        right: ["Badly. They would be thrown off course every few atoms", "Without a pattern the parts of the wave do not keep step. Every place is like a foreign atom."],
        wrong: [["As well as in copper, for the atoms stand equally close", "The distance is not enough. What counts is that it goes on in the same way, step after step.", "one-part-only"], ["Better than in copper, for there are more gaps to slip through", "The electron needs no gaps. It needs an even row that hands it on.", "little-ball"]],
        solution: ["An electron glides only if each step is like the last: the same distance, the same link.", "In glass each step is a little different, and so is the energy at each atom.", "So everywhere a part of the wave is thrown off, and it soon runs in all directions."],
        sense: "Metals can be cooled so fast that they become a glass. They then resist many times more than the same metal as a crystal.",
        because: "Melt a metal and its resistance jumps up at the melting point, though the atoms are hardly farther apart than before. What was lost is the pattern.",
      },
    ],
    3: [
      (r) => {
        const [mixed, ordered] = r.pick([["half iron and half cobalt", "each iron atom has cobalt atoms as its nearest neighbors, and each cobalt atom iron atoms, through the whole crystal"], ["three parts of copper and one part of gold", "gold sits at every corner of a box and copper in the middle of each face, box after box"], ["half copper and half gold", "layers of copper and layers of gold follow each other"]] as const);
        return {
          question: `An alloy of ${mixed} can be made in two ways. One piece is cooled so fast that the atoms sit at random. The other is cooled very slowly, and then ${ordered}. Which one conducts better in the cold?`,
          right: ["The one with the order, by far", "It has a pattern that repeats, even if it is a more complicated one. A wave can glide through it."],
          wrong: [["Both alike, for they hold the same atoms in the same numbers", "The same atoms, but not the same pattern. And the pattern decides.", "one-part-only"], ["The one at random, for there the electrons find more ways through", "They look for no ways. In a random row every atom throws back a part of the wave.", "little-ball"]],
          solution: ["An electron is scattered by what breaks the pattern, and not by foreign atoms as such.", "In the ordered crystal the same group of atoms repeats again and again. There are bands and steady waves, as in a row of one kind.", "In the random one no step is like the last, so the wave is scattered all the time."],
          sense: "It has been measured. When copper and gold sort themselves out, the resistance falls to less than a half, although not one atom was added or taken away.",
          because: "Our whole derivation asked only that everything looks the same after one step. The step may as well be one that leads past two or four different atoms.",
        };
      },
      (r) => {
        const cold = r.pick([2, 3, 5]), warm = r.pick([15, 16, 17]);
        return {
          question: `A copper wire has a resistance of ${warm + cold} units at room temperature, and at 4 K still ${cold} units. A second wire of the same size has twice as many foreign atoms. What will it have at room temperature?`,
          right: [`${warm + 2 * cold} units`, `The shaking brings ${warm} units in both wires. The foreign atoms bring ${cold} in the first and ${2 * cold} in the second.`],
          wrong: [[`${2 * (warm + cold)} units`, "You doubled everything. The shaking is the same in both, for it depends on the temperature only.", "one-part-only"], [`${warm + cold} units, for at room temperature only the shaking counts`, "It counts most, but the foreign atoms are there as well, hot or cold.", "one-part-only"]],
          solution: [`At 4 K the shaking is gone. So ${cold} units belong to the foreign atoms.`, `At room temperature there are ${warm + cold} units, so the shaking brings ${warm + cold} − ${cold} = ${warm}.`, `In the second wire the foreign atoms bring 2 × ${cold} = ${2 * cold}, and the shaking brings ${warm} again.`, `Together that is ${warm + 2 * cold} units.`],
          sense: "This rule of adding the two parts was found by measuring, long before there was a theory of electron waves.",
          because: `Check it in the cold: there the second wire should have ${2 * cold} units, twice as many as the first. And on the way to room temperature both must gain the same ${warm}.`,
        };
      },
      (r) => {
        const [kind, mass1] = r.pick([["copper, which is a mixture of two kinds of atoms of different mass, but with the same charge in the nucleus", "copper"], ["silicon, which is a mixture of three kinds of atoms of different mass, but with the same charge in the nucleus", "silicon"]] as const);
        return {
          question: `Take natural ${kind}. The kinds are spread at random. Does this disorder scatter electrons as foreign atoms do?`,
          right: ["Hardly, for to an electron all these atoms look alike", "What the electron feels is the charge. With equal charge the energy at the atom is the same, so F is nearly zero."],
          wrong: [["Yes, for every disorder of the atoms scatters", "It has to be a disorder that the electron can notice. A nucleus that is only heavier holds an electron just as tightly.", "one-part-only"], ["Yes, for the heavier atoms stand in the way more", "Nothing stands in the way. What would scatter is a different energy at the atom, and there is none.", "little-ball"]],
          solution: ["A foreign atom scatters because the energy of the electron there differs by F.", "This energy comes from the electric pull of the nucleus and of the other electrons.", "Atoms with the same charge and a different mass pull the electron alike, so F is as good as zero.", "By F²/(F² + 4A² sin² kb) nothing is thrown back."],
          sense: `For the shaking it is not quite so. Heavier atoms swing more slowly, so sound and heat do notice the difference in ${mass1}.`,
          because: "If they did scatter, purest natural copper would keep a large resistance in the cold. It does not.",
        };
      },
      {
        question: "The measured resistance of a wire goes to zero when it is cooled only if two things are true of the wire. Which ones? (Leave superconductors aside.)",
        right: ["Every atom is of the right kind, and every one is at its right place", "Then nothing breaks the pattern once the shaking is over."],
        wrong: [["It is very thick, and it has very many free electrons", "That makes the resistance small, but not zero. As long as something scatters, some is left.", "blames-electron"], ["Its atoms are small, and they stand far apart", "Room between the atoms is not what an electron needs. An even row is enough, however dense.", "little-ball"]],
        solution: ["The part of the resistance that comes from shaking goes away in the cold.", "What stays comes from everything that breaks the pattern for good: foreign atoms, gaps, borders between grains.", "So for zero there must be no foreign atom and no atom out of place."],
        sense: "No real wire is so perfect. The best ones conduct more than ten thousand times better at 4 K than in a warm room.",
        because: "Take a perfect crystal and change one single atom, and by the formula some waves are thrown back. So even one fault is too much for zero.",
      },
    ],
  }),
};

const oddAtom: Idea = {
  id: "odd-atom", name: "One odd atom in the way",
  spot: "A wave in a row meets an atom whose energy differs by F, and the question is how much is thrown back or goes on.",
  teach: [
    "Tie a thick rope to a thin one and send a jerk along. At the knot a part of it comes back. Nothing at the knot has hit the jerk. It is only that the row goes on differently there. An odd atom in a crystal is such a knot.",
    "Two things fight over the electron. The odd atom holds it differently, by F. The links want to carry it on, and how strongly they do so is 2A sin kb, which is nothing else than how fast the lump runs, up to a fixed number. Fast electrons get past. Slow ones, at the bottom and at the top of the band, are turned back.",
    "Make a right triangle with the short sides F and 2A sin kb. The square of the long side is everything. The square on F is the share that comes back, and the square on the other side is the share that goes on. That is why the two always make 1.",
    "So the sign of F plays no part. A dip in the way turns back just as much as a bump.",
  ],
  see: {
    demo: { plot: "oddatom" },
    guess: "Set the oddness to 1 and look in the middle, at 1.5: how much comes back? Then go to 0.3, where the electron is slow. Will more come back, or less? At last make the atom hardly odd at all, 0.1, and go to the very edge, 0.1.",
    saw: "In the middle 20 percent come back, and at 0.3 it is 74. At the edge even an oddness of 0.1 throws back 20 percent. A slow electron notices the smallest fault.",
  },
  plan: [
    "Find F, the difference of the energy at the odd atom, and square it.",
    "Find 2A sin kb and square it. Do not forget the 2.",
    "Back: F² over the sum of both squares. On: the other square over the same sum.",
    "Check: with F = 0 nothing comes back, and at sin kb = 0 everything does.",
  ],
  say: {
    ask: "Why does an atom that holds the electron more tightly throw it back? One would think it pulls the electron in.",
    points: ["The electron is a wave and not a ball", "A wave is thrown back wherever its row goes on differently", "It does not matter whether the odd atom is higher or lower, only by how much", "In the formula F stands squared"],
    model: "A ball would speed up over a dip and roll on. But the electron is a wave, and a wave comes back in part from every place where the row changes. The odd atom answers differently to its neighbors than the others do, and so the parts of the wave no longer cancel on the way back. Whether it is lower or higher makes no difference. In the formula only F squared counts.",
  },
  step: "From arrows to chances",
  before: { lesson: "refractive-index", what: "that a wave is partly turned back where its path changes" },
  make: (r, level): Made | null => {
    const A = r.pick([0.05, 0.1, 0.2, 0.4, 0.5, 0.8, 1, 1.2, 1.5, 2]), who = r.pick(A < 0.3 ? ["An electron in a chain of molecules", "An exciton in a row of molecules"] : ["An electron in a row of atoms", "An electron in a row of copper atoms", "An electron in a chain of carbon atoms"]), odd = r.pick(A < 0.3 ? ["a foreign molecule", "an odd place"] : ["a foreign atom", "an odd place", "a fault"]);
    const triangle = (F: number, C: number, on: boolean) => 100 * (on ? C * C : F * F) / (F * F + C * C);
    const misses = (F: number, sin: number, on: boolean) => {
      const C = 2 * A * sin;
      return [
        { value: triangle(F, C, !on), why: `That is the share that ${on ? "is thrown back" : "goes on"}. The two together make 100 percent.`, mistake: "stopped-early" },
        { value: triangle(F, C / 2, on), why: "The 2 is missing. The odd place has a neighbor on each side, so it is 2A.", mistake: "one-part-only", work: [`${num(on ? (C * C) / 4 : F * F)} / (${num(F * F)} + ${num((C * C) / 4)}) = ${num(triangle(F, C / 2, on) / 100)}`] },
        { value: (100 * (on ? C : F)) / (F + C), why: "The squares are missing. The shares are the squares of the two short sides.", mistake: "not-squared", work: [`${num(on ? C : F)} / (${num(F)} + ${num(C)}) = ${num((on ? C : F) / (F + C))}`] },
        ...(sin < 0.97 ? [{ value: triangle(F, 2 * A, on), why: "You left out the sine. It is 1 only in the middle of the band.", mistake: "one-part-only", work: [`${num(on ? 4 * A * A : F * F)} / (${num(F * F)} + ${num(4 * A * A)}) = ${num(triangle(F, 2 * A, on) / 100)}`] }] : []),
      ];
    };
    if (level === 1) {
      const F = round(A * r.pick([0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 4]), 5), on = r.chance(0.35), low = r.chance(0.4), value = triangle(F, 2 * A, on);
      if (value < 1 || value > 99 || F > 5) return null;
      return {
        question: `${who} is in the middle of its band, where sin kb = 1. The link A is ${num(A)} eV. It meets ${odd} where its energy is ${num(F)} eV ${low ? "lower" : "higher"}. What share of such waves ${on ? "goes on" : "is thrown back"}, in percent?`,
        right: { value, why: `F² = ${num(F * F)} and 4A² = ${num(4 * A * A)}. So it is ${num(on ? 4 * A * A : F * F)} / ${under(F * F + 4 * A * A)} = ${num(value / 100)}.` },
        wrong: misses(F, 1, on),
        typed: { unit: "%", hint: "Back: F² / (F² + 4A² sin² kb). The rest goes on." },
        solution: [`The two short sides are F = ${num(F)} and 2A sin kb = 2 × ${num(A)} × 1 = ${num(2 * A)}.`, `Their squares are ${num(F * F)} and ${num(4 * A * A)}, together ${num(F * F + 4 * A * A)}.`, `${on ? "What goes on belongs to the links" : "What comes back belongs to F"}: ${num(on ? 4 * A * A : F * F)} / ${under(F * F + 4 * A * A)} = ${num(value / 100)}, so ${num(value)}%.`],
        sense: `${F < 2 * A ? "F is smaller than 2A, so more than half goes on" : F === 2 * A ? "F is just as large as 2A, so it is half and half" : "F is larger than 2A, so more than half comes back"}.${low ? " That the place is lower and not higher makes no difference." : ""}`,
        proof: () => { const back = thrownBack(A, low ? -F : F, 90); return 100 * (on ? 1 - back : back); },
      };
    }
    if (level === 2) {
      const degrees = r.pick([10, 15, 20, 30, 40, 45, 50, 60, 70, 110, 120, 135, 150, 160, 165]), sin = Math.sin(degrees * RAD), F = round(A * r.pick([0.2, 0.3, 0.5, 0.75, 1, 1.5, 2]), 5), on = r.chance(0.35), C = 2 * A * sin, value = triangle(F, C, on);
      if (value < 2 || value > 98) return null;
      return {
        question: `${who} is a wave whose hand turns by ${degrees}° from each place to the next. The link A is ${num(A)} eV. It meets ${odd} where its energy differs by ${num(F)} eV. What is the chance that it ${on ? "goes on" : "is thrown back"}, in percent? (sin ${degrees}° = ${num(sin)}.)`,
        right: { value, why: `F² = ${num(F * F)}, and (2 × ${num(A)} × ${num(sin)})² = ${num(C * C)}. So it is ${num(on ? C * C : F * F)} / ${under(F * F + C * C)} = ${num(value / 100)}.` },
        wrong: misses(F, sin, on),
        typed: { unit: "%", hint: "Two short sides: F, and 2A sin kb. Square both. Which of them belongs to what is asked?" },
        solution: [`One short side is F = ${num(F)}, squared ${num(F * F)}.`, `The other one is 2A sin kb = 2 × ${num(A)} × ${num(sin)} = ${num(C)}, squared ${num(C * C)}.`, `Together that is ${num(F * F + C * C)}.`, `${on ? "It goes on" : "It is thrown back"} with the chance ${num(on ? C * C : F * F)} / ${under(F * F + C * C)} = ${num(value / 100)}, so ${num(value)}%.`],
        sense: sin < 0.55 ? "Close to an edge of the band the waves are slow, so a fault turns back much more than in the middle." : "Not far from the middle of the band the waves are fast, so they get past more easily.",
        proof: () => { const back = thrownBack(A, F, degrees); return 100 * (on ? 1 - back : back); },
      };
    }
    if (r.chance(0.5)) {
      const back = r.pick([2, 5, 10, 20, 30, 40, 50, 60, 75, 80, 90]), F = 2 * A * Math.sqrt(back / (100 - back));
      if (F > 5) return null;
      return {
        question: `Waves are sent through a row with a link of ${num(A)} eV, in which there is a single odd place. In the middle of the band, where sin kb = 1, ${back}% of them come back. By how much does the energy at the odd place differ from the others, in eV?`,
        right: { value: F, why: `Back to on is as ${back} to ${100 - back}, and that is F² to 4A². So F = 2 × ${num(A)} × √(${back}/${100 - back}) = ${num(F)}.` },
        wrong: [
          { value: (2 * A * back) / (100 - back), why: "The root is missing. The shares go with the squares of F and of 2A.", mistake: "not-squared", work: [`2 × ${num(A)} × ${back} / ${100 - back} = ${num((2 * A * back) / (100 - back))}`] },
          { value: 2 * A * Math.sqrt(back / 100), why: "You compared what comes back with everything. F² compared with 4A² is what comes back compared with what goes on.", mistake: "wrong-zero", work: [`2 × ${num(A)} × √${num(back / 100)} = ${num(2 * A * Math.sqrt(back / 100))}`] },
          { value: F / 2, why: "The 2 in 2A was left out.", mistake: "one-part-only", work: [`${num(A)} × √(${back}/${100 - back}) = ${num(F / 2)}`] },
          { value: (4 * A * A) / F, why: "The two shares are swapped. The part that comes back belongs to F.", mistake: "upside-down", work: [`2 × ${num(A)} × √(${100 - back}/${back}) = ${num((4 * A * A) / F)}`] },
        ],
        typed: { unit: "eV", hint: "What comes back to what goes on is as F² to (2A)². So find that ratio, and take the root." },
        solution: [`${back}% come back and ${100 - back}% go on. The one belongs to F², the other to 4A² sin² kb = 4A².`, `So F² / (2A)² = ${back} / ${100 - back} = ${num(back / (100 - back))}.`, `Take the root: F / 2A = ${num(Math.sqrt(back / (100 - back)))}.`, `F = ${num(Math.sqrt(back / (100 - back)))} × 2 × ${num(A)} = ${num(F)} eV.`],
        sense: "Whether the place is higher or lower cannot be seen from this. Only the square of F shows up in what comes back.",
        proof: () => solve((f) => 100 * thrownBack(A, f, 90) - back, 1e-4, 40 * A),
      };
    }
    const part = r.pick([-0.95, -0.9, -0.8, -0.6, -0.4, 0.3, 0.5, 0.7, 0.85, 0.95]), E = round(2 * A * part, 3), F = round(A * r.pick([0.3, 0.5, 0.8, 1, 1.5, 2]), 3), C2 = 4 * A * A - E * E, value = (100 * F * F) / (F * F + C2), degrees = Math.acos(-E / (2 * A)) / RAD;
    return {
      question: `${who} has an energy ${num(Math.abs(E))} eV ${side(E)} the middle E₀ of its band. The link A is ${num(A)} eV. It meets ${odd} where its energy differs by ${num(F)} eV. What is the chance that it is thrown back, in percent?`,
      right: { value, why: `From the energy cos kb = ${num(-E / (2 * A))}, so 4A² sin² kb = 4A² − (E − E₀)² = ${num(C2)}. And ${num(F * F)} / (${num(F * F)} + ${num(C2)}) = ${num(value / 100)}.` },
      wrong: [
        { value: triangle(F, 2 * A, false), why: "You took sin kb = 1. That is so only at the energy E₀. This wave is slower.", mistake: "one-part-only", work: [`${num(F * F)} / (${num(F * F)} + ${num(4 * A * A)}) = ${num(triangle(F, 2 * A, false) / 100)}`] },
        { value: (100 * F * F) / (F * F + E * E), why: "You put the energy where the speed belongs. How high it is in the band and how steep the band is there are two things.", mistake: "height-for-slope", work: [`${num(F * F)} / (${num(F * F)} + ${num(E * E)}) = ${num((F * F) / (F * F + E * E))}`] },
        { value: 100 - value, why: "That is the chance that it goes on.", mistake: "stopped-early" },
        { value: (100 * F) / (F + Math.sqrt(C2)), why: "The squares are missing. The shares are the squares of the two short sides.", mistake: "not-squared" },
      ],
      typed: { unit: "%", hint: "First find cos kb from the energy. Then sin² kb = 1 − cos² kb." },
      solution: [`E − E₀ = −2A cos kb, so cos kb = ${num(-E)} / ${num(2 * A)} = ${num(-E / (2 * A))}.`, `sin² kb = 1 − cos² kb = ${num(1 - (E / (2 * A)) ** 2)}.`, `So 4A² sin² kb = ${num(4 * A * A)} × ${num(1 - (E / (2 * A)) ** 2)} = ${num(C2)}. F² is ${num(F * F)}.`, `The chance is ${num(F * F)} / (${num(F * F)} + ${num(C2)}) = ${num(value / 100)}, so ${num(value)}%.`],
      sense: Math.abs(part) > 0.75 ? "This energy is close to an edge of the band, so the wave is slow, and much is thrown back." : "This energy is not far from the middle of the band, so the wave is fast.",
      proof: () => 100 * thrownBack(A, F, degrees),
    };
  },
};

/** A long side, with more digits when something nearly as large is taken away from it. */
const sharp = (long: number, ...less: number[]) => num(long, Math.min(...less.map((n) => long - n)) < 0.4 * long ? 5 : 3);

const caught: Idea = {
  id: "caught", name: "Caught by a low atom",
  spot: "One atom is lower (or higher) by F, and the question asks for the energy of a trapped electron, or how it is spread. Or it is about what scattering tells of binding.",
  teach: [
    "A dog on a wide lawn, and in one place there is a warm stone. If the dog lies on the stone, it is warm, but it hates to keep still. If it runs about, it is happy, but cold most of the time. It will settle for something in between: staying near the stone, with small rounds. The electron at a low atom does just this.",
    "The two things that it wants are the F of the odd atom and the 2A that it wins by being spread out. It cannot have both in full. They are the short sides of a right triangle, and what it gets is the long side, √(4A² + F²), counted down from E₀.",
    "But 2A of this it would have anyway, at the bottom of the band, without any odd atom. So what really holds it is only the difference: √(4A² + F²) − 2A. For a small F this is very little, about F²/4A.",
    "How is it spread? From atom to atom the amplitude shrinks by the same factor. And here is a surprise: the formula for what an odd atom throws back holds the trapped state as well. The same F stands in both. So who has measured the scattering knows the trap.",
  ],
  see: {
    demo: { plot: "trapped" },
    guess: "Set the odd atom lower by 1.5, counted in links. How much of the electron is on it, and how far is it below the band? Then take 0.5, a third of that. Will the electron be held a third as strongly?",
    saw: "At 1.5 it is there 60 percent of the time and held by 0.50 A. At 0.5 it is there only 24 percent, and held by 0.06 A, an eighth as much. A shallow dip holds it far more weakly than in proportion.",
  },
  plan: [
    "Square 2A and square F, add them, and take the root.",
    "That is how far the trapped state lies below E₀ (or above it, if the odd atom is higher).",
    "Counted from the edge of the band, take 2A away.",
    "The share on the odd atom is F divided by that root.",
    "From atom to atom the amplitude shrinks by (root − F) / 2A.",
  ],
  say: {
    ask: "An atom that is lower by 1.5 eV holds an electron by only half an electronvolt. Where has the rest gone?",
    points: ["To gain from the odd atom the electron has to be there", "It is there only a part of the time, for it also leaks to the neighbors", "Being crowded together costs a part of what it won by spreading over the whole row", "The compromise is the long side of a triangle, less 2A"],
    model: "The electron would win the full 1.5 only if it sat on the odd atom all the time. But then it would have to give up what it gains by being spread out, and that is more. So it makes a compromise and is on the odd atom sixty percent of the time. That brings 0.9. Of this it pays 0.4 for being crowded together, and half an electronvolt is left.",
  },
  step: "Below the band",
  before: { lesson: "time-and-amplitudes", what: "waves that fade away where the energy is too low to run" },
  make: (r, level): Made | null => {
    const A = r.pick([0.2, 0.4, 0.5, 0.75, 1, 1.25, 1.5, 2]), F = round(A * r.pick([0.4, 0.5, 0.75, 1, 1.5, 2, 2.5, 3, 4]), 5), root = Math.hypot(2 * A, F), rootText = sharp(root, 2 * A, F), what = r.pick(["a row of atoms", "a chain of carbon atoms", "a row of atoms on a surface", "a crystal, along one row of its atoms,"]);
    if (F > 5) return null;
    if (level === 1) {
      const from = r.chance(0.65), value = from ? root - 2 * A : root;
      return {
        question: `In ${what} the link A is ${num(A)} eV. At one place the energy is lower by ${num(F)} eV, and an electron is caught there. How far below ${from ? "the bottom of the band" : "the middle of the band, E₀,"} is its energy, in eV?`,
        right: { value, why: `The long side is √(${num(2 * A)}² + ${num(F)}²) = ${rootText}. That is counted from E₀.${from ? ` The bottom of the band is ${num(2 * A)} lower already, so ${num(value)} are left.` : ""}` },
        wrong: from
          ? [
              { value: root, why: "That is counted from E₀, the middle of the band. The bottom is 2A lower.", mistake: "wrong-zero", work: [`√(${num(4 * A * A)} + ${num(F * F)}) = ${rootText}`] },
              { value: F, why: "It would win all of F only if it were on the odd atom all the time. But it leaks to the neighbors, and being held together costs something.", mistake: "adds-plainly", work: [`2A + F − 2A = ${num(F)}`] },
              { value: Math.hypot(A, F) - A, why: "The 2 is missing. An electron in a row has two neighbors, so the band reaches 2A down.", mistake: "one-part-only", work: [`√(${num(A * A)} + ${num(F * F)}) − ${num(A)} = ${num(Math.hypot(A, F) - A)}`] },
            ]
          : [
              { value: root - 2 * A, why: "That is counted from the bottom of the band. E₀ is 2A higher.", mistake: "wrong-zero", work: [`${rootText} − ${num(2 * A)} = ${num(root - 2 * A)}`] },
              { value: 2 * A + F, why: "It cannot win both in full. 2A and F are the short sides of a triangle.", mistake: "adds-plainly", work: [`${num(2 * A)} + ${num(F)} = ${num(2 * A + F)}`] },
              { value: root * root, why: "That is the square of the long side. The root is still missing.", mistake: "stopped-early", work: [`${num(4 * A * A)} + ${num(F * F)} = ${num(root * root)}`] },
            ],
        typed: { unit: "eV", hint: `The trapped state lies √(4A² + F²) below E₀.${from ? " And where is the bottom of the band?" : ""}` },
        solution: [`2A = ${num(2 * A)} and F = ${num(F)} are the short sides of a right triangle.`, `The long side is √(${num(4 * A * A)} + ${num(F * F)}) = ${rootText} eV. That is how far the state lies below E₀.`, ...(from ? [`The bottom of the band lies ${num(2 * A)} eV below E₀.`, `From there it is ${rootText} − ${num(2 * A)} = ${num(value)} eV.`] : [])],
        sense: from ? `Less than F = ${num(F)}, as it has to be: the electron cannot be on the odd atom all the time.` : `More than 2A = ${num(2 * A)}, so it is below the band, and less than the plain sum ${num(2 * A + F)}.`,
        proof: () => -lowest(A, F).energy - (from ? 2 * A : 0),
      };
    }
    if (level === 2) {
      const kind = r.pick(["share", "above", "factor"] as const), factor = (root - F) / (2 * A);
      if (kind === "above") {
        const edge = r.chance(0.5), value = edge ? root - 2 * A : root;
        return {
          question: `In ${what} the link A is ${num(A)} eV. At one place the energy is higher by ${num(F)} eV than at the others. Is there a state that stays around it? How far above ${edge ? "the top of the band" : "the middle of the band, E₀,"} does it lie, in eV?`,
          right: { value, why: `There is one, with neighbors that point opposite ways. It lies √(4A² + F²) = ${rootText} above E₀.${edge ? ` The top of the band is at ${num(2 * A)}, so ${num(value)} are left.` : ""}` },
          wrong: [
            { value: edge ? root : root - 2 * A, why: edge ? "That is counted from E₀. The top of the band is 2A higher." : "That is counted from the top of the band. E₀ is 2A lower.", mistake: "wrong-zero" },
            { value: edge ? F : 2 * A + F, why: "It cannot get both in full. 2A and F are the short sides of a triangle.", mistake: "adds-plainly" },
            { value: edge ? root + 2 * A : root + F, why: edge ? "You counted from the bottom of the band. Its top is the nearer edge." : "F is in the root already. It counts only once.", mistake: edge ? "wrong-zero" : "one-part-only" },
          ],
          typed: { unit: "eV", hint: "The state lies outside the band, now on the upper side. The same triangle as for a low atom." },
          solution: ["Around a high atom there is a state too. In it each arrow is opposite to its neighbors, as at the top of the band, and they fade with the distance.", `Its energy is E₀ + √(4A² + F²) = E₀ + √(${num(4 * A * A)} + ${num(F * F)}) = E₀ + ${rootText}.`, edge ? `The top of the band is at E₀ + ${num(2 * A)}. So it lies ${rootText} − ${num(2 * A)} = ${num(value)} eV above it.` : `That is above the top of the band, which lies at E₀ + ${num(2 * A)}.`],
          sense: "An electron there cannot get away, though it has more energy than all the waves of the band. There is no wave with this energy on which it could run.",
          // Turn every second arrow around, and the high atom becomes a low one.
          proof: () => -lowest(A, F).energy - (edge ? 2 * A : 0),
        };
      }
      const share = kind === "share", value = share ? (100 * F) / root : 100 * factor * factor;
      return {
        question: `In ${what} the link A is ${num(A)} eV. One place is lower by ${num(F)} eV and has caught an electron. ${share ? "How much of the time is the electron on this place, in percent?" : "How likely is it to find it on the next place to the right, for every 100 times that it is found on the low place itself?"}`,
        right: { value, why: share ? `The share is F / √(4A² + F²) = ${num(F)} / ${rootText} = ${num(F / root)}.` : `From one place to the next the amplitude shrinks by (${rootText} − ${num(F)}) / ${num(2 * A)} = ${num(factor)}. The chance goes with its square, ${num(factor * factor)}.` },
        wrong: share
          ? [
              { value: (100 * F * F) / (root * root), why: "One square too many. The share is F over the long side, both as they are.", mistake: "not-squared", work: [`${num(F * F)} / ${num(root * root)} = ${num((F * F) / (root * root))}`] },
              { value: (100 * F) / (2 * A + F), why: "You added 2A and F plainly. Below the line belongs the long side of the triangle.", mistake: "adds-plainly", work: [`${num(F)} / ${num(2 * A + F)} = ${num(F / (2 * A + F))}`] },
              { value: 100 - (100 * F) / root, why: "That is how much of the time it is on all the other places together.", mistake: "stopped-early" },
              { value: 100, why: "It leaks to the neighbors here as well. It would stay all the time only if there were no link.", mistake: "little-ball" },
            ]
          : [
              { value: 100 * factor, why: "That is the amplitude. Square it to get the chance.", mistake: "not-squared", work: [`(${rootText} − ${num(F)}) / ${num(2 * A)} = ${num(factor)}`] },
              { value: 200 * factor * factor, why: "You counted both neighbors. The question asks for the right one only.", mistake: "stopped-early" },
              { value: (100 * F) / root, why: "That is how much of the time it is on the low place itself.", mistake: "stopped-early", work: [`${num(F)} / ${rootText} = ${num(F / root)}`] },
            ],
        typed: { unit: share ? "%" : "times", hint: share ? "The share is F over the long side of the triangle with the short sides 2A and F." : "At the low place the rule says E = E₀ − F − 2A × (factor). And E is known: √(4A² + F²) below E₀." },
        solution: share
          ? [`The trapped state lies √(4A² + F²) = √(${num(4 * A * A)} + ${num(F * F)}) = ${rootText} below E₀.`, "From place to place the chances shrink by one fixed factor. Added up over the whole row, they give the share of the low place: F / √(4A² + F²).", `That is ${num(F)} / ${rootText} = ${num(F / root)}.`, `So it is there ${num(value)}% of the time.`]
          : [`The energy is √(4A² + F²) = ${rootText} below E₀.`, `At the low place the rule says: its own ${num(F)}, and from the two neighbors 2A × (factor), together ${rootText}.`, `So the factor is (${rootText} − ${num(F)}) / ${num(2 * A)} = ${num(factor)}. By this the amplitude shrinks from place to place.`, `The chance goes with the square: ${num(factor)}² = ${num(factor * factor)}. So ${num(value)} times for every 100.`],
        sense: share ? (value > 75 ? "The place is low compared with 2A, so the electron sits there most of the time." : value > 50 ? "F and 2A are not far apart in size, so the electron is there more often than not, but it also leaks out to the neighbors." : "The place is not very low compared with 2A, so the electron is more often on the other places than on this one.") : "At the place after that it is the same factor once more, and so on. The electron is held in a small region.",
        proof: () => { const { energy, share: s } = lowest(A, F); if (share) return 100 * s; const x = (-energy - F) / (2 * A); return 100 * x * x; },
      };
    }
    if (r.chance(0.55)) {
      const back = r.pick([4, 5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80]), f = 2 * A * Math.sqrt(back / (100 - back)), long = Math.hypot(2 * A, f), longText = sharp(long, 2 * A), value = long - 2 * A;
      const holds = (g: number) => { const all = Math.hypot(2 * A, g); return `√(${num(4 * A * A)} + ${num(g * g)}) − ${num(2 * A)} = ${num(all - 2 * A)}`; };
      if (f > 5) return null;
      return {
        question: `Nobody has ever seen an electron caught at a certain low place in ${what.replace(/,$/, "")}. But it has been measured how the place scatters waves: in the middle of the band, where sin kb = 1, it throws ${back}% of them back. The link A is ${num(A)} eV. How strongly would the place hold an electron, counted from the bottom of the band, in eV?`,
        right: { value, why: `The scattering gives F: F² / 4A² = ${back}/${100 - back}, so F = ${num(f)}. The same F gives the trap: √(4A² + F²) − 2A = ${num(value)}.` },
        wrong: [
          { value: f, why: "That is F, how much lower the place is. The electron wins less, for it cannot be there all the time.", mistake: "stopped-early", work: [`2 × ${num(A)} × √(${back}/${100 - back}) = ${num(f)}`] },
          { value: long, why: "That is counted from E₀. The bottom of the band is 2A lower.", mistake: "wrong-zero", work: [`√(${num(4 * A * A)} + ${num(f * f)}) = ${longText}`] },
          { value: Math.hypot(2 * A, 2 * A * Math.sqrt(back / 100)) - 2 * A, why: "You compared what comes back with everything. F² compared with 4A² is what comes back compared with what goes on.", mistake: "wrong-zero", work: [`F = 2 × ${num(A)} × √${num(back / 100)} = ${num(2 * A * Math.sqrt(back / 100))}`, holds(2 * A * Math.sqrt(back / 100))] },
          { value: Math.hypot(2 * A, (2 * A * back) / (100 - back)) - 2 * A, why: "The shares go with the squares. Take the root to find F.", mistake: "not-squared", work: [`F = 2 × ${num(A)} × ${back}/${100 - back} = ${num((2 * A * back) / (100 - back))}`, holds((2 * A * back) / (100 - back))] },
        ],
        typed: { unit: "eV", hint: "Two steps. The share that comes back gives F. And F gives the trapped state." },
        solution: [`What comes back to what goes on is as F² to 4A²: ${back} to ${100 - back}.`, `So F = 2A × √(${back}/${100 - back}) = ${num(2 * A)} × ${num(Math.sqrt(back / (100 - back)))} = ${num(f)} eV.`, `The trapped state lies √(4A² + F²) = √(${num(4 * A * A)} + ${num(f * f)}) = ${longText} eV below E₀.`, `The bottom of the band is ${num(2 * A)} eV below E₀. So the electron is held by ${longText} − ${num(2 * A)} = ${num(value)} eV.`],
        sense: "Nothing about a caught electron was measured, and yet we know how strongly it is held. In this way the scattering of neutrons by protons tells of the nucleus of heavy hydrogen.",
        proof: () => { const found = solve((x) => 100 * thrownBack(A, x, 90) - back, 1e-4, 40 * A); return -lowest(A, found, 161).energy - 2 * A; },
      };
    }
    const hold = round(A * r.pick([0.25, 0.4, 0.5, 0.75, 1, 1.5, 2]), 3), total = 2 * A + hold, need = Math.sqrt(total * total - 4 * A * A);
    if (need > 5) return null;
    return {
      question: `In ${what} the link A is ${num(A)} eV. One foreign place has caught an electron, and light must bring at least ${num(hold)} eV to lift it out into the band. By how much is the energy at the foreign place lower than at the others, in eV?`,
      right: { value: need, why: `The state lies ${num(2 * A)} + ${num(hold)} = ${num(total)} below E₀, and that is the long side. So F = √(${num(total)}² − ${num(2 * A)}²) = ${num(need)}.` },
      wrong: [
        { value: hold, why: "That is how strongly the electron is held. The place must be lower than that, for the electron is there only a part of the time.", mistake: "adds-plainly", work: [`F = ${num(hold)}`] },
        { value: total, why: "That is how far the state lies below E₀. It is the long side of the triangle, and F is a short one.", mistake: "stopped-early", work: [`${num(2 * A)} + ${num(hold)} = ${num(total)}`] },
        { value: Math.hypot(total, 2 * A), why: "The long side is known here. So the squares have to be subtracted and not added.", mistake: "lost-direction", work: [`√(${num(total * total)} + ${num(4 * A * A)}) = ${num(Math.hypot(total, 2 * A))}`] },
        { value: Math.sqrt((A + hold) ** 2 - A * A), why: "The bottom of the band is 2A below E₀, and not A.", mistake: "one-part-only", work: [`√(${num((A + hold) ** 2)} − ${num(A * A)}) = ${num(Math.sqrt((A + hold) ** 2 - A * A))}`] },
      ],
      typed: { unit: "eV", hint: "To be free the electron needs an energy in the band, at least that of its bottom. So how far below E₀ is the trapped state?" },
      solution: [`The lowest energy at which it can run is the bottom of the band, ${num(2 * A)} eV below E₀.`, `So the trapped state is ${num(2 * A)} + ${num(hold)} = ${num(total)} eV below E₀.`, `This is √(4A² + F²). Square it: ${num(total * total)} = ${num(4 * A * A)} + F².`, `F² = ${num(total * total - 4 * A * A)}, and F = ${num(need)} eV.`],
      sense: `The place is ${num(need / hold, 2)} times lower than what holds the electron. The weaker it is held, the larger this factor gets.`,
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
        { value: 1, why: "That is only from the middle to one edge, or the splitting of a pair of atoms. In a row there are 2A on each side of E₀.", mistake: "wrong-zero", work: ["2 × 0.5 = 1 eV"] },
        { value: 0.5, why: "0.5 eV is the link to one neighbor. The band reaches 2A to each side.", mistake: "one-part-only", work: ["A = 0.5 eV"] },
        { value: 4, why: "The two neighbors are in the 2A already. From −2A to +2A it is 4A, and not 8A.", mistake: "one-part-only", work: ["8 × 0.5 = 4 eV"] },
      ],
      solution: ["The lowest energy is E₀ − 2A = E₀ − 1 eV. There all the hands agree.", "The highest is E₀ + 2A = E₀ + 1 eV. There each hand is opposite to its neighbors.", "From the one to the other it is 4A = 4 × 0.5 = 2 eV."],
      sense: "The place of the middle, E₀, does not come into it. It moves the whole band up or down and leaves its width alone.",
    },
    // What is an energy band?
    "1jq9ql8": {
      idea: "band", level: 1, options: [null, { mistake: "asks-for-place" }, { mistake: "little-ball" }],
      solution: ["In a single atom the electron has sharp levels.", "In a row it can leak from atom to atom, so its states are waves over the whole row.", "Each wave has another energy, E₀ − 2A cos kb, and since a cosine lies between −1 and 1, they fill a range.", "This range of energies is the band."],
      sense: "It is measured in electronvolts. A layer of atoms would be measured in nanometers.",
    },
    // From one atom to the next, the hand of a wave makes three quarters of a turn forward.
    "1rohbnt": {
      idea: "waves", level: 1, options: [{ mistake: "whole-turns", work: ["270° one way, 270° the other way"] }, { mistake: "whole-turns" }, null],
      solution: ["Three quarters of a turn are 270°.", "A full turn of 360° cannot be seen at the atoms, for there is nothing in between that could watch it.", "270° − 360° = −90°. So at every atom the hand points as if it had turned a quarter backward each time.", "Lay it out, beginning with a hand that points up: up, right, down, left, for both of them."],
      sense: "Four atoms make a full turn, so this wave is four atoms long, and it runs to the left.",
    },
    // For a free electron ħ²/m is 0.0762 eV nm². In a row with b = 0.3 nm the link is A = 1 eV.
    "1afcxyp": {
      idea: "mass", level: 1,
      typed: [
        { value: 0.127, why: "The distance has to be squared. It stands inside the square of kb.", mistake: "not-squared", work: ["0.0762 / (2 × 1 × 0.3) = 0.127"] },
        { value: 0.847, why: "The 2 is missing. For a free particle the energy is ħ²k² over twice the mass.", mistake: "one-part-only", work: ["0.0762 / 0.09 = 0.847"] },
        { value: 2.36, why: "The fraction is turned over. A larger link must make the electron lighter.", mistake: "upside-down", work: ["0.18 / 0.0762 = 2.36"] },
        { value: 0.18, why: "That is only what belongs below the line. Divide 0.0762 by it.", mistake: "stopped-early", work: ["2 × 1 × 0.09 = 0.18"] },
      ],
      solution: ["Near the bottom of the band the energy is A b² k² above the lowest point. A free particle has ħ²k²/(2m).", "If the two are to be equal, the mass must be m* = ħ²/(2A b²). Compared with m that is 0.0762/(2A b²).", "b² = 0.3 × 0.3 = 0.09, and 2 × 1 × 0.09 = 0.18.", "0.0762 / 0.18 = 0.423."],
      sense: "Less than 1, so it is easier to push than in empty space. With 1 eV the link is large, and the electron passes easily from atom to atom.",
    },
    // An electron sits right at the top of the band, at kb = π, and stands still.
    "16kownn": {
      idea: "push", level: 2, options: [{ mistake: "always-forward" }, null, { mistake: "still-means-stays" }],
      solution: ["The push goes on, so k grows. From exactly half a turn, kb gets a little larger, say 190° instead of 180°.", "190° forward is the same as 170° backward, for a full turn cannot be seen.", "A hand that turns backward belongs to a wave that runs to the left. So the electron sets off to the left.", "The slope says the same: just past the top the energy curve falls."],
      sense: "Pushed to the right and moving off to the left: that is what a thing with a negative mass would do.",
    },
    // Take a crystal made of sheets. Within a sheet the atoms are 0.3 nm apart and the link is 1 eV.
    "1yg7ygw": {
      idea: "mass", level: 2,
      typed: [
        { value: 50, why: "You compared only the links. The distances differ too, and a longer step makes the electron lighter.", mistake: "one-part-only", work: ["1 / 0.02 = 50"] },
        { value: 25, why: "The distances have to be squared.", mistake: "not-squared", work: ["(1 × 0.3) / (0.02 × 0.6) = 25"] },
        { value: 0.08, why: "The fraction is turned over. Across the sheets the electron hops with difficulty, so there it is heavier.", mistake: "upside-down", work: ["0.0072 / 0.09 = 0.08"] },
        { value: 200, why: "The distances went in the wrong way around. A longer step makes the electron lighter in that direction, not heavier.", mistake: "upside-down", work: ["50 × 0.36 / 0.09 = 200"] },
      ],
      solution: ["In each direction the mass is ħ²/(2 × link × distance²). The ħ² and the 2 are the same for both.", "Along a sheet: 1 × 0.3² = 0.09. Across: 0.02 × 0.6² = 0.0072.", "The mass goes as 1 over these numbers. So across it is 0.09 / 0.0072 = 12.5 times larger."],
      sense: "The link alone would make it 50 times heavier. The longer step across, twice as long and squared, brings back a factor of 4.",
    },
    // An exciton arrives at the end of a crystal. What has been carried there?
    "1hc8kvu": {
      idea: "travels", level: 1, options: [{ mistake: "charge-travels" }, null, { mistake: "charge-travels" }],
      solution: ["Pick an atom in the middle and follow it. First it is in its usual state. Then its neighbor hands over the excitement, and it is excited. Then it hands that on and is as before.", "It has kept all its electrons, so no charge went through. It has not left its place, so no atom went through.", "What went through is the energy of the excitement."],
      sense: "At the end it can come out as a photon of light, or set off some chemistry. In a leaf that is where sugar begins.",
    },
    // In a row the electron has kb = π/2, so sin kb = 1. It meets a foreign atom with F = A.
    "1r3xjac": {
      idea: "odd-atom", level: 1,
      typed: [
        { value: 80, why: "That is the share that goes on. The question asks for what comes back.", mistake: "stopped-early", work: ["4 / (1 + 4) = 0.8"] },
        { value: 50, why: "The 2 is missing. The odd atom has a neighbor on each side, so it is 2A, and squared 4A².", mistake: "one-part-only", work: ["1 / (1 + 1) = 0.5"] },
        { value: 33.3, why: "The squares are missing. The shares are the squares of the two short sides F and 2A.", mistake: "not-squared", work: ["1 / (1 + 2) = 0.333"] },
        { value: 25, why: "You compared F² with 4A² alone. Below the line belongs the sum of both.", mistake: "wrong-zero", work: ["1 / 4 = 0.25"] },
      ],
      solution: ["The chance to come back is F²/(F² + 4A² sin² kb).", "Here sin kb = 1 and F = A. So on top stands A², and below A² + 4A² = 5A².", "The A² cancels: 1/5, which is 20 percent."],
      sense: "It does not matter how large A is. Only how F compares with A counts.",
    },
    // Why does a copper wire resist more when it is hot?
    qj7ln1: {
      idea: "resist", level: 1, options: [{ mistake: "blames-electron" }, { mistake: "blames-electron" }, null],
      solution: ["In a perfectly even row an electron is not thrown off course at all.", "In a hot wire every atom shakes and is a little out of its place, so the row is not even.", "Each such unevenness scatters a part of the wave, as a foreign atom does. The hotter the wire, the more of it."],
      sense: "Cool pure copper to a few degrees above absolute zero, and it conducts a hundred times better or more. The electrons are the same.",
    },
    // In a row A is 1 eV. One atom is lower by 1.5 eV, so F = −1.5 eV.
    "69eej3": {
      idea: "caught", level: 1,
      typed: [
        { value: 2.5, why: "That is counted from E₀, the middle of the band. The bottom is 2A = 2 eV lower.", mistake: "wrong-zero", work: ["√(4 + 2.25) = 2.5"] },
        { value: 1.5, why: "It would win the whole 1.5 only if it were on the odd atom all the time. But it leaks to the neighbors, and being held together costs something.", mistake: "adds-plainly", work: ["2 + 1.5 − 2 = 1.5"] },
        { value: 0.803, why: "The 2 is missing. An electron in a row has two neighbors, so it is 2A and not A.", mistake: "one-part-only", work: ["√(1 + 2.25) = 1.803", "1.803 − 1 = 0.803"] },
        { value: 4.25, why: "The root is missing. 6.25 is the square of the long side.", mistake: "stopped-early", work: ["4 + 2.25 = 6.25", "6.25 − 2 = 4.25"] },
      ],
      solution: ["2A = 2 and F = 1.5 are the short sides of a right triangle. The sign of F drops out when it is squared.", "The long side is √(4 + 2.25) = √6.25 = 2.5. So the trapped state lies 2.5 eV below E₀.", "The bottom of the band lies 2 eV below E₀.", "So the electron is 2.5 − 2 = 0.5 eV below the band."],
      sense: "It takes at least 0.5 eV to set it free. An infrared photon with a wavelength of 2,400 nm would do.",
    },
    // You know exactly how neutrons of every energy scatter from protons.
    "1er7i7n": {
      idea: "caught", level: 3, options: [null, { mistake: "two-stories" }, { mistake: "asks-for-place" }],
      solution: ["Scattering and binding come from the same equation with the same force.", "In a row with one odd atom you have seen it: the formula for what comes back is −F/(F − 2iA sin kb).", "Put in a wave that fades instead of one that runs, and the bottom of the fraction becomes zero just at the energy of the trapped state.", "For neutron and proton it is the same. So the scattering tells that there is a bound pair, and how strongly it is held."],
      sense: "Think of a bell. From how it answers to all kinds of tones you can tell on which one it will ring by itself.",
    },
  },
};
