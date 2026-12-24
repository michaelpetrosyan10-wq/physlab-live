/** The coach for "Tricks for finding fields". See README.md in the folder above. */
import { moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, plus, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "part-left-out", habit: "part", name: "Counted only a part",
    thinking: "One thing stands out, and you worked with that. Something quiet was easy to pass over: a neighbor at 0 volts, the even field that was there before, the second part of an arrow, or a second way for the field to get in.",
    why: [
      "Four friends share a bill, and one of them has no money with him. It is still divided by four. A neighbor at 0 volts counts in the same way. Zero is a value like any other.",
      "Fields are no different. What a piece of metal adds comes on top of the field that was there. It does not take its place.",
    ],
    fix: "Count the sources or the neighbors before you calculate. Then tick them off one by one.",
    always: "Zero is a value too. Count first, then calculate.",
  },
  {
    id: "guess-is-no-answer", habit: "limits", name: "Did not trust an answer that fits",
    thinking: "An answer that was guessed, or that comes out of a machine as a table of numbers, does not feel like knowledge. There might be another one that fits just as well.",
    why: [
      "Suppose there were two answers. Subtract them. On all the metal the difference is zero, and in between it is the average of its surroundings at every point. Where could it have a hill? The highest point of a hill is higher than all its surroundings, so it is no average. The same with a pit. So the difference is flat, and zero everywhere.",
      "It is like a key. Nobody asks how you found it. If it opens the lock, it is the right one.",
    ],
    fix: "Test the answer, not the way it was found: right voltage on all the metal, and the rule of averages in between.",
    always: "If it fits all the edges and the rule, it is the answer.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "The field has two parts, so you added their sizes, as you would add two prices. If they pointed the same way that would even be right.",
    why: [
      "Walk 3 steps east and 4 steps north. You have made 7 steps, but you are only 5 steps from where you began.",
      "The slope along x and the slope along y stand at a right angle, just like east and north. The steepest slope is the long side of the triangle.",
    ],
    fix: "Square both parts, add, and take the root.",
    always: "Two parts at a right angle: square, add, take the root.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Used the wrong power",
    thinking: "There is a power in this rule, such as a root or a square, and another one went into your sum. Most often it is no power at all: four times as much of the one, so four times as much of the other, or a quarter. That works so often that it feels like a law.",
    why: [
      "A pendulum that is four times as long does not take four times as long to swing, but only twice. Roots are common in nature, wherever a square stands on the other side of the equation.",
      "Here D² goes with one over the salt, and ω² goes with the number of electrons. In a corner the field goes with a power that depends on the angle. So \"four times\" says nothing until you know the power.",
    ],
    fix: "Write down which power it is: a root, a square, one over a root. Then put in the factor.",
    always: "First ask which power stands in the rule: a root, a square, or none.",
  },
  {
    id: "ball-rule-for-rod", habit: "limits", name: "Used the rule of a ball for a rod",
    thinking: "A point charge goes with 1/r², and a metal ball makes an even field three times as strong. Those are the rules you know best, so you used them here as well.",
    why: [
      "Light a room with one bulb, and twice as far away it is four times dimmer. Light it with a long tube, and close to it the light is only half as strong at twice the distance. As you step back, more and more of the tube shines at you almost straight.",
      "A wire and a rod are long like the tube. What spreads from them spreads only sideways, not along them. So one power of the distance is missing: 1/r for a wire, a²/r² for a rod, and a factor of 2 at its front instead of 3.",
    ],
    fix: "Ask whether the thing is round like a ball or long like a rod. Long things need the flat rules.",
    always: "Long like a rod: one power of r less than for a ball.",
  },
  {
    id: "near-metal-is-safe", habit: "everyday", name: "Metal that sticks out gives shelter",
    thinking: "A lightning rod is a metal spike, and it protects a house. A metal box keeps fields out. So it seems that any piece of metal keeps the field away from what is on it.",
    why: [
      "The lightning rod protects the house because it catches the stroke itself. The worst place to be is on its tip. The field is strongest there, which is just why the spark begins there.",
      "Under a high-voltage line you can hear it crackle in damp weather. The sound comes from places where something sticks out: a drop that hangs from the wire, a scratch, a sharp edge. That is why the engineers make every clamp up there round and smooth.",
    ],
    fix: "Ask where the field lines end. They crowd where metal sticks out, and hardly any finds its way into a corner.",
    always: "Outside edges gather the field, inside corners are quiet.",
  },
  {
    id: "swing-needs-driver", habit: "everyday", name: "Swinging needs something that drives it",
    thinking: "Things go back to where they belong and stay there. So if they keep going to and fro, something must throw them back or push them again and again.",
    why: [
      "Pull a child on a swing to one side and let go. Nobody pushes, and nothing is there to bounce off. Yet the child does not stop at the lowest point, for there it is moving fastest.",
      "A pull toward the middle and a mass that keeps its motion are enough. At the middle the pull is zero, but the speed is not.",
    ],
    fix: "Look for two things: what pulls back, and what has mass. Together they swing by themselves.",
    always: "At the middle the pull is gone, but the speed is not.",
  },
  {
    id: "cloud-forgotten", habit: "part", name: "Forgot the cloud around a charge",
    thinking: "The charges on the grain or on the chain are still there. And salt only brings more charge into the water. So their push should stay as it was, or even grow.",
    why: [
      "Think of a famous person in a crowd. Everyone nearby turns toward them. From ten meters away you see only backs, and the more people there are, the less you notice of who is in the middle.",
      "The ions of the salt do that. Those of the opposite sign gather around the charge until, from outside, the two cancel. The charge is still there, but its push does not reach beyond the cloud.",
    ],
    fix: "Ask how far the push reaches, not whether the charge is still there.",
    always: "In salt water a charge is felt only as far as its cloud.",
  },
  {
    id: "same-amount-each-step", habit: "scaling", name: "Took away the same amount each step",
    thinking: "After one step a part was gone. So it seems that each further step takes away as much again, or that twice as many steps leave half as much. For a candle that burns down it is like that.",
    why: [
      "Then the voltage would reach zero after a few steps and be negative after that. It never is.",
      "What stays the same is the share, not the amount. If a third is left after one step, then a third of that third is left after two: a ninth, not less than nothing.",
    ],
    fix: "Multiply by the same factor for each step. For a distance x that is e^(−x/D).",
    always: "Each step multiplies. It never takes away the same amount.",
  },
  {
    id: "holes-let-through", habit: "everyday", name: "A wall with holes is no wall",
    thinking: "Water, air and light get through every hole. So it seems that only a closed wall can keep a field out, or one with holes too small for anything.",
    why: [
      "A field is not a stuff that squirts through a hole. It is made by all the charges together. The wires around a hole hold charge, and a little way behind the hole their fields have joined into the same one that a sheet would make.",
      "A tennis racket stops a ball though it is mostly holes. What counts is the size of the holes compared with the thing you want to keep out. For a field that is the distance to the mesh and the size of the cage.",
    ],
    fix: "Compare the hole with the distance to the mesh. After one hole width hardly any ripple is left.",
    always: "Compare the holes with the distance and with the cage.",
  },
  {
    id: "value-for-slope", habit: "change", name: "Mixed up voltage and field",
    thinking: "Voltage and field belong to the same map, and both come out of the same formula. So it is easy to work with the one where the other was asked for: its number at that place, its power of the distance, or the line on which it stays the same.",
    why: [
      "On a high plateau you are 3,000 meters up, and a ball does not roll at all. On a small steep bank of 2 meters it does. The height does not push. The slope does.",
      "In x² − y² the voltage is zero all along the diagonal. Yet the field there is not zero, for one step aside the voltage changes.",
    ],
    fix: "Voltage: put the place into the formula. Field: find the slopes first, and then put the place in. With powers of the distance the field has one power less.",
    always: "The field is the slope. First the slope, then the place.",
  },
  {
    id: "powers-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "Here millions of millions stand under a root, and centimeters meet meters. One small slip, and the digits are right but the size is not.",
    why: [
      "The root halves the power: √(10¹²) is 10⁶, not 10¹². If the power is odd, make it even first. 10¹¹ is 10 × 10¹⁰, so its root is 3.16 × 10⁵.",
      "And a field in volts per meter wants meters below. 5,000 volts over 1 cm are 500,000 volts per meter, not 5,000.",
    ],
    fix: "Turn everything into meters first. Do the digits and the powers of ten separately.",
    always: "Meters first, and halve the power under a root.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it is a number from the middle of the way. It took some work, so it feels like the answer.",
    why: [
      "In the lesson the first round of averaging gives 25 and 31.25. Both are honest numbers. But the points have not yet settled, and in the end they stand at 33.3.",
      "A sum that has not been divided, a square before the root, a voltage before the slope: each of them is one step away from what was asked.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number, then read the last sentence again.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and the right idea. Then something was divided the wrong way around, multiplied instead of divided, or put in the place of something else.",
    why: [
      "Test it with an extreme. Very much salt must make a very thin cloud. Very many electrons must ring very fast. If your way gives the opposite, it is turned over.",
      "The test costs five seconds and needs no exact numbers.",
    ],
    fix: "Before you calculate, say in words which way the answer has to move.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "sign-lost", habit: "direction", name: "Lost a sign",
    thinking: "The sizes are right, and a minus sign got lost or turned around on the way. It is quickly done. Two fields can help each other or work against each other, and in x + i y there is i × i = −1, which brings in a sign that nobody sees coming.",
    why: [
      "Put in a point that is easy. At x = 0, y = 1 the number z is i, and z² is −1. So x² − y² must give −1 there, and it does. With a plus it would give 1.",
      "The bends behave in the same way. If two of them are up, the third must be down, or the sum would not be zero.",
    ],
    fix: "Test your formula at x = 0 or y = 0, where you know the answer.",
    always: "Try the formula at an easy point to check the sign.",
  },
];

const EPS = "8.85 × 10⁻¹²";
const inBrackets = (x: number) => (x < 0 ? `(${num(x)})` : num(x));
const list = (v: readonly number[]) => `${v.slice(0, -1).map((n) => num(n)).join(", ")} and ${num(v[v.length - 1])}`;
/** 5², 10⁻³ and √7, or "4 to the power 0.333". */
const power = (base: number, high: number) => (Math.abs(high - Math.round(high)) < 1e-9 ? `${num(base)}${raised(Math.round(high))}` : high === 0.5 ? `√${num(base)}` : `${num(base)} to the power ${num(high, 4)}`);
/** The same below a fraction line. */
const under = (base: number, high: number) => { const text = power(base, high); return text.includes(" ") ? `(${text})` : text; };
const sum = (v: readonly number[]) => v.reduce((a, b) => a + b, 0);
/** Whole numbers for the sides of a right triangle. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15], [1.5, 2, 2.5], [2, 1.5, 2.5], [12, 16, 20], [10, 24, 26]] as const;

/** Four walls around a square, n points a side inside. Averages until nothing changes, and gives the voltage at one point. */
function settled(n: number, [left, right, top, bottom]: readonly number[], col = (n + 1) / 2, row = (n + 1) / 2): number {
  const v = Array.from({ length: n + 2 }, (_, i) => Array.from({ length: n + 2 }, (_, j): number => (i === 0 ? left : i === n + 1 ? right : j === 0 ? bottom : j === n + 1 ? top : 0)));
  for (let round = 0; round < 40 * n; round++) for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) v[i][j] = (v[i - 1][j] + v[i + 1][j] + v[i][j - 1] + v[i][j + 1]) / 4;
  return v[col][row];
}
/** The same in a cube, with the voltages of its six faces. */
function settledCube([x0, x1, y0, y1, z0, z1]: readonly number[]): number {
  const n = 3, at = [0, 1, 2, 3, 4], v = at.map((i) => at.map((j) => at.map((k): number => (i === 0 ? x0 : i === 4 ? x1 : j === 0 ? y0 : j === 4 ? y1 : k === 0 ? z0 : k === 4 ? z1 : 0))));
  for (let round = 0; round < 80; round++) for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) for (let k = 1; k <= n; k++) v[i][j][k] = (v[i - 1][j][k] + v[i + 1][j][k] + v[i][j - 1][k] + v[i][j + 1][k] + v[i][j][k - 1] + v[i][j][k + 1]) / 6;
  return v[2][2][2];
}
/** Round cages of wire: from wire to wire in mm, how thick the wires are in mm, and the radius of the cage in cm. */
const CAGES = [[10, 1, 10], [10, 1, 15], [10, 1, 20], [12, 1, 10], [12, 1, 20], [15, 1, 10], [15, 1, 20], [15, 1, 30], [20, 1, 20], [20, 1, 25], [20, 1, 30], [20, 2, 20], [20, 2, 25], [20, 2, 30], [25, 2, 25], [25, 2, 30], [25, 2, 40], [30, 2, 30], [30, 2, 50], [8, 0.8, 10], [8, 0.5, 10], [8, 0.5, 15], [10, 0.5, 15], [10, 0.5, 20], [10, 0.8, 10], [12, 0.8, 15]] as const;
/** The width of the gap that stands for the leak of a mesh, in the unit of its spacing. */
const leakGap = (spacing: number, w: number) => (spacing / (2 * Math.PI)) * Math.log(spacing / (2 * Math.PI * w));
/** What gets into a cage of real wires, all at one voltage, as a share of the field outside. Leaves out that the wires need not hold off the part which they let in. */
function cageLeak(R: number, spacing: number, w: number): number {
  const N = Math.round((2 * Math.PI * R) / spacing), radius = (N * spacing) / (2 * Math.PI);
  // The charge on the wires goes as the cosine. Its size follows from the front wire, which must be at 0 volts like all the others.
  let volts = Math.log(w);
  for (let j = 1; j < N; j++) volts += Math.cos((2 * Math.PI * j) / N) * Math.log(2 * radius * Math.sin((Math.PI * j) / N));
  const inside = 1 + N / (2 * volts);
  return ((inside / (1 - inside)) * radius) / R;
}
/** How steep a voltage in the flat world is at a point, from tiny steps along x and y. */
const steepness = (V: (x: number, y: number) => number, x: number, y: number) => Math.hypot(slope((q) => V(q, y), x), slope((q) => V(x, q), y));

const ideas: Idea[] = [
  {
    id: "averaging", name: "Every point is the average of its neighbors",
    spot: "Voltages on a grid, points between pieces of metal, or the question whether an answer that fits must be the right one.",
    teach: [
      "Picture people standing in rows on a square, each holding a card with a number. Those at the edge have been given their numbers and may not change them. Everyone else follows one rule: write down the average of your four neighbors. They all shout, change their cards, shout again. At first the numbers jump about. After a while nobody has to change anything any more. The numbers that are left are the voltages in the empty space.",
      "Small numbers show how it works. Neighbors at 100, 40, 20 and 0: add them, 160, and divide by four, 40. The one at 0 counts as well. In space there are six neighbors, two along each direction, and you divide by six.",
      "Why just the average? Along a line, the bend of the voltage says how far a point lies below the middle of its two neighbors. In empty space all the bends add up to zero. So a point may lie below its neighbors along x only if it lies above its neighbors along y by the same amount.",
      "Then nothing is left to chance. If two sets of cards both obeyed the rule with the same edge, subtract them. The edge is all zeros, and nobody inside can hold a number higher than all their neighbors. So all the cards are zero, and the two sets are one.",
    ],
    see: {
      demo: { plot: "relaxing" },
      guess: "Set the rounds to 10. The point halfway between the plates should end at 50 volts. Has it got half of the way by now? And how many more rounds until it is within 2 volts?",
      saw: "After 10 rounds it is at 21 volts, not yet half of the way. After 20 it is at 39 and after 30 at 46. Only after 37 rounds is it within 2 volts of the end. The first volts come quickly and the last ones slowly. But it always ends at the same straight line, whatever you guess at the start.",
    },
    plan: [
      "Which neighbors does the point have? Four on a flat grid, six in space. List them all, those at 0 volts too.",
      "The point is their average: add, and divide by how many there are.",
      "If a neighbor is unknown itself, give it a letter and write the rule for it as well. Then solve the two together.",
      "Look for symmetry: points that see the same have the same voltage.",
      "Check: the answer lies between the lowest and the highest voltage at the edge.",
    ],
    say: {
      ask: "How can a computer find the voltage around oddly shaped pieces of metal, if it knows no formula for them?",
      points: ["The voltage on the metal is given and stays fixed", "Every point in the empty space has to be the average of its neighbors", "The computer starts with any guess and replaces each value by that average", "It repeats this until nothing changes, and there is only one such answer"],
      model: "It lays a grid over the empty space and keeps the voltages on the metal fixed. For all the other points it may guess anything, zero for example. Then it goes from point to point and replaces each value by the average of its neighbors. It does that again and again until nothing changes any more. Now every point obeys the rule for empty space. And since only one field fits given edges, that is the true one, up to the coarseness of the grid.",
    },
    step: "The rule for empty space",
    before: { lesson: "fields", what: "the bend of a curve, and what it means to be warmer than your neighbors" },
    make: (r, level): Made | null => {
      const VOLTS = [0, 10, 20, 30, 40, 50, 60, 80, 100, 120];
      if (level === 1) {
        const kind = r.int(0, 2), start = r.pick(["A computer lays a flat grid over the space between some pieces of metal. One empty point", "On a flat grid of squares, one point in empty space", "You work out a voltage map by hand on squared paper. One empty crossing"]);
        if (kind < 2) {
          const v = r.shuffle([r.chance(0.5) ? 0 : r.pick(VOLTS), r.pick(VOLTS), r.pick(VOLTS), r.pick(VOLTS)]), total = sum(v), mean = total / 4, full = v.filter((n) => n !== 0).length;
          if (new Set(v).size < 3 || total % 2 || mean === 0) return null;
          if (kind === 0) return {
            question: `${start} has four neighbors at ${list(v)} volts. What voltage does the rule of averages give it?`,
            right: { value: mean, why: `Add the four and divide by four: ${num(total)} / 4 = ${num(mean)} V.` },
            wrong: [
              ...(full === 3 ? [{ value: total / 3, why: "You left out the neighbor at 0 volts. Zero is a voltage like any other, and it pulls the average down.", mistake: "part-left-out", work: [`${num(total)} / 3 = ${num(total / 3)}`] }] : []),
              { value: (Math.max(...v) + Math.min(...v)) / 2, why: "That is halfway between the highest and the lowest. The other two count just as much.", mistake: "part-left-out", work: [`(${Math.max(...v)} + ${Math.min(...v)}) / 2 = ${num((Math.max(...v) + Math.min(...v)) / 2)}`] },
              { value: total, why: "That is the sum. An average cannot be higher than all of its values, so divide by four.", mistake: "stopped-early", work: [`${v.join(" + ")} = ${total}`] },
            ],
            typed: { unit: "V", hint: "Add up all four, also the ones at zero, and divide by four." },
            solution: ["In empty space every point is the average of its neighbors.", `${v.join(" + ")} = ${total}.`, `${total} / 4 = ${num(mean)} V.`],
            sense: `It has to lie between ${Math.min(...v)} and ${Math.max(...v)} V.`,
            proof: () => solve((x) => sum(v.map((n) => x - n)), -1, 200),
          };
          const [hidden, ...known] = v, rest = sum(known);
          if (hidden === 0) return null;
          return {
            question: `The map has settled. A point in empty space is at ${num(mean)} volts, and three of its four neighbors are at ${list(known)} volts. At which voltage is the fourth one?`,
            right: { value: hidden, why: `All four together must be 4 × ${num(mean)} = ${num(total)}. The three known ones make ${rest}, so ${num(total)} − ${rest} = ${hidden} V is left.` },
            wrong: [
              { value: rest / 3, why: "That is the average of the three. The point itself has to be the average of all four.", mistake: "upside-down", work: [`${rest} / 3 = ${num(rest / 3)}`] },
              { value: mean, why: "Then the fourth would make no difference, and the average of the other three would have to be the same number. It is not.", mistake: "part-left-out", work: [`The same as the point: ${num(mean)}`] },
              { value: total, why: "That is all four neighbors together. Take away the three that you know.", mistake: "stopped-early", work: [`4 × ${num(mean)} = ${num(total)}`] },
            ],
            typed: { unit: "V", hint: "What must the four neighbors add up to, so that a quarter of it is the point's own voltage?" },
            solution: [`The point is the average of its four neighbors. So the four add up to 4 × ${num(mean)} = ${num(total)}.`, `Three of them make ${known.join(" + ")} = ${rest}.`, `The fourth is ${num(total)} − ${rest} = ${hidden} V.`],
            sense: "Put it back into the average, and the point must come out as given.",
            proof: () => solve((x) => (rest + x) / 4 - mean, -500, 1000),
          };
        }
        const v = [0, 1, 2, 3, 4, 5].map(() => r.pick(VOLTS)), total = sum(v), mean = total / 6;
        if (total % 6 || new Set(v).size < 4 || Math.abs(sum(v.slice(0, 4)) / 4 - mean) < 0.08 * mean) return null;
        return {
          question: `In a box a computer uses a grid that fills the space, not only a flat one. A point in empty space has neighbors at ${v[0]} and ${v[1]} volts to the left and right, ${v[2]} and ${v[3]} in front and behind, ${v[4]} and ${v[5]} below and above. What voltage does the rule give it?`,
          right: { value: mean, why: `In space there are six neighbors: ${total} / 6 = ${num(mean)} V.` },
          wrong: [
            { value: sum(v.slice(0, 4)) / 4, why: "You took only the four in one flat layer. The ones below and above count just as much.", mistake: "part-left-out", work: [`${sum(v.slice(0, 4))} / 4 = ${num(sum(v.slice(0, 4)) / 4)}`] },
            { value: total / 4, why: "You divided by four, as on a flat grid. Here there are six neighbors.", mistake: "upside-down", work: [`${total} / 4 = ${num(total / 4)}`] },
            { value: total, why: "That is the sum. Divide it by the number of neighbors.", mistake: "stopped-early", work: [`${v.join(" + ")} = ${total}`] },
          ],
          typed: { unit: "V", hint: "How many neighbors does a point have in space? Two along each direction." },
          solution: ["In space there are three directions, with two neighbors along each. That makes six.", `${v.join(" + ")} = ${total}.`, `${total} / 6 = ${num(mean)} V.`],
          sense: "The more directions there are, the less a single hot neighbor counts.",
          proof: () => solve((x) => sum(v.map((n) => x - n)), -1, 200),
        };
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const L = r.pick([60, 90, 100, 120, 150, 180, 200, 240, 300]), F = r.pick([0, 0, 0, 30, 60]), S = r.pick([0, 0, 15, 30, 60]), V = (L + F + S) / 3;
          return {
            question: `A long metal trough has its lid at ${L} volts, its floor at ${F} and both side walls at ${S}. A coarse grid puts only two points inside, A and B, side by side. Each has four neighbors: the lid, the floor, one side wall and the other point. At which voltage do A and B settle?`,
            right: { value: V, why: `Left and right are alike, so both have the same V. Then V = (${L} + ${F} + ${S} + V) / 4, so 3 V = ${L + F + S}, and V = ${num(V)}.` },
            wrong: [
              { value: (L + F + S) / 4, why: "That is A after the first round, when B still has the guess 0. It goes on rising, because B rises as well.", mistake: "stopped-early", work: [`(${L} + ${F} + ${S} + 0) / 4 = ${num((L + F + S) / 4)}`] },
              { value: (L + F + 2 * S) / 4, why: "You used both side walls for one point. But each point has only one of them beside it. On the other side there is the other point.", mistake: "part-left-out", work: [`(${L} + ${F} + ${S} + ${S}) / 4 = ${num((L + F + 2 * S) / 4)}`] },
              { value: (L + F) / 2, why: "Halfway between lid and floor would be right if the side walls were far away. Here they count as well.", mistake: "part-left-out", work: [`(${L} + ${F}) / 2 = ${num((L + F) / 2)}`] },
            ],
            typed: { unit: "V", hint: "A and B look at the same surroundings, so in the end they have the same voltage. Call it V and write down the rule for A." },
            solution: ["Turn the trough around, left for right, and nothing changes. So in the end A and B have the same voltage V.", `The rule for A: V = (${L} + ${F} + ${S} + V) / 4.`, `Times four: 4 V = ${L + F + S} + V, so 3 V = ${L + F + S}.`, `V = ${num(V)} volts.`],
            sense: `The patient way gets there as well: ${num((L + F + S) / 4)} after the first step, then higher with each round.`,
            proof: () => { let [a, b] = [0, 0]; for (let i = 0; i < 60; i++) { a = (L + F + S + b) / 4; b = (L + F + S + a) / 4; } return a; },
          };
        }
        const a = r.not(-6, 9, [0]), b = r.not(-6, 9, [0]), c = -a - b, extra = r.pick(["", " + 5 x", " + 20", " − 3 y"]);
        if (c === 0) return null;
        const t = (n: number, s: string) => `${n < 0 ? "−" : "+"} ${Math.abs(n) === 1 ? "" : `${Math.abs(n)} `}${s}`;
        return {
          question: `Somebody claims that in an empty region the voltage is V = ${a === 1 ? "" : `${a === -1 ? "−" : `${num(a)} `}`}x² ${t(b, "y²")} + c z²${extra}, in volts and meters. Which number must c be, so that this is possible without any charge there?`,
          right: { value: c, why: `The bends must add up to zero: 2 × ${inBrackets(a)} + 2 × ${inBrackets(b)} + 2 c = 0, so c = ${num(c)}.` },
          wrong: [
            { value: -c, why: "The size is right. But the three bends have to cancel, so the third one needs the opposite sign of the other two together.", mistake: "sign-lost", work: [`c = ${num(a)} ${plus(b)} = ${num(-c)}`] },
            { value: 2 * c, why: `The bend of c z² is 2 c, and the bend of the other two is ${num(2 * a + 2 * b)}. The 2 stands everywhere, so it drops out.`, mistake: "stopped-early", work: [`c = −(${num(2 * a)} ${plus(2 * b)}) = ${num(2 * c)}`] },
            { value: b - a, why: "You took the difference of the two. The third bend has to cancel both together, so their sum.", mistake: "upside-down", work: [`c = ${num(b)} ${plus(-a)} = ${num(b - a)}`] },
          ],
          typed: { unit: "V/m²", hint: "The bend of x² is 2. In empty space the bends along x, y and z add up to zero." },
          solution: [`Bend means the slope of the slope. For ${num(a)} x² that is ${num(2 * a)}, for ${num(b)} y² it is ${num(2 * b)}, for c z² it is 2 c.${extra ? " The last piece is straight or level, so it has no bend." : ""}`, `In empty space they add up to zero: ${num(2 * a)} ${plus(2 * b)} + 2 c = 0.`, `So 2 c = ${num(2 * c)}, and c = ${num(c)}.`],
          sense: "At least one of the three must have the other sign. A dip in every direction is impossible without charge.",
          proof: () => solve((q) => { const V = (x: number, y: number, z: number) => a * x * x + b * y * y + q * z * z, s = 0.1; return V(s, 0, 0) + V(-s, 0, 0) + V(0, s, 0) + V(0, -s, 0) + V(0, 0, s) + V(0, 0, -s); }, -100, 100),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const L = r.pick([60, 100, 120, 150, 200, 240, 300]), W1 = r.pick([0, 30, 60, 90, 120, 150]), W2 = r.pick([0, 30, 60, 90, 120, 150]), Sa = L + W1, Sb = L + W2, A = (4 * Sa + Sb) / 15;
        if (W1 === W2 || (4 * Sa + Sb) % 3) return null;
        return {
          question: `A trough has its lid at ${L} volts and its floor at 0. The left wall is at ${W1} volts, the right wall at ${W2}. A coarse grid has two points inside: A at the left, B at the right. Each has the lid, the floor, its own side wall and the other point as neighbors. At which voltage does A settle?`,
          right: { value: A, why: `4 A = ${Sa} + B and 4 B = ${Sb} + A. Put the second into the first: 15 A = 4 × ${Sa} + ${Sb} = ${4 * Sa + Sb}, so A = ${num(A)} V.` },
          wrong: [
            { value: Sa / 4, why: "That is A after the first round, when B still had the guess 0. It has not settled yet.", mistake: "stopped-early", work: [`(${L} + 0 + ${W1} + 0) / 4 = ${num(Sa / 4)}`] },
            { value: Sa / 3, why: "You gave B the same voltage as A. That is right only when both sides are alike, and here the two walls differ.", mistake: "part-left-out", work: [`4 A = ${Sa} + A`, `A = ${Sa} / 3 = ${num(Sa / 3)}`] },
            { value: (4 * Sb + Sa) / 15, why: "That is B. The question asks for the point beside the left wall.", mistake: "upside-down", work: [`15 B = 4 × ${Sb} + ${Sa}`, `B = ${num((4 * Sb + Sa) / 15)}`] },
          ],
          typed: { unit: "V", hint: "Write the rule twice, once for A and once for B. That makes two equations for two unknowns." },
          solution: [`The rule for A: 4 A = ${L} + 0 + ${W1} + B = ${Sa} + B.`, `The rule for B: 4 B = ${L} + 0 + ${W2} + A = ${Sb} + A.`, `Take the first four times: 16 A = ${4 * Sa} + 4 B. Now put ${Sb} + A in place of 4 B: 16 A = ${4 * Sa + Sb} + A.`, `So 15 A = ${4 * Sa + Sb}, and A = ${num(A)} volts.`],
          sense: `B comes out as ${num((4 * Sb + Sa) / 15)} V. The point next to the higher wall must have the higher voltage, and it does.`,
          proof: () => { let [p, q] = [0, 0]; for (let i = 0; i < 80; i++) { p = (Sa + q) / 4; q = (Sb + p) / 4; } return p; },
        };
      }
      if (kind === 1) {
        const cube = r.chance(0.4), sides = cube ? 6 : 4, names = cube ? ["the top", "the bottom", "the left side", "the right side", "the front", "the back"] : ["the lid", "the floor", "the left wall", "the right wall"], hot = r.int(1, cube ? 3 : 2), V = r.pick([60, 90, 100, 120, 150, 180, 200, 240, 300, 400, 500]), second = hot > 1 ? r.pick([V, V / 2, 2 * V]) : 0, chosen = r.some(names, hot), volts = [V, second, second].slice(0, hot), mean = sum(volts) / sides;
        const told = chosen.map((n, i) => `${n} at ${num(volts[i])}`).join(hot === 3 ? ", " : " and ");
        return {
          question: `${cube ? "A metal box has the shape of a cube. Its six faces do not quite touch" : "A long metal trough has a square cross-section. Its four sides do not quite touch"}. You put ${told} volts, and everything else at 0. What is the voltage exactly in the middle? No grid is needed. Think of turning the ${cube ? "box" : "trough"} and adding up.`,
          right: { value: mean, why: `If all ${sides} sides were at the same voltage, the middle would have it, too. All sides are alike, so each brings 1/${sides} of its voltage: ${num(sum(volts))} / ${sides} = ${num(mean)} V.` },
          wrong: [
            { value: V / 2, why: "You took the middle between the hot side and the one across from it. That is right for two wide plates. Here the other sides are just as close.", mistake: "part-left-out", work: [`${num(V)} / 2 = ${num(V / 2)}`] },
            ...(cube ? [{ value: sum(volts) / 4, why: "You divided by four, as for a long trough. A cube has six faces, and all are equally far from the middle.", mistake: "part-left-out", work: [`${num(sum(volts))} / 4 = ${num(sum(volts) / 4)}`] }] : [{ value: sum(volts) / 3, why: "You divided by three. All four sides are equally far from the middle, those at zero as well.", mistake: "part-left-out", work: [`${num(sum(volts))} / 3 = ${num(sum(volts) / 3)}`] }]),
            { value: sum(volts), why: `That would be the voltage in the middle if all ${sides} sides had it.`, mistake: "stopped-early", work: [hot > 1 ? `${volts.map((n) => num(n)).join(" + ")} = ${num(sum(volts))}` : `All of the ${num(V)} V`] },
          ],
          typed: { unit: "V", hint: `Suppose first that all ${sides} sides are at 100 V. What is the middle then? And how much of that does each side bring?` },
          solution: [`Put all ${sides} sides at one voltage. Then everything inside has that voltage, the middle too.`, `That field is the sum of ${sides} fields, each with one side at the voltage and the rest at 0. Seen from the middle these are all alike, only turned.`, `So each side brings 1/${sides} of its own voltage to the middle.`, `${num(sum(volts))} / ${sides} = ${num(mean)} V.`],
          sense: "Only in the middle is it that easy. Closer to one side that side counts more.",
          proof: () => { const all = names.map((n) => { const i = chosen.indexOf(n); return i < 0 ? 0 : volts[i]; }); return cube ? settledCube([all[2], all[3], all[4], all[5], all[1], all[0]]) : settled(5, [all[2], all[3], all[0], all[1]]); },
        };
      }
      const n = 5, col = r.int(1, 5), row = r.int(1, 5), lid = Number(settled(n, [0, 0, 100, 0], col, row).toFixed(1)), side = Number(settled(n, [100, 0, 0, 0], col, row).toFixed(1)), P = r.pick([20, 40, 50, 60, 150, 200, 250, 300]), Q = r.pick([20, 50, 60, 80, 150, 200, 300]), V = (P * lid + Q * side) / 100;
      if (Math.abs(lid - side) < 2 || P === Q) return null;
      return {
        question: `A computer has worked out two cases for the same long trough. With the lid at 100 volts and all else at 0, a certain spot is at ${num(lid)} V. With the left wall at 100 volts and all else at 0, the same spot is at ${num(side)} V. Now the lid gets ${P} volts and the left wall ${Q}, both at once. What is the voltage at that spot?`,
        right: { value: V, why: `Take ${num(P / 100)} times the first field and ${num(Q / 100)} times the second. Their sum fits all the walls: ${num((P / 100) * lid)} + ${num((Q / 100) * side)} = ${num(V)} V.` },
        wrong: [
          { value: lid + side, why: "You added the two cases as they are. But the walls now have other voltages than 100, so each case has to be scaled first.", mistake: "stopped-early", work: [`${num(lid)} + ${num(side)} = ${num(lid + side)}`] },
          { value: V / 2, why: "You took the average of the two. But both act at once, and each one adds its part.", mistake: "upside-down", work: [`${num(V)} / 2 = ${num(V / 2)}`] },
          { value: (P * lid) / 100, why: "That is the part of the lid alone. The wall brings its part as well.", mistake: "part-left-out", work: [`${num(P / 100)} × ${num(lid)} = ${num((P * lid) / 100)}`] },
        ],
        typed: { unit: "V", hint: "If one field fits, then a multiple of it fits the multiplied walls. And the sum of two fields fits the sum of their walls." },
        solution: [`Multiply the first case by ${num(P / 100)}. Then the lid is at ${P} V, and the spot at ${num(P / 100)} × ${num(lid)} = ${num((P / 100) * lid)} V.`, `Multiply the second by ${num(Q / 100)}. The left wall is at ${Q} V, and the spot at ${num(Q / 100)} × ${num(side)} = ${num((Q / 100) * side)} V.`, "Add the two fields. All the walls are right, and the rule of averages still holds. Only one field fits, so this is it.", `${num((P / 100) * lid)} + ${num((Q / 100) * side)} = ${num(V)} V.`],
        sense: "So a computer needs to work out each wall only once. All the other cases are sums.",
        proof: () => settled(n, [Q, 0, P, 0], col, row),
      };
    },
  },
  {
    id: "formula-fields", name: "Fields out of formulas in z",
    spot: "A voltage such as x² − y² or 2 x y is given, or a formula in z = x + i y, and you want a voltage, a field line or the strength of the field.",
    teach: [
      "Think of a machine that prints maps. You type in a formula with z, and out come two maps of the same land. On one the level curves are drawn, U. On the other the paths straight downhill, W. You did nothing for it, and every map is a true field of some pieces of metal. Your only work is to look which metal fits.",
      "How do you get the two? Write z = x + i y and multiply out. With z² that makes x × x + 2 × x × i y + i y × i y. The last piece has i × i = −1 in it, so it is −y². Sort: x² − y² without i, and 2 x y with i. At x = 3, y = 2 that is U = 5 and W = 12.",
      "The field is how steep U is. Along x the slope of x² is 2 x. Along y the slope of −y² is −2 y. The two stand at a right angle, so the strength is the root of (2 x)² + (2 y)², which is twice the distance from the center.",
      "To follow a field line, keep W. To stay at one voltage, keep U. Where they cross, they cross at a right angle.",
    ],
    see: {
      demo: { plot: "saddlefield" },
      guess: "Set c to 5 and k to 12. Then x² − y² = 5 and 2 x y = 12. Where must the two curves cross? Try small whole numbers in your head first.",
      saw: "They cross at x = 3, y = 2. There one slope is 1.5 and the other −0.67, and multiplied they give −1. That is the sign of a right angle. Change c and k as you like, and it stays −1.",
    },
    plan: [
      "Is a voltage asked, a line, or the strength of the field?",
      "Voltage: put the place into U. Field line: W has the same value all along it.",
      "Strength: first the slope of U along x and along y, then put in the place, then Pythagoras.",
      "Test signs at an easy point, such as x = 0.",
    ],
    say: {
      ask: "What do the two parts of f(z) have to do with electricity?",
      points: ["Each part obeys the rule for empty space, so each can be a voltage", "Lines where one part is constant are lines of equal voltage", "Lines where the other part is constant cross them at right angles, so they are field lines", "You then look for metal that fits along a line of equal voltage"],
      model: "If I write a smooth formula of x + i y and sort it, I get an ordinary part and a part with i. Each of them alone has bends that add up to zero, so each is a possible voltage in empty space. If I take the ordinary part as the voltage, its level curves show where I could put metal. The curves of the other part cross them everywhere at a right angle, and that is what field lines do.",
    },
    step: "Why the two parts belong together",
    before: { lesson: "algebra", what: "numbers with i, and how to multiply them" },
    make: (r, level): Made | null => {
      const [a, b, c] = r.pick(TRIPLES), x = a * r.sign(), y = b * r.sign(), len = c, turn = Math.atan2(y, x);
      if (level === 1) {
        const kind = r.int(0, 2), U = x * x - y * y, W = 2 * x * y, X = inBrackets(x), Y = inBrackets(y);
        if (kind === 2) {
          return {
            question: `In a flat region the voltage is U = x² − y², in volts and meters. How strong is the field at x = ${num(x)}, y = ${num(y)}?`,
            right: { value: 2 * len, why: `The slopes are 2 x = ${num(2 * x)} and −2 y = ${num(-2 * y)}, at a right angle: √(${num(2 * a)}² + ${num(2 * b)}²) = ${num(2 * len)} V/m.` },
            wrong: [
              { value: Math.abs(U), why: "That is the size of the voltage there. The field is its slope, so find the slopes first.", mistake: "value-for-slope", work: [`${X}² − ${Y}² = ${num(U)}`] },
              { value: 2 * a + 2 * b, why: "You added the two slopes as plain numbers. They stand at a right angle.", mistake: "arrows-as-numbers", work: [`${num(2 * a)} + ${num(2 * b)} = ${num(2 * a + 2 * b)}`] },
              { value: len, why: "That is the distance from the center. The slope of x² is 2 x, not x, so the field is twice that.", mistake: "stopped-early", work: [`√(${num(a)}² + ${num(b)}²) = ${num(len)}`] },
              { value: 4 * len * len, why: "That is the square of the field. The root is still missing.", mistake: "stopped-early", work: [`${num(2 * a)}² + ${num(2 * b)}² = ${num(4 * len * len)}`] },
            ],
            typed: { unit: "V/m", hint: "How steep is x² along x, and −y² along y? Then put the two together like the sides of a right triangle." },
            solution: [`Along x the slope of x² is 2 x = ${num(2 * x)}. Along y the slope of −y² is −2 y = ${num(-2 * y)}.`, `The field has these two parts, turned downhill. For its strength the signs do not matter.`, `√(${num(2 * a)}² + ${num(2 * b)}²) = √${num(4 * len * len, 4)} = ${num(2 * len)} V/m.`],
            sense: `The point is ${num(len)} m from the center, and the field is twice that number, as everywhere in this field.`,
            proof: () => steepness((p, q) => p * p - q * q, x, y),
          };
        }
        const real = kind === 0, v = real ? U : W;
        return {
          question: `Take f = z² with z = x + i y. What is ${real ? "U, its ordinary part," : "W, its part with i,"} at x = ${num(x)}, y = ${num(y)}?`,
          right: { value: v, why: real ? `U = x² − y² = ${num(x * x)} − ${num(y * y)} = ${num(U)}.` : `W = 2 x y = 2 × ${X} × ${Y} = ${num(W)}.` },
          wrong: [
            real ? { value: x * x + y * y, why: "You lost the minus sign. It comes from i × i = −1.", mistake: "sign-lost", work: [`${num(x * x)} + ${num(y * y)} = ${num(x * x + y * y)}`] } : { value: x * y, why: "The product of x and i y turns up twice when you multiply out, so there is a 2.", mistake: "part-left-out", work: [`${X} × ${Y} = ${num(x * y)}`] },
            { value: real ? W : U, why: `That is the ${real ? "part with i" : "ordinary part"}. The question asks for the other one.`, mistake: "upside-down", work: [real ? `2 × ${X} × ${Y} = ${num(W)}` : `${num(x * x)} − ${num(y * y)} = ${num(U)}`] },
            real ? { value: (x - y) ** 2, why: "You took the difference first and squared it. That is not the same as the difference of the squares.", mistake: "upside-down", work: [`(${num(x)} − ${Y})² = ${num((x - y) ** 2)}`] } : { value: -W, why: "A minus sign too many or too few. Count them: plus times minus is minus, minus times minus is plus.", mistake: "sign-lost", work: [`${num(-W)}`] },
          ],
          typed: { unit: "", hint: "Multiply out (x + i y)(x + i y), and use i × i = −1." },
          solution: [`(x + i y)² = x² + 2 i x y + i² y², and i² = −1.`, `Sorted: x² − y² without i, and 2 x y with i.`, real ? `U = ${num(x * x)} − ${num(y * y)} = ${num(U)}.` : `W = 2 × ${X} × ${Y} = ${num(W)}.`],
          sense: "Squaring doubles the angle and squares the length. That is another way to check it.",
          proof: () => len * len * (real ? Math.cos(2 * turn) : Math.sin(2 * turn)),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const R = r.pick([5, 10, 15, 20, 25, 30, 40, 50]), V0 = r.pick([200, 400, 500, 1000, 2000, 3000, 5000, 8000]), part = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), d = R * part, E = (2 * V0 * d * 1e-3) / (R * 1e-3) ** 2;
          return {
            question: `Four long metal rods stand around a beam of particles, by turns at +${num(V0)} and −${num(V0)} volts. Between them the voltage is C (x² − y²). The nearest points of the rods are ${R} mm from the center line, so C is ${num(V0)} divided by the square of that distance. How strong is the field ${num(d)} mm from the center line, in thousands of volts per meter?`,
            right: { value: E / 1000, why: `C = ${num(V0)} / ${num(R / 1000)}² = ${num(V0 / (R / 1000) ** 2, 4)} V/m². The field is 2 C r = 2 × ${num(V0 / (R / 1000) ** 2, 4)} × ${num(d / 1000)} = ${num(E)} V/m.` },
            wrong: [
              { value: E / 2000, why: "The 2 is missing. The slope of x² is 2 x.", mistake: "stopped-early", work: [`C r = ${num(E / 2)}`] },
              { value: V0 / R, why: "You divided the voltage by the distance, as between two flat plates. Here the field is not even. It is zero in the middle and grows outward.", mistake: "grows-evenly", work: [`${num(V0)} / ${num(R / 1000)} = ${num((V0 / R) * 1000)}`] },
              { value: (V0 * part * part) / 1000, why: "That is a voltage, C r², in thousands of volts. The field is its slope.", mistake: "value-for-slope", work: [`C r² = ${num(V0 * part * part)} V`] },
            ],
            typed: { unit: "thousand V/m", hint: "First C, in volts for each square meter. Then the slopes: the field of C (x² − y²) is 2 C times the distance from the center line." },
            solution: [`At the nearest point of a plus rod, y is 0 and x is ${R} mm. There C x² must be ${num(V0)} V, so C = ${num(V0)} / ${num(R / 1000)}² = ${num(V0 / (R / 1000) ** 2, 4)} V/m².`, "The slopes of C (x² − y²) are 2 C x and −2 C y. Together that is 2 C times the distance from the center line.", `E = 2 × ${num(V0 / (R / 1000) ** 2, 4)} × ${num(d / 1000)} = ${num(E)} V/m, or ${num(E / 1000)} thousand.`],
            sense: "Twice as far from the center line, twice the push. That is what makes four rods a lens for particles.",
            proof: () => { const C = V0 / (R * 1e-3) ** 2, t = 0.7; return steepness((p, q) => C * (p * p - q * q), d * 1e-3 * Math.cos(t), d * 1e-3 * Math.sin(t)) / 1000; },
          };
        }
        const x1 = r.int(1, 9), y1 = r.int(1, 9), line = kind === 1;
        if (line) {
          const x2 = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 0.5]), y2 = (x1 * y1) / x2;
          if (x2 === x1 || y2 > 40 || y1 === y2) return null;
          return {
            question: `In the field with the voltage U = x² − y² a field line runs through the point x = ${x1}, y = ${y1}. How high is the same line at x = ${num(x2)}?`,
            right: { value: y2, why: `Along a field line 2 x y stays the same, here ${2 * x1 * y1}. So y = ${x1 * y1} / ${num(x2)} = ${num(y2)}.` },
            wrong: [
              ...(x2 * x2 - x1 * x1 + y1 * y1 > 0 ? [{ value: Math.sqrt(x2 * x2 - x1 * x1 + y1 * y1), why: "You kept x² − y². That stays the same along a line of equal voltage. A field line crosses those.", mistake: "value-for-slope", work: [`x² − y² = ${num(x1 * x1 - y1 * y1)}`, `y = ${num(Math.sqrt(x2 * x2 - x1 * x1 + y1 * y1))}`] }] : []),
              { value: (y1 * x2) / x1, why: "You let y grow in step with x. That would be a straight line through the center. Here the product stays the same, so y shrinks when x grows.", mistake: "grows-evenly", work: [`${y1} × ${num(x2)} / ${x1} = ${num((y1 * x2) / x1)}`] },
              { value: (2 * x1 * y1) / x2, why: "The 2 stands on both sides, 2 x y = 2 x y, so it drops out.", mistake: "part-left-out", work: [`${2 * x1 * y1} / ${num(x2)} = ${num((2 * x1 * y1) / x2)}`] },
            ],
            typed: { unit: "", hint: "Which part of z² stays the same along a field line, if the other part is the voltage?" },
            solution: ["The voltage is the ordinary part of z². So the field lines are the curves where the part with i, 2 x y, stays the same.", `Here 2 × ${x1} × ${y1} = ${2 * x1 * y1}.`, `At x = ${num(x2)}: 2 × ${num(x2)} × y = ${2 * x1 * y1}, so y = ${num(y2)}.`],
            sense: `${y2 < y1 ? "Farther to the right the line lies lower" : "Closer to the middle the line lies higher"}, as in the graph of the lesson.`,
            // Another way: walk along the field in small steps. dy/dx is the slope along y over the slope along x.
            proof: () => { const n = 20000, h = (x2 - x1) / n; let y = y1, x = x1; for (let i = 0; i < n; i++) { const mid = y + (-y / x) * (h / 2); y += (-mid / (x + h / 2)) * h; x += h; } return y; },
          };
        }
        const y2 = r.pick([0, 1, 2, 3, 4, 5, 6, 8, 10]), C = x1 * x1 - y1 * y1, x2 = Math.sqrt(C + y2 * y2);
        if (C <= 0 || y1 === y2) return null;
        return {
          question: `You want to bend a sheet of metal so that it lies along a line of equal voltage of U = x² − y². It is to pass through the point x = ${x1}, y = ${y1}. At which x, to the right of the center, must it be when y = ${y2}?`,
          right: { value: x2, why: `Along the sheet x² − y² stays ${x1 * x1} − ${y1 * y1} = ${C}. So x² = ${C} + ${y2 * y2} = ${C + y2 * y2}, and x = ${num(x2)}.` },
          wrong: [
            ...(y2 ? [{ value: (x1 * y1) / y2, why: "You kept the product 2 x y. That belongs to the field lines, and they cross the metal at a right angle.", mistake: "value-for-slope", work: [`${x1} × ${y1} / ${y2} = ${num((x1 * y1) / y2)}`] }] : []),
            { value: C + y2 * y2, why: "That is x². The root is still missing.", mistake: "stopped-early", work: [`x² = ${C + y2 * y2}`] },
            ...(C - y2 * y2 > 0 && y2 ? [{ value: Math.sqrt(C - y2 * y2), why: "The sign got turned around. From x² − y² = C it follows that x² = C + y².", mistake: "sign-lost", work: [`x² = ${C} − ${y2 * y2} = ${C - y2 * y2}`] }] : []),
            { value: Math.abs(x1 + y2 - y1), why: "You moved x and y by the same amount. The difference of the squares stays the same, not the difference itself.", mistake: "grows-evenly", work: [`${x1} ${y2 < y1 ? "−" : "+"} ${Math.abs(y2 - y1)} = ${x1 + y2 - y1}`] },
            { value: x1, why: "Then y could not have changed. When y changes, x has to change as well, so that x² − y² stays the same.", mistake: "part-left-out", work: [`Straight up from the point: x = ${x1}`] },
          ],
          typed: { unit: "", hint: "What is x² − y² at the given point? It has to be the same all along the metal." },
          solution: ["A piece of metal has one voltage. So it has to lie along a curve where x² − y² stays the same.", `At the given point that is ${x1}² − ${y1}² = ${C}.`, `At y = ${y2}: x² = ${C} + ${y2}² = ${C + y2 * y2}, so x = ${num(x2)}.`],
          sense: `${y2 > y1 ? "Higher up the sheet bends away from the middle line" : "Lower down the sheet comes closer to the middle"}, and it is closest at y = 0.`,
          proof: () => { const n = 20000, h = (y2 - y1) / n; let x = x1, y = y1; for (let i = 0; i < n; i++) { const mid = x + (y / x) * (h / 2); x += ((y + h / 2) / mid) * h; y += h; } return x; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const E = 3 * len * len, U = x ** 3 - 3 * x * y * y;
        return {
          question: `The formula z³ gives the voltage U = x³ − 3 x y², with x and y in centimeters and U in volts. Six long rods set around a line make such a field. How strong is it at x = ${num(x)}, y = ${num(y)}?`,
          right: { value: E, why: `The slope of z³ is 3 z², and its length is 3 times the square of the distance: 3 × ${num(len)}² = ${num(E)} V/cm.` },
          wrong: [
            { value: 2 * len, why: "That is the rule for z². With z³ the slope is 3 z², so the field grows with the square of the distance.", mistake: "grows-evenly", work: [`2 × ${num(len)} = ${num(2 * len)}`] },
            { value: Math.abs(U), why: "That is the size of the voltage. The field is its slope.", mistake: "value-for-slope", work: [`${inBrackets(x)}³ − 3 × ${inBrackets(x)} × ${inBrackets(y)}² = ${num(U)}`] },
            { value: 3 * Math.abs(x * x - y * y), why: "That is only the slope along x. There is one along y, too, 6 x y.", mistake: "part-left-out", work: [`3 x² − 3 y² = ${num(3 * (x * x - y * y))}`] },
            { value: 3 * Math.abs(x * x - y * y) + 6 * Math.abs(x * y), why: "You added the two slopes as plain numbers. They stand at a right angle.", mistake: "arrows-as-numbers", work: [`${num(3 * Math.abs(x * x - y * y))} + ${num(6 * Math.abs(x * y))} = ${num(3 * Math.abs(x * x - y * y) + 6 * Math.abs(x * y))}`] },
          ],
          typed: { unit: "V/cm", hint: "Either find the slopes along x and y and use Pythagoras. Or use that the slope of z³ is 3 z², and ask how long that is." },
          solution: [`Along x the slope is 3 x² − 3 y² = ${num(3 * (x * x - y * y))}. Along y it is −6 x y = ${num(-6 * x * y)}.`, `At a right angle: √(${num(3 * Math.abs(x * x - y * y))}² + ${num(6 * Math.abs(x * y))}²) = ${num(E)} V/cm.`, `The short way: the slope of z³ is 3 z². The length of z is √(${num(a)}² + ${num(b)}²) = ${num(len)}, so 3 × ${num(len)}² = ${num(E)}.`],
          sense: "Near the center line this field is weaker than that of four rods, and farther out it grows faster.",
          proof: () => steepness((p, q) => p ** 3 - 3 * p * q * q, x, y),
        };
      }
      const s = r.not(-6, 6, [-1, 0, 1]), px = (a - s) / 2, py = b / 2;
      if (kind === 1) {
        if (Math.abs(px * px - py * py + s * px) < 0.5) return null;
        return {
          question: `An even field and the field of z² are added: the voltage is U = x² − y² ${plus(s)} x, in volts and meters. How strong is the field at x = ${num(px)}, y = ${num(py)}?`,
          right: { value: c, why: `Along x the slope is 2 x ${plus(s)} = ${num(a)}, along y it is −2 y = ${num(-b)}. At a right angle that makes ${num(c)} V/m.` },
          wrong: [
            { value: 2 * Math.hypot(px, py), why: "You used twice the distance from the center. That holds for z² alone. The even field adds to the slope along x.", mistake: "part-left-out", work: [`2 × √(${inBrackets(px)}² + ${num(py)}²) = ${num(2 * Math.hypot(px, py))}`] },
            { value: a + b, why: "You added the two slopes as plain numbers. They stand at a right angle.", mistake: "arrows-as-numbers", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`] },
            { value: 2 * Math.hypot(px, py) + Math.abs(s), why: "You added the strengths of the two fields. They point in different directions, so add their parts first.", mistake: "arrows-as-numbers", work: [`${num(2 * Math.hypot(px, py))} + ${Math.abs(s)} = ${num(2 * Math.hypot(px, py) + Math.abs(s))}`] },
            { value: Math.abs(px * px - py * py + s * px), why: "That is the size of the voltage at the point. The field is its slope.", mistake: "value-for-slope", work: [`U = ${num(px * px - py * py + s * px)} V`] },
          ],
          typed: { unit: "V/m", hint: "Find the slope of the whole voltage along x and along y. What does the straight piece bring?" },
          solution: [`Along x: the slope of x² is 2 x, and the straight piece brings ${num(s)}. Together 2 × ${inBrackets(px)} ${plus(s)} = ${num(a)}.`, `Along y: the slope of −y² is −2 y = ${num(-b)}.`, `√(${num(a)}² + ${num(b)}²) = ${num(c)} V/m.`],
          sense: `This is the old field with its center moved to x = ${num(-s / 2)}. From there the point is ${num(c / 2)} m away, and twice that is ${num(c)}.`,
          proof: () => steepness((p, q) => p * p - q * q + s * p, px, py),
        };
      }
      const [qx, qy] = [r.int(1, 6), r.int(1, 6)], W = 2 * qx * qy + s * qy;
      if (W === 0) return null;
      return {
        question: `The voltage is U = x² − y² ${plus(s)} x. Its field lines are the curves on which W stays the same, where U + i W is one formula in z. How large is W at x = ${qx}, y = ${qy}? Take W = 0 at the center.`,
        right: { value: W, why: `The formula is z² ${plus(s)} z. Its part with i is 2 x y ${plus(s)} y = ${2 * qx * qy} ${plus(s * qy)} = ${num(W)}.` },
        wrong: [
          { value: 2 * qx * qy, why: `That is the part of z² alone. The piece ${num(s)} x belongs to ${num(s)} z, and that also has a part with i.`, mistake: "part-left-out", work: [`2 × ${qx} × ${qy} = ${2 * qx * qy}`] },
          { value: 2 * qx * qy - s * qy, why: `The sign turned around. ${num(s)} z = ${num(s)} x ${plus(s)} i y, with the same sign in both parts.`, mistake: "sign-lost", work: [`${2 * qx * qy} ${plus(-s * qy)} = ${num(2 * qx * qy - s * qy)}`] },
          { value: qx * qx - qy * qy + s * qx, why: "That is U, the voltage. W is the other part.", mistake: "value-for-slope", work: [`${qx * qx} − ${qy * qy} ${plus(s * qx)} = ${num(qx * qx - qy * qy + s * qx)}`] },
          { value: 2 * qx * qy + s * qx, why: "The straight piece of W goes with y. In z = x + i y it is the y that stands beside the i.", mistake: "upside-down", work: [`${2 * qx * qy} ${plus(s * qx)} = ${num(2 * qx * qy + s * qx)}`] },
        ],
        typed: { unit: "", hint: `Which formula in z has the ordinary part x² − y² ${plus(s)} x? Then read off its part with i.` },
        solution: [`x² − y² is the ordinary part of z², and ${num(s)} x is the ordinary part of ${num(s)} z. So the formula is z² ${plus(s)} z.`, `The part with i of z² is 2 x y, and that of ${num(s)} z is ${num(s)} y.`, `W = 2 × ${qx} × ${qy} ${plus(s)} × ${qy} = ${num(W)}.`],
        sense: "Check with the rule of the lesson: the slope of U along x must be the slope of W along y. Both are 2 x plus the fixed number.",
        // Another way: start at the center, where W is 0, and add up its slopes, which the slopes of U give.
        proof: () => { const U = (p: number, q: number) => p * p - q * q + s * p, n = 2000; let w = 0; for (let i = 0; i < n; i++) w += -slope((q) => U(((i + 0.5) / n) * qx, q), 0) * (qx / n); for (let i = 0; i < n; i++) w += slope((p) => U(p, ((i + 0.5) / n) * qy), qx) * (qy / n); return w; },
      };
    },
  },
  {
    id: "rods-and-wires", name: "Long wires and rods",
    spot: "Something long and round: a charged wire, two of them, or a metal rod that lies across an even field.",
    teach: [
      "Everything long follows one power of the distance less than the same thing made round like a ball. A ball sends its field out in all directions, over a skin that grows with r². A wire sends it only sideways, through a can that grows with r. So the field of a wire goes with 1/r. Twice as far, half as strong, not a quarter.",
      "Now lay a bare metal rod across an even field. Its free charge shifts, plus to one side and minus to the other, until the rod is at one voltage. From outside that is two long wires with opposite charge, very close together: a flat dipole. One wire goes with 1/r, so the pair goes with 1/r².",
      "How strong is it? Just strong enough to keep the skin level. In front of the rod it adds E₀ a²/x², at the side it takes that much away. At the skin a²/x² is 1. So in front there are two parts, 2 E₀, and at the side nothing. For a ball it was 3 E₀.",
      "The field lines tell the same. The rod catches every line from a strip twice as wide as itself. Twice as many lines on its width is twice the field.",
    ],
    see: {
      demo: { plot: "rodlines" },
      guess: "Set the height of the line to 1, the same as the radius of the rod. Does it just touch the top of the rod, or does it end somewhere on its face? And which line just touches the top?",
      saw: "The line from height 1 ends on the face, at height 0.5. Only the line from height 2 just reaches the top. A line from 2.5 passes the top at height 2, for it is pulled down a little as it goes over.",
    },
    plan: [
      "Is it long like a wire or round like a ball? Long means the flat rules.",
      "One charged wire: the field goes with 1/r.",
      "A rod across an even field: in front E₀ (1 + a²/x²), at the side E₀ (1 − a²/x²), measured from the middle of the rod.",
      "Two thick rods: replace each by a thin wire a little closer to the other. Measure from the plane halfway between them. If the middle of a rod is x₀ away, its wire is b away, with b² = x₀² − (radius)².",
      "Far away the rod must be forgotten, and at its front the field is 2 E₀. Check your answer against both.",
    ],
    say: {
      ask: "A thin hair of metal and a thick metal pipe both lie across the same even field. At the front of which one is the field stronger?",
      points: ["Both double the field at their front", "The radius drops out, because at the skin a²/x² is always 1", "The thick one disturbs the field farther out", "The hair does it only close by"],
      model: "At the front of both it is the same, twice the old field. The rod adds a part that goes with a² over x². Right at the skin the distance from the middle is just the radius, so that part is 1, for any rod. The size matters only for how far out you notice it. The hair is forgotten a millimeter away, and around the pipe the field is changed many centimeters out.",
    },
    step: "Going deeper: three of them worked out",
    before: { lesson: "gauss-law", what: "why the field of a long wire goes with 1/r" },
    make: (r, level): Made | null => {
      /** The field of a rod across an even field of 1, made of two real wires close together that keep its skin level. Radius 1. */
      const rod = (x: number, y: number) => {
        const s = 1e-3, V = (k: number, p: number, q: number) => p - k * (Math.log(Math.hypot(p + s, q)) - Math.log(Math.hypot(p - s, q)));
        const k = solve((n) => V(n, 1, 0) - V(n, 0, 1), 0, 1e5);
        return Math.hypot(slope((p) => V(k, p, y), x), slope((q) => V(k, x, q), y));
      };
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [what, u, starts, fields] = r.pick([["a long charged wire", "cm", [2, 4, 5, 10, 20], [60, 120, 180, 240, 300, 600]], ["a power line on tall masts", "m", [2, 4, 5, 10], [1200, 1800, 2400, 3000, 6000]], ["a long charged thread in a spinning mill", "mm", [5, 10, 20], [600, 900, 1200, 3000]]] as const), r1 = r.pick(starts), E = r.pick(fields), n = r.pick([2, 3, 4, 5, 10, 1.5, 2.5]), closer = r.chance(0.3), [d1, d2] = closer ? [r1 * n, r1] : [r1, r1 * n], E2 = closer ? E * n : E / n;
          return {
            question: `${num(d1)} ${u} from ${what} the field is ${num(E)} V/m. How strong is it ${num(d2)} ${u} away?${u === "m" ? " Leave the ground and the other wires out." : ""}`,
            right: { value: E2, why: `The field of a long wire goes with 1/r. The distance changes by a factor of ${num(n)}, and so does the field: ${num(E2)} V/m.` },
            wrong: [
              { value: closer ? E * n * n : E / (n * n), why: "That is the inverse square of a single small charge. A long wire goes with 1/r.", mistake: "ball-rule-for-rod", work: [`${num(E)} ${closer ? "×" : "/"} ${num(n)}² = ${num(closer ? E * n * n : E / (n * n))}`] },
              { value: closer ? E / n : E * n, why: closer ? "Closer to the wire the field must be stronger." : "Farther from the wire the field must be weaker.", mistake: "upside-down", work: [`${num(E)} ${closer ? "/" : "×"} ${num(n)} = ${num(closer ? E / n : E * n)}`] },
            ],
            typed: { unit: "V/m", hint: "The lines of a wire spread only sideways. How does the way around the wire grow with the distance?" },
            solution: ["The field lines of a long wire run straight out to the sides. At a distance r they pass through a can with the way around 2 π r.", `So the field goes with 1/r. The distance goes from ${num(d1)} to ${num(d2)} ${u}, a factor of ${num(n)}.`, `${num(E)} ${closer ? "×" : "/"} ${num(n)} = ${num(E2)} V/m.`],
            sense: "Its voltage goes with ln r, the ordinary part of ln z, and the slope of ln r is 1/r.",
            proof: () => { const V = (d: number) => Math.log(d); return (E * slope(V, d2, 1e-6 * d2)) / slope(V, d1, 1e-6 * d1); },
          };
        }
        const [thing, radii] = r.pick([["A bare copper wire", [0.5, 1, 1.5, 2]], ["A steel knitting needle", [1, 1.5, 2, 3]], ["A metal curtain rod", [6, 8, 10, 12]], ["A long metal pipe", [10, 15, 20, 25]], ["A steel flagpole on wooden blocks", [20, 25, 30, 40]]] as const), a = r.pick(radii), E0 = r.pick([100, 150, 200, 300, 400, 500, 600, 800, 1000, 1200, 2000, 5000]);
        if (kind === 1) return {
          question: `${thing} with a radius of ${num(a)} mm lies across an even field of ${num(E0)} V/m. How strong is the field right at its front, where the field meets it head on?`,
          right: { value: 2 * E0, why: `The rod adds E₀ a²/x², and at the skin x = a. So there the field is E₀ + E₀ = ${num(2 * E0)} V/m.` },
          wrong: [
            { value: 3 * E0, why: "Three times is the rule for a metal ball. A long rod makes it only twice as strong.", mistake: "ball-rule-for-rod", work: [`3 × ${num(E0)} = ${num(3 * E0)}`] },
            { value: E0, why: "That is the old field alone. The charge that has shifted to the front adds as much again.", mistake: "part-left-out", work: [`Still ${num(E0)} V/m`] },
            { value: 4 * E0, why: "You doubled twice. The old field and the part of the rod are one E₀ each.", mistake: "upside-down", work: [`2 × 2 × ${num(E0)} = ${num(4 * E0)}`] },
          ],
          typed: { unit: "V/m", hint: "E₀ (1 + a²/x²), and right at the skin x is a." },
          solution: ["In front of a rod the field is E₀ (1 + a²/x²), with x from the middle of the rod.", `At the skin x = a = ${num(a)} mm, so a²/x² = 1.`, `E = 2 × ${num(E0)} = ${num(2 * E0)} V/m. The radius drops out.`],
          sense: "A hair of metal and a thick pipe do the same at their front. They differ only in how far out you notice them.",
          proof: () => E0 * rod(1.00001, 0),
        };
        const wide = a, y = r.int(1, Math.floor(a) - 1), back = r.chance(0.5);
        if (a < 6) return null;
        return {
          question: `${thing} with a radius of ${wide} mm lies across an even field. ${back ? `One field line ends on the metal, ${y} mm above its middle line. How high above the middle line did it run when it was still far away, in millimeters?` : `A field line comes in ${2 * y} mm above its middle line. It ends on the metal. At which height, in millimeters?`}`,
          right: { value: back ? 2 * y : y, why: `Along a field line y + a² y/r² stays the same. Far away that is the height itself, on the rod it is 2 y. So ${back ? `it came in at 2 × ${y} = ${2 * y} mm` : `2 y = ${2 * y}, and y = ${y} mm`}.` },
          wrong: [
            { value: back ? y : 2 * y, why: "Then the line would run straight. But the charge on the rod pulls the lines in, so they bend toward the middle.", mistake: "part-left-out", work: ["Straight on at the same height"] },
            { value: back ? 3 * y : (2 * y) / 3, why: "You used the 3 of a metal ball. For a rod the number is 2.", mistake: "ball-rule-for-rod", work: [back ? `3 × ${y} = ${3 * y}` : `${2 * y} / 3 = ${num((2 * y) / 3)}`] },
            { value: back ? y / 2 : 4 * y, why: "It went the wrong way. The rod catches lines from a strip that is wider than itself, so they come in higher than they end.", mistake: "upside-down", work: [back ? `${y} / 2 = ${num(y / 2)}` : `2 × ${2 * y} = ${4 * y}`] },
          ],
          typed: { unit: "mm", hint: "The rod catches the lines from a strip twice as wide as itself." },
          solution: ["Along a field line W = y + a² y/r² stays the same, with r the distance from the middle.", "Far away r is huge, so W is the height itself. On the skin r = a, so W is 2 y.", back ? `So far away the line was at 2 × ${y} = ${2 * y} mm.` : `So 2 y = ${2 * y} mm, and the line ends at ${y} mm.`],
          sense: `The highest line that still ends on the rod comes in at ${2 * wide} mm, twice the radius.`,
          // Another way: walk along the field from far away until the skin is reached.
          proof: () => { const from = (h: number) => { let [p, q] = [-60, h]; for (let i = 0; i < 40000 && p * p + q * q > 1; i++) { const d = p * p + q * q, ex = 1 - (q * q - p * p) / (d * d), ey = (2 * p * q) / (d * d), s = 0.002 * Math.max(1, Math.sqrt(d) / 3) / Math.hypot(ex, ey); p += ex * s; q += ey * s; } return q; }; return back ? wide * solve((h) => from(h) - y / wide, y / wide, 2.2) : wide * from((2 * y) / wide); },
        };
      }
      if (level === 2) {
        const a = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), n = r.pick([1.5, 2, 2.5, 3, 4, 5]), x = a * n, E0 = r.pick([100, 200, 300, 400, 500, 600, 800, 1000, 1200, 2000, 3000, 5000]), front = r.chance(0.6), share = 1 / (n * n), E = E0 * (front ? 1 + share : 1 - share), thing = r.pick(["A long metal rod", "A copper pipe", "A metal pole", "A bare cable"]);
        return {
          question: `${thing} with a radius of ${num(a)} cm lies across an even field of ${num(E0)} V/m. How strong is the field ${num(x)} cm from its middle, ${front ? "straight in front of it, along the field" : "straight beside it, at a right angle to the field and to the rod"}?`,
          right: { value: E, why: `The rod ${front ? "adds" : "takes away"} a²/x² = ${num(share, 5)} of the old field: ${num(E0)} × (1 ${front ? "+" : "−"} ${num(share, 5)}) = ${num(E, 4)} V/m.` },
          wrong: [
            { value: E0 * share, why: "That is only what the rod brings. The old even field is still there.", mistake: "part-left-out", work: [`${num(E0)} × ${num(share, 5)} = ${num(E0 * share, 4)}`] },
            { value: E0 * (front ? 1 + 2 / n ** 3 : 1 - 1 / n ** 3), why: `That is the rule for a metal ball, with the cube of the distance. A long rod goes with the square${front ? ", and without the 2" : ""}.`, mistake: "ball-rule-for-rod", work: [`${num(E0)} × (1 ${front ? "+ 2 ×" : "−"} ${num(1 / n ** 3, 4)}) = ${num(E0 * (front ? 1 + 2 / n ** 3 : 1 - 1 / n ** 3), 4)}`] },
            { value: E0 * (front ? 1 + 1 / n : 1 - 1 / n), why: "You divided by the distance once. The part of the rod goes with a²/x².", mistake: "grows-evenly", work: [`a/x = ${num(1 / n, 4)}`] },
            { value: front ? 2 * E0 : E0 * (1 + share), why: front ? "That is the field right at the skin. You are farther away." : "The size is right. But beside the rod its field points against the old one.", mistake: front ? "part-left-out" : "sign-lost", work: [front ? `2 × ${num(E0)} = ${num(2 * E0)}` : `${num(E0)} × (1 + ${num(share, 5)}) = ${num(E0 * (1 + share), 4)}`] },
          ],
          typed: { unit: "V/m", hint: front ? "E₀ (1 + a²/x²), with x measured from the middle of the rod." : "Beside the rod its own field points against the old one: E₀ (1 − a²/x²)." },
          solution: [`Two fields add up: the even one, ${num(E0)} V/m, and that of the charge which has shifted in the rod.`, `The second one is E₀ a²/x². You are ${num(n)} radii from the middle, so that is ${num(E0)} / ${num(n)}² = ${num(E0 * share, 4)} V/m.`, `${front ? "In front of the rod it points along the old field" : "Beside the rod it points against the old field"}: ${num(E0)} ${front ? "+" : "−"} ${num(E0 * share, 4)} = ${num(E, 4)} V/m.`],
          sense: `At the skin it would be ${front ? num(2 * E0) : 0}, far away ${num(E0)}. The answer has to lie between the two.`,
          proof: () => E0 * (front ? rod(n, 0) : rod(0, n)),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [R, b, m] = r.pick(TRIPLES), k = r.pick([0.5, 1, 1.5, 2]), rad = R * k, mid = m * k, wire = b * k;
        if (mid > 40) return null;
        return {
          question: `Two long round metal rods with a radius of ${num(rad)} cm run side by side, one plus and one minus. Their middle lines are ${num(2 * mid)} cm apart. The field outside is that of two thin wires inside the rods. How far apart are these two wires, in centimeters?`,
          right: { value: 2 * wire, why: `With b for the distance of each wire from the plane halfway: b² = ${num(mid)}² − ${num(rad)}² = ${num(wire * wire, 6)}, so b = ${num(wire)}, and the wires are ${num(2 * wire)} cm apart.` },
          wrong: [
            { value: 2 * mid, why: "Those are the middles of the rods. But plus and minus pull each other to the sides that face, so the wires lie closer together.", mistake: "part-left-out", work: [`2 × ${num(mid)} = ${num(2 * mid)}`] },
            { value: wire, why: "That is how far one wire lies from the plane halfway between them. The two wires are twice as far apart.", mistake: "stopped-early", work: [`√(${num(mid)}² − ${num(rad)}²) = ${num(wire)}`] },
            { value: 2 * Math.hypot(mid, rad), why: "You added the squares. That would put the wires farther apart than the middles.", mistake: "sign-lost", work: [`√(${num(mid)}² + ${num(rad)}²) = ${num(Math.hypot(mid, rad))}`] },
            { value: 2 * (mid - rad), why: "That is the gap between the two rods. The wires lie inside the metal.", mistake: "upside-down", work: [`${num(2 * mid)} − ${num(2 * rad)} = ${num(2 * (mid - rad))}`] },
          ],
          typed: { unit: "cm", hint: "In the lesson the circle around x₀ has a radius with the square x₀² − b². Here x₀ and the radius are given." },
          solution: [`Measure from the plane halfway between the rods. The middle of each rod is at x₀ = ${num(mid)} cm.`, `The lesson found: radius² = x₀² − b², where b is the place of the thin wire.`, `So b² = ${num(mid)}² − ${num(rad)}² = ${num(mid * mid, 6)} − ${num(rad * rad, 6)} = ${num(wire * wire, 6)}, and b = ${num(wire)} cm.`, `The two wires are 2 × ${num(wire)} = ${num(2 * wire)} cm apart.`],
          sense: `More than the gap of ${num(2 * (mid - rad))} cm and less than the ${num(2 * mid)} cm between the middles, as it must be.`,
          // Another way: the skin is level if the two distances have the same ratio at its nearest and its farthest point.
          proof: () => 2 * solve((q) => (mid - rad + q) / (q - (mid - rad)) - (mid + rad + q) / (mid + rad - q), (mid - rad) * 1.0001, mid + rad * 0.9999),
        };
      }
      if (kind === 1) {
        const a = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), p = r.pick([1, 2, 4, 5, 10, 16, 20, 25]), front = r.chance(0.6), f = Math.sqrt(100 / p), d = a * f;
        return {
          question: `A metal pole with a radius of ${num(a)} cm lies across an even field. You move away from it, ${front ? "straight along the field" : "straight to the side"}. How far from its middle is the field only ${p} percent ${front ? "stronger" : "weaker"} than without the pole?`,
          right: { value: d, why: `a²/x² must be ${num(p / 100)}, so x² = ${num(100 / p)} a² and x = ${num(f, 4)} × ${num(a)} = ${num(d)} cm.` },
          wrong: [
            { value: a * Math.cbrt((front ? 200 : 100) / p), why: "You used the rule for a metal ball, with the cube of the distance. A long pole goes with the square, so it is felt farther out.", mistake: "ball-rule-for-rod", work: [`${num(a)} × ∛${num((front ? 200 : 100) / p)} = ${num(a * Math.cbrt((front ? 200 : 100) / p))} cm`] },
            { value: (a * 100) / p, why: "You let the part of the pole fade evenly. It fades with the square, so you get there sooner.", mistake: "grows-evenly", work: [`${num(a)} × ${num(100 / p)} = ${num((a * 100) / p)} cm`] },
            { value: f, why: "That is the distance counted in radii. The question asks for centimeters.", mistake: "stopped-early", work: [`x = ${num(f, 4)} a`] },
          ],
          typed: { unit: "cm", hint: `The pole ${front ? "adds" : "takes away"} a²/x² of the old field. When is that ${num(p / 100)}?` },
          solution: [`The pole ${front ? "adds" : "takes away"} the share a²/x² of the old field.`, `It is to be ${p} percent: a²/x² = ${num(p / 100)}, so x²/a² = ${num(100 / p)}.`, `The root is ${num(f, 4)}, so x = ${num(f, 4)} × ${num(a)} = ${num(d)} cm.`],
          sense: "A ball of the same radius would be forgotten sooner, because its field fades with the cube.",
          proof: () => a * solve((x) => Math.abs((front ? rod(x, 0) : rod(0, x)) - 1) - p / 100, 1.001, 50),
        };
      }
      const a = r.pick([1, 2, 3, 4, 5, 10]), q = r.pick([1.25, 1.5, 2, 2.5, 3, 4, 5]), h = a * (q + 1 / q), top = a * q;
      return {
        question: `A metal rod with a radius of ${a} mm lies across an even field. A field line comes in ${num(h, 4)} mm above its middle line and passes over it. How high above the middle line is it when it is straight over the rod, in millimeters?`,
        right: { value: top, why: `Along the line y + a² y/r² = ${num(h, 4)}. Straight over the rod r = y, so y + ${a * a}/y = ${num(h, 4)}. That gives y = ${num(top)} mm.` },
        wrong: [
          { value: h, why: "That is its height far away. The rod pulls the line down a little as it passes.", mistake: "part-left-out", work: [`Straight on at ${num(h, 4)} mm`] },
          { value: h / 2, why: "Half the height is right for lines that end on the rod. This one comes in higher than twice the radius, so it passes.", mistake: "upside-down", work: [`${num(h, 4)} / 2 = ${num(h / 2)}`] },
          { value: a / q, why: `That is the other solution of the equation. It would lie inside the rod, whose radius is ${a} mm.`, mistake: "stopped-early", work: [`y = ${num(a / q)}`] },
        ],
        typed: { unit: "mm", hint: "Along a field line y + a² y/r² stays the same. Straight over the rod r is y." },
        solution: [`Along a field line W = y + a² y/r² stays the same. Far away it is ${num(h, 4)}.`, `Straight over the rod you are at x = 0, so r = y, and a² y/r² = ${a * a}/y.`, `y + ${a * a}/y = ${num(h, 4)}. Times y: y² − ${num(h, 4)} y + ${a * a} = 0.`, `The two solutions are ${num(top)} and ${num(a / q)}. The second lies inside the rod, so y = ${num(top)} mm.`],
        sense: `Check: ${num(top)} + ${a * a} / ${num(top)} = ${num(h, 4)}.`,
        proof: () => { let [x, y] = [-80 * a, h]; const A = a * a; while (x < 0) { const d = x * x + y * y, ex = 1 - (A * (y * y - x * x)) / (d * d), ey = (2 * A * x * y) / (d * d), s = (0.002 * Math.max(a, Math.sqrt(d) / 3)) / Math.hypot(ex, ey); x += ex * s; y += ey * s; } return y; },
      };
    },
  },
  {
    id: "corners-and-edges", name: "Quiet corners, strong edges",
    spot: "Two sheets of metal meet at an angle, or a plate ends, and the question is how strong the field is close to that place.",
    teach: [
      "Dab a crumpled sheet of paper with an inky sponge. The ridges take the ink, and the deep folds stay white. Field lines treat metal like that. They crowd on whatever sticks out, and few find their way into a fold.",
      "How strongly depends only on the open angle α between the two sides. The voltage has to be zero on both of them, and r^p sin(p θ) does that if p = 180° / α. The field is the slope of it, so it goes with r^(p − 1).",
      "Now read it off. A right-angled inside corner: p = 2, the field goes with r. Half as far from the corner, half the field. A fold of 60°: p = 3, the field goes with r², so a quarter. A flat plate, 180°: p = 1, r to the power 0, the same everywhere. Outside a square bar, 270°: p = 2/3, and the power is −1/3. Now the field grows as you come closer. And the edge of a thin plate, 360°: p = ½, so 1/√r.",
      "The power turns its sign just at 180°. That is the whole difference between shelter and danger.",
    ],
    see: {
      demo: { plot: "cornerfield" },
      guess: "At 90° the field 0.1 cm from the corner is a tenth of the field at 1 cm. Narrow the angle to 45°. Will it be a twentieth there, or much less? And what happens at 270°?",
      saw: "At 45° it is 0.001, a thousandth, because the field now goes with r³. At 180° it is 1.00 everywhere. At 270° it is 2.15 times as strong as at 1 cm, and at the edge of a thin sheet, 360°, 3.16 times.",
    },
    plan: [
      "Measure the open angle α, on the side where the field is. Inside corners have less than 180°, outside edges more.",
      "p = 180° / α. The voltage goes with r^p, the field with r^(p − 1).",
      "Take the ratio of the two distances and raise it to the power p − 1.",
      "Check: in an inside corner the field falls as you go in, at an outside edge it grows.",
    ],
    say: {
      ask: "Before the stormy season somebody has to set up a sensitive instrument on a metal roof with walls, corners and railings. Where should it stand, if strong electric fields must not reach it?",
      points: ["Not on anything that sticks out, for there the field lines crowd", "Deep in a corner where walls meet", "There all the metal around has one voltage, so there is hardly any room for a slope", "The narrower the corner, the faster the field dies away"],
      model: "On the floor, right in the corner where two walls meet. All the metal around it is at one voltage, on three sides and close by. So there is hardly any difference in voltage left in between, and that means hardly any field. The narrower the corner, the faster the field dies away in there. The railing and the outer edges are the worst places. There the field lines crowd together, and that is where sparks begin.",
    },
    step: "Any angle you like",
    before: { lesson: "algebra", what: "powers of numbers with i: lengths multiply and angles add" },
    make: (r, level): Made | null => {
      /** The power of the field, found from the two walls: the voltage r^p sin(p θ) must be zero on both. Then its slope is measured in the middle. */
      const strength = (deg: number, d: number) => {
        const a = (deg * Math.PI) / 180, p = solve((q) => Math.sin(q * a), (0.6 * Math.PI) / a, (1.4 * Math.PI) / a), V = (x: number, y: number) => Math.hypot(x, y) ** p * Math.sin(p * ((Math.atan2(y, x) + 2 * Math.PI) % (2 * Math.PI)));
        const [x, y] = [d * Math.cos(a / 2), d * Math.sin(a / 2)], s = 1e-6 * d;
        return Math.hypot(V(x + s, y) - V(x - s, y), V(x, y + s) - V(x, y - s)) / (2 * s);
      };
      const PLACES: Record<number, string> = { 30: "the bottom of a narrow fold of 30° in a metal sheet", 45: "the bottom of a fold of 45° in a metal sheet", 60: "the bottom of a V-shaped groove of 60° in a block of metal", 90: "the inside corner of a metal box, where two walls meet at 90°", 120: "a wide inside corner of 120° between two metal plates", 270: "the outside edge of a square metal bar, with 270° of open space around it", 300: "the outside edge of a metal wedge, with 300° of open space around it", 360: "the edge of a thin metal plate, with open space all around" };
      const say = (deg: number) => { const p = 180 / deg - 1; return p === 1 ? "r" : p === 2 ? "r²" : p === 3 ? "r³" : p === 5 ? "r⁵" : p === 0.5 ? "√r" : p === -0.5 ? "1/√r" : `r^(${num(p)})`; };
      const deg = level === 1 ? r.pick([90, 90, 60, 360, 360]) : r.pick([30, 45, 60, 90, 120, 270, 300, 360]), p = 180 / deg, w = p - 1, inside = deg < 180;
      if (level < 3) {
        const near = r.pick([0.2, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), n = level === 1 ? (deg === 360 ? r.pick([4, 9, 16, 25]) : r.pick([2, 3, 4, 5, 10])) : r.pick([2, 3, 4, 5, 8, 10]), far = near * n, E1 = r.pick([20, 40, 50, 80, 100, 120, 200, 400, 500, 1000, 2000]), E2 = E1 / n ** w, u = r.pick(["mm", "cm"]);
        if (E2 < 0.05) return null;
        return {
          question: `${num(far)} ${u} away from ${PLACES[deg]}, the field is ${num(E1)} V/m. How strong is it ${num(near)} ${u} away, along the same line?${level === 1 ? ` Here the field goes with ${say(deg)}.` : ""}`,
          right: { value: E2, why: `${level === 1 ? "" : `p = 180 / ${deg} = ${num(p)}, so the field goes with ${say(deg)}. `}The distance is ${n} times smaller, and that makes the field ${num(inside ? n ** w : n ** -w, 4)} times ${inside ? "weaker" : "stronger"}: ${num(E2)} V/m.` },
          wrong: [
            { value: E1 * n ** w, why: inside ? "It went the wrong way. In an inside corner the field dies away as you go in." : "It went the wrong way. At an edge that sticks out, the field grows as you come closer.", mistake: inside ? "upside-down" : "near-metal-is-safe", work: [`${num(E1)} ${inside ? "×" : "/"} ${num(inside ? n ** w : n ** -w, 4)} = ${num(E1 * n ** w)}`] },
            { value: inside ? E1 / n : E1 * n, why: `You let the field change evenly with the distance. Here it goes with ${say(deg)}.`, mistake: "grows-evenly", work: [`${num(E1)} ${inside ? "/" : "×"} ${n} = ${num(inside ? E1 / n : E1 * n)}`] },
            { value: E1 / n ** p, why: `You used the power of the voltage, ${num(p)}. The field is its slope, and that has one power less.`, mistake: "value-for-slope", work: [`${num(E1)} / ${under(n, p)} = ${num(E1 / n ** p)}`] },
            { value: E1, why: "Along a flat wide plate it would stay the same. Here the metal is bent, and close to the bend that matters.", mistake: "part-left-out", work: [`Still ${num(E1)} V/m`] },
          ],
          typed: { unit: "V/m", hint: level === 1 ? `By which factor does ${say(deg)} change when r gets ${n} times smaller?` : `First p = 180° / α, with α = ${deg}°. The field goes with r^(p − 1).` },
          solution: [
            ...(level === 1 ? [`Close to this place the field goes with ${say(deg)}, where r is the distance from ${inside ? "the corner" : "the edge"}.`] : [`The voltage must be zero on both sides, so it goes with r^p, with p = 180° / ${deg}° = ${num(p)}.`, `The field is its slope and goes with r^(p − 1), here ${say(deg)}.`]),
            `The distance gets ${n} times smaller. ${say(deg)} then gets ${num(inside ? n ** w : n ** -w, 4)} times ${inside ? "smaller" : "larger"}.`,
            `${num(E1)} ${inside ? "/" : "×"} ${num(inside ? n ** w : n ** -w, 4)} = ${num(E2)} V/m.`,
          ],
          sense: inside ? "Going into a corner means going into shelter. The narrower it is, the faster the field dies away." : "Real edges are a little rounded, so close up it does not grow for ever. But this is where sparks begin.",
          proof: () => (E1 * strength(deg, near)) / strength(deg, far),
        };
      }
      if (r.chance(0.5)) {
        const d = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), n = r.pick([2, 3, 4, 5, 10]), E1 = r.pick([1, 2, 4, 5, 10, 20, 40, 50, 60, 80, 100, 200, 300]), E2 = E1 * n ** w, wall = r.pick(["bent sheet of metal", "folded metal roof", "piece of sheet metal"]);
        if (E2 > 60000 || E2 < 1) return null;
        return {
          question: `Two flat parts of a ${wall} meet at an angle that you cannot see. You measure the field along the line in the middle: ${num(d)} mm from the bend it is ${num(E1)} V/m, and ${num(d * n)} mm from the bend it is ${num(E2)} V/m. How large is the open angle on your side, in degrees?`,
          right: { value: deg, why: `${n} times the distance gives ${num(n ** w)} times the field, so the field goes with r to the power ${num(w)}. Then p = ${num(p)}, and the angle is 180° / ${num(p)} = ${deg}°.` },
          wrong: [
            ...(w > 0 ? [{ value: 180 / w, why: `You took ${num(w)} for p. But the field has one power less than the voltage, so p is ${num(w)} + 1.`, mistake: "stopped-early", work: [`180 / ${num(w)} = ${num(180 / w)}`] }] : [{ value: 180 / (1 - w), why: `The power is −${num(-w)}, below zero, because the field gets weaker as you go away. So p is 1 − ${num(-w)}.`, mistake: "sign-lost", work: [`p = 1 + ${num(-w)} = ${num(1 - w)}`, `180 / ${num(1 - w)} = ${num(180 / (1 - w))}`] }]),
            { value: 180 * p, why: "You multiplied by p. A narrower angle needs a larger p, so divide.", mistake: "upside-down", work: [`180 × ${num(p)} = ${num(180 * p)}`] },
            ...(deg === 180 ? [] : [{ value: 180, why: "Along a flat sheet the field would be the same at both distances.", mistake: "part-left-out", work: ["Taken as flat"] }]),
            { value: 360 - deg, why: "That is the angle on the other side of the metal. You are asked about your own side.", mistake: "upside-down", work: [`360 − ${deg} = ${360 - deg}`] },
          ].filter((q) => q.value > 0),
          typed: { unit: "°", hint: "Which power of the distance fits the two fields? Add 1 to get p, and then α = 180° / p." },
          solution: [`The distance grows ${n} times, and the field becomes ${num(n ** w)} times what it was.`, `${capital(power(n, w))} is ${num(n ** w)}. So the field goes with ${say(deg)}.${[2, 10].includes(n) || Number.isInteger(w) ? "" : ` (With logarithms: ln ${num(n ** w)} / ln ${n} = ${num(w)}.)`}`, `The field goes with r^(p − 1), so p = ${num(w)} + 1 = ${num(p)}.`, `And p = 180° / α, so α = 180° / ${num(p)} = ${deg}°.`],
          sense: w > 0 ? "The field grows as you go away from the bend, so you are inside a corner, and the angle is less than 180°." : "The field gets weaker as you go away from the bend, so you are outside an edge, and the angle is more than 180°.",
          proof: () => solve((q) => Math.log(strength(q, d * n) / strength(q, d)) - Math.log(E2 / E1), 25, 370),
        };
      }
      const N = r.pick([2, 3, 4, 5, 10, 20, 50, 100]), start = r.pick([1, 2, 5, 10, 20, 50]), f = N ** (1 / Math.abs(w)), d = start / f;
      if (f > 3000 || f < 1.05 || d < 0.01) return null;
      return {
        question: `At a distance of ${num(start)} mm from ${PLACES[deg]}, you measure the field along the line in the middle. At which distance is it ${N} times ${inside ? "weaker" : "stronger"}, in millimeters?`,
        right: { value: d, why: `p = ${num(p)}, so the field goes with ${say(deg)}. It changes by a factor of ${N} when the distance gets ${num(f, 4)} times smaller: ${num(d)} mm.` },
        wrong: [
          { value: start / N, why: `You let the field change evenly. Here it goes with ${say(deg)}.`, mistake: "grows-evenly", work: [`${num(start)} / ${N} = ${num(start / N)}`] },
          { value: start / N ** (1 / p), why: `You used the power of the voltage, ${num(p)}. The field has one power less.`, mistake: "value-for-slope", work: [`${power(N, 1 / p)} = ${num(N ** (1 / p), 4)}`] },
          { value: start * f, why: inside ? "It went the wrong way. In a corner the field gets weaker as you go in." : "It went the wrong way. At an edge the field gets stronger as you come closer.", mistake: inside ? "upside-down" : "near-metal-is-safe", work: [`${num(start)} × ${num(f, 4)} = ${num(start * f)}`] },
          { value: f, why: "That is how many times closer you have to be. The question asks for the distance.", mistake: "stopped-early", work: [`${num(f, 4)} times`] },
        ],
        typed: { unit: "mm", hint: `Find p = 180° / ${deg}° first. The field goes with r^(p − 1). Which factor in r gives a factor of ${N}?` },
        solution: [`p = 180° / ${deg}° = ${num(p)}, so the field goes with ${say(deg)}.`, `We want a factor of ${N}. So the distance must change by ${w === 1 ? "the same factor" : `${power(N, 1 / Math.abs(w))} = ${num(f, 4)}`}.`, `${inside ? "In a corner the field falls as you go in" : "At an edge it grows as you come closer"}, so the distance gets smaller: ${num(start)} / ${num(f, 4)} = ${num(d)} mm.`],
        sense: inside ? "A little way into the corner, and the field is already much weaker." : "The field grows only slowly toward an edge. For a large factor you have to come very close.",
        proof: () => solve((q) => Math.log(strength(deg, q) / strength(deg, start)) + Math.sign(w) * Math.log(N), start / 5000, start),
      };
    },
  },
  {
    id: "ringing-electrons", name: "Electrons that ring together",
    spot: "A plasma, the ionosphere or a metal, and a frequency, a number of electrons, or a radio wave that is thrown back or let through.",
    teach: [
      "Stretch a slinky between your hands and pull its middle to one side. It is pulled back, passes the middle, and swings. In a plasma nobody has put in a spring. But shift all the electrons a little to one side, and a layer of bare plus is left behind them. It pulls them back. That pull grows evenly with the shift, and this is all it takes to be a spring.",
      "How stiff is it? With n electrons in a cubic meter and a shift s, the bare layer has n q s on each square meter, so the field is n q s / ε₀. Twice the electrons, twice the pull on each one. Stiffness goes with n, and the frequency of a spring goes with the root of its stiffness. So f = 9 √n.",
      "In numbers: 10¹² electrons in a cubic meter. The root is 10⁶, so f = 9 million swings in a second. Four times the electrons only double it.",
      "A radio wave shakes the electrons. If it is slower than their own ring, they keep up with it and send it back. If it is faster, they are too slow, and it goes through.",
    ],
    see: {
      demo: { plot: "plasmaring" },
      guess: "With 1 × 10¹² electrons the natural frequency is 9.0 MHz. Set the radio station to 17 MHz, and its wave goes through. How many electrons does it take to double the 9.0: twice as many, or more? Will they throw the station back?",
      saw: "Four times as many: at 4 × 10¹² it reads 18.0 MHz, and the station is thrown back. At 2 × 10¹² it is only 12.7, and the wave still goes through. The curve is a root, steep at first and then flatter and flatter.",
    },
    plan: [
      "What is given: the number in each cubic meter, or the frequency?",
      "From n to f: take the root, times 9. Halve the power of ten under the root.",
      "From f to n: divide by 9 first, and then square.",
      "Radio wave: slower than f is thrown back, faster goes through.",
      "In a metal the energy comes in lumps of h f, about 4.14 × 10⁻¹⁵ eV for each swing in a second.",
    ],
    say: {
      ask: "Why can you hear a far shortwave station at night, but hardly ever a far FM station?",
      points: ["High up the air holds free electrons, and they have a frequency of their own", "Shortwave is slower than that, so the electrons follow and throw it back", "It can bounce around the curve of the Earth", "FM is about ten times faster, the electrons cannot follow, and it goes out into space"],
      model: "High above us there is a layer with free electrons, and they can swing together at some ten million times a second. A shortwave station is slower than that, or not much faster, and it comes in at a slant, which makes it easier to turn back. The electrons keep up with it and send it down again, so it comes to me around the curve of the Earth. An FM station swings a hundred million times a second. The electrons are too slow for that, and the wave goes straight through into space.",
    },
    step: "Electrons that ring",
    before: { lesson: "harmonic-oscillator", what: "a pull back that grows with the distance, and ω² as stiffness over mass" },
    make: (r, level): Made | null => {
      const Q = 1.602e-19, M = 9.109e-31, EPS0 = 8.854e-12, H = 4.14e-15;
      /** Shift the electrons, let go, and count the time until they come back: swings per second, in units of its own rough size. */
      const ring = (n: number) => { const k = (n * Q * Q) / (EPS0 * M), size = 1 / Math.sqrt(k), b = moving({ x: 1 }, (o) => [-k * size * size * o.x, 0], (o) => o.x <= 0, 0.0005); return 1 / (4 * b.t * size); };
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [where, root, pow] = r.pick([["A layer of the ionosphere at noon", r.pick([0.7, 0.8, 0.9, 1.1, 1.2, 1.3, 1.5]), 6], ["The ionosphere at night", r.pick([0.3, 0.4, 0.5, 0.6]), 6], ["The thin gas between the planets, near the Earth,", r.pick([2, 2.2, 2.5, 3]), 3], ["The glow in a neon tube", r.pick([1.2, 1.5, 2, 2.5, 3]), 8], ["A flame with a little salt in it", r.pick([2, 3, 4, 5]), 8]] as const), n = root * root * 10 ** (2 * pow), f = 9 * root * 10 ** pow, [u, by] = pow === 3 ? ["kHz", 1e3] : pow === 6 ? ["MHz", 1e6] : ["GHz", 1e9], v = f / by;
          return {
            question: `${where} has ${num(n, 4)} free electrons in each cubic meter. At what frequency do they ring? Use f = 9 √n, in swings per second. 1 ${u} is ${pow === 3 ? "a thousand" : pow === 6 ? "a million" : "a billion"} of them.`,
            right: { value: v, why: `√(${num(n, 4)}) = ${num(root * 10 ** pow)}, and 9 times that is ${num(f)}, or ${num(v)} ${u}.` },
            wrong: [
              { value: (root * 10 ** pow) / by, why: "That is the root alone. Multiply it by 9.", mistake: "stopped-early", work: [`√(${num(n, 4)}) = ${num(root * 10 ** pow)}`] },
              { value: v * 10, why: "The digits are right, but a power of ten got lost. The root halves the power.", mistake: "powers-of-ten", work: [`√(${num(n, 4)}) taken as ${num(root * 10 ** (pow + 1))}`, `9 × ${num(root * 10 ** (pow + 1))} = ${num(f * 10)}`] },
              { value: (v * root) , why: "You did not take the root of the digits, only of the power of ten.", mistake: "grows-evenly", work: [`9 × ${num(root * root)} = ${num(9 * root * root)}`] },
            ],
            typed: { unit: u, hint: "Take the root of the digits and of the power of ten separately. The root halves the power." },
            solution: [`The root: √(${num(n, 4)}) = ${num(root)} × ${num(10 ** pow)}, because the root halves the power of ten.`, `f = 9 × ${num(root * 10 ** pow)} = ${num(f)} swings per second.`, `That is ${num(v)} ${u}.`],
            sense: pow === 6 ? "Shortwave stations use 3 to 30 MHz. Those below this frequency come back down." : pow === 3 ? "Radio telescopes on the ground never hear such slow waves. The ionosphere keeps them out." : "That lies among the microwaves. A visible glow has light a hundred thousand times faster, so it comes out freely.",
            proof: () => ring(n) / by,
          };
        }
        if (kind === 1) {
          const f1 = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12]), up = r.chance(0.6), k: number = r.pick(up ? [4, 9, 16, 25, 2.25, 6.25] : [4, 9, 16, 25]), s = Math.sqrt(k), f2 = up ? f1 * s : f1 / s;
          return {
            question: `A plasma rings at ${f1} MHz. Then ${up ? `the electrons are packed ${num(k)} times as densely` : `it spreads out, until only 1/${num(k)} of the electrons are left in each cubic meter`}. At what frequency does it ring now?`,
            right: { value: f2, why: `The frequency goes with the root of the number: √${num(k)} = ${num(s)}. So ${f1} ${up ? "×" : "/"} ${num(s)} = ${num(f2)} MHz.` },
            wrong: [
              { value: up ? f1 * k : f1 / k, why: "You let the frequency change evenly with the number. It is ω² that does that, so the frequency goes with the root.", mistake: "grows-evenly", work: [`${f1} ${up ? "×" : "/"} ${num(k)} = ${num(up ? f1 * k : f1 / k)}`] },
              { value: up ? f1 / s : f1 * s, why: up ? "More electrons pull back harder, so it rings faster." : "Fewer electrons pull back more weakly, so it rings more slowly.", mistake: "upside-down", work: [`${f1} ${up ? "/" : "×"} ${num(s)} = ${num(up ? f1 / s : f1 * s)}`] },
              { value: f1, why: "The size of the push does not matter, but the number of electrons does. It sets how stiff the spring is.", mistake: "part-left-out", work: [`Still ${f1} MHz`] },
            ],
            typed: { unit: "MHz", hint: "ω² = n q² / (ε₀ m). What does that say about ω itself when n changes?" },
            solution: ["ω² goes with n, so the frequency goes with the root of n.", `√${num(k)} = ${num(s)}.`, `${f1} ${up ? "×" : "/"} ${num(s)} = ${num(f2)} MHz.`],
            sense: "It is like a mass on a spring: four times the stiffness, twice the speed of swinging.",
            proof: () => (f1 * ring(up ? k * 1e12 : 1e12 / k)) / ring(1e12),
          };
        }
        const root = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 0.9, 1, 1.1, 1.2, 1.5, 2]), n = root * root * 1e12, own = 9 * root, [who, fs] = r.pick([["A shortwave station", [4, 6, 7, 10, 12, 14, 15, 18, 21]], ["An amateur radio operator", [3.6, 7.1, 14.2, 21.2, 28.5]], ["An FM station", [88, 95, 101, 107]], ["A navigation satellite", [1200, 1575]]] as const), fr = r.pick(fs), back = fr < own;
        if (Math.abs(fr / own - 1) < 0.12) return null;
        const A = "It is thrown back, because the electrons can keep up with it", B = "It goes through, because the electrons are too slow for it";
        return {
          question: `The ionosphere above you has ${num(n)} electrons in each cubic meter. ${who} at ${num(fr)} MHz sends a wave straight at it. What happens? Use f = 9 √n.`,
          right: { text: back ? A : B, value: back ? A : B, why: `The electrons ring at 9 × ${num(root * 1e6)} = ${num(own * 1e6)}, which is ${num(own)} MHz. The wave has ${num(fr)} MHz, so it is ${back ? "slower" : "faster"} than they are.` },
          wrong: [
            { text: back ? B : A, value: back ? B : A, why: back ? "It is slower than the electrons' own swing. So they follow it easily and send it back." : "It is faster than the electrons' own swing. They cannot follow, and the wave hardly notices them.", mistake: "upside-down" },
            { text: "It is swallowed, because it is not at the right frequency", value: "swallowed", why: "The frequency alone does not decide that. An electron that swings freely gives back what it takes. Hardly anything is swallowed, unless many bumps with other atoms get in the way.", mistake: "part-left-out" },
            { text: "It goes through whatever its frequency is, because gas has gaps between its atoms", value: "gaps", why: "Even the shortest radio waves here are as long as a hand, and the gaps between the atoms are far smaller. What counts is whether the electrons can follow the wave.", mistake: "holes-let-through" },
          ],
          solution: [`√(${num(n)}) = ${num(root * 1e6)}, so the electrons ring at 9 × ${num(root * 1e6)} = ${num(own * 1e6)} swings per second, or ${num(own)} MHz.`, `The wave has ${num(fr)} MHz. That is ${back ? "slower" : "faster"}.`, back ? "The electrons keep up with the wave, and their motion throws it back." : "The electrons cannot follow so quickly, so the wave goes through."],
          sense: back ? "That is how such stations are heard far beyond the horizon." : "That is why satellites use fast waves. Slow ones would never get down to us.",
          proof: () => (ring(n) > fr * 1e6 ? A : B),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const root = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2]), f = 9 * root, n = root * root, tale = r.pick(["You send short pulses of radio waves straight up, at higher and higher frequencies. Up to", "A station that measures the ionosphere gets echoes up to", "On a clear afternoon radio waves sent straight up come back only as long as they are below"]);
          return {
            question: `${tale} ${num(f)} MHz${tale.startsWith("You") ? " they come back, and above that the echo stops" : tale.startsWith("A st") ? ", and none above that" : ""}. How many electrons are in each cubic meter of the densest layer? Give it in millions of millions (10¹²), and use f = 9 √n.`,
            right: { value: n, why: `√n = ${num(f)} × 10⁶ / 9 = ${num(root * 1e6)}, and squared that is ${num(n)} × 10¹².` },
            wrong: [
              { value: root, why: "That is the root of n, in millions. Square it to get n.", mistake: "stopped-early", work: [`${num(f)} × 10⁶ / 9 = ${num(root * 1e6)}`] },
              { value: (f * f) / 9, why: "You squared first and divided by 9 only once. The 9 has to be squared as well.", mistake: "upside-down", work: [`${num(f)}² / 9 = ${num((f * f) / 9)}`] },
              { value: f * f, why: "The 9 is missing. Divide by it before you square.", mistake: "part-left-out", work: [`${num(f)}² = ${num(f * f)}`] },
            ],
            typed: { unit: "× 10¹² per m³", hint: "Turn f = 9 √n around: first divide by 9, then square." },
            solution: ["The echo stops where the wave gets as fast as the electrons' own swing. So this is their frequency.", `f = 9 √n, so √n = ${num(f)} × 10⁶ / 9 = ${num(root * 1e6)}.`, `Squared: n = ${num(n)} × 10¹² in each cubic meter.`],
            sense: "It sounds like a lot. But a cubic meter of the air at the ground holds millions of millions of times as many molecules.",
            proof: () => solve((q) => ring(q * 1e12) - f * 1e6, 0.01, 30),
          };
        }
        const [what, nBase, s0, su, sName] = r.pick([["a neon tube", 1e16, [0.1, 0.2, 0.5, 1, 2], 1e-6, "thousandths of a millimeter"], ["the ionosphere", 1e12, [1, 2, 3, 5, 8], 1e-3, "millimeters"], ["a plasma for a fusion experiment", 1e19, [1, 2, 5, 10, 20], 1e-9, "millionths of a millimeter"]] as const), n = nBase * r.pick([0.5, 1, 2, 3, 4, 5]), s = r.pick(s0), E = (n * 1.6e-19 * s * su) / 8.85e-12;
        return {
          question: `In ${what} there are ${num(n)} free electrons in each cubic meter. All of them in one region are pushed ${num(s)} ${s === 1 ? sName.replace(/s( |$)/, "$1") : sName} to the side. How strong is the field that pulls them back? Use q = 1.6 × 10⁻¹⁹ C and ε₀ = ${EPS}.`,
          right: { value: E, why: `E = n q s / ε₀ = ${num(n)} × 1.6 × 10⁻¹⁹ × ${num(s * su)} / (${EPS}) = ${num(E)} V/m.` },
          wrong: [
            { value: E / 2, why: "You used the field of one layer. There are two, plus on one side and minus on the other, and between them the two fields add up.", mistake: "part-left-out", work: [`n q s / (2 ε₀) = ${num(E / 2)}`] },
            { value: E * 1000, why: "The digits are right, but the size is not. Look at the shift once more, in meters.", mistake: "powers-of-ten", work: [`Shift taken as ${num(s * su * 1000)} m`] },
            ...(s === 1 ? [] : [{ value: E / s, why: `That would be the field for a shift of 1 in this unit. Here the shift is ${num(s)} of these units, and the bare charge grows in step with it.`, mistake: "part-left-out", work: [`Shift taken as ${num(su)} m`] }]),
          ],
          typed: { unit: "V/m", hint: "The uncovered layer has the charge n q s on each square meter. The field between two such layers is that divided by ε₀." },
          solution: [`A shift of ${num(s * su)} m uncovers a layer with n q s = ${num(n)} × 1.6 × 10⁻¹⁹ × ${num(s * su)} = ${num(n * 1.6e-19 * s * su)} C on each square meter.`, "On the other side the same amount of extra electrons sticks out. It is like a charged capacitor.", `E = ${num(n * 1.6e-19 * s * su)} / (${EPS}) = ${num(E)} V/m.`],
          sense: "This field pulls on every electron of the region at once, and it grows with every bit of shift. That is why a plasma stays neutral nearly everywhere.",
          // Another way: count the lines. Each electron that has crossed a square meter leaves q/ε₀ of field behind, half from it and half from the ion it left.
          proof: () => { const crossed = n * s * su, one = 1.6e-19 / (2 * 8.85e-12); let e = 0; for (let i = 0; i < 1000; i++) e += (crossed / 1000) * (one + one); return e; },
        };
      }
      const [metal, dens] = r.pick([["sodium", 2.65], ["magnesium", 8.6], ["aluminum", 18.1], ["potassium", 1.4], ["lithium", 4.7], ["beryllium", 24.7], ["lead", 13.2]] as const), f = 9 * Math.sqrt(dens * 1e28), eV = H * f;
      if (r.chance(0.5)) {
        const lumps = r.pick([1, 2, 3, 4]), v = eV * lumps;
        return {
          question: `${capital(metal)} has ${num(dens)} × 10²⁸ free electrons in each cubic meter. Fast electrons are shot through a thin foil of it. How much energy has an electron lost that has set the crowd ringing with ${lumps === 1 ? "one lump" : `${lumps} lumps`}, in electron volts? Use f = 9 √n and h = 4.14 × 10⁻¹⁵ eV·s, so that one lump is h f.`,
          right: { value: v, why: `f = 9 × √(${num(dens)} × 10²⁸) = ${num(f, 4)}, one lump is h f = ${num(eV, 4)} eV${lumps > 1 ? `, and ${lumps} of them make ${num(v)}` : ""}.` },
          wrong: [
            ...(lumps > 1 ? [{ value: eV, why: `That is one lump. This electron has set off ${lumps} of them.`, mistake: "stopped-early", work: [`h f = ${num(eV, 4)} eV`] }] : [{ value: eV / (2 * Math.PI), why: "You divided by 2 π. That belongs to ħ ω. With swings per second it is h f, without it.", mistake: "upside-down", work: [`${num(eV, 4)} / 6.283 = ${num(eV / (2 * Math.PI))}`] }]),
            { value: v / 9, why: "The 9 is missing. √n alone is not the frequency.", mistake: "part-left-out", work: [`h √n = ${num(eV / 9)} eV`] },
            { value: v * Math.sqrt(10), why: "A power of ten got lost under the root. 10²⁸ has the root 10¹⁴.", mistake: "powers-of-ten", work: [`√(${num(dens)} × 10²⁹) = ${num(Math.sqrt(dens * 1e29))}`] },
          ],
          typed: { unit: "eV", hint: "First the frequency, 9 √n. The energy of one lump is h times that." },
          solution: [`The root: √(${num(dens)} × 10²⁸) = ${num(Math.sqrt(dens), 5)} × 10¹⁴.`, `f = 9 × ${num(Math.sqrt(dens) * 1e14, 5)} = ${num(f, 5)} swings per second.`, `One lump: h f = 4.14 × 10⁻¹⁵ × ${num(f, 5)} = ${num(eV, 4)} eV.`, ...(lumps > 1 ? [`${lumps} lumps: ${lumps} × ${num(eV, 4)} = ${num(v)} eV.`] : [])],
          sense: "Real foils give losses close to these, and always whole numbers of lumps, never one and a half.",
          proof: () => lumps * H * ring(dens * 1e28),
        };
      }
      const lumps = r.pick([1, 2, 3]), loss = Number((Number(eV.toPrecision(3)) * lumps).toPrecision(5)), n = ((loss / lumps / 4.14e-15 / 9) ** 2) / 1e28;
      return {
        question: `Fast electrons that have gone through a thin foil of an unknown metal have lost ${num(loss)} eV${lumps > 1 ? `, and that was ${lumps} equal lumps` : ", in one lump"}. How many free electrons does the metal have in each cubic meter? Give it in 10²⁸. One lump is h f, with h = 4.14 × 10⁻¹⁵ eV·s, and f = 9 √n.`,
        right: { value: n, why: `One lump is ${num(loss / lumps, 4)} eV, so f = ${num(loss / lumps / 4.14e-15, 4)}. Then √n = f / 9 = ${num(loss / lumps / 4.14e-15 / 9, 4)}, and squared that is ${num(n * 1e28)}.` },
        wrong: [
          ...(lumps > 1 ? [{ value: n * lumps * lumps, why: `You took the whole loss for one lump. There were ${lumps}, so divide by ${lumps} first.`, mistake: "part-left-out", work: [`f = ${num(loss)} / (4.14 × 10⁻¹⁵) = ${num(loss / 4.14e-15, 4)}`] }] : []),
          { value: n * 81, why: "The 9 is missing. Divide the frequency by 9 before you square.", mistake: "part-left-out", work: [`(${num(loss / lumps / 4.14e-15, 4)})² = ${num(n * 81e28)}`] },
          { value: Math.sqrt(n), why: "That is the root of n, in 10¹⁴. Square it.", mistake: "stopped-early", work: [`f / 9 = ${num(Math.sqrt(n) * 1e14, 4)}`] },
        ],
        typed: { unit: "× 10²⁸ per m³", hint: "Go backward: energy of one lump, frequency, root of n, n." },
        solution: [...(lumps > 1 ? [`One lump is ${num(loss)} / ${lumps} = ${num(loss / lumps, 4)} eV.`] : []), `f = E / h = ${num(loss / lumps, 4)} / (4.14 × 10⁻¹⁵) = ${num(loss / lumps / 4.14e-15, 4)} swings per second.`, `√n = f / 9 = ${num(loss / lumps / 4.14e-15 / 9, 4)}.`, `Squared: n = ${num(n * 1e28)} in each cubic meter.`],
        sense: `Compare with known metals: potassium 1.4, sodium 2.65, lithium 4.7, magnesium 8.6, lead 13.2, aluminum 18.1, beryllium 24.7, all × 10²⁸. This must be ${metal}.`,
        proof: () => solve((q) => H * ring(q * 1e28) - loss / lumps, 0.1, 200),
      };
    },
  },
  {
    id: "salt-cloud", name: "A charge that hides in salt water",
    spot: "A charged grain, wall or molecule in water with salt: how thick its cloud is, how far it is felt, or why things clump.",
    teach: [
      "Picture a famous person walking through a park. If only a few people are about, the ones who turn toward the star stand far apart, and from a long way off you see that something is going on there. If the park is full, the crowd closes in at once. Two steps away, nobody notices anything.",
      "Ions do that around a charge in water. The pull of the charge gathers the opposite sign, and the jiggling of heat keeps them from falling onto it. The result is a cloud. Its thickness D shrinks when there is more salt, but only with the root: four times the salt, half the thickness.",
      "Why the root? The voltage bends according to the charge in the water, and that charge goes with the salt times the voltage. So the bend of the curve is V/D², and it is D² that goes with one over the salt.",
      "The curve that does this is e^(−x/D). Each step of length D leaves the same share, 37 percent. After two steps 14 percent is left, after three 5. It never takes away the same amount twice.",
    ],
    see: {
      demo: { plot: "saltcloud" },
      guess: "At 4 units of salt the cloud is 4.8 nm thick, and 53.6 percent of the voltage is left at 3 nm. You make it four times as salty, 16. What will the two numbers be?",
      saw: "The cloud is 2.4 nm thick, just half. At 3 nm 28.7 percent is left, which is 0.536 × 0.536. With half the thickness, the same 3 nm count twice as many steps, and each step multiplies.",
    },
    plan: [
      "Thickness: D goes with one over the root of the salt.",
      "Voltage at a distance: count the steps, x/D, and take e^(−x/D).",
      "If the salt changes, D changes first, and with it the number of steps.",
      "The field at the surface depends only on the charge there: σ/ε. So the voltage at the surface is σ D/ε, and it falls when D does.",
    ],
    say: {
      ask: "Muddy river water stays cloudy for weeks. Why does it clear within hours when it reaches the sea?",
      points: ["The clay grains are charged and push each other away", "In fresh water that push reaches far, so they never touch", "Salt brings ions that form a thin cloud around each grain", "Now the grains can come so close that the short-range pull of atoms holds them, and they clump and sink"],
      model: "Each grain of clay carries charge, and grains with the same charge push each other off. In fresh water this push reaches far, so they never come together and are too small to sink. The sea is full of salt. Its ions gather around every grain and hide the charge within less than a millionth of a millimeter. Now two grains can come close enough to stick, and the clumps are heavy enough to sink.",
    },
    step: "Close the circle",
    before: { lesson: "statistical-mechanics", what: "Boltzmann's rule: how the jiggling of heat spreads things against a pull" },
    make: (r, level): Made | null => {
      /** Walks away from the surface in tiny steps, each time losing the same share. */
      const left = (x: number, D: number) => { const n = 20000; let v = 1; for (let i = 0; i < n; i++) v *= 1 - x / D / n; return v; };
      // How the voltage falls with the distance is e^(−x/D) only next to something much larger than the cloud. A single long molecule is thinner than that.
      const thing = r.pick(level === 1 ? ["a grain of clay", "a droplet of oil", "a grain of pigment", "a long protein", "the wall of a glass tube", "a strand of DNA"] : ["a flat grain of clay", "a large droplet of oil", "the wall of a glass tube", "a grain of fine sand", "a plate of mica"]);
      const D0 = r.pick([1, 1.5, 2, 2.4, 3, 4, 4.8, 5, 6, 8, 9.6, 10, 12]);
      if (level === 1) {
        const n = r.pick([2, 3, 4, 5]), k = n * n, more = r.chance(0.65);
        if (D0 / n < 0.6) return null;
        if (r.chance(0.65)) return {
          question: `In slightly salty water the cloud around ${thing} is ${num(more ? D0 : D0 / n)} nm thick. You ${more ? `add salt until there is ${k} times as much of it` : `thin the water until there is only 1/${k} of the salt`}. How thick is the cloud now, in nanometers?`,
          right: { value: more ? D0 / n : D0, why: `D goes with one over the root of the salt, and √${k} = ${n}. So it gets ${n} times ${more ? "thinner" : "thicker"}: ${num(more ? D0 / n : D0)} nm.` },
          wrong: [
            { value: more ? D0 / k : D0 * n, why: "You let the thickness change evenly with the salt. It is D² that does that.", mistake: "grows-evenly", work: [more ? `${num(D0)} / ${k} = ${num(D0 / k)}` : `${num(D0 / n, 4)} × ${k} = ${num(D0 * n)}`] },
            { value: more ? D0 * n : D0 / k, why: more ? "More salt makes the cloud thinner. A denser crowd closes in on the charge." : "Less salt makes the cloud thicker. It takes more room to find enough ions.", mistake: "upside-down", work: [more ? `${num(D0)} × ${n} = ${num(D0 * n)}` : `${num(D0 / n, 4)} / ${n} = ${num(D0 / k)}`] },
            { value: more ? D0 : D0 / n, why: "The charge itself is still the same. But how close to it the ions have hidden it depends on the salt.", mistake: "cloud-forgotten", work: ["The same charge, the same reach"] },
          ],
          typed: { unit: "nm", hint: "D² goes as 1 / n₀. So D goes as one over the square root of the salt." },
          solution: ["D² = ε k T / (2 n₀ q²), so D goes with one over the root of the salt n₀.", `The salt changes ${k} times, and √${k} = ${n}.`, `${more ? `${num(D0)} / ${n} = ${num(D0 / n, 4)}` : `${num(D0 / n, 4)} × ${n} = ${num(D0)}`} nm.`],
          sense: "In sea water it is about 0.4 nm, hardly more than one molecule of water.",
          proof: () => { const size = (salt: number) => solve((d) => 1 / d ** 2 - salt, 1e-3, 1e3); return more ? (D0 * size(k)) / size(1) : ((D0 / n) * size(1 / k)) / size(1); },
        };
        const back = r.chance(0.5);
        if (!back && num(D0 / n, 5).length > 4) return null;
        return {
          question: `Around ${thing} the cloud is ${num(D0)} nm thick. You want it to be ${back ? `${n} times as thick, ${num(D0 * n)} nm, so that the push reaches farther` : `only ${num(D0 / n, 4)} nm thick, so that things begin to clump`}. ${back ? "What part of the salt may stay in the water? Give it as a number, such as 0.5 for a half" : "How many times as much salt must be in the water"}${back ? "." : "?"}`,
          right: { value: back ? 1 / k : k, why: `The thickness changes by a factor of ${n}, and D² goes with one over the salt. So the salt changes by ${n}² = ${k}${back ? `: ${num(1 / k)} of it may stay` : " times"}.` },
          wrong: [
            { value: back ? 1 / n : n, why: "You let the salt change evenly with the thickness. It goes with the square.", mistake: "grows-evenly", work: [back ? `1 / ${n} = ${num(1 / n)}` : `${num(D0)} / ${num(D0 / n, 4)} = ${n}`] },
            { value: back ? k : 1 / k, why: back ? "More salt would make the cloud thinner. Here it has to get thicker." : "Less salt would make the cloud thicker. Here it has to get thinner.", mistake: "upside-down", work: [back ? `${n}² = ${k}` : `1 / ${n}² = ${num(1 / k)}`] },
            { value: back ? 1 / Math.sqrt(n) : Math.sqrt(n), why: "You took the root. That is the way from the salt to the thickness. Here you go back, so you have to square.", mistake: "upside-down", work: [back ? `1 / √${n} = ${num(1 / Math.sqrt(n))}` : `√${n} = ${num(Math.sqrt(n))}`] },
          ],
          typed: { unit: "times the salt", hint: "D² goes as one over the salt. Here D is known and the salt is asked." },
          solution: ["D² goes with one over the salt.", `The thickness is to get ${n} times ${back ? "larger, so D² gets" : "smaller, so D² gets"} ${k} times ${back ? "larger" : "smaller"}.`, back ? `So the salt has to go down to 1/${k} = ${num(1 / k)} of what it was.` : `So there has to be ${k} times as much salt.`],
          sense: "That is why a dash of salt does little in water that is salty already, and very much in water that is nearly pure.",
          proof: () => solve((s) => 1 / Math.sqrt(s) - (back ? n : 1 / n), 1e-3, 1e3),
        };
      }
      if (level === 2) {
        const D = r.pick([1, 1.5, 2, 2.4, 3, 4, 4.8, 5, 6, 9.6]), steps = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), x = Number((D * steps).toFixed(2)), V0 = r.pick([10, 12, 15, 18, 20, 24, 25]), V = V0 * Math.exp(-steps), part = Math.exp(-steps);
        if (r.chance(0.6)) return {
          question: `At the surface of ${thing} the voltage is ${V0} thousandths of a volt higher than far away in the water. The cloud around it is ${num(D)} nm thick. How many thousandths of a volt are left ${num(x)} nm from the surface?`,
          right: { value: V, why: `V = V₀ e^(−x/D), with x/D = ${num(steps)}. e^(−${num(steps)}) = ${num(part, 5)}, and ${V0} × ${num(part, 5)} = ${num(V, 4)}.` },
          wrong: [
            ...(steps === 1 ? [{ value: V0 / 2, why: "You halved it. But a step of the length D leaves the share 1/e, which is 0.368.", mistake: "upside-down", work: [`${V0} / 2 = ${num(V0 / 2)}`] }, { value: V0, why: "That is the voltage right at the surface. One thickness farther out, the ions have hidden most of it already.", mistake: "cloud-forgotten", work: [`Still ${V0}`] }] : steps < 1 ? [{ value: V0 * (1 - steps), why: "You let it fall in a straight line. It falls ever more slowly.", mistake: "same-amount-each-step", work: [`${V0} × (1 − ${num(steps)}) = ${num(V0 * (1 - steps))}`] }] : [{ value: (V0 * 0.3679) / steps, why: "You took the part that is left after one step and divided it by the number of steps. But each step multiplies once more.", mistake: "same-amount-each-step", work: [`${V0} × 0.3679 / ${num(steps)} = ${num((V0 * 0.3679) / steps)}`] }]),
            ...(steps > 1 ? [{ value: V0 / steps, why: "You divided by the number of steps. The cloud does not thin out like that. Each step multiplies by the same share.", mistake: "grows-evenly", work: [`${V0} / ${num(steps)} = ${num(V0 / steps)}`] }] : []),
            { value: V0 * (1 - part), why: "That is how much has gone. The question asks how much is left.", mistake: "upside-down", work: [`${V0} × (1 − ${num(part, 4)}) = ${num(V0 * (1 - part))}`] },
            { value: V0 * Math.exp(-1 / steps), why: "You divided the thickness by the distance. The steps are the distance divided by D.", mistake: "upside-down", work: [`${num(D)} / ${num(x)} = ${num(1 / steps, 4)}`, `e^(−${num(1 / steps, 4)}) = ${num(Math.exp(-1 / steps), 4)}`] },
          ],
          typed: { unit: "mV", hint: "How many times does the thickness D fit into the distance? Each time leaves the share 1/e." },
          solution: [`The voltage falls as V = V₀ e^(−x/D).`, `x/D = ${num(x)} / ${num(D)} = ${num(steps)}.`, `e^(−${num(steps)}) = ${num(part, 5)}. So ${V0} × ${num(part, 5)} = ${num(V, 4)} thousandths of a volt.`],
          sense: "The rule holds for small voltages, under about 25 thousandths of a volt. That is why such small ones are used here.",
          proof: () => V0 * left(x, D),
        };
        const p = r.pick([1, 2, 5, 10, 20, 25, 50]), dist = D * Math.log(100 / p);
        return {
          question: `The cloud of ions around ${thing} is ${num(D)} nm thick. How far from the surface has the voltage fallen to ${p} percent of its value there, in nanometers?`,
          right: { value: dist, why: `e^(−x/D) = ${num(p / 100)}, so x/D = ln ${num(100 / p)} = ${num(Math.log(100 / p), 4)}, and x = ${num(dist)} nm.` },
          wrong: [
            { value: D * (1 - p / 100), why: "You let it fall in a straight line to zero at the distance D. But at D 37 percent is still left.", mistake: "same-amount-each-step", work: [`${num(D)} × (1 − ${num(p / 100)}) = ${num(D * (1 - p / 100))}`] },
            { value: (D * 100) / p, why: "You divided by the share. The distance goes with its logarithm, which grows much more slowly.", mistake: "grows-evenly", work: [`${num(D)} × ${num(100 / p)} = ${num((D * 100) / p)}`] },
            { value: D * Math.log10(100 / p), why: "You used the logarithm to the base 10. The curve is a power of e, so it takes the natural one, ln.", mistake: "upside-down", work: [`log ${num(100 / p)} = ${num(Math.log10(100 / p), 4)}`] },
            { value: Math.log(100 / p), why: "That is the distance counted in steps of D. Multiply it by D.", mistake: "stopped-early", work: [`ln ${num(100 / p)} = ${num(Math.log(100 / p), 4)}`] },
          ],
          typed: { unit: "nm", hint: `For which x is e^(−x/D) = ${num(p / 100)}? The natural logarithm undoes the e.` },
          solution: [`We want e^(−x/D) = ${num(p / 100)}.`, `Take the natural logarithm: x/D = ln (1/${num(p / 100)}) = ln ${num(100 / p)} = ${num(Math.log(100 / p), 4)}.`, `x = ${num(Math.log(100 / p), 4)} × ${num(D)} = ${num(dist)} nm.`],
          sense: "Each step of D leaves 37 percent. After about 2.3 steps a tenth is left, after 4.6 a hundredth.",
          proof: () => solve((q) => left(q, D) - p / 100, 0.01, 20 * D),
        };
      }
      if (r.chance(0.5)) {
        const coated = r.pick(["a droplet of oil", "a grain of pigment", "the wall of a glass tube", "a grain of fine sand", "a tiny plastic ball"]), sigma = r.pick([1, 2, 3, 4, 5]), D = r.pick([1, 2, 3, 4, 5, 6, 8]), n = r.pick([2, 3, 4]), salty = r.chance(0.5), eps = 80 * 8.85e-12, D2 = salty ? D / n : D, V = ((sigma * 1e-3 * D2 * 1e-9) / eps) * 1000;
        if (V > 30 || V < 0.8) return null;
        return {
          question: `${capital(coated)} carries ${num(sigma)} thousandths of a coulomb on each square meter. In the water around it the cloud is ${num(D)} nm thick.${salty ? ` Now salt is added until there is ${n * n} times as much.` : ""} How many thousandths of a volt is its surface above the water far away${salty ? " after that" : ""}? Take ε of water as 7.08 × 10⁻¹⁰, which is 80 times ε₀.`.replace("1 thousandths of a coulomb", "1 thousandth of a coulomb"),
          right: { value: V, why: `${salty ? `The cloud is now ${num(D)} / ${n} = ${num(D2, 4)} nm thick. ` : ""}V₀ = σ D / ε = ${num(sigma * 1e-3)} × ${num(D2 * 1e-9, 4)} / (7.08 × 10⁻¹⁰) = ${num(V / 1000)} V.` },
          wrong: [
            ...(salty
              ? [{ value: V * n, why: "That is the voltage before the salt. The charge has stayed, but the cloud is thinner now, and the voltage goes with its thickness.", mistake: "cloud-forgotten", work: [`σ D / ε with D = ${num(D)} nm: ${num((V * n) / 1000)} V`] }, { value: V / n, why: `You divided the thickness by ${n * n}. It goes with the root of the salt, so only by ${n}.`, mistake: "grows-evenly", work: [`${num(D)} / ${n * n} = ${num(D / (n * n))} nm`] }]
              : [{ value: V * 80, why: "You used ε₀ of empty space. In water the turning molecules weaken the field 80 times.", mistake: "part-left-out", work: [`${num(sigma * 1e-3)} × ${num(D2 * 1e-9, 4)} / (${EPS}) = ${num((V * 80) / 1000)} V`] }]),
            { value: V / D2, why: "The thickness is missing. σ/ε is the field at the surface. The voltage is that times D.", mistake: "value-for-slope", work: [`σ / ε = ${num((sigma * 1e-3) / eps, 4)} V/m`] },
            { value: V / 1000, why: "That is in volts. The question asks for thousandths of a volt.", mistake: "powers-of-ten", work: [`V₀ = ${num(V / 1000)} V`] },
          ],
          typed: { unit: "mV", hint: `${salty ? "First the new thickness. " : ""}Grain and cloud are like the two plates of a capacitor with the gap D: V₀ = σ D / ε.` },
          solution: [
            ...(salty ? [`Salt makes the cloud thinner, with the root: √${n * n} = ${n}, so D = ${num(D)} / ${n} = ${num(D2, 4)} nm.`] : []),
            `At the surface the field is σ/ε = ${num(sigma * 1e-3)} / (7.08 × 10⁻¹⁰) = ${num((sigma * 1e-3) / eps, 4)} V/m.`,
            `The slope of V₀ e^(−x/D) at the start is V₀/D. So V₀ = σ D / ε.`,
            `V₀ = ${num((sigma * 1e-3) / eps, 4)} × ${num(D2 * 1e-9, 4)} = ${num(V / 1000)} V, or ${num(V)} thousandths.`,
          ],
          sense: "The field at the surface does not depend on the salt at all. It only reaches less far, and so it adds up to fewer volts.",
          // Another way: add up the field over the way, out through the whole cloud.
          proof: () => { const E = (sigma * 1e-3) / eps, n2 = 40000, step = (20 * D2 * 1e-9) / n2; let v = 0, e = E; for (let i = 0; i < n2; i++) { v += e * step; e *= 1 - step / (D2 * 1e-9); } return v * 1000; },
        };
      }
      const D = r.pick([2, 3, 4, 5, 6, 8]), n = r.pick([2, 3, 4]), x = r.pick([1, 2, 3, 4, 5, 6, 8]), a = Math.exp(-x / D) * 100, b = Math.exp((-x * n) / D) * 100;
      if (b < 0.2 || a > 85) return null;
      return {
        question: `${num(x)} nm from ${thing}, ${num(a, 4)} percent of the voltage at its surface is left. Now you add salt until there is ${n * n} times as much. What percent of the voltage at the surface is left ${num(x)} nm away then?`,
        right: { value: b, why: `The cloud gets ${n} times thinner, so the same way counts ${n} times as many steps. The share then comes in ${n} times as a factor: ${num(a / 100, 4)}${raised(n)} = ${num(b / 100)}.` },
        wrong: [
          { value: a / n, why: `You divided the share by ${n}. But each step multiplies, so the share has to be multiplied by itself: ${num(a / 100, 4)}${raised(n)}.`, mistake: "same-amount-each-step", work: [`${num(a, 4)} / ${n} = ${num(a / n)}`] },
          { value: a ** (n * n) / 100 ** (n * n - 1), why: `You made the cloud ${n * n} times thinner. It goes with the root of the salt, so only ${n} times.`, mistake: "grows-evenly", work: [`${num(a / 100, 4)}${raised(n * n)} = ${num((a / 100) ** (n * n))}`] },
          { value: a, why: "The charge is the same, but the ions gather more closely now and hide it sooner.", mistake: "cloud-forgotten", work: [`Still ${num(a, 4)} percent`] },
          { value: 100 * (a / 100) ** (1 / n), why: "It went the wrong way. More salt makes the push reach less far, so less must be left.", mistake: "upside-down", work: [`${num(100 * (a / 100) ** (1 / n))} percent`] },
        ],
        typed: { unit: "%", hint: `How much thinner is the cloud? Then the same distance counts how many times as many steps of D?` },
        solution: [`${n * n} times the salt makes the cloud √${n * n} = ${n} times thinner.`, `So the same distance is now ${n} times as many steps of the length D.`, `Before, all the steps together left the share ${num(a / 100, 4)}. Now this happens ${n} times over: ${num(a / 100, 4)}${raised(n)} = ${num(b / 100)}.`, `That is ${num(b)} percent.`],
        sense: "The voltage at the surface itself also falls, so in truth even less arrives there than this share says.",
        proof: () => { const thick = solve((d) => left(x, d) - a / 100, 0.1, 200); return 100 * left(x, thick / n); },
      };
    },
  },
  {
    id: "wire-fence", name: "Wires in place of a wall",
    spot: "A row or a mesh of wires, how lumpy its field is at a distance, or how well a cage of mesh keeps a field out.",
    teach: [
      "Stand close to a picket fence, and you see single boards. Walk back fifty steps, and it is a gray wall. A fence of charged wires is like that for the field. Close by it is strong at each wire and weak between two. Farther off it is the even field of a sheet.",
      "The surprise is how fast this goes. The lumps are waves along the fence, up and down once for each spacing a. In empty space the bends have to add up to zero. A wave that bends strongly along the fence must bend just as strongly away from it, and the curve for that is e^(−2π z/a). One spacing away it has shrunk by e^(2π), which is 535 times.",
      "In numbers: at a height z the field swings around its average by a share of about 2 e^(−2π z/a). At half a spacing that is 9 percent up and down, at one spacing 0.4 percent, at two spacings less than one in a hundred thousand.",
      "A cage of mesh has a second leak that has nothing to do with this. The thin wires do not quite hold the whole wall at one voltage, and so a weak even field comes in. It does not fade inside. Only smaller holes and thicker wires help against it.",
    ],
    see: {
      demo: { plot: "wirefence" },
      guess: "At a height of 0.5 spacings the field is 1.090 above a wire and 0.917 between two. Now go to a full spacing. Will the ripple be half as large?",
      saw: "It is 1.004 and 0.996. The ripple has gone from 9 percent to 0.4, about 23 times smaller for half a spacing more. Half a spacing again would make it 23 times smaller once more.",
    },
    plan: [
      "Measure the height in wire spacings, z/a.",
      "The ripple goes with e^(−2π z/a): a factor of 535 for each whole spacing, 23 for each half.",
      "How large is it? About 2 e^(−2π z/a) of the average field, up and down.",
      "For a cage look at two leaks: the ripple, which fades with the distance, and the weak even field, which does not.",
    ],
    say: {
      ask: "The door of a microwave oven has a metal sheet full of holes. How can it hold the waves back and still let you look in?",
      points: ["Close to each hole the field is lumpy and pokes through a little", "These lumps die away within a hole width or two", "So a field with large waves does not get past small holes", "Light has waves much smaller than the holes, so it passes"],
      model: "Right at a hole a little of the field pokes through. But such lumps die away very fast, by hundreds of times for each hole width. So a hand's width behind the door there is practically nothing left. That works because the holes are much smaller than the waves in the oven, which are about 12 centimeters long. Light has waves thousands of times smaller than the holes, and so it goes straight through, and I can see my soup.",
    },
    step: "A fence of wires",
    before: { lesson: "harmonics", what: "that every repeating pattern is a sum of simple waves" },
    make: (r, level): Made | null => {
      /** The field above a real row of 2,401 charged wires, compared with its average. Height and place in spacings; the far rest is a smooth sheet. */
      const fence = (z: number, x: number) => { const N = 1200; let e = 0; for (let i = -N; i <= N; i++) e += z / ((x - i) ** 2 + z * z); return e / Math.PI + (Math.atan2(z, N + 0.5 - x) + Math.atan2(z, N + 0.5 + x)) / Math.PI; };
      const swing = (z: number) => (fence(z, 0) - fence(z, 0.5)) / 2;
      const [row, u, gaps] = r.pick([["A row of thin charged wires", "mm", [2, 4, 5, 8, 10, 20]], ["The grid of an old radio tube, a row of thin wires,", "mm", [0.5, 1, 1.5, 2]], ["A fence of charged wires", "cm", [2, 4, 5, 10, 15, 20]], ["A row of charged threads", "cm", [1, 2, 3, 5]]] as const), a = r.pick(gaps), step = 535;
      if (level === 1) {
        const m = r.pick([0.5, 1, 2]), f = step ** m, z1 = r.pick([0.5, 0.75, 1, 1.5]) * a, P = r.pick([5, 8, 10, 20, 40, 50, 60, 80, 100, 200, 400, 800]), p2 = P / f, far = m === 0.5 ? "half a spacing" : `${num(m)} ${m === 1 ? "spacing" : "spacings"}`, by = m === 0.5 ? "√535" : power(535, m);
        // With a stronger average field than this the air at the wires would give way.
        if ((P / 2) * step ** (z1 / a) > 3e5) return null;
        if (r.chance(0.5)) {
          const unit = p2 < 0.1 ? 1000 : 1, shown = p2 * unit;
          return {
            question: `${row} has a spacing of ${num(a)} ${u}. ${num(z1)} ${u} from the row the field swings up and down by ${num(P)} V/m around its average as you move along. How large is this swing if you go ${num(m * a)} ${u} farther away${unit > 1 ? ", in thousandths of a volt per meter" : ""}? Use that it shrinks by a factor of 535 for each wire spacing.`,
            right: { value: shown, why: `${num(m * a)} ${u} are ${far}. So the ripple shrinks ${m === 1 ? "" : `by ${by}, `}${num(f, 4)} times: ${num(p2)} V/m.` },
            wrong: [
              m === 1 ? { value: (P / 2) * unit, why: "You let it halve for one more step. But for each spacing it is divided by 535.", mistake: "same-amount-each-step", work: [`${num(P)} / 2 = ${num(P / 2)}`] } : { value: (P / (535 * m)) * unit, why: `You divided by ${num(m)} × 535. But each spacing divides once more, so 535 has to be taken to the power ${num(m)}.`, mistake: "same-amount-each-step", work: [`535 × ${num(m)} = ${num(535 * m, 4)}`, `${num(P)} / ${num(535 * m, 4)} = ${num(P / (535 * m))}`] },
              { value: P / ((z1 + m * a) / z1) ** 2 * unit, why: "You used an inverse square. Ripples do not spread out like the field of a charge. They die away much faster, because plus and minus lumps cancel.", mistake: "grows-evenly", work: [`${num(P)} / ${num((z1 + m * a) / z1, 5)}² = ${num(P / ((z1 + m * a) / z1) ** 2, 4)}`] },
              ...(unit > 1 ? [{ value: p2, why: "That is in volts per meter. The question asks for thousandths of that.", mistake: "powers-of-ten", work: [`${num(P)} / ${num(f, 4)} = ${num(p2)} V/m`] }] : []),
            ],
            typed: { unit: unit > 1 ? "mV/m" : "V/m", hint: "How many wire spacings farther is it? For each of them divide once by 535. Half a spacing divides by the root of 535." },
            solution: [`The ripple goes with e^(−2π z/a). For each spacing it shrinks by e^(2π) = 535.`, `${num(m * a)} ${u} farther is ${far}, so the factor is ${m === 1 ? "535" : `${by} = ${num(f, 4)}`}.`, `${num(P)} / ${num(f, 4)} = ${num(p2)} V/m${unit > 1 ? `, or ${num(shown)} thousandths` : ""}.`],
            sense: "The average field is still there, just as strong. Only the lumps are gone.",
            // Far from the row the slowest wave alone is left. Measured on real wires at 0.6 spacings and farther out.
            proof: () => (P * unit * (m > 1 ? (swing(1.1) / swing(0.6)) ** (2 * m) : swing(0.6 + m) / swing(0.6))),
          };
        }
        const k = r.pick([2, 3, 4, 5, 10]), high = r.chance(0.5), z = k * (high ? a * 0.2 : a * 0.1), a2 = a * k;
        return {
          question: `${row} has a spacing of ${num(a)} ${u}. At a height of ${num(z)} ${u} you find a certain ripple in the field. Another row has a spacing of ${num(a2)} ${u}. At which height does it have the same ripple, compared with its average field, in ${u === "mm" ? "millimeters" : "centimeters"}?`,
          right: { value: z * k, why: `Only z/a counts, here ${num(z)} / ${num(a)} = ${num(z / a)}. So the height grows in step with the spacing: ${k} × ${num(z)} = ${num(z * k)} ${u}.` },
          wrong: [
            { value: z, why: "The height alone does not decide. What counts is how many spacings it is.", mistake: "part-left-out", work: ["The same height, the same ripple"] },
            { value: z / k, why: "It went the wrong way. A coarser row is lumpy farther out, so you have to step back more.", mistake: "upside-down", work: [`${num(z)} / ${k} = ${num(z / k)}`] },
            { value: z * k * k, why: "You squared the factor. In e^(−2π z/a) the height and the spacing stand in a plain fraction.", mistake: "grows-evenly", work: [`${num(z)} × ${k}² = ${num(z * k * k)}`] },
          ],
          typed: { unit: u, hint: "The ripple goes with e^(−2π z/a). What has to stay the same?" },
          solution: ["The ripple, as a share of the average field, depends only on z/a, the height counted in spacings.", `In the first row z/a = ${num(z)} / ${num(a)} = ${num(z / a)}.`, `In the second row the same share needs z = ${num(z / a)} × ${num(a2)} = ${num(z * k)} ${u}.`],
          sense: "Make a photo of a fence larger, and nobody can tell. Only the ratio of the lengths is in the picture.",
          proof: () => a2 * solve((q) => Math.log(swing(q) / swing(z / a)), 0.02, 2.4),
        };
      }
      if (level === 2) {
        if (r.chance(0.35)) {
          const [gap, thick, R] = r.pick(CAGES), p = round((200 * leakGap(gap, thick / 2)) / (R * 10), 2), deep = r.pick([0.4, 0.5, 0.6, 0.7, 0.8]), z = gap * deep, ripple = 200 * Math.exp(-2 * Math.PI * deep), all = ripple + p;
          return {
            question: `A round cage of thin wires, ${gap} mm apart, stands in a steady, even field. Two things get in through its front. One is a ripple, at a depth z about 2 e^(−2π z/a) of the field outside. The other is a weak even field, ${num(p)} percent of the field outside. How many percent of the field outside can you still find at most, ${num(z)} mm behind the front wires?`,
            right: { value: all, why: `z/a = ${num(deep)}, so the ripple is 2 e^(−${num(2 * Math.PI * deep, 5)}) = ${num(ripple / 100)}, or ${num(ripple)} percent. The even field has not faded: ${num(ripple)} + ${num(p)} = ${num(all)} percent.` },
            wrong: [
              { value: ripple, why: "That is the ripple alone. The even field is there as well. It has no bend, so nothing makes it fade.", mistake: "part-left-out", work: [`2 × e^(−${num(2 * Math.PI * deep, 5)}) = ${num(ripple / 100)}, or ${num(ripple)} percent`] },
              { value: p, why: "That is the even field alone. So close to the wires the ripple is not gone yet.", mistake: "part-left-out", work: [`Only the ${num(p)} percent`] },
              { value: ripple / 2 + p, why: "The 2 in front of the e is missing.", mistake: "part-left-out", work: [`e^(−${num(2 * Math.PI * deep, 5)}) = ${num(ripple / 200)}, or ${num(ripple / 2)} percent`, `${num(ripple / 2)} + ${num(p)} = ${num(ripple / 2 + p)}`] },
            ],
            typed: { unit: "%", hint: "Work out the ripple at this depth. Then ask what becomes of the even field on the way in." },
            solution: [`The depth in spacings: z/a = ${num(z)} / ${gap} = ${num(deep)}.`, `The ripple: 2 × e^(−2π × ${num(deep)}) = 2 × ${num(ripple / 200, 4)} = ${num(ripple / 100)}, or ${num(ripple)} percent.`, `The even field does not bend, so nothing makes it fade. Here it is still ${num(p)} percent.`, `Where the two point the same way they add up to ${num(ripple)} + ${num(p)} = ${num(all)} percent.`],
            sense: `Go twice as deep, and the ripple is down to ${num((ripple * ripple) / 200)} percent. The ${num(p)} percent stay, even in the middle of the cage.`,
            // Another way: walk in from the wires in small steps. The ripple loses the same share at each step, the even field nothing.
            proof: () => { const n = 40000; let v = 200; for (let i = 0; i < n; i++) v *= 1 - (2 * Math.PI * deep) / n; return v + p; },
          };
        }
        const t = r.pick([0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 1]), z = Number((t * a).toFixed(3)), share = 200 * Math.exp(-2 * Math.PI * t);
        if (r.chance(0.5)) return {
          question: `${row} has a spacing of ${num(a)} ${u}. By how many percent of its average does the field swing up and down when you move along at a height of ${num(z)} ${u}? The ripple there is about 2 e^(−2π z/a) of the average.`,
          right: { value: share, why: `z/a = ${num(t)}, so 2 × e^(−${num(2 * Math.PI * t, 5)}) = ${num(share / 100)}, which is ${num(share)} percent.` },
          wrong: [
            { value: share / 2, why: "The 2 in front of the e is missing. The field swings by that much both up and down.", mistake: "part-left-out", work: [`e^(−${num(2 * Math.PI * t, 5)}) = ${num(share / 200)}`] },
            { value: 200 * Math.exp(-t), why: "The 2π is missing in the exponent. The wave turns by 2π for each spacing, and it fades at the same rate.", mistake: "upside-down", work: [`2 × e^(−${num(t)}) = ${num(2 * Math.exp(-t))}`] },
            { value: share / 100, why: "That is the share as a plain number. In percent it is a hundred times as large.", mistake: "powers-of-ten", work: [`${num(share / 100)}`] },
          ],
          typed: { unit: "%", hint: "First z/a, the height in spacings. Times 2π is the exponent. In the end times 100 for percent." },
          solution: [`Height in spacings: z/a = ${num(z)} / ${num(a)} = ${num(t)}.`, `The exponent is 2π × ${num(t)} = ${num(2 * Math.PI * t, 5)}, and e^(−${num(2 * Math.PI * t, 5)}) = ${num(share / 200, 4)}.`, `2 × ${num(share / 200, 4)} = ${num(share / 100)}, or ${num(share)} percent up and down.`],
          sense: "Compare with the graph of the lesson: 9 percent at half a spacing, and less than half a percent at one.",
          proof: () => 100 * swing(t),
        };
        const p = r.pick([0.1, 0.2, 0.5, 1, 2, 4, 5]), far = (a * Math.log(200 / p)) / (2 * Math.PI);
        return {
          question: `${row} has a spacing of ${num(a)} ${u}. From which height on is its field even to within ${num(p)} percent up and down, in ${u === "mm" ? "millimeters" : "centimeters"}? The ripple is about 2 e^(−2π z/a) of the average.`,
          right: { value: far, why: `2 e^(−2π z/a) = ${num(p / 100)} gives 2π z/a = ln ${num(200 / p)} = ${num(Math.log(200 / p), 4)}, so z = ${num(far / a, 4)} × ${num(a)} = ${num(far)} ${u}.` },
          wrong: [
            { value: (a * Math.log(100 / p)) / (2 * Math.PI), why: "The 2 in front of the e got lost.", mistake: "part-left-out", work: [`ln ${num(100 / p)} = ${num(Math.log(100 / p), 4)}`] },
            { value: a * Math.log(200 / p), why: "The 2π is missing. The ripple fades more than six times as fast as that.", mistake: "stopped-early", work: [`${num(a)} × ${num(Math.log(200 / p), 4)} = ${num(a * Math.log(200 / p))}`] },
            { value: (a * 100) / p, why: "You let the ripple fade evenly with the distance. It loses the same factor for every spacing.", mistake: "same-amount-each-step", work: [`${num(a)} × ${num(100 / p)} = ${num((a * 100) / p)}`] },
            { value: (a * Math.log10(200 / p)) / (2 * Math.PI), why: "You used the logarithm to the base 10. For a power of e it has to be the natural one, ln.", mistake: "upside-down", work: [`log ${num(200 / p)} = ${num(Math.log10(200 / p))}`] },
          ],
          typed: { unit: u, hint: `Set 2 e^(−2π z/a) equal to ${num(p / 100)} and undo the e with the natural logarithm.` },
          solution: [`We want 2 e^(−2π z/a) = ${num(p / 100)}, so e^(2π z/a) = 2 / ${num(p / 100)} = ${num(200 / p)}.`, `The natural logarithm: 2π z/a = ln ${num(200 / p)} = ${num(Math.log(200 / p), 5)}.`, `z/a = ${num(Math.log(200 / p), 5)} / 6.2832 = ${num(far / a, 4)}, and z = ${num(far / a, 4)} × ${num(a)} = ${num(far)} ${u}.`],
          sense: "Even for a tenth of a percent it takes only a little more than one spacing.",
          proof: () => a * solve((q) => 100 * swing(q) - p, 0.3, 2.2),
        };
      }
      if (r.chance(0.4)) {
        const [gap, thick, R] = r.pick(CAGES), w = thick / 2, off = leakGap(gap, w), x = (200 * off) / (R * 10), rule = "The share of the outside field that gets in is about 2 δ/R, with δ = (a / 2π) × ln(a / (2π w)). Here R is the radius of the cage, a the distance from wire to wire, and w the radius of a wire.";
        const finer = r.chance(0.5), x2 = finer ? (200 * leakGap(gap / 2, w)) / (R * 10) : 0;
        if (finer && gap / 2 < 2.4 * Math.PI * w) return null;
        if (finer) return {
          question: `A round cage is made of wires ${num(thick)} mm thick, ${gap} mm apart. In a steady, even field a weak field leaks in that does not fade inside. ${rule} You build the same cage again, with the same wires only ${num(gap / 2)} mm apart. How many times weaker is the leak?`,
          right: { value: x / x2, why: `δ falls from ${num(off, 4)} to ${num(leakGap(gap / 2, w), 4)} mm. The spacing in front is halved, and the logarithm shrinks as well: ${num(off, 4)} / ${num(leakGap(gap / 2, w), 4)} = ${num(x / x2)}.` },
          wrong: [
            { value: 2, why: "You halved only the spacing in front. But the spacing also stands in the logarithm, and that shrinks as well.", mistake: "part-left-out", work: ["Half the spacing, half the leak"] },
            { value: 4, why: "You used a square. The spacing stands once in front and once inside a logarithm, and that is no square.", mistake: "grows-evenly", work: ["2² = 4"] },
            { value: x / x2 / 2, why: "That is how much the logarithm shrinks. The spacing in front of it is halved, too.", mistake: "part-left-out", work: [`${num(Math.log(gap / (2 * Math.PI * w)), 5)} / ${num(Math.log(gap / (4 * Math.PI * w)), 5)} = ${num(x / x2 / 2)}`] },
          ],
          typed: { unit: "times", hint: "Work out δ for each of the two spacings. The radius of a wire is half its thickness. R is the same both times, so it drops out." },
          solution: [`The radius of a wire is ${num(w)} mm, so 2π w = ${num(2 * Math.PI * w, 4)} mm.`, `Before: δ = ${gap} / 6.283 × ln(${gap} / ${num(2 * Math.PI * w, 4)}) = ${num(gap / (2 * Math.PI), 5)} × ${num(Math.log(gap / (2 * Math.PI * w)), 5)} = ${num(off, 4)} mm.`, `After: δ = ${num(gap / 2)} / 6.283 × ln(${num(gap / 2)} / ${num(2 * Math.PI * w, 4)}) = ${num(gap / (4 * Math.PI), 5)} × ${num(Math.log(gap / (4 * Math.PI * w)), 5)} = ${num(leakGap(gap / 2, w), 4)} mm.`, `The radius of the cage has not changed, so the leak goes with δ: ${num(off, 4)} / ${num(leakGap(gap / 2, w), 4)} = ${num(x / x2)} times weaker.`],
          sense: "A finer mesh pays off twice. Going farther away from the mesh would not help at all, for this field does not fade.",
          proof: () => cageLeak(R * 10, gap, w) / cageLeak(R * 10, gap / 2, w),
        };
        return {
          question: `A round cage has a radius of ${R} cm. Its wires are ${num(thick)} mm thick and ${gap} mm apart. In a steady, even field a weak field leaks in that does not fade inside. ${rule} How many percent get in?`,
          right: { value: x, why: `With w = ${num(w)} mm, δ = ${num(gap / (2 * Math.PI), 5)} × ${num(Math.log(gap / (2 * Math.PI * w)), 5)} = ${num(off, 4)} mm. Then 2 × ${num(off, 4)} / ${R * 10} = ${num(x / 100)}, or ${num(x)} percent.` },
          wrong: [
            { value: (200 * leakGap(gap, thick)) / (R * 10), why: "You put in the thickness of a wire. The w is its radius, half of that.", mistake: "upside-down", work: [`ln(${gap} / (2π × ${num(thick)})) = ${num(Math.log(gap / (2 * Math.PI * thick)))}`] },
            { value: x / 2, why: "The 2 in front is missing. The front and the back of the cage both leak.", mistake: "part-left-out", work: [`δ/R = ${num(off, 4)} / ${R * 10} = ${num(x / 200)}`] },
            { value: x / Math.LN10, why: "You used the logarithm to the base 10. Here it has to be the natural one, ln.", mistake: "upside-down", work: [`log(${gap} / ${num(2 * Math.PI * w, 4)}) = ${num(Math.log10(gap / (2 * Math.PI * w)))}`] },
            { value: x * 10, why: "You left the radius of the cage in centimeters and the rest in millimeters.", mistake: "powers-of-ten", work: [`2 × ${num(off, 4)} / ${R} = ${num(x / 10)}`] },
          ].filter((q) => q.value > 0),
          typed: { unit: "%", hint: "First δ, in millimeters. The radius of a wire is half its thickness. Then put the radius of the cage in millimeters as well." },
          solution: [`The radius of a wire is ${num(w)} mm, so 2π w = ${num(2 * Math.PI * w, 4)} mm, and ln(${gap} / ${num(2 * Math.PI * w, 4)}) = ${num(Math.log(gap / (2 * Math.PI * w)), 5)}.`, `δ = ${gap} / 6.283 × ${num(Math.log(gap / (2 * Math.PI * w)), 5)} = ${num(off, 4)} mm.`, `The cage has R = ${R * 10} mm: 2 × ${num(off, 4)} / ${R * 10} = ${num(x / 100)}, or ${num(x)} percent.`],
          sense: "It is the same in the middle of the cage as near the mesh. Only finer spacing or thicker wires make it smaller.",
          proof: () => 100 * cageLeak(R * 10, gap, w),
        };
      }
      if (r.chance(0.5)) {
        const dist = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), p = r.pick([0.1, 0.2, 0.5, 1, 2]), wide = (2 * Math.PI * dist) / Math.log(200 / p), what = r.pick(["A sensitive instrument", "A glowing screen", "A camera chip", "A photo plate"]);
        return {
          question: `${what} stands ${dist} mm behind a grid of thin parallel wires. The field there may swing by at most ${num(p)} percent around its average. How far apart may the wires be at most, in millimeters? The ripple is about 2 e^(−2π z/a) of the average.`,
          right: { value: wide, why: `2 e^(−2π × ${dist}/a) = ${num(p / 100)} gives 2π × ${dist}/a = ln ${num(200 / p)} = ${num(Math.log(200 / p), 4)}. So a = ${num(2 * Math.PI * dist, 4)} / ${num(Math.log(200 / p), 4)} = ${num(wide)} mm.` },
          wrong: [
            { value: (dist * Math.log(200 / p)) / (2 * Math.PI), why: "You turned the fraction over. A stricter limit must make the wires stand closer, not wider apart.", mistake: "upside-down", work: [`${dist} × ${num(Math.log(200 / p), 4)} / 6.283 = ${num((dist * Math.log(200 / p)) / (2 * Math.PI))}`] },
            { value: dist / Math.log(200 / p), why: "The 2π is missing. The ripple fades more than six times as fast as that, so the wires may stand wider apart.", mistake: "part-left-out", work: [`${dist} / ${num(Math.log(200 / p), 4)} = ${num(dist / Math.log(200 / p))}`] },
            { value: (dist * p) / 100, why: "You let the ripple fade evenly with the distance. Then the wires would have to be as fine as dust. It really fades by the same factor for every spacing.", mistake: "same-amount-each-step", work: [`${dist} × ${num(p / 100)} = ${num((dist * p) / 100)}`] },
            { value: (2 * Math.PI * dist) / Math.log10(200 / p), why: "You used the logarithm to the base 10. For a power of e it has to be the natural one, ln.", mistake: "upside-down", work: [`log ${num(200 / p)} = ${num(Math.log10(200 / p))}`] },
          ],
          typed: { unit: "mm", hint: "This time z is known and a is asked. First the logarithm, and then solve for a." },
          solution: [`We want 2 e^(−2π z/a) = ${num(p / 100)}, with z = ${dist} mm.`, `So e^(2π z/a) = ${num(200 / p)}, and 2π z/a = ln ${num(200 / p)} = ${num(Math.log(200 / p), 4)}.`, `a = 2π × ${dist} / ${num(Math.log(200 / p), 4)} = ${num(2 * Math.PI * dist, 4)} / ${num(Math.log(200 / p), 4)} = ${num(wide)} mm.`],
          sense: "That is not far from the distance itself. A row with gaps as wide as the way behind it already looks like a wall.",
          proof: () => solve((q) => p - 100 * swing(dist / q), dist / 2.4, dist * 3),
        };
      }
      const t = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4]), over = r.chance(0.5), E0 = r.pick([100, 200, 400, 500, 800, 1000, 2000, 5000]), z = Number((t * a).toFixed(3)), sign = over ? 1 : -1, E = E0 * (over ? 1 / Math.tanh(Math.PI * t) : Math.tanh(Math.PI * t)), q = Math.exp(-2 * Math.PI * t), one = E0 * (1 + sign * 2 * q);
      if (Math.abs(one / E - 1) < 0.07) return null;
      return {
        question: `${row} has a spacing of ${num(a)} ${u}. Far away its field is ${num(E0)} V/m. Close by many waves count: 1 ripple to each spacing brings the share 2 e^(−2π z/a), 2 ripples bring 2 e^(−4π z/a), 3 bring 2 e^(−6π z/a), and so on. ${over ? "Straight above a wire they all add to the average" : "Halfway between two wires they are taken away and added by turns"}. How strong is the field at a height of ${num(z)} ${u} ${over ? "above a wire" : "between two wires"}?`,
        right: { value: E, why: `With s = e^(−2π × ${num(t)}) = ${num(q, 4)} the sum is 1 ${over ? "+" : "−"} 2 s + 2 s² ${over ? "+" : "−"} 2 s³ + … = ${over ? "(1 + s) / (1 − s)" : "(1 − s) / (1 + s)"} = ${num(E / E0, 4)}. Times ${num(E0)} that is ${num(E)} V/m.` },
        wrong: [
          ...(one > 0 ? [{ value: one, why: "You stopped after the first wave. So close to the wires the finer ones count as well.", mistake: "stopped-early", work: [`${num(E0)} × (1 ${over ? "+" : "−"} 2 × ${num(q, 4)}) = ${num(one)}`] }] : []),
          { value: E0, why: "That is the average, as if the row were a sheet. So close to it the field is still lumpy.", mistake: "part-left-out", work: [`${num(E0)} V/m`] },
          { value: E0 * (over ? Math.tanh(Math.PI * t) : 1 / Math.tanh(Math.PI * t)), why: over ? "That is the field between two wires. Above a wire it is stronger than the average." : "That is the field above a wire. Between two wires it is weaker than the average.", mistake: "sign-lost", work: [`${num(E0 * (over ? Math.tanh(Math.PI * t) : 1 / Math.tanh(Math.PI * t)))} V/m`] },
        ],
        typed: { unit: "V/m", hint: "Call e^(−2π z/a) s. Then the shares are 2 s, 2 s², 2 s³ and so on. Add as many as you need." },
        solution: [
          `z/a = ${num(t)}. Call s = e^(−2π × ${num(t)}) = ${num(q, 4)}. The finer waves bring s², s³ and so on, for each one fades by one more factor.`,
          `So E = ${num(E0)} × (1 ${over ? "+" : "−"} 2 s + 2 s² ${over ? "+" : "−"} 2 s³ + …).`,
          `Such a sum is easy: s + s² + s³ + … = s / (1 − s). ${over ? "So the bracket is 1 + 2 s / (1 − s) = (1 + s) / (1 − s)" : "With signs by turns the bracket becomes 1 − 2 s / (1 + s) = (1 − s) / (1 + s)"}.`,
          `${over ? `(1 + ${num(q, 4)}) / (1 − ${num(q, 4)})` : `(1 − ${num(q, 4)}) / (1 + ${num(q, 4)})`} = ${num(E / E0, 4)}, and ${num(E0)} × ${num(E / E0, 4)} = ${num(E)} V/m.`,
        ],
        sense: "At a tenth of the spacing it is over three times the average above a wire, and less than a third of it between two. At one spacing you would hardly notice a difference.",
        proof: () => E0 * fence(t, over ? 0 : 0.5),
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "finding-fields", mistakes, ideas,
  questions: {
    // On a flat grid, one point in empty space has four neighbors at 100, 40, 20 and 0 volts.
    "1aqdhlz": {
      idea: "averaging", level: 1,
      typed: [
        { value: 53.3, why: "You left out the neighbor at 0 volts. Zero is a voltage like any other, and it pulls the average down.", mistake: "part-left-out", work: ["160 / 3 = 53.3"] },
        { value: 50, why: "That is halfway between the highest and the lowest. The other two count just as much.", mistake: "part-left-out", work: ["(100 + 0) / 2 = 50"] },
        { value: 160, why: "That is the sum. An average cannot be higher than all of its values, so divide by four.", mistake: "stopped-early", work: ["100 + 40 + 20 + 0 = 160"] },
        { value: 30, why: "That is halfway between the two in the middle. All four neighbors count alike.", mistake: "part-left-out", work: ["(40 + 20) / 2 = 30"] },
      ],
      solution: ["In empty space every point is the average of its neighbors.", "There are four of them: 100 + 40 + 20 + 0 = 160.", "160 / 4 = 40 V."],
      sense: "It lies between 0 and 100, as an average must. It is below the middle, because three of the four are low.",
    },
    // A computer's table, or a lucky guess, fits the voltage on every piece of metal
    dg6wtd: {
      idea: "averaging", level: 2, options: [{ mistake: "guess-is-no-answer" }, { mistake: "guess-is-no-answer" }, null],
      solution: ["Suppose that there were two answers. Subtract one from the other, point by point.", "On all the metal the difference is zero, because both have the right voltage there. In between the difference also obeys the rule of averages.", "So it can have no hill and no pit: a highest point would be higher than its own average. It is zero at the edges and flat in between, so it is zero everywhere.", "The two answers are one and the same."],
      sense: "This is what makes every trick of the lesson worth something. Whatever fits is the truth, wherever it came from.",
    },
    // With U = x² − y² as the voltage in volts, and x and y in meters
    xj6hpe: {
      idea: "formula-fields", level: 1,
      typed: [
        { value: 14, why: "You added the two slopes as plain numbers. They stand at a right angle.", mistake: "arrows-as-numbers", work: ["6 + 8 = 14"] },
        { value: 7, why: "That is the size of the voltage at the point, 9 − 16. The field is its slope.", mistake: "value-for-slope", work: ["3² − 4² = −7"] },
        { value: 5, why: "That is the distance from the center. The slopes are 2 x and 2 y, so the field is twice as much.", mistake: "stopped-early", work: ["√(3² + 4²) = 5"] },
        { value: 100, why: "That is the square of the field. The root is still missing.", mistake: "stopped-early", work: ["6² + 8² = 100"] },
        { value: 2, why: "You subtracted the two slopes. The minus sign only says which way the second one points.", mistake: "arrows-as-numbers", work: ["8 − 6 = 2"] },
      ],
      solution: ["The field is how steep the voltage is. Along x the slope is 2 x = 6, along y it is −2 y = −8.", "The two directions are at a right angle, so the steepest slope is the long side of a triangle with the sides 6 and 8.", "√(36 + 64) = √100 = 10 V/m."],
      sense: "The point is 5 m from the center, and in this field the strength is always twice the distance.",
    },
    // For those who went deeper: a long metal rod, 1 cm in radius
    m81pb1: {
      idea: "rods-and-wires", level: 2,
      typed: [
        { value: 1600, why: "That is the field right at the skin. You are twice as far from the middle.", mistake: "part-left-out", work: ["2 × 800 = 1,600"] },
        { value: 200, why: "That is only what the rod adds. The old even field is still there.", mistake: "part-left-out", work: ["800 / 4 = 200"] },
        { value: 1200, why: "You used a/x once. The part of the rod goes with a²/x².", mistake: "grows-evenly", work: ["800 × (1 + 1/2) = 1,200"] },
        { value: 600, why: "That is the field beside the rod. In front of it the part of the rod adds to the old field.", mistake: "sign-lost", work: ["800 × (1 − 1/4) = 600"] },
      ],
      solution: ["In front of the rod two fields add up: the even one, and that of the charge which has shifted in the rod.", "The second is a²/x² times the first. Here a = 1 cm and x = 2 cm, so that is 1/4.", "(1 + 1/4) × 800 = 1,000 V/m."],
      sense: "At the skin it is 1,600 and far away 800. At 2 cm most of the difference is already gone.",
    },
    // You want to protect a small instrument from strong fields without closing it in completely.
    "1hl9msa": {
      idea: "corners-and-edges", level: 2, options: [{ mistake: "near-metal-is-safe" }, null, { mistake: "near-metal-is-safe" }],
      solution: ["Close to a bend in metal the field goes with r^(p − 1), where p = 180° divided by the open angle.", "At the edge of a plate the angle is 360°, so p is ½ and the field goes with 1/√r. It grows as you come closer.", "In an inner corner of 90° p is 2, and the field goes with r. It fades to nothing as you go in. In a narrower corner it fades even faster."],
      sense: "In a corner there is metal of one voltage close by on both sides. So there is hardly any difference in voltage left, and no room for a field.",
    },
    // Why do the electrons in the plasma swing instead of just returning to their places?
    lqfga3: {
      idea: "ringing-electrons", level: 1, options: [{ mistake: "swing-needs-driver" }, { mistake: "swing-needs-driver" }, null],
      solution: ["The bare layer pulls the electrons back. The farther they are out, the harder it pulls.", "So they get faster all the way back. When they reach their places, the pull is zero, but their speed is greatest.", "Nothing stops them there. They shoot past, and now the pull works the other way. So it goes on, to and fro."],
      sense: "It is like a swing that you pull to one side and let go. A pull toward the middle and a mass that keeps its motion are enough.",
    },
    // In a year when the Sun is very active, a layer of the ionosphere above the tropics
    "127gtvk": {
      idea: "ringing-electrons", level: 1,
      typed: [
        { value: 2, why: "That is the root of the number, in millions. Multiply it by 9.", mistake: "stopped-early", work: ["√(4 × 10¹²) = 2 × 10⁶"] },
        { value: 36, why: "You did not take the root of the 4, only of the power of ten.", mistake: "grows-evenly", work: ["9 × 4 × 10⁶ = 36 × 10⁶"] },
        { value: 6, why: "You took the root of the 9 as well. It already stands outside of the root.", mistake: "upside-down", work: ["√(9 × 4) = 6"] },
        { value: 180, why: "A power of ten got lost. The root of 10¹² is 10⁶.", mistake: "powers-of-ten", work: ["9 × 2 × 10⁷ = 180 × 10⁶"] },
      ],
      solution: ["The root of 4 × 10¹²: √4 = 2, and √(10¹²) = 10⁶. Together 2 × 10⁶.", "f = 9 × 2 × 10⁶ = 18 × 10⁶ swings per second.", "One MHz is a million swings per second, so that is 18 MHz."],
      sense: "On a usual day the layer has a quarter of that, and rings at 9 MHz. Four times the electrons, twice the frequency.",
    },
    // In slightly salty water the cloud around a grain is 3 nm thick.
    "1oosp0h": {
      idea: "salt-cloud", level: 1,
      typed: [
        { value: 0.75, why: "You let the thickness shrink evenly with the salt. It is D² that does that, so take the root of 4.", mistake: "grows-evenly", work: ["3 / 4 = 0.75"] },
        { value: 6, why: "More salt makes the cloud thinner. A denser crowd closes in on the charge.", mistake: "upside-down", work: ["3 × 2 = 6"] },
        { value: 3, why: "The charge on the grain has not changed. But there are more ions now, and they hide it sooner.", mistake: "cloud-forgotten", work: ["The same charge, the same reach"] },
        { value: 12, why: "Two slips at once: the root is missing, and more salt makes the cloud thinner, not thicker.", mistake: "upside-down", work: ["3 × 4 = 12"] },
      ],
      solution: ["D² = ε k T / (2 n₀ q²). The salt n₀ stands below, so D² goes with one over the salt.", "Four times the salt makes D² four times smaller, and D itself √4 = 2 times smaller.", "3 / 2 = 1.5 nm."],
      sense: "To halve it once more you would need four times as much again, 16 times the salt of the beginning.",
    },
    // A protein is a long, bendy chain of atoms.
    h3xpii: {
      idea: "salt-cloud", level: 2, options: [{ mistake: "cloud-forgotten" }, null, { mistake: "cloud-forgotten" }],
      solution: ["With little salt the cloud around each charge is thick. The charges along the chain feel each other from far away, push, and keep it stretched out.", "Much salt makes the cloud thin. Now each charge is hidden within a fraction of a nanometer.", "The push that kept things apart is gone, except at very close range. The short-range pulls between atoms take over: the chain can curl up, and chains can clump."],
      sense: "It is the same story as the clay at the mouth of a river.",
    },
    // You want a cage of wire mesh to keep steady electric fields from an instrument.
    "1xh3oo6": {
      idea: "wire-fence", level: 2, options: [null, { mistake: "part-left-out" }, { mistake: "holes-let-through" }],
      solution: ["There are two leaks. The first is the ripple close to the mesh. It shrinks by hundreds of times for each hole width, so a little distance takes care of it.", "The second is a weak even field that comes in because thin wires do not quite hold the whole wall at one voltage. It does not fade inside.", "Against the second only the mesh itself helps: holes that are small compared with the cage, and sturdy wires."],
      sense: "In the lesson, wires 1 mm thick and 1 cm apart around 20 cm let 3.5 percent of the field in. At half the spacing it was under 1 percent.",
    },
  },
};
