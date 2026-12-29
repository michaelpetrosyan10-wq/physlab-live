/** The coach for "Tricks for finding fields". See README.md in the folder above. */
import { moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, plus, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "part-left-out", habit: "part", name: "Counted only a part",
    thinking: "One thing stands out, and that's what you worked with. It's easy to miss the quiet part next to it, like a neighbor at 0 volts, the even field that was there all along, the other part of an arrow, or a second way for the field to get in.",
    why: [
      "Say four friends each put whatever they have into a jar, and one of them has nothing. To find the average you still divide by four. A neighbor at 0 volts counts in just the same way.",
      "Fields are like that too. Whatever a piece of metal adds comes on top of the field that was already there. It doesn't replace it.",
    ],
    fix: "Before you calculate, list all the sources or neighbors, and then check them off one by one.",
    always: "Zero is a value too, so count first and then calculate.",
  },
  {
    id: "guess-is-no-answer", habit: "limits", name: "Didn't trust an answer that fits",
    thinking: "If an answer was just guessed, or came out of a computer as a table of numbers, it doesn't feel like real knowledge. Maybe there's another one that fits just as well.",
    why: [
      "Suppose there were two answers. If you subtract one from the other, the difference is zero on all the metal, and in between it's the average of its surroundings at every point. Could it have a hill somewhere? No, because the top of a hill is higher than everything around it, so it can't be the average. A pit fails for the same reason. So the difference is zero everywhere.",
      "Think of a key. If it opens the lock, it's the right key, and nobody asks where you found it.",
    ],
    fix: "Test the answer itself and not the way it was found. It needs the right voltage on all the metal, and it has to obey the averaging rule in between.",
    always: "If it fits all the metal and obeys the averaging rule, it's the answer.",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added arrows like plain numbers",
    thinking: "The field has two parts, so you added their sizes, the way you'd add two prices. If both parts pointed in the same direction, that would even be right.",
    why: [
      "Walk 3 steps east and then 4 steps north. You've taken 7 steps, but you're only 5 steps from where you started.",
      "The slope along x and the slope along y are at right angles, just like east and north. So the steepest slope is the long side of the triangle they make.",
    ],
    fix: "Square both parts, add them, and take the square root.",
    always: "Two parts at right angles: square them, add, and take the square root.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Used the wrong power",
    thinking: "This rule has a power in it, like a square root or a square, and you used a different one. Most often people use none at all: four times as much of one thing, so four times as much of the other, or a quarter. That works so often that it feels like a law.",
    why: [
      "Make a pendulum four times as long, and a swing takes only twice as long, not four times. Square roots like that show up all over nature, whenever there's a square on the other side of the equation.",
      "Here D² goes as one over the amount of salt, and ω² goes as the number of electrons. In a corner, the power even depends on the angle. So \"four times as much\" tells you nothing until you know the power.",
    ],
    fix: "Write down which power it is, such as a square root, a square, or one over a square root. Only then put in the factor.",
    always: "First ask which power is in the rule: a square root, a square, or none.",
  },
  {
    id: "ball-rule-for-rod", habit: "limits", name: "Used the rule for a ball on a rod",
    thinking: "The field of a point charge goes as 1/r², and a metal ball makes an even field three times as strong at its front. Those are the rules you know best, so you used them here too.",
    why: [
      "If a room is lit by one small bulb, the light is four times weaker at twice the distance. Near a long glowing tube it's only half as strong at twice the distance. As you step back, more and more of the tube shines at you almost head-on, and that makes up for part of the loss.",
      "Wires and rods are long like the tube, so their field spreads out sideways but not along them. That's why it falls more slowly: 1/r for a wire and a²/r² for a rod. And at its front, a rod makes the field 2 times as strong instead of 3.",
    ],
    fix: "Ask whether the thing is round like a ball or long like a rod. If it's long, use the rules for wires and rods.",
    always: "For something long like a rod, use one power of r less than for a ball.",
  },
  {
    id: "near-metal-is-safe", habit: "everyday", name: "Thought metal that sticks out gives shelter",
    thinking: "A lightning rod is a metal spike, and it protects a house. A metal box keeps fields out. So it seems that any piece of metal should protect whatever sits on it.",
    why: [
      "A lightning rod protects the house because it takes the strike itself, so its tip is the worst place to be. The field is strongest there, and that's why the spark starts there.",
      "In damp weather you can hear a high-voltage line crackle. The sound comes from places where something sticks out, like a hanging drop, a scratch or a sharp edge. That's why engineers make every clamp up there round and smooth.",
    ],
    fix: "Ask where the field lines end. They crowd together where metal sticks out, and hardly any of them find their way into a corner.",
    always: "Fields are strong at outside edges and weak inside corners.",
  },
  {
    id: "swing-needs-driver", habit: "everyday", name: "Thought swinging needs a driver",
    thinking: "Things go back to where they belong and stay there. So if they keep swinging back and forth, it seems that something has to bounce them back or keep pushing them.",
    why: [
      "Pull a child on a swing to one side and let go. Nobody is pushing, and there's nothing to bounce off. But the child doesn't stop at the lowest point, because that's where the swing is moving fastest.",
      "All it takes is a pull toward the middle and a mass that keeps moving. In the middle the pull is zero, but the speed isn't.",
    ],
    fix: "Look for two things: what pulls it back, and what has mass. Together they'll swing on their own.",
    always: "In the middle the pull is gone, but the speed isn't.",
  },
  {
    id: "cloud-forgotten", habit: "part", name: "Forgot the cloud around a charge",
    thinking: "The charges on the grain or the chain are still there, and salt only brings more charge into the water. So it seems that their push should stay the same, or even grow.",
    why: [
      "Think of a famous person in a crowd. Everyone nearby turns toward them, but from ten meters away all you see is backs. The bigger the crowd, the less you can tell who's in the middle.",
      "The salt ions do the same thing. The ones with the opposite sign gather around the charge until, from outside, the two cancel. The charge is still there, but its push doesn't reach beyond the cloud.",
    ],
    fix: "Don't ask whether the charge is still there. Ask how far its push reaches.",
    always: "In salt water you only feel a charge as far out as its cloud.",
  },
  {
    id: "same-amount-each-step", habit: "scaling", name: "Took away the same amount at each step",
    thinking: "After one step a part was gone, so it seems that every further step should take away just as much, or that twice as many steps should leave half as much. For a candle burning down, equal steps really do take equal amounts.",
    why: [
      "If every step took away the same amount, the voltage would hit zero after a few steps and then go negative. It never does.",
      "It's the fraction that stays the same, not the amount. If a third is left after one step, then a third of that third is left after two, which is a ninth.",
    ],
    fix: "For each step, multiply by the same factor. For a distance x that gives e^(−x/D).",
    always: "Each step multiplies by the same factor. It doesn't take away the same amount.",
  },
  {
    id: "holes-let-through", habit: "everyday", name: "Thought a wall with holes is no wall",
    thinking: "Water, air and light get through every hole. So it seems that only a solid wall can keep a field out, or one with holes too small for anything to get through.",
    why: [
      "A field isn't something that squirts through holes. It's made by all the charges together. The wires around a hole carry charge, and a little way behind the hole their fields have blended into the one a solid sheet would make.",
      "A tennis racket stops a ball even though it's mostly holes. What matters is how big the holes are compared with the thing you want to stop. For a field, you compare them with your distance from the mesh and with the size of the cage.",
    ],
    fix: "Compare the holes with your distance from the mesh. One hole-width away, there's hardly any ripple left.",
    always: "Compare the holes with your distance and with the size of the cage.",
  },
  {
    id: "value-for-slope", habit: "change", name: "Mixed up voltage and field",
    thinking: "Voltage and field belong to the same picture and come out of the same formula. So it's easy to use one where the question wants the other: its value at that point, its power of the distance, or the line where it stays the same.",
    why: [
      "On a high plateau you're 3,000 meters up, and a ball doesn't roll at all. On a steep little bank 2 meters high, it does. It's the slope that makes it roll, not the height.",
      "The voltage x² − y² is zero all along the diagonal. But the field there isn't zero, because as soon as you step to the side, the voltage changes.",
    ],
    fix: "For the voltage, put the point into the formula. For the field, find the slopes first and then put in the point. If it goes as a power of the distance, the field has one power less.",
    always: "The field is the slope, so find the slope first and then put in the point.",
  },
  {
    id: "powers-of-ten", habit: "units", name: "Lost a power of ten",
    thinking: "This lesson has huge numbers under square roots, and centimeters mixed with meters. One small slip, and the digits are right but the size isn't.",
    why: [
      "A square root cuts the power in half: √(10¹²) is 10⁶, not 10¹². If the power is odd, make it even first. For example, 10¹¹ is 10 × 10¹⁰, so its square root is 3.16 × 10⁵.",
      "And for a field in volts per meter, the distance has to be in meters. 5,000 volts over 1 cm is 500,000 volts per meter, not 5,000.",
    ],
    fix: "Turn everything into meters first. Then work out the digits and the powers of ten separately.",
    always: "Change to meters first, and halve the power under a square root.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you do need it. But it's a number from partway through. It took some work to get there, so it feels like the answer.",
    why: [
      "In the lesson, the first round of averaging gives 25 and 31.25. Those numbers are fine, but the points haven't settled yet. In the end they're both at 33.3.",
      "A sum you haven't divided yet, a square before you take the root, a voltage when you need its slope: each of these is one step away from what was asked.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Say what your number is, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had numbers that belong to the problem. Then they went together in the wrong way: a fraction upside down, a factor on the wrong side, or one quantity where another belongs.",
    why: [
      "Test it with an extreme case. A huge amount of salt must make a very thin cloud, and a huge number of electrons must ring very fast. If your formula says the opposite, it's upside down.",
      "That takes five seconds, and you don't need any exact numbers for it.",
    ],
    fix: "Before you calculate, say in words whether the answer should get bigger or smaller.",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "sign-lost", habit: "direction", name: "Lost a sign",
    thinking: "The sizes are right, but a minus sign got lost or flipped along the way. That happens easily. Two fields can help each other or work against each other, and in x + i y there's i × i = −1, which brings in a sign you don't see coming.",
    why: [
      "Try an easy point. At x = 0, y = 1 the number z is i, and z² is −1. So x² − y² should give −1 there, and it does. With a plus it would give 1.",
      "You can check bends the same way. If two of them are positive, the third has to be negative, or they couldn't add up to zero.",
    ],
    fix: "Test your formula at x = 0 or y = 0, where you know what should come out.",
    always: "Check the sign by trying the formula at an easy point.",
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
    spot: "You're given voltages on a grid or points between pieces of metal, or you're asked whether an answer that fits has to be the right one.",
    teach: [
      "Picture people standing in rows on a big square, each holding a card with a number on it. The people along the edge were given their numbers and can't change them. Everyone else follows one rule: write down the average of your four neighbors. At first the numbers jump around, because whenever your neighbors change their cards, you have to change yours. But after a while nobody needs to change anything, and the numbers on the cards are the voltages in the empty space.",
      "Say your neighbors are at 100, 40, 20 and 0. They add up to 160, and dividing by four gives 40. The one at 0 counts too. In space you have six neighbors, two along each direction, so you divide by six.",
      "Why the average? Along a line, the bend of the voltage tells you how far a point is below the average of its two neighbors. In empty space the bends add up to zero. So if a point is below its neighbors along x, it has to be above its neighbors along y by the same amount.",
      "And there's only one way it can come out. Suppose two sets of cards both obeyed the rule with the same edge. Subtract one set from the other, and the edge is all zeros. Then nobody inside can have a number higher than all their neighbors. So every card is zero, and the two sets were the same.",
    ],
    see: {
      demo: { plot: "relaxing" },
      guess: "Set the rounds to 10. The point halfway between the plates should end up at 50 volts. Is it halfway there yet? And how many more rounds will it take to get within 2 volts?",
      saw: "After 10 rounds it's at 21 volts, not even halfway. After 20 it's at 39, and after 30 at 46. It takes 37 rounds to get within 2 volts of the end. The first volts come quickly and the last ones slowly. But whatever you guess at the start, it always settles on the same straight line.",
    },
    plan: [
      "Find the neighbors of the point, four on a flat grid and six in space. List them all, including the ones at 0 volts.",
      "The point is their average, so add them up and divide by how many there are.",
      "If you don't know one of the neighbors, call it by a letter and write the rule for it too. Then solve the two equations together.",
      "Look for symmetry. Points with the same surroundings have the same voltage.",
      "Check that your answer lies between the lowest and the highest voltage at the edge.",
    ],
    say: {
      ask: "How can a computer find the voltage around oddly shaped pieces of metal if it doesn't have a formula for them?",
      points: ["The voltage on the metal is known and stays fixed", "Every point in the empty space has to be the average of its neighbors", "The computer starts with any guess and replaces each value by that average", "It keeps going until nothing changes, and there's only one such answer"],
      model: "It lays a grid over the empty space and keeps the voltages on the metal fixed. For all the other points it can guess anything, like zero. Then it goes from point to point and replaces each value by the average of its neighbors, over and over, until nothing changes anymore. Now every point obeys the rule for empty space. And because only one field fits the voltages on the metal, this has to be the true one, as exactly as the grid allows.",
    },
    step: "The rule for empty space",
    before: { lesson: "fields", what: "the bend of a curve, and what it means to be warmer than your neighbors" },
    make: (r, level): Made | null => {
      const VOLTS = [0, 10, 20, 30, 40, 50, 60, 80, 100, 120];
      if (level === 1) {
        const kind = r.int(0, 2), start = r.pick(["A computer lays a flat grid over the space between some pieces of metal. One empty point", "On a flat grid of squares, one point in empty space", "You're working out a voltage map by hand on graph paper. One crossing in empty space"]);
        if (kind < 2) {
          const v = r.shuffle([r.chance(0.5) ? 0 : r.pick(VOLTS), r.pick(VOLTS), r.pick(VOLTS), r.pick(VOLTS)]), total = sum(v), mean = total / 4, full = v.filter((n) => n !== 0).length;
          if (new Set(v).size < 3 || total % 2 || mean === 0) return null;
          if (kind === 0) return {
            question: `${start} has four neighbors at ${list(v)} volts. What voltage does the averaging rule give it?`,
            right: { value: mean, why: `Add the four and divide by four: ${num(total)} / 4 = ${num(mean)} V.` },
            wrong: [
              ...(full === 3 ? [{ value: total / 3, why: "You left out the neighbor at 0 volts. Zero is a voltage like any other, and it pulls the average down.", mistake: "part-left-out", work: [`${num(total)} / 3 = ${num(total / 3)}`] }] : []),
              { value: (Math.max(...v) + Math.min(...v)) / 2, why: "That's halfway between the highest and the lowest. The other two count just as much.", mistake: "part-left-out", work: [`(${Math.max(...v)} + ${Math.min(...v)}) / 2 = ${num((Math.max(...v) + Math.min(...v)) / 2)}`] },
              { value: total, why: "That's the sum. An average can't be higher than every number that went into it, so divide by four.", mistake: "stopped-early", work: [`${v.join(" + ")} = ${total}`] },
            ],
            typed: { unit: "V", hint: "Add up all four, including any at zero, and divide by four." },
            solution: ["In empty space, every point is the average of its neighbors.", `${v.join(" + ")} = ${total}.`, `${total} / 4 = ${num(mean)} V.`],
            sense: `It has to lie between ${Math.min(...v)} and ${Math.max(...v)} V.`,
            proof: () => solve((x) => sum(v.map((n) => x - n)), -1, 200),
          };
          const [hidden, ...known] = v, rest = sum(known);
          if (hidden === 0) return null;
          return {
            question: `A voltage map has settled. One point in empty space is at ${num(mean)} volts, and three of its four neighbors are at ${list(known)} volts. What voltage is the fourth one at?`,
            right: { value: hidden, why: `All four together must be 4 × ${num(mean)} = ${num(total)}. The three we know add up to ${rest}, which leaves ${num(total)} − ${rest} = ${hidden} V.` },
            wrong: [
              { value: rest / 3, why: "That's the average of the three you know. But the point has to be the average of all four.", mistake: "upside-down", work: [`${rest} / 3 = ${num(rest / 3)}`] },
              { value: mean, why: "If the fourth one had the same voltage as the point, the other three would have to average to it as well. They don't.", mistake: "part-left-out", work: [`The same as the point: ${num(mean)}`] },
              { value: total, why: "That's all four neighbors together. Take away the three you know.", mistake: "stopped-early", work: [`4 × ${num(mean)} = ${num(total)}`] },
            ],
            typed: { unit: "V", hint: "What do the four neighbors have to add up to, so that a quarter of it is the voltage of the point?" },
            solution: [`The point is the average of its four neighbors, so they must add up to 4 × ${num(mean)} = ${num(total)}.`, `Three of them make ${known.join(" + ")} = ${rest}.`, `So the fourth is ${num(total)} − ${rest} = ${hidden} V.`],
            sense: "Put it back into the average, and you should get the voltage of the point.",
            proof: () => solve((x) => (rest + x) / 4 - mean, -500, 1000),
          };
        }
        const v = [0, 1, 2, 3, 4, 5].map(() => r.pick(VOLTS)), total = sum(v), mean = total / 6;
        if (total % 6 || new Set(v).size < 4 || Math.abs(sum(v.slice(0, 4)) / 4 - mean) < 0.08 * mean) return null;
        return {
          question: `To find the voltage inside a box, a computer uses a grid that fills the whole space. One point has neighbors at ${v[0]} and ${v[1]} volts to the left and right, ${v[2]} and ${v[3]} in front and behind, and ${v[4]} and ${v[5]} below and above. What voltage does the averaging rule give it?`,
          right: { value: mean, why: `In space a point has six neighbors: ${total} / 6 = ${num(mean)} V.` },
          wrong: [
            { value: sum(v.slice(0, 4)) / 4, why: "You only took the four in one flat layer. The ones below and above count just as much.", mistake: "part-left-out", work: [`${sum(v.slice(0, 4))} / 4 = ${num(sum(v.slice(0, 4)) / 4)}`] },
            { value: total / 4, why: "You divided by four, as on a flat grid. Here there are six neighbors.", mistake: "upside-down", work: [`${total} / 4 = ${num(total / 4)}`] },
            { value: total, why: "That's the sum. Now divide it by the number of neighbors.", mistake: "stopped-early", work: [`${v.join(" + ")} = ${total}`] },
          ],
          typed: { unit: "V", hint: "How many neighbors does a point have in space, with two along each direction?" },
          solution: ["In space there are three directions with two neighbors along each, so that makes six.", `${v.join(" + ")} = ${total}.`, `${total} / 6 = ${num(mean)} V.`],
          sense: "With six neighbors, a single high one counts for less than it would on a flat grid.",
          proof: () => solve((x) => sum(v.map((n) => x - n)), -1, 200),
        };
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const L = r.pick([60, 90, 100, 120, 150, 180, 200, 240, 300]), F = r.pick([0, 0, 0, 30, 60]), S = r.pick([0, 0, 15, 30, 60]), V = (L + F + S) / 3;
          return {
            question: `A long metal trough has its lid at ${L} volts, its floor at ${F} and both side walls at ${S}. On a coarse grid there are only two points inside, A and B, side by side. Each has four neighbors: the lid, the floor, one side wall and the other point. What voltage do A and B settle at?`,
            right: { value: V, why: `The left and right halves are alike, so A and B have the same V. Then V = (${L} + ${F} + ${S} + V) / 4, so 3 V = ${L + F + S} and V = ${num(V)}.` },
            wrong: [
              { value: (L + F + S) / 4, why: "That's A after the first round, when B is still at the guess of 0. A keeps rising, because B rises too.", mistake: "stopped-early", work: [`(${L} + ${F} + ${S} + 0) / 4 = ${num((L + F + S) / 4)}`] },
              { value: (L + F + 2 * S) / 4, why: "You counted two side walls for one point. Each point has only one wall next to it, and on its other side is the other point.", mistake: "part-left-out", work: [`(${L} + ${F} + ${S} + ${S}) / 4 = ${num((L + F + 2 * S) / 4)}`] },
              { value: (L + F) / 2, why: "Halfway between the lid and the floor would be right if the side walls were far away. Here they count too.", mistake: "part-left-out", work: [`(${L} + ${F}) / 2 = ${num((L + F) / 2)}`] },
            ],
            typed: { unit: "V", hint: "A and B have the same surroundings, so they end up at the same voltage. Call it V and write down the rule for A." },
            solution: ["If you swap left and right, nothing changes. So in the end A and B have the same voltage V.", `The rule for A: V = (${L} + ${F} + ${S} + V) / 4.`, `Multiply by four: 4 V = ${L + F + S} + V, so 3 V = ${L + F + S}.`, `V = ${num(V)} volts.`],
            sense: `Averaging round after round gets there too. A is at ${num((L + F + S) / 4)} after the first step and creeps up from there.`,
            proof: () => { let [a, b] = [0, 0]; for (let i = 0; i < 60; i++) { a = (L + F + S + b) / 4; b = (L + F + S + a) / 4; } return a; },
          };
        }
        const a = r.not(-6, 9, [0]), b = r.not(-6, 9, [0]), c = -a - b, extra = r.pick(["", " + 5 x", " + 20", " − 3 y"]);
        if (c === 0) return null;
        const t = (n: number, s: string) => `${n < 0 ? "−" : "+"} ${Math.abs(n) === 1 ? "" : `${Math.abs(n)} `}${s}`;
        return {
          question: `Somebody claims that the voltage in an empty region is V = ${a === 1 ? "" : `${a === -1 ? "−" : `${num(a)} `}`}x² ${t(b, "y²")} + c z²${extra}, in volts and meters. What does c have to be for this to work without any charge there?`,
          right: { value: c, why: `The bends have to add up to zero: 2 × ${inBrackets(a)} + 2 × ${inBrackets(b)} + 2 c = 0, so c = ${num(c)}.` },
          wrong: [
            { value: -c, why: "The size is right. But the three bends have to cancel, so the third one needs the opposite sign from the other two together.", mistake: "sign-lost", work: [`c = ${num(a)} ${plus(b)} = ${num(-c)}`] },
            { value: 2 * c, why: `The bend of c z² is 2 c, and the other two bends add up to ${num(2 * a + 2 * b)}. The 2 is in all of them, so it cancels.`, mistake: "stopped-early", work: [`c = −(${num(2 * a)} ${plus(2 * b)}) = ${num(2 * c)}`] },
            { value: b - a, why: "You took the difference of the two. The third bend has to cancel both of them together, so you need their sum.", mistake: "upside-down", work: [`c = ${num(b)} ${plus(-a)} = ${num(b - a)}`] },
          ],
          typed: { unit: "V/m²", hint: "The bend of x² is 2. In empty space the bends along x, y and z add up to zero." },
          solution: [`The bend is the slope of the slope. For ${num(a)} x² it's ${num(2 * a)}, for ${num(b)} y² it's ${num(2 * b)}, and for c z² it's 2 c.${extra ? " The last term is level or a straight ramp, so it has no bend." : ""}`, `In empty space they add up to zero: ${num(2 * a)} ${plus(2 * b)} + 2 c = 0.`, `So 2 c = ${num(2 * c)}, and c = ${num(c)}.`],
          sense: "The three can't all have the same sign. Without charge, there's no such thing as a dip in every direction.",
          proof: () => solve((q) => { const V = (x: number, y: number, z: number) => a * x * x + b * y * y + q * z * z, s = 0.1; return V(s, 0, 0) + V(-s, 0, 0) + V(0, s, 0) + V(0, -s, 0) + V(0, 0, s) + V(0, 0, -s); }, -100, 100),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const L = r.pick([60, 100, 120, 150, 200, 240, 300]), W1 = r.pick([0, 30, 60, 90, 120, 150]), W2 = r.pick([0, 30, 60, 90, 120, 150]), Sa = L + W1, Sb = L + W2, A = (4 * Sa + Sb) / 15;
        if (W1 === W2 || (4 * Sa + Sb) % 3) return null;
        return {
          question: `A trough has its lid at ${L} volts and its floor at 0. The left wall is at ${W1} volts and the right wall at ${W2}. A coarse grid has two points inside, A on the left and B on the right. The neighbors of each are the lid, the floor, its own side wall and the other point. What voltage does A settle at?`,
          right: { value: A, why: `4 A = ${Sa} + B and 4 B = ${Sb} + A. Put the second into the first and you get 15 A = 4 × ${Sa} + ${Sb} = ${4 * Sa + Sb}, so A = ${num(A)} V.` },
          wrong: [
            { value: Sa / 4, why: "That's A after the first round, when B was still at the guess of 0. It hasn't settled yet.", mistake: "stopped-early", work: [`(${L} + 0 + ${W1} + 0) / 4 = ${num(Sa / 4)}`] },
            { value: Sa / 3, why: "You gave B the same voltage as A. That only works when both sides are alike, and here the two walls are different.", mistake: "part-left-out", work: [`4 A = ${Sa} + A`, `A = ${Sa} / 3 = ${num(Sa / 3)}`] },
            { value: (4 * Sb + Sa) / 15, why: "That's B. The question asks for A, the point next to the left wall.", mistake: "upside-down", work: [`15 B = 4 × ${Sb} + ${Sa}`, `B = ${num((4 * Sb + Sa) / 15)}`] },
          ],
          typed: { unit: "V", hint: "Write the rule once for A and once for B. That gives you two equations for two unknowns." },
          solution: [`The rule for A: 4 A = ${L} + 0 + ${W1} + B = ${Sa} + B.`, `The rule for B: 4 B = ${L} + 0 + ${W2} + A = ${Sb} + A.`, `Multiply the first by four: 16 A = ${4 * Sa} + 4 B. Now put in ${Sb} + A for 4 B: 16 A = ${4 * Sa + Sb} + A.`, `So 15 A = ${4 * Sa + Sb}, and A = ${num(A)} volts.`],
          sense: `B comes out at ${num((4 * Sb + Sa) / 15)} V. The point next to the higher wall should have the higher voltage, and it does.`,
          proof: () => { let [p, q] = [0, 0]; for (let i = 0; i < 80; i++) { p = (Sa + q) / 4; q = (Sb + p) / 4; } return p; },
        };
      }
      if (kind === 1) {
        const cube = r.chance(0.4), sides = cube ? 6 : 4, names = cube ? ["the top", "the bottom", "the left side", "the right side", "the front", "the back"] : ["the lid", "the floor", "the left wall", "the right wall"], hot = r.int(1, cube ? 3 : 2), V = r.pick([60, 90, 100, 120, 150, 180, 200, 240, 300, 400, 500]), second = hot > 1 ? r.pick([V, V / 2, 2 * V]) : 0, chosen = r.some(names, hot), volts = [V, second, second].slice(0, hot), mean = sum(volts) / sides;
        const told = chosen.map((n, i) => `${n} at ${num(volts[i])}`).join(hot === 3 ? ", " : " and ");
        return {
          question: `${cube ? "A metal box has the shape of a cube. Its six faces don't quite touch" : "A long metal trough with a lid is square when you look at it from the end. Its four sides don't quite touch"}. You put ${told} volts, and everything else at 0. What's the voltage exactly in the middle? You don't need a grid. Imagine turning the ${cube ? "box" : "trough"} and adding up the fields.`,
          right: { value: mean, why: `If all ${sides} sides were at the same voltage, the middle would be too. All the sides are alike, so each one contributes 1/${sides} of its voltage: ${num(sum(volts))} / ${sides} = ${num(mean)} V.` },
          wrong: [
            { value: V / 2, why: "That's half the voltage of one side, as if there were only two wide plates. Here the other sides are just as close to the middle.", mistake: "part-left-out", work: [`${num(V)} / 2 = ${num(V / 2)}`] },
            ...(cube ? [{ value: sum(volts) / 4, why: "You divided by four, as for a long trough. A cube has six faces, and they're all equally far from the middle.", mistake: "part-left-out", work: [`${num(sum(volts))} / 4 = ${num(sum(volts) / 4)}`] }] : [{ value: sum(volts) / 3, why: "You divided by three. All four sides are equally far from the middle, so the ones at zero count too.", mistake: "part-left-out", work: [`${num(sum(volts))} / 3 = ${num(sum(volts) / 3)}`] }]),
            { value: sum(volts), why: `That would be the voltage in the middle if every one of the ${sides} sides had it.`, mistake: "stopped-early", work: [hot > 1 ? `${volts.map((n) => num(n)).join(" + ")} = ${num(sum(volts))}` : `All of the ${num(V)} V`] },
          ],
          typed: { unit: "V", hint: `Suppose all ${sides} sides are at 100 V. What's the voltage in the middle then, and how much of it comes from each side?` },
          solution: [`If you put all ${sides} sides at one voltage, everything inside has that voltage, including the middle.`, `That field is the sum of ${sides} fields, each with one side at the voltage and the rest at 0. Seen from the middle they're all the same, just turned.`, `So each side contributes 1/${sides} of its own voltage to the middle.`, `${num(sum(volts))} / ${sides} = ${num(mean)} V.`],
          sense: "It's only this easy in the middle. If you move closer to one side, that side counts for more.",
          proof: () => { const all = names.map((n) => { const i = chosen.indexOf(n); return i < 0 ? 0 : volts[i]; }); return cube ? settledCube([all[2], all[3], all[4], all[5], all[1], all[0]]) : settled(5, [all[2], all[3], all[0], all[1]]); },
        };
      }
      const n = 5, col = r.int(1, 5), row = r.int(1, 5), lid = Number(settled(n, [0, 0, 100, 0], col, row).toFixed(1)), side = Number(settled(n, [100, 0, 0, 0], col, row).toFixed(1)), P = r.pick([20, 40, 50, 60, 150, 200, 250, 300]), Q = r.pick([20, 50, 60, 80, 150, 200, 300]), V = (P * lid + Q * side) / 100;
      if (Math.abs(lid - side) < 2 || P === Q) return null;
      return {
        question: `A computer has solved two cases for the same long trough. With the lid at 100 volts and everything else at 0, a certain spot is at ${num(lid)} V. With the left wall at 100 volts and everything else at 0, the same spot is at ${num(side)} V. Now you put the lid at ${P} volts and the left wall at ${Q}, both at once. What's the voltage at that spot?`,
        right: { value: V, why: `Take ${num(P / 100)} times the first field and ${num(Q / 100)} times the second. Their sum fits all the walls: ${num((P / 100) * lid)} + ${num((Q / 100) * side)} = ${num(V)} V.` },
        wrong: [
          { value: lid + side, why: "You added the two cases as they are. But the lid and the wall aren't at 100 volts anymore, so you have to scale each case first.", mistake: "stopped-early", work: [`${num(lid)} + ${num(side)} = ${num(lid + side)}`] },
          { value: V / 2, why: "You took the average of the two. But both act at once, so their contributions add.", mistake: "upside-down", work: [`${num(V)} / 2 = ${num(V / 2)}`] },
          { value: (P * lid) / 100, why: "That's only what the lid contributes. The wall adds its part too.", mistake: "part-left-out", work: [`${num(P / 100)} × ${num(lid)} = ${num((P * lid) / 100)}`] },
        ],
        typed: { unit: "V", hint: "If you multiply a field by a number, the voltages on its walls get multiplied too. And if you add two fields, their walls add." },
        solution: [`Multiply the first case by ${num(P / 100)}. That puts the lid at ${P} V and the spot at ${num(P / 100)} × ${num(lid)} = ${num((P / 100) * lid)} V.`, `Multiply the second by ${num(Q / 100)}. That puts the left wall at ${Q} V and the spot at ${num(Q / 100)} × ${num(side)} = ${num((Q / 100) * side)} V.`, "Now add the two fields. All the walls are right, and the averaging rule still holds. Only one field fits, so this is it.", `${num((P / 100) * lid)} + ${num((Q / 100) * side)} = ${num(V)} V.`],
        sense: "So the computer only has to solve each wall once. Every other case is a sum of those.",
        proof: () => settled(n, [Q, 0, P, 0], col, row),
      };
    },
  },
  {
    id: "formula-fields", name: "Fields from formulas in z",
    spot: "You're given a voltage such as x² − y² or 2 x y, or a formula in z = x + i y, and you want a voltage, a field line or the strength of the field.",
    teach: [
      "Think of a machine that prints hiking maps. You type in a formula in z, and out come two maps of the same land. One shows the level curves, where U stays the same. The other shows the paths straight downhill, where W stays the same. Every map it prints is a real field of some arrangement of metal. All that's left for you is to find out which metal fits.",
      "How do you get the two maps? Write z = x + i y and multiply it out. For z² that gives x × x + 2 × x × i y + i y × i y. The last piece has i × i = −1 in it, so it's −y². Now sort them: x² − y² has no i, and 2 x y goes with the i. At x = 3, y = 2 that makes U = 5 and W = 12.",
      "The field is how steep U is. Along x, the slope of x² is 2 x. Along y, the slope of −y² is −2 y. The two are at right angles, so the strength is the square root of (2 x)² + (2 y)², which is twice the distance from the center.",
      "If you want to follow a field line, keep W the same. If you want to stay at one voltage, keep U the same. Wherever the two kinds of curves cross, they cross at a right angle.",
    ],
    see: {
      demo: { plot: "saddlefield" },
      guess: "Set c to 5 and k to 12, so x² − y² = 5 and 2 x y = 12. Where should the two curves cross? Try some small whole numbers in your head first.",
      saw: "They cross at x = 3, y = 2. One slope there is 1.5 and the other is −0.67, and multiplied they give −1, which is how you recognize a right angle. Change c and k as much as you like, and it stays −1.",
    },
    plan: [
      "See what you're asked for: a voltage, a line, or the strength of the field.",
      "For a voltage, put the point into U. For a field line, use that W is the same all along it.",
      "For the strength, find the slopes of U along x and along y, put in the point, and then use Pythagoras.",
      "Check your signs at an easy point, such as x = 0.",
    ],
    say: {
      ask: "What do the two parts of f(z) have to do with electricity?",
      points: ["Each part obeys the rule for empty space, so each one can be a voltage", "Lines where one part stays the same are lines of equal voltage", "Lines where the other part stays the same cross them at right angles, so they're field lines", "Then you look for metal that fits along a line of equal voltage"],
      model: "If I take a smooth formula in x + i y and sort it, I get an ordinary part and a part with i. In each of them the bends add up to zero, so each one is a possible voltage in empty space. Say I use the ordinary part as the voltage. Then the curves where it stays the same show me where I could put metal. The curves where the other part stays the same cross them at right angles everywhere, and that's exactly what field lines do.",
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
            right: { value: 2 * len, why: `The slopes are 2 x = ${num(2 * x)} and −2 y = ${num(-2 * y)}, at right angles: √(${num(2 * a)}² + ${num(2 * b)}²) = ${num(2 * len)} V/m.` },
            wrong: [
              { value: Math.abs(U), why: "That's the size of the voltage there. The field is its slope, so find the slopes first.", mistake: "value-for-slope", work: [`${X}² − ${Y}² = ${num(U)}`] },
              { value: 2 * a + 2 * b, why: "You added the two slopes like plain numbers, but they're at right angles.", mistake: "arrows-as-numbers", work: [`${num(2 * a)} + ${num(2 * b)} = ${num(2 * a + 2 * b)}`] },
              { value: len, why: "That's the distance from the center. The slope of x² is 2 x and not x, so the field is twice as much.", mistake: "stopped-early", work: [`√(${num(a)}² + ${num(b)}²) = ${num(len)}`] },
              { value: 4 * len * len, why: "That's the square of the field. You still have to take the square root.", mistake: "stopped-early", work: [`${num(2 * a)}² + ${num(2 * b)}² = ${num(4 * len * len)}`] },
            ],
            typed: { unit: "V/m", hint: "How steep is x² along x, and −y² along y? Then combine the two like the sides of a right triangle." },
            solution: [`Along x, the slope of x² is 2 x = ${num(2 * x)}. Along y, the slope of −y² is −2 y = ${num(-2 * y)}.`, `These are the two parts of the field, except that the field points downhill. For its strength, the signs don't matter.`, `√(${num(2 * a)}² + ${num(2 * b)}²) = √${num(4 * len * len, 4)} = ${num(2 * len)} V/m.`],
            sense: `The point is ${num(len)} m from the center, and the field is twice that number. That's true everywhere in this field.`,
            proof: () => steepness((p, q) => p * p - q * q, x, y),
          };
        }
        const real = kind === 0, v = real ? U : W;
        return {
          question: `Take f = z² with z = x + i y. What is ${real ? "U, its ordinary part," : "W, its part with i,"} at x = ${num(x)}, y = ${num(y)}?`,
          right: { value: v, why: real ? `U = x² − y² = ${num(x * x)} − ${num(y * y)} = ${num(U)}.` : `W = 2 x y = 2 × ${X} × ${Y} = ${num(W)}.` },
          wrong: [
            real ? { value: x * x + y * y, why: "You lost the minus sign that comes from i × i = −1.", mistake: "sign-lost", work: [`${num(x * x)} + ${num(y * y)} = ${num(x * x + y * y)}`] } : { value: x * y, why: "When you multiply it out, x times i y shows up twice, so there's a 2 in front.", mistake: "part-left-out", work: [`${X} × ${Y} = ${num(x * y)}`] },
            { value: real ? W : U, why: `That's the ${real ? "part with i" : "ordinary part"}, and the question asks for the other one.`, mistake: "upside-down", work: [real ? `2 × ${X} × ${Y} = ${num(W)}` : `${num(x * x)} − ${num(y * y)} = ${num(U)}`] },
            real ? { value: (x - y) ** 2, why: "You subtracted first and then squared. That's not the same as subtracting the squares.", mistake: "upside-down", work: [`(${num(x)} − ${Y})² = ${num((x - y) ** 2)}`] } : { value: -W, why: "There's one minus sign too many or too few. Count them: plus times minus is minus, and minus times minus is plus.", mistake: "sign-lost", work: [`${num(-W)}`] },
          ],
          typed: { unit: "", hint: "Multiply out (x + i y)(x + i y), and use i × i = −1." },
          solution: [`(x + i y)² = x² + 2 i x y + i² y², and i² = −1.`, `Now sort it: x² − y² has no i, and 2 x y goes with the i.`, real ? `U = ${num(x * x)} − ${num(y * y)} = ${num(U)}.` : `W = 2 × ${X} × ${Y} = ${num(W)}.`],
          sense: "Squaring z doubles its angle and squares its length, so you can check it that way too.",
          proof: () => len * len * (real ? Math.cos(2 * turn) : Math.sin(2 * turn)),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const R = r.pick([5, 10, 15, 20, 25, 30, 40, 50]), V0 = r.pick([200, 400, 500, 1000, 2000, 3000, 5000, 8000]), part = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), d = R * part, E = (2 * V0 * d * 1e-3) / (R * 1e-3) ** 2;
          return {
            question: `Four long metal rods stand around a beam of particles. Two opposite rods are at +${num(V0)} volts and the other two at −${num(V0)}. Between them the voltage is C (x² − y²). The nearest points of the rods are ${R} mm from the center line, so C is ${num(V0)} divided by the square of that distance. How strong is the field ${num(d)} mm from the center line, in thousands of volts per meter?`,
            right: { value: E / 1000, why: `C = ${num(V0)} / ${num(R / 1000)}² = ${num(V0 / (R / 1000) ** 2, 4)} V/m². The field is 2 C r = 2 × ${num(V0 / (R / 1000) ** 2, 4)} × ${num(d / 1000)} = ${num(E)} V/m.` },
            wrong: [
              { value: E / 2000, why: "The 2 is missing, because the slope of x² is 2 x.", mistake: "stopped-early", work: [`C r = ${num(E / 2)}`] },
              { value: V0 / R, why: "You divided the voltage by the distance, as you would between two flat plates. But this field isn't even. It's zero in the middle and grows as you go out.", mistake: "grows-evenly", work: [`${num(V0)} / ${num(R / 1000)} = ${num((V0 / R) * 1000)}`] },
              { value: (V0 * part * part) / 1000, why: "That's a voltage, C r², in thousands of volts. The field is its slope.", mistake: "value-for-slope", work: [`C r² = ${num(V0 * part * part)} V`] },
            ],
            typed: { unit: "thousand V/m", hint: "First find C, in volts per square meter. Then use the slopes: the field of C (x² − y²) is 2 C times the distance from the center line." },
            solution: [`At the nearest point of a plus rod, y is 0 and x is ${R} mm. C x² has to be ${num(V0)} V there, so C = ${num(V0)} / ${num(R / 1000)}² = ${num(V0 / (R / 1000) ** 2, 4)} V/m².`, "The slopes of C (x² − y²) are 2 C x and −2 C y. Together they make 2 C times the distance from the center line.", `E = 2 × ${num(V0 / (R / 1000) ** 2, 4)} × ${num(d / 1000)} = ${num(E)} V/m, or ${num(E / 1000)} thousand.`],
            sense: "Twice as far from the center line, the push is twice as strong. That's what makes four rods work as a lens for particles.",
            proof: () => { const C = V0 / (R * 1e-3) ** 2, t = 0.7; return steepness((p, q) => C * (p * p - q * q), d * 1e-3 * Math.cos(t), d * 1e-3 * Math.sin(t)) / 1000; },
          };
        }
        const x1 = r.int(1, 9), y1 = r.int(1, 9), line = kind === 1;
        if (line) {
          const x2 = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 0.5]), y2 = (x1 * y1) / x2;
          if (x2 === x1 || y2 > 40 || y1 === y2) return null;
          return {
            question: `The voltage is U = x² − y², and one of its field lines goes through the point x = ${x1}, y = ${y1}. What is y on the same line when x = ${num(x2)}?`,
            right: { value: y2, why: `Along a field line 2 x y stays the same, here ${2 * x1 * y1}. So y = ${x1 * y1} / ${num(x2)} = ${num(y2)}.` },
            wrong: [
              ...(x2 * x2 - x1 * x1 + y1 * y1 > 0 ? [{ value: Math.sqrt(x2 * x2 - x1 * x1 + y1 * y1), why: "You kept x² − y² the same. That's a line of equal voltage, and a field line cuts across those.", mistake: "value-for-slope", work: [`x² − y² = ${num(x1 * x1 - y1 * y1)}`, `y = ${num(Math.sqrt(x2 * x2 - x1 * x1 + y1 * y1))}`] }] : []),
              { value: (y1 * x2) / x1, why: "You let y grow in proportion to x, which gives a straight line through the center. On a field line it's the product that stays the same, so y shrinks when x grows.", mistake: "grows-evenly", work: [`${y1} × ${num(x2)} / ${x1} = ${num((y1 * x2) / x1)}`] },
              { value: (2 * x1 * y1) / x2, why: "There's a 2 on both sides, because 2 x y is the same at both points. So it cancels.", mistake: "part-left-out", work: [`${2 * x1 * y1} / ${num(x2)} = ${num((2 * x1 * y1) / x2)}`] },
            ],
            typed: { unit: "", hint: "If one part of z² is the voltage, which part stays the same along a field line?" },
            solution: ["The voltage is the ordinary part of z². So the field lines are the curves where the part with i, 2 x y, stays the same.", `Here it's 2 × ${x1} × ${y1} = ${2 * x1 * y1}.`, `At x = ${num(x2)} we need 2 × ${num(x2)} × y = ${2 * x1 * y1}, so y = ${num(y2)}.`],
            sense: `${y2 < y1 ? "Farther to the right the line is lower" : "Closer to the middle the line is higher"}, just as in the graph in the lesson.`,
            // Another way: walk along the field in small steps. dy/dx is the slope along y over the slope along x.
            proof: () => { const n = 20000, h = (x2 - x1) / n; let y = y1, x = x1; for (let i = 0; i < n; i++) { const mid = y + (-y / x) * (h / 2); y += (-mid / (x + h / 2)) * h; x += h; } return y; },
          };
        }
        const y2 = r.pick([0, 1, 2, 3, 4, 5, 6, 8, 10]), C = x1 * x1 - y1 * y1, x2 = Math.sqrt(C + y2 * y2);
        if (C <= 0 || y1 === y2) return null;
        return {
          question: `You want to bend a sheet of metal so that it follows a line of equal voltage of U = x² − y². It has to go through the point x = ${x1}, y = ${y1}. To the right of the center, what is x on the sheet when y = ${y2}?`,
          right: { value: x2, why: `All along the sheet x² − y² is ${x1 * x1} − ${y1 * y1} = ${C}. So x² = ${C} + ${y2 * y2} = ${C + y2 * y2}, and x = ${num(x2)}.` },
          wrong: [
            ...(y2 ? [{ value: (x1 * y1) / y2, why: "You kept the product 2 x y the same. That gives a field line, and field lines meet the metal at a right angle.", mistake: "value-for-slope", work: [`${x1} × ${y1} / ${y2} = ${num((x1 * y1) / y2)}`] }] : []),
            { value: C + y2 * y2, why: "That's x². You still have to take the square root.", mistake: "stopped-early", work: [`x² = ${C + y2 * y2}`] },
            ...(C - y2 * y2 > 0 && y2 ? [{ value: Math.sqrt(C - y2 * y2), why: "The sign got flipped. If x² − y² = C, then x² = C + y².", mistake: "sign-lost", work: [`x² = ${C} − ${y2 * y2} = ${C - y2 * y2}`] }] : []),
            { value: Math.abs(x1 + y2 - y1), why: "You changed x and y by the same amount. But it's the difference of the squares that stays the same, not the difference of x and y.", mistake: "grows-evenly", work: [`${x1} ${y2 < y1 ? "−" : "+"} ${Math.abs(y2 - y1)} = ${x1 + y2 - y1}`] },
            { value: x1, why: "That would only work if y hadn't changed. When y changes, x has to change too, to keep x² − y² the same.", mistake: "part-left-out", work: [`Straight up from the point: x = ${x1}`] },
          ],
          typed: { unit: "", hint: "What is x² − y² at the given point? It has to have that value all along the metal." },
          solution: ["A piece of metal has one voltage, so it has to follow a curve where x² − y² stays the same.", `At the given point that's ${x1}² − ${y1}² = ${C}.`, `At y = ${y2} we get x² = ${C} + ${y2}² = ${C + y2 * y2}, so x = ${num(x2)}.`],
          sense: `${y2 > y1 ? "Higher up, the sheet bends away from the middle" : "Lower down, the sheet comes closer to the middle"}, and it's closest at y = 0.`,
          proof: () => { const n = 20000, h = (y2 - y1) / n; let x = x1, y = y1; for (let i = 0; i < n; i++) { const mid = x + (y / x) * (h / 2); x += ((y + h / 2) / mid) * h; y += h; } return x; },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const E = 3 * len * len, U = x ** 3 - 3 * x * y * y;
        return {
          question: `The formula z³ gives the voltage U = x³ − 3 x y², with x and y in centimeters and U in volts. You can make this field with six long rods around a center line. How strong is it at x = ${num(x)}, y = ${num(y)}?`,
          right: { value: E, why: `The slope of z³ is 3 z², and the length of that is 3 times the square of the distance: 3 × ${num(len)}² = ${num(E)} V/cm.` },
          wrong: [
            { value: 2 * len, why: "That's the rule for z². For z³ the slope is 3 z², so the field grows as the square of the distance.", mistake: "grows-evenly", work: [`2 × ${num(len)} = ${num(2 * len)}`] },
            { value: Math.abs(U), why: "That's the size of the voltage. The field is its slope.", mistake: "value-for-slope", work: [`${inBrackets(x)}³ − 3 × ${inBrackets(x)} × ${inBrackets(y)}² = ${num(U)}`] },
            { value: 3 * Math.abs(x * x - y * y), why: "That's only the slope along x. There's one along y too, of size 6 x y.", mistake: "part-left-out", work: [`3 x² − 3 y² = ${num(3 * (x * x - y * y))}`] },
            { value: 3 * Math.abs(x * x - y * y) + 6 * Math.abs(x * y), why: "You added the two slopes like plain numbers, but they're at right angles.", mistake: "arrows-as-numbers", work: [`${num(3 * Math.abs(x * x - y * y))} + ${num(6 * Math.abs(x * y))} = ${num(3 * Math.abs(x * x - y * y) + 6 * Math.abs(x * y))}`] },
          ],
          typed: { unit: "V/cm", hint: "You can find the slopes along x and y and use Pythagoras. Or you can use that the slope of z³ is 3 z², and ask how long that is." },
          solution: [`Along x the slope is 3 x² − 3 y² = ${num(3 * (x * x - y * y))}. Along y it's −6 x y = ${num(-6 * x * y)}.`, `They're at right angles, so √(${num(3 * Math.abs(x * x - y * y))}² + ${num(6 * Math.abs(x * y))}²) = ${num(E)} V/cm.`, `There's a shortcut too: the slope of z³ is 3 z². The length of z is √(${num(a)}² + ${num(b)}²) = ${num(len)}, so the field is 3 × ${num(len)}² = ${num(E)}.`],
          sense: "Near the center line this field is weaker than the one from four rods, but it grows faster as you go out.",
          proof: () => steepness((p, q) => p ** 3 - 3 * p * q * q, x, y),
        };
      }
      const s = r.not(-6, 6, [-1, 0, 1]), px = (a - s) / 2, py = b / 2;
      if (kind === 1) {
        if (Math.abs(px * px - py * py + s * px) < 0.5) return null;
        return {
          question: `You add an even field to the field of z², so the voltage is U = x² − y² ${plus(s)} x, in volts and meters. How strong is the field at x = ${num(px)}, y = ${num(py)}?`,
          right: { value: c, why: `Along x the slope is 2 x ${plus(s)} = ${num(a)}, and along y it's −2 y = ${num(-b)}. They're at right angles, so together they make ${num(c)} V/m.` },
          wrong: [
            { value: 2 * Math.hypot(px, py), why: "You used twice the distance from the center. That only works for z² on its own. The even field changes the slope along x.", mistake: "part-left-out", work: [`2 × √(${inBrackets(px)}² + ${num(py)}²) = ${num(2 * Math.hypot(px, py))}`] },
            { value: a + b, why: "You added the two slopes like plain numbers, but they're at right angles.", mistake: "arrows-as-numbers", work: [`${num(a)} + ${num(b)} = ${num(a + b)}`] },
            { value: 2 * Math.hypot(px, py) + Math.abs(s), why: "You added the strengths of the two fields. But they point in different directions, so you have to add their parts first.", mistake: "arrows-as-numbers", work: [`${num(2 * Math.hypot(px, py))} + ${Math.abs(s)} = ${num(2 * Math.hypot(px, py) + Math.abs(s))}`] },
            { value: Math.abs(px * px - py * py + s * px), why: "That's the size of the voltage at the point. The field is its slope.", mistake: "value-for-slope", work: [`U = ${num(px * px - py * py + s * px)} V`] },
          ],
          typed: { unit: "V/m", hint: "Find the slope of the whole voltage along x and along y. What does the last term add to it?" },
          solution: [`Along x, the slope of x² is 2 x, and the last term adds ${num(s)}. Together that's 2 × ${inBrackets(px)} ${plus(s)} = ${num(a)}.`, `Along y, the slope of −y² is −2 y = ${num(-b)}.`, `√(${num(a)}² + ${num(b)}²) = ${num(c)} V/m.`],
          sense: `This is just the field of z² with its center moved to x = ${num(-s / 2)}. The point is ${num(c / 2)} m from there, and twice that is ${num(c)}.`,
          proof: () => steepness((p, q) => p * p - q * q + s * p, px, py),
        };
      }
      const [qx, qy] = [r.int(1, 6), r.int(1, 6)], W = 2 * qx * qy + s * qy;
      if (W === 0) return null;
      return {
        question: `The voltage is U = x² − y² ${plus(s)} x. It's the ordinary part of a formula U + i W in z, and W stays the same along each field line. What is W at x = ${qx}, y = ${qy}, if W = 0 at the center?`,
        right: { value: W, why: `The formula is z² ${plus(s)} z, and its part with i is 2 x y ${plus(s)} y = ${2 * qx * qy} ${plus(s * qy)} = ${num(W)}.` },
        wrong: [
          { value: 2 * qx * qy, why: `That's only the part from z². The term ${num(s)} x comes from ${num(s)} z, and that has a part with i too.`, mistake: "part-left-out", work: [`2 × ${qx} × ${qy} = ${2 * qx * qy}`] },
          { value: 2 * qx * qy - s * qy, why: `The sign got flipped. ${num(s)} z = ${num(s)} x ${plus(s)} i y, with the same sign in both parts.`, mistake: "sign-lost", work: [`${2 * qx * qy} ${plus(-s * qy)} = ${num(2 * qx * qy - s * qy)}`] },
          { value: qx * qx - qy * qy + s * qx, why: "That's U, the voltage. W is the other part.", mistake: "value-for-slope", work: [`${qx * qx} − ${qy * qy} ${plus(s * qx)} = ${num(qx * qx - qy * qy + s * qx)}`] },
          { value: 2 * qx * qy + s * qx, why: "The last term of W goes with y and not with x, because in z = x + i y it's the y that has the i.", mistake: "upside-down", work: [`${2 * qx * qy} ${plus(s * qx)} = ${num(2 * qx * qy + s * qx)}`] },
        ],
        typed: { unit: "", hint: `Which formula in z has the ordinary part x² − y² ${plus(s)} x? Once you have it, read off its part with i.` },
        solution: [`x² − y² is the ordinary part of z², and ${num(s)} x is the ordinary part of ${num(s)} z. So the formula is z² ${plus(s)} z.`, `The part with i is 2 x y for z² and ${num(s)} y for ${num(s)} z.`, `W = 2 × ${qx} × ${qy} ${plus(s)} × ${qy} = ${num(W)}.`],
        sense: "Check it with a rule from the lesson: the slope of U along x has to match the slope of W along y. Both are 2 x plus the same fixed number.",
        // Another way: start at the center, where W is 0, and add up its slopes, which the slopes of U give.
        proof: () => { const U = (p: number, q: number) => p * p - q * q + s * p, n = 2000; let w = 0; for (let i = 0; i < n; i++) w += -slope((q) => U(((i + 0.5) / n) * qx, q), 0) * (qx / n); for (let i = 0; i < n; i++) w += slope((p) => U(p, ((i + 0.5) / n) * qy), qx) * (qy / n); return w; },
      };
    },
  },
  {
    id: "rods-and-wires", name: "Long wires and rods",
    spot: "Something long and round, like a charged wire, a pair of them, or a metal rod lying across an even field.",
    teach: [
      "A ball sends its field out in all directions, so it spreads over a sphere whose area grows as r². A wire only sends its field out sideways, through something like the side of a can, and that area grows as r. So the field of a wire goes as 1/r. Twice as far away it's half as strong, not a quarter.",
      "Now lay a neutral metal rod across an even field. Its free charges shift, plus to one side and minus to the other, until the whole rod is at one voltage. From outside, that looks like two long wires with opposite charge, very close together, which is a flat dipole. The field of one wire goes as 1/r, so the field of the pair goes as 1/r².",
      "How strong is it? Just strong enough to keep the surface at one voltage. In front of the rod it adds E₀ a²/x², and beside the rod it takes that much away. At the surface a²/x² is 1, so you get 2 E₀ in front and nothing at the side. For a ball it was 3 E₀ in front.",
      "The field lines tell the same story. The rod catches every line from a strip twice as wide as itself. That puts twice as many lines on it as would have crossed that width without it, so right at the front the field is doubled.",
    ],
    see: {
      demo: { plot: "rodlines" },
      guess: "Set the height of the line to 1, the same as the radius of the rod. Will it just touch the top of the rod, or will it end somewhere on its face? And which line just touches the top?",
      saw: "The line that starts at height 1 ends on the face, at height 0.5. Only the one that starts at 2 just reaches the top. A line that starts at 2.5 passes over the top at height 2, because the rod pulls it down a little.",
    },
    plan: [
      "Ask whether it's long like a wire or round like a ball. If it's long, use the rules below.",
      "For one charged wire, the field goes as 1/r.",
      "For a rod across an even field, use E₀ (1 + a²/x²) in front and E₀ (1 − a²/x²) at the side, measured from the middle of the rod.",
      "For two thick rods, replace each one by a thin wire a little closer to the other rod. Measure from the plane halfway between them. If the middle of a rod is x₀ away, its wire is b away, with b² = x₀² − (radius)².",
      "Check your answer in two places. Far away the rod shouldn't matter anymore, and right at its front the field should be 2 E₀.",
    ],
    say: {
      ask: "A thin metal hair and a thick metal pipe lie across the same even field. Which one has the stronger field at its front?",
      points: ["Both double the field at their front", "The radius drops out, because at the surface a²/x² is always 1", "The thick one changes the field farther out", "The hair only changes it close by"],
      model: "It's the same at the front of both, twice the original field. The rod adds a part that goes as a² over x². Right at the surface, the distance from the middle is just the radius, so that part is 1 for any rod. The size only decides how far out you notice it. A millimeter from the hair you'd hardly know it was there, but around the pipe the field is changed many centimeters out.",
    },
    step: "Going deeper: three of them worked out",
    before: { lesson: "gauss-law", what: "why the field of a long wire goes as 1/r" },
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
            question: `${num(d1)} ${u} from ${what} the field is ${num(E)} V/m. How strong is it ${num(d2)} ${u} away?${u === "m" ? " Ignore the ground and the other wires." : ""}`,
            right: { value: E2, why: `The field of a long wire goes as 1/r. The distance gets ${num(n)} times ${closer ? "smaller, so the field gets that much stronger" : "larger, so the field gets that much weaker"}: ${num(E2)} V/m.` },
            wrong: [
              { value: closer ? E * n * n : E / (n * n), why: "That's the inverse square rule for a single small charge. A long wire goes as 1/r.", mistake: "ball-rule-for-rod", work: [`${num(E)} ${closer ? "×" : "/"} ${num(n)}² = ${num(closer ? E * n * n : E / (n * n))}`] },
              { value: closer ? E / n : E * n, why: closer ? "You're closer to the wire, so the field has to be stronger." : "You're farther from the wire, so the field has to be weaker.", mistake: "upside-down", work: [`${num(E)} ${closer ? "/" : "×"} ${num(n)} = ${num(closer ? E / n : E * n)}`] },
            ],
            typed: { unit: "V/m", hint: "The field lines of a wire only spread sideways. How does the circle around the wire grow as you go out?" },
            solution: ["The field lines of a long wire run straight out to the sides. At a distance r they pass through the side of a can that is 2 π r around.", `So the field goes as 1/r. The distance changes from ${num(d1)} to ${num(d2)} ${u}, a factor of ${num(n)}.`, `${num(E)} ${closer ? "×" : "/"} ${num(n)} = ${num(E2)} V/m.`],
            sense: "The formula ln z gives the same thing. The voltage goes as ln r, and the slope of ln r is 1/r.",
            proof: () => { const V = (d: number) => Math.log(d); return (E * slope(V, d2, 1e-6 * d2)) / slope(V, d1, 1e-6 * d1); },
          };
        }
        const [thing, radii] = r.pick([["A bare copper wire", [0.5, 1, 1.5, 2]], ["A steel knitting needle", [1, 1.5, 2, 3]], ["A metal curtain rod", [6, 8, 10, 12]], ["A long metal pipe", [10, 15, 20, 25]], ["A steel flagpole", [20, 25, 30, 40]]] as const), a = r.pick(radii), E0 = r.pick([100, 150, 200, 300, 400, 500, 600, 800, 1000, 1200, 2000, 5000]);
        if (kind === 1) return {
          question: `${thing} with a radius of ${num(a)} mm lies across an even field of ${num(E0)} V/m. How strong is the field right at its front, where the field hits it head-on?`,
          right: { value: 2 * E0, why: `The rod adds E₀ a²/x², and at the surface x = a. So the field there is E₀ + E₀ = ${num(2 * E0)} V/m.` },
          wrong: [
            { value: 3 * E0, why: "Three times is the rule for a metal ball. A long rod only makes it twice as strong.", mistake: "ball-rule-for-rod", work: [`3 × ${num(E0)} = ${num(3 * E0)}`] },
            { value: E0, why: "That's just the original field. The charge that has shifted to the front adds the same amount again.", mistake: "part-left-out", work: [`Still ${num(E0)} V/m`] },
            { value: 4 * E0, why: "You doubled twice. The original field gives one E₀ and the rod gives another, and that's all.", mistake: "upside-down", work: [`2 × 2 × ${num(E0)} = ${num(4 * E0)}`] },
          ],
          typed: { unit: "V/m", hint: "Use E₀ (1 + a²/x²). Right at the surface, x is a." },
          solution: ["In front of a rod the field is E₀ (1 + a²/x²), with x measured from the middle of the rod.", `At the surface x = a = ${num(a)} mm, so a²/x² = 1.`, `E = 2 × ${num(E0)} = ${num(2 * E0)} V/m, and the radius drops out.`],
          sense: "A thin metal hair and a thick pipe both double the field at their front. They only differ in how far out you notice them.",
          proof: () => E0 * rod(1.00001, 0),
        };
        const wide = a, y = r.int(1, Math.floor(a) - 1), back = r.chance(0.5);
        if (a < 6) return null;
        return {
          question: `${thing} with a radius of ${wide} mm lies across an even field. ${back ? `One field line ends on the metal, ${y} mm above its center line. How high above the center line was it when it was still far away, in millimeters?` : `A field line comes in ${2 * y} mm above its center line and ends on the metal. At what height does it end, in millimeters?`}`,
          right: { value: back ? 2 * y : y, why: `Along a field line y + a² y/r² stays the same. Far away that's just the height, and on the rod it's 2 y. So ${back ? `the line came in at 2 × ${y} = ${2 * y} mm` : `2 y = ${2 * y}, and y = ${y} mm`}.` },
          wrong: [
            { value: back ? y : 2 * y, why: "That would be a straight line. But the charge on the rod pulls the lines in, so they bend toward the middle.", mistake: "part-left-out", work: ["Straight on at the same height"] },
            { value: back ? 3 * y : (2 * y) / 3, why: "You used the 3 from a metal ball. For a rod it's 2.", mistake: "ball-rule-for-rod", work: [back ? `3 × ${y} = ${3 * y}` : `${2 * y} / 3 = ${num((2 * y) / 3)}`] },
            { value: back ? y / 2 : 4 * y, why: "That's the wrong way around. The rod catches lines from a strip wider than itself, so they come in higher than they end.", mistake: "upside-down", work: [back ? `${y} / 2 = ${num(y / 2)}` : `2 × ${2 * y} = ${4 * y}`] },
          ],
          typed: { unit: "mm", hint: "The rod catches the field lines from a strip twice as wide as itself." },
          solution: ["Along a field line W = y + a² y/r² stays the same, where r is the distance from the middle.", "Far away r is huge, so W is just the height. On the surface r = a, so W is 2 y.", back ? `So far away the line was at 2 × ${y} = ${2 * y} mm.` : `So 2 y = ${2 * y} mm, and the line ends at ${y} mm.`],
          sense: `The highest line that still ends on the rod comes in at ${2 * wide} mm, which is twice the radius.`,
          // Another way: walk along the field from far away until the skin is reached.
          proof: () => { const from = (h: number) => { let [p, q] = [-60, h]; for (let i = 0; i < 40000 && p * p + q * q > 1; i++) { const d = p * p + q * q, ex = 1 - (q * q - p * p) / (d * d), ey = (2 * p * q) / (d * d), s = 0.002 * Math.max(1, Math.sqrt(d) / 3) / Math.hypot(ex, ey); p += ex * s; q += ey * s; } return q; }; return back ? wide * solve((h) => from(h) - y / wide, y / wide, 2.2) : wide * from((2 * y) / wide); },
        };
      }
      if (level === 2) {
        const a = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), n = r.pick([1.5, 2, 2.5, 3, 4, 5]), x = a * n, E0 = r.pick([100, 200, 300, 400, 500, 600, 800, 1000, 1200, 2000, 3000, 5000]), front = r.chance(0.6), share = 1 / (n * n), E = E0 * (front ? 1 + share : 1 - share), thing = r.pick(["A long metal rod", "A copper pipe", "A metal pole", "A bare cable"]);
        return {
          question: `${thing} with a radius of ${num(a)} cm lies across an even field of ${num(E0)} V/m. How strong is the field ${num(x)} cm from its middle, ${front ? "straight in front of it, along the field" : "straight to its side, at right angles to its length and to the field"}?`,
          right: { value: E, why: `The rod ${front ? "adds" : "takes away"} a²/x² = ${num(share, 5)} of the original field: ${num(E0)} × (1 ${front ? "+" : "−"} ${num(share, 5)}) = ${num(E, 4)} V/m.` },
          wrong: [
            { value: E0 * share, why: "That's only what the rod contributes. The original even field is still there.", mistake: "part-left-out", work: [`${num(E0)} × ${num(share, 5)} = ${num(E0 * share, 4)}`] },
            { value: E0 * (front ? 1 + 2 / n ** 3 : 1 - 1 / n ** 3), why: `That's the rule for a metal ball, whose part falls as the cube of the distance. A long rod's part falls as the square${front ? ", and without the 2" : ""}.`, mistake: "ball-rule-for-rod", work: [`${num(E0)} × (1 ${front ? "+ 2 ×" : "−"} ${num(1 / n ** 3, 4)}) = ${num(E0 * (front ? 1 + 2 / n ** 3 : 1 - 1 / n ** 3), 4)}`] },
            { value: E0 * (front ? 1 + 1 / n : 1 - 1 / n), why: "You used a/x once. The rod's part goes as a²/x².", mistake: "grows-evenly", work: [`a/x = ${num(1 / n, 4)}`] },
            { value: front ? 2 * E0 : E0 * (1 + share), why: front ? "That's the field right at the surface. You're farther away than that." : "The size is right, but beside the rod its field points against the original one.", mistake: front ? "part-left-out" : "sign-lost", work: [front ? `2 × ${num(E0)} = ${num(2 * E0)}` : `${num(E0)} × (1 + ${num(share, 5)}) = ${num(E0 * (1 + share), 4)}`] },
          ],
          typed: { unit: "V/m", hint: front ? "Use E₀ (1 + a²/x²), with x measured from the middle of the rod." : "Beside the rod, its own field points against the original one, so use E₀ (1 − a²/x²)." },
          solution: [`Two fields add up here: the even one, ${num(E0)} V/m, and the one from the charge that has shifted in the rod.`, `The second one is E₀ a²/x². You're ${num(n)} radii from the middle, so that's ${num(E0)} / ${num(n)}² = ${num(E0 * share, 4)} V/m.`, `${front ? "In front of the rod it points along the original field" : "Beside the rod it points against the original field"}: ${num(E0)} ${front ? "+" : "−"} ${num(E0 * share, 4)} = ${num(E, 4)} V/m.`],
          sense: `At the surface it would be ${front ? num(2 * E0) : 0}, and far away ${num(E0)}, so the answer has to be somewhere in between.`,
          proof: () => E0 * (front ? rod(n, 0) : rod(0, n)),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [R, b, m] = r.pick(TRIPLES), k = r.pick([0.5, 1, 1.5, 2]), rad = R * k, mid = m * k, wire = b * k;
        if (mid > 40) return null;
        return {
          question: `Two long round metal rods, one plus and one minus, run side by side. Each has a radius of ${num(rad)} cm, and their centers are ${num(2 * mid)} cm apart. Outside them, the field is the same as that of two thin wires inside the rods. How far apart are those two wires, in centimeters?`,
          right: { value: 2 * wire, why: `If each wire is a distance b from the plane halfway between them, then b² = ${num(mid)}² − ${num(rad)}² = ${num(wire * wire, 6)}. So b = ${num(wire)}, and the wires are ${num(2 * wire)} cm apart.` },
          wrong: [
            { value: 2 * mid, why: "Those are the centers of the rods. But the plus and minus charges pull each other toward the sides that face each other, so the wires are closer together.", mistake: "part-left-out", work: [`2 × ${num(mid)} = ${num(2 * mid)}`] },
            { value: wire, why: "That's how far one wire is from the plane halfway between them. The two wires are twice as far apart.", mistake: "stopped-early", work: [`√(${num(mid)}² − ${num(rad)}²) = ${num(wire)}`] },
            { value: 2 * Math.hypot(mid, rad), why: "You added the squares. That would put the wires farther apart than the centers.", mistake: "sign-lost", work: [`√(${num(mid)}² + ${num(rad)}²) = ${num(Math.hypot(mid, rad))}`] },
            { value: 2 * (mid - rad), why: "That's the gap between the two rods. The wires are inside the metal.", mistake: "upside-down", work: [`${num(2 * mid)} − ${num(2 * rad)} = ${num(2 * (mid - rad))}`] },
          ],
          typed: { unit: "cm", hint: "In the lesson, the square of the circle's radius was x₀² − b². Here you know x₀ and the radius." },
          solution: [`Measure from the plane halfway between the rods. The center of each rod is at x₀ = ${num(mid)} cm.`, `The lesson found that radius² = x₀² − b², where b is the distance to the thin wire.`, `So b² = ${num(mid)}² − ${num(rad)}² = ${num(mid * mid, 6)} − ${num(rad * rad, 6)} = ${num(wire * wire, 6)}, and b = ${num(wire)} cm.`, `The two wires are 2 × ${num(wire)} = ${num(2 * wire)} cm apart.`],
          sense: `That's more than the gap of ${num(2 * (mid - rad))} cm and less than the ${num(2 * mid)} cm between the centers, as it should be.`,
          // Another way: the skin is level if the two distances have the same ratio at its nearest and its farthest point.
          proof: () => 2 * solve((q) => (mid - rad + q) / (q - (mid - rad)) - (mid + rad + q) / (mid + rad - q), (mid - rad) * 1.0001, mid + rad * 0.9999),
        };
      }
      if (kind === 1) {
        const a = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]), p = r.pick([1, 2, 4, 5, 10, 16, 20, 25]), front = r.chance(0.6), f = Math.sqrt(100 / p), d = a * f;
        return {
          question: `A metal pole with a radius of ${num(a)} cm lies across an even field. You move away from it, ${front ? "straight along the field" : "straight to the side"}. How far from its middle is the field only ${p} percent ${front ? "stronger" : "weaker"} than it would be without the pole?`,
          right: { value: d, why: `a²/x² has to be ${num(p / 100)}, so x² = ${num(100 / p)} a² and x = ${num(f, 4)} × ${num(a)} = ${num(d)} cm.` },
          wrong: [
            { value: a * Math.cbrt((front ? 200 : 100) / p), why: "You used the rule for a metal ball, whose part falls as the cube of the distance. A long pole's part falls as the square, so it reaches farther.", mistake: "ball-rule-for-rod", work: [`${num(a)} × ∛${num((front ? 200 : 100) / p)} = ${num(a * Math.cbrt((front ? 200 : 100) / p))} cm`] },
            { value: (a * 100) / p, why: "You let the pole's part fade in proportion to the distance. It fades as the square, so you get there sooner.", mistake: "grows-evenly", work: [`${num(a)} × ${num(100 / p)} = ${num((a * 100) / p)} cm`] },
            { value: f, why: "That's the distance counted in radii. The question asks for centimeters.", mistake: "stopped-early", work: [`x = ${num(f, 4)} a`] },
          ],
          typed: { unit: "cm", hint: `The pole ${front ? "adds" : "takes away"} a²/x² of the original field. When is that equal to ${num(p / 100)}?` },
          solution: [`The pole ${front ? "adds" : "takes away"} the fraction a²/x² of the original field.`, `We want that to be ${p} percent: a²/x² = ${num(p / 100)}, so x²/a² = ${num(100 / p)}.`, `The square root is ${num(f, 4)}, so x = ${num(f, 4)} × ${num(a)} = ${num(d)} cm.`],
          sense: "What a metal ball adds fades even faster, as the cube of the distance.",
          proof: () => a * solve((x) => Math.abs((front ? rod(x, 0) : rod(0, x)) - 1) - p / 100, 1.001, 50),
        };
      }
      const a = r.pick([1, 2, 3, 4, 5, 10]), q = r.pick([1.25, 1.5, 2, 2.5, 3, 4, 5]), h = a * (q + 1 / q), top = a * q;
      return {
        question: `A metal rod with a radius of ${a} mm lies across an even field. A field line comes in ${num(h, 4)} mm above the rod's center line and passes over it. How high above the center line is it when it's right over the middle of the rod, in millimeters?`,
        right: { value: top, why: `Along the line y + a² y/r² = ${num(h, 4)}. Right over the middle r = y, so y + ${a * a}/y = ${num(h, 4)}, which gives y = ${num(top)} mm.` },
        wrong: [
          { value: h, why: "That's its height far away. The rod pulls the line down a little as it passes.", mistake: "part-left-out", work: [`Straight on at ${num(h, 4)} mm`] },
          { value: h / 2, why: "Half the height works for lines that end on the rod. This one comes in higher than twice the radius, so it passes over.", mistake: "upside-down", work: [`${num(h, 4)} / 2 = ${num(h / 2)}`] },
          { value: a / q, why: `That's the other solution of the equation. It would be inside the rod, whose radius is ${a} mm.`, mistake: "stopped-early", work: [`y = ${num(a / q)}`] },
        ],
        typed: { unit: "mm", hint: "Along a field line y + a² y/r² stays the same. Right over the middle of the rod, r is y." },
        solution: [`Along a field line W = y + a² y/r² stays the same. Far away it's ${num(h, 4)}.`, `Right over the middle you're at x = 0, so r = y, and a² y/r² = ${a * a}/y.`, `So y + ${a * a}/y = ${num(h, 4)}. Multiply by y: y² − ${num(h, 4)} y + ${a * a} = 0.`, `The two solutions are ${num(top)} and ${num(a / q)}. The second one is inside the rod, so y = ${num(top)} mm.`],
        sense: `Check: ${num(top)} + ${a * a} / ${num(top)} = ${num(h, 4)}.`,
        proof: () => { let [x, y] = [-80 * a, h]; const A = a * a; while (x < 0) { const d = x * x + y * y, ex = 1 - (A * (y * y - x * x)) / (d * d), ey = (2 * A * x * y) / (d * d), s = (0.002 * Math.max(a, Math.sqrt(d) / 3)) / Math.hypot(ex, ey); x += ex * s; y += ey * s; } return y; },
      };
    },
  },
  {
    id: "corners-and-edges", name: "Quiet corners, strong edges",
    spot: "Two sheets of metal meet at an angle, or a plate ends, and you want to know how strong the field is near that place.",
    teach: [
      "Crumple a sheet of paper and dab it with an inky sponge. The ridges take the ink, and the deep folds stay white. Field lines treat metal much like that. They crowd onto whatever sticks out, and few of them make it into a fold.",
      "How strong the effect is depends only on the open angle α between the two sides. The voltage has to be zero on both of them, and r^p sin(p θ) does that if p = 180° / α. The field is the slope of the voltage, so it goes as r^(p − 1).",
      "Now try some angles. In a right-angled inside corner p = 2, so the field goes as r, and half as far from the corner it's half as strong. In a fold of 60°, p = 3 and the field goes as r², so there it's a quarter. On a flat plate, 180°, p = 1 and the field is the same everywhere. Outside a square bar, 270°, p = 2/3 and the power is −1/3, so now the field grows as you come closer. At the edge of a thin plate, 360°, p = ½ and it goes as 1/√r.",
      "So 180° is the turning point. Below it, getting closer to the bend means less field, and above it, getting closer means more.",
    ],
    see: {
      demo: { plot: "cornerfield" },
      guess: "At 90° the field 0.1 cm from the corner is a tenth of the field at 1 cm. Now narrow the angle to 45°. Will it be a twentieth there, or much less? And what will happen at 270°?",
      saw: "At 45° it's 0.001, a thousandth, because the field now goes as r³. At 180° it's 1.00 everywhere. At 270° it's 2.15 times as strong as at 1 cm, and at the edge of a thin sheet, 360°, it's 3.16 times.",
    },
    plan: [
      "Find the open angle α, on the side where the field is. It's less than 180° in an inside corner and more than 180° at an outside edge.",
      "Work out p = 180° / α. The voltage goes as r^p and the field as r^(p − 1).",
      "Take the ratio of the two distances and raise it to the power p − 1.",
      "Check which way it went. The field should fall as you go into an inside corner and grow as you get closer to an outside edge.",
    ],
    say: {
      ask: "Storm season is coming, and somebody has to set up a sensitive instrument on a metal roof with walls, corners and railings. Where should it go to keep it away from strong electric fields?",
      points: ["Not on anything that sticks out, because field lines crowd together there", "Deep in a corner where walls meet", "All the metal around it has one voltage, so there's hardly any room for a slope", "The narrower the corner, the faster the field dies away"],
      model: "On the floor, right in the corner where two walls meet. There's metal close by on three sides, all at one voltage. So there's hardly any difference in voltage in between, and that means hardly any field. The narrower the corner, the faster the field dies away in there. The worst places are the railing and the outer edges, because the field lines crowd together there, and that's where sparks start.",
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
          question: `${num(far)} ${u} away from ${PLACES[deg]}, the field is ${num(E1)} V/m. How strong is it ${num(near)} ${u} away, along the same line?${level === 1 ? ` The field here goes as ${say(deg)}.` : ""}`,
          right: { value: E2, why: `${level === 1 ? "" : `p = 180 / ${deg} = ${num(p)}, so the field goes as ${say(deg)}. `}The distance is ${n} times smaller, and that makes the field ${num(inside ? n ** w : n ** -w, 4)} times ${inside ? "weaker" : "stronger"}: ${num(E2)} V/m.` },
          wrong: [
            { value: E1 * n ** w, why: inside ? "That's the wrong way around. In an inside corner the field dies away as you go in." : "That's the wrong way around. At an edge that sticks out, the field grows as you come closer.", mistake: inside ? "upside-down" : "near-metal-is-safe", work: [`${num(E1)} ${inside ? "×" : "/"} ${num(inside ? n ** w : n ** -w, 4)} = ${num(E1 * n ** w)}`] },
            { value: inside ? E1 / n : E1 * n, why: `You let the field change in proportion to the distance. Here it goes as ${say(deg)}.`, mistake: "grows-evenly", work: [`${num(E1)} ${inside ? "/" : "×"} ${n} = ${num(inside ? E1 / n : E1 * n)}`] },
            { value: E1 / n ** p, why: `You used the power for the voltage, ${num(p)}. The field is the slope of the voltage, so it has one power less.`, mistake: "value-for-slope", work: [`${num(E1)} / ${under(n, p)} = ${num(E1 / n ** p)}`] },
            { value: E1, why: "It would stay the same along a wide flat plate. But here the metal is bent, and near the bend that matters.", mistake: "part-left-out", work: [`Still ${num(E1)} V/m`] },
          ],
          typed: { unit: "V/m", hint: level === 1 ? `By what factor does ${say(deg)} change when r gets ${n} times smaller?` : `First find p = 180° / α, with α = ${deg}°. The field goes as r^(p − 1).` },
          solution: [
            ...(level === 1 ? [`Near this place the field goes as ${say(deg)}, where r is the distance from ${inside ? "the corner" : "the edge"}.`] : [`The voltage has to be zero on both sides, so it goes as r^p, with p = 180° / ${deg}° = ${num(p)}.`, `The field is its slope, so it goes as r^(p − 1), which here is ${say(deg)}.`]),
            `The distance gets ${n} times smaller, so ${say(deg)} gets ${num(inside ? n ** w : n ** -w, 4)} times ${inside ? "smaller" : "larger"}.`,
            `${num(E1)} ${inside ? "/" : "×"} ${num(inside ? n ** w : n ** -w, 4)} = ${num(E2)} V/m.`,
          ],
          sense: inside ? "The deeper you go into a corner, the more sheltered you are. And the narrower the corner, the faster the field dies away." : "Real edges are a little rounded, so the field doesn't keep growing forever as you get closer. But this is where sparks start.",
          proof: () => (E1 * strength(deg, near)) / strength(deg, far),
        };
      }
      if (r.chance(0.5)) {
        const d = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), n = r.pick([2, 3, 4, 5, 10]), E1 = r.pick([1, 2, 4, 5, 10, 20, 40, 50, 60, 80, 100, 200, 300]), E2 = E1 * n ** w, wall = r.pick(["bent sheet of metal", "folded metal roof", "piece of sheet metal"]);
        if (E2 > 60000 || E2 < 1) return null;
        return {
          question: `Two flat parts of a ${wall} meet at an angle you can't see. You measure the field along the line halfway between them. It's ${num(E1)} V/m at ${num(d)} mm from the bend and ${num(E2)} V/m at ${num(d * n)} mm. How large is the open angle on your side, in degrees?`,
          right: { value: deg, why: `At ${n} times the distance you get ${num(n ** w)} times the field, so the field goes as r to the power ${num(w)}. Then p = ${num(p)}, and the angle is 180° / ${num(p)} = ${deg}°.` },
          wrong: [
            ...(w > 0 ? [{ value: 180 / w, why: `You used ${num(w)} for p. But the field has one power less than the voltage, so p is ${num(w)} + 1.`, mistake: "stopped-early", work: [`180 / ${num(w)} = ${num(180 / w)}`] }] : [{ value: 180 / (1 - w), why: `The power is −${num(-w)}. It's below zero, because the field gets weaker as you go away. So p is 1 − ${num(-w)}.`, mistake: "sign-lost", work: [`p = 1 + ${num(-w)} = ${num(1 - w)}`, `180 / ${num(1 - w)} = ${num(180 / (1 - w))}`] }]),
            { value: 180 * p, why: "You multiplied by p. A narrower angle needs a larger p, so you have to divide.", mistake: "upside-down", work: [`180 × ${num(p)} = ${num(180 * p)}`] },
            ...(deg === 180 ? [] : [{ value: 180, why: "Along a flat sheet, the field would be the same at both distances.", mistake: "part-left-out", work: ["Taken as flat"] }]),
            { value: 360 - deg, why: "That's the angle on the other side of the metal. The question asks for the one on your side.", mistake: "upside-down", work: [`360 − ${deg} = ${360 - deg}`] },
          ].filter((q) => q.value > 0),
          typed: { unit: "°", hint: "Which power of the distance fits the two fields? Add 1 to get p, and then use α = 180° / p." },
          solution: [`The distance gets ${n} times larger, and the field becomes ${num(n ** w)} times what it was.`, `${capital(power(n, w))} is ${num(n ** w)}, so the field goes as ${say(deg)}.${[2, 10].includes(n) || Number.isInteger(w) ? "" : ` (With logarithms: ln ${num(n ** w)} / ln ${n} = ${num(w)}.)`}`, `The field goes as r^(p − 1), so p = ${num(w)} + 1 = ${num(p)}.`, `Since p = 180° / α, the angle is α = 180° / ${num(p)} = ${deg}°.`],
          sense: w > 0 ? "The field grows as you move away from the bend, so you're inside a corner, and the angle has to be less than 180°." : "The field gets weaker as you move away from the bend, so you're outside an edge, and the angle has to be more than 180°.",
          proof: () => solve((q) => Math.log(strength(q, d * n) / strength(q, d)) - Math.log(E2 / E1), 25, 370),
        };
      }
      const N = r.pick([2, 3, 4, 5, 10, 20, 50, 100]), start = r.pick([1, 2, 5, 10, 20, 50]), f = N ** (1 / Math.abs(w)), d = start / f;
      if (f > 3000 || f < 1.05 || d < 0.01) return null;
      return {
        question: `You start ${num(start)} mm from ${PLACES[deg]}, and you measure the field as you move straight toward it. At what distance is it ${N} times ${inside ? "weaker" : "stronger"}, in millimeters?`,
        right: { value: d, why: `p = ${num(p)}, so the field goes as ${say(deg)}. It changes by a factor of ${N} when the distance gets ${num(f, 4)} times smaller, and that's at ${num(d)} mm.` },
        wrong: [
          { value: start / N, why: `You let the field change in proportion to the distance. Here it goes as ${say(deg)}.`, mistake: "grows-evenly", work: [`${num(start)} / ${N} = ${num(start / N)}`] },
          { value: start / N ** (1 / p), why: `You used the power for the voltage, ${num(p)}. The field has one power less.`, mistake: "value-for-slope", work: [`${power(N, 1 / p)} = ${num(N ** (1 / p), 4)}`] },
          { value: start * f, why: inside ? "That's the wrong way around. In a corner the field gets weaker as you go in." : "That's the wrong way around. At an edge the field gets stronger as you come closer.", mistake: inside ? "upside-down" : "near-metal-is-safe", work: [`${num(start)} × ${num(f, 4)} = ${num(start * f)}`] },
          { value: f, why: "That's how many times closer you have to be. The question asks for the distance.", mistake: "stopped-early", work: [`${num(f, 4)} times`] },
        ],
        typed: { unit: "mm", hint: `First find p = 180° / ${deg}°. The field goes as r^(p − 1). What factor in r gives you a factor of ${N}?` },
        solution: [`p = 180° / ${deg}° = ${num(p)}, so the field goes as ${say(deg)}.`, `We want a factor of ${N}, so the distance has to change by ${w === 1 ? "the same factor" : `${power(N, 1 / Math.abs(w))} = ${num(f, 4)}`}.`, `${inside ? "In a corner the field falls as you go in" : "At an edge the field grows as you come closer"}, so the distance gets smaller: ${num(start)} / ${num(f, 4)} = ${num(d)} mm.`],
        sense: inside ? "The field gets weaker as you go into the corner, so the answer has to be closer in than where you started." : "The field grows only slowly toward an edge, so for a large factor you have to get very close.",
        proof: () => solve((q) => Math.log(strength(deg, q) / strength(deg, start)) + Math.sign(w) * Math.log(N), start / 5000, start),
      };
    },
  },
  {
    id: "ringing-electrons", name: "Electrons that ring together",
    spot: "It's about a plasma, the ionosphere or a metal, and you're given a frequency, a number of electrons, or a radio wave that's thrown back or let through.",
    teach: [
      "Stretch a slinky between your hands, and have a friend pull its middle to one side and let go. It gets pulled back, passes the middle, and swings. Nobody has put a spring into a plasma. But if you shift all the electrons a little to one side, they leave a layer of bare positive charge behind, and that pulls them back. The pull grows in proportion to the shift, and that's all it takes to be a spring.",
      "How stiff is this spring? With n electrons in a cubic meter and a shift s, the bare layer has a charge of n q s on each square meter, so the field is n q s / ε₀. If there are twice as many electrons, each one is pulled twice as hard. So the stiffness goes as n, and since the frequency of a spring goes as the square root of its stiffness, you get f = 9 √n.",
      "Try it with 10¹² electrons in a cubic meter. The square root is 10⁶, so f is 9 million swings per second. If you have four times as many electrons, the frequency only doubles.",
      "Now a radio wave comes along and shakes the electrons. If it's slower than their natural frequency, they can keep up with it, and they throw it back. If it's faster, they can't follow, and it goes through.",
    ],
    see: {
      demo: { plot: "plasmaring" },
      guess: "With 1 × 10¹² electrons the natural frequency is 9.0 MHz. Set the radio station to 17 MHz, and its wave goes through. How many electrons does it take to double the 9.0? Is twice as many enough, or do you need more? And will they throw the station back?",
      saw: "It takes four times as many. At 4 × 10¹² it reads 18.0 MHz, and the station is thrown back. At 2 × 10¹² it's only 12.7, and the wave still goes through. The curve is a square root, so it's steep at first and then gets flatter and flatter.",
    },
    plan: [
      "See what you're given: the number in each cubic meter, or the frequency.",
      "To go from n to f, take the square root and multiply by 9. The square root cuts the power of ten in half.",
      "To go from f to n, divide by 9 first and then square.",
      "A radio wave slower than f is thrown back, and a faster one goes through.",
      "In a metal the energy comes in lumps of h f, which is about 4.14 × 10⁻¹⁵ eV for each swing per second.",
    ],
    say: {
      ask: "Why can you pick up a faraway shortwave station at night, but hardly ever a faraway FM station?",
      points: ["High up, the air has free electrons in it, and they have a natural frequency", "Shortwave is slower than that, so the electrons keep up and throw it back", "That way it can get around the curve of the Earth", "FM is about ten times faster, so the electrons can't follow, and it goes out into space"],
      model: "High above us there's a layer with free electrons, and together they can swing some ten million times a second. A shortwave station is slower than that, or not much faster, and it comes in at a slant, which makes it easier to turn back. The electrons keep up with it and send it back down, so it gets to me around the curve of the Earth. An FM station swings a hundred million times a second. The electrons can't follow that, so the wave goes straight out into space.",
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
            question: `${where} has ${num(n, 4)} free electrons in each cubic meter. At what frequency do they ring? Use f = 9 √n, which gives swings per second. 1 ${u} is ${pow === 3 ? "a thousand" : pow === 6 ? "a million" : "a billion"} swings per second.`,
            right: { value: v, why: `√(${num(n, 4)}) = ${num(root * 10 ** pow)}, and 9 times that is ${num(f)}, or ${num(v)} ${u}.` },
            wrong: [
              { value: (root * 10 ** pow) / by, why: "That's only the square root. You still have to multiply it by 9.", mistake: "stopped-early", work: [`√(${num(n, 4)}) = ${num(root * 10 ** pow)}`] },
              { value: v * 10, why: "The digits are right, but a power of ten got lost. A square root cuts the power in half.", mistake: "powers-of-ten", work: [`√(${num(n, 4)}) taken as ${num(root * 10 ** (pow + 1))}`, `9 × ${num(root * 10 ** (pow + 1))} = ${num(f * 10)}`] },
              { value: (v * root) , why: "You took the square root of the power of ten, but not of the digits in front.", mistake: "grows-evenly", work: [`9 × ${num(root * root)} = ${num(9 * root * root)}`] },
            ],
            typed: { unit: u, hint: "Take the square root of the digits and of the power of ten separately. For the power of ten, just halve the power." },
            solution: [`First the square root: √(${num(n, 4)}) = ${num(root)} × ${num(10 ** pow)}, because a square root cuts the power of ten in half.`, `f = 9 × ${num(root * 10 ** pow)} = ${num(f)} swings per second.`, `That's ${num(v)} ${u}.`],
            sense: pow === 6 ? "Shortwave stations use 3 to 30 MHz. If you send a wave straight up, it comes back only if it's below this frequency." : pow === 3 ? "Radio telescopes on the ground never pick up waves this slow, because the ionosphere keeps them out." : "That's in the microwave range. Visible light is about a hundred thousand times faster, so the glow gets out easily.",
            proof: () => ring(n) / by,
          };
        }
        if (kind === 1) {
          const f1 = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12]), up = r.chance(0.6), k: number = r.pick(up ? [4, 9, 16, 25, 2.25, 6.25] : [4, 9, 16, 25]), s = Math.sqrt(k), f2 = up ? f1 * s : f1 / s;
          return {
            question: `A plasma rings at ${f1} MHz. Then ${up ? `the electrons are packed ${num(k)} times as densely` : `it spreads out until only 1/${num(k)} of the electrons are left in each cubic meter`}. At what frequency does it ring now?`,
            right: { value: f2, why: `The frequency goes as the square root of the number of electrons, and √${num(k)} = ${num(s)}. So it's ${f1} ${up ? "×" : "/"} ${num(s)} = ${num(f2)} MHz.` },
            wrong: [
              { value: up ? f1 * k : f1 / k, why: "You let the frequency change in proportion to the number of electrons. It's ω² that does that, so the frequency goes as the square root.", mistake: "grows-evenly", work: [`${f1} ${up ? "×" : "/"} ${num(k)} = ${num(up ? f1 * k : f1 / k)}`] },
              { value: up ? f1 / s : f1 * s, why: up ? "More electrons are pulled back harder, so they ring faster." : "With fewer electrons the pull back is weaker, so they ring more slowly.", mistake: "upside-down", work: [`${f1} ${up ? "/" : "×"} ${num(s)} = ${num(up ? f1 / s : f1 * s)}`] },
              { value: f1, why: "The size of the push doesn't matter, but the number of electrons does, because it sets how stiff the spring is.", mistake: "part-left-out", work: [`Still ${f1} MHz`] },
            ],
            typed: { unit: "MHz", hint: "ω² = n q² / (ε₀ m). What does that say about ω itself when n changes?" },
            solution: ["ω² goes as n, so the frequency goes as the square root of n.", `√${num(k)} = ${num(s)}.`, `${f1} ${up ? "×" : "/"} ${num(s)} = ${num(f2)} MHz.`],
            sense: "A mass on a spring does the same thing. Make the spring four times as stiff, and it swings twice as fast.",
            proof: () => (f1 * ring(up ? k * 1e12 : 1e12 / k)) / ring(1e12),
          };
        }
        const root = r.pick([0.3, 0.4, 0.5, 0.6, 0.8, 0.9, 1, 1.1, 1.2, 1.5, 2]), n = root * root * 1e12, own = 9 * root, [who, fs] = r.pick([["A shortwave station", [4, 6, 7, 10, 12, 14, 15, 18, 21]], ["An amateur radio operator", [3.6, 7.1, 14.2, 21.2, 28.5]], ["An FM station", [88, 95, 101, 107]], ["A navigation satellite", [1200, 1575]]] as const), fr = r.pick(fs), back = fr < own;
        if (Math.abs(fr / own - 1) < 0.12) return null;
        const A = "It's thrown back, because the electrons can keep up with it", B = "It goes through, because the electrons are too slow to follow it";
        return {
          question: `The ionosphere above you has ${num(n)} electrons in each cubic meter. ${who} sends a wave straight up at it, at ${num(fr)} MHz. What happens to the wave? Use f = 9 √n.`,
          right: { text: back ? A : B, value: back ? A : B, why: `The electrons ring at 9 × ${num(root * 1e6)} = ${num(own * 1e6)} swings per second, or ${num(own)} MHz. The wave is at ${num(fr)} MHz, so it's ${back ? "slower" : "faster"} than they are.` },
          wrong: [
            { text: back ? B : A, value: back ? B : A, why: back ? "It's slower than the electrons' natural frequency, so they follow it easily and send it back." : "It's faster than the electrons' natural frequency. They can't follow it, and the wave hardly notices them.", mistake: "upside-down" },
            { text: "It's absorbed, because it isn't at the right frequency", value: "swallowed", why: "A different frequency doesn't mean the wave is absorbed. An electron that swings freely gives back what it takes, so hardly anything is lost unless it keeps bumping into atoms.", mistake: "part-left-out" },
            { text: "It goes through at any frequency, because gas has gaps between its atoms", value: "gaps", why: "Even the shortest radio waves here are as long as your hand, and the gaps between the atoms are far smaller than that. What counts is whether the electrons can follow the wave.", mistake: "holes-let-through" },
          ],
          solution: [`√(${num(n)}) = ${num(root * 1e6)}, so the electrons ring at 9 × ${num(root * 1e6)} = ${num(own * 1e6)} swings per second, or ${num(own)} MHz.`, `The wave is at ${num(fr)} MHz, so it's ${back ? "slower" : "faster"}.`, back ? "The electrons can keep up with the wave, and their motion throws it back." : "The electrons can't follow anything that fast, so the wave goes through."],
          sense: back ? "That's how stations like this can be heard far beyond the horizon." : "That's why satellites use fast waves. Slow ones would never make it down to us.",
          proof: () => (ring(n) > fr * 1e6 ? A : B),
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const root = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.8, 2]), f = 9 * root, n = root * root, tale = r.pick(["You send short pulses of radio waves straight up, at higher and higher frequencies. Up to", "A station that measures the ionosphere gets echoes up to", "One afternoon, radio waves sent straight up come back only if they're below"]);
          return {
            question: `${tale} ${num(f)} MHz${tale.startsWith("You") ? " they come back, and above that the echo stops" : tale.startsWith("A st") ? ", and none above that" : ""}. How many electrons are in each cubic meter of the densest layer? Use f = 9 √n, and give your answer in millions of millions (10¹²).`,
            right: { value: n, why: `√n = ${num(f)} × 10⁶ / 9 = ${num(root * 1e6)}, and squared that is ${num(n)} × 10¹².` },
            wrong: [
              { value: root, why: "That's the square root of n, in millions. Square it to get n.", mistake: "stopped-early", work: [`${num(f)} × 10⁶ / 9 = ${num(root * 1e6)}`] },
              { value: (f * f) / 9, why: "You squared first and then divided by 9 only once. The 9 has to be squared too.", mistake: "upside-down", work: [`${num(f)}² / 9 = ${num((f * f) / 9)}`] },
              { value: f * f, why: "The 9 is missing. You have to divide by it before you square.", mistake: "part-left-out", work: [`${num(f)}² = ${num(f * f)}`] },
            ],
            typed: { unit: "× 10¹² per m³", hint: "Turn f = 9 √n around. First divide by 9, then square." },
            solution: ["The echo stops when the wave is as fast as the electrons' own swing, so this is their natural frequency.", `f = 9 √n, so √n = ${num(f)} × 10⁶ / 9 = ${num(root * 1e6)}.`, `Square it: n = ${num(n)} × 10¹² in each cubic meter.`],
            sense: "That sounds like a lot, but a cubic meter of air at the ground holds millions of millions of times as many molecules.",
            proof: () => solve((q) => ring(q * 1e12) - f * 1e6, 0.01, 30),
          };
        }
        const [what, nBase, s0, su, sName] = r.pick([["a neon tube", 1e16, [0.1, 0.2, 0.5, 1, 2], 1e-6, "thousandths of a millimeter"], ["the ionosphere", 1e12, [1, 2, 3, 5, 8], 1e-3, "millimeters"], ["a plasma for a fusion experiment", 1e19, [1, 2, 5, 10, 20], 1e-9, "millionths of a millimeter"]] as const), n = nBase * r.pick([0.5, 1, 2, 3, 4, 5]), s = r.pick(s0), E = (n * 1.6e-19 * s * su) / 8.85e-12;
        return {
          question: `In ${what} there are ${num(n)} free electrons in each cubic meter. In one region, all of them are pushed ${num(s)} ${s === 1 ? sName.replace(/s( |$)/, "$1") : sName} to the side. How strong is the field that pulls them back? Use q = 1.6 × 10⁻¹⁹ C and ε₀ = ${EPS}.`,
          right: { value: E, why: `E = n q s / ε₀ = ${num(n)} × 1.6 × 10⁻¹⁹ × ${num(s * su)} / (${EPS}) = ${num(E)} V/m.` },
          wrong: [
            { value: E / 2, why: "You used the field of just one layer. There are two, a plus one and a minus one, and between them their fields add.", mistake: "part-left-out", work: [`n q s / (2 ε₀) = ${num(E / 2)}`] },
            { value: E * 1000, why: "The digits are right, but the size isn't. Check how many meters the shift is.", mistake: "powers-of-ten", work: [`Shift taken as ${num(s * su * 1000)} m`] },
            ...(s === 1 ? [] : [{ value: E / s, why: `That would be the field for a shift of 1 in this unit. The shift here is ${num(s)} times that, and the bare charge grows in proportion to it.`, mistake: "part-left-out", work: [`Shift taken as ${num(su)} m`] }]),
          ],
          typed: { unit: "V/m", hint: "The uncovered layer has a charge of n q s on each square meter. The field between two such layers is that divided by ε₀." },
          solution: [`A shift of ${num(s * su)} m uncovers a layer with a charge of n q s = ${num(n)} × 1.6 × 10⁻¹⁹ × ${num(s * su)} = ${num(n * 1.6e-19 * s * su)} C on each square meter.`, "On the other side, the same number of extra electrons sticks out. So it's like a charged capacitor.", `E = ${num(n * 1.6e-19 * s * su)} / (${EPS}) = ${num(E)} V/m.`],
          sense: "This field pulls on every electron in the region at once, and it gets stronger with every bit of shift. That's why a plasma stays neutral almost everywhere.",
          // Another way: count the lines. Each electron that has crossed a square meter leaves q/ε₀ of field behind, half from it and half from the ion it left.
          proof: () => { const crossed = n * s * su, one = 1.6e-19 / (2 * 8.85e-12); let e = 0; for (let i = 0; i < 1000; i++) e += (crossed / 1000) * (one + one); return e; },
        };
      }
      const [metal, dens] = r.pick([["sodium", 2.65], ["magnesium", 8.6], ["aluminum", 18.1], ["potassium", 1.4], ["lithium", 4.7], ["beryllium", 24.7], ["lead", 13.2]] as const), f = 9 * Math.sqrt(dens * 1e28), eV = H * f;
      if (r.chance(0.5)) {
        const lumps = r.pick([1, 2, 3, 4]), v = eV * lumps;
        return {
          question: `${capital(metal)} has ${num(dens)} × 10²⁸ free electrons in each cubic meter. You shoot fast electrons through a thin foil of it, and one of them sets the crowd ringing with ${lumps === 1 ? "one lump" : `${lumps} lumps`} of energy. How much energy has it lost, in electron volts? Use f = 9 √n and h = 4.14 × 10⁻¹⁵ eV·s. One lump is h f.`,
          right: { value: v, why: `f = 9 × √(${num(dens)} × 10²⁸) = ${num(f, 4)}, so one lump is h f = ${num(eV, 4)} eV${lumps > 1 ? `, and ${lumps} of them make ${num(v)}` : ""}.` },
          wrong: [
            ...(lumps > 1 ? [{ value: eV, why: `That's one lump, but this electron set off ${lumps} of them.`, mistake: "stopped-early", work: [`h f = ${num(eV, 4)} eV`] }] : [{ value: eV / (2 * Math.PI), why: "You divided by 2 π. That belongs with ħ ω. When you use swings per second, a lump is just h f.", mistake: "upside-down", work: [`${num(eV, 4)} / 6.283 = ${num(eV / (2 * Math.PI))}`] }]),
            { value: v / 9, why: "The 9 is missing. √n alone isn't the frequency.", mistake: "part-left-out", work: [`h √n = ${num(eV / 9)} eV`] },
            { value: v * Math.sqrt(10), why: "A power of ten got lost under the square root. The square root of 10²⁸ is 10¹⁴.", mistake: "powers-of-ten", work: [`√(${num(dens)} × 10²⁹) = ${num(Math.sqrt(dens * 1e29))}`] },
          ],
          typed: { unit: "eV", hint: "First find the frequency, 9 √n. The energy of one lump is h times that." },
          solution: [`First the square root: √(${num(dens)} × 10²⁸) = ${num(Math.sqrt(dens), 5)} × 10¹⁴.`, `f = 9 × ${num(Math.sqrt(dens) * 1e14, 5)} = ${num(f, 5)} swings per second.`, `One lump: h f = 4.14 × 10⁻¹⁵ × ${num(f, 5)} = ${num(eV, 4)} eV.`, ...(lumps > 1 ? [`${lumps} lumps: ${lumps} × ${num(eV, 4)} = ${num(v)} eV.`] : [])],
          sense: "Real foils give losses close to these, and always in whole lumps, never one and a half.",
          proof: () => lumps * H * ring(dens * 1e28),
        };
      }
      const lumps = r.pick([1, 2, 3]), loss = Number((Number(eV.toPrecision(3)) * lumps).toPrecision(5)), n = ((loss / lumps / 4.14e-15 / 9) ** 2) / 1e28;
      return {
        question: `Fast electrons went through a thin foil of an unknown metal and lost ${num(loss)} eV each${lumps > 1 ? `, in ${lumps} equal lumps` : ", in one lump"}. How many free electrons does the metal have in each cubic meter? Give your answer in 10²⁸. One lump is h f, with h = 4.14 × 10⁻¹⁵ eV·s and f = 9 √n.`,
        right: { value: n, why: `One lump is ${num(loss / lumps, 4)} eV, so f = ${num(loss / lumps / 4.14e-15, 4)}. Then √n = f / 9 = ${num(loss / lumps / 4.14e-15 / 9, 4)}, and squaring that gives ${num(n * 1e28)}.` },
        wrong: [
          ...(lumps > 1 ? [{ value: n * lumps * lumps, why: `You treated the whole loss as one lump. There were ${lumps}, so divide by ${lumps} first.`, mistake: "part-left-out", work: [`f = ${num(loss)} / (4.14 × 10⁻¹⁵) = ${num(loss / 4.14e-15, 4)}`] }] : []),
          { value: n * 81, why: "The 9 is missing. You have to divide the frequency by 9 before you square.", mistake: "part-left-out", work: [`(${num(loss / lumps / 4.14e-15, 4)})² = ${num(n * 81e28)}`] },
          { value: Math.sqrt(n), why: "That's the square root of n, in units of 10¹⁴. Square it.", mistake: "stopped-early", work: [`f / 9 = ${num(Math.sqrt(n) * 1e14, 4)}`] },
        ],
        typed: { unit: "× 10²⁸ per m³", hint: "Work backward: from the energy of one lump to the frequency, then to the square root of n, then to n." },
        solution: [...(lumps > 1 ? [`One lump is ${num(loss)} / ${lumps} = ${num(loss / lumps, 4)} eV.`] : []), `f = E / h = ${num(loss / lumps, 4)} / (4.14 × 10⁻¹⁵) = ${num(loss / lumps / 4.14e-15, 4)} swings per second.`, `√n = f / 9 = ${num(loss / lumps / 4.14e-15 / 9, 4)}.`, `Square it: n = ${num(n * 1e28)} in each cubic meter.`],
        sense: `Compare that with metals we know: potassium 1.4, sodium 2.65, lithium 4.7, magnesium 8.6, lead 13.2, aluminum 18.1 and beryllium 24.7, all × 10²⁸. So this one has to be ${metal}.`,
        proof: () => solve((q) => H * ring(q * 1e28) - loss / lumps, 0.1, 200),
      };
    },
  },
  {
    id: "salt-cloud", name: "A charge that hides in salt water",
    spot: "There's a charged grain, wall or molecule in salty water, and you want to know how thick its cloud is, how far away you can feel it, or why things clump.",
    teach: [
      "Picture a famous person walking through a park. If only a few people are around, the ones who turn toward the star are spread out, and even from far away you can tell something's going on. If the park is packed, the crowd closes in right away, and a few steps farther out nobody notices a thing.",
      "Ions do the same around a charge in water. The charge pulls in ions of the opposite sign, and heat keeps shaking them loose, so they end up as a cloud around it. More salt makes the cloud thinner, but its thickness D only goes as one over the square root of the salt. Four times the salt gives you half the thickness.",
      "Why the square root? The charge in the water bends the voltage, and that charge goes as the amount of salt times the voltage. So the bend of the curve is V/D², which means that it's D², and not D, that goes as one over the salt.",
      "The curve that does this is e^(−x/D). With each step of length D you're left with the same fraction, 37 percent of what you had. So after two steps 14 percent is left, and after three steps 5 percent.",
    ],
    see: {
      demo: { plot: "saltcloud" },
      guess: "At 4 units of salt the cloud is 4.8 nm thick, and at 3 nm you still have 53.6 percent of the voltage. Now make the water four times as salty, 16 units. What will the two numbers be?",
      saw: "The cloud is 2.4 nm thick, exactly half. At 3 nm you have 28.7 percent left, which is 0.536 × 0.536. The cloud is half as thick, so the same 3 nm are now twice as many steps, and each step multiplies.",
    },
    plan: [
      "For the thickness, use that D goes as one over the square root of the salt.",
      "For the voltage at some distance, count the steps, x/D, and take e^(−x/D).",
      "If the salt changes, find the new D first, and then the new number of steps.",
      "The field at the surface is σ/ε, so it depends only on the charge there. The voltage at the surface is σ D/ε, so it goes down when D does.",
    ],
    say: {
      ask: "Muddy river water stays cloudy for weeks. Why does it clear within hours when it reaches the sea?",
      points: ["The clay grains are charged and push each other away", "In fresh water that push reaches far, so they never touch", "Salt brings ions that form a thin cloud around each grain", "Now the grains can get so close that the short-range attraction between atoms holds them, so they clump and sink"],
      model: "All the clay grains carry the same kind of charge, so they push each other away. In fresh water that push reaches far, so they never get together, and a single grain is too small to sink. But the sea is full of salt. Its ions gather around every grain and hide the charge within less than a millionth of a millimeter. Now two grains can get close enough to stick, and the clumps are heavy enough to sink.",
    },
    step: "Close the circle",
    before: { lesson: "statistical-mechanics", what: "Boltzmann's rule, and how heat spreads things out against a pull" },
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
          question: `In slightly salty water the cloud around ${thing} is ${num(more ? D0 : D0 / n)} nm thick. You ${more ? `add salt until there's ${k} times as much of it` : `add fresh water until it's only 1/${k} as salty`}. How thick is the cloud now, in nanometers?`,
          right: { value: more ? D0 / n : D0, why: `D goes as one over the square root of the salt, and √${k} = ${n}. So the cloud gets ${n} times ${more ? "thinner" : "thicker"}: ${num(more ? D0 / n : D0)} nm.` },
          wrong: [
            { value: more ? D0 / k : D0 * n, why: "You used the factor of the salt as it is. But it's D² that goes as one over the salt, so you need its square root.", mistake: "grows-evenly", work: [more ? `${num(D0)} / ${k} = ${num(D0 / k)}` : `${num(D0 / n, 4)} × ${k} = ${num(D0 * n)}`] },
            { value: more ? D0 * n : D0 / k, why: more ? "More salt makes the cloud thinner, because a denser crowd can close in on the charge." : "Less salt makes the cloud thicker, because it takes more room to find enough ions.", mistake: "upside-down", work: [more ? `${num(D0)} × ${n} = ${num(D0 * n)}` : `${num(D0 / n, 4)} / ${n} = ${num(D0 / k)}`] },
            { value: more ? D0 : D0 / n, why: "The charge itself hasn't changed. But the salt decides how close to it the ions hide it.", mistake: "cloud-forgotten", work: ["The same charge, the same reach"] },
          ],
          typed: { unit: "nm", hint: "D² goes as 1 / n₀, so D goes as one over the square root of the salt." },
          solution: ["D² = ε k T / (2 n₀ q²), so D goes as one over the square root of the salt n₀.", `The salt changes by a factor of ${k}, and √${k} = ${n}.`, `So the cloud is now ${more ? `${num(D0)} / ${n} = ${num(D0 / n, 4)}` : `${num(D0 / n, 4)} × ${n} = ${num(D0)}`} nm thick.`],
          sense: "In sea water it's about 0.4 nm, hardly more than the size of a water molecule.",
          proof: () => { const size = (salt: number) => solve((d) => 1 / d ** 2 - salt, 1e-3, 1e3); return more ? (D0 * size(k)) / size(1) : ((D0 / n) * size(1 / k)) / size(1); },
        };
        const back = r.chance(0.5);
        if (!back && num(D0 / n, 5).length > 4) return null;
        return {
          question: `Around ${thing} the cloud is ${num(D0)} nm thick. You want it to be ${back ? `${n} times as thick, ${num(D0 * n)} nm, so that the push reaches farther` : `only ${num(D0 / n, 4)} nm thick, so that things start to clump`}. ${back ? "What fraction of the salt can stay in the water? Give it as a number, such as 0.5 for a half." : "How many times as much salt do you need in the water?"}`,
          right: { value: back ? 1 / k : k, why: `The thickness changes by a factor of ${n}, and D² goes as one over the salt. So the salt changes by a factor of ${n}² = ${k}${back ? `, and ${num(1 / k)} of it can stay` : ""}.` },
          wrong: [
            { value: back ? 1 / n : n, why: "You used the factor of the thickness as it is. But the salt goes as one over the square of the thickness.", mistake: "grows-evenly", work: [back ? `1 / ${n} = ${num(1 / n)}` : `${num(D0)} / ${num(D0 / n, 4)} = ${n}`] },
            { value: back ? k : 1 / k, why: back ? "More salt would make the cloud thinner, and you want it thicker." : "Less salt would make the cloud thicker, and you want it thinner.", mistake: "upside-down", work: [back ? `${n}² = ${k}` : `1 / ${n}² = ${num(1 / k)}`] },
            { value: back ? 1 / Math.sqrt(n) : Math.sqrt(n), why: "You took the square root. That's how you get from the salt to the thickness. Here you're going the other way, so you have to square.", mistake: "upside-down", work: [back ? `1 / √${n} = ${num(1 / Math.sqrt(n))}` : `√${n} = ${num(Math.sqrt(n))}`] },
          ],
          typed: { unit: "times the salt", hint: "D² goes as one over the salt. This time you know D and want the salt." },
          solution: ["D² goes as one over the salt.", `You want the thickness to be ${n} times ${back ? "larger, so D² has to be" : "smaller, so D² has to be"} ${k} times ${back ? "larger" : "smaller"}.`, back ? `So the salt has to go down to 1/${k} = ${num(1 / k)} of what it was.` : `So you need ${k} times as much salt.`],
          sense: "It's the factor that counts. So a pinch of salt does very little in water that's already salty, and a lot in water that's nearly pure.",
          proof: () => solve((s) => 1 / Math.sqrt(s) - (back ? n : 1 / n), 1e-3, 1e3),
        };
      }
      if (level === 2) {
        const D = r.pick([1, 1.5, 2, 2.4, 3, 4, 4.8, 5, 6, 9.6]), steps = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), x = Number((D * steps).toFixed(2)), V0 = r.pick([10, 12, 15, 18, 20, 24, 25]), V = V0 * Math.exp(-steps), part = Math.exp(-steps);
        if (r.chance(0.6)) return {
          question: `At the surface of ${thing}, the voltage is ${V0} thousandths of a volt higher than far away in the water. The cloud around it is ${num(D)} nm thick. How many thousandths of a volt are left ${num(x)} nm from the surface?`,
          right: { value: V, why: `V = V₀ e^(−x/D), with x/D = ${num(steps)}. e^(−${num(steps)}) = ${num(part, 5)}, and ${V0} × ${num(part, 5)} = ${num(V, 4)}.` },
          wrong: [
            ...(steps === 1 ? [{ value: V0 / 2, why: "You cut it in half. But a step of length D leaves the fraction 1/e, which is 0.368.", mistake: "upside-down", work: [`${V0} / 2 = ${num(V0 / 2)}`] }, { value: V0, why: "That's the voltage right at the surface. One thickness farther out, the ions already hide most of it.", mistake: "cloud-forgotten", work: [`Still ${V0}`] }] : steps < 1 ? [{ value: V0 * (1 - steps), why: "You let it fall in a straight line. It really falls more and more slowly.", mistake: "same-amount-each-step", work: [`${V0} × (1 − ${num(steps)}) = ${num(V0 * (1 - steps))}`] }] : [{ value: (V0 * 0.3679) / steps, why: "You took what's left after one step and divided it by the number of steps. But each step multiplies again.", mistake: "same-amount-each-step", work: [`${V0} × 0.3679 / ${num(steps)} = ${num((V0 * 0.3679) / steps)}`] }]),
            ...(steps > 1 ? [{ value: V0 / steps, why: "You divided by the number of steps. But every step multiplies by the same fraction, so the voltage falls much faster than that.", mistake: "grows-evenly", work: [`${V0} / ${num(steps)} = ${num(V0 / steps)}`] }] : []),
            { value: V0 * (1 - part), why: "That's how much is gone. The question asks how much is left.", mistake: "upside-down", work: [`${V0} × (1 − ${num(part, 4)}) = ${num(V0 * (1 - part))}`] },
            { value: V0 * Math.exp(-1 / steps), why: "You divided the thickness by the distance. The number of steps is the distance divided by D.", mistake: "upside-down", work: [`${num(D)} / ${num(x)} = ${num(1 / steps, 4)}`, `e^(−${num(1 / steps, 4)}) = ${num(Math.exp(-1 / steps), 4)}`] },
          ],
          typed: { unit: "mV", hint: "How many times does the thickness D fit into the distance? Each time, you're left with the fraction 1/e." },
          solution: [`The voltage falls as V = V₀ e^(−x/D).`, `x/D = ${num(x)} / ${num(D)} = ${num(steps)}.`, `e^(−${num(steps)}) = ${num(part, 5)}, so ${V0} × ${num(part, 5)} = ${num(V, 4)} thousandths of a volt.`],
          sense: "This rule only works for small voltages, up to about 25 thousandths of a volt, and that's why the ones here are so small.",
          proof: () => V0 * left(x, D),
        };
        const p = r.pick([1, 2, 5, 10, 20, 25, 50]), dist = D * Math.log(100 / p);
        return {
          question: `The cloud of ions around ${thing} is ${num(D)} nm thick. How far from the surface has the voltage dropped to ${p} percent of its value at the surface, in nanometers?`,
          right: { value: dist, why: `e^(−x/D) = ${num(p / 100)}, so x/D = ln ${num(100 / p)} = ${num(Math.log(100 / p), 4)}, and x = ${num(dist)} nm.` },
          wrong: [
            { value: D * (1 - p / 100), why: "You let it fall in a straight line and reach zero at the distance D. But at D there's still 37 percent left.", mistake: "same-amount-each-step", work: [`${num(D)} × (1 − ${num(p / 100)}) = ${num(D * (1 - p / 100))}`] },
            { value: (D * 100) / p, why: "You divided D by the fraction. The distance goes as the logarithm, which grows much more slowly.", mistake: "grows-evenly", work: [`${num(D)} × ${num(100 / p)} = ${num((D * 100) / p)}`] },
            { value: D * Math.log10(100 / p), why: "You used the logarithm to base 10. The curve is a power of e, so you need the natural logarithm, ln.", mistake: "upside-down", work: [`log ${num(100 / p)} = ${num(Math.log10(100 / p), 4)}`] },
            { value: Math.log(100 / p), why: "That's the distance counted in steps of D. You still have to multiply it by D.", mistake: "stopped-early", work: [`ln ${num(100 / p)} = ${num(Math.log(100 / p), 4)}`] },
          ],
          typed: { unit: "nm", hint: `For what x is e^(−x/D) = ${num(p / 100)}? The natural logarithm undoes the e.` },
          solution: [`We want e^(−x/D) = ${num(p / 100)}.`, `Take the natural logarithm: x/D = ln (1/${num(p / 100)}) = ln ${num(100 / p)} = ${num(Math.log(100 / p), 4)}.`, `x = ${num(Math.log(100 / p), 4)} × ${num(D)} = ${num(dist)} nm.`],
          sense: "Each step of D leaves 37 percent. So it takes about 2.3 steps to get down to a tenth, and 4.6 to get down to a hundredth.",
          proof: () => solve((q) => left(q, D) - p / 100, 0.01, 20 * D),
        };
      }
      if (r.chance(0.5)) {
        const coated = r.pick(["a droplet of oil", "a grain of pigment", "the wall of a glass tube", "a grain of fine sand", "a tiny plastic ball"]), sigma = r.pick([1, 2, 3, 4, 5]), D = r.pick([1, 2, 3, 4, 5, 6, 8]), n = r.pick([2, 3, 4]), salty = r.chance(0.5), eps = 80 * 8.85e-12, D2 = salty ? D / n : D, V = ((sigma * 1e-3 * D2 * 1e-9) / eps) * 1000;
        if (V > 30 || V < 0.8) return null;
        return {
          question: `${capital(coated)} carries ${num(sigma)} thousandths of a coulomb on each square meter. In the water around it the cloud is ${num(D)} nm thick.${salty ? ` Now you add salt until there's ${n * n} times as much.` : ""} How many thousandths of a volt higher than far away in the water is the voltage at its surface${salty ? " now" : ""}? For water, ε is 7.08 × 10⁻¹⁰, which is 80 times ε₀.`.replace("1 thousandths of a coulomb", "1 thousandth of a coulomb"),
          right: { value: V, why: `${salty ? `The cloud is now ${num(D)} / ${n} = ${num(D2, 4)} nm thick. ` : ""}V₀ = σ D / ε = ${num(sigma * 1e-3)} × ${num(D2 * 1e-9, 4)} / (7.08 × 10⁻¹⁰) = ${num(V / 1000)} V.` },
          wrong: [
            ...(salty
              ? [{ value: V * n, why: "That's the voltage before you added the salt. The charge is the same, but the cloud is thinner now, and the voltage goes down with its thickness.", mistake: "cloud-forgotten", work: [`σ D / ε with D = ${num(D)} nm: ${num((V * n) / 1000)} V`] }, { value: V / n, why: `You divided the thickness by ${n * n}. But it goes as one over the square root of the salt, so you only divide by ${n}.`, mistake: "grows-evenly", work: [`${num(D)} / ${n * n} = ${num(D / (n * n))} nm`] }]
              : [{ value: V * 80, why: "You used ε₀, which is for empty space. In water, the molecules turn toward the charge and make the field 80 times weaker.", mistake: "part-left-out", work: [`${num(sigma * 1e-3)} × ${num(D2 * 1e-9, 4)} / (${EPS}) = ${num((V * 80) / 1000)} V`] }]),
            { value: V / D2, why: "The thickness is missing. σ/ε is the field at the surface, and the voltage is that times D.", mistake: "value-for-slope", work: [`σ / ε = ${num((sigma * 1e-3) / eps, 4)} V/m`] },
            { value: V / 1000, why: "That's in volts. The question asks for thousandths of a volt.", mistake: "powers-of-ten", work: [`V₀ = ${num(V / 1000)} V`] },
          ],
          typed: { unit: "mV", hint: `${salty ? "First find the new thickness. " : ""}The surface and its cloud are like the two plates of a capacitor with a gap D, so V₀ = σ D / ε.` },
          solution: [
            ...(salty ? [`The cloud gets thinner as the square root of the salt: √${n * n} = ${n}, so D = ${num(D)} / ${n} = ${num(D2, 4)} nm.`] : []),
            `At the surface the field is σ/ε = ${num(sigma * 1e-3)} / (7.08 × 10⁻¹⁰) = ${num((sigma * 1e-3) / eps, 4)} V/m.`,
            `V₀ e^(−x/D) starts out with the slope V₀/D, and that's the field. So V₀ = σ D / ε.`,
            `V₀ = ${num((sigma * 1e-3) / eps, 4)} × ${num(D2 * 1e-9, 4)} = ${num(V / 1000)} V, or ${num(V)} thousandths.`,
          ],
          sense: "The field right at the surface doesn't depend on the salt at all. With more salt it just doesn't reach as far, so it adds up to fewer volts.",
          // Another way: add up the field over the way, out through the whole cloud.
          proof: () => { const E = (sigma * 1e-3) / eps, n2 = 40000, step = (20 * D2 * 1e-9) / n2; let v = 0, e = E; for (let i = 0; i < n2; i++) { v += e * step; e *= 1 - step / (D2 * 1e-9); } return v * 1000; },
        };
      }
      const D = r.pick([2, 3, 4, 5, 6, 8]), n = r.pick([2, 3, 4]), x = r.pick([1, 2, 3, 4, 5, 6, 8]), a = Math.exp(-x / D) * 100, b = Math.exp((-x * n) / D) * 100;
      if (b < 0.2 || a > 85) return null;
      return {
        question: `At ${num(x)} nm from ${thing}, you still have ${num(a, 4)} percent of the voltage at its surface. Now you add salt until there's ${n * n} times as much. What percent of the surface voltage is left at ${num(x)} nm then?`,
        right: { value: b, why: `The cloud gets ${n} times thinner, so the same distance is now ${n} times as many steps. That means the fraction gets multiplied by itself, ${n} factors in all: ${num(a / 100, 4)}${raised(n)} = ${num(b / 100)}.` },
        wrong: [
          { value: a / n, why: `You divided the fraction by ${n}. But each step multiplies, so you need a power: ${num(a / 100, 4)}${raised(n)}.`, mistake: "same-amount-each-step", work: [`${num(a, 4)} / ${n} = ${num(a / n)}`] },
          { value: a ** (n * n) / 100 ** (n * n - 1), why: `You made the cloud ${n * n} times thinner. It goes as one over the square root of the salt, so it's only ${n} times thinner.`, mistake: "grows-evenly", work: [`${num(a / 100, 4)}${raised(n * n)} = ${num((a / 100) ** (n * n))}`] },
          { value: a, why: "The charge is the same, but the ions crowd in closer now and hide it sooner.", mistake: "cloud-forgotten", work: [`Still ${num(a, 4)} percent`] },
          { value: 100 * (a / 100) ** (1 / n), why: "That's the wrong way around. With more salt the push doesn't reach as far, so less has to be left.", mistake: "upside-down", work: [`${num(100 * (a / 100) ** (1 / n))} percent`] },
        ],
        typed: { unit: "%", hint: `How much thinner is the cloud now? And how many times as many steps of D does that make in the same distance?` },
        solution: [`With ${n * n} times the salt, the cloud is √${n * n} = ${n} times thinner.`, `So the same distance is now ${n} times as many steps of length D.`, `Before, all those steps together left the fraction ${num(a / 100, 4)}. Now that happens ${n} times over: ${num(a / 100, 4)}${raised(n)} = ${num(b / 100)}.`, `That's ${num(b)} percent.`],
        sense: "The voltage at the surface goes down too, so the voltage out here drops even more than this percentage shows.",
        proof: () => { const thick = solve((d) => left(x, d) - a / 100, 0.1, 200); return 100 * left(x, thick / n); },
      };
    },
  },
  {
    id: "wire-fence", name: "Wires instead of a wall",
    spot: "There's a row or a mesh of wires, and you want to know how lumpy its field is at some distance, or how well a cage made of it keeps a field out.",
    teach: [
      "If you stand right next to a picket fence, you see separate boards. Walk back fifty steps and it looks like a solid wall. The field of a fence of charged wires is like that. Up close it's strong at each wire and weak between them, and farther away it's the even field of a solid sheet.",
      "What's surprising is how fast this happens. The lumps are waves along the fence, one up and down for each spacing a. In empty space the bends have to add up to zero, so a wave that bends sharply along the fence has to bend just as sharply the other way as you move off. The curve that does it is e^(−2π z/a). One spacing away it's down by e^(2π), a factor of 535.",
      "At a height z, the field swings above and below its average by a fraction of about 2 e^(−2π z/a). At half a spacing that's 9 percent up and down, at one spacing 0.4 percent, and at two spacings less than one part in a hundred thousand.",
      "A cage of mesh has a second leak that has nothing to do with the lumps. Thin wires can't quite hold the whole wall at one voltage, so a weak, even field gets in, and it doesn't fade inside. The only things that help are smaller holes and thicker wires.",
    ],
    see: {
      demo: { plot: "wirefence" },
      guess: "At a height of 0.5 spacings the field is 1.090 above a wire and 0.917 between two of them. Now go up to a full spacing. Will the ripple be half as big?",
      saw: "It's 1.004 and 0.996. The ripple went from 9 percent to 0.4, so half a spacing made it about 23 times smaller. Another half a spacing would make it 23 times smaller again.",
    },
    plan: [
      "Count the height in wire spacings, z/a.",
      "The ripple goes as e^(−2π z/a), so it drops by a factor of 535 for each whole spacing, and 23 for each half.",
      "To get its size, take about 2 e^(−2π z/a) of the average field, up and down.",
      "For a cage, look for two leaks: the ripple, which fades with distance, and the weak, even field, which doesn't.",
    ],
    say: {
      ask: "The door of a microwave oven has a metal sheet full of holes in it. How can it keep the waves in and still let you see inside?",
      points: ["Right at each hole, the field is lumpy and pokes through a little", "Those lumps die away within a hole-width or two", "So a wave much longer than the holes can't get past them", "Light waves are much smaller than the holes, so they go through"],
      model: "Right at a hole, a little of the field does poke through. But lumps like that die away very fast, by a factor of hundreds for each hole-width. So a few inches from the door there's practically nothing left. It works because the holes are much smaller than the waves in the oven, which are about 12 centimeters long. Light waves are thousands of times smaller than the holes, so they go straight through, and I can see my soup.",
    },
    step: "A fence of wires",
    before: { lesson: "harmonics", what: "that any repeating pattern is a sum of simple waves" },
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
            question: `${row} has a spacing of ${num(a)} ${u}. If you move along the row at a distance of ${num(z1)} ${u}, the field swings up and down by ${num(P)} V/m around its average. How large is this swing if you go ${num(m * a)} ${u} farther away${unit > 1 ? ", in thousandths of a volt per meter" : ""}? It shrinks by a factor of 535 for each wire spacing.`,
            right: { value: shown, why: `${num(m * a)} ${u} is ${far}. So the ripple shrinks by a factor of ${m === 1 ? "" : `${by} = `}${num(f, 4)}, to ${num(p2)} V/m.` },
            wrong: [
              m === 1 ? { value: (P / 2) * unit, why: "You cut it in half for one more spacing. But each spacing divides it by 535.", mistake: "same-amount-each-step", work: [`${num(P)} / 2 = ${num(P / 2)}`] } : { value: (P / (535 * m)) * unit, why: `You divided by ${num(m)} × 535. But the factors for each spacing multiply, so you need 535 to the power ${num(m)}.`, mistake: "same-amount-each-step", work: [`535 × ${num(m)} = ${num(535 * m, 4)}`, `${num(P)} / ${num(535 * m, 4)} = ${num(P / (535 * m))}`] },
              { value: P / ((z1 + m * a) / z1) ** 2 * unit, why: "You used an inverse square. But ripples don't spread out like the field of a single charge. They die away much faster, because the high and low spots cancel.", mistake: "grows-evenly", work: [`${num(P)} / ${num((z1 + m * a) / z1, 5)}² = ${num(P / ((z1 + m * a) / z1) ** 2, 4)}`] },
              ...(unit > 1 ? [{ value: p2, why: "That's in volts per meter. The question asks for thousandths of that.", mistake: "powers-of-ten", work: [`${num(P)} / ${num(f, 4)} = ${num(p2)} V/m`] }] : []),
            ],
            typed: { unit: unit > 1 ? "mV/m" : "V/m", hint: "How many wire spacings farther out is it? Divide by 535 for each whole spacing, or by the square root of 535 for half a spacing." },
            solution: [`The ripple goes as e^(−2π z/a), so for each spacing it shrinks by e^(2π) = 535.`, `Going ${num(m * a)} ${u} farther is ${far}, so the factor is ${m === 1 ? "535" : `${by} = ${num(f, 4)}`}.`, `${num(P)} / ${num(f, 4)} = ${num(p2)} V/m${unit > 1 ? `, or ${num(shown)} thousandths` : ""}.`],
            sense: "The average field is still there, just as strong as before. Only the lumps have faded.",
            // Far from the row the slowest wave alone is left. Measured on real wires at 0.6 spacings and farther out.
            proof: () => (P * unit * (m > 1 ? (swing(1.1) / swing(0.6)) ** (2 * m) : swing(0.6 + m) / swing(0.6))),
          };
        }
        const k = r.pick([2, 3, 4, 5, 10]), high = r.chance(0.5), z = k * (high ? a * 0.2 : a * 0.1), a2 = a * k;
        return {
          question: `${row} has a spacing of ${num(a)} ${u}. At a height of ${num(z)} ${u}, the field has a certain ripple. Another row has a spacing of ${num(a2)} ${u}. At what height is its ripple the same fraction of its average field, in ${u === "mm" ? "millimeters" : "centimeters"}?`,
          right: { value: z * k, why: `Only z/a matters, and here it's ${num(z)} / ${num(a)} = ${num(z / a)}. So the height grows in proportion to the spacing: ${k} × ${num(z)} = ${num(z * k)} ${u}.` },
          wrong: [
            { value: z, why: "The height alone doesn't decide it. What matters is how many spacings that is.", mistake: "part-left-out", work: ["The same height, the same ripple"] },
            { value: z / k, why: "That's the wrong way around. A coarser row is still lumpy farther out, so you have to step back more.", mistake: "upside-down", work: [`${num(z)} / ${k} = ${num(z / k)}`] },
            { value: z * k * k, why: "You squared the factor. But in e^(−2π z/a) the height and the spacing are in a plain fraction, with no square.", mistake: "grows-evenly", work: [`${num(z)} × ${k}² = ${num(z * k * k)}`] },
          ],
          typed: { unit: u, hint: "The ripple goes as e^(−2π z/a). What has to stay the same?" },
          solution: ["As a fraction of the average field, the ripple depends only on z/a, the height counted in spacings.", `In the first row z/a = ${num(z)} / ${num(a)} = ${num(z / a)}.`, `To get the same fraction in the second row, you need z = ${num(z / a)} × ${num(a2)} = ${num(z * k)} ${u}.`],
          sense: "It's like enlarging a photo of a fence. Every length grows by the same factor, so the picture looks the same.",
          proof: () => a2 * solve((q) => Math.log(swing(q) / swing(z / a)), 0.02, 2.4),
        };
      }
      if (level === 2) {
        if (r.chance(0.35)) {
          const [gap, thick, R] = r.pick(CAGES), p = round((200 * leakGap(gap, thick / 2)) / (R * 10), 2), deep = r.pick([0.4, 0.5, 0.6, 0.7, 0.8]), z = gap * deep, ripple = 200 * Math.exp(-2 * Math.PI * deep), all = ripple + p;
          return {
            question: `A round cage of thin wires, ${gap} mm apart, stands in a steady, even field. Two things get in through its front. One is a ripple, which at a depth z is about 2 e^(−2π z/a) of the outside field. The other is a weak, even field, ${num(p)} percent of the outside field. ${num(z)} mm behind the front wires, what percent of the outside field can you still find at most?`,
            right: { value: all, why: `z/a = ${num(deep)}, so the ripple is 2 e^(−${num(2 * Math.PI * deep, 5)}) = ${num(ripple / 100)}, or ${num(ripple)} percent. The even field hasn't faded, so together that's ${num(ripple)} + ${num(p)} = ${num(all)} percent.` },
            wrong: [
              { value: ripple, why: "That's only the ripple. The even field is there too, because it has no bend and so nothing makes it fade.", mistake: "part-left-out", work: [`2 × e^(−${num(2 * Math.PI * deep, 5)}) = ${num(ripple / 100)}, or ${num(ripple)} percent`] },
              { value: p, why: "That's only the even field. This close to the wires, the ripple isn't gone yet.", mistake: "part-left-out", work: [`Only the ${num(p)} percent`] },
              { value: ripple / 2 + p, why: "You left out the 2 in front of the e.", mistake: "part-left-out", work: [`e^(−${num(2 * Math.PI * deep, 5)}) = ${num(ripple / 200)}, or ${num(ripple / 2)} percent`, `${num(ripple / 2)} + ${num(p)} = ${num(ripple / 2 + p)}`] },
            ],
            typed: { unit: "%", hint: "Work out the ripple at this depth. Then ask what happens to the even field on the way in." },
            solution: [`Count the depth in spacings: z/a = ${num(z)} / ${gap} = ${num(deep)}.`, `The ripple is 2 × e^(−2π × ${num(deep)}) = 2 × ${num(ripple / 200, 4)} = ${num(ripple / 100)}, or ${num(ripple)} percent.`, `The even field has no bend, so nothing makes it fade. It's still ${num(p)} percent.`, `Where the two point in the same direction, they add up to ${num(ripple)} + ${num(p)} = ${num(all)} percent.`],
            sense: `If you go twice as deep, the ripple is down to ${num((ripple * ripple) / 200)} percent. But the ${num(p)} percent is still there, even in the middle of the cage.`,
            // Another way: walk in from the wires in small steps. The ripple loses the same share at each step, the even field nothing.
            proof: () => { const n = 40000; let v = 200; for (let i = 0; i < n; i++) v *= 1 - (2 * Math.PI * deep) / n; return v + p; },
          };
        }
        const t = r.pick([0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 1]), z = Number((t * a).toFixed(3)), share = 200 * Math.exp(-2 * Math.PI * t);
        if (r.chance(0.5)) return {
          question: `${row} has a spacing of ${num(a)} ${u}. You move along it at a height of ${num(z)} ${u}, where the ripple is about 2 e^(−2π z/a) of the average field. By what percent of the average does the field swing up and down?`,
          right: { value: share, why: `z/a = ${num(t)}, so 2 × e^(−${num(2 * Math.PI * t, 5)}) = ${num(share / 100)}, which is ${num(share)} percent.` },
          wrong: [
            { value: share / 2, why: "You left out the 2 in front of the e.", mistake: "part-left-out", work: [`e^(−${num(2 * Math.PI * t, 5)}) = ${num(share / 200)}`] },
            { value: 200 * Math.exp(-t), why: "You left the 2π out of the exponent. The ripple wave goes through 2π in each spacing, and it fades at the same rate.", mistake: "upside-down", work: [`2 × e^(−${num(t)}) = ${num(2 * Math.exp(-t))}`] },
            { value: share / 100, why: "That's the fraction as a plain number. In percent it's a hundred times as large.", mistake: "powers-of-ten", work: [`${num(share / 100)}`] },
          ],
          typed: { unit: "%", hint: "First find z/a, the height in spacings, and multiply it by 2π to get the exponent. At the end, multiply by 100 to get percent." },
          solution: [`The height in spacings is z/a = ${num(z)} / ${num(a)} = ${num(t)}.`, `The exponent is 2π × ${num(t)} = ${num(2 * Math.PI * t, 5)}, and e^(−${num(2 * Math.PI * t, 5)}) = ${num(share / 200, 4)}.`, `2 × ${num(share / 200, 4)} = ${num(share / 100)}, or ${num(share)} percent up and down.`],
          sense: "Compare it with the graph in the lesson: 9 percent at half a spacing, and less than half a percent at one.",
          proof: () => 100 * swing(t),
        };
        const p = r.pick([0.1, 0.2, 0.5, 1, 2, 4, 5]), far = (a * Math.log(200 / p)) / (2 * Math.PI);
        return {
          question: `${row} has a spacing of ${num(a)} ${u}. How high up do you have to be for the field to swing by only ${num(p)} percent up and down, in ${u === "mm" ? "millimeters" : "centimeters"}? The ripple is about 2 e^(−2π z/a) of the average.`,
          right: { value: far, why: `2 e^(−2π z/a) = ${num(p / 100)} gives 2π z/a = ln ${num(200 / p)} = ${num(Math.log(200 / p), 4)}, so z = ${num(far / a, 4)} × ${num(a)} = ${num(far)} ${u}.` },
          wrong: [
            { value: (a * Math.log(100 / p)) / (2 * Math.PI), why: "You left out the 2 in front of the e.", mistake: "part-left-out", work: [`ln ${num(100 / p)} = ${num(Math.log(100 / p), 4)}`] },
            { value: a * Math.log(200 / p), why: "The 2π is missing. The ripple fades more than six times as fast as that.", mistake: "stopped-early", work: [`${num(a)} × ${num(Math.log(200 / p), 4)} = ${num(a * Math.log(200 / p))}`] },
            { value: (a * 100) / p, why: "You let the ripple fade in proportion to the distance. It really drops by the same factor for every spacing.", mistake: "same-amount-each-step", work: [`${num(a)} × ${num(100 / p)} = ${num((a * 100) / p)}`] },
            { value: (a * Math.log10(200 / p)) / (2 * Math.PI), why: "You used the logarithm to base 10. For a power of e you need the natural logarithm, ln.", mistake: "upside-down", work: [`log ${num(200 / p)} = ${num(Math.log10(200 / p))}`] },
          ],
          typed: { unit: u, hint: `Set 2 e^(−2π z/a) equal to ${num(p / 100)}, and undo the e with the natural logarithm.` },
          solution: [`We want 2 e^(−2π z/a) = ${num(p / 100)}, so e^(2π z/a) = 2 / ${num(p / 100)} = ${num(200 / p)}.`, `Take the natural logarithm: 2π z/a = ln ${num(200 / p)} = ${num(Math.log(200 / p), 5)}.`, `z/a = ${num(Math.log(200 / p), 5)} / 6.2832 = ${num(far / a, 4)}, and z = ${num(far / a, 4)} × ${num(a)} = ${num(far)} ${u}.`],
          sense: "Even to get down to a tenth of a percent, you only need a little more than one spacing.",
          proof: () => a * solve((q) => 100 * swing(q) - p, 0.3, 2.2),
        };
      }
      if (r.chance(0.4)) {
        const [gap, thick, R] = r.pick(CAGES), w = thick / 2, off = leakGap(gap, w), x = (200 * off) / (R * 10), rule = "The fraction of the outside field that gets in is about 2 δ/R, with δ = (a / 2π) × ln(a / (2π w)). Here R is the radius of the cage, a is the distance from wire to wire, and w is the radius of a wire.";
        const finer = r.chance(0.5), x2 = finer ? (200 * leakGap(gap / 2, w)) / (R * 10) : 0;
        if (finer && gap / 2 < 2.4 * Math.PI * w) return null;
        if (finer) return {
          question: `A round cage is made of wires ${num(thick)} mm thick and ${gap} mm apart. In a steady, even field, a weak field leaks in that doesn't fade inside. ${rule} Now you build the same cage with the same wires only ${num(gap / 2)} mm apart. How many times weaker is the leak?`,
          right: { value: x / x2, why: `δ drops from ${num(off, 4)} to ${num(leakGap(gap / 2, w), 4)} mm, because the spacing in front is cut in half and the logarithm shrinks as well. ${num(off, 4)} / ${num(leakGap(gap / 2, w), 4)} = ${num(x / x2)}.` },
          wrong: [
            { value: 2, why: "You only halved the spacing in front. But the spacing is inside the logarithm too, so that shrinks as well.", mistake: "part-left-out", work: ["Half the spacing, half the leak"] },
            { value: 4, why: "You used a square. The spacing is there once in front and once inside a logarithm, and that doesn't make a square.", mistake: "grows-evenly", work: ["2² = 4"] },
            { value: x / x2 / 2, why: "That's how much the logarithm shrinks. The spacing in front of it is cut in half too.", mistake: "part-left-out", work: [`${num(Math.log(gap / (2 * Math.PI * w)), 5)} / ${num(Math.log(gap / (4 * Math.PI * w)), 5)} = ${num(x / x2 / 2)}`] },
          ],
          typed: { unit: "times", hint: "Work out δ for each of the two spacings. The radius of a wire is half its thickness. R is the same both times, so it cancels." },
          solution: [`The radius of a wire is ${num(w)} mm, so 2π w = ${num(2 * Math.PI * w, 4)} mm.`, `Before: δ = ${gap} / 6.283 × ln(${gap} / ${num(2 * Math.PI * w, 4)}) = ${num(gap / (2 * Math.PI), 5)} × ${num(Math.log(gap / (2 * Math.PI * w)), 5)} = ${num(off, 4)} mm.`, `After: δ = ${num(gap / 2)} / 6.283 × ln(${num(gap / 2)} / ${num(2 * Math.PI * w, 4)}) = ${num(gap / (4 * Math.PI), 5)} × ${num(Math.log(gap / (4 * Math.PI * w)), 5)} = ${num(leakGap(gap / 2, w), 4)} mm.`, `The radius of the cage hasn't changed, so the leak goes as δ: ${num(off, 4)} / ${num(leakGap(gap / 2, w), 4)} = ${num(x / x2)} times weaker.`],
          sense: "So a finer mesh pays off twice. Moving away from the mesh wouldn't help at all, because this field doesn't fade.",
          proof: () => cageLeak(R * 10, gap, w) / cageLeak(R * 10, gap / 2, w),
        };
        return {
          question: `A round cage has a radius of ${R} cm. Its wires are ${num(thick)} mm thick and ${gap} mm apart. In a steady, even field, a weak field leaks in that doesn't fade inside. ${rule} What percent gets in?`,
          right: { value: x, why: `With w = ${num(w)} mm, δ = ${num(gap / (2 * Math.PI), 5)} × ${num(Math.log(gap / (2 * Math.PI * w)), 5)} = ${num(off, 4)} mm. Then 2 × ${num(off, 4)} / ${R * 10} = ${num(x / 100)}, or ${num(x)} percent.` },
          wrong: [
            { value: (200 * leakGap(gap, thick)) / (R * 10), why: "You put in the thickness of a wire. But w is its radius, which is half of that.", mistake: "upside-down", work: [`ln(${gap} / (2π × ${num(thick)})) = ${num(Math.log(gap / (2 * Math.PI * thick)))}`] },
            { value: x / 2, why: "The 2 in front is missing. The front and the back of the cage both contribute to the leak.", mistake: "part-left-out", work: [`δ/R = ${num(off, 4)} / ${R * 10} = ${num(x / 200)}`] },
            { value: x / Math.LN10, why: "You used the logarithm to base 10. Here you need the natural logarithm, ln.", mistake: "upside-down", work: [`log(${gap} / ${num(2 * Math.PI * w, 4)}) = ${num(Math.log10(gap / (2 * Math.PI * w)))}`] },
            { value: x * 10, why: "You left the radius of the cage in centimeters while everything else is in millimeters.", mistake: "powers-of-ten", work: [`2 × ${num(off, 4)} / ${R} = ${num(x / 10)}`] },
          ].filter((q) => q.value > 0),
          typed: { unit: "%", hint: "First find δ in millimeters. The radius of a wire is half its thickness. Then change the radius of the cage to millimeters too." },
          solution: [`The radius of a wire is ${num(w)} mm, so 2π w = ${num(2 * Math.PI * w, 4)} mm, and ln(${gap} / ${num(2 * Math.PI * w, 4)}) = ${num(Math.log(gap / (2 * Math.PI * w)), 5)}.`, `δ = ${gap} / 6.283 × ${num(Math.log(gap / (2 * Math.PI * w)), 5)} = ${num(off, 4)} mm.`, `The cage has R = ${R * 10} mm, so the leak is 2 × ${num(off, 4)} / ${R * 10} = ${num(x / 100)}, or ${num(x)} percent.`],
          sense: "It's the same in the middle of the cage as near the mesh. Only a finer spacing or thicker wires make it smaller.",
          proof: () => 100 * cageLeak(R * 10, gap, w),
        };
      }
      if (r.chance(0.5)) {
        const dist = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), p = r.pick([0.1, 0.2, 0.5, 1, 2]), wide = (2 * Math.PI * dist) / Math.log(200 / p), what = r.pick(["A sensitive instrument", "A glowing screen", "A camera chip", "A photo plate"]);
        return {
          question: `${what} is ${dist} mm behind a grid of thin parallel wires. The field there can swing by at most ${num(p)} percent around its average. How far apart can the wires be, in millimeters? The ripple is about 2 e^(−2π z/a) of the average.`,
          right: { value: wide, why: `2 e^(−2π × ${dist}/a) = ${num(p / 100)} gives 2π × ${dist}/a = ln ${num(200 / p)} = ${num(Math.log(200 / p), 4)}. So a = ${num(2 * Math.PI * dist, 4)} / ${num(Math.log(200 / p), 4)} = ${num(wide)} mm.` },
          wrong: [
            { value: (dist * Math.log(200 / p)) / (2 * Math.PI), why: "The fraction is upside down. If you allow less ripple, the wires have to be closer together, not farther apart.", mistake: "upside-down", work: [`${dist} × ${num(Math.log(200 / p), 4)} / 6.283 = ${num((dist * Math.log(200 / p)) / (2 * Math.PI))}`] },
            { value: dist / Math.log(200 / p), why: "The 2π is missing. The ripple fades more than six times as fast as that, so the wires can be farther apart.", mistake: "part-left-out", work: [`${dist} / ${num(Math.log(200 / p), 4)} = ${num(dist / Math.log(200 / p))}`] },
            { value: (dist * p) / 100, why: "You let the ripple fade in proportion to the distance, and then the wires would have to be as close as dust. It really drops by the same factor for every spacing.", mistake: "same-amount-each-step", work: [`${dist} × ${num(p / 100)} = ${num((dist * p) / 100)}`] },
            { value: (2 * Math.PI * dist) / Math.log10(200 / p), why: "You used the logarithm to base 10. For a power of e you need the natural logarithm, ln.", mistake: "upside-down", work: [`log ${num(200 / p)} = ${num(Math.log10(200 / p))}`] },
          ],
          typed: { unit: "mm", hint: "This time you know z and want a. First take the logarithm, and then solve for a." },
          solution: [`We want 2 e^(−2π z/a) = ${num(p / 100)}, with z = ${dist} mm.`, `So e^(2π z/a) = ${num(200 / p)}, and 2π z/a = ln ${num(200 / p)} = ${num(Math.log(200 / p), 4)}.`, `a = 2π × ${dist} / ${num(Math.log(200 / p), 4)} = ${num(2 * Math.PI * dist, 4)} / ${num(Math.log(200 / p), 4)} = ${num(wide)} mm.`],
          sense: "That's not far from the distance itself. So if the gaps are about as wide as your distance behind the wires, the row already acts almost like a wall.",
          proof: () => solve((q) => p - 100 * swing(dist / q), dist / 2.4, dist * 3),
        };
      }
      const t = r.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4]), over = r.chance(0.5), E0 = r.pick([100, 200, 400, 500, 800, 1000, 2000, 5000]), z = Number((t * a).toFixed(3)), sign = over ? 1 : -1, E = E0 * (over ? 1 / Math.tanh(Math.PI * t) : Math.tanh(Math.PI * t)), q = Math.exp(-2 * Math.PI * t), one = E0 * (1 + sign * 2 * q);
      if (Math.abs(one / E - 1) < 0.07) return null;
      return {
        question: `${row} has a spacing of ${num(a)} ${u}. Far away its field is ${num(E0)} V/m. Close up, many waves matter. As a fraction of the average, the one with 1 ripple per spacing has the size 2 e^(−2π z/a), the one with 2 ripples has 2 e^(−4π z/a), the one with 3 has 2 e^(−6π z/a), and so on. ${over ? "Right above a wire they all add to the average" : "Halfway between two wires you subtract the first, add the second, subtract the third, and so on"}. How strong is the field at a height of ${num(z)} ${u} ${over ? "above a wire" : "between two wires"}?`,
        right: { value: E, why: `With s = e^(−2π × ${num(t)}) = ${num(q, 4)} the sum is 1 ${over ? "+" : "−"} 2 s + 2 s² ${over ? "+" : "−"} 2 s³ + … = ${over ? "(1 + s) / (1 − s)" : "(1 − s) / (1 + s)"} = ${num(E / E0, 4)}. Multiplied by ${num(E0)}, that's ${num(E)} V/m.` },
        wrong: [
          ...(one > 0 ? [{ value: one, why: "You stopped after the first wave. This close to the wires, the finer ones matter too.", mistake: "stopped-early", work: [`${num(E0)} × (1 ${over ? "+" : "−"} 2 × ${num(q, 4)}) = ${num(one)}`] }] : []),
          { value: E0, why: "That's the average, as if the row were a solid sheet. This close to it, the field is still lumpy.", mistake: "part-left-out", work: [`${num(E0)} V/m`] },
          { value: E0 * (over ? Math.tanh(Math.PI * t) : 1 / Math.tanh(Math.PI * t)), why: over ? "That's the field between two wires. Above a wire it's stronger than the average." : "That's the field above a wire. Between two wires it's weaker than the average.", mistake: "sign-lost", work: [`${num(E0 * (over ? Math.tanh(Math.PI * t) : 1 / Math.tanh(Math.PI * t)))} V/m`] },
        ],
        typed: { unit: "V/m", hint: "Call e^(−2π z/a) s. Then the fractions are 2 s, 2 s², 2 s³ and so on. Add as many as you need." },
        solution: [
          `z/a = ${num(t)}, so call s = e^(−2π × ${num(t)}) = ${num(q, 4)}. The finer waves have s², s³ and so on, because each one fades by one more factor of s.`,
          `So E = ${num(E0)} × (1 ${over ? "+" : "−"} 2 s + 2 s² ${over ? "+" : "−"} 2 s³ + …).`,
          `There's a shortcut for a sum like this: s + s² + s³ + … = s / (1 − s). ${over ? "So the bracket is 1 + 2 s / (1 − s) = (1 + s) / (1 − s)" : "With alternating signs, the bracket becomes 1 − 2 s / (1 + s) = (1 − s) / (1 + s)"}.`,
          `${over ? `(1 + ${num(q, 4)}) / (1 − ${num(q, 4)})` : `(1 − ${num(q, 4)}) / (1 + ${num(q, 4)})`} = ${num(E / E0, 4)}, and ${num(E0)} × ${num(E / E0, 4)} = ${num(E)} V/m.`,
        ],
        sense: "At a tenth of a spacing the field is more than three times the average above a wire, and less than a third of it between two. At one spacing you'd hardly notice a difference.",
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
        { value: 50, why: "That's halfway between the highest and the lowest. The other two count just as much.", mistake: "part-left-out", work: ["(100 + 0) / 2 = 50"] },
        { value: 160, why: "That's the sum. An average can't be higher than every number that went into it, so divide by four.", mistake: "stopped-early", work: ["100 + 40 + 20 + 0 = 160"] },
        { value: 30, why: "That's halfway between the two in the middle. All four neighbors count the same.", mistake: "part-left-out", work: ["(40 + 20) / 2 = 30"] },
      ],
      solution: ["In empty space, every point is the average of its neighbors.", "There are four of them, and they add up to 100 + 40 + 20 + 0 = 160.", "160 / 4 = 40 V."],
      sense: "It's between 0 and 100, as an average has to be, and it's below 50 because three of the four neighbors are low.",
    },
    // A computer's table, or a lucky guess, fits the voltage on every piece of metal
    dg6wtd: {
      idea: "averaging", level: 2, options: [{ mistake: "guess-is-no-answer" }, { mistake: "guess-is-no-answer" }, null],
      solution: ["Suppose there were two answers. Subtract one from the other at every point.", "On all the metal the difference is zero, because both have the right voltage there. In between, the difference obeys the averaging rule too.", "So it can't have a hill or a pit anywhere, because the top of a hill is higher than the average around it. It's zero on the metal and has nowhere to go up or down, so it's zero everywhere.", "That means the two answers were the same one."],
      sense: "This is why all the tricks in the lesson work. If something fits, it's the true field, no matter where you got it.",
    },
    // With U = x² − y² as the voltage in volts, and x and y in meters
    xj6hpe: {
      idea: "formula-fields", level: 1,
      typed: [
        { value: 14, why: "You added the two slopes like plain numbers, but they're at right angles.", mistake: "arrows-as-numbers", work: ["6 + 8 = 14"] },
        { value: 7, why: "That's the size of the voltage at the point, 9 − 16. The field is its slope.", mistake: "value-for-slope", work: ["3² − 4² = −7"] },
        { value: 5, why: "That's the distance from the center. The slopes are 2 x and 2 y, so the field is twice as much.", mistake: "stopped-early", work: ["√(3² + 4²) = 5"] },
        { value: 100, why: "That's the square of the field. You still have to take the square root.", mistake: "stopped-early", work: ["6² + 8² = 100"] },
        { value: 2, why: "You subtracted the two slopes. But the minus sign only tells you which way the second one points.", mistake: "arrows-as-numbers", work: ["8 − 6 = 2"] },
      ],
      solution: ["The field is how steep the voltage is. Along x the slope is 2 x = 6, and along y it's −2 y = −8.", "The two directions are at right angles, so the steepest slope is the long side of a triangle with sides 6 and 8.", "√(36 + 64) = √100 = 10 V/m."],
      sense: "The point is 5 m from the center, and in this field the strength is always twice the distance.",
    },
    // For those who went deeper: a long metal rod, 1 cm in radius
    m81pb1: {
      idea: "rods-and-wires", level: 2,
      typed: [
        { value: 1600, why: "That's the field right at the surface. You're twice as far from the middle.", mistake: "part-left-out", work: ["2 × 800 = 1,600"] },
        { value: 200, why: "That's only what the rod adds. The original even field is still there.", mistake: "part-left-out", work: ["800 / 4 = 200"] },
        { value: 1200, why: "You used a/x once. The rod's part goes as a²/x².", mistake: "grows-evenly", work: ["800 × (1 + 1/2) = 1,200"] },
        { value: 600, why: "That's the field beside the rod. In front of it, the rod's part adds to the original field.", mistake: "sign-lost", work: ["800 × (1 − 1/4) = 600"] },
      ],
      solution: ["In front of the rod two fields add up: the even one, and the one from the charge that has shifted in the rod.", "The second one is a²/x² times the first. Here a = 1 cm and x = 2 cm, so that's 1/4.", "(1 + 1/4) × 800 = 1,000 V/m."],
      sense: "It's 1,600 at the surface and 800 far away. By 2 cm, most of the difference is already gone.",
    },
    // You want to protect a small instrument from strong fields without closing it in completely.
    "1hl9msa": {
      idea: "corners-and-edges", level: 2, options: [{ mistake: "near-metal-is-safe" }, null, { mistake: "near-metal-is-safe" }],
      solution: ["Close to a bend in metal, the field goes as r^(p − 1), where p = 180° divided by the open angle.", "At the edge of a plate the angle is 360°, so p is ½ and the field goes as 1/√r. It grows as you come closer.", "In a 90° inside corner p is 2, so the field goes as r and fades to nothing as you go in. In a narrower corner it fades even faster."],
      sense: "In a corner you have metal at the same voltage close by on both sides. That leaves hardly any difference in voltage, and so hardly any field.",
    },
    // Why do the electrons in the plasma swing instead of just returning to their places?
    lqfga3: {
      idea: "ringing-electrons", level: 1, options: [{ mistake: "swing-needs-driver" }, { mistake: "swing-needs-driver" }, null],
      solution: ["The bare layer pulls the electrons back, and the farther out they are, the harder it pulls.", "So they speed up all the way back. When they reach their old places the pull is zero, but that's where they're moving fastest.", "Nothing stops them there, so they shoot past. Now the pull works the other way, and they keep swinging back and forth."],
      sense: "It's like pulling a swing to one side and letting go. All it takes is a pull toward the middle and a mass that keeps moving.",
    },
    // In a year when the Sun is very active, a layer of the ionosphere above the tropics
    "127gtvk": {
      idea: "ringing-electrons", level: 1,
      typed: [
        { value: 2, why: "That's the square root of the number of electrons, in millions. You still have to multiply it by 9.", mistake: "stopped-early", work: ["√(4 × 10¹²) = 2 × 10⁶"] },
        { value: 36, why: "You took the square root of the power of ten, but not of the 4.", mistake: "grows-evenly", work: ["9 × 4 × 10⁶ = 36 × 10⁶"] },
        { value: 6, why: "You took the square root of the 9 too. But the 9 is already outside the square root.", mistake: "upside-down", work: ["√(9 × 4) = 6"] },
        { value: 180, why: "A power of ten got lost. The square root of 10¹² is 10⁶.", mistake: "powers-of-ten", work: ["9 × 2 × 10⁷ = 180 × 10⁶"] },
      ],
      solution: ["First take the square root of 4 × 10¹². √4 = 2 and √(10¹²) = 10⁶, so together that's 2 × 10⁶.", "f = 9 × 2 × 10⁶ = 18 × 10⁶ swings per second.", "One MHz is a million swings per second, so that's 18 MHz."],
      sense: "On a more ordinary day the layer has about a quarter of that and rings at 9 MHz. Four times the electrons, twice the frequency.",
    },
    // In slightly salty water the cloud around a grain is 3 nm thick.
    "1oosp0h": {
      idea: "salt-cloud", level: 1,
      typed: [
        { value: 0.75, why: "You divided by the whole 4. But it's D² that goes as one over the salt, so you need the square root of 4.", mistake: "grows-evenly", work: ["3 / 4 = 0.75"] },
        { value: 6, why: "More salt makes the cloud thinner, because a denser crowd can close in on the charge.", mistake: "upside-down", work: ["3 × 2 = 6"] },
        { value: 3, why: "The charge on the grain hasn't changed. But there are more ions now, and they hide it sooner.", mistake: "cloud-forgotten", work: ["The same charge, the same reach"] },
        { value: 12, why: "Two things went wrong here. The square root is missing, and more salt makes the cloud thinner, not thicker.", mistake: "upside-down", work: ["3 × 4 = 12"] },
      ],
      solution: ["In D² = ε k T / (2 n₀ q²), the salt n₀ is on the bottom, so D² goes as one over the salt.", "With four times the salt, D² gets four times smaller, and D itself gets √4 = 2 times smaller.", "3 / 2 = 1.5 nm."],
      sense: "To halve it once more you'd need another factor of four, which is 16 times the salt you started with.",
    },
    // A protein is a long, bendy chain of atoms.
    h3xpii: {
      idea: "salt-cloud", level: 2, options: [{ mistake: "cloud-forgotten" }, null, { mistake: "cloud-forgotten" }],
      solution: ["With little salt, the cloud around each charge is thick. The charges along the chain feel each other from far away, and their push keeps the chain stretched out.", "With a lot of salt the cloud is thin, and each charge is hidden within a fraction of a nanometer.", "Then the push is gone except at very close range, so the short-range attraction between atoms takes over. The chain can curl up, and chains can clump together."],
      sense: "It's the same story as the clay where a river meets the sea.",
    },
    // You want a cage of wire mesh to keep steady electric fields from an instrument.
    "1xh3oo6": {
      idea: "wire-fence", level: 2, options: [null, { mistake: "part-left-out" }, { mistake: "holes-let-through" }],
      solution: ["There are two leaks. The first is the ripple close to the mesh. It shrinks by a factor of hundreds for each hole-width, so a little distance takes care of it.", "The second is a weak, even field, which gets in because thin wires can't quite hold the whole wall at one voltage. It doesn't fade inside.", "Only the mesh itself helps against the second one. It needs sturdy wires, and holes that are small compared with the cage."],
      sense: "In the lesson, a cage 20 cm across with wires 1 mm thick and 1 cm apart let in 3.5 percent of the field. At half the spacing it was less than 1 percent.",
    },
  },
};
