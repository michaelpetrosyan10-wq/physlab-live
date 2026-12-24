/** Tensors: tables that turn one arrow into another, in crystals, spinning bodies, cut steel and empty space. */
import type { Random } from "../random";
import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Level, Made, Mistake } from "../types";
import { capital, EPSILON, num, PEOPLE, plus, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "one-number", habit: "limits", name: "Trusted one number for all directions",
    thinking: "So far one number was always enough: the stiffness of a spring, the resistance of a wire, the χ of glass. With one number the answer lies along the push, and nearly everything in daily life seems to behave like that.",
    why: [
      "Put a toy car on the table and push its middle with a fingertip at a slant, half along it and half across. It does not go your way. It rolls off along its wheels, because that is easy, and hardly moves across. You can feel the same with a ski on snow or a skate on ice.",
      "One number multiplies every part of the push alike, so it can never turn an arrow. As soon as one direction answers more easily than another, the parts are multiplied by different numbers, and the arrow turns.",
    ],
    fix: "Split the push into parts along the easy line and across it. Give each part its own answer, and then put them together.",
    always: "Split, multiply each part by its own number, put together.",
  },
  {
    id: "mixed-letters", habit: "names", name: "Mixed up the two letters",
    thinking: "Every entry has two small letters, and nothing in the look of them says which is which. You used one letter for the job of the other, or you went down a column in place of along a row.",
    why: [
      "Think of a table of flights. The row says where you land, the column where you start. London to Tokyo and Tokyo to London stand in two different places, though the same two cities are in both.",
      "Here the first letter says which way the answer points, and the second which way the push points, or the cut faces. So for the part of the answer along x every number you need begins with x: they stand in the first row.",
    ],
    fix: "Say it in words before you pick a number: answer along this, from a push along that.",
    always: "First letter the answer, second letter the push or the cut.",
  },
  {
    id: "diagonal-only", habit: "part", name: "Left out the crooked entries",
    thinking: "For the answer along x you took the number that joins x with x, and that is the largest one. The others look small, or as if they belonged to another direction, so they are easy to pass by.",
    why: [
      "Push only along y. If the entries beside the diagonal did not matter, nothing at all would happen along x. But in the example with the rows (4, 1) and (1, 3) you get 1 along x for every unit of push along y.",
      "Leave them out, and a slanted crystal would behave like one that lies straight. Those entries are just what tells you that it lies at a slant.",
    ],
    fix: "Go along the whole row. Each entry takes the part of the push that belongs to its column, and all of them are added.",
    always: "Use the whole row, not only the number on the diagonal.",
  },
  {
    id: "only-once", habit: "scaling", name: "Took it once where it counts twice",
    thinking: "You knew what counts here: the slant, the strength of the field, or a crooked entry. That is right. But you let it in only once. It is hard to notice that it has two jobs to do.",
    why: [
      "Try a cut through a pulled bar. Turn the cut, and two things happen. The same force is spread over a larger cut, which brings in one cosine. And only a share of that force points straight out of the cut, which brings in another. So it is cos² θ.",
      "With fields it is the same. Double the field between two plates. There is twice the charge on them, and each charge is pulled twice as hard. Together that is four times the force, not two.",
    ],
    fix: "Count the jobs: once for the push or the area, and once for the answer or the share you want. Write one factor for each.",
    always: "Two letters, two shares. A field that makes and pulls counts squared.",
  },
  {
    id: "other-line", habit: "direction", name: "Took along for across",
    thinking: "Two things here always come as a pair: along and across, cosine and sine, pull and push. You knew that the two are different and picked the partner.",
    why: [
      "An extreme case shows which is which. At the angle 0 the arrow lies fully along the line, and cos 0 is 1. So the share along the line, from which the angle is measured, is the cosine. At 90° nothing is left along it, and cos 90° is 0.",
      "For field lines think of two magnets that hold together. The lines run from one to the other, and the magnets are drawn along them. Two equal poles bend the lines aside, and there they shove each other across.",
    ],
    fix: "Before you calculate, put in 0° and see what must come out. Only one of the two formulas does it.",
    always: "Test with 0 degrees: along the line all of it, across nothing.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost a minus sign",
    thinking: "Your sizes are right. A sign got lost on the way, perhaps because two minus signs met, or because the text asks for a size and the sign seemed to be only decoration.",
    why: [
      "A ball at (−1, −1) is on the other side of both axes. So x times y is +1, just as for its partner at (1, 1). The two do not cancel, they help each other. If they canceled, a slanted stick would spin without any wobble, and it does not.",
      "The other way around, a crooked entry below zero says that the answer leans to the other side. Lose the sign, and the crystal lies at the mirrored slant.",
    ],
    fix: "Write the sign in front of every part before you multiply, and count the minus signs: two of them make plus.",
    always: "Give every part its sign first, and only then multiply.",
  },
  {
    id: "lost-half", habit: "part", name: "Put the half in the wrong place",
    thinking: "You used the right things. Only the ½ went wrong: it is missing, or it stands where none belongs. That happens easily, because it does not come from a number in the text. It comes from the way things grow or lean.",
    why: [
      "Stretch a spring until it pulls with 10 newtons. At the beginning it hardly pulled at all. On the way it pulled with 5 on average, so the energy is half of 10 times the distance.",
      "The same with two charged plates. In front of the charge is the full field, behind it is none, so on average it feels half. And at 45° both sine and cosine are 0.707, and 0.707 × 0.707 is one half. Each half has a reason that you can find again.",
      "Without such a reason there is no half. A bag that you lift weighs 10 newtons from the first moment to the last, so the work is the whole 10 times the height.",
    ],
    fix: "Ask whether the thing was there in full from the start, on both sides, and in the right direction. If it was, there is no half. If not, look for one.",
    always: "Grown from nothing, or at 45 degrees? Then a half. There in full from the start? No half.",
  },
  {
    id: "table-is-thing", habit: "viewpoint", name: "Took the table for the thing itself",
    thinking: "The numbers in the table are all you have in hand, so they seem to be the crystal. If they change, it seems to have changed, and its x and y seem to be real lines in it.",
    why: [
      "Two people describe the same house. One says that the door is on the left, the other says that it is in the back. They stand in different places. The house has not moved.",
      "x and y are only lines that somebody chose. Turn them, and all entries change, as the parts of an arrow do. What does not change belongs to the crystal: the strongest and the weakest answer, the line where they lie, and the sum along the diagonal.",
    ],
    fix: "Ask which statement would still be true if someone had laid the axes differently.",
    always: "Axes are chosen by people. Ask what stays when you turn them.",
  },
  {
    id: "looks-decide", habit: "picture", name: "Let the shape decide",
    thinking: "You looked at the shape. A cube has edges and corners, a block has a near side and a far side, and what you can see seems to be what counts.",
    why: [
      "The electrons inside do not know where the block ends. They feel the field at their own place, and give way where it is easy. A block sawn from the same crystal at another slant has the same table inside.",
      "And a cube is less special than it looks. Push along two of its edges at once. Both parts are answered equally well, so the answer points along the push, just as on an edge or from corner to corner.",
    ],
    fix: "Forget the outline. Split the push along the lines of the crystal and ask how well each part is answered.",
    always: "Ask how each part of the push is answered, not how the block looks.",
  },
  {
    id: "center-is-enough", habit: "limits", name: "Balanced at rest seems balanced for good",
    thinking: "The wheel stays put in any position, so everything about it seems to be in balance. If it still shakes, then the balancing must have been wrong, or speed must have changed something in the wheel.",
    why: [
      "Hold a stick by its middle at a slant and twirl it between your palms about an upright line. Its center of mass is on the axis all the time, and yet you feel it tug at your hands, first to one side and then to the other.",
      "At rest only weights count, and these can cancel though one sits at the inner rim and the other at the outer rim. In motion each one pulls outward at its own place along the axle. Two equal pulls in opposite directions, but not opposite each other, make a twist.",
    ],
    fix: "Check two things: is the center of mass on the axis, and is the axis a principal axis? The second needs the products x times y.",
    always: "Center on the axis is one test. A principal axis is the second.",
  },
  {
    id: "straight-cut-only", habit: "limits", name: "Looked only at the straight case",
    thinking: "You took the case that is easiest to picture, straight across, straight along or straight down. There you know the answer, and it seems that a slanted cut should do about the same.",
    why: [
      "Glue a paper strip together along a slanted cut and pull its ends. The two halves do not only want to part. They also want to slide past each other. With a straight cut nothing would slide. The pull is the same, only the cut is another one.",
      "So a straight pull has sliding hidden in it, and a twist has a pull hidden in it. They come out on slanted cuts, and that is often where things break.",
    ],
    fix: "Turn the cut in your mind from 0° to 90°, and ask at each slant: how much pulls apart, how much slides?",
    always: "Look at the slanted cuts too. Things break where it is worst.",
  },
  {
    id: "arrow-for-a-pair", habit: "names", name: "Thought that direction means arrow",
    thinking: "An arrow is the first thing with a direction that everyone learns, and for a long time the only one. So whatever has to do with direction seems to be an arrow, and to need as many numbers as an arrow has.",
    why: [
      "Turn a steering wheel. Which way does the turn point? Not to the left, not up. It goes around, in the flat sheet of the wheel. To describe a turn you need a pair of directions, the one you turn from and the one you turn to.",
      "In space there happen to be three pairs, yz, zx and xy, just as many as there are directions. So we may draw a turn as an arrow. On a flat sheet there is only one pair, and in four directions there would be six.",
    ],
    fix: "Ask how many directions it takes to say it: none for a number, one for an arrow, two for a twist or a table.",
    always: "Count the letters: none, one or two. A twist needs a pair.",
  },
  {
    id: "added-choices", habit: "adding", name: "Added choices instead of multiplying",
    thinking: "You counted the choices for each letter and put them together with a plus. Together does sound like adding.",
    why: [
      "You have 3 shirts and 4 pairs of pants. How many outfits is that? Not 7. Each shirt goes with each of the pants, so it is 3 × 4 = 12. Lay them on the bed and count.",
      "An entry of a table is such an outfit. Every direction of the answer goes with every direction of the push. So 3 and 3 make 9 entries. And if the push is itself a table with 9 entries, then 3 answers and 9 pushes make 27.",
    ],
    fix: "Ask whether each one goes with each other one. Then multiply.",
    always: "Each with each means times, never plus.",
  },
  {
    id: "space-is-nothing", habit: "everyday", name: "Only stuff can push",
    thinking: "Whatever pushes or pulls in daily life is made of something: a hand, a rope, the air. So where there is a force there should be some stuff that passes it on, and empty space should not be able to.",
    why: [
      "Magnets attract each other inside a jar from which all air has been pumped, just as strongly. Many satellites turn themselves with electric coils that push against the magnetism of the Earth, hundreds of kilometers up, where there is hardly any air. So no stuff is needed in between.",
      "What is in between is the field. It holds energy, and light carries that energy and also momentum through empty space. Momentum handed over through a surface in each second is just what we call a force.",
    ],
    fix: "Ask where the field lines run: a pull along them, a push across them. That is the whole force.",
    always: "Follow the field lines. They pull along and push across.",
  },
  {
    id: "anything-goes", habit: "limits", name: "In a crystal everything may differ",
    thinking: "You have just learned that a crystal answers differently in different directions. So it seems that nothing about its nine numbers is tied together, least of all when it has no symmetry.",
    why: [
      "Try numbers. Let a push along x move charge along y twice as well as the other way around. Now switch on x, switch on y, switch off x, switch off y. More comes back than you paid in. Do it a million times a second, and a small stone would light your house forever.",
      "Nobody has a stone like that. So the two entries that join the same pair of directions must be equal, in every crystal, however crooked it is. Energy makes this rule, and symmetry has nothing to do with it.",
    ],
    fix: "Keep two questions apart. What does the shape of the crystal demand? And what does energy demand of every crystal?",
    always: "Flip the table over its diagonal. Stored energy keeps it the same.",
  },
  {
    id: "other-question", habit: "reading", name: "Answered the question next door",
    thinking: "What you used is true, and it lies close to what was asked. It is a step on the way there, or one step beyond, or the same thing for a neighbor or for another size.",
    why: [
      "It happens easily with tables, because one calculation gives several true numbers: the part along x, the part along y, the size and the angle. Each of them answers a different question.",
      "A quick test is to put your number back into the last sentence. “The part along y is 7.” Is that what was asked, with these letters and in this unit?",
    ],
    fix: "Read the last sentence again and underline what it wants: which letter, which size, before or after.",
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
  { set: (rows, X, Y) => `A small ball is held by springs that lie at a slant. Its table tells how many millimeters it moves for each newton, and has the rows ${rows}. You push with ${X} N along x and ${Y} N along y.`, part: (k) => `How many millimeters does it move along ${k}?`, unit: "mm", push: "push", answer: "motion" },
  { set: (rows, X, Y) => `A plate of carbon fiber is cut at a slant. Its table for heat has the rows ${rows}, in watts per square meter for each degree per meter. In each meter the temperature falls by ${X} °C along x and by ${Y} °C along y.`, part: (k) => `How much heat flows along ${k}, in watts per square meter?`, unit: "W/m²", push: "fall of the temperature", answer: "flow" },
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
  id: "table", name: "Row times push", spot: "A table with rows is given, or a material that answers more easily along one line. You are asked for a part of the answer or for its direction.",
  teach: [
    "Think of a kitchen. A batch of waffles takes 4 eggs and 1 cup of sugar, a batch of cookies 1 egg and 3 cups of sugar. How many eggs do you need for 1 batch of waffles and 2 of cookies? Go along the row of the eggs: 4 × 1 + 1 × 2 = 6. For the sugar take the row of the sugar: 1 × 1 + 3 × 2 = 7.",
    "A tensor is such a table, with the rows (4, 1) and (1, 3). What you want to bake is the push, with its two parts. What you have to buy is the answer, with its two parts. Each row collects everything that goes into one part of the answer.",
    "Why does the answer point another way than the push? Lay the axes along the easy line and across it, and you see it at once. A push with equal parts, 1 and 1, meets a response of 5 along the line and 1 across. Out come 5 and 1. The arrow has been stretched one way more than the other, so it swings toward the easy line.",
    "One plain number stretches both parts alike and can never do that. That is the whole reason why we need a table.",
  ],
  see: {
    demo: { plot: "crystallean" },
    guess: "Set the ratio to 6 and the field to 60°, which is closer to the hard line than to the easy one. Where will the answer point: still beyond 45°, or closer to the easy line?",
    saw: "It points at only 16.1°, so it has leaned away by almost 44°. The part of the field along the easy line is the smaller one, but it is answered six times as well. At 0° and at 90° there is no lean at all, however large the ratio is.",
  },
  plan: ["Write the push as its parts, each with its sign.", "For the part of the answer along x take the first row, for y the second. Multiply each entry by the part of the push that belongs to its column.", "Add up the whole row.", "For the direction divide the part up by the part across. That is the tangent of the angle.", "Check that the answer lies between the push and the easy line."],
  say: {
    ask: "How can a push to the northeast make something move almost due east?",
    points: ["Split the push into an eastward and a northward part", "Each part is answered with its own strength", "If east is easy and north is hard, the eastward part of the answer is much larger", "Put together, the arrow points nearly east"],
    model: "Split the push into two parts, one to the east and one to the north, equally large. Now say the thing gives way ten times as easily to the east, like a drawer in its rails. Then the eastward part of the answer is ten times the northward part. Put the two together, and the arrow points nearly east. Nothing pulled it off course. The two parts were only answered differently.",
  },
  step: "Work one through",
  before: { lesson: "vectors", what: "how an arrow is split into parts along x and y and put together again" },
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
          { value: own, why: `You used only the entry on the diagonal. The ${rig.push} along ${first ? "y" : "x"} also gives something along ${k}: ${br(q)} × ${br(first ? Y : X)} = ${num(first ? q * Y : q * X)}.`, mistake: "diagonal-only", work: [`${br(first ? p : s)} × ${br(first ? X : Y)} = ${num(own)}`] },
          { value: other, why: `That is the part along ${first ? "y" : "x"}. For the answer along ${k} the ${first ? "first" : "second"} row is needed.`, mistake: "mixed-letters", work: [`${br(first ? q : p)} × ${br(X)} + ${br(first ? s : q)} × ${br(Y)} = ${num(other)}`] },
          { value: crossed, why: `The row is right, but its numbers met the wrong parts. The first number belongs to the ${rig.push} along x, the second to the one along y.`, mistake: "mixed-letters", work: [`${br(m)} × ${br(Y)} + ${br(n)} × ${br(X)} = ${num(crossed)}`] },
          ...(m * X < 0 || n * Y < 0 ? [{ value: flipped, why: "A minus sign got lost on the way. Give each piece its sign before you add.", mistake: "lost-sign", work: [`${num(Math.abs(m * X))} + ${num(Math.abs(n * Y))} = ${num(flipped)}`] }] : []),
        ],
        typed: { unit: rig.unit, hint: `For the part along ${k} go along the ${first ? "first" : "second"} row. Each number takes the part of the ${rig.push} that belongs to its column.` },
        solution: [`The answer along ${k} stands in the ${first ? "first" : "second"} row: ${row(m, n)}.`, `The ${rig.push} along x gives ${br(m)} × ${br(X)} = ${num(m * X)}, and the one along y gives ${br(n)} × ${br(Y)} = ${num(n * Y)}.`, `Answers add up: ${num(m * X)} ${plus(n * Y)} = ${num(value)}.`],
        sense: `The other row gives ${num(other)} along ${first ? "y" : "x"}. The push has the parts ${num(X)} and ${num(Y)}, so the two arrows do not point the same way.`,
        proof: () => bySplitting(p, q, s, X, Y)[first ? 0 : 1],
      };
    }
    if (level === 2) {
      if (r.chance(0.5)) {
        const { thing, ratios, line, push, answer } = r.pick(EASY), k = r.pick(ratios), at = r.pick([20, 30, 40, 45, 50, 60, 70, 75, 80]), value = Math.atan(Math.tan(at * rad) / k) / rad;
        return {
          question: `${thing} ${num(k)} times as easily along ${line} as across. ${push} in a direction ${at}° away from ${line}. At which angle to ${line} ${answer}?`,
          right: { value, why: `Along ${line} the answer has the part ${num(k)} × cos ${at}° = ${num(k * cos(at))}, across it sin ${at}° = ${num(sin(at))}. ${num(sin(at))} / ${num(k * cos(at))} is the tangent of ${num(value)}°.` },
          wrong: [
            { value: at, why: `That would be so if every direction were answered equally well. Here the part along ${line} is answered ${num(k)} times as well.`, mistake: "one-number", work: [`The answer points along the push: ${at}°`] },
            { value: Math.atan(Math.tan(at * rad) * k) / rad, why: `It leans the wrong way. The part along ${line} has to grow, and you let the part across grow.`, mistake: "other-line", work: [`tangent = ${num(k)} × ${num(Math.tan(at * rad))} = ${num(k * Math.tan(at * rad))}`, `The angle is ${num(Math.atan(Math.tan(at * rad) * k) / rad)}°`] },
            { value: 90 - value, why: `That is the angle to the line straight across. The question asks for the angle to ${line}.`, mistake: "other-line", work: [`90 − ${num(value)} = ${num(90 - value)}°`] },
          ],
          typed: { unit: "°", hint: `Split the push: cos ${at}° along ${line}, sin ${at}° across. Multiply only the first part by ${num(k)}.` },
          solution: [`Take a push of size 1 and split it: cos ${at}° = ${num(cos(at))} along ${line}, sin ${at}° = ${num(sin(at))} across.`, `Say that across each unit of push gives 1 unit of answer. Then along ${line} it gives ${num(k)}: the answer has the parts ${num(k)} × ${num(cos(at))} = ${num(k * cos(at))} and ${num(sin(at))}.`, `The tangent of its angle is ${num(sin(at))} / ${num(k * cos(at))} = ${num(sin(at) / (k * cos(at)))}, so the angle is ${num(value)}°.`],
          sense: `It lies between ${line} at 0° and the push at ${at}°, and it must. The answer always swings toward the easy line.`,
          proof: () => solve((v) => Math.sin(v * rad) * k * cos(at) - Math.cos(v * rad) * sin(at), 0, 90),
        };
      }
      const t = someTable(r), X = r.int(1, 5), Y = r.int(0, 5);
      if (!t) return null;
      const [p, q, s] = t, Px = p * X + q * Y, Py = q * X + s * Y, value = angleOf(Py, Px), push = angleOf(Y, X);
      if (Px < 1 || Py < 1 || Math.abs(value - push) < 4) return null;
      const lean = r.chance(0.4), answer = lean ? Math.abs(value - push) : value;
      return {
        question: `The table of a flat crystal has the rows ${row(p, q)} and ${row(q, s)}. The field has the part ${X} along x and ${Y} along y. ${lean ? "How many degrees lie between the field and the answer P?" : "At which angle to the x axis does the answer P point?"}`,
        right: { value: answer, why: `P has the parts ${Px} and ${Py}, so it points at ${num(value)}°.${lean ? ` The field points at ${num(push)}°.` : ""}` },
        wrong: [
          { value: lean ? value : push, why: lean ? `That is where P points, counted from the x axis. The question asks how far that is from the field.` : `That is where the field points. The answer of a crystal has a direction of its own.`, mistake: lean ? "other-question" : "one-number", work: [lean ? `tangent ${Py} / ${Px}, angle ${num(value)}°` : `tangent ${Y} / ${X}, angle ${num(push)}°`] },
          { value: lean ? Math.abs(angleOf(s * Y, p * X) - push) : angleOf(s * Y, p * X), why: "You left out the entries beside the diagonal.", mistake: "diagonal-only", work: [`Parts ${p} × ${X} = ${p * X} and ${s} × ${Y} = ${s * Y}`, `They point at ${num(angleOf(s * Y, p * X))}°`] },
          { value: lean ? value + push : 90 - value, why: lean ? "You added the two angles. Both are counted from the x axis on the same side, so take the difference." : "That is the angle to the y axis. The tangent of the angle to the x axis is the part along y divided by the part along x.", mistake: lean ? "lost-sign" : "other-line", work: [lean ? `${num(value)} + ${num(push)} = ${num(value + push)}°` : `tangent ${Px} / ${Py}, angle ${num(90 - value)}°`] },
        ],
        typed: { unit: "°", hint: "Find both parts of P first. The tangent of the angle is the part along y divided by the part along x." },
        solution: [`First row: ${p} × ${X} + ${br(q)} × ${Y} = ${Px}. Second row: ${br(q)} × ${X} + ${s} × ${Y} = ${Py}.`, `So P goes ${Py} up for ${Px} across. The tangent is ${num(Py / Px)}, and the angle ${num(value)}°.`, `The field goes ${Y} up for ${X} across, at ${num(push)}°.`, ...(lean ? [`Between them lie ${num(answer)}°.`] : [])],
        sense: "A single number in place of the table would give no lean at all.",
        proof: () => { const [x, y] = bySplitting(p, q, s, X, Y); return lean ? Math.acos((x * X + y * Y) / Math.hypot(x, y) / Math.hypot(X, Y)) / rad : Math.acos(x / Math.hypot(x, y)) / rad; },
      };
    }
    if (r.chance(0.5)) {
      const { thing, ratios, line, wish, aim } = r.pick(EASY), k = r.pick(ratios), want = r.pick([15, 20, 25, 30, 35, 40, 45, 50, 60]), value = Math.atan(k * Math.tan(want * rad)) / rad;
      return {
        question: `${thing} ${num(k)} times as easily along ${line} as across. You want ${wish} exactly ${want}° away from ${line}. How many degrees away from ${line} ${aim}?`,
        right: { value, why: `The push needs ${num(k)} times as much across, compared with along, as the answer has. Its tangent is ${num(k)} × ${num(Math.tan(want * rad))} = ${num(k * Math.tan(want * rad))}, so ${num(value)}°.` },
        wrong: [
          { value: want, why: "The answer swings toward the easy line. So the push has to point farther away from it.", mistake: "one-number", work: [`Push along the wanted line: ${want}°`] },
          { value: Math.atan(Math.tan(want * rad) / k) / rad, why: `That is where the answer goes if you push at ${want}°. Here it is the other way around: the answer is given and the push is asked for.`, mistake: "other-question", work: [`tangent ${num(Math.tan(want * rad))} / ${num(k)} = ${num(Math.tan(want * rad) / k)}`, `${num(Math.atan(Math.tan(want * rad) / k) / rad)}°`] },
          { value: 90 - value, why: `That is counted from the line straight across. The question counts from ${line}.`, mistake: "other-line", work: [`90 − ${num(value, 4)} = ${num(90 - value)}°`] },
        ],
        typed: { unit: "°", hint: "Start from the answer. Which push along and which push across would give its two parts?" },
        solution: [`Take an answer of size 1. It has the part cos ${want}° = ${num(cos(want))} along ${line} and sin ${want}° = ${num(sin(want))} across.`, `Go backward. Along ${line} a push is answered ${num(k)} times as well, so only ${num(cos(want))} / ${num(k)} = ${num(cos(want) / k)} is needed there. Across it takes ${num(sin(want))}.`, `The tangent of the push is ${num(sin(want))} / ${num(cos(want) / k)} = ${num(k * Math.tan(want * rad))}, so it points ${num(value)}° away from ${line}.`],
        sense: `More than ${want}°, as it must be: you aim farther out, and the material pulls the answer back.`,
        proof: () => solve((v) => Math.atan(Math.tan(v * rad) / k) / rad - want, 0, 89.99),
      };
    }
    const sizes = [r.pick([2, 3, 4, 5]), r.pick([2, 3, 5]), r.pick([2, 4])], d = [r.int(3, 8), r.int(3, 8), r.int(3, 8)], [u, v, w] = [r.not(-2, 3, [0]), r.int(-2, 2), r.not(-2, 2, [0])], T = [[d[0], u, v], [u, d[1], w], [v, w, d[2]]], E = [r.int(1, 4), r.int(1, 4), r.not(-2, 3, [0])], k = r.int(0, 2), name = ["x", "y", "z"][k];
    const value = T[k][0] * E[0] + T[k][1] * E[1] + T[k][2] * E[2], answers = sizes.map((n, j) => T.map((line) => line[j] * n)), raw = answers.reduce((s, a, j) => s + a[k] * E[j], 0), plain = T[k][k] * E[k];
    if (Math.abs(value) < 3) return null;
    return {
      question: `Three measurements on a crystal: a field of ${sizes[0]} along x alone gives the answer (${answers[0].map((n) => num(n)).join(", ")}). A field of ${sizes[1]} along y alone gives (${answers[1].map((n) => num(n)).join(", ")}). A field of ${sizes[2]} along z alone gives (${answers[2].map((n) => num(n)).join(", ")}). In the brackets stand the parts along x, y and z. How large is the part of the answer along ${name}, if the field has the parts ${E.map((n) => num(n)).join(", ")}?`,
      right: { value, why: `For one unit of field the parts along ${name} are ${T[k].map((n) => num(n)).join(", ")}. So it is ${T[k].map((n, j) => `${br(n)} × ${br(E[j])}`).join(" + ")} = ${num(value)}.` },
      wrong: [
        { value: raw, why: `The measured fields were ${sizes.join(", ")} units strong, not 1. Divide each answer by its field first.`, mistake: "other-question", work: [`${answers.map((a, j) => `${br(a[k])} × ${br(E[j])}`).join(" + ")} = ${num(raw)}`] },
        { value: plain, why: `You used only the answer along ${name} to the field along ${name}. The other two parts of the field give something along ${name} as well.`, mistake: "diagonal-only", work: [`${br(T[k][k])} × ${br(E[k])} = ${num(plain)}`] },
        { value: T[k].reduce((n, t, j) => n + Math.abs(t * E[j]), 0), why: "Not all of the pieces are above zero. Some have to be taken away.", mistake: "lost-sign", work: [`${T[k].map((t, j) => num(Math.abs(t * E[j]))).join(" + ")} = ${num(T[k].reduce((n, t, j) => n + Math.abs(t * E[j]), 0))}`] },
      ].filter((o) => Math.abs(o.value) > 0.5),
      typed: { unit: "", hint: `What does one unit of field along x give along ${name}? And one along y, and one along z?` },
      solution: [`Divide each answer by the strength of its field. For one unit along x the part along ${name} is ${num(answers[0][k])} / ${sizes[0]} = ${num(T[k][0])}, for y it is ${num(answers[1][k])} / ${sizes[1]} = ${num(T[k][1])}, for z ${num(answers[2][k])} / ${sizes[2]} = ${num(T[k][2])}.`, `These three numbers are the row of ${name} in the table.`, `Multiply by the parts of the new field and add: ${T[k].map((n, j) => `${br(n)} × ${br(E[j])}`).join(" + ")} = ${num(value)}.`],
      sense: "Three measurements are enough to know the answer to every field there is, because answers add up.",
      // Another way: build the new field out of small pieces of the three measured ones, and count how many are used.
      proof: () => { let sum = 0; for (let j = 0; j < 3; j++) for (let i = 0; i < 100; i++) sum += (answers[j][k] * (E[j] / sizes[j])) / 100; return sum; },
    };
  },
};

/** Flat things with an easy line, what answers in them, and how many times better the easy line may really answer. */
const TURNABLE = [["a flat crystal", "the electric response", 1.2, 5], ["a wooden board", "the flow of heat", 1.5, 3], ["a sheet of a layered metal", "the current", 2, 12], ["a plate of carbon fiber", "the flow of heat", 3, 12]] as const;
const turned: Idea = {
  id: "turned", name: "The same thing from turned axes",
  spot: "The axes are turned by an angle, and an entry of the new table is asked for. Or a crooked table is given, and you look for its easy line.",
  teach: [
    "Look at a pencil on the table from its side and then from its end. Its shadow on your eye gets shorter, though the pencil stays the same. The parts of an arrow are such shadows, one cosine for each. An entry of a table is a shadow taken twice: once because the push has to be split, and once because we ask only for one part of the answer.",
    "Take a crystal that answers 5 along its easy line and 1 across, and push at 60° to that line, with size 1. Along the line the push has cos 60° = ½, and is answered by 2.5. Across it has 0.87 and is answered by 0.87. Now look back along the push. The first piece shows ½ of itself, 1.25. The second shows 0.87 of itself, 0.75. Together 2, and that is 5 cos² 60° + 1 sin² 60°.",
    "The rest of the answer lies across your push. That is the crooked entry, (b − a) sin θ cos θ. With a larger than b it is below zero, which means that the answer falls back toward the easy line.",
    "What stays the same when you turn? The first entry plus the last. If one gains, the other loses just as much. So from two entries you can find the two responses of the crystal itself.",
  ],
  see: {
    demo: { plot: "turnedtable" },
    guess: "Set the easy response to 4, the other to 1 and the turn to 45°. What do you expect for the first entry: 4, 2.5 or 1? And for the first plus the last?",
    saw: "It is 2.5, halfway between, and so is the last entry. The crooked entry is −1.5. Now slide the turn: the first entry goes up as much as the last one goes down, and their sum stays at 5.",
  },
  plan: ["Find the easy line and the two responses a along it and b across.", "Measure θ from the easy line to the new x. Test with 0°: the first entry must be a.", "First entry a cos² θ + b sin² θ, last entry a sin² θ + b cos² θ, crooked entry (b − a) sin θ cos θ.", "Check: first plus last must be a + b.", "For a crooked table try a push along a line. If the answer lies along the same line, you have found an axis."],
  say: {
    ask: "Two people measure the same crystal, and their tables have quite different numbers. Is one of them wrong?",
    points: ["Each has chosen axes of his or her own", "The entries are parts, and parts depend on the axes", "The crystal's strongest and weakest response are the same for both", "So is the sum along the diagonal, which makes a quick check"],
    model: "Not at all. Each of them has laid x and y in another direction, and the entries are parts along these lines. Turn the axes, and they change, as the shadow of a pencil does. To check, they can add up the diagonal: first entry plus last. That sum is the same for every choice of axes. If it agrees, they may well have measured the same crystal.",
  },
  step: "A push along the new x",
  make: (r, level): Made | null => {
    const what = r.pick(TURNABLE), real = (a: number, c: number) => a / c >= what[2] && a / c <= what[3];
    if (level === 1) {
      const a = r.int(4, 12), c = r.int(1, 3), at = r.pick([15, 20, 25, 30, 35, 40, 45, 50, 60, 65, 70, 75]), first = r.chance(0.7), [m, n] = first ? [cos(at), sin(at)] : [sin(at), cos(at)], value = a * m * m + c * n * n, M = first ? "cos" : "sin", N = first ? "sin" : "cos";
      if (!real(a, c)) return null;
      return {
        question: `For ${what[1]} in ${what[0]} the table is as plain as can be when x lies along the easy line: ${a} along it, ${c} across, and zero beside the diagonal. Now turn the axes by ${at}°. What is the ${first ? "first entry (push along x, answer along x)" : "last entry (push along y, answer along y)"} of the new table?`,
        right: { value, why: `${a} × ${M}² ${at}° + ${c} × ${N}² ${at}° = ${num(a * m * m)} + ${num(c * n * n)} = ${num(value)}.` },
        wrong: [
          { value: a * m + c * n, why: "Each cosine and sine went in only once. The push has to be split, and then the answer once more.", mistake: "only-once", work: [`${a} × ${num(m)} + ${c} × ${num(n)} = ${num(a * m + c * n)}`] },
          { value: a * n * n + c * m * m, why: `That is the ${first ? "last" : "first"} entry. At 0° ${first ? "the first entry has to be" : "the last entry has to be"} ${first ? a : c}, and your formula gives ${first ? c : a}.`, mistake: "other-line", work: [`${a} × ${num(n * n)} + ${c} × ${num(m * m)} = ${num(a * n * n + c * m * m)}`] },
          { value: first ? a : c, why: "That is the entry before the turn. It belongs to the old axes, and the new ones lie at a slant to the crystal.", mistake: "table-is-thing", work: [`Unchanged: ${first ? a : c}`] },
          { value: a * m * m, why: "That is only what comes from the easy line. The push has a part across it as well.", mistake: "diagonal-only", work: [`${a} × ${num(m * m)} = ${num(a * m * m)}`] },
        ],
        typed: { unit: "", hint: "Test your formula with 0°. The share comes in twice, so it is squared." },
        solution: [`${first ? `A push along the new x has cos ${at}° = ${num(cos(at))} along the easy line and sin ${at}° = ${num(sin(at))} across.` : `A push along the new y has sin ${at}° = ${num(sin(at))} along the easy line and cos ${at}° = ${num(cos(at))} across. (Along the line it points backward, but that comes in twice.)`}`, `The answers are ${a} × ${num(m)} = ${num(a * m)} along the easy line and ${c} × ${num(n)} = ${num(c * n)} across.`, `Of these, the same shares lie along the push: ${num(a * m)} × ${num(m)} + ${num(c * n)} × ${num(n)} = ${num(value)}.`],
        sense: `It lies between ${c} and ${a}, as every such entry must. The ${first ? "last" : "first"} one is ${num(a + c - value)}, and both together give ${a + c} again.`,
        proof: () => { const E = [first ? cos(at) : -sin(at), first ? sin(at) : cos(at)], P = [a * E[0], c * E[1]], size = Math.hypot(P[0], P[1]); return size * Math.cos(Math.atan2(P[1], P[0]) - Math.atan2(E[1], E[0])); },
      };
    }
    if (level === 2) {
      const a = r.int(4, 12), c = r.int(1, 3), at = r.pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70]), kind = r.int(0, 2), first = a * cos(at) ** 2 + c * sin(at) ** 2;
      if (!real(a, c)) return null;
      if (kind === 0) {
        const value = (c - a) * sin(at) * cos(at);
        return {
          question: `In ${what[0]}, ${what[1]} is ${a} along the easy line and ${c} across. The x axis is turned by ${at}° from the easy line, with y square to it. What is the crooked entry of the table (push along x, answer along y), with its sign?`,
          right: { value, why: `(b − a) sin θ cos θ = (${c} − ${a}) × ${num(sin(at), 4)} × ${num(cos(at), 4)} = ${num(value)}.` },
          wrong: [
            { value: -value, why: "The size is right. But the answer falls back from the new x toward the easy line, away from the new y, so it is below zero.", mistake: "lost-sign", work: [`(${a} − ${c}) × ${num(sin(at), 4)} × ${num(cos(at), 4)} = ${num(-value)}`] },
            { value: (c - a) * sin(at), why: "The second share is missing. Split the push first, and then take the part of the answer along the new y.", mistake: "only-once", work: [`(${c} − ${a}) × ${num(sin(at), 4)} = ${num((c - a) * sin(at))}`] },
            { value: first, why: "That is the first entry, the part of the answer along the push itself.", mistake: "mixed-letters", work: [`${a} cos² ${at}° + ${c} sin² ${at}° = ${num(first)}`] },
          ],
          typed: { unit: "", hint: "Find the two pieces of the answer. The one along the easy line counts against the new y." },
          solution: [`Push with size 1 along the new x: ${num(cos(at), 4)} along the easy line, ${num(sin(at), 4)} across.`, `The answers are ${a} × ${num(cos(at), 4)} = ${num(a * cos(at), 4)} along the easy line and ${c} × ${num(sin(at), 4)} = ${num(c * sin(at), 4)} across.`, `The new y points across by ${num(cos(at), 4)} and backward along the easy line by ${num(sin(at), 4)}.`, `So along it lie ${num(c * sin(at), 4)} × ${num(cos(at), 4)} − ${num(a * cos(at), 4)} × ${num(sin(at), 4)} = ${num(value)}.`],
          sense: "Below zero means: away from the new y, back toward the easy line. With equal responses it would be zero.",
          proof: () => { const E = [cos(at), sin(at)], P = [a * E[0], c * E[1]]; return Math.hypot(P[0], P[1]) * Math.sin(Math.atan2(P[1], P[0]) - at * rad); },
        };
      }
      const seen = round(first, 3);
      if (kind === 1) return {
        question: `${capital(what[0])} is measured with turned axes. The first entry of its table comes out as ${num(seen)}. From another sample, cut straight, you know that the responses are ${a} along the easy line and ${c} across. What must the last entry of the turned table be?`,
        right: { value: a + c - seen, why: `First plus last never changes. It is ${a} + ${c} = ${a + c}, so the last entry is ${a + c} − ${num(seen)} = ${num(a + c - seen)}.` },
        wrong: [
          { value: c, why: `${c} is the last entry only when x lies along the easy line. The turn changes both entries.`, mistake: "table-is-thing", work: [`The last entry stays ${c}`] },
          { value: seen, why: "The two are equal only at 45°, or when both responses are equal.", mistake: "one-number", work: [`Both entries ${num(seen)}`] },
          { value: a + c, why: "That is the sum of both entries. Take away the first one.", mistake: "other-question", work: [`${a} + ${c} = ${a + c}`] },
        ],
        typed: { unit: "", hint: "Which quantity stays the same, however the axes are turned?" },
        solution: [`The first entry is a cos² θ + b sin² θ, the last a sin² θ + b cos² θ.`, `Added together they give a + b, since cos² θ + sin² θ = 1. The angle drops out.`, `Here a + b = ${a} + ${c} = ${a + c}, so the last entry is ${a + c} − ${num(seen)} = ${num(a + c - seen)}.`],
        sense: "You did not even need to know the angle.",
        proof: () => { const t = solve((x) => a * cos(x) ** 2 + c * sin(x) ** 2 - seen, 0, 90); return a * sin(t) ** 2 + c * cos(t) ** 2; },
      };
      const value = Math.acos(Math.sqrt((seen - c) / (a - c))) / rad;
      return {
        question: `In ${what[0]}, ${what[1]} is ${a} along the easy line and ${c} across. You push along an unknown line and find that the answer along this same line is ${num(seen)} for each unit of push. How many degrees is the line away from the easy one?`,
        right: { value, why: `${num(seen)} = ${a} cos² θ + ${c} sin² θ gives cos² θ = (${num(seen)} − ${c}) / (${a} − ${c}) = ${num((seen - c) / (a - c))}, so θ = ${num(value)}°.` },
        wrong: [
          { value: Math.acos((seen - c) / (a - c)) / rad, why: "That number is the square of the cosine. Take the root before you look for the angle.", mistake: "only-once", work: [`cos θ = ${num((seen - c) / (a - c))}`, `θ = ${num(Math.acos((seen - c) / (a - c)) / rad)}°`] },
          { value: 90 - value, why: "That is the angle to the line straight across. Test it: near the easy line the answer must be close to the larger response.", mistake: "other-line", work: [`sin² θ = ${num((seen - c) / (a - c))}`, `θ = ${num(90 - value)}°`] },
          { value: Math.acos(Math.sqrt(seen / a)) / rad, why: `You left out what comes from across. Even at 90° the answer is not zero but ${c}.`, mistake: "diagonal-only", work: [`cos² θ = ${num(seen)} / ${a} = ${num(seen / a)}`, `θ = ${num(Math.acos(Math.sqrt(seen / a)) / rad)}°`] },
        ],
        typed: { unit: "°", hint: "Write sin² θ as 1 − cos² θ. Then only cos² θ is unknown." },
        solution: [`The answer along the push is ${a} cos² θ + ${c} sin² θ.`, `Put 1 − cos² θ for sin² θ: it is ${c} + (${a} − ${c}) cos² θ = ${c} + ${a - c} cos² θ.`, `So cos² θ = (${num(seen)} − ${c}) / ${a - c} = ${num((seen - c) / (a - c))}, and cos θ = ${num(Math.sqrt((seen - c) / (a - c)))}.`, `That is the cosine of ${num(value)}°.`],
        sense: `At 0° you would find ${a}, at 90° ${c}. ${num(seen)} is ${seen > (a + c) / 2 ? "closer to the first, so the angle is below 45°" : "closer to the second, so the angle is above 45°"}.`,
        proof: () => solve((x) => a * cos(x) ** 2 + c * sin(x) ** 2 - seen, 0, 90),
      };
    }
    const [m, n] = r.pick([[1, 1], [2, 1], [1, 2], [3, 1], [1, 3], [3, 2], [2, 3]] as const), N = m * m + n * n, c = r.int(1, 6), k = N === 2 ? r.pick([1, 2, 3, 4]) : r.pick(N > 9 ? [1] : [1, 2]), a = c + k * N, p = c + k * m * m, q = k * m * n, s = c + k * n * n;
    if (!real(a, c)) return null;
    const rows = `${row(p, q)} and ${row(q, s)}`, line = `${n} up for ${m} across`;
    if (r.chance(0.5)) return {
      question: `The table of ${what[0]} for ${what[1]} has the rows ${rows}. Somebody tells you that its easy line goes ${line}. How strong is the response straight across the easy line?`,
      right: { value: c, why: `The push (${m}, ${n}) gives (${a * m}, ${a * n}), so the easy response is ${a}. First plus last is ${p} + ${s} = ${p + s}, which leaves ${p + s} − ${a} = ${c}.` },
      wrong: [
        { value: a, why: "That is the response along the easy line. The question asks for the one across it.", mistake: "other-line", work: [`${p} × ${m} + ${q} × ${n} = ${a * m}, which is ${a} × ${m}`] },
        { value: s, why: `${s} belongs to the y axis. But y is only a line that somebody chose, and it does not lie across the easy line.`, mistake: "table-is-thing", work: [`The last entry: ${s}`] },
        { value: p + s, why: "That is the sum of both responses. Take away the easy one.", mistake: "other-question", work: [`${p} + ${s} = ${p + s}`] },
      ],
      typed: { unit: "", hint: `Put the push (${m}, ${n}) into the table. The answer is a multiple of it. Then use what never changes.` },
      solution: [`Push along the easy line with the parts ${m} and ${n}. First row: ${p} × ${m} + ${q} × ${n} = ${a * m}. Second row: ${q} × ${m} + ${s} × ${n} = ${a * n}.`, `That is ${a} times the push, so it does lie along it, and the easy response is ${a}.`, `First plus last entry is the same for all axes: ${p} + ${s} = ${p + s}. With axes along and across the easy line it is ${a} plus the response across.`, `So across it is ${p + s} − ${a} = ${c}.`],
      sense: `Check it with the push (−${n}, ${m}), which points straight across: it gives (−${c * n}, ${c * m}), ${c === 1 ? "which is the push itself" : `just ${c} times itself`}.`,
      proof: () => { let least = Infinity; for (let i = 0; i < 3600; i++) { const x = cos(i / 20), y = sin(i / 20); least = Math.min(least, p * x * x + 2 * q * x * y + s * y * y); } return least; },
    };
    const lines: [number, number][] = [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [3, 1], [1, 3], [1, -1]], out = ([x, y]: readonly [number, number]) => [p * x + q * y, q * x + s * y] as const, tell = ([x, y]: readonly [number, number]) => (y === 0 ? "Along the x axis" : x === 0 ? "Along the y axis" : `${Math.abs(y)} ${y < 0 ? "down" : "up"} for ${x} across`);
    const bad = lines.filter((l) => { const [X, Y] = out(l); return Math.abs(X * l[1] - Y * l[0]) > 0.01; }), axis = bad.filter((l) => l[0] * l[1] === 0), slanted = bad.filter((l) => l[0] * l[1] !== 0);
    const choices = [...r.some(axis, 1), ...r.some(slanted, 2)];
    return {
      question: `The table of ${what[0]} for ${what[1]} has the rows ${rows}. Along which of these lines does the answer point exactly the way you push?`,
      right: { text: tell([m, n]), value: tell([m, n]), why: `The push (${m}, ${n}) gives (${a * m}, ${a * n}), which is ${a} times the push.` },
      wrong: choices.map((l) => ({ text: tell(l), value: tell(l), why: `The push (${num(l[0])}, ${num(l[1])}) gives (${num(out(l)[0])}, ${num(out(l)[1])}). That is not a multiple of the push, so it leans.`, mistake: l[0] * l[1] === 0 ? "table-is-thing" : "one-number", work: [`${p} × ${br(l[0])} + ${q} × ${br(l[1])} = ${num(out(l)[0])}`, `${q} × ${br(l[0])} + ${s} × ${br(l[1])} = ${num(out(l)[1])}`] })),
      solution: ["Try each line. Put a push along it into the table, and see whether the answer has the same slant.", `(${m}, ${n}): first row ${p} × ${m} + ${q} × ${n} = ${a * m}, second row ${q} × ${m} + ${s} × ${n} = ${a * n}.`, `The answer (${a * m}, ${a * n}) is ${a} times (${m}, ${n}). So this line is a principal axis.`, `For the others the two parts grow by different factors, and the answer leans.`],
      sense: `The other axis lies square to it, with a response of ${c}. And ${a} + ${c} = ${p} + ${s}, as it must be.`,
      proof: () => { const t = Math.atan2(2 * q, p - s) / 2, slope = Math.tan(t); return tell([m, n]) === `${n} up for ${m} across` && Math.abs(slope - n / m) < 1e-9 ? `${n} up for ${m} across` : "no"; },
    };
  },
};

const symmetry: Idea = {
  id: "symmetry", name: "What symmetry leaves over", concept: true,
  spot: "You know the shape or the symmetry of a crystal or a body, and are asked how its answer depends on direction, or how many numbers it takes.",
  teach: [
    "Mold a potato out of clay and close your eyes. Now a friend turns it by a quarter about some line, or leaves it. If you can never tell which, the potato must be round about that line. The ellipsoid of a table is such a potato, a very smooth one. It shows how well each direction answers.",
    "If the crystal looks the same after a quarter turn, its ellipsoid must look the same too. So symmetry flattens out the differences. With one special line and third, quarter or sixth turns, the ellipsoid is round about this line, like an egg or a coin: two numbers. With quarter turns about two different lines nothing but a ball is left: one number.",
    "This feels wrong for a cube, because a cube has corners. But an ellipsoid has none. It is too smooth to tell edges from corners. Try it with parts: a push from corner to corner has equal parts along three edges, each is answered alike, and so the answer has equal parts too.",
    "A crystal with less symmetry leaves more numbers open, up to six. Three say how strong the answers are along the axes, and up to three more say how the axes lie.",
  ],
  see: {
    demo: { plot: "energyring" },
    guess: "Let one direction answer four times as easily as the other: set the two responses to 2 and 0.5. How much longer is the ring across than along: 4 times, or less?",
    saw: "It is 2 times as long, 2.00 against 1.00, since the energy goes with the square of the field. Now set both responses to 1. The ring is a circle, and tilting it changes nothing. That is all that is left when symmetry makes two directions equal.",
  },
  plan: ["Name the turns that leave the crystal or body as it is.", "Which directions do they carry into each other? Along those the answers must be equal.", "One line with third, quarter or sixth turns: round about it, two numbers. A cube: a ball, one number.", "For a push along a principal axis the answer has no lean. For all others split the push along the axes."],
  say: {
    ask: "A cube has edges and corners. How can it let heat through equally well in every direction?",
    points: ["A quarter turn carries one edge into the next, so along all three edges heat flows equally well", "Any other direction can be split into parts along the three edges", "Each part is answered with the same number", "So the whole answer is that number times the push, whichever way it points"],
    model: "Along the three edges heat must flow equally well, because a quarter turn carries one edge into another and the crystal looks the same. Any other direction I can split into parts along the edges. Each part is multiplied by the same number. So the sum is just that number times the whole push, and it points along the push, whether it goes along an edge or from corner to corner.",
  },
  step: "What symmetry decides",
  make: fromCases({
    1: [
      (r) => {
        const [crystal, what] = r.pick([["salt", "electric response"], ["copper", "flow of heat"], ["diamond", "flow of heat"], ["silicon", "electric current"], ["fluorite", "electric response"]] as const), [d, where] = r.pick([["from corner to corner of the cube", "corner to corner"], ["along a diagonal of one face", "along the diagonal of a face"]] as const);
        return {
          question: `${capital(crystal)} has cubic crystals. You measure its ${what} along an edge of the cube, and then ${d}. How do the two compare?`,
          right: ["They are equal", "Split the slanted push along the three edges. Each part is answered with the same number, so the whole is too."],
          wrong: [["Stronger along the edge, where the atoms stand in straight rows", "It looks as if it should be. But three equal lines at right angles leave no room for a difference in between.", "looks-decide"], [`Stronger ${where}, since that way is longer`, "How far it is to the end does not matter. What counts is the answer at each place inside.", "looks-decide"]],
          solution: ["A quarter turn carries each edge of the cube into another. So the answers along all three edges are given by one number, call it a.", "Split any push into parts along the edges. Each part is multiplied by a.", "So the answer is a times the push, whichever way it points."],
          sense: "For this kind of answer a cubic crystal is just like glass.",
          because: "The picture of a table is an ellipsoid. The only ellipsoid that looks the same after quarter turns about three lines is a ball, and a ball has no special direction.",
        };
      },
      (r) => {
        const [thing, line] = r.pick([["a block of oak", "along the grain"], ["a crystal of graphite", "straight through its sheets"], ["a plate of carbon fiber", "along the fibers"], ["a crystal of calcite", "along its special line"]] as const);
        return {
          question: `In ${thing}, one direction answers differently from the others: the one ${line}. You push exactly ${line}. Which way does the answer point?`,
          right: ["Exactly along the push", "This line is one of the principal axes. There the push has no part across, so nothing can lean."],
          wrong: [["At a slant, since the material is not the same in all directions", "It leans only if the push has parts along two lines that are answered differently. Here there is just one part.", "anything-goes"], ["At a right angle to it", "In that direction there is no push at all, so there is nothing to answer.", "other-line"]],
          solution: ["Split the push: all of it lies along the special line, and nothing across.", "The part along the line is answered along the line. The part across is zero, and so is its answer.", "So push and answer point the same way."],
          sense: "The same is true for a push at a right angle to this line. Only pushes in between get crooked answers.",
          because: "The material looks the same on the left and on the right of this line. If the answer leaned to one side, it would have to lean to the other just as much.",
        };
      },
      (r) => {
        const [what, right] = r.pick([["a block of glass", 1], ["a crystal of salt", 1], ["a crystal of diamond", 1], ["a crystal of ice, with sixth turns about one line", 2], ["a crystal of quartz, with third turns about one line", 2], ["a crystal of rutile, whose cell is a box with a square floor", 2], ["a crystal whose cell is a box with three different edges", 3]] as const);
        return {
          question: `How many different numbers do you need for the electric response of ${what}, if you may lay your axes as you like?`,
          right: [["", "One", "Two", "Three"][right], right === 1 ? "All directions answer alike, so one number will do." : right === 2 ? "One for the special line and one for all directions across it." : "One for each edge. They are the principal axes, and nothing makes them equal."],
          wrong: [right === 1 ? ["Two", "No direction is special here. Quarter turns, or plain disorder, make them all equal.", "anything-goes"] : ["One", "That is enough only if all directions answer alike.", "one-number"], ["Nine", "Nine is the size of the table. With good axes most of its entries are zero, and symmetry makes others equal.", "anything-goes"]],
          solution: ["Lay the axes along the lines of the crystal. Then only the three entries on the diagonal are left.", right === 1 ? "Here all three directions are alike, so the three entries are equal." : right === 2 ? "The turns about the special line carry the two directions across it into each other, so two of the three are equal." : "No turn carries one edge into another, so all three may differ.", `That makes ${["", "one number", "two numbers", "three numbers"][right]}.`],
          sense: "In the least regular crystals it takes six: three sizes, and three angles for how the axes lie.",
          because: `Think of the ellipsoid: here it is ${["", "a ball", "round about one line, like an egg or a coin", "a stretched ball with three different widths"][right]}, and that takes just so many lengths to describe.`,
        };
      },
    ],
    2: [
      (r) => {
        const [crystal, line] = r.pick([["calcite", "one special line with third turns"], ["quartz", "one special line with third turns"], ["ice", "one special line with sixth turns"], ["tourmaline", "one special line with third turns"]] as const);
        return {
          question: `${capital(crystal)} has ${line}. The field points at a right angle to this line. Now you turn the field, but keep it at a right angle to the line. What happens to the strength of the answer?`,
          right: ["Nothing, it stays the same all the way around", "The ellipsoid must look the same after the turns of the crystal. An ellipse that does so after a third or a sixth of a turn is a circle."],
          wrong: [["It rises and falls, with a peak at every third or sixth of a turn", "An ellipse can never have three or six bumps. It has two long ends or none, and two would show after a third or a sixth of a turn.", "looks-decide"], ["It is strongest in one direction and weakest square to it", "After a third or sixth of a turn the strongest direction would point elsewhere, and you could see that the crystal was turned.", "anything-goes"]],
          solution: ["Cut the ellipsoid straight across the special line. The cut is an ellipse.", "The crystal looks the same after its turn, so the ellipse must too.", "A long ellipse looks the same only after half a turn. Only a circle passes the test, so all directions across the line answer equally."],
          sense: "This is why such a crystal needs only two numbers: one along the line, one across.",
          because: "Suppose one direction across were the easy line. After the turn of the crystal there would be a second one, and then a third. But an ellipse has only one short axis, unless it is a circle.",
        };
      },
      (r) => {
        const n = r.pick([2, 3, 4]), who = r.pick(PEOPLE);
        return {
          question: `${who} draws all fields that store the same energy in a crystal, and gets a ring that is ${n} times as long across the easy line as along it. How many times as strong is the response along the easy line?`,
          right: [`${n * n} times`, `The energy goes with the square of the field. A field ${n} times smaller stores as much only if the response is ${n} × ${n} times as large.`],
          wrong: [[`${n} times`, "That is the ratio of the fields. In the energy the field counts twice, once as the push and once in the answer.", "only-once"], ["Equally strong, since every point of the ring stores the same energy", "The energies are equal, but a smaller field was enough along the easy line. That is just what easy means.", "other-question"]],
          solution: ["Along a principal axis the stored energy is ½ × response × field².", `Along the easy line the field is ${n} times smaller, so its square is ${n * n} times smaller.`, `For the same energy the response must be ${n * n} times as large.`],
          sense: "The ring is narrow where the crystal answers easily. That is easy to get the wrong way around.",
          because: `Put in numbers: response ${n * n} and field 1 give ½ × ${n * n} × 1. Response 1 and field ${n} give ½ × 1 × ${n * n}. Both are the same.`,
        };
      },
      (r) => {
        const thing = r.pick(["cooking pot without a handle", "dinner plate", "drinking glass", "coin", "bicycle wheel without its valve", "round wooden barrel"]);
        return {
          question: `A ${thing} has a principal axis through its middle, like the axis of a top. What about the directions square to it, through the center of mass?`,
          right: ["Every one of them is a principal axis", "They all have the same moment of inertia. It looks the same after any turn about the middle line, so its ellipsoid is round about it."],
          wrong: [["Only two of them are, at a right angle to each other", "Two are enough to describe it, that is true. But any two will do, since none of these directions is special.", "other-question"], ["None of them is, since it is not a ball", "A ball has all lines as principal axes. This one has the middle line and all lines square to it.", "anything-goes"]],
          solution: ["Every body has three principal axes at right angles.", "One is the line about which it is round. The other two lie across.", "Turn it by any angle about the middle line, and it looks the same. So the two others may lie in any direction across, and all have the same moment of inertia."],
          sense: "You can flip such a thing about any line across it, and it turns over without tumbling.",
          because: "If one line across had a larger moment of inertia than another, you could turn the thing by that angle and tell the difference. But it looks the same.",
        };
      },
    ],
    3: [
      (r) => {
        const [body, mass] = r.pick([["wooden cube", "wood"], ["cube of steel", "steel"], ["die without dots", "plastic"]] as const);
        return {
          question: `You spin a solid ${body} about a line through its middle. First the line goes from face to face, then from corner to corner. For which one is the moment of inertia larger?`,
          right: ["For neither, it is the same", "Inertia is a table with two letters. For a cube its ellipsoid is a ball, so every line through the middle is equal."],
          wrong: [["Corner to corner, since the corners reach out farther", "Add up the squares of the distances, with the edge as 1. From face to face each of the 8 corners gives ½. From corner to corner two corners give nothing and six give ⅔. Both make 4.", "looks-decide"], ["Face to face, since more mass lies far from the line", "On the other line two corners do lie right on it and count nothing. But the other six are farther out than any corner is here, and that makes up for it exactly.", "looks-decide"]],
          solution: ["Quarter turns carry the three lines from face to face into each other, so their moments of inertia are equal, say I.", "In these axes the table has I three times on the diagonal and zero elsewhere.", "Such a table looks the same in all axes. So the line from corner to corner has I as well."],
          sense: `For a cube of ${mass} with edge s and mass M it is M s²/6 about every line through the middle.`,
          because: "Split a spin from corner to corner into three equal spins about the lines from face to face. Each gives L = I ω along its own line, and together they give I times the whole spin.",
        };
      },
      (r) => {
        const metal = r.pick(["copper", "iron", "nickel"]);
        return {
          question: `A cubic crystal of ${metal} lets a current through equally well in all directions. But it is much stiffer when you pull it from corner to corner than along an edge. How can both be true?`,
          right: ["Stiffness needs a table with four letters, the current only one with two", "Two letters give an ellipsoid, and a cube makes it a ball. A table with four letters is a finer picture and can tell edge from corner."],
          wrong: [["The current was measured badly, for a cube cannot be equal in all directions", "For everything with two letters it is. Three equal edges leave no difference.", "looks-decide"], ["Stiffness is one number as well, so somebody measured the stiffness badly", "For a spring it is one number. For a solid it joins two tables, stress and strain, and that takes many more.", "one-number"]],
          solution: ["The field is an arrow, and so is the current. A table with two letters joins them.", "For a cube this table is one number times the unit table, and that has no special direction.", "Stress is a table itself, and so is the change of shape. What joins them needs four letters.", "For a cube three numbers are left there, not one. So edge and corner can differ."],
          sense: "It is like photographs. In a blurred one a cube and a ball look alike, and in a sharp one they do not.",
          because: "In a pull along an edge the atoms are drawn apart along straight rows, and from corner to corner along other rows with other distances. Nothing makes these two equal, and for a current the same thought leads to the split into three equal parts.",
        };
      },
      (r) => {
        const [n, kind, cell] = r.pick([[4, "leans in one direction, like a stack of cards that has slipped", "leaning in one direction"], [6, "has no symmetry at all, with three different edges and three slanted angles", "without symmetry"]] as const);
        return {
          question: `The cell of a crystal ${kind}. How many numbers describe its electric response completely, for someone whose axes are fixed to the cell?`,
          right: [n === 4 ? "Four: three sizes and one angle" : "Six: three sizes and three angles", n === 4 ? "One principal axis is held by the symmetry. The other two may be turned about it, and one angle says how far." : "The ellipsoid has three lengths, and it takes three angles to say how it lies."],
          wrong: [["Three, since every table has three principal axes", "Three sizes, yes. But you also have to say how these axes lie in the crystal.", "other-question"], ["Nine, since nothing makes them equal", "Energy does. The entries join in pairs across the diagonal, in every crystal.", "anything-goes"]],
          solution: ["Every symmetrical table has three principal axes with three sizes.", n === 4 ? "Half a turn about one line leaves this crystal as it is. So one axis of the ellipsoid must lie along that line." : "Nothing in this crystal tells the ellipsoid how to lie.", n === 4 ? "The other two can be turned about it by some angle. That is one number more: 3 + 1 = 4." : "To say how a body lies in space takes three angles: 3 + 3 = 6."],
          sense: n === 4 ? "In the table with its axes along that line, one crooked entry is left beside the three on the diagonal: four again." : "And a symmetrical table has 3 entries on the diagonal and 3 beside it: six again. Nothing is lost.",
          because: n === 4 ? `Count entries for a crystal ${cell}: half a turn changes the sign of x and y but not of z. So the entries xz and yz must be equal to minus themselves, and only xx, yy, zz and xy are left.` : "Count the entries of the table: nine, and three pairs of them are equal because of the energy argument. That leaves six.",
        };
      },
    ],
  }),
};

const energy: Idea = {
  id: "energy", name: "Energy ties the table together",
  spot: "Stored energy is asked for, or fields are switched on and off in a loop, or it is about two entries that join the same pair of directions.",
  teach: [
    "Push a swing door open against its spring and let it close slowly. What you put in, you get back. A crystal in an electric field does the same: the field does work while the charges shift, and they give it back when the field goes off.",
    "How much is it? Half the push times the shift along the push, because the shift grew from nothing. With a push of (3, 2) newtons and a motion of (6, 7) millimeters that is ½ (3 × 6 + 2 × 7) = 16 thousandths of a joule. The part of the motion across the push counts nothing.",
    "Now go for a walk in a loop: push along x, then along y as well, let go of x, let go of y. You are back where you began. If you had got out more than you put in, you could do it again and again. So the account must come out even. What decides it are the two moments when one push is already there at full strength while the other one changes. One costs α_xy X Y, the other gives back α_yx X Y. They must be equal.",
    "So the table can be flipped over its diagonal, and of nine numbers six are left.",
  ],
  see: {
    demo: { plot: "energyring" },
    guess: "Set the response along the easy line to 2. The readout tells which field stores just one unit of energy there. Then double the response to 4. Will half the field be enough now?",
    saw: "With 2 it takes a field of 1.00, for ½ × 2 × 1 × 1 is one. With 4 it takes 0.71 and not 0.50. The field counts twice, once as the push and once in the answer it makes. So with twice the response it only has to be smaller by the root of 2.",
  },
  plan: ["For stored energy: multiply matching parts of push and answer, add them, take half.", "From the table: ½ (α_xx E_x² + 2 α_xy E_x E_y + α_yy E_y²). The crooked entry stands there twice.", "For a loop look only at the moments when one push is on already and the other changes. There is no half.", "If the loop does not come out at zero, someone could run a machine on it, and a mistake must be somewhere."],
  say: {
    ask: "Why must a push along x move things along y exactly as well as the same push along y moves them along x?",
    points: ["You can switch the two pushes on and off in a loop and end where you began", "One of the two numbers decides what a part of the loop costs, the other what comes back", "If they differed, each round would give or cost energy", "Then going around the right way would give energy for nothing"],
    model: "I can go in a circle: push along x, add a push along y, take the first away, then the second. At the end all is as before. On the way one of the two numbers decides what I pay, and the other what I get back. If they were not equal, I would gain a little each time in one direction of the circle. I could repeat it forever and run a power station on it. That does not exist, so they are equal.",
  },
  step: "Energy for nothing",
  before: { lesson: "harmonic-oscillator", what: "why the energy in a spring is half of the force times the stretch" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const X = r.int(1, 6), Y = r.not(-4, 6, [0]), x = r.int(2, 12), y = r.not(-5, 12, [0]), value = (X * x + Y * y) / 2;
      if (value < 3) return null;
      const spring = r.chance(0.5), U = spring ? "mJ" : "";
      return {
        question: spring ? `A ball is held by slanted springs. You slowly push it with ${X} N along x and ${num(Y)} N along y, and it moves ${x} mm along x and ${num(y)} mm along y. How much energy is stored in the springs, in thousandths of a joule? (1 N times 1 mm is one thousandth of a joule.)` : `A field with the parts ${X} along x and ${num(Y)} along y has been switched on in a crystal, and the answer P has the parts ${x} and ${num(y)}. How much energy is stored in each cubic meter, in the units of this lesson?`,
        right: { value, why: `½ (${X} × ${x} + ${br(Y)} × ${br(y)}) = ½ × ${num(2 * value)} = ${num(value)}.` },
        wrong: [
          { value: 2 * value, why: "The half is missing. The answer grew from nothing while the push grew, so on average only half of the push was there.", mistake: "lost-half", work: [`${X} × ${x} + ${br(Y)} × ${br(y)} = ${num(2 * value)}`] },
          { value: (Math.hypot(X, Y) * Math.hypot(x, y)) / 2, why: "You multiplied the full lengths of the two arrows. But they do not point the same way, and only the part along the push does work.", mistake: "one-number", work: [`½ × ${num(Math.hypot(X, Y), 4)} × ${num(Math.hypot(x, y), 4)} = ${num((Math.hypot(X, Y) * Math.hypot(x, y)) / 2)}`] },
          { value: (X * x) / 2, why: "That is the part along x alone. The push and the motion along y count too, each with its sign.", mistake: "diagonal-only", work: [`½ × ${X} × ${x} = ${num((X * x) / 2)}`] },
          ...(Y < 0 || y < 0 ? [{ value: (X * x - Y * y) / 2, why: "A sign went wrong. Give each part its sign before you multiply: two minus signs make plus, one makes minus.", mistake: "lost-sign", work: [`½ (${num(X * x)} ${plus(-Y * y)}) = ${num((X * x - Y * y) / 2)}`] }] : []),
        ],
        typed: { unit: U, hint: "Multiply matching parts of the push and the answer and add them. Then remember that both grew from nothing." },
        solution: [`Work is the part of the push along x times the motion along x, and the same for y: ${X} × ${x} = ${X * x} and ${br(Y)} × ${br(y)} = ${num(Y * y)}.`, `Together that is ${num(2 * value)}.`, `The push grew from nothing together with the answer, so on average half of it was there: ${num(2 * value)} / 2 = ${num(value)}.`],
        sense: spring ? `That is enough to lift a grape by about ${num(value / 0.05, 1)} mm.` : "If the answer stood at a right angle to the push, nothing would be stored.",
        proof: () => area((t) => t * X * x + t * Y * y, 0, 1),
      };
    }
    if (level === 2) {
      if (r.chance(0.3)) {
        const resp = r.pick([0.5, 2, 4, 5, 8, 10, 12.5, 20, 25, 50]), u = r.pick([1, 2, 4, 9, 10, 16, 25, 100]), value = Math.sqrt((2 * u) / resp);
        return {
          question: `Along one of its axes a crystal answers with ${num(resp)} units of P for each unit of field. Which field along this axis stores ${u} ${u === 1 ? "unit" : "units"} of energy in each cubic meter?`,
          right: { value, why: `½ × ${num(resp)} × E² = ${u} gives E² = ${num((2 * u) / resp)}, so E = ${num(value)}.` },
          wrong: [
            { value: Math.sqrt(u / resp), why: "The half is missing in the energy, so the field came out too small.", mistake: "lost-half", work: [`${num(resp)} × E² = ${u}`, `E = ${num(Math.sqrt(u / resp))}`] },
            { value: (2 * u) / resp, why: "That is the square of the field. It counts twice in the energy, so take the root.", mistake: "only-once", work: [`2 × ${u} / ${num(resp)} = ${num((2 * u) / resp)}`] },
            { value: Math.sqrt(2 * u * resp), why: "The response ended up on the wrong side. An easy line needs a smaller field, not a larger one.", mistake: "other-line", work: [`√(2 × ${u} × ${num(resp)}) = ${num(Math.sqrt(2 * u * resp))}`] },
          ],
          typed: { unit: "", hint: "Along an axis the energy is ½ × response × field². Solve for the field." },
          solution: [`Along an axis the answer points along the field: P = ${num(resp)} × E.`, `The stored energy is ½ E × P = ½ × ${num(resp)} × E² = ${num(resp / 2)} × E².`, `This has to be ${u}, so E² = ${u} / ${num(resp / 2)} = ${num((2 * u) / resp)}, and E = ${num(value)}.`],
          sense: "This field is one point of the ring of equal energy. Where the response is large, the ring is close to the middle.",
          proof: () => solve((f) => area((t) => resp * t, 0, f, 200) - u, 0, 100),
        };
      }
      const t = someTable(r), X = r.int(1, 5), Y = r.not(-3, 5, [0]);
      if (!t) return null;
      const [p, q, s] = t, spring = r.chance(0.5), full = p * X * X + 2 * q * X * Y + s * Y * Y, value = full / 2, name = spring ? "push" : "field";
      return {
        question: spring ? `A ball sits in slanted springs. The table of its motion has the rows ${row(p, q)} and ${row(q, s)}, in millimeters for each newton. You push with ${X} N along x and ${num(Y)} N along y. How much energy is stored, in thousandths of a joule? (That is newtons times millimeters.)` : `The table of a flat crystal has the rows ${row(p, q)} and ${row(q, s)}. The field has the part ${X} along x and ${num(Y)} along y. How much energy is stored in each cubic meter?`,
        right: { value, why: `½ (${p} × ${X * X} + 2 × ${br(q)} × ${br(X * Y)} + ${s} × ${Y * Y}) = ½ × ${num(full)} = ${num(value)}.` },
        wrong: [
          { value: full, why: "The half is missing. The answer grew from nothing along with the push.", mistake: "lost-half", work: [`${num(p * X * X)} ${plus(2 * q * X * Y)} ${plus(s * Y * Y)} = ${num(full)}`] },
          { value: (p * X * X + s * Y * Y) / 2, why: `The crooked entry is missing. The ${name} along y moves something along x, and there the ${name} along x does work on it.`, mistake: "diagonal-only", work: [`½ (${num(p * X * X)} + ${num(s * Y * Y)}) = ${num((p * X * X + s * Y * Y) / 2)}`] },
          { value: (p * X * X + q * X * Y + s * Y * Y) / 2, why: "The crooked entry stands in the table twice, once in each row. So it comes in twice.", mistake: "only-once", work: [`½ (${num(p * X * X)} ${plus(q * X * Y)} + ${num(s * Y * Y)}) = ${num((p * X * X + q * X * Y + s * Y * Y) / 2)}`] },
          { value: (p * X * X - 2 * q * X * Y + s * Y * Y) / 2, why: "The middle piece has the wrong sign. Count the minus signs in it.", mistake: "lost-sign", work: [`½ (${num(p * X * X)} ${plus(-2 * q * X * Y)} + ${num(s * Y * Y)}) = ${num((p * X * X - 2 * q * X * Y + s * Y * Y) / 2)}`] },
        ],
        typed: { unit: spring ? "mJ" : "", hint: `Find both parts of the answer with the two rows. Multiply each by the ${name} along it, add, and take half.` },
        solution: [`First row: ${p} × ${X} + ${br(q)} × ${br(Y)} = ${num(p * X + q * Y)} along x. Second row: ${br(q)} × ${X} + ${s} × ${br(Y)} = ${num(q * X + s * Y)} along y.`, `Multiply by the matching parts of the ${name}: ${X} × ${br(p * X + q * Y)} = ${num(X * (p * X + q * Y))} and ${br(Y)} × ${br(q * X + s * Y)} = ${num(Y * (q * X + s * Y))}.`, `Half of the sum: ½ × ${num(full)} = ${num(value)}.`],
        sense: `It has to come out above zero for every ${name}. Otherwise the thing would jump out of its place by itself.`,
        // Another way: switch on the one part first and then the other, and add up the work in small steps.
        proof: () => area((k) => k * X * p * X, 0, 1) + area((k) => X * q * Y + k * Y * s * Y, 0, 1),
      };
    }
    if (r.chance(0.55)) {
      const q1 = r.int(1, 6), q2 = r.not(1, 6, [q1]), X = r.pick([2, 3, 4, 5, 10]), Y = r.pick([2, 3, 4, 5, 10]), p = r.int(7, 10), s = r.int(7, 10), spring = r.chance(0.5), turnsPer = r.pick([5, 10, 20, 50]), gain = Math.abs(q1 - q2) * X * Y, value = gain * turnsPer;
      const what = spring ? { box: "a block on springs", unit: "millimeters for each newton", push: "N", out: "thousandths of a joule" } : { box: "a crystal", unit: "units of P for each unit of field", push: "units", out: "units of energy" };
      return {
        question: `An inventor offers ${what.box} whose table has the rows ${row(p, q1)} and ${row(q2, s)}, in ${what.unit}. You can switch on a push of ${X} ${what.push} along x, add one of ${Y} ${what.push} along y, switch off the first and then the second. Or you do it all in the opposite order. One of the two ways pays. How many ${what.out} would ${turnsPer} rounds give in that way, if the table were true?`,
        right: { value, why: `Each round gives the difference of the two crooked entries times both pushes: ${Math.max(q1, q2)} − ${Math.min(q1, q2)} = ${Math.abs(q1 - q2)}, times ${X} × ${Y}. In ${turnsPer} rounds that is ${num(value)}.` },
        wrong: [
          { value: value / 2, why: "There is no half here. While the second push changes, the first one is there at full strength all the time.", mistake: "lost-half", work: [`½ × ${Math.abs(q1 - q2)} × ${X} × ${Y} × ${turnsPer} = ${num(value / 2)}`] },
          { value: (q1 + q2) * X * Y * turnsPer, why: "One of the two pieces is paid and the other is given back. So take the difference, not the sum.", mistake: "lost-sign", work: [`(${q1} + ${q2}) × ${X} × ${Y} × ${turnsPer} = ${num((q1 + q2) * X * Y * turnsPer)}`] },
          { value: gain, why: `That is one round. The question asks for ${turnsPer}.`, mistake: "other-question", work: [`${Math.abs(q1 - q2)} × ${X} × ${Y} = ${num(gain)}`] },
        ],
        typed: { unit: spring ? "mJ" : "", hint: "Everything cancels except two pieces: the first push while the second comes on, and the second push while the first goes off." },
        solution: [
          "Go around the first way. What each push costs when it comes on alone, it gives back when it goes off alone. These pieces cancel.",
          `While the push along y comes on, the thing moves along x by ${q1} × ${Y} = ${q1 * Y}, and the push of ${X} along x is there in full: ${X} × ${q1 * Y} = ${q1 * X * Y} paid.`,
          `While the push along x goes off, the thing moves back along y by ${q2} × ${X} = ${q2 * X}, against the full ${Y}: ${Y} × ${q2 * X} = ${q2 * X * Y} given back.`,
          `The difference is ${num(gain)} in each round${q1 > q2 ? ", and it pays if you go the opposite way" : ""}. And ${num(gain)} × ${turnsPer} = ${num(value)} in ${turnsPer} rounds.`,
        ],
        sense: "It would go on forever and give energy for nothing. So the table cannot be true: the two crooked entries have to be equal, and somebody measured badly.",
        proof: () => { const step = (E: [number, number], d: [number, number]) => { let work = 0; for (let i = 0; i < 400; i++) { const now = [E[0] + (d[0] * (i + 0.5)) / 400, E[1] + (d[1] * (i + 0.5)) / 400]; work += (now[0] * (p * d[0] + q1 * d[1]) + now[1] * (q2 * d[0] + s * d[1])) / 400; } return work; }; return Math.abs(step([0, 0], [X, 0]) + step([X, 0], [0, Y]) + step([X, Y], [-X, 0]) + step([0, Y], [0, -Y])) * turnsPer; },
      };
    }
    const t = someTable(r), f = r.pick([1, 2, 3, 4]);
    if (!t) return null;
    const [p, q, s] = t, U1 = (p * f * f) / 2, U2 = (s * f * f) / 2, U3 = U1 + U2 + q * f * f;
    return {
      question: `You cannot measure the direction of P, only the stored energy. A field of ${f} along x stores ${num(U1)} units in each cubic meter. A field of ${f} along y stores ${num(U2)}. With both on together it is ${num(U3)}. How large is the crooked entry α_xy of the table, with its sign?`,
      right: { value: q, why: `Together there are ${num(U3)} − ${num(U1)} − ${num(U2)} = ${num(q * f * f)} units ${q > 0 ? "more" : "of difference"}, and that is α_xy × ${f} × ${f}.` },
      wrong: [
        { value: q / 2, why: "You divided by 2 once too often. The energy has ½ in front, but the crooked entry stands in it twice.", mistake: "only-once", work: [`${num(q * f * f)} / (2 × ${f * f}) = ${num(q / 2)}`] },
        { value: q * f * f, why: "That is the energy that is left over. Divide it by the two fields.", mistake: "other-question", work: [`${num(U3)} − ${num(U1)} − ${num(U2)} = ${num(q * f * f)}`] },
        { value: -q, why: "The size is right. Together there is more energy than in the two alone when the entry is above zero, and less when it is below.", mistake: "lost-sign", work: [`${num(U1)} + ${num(U2)} − ${num(U3)}, divided by ${f * f}, is ${num(-q)}`] },
      ],
      typed: { unit: "", hint: "Write the energy of both fields together. Which piece is not there when only one field is on?" },
      solution: [`With both fields the energy is ½ (α_xx E_x² + 2 α_xy E_x E_y + α_yy E_y²).`, `The first piece is the energy of the field along x alone, ${num(U1)}. The last is that of the field along y alone, ${num(U2)}.`, `What is left over is α_xy E_x E_y = ${num(U3)} − ${num(U1)} − ${num(U2)} = ${num(q * f * f)}.`, `So α_xy = ${num(q * f * f)} / (${f} × ${f}) = ${num(q)}.`],
      sense: q > 0 ? "Above zero: the two fields help each other, for each one pulls charge along the other as well." : "Below zero: the two fields work against each other, and together they store less than you would expect.",
      proof: () => solve((c) => bySplitting(p, c, s, f, f).reduce((n, v) => n + (v * f) / 2, 0) - U3, -6, 6),
    };
  },
};

const spinCases = fromCases({
  1: [
    (r) => {
      const [thing, why] = r.pick([["A stick is fixed to an upright shaft at a slant, exactly at its middle, and the shaft turns steadily", "The stick lies at a slant to the shaft, so the shaft is not one of its principal axes."], ["A propeller has one blade bent forward and the other one backward, and it turns steadily", "One blade has its mass in front, the other behind. The products x times y do not cancel."], ["A brick turns steadily about the line from one corner to the opposite corner", "Its principal axes run parallel to its edges. The line between two corners is none of them."], ["A round plate sits on a shaft, but not quite square to it, and the shaft turns steadily", "The principal axis of the plate sticks straight out of it, and the shaft lies at a slant to that."], ["A steel bar is welded to an axle like the slanted line in the letter N, and the axle turns steadily", "The bar lies at a slant to the axle. One end is in front on one side, the other end behind on the other side."]] as const);
      return {
        question: `${thing}. The center of mass is on the axis. Do the bearings feel a twist?`,
        right: ["Yes, L leans away from the axis and is carried around", why],
        wrong: [["No, since the center of mass is on the axis", "Then the pulls outward cancel in total. But they act at different places along the axis, and so they still make a twist.", "center-is-enough"], ["No, since the speed of the turning does not change", "The speed is steady, but L does not lie along the axis. It swings around like the hand of a clock, and to change its direction takes a twist.", "one-number"]],
        solution: ["Ask whether the axis is a principal axis of the body.", why, "So L leans, and it is carried around with the body. Something has to turn it all the time, and that is the bearings."],
        sense: "You hear it as a hum and feel it as a shaking, and it grows with the square of the speed.",
        because: "Look at the pulls outward. On one side of the middle they point one way, on the other side the opposite way, like two hands that turn a steering wheel. That is a twist.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, lump, one, two] = r.pick([["The drum of a washing machine", "a wet towel lies at the back on one side, and an equally heavy one at the front on the other side", "at the back", "at the front"], ["A car wheel", "a clump of mud sticks to the inner rim on one side, and an equal one to the outer rim on the opposite side", "at the inner rim", "at the outer rim"], ["The rotor of a fan", "one screw sticks out in front at one blade, and an equal one behind at the opposite blade", "in front", "behind"]] as const);
      return {
        question: `${thing} is balanced, except that ${lump}. At rest it stays in any position. What happens when it turns fast?`,
        right: ["It shakes, since they pull at different places on the axle", `The pulls are equal and opposite, but one acts ${one} and the other ${two}. So they do not push the axle away, they twist it.`],
        wrong: [["It runs smoothly, since the two weights balance each other", "Their weights do, and so does the push on the axle as a whole. The twist does not cancel.", "center-is-enough"], ["It shakes only if one of the two is heavier", "That would be a second kind of shaking, with the center of mass off the axle. Here the axis is not a principal one, and that is enough.", "center-is-enough"]],
        solution: ["At rest only the weights count. They sit opposite each other, so the center of mass is on the axle.", `In motion each of them needs a pull toward the axle. The two pulls point in opposite directions, but one acts ${one} and the other ${two}.`, "Two equal forces that do not lie on one line make a twist. It turns with the axle, and that is the shaking.", "In the language of tables: the product of place along the axle and place across it does not add up to zero, so L leans."],
        sense: "Workshops therefore spin a wheel when they balance it, and put weights on both rims.",
        because: "Move both lumps to the same place along the axle, and they lie exactly opposite each other. Then the twist is gone, though the weights are the same as before.",
      };
    },
    (r) => {
      const [body, first, last] = r.pick([["a long thin tube", "about its length, like a pencil", "end over end"], ["a flat plate", "about a line in its plane", "about the line straight out of it, like a wheel"], ["a stick with a few loose wires", "about its length", "like the blade of a helicopter"]] as const);
      return {
        question: `Far out in space ${body} is set spinning ${first}. It is a little flexible, and it gets warm inside as it bends. Nothing touches it. How does it spin much later?`,
        right: [`${capital(last)}`, "L cannot change, but energy is lost as heat. For the same L the energy is least about the axis with the largest moment of inertia."],
        wrong: [["Not at all, since the bending has used up the spin", "Bending uses up energy, that is true. But the angular momentum has nowhere to go, because nothing twists from outside.", "other-question"], [`Still ${first}, since nothing acts on it`, "Nothing acts from outside, so L stays. But energy can still turn into heat, and there are ways of spinning that need less of it for the same L.", "other-question"]],
        solution: ["No twist from outside: L stays the same for all time.", "The energy is L²/(2 I). The larger I is, the less energy goes with the same L.", "Bending turns energy into heat, so the body moves step by step toward the spin with the least energy.", `That is the axis with the largest I. So in the end it turns ${last}.`],
        sense: "The first American satellite did just that in 1958, to the surprise of its builders.",
        because: "A raw egg shows that energy inside matters: spin it, and the sloshing changes its motion. Here the only thing that must be kept is L, and at the end of all losses the body is left with the slowest spin that still carries it.",
      };
    },
  ],
  3: [
    (r) => {
      const [body, trick] = r.pick([["a lopsided stone from a beach", "wherever its three axes happen to lie"], ["a chair", "though it has no symmetry you could name except left and right"], ["a potato with a carrot stuck into it", "in a way nobody would guess by looking"]] as const);
      return {
        question: `Take ${body}. Is there any line through its center of mass about which it can spin without tugging at bearings?`,
        right: ["Yes, any body at all has at least three such lines", "Its table of inertia is symmetrical, whatever the shape. And every symmetrical table has three principal axes, at right angles to each other."],
        wrong: [["No, only bodies with some symmetry have such lines", "Symmetry lets you see at once where they are. But they exist for every body.", "looks-decide"], ["Every line will do, if the center of mass is on it", "That cancels the pulls outward, but not the twist. For most lines L leans away.", "center-is-enough"]],
        solution: ["The entries beside the diagonal are sums of −m x y. As x y is the same as y x, the table can be flipped over its diagonal.", "Draw all spins with the same energy. Their tips lie on an ellipsoid.", "An ellipsoid has three axes at right angles, and along them L points along the spin.", `So there are three such lines, ${trick}.`],
        sense: "Throw it with a spin, and it usually tumbles. Find one of the lines, and it turns quietly.",
        because: "Look for the line with the largest moment of inertia of all. If L leaned away from it, you could tilt the line a little that way and get a still larger one. So there it does not lean, and the same goes for the smallest.",
      };
    },
  ],
});
const spin: Idea = {
  id: "spin", name: "Spin in, L out", concept: true,
  spot: "Something lopsided turns about an axis, and you are asked for L, for the twist on the bearings, or for the axis that lasts.",
  teach: [
    "Sit on a swivel chair and hold a broom by its middle, at a slant to the ceiling. Turn the chair. The upper end wants to fly out one way, the lower end the other way, and the broom tries to lie down flat. Your hands have to stop it. That is what the bearings of a lopsided wheel feel.",
    "In the table of inertia it looks like this. Put the axis along x. A bit of mass at the height y above it moves at the speed y ω. Its share of L along the axis is m y² ω, which is never below zero. But if the bit is also off to the side by x, it has a second share, m x y ω, along minus y. That share is crooked.",
    "Add up over all bits. The first shares pile up. The crooked ones can cancel: a bit at (x, y) and one at (−x, y) take care of each other. A bit at (−x, −y) does not cancel its partner at (x, y), because minus times minus is plus. This is the slanted broom.",
    "If L leans, it is swept around with the body, once in each turn. An arrow that changes needs a twist: ω times the crooked part. So the shaking grows with the square of the speed.",
  ],
  see: {
    demo: { plot: "tiltedwheel" },
    guess: "A thin rod is fixed to a shaft at its middle: set the shape to 0.1. Slide your eye from 0°, where the rod lies along the shaft, to 90°, where it stands straight across. At which slants do the spin and L point the same way?",
    saw: "Only at 0° and at 90°. There the shaft is a principal axis. In between L leans away, by up to 54.9° at a slant of about 18°. Now set the shape to 1, which is a ball or a cube. The curve lies flat at zero: every line is a principal axis.",
  },
  plan: ["Lay x along the axis of the spin, and write down x and y with their signs for every mass.", "L along the axis: add up m y² ω. The crooked part: add up m x y ω, with signs. It points along minus y.", "If the crooked sum is zero, the axis is a principal one, and it runs smoothly.", "The twist on the bearings is ω times the crooked part of L.", "For a free body: L stays, energy L²/(2 I) can only fall, so in the end the largest I wins."],
  say: {
    ask: "Why does a mechanic spin a wheel to balance it, when at rest it does not roll to any side?",
    points: ["At rest only the center of mass counts", "A heavy spot at the inner rim can be balanced by one at the outer rim, on the opposite side", "When it turns, the two pull outward at different places along the axle and twist it", "Only spinning shows this twist"],
    model: "At rest you only find out whether the center of mass is on the axle. But a heavy spot at the inner rim and another one opposite at the outer rim hide each other. When the wheel turns, both pull outward, one here and one there along the axle, in opposite directions. That twists the axle once in every turn. You notice it only in motion, and then you put weights on both rims.",
  },
  step: "Bodies that spin",
  before: { lesson: "gyroscopes", what: "why a changing L needs a twist, and what principal axes are" },
  make: (r, level): Made | null => (r.chance(level === 3 ? 0.2 : 0.4) ? spinCases(r, level) : spinNumbers(r, level)),
};

function spinNumbers(r: Random, level: Level): Made | null {
  if (level === 1) {
    const m = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), x = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5]), y = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5]), w = r.pick([2, 3, 4, 5, 6, 8, 10]), along = r.chance(0.35);
    if (x === y) return null;
    const one = m * (along ? y * y : x * y) * w, value = 2 * one;
    return {
      question: `Two balls of ${m} kg sit at the ends of a light rod, at the places (${x}, ${y}) and (−${x}, −${y}), in meters. The rod turns about the x axis at ${w} radians a second. How large is the part of L along ${along ? "the axis" : "y, the sideways one"}?`,
      right: { value, why: `Each ball gives ${along ? "m y² ω" : "m x y ω"} = ${m} × ${along ? `${y} × ${y}` : `${x} × ${y}`} × ${w} = ${num(one)}, and both together ${num(value)}.` },
      wrong: [
        { value: one, why: `That is one ball. The other one gives the same${along ? "" : ", for (−x) times (−y) is x times y"}.`, mistake: "other-question", work: [`${m} × ${along ? `${y} × ${y}` : `${x} × ${y}`} × ${w} = ${num(one)}`] },
        { value: 2 * m * (along ? x * y : y * y) * w, why: along ? "That is the sideways part. For the part along the axis the distance from the axis counts twice." : "That is the part along the axis. For the sideways part x and y come in once each.", mistake: "mixed-letters", work: [`2 × ${m} × ${along ? `${x} × ${y}` : `${y} × ${y}`} × ${w} = ${num(2 * m * (along ? x * y : y * y) * w)}`] },
        { value: value / w, why: "The spin is missing. That is the entry of the table, and L is the entry times ω.", mistake: "other-question", work: [`2 × ${m} × ${along ? `${y} × ${y}` : `${x} × ${y}`} = ${num(value / w)}`] },
        ...(along ? [{ value: 2 * m * y * w, why: "The distance comes in only once. But it has two jobs: it gives the speed, and it gives the lever.", mistake: "only-once", work: [`2 × ${m} × ${y} × ${w} = ${num(2 * m * y * w)}`] }] : []),
      ],
      typed: { unit: "kg·m²/s", hint: along ? "Speed is y ω. Angular momentum is distance from the axis times m times speed." : "Each ball gives m x y ω. Mind the signs of the second ball." },
      solution: [`The ball at (${x}, ${y}) is ${y} m from the axis, so it moves at ${y} × ${w} = ${num(y * w)} m/s and has the momentum ${m} × ${num(y * w)} = ${num(m * y * w)} kg·m/s, straight out of the sheet.`, along ? `Its share of L along the axis is ${y} × ${num(m * y * w)} = ${num(one)}.` : `Its sideways share of L is x times that, ${x} × ${num(m * y * w)} = ${num(one)}, along minus y.`, `The other ball moves the opposite way and sits on the opposite side. The two minus signs make plus, so it gives ${num(one)} as well.`, `Together ${num(value)} kg·m²/s.`],
      sense: along ? "The part along the axis can never cancel, since every bit goes around the same way." : "A second rod at the mirrored slant would cancel it, and the cross of both would run smoothly.",
      proof: () => { let L = 0; for (const e of [1, -1]) { const at = [e * x, e * y, 0], small = 1e-6, next = [at[0], at[1] * Math.cos(w * small), at[1] * Math.sin(w * small)], v = next.map((n, i) => (n - at[i]) / small); L += along ? m * (at[1] * v[2] - at[2] * v[1]) : m * (at[2] * v[0] - at[0] * v[2]); } return Math.abs(L); },
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const x = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), y = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8]), value = angleOf(x, y), long = Math.hypot(x, y);
      if (x === y) return null;
      return {
        question: `A thin light rod carries equal balls at its ends, at (${x}, ${y}) and (−${x}, −${y}) meters, and is turned about the x axis. How many degrees does L lean away from the axis?`,
        right: { value, why: `L has m y² ω along the axis and m x y ω sideways. The tangent is x / y = ${num(x / y)}, so ${num(value)}°.` },
        wrong: [
          { value: 90 - value, why: "That is the angle between the rod and the axis. L stands at a right angle to the rod, not along it.", mistake: "other-line", work: [`tangent = ${y} / ${x}`, `${num(90 - value)}°`] },
          { value: value / 2, why: "There is no half in this. Both parts come from the same speed.", mistake: "lost-half", work: [`${num(value)} / 2 = ${num(value / 2)}°`] },
          { value: angleOf(x * x, y * y), why: "You squared both. The part along the axis has y twice, but the sideways one has x and y once each.", mistake: "mixed-letters", work: [`tangent = ${num(x * x)} / ${num(y * y)}`, `${num(angleOf(x * x, y * y))}°`] },
        ],
        typed: { unit: "°", hint: "Write both parts of L with the same m and ω. In their ratio nearly everything cancels." },
        solution: [`Along the axis each ball gives m y² ω, sideways m x y ω. Both balls together give twice as much of each.`, `The tangent of the lean is sideways divided by along: (m x y ω) / (m y² ω) = x / y = ${x} / ${y} = ${num(x / y)}.`, `So L leans by ${num(value)}°.`],
        sense: `The rod itself makes ${num(90 - value)}° with the axis. Together that is 90°: for a thin rod L always stands square to the rod.`,
        proof: () => { const rod = [x / long, y / long], across = [1 - rod[0] * rod[0], -rod[0] * rod[1]]; return Math.acos(across[0] / Math.hypot(across[0], across[1])) / rad; },
      };
    }
    const n = r.pick([3, 4]), masses = Array.from({ length: n }, () => r.pick([1, 2, 3, 4])), xs = masses.map(() => r.not(-3, 3, [0])), ys = masses.map(() => r.not(-3, 3, [0])), parts = masses.map((m, i) => m * xs[i] * ys[i]), sum = parts.reduce((s, v) => s + v, 0), value = -sum, plain = parts.reduce((s, v) => s + Math.abs(v), 0);
    if (Math.abs(sum) < 2 || plain === Math.abs(sum)) return null;
    return {
      question: `A light plate carries ${WORDS[n]} small weights: ${list(masses.map((m, i) => `${m} kg at (${num(xs[i])}, ${num(ys[i])})`))}, with the places in meters. What is the crooked entry I_xy of its table of inertia, with its sign?`,
      right: { value, why: `The sum of m x y is ${parts.map((v) => br(v)).join(" + ")} = ${num(sum)}. The entry is minus that: ${num(value)}.` },
      wrong: [
        { value: sum, why: "The minus sign in front is missing. The entry is minus the sum of m x y.", mistake: "lost-sign", work: [`${parts.map((v) => br(v)).join(" + ")} = ${num(sum)}`] },
        { value: -plain, why: "You took all products as if they were above zero. Weights on opposite sides can cancel each other here.", mistake: "lost-sign", work: [`−(${parts.map((v) => num(Math.abs(v))).join(" + ")}) = ${num(-plain)}`] },
        { value: masses.reduce((s, m, i) => s + m * ys[i] ** 2, 0), why: "That is the first entry, I_xx, with the squares of the distances from the x axis.", mistake: "mixed-letters", work: [`${masses.map((m, i) => `${m} × ${ys[i] ** 2}`).join(" + ")} = ${masses.reduce((s, m, i) => s + m * ys[i] ** 2, 0)}`] },
      ],
      typed: { unit: "kg·m²", hint: "Work out m x y for each weight, with its sign. Add them, and put a minus in front of the sum." },
      solution: [...masses.map((m, i) => `${m} kg at (${num(xs[i])}, ${num(ys[i])}): ${m} × ${br(xs[i])} × ${br(ys[i])} = ${num(parts[i])}.`), `The sum is ${num(sum)}, and the entry is minus that: ${num(value)} kg·m².`],
      sense: "It is not zero, so x and y are not principal axes of this plate. Turned about the x axis it would tug at its bearings.",
      proof: () => { const L = [0, 0]; masses.forEach((m, i) => { const p = m * ys[i]; L[0] += ys[i] * p; L[1] -= xs[i] * p; }); return L[1]; },
    };
  }
  if (r.chance(0.65)) {
    const [thing, reach, wide, speeds] = r.pick([["car wheel", [25, 28, 30], [6, 8, 9], [60, 80, 100, 120]], ["washing machine drum", [20, 22, 24], [10, 12, 15], [80, 100, 120, 140]], ["fan rotor", [30, 40, 50], [4, 5, 6], [100, 150, 200]]] as const), y = r.pick(reach), x = r.pick(wide), w = r.pick(speeds), grams = thing === "washing machine drum" ? r.pick([200, 300, 500]) : r.pick([10, 20, 30, 50, 60]);
    const product = (2 * grams * x * y) / 1e7, value = product * w * w;
    return {
      question: `On a ${thing} an extra ${grams} g sits ${y} cm from the axle and ${x} cm to the left of its middle. An equal ${grams} g sits straight opposite, ${y} cm from the axle and ${x} cm to the right. So at rest it is in balance. How large is the twist on the bearings at ${w} radians a second?`,
      right: { value, why: `The crooked part of L is 2 m x y ω = ${num(product)} × ${w} = ${num(product * w)}. It is swept around ${w} radians a second, and that takes ${num(product * w)} × ${w} = ${num(value)} N·m.` },
      wrong: [
        { value: product * w, why: "That is the crooked part of L. The twist says how fast it changes, so ω comes in once more.", mistake: "only-once", work: [`2 × ${num(grams / 1000)} × ${num(x / 100)} × ${num(y / 100)} × ${w} = ${num(product * w)}`] },
        { value: value / 2, why: "That is the share of one of the two weights. They sit on opposite sides in both directions, so they help each other.", mistake: "other-question", work: [`${num(grams / 1000)} × ${num(x / 100)} × ${num(y / 100)} × ${w}² = ${num(value / 2)}`] },
        { value: ((2 * grams * y * y) / 1e7) * w * w, why: "You used the distance from the axle twice. For the crooked entry it is the place along the axle times the place across.", mistake: "mixed-letters", work: [`2 × ${num(grams / 1000)} × ${num(y / 100)}² × ${w}² = ${num(((2 * grams * y * y) / 1e7) * w * w)}`] },
      ],
      typed: { unit: "N·m", hint: "Find the crooked part of L, 2 m x y ω. It is carried around at ω, so its tip moves at ω times its length." },
      solution: [`In kilograms and meters: m = ${num(grams / 1000)}, x = ${num(x / 100)}, y = ${num(y / 100)}.`, `Each weight gives m x y = ${num(product / 2)}. The second one is at (−x, −y), so it gives the same: together ${num(product)} kg·m².`, `The crooked part of L is ${num(product)} × ${w} = ${num(product * w)} kg·m²/s. It turns with the axle.`, `In each second its tip runs a way of ω times its length: ${w} × ${num(product * w)} = ${num(value)}. That is the twist, in N·m.`],
      sense: `It is as if ${num(value / 9.8 / 0.5, 2)} kg hung on a wrench half a meter long, and pulled in a new direction all the time.`,
      // Another way: the pull outward on each weight, times the distance between them along the axle.
      proof: () => (grams / 1000) * w * w * (y / 100) * ((2 * x) / 100),
    };
  }
  const small = r.pick([2, 4, 5, 8, 10, 20]), k = r.pick([1.5, 2, 2.5, 4, 5, 8]), large = small * k, L = small * r.pick([2, 3, 5, 6, 10]), before = (L * L) / (2 * small), end = (L * L) / (2 * large), value = before - end, body = r.pick(["satellite", "space probe", "burnt-out rocket stage"]);
  return {
    question: `A ${body} spins about the axis with its smallest moment of inertia, ${small} kg·m². Its angular momentum is ${L} kg·m²/s. It bends a little, and nothing outside twists it. In the end it turns about the axis with its largest moment of inertia, ${num(large)} kg·m². How many joules have turned into heat?`,
    right: { value, why: `L stays the same, and the energy is L²/(2 I): ${num(before)} J before and ${num(end)} J at the end. The difference is ${num(value)} J.` },
    wrong: [
      { value: end, why: "That is the energy it still has. The question asks for what has turned into heat.", mistake: "other-question", work: [`${L}² / (2 × ${num(large)}) = ${num(end)} J`] },
      { value: 2 * value, why: "The half is missing. The energy is L²/(2 I).", mistake: "lost-half", work: [`${L}² / ${small} − ${L}² / ${num(large)} = ${num(2 * value)}`] },
      { value: value / L, why: "L comes in twice: the energy is half of L times ω, and ω itself is L / I.", mistake: "only-once", work: [`${L} / (2 × ${small}) − ${L} / (2 × ${num(large)}) = ${num(value / L)}`] },
    ],
    typed: { unit: "J", hint: "Without a twist from outside L stays. Write the energy with L and the moment of inertia, for both axes." },
    solution: ["Nothing twists it from outside, so L stays the same for all time. The speed does not.", "The energy ½ I ω² with ω = L / I is L²/(2 I).", `Before: ${num(L * L)} / (2 × ${small}) = ${num(before)} J. At the end: ${num(L * L)} / (2 × ${num(large)}) = ${num(end)} J.`, `The difference, ${num(value)} J, has turned into heat.`],
    sense: "It gets there by itself. No motor is needed, only something inside that can bend and get warm.",
    proof: () => { const spinAt = (I: number) => solve((o) => I * o - L, 0, 100); return area((o) => small * o, 0, spinAt(small)) - area((o) => large * o, 0, spinAt(large)); },
  };
}
/** "a, b and c" */
const list = (items: string[]): string => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);
const WORDS = ["none", "one", "two", "three", "four", "five", "six"];

const cutCases = fromCases({
  1: [
    (r) => {
      const [story, force, faces, kind] = r.pick([["A shelf rests on a bolt that sticks out of the wall along x. The weight of the shelf wants to cut the bolt through, straight across", "z", "x", "slides"], ["A rubber foot is glued under a heavy machine. The floor below shakes to the right and left, along x, and drags at the flat layer of glue", "x", "z", "slides"], ["A chain hangs down from a crane, along z, and carries a load. Imagine a flat cut straight across one of its bars", "z", "z", "pulls"], ["A crane pulls a beam along x with a rope. Imagine a cut straight across the rope", "x", "x", "pulls"], ["A pack of cards lies on the table, and you push the top card forward, along y. The other cards want to stay", "y", "z", "slides"], ["A tall pillar stands upright, along z, and carries a roof. Imagine a flat cut straight across it", "z", "z", "presses"], ["Scissors cut a strip of tin that lies along x. The blades press down and up, along z, on a cut straight across the strip", "z", "x", "slides"]] as const);
      const third = force === faces ? (force === "x" ? "z" : "x") : null;
      return {
        question: `${story}. Take z as up. Which number of the stress table describes the force in it?`,
        right: [`S_${force}${faces}`, `The force points along ${force}, and the cut faces ${faces}. It ${kind === "slides" ? "slides one face along the other" : kind === "pulls" ? "pulls the faces apart" : "presses the faces together"}.`],
        wrong: force === faces ? [[`S_${force}${third}`, `The first letter is right. But the cut does not face ${third}. The arrow straight out of it points along ${faces}.`, "mixed-letters"], [`S_${third}${faces}`, `The second letter is right. But the force does not point along ${third}. It points along ${force}.`, "mixed-letters"]] : [[`S_${faces}${force}`, `The two letters have changed places. This would be a force along ${faces} on a cut that faces ${force}.`, "mixed-letters"], [`S_${force}${force}`, `The first letter is right. The second one says which way the cut faces, and this one faces ${faces}.`, "mixed-letters"], [`S_${faces}${faces}`, `The second letter is right. But this would be a force along ${faces}, and here it points along ${force}.`, "mixed-letters"]],
        solution: [`Which way does the force point? Along ${force}. That is the first letter.`, `Which way does the cut face? The arrow straight out of it points along ${faces}. That is the second letter.`, `So it is S_${force}${faces}${kind === "presses" ? ", and it is below zero, because the faces are pressed together" : ""}.`],
        sense: kind === "slides" ? "Two different letters always mean sliding, which is called shear." : "Two equal letters always mean a pull or a push straight on the cut.",
        because: `Saw it through in your mind at this cut and hold the two halves in your hands. To replace what the material did, you would have to ${kind === "slides" ? "hold them against sliding" : kind === "pulls" ? "draw them together" : "keep them from moving into each other"} along ${force}.`,
      };
    },
  ],
  2: [
    (r) => {
      const deep = r.pick([10, 20, 30, 50]), who = r.pick(["A small submarine", "A diving bell", "A camera in a waterproof box"]);
      return {
        question: `${who} is ${deep} m down in still water. How does the push of the water on its small flat window depend on whether the window faces up, sideways or at a slant?`,
        right: ["It does not, and it is always straight onto the window", "Still water cannot hold any sliding, on no cut whatever. Only a table with three equal numbers on the diagonal does that."],
        wrong: [["It is strongest when the window faces up, with water above it", "The weight above does make the pressure. But water that is squeezed from above pushes to all sides equally.", "straight-cut-only"], ["It is weakest when the window stands upright", "Drill a hole into the side of a bucket, and the water shoots out sideways. It pushes there just as hard as on the bottom at the same depth.", "straight-cut-only"]],
        solution: ["The stress of still water has no sliding part on any cut, for otherwise it would flow.", "The sliding on a slanted cut is (b − a) sin θ cos θ, where a and b are two of the pressures along the axes. It is zero at every angle only if a = b.", "So the table is −p times the unit table. It turns every arrow into −p times itself, and that is a push straight onto the window, equally large for every slant."],
        sense: `Here the pressure of the water is about ${num(deep * 0.98, 2)} N on each square cm, whichever way you turn.`,
        because: "Take a tiny wedge of water. If the push on one of its three faces were larger for its size than on the others, the wedge would be shot out of its place.",
      };
    },
    (r) => {
      const [bar, lines] = r.pick([["A polished strip of soft steel", "fine lines"], ["A steel bar with a thin coat of whitewash", "lines of flaked whitewash"], ["A flat bar of soft iron", "fine dull lines"]] as const);
      return {
        question: `${bar} is pulled along its length until it begins to give way. On its surface ${lines} appear. Which way do they run?`,
        right: ["At about 45° to the length, where it slides most", "Soft metal gives way by sliding. In a straight pull the sliding is largest on cuts at 45°, half as large as the pull."],
        wrong: [["Straight across, where the pull is largest", "There the faces are only pulled apart, and nothing slides. Soft metal does not mind that as much.", "straight-cut-only"], ["Along the length, in the direction of the pull", "On a cut along the length there is no force at all.", "straight-cut-only"]],
        solution: ["On a cut that faces θ away from the length, the sliding is S sin θ cos θ.", "At 0° and at 90° this is zero. It is largest at 45°, where it is S / 2.", "Soft metal gives way where the sliding is largest, so the lines run at about 45°."],
        sense: "Nobody pulled at a slant. The slant was hidden in the straight pull.",
        because: "Turn the axes by 45°. The table with one single pull S becomes one with S/2 in all four places, and the entries beside the diagonal are the sliding.",
      };
    },
  ],
  3: [
    (r) => {
      const [thing, how] = r.pick([["a stick of chalk", "breaks where it is pulled apart most"], ["a dry stick of clay", "breaks where it is pulled apart most"], ["the shin bone of a skier whose boot is caught", "breaks where it is pulled apart most"], ["a rod of soft copper", "gives way where the faces slide most"], ["a rod of soft lead", "gives way where the faces slide most"]] as const), soft = how.includes("slide");
      return {
        question: `A twist is put on ${thing} until it breaks. It ${how}. Where does the break run?`,
        right: soft ? ["Straight across, like a cut", "A twist gives its largest sliding on cuts straight across. That is just where soft metal gives way."] : ["In a spiral, at about 45°", "Turn the axes by 45°, and the sliding of the twist becomes a pull along one line and a squeeze along the other."],
        wrong: soft ? [["In a spiral, at about 45°", "There it is pulled apart most, and that is how chalk breaks. Soft metal stands a pull better than sliding.", "other-line"], ["At 45°, but flat, as when it is pulled", "In a straight pull the largest sliding is at 45°. In a twist the largest sliding is already there on the straight cut.", "straight-cut-only"]] : [["Straight across, like a cut", "There the faces only slide past each other, and this stuff minds a pull much more.", "straight-cut-only"], ["Along its length, like a split", "On this cut as well the twist gives only sliding.", "straight-cut-only"]],
        solution: ["On a cut straight across, a twist gives only sliding, T, and no pull.", "In axes turned by 45° the same table has a pull T along one slant and a squeeze T along the other, with no sliding at all.", soft ? "Soft metal gives way where the sliding is largest. That is the cut straight across." : "This stuff breaks where it is pulled apart most. That is the cut at 45°, and around a stick a slanted line is a spiral."],
        sense: "Break some chalk and twist some soft wire, and look at both ends. It costs next to nothing.",
        because: soft ? "Draw small squares on the rod and twist it. The squares become slanted, which shows sliding along the lines that go around and along, and the rod gives way along the shorter of these." : "Draw small squares on the stick and twist it. One diagonal of each square gets longer and the other shorter. The stuff tears across the longer one.",
      };
    },
  ],
});

const cuts: Idea = {
  id: "cuts", name: "Forces on a cut", concept: true,
  spot: "Something is pulled, twisted, glued or pressed, and you look at a cut through it: how much pulls the faces apart, how much slides them.",
  teach: [
    "Put your palms together and press. That is a force straight onto the cut between them. Now rub one palm along the other. That is a force along the cut. Every force on a cut is a mixture of these two, and to say which you need two directions: where the force points, and which way the cut faces. Hence the two letters of S.",
    "Now take a sausage that is pulled lengthwise, and slice it at a slant. Two things have changed against a straight slice. The slice is larger, by 1/cos θ, so on each square millimeter there is less force. And this force, which still points along the sausage, no longer stands straight on the slice. The share straight out is S cos² θ, the share along the slice is S sin θ cos θ.",
    "At 30° that is 0.75 S and 0.43 S. At 45° both are 0.5 S, and there the sliding is at its largest. So whatever breaks by sliding gives way at 45° though it was pulled straight.",
    "A twist is the same story, only turned. On the straight cut there is nothing but sliding, and at 45° nothing but a pull or a squeeze of the same size.",
  ],
  see: {
    demo: { plot: "slantcut" },
    guess: "Pull with 100 N on each square mm. At a slant of 30°, is there more pulling apart or more sliding? And at 60°, will the sliding be larger or smaller than at 30°?",
    saw: "At 30° there are 75 N of pulling apart and 43.3 N of sliding. At 60° the pulling is down to 25 N, and the sliding is again 43.3 N. It rises to 50 N at 45° and then falls the same way, for sine and cosine only change places.",
  },
  plan: ["Say which way the force points and which way the cut faces. First letter, second letter.", "For a slanted cut take the arrow straight out of it, (cos θ, sin θ), and put it into the table. Out comes the force on each square meter.", "Split that force: the share along the arrow pulls apart, the share along the cut slides.", "Ask what the material minds more, pull or sliding, and find the cut where this is largest."],
  say: {
    ask: "You pull a bar perfectly straight. How can anything inside it slide?",
    points: ["On a slanted cut the force still points along the bar", "So it has a share along the cut", "This share is largest at 45°, half of the pull per area", "Soft metals give way there"],
    model: "Imagine a slanted cut through the bar. The force across it still points along the bar, so it is not square to the cut. A part of it pulls the two faces apart, and the rest drives one face along the other. At 45 degrees that sliding part is largest, half of the pull on each square millimeter. Soft metals cannot stand sliding, so they give way there, at a slant, though I pulled straight.",
  },
  step: "A pulled bar, cut at a slant",
  before: { lesson: "vectors", what: "how to find the part of an arrow along a line that lies at a slant" },
  make: (r, level): Made | null => (r.chance(level === 1 ? 0.4 : 0.3) ? cutCases(r, level) : cutNumbers(r, level)),
};

function cutNumbers(r: Random, level: Level): Made | null {
  const at = r.pick([10, 15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70]);
  if (level === 1) {
    const [thing, cut, loads] = r.pick([["A wooden beam", "It has a slanted glue joint", [4, 5, 6, 8, 10, 12]], ["A steel bar", "It has a slanted weld", [50, 60, 80, 100, 120, 150, 200]], ["A plastic strip", "It has a slanted seam", [5, 6, 8, 10, 15, 20]], ["A bar of soft copper", "Imagine a slanted cut through it", [10, 15, 20, 30, 40]]] as const), S = r.pick(loads);
    const slide = r.chance(0.5), value = slide ? S * sin(at) * cos(at) : S * cos(at) ** 2, other = slide ? S * cos(at) ** 2 : S * sin(at) * cos(at);
    return {
      question: `${thing} is pulled along its length with ${S} N on each square mm. ${cut} that faces ${at}° away from the length (0° would be straight across). How large is the force that ${slide ? "slides the faces along each other" : "pulls the faces apart"}, on each square mm of it?`,
      right: { value, why: slide ? `S sin θ cos θ = ${S} × ${num(sin(at))} × ${num(cos(at))} = ${num(value)} N.` : `S cos² θ = ${S} × ${num(cos(at) ** 2)} = ${num(value)} N.` },
      wrong: [
        { value: other, why: slide ? "That is the share straight out of the cut, which pulls the faces apart." : "That is the share along the cut, which slides the faces.", mistake: "other-line", work: [slide ? `${S} × ${num(cos(at))}² = ${num(other)} N` : `${S} × ${num(sin(at))} × ${num(cos(at))} = ${num(other)} N`] },
        { value: S * (slide ? sin(at) : cos(at)), why: "You took the share of the force, and forgot that the slanted cut is larger, so that there is less force on each square mm. That brings in one more cosine.", mistake: "only-once", work: [`${S} × ${num(slide ? sin(at) : cos(at))} = ${num(S * (slide ? sin(at) : cos(at)))} N`] },
        { value: S * sin(at) ** 2, why: "Test it with 0°, straight across. There nothing slides and the whole pull is on the cut.", mistake: "other-line", work: [`${S} × ${num(sin(at))}² = ${num(S * sin(at) ** 2)} N`] },
      ],
      typed: { unit: "N/mm²", hint: "Two steps: the force is spread over a larger cut, and only a share of it points where you need it." },
      solution: [`The cut is larger than a straight one by 1 / cos ${at}°. So on each square mm of it there are ${S} × ${num(cos(at), 4)} = ${num(S * cos(at), 4)} N, still along the length.`, slide ? `The share of this force along the cut is sin ${at}° = ${num(sin(at), 4)} of it.` : `The share of this force straight out of the cut is cos ${at}° = ${num(cos(at), 4)} of it.`, `${num(S * cos(at), 4)} × ${num(slide ? sin(at) : cos(at), 4)} = ${num(value)} N on each square mm.`],
      sense: slide ? `Never more than half of the pull, ${S / 2} N, and that much only at 45°.` : `Less than the ${S} N on a straight cut. This is why slanted joints hold better.`,
      proof: () => { const area1 = 7, force = S * area1, big = area1 / cos(at), out = [cos(at), sin(at)], f = [force / big, 0]; const pull = f[0] * out[0] + f[1] * out[1]; return slide ? Math.sqrt(f[0] ** 2 + f[1] ** 2 - pull ** 2) : pull; },
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const [metal, limit] = r.pick([["pure aluminum", 15], ["soft copper", 25], ["soft iron", 60], ["mild steel", 125], ["pure lead", 6], ["pure tin", 8], ["soft brass", 50], ["annealed silver", 20]] as const), wide = r.pick([3, 4, 5, 6, 8, 10, 12]), thick = r.pick([0.5, 1, 1.5, 2]), cut = wide * thick, value = 2 * limit * cut;
      return {
        question: `${capital(metal)} starts to give way when the sliding stress on any cut reaches ${limit} N on each square mm. A strip of it is ${wide} mm wide and ${thick} mm thick. With how many newtons can you pull it before it gives way?`,
        right: { value, why: `The worst cut is at 45°, where the sliding is half of the pull. So the pull may be ${2 * limit} N on each of the ${cut} square mm: ${num(value)} N.` },
        wrong: [
          { value: limit * cut, why: "You took the sliding for the pull. On the worst cut only half of the pull goes into sliding, so you can pull twice as hard.", mistake: "lost-half", work: [`${limit} × ${cut} = ${num(limit * cut)} N`] },
          { value: (limit * cut) / Math.SQRT1_2, why: "At 45° both the larger area and the share along the cut count, 0.707 each. Together that is one half.", mistake: "only-once", work: [`${limit} / 0.707 × ${cut} = ${num((limit * cut) / Math.SQRT1_2)} N`] },
          { value: 2 * limit, why: `That is the pull on one square mm. The strip has ${cut} of them.`, mistake: "other-question", work: [`2 × ${limit} = ${2 * limit} N on each square mm`] },
        ],
        typed: { unit: "N", hint: "On which slanted cut is the sliding largest, and how large is it there? Then count the square millimeters." },
        solution: ["On a cut that faces θ away from the length the sliding is S sin θ cos θ. It is largest at 45°, where it is S / 2.", `It gives way when S / 2 reaches ${limit} N, so when S is ${2 * limit} N on each square mm.`, `The strip has ${wide} × ${thick} = ${cut} square mm: ${2 * limit} × ${cut} = ${num(value)} N.`],
        sense: `That is the weight of about ${num(value / 9.8, 2)} kg.`,
        proof: () => { let worst = 0; for (let t = 0; t <= 90; t += 0.01) worst = Math.max(worst, sin(t) * cos(t)); return (limit / worst) * cut; },
      };
    }
    const xx = r.int(2, 9) * 10, yy = r.not(-5, 8, [0]) * 10, xy = r.not(-4, 4, [0]) * 10, along = r.pick(["x", "y"] as const), [m, n] = along === "x" ? [xx, xy] : [xy, yy], value = m * cos(at) + n * sin(at);
    if (Math.abs(value) < 5) return null;
    const other = along === "x" ? xy * cos(at) + yy * sin(at) : xx * cos(at) + xy * sin(at);
    return {
      question: `At one place in a loaded plate the stress table has the rows ${row(xx, xy)} and ${row(xy, yy)}, in N on each square mm. A cut there faces ${at}° away from x, toward y. How large is the part of the force along ${along}, on each square mm of this cut?`,
      right: { value, why: `The cut faces along the arrow (cos ${at}°, sin ${at}°) = (${num(cos(at), 4)}, ${num(sin(at), 4)}). The ${along === "x" ? "first" : "second"} row gives ${br(m)} × ${num(cos(at), 4)} + ${br(n)} × ${num(sin(at), 4)} = ${num(value)} N.` },
      wrong: [
        { value: m * sin(at) + n * cos(at), why: "Cosine and sine have changed places. A cut at 0° faces along x, and then only the first entry of the row counts.", mistake: "other-line", work: [`${br(m)} × ${num(sin(at), 4)} + ${br(n)} × ${num(cos(at), 4)} = ${num(m * sin(at) + n * cos(at))}`] },
        { value: along === "x" ? xx * cos(at) : yy * sin(at), why: "You left out the entry beside the diagonal. It belongs to the same row.", mistake: "diagonal-only", work: [`${along === "x" ? `${br(xx)} × ${num(cos(at), 4)}` : `${br(yy)} × ${num(sin(at), 4)}`} = ${num(along === "x" ? xx * cos(at) : yy * sin(at))}`] },
        { value: other, why: `That is the part along ${along === "x" ? "y" : "x"}. For the force along ${along} take the row of ${along}.`, mistake: "mixed-letters", work: [`${num(other)} N along ${along === "x" ? "y" : "x"}`] },
      ],
      typed: { unit: "N/mm²", hint: `The push here is the arrow straight out of the cut, with the parts cos ${at}° and sin ${at}°. Which row gives the force along ${along}?` },
      solution: [`The arrow straight out of the cut has the parts cos ${at}° = ${num(cos(at), 4)} along x and sin ${at}° = ${num(sin(at), 4)} along y.`, `The force along ${along} comes from the row of ${along}: ${row(m, n)}.`, `${br(m)} × ${num(cos(at), 4)} + ${br(n)} × ${num(sin(at), 4)} = ${num(m * cos(at), 4)} ${plus(n * sin(at), 4)} = ${num(value)} N on each square mm.`],
      sense: "It works just like the answer of a crystal: put in the way the cut faces, and out comes the force.",
      // Another way: a small wedge must be in balance. Add up the forces on its two straight faces.
      proof: () => { const slanted = 3, upright = slanted * cos(at), level2 = slanted * sin(at); return (m * upright + n * level2) / slanted; },
    };
  }
  const [c3, s3, len] = r.pick([[4, 3, 5], [3, 4, 5], [12, 5, 13], [5, 12, 13], [1, 1, Math.SQRT2], [2, 1, Math.sqrt(5)], [1, 2, Math.sqrt(5)]] as const);
  if (r.chance(0.5)) {
    // The table of a shaft that is pulled and twisted, built backward from its two principal pulls.
    const k = r.pick([2, 3]), T = k === 2 ? r.int(1, 6) * 10 : r.pick([15, 30, 45, 60]), pull = T * k, press = T / k, S0 = pull - press;
    return {
      question: `The surface of a drive shaft is pulled along its length with ${num(S0)} N on each square mm, and a twist adds a sliding of ${T} N. So the table there has the rows ${row(S0, T)} and ${row(T, 0)}. On one slanted cut there is no sliding at all. It faces 1 toward y for each ${k} along x. How large is the pull on this cut, on each square mm?`,
      right: { value: pull, why: `Put the arrow (${k}, 1) into the table: (${num(S0 * k + T)}, ${num(T * k)}), which is ${pull} times the arrow. So the pull is ${pull} N on each square mm.` },
      wrong: [
        { value: S0, why: "That is the pull on the straight cut. The twist adds to it on a slant.", mistake: "straight-cut-only", work: [`Straight across: ${num(S0)} N`] },
        { value: S0 + T, why: "These two numbers belong to the straight cut. On a slanted one they do not add up like this. Put the arrow straight out of the cut into the table.", mistake: "table-is-thing", work: [`${num(S0)} + ${T} = ${num(S0 + T)} N`] },
        { value: pull * Math.sqrt(k * k + 1), why: `That is the force for an arrow of the length ${num(Math.sqrt(k * k + 1))}. The arrow out of the cut must have the length 1.`, mistake: "other-question", work: [`√(${num(S0 * k + T)}² + ${num(T * k)}²) = ${num(pull * Math.sqrt(k * k + 1))}`] },
      ],
      typed: { unit: "N/mm²", hint: `Put the arrow (${k}, 1) into the table. Without sliding, the force must be a multiple of this arrow.` },
      solution: [`Take the arrow (${k}, 1), straight out of the cut. First row: ${num(S0)} × ${k} + ${T} × 1 = ${num(S0 * k + T)}. Second row: ${T} × ${k} + 0 × 1 = ${T * k}.`, `The force has the parts ${num(S0 * k + T)} and ${T * k}, and that is ${pull} times ${k} and ${pull} times 1. So it points straight out of the cut: only pull, no sliding.`, `For an arrow of length 1 the force is ${pull} N on each square mm.`],
      sense: `More than the ${num(S0)} N on the straight cut. Square to this one lies another cut without sliding. There the faces are pressed with ${num(press)} N, for ${pull} − ${num(press)} = ${num(S0)}.`,
      proof: () => { let most = 0; for (let t = 0; t < 180; t += 0.02) most = Math.max(most, S0 * cos(t) ** 2 + 2 * T * sin(t) * cos(t)); return most; },
    };
  }
  const xx = r.int(1, 8) * 10, yy = r.int(-4, 8) * 10, xy = r.not(-4, 4, [0]) * 10, [C, Q] = [c3 / len, s3 / len], Fx = xx * C + xy * Q, Fy = xy * C + yy * Q, pull = Fx * C + Fy * Q, slide = Math.abs(Fy * C - Fx * Q), want = r.chance(0.5), value = want ? pull : slide;
  if (value < 4 || pull < 2) return null;
  return {
    question: `The stress table at one place of a machine part has the rows ${row(xx, xy)} and ${row(xy, yy)}, in N on each square mm. A crack there lies so that the arrow straight out of it goes ${s3} toward y for each ${c3} along x. How large is the force that ${want ? "pulls the crack open" : "slides its two sides along each other"}, on each square mm?`,
    right: { value, why: `On the crack the force has the parts ${num(Fx, 4)} and ${num(Fy, 4)}. Its share ${want ? "straight out of the crack" : "along the crack"} is ${num(value)} N.` },
    wrong: [
      { value: want ? slide : pull, why: want ? "That is the share along the crack. It slides the sides, it does not open them." : "That is the share straight out of the crack, which opens it.", mistake: "other-line", work: [`The other share: ${num(want ? slide : pull)} N`] },
      { value: Math.hypot(Fx, Fy), why: "That is the whole force on the crack. Only a share of it points the way you were asked for.", mistake: "other-question", work: [`√(${num(Math.abs(Fx), 4)}² + ${num(Math.abs(Fy), 4)}²) = ${num(Math.hypot(Fx, Fy))} N`] },
      { value: want ? Math.abs(xx * C * C + yy * Q * Q) : Math.abs((yy - xx) * C * Q), why: "You left out the sliding entry of the table. It gives a part on every slanted cut.", mistake: "diagonal-only", work: [`Without the entry ${num(xy)} it would be ${num(want ? Math.abs(xx * C * C + yy * Q * Q) : Math.abs((yy - xx) * C * Q))} N`] },
    ],
    typed: { unit: "N/mm²", hint: "First make the arrow out of the crack 1 long. Put it into the table, and then split the force that comes out." },
    solution: [`The arrow (${c3}, ${s3}) has the length ${num(len)}. Made 1 long it is (${num(C, 4)}, ${num(Q, 4)}).`, `Put it into the table: ${br(xx)} × ${num(C, 4)} + ${br(xy)} × ${num(Q, 4)} = ${num(Fx, 4)} along x, and ${br(xy)} × ${num(C, 4)} + ${br(yy)} × ${num(Q, 4)} = ${num(Fy, 4)} along y.`, `The share straight out of the crack: ${br(Fx, 4)} × ${num(C, 4)} + ${br(Fy, 4)} × ${num(Q, 4)} = ${num(pull)} N.`, ...(want ? ["That is what pulls it open."] : [`The share along it: ${br(Fy, 4)} × ${num(C, 4)} − ${br(Fx, 4)} × ${num(Q, 4)}, which has the size ${num(slide)} N.`])],
    sense: "A crack grows mainly when it is pulled open, so engineers look for the slant where this share is largest.",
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
        right: pull ? ["They go straight through the sheet and pull along their length", "Along the lines there is a pull. Added up over the sheet it is the whole force."] : ["They are bent aside, run along the sheet, and push across it", "Lines from both sides cannot cross. In the middle they run along the sheet, and there they shove each other away."],
        wrong: [pull ? ["They are bent aside, run along the sheet, and push across it", "That is how it goes between equal poles or equal charges. Here the lines run from one to the other.", "other-line"] : ["They go straight through the sheet and pull along their length", "That is how it goes between opposite ones. Here no line leads from one to the other.", "other-line"], ["They do nothing, it is the air that passes on the force", "It works just as well with all the air pumped away. The stress is in the field.", "space-is-nothing"]],
        solution: ["Draw the lines. They begin on one and end on the other only if the two are opposite.", pull ? "Here they do, so they stand straight on the sheet halfway." : "Here they do not. The lines of both bend away, and on the sheet halfway they run along it.", pull ? "Along the lines the field pulls, so the two are drawn together." : "Across the lines the field pushes, so the two are driven apart."],
        sense: "Stretched rubber bands that shove each other aside: this one picture gives the right direction every time.",
        because: pull ? "Let them come nearer. The space filled with field gets smaller, so there is less energy in it. Things move where energy falls." : "Press them together. The lines are crowded into less space, the field gets stronger and its energy grows. Things move the other way, apart.",
      };
    },
  ],
  2: [
    (r) => {
      const k = r.pick([2, 3, 4, 5, 10]), who = r.pick(["The plates of a capacitor feel the stress of the field between them", "Two magnets stick together, and the field pulls across the place where they touch", "The field inside a strong coil pushes its wires outward"]);
      return {
        question: `${who}. Now the field is made ${k} times as strong. What happens to the force?`,
        right: [`It becomes ${k * k} times as large`, "The stress goes with the square of the field, for the field both makes the charge or current and pulls on it."],
        wrong: [[`It becomes ${k} times as large`, `There is ${k} times as much charge or current, that is true. But each bit of it is also pushed ${k} times as hard.`, "only-once"], ["It stays the same, since there is still nothing in that space that could push harder", "The field is what holds the stress. More of it means more pull and push.", "space-is-nothing"]],
        solution: ["The stress is ½ ε₀ E² for an electric field and B²/(2 μ₀) for a magnetic one.", `With ${k} times the field the square is ${k} × ${k} = ${k * k} times as large.`, "The area has not changed, so the force grows by the same factor."],
        sense: "This is why strong magnets are so dangerous to fingers, and why the coils of the strongest ones burst.",
        because: `Think of energy. The energy in the space goes with the square of the field too, and moving the plates or magnets by a millimeter changes it by ${k * k} times as much as before.`,
      };
    },
  ],
  3: [
    (r) => {
      const f = r.pick(["electric", "magnetic"]);
      return {
        question: `A flat sheet in empty space is turned in ${f === "electric" ? "an electric" : "a magnetic"} field. First the lines go straight through it, in the end they run along it. How does the size of the force on each square meter change?`,
        right: ["It does not change, only its direction does", "At every slant it has the same size. It swings from a pull straight out, over a force along the sheet, to a push straight in."],
        wrong: [["It falls to zero, since in the end no lines go through", "The number of lines through the sheet does fall to zero. But the lines that run along it push across their length, just as hard as they pull along it.", "other-question"], ["It is largest at 45° and smaller on both sides", "The part along the sheet is largest there. But then the part straight out is zero, and both together stay the same.", "other-question"]],
        solution: ["With the lines at the angle θ to the arrow out of the sheet, the part straight out is u cos 2θ and the part along the sheet is u sin 2θ. Here u is the energy in each cubic meter.", "Square them, add them, and take the root: u, whatever θ is.", "So only the direction changes. At 0° it is a pull straight out, at 45° it lies in the sheet, at 90° it is a push straight in."],
        sense: "In a bar that is pulled it is different. On a cut along its length there is no force at all.",
        because: "The table is a pull u along the lines and −u across them. Send in an arrow of length 1, split it into its two parts, and one of them only changes its sign. That does not change the length of what comes out.",
      };
    },
  ],
});

const field: Idea = {
  id: "field", name: "Field lines that pull and push", concept: true,
  spot: "Magnets, charged plates or coils pull and push through empty space, or a sheet lies in a field and you are asked for the force on it.",
  teach: [
    "Think of the rope in a tug of war, and of people who stand shoulder to shoulder in a full bus. Along the rope there is a pull, from shoulder to shoulder a push. A field does both at the same time: along its lines it pulls like the rope, and from line to line it pushes like the shoulders. Both are equally strong, ½ ε₀ E² on each square meter, or B²/(2 μ₀) for magnets.",
    "How large is that? With 1 tesla it is 400,000 newtons on each square meter, or 40 newtons on each square centimeter. So a strong magnet not much larger than a thumbnail can hold five kilograms.",
    "The square comes from two jobs. A stronger field needs more charge or current, and it also pulls harder on each bit of it. The half comes from the skin where the field ends: outside it is full, inside it is zero, and the charges feel the average.",
    "On a sheet at a slant both are at work, the pull along and the push across. Straight out of the sheet they partly cancel. At 45° they cancel completely, and all that is left lies in the sheet.",
  ],
  see: {
    demo: { plot: "twosheets" },
    guess: "Set the left sheet to 1 and the right one to −1, like the plates of a capacitor. Where is there a field, and on which side is each sheet pulled? Then set both to 1. What changes?",
    saw: "First the field is 1 between the sheets and 0 outside. So each sheet is pulled only from the inside, and the two are drawn together. The charge sits where the field jumps from 0 to 1, and feels ½ on average. With 1 and 1 the field is 0 between them and has the size 1 outside, so each sheet is pulled outward. That is how equal charges part.",
  },
  plan: ["Find the field where you cut, and the angle between the lines and the arrow straight out of the sheet.", "Lines straight through: a pull of ½ ε₀ E² or B²/(2 μ₀) on each square meter. Lines along the sheet: a push of the same size.", "At a slant θ: straight out cos 2θ of it, along the sheet sin 2θ of it.", "Multiply by the area in square meters.", "For something inside a closed surface add up over all sides: only differences count."],
  say: {
    ask: "How can a magnet pull on a nail through empty space, when nothing touches it?",
    points: ["The field fills the space between them", "It carries energy and momentum, so it can hand over a force", "Along its lines it pulls, with B²/(2 μ₀) on each square meter", "It works without any air"],
    model: "The space between them is not nothing, for the field is in it. The field holds energy and can carry momentum, and handing over momentum in each second is what a force is. Along the lines there is a pull, like in a stretched band. The lines run from the magnet into the nail, so the nail is drawn along them. You can pump out all the air and it still works.",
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
        question: `${thing}. Where they touch, the field goes straight through, with ${B} tesla on an area of ${A} square cm. How hard do they pull on each other? (μ₀ = 1.257 × 10⁻⁶)`,
        right: { value, why: `The pull is B²/(2 μ₀) = ${num(u)} N on each square meter, and ${A} cm² are ${num(A / 1e4)} m². That makes ${num(value)} N.` },
        wrong: [
          { value: 2 * value, why: "The half is missing. In the skin where the field ends, the currents feel only half of it on average.", mistake: "lost-half", work: [`B² / μ₀ × area = ${num(2 * value)} N`] },
          { value: value / B, why: "The field has to be squared. It has two jobs: it is made by the currents, and it pushes on them.", mistake: "only-once", work: [`${B} / (2 μ₀) × area = ${num(value / B)} N`] },
          { value: u, why: `That is the pull on a whole square meter. Here there are only ${A} square centimeters.`, mistake: "other-question", work: [`${B}² / (2 × 1.257 × 10⁻⁶) = ${num(u)} N on each square meter`] },
        ],
        typed: { unit: "N", hint: "Along the lines the pull on each square meter is B²/(2 μ₀). One square centimeter is a ten-thousandth of a square meter." },
        solution: [`The lines go straight through, so they pull with B²/(2 μ₀) on each square meter: ${num(B * B)} / (2.513 × 10⁻⁶) = ${num(u, 4)} N/m².`, `The area is ${A} cm² = ${num(A / 1e4)} m².`, `${num(u, 4)} × ${num(A / 1e4)} = ${num(value)} N.`],
        sense: `Enough to hold about ${num(value / 9.8, 2)} kg. With a gap in between the field would be weaker, and the force much less.`,
        // Another way: pull them apart by a tiny gap and see how much field energy is needed to fill it.
        proof: () => { const gap = 1e-6, energyIn = (d: number) => ((B * B) / (2 * MU0)) * (A / 1e4) * d; return (energyIn(2 * gap) - energyIn(gap)) / gap; },
      };
    }
    const E = r.pick([0.2, 0.3, 0.5, 0.8, 1.5, 2, 2.5]), A = r.pick([0.01, 0.02, 0.04, 0.05, 0.1, 0.2, 0.5]), u = (EPSILON * (E * 1e6) ** 2) / 2, value = u * A;
    return {
      question: `Two metal plates of ${A} m² carry opposite charges. In the narrow gap between them the field is ${E} million volts per meter. With how many newtons does one plate pull the other? (ε₀ = 8.854 × 10⁻¹²)`,
      right: { value, why: `½ ε₀ E² = ${num(u)} N on each square meter, times ${A} m² is ${num(value)} N.` },
      wrong: [
        { value: 2 * value, why: "The half is missing. In front of the charge is the full field, behind it, in the metal, there is none. On average the charge feels half.", mistake: "lost-half", work: [`ε₀ E² × ${A} = ${num(2 * value)} N`] },
        { value: value / E, why: "The field counts twice: it tells how much charge is on the plate, and how hard each charge is pulled.", mistake: "only-once", work: [`½ × 8.854 × 10⁻¹² × ${E} × 10¹² × ${A} = ${num(value / E)} N`] },
        { value: u, why: `That is the pull on one square meter. The plates have ${A} of them.`, mistake: "other-question", work: [`½ × 8.854 × 10⁻¹² × (${num(E * 1e6)})² = ${num(u)}`] },
      ],
      typed: { unit: "N", hint: "Along the lines the pull on each square meter is ½ ε₀ E². Mind that a million squared is 10¹²." },
      solution: [`The lines go straight from plate to plate and pull along their length, with ½ ε₀ E² on each square meter.`, `E² = (${E} × 10⁶)² = ${num(E * E)} × 10¹², so ½ × 8.854 × 10⁻¹² × ${num(E * E)} × 10¹² = ${num(u)} N/m².`, `Times ${A} m² that is ${num(value)} N.`],
      sense: `The weight of about ${num((value / 9.8) * 1000, 2)} g. More than 3 million volts per meter the air cannot stand, so electric pulls on plates stay small. Magnets do far better.`,
      proof: () => { const charge = EPSILON * E * 1e6 * A, layers = 1000; let force = 0; for (let i = 0; i < layers; i++) force += (charge / layers) * E * 1e6 * ((i + 0.5) / layers); return force; },
    };
  }
  if (level === 2) {
    if (r.chance(0.45)) {
      const M = r.pick([2, 5, 10, 20, 50, 100, 200, 500, 1000]), A = r.pick([2, 5, 10, 20, 50, 100, 200, 400]), F = M * 9.8, value = Math.sqrt((2 * MU0 * F) / (A / 1e4));
      if (value > 1.7 || value < 0.1) return null;
      return {
        question: `An electromagnet has to hold an iron load of ${num(M)} kg. The field goes straight through the ${A} square cm where they touch. How many tesla are needed at least? (Take 9.8 N for each kilogram, and μ₀ = 1.257 × 10⁻⁶.)`,
        right: { value, why: `${num(F)} N on ${num(A / 1e4)} m² is ${num(F / (A / 1e4))} N/m². From B²/(2 μ₀) = that comes B = ${num(value)} tesla.` },
        wrong: [
          { value: value / Math.SQRT2, why: "The half is missing in the pull. So the field came out too weak, and the load would fall.", mistake: "lost-half", work: [`B² / μ₀ = ${num(F / (A / 1e4))}`, `B = ${num(value / Math.SQRT2)}`] },
          { value: value * value, why: "That is B². The field counts twice in the pull, so take the root.", mistake: "only-once", work: [`2 × 1.257 × 10⁻⁶ × ${num(F / (A / 1e4))} = ${num(value * value)}`] },
          { value: value / Math.sqrt(9.8), why: "You put the kilograms in place of the force. Each kilogram pulls with 9.8 N.", mistake: "other-question", work: [`${num(M)} kg on ${num(A / 1e4)} m² gives ${num(M / (A / 1e4))}`, `B = ${num(value / Math.sqrt(9.8))}`] },
        ],
        typed: { unit: "T", hint: "How much force is that on each square meter? Set it equal to B²/(2 μ₀) and solve for B." },
        solution: [`The load weighs ${num(M)} × 9.8 = ${num(F)} N. On ${num(A / 1e4)} m² that is ${num(F / (A / 1e4))} N on each square meter.`, `This has to be B²/(2 μ₀), so B² = 2 × 1.257 × 10⁻⁶ × ${num(F / (A / 1e4))} = ${num(value * value)}.`, `The root is ${num(value)} tesla.`],
        sense: "Iron can carry up to about 2 tesla, so that can be done. In practice one takes more, since a thin layer of dirt already weakens the field.",
        proof: () => solve((B) => ((B * B) / (2 * MU0)) * (A / 1e4) - F, 0, 10),
      };
    }
    const E = r.pick([0.5, 0.8, 1, 1.5, 2]), at = r.pick([10, 15, 20, 25, 30, 35, 50, 55, 60, 65, 70, 75]), u = (EPSILON * (E * 1e6) ** 2) / 2, out = r.chance(0.5), value = out ? u * cos(2 * at) : u * sin(2 * at), partOut = u * 2 * cos(at) ** 2;
    if (Math.abs(value) < 0.05 * u) return null;
    return {
      question: `Imagine a flat sheet in an electric field of ${E} million volts per meter. The lines make an angle of ${at}° with the arrow straight out of the sheet. How large is the part of the force on each square meter that points ${out ? "straight out of the sheet? (A push into it counts as minus.)" : "along the sheet?"} (ε₀ = 8.854 × 10⁻¹²)`,
      right: { value, why: out ? `ε₀ (E_x E_x − ½ E²) = ε₀ E² (cos² ${at}° − ½) = ${num(2 * u)} × ${br(cos(at) ** 2 - 0.5)} = ${num(value)} N/m².` : `ε₀ E_y E_x = ε₀ E² sin ${at}° cos ${at}° = ${num(2 * u)} × ${num(sin(at) * cos(at))} = ${num(value)} N/m².` },
      wrong: out ? [
        { value: partOut, why: "That is only the first piece of the table, E_x E_x. The piece −½ E² belongs to every entry on the diagonal.", mistake: "diagonal-only", work: [`${num(2 * u)} × ${num(cos(at) ** 2)} = ${num(partOut)} N/m²`] },
        { value: u, why: "That is the pull when the lines go straight through. Here they are at a slant.", mistake: "straight-cut-only", work: [`½ ε₀ E² = ${num(u)} N/m²`] },
        { value: u * sin(2 * at), why: "That is the part along the sheet.", mistake: "other-line", work: [`${num(2 * u)} × ${num(sin(at))} × ${num(cos(at))} = ${num(u * sin(2 * at))} N/m²`] },
      ] : [
        { value: u * cos(2 * at), why: "That is the part straight out of the sheet.", mistake: "other-line", work: [`${num(2 * u)} × (${num(cos(at) ** 2)} − ½) = ${num(u * cos(2 * at))} N/m²`] },
        { value: value / 2, why: "You kept the ½ from the pull along the lines. In the entries beside the diagonal the second piece is zero, and ε₀ E_y E_x stands alone.", mistake: "lost-half", work: [`½ × ${num(2 * u)} × ${num(sin(at) * cos(at))} = ${num(value / 2)} N/m²`] },
        { value: 2 * u * sin(at), why: "One share is missing. The table takes the part of E along the sheet times the part straight through it.", mistake: "only-once", work: [`${num(2 * u)} × ${num(sin(at))} = ${num(2 * u * sin(at))} N/m²`] },
      ],
      typed: { unit: "N/m²", hint: "Lay x straight out of the sheet. Then E_x = E cos θ and E_y = E sin θ. Use S_ij = ε₀ (E_i E_j − ½ δ_ij E²)." },
      solution: [`Lay x straight out of the sheet. Then E_x = E × ${num(cos(at))} and E_y = E × ${num(sin(at))}. And ε₀ E² = ${num(2 * u)} N/m².`, out ? `Straight out is S_xx. Both letters are the same, so δ = 1: ε₀ E² (${num(cos(at) ** 2)} − ½).` : `Along the sheet is S_yx. The letters differ, so δ = 0: ε₀ E² × ${num(sin(at))} × ${num(cos(at))}.`, `That is ${num(value)} N on each square meter.`],
      sense: out ? (value > 0 ? "Above zero: below 45° the pull along the lines wins." : "Below zero: beyond 45° the push across the lines wins.") : `It is largest at 45°, where it is ${num(u)} N/m². There the part straight out is zero.`,
      // Another way: along the lines the pull is u, across them it is −u. Split the arrow out of the sheet into these two.
      proof: () => { const along = u * cos(at), across = -u * -sin(at); const Fx = along * cos(at) - across * sin(at), Fy = along * sin(at) + across * cos(at); return out ? Fx : Fy; },
    };
  }
  if (r.chance(0.4)) {
    const at = r.int(3, 17) * 5, value = 2 * at, f = r.pick(["electric", "magnetic"]), where = r.pick(f === "electric" ? ["in the empty space between two plates", "near a charged ball", "beside a charged wire"] : ["near a wire that carries a current", "beside a long coil", "between two magnets"]);
    if (value === 90 || Math.abs(at - 60) < 1) return null;
    return {
      question: `Somewhere ${where} the lines of ${f === "electric" ? "an electric" : "a magnetic"} field make an angle of ${at}° with the arrow straight out of a flat sheet. The field on the side of the arrow acts on the sheet with a force. How many degrees does this force lie away from the arrow?`,
      right: { value, why: `Straight out it has u cos 2θ, along the sheet u sin 2θ. So it points at twice the angle, 2 × ${at}° = ${value}°.` },
      wrong: [
        { value: at, why: "That is where the lines point. If there were only the pull along them, the force would lie there. But the push across them turns it farther.", mistake: "one-number", work: [`The force along the lines: ${at}°`] },
        { value: 180 - value, why: "The pull along the lines and the push across them have changed their signs.", mistake: "lost-sign", work: [`180 − ${value} = ${180 - value}°`] },
        { value: Math.abs(90 - value), why: "That is the angle to the sheet itself. The question counts from the arrow straight out of it.", mistake: "other-line", work: [`The angle between force and sheet is ${Math.abs(90 - value)}°`] },
      ],
      typed: { unit: "°", hint: "Find the part straight out and the part along the sheet. What is the tangent of the angle between them?" },
      solution: [`Straight out: u (2 cos² θ − 1) = u cos 2θ. Here u is the energy in each cubic meter. With ${at}° that is ${num(cos(value))} u.`, `Along the sheet: 2 u sin θ cos θ = u sin 2θ = ${num(sin(value))} u.`, `An arrow with the parts cos 2θ and sin 2θ points at the angle 2θ = ${value}°.`],
      sense: `Test it. At 0° the force is a pull straight out. At 45° it lies in the sheet, 90° away. At 90° it is a push, at 180°. ${value > 90 ? "Here it already pushes into the sheet." : "Here it still pulls."}`,
      proof: () => { const n = [1, 0], e = [cos(at), sin(at)], dot = n[0] * e[0] + n[1] * e[1], F = [2 * dot * e[0] - n[0], 2 * dot * e[1] - n[1]]; return Math.acos(F[0] / Math.hypot(F[0], F[1])) / rad; },
    };
  }
  const e1 = r.pick([0, 0.2, 0.4, 0.5, 0.8, 1, -0.2, -0.4]), e2 = r.pick([0.6, 1, 1.2, 1.5, 2, 2.4]), k = (EPSILON * 1e12) / 2, value = k * (e2 * e2 - e1 * e1);
  if (e2 - Math.abs(e1) < 0.2) return null;
  return {
    question: `A flat layer of charge lies in a steady field that points along x. On its left the field is ${num(e1)} million volts per meter, on its right ${num(e2)} million. How large is the force on each square meter of the layer? (ε₀ = 8.854 × 10⁻¹²)`,
    right: { value, why: `The field on the right pulls with ½ ε₀ E² to the right, the one on the left ${e1 === 0 ? "does nothing" : "to the left"}. The difference is ½ ε₀ (${num(e2 * e2)} − ${num(e1 * e1)}) × 10¹² = ${num(value)} N/m².` },
    wrong: [
      { value: 2 * value, why: "The half is missing in the stress.", mistake: "lost-half", work: [`ε₀ (${num(e2 * e2)} − ${num(e1 * e1)}) × 10¹² = ${num(2 * value)}`] },
      ...(e1 === 0 ? [] : [{ value: k * (e2 * e2 + e1 * e1), why: "You added the two pulls. But they act on opposite sides of the layer, one to the right and the other to the left.", mistake: "lost-sign", work: [`½ ε₀ (${num(e2 * e2)} + ${num(e1 * e1)}) × 10¹² = ${num(k * (e2 * e2 + e1 * e1))}`] }, { value: k * e2 * e2, why: "That is the pull on the right side alone. The field on the left pulls too, the other way.", mistake: "other-question", work: [`½ ε₀ × ${num(e2 * e2)} × 10¹² = ${num(k * e2 * e2)}`] }]),
      { value: 2 * k * (e2 - e1), why: "The field has to come in twice: its jump gives the charge, and its average pushes the charge.", mistake: "only-once", work: [`ε₀ × ${num(e2 - e1)}, with a field of 1 million`, `${num(2 * k * (e2 - e1))}`] },
    ],
    typed: { unit: "N/m²", hint: "Put a flat box around one square meter of the layer. The field pulls outward on both faces." },
    solution: [`Put a thin box around one square meter of the layer. Only its right and left faces matter.`, `On the right face the field pulls outward, to the right, with ½ ε₀ × (${num(e2)} × 10⁶)² = ${num(k * e2 * e2, 4)} N.`, `On the left face it pulls outward too, and that is to the left: ${num(k * e1 * e1, 4)} N.`, `What is left over is ${num(k * e2 * e2, 4)} − ${num(k * e1 * e1, 4)} = ${num(value)} N, to the right.`],
    sense: `Check it with the old law. By Gauss there are ε₀ × ${num(e2 - e1)} × 10⁶ = ${num(EPSILON * (e2 - e1) * 1e6)} coulombs on the square meter, in an average field of ${num((e1 + e2) / 2)} × 10⁶. That gives ${num(value)} N again.`,
    proof: () => { let force = 0; const slices = 1000, jump = (e2 - e1) * 1e6; for (let i = 0; i < slices; i++) force += ((EPSILON * jump) / slices) * (e1 * 1e6 + (jump * (i + 0.5)) / slices); return force; },
  };
}

const countCases = fromCases({
  1: [
    (r) => {
      const [what, why, from] = r.pick([["the stress at a point inside a bridge", "You need the way the cut faces and the way the force points.", "the way the cut faces, and then the force on it"], ["the turning of a wheel that lies flat on a table", "It goes from one direction toward another, for example from x toward y.", "the direction it turns from, and the one it turns to"], ["how a field moves the charges in a crystal", "You need the way the field points and the way the answer goes.", "a direction for the field, and one for the answer"], ["how a rubber sheet is stretched and slanted at a point", "You need the line that is drawn on it and the way its end has moved.", "a line on the sheet, and the way its end moves"], ["the inertia of a lopsided body", "You need the axis of the spin and the part of L you ask for.", "a direction for the spin, and one for L"]] as const);
      return {
        question: `How many directions must you name to ask for one entry in the description of ${what}?`,
        right: ["Two, so it is a table", why],
        wrong: [["One, so it is an arrow", `One is not enough. You have to name ${from}.`, "arrow-for-a-pair"], ["None, one plain number says it all", "A plain number is the same, whichever way you look. Here the answer depends on the directions you name.", "one-number"]],
        solution: ["Imagine that you ask someone at the telephone for a single number out of this description. What must you name?", why, "That makes two directions, so each entry has two small letters."],
        sense: "The number of directions is called the rank: 0 for a number, 1 for an arrow, 2 for a table.",
        because: "Turn your axes and watch. A plain number stays, the parts of an arrow change with one cosine each, and here each entry changes with two.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, stored] = r.pick([["polarization of a crystal in an electric field", true], ["stretching of a crystal by a stress", true], ["electric current in a crystal of graphite", false], ["flow of heat through a crystal", false]] as const);
      return {
        question: `The table for the ${thing} can be flipped over its diagonal without changing. What is the reason?`,
        right: stored ? ["Otherwise a loop of pushes would give energy for nothing", "What is put in comes back when the push goes off. In a loop the account has to end at zero, and this makes the crooked entries equal."] : ["The motions of the atoms work equally well backward in time", "Here energy is only used up, so the loop argument says nothing. The reason was found by Onsager in 1931."],
        wrong: [["The shape of the crystal, since its left half is like its right half", "Many crystals have no such halves, and their table can be flipped as well. This rule does not come from the shape.", "anything-goes"], stored ? ["The motions of the atoms work equally well backward in time", "That is true, and it is the reason for currents and heat. Where energy is stored and comes back, energy alone is enough.", "other-question"] : ["Otherwise a loop of pushes would give energy for nothing", "This works only where energy is stored and given back. A current or a flow of heat just uses it up.", "other-question"]],
        solution: ["First ask: does the push store energy that comes back when it is switched off?", stored ? "Here it does, as in a spring. So go around a loop of two pushes and count." : "Here it does not. The energy turns into heat and stays there.", stored ? "If the two crooked entries were different, one way around the loop would pay, again and again." : "So one has to look at the jostling of the atoms. If each motion is as likely as its film run backward, x leads to y just as often as y leads to x."],
        sense: "Both arguments end with six different numbers in place of nine.",
        because: stored ? "Try it with springs: whatever slanted springs you put together, the table of the motion always comes out the same when flipped, since each spring gives back what it took." : "Switch on a magnet, and a current no longer looks right in a film run backward. And just then the table loses this property.",
      };
    },
  ],
  3: [
    (r) => {
      const [n, world] = r.pick([[2, "a flat world with two directions"], [4, "a world with four directions of space"], [5, "a world with five directions of space"]] as const), pairs = (n * (n - 1)) / 2;
      return {
        question: `In our space a twist can be drawn as an arrow. Could physicists do that in ${world}?`,
        right: [`No, a twist there needs ${WORDS10[pairs]} ${pairs === 1 ? "number" : "numbers"}`, `An arrow there has ${WORDS10[n]}. A twist belongs to pairs of directions, and there ${pairs === 1 ? "is one pair" : `are ${pairs} pairs`}. Only with three directions are pairs and directions equally many.`],
        wrong: [[`Yes, with an arrow of ${WORDS10[n]} parts`, "The number of parts of an arrow is the number of directions. A twist has one number for each pair of them.", "arrow-for-a-pair"], ["Yes, since a twist always has an axis", n === 2 ? "In a flat world there is no direction left over for an axis." : "The axis is the one direction that is left over beside a pair. With more than three directions there are several left over.", "arrow-for-a-pair"]],
        solution: ["A twist turns one direction toward another. So count pairs of different directions.", `With ${WORDS10[n]} directions there are ${n} × ${n - 1} / 2 = ${pairs}.`, `An arrow has one part for each direction, ${n} in all. ${pairs} is not ${n}, so the trick fails.`],
        sense: "With three directions there are 3 × 2 / 2 = 3 pairs. This piece of luck gave us the cross product.",
        because: `Write the table for all pairs: the diagonal is zero, and below it stands the opposite of what is above. Above the diagonal of a table with ${n} rows there ${pairs === 1 ? "is 1 place" : `are ${pairs} places`}.`,
      };
    },
  ],
});
const WORDS10 = ["none", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

const count: Idea = {
  id: "count", name: "How many numbers it takes", concept: true,
  spot: "You are asked how many entries a table has, how many of them are really different, or whether something is an arrow or a table.",
  teach: [
    "Think of a box of dominoes. If a stone may have 3 different pictures on its left half and 3 on its right, there are 3 × 3 = 9 kinds. An entry of a table is such a stone, with one letter for the answer and one for the push. A table that joins a stress, with its two letters, to an arrow has three letters, and 3 × 3 × 3 = 27 entries.",
    "Now say that you may turn the stones around, so that xy and yx are the same. Then 6 kinds are left: the 3 doubles xx, yy and zz, and 3 mixed ones. That is a table that can be flipped over its diagonal.",
    "And say that turning a stone around changes its sign. Then the doubles must be zero, since they are equal to minus themselves, and only the 3 mixed ones are left. That is a twist. In our space there happen to be as many pairs as directions, so a twist can be drawn as an arrow. In a flat world there is one pair, and among four directions there are six.",
    "Two tables can be joined by a larger one. If stress and strain have 6 numbers each, 6 × 6 = 36 stiffnesses join them. Energy lets you flip this larger table too: 6 on the diagonal and 15 pairs, 21 in all.",
  ],
  plan: ["Count the letters. Each letter has as many choices as there are directions, and the choices multiply.", "Can two letters be exchanged without a change? Then n directions give n (n + 1) / 2 pairs in place of n × n.", "Does exchanging them change the sign? Then only n (n − 1) / 2 are left.", "Build up large tables from the pairs, and ask again whether the large table can be flipped."],
  say: {
    ask: "Why is a twist not really an arrow, although every book draws it as one?",
    points: ["A twist turns one direction toward another, so it belongs to a pair", "In space there are three pairs and also three directions", "So we may use the direction that is left over as an axis", "In a mirror, or with two or four directions, the trick shows"],
    model: "A twist goes around, from one direction toward another. So it belongs to a pair of directions and not to one. In our space there are three pairs, yz, zx and xy, just as many as directions, and each pair leaves one direction over. We draw the arrow along that one. It is a good trick, but only a trick. In a mirror the arrow turns the wrong way, and in a flat world there is no direction left over at all.",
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
        { value: n ** into + n ** out, why: "Each entry of what goes in is joined with each entry of what comes out. So the two numbers are multiplied.", mistake: "added-choices", work: [`${n ** into} + ${n ** out} = ${n ** into + n ** out}`] },
        { value: n * rank, why: `You gave each letter ${n} choices and added them. But every choice for one letter goes with every choice for the others.`, mistake: "added-choices", work: [`${Array(rank).fill(n).join(" + ")} = ${n * rank}`] },
        { value: n ** (rank - 1), why: "One letter is missing. Count again: those of the push, and those of the answer.", mistake: "other-question", work: [`${rank - 1} ${rank === 2 ? "letter" : "letters"}: ${n ** (rank - 1)}`] },
        { value: n ** (rank + 1), why: "One letter too many. Count again: those of the push, and those of the answer.", mistake: "other-question", work: [`${rank + 1} letters: ${n ** (rank + 1)}`] },
      ],
      typed: { unit: "entries", hint: "How many letters has what goes in, and how many has what comes out? Each letter can be any direction." },
      solution: [`What goes in has ${into === 0 ? "no letter" : into === 1 ? "one letter" : `${WORDS10[into]} letters`}, and what comes out has ${out === 1 ? "one" : "two"}. Together that is ${rank}.`, `Each letter can be any of the ${n} directions, and every choice goes with every other: ${Array(rank).fill(n).join(" × ")} = ${value}.`],
      sense: "In real crystals many of them are equal or zero. But you need a place for each one until you know.",
      proof: () => { let seen = 0; const walk = (left: number) => { if (left === 0) { seen++; return; } for (let i = 0; i < n; i++) walk(left - 1); }; walk(rank); return seen; },
    };
  }
  if (level === 2) {
    const n = r.pick([2, 3, 4, 5, 6]), even = r.chance(0.55), value = even ? (n * (n + 1)) / 2 : (n * (n - 1)) / 2, dirs = `${WORDS10[n]} directions`;
    if (n === 2 && !even) return null;
    const story = even ? r.pick(["the stored energy forbids that the two entries for a pair of directions differ", "the table is the same when it is flipped over its diagonal", "what x does to y is always the same as what y does to x, and so for every pair"]) : r.pick(["swapping the two letters of an entry gives the opposite sign", "the table describes a twist, so each pair changes its sign when it is taken the other way around", "below the diagonal stands minus what is above it"]), thing = even ? r.pick(["A crystal", "A solid under stress", "A spinning body"]) : r.pick(["A twist", "A spin", "The sideways part of a current near a magnet"]);
    return {
      question: `${thing} is described by a table with two letters, in a world with ${dirs}. Of this table you know that ${story}. How many different numbers does it hold at most${even ? "" : ", not counting signs and zeros"}?`,
      right: { value, why: even ? `${n} stand on the diagonal, and the other ${n * n - n} are ${n === 2 ? "one pair" : `${(n * n - n) / 2} pairs`} of equals: ${n} + ${(n * n - n) / 2} = ${value}.` : `The diagonal must be zero, and the other ${n * n - n} are ${value} pairs of opposites.` },
      wrong: [
        { value: n * n, why: "That is the size of the table. But the entries come in pairs that are tied together.", mistake: "anything-goes", work: [`${n} × ${n} = ${n * n}`] },
        { value: even ? (n * (n - 1)) / 2 : (n * (n + 1)) / 2, why: even ? "You counted the pairs beside the diagonal and left out the diagonal itself." : "You counted the diagonal as well. There each letter meets itself, and what is equal to minus itself is zero.", mistake: even ? "other-question" : "lost-sign", work: [even ? `${n * n - n} / 2 = ${(n * (n - 1)) / 2}` : `${(n * (n - 1)) / 2} + ${n} = ${(n * (n + 1)) / 2}`] },
        { value: n, why: even ? "Those are the ones on the diagonal. Beside it there are more." : "An arrow would have that many parts. A twist has one for each pair of directions.", mistake: even ? "diagonal-only" : "arrow-for-a-pair", work: [`One for each direction: ${n}`] },
      ],
      typed: { unit: "numbers", hint: even ? "Count the diagonal, and then half of what is left." : "What can stand on the diagonal, if swapping two equal letters changes the sign? Then take half of the rest." },
      solution: [`The table has ${n} × ${n} = ${n * n} places, and ${n} of them lie on the diagonal.`, even ? `The other ${n * n - n} form ${n === 2 ? "one pair" : `${(n * n - n) / 2} pairs`}, and in each pair the two are equal.` : `On the diagonal both letters are the same. Swapping them changes nothing and must also change the sign, so there is zero.`, even ? `That leaves ${n} + ${(n * n - n) / 2} = ${value} different numbers.` : `The other ${n * n - n} places form ${value} pairs of opposites, with one number for each pair.`],
      sense: even ? "For our three directions it is 6: three sizes, and three angles that tell how the axes lie." : "For our three directions it is 3, just as many as an arrow has. That is why we may draw a twist as an arrow.",
      proof: () => { let seen = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (even ? j >= i : j > i) seen++; return seen; },
    };
  }
  if (r.chance(0.45)) {
    const n = r.pick([2, 3, 4]), s = (n * (n + 1)) / 2, kind = r.int(0, 2), value = kind === 0 ? n * s : kind === 1 ? s * s : (s * (s + 1)) / 2, world = n === 3 ? "our space with three directions" : n === 2 ? "a flat world with two directions" : "a world with four directions";
    const [one, other] = r.pick(kind === 0 ? [["each entry of the stress", "each part of the polarization"], ["each part of an electric field", "each entry of the strain"], ["each part of an electric field", "each entry of the table for the speeds of light"]] : kind === 1 ? [["each entry of the stress", "each entry of the strain"], ["each entry of the stress", "each entry of the table for the speeds of light"]] : [["each entry of the stress", "each entry of the strain"]]);
    return {
      question: `In ${world}, a table joins ${one} to ${other} in a crystal without any symmetry. ${kind === 0 ? `Of these two, the table with two letters can be flipped over its diagonal.` : "Both of these can be flipped over their diagonals."}${kind === 1 ? " Nothing is said about the energy." : kind === 2 ? " And because of the stored energy, the large table that joins them can be flipped too." : ""} How many of the numbers that join them can be different?`,
      right: { value, why: kind === 0 ? `The one with two letters has ${s} different entries, the arrow has ${n} parts: ${s} × ${n} = ${value}.` : kind === 1 ? `Each of the two has ${s} different entries: ${s} × ${s} = ${value}.` : `The table has ${s} rows and ${s} columns. ${s} stand on its diagonal and ${(s * s - s) / 2} pairs beside it: ${value}.` },
      wrong: [
        { value: kind === 0 ? n ** 3 : n ** 4, why: "That is before any symmetry. A table that can be flipped has pairs of equal entries, so many of these are the same.", mistake: "anything-goes", work: [kind === 0 ? `${n} × ${n} × ${n} = ${n ** 3}` : `${n} × ${n} × ${n} × ${n} = ${n ** 4}`] },
        ...(kind === 2 ? [{ value: s * s, why: "You have used that each of the two can be flipped. The energy ties the large table together as well.", mistake: "other-question", work: [`${s} × ${s} = ${s * s}`] }, { value: (s * (s - 1)) / 2, why: "Those are the pairs beside the diagonal. The diagonal itself is missing.", mistake: "diagonal-only", work: [`${s * s - s} / 2 = ${(s * (s - 1)) / 2}`] }] : [{ value: kind === 0 ? s + n : 2 * s, why: "Each entry of the one goes with each entry of the other. So multiply.", mistake: "added-choices", work: [kind === 0 ? `${s} + ${n} = ${s + n}` : `${s} + ${s} = ${2 * s}`] }, ...(kind === 1 ? [{ value: (s * (s + 1)) / 2, why: "That flips the large table as well. For this you would need a reason, such as stored energy, and none is given.", mistake: "other-question", work: [`${s} + ${(s * s - s) / 2} = ${(s * (s + 1)) / 2}`] }] : [])]),
      ],
      typed: { unit: "numbers", hint: "First count how many different entries a table with two letters has, if it can be flipped. Then build the large table from that." },
      solution: [`A table with two letters has ${n} × ${n} = ${n * n} entries. If it can be flipped, ${n} on the diagonal and ${n === 2 ? "one pair" : `${(n * n - n) / 2} pairs`} are left: ${s}.`, kind === 0 ? `Each of these ${s} is joined to each of the ${n} parts of the arrow: ${s} × ${n} = ${value}.` : `Each of the ${s} of the one is joined to each of the ${s} of the other: ${s} × ${s} = ${s * s}.`, kind === 0 ? "In a crystal with symmetry more of them are equal or zero." : kind === 1 ? "Nothing more is known, so all of them may be different." : `This large table can be flipped as well: ${s} on its diagonal and ${s * s - s} / 2 = ${(s * s - s) / 2} pairs beside it make ${value}.`],
      sense: n === 3 ? (kind === 2 ? "For a cube crystal 3 of these are left, and for glass 2." : "Every turn that leaves a crystal as it is makes this number smaller.") : `In our own space it would be ${kind === 0 ? 18 : kind === 1 ? 36 : 21}.`,
      proof: () => { const seen = new Set<string>(); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) for (let l = 0; l < (kind === 0 ? 1 : n); l++) { const one = [i, j].sort().join(""), two = kind === 0 ? `p${k}` : [k, l].sort().join(""); seen.add(kind === 2 ? [one, two].sort().join("|") : `${one}|${two}`); } return seen.size; },
    };
  }
  const flat = r.int(1, 6), swing = r.not(-6, 6, [0]), d1 = r.int(5, 12), d2 = r.int(5, 12), up = flat + swing, low = flat - swing, wantSwing = r.chance(0.6), value = wantSwing ? swing : flat;
  if (up === 0 || low === 0) return null;
  return {
    question: `Near a strong magnet the table for the current in a thin crystal is measured as ${row(d1, up)} and ${row(low, d2)}. Without the magnet it could be flipped over its diagonal. Split it into a part that can be flipped and a part that changes its sign when flipped. How large is the entry in the first row, second column, of the part that ${wantSwing ? "changes its sign" : "can be flipped"}?`,
    right: { value, why: `The two crooked entries are ${num(up)} and ${num(low)}. ${wantSwing ? `Half of their difference is (${num(up)} − ${br(low)}) / 2 = ${num(swing)}.` : `Half of their sum is (${num(up)} + ${br(low)}) / 2 = ${num(flat)}.`}` },
    wrong: [
      { value: wantSwing ? flat : swing, why: wantSwing ? "That is the part that stays the same when flipped, half of the sum." : "That is the part that changes its sign, half of the difference.", mistake: "other-line", work: [`(${num(up)} ${wantSwing ? "+" : "−"} ${br(low)}) / 2 = ${num(wantSwing ? flat : swing)}`] },
      { value: wantSwing ? up - low : up + low, why: "The half is missing. Both entries hold this part once, so it is there twice.", mistake: "lost-half", work: [`${num(up)} ${wantSwing ? "−" : "+"} ${br(low)} = ${num(wantSwing ? up - low : up + low)}`] },
      { value: up, why: `${num(up)} is the whole entry. Both parts are in it.`, mistake: "other-question", work: [`First row, second column: ${num(up)}`] },
    ],
    typed: { unit: "", hint: "Call the two parts F and G. Then the entries are F + G in the first row and F − G in the second." },
    solution: [`Let F be the entry of the part that can be flipped, and G that of the part that changes its sign.`, `In the first row stands F + G = ${num(up)}, in the second F − G = ${num(low)}.`, `Add them: 2 F = ${num(up + low)}, so F = ${num(flat)}. Subtract them: 2 G = ${num(up - low)}, so G = ${num(swing)}.`, `The question asks for ${wantSwing ? "G" : "F"}: ${num(value)}.`],
    sense: "The part that changes its sign is the sideways push of the magnet on the current, the Hall effect. Turn the magnet around, and only this part turns around.",
    proof: () => { for (let F = -20; F <= 20; F++) for (let G = -20; G <= 20; G++) if (F + G === up && F - G === low) return wantSwing ? G : F; return NaN; },
  };
}

const ideas: Idea[] = [table, turned, symmetry, energy, spin, cuts, field, count];

const questions: LessonCoach["questions"] = {
  // The rows (5, 1) and (1, 2), the field (2, 1): the part of P along x
  "127i4bx": {
    idea: "table", level: 1,
    typed: [
      { value: 10, why: "You left out the second number of the row. The field along y also gives something along x: 1 × 1 = 1.", mistake: "diagonal-only", work: ["5 × 2 = 10"] },
      { value: 4, why: "That is the part along y, from the second row.", mistake: "mixed-letters", work: ["1 × 2 + 2 × 1 = 4"] },
      { value: 7, why: "The numbers of the row met the wrong parts. The first one belongs to the field along x.", mistake: "mixed-letters", work: ["5 × 1 + 1 × 2 = 7"] },
      { value: 15, why: "You added the parts along x and y. They are parts of one arrow and stand at a right angle.", mistake: "other-question", work: ["11 + 4 = 15"] },
    ],
    solution: ["The part of the answer along x is made by the first row, (5, 1).", "The 5 tells how much x answers to x. The field along x is 2, so that gives 5 × 2 = 10.", "The 1 tells how much x answers to y. The field along y is 1, so that gives 1 × 1 = 1.", "Answers add up: 10 + 1 = 11."],
    sense: "The second row gives 4 along y. So the answer goes 4 up for 11 across, flatter than the field, which goes 1 up for 2 across.",
  },
  // What does a tensor do?
  c4x68w: {
    idea: "table", level: 1,
    options: [{ mistake: "one-number" }, { mistake: "arrow-for-a-pair" }, null],
    solution: ["Put an arrow in: a field, a spin, the way a cut faces.", "Go along each row of the table, multiply and add. Out come the parts of another arrow.", "The numbers in the rows differ, so the parts are multiplied differently, and the new arrow can point another way."],
    sense: "Test it with a push on a shopping cart. One number could tell how easily it rolls, but not that it swerves.",
  },
  // The first entry after a turn by 45 degrees
  sx35ku: {
    idea: "turned", level: 1,
    typed: [
      { value: 4.24, why: "You took the cosine and the sine once. The push has to be split, and then the answer as well, so they come in squared.", mistake: "only-once", work: ["5 × 0.707 + 1 × 0.707 = 4.24"] },
      { value: 6, why: "The two halves are missing. At 45° both cos² θ and sin² θ are ½.", mistake: "lost-half", work: ["5 + 1 = 6"] },
      { value: 2, why: "That is the size of the crooked entry, (1 − 5) × ½ = −2. The question asks for the first one.", mistake: "mixed-letters", work: ["(5 − 1) × ½ = 2"] },
      { value: 5, why: "That is the entry before the turn. The crystal is the same, but the new axes lie at a slant to it.", mistake: "table-is-thing", work: ["Unchanged: 5"] },
    ],
    solution: ["Send in a field of size 1 along the new x. It has cos θ along the easy line and sin θ across.", "The answer is 5 cos θ along the easy line and 1 sin θ across.", "Along the new x lies cos θ of the first piece and sin θ of the second: 5 cos² θ + 1 sin² θ.", "At 45° both squares are ½, so it is 2.5 + 0.5 = 3."],
    sense: "It lies halfway between 5 and 1, as it should at 45°. The last entry is 3 too, and 3 + 3 is again 5 + 1.",
  },
  // A crystal that answers twice as well one way as the other
  "2rtm1w": {
    idea: "energy", level: 2,
    options: [null, { mistake: "anything-goes" }, { mistake: "anything-goes" }],
    solution: ["The two answers belong to the same pair of directions: α_yx and α_xy.", "Switch on a field along x, add one along y, switch off the first, switch off the second. All is as before.", "What each field costs alone cancels. What is left is (α_xy − α_yx) times both fields.", "If this were not zero, one way around the loop would give energy every time, without end.", "Nobody has ever found such a thing, so there must be a mistake in the measurement."],
    sense: "The shape of the crystal has nothing to do with it. The rule holds for the most crooked crystal as well.",
  },
  // How does the answer of a cubic crystal depend on direction?
  "135qp6d": {
    idea: "symmetry", level: 2,
    options: [null, { mistake: "looks-decide" }, { mistake: "looks-decide" }],
    solution: ["Turn the cube by 90°. It looks the same, but one edge has gone to the place of another. So all three edges answer equally, with the same number a.", "Split any field into its parts along the three edges.", "Each part is multiplied by a. So the whole answer is a times the field.", "It points along the field and has the same strength in every direction."],
    sense: "An ellipsoid that looks the same after quarter turns about three lines can only be a ball.",
  },
  // The sideways part of L for the slanted rod
  y3qlfr: {
    idea: "spin", level: 2,
    typed: [
      { value: 0, why: "You let the two balls cancel. But the second one has x and y both below zero, and minus times minus is plus.", mistake: "lost-sign", work: ["2 × 1 × 1 × 3 = 6", "6 − 6 = 0"] },
      { value: 6, why: "That is one ball. The other one gives the same.", mistake: "other-question", work: ["2 × 1 × 1 × 3 = 6"] },
      { value: 4, why: "The spin is missing. That is the entry of the table, and L is this times 3.", mistake: "other-question", work: ["2 × 1 × 1 + 2 × 1 × 1 = 4"] },
    ],
    solution: ["The ball at (1, 1) is 1 m from the axis, so it moves at 1 × 3 = 3 m/s, with a momentum of 2 × 3 = 6, straight out of the sheet.", "Its sideways share of L is x times that: 1 × 6 = 6, along minus y.", "The ball at (−1, −1) moves into the sheet, and its x is −1. Two minus signs make plus, so it gives 6 along minus y as well.", "Together 12 kg·m²/s."],
    sense: "Along the axis it is also 12. So L leans 45° away from the axis and stands square to the rod.",
  },
  // The balanced wheel that shakes at speed
  hu7f55: {
    idea: "spin", level: 2,
    options: [{ mistake: "center-is-enough" }, null, { mistake: "center-is-enough" }],
    solution: ["It stays at rest in any position, so the center of mass is on the axle. That part is right.", "But a heavy spot at the inner rim can be balanced by another one at the outer rim, on the opposite side.", "Then the products x times y do not add up to zero. The axle is not a principal axis, and L leans away from it.", "The leaning L is carried around with the wheel. To keep changing it takes a twist, which comes from the bearings and shakes the car."],
    sense: "The twist grows with the square of the speed. In town you notice nothing, and on the highway the steering wheel trembles.",
  },
  // Graphite with its sheets at 45 degrees
  "1bhncez": {
    idea: "table", level: 2,
    options: [{ mistake: "one-number" }, null, { mistake: "looks-decide" }],
    solution: ["Split the field into a part along the sheets and a part across them. At 45° both are equally large.", "The part along the sheets drives a current hundreds of times as large as the part across them.", "Put the two currents together: a very long arrow along the sheets and a tiny one across.", "The sum points almost exactly along the sheets."],
    sense: "With a ratio of 300 the lean leaves only 0.2 degrees between the current and the sheets.",
  },
  // How many numbers for a twist in a flat world?
  "13xiu9r": {
    idea: "count", level: 2,
    options: [null, { mistake: "arrow-for-a-pair" }, { mistake: "arrow-for-a-pair" }],
    solution: ["A twist turns one direction toward another. So it belongs to a pair of different directions.", "In a flat world there are only x and y, and they make one pair.", "One number says how strong the twist is, and its sign says whether it goes to the left or to the right."],
    sense: "We have three directions and so three pairs: yz, zx and xy. That these numbers agree is what lets us draw a twist as an arrow.",
  },
  // The force in the layer of glue
  "12tmbxe": {
    idea: "cuts", level: 1,
    options: [{ mistake: "mixed-letters" }, null, { mistake: "mixed-letters" }],
    solution: ["The first letter says which way the force points. The plate is pushed along x, so it is x.", "The second letter says which way the cut faces. The glue lies flat, so the arrow straight out of it goes up, along z.", "Together that is S_xz."],
    sense: "Two different letters: one face slides along the other. That is just what the glue has to hold.",
  },
  // How hard can you pull the soft metal?
  lxi4nu: {
    idea: "cuts", level: 2,
    typed: [
      { value: 35, why: "You took the sliding for the pull. On the worst cut only half of the pull becomes sliding.", mistake: "lost-half", work: ["Pull = sliding = 35"] },
      { value: 17.5, why: "You halved where you should double. The sliding is half of the pull, so the pull is twice the sliding.", mistake: "lost-half", work: ["35 / 2 = 17.5"] },
      { value: 49.5, why: "At 45° the cut is larger, and only a share of the force lies along it. Each of these brings 0.707, and together they make one half.", mistake: "only-once", work: ["35 / 0.707 = 49.5"] },
    ],
    solution: ["On a cut that faces θ away from the length, the sliding is S sin θ cos θ.", "It is zero for a straight cut and largest at 45°, where sine and cosine are both 0.707. Then it is S / 2.", "The metal slips when S / 2 reaches 35.", "So you can pull with S = 70 N on each square mm."],
    sense: "That is why the fine lines on a pulled strip run at about 45°, although nobody pulled at a slant.",
  },
  // The twisted chalk
  yyha1b: {
    idea: "cuts", level: 3,
    options: [{ mistake: "straight-cut-only" }, { mistake: "straight-cut-only" }, null],
    solution: ["The twist gives only sliding on cuts straight across. In the table there is only the entry beside the diagonal, T.", "Turn the axes by 45°. The same stress now has T along one slant, −T along the other, and no sliding.", "So along one slanted line the chalk is pulled apart with T, and across the other it is pressed together.", "Chalk breaks where it is pulled apart most. That is the cut at 45°, and a slanted line around a stick is a spiral."],
    sense: "Try it with a new stick, one end in each hand. The broken end looks like a little winding stair.",
  },
  // How many entries for piezoelectricity?
  w4iask: {
    idea: "count", level: 1,
    typed: [
      { value: 12, why: "You added. But each of the 9 stresses can give something along each of the 3 directions, so multiply.", mistake: "added-choices", work: ["9 + 3 = 12"] },
      { value: 18, why: "That already uses the symmetry of the stress table. The question asks for the number before any symmetry.", mistake: "other-question", work: ["6 × 3 = 18"] },
      { value: 9, why: "That is the stress table alone. The answer P has three directions.", mistake: "other-question", work: ["3 × 3 = 9"] },
      { value: 81, why: "One letter too many. Stress has two and P has one, which makes three.", mistake: "other-question", work: ["3 × 3 × 3 × 3 = 81"] },
    ],
    solution: ["The stress has two letters, so 3 × 3 = 9 entries.", "The answer P is an arrow with 3 parts.", "Each entry of the stress may give something along each of the 3 directions: 9 × 3 = 27."],
    sense: "Three letters, each with three choices: 3 × 3 × 3 = 27 as well.",
  },
  // The sheet at 45 degrees in an electric field
  "1ysqvjt": {
    idea: "field", level: 3,
    options: [{ mistake: "straight-cut-only" }, null, { mistake: "straight-cut-only" }],
    solution: ["Lay x straight out of the sheet. At 45° the field has the parts E_x = E_y = 0.707 E, so E_x E_x and E_y E_x are both ½ E².", "Straight out: S_xx = ε₀ (½ E² − ½ E²) = 0. The pull along the lines and the push across them cancel.", "Along the sheet: S_yx = ε₀ × ½ E². Here nothing is taken away.", "So the whole force lies along the sheet, ½ ε₀ E² on each square meter."],
    sense: "With the lines straight through it is a pull straight out, with the lines along the sheet a push straight in. Halfway between, the force must lie in the sheet.",
  },
  // Two magnets that hold together
  "137psqe": {
    idea: "field", level: 1,
    options: [null, { mistake: "other-line" }, { mistake: "space-is-nothing" }],
    solution: ["The poles are opposite, so the lines run straight from one magnet to the other.", "Put a flat sheet halfway between them. The lines go straight through it.", "Along the lines there is a pull of B²/(2 μ₀) on each square meter.", "Add it up over the sheet, and you have the whole force that draws the magnets together."],
    sense: "Between equal poles the lines are bent aside and run along the sheet. There they push, and the magnets are driven apart.",
  },
};

export const coach: LessonCoach = { lesson: "tensors", mistakes, ideas, questions };
