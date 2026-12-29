/** The coach for "Fields seen while moving". */
import type { Random } from "../random";
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, many, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "bow-wave", habit: "everyday", name: "Piled up in front, trailing behind",
    thinking: "A ship piles up water at its bow and leaves a wake, and your hair blows back in the wind. So it seems that a fast charge should squash its field together in front and drag the rest along behind.",
    why: [
      "Water piles up because it's sitting still when the ship runs into it. But the field isn't waiting there for the charge. It belongs to it and comes along. Someone riding along feels no wind and finds the same field on every side. Front and back are alike for the rider, so they have to be alike for you.",
      "The only difference for you is that lengths along the path are shorter. Think of a round cushion pressed between two boards. It gets equally flat on both sides, and the stuffing crowds out toward the rim.",
    ],
    fix: "Start with the rider's even field, then squash it along the direction of motion, the same in front as behind.",
    always: "No wind blows through a field. It's squashed the same in front and behind.",
  },
  {
    id: "from-old-place", habit: "cause", name: "The field points from the old position",
    thinking: "News travels at the speed of light, so what reaches you now set out earlier, when the charge was farther back. It's reasonable to think that the field points away from there. After all, the sound of an airplane does come from where it used to be.",
    why: [
      "Sound and light do come from the old position. But the field isn't a picture of the charge. For someone riding along, the charge has always been at rest, so the charge, the field arrow and you all lie on one straight line. For you, lengths along the path are shorter, but a straight line stays straight.",
      "The news tells you two things, where the charge was and how fast it was going, and the field uses both. If the charge just kept going, the field points exactly away from where it is now.",
    ],
    fix: "Take the old position and add the old velocity times the time since then. The field points away from there.",
    always: "Old position plus old velocity times the time since then.",
  },
  {
    id: "news-timing", habit: "everyday", name: "Didn't check whether the news is here",
    thinking: "What happens to the charge only reaches you after a while. You left out that delay, or didn't compare two times: how long ago it happened, and how long light takes to reach you. In daily life news like this seems to arrive at once, so we never have to ask.",
    why: [
      "If the Sun vanished right now, you'd go on seeing it for eight minutes, and the Earth would keep circling an empty place. A minute later, both would be over. So there are two cases, and only the clock can tell you which one you're in.",
      "The field where you are can't change until light has had time to come from the place where something happened. Until then it follows the old motion, and afterward the new one.",
    ],
    fix: "Divide the distance by c to see how long the news takes. If the event was more recent than that, use the old motion. Otherwise use the new one.",
    always: "Compare two times: how long ago it happened, and how long light takes.",
  },
  {
    id: "only-the-particles", habit: "part", name: "Counted only the two charges",
    thinking: "In mechanics every push comes with an equal push back, and a field looks like nothing but a tool for calculating. So if two pushes don't match, it seems that the calculation is wrong or that momentum gets lost.",
    why: [
      "Two people stand on ice and throw a heavy ball to each other. While the ball is in the air, the one who threw it is already sliding back, but the other one is still standing there. If you count only the people, momentum has come from nowhere. Count the ball, and everything adds up.",
      "The field is like that ball. Light that left a star long ago can push on a mirror today, and in all the years between, the field was carrying that momentum.",
    ],
    fix: "Put the field on the list of things that can carry momentum. Then ask how much it gains or loses.",
    always: "Count three things: one charge, the other charge, and the field.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Used the wrong power",
    thinking: "You had the right ingredients. But the root √(1 − v²), a speed, a distance or a field went in once where it belongs twice, or the other way around. The formulas look so much alike that this happens to everybody.",
    why: [
      "Try it at 99.5% of light speed, where the root is 0.1. Using it once gives 0.1, twice gives 0.01, and three times gives 0.001. So one root too many or too few makes you wrong by a factor of ten.",
      "There's a reason for the number each time. Ahead of a charge, both roots of 1 − v² survive. To the side, D³ puts three of them in the denominator, two cancel, and one is left there.",
    ],
    fix: "Write down every root and every distance, in the numerator and the denominator, and cancel them before you put in numbers.",
    always: "Count the roots in the numerator and in the denominator.",
  },
  {
    id: "along-across", habit: "direction", name: "Mixed up along and across",
    thinking: "There are two directions to keep apart here, along the motion and at a right angle to it. You used the rule for one where the other belongs, or combined the two as if they were one. Without a drawing they're easy to mix up.",
    why: [
      "Imagine flying past two ladders, one lying along your path and one standing upright. The one along your path is shorter for you, but the upright one is as tall as ever. Motion treats the two directions differently, and it does the same to the fields.",
      "Or take a magnet. A charge that flies exactly along the field lines feels nothing, however fast it is. Only motion across the lines counts.",
    ],
    fix: "Draw an arrow for the motion first. Then split the field into a part along it and a part across it, and use the right rule for each.",
    always: "Draw the motion, then split into along and across.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a sign or a direction",
    thinking: "Your sizes are right, but one term went in with the wrong sign, or an arrow got flipped. A cross product flips when you swap its two arrows, so this happens to everybody at first.",
    why: [
      "Walk through slanting rain, and it hits your face. Turn around and walk back, and it hits your back. The rain and your speed are the same, and only your direction has changed. It's like that with fields. Turn your motion around, and the term that comes from it flips, too.",
      "The size alone can't tell you whether two terms help each other or work against each other. That can double an answer or bring it down to nothing.",
    ],
    fix: "Find the direction of v × B or v × E with your right hand, and write down its sign before you put in numbers.",
    always: "Hand first, numbers second. Flip the motion, and you flip the sign.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left something out",
    thinking: "What you used is right, and you do need it. But there's one more thing in the answer: the other field, the root, a fraction for the angle, or the second half of the distance. What you had already looked like a result.",
    why: [
      "Imagine you order a meal and a drink but pay only for the meal. The price you paid is a real one, but it isn't what you owe.",
      "The rules in this lesson have several small parts, and each one does a job. The new E across the motion is made of E, v × B and a root. At everyday speeds the root does nothing and v × B is small, so it's easy to get used to leaving them out.",
    ],
    fix: "Write down the whole rule first, with all its letters. Then put a number under each letter.",
    always: "Whole rule first, and then a number for every letter.",
  },
  {
    id: "same-field-for-all", habit: "viewpoint", name: "Thought the field is the same for everyone",
    thinking: "A magnet is a magnet, and a charged plate is a charged plate. So it seems that the fields belong to the place, and that anyone who comes by has to find the same ones.",
    why: [
      "Rub a balloon and hang it up. Sitting beside it, you find an electric field and no magnetic one. Now a friend runs past. For your friend the charge on the balloon is moving, moving charge is a current, and around a current there's a magnetic field.",
      "It's one balloon with two different descriptions, and both are right. The speed of a bird is like that, too. It's one number for someone on a bench and another for someone on a train.",
    ],
    fix: "Ask who's measuring, and how that person moves relative to whatever makes the field. Then switch to that point of view.",
    always: "For every E and B, ask who finds it.",
  },
  {
    id: "b-is-an-arrow", habit: "picture", name: "Thought B is an arrow just like E",
    thinking: "In every drawing B is an arrow, just like E, and so is a torque. So it seems that each of them has one part for each direction of space, and that B_z is about the direction z.",
    why: [
      "Lay a sheet of paper on the table and turn it slowly. We'd say it turns about a vertical axis. But an ant living in the sheet knows nothing about vertical. For the ant there's only a turning from x toward y, at a certain speed. That's one number and no arrow.",
      "B is like that turning. Each part belongs to a pair of directions, and B_z belongs to the pair xy. We draw an arrow along the one direction that the pair leaves out. That only works because three directions happen to make three pairs. Four would make six.",
    ],
    fix: "Don't count arrows. Write down all the directions, including time, and list the pairs. The ones with t are E, and the ones without t are B.",
    always: "Count pairs of labels: with t it's E, without t it's B.",
  },
  {
    id: "only-electricity", habit: "limits", name: "Magnetism is only electricity in motion",
    thinking: "People like to say that magnetism is just electricity seen while moving, and you've watched one turn into the other. So it seems that if you move in the right way, you should be able to find a purely electric field, or a purely magnetic one.",
    why: [
      "For a single flying charge it's true, because someone can ride along with it. But take a wire with a current, where the electrons drift one way and the atoms stay put. If you ride with the electrons, the atoms rush past you the other way. Something is always moving, so some magnetic field is always left.",
      "There's also a number that everyone agrees on, E² − c² B². If it's −9 for you, it's −9 for everyone. A purely electric field would need a positive number.",
    ],
    fix: "Work out E² − c² B² first. If it's positive, there's always some E, and if it's negative, there's always some B. Then look at E · B.",
    always: "Check the sign of E² − c² B² before you try to make a field disappear.",
  },
  {
    id: "forgot-the-wires", habit: "part", name: "Looked at only one side of the loop",
    thinking: "A wire moves through a field, and there's a voltage along it. That's true, and it looks just like a battery. The rest of the loop is easy to forget, because it only seems to bring the current back.",
    why: [
      "Connect two equal batteries to a lamp the wrong way around, plus against plus. Each one has its voltage, but the lamp stays dark, because they push against each other.",
      "A loop that moves as a whole through a uniform field is like that. The front and back sides get the same push in space, so around the loop the two pushes work against each other. Only a difference between them can drive a current.",
    ],
    fix: "Trace the whole loop with your finger, and add up the push in each side with its sign.",
    always: "Go around the whole loop before you promise a current.",
  },
  {
    id: "magnet-gives-energy", habit: "names", name: "A push must give energy",
    thinking: "A magnet can push a fast charge very hard, and it seems that such a hard push should change its speed, too. When you push something by hand, it usually does.",
    why: [
      "Swing a stone around on a string at a steady speed. The string pulls hard, but the stone doesn't get any faster, because the pull is always at a right angle to its motion. Only a pull along the motion could speed it up.",
      "The magnetic force is q v × B, and a cross product is at right angles to both of its arrows. So the force is at a right angle to the motion at every moment, for every charge and every magnet. It can bend the path, but it can't do any work.",
    ],
    fix: "Ask how much of the force points along the motion. For the magnetic force that's always nothing, so only q E · v counts.",
    always: "B bends, E gives energy.",
  },
  {
    id: "wrong-regime", habit: "limits", name: "Used a rule where it doesn't hold",
    thinking: "The rule you used is a good one, and you've used it often. But it belongs to a special case, such as charges at rest, slow things, a uniform field, light itself, or a world with three directions. Nothing in the rule warns you when you leave that case.",
    why: [
      "½ m v² is fine for cars and rockets. But give an electron the energy m c², and that rule says 1.41 times the speed of light. Nothing goes that fast, so the rule must have failed somewhere along the way, and it never told us.",
      "It's the same with fields. Coulomb's law is for charges at rest, E = c B is for light, and E = v B without a root is for speeds far below c.",
    ],
    fix: "Before you use a rule, say what it was made for. Then look at the speed: is the root √(1 − v²) nearly 1 or not?",
    always: "Look at the root first. Is it nearly 1?",
  },
  {
    id: "upside-down", habit: "sums", name: "Combined the numbers the wrong way",
    thinking: "You had the right numbers, but you multiplied where you should divide, added where you should multiply, or picked the wrong one of two rules that look alike. E = v B and B = v E/c² are easy to mix up when you're in a hurry.",
    why: [
      "Make one number huge and ask what has to happen. If you go through a magnet twice as fast, the push has to get stronger, not weaker. If your calculation makes it weaker, it's upside down.",
      "The units help, too. A volt per meter is a tesla times a meter per second, so E is v times B. To get from E to B you have to divide by a speed, and B = v E/c² does that, with one speed in the numerator and two in the denominator.",
    ],
    fix: "Say in words what should grow when something else grows. Then check the units.",
    always: "Make one number huge. Does the answer move the right way?",
  },
  {
    id: "stopped-early", habit: "reading", name: "True, but not what was asked",
    thinking: "What you worked out is true, and you usually need it. But it's a number from halfway through, or the answer to a slightly different question. It feels like the end because it took some work to get there.",
    why: [
      "A field in volts per meter isn't a voltage yet, and a fraction like 0.36 isn't a field yet. And how much energy something has isn't how fast it goes.",
      "Think of a train ride. You work with the time you leave, the length of the trip and the time you arrive, but only one of them tells your friend when to be at the station.",
    ],
    fix: "Say what your number is, with its unit and who finds it. Then read the last sentence of the question again.",
    always: "Name your number, then read the question again.",
  },
];

/** A number in the middle of a calculation keeps one digit more, so that the next line comes out as it is written. */
const mid = (x: number) => num(x, 4);
/** The speed of light in the lesson's round numbers, in m/s. */
const C = 3e8;
/** The speed that belongs to a root √(1 − v²), as a share of c. */
const speedOf = (root: number) => Math.sqrt(1 - root * root);
/** "80%", "99.5%". */
const percent = (root: number) => { const v = 100 * speedOf(root); return `${num(v, v > 99 ? 4 : 3)}%`; };
/** Turns a problem with a box into one with choices. */
const withChoices = ({ typed, ...made }: Made, unit = typed?.unit ?? ""): Made => {
  const text = (value: Made["right"]["value"]) => `${num(value as number).replace(/^10(?=[⁻⁰¹²³⁴-⁹])/, "1 × 10")}${unit === "%" ? "" : " "}${unit}`;
  return { ...made, right: { ...made.right, text: text(made.right.value) }, wrong: made.wrong.map((w) => ({ ...w, text: text(w.value) })) };
};
/** Speeds and roots that are both short numbers. */
const EXACT = [[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const;
/** The field of a charge that flies along x, with k = 1, from the slopes of φ and A alone. X is how far ahead you are, y how far to the side. */
const fieldOf = (v: number, X: number, y: number) => {
  const phi = (ahead: number, side: number) => 1 / Math.hypot(ahead, side * Math.sqrt(1 - v * v));
  return { along: -slope((x) => phi(x, y), X, 1e-6) - slope((t) => v * phi(X - v * t, y), 0, 1e-6), side: -slope((s) => phi(X, s), y, 1e-6) };
};

/** Fast things, each with roots that are real for it. */
const FLYERS = [["An electron from a radioactive atom", [0.8, 0.6, 0.5, 0.4, 0.3]], ["An electron in an accelerator", [0.3, 0.2, 0.1, 0.05]], ["A proton from a distant star", [0.6, 0.5, 0.28, 0.2, 0.1]], ["A muon created high up in the air", [0.2, 0.1, 0.05]], ["A proton in an accelerator", [0.8, 0.6, 0.4, 0.25, 0.1]]] as const;

function makeFlattened(r: Random, level: Level): Made | null {
  const [thing, roots] = r.pick(FLYERS), g = r.pick(roots), v = speedOf(g), gg = round(g * g, 6);
  if (level === 1) {
    const E0 = r.pick([200, 250, 300, 400, 500, 600, 800, 1000, 1200, 2000]), place = r.pick(["straight ahead of it", "straight behind it", "straight out to its side"] as const);
    const side = place === "straight out to its side", E = side ? E0 / g : E0 * gg, f = fieldOf(v, side ? 0 : place === "straight ahead of it" ? 1 : -1, side ? 1 : 0), size = Math.abs(side ? f.side : f.along);
    const rule = side ? `To the side the field is stronger, by 1 over the root` : `${place === "straight behind it" ? "Behind the charge, just like ahead of it," : "Straight ahead"} the field is weaker, by the root squared`;
    const made: Made = {
      question: `${thing} flies at ${percent(g)} of light speed, where the root √(1 − v²) is ${g}. You are ${place}. At this distance, a charge at rest would give a field of ${num(E0)} V/m. How strong is the field you find?`,
      right: { value: E, why: `${rule}: ${side ? `${num(E0)} / ${g}` : `${num(E0)} × ${num(gg)}`} = ${num(E)} V/m.` },
      wrong: [
        side ? { value: E0 * gg, why: "That's the field ahead or behind. To the side the lines crowd together, so the field gets stronger.", mistake: "along-across", work: [`${g} × ${g} = ${num(gg)}`, `${num(E0)} × ${num(gg)} = ${num(E0 * gg)} V/m`] }
          : { value: E0 / g, why: `Nothing is ${place === "straight behind it" ? "dragged along behind the charge" : "piled up in front of the charge"}. This is the strength out to the side.`, mistake: "bow-wave", work: [`${num(E0)} / ${g} = ${num(E0 / g)} V/m`] },
        { value: E0, why: "That's Coulomb's field for a charge at rest. A fast charge has a flattened field.", mistake: "wrong-regime" },
        { value: side ? E0 / gg : E0 * g, why: side ? "You're right that it gets stronger, but to the side only one root is left in the denominator." : "You're right that it gets weaker, but ahead and behind the root goes in twice.", mistake: "wrong-power", work: [side ? `${num(E0)} / (${g} × ${g}) = ${num(E0 / gg)} V/m` : `${num(E0)} × ${g} = ${num(E0 * g)} V/m`] },
      ],
      typed: { unit: "V/m", hint: side ? "To the side the field is stronger than at rest, by one root." : "Ahead and behind, the field is weaker than at rest, by 1 − v²." },
      solution: [`${rule}. That's ${side ? `1/${g} = ${num(1 / g)}` : `${g} × ${g} = ${num(gg)}`}.`, `${num(E0)} ${side ? `/ ${g}` : `× ${num(gg)}`} = ${num(E)} V/m.`],
      sense: side ? "It's stronger than at rest, as it should be where the lines are squeezed together." : "It's weaker than at rest, as it should be where the lines are spread thin.",
      proof: () => size * E0,
    };
    return r.chance(0.35) ? withChoices(made) : made;
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const back = r.chance(0.4), ratio = 1 / g ** 3, d = r.pick([1, 2, 5, 10, 20]);
      return {
        question: `${thing} flies at ${percent(g)} of light speed, where the root √(1 − v²) is ${g}. Two identical instruments are ${d} mm away from it, one ${back ? "straight behind" : "straight ahead"} and one out to the side. How many times stronger is the field at the side?`,
        right: { value: ratio, why: `${back ? "Behind" : "Ahead"}, it's ${num(gg)} of the field at rest, and to the side it's 1/${g} = ${mid(1 / g)} times that field. ${mid(1 / g)} / ${num(gg)} = ${num(ratio)}.` },
        wrong: [
          { value: 1 / g, why: "That compares the side with a charge at rest. But along the path, the field is weaker than a charge at rest would give.", mistake: "one-part-only", work: [`1 / ${g} = ${num(1 / g)}`] },
          { value: 1 / gg, why: "That compares a charge at rest with the field along the path. But to the side, the field is stronger than a charge at rest would give.", mistake: "one-part-only", work: [`1 / (${g} × ${g}) = ${num(1 / gg)}`] },
          { value: g, why: "You multiplied the two factors. To compare two fields, divide one by the other.", mistake: "upside-down", work: [`${mid(1 / g)} × ${num(gg)} = ${g}`] },
          { value: g ** 3, why: "That's the field along the path divided by the one to the side. The question asks for it the other way around.", mistake: "upside-down", work: [`${num(gg)} / ${mid(1 / g)} = ${num(g ** 3)}`] },
        ],
        typed: { unit: "times", hint: "First compare each one with a charge at rest, then divide." },
        solution: [`Compare both with a charge at rest, also ${d} mm away.`, `Along the path: ${g} × ${g} = ${num(gg)} times as strong.`, `To the side: 1 / ${g} = ${mid(1 / g)} times as strong.`, `Side divided by path: ${mid(1 / g)} / ${num(gg)} = ${num(ratio)}. That's 1 over the root cubed.`],
        sense: "Both are at the same distance, so the distance drops out. For a slow charge the root is 1, and there'd be no difference.",
        proof: () => fieldOf(v, 0, 1).side / Math.abs(fieldOf(v, back ? -1 : 1, 0).along),
      };
    }
    if (kind === 1) {
      const n = r.pick([1.25, 1.5, 2, 2.5, 3, 4, 5]), up = r.chance(0.5), given = up ? n : round(1 / (n * n), 4), ans = up ? 1 / (n * n) : n, share = num(1 / (n * n));
      const who = r.pick(["A particle", "A fast proton", "An electron", "A charged grain of cosmic dust", "A nucleus from space"]);
      return {
        question: up ? `${who} flies by. To the side, its field is ${n} times as strong as that of a charge at rest at the same distance. How strong is it straight ahead, compared with a charge at rest?` : `${who} flies by. Straight ahead, its field is only ${given} of what a charge at rest gives at the same distance. How many times stronger than at rest is it out to the side?`,
        right: { value: ans, why: up ? `1 over the root is ${n}, so the root is 1/${n}. Ahead it goes in twice: 1 / (${n} × ${n}) = ${share}.` : `The root squared is ${given}, so the root is ${mid(1 / n)}, and 1 / ${mid(1 / n)} = ${n}.` },
        wrong: up ? [
          { value: n, why: "The field isn't the same ahead as it is to the side. The motion squashes it flat.", mistake: "bow-wave" },
          { value: 1 / n, why: "That's the root itself. Ahead, it goes in twice.", mistake: "wrong-power", work: [`1 / ${n} = ${num(1 / n)}`] },
          { value: 1 / n ** 3, why: "That compares ahead with the side. The question compares ahead with a charge at rest.", mistake: "stopped-early", work: [`1 / ${n}³ = ${num(1 / n ** 3)}`] },
        ] : [
          { value: n * n, why: "To the side, the root is in the denominator only once.", mistake: "wrong-power", work: [`1 / ${given} = ${num(n * n)}`] },
          { value: 1 / n, why: "That's the root. The field to the side is 1 divided by it.", mistake: "stopped-early", work: [`√${given} = ${num(1 / n)}`] },
          { value: n ** 3, why: "That compares the side with ahead. The question compares the side with a charge at rest.", mistake: "one-part-only", work: [`${n} / ${given} = ${num(n ** 3)}`] },
        ],
        typed: { unit: "times", hint: "Find the root √(1 − v²) first. You don't need the speed itself." },
        solution: up ? [`To the side the factor is 1 over the root. If that's ${n}, the root is 1 / ${n} = ${num(1 / n)}.`, `Straight ahead the factor is the root squared, 1 − v².`, `1 / (${n} × ${n}) = ${share}.`] : [`Straight ahead the factor is 1 − v² = ${given}.`, `Take the square root: √(1 − v²) = ${mid(1 / n)}.`, `To the side the factor is 1 over the root: 1 / ${mid(1 / n)} = ${n}.`],
        sense: `It's flying at √(1 − ${mid(1 / (n * n))}) = ${num(Math.sqrt(1 - 1 / (n * n)))} of light speed.`,
        proof: () => { const u = solve((w) => (up ? fieldOf(w, 0, 1).side - n : 1 / (n * n) - fieldOf(w, 1, 0).along), 0.01, 0.999); return up ? fieldOf(u, 1, 0).along : fieldOf(u, 0, 1).side; },
      };
    }
    const [what, Z] = r.pick([["electron", 1], ["proton", 1], ["alpha particle", 2], ["carbon nucleus", 6]] as const), d = r.pick([0.2, 0.3, 0.4, 0.5, 1, 2]), side = r.chance(0.7), rest = (1.44 * Z) / (d * d), E = side ? rest / g : rest * gg;
    return {
      question: `${what === "electron" || what === "alpha particle" ? "An" : "A"} ${what} flies at ${percent(g)} of light speed, where the root √(1 − v²) is ${g}. An atom is ${d} nm away, ${side ? "straight out to the side" : "straight ahead"}. At rest, one electron charge gives 1.44 billion V/m at 1 nm. ${Z > 1 ? `This one has ${Z === 2 ? "twice" : `${Z} times`} that charge. ` : ""}How strong is its field at the atom, in billions of V/m?`,
      right: { value: E, why: `At rest it would be ${Z > 1 ? `${Z} × ` : ""}1.44 / ${d}² = ${num(rest)}, and the motion changes that to ${num(E)}.` },
      wrong: [
        { value: rest, why: "That's the field of a charge at rest. This one is fast, so its field is flattened.", mistake: "wrong-regime", work: [`${Z > 1 ? `${Z} × ` : ""}1.44 / ${d}² = ${num(rest)}`] },
        { value: side ? rest * gg : rest / g, why: side ? "That's the factor for straight ahead." : "That's the factor for out to the side.", mistake: "along-across", work: [side ? `${mid(rest)} × ${num(gg)} = ${num(rest * gg)}` : `${mid(rest)} / ${g} = ${num(rest / g)}`] },
        { value: side ? (1.44 * Z) / d / g : ((1.44 * Z) / d) * gg, why: `The field falls with the square of the distance, but you divided by ${d} only once.`, mistake: "wrong-power", work: [`${Z > 1 ? `${Z} × ` : ""}1.44 / ${d} = ${num((1.44 * Z) / d)}`] },
      ],
      typed: { unit: "billion V/m", hint: "First find the field of a charge at rest at this distance. Then use the factor for this direction." },
      solution: [`At rest the field falls with the square of the distance: ${Z > 1 ? `${Z} × ` : ""}1.44 / (${d} × ${d}) = ${mid(rest)} billion V/m.`, side ? `To the side, the motion makes it stronger, by 1 over the root.` : `Straight ahead, the motion makes it weaker, by ${g} × ${g} = ${num(gg)}.`, `${mid(rest)} ${side ? `/ ${g}` : `× ${num(gg)}`} = ${num(E)} billion V/m.`],
      sense: "In a hydrogen atom, the electron feels about 500 billion V/m from its nucleus, 0.05 nm away. So a charge that passes close by can really shake an atom.",
      proof: () => { const f = fieldOf(v, side ? 0 : d, side ? d : 0); return 1.44 * Z * (side ? f.side : f.along); },
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const d = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), y = d / g ** 1.5;
    return {
      question: `${thing} flies at ${percent(g)} of light speed, where the root √(1 − v²) is ${g}. Straight ahead of it, ${d} mm away, the field has a certain strength. How far out to the side do you have to go to find the same strength?`,
      right: { value: y, why: `At equal distances, the field to the side is 1/${g}³ = ${mid(1 / g ** 3)} times as strong. It falls with the square of the distance, so you go √${mid(1 / g ** 3)} = ${num(y / d)} times as far.` },
      wrong: [
        { value: d, why: "That would be right for a charge at rest. This field reaches farther out to the side.", mistake: "wrong-regime" },
        { value: d / g ** 3, why: "The strengths do differ by that factor. But the field falls with the square of the distance, so the distance only grows by the square root of it.", mistake: "wrong-power", work: [`1 / ${g}³ = ${mid(1 / g ** 3)}`, `${d} × ${mid(1 / g ** 3)} = ${num(d / g ** 3)} mm`] },
        { value: d * g ** 1.5, why: "You have the right factor, but upside down. The field is stronger to the side, so you have to go farther out, not closer in.", mistake: "upside-down", work: [`${d} / ${mid(y / d)} = ${num(d * g ** 1.5)} mm`] },
        { value: d / g, why: "You used one root. But ahead the field has two roots in the numerator, and to the side it has one in the denominator.", mistake: "one-part-only", work: [`${d} / ${g} = ${num(d / g)} mm`] },
      ],
      typed: { unit: "mm", hint: "Write down both fields, with k and the two distances, and set them equal." },
      solution: [`Straight ahead at ${d} mm the field is k × ${num(gg)} / ${d}².`, `To the side, at a distance y, it's k / (${g} × y²).`, `Set them equal: y² = ${d}² / (${num(gg)} × ${g}) = ${mid(y * y)}.`, `y = √${mid(y * y)} = ${num(y)} mm.`],
      sense: "All the points with this strength form a flattened shape around the charge, wide at the sides and thin along the path.",
      proof: () => solve((s) => fieldOf(v, d, 0).along - fieldOf(v, 0, s).side, d * 0.5, d * 200),
    };
  }
  if (kind === 1) {
    const root = r.pick([0.05, 0.1, 0.2, 0.3]), u = speedOf(root), y = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]), t = (1.54 * root * y) / (0.3 * u);
    return {
      question: `In a laboratory, electrons fly past a small sensor, ${y} mm from their path, at ${percent(root)} of light speed, where the root √(1 − v²) is ${root}. The sideways field is at half its maximum when an electron is 0.77 × √(1 − v²) × ${y} mm before or past the closest point. For how many picoseconds is the field above half? (Light travels 0.3 mm in a picosecond.)`,
      right: { value: t, why: `The distance is 2 × 0.77 × ${root} × ${y} = ${mid(1.54 * root * y)} mm, and at ${mid(0.3 * u)} mm per picosecond that takes ${num(t)} ps.` },
      wrong: [
        { value: t / root, why: "You left out the root. That's the time you'd get if the field weren't flattened.", mistake: "wrong-regime", work: [`2 × 0.77 × ${y} = ${mid(1.54 * y)} mm`, `${mid(1.54 * y)} / ${mid(0.3 * u)} = ${num((1.54 * y) / (0.3 * u))} ps`] },
        { value: t / 2, why: "That's only one side of the closest point. The field is strong on the way in and on the way out.", mistake: "one-part-only", work: [`0.77 × ${root} × ${y} = ${mid(0.77 * root * y)} mm`, `${mid(0.77 * root * y)} / ${mid(0.3 * u)} = ${num((0.77 * root * y) / (0.3 * u))} ps`] },
        { value: 1.54 * root * y, why: "That's the distance in millimeters. Divide it by the speed to get the time.", mistake: "stopped-early", work: [`2 × 0.77 × ${root} × ${y} = ${num(1.54 * root * y)}`] },
      ],
      typed: { unit: "ps", hint: "How long is the whole stretch of path where the field is above half? Divide that by the speed." },
      solution: [`Before the closest point the stretch is 0.77 × ${root} × ${y} = ${mid(0.77 * root * y)} mm long, and past it there's the same again.`, `Together that's ${mid(1.54 * root * y)} mm.`, `The electrons cover ${num(u, 4)} × 0.3 = ${mid(0.3 * u)} mm in each picosecond.`, `${mid(1.54 * root * y)} / ${mid(0.3 * u)} = ${num(t)} ps.`],
      sense: "More energy hardly makes the electron any faster, but the root keeps getting smaller. So the kick gets shorter and shorter.",
      proof: () => { const peak = fieldOf(u, 0, y).side, X = solve((x) => peak / 2 - fieldOf(u, x, y).side, 0.001 * y, 3 * y); return (2 * X) / (0.3 * u); },
    };
  }
  if (kind === 2) {
    const [a, b] = r.pick([[0.1, 0.05], [0.1, 0.02], [0.1, 0.01], [0.08, 0.02], [0.06, 0.02], [0.05, 0.01], [0.1, 0.025], [0.05, 0.02]] as const), n = round(a / b, 3), what = r.pick(["electron", "proton", "muon"]), y = r.pick([1, 2, 3, 5, 10]);
    const ask = r.pick(["peak", "time", "kick"] as const), ans = { peak: n, time: 1 / n, kick: 1 }[ask], text = (q: number) => (q === 1 ? "It stays the same" : q > 1 ? `It gets ${num(q)} times as ${ask === "time" ? "long" : "large"}` : `It shrinks to 1/${num(1 / q)}`);
    const say = { peak: "the maximum sideways field", time: "the time the field stays strong", kick: "the total sideways kick, which is the field added up over time" }[ask];
    return {
      question: `${what === "electron" ? "An" : "A"} ${what} passes an atom at a distance of ${y} nm. Then another one passes at the same distance with more energy, so the root √(1 − v²) is ${b} instead of ${a}. Both fly at almost the speed of light. What happens to ${say}?`,
      right: { value: ans, text: text(ans), why: ask === "peak" ? `The maximum field goes as 1 over the root, and the root is ${num(n)} times smaller.` : ask === "time" ? `The flattened field is ${num(n)} times thinner, so it passes in 1/${num(n)} of the time.` : `The field is ${num(n)} times as strong and lasts 1/${num(n)} as long, so the root cancels in the product.` },
      wrong: [
        ask === "kick" ? { value: n, text: text(n), why: "The field does get that much stronger. But it's also over that much sooner.", mistake: "one-part-only" } : { value: 1, text: text(1), why: "The speed is nearly the same, but the root isn't, and here it's the root that counts.", mistake: "wrong-regime" },
        ask === "time" ? { value: n, text: text(n), why: "It's the other way around. A flatter field passes sooner.", mistake: "upside-down" } : { value: 1 / n, text: text(1 / n), why: ask === "peak" ? "It's the other way around. To the side, the field gets stronger as the root gets smaller." : "It does last only that long. But while it lasts, it's stronger by the same factor.", mistake: ask === "peak" ? "upside-down" : "one-part-only" },
        { value: ask === "time" ? 1 / (n * n) : n * n, text: text(ask === "time" ? 1 / (n * n) : n * n), why: "The root goes in only once here, not twice.", mistake: "wrong-power" },
      ],
      solution: [`To the side, the maximum field is k/y² divided by the root. With a root ${num(n)} times smaller, it's ${num(n)} times as strong.`, `The field is strong over a stretch of about 1.5 × root × y. That's ${num(n)} times shorter, and the speed is the same, so the time is ${num(n)} times shorter, too.`, `The kick is field times time: ${num(n)} × 1/${num(n)} = 1. It doesn't change.`, `The question was about ${say}, and ${text(ans).replace("It ", "it ")}.`],
      sense: "So a faster particle gives an atom a shorter, sharper blow, but not a bigger one. That's why very fast particles of any energy leave nearly the same trail in a detector.",
      proof: () => { const u = speedOf(a), w = speedOf(b), peak = (q: number) => fieldOf(q, 0, 1).side, wide = (q: number) => solve((x) => peak(q) / 2 - fieldOf(q, x, 1).side, 1e-4, 3) / q; return ask === "peak" ? peak(w) / peak(u) : ask === "time" ? wide(w) / wide(u) : (area((x) => fieldOf(w, x, 1).side, -40, 40, 40000) / w) / (area((x) => fieldOf(u, x, 1).side, -40, 40, 40000) / u); },
    };
  }
  const [root, X, y] = r.pick([[0.6, 4, 5], [0.6, 8, 10], [0.6, 9, 20], [0.8, 3, 5], [0.8, 6, 10], [0.8, 12, 20], [0.8, 16, 15], [0.6, 16, 20], [0.5, 3, 8], [0.5, 4, 6], [0.5, 6, 16], [0.5, 12, 10]] as const), u = speedOf(root), D = Math.hypot(X, root * y), k = r.pick([100, 200, 400, 500, 1000, 2000]), E = (k * root * root * y) / D ** 3, behind = r.chance(0.4);
  return {
    question: `${thing} flies at ${percent(root)} of light speed, where the root √(1 − v²) is ${root}. Right now you are ${X} mm ${behind ? "behind" : "ahead of"} it along the path and ${y} mm out to the side. Its k, short for q/(4π ε₀), is ${num(k)} in matching units. How strong is the sideways part of its field where you are?`,
    right: { value: E, why: `D² = ${X}² + ${num(root * root)} × ${y}² = ${num(D * D, 4)}, so D = ${mid(D)}. Then k (1 − v²) y/D³ = ${num(E)}.` },
    wrong: [
      { value: (k * root * root * y) / Math.hypot(X, y) ** 3, why: "You used the ordinary distance. In D, the sideways distance counts for less.", mistake: "one-part-only", work: [`√(${X}² + ${y}²) = ${mid(Math.hypot(X, y))}`, `${num(k)} × ${num(root * root)} × ${y} / ${mid(Math.hypot(X, y))}³ = ${num((k * root * root * y) / Math.hypot(X, y) ** 3)}`] },
      { value: (k * y) / D ** 3, why: "The factor 1 − v² in the numerator is missing.", mistake: "one-part-only", work: [`${num(k)} × ${y} / ${mid(D)}³ = ${num((k * y) / D ** 3)}`] },
      { value: (k * root * root * X) / D ** 3, why: `That's the part along the path. For the sideways part, the ${y} goes in the numerator.`, mistake: "along-across", work: [`${num(k)} × ${num(root * root)} × ${X} / ${mid(D)}³ = ${num((k * root * root * X) / D ** 3)}`] },
      { value: (k * y) / Math.hypot(X, y) ** 3, why: "That's Coulomb's field for a charge at rest.", mistake: "wrong-regime", work: [`${num(k)} × ${y} / ${mid(Math.hypot(X, y))}³ = ${num((k * y) / Math.hypot(X, y) ** 3)}`] },
    ],
    typed: { unit: "field units", hint: "Work out D² = X² + (1 − v²) y² first. The sideways part is then k (1 − v²) y/D³." },
    solution: [`1 − v² is ${root} × ${root} = ${num(root * root)}.`, `D² = ${X}² + ${num(root * root)} × ${y}² = ${num(X * X)} + ${num(root * root * y * y)} = ${num(D * D, 4)}, so D = ${mid(D)}.`, `Sideways part = k (1 − v²) y/D³ = ${num(k)} × ${num(root * root)} × ${y} / ${mid(D)}³ = ${num(E)}.`],
    sense: `At rest it would be ${num((k * y) / Math.hypot(X, y) ** 3)}. ${E > (k * y) / Math.hypot(X, y) ** 3 ? "You're far enough out to the side here for it to be stronger." : "You're too far ahead or behind here for it to be stronger."} It's the same ahead as behind.`,
    proof: () => k * fieldOf(u, behind ? -X : X, y).side,
  };
}

/** Light speed in meters in a microsecond. */
const FAR = 300;
/** Potentials of a charge that flew along x and is asked at the right earlier moment, with c = 1. `track` says where it was. */
const oldNews = (track: (t: number) => [number, number], x: number, y: number, t: number) => {
  const age = solve((s) => s - Math.hypot(x - track(t - s)[0], y - track(t - s)[1]), 0, 1e4), [a, b] = track(t - age), h = 1e-4, [p, q] = track(t - age + h), [m, n] = track(t - age - h);
  const vx = (p - m) / (2 * h), vy = (q - n) / (2 * h), phi = 1 / (age - vx * (x - a) - vy * (y - b));
  return { age, phi, ax: vx * phi, ay: vy * phi };
};
/** The direction of E there: how much along x and along y. */
const arrowAt = (track: (t: number) => [number, number], x: number, y: number): [number, number] => {
  const at = (dx: number, dy: number, dt: number) => oldNews(track, x + dx, y + dy, dt), h = 1e-3;
  return [-(at(h, 0, 0).phi - at(-h, 0, 0).phi) / (2 * h) - (at(0, 0, h).ax - at(0, 0, -h).ax) / (2 * h), -(at(0, h, 0).phi - at(0, -h, 0).phi) / (2 * h) - (at(0, 0, h).ay - at(0, 0, -h).ay) / (2 * h)];
};
/** Where on the line y = 0 the arrow at (x, y) points away from. */
const tracedBack = (track: (t: number) => [number, number], x: number, y: number) => { const [ex, ey] = arrowAt(track, x, y); return x - (y * ex) / ey; };

function makePointsFrom(r: Random, level: Level): Made | null {
  const v = r.pick([0.5, 0.6, 0.7, 0.8, 0.9]), what = r.pick(["electron", "proton", "muon", "charged particle"]), a = what === "electron" ? "An" : "A";
  if (level === 1) {
    const t = r.pick([2, 3, 4, 5, 6, 8, 10]), way = v * FAR * t, light = FAR * t, mark = r.pick(["marker post", "lamp post", "gate", "white line", "tree"]);
    const made: Made = {
      question: `${a} ${what} flies along a straight line at ${v} of light speed, and nothing disturbs it. The news reaching you now left it ${t} microseconds ago, just as it was passing a ${mark}. Which point on the line does the electric field where you are point away from? Say how many meters past the ${mark}. (Light travels 300 m in a microsecond.)`,
      right: { value: way, why: `In ${t} microseconds it covers ${v} × 300 × ${t} = ${num(way)} m, and the field points away from where it is now.` },
      wrong: [
        { value: 0, why: `The news did set out from there. But it also carries the speed, so the field already allows for the ${t} microseconds since then.`, mistake: "from-old-place", work: [`The news left at the ${mark}, so the field points from the ${mark}: 0 m.`] },
        { value: light, why: "That's how far the light has gone. The charge is slower.", mistake: "stopped-early", work: [`300 × ${t} = ${num(light)} m`] },
        { value: way / 2, why: "The field doesn't point from halfway between the old position and the new one. It points exactly from where the charge is now.", mistake: "from-old-place", work: [`${num(way)} / 2 = ${num(way / 2)} m`] },
      ],
      typed: { unit: "m", hint: "The field is that of a charge that just kept going. Where is it by now?" },
      solution: [`The news tells you two things: the old position, at the ${mark}, and the old speed, ${v} × 300 = ${num(v * FAR)} m in each microsecond.`, "Your field is that of a charge that kept going like that.", `In the ${t} microseconds since then it has gone ${num(v * FAR)} × ${t} = ${num(way)} m, and the field points away from there.`],
      sense: "Nothing disturbed this charge, so it really is there now, and the guess is exactly right.",
      proof: () => { const x = 0.4 * t; return tracedBack((s) => [v * (s + t), 0], x, Math.sqrt(t * t - x * x)) * FAR; },
    };
    return r.chance(0.5) ? withChoices({ ...made, wrong: r.pick([[0, 1], [0, 2], [0, 2], [1, 2]]).map((i) => made.wrong[i]) }) : made;
  }
  const [stop, place] = r.pick([["is stopped by a thick wall", "the wall"], ["gets stuck in a block of lead", "the block"], ["hits a steel plate and stays in it", "the plate"], ["runs into a laboratory's beam dump and stops at once", "the beam dump"]] as const);
  if (level === 2) {
    const ago = r.pick([2, 3, 4, 5, 6, 7, 8]), need = r.pick([1, 3, 4, 5, 6, 8, 9, 10, 12]), D = need * FAR, late = ago > need, on = v * FAR * ago, before = Math.abs(v * FAR * (need - ago));
    if (ago === need) return null;
    const from = (m: number, side = "beyond") => (m === 0 ? `From ${place} itself` : `From a point ${num(m)} m ${side} ${place}`);
    return {
      question: `${a} ${what} flying at ${v} of light speed ${stop}. That was ${ago} microseconds ago. You're standing ${num(D)} m from ${place}, out to the side. Where does the electric field at your position point away from now? (Light travels 300 m in a microsecond.)`,
      right: { value: late ? 0 : on, text: late ? from(0) : from(on), why: late ? `Light needs ${many(need, "microsecond")} to reach you, and the stop was ${ago} microseconds ago. So the news is here, and the field points from where the charge is sitting.` : `Light needs ${need} microseconds to reach you, so you haven't heard about the stop yet. Your field carries on as if the charge had flown another ${num(on)} m.` },
      wrong: [
        late ? { value: on, text: from(on), why: `That would be right if the news were still on its way. But light needed only ${many(need, "microsecond")}, and ${ago} have passed.`, mistake: "news-timing", work: [`${v} × 300 × ${ago} = ${num(on)} m beyond`] } : { value: 0, text: from(0), why: `That's where the charge is. But light needs ${need} microseconds to get from there to you, and only ${ago} have passed.`, mistake: "news-timing" },
        { value: -before, text: late ? from(before, "beyond") : from(before, "before"), why: late ? `You counted only the time since the news arrived. By then the charge had already stopped.` : `That's where it was ${need} microseconds ago. The field is based on news of about that age, but it takes the speed into account, too.`, mistake: late ? "news-timing" : "from-old-place", work: [`${ago > need ? `${ago} − ${need}` : `${need} − ${ago}`} = ${many(Math.abs(need - ago), "microsecond")}`, `${v} × 300 × ${Math.abs(need - ago)} = ${num(before)} m`] },
        { value: D, text: from(D), why: "That's your own distance. It tells you how long the news takes, not where the field points from.", mistake: "stopped-early" },
      ],
      solution: [`First compare two times. The stop was ${ago} microseconds ago, and light needs ${num(D)} / 300 = ${many(need, "microsecond")} to reach you.`, late ? "So the news of the stop has already passed you." : "So the news of the stop is still on its way.", ...(late ? [`Your field is now the ordinary field of a charge at rest in ${place}, so it points straight away from it.`] : ["Your field is still that of a charge that just kept going.", `By now that charge would be ${v} × 300 × ${ago} = ${num(on)} m beyond ${place}.`])],
      sense: late ? "In between, a thin shell went past you, with a flash of radiation in it." : "The field can only know what light has had time to tell it. A thin shell with the correction is on its way.",
      proof: () => { const far = tracedBack((s) => (s < -ago ? [v * (s + ago), 0] : [0, 0]), 0, need) * FAR; return Math.abs(far) < 1 ? 0 : far; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const D = r.pick([600, 900, 1200, 1500, 1800, 2400, 3000, 4500]), t = D / FAR, far = v * D;
    return {
      question: `${a} ${what} flying at ${v} of light speed ${stop}. You're standing ${num(D)} m from ${place}, out to the side. For a while, your electric field keeps pointing from places farther and farther beyond ${place}, where there's no charge at all. How far beyond has that empty place moved when your field finally turns back to ${place}?`,
      right: { value: far, why: `The news takes ${num(D)} / 300 = ${num(t)} microseconds, and in that time the charge would have gone ${v} × 300 × ${num(t)} = ${num(far)} m.` },
      wrong: [
        { value: D, why: "That's how far the news goes in that time. The charge would have been slower than light.", mistake: "stopped-early", work: [`300 × ${num(t)} = ${num(D)} m`] },
        { value: D / v, why: "You divided by the speed. A slower charge gets less far, not farther.", mistake: "upside-down", work: [`${num(D)} / ${v} = ${num(D / v)} m`] },
        { value: 0, why: "That would mean you hear about the stop at once. But light needs time to reach you.", mistake: "news-timing" },
      ],
      typed: { unit: "m", hint: "How long does the news of the stop take to reach you? How far would the charge have flown in that time?" },
      solution: [`The news of the stop travels at the speed of light and takes ${num(D)} / 300 = ${num(t)} microseconds to reach you.`, "Until then, your field is that of a charge that kept going.", `In ${num(t)} microseconds it would have gone ${v} × 300 × ${num(t)} = ${num(far)} m beyond ${place}.`, `Then the thin shell passes you, and the field turns to point from ${place}.`],
      sense: "It's your distance times v, because the light and the charge had the same time.",
      proof: () => { const track = (s: number): [number, number] => (s < 0 ? [v * s, 0] : [0, 0]); let last = 0; for (let i = 1; i < 400; i++) { const s = (i / 200) * t, at = tracedBack((q) => track(q + s), 0, t) * FAR; if (at > 1) last = at; } return last; },
    };
  }
  if (kind === 1) {
    const [u, root] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), y = r.pick([3, 4, 6, 7, 8, 9, 12, 14, 15, 21, 24]), back = (u * y) / root, light = y / root;
    return {
      question: `${a} ${what} flies past at ${num(u * 100)}% of light speed, where the root √(1 − v²) is ${root}. Right now it's exactly beside you, ${y} m away. How far before this point of its path was it when the news reaching you now set out?`,
      right: { value: back, why: `The light traveled ${num(light)} m along a slanted line, and meanwhile the charge covered ${u} times as much, ${num(back)} m. You can check that ${mid(back)}² + ${y}² = ${mid(light)}².` },
      wrong: [
        { value: u * y, why: `You let the light come straight across, ${y} m. But it set out from farther back, so its path was longer and slanted.`, mistake: "one-part-only", work: [`${u} × ${y} = ${num(u * y)} m`] },
        { value: light, why: "That's how far the light traveled. The charge is slower than that.", mistake: "stopped-early", work: [`${y} / ${root} = ${num(light)} m`] },
        { value: 0, why: "That would only be right if news took no time. It set out when the charge was still on its way toward you.", mistake: "news-timing" },
        { value: y / u, why: "You divided by the speed. A slow charge moves only a little while the light is on its way.", mistake: "upside-down", work: [`${y} / ${u} = ${num(y / u)} m`] },
      ],
      typed: { unit: "m", hint: "Say the light travels a distance r. In the same time the charge goes v r. With your distance from the path, these make a right triangle." },
      solution: [`Say the light traveled a distance r. In the same time the charge went v r = ${u} r.`, `The three distances make a right triangle: r² = (${u} r)² + ${y}².`, `So r² (1 − ${num(u * u, 4)}) = ${y * y}, and r = ${y} / ${root} = ${mid(light)} m.`, `The charge was ${u} × ${mid(light)} = ${num(back)} m before this point.`],
      sense: "The news left from back there, and yet your field points straight away from the charge right beside you.",
      proof: () => solve((X) => Math.hypot(X, y) - X / u, 0.001, 100 * y),
    };
  }
  const [ax, b, R] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [12, 9, 15], [9, 12, 15], [15, 8, 17]] as const), X = ax - v * R, share = X / b;
  if (Math.abs(X) < 0.4) return null;
  const say = (n: number) => num(n);
  return {
    question: `The news reaching you now left ${what === "electron" ? "an" : "a"} ${what} when you were ${ax} m ahead of it along its path and ${b} m out to the side, so ${R} m away. It was flying at ${v} of light speed, and nothing has disturbed it since. Count the sideways part of its field at your position as 1. How large is the part along the path, then? Forward is plus.`,
    right: { value: share, text: say(share), why: `While the light traveled ${R} m, the charge went ${num(v * R)} m. So now you're ${ax} − ${num(v * R)} = ${num(X)} m ahead of it, and ${num(X)} / ${b} = ${num(share)}.` },
    wrong: [
      { value: ax / b, text: say(ax / b), why: "That field would point away from the old position. The charge has moved on since then, and the field allows for that.", mistake: "from-old-place", work: [`${ax} / ${b} = ${num(ax / b)}`] },
      { value: -share, text: say(-share), why: `The size is right. But you're ${X > 0 ? "ahead of" : "behind"} the charge now, and the field points away from it.`, mistake: "lost-sign", work: [`${num(v * R)} − ${ax} = ${num(-X)}`, `${num(-X)} / ${b} = ${num(-share)}`] },
      { value: (ax - R) / b, text: say((ax - R) / b), why: "You let the charge move as far as the light, but it's slower.", mistake: "one-part-only", work: [`${ax} − ${R} = ${num(ax - R)}`, `${num(ax - R)} / ${b} = ${num((ax - R) / b)}`] },
      { value: X, text: say(X), why: `That's your position now, in meters along the path from the charge. Divide it by the ${b} m to the side.`, mistake: "stopped-early", work: [`${ax} − ${num(v * R)} = ${num(X)}`] },
    ],
    solution: [`The light traveled ${R} m. In the same time the charge went ${v} × ${R} = ${num(v * R)} m.`, `So now you're ${ax} − ${num(v * R)} = ${num(X)} m ahead of it${X < 0 ? ", which means behind it," : ""} and still ${b} m to the side.`, "The field points straight away from the present position, so its two parts are in the same ratio as these two distances.", `Along the path: ${num(X)} / ${b} = ${num(share)} for every 1 to the side.`],
    sense: X > 0 ? "It's positive, so the field leans forward, as it should when you're ahead of the charge." : "It's negative, so the field leans backward, because the charge has already gone past you.",
    proof: () => { const [ex, ey] = arrowAt((s) => [v * (s + R), 0], ax, b); return ex / ey; },
  };
}

type Arrow = readonly [number, number, number];
const cross = (a: Arrow, b: Arrow): Arrow => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** East, north, up and back: x, y and z on the ground. */
const WAYS: [name: string, way: Arrow, place: string][] = [["east", [1, 0, 0], "to the east of"], ["north", [0, 1, 0], "to the north of"], ["up", [0, 0, 1], "above"], ["west", [-1, 0, 0], "to the west of"], ["south", [0, -1, 0], "to the south of"], ["down", [0, 0, -1], "below"]];
const nameOfWay = (a: Arrow) => WAYS.find(([, w]) => w[0] * a[0] + w[1] * a[1] + w[2] * a[2] > 0.99 * Math.hypot(...a))![0];
/** B around a slow charge at the middle, as the curl of A = v φ, found with small steps. */
const curlAt = (v: Arrow, at: Arrow): Arrow => {
  const A = (p: Arrow, i: number) => v[i] / Math.hypot(...p), h = 1e-4;
  const d = (i: number, along: number) => { const step = (s: number): Arrow => [at[0] + (along === 0 ? s : 0), at[1] + (along === 1 ? s : 0), at[2] + (along === 2 ? s : 0)]; return (A(step(h), i) - A(step(-h), i)) / (2 * h); };
  return [d(2, 1) - d(1, 2), d(0, 2) - d(2, 0), d(1, 0) - d(0, 1)];
};
/** Speeds in units of 10⁷ m/s, and the electric field that such a beam really has some millimeters or centimeters beside it, in V/m. */
const BEAMS = [["The electron beam in an old television tube", [2, 3, 4, 5], [150, 300, 450, 600]], ["The electron beam in an X-ray tube", [8, 9, 10, 12], [300, 600, 900, 1200, 1500, 1800]], ["A strong proton beam in an accelerator", [6, 9, 12, 15, 18], [300, 600, 900, 1200, 1500, 1800, 3000]], ["The electron beam in a welding machine", [15, 18, 21], [300, 450, 600, 900, 1200, 1500]], ["A beam of ions in a laboratory", [0.1, 0.2, 0.3, 0.5], [450, 600, 900, 1200, 1500]]] as const;

function makeRings(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [beam, speeds, fields] = r.pick(BEAMS), v = r.pick(speeds), E = r.pick(fields), B = (v * 1e7 * E) / (C * C) * 1e9, ahead = r.chance(0.2);
    if (B < 0.5) return null;
    if (ahead) return {
      question: `A single fast electron is flying toward you at ${num(v * 1e7)} m/s. You're straight ahead of it, exactly on its line, and its electric field there is ${num(E)} V/m. How strong is its magnetic field where you are?`,
      right: { value: 0, text: "0 nT", why: "Straight ahead E points along the motion, so v × E is zero. The magnetic rings run around the path, and you're in the middle of them." },
      wrong: [
        { value: B, text: `${num(B)} nT`, why: "That would be right out to the side, where E is at a right angle to the motion. Straight ahead, E points along it.", mistake: "along-across", work: [`${num(v * 1e7)} × ${num(E)} / (9 × 10¹⁶) = ${num(B)} × 10⁻⁹ T`] },
        { value: (E / C) * 1e9, text: `${num((E / C) * 1e9)} nT`, why: "E = c B is for light. This is a flying charge, and you're in front of it.", mistake: "wrong-regime", work: [`${num(E)} / (3 × 10⁸) = ${num((E / C) * 1e9)} × 10⁻⁹ T`] },
      ],
      solution: ["B is (v × E)/c², and a cross product only counts the part of E at right angles to the motion.", "Straight ahead E points along the motion, so there's no such part.", "So B is zero there, however fast the charge is."],
      sense: "Think of the rings around a wire. There's no ring on the line of the wire itself.",
      proof: () => Math.hypot(...curlAt([1, 0, 0], [1, 0, 0])),
    };
    const made: Made = {
      question: `${beam} flies at ${num(v * 1e7)} m/s. Beside it, at a right angle to the beam, its electric field is ${num(E)} V/m. How strong is its magnetic field there? Use c = 3 × 10⁸ m/s, and answer in nanotesla, 10⁻⁹ T.`,
      right: { value: B, why: `B = v E/c² = ${num(v * 1e7)} × ${num(E)} / (9 × 10¹⁶) = ${num(B)} × 10⁻⁹ T.` },
      wrong: [
        { value: (E / (v * 1e7)) * 1e9, why: "That's E divided by v, from the rule for a flyer who finds no electric field. Here someone riding along finds no magnetic one, so B = v E/c².", mistake: "upside-down", work: [`${num(E)} / (${num(v * 1e7)}) = ${num((E / (v * 1e7)) * 1e9)} × 10⁻⁹ T`] },
        { value: (E / C) * 1e9, why: "E = c B is for light. The beam is slower, so its B is weaker than that.", mistake: "wrong-regime", work: [`${num(E)} / (3 × 10⁸) = ${num((E / C) * 1e9)} × 10⁻⁹ T`] },
        { value: 0, why: "Someone riding along finds no magnetic field. But for you the charges are moving, and moving charge is a current.", mistake: "same-field-for-all" },
      ],
      typed: { unit: "nT", hint: "Use B = v E/c², since E is at a right angle to the motion." },
      solution: ["For someone riding along, the beam is at rest and has no magnetic field. So for you B = (v × E)/c².", "E is at a right angle to the motion, so all of it counts.", `B = ${num(v * 1e7)} × ${num(E)} / (3 × 10⁸)² = ${num(B)} × 10⁻⁹ T, or ${num(B)} nT.`],
      sense: `The Earth's field is about 50,000 nT. ${B < 5000 ? "This is much weaker, which is normal for a small beam." : "So this is a strong beam."}`,
      proof: () => { const flyer = Math.hypot(...curlAt([(v * 1e7) / C, 0, 0], [0, 1, 0])); return ((flyer * E) / C) * 1e9; },
    };
    return r.chance(0.3) ? withChoices(made) : made;
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [flight, d] = r.pick(WAYS), [, s, place] = r.pick(WAYS.filter(([, w]) => w[0] * d[0] + w[1] * d[1] + w[2] * d[2] === 0)), negative = r.chance(0.4), q = negative ? -1 : 1;
      const E: Arrow = [q * s[0], q * s[1], q * s[2]], B = cross(d, E), right = nameOfWay(B), other = nameOfWay([-B[0], -B[1], -B[2]]), e = nameOfWay(E), cap = (t: string) => `${t.charAt(0).toUpperCase()}${t.slice(1)}`;
      return {
        question: `${negative ? "An electron" : "A proton"} flies straight ${flight}. Right now it's passing a tiny compass, which sits ${place} its path. Which way does the magnetic field of the ${negative ? "electron" : "proton"} point at the compass?`,
        right: { value: right, text: cap(right), why: `At the compass, E points ${e}, ${negative ? "toward the electron" : "away from the proton"}. Point your fingers along the motion, ${flight}, and curl them ${e}. Your thumb points ${right}.` },
        wrong: [
          { value: other, text: cap(other), why: negative ? "That would be right for a positive charge. The field of an electron points toward it, and that flips B." : "That's E × v. In v × E the motion comes first, and swapping the two flips the result.", mistake: "lost-sign" },
          { value: e, text: cap(e), why: "That's the direction of E. The magnetic field is at a right angle to it.", mistake: "along-across" },
          { value: flight, text: cap(flight), why: "That's the direction the charge is flying. The magnetic field runs in rings around the path, never along it.", mistake: "along-across" },
        ],
        solution: [`E points ${negative ? "toward a negative charge" : "away from a positive charge"}. At the compass, that's ${e}.`, "B points along v × E.", `Point your fingers along the motion, ${flight}, and curl them toward E, ${e}. Your thumb points ${right}.`],
        sense: `You can also think of ${negative ? "an electron as a current against its motion" : "a proton as a current along its motion"}. The rings go around a current the way your right fingers curl around your thumb.`,
        proof: () => nameOfWay(curlAt([q * d[0], q * d[1], q * d[2]], s)),
      };
    }
    if (kind === 1) {
      const [x, y, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 6, 10], [15, 8, 17], [8, 15, 17]] as const), v = r.pick([0.3, 0.6, 0.9, 1.2, 1.5, 3]), E = r.pick([300, 450, 600, 900, 1500, 3000]), whole = (v * 1e7 * E) / (C * C) * 1e9, B = (whole * y) / c;
      // An ion with one missing electron gives 1,440 V/m at a micrometer, and no ion has lost more than about 90.
      if (E > (90 * 1440) / (c * c)) return null;
      return {
        question: `A heavy ion in a laboratory moves at ${num(v * 1e7)} m/s, slow enough that its field is just Coulomb's. Take a point ${x} µm ahead of it along its path and ${y} µm out to the side, where the electric field is ${num(E)} V/m. How strong is the magnetic field there, in nanotesla (10⁻⁹ T)?`,
        right: { value: B, why: `Only the part of E at right angles to the motion counts, and that's ${y}/${c} of it. So B = v E/c² × ${y}/${c} = ${num(B)} nT.` },
        wrong: [
          { value: whole, why: "You used all of E. A cross product only counts the part at right angles to the motion.", mistake: "one-part-only", work: [`${num(v * 1e7)} × ${num(E)} / (9 × 10¹⁶) = ${num(whole)} × 10⁻⁹ T`] },
          { value: (whole * x) / c, why: `That's the fraction along the motion. For the part across it, the ${y} goes in the numerator.`, mistake: "along-across", work: [`${mid(whole)} × ${x} / ${c} = ${num((whole * x) / c)} nT`] },
          { value: ((E * y) / c / C) * 1e9, why: "E = c B is for light. The ion is slower than light, so its B is weaker.", mistake: "wrong-regime", work: [`${num(E)} × ${y} / ${c} / (3 × 10⁸) = ${num(((E * y) / c / C) * 1e9)} × 10⁻⁹ T`] },
        ],
        typed: { unit: "nT", hint: "E points straight away from the ion. What fraction of it is at right angles to the motion?" },
        solution: [`E points straight away from the ion, along a line that goes ${x} ahead and ${y} to the side, so it's √(${x}² + ${y}²) = ${c} long.`, `The part at right angles to the motion is ${y}/${c} of ${num(E)} V/m, which is ${mid((E * y) / c)} V/m.`, `B is v/c² times that: ${num(v * 1e7)} × ${mid((E * y) / c)} / (9 × 10¹⁶) = ${num(B)} × 10⁻⁹ T.`],
        sense: "The closer the point is to the line of flight, the smaller this fraction gets, and right on the line B is zero.",
        proof: () => { const b = Math.hypot(...curlAt([(v * 1e7) / C, 0, 0], [x, y, 0])), e = 1 / (x * x + y * y); return ((b / e) * E * 1e9) / C; },
      };
    }
    const v1 = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]), v2 = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]), what = r.pick(["electrons", "protons"]), share = (v1 * v2) / 100;
    return {
      question: `Two ${what} fly side by side in the same direction, ${v1 === v2 ? `both at ${v1}%` : `one at ${v1}% and the other at ${v2}%`} of light speed. At these speeds each one's field is nearly Coulomb's. The electric force pushes them apart, and the magnetic force pulls them together. How large is the magnetic force, as a percentage of the electric one?`,
      right: { value: share, why: `B is v₁ E/c² and the force is q v₂ B. So the ratio is ${num(v1 / 100)} × ${num(v2 / 100)} = ${num(share / 100)}, or ${num(share)}%.` },
      wrong: [
        { value: v1, why: "One speed makes the magnetic field, and the other is needed to feel it. You used only one of them.", mistake: "one-part-only", work: [`v₁/c = ${num(v1 / 100)}, so ${v1}%`] },
        { value: v1 + v2, why: "The two speeds don't add. One is a factor in B, and the other is a factor in the force.", mistake: "upside-down", work: [`${v1} + ${v2} = ${v1 + v2}%`] },
        { value: 100, why: "The magnetic force only catches up with the electric one near light speed. These two are far below that.", mistake: "wrong-regime" },
      ],
      typed: { unit: "%", hint: "First find the B of one charge at the position of the other. Then use the force q v B on that one." },
      solution: [`At the second charge, the first one makes an electric field E and a magnetic field B = v₁ E/c².`, "The electric force on the second is q E. The magnetic force on it is q v₂ B = q E × v₁ v₂/c².", `So the magnetic one is v₁ v₂/c² = ${num(v1 / 100)} × ${num(v2 / 100)} = ${num(share / 100)} of the electric one.`, `That's ${num(share)}%.`],
      sense: "For slow charges, magnetism is a small correction. In a wire it wins only because the electric forces of plus and minus cancel.",
      proof: () => { const q = 1.6e-19, d = 1e-6, E = (9e9 * q) / d ** 2, B = (1e-7 * q * ((v1 / 100) * C)) / d ** 2; return (100 * q * ((v2 / 100) * C) * B) / (q * E); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [v, g] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.96, 0.28], [0.866, 0.5], [0.98, 0.2], [0.995, 0.1]] as const), F = r.pick([10, 20, 25, 40, 50, 80, 100, 120, 200, 230]), what = r.pick(["protons", "electrons", "ions of the same kind"]), vv = round(1 - g * g, 4);
    return {
      question: `Two ${what} fly side by side, both at ${num(v * 100)}% of light speed, where the root √(1 − v²) is ${g}. For someone riding along they're at rest and push each other apart with ${F} pN. You're standing in the laboratory. How large is the total force you find on each of them?`,
      right: { value: F * g, why: `For you the electric push is stronger, ${F} / ${g} = ${num(F / g)} pN. But there's also a magnetic pull, v² times as strong. What's left is ${F} × ${g} = ${num(F * g)} pN.` },
      wrong: [
        { value: F / g, why: "That's the electric push alone. For you both charges are moving, so there's a magnetic force, too, and it pulls them together.", mistake: "one-part-only", work: [`${F} / ${g} = ${num(F / g)} pN`] },
        { value: F, why: "Forces aren't the same for everyone. You find a stronger E than the rider does, and a B that the rider doesn't find at all.", mistake: "same-field-for-all" },
        { value: (F / g) * (1 + vv), why: "You added the magnetic force. But two charges flying the same way pull on each other magnetically, like two wires with currents in the same direction.", mistake: "lost-sign", work: [`${mid(F / g)} × (1 + ${vv}) = ${num((F / g) * (1 + vv))} pN`] },
        { value: F * g * g, why: "You included the magnetic pull, but not that E is stronger to the side of a fast charge.", mistake: "one-part-only", work: [`${F} × (1 − ${vv}) = ${num(F * g * g)} pN`] },
      ],
      typed: { unit: "pN", hint: "Two forces act on each charge. To the side of a fast charge E is stronger, by 1 over the root, and B = v E/c²." },
      solution: [`Each charge is to the side of the other, so for you E is stronger than at rest, and the electric push is ${F} / ${g} = ${mid(F / g)} pN.`, `With c = 1, B is v E, and the force from it is v B = v² E. It pulls inward, so it takes away a fraction v² = 1 − ${g}² = ${vv}.`, `What's left is ${mid(F / g)} × (1 − ${vv}) = ${mid(F / g)} × ${num(g * g)}.`, `One root cancels: ${F} × ${g} = ${num(F * g)} pN.`],
      sense: "Near the speed of light almost nothing is left. That's why a beam of equal charges doesn't burst apart right away.",
      // Another way: no fields at all. The sideways momentum is the same for both, but by your clock it takes longer to build up.
      proof: () => { const momentum = F * 1, seconds = 1 / Math.sqrt(1 - (1 - g * g)); return momentum / seconds; },
    };
  }
  if (kind === 1) {
    const v1 = r.pick([5, 8, 10, 12, 15, 20]), v2 = r.pick([5, 8, 10, 12, 15, 20]), d = r.pick([1, 2, 3, 4, 5]), F = round(230 / (d * d), 3), miss = (F * v1 * v2) / 1e4;
    return {
      question: `Electron 1 flies along a line at ${v1}% of light speed. Straight ahead of it, ${d} nm away, electron 2 is just crossing that line at a right angle, at ${v2}% of light speed. The electric push on each is about ${num(F)} pN. One of them also feels a magnetic force, with nothing on the other one to match it. How large is it?`,
      right: { value: miss, why: `Electron 1 is to the side of electron 2's motion and feels its B, which gives ${num(v1 / 100)} × ${num(v2 / 100)} of the electric push. Electron 2 is straight ahead of electron 1, where there's no B.` },
      wrong: [
        { value: 0, why: "You trusted that every push has an equal push back. For two moving charges alone, that isn't so. The field takes up the rest.", mistake: "only-the-particles" },
        { value: (F * v1) / 100, why: "You need both speeds, electron 2's to make B and electron 1's to feel it.", mistake: "one-part-only", work: [`${num(F)} × ${num(v1 / 100)} = ${num((F * v1) / 100)} pN`] },
        { value: (F * v2) / 100, why: "You need both speeds, electron 2's to make B and electron 1's to feel it.", mistake: "one-part-only", work: [`${num(F)} × ${num(v2 / 100)} = ${num((F * v2) / 100)} pN`] },
        { value: F, why: "That's the electric push, and the other electron gets very nearly the same push back.", mistake: "stopped-early" },
      ],
      typed: { unit: "pN", hint: "Which of the two is to the side of the other's path, and which is straight ahead?" },
      solution: ["Electron 2 is straight ahead of electron 1, where electron 1 makes no magnetic field. So electron 2 feels only the electric push.", "Electron 1 is at a right angle to the path of electron 2, where B = v₂ E/c² is strongest.", `Electron 1 is moving, so it feels q v₁ B, which is v₁ v₂/c² = ${num(v1 / 100)} × ${num(v2 / 100)} = ${num((v1 * v2) / 1e4)} of the electric push.`, `${num(F)} × ${num((v1 * v2) / 1e4)} = ${num(miss)} pN, across the line. Nothing on electron 2 matches it.`],
      sense: `So in each second the two electrons together gain ${num(miss)} × 10⁻¹² kg·m/s of momentum across the line, and the field loses just as much.`,
      proof: () => { const b1at2 = Math.hypot(...curlAt([v1 / 100, 0, 0], [d, 0, 0])), b2at1 = Math.hypot(...curlAt([0, v2 / 100, 0], [-d, 0, 0])); return Math.abs((v1 / 100) * b2at1 - (v2 / 100) * b1at2) * d * d * F; },
    };
  }
  const n = r.pick([1, 2, 3, 4, 5, 6, 8]), cm = r.pick([1, 2, 3, 4, 5, 6, 8]), [v, share] = r.pick([[C, "almost the speed of light"], [C / 2, "half the speed of light"], [C / 5, "a fifth of the speed of light"]] as const), I = n * 1e11 * 1.6e-19 * v, B = (2e-7 * I * 1e6) / (cm / 100);
  return {
    question: `A long thin beam has ${n} × 10¹¹ protons in each meter, each with a charge of 1.6 × 10⁻¹⁹ C, and they fly at ${share}. How strong is the magnetic field ${cm} cm from the beam, in µT? Near a long wire B is 2 × 10⁻⁷ × current / distance, and c is 3 × 10⁸ m/s.`,
    right: { value: B, why: `The charge that goes by in one second is the current, ${num(I)} A. Then 2 × 10⁻⁷ × ${num(I)} / ${num(cm / 100)} = ${num(B)} × 10⁻⁶ T.` },
    wrong: [
      { value: B / (cm / 100), why: "You divided by the square of the distance, as you would for a single charge. The field of a long line falls off more slowly.", mistake: "wrong-power", work: [`2 × 10⁻⁷ × ${num(I)} / ${num(cm / 100)}² = ${num(B / (cm / 100))} × 10⁻⁶ T`] },
      ...(v === C ? [{ value: 0, why: "That's what someone riding along finds. For you the protons are moving, and that's a current.", mistake: "same-field-for-all" }] : [{ value: (B * C) / v, why: `You let the protons fly at the full speed of light, but they go at ${share}.`, mistake: "one-part-only", work: [`${n} × 10¹¹ × 1.6 × 10⁻¹⁹ × 3 × 10⁸ = ${num((I * C) / v)} A`] }]),
    ],
    typed: { unit: "µT", hint: "How much charge goes by in one second? That's the current." },
    solution: [`One meter of beam holds ${n} × 10¹¹ × 1.6 × 10⁻¹⁹ = ${num(n * 1.6e-8)} C.`, `In one second ${num(v)} meters of beam go by, so the current is ${num(n * 1.6e-8)} × ${num(v)} = ${num(I)} A.`, `A long beam has the same field as a long wire, so B = 2 × 10⁻⁷ × ${num(I)} / ${num(cm / 100)} = ${num(B)} × 10⁻⁶ T.`],
    sense: "The Earth's field is about 50 µT. Add up the rings of all the single protons, and you get the rings around a wire.",
    // Another way: add up v × E/c² of the protons one after the other.
    proof: () => { const y = cm / 100, one = (x: number) => (9e9 * 1.6e-19 * y) / Math.hypot(x, y) ** 3; return ((area(one, -80 * y, 80 * y, 40000) * n * 1e11 * v) / (C * C)) * 1e6; },
  };
}

/** Pairs of labels, as the lesson orders them. */
const third = (a: string, b: string) => "xyz".split("").find((c) => c !== a && c !== b)!;
const PAIR: Record<string, string> = { x: "yz", y: "zx", z: "xy" };
const WORLDS = [[1, "one direction of space, x"], [4, "four directions of space, x, y, z and w"], [5, "five directions of space"], [6, "six directions of space"]] as const;

const makePairs = fromCases({
  1: [
    (r) => {
      const [n, space] = r.pick(WORLDS), b = (n * (n - 1)) / 2, all = n + b, table = (n + 1) ** 2, who = r.pick(PEOPLE);
      return {
        question: `${who} is writing a story about a world with time and ${space}. How many numbers describe the electric and magnetic field at one point there?`,
        right: n === 1 ? ["1: 1 for E and none for B", "The labels are t and x, and they make just one pair, tx. A pair without t would need two directions of space."] : [`${all}: ${n} for E and ${b} for B`, `Time makes a pair with each of the ${n} directions, and those are E. The ${n} directions make ${b} pairs among themselves, and those are B.`],
        wrong: [
          [`${2 * n}: ${n} for E and ${n} for B`, `You gave B one number for each direction, like E. But B counts pairs of directions, and here there ${b === 0 ? "are none" : `are ${b}`}.`, "b-is-an-arrow"],
          [`${table}: one for each choice of two labels`, `The table does have that many squares. But the same label twice gives zero, and swapping two labels only flips the sign.`, "stopped-early", [`${n + 1} × ${n + 1} = ${table}`]],
        ],
        solution: [`Write down all the labels: t and ${n === 1 ? "x" : `the ${n} directions of space`}.`, `Pairs with t, which belong to E: ${n}.`, `Pairs without t, which belong to B: ${n} × ${n - 1} / 2 = ${b}.`, `Together: ${all}.`],
        sense: "In our world the same count gives 3 for E and 3 for B. It's just luck that the two are equal.",
        because: `The whole table has ${table} numbers. Take away the ${n + 1} zeros on its diagonal, and halve the rest, because every pair is in there twice. That leaves ${all}.`,
      };
    },
    (r) => {
      const c = r.pick(["x", "y", "z"]), p = PAIR[c], [a, b] = p, back = r.chance(0.5);
      return back ? {
        question: `The pair of labels ${p} has no t in it. Which part of the fields does it hold?`,
        right: [`B_${c}`, `Without a t it's magnetic, and we draw the arrow along the direction that the pair leaves out, ${c}.`],
        wrong: [[`E_${c}`, "The electric parts are the pairs with a t.", "b-is-an-arrow"], [`B_${a} and B_${b}, half and half`, "It's a single number, and it belongs to the pair, not to each of its labels.", "b-is-an-arrow"]],
        solution: ["A pair without a t belongs to B, and a pair with a t to E.", `Which of the three parts of B? The one whose direction is missing from the pair, ${c}.`, `So ${p} holds B_${c}.`],
        sense: `B_${c} is made from the slope of A_${b} along ${a} and the slope of A_${a} along ${b}. Only ${a} and ${b} go into it, and ${c} doesn't.`,
        because: `Someone flying along ${c} finds B_${c} unchanged. That only fits a pair that contains neither t nor ${c}.`,
      } : {
        question: `Which pair of labels does B_${c} belong to?`,
        right: [p, `It's made from the slope of A_${b} along ${a}, minus the slope of A_${a} along ${b}.`],
        wrong: [[`t${c}`, `That pair holds the slope of φ along ${c} and the change of A_${c} in time, so it's E_${c}.`, "b-is-an-arrow"], [`${c}${c}`, "The same label twice gives zero, because the two terms are identical.", "b-is-an-arrow"]],
        solution: [`B_${c} is the ${c} part of the curl of A.`, `It tells you how much A circles in the flat sheet of ${a} and ${b}.`, `So its pair is ${p}, the one that leaves out ${c}.`],
        sense: "Each part of B is named after the direction that's missing from its pair.",
        because: `When a wheel turns in the flat sheet of ${a} and ${b}, its axle sticks out along ${c}. We name it after the axle, but the turning is in the sheet.`,
      };
    },
    (r) => {
      const c = r.pick(["x", "y", "z"]), [a, b] = r.chance(0.5) ? PAIR[c] : ["t", c], n = r.not(-9, 9, [0]);
      return {
        question: `At some point F_${a}${b} is ${num(n)}. What is F_${b}${a} there?`,
        right: [num(-n), "Swap the two labels, and the two terms change places. One of them has a minus sign, so the whole thing flips its sign."],
        wrong: [[num(n), "The two terms aren't added. They have opposite signs, so the order matters.", "lost-sign"], ["0", "You get zero only when both labels are the same.", "stopped-early"], ["It can be any number", "Then the field would need twice as many numbers. But both squares of the table are made from the same two terms.", "one-part-only"]],
        solution: [`F_${a}${b} is ∇_${a} A_${b} − ∇_${b} A_${a}.`, `F_${b}${a} is ∇_${b} A_${a} − ∇_${a} A_${b}.`, `These are the same two terms the other way around, so it's ${num(-n)}.`],
        sense: "That's why half of the table tells you nothing new.",
        because: "Add the two lines, and every term meets itself with the opposite sign. So the two have to add up to zero.",
      };
    },
    (r) => {
      const c = r.pick(["x", "y", "z"]), time = r.chance(0.5);
      return {
        question: time ? `One of the pairs of labels contains the change of A_${c} in time. Which field is that?` : `One of the pairs of labels contains the slope of the voltage φ along ${c}. Which field is that?`,
        right: [`E_${c}`, time ? `"In time" means the label t, and A_${c} brings the label ${c}. So the pair is t${c}.` : `φ is the t part of its four-vector, and the slope brings the label ${c}. So the pair is t${c}.`],
        wrong: [[`B_${c}`, `B has no t in its pairs. B_${c} is made from slopes of A along the other two directions.`, "b-is-an-arrow"], ["None, because it isn't a field", "On its own it isn't a whole field, that's true. But together with the second term of its pair, it is.", "one-part-only"]],
        solution: [time ? `A change in time has the label t, and A_${c} has the label ${c}.` : `A slope along ${c} has the label ${c}, and φ is A_t, with the label t.`, `So the pair is t${c}, and pairs with a t are electric.`, `Together with the ${time ? `slope of φ along ${c}` : `change of A_${c} in time`} it makes E_${c}.`],
        sense: "This is the formula E = −∇φ − ∂A/∂t, written with labels.",
        because: "The units agree. φ is in volts, so its slope is in volts per meter, and so is the change of A in each second. That's the unit of E.",
      };
    },
  ],
  2: [
    (r) => {
      const m = r.pick(["x", "y", "z"]), [a, b] = "xyz".replace(m, "");
      return {
        question: `You fly along ${m}. Which of the six parts of E and B are the same for you as for someone at rest?`,
        right: [`E_${m} and B_${m}`, `The pair of B_${m} contains neither t nor ${m}. The pair of E_${m} contains both, and there the mixing cancels out.`],
        wrong: [[`E_${a}, E_${b}, B_${a} and B_${b}`, "It's the other way around. The parts across the motion are the ones that mix.", "along-across"], [`Only E_${m}`, `B_${m} stays the same, too. Its pair ${PAIR[m]} has neither of the two labels that mix.`, "one-part-only"], ["None, since all of them mix", "Only t and the direction of the motion mix. A pair with neither of them can't change.", "one-part-only"]],
        solution: [`When you fly along ${m}, the labels t and ${m} mix, and ${a} and ${b} stay the same.`, `The pair ${PAIR[m]} has neither of the labels that mix, so B_${m} stays the same.`, `The pair t${m} has both. Multiply it out, and tt and ${m}${m} are zero, and what's left is the old t${m}. So E_${m} stays the same, too.`],
        sense: "The parts along the motion stay the same. That's a rule worth remembering.",
        because: "Think of flying through a capacitor from one plate to the other. Its gap gets shorter, but the charge on each square meter stays the same, and so does the field along the motion.",
      };
    },
    (r) => {
      const m = r.pick(["x", "y", "z"]), c = r.pick("xyz".replace(m, "").split("")), o = third(m, c), electric = r.chance(0.5), [F, G] = electric ? ["E", "B"] : ["B", "E"], pair = electric ? `t${c}` : PAIR[c], into = electric ? PAIR[o] : `t${o}`;
      return {
        question: `Someone flies along ${m}. Part of the ${F}_${c} that this flyer finds comes from the ${electric ? "magnetic" : "electric"} field of someone at rest. From which part of it?`,
        right: [`From ${G}_${o}`, `${F}_${c} belongs to the pair ${pair}. The motion mixes some ${electric ? m : "t"} into the ${electric ? "t" : m}, and that gives the pair ${into}, up to a sign.`],
        wrong: [[`From ${G}_${c}`, `E and B don't mix under the same name, because each part of B is named after the direction missing from its pair.`, "b-is-an-arrow"], [`From ${G}_${m}`, "The part along the motion stays the same and mixes with nothing.", "along-across"]],
        solution: [`${F}_${c} belongs to the pair ${pair}.`, `Flying along ${m} mixes t and ${m}. In this pair, ${electric ? `the t picks up some ${m}` : `the ${m} picks up some t`}.`, `So we get the pair ${into} (perhaps with its labels swapped), and that's ${G}_${o}.`],
        sense: `The motion, ${F}_${c} and ${G}_${o} point along ${m}, ${c} and ${o}, all at right angles to each other, as in a cross product.`,
        because: `The term is ${electric ? "v × B" : "v × E"}. With v along ${m}, its part along ${c} can only come from a field along ${o}.`,
      };
    },
    (r) => {
      const [n, count] = r.pick([[4, 6], [5, 10], [2, 1]] as const), what = r.pick(["a spinning top", "a turning wheel", "a spinning dancer"]);
      return {
        question: `A rotation belongs to pairs of directions, just like B. How many numbers does it take to say how ${what} turns in a space with ${n} directions?`,
        right: [n === 2 ? "One" : String(count), n === 2 ? "There's only the pair xy. A thing in a flat world can turn one way or the other, and that's all." : `${n} directions make ${n} × ${n - 1} / 2 = ${count} pairs, and something can turn in each of them.`],
        wrong: [[n === 2 ? "Two" : String(n), "That's one for each direction. But a rotation goes from one direction toward another, so it needs two of them.", "b-is-an-arrow"], [n === 2 ? "None, since there's no axis" : "3, as in our world", n === 2 ? "It's true that there's no direction left for an axis. But a coin on a table can turn without one." : "Three is the number of pairs you get from three directions. With more directions there are more pairs.", n === 2 ? "b-is-an-arrow" : "wrong-regime"]],
        solution: ["To turn means to go from one direction toward another, so every rotation belongs to a pair of directions.", `Count the pairs you can make from ${n}: ${n} × ${n - 1} / 2 = ${count}.`, `It takes ${count === 1 ? "one number" : `${count} numbers`}.`],
        sense: "Three directions make exactly three pairs. That's the only reason we can describe a rotation by an axis, with an arrow.",
        because: n === 2 ? "Try it with a coin on a table. One number with a sign says it all: how fast, and which way." : "List them. Pair the first direction with each of the others, then the second with each one that's left, and so on until there are none.",
      };
    },
    (r) => {
      const [m, c] = r.pick([["x", "y"], ["y", "x"]] as const), who = r.pick(["A beetle", "A tiny robot", "An ant"]);
      return {
        question: `A flat world has only the directions x and y, and B there is a single number with no direction. ${who} runs along ${m} through a place where someone at rest finds only B. What else does the runner find?`,
        right: [`An electric field along ${c}`, `B is the pair xy. When you run along ${m}, some of it turns up in the pair t${c}, and that's E_${c}.`],
        wrong: [[`An electric field along ${m}, the way it runs`, `That would be the pair t${m}, and it mixes only with itself.`, "along-across"], ["Nothing, since B has no direction there to run across", "The motion still mixes the labels, and a single number is enough for that.", "b-is-an-arrow"], ["Nothing, a field is a field", "E and B are parts of one thing, and how much of each you find depends on how you move.", "same-field-for-all"]],
        solution: ["In this world the pairs are tx, ty and xy. The first two are E, and xy is B.", `Running along ${m} mixes t and ${m}.`, `So the runner's pair t${c} picks up some of xy. That's an electric field along ${c}, at a right angle to the motion.`],
        sense: "It works the same way for us. When you move through a magnetic field, you find an electric one at a right angle to your motion.",
        because: `A charge running alongside has to curve, because B bends its path. But for the runner this charge is at rest, and only an electric field can push it to the side.`,
      };
    },
    {
      question: "We draw both a torque and a magnetic field as an arrow. Why does that work in our world?",
      right: ["Because three directions make just three pairs", "Both are really numbers that belong to pairs. Each pair leaves out one direction, and we draw the arrow along it. That only works with as many pairs as directions."],
      wrong: [["Because both really point along a direction", "Look for that direction on a turning wheel. Every bit of the wheel moves in the flat sheet, and nothing moves along the axle.", "b-is-an-arrow"], ["Because every quantity in physics is an arrow or a plain number", "There are other kinds. A package with two labels is one of them.", "b-is-an-arrow"]],
      solution: ["A torque x F_y − y F_x is made from the pair xy, and so is B_z.", "The directions x, y and z make the pairs yz, zx and xy, just three.", "Each pair leaves out one direction, so an arrow with three parts can hold them all."],
      sense: "In a flat world a torque is just one number, and nobody there would think of drawing an arrow.",
      because: "Try it with four directions. They make six pairs, and an arrow with four parts can't hold six numbers.",
    },
  ],
  3: [
    (r) => {
      const m = r.pick(["x", "y", "z"]), E = r.int(2, 9), v = r.pick(["0.6", "0.8", "0.9"]);
      return {
        question: `You fly along ${m} at ${v} of light speed through a field with E_${m} = ${E}. Both labels of the pair t${m} mix, so why is your E_${m} still ${E}?`,
        right: [`Because the two mixings of t and ${m} cancel each other out`, `tt and ${m}${m} are zero, and ${m}t is minus t${m}. That leaves (1 − v²) t${m} in the numerator, and the two roots in the denominator make 1 − v² as well.`],
        wrong: [["Because the root is so close to 1 that you can't see a change", `At ${v} of light speed the root is far from 1. And this part stays exactly the same at every speed.`, "wrong-regime"], [`Because the label ${m} doesn't mix when you fly along ${m}`, `It's the other way around. t and ${m} are exactly the two labels that mix.`, "along-across"], ["Because it's part of the electric field, which is the same for everyone", "The parts of E across the motion do change. Only the part along it stays the same.", "same-field-for-all"]],
        solution: [`The new t${m} is (t − v ${m})(${m} − v t)/(1 − v²).`, `Multiply it out: t${m} − v tt − v ${m}${m} + v² ${m}t.`, `The same label twice is zero, and ${m}t = −t${m}. That leaves t${m} − v² t${m} = (1 − v²) t${m}.`, `Divide by 1 − v², and you're back to the old t${m}. So E_${m} is still ${E}.`],
        sense: "When you fly through a capacitor from plate to plate, you find the same field as before.",
        because: "E_" + m + " = " + E + " is all there is in a field that points only along " + m + ", so E² − c² B² would change if this part did.",
      };
    },
    (r) => {
      const [n, world] = r.pick([[3, "a flat world, with t, x and y"], [4, "our world, with t, x, y and z"], [5, "a world with t and four directions of space"]] as const), right = (n * (n + 1)) / 2, few = (n * (n - 1)) / 2;
      return {
        question: `Imagine another table with two labels, in ${world}. This one doesn't change at all when you swap the labels. How many different numbers does it hold?`,
        right: [String(right), `There are ${n} with the same label twice, and ${few} for the pairs of different labels.`],
        wrong: [[String(few), "That's the count for the field, where the same label twice gives zero. Here nothing forces those numbers to be zero.", "one-part-only", [`${n} × ${n - 1} / 2 = ${few}`]], [String(n * n), "Swapping the labels gives the same number again, so half of the pairs tell you nothing new.", "stopped-early", [`${n} × ${n} = ${n * n}`]]],
        solution: [`The table has ${n} × ${n} = ${n * n} squares.`, `${n} of them have the same label twice. For the field these had to be zero, because swapping flips the sign. Here they can be any number.`, `The other ${n * n - n} come in equal pairs, which makes ${few} different numbers.`, `${n} + ${few} = ${right}.`],
        sense: "Tables like this do exist. One of them holds energy and momentum, and you'll meet it in the lesson on tensors.",
        because: `You can split any table into a part that stays the same when you swap the labels and a part that flips its sign. The second has ${few} numbers, so of the ${n * n} there are ${right} left for the first.`,
      };
    },
    (r) => {
      const m = r.pick(["x", "y", "z"]), c = r.pick("xyz".replace(m, "").split("")), with_t = r.chance(0.5), old = with_t ? `t${c}` : `${m}${c}`, new_ = with_t ? `${m}${c}` : `t${c}`, o = third(m, c);
      return {
        question: `Someone flies along ${m}, and you want to know this flyer's pair ${old}. Which of your own pairs do you need?`,
        right: [`${old} and ${new_}`, `Only t and ${m} mix. The label ${with_t ? "t" : m} picks up some ${with_t ? m : "t"}, and ${c} stays the same.`],
        wrong: [[`${old} and t${m}`, `The ${c} stays in every term, because ${c} doesn't mix. In t${m} it's missing.`, "one-part-only"], [`${old} alone`, `The pair contains one of the two labels that mix, so it can't stay the same.`, "same-field-for-all"], [`${old} and ${c}${o}`, `Neither ${c} nor ${o} mixes when you fly along ${m}.`, "along-across"]],
        solution: [`Flying along ${m} mixes t with ${m} and leaves the other labels alone.`, `In ${old}, the ${with_t ? "t" : m} turns into ${with_t ? `t − v ${m}` : `${m} − v t`}, divided by the root, and the ${c} stays.`, `So the new ${old} is (${old} − v ${new_})/√(1 − v²).`],
        sense: `One of the two pairs has a t in it and the other doesn't. So this is a place where E_${c} and B_${o} mix.`,
        because: `Written with vectors, E goes with v × B, and B goes with v × E. For motion along ${m} that links E_${c} with B_${o}, and those are exactly these two pairs.`,
      };
    },
    {
      question: "Someone suggests that E is the space part of a four-vector, and that we only have to find its time part. What's wrong with that?",
      right: ["E mixes with B, which has three numbers", "A four-vector has just one time part for the others to mix with. Here the partner is a second set of three."],
      wrong: [["Nothing, because its time part is the voltage φ", "φ is the time part that goes with A, in a different package. When you move, E doesn't turn into φ.", "stopped-early"], ["E is the same for everyone, so it needs no partner", "E does change when you move. The question is what gets mixed in.", "same-field-for-all"]],
      solution: ["In a four-vector, the part along the motion mixes with the time part, and the parts across it stay the same.", "For E it's the other way around. The part along the motion stays the same, and the parts across it change.", "And what gets mixed in is v × B, which is three numbers, not one.", "So E and B together make a different kind of package, one with two labels."],
      sense: "Six numbers are too many for one four-vector and too few for two.",
      because: "Test it with a capacitor that you fly along. Its field across your motion gets stronger, but the parts of a four-vector across the motion never change.",
    },
    (r) => {
      const thing = r.pick(["a charge", "an electron", "a proton", "an ion"]);
      return {
        question: `The law of motion has four parts. The one for the energy of ${thing} has t as its free label. Why is there no B in it?`,
        right: ["Because all its pairs have a t, and those of B have none", "The free label is t, so only F_tt, F_tx, F_ty and F_tz can appear. The first is zero, and the others are the parts of E."],
        wrong: [["Because B is divided by c², which makes it too small to count", "Then it would be small, but not zero. In fact there's no B in it at all, at any speed.", "wrong-regime"], ["Because the magnetic field was left out to make things easier", "Nothing was left out. The law contains all 16 squares of the table, and this part uses four of them.", "one-part-only"]],
        solution: ["The law is: change of p_μ = q u_ν F_μν. For the energy, put t for μ.", "Then the fields in it are F_tt, F_tx, F_ty and F_tz.", "The same label twice gives zero. The other three are the parts of E, up to a sign.", "So only E can change the energy. The magnetic pairs xy, yz and zx have no t, so they can't appear."],
        sense: "That fits what we know. The magnetic force is always at a right angle to the motion, and a force like that does no work.",
        because: "The other three parts of the law have x, y or z as the free label, and there pairs like xy do appear. That's where the magnetic force comes in.",
      };
    },
  ],
});

/** Things that cut through the upright part of the Earth's field: length in m, speeds in m/s. */
const CUTTERS = [["An airliner", "from wing tip to wing tip", [35, 48, 60, 64, 80], [200, 220, 240, 250]], ["A glider", "from wing tip to wing tip", [15, 18, 20], [25, 30, 40]], ["A fast train", "along one of its steel axles", [1.4, 1.5], [50, 60, 70, 80]], ["A steel ship", "from one side of the hull to the other", [20, 30, 40], [8, 10, 12]]] as const;
/** Counts the field that a side of a loop sweeps over in one second, in small steps. */
const sweep = (field: (x: number) => number, from: number, speed: number, wide: number) => { let sum = 0; const dt = 1e-5; for (let i = 0; i < 1000; i++) sum += field(from + speed * (i + 0.5) * dt) * wide * speed * dt; return sum / (1000 * dt); };

function makeOnBoard(r: Random, level: Level): Made | null {
  const who = r.pick(PEOPLE);
  if (level === 1) {
    if (r.chance(0.3)) {
      const B = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5]), v = r.pick([2, 3, 5, 8, 10, 12, 15, 20, 30]), thing = r.pick(["a tiny charged ball hanging still on a thread", "a charged speck of dust lying on the table", "a charged drop of water lying still on a plate"]);
      return {
        question: `${who} moves a strong magnet past ${thing}, at ${v} m/s. Where the charge is, the magnet's field is ${B} T, at a right angle to the motion. Is there an electric field there, and how strong is it?`,
        right: { value: v * B, text: `${num(v * B)} V/m`, why: `Someone riding on the magnet finds no E. So you find E = −v × B, and its size is ${v} × ${B} = ${num(v * B)} V/m.` },
        wrong: [
          { value: 0, text: "0 V/m, because there's only a magnet", why: "On the magnet there's no electric field. But you see the magnet moving, so for you there is one, and it pushes even a charge at rest.", mistake: "same-field-for-all" },
          { value: v / B, text: `${num(v / B)} V/m`, why: "You divided. A stronger magnet has to give a stronger field, not a weaker one.", mistake: "upside-down", work: [`${v} / ${B} = ${num(v / B)}`] },
          { value: C * B, text: `${num(C * B)} V/m`, why: "E = c B is for light. A magnet moving past slowly gives only v times B.", mistake: "wrong-regime", work: [`3 × 10⁸ × ${B} = ${num(C * B)}`] },
        ],
        solution: ["Ride along with the magnet. There you find a magnetic field and no electric one.", "You see the magnet fly past. The rider can only find no E if E + v × B is zero for you, so E = −v × B.", `Its size is ${v} × ${B} = ${num(v * B)} V/m, at a right angle to the motion and to B.`],
        sense: "For someone riding on the magnet, the charge flies past at the same speed and is pushed by q v B. It's the same push.",
        proof: () => sweep(() => B, 0, v, 1),
      };
    }
    const [thing, along, lengths, speeds] = r.pick(CUTTERS), L = r.pick(lengths), v = r.pick(speeds), B = r.pick([20, 30, 40, 45, 50, 60]), volts = v * B * 1e-6 * L, big = volts >= 0.1, k = big ? 1 : 1000, unit = big ? "V" : "mV", U = volts * k, field = v * B * 1e-6;
    if (r.chance(0.3)) return {
      question: `${thing} travels horizontally at ${v} m/s. An instrument on board measures ${num(U)} ${unit} ${along}, over ${L} m. How strong is the vertical part of the magnetic field there, in µT?`,
      right: { value: B, why: `The voltage is v B L, so B = ${num(volts)} / (${v} × ${L}) = ${num(volts / v / L)} T, which is ${B} µT.` },
      wrong: [
        { value: (volts / v) * 1e6, why: `The length is missing. The voltage is for all ${L} m, not for one meter.`, mistake: "one-part-only", work: [`${num(volts)} / ${v} = ${num(volts / v)} T`] },
        { value: (volts / L) * 1e6, why: "That's the electric field on board, in millionths of a volt per meter. Divide it by the speed to get B.", mistake: "stopped-early", work: [`${num(volts)} / ${L} = ${num(volts / L)} V/m`] },
        { value: (volts / L / C) * 1e6, why: `E = c B is for light. Here the speed is ${v} m/s.`, mistake: "wrong-regime", work: [`${num(volts / L)} / (3 × 10⁸) = ${num(volts / L / C)} T`] },
      ],
      typed: { unit: "µT", hint: "On board the electric field is v B, and the voltage is that field times the length." },
      solution: [`On board there's an electric field E = v B. Over ${L} m it gives a voltage of v B L.`, `So E = ${num(volts)} / ${L} = ${num(volts / L)} V/m.`, `B = E / v = ${num(volts / L)} / ${v} = ${num(volts / L / v)} T, or ${B} µT.`],
      sense: "The Earth's field is between 25 and 65 µT, and its vertical part can't be more than that.",
      proof: () => solve((q) => sweep(() => q * 1e-6, 0, v, L) - volts, 0.1, 1000),
    };
    const made: Made = {
      question: `${thing} travels horizontally at ${v} m/s, where the vertical part of the Earth's field is ${B} µT. How large is the voltage ${along}, over ${L} m?`,
      right: { value: U, why: `On board there's an electric field v B = ${v} × ${B} × 10⁻⁶ = ${num(field)} V/m, and over ${L} m that gives ${num(U)} ${unit}.` },
      wrong: [
        { value: field * k, why: `That's the voltage over one meter. The whole length is ${L} m.`, mistake: "stopped-early", work: [`${v} × ${B} × 10⁻⁶ = ${num(field)} V/m`] },
        { value: 0, why: "For someone on the ground there's only a magnetic field. But on board there's an electric one, too.", mistake: "same-field-for-all" },
        { value: ((B * 1e-6 * L) / v) * k, why: "You divided by the speed. Going faster has to give more voltage, not less.", mistake: "upside-down", work: [`${B} × 10⁻⁶ × ${L} / ${v} = ${num((B * 1e-6 * L) / v)} V`] },
      ],
      typed: { unit, hint: "First find the electric field on board, v times B. Then multiply by the length." },
      solution: [`When you move through B at a right angle, you find an electric field E = v B = ${v} × ${B} × 10⁻⁶ = ${num(field)} V/m on board.`, "At this speed the root in the rule is practically 1.", `Over ${L} m that gives ${num(field)} × ${L} = ${num(volts)} V${big ? "" : `, or ${num(U)} mV`}.`],
      sense: big ? "That's less than a small battery gives, even at this speed, because the Earth's field is weak." : "That's far too little for anyone on board to notice.",
      proof: () => sweep(() => B * 1e-6, 0, v, L) * k,
    };
    return r.chance(0.3) ? withChoices(made) : made;
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [what, wide, field, speeds, unit] = r.pick([["Blood flows through an artery", [4, 5, 6, 8, 20, 25], [20, 30, 50, 100], [0.1, 0.2, 0.3, 0.4, 0.5], "µV"], ["Water flows through a pipe", [50, 80, 100, 150, 200], [5, 8, 10, 20], [0.5, 1, 1.5, 2, 2.5, 3], "mV"], ["Milk flows through a dairy pipe", [25, 40, 50], [10, 20, 50], [0.5, 1, 1.2, 1.5], "mV"]] as const), d = r.pick(wide), B = r.pick(field), v = r.pick(speeds), k = unit === "mV" ? 1e3 : 1e6, U = v * B * 1e-3 * d * 1e-3 * k;
      return {
        question: `${what} that is ${d} mm wide. A magnetic field of ${B} mT goes straight across it, at a right angle to the flow. Two contacts sit on opposite walls, on a line at right angles to both the flow and the field, and measure a voltage of ${num(U)} ${unit}. How fast is the flow?`,
        right: { value: v, why: `In the moving liquid E = v B, so the voltage is v B d. That gives v = ${num(U / k)} / (${num(B / 1e3)} × ${num(d / 1e3)}) = ${v} m/s.` },
        wrong: [
          { value: U / k / (B / 1e3), why: `You left out the width. The voltage is for ${d} mm, not for a whole meter.`, mistake: "one-part-only", work: [`${num(U / k)} / ${num(B / 1e3)} = ${num(U / k / (B / 1e3))}`] },
          { value: 1 / v, why: "That's upside down. A faster flow gives more voltage, so the voltage goes in the numerator.", mistake: "upside-down", work: [`${num(B / 1e3)} × ${num(d / 1e3)} / (${num(U / k)}) = ${num(1 / v)}`] },
          { value: v * 2, why: `You used half the width, from the middle to the wall. But the contacts are on opposite walls, so all ${d} mm count.`, mistake: "one-part-only", work: [`${num(U / k)} / (${num(B / 1e3)} × ${num(d / 2e3)}) = ${num(2 * v)}`] },
        ],
        typed: { unit: "m/s", hint: "In the moving liquid there's an electric field v B. The voltage is that field times the width." },
        solution: ["The charges in the liquid are moving through B, so for them there's an electric field E = v B across the pipe.", `Over the width d it gives a voltage U = v B d.`, `So v = U/(B d) = ${num(U / k)} V / (${num(B / 1e3)} T × ${num(d / 1e3)} m) = ${v} m/s.`],
        sense: unit === "µV" ? "Blood in a large artery flows at a few tenths of a meter per second, and doctors really do measure it this way." : "That's a brisk but normal flow. A meter like this has no moving parts, so nothing can clog.",
        proof: () => solve((q) => sweep(() => B / 1e3, 0, q, d / 1e3) - U / k, 0.001, 100),
      };
    }
    if (kind === 1) {
      const [down, level_, c, strengths] = r.pick([[4, 3, 5, [40, 45, 50]], [3, 4, 5, [35, 40, 45]], [12, 5, 13, [48, 50, 52, 55]], [15, 8, 17, [45, 48, 50, 55]], [24, 7, 25, [52, 55, 58, 60]]] as const), B = r.pick(strengths), // where the field is steeper it is stronger, as on the Earth
         [thing, , lengths, speeds] = r.pick([CUTTERS[0], CUTTERS[1]]), L = r.pick(lengths), v = r.pick(speeds), whole = v * B * 1e-3 * L, U = (whole * down) / c;
      return {
        question: `${thing} with wings ${L} m from tip to tip flies level toward the north at ${v} m/s. The Earth's field there is ${B} µT strong. It slants down into the ground toward the north, ${down} parts down for every ${level_} parts north. How large is the voltage from tip to tip?`,
        right: { value: U, why: `For the wings, only the part across the motion counts. That's the vertical part, ${down}/${c} of ${B} µT, and it gives v B L = ${num(U)} mV.` },
        wrong: [
          { value: whole, why: "You used the whole field. But its northward part lies along the motion, and moving along a field does nothing.", mistake: "along-across", work: [`${v} × ${B} × 10⁻⁶ × ${L} = ${num(whole / 1000)} V`] },
          { value: (whole * level_) / c, why: "That's the part along the motion, which is exactly the one that doesn't count.", mistake: "along-across", work: [`${B} × ${level_} / ${c} = ${mid((B * level_) / c)} µT`, `${v} × ${mid((B * level_) / c)} × 10⁻⁶ × ${L} = ${num((whole * level_) / c / 1000)} V`] },
          { value: U / L, why: `That's the voltage over one meter of the wings. They're ${L} m long.`, mistake: "stopped-early", work: [`${v} × ${mid((B * down) / c)} × 10⁻⁶ = ${num(U / L / 1000)} V/m`] },
        ],
        typed: { unit: "mV", hint: "Split the field into a part along the flight and a part at right angles to it." },
        solution: [`Going ${down} down and ${level_} north makes a line √(${down}² + ${level_}²) = ${c} long.`, `The part along the flight does nothing. The vertical part is ${B} × ${down} / ${c} = ${mid((B * down) / c)} µT.`, `On board E = v B = ${v} × ${mid((B * down) / c)} × 10⁻⁶ = ${mid(U / L / 1000)} V/m.`, `Over ${L} m that's ${num(U / 1000)} V, or ${num(U)} mV.`],
        sense: "In Canada or Scandinavia the field points almost straight down, so the voltage is largest there. At the magnetic equator the field is level, and there's no voltage.",
        proof: () => 1000 * sweep(() => B * 1e-6 * Math.sin(Math.atan2(down, level_)), 0, v, L),
      };
    }
    const B = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8]), v = r.pick([1, 2, 3, 4, 5, 6]), h = r.pick([10, 15, 20, 25, 30, 40]), long = h + r.pick([5, 10, 15, 20]), inside = r.chance(0.6), one = (v * B * h) / 100, thing = r.pick(["A wire frame", "A closed loop of copper wire", "A frame of metal rods"]);
    return {
      question: `${thing}, ${long} cm long and ${h} cm high, is pulled along its length at ${v} m/s through a uniform magnetic field of ${B} T, at a right angle to the frame. ${inside ? "The whole frame is still inside the field" : "Its front side has just left the field, and its back side is still inside"}. How large is the voltage that drives a current around the frame?`,
      right: { value: inside ? 0 : one, text: inside ? "0 V" : `${num(one)} V`, why: inside ? "Both vertical sides get the same push in space, so around the frame the two pushes work against each other and cancel." : `Only the back side is still cutting through the field: ${v} × ${B} × ${num(h / 100)} = ${num(one)} V. Nothing works against it.` },
      wrong: [
        inside ? { value: one, text: `${num(one)} V`, why: "That's the push in one of the vertical sides. The other one gets the same push, and around the frame they work against each other.", mistake: "forgot-the-wires", work: [`${v} × ${B} × ${num(h / 100)} = ${num(one)} V`] } : { value: 0, text: "0 V", why: "The two sides cancel only while both are in the same field. Here the front side is already outside.", mistake: "wrong-regime" },
        { value: 2 * one, text: `${num(2 * one)} V`, why: `${inside ? "You added the two sides. Both pushes point the same way in space, so around the frame they work against each other." : "You let two sides drive the current. But the front side is out of the field, and if it were inside, it would push against the back side."}`, mistake: "lost-sign", work: [`2 × ${num(one)} = ${num(2 * one)} V`] },
        { value: (v * B * long) / 100, text: `${num((v * B * long) / 100)} V`, why: `The long sides lie along the motion and don't cut through any field lines. The vertical ones count, and they're ${h} cm high.`, mistake: "along-across", work: [`${v} × ${B} × ${num(long / 100)} = ${num((v * B * long) / 100)} V`] },
      ],
      solution: ["Each side that cuts through the field gets a push, v B for every meter of its height.", `For a vertical side that's ${v} × ${B} × ${num(h / 100)} = ${num(one)} V. The long sides lie along the motion and give nothing.`, inside ? "Go around the frame. In the front side the push goes your way, but in the back side the same push goes against you. The sum is zero." : "Go around the frame. The front side is out of the field and gives nothing, so only the push in the back side is left."],
      sense: inside ? "The number of field lines through the frame doesn't change, so there's no voltage around it." : "As the frame leaves, fewer and fewer field lines go through it, and that's why a current flows.",
      proof: () => { const field = (x: number) => (inside || x < 0 ? B : 0), back = -long / 200, front = inside ? back + long / 100 : long / 200; return Math.abs(sweep(field, back, v, h / 100) - sweep(field, front, v, h / 100)); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const B1 = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), B2 = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), v = r.pick([2, 3, 4, 5, 6, 8]), h = r.pick([10, 15, 20, 25, 30]), long = h + r.pick([10, 20]), U = (v * h * (B1 - B2)) / 100, one = (v * h * B1) / 100;
    if (B1 <= B2) return null;
    return {
      question: `A stiff rectangular loop, ${long} cm long and ${h} cm high, moves along its length at ${v} m/s past a row of magnets. Right now the field is ${B1} T at its back side and ${B2} T at its front side, in the same direction and at a right angle to the loop. How large is the voltage around the loop?`,
      right: { value: U, why: `Each vertical side gets a push of v B times ${num(h / 100)} m, and around the loop the two work against each other. ${v} × ${num(h / 100)} × (${B1} − ${B2}) = ${num(U)} V.` },
      wrong: [
        { value: one, why: "You only looked at the back side. The front side is in a field, too, and its push works against this one.", mistake: "forgot-the-wires", work: [`${v} × ${B1} × ${num(h / 100)} = ${num(one)} V`] },
        { value: (v * h * (B1 + B2)) / 100, why: "You added the two pushes. They point the same way in space, so around the loop they work against each other.", mistake: "lost-sign", work: [`${v} × ${num(h / 100)} × (${B1} + ${B2}) = ${num((v * h * (B1 + B2)) / 100)} V`] },
        { value: (v * long * (B1 - B2)) / 100, why: `The vertical sides are ${h} cm high. The ${long} cm sides lie along the motion and don't cut through anything.`, mistake: "along-across", work: [`${v} × ${num(long / 100)} × (${B1} − ${B2}) = ${num((v * long * (B1 - B2)) / 100)} V`] },
      ],
      typed: { unit: "V", hint: "Work out the push in each of the two vertical sides. Do they help each other around the loop?" },
      solution: ["The long sides lie along the motion, so only the two vertical sides cut through the field.", `Back side: ${v} × ${B1} × ${num(h / 100)} = ${num(one)} V. Front side: ${v} × ${B2} × ${num(h / 100)} = ${num((v * h * B2) / 100)} V.`, "Both pushes point the same way in space. As you go around the loop, one is with you and the other is against you.", `That leaves ${num(one)} − ${num((v * h * B2) / 100)} = ${num(U)} V.`],
      sense: "If the two fields were equal, nothing would be left. That's why an airplane can't light a lamp with its wings.",
      proof: () => sweep((x) => (x < 0 ? B1 : B2), -long / 200, v, h / 100) - sweep((x) => (x < 0 ? B1 : B2), long / 200, v, h / 100),
    };
  }
  if (kind === 1) {
    const L = r.pick([2, 4, 5, 8, 10, 15, 20]), B = r.pick([15, 20, 25, 30]), I = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1]), v = 7600, U = v * B * 1e-6 * L * 1000, F = (U * I) / v;
    return {
      question: `A satellite flies at 7,600 m/s, trailing a cable ${L} km long with ${num(U)} V from end to end. The thin gas around the Earth closes the loop without moving along, so a current of ${I} A flows. How strong is the force with which the magnetic field slows the cable down?`,
      right: { value: F, why: `The circuit uses ${num(U)} × ${I} = ${num(U * I)} W, and that comes from the motion. Force times 7,600 m/s has to equal that power, so the force is ${num(F)} N.` },
      wrong: [
        { value: U * I, why: "That's the power, in watts. Divide it by the speed to get the force.", mistake: "stopped-early", work: [`${num(U)} × ${I} = ${num(U * I)}`] },
        { value: 0, why: "A magnetic field does no work on a flying charge. But it does push on a current, and here it pushes against the motion of the cable. Nothing else could pay for the current.", mistake: "one-part-only" },
        { value: U / v, why: "You left out the current. Without one there's a voltage, but no force.", mistake: "one-part-only", work: [`${num(U)} / 7,600 = ${num(U / v)}`] },
        { value: U * I * v, why: "Power is force times speed, so you have to divide by the speed.", mistake: "upside-down", work: [`${num(U * I)} × 7,600 = ${num(U * I * v)}`] },
      ],
      typed: { unit: "N", hint: "How many joules does the current use each second? They come from the motion, and power is force times speed." },
      solution: [`The current uses U I = ${num(U)} × ${I} = ${num(U * I)} joules in each second.`, "Nothing else supplies energy here, so it has to come from the motion of the satellite.", "In each second the cable moves 7,600 m, so the braking force takes F × 7,600 joules from the motion, and that has to be the same amount.", `F = ${num(U * I)} / 7,600 = ${num(F)} N.`],
      sense: "It's a small force, but it acts day and night. A cable like this can bring down an old satellite without any fuel.",
      proof: () => { const field = U / (v * L * 1000); return field * I * L * 1000; },
    };
  }
  const v1 = r.pick([2, 3, 4, 5, 6, 8, 10]), v2 = r.pick([1, 2, 3, 4, 5, 6, 7]), same = r.chance(0.5), B = r.pick([0.1, 0.2, 0.4, 0.5, 0.8]), L = r.pick([10, 20, 25, 30, 40, 50]), gap = same ? v1 - v2 : v1 + v2, unit = (B * L) / 100, U = Math.abs(gap) * unit;
  if (gap <= 0) return null;
  return {
    question: `A metal rod ${L} cm long moves to the right at ${v1} m/s through the field of a magnet, ${B} T at right angles to the rod and its motion. The magnet itself moves to the ${same ? "right" : "left"} at ${v2} m/s. How large is the voltage between the ends of the rod?`,
    right: { value: U, why: `Only the speed of the two relative to each other counts, ${v1} ${same ? "−" : "+"} ${v2} = ${gap} m/s. And ${gap} × ${B} × ${num(L / 100)} = ${num(U)} V.` },
    wrong: [
      { value: v1 * unit, why: "You only counted the rod's motion. The moving magnet brings an electric field with it, and that pushes the charges, too.", mistake: "one-part-only", work: [`${v1} × ${B} × ${num(L / 100)} = ${num(v1 * unit)} V`] },
      { value: Math.abs(same ? v1 + v2 : v1 - v2) * unit, why: same ? "They move the same way, so the rod passes the magnet more slowly, not faster." : "They move in opposite directions, so the rod passes the magnet faster, not more slowly.", mistake: "lost-sign", work: [`${v1} ${same ? "+" : "−"} ${v2} = ${num(same ? v1 + v2 : v1 - v2)} m/s`, `${num(Math.abs(same ? v1 + v2 : v1 - v2))} × ${B} × ${num(L / 100)} = ${num(Math.abs(same ? v1 + v2 : v1 - v2) * unit)} V`] },
      { value: v2 * unit, why: "That's only the part from the moving magnet. The rod is moving, too.", mistake: "one-part-only", work: [`${v2} × ${B} × ${num(L / 100)} = ${num(v2 * unit)} V`] },
    ],
    typed: { unit: "V", hint: "Ride along with the magnet. How fast does the rod move for you?" },
    solution: ["Ride along with the magnet. There you find a magnetic field and no electric one.", `For you, the rod moves at ${v1} ${same ? "−" : "+"} ${v2} = ${gap} m/s.`, `So the charges in it get a push of v B = ${gap} × ${B} = ${num(gap * B)} V/m along the rod.`, `Over ${num(L / 100)} m that gives ${num(U)} V.`],
    sense: same ? "If both moved equally fast, there'd be no voltage at all, just as if both were at rest." : "It doesn't matter which of the two we say is moving. Only how fast they pass each other counts.",
    // Another way: stay in the room, and add the push v × B on the moving rod to the electric field that the moving magnet brings.
    proof: () => { const push = v1 * B, brought = (same ? -1 : 1) * v2 * B; return ((push + brought) * L) / 100; },
  };
}

/** What someone finds who flies along x: the whole table F with the rule for each of its two labels. */
const boosted = (E: Arrow, B: Arrow, v: number): { E: Arrow; B: Arrow } => {
  const k = 1 / Math.sqrt(1 - v * v), mix = [[k, -k * v, 0, 0], [-k * v, k, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]];
  const F = [[0, -E[0], -E[1], -E[2]], [E[0], 0, -B[2], B[1]], [E[1], B[2], 0, -B[0]], [E[2], -B[1], B[0], 0]];
  const N = mix.map((a) => mix.map((b) => a.reduce((sum, p, i) => sum + b.reduce((part, q, j) => part + p * q * F[i][j], 0), 0)));
  return { E: [N[1][0], N[2][0], N[3][0]], B: [N[3][2], N[1][3], N[2][1]] };
};

function makeMixing(r: Random, level: Level): Made | null {
  const [v, g] = r.pick(EXACT);
  if (level === 1) {
    const electric = r.chance(0.5), N = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20]), along = r.chance(0.25), wantE = r.chance(0.5), own = electric === wantE, [mine, other] = electric ? ["electric", "magnetic"] : ["magnetic", "electric"], asked = wantE ? "electric" : "magnetic";
    const ans = along ? (own ? N : 0) : own ? N / g : (v * N) / g, place = electric ? "Between two wide charged plates" : "Between the wide poles of a magnet", way = along ? `straight along the field, from one ${electric ? "plate" : "pole"} toward the other` : `at a right angle to the field${electric ? ", along the plates" : ""}`;
    const made: Made = {
      question: `${place}, someone at rest finds ${an(mine)} field of ${N} units and no ${other} one. You fly through at ${v} of light speed, where the root √(1 − v²) is ${g}, ${way}. How strong is the ${asked} field you find? (Matching units, with c = 1.)`,
      right: { value: ans, why: along ? (own ? "The parts along the motion stay the same." : `The field lies along the motion, so v × ${electric ? "E" : "B"} is zero, and nothing new appears.`) : own ? `Across the motion it's ${N} / ${g} = ${num(ans)}, and there's no other field to mix in.` : `The motion turns part of one field into the other: ${v} × ${N} / ${g} = ${num(ans)}.` },
      wrong: along ? [
        { value: own ? N / g : (v * N) / g, why: "That would be right if you flew across the field. But you're flying along it.", mistake: "along-across", work: [own ? `${N} / ${g} = ${num(N / g)}` : `${v} × ${N} / ${g} = ${num((v * N) / g)}`] },
        own ? { value: N * g, why: "Lengths along the motion shrink, but the field along it doesn't. It doesn't depend on how far apart the two sides are.", mistake: "along-across", work: [`${N} × ${g} = ${num(N * g)}`] } : { value: v * N, why: "A new field only appears when you move across the lines. When you move along them, v and the field lie on one line, and their cross product is zero.", mistake: "along-across", work: [`${v} × ${N} = ${num(v * N)}`] },
      ] : own ? [
        { value: N, why: "That's what someone at rest finds. For you, the field across the motion is stronger.", mistake: "same-field-for-all" },
        { value: N * g, why: "You multiplied by the root. The rule divides by it, so the field gets stronger, not weaker.", mistake: "upside-down", work: [`${N} × ${g} = ${num(N * g)}`] },
        { value: (v * N) / g, why: `That's the strength of the ${other} field that appears along with it.`, mistake: "stopped-early", work: [`${v} × ${N} / ${g} = ${num((v * N) / g)}`] },
      ] : [
        { value: v * N, why: "The root is missing. You still have to divide by it.", mistake: "one-part-only", work: [`${v} × ${N} = ${num(v * N)}`] },
        { value: 0, why: `Someone at rest finds no ${asked} field. But you're moving across the ${mine} one, and that gives you one.`, mistake: "same-field-for-all" },
        { value: N / g, why: `That's the ${mine} field you find. The ${asked} one has the speed in it, too.`, mistake: "stopped-early", work: [`${N} / ${g} = ${num(N / g)}`] },
      ],
      ...(ans !== 0 && { typed: { unit: "units", hint: along ? "What does the rule say about the parts along the motion?" : `The new ${asked} field across the motion is (${wantE ? "E + v × B" : "B − v × E"}) divided by the root. One of the two is zero here.` } }),
      solution: along ? [`Split the fields into parts along and across the motion. Here everything lies along it.`, `The part along the motion stays the same, so the ${mine} field is still ${N}.`, `And v × ${electric ? "E" : "B"} is zero, because the two lie on the same line. So no ${other} field appears.`] : [`The ${mine} field is at a right angle to the motion, so use the rules for “across”.`, `The new ${asked} field is ${own ? `${wantE ? "E" : "B"} divided by the root, because there's no ${other} field to mix in` : `v times ${electric ? "E" : "B"}, divided by the root`}.`, own ? `${N} / ${g} = ${num(ans)}.` : `${v} × ${N} / ${g} = ${num(ans)}.`],
      sense: along ? "When you move along the field lines, you don't cut through any of them." : `Check: ${mid(N / g)}² − ${mid((v * N) / g)}² is ${N * N}, apart from rounding, and that's ${N}², the same as for someone at rest.`,
      proof: () => { const F: Arrow = along ? [N, 0, 0] : [0, N, 0], n = boosted(electric ? F : [0, 0, 0], electric ? [0, 0, 0] : F, v); return Math.hypot(...(wantE ? n.E : n.B)); },
    };
    return !made.typed || r.chance(0.3) ? withChoices(made, "units") : made;
  }
  if (level === 2) {
    const E = r.int(2, 12), B = r.int(2, 12), s = r.sign(), wantE = r.chance(0.5), [own, mix] = wantE ? [E, B] : [B, E], ans = (own - s * v * mix) / g, [O, M] = wantE ? ["E", "B"] : ["B", "E"], sign = s > 0 ? "−" : "+";
    if (E === B || Math.abs(ans) < 0.3) return null;
    const dir = wantE ? (s > 0 ? "v × B points opposite to E" : "v × B points the same way as E") : s > 0 ? "−v × E points opposite to B" : "−v × E points the same way as B";
    return {
      question: `Someone at rest finds E = ${E} and B = ${B}, at right angles to each other, in matching units with c = 1. You fly at right angles to both at ${v} of light speed, where the root is ${g}, in the direction for which ${dir}. How large is your ${O}? Plus means the direction of the old ${O}.`,
      right: { value: ans, why: `New ${O} = (${O} ${sign} v ${M})/root = (${own} ${sign} ${v} × ${mix}) / ${g} = ${num(ans)}.` },
      wrong: [
        { value: (own + s * v * mix) / g, why: `The mixed-in term has the wrong sign. In this direction it works ${s > 0 ? "against" : "together with"} ${O}.`, mistake: "lost-sign", work: [`(${own} ${s > 0 ? "+" : "−"} ${v} × ${mix}) / ${g} = ${num((own + s * v * mix) / g)}`] },
        { value: own - s * v * mix, why: "The root is missing. You always have to divide by √(1 − v²).", mistake: "one-part-only", work: [`${own} ${sign} ${v} × ${mix} = ${num(own - s * v * mix)}`] },
        { value: own / g, why: `You left out ${M}. Moving through it changes your ${O}.`, mistake: "one-part-only", work: [`${own} / ${g} = ${num(own / g)}`] },
        { value: own, why: "That's what someone at rest finds. For you, the two fields mix.", mistake: "same-field-for-all" },
      ],
      typed: { unit: "units", hint: `Both fields are at right angles to your motion, so new ${O} = (${O} ${wantE ? "+ v × B" : "− v × E"})/√(1 − v²).` },
      solution: [`Both fields are at right angles to the motion, so new ${O} = (${O} ${wantE ? "+ v × B" : "− v × E"})/√(1 − v²).`, `The mixed-in term has the size ${v} × ${mix} = ${num(v * mix)}, and here its sign is ${s > 0 ? "minus" : "plus"}.`, `The numerator is ${own} ${sign} ${num(v * mix)} = ${num(own - s * v * mix)}.`, `Divide by the root: ${num(own - s * v * mix)} / ${g} = ${num(ans)}.`],
      sense: ans < 0 ? `It's negative, so your ${O} points the opposite way from the one that someone at rest finds.` : `If you flew the other way, the mixed-in term would change its sign, and you'd find ${num((own + s * v * mix) / g)}.`,
      proof: () => { const n = boosted([0, E, 0], [0, 0, B], s * v); return wantE ? n.E[1] : n.B[2]; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const a = r.pick([2, 3, 4, 5, 6, 8]), b = r.pick([2, 3, 4, 5, 6, 8, 9, 12]), electric = r.chance(0.6), [one, two] = electric ? ["electric", "magnetic"] : ["magnetic", "electric"], across = b / g, ans = Math.hypot(a, across);
    return {
      question: `Someone at rest finds only ${an(one)} field, and it's slanted to your path. Its part along your flight is ${a} units, and its part across is ${b} units. You fly at ${v} of light speed, where the root is ${g}. How strong is the total ${one} field you find?`,
      right: { value: ans, why: `The part along stays ${a}, and the part across becomes ${b} / ${g} = ${mid(across)}. Together that's √(${a}² + ${mid(across)}²) = ${num(ans)}.` },
      wrong: [
        { value: Math.hypot(a, b) / g, why: "You divided the whole field by the root. But only the part across the motion changes that way.", mistake: "along-across", work: [`√(${a}² + ${b}²) = ${mid(Math.hypot(a, b))}`, `${mid(Math.hypot(a, b))} / ${g} = ${num(Math.hypot(a, b) / g)}`] },
        { value: Math.hypot(a, b), why: "That's what someone at rest finds. For you, the part across is stronger.", mistake: "same-field-for-all", work: [`√(${a}² + ${b}²) = ${num(Math.hypot(a, b))}`] },
        { value: Math.hypot(a / g, b), why: "You changed the part along the motion, but that's the one that stays the same.", mistake: "along-across", work: [`√(${mid(a / g)}² + ${b}²) = ${num(Math.hypot(a / g, b))}`] },
        { value: a + across, why: "The two parts are at a right angle, so you can't add them like plain numbers.", mistake: "along-across", work: [`${a} + ${mid(across)} = ${num(a + across)}`] },
      ],
      typed: { unit: "units", hint: "Each part has its own rule. Combine them with Pythagoras at the end." },
      solution: ["Split the field into its two parts, and use the right rule for each.", `Along the motion nothing changes: ${a}.`, `Across it, with no ${two} field to mix in, you get ${b} / ${g} = ${mid(across)}.`, `The two are at a right angle: √(${a}² + ${mid(across)}²) = √${num(a * a + across * across, 4)} = ${num(ans)}.`],
      sense: `The field also points in a new direction for you. It leans more to the side, like the field lines of a fast charge. And you find some ${two} field, too: ${v} × ${mid(across)} = ${num(v * across)}.`,
      proof: () => { const F: Arrow = [a, b, 0], n = boosted(electric ? F : [0, 0, 0], electric ? [0, 0, 0] : F, v); return Math.hypot(...(electric ? n.E : n.B)); },
    };
  }
  if (kind === 1) {
    const E = r.int(1, 12), B = r.int(1, 12), who = r.pick(PEOPLE), ans = (E + v * B) / g;
    if (E === B) return null;
    return {
      question: `${who} flies past you at ${v} of light speed, where the root is ${g}, and reports: "I find E = ${E} and B = ${B}, at right angles to each other and to my flight." To get from your fields to the ones in this report, the rule is new E = (E − v B)/√(1 − v²). How large is the E that you find yourself? (Matching units, with c = 1.)`,
      right: { value: ans, why: `For ${who} you're the one flying, in the other direction, so v changes its sign: (${E} + ${v} × ${B}) / ${g} = ${num(ans)}.` },
      wrong: [
        { value: (E - v * B) / g, why: `That takes you one step farther away, to someone flying past ${who}. You want to go back.`, mistake: "lost-sign", work: [`(${E} − ${v} × ${B}) / ${g} = ${num((E - v * B) / g)}`] },
        { value: E * g + v * B, why: "You turned the rule around for E, but you kept the B from the report. That B isn't yours.", mistake: "one-part-only", work: [`${E} × ${g} + ${v} × ${B} = ${num(E * g + v * B)}`] },
        { value: E, why: `That's what ${who} finds. You're moving differently, so you find something else.`, mistake: "same-field-for-all" },
        { value: E / g, why: `You left out the B in the report. For you, part of it is electric.`, mistake: "one-part-only", work: [`${E} / ${g} = ${num(E / g)}`] },
      ],
      typed: { unit: "units", hint: `How are you moving, as ${who} sees it? The rule is the same, only the speed has the opposite sign.` },
      solution: [`The rule works for everyone. Now ${who} is the one "at rest", and you're the one flying, at the same speed the other way.`, "So we replace v with −v: your E = (E + v B)/√(1 − v²), with the numbers from the report.", `(${E} + ${v} × ${B}) / ${g} = (${E} + ${num(v * B)}) / ${g} = ${num(ans)}.`],
      sense: `You can test it by going forward again. Your B is (${B} + ${v} × ${E}) / ${g} = ${num((B + v * E) / g, 5)}, and (${num(ans, 5)} − ${v} × ${num((B + v * E) / g, 5)}) / ${g} gets you back to ${E}.`,
      // Another way: which fields of yours would lead to this report? Two unknowns, two equations.
      proof: () => { const p = boosted([0, 1, 0], [0, 0, 0], v), q = boosted([0, 0, 0], [0, 0, 1], v); return (E * q.B[2] - B * q.E[1]) / (p.E[1] * q.B[2] - p.B[2] * q.E[1]); },
    };
  }
  const E0 = r.pick([120, 210, 420, 630, 840, 1050, 2100, 4200, 6300]), after = r.chance(0.6), k = Math.sqrt((1 - v) / (1 + v)), f = after ? k : 1 / k, sg = after ? "−" : "+", [what, it] = r.pick([["A pulse of laser light", "pulse"], ["A strong radar pulse", "pulse"], ["A flash of light", "flash"]] as const), who = r.pick(PEOPLE);
  return {
    question: `${what} has an electric field of ${num(E0)} V/m for someone at rest. ${who} flies ${after ? "after it, in the same direction," : "straight toward it,"} at ${v} of light speed. How strong is the electric field of the ${it} for ${who}?`,
    right: { value: E0 * f, why: `In light B is as strong as E, so new E = E (1 ${sg} v)/√(1 − v²) = E √((1 ${sg} v)/(1 ${after ? "+" : "−"} v)). That's ${num(E0)} × ${mid(f)} = ${num(E0 * f)} V/m.` },
    wrong: [
      { value: E0 / f, why: after ? "That's for flying toward the light. If you chase it, you find it weaker." : "That's for chasing the light. If you fly toward it, you find it stronger.", mistake: "lost-sign", work: [`${num(E0)} / ${mid(f)} = ${num(E0 / f)} V/m`] },
      { value: E0 * (after ? 1 - v : 1 + v), why: "The root in the denominator is missing.", mistake: "one-part-only", work: [`${num(E0)} × (1 ${sg} ${v}) = ${num(E0 * (after ? 1 - v : 1 + v))} V/m`] },
      { value: E0, why: "Everyone finds the same speed of light, but not the same field strength.", mistake: "same-field-for-all" },
      { value: E0 / g, why: "You left out the magnetic field. In light it's just as strong, and it mixes in.", mistake: "one-part-only", work: [`${num(E0)} / ${g} = ${num(E0 / g)} V/m`] },
    ],
    typed: { unit: "V/m", hint: "With c = 1, light has B = E. Put that into new E = (E − v B)/√(1 − v²), with the right sign for the direction." },
    solution: [`In light E and B are at right angles, and with c = 1 they're equally strong.`, `When you fly ${after ? "after the light, the mixed-in term works against E" : "toward the light, the mixed-in term adds to E"}: new E = E (1 ${sg} ${v}) / ${g}.`, `(1 ${sg} ${v}) / ${g} = ${mid(f)}.`, `${num(E0)} × ${mid(f)} = ${num(E0 * f)} V/m.`],
    sense: `B changes by the same factor, so light still looks like light. Its frequency ${after ? "falls" : "rises"} by exactly this factor, too.`,
    proof: () => { const n = boosted([0, E0, 0], [0, 0, E0], after ? v : -v); return n.E[1]; },
  };
}

/** Short side, short side, long side. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29]] as const;

function makeUnchanged(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [what, speeds, fields] = r.pick([["electrons", [2000, 3000, 4000, 5000, 6000, 8000, 10000, 12000, 20000], [0.5, 1, 2, 3, 4, 5]], ["protons", [200, 300, 400, 500, 800, 1000, 1500], [20, 50, 80, 100, 200]], ["neon ions", [50, 80, 100, 120, 150, 200, 250], [100, 150, 200, 250, 300]], ["carbon ions", [60, 90, 120, 180, 240], [80, 100, 150, 200]]] as const), v = r.pick(speeds), B = r.pick(fields), E = v * B, ask = r.pick(["v", "v", "E", "B"] as const);
    const told = { v: `The electric field is ${num(E)} V/m and the magnetic field ${B} mT. How fast are the ${what}, in km/s?`, E: `The ${what} fly at ${num(v)} km/s, and the magnetic field is ${B} mT. How strong is the electric field?`, B: `The ${what} fly at ${num(v)} km/s, and the electric field is ${num(E)} V/m. How strong is the magnetic field, in mT?` }[ask];
    const right = { v, E, B }[ask], unit = { v: "km/s", E: "V/m", B: "mT" }[ask], cv = `(${num(v)} × 10³)`, cb = `(${B} × 10⁻³)`;
    return {
      question: `A beam of ${what} goes straight through a gap where an electric and a magnetic field are at right angles to each other and to the beam. The two pushes on the beam exactly cancel. ${told}`,
      right: { value: right, why: ask === "v" ? `They cancel when E = v B, so v = ${num(E)} / ${cb} = ${num(v * 1000)} m/s, which is ${num(v)} km/s.` : ask === "E" ? `They cancel when E = v B = ${cv} × ${cb} = ${num(E)} V/m.` : `They cancel when E = v B, so B = ${num(E)} / ${cv} = ${num(B / 1000)} T, which is ${B} mT.` },
      wrong: ask === "v" ? [
        { value: 300000, why: "That's the speed of light. E = c B holds in light, but a beam of matter is slower.", mistake: "wrong-regime" },
        { value: B / E, why: "That's upside down. It takes a faster beam to balance a stronger electric push.", mistake: "upside-down", work: [`${B} / ${num(E)} = ${num(B / E)}`] },
        { value: (9e13 * B * 1e-3) / E, why: "That comes from B = v E/c², the rule for a flyer who finds no magnetic field. The result would even be faster than light.", mistake: "upside-down", work: [`9 × 10¹⁶ × ${cb} / ${num(E)} = ${num((9e16 * B * 1e-3) / E)} m/s`] },
      ] : ask === "E" ? [
        { value: 3e8 * B * 1e-3, why: "You used the speed of light. Here it's the beam's own speed that counts.", mistake: "wrong-regime", work: [`3 × 10⁸ × ${cb} = ${num(3e5 * B)} V/m`] },
        { value: v / B, why: "You divided. It takes a stronger electric field to balance a stronger magnet.", mistake: "upside-down", work: [`${num(v)} / ${B} = ${num(v / B)}`] },
        { value: (9e16 * B * 1e-3) / (v * 1e3), why: "That comes from B = v E/c², the rule for a flyer who finds no magnetic field. Someone riding with this beam finds no electric one.", mistake: "upside-down", work: [`9 × 10¹⁶ × ${cb} / ${cv} = ${num((9e16 * B * 1e-3) / (v * 1e3))} V/m`] },
      ] : [
        { value: (E / 3e8) * 1000, why: "You used the speed of light. Here it's the beam's own speed that counts.", mistake: "wrong-regime", work: [`${num(E)} / (3 × 10⁸) = ${num(E / 3e8)} T`] },
        { value: v / E, why: "That's upside down. It takes a stronger magnet to balance a stronger electric push.", mistake: "upside-down", work: [`${num(v)} / ${num(E)} = ${num(v / E)}`] },
        { value: (v * 1e3 * E * 1e3) / 9e16, why: "That's v E/c², the rule for a flyer who finds no magnetic field. Someone riding with this beam finds no electric one.", mistake: "upside-down", work: [`${cv} × ${num(E)} / (9 × 10¹⁶) = ${num((v * 1e3 * E) / 9e16)} T`] },
      ],
      typed: { unit, hint: "The electric push is q E and the magnetic one is q v B. They're equal, so the charge drops out." },
      solution: ["The electric push on each charge is q E, and the magnetic one is q v B. They point in opposite directions and are equally strong.", "The charge cancels: E = v B.", ask === "v" ? `v = E/B = ${num(E)} / ${cb} = ${num(v * 1000)} m/s, or ${num(v)} km/s.` : ask === "E" ? `E = ${cv} × ${cb} = ${num(E)} V/m.` : `B = E/v = ${num(E)} / ${cv} = ${num(B / 1000)} T, or ${B} mT.`],
      sense: `If you rode along with these ${what}, you'd find no electric field at all, and that's why nothing pushes them. Faster and slower ones get bent to the side.`,
      proof: () => { const push = (speed: number, e: number, b: number) => Math.sign(speed * b - e); return ask === "v" ? solve((q) => push(q * 1000, E, B / 1000), 1, 1e6) : ask === "E" ? solve((q) => -push(v * 1000, q, B / 1000), 0, 1e6) : solve((q) => push(v * 1000, E, q / 1000), 1e-3, 1e4); },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), [small, left, big] = r.pick(TRIPLES), k = r.pick([1, 1, 2, 3, 10]), more = r.chance(0.5) ? "E" : "B", less = more === "E" ? "B" : "E", full = (c: string) => (c === "E" ? "electric" : "magnetic");
    const told = `You find E = ${(more === "E" ? big : small) * k} and B = ${(more === "E" ? small : big) * k}, at right angles, in matching units with c = 1.`;
    if (kind === 0) return {
      question: `${told} Someone flies at right angles to both, at exactly the speed where the ${full(less)} field disappears. How strong is the ${full(more)} field that's left for this flyer?`,
      right: { value: left * k, why: `The flyer finds only ${more}, and ${more}² has to be ${big * k}² − ${small * k}² = ${num((left * k) ** 2)}. The square root of that is ${left * k}.` },
      wrong: [
        { value: big * k, why: `That's the ${full(more)} field you find. When the other field disappears, part of this one goes with it.`, mistake: "same-field-for-all" },
        { value: (big - small) * k, why: "You have to subtract the squares, not the fields themselves.", mistake: "wrong-power", work: [`${big * k} − ${small * k} = ${(big - small) * k}`] },
        { value: (big * big * k) / left, why: "You divided by the root but left out what the other field mixes in.", mistake: "one-part-only", work: [`${big * k} / ${mid(left / big)} = ${num((big * big * k) / left)}`] },
        { value: (left * k) ** 2, why: "That's its square. Take the square root.", mistake: "stopped-early", work: [`${num((big * k) ** 2)} − ${num((small * k) ** 2)} = ${num((left * k) ** 2)}`] },
      ],
      typed: { unit: "units", hint: "E² − B² is the same for you and for the flyer, and for the flyer one of the two is zero." },
      solution: ["Everyone agrees on E² − B².", `For you it's ${(more === "E" ? big : small) * k}² − ${(more === "E" ? small : big) * k}² = ${num((more === "E" ? 1 : -1) * (left * k) ** 2)}.`, `For the flyer ${less} is zero, so only ${more}² is left${more === "B" ? ", with a minus sign" : ""}: ${more}² = ${num((left * k) ** 2)}.`, `${more} = ${left * k}.`],
      sense: `The flyer goes at ${small * k}/${big * k} = ${num(small / big)} of light speed. Nobody can make the stronger field disappear.`,
      proof: () => { const u = small / big, n = more === "E" ? boosted([0, big * k, 0], [0, 0, small * k], u) : boosted([0, small * k, 0], [0, 0, big * k], u); return more === "E" ? n.E[1] : n.B[2]; },
    };
    if (kind === 1) {
      const u = small / big;
      return {
        question: `${told} Can someone fly so that one of the two fields disappears? At what speed, as a fraction of light speed, and which field is it?`,
        right: { value: u, text: `At ${num(u)}, and ${less} is gone`, why: `New ${less} is zero when ${small * k} = v × ${big * k}, so v = ${num(u)}. That's below 1, so it can be done.` },
        wrong: [
          { value: -u, text: `At ${num(u)}, and ${more} is gone`, why: `The speed is right, but it's the weaker field that disappears. To get rid of ${more}, you'd need v = ${num(big / small)}, faster than light.`, mistake: "upside-down", work: [`${small * k} / ${big * k} = ${num(u)}`] },
          { value: 0, text: "At no speed, since fields don't disappear", why: "Every observer finds different fields. When you fly, one field mixes into the other, and at the right speed the two terms cancel.", mistake: "same-field-for-all" },
          { value: left / big, text: `At ${num(left / big)}, and ${less} is gone`, why: "That's the root √(1 − v²) at the right speed. The speed itself is one field divided by the other.", mistake: "stopped-early", work: [`√(1 − ${mid(u)}²) = ${num(left / big)}`] },
        ],
        solution: [`Across the motion, new E is (E − v B)/√(1 − v²) and new B is (B − v E)/√(1 − v²), if you choose the right direction.`, `New ${less} is zero when ${less} = v ${more}, so v = ${small * k} / ${big * k} = ${num(u)}. That's below the speed of light.`, `To get rid of ${more}, v would have to be ${big * k} / ${small * k} = ${num(big / small)}, and nobody can fly that fast.`],
        sense: `E² − B² is ${more === "E" ? "positive" : "negative"}, so everyone finds some ${full(more)} field.`,
        proof: () => { const at = (q: number) => { const n = more === "E" ? boosted([0, big, 0], [0, 0, small], q) : boosted([0, small, 0], [0, 0, big], q); return more === "E" ? n.B[2] : n.E[1]; }; return solve(at, 0, 0.9999); },
      };
    }
    if (big > 13) return null;
    // Two other observers whose fields are whole numbers as well: one finds a field gone, the other flies the other way.
    const gone = r.chance(0.4), K = gone ? k : left * Math.min(k, 2), E = (more === "E" ? big : small) * K, B = (more === "E" ? small : big) * K;
    const [strong, weak] = gone ? [left * K, 0] : [((big * big + small * small) * K) / left, (2 * big * small * K) / left];
    const show = (e: number, b: number) => `E = ${num(e)} and B = ${num(b)}`, order = (s: number, w: number): [number, number] => (more === "E" ? [s, w] : [w, s]), right = order(strong, weak);
    return {
      question: `You find E = ${E} and B = ${B}, at right angles, in matching units with c = 1. People fly past you in different ways and report what they find, but only one of these reports can be true. Which one?`,
      right: { value: 1, text: show(...right), why: `E² − B² is ${num(E * E)} − ${num(B * B)} = ${num(E * E - B * B)} for you, and ${num(right[0])}² − ${num(right[1])}² gives the same.` },
      wrong: [
        { value: 2, text: show(...order(weak, strong)), why: `Here E² − B² has the opposite sign. The ${full(more)} field has to be the stronger one for everyone.`, mistake: "only-electricity", work: [`E² − B² = ${num(order(weak, strong)[0] ** 2 - order(weak, strong)[1] ** 2, 6)}`] },
        { value: 3, text: show(E + small * K, B + small * K), why: "Both fields changed by the same amount. But what stays the same is the difference of their squares, not of the fields.", mistake: "wrong-power", work: [`${E + small * K}² − ${B + small * K}² = ${num((E + small * K) ** 2 - (B + small * K) ** 2, 6)}`] },
        { value: 4, text: show(...order(big * K, 0)), why: `One field gone and the other just as before? If one of them disappears, the other has to get weaker, too.`, mistake: "same-field-for-all", work: [`E² − B² = ${num((more === "E" ? 1 : -1) * (big * K) ** 2, 6)}`] },
      ],
      solution: [`Work out the number everyone agrees on: E² − B² = ${num(E * E)} − ${num(B * B)} = ${num(E * E - B * B)}.`, "Do the same for each report. If you get a different number, the report can't be true.", `${num(right[0])}² − ${num(right[1])}² = ${num(right[0] ** 2 - right[1] ** 2, 6)}. This one fits.`],
      sense: "If two fields are at right angles for you, they're at right angles for everyone who finds both. So you only had to check the strengths.",
      proof: () => { for (let q = -0.9999; q < 1; q += 0.0001) { const n = boosted([0, E, 0], [0, 0, B], q); for (const [i, [e, b]] of [right, order(weak, strong), [E + small * K, B + small * K], order(big * K, 0)].entries()) if (Math.abs(Math.abs(n.E[1]) - e) < 0.01 * big * K && Math.abs(Math.abs(n.B[2]) - b) < 0.01 * big * K) return i + 1; } return 0; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [v, g] = r.pick(EXACT.slice(0, 3)), B = r.pick([5, 10, 15, 20, 25, 30, 40, 50]), E = v * 3e8 * B * 1e-3;
    return {
      question: `Fast electrons go straight through a gap with E = ${num(E)} V/m and B = ${B} mT, at right angles to each other and to the beam, so the two pushes on them cancel. How strong is the magnetic field for someone riding along with these electrons, in mT? c is 3 × 10⁸ m/s.`,
      right: { value: B * g, why: `v = E/B is ${num(v)} c. For the rider E is gone, and c²B² − E² stays the same. So B = ${B} × √(1 − ${num(v)}²) = ${num(B * g)} mT.` },
      wrong: [
        { value: 0, why: "It's the electric field that's gone for them. Some B is left, but it does nothing to electrons at rest.", mistake: "one-part-only" },
        { value: B, why: "That's what you find in the laboratory. For the rider, part of it has disappeared along with E.", mistake: "same-field-for-all" },
        { value: B / g, why: "That would be right if there were no electric field in the laboratory. Here E mixes in and makes B weaker.", mistake: "one-part-only", work: [`${B} / ${g} = ${num(B / g)} mT`] },
        { value: B * g * g, why: "You do get 1 − v²/c² in the numerator, but there's also a root in the denominator, and it cancels one of the two.", mistake: "stopped-early", work: [`${B} × (1 − ${num(v * v)}) = ${num(B * g * g)} mT`] },
      ],
      typed: { unit: "mT", hint: "How fast are they compared with light? Then use E² − c² B², which is the same for the rider." },
      solution: [`The pushes cancel, so v = E/B = ${num(E)} / ${num(B / 1000)} = ${num(E / (B / 1000))} m/s, which is ${num(v)} c.`, "For the rider the electric field is zero, because nothing pushes a charge that's at rest there.", `E² − c² B² is the same for both. With c B = ${num(3e8 * B * 1e-3)} V/m in the laboratory: (c B)² for the rider is (${num(3e8 * B * 1e-3)})² − (${num(E)})² = (${num(3e8 * B * 1e-3 * g)})².`, `Divide by c: B = ${num(B * g)} mT.`],
      sense: `That's ${B} mT times the root √(1 − v²/c²) = ${g}.`,
      proof: () => 1000 * boosted([0, E, 0], [0, 0, 3e8 * B * 1e-3], v).B[2] / 3e8,
    };
  }
  // Fields that are not at a right angle: two numbers stay, so the angle is known as soon as one of the sizes is.
  const angle = r.pick([30, 45, 60, 120, 135, 150]), E = r.int(2, 9), B = r.int(2, 9), dot = E * B * Math.cos((angle * Math.PI) / 180), diff = E * E - B * B, up = r.pick([1, 2, 3, 4]), E2 = E + up, bb = E2 * E2 - diff, B2 = Math.sqrt(bb), cos = dot / (E2 * B2), ans = (Math.acos(cos) * 180) / Math.PI;
  /** The directions, seen by someone who flies at a right angle to both: E along y, B in the plane of y and z. */
  const seen = (v: number) => { const b = (angle * Math.PI) / 180, n = boosted([0, E, 0], [0, B * Math.cos(b), B * Math.sin(b)], v), size = (a: Arrow) => Math.hypot(...a); return { e: size(n.E), angle: (Math.acos((n.E[0] * n.B[0] + n.E[1] * n.B[1] + n.E[2] * n.B[2]) / size(n.E) / size(n.B)) * 180) / Math.PI }; };
  if (diff === 0 || Math.abs(ans - angle) < 8) return null;
  if (kind === 1) return {
    question: `You find E = ${E} and B = ${B} in matching units, with an angle of ${angle}° between them. Someone flying past finds an electric field of ${E2}. What is the angle between E and B for this flyer?`,
    right: { value: ans, why: `E² − B² gives B = √(${E2}² ${plus(-diff)}) = ${mid(B2)}. E · B is still ${mid(dot)}, so the cosine is ${mid(dot)} / (${E2} × ${mid(B2)}) = ${num(cos)}.` },
    wrong: [
      { value: angle, why: "Only a right angle is the same for everyone. Any other angle has to change when the strengths change, so that E · B stays the same.", mistake: "same-field-for-all" },
      { value: (Math.acos(dot / (E2 * B)) * 180) / Math.PI, why: `You left B at ${B}. But when E gets stronger, B has to change, too, so that E² − B² stays the same.`, mistake: "one-part-only", work: [`${mid(dot)} / (${E2} × ${B}) = ${num(dot / (E2 * B))}`] },
      { value: 90, why: "You find right angles in light, and wherever the fields started out that way. Here E · B isn't zero, so it isn't zero for anyone.", mistake: "wrong-regime" },
    ].filter((w) => Number.isFinite(w.value)),
    typed: { unit: "degrees", hint: "Two numbers stay the same. E² − B² gives you the flyer's B, and then E · B gives you the angle." },
    solution: [`First number: E² − B² = ${E * E} − ${B * B} = ${num(diff)}. For the flyer E² = ${E2 * E2}, so B² = ${E2 * E2} ${plus(-diff)} = ${bb} and B = ${mid(B2)}.`, `Second number: E · B = ${E} × ${B} × cos ${angle}° = ${mid(dot)}.`, `For the flyer the cosine is ${mid(dot)} / (${E2} × ${mid(B2)}) = ${mid(cos)}.`, `The angle with this cosine is ${num(ans)}°.`],
    sense: "The stronger the fields a flyer finds, the closer the angle gets to 90°. Near the speed of light, every field looks almost like light.",
    proof: () => { const v = solve((q) => seen(q).e - E2, angle > 0 ? 0 : -1, 0.99999), w = solve((q) => seen(-q).e - E2, 0, 0.99999), a = seen(v), b = seen(-w); return Math.abs(a.e - E2) < 1e-3 ? a.angle : b.angle; },
  };
  return {
    question: `You find E = ${E} and B = ${B} in matching units, with an angle of ${angle}° between them. Someone flying past finds an electric field of ${E2}. How strong is the magnetic field for this flyer?`,
    right: { value: B2, why: `E² − B² is ${E * E} − ${B * B} = ${num(diff)} for everyone. So B² = ${E2 * E2} ${plus(-diff)} = ${bb}, and B = ${num(B2)}.` },
    wrong: [
      { value: (E * B) / E2, why: "The product of the strengths doesn't stay the same. E · B does, but it contains the angle, and the angle changes.", mistake: "one-part-only", work: [`${E} × ${B} / ${E2} = ${num((E * B) / E2)}`] },
      { value: B, why: "If E is stronger for the flyer, B can't be the same, or E² − B² would change.", mistake: "same-field-for-all" },
      { value: B + up, why: "The two don't grow by the same amount. What stays the same is the difference of their squares.", mistake: "wrong-power", work: [`${B} + ${up} = ${B + up}`] },
      { value: Math.sqrt(E2 * E2 + diff), why: "The sign got flipped. E² − B² stays the same, so B² is the new E² minus that number.", mistake: "lost-sign", work: [`√(${E2 * E2} ${plus(diff)}) = ${num(Math.sqrt(E2 * E2 + diff))}`] },
    ].filter((w) => Number.isFinite(w.value)),
    typed: { unit: "units", hint: "Which of the two numbers that never change contains only the strengths? You don't need the angle." },
    solution: ["Two numbers are the same for everyone, E² − B² and E · B. For the strength of B you only need the first one, and the angle isn't in it.", `For you it's ${E}² − ${B}² = ${num(diff)}.`, `For the flyer: ${E2}² − B² = ${num(diff)}, so B² = ${E2 * E2} ${plus(-diff)} = ${bb}.`, `B = √${bb} = ${num(B2)}.`],
    sense: "E got stronger, so B had to get stronger, too. The two always rise and fall together.",
    proof: () => { const b = (angle * Math.PI) / 180, v = solve((q) => Math.max(seen(q).e, seen(-q).e) - E2, 0, 0.99999), of = (q: number) => boosted([0, E, 0], [0, B * Math.cos(b), B * Math.sin(b)], q); return Math.hypot(...of(seen(v).e > seen(-v).e ? v : -v).B); },
  };
}

/** Pushes something from rest with a steady force in small steps, until force times way is `gain`. Units of m c² and m c. */
const runUp = (gain: number) => {
  const dt = 2e-4 * Math.max(1, gain);
  let p = 0, x = 0, last = 0;
  while (x < gain) { last = (p + dt / 2) / Math.hypot(1, p + dt / 2); x += last * dt; p += dt; }
  return { p, v: last };
};

function makeLaw(r: Random, level: Level): Made | null {
  const [what, rest, name] = r.pick([["electron", 0.511, "An electron"], ["proton", 938, "A proton"]] as const);
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const U = r.pick([20, 50, 80, 100, 120, 150, 200, 250, 300, 400, 500, 800]), B = r.pick([0.3, 0.5, 0.8, 1.2, 1.5, 2]), turn = r.pick(["half a circle", "a quarter of a circle", "three full circles", "ten full circles"]);
      return {
        question: `${name} starts from rest and crosses a voltage of ${U},000 V. Then it flies through a steady magnetic field of ${B} T, which bends it around ${turn}. How large is its kinetic energy when it comes out, in keV? (1 keV is what one electron charge gains from 1,000 V.)`,
        right: { value: U, text: `${U} keV`, why: `The voltage gives it ${U} keV. The magnet only bends its path, because its push is always at a right angle to the motion.` },
        wrong: r.some([
          { value: 2 * U, text: `More than ${U} keV`, why: "The magnet pushes hard, but never along the motion, so it adds nothing.", mistake: "magnet-gives-energy" },
          { value: 0, text: `Less than ${U} keV`, why: "A magnet can't slow it down either. It takes no energy away, just as it gives none.", mistake: "magnet-gives-energy" },
          { value: U / 2, text: `${num(U / 2)} keV`, why: "The ½ belongs to ½ m v². The energy from a voltage is the whole charge times voltage.", mistake: "upside-down", work: [`½ × ${U} = ${num(U / 2)}`] },
        ], 2),
        solution: ["Only the electric field gives energy, q E · v in each second, and that adds up to charge times voltage.", `One electron charge crossing ${U},000 V gains ${U} keV.`, "The magnetic force is q v × B, at a right angle to the motion. It does no work, however far the charge travels in it.", `So it comes out with ${U} keV.`],
        sense: "Its direction has changed, and so has its momentum, but its speed and its energy haven't.",
        proof: () => { let [vx, vy] = [1, 0]; for (let i = 0; i < 20000; i++) { const t = 0.0001, [mx, my] = [vx + (vy * t) / 2, vy - (vx * t) / 2]; vx += my * t; vy -= mx * t; } return U * Math.hypot(vx, vy) ** 2; },
      };
    }
    if (kind === 1) {
      const [along, across, c] = r.pick(TRIPLES), E = r.pick([200, 400, 500, 1000, 2000, 5000, 10000]), way = r.pick([1, 2, 3, 4, 5, 10]) * c, gain = (E * along * way) / c / 100;
      return {
        question: `${name} flies ${way} cm in a straight line through a uniform electric field of ${num(E)} V/m. For every ${along} cm it goes along the push of the field, it goes ${across} cm across it. There's also a magnetic field, which keeps its path straight. How much energy does it gain along the way, in eV?`,
        right: { value: gain, why: `Only the distance along the push counts, ${num((way * along) / c)} cm. ${num(E)} V/m × ${num((way * along) / c / 100)} m = ${num(gain)} V, so it gains ${num(gain)} eV.` },
        wrong: [
          { value: (E * way) / 100, why: "You counted the whole distance. E · v only counts the part of the motion along E.", mistake: "one-part-only", work: [`${num(E)} × ${num(way / 100)} = ${num((E * way) / 100)} eV`] },
          { value: (E * across * way) / c / 100, why: "That's the distance across the push, and there it gains nothing.", mistake: "along-across", work: [`${num(E)} × ${num((way * across) / c / 100)} = ${num((E * across * way) / c / 100)} eV`] },
          { value: 0, why: "The magnetic field gives no energy, but the electric one does whenever part of the motion is along it.", mistake: "one-part-only" },
        ],
        typed: { unit: "eV", hint: "How much of the distance is along the electric push? The magnetic field does no work." },
        solution: ["The energy grows by q E · v in each second. So only the distance along E counts, and the magnetic field doesn't count at all.", `Going ${along} along and ${across} across makes a line √(${along}² + ${across}²) = ${c} long. So the distance along E is ${way} × ${along} / ${c} = ${num((way * along) / c)} cm.`, `The voltage over this distance is ${num(E)} × ${num((way * along) / c / 100)} = ${num(gain)} V, and one electron charge gains ${num(gain)} eV from it.`],
        sense: "It's like carrying something up a hill. Only the height counts, not how far you go sideways.",
        proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += E * (way / 100000) * Math.cos(Math.atan2(across, along)); return sum; },
      };
    }
    const n = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 11, 21]), gain = (n - 1) * rest, big = gain < 1 ? `${num(gain * 1000, 4)} thousand` : `${num(gain, 4)} million`, mass = what === "electron" ? "511 keV" : "938 MeV";
    return {
      question: `${name} with a mass energy m c² of ${mass} starts from rest and crosses ${big} volts in all. How large is 1/√(1 − v²/c²) for it now?`,
      right: { value: n, why: `Its total energy is its mass energy plus the gain, which makes ${num(n)} times m c². And the total energy is m c²/√(1 − v²/c²).` },
      wrong: [
        { value: n - 1, why: "That's only the gain, compared with m c². The mass energy was already there and belongs to the total.", mistake: "one-part-only", work: [`${num(what === "electron" ? gain * 1000 : gain, 4)} / ${what === "electron" ? 511 : 938} = ${num(n - 1)}`] },
        { value: Math.sqrt(2 * (n - 1)), why: "That comes from ½ m v². It's the speed Newton would expect, but at this energy his rule fails.", mistake: "wrong-regime", work: [`√(2 × ${num(n - 1)}) = ${num(Math.sqrt(2 * (n - 1)))}`] },
        { value: 1 / n, why: "That's the root itself. The question asks for 1 divided by it.", mistake: "stopped-early", work: [`1 / ${num(n)} = ${num(1 / n)}`] },
      ],
      typed: { unit: "times", hint: "Total energy = m c² + gain. And total energy = m c²/√(1 − v²/c²)." },
      solution: [`At first its energy was just its mass energy, ${mass}.`, `The voltage adds ${num(what === "electron" ? gain * 1000 : gain, 4)} ${what === "electron" ? "keV" : "MeV"}, which is ${num(n - 1)} m c². So the total is ${num(n)} m c².`, `Total energy is m c²/√(1 − v²/c²), so 1/√(1 − v²/c²) = ${num(n)}.`],
      sense: "This number tells you how many times larger its momentum is than Newton's m v.",
      proof: () => { const { p, v } = runUp(n - 1); return p / v; },
    };
  }
  if (level === 2) {
    const n = r.pick([1.25, 1.4, 1.5, 1.8, 2, 2.5, 3, 3.5, 4, 5]), gain = (n - 1) * rest, v = Math.sqrt(1 - 1 / (n * n)), p = Math.sqrt(n * n - 1), kind = r.int(0, 2), volts = what === "electron" ? `${num(Math.round(gain * 1e6))} V` : `${num(gain, 4)} million volts`, mass = what === "electron" ? "511 keV" : "938 MeV";
    if (kind === 2) {
      const X = r.pick([5, 8, 10, 12, 20, 25, 30, 40, 50, 60]), unit = what === "electron" ? "mT" : "T", b = what === "electron" ? X : X / 20;
      if (what === "proton" && n * b > 9) return null; // no magnet of a ring is stronger
      return {
        question: `Someone builds a small ring for ${what}s that have crossed ${volts}, so their total energy is ${num(n)} m c². With p = m v, the plan says the magnets need ${num(b)} ${unit} to keep them in the ring. How strong do the magnets really have to be?`,
        right: { value: n * b, why: `The momentum isn't m v but m v divided by the root, which is ${num(n)} times as much. So it takes ${num(n)} times the field to bend it around the same circle.` },
        wrong: [
          { value: b, why: "With this field the circle would be too wide. At this energy the momentum is more than m v.", mistake: "wrong-regime" },
          { value: n * n * b, why: "The root goes into the momentum once, not twice.", mistake: "wrong-power", work: [`${num(b)} × ${num(n)} × ${num(n)} = ${num(n * n * b)} ${unit}`] },
          { value: b / n, why: "That's upside down. More momentum is harder to bend and needs a stronger magnet.", mistake: "upside-down", work: [`${num(b)} / ${num(n)} = ${num(b / n)} ${unit}`] },
        ],
        typed: { unit, hint: "The speed in the plan is right. It's the momentum that's wrong." },
        solution: ["On a circle the momentum changes by p v/r in each second, and that has to be q v B. So B = p/(q r).", `The plan used m v for p. The real p is m v/√(1 − v²/c²).`, `Total energy is m c²/√(1 − v²/c²) = ${num(n)} m c², so the factor is ${num(n)}.`, `${num(n)} × ${num(b)} = ${num(n * b)} ${unit}.`],
        sense: "In the largest ring this factor is more than 7,000. Without it, no proton would stay in the ring.",
        proof: () => { const { p, v } = runUp(n - 1); return (b * p) / v; },
      };
    }
    if (kind === 0) return {
      question: `${name} starts from rest and crosses ${volts}${what === "proton" ? " in all" : ""}. Its mass energy m c² is ${mass}. How fast is it now, as a fraction of light speed?`,
      right: { value: v, why: `The total energy is ${num(n)} m c², so the root is 1/${num(n)}, and v = √(1 − 1/${num(n)}²) = ${num(v)}.` },
      wrong: [
        { value: Math.sqrt(2 * (n - 1)), why: `Newton's ½ m v² gives that${2 * (n - 1) > 1 ? ", and it's even faster than light" : ". At this energy it's already clearly wrong"}.`, mistake: "wrong-regime", work: [`√(2 × ${num(n - 1)}) = ${num(Math.sqrt(2 * (n - 1)))}`] },
        ...(n > 2 ? [{ value: Math.sqrt(1 - 1 / (n - 1) ** 2), why: "You counted only the gain. The mass energy m c² belongs to the total, too.", mistake: "one-part-only", work: [`√(1 − 1/${num(n - 1)}²) = ${num(Math.sqrt(1 - 1 / (n - 1) ** 2))}`] }] : []),
        { value: 1 / n, why: "That's the root √(1 − v²). You still have to get the speed from it.", mistake: "stopped-early", work: [`1 / ${num(n)} = ${num(1 / n)}`] },
        { value: 1 - 1 / (n * n), why: "That's v², as a fraction of c². Take the square root.", mistake: "stopped-early", work: [`1 − 1/${num(n)}² = ${num(1 - 1 / (n * n))}`] },
      ],
      typed: { unit: "c", hint: "How many times m c² is the total energy now? That's 1/√(1 − v²)." },
      solution: [`One electron charge gains ${what === "electron" ? `${num(gain * 1000, 4)} keV` : `${num(gain, 4)} MeV`} from this voltage, and that's ${num(n - 1)} m c².`, `With the mass energy, the total is ${num(n)} m c².`, `Total energy is m c²/√(1 − v²), so √(1 − v²) = 1/${num(n)} = ${num(1 / n)}.`, `v² = 1 − ${mid(1 / (n * n))} = ${mid(1 - 1 / (n * n))}, and v = ${num(v)}.`],
      sense: "It's below 1, as it has to be. More voltage brings it closer to light speed, but never all the way.",
      proof: () => runUp(n - 1).v,
    };
    return {
      question: `${name} has crossed ${volts} from rest. Its mass energy m c² is ${mass}. How many times m c is its momentum?`,
      right: { value: p, why: `The total energy is ${num(n)} m c², so v = ${mid(v)} c and p = ${num(n)} × m × ${mid(v)} c = ${num(p)} m c.` },
      wrong: [
        { value: Math.sqrt(2 * (n - 1)), why: "That's Newton's speed times the mass, from ½ m v². It fails at this energy.", mistake: "wrong-regime", work: [`√(2 × ${num(n - 1)}) = ${num(Math.sqrt(2 * (n - 1)))}`] },
        { value: v, why: "That's m v without its factor. Momentum is m v divided by the root.", mistake: "one-part-only", work: [`m × ${num(v)} c`] },
        { value: n, why: "That's the total energy in units of m c². The momentum has the speed in it, too.", mistake: "stopped-early", work: [`1 + ${num(n - 1)} = ${num(n)}`] },
      ],
      typed: { unit: "× m c", hint: "Find 1/√(1 − v²) from the energy, and then v. The momentum is m v divided by the root." },
      solution: [`The gain is ${num(n - 1)} m c², so the total energy is ${num(n)} m c², and 1/√(1 − v²) = ${num(n)}.`, `So v = √(1 − 1/${num(n)}²) = ${mid(v)} c.`, `p = m v/√(1 − v²) = ${num(n)} × ${mid(v)} = ${num(p)} times m c.`],
      sense: `The magnets that bend its path have to be ${num(n)} times as strong as m v alone would tell you.`,
      proof: () => runUp(n - 1).p,
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [ring, energies, fields] = r.pick([["the largest ring, near Geneva,", [3500, 4000, 6500, 7000], [4.2, 4.8, 7.7, 8.3]], ["an older ring near Chicago", [150, 800, 980], [0.66, 3.5, 4.3]], ["a ring near Geneva from the 1970s", [26, 270, 400, 450], [0.12, 1.2, 1.8, 2]]] as const), i = r.int(0, energies.length - 1), E = energies[i], B = fields[i], R = (E * 1e9) / (3e8 * B);
    return {
      question: `In ${ring} protons have an energy of ${num(E)} GeV, about ${num(E / 0.938, 2)} times m c², so they fly at almost the speed of light. The magnets that bend their path have a field of ${B} T. How large is the radius of the bend? At such speeds p c is practically the whole energy, and c is 3 × 10⁸ m/s.`,
      right: { value: R, why: `On a circle p v/r = q v B, so r = p/(q B) = ${num(E)} × 10⁹ / (3 × 10⁸ × ${B}) = ${num(R)} m.` },
      wrong: [
        { value: (0.938 * 1e9) / (3e8 * B), why: `You used m v for the momentum. But here the factor 1/√(1 − v²/c²) is ${num(E / 0.938, 2)}.`, mistake: "wrong-regime", work: [`938 × 10⁶ / (3 × 10⁸ × ${B}) = ${num((0.938 * 1e9) / (3e8 * B))} m`] },
        { value: (E * 1e9 * B) / 3e8, why: "You multiplied by B. A stronger magnet bends the path more, into a smaller circle.", mistake: "upside-down", work: [`${num(E)} × 10⁹ × ${B} / (3 × 10⁸) = ${num((E * 1e9 * B) / 3e8)} m`] },
        { value: 2 * R, why: "That's the diameter of the circle. The radius is half of it.", mistake: "stopped-early", work: [`2 × ${mid(R)} = ${num(2 * R)} m`] },
      ],
      typed: { unit: "m", hint: "The change of p in each second is q v B. On a circle that change is p v/r." },
      solution: ["The magnetic force is q v B, at a right angle to the motion. So p keeps its size and only turns.", "On a circle the momentum changes by p v/r in each second. Set p v/r = q v B, and you get r = p/(q B).", `Multiply numerator and denominator by c: r = p c/(q c B). For one electron charge p c/q is ${num(E)} × 10⁹ volts.`, `r = ${num(E)} × 10⁹ / (3 × 10⁸ × ${B}) = ${num(R)} m.`],
      sense: "The ring itself is even larger, because there are straight sections between the magnets.",
      // Another way: let the arrow of p turn in small steps, and measure how wide the path is.
      proof: () => { const p = (E * 1e9) / 3e8, dt = 1e-3, k = B / p; let [ux, uy, y, low, high] = [1, 0, 0, 0, 0]; for (let j = 0; j < 7000; j++) { const a = dt / 2, [mx, my] = [ux - uy * a, uy + ux * a], s = Math.hypot(mx, my), [nx, ny] = [mx / s, my / s]; ux -= ny * dt; uy += nx * dt; const q = Math.hypot(ux, uy); ux /= q; uy /= q; y += (ny * dt) / k; low = Math.min(low, y); high = Math.max(high, y); } return (high - low) / 2; },
    };
  }
  if (kind === 1) {
    const x = r.pick([0.75, 1, 4 / 3, 1.5, 2, 2.4, 3]), E = r.pick([1, 2, 3, 5, 10, 20]), t = (x * rest * 1e6) / (E * 1e6 * 3e8), ns = t * 1e9, v = x / Math.sqrt(1 + x * x), long = ns >= 1000, unit = long ? `${num(ns / 1000)} microseconds` : `${num(ns)} nanoseconds`;
    return {
      question: `${name} starts from rest in a uniform electric field of ${E} million V/m, which pushes it for ${unit}. Newton's rule, q E t = m v, would give ${x === 1 ? "exactly" : `${mid(x)} times`} light speed. How fast is it really, as a fraction of light speed?`,
      right: { value: v, why: `The momentum really is ${mid(x)} m c. And p = m v/√(1 − v²) means v = p/√(1 + p²) = ${mid(x)} / √(1 + ${mid(x * x)}) = ${num(v)}.` },
      wrong: [
        { value: x, why: x > 1 ? "Nothing with mass gets as fast as light, let alone faster. The push gives momentum, and that's no longer m v." : "The push does give this much momentum. But at such a speed, momentum is more than m v.", mistake: "wrong-regime" },
        { value: 1 / Math.sqrt(1 + x * x), why: "That's the root √(1 − v²), not the speed.", mistake: "stopped-early", work: [`1 / √(1 + ${mid(x * x)}) = ${num(1 / Math.sqrt(1 + x * x))}`] },
        { value: (x * x) / (1 + x * x), why: "That's v². Take the square root.", mistake: "stopped-early", work: [`${mid(x * x)} / (1 + ${mid(x * x)}) = ${num((x * x) / (1 + x * x))}`] },
      ],
      typed: { unit: "c", hint: "The law gives the momentum, p = q E t. Solve p = m v/√(1 − v²) for v." },
      solution: [`The law says that p changes by q E in each second. So after this time p = q E t = ${mid(x)} m c, and that's exact.`, "Now p = m v/√(1 − v²), with c = 1. Square it: p² (1 − v²) = v², with p in units of m c.", `So v² = p²/(1 + p²) = ${mid(x * x)} / ${mid(1 + x * x)} = ${mid((x * x) / (1 + x * x))}.`, `v = ${num(v)} of light speed.`],
      sense: "The push goes on and on, and the momentum grows steadily. Only the speed has a ceiling.",
      // Another way: small steps along the path, energy from force times way, speed from energy.
      proof: () => { let e = 1; const steps = 20000, dt = x / steps; let u = 0; for (let i = 0; i < steps; i++) { const mid = Math.sqrt(1 - 1 / (e + (u * dt) / 2 + (dt * dt) / 4) ** 2); e += mid * dt; u = Math.sqrt(1 - 1 / (e * e)); } return u; },
    };
  }
  const [from, to, ringKm] = r.pick([[450, 6500, 26.7], [450, 7000, 26.7], [450, 4000, 26.7], [26, 450, 6.9], [150, 980, 6.3]] as const), kv = r.pick([300, 400, 450, 500, 600, 700, 800, 900]), turns = ((to - from) * 1e6) / kv, minutes = (turns * ringKm) / 3e5 / 60, secs = minutes < 1, ans = secs ? minutes * 60 : minutes;
  return {
    question: `Protons go around a ring ${ringKm} km long at almost the speed of light (300,000 km/s). Once in each turn they cross electric fields that add up to ${kv},000 V. Everywhere else, strong magnets bend their path. How long does it take to bring them from ${from} GeV to ${num(to)} GeV?`,
    right: { value: ans, why: `They need ${num(to - from)} × 10⁹ / ${num(kv * 1000)} = ${mid(turns)} turns, and each one takes ${mid((ringKm / 3e5) * 1e6)} millionths of a second. That's ${num(ans)} ${secs ? "seconds" : "minutes"}.` },
    wrong: [
      { value: (ans * to) / (to - from), why: `They already have ${from} GeV. Only the rest has to be added.`, mistake: "one-part-only", work: [`${num(to)} × 10⁹ / ${num(kv * 1000)} = ${num((to * 1e6) / kv)} turns`] },
      { value: turns, why: "That's the number of turns. Multiply it by the time for one turn.", mistake: "stopped-early", work: [`${num(to - from)} × 10⁹ / ${num(kv * 1000)} = ${num(turns)} turns`] },
      { value: ans / 2, why: "There's no ½ here. The energy from a voltage is charge times voltage, at every speed.", mistake: "wrong-regime", work: [`${mid(turns)} / 2 = ${num(turns / 2)} turns`] },
    ],
    typed: { unit: secs ? "s" : "min", hint: "Only the electric fields add energy. How many turns does it take, and how long does one turn last?" },
    solution: ["The magnets bend the path but add no energy, so only the electric fields count.", `One turn adds ${kv},000 eV, so it takes ${num(to - from)} × 10⁹ / ${num(kv * 1000)} = ${mid(turns)} turns.`, `One turn takes ${ringKm} / 300,000 = ${mid(ringKm / 3e5)} s. At these energies the speed hardly changes anymore.`, `Together: ${mid(turns)} × ${mid(ringKm / 3e5)} = ${num(minutes * 60)} s${secs ? "" : `, or ${num(minutes)} minutes`}.`],
    sense: secs ? "The voltage is modest, but the protons cross it about a million times, and that takes less than a minute." : "The largest ring really does take about 20 minutes for this. The voltage is modest, but the protons cross it millions of times.",
    proof: () => { let e = from * 1e6, t = 0; const jump = ((to - from) * 1e6) / 1000, need = jump / kv; for (let i = 0; i < 1000; i++) { e += jump; t += need * (ringKm / 3e5); } return e > 0 ? (secs ? t : t / 60) : 0; },
  };
}

const ideas: Idea[] = [
  {
    id: "flattened", name: "The flattened field of a fast charge",
    spot: "A fast charge flies by, and the question is how strong its field is ahead of it, behind it or out to the side.",
    teach: [
      "Stick a hundred straws of the same length into an orange, evenly in all directions. Each straw is a field line of a charge at rest, and where the straws are close together, the field is strong. Now somebody throws the orange past you at nearly the speed of light. For you, lengths along the flight are shorter, and lengths to the side stay the same. So each straw loses some of its forward reach but keeps its height, and the whole thing gets squashed toward a flat disc through its middle.",
      "Count the straws again, and there are still a hundred. They crowd together near the disc and thin out around the line of flight. So the field gets stronger to the side and weaker ahead, and behind it's the same as ahead. Nothing is blown back or dragged along.",
      "Let's put in numbers. At 80% of light speed the root √(1 − v²) is 0.6. To the side, the field is 1/0.6 = 1.67 times that of a charge at rest. Along the path, it's 0.6 × 0.6 = 0.36 times. So there's one root in the denominator to the side, and two in the numerator along the path.",
    ],
    see: {
      demo: { plot: "flatten" },
      guess: "At a speed of 0.6, the field to the side, at 90°, is 1.25 times that of a charge at rest. Now go to 0.9, which is half again as fast. Will the 1.25 grow by half, too? And what happens to the field straight ahead, at 0°?",
      saw: "To the side it goes up to 2.29, so it grows by much more than half. Straight ahead it falls from 0.64 to 0.19. The two ends of the curve, ahead and behind, are always equal. And the faster the charge already is, the more a little extra speed does.",
    },
    plan: [
      "Which direction does the question ask about, along the path or out to the side?",
      "Find the field of a charge at rest at this distance.",
      "To the side, divide by the root once. Ahead or behind, multiply by the root twice.",
      "In between, use D² = X² + (1 − v²) y², with the factor 1 − v² in the numerator.",
      "Check that it's stronger than at rest to the side, and weaker along the path.",
    ],
    say: {
      ask: "A friend says: \"A fast electron must have its strongest field in front, like a ship with its bow wave.\" What would you say?",
      points: ["For the rider the field is the same on every side", "For you, lengths along the motion are shorter", "So the lines crowd together at the sides", "Ahead and behind the field is weaker, and equally so"],
      model: "Nothing pushes on the field, so there's no bow wave. Someone riding on the electron finds the ordinary field, the same on every side. For me, only lengths along the flight are shorter, and that squashes the field lines into a disc. They crowd together at the sides, so that's where the field is strong. Ahead and behind they're spread thin, and both ends are alike.",
    },
    step: "Straight ahead, and to the side",
    before: { lesson: "moving-charges", what: "the voltage around a steadily moving charge" },
    make: makeFlattened,
  },
  {
    id: "points-from-now", name: "The field goes by old news and a guess",
    spot: "A charge is flying or was stopped, you're far away, and the question is where your field points from.",
    teach: [
      "A friend at sea sends you a postcard: \"Monday noon, at the lighthouse, sailing east at 10 kilometers an hour.\" It reaches you at five. Where do you look for the boat? Not at the lighthouse, but 50 kilometers east of it. And even if the boat ran onto a rock at three, you'd still look 50 kilometers east, because the next card is still on its way.",
      "The field is like that mail. At every moment, news leaves the charge at the speed of light and tells you two things: where the charge is, and how fast it's going. Your field points away from the place where the charge would be by now if it just kept going.",
      "So compare two times. Say a charge at 0.8 of light speed hit a wall 2 microseconds ago, and light needs 5 microseconds to reach you. Then your field points from 0.8 × 300 × 2 = 480 meters beyond the wall. After 5 microseconds the news arrives, and the field turns to point from the wall. While it turns, a flash of radiation goes by.",
    ],
    see: {
      demo: { widget: "fastcharge" },
      guess: "Choose the sudden stop, and pause the picture a little after the charge has hit the wall. Lay a ruler along a line far out and guess where it leads, to the wall or somewhere else. Then let it run a little longer and try again.",
      saw: "Far out, all the lines lead to the dashed circle beyond the wall, and it keeps moving even though there's no charge there. Close to the wall, they lead to the charge that's stuck in it. The border between the two is a ring that grows at the speed of light.",
    },
    plan: [
      "What happened to the charge, and how long ago?",
      "How long does light take to get from there to you? Divide the distance by c.",
      "If the news isn't here yet, continue the old motion: old position plus velocity times time.",
      "If it is here, use the new motion.",
      "The field points straight away from the place you found.",
    ],
    say: {
      ask: "The news about a charge is always old. So how can its field still point away from where the charge is right now?",
      points: ["The news contains the old position and the old velocity", "The field is that of a charge that just kept going", "If it did keep going, the field points exactly right", "If something changed, it's wrong until the news arrives"],
      model: "The news contains more than the old position. It also contains the old velocity, and together they give the field of a charge that just kept flying. If it really did, the field points exactly away from it. If it was stopped in the meantime, the field points from an empty place until the correction arrives at the speed of light.",
    },
    step: "How can the field know?",
    before: { lesson: "moving-charges", what: "how news travels at light speed, and which earlier moment you feel now" },
    make: makePointsFrom,
  },
  {
    id: "rings", name: "Magnetic rings, and forces that don't match",
    spot: "A moving charge or a beam and its magnetic field, or two moving charges and the forces between them.",
    teach: [
      "Point your right thumb the way a positive charge is flying. Your fingers curl the way its magnetic field runs, in rings around the path. For an electron, point your thumb backward. The field is strongest beside the charge, and on the line through the middle of the rings, straight ahead and behind, there's none.",
      "Its size is B = v E/c², where E is the part of the electric field across the path. Because c² is so huge, B is small. Beside a beam with 900 V/m at 3 × 10⁷ m/s it's 3 × 10⁻⁷ tesla, not even a hundredth of the Earth's field.",
      "Now let two charges push on each other. It takes the speed of one to make B, and the speed of the other to feel it. So the magnetic push is v₁ v₂/c² of the electric one, or 1% if both go at a tenth of light speed.",
      "And here's the catch. Charge 2 may be straight ahead of charge 1, in the middle of its rings, while charge 1 is out to the side of charge 2, right in its magnetic field. Then one of them feels a magnetic push and the other doesn't. The two pushes don't match, and the field takes up the difference.",
    ],
    see: {
      demo: { plot: "passpulse" },
      guess: "Set the speed to 0.8. The graph shows the two parts of E where you stand while a charge goes by. The magnetic field there is v times one of them. Which one? And where is the charge when the magnetic field is strongest?",
      saw: "It's v times the sideways part, so it's a pulse that peaks at 0, when the charge is right beside you. At 0.8 the peak of E is 1.67, so c B gets up to 0.8 × 1.67 = 1.33. The part along the path makes no magnetic field at all.",
    },
    plan: [
      "Where are you, beside the path or on its line?",
      "Take only the part of E at right angles to the motion.",
      "B = v E/c². It points along v × E: fingers along the motion, then curl them toward E.",
      "For the force on a second charge, multiply by its charge and its own speed across B.",
      "With two charges, look at each one by itself. Don't count on action and reaction here.",
    ],
    say: {
      ask: "Two charges push on each other with forces that aren't equal and opposite. Is momentum lost?",
      points: ["One charge can feel the other's magnetic field while the other feels none", "So the pushes don't match", "The field has momentum, too", "Charges and field together keep their total"],
      model: "No. Each charge only feels the field at its own position. One may be to the side of the other's path, where there's a magnetic field, while the other is straight ahead, where there's none. So the two pushes differ. But the field around them has momentum, too, and it changes by exactly the missing amount. The total for all three stays the same.",
    },
    step: "Rings around the path",
    before: { lesson: "magnetostatics", what: "the magnetic field around currents, and the force q v × B" },
    make: makeRings,
  },
  {
    id: "pairs", name: "E and B are pairs of labels", concept: true,
    spot: "The question counts the numbers in the field, asks about labels like xy or tx, or changes the number of directions.",
    teach: [
      "Lay a coin on the table and turn it. What do you need to say how it turns? Only this: from the direction x toward the direction y, at a certain speed. The turning belongs to two directions at once, a pair, written xy. If you say it backward, from y toward x, you need a minus sign. And from x toward x there's no turning at all.",
      "The field is a list of pairs like that, for four directions: t, x, y and z. Write each pair down once, and you get tx, ty, tz, and yz, zx, xy. The three with a t are the electric field, and the three without are the magnetic field. That makes six numbers.",
      "Then why do we draw B as an arrow? The pair xy leaves out just one direction, z. So we draw an arrow along z and call it B_z, the way we'd draw an axle for a wheel. It's handy, but we're just lucky that it works. In a flat world without z there's nothing left to point along, and B is just one number.",
      "The labels also tell you what mixes. If you fly along x, then t and x mix, and y and z don't. So ty picks up some xy, which means that E_y mixes with B_z.",
    ],
    plan: [
      "Write down all the labels: t, and one for each direction of space.",
      "List the pairs. With a t it's E, without a t it's B.",
      "The same label twice gives zero. Swapping the labels flips the sign.",
      "When someone flies along a direction, only t and that label mix. The others stay the same.",
    ],
    say: {
      ask: "Why does the electromagnetic field have six numbers, and not sixteen or eight?",
      points: ["Each number has two labels out of four, so the table has 16 squares", "The same label twice gives zero", "Swapping the labels gives the same number with the opposite sign", "The three pairs with t are E, and the three without are B"],
      model: "Every number has two labels, and there are four labels to choose from, so the table has sixteen squares. The four with the same label twice are zero. The other twelve come in pairs, because swapping the labels only flips the sign, and that leaves six. The three with time in them are the electric field, and the three without it are the magnetic field.",
    },
    step: "Three more pairs",
    before: { lesson: "relativity-of-fields", what: "four-vectors, which mix the way time and space do" },
    make: makePairs,
  },
  {
    id: "on-board", name: "Moving through a magnetic field",
    spot: "Something moves through a magnetic field at an everyday speed, or a magnet moves past it: wings, wires, loops, flowing liquids.",
    teach: [
      "On a day without wind, rain falls straight down. But when you run through it, it hits you from the front. It's the same rain, but for you it now has a part that it didn't have before. A magnetic field does something like that. If you stand still in it, it doesn't push on the charges in your body. If you move, then for you there's an electric field as well. It's at right angles to your motion and to B, and when you go straight across the lines, its strength is v times B.",
      "The numbers are easy. At 1 meter per second through 1 tesla, you get 1 volt per meter. To get a voltage, multiply by the length of the wire along this electric field. Only motion across the magnetic lines counts, so split off the part of B that lies along your path.",
      "For a current you need more than a voltage. You need a loop. Trace it with your finger and add up the pushes. If the whole loop moves through a uniform field, the front side and the back side get the same push in space, so around the loop they cancel. Something has to be different: one side out of the field, a weaker field in front, or a wire that stays behind.",
    ],
    see: {
      demo: { plot: "magnetpass" },
      guess: "A small magnet flies through a coil at 1.5 m/s. When it's exactly in the middle, its field through the coil is strongest. Is the voltage largest then, too? Guess first, and then look at time 0. After that, double the speed.",
      saw: "In the middle the voltage is zero, because at that moment the field through the loop is neither growing nor falling. The largest voltages, 0.086 V, come before and after. At 3 m/s they're twice as large, 0.172 V, and twice as close together in time, because the electric field that the magnet brings along grows with its speed.",
    },
    plan: [
      "What moves past what? Only their speed relative to each other counts.",
      "Take the part of B at right angles to the motion.",
      "The electric field on board is v times B.",
      "The voltage is that field times the length along it.",
      "Is there a loop? Go all the way around, and add up the sides with their signs.",
    ],
    say: {
      ask: "There's a voltage between the wing tips of an airplane. Why can't it power the lamps in the cabin?",
      points: ["On board there's an electric field v times B along the wings", "The wires to the lamp move through the same field", "Around the loop the pushes cancel", "It would take a wire that stays behind"],
      model: "The airplane moves through the Earth's magnetic field, so on board there's an electric field of v times B, and that gives a voltage along the wings. But the wires to a lamp move through the same field and get the same push. Around the whole loop, one push works against the other, and nothing is left to drive a current. You'd need part of the loop to stay behind.",
    },
    step: "The secret of the magnetic force",
    before: { lesson: "induction", what: "wires that move through a magnetic field, and the flux through a loop" },
    make: makeOnBoard,
  },
  {
    id: "mixing", name: "What E and B become for a fast flyer",
    spot: "Someone at rest finds certain fields, someone else flies past at a large fraction of light speed, and you want to know what the second one finds.",
    teach: [
      "Think of it as a recipe with three steps, always in the same order. First, along or across? Split each field into the part along the flight and the part across it. The part along the flight stays the same, so you can set it aside.",
      "Second, what gets mixed in? The part of E across the motion gets v × B, and the part of B across it gets −v × E. If the other field is zero, there's nothing to mix in. The size is v times the other field, and the sign depends on which way you fly.",
      "Third, divide the parts across the motion by the root √(1 − v²). It's the same root that makes moving lengths shorter. It's less than 1, so dividing by it makes the result larger.",
      "Let's try it. You fly at 0.6, so the root is 0.8. Someone at rest finds E = 7 and B = 5, both across your motion, and v × B points opposite to E. The mixed-in term is 0.6 × 5 = 3, so the numerator is 7 − 3 = 4, and 4 / 0.8 = 5. B works the same way: 5 − 0.6 × 7 = 0.8, and 0.8 / 0.8 = 1. So you find 5 and 1. As a check, 7² − 5² = 24 = 5² − 1².",
    ],
    see: {
      demo: { plot: "fieldmix" },
      guess: "Set E to 0 and B to 1.5, so someone at rest finds no electric field at all. What do you expect for a flyer at 0.6, and at 0.9? Will the electric field at least be weaker than the 1.5?",
      saw: "At 0.6 there's an electric field with a size of 1.13, and at 0.9 it's 3.1, more than twice the B of 1.5 that someone at rest finds. The flyer's B grows, too, to 3.44, and it stays ahead of E at every speed. Fly the other way, and the electric field points the other way.",
    },
    plan: [
      "Whose fields do you know, whose do you want, and how does the second person move?",
      "Split the fields into along and across. The part along the motion stays the same.",
      "For the part across, add v × B to E, or subtract v × E from B, with the right sign.",
      "Divide by the root √(1 − v²).",
      "Check that E² − B² is the same before and after.",
    ],
    say: {
      ask: "You fly past a charged plate, and suddenly you find a magnetic field that someone sitting beside it doesn't. Where does it come from?",
      points: ["For you the charges on the plate are moving", "Moving charges are a current", "Around a current there's a magnetic field", "The rule says the same: B across is −v × E divided by the root"],
      model: "For someone sitting beside it, the plate is at rest. For me, it's rushing past with all its charges. Moving charges are a current, and a current has a magnetic field. So I'm right to find one, and the other person is right not to. The rule says the same thing: the motion turns part of E into B, with the size v times E divided by the root.",
    },
    step: "The same rules without x, y and z",
    before: { lesson: "relativity-of-fields", what: "how time and space mix for someone who moves" },
    make: makeMixing,
  },
  {
    id: "unchanged", name: "What everyone agrees on",
    spot: "Can you make a field disappear? At what speed do the two pushes cancel? Or two observers compare their fields.",
    teach: [
      "Think of two purses, one with E² in it and one with B² (with c = 1). Whenever you change your speed, both purses gain the same amount or both lose the same amount. It never happens to just one of them. So the difference between them never changes.",
      "Say E is 4 and B is 5, at right angles. Then the purses hold 16 and 25. Take 16 out of each, and you have 0 and 9, so there's somebody who finds no electric field and B = 3. But you can never empty the other purse, because you'd have to take 25 out of the 16. The weaker field can be made to disappear, but the stronger one never can.",
      "What speed does it take? The weaker field divided by the stronger, here 4/5 of light speed. In everyday units, E disappears at v = E/B. A beam at exactly this speed goes straight through both fields. In its own view there's no electric field, and the magnetic one does nothing to a charge at rest.",
      "There's a second number, E · B. If it's zero for you, it's zero for everyone. If it isn't, nobody can get rid of either field.",
    ],
    see: {
      demo: { plot: "fieldmix" },
      guess: "Set E to 1.5 and B to 2. At what speed will the electric curve cross zero? And will the magnetic field still be 2 there?",
      saw: "It crosses zero at 0.75, which is 1.5 divided by 2. There the magnetic field has dropped to 1.32, and its square, 1.75, is exactly 2² − 1.5². The squares differ by this 1.75 at every speed, and the magnetic curve never gets to zero.",
    },
    plan: [
      "Put both fields in the same units by comparing E with c B.",
      "Work out E² − c² B². Its sign tells you which field is always there.",
      "For one field to disappear, E · B has to be zero, too.",
      "The speed for that is the weaker field divided by the stronger. In everyday units it's v = E/B when E disappears.",
      "Find what's left from the number that didn't change.",
    ],
    say: {
      ask: "If E and B turn into each other, why can't anyone turn the field of a magnet into a purely electric field?",
      points: ["E² − c² B² is the same for everyone", "For a magnet alone it's negative", "A purely electric field would make it positive", "So a moving observer finds some E, but always a larger c B"],
      model: "Someone flying past the magnet does find an electric field. But everyone gets the same number for E² − c² B². For the magnet alone it's negative, because there's only B. For a purely electric field it would be positive, and one number can't be both. So anyone who finds some E there also finds an even larger c B.",
    },
    step: "What nobody can change",
    before: { lesson: "relativity-of-fields", what: "products that every observer agrees on" },
    make: makeUnchanged,
  },
  {
    id: "law-of-motion", name: "E gives energy, B bends, and p has a root",
    spot: "Charges are sped up by a voltage, bent by a magnet or kept in a ring, at speeds close to that of light or with energies compared with m c².",
    teach: [
      "Imagine a child on a sled with two ropes. One friend pulls straight ahead, along the motion, and the sled speeds up. Another friend walks beside it and always pulls exactly to the side. That friend can make the sled go in circles all day without ever speeding it up. The first friend is E, and the second is B.",
      "So for the energy, look only at the voltage. One electron charge gains 1 electronvolt from each volt, at any speed, and a steady magnet doesn't add or take away anything.",
      "For the speed, don't use ½ m v². Count energy in units of m c² instead. An electron at rest has 511 keV. Give it another 1,022 keV, and its total is 3 m c². Then the root √(1 − v²) is 1/3, and v = √(1 − 1/9) = 0.943.",
      "And for the bend, the law is about p, not v. On a circle p v/r = q v B, so r = p/(q B), and p is m v divided by the root. So a proton with a total of 3 m c² needs magnets three times as strong as m v alone would tell you.",
    ],
    see: {
      demo: { plot: "speedcost" },
      guess: "Read off the speed for a kinetic energy of 1 m c². It's 0.866 of light speed. Now go to four times as much energy. Newton would expect twice the speed. What do you expect?",
      saw: "It's 0.9798, only a little more, while Newton's curve says 2.83. The energy isn't lost, though. The momentum is now 2.8 times as large as at 1 m c². There's no upper limit for momentum, but there is one for speed.",
    },
    plan: [
      "Is the question about energy, speed, momentum or the bend?",
      "For the energy, use charge times voltage along E. B adds nothing.",
      "The total energy in units of m c² is 1 + gain, and that's 1 divided by the root.",
      "The speed is v = √(1 − 1/that²), and the momentum is m v divided by the root.",
      "The bend in a magnet has the radius r = p/(q B).",
    ],
    say: {
      ask: "A ring for protons is full of strong magnets. What are they for, if they don't make the protons any faster?",
      points: ["The magnetic force is always at a right angle to the motion", "A force like that gives no energy", "It bends the path into a ring", "So the protons pass the same electric fields again and again"],
      model: "The magnets keep the protons in the ring. Their force is at a right angle to the motion at every moment, so it bends the path but gives no energy. The energy comes from electric fields at one place in the ring. Thanks to the magnets, the protons pass that place millions of times and gain a little each time. And the more energy they have, the stronger the magnets have to be.",
    },
    step: "The fourth part",
    before: { lesson: "relativistic-energy", what: "total energy as m c² divided by the root, and momentum at high speed" },
    make: makeLaw,
  },
];

export const coach: LessonCoach = {
  lesson: "fields-in-motion", mistakes, ideas,
  questions: {
    // Where is the field of a fast charge strongest, at a given distance from it?
    "1gtq1wq": {
      idea: "flattened", level: 1, options: [{ mistake: "bow-wave" }, null, { mistake: "bow-wave" }],
      solution: ["Ride along with the charge. For you it's at rest, and its field is equally strong on every side.", "Now step off. For someone beside the path, lengths along the motion are shorter, and lengths to the side stay the same.", "So the field lines tilt toward the flat disc through the charge. They crowd together there, and thin out ahead and behind.", "So the field is strongest out to the sides, by the factor 1/√(1 − v²), and weakest ahead and behind, by the factor 1 − v²."],
      sense: "Front and back are alike for the rider, so they have to be alike for you. That already rules out both of them as the one special place.",
    },
    // At 99.5% of light speed, √(1 − v²) is 0.1. How many times stronger to the side than ahead?
    pm0fce: {
      idea: "flattened", level: 2,
      typed: [
        { value: 10, why: "That compares the side with a charge at rest. But straight ahead, the field is a hundred times weaker than that of a charge at rest.", mistake: "one-part-only", work: ["1 / 0.1 = 10"] },
        { value: 100, why: "That compares a charge at rest with the field straight ahead. But to the side, the field is ten times stronger than at rest.", mistake: "one-part-only", work: ["1 / (0.1 × 0.1) = 100"] },
        { value: 0.1, why: "You multiplied the two factors. To find how many times stronger one field is than another, divide them.", mistake: "upside-down", work: ["10 × 0.01 = 0.1"] },
        { value: 0.001, why: "That's ahead divided by side. The question asks for it the other way around.", mistake: "upside-down", work: ["0.01 / 10 = 0.001"] },
      ],
      solution: ["Compare both with a charge at rest at the same distance.", "Straight ahead, the factor is 1 − v², the root squared: 0.1 × 0.1 = 0.01.", "To the side, the factor is 1 divided by the root: 1 / 0.1 = 10.", "Now divide one by the other: 10 / 0.01 = 1,000."],
      sense: "The root goes in three times altogether, and 0.1 × 0.1 × 0.1 is one thousandth.",
    },
    // A fast charge was stopped by a wall one microsecond ago. You are 3 kilometers away.
    "6eeme7": {
      idea: "points-from-now", level: 2, options: [{ mistake: "news-timing" }, { mistake: "from-old-place" }, null],
      solution: ["Compare two times. The charge was stopped 1 microsecond ago, but light needs 10 microseconds to reach you.", "So the news of the stop is still on its way, and your field goes by what the charge did before that.", "That older news tells you where the charge was and how fast it was going, so your field is that of a charge that just kept going.", "By now a charge like that would be beyond the wall, so the field points away from there."],
      sense: "In 9 more microseconds the news arrives with a flash, and then the field turns to point from the wall.",
    },
    // Two electrons fly past each other, and the forces on them are not equal and opposite.
    fev09w: {
      idea: "rings", level: 2, options: [null, { mistake: "only-the-particles" }, { mistake: "only-the-particles" }],
      solution: ["Each electron feels the field at its own position. One may be to the side of the other's path and feel a magnetic force, while the other is straight ahead and feels none.", "So the forces really are different, and the laws behind them have been tested extremely well.", "Because the forces aren't equal and opposite, the total momentum of the two electrons changes.", "But momentum as a whole is conserved. So something else has to take up the difference, and that's the field."],
      sense: "A push doesn't jump from one electron to the other. It goes through the field, and in between the field is carrying it.",
    },
    // Imagine a flat world with only two directions of space, x and y, and time.
    "787r3o": {
      idea: "pairs", level: 2, options: [{ mistake: "b-is-an-arrow" }, null, { mistake: "wrong-regime" }],
      solution: ["The numbers in the field belong to pairs of labels, and here the labels are t, x and y.", "That gives the pairs tx, ty and xy, and no others.", "The two with t are the electric field, E_x and E_y.", "The one without t is the magnetic field, a single number. Together that's three."],
      sense: "A coin turning on a table takes just one number, too. It says how fast, and its sign says which way. You don't need an axis.",
    },
    // Somewhere there is a pure magnetic field of 3 units. You fly straight across it at 0.8.
    "1v5xdw0": {
      idea: "mixing", level: 2,
      typed: [
        { value: 2.4, why: "The root is missing. At 0.8 of light speed it makes the field quite a bit stronger.", mistake: "one-part-only", work: ["0.8 × 3 = 2.4"] },
        { value: 5, why: "That's the magnetic field you find. The electric one has the speed in it, too.", mistake: "stopped-early", work: ["3 / 0.6 = 5"] },
        { value: 1.44, why: "You multiplied by the root, but it belongs in the denominator.", mistake: "upside-down", work: ["0.8 × 3 × 0.6 = 1.44"] },
        { value: 0, why: "Someone at rest finds no electric field. But you're moving across the magnetic one, so for you there is one.", mistake: "same-field-for-all" },
      ],
      solution: ["You fly straight across the field, so use the rule for “across”: new E = (E + v × B)/√(1 − v²).", "E is zero for someone at rest, so only v × B is in the numerator: 0.8 × 3 = 2.4.", "Divide by the root: 2.4 / 0.6 = 4."],
      sense: "Your magnetic field is 3 / 0.6 = 5. So E² − B² is 16 − 25 = −9, the same as 0 − 9 for someone at rest.",
    },
    // A beam of electrons goes straight through a region with E = 30,000 V/m and B = 0.01 T.
    "31qsmb": {
      idea: "unchanged", level: 1,
      typed: [
        { value: 300, why: "You multiplied the two fields. But with a stronger magnet, a slower beam is enough, so B belongs in the denominator.", mistake: "upside-down", work: ["30,000 × 0.01 = 300"] },
        { value: 300000, why: "That's the speed of light. E = c B holds in a light wave, and electrons are slower.", mistake: "wrong-regime" },
        { value: 3e6, why: "That's right in meters per second, but the question asks for kilometers per second.", mistake: "stopped-early", work: ["30,000 / 0.01 = 3,000,000 m/s"] },
      ],
      solution: ["Two forces act on each electron, the electric one, q E, and the magnetic one, q v B. They point in opposite directions.", "They cancel when q E = q v B. The charge drops out, and E = v B.", "v = E/B = 30,000 / 0.01 = 3,000,000 m/s.", "Divide by 1,000: 3,000 km/s."],
      sense: "That's a hundredth of light speed, and it only takes about 26 volts to get an electron that fast. Slower ones get pushed aside by E here, and faster ones by B.",
    },
    // You find a pure magnetic field. Can someone else find a pure electric field in the same place?
    "14c2zlz": {
      idea: "unchanged", level: 2, options: [{ mistake: "only-electricity" }, { mistake: "only-electricity" }, null],
      solution: ["Everyone agrees on E² − c² B².", "For you E is zero, so this number is −c² B², which is negative.", "For a purely electric field it would be E², which is positive.", "One number can't be both, so nobody finds a purely electric field there, at any speed."],
      sense: "Anyone who flies across the field finds some E, about v B at everyday speeds, but always an even larger c B along with it.",
    },
    // An airplane has wings 50 m from tip to tip and flies at 250 m/s in 0.00005 T.
    "12i643f": {
      idea: "on-board", level: 1,
      typed: [
        { value: 0.0125, why: "That's the electric field on board, in volts per meter. The wings are 50 meters long.", mistake: "stopped-early", work: ["250 × 0.00005 = 0.0125 V/m"] },
        { value: 0.00001, why: "You divided by the speed. A faster airplane has to get more voltage, not less.", mistake: "upside-down", work: ["0.00005 × 50 / 250 = 0.00001"] },
        { value: 0.3125, why: "You used half the wings, from the middle to one tip. The question asks for the voltage from tip to tip.", mistake: "one-part-only", work: ["250 × 0.00005 × 25 = 0.3125"] },
        { value: 0, why: "For someone on the ground there's only a magnetic field. But on board there's an electric one, too.", mistake: "same-field-for-all" },
      ],
      solution: ["The airplane moves at a right angle through a field of 0.00005 T, so on board there's an electric field v B along the wings.", "E = 250 × 0.00005 = 0.0125 V/m. At this speed the root in the rule is practically 1.", "Over 50 m that gives 0.0125 × 50 = 0.625 V."],
      sense: "That's less than half of what a small battery gives, and nobody on board notices it.",
    },
    // Could the airplane use this voltage to light a lamp in the cabin?
    xz567a: {
      idea: "on-board", level: 2, options: [null, { mistake: "forgot-the-wires" }, { mistake: "along-across" }],
      solution: ["A lamp needs a current, and a current needs a closed loop: the wing, the wires and the lamp.", "The wires fly along with the wing through the same field, so they get the same push v B.", "Go around the loop. Along the wing the push goes your way, but along the wires the same push goes against you.", "The sum is zero, so no current flows, and the lamp stays dark."],
      sense: "The flux rule says the same thing. While the loop flies through a uniform field, the flux through it doesn't change, so there's no voltage around the loop.",
    },
    // An electron starts from rest and crosses a voltage of 511,000 V.
    "52a2jk": {
      idea: "law-of-motion", level: 2,
      typed: [
        { value: 1.414, why: "That comes from Newton's ½ m v² = m c². It's faster than light, so his rule fails here.", mistake: "wrong-regime", work: ["½ v² = 1 (in units of c²)", "v = √2 = 1.41"] },
        { value: 0.5, why: "That's the root √(1 − v²), not the speed.", mistake: "stopped-early", work: ["root = m c² / (2 m c²) = ½"] },
        { value: 0.75, why: "That's v² as a fraction of c². You still have to take the square root.", mistake: "stopped-early", work: ["1 − ¼ = ¾"] },
        { value: 1, why: "Nothing with mass gets to light speed, however large the voltage. After a gain of m c² it's still 13% below.", mistake: "wrong-regime" },
      ],
      solution: ["At rest the electron has the energy m c². The voltage adds another m c², so the total is 2 m c².", "Total energy is m c²/√(1 − v²/c²). So 1 divided by the root is 2, and the root is ½.", "Square it: 1 − v²/c² = ¼, so v²/c² = ¾.", "v = √0.75 = 0.866 of light speed."],
      sense: "It's well below 1, as it has to be. Even twice this voltage only gets it to 0.943.",
    },
    // Physicists want to raise the energy of protons in a ring. Which field must do it?
    nvog2f: {
      idea: "law-of-motion", level: 1, options: [{ mistake: "magnet-gives-energy" }, null, { mistake: "magnet-gives-energy" }],
      solution: ["Work is the force along the motion times the distance.", "The magnetic force is q v × B, at a right angle to v at every moment. No part of it is along the motion, so it gives no energy.", "The electric force q E can point along the motion, and then it gives q E · v in each second.", "So it takes an electric field along the path. The magnets have another job, which is to keep the protons in the ring."],
      sense: "In the largest ring, which is 27 km long, the electric fields fill only a few meters. But the protons pass them more than 11,000 times a second.",
    },
  },
};
