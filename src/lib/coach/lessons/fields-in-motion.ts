/** The coach for "Fields seen while moving". */
import type { Random } from "../random";
import { area, fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { an, many, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "bow-wave", habit: "everyday", name: "Pushed together in front, trailing behind",
    thinking: "A ship piles up the water at its bow and leaves a wake. Hair blows back in the wind. So it seems that a fast charge must press its field together ahead of it and drag the rest behind.",
    why: [
      "Water piles up because it stands still and the ship runs into it. A field is no such stuff. Ask the rider on the charge: there nothing blows at all, and the field goes out evenly on all sides. Front and back are alike for the rider, so they have to be alike for you.",
      "Only one thing is different for you: lengths along the path are shorter. Press a round cushion between two boards. It gets equally flat on both sides, and what was in it crowds out at the rim.",
    ],
    fix: "Begin with the rider's even field. Then press it flat along the motion, the same in front and behind.",
    always: "No wind blows through a field. Flatten it, front and back alike.",
  },
  {
    id: "from-old-place", habit: "cause", name: "The field points from the old place",
    thinking: "News travels at the speed of light, so what reaches you now set out earlier, when the charge was farther back. It is reasonable to think that the arrow points away from there. The sound of an airplane does come from where it was.",
    why: [
      "Sound and light do come from the old place. But the arrow of the push is no picture of the charge. Ride along: for the rider the charge has always stood still, and it, the arrow and you are on one straight line. Shorten all lengths along the path, and a straight line stays straight.",
      "The news brings two things: where the charge was, and how fast it was going. Both are in the arrow. If the charge went on as before, the arrow hits its present place exactly.",
    ],
    fix: "Take the old place, and add the old speed times the time since then. The arrow points away from there.",
    always: "Old place plus old speed times the time since.",
  },
  {
    id: "news-timing", habit: "everyday", name: "Did not ask whether the news is here",
    thinking: "What happens at the charge reaches you only after a while. You worked without this delay, or did not compare two times: how long ago it was, and how long light needs to get to you. In daily life such news is here at once, so nobody has to ask.",
    why: [
      "Should the Sun vanish now, you would go on seeing it for eight minutes, and the Earth would go on circling the empty place. In the ninth minute both are over. So there are two cases, and only the clock says which one you are in.",
      "A field at your place can change only when light could have come to you from the place where something happened. Until then it goes by the old motion, and afterward by the new one.",
    ],
    fix: "Divide the distance by c. If the thing happened more recently than that, use the old motion. If it is longer ago, use the new one.",
    always: "Compare two times: how long ago, and how long for light.",
  },
  {
    id: "only-the-particles", habit: "part", name: "Counted only the two charges",
    thinking: "In mechanics each push is matched by an equal push back, and a field looks like a mere tool for calculating. So if two pushes do not match, it seems that either the sum is wrong or momentum gets lost.",
    why: [
      "Two people stand on ice and throw a heavy ball to each other. While the ball is in the air, the one who threw it already slides back, and the other still stands there. Count only the two people, and momentum has come from nowhere. Count the ball, and all is in order.",
      "The field is such a ball. Light that left a star long ago can push a mirror today. In all the years between, that momentum was with the field and with nobody else.",
    ],
    fix: "Put the field on the list of things that can have momentum. Then ask how much it takes up or gives away.",
    always: "Three are in the books: one charge, the other charge, and the field.",
  },
  {
    id: "wrong-power", habit: "scaling", name: "Took the wrong power",
    thinking: "You had the right ingredients. But the root √(1 − v²), a speed, a distance or a field went in once where it belongs twice, or the other way around. The formulas look much alike, so this happens to everybody.",
    why: [
      "Try it where it shows. At 99.5% of light speed the root is 0.1. Used once it makes 0.1, twice 0.01, three times 0.001. A slip here is no small error. It is ten times too much or too little.",
      "The count has a reason each time. Ahead of a charge both roots of 1 − v² are left. At its side D³ brings three of them below the line, two cancel, and one is left there.",
    ],
    fix: "Write down each root and each distance one by one, on top and below the line, and cancel them in pairs before you put in numbers.",
    always: "Count how often the root stands above and below the line.",
  },
  {
    id: "along-across", habit: "direction", name: "Mixed up along and across",
    thinking: "Two directions have to be kept apart here, along the motion and at a right angle to it. You used the rule for one where the other belongs, or put the two together as if they were one. Without a drawing they look the same.",
    why: [
      "Fly past two ladders, one lying along your way and one standing upright. The one along your way is shorter for you, and the upright one is as tall as before. Motion treats the two directions differently, and so do the fields.",
      "Or take a magnet. A charge that flies exactly along the field lines feels nothing, however fast it is. Only motion across the lines counts.",
    ],
    fix: "Draw the arrow of the motion first. Then split what you have into a part along it and a part across it, and use for each part its own rule.",
    always: "Draw the motion, then split: along and across.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a sign or a direction",
    thinking: "The sizes are right, but one piece went in with the wrong sign, or an arrow was turned the wrong way. A cross product turns around when its two arrows change places, so this happens to everybody at first.",
    why: [
      "Walk through a rain that falls at a slant. In one direction it hits your face, and in the other your back. It is the same rain and the same speed. With the fields it is the same: turn your motion around, and the piece that comes from it turns around too.",
      "The size alone cannot tell you whether two pieces help each other or work against each other. That can double an answer, or bring it down to nothing.",
    ],
    fix: "Settle the direction of v × B or v × E with your right hand, and write its sign down before you put in numbers.",
    always: "Hand first, numbers second. Turn the motion, turn the sign.",
  },
  {
    id: "one-part-only", habit: "part", name: "Left one piece out",
    thinking: "What you used is right, and you need it. But one more piece belongs to the answer: the other field, the root, a share for the angle, or the second half of the way. What you had already looked like a result.",
    why: [
      "Order a meal and a drink, and pay only for the meal. The number on your bill is a true price, and still not what you owe.",
      "In this lesson the rules have several small parts, and each of them has a job. New E across is made of E, of v × B and of a root. At everyday speeds the root does nothing and v × B is small, so it is easy to get used to leaving them out.",
    ],
    fix: "Write the whole rule down first, with all its letters. Then put a number under each letter.",
    always: "Whole rule first. Every letter needs its number.",
  },
  {
    id: "same-field-for-all", habit: "viewpoint", name: "Thought the field is the same for everyone",
    thinking: "A magnet is a magnet, and a charged plate is a charged plate. So it seems that the fields belong to the place, and that whoever comes by must find the same ones.",
    why: [
      "Rub a balloon and hang it up. You sit beside it and find an electric field and no magnetism. A friend runs past. For the friend the charge on the balloon is moving, a moving charge is a current, and around a current there is a magnetic field.",
      "It is one balloon with two different lists of fields, and both lists are right. It is like the speed of a bird, which is one thing for someone on a bench and another for someone in a train.",
    ],
    fix: "Ask who measures, and how that person moves past the things that make the field. Then change over to that view.",
    always: "Every E and B needs a name tag: found by whom?",
  },
  {
    id: "b-is-an-arrow", habit: "picture", name: "Took B for an arrow just like E",
    thinking: "In every drawing B is an arrow, just like E, and so is a turning. So each of them seems to have one part for each direction of space, and B_z seems to be about the direction z.",
    why: [
      "Lay a sheet of paper on the table and turn it slowly. We say that it turns about an upright axis. But an ant that lives in the sheet knows no upright. For the ant there is only a turning, from x toward y, so and so fast. That is one number and no arrow.",
      "B is such a turning. Each part belongs to a pair of directions, and B_z to the pair xy. We draw an arrow along the one direction that the pair leaves out. That works only because three directions happen to make three pairs. Four would make six.",
    ],
    fix: "Do not count arrows. Write down the directions, with time, and list all the pairs. Those with t are E, those without t are B.",
    always: "Count pairs of labels: with t it is E, without t it is B.",
  },
  {
    id: "only-electricity", habit: "limits", name: "Magnetism is only electricity in motion",
    thinking: "People like to say that magnetism is nothing but electricity seen while moving, and you have watched one turn into the other. So it seems that one only has to move in the right way to have a purely electric field, or a purely magnetic one.",
    why: [
      "It is true for one flying charge, because somebody can ride along with it. Now take a wire with a current. The electrons drift one way and the atoms stay. Ride with the electrons, and the atoms run past you the other way. Something always moves, so some magnetism is always left.",
      "And there is a number on which all agree, E² − c² B². If it is −9 for you, it is −9 for everyone. A purely electric field would need a number above zero.",
    ],
    fix: "Work out E² − c² B² first. Above zero there is always some E, below zero always some B. Then look at E · B.",
    always: "Check the sign of E² − c² B² before you wish a field away.",
  },
  {
    id: "forgot-the-wires", habit: "part", name: "Looked at one side of the loop only",
    thinking: "A piece of wire moves through a field, and there is a voltage along it. That is true, and it looks just like a battery. The rest of the loop is easy to forget, because it only seems to bring the current back.",
    why: [
      "Put two equal batteries into a lamp the wrong way around, plus against plus. Each has its voltage, and yet the lamp stays dark, because the two push against each other.",
      "A loop that moves as a whole through an even field is like that. The front side and the back side are pushed the same way in space, and so against each other around the loop. Only a difference between the two sides drives a current.",
    ],
    fix: "Go around the whole loop with your finger, and add up the push in each side with its sign.",
    always: "Go around the whole loop before you promise a current.",
  },
  {
    id: "magnet-gives-energy", habit: "names", name: "A push must give energy",
    thinking: "A magnet can push a fast charge very hard, and what pushes hard should also change the speed. For things that you push by hand it does.",
    why: [
      "Swing a stone around on a string. The string pulls with all its might, and the stone gets no faster, because the pull is always across its way. Only a pull along the way would speed it up.",
      "The magnetic force is v × B, and a cross product is at a right angle to both of its arrows. So it is across the motion at every moment, for every charge and every magnet. It can turn the motion, and it can do nothing else.",
    ],
    fix: "Ask how much of the force points along the motion. For the magnetic force that is always nothing, so count only q E · v.",
    always: "B turns, E gives energy.",
  },
  {
    id: "wrong-regime", habit: "limits", name: "Used a rule outside its place",
    thinking: "The rule that you used is a good one, and you have used it often. But it belongs to a special case, such as charges at rest, slow things, an even field, light itself, or a world with three directions. Nothing in the rule warns you when you leave its place.",
    why: [
      "½ m v² is fine for cars and rockets. Give an electron the energy m c², and that rule says 1.41 times the speed of light. Nothing has ever gone that fast. So the rule must have failed on the way, though it never said so.",
      "It is the same with fields. Coulomb's law is for charges at rest, E = c B is for light, and E = v B without a root is for speeds far below c.",
    ],
    fix: "Before you use a rule, say for whom it was made. Look at the speed: is the root √(1 − v²) nearly 1 or not?",
    always: "Look at the root first. Is it nearly 1?",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, and then multiplied where you should divide, added where you should multiply, or took one of two rules that look alike for the other. E = v B and B = v E/c² are easy to mix up when you are in a hurry.",
    why: [
      "Make one number huge and ask what must happen. Double the speed through a magnet, and the push must get stronger, not weaker. If your way makes it weaker, it is turned over.",
      "The units help too. Volts per meter are tesla times meters per second. So E is v times B. From E to B it takes a division by a speed, and in B = v E/c² one speed is on top and two are below.",
    ],
    fix: "Say in words what should grow when something else grows. Then check the units.",
    always: "Make one number huge. Does the answer move the right way?",
  },
  {
    id: "stopped-early", habit: "reading", name: "True, but not what was asked",
    thinking: "What you worked out is true, and most of it is needed. But it is a number from the middle of the way, or the answer to the question next door. It feels like the end because it took some work.",
    why: [
      "A field in volts per meter is not yet a voltage, and a share like 0.36 is not yet a field. How much energy something has is not how fast it goes.",
      "Think of a train ride. The time when you leave, the length of the trip and the time when you arrive all come up on the way. Only one of them tells your friend when to be at the station.",
    ],
    fix: "Say what your number is, with its unit and whose view it is. Then read the last sentence of the question once more.",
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
const FLYERS = [["An electron from a radioactive atom", [0.8, 0.6, 0.5, 0.4, 0.3]], ["An electron in an accelerator", [0.3, 0.2, 0.1, 0.05]], ["A proton from a distant star", [0.6, 0.5, 0.28, 0.2, 0.1]], ["A muon, born high up in the air,", [0.2, 0.1, 0.05]], ["A proton in an accelerator", [0.8, 0.6, 0.4, 0.25, 0.1]]] as const;

function makeFlattened(r: Random, level: Level): Made | null {
  const [thing, roots] = r.pick(FLYERS), g = r.pick(roots), v = speedOf(g), gg = round(g * g, 6);
  if (level === 1) {
    const E0 = r.pick([200, 250, 300, 400, 500, 600, 800, 1000, 1200, 2000]), place = r.pick(["straight ahead of it", "straight behind it", "straight out to its side"] as const);
    const side = place === "straight out to its side", E = side ? E0 / g : E0 * gg, f = fieldOf(v, side ? 0 : place === "straight ahead of it" ? 1 : -1, side ? 1 : 0), size = Math.abs(side ? f.side : f.along);
    const rule = side ? `To the side the field is stronger, by 1 over the root` : `${place === "straight behind it" ? "Behind it is just as ahead: there" : "Ahead"} the field is weaker, by the root times itself`;
    const made: Made = {
      question: `${thing} flies at ${percent(g)} of light speed, where the root √(1 − v²) is ${g}. You are ${place}. At this distance a charge at rest would give a field of ${num(E0)} V/m. How strong is the field that you find?`,
      right: { value: E, why: `${rule}: ${side ? `${num(E0)} / ${g}` : `${num(E0)} × ${num(gg)}`} = ${num(E)} V/m.` },
      wrong: [
        side ? { value: E0 * gg, why: "That is the field ahead or behind. To the side the lines crowd together, and the field gets stronger.", mistake: "along-across", work: [`${g} × ${g} = ${num(gg)}`, `${num(E0)} × ${num(gg)} = ${num(E0 * gg)} V/m`] }
          : { value: E0 / g, why: `Nothing is ${place === "straight behind it" ? "dragged along behind the charge" : "pushed together in front of the charge"}. That is the strength out to the side.`, mistake: "bow-wave", work: [`${num(E0)} / ${g} = ${num(E0 / g)} V/m`] },
        { value: E0, why: "That is Coulomb's field, for a charge at rest. A fast charge has a flattened field.", mistake: "wrong-regime" },
        { value: side ? E0 / gg : E0 * g, why: side ? "The direction of the change is right, but at the side only one root is left below the line." : "The direction of the change is right, but ahead and behind the root goes in twice.", mistake: "wrong-power", work: [side ? `${num(E0)} / (${g} × ${g}) = ${num(E0 / gg)} V/m` : `${num(E0)} × ${g} = ${num(E0 * g)} V/m`] },
      ],
      typed: { unit: "V/m", hint: side ? "Out to the side the field is stronger than at rest, by one root." : "Ahead and behind, the field is weaker than at rest, by 1 − v²." },
      solution: [`${rule}. That is ${side ? `1/${g} = ${num(1 / g)}` : `${g} × ${g} = ${num(gg)}`}.`, `${num(E0)} ${side ? `/ ${g}` : `× ${num(gg)}`} = ${num(E)} V/m.`],
      sense: side ? "Stronger than at rest, as it should be where the lines are pressed together." : "Weaker than at rest, as it should be where the lines are thinned out.",
      proof: () => size * E0,
    };
    return r.chance(0.35) ? withChoices(made) : made;
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const back = r.chance(0.4), ratio = 1 / g ** 3, d = r.pick([1, 2, 5, 10, 20]);
      return {
        question: `${thing} flies at ${percent(g)} of light speed, where the root √(1 − v²) is ${g}. Two equal instruments wait at a distance of ${d} mm from it, one ${back ? "straight behind" : "straight ahead"} and one out to the side. How many times stronger is the field at the side?`,
        right: { value: ratio, why: `${back ? "Behind" : "Ahead"} it is ${num(gg)} of the field at rest, and at the side 1/${g} = ${mid(1 / g)} times. ${mid(1 / g)} / ${num(gg)} = ${num(ratio)}.` },
        wrong: [
          { value: 1 / g, why: "That compares the side with a charge at rest. But the other instrument has less than a charge at rest would give.", mistake: "one-part-only", work: [`1 / ${g} = ${num(1 / g)}`] },
          { value: 1 / gg, why: "That compares a charge at rest with the field along the path. The side has more than a charge at rest gives.", mistake: "one-part-only", work: [`1 / (${g} × ${g}) = ${num(1 / gg)}`] },
          { value: g, why: "You multiplied the two factors. To compare two fields, divide one by the other.", mistake: "upside-down", work: [`${mid(1 / g)} × ${num(gg)} = ${g}`] },
          { value: g ** 3, why: "That is the field along the path divided by the one at the side. The question wants it the other way around.", mistake: "upside-down", work: [`${num(gg)} / ${mid(1 / g)} = ${num(g ** 3)}`] },
        ],
        typed: { unit: "times", hint: "Compare both with a charge at rest first. Then divide." },
        solution: [`Compare both with a charge at rest at ${d} mm.`, `Along the path: ${g} × ${g} = ${num(gg)} times as strong.`, `At the side: 1 / ${g} = ${mid(1 / g)} times as strong.`, `Side divided by path: ${mid(1 / g)} / ${num(gg)} = ${num(ratio)}. That is 1 over the root three times.`],
        sense: "The distance is the same for both, so it drops out. For a slow charge the root is 1, and there is no difference.",
        proof: () => fieldOf(v, 0, 1).side / Math.abs(fieldOf(v, back ? -1 : 1, 0).along),
      };
    }
    if (kind === 1) {
      const n = r.pick([1.25, 1.5, 2, 2.5, 3, 4, 5]), up = r.chance(0.5), given = up ? n : round(1 / (n * n), 4), ans = up ? 1 / (n * n) : n, share = num(1 / (n * n));
      const who = r.pick(["A particle", "A fast proton", "An electron", "A charged grain of cosmic dust", "A nucleus from space"]);
      return {
        question: up ? `${who} flies by. Out to its side the field is ${n} times as strong as that of a charge at rest at the same distance. How strong is it straight ahead, compared with a charge at rest?` : `${who} flies by. Straight ahead of it the field is only ${given} of what a charge at rest gives at the same distance. How many times stronger than at rest is it out to the side?`,
        right: { value: ans, why: up ? `1 over the root is ${n}, so the root is 1/${n}. Ahead it goes in twice: 1 / (${n} × ${n}) = ${share}.` : `The root times itself is ${given}, so the root is ${mid(1 / n)}, and 1 / ${mid(1 / n)} = ${n}.` },
        wrong: up ? [
          { value: n, why: "The field is not alike in front and at the side. The motion presses it flat.", mistake: "bow-wave" },
          { value: 1 / n, why: "That is the root itself. Ahead it goes in twice.", mistake: "wrong-power", work: [`1 / ${n} = ${num(1 / n)}`] },
          { value: 1 / n ** 3, why: "That compares ahead with the side. The question compares ahead with a charge at rest.", mistake: "stopped-early", work: [`1 / ${n}³ = ${num(1 / n ** 3)}`] },
        ] : [
          { value: n * n, why: "At the side the root stands below the line only once.", mistake: "wrong-power", work: [`1 / ${given} = ${num(n * n)}`] },
          { value: 1 / n, why: "That is the root. The field at the side is 1 divided by it.", mistake: "stopped-early", work: [`√${given} = ${num(1 / n)}`] },
          { value: n ** 3, why: "That compares the side with ahead. The question compares the side with a charge at rest.", mistake: "one-part-only", work: [`${n} / ${given} = ${num(n ** 3)}`] },
        ],
        typed: { unit: "times", hint: "Find the root √(1 − v²) first. The speed itself is not needed." },
        solution: up ? [`At the side the factor is 1 over the root. If that is ${n}, the root is 1 / ${n} = ${num(1 / n)}.`, `Ahead the factor is the root times itself, 1 − v².`, `1 / (${n} × ${n}) = ${share}.`] : [`Ahead the factor is 1 − v² = ${given}.`, `The root of that is √(1 − v²) = ${mid(1 / n)}.`, `At the side the factor is 1 over the root: 1 / ${mid(1 / n)} = ${n}.`],
        sense: `The speed of this one is √(1 − ${mid(1 / (n * n))}) = ${num(Math.sqrt(1 - 1 / (n * n)))} of light speed.`,
        proof: () => { const u = solve((w) => (up ? fieldOf(w, 0, 1).side - n : 1 / (n * n) - fieldOf(w, 1, 0).along), 0.01, 0.999); return up ? fieldOf(u, 1, 0).along : fieldOf(u, 0, 1).side; },
      };
    }
    const [what, Z] = r.pick([["electron", 1], ["proton", 1], ["alpha particle", 2], ["carbon nucleus", 6]] as const), d = r.pick([0.2, 0.3, 0.4, 0.5, 1, 2]), side = r.chance(0.7), rest = (1.44 * Z) / (d * d), E = side ? rest / g : rest * gg;
    return {
      question: `${what === "electron" || what === "alpha particle" ? "An" : "A"} ${what} flies at ${percent(g)} of light speed, where the root √(1 − v²) is ${g}. An atom is ${d} nm away, ${side ? "straight out to the side" : "straight ahead"}. A charge of one electron at rest gives 1.44 billion V/m at 1 nm. ${Z > 1 ? `This one has ${Z === 2 ? "twice" : `${Z} times`} that charge. ` : ""}How strong is its field at the atom, in billions of V/m?`,
      right: { value: E, why: `At rest it would be ${Z > 1 ? `${Z} × ` : ""}1.44 / ${d}² = ${num(rest)}. The motion makes that ${num(E)}.` },
      wrong: [
        { value: rest, why: "That is the field of a charge at rest. This one is fast, so its field is flattened.", mistake: "wrong-regime", work: [`${Z > 1 ? `${Z} × ` : ""}1.44 / ${d}² = ${num(rest)}`] },
        { value: side ? rest * gg : rest / g, why: side ? "That factor belongs to the direction straight ahead." : "That factor belongs to the direction out to the side.", mistake: "along-across", work: [side ? `${mid(rest)} × ${num(gg)} = ${num(rest * gg)}` : `${mid(rest)} / ${g} = ${num(rest / g)}`] },
        { value: side ? (1.44 * Z) / d / g : ((1.44 * Z) / d) * gg, why: `The field falls with the square of the distance. You divided by ${d} only once.`, mistake: "wrong-power", work: [`${Z > 1 ? `${Z} × ` : ""}1.44 / ${d} = ${num((1.44 * Z) / d)}`] },
      ],
      typed: { unit: "billion V/m", hint: "First the field of a charge at rest at this distance. Then the factor for this direction." },
      solution: [`At rest the field falls with the square of the distance: ${Z > 1 ? `${Z} × ` : ""}1.44 / (${d} × ${d}) = ${mid(rest)} billion V/m.`, side ? `Out to the side the motion makes it stronger, by 1 over the root.` : `Straight ahead the motion makes it weaker, by ${g} × ${g} = ${num(gg)}.`, `${mid(rest)} ${side ? `/ ${g}` : `× ${num(gg)}`} = ${num(E)} billion V/m.`],
      sense: "The electron of a hydrogen atom feels about 500 billion V/m from its own nucleus, at 0.05 nm. So what flies past can shake an atom.",
      proof: () => { const f = fieldOf(v, side ? 0 : d, side ? d : 0); return 1.44 * Z * (side ? f.side : f.along); },
    };
  }
  const kind = r.int(0, 3);
  if (kind === 0) {
    const d = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), y = d / g ** 1.5;
    return {
      question: `${thing} flies at ${percent(g)} of light speed, where the root √(1 − v²) is ${g}. Straight ahead of it, ${d} mm away, the field has a certain strength. How far out to the side do you find the same strength?`,
      right: { value: y, why: `At equal distances the side is 1/${g}³ = ${mid(1 / g ** 3)} times stronger. The field falls with the square of the distance, so go √${mid(1 / g ** 3)} = ${num(y / d)} times as far.` },
      wrong: [
        { value: d, why: "That would be so for a charge at rest. This field reaches farther out to the side.", mistake: "wrong-regime" },
        { value: d / g ** 3, why: "The strength differs by that factor. But the field falls with the square of the distance, so the distance grows only with its root.", mistake: "wrong-power", work: [`1 / ${g}³ = ${mid(1 / g ** 3)}`, `${d} × ${mid(1 / g ** 3)} = ${num(d / g ** 3)} mm`] },
        { value: d * g ** 1.5, why: "The right factor, but turned over. The field is stronger at the side, so you must go farther out, not closer in.", mistake: "upside-down", work: [`${d} / ${mid(y / d)} = ${num(d * g ** 1.5)} mm`] },
        { value: d / g, why: "You used one root. Ahead the field has two roots on top, and at the side one below.", mistake: "one-part-only", work: [`${d} / ${g} = ${num(d / g)} mm`] },
      ],
      typed: { unit: "mm", hint: "Write both fields with k and the two distances, and set them equal." },
      solution: [`Straight ahead at ${d} mm the field is k × ${num(gg)} / ${d}².`, `Out to the side at the distance y it is k / (${g} × y²).`, `Set them equal: y² = ${d}² / (${num(gg)} × ${g}) = ${mid(y * y)}.`, `y = √${mid(y * y)} = ${num(y)} mm.`],
      sense: "The surface of equal strength is a flat disc, wide at the sides and thin along the path.",
      proof: () => solve((s) => fieldOf(v, d, 0).along - fieldOf(v, 0, s).side, d * 0.5, d * 200),
    };
  }
  if (kind === 1) {
    const root = r.pick([0.05, 0.1, 0.2, 0.3]), u = speedOf(root), y = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]), t = (1.54 * root * y) / (0.3 * u);
    return {
      question: `In a laboratory electrons fly past a small sensor, ${y} mm from their path, at ${percent(root)} of light speed. There the root √(1 − v²) is ${root}. The sideways field is down to a half when an electron is 0.77 × √(1 − v²) × ${y} mm before or behind the closest point. For how many picoseconds is the field above a half? (Light goes 0.3 mm in a picosecond.)`,
      right: { value: t, why: `The way is 2 × 0.77 × ${root} × ${y} = ${mid(1.54 * root * y)} mm, and at ${mid(0.3 * u)} mm in a picosecond that takes ${num(t)} ps.` },
      wrong: [
        { value: t / root, why: "You left the root out. That would be the time for a field that is not flattened.", mistake: "wrong-regime", work: [`2 × 0.77 × ${y} = ${mid(1.54 * y)} mm`, `${mid(1.54 * y)} / ${mid(0.3 * u)} = ${num((1.54 * y) / (0.3 * u))} ps`] },
        { value: t / 2, why: "That is the way on one side of the closest point. The field is strong before it and after it.", mistake: "one-part-only", work: [`0.77 × ${root} × ${y} = ${mid(0.77 * root * y)} mm`, `${mid(0.77 * root * y)} / ${mid(0.3 * u)} = ${num((0.77 * root * y) / (0.3 * u))} ps`] },
        { value: 1.54 * root * y, why: "That is the way in millimeters. Divide it by the speed to get the time.", mistake: "stopped-early", work: [`2 × 0.77 × ${root} × ${y} = ${num(1.54 * root * y)}`] },
      ],
      typed: { unit: "ps", hint: "How long is the whole stretch of the path on which the field is above a half? Then divide by the speed." },
      solution: [`Before the closest point the stretch is 0.77 × ${root} × ${y} = ${mid(0.77 * root * y)} mm long, and behind it again as much.`, `Together that is ${mid(1.54 * root * y)} mm.`, `The electrons do ${num(u, 4)} × 0.3 = ${mid(0.3 * u)} mm in each picosecond.`, `${mid(1.54 * root * y)} / ${mid(0.3 * u)} = ${num(t)} ps.`],
      sense: "With more energy the electron hardly gets any faster. But the root goes on getting smaller, and so the kick gets shorter and shorter.",
      proof: () => { const peak = fieldOf(u, 0, y).side, X = solve((x) => peak / 2 - fieldOf(u, x, y).side, 0.001 * y, 3 * y); return (2 * X) / (0.3 * u); },
    };
  }
  if (kind === 2) {
    const [a, b] = r.pick([[0.1, 0.05], [0.1, 0.02], [0.1, 0.01], [0.08, 0.02], [0.06, 0.02], [0.05, 0.01], [0.1, 0.025], [0.05, 0.02]] as const), n = round(a / b, 3), what = r.pick(["electron", "proton", "muon"]), y = r.pick([1, 2, 3, 5, 10]);
    const ask = r.pick(["peak", "time", "kick"] as const), ans = { peak: n, time: 1 / n, kick: 1 }[ask], text = (q: number) => (q === 1 ? "It stays the same" : q > 1 ? `It gets ${num(q)} times as ${ask === "time" ? "long" : "large"}` : `It shrinks to 1/${num(1 / q)}`);
    const say = { peak: "the highest sideways field", time: "the time for which the field is strong", kick: "the whole sideways kick, which is the field added up over the time" }[ask];
    return {
      question: `${what === "electron" ? "An" : "A"} ${what} passes an atom at a distance of ${y} nm. Then another one passes at the same distance, but with more energy: the root √(1 − v²) is ${b} instead of ${a}. Both fly at almost the speed of light. What happens to ${say}?`,
      right: { value: ans, text: text(ans), why: ask === "peak" ? `The highest field goes with 1 over the root, and the root is ${num(n)} times smaller.` : ask === "time" ? `The flat field is ${num(n)} times thinner, so it is past in 1/${num(n)} of the time.` : `The field is ${num(n)} times as strong and lasts 1/${num(n)} as long. In the product the root cancels.` },
      wrong: [
        ask === "kick" ? { value: n, text: text(n), why: "The field does get that much stronger. But it is also over that much sooner.", mistake: "one-part-only" } : { value: 1, text: text(1), why: "The speed is nearly the same, but the root is not, and it is the root that counts here.", mistake: "wrong-regime" },
        ask === "time" ? { value: n, text: text(n), why: "Turned over. A flatter field is past sooner.", mistake: "upside-down" } : { value: 1 / n, text: text(1 / n), why: ask === "peak" ? "Turned over. Out to the side the field gets stronger as the root gets smaller." : "It does last only that long. But meanwhile it is stronger by the same factor.", mistake: ask === "peak" ? "upside-down" : "one-part-only" },
        { value: ask === "time" ? 1 / (n * n) : n * n, text: text(ask === "time" ? 1 / (n * n) : n * n), why: "The root goes in only once here, not twice.", mistake: "wrong-power" },
      ],
      solution: [`Out to the side the highest field is k/y² divided by the root. With the root ${num(n)} times smaller it is ${num(n)} times as strong.`, `The field is strong on a stretch of about 1.5 × root × y. That is ${num(n)} times shorter, and the speed is the same, so the time is ${num(n)} times shorter.`, `The kick is field times time: ${num(n)} × 1/${num(n)} = 1. It does not change.`, `Asked was ${say}: ${text(ans).replace("It ", "it ")}.`],
      sense: "So a faster particle gives an atom a shorter and sharper blow, but not a larger one. That is why very fast particles of any energy leave nearly the same trail in a detector.",
      proof: () => { const u = speedOf(a), w = speedOf(b), peak = (q: number) => fieldOf(q, 0, 1).side, wide = (q: number) => solve((x) => peak(q) / 2 - fieldOf(q, x, 1).side, 1e-4, 3) / q; return ask === "peak" ? peak(w) / peak(u) : ask === "time" ? wide(w) / wide(u) : (area((x) => fieldOf(w, x, 1).side, -40, 40, 40000) / w) / (area((x) => fieldOf(u, x, 1).side, -40, 40, 40000) / u); },
    };
  }
  const [root, X, y] = r.pick([[0.6, 4, 5], [0.6, 8, 10], [0.6, 9, 20], [0.8, 3, 5], [0.8, 6, 10], [0.8, 12, 20], [0.8, 16, 15], [0.6, 16, 20], [0.5, 3, 8], [0.5, 4, 6], [0.5, 6, 16], [0.5, 12, 10]] as const), u = speedOf(root), D = Math.hypot(X, root * y), k = r.pick([100, 200, 400, 500, 1000, 2000]), E = (k * root * root * y) / D ** 3, behind = r.chance(0.4);
  return {
    question: `${thing} flies at ${percent(root)} of light speed, where the root √(1 − v²) is ${root}. Right now you are ${X} mm ${behind ? "behind" : "ahead of"} it along the path and ${y} mm out to the side. Its k, short for q/(4π ε₀), is ${num(k)} in matching units. How strong is the sideways part of its field at your place?`,
    right: { value: E, why: `D² = ${X}² + ${num(root * root)} × ${y}² = ${num(D * D, 4)}, so D = ${mid(D)}. Then k (1 − v²) y/D³ = ${num(E)}.` },
    wrong: [
      { value: (k * root * root * y) / Math.hypot(X, y) ** 3, why: "You used the plain distance. In D the sideways part counts for less.", mistake: "one-part-only", work: [`√(${X}² + ${y}²) = ${mid(Math.hypot(X, y))}`, `${num(k)} × ${num(root * root)} × ${y} / ${mid(Math.hypot(X, y))}³ = ${num((k * root * root * y) / Math.hypot(X, y) ** 3)}`] },
      { value: (k * y) / D ** 3, why: "The factor 1 − v² on top is missing.", mistake: "one-part-only", work: [`${num(k)} × ${y} / ${mid(D)}³ = ${num((k * y) / D ** 3)}`] },
      { value: (k * root * root * X) / D ** 3, why: `That is the part along the path. For the sideways part the ${y} belongs on top.`, mistake: "along-across", work: [`${num(k)} × ${num(root * root)} × ${X} / ${mid(D)}³ = ${num((k * root * root * X) / D ** 3)}`] },
      { value: (k * y) / Math.hypot(X, y) ** 3, why: "That is Coulomb's field for a charge at rest.", mistake: "wrong-regime", work: [`${num(k)} × ${y} / ${mid(Math.hypot(X, y))}³ = ${num((k * y) / Math.hypot(X, y) ** 3)}`] },
    ],
    typed: { unit: "field units", hint: "Work out D² = X² + (1 − v²) y² first. Then the sideways part is k (1 − v²) y/D³." },
    solution: [`1 − v² is ${root} × ${root} = ${num(root * root)}.`, `D² = ${X}² + ${num(root * root)} × ${y}² = ${num(X * X)} + ${num(root * root * y * y)} = ${num(D * D, 4)}, so D = ${mid(D)}.`, `Sideways part = k (1 − v²) y/D³ = ${num(k)} × ${num(root * root)} × ${y} / ${mid(D)}³ = ${num(E)}.`],
    sense: `At rest it would be ${num((k * y) / Math.hypot(X, y) ** 3)}. ${E > (k * y) / Math.hypot(X, y) ** 3 ? "Here you are far enough out to the side to have gained." : "Here you are too far ahead or behind to gain."} Ahead and behind give the same.`,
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
      question: `${a} ${what} flies along a straight line at ${v} of light speed, and nothing disturbs it. The news that reaches you now left it ${t} microseconds ago, when it was just passing a ${mark}. From which place on the line does its electric field point, at your place? Say how many meters past the ${mark}. (Light goes 300 m in a microsecond.)`,
      right: { value: way, why: `In ${t} microseconds it goes ${v} × 300 × ${t} = ${num(way)} m. The arrow points from where it is now.` },
      wrong: [
        { value: 0, why: `The news did set out from there. But it also carries the speed, so the arrow already allows for the ${t} microseconds since.`, mistake: "from-old-place", work: ["The news left at the mark, so the arrow points from the mark: 0 m."] },
        { value: light, why: "That is how far the light has gone. The charge is slower.", mistake: "stopped-early", work: [`300 × ${t} = ${num(light)} m`] },
        { value: way / 2, why: "The arrow is not in the middle between the old place and the new one. It hits the present place exactly.", mistake: "from-old-place", work: [`${num(way)} / 2 = ${num(way / 2)} m`] },
      ],
      typed: { unit: "m", hint: "The field is that of a charge that just went on. Where is it by now?" },
      solution: [`The news tells two things: the old place, at the ${mark}, and the old speed, ${v} × 300 = ${num(v * FAR)} m in each microsecond.`, "The field is the one of a charge that went on like that.", `In the ${t} microseconds since then it went ${num(v * FAR)} × ${t} = ${num(way)} m. The arrow points away from there.`],
      sense: "Nothing disturbed this charge, so it really is there now, and the arrow is right.",
      proof: () => { const x = 0.4 * t; return tracedBack((s) => [v * (s + t), 0], x, Math.sqrt(t * t - x * x)) * FAR; },
    };
    return r.chance(0.5) ? withChoices({ ...made, wrong: r.pick([[0, 1], [0, 2], [0, 2], [1, 2]]).map((i) => made.wrong[i]) }) : made;
  }
  const [stop, place] = r.pick([["is stopped by a thick wall", "the wall"], ["gets stuck in a block of lead", "the block"], ["hits a steel plate and stays in it", "the plate"], ["runs into the beam dump of a laboratory and stops at once", "the beam dump"]] as const);
  if (level === 2) {
    const ago = r.pick([2, 3, 4, 5, 6, 7, 8]), need = r.pick([1, 3, 4, 5, 6, 8, 9, 10, 12]), D = need * FAR, late = ago > need, on = v * FAR * ago, before = Math.abs(v * FAR * (need - ago));
    if (ago === need) return null;
    const from = (m: number, side = "beyond") => (m === 0 ? `From ${place} itself` : `From a point ${num(m)} m ${side} ${place}`);
    return {
      question: `${a} ${what} at ${v} of light speed ${stop}. That was ${ago} microseconds ago. You stand ${num(D)} m from ${place}, out to the side. Where does the electric field at your place point away from now? (Light goes 300 m in a microsecond.)`,
      right: { value: late ? 0 : on, text: late ? from(0) : from(on), why: late ? `Light needs ${many(need, "microsecond")} to you, and the stop is ${ago} microseconds old. So the news is here, and the field points from where the charge sits.` : `Light needs ${need} microseconds to you, so you have not heard of the stop. Your field goes on as if the charge had flown another ${num(on)} m.` },
      wrong: [
        late ? { value: on, text: from(on), why: `So it would be if the news were still on its way. But light needed only ${many(need, "microsecond")}, and ${ago} are over.`, mistake: "news-timing", work: [`${v} × 300 × ${ago} = ${num(on)} m beyond`] } : { value: 0, text: from(0), why: `That is where the charge is. But light needs ${need} microseconds from there to you, and only ${ago} are over.`, mistake: "news-timing" },
        { value: -before, text: late ? from(before, "beyond") : from(before, "before"), why: late ? `You counted only the time since the news came in. By then the charge had long been at rest.` : `There it was ${need} microseconds ago. The field goes by news of about that age, but it allows for the speed as well.`, mistake: late ? "news-timing" : "from-old-place", work: [`${ago > need ? `${ago} − ${need}` : `${need} − ${ago}`} = ${many(Math.abs(need - ago), "microsecond")}`, `${v} × 300 × ${Math.abs(need - ago)} = ${num(before)} m`] },
        { value: D, text: from(D), why: "That is your own distance. It says how long the news takes, and not where the arrow points from.", mistake: "stopped-early" },
      ],
      solution: [`First compare two times. The stop was ${ago} microseconds ago. Light needs ${num(D)} / 300 = ${many(need, "microsecond")} to you.`, late ? "So the news of the stop has already gone past you." : "So the news of the stop is still on its way.", ...(late ? [`Your field is now the plain field of a charge at rest in ${place}, and points straight away from it.`] : ["Your field is still the one of a charge that just went on.", `By now that charge would be ${v} × 300 × ${ago} = ${num(on)} m beyond ${place}.`])],
      sense: late ? "Between the two patterns a thin shell went past you, with a flash of radiation in it." : "The field can know only what light has had time to tell. A thin shell with the correction is on its way.",
      proof: () => { const far = tracedBack((s) => (s < -ago ? [v * (s + ago), 0] : [0, 0]), 0, need) * FAR; return Math.abs(far) < 1 ? 0 : far; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const D = r.pick([600, 900, 1200, 1500, 1800, 2400, 3000, 4500]), t = D / FAR, far = v * D;
    return {
      question: `${a} ${what} at ${v} of light speed ${stop}. You stand ${num(D)} m from ${place}, out to the side. For a while your electric field goes on pointing from places farther and farther beyond ${place}, where no charge is. How far beyond has that empty place moved when your field at last turns back to ${place}?`,
      right: { value: far, why: `The news takes ${num(D)} / 300 = ${num(t)} microseconds. In that time the charge would have gone ${v} × 300 × ${num(t)} = ${num(far)} m.` },
      wrong: [
        { value: D, why: "That is how far the news goes in that time. The charge would have been slower than light.", mistake: "stopped-early", work: [`300 × ${num(t)} = ${num(D)} m`] },
        { value: D / v, why: "You divided by the speed. A slower charge must get less far, not farther.", mistake: "upside-down", work: [`${num(D)} / ${v} = ${num(D / v)} m`] },
        { value: 0, why: "That would mean that you hear of the stop at once. Light needs time to get to you.", mistake: "news-timing" },
      ],
      typed: { unit: "m", hint: "How long does the news of the stop need to get to you? How far would the charge have flown in that time?" },
      solution: [`The news of the stop travels at the speed of light and needs ${num(D)} / 300 = ${num(t)} microseconds to you.`, "Until then your field is that of a charge that went on.", `In ${num(t)} microseconds it would have gone ${v} × 300 × ${num(t)} = ${num(far)} m beyond ${place}.`, `Then the shell of the news passes, and the arrow turns to ${place}.`],
      sense: "It is your distance times v, for light and charge had the same time.",
      proof: () => { const track = (s: number): [number, number] => (s < 0 ? [v * s, 0] : [0, 0]); let last = 0; for (let i = 1; i < 400; i++) { const s = (i / 200) * t, at = tracedBack((q) => track(q + s), 0, t) * FAR; if (at > 1) last = at; } return last; },
    };
  }
  if (kind === 1) {
    const [u, root] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const), y = r.pick([3, 4, 6, 7, 8, 9, 12, 14, 15, 21, 24]), back = (u * y) / root, light = y / root;
    return {
      question: `${a} ${what} flies past at ${num(u * 100)}% of light speed, where the root √(1 − v²) is ${root}. At this moment it is exactly beside you, ${y} m away. How far before this point of its path was it when the news set out that reaches you just now?`,
      right: { value: back, why: `The light came ${num(light)} m along a slanted line, and meanwhile the charge went ${u} times as far: ${num(back)} m. The check is ${mid(back)}² + ${y}² = ${mid(light)}².` },
      wrong: [
        { value: u * y, why: `You let the light come straight across, ${y} m. But it set out from farther back and had a longer, slanted way.`, mistake: "one-part-only", work: [`${u} × ${y} = ${num(u * y)} m`] },
        { value: light, why: "That is the way of the light. The charge is slower than that.", mistake: "stopped-early", work: [`${y} / ${root} = ${num(light)} m`] },
        { value: 0, why: "That would be so only if news needed no time. It left the charge when it was still on its way to you.", mistake: "news-timing" },
        { value: y / u, why: "You divided by the speed. A slow charge moves only a little while the light is on its way.", mistake: "upside-down", work: [`${y} / ${u} = ${num(y / u)} m`] },
      ],
      typed: { unit: "m", hint: "Call the way of the light r. In the same time the charge goes v r. These two and the distance beside you make a right triangle." },
      solution: [`Let the light have come the way r. In the same time the charge went v r = ${u} r.`, `The three ways make a right triangle: r² = (${u} r)² + ${y}².`, `So r² (1 − ${num(u * u, 4)}) = ${y * y}, and r = ${y} / ${root} = ${mid(light)} m.`, `The charge was ${u} × ${mid(light)} = ${num(back)} m before this point.`],
      sense: "The news left from there, and yet the arrow at your place points straight away from the charge beside you.",
      proof: () => solve((X) => Math.hypot(X, y) - X / u, 0.001, 100 * y),
    };
  }
  const [ax, b, R] = r.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [12, 9, 15], [9, 12, 15], [15, 8, 17]] as const), X = ax - v * R, share = X / b;
  if (Math.abs(X) < 0.4) return null;
  const say = (n: number) => num(n);
  return {
    question: `The news that reaches you now left ${what === "electron" ? "an" : "a"} ${what} when you were ${ax} m ahead of it along its path and ${b} m out to the side, so ${R} m away. It flew at ${v} of light speed, and went on undisturbed. Count the sideways part of its field at your place as 1. How large is then the part along the path? Forward is plus.`,
    right: { value: share, text: say(share), why: `While the light came ${R} m, the charge went ${num(v * R)} m. Now you are ${ax} − ${num(v * R)} = ${num(X)} m ahead of it, and ${num(X)} / ${b} = ${num(share)}.` },
    wrong: [
      { value: ax / b, text: say(ax / b), why: "That arrow would point away from the old place. The charge has moved on since then, and the field allows for it.", mistake: "from-old-place", work: [`${ax} / ${b} = ${num(ax / b)}`] },
      { value: -share, text: say(-share), why: `The size is right. But you are ${X > 0 ? "ahead of" : "behind"} the charge now, and the field points away from it.`, mistake: "lost-sign", work: [`${num(v * R)} − ${ax} = ${num(-X)}`, `${num(-X)} / ${b} = ${num(-share)}`] },
      { value: (ax - R) / b, text: say((ax - R) / b), why: "You let the charge move as far as the light. It is slower.", mistake: "one-part-only", work: [`${ax} − ${R} = ${num(ax - R)}`, `${num(ax - R)} / ${b} = ${num((ax - R) / b)}`] },
      { value: X, text: say(X), why: `That is your place now, in meters along the path, seen from the charge. Divide it by the ${b} m to the side.`, mistake: "stopped-early", work: [`${ax} − ${num(v * R)} = ${num(X)}`] },
    ],
    solution: [`The light came ${R} m. In the same time the charge went ${v} × ${R} = ${num(v * R)} m.`, `So now you are ${ax} − ${num(v * R)} = ${num(X)} m ahead of it${X < 0 ? ", which means behind it," : ""} and still ${b} m to the side.`, "The field points straight away from the present place, so its two parts are in the same proportion as these two ways.", `Along the path: ${num(X)} / ${b} = ${num(share)} for each 1 to the side.`],
    sense: X > 0 ? "Above zero, so the arrow leans forward, as it should for someone ahead of the charge." : "Below zero, so the arrow leans backward: the charge has already gone past you.",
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
const BEAMS = [["The electron beam in an old television tube", [2, 3, 4, 5], [150, 300, 450, 600]], ["The electron beam in an X-ray tube", [8, 9, 10, 12], [300, 600, 900, 1200, 1500, 1800]], ["A strong proton beam in an accelerator", [6, 9, 12, 15, 18], [300, 600, 900, 1200, 1500, 1800, 3000]], ["The electron beam in a machine for welding", [15, 18, 21], [300, 450, 600, 900, 1200, 1500]], ["A beam of ions in a laboratory", [0.1, 0.2, 0.3, 0.5], [450, 600, 900, 1200, 1500]]] as const;

function makeRings(r: Random, level: Level): Made | null {
  if (level === 1) {
    const [beam, speeds, fields] = r.pick(BEAMS), v = r.pick(speeds), E = r.pick(fields), B = (v * 1e7 * E) / (C * C) * 1e9, ahead = r.chance(0.2);
    if (B < 0.5) return null;
    if (ahead) return {
      question: `A single fast electron flies toward you at ${num(v * 1e7)} m/s. You are straight ahead of it, exactly on its line. There its electric field is ${num(E)} V/m. How strong is its magnetic field at your place?`,
      right: { value: 0, text: "0 nT", why: "Straight ahead E lies along the motion, so v × E is zero. The magnetic rings run around the path, and you are in their middle." },
      wrong: [
        { value: B, text: `${num(B)} nT`, why: "That would be so out to the side, where E is at a right angle to the motion. Ahead of the charge it lies along it.", mistake: "along-across", work: [`${num(v * 1e7)} × ${num(E)} / (9 × 10¹⁶) = ${num(B)} × 10⁻⁹ T`] },
        { value: (E / C) * 1e9, text: `${num((E / C) * 1e9)} nT`, why: "E = c B is for light. This is a flying charge, and you are in front of it.", mistake: "wrong-regime", work: [`${num(E)} / (3 × 10⁸) = ${num((E / C) * 1e9)} × 10⁻⁹ T`] },
      ],
      solution: ["B is (v × E)/c². The cross product counts only the part of E that lies across the motion.", "Straight ahead E points along the motion, so nothing of it lies across.", "B is zero there, however fast the charge is."],
      sense: "Think of the rings around a wire. They have no ring on the wire's own line.",
      proof: () => Math.hypot(...curlAt([1, 0, 0], [1, 0, 0])),
    };
    const made: Made = {
      question: `${beam} flies at ${num(v * 1e7)} m/s. Beside it, at a right angle to the beam, its electric field is ${num(E)} V/m. How strong is its magnetic field there? Take c = 3 × 10⁸ m/s, and give nanotesla, 10⁻⁹ T.`,
      right: { value: B, why: `B = v E/c² = ${num(v * 1e7)} × ${num(E)} / (9 × 10¹⁶) = ${num(B)} × 10⁻⁹ T.` },
      wrong: [
        { value: (E / (v * 1e7)) * 1e9, why: "That is E divided by v, from the rule for a flyer who finds no electric field. Here it is the riders on the beam who find no magnetic one, so B = v E/c².", mistake: "upside-down", work: [`${num(E)} / (${num(v * 1e7)}) = ${num((E / (v * 1e7)) * 1e9)} × 10⁻⁹ T`] },
        { value: (E / C) * 1e9, why: "E = c B is for light. The beam is slower, so its B is weaker than that.", mistake: "wrong-regime", work: [`${num(E)} / (3 × 10⁸) = ${num((E / C) * 1e9)} × 10⁻⁹ T`] },
        { value: 0, why: "Someone who rides along finds no magnetic field. But for you the charges are moving, and moving charge is a current.", mistake: "same-field-for-all" },
      ],
      typed: { unit: "nT", hint: "B = v E/c², since E is at a right angle to the motion." },
      solution: ["For someone who rides along the beam is at rest and has no magnetic field. So for you B = (v × E)/c².", "E is at a right angle to the motion, so the whole of it counts.", `B = ${num(v * 1e7)} × ${num(E)} / (3 × 10⁸)² = ${num(B)} × 10⁻⁹ T, or ${num(B)} nT.`],
      sense: `The Earth's field is about 50,000 nT. ${B < 5000 ? "This is much weaker, as magnetic fields of small beams are." : "This is a strong beam."}`,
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
        question: `${negative ? "An electron" : "A proton"} flies straight ${flight}. At this moment it passes a tiny compass, which sits ${place} its path. Which way does the magnetic field of the ${negative ? "electron" : "proton"} point at the compass?`,
        right: { value: right, text: cap(right), why: `There E points ${e}, ${negative ? "toward the electron" : "away from the proton"}. With your fingers along the motion, ${flight}, curled toward ${e}, your thumb points ${right}.` },
        wrong: [
          { value: other, text: cap(other), why: negative ? "That is right for a positive charge. The field of an electron points toward it, and that turns B around." : "That is E × v. The motion comes first in v × E, and changing places turns the arrow around.", mistake: "lost-sign" },
          { value: e, text: cap(e), why: "That is the way E points. The magnetic field is at a right angle to it.", mistake: "along-across" },
          { value: flight, text: cap(flight), why: "That is the way the charge flies. The magnetic field runs in rings around the path and never along it.", mistake: "along-across" },
        ],
        solution: [`E points ${negative ? "toward a negative charge" : "away from a positive charge"}. At the compass that is ${e}.`, "B points along v × E.", `Fingers along the motion, ${flight}. Curl them toward E, ${e}. The thumb points ${right}.`],
        sense: `The other way to see it: ${negative ? "an electron is a current against its motion" : "a proton is a current along its motion"}, and the rings go around a current as your right fingers go around your thumb.`,
        proof: () => nameOfWay(curlAt([q * d[0], q * d[1], q * d[2]], s)),
      };
    }
    if (kind === 1) {
      const [x, y, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 6, 10], [15, 8, 17], [8, 15, 17]] as const), v = r.pick([0.3, 0.6, 0.9, 1.2, 1.5, 3]), E = r.pick([300, 450, 600, 900, 1500, 3000]), whole = (v * 1e7 * E) / (C * C) * 1e9, B = (whole * y) / c;
      // An ion with one missing electron gives 1,440 V/m at a micrometer, and no ion has lost more than about 90.
      if (E > (90 * 1440) / (c * c)) return null;
      return {
        question: `A heavy ion in a laboratory moves at ${num(v * 1e7)} m/s, slow enough for the plain field of Coulomb. Think of a point ${x} µm ahead of it along its path and ${y} µm out to the side. The electric field there is ${num(E)} V/m. How strong is the magnetic field at this point, in nanotesla (10⁻⁹ T)?`,
        right: { value: B, why: `Only the part of E across the motion counts, ${y}/${c} of it. So B = v E/c² × ${y}/${c} = ${num(B)} nT.` },
        wrong: [
          { value: whole, why: "You took the whole of E. A cross product counts only the part across the motion.", mistake: "one-part-only", work: [`${num(v * 1e7)} × ${num(E)} / (9 × 10¹⁶) = ${num(whole)} × 10⁻⁹ T`] },
          { value: (whole * x) / c, why: `That is the share along the motion. The share across has the ${y} on top.`, mistake: "along-across", work: [`${mid(whole)} × ${x} / ${c} = ${num((whole * x) / c)} nT`] },
          { value: ((E * y) / c / C) * 1e9, why: "E = c B is for light. Here one of the two c is replaced by the speed of the ion.", mistake: "wrong-regime", work: [`${num(E)} × ${y} / ${c} / (3 × 10⁸) = ${num(((E * y) / c / C) * 1e9)} × 10⁻⁹ T`] },
        ],
        typed: { unit: "nT", hint: "E points straight away from the ion. Which share of it lies across the motion?" },
        solution: [`E points straight away from the ion, along a line ${x} ahead and ${y} to the side, √(${x}² + ${y}²) = ${c} long.`, `The part of it across the motion is ${y}/${c} of ${num(E)} V/m, which is ${mid((E * y) / c)} V/m.`, `B = v/c² times that: ${num(v * 1e7)} × ${mid((E * y) / c)} / (9 × 10¹⁶) = ${num(B)} × 10⁻⁹ T.`],
        sense: "The nearer the point lies to the line of flight, the smaller this share, and exactly on the line B is zero.",
        proof: () => { const b = Math.hypot(...curlAt([(v * 1e7) / C, 0, 0], [x, y, 0])), e = 1 / (x * x + y * y); return ((b / e) * E * 1e9) / C; },
      };
    }
    const v1 = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]), v2 = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15]), what = r.pick(["electrons", "protons"]), share = (v1 * v2) / 100;
    return {
      question: `Two ${what} fly in the same direction and are just side by side, ${v1 === v2 ? `both at ${v1}%` : `one at ${v1}% and the other at ${v2}%`} of light speed. At such speeds each has nearly the plain field of Coulomb. The electric force pushes them apart, and the magnetic force pulls them together. How large is the magnetic force, in percent of the electric one?`,
      right: { value: share, why: `B is v₁ E/c² and the force is q v₂ B. So the share is ${num(v1 / 100)} × ${num(v2 / 100)} = ${num(share / 100)}, or ${num(share)}%.` },
      wrong: [
        { value: v1, why: "One speed makes the magnetic field, and the other is needed to feel it. You used only one of them.", mistake: "one-part-only", work: [`v₁/c = ${num(v1 / 100)}, so ${v1}%`] },
        { value: v1 + v2, why: "The two speeds do not add. One is a factor in B, the other a factor in the force.", mistake: "upside-down", work: [`${v1} + ${v2} = ${v1 + v2}%`] },
        { value: 100, why: "Magnetic and electric push match only in the limit of light speed. These two are far below.", mistake: "wrong-regime" },
      ],
      typed: { unit: "%", hint: "First the B of one charge at the place of the other. Then the force q v B on that one." },
      solution: [`The first charge makes at the second an electric field E and a magnetic field B = v₁ E/c².`, "The electric force on the second is q E. The magnetic force on it is q v₂ B = q E × v₁ v₂/c².", `So the magnetic one is v₁ v₂/c² = ${num(v1 / 100)} × ${num(v2 / 100)} = ${num(share / 100)} of the electric one.`, `That is ${num(share)}%.`],
      sense: "Magnetism is a small correction for slow charges. In a wire it wins only because the electric forces of plus and minus cancel.",
      proof: () => { const q = 1.6e-19, d = 1e-6, E = (9e9 * q) / d ** 2, B = (1e-7 * q * ((v1 / 100) * C)) / d ** 2; return (100 * q * ((v2 / 100) * C) * B) / (q * E); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [v, g] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.96, 0.28], [0.866, 0.5], [0.98, 0.2], [0.995, 0.1]] as const), F = r.pick([10, 20, 25, 40, 50, 80, 100, 120, 200, 230]), what = r.pick(["protons", "electrons", "ions of the same kind"]), vv = round(1 - g * g, 4);
    return {
      question: `Two ${what} fly side by side, both at ${num(v * 100)}% of light speed, where the root √(1 − v²) is ${g}. For someone who rides along they are at rest and push each other apart with ${F} pN. You stand in the laboratory. How large is the whole force that you find on each of them?`,
      right: { value: F * g, why: `For you the electric push is stronger, ${F} / ${g} = ${num(F / g)} pN. But there is also a magnetic pull of v² times that. What is left is ${F} × ${g} = ${num(F * g)} pN.` },
      wrong: [
        { value: F / g, why: "That is the electric push alone. For you both charges move, so there is a magnetic force too, and it pulls them together.", mistake: "one-part-only", work: [`${F} / ${g} = ${num(F / g)} pN`] },
        { value: F, why: "Forces are not the same for everyone. You have a stronger E than the rider, and a B that the rider does not have.", mistake: "same-field-for-all" },
        { value: (F / g) * (1 + vv), why: "You added the magnetic force. Two charges that fly the same way pull on each other magnetically, like two wires with currents in the same direction.", mistake: "lost-sign", work: [`${mid(F / g)} × (1 + ${vv}) = ${num((F / g) * (1 + vv))} pN`] },
        { value: F * g * g, why: "You took the magnetic pull into account, but not that E is stronger at the side of a fast charge.", mistake: "one-part-only", work: [`${F} × (1 − ${vv}) = ${num(F * g * g)} pN`] },
      ],
      typed: { unit: "pN", hint: "Two forces act on each charge. E at the side of a fast charge is stronger by 1 over the root, and B = v E/c²." },
      solution: [`Each charge is out to the side of the other, so for you E is stronger than at rest: the electric push is ${F} / ${g} = ${mid(F / g)} pN.`, `With c = 1, B is v E, and the force from it is v B = v² E. It pulls inward and takes away the part v² = 1 − ${g}² = ${vv}.`, `What is left is ${mid(F / g)} × (1 − ${vv}) = ${mid(F / g)} × ${num(g * g)}.`, `One root cancels: ${F} × ${g} = ${num(F * g)} pN.`],
      sense: "At nearly the speed of light almost nothing is left. That is why a beam of equal charges does not burst apart at once.",
      // Another way: no fields at all. The sideways momentum is the same for both, but by your clock it takes longer to build up.
      proof: () => { const momentum = F * 1, seconds = 1 / Math.sqrt(1 - (1 - g * g)); return momentum / seconds; },
    };
  }
  if (kind === 1) {
    const v1 = r.pick([5, 8, 10, 12, 15, 20]), v2 = r.pick([5, 8, 10, 12, 15, 20]), d = r.pick([1, 2, 3, 4, 5]), F = round(230 / (d * d), 3), miss = (F * v1 * v2) / 1e4;
    return {
      question: `Electron 1 flies along a line at ${v1}% of light speed. Straight ahead of it, ${d} nm away, electron 2 is just crossing that line at a right angle, at ${v2}% of light speed. The electric push on each is about ${num(F)} pN. How large is the magnetic force on one of them for which there is no equal push back on the other?`,
      right: { value: miss, why: `Electron 1 is beside electron 2 and feels its B, with ${num(v1 / 100)} × ${num(v2 / 100)} of the electric push. Electron 2 is straight ahead of 1, where there is no B.` },
      wrong: [
        { value: 0, why: "You trusted that every push has an equal push back. Between two charges alone that is not so. The field takes up the rest.", mistake: "only-the-particles" },
        { value: (F * v1) / 100, why: "Both speeds are needed: the one of electron 2 to make B, and the one of electron 1 to feel it.", mistake: "one-part-only", work: [`${num(F)} × ${num(v1 / 100)} = ${num((F * v1) / 100)} pN`] },
        { value: (F * v2) / 100, why: "Both speeds are needed: the one of electron 2 to make B, and the one of electron 1 to feel it.", mistake: "one-part-only", work: [`${num(F)} × ${num(v2 / 100)} = ${num((F * v2) / 100)} pN`] },
        { value: F, why: "That is the electric push, and it has its partner on the other electron, at least very nearly.", mistake: "stopped-early" },
      ],
      typed: { unit: "pN", hint: "Which of the two lies beside the path of the other, and which straight ahead?" },
      solution: ["Electron 2 is straight ahead of electron 1. There electron 1 makes no magnetic field, so electron 2 feels only the electric push.", "Electron 1 lies at a right angle to the path of electron 2. There B = v₂ E/c² is at its strongest.", `Electron 1 moves, so it feels q v₁ B, which is v₁ v₂/c² = ${num(v1 / 100)} × ${num(v2 / 100)} = ${num((v1 * v2) / 1e4)} of the electric push.`, `${num(F)} × ${num((v1 * v2) / 1e4)} = ${num(miss)} pN, across the line. Nothing matches it on electron 2.`],
      sense: `So the two electrons together gain ${num(miss)} × 10⁻¹² kg·m/s of momentum in each second. The field between them loses just as much.`,
      proof: () => { const b1at2 = Math.hypot(...curlAt([v1 / 100, 0, 0], [d, 0, 0])), b2at1 = Math.hypot(...curlAt([0, v2 / 100, 0], [-d, 0, 0])); return Math.abs((v1 / 100) * b2at1 - (v2 / 100) * b1at2) * d * d * F; },
    };
  }
  const n = r.pick([1, 2, 3, 4, 5, 6, 8]), cm = r.pick([1, 2, 3, 4, 5, 6, 8]), [v, share] = r.pick([[C, "almost the speed of light"], [C / 2, "half the speed of light"], [C / 5, "a fifth of the speed of light"]] as const), I = n * 1e11 * 1.6e-19 * v, B = (2e-7 * I * 1e6) / (cm / 100);
  return {
    question: `In a long thin beam there are ${n} × 10¹¹ protons in each meter, each with 1.6 × 10⁻¹⁹ C, and they fly at ${share}. How strong is the magnetic field ${cm} cm beside the beam, in µT? Beside a long wire B is 2 × 10⁻⁷ × current / distance, and c is 3 × 10⁸ m/s.`,
    right: { value: B, why: `In each second a piece of beam as long as the speed goes by. That is a current of ${num(I)} A, and 2 × 10⁻⁷ × ${num(I)} / ${num(cm / 100)} = ${num(B)} × 10⁻⁶ T.` },
    wrong: [
      { value: B / (cm / 100), why: "You divided by the square of the distance, as for a single charge. The field of a long line falls off more slowly.", mistake: "wrong-power", work: [`2 × 10⁻⁷ × ${num(I)} / ${num(cm / 100)}² = ${num(B / (cm / 100))} × 10⁻⁶ T`] },
      ...(v === C ? [{ value: 0, why: "That is what someone finds who rides along. For you the protons move, and that is a current.", mistake: "same-field-for-all" }] : [{ value: (B * C) / v, why: `You let the protons fly at the full speed of light. They go at ${share}.`, mistake: "one-part-only", work: [`${n} × 10¹¹ × 1.6 × 10⁻¹⁹ × 3 × 10⁸ = ${num((I * C) / v)} A`] }]),
    ],
    typed: { unit: "µT", hint: "How much charge goes by in one second? That is the current." },
    solution: [`One meter of beam holds ${n} × 10¹¹ × 1.6 × 10⁻¹⁹ = ${num(n * 1.6e-8)} C.`, `In one second ${num(v)} meters of beam go by, so the current is ${num(n * 1.6e-8)} × ${num(v)} = ${num(I)} A.`, `Beside a long wire, and a beam is no different, B = 2 × 10⁻⁷ × ${num(I)} / ${num(cm / 100)} = ${num(B)} × 10⁻⁶ T.`],
    sense: "The Earth's field is about 50 µT. The rings of the single protons add up to the rings around a wire.",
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
        question: `${who} writes a story about a world with ${space}, and time. How many numbers describe the electric and magnetic field at one point there?`,
        right: n === 1 ? ["1: 1 for E and none for B", "The labels are t and x, and they make just one pair, tx. A pair without t would need two directions of space."] : [`${all}: ${n} for E and ${b} for B`, `Time makes a pair with each of the ${n} directions, and that is E. The ${n} directions make ${b} pairs among themselves, and that is B.`],
        wrong: [
          [`${2 * n}: ${n} for E and ${n} for B`, `You gave B one number for each direction, as E has. But B counts pairs of directions, and here there ${b === 0 ? "are none" : `are ${b}`}.`, "b-is-an-arrow"],
          [`${table}: one for each two labels`, `So many places are in the table. But the same label twice gives zero, and swapping two labels only changes the sign.`, "stopped-early", [`${n + 1} × ${n + 1} = ${table}`]],
        ],
        solution: [`Write down all labels: t and ${n === 1 ? "x" : `the ${n} directions of space`}.`, `Pairs with t: ${n}. Those are the parts of E.`, `Pairs without t: ${n} × ${n - 1} / 2 = ${b}. Those are the parts of B.`, `Together: ${all}.`],
        sense: "In our world the same count gives 3 for E and 3 for B. That the two are equal is luck.",
        because: `Take the whole table of ${table} numbers, take away the ${n + 1} zeros on its diagonal, and halve the rest, because each pair stands there twice: ${all} are left.`,
      };
    },
    (r) => {
      const c = r.pick(["x", "y", "z"]), p = PAIR[c], [a, b] = p, back = r.chance(0.5);
      return back ? {
        question: `The pair of labels ${p} has no t in it. Which part of the fields does it hold?`,
        right: [`B_${c}`, `Without t it is magnetic, and the arrow is drawn along the direction that the pair leaves out, ${c}.`],
        wrong: [[`E_${c}`, "The electric parts are the pairs with t.", "b-is-an-arrow"], [`B_${a} and B_${b}, half and half`, "It is one single number. It belongs to the pair, and not to its two members.", "b-is-an-arrow"]],
        solution: ["A pair without t belongs to B, and one with t to E.", `Which of the three? The one that is missing in the pair: ${c}.`, `So ${p} holds B_${c}.`],
        sense: `B_${c} is made of the slope of A_${b} along ${a} and the slope of A_${a} along ${b}. Both letters ${a} and ${b} are in it, and ${c} is not.`,
        because: `Someone who flies along ${c} finds B_${c} unchanged. That fits only a pair in which neither t nor ${c} stands.`,
      } : {
        question: `Which pair of labels does B_${c} belong to?`,
        right: [p, `It is made of the slope of A_${b} along ${a}, minus the slope of A_${a} along ${b}.`],
        wrong: [[`t${c}`, `That pair holds the slope of φ along ${c} and the change of A_${c} in time. It is E_${c}.`, "b-is-an-arrow"], [`${c}${c}`, "The same label twice gives zero. The two pieces are then the same.", "b-is-an-arrow"]],
        solution: [`B_${c} is the ${c} part of the curl of A.`, `It tells how much A circles in the flat sheet of ${a} and ${b}.`, `So its pair is ${p}, the one that leaves out ${c}.`],
        sense: "The name of a part of B is the direction that is not in its pair.",
        because: `Turn a wheel that lies flat in the sheet of ${a} and ${b}, and its axle sticks out along ${c}. The name follows the axle, the turning is in the sheet.`,
      };
    },
    (r) => {
      const c = r.pick(["x", "y", "z"]), [a, b] = r.chance(0.5) ? PAIR[c] : ["t", c], n = r.not(-9, 9, [0]);
      return {
        question: `At some place F_${a}${b} is ${num(n)}. How large is F_${b}${a} there?`,
        right: [num(-n), "Swap the two labels, and the two pieces change places. One of them has a minus sign, so the whole turns its sign around."],
        wrong: [[num(n), "The two pieces do not add. They stand there with opposite signs, so the order counts.", "lost-sign"], ["0", "Zero comes out when both labels are the same.", "stopped-early"], ["It can be any number", "Then the field would need twice as many numbers. But the two places are made of the same two pieces.", "one-part-only"]],
        solution: [`F_${a}${b} is ∇_${a} A_${b} − ∇_${b} A_${a}.`, `F_${b}${a} is ∇_${b} A_${a} − ∇_${a} A_${b}.`, `The same two pieces, taken the other way around. So it is ${num(-n)}.`],
        sense: "That is why half of the table tells you nothing new.",
        because: "Add the two lines, and every piece meets itself with the opposite sign. So the sum of the two is zero.",
      };
    },
    (r) => {
      const c = r.pick(["x", "y", "z"]), time = r.chance(0.5);
      return {
        question: time ? `The change of A_${c} in time belongs to one of the pairs of labels. Which field is that?` : `The slope of the voltage φ along ${c} belongs to one of the pairs of labels. Which field is that?`,
        right: [`E_${c}`, time ? `"In time" is the label t, and A_${c} brings the label ${c}. The pair is t${c}.` : `φ is the t part of its package, and the slope brings the label ${c}. The pair is t${c}.`],
        wrong: [[`B_${c}`, `B has no t in its pairs. B_${c} is made of slopes of A along the two other directions.`, "b-is-an-arrow"], ["None, it is not a field", "It is not yet the whole of one, that is true. But together with the second piece of its pair it is.", "one-part-only"]],
        solution: [time ? `A change in time has the label t, and A_${c} has the label ${c}.` : `A slope along ${c} has the label ${c}, and φ is A_t, with the label t.`, `So the pair is t${c}. Pairs with t are electric.`, `Together with the ${time ? `slope of φ along ${c}` : `change of A_${c} in time`} it makes E_${c}.`],
        sense: "It is the old formula E = −∇φ − ∂A/∂t, read with labels.",
        because: "Its unit tells the same. φ in volts, per meter, is volts per meter, and so is the change of A in each second. That is the unit of E.",
      };
    },
  ],
  2: [
    (r) => {
      const m = r.pick(["x", "y", "z"]), [a, b] = "xyz".replace(m, "");
      return {
        question: `You fly along ${m}. Which of the six parts of E and B are the same for you as for someone at rest?`,
        right: [`E_${m} and B_${m}`, `B_${m} has neither t nor ${m} in its pair. E_${m} has both, and there the mixing cancels itself.`],
        wrong: [[`E_${a}, E_${b}, B_${a} and B_${b}`, "It is the other way around. The parts across the motion mix with each other.", "along-across"], [`Only E_${m}`, `B_${m} stays as well. Its pair ${PAIR[m]} has neither of the two labels that mix.`, "one-part-only"], ["None, since all of them mix", "Only t and the direction of the motion mix. A pair without them has nothing to mix with.", "one-part-only"]],
        solution: [`Flying along ${m} mixes the labels t and ${m}. The labels ${a} and ${b} stay.`, `The pair ${PAIR[m]} has none of the mixing labels, so B_${m} stays.`, `The pair t${m} has both. Written out, tt and ${m}${m} are zero, and the rest is the old t${m} again. So E_${m} stays too.`],
        sense: "The parts along the motion stay. It is worth keeping this as a rule.",
        because: "Think of a capacitor that is flown through from plate to plate. Its gap gets shorter, but the charge on each square meter stays, and with it the field along the motion.",
      };
    },
    (r) => {
      const m = r.pick(["x", "y", "z"]), c = r.pick("xyz".replace(m, "").split("")), o = third(m, c), electric = r.chance(0.5), [F, G] = electric ? ["E", "B"] : ["B", "E"], pair = electric ? `t${c}` : PAIR[c], into = electric ? PAIR[o] : `t${o}`;
      return {
        question: `Someone flies along ${m}. Part of what this flyer finds as ${F}_${c} comes from the ${electric ? "magnetic" : "electric"} field of someone at rest. From which part of it?`,
        right: [`From ${G}_${o}`, `Its pair is ${pair}. The motion turns ${electric ? "t" : m} into some ${electric ? m : "t"}, and that makes the pair ${into}, up to a sign.`],
        wrong: [[`From ${G}_${c}`, `E and B do not mix part for part with the same name. The names of B are not the letters in its pairs.`, "b-is-an-arrow"], [`From ${G}_${m}`, "The part along the motion stays by itself and mixes with nothing.", "along-across"]],
        solution: [`${F}_${c} belongs to the pair ${pair}.`, `Flying along ${m} mixes t and ${m}. In this pair ${electric ? `t brings some ${m} along` : `${m} brings some t along`}.`, `So the pair ${into} turns up (perhaps with its labels swapped), and that is ${G}_${o}.`],
        sense: `The motion, ${F}_${c} and ${G}_${o} are along ${m}, ${c} and ${o}: all three at right angles, as in a cross product.`,
        because: `The term is ${electric ? "v × B" : "v × E"}. With v along ${m} its part along ${c} can only come from an arrow along ${o}.`,
      };
    },
    (r) => {
      const [n, count] = r.pick([[4, 6], [5, 10], [2, 1]] as const), what = r.pick(["a spinning top", "a turning wheel", "a dancer who spins around"]);
      return {
        question: `A turning is described by pairs of directions, just like B. How many numbers does it take to say how ${what} turns in a space with ${n} directions?`,
        right: [n === 2 ? "One" : String(count), n === 2 ? "There is only the pair xy. A thing in a flat world can turn one way or the other, and that is all." : `${n} directions make ${n} × ${n - 1} / 2 = ${count} pairs, and in each of them something can turn.`],
        wrong: [[n === 2 ? "Two" : String(n), "That is one for each direction. But a turning goes from one direction toward another, so it needs two of them.", "b-is-an-arrow"], [n === 2 ? "None, since there is no axis" : "3, as for us", n === 2 ? "There is no direction left for an axis, that is true. But a coin on a table can turn without one." : "Three is the number of pairs that three directions make. With more directions there are more pairs.", n === 2 ? "b-is-an-arrow" : "wrong-regime"]],
        solution: ["To turn means to go from one direction toward another. So every turning belongs to a pair of directions.", `Count the pairs of ${n}: ${n} × ${n - 1} / 2 = ${count}.`, `It takes ${count === 1 ? "one number" : `${count} numbers`}.`],
        sense: "With three directions there are three pairs, and only therefore can we use an axis, an arrow, to describe a turning.",
        because: n === 2 ? "Try it with a coin on a table. Clockwise or not, and how fast: one number with a sign says it all." : "List them: the first direction with each of the others, then the second with each that is left, and so on, until none is left.",
      };
    },
    (r) => {
      const [m, c] = r.pick([["x", "y"], ["y", "x"]] as const), who = r.pick(["A beetle", "A tiny robot", "An ant"]);
      return {
        question: `In a flat world there are only the directions x and y, and B is one single number, without a direction. ${who} there runs along ${m} through a place where someone at rest finds only B. What does the runner find besides it?`,
        right: [`An electric field along ${c}`, `B is the pair xy. Running along ${m} turns the ${m} in it into some t, and the pair t${c} is E_${c}.`],
        wrong: [[`An electric field along ${m}, the way it runs`, `That would be the pair t${m}. It mixes only with itself.`, "along-across"], ["Nothing, since B has no direction to be crossed there", "The motion still mixes the labels. A single number is enough for that.", "b-is-an-arrow"], ["Nothing, a field is a field", "E and B are parts of one thing. Which part you find depends on how you move.", "same-field-for-all"]],
        solution: ["In this world the pairs are tx, ty and xy. The first two are E, and xy is B.", `Running along ${m} mixes t and ${m}.`, `So xy brings along some t${c}. That is an electric field along ${c}, across the way.`],
        sense: "It is the same as for us. Running through a magnetic field gives an electric one at a right angle to the motion.",
        because: `A charge that runs along with it must curve sideways, because B bends its path. For the runner this charge is at rest, and only an electric field across the way can push it.`,
      };
    },
    {
      question: "We draw both a torque and a magnetic field as an arrow. Why does that work in our world?",
      right: ["Because three directions make just three pairs", "Both are really numbers that belong to pairs. Each pair leaves out one direction, and the arrow is drawn along it. That needs as many pairs as directions."],
      wrong: [["Because both really point along a direction", "Look for that direction in a turning wheel: every bit of the wheel moves in the flat sheet, and nothing moves along the axle.", "b-is-an-arrow"], ["Because every quantity in physics is an arrow or a plain number", "There are more kinds. A package with two labels is one of them.", "b-is-an-arrow"]],
      solution: ["A torque x F_y − y F_x has two letters in it, x and y. So has B_z.", "With the directions x, y and z there are the pairs yz, zx and xy: just three.", "Each leaves out one direction, so an arrow with three parts can hold them all."],
      sense: "In a flat world a torque is one plain number, and nobody there would think of an arrow.",
      because: "Try it with four directions. There would be six pairs, and no arrow with four parts could hold six numbers.",
    },
  ],
  3: [
    (r) => {
      const m = r.pick(["x", "y", "z"]), E = r.int(2, 9), v = r.pick(["0.6", "0.8", "0.9"]);
      return {
        question: `You fly along ${m} at ${v} of light speed through a field with E_${m} = ${E}. In the pair t${m} both labels mix. Why is your E_${m} still ${E}?`,
        right: [`Because the two mixings of t and ${m} undo each other in it`, `tt and ${m}${m} are zero, and ${m}t is minus t${m}. On top (1 − v²) t${m} is left, and below the line there are two roots, which are also 1 − v².`],
        wrong: [["Because the root is so close to 1 that nothing can be seen", `At ${v} of light speed the root is far from 1. The part stays exactly the same, at every speed.`, "wrong-regime"], [`Because a label ${m} does not mix when you fly along ${m}`, `Just the other way around: t and ${m} are the two labels that do mix.`, "along-across"], ["Because it is part of the electric field, and that is the same for everyone", "The parts of E across the motion do change. Only the one along it stays.", "same-field-for-all"]],
        solution: [`New t${m} is (t − v ${m})(${m} − v t)/(1 − v²).`, `Multiply it out: t${m} − v tt − v ${m}${m} + v² ${m}t.`, `The same label twice is zero, and ${m}t = −t${m}. So t${m} − v² t${m} = (1 − v²) t${m} is left.`, `Divide by 1 − v², and it is the old t${m}. So E_${m} is still ${E}.`],
        sense: "Fly through a capacitor from plate to plate, and you find the same field as before.",
        because: "E_" + m + " = " + E + " stands alone in both numbers that all agree on. If it changed, E² − c² B² of a field that lies only along " + m + " would change with it.",
      };
    },
    (r) => {
      const [n, world] = r.pick([[3, "a flat world, with t, x and y"], [4, "our world, with t, x, y and z"], [5, "a world with t and four directions of space"]] as const), right = (n * (n + 1)) / 2, few = (n * (n - 1)) / 2;
      return {
        question: `Imagine another kind of table with two labels in ${world}. This one does not change at all when the labels are swapped. How many different numbers does it hold?`,
        right: [String(right), `${n} with the same label twice, and ${few} for the pairs of different labels.`],
        wrong: [[String(few), "That is the count for the field, where the same label twice gives zero. Here nothing forces those places to be zero.", "one-part-only", [`${n} × ${n - 1} / 2 = ${few}`]], [String(n * n), "Swapped labels give the same number again, so half of the pairs are nothing new.", "stopped-early", [`${n} × ${n} = ${n * n}`]]],
        solution: [`The table has ${n} × ${n} = ${n * n} places.`, `${n} of them have the same label twice. In the field these had to be zero, since they are their own opposites. Here they may be any number.`, `The other ${n * n - n} come in equal twos, which makes ${few} different numbers.`, `${n} + ${few} = ${right}.`],
        sense: "Such tables exist. One of them, with energy and momentum in it, comes in the lesson on tensors.",
        because: `Any table can be split into a part that keeps its sign and a part that turns it. The second has ${few}, so of the ${n * n} there are ${right} left for the first.`,
      };
    },
    (r) => {
      const m = r.pick(["x", "y", "z"]), c = r.pick("xyz".replace(m, "").split("")), with_t = r.chance(0.5), old = with_t ? `t${c}` : `${m}${c}`, new_ = with_t ? `${m}${c}` : `t${c}`, o = third(m, c);
      return {
        question: `Someone flies along ${m}. You want this flyer's pair ${old}. Which of your pairs do you need for it?`,
        right: [`${old} and ${new_}`, `Only t and ${m} mix. The label ${with_t ? "t" : m} brings some ${with_t ? m : "t"} along, and ${c} stays as it is.`],
        wrong: [[`${old} and t${m}`, `The ${c} stays in every piece, because ${c} does not mix. In t${m} it is gone.`, "one-part-only"], [`${old} alone`, `The pair has one of the two mixing labels in it, so it cannot stay as it is.`, "same-field-for-all"], [`${old} and ${c}${o}`, `Neither ${c} nor ${o} is a label that mixes when you fly along ${m}.`, "along-across"]],
        solution: [`Flying along ${m} mixes t with ${m} and leaves the other labels alone.`, `In ${old} the ${with_t ? "t" : m} turns into ${with_t ? `t − v ${m}` : `${m} − v t`}, divided by the root. The ${c} stays.`, `So the new ${old} is (${old} − v ${new_})/√(1 − v²).`],
        sense: `One of the two pairs has t in it and the other has not. So this is a place where E_${c} and B_${o} mix.`,
        because: `In arrows, E and v × B belong together, and also B and v × E. Along ${m} that couples E_${c} with B_${o}, and those are just these two pairs.`,
      };
    },
    {
      question: "Someone suggests: E could be the space part of a four-vector, and we only have to find its time part. What speaks against it?",
      right: ["In motion E mixes with B, which has three numbers", "A four-vector has one time part that everything mixes with. Here the partner is a second set of three."],
      wrong: [["Nothing, for its time part is the voltage φ", "φ is the time part of A, in quite another package. When you move, E does not turn into φ.", "stopped-early"], ["E is the same for everyone, so it needs no partner", "E does change when you move. Just what comes in then is the question.", "same-field-for-all"]],
      solution: ["In a four-vector the part along the motion mixes with the time part, and the parts across stay.", "With E it is the other way around: the part along the motion stays, and those across change.", "And what mixes in is v × B, three numbers and not one.", "So E and B together are a package of another kind, with two labels."],
      sense: "Six numbers are too many for one four-vector and too few for two.",
      because: "Test it on a capacitor that you fly along. Its field gets stronger across the motion. The space part of a four-vector across the motion never changes.",
    },
    (r) => {
      const thing = r.pick(["a charge", "an electron", "a proton", "an ion"]);
      return {
        question: `The law of motion has four parts. The one for the energy of ${thing} has t for its free label. Why is there no B in it?`,
        right: ["Because all its pairs have a t, and those of B have none", "The free label is t, so only F_tt, F_tx, F_ty and F_tz can appear. The first is zero and the others are E."],
        wrong: [["Because B is divided by c², which makes it too small to count", "Then it would be small but not zero. It is missing exactly, at every speed.", "wrong-regime"], ["Because the magnetic field was left out to make it easy", "Nothing was left out. All 16 places of the table are in the law. For this part four of them are used.", "one-part-only"]],
        solution: ["The law is: change of p_μ = q u_ν F_μν. For the energy put t in the place of μ.", "Then the fields in it are F_tt, F_tx, F_ty and F_tz.", "The same label twice is zero. The other three are the parts of E, up to a sign.", "So the energy changes only through E. The magnetic pairs xy, yz and zx have no t and cannot appear."],
        sense: "It fits what we know: the magnetic force is always across the motion, and such a force does no work.",
        because: "The other three parts of the law have x, y or z as the free label, and there pairs like xy do turn up. That is where the magnetic force has its place.",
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
      const B = r.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5]), v = r.pick([2, 3, 5, 8, 10, 12, 15, 20, 30]), thing = r.pick(["a tiny charged ball that hangs still on a thread", "a charged speck of dust that lies on the table", "a drop of salt water that lies still on a plate"]);
      return {
        question: `${who} moves a strong magnet at ${v} m/s past ${thing}. At the place of the charge the field of the magnet is ${B} T, at a right angle to the motion. Is there an electric field at that place, and how strong is it?`,
        right: { value: v * B, text: `${num(v * B)} V/m`, why: `Someone on the magnet finds no E. So you find E = −v × B, which is ${v} × ${B} = ${num(v * B)} V/m in size.` },
        wrong: [
          { value: 0, text: "0 V/m, there is only a magnet here", why: "On the magnet there is no electric field. But you see the magnet move, and for you there is one. It pushes even a charge at rest.", mistake: "same-field-for-all" },
          { value: v / B, text: `${num(v / B)} V/m`, why: "You divided. A stronger magnet must give a stronger field, not a weaker one.", mistake: "upside-down", work: [`${v} / ${B} = ${num(v / B)}`] },
          { value: C * B, text: `${num(C * B)} V/m`, why: "E = c B is for light. A magnet that moves past slowly gives only v times B.", mistake: "wrong-regime", work: [`3 × 10⁸ × ${B} = ${num(C * B)}`] },
        ],
        solution: ["Ride on the magnet. There is a magnetic field and no electric one.", "So for you, who see the magnet fly past, E + v × B has to be zero, and E = −v × B.", `Its size is ${v} × ${B} = ${num(v * B)} V/m, at a right angle to the motion and to B.`],
        sense: "Ride with the magnet once more: from there the charge comes flying at the same speed, and is pushed by q v B. It is the same push.",
        proof: () => sweep(() => B, 0, v, 1),
      };
    }
    const [thing, along, lengths, speeds] = r.pick(CUTTERS), L = r.pick(lengths), v = r.pick(speeds), B = r.pick([20, 30, 40, 45, 50, 60]), volts = v * B * 1e-6 * L, big = volts >= 0.1, k = big ? 1 : 1000, unit = big ? "V" : "mV", U = volts * k, field = v * B * 1e-6;
    if (r.chance(0.3)) return {
      question: `${thing} moves level at ${v} m/s. An instrument on board finds ${num(U)} ${unit} ${along}, over ${L} m. How strong is the upright part of the magnetic field there, in µT?`,
      right: { value: B, why: `The voltage is v B L, so B = ${num(volts)} / (${v} × ${L}) = ${num(volts / v / L)} T, which is ${B} µT.` },
      wrong: [
        { value: (volts / v) * 1e6, why: `The length is missing. The voltage belongs to ${L} m, not to one meter.`, mistake: "one-part-only", work: [`${num(volts)} / ${v} = ${num(volts / v)} T`] },
        { value: (volts / L) * 1e6, why: "That is the electric field on board, in millionths of a volt per meter. Divide it by the speed to get B.", mistake: "stopped-early", work: [`${num(volts)} / ${L} = ${num(volts / L)} V/m`] },
        { value: (volts / L / C) * 1e6, why: `E = c B is for light. Here the speed is ${v} m/s.`, mistake: "wrong-regime", work: [`${num(volts / L)} / (3 × 10⁸) = ${num(volts / L / C)} T`] },
      ],
      typed: { unit: "µT", hint: "On board the electric field is v B, and the voltage is that field times the length." },
      solution: [`On board there is an electric field E = v B. Over ${L} m it makes the voltage v B L.`, `So E = ${num(volts)} / ${L} = ${num(volts / L)} V/m.`, `B = E / v = ${num(volts / L)} / ${v} = ${num(volts / L / v)} T, or ${B} µT.`],
      sense: "The Earth's field is between 25 and 65 µT, and its upright part is at most that.",
      proof: () => solve((q) => sweep(() => q * 1e-6, 0, v, L) - volts, 0.1, 1000),
    };
    const made: Made = {
      question: `${thing} moves level at ${v} m/s. The upright part of the Earth's field is ${B} µT there. How large is the voltage ${along}, over ${L} m?`,
      right: { value: U, why: `On board there is an electric field v B = ${v} × ${B} × 10⁻⁶ = ${num(field)} V/m, and over ${L} m that makes ${num(U)} ${unit}.` },
      wrong: [
        { value: field * k, why: `That is the voltage over one meter. The way is ${L} m long.`, mistake: "stopped-early", work: [`${v} × ${B} × 10⁻⁶ = ${num(field)} V/m`] },
        { value: 0, why: "For someone on the ground there is only a magnetic field. On board there is an electric one as well.", mistake: "same-field-for-all" },
        { value: ((B * 1e-6 * L) / v) * k, why: "You divided by the speed. Going faster has to give more voltage, not less.", mistake: "upside-down", work: [`${B} × 10⁻⁶ × ${L} / ${v} = ${num((B * 1e-6 * L) / v)} V`] },
      ],
      typed: { unit, hint: "First the electric field on board, v times B. Then multiply by the length." },
      solution: [`Moving through B at a right angle, one finds on board an electric field E = v B = ${v} × ${B} × 10⁻⁶ = ${num(field)} V/m.`, "At this speed the root in the rule is as good as 1.", `Over ${L} m that makes ${num(field)} × ${L} = ${num(volts)} V${big ? "" : `, or ${num(U)} mV`}.`],
      sense: big ? "Less than a small battery gives, though the thing is so fast. The Earth's field is weak." : "Far too little for anyone on board to notice.",
      proof: () => sweep(() => B * 1e-6, 0, v, L) * k,
    };
    return r.chance(0.3) ? withChoices(made) : made;
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [what, wide, field, speeds, unit] = r.pick([["Blood flows through an artery", [4, 5, 6, 8, 20, 25], [20, 30, 50, 100], [0.1, 0.2, 0.3, 0.4, 0.5], "µV"], ["Water flows through a pipe", [50, 80, 100, 150, 200], [5, 8, 10, 20], [0.5, 1, 1.5, 2, 2.5, 3], "mV"], ["Milk flows through a dairy pipe", [25, 40, 50], [10, 20, 50], [0.5, 1, 1.2, 1.5], "mV"]] as const), d = r.pick(wide), B = r.pick(field), v = r.pick(speeds), k = unit === "mV" ? 1e3 : 1e6, U = v * B * 1e-3 * d * 1e-3 * k;
      return {
        question: `${what} that is ${d} mm wide. A magnetic field of ${B} mT goes straight across it, at a right angle to the flow. Two contacts sit on opposite walls, so that the line between them is at a right angle to both. They find a voltage of ${num(U)} ${unit}. How fast is the flow?`,
        right: { value: v, why: `In the moving liquid E = v B, and the voltage is v B d. So v = ${num(U / k)} / (${num(B / 1e3)} × ${num(d / 1e3)}) = ${v} m/s.` },
        wrong: [
          { value: U / k / (B / 1e3), why: `You left out the width. The voltage belongs to ${d} mm and not to a whole meter.`, mistake: "one-part-only", work: [`${num(U / k)} / ${num(B / 1e3)} = ${num(U / k / (B / 1e3))}`] },
          { value: 1 / v, why: "Turned over. A faster flow must give more voltage, so the voltage belongs on top.", mistake: "upside-down", work: [`${num(B / 1e3)} × ${num(d / 1e3)} / (${num(U / k)}) = ${num(1 / v)}`] },
          { value: v * 2, why: `You took half the width, from the middle to the wall. The contacts sit on both walls, so the whole ${d} mm counts.`, mistake: "one-part-only", work: [`${num(U / k)} / (${num(B / 1e3)} × ${num(d / 2e3)}) = ${num(2 * v)}`] },
        ],
        typed: { unit: "m/s", hint: "In the moving liquid there is an electric field v B. The voltage is that field times the width." },
        solution: ["The charges in the liquid move through B, so for them there is an electric field E = v B across the pipe.", `Over the width d it makes the voltage U = v B d.`, `So v = U/(B d) = ${num(U / k)} V / (${num(B / 1e3)} T × ${num(d / 1e3)} m) = ${v} m/s.`],
        sense: unit === "µV" ? "Blood in a large artery goes at some tenths of a meter a second. Doctors do measure it in this way." : "A brisk but normal flow. The meter has no moving parts, so nothing can clog.",
        proof: () => solve((q) => sweep(() => B / 1e3, 0, q, d / 1e3) - U / k, 0.001, 100),
      };
    }
    if (kind === 1) {
      const [down, level_, c, strengths] = r.pick([[4, 3, 5, [40, 45, 50]], [3, 4, 5, [35, 40, 45]], [12, 5, 13, [48, 50, 52, 55]], [15, 8, 17, [45, 48, 50, 55]], [24, 7, 25, [52, 55, 58, 60]]] as const), B = r.pick(strengths), // where the field is steeper it is stronger, as on the Earth
         [thing, , lengths, speeds] = r.pick([CUTTERS[0], CUTTERS[1]]), L = r.pick(lengths), v = r.pick(speeds), whole = v * B * 1e-3 * L, U = (whole * down) / c;
      return {
        question: `${thing} with wings of ${L} m from tip to tip flies north, level, at ${v} m/s. The Earth's field there is ${B} µT strong. It slants into the ground toward the north, ${down} parts down for every ${level_} parts north. How large is the voltage from tip to tip?`,
        right: { value: U, why: `Only the part across the motion counts for the wings, and that is the upright one, ${down}/${c} of ${B} µT. Then v B L = ${num(U)} mV.` },
        wrong: [
          { value: whole, why: "You took the whole field. The part of it that points north lies along the motion, and moving along a field does nothing.", mistake: "along-across", work: [`${v} × ${B} × 10⁻⁶ × ${L} = ${num(whole / 1000)} V`] },
          { value: (whole * level_) / c, why: "That is the part along the motion, just the one that does not count.", mistake: "along-across", work: [`${B} × ${level_} / ${c} = ${mid((B * level_) / c)} µT`, `${v} × ${mid((B * level_) / c)} × 10⁻⁶ × ${L} = ${num((whole * level_) / c / 1000)} V`] },
          { value: U / L, why: `That is the voltage over one meter of the wings. They are ${L} m long.`, mistake: "stopped-early", work: [`${v} × ${mid((B * down) / c)} × 10⁻⁶ = ${num(U / L / 1000)} V/m`] },
        ],
        typed: { unit: "mV", hint: "Split the field into a part along the flight and a part across it." },
        solution: [`A line that goes ${down} down and ${level_} north is √(${down}² + ${level_}²) = ${c} long.`, `The part along the flight does nothing. The upright part is ${B} × ${down} / ${c} = ${mid((B * down) / c)} µT.`, `On board E = v B = ${v} × ${mid((B * down) / c)} × 10⁻⁶ = ${mid(U / L / 1000)} V/m.`, `Over ${L} m that is ${num(U / 1000)} V, or ${num(U)} mV.`],
        sense: "In Canada or Scandinavia the field points nearly straight down and the voltage is largest. Over the equator the field is level, and there is none.",
        proof: () => 1000 * sweep(() => B * 1e-6 * Math.sin(Math.atan2(down, level_)), 0, v, L),
      };
    }
    const B = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8]), v = r.pick([1, 2, 3, 4, 5, 6]), h = r.pick([10, 15, 20, 25, 30, 40]), long = h + r.pick([5, 10, 15, 20]), inside = r.chance(0.6), one = (v * B * h) / 100, thing = r.pick(["A wire frame", "A closed loop of copper wire", "A frame of metal rods"]);
    return {
      question: `${thing}, ${long} cm long and ${h} cm high, is pulled along its length at ${v} m/s through an even magnetic field of ${B} T, at a right angle to the frame. ${inside ? "The whole frame is still inside the field" : "Its front side has just come out of the field, and its back side is still inside"}. How large is the voltage that drives a current around the frame?`,
      right: { value: inside ? 0 : one, text: inside ? "0 V" : `${num(one)} V`, why: inside ? "Both upright sides are pushed the same way, so around the frame the two pushes work against each other and cancel." : `Only the back side still cuts through the field: ${v} × ${B} × ${num(h / 100)} = ${num(one)} V. Nothing works against it.` },
      wrong: [
        inside ? { value: one, text: `${num(one)} V`, why: "That is the push in one of the upright sides. The other one has the same push, and around the frame they work against each other.", mistake: "forgot-the-wires", work: [`${v} × ${B} × ${num(h / 100)} = ${num(one)} V`] } : { value: 0, text: "0 V", why: "The two sides cancel only when both are in the same field. Here the front side is outside already.", mistake: "wrong-regime" },
        { value: 2 * one, text: `${num(2 * one)} V`, why: `${inside ? "You added the two sides. In both the push goes the same way in space, and so in opposite ways around the frame." : "You let two sides push the current along. But the front side is out of the field, and inside it would push against the back side."}`, mistake: "lost-sign", work: [`2 × ${num(one)} = ${num(2 * one)} V`] },
        { value: (v * B * long) / 100, text: `${num((v * B * long) / 100)} V`, why: `The long sides lie along the motion and cut through no field lines. The upright ones count, and they are ${h} cm.`, mistake: "along-across", work: [`${v} × ${B} × ${num(long / 100)} = ${num((v * B * long) / 100)} V`] },
      ],
      solution: ["In each side that cuts through the field there is a push, v B for each meter of its height.", `For an upright side that is ${v} × ${B} × ${num(h / 100)} = ${num(one)} V. The long sides lie along the motion and give nothing.`, inside ? "Go around the frame. In front the push goes along with you, and at the back the same push goes against you. The sum is zero." : "Go around the frame. The front side is out of the field and gives nothing. Only the push in the back side is left."],
      sense: inside ? "The number of field lines through the frame does not change, and so there is no voltage around it." : "The number of field lines through the frame goes down while it leaves, and so a current flows.",
      proof: () => { const field = (x: number) => (inside || x < 0 ? B : 0), back = -long / 200, front = inside ? back + long / 100 : long / 200; return Math.abs(sweep(field, back, v, h / 100) - sweep(field, front, v, h / 100)); },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const B1 = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), B2 = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), v = r.pick([2, 3, 4, 5, 6, 8]), h = r.pick([10, 15, 20, 25, 30]), long = h + r.pick([10, 20]), U = (v * h * (B1 - B2)) / 100, one = (v * h * B1) / 100;
    if (B1 <= B2) return null;
    return {
      question: `A stiff rectangular loop, ${long} cm long and ${h} cm high, moves along its length at ${v} m/s past a row of magnets. At this moment the field is ${B1} T at its back side and ${B2} T at its front side, in the same direction and at a right angle to the loop. How large is the voltage around the loop?`,
      right: { value: U, why: `Each upright side has a push of v B times ${num(h / 100)} m, and around the loop they work against each other. ${v} × ${num(h / 100)} × (${B1} − ${B2}) = ${num(U)} V.` },
      wrong: [
        { value: one, why: "You looked at the back side only. The front side is in a field too, and its push works against this one.", mistake: "forgot-the-wires", work: [`${v} × ${B1} × ${num(h / 100)} = ${num(one)} V`] },
        { value: (v * h * (B1 + B2)) / 100, why: "You added the two pushes. In space they point the same way, so around the loop they work against each other.", mistake: "lost-sign", work: [`${v} × ${num(h / 100)} × (${B1} + ${B2}) = ${num((v * h * (B1 + B2)) / 100)} V`] },
        { value: (v * long * (B1 - B2)) / 100, why: `The upright sides are ${h} cm. The ${long} cm sides lie along the motion and cut through nothing.`, mistake: "along-across", work: [`${v} × ${num(long / 100)} × (${B1} − ${B2}) = ${num((v * long * (B1 - B2)) / 100)} V`] },
      ],
      typed: { unit: "V", hint: "Work out the push in each of the two upright sides. Do they help each other around the loop?" },
      solution: ["The long sides lie along the motion, so only the two upright sides cut through the field.", `Back side: ${v} × ${B1} × ${num(h / 100)} = ${num(one)} V. Front side: ${v} × ${B2} × ${num(h / 100)} = ${num((v * h * B2) / 100)} V.`, "Both pushes point the same way in space. Going around the loop, one is with you and the other against you.", `So ${num(one)} − ${num((v * h * B2) / 100)} = ${num(U)} V is left.`],
      sense: "With equal fields nothing would be left. That is why an airplane cannot light a lamp with its wings.",
      proof: () => sweep((x) => (x < 0 ? B1 : B2), -long / 200, v, h / 100) - sweep((x) => (x < 0 ? B1 : B2), long / 200, v, h / 100),
    };
  }
  if (kind === 1) {
    const L = r.pick([2, 4, 5, 8, 10, 15, 20]), B = r.pick([15, 20, 25, 30]), I = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.8, 1]), v = 7600, U = v * B * 1e-6 * L * 1000, F = (U * I) / v;
    return {
      question: `A satellite flies at 7,600 m/s and trails a cable ${L} km long. From end to end there are ${num(U)} V. The thin gas around the Earth closes the loop without moving along, and so a current of ${I} A flows. With what force does the magnetic field brake the cable?`,
      right: { value: F, why: `The circuit gets ${num(U)} × ${I} = ${num(U * I)} W, and that comes from the motion. Force times 7,600 m/s is that power, so the force is ${num(F)} N.` },
      wrong: [
        { value: U * I, why: "That is the power, in watts. Divide it by the speed to get the force.", mistake: "stopped-early", work: [`${num(U)} × ${I} = ${num(U * I)}`] },
        { value: 0, why: "A magnetic field does no work on a flying charge. But it does push on a current, and here the push is against the motion of the cable. Nothing else could pay for the current.", mistake: "one-part-only" },
        { value: U / v, why: "You left out the current. Without a current there is a voltage, but no force.", mistake: "one-part-only", work: [`${num(U)} / 7,600 = ${num(U / v)}`] },
        { value: U * I * v, why: "Power is force times speed. So the speed has to go below the line.", mistake: "upside-down", work: [`${num(U * I)} × 7,600 = ${num(U * I * v)}`] },
      ],
      typed: { unit: "N", hint: "How many joules does the current take in each second? They come from the motion, and power is force times speed." },
      solution: [`The current takes U I = ${num(U)} × ${I} = ${num(U * I)} joules in each second.`, "Nothing else gives energy here, so the motion of the satellite pays for it.", "In each second the cable goes 7,600 m, and the work of the braking force on this way must be the same: F × 7,600.", `F = ${num(U * I)} / 7,600 = ${num(F)} N.`],
      sense: "It is a small force, but it goes on day and night. Such a cable can bring an old satellite down without fuel.",
      proof: () => { const field = U / (v * L * 1000); return field * I * L * 1000; },
    };
  }
  const v1 = r.pick([2, 3, 4, 5, 6, 8, 10]), v2 = r.pick([1, 2, 3, 4, 5, 6, 7]), same = r.chance(0.5), B = r.pick([0.1, 0.2, 0.4, 0.5, 0.8]), L = r.pick([10, 20, 25, 30, 40, 50]), gap = same ? v1 - v2 : v1 + v2, unit = (B * L) / 100, U = Math.abs(gap) * unit;
  if (gap <= 0) return null;
  return {
    question: `A metal rod ${L} cm long moves to the right at ${v1} m/s through the field of a magnet, ${B} T at a right angle to rod and motion. The magnet itself moves to the ${same ? "right" : "left"} at ${v2} m/s. How large is the voltage between the ends of the rod?`,
    right: { value: U, why: `Only the motion of the two past each other counts, ${v1} ${same ? "−" : "+"} ${v2} = ${gap} m/s. And ${gap} × ${B} × ${num(L / 100)} = ${num(U)} V.` },
    wrong: [
      { value: v1 * unit, why: "You counted the rod's motion only. The moving magnet brings an electric field with it, and that pushes the charges too.", mistake: "one-part-only", work: [`${v1} × ${B} × ${num(L / 100)} = ${num(v1 * unit)} V`] },
      { value: Math.abs(same ? v1 + v2 : v1 - v2) * unit, why: same ? "They move the same way, so the rod passes the magnet more slowly, not faster." : "They move against each other, so the rod passes the magnet faster, not more slowly.", mistake: "lost-sign", work: [`${v1} ${same ? "+" : "−"} ${v2} = ${num(same ? v1 + v2 : v1 - v2)} m/s`, `${num(Math.abs(same ? v1 + v2 : v1 - v2))} × ${B} × ${num(L / 100)} = ${num(Math.abs(same ? v1 + v2 : v1 - v2) * unit)} V`] },
      { value: v2 * unit, why: "That is only the part from the moving magnet. The rod moves too.", mistake: "one-part-only", work: [`${v2} × ${B} × ${num(L / 100)} = ${num(v2 * unit)} V`] },
    ],
    typed: { unit: "V", hint: "Ride along with the magnet. How fast does the rod move for you then?" },
    solution: ["Ride on the magnet. There you find a magnetic field and no electric one.", `From there the rod moves at ${v1} ${same ? "−" : "+"} ${v2} = ${gap} m/s.`, `So the charges in it are pushed by v B = ${gap} × ${B} = ${num(gap * B)} V/m along the rod.`, `Over ${num(L / 100)} m that makes ${num(U)} V.`],
    sense: same ? "If both moved equally fast there would be no voltage at all, just as if both were at rest." : "It makes no difference which of the two we say is moving. Only how fast they pass each other counts.",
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
      question: `${place} someone at rest finds ${an(mine)} field of ${N} units and no ${other} one. You fly through at ${v} of light speed, where the root √(1 − v²) is ${g}, ${way}. How strong is the ${asked} field that you find? Matching units, with c = 1.`,
      right: { value: ans, why: along ? (own ? "The parts along the motion stay as they are." : `The field lies along the motion, so v × ${electric ? "E" : "B"} is zero. Nothing new appears.`) : own ? `Across the motion it is ${N} / ${g} = ${num(ans)}. There is no other field to mix in.` : `The motion turns a part of one field into the other: ${v} × ${N} / ${g} = ${num(ans)}.` },
      wrong: along ? [
        { value: own ? N / g : (v * N) / g, why: "That would be so if you flew across the field. You fly along it.", mistake: "along-across", work: [own ? `${N} / ${g} = ${num(N / g)}` : `${v} × ${N} / ${g} = ${num((v * N) / g)}`] },
        own ? { value: N * g, why: "Lengths along the motion shrink, but the field along it does not. It does not depend on how far apart the two sides are.", mistake: "along-across", work: [`${N} × ${g} = ${num(N * g)}`] } : { value: v * N, why: "A new field appears only from motion across the lines. Along them v and the field point the same way, and their cross product is zero.", mistake: "along-across", work: [`${v} × ${N} = ${num(v * N)}`] },
      ] : own ? [
        { value: N, why: "That is what someone at rest finds. For you the field across the motion is stronger.", mistake: "same-field-for-all" },
        { value: N * g, why: "You multiplied by the root. The rule divides by it, so the field gets stronger, not weaker.", mistake: "upside-down", work: [`${N} × ${g} = ${num(N * g)}`] },
        { value: (v * N) / g, why: `That is the strength of the ${other} field that turns up beside it.`, mistake: "stopped-early", work: [`${v} × ${N} / ${g} = ${num((v * N) / g)}`] },
      ] : [
        { value: v * N, why: "The root is missing. At this speed it makes a great difference.", mistake: "one-part-only", work: [`${v} × ${N} = ${num(v * N)}`] },
        { value: 0, why: `Someone at rest finds no ${asked} field. But you move across the ${mine} one, and that brings one along.`, mistake: "same-field-for-all" },
        { value: N / g, why: `That is the ${mine} field that you find. The ${asked} one has the speed in it as well.`, mistake: "stopped-early", work: [`${N} / ${g} = ${num(N / g)}`] },
      ],
      ...(ans !== 0 && { typed: { unit: "units", hint: along ? "What does the rule say about the parts along the motion?" : `The new ${asked} field across is (${wantE ? "E + v × B" : "B − v × E"}) divided by the root. One of the two is zero here.` } }),
      solution: along ? [`Split the fields into along and across. Here everything lies along the motion.`, `The part along the motion stays: the ${mine} field is still ${N}.`, `And v × ${electric ? "E" : "B"} is zero, because the two point along the same line. So no ${other} field appears.`] : [`The ${mine} field is at a right angle to the motion, so use the rules for “across”.`, `The new ${asked} field is ${own ? `${wantE ? "E" : "B"} divided by the root, since there is no ${other} field to mix in` : `v times ${electric ? "E" : "B"}, divided by the root`}.`, own ? `${N} / ${g} = ${num(ans)}.` : `${v} × ${N} / ${g} = ${num(ans)}.`],
      sense: along ? "Moving along the field lines you cut through none of them." : `Check: ${mid(N / g)}² − ${mid((v * N) / g)}² is ${N * N}, up to rounding, and that is ${N}², as for someone at rest.`,
      proof: () => { const F: Arrow = along ? [N, 0, 0] : [0, N, 0], n = boosted(electric ? F : [0, 0, 0], electric ? [0, 0, 0] : F, v); return Math.hypot(...(wantE ? n.E : n.B)); },
    };
    return !made.typed || r.chance(0.3) ? withChoices(made, "units") : made;
  }
  if (level === 2) {
    const E = r.int(2, 12), B = r.int(2, 12), s = r.sign(), wantE = r.chance(0.5), [own, mix] = wantE ? [E, B] : [B, E], ans = (own - s * v * mix) / g, [O, M] = wantE ? ["E", "B"] : ["B", "E"], sign = s > 0 ? "−" : "+";
    if (E === B || Math.abs(ans) < 0.3) return null;
    const dir = wantE ? (s > 0 ? "v × B points against E" : "v × B points the same way as E") : s > 0 ? "−v × E points against B" : "−v × E points the same way as B";
    return {
      question: `Someone at rest finds E = ${E} and B = ${B}, at right angles to each other, in matching units with c = 1. You fly at a right angle to both at ${v} of light speed, where the root is ${g}, in such a direction that ${dir}. How large is your ${O}? Plus means the direction of the old ${O}.`,
      right: { value: ans, why: `New ${O} = (${O} ${sign} v ${M})/root = (${own} ${sign} ${v} × ${mix}) / ${g} = ${num(ans)}.` },
      wrong: [
        { value: (own + s * v * mix) / g, why: `The mixed piece has the wrong sign. In this direction it works ${s > 0 ? "against" : "together with"} ${O}.`, mistake: "lost-sign", work: [`(${own} ${s > 0 ? "+" : "−"} ${v} × ${mix}) / ${g} = ${num((own + s * v * mix) / g)}`] },
        { value: own - s * v * mix, why: "The root is missing. Below the line there is always √(1 − v²).", mistake: "one-part-only", work: [`${own} ${sign} ${v} × ${mix} = ${num(own - s * v * mix)}`] },
        { value: own / g, why: `You left ${M} out. Your motion through it makes a piece of ${O}.`, mistake: "one-part-only", work: [`${own} / ${g} = ${num(own / g)}`] },
        { value: own, why: "That is what someone at rest finds. For you the two fields mix.", mistake: "same-field-for-all" },
      ],
      typed: { unit: "units", hint: `Both fields are across your motion. New ${O} = (${O} ${wantE ? "+ v × B" : "− v × E"})/√(1 − v²).` },
      solution: [`Both fields lie across the motion, so new ${O} = (${O} ${wantE ? "+ v × B" : "− v × E"})/√(1 − v²).`, `The mixed piece is ${v} × ${mix} = ${num(v * mix)} in size, and here it counts as ${s > 0 ? "minus" : "plus"}.`, `On top: ${own} ${sign} ${num(v * mix)} = ${num(own - s * v * mix)}.`, `Divided by the root: ${num(own - s * v * mix)} / ${g} = ${num(ans)}.`],
      sense: ans < 0 ? `Below zero means that for you ${O} points the other way than for someone at rest.` : `Fly the other way, and the mixed piece changes its sign: then you would find ${num((own + s * v * mix) / g)}.`,
      proof: () => { const n = boosted([0, E, 0], [0, 0, B], s * v); return wantE ? n.E[1] : n.B[2]; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const a = r.pick([2, 3, 4, 5, 6, 8]), b = r.pick([2, 3, 4, 5, 6, 8, 9, 12]), electric = r.chance(0.6), [one, two] = electric ? ["electric", "magnetic"] : ["magnetic", "electric"], across = b / g, ans = Math.hypot(a, across);
    return {
      question: `Someone at rest finds only ${an(one)} field. It is slanted to your way: its part along your flight is ${a} units, and its part across is ${b} units. You fly at ${v} of light speed, where the root is ${g}. How strong is the whole ${one} field that you find?`,
      right: { value: ans, why: `Along it stays ${a}. Across it is ${b} / ${g} = ${mid(across)}. Together √(${a}² + ${mid(across)}²) = ${num(ans)}.` },
      wrong: [
        { value: Math.hypot(a, b) / g, why: "You divided the whole field by the root. Only the part across the motion is changed by it.", mistake: "along-across", work: [`√(${a}² + ${b}²) = ${mid(Math.hypot(a, b))}`, `${mid(Math.hypot(a, b))} / ${g} = ${num(Math.hypot(a, b) / g)}`] },
        { value: Math.hypot(a, b), why: "That is what someone at rest finds. The part across is stronger for you.", mistake: "same-field-for-all", work: [`√(${a}² + ${b}²) = ${num(Math.hypot(a, b))}`] },
        { value: Math.hypot(a / g, b), why: "You changed the part along the motion. It is the one that stays.", mistake: "along-across", work: [`√(${mid(a / g)}² + ${b}²) = ${num(Math.hypot(a / g, b))}`] },
        { value: a + across, why: "The two parts stand at a right angle, so they do not add like plain numbers.", mistake: "along-across", work: [`${a} + ${mid(across)} = ${num(a + across)}`] },
      ],
      typed: { unit: "units", hint: "Each part has its own rule. Put them together with Pythagoras at the end." },
      solution: ["Split the field into its two parts and use for each its own rule.", `Along the motion nothing changes: ${a}.`, `Across it, and with no ${two} field to mix in: ${b} / ${g} = ${mid(across)}.`, `The two are at a right angle: √(${a}² + ${mid(across)}²) = √${num(a * a + across * across, 4)} = ${num(ans)}.`],
      sense: `The field also points in a new direction for you: it leans more to the side, like the field lines of a fast charge. You find some ${two} field too, ${v} × ${mid(across)} = ${num(v * across)}.`,
      proof: () => { const F: Arrow = [a, b, 0], n = boosted(electric ? F : [0, 0, 0], electric ? [0, 0, 0] : F, v); return Math.hypot(...(electric ? n.E : n.B)); },
    };
  }
  if (kind === 1) {
    const E = r.int(1, 12), B = r.int(1, 12), who = r.pick(PEOPLE), ans = (E + v * B) / g;
    if (E === B) return null;
    return {
      question: `${who} flies past you at ${v} of light speed, where the root is ${g}, and reports: "I find E = ${E} and B = ${B}, at right angles to each other and to my flight." When ${who} goes over from your fields to those, the rule is new E = (E − v B)/√(1 − v²). How large is the E that you find yourself? Matching units, with c = 1.`,
      right: { value: ans, why: `For ${who} you fly the other way, so the sign of v turns around: (${E} + ${v} × ${B}) / ${g} = ${num(ans)}.` },
      wrong: [
        { value: (E - v * B) / g, why: `That would go one step farther away from you, to someone who flies past ${who}. You want to go back.`, mistake: "lost-sign", work: [`(${E} − ${v} × ${B}) / ${g} = ${num((E - v * B) / g)}`] },
        { value: E * g + v * B, why: "You turned the rule around for E, but left the B of the report in it. That B is not yours.", mistake: "one-part-only", work: [`${E} × ${g} + ${v} × ${B} = ${num(E * g + v * B)}`] },
        { value: E, why: `That is what ${who} finds. You move differently, so you find something else.`, mistake: "same-field-for-all" },
        { value: E / g, why: `You left out the B in the report. For you a part of it is electric.`, mistake: "one-part-only", work: [`${E} / ${g} = ${num(E / g)}`] },
      ],
      typed: { unit: "units", hint: `How do you move, seen by ${who}? The rule is the same, only the speed has the other sign.` },
      solution: [`The rule works for everyone. Now ${who} is the one "at rest", and you are the one who flies, at the same speed the other way.`, "So −v stands in the place of v: your E = (E + v B)/√(1 − v²), with the numbers from the report.", `(${E} + ${v} × ${B}) / ${g} = (${E} + ${num(v * B)}) / ${g} = ${num(ans)}.`],
      sense: `Test it by going forward again. Your B is (${B} + ${v} × ${E}) / ${g} = ${num((B + v * E) / g, 5)}, and (${num(ans, 5)} − ${v} × ${num((B + v * E) / g, 5)}) / ${g} brings back ${E}.`,
      // Another way: which fields of yours would lead to this report? Two unknowns, two equations.
      proof: () => { const p = boosted([0, 1, 0], [0, 0, 0], v), q = boosted([0, 0, 0], [0, 0, 1], v); return (E * q.B[2] - B * q.E[1]) / (p.E[1] * q.B[2] - p.B[2] * q.E[1]); },
    };
  }
  const E0 = r.pick([120, 210, 420, 630, 840, 1050, 2100, 4200, 6300]), after = r.chance(0.6), k = Math.sqrt((1 - v) / (1 + v)), f = after ? k : 1 / k, sg = after ? "−" : "+", [what, it] = r.pick([["A pulse of laser light", "pulse"], ["A strong radar pulse", "pulse"], ["A flash of light", "flash"]] as const), who = r.pick(PEOPLE);
  return {
    question: `${what} has an electric field of ${num(E0)} V/m for someone at rest. ${who} flies ${after ? "after it, in the same direction," : "toward it, straight against it,"} at ${v} of light speed. How strong is the electric field of the ${it} for ${who}?`,
    right: { value: E0 * f, why: `In light B is as strong as E, so new E = E (1 ${sg} v)/√(1 − v²) = E √((1 ${sg} v)/(1 ${after ? "+" : "−"} v)). That is ${num(E0)} × ${mid(f)} = ${num(E0 * f)} V/m.` },
    wrong: [
      { value: E0 / f, why: after ? "That is for flying toward the light. Whoever runs after it finds it weaker." : "That is for flying away with the light. Whoever flies against it finds it stronger.", mistake: "lost-sign", work: [`${num(E0)} / ${mid(f)} = ${num(E0 / f)} V/m`] },
      { value: E0 * (after ? 1 - v : 1 + v), why: "The root is missing below the line.", mistake: "one-part-only", work: [`${num(E0)} × (1 ${sg} ${v}) = ${num(E0 * (after ? 1 - v : 1 + v))} V/m`] },
      { value: E0, why: "Everyone finds the same speed of light, but not the same strength of its fields.", mistake: "same-field-for-all" },
      { value: E0 / g, why: "You left out the magnetic field. In light it is just as strong, and it mixes in.", mistake: "one-part-only", work: [`${num(E0)} / ${g} = ${num(E0 / g)} V/m`] },
    ],
    typed: { unit: "V/m", hint: "With c = 1, light has B = E. Put that into new E = (E − v B)/√(1 − v²), with the right sign for the direction." },
    solution: [`In light E and B are at a right angle, and with c = 1 they are equally strong.`, `Flying ${after ? "after the light, the mixed piece works against E" : "against the light, the mixed piece helps E"}: new E = E (1 ${sg} ${v}) / ${g}.`, `(1 ${sg} ${v}) / ${g} = ${mid(f)}.`, `${num(E0)} × ${mid(f)} = ${num(E0 * f)} V/m.`],
    sense: `B changes by the same factor, so a wave stays a wave. Its frequency ${after ? "falls" : "rises"} by just this factor too.`,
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
      question: `A beam of ${what} goes straight through a gap in which an electric and a magnetic field stand at right angles to each other and to the beam. The two pushes on the beam just cancel. ${told}`,
      right: { value: right, why: ask === "v" ? `They cancel when E = v B, so v = ${num(E)} / ${cb} = ${num(v * 1000)} m/s, which is ${num(v)} km/s.` : ask === "E" ? `They cancel when E = v B = ${cv} × ${cb} = ${num(E)} V/m.` : `They cancel when E = v B, so B = ${num(E)} / ${cv} = ${num(B / 1000)} T, which is ${B} mT.` },
      wrong: ask === "v" ? [
        { value: 300000, why: "That is the speed of light. E = c B holds in light, but a beam of matter is slower.", mistake: "wrong-regime" },
        { value: B / E, why: "Turned over. A stronger electric push needs a faster beam to balance it.", mistake: "upside-down", work: [`${B} / ${num(E)} = ${num(B / E)}`] },
        { value: (9e13 * B * 1e-3) / E, why: "That comes from B = v E/c², the rule for a flyer who finds no magnetic field. It would even be faster than light.", mistake: "upside-down", work: [`9 × 10¹⁶ × ${cb} / ${num(E)} = ${num((9e16 * B * 1e-3) / E)} m/s`] },
      ] : ask === "E" ? [
        { value: 3e8 * B * 1e-3, why: "You used the speed of light. Here the beam's own speed counts.", mistake: "wrong-regime", work: [`3 × 10⁸ × ${cb} = ${num(3e5 * B)} V/m`] },
        { value: v / B, why: "You divided. A stronger magnet needs a stronger electric field to balance it.", mistake: "upside-down", work: [`${num(v)} / ${B} = ${num(v / B)}`] },
        { value: (9e16 * B * 1e-3) / (v * 1e3), why: "That comes from B = v E/c², the rule for a flyer who finds no magnetic field. These riders find no electric one.", mistake: "upside-down", work: [`9 × 10¹⁶ × ${cb} / ${cv} = ${num((9e16 * B * 1e-3) / (v * 1e3))} V/m`] },
      ] : [
        { value: (E / 3e8) * 1000, why: "You used the speed of light. Here the beam's own speed counts.", mistake: "wrong-regime", work: [`${num(E)} / (3 × 10⁸) = ${num(E / 3e8)} T`] },
        { value: v / E, why: "Turned over. A stronger electric push needs a stronger magnet to balance it.", mistake: "upside-down", work: [`${num(v)} / ${num(E)} = ${num(v / E)}`] },
        { value: (v * 1e3 * E * 1e3) / 9e16, why: "That is v E/c², the rule for a flyer who finds no magnetic field. These riders find no electric one.", mistake: "upside-down", work: [`${cv} × ${num(E)} / (9 × 10¹⁶) = ${num((v * 1e3 * E) / 9e16)} T`] },
      ],
      typed: { unit, hint: "The electric push is q E and the magnetic one q v B. They are equal, so the charge drops out." },
      solution: ["The electric push on each charge is q E, and the magnetic one q v B. They point opposite ways and are equally large.", "The charge cancels: E = v B.", ask === "v" ? `v = E/B = ${num(E)} / ${cb} = ${num(v * 1000)} m/s, or ${num(v)} km/s.` : ask === "E" ? `E = ${cv} × ${cb} = ${num(E)} V/m.` : `B = E/v = ${num(E)} / ${cv} = ${num(B / 1000)} T, or ${B} mT.`],
      sense: `Ride along with these ${what}, and you find no electric field at all. That is why nothing pushes them. Faster and slower ones are bent out of the way.`,
      proof: () => { const push = (speed: number, e: number, b: number) => Math.sign(speed * b - e); return ask === "v" ? solve((q) => push(q * 1000, E, B / 1000), 1, 1e6) : ask === "E" ? solve((q) => -push(v * 1000, q, B / 1000), 0, 1e6) : solve((q) => push(v * 1000, E, q / 1000), 1e-3, 1e4); },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2), [small, left, big] = r.pick(TRIPLES), k = r.pick([1, 1, 2, 3, 10]), more = r.chance(0.5) ? "E" : "B", less = more === "E" ? "B" : "E", full = (c: string) => (c === "E" ? "electric" : "magnetic");
    const told = `You find E = ${(more === "E" ? big : small) * k} and B = ${(more === "E" ? small : big) * k}, at right angles, in matching units with c = 1.`;
    if (kind === 0) return {
      question: `${told} Someone flies at a right angle to both, at just the speed at which the ${full(less)} field is gone. How strong is the ${full(more)} field that is left for this flyer?`,
      right: { value: left * k, why: `The flyer finds only ${more}, and ${more}² must be ${big * k}² − ${small * k}² = ${num((left * k) ** 2)}. The root is ${left * k}.` },
      wrong: [
        { value: big * k, why: `That is the ${full(more)} field that you find. A part of it goes when the other one goes.`, mistake: "same-field-for-all" },
        { value: (big - small) * k, why: "It is the squares that are taken from each other, not the fields.", mistake: "wrong-power", work: [`${big * k} − ${small * k} = ${(big - small) * k}`] },
        { value: (big * big * k) / left, why: "You divided by the root but left out the piece that the other field mixes in.", mistake: "one-part-only", work: [`${big * k} / ${mid(left / big)} = ${num((big * big * k) / left)}`] },
        { value: (left * k) ** 2, why: "That is its square. Take the root.", mistake: "stopped-early", work: [`${num((big * k) ** 2)} − ${num((small * k) ** 2)} = ${num((left * k) ** 2)}`] },
      ],
      typed: { unit: "units", hint: "E² − B² is the same for you and for the flyer. For the flyer one of the two is zero." },
      solution: ["All observers agree on E² − B².", `For you it is ${(more === "E" ? big : small) * k}² − ${(more === "E" ? small : big) * k}² = ${num((more === "E" ? 1 : -1) * (left * k) ** 2)}.`, `For the flyer ${less} is zero, so only ${more}² is left${more === "B" ? ", with a minus sign" : ""}: ${more}² = ${num((left * k) ** 2)}.`, `${more} = ${left * k}.`],
      sense: `The flyer goes at ${small * k}/${big * k} = ${num(small / big)} of light speed. The larger field can never be made to vanish.`,
      proof: () => { const u = small / big, n = more === "E" ? boosted([0, big * k, 0], [0, 0, small * k], u) : boosted([0, small * k, 0], [0, 0, big * k], u); return more === "E" ? n.E[1] : n.B[2]; },
    };
    if (kind === 1) {
      const u = small / big;
      return {
        question: `${told} Can someone fly so that one of the two fields is gone? At which speed is it, as a share of light speed, and which field is it?`,
        right: { value: u, text: `At ${num(u)}, and ${less} is gone`, why: `New ${less} is zero when ${small * k} = v × ${big * k}, so v = ${num(u)}. That is below 1, so it can be done.` },
        wrong: [
          { value: -u, text: `At ${num(u)}, and ${more} is gone`, why: `The speed is right, but it is the weaker field that goes. For ${more} to vanish one would need v = ${num(big / small)}, faster than light.`, mistake: "upside-down", work: [`${small * k} / ${big * k} = ${num(u)}`] },
          { value: 0, text: "At no speed, since fields do not go away", why: "Each observer has another pair of fields. When you fly, one mixes into the other, and at the right speed the two pieces cancel.", mistake: "same-field-for-all" },
          { value: left / big, text: `At ${num(left / big)}, and ${less} is gone`, why: "That is the root √(1 − v²) at the right speed. The speed itself is the one field divided by the other.", mistake: "stopped-early", work: [`√(1 − ${mid(u)}²) = ${num(left / big)}`] },
        ],
        solution: [`Across the motion new E is (E − v B)/√(1 − v²), and new B is (B − v E)/√(1 − v²), if the direction is chosen well.`, `New ${less} is zero when ${less} = v ${more}, so v = ${small * k} / ${big * k} = ${num(u)}. That is below the speed of light.`, `For ${more} to vanish, v would have to be ${big * k} / ${small * k} = ${num(big / small)}. Nobody can fly like that.`],
        sense: `E² − B² is ${more === "E" ? "above" : "below"} zero, so everyone finds some ${full(more)} field.`,
        proof: () => { const at = (q: number) => { const n = more === "E" ? boosted([0, big, 0], [0, 0, small], q) : boosted([0, small, 0], [0, 0, big], q); return more === "E" ? n.B[2] : n.E[1]; }; return solve(at, 0, 0.9999); },
      };
    }
    if (big > 13) return null;
    // Two other observers whose fields are whole numbers as well: one finds a field gone, the other flies the other way.
    const gone = r.chance(0.4), K = gone ? k : left * Math.min(k, 2), E = (more === "E" ? big : small) * K, B = (more === "E" ? small : big) * K;
    const [strong, weak] = gone ? [left * K, 0] : [((big * big + small * small) * K) / left, (2 * big * small * K) / left];
    const show = (e: number, b: number) => `E = ${num(e)} and B = ${num(b)}`, order = (s: number, w: number): [number, number] => (more === "E" ? [s, w] : [w, s]), right = order(strong, weak);
    return {
      question: `You find E = ${E} and B = ${B}, at right angles, in matching units with c = 1. People fly past in different ways and report what they find. Only one of these reports can be true. Which one?`,
      right: { value: 1, text: show(...right), why: `E² − B² is ${num(E * E)} − ${num(B * B)} = ${num(E * E - B * B)} for you, and ${num(right[0])}² − ${num(right[1])}² gives the same.` },
      wrong: [
        { value: 2, text: show(...order(weak, strong)), why: `Here E² − B² has the opposite sign. For everyone the ${full(more)} field has to be the stronger one.`, mistake: "only-electricity", work: [`E² − B² = ${num(order(weak, strong)[0] ** 2 - order(weak, strong)[1] ** 2, 6)}`] },
        { value: 3, text: show(E + small * K, B + small * K), why: "Both fields changed by the same amount. But what stays is the difference of the squares, not of the fields.", mistake: "wrong-power", work: [`${E + small * K}² − ${B + small * K}² = ${num((E + small * K) ** 2 - (B + small * K) ** 2, 6)}`] },
        { value: 4, text: show(...order(big * K, 0)), why: `One field gone and the other just as before? If one of them goes, the other must get weaker too.`, mistake: "same-field-for-all", work: [`E² − B² = ${num((more === "E" ? 1 : -1) * (big * K) ** 2, 6)}`] },
      ],
      solution: [`Work out the number that all agree on: E² − B² = ${num(E * E)} − ${num(B * B)} = ${num(E * E - B * B)}.`, "Do the same for each report. The one that gives another number cannot be true.", `${num(right[0])}² − ${num(right[1])}² = ${num(right[0] ** 2 - right[1] ** 2, 6)}. This one fits.`],
      sense: "Two fields at a right angle stay at a right angle for everyone who finds both, so only the sizes had to be checked.",
      proof: () => { for (let q = -0.9999; q < 1; q += 0.0001) { const n = boosted([0, E, 0], [0, 0, B], q); for (const [i, [e, b]] of [right, order(weak, strong), [E + small * K, B + small * K], order(big * K, 0)].entries()) if (Math.abs(Math.abs(n.E[1]) - e) < 0.01 * big * K && Math.abs(Math.abs(n.B[2]) - b) < 0.01 * big * K) return i + 1; } return 0; },
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [v, g] = r.pick(EXACT.slice(0, 3)), B = r.pick([5, 10, 15, 20, 25, 30, 40, 50]), E = v * 3e8 * B * 1e-3;
    return {
      question: `Fast electrons go straight through a gap with E = ${num(E)} V/m and B = ${B} mT, at right angles to each other and to the beam. The two pushes on them cancel. How strong is the magnetic field for someone who rides along with these electrons, in mT? c is 3 × 10⁸ m/s.`,
      right: { value: B * g, why: `v = E/B is ${num(v)} c. For the rider E is gone, and c²B² − E² stays. So B = ${B} × √(1 − ${num(v)}²) = ${num(B * g)} mT.` },
      wrong: [
        { value: 0, why: "It is the electric field that is gone for them. Some B is left. It does nothing to electrons that are at rest.", mistake: "one-part-only" },
        { value: B, why: "That is what you find in the laboratory. For the rider a part of it has gone together with E.", mistake: "same-field-for-all" },
        { value: B / g, why: "That would be so if there were no electric field in the laboratory. Here E mixes in and makes it weaker.", mistake: "one-part-only", work: [`${B} / ${g} = ${num(B / g)} mT`] },
        { value: B * g * g, why: "On top 1 − v²/c² is left, but one root stands below the line and cancels one of the two.", mistake: "stopped-early", work: [`${B} × (1 − ${num(v * v)}) = ${num(B * g * g)} mT`] },
      ],
      typed: { unit: "mT", hint: "How fast are they, compared with light? Then use E² − c² B², which is the same for the rider." },
      solution: [`The pushes cancel, so v = E/B = ${num(E)} / ${num(B / 1000)} = ${num(E / (B / 1000))} m/s, which is ${num(v)} c.`, "For the rider the electric field is zero, for nothing pushes a charge that is at rest there.", `E² − c² B² is the same for both. With c B = ${num(3e8 * B * 1e-3)} V/m in the laboratory: (c B)² for the rider is (${num(3e8 * B * 1e-3)})² − (${num(E)})² = (${num(3e8 * B * 1e-3 * g)})².`, `Divide by c: B = ${num(B * g)} mT.`],
      sense: `It is ${B} mT times the root √(1 − v²/c²) = ${g}.`,
      proof: () => 1000 * boosted([0, E, 0], [0, 0, 3e8 * B * 1e-3], v).B[2] / 3e8,
    };
  }
  // Fields that are not at a right angle: two numbers stay, so the angle is known as soon as one of the sizes is.
  const angle = r.pick([30, 45, 60, 120, 135, 150]), E = r.int(2, 9), B = r.int(2, 9), dot = E * B * Math.cos((angle * Math.PI) / 180), diff = E * E - B * B, up = r.pick([1, 2, 3, 4]), E2 = E + up, bb = E2 * E2 - diff, B2 = Math.sqrt(bb), cos = dot / (E2 * B2), ans = (Math.acos(cos) * 180) / Math.PI;
  /** The directions, seen by someone who flies at a right angle to both: E along y, B in the plane of y and z. */
  const seen = (v: number) => { const b = (angle * Math.PI) / 180, n = boosted([0, E, 0], [0, B * Math.cos(b), B * Math.sin(b)], v), size = (a: Arrow) => Math.hypot(...a); return { e: size(n.E), angle: (Math.acos((n.E[0] * n.B[0] + n.E[1] * n.B[1] + n.E[2] * n.B[2]) / size(n.E) / size(n.B)) * 180) / Math.PI }; };
  if (diff === 0 || Math.abs(ans - angle) < 8) return null;
  if (kind === 1) return {
    question: `You find E = ${E} and B = ${B} in matching units, with an angle of ${angle}° between them. Someone who flies past finds an electric field of ${E2}. What is the angle between E and B for this flyer?`,
    right: { value: ans, why: `E² − B² gives B = √(${E2}² ${plus(-diff)}) = ${mid(B2)}. E · B stays ${mid(dot)}, so the cosine is ${mid(dot)} / (${E2} × ${mid(B2)}) = ${num(cos)}.` },
    wrong: [
      { value: angle, why: "Only a right angle is the same for everyone. Any other angle changes when the sizes change, so that E · B stays.", mistake: "same-field-for-all" },
      { value: (Math.acos(dot / (E2 * B)) * 180) / Math.PI, why: `You left B at ${B}. If E gets stronger, B has to change too, so that E² − B² stays.`, mistake: "one-part-only", work: [`${mid(dot)} / (${E2} × ${B}) = ${num(dot / (E2 * B))}`] },
      { value: 90, why: "A right angle belongs to light, and to fields that had it from the start. Here E · B is not zero, so it is not zero for anyone.", mistake: "wrong-regime" },
    ].filter((w) => Number.isFinite(w.value)),
    typed: { unit: "degrees", hint: "Two numbers stay the same: E² − B² gives the flyer's B, and then E · B gives the angle." },
    solution: [`First number: E² − B² = ${E * E} − ${B * B} = ${num(diff)}. For the flyer E² = ${E2 * E2}, so B² = ${E2 * E2} ${plus(-diff)} = ${bb} and B = ${mid(B2)}.`, `Second number: E · B = ${E} × ${B} × cos ${angle}° = ${mid(dot)}.`, `For the flyer the cosine is ${mid(dot)} / (${E2} × ${mid(B2)}) = ${mid(cos)}.`, `The angle with this cosine is ${num(ans)}°.`],
    sense: "The stronger the fields a flyer finds, the closer the angle comes to 90°. At nearly light speed every field looks almost like a wave of light.",
    proof: () => { const v = solve((q) => seen(q).e - E2, angle > 0 ? 0 : -1, 0.99999), w = solve((q) => seen(-q).e - E2, 0, 0.99999), a = seen(v), b = seen(-w); return Math.abs(a.e - E2) < 1e-3 ? a.angle : b.angle; },
  };
  return {
    question: `You find E = ${E} and B = ${B} in matching units, with an angle of ${angle}° between them. Someone who flies past finds an electric field of ${E2}. How strong is the magnetic field for this flyer?`,
    right: { value: B2, why: `E² − B² is ${E * E} − ${B * B} = ${num(diff)} for everyone. So B² = ${E2 * E2} ${plus(-diff)} = ${bb}, and B = ${num(B2)}.` },
    wrong: [
      { value: (E * B) / E2, why: "It is not the product of the sizes that stays. E · B does stay, but it has the angle in it, and the angle changes.", mistake: "one-part-only", work: [`${E} × ${B} / ${E2} = ${num((E * B) / E2)}`] },
      { value: B, why: "If E is stronger for the flyer, B cannot be the same, or E² − B² would change.", mistake: "same-field-for-all" },
      { value: B + up, why: "The two do not grow by the same amount. What stays is the difference of the squares.", mistake: "wrong-power", work: [`${B} + ${up} = ${B + up}`] },
      { value: Math.sqrt(E2 * E2 + diff), why: "The sign got turned around. E² − B² stays, so B² is the new E² less that number.", mistake: "lost-sign", work: [`√(${E2 * E2} ${plus(diff)}) = ${num(Math.sqrt(E2 * E2 + diff))}`] },
    ].filter((w) => Number.isFinite(w.value)),
    typed: { unit: "units", hint: "Which of the two numbers that never change has only the sizes in it? You do not need the angle." },
    solution: ["Two numbers are the same for everyone: E² − B² and E · B. Only the first one is needed for the size of B, and it does not ask for the angle.", `For you it is ${E}² − ${B}² = ${num(diff)}.`, `For the flyer: ${E2}² − B² = ${num(diff)}, so B² = ${E2 * E2} ${plus(-diff)} = ${bb}.`, `B = √${bb} = ${num(B2)}.`],
    sense: "E got stronger, so B had to get stronger as well. The two always rise and fall together.",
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
        question: `${name} starts from rest and crosses a voltage of ${U},000 V. Then it flies through a steady magnet of ${B} T, which bends it around ${turn}. How large is its energy of motion when it comes out, in keV? (1 keV is what one electron charge gains from 1,000 V.)`,
        right: { value: U, text: `${U} keV`, why: `The voltage gives ${U} keV. The magnet only turns it, for its push is always across the motion.` },
        wrong: r.some([
          { value: 2 * U, text: `More than ${U} keV`, why: "The magnet pushes hard, but never along the motion. So it adds nothing.", mistake: "magnet-gives-energy" },
          { value: 0, text: `Less than ${U} keV`, why: "A magnet cannot brake it either. It takes no energy away, just as it gives none.", mistake: "magnet-gives-energy" },
          { value: U / 2, text: `${num(U / 2)} keV`, why: "The half belongs to ½ m v². The energy that comes from a voltage is the whole charge times voltage.", mistake: "upside-down", work: [`½ × ${U} = ${num(U / 2)}`] },
        ], 2),
        solution: ["Energy comes only from the electric field: q E · v in each second, and over the whole way charge times voltage.", `One electron charge across ${U},000 V gains ${U} keV.`, "The magnetic force is q v × B, at a right angle to the motion. It does no work, however long the way in the magnet.", `So it comes out with ${U} keV.`],
        sense: "Its direction has changed, and so has its momentum. Its speed and its energy have not.",
        proof: () => { let [vx, vy] = [1, 0]; for (let i = 0; i < 20000; i++) { const t = 0.0001, [mx, my] = [vx + (vy * t) / 2, vy - (vx * t) / 2]; vx += my * t; vy -= mx * t; } return U * Math.hypot(vx, vy) ** 2; },
      };
    }
    if (kind === 1) {
      const [along, across, c] = r.pick(TRIPLES), E = r.pick([200, 400, 500, 1000, 2000, 5000, 10000]), way = r.pick([1, 2, 3, 4, 5, 10]) * c, gain = (E * along * way) / c / 100;
      return {
        question: `${name} flies ${way} cm in a straight line through an even electric field of ${num(E)} V/m. For every ${along} cm that it goes along the push of the field, it goes ${across} cm across it. A magnetic field is there too, and keeps its path straight. How much energy does it gain on this way, in eV?`,
        right: { value: gain, why: `Only the way along the push counts, ${num((way * along) / c)} cm. ${num(E)} V/m × ${num((way * along) / c / 100)} m = ${num(gain)} V, so it gains ${num(gain)} eV.` },
        wrong: [
          { value: (E * way) / 100, why: "You counted the whole way. E · v takes only the part of the motion that lies along E.", mistake: "one-part-only", work: [`${num(E)} × ${num(way / 100)} = ${num((E * way) / 100)} eV`] },
          { value: (E * across * way) / c / 100, why: "That is the part of the way across the push. There it gains nothing.", mistake: "along-across", work: [`${num(E)} × ${num((way * across) / c / 100)} = ${num((E * across * way) / c / 100)} eV`] },
          { value: 0, why: "The magnetic field gives no energy, but the electric one does, as far as the motion goes along it.", mistake: "one-part-only" },
        ],
        typed: { unit: "eV", hint: "Which part of the way lies along the electric push? The magnetic field does no work." },
        solution: ["The energy grows by q E · v in each second. So only the part of the way along E counts, and the magnetic field does not count at all.", `A line of ${along} along and ${across} across is √(${along}² + ${across}²) = ${c} long. So the part along is ${way} × ${along} / ${c} = ${num((way * along) / c)} cm.`, `The voltage on this way is ${num(E)} × ${num((way * along) / c / 100)} = ${num(gain)} V, and one electron charge gains ${num(gain)} eV from it.`],
        sense: "It is like carrying something up a hill. Only the height counts, and not the way to the side.",
        proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += E * (way / 100000) * Math.cos(Math.atan2(across, along)); return sum; },
      };
    }
    const n = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 11, 21]), gain = (n - 1) * rest, big = gain < 1 ? `${num(gain * 1000, 4)} thousand` : `${num(gain, 4)} million`, mass = what === "electron" ? "511 keV" : "938 MeV";
    return {
      question: `The mass energy m c² of ${an(what)} is ${mass}. One starts from rest and crosses ${big} volts in all. How large is 1/√(1 − v²/c²) for it now?`,
      right: { value: n, why: `Its total energy is its mass energy and the gain, together ${num(n)} times m c². And the total energy is m c²/√(1 − v²/c²).` },
      wrong: [
        { value: n - 1, why: "That is the gain alone, compared with m c². The mass energy was there before and belongs to the total.", mistake: "one-part-only", work: [`${num(what === "electron" ? gain * 1000 : gain, 4)} / ${what === "electron" ? 511 : 938} = ${num(n - 1)}`] },
        { value: Math.sqrt(2 * (n - 1)), why: "That comes from ½ m v². It is the speed that Newton would expect, and at this energy his rule has failed.", mistake: "wrong-regime", work: [`√(2 × ${num(n - 1)}) = ${num(Math.sqrt(2 * (n - 1)))}`] },
        { value: 1 / n, why: "That is the root itself. Asked was 1 divided by it.", mistake: "stopped-early", work: [`1 / ${num(n)} = ${num(1 / n)}`] },
      ],
      typed: { unit: "times", hint: "Total energy = m c² + gain. And total energy = m c²/√(1 − v²/c²)." },
      solution: [`Before, its energy was the mass energy, ${mass}.`, `The voltage adds ${num(what === "electron" ? gain * 1000 : gain, 4)} ${what === "electron" ? "keV" : "MeV"}, which is ${num(n - 1)} m c². So the total is ${num(n)} m c².`, `Total energy is m c²/√(1 − v²/c²), so 1/√(1 − v²/c²) = ${num(n)}.`],
      sense: "This number tells by how much Newton's m v is too small for its momentum.",
      proof: () => { const { p, v } = runUp(n - 1); return p / v; },
    };
  }
  if (level === 2) {
    const n = r.pick([1.25, 1.4, 1.5, 1.8, 2, 2.5, 3, 3.5, 4, 5]), gain = (n - 1) * rest, v = Math.sqrt(1 - 1 / (n * n)), p = Math.sqrt(n * n - 1), kind = r.int(0, 2), volts = what === "electron" ? `${num(Math.round(gain * 1e6))} V` : `${num(gain, 4)} million volts`, mass = what === "electron" ? "511 keV" : "938 MeV";
    if (kind === 2) {
      const X = r.pick([5, 8, 10, 12, 20, 25, 30, 40, 50, 60]), unit = what === "electron" ? "mT" : "T", b = what === "electron" ? X : X / 20;
      if (what === "proton" && n * b > 9) return null; // no magnet of a ring is stronger
      return {
        question: `Someone builds a small ring for ${what}s that have crossed ${volts}, so that their total energy is ${num(n)} m c². With p = m v the plan says that the magnets need ${num(b)} ${unit} to keep them on the ring. How strong must the magnets really be?`,
        right: { value: n * b, why: `The momentum is not m v but m v divided by the root, ${num(n)} times as much. To bend it on the same circle takes ${num(n)} times the field.` },
        wrong: [
          { value: b, why: "With this field the path would be far too wide. At such an energy the momentum is more than m v.", mistake: "wrong-regime" },
          { value: n * n * b, why: "The root goes into the momentum once, not twice.", mistake: "wrong-power", work: [`${num(b)} × ${num(n)} × ${num(n)} = ${num(n * n * b)} ${unit}`] },
          { value: b / n, why: "Turned over. More momentum is harder to bend and needs a stronger magnet.", mistake: "upside-down", work: [`${num(b)} / ${num(n)} = ${num(b / n)} ${unit}`] },
        ],
        typed: { unit, hint: "The speed in the plan is right. What is wrong is the momentum." },
        solution: ["On a circle the momentum turns by p v/r in each second, and that is q v B. So B = p/(q r).", `The plan has put m v in the place of p. The real p is m v/√(1 − v²/c²).`, `Total energy is m c²/√(1 − v²/c²) = ${num(n)} m c², so the factor is ${num(n)}.`, `${num(n)} × ${num(b)} = ${num(n * b)} ${unit}.`],
        sense: "In the largest rings this factor is about 7,000. Without it no particle would stay on its way.",
        proof: () => { const { p, v } = runUp(n - 1); return (b * p) / v; },
      };
    }
    if (kind === 0) return {
      question: `${name} starts from rest and crosses ${volts}${what === "proton" ? " in all" : ""}. Its mass energy m c² is ${mass}. How fast is it now, as a share of light speed?`,
      right: { value: v, why: `The total energy is ${num(n)} m c², so the root is 1/${num(n)}, and v = √(1 − 1/${num(n)}²) = ${num(v)}.` },
      wrong: [
        { value: Math.sqrt(2 * (n - 1)), why: `Newton's ½ m v² gives that${2 * (n - 1) > 1 ? ", and it is even faster than light" : ". At this energy it is already clearly wrong"}.`, mistake: "wrong-regime", work: [`√(2 × ${num(n - 1)}) = ${num(Math.sqrt(2 * (n - 1)))}`] },
        ...(n > 2 ? [{ value: Math.sqrt(1 - 1 / (n - 1) ** 2), why: "You took only the gain for the energy. The mass energy m c² belongs to the total.", mistake: "one-part-only", work: [`√(1 − 1/${num(n - 1)}²) = ${num(Math.sqrt(1 - 1 / (n - 1) ** 2))}`] }] : []),
        { value: 1 / n, why: "That is the root √(1 − v²). The speed is one step farther.", mistake: "stopped-early", work: [`1 / ${num(n)} = ${num(1 / n)}`] },
        { value: 1 - 1 / (n * n), why: "That is v² as a share of c². Take the root.", mistake: "stopped-early", work: [`1 − 1/${num(n)}² = ${num(1 - 1 / (n * n))}`] },
      ],
      typed: { unit: "c", hint: "How many times m c² is the total energy now? That is 1/√(1 − v²)." },
      solution: [`One electron charge gains ${what === "electron" ? `${num(gain * 1000, 4)} keV` : `${num(gain, 4)} MeV`} from this voltage. That is ${num(n - 1)} m c².`, `Together with the mass energy the total is ${num(n)} m c².`, `Total energy is m c²/√(1 − v²), so √(1 − v²) = 1/${num(n)} = ${num(1 / n)}.`, `v² = 1 − ${mid(1 / (n * n))} = ${mid(1 - 1 / (n * n))}, and v = ${num(v)}.`],
      sense: "Below 1, as it has to be. More voltage brings it closer to light speed, but never there.",
      proof: () => runUp(n - 1).v,
    };
    return {
      question: `${name} has crossed ${volts} from rest. Its mass energy m c² is ${mass}. How many times larger is its momentum than m c?`,
      right: { value: p, why: `Total energy ${num(n)} m c², so v = ${mid(v)} c and p = ${num(n)} × m × ${mid(v)} c = ${num(p)} m c.` },
      wrong: [
        { value: Math.sqrt(2 * (n - 1)), why: "That is Newton's speed times the mass, from ½ m v². It fails at this energy.", mistake: "wrong-regime", work: [`√(2 × ${num(n - 1)}) = ${num(Math.sqrt(2 * (n - 1)))}`] },
        { value: v, why: "That is m v without its factor. Momentum is m v divided by the root.", mistake: "one-part-only", work: [`m × ${num(v)} c`] },
        { value: n, why: "That is the total energy in units of m c². The momentum has the speed in it as well.", mistake: "stopped-early", work: [`1 + ${num(n - 1)} = ${num(n)}`] },
      ],
      typed: { unit: "× m c", hint: "Find 1/√(1 − v²) from the energy, then v. The momentum is m v divided by the root." },
      solution: [`The gain is ${num(n - 1)} m c², so the total energy is ${num(n)} m c², and 1/√(1 − v²) = ${num(n)}.`, `So v = √(1 − 1/${num(n)}²) = ${mid(v)} c.`, `p = m v/√(1 − v²) = ${num(n)} × ${mid(v)} = ${num(p)} times m c.`],
      sense: `The magnets that bend its path must be ${num(n)} times stronger than m v alone would say.`,
      proof: () => runUp(n - 1).p,
    };
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const [ring, energies, fields] = r.pick([["the largest ring, near Geneva,", [3500, 4000, 6500, 7000], [4.2, 4.8, 7.7, 8.3]], ["an older ring near Chicago", [150, 800, 980], [0.66, 3.5, 4.3]], ["a ring near Geneva from the 1970s", [26, 270, 400, 450], [0.12, 1.2, 1.8, 2]]] as const), i = r.int(0, energies.length - 1), E = energies[i], B = fields[i], R = (E * 1e9) / (3e8 * B);
    return {
      question: `In ${ring} protons have an energy of ${num(E)} GeV, about ${num(E / 0.938, 2)} times m c², so they fly at almost the speed of light. The magnets that bend their path have ${B} T. How large is the radius of the bend? At such speeds p c is as good as the whole energy, and c is 3 × 10⁸ m/s.`,
      right: { value: R, why: `On a circle p v/r = q v B, so r = p/(q B) = ${num(E)} × 10⁹ / (3 × 10⁸ × ${B}) = ${num(R)} m.` },
      wrong: [
        { value: (0.938 * 1e9) / (3e8 * B), why: `You used m v for the momentum. The factor 1/√(1 − v²/c²) is ${num(E / 0.938, 2)} here.`, mistake: "wrong-regime", work: [`938 × 10⁶ / (3 × 10⁸ × ${B}) = ${num((0.938 * 1e9) / (3e8 * B))} m`] },
        { value: (E * 1e9 * B) / 3e8, why: "You multiplied by B. A stronger magnet must bend more, into a smaller circle.", mistake: "upside-down", work: [`${num(E)} × 10⁹ × ${B} / (3 × 10⁸) = ${num((E * 1e9 * B) / 3e8)} m`] },
        { value: 2 * R, why: "That is the way across the whole circle. The radius is half of it.", mistake: "stopped-early", work: [`2 × ${mid(R)} = ${num(2 * R)} m`] },
      ],
      typed: { unit: "m", hint: "The change of p in each second is q v B. On a circle that change is p v/r." },
      solution: ["The magnetic force is q v B, at a right angle to the motion. So p keeps its size and only turns.", "On a circle the momentum turns by p v/r in each second. Set p v/r = q v B, and r = p/(q B).", `Multiply on top and below by c: r = p c/(q c B). For one electron charge p c/q is ${num(E)} × 10⁹ volts.`, `r = ${num(E)} × 10⁹ / (3 × 10⁸ × ${B}) = ${num(R)} m.`],
      sense: "The ring itself is larger still, because there are straight parts between the magnets.",
      // Another way: let the arrow of p turn in small steps, and measure how wide the path is.
      proof: () => { const p = (E * 1e9) / 3e8, dt = 1e-3, k = B / p; let [ux, uy, y, low, high] = [1, 0, 0, 0, 0]; for (let j = 0; j < 7000; j++) { const a = dt / 2, [mx, my] = [ux - uy * a, uy + ux * a], s = Math.hypot(mx, my), [nx, ny] = [mx / s, my / s]; ux -= ny * dt; uy += nx * dt; const q = Math.hypot(ux, uy); ux /= q; uy /= q; y += (ny * dt) / k; low = Math.min(low, y); high = Math.max(high, y); } return (high - low) / 2; },
    };
  }
  if (kind === 1) {
    const x = r.pick([0.75, 1, 4 / 3, 1.5, 2, 2.4, 3]), E = r.pick([1, 2, 3, 5, 10, 20]), t = (x * rest * 1e6) / (E * 1e6 * 3e8), ns = t * 1e9, v = x / Math.sqrt(1 + x * x), long = ns >= 1000, unit = long ? `${num(ns / 1000)} microseconds` : `${num(ns)} nanoseconds`;
    return {
      question: `${name} starts from rest in an even electric field of ${E} million V/m, which pushes it for ${unit}. Newton's rule, q E t = m v, would give ${x === 1 ? "just" : `${mid(x)} times`} light speed. How fast is it really, as a share of light speed?`,
      right: { value: v, why: `The momentum is really ${mid(x)} m c. And p = m v/√(1 − v²) means v = p/√(1 + p²) = ${mid(x)} / √(1 + ${mid(x * x)}) = ${num(v)}.` },
      wrong: [
        { value: x, why: x > 1 ? "Nothing with mass gets as fast as light, let alone faster. The push gives momentum, and that is no longer m v." : "The push gives this much momentum. But at such a speed momentum is more than m v.", mistake: "wrong-regime" },
        { value: 1 / Math.sqrt(1 + x * x), why: "That is the root √(1 − v²), and not the speed.", mistake: "stopped-early", work: [`1 / √(1 + ${mid(x * x)}) = ${num(1 / Math.sqrt(1 + x * x))}`] },
        { value: (x * x) / (1 + x * x), why: "That is v². Take the root.", mistake: "stopped-early", work: [`${mid(x * x)} / (1 + ${mid(x * x)}) = ${num((x * x) / (1 + x * x))}`] },
      ],
      typed: { unit: "c", hint: "The law gives the momentum, p = q E t. Solve p = m v/√(1 − v²) for v." },
      solution: [`The law says: the change of p in each second is q E. So after this time p = q E t = ${mid(x)} m c. That much is exact.`, "Now p = m v/√(1 − v²), with c = 1. Square it: p² (1 − v²) = v², with p in units of m c.", `So v² = p²/(1 + p²) = ${mid(x * x)} / ${mid(1 + x * x)} = ${mid((x * x) / (1 + x * x))}.`, `v = ${num(v)} of light speed.`],
      sense: "The push goes on and on, and the momentum grows evenly. Only the speed has a ceiling.",
      // Another way: small steps along the path, energy from force times way, speed from energy.
      proof: () => { let e = 1; const steps = 20000, dt = x / steps; let u = 0; for (let i = 0; i < steps; i++) { const mid = Math.sqrt(1 - 1 / (e + (u * dt) / 2 + (dt * dt) / 4) ** 2); e += mid * dt; u = Math.sqrt(1 - 1 / (e * e)); } return u; },
    };
  }
  const [from, to, ringKm] = r.pick([[450, 6500, 26.7], [450, 7000, 26.7], [450, 4000, 26.7], [26, 450, 6.9], [150, 980, 6.3]] as const), kv = r.pick([300, 400, 450, 500, 600, 700, 800, 900]), turns = ((to - from) * 1e6) / kv, minutes = (turns * ringKm) / 3e5 / 60, secs = minutes < 1, ans = secs ? minutes * 60 : minutes;
  return {
    question: `Protons go around in a ring ${ringKm} km long, at almost the speed of light (300,000 km/s). Once in each turn they cross electric fields that make ${kv},000 V in all. Everywhere else strong magnets bend them. How long does it take to bring them from ${from} GeV to ${num(to)} GeV?`,
    right: { value: ans, why: `They need ${num(to - from)} × 10⁹ / ${num(kv * 1000)} = ${mid(turns)} turns, and each takes ${mid((ringKm / 3e5) * 1e6)} millionths of a second. That is ${num(ans)} ${secs ? "seconds" : "minutes"}.` },
    wrong: [
      { value: (ans * to) / (to - from), why: `They have ${from} GeV already. Only the rest has to be added.`, mistake: "one-part-only", work: [`${num(to)} × 10⁹ / ${num(kv * 1000)} = ${num((to * 1e6) / kv)} turns`] },
      { value: turns, why: "That is the number of turns. Multiply it by the time for one of them.", mistake: "stopped-early", work: [`${num(to - from)} × 10⁹ / ${num(kv * 1000)} = ${num(turns)} turns`] },
      { value: ans / 2, why: "There is no half here. The energy from a voltage is charge times voltage, at every speed.", mistake: "wrong-regime", work: [`${mid(turns)} / 2 = ${num(turns / 2)} turns`] },
    ],
    typed: { unit: secs ? "s" : "min", hint: "Only the electric fields add energy. How many turns does it take, and how long is one turn?" },
    solution: ["The magnets bend the path and add no energy. Only the electric fields count.", `One turn adds ${kv},000 eV. So it takes ${num(to - from)} × 10⁹ / ${num(kv * 1000)} = ${mid(turns)} turns.`, `One turn takes ${ringKm} / 300,000 = ${mid(ringKm / 3e5)} s. At this energy the speed hardly changes any more.`, `Together: ${mid(turns)} × ${mid(ringKm / 3e5)} = ${num(minutes * 60)} s${secs ? "" : `, or ${num(minutes)} minutes`}.`],
    sense: secs ? "The voltage is modest, but the protons use it about a million times, and in some seconds they do." : "The largest ring really takes about 20 minutes for this. The voltage is modest, but the protons use it millions of times.",
    proof: () => { let e = from * 1e6, t = 0; const jump = ((to - from) * 1e6) / 1000, need = jump / kv; for (let i = 0; i < 1000; i++) { e += jump; t += need * (ringKm / 3e5); } return e > 0 ? (secs ? t : t / 60) : 0; },
  };
}

const ideas: Idea[] = [
  {
    id: "flattened", name: "The flattened field of a fast charge",
    spot: "A fast charge flies by, and the question is how strong its field is ahead, behind or out to the side.",
    teach: [
      "Stick a hundred equal straws into an orange, evenly in all directions. Each straw is a field line of a charge at rest, and where the straws stand close together the field is strong. Now somebody throws the orange past you at nearly light speed. For you all lengths along the flight are shorter, and lengths to the side are as before. So each straw loses a part of its forward reach and keeps its height. The whole thing is pressed toward the flat disc through its middle.",
      "Count the straws again. There are still a hundred. Near the disc they crowd together, and around the line of flight they get thin. So the field is stronger to the side and weaker ahead, and behind it is just as ahead. Nothing blows, and nothing is dragged along.",
      "Now with numbers. At 80% of light speed the root √(1 − v²) is 0.6. To the side the field is 1/0.6 = 1.67 times that of a charge at rest. Along the path it is 0.6 × 0.6 = 0.36 times. So keep this: to the side one root below the line, along the path two roots above it.",
    ],
    see: {
      demo: { plot: "flatten" },
      guess: "At a speed of 0.6 the field to the side, at 90°, is 1.25 times that of a charge at rest. Now go to 0.9, half as fast again. Will the 1.25 grow by a half too? And what becomes of the field straight ahead, at 0°?",
      saw: "To the side it goes up to 2.29, far more than half as much again. Straight ahead it falls from 0.64 to 0.19. The two ends of the curve, ahead and behind, are always equal. The faster the charge, the more a small gain in speed does.",
    },
    plan: [
      "Which direction is asked: along the path, or out to the side?",
      "Work out the field of a charge at rest at this distance.",
      "To the side divide by the root once. Ahead or behind multiply by the root twice.",
      "At a slant use D² = X² + (1 − v²) y² and the factor 1 − v² on top.",
      "Check: more to the side than at rest, less along the path.",
    ],
    say: {
      ask: "A friend says: \"A fast electron must have the strongest field in front of it, like a ship with its bow wave.\" What do you answer?",
      points: ["For the rider the field is even on all sides", "For you, lengths along the motion are shorter", "So the lines crowd together at the sides", "Ahead and behind the field is weaker, and equally so"],
      model: "Nothing pushes on the field, so there is no bow wave. Someone who rides on the electron finds the ordinary field, the same on all sides. For me only lengths along the flight are shorter. That presses the field lines into a disc. They crowd together out at the sides, and there the field is strong. Ahead and behind they are thin, and both ends are alike.",
    },
    step: "Straight ahead, and to the side",
    before: { lesson: "moving-charges", what: "the voltage around a charge that moves steadily" },
    make: makeFlattened,
  },
  {
    id: "points-from-now", name: "The arrow goes by old news and a guess",
    spot: "A charge flies or was stopped, you are far away, and the question is where your field points from.",
    teach: [
      "A friend at sea sends you a postcard: \"Monday noon, at the lighthouse, sailing east at 10 kilometers an hour.\" It reaches you at five. Where do you look for the boat? Not at the lighthouse, but 50 kilometers east of it. And if the boat ran onto a rock at three, you still look 50 kilometers east, because the next card is on its way.",
      "The field is just such a post. At every moment news leaves the charge at the speed of light and says two things: where it is, and how fast it goes. Your field points away from the place where the charge would be by now, going on like that.",
      "So compare two times. A charge at 0.8 of light speed hit a wall 2 microseconds ago, and light needs 5 to get to you. Then your field points from 0.8 × 300 × 2 = 480 meters beyond the wall. After 5 microseconds the news is here, and the arrow turns to the wall. While it turns, a flash of radiation goes by.",
    ],
    see: {
      demo: { widget: "fastcharge" },
      guess: "Choose the sudden stop, and pause the picture a little after the charge has hit the wall. Lay a ruler along a line far out, and guess where it leads: to the wall, or somewhere else? Then go on a little and do it again.",
      saw: "Far out all lines lead to the dashed circle beyond the wall, and it moves on though no charge is there. Close to the wall they lead to the charge that sits in it. The border between the two is a ring that grows at the speed of light.",
    },
    plan: [
      "What happened to the charge, and how long ago?",
      "How long does light need from there to you? Distance divided by c.",
      "If the news is not here yet, go on with the old motion: old place plus speed times time.",
      "If it is here, use the new motion.",
      "The arrow points straight away from the place you found.",
    ],
    say: {
      ask: "The news of a charge is always old. How can its field still point away from the place where the charge is right now?",
      points: ["The news holds the old place and the old velocity", "The field is that of a charge that goes on like that", "If it did go on, the arrow is exactly right", "If something changed, it is wrong until the news comes"],
      model: "The news holds more than the old place. It also holds the old velocity. The field that comes out of the two is the one of a charge that just flew on. If it really did, the arrow hits it exactly. If it was stopped in the meantime, the arrow points to an empty place, until the correction arrives at the speed of light.",
    },
    step: "How can the field know?",
    before: { lesson: "moving-charges", what: "how news travels at light speed, and which old moment you feel now" },
    make: makePointsFrom,
  },
  {
    id: "rings", name: "Magnetic rings, and pushes that do not match",
    spot: "A moving charge or a beam, and its magnetic field. Or two moving charges and the forces between them.",
    teach: [
      "Point your right thumb the way a positive charge flies. Your fingers curl the way its magnetic field runs, in rings around the path. For an electron point the thumb backward. Where the rings are large and far out to the side there is a field, and exactly in the middle of the rings, straight ahead and behind, there is none.",
      "Its size is B = v E/c², with the part of E that lies across the path. Since c² is so huge, B is small. Beside a beam with 900 V/m at 3 × 10⁷ m/s it is 3 × 10⁻⁷ tesla, not a hundredth of the Earth's field.",
      "Now let two charges push each other. One speed is needed to make B, and the other to feel it. So the magnetic push is v₁ v₂/c² of the electric one, 1% if both go at a tenth of light speed.",
      "And here is the catch. Charge 2 may sit in the hole of the rings of charge 1, while charge 1 sits right on a ring of charge 2. Then one feels a magnetic push and the other does not. The two pushes do not match, and the field takes up the difference.",
    ],
    see: {
      demo: { plot: "passpulse" },
      guess: "Set the speed to 0.8. The graph shows the two parts of E where you stand, while a charge goes by. The magnetic field there is v times one of them. Which one? And where is the charge when the magnetic field is strongest?",
      saw: "It is v times the sideways part. So it is a pulse with its top at 0, when the charge is right beside you. At 0.8 the top of E is 1.67, so c B gets to 0.8 × 1.67 = 1.33. The part along the path makes no magnetic field at all.",
    },
    plan: [
      "Where are you: beside the path, or on its line?",
      "Take only the part of E across the motion.",
      "B = v E/c². The direction is v × E: fingers along the motion, curl them toward E.",
      "For a force on a second charge, multiply by its charge and its own speed across B.",
      "For two charges look at each one by itself. Do not trust action and reaction here.",
    ],
    say: {
      ask: "Two charges push on each other with forces that are not equal and opposite. Is momentum lost?",
      points: ["One charge can lie in the magnetic field of the other, but not the other way around", "So the pushes do not match", "The field has momentum as well", "Charges and field together keep their total"],
      model: "No. Each charge feels only the field at its own place. One may be beside the path of the other, where there is a magnetic field, while the other is straight ahead, where there is none. So the two pushes differ. But the field between them has momentum too, and it changes by just the amount that is missing. All three together keep the total.",
    },
    step: "Rings around the path",
    before: { lesson: "magnetostatics", what: "the magnetic field around currents and the force q v × B" },
    make: makeRings,
  },
  {
    id: "pairs", name: "E and B are pairs of labels", concept: true,
    spot: "The question counts the numbers of the field, asks for labels like xy or tx, or for another number of directions.",
    teach: [
      "Lay a coin on the table and turn it. What does it take to say how it turns? Only this: from the direction x toward the direction y, so and so fast. The turning belongs to two directions at once. That is a pair, written xy. If you say it backward, from y toward x, you need a minus sign. And from x toward x there is no turning at all.",
      "The field is a list of such pairs, for four directions: t, x, y and z. Write them all down once: tx, ty, tz, and yz, zx, xy. The three with t are the electric field. The three without t are the magnetic field. That makes six numbers.",
      "Then why do we draw B as an arrow? The pair xy leaves out just one direction, z. So we draw an arrow along z and call it B_z, as we draw an axle for a wheel. It is handy, but it is luck. In a flat world without z there is nothing left to point along, and B is one plain number.",
      "The labels also do the mixing. If you fly along x, then t and x mix, and y and z do not. So ty brings in some xy: E_y mixes with B_z.",
    ],
    plan: [
      "Write down all labels: t, and one for each direction of space.",
      "List the pairs. With t it is E, without t it is B.",
      "Same label twice: zero. Labels swapped: the sign turns.",
      "When someone flies along a direction, only t and that label mix. All others stay.",
    ],
    say: {
      ask: "Why does the electromagnetic field have six numbers, and not sixteen or eight?",
      points: ["Each number has two labels out of four, so the table has 16 places", "The same label twice gives zero", "Swapped labels give the same number with the other sign", "Three pairs with t are E, three without are B"],
      model: "Every number has two labels, and there are four labels to choose from, so the table has sixteen places. The four with the same label twice are zero. The other twelve come in twos, because swapping the labels only changes the sign. That leaves six. The three with time in them are the electric field, and the three without are the magnetic field.",
    },
    step: "Three more pairs",
    before: { lesson: "relativity-of-fields", what: "packages of four numbers that mix like time and place" },
    make: makePairs,
  },
  {
    id: "on-board", name: "Moving through a magnetic field",
    spot: "Something at everyday speed moves through a magnetic field, or a magnet moves past: wings, wires, loops, flowing liquids.",
    teach: [
      "On a day without wind the rain falls straight down. Run through it, and it comes at you from the front. The rain is the same, and yet for you it has a part that it did not have before. A magnetic field does something like that to you. Stand still in it, and it leaves the charges in your body alone. Move, and for you there is an electric field as well, v times B strong and at a right angle to both.",
      "The numbers are easy: at 1 meter a second through 1 tesla it is 1 volt per meter. For a voltage you multiply by the length of the wire that lies along this field. Only motion across the magnetic lines counts, so split off the part of B that lies along your way.",
      "For a current you need more than a voltage. You need a loop. Walk around it with your finger and add up. If the whole loop moves through an even field, the front side and the back side get the same push in space, and around the loop they cancel. Something has to be different: one side out of the field, a weaker field in front, or a wire that stays behind.",
    ],
    see: {
      demo: { plot: "magnetpass" },
      guess: "A small magnet flies through a coil at 1.5 m/s. When it is exactly in the middle, its field through the coil is strongest. Is the voltage largest then too? Guess, and then look at time 0. After that, double the speed.",
      saw: "In the middle the voltage is zero, for just then the field through the loop neither grows nor falls. The highest voltages, 0.086 V, come before and after. At 3 m/s they are twice as high, 0.172 V, and come twice as close together: the electric field that the magnet brings goes with its speed.",
    },
    plan: [
      "Who moves past what? Only the motion of the two past each other counts.",
      "Take the part of B that lies across the motion.",
      "Electric field on board: v times B.",
      "Voltage: that field times the length along it.",
      "Is there a loop? Go all the way around, and add the sides with their signs.",
    ],
    say: {
      ask: "There is a voltage between the wing tips of an airplane. Why can it not run the lamps in the cabin?",
      points: ["On board there is an electric field v times B along the wings", "The wires to the lamp move through the same field", "Around the loop the pushes cancel", "A wire that stays behind would be needed"],
      model: "The airplane moves through the Earth's magnetic field, so on board there is an electric field of v times B, and with it a voltage along the wings. But the wires to a lamp move through the same field and get the same push. Going around the whole loop, the one push works against the other, and nothing is left to drive a current. One would need a part of the loop that does not fly along.",
    },
    step: "The secret of the magnetic force",
    before: { lesson: "induction", what: "wires that move through a magnetic field, and flux through a loop" },
    make: makeOnBoard,
  },
  {
    id: "mixing", name: "What E and B become for a fast flyer",
    spot: "Someone at rest finds certain fields, someone else flies past at a large share of light speed, and you want the fields of the other one.",
    teach: [
      "Think of a kitchen recipe with three questions, always in the same order. First: along or across? Split each field into the part along the flight and the part across. What lies along goes through unchanged. Put it aside.",
      "Second: what gets mixed in? To E across comes v × B, and to B across comes −v × E. If the other field is zero, nothing comes. The size is v times the other field, and its sign depends on which way you fly.",
      "Third: divide what is across by the root √(1 − v²). The root is the shrinking of lengths. It is less than 1, so dividing by it makes the result larger.",
      "Try it. You fly at 0.6, so the root is 0.8. Someone at rest finds E = 7 and B = 5, both across, and v × B points against E. Mixed in: 0.6 × 5 = 3. On top: 7 − 3 = 4. Divided by 0.8 that is 5. For B in the same way: 5 − 0.6 × 7 = 0.8, and 0.8 / 0.8 = 1. So you find 5 and 1. And 7² − 5² = 24 = 5² − 1².",
    ],
    see: {
      demo: { plot: "fieldmix" },
      guess: "Set E to 0 and B to 1.5. Someone at rest finds no electric field at all. What do you expect for a flyer at 0.6, and at 0.9? Will it at least be weaker than B?",
      saw: "At 0.6 there is an electric field of 1.13 in size, and at 0.9 it is 3.1, more than twice the 1.5 that someone at rest finds as B. The flyer's B grows too, to 3.44, and at every speed it stays ahead of E. Fly the other way, and the electric field points the other way.",
    },
    plan: [
      "Whose fields are given, whose are wanted, and how does the second one move?",
      "Split into along and across. Along stays.",
      "Across: add v × B to E, or take v × E from B, with the right sign.",
      "Divide by the root √(1 − v²).",
      "Check that E² − B² is the same before and after.",
    ],
    say: {
      ask: "You fly past a charged plate, and suddenly you find a magnetic field that nobody else finds. Where does it come from?",
      points: ["For you the charges on the plate are moving", "Moving charges are a current", "Around a current there is a magnetic field", "The rule says the same: B across is −v × E divided by the root"],
      model: "For someone who sits beside it the plate is at rest. For me it rushes past with all its charges. Moving charges are a current, and a current has a magnetic field. So I am right to find one, and the other is right to find none. The rule says just this: the motion turns a part of E into B, v times E divided by the root.",
    },
    step: "The same rules without x, y and z",
    before: { lesson: "relativity-of-fields", what: "how time and place mix for someone who moves" },
    make: makeMixing,
  },
  {
    id: "unchanged", name: "What everyone agrees on",
    spot: "Can a field be made to vanish? At which speed do the two pushes cancel? Or two observers compare their fields.",
    teach: [
      "Think of two purses, one with E² in it and one with B² (with c = 1). Whenever you change your speed, both purses gain the same amount, or both lose the same amount. Never one alone. So the difference between them never changes.",
      "Say E is 4 and B is 5, at a right angle. In the purses are 16 and 25. Take 16 out of both, and there are 0 and 9. So somebody finds no electric field and B = 3. But you can never empty the other purse, because then 25 would have to come out of the 16. The smaller field can be made to vanish, and the larger one never.",
      "At which speed? The smaller divided by the larger, here 4/5 of light speed. In everyday units, E is gone at v = E/B. A beam at just this speed goes straight through both fields. For it there is no electric field, and the magnetic one does nothing to a charge at rest.",
      "There is a second number, E · B. If it is zero for you, it is zero for all. If it is not, nobody can get rid of either field.",
    ],
    see: {
      demo: { plot: "fieldmix" },
      guess: "Set E to 1.5 and B to 2. At which speed will the electric curve cross zero? And will the magnetic field still be 2 there?",
      saw: "It crosses zero at 0.75, which is 1.5 divided by 2. There the magnetic field has gone down to 1.32. Its square, 1.75, is just 2² − 1.5². At every speed the squares differ by this 1.75. And nowhere does the magnetic curve get to zero.",
    },
    plan: [
      "Bring both fields to the same units: compare E with c B.",
      "Work out E² − c² B². Its sign says which field is always there.",
      "If one field shall be gone, E · B has to be zero too.",
      "The speed for it is the smaller field divided by the larger. In everyday units v = E/B.",
      "What is left comes from the number that did not change.",
    ],
    say: {
      ask: "If E and B turn into each other, why can nobody turn the field of a magnet into a purely electric field?",
      points: ["E² − c² B² is the same for all observers", "For a magnet alone it is below zero", "A purely electric field would make it above zero", "So a moving observer finds some E, but always more c B"],
      model: "Someone who flies past the magnet does find an electric field. But all observers get the same number for E² − c² B². For the magnet alone that is below zero, because there is only B. For a purely electric field it would be above zero. One number cannot be both. So whoever finds some E there also finds an even stronger c B.",
    },
    step: "What nobody can change",
    before: { lesson: "relativity-of-fields", what: "products on which all observers agree" },
    make: makeUnchanged,
  },
  {
    id: "law-of-motion", name: "E gives energy, B turns, and p has a root",
    spot: "Charges are sped up by a voltage, bent by a magnet, or kept in a ring. Speeds near that of light, energies compared with m c².",
    teach: [
      "Imagine a child on a sled with two ropes. One friend pulls ahead, along the way, and the sled gets faster. Another friend walks beside it and pulls straight to the side at every moment. That one can make the sled go in circles all day and never speeds it up. The first friend is E, the second is B.",
      "So for energy look only at the voltage. A charge of one electron gains 1 electronvolt from each volt, at any speed, and no magnet adds or takes a thing.",
      "For the speed do not use ½ m v². Count energy in units of m c² instead. An electron has 511 keV of it at rest. Give it another 1,022 keV, and the total is 3 m c². Then the root √(1 − v²) is 1/3, and v = √(1 − 1/9) = 0.943.",
      "And for the bend, the law speaks of p, not of v. On a circle p v/r = q v B, so r = p/(q B). The p is m v divided by the root. A proton with 3 m c² needs magnets three times as strong as m v alone would say.",
    ],
    see: {
      demo: { plot: "speedcost" },
      guess: "Read off the speed for an energy of motion of 1 m c². It is 0.866 of light speed. Now give four times as much energy. Newton would expect twice the speed. What do you expect?",
      saw: "It is 0.9798, only a little more. Newton's curve says 2.83. The energy is not lost. The momentum is now 2.8 times as large as at 1 m c². Momentum has no upper limit, and speed has one.",
    },
    plan: [
      "Is the question about energy, speed, momentum or the bend?",
      "Energy: charge times voltage along E. B adds nothing.",
      "Total energy in units of m c²: 1 + gain. That is 1 divided by the root.",
      "Speed: v = √(1 − 1/that²). Momentum: m v divided by the root.",
      "Bend in a magnet: r = p/(q B).",
    ],
    say: {
      ask: "A ring for protons is full of strong magnets. What do they do, if they do not make the protons faster?",
      points: ["The magnetic force is always across the motion", "Such a force gives no energy", "It bends the path into a ring", "So the protons come past the same electric fields again and again"],
      model: "The magnets keep the protons on their circle. Their force is at a right angle to the motion at every moment, so it turns the path and gives no energy. The energy comes from electric fields at one place of the ring. Thanks to the magnets the protons pass that place millions of times and gain a little each time. The faster they get, the stronger the magnets have to be.",
    },
    step: "The fourth part",
    before: { lesson: "relativistic-energy", what: "total energy m c² divided by the root, and momentum at high speed" },
    make: makeLaw,
  },
];

export const coach: LessonCoach = {
  lesson: "fields-in-motion", mistakes, ideas,
  questions: {
    // Where is the field of a fast charge strongest, at a given distance from it?
    "1gtq1wq": {
      idea: "flattened", level: 1, options: [{ mistake: "bow-wave" }, null, { mistake: "bow-wave" }],
      solution: ["Ride along with the charge. For you it is at rest, and its field is equally strong on all sides.", "Now step off. For someone beside the path all lengths along the motion are shorter, and lengths to the side are as before.", "So the field lines lean toward the flat disc through the charge. There they crowd together, and ahead and behind they get thin.", "The field is strongest out to the sides, by the factor 1/√(1 − v²), and weakest ahead and behind, by the factor 1 − v²."],
      sense: "Front and back must be alike, because for the rider they are alike. So neither of them can be the one special place.",
    },
    // At 99.5% of light speed, √(1 − v²) is 0.1. How many times stronger to the side than ahead?
    pm0fce: {
      idea: "flattened", level: 2,
      typed: [
        { value: 10, why: "That compares the side with a charge at rest. But straight ahead the field is weaker than that of a charge at rest, a hundred times.", mistake: "one-part-only", work: ["1 / 0.1 = 10"] },
        { value: 100, why: "That compares a charge at rest with the field straight ahead. The side has ten times more than the field at rest.", mistake: "one-part-only", work: ["1 / (0.1 × 0.1) = 100"] },
        { value: 0.1, why: "You multiplied the two factors. To see how many times stronger one field is than another, divide them.", mistake: "upside-down", work: ["10 × 0.01 = 0.1"] },
        { value: 0.001, why: "That is ahead divided by side. The question asks for it the other way around.", mistake: "upside-down", work: ["0.01 / 10 = 0.001"] },
      ],
      solution: ["Compare both with a charge at rest at the same distance.", "Straight ahead the factor is 1 − v², the root times itself: 0.1 × 0.1 = 0.01.", "To the side the factor is 1 divided by the root: 1 / 0.1 = 10.", "Now divide the one by the other: 10 / 0.01 = 1,000."],
      sense: "The root goes in three times altogether, and 0.1 × 0.1 × 0.1 is a thousandth.",
    },
    // A fast charge was stopped by a wall one microsecond ago. You are 3 kilometers away.
    "6eeme7": {
      idea: "points-from-now", level: 2, options: [{ mistake: "news-timing" }, { mistake: "from-old-place" }, null],
      solution: ["Compare two times. The charge was stopped 1 microsecond ago, and light needs 10 microseconds to you.", "So the news of the stop is still on its way. Your field goes by what the charge did before.", "That older news says where the charge was and how fast it went. The field is the one of a charge that went on like that.", "By now such a charge would be beyond the wall, so the arrow points away from there."],
      sense: "In 9 more microseconds the news arrives with a flash, and then the arrow turns to the wall.",
    },
    // Two electrons fly past each other, and the forces on them are not equal and opposite.
    fev09w: {
      idea: "rings", level: 2, options: [null, { mistake: "only-the-particles" }, { mistake: "only-the-particles" }],
      solution: ["Each electron feels the field at its own place. One may be beside the path of the other and feel a magnetic force, while the other is straight ahead and feels none.", "So the forces really differ. The laws behind them have been tested very well.", "With unequal forces the momentum of the two electrons together changes.", "Momentum as a whole does not change. So a third partner takes up the difference, and that is the field."],
      sense: "A push does not jump from one electron to the other. It goes through the field, and for a while the field has it.",
    },
    // Imagine a flat world with only two directions of space, x and y, and time.
    "787r3o": {
      idea: "pairs", level: 2, options: [{ mistake: "b-is-an-arrow" }, null, { mistake: "wrong-regime" }],
      solution: ["The numbers of the field belong to pairs of labels. Here the labels are t, x and y.", "The pairs are tx, ty and xy. That is all.", "The two with t are the electric field, E_x and E_y.", "The one without t is the magnetic field, a single number. Together that makes three."],
      sense: "A coin that turns on a table takes one number as well: how fast, and with a sign for the way around. No axis is needed.",
    },
    // Somewhere there is a pure magnetic field of 3 units. You fly straight across it at 0.8.
    "1v5xdw0": {
      idea: "mixing", level: 2,
      typed: [
        { value: 2.4, why: "The root is missing. At 0.8 of light speed it makes the field a good deal stronger.", mistake: "one-part-only", work: ["0.8 × 3 = 2.4"] },
        { value: 5, why: "That is the magnetic field that you find. The electric one has the speed in it as well.", mistake: "stopped-early", work: ["3 / 0.6 = 5"] },
        { value: 1.44, why: "You multiplied by the root. It stands below the line.", mistake: "upside-down", work: ["0.8 × 3 × 0.6 = 1.44"] },
        { value: 0, why: "Someone at rest finds no electric field. But you move across the magnetic one, and for you there is one.", mistake: "same-field-for-all" },
      ],
      solution: ["You fly straight across the field, so use the rule for “across”: new E = (E + v × B)/√(1 − v²).", "E is zero at rest, so only v × B is on top: 0.8 × 3 = 2.4.", "Divide by the root: 2.4 / 0.6 = 4."],
      sense: "Your magnetic field is 3 / 0.6 = 5. Then E² − B² is 16 − 25 = −9, just as 0 − 9 for someone at rest.",
    },
    // A beam of electrons goes straight through a region with E = 30,000 V/m and B = 0.01 T.
    "31qsmb": {
      idea: "unchanged", level: 1,
      typed: [
        { value: 300, why: "You multiplied the two fields. But with a stronger magnet a slower beam is enough, so B belongs below the line.", mistake: "upside-down", work: ["30,000 × 0.01 = 300"] },
        { value: 300000, why: "That is the speed of light. E = c B holds in a light wave, and electrons are slower.", mistake: "wrong-regime" },
        { value: 3e6, why: "That is right in meters per second. The question asks for kilometers per second.", mistake: "stopped-early", work: ["30,000 / 0.01 = 3,000,000 m/s"] },
      ],
      solution: ["Two forces act on each electron: the electric one, q E, and the magnetic one, q v B. They point opposite ways.", "They cancel when q E = q v B. The charge drops out: E = v B.", "v = E/B = 30,000 / 0.01 = 3,000,000 m/s.", "Divide by 1,000: 3,000 km/s."],
      sense: "That is a hundredth of light speed. Only about 26 volts are enough to give it to an electron. Slower ones are pushed aside by E here, and faster ones by B.",
    },
    // You find a pure magnetic field. Can someone else find a pure electric field in the same place?
    "14c2zlz": {
      idea: "unchanged", level: 2, options: [{ mistake: "only-electricity" }, { mistake: "only-electricity" }, null],
      solution: ["All observers agree on E² − c² B².", "For you E is zero, so this number is −c² B², below zero.", "For a purely electric field it would be E², above zero.", "One and the same number cannot be both. So nobody finds a purely electric field there, at any speed."],
      sense: "Whoever flies across the field finds some E, about v B at everyday speeds, but always an even larger c B beside it.",
    },
    // An airplane has wings 50 m from tip to tip and flies at 250 m/s in 0.00005 T.
    "12i643f": {
      idea: "on-board", level: 1,
      typed: [
        { value: 0.0125, why: "That is the electric field on board, in volts per meter. The wings are 50 meters long.", mistake: "stopped-early", work: ["250 × 0.00005 = 0.0125 V/m"] },
        { value: 0.00001, why: "You divided by the speed. A faster airplane must have more voltage, not less.", mistake: "upside-down", work: ["0.00005 × 50 / 250 = 0.00001"] },
        { value: 0.3125, why: "You took half the wings, from the middle to one tip. Asked was the voltage from tip to tip.", mistake: "one-part-only", work: ["250 × 0.00005 × 25 = 0.3125"] },
        { value: 0, why: "On the ground there is only a magnetic field. But on board there is an electric one as well.", mistake: "same-field-for-all" },
      ],
      solution: ["The airplane moves at a right angle through a field of 0.00005 T. So on board there is an electric field v B along the wings.", "E = 250 × 0.00005 = 0.0125 V/m. At this speed the root in the rule is as good as 1.", "Over 50 m that makes 0.0125 × 50 = 0.625 V."],
      sense: "Less than half of what a small battery gives, and nobody on board notices it.",
    },
    // Could the airplane use this voltage to light a lamp in the cabin?
    xz567a: {
      idea: "on-board", level: 2, options: [null, { mistake: "forgot-the-wires" }, { mistake: "along-across" }],
      solution: ["A lamp needs a current, and a current needs a closed loop: the wing, the wires and the lamp.", "The wires fly along with the wing, through the same field. In them there is the same push v B.", "Go around the loop. Along the wing the push goes with you, and along the wires the same push goes against you.", "The sum is zero, so no current flows and the lamp stays dark."],
      sense: "The flux through the loop does not change while it flies through an even field. The flux rule says the same: no change, no voltage around the loop.",
    },
    // An electron starts from rest and crosses a voltage of 511,000 V.
    "52a2jk": {
      idea: "law-of-motion", level: 2,
      typed: [
        { value: 1.414, why: "That comes from Newton's ½ m v² = m c². It is faster than light, so the rule has failed here.", mistake: "wrong-regime", work: ["½ v² = 1 (in units of c²)", "v = √2 = 1.41"] },
        { value: 0.5, why: "½ is the root √(1 − v²), not the speed.", mistake: "stopped-early", work: ["root = m c² / (2 m c²) = ½"] },
        { value: 0.75, why: "That is v² as a share of c². The root is still to be taken.", mistake: "stopped-early", work: ["1 − ¼ = ¾"] },
        { value: 1, why: "Nothing with mass gets to light speed, however large the voltage. With the energy m c² it is still 13% below.", mistake: "wrong-regime" },
      ],
      solution: ["At rest the electron has the energy m c². The voltage adds another m c², so the total is 2 m c².", "Total energy is m c²/√(1 − v²/c²). So 1 divided by the root is 2, and the root is ½.", "Square it: 1 − v²/c² = ¼, so v²/c² = ¾.", "v = √0.75 = 0.866 of light speed."],
      sense: "Well below 1, as it must be. Twice this voltage brings it only to 0.943.",
    },
    // Physicists want to raise the energy of protons in a ring. Which field must do it?
    nvog2f: {
      idea: "law-of-motion", level: 1, options: [{ mistake: "magnet-gives-energy" }, null, { mistake: "magnet-gives-energy" }],
      solution: ["Work is force along the motion times way.", "The magnetic force is q v × B, at a right angle to v at every moment. It has no part along the motion, so it gives no energy.", "The electric force q E can point along the motion. It gives q E · v in each second.", "So an electric field along the path has to do it. The magnets have another job: they keep the protons on the ring."],
      sense: "In the largest ring, which is 27 km long, the electric fields fill only a few meters. The protons come past them more than 11,000 times a second.",
    },
  },
};
