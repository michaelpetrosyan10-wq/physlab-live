/** Numbers that turn: what the coach knows about the lesson "algebra". See README.md in the folder above. */
import { fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "power-as-factor", habit: "names", name: "Read a power as a times",
    thinking: "A power and a product look much alike: two numbers, side by side, one of them small. And 2² is even the same as 2 × 2. So it is easy to multiply or divide by the small number and go on.",
    why: [
      "Take a sheet of paper and fold it in half again and again. After 2 folds you hold 4 layers, and 2 × 2 is 4 as well. After 3 folds you hold 8 layers, not 6. After 6 folds you hold 64, not 12.",
      "Multiplying by 2 a second time does not add another 2. It doubles all that is already there. The small number only counts how often that is done.",
    ],
    fix: "Say the power aloud as an instruction: \"start at 1 and multiply by 2, three times\". Then do just that.",
    always: "Fold paper in your mind: three folds make 8 layers, not 6.",
  },
  {
    id: "power-as-count", habit: "limits", name: "Read every power as a number of copies",
    thinking: "You learned a power as so many copies multiplied together, and for 2³ that is right. Then 2⁰ looks like no copies, so like nothing, and a minus in the power looks like a minus in the answer.",
    why: [
      "Walk down a staircase of powers: 2³ is 8, 2² is 4, 2¹ is 2. Each step down halves the number. The next step down must halve again: 1. So 2⁰ is 1.",
      "Keep walking. 2⁻¹ is a half and 2⁻² is a quarter. The numbers get smaller and smaller, but halving something never takes you below zero. The minus says which way you walk, not which side of zero you end on.",
    ],
    fix: "Think of the power as a place on a staircase. Zero is where the number is 1. Below zero you divide instead of multiplying.",
    always: "Power zero gives 1. A minus in the power means divide.",
  },
  {
    id: "add-or-multiply", habit: "adding", name: "Swapped adding and multiplying",
    thinking: "Two things have to be put together. In one place the rule says multiply and in the other it says add, and the two stand so close to each other that they easily change places.",
    why: [
      "Write the copies out. a² × a³ is (a a)(a a a), which is five copies and not six. So while the numbers multiply, the powers add. Logarithms and angles are powers, so they add too.",
      "Lengths are ordinary numbers. Stretch a rubber band to twice its length, and then that to three times. A band of 1 cm is now 6 cm long, not 5. But turn a book by 30 degrees and then by 50, and it has turned by 80.",
    ],
    fix: "Ask of each number: is it a size, or is it a power? Sizes multiply. Powers, logarithms and angles add.",
    always: "Sizes multiply. Powers, logarithms and angles add.",
  },
  {
    id: "not-asked", habit: "reading", name: "Right number, other question",
    thinking: "What you found is true, and it belongs to this problem. It took some work to get there, so it feels like the answer. But it stands one step before the end, or right beside what was asked.",
    why: [
      "Suppose 3 + 4 i is on the table. 25 is a true number about it: the square of its length. 3 and 4 are true as well: its two parts. Only 5 is the length.",
      "All four numbers belong to the same arrow, so none of them looks wrong. Only the question can tell you which one it wants.",
    ],
    fix: "Finish with a whole sentence, such as \"5 is how long the arrow is\". If your number does not fit into that sentence, one step is missing.",
    always: "Put your number into a sentence that answers the question.",
  },
  {
    id: "factor-for-growth", habit: "change", name: "Took the whole for the extra",
    thinking: "You worked out how large the thing is now, compared with before, and that is a good number to have. It sits very close to the one that was asked: how much has come on top, or gone.",
    why: [
      "A price goes from 100 to 103. The new price is 1.03 times the old one. But nobody would say that it has risen by 103 percent. It has risen by 3.",
      "The 1 in 1.03 is what was there before. Growth is only what stands behind it. If something shrinks to 0.97 of its size, 97 percent is left and 3 percent is gone.",
    ],
    fix: "Take away the 1 when you are asked for the growth. Keep it when you are asked how many times as large.",
    always: "Is it \"how much now\" or \"how much more\"? The difference is the 1.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow by the same amount",
    thinking: "One percent a day, so a hundred percent in a hundred days. Adding up equal amounts is what we do with steps, bricks and hours, and for the first few days it even fits quite well.",
    why: [
      "Lose 1 percent of what you have each day. If you lost the same amount every day, nothing would be left after 100 days. But on day 50 you own much less, so 1 percent of it is much less. After 100 days you still have 37 percent.",
      "Growing works in the same way. 100 days of 1 percent give 2.7 times as much and not 2 times, because the new part grows as well.",
    ],
    fix: "Ask whether each step takes the same amount or the same share. For the same share, multiply again and again.",
    always: "Same share each time: multiply. Same amount each time: add.",
  },
  {
    id: "lost-minus", habit: "direction", name: "Lost a minus sign",
    thinking: "All your pieces were right, and one of them came in with the wrong sign. In these sums a minus hides easily: inside i², in a power, in front of a bracket, or in a word such as \"against\".",
    why: [
      "The i was invented for one purpose: its square is −1. If i² counted as +1, then i would be plain 1 or −1, and there would have been no need to invent anything.",
      "Check it with lengths. (3 i) × (3 i) turns an arrow that points up by one more quarter turn. Then it points to the left, and that is −9. It cannot come back to the right side.",
      "In a power a lost minus costs even more. 2³ × 2⁻² is 8 ÷ 4 = 2. Drop the minus, and you get 2⁵ = 32.",
    ],
    fix: "Write every i² out as (−1) before you add anything up. A minus in front of a bracket belongs to each piece inside, and a minus in a power means divide.",
    always: "Circle every minus before you add up. And i² brings one.",
  },
  {
    id: "pairs-only", habit: "part", name: "Multiplied only some of the pieces",
    thinking: "First with first, second with second: that is how two of these numbers are added, and it looks tidy. So it is natural to multiply them in the same way.",
    why: [
      "Try it with numbers you know. 12 × 13 is (10 + 2) × (10 + 3). First with first is 100, second with second is 6, and that makes 106. But 12 × 13 is 156. The missing 50 is 10 × 3 and 2 × 10.",
      "Think of tiles. A floor that is 10 + 2 wide and 10 + 3 long has four rectangles in it, not two.",
    ],
    fix: "Draw a small table with two rows and two columns, and fill in all four products.",
    always: "Two parts times two parts: count four products.",
  },
  {
    id: "sides-added", habit: "adding", name: "Added across and up",
    thinking: "The arrow goes 3 across and 4 up, so 3 + 4 seems to be how long it is. If you had to walk along the streets of a town, 7 would be right.",
    why: [
      "Look at floor tiles. Go 3 tiles across and 4 up, and stretch a string straight back to the start. It is 5 tiles long. The string takes the short way, the slanted one.",
      "The straight way is always shorter than the two sides together, and always longer than each one alone.",
    ],
    fix: "Across and up stand at a right angle. Square both, add the squares, and take the root.",
    always: "Across and up: square, add, root.",
  },
  {
    id: "i-as-ordinary", habit: "limits", name: "Took i for an ordinary number",
    thinking: "All the old rules go on working with i, so it seems safe to treat it like any other number: as a factor that makes a power large, as something like 1, or as a thing that always brings a minus.",
    why: [
      "The rules are the same, but i is at a different place. It is not on the line of ordinary numbers at all. It stands beside it, one step up. Only its square is on the line, at −1.",
      "So an i in a power does not make anything longer. Take b to the power i s and to the power −i s. They are mirror images, equally long, and their product is b⁰ = 1. Two equal lengths whose product is 1 must both be 1.",
    ],
    fix: "Picture i as an instruction, a quarter turn to the left. Then ask what this instruction does here.",
    always: "i turns. It does not stretch, and it is not −1.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Went the opposite way",
    thinking: "You had the right two things and knew that they belong together. Then you took the step in the other direction: multiplied where you should divide, turned left instead of right, or went forward in time instead of back.",
    why: [
      "Doing and undoing use the same numbers, and that is why they are so easy to swap. A step forward by 3 and a step back by 3 differ only in where you end.",
      "The end tells you. If you double something three times it must be larger afterwards. If you go back three doublings, it must be smaller. One look at the size is enough to see which way you went.",
    ],
    fix: "Before you calculate, say whether the answer must be larger or smaller, or lie to the left or to the right.",
    always: "Say first which way the answer must lie. Then calculate.",
  },
  {
    id: "two-scales", habit: "units", name: "Mixed two scales",
    thinking: "The same angle can be written in degrees or in radians, the same growth as a share or in percent, the same time in seconds or in turns. The number looks equally good on both scales, and nothing in it tells you which one it belongs to.",
    why: [
      "Half a turn is 180 degrees or 3.14 radians. So 2 radians is more than a quarter turn, and 2 degrees is hardly a turn at all. Hold out your arm and look at your thumb: it is about 2 degrees wide.",
      "In the same way 0.03 and 3 percent are the same growth, but \"0.03 percent\" is a hundred times less.",
    ],
    fix: "Write the word behind the number: 2 radians, 30 degrees, 3 percent. In e^(i θ) the angle is always in radians.",
    always: "In e^(i θ), θ is in radians. Check the setting of the calculator.",
  },
  {
    id: "base-left-out", habit: "part", name: "Left out the base",
    thinking: "All attention goes to the power, since that is where the interesting number stands. The base below it looks like a mere name. For the base e that is even true: there the factor is 1, and nobody misses it.",
    why: [
      "Compare 2, e and 10 for the same small power, 0.01. They grow by 0.7, 1.0 and 2.3 percent. So the same power means a different growth for each base.",
      "The factor that tells them apart is the natural logarithm of the base: 0.693 for 2, exactly 1 for e, and 2.3026 for 10. The same factor sets how fast an imaginary power turns.",
    ],
    fix: "Look at the base first. If it is not e, multiply the power by the natural logarithm of the base.",
    always: "Base 10 brings the factor 2.3026. Only for e is it 1.",
  },
  {
    id: "along-the-line", habit: "limits", name: "Looked only along the line",
    thinking: "All your life numbers have stood on a line, with plus on the right and minus on the left. So when you look for a number, you look right and left, and there you either find one or not.",
    why: [
      "Look for a number whose fourth power is 1. On the line there are 1 and −1. But i works as well: i² is −1, and (−1)² is 1. And so does −i. Two of the four are not on the line.",
      "Looking only right and left is like searching a field by walking along one rope. The sheet has every direction.",
    ],
    fix: "Think of an arrow that may point anywhere on the sheet, and ask how far it has to turn.",
    always: "The line is one direction on a whole sheet. Look all around.",
  },
  {
    id: "tool-for-thing", habit: "picture", name: "Took the tool for the thing",
    thinking: "The turning arrow keeps step with the swing so well that the two seem to be one thing. Then whatever is strange about the arrow should be strange about the swing, and a cleverer number should know more about it.",
    why: [
      "Think of a map. It keeps step with the land, and you can plan a whole trip on it. Still nobody expects to find the blue lines of the map drawn on the ground.",
      "Work out the swing in small steps with ordinary numbers only, and you get the same position at every moment, just with far more work. The arrow is our helper. We take its part across at the end.",
    ],
    fix: "Ask what you could measure with a ruler. That is the part across. The rest of the arrow is there to make the sums short.",
    always: "The arrow is the tool. Its part across is the thing.",
  },
  {
    id: "counted-the-posts", habit: "sums", name: "Counted the places, not the steps",
    thinking: "You wrote down the list and counted what stands in it, the starting number too. That is how we count apples. But here the steps between the numbers count.",
    why: [
      "A fence with 6 posts has 5 gaps. The list 1, 2, 4, 8 has four numbers in it, but only three doublings lie between the first and the last.",
      "A quick test is the smallest case. From 1 to 2 there is one doubling, though two numbers stand there.",
    ],
    fix: "Put your finger on the starting number and say \"zero\". Count aloud only when you move on.",
    always: "The start is number zero. Count the moves.",
  },
];

/** The answer in words, for problems where one is chosen, from numbers that could also be typed. */
const chosen = (made: Made, unit = ""): Made => {
  // Three digits that count, or four from a thousand up, and more only for a number that ends by itself. So nobody can tell the right one by its digits.
  const say = (v: number) => `${num(Number.isInteger(v) || Math.abs(round(v, 4) - v) < 1e-9 * Math.abs(v) ? v : round(v, Math.abs(v) >= 1000 ? 4 : 3))}${unit === "°" || unit === "%" || unit === "" ? unit : ` ${unit}`}`;
  return { ...made, typed: undefined, right: { ...made.right, text: say(made.right.value as number) }, wrong: made.wrong.map((w) => ({ ...w, text: say(w.value as number) })) };
};
/** Sometimes typed, sometimes chosen. */
const either = (r: Random, made: Made): Made => (r.chance(0.35) ? chosen(made, made.typed?.unit) : made);

/** Multiplies x by itself, copy by copy. */
const copies = (x: number, n: number): number => { let p = 1; for (let i = 0; i < n; i++) p *= x; return p; };
/** The number that gives `a` when n copies of it are multiplied, found by trying. */
const rootOf = (a: number, n: number): number => solve((x) => copies(x, n) - a, 0, Math.max(1, a) + 1);
/** The power that turns `base` into `a`, found by trying. */
const powerFor = (base: number, a: number): number => solve((s) => Math.pow(base, s) - a, -40, 40);

/** The second part of a complex number: "2 i", "i", "−3 i". */
const im = (b: number): string => (b === 1 ? "i" : b === -1 ? "−i" : `${num(b)} i`);
/** A complex number as the lessons write it: "3 + 2 i". */
const cx = (a: number, b: number): string => (b === 0 ? num(a) : a === 0 ? im(b) : `${num(a)} ${b < 0 ? "−" : "+"} ${im(Math.abs(b))}`);
const inBrackets = (n: number): string => (n < 0 ? `(${num(n)})` : num(n));
/** "− 6 + 5" for the next number in a sum. */
const next = (n: number, digits = 3): string => `${n < 0 ? "−" : "+"} ${num(Math.abs(n), digits)}`;
/** A product found with lengths and angles instead of the four products. */
const byTurning = (a: number, b: number, c: number, d: number): [number, number] => {
  const long = Math.hypot(a, b) * Math.hypot(c, d), angle = Math.atan2(b, a) + Math.atan2(d, c);
  return [round(long * Math.cos(angle), 9) + 0, round(long * Math.sin(angle), 9) + 0].map((x) => (Math.abs(x) < 1e-6 ? 0 : x)) as [number, number];
};
/** Three digits, even where the number would end by itself after five. */
const few = (x: number): string => num(round(x));
const full = (degrees: number): number => ((degrees % 360) + 360) % 360;
const rad = Math.PI / 180;
/** Natural logarithms of the bases that the problems use. */
const BASES = [[2, 0.6931], [3, 1.0986], [5, 1.6094], [10, 2.3026], [20, 2.9957]] as const;
/** Sides of right triangles in whole numbers. */
const SIDES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [9, 12, 15], [12, 9, 15]] as const;

const ROOTS = [[64, 2], [81, 2], [144, 2], [8, 3], [27, 3], [64, 3], [125, 3], [216, 3], [1000, 3], [16, 4], [81, 4], [256, 4], [625, 4], [32, 5], [243, 5], [64, 6]] as const;
/** Numbers whose power p/q is a whole number. */
const TIDY = [[8, 2, 3], [27, 2, 3], [64, 2, 3], [125, 2, 3], [1000, 2, 3], [16, 3, 4], [81, 3, 4], [32, 3, 5], [32, 2, 5], [64, 5, 6], [4, 3, 2], [9, 3, 2], [25, 3, 2], [16, 5, 4], [8, 4, 3], [16, 3, 2], [32, 4, 5], [36, 3, 2]] as const;
const ROOT = ["", "", "square", "third", "fourth", "fifth", "sixth"];
const row = (x: number, n: number): string => Array(n).fill(x).join(" × ");

const rules: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [thing, unit, step, base] = r.pick([["The green patch of duckweed on a pond covers", "square meters", "week", 2], ["A yeast culture in a warm bowl holds", "million cells", "hour", 2], ["A new video has been watched", "times", "day", 3], ["A jar of pond water holds", "thousand tiny algae", "day", 2], ["A chain letter has reached", "people", "week", 4]] as const);
      const n = r.int(2, base === 2 ? 5 : 3), k = r.pick(base === 2 ? [3, 5, 10, 15, 25] : [5, 10, 20, 50]), f = copies(base, n), now = k * f;
      return {
        question: `${thing} ${num(now)} ${unit} now. The rule ${num(now)} × ${base}^t gives the number at any time, where t counts ${step}s from now. What was it ${n} ${step}s ago, at t = −${n}?`,
        right: { value: k, why: `${base}${raised(-n)} is 1/${f}, and ${num(now)} ÷ ${f} = ${k}.` },
        wrong: [
          { value: now * f, why: `That is the number ${n} ${step}s from now. The minus takes you back, so it must be smaller.`, mistake: "wrong-way", work: [`${num(now)} × ${f} = ${num(now * f)}`] },
          { value: now / (base * n), why: `You divided by ${base} × ${n}. Each ${step} back divides by ${base}, one after the other.`, mistake: "power-as-factor", work: [`${num(now)} ÷ ${base * n} = ${num(now / (base * n))}`] },
          { value: -now * f, why: "The minus in the power does not make the answer negative. It makes you divide.", mistake: "power-as-count", work: [`${base}${raised(n)} = ${f}, with the minus −${f}`, `${num(now)} × (−${f}) = ${num(-now * f)}`] },
          { value: now / copies(base, n - 1), why: `That is one ${step} too few. Now is t = 0, and the first step back leads to t = −1.`, mistake: "counted-the-posts", work: [`${num(now)} ÷ ${copies(base, n - 1)} = ${num(now / copies(base, n - 1))}`] },
        ],
        typed: { unit: unit === "times" ? "" : unit, hint: `Each step back in time divides by ${base}.` },
        solution: [`At t = −${n} the rule says ${num(now)} × ${base}${raised(-n)}.`, `${base}${raised(n)} × ${base}${raised(-n)} must be ${base}⁰, which is 1. So ${base}${raised(-n)} is 1/${f}.`, `${num(now)} ÷ ${f} = ${k}.`],
        sense: `Go forward again from ${k} and multiply by ${base}, ${n} times. You are back at ${num(now)}.`,
        proof: () => { let x = now; for (let i = 0; i < n; i++) x /= base; return x; },
      };
    }
    if (kind === 1) {
      const [a, n] = r.pick(ROOTS), root = Math.round(rootOf(a, n));
      return {
        question: `What number is ${num(a)}^(1/${n})?`,
        right: { value: root, why: `${n} copies of it, multiplied together, must give ${num(a)}. And ${row(root, n)} = ${num(a)}.` },
        wrong: [
          { value: a / n, why: `You divided by ${n}. But ${n} copies must give ${num(a)} when they are multiplied, not when they are added.`, mistake: "power-as-factor", work: [`${num(a)} ÷ ${n} = ${num(a / n)}`] },
          ...(n > 2 ? [{ value: Math.sqrt(a), why: `That is the square root, the power 1/2. Here you need ${n} copies, not 2.`, mistake: "not-asked", work: [`√${num(a)} = ${num(Math.sqrt(a))}`] }] : []),
          { value: a * n, why: "You multiplied. The answer must be a number that grows to the given one when copies of it are multiplied.", mistake: "power-as-factor", work: [`${num(a)} × ${n} = ${num(a * n)}`] },
        ],
        typed: { unit: "", hint: `Which number gives ${num(a)} when ${n} copies of it are multiplied?` },
        solution: [`Multiply ${n} copies of ${num(a)}^(1/${n}). The powers add up to 1, so you get ${num(a)}.`, `So it is the ${ROOT[n]} root of ${num(a)}: ${root}, because ${row(root, n)} = ${num(a)}.`],
        sense: `A power between 0 and 1 always lands between 1 and the number itself, here between 1 and ${num(a)}.`,
        proof: () => rootOf(a, n),
      };
    }
    const a = r.pick([4, 6, 7, 8, 9, 12, 25, 60]), k = r.pick([2, 3, 5, 8, 10, 15]);
    return {
      question: `What is ${k} × ${a}⁰?`,
      right: { value: k, why: `${a}⁰ is 1, so ${k} × 1 = ${k}.` },
      wrong: [
        { value: k * a, why: `You used ${a}⁰ as ${a}. But ${a} is ${a}¹. One step lower stands 1.`, mistake: "power-as-count", work: [`${k} × ${a} = ${k * a}`] },
        { value: 0, why: `You used ${a}⁰ as 0. Then ${a}² × ${a}⁰ would be 0, though the rule says that it is ${a}².`, mistake: "power-as-count", work: [`${k} × 0 = 0`] },
        { value: k + a, why: `You added instead of multiplying, and you used ${a}⁰ as ${a}.`, mistake: "add-or-multiply", work: [`${k} + ${a} = ${k + a}`] },
      ],
      typed: { unit: "", hint: "Which number leaves everything as it is when you multiply by it?" },
      solution: [`${a}² × ${a}⁰ has to be ${a}², because 2 + 0 = 2.`, `Only multiplying by 1 leaves a number as it was. So ${a}⁰ = 1, and ${k} × 1 = ${k}.`],
      sense: `The same is true for every base except zero: 2⁰, ${a}⁰ and 1,000⁰ are all 1.`,
      proof: () => { let one = copies(a, 5); for (let i = 0; i < 5; i++) one /= a; return k * one; },
    };
  }
  if (level === 2) {
    if (r.chance(0.45)) {
      const a = r.pick([2, 3, 5]), b = r.int(2, a === 2 ? 7 : 5), c = -r.int(1, a === 2 ? 6 : 4), sum = b + c, value = Math.pow(a, sum);
      if (sum === 0 || Math.abs(sum) > 4) return null;
      return either(r, {
        question: `What is ${a}${raised(b)} × ${a}${raised(c)}?`,
        right: { value, why: `When you multiply, the powers add: ${b} ${next(c)} = ${num(sum)}, and ${a}${raised(sum)} = ${num(value)}.` },
        wrong: [
          { value: Math.pow(a, b - c), why: `You dropped the minus. But ${a}${raised(c)} divides, it does not multiply.`, mistake: "lost-minus", work: [`${b} + ${-c} = ${b - c}`, `${a}${raised(b - c)} = ${num(Math.pow(a, b - c))}`] },
          { value: Math.pow(a, b * c), why: "You multiplied the powers. That belongs to a power of a power. Here the powers add.", mistake: "add-or-multiply", work: [`${b} × (${num(c)}) = ${num(b * c)}`, `${a}${raised(b * c)} = ${num(Math.pow(a, b * c))}`] },
          { value: a * sum, why: `The powers do add up to ${num(sum)}. But a power is not a factor.`, mistake: "power-as-factor", work: [`${a} × ${inBrackets(sum)} = ${num(a * sum)}`] },
        ],
        typed: { unit: "", hint: "When you multiply, the powers add. Mind the minus." },
        solution: [`${a}${raised(b)} holds ${b} factors of ${a}. ${a}${raised(c)} divides by ${a}${-c === 1 ? " once" : `, and that ${-c} times`}.`, `The rule says the same: ${b} ${next(c)} = ${num(sum)}.`, `So the product is ${a}${raised(sum)} = ${num(value)}.`],
        sense: value > 1 ? "More factors than divisions, so the answer is above 1." : "More divisions than factors, so the answer is below 1, and still above 0.",
        proof: () => { let x = 1; for (let i = 0; i < b; i++) x *= a; for (let i = 0; i < -c; i++) x /= a; return x; },
      });
    }
    const [a, p, q] = r.pick(TIDY), minus = r.chance(0.4), root = Math.round(rootOf(a, q)), up = copies(root, p), value = minus ? 1 / up : up, power = `${minus ? "−" : ""}${p}/${q}`;
    return either(r, {
      question: `What number is ${num(a)}^(${power})?`,
      right: { value, why: `The ${ROOT[q]} root of ${num(a)} is ${root}, and ${root}${raised(p)} = ${num(up)}.${minus ? ` The minus turns it into 1/${num(up)}.` : ""}` },
      wrong: [
        ...(minus ? [{ value: -up, why: "The minus in the power does not make the answer negative. It makes you divide.", mistake: "power-as-count", work: [`${num(a)}^(${p}/${q}) = ${num(up)}, with the minus −${num(up)}`] }] : []),
        { value: ((minus ? -1 : 1) * a * p) / q, why: `You multiplied by ${p}/${q}. The fraction stands in the power, so it asks for a root and for copies.`, mistake: "power-as-factor", work: [`${num(a)} × ${p}/${q} = ${num((a * p) / q)}${minus ? ", with the minus" : ""}`] },
        { value: root, why: `That is ${num(a)}^(1/${q}). It takes ${p} copies of it${minus ? ", and the minus means dividing" : ""}.`, mistake: "not-asked", work: [`The ${ROOT[q]} root of ${num(a)} is ${root}.`] },
        { value: Math.pow(a, (minus ? -q : q) / p), why: `The fraction is upside down. The lower number, ${q}, is the root.`, mistake: "wrong-way", work: [`${num(a)}^(${minus ? "−" : ""}${q}/${p}) = ${num(Math.pow(a, (minus ? -q : q) / p), 4)}`] },
      ],
      typed: { unit: "", hint: `The lower number of the fraction asks for a root, the upper one for copies of it.${minus ? " You may type a fraction such as 1/7." : ""}` },
      solution: [`${num(a)}^(1/${q}) is the number that gives ${num(a)} when ${q} copies of it are multiplied: ${root}.`, `${p}/${q} is ${p} times 1/${q}, so take ${p} copies: ${row(root, p)} = ${num(up)}.`, minus ? `The minus in the power means 1 divided by that: 1/${num(up)} = ${num(value)}.` : "You may also take the copies first and the root afterwards. The result is the same, but the numbers on the way are larger."],
      sense: minus ? "Any number above 1 with a minus in the power lands between 0 and 1." : p > q ? `The power is more than 1, so the answer is more than ${num(a)}.` : `The power is less than 1, so the answer lies between 1 and ${num(a)}.`,
      proof: () => { const x = rootOf(copies(a, p), q); return minus ? 1 / x : x; },
    });
  }
  if (r.chance(0.35)) {
    const [big, small, R, root] = r.pick([["a 64 kg sheep", "a 4 kg cat", 16, 2], ["a 405 kg horse", "a 5 kg cat", 81, 3], ["a 512 kg horse", "a 2 kg rabbit", 256, 4], ["a 500 kg cow", "a 0.8 kg guinea pig", 625, 5], ["a 3,000 kg elephant", "a 0.3 kg rat", 10000, 10], ["a 160 kg pony", "a 10 kg dog", 16, 2], ["a 243 kg lion", "a 3 kg fox", 81, 3], ["a 5.12 kg fox", "a 0.02 kg mouse", 256, 4], ["a 25 kg beaver", "a 0.04 kg vole", 625, 5]] as const);
    const each = r.chance(0.5), total = root ** 3, value = each ? root : total;
    return either(r, {
      question: `How much food an animal at rest needs goes about as M^(3/4), where M is its mass. ${capital(big)} has ${num(R)} times the mass of ${small}. ${each ? "For each kilogram of its body, how many times as much food does the small animal need?" : "How many times as much food does the large animal need?"}`,
      right: { value, why: `The fourth root of ${num(R)} is ${root}, and ${root}³ = ${num(total)}.${each ? ` So ${num(R)} times the kilograms share ${num(total)} times the food. Each gets 1/${root} of what a kilogram of the small animal gets.` : ""}` },
      wrong: [
        ...(each ? [{ value: total, why: `${num(total)} is how many times as much the whole large animal needs. The question is about one kilogram.`, mistake: "not-asked", work: [`${num(R)}^(3/4) = ${num(total)}`] }] : [{ value: root, why: `${root} is the fourth root of ${num(R)}. You still need three copies of it.`, mistake: "not-asked", work: [`${num(R)}^(1/4) = ${root}`] }]),
        ...(each ? [] : [{ value: R, why: "You let the food go evenly with the mass. The power is less than 1, so it grows more slowly.", mistake: "grows-evenly", work: [`${num(R)} times the mass, ${num(R)} times the food`] }]),
        { value: (R * 3) / 4, why: "The 3/4 stands in the power. It asks for a root and for three copies of it.", mistake: "power-as-factor", work: [`${num(R)} × 3/4 = ${num((R * 3) / 4)}`] },
        { value: 1 / root, why: each ? `That is what a kilogram of the large animal needs, compared with one of the small animal. It was asked the other way around.` : `You divided by the ${num(R)}. That gives the food for each kilogram, but the question is about the whole animal.`, mistake: each ? "wrong-way" : "not-asked", work: [`${num(total)} ÷ ${num(R)} = ${num(1 / root)}`] },
      ],
      typed: { unit: "times", hint: each ? "First compare the food of the whole animals. Then share it among the kilograms." : "The 4 below asks for a fourth root, the 3 above for three copies of it." },
      solution: [`The masses differ by a factor of ${num(R)}, so the food differs by ${num(R)}^(3/4).`, `The fourth root of ${num(R)} is ${root}, and three copies of it give ${row(root, 3)} = ${num(total)}.`, each ? `This food is for ${num(R)} times as many kilograms. A kilogram of the large animal gets ${num(total)} ÷ ${num(R)} = 1/${root} of what a kilogram of the small one needs. So the small one needs ${root} times as much for each.` : `So it needs ${num(total)} times as much food, for ${num(R)} times the mass.`, ...(each ? ["The rule for powers says it in one line: M^(3/4) ÷ M¹ = M^(−1/4)."] : [])],
      sense: "That is why a mouse eats all day long, while a large animal can take its time between meals.",
      proof: () => { const s = powerFor(2, R); return each ? Math.pow(2, s - 0.75 * s) : Math.pow(2, 0.75 * s); },
    });
  }
  // Something is known after one time, and wanted after another one.
  const [story, late, left, unit, step, n, G, start] = r.pick([
    ["A flask holds 500 germs. They multiply at a steady pace", "How many germs are there", "there are", "germs", "hours", 6, 8, 500], ["A colony of 300 algae grows at a steady pace", "How many algae are there", "there are", "algae", "days", 8, 25, 300],
    ["Of 100 parts of sunlight that enter a murky lake, every meter of water takes away the same share", "How many of the 100 parts are left", "what is left is", "parts", "meters", 4, 1 / 16, 100], ["A radioactive sample gives 800 clicks a minute, and loses the same share every hour", "How many clicks a minute does it give", "it gives", "clicks a minute", "hours", 6, 1 / 8, 800],
    ["A medicine loses the same share of its strength every month", "How many percent of its strength are left", "what is left is", "%", "months", 6, 0.64, 100], ["A town of 4,000 people grows by the same share every year", "How many people live there", "there are", "people", "years", 20, 2.25, 4000], ["A painting is worth 3,000 euros, and gains the same share every year", "How many euros is it worth", "it is worth", "euros", "years", 10, 4, 3000],
  ] as const);
  const k = Math.round(n * r.pick([0.5, 0.75, 1.25, 1.5, 2, 2.5]));
  if (k === n || k < 2) return null;
  const f = Math.pow(G, k / n), value = start * f, end = start * G, name = G < 0.5 ? `(1/${Math.round(1 / G)})` : num(G), bare = name.replace(/[()]/g, ""), even = start + ((end - start) * k) / n;
  return either(r, {
    question: `${story}. After ${n} ${step} ${left} ${num(end)}${unit === "%" ? " percent" : ""}. ${late} after ${k} ${step}?`,
    right: { value, why: `In ${n} ${step} the factor is ${bare}. So in ${k} it is ${name}^(${k}/${n}) = ${num(f, 4)}, and ${num(start)} × ${num(f, 4)} = ${num(value, 4)}.` },
    wrong: [
      { value: even, why: "You let it change by the same amount in every step. It changes by the same share, so the amounts differ.", mistake: "grows-evenly", work: [`${num(end)} − ${num(start)} = ${num(end - start)} in ${n} ${step}`, `${num(start)} ${next(even - start, 4)} = ${num(even, 4)}`] },
      { value: (end * k) / n, why: `You multiplied the later number by ${k}/${n}. That fraction belongs in the power of the factor.`, mistake: "power-as-factor", work: [`${num(end)} × ${k}/${n} = ${num((end * k) / n, 4)}`] },
      { value: start * Math.pow(G, n / k), why: `The fraction in the power is upside down. ${k} ${step} are ${k}/${n} of ${n}.`, mistake: "wrong-way", work: [`${name}^(${n}/${k}) = ${num(Math.pow(G, n / k), 4)}`, `times ${num(start)} is about ${num(start * Math.pow(G, n / k), 4)}`] },
    ].filter((w) => w.value > 0),
    typed: { unit, hint: `The same factor is used in every step. After ${n} steps it has become ${bare}. What is it after ${k}?` },
    solution: [`In ${n} ${step} the number changes by the factor ${num(end)} ÷ ${num(start)} = ${bare}.`, `Every step has the same factor f, so f${raised(n)} = ${bare}, and f = ${name}^(1/${n}).`, `${k === 1 ? "One step has" : `${k} steps have`} the factor ${name}^(${k}/${n}) = ${num(f, 4)}.`, `${num(start)} × ${num(f, 4)} = ${num(value, 4)}.`],
    sense: k > n ? `It is ${G > 1 ? "more" : "less"} than the ${num(end)} after ${n} ${step}, as it must be later on.` : `It lies between ${num(start)} and ${num(end)}, as it must.`,
    proof: () => { const one = solve((x) => Math.log(copies(x, n)) - Math.log(G), 1e-6, 100); return start * copies(one, k); },
  });
};

/** 0.3010 with all four places, as a table prints it. */
const log4 = (x: number): string => Math.log10(x).toFixed(4).replace("-", "−");
const logs: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    const [b, most] = r.pick([[2, 8], [2, 8], [3, 5], [4, 4], [5, 4], [10, 7]] as const), n = r.int(2, most), N = copies(b, n);
    /** All the zeros of a million: "10⁶" would give the answer away. */
    const whole = (x: number) => x.toLocaleString("en-US");
    const tales = b === 2 ? [
      `${N} players start a tournament. After every round half of them are out. How many rounds does it take to find the winner?`, `You fold a sheet of paper in half again and again. How many folds give ${N} layers?`,
      `A friend thinks of one of ${N} cards, and each question you ask leaves half of the cards. How many questions do you need?`, `One cell divides, then both halves divide, and so on. After how many divisions are there ${N} cells?`,
    ] : b === 10 ? [`Each step on a scale means ten times as much. How many steps up is a sound with ${whole(N)} times the power?`] : [`One person tells some news to ${b} others, each of them tells ${b} new people, and so on. In which round do ${whole(N)} people hear it?`];
    const tale = r.chance(0.6) && N > 4;
    return {
      question: tale ? r.pick(tales) : r.pick([`What is the logarithm of ${whole(N)} to the base ${b}?`, `${b} to what power gives ${whole(N)}?`]),
      right: { value: n, why: `${row(b, n)} = ${whole(N)}. That is ${n} times the factor ${b}, so ${b}${raised(n)} = ${whole(N)}.` },
      wrong: [
        { value: N / b, why: `You divided once by ${b}. The question is how often you can do that until only 1 is left.`, mistake: "power-as-factor", work: [`${whole(N)} ÷ ${b} = ${whole(N / b)}`] },
        { value: n + 1, why: `You counted the 1 at the start as well. From 1 to ${whole(N)} there are ${n} steps.`, mistake: "counted-the-posts", work: [`1, ${Array.from({ length: Math.min(n, 4) }, (_, i) => whole(copies(b, i + 1))).join(", ")}${n > 4 ? " and so on" : ""}: ${n + 1} numbers`] },
        ...(b !== 10 && !tale ? [{ value: Math.log10(N), why: `That is what the log key of a calculator gives. It answers for the base 10, and here the base is ${b}.`, mistake: "base-left-out", work: [`10 to the power ${num(Math.log10(N))} is ${whole(N)}`] }] : []),
        { value: N * b, why: `You went one step on from ${whole(N)}. The question is how many such steps lead from 1 to ${whole(N)}.`, mistake: "wrong-way", work: [`${whole(N)} × ${b} = ${whole(N * b)}`] },
      ],
      typed: { unit: "", hint: `Start at 1 and multiply by ${b} until you reach ${whole(N)}. Count the multiplications.` },
      solution: [tale ? `Every step brings a factor of ${b}. So the question is: ${b} to what power is ${whole(N)}? That power is the logarithm to the base ${b}.` : `A logarithm is only a power: the one that turns ${b} into ${whole(N)}.`, `Start at 1 and multiply by ${b} until you arrive: ${row(b, n)} = ${whole(N)}.`, `That took ${n} multiplications, so the answer is ${n}.`],
      sense: `A logarithm is small even when the number is large. ${b === 10 ? "To the base 10 it is the number of zeros." : `One more step would already give ${whole(N * b)}.`}`,
      proof: () => { let x = N, steps = 0; while (x > 1) { x /= b; steps++; } return steps; },
    };
  }
  if (level === 2) {
    if (r.chance(0.6)) {
      const A = r.int(12, 98) / 10, B = r.int(12, 98) / r.pick([1, 10]), split = r.chance(0.4), la = Number(Math.log10(A).toFixed(4)), lb = Number(Math.log10(B).toFixed(4)), value = split ? lb - la : la + lb;
      if (Math.abs(value) < 0.1 || B / A < 1.2) return null;
      const who = r.pick(["A navigator in 1750", "An engineer in 1930", "An astronomer in 1630", "A land surveyor in 1820"]);
      return either(r, {
        question: `${who} wants to work out ${split ? `${num(B)} ÷ ${num(A)}` : `${num(A)} × ${num(B)}`}. The table of logarithms to the base 10 says ${log4(A)} for ${num(A)}, and ${log4(B)} for ${num(B)}. What is the logarithm of the answer?`,
        right: { value, why: split ? `Dividing takes one power away from the other: ${log4(B)} − ${log4(A)} = ${value.toFixed(4)}.` : `When numbers multiply, their powers of ten add: ${log4(A)} + ${log4(B)} = ${value.toFixed(4)}.` },
        wrong: [
          { value: split ? lb / la : la * lb, why: `You ${split ? "divided" : "multiplied"} the logarithms. They are powers, and powers ${split ? "are taken away" : "add"} when the numbers ${split ? "are divided" : "multiply"}.`, mistake: "add-or-multiply", work: [`${log4(split ? B : A)} ${split ? "÷" : "×"} ${log4(split ? A : B)} = ${num(split ? lb / la : la * lb)}`] },
          { value: split ? la + lb : Math.abs(la - lb), why: split ? "Adding belongs to multiplying. Dividing goes the other way." : "Taking away belongs to dividing. For a product you add.", mistake: "wrong-way", work: [split ? `${log4(B)} + ${log4(A)} = ${num(la + lb, 4)}` : `${log4(Math.max(A, B))} − ${log4(Math.min(A, B))} = ${num(Math.abs(la - lb), 4)}`] },
          { value: split ? B / A : A * B, why: "That is the answer itself. Its logarithm was asked, the power of ten that gives it.", mistake: "not-asked", work: [split ? `${num(B)} ÷ ${num(A)} = ${num(B / A)}` : `${num(A)} × ${num(B)} = ${num(A * B)}`] },
        ],
        typed: { unit: "", hint: `A logarithm is a power. What happens to the powers when two numbers are ${split ? "divided" : "multiplied"}?` },
        solution: [`${num(A)} is 10 to the power ${log4(A)}, and ${num(B)} is 10 to the power ${log4(B)}.`, split ? "Dividing takes the powers away from each other." : "Multiply them, and the powers add.", split ? `${log4(B)} − ${log4(A)} = ${value.toFixed(4)}.` : `${log4(A)} + ${log4(B)} = ${value.toFixed(4)}.`],
        sense: `Looked up backward, ${value.toFixed(4)} gives ${num(10 ** value)}. A rough guess fits: ${split ? `${num(round(B, 1))} ÷ ${num(round(A, 1))}` : `${num(round(A, 1))} × ${num(round(B, 1))}`} is ${num(split ? round(B, 1) / round(A, 1) : round(A, 1) * round(B, 1), 2)}.`,
        proof: () => Math.log10(split ? B / A : A * B),
      });
    }
    const twos = r.int(0, 5), threes = r.int(0, 3), N = copies(2, twos) * copies(3, threes), value = twos * 0.301 + threes * 0.4771;
    if (twos + threes < 2 || twos + threes > 6) return null;
    const pieces = [...Array(twos).fill("0.3010"), ...Array(threes).fill("0.4771")], parts = [twos ? `${twos} × 0.3010` : "", threes ? `${threes} × 0.4771` : ""].filter(Boolean).join(" + "), apart = [...Array(twos).fill(2), ...Array(threes).fill(3)].join(" × ");
    const product = Math.pow(0.301, twos) * Math.pow(0.4771, threes);
    return either(r, {
      question: `To the base 10, the logarithm of 2 is 0.3010 and the logarithm of 3 is 0.4771. What is the logarithm of ${N}?`,
      right: { value, why: `${N} = ${apart}, so its logarithm is ${parts} = ${num(value, 4)}.` },
      wrong: [
        { value: product, why: "You multiplied the logarithms as well. When numbers multiply, their logarithms add.", mistake: "add-or-multiply", work: [`${pieces.join(" × ")} = ${num(product)}`] },
        ...(N > 10 && N < 20 ? [{ value: 1 + Math.log10(N - 10), why: `${N} is 10 + ${N - 10}, but logarithms do not add for a sum. This is the logarithm of 10 × ${N - 10}, which is ${10 * (N - 10)}.`, mistake: "add-or-multiply", work: [`1 + ${num(Math.log10(N - 10), 4)} = ${num(1 + Math.log10(N - 10), 4)}`] }] : []),
        ...(twos && threes ? [{ value: 0.7781, why: `You counted the 2 and the 3 once each. That gives the logarithm of 6.`, mistake: "not-asked", work: ["0.3010 + 0.4771 = 0.7781"] }] : []),
        { value: N / 10, why: "A logarithm does not grow evenly with the number. It counts factors.", mistake: "grows-evenly", work: [`10 has the logarithm 1, so ${N} should have ${num(N / 10)}`] },
      ],
      typed: { unit: "", hint: `Write ${N} as a product of 2s and 3s. Each factor brings its logarithm along.` },
      solution: [`Take the number apart: ${N} = ${apart}.`, "Each factor is a power of ten, and when the factors multiply, these powers add.", `${parts} = ${num(value, 4)}.`],
      sense: N > 100 ? `${N} lies between 100 and 1,000, so its logarithm must lie between 2 and 3.` : N > 10 ? `${N} lies between 10 and 100, so its logarithm must lie between 1 and 2.` : `${N} is less than 10, so its logarithm must be less than 1.`,
      proof: () => powerFor(10, N),
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const k = r.pick([3, 4, 5, 6, 8, 12, 15, 20, 25, 30, 40, 50, 60, 80]), thing = r.pick(["violins", "motorcycles", "vacuum cleaners", "sewing machines", "singing children", "barking dogs"]), value = 10 * Math.log10(k);
    return {
      question: `A sound level in decibels is 10 times the logarithm, to the base 10, of the sound's power. One of ${k} equally loud ${thing} is heard alone. Then all ${k} are heard at once, with ${k} times the power. By how many decibels does the level rise?`,
      right: { value, why: `${k} times the power adds the logarithm of ${k}, which is ${num(Math.log10(k), 4)}. Ten times that is ${num(value, 4)} decibels.` },
      wrong: [
        { value: 10 * k, why: `You let the level grow with the number of ${thing}. The factor ${k} goes into the logarithm first.`, mistake: "grows-evenly", work: [`10 × ${k} = ${10 * k}`] },
        { value: Math.log10(k), why: `That is the logarithm of ${k}. The level in decibels is 10 times it.`, mistake: "not-asked", work: [`logarithm of ${k}: ${num(Math.log10(k), 4)}`] },
        { value: k, why: "One decibel for each would be right if decibels counted things. They count factors of ten.", mistake: "grows-evenly", work: [`${k} times as many, ${k} decibels more`] },
      ],
      typed: { unit: "decibels", hint: `The power is multiplied by ${k}. What does that do to its logarithm?` },
      solution: [`Call the power of one P. The level rises from 10 log P to 10 log(${k} P).`, `Numbers multiply, so logarithms add: log(${k} P) = log P + log ${k}.`, `The rise is 10 × log ${k} = 10 × ${num(Math.log10(k), 4)} = ${num(value, 4)} decibels, whatever P is.`],
      sense: `Two of them would give only 3 decibels more, and ten of them 10. That is why a full choir is not painfully louder than one singer.`,
      proof: () => 10 * powerFor(10, k),
    };
  }
  if (kind === 1) {
    const G = r.pick([50, 100, 200, 500, 1000, 5000, 10000, 1e5, 1e6]), half = r.chance(0.5), value = Math.log10(G) / 0.301, name = r.pick(["iodine-131", "cobalt-60", "cesium-137", "tritium"]);
    return {
      question: half ? `A sample of ${name} loses half of its radioactivity in every half-life. How many half-lives does it take until 1/${num(G)} is left? Give the number with a decimal. The logarithm of 2 to the base 10 is 0.3010.` : `A sheet of paper gets twice as thick with every fold. How many folds would make it ${num(G)} times as thick, if that could be done? Give the number with a decimal. The logarithm of 2 to the base 10 is 0.3010.`,
      right: { value, why: `The logarithm of ${num(G)} is ${num(Math.log10(G), 4)}. Each factor of 2 takes up 0.3010 of it, and ${num(Math.log10(G), 4)} ÷ 0.3010 = ${num(value, 4)}.` },
      wrong: [
        { value: G / 2, why: `You divided by 2 once. Each ${half ? "half-life" : "fold"} is a new factor of 2.`, mistake: "power-as-factor", work: [`${num(G)} ÷ 2 = ${num(G / 2)}`] },
        { value: Math.log10(G), why: "That is how many factors of ten there are. The question is about factors of 2.", mistake: "base-left-out", work: [`logarithm of ${num(G)}: ${num(Math.log10(G), 4)}`] },
        { value: Math.log10(G) * 0.301, why: "You multiplied by 0.3010. But the smaller the factor, the more steps are needed, so divide.", mistake: "wrong-way", work: [`${num(Math.log10(G), 4)} × 0.3010 = ${num(Math.log10(G) * 0.301, 4)}`] },
        { value: Math.log10(G) - 0.301, why: "Taking 0.3010 away once removes one factor of 2. How often can you do it?", mistake: "add-or-multiply", work: [`${num(Math.log10(G), 4)} − 0.3010 = ${num(Math.log10(G) - 0.301, 4)}`] },
      ],
      typed: { unit: half ? "half-lives" : "folds", hint: `n factors of 2 have the logarithm n × 0.3010. That has to be the logarithm of ${num(G)}.` },
      solution: [`After n steps the factor is 2ⁿ, and it has to be ${num(G)}.`, `Take the logarithm of both sides. n equal factors give n equal logarithms: n × 0.3010 = ${num(Math.log10(G), 4)}.`, `n = ${num(Math.log10(G), 4)} ÷ 0.3010 = ${num(value, 4)}.`],
      sense: `Ten steps give 2¹⁰ = 1,024, about a thousand. So ${num(G)} needs ${G < 900 ? "fewer than ten" : G < 1100 ? "about ten" : "more than ten"}.`,
      proof: () => powerFor(2, G),
    };
  }
  const ROOT10 = [[2, 3.1623], [4, 1.7783], [8, 1.3335], [16, 1.1548], [32, 1.0746]] as const, used = ROOT10.filter(() => r.chance(0.55)), x = used.reduce((p, [, f]) => p * f, 1), value = used.reduce((p, [d]) => p + 1 / d, 0);
  if (used.length < 2 || used.length > 4) return null;
  return {
    question: `The first roots of 10 are 3.1623, 1.7783, 1.3335, 1.1548 and 1.0746. They are 10 to the powers 1/2, 1/4, 1/8, 1/16 and 1/32. You divide ${num(x, 4)} by ${used.map(([, f]) => f).join(", then by ")}, and 1 is left. What is the logarithm of ${num(x, 4)} to the base 10?`,
    right: { value, why: `The number is a product of these pieces, so their powers add: ${used.map(([d]) => `1/${d}`).join(" + ")} = ${num(value, 5)}.` },
    wrong: [
      { value: used.reduce((p, [d]) => p / d, 1), why: "You multiplied the powers. The pieces multiply, and so their powers add.", mistake: "add-or-multiply", work: [`${used.map(([d]) => `1/${d}`).join(" × ")} = ${num(used.reduce((p, [d]) => p / d, 1))}`] },
      { value: 1 / used[used.length - 1][0], why: "That is only the last piece. All the pieces you divided by belong to the number.", mistake: "not-asked", work: [`the last power is 1/${used[used.length - 1][0]}`] },
      { value: used.reduce((p, [, f]) => p + f, 0), why: "You added the pieces themselves. The logarithm is the sum of their powers.", mistake: "add-or-multiply", work: [`${used.map(([, f]) => f).join(" + ")} = ${num(used.reduce((p, [, f]) => p + f, 0))}`] },
    ],
    typed: { unit: "", hint: "The number is the product of all the pieces you divided by. What happens to their powers?" },
    solution: [`If nothing but 1 is left, the number is ${used.map(([, f]) => f).join(" × ")}.`, `As powers of ten the pieces have the powers ${used.map(([d]) => `1/${d}`).join(", ")}.`, `When numbers multiply, the powers add: ${used.map(([d]) => num(1 / d, 5)).join(" + ")} = ${num(value, 5)}.`],
    sense: "This is how the first tables were made. A logarithm between 0 and 1 belongs to a number between 1 and 10, and that fits.",
    proof: () => powerFor(10, x),
  };
};

const growth: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    const s = r.pick([0.01, 0.015, 0.02, 0.025, 0.03, 0.035, 0.04, 0.045, 0.05]), up = r.chance(0.5);
    const [thing, time] = up ? r.pick([["The money in a savings account", "a year"], ["The number of people in a city", "a year"], ["The height of a young tree", "a month"], ["The number of cells in a culture", "15 minutes"], ["The area of a patch of moss", "a month"]] as const)
      : r.pick([["The pressure in a bicycle tire", "a week"], ["The light of a lamp", "its way through a window pane"], ["The warmth of a cup of tea, above that of the room,", "a minute"], ["The pressure of the air", "a climb up a hill"], ["The charge on a rubbed balloon", "a minute"]] as const);
    const value = up ? (Math.exp(s) - 1) * 100 : (1 - Math.exp(-s)) * 100, factor = up ? 1 + s : 1 - s, way = up ? "grown" : "shrunk";
    return {
      question: `${thing} is multiplied by e^${up ? "" : "(−"}${s}${up ? "" : ")"} in ${time}. By about how many percent has it ${way}?`.replace(" in its way", " on its way").replace("in a climb", "on a climb"),
      right: { value, why: `For a small power s, e^s is nearly 1 + s. Here that is ${num(factor)}, so it has ${way} by about ${num(s * 100)} percent.` },
      wrong: [
        { value: factor * 100, why: `It is now ${num(factor * 100)} percent of what it was. ${up ? "The 100 were there before. Only the rest has come on top." : "What has gone is the rest up to 100."}`, mistake: "factor-for-growth", work: [`1 ${up ? "+" : "−"} ${s} = ${num(factor)}, which is ${num(factor * 100)} percent`] },
        { value: factor, why: `${num(factor)} is the factor. Take the 1 away and turn the rest into percent.`, mistake: "factor-for-growth", work: [`1 ${up ? "+" : "−"} ${s} = ${num(factor)}`] },
        { value: s, why: `${s} is a share. In percent that is ${num(s * 100)}.`, mistake: "two-scales", work: [`a share of ${s}, written as percent`] },
      ],
      typed: { unit: "%", hint: "For a small s, e^s is close to 1 + s. The 1 is what was there before." },
      solution: [`For a small power s, e^s is very nearly 1 + s. So the factor is about 1 ${up ? "+" : "−"} ${s} = ${num(factor)}.`, `The 1 is what was there before. The change is ${s} of it, and that is ${num(s * 100)} percent.`, `(With all digits it is ${num(value)} percent. The short cut is good enough.)`],
      sense: `${up ? "A little more" : "A little less"} than ${num(s * 100)} percent in truth, because ${up ? "the new part grows as well" : "each bit is taken from something already smaller"}.`,
      proof: () => { const tiny = s / 1e5; let x = 1; for (let i = 0; i < 1e5; i++) x += up ? tiny * x : -tiny * x; return Math.abs(x - 1) * 100; },
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const s = r.pick([0.002, 0.003, 0.004, 0.005, 0.006, 0.008, 0.01, 0.012, 0.015, 0.02]), back = r.chance(0.5), k = 2.3026;
      const value = back ? s / k : (10 ** s - 1) * 100;
      return either(r, {
        question: back ? `Someone works out a logarithm to the base 10 with the roots of 10. In the end a scrap of ${num(1 + s, 5)} is left. What is the logarithm of this scrap, to the base 10? For small s, 10 to the power s is nearly 1 + 2.3026 s.` : `Something is multiplied by 10 to the power ${s}. By about how many percent has it grown?`,
        right: { value, why: back ? `2.3026 s has to be ${s}, so s = ${s} ÷ 2.3026 = ${num(value)}.` : `For small s, 10 to the power s is nearly 1 + 2.3026 s. And 2.3026 × ${s} is ${few(k * s)}, which is about ${few(k * s * 100)} percent.` },
        wrong: back ? [
          { value: s, why: "You took the part above 1 as the power. That is right for the base e. For 10 the part above 1 is 2.3026 times as large as the power.", mistake: "base-left-out", work: [`${num(1 + s, 5)} = 1 + ${s}`] },
          { value: s * k, why: "You multiplied by 2.3026. Going from the scrap back to the power, you divide.", mistake: "wrong-way", work: [`${s} × 2.3026 = ${few(s * k)}`] },
        ] : [
          { value: s * 100, why: "That is the rule for the base e. With the base 10 the same power brings 2.3026 times as much.", mistake: "base-left-out", work: [`1 + ${s}, so ${num(s * 100)} percent`] },
          { value: (s * 100) / k, why: "You divided by 2.3026. But 10 is larger than e, so its powers grow faster and not more slowly.", mistake: "wrong-way", work: [`${num(s * 100)} ÷ 2.3026 = ${num((s * 100) / k)}`] },
          { value: 100 * 10 ** s, why: "That is what there is now, in percent of what there was. Take the 100 away.", mistake: "factor-for-growth", work: [`1 + ${few(k * s)} = ${num(1 + k * s, 4)}`] },
        ],
        typed: { unit: back ? "" : "%", hint: back ? "Which s makes 1 + 2.3026 s equal to the scrap?" : "The short cut 1 + s belongs to the base e. What is the number for the base 10?" },
        solution: back ? ["Near zero the power and the part above 1 go together: 10 to the power s is nearly 1 + 2.3026 s.", `So 2.3026 s = ${s}.`, `s = ${s} ÷ 2.3026 = ${num(value)}.`] : ["10 is e to the power 2.3026. So 10 to the power s is e^(2.3026 s).", `For a small s that is nearly 1 + 2.3026 s, about 1 + ${few(k * s)}.`, `The growth is ${few(k * s)}, or about ${few(k * s * 100)} percent.`],
        sense: back ? "It is less than half of the part above 1. That is right, because 10 grows quickly." : "More than twice as much as e would bring with the same power.",
        proof: () => (back ? powerFor(10, 1 + s) : (1 / Math.pow(rootOf(10, 100), -100 * s) - 1) * 100),
      });
    }
    const R = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), n = r.pick([2, 3, 4, 5, 6, 10, 12]), part = R / n, value = copies(1 + part, n), once = num(1 + part, 5), what = r.pick(["A loan", "A debt", "An amount of money", "A prize in a fairy tale"]);
    return either(r, {
      question: `${what} would grow by ${num(R * 100)} percent if that were added once, at the end of the year. Instead 1/${n} of these ${num(R * 100)} percent is added ${n} times a year, each time to all that is there by then. How many times as large is it after the year?`,
      right: { value, why: `Each time it grows by ${num(part * 100, 4)} percent, the factor ${once}. Used ${n} times that is ${once}${raised(n)} = ${num(value)}.` },
      wrong: [
        { value: 1 + R, why: `You added ${n} equal amounts. But from the second time on, the part that was added before grows as well.`, mistake: "grows-evenly", work: [`${n} times 1/${n} of ${num(R * 100)} percent is ${num(R * 100)} percent`, `1 + ${num(R)} = ${num(1 + R)}`] },
        { value: 1 + part, why: "That is the factor for one of the steps.", mistake: "not-asked", work: [`1 + ${num(R)}/${n} = ${once}`] },
        { value: value - 1, why: "That is what has come on top. The question is how many times as large it is, with the start in it.", mistake: "factor-for-growth", work: [`${num(value)} − 1 = ${num(Number(value.toPrecision(3)) - 1)}`] },
      ],
      typed: { unit: "times", hint: "Find the factor for one step. How often is it used?" },
      solution: [`One step adds ${num(R * 100)}/${n} = ${num(part * 100, 4)} percent, so it multiplies by ${once}.`, `The next step multiplies all of that again. So after ${n} steps the factor is ${once}${raised(n)}.`, `That is ${num(value)}.`],
      sense: `More than ${num(1 + R)}, but less than ${R === 1 ? "e" : `e^${num(R)}`} = ${num(Math.exp(R))}, which would come out with endlessly many tiny steps.`,
      proof: () => { let x = 1; for (let i = 0; i < n; i++) x += x * part; return x; },
    });
  }
  // The same small share, many times over.
  const [thing, share, unit, goes] = r.pick([["The extra pressure in a bicycle tire", [1, 1.5, 2], "days", -1], ["The heat of a cup of tea, counted above the room,", [3, 4, 5], "minutes", -1], ["The daylight on a dive in a clear lake", [4, 5, 8, 10], "meters", -1], ["A medicine in the blood", [8, 10, 12, 15], "hours", -1], ["The pressure of the air, on the way up a mountain,", [1.2], "steps of 100 meters", -1], ["A savings account", [2, 3, 4, 5], "years", 1], ["The number of people in a country", [1, 1.5, 2, 2.5], "years", 1], ["A forest that is left alone", [2, 3, 4], "years", 1]] as const);
  const p = r.pick(share as readonly number[]) / 100, f = 1 + goes * p, verb = goes > 0 ? "grows by" : "loses", high = unit === "steps of 100 meters", one = high ? "step of 100 meters" : unit.replace(/s$/, ""), every = high ? "100 meters" : one, e = (x: number, n = "") => `e^${goes > 0 && !n ? "" : `(${goes > 0 ? "" : "−"}`}${num(x)}${n}${goes > 0 && !n ? "" : ")"}`;
  if (p > 0.05 || r.chance(0.5)) {
    const n = Math.round((r.pick([0.5, 0.7, 0.9, 1.1, 1.4, 1.8]) / p) / 5) * 5, value = copies(f, n) * 100, even = 100 + goes * p * n * 100, quick = Math.abs(Math.exp(goes * p * n) * 100 - value) < 0.025 * value;
    if (n < 5 || (high && n > 85)) return null;
    return either(r, {
      question: `${thing} ${verb} ${num(p * 100)} percent ${goes > 0 ? "" : "of what is there "}every ${every}. How many percent of the start ${goes > 0 ? "are there" : "are left"} after ${n} ${unit}?`,
      right: { value, why: `Each time it is multiplied by ${num(f)}. After ${n} times that is ${num(f)}${raised(n)} = ${num(value / 100)}, or ${num(value)} percent.` },
      wrong: [
        { value: even > 0 ? even : 0, why: `You ${goes > 0 ? "added" : "took away"} the same amount ${n} times. But each time it is a share of what is there just then.`, mistake: "grows-evenly", work: [`${n} × ${num(p * 100)} = ${num(n * p * 100)} percent${even < 0 ? ", so nothing would be left" : ""}`] },
        { value: Math.abs(100 - value), why: goes > 0 ? "That is what has come on top. The 100 percent of the start are still there." : "That is what has gone. The question is what is left.", mistake: "factor-for-growth", work: [goes > 0 ? `${num(value)} − 100 = ${num(round(value) - 100)}` : `100 − ${num(value)} = ${num(100 - round(value))}`] },
        { value: 100 * f, why: `That is after one ${one}.`, mistake: "not-asked", work: [`100 ${goes > 0 ? "+" : "−"} ${num(p * 100)} = ${num(100 * f)}`] },
      ],
      typed: { unit: "%", hint: `Which factor does one ${one} bring? Use it ${n} times.${quick ? ` A quick way: e to the power ${goes > 0 ? "" : "−"}${num(p)} × ${n}.` : ""}` },
      solution: [`In one step it is multiplied by 1 ${goes > 0 ? "+" : "−"} ${num(p)} = ${num(f)}.`, `After ${n} steps the factor is ${num(f)}${raised(n)}.`, `The quick way: ${num(f)} is nearly ${e(p)}, so ${n} of them are about ${e(p * n)} = ${num(Math.exp(goes * p * n))}.${quick ? "" : " But the steps are not tiny, and their small errors add up. So this is only a rough guide."}`, `With all digits it is ${num(value / 100)}, so ${num(value)} percent of the start.`],
      sense: goes > 0 ? `More than the ${num(even)} percent of even growth, because the new part grows as well.` : `Some is always left. A share of something never takes all of it.`,
      proof: () => { let x = 100; for (let i = 0; i < n; i++) x += goes * p * x; return x; },
    });
  }
  const value = Math.log(goes > 0 ? 2 : 0.5) / Math.log(f), other = goes > 0 ? 100 / (p * 100) : 50 / (p * 100);
  return either(r, {
    question: `${thing} ${verb} ${num(p * 100)} percent ${goes > 0 ? "" : "of what is there "}every ${every}. After how many ${unit} ${goes > 0 ? "has it doubled" : "is half of it left"}? The natural logarithm of 2 is 0.693.`,
    right: { value, why: `${goes > 0 ? "Doubling" : "Halving"} means the factor ${e(0.693)}. Each ${one} brings nearly ${e(p)}. So it takes about 0.693 ÷ ${num(p)} = ${num(0.693 / p)}.` },
    wrong: [
      { value: other, why: `You let ${goes > 0 ? "it grow" : "it shrink"} by the same amount each time. The amount changes, because it is a share of what is there.`, mistake: "grows-evenly", work: [`${goes > 0 ? 100 : 50} ÷ ${num(p * 100)} = ${num(other)}`] },
      { value: goes > 0 ? 2 / p : 1 / p, why: goes > 0 ? "You wanted 200 percent to come on top. But 100 are there from the start. And the steps grow, too, so it goes even faster." : `By then the factor is about 1/e, which is 0.37. Half is reached sooner.`, mistake: goes > 0 ? "factor-for-growth" : "grows-evenly", work: [goes > 0 ? `200 ÷ ${num(p * 100)} = ${num(2 / p)}` : `100 ÷ ${num(p * 100)} = ${num(1 / p)}`] },
      { value: 0.693 * p * 100, why: "You multiplied. But a larger share each time means that it takes fewer steps, so divide.", mistake: "wrong-way", work: [`0.693 × ${num(p * 100)} = ${num(0.693 * p * 100)}`] },
    ],
    typed: { unit: high ? "steps" : unit, hint: `Write one step as e to a small power. How many of these powers add up to ${goes > 0 ? "" : "−"}0.693?` },
    solution: [`One ${one} multiplies by ${num(f)}, which is nearly ${e(p)}.`, `After n of them the powers have added up: ${e(p, " n")}.`, `${goes > 0 ? "2 is e^0.693" : "One half is e^(−0.693)"}, so ${num(p)} n = 0.693, and n is about ${num(0.693 / p)}.`, `(With all digits it is ${num(value)}.)`],
    sense: `A handy rule: divide 70 by the percent. 70 ÷ ${num(p * 100)} is ${num(70 / (p * 100))}.`,
    proof: () => { let x = 1, n = 0; while (goes > 0 ? x * f < 2 : x * f > 0.5) { x *= f; n++; } return n + solve((q) => (goes > 0 ? 1 : -1) * (x * Math.pow(f, q) - (goes > 0 ? 2 : 0.5)), 0, 1); },
  });
};

const small = (r: Random, most = 6): number => r.sign() * r.int(1, most);
/** A choice between complex numbers. */
const pickOne = (value: [number, number], why: string, wrong: [z: [number, number], why: string, mistake: string, work?: string[]][]): Pick<Made, "right" | "wrong"> => ({
  right: { text: cx(...value), value: cx(...value), why },
  wrong: wrong.map(([z, w, mistake, work]) => ({ text: cx(...z), value: cx(...z), why: w, mistake, ...(work && { work }) })),
});
const times: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    if (r.chance(0.55)) {
      const a = small(r, 9), b = small(r, 9), z: [number, number] = [-b, a];
      if (Math.abs(a) === Math.abs(b)) return null;
      return {
        question: `What is i × (${cx(a, b)})?`,
        ...pickOne(z, `i × ${inBrackets(a)} is ${im(a)}, and i × ${b < 0 ? `(${im(b)})` : im(b)} is ${b < 0 ? "−" : ""}${Math.abs(b) === 1 ? "" : `${Math.abs(b)} `}i², which is ${num(-b)}.`, [
          [[b, a], "The second product holds i², and that is −1. You took it as +1.", "lost-minus", [`i × ${b < 0 ? `(${im(b)})` : im(b)} = ${num(b)}`]],
          [[0, a + b], "You wrote i × i as i, as if it were 1 × 1. But i² is −1, an ordinary number.", "i-as-ordinary", [`${im(a)} ${b < 0 ? "−" : "+"} ${im(Math.abs(b))} = ${cx(0, a + b)}`]],
          [[a - b, 0], "The i has to multiply both parts. You multiplied only the second one.", "pairs-only", [`${num(a)} ${next(b)} i² = ${num(a - b)}`.replace(/ 1 i²/, " i²")]],
        ]),
        solution: [`The i multiplies both parts: i × ${inBrackets(a)} = ${im(a)}, and i × ${b < 0 ? `(${im(b)})` : im(b)} = ${Math.abs(b) === 1 ? (b < 0 ? "−" : "") : `${num(b)} `}i².`, `i² is −1, so the second piece is ${num(-b)}.`, `Together: ${cx(...z)}.`],
        sense: `An arrow that went ${Math.abs(a)} to the ${a > 0 ? "right" : "left"} and ${Math.abs(b)} ${b > 0 ? "up" : "down"} now goes ${Math.abs(b)} to the ${b > 0 ? "left" : "right"} and ${Math.abs(a)} ${a > 0 ? "up" : "down"}. That is a quarter turn to the left.`,
        proof: () => cx(...byTurning(0, 1, a, b)),
      };
    }
    const a = r.int(2, 9), b = small(r, 9), square = r.chance(0.25), c = square ? a : b, value = -a * c;
    return {
      question: square ? `What is (${im(a)})²?` : `What is (${im(a)}) × (${im(b)})?`,
      right: { value, why: `${a} × ${inBrackets(c)} = ${num(a * c)}, and i × i = −1. So the product is ${num(value)}.` },
      wrong: [
        { value: -value, why: "The numbers are right. But i × i is −1, and it turns the sign around.", mistake: "lost-minus", work: [`${a} × ${inBrackets(c)} = ${num(a * c)}, and i² was left out`] },
        { value: a + c, why: "You added. These two numbers are multiplied.", mistake: "add-or-multiply", work: [`${a} ${next(c)} = ${num(a + c)}`] },
        { value: -(a + c), why: "You did use i² = −1, but you added the numbers in front instead of multiplying them.", mistake: "add-or-multiply", work: [`−(${a} ${next(c)}) = ${num(-a - c)}`] },
      ],
      typed: { unit: "", hint: "Multiply the ordinary numbers first. Then ask what i × i is." },
      solution: [`The order does not matter, so put the ordinary numbers together: ${a} × ${inBrackets(c)} = ${num(a * c)}.`, `What is left is i × i, and that is −1.`, `${num(a * c)} × (−1) = ${num(value)}.`],
      sense: "Two arrows straight up or down give one that lies on the line of ordinary numbers. Two quarter turns are half a turn.",
      proof: () => byTurning(0, a, 0, c)[0],
    };
  }
  if (level === 2) {
    const same = r.chance(0.25), a = small(r), b = small(r), c = same ? a : small(r), d = same ? b : small(r), [x, y] = [a * c - b * d, a * d + b * c], part = r.int(0, 2);
    const text = same ? `(${cx(a, b)})²` : `(${cx(a, b)})(${cx(c, d)})`, table = `${num(a * c)}, ${im(a * d)}, ${im(b * c)} and ${num(b * d)} i²`.replace(/(\D)1 i²/, "$1i²");
    const solution = [`Four products: ${num(a)} × ${inBrackets(c)}, ${num(a)} × ${d < 0 ? `(${im(d)})` : im(d)}, ${im(b)} × ${inBrackets(c)} and ${im(b)} × ${d < 0 ? `(${im(d)})` : im(d)}. That makes ${table}.`, `i² is −1, so the last one is ${num(-b * d)}.`, `Without i: ${num(a * c)} ${next(-b * d)} = ${num(x)}. In front of i: ${num(a * d)} ${next(b * c)} = ${num(y)}.`, `The product is ${cx(x, y)}.`];
    const sense = `Check it with the lengths, squared. ${a * a + b * b} × ${c * c + d * d} = ${num((a * a + b * b) * (c * c + d * d))}, and the squares of ${num(x)} and ${num(y)} add up to the same.`;
    if (part === 2) return {
      question: `Multiply out: ${text}.`,
      ...pickOne([x, y], `The four products are ${table}. With i² = −1 that is ${cx(x, y)}.`, [
        [[a * c + b * d, y], "All four products are there. But i² is −1, so the last one changes its sign.", "lost-minus", [`${num(a * c)} ${next(b * d)} = ${num(a * c + b * d)}`]],
        [[a * c, b * d], "You multiplied first with first and second with second. Two of the four products are missing, and i × i is not i.", "pairs-only", [`${num(a * c)} and ${im(b * d)}`]],
        [[a * c - b * d, 0], "First with first and second with second are right. The two mixed products are missing.", "pairs-only", [`${num(a * c)} ${next(-b * d)} = ${num(x)}`]],
      ]),
      solution, sense, proof: () => cx(...byTurning(a, b, c, d)),
    };
    const real = part === 0, value = real ? x : y;
    if (value === 0) return null;
    return {
      question: real ? `Multiply out: ${text}. What is the real part of the answer?` : `Multiply out: ${text}. What is the imaginary part of the answer, the number in front of i?`,
      right: { value, why: `${real ? `${num(a * c)} ${next(-b * d)} = ${num(x)}, because i² is −1` : `The two mixed products give ${num(a * d)} ${next(b * c)} = ${num(y)}`}. The whole answer is ${cx(x, y)}.` },
      wrong: real ? [
        { value: a * c + b * d, why: `You took i² as +1. The last product, ${num(b * d)} i², counts as ${num(-b * d)}.`, mistake: "lost-minus", work: [`${num(a * c)} ${next(b * d)} = ${num(a * c + b * d)}`] },
        { value: a * c, why: "There is one more piece without i: the product of the two parts with i.", mistake: "pairs-only", work: [`${num(a)} × ${inBrackets(c)} = ${num(a * c)}`] },
        { value: y, why: "That is the number in front of i. The real part is the one without i.", mistake: "not-asked", work: [`${num(a * d)} ${next(b * c)} = ${num(y)}`] },
      ] : [
        { value: a * d, why: "There are two mixed products, and you counted one of them.", mistake: "pairs-only", work: [`${num(a)} × ${inBrackets(d)} = ${num(a * d)}`] },
        { value: b * d, why: "Second with second gives i², which is an ordinary number. The parts with i come from the mixed products.", mistake: "pairs-only", work: [`${num(b)} × ${inBrackets(d)} = ${num(b * d)}`] },
        { value: x, why: "That is the real part, the one without i.", mistake: "not-asked", work: [`${num(a * c)} ${next(-b * d)} = ${num(x)}`] },
        { value: a * d - b * c, why: "The two mixed products belong together with the signs they have.", mistake: "lost-minus", work: [`${num(a * d)} ${next(-b * c)} = ${num(a * d - b * c)}`] },
      ],
      typed: { unit: "", hint: "Write down all four products. One of them contains i²." },
      solution, sense, proof: () => byTurning(a, b, c, d)[real ? 0 : 1],
    };
  }
  if (r.chance(0.55)) {
    const c = r.int(1, 4), d = small(r, 4), x = small(r, 6), y = small(r, 6), [a, b] = [x * c - y * d, x * d + y * c], size = c * c + d * d, find = r.chance(0.35);
    if (a === 0 || b === 0 || size === 2) return null;
    return {
      question: find ? `Which number X solves (${cx(c, d)}) X = ${cx(a, b)}?` : `What is (${cx(a, b)}) ÷ (${cx(c, d)})?`,
      ...pickOne([x, y], `Multiply top and bottom by ${cx(c, -d)}. The bottom becomes ${size}, the top ${cx(x * size, y * size)}.`, [
        [[(a * c - b * d) / size, (a * d + b * c) / size].map((v) => round(v)) as [number, number], `You multiplied the top by ${cx(c, d)}. It takes ${cx(c, -d)}, with the sign of i turned around, or else the i does not leave the bottom.`, "wrong-way", [`top: ${cx(a * c - b * d, a * d + b * c)}`, `divided by ${size}`]],
        [[a / c, b / d].map((v) => round(v)) as [number, number], "You divided part by part. But then X times the bottom does not give the top back.", "pairs-only", [`${num(a)} ÷ ${num(c)} and ${num(b)} ÷ ${inBrackets(d)}`]],
        [[x * size, y * size], `That is the top after multiplying by ${cx(c, -d)}. It still has to be divided by ${size}.`, "not-asked", [`(${cx(a, b)})(${cx(c, -d)}) = ${cx(x * size, y * size)}`]],
      ]),
      solution: [...(find ? [`X is ${cx(a, b)} divided by ${cx(c, d)}.`] : []), `Make the bottom an ordinary number. Multiply top and bottom by ${cx(c, -d)}, where i has the other sign.`, `Bottom: ${c}² + ${Math.abs(d)}² = ${size}.`, `Top: (${cx(a, b)})(${cx(c, -d)}) = ${cx(x * size, y * size)}.`, `Divide both parts by ${size}: ${cx(x, y)}.`],
      sense: `Check it: (${cx(c, d)})(${cx(x, y)}) must give ${cx(a, b)} again. The next lesson solves the pushed swing with just such a division.`,
      proof: () => { const long = Math.hypot(a, b) / Math.hypot(c, d), turn = Math.atan2(b, a) - Math.atan2(d, c); return cx(Math.round(long * Math.cos(turn)), Math.round(long * Math.sin(turn))); },
    };
  }
  const p = small(r, 6), q = r.int(1, 7), B = -2 * p, C = p * p + q * q;
  return {
    question: `Which of these numbers solves the equation x² ${next(B)} x + ${C} = 0?`.replace(" 1 x", " x"),
    ...pickOne([p, q], `Then x ${next(-p)} is ${im(q)}, and its square is −${q * q}. That is what the equation asks for.`, [
      [[p + q, 0], `The square has to be −${q * q}, below zero. You took the root of +${q * q}.`, "lost-minus", [`(x ${next(-p)})² = ${q * q}`, `x = ${num(p)} + ${q}`]],
      [[-p, q], `The ${num(p)} has the wrong sign. In (x ${next(-p)})² the bracket is zero at x = ${num(p)}.`, "wrong-way", [`x = ${num(-p)} + ${im(q)}`]],
      [[p, q * q], `${q * q} is the square. Its root, ${q}, belongs in front of the i.`, "not-asked", [`(x ${next(-p)})² = −${q * q}`]],
      [[2 * p, q], `Half of ${Math.abs(B)} belongs in the bracket, because (x ${next(-p)})² gives 2 × ${Math.abs(p)} x in the middle.`, "not-asked", [`(x ${next(-2 * p)})² = −${q * q}`, `x = ${cx(2 * p, q)}`]],
    ]),
    solution: [`Make a square: (x ${next(-p)})² = x² ${next(B)} x + ${p * p}. So the equation says (x ${next(-p)})² + ${q * q} = 0.`, `Then (x ${next(-p)})² = −${q * q}. No ordinary number does that, but ${im(q)} and −${im(q)} do.`, `So x = ${cx(p, q)}. The other solution is ${cx(p, -q)}.`],
    sense: `Put it in: x² = ${cx(p * p - q * q, 2 * p * q)}, and ${num(B)} x = ${cx(B * p, B * q)}. With ${C} added, both parts come out as 0.`,
    // Another way: walk to the solution in steps of Newton's rule, starting a little above the line.
    proof: () => {
      let [x, y] = [0.3, 1];
      for (let i = 0; i < 60; i++) { const [fx, fy] = [x * x - y * y + B * x + C, 2 * x * y + B * y], [gx, gy] = [2 * x + B, 2 * y], g = gx * gx + gy * gy; x -= (fx * gx + fy * gy) / g; y -= (fy * gx - fx * gy) / g; }
      return cx(Math.round(x), Math.round(y));
    },
  };
};

const arrows: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    if (r.chance(0.6)) {
      const [p, q, h] = r.pick(SIDES), k = h > 13 ? 1 : r.pick([1, 1, 2, 3, 0.5, 0.1]), a = round(p * k * r.sign(), 6), b = round(q * k * r.sign(), 6), value = h * k;
      return either(r, {
        question: `How long is the arrow for the number ${cx(a, b)}?`,
        right: { value, why: `${num(Math.abs(a))}² + ${num(Math.abs(b))}² = ${num(value * value, 5)}, and the root of that is ${num(value)}.` },
        wrong: [
          { value: Math.abs(a) + Math.abs(b), why: "That is the way along the two sides. The arrow takes the short way, across the corner.", mistake: "sides-added", work: [`${num(Math.abs(a))} + ${num(Math.abs(b))} = ${num(Math.abs(a) + Math.abs(b))}`] },
          { value: value * value, why: "That is the square of the length. The root is still missing.", mistake: "not-asked", work: [`${num(Math.abs(a))}² + ${num(Math.abs(b))}² = ${num(value * value, 5)}`] },
          { value: Math.sqrt(Math.abs(a * a - b * b)), why: "You let the i bring a minus in. But across and up are the two sides of a triangle, and both squares count with plus.", mistake: "lost-minus", work: [`the root of ${num(Math.max(a * a, b * b), 5)} − ${num(Math.min(a * a, b * b), 5)}`] },
        ],
        typed: { unit: "", hint: "Across and up make a right angle. The i only says which part goes up." },
        solution: [`The arrow goes ${num(Math.abs(a))} ${a < 0 ? "to the left" : "to the right"} and ${num(Math.abs(b))} ${b < 0 ? "down" : "up"}. These are the sides of a right triangle.`, `Pythagoras: ${num(Math.abs(a))}² + ${num(Math.abs(b))}² = ${num(value * value, 5)}.`, `The root is ${num(value)}.`],
        sense: `Longer than ${num(Math.max(Math.abs(a), Math.abs(b)))}, the longer side, and shorter than both sides together.`,
        proof: () => Math.abs(a * Math.cos(Math.atan2(b, a)) + b * Math.sin(Math.atan2(b, a))),
      });
    }
    const n = r.int(3, 41), names = ["1", "i", "−1", "−i"], way = ["to the right", "straight up", "to the left", "straight down"], at = n % 4, k = r.pick([1, 1, 2, 3, 5]), say = (j: number) => (k === 1 ? names[j] : ["", "", "−", "−"][j] + k + (j % 2 ? " i" : ""));
    return {
      question: `What is ${k === 1 ? "" : `${k} × `}i${raised(n)}?`,
      right: { text: say(at), value: say(at), why: `Four quarter turns are a full turn. ${n} ${at === 0 ? `is ${n / 4} full turns, and nothing is left over` : `leaves ${many(at, "quarter turn")} after ${many((n - at) / 4, "full turn")}`}. So the arrow points ${way[at]}.` },
      wrong: [
        { text: say((at + 2) % 4), value: say((at + 2) % 4), why: "That is half a turn away. Count the quarter turns once more: every two of them bring one minus sign.", mistake: "lost-minus" },
        { text: say((at + 1) % 4), value: say((at + 1) % 4), why: `That is one quarter turn too far. Begin at 1 and not at i. The first factor i already makes the first turn.`, mistake: "counted-the-posts", work: [`${n} more turns after i make ${n + 1}`] },
        { text: cx(0, n * k), value: cx(0, n * k), why: `You multiplied i by ${n}. The power says how many times you turn, and turning does not make the arrow longer.`, mistake: "power-as-factor", work: [`${k === 1 ? "" : `${k} × `}${n} × i`] },
      ],
      solution: [`i is a quarter turn to the left. ${n} factors are ${n} quarter turns, starting from 1, which points to the right.`, `Every four of them bring the arrow back. ${at ? `${n} is ${n - at} + ${at}` : n === 4 ? "4 is just one round" : `${n} is ${n / 4} times 4`}, so ${at === 0 ? "no turn is" : `${many(at, "quarter turn")} ${at === 1 ? "is" : "are"}`} left over.`, `The arrow points ${way[at]}: ${say(at)}.`],
      sense: `The length stays ${k}, however many turns there are.`,
      proof: () => { let [x, y] = [k, 0]; for (let j = 0; j < n; j++) [x, y] = [-y, x]; return cx(x + 0, y + 0); },
    };
  }
  if (level === 2) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [p, q, h] = r.pick(SIDES), [s, t, l] = r.pick(SIDES), a = p * r.sign(), b = q * r.sign(), c = s * r.sign(), d = t * r.sign(), value = h * l;
      if (value > 500) return null;
      return either(r, {
        question: `How long is the arrow for the product (${cx(a, b)})(${cx(c, d)})?`,
        right: { value, why: `The arrows are ${h} and ${l} long, and lengths multiply: ${h} × ${l} = ${value}.` },
        wrong: [
          { value: h + l, why: "You added the lengths. One number stretches the other, so lengths multiply.", mistake: "add-or-multiply", work: [`${h} + ${l} = ${h + l}`] },
          { value: (p + q) * (s + t), why: "You added across and up to get each length. The arrow takes the short way.", mistake: "sides-added", work: [`${p} + ${q} = ${p + q}, ${s} + ${t} = ${s + t}`, `${p + q} × ${s + t} = ${(p + q) * (s + t)}`] },
          { value: value * value, why: "That is the square of the length.", mistake: "not-asked", work: [`${h * h} × ${l * l} = ${num(value * value)}`] },
        ],
        typed: { unit: "", hint: "You do not have to multiply out. How long is each arrow?" },
        solution: [`The first arrow is √(${p}² + ${q}²) = ${h} long, the second √(${s}² + ${t}²) = ${l}.`, "When two complex numbers multiply, one stretches and turns the other. So their lengths multiply.", `${h} × ${l} = ${value}.`],
        sense: "The angles are not needed at all, because turning does not change a length.",
        proof: () => Math.hypot(a * c - b * d, a * d + b * c),
      });
    }
    const L = r.pick([2, 3, 4, 5, 6, 1.5, 0.5]), M = r.pick([2, 3, 4, 5, 1.5]), A = r.int(1, 33) * 10, B = r.int(1, 33) * 10, divide = kind === 2, top = divide ? round(L * M, 4) : L;
    const long = divide ? L : round(L * M, 4), angle = full(divide ? A - B : A + B), say = (x: number, y: number) => `${num(x)} long, at ${num(full(y))}°`, raw = divide ? A - B : A + B;
    if (A === B || angle === 0) return null;
    return {
      question: divide ? `One arrow is ${num(top)} long and points at ${A}°. Divide it by an arrow that is ${num(M)} long and points at ${B}°. What do you get?` : `One arrow is ${num(L)} long and points at ${A}°. Another is ${num(M)} long and points at ${B}°. Multiply the two numbers. What do you get?`,
      right: { text: say(long, angle), value: say(long, angle), why: divide ? `Divide the lengths: ${num(top)} ÷ ${num(M)} = ${num(long)}. Take the angles away from each other: ${A} − ${B} = ${num(raw)}°${raw < 0 ? `, which is the same as ${angle}°` : ""}.` : `Multiply the lengths: ${num(L)} × ${num(M)} = ${num(long)}. Add the angles: ${A} + ${B} = ${raw}°${raw > 360 ? `, and without the full turn that is ${angle}°` : ""}.` },
      wrong: [
        { text: say(divide ? Math.abs(top - M) : L + M, angle), value: say(divide ? Math.abs(top - M) : L + M, angle), why: `The angle is right. But lengths ${divide ? "divide" : "multiply"}, as they do for ordinary numbers.`, mistake: "add-or-multiply", work: [divide ? `${num(top)} and ${num(M)} differ by ${num(Math.abs(top - M))}` : `${num(L)} + ${num(M)} = ${num(L + M)}`] },
        { text: say(long, divide ? A + B : A - B), value: say(long, divide ? A + B : A - B), why: divide ? "Dividing undoes a turn. So the second angle is taken away." : "Multiplying turns on by the second angle. It does not turn back.", mistake: "wrong-way", work: [divide ? `${A} + ${B} = ${A + B}` : `${A} − ${B} = ${num(A - B)}`] },
        { text: say(long, divide ? Math.round(A / B) : A * B), value: say(long, divide ? Math.round(A / B) : A * B), why: `Angles are powers. When numbers ${divide ? "are divided, powers are taken away" : "multiply, powers add"}.`, mistake: "add-or-multiply", work: [divide ? `${A} ÷ ${B} = ${num(A / B)}` : `${A} × ${B} = ${num(A * B)}, less all the full turns`] },
      ],
      solution: divide ? ["Dividing undoes what multiplying does. It shrinks by the length and turns back by the angle.", `Length: ${num(top)} ÷ ${num(M)} = ${num(long)}.`, `Angle: ${A} − ${B} = ${num(raw)}°${raw < 0 ? `. Turning ${-raw}° to the right ends at the same place as ${angle}° to the left` : ""}.`] : ["The second number stretches the first arrow and turns it on.", `Length: ${num(L)} × ${num(M)} = ${num(long)}.`, `Angle: ${A} + ${B} = ${raw}°${raw > 360 ? `. A full turn changes nothing, so ${raw} − 360 = ${angle}°` : ""}.`],
      sense: divide ? `Multiply back: ${num(long)} × ${num(M)} = ${num(top)}, and ${angle} + ${B} = ${angle + B}°, ${angle + B === A ? "as before" : `which points like ${A}°`}.` : "Multiplying by a plain 2 stretches an arrow and leaves its direction alone. That is the case with the angle zero.",
      proof: () => { const [ax, ay, bx, by] = [top * Math.cos(A * rad), top * Math.sin(A * rad), M * Math.cos(B * rad), M * Math.sin(B * rad)], n = divide ? M * M : 1, s = divide ? -1 : 1, x = (ax * bx - s * ay * by) / n, y = (ay * bx + s * ax * by) / n; return say(round(Math.hypot(x, y), 6), Math.round(full(Math.atan2(y, x) / rad))); },
    };
  }
  if (r.chance(0.5)) {
    const [p, q, h] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]] as const), a = small(r, 6) * h, b = small(r, 6) * h, right = r.chance(0.4), s = right ? -1 : 1, [u, v] = [p / h, q / h], [U, V] = h === 5 ? [num(u), num(v)] : [`${p}/${h}`, `${q}/${h}`], by = (up: number) => `${U} ${up < 0 ? "−" : "+"} ${V} i`, angle = num(Math.atan2(q, p) / rad), x = (a * p - s * b * q) / h, y = (b * p + s * a * q) / h;
    const what = r.pick(["A drawing program", "A computer game", "The control of a robot arm", "A map on a phone"]);
    if (x === 0 || y === 0) return null;
    return {
      question: `${what} turns points around the center by multiplying them by a number of length 1. The number ${by(1)} turns by ${angle}° to the left. Where does the point ${cx(a, b)} go when it is turned by ${angle}° to the ${right ? "right" : "left"}?`,
      ...pickOne([x, y], `Multiply by ${by(s)}: the real part is ${num(a * u)} ${next(-s * b * v)} = ${num(x)}, the other one ${num(b * u)} ${next(s * a * v)} = ${num(y)}.`, [
        [[(a * p + s * b * q) / h, (b * p - s * a * q) / h], `That turns it to the ${right ? "left" : "right"}.`, "wrong-way", [`(${cx(a, b)})(${by(-s)})`]],
        [[(a * p + s * b * q) / h, y], "The product of the two parts with i holds i², so it changes its sign.", "lost-minus", [`${num(a * u)} ${next(s * b * v)} = ${num((a * p + s * b * q) / h)}`]],
        [[a * u, s * b * v], "You multiplied part by part. Then the arrow would change its length, and a turn must not do that.", "pairs-only", [`${num(a)} × ${U} and ${num(b)} × ${s < 0 ? `(−${V})` : V}`]],
      ]),
      solution: [`${by(1)} has the length √(${p}² + ${q}²) ÷ ${h} = 1, so it only turns.${right ? ` To turn to the right, use ${by(-1)}, the mirror image.` : ""}`, `Multiply out: (${cx(a, b)})(${by(s)}).`, `Real part: ${num(a * u)} ${next(-s * b * v)} = ${num(x)}, because i² is −1.`, `In front of i: ${num(b * u)} ${next(s * a * v)} = ${num(y)}.`, `The point goes to ${cx(x, y)}.`],
      sense: `The distance from the center has not changed: ${num(a)}² + ${num(b)}² and ${num(x)}² + ${num(y)}² are both ${num(a * a + b * b)}.`.replace(/(−[\d,.]+)²/g, "($1)²"),
      proof: () => { const t = Math.atan2(b, a) + s * Math.atan2(q, p), l = Math.hypot(a, b); return cx(Math.round(l * Math.cos(t)), Math.round(l * Math.sin(t))); },
    };
  }
  const [z, long2, angle] = r.pick([["1 + i", 2, 45], ["1 − i", 2, -45], ["−1 + i", 2, 135], ["√3 + i", 4, 30], ["1 + √3 i", 4, 60], ["√3 − i", 4, -30], ["−1 + √3 i", 4, 120]] as const), n = r.int(3, 10), value = long2 ** (n / 2), one = Math.sqrt(long2), long = long2 === 4 ? "2" : "√2", power = long2 === 4 ? `2${raised(n)}` : `(√2)${raised(n)}`;
  return either(r, {
    question: `How long is the arrow (${z})${raised(n)}?`,
    right: { value, why: `The arrow ${z} is ${long} long. ${n} factors give ${power} = ${num(value, 4)}.` },
    wrong: [
      { value: one * n, why: `You multiplied the length by ${n}. The factors multiply, so the length grows with a power.`, mistake: "power-as-factor", work: [`${num(one, 4)} × ${n} = ${num(one * n)}`] },
      { value: long2 ** n, why: `${long2} is the square of the length. Take the root before you use it ${n} times.`, mistake: "not-asked", work: [`${long2}${raised(n)} = ${num(long2 ** n)}`] },
      { value: one, why: `That is the length of one factor. There are ${n}.`, mistake: "not-asked", work: [`√${long2} = ${num(one, 4)}`] },
    ],
    typed: { unit: "", hint: `How long is ${z}? Use this length ${n} times as a factor.` },
    solution: [`Pythagoras: ${z} is √${long2}${long2 === 4 ? " = 2" : ""} long.`, "When arrows multiply, their lengths multiply. So each factor stretches by this length once more.", long2 === 4 ? `${row(2, n)} = ${num(value)}.` : `Two factors of √2 make 2, so ${power} = ${n % 2 ? `${num(2 ** ((n - 1) / 2))} × ${num(one, 4)}` : `2${raised(n / 2)}`} = ${num(value, 4)}.`],
    sense: `Every two factors make the arrow ${long2} times as long.`,
    proof: () => { const [s, t] = [one * Math.cos(angle * rad), one * Math.sin(angle * rad)]; let [x, y] = [1, 0]; for (let j = 0; j < n; j++) [x, y] = [x * s - y * t, x * t + y * s]; return Math.hypot(x, y); },
  });
};

const turning: Idea["make"] = (r, level): Made | null => {
  const [b, k] = r.pick(BASES);
  if (level === 1) {
    if (r.chance(0.7)) {
      const s = r.pick([0.2, 0.3, 0.4, 0.5, 0.8, 1.2, 1.5, 2, 2.5, 3, 4]), value = k * s;
      return either(r, {
        question: `The natural logarithm of ${b} is ${k}. Through what angle does the arrow turn when ${b} is raised to the power ${num(s)} i? Give it in radians.`,
        right: { value, why: `${b} is e^${k}, so ${b} to the power ${num(s)} i is e^(i θ) with θ = ${k} × ${num(s)} = ${num(value)} radians.` },
        wrong: [
          { value: s, why: `That is the angle for the base e. The base ${b} turns ${k} times as ${k > 1 ? "fast" : "far"}.`, mistake: "base-left-out", work: [`θ = ${num(s)}`] },
          { value: b ** s, why: `That is ${b} to the power ${num(s)}, without the i. With the i the arrow turns and does not grow.`, mistake: "i-as-ordinary", work: [`${b} to the power ${num(s)} is ${num(b ** s)}`] },
          { value: s / k, why: `You divided by ${k}. For one unit of the power the arrow turns by ${k}, so for ${num(s)} units multiply.`, mistake: "wrong-way", work: [`${num(s)} ÷ ${k} = ${num(s / k)}`] },
          { value: value / rad, why: "That is the angle in degrees. Radians were asked for.", mistake: "two-scales", work: [`${num(value, 4)} × 180 ÷ π = ${num(value / rad)}`] },
        ],
        typed: { unit: "radians", hint: `Write ${b} as e^${k}. In a power of a power the two multiply.` },
        solution: [`Write ${b} as a power of e: ${b} = e^${k}.`, `So ${b} to the power ${num(s)} i is e^(i × ${k} × ${num(s)}).`, `e^(i θ) is an arrow of length 1, turned by θ. Here θ = ${num(value)} radians.`],
        sense: `Once around is 6.28 radians, so this is ${num(value / (2 * Math.PI), 2)} of a full turn.`,
        proof: () => powerFor(Math.E, b) * s,
      });
    }
    const L = r.pick([2, 3, 4, 5, 6, 8]), t = r.pick([0.5, 1, 2, 3, 4, 5]);
    return either(r, {
      question: `How long is the arrow ${L} e^(${t === 1 ? "" : `${num(t)} `}i)?`,
      right: { value: L, why: `e^(i θ) always has length 1. It only turns the ${L}.` },
      wrong: [
        { value: L * Math.exp(t), why: `That is ${L} × e^${num(t)}, without the i. The i turns growing into turning.`, mistake: "i-as-ordinary", work: [`${L} × e^${num(t)} = ${num(L * Math.exp(t))}`] },
        { value: L * t * Math.E, why: "You multiplied by the power, and you left the i out.", mistake: "power-as-factor", work: [`${L} × 2.718 × ${num(t)} = ${num(L * t * Math.E)}`] },
        { value: L * Math.abs(Math.cos(t)), why: "That is how far the arrow reaches across, not how long it is.", mistake: "not-asked", work: [`${L} × cos ${num(t)}`] },
      ],
      typed: { unit: "", hint: "What does an imaginary power do to the length of an arrow?" },
      solution: [`e^(i θ) is cos θ + i sin θ, across and up on a circle of radius 1. Its length is 1 for every θ.`, `${L} times that is an arrow of length ${L}. The power only says where it points: at ${many(t, "radian")}.`],
      sense: "Multiply it by its mirror image, with −i in the power. The powers add to zero, and the length squared is all that is left.",
      proof: () => Math.hypot(L * Math.cos(t), L * Math.sin(t)),
    });
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const [share, goal, turn] = r.pick([[1, "back to 1 for the first time", "a full turn"], [0.5, "at −1 for the first time", "half a turn"], [0.25, "at i for the first time", "a quarter turn"], [0.75, "at −i for the first time", "three quarters of a turn"], [2, "back to 1 for the second time", "two full turns"]] as const);
      const angle = 2 * Math.PI * share, value = angle / k;
      return either(r, {
        question: `The natural logarithm of ${b} is ${k}. Let s grow from 0. At what value of s is ${b}^(i s) ${goal}?`.replace("10^(i s)", "10 to the power i s"),
        right: { value, why: `That is ${turn}, ${num(angle, 4)} radians. The arrow turns by ${k} for each unit of s, so s = ${num(angle, 4)} ÷ ${k} = ${num(value, 4)}.` },
        wrong: [
          { value: angle, why: `That is the angle itself. For the base e it is also s, but ${b} turns ${k} times as ${k > 1 ? "fast" : "far"}.`, mistake: "base-left-out", work: [`s = ${num(angle, 4)}`] },
          { value: angle * k, why: "You multiplied. An arrow that turns faster needs a smaller s, so divide.", mistake: "wrong-way", work: [`${num(angle, 4)} × ${k} = ${num(angle * k, 4)}`] },
          { value: (360 * share) / k, why: "You counted the turn in degrees. The factor belongs to radians.", mistake: "two-scales", work: [`${360 * share} ÷ ${k} = ${num((360 * share) / k)}`] },
        ],
        typed: { unit: "", hint: `How many radians is ${turn}? Once around is 6.283.` },
        solution: [`${b} is e^${k}, so the arrow has turned by the angle ${k} s.`, `To be ${goal.replace(" for the first time", "").replace(" for the second time", "")} it has to make ${turn}: ${num(angle, 4)} radians.`, `${k} s = ${num(angle, 4)}, so s = ${num(value)}.`],
        sense: `An ordinary power of ${b} grows and never comes back. Here everything repeats after s = ${num((2 * Math.PI) / k)}.`,
        proof: () => { const step = value / 1e4; let [x, y, s] = [1, 0, 0]; const [c, d] = [Math.cos(k * step), Math.sin(k * step)]; let seen = 0, old = 0; while (seen < share * 4 - 1e-9) { [x, y] = [x * c - y * d, x * d + y * c]; s += step; const q = Math.floor(full(Math.atan2(y, x) / rad + 1e-7) / 90); if (q !== old) { seen++; old = q; } } return s; },
      });
    }
    const [volts, mains] = r.pick([[325, 314.2], [170, 377]] as const);
    const [what, w, A, units, u] = r.pick([["a slow swing", r.pick([1.5, 2, 2.5, 3]), r.pick([20, 30, 50, 80]), "centimeters", "cm"], ["a block on a spring", r.pick([4, 5, 6, 8, 10]), r.pick([2, 3, 5, 8]), "centimeters", "cm"], ["a plucked string", r.pick([1200, 1650, 2070, 2765]), r.pick([1, 2, 3]), "millimeters", "mm"], ["the voltage of the mains", mains, volts, "volts", "V"]] as const);
    const t = round(r.pick([0.4, 0.7, 0.9, 2.2, 2.6, 3.4, 3.8, 5.3, 5.8]) / w, 2), angle = w * t, value = A * Math.cos(angle);
    if (Math.abs(Math.cos(angle)) < 0.12) return null;
    return either(r, {
      question: `The arrow behind ${what} is ${A === 1 ? "" : `${A} `}e^(${num(w)} i t), in ${units}, where t is the time in seconds. How far does it reach across at t = ${num(t)}? A minus means to the left.`,
      right: { value, why: `The angle is ${num(w)} × ${num(t)} = ${num(angle)} radians, and ${A === 1 ? "" : `${A} × `}cos ${num(angle)} = ${num(value)} ${u}.` },
      wrong: [
        { value: A * Math.cos(angle * rad), why: `Your calculator took ${num(angle)} as degrees. In an imaginary power the angle is in radians.`, mistake: "two-scales", work: [`${A === 1 ? "" : `${A} × `}cos ${num(angle)}° = ${num(A * Math.cos(angle * rad), 4)}`] },
        { value: A * Math.sin(angle), why: "That is how far it reaches up. Across belongs to the cosine.", mistake: "not-asked", work: [`${A === 1 ? "" : `${A} × `}sin ${num(angle)} = ${num(A * Math.sin(angle))}`] },
        { value: -value, why: "The size is right. Look at where the arrow points: does it reach to the right or to the left?", mistake: "lost-minus" },
        { value: angle, why: "That is the angle in radians. How far the arrow reaches is its cosine, times the length.", mistake: "not-asked", work: [`${num(w)} × ${num(t)} = ${num(angle)}`] },
      ],
      typed: { unit: u, hint: "Find the angle first. Set the calculator to radians, and take the cosine." },
      solution: [`e^(i θ) = cos θ + i sin θ. The part across is the cosine.`, `Here θ = ${num(w)} × ${num(t)} = ${num(angle)} radians, or ${num(angle / rad)}°.`, `cos ${num(angle)} = ${num(Math.cos(angle))}${A === 1 ? `, so it is ${num(value)} mm` : `, and ${A} times that is ${num(value)} ${u}`}.`],
      sense: `An angle of ${num(angle / rad)}° points to the ${Math.cos(angle) > 0 ? "right" : "left"}, so the sign fits. And it can never reach farther than ${A} ${u}.`,
      proof: () => { let [x, y] = [A, 0]; const n = 20000, e = angle / n; for (let i = 0; i < n; i++) { const l = Math.hypot(1, e); [x, y] = [(x - e * y) / l, (y + e * x) / l]; } return x; },
    });
  }
  if (r.chance(0.5)) {
    const [what, rhythms, sizes] = r.pick([["A swing that is left alone", [2, 2.5, 3], [20, 40, 50, 80]], ["A weight on a soft spring", [4, 5, 6, 8, 10], [2, 3, 5, 8]], ["A bottle that bobs in still water", [5, 6, 8], [2, 3, 4]], ["A lamp that sways on its cable", [2, 3, 4], [5, 8, 10]]] as const);
    const w = r.pick<number>(rhythms), g = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), turns = r.pick([1, 2, 3, 5]), A = r.pick<number>(sizes), t = (2 * Math.PI * turns) / w, value = A * Math.exp(-g * t);
    if (value < 0.02 * A || value > 0.93 * A) return null;
    return either(r, {
      question: `${what} follows the part across of the arrow ${A} e^((−${g} + ${w} i) t), with t in seconds and lengths in centimeters. How long is the arrow after ${many(turns, "full turn")}?`,
      right: { value, why: `${turns === 1 ? "One turn takes" : `${turns} turns take`} ${num(t, 4)} s. In that time the length shrinks by the factor e^(−${g} × ${num(t, 4)}) = ${num(value / A)}.` },
      wrong: [
        { value: A * Math.exp(-g), why: "That is the length after one second, not after the turning is done.", mistake: "not-asked", work: [`${A} × e^(−${g}) = ${num(A * Math.exp(-g))}`] },
        { value: A * Math.exp(-g * turns), why: `The ${g} belongs to each second, not to each turn.`, mistake: "two-scales", work: [`${A} × e^(−${g} × ${turns}) = ${num(A * Math.exp(-g * turns))}`] },
        { value: Math.max(A * (1 - g * t), 0), why: "You took the same amount away in every second. It is the same share each time.", mistake: "grows-evenly", work: [`${g} × ${num(t, 4)} = ${num(g * t, 4)} times the start has gone`, g * t >= 1 ? "so nothing would be left" : `${A} × (1 − ${num(g * t, 4)}) = ${num(A * (1 - g * t))}`] },
        { value: A * Math.exp(g * t), why: "The minus in the power is missing. This arrow would grow.", mistake: "lost-minus", work: [`${A} × e^${num(g * t, 4)} = ${num(A * Math.exp(g * t))}`] },
      ],
      typed: { unit: "cm", hint: `Split the power: one factor shrinks, the other turns. How many seconds do ${many(turns, "full turn")} take?` },
      solution: [`Powers add, so the arrow is ${A} × e^(−${g} t) × e^(${w} i t). The first factor shrinks it, the second turns it.`, `It turns by ${w} radians in each second. ${turns === 1 ? "One full turn is" : `${turns} full turns are`} ${num(2 * Math.PI * turns, 4)} radians, and that takes ${num(2 * Math.PI * turns, 4)} ÷ ${w} = ${num(t, 4)} s.`, `In that time the length becomes ${A} × e^(−${g} × ${num(t, 4)}) = ${A} × e^(−${num(g * t, 4)}) = ${num(value)} cm.`],
      sense: `It points to the right again, just as at the start, but it is ${num(100 - (value / A) * 100, 2)} percent shorter.`,
      proof: () => { const n = 200000, h = t / n; let [x, y] = [A, 0]; for (let i = 0; i < n; i++) { const [mx, my] = [x + (h / 2) * (-g * x - w * y), y + (h / 2) * (-g * y + w * x)]; [x, y] = [x + h * (-g * mx - w * my), y + h * (-g * my + w * mx)]; } return Math.hypot(x, y); },
    });
  }
  if (r.chance(0.5)) {
    const simple = SIDES.filter((x) => x[2] !== 10 && x[2] !== 15), [p, q, h] = r.pick(simple), [s, t, l] = r.pick(simple), minus = r.chance(0.4), m = minus ? -1 : 1, value = (p * s - m * q * t) / (h * l);
    if (Math.abs(value) < 0.05 || p * t === q * s) return null;
    const [f1, f2, f3, f4] = [`${p}/${h}`, `${q}/${h}`, `${s}/${l}`, `${t}/${l}`];
    return either(r, {
      question: `For an angle a, cos a = ${f1} and sin a = ${f2}. For an angle b, cos b = ${f3} and sin b = ${f4}. Use e^(i (a ${minus ? "−" : "+"} b)) = e^(i a) × e^(${minus ? "−" : ""}i b) to find cos(a ${minus ? "−" : "+"} b).`,
      right: { value, why: `The real part of (${f1} + ${f2} i)(${f3} ${minus ? "−" : "+"} ${f4} i) is ${p * s}/${h * l} ${minus ? "+" : "−"} ${q * t}/${h * l} = ${num(p * s - m * q * t)}/${h * l}.` },
      wrong: [
        { value: (p * s + m * q * t) / (h * l), why: `The product of the two parts with i contains i², which is −1. ${minus ? "With the minus of the second angle that makes a plus." : "So it is taken away."}`, mistake: "lost-minus", work: [`${p * s}/${h * l} ${minus ? "−" : "+"} ${q * t}/${h * l} = ${num((p * s + m * q * t) / (h * l))}`] },
        { value: p / h + m * (s / l), why: `You ${minus ? "took the cosines away from each other" : "added the cosines"}. ${minus ? "The angles are taken away because one arrow is divided by the other" : "The angles add because the arrows multiply"}.`, mistake: "add-or-multiply", work: [`${f1} ${minus ? "−" : "+"} ${f3} = ${num(p / h + m * (s / l))}`] },
        { value: (p * s) / (h * l), why: "You multiplied only the parts across. The two parts with i also give an ordinary number.", mistake: "pairs-only", work: [`${f1} × ${f3} = ${num((p * s) / (h * l))}`] },
        { value: (q * s + m * p * t) / (h * l), why: "That is the part with i, the sine of the angle.", mistake: "not-asked", work: [`${q * s}/${h * l} ${minus ? "−" : "+"} ${p * t}/${h * l} = ${num((q * s + m * p * t) / (h * l))}`] },
      ],
      typed: { unit: "", hint: "Write each arrow as across plus i times up. Multiply out and keep what has no i." },
      solution: [`Write the arrows with their parts: (${f1} + ${f2} i)(${f3} ${minus ? "−" : "+"} ${f4} i).`, `Without i there are two products: ${f1} × ${f3} = ${p * s}/${h * l}, and ${minus ? "−" : ""}${f2} × ${f4} × i², which is ${minus ? "+" : "−"}${q * t}/${h * l}.`, `Together ${num(p * s - m * q * t)}/${h * l} = ${num(value)}. The product is e^(i (a ${minus ? "−" : "+"} b)), and its real part is cos(a ${minus ? "−" : "+"} b).`],
      sense: `The angles are ${num(Math.acos(p / h) / rad)}° and ${num(Math.acos(s / l) / rad)}°. ${minus ? "Their difference is" : "Together they make"} ${num(Math.acos(p / h) / rad + m * (Math.acos(s / l) / rad))}°, and a cosine ${value > 0 ? "above" : "below"} zero fits that.`,
      proof: () => Math.cos(Math.acos(p / h) + m * Math.acos(s / l)),
    });
  }
  const n = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40]), part = r.pick([1, 0.5]), th = 2 * Math.PI * part, e = th / n, one = Math.hypot(1, e), value = one ** n;
  if (value > 40) return null;
  return either(r, {
    question: `You want to turn an arrow of length 1 through ${part === 1 ? "a full turn" : "half a turn"}, ${num(th)} radians, in ${n} equal steps. In each step you multiply it by 1 + ${num(e, 4)} i. How long is it at the end?`,
    right: { value, why: `One step makes it √(1 + ${num(e, 4)}²) = ${num(one, 4)} times as long. ${n} steps give ${num(one, 6)}${raised(n)} = ${num(value)}.` },
    wrong: [
      { value: 1, why: "That would be so for a true turn, e^(i θ). The step 1 + i θ goes straight sideways, so each one makes the arrow a little too long.", mistake: "not-asked", work: ["a true turn keeps the length 1"] },
      { value: 1 + n * (one - 1), why: "You added the extra lengths. But each step makes the arrow longer by the same factor, not by the same amount.", mistake: "grows-evenly", work: [`1 + ${n} × ${num(one - 1, 4)} = ${num(1 + n * (one - 1))}`] },
      { value: one, why: `That is after one step. There are ${n}.`, mistake: "not-asked", work: [`√(1 + ${num(e, 4)}²) = ${num(one, 4)}`] },
      { value: (1 + e) ** n, why: "You used the i as a plain 1. The step goes sideways, so its length comes from Pythagoras.", mistake: "sides-added", work: [`(1 + ${num(e, 4)})${raised(n)} = ${num((1 + e) ** n)}`] },
    ],
    typed: { unit: "", hint: `How long is 1 + ${num(e, 4)} i? In a product the lengths multiply.` },
    solution: [`The number 1 + ${num(e, 4)} i goes 1 across and ${num(e, 4)} up. Its length is √(1 + ${num(e * e, 4)}) = ${num(one, 5)}.`, `Lengths multiply, so ${n} steps give ${num(one, 6)}${raised(n)}.`, `That is ${num(value)}.`],
    sense: `With ${n * 10} steps it would be only ${num(Math.hypot(1, e / 10) ** (n * 10))}. Tiny steps make a true circle.`,
    proof: () => { let [x, y] = [1, 0]; for (let i = 0; i < n; i++) [x, y] = [x - e * y, y + e * x]; return Math.hypot(x, y); },
  });
};

/** Each equation with its highest power and all its pieces: the number in front, and the power. */
const POLY = [["x² + x + 5", 2, [[1, 2], [1, 1], [5, 0]]], ["x³ + 2 x + 4", 3, [[1, 3], [2, 1], [4, 0]]], ["x⁴ + 3 x² + 9", 4, [[1, 4], [3, 2], [9, 0]]], ["x⁶ + x + 2", 6, [[1, 6], [1, 1], [2, 0]]], ["x⁵ − 4 x² + 1", 5, [[1, 5], [-4, 2], [1, 0]]], ["x⁷ + 5 x³ + 8", 7, [[1, 7], [5, 3], [8, 0]]], ["2 x³ − 7 x + 6", 3, [[2, 3], [-7, 1], [6, 0]]], ["x⁸ + x⁵ + 3", 8, [[1, 8], [1, 5], [3, 0]]], ["3 x⁴ + x − 2", 4, [[3, 4], [1, 1], [-2, 0]]]] as const;
const sheet: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const n = r.int(2, 6), A = r.pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 72, 80, 90, 100, 110]), value = n * A;
      if (value >= 360) return null;
      return either(r, {
        question: `An arrow x points at ${A}°. At which angle does x${raised(n)} point?`,
        right: { value, why: `x${raised(n)} is ${n} factors of x, and each one turns by ${A}°: ${n} × ${A} = ${value}°.` },
        wrong: [
          { value: A, why: `That is where x itself points. In x${raised(n)} there are ${n} factors, and each of them turns the arrow on.`, mistake: "not-asked", work: [`x points at ${A}°`] },
          { value: full(A + n), why: `You added the power to the angle. It says how many times the angle is used.`, mistake: "add-or-multiply", work: [`${A} + ${n} = ${A + n}`] },
          { value: A / n, why: `That is the way back: an arrow at ${num(A / n)}° has its power at ${A}°.`, mistake: "wrong-way", work: [`${A} ÷ ${n} = ${num(A / n)}`] },
        ],
        typed: { unit: "°", hint: "When arrows multiply, their angles add. How many factors are there?" },
        solution: ["When arrows multiply, their angles add.", `x${raised(n)} has ${n} factors, all at ${A}°. So the angle is ${row(A, n).replace(/×/g, "+")} = ${value}°.`],
        sense: `Turn x by one degree, and x${raised(n)} turns by ${n}. It always runs ${n} times as far.`,
        proof: () => { const [s, t] = [Math.cos(A * rad), Math.sin(A * rad)]; let [x, y] = [1, 0]; for (let i = 0; i < n; i++) [x, y] = [x * s - y * t, x * t + y * s]; return full(Math.atan2(y, x) / rad); },
      });
    }
    if (kind === 1) {
      const n = r.int(3, 9), c = r.pick([1, 2, 5, 7, 10, 16]), plus = r.chance(0.5);
      return {
        question: `How many solutions does the equation x${raised(n)} = ${plus ? c : `−${c}`} have among the complex numbers?`,
        right: { value: n, why: `The arrow x${raised(n)} turns ${n} times as fast as x. While x goes around once, it points the right way ${n} times.` },
        wrong: [
          { value: n % 2 ? 1 : 2, why: n % 2 ? "One of them lies on the line of ordinary numbers. The others are elsewhere on the sheet." : plus ? "Two of them lie on the line, one with plus and one with minus. The others are elsewhere on the sheet." : "They come in pairs, but there is more than one pair.", mistake: "along-the-line", work: [n % 2 || plus ? "looking right and left only" : "two solutions, as for x² = −1"] },
          ...(n % 2 === 0 && !plus ? [{ value: 0, why: `No ordinary number solves it, for an even power is never below zero. But the sheet has other directions.`, mistake: "along-the-line" }] : []),
          ...(n % 2 ? [{ value: n - 1, why: "That is how many lie beside the line. The one on the line counts as well.", mistake: "not-asked", work: [`${n} − 1 = ${n - 1}`] }] : []),
          { value: 2 * n, why: "Plus and minus are already among the directions. They do not count twice.", mistake: "along-the-line", work: [`2 × ${n} = ${2 * n}`] },
        ],
        typed: { unit: "", hint: `Let x go once around a circle of the right size. How often does x${raised(n)} point in the wanted direction?` },
        solution: [`The length is easy: x must be so long that ${n} factors of it give ${c}. One length does that.`, `Now the direction. While x goes around once, x${raised(n)} goes around ${n} times, and it points the way of ${plus ? c : `−${c}`} once in each round.`, `So there are ${n} directions, and ${n} solutions.`],
        sense: "As many solutions as the highest power says. That holds for every equation of this kind, if a double solution is counted twice.",
        proof: () => { let found = 0; for (let j = 0; j < 3600; j++) { const at = (a: number) => Math.sin(n * a * rad - (plus ? 0 : Math.PI)), a = j / 10 + 0.013; if (at(a) <= 0 && at(a + 0.1) > 0) found++; } return found; },
      };
    }
    const [text, big, pieces] = r.pick(POLY), L = r.pick([1000, 10000, 1e6]);
    return {
      question: `The arrow x goes once around a circle of radius ${num(L)}. How many times does the arrow ${text} go around zero meanwhile?`,
      right: { value: big, why: `So far out, the piece with x${raised(big)} is so much longer than the rest that it alone decides. It turns ${big} times as far as x.` },
      wrong: [
        { value: 1, why: `x goes around once. But its power x${raised(big)} turns ${big} times as fast.`, mistake: "not-asked", work: ["one round of x"] },
        { value: 2 * big, why: "One round for each factor of x is enough.", mistake: "add-or-multiply", work: [`2 × ${big}`] },
        { value: big + 1, why: `The start and the end of the round are the same place. There are ${big} rounds between them.`, mistake: "counted-the-posts", work: [`${big} + 1`] },
      ],
      typed: { unit: "times", hint: "Which of the pieces is by far the longest arrow out there?" },
      solution: [`Far out the piece with x${raised(big)} is enormously much longer than all the others together. They only make the tip tremble a little.`, `So count the turns of x${raised(big)}: its angle is ${big} times the angle of x.`, `One round of x makes ${big} rounds.`],
      sense: "Shrink the circle to a point, and no round is left. On the way the loop must have crossed zero, and there a solution lies.",
      // Another way: walk x around the circle, add up all the pieces of the arrow, and follow its angle.
      proof: () => {
        const angleAt = (a: number) => { let [u, v] = [0, 0]; for (const [front, n] of pieces) { u += front * L ** n * Math.cos(n * a); v += front * L ** n * Math.sin(n * a); } return Math.atan2(v, u); };
        let sum = 0, old = angleAt(0);
        for (let j = 1; j <= 720; j++) { const now = angleAt((2 * Math.PI * j) / 720); sum += now - old - 2 * Math.PI * Math.round((now - old) / (2 * Math.PI)); old = now; }
        return Math.round(sum / (2 * Math.PI));
      },
    };
  }
  if (level === 2) {
    const n = r.int(2, 6), root = r.pick([2, 3, 1, 4, 0.5, 10]), C = root ** n, plus = r.chance(0.35);
    if (C > 1e6 || (n === 2 && plus)) return null;
    const first = plus ? 360 / n : 180 / n;
    const which = r.pick(["first", "gap"] as const), value = which === "gap" ? 360 / n : first;
    return either(r, {
      question: which === "gap" ? `All solutions of x${raised(n)} = ${plus ? "" : "−"}${num(C)} lie on a circle. What is the angle between two neighbors?` : plus ? `The equation x${raised(n)} = ${num(C)} has the solution ${num(root)}, which points at 0°. Turn to the left. At which angle does the next solution point?` : `You look for the solutions of x${raised(n)} = −${num(C)}. Begin with an arrow x that points to the right, at 0°, and turn it to the left. At which angle does the first solution point?`,
      right: { value, why: which === "gap" ? `x${raised(n)} must have turned by a full 360° from one solution to the next. So x itself turns by 360 ÷ ${n} = ${num(value)}°.` : plus ? `x${raised(n)} has to point right again, after a full turn. So x turns by 360 ÷ ${n} = ${num(value)}°.` : `−${num(C)} points to the left, at 180°. ${n} equal turns must add up to that, so 180 ÷ ${n} = ${num(value)}°.` },
      wrong: [
        { value: which === "gap" || plus ? 180 / n : 360 / n, why: which === "gap" || plus ? "Half a turn brings the power to the opposite side. It has to come all the way around." : "A full turn brings the power back to the right side, to a plus. For a minus you need half a turn.", mistake: "lost-minus", work: [`${which === "gap" || plus ? 180 : 360} ÷ ${n}`] },
        { value: 180, why: "You looked only right and left. On the sheet there are solutions in between.", mistake: "along-the-line", work: ["plus and minus, half a turn apart"] },
        { value: 90, why: `A quarter turn squares to a minus. But here ${n} factors turn, not 2.`, mistake: "i-as-ordinary", work: ["i points at 90°"] },
        { value: 360 / (n + 1), why: `Around a circle there are as many gaps as places, ${n} of each.`, mistake: "counted-the-posts", work: [`360 ÷ ${n + 1}`] },
      ],
      typed: { unit: "°", hint: `x${raised(n)} turns ${n} times as far as x. How far does it have to turn?` },
      solution: [`When x turns by some angle, x${raised(n)} turns by ${n} times that angle.`, which === "gap" || plus ? `From one solution to the next the power must come back to the same place, after 360°.` : `The power has to point to the left, and that is 180°.`, `So x turns by ${which === "gap" || plus ? 360 : 180} ÷ ${n} = ${num(value)}°.`],
      sense: n === 2 ? "The two solutions stand opposite each other." : `The ${n} solutions share the circle evenly, like the marks on a clock with ${n} hours.`,
      proof: () => { const goal = plus ? 0 : 180, hits: number[] = []; for (let a = 1; a < 7200; a++) if (Math.abs(full(n * (a / 20) - goal + 180) - 180) < 1e-9) hits.push(a / 20); return which === "gap" ? hits[1] - hits[0] : hits[0]; },
    });
  }
  if (r.chance(0.35)) {
    const c = r.pick([1, 2, 3, 4, 5, 6, 8]), h = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), value = c - h * h;
    if (value <= 0) return null;
    return either(r, {
      question: `At x = 0 the arrow p = x² + ${c} is ${c} long. You walk ${num(h)} straight up on the sheet, to x = ${im(h)}. How long is p now?`,
      right: { value, why: `(${im(h)})² = −${num(h * h)}, so p = ${c} − ${num(h * h)} = ${num(value)}. It got shorter.` },
      wrong: [
        { value: c + h * h, why: "That is what a step to the right or to the left does. Straight up, i² brings a minus.", mistake: "lost-minus", work: [`${c} + ${num(h * h)} = ${num(c + h * h)}`] },
        { value: Math.abs(c - h), why: `You took the step itself away. In x² it counts with its square, ${num(h * h)}.`, mistake: "grows-evenly", work: [`${c} − ${num(h)} = ${num(Math.abs(c - h))}`] },
        { value: Math.hypot(c, h), why: `That is the length of ${c} + ${im(h)}. In p the x is squared first, and then it lies on the line.`, mistake: "not-asked", work: [`√(${c}² + ${num(h)}²) = ${num(Math.hypot(c, h))}`] },
      ],
      typed: { unit: "", hint: "Square the step first. What does i² do?" },
      solution: [`x² = (${im(h)})² = ${num(h * h)} × i² = −${num(h * h)}.`, `So p = ${c} − ${num(h * h)} = ${num(value)}.`, "Straight up, x² points against the number that stands there, and p gets shorter."],
      sense: `On the line, ${num(h)} to the right or left would give ${num(c + h * h)}. Zero is reached at x = ${c === 1 ? "i" : c === 4 ? "2 i" : `√${c} i`}.`,
      proof: () => Math.hypot(byTurning(0, h, 0, h)[0] + c, byTurning(0, h, 0, h)[1]),
    });
  }
  const second = r.chance(0.45), phi = r.int(1, 35) * 10, beta = r.int(0, 34) * 10, half = full(phi + 180 - beta), value = second ? half / 2 : half;
  if (value === 0 || (second && half < 20) || full(beta) === 0) return null;
  const how = second ? "C h²" : "B h", name = second ? "C" : "B", spin = second ? "twice the angle of h" : "the angle of h";
  return either(r, {
    question: `Near some place on the sheet an equation gives the arrow p = A + ${how}, and more terms that are far smaller${second ? ". (The term with h alone happens to be zero there.)" : "."} A points at ${phi}° and ${name} at ${beta}°. In which direction must the small step h go, so that p gets shorter as quickly as possible? ${second ? "Give the angle between 0° and 180°." : "Give the angle between 0° and 360°."}`,
    right: { value, why: `${how} must point against A, at ${full(phi + 180)}°. Its angle is ${beta}° plus ${spin}. So ${second ? "h points at half of" : "h points at"} ${half}°${second ? `, which is ${num(value)}°` : ""}.` },
    wrong: [
      { value: second ? half : full(phi + 180), why: second ? `That is what h² has to turn. h itself turns half as far.` : `That is where ${how} has to point. But ${name} adds ${beta}° of its own.`, mistake: "not-asked", work: [second ? `${full(phi + 180)} − ${beta}` : `opposite to ${phi}°`] },
      { value: second ? full(phi - beta) / 2 : full(phi - beta), why: `Then ${how} would point the same way as A, and p would get longer. It has to point against A.`, mistake: "lost-minus", work: [`${phi} − ${beta}${second ? ", halved" : ""}`] },
      { value: second ? full(phi + 180 + beta) / 2 : full(phi + 180 + beta), why: `You added the angle of ${name}. It is there already, so h has to turn less, not more.`, mistake: "wrong-way", work: [`${phi} + 180 + ${beta}${second ? ", halved" : ""}`] },
    ].filter((w) => w.value > 0),
    typed: { unit: "°", hint: `Where must ${how} point? And how is its angle made up from ${name} and h?` },
    solution: [`p gets shortest when ${how} points straight against A. A points at ${phi}°, so ${how} must point at ${phi} + 180${phi >= 180 ? ` − 360` : ""} = ${full(phi + 180)}°.`, `Angles add in a product. The angle of ${how} is ${beta}° plus ${spin}.`, `So ${spin} is ${full(phi + 180)} − ${beta}${full(phi + 180) < beta ? " + 360" : ""} = ${half}°.`, ...(second ? [`h points at ${half} ÷ 2 = ${num(value)}°. The opposite direction, ${num(value + 180)}°, does it as well.`] : [])],
    sense: `Such a direction can always be found, as long as there is an arrow A left. So a place where p is shortest, but not zero, cannot exist.`,
    proof: () => { let best = 9, at = 0; for (let j = 0; j < (second ? 1800 : 3600); j++) { const a = (j / 10) * rad, t = beta * rad + (second ? 2 : 1) * a, long = Math.hypot(Math.cos(phi * rad) + 0.01 * Math.cos(t), Math.sin(phi * rad) + 0.01 * Math.sin(t)); if (long < best - 1e-12) { best = long; at = j / 10; } } return at; },
  });
};

/** Things whose place can be read off a ruler, with the unit that fits. */
const PLACES = [["a child on a swing", "centimeters", "cm"], ["a block on a spring", "millimeters", "mm"], ["a weight on a string", "centimeters", "cm"], ["a lamp that hangs from the ceiling", "centimeters", "cm"], ["a floor that shakes under a machine", "thousandths of a millimeter", "thousandths of a mm"]] as const;
const SWINGS = ["a child on a swing", "a block on a spring", "a weight on a string", "a lamp that hangs from the ceiling", "the tip of a tuning fork"] as const;
const shadow = fromCases({
  1: [
    (r) => {
      const [p, q, h] = r.pick(SIDES), [what, units, u] = r.pick(PLACES);
      return {
        question: `The turning arrow behind ${what} is ${p} + ${q} i at this moment, in ${units}. Where is the real thing now?`,
        right: [`${p} ${u} from its place of rest`, "The position is the part across. The other part only helps with the sums."],
        wrong: [[`${h} ${u} from its place of rest`, `${h} is the length of the arrow. That is how far out it will get, not where it is now.`, "not-asked", [`√(${p}² + ${q}²) = ${h}`]], [`${p + q} ${u} from its place of rest`, "The two parts do not add up to a position. Only the part across is one.", "sides-added", [`${p} + ${q} = ${p + q}`]], [`${p} ${u} across and ${q} ${u} up in the air`, "The arrow lives on a sheet of paper. The real thing goes only back and forth.", "tool-for-thing"]],
        solution: ["The arrow turns on a sheet of paper. The real thing goes back and forth like its shadow on the line.", `The shadow is the part across: ${p} ${u}.`],
        sense: `It lies between 0 and ${h} ${u}, the farthest it can get.`,
        because: `Position is something you measure with a ruler, one ordinary number. The part ${q} i is not on the ruler.`,
      };
    },
    (r) => {
      const what = r.pick(SWINGS);
      return {
        question: `In the arrow behind ${what} there is a part with an i. What does this part say about the motion?`,
        right: ["Nothing by itself. It is there to keep the sums short", "The arrow is a tool. We take its part across at the end and forget the rest."],
        wrong: [["It is a part of the motion that is too small to see", "You could measure as finely as you like and would find only the motion back and forth.", "tool-for-thing"], ["It is what the air around it does", "The arrow belongs to one thing alone, and it would be the same without any air.", "tool-for-thing"]],
        solution: ["Everything that can be seen is one position at each moment, an ordinary number.", "The arrow has two parts, so one of them must be extra. We added it because an arrow that turns is easier to handle than a cosine."],
        sense: "You could just as well have used the mirror image, with −i. The motion would come out the same.",
        because: "The whole motion can be worked out with cosines alone, and then there is no part with an i anywhere.",
      };
    },
    (r) => {
      const [one, two] = r.some(PEOPLE, 2), what = r.pick(SWINGS);
      return {
        question: `${one} works out the motion of ${what} with cosines only. ${two} uses a turning arrow and takes the part across at the end. How do their answers compare?`,
        right: ["They are the same at every moment", "The part across of the arrow is the cosine. Only the way there is shorter."],
        wrong: [[`${two}'s answer is more accurate`, "Both are exact. The arrow saves work, not errors.", "tool-for-thing"], [`${two}'s answer has an extra imaginary part of the motion`, `${two} takes only the part across, and that is an ordinary number.`, "tool-for-thing"]],
        solution: ["The arrow is e^(iωt) = cos ωt + i sin ωt.", `Its part across is cos ωt, and that is just what ${one} uses.`],
        sense: "If two correct ways gave different answers, one of them would not be correct.",
        because: "Both start from the same law and the same starting position, and a law with a given start has only one motion.",
      };
    },
    {
      question: "Someone says: \"Imaginary numbers are not real, so nothing true can come out of them.\" What is the best reply?",
      right: ["They follow strict rules, and their answers can be checked", "The name is unlucky, and that is all. Minus numbers were once called absurd in the same way."],
      wrong: [["That is right, so physicists use them only for rough estimates", "The answers are exact. Take the part across, and it can be compared with a measurement.", "tool-for-thing"], ["They became real when i was measured in an experiment", "Nobody measures i. It was made up, with one rule, like the minus numbers before it.", "tool-for-thing"]],
      solution: ["i was invented with one property, i² = −1, and all the old rules were kept.", "Whatever follows from it follows strictly. For example (2 + i)(2 − i) = 5, an ordinary true sum.", "\"Imaginary\" is only an old name."],
      sense: "You have never seen a minus apple either. Still −3 is useful for a debt.",
      because: "With i the rule for adding powers gives the sines and cosines of triangles, and anybody can check those with a ruler.",
    },
  ],
  2: [
    (r) => {
      const [p, q, h] = r.pick(SIDES), [what, units, u] = r.pick(PLACES);
      return {
        question: `Behind ${what} an arrow turns without getting shorter. Just now it is ${p} + ${q} i, in ${units}. How far from its place of rest will the real thing get?`,
        right: [`${h} ${u}`, `The arrow is √(${p}² + ${q}²) = ${h} long. When it lies flat, all of that is part across.`],
        wrong: [[`${p} ${u}`, "That is where it is now. The arrow turns on, and its part across changes.", "not-asked", [`part across now: ${p}`]], [`${p + q} ${u}`, "Across and up are two sides of a triangle. The arrow is the third.", "sides-added", [`${p} + ${q} = ${p + q}`]]],
        solution: ["The position is the part across of the turning arrow.", "It is largest at the moment when the arrow lies flat, and then it is as large as the arrow is long.", `The length is √(${p}² + ${q}²) = ${h} ${u}.`],
        sense: "In the last lesson this was the rule for a start with a shove: the position and v₀/ω are the two sides.",
        because: `Turning keeps the length. So at some moment the arrow is ${h} + 0 i, and nothing larger than ${h} is ever possible.`,
      };
    },
    (r) => {
      const [what, right, rhythms, rates] = r.pick([["A plucked guitar string that dies away", 0, [690, 1230, 2070], [1, 2, 3]], ["A pendulum clock that is wound up and keeps going", 1, [3.14, 6.28], [0.1, 0.2]], ["A cup of tea that cools down to the warmth of the room", 2, [2, 3, 5], [0.04, 0.05, 0.1]], ["A loudspeaker that starts to howl, louder and louder", 3, [2000, 3000, 5000], [5, 10, 20]], ["A car that bounces after a bump, less and less", 0, [7, 8, 9], [1, 2]]] as const);
      const w = num(r.pick<number>(rhythms)), g = r.pick<number>(rates);
      const powers = [`(−${g} + ${w} i) t`, `${w} i t`, `−${g} t`, `(${g} + ${w} i) t`], why = ["It swings, so there is an i. It dies away, so there is a minus in the part without i.", "It swings and stays as strong as it is. So only the part with i is there.", "It does not swing at all, it only shrinks. So there is no i.", "It swings, and it grows. So the part without i is above zero."];
      const not = ["This one would swing and die away.", "This one would swing on forever with the same strength.", "Without an i there is no swinging, only shrinking.", "Without a minus it would grow."];
      return {
        question: `${what}. The arrow behind it is e to some power. Which power fits?`,
        right: [powers[right], why[right]],
        wrong: r.shuffle([0, 1, 2, 3].filter((j) => j !== right)).map((j) => [powers[j], not[j], j === 3 || right === 3 ? "lost-minus" : "i-as-ordinary"] as [string, string, string]),
        solution: ["Split the power. The part without i makes the arrow longer or shorter, the part with i turns it.", `Does it go back and forth? ${right === 2 ? "No, so there is no i." : "Yes, so there is a part with i."}`, `Does it get weaker, stronger, or neither? ${["Weaker, so the other part has a minus.", "Neither, so there is no other part.", "Weaker, so there is a minus.", "Stronger, so the other part is above zero."][right]}`],
        sense: "One rule, multiply by the same number in every second, gives all four kinds of motion.",
        because: `After a second the arrow has been multiplied by one number. ${["Here it must turn the arrow and shorten it.", "Here it must turn the arrow and keep its length.", "Here it must shorten the arrow without turning it.", "Here it must turn the arrow and lengthen it."][right]}`,
      };
    },
    (r) => {
      const what = r.pick(SWINGS);
      return {
        question: `At one moment ${what} passes its place of rest at full speed. What about the turning arrow behind it?`,
        right: ["It points straight up or down, as long as ever", "Its part across is zero just then, but the arrow itself is not."],
        wrong: [["It has shrunk to zero, and then it grows again", "With no arrow left the motion would be over. The arrow keeps its length, and only its shadow is zero.", "tool-for-thing"], ["It lies flat, to the right or to the left", "Then the part across would be as large as possible, and the thing would be at its farthest point.", "wrong-way"]],
        solution: ["The place of rest means position zero, so the part across is zero.", "An arrow with no part across points straight up or straight down.", "Its length does not change while it turns. So it is as long as before."],
        sense: "The part that has gone from the position is now in the speed. A quarter turn later it is the other way around.",
        because: "A quarter turn after the farthest point, where it lay flat, the arrow must stand at a right angle to the line.",
      };
    },
    (r) => {
      const late = r.chance(0.5), what = r.pick(["pendulums", "blocks on springs", "tuning forks", "swings"]);
      return {
        question: `Two ${what} move at the same pace and equally far. The second one is always a quarter of a cycle ${late ? "behind" : "ahead of"} the first. How do you get the second arrow from the first?`,
        right: [`Multiply it by ${late ? "−i" : "i"}`, `That is a quarter turn ${late ? "back" : "on"}, and the length stays.`],
        wrong: [[`Multiply it by ${late ? "i" : "−i"}`, `The arrows turn to the left. This would put the second one a quarter turn ${late ? "ahead" : "behind"}.`, "wrong-way"], [`Multiply it by ${late ? "−1/4" : "1/4"}`, "That would make the arrow only a quarter as long. A quarter of a cycle is an angle, not a size.", "add-or-multiply"], ["Multiply it by −1", "That is half a turn. The two would then always be on opposite sides.", "i-as-ordinary"]],
        solution: ["The arrows turn to the left as time goes on. A full cycle is a full turn.", `A quarter of a cycle ${late ? "behind means a quarter turn to the right" : "ahead means a quarter turn to the left"}.`, `Multiplying by ${late ? "−i" : "i"} does just that, and it does not change the length.`],
        sense: "Do it four times, and the second one is in step with the first again.",
        because: `Take the moment when the first arrow is 1. ${late ? "The second one will be there a quarter of a cycle later, so now it still points down, at −i" : "The second one was there a quarter of a cycle ago, so now it already points up, at i"}.`,
      };
    },
  ],
  3: [
    (r) => {
      const [p, q, h] = r.pick(SIDES.filter((s) => s[2] < 18));
      return {
        question: `The energy stored in a spring goes with the square of the position. The arrow behind the motion is ${p} + ${q} i just now. Which number is the square of the position?`,
        right: [`${p * p}`, `First take the part across, ${p}. Then square it.`],
        wrong: [[num(p * p - q * q), `You squared the arrow and then took the part without i. In the square the other part comes back in as −${q * q}.`, "tool-for-thing", [`(${p} + ${q} i)² = ${cx(p * p - q * q, 2 * p * q)}`]], [`${h * h}`, "That is the square of the whole length. It belongs to the farthest point, not to this moment.", "not-asked", [`${p}² + ${q}² = ${h * h}`]]],
        solution: [`The real position is the part across, ${p}.`, `Its square is ${p}² = ${p * p}.`, `Square the arrow first, and i² mixes the other part into the ordinary numbers: ${p * p} − ${q * q} = ${num(p * p - q * q)}.`, "So before you square anything, take the part across."],
        sense: q > p ? "A stored energy cannot be below zero, and that alone rules out one of the answers." : "The square of a real position can never be larger than the square of the farthest one.",
        because: `Measure the position with a ruler and you read ${p}. Whoever has never heard of i squares this number and gets ${p * p}.`,
      };
    },
    (r) => {
      const [p, q, h] = r.pick(SIDES), what = r.pick(["Two loudspeakers send the same steady tone to your ear", "Two waves of the same rhythm meet at a buoy", "Two hands push the same swing in the same rhythm", "Two radio waves of the same frequency reach an antenna"]);
      return {
        question: `${what}. The arrow of the first is ${p}, the arrow of the second is ${q} i, a quarter turn ahead. How strong is the swing that the two make together?`,
        right: [`${h}`, `Add the arrows: ${p} + ${q} i. This one turning arrow is ${h} long.`],
        wrong: [[`${p + q}`, "They would add up like that only in step. Here one is a quarter turn ahead of the other.", "sides-added", [`${p} + ${q} = ${p + q}`]], [`${p}`, "Here the second arrow is left out. At this moment it has no part across. But a quarter turn later it has all of it, and the first has none.", "tool-for-thing"]],
        solution: ["Both arrows turn at the same rate, so they keep their angle, and their sum turns along with them.", `The sum is ${p} + ${q} i, with a right angle between the two.`, `Its length is √(${p}² + ${q}²) = ${h}. So the motion goes back and forth between −${h} and ${h}.`],
        sense: `More than each one alone, and less than ${p + q}, which they would give in step.`,
        because: `The sum of the two shadows is ${p} cos ωt − ${q} sin ωt. Try angles one by one, and the largest value you find is ${h}.`,
      };
    },
    (r) => {
      const [one, two] = r.some(PEOPLE, 2);
      return {
        question: `${one} and ${two} work out a pushed swing with arrows. Both have to turn an arrow by multiplying it by i. When may they throw the imaginary part away?`,
        right: ["At the very end, after the last multiplication", "Each turn brings a part of one direction into the other. Whatever was thrown away before would be missing."],
        wrong: [["Right at the start, because it is not real anyway", "Take the arrow i. Without its imaginary part it is 0. But turned once by i it is −1, which is not 0.", "tool-for-thing"], ["After every step, to keep the numbers short", "The next quarter turn would bring that part across. If it is gone, the answer is wrong.", "tool-for-thing"]],
        solution: ["Multiplying by i turns an arrow. What pointed up now points to the left, so it has become part of the position.", "If you drop the part that points up before the turn, that piece is missing afterwards.", "So keep both parts while you multiply. Take the part across once, at the end."],
        sense: "It is like rounding: do it once, in the last line.",
        because: "Try it with (1 + i) × i. It is −1 + i, with the part across −1. If you throw the i of the first number away, you get 1 × i, with the part across 0.",
      };
    },
    {
      question: "For a swing, complex numbers are a convenience. What is different in quantum mechanics?",
      right: ["There, the law itself needs both parts of the arrow", "The law of nature is written with complex numbers. What can be measured comes from the length of the arrow, so neither part is thrown away."],
      wrong: [["Nothing. There, too, you keep the part across at the end", "In quantum mechanics the part across alone has no meaning. It is the length that counts.", "tool-for-thing"], ["There, instruments show imaginary numbers", "Every instrument shows ordinary numbers. The arrows stand in the law, before anything is measured.", "tool-for-thing"]],
      solution: ["For the swing we had an ordinary law. We added the second part to it to make the sums short.", "In quantum mechanics nobody adds it. The law that says how an arrow turns has an i in it from the start.", "What we see in experiments is then found from the lengths of arrows, and a length needs both parts."],
      sense: "You will meet these arrows in the third part of the course. They are the same ones as here.",
      because: "Take the arrow i. Its part across is 0, but its length is 1. For a swing it means \"in the middle just now\", and in quantum mechanics it means a full share of the chance.",
    },
    (r) => {
      const [what, w] = r.pick([["a child on a swing", r.pick([2, 3])], ["a block on a spring", r.pick([4, 5, 6])], ["a weight on a string", r.pick([3, 4, 5])], ["a lamp that hangs from the ceiling", r.pick([2, 3, 4])]] as const);
      return {
        question: `The arrow behind ${what} is e^(${w} i t). In a tiny time s it gets multiplied by 1 + ${w} i s. What does this say about the speed of the motion?`,
        right: [`Its arrow is ${w} times as long and a quarter turn ahead`, `The change in the time s is ${w} i s times the arrow. Divide by s, and that is the rate of change.`],
        wrong: [[`Its arrow is ${w} times the first one and points the same way`, "The i has been left out. Then the thing would be fastest at its farthest point, where it stands still.", "i-as-ordinary"], [`Its arrow is 1 + ${w} i times the first one`, "That gives the new position after the time s. The speed belongs to the change alone, without the 1.", "factor-for-growth"]],
        solution: [`New arrow = arrow × (1 + ${w} i s) = arrow + ${w} i s × arrow.`, `The change is ${w} i s × arrow, and it happens in the time s. So the rate of change is ${w} i × arrow.`, `The ${w} makes it ${w} times as long. The i turns it on by a quarter turn.`],
        sense: "At the farthest point the arrow lies flat. The arrow of the speed then stands upright, so its part across is zero. And there the thing does stand still.",
        because: `In numbers: the position is cos ${w}t and the speed is −${w} sin ${w}t. A sine is a cosine a quarter of a cycle away.`,
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "powers", name: "Powers that are zero, minus or a fraction",
    spot: "A power is 0, below zero or a fraction, or something grows by the same factor again and again.",
    teach: [
      "Think of a staircase. One step up multiplies by 2, one step down divides by 2. On step 3 stands 8, on step 2 stands 4, on step 1 stands 2. Now go on down in the same way. Step 0 has 1 on it, step −1 has a half, step −2 a quarter. Nothing new had to be decided. You only kept walking.",
      "And half a step? Two half steps must do the work of one whole step. So a half step multiplies by a number that gives 2 when it is used twice. That is the square root of 2, about 1.41. Half of the factor would be 1, and two steps of \"times 1\" get you nowhere.",
      "So a power does not have to count copies. It says how far you walk on the staircase, and the rule for adding powers says only this: walk 5 steps and then 2 more, and you have walked 7.",
    ],
    see: {
      demo: { plot: "tenpower" },
      guess: "Set the power to 0.5, half way from 1 to 10. Do you expect 5, or 5.5, or something else?",
      saw: "It is 3.1623, because 3.1623 × 3.1623 is 10. Half a step is half of the way in factors, not in amounts. An even climb from 1 to 10 would be at 5.5 by then. (The straight line in the graph is another one. It only shows how the curve starts.)",
    },
    plan: ["Say what one whole step does: which factor?", "Read the power as a distance: zero is 1, a minus means divide, 1/n means that n of them make one whole step.", "For p/q take the root q first, then p copies of it.", "When things multiply, add the powers.", "Check the size: above 1 for a power above zero, between 0 and 1 below it."],
    say: {
      ask: "A friend says: \"2 to the power −1 must be −2, there is a minus.\" What do you answer?",
      points: ["Going down one step divides by 2", "From 2⁰ = 1 that leads to a half", "The rule 2¹ × 2⁻¹ = 2⁰ = 1 demands it", "Dividing never makes a number negative"],
      model: "The minus tells you which way to go, not which sign the answer has. Every step down in the power divides by 2: 4, 2, 1, and then a half. So 2 to the power −1 is a half, and however often you divide, you never get below zero. You can check it: 2 times a half is 1, just as the rule for adding powers wants, because 1 and −1 make zero.",
    },
    step: "Stuck, and how to get unstuck", make: rules,
  },
  {
    id: "logarithms", name: "A logarithm is a power",
    spot: "A logarithm is given or asked, or the question is how many times something must be doubled, halved or made ten times as large.",
    teach: [
      "How many zeros does a million have? Six. You have just taken a logarithm: 10⁶ is a million, so its logarithm to the base 10 is 6.",
      "Now multiply 100 by 1,000. Two zeros and three zeros make five zeros: 100,000. The numbers were multiplied and the zeros were added. That is the whole secret of logarithms.",
      "Numbers in between have a part of a zero, so to speak. The 2 has 0.3010 of one. So 2 × 2 × 2 has three times that, 0.903. That is a little less than 1, just as 8 is a little less than 10.",
      "Be careful with sums. 12 is 10 + 2, but its logarithm is not 1 + 0.3010. That would be the logarithm of 10 × 2, which is 20. Logarithms know how numbers multiply. About adding them they know nothing.",
    ],
    see: {
      demo: { plot: "tenpower" },
      guess: "Read off the curve at 0.30, at 0.48 and at 0.78, which is their sum. Before you look at the third one: what will it be, if the first two are nearly 2 and nearly 3?",
      saw: "It reads 1.9953, 3.0200 and 6.0256, so very nearly 2, 3 and 6. The powers added, and the numbers multiplied.",
    },
    plan: ["Say the logarithm as a question: this base to what power gives this number?", "Write the number as a product, and never as a sum.", "Each factor adds its logarithm, and each division takes one away.", "To count factors, divide the logarithm of the whole by that of one factor.", "Check: between 10 and 100 the logarithm to the base 10 lies between 1 and 2."],
    say: {
      ask: "Why could people multiply long numbers with a table and nothing but adding?",
      points: ["Each number can be written as a power of ten", "The table lists these powers", "When the numbers multiply, the powers add", "Then the table is read backward"],
      model: "Every number is 10 to some power, and the table tells you which. If I multiply two numbers, their powers of ten add. So I look up the two powers, add them, and look in the table for the number that belongs to the sum. The hard work, the multiplying, was done once by whoever made the table.",
    },
    step: "Running it backward", make: logs,
  },
  {
    id: "small-steps-of-growth", name: "Small powers, and the number e",
    spot: "Something changes by a small share, once or many times over, or e or the factor 2.3026 turns up.",
    teach: [
      "Grow something by 1 percent. Then by 1 percent again. Is that 2 percent? Nearly: 1.01 × 1.01 is 1.0201. The extra 0.01 percent is the growth of the first growth. For a few small steps you may forget it, and then growing is as easy as adding. That is what e^s ≈ 1 + s says.",
      "But take a hundred such steps, and the forgotten bits add up. Even growth would give 2 times as much. In truth it is 2.70 times. Make the steps ever smaller and more, and you get to 2.71828. This is e: what becomes of 1 when 100 percent come in as smoothly as possible.",
      "Going down is the same story. A hundred times 1 percent less leaves 37 percent and not nothing, because each time it is 1 percent of what is left.",
      "The base 10 is only in more of a hurry. It covers in one unit of the power what e covers in 2.3026 units.",
    ],
    see: {
      demo: { plot: "tenpower" },
      guess: "The second number shows the extra above 1, divided by s. At s = 1 it is 9. Guess where it goes when you move s down to 0.01.",
      saw: "It sinks to 2.329 at s = 0.01, and it would end at 2.3026. So close to zero the curve is as good as a straight line, 1 + 2.3026 s. With the base e this number would be just 1.",
    },
    plan: ["Is the base e? If it is 10, multiply the power by 2.3026 first.", "Is the power small, below about 0.05? Then the factor is 1 plus the power.", "Are there many steps? Then multiply the factors, or add the small powers and take e to the sum.", "What is asked: how much there is, or how much has come or gone? Between them stands the 1."],
    say: {
      ask: "You lose 1 percent of something every day. Why is it not gone after 100 days?",
      points: ["The share is the same each day, not the amount", "Later there is less, so 1 percent of it is less", "Each day multiplies by 0.99", "0.99 used 100 times is about e⁻¹, which is 0.37"],
      model: "It would be gone if I lost the same amount every day. But I lose 1 percent of what is left. On the first day that is a lot, and later it is less and less. Each day multiplies by 0.99, and a hundred of those make about e⁻¹, which is 0.37. So more than a third is still there, and in fact it never quite runs out.",
    },
    step: "The number e", before: { lesson: "time-and-distance", what: "How a radioactive sample loses the same share in equal times" }, make: growth,
  },
  {
    id: "multiply-out", name: "Multiplying and dividing with i",
    spot: "Two numbers such as 3 + 2 i are multiplied or divided, or an equation has the root of a minus number in it.",
    teach: [
      "Work out 12 × 13 in your head. You take 10 × 10, then 10 × 3, then 2 × 10, then 2 × 3: four pieces, 100 + 30 + 20 + 6. Each part of the first number meets each part of the second. With complex numbers it is the same table, two rows and two columns.",
      "Three of the four pieces are harmless. One is an ordinary number, two have an i. The fourth has i × i in it, and here the one new rule comes in: this is −1. So the fourth piece turns its sign around and joins the ordinary numbers.",
      "For dividing there is a trick. Take 2 + i and its mirror image 2 − i. In their product the two mixed pieces cancel, −2 i and 2 i, and what is left is 4 + 1 = 5. So you can always turn the bottom of a fraction into an ordinary number: multiply top and bottom by the mirror image.",
    ],
    see: {
      demo: { plot: "turnsteps" },
      guess: "Here an arrow 1 + i θ/n is multiplied by itself n times. Set the number of steps to 1, and the part across stays at 1. Now take 2 steps. At θ = 2 the arrow is 1 + i, used twice. Will the part across still be 1, for 1 × 1?",
      saw: "No, the curve goes down through zero just at θ = 2. The four products of (1 + i)(1 + i) are 1, i, i and i². The last one is −1, and it takes the 1 away. What is left is 2 i, and that has no part across.",
    },
    plan: ["Make a table: two parts times two parts, four products.", "Replace i² by −1. That piece changes its sign and joins the ordinary numbers.", "Collect: what has no i, and what has one.", "To divide, first multiply top and bottom by the bottom's mirror image, with the sign of i turned around.", "Check with lengths: they must multiply."],
    say: {
      ask: "Why does (2 + i)(2 − i) come out as an ordinary number, though there is an i in both?",
      points: ["There are four products", "The two with a single i cancel", "The last one is −i², which is +1", "So 4 + 1 is left"],
      model: "Multiplying out gives four pieces: 4, then −2 i, then +2 i, then −i². The two in the middle cancel, because the second number is the mirror image of the first. And −i² is +1, since i² is −1. So 4 + 1 = 5 is left. It is the square of the length of the arrow.",
    },
    step: "Stuck once more", make: times,
  },
  {
    id: "turn-and-stretch", name: "A number that turns and stretches",
    spot: "A complex number is an arrow: its length or direction is asked, or arrows are multiplied, divided or raised to a power.",
    teach: [
      "Put two fingers on a photo on your phone. Pull them apart and the photo gets larger. Twist them and it turns. Every such move is made of these two things, and multiplying by a complex number is just such a move. The length of its arrow says how much larger, and its angle says how far around.",
      "Do two moves one after the other. Make it 2 times as large, then 3 times: it is now 6 times as large. Turn it by 30 degrees, then by 50: it is now turned by 80. So lengths multiply and angles add. Nobody has to learn that by heart who has ever held a phone.",
      "The number i is the move \"a quarter turn, no larger\". Undo it, and you have a quarter turn the other way. That is 1 ÷ i, and it is −i. Do it twice, and the photo stands on its head. That is −1.",
    ],
    see: {
      demo: { plot: "spiral" },
      guess: "In every unit of time this arrow is multiplied by the same number, which turns it by 2 radians and makes it a little shorter. Set the growth to zero. How will the two curves look, and what does a growth of 0.1 do to them?",
      saw: "Without growth both curves swing between −2 and 2 forever: only turning, no stretching. With 0.1 they swing at the same pace, but wider every time, until they leave the picture. The pace belongs to the turning, the width to the stretching.",
    },
    plan: ["Find the length of each arrow by Pythagoras, and its angle from a sketch.", "Multiplying: multiply the lengths, add the angles. Dividing: divide, and take away.", "For a power, use the same length and the same angle again and again.", "Full turns of 360° change nothing, so leave them out.", "Sketch the result and see whether it lies where the sum says."],
    say: {
      ask: "Why is i × i equal to −1? Say it with a picture and without any algebra.",
      points: ["Multiplying by i turns an arrow by a quarter turn to the left", "Twice that is half a turn", "Half a turn makes an arrow point the opposite way", "Pointing the opposite way is multiplying by −1"],
      model: "Take an arrow that points to the right. Multiplying by i turns it a quarter turn to the left, so now it points up. Do it again and it points to the left, straight against where it began. Turning an arrow to the opposite side is just what multiplying by −1 does. So i, used twice, is −1.",
    },
    step: "A number with a direction", before: { lesson: "vectors", what: "Arrows, their parts across and up, and Pythagoras" }, make: arrows,
  },
  {
    id: "imaginary-power", name: "An imaginary power turns",
    spot: "There is an i in a power, as in e^(iθ) or e^(iωt), and an angle, a time or a part of the arrow is asked.",
    teach: [
      "Tie a dog to a post with a tight leash. It wants to run, but it can only run sideways, at a right angle to the leash. So it never gets nearer or farther. It runs in a circle.",
      "An ordinary power is a runner on a straight road. In each tiny moment it is pushed on along its own direction. That makes it longer, a longer arrow is pushed harder, and so it races away. Put an i into the power, and each of these little pushes is turned by a quarter turn. Now they all go sideways. The arrow is the dog on its leash: it turns, and it keeps its length.",
      "How far does it get? With the base e it runs 1 unit along the circle for each unit of the power, and a circle of radius 1 is 6.283 around. With the base 10 it runs 2.3026 times as fast. That is the same number that sets how fast an ordinary power of 10 grows.",
    ],
    see: {
      demo: { plot: "imagpower" },
      guess: "Set the base to 2 and see how long one full turn takes. Then set it to 20. Will the curves get higher, or quicker, or both?",
      saw: "Only quicker. With base 2 a full turn takes 9.06, with base 20 it takes 2.10. The height is 1 for every base, because an imaginary power never stretches.",
    },
    plan: ["Split the power: the part without i stretches or shrinks, the part with i turns.", "If the base is not e, multiply the power by the natural logarithm of the base.", "What stands beside the i is the angle, in radians. Once around is 6.283.", "Across is the cosine and up is the sine, times the length of the arrow."],
    say: {
      ask: "10 to the power 3 is a thousand. Why is 10 to the power 3 i not a huge number, too?",
      points: ["The i turns each small push sideways", "A push sideways turns the arrow and does not lengthen it", "The mirror image, with −3 i, is equally long, and the product is 10⁰ = 1", "So the length stays 1"],
      model: "An ordinary power grows because each little step adds a piece in the direction the arrow already has. The i turns each of these pieces by a quarter turn. So they go sideways, and the arrow only turns. You can also see it from the rule: the powers 3 i and −3 i add up to zero, so the two numbers multiply to 1, and they are equally long.",
    },
    step: "Can a power be imaginary?", before: { lesson: "harmonic-oscillator", what: "Radians, the cosine as the part across, and the point that goes around a circle" }, make: turning,
  },
  {
    id: "whole-sheet", name: "Every equation has a solution",
    spot: "An equation with powers of x is to be solved on the whole sheet, or you are asked where such an arrow can still get shorter.",
    teach: [
      "Suppose you have lost your key somewhere on a field, and you search only along one straight path. You may walk it from end to end and find nothing. That is x² = −1 on the line of ordinary numbers. Step off the path, and there it lies.",
      "Now the reason why it always lies somewhere. Think of a clock whose minute hand is x³ and whose hour hand is x. When x turns once around, x³ turns three times. So there is no direction that x³ does not reach, and it reaches each one three times. That is why x³ = −8 has three solutions, evenly spread around the circle.",
      "With more pieces, as in x⁵ + 3 x + 7, stand at any place and look at your arrow. A tiny step changes it by a little piece, and by turning the step you can turn this piece any way you like. So turn it straight against the arrow, and the arrow gets shorter. The only place where that fails is where there is no arrow left. That place is a solution.",
    ],
    see: {
      demo: { plot: "imagpower" },
      guess: "Set the base to 2. The arrow that you see is x, and one full turn takes 9.06. The base 8 is 2 × 2 × 2, so with it you see x³. How long will x³ take for a full turn?",
      saw: "It takes 3.02, a third of the time. So while x goes around once, x³ goes around three times, and each time it passes every direction. That is why x³ = −1 has three solutions: x³ points to the left three times.",
    },
    plan: ["Keep two questions apart: how long, and in which direction?", "For the length take the root. The power n uses the length n times.", "For the direction: when x turns by an angle, xⁿ turns by n times that angle.", "Go all the way around. There are as many directions as the power says.", "To make an arrow shorter, let the change point straight against it."],
    say: {
      ask: "Why does x² + 1 never reach zero on the ordinary line, but does on the sheet?",
      points: ["Right and left both make x² positive, so the arrow gets longer", "A step straight up turns by a quarter, and its square by a half turn", "Then x² points against the 1", "At a height of 1 the two cancel"],
      model: "On the line I can only step right or left, and in both cases the square is positive, so 1 gets larger. On the sheet I can step straight up. That is a quarter turn, and squaring doubles it to half a turn. So the square now points against the 1 and makes it smaller. At a height of 1 nothing is left. That place is i.",
    },
    step: "Why the inventing stops", make: sheet,
  },
  {
    id: "shadow", name: "The arrow is the tool, its shadow the motion", concept: true,
    spot: "Complex numbers are used for something real, such as a swing, a wave or a circuit, and the question is what they mean there.",
    teach: [
      "A merry-go-round with one wooden horse turns in front of a wall. The Sun stands low and throws the horse's shadow on that wall. The horse goes around steadily. Its shadow goes back and forth, fast in the middle and slow at the ends, just like a swing.",
      "Which of the two is easier to describe? The horse. It does the same thing at every moment: it turns on by a little. The shadow does something different at each moment. So if you want to know about the shadow, think about the horse, and look at the wall at the end.",
      "That is all physicists do. The turning arrow is the horse, and turning is only multiplying. The swing is the shadow, the part across. The part with i belongs to the horse. You need it while you work, because a moment later it will have turned into the part across. But you will not find it on the wall.",
    ],
    see: {
      demo: { plot: "spiral" },
      guess: "Set the growth to −0.2. The curve \"Real part\" is the shadow, and it crosses zero again and again. Is the arrow gone at these moments? Look at the other curve.",
      saw: "Whenever one curve is at zero, the other is near one of its ends. So the arrow is still there. It stands upright, and only its shadow is zero.",
    },
    plan: ["Say what could be measured: one ordinary number at each moment. That is the part across.", "Do all adding, turning and stretching with the whole arrow.", "Take the part across once, at the very end.", "If something has to be squared, take the part across first."],
    say: {
      ask: "Why does an engineer use imaginary numbers for a swing that anybody can see and touch?",
      points: ["The swing is the part across of a turning arrow", "Turning is only multiplying, which is easier than handling cosines", "Both parts are needed along the way", "At the end only the part across is kept"],
      model: "The swing itself is quite ordinary. But it moves like the shadow of an arrow that turns steadily, and a turning arrow is easy: you multiply it by the same number again and again. So I work with the arrow, both parts of it, and at the end I look only at the part across. The i never belonged to the swing. It belonged to my way of calculating.",
    },
    step: "Where sines and cosines come in", before: { lesson: "harmonic-oscillator", what: "The shadow of a ball that goes around a circle" }, make: shadow,
  },
];

export const coach: LessonCoach = {
  lesson: "algebra", mistakes, ideas,
  questions: {
    // What is the logarithm of 32 to the base 2?
    "1s9qaf0": {
      idea: "logarithms", level: 1,
      typed: [
        { value: 16, why: "You divided 32 by 2 once. The question is how often you can do that until only 1 is left.", mistake: "power-as-factor", work: ["32 ÷ 2 = 16"] },
        { value: 6, why: "You counted the 1 at the start as well. From 1 to 32 there are six numbers, but only five doublings.", mistake: "counted-the-posts", work: ["1, 2, 4, 8, 16, 32: six numbers"] },
        { value: 64, why: "You doubled 32. The logarithm is the number of doublings that lead from 1 to 32.", mistake: "wrong-way", work: ["2 × 32 = 64"] },
        { value: 1.505, why: "That is what the log key of a calculator gives. It answers for the base 10, and here the base is 2.", mistake: "base-left-out", work: ["10 to the power 1.505 is 32"] },
      ],
      solution: ["A logarithm is a power: the one that turns 2 into 32.", "Start at 1 and double: 2, 4, 8, 16, 32. That took five doublings.", "So 2⁵ = 32, and the logarithm of 32 to the base 2 is 5."],
      sense: "Fold a sheet of paper five times and count the layers. There are 32.",
    },
    // Why do we say that 5⁰ is 1?
    rb0pjn: {
      idea: "powers", level: 1, options: [{ mistake: "power-as-count", work: ["no fives, so nothing is there"] }, null, { mistake: "power-as-count", work: ["zero copies, so zero"] }],
      solution: ["Counting copies does not help here, so ask what the rules demand.", "When you multiply, the powers add: 5² × 5⁰ = 5^(2 + 0) = 5².", "So multiplying by 5⁰ must leave a number just as it was. Only 1 does that."],
      sense: "It also fits the staircase 125, 25, 5. Each step divides by 5, so the next number is 1.",
    },
    // The logarithm of 12 from those of 2 and 3
    epx4zi: {
      idea: "logarithms", level: 2,
      typed: [
        { value: 1.301, why: "You used 12 = 10 + 2. But logarithms add when numbers multiply. 1.301 is the logarithm of 10 × 2, which is 20.", mistake: "add-or-multiply", work: ["1 + 0.3010 = 1.3010"] },
        { value: 0.7781, why: "That is the logarithm of 2 × 3 = 6. For 12 one more factor of 2 is needed.", mistake: "not-asked", work: ["0.3010 + 0.4771 = 0.7781"] },
        { value: 0.0432, why: "You took 2 × 2 × 3 and multiplied the logarithms as well. When the numbers multiply, the logarithms add.", mistake: "add-or-multiply", work: ["0.3010 × 0.3010 × 0.4771 = 0.0432"] },
        { value: 1.2, why: "You let the logarithm grow evenly with the number. It counts factors of ten, and 12 has hardly more of them than 10.", mistake: "grows-evenly", work: ["10 has 1, so 12 should have 1.2"] },
      ],
      solution: ["Write 12 as a product of numbers whose logarithms you know: 12 = 2 × 2 × 3.", "Each factor is a power of ten, and when the factors multiply, these powers add.", "0.3010 + 0.3010 + 0.4771 = 1.0791."],
      sense: "12 is a little more than 10, whose logarithm is 1. So a little more than 1 is just right.",
    },
    // Something grows by the factor e^0.03.
    zr5xez: {
      idea: "small-steps-of-growth", level: 1,
      typed: [
        { value: 103, why: "It is now 103 percent of what it was. The 100 were there before, and only 3 have come on top.", mistake: "factor-for-growth", work: ["1 + 0.03 = 1.03, which is 103 percent"] },
        { value: 1.03, why: "1.03 is the factor. The 1 in it is what was there before, and 0.03 is the growth: 3 percent.", mistake: "factor-for-growth", work: ["1 + 0.03 = 1.03"] },
        { value: 0.03, why: "0.03 is the growth as a share. In percent that is 3.", mistake: "two-scales", work: ["growth of 0.03"] },
        { value: 7.15, why: "That is what 10 to the power 0.03 would bring. With the base e the factor 2.3026 is not needed.", mistake: "base-left-out", work: ["10 to the power 0.03 is 1.0715"] },
      ],
      solution: ["For a small power s, e^s is very nearly 1 + s. So e^0.03 is about 1.03.", "The 1 is what was there before. What has come on top is 0.03 of it.", "0.03 is 3 percent. (With all digits it is 3.05.)"],
      sense: "The true growth is a hair more than 3 percent, because what has just been added grows a little as well.",
    },
    // Multiply (2 + i)(3 + 2 i). The real part
    zrehih: {
      idea: "multiply-out", level: 2,
      typed: [
        { value: 8, why: "You took i² as +1. The last product is 2 i², and that is −2.", mistake: "lost-minus", work: ["2 × 3 = 6, i × 2 i = 2 i²", "6 + 2 = 8"] },
        { value: 6, why: "There is one more piece without i: i × 2 i = 2 i² = −2.", mistake: "pairs-only", work: ["2 × 3 = 6"] },
        { value: 7, why: "That is the number in front of i. The real part is the one without i.", mistake: "not-asked", work: ["4 i + 3 i = 7 i"] },
        { value: 11, why: "You added the ordinary part and the number in front of i. The two never mix.", mistake: "sides-added", work: ["4 + 7 = 11"] },
      ],
      solution: ["Each part of the first number meets each part of the second: 2 × 3 = 6, 2 × 2 i = 4 i, i × 3 = 3 i, i × 2 i = 2 i².", "i² is −1, so the last piece is −2.", "Without i: 6 − 2 = 4. With i: 4 i + 3 i = 7 i.", "The product is 4 + 7 i, and its real part is 4."],
      sense: "Check it with the lengths, squared: (4 + 1) × (9 + 4) = 65, and 4² + 7² = 65 as well.",
    },
    // How long is the arrow for 3 + 4 i?
    rz90uh: {
      idea: "turn-and-stretch", level: 1,
      typed: [
        { value: 7, why: "You went along the two sides. The arrow takes the short way, across the corner.", mistake: "sides-added", work: ["3 + 4 = 7"] },
        { value: 25, why: "25 is the square of the length. The root is still missing.", mistake: "not-asked", work: ["3² + 4² = 25"] },
        { value: 2.65, why: "You let i² bring in a minus. But 3 and 4 are the two sides of a triangle, and both squares count with plus.", mistake: "lost-minus", work: ["16 − 9 = 7", "√7 = 2.65"] },
      ],
      solution: ["The arrow goes 3 across and 4 up. The two directions stand at a right angle.", "By Pythagoras the square of its length is 3² + 4² = 9 + 16 = 25.", "The length is √25 = 5."],
      sense: "Longer than 4, the longer side, and shorter than 7, the way around the corner.",
    },
    // What is 1 ÷ i?
    "1fonc23": {
      idea: "turn-and-stretch", level: 1, options: [{ mistake: "wrong-way", work: ["1 ÷ 1 is 1, so 1 ÷ i should be i"] }, { mistake: "i-as-ordinary", work: ["i and −1 belong together"] }, null],
      solution: ["Dividing undoes multiplying. Multiplying by i is a quarter turn to the left, so dividing by i is a quarter turn to the right.", "The arrow 1 points to the right. A quarter turn to the right makes it point straight down.", "Straight down is −i. The check: i × (−i) = −i² = 1."],
      sense: "With the mirror image it is one line: multiply top and bottom of 1 ÷ i by −i. The bottom becomes 1, the top −i.",
    },
    // 2 long at 30 degrees times 3 long at 50 degrees
    qcwsp7: {
      idea: "turn-and-stretch", level: 2, options: [{ mistake: "add-or-multiply", work: ["2 + 3 = 5 for the length"] }, { mistake: "add-or-multiply", work: ["30 × 50 = 1,500 for the angle"] }, null],
      solution: ["Think of what the second number does to the first arrow. It stretches it 3 times and turns it on by 50 degrees.", "Length: 2 × 3 = 6.", "Angle: 30 + 50 = 80 degrees. Angles are powers in e^(iθ), and powers add."],
      sense: "Multiply by a plain 3, which points at 0 degrees, and only the length changes. So lengths have to multiply.",
    },
    // x³ + 8: which steps make x³ point against 8?
    "96g4nh": {
      idea: "whole-sheet", level: 2, options: [{ mistake: "along-the-line", work: ["(−2)³ = −8"] }, null, { mistake: "i-as-ordinary", work: ["i² points to the left, so i³ should as well"] }],
      solution: ["The arrow 8 points right, so x³ has to point left. That is an angle of 180 degrees, or 180 plus any number of full turns.", "When x turns by some angle, x³ turns by three times that angle.", "3 × 60 = 180, 3 × 180 = 540 = 180 + 360, and 3 × 300 = 900 = 180 + 720. These are three directions: 60, 180 and 300 degrees.", "In words: straight to the left, and 60 degrees above and below the right. After a full turn of x they repeat."],
      sense: "Three directions, evenly spaced by 120 degrees, for a third power. Walk 2 units along any of them, and x³ is −8.",
    },
    // At what value of s has 10^(i s) gone once around?
    bx1pmr: {
      idea: "imaginary-power", level: 2,
      typed: [
        { value: 6.283, why: "That is the angle of a full turn. For the base e it would also be s. The base 10 turns 2.3026 times as fast.", mistake: "base-left-out", work: ["s = 2π = 6.283"] },
        { value: 14.47, why: "You multiplied. An arrow that turns faster is around sooner, so divide.", mistake: "wrong-way", work: ["6.283 × 2.3026 = 14.47"] },
        { value: 156.3, why: "You counted the full turn in degrees. The 2.3026 belongs to radians.", mistake: "two-scales", work: ["360 ÷ 2.3026 = 156.3"] },
        { value: 1.364, why: "That is half a turn. There the arrow is at −1.", mistake: "not-asked", work: ["3.142 ÷ 2.3026 = 1.364"] },
      ],
      solution: ["For each unit of s the arrow turns by 2.3026 radians.", "Once around is 2π = 6.283 radians.", "So 2.3026 s = 6.283, and s = 6.283 ÷ 2.3026 = 2.729."],
      sense: "In the lesson the real parts were worked out in steps of 1/8. They reached −1.00 after 11 steps, at 11/8 = 1.375. Twice that is the full turn.",
    },
    // Why do physicists use complex numbers for vibrations?
    arhzri: {
      idea: "shadow", level: 1, options: [null, { mistake: "tool-for-thing", work: ["the arrow has an imaginary part, so the motion has one"] }, { mistake: "tool-for-thing" }],
      solution: ["A swing goes back and forth like the shadow of an arrow that turns steadily.", "The arrow is easier to handle, because turning is only multiplying. Cosines do not multiply nearly as well.", "So we work with the whole arrow, and at the end we keep its part across. That is the real position."],
      sense: "The answer is an ordinary number, and it is the same one that you would get with cosines and more work.",
    },
  },
};
