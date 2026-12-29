/** Tensors: tables that turn one arrow into another, in crystals, spinning bodies, cut steel and empty space. */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, EPSILON, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "one-number", habit: "limits", name: "Trusted one number for all directions",
    thinking: "Until now one number was always enough: the stiffness of a spring, the resistance of a wire, the χ of glass. With one number the answer points along the push, and nearly everything in daily life seems to work like that.",
    why: [
      "Put a toy car on the table and push its middle with a fingertip at a slant, half along the car and half across it. It doesn't go your way. It rolls off along its wheels, because that's easy, and hardly moves sideways. A ski on snow and a skate on ice do the same.",
      "One number multiplies every part of the push by the same amount, so it can never turn an arrow. But if one direction responds more easily than another, the parts get multiplied by different numbers, and the arrow turns.",
    ],
    fix: "Split the push into a part along the easy line and a part across it. Multiply each part by its own response, then put the two back together.",
    always: "Split the push, multiply each part by its own number, and put them together.",
  },
  {
    id: "mixed-letters", habit: "names", name: "Mixed up the two letters",
    thinking: "Every entry has two small letters, and nothing about them tells you which is which. So you used one letter for the other one's job, or went down a column instead of along a row.",
    why: [
      "Think of a table of flights where the row says where you land and the column says where you took off. London to Tokyo and Tokyo to London are in two different places, even though it's the same two cities.",
      "Here the first letter says which way the answer points, and the second says which way the push points, or which way the cut faces. So for the part of the answer along x, every number you need starts with x, and those are the numbers in the first row.",
    ],
    fix: "Say it in words before you pick a number: the answer along this, from a push along that.",
    always: "First letter for the answer, second letter for the push or the cut.",
  },
  {
    id: "diagonal-only", habit: "part", name: "Left out the crooked entries",
    thinking: "For the answer along x you took the number that links x with x, which is often the largest one. The others look small, or as if they belonged to some other direction, so they're easy to pass over.",
    why: [
      "Push only along y. If the entries off the diagonal didn't matter, nothing at all would happen along x. But with the rows (4, 1) and (1, 3) you get 1 along x for every unit of push along y.",
      "If you leave those entries out, you're treating a slanted crystal as if it were lined up with your axes. They're exactly what tells you that it isn't.",
    ],
    fix: "Go along the whole row. Multiply each entry by the part of the push that belongs to its column, and add them all.",
    always: "Use the whole row, not just the number on the diagonal.",
  },
  {
    id: "only-once", habit: "scaling", name: "Counted something once that counts twice",
    thinking: "You knew what matters here, whether it's the slant, the strength of the field or a crooked entry. But you only counted it once. It has two jobs to do, and the second one is hard to notice.",
    why: [
      "Take a cut through a bar that's being pulled. When you slant the cut, two things happen. The same force is spread over a larger cut, which brings in one cosine. And only part of that force points straight out of the cut, which brings in another. That's why it's cos² θ.",
      "Fields work the same way. If you double the field between two plates, there's twice the charge on them, and each charge is pulled twice as hard. So the force is four times as large, not twice.",
    ],
    fix: "Count the jobs: one for the push or the area, and one for the part of the answer you want. Write down a factor for each.",
    always: "Two letters, two cosines. And a field counts squared: it takes more charge, and pulls harder on it.",
  },
  {
    id: "other-line", habit: "direction", name: "Took along for across",
    thinking: "Everything here comes in pairs: along and across, cosine and sine, pull and push. You knew there were two of them, and you picked the other one.",
    why: [
      "An extreme case tells you which is which. At 0° the arrow lies right on the line, and cos 0° is 1. So the part along the line you measure the angle from is the cosine. At 90° nothing is left along that line, and cos 90° is 0.",
      "For field lines, think of two magnets that hold together. The lines run from one to the other, and the magnets are pulled along them. Between two equal poles the lines get bent aside, and there they push each other away sideways.",
    ],
    fix: "Before you calculate, put in 0° and ask what has to come out. Only one of the two formulas gives that.",
    always: "Test it at 0 degrees: everything along the line, nothing across.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "You had the right pieces, but a sign got lost on the way. Maybe two minus signs met, or maybe the question only asks how large something is, so the sign didn't seem to matter.",
    why: [
      "A ball at (−1, −1) is on the other side of both axes, so x times y is +1, just as it is for its partner at (1, 1). The two don't cancel, they help each other. If they did cancel, a slanted stick would spin without any wobble, and it doesn't.",
      "It matters the other way around too. A negative crooked entry says that the answer leans to the other side, so if you lose the sign, you get a crystal with its slant mirrored.",
    ],
    fix: "Write the sign in front of every part before you multiply, and count the minus signs. Two of them make a plus.",
    always: "Give every part its sign first, and only then multiply.",
  },
  {
    id: "lost-half", habit: "part", name: "Put the half in the wrong place",
    thinking: "You used the right things, and only the ½ went wrong. It's missing, or it's somewhere it doesn't belong. That happens easily, because the ½ isn't one of the numbers you're given. It comes from the way something grows or slants.",
    why: [
      "Stretch a spring until it pulls with 10 newtons. At the beginning it hardly pulled at all, so on the way it pulled with 5 on average, and the energy is half of 10 times the distance.",
      "Two charged plates are similar. In front of the charge there's the full field and behind it there's none, so on average it feels half. And at 45° sine and cosine are both 0.707, and 0.707 × 0.707 is one half.",
      "If there's no reason like that, there's no half. A bag you lift weighs 10 newtons from start to finish, so the work is the full 10 times the height.",
    ],
    fix: "Ask whether the thing was there in full from the start, on both sides, and in the right direction. If it was, there's no half. If it wasn't, look for one.",
    always: "Grown from nothing, or at 45 degrees? Then there's a half. There in full from the start? Then there isn't.",
  },
  {
    id: "table-is-thing", habit: "viewpoint", name: "Took the table for the thing itself",
    thinking: "The numbers in the table are all you've been given, so it feels as if they are the crystal. If they change, the crystal seems to have changed, and x and y seem to be real lines inside it.",
    why: [
      "Two people describe the same house. One says the door is on the left, the other says it's at the back. They're standing in different places, but the house hasn't moved.",
      "x and y are just lines that somebody chose. If you turn them, every entry changes, the way the parts of an arrow do. What doesn't change belongs to the crystal: its strongest and weakest response, the lines they lie along, and the sum along the diagonal.",
    ],
    fix: "Ask which statement would still be true if someone had chosen different axes.",
    always: "People choose the axes, so ask what stays the same when you turn them.",
  },
  {
    id: "looks-decide", habit: "picture", name: "Let the shape decide",
    thinking: "You went by the shape. A cube has edges and corners, a block has a near side and a far side, and it's natural to think that what you can see is what counts.",
    why: [
      "The electrons inside don't know where the block ends. They feel the field where they are, and they move where it's easy. If you cut another block from the same crystal at a different slant, the crystal inside responds just as before.",
      "And a cube is less special than it looks. Push along two of its edges at once. Both parts get the same response, so the answer points along the push, just as it does along a single edge.",
    ],
    fix: "Forget the outline. Split the push along the lines of the crystal and ask how strong the response to each part is.",
    always: "Ask how each part of the push is answered, not how the block looks.",
  },
  {
    id: "center-is-enough", habit: "limits", name: "Thought balanced at rest means always balanced",
    thinking: "The wheel stays put in any position, so it seems perfectly balanced. If it still shakes, then somebody must have balanced it badly, or the speed must have changed something in the wheel.",
    why: [
      "Hold a stick by its middle, at a slant, and twirl it between your palms around a vertical line. Its center of mass stays on the axis the whole time, and yet you feel it tug at your hands, first to one side and then to the other.",
      "At rest only the weights count, and they can cancel even if one sits at the inner rim and the other at the outer rim. But in motion each one pulls outward at its own place along the axle. Two equal pulls in opposite directions that aren't directly across from each other make a twist.",
    ],
    fix: "Check two things. Is the center of mass on the axis, and is the axis a principal axis? For the second you need the products x times y.",
    always: "Center of mass on the axis is one test. A principal axis is the second.",
  },
  {
    id: "straight-cut-only", habit: "limits", name: "Looked only at the straight case",
    thinking: "You took the case that's easiest to picture: straight across, straight along or straight down. You know the answer there, and it seems a slanted cut should be about the same.",
    why: [
      "Glue a paper strip together along a slanted seam and pull on its ends. The two halves don't just try to come apart, they also try to slide past each other. With a straight seam nothing would slide. The pull is the same, and only the cut is different.",
      "So there's sliding hidden in a straight pull, and there's a pull hidden in a twist. They show up on slanted cuts, and that's often where things break.",
    ],
    fix: "Turn the cut in your mind from 0° to 90°, and at each slant ask how much pulls the faces apart and how much slides them.",
    always: "Look at the slanted cuts too, because things break where it's worst.",
  },
  {
    id: "arrow-for-a-pair", habit: "names", name: "Thought that direction means arrow",
    thinking: "An arrow is the first thing with a direction that we all learn about, and for a long time it's the only one. So anything that has to do with direction seems to be an arrow, with as many numbers as an arrow has.",
    why: [
      "Turn a steering wheel. Which way does the turn point? Not left, and not up. It goes around, in the plane of the wheel. To describe it you need a pair of directions, the one you turn from and the one you turn toward.",
      "In space there happen to be three pairs, yz, zx and xy, just as many as there are directions. That's why we can draw a turn as an arrow. In a flat sheet there's only one pair, and with four directions there would be six.",
    ],
    fix: "Ask how many directions you need to describe it: none for a number, one for an arrow, two for a twist or a table.",
    always: "Count the letters: none, one or two. A twist needs a pair.",
  },
  {
    id: "added-choices", habit: "adding", name: "Added choices instead of multiplying",
    thinking: "You counted the choices for each letter and then put them together with a plus. That makes sense, because \"together\" does sound like adding.",
    why: [
      "Say you have 3 shirts and 4 pairs of pants. How many outfits is that? Not 7. Each shirt goes with each pair of pants, so it's 3 × 4 = 12, and you could lay them all out on the bed and count.",
      "An entry in a table is like an outfit, because every direction of the answer goes with every direction of the push. So 3 and 3 make 9 entries. And if the push is itself a table with 9 entries, then 3 directions for the answer make 27.",
    ],
    fix: "Ask whether each choice goes with every other one. If it does, multiply.",
    always: "If each one goes with each of the others, multiply.",
  },
  {
    id: "space-is-nothing", habit: "everyday", name: "Thought only matter can push",
    thinking: "Whatever pushes or pulls in daily life is made of something: a hand, a rope, the air. So where there's a force you expect some material to pass it on, and empty space doesn't look like it could.",
    why: [
      "Put two magnets in a jar and pump out all the air, and they attract each other just as strongly. Many satellites turn themselves with electric coils that push against the Earth's magnetic field, hundreds of kilometers up, where there's hardly any air. So the force doesn't need any material in between.",
      "What is in between is the field. It holds energy, and light carries that energy through empty space, along with momentum. And momentum handed over through a surface every second is exactly what we call a force.",
    ],
    fix: "Ask where the field lines run. They pull along their length and push across it, and that's the whole force.",
    always: "Follow the field lines. They pull along and push across.",
  },
  {
    id: "anything-goes", habit: "limits", name: "Thought anything can happen in a crystal",
    thinking: "You've just learned that a crystal responds differently in different directions. So it seems that its nine numbers could be anything at all, especially if it has no symmetry.",
    why: [
      "Try it with numbers. Suppose a push along x moved charge along y twice as well as the other way around. Now switch on x, switch on y, switch off x and switch off y, and you get back more than you paid. Do it a million times a second, and a small stone would light your house forever.",
      "Nobody has a stone like that. So the two entries that link the same pair of directions must be equal in every crystal, however irregular it is. That rule comes from energy, not from symmetry.",
    ],
    fix: "Keep two questions apart. What does the shape of this crystal require, and what does energy require of every crystal?",
    always: "Flip the table over its diagonal. If energy is stored, it stays the same.",
  },
  {
    id: "other-question", habit: "reading", name: "Answered the question next door",
    thinking: "What you used is true, and it's very close to what was asked. It might be a step on the way there, or one step too far, or the same thing for a neighboring quantity.",
    why: [
      "This happens a lot with tables, because one calculation gives you several true numbers: the part along x, the part along y, the size and the angle. Each of them answers a different question.",
      "A quick test is to put your number back into the last sentence of the question. “The part along y is 7.” Is that what was asked, with these letters and this unit?",
    ],
    fix: "Read the last sentence again and underline what it wants: which letter, which quantity, before or after.",
    always: "Put your number into the last sentence and see if it fits.",
  },
];

const rad = Math.PI / 180;
const cos = (d: number) => Math.cos(d * rad), sin = (d: number) => Math.sin(d * rad), angleOf = (up: number, across: number) => Math.atan2(up, across) / rad;
/** A number inside a product: negative ones get brackets. */
const br = (n: number, digits = 3) => (n < 0 ? `(${num(n, digits)})` : num(n, digits));
const row = (p: number, q: number) => `(${num(p)}, ${num(q)})`;
/** The same answer found another way: turn the axes to the easy line, answer there, and turn back. */
function bySplitting(p: number, q: number, r: number, X: number, Y: number): [x: number, y: number] {
  const t = Math.atan2(2 * q, p - r) / 2, c = Math.cos(t), s = Math.sin(t), easy = p * c * c + 2 * q * c * s + r * s * s, hard = p + r - easy;
  const along = (X * c + Y * s) * easy, across = (-X * s + Y * c) * hard;
  return [along * c - across * s, along * s + across * c];
}
/** Whole numbers for a symmetrical table that answers every push forward. */
function someTable(r: Random): [p: number, q: number, r: number] | null {
  const p = r.int(2, 9), t = r.int(2, 9), q = r.not(-3, 3, [0]);
  return p * t > q * q + 1 && p !== t ? [p, q, t] : null;
}

/** Things with a table of their own: what goes in, what comes out, and in which unit. */
const RIGS: { set: (rows: string, X: string, Y: string) => string; part: (k: string) => string; unit: string; push: string; answer: string }[] = [
  { set: (rows, X, Y) => `In a flat crystal the table of the electric response has the rows ${rows}. The field has the part ${X} along x and ${Y} along y.`, part: (k) => `How large is the part of P along ${k}?`, unit: "", push: "field", answer: "P" },
  { set: (rows, X, Y) => `A small ball is held by slanted springs. The table with the rows ${rows} tells you how many millimeters it moves for each newton. You push with ${X} N along x and ${Y} N along y.`, part: (k) => `How many millimeters does it move along ${k}?`, unit: "mm", push: "push", answer: "motion" },
  { set: (rows, X, Y) => `A plate of carbon fiber is cut at a slant. Its table for the flow of heat has the rows ${rows}, in watts per square meter for each degree per meter. The temperature drops by ${X} °C per meter along x and by ${Y} °C per meter along y.`, part: (k) => `How much heat flows along ${k}, in watts per square meter?`, unit: "W/m²", push: "temperature drop", answer: "flow" },
  { set: (rows, X, Y) => `A thin sheet of a layered crystal has a table for the current with the rows ${rows}, in amperes per meter of width for each volt per meter. The field is ${X} V/m along x and ${Y} V/m along y.`, part: (k) => `How large is the current along ${k}, in amperes per meter?`, unit: "A/m", push: "field", answer: "current" },
];
/** What flows or moves more easily along one line, and by how much. */
const EASY: { thing: string; ratios: readonly number[]; line: string; push: string; answer: string; wish: string; aim: string }[] = [
  { thing: "Heat flows through oak", ratios: [1.8, 2, 2.2], line: "the grain", push: "The temperature falls most quickly", answer: "does the heat flow", wish: "the heat to flow", aim: "must the temperature fall most quickly" },
  { thing: "Heat flows through a plate of carbon fiber", ratios: [5, 8, 10], line: "the fibers", push: "The temperature falls most quickly", answer: "does the heat flow", wish: "the heat to flow", aim: "must the temperature fall most quickly" },
  { thing: "The charges in a certain crystal shift", ratios: [1.5, 2, 2.5, 3], line: "the easy line", push: "The field points", answer: "does P point", wish: "P to point", aim: "must the field point" },
  { thing: "A current runs through a layered crystal", ratios: [4, 6, 10, 20], line: "the layers", push: "The field points", answer: "does the current run", wish: "the current to run", aim: "must the field point" },
  { thing: "Water seeps through layered sand", ratios: [3, 5, 10], line: "the layers", push: "The pressure falls most quickly", answer: "does the water move", wish: "the water to move", aim: "must the pressure fall most quickly" },
];

const table: Idea = {
  id: "table", name: "Row times push", spot: "You're given a table with rows, or a material that responds more easily along one line, and you're asked for a part of the answer or for its direction.",
  teach: [
    "Think of a kitchen. A batch of waffles takes 4 eggs and 1 cup of sugar, and a batch of cookies takes 1 egg and 3 cups of sugar. How many eggs do you need for 1 batch of waffles and 2 of cookies? Go along the egg row: 4 × 1 + 1 × 2 = 6. For the sugar, go along the sugar row: 1 × 1 + 3 × 2 = 7.",
    "A tensor is a table like that, here with the rows (4, 1) and (1, 3). What you want to bake is the push, with its two parts, and what you have to buy is the answer, with its two parts. Each row collects everything that goes into one part of the answer.",
    "So why does the answer point a different way than the push? It's easiest to see if you lay the axes along the easy line and across it. Say the response is 5 along the line and 1 across it. A push with equal parts, 1 and 1, comes out as 5 and 1. It got stretched more one way than the other, so it swings toward the easy line.",
    "A single number stretches both parts by the same amount and can never do that. That's the whole reason we need a table.",
  ],
  see: {
    demo: { plot: "crystallean" },
    guess: "Set the ratio to 6 and the field to 60°, which is closer to the hard line than to the easy one. Where will the answer point? Still beyond 45°, or closer to the easy line?",
    saw: "It points at only 16.1°, so it has leaned almost 44° away from the field. The part of the field along the easy line is the smaller one, but the response to it is six times as strong. At 0° and at 90° there's no lean at all, however large you make the ratio.",
  },
  plan: ["Write down the parts of the push, each with its sign.", "For the part of the answer along x take the first row, and for y the second. Multiply each entry by the part of the push that belongs to its column.", "Add up the whole row.", "For the direction, divide the part up by the part across. That's the tangent of the angle.", "Check that the answer has swung from the push toward the easy line."],
  say: {
    ask: "How can a push to the northeast make something move almost due east?",
    points: ["Split the push into an eastward and a northward part", "Each part gets its own response", "If east is easy and north is hard, the eastward part of the answer is much larger", "Put together, the arrow points nearly east"],
    model: "Split the push into two equal parts, one to the east and one to the north. Now suppose the thing moves ten times as easily to the east, like a drawer on its rails. Then the eastward part of the answer is ten times the northward part, and when you put the two together, the arrow points nearly east. Nothing pulled it off course. The two parts just got different responses.",
  },
  step: "Work one through",
  before: { lesson: "vectors", what: "how to split an arrow into parts along x and y and put it back together" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const t = someTable(r), rig = r.pick(RIGS), X = r.pick([1, 2, 3, 4, 5, -1, -2, -3]), Y = r.pick([1, 2, 3, 4, 5, -2, -3]), first = r.chance(0.5);
      if (!t || (X < 0 && Y < 0) || (rig.unit === "W/m²" && (X < 0 || Y < 0))) return null;
      const [p, q, s] = t, [m, n] = first ? [p, q] : [q, s], value = m * X + n * Y, k = first ? "x" : "y", other = first ? q * X + s * Y : p * X + q * Y, own = first ? p * X : s * Y, crossed = m * Y + n * X, flipped = Math.abs(m * X) + Math.abs(n * Y);
      if (Math.abs(value) < 2 || other * X === value * Y || other * Y === value * X) return null;
      return {
        question: `${rig.set(`${row(p, q)} and ${row(q, s)}`, num(X), num(Y))} ${rig.part(k)}`,
        right: { value, why: `Go along the ${first ? "first" : "second"} row: ${br(m)} × ${br(X)} + ${br(n)} × ${br(Y)} = ${num(value)}.` },
        wrong: [
          { value: own, why: `You used only the entry on the diagonal. But the ${rig.push} along ${first ? "y" : "x"} contributes something along ${k} too: ${br(q)} × ${br(first ? Y : X)} = ${num(first ? q * Y : q * X)}.`, mistake: "diagonal-only", work: [`${br(first ? p : s)} × ${br(first ? X : Y)} = ${num(own)}`] },
          { value: other, why: `That's the part along ${first ? "y" : "x"}. For the part along ${k} you need the ${first ? "first" : "second"} row.`, mistake: "mixed-letters", work: [`${br(first ? q : p)} × ${br(X)} + ${br(first ? s : q)} × ${br(Y)} = ${num(other)}`] },
          { value: crossed, why: `You have the right row, but its numbers got the wrong parts. The first number goes with the ${rig.push} along x, and the second with the one along y.`, mistake: "mixed-letters", work: [`${br(m)} × ${br(Y)} + ${br(n)} × ${br(X)} = ${num(crossed)}`] },
          ...(m * X < 0 || n * Y < 0 ? [{ value: flipped, why: "A minus sign got lost on the way. Give each piece its sign before you add.", mistake: "lost-sign", work: [`${num(Math.abs(m * X))} + ${num(Math.abs(n * Y))} = ${num(flipped)}`] }] : []),
        ],
        typed: { unit: rig.unit, hint: `For the part along ${k}, go along the ${first ? "first" : "second"} row and multiply each number by the ${rig.push} that belongs to its column.` },
        solution: [`The part of the answer along ${k} comes from the ${first ? "first" : "second"} row, ${row(m, n)}.`, `The ${rig.push} along x gives ${br(m)} × ${br(X)} = ${num(m * X)}, and the one along y gives ${br(n)} × ${br(Y)} = ${num(n * Y)}.`, `The answers add up: ${num(m * X)} ${plus(n * Y)} = ${num(value)}.`],
        sense: `The other row gives ${num(other)} along ${first ? "y" : "x"}. The ${rig.push} has the parts ${num(X)} and ${num(Y)}, so the two arrows don't point the same way.`,
        proof: () => bySplitting(p, q, s, X, Y)[first ? 0 : 1],
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const { thing, ratios, line, push, answer } = r.pick(EASY), k = r.pick(ratios), at = r.pick([20, 30, 40, 45, 50, 60, 70, 75, 80]), value = Math.atan(Math.tan(at * rad) / k) / rad;
        return {
          question: `${thing} ${num(k)} times as easily along ${line} as across. ${push} in a direction ${at}° away from ${line}. At what angle to ${line} ${answer}?`,
          right: { value, why: `The answer has the part ${num(k)} × cos ${at}° = ${num(k * cos(at))} along ${line} and sin ${at}° = ${num(sin(at))} across. The tangent is ${num(sin(at))} / ${num(k * cos(at))}, which belongs to ${num(value)}°.` },
          wrong: [
            { value: at, why: `That would be right if every direction responded equally well. But here the response along ${line} is ${num(k)} times as strong.`, mistake: "one-number", work: [`The answer points along the push: ${at}°`] },
            { value: Math.atan(Math.tan(at * rad) * k) / rad, why: `You made it lean the wrong way. It's the part along ${line} that has to grow, not the part across.`, mistake: "other-line", work: [`tangent = ${num(k)} × ${num(Math.tan(at * rad))} = ${num(k * Math.tan(at * rad))}`, `The angle is ${num(Math.atan(Math.tan(at * rad) * k) / rad)}°`] },
            { value: 90 - value, why: `That's the angle to the line straight across. The question asks for the angle to ${line}.`, mistake: "other-line", work: [`90 − ${num(value)} = ${num(90 - value)}°`] },
          ],
          typed: { unit: "°", hint: `Split the push into cos ${at}° along ${line} and sin ${at}° across, and multiply only the first part by ${num(k)}.` },
          solution: [`Take a push of size 1 and split it into cos ${at}° = ${num(cos(at))} along ${line} and sin ${at}° = ${num(sin(at))} across.`, `Say each unit of push across gives 1 unit of answer. Then along ${line} it gives ${num(k)}, so the answer has the parts ${num(k)} × ${num(cos(at))} = ${num(k * cos(at))} and ${num(sin(at))}.`, `The tangent of its angle is ${num(sin(at))} / ${num(k * cos(at))} = ${num(sin(at) / (k * cos(at)))}, so the angle is ${num(value)}°.`],
          sense: `It lies between ${line} at 0° and the push at ${at}°, as it should, because the answer always swings toward the easy line.`,
          proof: () => solve((v) => Math.sin(v * rad) * k * cos(at) - Math.cos(v * rad) * sin(at), 0, 90),
        };
      }
      const t = someTable(r), X = r.int(1, 5), Y = r.int(0, 5);
      if (!t) return null;
      const [p, q, s] = t, Px = p * X + q * Y, Py = q * X + s * Y, value = angleOf(Py, Px), push = angleOf(Y, X);
      if (Px < 1 || Py < 1 || Math.abs(value - push) < 4) return null;
      const lean = r.chance(0.4), answer = lean ? Math.abs(value - push) : value;
      return {
        question: `The table of a flat crystal has the rows ${row(p, q)} and ${row(q, s)}. The field has the part ${X} along x and ${Y} along y. ${lean ? "How many degrees are there between the field and the answer P?" : "At what angle to the x axis does the answer P point?"}`,
        right: { value: answer, why: `P has the parts ${Px} and ${Py}, so it points at ${num(value)}°.${lean ? ` The field points at ${num(push)}°.` : ""}` },
        wrong: [
          { value: lean ? value : push, why: lean ? `That's where P points, measured from the x axis. The question asks how far that is from the field.` : `That's where the field points. A crystal's answer can point somewhere else.`, mistake: lean ? "other-question" : "one-number", work: [lean ? `tangent ${Py} / ${Px}, angle ${num(value)}°` : `tangent ${Y} / ${X}, angle ${num(push)}°`] },
          { value: lean ? Math.abs(angleOf(s * Y, p * X) - push) : angleOf(s * Y, p * X), why: "You left out the entries off the diagonal.", mistake: "diagonal-only", work: [`Parts ${p} × ${X} = ${p * X} and ${s} × ${Y} = ${s * Y}`, `They point at ${num(angleOf(s * Y, p * X))}°`] },
          { value: lean ? value + push : 90 - value, why: lean ? "You added the two angles. But both are measured from the x axis, toward the same side, so you need the difference." : "That's the angle to the y axis. For the angle to the x axis, the tangent is the part along y divided by the part along x.", mistake: lean ? "lost-sign" : "other-line", work: [lean ? `${num(value)} + ${num(push)} = ${num(value + push)}°` : `tangent ${Px} / ${Py}, angle ${num(90 - value)}°`] },
        ],
        typed: { unit: "°", hint: "Find both parts of P first. The tangent of the angle is the part along y divided by the part along x." },
        solution: [`The first row gives ${p} × ${X} + ${br(q)} × ${Y} = ${Px}, and the second gives ${br(q)} × ${X} + ${s} × ${Y} = ${Py}.`, `So P goes ${Py} up for ${Px} across. The tangent is ${num(Py / Px)}, and the angle is ${num(value)}°.`, `The field goes ${Y} up for ${X} across, so it points at ${num(push)}°.`, ...(lean ? [`That makes ${num(answer)}° between them.`] : [])],
        sense: "If one number did the job of the whole table, there would be no lean at all.",
        proof: () => { const [x, y] = bySplitting(p, q, s, X, Y); return lean ? Math.acos((x * X + y * Y) / Math.hypot(x, y) / Math.hypot(X, Y)) / rad : Math.acos(x / Math.hypot(x, y)) / rad; },
      };
    }
    if (r.chance(0.5)) {
      const { thing, ratios, line, wish, aim } = r.pick(EASY), k = r.pick(ratios), want = r.pick([15, 20, 25, 30, 35, 40, 45, 50, 60]), value = Math.atan(k * Math.tan(want * rad)) / rad;
      return {
        question: `${thing} ${num(k)} times as easily along ${line} as across. You want ${wish} exactly ${want}° away from ${line}. How many degrees away from ${line} ${aim}?`,
        right: { value, why: `Along ${line} a push gets ${num(k)} times the response, so the push needs ${num(k)} times the tangent of the answer: ${num(k)} × ${num(Math.tan(want * rad))} = ${num(k * Math.tan(want * rad))}, which gives ${num(value)}°.` },
        wrong: [
          { value: want, why: "The answer swings toward the easy line, so the push has to point farther away from it.", mistake: "one-number", work: [`Push along the wanted line: ${want}°`] },
          { value: Math.atan(Math.tan(want * rad) / k) / rad, why: `That's where the answer goes if you push at ${want}°. Here it's the other way around: you know the answer and you're looking for the push.`, mistake: "other-question", work: [`tangent ${num(Math.tan(want * rad))} / ${num(k)} = ${num(Math.tan(want * rad) / k)}`, `${num(Math.atan(Math.tan(want * rad) / k) / rad)}°`] },
          { value: 90 - value, why: `That's measured from the line straight across. The question measures from ${line}.`, mistake: "other-line", work: [`90 − ${num(value, 4)} = ${num(90 - value)}°`] },
        ],
        typed: { unit: "°", hint: "Start from the answer. How much push along and how much push across would give its two parts?" },
        solution: [`Take an answer of size 1. It has the part cos ${want}° = ${num(cos(want))} along ${line} and sin ${want}° = ${num(sin(want))} across.`, `Now work backward. Along ${line} the response is ${num(k)} times as strong, so there the push only has to be ${num(cos(want))} / ${num(k)} = ${num(cos(want) / k)}. Across, it has to be ${num(sin(want))}.`, `The tangent of the push is ${num(sin(want))} / ${num(cos(want) / k)} = ${num(k * Math.tan(want * rad))}, so it points ${num(value)}° away from ${line}.`],
        sense: `It's more than ${want}°, as it should be. You aim farther out, and the material pulls the answer back in.`,
        proof: () => solve((v) => Math.atan(Math.tan(v * rad) / k) / rad - want, 0, 89.99),
      };
    }
    const sizes = [r.pick([2, 3, 4, 5]), r.pick([2, 3, 5]), r.pick([2, 4])], d = [r.int(3, 8), r.int(3, 8), r.int(3, 8)], [u, v, w] = [r.not(-2, 3, [0]), r.int(-2, 2), r.not(-2, 2, [0])], T = [[d[0], u, v], [u, d[1], w], [v, w, d[2]]], E = [r.int(1, 4), r.int(1, 4), r.not(-2, 3, [0])], k = r.int(0, 2), name = ["x", "y", "z"][k];
    const value = T[k][0] * E[0] + T[k][1] * E[1] + T[k][2] * E[2], answers = sizes.map((n, j) => T.map((line) => line[j] * n)), raw = answers.reduce((s, a, j) => s + a[k] * E[j], 0), plain = T[k][k] * E[k];
    if (Math.abs(value) < 3) return null;
    return {
      question: `You make three measurements on a crystal, and each answer is given as its parts along x, y and z. A field of ${sizes[0]} along x alone gives (${answers[0].map((n) => num(n)).join(", ")}). A field of ${sizes[1]} along y alone gives (${answers[1].map((n) => num(n)).join(", ")}). A field of ${sizes[2]} along z alone gives (${answers[2].map((n) => num(n)).join(", ")}). Now the field has the parts ${E.map((n) => num(n)).join(", ")}. How large is the part of the answer along ${name}?`,
      right: { value, why: `One unit of field along x, y or z gives ${T[k].map((n) => num(n)).join(", ")} along ${name}. So the answer is ${T[k].map((n, j) => `${br(n)} × ${br(E[j])}`).join(" + ")} = ${num(value)}.` },
      wrong: [
        { value: raw, why: `The fields you measured with were ${sizes.join(", ")} units strong, not 1. Divide each answer by its field first.`, mistake: "other-question", work: [`${answers.map((a, j) => `${br(a[k])} × ${br(E[j])}`).join(" + ")} = ${num(raw)}`] },
        { value: plain, why: `You used only what the field along ${name} does along ${name}. The rest of the field can contribute something along ${name} too.`, mistake: "diagonal-only", work: [`${br(T[k][k])} × ${br(E[k])} = ${num(plain)}`] },
        { value: T[k].reduce((n, t, j) => n + Math.abs(t * E[j]), 0), why: "Not all of the pieces are positive. Some have to be subtracted.", mistake: "lost-sign", work: [`${T[k].map((t, j) => num(Math.abs(t * E[j]))).join(" + ")} = ${num(T[k].reduce((n, t, j) => n + Math.abs(t * E[j]), 0))}`] },
      ].filter((o) => Math.abs(o.value) > 0.5),
      typed: { unit: "", hint: `What does one unit of field along x give along ${name}? What about one along y, and one along z?` },
      solution: [`Divide each answer by the strength of its field. One unit along x gives ${num(answers[0][k])} / ${sizes[0]} = ${num(T[k][0])} along ${name}, one along y gives ${num(answers[1][k])} / ${sizes[1]} = ${num(T[k][1])}, and one along z gives ${num(answers[2][k])} / ${sizes[2]} = ${num(T[k][2])}.`, `These three numbers are the row of the table that makes ${name}.`, `Multiply them by the parts of the new field and add: ${T[k].map((n, j) => `${br(n)} × ${br(E[j])}`).join(" + ")} = ${num(value)}.`],
      sense: "Three measurements are enough to know the answer to every possible field, because answers add up.",
      // Another way: build the new field out of small pieces of the three measured ones, and count how many are used.
      proof: () => { let sum = 0; for (let j = 0; j < 3; j++) for (let i = 0; i < 100; i++) sum += (answers[j][k] * (E[j] / sizes[j])) / 100; return sum; },
    };
  },
};

/** Flat things with an easy line, what answers in them, and how many times better the easy line may really answer. */
const TURNABLE = [["a flat crystal", "the electric response", 1.2, 5], ["a wooden board", "the flow of heat", 1.5, 3], ["a sheet of a layered metal", "the current", 2, 12], ["a plate of carbon fiber", "the flow of heat", 3, 12]] as const;
const turned: Idea = {
  id: "turned", name: "The same thing from turned axes",
  spot: "The axes are turned by an angle and you're asked for an entry of the new table. Or you're given a table with crooked entries and look for its easy line.",
  teach: [
    "Hold a pencil level under a lamp, then tilt it. Its shadow on the table gets shorter, though the pencil stays the same. The parts of an arrow are shadows like that, with one cosine each. An entry of a table is a shadow taken twice, once because we split the push, and once more because we only ask for one part of the answer.",
    "Take a crystal with a response of 5 along its easy line and 1 across, and push with size 1 at 60° to that line. The part of the push along the line is cos 60° = ½, which gives 2.5. The part across is 0.87, which gives 0.87. Now ask how much of that lies along the push. The first piece contributes ½ of itself, 1.25, and the second 0.87 of itself, 0.75. Together that's 2, which is 5 cos² 60° + 1 sin² 60°.",
    "The rest of the answer lies across your push. That's the crooked entry, (b − a) sin θ cos θ. If a is larger than b it's negative, which means that the answer falls back toward the easy line.",
    "What stays the same when you turn? The first entry plus the last, because whatever one gains, the other loses. So if you know the response along the easy line and those two entries, you can find the response across it.",
  ],
  see: {
    demo: { plot: "turnedtable" },
    guess: "Set the easy response to 4, the other to 1 and the turn to 45°. What do you expect for the first entry: 4, 2.5 or 1? And for the first plus the last?",
    saw: "The first entry is 2.5, halfway between the two, and so is the last one. The crooked entry is −1.5. Now move the slider for the turn. Whatever one entry gains the other loses, and their sum stays at 5.",
  },
  plan: ["Find the easy line and the two responses, a along it and b across.", "Measure θ from the easy line to the new x. Test it at 0°, where the first entry must be a.", "The first entry is a cos² θ + b sin² θ, the last is a sin² θ + b cos² θ, and the crooked one is (b − a) sin θ cos θ.", "Check that the first plus the last is a + b.", "To find the easy line of a table, try a push along some line. If the answer lies along the same line, you've found an axis."],
  say: {
    ask: "Two people measure the same crystal, and their tables have quite different numbers. Is one of them wrong?",
    points: ["They've each chosen their own axes", "The entries are parts, and parts depend on the axes", "The crystal's strongest and weakest responses are the same for both", "So is the sum along the diagonal, which makes a quick check"],
    model: "Not necessarily. They may have chosen different directions for x and y, and the entries are parts along those lines. If you turn the axes the entries change, the way the shadow of a pencil does when you tilt it. To check, they can each add the first entry and the last. That sum is the same for every choice of axes, so if theirs agree, they may well have measured the same crystal.",
  },
  step: "A push along the new x",
  make: (r, level): Made | null => {
    const what = r.pick(TURNABLE), real = (a: number, c: number) => a / c >= what[2] && a / c <= what[3];
    if (level === 1) {
      const a = r.int(4, 12), c = r.int(1, 3), at = r.pick([15, 20, 25, 30, 35, 40, 45, 50, 60, 65, 70, 75]), first = r.chance(0.7), [m, n] = first ? [cos(at), sin(at)] : [sin(at), cos(at)], value = a * m * m + c * n * n, M = first ? "cos" : "sin", N = first ? "sin" : "cos";
      if (!real(a, c)) return null;
      return {
        question: `For ${what[1]} in ${what[0]} the table is as simple as it gets when x lies along the easy line: ${a} along the line, ${c} across it, and zeros off the diagonal. Now turn the axes by ${at}°. What is the ${first ? "first entry (push along x, answer along x)" : "last entry (push along y, answer along y)"} of the new table?`,
        right: { value, why: `${a} × ${M}² ${at}° + ${c} × ${N}² ${at}° = ${num(a * m * m)} + ${num(c * n * n)} = ${num(value)}.` },
        wrong: [
          { value: a * m + c * n, why: "You used each cosine and sine only once. First you split the push, and then you have to take a part of the answer as well.", mistake: "only-once", work: [`${a} × ${num(m)} + ${c} × ${num(n)} = ${num(a * m + c * n)}`] },
          { value: a * n * n + c * m * m, why: `That's the ${first ? "last" : "first"} entry. At 0° ${first ? "the first entry has to be" : "the last entry has to be"} ${first ? a : c}, but your formula gives ${first ? c : a}.`, mistake: "other-line", work: [`${a} × ${num(n * n)} + ${c} × ${num(m * m)} = ${num(a * n * n + c * m * m)}`] },
          { value: first ? a : c, why: "That's the entry before the turn. It belongs to the old axes, and the new ones are at a slant to the easy line.", mistake: "table-is-thing", work: [`Unchanged: ${first ? a : c}`] },
          { value: a * m * m, why: "That's only what comes from the easy line. The push has a part across it too.", mistake: "diagonal-only", work: [`${a} × ${num(m * m)} = ${num(a * m * m)}`] },
        ],
        typed: { unit: "", hint: "The angle comes in twice, so the cosine and the sine are squared. Test your formula at 0°." },
        solution: [`${first ? `A push along the new x has cos ${at}° = ${num(cos(at))} along the easy line and sin ${at}° = ${num(sin(at))} across.` : `A push along the new y has sin ${at}° = ${num(sin(at))} along the easy line and cos ${at}° = ${num(cos(at))} across. (Along the line it points backward, but that comes in twice, so the minus signs cancel.)`}`, `That gives ${a} × ${num(m)} = ${num(a * m)} along the easy line and ${c} × ${num(n)} = ${num(c * n)} across.`, `To find how much of this lies along the push, multiply by the same two numbers again: ${num(a * m)} × ${num(m)} + ${num(c * n)} × ${num(n)} = ${num(value)}.`],
        sense: `It lies between ${c} and ${a}, as it has to. The ${first ? "last" : "first"} entry is ${num(a + c - value)}, and the two together make ${a + c} again.`,
        proof: () => { const E = [first ? cos(at) : -sin(at), first ? sin(at) : cos(at)], P = [a * E[0], c * E[1]], size = Math.hypot(P[0], P[1]); return size * Math.cos(Math.atan2(P[1], P[0]) - Math.atan2(E[1], E[0])); },
      };
    }
    if (level === 2) {
      const a = r.int(4, 12), c = r.int(1, 3), at = r.pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70]), kind = r.int(0, 2), first = a * cos(at) ** 2 + c * sin(at) ** 2;
      if (!real(a, c)) return null;
      if (kind === 0) {
        const value = (c - a) * sin(at) * cos(at);
        return {
          question: `In ${what[0]}, ${what[1]} is ${a} along the easy line and ${c} across it, for each unit of push. The x axis is turned by ${at}° from the easy line, and y is at right angles to it. What is the crooked entry of the table (push along x, answer along y), with its sign?`,
          right: { value, why: `(b − a) sin θ cos θ = (${c} − ${a}) × ${num(sin(at), 4)} × ${num(cos(at), 4)} = ${num(value)}.` },
          wrong: [
            { value: -value, why: "You have the right size. But the answer falls back from the new x toward the easy line, which is away from the new y, so the entry is negative.", mistake: "lost-sign", work: [`(${a} − ${c}) × ${num(sin(at), 4)} × ${num(cos(at), 4)} = ${num(-value)}`] },
            { value: (c - a) * sin(at), why: "The cosine is missing. You split the push first, and then you also have to take the part of the answer along the new y.", mistake: "only-once", work: [`(${c} − ${a}) × ${num(sin(at), 4)} = ${num((c - a) * sin(at))}`] },
            { value: first, why: "That's the first entry, the part of the answer along the push itself.", mistake: "mixed-letters", work: [`${a} cos² ${at}° + ${c} sin² ${at}° = ${num(first)}`] },
          ],
          typed: { unit: "", hint: "Find the two pieces of the answer. The one along the easy line counts against the new y." },
          solution: [`A push of size 1 along the new x has ${num(cos(at), 4)} along the easy line and ${num(sin(at), 4)} across.`, `That gives ${a} × ${num(cos(at), 4)} = ${num(a * cos(at), 4)} along the easy line and ${c} × ${num(sin(at), 4)} = ${num(c * sin(at), 4)} across.`, `The new y goes ${num(cos(at), 4)} across and ${num(sin(at), 4)} backward along the easy line.`, `So the part along it is ${num(c * sin(at), 4)} × ${num(cos(at), 4)} − ${num(a * cos(at), 4)} × ${num(sin(at), 4)} = ${num(value)}.`],
          sense: "The minus sign says that the answer leans away from the new y, back toward the easy line. If the two responses were equal, the entry would be zero.",
          proof: () => { const E = [cos(at), sin(at)], P = [a * E[0], c * E[1]]; return Math.hypot(P[0], P[1]) * Math.sin(Math.atan2(P[1], P[0]) - at * rad); },
        };
      }
      const seen = round(first, 3);
      if (kind === 1) return {
        question: `${capital(what[0])} is measured with turned axes, and the first entry of its table comes out as ${num(seen)}. From another sample, cut straight, you know that the response is ${a} along the easy line and ${c} across it. What must the last entry of the turned table be?`,
        right: { value: a + c - seen, why: `The first entry plus the last never changes. It's ${a} + ${c} = ${a + c}, so the last entry is ${a + c} − ${num(seen)} = ${num(a + c - seen)}.` },
        wrong: [
          { value: c, why: `The last entry is ${c} only when x lies along the easy line. Turning the axes changes both entries.`, mistake: "table-is-thing", work: [`The last entry stays ${c}`] },
          { value: seen, why: "The two entries are equal only at 45°, or when both responses are the same.", mistake: "one-number", work: [`Both entries ${num(seen)}`] },
          { value: a + c, why: "That's the sum of the two entries. Now subtract the first one.", mistake: "other-question", work: [`${a} + ${c} = ${a + c}`] },
        ],
        typed: { unit: "", hint: "Which quantity stays the same however you turn the axes?" },
        solution: [`The first entry is a cos² θ + b sin² θ, and the last is a sin² θ + b cos² θ.`, `Add them and you get a + b, because cos² θ + sin² θ = 1. The angle drops out.`, `Here a + b = ${a} + ${c} = ${a + c}, so the last entry is ${a + c} − ${num(seen)} = ${num(a + c - seen)}.`],
        sense: "Notice that you didn't even need to know the angle.",
        proof: () => { const t = solve((x) => a * cos(x) ** 2 + c * sin(x) ** 2 - seen, 0, 90); return a * sin(t) ** 2 + c * cos(t) ** 2; },
      };
      const value = Math.acos(Math.sqrt((seen - c) / (a - c))) / rad;
      return {
        question: `In ${what[0]}, ${what[1]} is ${a} along the easy line and ${c} across it, for each unit of push. You push along some other line and find that the part of the answer along that same line is ${num(seen)} for each unit of push. How many degrees is this line away from the easy one?`,
        right: { value, why: `From ${num(seen)} = ${a} cos² θ + ${c} sin² θ we get cos² θ = (${num(seen)} − ${c}) / (${a} − ${c}) = ${num((seen - c) / (a - c))}, so θ = ${num(value)}°.` },
        wrong: [
          { value: Math.acos((seen - c) / (a - c)) / rad, why: "That number is the cosine squared. Take the root before you look for the angle.", mistake: "only-once", work: [`cos θ = ${num((seen - c) / (a - c))}`, `θ = ${num(Math.acos((seen - c) / (a - c)) / rad)}°`] },
          { value: 90 - value, why: "That's the angle to the line straight across. Test it: near the easy line, the answer has to be close to the larger response.", mistake: "other-line", work: [`sin² θ = ${num((seen - c) / (a - c))}`, `θ = ${num(90 - value)}°`] },
          { value: Math.acos(Math.sqrt(seen / a)) / rad, why: `You left out the response across the easy line. Even at 90° the answer isn't zero, it's ${c}.`, mistake: "diagonal-only", work: [`cos² θ = ${num(seen)} / ${a} = ${num(seen / a)}`, `θ = ${num(Math.acos(Math.sqrt(seen / a)) / rad)}°`] },
        ],
        typed: { unit: "°", hint: "Write sin² θ as 1 − cos² θ. Then cos² θ is the only unknown." },
        solution: [`The part of the answer along the push is ${a} cos² θ + ${c} sin² θ.`, `Replace sin² θ with 1 − cos² θ, and it becomes ${c} + (${a} − ${c}) cos² θ = ${c} + ${a - c} cos² θ.`, `So cos² θ = (${num(seen)} − ${c}) / ${a - c} = ${num((seen - c) / (a - c))}, and cos θ = ${num(Math.sqrt((seen - c) / (a - c)))}.`, `That's the cosine of ${num(value)}°.`],
        sense: `At 0° you'd find ${a} and at 90° you'd find ${c}. ${num(seen)} is ${seen > (a + c) / 2 ? "closer to the first, so the angle is below 45°" : "closer to the second, so the angle is above 45°"}.`,
        proof: () => solve((x) => a * cos(x) ** 2 + c * sin(x) ** 2 - seen, 0, 90),
      };
    }
    const [m, n] = r.pick([[1, 1], [2, 1], [1, 2], [3, 1], [1, 3], [3, 2], [2, 3]] as const), N = m * m + n * n, c = r.int(1, 6), k = N === 2 ? r.pick([1, 2, 3, 4]) : r.pick(N > 9 ? [1] : [1, 2]), a = c + k * N, p = c + k * m * m, q = k * m * n, s = c + k * n * n;
    if (!real(a, c)) return null;
    const rows = `${row(p, q)} and ${row(q, s)}`, line = `${n} up for ${m} across`;
    if (r.chance(0.5)) return {
      question: `The table for ${what[1]} in ${what[0]} has the rows ${rows}. Somebody tells you that its easy line goes ${line}. How strong is the response straight across the easy line?`,
      right: { value: c, why: `The push (${m}, ${n}) gives (${a * m}, ${a * n}), so the response along the easy line is ${a}. The first entry plus the last is ${p} + ${s} = ${p + s}, which leaves ${p + s} − ${a} = ${c}.` },
      wrong: [
        { value: a, why: "That's the response along the easy line. The question asks for the one across it.", mistake: "other-line", work: [`${p} × ${m} + ${q} × ${n} = ${a * m}, which is ${a} × ${m}`] },
        { value: s, why: `${s} belongs to the y axis. But y is just a line that somebody chose, and it isn't at right angles to the easy line.`, mistake: "table-is-thing", work: [`The last entry: ${s}`] },
        { value: p + s, why: "That's the sum of both responses. Now subtract the one along the easy line.", mistake: "other-question", work: [`${p} + ${s} = ${p + s}`] },
      ],
      typed: { unit: "", hint: `Put the push (${m}, ${n}) into the table. The answer is a multiple of it. Then use the sum that never changes.` },
      solution: [`Push along the easy line with the parts ${m} and ${n}. The first row gives ${p} × ${m} + ${q} × ${n} = ${a * m}, and the second gives ${q} × ${m} + ${s} × ${n} = ${a * n}.`, `That's ${a} times the push, so the answer does lie along it, and the response along the easy line is ${a}.`, `The first entry plus the last is the same for all axes: ${p} + ${s} = ${p + s}. With axes along and across the easy line, it's ${a} plus the response across.`, `So the response across is ${p + s} − ${a} = ${c}.`],
      sense: `You can check it with the push (−${n}, ${m}), which points straight across. It gives (−${c * n}, ${c * m}), ${c === 1 ? "which is the push itself" : `just ${c} times the push`}.`,
      proof: () => { let least = Infinity; for (let i = 0; i < 3600; i++) { const x = cos(i / 20), y = sin(i / 20); least = Math.min(least, p * x * x + 2 * q * x * y + s * y * y); } return least; },
    };
    const lines: [number, number][] = [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [3, 1], [1, 3], [1, -1]], out = ([x, y]: readonly [number, number]) => [p * x + q * y, q * x + s * y] as const, tell = ([x, y]: readonly [number, number]) => (y === 0 ? "Along the x axis" : x === 0 ? "Along the y axis" : `${Math.abs(y)} ${y < 0 ? "down" : "up"} for ${x} across`);
    const bad = lines.filter((l) => { const [X, Y] = out(l); return Math.abs(X * l[1] - Y * l[0]) > 0.01; }), axis = bad.filter((l) => l[0] * l[1] === 0), slanted = bad.filter((l) => l[0] * l[1] !== 0);
    const choices = [...r.some(axis, 1), ...r.some(slanted, 2)];
    return {
      question: `The table for ${what[1]} in ${what[0]} has the rows ${rows}. Along which of these lines does the answer point exactly the way you push?`,
      right: { text: tell([m, n]), value: tell([m, n]), why: `The push (${m}, ${n}) gives (${a * m}, ${a * n}), which is ${a} times the push.` },
      wrong: choices.map((l) => ({ text: tell(l), value: tell(l), why: `The push (${num(l[0])}, ${num(l[1])}) gives (${num(out(l)[0])}, ${num(out(l)[1])}). That isn't a multiple of the push, so the answer leans.`, mistake: l[0] * l[1] === 0 ? "table-is-thing" : "one-number", work: [`${p} × ${br(l[0])} + ${q} × ${br(l[1])} = ${num(out(l)[0])}`, `${q} × ${br(l[0])} + ${s} × ${br(l[1])} = ${num(out(l)[1])}`] })),
      solution: ["Try each line. Put a push along it into the table and see whether the answer has the same slope.", `For (${m}, ${n}), the first row gives ${p} × ${m} + ${q} × ${n} = ${a * m}, and the second gives ${q} × ${m} + ${s} × ${n} = ${a * n}.`, `The answer (${a * m}, ${a * n}) is ${a} times (${m}, ${n}), so this line is a principal axis.`, `For the others the two parts grow by different factors, so the answer leans.`],
      sense: `The other axis is at right angles to it, with a response of ${c}. And ${a} + ${c} = ${p} + ${s}, as it must be.`,
      proof: () => { const t = Math.atan2(2 * q, p - s) / 2, slope = Math.tan(t); return tell([m, n]) === `${n} up for ${m} across` && Math.abs(slope - n / m) < 1e-9 ? `${n} up for ${m} across` : "no"; },
    };
  },
};

const symmetry: Idea = {
  id: "symmetry", name: "What symmetry leaves over", concept: true,
  spot: "You know the shape or the symmetry of a crystal or a body, and you're asked how its answer depends on direction, or how many numbers it takes.",
  teach: [
    "Mold a potato out of clay and close your eyes. A friend either turns it about some line, by any amount, or leaves it alone. If you can never tell which, the potato must be round about that line. The ellipsoid of a table is a very smooth potato like that, and it shows how strong the response is in each direction.",
    "If a crystal looks the same after some turn, its ellipsoid has to look the same too, so symmetry evens things out. With one special line and third, quarter or sixth turns about it, the ellipsoid is round about that line, like an egg or a coin, and you need two numbers. With quarter turns about two different lines, only a ball is left, and you need one.",
    "That feels wrong for a cube, because a cube has corners. But an ellipsoid doesn't. It's too smooth to tell an edge from a corner. You can also see it with parts. A push from corner to corner has equal parts along the three edges, each gets the same response, and so the answer has equal parts too.",
    "A crystal with less symmetry leaves more numbers open, up to six. Three say how strong the response is along each axis, and up to three more say how the axes lie.",
  ],
  see: {
    demo: { plot: "energyring" },
    guess: "Let one direction respond four times as easily as the other by setting the two responses to 2 and 0.5. How much longer is the ring across than along: 4 times, or less?",
    saw: "It's 2 times as long, 2.00 against 1.00, because the energy goes with the square of the field. Now set both responses to 1. The ring is a circle, and tilting it changes nothing. That's what's left when symmetry makes two directions equal.",
  },
  plan: ["Name the turns that leave the crystal or the body looking the same.", "Which directions do they carry into each other? Along those, the responses must be equal.", "One line with third, quarter or sixth turns means it's round about that line, so two numbers. A cube means a ball, so one number.", "A push along a principal axis gets an answer with no lean. For any other push, split it along the axes."],
  say: {
    ask: "A cube has edges and corners. How can it let heat through equally well in every direction?",
    points: ["A quarter turn carries one edge into the next, so heat flows equally well along all three edges", "Any other direction can be split into parts along the three edges", "Each part is multiplied by the same number", "So the whole answer is that number times the push, whichever way it points"],
    model: "Heat has to flow equally well along all three edges, because a quarter turn carries one edge into the next and the crystal looks the same. I can split any other direction into parts along the edges, and each part gets multiplied by the same number. So the total is just that number times the whole push. It points along the push, whether that goes along an edge or from corner to corner.",
  },
  step: "What symmetry decides",
  make: fromCases({
    1: [
      (r) => {
        const [crystal, what] = r.pick([["salt", "electric response"], ["copper", "flow of heat"], ["diamond", "flow of heat"], ["silicon", "electric current"], ["fluorite", "electric response"]] as const), [d, where] = r.pick([["from corner to corner of the cube", "corner to corner"], ["along a diagonal of one face", "along the diagonal of a face"]] as const);
        return {
          question: `${capital(crystal)} has cube-shaped crystals. You measure its ${what} along an edge of the cube, and then ${d}. How do the two compare?`,
          right: ["They're equal", "Split the slanted push along the three edges. Each part is multiplied by the same number, so the whole push is too."],
          wrong: [["It's stronger along the edge, where the atoms line up in straight rows", "It does look that way. But three equal responses at right angles leave no room for a difference in between.", "looks-decide"], [`It's stronger ${where}, because that way is longer`, "It doesn't matter how far it is to the end. What counts is the response at each place inside.", "looks-decide"]],
          solution: ["A quarter turn carries each edge of the cube into another one. So the responses along all three edges are the same number. Call it a.", "Split any push into parts along the edges, and each part is multiplied by a.", "So the answer is a times the push, whichever way it points."],
          sense: "For a response like this, a cube-shaped crystal behaves just like glass.",
          because: "The picture of a table is an ellipsoid. The only ellipsoid that looks the same after quarter turns about three lines is a ball, and a ball has no special direction.",
        };
      },
      (r) => {
        const [thing, line] = r.pick([["a block of oak", "along the grain"], ["a crystal of graphite", "straight through its sheets"], ["a plate of carbon fiber", "along the fibers"], ["a crystal of calcite", "along its special line"]] as const);
        return {
          question: `In ${thing}, one direction responds differently from the others: the one ${line}. You push exactly ${line}. Which way does the answer point?`,
          right: ["Exactly along the push", "This line is one of the principal axes. The push has no part across it, so nothing can lean."],
          wrong: [["At a slant, because the material isn't the same in all directions", "It leans only if the push has parts along two lines with different responses. Here there's just one part.", "anything-goes"], ["At a right angle to the push", "There's no push at all in that direction, so there's nothing to respond to.", "other-line"]],
          solution: ["Split the push. All of it lies along the special line, and nothing across.", "The part along the line gets an answer along the line. The part across is zero, so its answer is zero too.", "So push and answer point the same way."],
          sense: "It's the same if you push at a right angle to this line. Only the pushes in between get crooked answers.",
          because: "The material looks the same on the left and on the right of this line. If the answer leaned to one side, it would have to lean to the other just as much.",
        };
      },
      (r) => {
        const [what, right] = r.pick([["a block of glass", 1], ["a crystal of salt", 1], ["a crystal of diamond", 1], ["a crystal of ice, with sixth turns about one line", 2], ["a crystal of quartz, with third turns about one line", 2], ["a crystal of rutile, whose cell is a box with a square floor", 2], ["a crystal whose cell is a box with three different edges", 3]] as const);
        return {
          question: `How many different numbers do you need for the electric response of ${what}, if you can choose your axes freely?`,
          right: [["", "One", "Two", "Three"][right], right === 1 ? "All directions respond the same, so one number will do." : right === 2 ? "You need one for the special line and one for all the directions across it." : "You need one for each edge. The edges are the principal axes, and nothing makes the three equal."],
          wrong: [right === 1 ? ["Two", "No direction is special here. Quarter turns, or plain disorder, make them all equal.", "anything-goes"] : ["One", "That's enough only if all directions respond the same.", "one-number"], ["Nine", "Nine is the size of the table. With well-chosen axes most of its entries are zero, and symmetry can make others equal.", "anything-goes"]],
          solution: ["Point x, y and z along the principal axes. Then only the three entries on the diagonal are left.", right === 1 ? "Here all three directions are alike, so the three entries are equal." : right === 2 ? "Because of the turns about the special line, all directions across it respond equally, so two of the three are equal." : "No turn carries one edge into another, so all three can be different.", `That makes ${["", "one number", "two numbers", "three numbers"][right]}.`],
          sense: "In the least regular crystals it takes six: three sizes, and three angles for how the axes lie.",
          because: `Think of the ellipsoid. Here it's ${["", "a ball, so one length describes it", "round about one line, like an egg or a coin, so it takes two lengths to describe it", "a stretched ball with three different widths, so it takes three lengths to describe it"][right]}.`,
        };
      },
    ],
    2: [
      (r) => {
        const [crystal, line] = r.pick([["calcite", "one special line with third turns"], ["quartz", "one special line with third turns"], ["ice", "one special line with sixth turns"], ["tourmaline", "one special line with third turns"]] as const);
        return {
          question: `${capital(crystal)} has ${line}. The field points at a right angle to this line. Now you turn the field but keep it at a right angle to the line. What happens to the strength of the answer?`,
          right: ["Nothing, it stays the same all the way around", "The ellipsoid must look the same after each turn of the crystal. If an ellipse does that after a third or a sixth of a turn, it's a circle."],
          wrong: [["It rises and falls, with a peak at every third or sixth of a turn", "An ellipse can't have three or six bumps. It has two long ends or none, and you'd see two of them move in a third or a sixth of a turn.", "looks-decide"], ["It's strongest in one direction and weakest at right angles to it", "After a third or a sixth of a turn the strongest direction would point somewhere else, and you could tell that the crystal had been turned.", "anything-goes"]],
          solution: ["Cut the ellipsoid straight across the special line. The cut is an ellipse.", "The crystal looks the same after its turn, so the ellipse must too.", "A long ellipse looks the same only after half a turn. Only a circle passes the test, so all directions across the line respond equally."],
          sense: "That's why a crystal like this needs only two numbers, one along the line and one across it.",
          because: "Suppose one direction across were the easy line. After the crystal's turn there would be a second one, and then a third. But an ellipse has only one short axis, unless it's a circle.",
        };
      },
      (r) => {
        const n = r.pick([2, 3, 4]), who = r.pick(PEOPLE);
        return {
          question: `${who} draws all the fields that store the same energy in a crystal and gets a ring that is ${n} times as long across the easy line as along it. How many times as strong is the response along the easy line?`,
          right: [`${n * n} times`, `The energy goes with the square of the field. A field ${n} times smaller stores the same energy only if the response is ${n} × ${n} times as large.`],
          wrong: [[`${n} times`, "That's the ratio of the fields. In the energy the field counts twice, once as the push and once in the answer it makes.", "only-once"], ["Equally strong, because every point on the ring stores the same energy", "The energies are equal, but along the easy line a weaker field was enough. That's exactly what easy means.", "other-question"]],
          solution: ["Along a principal axis the stored energy is ½ × response × field².", `Along the easy line the field is ${n} times smaller, so its square is ${n * n} times smaller.`, `To store the same energy, the response must be ${n * n} times as large.`],
          sense: "The ring is narrow where the crystal responds easily, and that's easy to get backward.",
          because: `Put in numbers. A response of ${n * n} and a field of 1 give ½ × ${n * n} × 1, while a response of 1 and a field of ${n} give ½ × 1 × ${n * n}. Those are the same.`,
        };
      },
      (r) => {
        const thing = r.pick(["cooking pot without a handle", "dinner plate", "drinking glass", "coin", "bicycle wheel without its valve", "round wooden barrel"]);
        return {
          question: `A ${thing} has a principal axis through its middle, like the axis of a top. What about the directions at right angles to it, through the center of mass?`,
          right: ["Every one of them is a principal axis", "They all have the same moment of inertia. It looks the same after any turn about the middle line, so its ellipsoid is round about that line."],
          wrong: [["Only two of them are, at a right angle to each other", "Two are enough to describe it, that's true. But any two will do, because none of these directions is special.", "other-question"], ["None of them is, because it isn't a ball", "In a ball every line through the center is a principal axis. Here it's the middle line and all the lines at right angles to it.", "anything-goes"]],
          solution: ["Every body has three principal axes at right angles.", "One is the line it's round about, and the other two lie across that.", "It looks the same however far you turn it about the middle line. So the other two can lie in any direction across, and they all have the same moment of inertia."],
          sense: "Whichever of these lines you spin it about, L points along the spin.",
          because: "If one line across had a larger moment of inertia than another, you could turn the thing by the angle between them and tell the difference. But it looks the same.",
        };
      },
    ],
    3: [
      (r) => {
        const [body, mass] = r.pick([["wooden cube", "wood"], ["cube of steel", "steel"], ["die without dots", "plastic"]] as const);
        return {
          question: `You spin a solid ${body} about a line through its middle. First the line goes from face to face, then from corner to corner. For which one is the moment of inertia larger?`,
          right: ["Neither, it's the same for both", "Inertia is a table with two letters. For a cube its ellipsoid is a ball, so every line through the middle gives the same."],
          wrong: [["Corner to corner, because the corners reach out farther", "Add up the squares of the distances, with an edge of 1. For the face-to-face line, each of the 8 corners gives ½. For the other line, two corners give nothing and six give ⅔. Both add up to 4.", "looks-decide"], ["Face to face, because more mass is far from the line", "Two corners do lie right on the other line and count for nothing. But the other six are farther out than any corner is here, and that makes up for it exactly.", "looks-decide"]],
          solution: ["Quarter turns carry the three face-to-face lines into each other, so their moments of inertia are equal. Call them I.", "In these axes the table has I three times on the diagonal and zero everywhere else.", "A table like that looks the same in all axes, so the corner-to-corner line has I as well."],
          sense: `For a cube of ${mass} with edge s and mass M, it's M s²/6 about every line through the middle.`,
          because: "Split a spin about the corner-to-corner line into three equal spins about the face-to-face lines. Each gives L = I ω along its own line, and together they give I times the whole spin.",
        };
      },
      (r) => {
        const metal = r.pick(["copper", "iron", "nickel"]);
        return {
          question: `A cube-shaped crystal of ${metal} lets a current through equally well in all directions. But it's much stiffer when you pull it from corner to corner than along an edge. How can both be true?`,
          right: ["Stiffness needs a table with four letters, the current only one with two", "Two letters give an ellipsoid, and a cube makes that a ball. A table with four letters shows more detail and can tell an edge from a corner."],
          wrong: [["The current was measured badly, because a cube can't be the same in all directions", "For anything with two letters it is. Three equal edges leave no difference.", "looks-decide"], ["Stiffness is just one number too, so somebody must have measured the stiffness badly", "For a spring it's one number. For a solid it links two tables, stress and strain, and that takes many more.", "one-number"]],
          solution: ["The field is an arrow, and so is the current. A table with two letters links them.", "For a cube this table is one number times the unit tensor, which has no special direction.", "Stress is itself a table, and so is strain. It takes four letters to link them.", "For a cube that leaves three numbers, not one, so an edge and a corner can be different."],
          sense: "It's like photographs. In a blurred one you can't tell a cube from a ball, but in a sharp one you can.",
          because: "A pull along an edge stretches different rows of atoms, with different spacings, than a pull from corner to corner. Nothing makes those two equal. A current is different, because there you can split the push into three equal parts along the edges.",
        };
      },
      (r) => {
        const [n, kind, cell] = r.pick([[4, "leans in one direction, like a stack of cards that has slipped", "leaning in one direction"], [6, "has no symmetry at all, with three different edges and three slanted angles", "without symmetry"]] as const);
        return {
          question: `The cell of a crystal ${kind}. How many numbers completely describe its electric response, for someone whose axes are fixed to the cell?`,
          right: [n === 4 ? "Four: three sizes and one angle" : "Six: three sizes and three angles", n === 4 ? "Symmetry fixes one principal axis. The other two can be turned about it, and one angle says how far." : "The ellipsoid has three lengths, and it takes three angles to say how it's tilted."],
          wrong: [["Three, because every table has three principal axes", "That covers the three sizes. But you also have to say how these axes lie in the crystal.", "other-question"], ["Nine, because nothing makes them equal", "Energy does. The entries match in pairs across the diagonal, in every crystal.", "anything-goes"]],
          solution: ["Every symmetrical table has three principal axes with three sizes.", n === 4 ? "Half a turn about one line leaves this crystal looking the same, so one axis of the ellipsoid must lie along that line." : "Nothing in this crystal fixes how the ellipsoid is tilted.", n === 4 ? "The other two can be turned about it by some angle. That's one more number: 3 + 1 = 4." : "It takes three angles to say how a body is tilted in space: 3 + 3 = 6."],
          sense: n === 4 ? "In the table with one axis along that line, one crooked entry is left besides the three on the diagonal, which makes four again." : "And a symmetrical table has 3 entries on the diagonal and 3 beside it, which makes six again.",
          because: n === 4 ? `Count the entries for a crystal ${cell}. Half a turn changes the sign of x and y but not of z. So the entries xz and yz must equal minus themselves, and only xx, yy, zz and xy are left.` : "Count the entries of the table. There are nine, and because of the energy argument three pairs of them are equal, which leaves six.",
        };
      },
    ],
  }),
};

const energy: Idea = {
  id: "energy", name: "Energy ties the table together",
  spot: "You're asked for stored energy, or fields are switched on and off in a loop, or it's about two entries that link the same pair of directions.",
  teach: [
    "Push a swinging door open against its spring and let it close slowly. You get back what you put in. A crystal in an electric field does the same: the field does work while the charges shift, and you get that work back when the field goes off.",
    "How much is it? Half the push times the shift along the push, because the shift grew from nothing. With a push of (3, 2) newtons and a motion of (6, 7) millimeters that's ½ (3 × 6 + 2 × 7) = 16 thousandths of a joule. Motion at right angles to the push doesn't count.",
    "Now go around a loop. Push along x, then along y as well, let go of x, and let go of y. You're back where you started, so if you got out more than you put in, you could do it again and again. The account has to come out even. What decides it is the two moments when one push is already there at full strength while the other one changes. One costs α_xy X Y, and the other gives back α_yx X Y, so they must be equal.",
    "That's why you can flip the table over its diagonal, and why only six of the nine numbers are different.",
  ],
  see: {
    demo: { plot: "energyring" },
    guess: "Set the response along the easy line to 2. The readout tells you which field stores just one unit of energy there. Then double the response to 4. Will half the field be enough now?",
    saw: "With 2 it takes a field of 1.00, because ½ × 2 × 1 × 1 is one. With 4 it takes 0.71, not 0.50. The field counts twice, once as the push and once in the answer it makes, so with twice the response it only gets smaller by the root of 2.",
  },
  plan: ["For stored energy, multiply matching parts of push and answer, add them, and take half.", "From the table it's ½ (α_xx E_x² + 2 α_xy E_x E_y + α_yy E_y²). The crooked entry counts twice.", "For a loop, look only at the moments when one push is already on and the other one changes. There's no half there.", "If the loop doesn't come out at zero, you could run a machine on it, so there must be a mistake somewhere."],
  say: {
    ask: "Why must a push along x move things along y exactly as well as the same push along y moves them along x?",
    points: ["You can switch the two pushes on and off in a loop and end up where you started", "One of the two numbers decides what part of the loop costs, the other what comes back", "If they were different, each trip would give or cost energy", "Going around in the right direction would then give you energy for nothing"],
    model: "I can go around a loop: push along x, add a push along y, take away the first, then the second. At the end everything is as it was. On the way, one of the two numbers decides what I pay and the other what I get back. If they weren't equal, I'd gain a little each time in one direction around the loop. I could repeat that forever and run a power station on it. That can't happen, so they're equal.",
  },
  step: "Energy for nothing",
  before: { lesson: "harmonic-oscillator", what: "why the energy in a spring is half the force times the stretch" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const X = r.int(1, 6), Y = r.not(-4, 6, [0]), x = r.int(2, 12), y = r.not(-5, 12, [0]), value = (X * x + Y * y) / 2;
      if (value < 3) return null;
      const spring = r.chance(0.5), U = spring ? "mJ" : "";
      return {
        question: spring ? `A ball is held by slanted springs. You slowly push it with ${X} N along x and ${num(Y)} N along y, and it moves ${x} mm along x and ${num(y)} mm along y. How much energy is stored in the springs, in thousandths of a joule? (1 N times 1 mm is one thousandth of a joule.)` : `You switch on a field in a crystal, with the parts ${X} along x and ${num(Y)} along y, and the answer P has the parts ${x} and ${num(y)}. How much energy is stored in each cubic meter, in the units of this lesson?`,
        right: { value, why: `½ (${X} × ${x} + ${br(Y)} × ${br(y)}) = ½ × ${num(2 * value)} = ${num(value)}.` },
        wrong: [
          { value: 2 * value, why: "The half is missing. The answer grew from nothing while the push grew, so on average only half of the push was there.", mistake: "lost-half", work: [`${X} × ${x} + ${br(Y)} × ${br(y)} = ${num(2 * value)}`] },
          { value: (Math.hypot(X, Y) * Math.hypot(x, y)) / 2, why: "You multiplied the full lengths of the two arrows. But they don't point the same way, and only the part of the answer along the push counts.", mistake: "one-number", work: [`½ × ${num(Math.hypot(X, Y), 4)} × ${num(Math.hypot(x, y), 4)} = ${num((Math.hypot(X, Y) * Math.hypot(x, y)) / 2)}`] },
          { value: (X * x) / 2, why: "That's only what comes from x. The parts along y count too, each with its sign.", mistake: "diagonal-only", work: [`½ × ${X} × ${x} = ${num((X * x) / 2)}`] },
          ...(Y < 0 || y < 0 ? [{ value: (X * x - Y * y) / 2, why: "A sign went wrong. Give each part its sign before you multiply. Two minus signs make a plus, and one makes a minus.", mistake: "lost-sign", work: [`½ (${num(X * x)} ${plus(-Y * y)}) = ${num((X * x - Y * y) / 2)}`] }] : []),
        ],
        typed: { unit: U, hint: "Multiply the matching parts of the push and the answer, and add them. Then remember that both grew from nothing." },
        solution: [`Multiply the part of the push along x by the part of the answer along x, and do the same for y: ${X} × ${x} = ${X * x} and ${br(Y)} × ${br(y)} = ${num(Y * y)}.`, `Together that's ${num(2 * value)}.`, `The push grew from nothing along with the answer, so on average half of it was there: ${num(2 * value)} / 2 = ${num(value)}.`],
        sense: spring ? `That's enough to lift a grape by about ${num(value / 0.05, 1)} mm.` : "If the answer were at a right angle to the push, nothing would be stored.",
        proof: () => area((t) => t * X * x + t * Y * y, 0, 1),
      };
    }
    if (level === 2) {
      if (r.chance(0.3)) {
        const resp = r.pick([0.5, 2, 4, 5, 8, 10, 12.5, 20, 25, 50]), u = r.pick([1, 2, 4, 9, 10, 16, 25, 100]), value = Math.sqrt((2 * u) / resp);
        return {
          question: `Along one of its axes a crystal responds with ${num(resp)} units of P for each unit of field. What field along this axis stores ${u} ${u === 1 ? "unit" : "units"} of energy in each cubic meter?`,
          right: { value, why: `½ × ${num(resp)} × E² = ${u} gives E² = ${num((2 * u) / resp)}, so E = ${num(value)}.` },
          wrong: [
            { value: Math.sqrt(u / resp), why: "You left out the half in the energy, so the field came out too small.", mistake: "lost-half", work: [`${num(resp)} × E² = ${u}`, `E = ${num(Math.sqrt(u / resp))}`] },
            { value: (2 * u) / resp, why: "That's the square of the field. The field counts twice in the energy, so take the root.", mistake: "only-once", work: [`2 × ${u} / ${num(resp)} = ${num((2 * u) / resp)}`] },
            { value: Math.sqrt(2 * u * resp), why: "The response ended up on the wrong side. A stronger response needs a smaller field, not a larger one.", mistake: "other-line", work: [`√(2 × ${u} × ${num(resp)}) = ${num(Math.sqrt(2 * u * resp))}`] },
          ],
          typed: { unit: "", hint: "Along an axis the energy is ½ × response × field². Solve that for the field." },
          solution: [`Along an axis the answer points along the field: P = ${num(resp)} × E.`, `The stored energy is ½ E × P = ½ × ${num(resp)} × E² = ${num(resp / 2)} × E².`, `That has to be ${u}, so E² = ${u} / ${num(resp / 2)} = ${num((2 * u) / resp)}, and E = ${num(value)}.`],
          sense: "This field is one point on the ring of equal energy. Where the response is large, the ring is close to the center.",
          proof: () => solve((f) => area((t) => resp * t, 0, f, 200) - u, 0, 100),
        };
      }
      const t = someTable(r), X = r.int(1, 5), Y = r.not(-3, 5, [0]);
      if (!t) return null;
      const [p, q, s] = t, spring = r.chance(0.5), full = p * X * X + 2 * q * X * Y + s * Y * Y, value = full / 2, name = spring ? "push" : "field";
      return {
        question: spring ? `A ball is held by slanted springs. The table that tells you how it moves has the rows ${row(p, q)} and ${row(q, s)}, in millimeters for each newton. You push with ${X} N along x and ${num(Y)} N along y. How much energy is stored, in thousandths of a joule? (That's newtons times millimeters.)` : `The table of a flat crystal has the rows ${row(p, q)} and ${row(q, s)}. The field has the part ${X} along x and ${num(Y)} along y. How much energy is stored in each cubic meter, in the units of this lesson?`,
        right: { value, why: `½ (${p} × ${X * X} + 2 × ${br(q)} × ${br(X * Y)} + ${s} × ${Y * Y}) = ½ × ${num(full)} = ${num(value)}.` },
        wrong: [
          { value: full, why: "The half is missing. The answer grew from nothing along with the push.", mistake: "lost-half", work: [`${num(p * X * X)} ${plus(2 * q * X * Y)} ${plus(s * Y * Y)} = ${num(full)}`] },
          { value: (p * X * X + s * Y * Y) / 2, why: `The crooked entry is missing. The ${name} along y also moves something along x, and there the ${name} along x does work on it.`, mistake: "diagonal-only", work: [`½ (${num(p * X * X)} + ${num(s * Y * Y)}) = ${num((p * X * X + s * Y * Y) / 2)}`] },
          { value: (p * X * X + q * X * Y + s * Y * Y) / 2, why: "The crooked entry appears in the table twice, once in each row, so it has to be counted twice.", mistake: "only-once", work: [`½ (${num(p * X * X)} ${plus(q * X * Y)} + ${num(s * Y * Y)}) = ${num((p * X * X + q * X * Y + s * Y * Y) / 2)}`] },
          { value: (p * X * X - 2 * q * X * Y + s * Y * Y) / 2, why: "The middle piece has the wrong sign. Count the minus signs in it.", mistake: "lost-sign", work: [`½ (${num(p * X * X)} ${plus(-2 * q * X * Y)} + ${num(s * Y * Y)}) = ${num((p * X * X - 2 * q * X * Y + s * Y * Y) / 2)}`] },
        ],
        typed: { unit: spring ? "mJ" : "", hint: `Use the two rows to find both parts of the answer. Multiply each by the ${name} along it, add them, and take half.` },
        solution: [`The first row gives ${p} × ${X} + ${br(q)} × ${br(Y)} = ${num(p * X + q * Y)} along x, and the second gives ${br(q)} × ${X} + ${s} × ${br(Y)} = ${num(q * X + s * Y)} along y.`, `Multiply by the matching parts of the ${name}: ${X} × ${br(p * X + q * Y)} = ${num(X * (p * X + q * Y))} and ${br(Y)} × ${br(q * X + s * Y)} = ${num(Y * (q * X + s * Y))}.`, `Add them and take half: ½ × ${num(full)} = ${num(value)}.`],
        sense: `It has to come out positive for every ${name}. Otherwise the thing would jump out of place all by itself.`,
        // Another way: switch on the one part first and then the other, and add up the work in small steps.
        proof: () => area((k) => k * X * p * X, 0, 1) + area((k) => X * q * Y + k * Y * s * Y, 0, 1),
      };
    }
    if (r.chance(0.55)) {
      const q1 = r.int(1, 6), q2 = r.not(1, 6, [q1]), X = r.pick([2, 3, 4, 5, 10]), Y = r.pick([2, 3, 4, 5, 10]), p = r.int(7, 10), s = r.int(7, 10), spring = r.chance(0.5), turnsPer = r.pick([5, 10, 20, 50]), gain = Math.abs(q1 - q2) * X * Y, value = gain * turnsPer;
      const what = spring ? { box: "a block on springs", unit: "millimeters for each newton", push: "N", out: "thousandths of a joule" } : { box: "a crystal", unit: "units of P for each unit of field", push: "units", out: "units of energy per cubic meter" };
      return {
        question: `An inventor offers ${what.box} whose table has the rows ${row(p, q1)} and ${row(q2, s)}, in ${what.unit}. You can switch on a push of ${X} ${what.push} along x, add one of ${Y} ${what.push} along y, switch off the first and then the second. Or you can do it all in the opposite order. One of the two ways pays. If the table were true, how many ${what.out} would ${turnsPer} trips around that way give you?`,
        right: { value, why: `Each trip gives the difference of the two crooked entries times both pushes. The difference is ${Math.max(q1, q2)} − ${Math.min(q1, q2)} = ${Math.abs(q1 - q2)}, and it gets multiplied by ${X} × ${Y}. In ${turnsPer} trips that makes ${num(value)}.` },
        wrong: [
          { value: value / 2, why: "There's no half here. While the second push changes, the first one is there at full strength the whole time.", mistake: "lost-half", work: [`½ × ${Math.abs(q1 - q2)} × ${X} × ${Y} × ${turnsPer} = ${num(value / 2)}`] },
          { value: (q1 + q2) * X * Y * turnsPer, why: "You pay one of the two pieces and get the other one back. So take the difference, not the sum.", mistake: "lost-sign", work: [`(${q1} + ${q2}) × ${X} × ${Y} × ${turnsPer} = ${num((q1 + q2) * X * Y * turnsPer)}`] },
          { value: gain, why: `That's one trip. The question asks for ${turnsPer}.`, mistake: "other-question", work: [`${Math.abs(q1 - q2)} × ${X} × ${Y} = ${num(gain)}`] },
        ],
        typed: { unit: spring ? "mJ" : "", hint: "Everything cancels except two pieces: the first push while the second comes on, and the second push while the first goes off." },
        solution: [
          "Go around the first way. Whatever a push costs when it comes on by itself, you get back when it goes off by itself, so those pieces cancel.",
          `While the push along y comes on, the answer along x grows by ${q1} × ${Y} = ${q1 * Y}, and the push of ${X} along x is there in full. So you pay ${X} × ${q1 * Y} = ${q1 * X * Y}.`,
          `While the push along x goes off, the answer along y shrinks by ${q2} × ${X} = ${q2 * X}, against the full ${Y}. So you get back ${Y} × ${q2 * X} = ${q2 * X * Y}.`,
          `The difference is ${num(gain)} for each trip${q1 > q2 ? ", and it pays if you go around the opposite way" : ""}. In ${turnsPer} trips that makes ${num(gain)} × ${turnsPer} = ${num(value)}.`,
        ],
        sense: "This could go on forever and give you energy for nothing. So the table can't be true. The two crooked entries have to be equal, and somebody measured badly.",
        proof: () => { const step = (E: [number, number], d: [number, number]) => { let work = 0; for (let i = 0; i < 400; i++) { const now = [E[0] + (d[0] * (i + 0.5)) / 400, E[1] + (d[1] * (i + 0.5)) / 400]; work += (now[0] * (p * d[0] + q1 * d[1]) + now[1] * (q2 * d[0] + s * d[1])) / 400; } return work; }; return Math.abs(step([0, 0], [X, 0]) + step([X, 0], [0, Y]) + step([X, Y], [-X, 0]) + step([0, Y], [0, -Y])) * turnsPer; },
      };
    }
    const t = someTable(r), f = r.pick([1, 2, 3, 4]);
    if (!t) return null;
    const [p, q, s] = t, U1 = (p * f * f) / 2, U2 = (s * f * f) / 2, U3 = U1 + U2 + q * f * f;
    return {
      question: `You can't measure the direction of P, only the stored energy. A field of ${f} along x stores ${num(U1)} units in each cubic meter. A field of ${f} along y stores ${num(U2)}. With both on together it's ${num(U3)}. How large is the crooked entry α_xy of the table, with its sign?`,
      right: { value: q, why: `Take away what each field stores alone, and ${num(U3)} − ${num(U1)} − ${num(U2)} = ${num(q * f * f)} is left. That's α_xy × ${f} × ${f}.` },
      wrong: [
        { value: q / 2, why: "You divided by 2 once too often. The energy has a ½ in front, but the crooked entry appears in it twice.", mistake: "only-once", work: [`${num(q * f * f)} / (2 × ${f * f}) = ${num(q / 2)}`] },
        { value: q * f * f, why: "That's the energy that's left over. Divide it by the two fields.", mistake: "other-question", work: [`${num(U3)} − ${num(U1)} − ${num(U2)} = ${num(q * f * f)}`] },
        { value: -q, why: "You have the right size. If the entry is positive, both fields together store more than the two alone, and if it's negative, they store less.", mistake: "lost-sign", work: [`${num(U1)} + ${num(U2)} − ${num(U3)}, divided by ${f * f}, is ${num(-q)}`] },
      ],
      typed: { unit: "", hint: "Write down the energy with both fields on. Which piece isn't there when only one field is on?" },
      solution: [`With both fields on, the energy is ½ (α_xx E_x² + 2 α_xy E_x E_y + α_yy E_y²).`, `The first piece is the energy of the field along x alone, ${num(U1)}. The last is the energy of the field along y alone, ${num(U2)}.`, `What's left over is α_xy E_x E_y = ${num(U3)} − ${num(U1)} − ${num(U2)} = ${num(q * f * f)}.`, `So α_xy = ${num(q * f * f)} / (${f} × ${f}) = ${num(q)}.`],
      sense: q > 0 ? "It's positive, so the two fields help each other. Each one also pulls charge along the other." : "It's negative, so the two fields work against each other, and together they store less than you'd expect.",
      proof: () => solve((c) => bySplitting(p, c, s, f, f).reduce((n, v) => n + (v * f) / 2, 0) - U3, -6, 6),
    };
  },
};

const spinCases = fromCases({
  1: [
    (r) => {
      const [thing, why] = r.pick([["A stick is fixed to a vertical shaft at a slant, exactly at its middle, and the shaft turns steadily", "The stick is at a slant to the shaft, so the shaft isn't one of its principal axes."], ["A propeller has one blade bent forward and the other one bent backward, and it turns steadily", "One blade has its mass in front and the other has it behind, so the products x times y don't cancel."], ["A brick turns steadily about the line from one corner to the opposite corner", "Its principal axes run parallel to its edges, and the line between two corners isn't one of them."], ["A round plate sits on a shaft, but not quite at a right angle to it, and the shaft turns steadily", "The plate's principal axis sticks straight out of it, and the shaft is at a slant to that."], ["A steel bar is welded to an axle like the slanted line in the letter N, and the axle turns steadily", "The bar is at a slant to the axle, so its ends stick out on opposite sides, at different places along the axle."]] as const);
      return {
        question: `${thing}. The center of mass is on the axis. Do the bearings feel a twist?`,
        right: ["Yes, L leans away from the axis and is carried around", why],
        wrong: [["No, because the center of mass is on the axis", "Then the outward pulls cancel in total. But they act at different places along the axis, so they still make a twist.", "center-is-enough"], ["No, because the speed of the turning doesn't change", "The speed is steady, but L doesn't lie along the axis. It swings around like the hand of a clock, and it takes a twist to keep changing its direction.", "one-number"]],
        solution: ["Ask whether the axis is a principal axis of the body.", why, "So L leans and gets carried around with the body. Something has to keep turning it, and that's the job of the bearings."],
        sense: "You hear it as a hum and feel it as shaking, and it grows with the square of the speed.",
        because: "Look at the outward pulls. On one side of the middle they point one way, and on the other side the opposite way, like two hands turning a steering wheel. That's a twist.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, lump, one, two] = r.pick([["The drum of a washing machine", "a wet towel lies at the back on one side, and an equally heavy one at the front on the other side", "at the back", "at the front"], ["A car wheel", "a clump of mud sticks to the inner rim on one side, and an equal one to the outer rim on the opposite side", "at the inner rim", "at the outer rim"], ["The rotor of a fan", "one screw sticks out at the front of one blade, and an equal one at the back of the opposite blade", "in front", "behind"]] as const);
      return {
        question: `${thing} is balanced, except that ${lump}. At rest it stays in any position. What happens when it turns fast?`,
        right: ["It shakes, because the two pull at different places on the axle", `The pulls are equal and opposite, but one acts ${one} and the other ${two}. So they don't push the axle away, they twist it.`],
        wrong: [["It runs smoothly, because the two weights balance each other", "Their weights do, and so do the outward pulls in total. But the twist doesn't cancel.", "center-is-enough"], ["It shakes only if one of the two is heavier", "That would be a different kind of shaking, with the center of mass off the axle. Here the axle isn't a principal axis, and that's enough.", "center-is-enough"]],
        solution: ["At rest only the weights count. They sit on opposite sides, so the center of mass is on the axle.", `In motion each of them has to be pulled toward the axle. The two pulls point in opposite directions, but one acts ${one} and the other ${two}.`, "Two equal and opposite forces that aren't on the same line make a twist. It turns with the axle, and that's the shaking.", "In terms of the table, the products of place along the axle and place across it don't add up to zero, so L leans."],
        sense: "That's why repair shops spin a wheel to balance it, and put weights on both rims.",
        because: "Move both lumps to the same place along the axle, and they're directly across from each other. Then the twist is gone, even though the weights are the same as before.",
      };
    },
    (r) => {
      const [body, first, last] = r.pick([["a long thin tube", "about its length, like a pencil", "end over end"], ["a flat plate", "about a line in its plane", "about the line straight out of it, like a wheel"], ["a stick with a few loose wires", "about its length", "like the blade of a helicopter"]] as const);
      return {
        question: `Far out in space ${body} is set spinning ${first}. It's a little flexible, and it warms up inside as it bends. Nothing touches it. How does it spin much later?`,
        right: [`${capital(last)}`, "L can't change, but energy is lost as heat. For the same L, the energy is least about the axis with the largest moment of inertia."],
        wrong: [["Not at all, because the bending has used up the spin", "Bending does use up energy. But the angular momentum has nowhere to go, because nothing twists the body from outside.", "other-question"], [`Still ${first}, because nothing acts on it`, "Nothing acts from outside, so L stays the same. But energy can still turn into heat, and another way of spinning needs less energy for the same L.", "other-question"]],
        solution: ["Nothing twists it from outside, so L never changes.", "The energy is L²/(2 I). The larger I is, the less energy it takes to have the same L.", "Bending turns energy into heat, so little by little the body moves toward the spin with the least energy.", `That's the axis with the largest I, so in the end it turns ${last}.`],
        sense: "The first American satellite changed its spin like this in 1958, and it surprised the people who built it.",
        because: "A raw egg shows that what happens inside matters: spin it, and the sloshing changes how it moves. Here the only thing that has to stay is L. Once all the energy that can be lost is gone, the body is left with the slowest spin that still has that L.",
      };
    },
  ],
  3: [
    (r) => {
      const [body, trick] = r.pick([["a lopsided stone from a beach", "wherever they happen to lie"], ["a chair", "though its only symmetry is between left and right"], ["a potato with a carrot stuck into it", "in directions nobody would guess by looking"]] as const);
      return {
        question: `Take ${body}. Is there any line through its center of mass about which it can spin without tugging at its bearings?`,
        right: ["Yes, any body at all has at least three such lines", "Its table of inertia is symmetrical, whatever its shape. And every symmetrical table has three principal axes, at right angles to each other."],
        wrong: [["No, only bodies with some symmetry have lines like that", "Symmetry just lets you see right away where they are. Every body has them.", "looks-decide"], ["Every line will do, as long as the center of mass is on it", "That cancels the outward pulls, but not the twist. For most lines, L leans away.", "center-is-enough"]],
        solution: ["The entries off the diagonal are sums of −m x y. Since x y is the same as y x, you can flip the table over its diagonal.", "Draw all the spins with the same energy. Their tips lie on an ellipsoid.", "An ellipsoid has three axes at right angles, and along them L points along the spin.", `So there are three such lines, ${trick}.`],
        sense: "If you throw it with a spin, it usually tumbles. But mount it on one of these lines, and it turns smoothly.",
        because: "Look for the line with the largest moment of inertia of all. If L leaned away from it, you could tilt the line a little that way and get an even larger one. So L doesn't lean there, and the same goes for the line with the smallest.",
      };
    },
  ],
});
const spin: Idea = {
  id: "spin", name: "Spin in, L out", concept: true,
  spot: "Something lopsided turns about an axis, and you're asked for L, for the twist on the bearings, or for the axis it ends up spinning about.",
  teach: [
    "Sit on a swivel chair and hold a broom by its middle, at a slant, and turn the chair. The upper end wants to fly out one way and the lower end the other way, so the broom tries to tip over until it's level. Your hands have to stop it, and that's what the bearings of a lopsided wheel feel.",
    "Here's how that shows up in the table of inertia. Put the axis along x. A bit of mass at a height y above it moves at the speed y ω, and its share of L along the axis is m y² ω, which is never negative. But if the bit is also off to the side by x, it has a second share, m x y ω, along minus y. That's the crooked one.",
    "Now add up all the bits. The first shares pile up, but the crooked ones can cancel. A bit at (x, y) and one at (−x, y) take care of each other. But a bit at (−x, −y) doesn't cancel its partner at (x, y), because minus times minus is plus. That's the slanted broom.",
    "If L leans, it gets swept around with the body, once every turn. It takes a twist to keep changing an arrow like that, and the twist is ω times the crooked part. So the shaking grows with the square of the speed.",
  ],
  see: {
    demo: { plot: "tiltedwheel" },
    guess: "Set the shape to 0.1, which is a thin rod fixed to a shaft at its middle. Follow the curve from 0°, where the rod lies along the shaft, to 90°, where it sticks straight out. At which slants do the spin and L point the same way?",
    saw: "Only at 0° and at 90°, because there the shaft is a principal axis. In between, L leans away by as much as 54.9°, at a slant of about 18°. Now set the shape to 1, which is a ball or a cube. The curve is flat at zero, so every line is a principal axis.",
  },
  plan: ["Lay x along the axis of the spin, and write down x and y for every mass, with their signs.", "For L along the axis, add up m y² ω. For the crooked part, add up m x y ω with its signs. It points along minus y.", "If the crooked sum is zero, the axis is a principal axis and the body runs smoothly.", "The twist on the bearings is ω times the crooked part of L.", "If a body is free, L stays the same and the energy L²/(2 I) can only fall, so it ends up on the axis with the largest I."],
  say: {
    ask: "Why does a mechanic spin a wheel to balance it, if it already stays put in any position at rest?",
    points: ["At rest only the center of mass counts", "A heavy spot at the inner rim can be balanced by one at the outer rim, on the opposite side", "When the wheel turns, the two pull outward at different places along the axle and twist it", "You only notice this twist when it spins"],
    model: "At rest you only find out whether the center of mass is on the axle. But a heavy spot at the inner rim can hide another one on the opposite side at the outer rim. When the wheel turns, both pull outward in opposite directions, at different places along the axle, and that twists it back and forth on every turn. You only notice that in motion, and to fix it you put weights on both rims.",
  },
  step: "Bodies that spin",
  before: { lesson: "gyroscopes", what: "why it takes a twist to change L, and what principal axes are" },
  make: (r, level): Made | null => (r.chance(level === 3 ? 0.2 : 0.4) ? spinCases(r, level) : spinNumbers(r, level)),
};

function spinNumbers(r: Random, level: Level): Made | null {
  if (level === 1) {
    const m = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), x = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5]), y = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5]), w = r.pick([2, 3, 4, 5, 6, 8, 10]), along = r.chance(0.35);
    if (x === y) return null;
    const one = m * (along ? y * y : x * y) * w, value = 2 * one;
    return {
      question: `Two balls of ${m} kg each sit at the ends of a light rod, at the places (${x}, ${y}) and (−${x}, −${y}), in meters. The rod turns about the x axis at ${w} radians a second. How large is the part of L along ${along ? "the axis" : "y, the sideways part"}?`,
      right: { value, why: `Each ball gives ${along ? "m y² ω" : "m x y ω"} = ${m} × ${along ? `${y} × ${y}` : `${x} × ${y}`} × ${w} = ${num(one)}, so together they give ${num(value)}.` },
      wrong: [
        { value: one, why: `That's just one ball. The other one gives the same${along ? "" : ", because (−x) times (−y) is x times y"}.`, mistake: "other-question", work: [`${m} × ${along ? `${y} × ${y}` : `${x} × ${y}`} × ${w} = ${num(one)}`] },
        { value: 2 * m * (along ? x * y : y * y) * w, why: along ? "That's the sideways part. For the part along the axis, the distance from the axis counts twice." : "That's the part along the axis. For the sideways part, x and y come in once each.", mistake: "mixed-letters", work: [`2 × ${m} × ${along ? `${x} × ${y}` : `${y} × ${y}`} × ${w} = ${num(2 * m * (along ? x * y : y * y) * w)}`] },
        { value: value / w, why: "The spin is missing. That's the entry of the table, and to get L you multiply it by ω.", mistake: "other-question", work: [`2 × ${m} × ${along ? `${y} × ${y}` : `${x} × ${y}`} = ${num(value / w)}`] },
        ...(along ? [{ value: 2 * m * y * w, why: "You used the distance only once. But it has two jobs: it sets the speed, and it's the lever arm.", mistake: "only-once", work: [`2 × ${m} × ${y} × ${w} = ${num(2 * m * y * w)}`] }] : []),
      ],
      typed: { unit: "kg·m²/s", hint: along ? "The speed is y ω. Angular momentum is the distance from the axis times m times the speed." : "Each ball gives m x y ω. Watch the signs of the second ball." },
      solution: [`The ball at (${x}, ${y}) is ${y} m from the axis, so it moves at ${y} × ${w} = ${num(y * w)} m/s. Its momentum is ${m} × ${num(y * w)} = ${num(m * y * w)} kg·m/s, straight out of the sheet.`, along ? `Its share of L along the axis is ${y} × ${num(m * y * w)} = ${num(one)}.` : `Its sideways share of L is x times that, ${x} × ${num(m * y * w)} = ${num(one)}, along minus y.`, `The other ball moves the opposite way and sits on the opposite side. The two minus signs make a plus, so it gives ${num(one)} as well.`, `Together that's ${num(value)} kg·m²/s.`],
      sense: along ? "The parts along the axis can never cancel, because every bit goes around the same way." : "A second rod at the mirrored slant would cancel this, and the two crossed rods would run smoothly.",
      proof: () => { let L = 0; for (const e of [1, -1]) { const at = [e * x, e * y, 0], small = 1e-6, next = [at[0], at[1] * Math.cos(w * small), at[1] * Math.sin(w * small)], v = next.map((n, i) => (n - at[i]) / small); L += along ? m * (at[1] * v[2] - at[2] * v[1]) : m * (at[2] * v[0] - at[0] * v[2]); } return Math.abs(L); },
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const x = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), y = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), value = angleOf(x, y), long = Math.hypot(x, y);
      if (x === y) return null;
      return {
        question: `A thin light rod has equal balls at its ends, at (${x}, ${y}) and (−${x}, −${y}) meters, and it spins about the x axis. How many degrees does L lean away from the axis?`,
        right: { value, why: `L has m y² ω along the axis and m x y ω sideways. The tangent is x / y = ${num(x / y)}, which gives ${num(value)}°.` },
        wrong: [
          { value: 90 - value, why: "That's the angle between the rod and the axis. But L is at a right angle to the rod, not along it.", mistake: "other-line", work: [`tangent = ${y} / ${x}`, `${num(90 - value)}°`] },
          { value: value / 2, why: "There's no half here. Both parts of L come from the same speed.", mistake: "lost-half", work: [`${num(value)} / 2 = ${num(value / 2)}°`] },
          { value: angleOf(x * x, y * y), why: "You squared both. The part along the axis has y twice, but the sideways part has x and y once each.", mistake: "mixed-letters", work: [`tangent = ${num(x * x)} / ${num(y * y)}`, `${num(angleOf(x * x, y * y))}°`] },
        ],
        typed: { unit: "°", hint: "Write down both parts of L with the same m and ω. When you divide them, nearly everything cancels." },
        solution: [`Each ball gives m y² ω along the axis and m x y ω sideways. The two balls together give twice as much of each.`, `The tangent of the lean is sideways divided by along: (m x y ω) / (m y² ω) = x / y = ${x} / ${y} = ${num(x / y)}.`, `So L leans by ${num(value)}°.`],
        sense: `The rod itself makes an angle of ${num(90 - value)}° with the axis. Together that's 90°, because for a thin rod L is always at right angles to the rod.`,
        proof: () => { const rod = [x / long, y / long], across = [1 - rod[0] * rod[0], -rod[0] * rod[1]]; return Math.acos(across[0] / Math.hypot(across[0], across[1])) / rad; },
      };
    }
    const n = r.pick([3, 4]), masses = Array.from({ length: n }, () => r.pick([1, 2, 3, 4])), xs = masses.map(() => r.not(-3, 3, [0])), ys = masses.map(() => r.not(-3, 3, [0])), parts = masses.map((m, i) => m * xs[i] * ys[i]), sum = parts.reduce((s, v) => s + v, 0), value = -sum, plain = parts.reduce((s, v) => s + Math.abs(v), 0);
    if (Math.abs(sum) < 2 || plain === Math.abs(sum)) return null;
    return {
      question: `A light plate carries ${WORDS[n]} small weights: ${list(masses.map((m, i) => `${m} kg at (${num(xs[i])}, ${num(ys[i])})`))}, with the places in meters. What is the crooked entry I_xy of its table of inertia, with its sign?`,
      right: { value, why: `The sum of m x y is ${parts.map((v) => br(v)).join(" + ")} = ${num(sum)}. The entry is minus that, ${num(value)}.` },
      wrong: [
        { value: sum, why: "You left out the minus sign in front. The entry is minus the sum of m x y.", mistake: "lost-sign", work: [`${parts.map((v) => br(v)).join(" + ")} = ${num(sum)}`] },
        { value: -plain, why: "You treated all the products as positive. But some are negative here, so they cancel part of the others.", mistake: "lost-sign", work: [`−(${parts.map((v) => num(Math.abs(v))).join(" + ")}) = ${num(-plain)}`] },
        { value: masses.reduce((s, m, i) => s + m * ys[i] ** 2, 0), why: "That's the first entry, I_xx, with the squares of the distances from the x axis.", mistake: "mixed-letters", work: [`${masses.map((m, i) => `${m} × ${ys[i] ** 2}`).join(" + ")} = ${masses.reduce((s, m, i) => s + m * ys[i] ** 2, 0)}`] },
      ],
      typed: { unit: "kg·m²", hint: "Work out m x y for each weight, with its sign. Add them up, and put a minus in front of the sum." },
      solution: [...masses.map((m, i) => `${m} kg at (${num(xs[i])}, ${num(ys[i])}) gives ${m} × ${br(xs[i])} × ${br(ys[i])} = ${num(parts[i])}.`), `The sum is ${num(sum)}, and the entry is minus that: ${num(value)} kg·m².`],
      sense: "It isn't zero, so x and y aren't principal axes of this plate. If it turned about the x axis, it would tug at its bearings.",
      proof: () => { const L = [0, 0]; masses.forEach((m, i) => { const p = m * ys[i]; L[0] += ys[i] * p; L[1] -= xs[i] * p; }); return L[1]; },
    };
  }
  if (r.chance(0.65)) {
    const [thing, reach, wide, speeds] = r.pick([["car wheel", [25, 28, 30], [6, 8, 9], [60, 80, 100, 120]], ["washing machine drum", [20, 22, 24], [10, 12, 15], [80, 100, 120, 140]], ["fan rotor", [30, 40, 50], [4, 5, 6], [100, 150, 200]]] as const), y = r.pick(reach), x = r.pick(wide), w = r.pick(speeds), grams = thing === "washing machine drum" ? r.pick([200, 300, 500]) : r.pick([10, 20, 30, 50, 60]);
    const product = (2 * grams * x * y) / 1e7, value = product * w * w;
    return {
      question: `On a ${thing}, an extra ${grams} g sits ${y} cm from the axle and ${x} cm to the left of the middle. Another ${grams} g sits on the opposite side, ${y} cm from the axle and ${x} cm to the right of the middle. So at rest it's balanced. How large is the twist on the bearings at ${w} radians a second?`,
      right: { value, why: `The crooked part of L is 2 m x y ω = ${num(product)} × ${w} = ${num(product * w)}. It gets swept around at ${w} radians a second, and that takes a twist of ${num(product * w)} × ${w} = ${num(value)} N·m.` },
      wrong: [
        { value: product * w, why: "That's the crooked part of L. The twist is how fast it changes, so ω comes in once more.", mistake: "only-once", work: [`2 × ${num(grams / 1000)} × ${num(x / 100)} × ${num(y / 100)} × ${w} = ${num(product * w)}`] },
        { value: value / 2, why: "That's what one of the two weights does. The other one is opposite in both directions, so it adds the same again.", mistake: "other-question", work: [`${num(grams / 1000)} × ${num(x / 100)} × ${num(y / 100)} × ${w}² = ${num(value / 2)}`] },
        { value: ((2 * grams * y * y) / 1e7) * w * w, why: "You used the distance from the axle twice. For the crooked entry you need the place along the axle times the distance from it.", mistake: "mixed-letters", work: [`2 × ${num(grams / 1000)} × ${num(y / 100)}² × ${w}² = ${num(((2 * grams * y * y) / 1e7) * w * w)}`] },
      ],
      typed: { unit: "N·m", hint: "Find the crooked part of L, 2 m x y ω. It's carried around at ω, so its tip moves at ω times its length." },
      solution: [`In kilograms and meters, m = ${num(grams / 1000)}, x = ${num(x / 100)} and y = ${num(y / 100)}.`, `Each weight gives m x y = ${num(product / 2)}. The second one is at (−x, −y), so it gives the same, and together they make ${num(product)} kg·m².`, `The crooked part of L is ${num(product)} × ${w} = ${num(product * w)} kg·m²/s. It turns with the axle.`, `So its tip moves at ω times its length: ${w} × ${num(product * w)} = ${num(value)}. That's how much L changes every second, which is the twist in N·m.`],
      sense: `It's as if ${num(value / 9.8 / 0.5, 2)} kg hung on the end of a wrench half a meter long, pulling in a new direction all the time.`,
      // Another way: the pull outward on each weight, times the distance between them along the axle.
      proof: () => (grams / 1000) * w * w * (y / 100) * ((2 * x) / 100),
    };
  }
  const small = r.pick([2, 4, 5, 8, 10, 20]), k = r.pick([1.5, 2, 2.5, 4, 5, 8]), large = small * k, L = small * r.pick([2, 3, 5, 6, 10]), before = (L * L) / (2 * small), end = (L * L) / (2 * large), value = before - end, body = r.pick(["satellite", "space probe", "burnt-out rocket stage"]);
  return {
    question: `A ${body} spins about the axis with its smallest moment of inertia, ${small} kg·m². Its angular momentum is ${L} kg·m²/s. It bends a little, and nothing twists it from outside. In the end it turns about the axis with its largest moment of inertia, ${num(large)} kg·m². How many joules have turned into heat?`,
    right: { value, why: `L stays the same, and the energy is L²/(2 I). That's ${num(before)} J before and ${num(end)} J at the end, so ${num(value)} J are gone.` },
    wrong: [
      { value: end, why: "That's the energy it still has. The question asks how much turned into heat.", mistake: "other-question", work: [`${L}² / (2 × ${num(large)}) = ${num(end)} J`] },
      { value: 2 * value, why: "The half is missing. The energy is L²/(2 I).", mistake: "lost-half", work: [`${L}² / ${small} − ${L}² / ${num(large)} = ${num(2 * value)}`] },
      { value: value / L, why: "L comes in twice, because the energy is half of L times ω, and ω itself is L / I.", mistake: "only-once", work: [`${L} / (2 × ${small}) − ${L} / (2 × ${num(large)}) = ${num(value / L)}`] },
    ],
    typed: { unit: "J", hint: "Nothing twists it from outside, so L stays the same. Write the energy in terms of L and the moment of inertia, for both axes." },
    solution: ["Nothing twists it from outside, so L never changes. The spin rate does.", "The energy is ½ I ω², and with ω = L / I that becomes L²/(2 I).", `Before, it's ${num(L * L)} / (2 × ${small}) = ${num(before)} J. At the end it's ${num(L * L)} / (2 × ${num(large)}) = ${num(end)} J.`, `The difference, ${num(value)} J, has turned into heat.`],
    sense: "It does this all by itself. It doesn't need a motor, just something inside that can bend and warm up.",
    proof: () => { const spinAt = (I: number) => solve((o) => I * o - L, 0, 100); return area((o) => small * o, 0, spinAt(small)) - area((o) => large * o, 0, spinAt(large)); },
  };
}
/** "a, b and c" */
const list = (items: string[]): string => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);
const WORDS = ["none", "one", "two", "three", "four", "five", "six"];

const cutCases = fromCases({
  1: [
    (r) => {
      const [story, force, faces, kind] = r.pick([["A shelf rests on a bolt that sticks out of the wall along x. The weight of the shelf tries to cut straight through the bolt", "z", "x", "slides"], ["A rubber foot is glued under a heavy machine. The floor below shakes left and right, along x, and drags at the flat layer of glue", "x", "z", "slides"], ["A chain hangs down from a crane, along z, and carries a load. Imagine a flat cut straight across one side of a link", "z", "z", "pulls"], ["A crane pulls a beam along x with a rope. Imagine a cut straight across the rope", "x", "x", "pulls"], ["A deck of cards lies on the table, and you push the top card forward, along y. The other cards tend to stay where they are", "y", "z", "slides"], ["A tall pillar stands upright, along z, and carries a roof. Imagine a flat cut straight across it", "z", "z", "presses"], ["Scissors cut a strip of tin that lies along x. The blades press down and up, along z, on a cut straight across the strip", "z", "x", "slides"]] as const);
      const third = force === faces ? (force === "x" ? "z" : "x") : null;
      return {
        question: `${story}. Take z as up. Which number of the stress table describes the force on this cut?`,
        right: [`S_${force}${faces}`, `The force points along ${force}, and the cut faces ${faces}. It ${kind === "slides" ? "slides one face along the other" : kind === "pulls" ? "pulls the faces apart" : "presses the faces together"}.`],
        wrong: force === faces ? [[`S_${force}${third}`, `You have the first letter right. But the cut doesn't face ${third}. The arrow straight out of it points along ${faces}.`, "mixed-letters"], [`S_${third}${faces}`, `You have the second letter right. But the force doesn't point along ${third}. It points along ${force}.`, "mixed-letters"]] : [[`S_${faces}${force}`, `You have the two letters the wrong way around. This would be a force along ${faces} on a cut that faces ${force}.`, "mixed-letters"], [`S_${force}${force}`, `You have the first letter right. The second one says which way the cut faces, and this one faces ${faces}.`, "mixed-letters"], [`S_${faces}${faces}`, `You have the second letter right. But this would be a force along ${faces}, and here it points along ${force}.`, "mixed-letters"]],
        solution: [`Which way does the force point? Along ${force}, so that's the first letter.`, `Which way does the cut face? The arrow straight out of it points along ${faces}, so that's the second letter.`, `So it's S_${force}${faces}${kind === "presses" ? ", and it's negative, because the faces are pressed together" : ""}.`],
        sense: kind === "slides" ? "Two different letters always mean sliding, which is called shear." : "Two equal letters always mean a straight pull or push on the cut.",
        because: `Imagine sawing it through at this cut and holding the two halves in your hands. To do what the material did, you'd have to ${kind === "slides" ? "keep them from sliding" : kind === "pulls" ? "pull them together" : "keep them from moving into each other"} along ${force}.`,
      };
    },
  ],
  2: [
    (r) => {
      const deep = r.pick([10, 20, 30, 50]), who = r.pick(["A small submarine", "A diving bell", "A camera in a waterproof box"]);
      return {
        question: `${who} is ${deep} m down in still water. How does the push of the water on its small flat window depend on whether the window faces up, sideways or at a slant?`,
        right: ["It doesn't, and it's always straight onto the window", "Still water can't hold a sliding force on any cut at all. Only a table with three equal numbers on the diagonal does that."],
        wrong: [["It's strongest when the window faces up, with the water above it", "The weight of the water above does make the pressure. But water that's squeezed from above pushes equally hard in all directions.", "straight-cut-only"], ["It's weakest when the window faces sideways", "Drill a hole in the side of a bucket, and the water shoots out sideways. It pushes just as hard there as on the bottom at the same depth.", "straight-cut-only"]],
        solution: ["In still water there's no sliding force on any cut, because otherwise the water would flow.", "The sliding on a slanted cut is (b − a) sin θ cos θ, where a and b are the stresses along two of the axes. That's zero at every angle only if a = b.", "So the table is −p times the unit tensor. It turns every arrow into −p times itself, which is a push straight onto the window, equally strong at every slant."],
        sense: `Here the pressure of the water is about ${num(deep * 0.98, 2)} N on each square cm, whichever way you turn.`,
        because: "Take a tiny wedge of water. If the pressure on one of its three faces were higher than on the others, the wedge would shoot off out of its place.",
      };
    },
    (r) => {
      const [bar, lines] = r.pick([["A polished strip of soft steel", "fine lines"], ["A steel bar with a thin coat of whitewash", "lines of flaked whitewash"], ["A flat bar of soft iron", "fine dull lines"]] as const);
      return {
        question: `${bar} is pulled along its length until it begins to give way, and ${lines} appear on its surface. Which way do they run?`,
        right: ["At about 45° to the length, where it slides most", "Soft metal gives way by sliding. In a straight pull the sliding is greatest on cuts at 45°, where it's half as large as the pull."],
        wrong: [["Straight across, where the pull is largest", "There the faces are only pulled apart, and nothing slides. Soft metal can take that better than sliding.", "straight-cut-only"], ["Along the length, in the direction of the pull", "On a cut along the length there's no force at all.", "straight-cut-only"]],
        solution: ["On a cut that faces θ away from the length, the sliding is S sin θ cos θ.", "That's zero at 0° and at 90°, and it's greatest at 45°, where it's S / 2.", "Soft metal gives way where the sliding is greatest, so the lines run at about 45°."],
        sense: "Nobody pulled at a slant. The slant was hidden in the straight pull.",
        because: "Turn the axes by 45°. The table with a single pull S becomes one where every entry has the size S/2, and the entries off the diagonal are the sliding.",
      };
    },
  ],
  3: [
    (r) => {
      const [thing, how] = r.pick([["a stick of chalk", "breaks where it is pulled apart most"], ["a dry stick of clay", "breaks where it is pulled apart most"], ["the shin bone of a skier whose boot is caught", "breaks where it is pulled apart most"], ["a rod of soft copper", "gives way where the faces slide most"], ["a rod of soft lead", "gives way where the faces slide most"]] as const), soft = how.includes("slide");
      return {
        question: `Imagine ${thing} being twisted harder and harder until it breaks. It ${how}. Where does the break run?`,
        right: soft ? ["Straight across, like a cut", "In a twist the sliding is greatest on cuts straight across, and that's just where soft metal gives way."] : ["In a spiral, at about 45°", "Turn the axes by 45°, and the sliding of the twist becomes a pull along one line and a squeeze along the other."],
        wrong: soft ? [["In a spiral, at about 45°", "That's where it's pulled apart most, and that's how chalk breaks. But soft metal can take a pull better than sliding.", "other-line"], ["At 45°, but flat, as when it's pulled", "In a straight pull the sliding is greatest at 45°. In a twist it's already greatest on the straight cut.", "straight-cut-only"]] : [["Straight across, like a cut", "There the faces only slide past each other, and this material can take that much better than a pull.", "straight-cut-only"], ["Along its length, like a split", "The twist gives only sliding on that cut, too.", "straight-cut-only"]],
        solution: ["On a cut straight across, a twist gives only sliding, T, and no pull.", "In axes turned by 45°, the same table has a pull T along one slant, a squeeze T along the other, and no sliding at all.", soft ? "Soft metal gives way where the sliding is greatest, and that's the cut straight across." : "This material breaks where it's pulled apart most. That's the cut at 45°, and a slanted line that keeps going around a stick is a spiral."],
        sense: "Break a piece of chalk, twist a piece of soft wire until it breaks, and compare the ends.",
        because: soft ? "Draw small squares on the rod and twist it. The squares lean over, which shows that there's sliding along the lines around the rod and along its length. The rod gives way along the shorter ones, the lines around it." : "Draw small squares on the stick and twist it. One diagonal of each square gets longer and the other gets shorter, and the material tears across the longer one.",
      };
    },
  ],
});

const cuts: Idea = {
  id: "cuts", name: "Forces on a cut", concept: true,
  spot: "Something is pulled, twisted, glued or pressed, and you look at a cut through it. How much pulls the faces apart, and how much slides them?",
  teach: [
    "Put your palms together and press. That's a force straight onto the cut between them. Now rub one palm along the other, and you have a force along the cut. Every force on a cut is a mixture of those two, and to describe it you need two directions: where the force points, and which way the cut faces. That's why S has two letters.",
    "Now take a sausage that's being pulled lengthwise and slice it at a slant. Two things are different from a straight slice. The slice is larger, by 1/cos θ, so there's less force on each square millimeter. And that force still points along the sausage, so it's no longer straight out of the slice. The part straight out is S cos² θ, and the part along the slice is S sin θ cos θ.",
    "At 30° that's 0.75 S and 0.43 S. At 45° both are 0.5 S, and that's where the sliding is greatest. So anything that breaks by sliding gives way at 45°, even though it was pulled straight.",
    "A twist is the same story, just turned. On the straight cut there's nothing but sliding, and at 45° there's nothing but a pull or a squeeze of the same size.",
  ],
  see: {
    demo: { plot: "slantcut" },
    guess: "Pull with 100 N on each square mm. At a slant of 30°, is there more pulling apart or more sliding? And at 60°, will the sliding be larger or smaller than at 30°?",
    saw: "At 30° there are 75 N pulling the faces apart and 43.3 N sliding them. At 60° the pull is down to 25 N, but the sliding is 43.3 N again. It rises to 50 N at 45° and then falls the same way it rose, because sine and cosine just trade places.",
  },
  plan: ["Say which way the force points and which way the cut faces. That gives you the first letter and the second.", "For a slanted cut, take the arrow straight out of it, (cos θ, sin θ), and put it into the table. Out comes the force on each square meter.", "Split that force. The part along the arrow pulls the faces apart, and the part along the cut slides them.", "Ask which one the material can't take, the pull or the sliding, and find the cut where that's greatest."],
  say: {
    ask: "You pull a bar perfectly straight. How can anything inside it slide?",
    points: ["On a slanted cut the force still points along the bar", "So part of it lies along the cut", "That part is greatest at 45°, where it's half of the pull per area", "Soft metals give way there"],
    model: "Imagine a slanted cut through the bar. The force across it still points along the bar, so it isn't at right angles to the cut. Part of it pulls the two faces apart, and the rest slides one face along the other. That sliding part is greatest at 45 degrees, where it's half of the pull on each square millimeter. Soft metals can't take much sliding, so they give way there, at a slant, even though I pulled straight.",
  },
  step: "A pulled bar, cut at a slant",
  before: { lesson: "vectors", what: "how to find the part of an arrow along a line at a slant" },
  make: (r, level): Made | null => (r.chance(level === 1 ? 0.4 : 0.3) ? cutCases(r, level) : cutNumbers(r, level)),
};

function cutNumbers(r: Random, level: Level): Made | null {
  const at = r.pick([10, 15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70]);
  if (level === 1) {
    const [thing, cut, loads] = r.pick([["A wooden beam", "It has a slanted glue joint", [4, 5, 6, 8, 10, 12]], ["A steel bar", "It has a slanted weld", [50, 60, 80, 100, 120, 150, 200]], ["A plastic strip", "It has a slanted seam", [5, 6, 8, 10, 15, 20]], ["A bar of soft copper", "Imagine a slanted cut through it", [10, 15, 20, 30, 40]]] as const), S = r.pick(loads);
    const slide = r.chance(0.5), value = slide ? S * sin(at) * cos(at) : S * cos(at) ** 2, other = slide ? S * cos(at) ** 2 : S * sin(at) * cos(at);
    return {
      question: `${thing} is pulled along its length with ${S} N on each square mm. ${cut} that faces ${at}° away from the length (0° would be straight across). How large is the force that ${slide ? "slides the faces along each other" : "pulls the faces apart"}, on each square mm of the slanted area?`,
      right: { value, why: slide ? `S sin θ cos θ = ${S} × ${num(sin(at))} × ${num(cos(at))} = ${num(value)} N.` : `S cos² θ = ${S} × ${num(cos(at) ** 2)} = ${num(value)} N.` },
      wrong: [
        { value: other, why: slide ? "That's the part straight out of the cut, which pulls the faces apart." : "That's the part along the cut, which slides the faces.", mistake: "other-line", work: [slide ? `${S} × ${num(cos(at))}² = ${num(other)} N` : `${S} × ${num(sin(at))} × ${num(cos(at))} = ${num(other)} N`] },
        { value: S * (slide ? sin(at) : cos(at)), why: "You took the right part of the force. But the slanted cut is also larger, so there's less force on each square mm, and that brings in one more cosine.", mistake: "only-once", work: [`${S} × ${num(slide ? sin(at) : cos(at))} = ${num(S * (slide ? sin(at) : cos(at)))} N`] },
        { value: S * sin(at) ** 2, why: "Test it at 90°, a cut along the length. There's no force on it at all, but your formula gives the whole pull.", mistake: "other-line", work: [`${S} × ${num(sin(at))}² = ${num(S * sin(at) ** 2)} N`] },
      ],
      typed: { unit: "N/mm²", hint: "There are two steps. The force is spread over a larger cut, and only part of it points the way you need." },
      solution: [`The cut is larger than a straight one by 1 / cos ${at}°. So each square mm of it gets ${S} × ${num(cos(at), 4)} = ${num(S * cos(at), 4)} N, still along the length.`, slide ? `To get the part of this force along the cut, multiply by sin ${at}° = ${num(sin(at), 4)}.` : `To get the part of this force straight out of the cut, multiply by cos ${at}° = ${num(cos(at), 4)}.`, `That's ${num(S * cos(at), 4)} × ${num(slide ? sin(at) : cos(at), 4)} = ${num(value)} N on each square mm.`],
      sense: slide ? `It can never be more than half of the pull, ${S / 2} N, and it only gets that large at 45°.` : `It's less than the ${S} N on a straight cut, because the slanted one is larger and isn't pulled straight on.`,
      proof: () => { const area1 = 7, force = S * area1, big = area1 / cos(at), out = [cos(at), sin(at)], f = [force / big, 0]; const pull = f[0] * out[0] + f[1] * out[1]; return slide ? Math.sqrt(f[0] ** 2 + f[1] ** 2 - pull ** 2) : pull; },
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const [metal, limit] = r.pick([["pure aluminum", 15], ["soft copper", 25], ["soft iron", 60], ["mild steel", 125], ["pure lead", 6], ["pure tin", 8], ["soft brass", 50], ["annealed silver", 20]] as const), wide = r.pick([3, 4, 5, 6, 8, 10, 12]), thick = r.pick([0.5, 1, 1.5, 2]), cut = wide * thick, value = 2 * limit * cut;
      return {
        question: `${capital(metal)} starts to give way when the sliding stress on any cut reaches ${limit} N on each square mm. A strip of it is ${wide} mm wide and ${thick} mm thick. With how many newtons can you pull it before it gives way?`,
        right: { value, why: `The worst cut is at 45°, where the sliding is half of the pull. So the pull can be ${2 * limit} N on each of the ${cut} square mm, which makes ${num(value)} N.` },
        wrong: [
          { value: limit * cut, why: "You took the sliding for the pull. Even on the worst cut only half of the pull goes into sliding, so you can pull twice as hard.", mistake: "lost-half", work: [`${limit} × ${cut} = ${num(limit * cut)} N`] },
          { value: (limit * cut) / Math.SQRT1_2, why: "At 45° the larger area and the part along the cut both count, with 0.707 each. Together that's one half.", mistake: "only-once", work: [`${limit} / 0.707 × ${cut} = ${num((limit * cut) / Math.SQRT1_2)} N`] },
          { value: 2 * limit, why: `That's the pull on one square mm. The cross section of the strip is ${cut} square mm.`, mistake: "other-question", work: [`2 × ${limit} = ${2 * limit} N on each square mm`] },
        ],
        typed: { unit: "N", hint: "On which slanted cut is the sliding greatest, and how large is it there? Then count the square millimeters." },
        solution: ["On a cut that faces θ away from the length, the sliding is S sin θ cos θ. It's greatest at 45°, where it's S / 2.", `The metal gives way when S / 2 reaches ${limit} N, so when S is ${2 * limit} N on each square mm.`, `The cross section of the strip is ${wide} × ${thick} = ${cut} square mm, so you can pull with ${2 * limit} × ${cut} = ${num(value)} N.`],
        sense: `That's the weight of about ${num(value / 9.8, 2)} kg.`,
        proof: () => { let worst = 0; for (let t = 0; t <= 90; t += 0.01) worst = Math.max(worst, sin(t) * cos(t)); return (limit / worst) * cut; },
      };
    }
    const xx = r.int(2, 9) * 10, yy = r.not(-5, 8, [0]) * 10, xy = r.not(-4, 4, [0]) * 10, along = r.pick(["x", "y"] as const), [m, n] = along === "x" ? [xx, xy] : [xy, yy], value = m * cos(at) + n * sin(at);
    if (Math.abs(value) < 5) return null;
    const other = along === "x" ? xy * cos(at) + yy * sin(at) : xx * cos(at) + xy * sin(at);
    return {
      question: `At one place in a loaded plate the stress table has the rows ${row(xx, xy)} and ${row(xy, yy)}, in N on each square mm. A cut there faces ${at}° away from x, toward y. How large is the part of the force along ${along}, on each square mm of this cut?`,
      right: { value, why: `The arrow straight out of the cut is (cos ${at}°, sin ${at}°) = (${num(cos(at), 4)}, ${num(sin(at), 4)}). The ${along === "x" ? "first" : "second"} row gives ${br(m)} × ${num(cos(at), 4)} + ${br(n)} × ${num(sin(at), 4)} = ${num(value)} N.` },
      wrong: [
        { value: m * sin(at) + n * cos(at), why: "You swapped the cosine and the sine. A cut at 0° faces along x, and then only the first entry of the row counts.", mistake: "other-line", work: [`${br(m)} × ${num(sin(at), 4)} + ${br(n)} × ${num(cos(at), 4)} = ${num(m * sin(at) + n * cos(at))}`] },
        { value: along === "x" ? xx * cos(at) : yy * sin(at), why: "You left out the entry off the diagonal. It belongs to the same row.", mistake: "diagonal-only", work: [`${along === "x" ? `${br(xx)} × ${num(cos(at), 4)}` : `${br(yy)} × ${num(sin(at), 4)}`} = ${num(along === "x" ? xx * cos(at) : yy * sin(at))}`] },
        { value: other, why: `That's the part along ${along === "x" ? "y" : "x"}. For the force along ${along}, use the row for ${along}.`, mistake: "mixed-letters", work: [`${num(other)} N along ${along === "x" ? "y" : "x"}`] },
      ],
      typed: { unit: "N/mm²", hint: `What goes into the table here is the arrow straight out of the cut, with the parts cos ${at}° and sin ${at}°. Which row gives the force along ${along}?` },
      solution: [`The arrow straight out of the cut has the parts cos ${at}° = ${num(cos(at), 4)} along x and sin ${at}° = ${num(sin(at), 4)} along y.`, `The force along ${along} comes from the row for ${along}, which is ${row(m, n)}.`, `${br(m)} × ${num(cos(at), 4)} + ${br(n)} × ${num(sin(at), 4)} = ${num(m * cos(at), 4)} ${plus(n * sin(at), 4)} = ${num(value)} N on each square mm.`],
      sense: "It works just like the answer of a crystal. You put in the way the cut faces, and out comes the force.",
      // Another way: a small wedge must be in balance. Add up the forces on its two straight faces.
      proof: () => { const slanted = 3, upright = slanted * cos(at), level2 = slanted * sin(at); return (m * upright + n * level2) / slanted; },
    };
  }
  const [c3, s3, len] = r.pick([[4, 3, 5], [3, 4, 5], [12, 5, 13], [5, 12, 13], [1, 1, Math.SQRT2], [2, 1, Math.sqrt(5)], [1, 2, Math.sqrt(5)]] as const);
  if (r.chance(0.5)) {
    // The table of a shaft that is pulled and twisted, built backward from its two principal pulls.
    const k = r.pick([2, 3]), T = k === 2 ? r.int(1, 6) * 10 : r.pick([15, 30, 45, 60]), pull = T * k, press = T / k, S0 = pull - press;
    return {
      question: `The surface of a drive shaft is pulled along its length with ${num(S0)} N on each square mm, and a twist adds a sliding stress of ${T} N. So the table there has the rows ${row(S0, T)} and ${row(T, 0)}. On one slanted cut nothing slides at all. The arrow straight out of it goes 1 toward y for every ${k} along x. How large is the pull on this cut, on each square mm?`,
      right: { value: pull, why: `Put the arrow (${k}, 1) into the table. You get (${num(S0 * k + T)}, ${num(T * k)}), which is ${pull} times the arrow. So the pull is ${pull} N on each square mm.` },
      wrong: [
        { value: S0, why: "That's the pull on the straight cut. On this slant the twist adds to it.", mistake: "straight-cut-only", work: [`Straight across: ${num(S0)} N`] },
        { value: S0 + T, why: "These two numbers belong to the straight cut, and on a slanted one they don't just add. Put the arrow straight out of the cut into the table.", mistake: "table-is-thing", work: [`${num(S0)} + ${T} = ${num(S0 + T)} N`] },
        { value: pull * Math.sqrt(k * k + 1), why: `That's the force for an arrow of length ${num(Math.sqrt(k * k + 1))}. The arrow out of the cut has to have length 1.`, mistake: "other-question", work: [`√(${num(S0 * k + T)}² + ${num(T * k)}²) = ${num(pull * Math.sqrt(k * k + 1))}`] },
      ],
      typed: { unit: "N/mm²", hint: `Put the arrow (${k}, 1) into the table. If nothing slides, the force has to be a multiple of this arrow.` },
      solution: [`Take the arrow (${k}, 1), straight out of the cut. The first row gives ${num(S0)} × ${k} + ${T} × 1 = ${num(S0 * k + T)}, and the second gives ${T} × ${k} + 0 × 1 = ${T * k}.`, `So the force has the parts ${num(S0 * k + T)} and ${T * k}, which are ${pull} times ${k} and ${pull} times 1. It points straight out of the cut, so it's all pull and no sliding.`, `For an arrow of length 1, the force is ${pull} N on each square mm.`],
      sense: `It's more than the ${num(S0)} N on the straight cut. At right angles to this cut there's another one without sliding, where the faces are pressed together with ${num(press)} N. And ${pull} − ${num(press)} = ${num(S0)}, as it should be.`,
      proof: () => { let most = 0; for (let t = 0; t < 180; t += 0.02) most = Math.max(most, S0 * cos(t) ** 2 + 2 * T * sin(t) * cos(t)); return most; },
    };
  }
  const xx = r.int(1, 8) * 10, yy = r.int(-4, 8) * 10, xy = r.not(-4, 4, [0]) * 10, [C, Q] = [c3 / len, s3 / len], Fx = xx * C + xy * Q, Fy = xy * C + yy * Q, pull = Fx * C + Fy * Q, slide = Math.abs(Fy * C - Fx * Q), want = r.chance(0.5), value = want ? pull : slide;
  if (value < 4 || pull < 2) return null;
  return {
    question: `At one place in a machine part, the stress table has the rows ${row(xx, xy)} and ${row(xy, yy)}, in N on each square mm. There's a crack there, and the arrow straight out of it goes ${s3} toward y for every ${c3} along x. How large is the force that ${want ? "pulls the crack open" : "slides its two sides along each other"}, on each square mm?`,
    right: { value, why: `On the crack the force has the parts ${num(Fx, 4)} and ${num(Fy, 4)}. The part of it ${want ? "straight out of the crack" : "along the crack"} is ${num(value)} N.` },
    wrong: [
      { value: want ? slide : pull, why: want ? "That's the part along the crack. It slides the two sides, but it doesn't open them." : "That's the part straight out of the crack, which pulls it open.", mistake: "other-line", work: [`The other part: ${num(want ? slide : pull)} N`] },
      { value: Math.hypot(Fx, Fy), why: "That's the whole force on the crack. Only part of it points the way the question asks for.", mistake: "other-question", work: [`√(${num(Math.abs(Fx), 4)}² + ${num(Math.abs(Fy), 4)}²) = ${num(Math.hypot(Fx, Fy))} N`] },
      { value: want ? Math.abs(xx * C * C + yy * Q * Q) : Math.abs((yy - xx) * C * Q), why: "You left out the entry off the diagonal. On a slanted cut it contributes too.", mistake: "diagonal-only", work: [`Without the entry ${num(xy)} it would be ${num(want ? Math.abs(xx * C * C + yy * Q * Q) : Math.abs((yy - xx) * C * Q))} N`] },
    ],
    typed: { unit: "N/mm²", hint: "Shrink the arrow out of the crack to length 1. Put it into the table, and then split the force that comes out." },
    solution: [`The arrow (${c3}, ${s3}) has length ${num(len)}. Shrunk to length 1, it's (${num(C, 4)}, ${num(Q, 4)}).`, `Put that into the table: ${br(xx)} × ${num(C, 4)} + ${br(xy)} × ${num(Q, 4)} = ${num(Fx, 4)} along x, and ${br(xy)} × ${num(C, 4)} + ${br(yy)} × ${num(Q, 4)} = ${num(Fy, 4)} along y.`, `The part straight out of the crack is ${br(Fx, 4)} × ${num(C, 4)} + ${br(Fy, 4)} × ${num(Q, 4)} = ${num(pull)} N.`, ...(want ? ["That's what pulls it open."] : [`The part along it is ${br(Fy, 4)} × ${num(C, 4)} − ${br(Fx, 4)} × ${num(Q, 4)}, which has the size ${num(slide)} N.`])],
    sense: "A crack grows mostly when it's pulled open, so engineers look for the slant where that part is largest.",
    proof: () => { const t = Math.atan2(2 * xy, xx - yy) / 2, easy = xx * Math.cos(t) ** 2 + 2 * xy * Math.cos(t) * Math.sin(t) + yy * Math.sin(t) ** 2, hard = xx + yy - easy, d = Math.atan2(s3, c3) - t; return want ? easy * Math.cos(d) ** 2 + hard * Math.sin(d) ** 2 : Math.abs((hard - easy) * Math.sin(d) * Math.cos(d)); },
  };
}

const MU0 = 1.2566e-6;
const fieldCases = fromCases({
  1: [
    (r) => {
      const [scene, pull] = r.pick([["The north pole of one magnet is held near the south pole of another", true], ["The north poles of two equal magnets are held close together", false], ["Two metal plates carry opposite charges and face each other", true], ["Two balls carry equal charges of the same sign", false]] as const);
      return {
        question: `${scene}. Think of a flat sheet halfway between them. How do the field lines pass the force from one to the other?`,
        right: pull ? ["They go straight through the sheet and pull along their length", "There's a pull along the lines. Add it up over the sheet, and you have the whole force."] : ["They get bent aside, run along the sheet, and push across it", "Lines from the two sides can't cross. In the middle they run along the sheet, and there they push each other away."],
        wrong: [pull ? ["They get bent aside, run along the sheet, and push across it", "That's what happens between equal poles or equal charges. Here the lines run from one to the other.", "other-line"] : ["They go straight through the sheet and pull along their length", "That's what happens between opposite poles or charges. Here no line leads from one to the other.", "other-line"], ["They do nothing, it's the air that passes on the force", "It works just as well with all the air pumped out. The stress is in the field.", "space-is-nothing"]],
        solution: ["Think of how the lines run. They lead from one to the other only if the two are opposite.", pull ? "Here they are, so the lines go straight through the sheet halfway between them." : "Here they aren't. The lines of both bend away, and halfway between them they run along the sheet.", pull ? "The field pulls along its lines, so the two are drawn together." : "The field pushes across its lines, so the two are driven apart."],
        sense: "Think of stretched rubber bands that shove each other aside. That one picture gives you the right direction every time.",
        because: pull ? "Let them move closer. The space filled with field gets smaller, so there's less energy in it, and things move toward less energy." : "Push them together. The lines get crowded into less space, so the field gets stronger and its energy grows. Left alone, things move toward less energy, so these two move apart.",
      };
    },
  ],
  2: [
    (r) => {
      const k = r.pick([2, 3, 4, 5, 10]), who = r.pick(["The plates of a capacitor feel the stress of the field between them", "Two magnets stick together, and the field pulls across the place where they touch", "The field inside a strong coil pushes its wires outward"]);
      return {
        question: `${who}. Now the field is made ${k} times as strong. What happens to the force?`,
        right: [`It becomes ${k * k} times as large`, "The stress goes with the square of the field. It takes more charge or current to make the stronger field, and that field also pulls harder on each bit of it."],
        wrong: [[`It becomes ${k} times as large`, `It's true that there's ${k} times as much charge or current. But each bit of it is also pushed ${k} times as hard.`, "only-once"], ["It stays the same, because there's still nothing in that space that could push harder", "The stress is in the field itself. A stronger field pulls and pushes harder.", "space-is-nothing"]],
        solution: ["The stress is ½ ε₀ E² for an electric field and B²/(2 μ₀) for a magnetic one.", `With ${k} times the field, the square is ${k} × ${k} = ${k * k} times as large.`, "The area hasn't changed, so the force grows by the same factor."],
        sense: "That's why strong magnets are so dangerous for fingers, and why the coils of the very strongest ones can burst.",
        because: `Think of energy. The energy in each cubic meter goes with the square of the field too. So if something moves by a millimeter and the space filled with field changes, the energy involved is ${k * k} times what it was before.`,
      };
    },
  ],
  3: [
    (r) => {
      const f = r.pick(["electric", "magnetic"]);
      return {
        question: `You turn a flat sheet in empty space in ${f === "electric" ? "an electric" : "a magnetic"} field. At first the lines go straight through it, and at the end they run along it. How does the size of the force on each square meter change?`,
        right: ["It doesn't change, only its direction does", "It has the same size at every slant. It swings from a pull straight out, through a force along the sheet, to a push straight in."],
        wrong: [["It falls to zero, because at the end no lines go through", "The number of lines through the sheet does fall to zero. But lines that run along it push across their length, just as hard as they pull along it.", "other-question"], ["It's largest at 45° and smaller on both sides", "The part along the sheet is largest there. But the part straight out is zero there, and the two together always have the same size.", "other-question"]],
        solution: ["Say the lines are at an angle θ to the arrow out of the sheet, and u is the energy in each cubic meter. Then the part straight out is u cos 2θ, and the part along the sheet is u sin 2θ.", "Square them, add them, and take the root, and you get u at every angle θ.", "So only the direction changes. At 0° it's a pull straight out, at 45° it lies in the sheet, and at 90° it's a push straight in."],
        sense: "A pulled bar is different. On a cut along its length there's no force at all.",
        because: "The table is a pull u along the lines and −u across them. Put in an arrow of length 1 and split it into its two parts, and one of them just changes its sign. That doesn't change the length of what comes out.",
      };
    },
  ],
});

const field: Idea = {
  id: "field", name: "Field lines that pull and push", concept: true,
  spot: "Magnets, charged plates or coils pull and push through empty space, or a sheet lies in a field and you're asked for the force on it.",
  teach: [
    "Think of the rope in a tug of war, and of people standing shoulder to shoulder on a crowded bus. The rope pulls along its length, and the shoulders push sideways. A field does both at once. It pulls along its lines like the rope, and it pushes from line to line like the shoulders. Both are equally strong, ½ ε₀ E² on each square meter, or B²/(2 μ₀) for magnets.",
    "How much is that? At 1 tesla it's 400,000 newtons on each square meter, or 40 newtons on each square centimeter. That's how a strong magnet not much larger than a thumbnail can hold five kilograms.",
    "The square comes from the field's two jobs. A stronger field takes more charge or current to make, and it also pulls harder on each bit of it. The half comes from the skin where the field ends. It's full on one side and zero on the other, so the charges feel the average.",
    "On a slanted sheet both are at work, the pull along the lines and the push across them. Straight out of the sheet they partly cancel. At 45° they cancel completely, and the force that's left lies in the sheet.",
  ],
  see: {
    demo: { plot: "twosheets" },
    guess: "Set the left sheet to 1 and the right one to −1, like the plates of a capacitor. Where is there a field, and on which side is each sheet pulled? Then set both to 1. What changes?",
    saw: "At first the field is 1 between the sheets and 0 outside. So each sheet is pulled only from the inside, and the two are drawn together. The charge sits where the field jumps from 0 to 1, so it feels ½ on average. With 1 and 1 the field is 0 between them and has the size 1 outside, so each sheet is pulled outward. That's how equal charges push each other apart.",
  },
  plan: ["Find the field at your sheet, and the angle between the lines and the arrow straight out of it.", "If the lines go straight through, it's a pull of ½ ε₀ E² or B²/(2 μ₀) on each square meter. If they run along the sheet, it's a push of the same size.", "At a slant θ, multiply that by cos 2θ for the part straight out and by sin 2θ for the part along the sheet.", "Multiply by the area in square meters.", "For the force on something inside a closed surface, add up over all sides. Only the differences count."],
  say: {
    ask: "How can a magnet pull on a nail through empty space, when nothing touches it?",
    points: ["The field fills the space between them", "It carries energy and momentum, so it can pass on a force", "It pulls along its lines, with B²/(2 μ₀) on each square meter", "It works without any air"],
    model: "The space between them isn't really empty, because the field is there. The field holds energy and can carry momentum, and handing over momentum every second is what a force is. Along the lines there's a pull, like in a stretched rubber band. The lines run from the magnet into the nail, so the nail gets pulled along them. You can pump out all the air and it still works.",
  },
  step: "Rubber bands that shove",
  before: { lesson: "field-energy", what: "how much energy and momentum a field holds, and how they flow" },
  make: (r, level): Made | null => (r.chance(0.25) ? fieldCases(r, level) : fieldNumbers(r, level)),
};

function fieldNumbers(r: Random, level: Level): Made | null {
  if (level === 1) {
    if (r.chance(0.6)) {
      const B = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5]), A = r.pick([1, 2, 3, 4, 5, 8, 10, 20]), u = (B * B) / (2 * MU0), value = (u * A) / 1e4, thing = r.pick(["Two magnets stick together", "A magnet holds an iron plate", "A magnet holds a steel door shut", "A lifting magnet holds an iron block"]);
      return {
        question: `${thing}. The field goes straight through the ${A} square cm where they touch, and it's ${B} tesla strong. How hard do they pull on each other? (μ₀ = 1.257 × 10⁻⁶)`,
        right: { value, why: `The pull is B²/(2 μ₀) = ${num(u)} N on each square meter, and ${A} cm² is ${num(A / 1e4)} m². That makes ${num(value)} N.` },
        wrong: [
          { value: 2 * value, why: "The half is missing. In the skin where the field ends, the currents feel only half of it on average.", mistake: "lost-half", work: [`B² / μ₀ × area = ${num(2 * value)} N`] },
          { value: value / B, why: "You have to square the field. It has two jobs, because the currents make it and it pushes on them.", mistake: "only-once", work: [`${B} / (2 μ₀) × area = ${num(value / B)} N`] },
          { value: u, why: `That's the pull on a whole square meter. Here the area is only ${A} square cm.`, mistake: "other-question", work: [`${B}² / (2 × 1.257 × 10⁻⁶) = ${num(u)} N on each square meter`] },
        ],
        typed: { unit: "N", hint: "Along the lines, the pull on each square meter is B²/(2 μ₀). A square centimeter is one ten-thousandth of a square meter." },
        solution: [`The lines go straight through, so they pull with B²/(2 μ₀) on each square meter: ${num(B * B)} / (2.513 × 10⁻⁶) = ${num(u, 4)} N/m².`, `The area is ${A} cm² = ${num(A / 1e4)} m².`, `So the pull is ${num(u, 4)} × ${num(A / 1e4)} = ${num(value)} N.`],
        sense: `That's enough to hold about ${num(value / 9.8, 2)} kg. With a gap in between, the field would be weaker and the force much smaller.`,
        // Another way: pull them apart by a tiny gap and see how much field energy is needed to fill it.
        proof: () => { const gap = 1e-6, energyIn = (d: number) => ((B * B) / (2 * MU0)) * (A / 1e4) * d; return (energyIn(2 * gap) - energyIn(gap)) / gap; },
      };
    }
    const E = r.pick([0.2, 0.3, 0.5, 0.8, 1.5, 2, 2.5]), A = r.pick([0.01, 0.02, 0.04, 0.05, 0.1, 0.2, 0.5]), u = (EPSILON * (E * 1e6) ** 2) / 2, value = u * A;
    return {
      question: `Two metal plates of ${A} m² carry opposite charges. In the narrow gap between them the field is ${E} million volts per meter. With how many newtons does one plate pull on the other? (ε₀ = 8.854 × 10⁻¹²)`,
      right: { value, why: `½ ε₀ E² = ${num(u)} N on each square meter, and times ${A} m² that's ${num(value)} N.` },
      wrong: [
        { value: 2 * value, why: "The half is missing. In front of the charge there's the full field, and behind it, in the metal, there's none. On average the charge feels half.", mistake: "lost-half", work: [`ε₀ E² × ${A} = ${num(2 * value)} N`] },
        { value: value / E, why: "The field counts twice. It tells you how much charge is on the plate, and also how hard each charge is pulled.", mistake: "only-once", work: [`½ × 8.854 × 10⁻¹² × ${E} × 10¹² × ${A} = ${num(value / E)} N`] },
        { value: u, why: `That's the pull on one square meter. The area of each plate is ${A} m².`, mistake: "other-question", work: [`½ × 8.854 × 10⁻¹² × (${num(E * 1e6)})² = ${num(u)}`] },
      ],
      typed: { unit: "N", hint: "Along the lines, the pull on each square meter is ½ ε₀ E². Remember that a million squared is 10¹²." },
      solution: [`The lines go straight from plate to plate and pull along their length, with ½ ε₀ E² on each square meter.`, `E² = (${E} × 10⁶)² = ${num(E * E)} × 10¹², so ½ × 8.854 × 10⁻¹² × ${num(E * E)} × 10¹² = ${num(u)} N/m².`, `Times ${A} m², that's ${num(value)} N.`],
      sense: `That's the weight of about ${num((value / 9.8) * 1000, 2)} g. Air breaks down at about 3 million volts per meter, so electric pulls on plates stay small. Magnets do much better.`,
      proof: () => { const charge = EPSILON * E * 1e6 * A, layers = 1000; let force = 0; for (let i = 0; i < layers; i++) force += (charge / layers) * E * 1e6 * ((i + 0.5) / layers); return force; },
    };
  }
  if (level === 2) {
    if (r.chance(0.45)) {
      const M = r.pick([2, 5, 10, 20, 50, 100, 200, 500, 1000]), A = r.pick([2, 5, 10, 20, 50, 100, 200, 400]), F = M * 9.8, value = Math.sqrt((2 * MU0 * F) / (A / 1e4));
      if (value > 1.7 || value < 0.1) return null;
      return {
        question: `An electromagnet has to hold an iron load of ${num(M)} kg. The field goes straight through the ${A} square cm where they touch. How many tesla does it take, at least? (Use 9.8 N for each kilogram, and μ₀ = 1.257 × 10⁻⁶.)`,
        right: { value, why: `${num(F)} N on ${num(A / 1e4)} m² is ${num(F / (A / 1e4))} N/m². Set B²/(2 μ₀) equal to that, and B = ${num(value)} tesla.` },
        wrong: [
          { value: value / Math.SQRT2, why: "The half is missing in the pull. So the field came out too weak, and the load would fall.", mistake: "lost-half", work: [`B² / μ₀ = ${num(F / (A / 1e4))}`, `B = ${num(value / Math.SQRT2)}`] },
          { value: value * value, why: "That's B². The pull goes with the square of the field, so take the root.", mistake: "only-once", work: [`2 × 1.257 × 10⁻⁶ × ${num(F / (A / 1e4))} = ${num(value * value)}`] },
          { value: value / Math.sqrt(9.8), why: "You used the kilograms as if they were the force. Each kilogram weighs 9.8 N.", mistake: "other-question", work: [`${num(M)} kg on ${num(A / 1e4)} m² gives ${num(M / (A / 1e4))}`, `B = ${num(value / Math.sqrt(9.8))}`] },
        ],
        typed: { unit: "T", hint: "How much force is that on each square meter? Set it equal to B²/(2 μ₀) and solve for B." },
        solution: [`The load weighs ${num(M)} × 9.8 = ${num(F)} N. On ${num(A / 1e4)} m² that's ${num(F / (A / 1e4))} N on each square meter.`, `This has to equal B²/(2 μ₀), so B² = 2 × 1.257 × 10⁻⁶ × ${num(F / (A / 1e4))} = ${num(value * value)}.`, `The root is ${num(value)} tesla.`],
        sense: "Iron can carry up to about 2 tesla, so this can be done. In practice you'd use more, because even a thin layer of dirt weakens the field.",
        proof: () => solve((B) => ((B * B) / (2 * MU0)) * (A / 1e4) - F, 0, 10),
      };
    }
    const E = r.pick([0.5, 0.8, 1, 1.5, 2]), at = r.pick([10, 15, 20, 25, 30, 35, 50, 55, 60, 65, 70, 75]), u = (EPSILON * (E * 1e6) ** 2) / 2, out = r.chance(0.5), value = out ? u * cos(2 * at) : u * sin(2 * at), partOut = u * 2 * cos(at) ** 2;
    if (Math.abs(value) < 0.05 * u) return null;
    return {
      question: `Imagine a flat sheet in an electric field of ${E} million volts per meter. The lines make an angle of ${at}° with the arrow straight out of the sheet. On each square meter, how large is the part of the force that points ${out ? "straight out of the sheet? (A push into it counts as minus.)" : "along the sheet?"} (ε₀ = 8.854 × 10⁻¹²)`,
      right: { value, why: out ? `ε₀ (E_x E_x − ½ E²) = ε₀ E² (cos² ${at}° − ½) = ${num(2 * u)} × ${br(cos(at) ** 2 - 0.5)} = ${num(value)} N/m².` : `ε₀ E_y E_x = ε₀ E² sin ${at}° cos ${at}° = ${num(2 * u)} × ${num(sin(at) * cos(at))} = ${num(value)} N/m².` },
      wrong: out ? [
        { value: partOut, why: "That's only the first piece of the formula, E_x E_x. On the diagonal you also have to subtract ½ E².", mistake: "diagonal-only", work: [`${num(2 * u)} × ${num(cos(at) ** 2)} = ${num(partOut)} N/m²`] },
        { value: u, why: "That's the pull when the lines go straight through. Here they're at a slant.", mistake: "straight-cut-only", work: [`½ ε₀ E² = ${num(u)} N/m²`] },
        { value: u * sin(2 * at), why: "That's the part along the sheet.", mistake: "other-line", work: [`${num(2 * u)} × ${num(sin(at))} × ${num(cos(at))} = ${num(u * sin(2 * at))} N/m²`] },
      ] : [
        { value: u * cos(2 * at), why: "That's the part straight out of the sheet.", mistake: "other-line", work: [`${num(2 * u)} × (${num(cos(at) ** 2)} − ½) = ${num(u * cos(2 * at))} N/m²`] },
        { value: value / 2, why: "You kept the ½ from the pull along the lines. Off the diagonal the second piece is zero, and all that's left is ε₀ E_y E_x.", mistake: "lost-half", work: [`½ × ${num(2 * u)} × ${num(sin(at) * cos(at))} = ${num(value / 2)} N/m²`] },
        { value: 2 * u * sin(at), why: "The cosine is missing. The table uses the part of E along the sheet times the part straight through it.", mistake: "only-once", work: [`${num(2 * u)} × ${num(sin(at))} = ${num(2 * u * sin(at))} N/m²`] },
      ],
      typed: { unit: "N/m²", hint: "Let x point straight out of the sheet. Then E_x = E cos θ and E_y = E sin θ. Use S_ij = ε₀ (E_i E_j − ½ δ_ij E²)." },
      solution: [`Let x point straight out of the sheet. Then E_x = E × ${num(cos(at))} and E_y = E × ${num(sin(at))}, and ε₀ E² = ${num(2 * u)} N/m².`, out ? `The part straight out is S_xx. Both letters are the same, so δ is 1 and we get ε₀ E² (${num(cos(at) ** 2)} − ½).` : `The part along the sheet is S_yx. The letters are different, so δ is 0 and we get ε₀ E² × ${num(sin(at))} × ${num(cos(at))}.`, `That's ${num(value)} N on each square meter.`],
      sense: out ? (value > 0 ? "It's positive, because below 45° the pull along the lines wins." : "It's negative, because beyond 45° the push across the lines wins.") : `It's largest at 45°, where it's ${num(u)} N/m². There the part straight out is zero.`,
      // Another way: along the lines the pull is u, across them it is −u. Split the arrow out of the sheet into these two.
      proof: () => { const along = u * cos(at), across = -u * -sin(at); const Fx = along * cos(at) - across * sin(at), Fy = along * sin(at) + across * cos(at); return out ? Fx : Fy; },
    };
  }
  if (r.chance(0.4)) {
    const at = r.int(3, 17) * 5, value = 2 * at, f = r.pick(["electric", "magnetic"]), where = r.pick(f === "electric" ? ["in the empty space between two plates", "near a charged ball", "beside a charged wire"] : ["near a wire that carries a current", "beside a long coil", "between two magnets"]);
    if (value === 90 || Math.abs(at - 60) < 1) return null;
    return {
      question: `Somewhere ${where}, the lines of ${f === "electric" ? "an electric" : "a magnetic"} field make an angle of ${at}° with the arrow straight out of a flat sheet. The field on the side of the arrow puts a force on the sheet. What is the angle between this force and the arrow, in degrees?`,
      right: { value, why: `The force has u cos 2θ straight out and u sin 2θ along the sheet. So it points at twice the angle, 2 × ${at}° = ${value}°.` },
      wrong: [
        { value: at, why: "That's where the lines point. If there were only the pull along them, that's where the force would be. But the push across them turns it farther.", mistake: "one-number", work: [`The force along the lines: ${at}°`] },
        { value: 180 - value, why: "You have the pull along the lines and the push across them with the wrong signs.", mistake: "lost-sign", work: [`180 − ${value} = ${180 - value}°`] },
        { value: Math.abs(90 - value), why: "That's the angle to the sheet itself. The question asks for the angle to the arrow straight out of it.", mistake: "other-line", work: [`The angle between force and sheet is ${Math.abs(90 - value)}°`] },
      ],
      typed: { unit: "°", hint: "Find the part straight out and the part along the sheet. Which angle has these two as its cosine and its sine?" },
      solution: [`Straight out, the force is u (2 cos² θ − 1) = u cos 2θ, where u is the energy in each cubic meter. At ${at}° that's ${num(cos(value))} u.`, `Along the sheet it's 2 u sin θ cos θ = u sin 2θ = ${num(sin(value))} u.`, `An arrow with the parts cos 2θ and sin 2θ points at the angle 2θ = ${value}°.`],
      sense: `Test it. At 0° the force is a pull straight out. At 45° it lies in the sheet, 90° away. At 90° it's a push, at 180°. ${value > 90 ? "Here it's already pushing into the sheet." : "Here it's still pulling."}`,
      proof: () => { const n = [1, 0], e = [cos(at), sin(at)], dot = n[0] * e[0] + n[1] * e[1], F = [2 * dot * e[0] - n[0], 2 * dot * e[1] - n[1]]; return Math.acos(F[0] / Math.hypot(F[0], F[1])) / rad; },
    };
  }
  const e1 = r.pick([0, 0.2, 0.4, 0.5, 0.8, 1, -0.2, -0.4]), e2 = r.pick([0.6, 1, 1.2, 1.5, 2, 2.4]), k = (EPSILON * 1e12) / 2, value = k * (e2 * e2 - e1 * e1);
  if (e2 - Math.abs(e1) < 0.2) return null;
  return {
    question: `A flat layer of charge lies in a steady field that points along x. The field is ${num(e1)} million volts per meter on its left and ${num(e2)} million on its right. How large is the force on each square meter of the layer? (ε₀ = 8.854 × 10⁻¹²)`,
    right: { value, why: `The field on the right pulls with ½ ε₀ E² to the right, and the one on the left ${e1 === 0 ? "does nothing" : "pulls to the left"}. The difference is ½ ε₀ (${num(e2 * e2)} − ${num(e1 * e1)}) × 10¹² = ${num(value)} N/m².` },
    wrong: [
      { value: 2 * value, why: "The half is missing in the stress.", mistake: "lost-half", work: [`ε₀ (${num(e2 * e2)} − ${num(e1 * e1)}) × 10¹² = ${num(2 * value)}`] },
      ...(e1 === 0 ? [] : [{ value: k * (e2 * e2 + e1 * e1), why: "You added the two pulls. But they act on opposite sides of the layer, one to the right and the other to the left.", mistake: "lost-sign", work: [`½ ε₀ (${num(e2 * e2)} + ${num(e1 * e1)}) × 10¹² = ${num(k * (e2 * e2 + e1 * e1))}`] }, { value: k * e2 * e2, why: "That's only the pull on the right side. The field on the left pulls too, the other way.", mistake: "other-question", work: [`½ ε₀ × ${num(e2 * e2)} × 10¹² = ${num(k * e2 * e2)}`] }]),
      { value: 2 * k * (e2 - e1), why: "The field has to come in twice. Its jump gives you the charge, and its average pushes on that charge.", mistake: "only-once", work: [`ε₀ × ${num(e2 - e1)}, with a field of 1 million`, `${num(2 * k * (e2 - e1))}`] },
    ],
    typed: { unit: "N/m²", hint: "Put a flat box around one square meter of the layer. The field pulls outward on both faces." },
    solution: [`Put a thin box around one square meter of the layer. Only its right and left faces matter.`, `On the right face the field pulls outward, to the right, with ½ ε₀ × (${num(e2)} × 10⁶)² = ${num(k * e2 * e2, 4)} N.`, `On the left face it pulls outward too, and that's to the left, with ${num(k * e1 * e1, 4)} N.`, `What's left over is ${num(k * e2 * e2, 4)} − ${num(k * e1 * e1, 4)} = ${num(value)} N, to the right.`],
    sense: `You can check it with charge times field. By Gauss's law there are ε₀ × ${num(e2 - e1)} × 10⁶ = ${num(EPSILON * (e2 - e1) * 1e6)} coulombs on the square meter, in an average field of ${num((e1 + e2) / 2)} × 10⁶. That gives ${num(value)} N again.`,
    proof: () => { let force = 0; const slices = 1000, jump = (e2 - e1) * 1e6; for (let i = 0; i < slices; i++) force += ((EPSILON * jump) / slices) * (e1 * 1e6 + (jump * (i + 0.5)) / slices); return force; },
  };
}

const countCases = fromCases({
  1: [
    (r) => {
      const [what, why, from] = r.pick([["the stress at a point inside a bridge", "You need the way the cut faces and the way the force points.", "the way the cut faces, and then the way the force on it points"], ["the turning of a wheel that lies flat on a table", "It goes from one direction toward another, for example from x toward y.", "the direction it turns from and the one it turns toward"], ["how a field moves the charges in a crystal", "You need the way the field points and the way the answer points.", "a direction for the field and one for the answer"], ["how a rubber sheet is stretched and slanted at a point", "You need the direction of a line drawn on it, and the direction in which the end of that line has moved.", "the direction of a line on the sheet, and the direction its end moves"], ["the inertia of a lopsided body", "You need the axis of the spin and the part of L you're asking for.", "a direction for the spin and one for L"]] as const);
      return {
        question: `How many directions do you have to name to ask for one entry in the description of ${what}?`,
        right: ["Two, so it's a table", why],
        wrong: [["One, so it's an arrow", `One isn't enough. You have to name ${from}.`, "arrow-for-a-pair"], ["None, one plain number says it all", "A plain number is the same whichever way you look. Here the answer depends on the directions you name.", "one-number"]],
        solution: ["Imagine you're on the phone, asking someone for a single number out of this description. What do you have to name?", why, "That makes two directions, so each entry has two small letters."],
        sense: "The number of directions is called the rank. It's 0 for a number, 1 for an arrow and 2 for a table.",
        because: "Turn your axes and watch what happens. A plain number stays the same, the parts of an arrow change with one cosine each, and here each entry changes with two.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, stored] = r.pick([["polarization of a crystal in an electric field", true], ["stretching of a crystal by a stress", true], ["electric current in a crystal of graphite", false], ["flow of heat through a crystal", false]] as const);
      return {
        question: `You can flip the table for the ${thing} over its diagonal, and it doesn't change. What is the reason?`,
        right: stored ? ["Otherwise a loop of pushes would give energy for nothing", "You get back what you put in when the push goes off. So the account for a loop has to end at zero, and that makes the crooked entries equal."] : ["The motions of the atoms work equally well backward in time", "Here energy is only used up, so the loop argument says nothing. Lars Onsager found the reason in 1931."],
        wrong: [["The shape of the crystal, because its left half is like its right half", "Many crystals don't have matching halves, and you can flip their tables too. This rule doesn't come from the shape.", "anything-goes"], stored ? ["The motions of the atoms work equally well backward in time", "That's true, and it's the reason for currents and heat. But where energy is stored and comes back, energy alone is enough.", "other-question"] : ["Otherwise a loop of pushes would give energy for nothing", "That works only where energy is stored and given back. A current or a flow of heat just uses it up.", "other-question"]],
        solution: ["First ask whether the push stores energy that comes back when you switch it off.", stored ? "Here it does, as in a spring, so you can go around a loop of two pushes and keep count." : "Here it doesn't. The energy ends up as heat, and you don't get it back.", stored ? "If the two crooked entries were different, one way around the loop would pay, again and again." : "So you have to look at the jostling of the atoms. If each motion is as likely as the same film run backward, x leads to y just as often as y leads to x."],
        sense: "Both arguments lead to the same rule: crooked entries across the diagonal from each other are equal.",
        because: stored ? "Try it with springs. Whatever slanted springs you put together, the table for the motion always stays the same when you flip it, because each spring gives back what it took." : "Switch on a magnet, and the backward film no longer shows a possible motion. And that's exactly when the table stops being symmetrical.",
      };
    },
  ],
  3: [
    (r) => {
      const [n, world] = r.pick([[2, "a flat world with two directions"], [4, "a world with four directions of space"], [5, "a world with five directions of space"]] as const), pairs = (n * (n - 1)) / 2;
      return {
        question: `In our space you can draw a twist as an arrow. Could physicists do that in ${world}?`,
        right: [`No, a twist there needs ${WORDS10[pairs]} ${pairs === 1 ? "number" : "numbers"}`, `An arrow there has ${WORDS10[n]}. But a twist belongs to pairs of directions, and there ${pairs === 1 ? "is only one pair" : `are ${pairs} pairs`}. The two counts agree only when there are three directions.`],
        wrong: [[`Yes, with an arrow of ${WORDS10[n]} parts`, "An arrow has one part for each direction. A twist has one number for each pair of directions.", "arrow-for-a-pair"], ["Yes, because a twist always has an axis", n === 2 ? "In a flat world there's no direction left over for an axis." : "The axis is the one direction that's left over beside a pair. With more than three directions, several are left over.", "arrow-for-a-pair"]],
        solution: ["A twist turns one direction toward another, so count the pairs of different directions.", `With ${WORDS10[n]} directions there are ${n} × ${n - 1} / 2 = ${pairs}.`, `An arrow has one part for each direction, ${n} in all. Since ${pairs} isn't ${n}, the trick doesn't work.`],
        sense: "With three directions there are 3 × 2 / 2 = 3 pairs. That lucky accident gave us the cross product.",
        because: `Write the table for all the pairs. The diagonal is zero, and every number below it is minus the one across from it. Above the diagonal of a table with ${n} rows there ${pairs === 1 ? "is 1 place" : `are ${pairs} places`}.`,
      };
    },
  ],
});
const WORDS10 = ["none", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

const count: Idea = {
  id: "count", name: "How many numbers it takes", concept: true,
  spot: "You're asked how many entries a table has, how many of them are really different, or whether something is an arrow or a table.",
  teach: [
    "Think of a box of dominoes. If a tile can have 3 different pictures on its left half and 3 on its right, there are 3 × 3 = 9 kinds. An entry of a table is like that, with one letter for the answer and one for the push. A table that links a stress, which has two letters, to an arrow has three letters, and so 3 × 3 × 3 = 27 entries.",
    "Now suppose you can turn a tile around and it still counts as the same one, so xy and yx are the same. Then 6 kinds are left: the 3 doubles xx, yy and zz, and 3 mixed ones. That's a table you can flip over its diagonal.",
    "Or suppose that turning a tile around changes its sign. Then the doubles must be zero, because they're equal to minus themselves, and only the 3 mixed ones are left. That's a twist. In our space there happen to be as many pairs as directions, so you can draw a twist as an arrow. In a flat world there's one pair, and with four directions there are six.",
    "A larger table can link two tables. If stress and strain have 6 different numbers each, it takes 6 × 6 = 36 stiffnesses to link them. Energy lets you flip this larger table too, so there are 6 on the diagonal and 15 pairs, 21 in all.",
  ],
  plan: ["Count the letters. Each letter has as many choices as there are directions, and the choices multiply.", "Can you swap two letters without changing anything? Then n directions give n (n + 1) / 2 numbers instead of n × n.", "Does swapping them change the sign? Then only n (n − 1) / 2 are left.", "Build large tables from these counts, and ask again whether you can flip the large table."],
  say: {
    ask: "Why is a twist not really an arrow, even though every book draws it as one?",
    points: ["A twist turns one direction toward another, so it belongs to a pair", "In space there are three pairs and also three directions", "So we can use the direction that's left over as an axis", "A mirror gives the trick away, and so does a world with two or four directions"],
    model: "A twist goes around, from one direction toward another. So it belongs to a pair of directions, not to a single one. In our space there are three pairs, yz, zx and xy, just as many as there are directions, and each pair leaves one direction over. We draw the arrow along that one. It's a good trick, but it's still a trick. In a mirror the arrow points the wrong way, and in a flat world there's no direction left over at all.",
  },
  step: "Count the stiffnesses",
  make: (r, level): Made | null => (r.chance(0.3) ? countCases(r, level) : countNumbers(r, level)),
};

function countNumbers(r: Random, level: Level): Made | null {
  if (level === 1) {
    const n = r.pick([2, 3, 3, 3, 4]), [name, into, out] = r.pick([["turns a field into a current", 1, 1], ["turns a spin into an angular momentum", 1, 1], ["turns a squeeze (a table with two letters) into a polarization (an arrow)", 2, 1], ["turns a field (an arrow) into a change of shape (a table with two letters)", 1, 2], ["turns a stress (two letters) into a strain (two letters)", 2, 2], ["turns two fields at once (two arrows) into one polarization", 2, 1], ["turns the slope of the temperature into a flow of heat", 1, 1], ["turns a change of temperature (a plain number) into a change of shape (two letters)", 0, 2], ["turns a stress (two letters) into a change of the light speeds (two letters)", 2, 2], ["turns three fields at once into one polarization", 3, 1]] as const);
    const rank = into + out, value = n ** rank, world = n === 3 ? "" : n === 2 ? "In a flat world with only two directions, a" : "In a world with four directions, a";
    return {
      question: `${world || "A"} table ${name}. How many entries does it have, before you use any symmetry?`,
      right: { value, why: `It has ${rank} letters, and each can be any of ${n} directions: ${Array(rank).fill(n).join(" × ")} = ${value}.` },
      wrong: [
        { value: n ** into + n ** out, why: "Each entry of what goes in is linked to each entry of what comes out, so you have to multiply the two numbers.", mistake: "added-choices", work: [`${n ** into} + ${n ** out} = ${n ** into + n ** out}`] },
        { value: n * rank, why: `You gave each letter ${n} choices and added them. But every choice for one letter goes with every choice for the others.`, mistake: "added-choices", work: [`${Array(rank).fill(n).join(" + ")} = ${n * rank}`] },
        { value: n ** (rank - 1), why: "You're one letter short. Count the letters of the push and the letters of the answer again.", mistake: "other-question", work: [`${rank - 1} ${rank === 2 ? "letter" : "letters"}: ${n ** (rank - 1)}`] },
        { value: n ** (rank + 1), why: "That's one letter too many. Count the letters of the push and the letters of the answer again.", mistake: "other-question", work: [`${rank + 1} letters: ${n ** (rank + 1)}`] },
      ],
      typed: { unit: "entries", hint: "How many letters does it take for what goes in, and how many for what comes out? Each letter can be any direction." },
      solution: [`What goes in has ${into === 0 ? "no letter" : into === 1 ? "one letter" : `${WORDS10[into]} letters`}, and what comes out has ${out === 1 ? "one" : "two"}. Together that's ${rank}.`, `Each letter can be any of the ${n} directions, and every choice goes with every other: ${Array(rank).fill(n).join(" × ")} = ${value}.`],
      sense: "In real crystals many of them are equal or zero, but until you know which, you need a place for each one.",
      proof: () => { let seen = 0; const walk = (left: number) => { if (left === 0) { seen++; return; } for (let i = 0; i < n; i++) walk(left - 1); }; walk(rank); return seen; },
    };
  }
  if (level === 2) {
    const n = r.pick([2, 3, 4, 5, 6]), even = r.chance(0.55), value = even ? (n * (n + 1)) / 2 : (n * (n - 1)) / 2, dirs = `${WORDS10[n]} directions`;
    if (n === 2 && !even) return null;
    const story = even ? r.pick(["because of the stored energy, the two entries for a pair of directions can't be different", "it stays the same when you flip it over its diagonal", "what x does to y is always the same as what y does to x, and the same goes for every other pair"]) : r.pick(["swapping the two letters of an entry gives the opposite sign", "it describes a twist, so each pair changes its sign when you take it the other way around", "every number below the diagonal is minus the one across from it"]), thing = even ? r.pick(["A crystal", "A solid under stress", "A spinning body"]) : r.pick(["A twist", "A spin", "The sideways part of a current near a magnet"]);
    return {
      question: `${thing} is described by a table with two letters, in a world with ${dirs}. You know this about the table: ${story}. How many different numbers does it hold at most${even ? "" : ", not counting signs and zeros"}?`,
      right: { value, why: even ? `There are ${n} on the diagonal, and the other ${n * n - n} form ${n === 2 ? "one equal pair" : `${(n * n - n) / 2} equal pairs`}: ${n} + ${(n * n - n) / 2} = ${value}.` : `The diagonal must be zero, and the other ${n * n - n} entries are ${value} pairs of opposites.` },
      wrong: [
        { value: n * n, why: "That's the size of the table. But the entries come in pairs that are tied together.", mistake: "anything-goes", work: [`${n} × ${n} = ${n * n}`] },
        { value: even ? (n * (n - 1)) / 2 : (n * (n + 1)) / 2, why: even ? "You counted the pairs off the diagonal and left out the diagonal itself." : "You counted the diagonal too. There each letter is paired with itself, and a number that equals minus itself is zero.", mistake: even ? "other-question" : "lost-sign", work: [even ? `${n * n - n} / 2 = ${(n * (n - 1)) / 2}` : `${(n * (n - 1)) / 2} + ${n} = ${(n * (n + 1)) / 2}`] },
        { value: n, why: even ? "Those are the ones on the diagonal. There are more beside it." : "That's how many parts an arrow would have. A twist has one for each pair of directions.", mistake: even ? "diagonal-only" : "arrow-for-a-pair", work: [`One for each direction: ${n}`] },
      ],
      typed: { unit: "numbers", hint: even ? "Count the diagonal, and then half of what's left." : "What can be on the diagonal, if swapping two equal letters changes the sign? Then take half of the rest." },
      solution: [`The table has ${n} × ${n} = ${n * n} places, and ${n} of them are on the diagonal.`, even ? `The other ${n * n - n} form ${n === 2 ? "one pair" : `${(n * n - n) / 2} pairs`}, and the two in a pair are equal.` : `On the diagonal both letters are the same. Swapping them changes nothing, but it also has to change the sign, so those entries are zero.`, even ? `That leaves ${n} + ${(n * n - n) / 2} = ${value} different numbers.` : `The other ${n * n - n} places form ${value} pairs of opposites, with one number for each pair.`],
      sense: even ? "For our three directions it's 6: three sizes, and three angles that tell you how the axes lie." : "For our three directions it's 3, just as many as an arrow has. That's why we can draw a twist as an arrow.",
      proof: () => { let seen = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (even ? j >= i : j > i) seen++; return seen; },
    };
  }
  if (r.chance(0.45)) {
    const n = r.pick([2, 3, 4]), s = (n * (n + 1)) / 2, kind = r.int(0, 2), value = kind === 0 ? n * s : kind === 1 ? s * s : (s * (s + 1)) / 2, world = n === 3 ? "our space with three directions" : n === 2 ? "a flat world with two directions" : "a world with four directions";
    const [one, other] = r.pick(kind === 0 ? [["each entry of the stress", "each part of the polarization"], ["each part of an electric field", "each entry of the strain"], ["each part of an electric field", "each entry of the table for the speeds of light"]] : kind === 1 ? [["each entry of the stress", "each entry of the strain"], ["each entry of the stress", "each entry of the table for the speeds of light"]] : [["each entry of the stress", "each entry of the strain"]]);
    return {
      question: `In ${world}, a table links ${one} to ${other} in a crystal without any symmetry. ${kind === 0 ? `One of these two is itself a table with two letters, and you can flip it over its diagonal.` : "Both of these are tables with two letters, and you can flip each one over its diagonal."}${kind === 1 ? " Nothing is said about energy." : kind === 2 ? " And because of the stored energy, you can flip the large table too." : ""} How many of the numbers in the large table can be different?`,
      right: { value, why: kind === 0 ? `The one with two letters has ${s} different entries, and the arrow has ${n} parts: ${s} × ${n} = ${value}.` : kind === 1 ? `Each of the two has ${s} different entries: ${s} × ${s} = ${value}.` : `The large table has ${s} rows and ${s} columns. There are ${s} entries on its diagonal and ${(s * s - s) / 2} pairs beside it, which makes ${value}.` },
      wrong: [
        { value: kind === 0 ? n ** 3 : n ** 4, why: "That's the count before any symmetry. A table that you can flip has pairs of equal entries, so many of these are the same.", mistake: "anything-goes", work: [kind === 0 ? `${n} × ${n} × ${n} = ${n ** 3}` : `${n} × ${n} × ${n} × ${n} = ${n ** 4}`] },
        ...(kind === 2 ? [{ value: s * s, why: "You used the fact that each of the two can be flipped. But energy ties the large table together as well.", mistake: "other-question", work: [`${s} × ${s} = ${s * s}`] }, { value: (s * (s - 1)) / 2, why: "Those are the pairs off the diagonal. The diagonal itself is missing.", mistake: "diagonal-only", work: [`${s * s - s} / 2 = ${(s * (s - 1)) / 2}`] }] : [{ value: kind === 0 ? s + n : 2 * s, why: "Each entry of one goes with each entry of the other, so multiply.", mistake: "added-choices", work: [kind === 0 ? `${s} + ${n} = ${s + n}` : `${s} + ${s} = ${2 * s}`] }, ...(kind === 1 ? [{ value: (s * (s + 1)) / 2, why: "That flips the large table as well. You'd need a reason for that, such as stored energy, and none is given.", mistake: "other-question", work: [`${s} + ${(s * s - s) / 2} = ${(s * (s + 1)) / 2}`] }] : [])]),
      ],
      typed: { unit: "numbers", hint: "First count how many different entries a table with two letters has, if you can flip it. Then build the large table from that." },
      solution: [`A table with two letters has ${n} × ${n} = ${n * n} entries. If you can flip it, that leaves ${n} on the diagonal and ${n === 2 ? "one pair" : `${(n * n - n) / 2} pairs`} beside it, so ${s}.`, kind === 0 ? `Each of these ${s} is linked to each of the ${n} parts of the arrow: ${s} × ${n} = ${value}.` : `Each of the ${s} in one is linked to each of the ${s} in the other: ${s} × ${s} = ${s * s}.`, kind === 0 ? "In a crystal with symmetry, more of them would be equal or zero." : kind === 1 ? "We don't know anything else, so all of them can be different." : `You can flip this large table as well. The ${s} on its diagonal and the ${s * s - s} / 2 = ${(s * s - s) / 2} pairs beside it make ${value}.`],
      sense: n === 3 ? (kind === 2 ? "For a cube-shaped crystal 3 of these are left, and for glass 2." : "Every turn that leaves a crystal looking the same makes this number smaller.") : `In our own space it would be ${kind === 0 ? 18 : kind === 1 ? 36 : 21}.`,
      proof: () => { const seen = new Set<string>(); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) for (let l = 0; l < (kind === 0 ? 1 : n); l++) { const one = [i, j].sort().join(""), two = kind === 0 ? `p${k}` : [k, l].sort().join(""); seen.add(kind === 2 ? [one, two].sort().join("|") : `${one}|${two}`); } return seen.size; },
    };
  }
  const flat = r.int(1, 6), swing = r.not(-6, 6, [0]), d1 = r.int(5, 12), d2 = r.int(5, 12), up = flat + swing, low = flat - swing, wantSwing = r.chance(0.6), value = wantSwing ? swing : flat;
  if (up === 0 || low === 0) return null;
  return {
    question: `Near a strong magnet, the table for the current in a thin crystal has the rows ${row(d1, up)} and ${row(low, d2)}. Without the magnet you could flip it over its diagonal. Split it into a part that stays the same when you flip it and a part that changes its sign. For the part that ${wantSwing ? "changes its sign" : "stays the same"}, how large is the entry in the first row, second column?`,
    right: { value, why: `The two crooked entries are ${num(up)} and ${num(low)}. ${wantSwing ? `Half of their difference is (${num(up)} − ${br(low)}) / 2 = ${num(swing)}.` : `Half of their sum is (${num(up)} + ${br(low)}) / 2 = ${num(flat)}.`}` },
    wrong: [
      { value: wantSwing ? flat : swing, why: wantSwing ? "That belongs to the part that stays the same when you flip it. It's half of the sum." : "That belongs to the part that changes its sign. It's half of the difference.", mistake: "other-line", work: [`(${num(up)} ${wantSwing ? "+" : "−"} ${br(low)}) / 2 = ${num(wantSwing ? flat : swing)}`] },
      { value: wantSwing ? up - low : up + low, why: "The half is missing. This part is in both entries, so here you've counted it twice.", mistake: "lost-half", work: [`${num(up)} ${wantSwing ? "−" : "+"} ${br(low)} = ${num(wantSwing ? up - low : up + low)}`] },
      { value: up, why: `${num(up)} is the whole entry, with both parts in it.`, mistake: "other-question", work: [`First row, second column: ${num(up)}`] },
    ],
    typed: { unit: "", hint: "Call the entries of the two parts F and G. Then the crooked entry is F + G in the first row and F − G in the second." },
    solution: [`Let F be the entry of the part that stays the same, and G the entry of the part that changes its sign.`, `Then the first row has F + G = ${num(up)}, and the second has F − G = ${num(low)}.`, `Add them and you get 2 F = ${num(up + low)}, so F = ${num(flat)}. Subtract them and you get 2 G = ${num(up - low)}, so G = ${num(swing)}.`, `The question asks for ${wantSwing ? "G" : "F"}, which is ${num(value)}.`],
    sense: "The part that changes its sign comes from the sideways push of the magnet on the current. That's the Hall effect. Turn the magnet around, and only this part changes its sign.",
    proof: () => { for (let F = -20; F <= 20; F++) for (let G = -20; G <= 20; G++) if (F + G === up && F - G === low) return wantSwing ? G : F; return NaN; },
  };
}

const ideas: Idea[] = [table, turned, symmetry, energy, spin, cuts, field, count];

const questions: LessonCoach["questions"] = {
  // The rows (5, 1) and (1, 2), the field (2, 1): the part of P along x
  "127i4bx": {
    idea: "table", level: 1,
    typed: [
      { value: 10, why: "You left out the second number of the row. The field along y contributes something along x too: 1 × 1 = 1.", mistake: "diagonal-only", work: ["5 × 2 = 10"] },
      { value: 4, why: "That's the part along y, from the second row.", mistake: "mixed-letters", work: ["1 × 2 + 2 × 1 = 4"] },
      { value: 7, why: "The numbers of the row got the wrong parts. The first one goes with the field along x.", mistake: "mixed-letters", work: ["5 × 1 + 1 × 2 = 7"] },
      { value: 15, why: "You added the parts along x and y. But they're parts of one arrow, at a right angle to each other, and the question only asks for the one along x.", mistake: "other-question", work: ["11 + 4 = 15"] },
    ],
    solution: ["The part of the answer along x comes from the first row, (5, 1).", "The 5 tells you how much answer along x you get from a push along x. The field along x is 2, so that gives 5 × 2 = 10.", "The 1 tells you how much answer along x you get from a push along y. The field along y is 1, so that gives 1 × 1 = 1.", "The answers add up: 10 + 1 = 11."],
    sense: "The second row gives 4 along y. So the answer goes 4 up for 11 across, which is flatter than the field, with 1 up for 2 across.",
  },
  // What does a tensor do?
  c4x68w: {
    idea: "table", level: 1,
    options: [{ mistake: "one-number" }, { mistake: "arrow-for-a-pair" }, null],
    solution: ["Put an arrow in: a field, a spin, or the way a cut faces.", "Go along each row of the table, multiply and add. Out come the parts of another arrow.", "The rows have different numbers, so the parts grow by different amounts, and the new arrow can point another way."],
    sense: "Think of a shopping cart with a bad wheel. One number could tell you how easily it rolls, but not that it drifts to the side.",
  },
  // The first entry after a turn by 45 degrees
  sx35ku: {
    idea: "turned", level: 1,
    typed: [
      { value: 4.24, why: "You used the cosine and the sine only once. First you split the push, and then you take a part of the answer, so both get squared.", mistake: "only-once", work: ["5 × 0.707 + 1 × 0.707 = 4.24"] },
      { value: 6, why: "The two halves are missing. At 45° both cos² θ and sin² θ are ½.", mistake: "lost-half", work: ["5 + 1 = 6"] },
      { value: 2, why: "That's the size of the crooked entry, (1 − 5) × ½ = −2. The question asks for the first one.", mistake: "mixed-letters", work: ["(5 − 1) × ½ = 2"] },
      { value: 5, why: "That's the entry before the turn. The crystal is the same, but the new axes are at a slant to it.", mistake: "table-is-thing", work: ["Unchanged: 5"] },
    ],
    solution: ["Send in a field of size 1 along the new x. It has cos θ along the easy line and sin θ across.", "The answer is 5 cos θ along the easy line and 1 sin θ across.", "Along the new x you get cos θ of the first piece and sin θ of the second: 5 cos² θ + 1 sin² θ.", "At 45° both squares are ½, so it's 2.5 + 0.5 = 3."],
    sense: "It's halfway between 5 and 1, as it should be at 45°. The last entry is 3 too, and 3 + 3 is again 5 + 1.",
  },
  // A crystal that answers twice as well one way as the other
  "2rtm1w": {
    idea: "energy", level: 2,
    options: [null, { mistake: "anything-goes" }, { mistake: "anything-goes" }],
    solution: ["The two answers belong to the same pair of directions: α_yx and α_xy.", "Switch on a field along x, add one along y, switch off the first, and switch off the second. Now everything is as it was.", "What each field costs by itself cancels. What's left is (α_xy − α_yx) times both fields.", "If that weren't zero, one way around the loop would give you energy every time, without end.", "Nobody has ever found anything like that, so there must be a mistake in the measurement."],
    sense: "It has nothing to do with the shape of the crystal. The rule holds for the least regular crystal too.",
  },
  // How does the answer of a cubic crystal depend on direction?
  "135qp6d": {
    idea: "symmetry", level: 2,
    options: [null, { mistake: "looks-decide" }, { mistake: "looks-decide" }],
    solution: ["Turn the cube by 90°. It looks the same, but one edge has taken the place of another. So all three edges respond equally, with the same number a.", "Split any field into its parts along the three edges.", "Each part is multiplied by a, so the whole answer is a times the field.", "It points along the field and is equally strong in every direction."],
    sense: "The only ellipsoid that looks the same after quarter turns about three lines is a ball.",
  },
  // The sideways part of L for the slanted rod
  y3qlfr: {
    idea: "spin", level: 2,
    typed: [
      { value: 0, why: "You let the two balls cancel. But for the second one x and y are both negative, and minus times minus is plus.", mistake: "lost-sign", work: ["2 × 1 × 1 × 3 = 6", "6 − 6 = 0"] },
      { value: 6, why: "That's just one ball. The other one gives the same.", mistake: "other-question", work: ["2 × 1 × 1 × 3 = 6"] },
      { value: 4, why: "The spin is missing. That's the entry of the table, and L is this times 3.", mistake: "other-question", work: ["2 × 1 × 1 + 2 × 1 × 1 = 4"] },
    ],
    solution: ["The ball at (1, 1) is 1 m from the axis, so it moves at 1 × 3 = 3 m/s. Its momentum is 2 × 3 = 6, straight out of the sheet.", "Its sideways share of L is x times that, 1 × 6 = 6, along minus y.", "The ball at (−1, −1) moves into the sheet, and its x is −1. The two minus signs make a plus, so it gives 6 along minus y as well.", "Together that's 12 kg·m²/s."],
    sense: "Along the axis it's also 12. So L leans 45° away from the axis and is at right angles to the rod.",
  },
  // The balanced wheel that shakes at speed
  hu7f55: {
    idea: "spin", level: 2,
    options: [{ mistake: "center-is-enough" }, null, { mistake: "center-is-enough" }],
    solution: ["It stays at rest in any position, so the center of mass is on the axle. That part is right.", "But a heavy spot at the inner rim can be balanced by another one at the outer rim, on the opposite side.", "Then the products x times y don't add up to zero. The axle isn't a principal axis, and L leans away from it.", "The leaning L is carried around with the wheel. It takes a twist to keep changing it, and that twist comes from the bearings and shakes the car."],
    sense: "The twist grows with the square of the speed. In town you don't notice anything, but on the highway the steering wheel trembles.",
  },
  // Graphite with its sheets at 45 degrees
  "1bhncez": {
    idea: "table", level: 2,
    options: [{ mistake: "one-number" }, null, { mistake: "looks-decide" }],
    solution: ["Split the field into a part along the sheets and a part across them. At 45° the two are equally large.", "The part along the sheets drives a current hundreds of times as large as the part across them.", "Put the two currents together, and you have a very long arrow along the sheets and a tiny one across.", "The sum points almost exactly along the sheets."],
    sense: "With a ratio of 300, the current is only 0.2 degrees away from the sheets.",
  },
  // How many numbers for a twist in a flat world?
  "13xiu9r": {
    idea: "count", level: 2,
    options: [null, { mistake: "arrow-for-a-pair" }, { mistake: "arrow-for-a-pair" }],
    solution: ["A twist turns one direction toward another, so it belongs to a pair of different directions.", "In a flat world there are only x and y, and they make one pair.", "One number says how strong the twist is, and its sign says whether it goes to the left or to the right."],
    sense: "We have three directions and also three pairs, yz, zx and xy. Because those two counts agree, we can draw a twist as an arrow.",
  },
  // The force in the layer of glue
  "12tmbxe": {
    idea: "cuts", level: 1,
    options: [{ mistake: "mixed-letters" }, null, { mistake: "mixed-letters" }],
    solution: ["The first letter says which way the force points. You push the plate along x, so it's x.", "The second letter says which way the cut faces. The glue lies flat, so the arrow straight out of it points up, along z.", "Together that's S_xz."],
    sense: "Two different letters mean that one face slides along the other. That's exactly what the glue has to stand up to.",
  },
  // How hard can you pull the soft metal?
  lxi4nu: {
    idea: "cuts", level: 2,
    typed: [
      { value: 35, why: "You took the sliding for the pull. Even on the worst cut only half of the pull goes into sliding.", mistake: "lost-half", work: ["Pull = sliding = 35"] },
      { value: 17.5, why: "You took half where you should double. The sliding is half of the pull, so the pull is twice the sliding.", mistake: "lost-half", work: ["35 / 2 = 17.5"] },
      { value: 49.5, why: "At 45° the cut is larger, and only part of the force lies along it. Each of those brings in 0.707, and together they make one half.", mistake: "only-once", work: ["35 / 0.707 = 49.5"] },
    ],
    solution: ["On a cut that faces θ away from the length, the sliding is S sin θ cos θ.", "It's zero for a straight cut and greatest at 45°, where sine and cosine are both 0.707. There it's S / 2.", "The metal slips when S / 2 reaches 35.", "So you can pull with S = 70 N on each square mm."],
    sense: "That's why the fine lines on a pulled strip run at about 45°, even though nobody pulled at a slant.",
  },
  // The twisted chalk
  yyha1b: {
    idea: "cuts", level: 3,
    options: [{ mistake: "straight-cut-only" }, { mistake: "straight-cut-only" }, null],
    solution: ["The twist gives only sliding on cuts straight across, so the only entry in the table is the one off the diagonal, T.", "Turn the axes by 45°. The same stress now has T along one slant, −T along the other, and no sliding.", "So along one slanted line the chalk is pulled apart with T, and along the other it's pressed together.", "Chalk breaks where it's pulled apart most. That's the cut at 45°, and a slanted line that keeps going around a stick is a spiral."],
    sense: "Try it with a new stick, holding one end in each hand. The broken end looks like a tiny spiral staircase.",
  },
  // How many entries for piezoelectricity?
  w4iask: {
    idea: "count", level: 1,
    typed: [
      { value: 12, why: "You added. But each of the 9 stresses can give something along each of the 3 directions, so multiply.", mistake: "added-choices", work: ["9 + 3 = 12"] },
      { value: 18, why: "That already uses the symmetry of the stress table. The question asks for the number before any symmetry.", mistake: "other-question", work: ["6 × 3 = 18"] },
      { value: 9, why: "That's just the stress table. The answer P has three directions as well.", mistake: "other-question", work: ["3 × 3 = 9"] },
      { value: 81, why: "That's one letter too many. Stress has two and P has one, which makes three.", mistake: "other-question", work: ["3 × 3 × 3 × 3 = 81"] },
    ],
    solution: ["The stress has two letters, so it has 3 × 3 = 9 entries.", "The answer P is an arrow with 3 parts.", "Each entry of the stress can give something along each of the 3 directions: 9 × 3 = 27."],
    sense: "You can also count the letters. There are three, each with three choices, and 3 × 3 × 3 = 27 as well.",
  },
  // The sheet at 45 degrees in an electric field
  "1ysqvjt": {
    idea: "field", level: 3,
    options: [{ mistake: "straight-cut-only" }, null, { mistake: "straight-cut-only" }],
    solution: ["Let x point straight out of the sheet. At 45° the field has the parts E_x = E_y = 0.707 E, so E_x E_x and E_y E_x are both ½ E².", "Straight out you get S_xx = ε₀ (½ E² − ½ E²) = 0. The pull along the lines and the push across them cancel.", "Along the sheet you get S_yx = ε₀ × ½ E², because here there's nothing to subtract.", "So the whole force lies along the sheet, ½ ε₀ E² on each square meter."],
    sense: "If the lines go straight through, it's a pull straight out, and if they run along the sheet, it's a push straight in. Halfway between, the force lies in the sheet.",
  },
  // Two magnets that hold together
  "137psqe": {
    idea: "field", level: 1,
    options: [null, { mistake: "other-line" }, { mistake: "space-is-nothing" }],
    solution: ["The poles are opposite, so the lines run straight from one magnet to the other.", "Put a flat sheet halfway between them. The lines go straight through it.", "Along the lines there's a pull of B²/(2 μ₀) on each square meter.", "Add it up over the sheet, and you have the whole force that pulls the magnets together."],
    sense: "Between equal poles the lines get bent aside and run along the sheet. There they push, and the magnets are driven apart.",
  },
};

export const coach: LessonCoach = { lesson: "tensors", mistakes, ideas, questions };
