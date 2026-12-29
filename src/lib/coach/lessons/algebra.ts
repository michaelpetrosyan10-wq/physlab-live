/** Numbers that turn: what the coach knows about the lesson "algebra". See README.md in the folder above. */
import { fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "power-as-factor", habit: "names", name: "Read a power as multiplying",
    thinking: "A power and a product look a lot alike, with two numbers side by side and one of them small. And 2² really is the same as 2 × 2, so it's easy to just multiply or divide by the small number and move on.",
    why: [
      "Fold a sheet of paper in half again and again. After 2 folds you have 4 layers, and 2 × 2 is 4 as well. But after 3 folds you have 8 layers, not 6, and after 6 folds you have 64, not 12.",
      "That's because the next factor of 2 doesn't just add another 2. It doubles everything that's already there. The small number only counts how many times you do that.",
    ],
    fix: "Say the power out loud as an instruction, like \"start at 1 and multiply by 2, three times\". Then do exactly that.",
    always: "Fold paper in your mind: three folds make 8 layers, not 6.",
  },
  {
    id: "power-as-count", habit: "limits", name: "Read every power as a number of copies",
    thinking: "You learned that a power means so many copies multiplied together, and for 2³ that's right. But then 2⁰ looks like no copies, so it seems it should be nothing, and a minus in the power looks like a minus in the answer.",
    why: [
      "Walk down a staircase of powers: 2³ is 8, 2² is 4 and 2¹ is 2. Each step down cuts the number in half, so the next one has to do that too, and half of 2 is 1. That's why 2⁰ is 1.",
      "Keep walking and you get a half for 2⁻¹ and a quarter for 2⁻². The numbers keep shrinking, but cutting something in half never takes you below zero. So the minus tells you which way to walk, not what sign the answer has.",
    ],
    fix: "Think of the power as a place on a staircase. At zero the number is 1, and below zero you divide instead of multiplying.",
    always: "Power zero gives 1. A minus in the power means divide.",
  },
  {
    id: "add-or-multiply", habit: "adding", name: "Swapped adding and multiplying",
    thinking: "You had two things to put together. The rule says multiply in one place and add in the other, and the two are so close to each other that they're easy to mix up.",
    why: [
      "Write out the copies. a² × a³ is (a a)(a a a), which is five copies, not six. So while the numbers multiply, the powers add. Logarithms are powers, and so are the angles of arrows, so they add too.",
      "Lengths are ordinary numbers, so they multiply. Stretch a 1 cm rubber band to twice its length and then stretch that to three times, and it's 6 cm long, not 5. But turn a book by 30 degrees and then by 50, and it has turned by 80.",
    ],
    fix: "Ask of each number whether it's a size or a power. Sizes multiply, while powers, logarithms and angles add.",
    always: "Sizes multiply. Powers, logarithms and angles add.",
  },
  {
    id: "not-asked", habit: "reading", name: "Right number, other question",
    thinking: "The number you found is true, and it really does belong to this problem. It took some work to get there, so it feels like the answer. But it's one step before the end, or right next to what the question asks for.",
    why: [
      "Take the arrow 3 + 4 i. The number 25 tells you something true about it, because it's the length squared. So do 3 and 4, which are its two parts. But only 5 is the length.",
      "All four numbers belong to the same arrow, so none of them looks wrong. Only the question can tell you which one it wants.",
    ],
    fix: "Finish with a whole sentence, such as \"the arrow is 5 long\". If your number doesn't fit into that sentence, there's still a step to go.",
    always: "Put your number into a sentence that answers the question.",
  },
  {
    id: "factor-for-growth", habit: "change", name: "Took the whole for the extra",
    thinking: "You worked out how big the thing is now compared with before, and that's a good number to have. It's just very close to the one in the question, which is how much was added or lost.",
    why: [
      "Say a price goes from 100 to 103. The new price is 1.03 times the old one, but nobody would say it went up by 103 percent. It went up by 3.",
      "The 1 in 1.03 is what was there before, and the growth is only what comes after it. It works the same way when something shrinks to 0.97 of its size: 97 percent is left and 3 percent is gone.",
    ],
    fix: "When the question asks for the growth, take away the 1. When it asks how many times as large, keep it.",
    always: "Is it \"how much now\" or \"how much more\"? The difference is the 1.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow by the same amount",
    thinking: "One percent a day sounds like a hundred percent in a hundred days. Adding up equal amounts is what we do with steps, bricks and hours, and for the first few days it even works pretty well.",
    why: [
      "Suppose you lose 1 percent of what you have each day. If you lost the same amount every day, you'd have nothing after 100 days. But by day 50 you have much less, so 1 percent of it is much less too, and after 100 days you still have 37 percent.",
      "Growing works the same way. A hundred days of 1 percent give you 2.7 times as much, not 2 times, because the new part grows too.",
    ],
    fix: "Ask whether each step takes the same amount or the same fraction. If it's the same fraction, multiply again and again.",
    always: "Same fraction each time: multiply. Same amount each time: add.",
  },
  {
    id: "lost-minus", habit: "direction", name: "Lost a minus sign",
    thinking: "You had the right pieces, but one of them came in with the wrong sign. There are a lot of places here for a minus to hide: inside i², in a power, in front of a bracket, or in a word like \"against\".",
    why: [
      "We invented i for one purpose, which is that its square is −1. If i² counted as +1, then plain 1 would do the job and we wouldn't have needed to invent anything.",
      "You can see it with arrows too. 3 i points straight up, and multiplying it by 3 i turns it another quarter turn, so it points left, at −9. It can't end up on the right.",
      "In a power, a lost minus does even more damage. 2³ × 2⁻² is 8 ÷ 4 = 2, but if you drop the minus you get 2⁵ = 32.",
    ],
    fix: "Write out every i² as (−1) before you add anything up. A minus in front of a bracket belongs to every piece inside, and a minus in a power means divide.",
    always: "Circle every minus before you add up, and remember that i² brings one.",
  },
  {
    id: "pairs-only", habit: "part", name: "Multiplied only some of the pieces",
    thinking: "First with first and second with second is how you add two of these numbers, and it looks nice and tidy. So it's natural to try multiplying them the same way.",
    why: [
      "Try it with numbers you know. 12 × 13 is (10 + 2) × (10 + 3). First times first is 100 and second times second is 6, which makes 106. But 12 × 13 is 156, and the missing 50 is 10 × 3 plus 2 × 10.",
      "You can see it on a tiled floor. If it's 10 + 2 wide and 10 + 3 long, it's made of four rectangles, not two.",
    ],
    fix: "Draw a small table with two rows and two columns, and fill in all four products.",
    always: "Two parts times two parts makes four products.",
  },
  {
    id: "sides-added", habit: "adding", name: "Added across and up",
    thinking: "The arrow goes 3 across and 4 up, so 3 + 4 seems like a sensible length for it. And if you had to walk it along city streets, 7 would be right.",
    why: [
      "Try it on a tiled floor. Go 3 tiles across and 4 up, and stretch a string straight back to where you started. It's only 5 tiles long, because the string cuts the corner.",
      "Going straight is always shorter than walking both sides, but it's always longer than either side alone.",
    ],
    fix: "Across and up are at right angles, so square both, add the squares and take the square root.",
    always: "Across and up: square, add, take the root.",
  },
  {
    id: "i-as-ordinary", habit: "limits", name: "Took i for an ordinary number",
    thinking: "All the old rules keep working with i, so it seems safe to treat it like any other number. Then it might make a power large, or act like 1, or always bring in a minus.",
    why: [
      "The rules are the same, but i is in a different place. It isn't on the number line at all, because it's one step straight up from the center. Only its square is on the line, at −1.",
      "That's why an i in a power doesn't make anything longer. Raise b to the power i s and to the power −i s, and you get two mirror images, so they're equally long. Their product is b⁰ = 1, and two equal lengths that multiply to 1 must both be 1.",
    ],
    fix: "Think of i as an instruction, a quarter turn to the left. Then ask what that instruction does here.",
    always: "i turns. It doesn't stretch, and it isn't −1.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Went the opposite way",
    thinking: "You had the right two things and knew they belong together. You just took the step in the other direction, such as multiplying where you should divide, or turning left instead of right.",
    why: [
      "Doing something and undoing it use the same numbers, so they're easy to swap. A step forward by 3 and a step back by 3 only differ in where you end up.",
      "So look at where you ended up. If you double something three times, it has to be bigger afterward, and if you go back three doublings, it has to be smaller. One look at the size tells you which way you went.",
    ],
    fix: "Before you calculate, say whether the answer should be bigger or smaller, or farther left or right.",
    always: "First say which way the answer should go. Then calculate.",
  },
  {
    id: "two-scales", habit: "units", name: "Mixed two scales",
    thinking: "You can write the same angle in degrees or radians, the same growth as a fraction or in percent, and the same time in seconds or in turns. The number looks just as good either way, and nothing in it tells you which scale it's on.",
    why: [
      "Half a turn is 180 degrees or 3.14 radians. So 2 radians is more than a quarter turn, but 2 degrees is hardly a turn at all. Hold your arm out and look at your thumb: it's about 2 degrees wide.",
      "It's the same with growth. 0.03 and 3 percent mean the same thing, but \"0.03 percent\" is a hundred times less.",
    ],
    fix: "Write the word after the number: 2 radians, 30 degrees, 3 percent. In e^(i θ) the angle is always in radians.",
    always: "In e^(i θ), θ is in radians, so check your calculator's setting.",
  },
  {
    id: "base-left-out", habit: "part", name: "Left out the base",
    thinking: "The interesting number is up in the power, so that's where you look, and the base below it seems like just a name. For the base e that even works, because there the extra factor is 1 and nobody misses it.",
    why: [
      "Raise 2, e and 10 to the same small power, 0.01. They grow by 0.7, 1.0 and 2.3 percent, so the same power means a different growth for each base.",
      "What makes the difference is the natural logarithm of the base, which is 0.693 for 2, exactly 1 for e and 2.3026 for 10. That same number also sets how fast an imaginary power turns.",
    ],
    fix: "Look at the base first. If it isn't e, multiply the power by the natural logarithm of the base.",
    always: "Base 10 brings a factor of 2.3026. Only for e is it 1.",
  },
  {
    id: "along-the-line", habit: "limits", name: "Looked only along the line",
    thinking: "All your life, numbers have been on a line, with plus on the right and minus on the left. So when you look for a number you look right and left, and you count what you find there.",
    why: [
      "Look for a number whose fourth power is 1. On the line you'll find 1 and −1. But i works too, because i² is −1 and (−1)² is 1, and so does −i. That's four solutions, and two of them aren't on the line.",
      "Only looking right and left is like searching a field by walking along one rope. The sheet has every direction.",
    ],
    fix: "Think of an arrow that can point anywhere on the sheet, and ask how far it has to turn.",
    always: "The line is one direction on a whole sheet. Look all around.",
  },
  {
    id: "tool-for-thing", habit: "picture", name: "Took the tool for the thing",
    thinking: "The turning arrow keeps up with the swing so perfectly that the two seem to be the same thing. Then whatever is strange about the arrow should be strange about the swing too, or the arrow should know something extra about it.",
    why: [
      "Think of a map. It matches the land so well that you can plan a whole trip on it, but you don't expect to find its blue lines painted on the ground.",
      "You could work out the swing in small steps with nothing but ordinary numbers, and you'd get the same position at every moment. It would just take far more work. The arrow is there to help us, and at the end we keep only its real part.",
    ],
    fix: "Ask what you could measure with a ruler. That's the real part. The rest of the arrow is there to make the math easier.",
    always: "The arrow is the tool. Its real part is the thing.",
  },
  {
    id: "counted-the-posts", habit: "sums", name: "Counted the places, not the steps",
    thinking: "You wrote out the list and counted what's in it, including the number you started from. That's how we count apples, but here it's the steps between the numbers that count.",
    why: [
      "A fence with 6 posts has only 5 gaps. In the same way, the list 1, 2, 4, 8 has four numbers in it, but it only takes three doublings to get from the first to the last.",
      "The smallest case is a quick test. From 1 to 2 there's one doubling, even though you've written two numbers.",
    ],
    fix: "Put your finger on the starting number and say \"zero\". Only count when you move on.",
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
const ROOT = ["", "", "square", "cube", "fourth", "fifth", "sixth"];
const row = (x: number, n: number): string => Array(n).fill(x).join(" × ");

const rules: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    const kind = r.int(0, 2);
    if (kind === 0) {
      const [thing, unit, step, base] = r.pick([["A patch of duckweed on a pond covers", "square meters", "week", 2], ["A yeast culture in a warm bowl holds", "million cells", "hour", 2], ["A new video has been watched", "times", "day", 3], ["A jar of pond water holds", "thousand tiny algae", "day", 2], ["A chain letter has reached", "people", "week", 4]] as const);
      const n = r.int(2, base === 2 ? 5 : 3), k = r.pick(base === 2 ? [3, 5, 10, 15, 25] : [5, 10, 20, 50]), f = copies(base, n), now = k * f;
      return {
        question: `${thing} ${num(now)} ${unit} now. The rule ${num(now)} × ${base}^t tells you the value at any time, where t counts ${step}s from now. What was it ${n} ${step}s ago, at t = −${n}?`,
        right: { value: k, why: `${base}${raised(-n)} is 1/${f}, and ${num(now)} ÷ ${f} = ${k}.` },
        wrong: [
          { value: now * f, why: `That's the number ${n} ${step}s from now. The minus takes you back in time, so the answer has to be smaller.`, mistake: "wrong-way", work: [`${num(now)} × ${f} = ${num(now * f)}`] },
          { value: now / (base * n), why: `You divided by ${base} × ${n}. But each ${step} back is another division by ${base}, one after the other.`, mistake: "power-as-factor", work: [`${num(now)} ÷ ${base * n} = ${num(now / (base * n))}`] },
          { value: -now * f, why: "The minus in the power doesn't make the answer negative. It tells you to divide.", mistake: "power-as-count", work: [`${base}${raised(n)} = ${f}, and −${f} with the minus`, `${num(now)} × (−${f}) = ${num(-now * f)}`] },
          { value: now / copies(base, n - 1), why: `That's one ${step} too few. Right now is t = 0, and the first step back takes you to t = −1.`, mistake: "counted-the-posts", work: [`${num(now)} ÷ ${copies(base, n - 1)} = ${num(now / copies(base, n - 1))}`] },
        ],
        typed: { unit: unit === "times" ? "" : unit, hint: `Each step back in time divides by ${base}.` },
        solution: [`At t = −${n} the rule says ${num(now)} × ${base}${raised(-n)}.`, `Powers add, so ${base}${raised(n)} × ${base}${raised(-n)} is ${base}⁰, which is 1. That makes ${base}${raised(-n)} equal to 1/${f}.`, `${num(now)} ÷ ${f} = ${k}.`],
        sense: `Check it by going forward again. Multiply ${k} by ${base}${raised(n)}, and you're back at ${num(now)}.`,
        proof: () => { let x = now; for (let i = 0; i < n; i++) x /= base; return x; },
      };
    }
    if (kind === 1) {
      const [a, n] = r.pick(ROOTS), root = Math.round(rootOf(a, n));
      return {
        question: `What number is ${num(a)}^(1/${n})?`,
        right: { value: root, why: `It's the number that gives ${num(a)} when you multiply ${n} copies of it, and ${row(root, n)} = ${num(a)}.` },
        wrong: [
          { value: a / n, why: `You divided by ${n}. But the ${n} copies have to multiply to ${num(a)}, not add up to it.`, mistake: "power-as-factor", work: [`${num(a)} ÷ ${n} = ${num(a / n)}`] },
          ...(n > 2 ? [{ value: Math.sqrt(a), why: `That's the square root, which is the power 1/2. Here you need ${n} copies, not 2.`, mistake: "not-asked", work: [`√${num(a)} = ${num(Math.sqrt(a))}`] }] : []),
          { value: a * n, why: `You multiplied. But copies of the answer have to multiply to ${num(a)}, so it must be smaller than that.`, mistake: "power-as-factor", work: [`${num(a)} × ${n} = ${num(a * n)}`] },
        ],
        typed: { unit: "", hint: `What number gives ${num(a)} when you multiply ${n} copies of it?` },
        solution: [`If you multiply ${n} copies of ${num(a)}^(1/${n}), the powers add up to 1, so you get ${num(a)}.`, `So it's the ${ROOT[n]} root of ${num(a)}, and that's ${root}, because ${row(root, n)} = ${num(a)}.`],
        sense: `A power between 0 and 1 always lands between 1 and the number itself, which here means between 1 and ${num(a)}.`,
        proof: () => rootOf(a, n),
      };
    }
    const a = r.pick([4, 6, 7, 8, 9, 12, 25, 60]), k = r.pick([2, 3, 5, 8, 10, 15]);
    return {
      question: `What is ${k} × ${a}⁰?`,
      right: { value: k, why: `${a}⁰ is 1, so ${k} × 1 = ${k}.` },
      wrong: [
        { value: k * a, why: `You took ${a}⁰ to be ${a}. But ${a} is ${a}¹, and one step lower you get 1.`, mistake: "power-as-count", work: [`${k} × ${a} = ${k * a}`] },
        { value: 0, why: `You took ${a}⁰ to be 0. But then ${a}² × ${a}⁰ would be 0, and the rule for adding powers says it's ${a}².`, mistake: "power-as-count", work: [`${k} × 0 = 0`] },
        { value: k + a, why: `You added instead of multiplying, and you took ${a}⁰ to be ${a}.`, mistake: "add-or-multiply", work: [`${k} + ${a} = ${k + a}`] },
      ],
      typed: { unit: "", hint: "What number can you multiply by without changing anything?" },
      solution: [`When you multiply, the powers add, so ${a}² × ${a}⁰ has to be ${a}².`, `The only number you can multiply by without changing anything is 1. So ${a}⁰ = 1, and ${k} × 1 = ${k}.`],
      sense: `It's the same for every base except zero: 2⁰, ${a}⁰ and 1,000⁰ are all 1.`,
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
          { value: Math.pow(a, b - c), why: `You dropped the minus. But multiplying by ${a}${raised(c)} means dividing.`, mistake: "lost-minus", work: [`${b} + ${-c} = ${b - c}`, `${a}${raised(b - c)} = ${num(Math.pow(a, b - c))}`] },
          { value: Math.pow(a, b * c), why: "You multiplied the powers. That's the rule for a power of a power, but here the powers add.", mistake: "add-or-multiply", work: [`${b} × (${num(c)}) = ${num(b * c)}`, `${a}${raised(b * c)} = ${num(Math.pow(a, b * c))}`] },
          { value: a * sum, why: `You're right that the powers add up to ${num(sum)}. But that means ${a} to that power, not ${a} times it.`, mistake: "power-as-factor", work: [`${a} × ${inBrackets(sum)} = ${num(a * sum)}`] },
        ],
        typed: { unit: "", hint: "When you multiply, the powers add. Watch the minus." },
        solution: [`${a}${raised(b)} is ${b} factors of ${a}, and ${a}${raised(c)} divides by ${a} ${-c === 1 ? "once" : `a total of ${-c} times`}.`, `The rule for adding powers says the same: ${b} ${next(c)} = ${num(sum)}.`, `So the product is ${a}${raised(sum)} = ${num(value)}.`],
        sense: value > 1 ? "There are more factors than divisions, so the answer is above 1." : "There are more divisions than factors, so the answer is below 1. But it's still above 0.",
        proof: () => { let x = 1; for (let i = 0; i < b; i++) x *= a; for (let i = 0; i < -c; i++) x /= a; return x; },
      });
    }
    const [a, p, q] = r.pick(TIDY), minus = r.chance(0.4), root = Math.round(rootOf(a, q)), up = copies(root, p), value = minus ? 1 / up : up, power = `${minus ? "−" : ""}${p}/${q}`;
    return either(r, {
      question: `What number is ${num(a)}^(${power})?`,
      right: { value, why: `The ${ROOT[q]} root of ${num(a)} is ${root}, and ${root}${raised(p)} = ${num(up)}.${minus ? ` The minus turns it into 1/${num(up)}.` : ""}` },
      wrong: [
        ...(minus ? [{ value: -up, why: "The minus in the power doesn't make the answer negative. It tells you to divide.", mistake: "power-as-count", work: [`${num(a)}^(${p}/${q}) = ${num(up)}, and −${num(up)} with the minus`] }] : []),
        { value: ((minus ? -1 : 1) * a * p) / q, why: `You multiplied by ${p}/${q}. But the fraction is in the power, so it asks for a root and then for copies of it.`, mistake: "power-as-factor", work: [`${num(a)} × ${p}/${q} = ${num((a * p) / q)}${minus ? `, and −${num((a * p) / q)} with the minus` : ""}`] },
        { value: root, why: `That's ${num(a)}^(1/${q}). You still have to multiply ${p} copies of it${minus ? ", and the minus tells you to divide" : ""}.`, mistake: "not-asked", work: [`The ${ROOT[q]} root of ${num(a)} is ${root}.`] },
        { value: Math.pow(a, (minus ? -q : q) / p), why: `You turned the fraction upside down. The bottom number, ${q}, tells you which root to take.`, mistake: "wrong-way", work: [`${num(a)}^(${minus ? "−" : ""}${q}/${p}) = ${num(Math.pow(a, (minus ? -q : q) / p), 4)}`] },
      ],
      typed: { unit: "", hint: `The bottom of the fraction tells you which root to take, and the top how many copies to multiply.${minus ? " You can type a fraction such as 1/7." : ""}` },
      solution: [`${num(a)}^(1/${q}) is the number that gives ${num(a)} when you multiply ${q} copies of it, and that's ${root}.`, `${p}/${q} is ${p} times 1/${q}, so multiply ${p} copies: ${row(root, p)} = ${num(up)}.`, minus ? `The minus in the power tells you to divide 1 by that: 1/${num(up)} = ${num(value)}.` : "You could also multiply the copies first and take the root afterward. You'd get the same answer, just with bigger numbers along the way."],
      sense: minus ? "Any number above 1 lands between 0 and 1 when there's a minus in the power." : p > q ? `The power is more than 1, so the answer has to be more than ${num(a)}.` : `The power is less than 1, so the answer has to be between 1 and ${num(a)}.`,
      proof: () => { const x = rootOf(copies(a, p), q); return minus ? 1 / x : x; },
    });
  }
  if (r.chance(0.35)) {
    const [big, small, R, root] = r.pick([["a 64 kg sheep", "a 4 kg cat", 16, 2], ["a 405 kg horse", "a 5 kg cat", 81, 3], ["a 512 kg horse", "a 2 kg rabbit", 256, 4], ["a 500 kg cow", "a 0.8 kg guinea pig", 625, 5], ["a 3,000 kg elephant", "a 0.3 kg rat", 10000, 10], ["a 160 kg pony", "a 10 kg dog", 16, 2], ["a 243 kg lion", "a 3 kg fox", 81, 3], ["a 5.12 kg fox", "a 0.02 kg mouse", 256, 4], ["a 25 kg beaver", "a 0.04 kg vole", 625, 5]] as const);
    const each = r.chance(0.5), total = root ** 3, value = each ? root : total;
    return either(r, {
      question: `The food an animal needs at rest is roughly proportional to M^(3/4), where M is its mass. ${capital(big)} has ${num(R)} times the mass of ${small}. ${each ? "For each kilogram of its body, how many times as much food does the small animal need as the large one?" : "How many times as much food does the large animal need?"}`,
      right: { value, why: `The fourth root of ${num(R)} is ${root}, and ${root}³ = ${num(total)}.${each ? ` The large animal shares ${num(total)} times the food among ${num(R)} times the kilograms, which is 1/${root} as much for each. So the small one needs ${root} times as much.` : ""}` },
      wrong: [
        ...(each ? [{ value: total, why: `That's how many times as much the whole large animal needs. The question is about one kilogram.`, mistake: "not-asked", work: [`${num(R)}^(3/4) = ${num(total)}`] }] : [{ value: root, why: `That's the fourth root of ${num(R)}. You still have to multiply three copies of it.`, mistake: "not-asked", work: [`${num(R)}^(1/4) = ${root}`] }]),
        ...(each ? [] : [{ value: R, why: "You let the food grow in step with the mass. But the power is less than 1, so the food grows more slowly.", mistake: "grows-evenly", work: [`${num(R)} times the mass, ${num(R)} times the food`] }]),
        { value: (R * 3) / 4, why: "You multiplied by 3/4. But it's in the power, so it asks for a fourth root and three copies of it.", mistake: "power-as-factor", work: [`${num(R)} × 3/4 = ${num((R * 3) / 4)}`] },
        { value: 1 / root, why: each ? `That's what a kilogram of the large animal needs compared with one of the small animal. The question asks it the other way around.` : `You divided by ${num(R)}, which gives the food for each kilogram. But the question is about the whole animal.`, mistake: each ? "wrong-way" : "not-asked", work: [`${num(total)} ÷ ${num(R)} = ${num(1 / root)}`] },
      ],
      typed: { unit: "times", hint: each ? "First compare the food for the whole animals, and then share it out among the kilograms." : "The 4 on the bottom asks for a fourth root, and the 3 on top for three copies of it." },
      solution: [`The masses differ by a factor of ${num(R)}, so the food differs by a factor of ${num(R)}^(3/4).`, `The fourth root of ${num(R)} is ${root}, and three copies of it make ${row(root, 3)} = ${num(total)}.`, each ? `That food is shared by ${num(R)} times as many kilograms, so each one gets ${num(total)} ÷ ${num(R)} = 1/${root} of what a kilogram of the small animal needs. Turn it around, and the small one needs ${root} times as much per kilogram.` : `So it needs ${num(total)} times as much food, even though it has ${num(R)} times the mass.`, ...(each ? ["The rule for powers gives you that in one line: M^(3/4) ÷ M¹ = M^(−1/4)."] : [])],
      sense: "That's why a mouse has to eat so much for its size. Each gram of it uses up food far faster than a gram of a large animal does.",
      proof: () => { const s = powerFor(2, R); return each ? Math.pow(2, s - 0.75 * s) : Math.pow(2, 0.75 * s); },
    });
  }
  // Something is known after one time, and wanted after another one.
  const [story, late, left, unit, step, n, G, start] = r.pick([
    ["A flask holds 500 germs. Their number grows by the same factor every hour", "How many germs are there", "there are", "germs", "hours", 6, 8, 500], ["A colony of 300 algae grows by the same factor every day", "How many algae are there", "there are", "algae", "days", 8, 25, 300],
    ["Say that 100 parts of sunlight enter a murky lake, and every meter of water absorbs the same fraction of what reaches it", "How many of the 100 parts are left", "the number left is", "parts", "meters", 4, 1 / 16, 100], ["A radioactive sample gives 800 clicks a minute, and the rate drops by the same fraction every hour", "How many clicks a minute does it give", "it gives", "clicks a minute", "hours", 6, 1 / 8, 800],
    ["A medicine loses the same fraction of its strength every month", "What percent of its strength is left", "what's left is", "%", "months", 6, 0.64, 100], ["A town of 4,000 people grows by the same percentage every year", "How many people live there", "there are", "people", "years", 20, 2.25, 4000], ["A painting is worth 3,000 euros, and gains the same percentage every year", "How many euros is it worth", "it is worth", "euros", "years", 10, 4, 3000],
  ] as const);
  const k = Math.round(n * r.pick([0.5, 0.75, 1.25, 1.5, 2, 2.5]));
  if (k === n || k < 2) return null;
  const f = Math.pow(G, k / n), value = start * f, end = start * G, name = G < 0.5 ? `(1/${Math.round(1 / G)})` : num(G), bare = name.replace(/[()]/g, ""), even = start + ((end - start) * k) / n;
  return either(r, {
    question: `${story}. After ${n} ${step}, ${left} ${num(end)}${unit === "%" ? " percent" : ""}. ${late} after ${k} ${step}?`,
    right: { value, why: `Over ${n} ${step} the factor is ${bare}, so over ${k} it's ${name}^(${k}/${n}) = ${num(f, 4)}, and ${num(start)} × ${num(f, 4)} = ${num(value, 4)}.` },
    wrong: [
      { value: even, why: "You let it change by the same amount in every step. But it changes by the same fraction, so the amounts aren't equal.", mistake: "grows-evenly", work: [`${num(end)} − ${num(start)} = ${num(end - start)} in ${n} ${step}`, `${num(start)} ${next(even - start, 4)} = ${num(even, 4)}`] },
      { value: (end * k) / n, why: `You multiplied the later number by ${k}/${n}. But that fraction belongs in the power of the factor.`, mistake: "power-as-factor", work: [`${num(end)} × ${k}/${n} = ${num((end * k) / n, 4)}`] },
      { value: start * Math.pow(G, n / k), why: `You put the fraction in the power upside down. ${k} ${step} is ${k}/${n} of ${n} ${step}.`, mistake: "wrong-way", work: [`${name}^(${n}/${k}) = ${num(Math.pow(G, n / k), 4)}`, `times ${num(start)} is about ${num(start * Math.pow(G, n / k), 4)}`] },
    ].filter((w) => w.value > 0),
    typed: { unit, hint: `Each step brings the same factor, and after ${n} steps they've multiplied to ${bare}. What do they make after ${k}?` },
    solution: [`In ${n} ${step} the number changes by a factor of ${num(end)} ÷ ${num(start)} = ${bare}.`, `Each step has the same factor f, so f${raised(n)} = ${bare}, which makes f = ${name}^(1/${n}).`, `${k === 1 ? "One step has" : `${k} steps have`} the factor ${name}^(${k}/${n}) = ${num(f, 4)}.`, `${num(start)} × ${num(f, 4)} = ${num(value, 4)}.`],
    sense: k > n ? `It's ${G > 1 ? "more" : "less"} than the ${num(end)} after ${n} ${step}, as it should be by then.` : `It's between ${num(start)} and ${num(end)}, as it should be.`,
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
      `${N} players start a tournament, and every round knocks out half of them. How many rounds does it take to find the winner?`, `You fold a sheet of paper in half again and again. How many folds does it take to get ${N} layers?`,
      `A friend is thinking of one of ${N} cards, and each question you ask rules out half of the cards that are left. How many questions do you need?`, `One cell splits in two, then both of those split, and so on. After how many rounds of splitting are there ${N} cells?`,
    ] : b === 10 ? [`On a loudness scale, each step up means ten times as much power. How many steps up is a sound with ${whole(N)} times the power?`] : [`One person tells some news to ${b} others, each of them tells ${b} new people, and so on. In which round do ${whole(N)} people hear it?`];
    const tale = r.chance(0.6) && N > 4;
    return {
      question: tale ? r.pick(tales) : r.pick([`What is the logarithm of ${whole(N)} to the base ${b}?`, `${b} to what power gives ${whole(N)}?`]),
      right: { value: n, why: `${row(b, n)} = ${whole(N)}. That's ${n} factors of ${b}, so ${b}${raised(n)} = ${whole(N)}.` },
      wrong: [
        { value: N / b, why: `You divided by ${b} once. The question is how many times you can do that before you're down to 1.`, mistake: "power-as-factor", work: [`${whole(N)} ÷ ${b} = ${whole(N / b)}`] },
        { value: n + 1, why: `You counted the 1 at the start too. From 1 to ${whole(N)} there are only ${n} steps.`, mistake: "counted-the-posts", work: [`1, ${Array.from({ length: Math.min(n, 4) }, (_, i) => whole(copies(b, i + 1))).join(", ")}${n > 4 ? " and so on" : ""}: ${n + 1} numbers`] },
        ...(b !== 10 && !tale ? [{ value: Math.log10(N), why: `That's what the log key on a calculator gives you. It uses the base 10, but here the base is ${b}.`, mistake: "base-left-out", work: [`10 to the power ${num(Math.log10(N))} is ${whole(N)}`] }] : []),
        { value: N * b, why: `You went one step past ${whole(N)}. The question is how many of those steps it takes to get from 1 to ${whole(N)}.`, mistake: "wrong-way", work: [`${whole(N)} × ${b} = ${whole(N * b)}`] },
      ],
      typed: { unit: "", hint: `Start at 1 and keep multiplying by ${b} until you reach ${whole(N)}. How many times did you multiply?` },
      solution: [tale ? `Every step brings another factor of ${b}, so we need to know what power of ${b} gives ${whole(N)}. That's the logarithm of ${whole(N)} to the base ${b}.` : `A logarithm is just a power, in this case the one that turns ${b} into ${whole(N)}.`, `Start at 1 and keep multiplying by ${b} until you get there: ${row(b, n)} = ${whole(N)}.`, `That took ${n} multiplications, so the answer is ${n}.`],
      sense: `Logarithms stay small even when the numbers get large. ${b === 10 ? "To the base 10, this one just counts the zeros." : `One more step would already take you to ${whole(N * b)}.`}`,
      proof: () => { let x = N, steps = 0; while (x > 1) { x /= b; steps++; } return steps; },
    };
  }
  if (level === 2) {
    if (r.chance(0.6)) {
      const A = r.int(12, 98) / 10, B = r.int(12, 98) / r.pick([1, 10]), split = r.chance(0.4), la = Number(Math.log10(A).toFixed(4)), lb = Number(Math.log10(B).toFixed(4)), value = split ? lb - la : la + lb;
      if (Math.abs(value) < 0.1 || B / A < 1.2) return null;
      const who = r.pick(["A navigator in 1750", "An engineer in 1930", "An astronomer in 1630", "A land surveyor in 1820"]);
      return either(r, {
        question: `${who} wants to work out ${split ? `${num(B)} ÷ ${num(A)}` : `${num(A)} × ${num(B)}`}. A table of logarithms to the base 10 gives ${log4(A)} for ${num(A)} and ${log4(B)} for ${num(B)}. What is the logarithm of the answer?`,
        right: { value, why: split ? `When you divide numbers, you subtract their powers of ten: ${log4(B)} − ${log4(A)} = ${value.toFixed(4)}.` : `When you multiply numbers, you add their powers of ten: ${log4(A)} + ${log4(B)} = ${value.toFixed(4)}.` },
        wrong: [
          { value: split ? lb / la : la * lb, why: `You ${split ? "divided" : "multiplied"} the logarithms. But they're powers, and when you ${split ? "divide" : "multiply"} numbers, you ${split ? "subtract" : "add"} their powers.`, mistake: "add-or-multiply", work: [`${log4(split ? B : A)} ${split ? "÷" : "×"} ${log4(split ? A : B)} = ${num(split ? lb / la : la * lb)}`] },
          { value: split ? la + lb : Math.abs(la - lb), why: split ? "Adding is for multiplying. When you divide, you subtract." : "Subtracting is for dividing. When you multiply, you add.", mistake: "wrong-way", work: [split ? `${log4(B)} + ${log4(A)} = ${num(la + lb, 4)}` : `${log4(Math.max(A, B))} − ${log4(Math.min(A, B))} = ${num(Math.abs(la - lb), 4)}`] },
          { value: split ? B / A : A * B, why: "That's the answer itself. The question asks for its logarithm, the power of ten that gives it.", mistake: "not-asked", work: [split ? `${num(B)} ÷ ${num(A)} = ${num(B / A)}` : `${num(A)} × ${num(B)} = ${num(A * B)}`] },
        ],
        typed: { unit: "", hint: `A logarithm is a power. What happens to the powers when you ${split ? "divide" : "multiply"} two numbers?` },
        solution: [`${num(A)} is 10 to the power ${log4(A)}, and ${num(B)} is 10 to the power ${log4(B)}.`, split ? "To divide them, subtract the powers." : "When you multiply them, the powers add.", split ? `${log4(B)} − ${log4(A)} = ${value.toFixed(4)}.` : `${log4(A)} + ${log4(B)} = ${value.toFixed(4)}.`],
        sense: `Read the table backward and ${value.toFixed(4)} gives you ${num(10 ** value)}. A rough estimate agrees: ${split ? `${num(round(B, 1))} ÷ ${num(round(A, 1))}` : `${num(round(A, 1))} × ${num(round(B, 1))}`} is ${num(split ? round(B, 1) / round(A, 1) : round(A, 1) * round(B, 1), 2)}.`,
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
        { value: product, why: "You multiplied the logarithms. But when numbers multiply, their logarithms add.", mistake: "add-or-multiply", work: [`${pieces.join(" × ")} = ${num(product)}`] },
        ...(N > 10 && N < 20 ? [{ value: 1 + Math.log10(N - 10), why: `You split ${N} into 10 + ${N - 10}, but logarithms only add when numbers multiply. This is the logarithm of 10 × ${N - 10}, which is ${10 * (N - 10)}.`, mistake: "add-or-multiply", work: [`1 + ${num(Math.log10(N - 10), 4)} = ${num(1 + Math.log10(N - 10), 4)}`] }] : []),
        ...(twos && threes ? [{ value: 0.7781, why: `You only counted one 2 and one 3, which gives the logarithm of 6.`, mistake: "not-asked", work: ["0.3010 + 0.4771 = 0.7781"] }] : []),
        { value: N / 10, why: "A logarithm doesn't grow in step with the number, because it counts factors.", mistake: "grows-evenly", work: [`10 has the logarithm 1, so ${N} should have ${num(N / 10)}`] },
      ],
      typed: { unit: "", hint: `Write ${N} as a product of 2s and 3s. Each factor adds its own logarithm.` },
      solution: [`Break the number into factors: ${N} = ${apart}.`, "Each factor is a power of ten, and when you multiply the factors, those powers add.", `${parts} = ${num(value, 4)}.`],
      sense: N > 100 ? `${N} is between 100 and 1,000, so its logarithm has to be between 2 and 3.` : N > 10 ? `${N} is between 10 and 100, so its logarithm has to be between 1 and 2.` : `${N} is less than 10, so its logarithm has to be less than 1.`,
      proof: () => powerFor(10, N),
    });
  }
  const kind = r.int(0, 2);
  if (kind === 0) {
    const k = r.pick([3, 4, 5, 6, 8, 12, 15, 20, 25, 30, 40, 50, 60, 80]), thing = r.pick(["violins", "motorcycles", "vacuum cleaners", "sewing machines", "singing children", "barking dogs"]), value = 10 * Math.log10(k);
    return {
      question: `A sound level in decibels is 10 times the logarithm, to the base 10, of the sound's power. First you hear one of ${k} equally loud ${thing} alone, and then all ${k} at once, with ${k} times the power. By how many decibels does the level rise?`,
      right: { value, why: `${k} times the power adds the logarithm of ${k}, which is ${num(Math.log10(k), 4)}. Ten times that is ${num(value, 4)} decibels.` },
      wrong: [
        { value: 10 * k, why: `You let the level grow in step with the number of ${thing}. But the factor ${k} has to go into the logarithm first.`, mistake: "grows-evenly", work: [`10 × ${k} = ${10 * k}`] },
        { value: Math.log10(k), why: `That's the logarithm of ${k}. The level in decibels rises by 10 times that.`, mistake: "not-asked", work: [`logarithm of ${k}: ${num(Math.log10(k), 4)}`] },
        { value: k, why: "One decibel for each would be right if decibels counted things. But they count factors of ten.", mistake: "grows-evenly", work: [`${k} times as many, ${k} decibels more`] },
      ],
      typed: { unit: "decibels", hint: `The power is multiplied by ${k}. What does that do to its logarithm?` },
      solution: [`If one of them has the power P, the level rises from 10 log P to 10 log(${k} P).`, `When numbers multiply, their logarithms add: log(${k} P) = log P + log ${k}.`, `The rise is 10 × log ${k} = 10 × ${num(Math.log10(k), 4)} = ${num(value, 4)} decibels, whatever P is.`],
      sense: `Two of them would add only 3 decibels, and ten of them 10. That's why a full choir isn't painfully louder than one singer.`,
      proof: () => 10 * powerFor(10, k),
    };
  }
  if (kind === 1) {
    const G = r.pick([50, 100, 200, 500, 1000, 5000, 10000, 1e5, 1e6]), half = r.chance(0.5), value = Math.log10(G) / 0.301, name = r.pick(["iodine-131", "cobalt-60", "cesium-137", "tritium"]);
    return {
      question: half ? `A sample of ${name} loses half of its radioactivity in every half-life. How many half-lives does it take until only 1/${num(G)} is left? Give your answer as a decimal. The logarithm of 2 to the base 10 is 0.3010.` : `A sheet of paper gets twice as thick with every fold. How many folds would make it ${num(G)} times as thick, if you could keep folding? Give your answer as a decimal. The logarithm of 2 to the base 10 is 0.3010.`,
      right: { value, why: `The logarithm of ${num(G)} is ${num(Math.log10(G), 4)}. Each factor of 2 uses up 0.3010 of that, and ${num(Math.log10(G), 4)} ÷ 0.3010 = ${num(value, 4)}.` },
      wrong: [
        { value: G / 2, why: `You divided by 2 once. But every ${half ? "half-life" : "fold"} is another factor of 2.`, mistake: "power-as-factor", work: [`${num(G)} ÷ 2 = ${num(G / 2)}`] },
        { value: Math.log10(G), why: "That's how many factors of ten there are. The question is about factors of 2.", mistake: "base-left-out", work: [`logarithm of ${num(G)}: ${num(Math.log10(G), 4)}`] },
        { value: Math.log10(G) * 0.301, why: "You multiplied by 0.3010. But a factor of 2 is smaller than a factor of ten, so it takes more of them. That means you divide.", mistake: "wrong-way", work: [`${num(Math.log10(G), 4)} × 0.3010 = ${num(Math.log10(G) * 0.301, 4)}`] },
        { value: Math.log10(G) - 0.301, why: "You subtracted 0.3010 once, which removes one factor of 2. How many times can you do that?", mistake: "add-or-multiply", work: [`${num(Math.log10(G), 4)} − 0.3010 = ${num(Math.log10(G) - 0.301, 4)}`] },
      ],
      typed: { unit: half ? "half-lives" : "folds", hint: `n factors of 2 have the logarithm n × 0.3010, and that has to equal the logarithm of ${num(G)}.` },
      solution: [`After n steps the factor is 2ⁿ, and that has to be ${num(G)}.`, `Take the logarithm of both sides. n equal factors add up to n equal logarithms: n × 0.3010 = ${num(Math.log10(G), 4)}.`, `n = ${num(Math.log10(G), 4)} ÷ 0.3010 = ${num(value, 4)}.`],
      sense: `Ten steps give 2¹⁰ = 1,024, which is about a thousand. So ${num(G)} takes ${G < 900 ? "fewer than ten" : G < 1100 ? "about ten" : "more than ten"}.`,
      proof: () => powerFor(2, G),
    };
  }
  const ROOT10 = [[2, 3.1623], [4, 1.7783], [8, 1.3335], [16, 1.1548], [32, 1.0746]] as const, used = ROOT10.filter(() => r.chance(0.55)), x = used.reduce((p, [, f]) => p * f, 1), value = used.reduce((p, [d]) => p + 1 / d, 0);
  if (used.length < 2 || used.length > 4) return null;
  return {
    question: `If you keep taking square roots of 10, you get 3.1623, 1.7783, 1.3335, 1.1548 and 1.0746, which are 10 to the powers 1/2, 1/4, 1/8, 1/16 and 1/32. You divide ${num(x, 4)} by ${used.map(([, f]) => f).join(", then by ")}, and 1 is left. What is the logarithm of ${num(x, 4)} to the base 10?`,
    right: { value, why: `The number is the product of these blocks, so their powers add: ${used.map(([d]) => `1/${d}`).join(" + ")} = ${num(value, 5)}.` },
    wrong: [
      { value: used.reduce((p, [d]) => p / d, 1), why: "You multiplied the powers. But when the blocks multiply, their powers add.", mistake: "add-or-multiply", work: [`${used.map(([d]) => `1/${d}`).join(" × ")} = ${num(used.reduce((p, [d]) => p / d, 1))}`] },
      { value: 1 / used[used.length - 1][0], why: "That's only the power of the last block. Every block you divided by is part of the number.", mistake: "not-asked", work: [`the last power is 1/${used[used.length - 1][0]}`] },
      { value: used.reduce((p, [, f]) => p + f, 0), why: "You added the blocks themselves. The logarithm is the sum of their powers.", mistake: "add-or-multiply", work: [`${used.map(([, f]) => f).join(" + ")} = ${num(used.reduce((p, [, f]) => p + f, 0))}`] },
    ],
    typed: { unit: "", hint: "The number is the product of all the blocks you divided by. What happens to their powers?" },
    solution: [`Since only 1 is left, the number is ${used.map(([, f]) => f).join(" × ")}.`, `Written as powers of ten, these blocks have the powers ${used.map(([d]) => `1/${d}`).join(", ")}.`, `When numbers multiply, the powers add: ${used.map(([d]) => num(1 / d, 5)).join(" + ")} = ${num(value, 5)}.`],
    sense: "This is how the early tables were made. A logarithm between 0 and 1 belongs to a number between 1 and 10, so the size is right.",
    proof: () => powerFor(10, x),
  };
};

const growth: Idea["make"] = (r, level): Made | null => {
  if (level === 1) {
    const s = r.pick([0.01, 0.015, 0.02, 0.025, 0.03, 0.035, 0.04, 0.045, 0.05]), up = r.chance(0.5);
    const [thing, time] = up ? r.pick([["The money in a savings account", "a year"], ["The number of people in a city", "a year"], ["The height of a young tree", "a month"], ["The number of cells in a culture", "15 minutes"], ["The area of a patch of moss", "a month"]] as const)
      : r.pick([["The pressure in a bicycle tire", "a week"], ["The light from a lamp", "its way through a window pane"], ["The extra warmth of a cup of tea", "a minute"], ["The air pressure", "a climb up a hill"], ["The charge on a rubbed balloon", "a minute"]] as const);
    const value = up ? (Math.exp(s) - 1) * 100 : (1 - Math.exp(-s)) * 100, factor = up ? 1 + s : 1 - s, way = up ? "grown" : "shrunk";
    return {
      question: `${thing} is multiplied by e^${up ? "" : "(−"}${s}${up ? "" : ")"} in ${time}. By about what percent has it ${way}?`.replace(" in its way", " on its way").replace("in a climb", "on a climb"),
      right: { value, why: `For a small power s, e^s is nearly 1 + s. Here that's ${num(factor)}, so it has ${way} by about ${num(s * 100)} percent.` },
      wrong: [
        { value: factor * 100, why: `It's now ${num(factor * 100)} percent of what it was. ${up ? "But 100 of that was there before, and only the rest is growth." : "The part that's gone is what's missing from 100."}`, mistake: "factor-for-growth", work: [`1 ${up ? "+" : "−"} ${s} = ${num(factor)}, which is ${num(factor * 100)} percent`] },
        { value: factor, why: `${num(factor)} is the factor. See how far it is from 1, and turn that into percent.`, mistake: "factor-for-growth", work: [`1 ${up ? "+" : "−"} ${s} = ${num(factor)}`] },
        { value: s, why: `That's the change as a fraction. In percent it's ${num(s * 100)}.`, mistake: "two-scales", work: [`a fraction of ${s}, written as percent`] },
      ],
      typed: { unit: "%", hint: "For a small s, e^s is close to 1 + s. The 1 is what was there before." },
      solution: [`For a small power s, e^s is very nearly 1 + s. So the factor is about 1 ${up ? "+" : "−"} ${s} = ${num(factor)}.`, `The 1 is what was there before, so the change is ${s} of it, which is ${num(s * 100)} percent.`, `(The exact answer is ${num(value)} percent, so the shortcut does very well.)`],
      sense: `It's really ${up ? "a little more" : "a little less"} than ${num(s * 100)} percent, because ${up ? "the new part grows too" : "each bit is taken from something that has already shrunk"}.`,
      proof: () => { const tiny = s / 1e5; let x = 1; for (let i = 0; i < 1e5; i++) x += up ? tiny * x : -tiny * x; return Math.abs(x - 1) * 100; },
    };
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const s = r.pick([0.002, 0.003, 0.004, 0.005, 0.006, 0.008, 0.01, 0.012, 0.015, 0.02]), back = r.chance(0.5), k = 2.3026;
      const value = back ? s / k : (10 ** s - 1) * 100;
      return either(r, {
        question: back ? `Someone is working out a logarithm to the base 10 by dividing by roots of 10, and at the end a scrap of ${num(1 + s, 5)} is left. What is the logarithm of this scrap, to the base 10? For small s, 10 to the power s is nearly 1 + 2.3026 s.` : `Something is multiplied by 10 to the power ${s}. By about what percent has it grown?`,
        right: { value, why: back ? `2.3026 s has to be ${s}, so s = ${s} ÷ 2.3026 = ${num(value)}.` : `For small s, 10 to the power s is nearly 1 + 2.3026 s. And 2.3026 × ${s} is ${few(k * s)}, which is about ${few(k * s * 100)} percent.` },
        wrong: back ? [
          { value: s, why: "You took the part above 1 as the power. That works for the base e, but for the base 10 the part above 1 is 2.3026 times as large as the power.", mistake: "base-left-out", work: [`${num(1 + s, 5)} = 1 + ${s}`] },
          { value: s * k, why: "You multiplied by 2.3026. To get from the scrap back to the power, you have to divide.", mistake: "wrong-way", work: [`${s} × 2.3026 = ${few(s * k)}`] },
        ] : [
          { value: s * 100, why: "That's the shortcut for the base e. With the base 10, the same power brings 2.3026 times as much growth.", mistake: "base-left-out", work: [`1 + ${s}, so ${num(s * 100)} percent`] },
          { value: (s * 100) / k, why: "You divided by 2.3026. But 10 is larger than e, so its powers grow faster, not slower.", mistake: "wrong-way", work: [`${num(s * 100)} ÷ 2.3026 = ${num((s * 100) / k)}`] },
          { value: 100 * 10 ** s, why: "That's how much there is now, as a percentage of what there was. Take away the 100.", mistake: "factor-for-growth", work: [`1 + ${few(k * s)} = ${num(1 + k * s, 4)}`] },
        ],
        typed: { unit: back ? "" : "%", hint: back ? "What s makes 1 + 2.3026 s equal to the scrap?" : "The shortcut 1 + s is for the base e. What extra number do you need for the base 10?" },
        solution: back ? ["The scrap is very close to 1, so we can use the shortcut: 10 to the power s is nearly 1 + 2.3026 s.", `The part above 1 has to match, so 2.3026 s = ${s}.`, `s = ${s} ÷ 2.3026 = ${num(value)}.`] : ["10 is e to the power 2.3026, so 10 to the power s is e^(2.3026 s).", `For a small s that's nearly 1 + 2.3026 s, which here is about 1 + ${few(k * s)}.`, `So the growth is ${few(k * s)}, or about ${few(k * s * 100)} percent.`],
        sense: back ? "It's less than half of the part above 1, which makes sense because powers of 10 grow quickly." : "That's more than twice what e would give you with the same power.",
        proof: () => (back ? powerFor(10, 1 + s) : (1 / Math.pow(rootOf(10, 100), -100 * s) - 1) * 100),
      });
    }
    const R = r.pick([0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]), n = r.pick([2, 3, 4, 5, 6, 10, 12]), part = R / n, value = copies(1 + part, n), once = num(1 + part, 5), what = r.pick(["A loan", "A debt", "An amount of money", "A prize in a fairy tale"]);
    return either(r, {
      question: `${what} would grow by ${num(R * 100)} percent if the interest were added just once, at the end of the year. Instead, it grows by 1/${n} of that percentage ${n} times a year, each time counting everything that's there by then. How many times as large is it after a year?`,
      right: { value, why: `Each time it grows by ${num(part * 100, 4)} percent, which is a factor of ${once}. Do that ${n} times and you get ${once}${raised(n)} = ${num(value)}.` },
      wrong: [
        { value: 1 + R, why: `You added ${n} equal amounts. But from the second time on, what was added before grows too.`, mistake: "grows-evenly", work: [`${n} times 1/${n} of ${num(R * 100)} percent is ${num(R * 100)} percent`, `1 + ${num(R)} = ${num(1 + R)}`] },
        { value: 1 + part, why: "That's the factor for just one of the steps.", mistake: "not-asked", work: [`1 + ${num(R)}/${n} = ${once}`] },
        { value: value - 1, why: "That's only what was added. The question asks how many times as large it is, so the start has to be in there too.", mistake: "factor-for-growth", work: [`${num(value)} − 1 = ${num(Number(value.toPrecision(3)) - 1)}`] },
      ],
      typed: { unit: "times", hint: "Find the factor for one step. How many times does it get used?" },
      solution: [`One step adds ${num(R * 100)}/${n} = ${num(part * 100, 4)} percent, so it multiplies by ${once}.`, `The next step multiplies all of that again, so after ${n} steps the factor is ${once}${raised(n)}.`, `That comes to ${num(value)}.`],
      sense: `It's more than ${num(1 + R)}, but less than ${R === 1 ? "e" : `e^${num(R)}`} = ${num(Math.exp(R))}, which is what you'd get with endlessly many tiny steps.`,
      proof: () => { let x = 1; for (let i = 0; i < n; i++) x += x * part; return x; },
    });
  }
  // The same small share, many times over.
  const [thing, share, unit, goes] = r.pick([["The extra pressure in a bicycle tire", [1, 1.5, 2], "days", -1], ["The extra warmth of a cup of tea", [3, 4, 5], "minutes", -1], ["Daylight on its way down into a clear lake", [4, 5, 8, 10], "meters", -1], ["A dose of medicine in the blood", [8, 10, 12, 15], "hours", -1], ["The air pressure on the way up a mountain", [1.2], "steps of 100 meters", -1], ["A savings account", [2, 3, 4, 5], "years", 1], ["The population of a country", [1, 1.5, 2, 2.5], "years", 1], ["A forest that's left alone", [2, 3, 4], "years", 1]] as const);
  const p = r.pick(share as readonly number[]) / 100, f = 1 + goes * p, verb = goes > 0 ? "grows by" : "loses", high = unit === "steps of 100 meters", one = high ? "step of 100 meters" : unit.replace(/s$/, ""), every = high ? "100 meters" : one, e = (x: number, n = "") => `e^${goes > 0 && !n ? "" : `(${goes > 0 ? "" : "−"}`}${num(x)}${n}${goes > 0 && !n ? "" : ")"}`;
  if (p > 0.05 || r.chance(0.5)) {
    const n = Math.round((r.pick([0.5, 0.7, 0.9, 1.1, 1.4, 1.8]) / p) / 5) * 5, value = copies(f, n) * 100, even = 100 + goes * p * n * 100, quick = Math.abs(Math.exp(goes * p * n) * 100 - value) < 0.025 * value;
    if (n < 5 || (high && n > 85)) return null;
    return either(r, {
      question: `${thing} ${verb} ${num(p * 100)} percent ${goes > 0 ? "" : "of what's there "}every ${every}. After ${n} ${unit}, what percent of the starting amount is ${goes > 0 ? "there" : "left"}?`,
      right: { value, why: `Each time it's multiplied by ${num(f)}. Do that ${n} times and you get ${num(f)}${raised(n)} = ${num(value / 100)}, or ${num(value)} percent.` },
      wrong: [
        { value: even > 0 ? even : 0, why: `You ${goes > 0 ? "added" : "took away"} the same amount ${n} times. But each time it's a fraction of what's there at that moment.`, mistake: "grows-evenly", work: [`${n} × ${num(p * 100)} = ${num(n * p * 100)} percent${even < 0 ? ", so nothing would be left" : ""}`] },
        { value: Math.abs(100 - value), why: goes > 0 ? "That's only what was added. The 100 percent from the start is still there too." : "That's what's gone. The question is what's left.", mistake: "factor-for-growth", work: [goes > 0 ? `${num(value)} − 100 = ${num(round(value) - 100)}` : `100 − ${num(value)} = ${num(100 - round(value))}`] },
        { value: 100 * f, why: `That's after just one ${one}.`, mistake: "not-asked", work: [`100 ${goes > 0 ? "+" : "−"} ${num(p * 100)} = ${num(100 * f)}`] },
      ],
      typed: { unit: "%", hint: `What factor does one ${one} bring? Use it ${n} times.${quick ? ` There's a shortcut: e to the power ${goes > 0 ? "" : "−"}${num(p)} × ${n}.` : ""}` },
      solution: [`In one step it's multiplied by 1 ${goes > 0 ? "+" : "−"} ${num(p)} = ${num(f)}.`, `After ${n} steps the factor is ${num(f)}${raised(n)}.`, `There's a shortcut: ${num(f)} is nearly ${e(p)}, so ${n} of them make about ${e(p * n)} = ${num(Math.exp(goes * p * n))}.${quick ? "" : " But these steps aren't tiny, and the small errors add up, so it's only a rough guide."}`, `Multiplied out in full it's ${num(value / 100)}, so ${num(value)} percent of the start.`],
      sense: goes > 0 ? `It's more than the ${num(even)} percent you'd get from even growth, because the new part grows too.` : `There's always some left, because taking a fraction of something never takes all of it.`,
      proof: () => { let x = 100; for (let i = 0; i < n; i++) x += goes * p * x; return x; },
    });
  }
  const value = Math.log(goes > 0 ? 2 : 0.5) / Math.log(f), other = goes > 0 ? 100 / (p * 100) : 50 / (p * 100);
  return either(r, {
    question: `${thing} ${verb} ${num(p * 100)} percent ${goes > 0 ? "" : "of what's there "}every ${every}. After how many ${unit} ${goes > 0 ? "has it doubled" : "is half of it left"}? The natural logarithm of 2 is 0.693.`,
    right: { value, why: `${goes > 0 ? "Doubling" : "Halving"} means a factor of ${e(0.693)}. Each ${one} brings nearly ${e(p)}, so it takes about 0.693 ÷ ${num(p)} = ${num(0.693 / p)}.` },
    wrong: [
      { value: other, why: `You let ${goes > 0 ? "it grow" : "it shrink"} by the same amount each time. But the amount changes, because it's always a fraction of what's there.`, mistake: "grows-evenly", work: [`${goes > 0 ? 100 : 50} ÷ ${num(p * 100)} = ${num(other)}`] },
      { value: goes > 0 ? 2 / p : 1 / p, why: goes > 0 ? "You waited for 200 percent to be added. But 100 is there from the start, and the steps grow too, so it takes even less time." : `By then only about 1/e is left, which is 0.37. You get to half sooner than that.`, mistake: goes > 0 ? "factor-for-growth" : "grows-evenly", work: [goes > 0 ? `200 ÷ ${num(p * 100)} = ${num(2 / p)}` : `100 ÷ ${num(p * 100)} = ${num(1 / p)}`] },
      { value: 0.693 * p * 100, why: "You multiplied. But if each step changes it by more, it takes fewer steps, so you have to divide.", mistake: "wrong-way", work: [`0.693 × ${num(p * 100)} = ${num(0.693 * p * 100)}`] },
    ],
    typed: { unit: high ? "steps" : unit, hint: `Write one step as e to a small power. How many of those powers add up to ${goes > 0 ? "" : "−"}0.693?` },
    solution: [`One ${one} multiplies by ${num(f)}, which is nearly ${e(p)}.`, `After n of them the powers add up, and you have ${e(p, " n")}.`, `${goes > 0 ? "2 is e^0.693" : "One half is e^(−0.693)"}, so ${num(p)} n = 0.693, which makes n about ${num(0.693 / p)}.`, `(The exact answer is ${num(value)}.)`],
    sense: `There's a handy rule of thumb: divide 70 by the percentage. Here 70 ÷ ${num(p * 100)} is ${num(70 / (p * 100))}.`,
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
          [[b, a], "The second product has i² in it, and that's −1. You took it as +1.", "lost-minus", [`i × ${b < 0 ? `(${im(b)})` : im(b)} = ${num(b)}`]],
          [[0, a + b], "You wrote i × i as i, the way 1 × 1 is 1. But i² is −1, which is an ordinary number.", "i-as-ordinary", [`${im(a)} ${b < 0 ? "−" : "+"} ${im(Math.abs(b))} = ${cx(0, a + b)}`]],
          [[a - b, 0], "The i has to multiply both parts, but you only multiplied the second one.", "pairs-only", [`${num(a)} ${next(b)} i² = ${num(a - b)}`.replace(/ 1 i²/, " i²")]],
        ]),
        solution: [`The i multiplies both parts: i × ${inBrackets(a)} = ${im(a)}, and i × ${b < 0 ? `(${im(b)})` : im(b)} = ${Math.abs(b) === 1 ? (b < 0 ? "−" : "") : `${num(b)} `}i².`, `i² is −1, so the second piece is ${num(-b)}.`, `Together that's ${cx(...z)}.`],
        sense: `An arrow that went ${Math.abs(a)} to the ${a > 0 ? "right" : "left"} and ${Math.abs(b)} ${b > 0 ? "up" : "down"} now goes ${Math.abs(b)} to the ${b > 0 ? "left" : "right"} and ${Math.abs(a)} ${a > 0 ? "up" : "down"}, and that's a quarter turn to the left.`,
        proof: () => cx(...byTurning(0, 1, a, b)),
      };
    }
    const a = r.int(2, 9), b = small(r, 9), square = r.chance(0.25), c = square ? a : b, value = -a * c;
    return {
      question: square ? `What is (${im(a)})²?` : `What is (${im(a)}) × (${im(b)})?`,
      right: { value, why: `${a} × ${inBrackets(c)} = ${num(a * c)}, and i × i = −1. So the product is ${num(value)}.` },
      wrong: [
        { value: -value, why: "The numbers are right. But i × i is −1, and that flips the sign.", mistake: "lost-minus", work: [`${a} × ${inBrackets(c)} = ${num(a * c)}, and i² was left out`] },
        { value: a + c, why: "You added, but the question asks you to multiply these two numbers.", mistake: "add-or-multiply", work: [`${a} ${next(c)} = ${num(a + c)}`] },
        { value: -(a + c), why: "You remembered that i² = −1, but you added the numbers in front instead of multiplying them.", mistake: "add-or-multiply", work: [`−(${a} ${next(c)}) = ${num(-a - c)}`] },
      ],
      typed: { unit: "", hint: "Multiply the ordinary numbers first. Then what is i × i?" },
      solution: [`The order doesn't matter, so put the ordinary numbers together: ${a} × ${inBrackets(c)} = ${num(a * c)}.`, `What's left is i × i, and that's −1.`, `${num(a * c)} × (−1) = ${num(value)}.`],
      sense: "Each i is a quarter turn, and two quarter turns make a half turn. That's why the answer is back on the line of ordinary numbers.",
      proof: () => byTurning(0, a, 0, c)[0],
    };
  }
  if (level === 2) {
    const same = r.chance(0.25), a = small(r), b = small(r), c = same ? a : small(r), d = same ? b : small(r), [x, y] = [a * c - b * d, a * d + b * c], part = r.int(0, 2);
    const text = same ? `(${cx(a, b)})²` : `(${cx(a, b)})(${cx(c, d)})`, table = `${num(a * c)}, ${im(a * d)}, ${im(b * c)} and ${num(b * d)} i²`.replace(/(\D)1 i²/, "$1i²");
    const solution = [`Each part meets each part, which makes four products: ${num(a)} × ${inBrackets(c)}, ${num(a)} × ${d < 0 ? `(${im(d)})` : im(d)}, ${im(b)} × ${inBrackets(c)} and ${im(b)} × ${d < 0 ? `(${im(d)})` : im(d)}. They come to ${table}.`, `i² is −1, so the last one is ${num(-b * d)}.`, `Without i: ${num(a * c)} ${next(-b * d)} = ${num(x)}. In front of i: ${num(a * d)} ${next(b * c)} = ${num(y)}.`, `The product is ${cx(x, y)}.`];
    const sense = `You can check it with the squares of the lengths. ${a * a + b * b} × ${c * c + d * d} = ${num((a * a + b * b) * (c * c + d * d))}, and the squares of ${num(x)} and ${num(y)} add up to the same thing.`;
    if (part === 2) return {
      question: `Multiply out: ${text}.`,
      ...pickOne([x, y], `The four products are ${table}. Since i² is −1, that makes ${cx(x, y)}.`, [
        [[a * c + b * d, y], "You have all four products. But i² is −1, so the last one has to change its sign.", "lost-minus", [`${num(a * c)} ${next(b * d)} = ${num(a * c + b * d)}`]],
        [[a * c, b * d], "You multiplied first with first and second with second. That leaves out two of the four products, and i × i isn't i.", "pairs-only", [`${num(a * c)} and ${im(b * d)}`]],
        [[a * c - b * d, 0], "First with first and second with second are right, but the two mixed products are missing.", "pairs-only", [`${num(a * c)} ${next(-b * d)} = ${num(x)}`]],
      ]),
      solution, sense, proof: () => cx(...byTurning(a, b, c, d)),
    };
    const real = part === 0, value = real ? x : y;
    if (value === 0) return null;
    return {
      question: real ? `Multiply out: ${text}. What is the real part of the answer?` : `Multiply out: ${text}. What is the imaginary part of the answer, the number in front of i?`,
      right: { value, why: `${real ? `${num(a * c)} ${next(-b * d)} = ${num(x)}, because i² is −1` : `The two mixed products give ${num(a * d)} ${next(b * c)} = ${num(y)}`}. The whole answer is ${cx(x, y)}.` },
      wrong: real ? [
        { value: a * c + b * d, why: `You took i² as +1. The last product, ${num(b * d)} i², is really ${num(-b * d)}.`, mistake: "lost-minus", work: [`${num(a * c)} ${next(b * d)} = ${num(a * c + b * d)}`] },
        { value: a * c, why: "One more product ends up without an i, and that's the product of the two parts with i.", mistake: "pairs-only", work: [`${num(a)} × ${inBrackets(c)} = ${num(a * c)}`] },
        { value: y, why: "That's the imaginary part, the number in front of i. The real part is the one without i.", mistake: "not-asked", work: [`${num(a * d)} ${next(b * c)} = ${num(y)}`] },
      ] : [
        { value: a * d, why: "There are two mixed products, and you only counted one of them.", mistake: "pairs-only", work: [`${num(a)} × ${inBrackets(d)} = ${num(a * d)}`] },
        { value: b * d, why: "Second with second gives i², which is an ordinary number. The number in front of i comes from the mixed products.", mistake: "pairs-only", work: [`${num(b)} × ${inBrackets(d)} = ${num(b * d)}`] },
        { value: x, why: "That's the real part, the one without i.", mistake: "not-asked", work: [`${num(a * c)} ${next(-b * d)} = ${num(x)}`] },
        { value: a * d - b * c, why: "You subtracted one mixed product from the other. They add up, each with the sign it already has.", mistake: "lost-minus", work: [`${num(a * d)} ${next(-b * c)} = ${num(a * d - b * c)}`] },
      ],
      typed: { unit: "", hint: "Write down all four products. One of them has i² in it." },
      solution, sense, proof: () => byTurning(a, b, c, d)[real ? 0 : 1],
    };
  }
  if (r.chance(0.55)) {
    const c = r.int(1, 4), d = small(r, 4), x = small(r, 6), y = small(r, 6), [a, b] = [x * c - y * d, x * d + y * c], size = c * c + d * d, find = r.chance(0.35);
    if (a === 0 || b === 0 || size === 2) return null;
    return {
      question: find ? `Which number X solves (${cx(c, d)}) X = ${cx(a, b)}?` : `What is (${cx(a, b)}) ÷ (${cx(c, d)})?`,
      ...pickOne([x, y], `Multiply top and bottom by the conjugate, ${cx(c, -d)}. The bottom becomes ${size} and the top becomes ${cx(x * size, y * size)}.`, [
        [[(a * c - b * d) / size, (a * d + b * c) / size].map((v) => round(v)) as [number, number], `You multiplied the top by ${cx(c, d)}. You need the conjugate, ${cx(c, -d)}, or the i won't go away on the bottom.`, "wrong-way", [`top: ${cx(a * c - b * d, a * d + b * c)}`, `divided by ${size}`]],
        [[a / c, b / d].map((v) => round(v)) as [number, number], "You divided part by part. But if you multiply your answer by the bottom, you don't get the top back.", "pairs-only", [`${num(a)} ÷ ${num(c)} and ${num(b)} ÷ ${inBrackets(d)}`]],
        [[x * size, y * size], `That's the top after multiplying by ${cx(c, -d)}. You still have to divide it by ${size}.`, "not-asked", [`(${cx(a, b)})(${cx(c, -d)}) = ${cx(x * size, y * size)}`]],
      ]),
      solution: [...(find ? [`X is ${cx(a, b)} divided by ${cx(c, d)}.`] : []), `Turn the bottom into an ordinary number. Multiply top and bottom by its conjugate, ${cx(c, -d)}.`, `Bottom: ${c}² + ${Math.abs(d)}² = ${size}.`, `Top: (${cx(a, b)})(${cx(c, -d)}) = ${cx(x * size, y * size)}.`, `Divide both parts by ${size}: ${cx(x, y)}.`],
      sense: `Check it by multiplying back: (${cx(c, d)})(${cx(x, y)}) has to give ${cx(a, b)} again. In the next lesson, a division like this one solves the pushed swing.`,
      proof: () => { const long = Math.hypot(a, b) / Math.hypot(c, d), turn = Math.atan2(b, a) - Math.atan2(d, c); return cx(Math.round(long * Math.cos(turn)), Math.round(long * Math.sin(turn))); },
    };
  }
  const p = small(r, 6), q = r.int(1, 7), B = -2 * p, C = p * p + q * q;
  return {
    question: `Which of these numbers solves the equation x² ${next(B)} x + ${C} = 0?`.replace(" 1 x", " x"),
    ...pickOne([p, q], `Then x ${next(-p)} is ${im(q)}, and its square is −${q * q}. That's exactly what the equation needs.`, [
      [[p + q, 0], `The square has to be −${q * q}, which is below zero. You took the root of +${q * q}.`, "lost-minus", [`(x ${next(-p)})² = ${q * q}`, `x = ${num(p)} + ${q}`]],
      [[-p, q], `The ${num(p)} has the wrong sign. In (x ${next(-p)})² the bracket is zero at x = ${num(p)}.`, "wrong-way", [`x = ${num(-p)} + ${im(q)}`]],
      [[p, q * q], `${q * q} is the square. What goes in front of the i is its root, ${q}.`, "not-asked", [`(x ${next(-p)})² = −${q * q}`]],
      [[2 * p, q], `Only half of ${Math.abs(B)} belongs in the bracket, because squaring x ${next(-p)} already gives 2 × ${Math.abs(p)} x in the middle.`, "not-asked", [`(x ${next(-2 * p)})² = −${q * q}`, `x = ${cx(2 * p, q)}`]],
    ]),
    solution: [`Complete the square: (x ${next(-p)})² = x² ${next(B)} x + ${p * p}. So the equation says (x ${next(-p)})² + ${q * q} = 0.`, `Then (x ${next(-p)})² = −${q * q}. No ordinary number can do that, but ${im(q)} and −${im(q)} can.`, `So x = ${cx(p, q)}. The other solution is ${cx(p, -q)}.`],
    sense: `Put it back in: x² = ${cx(p * p - q * q, 2 * p * q)}, and ${num(B)} x = ${cx(B * p, B * q)}. Add ${C}, and both parts come out as 0.`,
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
        right: { value, why: `${num(Math.abs(a))}² + ${num(Math.abs(b))}² = ${num(value * value, 5)}, and the square root of that is ${num(value)}.` },
        wrong: [
          { value: Math.abs(a) + Math.abs(b), why: "That's the walk along the two sides. The arrow takes the shortcut across the corner.", mistake: "sides-added", work: [`${num(Math.abs(a))} + ${num(Math.abs(b))} = ${num(Math.abs(a) + Math.abs(b))}`] },
          { value: value * value, why: "That's the length squared. You still have to take the square root.", mistake: "not-asked", work: [`${num(Math.abs(a))}² + ${num(Math.abs(b))}² = ${num(value * value, 5)}`] },
          { value: Math.sqrt(Math.abs(a * a - b * b)), why: "You let the i bring in a minus. But across and up are the two sides of a triangle, so both squares get a plus.", mistake: "lost-minus", work: [`the root of ${num(Math.max(a * a, b * b), 5)} − ${num(Math.min(a * a, b * b), 5)}`] },
        ],
        typed: { unit: "", hint: "Across and up are at right angles. The i only tells you which part goes up." },
        solution: [`The arrow goes ${num(Math.abs(a))} ${a < 0 ? "to the left" : "to the right"} and ${num(Math.abs(b))} ${b < 0 ? "down" : "up"}. Those are the two short sides of a right triangle.`, `Pythagoras: ${num(Math.abs(a))}² + ${num(Math.abs(b))}² = ${num(value * value, 5)}.`, `The square root of that is ${num(value)}.`],
        sense: `It's longer than ${num(Math.max(Math.abs(a), Math.abs(b)))}, the longer of the two sides, but shorter than both together.`,
        proof: () => Math.abs(a * Math.cos(Math.atan2(b, a)) + b * Math.sin(Math.atan2(b, a))),
      });
    }
    const n = r.int(3, 41), names = ["1", "i", "−1", "−i"], way = ["to the right", "straight up", "to the left", "straight down"], at = n % 4, k = r.pick([1, 1, 2, 3, 5]), say = (j: number) => (k === 1 ? names[j] : ["", "", "−", "−"][j] + k + (j % 2 ? " i" : ""));
    return {
      question: `What is ${k === 1 ? "" : `${k} × `}i${raised(n)}?`,
      right: { text: say(at), value: say(at), why: `Each i is a quarter turn, and four of those make a full turn. ${n < 4 ? `Here we only have ${n}` : at === 0 ? `So ${n} of them make ${many(n / 4, "full turn")} with nothing left over` : `So ${n} of them make ${many((n - at) / 4, "full turn")} and ${many(at, "quarter turn")}`}. The arrow points ${way[at]}.` },
      wrong: [
        { text: say((at + 2) % 4), value: say((at + 2) % 4), why: "That's half a turn off. Count the quarter turns again, because every two of them bring a minus sign.", mistake: "lost-minus" },
        { text: say((at + 1) % 4), value: say((at + 1) % 4), why: `That's one quarter turn too far. Start at 1, not at i, because the first factor of i already makes the first turn.`, mistake: "counted-the-posts", work: [`${n} more turns after i make ${n + 1}`] },
        { text: cx(0, n * k), value: cx(0, n * k), why: `You multiplied i by ${n}. But the power says how many times to turn, and turning doesn't make the arrow longer.`, mistake: "power-as-factor", work: [`${k === 1 ? "" : `${k} × `}${n} × i`] },
      ],
      solution: [`Multiplying by i is a quarter turn to the left. We start from 1, which points to the right, and make ${n} of those turns.`, `Every four of them bring the arrow back to where it was. ${n < 4 ? `${n} is less than 4` : at ? `${n} is ${n - at} + ${at}` : n === 4 ? "4 is exactly one full turn" : `${n} is ${n / 4} times 4`}, so ${at === 0 ? "no turn is" : `${many(at, "quarter turn")} ${at === 1 ? "is" : "are"}`} left over.`, `The arrow points ${way[at]}: ${say(at)}.`],
      sense: `The length stays ${k}, no matter how many turns you make.`,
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
          { value: h + l, why: "You added the lengths. But one number stretches the other, so the lengths multiply.", mistake: "add-or-multiply", work: [`${h} + ${l} = ${h + l}`] },
          { value: (p + q) * (s + t), why: "You added across and up to get each length. But the arrow takes the shortcut across the corner.", mistake: "sides-added", work: [`${p} + ${q} = ${p + q}, ${s} + ${t} = ${s + t}`, `${p + q} × ${s + t} = ${(p + q) * (s + t)}`] },
          { value: value * value, why: "That's the length squared. You still have to take the square root.", mistake: "not-asked", work: [`${h * h} × ${l * l} = ${num(value * value)}`] },
        ],
        typed: { unit: "", hint: "You don't have to multiply it out. How long is each arrow?" },
        solution: [`The first arrow is √(${p}² + ${q}²) = ${h} long, and the second is √(${s}² + ${t}²) = ${l} long.`, "When you multiply two complex numbers, one stretches and turns the other, so their lengths multiply.", `${h} × ${l} = ${value}.`],
        sense: "You don't need the angles at all, because turning doesn't change a length.",
        proof: () => Math.hypot(a * c - b * d, a * d + b * c),
      });
    }
    const L = r.pick([2, 3, 4, 5, 6, 1.5, 0.5]), M = r.pick([2, 3, 4, 5, 1.5]), A = r.int(1, 33) * 10, B = r.int(1, 33) * 10, divide = kind === 2, top = divide ? round(L * M, 4) : L;
    const long = divide ? L : round(L * M, 4), angle = full(divide ? A - B : A + B), say = (x: number, y: number) => `${num(x)} long, at ${num(full(y))}°`, raw = divide ? A - B : A + B;
    if (A === B || angle === 0) return null;
    return {
      question: divide ? `One arrow is ${num(top)} long and points at ${A}°. Divide it by an arrow that is ${num(M)} long and points at ${B}°. What do you get?` : `One arrow is ${num(L)} long and points at ${A}°. Another is ${num(M)} long and points at ${B}°. Multiply the two numbers. What do you get?`,
      right: { text: say(long, angle), value: say(long, angle), why: divide ? `Divide the lengths: ${num(top)} ÷ ${num(M)} = ${num(long)}. Subtract the angles: ${A} − ${B} = ${num(raw)}°${raw < 0 ? `, which is the same as ${angle}°` : ""}.` : `Multiply the lengths: ${num(L)} × ${num(M)} = ${num(long)}. Add the angles: ${A} + ${B} = ${raw}°${raw > 360 ? `, which is the same as ${angle}°` : ""}.` },
      wrong: [
        { text: say(divide ? Math.abs(top - M) : L + M, angle), value: say(divide ? Math.abs(top - M) : L + M, angle), why: `You have the angle right. But you have to ${divide ? "divide" : "multiply"} the lengths, just as you do with ordinary numbers.`, mistake: "add-or-multiply", work: [divide ? `${num(top)} and ${num(M)} differ by ${num(Math.abs(top - M))}` : `${num(L)} + ${num(M)} = ${num(L + M)}`] },
        { text: say(long, divide ? A + B : A - B), value: say(long, divide ? A + B : A - B), why: divide ? "Dividing undoes a turn, so you have to subtract the second angle." : "Multiplying turns the arrow further by the second angle. It doesn't turn it back.", mistake: "wrong-way", work: [divide ? `${A} + ${B} = ${A + B}` : `${A} − ${B} = ${num(A - B)}`] },
        { text: say(long, divide ? Math.round(A / B) : A * B), value: say(long, divide ? Math.round(A / B) : A * B), why: `Angles are powers. When you ${divide ? "divide numbers, you subtract their powers" : "multiply numbers, their powers add"}.`, mistake: "add-or-multiply", work: [divide ? `${A} ÷ ${B} = ${num(A / B)}` : `${A} × ${B} = ${num(A * B)}, minus the full turns`] },
      ],
      solution: divide ? ["Dividing undoes multiplying, so it shrinks the arrow by the length and turns it back by the angle.", `Length: ${num(top)} ÷ ${num(M)} = ${num(long)}.`, `Angle: ${A} − ${B} = ${num(raw)}°${raw < 0 ? `. Turning ${-raw}° to the right takes you to the same place as ${angle}° to the left` : ""}.`] : ["The second number stretches the first arrow and turns it further.", `Length: ${num(L)} × ${num(M)} = ${num(long)}.`, `Angle: ${A} + ${B} = ${raw}°${raw > 360 ? `. A full turn changes nothing, so ${raw} − 360 = ${angle}°` : ""}.`],
      sense: divide ? `Check it by multiplying back: ${num(long)} × ${num(M)} = ${num(top)}, and ${angle} + ${B} = ${angle + B}°, ${angle + B === A ? "as before" : `which points the same way as ${A}°`}.` : "Multiplying by a plain 2 stretches an arrow without turning it. That fits, because the number 2 points at an angle of zero.",
      proof: () => { const [ax, ay, bx, by] = [top * Math.cos(A * rad), top * Math.sin(A * rad), M * Math.cos(B * rad), M * Math.sin(B * rad)], n = divide ? M * M : 1, s = divide ? -1 : 1, x = (ax * bx - s * ay * by) / n, y = (ay * bx + s * ax * by) / n; return say(round(Math.hypot(x, y), 6), Math.round(full(Math.atan2(y, x) / rad))); },
    };
  }
  if (r.chance(0.5)) {
    const [p, q, h] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]] as const), a = small(r, 6) * h, b = small(r, 6) * h, right = r.chance(0.4), s = right ? -1 : 1, [u, v] = [p / h, q / h], [U, V] = h === 5 ? [num(u), num(v)] : [`${p}/${h}`, `${q}/${h}`], by = (up: number) => `${U} ${up < 0 ? "−" : "+"} ${V} i`, angle = num(Math.atan2(q, p) / rad), x = (a * p - s * b * q) / h, y = (b * p + s * a * q) / h;
    const what = r.pick(["A drawing program", "A computer game", "The software in a robot arm", "A map app on a phone"]);
    if (x === 0 || y === 0) return null;
    return {
      question: `${what} turns points around the center by multiplying them by a number of length 1. The number ${by(1)} turns by ${angle}° to the left. Where does the point ${cx(a, b)} end up when you turn it by ${angle}° to the ${right ? "right" : "left"}?`,
      ...pickOne([x, y], `Multiply by ${by(s)}. The real part is ${num(a * u)} ${next(-s * b * v)} = ${num(x)}, and the imaginary part is ${num(b * u)} ${next(s * a * v)} = ${num(y)}.`, [
        [[(a * p + s * b * q) / h, (b * p - s * a * q) / h], `That's a turn to the ${right ? "left" : "right"}. The question asks for the other direction.`, "wrong-way", [`(${cx(a, b)})(${by(-s)})`]],
        [[(a * p + s * b * q) / h, y], "The product of the two parts with i has i² in it, so it has to change its sign.", "lost-minus", [`${num(a * u)} ${next(s * b * v)} = ${num((a * p + s * b * q) / h)}`]],
        [[a * u, s * b * v], "You multiplied part by part. That would change the arrow's length, and a turn can't do that.", "pairs-only", [`${num(a)} × ${U} and ${num(b)} × ${s < 0 ? `(−${V})` : V}`]],
      ]),
      solution: [`The length of ${by(1)} is √(${p}² + ${q}²) ÷ ${h} = 1, so it only turns.${right ? ` To turn to the right, use its conjugate, ${by(-1)}.` : ""}`, `Multiply out: (${cx(a, b)})(${by(s)}).`, `Real part: ${num(a * u)} ${next(-s * b * v)} = ${num(x)}, because i² is −1.`, `Imaginary part: ${num(b * u)} ${next(s * a * v)} = ${num(y)}.`, `So the point ends up at ${cx(x, y)}.`],
      sense: `The distance from the center hasn't changed: ${num(a)}² + ${num(b)}² and ${num(x)}² + ${num(y)}² are both ${num(a * a + b * b)}.`.replace(/(−[\d,.]+)²/g, "($1)²"),
      proof: () => { const t = Math.atan2(b, a) + s * Math.atan2(q, p), l = Math.hypot(a, b); return cx(Math.round(l * Math.cos(t)), Math.round(l * Math.sin(t))); },
    };
  }
  const [z, long2, angle] = r.pick([["1 + i", 2, 45], ["1 − i", 2, -45], ["−1 + i", 2, 135], ["√3 + i", 4, 30], ["1 + √3 i", 4, 60], ["√3 − i", 4, -30], ["−1 + √3 i", 4, 120]] as const), n = r.int(3, 10), value = long2 ** (n / 2), one = Math.sqrt(long2), long = long2 === 4 ? "2" : "√2", power = long2 === 4 ? `2${raised(n)}` : `(√2)${raised(n)}`;
  return either(r, {
    question: `How long is the arrow (${z})${raised(n)}?`,
    right: { value, why: `The arrow ${z} is ${long} long, and ${n} factors of that make ${power} = ${num(value, 4)}.` },
    wrong: [
      { value: one * n, why: `You multiplied the length by ${n}. But every factor stretches the arrow again, so you need a power of the length.`, mistake: "power-as-factor", work: [`${num(one, 4)} × ${n} = ${num(one * n)}`] },
      { value: long2 ** n, why: `${long2} is the length squared. Take the square root first, and then use it ${n} times.`, mistake: "not-asked", work: [`${long2}${raised(n)} = ${num(long2 ** n)}`] },
      { value: one, why: `That's the length of just one factor, and there are ${n}.`, mistake: "not-asked", work: [`√${long2} = ${num(one, 4)}`] },
    ],
    typed: { unit: "", hint: `How long is ${z}? Each of the ${n} factors stretches the arrow by that much.` },
    solution: [`By Pythagoras, ${z} is √${long2}${long2 === 4 ? " = 2" : ""} long.`, "When you multiply arrows, their lengths multiply, so each factor stretches by that length once more.", long2 === 4 ? `${row(2, n)} = ${num(value)}.` : `Two factors of √2 make 2, so ${power} = ${n % 2 ? `${num(2 ** ((n - 1) / 2))} × ${num(one, 4)}` : `2${raised(n / 2)}`} = ${num(value, 4)}.`],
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
        question: `The natural logarithm of ${b} is ${k}. When you raise ${b} to the power ${num(s)} i, through what angle does the arrow turn? Give it in radians.`,
        right: { value, why: `${b} is e^${k}, so ${b} to the power ${num(s)} i is e^(i θ) with θ = ${k} × ${num(s)} = ${num(value)} radians.` },
        wrong: [
          { value: s, why: `That's the angle for the base e. With the base ${b}, the arrow turns ${k} times as ${k > 1 ? "fast" : "far"}.`, mistake: "base-left-out", work: [`θ = ${num(s)}`] },
          { value: b ** s, why: `That's ${b} to the power ${num(s)}, without the i. With the i, the arrow turns instead of growing.`, mistake: "i-as-ordinary", work: [`${b} to the power ${num(s)} is ${num(b ** s)}`] },
          { value: s / k, why: `You divided by ${k}. But the arrow turns by ${k} for each unit of the power, so you have to multiply.`, mistake: "wrong-way", work: [`${num(s)} ÷ ${k} = ${num(s / k)}`] },
          { value: value / rad, why: "That's the angle in degrees, but the question asks for radians.", mistake: "two-scales", work: [`${num(value, 4)} × 180 ÷ π = ${num(value / rad)}`] },
        ],
        typed: { unit: "radians", hint: `Write ${b} as e^${k}. For a power of a power, the two multiply.` },
        solution: [`Write ${b} as a power of e: ${b} = e^${k}.`, `So ${b} to the power ${num(s)} i is e^(i × ${k} × ${num(s)}).`, `e^(i θ) is an arrow of length 1, turned by θ. Here θ = ${num(value)} radians.`],
        sense: `Once around is 6.28 radians, so counted in full turns, this is ${num(value / (2 * Math.PI), 2)}.`,
        proof: () => powerFor(Math.E, b) * s,
      });
    }
    const L = r.pick([2, 3, 4, 5, 6, 8]), t = r.pick([0.5, 1, 2, 3, 4, 5]);
    return either(r, {
      question: `How long is the arrow ${L} e^(${t === 1 ? "" : `${num(t)} `}i)?`,
      right: { value: L, why: `e^(i θ) always has length 1, so it only turns the ${L}.` },
      wrong: [
        { value: L * Math.exp(t), why: `That's ${L} × e^${num(t)}, without the i. With the i, the arrow turns instead of growing.`, mistake: "i-as-ordinary", work: [`${L} × e^${num(t)} = ${num(L * Math.exp(t))}`] },
        { value: L * t * Math.E, why: "You multiplied by the power and left out the i.", mistake: "power-as-factor", work: [`${L} × 2.718 × ${num(t)} = ${num(L * t * Math.E)}`] },
        { value: L * Math.abs(Math.cos(t)), why: "That's how far the arrow reaches across, not how long it is.", mistake: "not-asked", work: [`${L} × cos ${num(t)}`] },
      ],
      typed: { unit: "", hint: "What does an imaginary power do to the length of an arrow?" },
      solution: [`e^(i θ) is cos θ + i sin θ, so its tip is always on a circle of radius 1. Its length is 1 for every θ.`, `Multiply it by ${L} and you get an arrow of length ${L}. The power only says where it points, which is at ${many(t, "radian")}.`],
      sense: "You can check it with the conjugate, which has −i in the power. Multiply the two and the powers add up to zero, so all that's left is the length squared.",
      proof: () => Math.hypot(L * Math.cos(t), L * Math.sin(t)),
    });
  }
  if (level === 2) {
    if (r.chance(0.5)) {
      const [share, goal, turn] = r.pick([[1, "back to 1 for the first time", "a full turn"], [0.5, "at −1 for the first time", "half a turn"], [0.25, "at i for the first time", "a quarter turn"], [0.75, "at −i for the first time", "three quarters of a turn"], [2, "back to 1 for the second time", "two full turns"]] as const);
      const angle = 2 * Math.PI * share, value = angle / k;
      return either(r, {
        question: `The natural logarithm of ${b} is ${k}. Let s grow from 0. At what value of s is ${b}^(i s) ${goal}?`.replace("10^(i s)", "10 to the power i s"),
        right: { value, why: `That's ${turn}, or ${num(angle, 4)} radians. The arrow turns by ${k} for each unit of s, so s = ${num(angle, 4)} ÷ ${k} = ${num(value, 4)}.` },
        wrong: [
          { value: angle, why: `That's the angle itself. For the base e, s would be the same, but the base ${b} turns ${k} times as ${k > 1 ? "fast" : "far"}.`, mistake: "base-left-out", work: [`s = ${num(angle, 4)}`] },
          { value: angle * k, why: "You multiplied. But an arrow that turns faster gets there at a smaller s, so you have to divide.", mistake: "wrong-way", work: [`${num(angle, 4)} × ${k} = ${num(angle * k, 4)}`] },
          { value: (360 * share) / k, why: `You measured the turn in degrees. But the factor ${k} goes with radians.`, mistake: "two-scales", work: [`${360 * share} ÷ ${k} = ${num((360 * share) / k)}`] },
        ],
        typed: { unit: "", hint: `How many radians are there in ${turn}? Once around is 6.283.` },
        solution: [`${b} is e^${k}, so the arrow turns by the angle ${k} s.`, `To be ${goal.replace(" for the first time", "").replace(" for the second time", "")} it has to make ${turn}, which is ${num(angle, 4)} radians.`, `${k} s = ${num(angle, 4)}, so s = ${num(value)}.`],
        sense: `An ordinary power of ${b} grows and never comes back. This one makes a full turn and starts over every time s grows by ${num((2 * Math.PI) / k)}.`,
        proof: () => { const step = value / 1e4; let [x, y, s] = [1, 0, 0]; const [c, d] = [Math.cos(k * step), Math.sin(k * step)]; let seen = 0, old = 0; while (seen < share * 4 - 1e-9) { [x, y] = [x * c - y * d, x * d + y * c]; s += step; const q = Math.floor(full(Math.atan2(y, x) / rad + 1e-7) / 90); if (q !== old) { seen++; old = q; } } return s; },
      });
    }
    const [volts, mains] = r.pick([[325, 314.2], [170, 377]] as const);
    const [what, w, A, units, u] = r.pick([["a slow swing", r.pick([1.5, 2, 2.5, 3]), r.pick([20, 30, 50, 80]), "centimeters", "cm"], ["a block on a spring", r.pick([4, 5, 6, 8, 10]), r.pick([2, 3, 5, 8]), "centimeters", "cm"], ["a plucked string", r.pick([1200, 1650, 2070, 2765]), r.pick([1, 2, 3]), "millimeters", "mm"], ["the voltage in a wall socket", mains, volts, "volts", "V"]] as const);
    const t = round(r.pick([0.4, 0.7, 0.9, 2.2, 2.6, 3.4, 3.8, 5.3, 5.8]) / w, 2), angle = w * t, value = A * Math.cos(angle);
    if (Math.abs(Math.cos(angle)) < 0.12) return null;
    return either(r, {
      question: `The arrow behind ${what} is ${A === 1 ? "" : `${A} `}e^(${num(w)} i t), in ${units}, where t is the time in seconds. How far across does it reach at t = ${num(t)}? A minus means to the left.`,
      right: { value, why: `The angle is ${num(w)} × ${num(t)} = ${num(angle)} radians, and the reach across is ${A === 1 ? "" : `${A} × `}cos ${num(angle)} = ${num(value)} ${u}.` },
      wrong: [
        { value: A * Math.cos(angle * rad), why: `Your calculator took ${num(angle)} as degrees. In an imaginary power, the angle is always in radians.`, mistake: "two-scales", work: [`${A === 1 ? "" : `${A} × `}cos ${num(angle)}° = ${num(A * Math.cos(angle * rad), 4)}`] },
        { value: A * Math.sin(angle), why: "That's how far up it reaches. For how far across, you need the cosine.", mistake: "not-asked", work: [`${A === 1 ? "" : `${A} × `}sin ${num(angle)} = ${num(A * Math.sin(angle))}`] },
        { value: -value, why: "You have the right size. Now look at where the arrow points. Does it reach to the right or to the left?", mistake: "lost-minus" },
        { value: angle, why: "That's the angle in radians. To see how far across the arrow reaches, take the cosine and multiply by the length.", mistake: "not-asked", work: [`${num(w)} × ${num(t)} = ${num(angle)}`] },
      ],
      typed: { unit: u, hint: "Find the angle first. Then set your calculator to radians and take the cosine." },
      solution: [`e^(i θ) = cos θ + i sin θ. How far across it reaches is the cosine.`, `Here θ = ${num(w)} × ${num(t)} = ${num(angle)} radians, or ${num(angle / rad)}°.`, `cos ${num(angle)} = ${num(Math.cos(angle))}${A === 1 ? `, so it's ${num(value)} mm` : `, and ${A} times that is ${num(value)} ${u}`}.`],
      sense: `An angle of ${num(angle / rad)}° points to the ${Math.cos(angle) > 0 ? "right" : "left"}, so the sign is right. And it can never reach farther than ${A} ${u}.`,
      proof: () => { let [x, y] = [A, 0]; const n = 20000, e = angle / n; for (let i = 0; i < n; i++) { const l = Math.hypot(1, e); [x, y] = [(x - e * y) / l, (y + e * x) / l]; } return x; },
    });
  }
  if (r.chance(0.5)) {
    const [what, rhythms, sizes] = r.pick([["A swing that's left alone", [2, 2.5, 3], [20, 40, 50, 80]], ["A weight on a soft spring", [4, 5, 6, 8, 10], [2, 3, 5, 8]], ["A bottle bobbing in still water", [5, 6, 8], [2, 3, 4]], ["A lamp swaying on its cable", [2, 3, 4], [5, 8, 10]]] as const);
    const w = r.pick<number>(rhythms), g = r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), turns = r.pick([1, 2, 3, 5]), A = r.pick<number>(sizes), t = (2 * Math.PI * turns) / w, value = A * Math.exp(-g * t);
    if (value < 0.02 * A || value > 0.93 * A) return null;
    return either(r, {
      question: `${what} follows the real part of the arrow ${A} e^((−${g} + ${w} i) t), with t in seconds and lengths in centimeters. How long is the arrow after ${many(turns, "full turn")}?`,
      right: { value, why: `${turns === 1 ? "One turn takes" : `${turns} turns take`} ${num(t, 4)} s, and in that time the length shrinks by a factor of e^(−${g} × ${num(t, 4)}) = ${num(value / A)}.` },
      wrong: [
        { value: A * Math.exp(-g), why: "That's the length after just one second.", mistake: "not-asked", work: [`${A} × e^(−${g}) = ${num(A * Math.exp(-g))}`] },
        { value: A * Math.exp(-g * turns), why: `The ${g} goes with each second, not with each turn.`, mistake: "two-scales", work: [`${A} × e^(−${g} × ${turns}) = ${num(A * Math.exp(-g * turns))}`] },
        { value: Math.max(A * (1 - g * t), 0), why: "You took away the same amount every second. But it's the same fraction each time, not the same amount.", mistake: "grows-evenly", work: [`${g} × ${num(t, 4)} = ${num(g * t, 4)} times the start is gone`, g * t >= 1 ? "so nothing would be left" : `${A} × (1 − ${num(g * t, 4)}) = ${num(A * (1 - g * t))}`] },
        { value: A * Math.exp(g * t), why: "You lost the minus in the power. This arrow would grow.", mistake: "lost-minus", work: [`${A} × e^${num(g * t, 4)} = ${num(A * Math.exp(g * t))}`] },
      ],
      typed: { unit: "cm", hint: `Split the power. One factor shrinks the arrow and the other turns it. How many seconds does it take to make ${many(turns, "full turn")}?` },
      solution: [`Powers add, so the arrow is ${A} × e^(−${g} t) × e^(${w} i t). The first factor shrinks it and the second turns it.`, `It turns by ${w} radians every second. ${turns === 1 ? "One full turn is" : `${turns} full turns are`} ${num(2 * Math.PI * turns, 4)} radians, and that takes ${num(2 * Math.PI * turns, 4)} ÷ ${w} = ${num(t, 4)} s.`, `In that time the length becomes ${A} × e^(−${g} × ${num(t, 4)}) = ${A} × e^(−${num(g * t, 4)}) = ${num(value)} cm.`],
      sense: `It points to the right again, just as it did at the start, but it's ${num(100 - (value / A) * 100, 2)} percent shorter.`,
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
        { value: (p * s + m * q * t) / (h * l), why: `The product of the two parts with i has i² in it, which is −1. ${minus ? "Together with the minus from the second angle, that makes a plus." : "So you have to subtract it."}`, mistake: "lost-minus", work: [`${p * s}/${h * l} ${minus ? "−" : "+"} ${q * t}/${h * l} = ${num((p * s + m * q * t) / (h * l))}`] },
        { value: p / h + m * (s / l), why: `You ${minus ? "subtracted the cosines" : "added the cosines"}. ${minus ? "But it's the angles you subtract, because one arrow is divided by the other" : "But it's the angles that add, because the arrows multiply"}.`, mistake: "add-or-multiply", work: [`${f1} ${minus ? "−" : "+"} ${f3} = ${num(p / h + m * (s / l))}`] },
        { value: (p * s) / (h * l), why: "You only multiplied the parts across. But the two parts with i give an ordinary number too.", mistake: "pairs-only", work: [`${f1} × ${f3} = ${num((p * s) / (h * l))}`] },
        { value: (q * s + m * p * t) / (h * l), why: "That's the imaginary part, which is the sine of the angle.", mistake: "not-asked", work: [`${q * s}/${h * l} ${minus ? "−" : "+"} ${p * t}/${h * l} = ${num((q * s + m * p * t) / (h * l))}`] },
      ],
      typed: { unit: "", hint: "Write each arrow as its cosine plus i times its sine. Then multiply out and keep what has no i." },
      solution: [`Write each arrow with its two parts: (${f1} + ${f2} i)(${f3} ${minus ? "−" : "+"} ${f4} i).`, `Two of the products have no i in the end: ${f1} × ${f3} = ${p * s}/${h * l}, and ${minus ? "−" : ""}${f2} × ${f4} × i², which is ${minus ? "+" : "−"}${q * t}/${h * l}.`, `Together that's ${num(p * s - m * q * t)}/${h * l} = ${num(value)}. The product is e^(i (a ${minus ? "−" : "+"} b)), and its real part is cos(a ${minus ? "−" : "+"} b).`],
      sense: `The angles are ${num(Math.acos(p / h) / rad)}° and ${num(Math.acos(s / l) / rad)}°. ${minus ? "Their difference is" : "Together they make"} ${num(Math.acos(p / h) / rad + m * (Math.acos(s / l) / rad))}°, and a cosine ${value > 0 ? "above" : "below"} zero fits that.`,
      proof: () => Math.cos(Math.acos(p / h) + m * Math.acos(s / l)),
    });
  }
  const n = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 24, 30, 40]), part = r.pick([1, 0.5]), th = 2 * Math.PI * part, e = th / n, one = Math.hypot(1, e), value = one ** n;
  if (value > 40) return null;
  return either(r, {
    question: `You want to turn an arrow of length 1 through ${part === 1 ? "a full turn" : "half a turn"}, ${num(th)} radians, in ${n} equal steps. In each step you multiply it by 1 + ${num(e, 4)} i. How long is it at the end?`,
    right: { value, why: `One step makes it √(1 + ${num(e, 4)}²) = ${num(one, 4)} times as long, so ${n} steps give ${num(one, 6)}${raised(n)} = ${num(value)}.` },
    wrong: [
      { value: 1, why: "A true turn, e^(i θ), would do that. But the step 1 + i θ goes straight out sideways, so each one makes the arrow a little too long.", mistake: "not-asked", work: ["a true turn keeps the length 1"] },
      { value: 1 + n * (one - 1), why: "You added up the extra lengths. But each step makes the arrow longer by the same factor, not by the same amount.", mistake: "grows-evenly", work: [`1 + ${n} × ${num(one - 1, 4)} = ${num(1 + n * (one - 1))}`] },
      { value: one, why: `That's after just one step, and there are ${n}.`, mistake: "not-asked", work: [`√(1 + ${num(e, 4)}²) = ${num(one, 4)}`] },
      { value: (1 + e) ** n, why: "You treated the i as a plain 1. But the step goes sideways, so you need Pythagoras to get the length.", mistake: "sides-added", work: [`(1 + ${num(e, 4)})${raised(n)} = ${num((1 + e) ** n)}`] },
    ],
    typed: { unit: "", hint: `How long is 1 + ${num(e, 4)} i? And what do lengths do when you multiply?` },
    solution: [`The number 1 + ${num(e, 4)} i goes 1 across and ${num(e, 4)} up, so its length is √(1 + ${num(e * e, 4)}) = ${num(one, 5)}.`, `Lengths multiply, so ${n} steps give ${num(one, 6)}${raised(n)}.`, `That comes to ${num(value)}.`],
    sense: `With ${n * 10} steps it would be only ${num(Math.hypot(1, e / 10) ** (n * 10))}. The smaller the steps, the closer you get to a perfect circle.`,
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
        question: `An arrow x points at ${A}°. At what angle does x${raised(n)} point?`,
        right: { value, why: `x${raised(n)} is ${n} factors of x, and each one turns by ${A}°: ${n} × ${A} = ${value}°.` },
        wrong: [
          { value: A, why: `That's where x itself points. But x${raised(n)} has ${n} factors, and each of them turns the arrow further.`, mistake: "not-asked", work: [`x points at ${A}°`] },
          { value: full(A + n), why: `You added the power to the angle. But the power says how many times to use the angle.`, mistake: "add-or-multiply", work: [`${A} + ${n} = ${A + n}`] },
          { value: A / n, why: `That's working backward. If x pointed at ${num(A / n)}°, then x${raised(n)} would point at ${A}°.`, mistake: "wrong-way", work: [`${A} ÷ ${n} = ${num(A / n)}`] },
        ],
        typed: { unit: "°", hint: "When you multiply arrows, their angles add. How many factors are there?" },
        solution: ["When you multiply arrows, their angles add.", `x${raised(n)} has ${n} factors, all at ${A}°, so its angle is ${row(A, n).replace(/×/g, "+")} = ${value}°.`],
        sense: `Turn x by one degree and x${raised(n)} turns by ${n}. It always turns ${n} times as far.`,
        proof: () => { const [s, t] = [Math.cos(A * rad), Math.sin(A * rad)]; let [x, y] = [1, 0]; for (let i = 0; i < n; i++) [x, y] = [x * s - y * t, x * t + y * s]; return full(Math.atan2(y, x) / rad); },
      });
    }
    if (kind === 1) {
      const n = r.int(3, 9), c = r.pick([1, 2, 5, 7, 10, 16]), plus = r.chance(0.5);
      return {
        question: `How many solutions does the equation x${raised(n)} = ${plus ? c : `−${c}`} have among the complex numbers?`,
        right: { value: n, why: `The arrow x${raised(n)} turns ${n} times as fast as x. So while x goes around once, x${raised(n)} points the right way ${n} times.` },
        wrong: [
          { value: n % 2 ? 1 : 2, why: n % 2 ? "One of them is on the number line, but the others are somewhere else on the sheet." : plus ? "Two of them are on the number line, one with plus and one with minus. But the others are somewhere else on the sheet." : "They come in pairs, but there's more than one pair.", mistake: "along-the-line", work: [n % 2 || plus ? "only looking right and left" : "two solutions, as for x² = −1"] },
          ...(n % 2 === 0 && !plus ? [{ value: 0, why: `No ordinary number solves it, because an even power is never negative. But the sheet has other directions too.`, mistake: "along-the-line" }] : []),
          ...(n % 2 ? [{ value: n - 1, why: "That's how many are off the number line. The one on the line counts too.", mistake: "not-asked", work: [`${n} − 1 = ${n - 1}`] }] : []),
          { value: 2 * n, why: `You counted plus and minus separately. But both are already among the ${n} directions.`, mistake: "along-the-line", work: [`2 × ${n} = ${2 * n}`] },
        ],
        typed: { unit: "", hint: `Let x go once around a circle of the right size. How many times does x${raised(n)} point the right way?` },
        solution: [`The length is easy, because only one length gives ${c} when you multiply ${n} factors of it.`, `Now the direction. While x goes around once, x${raised(n)} goes around ${n} times, and each time around it points toward ${plus ? c : `−${c}`} once.`, `So there are ${n} directions, and ${n} solutions.`],
        sense: "There are as many solutions as the highest power says. That's true for every equation built from powers of x, as long as you count a double solution twice.",
        proof: () => { let found = 0; for (let j = 0; j < 3600; j++) { const at = (a: number) => Math.sin(n * a * rad - (plus ? 0 : Math.PI)), a = j / 10 + 0.013; if (at(a) <= 0 && at(a + 0.1) > 0) found++; } return found; },
      };
    }
    const [text, big, pieces] = r.pick(POLY), L = r.pick([1000, 10000, 1e6]);
    return {
      question: `The arrow x goes once around a circle of radius ${num(L)}. How many times does the arrow ${text} go around zero in that time?`,
      right: { value: big, why: `That far out, the term with x${raised(big)} is so much longer than the rest that it alone decides. It turns ${big} times as far as x.` },
      wrong: [
        { value: 1, why: `x itself goes around once, but x${raised(big)} turns ${big} times as fast.`, mistake: "not-asked", work: ["one round of x"] },
        { value: 2 * big, why: "Each factor of x takes the arrow around once, not twice.", mistake: "add-or-multiply", work: [`2 × ${big}`] },
        { value: big + 1, why: `You counted the start as well. The arrow ends where it started, after ${big} rounds.`, mistake: "counted-the-posts", work: [`${big} + 1`] },
      ],
      typed: { unit: "times", hint: "Which of the terms is by far the longest arrow out there?" },
      solution: [`Far out, the term with x${raised(big)} is enormously longer than all the others put together. They can only make the tip wobble a little.`, `So count the turns of x${raised(big)}. Its angle is ${big} times the angle of x.`, `When x goes around once, the whole arrow goes around ${big} times.`],
      sense: "Shrink the circle to a point, and the loop doesn't go around zero anymore. So somewhere along the way it crossed zero, and that's where a solution is.",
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
      question: which === "gap" ? `All the solutions of x${raised(n)} = ${plus ? "" : "−"}${num(C)} lie on a circle. What is the angle between two neighbors?` : plus ? `The equation x${raised(n)} = ${num(C)} has the solution ${num(root)}, which points at 0°. Turn to the left. At what angle does the next solution point?` : `You're looking for the solutions of x${raised(n)} = −${num(C)}. Start with an arrow x that points to the right, at 0°, and turn it to the left. At what angle do you reach the first solution?`,
      right: { value, why: which === "gap" ? `From one solution to the next, x${raised(n)} has to turn a full 360°. So x itself turns by 360 ÷ ${n} = ${num(value)}°.` : plus ? `x${raised(n)} has to point right again, which takes a full turn. So x turns by 360 ÷ ${n} = ${num(value)}°.` : `−${num(C)} points to the left, at 180°. The ${n} equal turns have to add up to that, so 180 ÷ ${n} = ${num(value)}°.` },
      wrong: [
        { value: which === "gap" || plus ? 180 / n : 360 / n, why: which === "gap" || plus ? "Half a turn takes the power to the opposite side. It has to come all the way around." : "A full turn brings the power back to the right, where the positive numbers are. For a negative number you need half a turn.", mistake: "lost-minus", work: [`${which === "gap" || plus ? 180 : 360} ÷ ${n}`] },
        { value: 180, why: "You only looked right and left. On the sheet there are solutions in other directions too.", mistake: "along-the-line", work: ["plus and minus, half a turn apart"] },
        { value: 90, why: `A quarter turn gives a minus when you square it. But here there are ${n} factors, not 2.`, mistake: "i-as-ordinary", work: ["i points at 90°"] },
        { value: 360 / (n + 1), why: `Around a circle there are exactly as many gaps as solutions, ${n} of each.`, mistake: "counted-the-posts", work: [`360 ÷ ${n + 1}`] },
      ],
      typed: { unit: "°", hint: `x${raised(n)} turns ${n} times as far as x. How far does it have to turn here?` },
      solution: [`When x turns by some angle, x${raised(n)} turns by ${n} times that angle.`, which === "gap" || plus ? `From one solution to the next, the power has to come back to the same place, and that takes 360°.` : `The power has to point to the left, and that's at 180°.`, `So x turns by ${which === "gap" || plus ? 360 : 180} ÷ ${n} = ${num(value)}°.`],
      sense: n === 2 ? "The two solutions are right across from each other." : `The ${n} solutions are spaced evenly around the circle, like the marks on a clock with ${n} hours.`,
      proof: () => { const goal = plus ? 0 : 180, hits: number[] = []; for (let a = 1; a < 7200; a++) if (Math.abs(full(n * (a / 20) - goal + 180) - 180) < 1e-9) hits.push(a / 20); return which === "gap" ? hits[1] - hits[0] : hits[0]; },
    });
  }
  if (r.chance(0.35)) {
    const c = r.pick([1, 2, 3, 4, 5, 6, 8]), h = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), value = c - h * h;
    if (value <= 0) return null;
    return either(r, {
      question: `At x = 0 the arrow p = x² + ${c} is ${c} long. Now you walk ${num(h)} straight up on the sheet, to x = ${im(h)}. How long is p now?`,
      right: { value, why: `(${im(h)})² = −${num(h * h)}, so p = ${c} − ${num(h * h)} = ${num(value)}. The arrow got shorter.` },
      wrong: [
        { value: c + h * h, why: "That's what a step to the right or left does. When you step straight up, i² brings in a minus.", mistake: "lost-minus", work: [`${c} + ${num(h * h)} = ${num(c + h * h)}`] },
        { value: Math.abs(c - h), why: `You subtracted the step itself. But p has x² in it, so you subtract the square of the step, ${num(h * h)}.`, mistake: "grows-evenly", work: [`${c} − ${num(h)} = ${num(Math.abs(c - h))}`] },
        { value: Math.hypot(c, h), why: `That's the length of ${c} + ${im(h)}. But p squares x first, and that puts it on the number line.`, mistake: "not-asked", work: [`√(${c}² + ${num(h)}²) = ${num(Math.hypot(c, h))}`] },
      ],
      typed: { unit: "", hint: "Square the step first. What does i² do?" },
      solution: [`x² = (${im(h)})² = ${num(h * h)} × i² = −${num(h * h)}.`, `So p = ${c} − ${num(h * h)} = ${num(value)}.`, "When you go straight up, x² points against the number that's already there, so p gets shorter."],
      sense: `A step of ${num(h)} to the right or left would give ${num(c + h * h)} instead. Going up, you reach zero at x = ${c === 1 ? "i" : c === 4 ? "2 i" : `√${c} i`}.`,
      proof: () => Math.hypot(byTurning(0, h, 0, h)[0] + c, byTurning(0, h, 0, h)[1]),
    });
  }
  const second = r.chance(0.45), phi = r.int(1, 35) * 10, beta = r.int(0, 34) * 10, half = full(phi + 180 - beta), value = second ? half / 2 : half;
  if (value === 0 || (second && half < 20) || full(beta) === 0) return null;
  const how = second ? "C h²" : "B h", name = second ? "C" : "B", spin = second ? "twice the angle of h" : "the angle of h";
  return either(r, {
    question: `You take a small step h from some place on the sheet, and the arrow of your equation becomes p = A + ${how}, plus terms that are far smaller${second ? ". (The term with a single h happens to be zero there.)" : "."} A points at ${phi}° and ${name} at ${beta}°. In what direction should h point, so that p gets shorter as fast as possible? ${second ? "Give the angle between 0° and 180°." : "Give the angle between 0° and 360°."}`,
    right: { value, why: `${how} has to point straight against A, at ${full(phi + 180)}°. Its angle is ${beta}° plus ${spin}. So ${second ? "h points at half of" : "h points at"} ${half}°${second ? `, which is ${num(value)}°` : ""}.` },
    wrong: [
      { value: second ? half : full(phi + 180), why: second ? `That's the angle h² needs. h itself only turns half as far.` : `That's where ${how} has to point. But ${name} already brings ${beta}° of its own.`, mistake: "not-asked", work: [second ? `${full(phi + 180)} − ${beta}` : `opposite to ${phi}°`] },
      { value: second ? full(phi - beta) / 2 : full(phi - beta), why: `Then ${how} would point the same way as A, and p would get longer. It has to point against A instead.`, mistake: "lost-minus", work: [`${phi} − ${beta}${second ? ", halved" : ""}`] },
      { value: second ? full(phi + 180 + beta) / 2 : full(phi + 180 + beta), why: `You added the angle of ${name}. But ${name} already brings that angle, so you have to subtract it.`, mistake: "wrong-way", work: [`${phi} + 180 + ${beta}${second ? ", halved" : ""}`] },
    ].filter((w) => w.value > 0),
    typed: { unit: "°", hint: `Where does ${how} have to point? And how do you get its angle from the angles of ${name} and h?` },
    solution: [`p gets shortest when ${how} points straight against A. A points at ${phi}°, so ${how} has to point at ${phi} + 180${phi >= 180 ? ` − 360` : ""} = ${full(phi + 180)}°.`, `When you multiply, angles add, so the angle of ${how} is ${beta}° plus ${spin}.`, `So ${spin} is ${full(phi + 180)} − ${beta}${full(phi + 180) < beta ? " + 360" : ""} = ${half}°.`, ...(second ? [`h points at ${half} ÷ 2 = ${num(value)}°. The opposite direction, ${num(value + 180)}°, works too.`] : [])],
    sense: `You can always find a direction like this, as long as A isn't zero. So there can't be a place where p is shortest but not zero.`,
    proof: () => { let best = 9, at = 0; for (let j = 0; j < (second ? 1800 : 3600); j++) { const a = (j / 10) * rad, t = beta * rad + (second ? 2 : 1) * a, long = Math.hypot(Math.cos(phi * rad) + 0.01 * Math.cos(t), Math.sin(phi * rad) + 0.01 * Math.sin(t)); if (long < best - 1e-12) { best = long; at = j / 10; } } return at; },
  });
};

/** Things whose place can be read off a ruler, with the unit that fits. */
const PLACES = [["a child on a swing", "centimeters", "cm"], ["a block on a spring", "millimeters", "mm"], ["a weight on a string", "centimeters", "cm"], ["a lamp hanging from the ceiling", "centimeters", "cm"], ["a floor shaking under a machine", "thousandths of a millimeter", "thousandths of a mm"]] as const;
const SWINGS = ["a child on a swing", "a block on a spring", "a weight on a string", "a lamp hanging from the ceiling", "the tip of a tuning fork"] as const;
const shadow = fromCases({
  1: [
    (r) => {
      const [p, q, h] = r.pick(SIDES), [what, units, u] = r.pick(PLACES);
      return {
        question: `The turning arrow behind ${what} is ${p} + ${q} i right now, in ${units}. Where is the real thing at this moment?`,
        right: [`${p} ${u} from the middle`, "The position is the real part. The other part is only there to help with the math."],
        wrong: [[`${h} ${u} from the middle`, `${h} is the length of the arrow. That's how far out the thing will get, not where it is now.`, "not-asked", [`√(${p}² + ${q}²) = ${h}`]], [`${p + q} ${u} from the middle`, "The two parts don't add up to a position. The real part alone is the position.", "sides-added", [`${p} + ${q} = ${p + q}`]], [`${p} ${u} across and ${q} ${u} up in the air`, "The arrow lives on a sheet of paper. The real thing only goes back and forth.", "tool-for-thing"]],
        solution: ["The arrow turns on a sheet of paper, and the real thing goes back and forth like its shadow.", `That shadow is the real part, ${p} ${u}.`],
        sense: `It's between 0 and ${h} ${u}, which is the farthest it can get.`,
        because: `You measure a position with a ruler, and that gives you one ordinary number. You won't find ${q} i on any ruler.`,
      };
    },
    (r) => {
      const what = r.pick(SWINGS);
      return {
        question: `The arrow behind ${what} has a part with an i. What does that part tell you about the motion?`,
        right: ["Nothing by itself. It's only there to make the math easier", "The arrow is a tool. At the end we take its real part and forget the rest."],
        wrong: [["There's a part of the motion that is much too small to see", "You could measure as precisely as you like, and you'd only ever find the motion back and forth.", "tool-for-thing"], ["It shows how the air around it moves", "The arrow only describes this one thing, and you'd use the same kind of arrow if there were no air at all.", "tool-for-thing"]],
        solution: ["All you can ever see is one position at each moment, which is an ordinary number.", "The arrow has two parts, so one of them is extra. We added it because a turning arrow is easier to handle than a cosine."],
        sense: "You could just as well have used the conjugate, with −i, and the motion would come out the same.",
        because: "You can work out the whole motion with cosines alone, and then there's no i anywhere.",
      };
    },
    (r) => {
      const [one, two] = r.some(PEOPLE, 2), what = r.pick(SWINGS);
      return {
        question: `${one} works out the motion of ${what} using only cosines. ${two} uses a turning arrow and takes the real part at the end. How do their answers compare?`,
        right: ["They're the same at every moment", "The real part of the arrow is the cosine. The arrow just gets you there with less work."],
        wrong: [[`${two}'s answer is more accurate`, "Both are exact. The arrow saves work, not errors.", "tool-for-thing"], [`${two}'s answer has an extra imaginary part of the motion`, `${two} only takes the real part, and that's an ordinary number.`, "tool-for-thing"]],
        solution: ["The arrow is e^(iωt) = cos ωt + i sin ωt.", `Its real part is cos ωt, and that's exactly what ${one} uses.`],
        sense: "If two methods gave different answers, at least one of them would have to be wrong.",
        because: "Both use the same law and the same start, and once you know how something starts, the law allows only one motion.",
      };
    },
    {
      question: "Someone says: \"Imaginary numbers are not real, so nothing true can come out of them.\" What is the best reply?",
      right: ["They follow strict rules, and their answers can be checked", "The name is unlucky, and that's all. People once called negative numbers absurd too."],
      wrong: [["That's right, so physicists only use them for rough estimates", "The answers are exact. Take the real part, and you can compare it with a measurement.", "tool-for-thing"], ["They became real when i was measured in an experiment", "Nobody measures i. People made it up and gave it one rule, just as they made up negative numbers before it.", "tool-for-thing"]],
      solution: ["We invented i with one property, i² = −1, and kept all the old rules.", "Everything else follows strictly from that. For example, (2 + i)(2 − i) = 5, and there's nothing imaginary about 5.", "\"Imaginary\" is just an old name."],
      sense: "You've never seen a negative apple either, but −3 is still useful when you owe somebody money.",
      because: "With i, the rule for adding powers gives you the sines and cosines of triangles, and anybody can check those with a ruler.",
    },
  ],
  2: [
    (r) => {
      const [p, q, h] = r.pick(SIDES), [what, units, u] = r.pick(PLACES);
      return {
        question: `Behind ${what} an arrow turns without getting shorter. Just now it is ${p} + ${q} i, in ${units}. How far from the middle will the real thing get?`,
        right: [`${h} ${u}`, `The arrow is √(${p}² + ${q}²) = ${h} long. When it lies flat, all of that length goes across.`],
        wrong: [[`${p} ${u}`, "That's where it is now. But the arrow keeps turning, so its real part keeps changing.", "not-asked", [`real part now: ${p}`]], [`${p + q} ${u}`, "Across and up are two sides of a triangle. The arrow is the third side, and it takes the shortcut.", "sides-added", [`${p} + ${q} = ${p + q}`]]],
        solution: ["The position is the real part of the turning arrow.", "It's largest at the moment when the arrow lies flat, and then it's as large as the arrow is long.", `The length is √(${p}² + ${q}²) = ${h} ${u}.`],
        sense: "You saw this in the last lesson, when the block started with a push. There the starting position and v₀/ω were the two sides.",
        because: `Turning doesn't change the length. So at some moment the arrow is ${h} + 0 i, and it can never reach farther than ${h}.`,
      };
    },
    (r) => {
      const [what, right, rhythms, rates] = r.pick([["A plucked guitar string that dies away", 0, [690, 1230, 2070], [1, 2, 3]], ["A pendulum clock that is wound up and keeps going", 1, [3.14, 6.28], [0.1, 0.2]], ["A cup of tea that cools down to the warmth of the room", 2, [2, 3, 5], [0.04, 0.05, 0.1]], ["A loudspeaker that starts to howl, louder and louder", 3, [2000, 3000, 5000], [5, 10, 20]], ["A car that bounces after a bump, a little less each time", 0, [7, 8, 9], [1, 2]]] as const);
      const w = num(r.pick<number>(rhythms)), g = r.pick<number>(rates);
      const powers = [`(−${g} + ${w} i) t`, `${w} i t`, `−${g} t`, `(${g} + ${w} i) t`], why = ["It swings, so there's an i. It also dies away, so the part without i has a minus.", "It swings and stays just as strong, so there's only a part with i.", "It doesn't swing at all, it only shrinks. So there's no i.", "It swings and it grows, so the part without i is positive."];
      const not = ["This one would swing and die away.", "This one would keep swinging forever, just as strongly.", "Without an i there's no swinging, only shrinking.", "Without a minus, it would swing more and more."];
      return {
        question: `${what}. The arrow behind it is e to some power. Which power fits?`,
        right: [powers[right], why[right]],
        wrong: r.shuffle([0, 1, 2, 3].filter((j) => j !== right)).map((j) => [powers[j], not[j], j === 3 || right === 3 ? "lost-minus" : "i-as-ordinary"] as [string, string, string]),
        solution: ["Split the power. The part without i makes the arrow longer or shorter, and the part with i turns it.", `Does it go back and forth? ${right === 2 ? "No, so there's no i." : "Yes, so there's a part with i."}`, `Does it get weaker, stronger, or neither? ${["It gets weaker, so the other part has a minus.", "Neither, so there's no other part.", "It gets weaker, so there's a minus.", "It gets stronger, so the other part is positive."][right]}`],
        sense: "All four kinds of motion come from one rule, which is to multiply by the same number every second.",
        because: `After a second the arrow has been multiplied by one number. ${["Here that number has to turn the arrow and shorten it.", "Here that number has to turn the arrow and keep its length.", "Here that number has to shorten the arrow without turning it.", "Here that number has to turn the arrow and lengthen it."][right]}`,
      };
    },
    (r) => {
      const what = r.pick(SWINGS);
      return {
        question: `At one moment ${what} passes through the middle at full speed. What is the turning arrow behind it doing right then?`,
        right: ["It points straight up or down, at full length", "Its real part is zero right then, but the arrow itself isn't."],
        wrong: [["It has shrunk to zero and is about to grow again", "If there were no arrow left, the motion would be over. The arrow keeps its length, and only its shadow is zero.", "tool-for-thing"], ["It lies flat, to the right or to the left", "Then the real part would be as large as possible, and the thing would be at its farthest point.", "wrong-way"]],
        solution: ["In the middle the position is zero, so the real part is zero.", "An arrow with no real part points straight up or straight down.", "Its length doesn't change while it turns, so it's as long as before."],
        sense: "The position is zero, but the speed is at its greatest. A quarter turn later it's the other way around.",
        because: "At the farthest point the arrow lay flat. A quarter turn later it has to be at a right angle to that.",
      };
    },
    (r) => {
      const late = r.chance(0.5), what = r.pick(["pendulums", "blocks on springs", "tuning forks", "swings"]);
      return {
        question: `Two ${what} move at the same pace and swing equally far. The second one is always a quarter of a cycle ${late ? "behind" : "ahead of"} the first. How do you get the second arrow from the first?`,
        right: [`Multiply it by ${late ? "−i" : "i"}`, `That's a quarter turn ${late ? "back" : "ahead"}, and the length stays the same.`],
        wrong: [[`Multiply it by ${late ? "i" : "−i"}`, `The arrows turn to the left, so this would put the second one a quarter turn ${late ? "ahead" : "behind"}.`, "wrong-way"], [`Multiply it by ${late ? "−1/4" : "1/4"}`, "That would make the arrow a quarter as long. But a quarter of a cycle is an angle, not a size.", "add-or-multiply"], ["Multiply it by −1", "That's half a turn, so the two would always be on opposite sides.", "i-as-ordinary"]],
        solution: ["The arrows turn to the left as time goes on, and a full cycle is a full turn.", `A quarter of a cycle ${late ? "behind means a quarter turn to the right" : "ahead means a quarter turn to the left"}.`, `Multiplying by ${late ? "−i" : "i"} does exactly that, and it doesn't change the length.`],
        sense: "Do it four times and you're back in step with the first one.",
        because: `Take the moment when the first arrow is at 1. ${late ? "The second one gets there a quarter of a cycle later, so right now it still points down, at −i" : "The second one was there a quarter of a cycle ago, so right now it already points up, at i"}.`,
      };
    },
  ],
  3: [
    (r) => {
      const [p, q, h] = r.pick(SIDES.filter((s) => s[2] < 18));
      return {
        question: `The energy stored in a spring is proportional to the square of the position. The arrow behind the motion is ${p} + ${q} i right now. What is the square of the position?`,
        right: [`${p * p}`, `First take the real part, ${p}, and then square it.`],
        wrong: [[num(p * p - q * q), `You squared the arrow first and then took the real part. But squaring brings the other part back in, as −${q * q}.`, "tool-for-thing", [`(${p} + ${q} i)² = ${cx(p * p - q * q, 2 * p * q)}`]], [`${h * h}`, "That's the square of the arrow's length. It goes with the farthest point, not with this moment.", "not-asked", [`${p}² + ${q}² = ${h * h}`]]],
        solution: [`The position is the real part, ${p}.`, `Its square is ${p}² = ${p * p}.`, `If you square the arrow first, i² mixes the other part in with the ordinary numbers: ${p * p} − ${q * q} = ${num(p * p - q * q)}.`, "So take the real part before you square anything."],
        sense: q > p ? "The energy in a spring can't be negative, and that alone rules out one of the answers." : "The square of the position can never be larger than the square of the farthest one.",
        because: `If you measure the position with a ruler, you get ${p}. Somebody who has never heard of i would square that and get ${p * p}.`,
      };
    },
    (r) => {
      const [p, q, h] = r.pick(SIDES), what = r.pick(["Two loudspeakers send the same steady tone to your ear", "Two water waves of the same frequency meet at a buoy", "Two hands push the same swing in the same rhythm", "Two radio waves of the same frequency reach an antenna"]);
      return {
        question: `${what}. The arrow of the first is ${p}, and the arrow of the second is ${q} i, a quarter turn ahead. How large is the swing that the two make together?`,
        right: [`${h}`, `Add the arrows and you get ${p} + ${q} i, one turning arrow that's ${h} long.`],
        wrong: [[`${p + q}`, "They'd only add up like that if they were in step. Here one is a quarter turn ahead of the other.", "sides-added", [`${p} + ${q} = ${p + q}`]], [`${p}`, "You left out the second arrow, because it has no real part right now. But a quarter turn later it lies flat, and then it's the first one that has none.", "tool-for-thing"]],
        solution: ["Both arrows turn at the same rate, so the angle between them stays the same and their sum turns along with them.", `The sum is ${p} + ${q} i, with a right angle between the two.`, `Its length is √(${p}² + ${q}²) = ${h}, so the motion goes back and forth between −${h} and ${h}.`],
        sense: `That's more than either one alone, but less than ${p + q}, which is what you'd get if they were in step.`,
        because: `The two shadows add up to ${p} cos ωt − ${q} sin ωt. Try one angle after another, and the largest value you'll find is ${h}.`,
      };
    },
    (r) => {
      const [one, two] = r.some(PEOPLE, 2);
      return {
        question: `${one} and ${two} work out a pushed swing with arrows. Both have to turn an arrow by multiplying it by i. When can they throw away the imaginary part?`,
        right: ["At the very end, after the last multiplication", "Each turn mixes the two parts, so anything you threw away earlier would be missing."],
        wrong: [["Right at the start, because it isn't real anyway", "Take the arrow i. Without its imaginary part it's 0, and it stays 0. But if you turn it by i first, it becomes −1.", "tool-for-thing"], ["After every step, to keep the numbers short", "The next quarter turn would make that part real. If it's gone by then, the answer comes out wrong.", "tool-for-thing"]],
        solution: ["Multiplying by i turns an arrow. What pointed up now points to the left, so it has become part of the position.", "If you drop the part that points up before the turn, that piece is missing afterward.", "So keep both parts while you multiply, and take the real part once, at the end."],
        sense: "It's like rounding, which you also do only once, in the last line.",
        because: "Try it with (1 + i) × i. That's −1 + i, so its real part is −1. If you throw away the i in the bracket first, you get 1 × i, and its real part is 0.",
      };
    },
    {
      question: "For a swing, complex numbers are just a convenience. What is different in quantum mechanics?",
      right: ["The law itself needs both parts of the arrow", "That law is written with complex numbers. The chances of what you'll measure come from the length of the arrow, so you can't throw away either part."],
      wrong: [["Nothing. You still keep only the real part at the end", "In quantum mechanics the real part means nothing by itself. It's the length that counts.", "tool-for-thing"], ["The instruments there show imaginary numbers", "Every instrument shows ordinary numbers. The arrows are in the law, before anybody measures anything.", "tool-for-thing"]],
      solution: ["For the swing we had an ordinary law, and we added the second part ourselves to make the math easier.", "In quantum mechanics nobody adds it. The law that says how the arrows turn has an i in it from the start.", "What we see in experiments comes from the lengths of the arrows, and you need both parts to get a length."],
      sense: "You'll meet these arrows in the third part of the course, and they work just like the ones here.",
      because: "Take the arrow i. Its real part is 0, but its length is 1. For a swing that means \"in the middle right now\", but in quantum mechanics it stands for a chance of 100 percent.",
    },
    (r) => {
      const [what, w] = r.pick([["a child on a swing", r.pick([2, 3])], ["a block on a spring", r.pick([4, 5, 6])], ["a weight on a string", r.pick([3, 4, 5])], ["a lamp hanging from the ceiling", r.pick([2, 3, 4])]] as const);
      return {
        question: `The arrow behind ${what} is e^(${w} i t). In a tiny time s it gets multiplied by 1 + ${w} i s. What does that tell you about the arrow for the velocity?`,
        right: [`It's ${w} times as long and a quarter turn ahead`, `In the time s, the arrow changes by ${w} i s times itself. Divide by s, and you have the rate of change.`],
        wrong: [[`It's ${w} times as long and points the same way`, "You left out the i. Then the thing would be fastest at its farthest point, but that's where it stands still.", "i-as-ordinary"], [`It's 1 + ${w} i times the first arrow`, "The 1 is the arrow that was there before. The velocity comes only from the change, without the 1.", "factor-for-growth"]],
        solution: [`New arrow = arrow × (1 + ${w} i s) = arrow + ${w} i s × arrow.`, `The change is ${w} i s × arrow, and it takes the time s, so the rate of change is ${w} i × arrow.`, `The ${w} makes it ${w} times as long, and the i turns it another quarter turn.`],
        sense: "At the farthest point the arrow lies flat, so the arrow for the velocity points straight up or down and its real part is zero. And that's right, because the thing stands still there.",
        because: `The position is cos ${w}t and the velocity is −${w} sin ${w}t, and a sine is just a cosine shifted by a quarter of a cycle.`,
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "powers", name: "Powers that are zero, minus or a fraction",
    spot: "A power is 0, negative or a fraction, or something grows by the same factor again and again.",
    teach: [
      "Think of a staircase where one step up multiplies by 2 and one step down divides by 2. Step 3 has an 8 on it, step 2 has a 4 and step 1 has a 2. Keep going down the same way and step 0 has a 1, step −1 a half and step −2 a quarter. Nobody had to decide anything new. You just kept walking.",
      "What about half a step? Two half steps have to do the work of one whole step, so half a step multiplies by a number that gives 2 when you use it twice. That's the square root of 2, about 1.41. It can't be half of the factor, because that's 1, and multiplying by 1 twice gets you nowhere.",
      "So a power doesn't have to count copies. It tells you how far to walk on the staircase, and the rule for adding powers only says that if you walk 5 steps and then 2 more, you've walked 7.",
    ],
    see: {
      demo: { plot: "tenpower" },
      guess: "Set the power to 0.5, halfway from 0 to 1. The curve climbs from 1 to 10 along the way. Do you expect it to be at 5, or 5.5, or something else?",
      saw: "It's at 3.1623, because 3.1623 × 3.1623 is 10. Half a step takes you halfway in factors, not in amounts. If it climbed evenly, it would be at 5.5 by then. (The straight line in the graph is something else. It only shows how the curve starts out.)",
    },
    plan: ["Say what one whole step does. What factor does it bring?", "Read the power as a distance: zero is 1, a minus means divide, and 1/n means that n of them make one whole step.", "For p/q, take the root q first and then multiply p copies of it.", "When things multiply, add the powers.", "Check the size. A base above 1 gives more than 1 for a positive power, and between 0 and 1 for a negative one."],
    say: {
      ask: "A friend says: \"2 to the power −1 must be −2, because there's a minus.\" What do you say?",
      points: ["Going down one step divides by 2", "From 2⁰ = 1 that takes you to a half", "The rule needs it, because 2¹ × 2⁻¹ = 2⁰ = 1", "Dividing by 2 never makes a number negative"],
      model: "The minus tells you which way to go, not what sign the answer has. Every step down in the power divides by 2, so you get 4, 2, 1 and then a half. That makes 2 to the power −1 a half, and no matter how many times you divide, you never get below zero. You can check it, too. 2 times a half is 1, and that's what the rule for adding powers wants, because 1 and −1 add up to zero.",
    },
    step: "Stuck, and how to get unstuck", make: rules,
  },
  {
    id: "logarithms", name: "A logarithm is a power",
    spot: "You're given a logarithm or asked for one, or you want to know how many times something has to be doubled, halved or made ten times as large.",
    teach: [
      "How many zeros does a million have? Six. You've just taken a logarithm, because 10⁶ is a million, so its logarithm to the base 10 is 6.",
      "Now multiply 100 by 1,000. Two zeros and three zeros make five zeros, so it's 100,000. The numbers were multiplied and the zeros were added, and that's the whole secret of logarithms.",
      "Numbers in between have a fraction of a zero, so to speak, and 2 has 0.3010 of one. So 2 × 2 × 2 has three times that, 0.903, which is a little less than 1, just as 8 is a little less than 10.",
      "Watch out for sums, though. 12 is 10 + 2, but its logarithm isn't 1 + 0.3010. That's the logarithm of 10 × 2, which is 20. Logarithms are good with products, but they have no rule for sums.",
    ],
    see: {
      demo: { plot: "tenpower" },
      guess: "Read the curve at 0.30 and at 0.48. You'll get nearly 2 and nearly 3. Now 0.30 and 0.48 add up to 0.78, so before you look, what will the curve say there?",
      saw: "The curve says 1.9953, 3.0200 and 6.0256, so very nearly 2, 3 and 6. The powers added, and the numbers multiplied.",
    },
    plan: ["Turn the logarithm into a question: what power of this base gives this number?", "Write the number as a product, never as a sum.", "Every factor adds its logarithm, and every division takes one away.", "To count factors, divide the logarithm of the whole number by the logarithm of one factor.", "Check the size. Between 10 and 100, the logarithm to the base 10 is between 1 and 2."],
    say: {
      ask: "How could people multiply long numbers with nothing but a table and some adding?",
      points: ["Every positive number can be written as a power of ten", "The table lists those powers", "When the numbers multiply, the powers add", "Then you read the table backward"],
      model: "Every positive number is 10 to some power, and the table tells you which one. When I multiply two numbers, their powers of ten add. So I look up the two powers, add them, and then look in the table for the number that goes with the sum. The hard work was done once, by the person who made the table.",
    },
    step: "Running it backward", make: logs,
  },
  {
    id: "small-steps-of-growth", name: "Small powers, and the number e",
    spot: "Something changes by a small fraction, once or many times over, or you run into e or the factor 2.3026.",
    teach: [
      "Let something grow by 1 percent, and then by 1 percent again. Is that 2 percent? Almost, because 1.01 × 1.01 is 1.0201. The extra 0.01 percent is the growth of the first growth. For a few small steps you can forget about it, and then growing is as easy as adding. That's what e^s ≈ 1 + s says.",
      "But take a hundred of those steps, and the bits you forgot add up. Even growth would give you 2 times as much, but really you get 2.70 times. Make the steps smaller and take more of them, and you get closer and closer to 2.71828. That's e, which is what 1 turns into when it grows by 100 percent as smoothly as possible.",
      "Shrinking works the same way. If you lose 1 percent a hundred times, you still have 37 percent, because each time you only lose 1 percent of what's left.",
      "The base 10 is just in more of a hurry. In one unit of the power, it gets as far as e does in 2.3026 units.",
    ],
    see: {
      demo: { plot: "tenpower" },
      guess: "The second number shows the part above 1, divided by s. At s = 1 it's 9. Where do you think it goes when you move s down to 0.01?",
      saw: "It sinks to 2.329 at s = 0.01, and if you kept going it would settle at 2.3026. So close to zero the curve is almost a straight line, 1 + 2.3026 s. With the base e, that number would settle at exactly 1.",
    },
    plan: ["Is the base e? If it's 10, multiply the power by 2.3026 first.", "Is the power small, below about 0.05? Then the factor is about 1 plus the power.", "Are there many steps? Then multiply the factors, or add up the small powers and raise e to the sum.", "Does the question ask how much there is, or how much was gained or lost? The difference is the 1."],
    say: {
      ask: "You lose 1 percent of something every day. Why isn't it gone after 100 days?",
      points: ["The fraction is the same each day, but the amount isn't", "Later there's less, so 1 percent of it is less", "Each day multiplies by 0.99", "0.99 used 100 times is about e⁻¹, which is 0.37"],
      model: "It would be gone if I lost the same amount every day. But I lose 1 percent of what's left, and that gets smaller as I go. Each day multiplies by 0.99, and a hundred of those make about e⁻¹, which is 0.37. So more than a third is still there after 100 days, and it never quite runs out.",
    },
    step: "The number e", before: { lesson: "time-and-distance", what: "How a radioactive sample loses the same fraction in equal times" }, make: growth,
  },
  {
    id: "multiply-out", name: "Multiplying and dividing with i",
    spot: "Two numbers such as 3 + 2 i are multiplied or divided, or an equation needs the square root of a negative number.",
    teach: [
      "Work out 12 × 13 in your head. You take 10 × 10, then 10 × 3, then 2 × 10, then 2 × 3, and add the four pieces: 100 + 30 + 20 + 6. Each part of the first number meets each part of the second. Complex numbers work the same way, with two parts times two parts.",
      "Three of the four pieces are harmless. One is an ordinary number and two have an i. The fourth has i × i in it, and that's where the one new rule comes in, because i × i is −1. So the fourth piece flips its sign and joins the ordinary numbers.",
      "For dividing there's a trick. Multiply 2 + i by its conjugate, 2 − i. The two mixed pieces, −2 i and 2 i, cancel, and what's left is 4 + 1 = 5. So you can always turn the bottom of a fraction into an ordinary number by multiplying top and bottom by the conjugate of the bottom.",
    ],
    see: {
      demo: { plot: "turnsteps" },
      guess: "Here the arrow 1 + i θ/n is multiplied by itself n times. With 1 step, the part across stays at 1. Now take 2 steps. At θ = 2 the arrow is 1 + i, used twice. Will the part across still be 1, because 1 × 1 is 1?",
      saw: "No, the curve goes down through zero right at θ = 2. The four products of (1 + i)(1 + i) are 1, i, i and i². The last one is −1, and it cancels the 1. What's left is 2 i, which has no part across.",
    },
    plan: ["Two parts times two parts, so write down four products.", "Replace i² by −1. That piece flips its sign and joins the ordinary numbers.", "Collect the pieces without i, and then the ones with i.", "To divide, first multiply top and bottom by the conjugate of the bottom, which has the sign of i flipped.", "Check the lengths, because they have to multiply."],
    say: {
      ask: "Why is (2 + i)(2 − i) an ordinary number, even though both brackets have an i?",
      points: ["There are four products", "The two with a single i cancel", "The last one is −i², which is +1", "So 4 + 1 is left"],
      model: "When you multiply it out you get four pieces: 4, then −2 i, then +2 i, then −i². The two in the middle cancel, because the second number is the conjugate of the first. And −i² is +1, since i² is −1. So you're left with 4 + 1 = 5, which is the length of the arrow squared.",
    },
    step: "Stuck once more", make: times,
  },
  {
    id: "turn-and-stretch", name: "A number that turns and stretches",
    spot: "You treat a complex number as an arrow. You need its length or direction, or you multiply arrows, divide them or raise one to a power.",
    teach: [
      "Put two fingers on a photo on your phone. Pull them apart and the photo gets bigger, twist them and it turns. Multiplying by a complex number does exactly those two things. The length of its arrow tells you how much bigger, and its angle tells you how far to turn.",
      "Now do two of these moves in a row. Make the photo 2 times as big and then 3 times, and it's 6 times as big. Turn it by 30 degrees and then by 50, and it's turned by 80. So lengths multiply and angles add, and you knew that already from using your phone.",
      "The number i is the move \"a quarter turn, no bigger\". Do it twice and the photo is upside down, which is −1. Undo it once and you get a quarter turn the other way, so 1 ÷ i is −i.",
    ],
    see: {
      demo: { plot: "spiral" },
      guess: "This arrow is multiplied by the same number in every unit of time, which turns it by 2 radians and makes it a little shorter. Set the growth to zero. What will the two curves look like, and what will a growth of 0.1 do to them?",
      saw: "Without growth, both curves swing between −2 and 2 forever, because the arrow turns but doesn't stretch. With 0.1 they swing just as fast, but wider every time, until they leave the picture. The turning sets how fast they swing, and the stretching sets how wide.",
    },
    plan: ["Find the length of each arrow with Pythagoras, and get its angle from a sketch.", "To multiply, multiply the lengths and add the angles. To divide, divide the lengths and subtract the angles.", "For a power, use the same length and the same angle again and again.", "Full turns of 360° change nothing, so drop them.", "Sketch the result and see whether it lies where your numbers say."],
    say: {
      ask: "Why is i × i equal to −1? Explain it with a picture, without any algebra.",
      points: ["Multiplying by i turns an arrow a quarter turn to the left", "Two of those make half a turn", "Half a turn makes an arrow point the opposite way", "Multiplying by −1 does the same thing"],
      model: "Take an arrow that points to the right. Multiplying by i turns it a quarter turn to the left, so now it points up. Do it again and it points left, exactly opposite to where it started. And turning an arrow the opposite way is what multiplying by −1 does. So using i twice is the same as using −1 once.",
    },
    step: "A number with a direction", before: { lesson: "vectors", what: "Arrows, their parts across and up, and Pythagoras" }, make: arrows,
  },
  {
    id: "imaginary-power", name: "An imaginary power turns",
    spot: "There's an i in a power, as in e^(iθ) or e^(iωt), and you're looking for an angle, a time or a part of the arrow.",
    teach: [
      "Picture a dog on a tight leash that's tied to a post. It wants to run, but it can only run sideways, at a right angle to the leash. So it never gets any closer or farther away. It just runs in a circle.",
      "Now compare two powers. In an ordinary one, every tiny step pushes the arrow along its own direction. That makes it longer, a longer arrow gets a bigger push, and soon it's racing away. Put an i in the power, and each little push gets turned by a quarter turn, so now they all go sideways. The arrow is like the dog on its leash. It turns, but its length stays the same.",
      "How far does it get? With the base e, the tip runs 1 unit along the circle for each unit of the power, and a circle of radius 1 is 6.283 around. With the base 10 it runs 2.3026 times as fast, and that's the same number that tells you how fast an ordinary power of 10 grows.",
    ],
    see: {
      demo: { plot: "imagpower" },
      guess: "Set the base to 2 and see how long a full turn takes. Then set it to 20. Will the curves get higher, or faster, or both?",
      saw: "They only get faster. With base 2 a full turn takes 9.06, and with base 20 it takes 2.10. But the height is 1 for every base, because an imaginary power never stretches anything.",
    },
    plan: ["Split the power. The part without i stretches or shrinks the arrow, and the part with i turns it.", "If the base isn't e, multiply the power by the natural logarithm of the base.", "What multiplies the i is the angle, in radians. Once around is 6.283.", "Across is the cosine and up is the sine, each times the length of the arrow."],
    say: {
      ask: "10 to the power 3 is a thousand. So why isn't 10 to the power 3 i a huge number too?",
      points: ["The i turns every little push sideways", "A sideways push turns the arrow without making it longer", "The conjugate, with −3 i, is equally long, and the product is 10⁰ = 1", "So the length stays 1"],
      model: "An ordinary power grows because every little step adds a piece in the direction the arrow already points. The i turns each of those pieces by a quarter turn, so they go sideways and the arrow only turns. You can also see it from the rule for powers. 3 i and −3 i add up to zero, so the two numbers multiply to 1. They're mirror images, so they're equally long, and that means both are 1 long.",
    },
    step: "Can a power be imaginary?", before: { lesson: "harmonic-oscillator", what: "Radians, the cosine as the part across, and the point that goes around a circle" }, make: turning,
  },
  {
    id: "whole-sheet", name: "Every equation has a solution",
    spot: "You're solving an equation with powers of x on the whole sheet, or you want to know which way to step to make its arrow shorter.",
    teach: [
      "Say you've lost your key in a field, and you only search along one straight path. You can walk it from end to end and find nothing. That's what happens with x² = −1 on the number line. Step off the path, and there it is.",
      "Why is it always there somewhere? Think of a clock whose hour hand is x and whose minute hand is x³. When x goes around once, x³ goes around three times. So x³ points in every direction, and it gets to each one three times. That's why x³ = −8 has three solutions, spaced evenly around a circle.",
      "With more terms, as in x⁵ + 3 x + 7, stand anywhere on the sheet and look at your arrow. A tiny step changes it by a little piece, and by choosing which way you step, you can point that piece anywhere you like. So point it straight against the arrow, and the arrow gets shorter. The only place where that doesn't work is where there's no arrow left, and that place is a solution.",
    ],
    see: {
      demo: { plot: "imagpower" },
      guess: "Set the base to 2 and call the arrow you see x. One full turn takes 9.06. Since 8 is 2 × 2 × 2, setting the base to 8 shows you x³. How long will x³ take to make a full turn?",
      saw: "It takes 3.02, a third of the time. So while x goes around once, x³ goes around three times and passes every direction three times. That's why x³ = −1 has three solutions, one for each time x³ points to the left.",
    },
    plan: ["Ask two separate questions: how long is x, and which way does it point?", "For the length, take the root, because xⁿ uses the length n times.", "For the direction, remember that when x turns by an angle, xⁿ turns by n times that angle.", "Go all the way around. There are as many directions as the power says.", "To make an arrow shorter, point the change straight against it."],
    say: {
      ask: "Why does x² + 1 never reach zero on the number line, but does on the sheet?",
      points: ["To the right or left, x² is positive, so the arrow gets longer", "A step straight up is a quarter turn, and squaring makes that a half turn", "Then x² points against the 1", "At a height of 1 the two cancel"],
      model: "On the line I can only step right or left, and either way the square is positive, so I get more than 1. On the sheet I can also step straight up. That's a quarter turn, and squaring doubles it to half a turn. So now the square points against the 1 and makes it smaller. When I get to a height of 1 there's nothing left, and that place is i.",
    },
    step: "Why the inventing stops", make: sheet,
  },
  {
    id: "shadow", name: "The arrow is the tool, its shadow the motion", concept: true,
    spot: "Complex numbers are used for something real, such as a swing, a wave or a circuit, and you want to know what they mean there.",
    teach: [
      "Imagine a merry-go-round with one wooden horse, turning in front of a wall. The Sun is low and throws the horse's shadow on the wall. The horse goes around steadily, but its shadow goes back and forth, fast in the middle and slow at the ends, just like a swing.",
      "Which of the two is easier to describe? It's the horse, because it does the same thing at every moment. It just turns a little more. The shadow is always doing something different. So if you want to know about the shadow, think about the horse, and look at the wall at the end.",
      "That's all physicists are doing here. The turning arrow is the horse, and turning is just multiplication. The swing is the shadow, which is the real part of the arrow. The part with i belongs to the horse. You need it while you work, because a moment later it will have turned into the real part. But you won't find it on the wall.",
    ],
    see: {
      demo: { plot: "spiral" },
      guess: "Set the growth to −0.2. The curve \"Real part\" is the shadow, and it crosses zero again and again. Is the arrow gone at those moments? Check the other curve.",
      saw: "Whenever one curve is at zero, the other one is near the end of its swing. So the arrow is still there. It's just pointing straight up or down, so its shadow is zero.",
    },
    plan: ["Say what you could measure. It's one ordinary number at each moment, the real part.", "Do all the adding, turning and stretching with the whole arrow.", "Take the real part once, at the very end.", "If you need to square something, take the real part first."],
    say: {
      ask: "Why would an engineer use imaginary numbers for a swing that anybody can see and touch?",
      points: ["The swing is the real part of a turning arrow", "Turning is just multiplication, which is easier than handling cosines", "You need both parts along the way", "At the end you keep only the real part"],
      model: "The swing itself is completely ordinary. But it moves like the shadow of an arrow that turns steadily, and a turning arrow is easy, because you just keep multiplying by the same number. So I work with the whole arrow, both parts of it, and at the end I look only at the real part. The i was never part of the swing. It was part of how I did the math.",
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
        { value: 16, why: "You divided 32 by 2 once. The question is how many times you can do that before you're down to 1.", mistake: "power-as-factor", work: ["32 ÷ 2 = 16"] },
        { value: 6, why: "You counted the 1 at the start too. From 1 to 32 there are six numbers, but only five doublings.", mistake: "counted-the-posts", work: ["1, 2, 4, 8, 16, 32: six numbers"] },
        { value: 64, why: "You doubled 32. The logarithm is the number of doublings it takes to get from 1 to 32.", mistake: "wrong-way", work: ["2 × 32 = 64"] },
        { value: 1.505, why: "That's what the log key on a calculator gives you. It uses the base 10, but here the base is 2.", mistake: "base-left-out", work: ["10 to the power 1.505 is 32"] },
      ],
      solution: ["A logarithm is just a power, in this case the one that turns 2 into 32.", "Start at 1 and keep doubling: 2, 4, 8, 16, 32. That took five doublings.", "So 2⁵ = 32, and the logarithm of 32 to the base 2 is 5."],
      sense: "Fold a sheet of paper five times and count the layers. You'll get 32.",
    },
    // Why do we say that 5⁰ is 1?
    rb0pjn: {
      idea: "powers", level: 1, options: [{ mistake: "power-as-count", work: ["no fives, so nothing is there"] }, null, { mistake: "power-as-count", work: ["zero copies, so zero"] }],
      solution: ["Counting copies doesn't help here, so ask what the rules need.", "When you multiply, the powers add: 5² × 5⁰ = 5^(2 + 0) = 5².", "So multiplying by 5⁰ has to leave a number just as it was, and only 1 does that."],
      sense: "It also fits the staircase 125, 25, 5. Each step divides by 5, so the next number is 1.",
    },
    // The logarithm of 12 from those of 2 and 3
    epx4zi: {
      idea: "logarithms", level: 2,
      typed: [
        { value: 1.301, why: "You split 12 into 10 + 2, but logarithms only add when numbers multiply. 1.301 is the logarithm of 10 × 2, which is 20.", mistake: "add-or-multiply", work: ["1 + 0.3010 = 1.3010"] },
        { value: 0.7781, why: "That's the logarithm of 2 × 3 = 6. To get 12 you need one more factor of 2.", mistake: "not-asked", work: ["0.3010 + 0.4771 = 0.7781"] },
        { value: 0.0432, why: "You split 12 into 2 × 2 × 3, which is right, but then you multiplied the logarithms. When numbers multiply, their logarithms add.", mistake: "add-or-multiply", work: ["0.3010 × 0.3010 × 0.4771 = 0.0432"] },
        { value: 1.2, why: "You let the logarithm grow in step with the number. But it counts factors of ten, and 12 has hardly more of those than 10 does.", mistake: "grows-evenly", work: ["10 has 1, so 12 should have 1.2"] },
      ],
      solution: ["Write 12 as a product of numbers whose logarithms you know: 12 = 2 × 2 × 3.", "Each factor is a power of ten, and when you multiply the factors, those powers add.", "0.3010 + 0.3010 + 0.4771 = 1.0791."],
      sense: "12 is a little more than 10, and the logarithm of 10 is 1. So a little more than 1 is just right.",
    },
    // Something grows by the factor e^0.03.
    zr5xez: {
      idea: "small-steps-of-growth", level: 1,
      typed: [
        { value: 103, why: "It's now 103 percent of what it was. But 100 of that was there before, so only 3 is growth.", mistake: "factor-for-growth", work: ["1 + 0.03 = 1.03, which is 103 percent"] },
        { value: 1.03, why: "1.03 is the factor. The 1 in it is what was there before, and the 0.03 is the growth, which is 3 percent.", mistake: "factor-for-growth", work: ["1 + 0.03 = 1.03"] },
        { value: 0.03, why: "0.03 is the growth as a fraction. In percent that's 3.", mistake: "two-scales", work: ["growth of 0.03"] },
        { value: 7.15, why: "That's what 10 to the power 0.03 would give. With the base e you don't need the factor 2.3026.", mistake: "base-left-out", work: ["10 to the power 0.03 is 1.0715"] },
      ],
      solution: ["For a small power s, e^s is very nearly 1 + s, so e^0.03 is about 1.03.", "The 1 is what was there before, so the growth is 0.03 of it.", "0.03 is 3 percent. (The exact answer is 3.05.)"],
      sense: "The true growth is a tiny bit more than 3 percent, because what was just added grows a little too.",
    },
    // Multiply (2 + i)(3 + 2 i). The real part
    zrehih: {
      idea: "multiply-out", level: 2,
      typed: [
        { value: 8, why: "You took i² as +1. The last product is 2 i², and that's −2.", mistake: "lost-minus", work: ["2 × 3 = 6, i × 2 i = 2 i²", "6 + 2 = 8"] },
        { value: 6, why: "One more product ends up without an i, and that's i × 2 i = 2 i² = −2.", mistake: "pairs-only", work: ["2 × 3 = 6"] },
        { value: 7, why: "That's the imaginary part, the number in front of i. The real part is the one without i.", mistake: "not-asked", work: ["4 i + 3 i = 7 i"] },
        { value: 11, why: "You added the real part and the number in front of i. Those two never mix.", mistake: "sides-added", work: ["4 + 7 = 11"] },
      ],
      solution: ["Each part of the first number meets each part of the second: 2 × 3 = 6, 2 × 2 i = 4 i, i × 3 = 3 i, i × 2 i = 2 i².", "i² is −1, so the last piece is −2.", "Without i: 6 − 2 = 4. With i: 4 i + 3 i = 7 i.", "The product is 4 + 7 i, and its real part is 4."],
      sense: "You can check it with the squares of the lengths: (4 + 1) × (9 + 4) = 65, and 4² + 7² = 65 too.",
    },
    // How long is the arrow for 3 + 4 i?
    rz90uh: {
      idea: "turn-and-stretch", level: 1,
      typed: [
        { value: 7, why: "That's the walk along the two sides. The arrow takes the shortcut across the corner.", mistake: "sides-added", work: ["3 + 4 = 7"] },
        { value: 25, why: "25 is the length squared. You still have to take the square root.", mistake: "not-asked", work: ["3² + 4² = 25"] },
        { value: 2.65, why: "You let i² bring in a minus. But 3 and 4 are the two sides of a triangle, so both squares get a plus.", mistake: "lost-minus", work: ["16 − 9 = 7", "√7 = 2.65"] },
      ],
      solution: ["The arrow goes 3 across and 4 up, and those two directions are at right angles.", "By Pythagoras, its length squared is 3² + 4² = 9 + 16 = 25.", "So the length is √25 = 5."],
      sense: "It's longer than 4, the longer of the two sides, and shorter than 7, the walk around the corner.",
    },
    // What is 1 ÷ i?
    "1fonc23": {
      idea: "turn-and-stretch", level: 1, options: [{ mistake: "wrong-way", work: ["1 ÷ 1 is 1, so 1 ÷ i should be i"] }, { mistake: "i-as-ordinary", work: ["i and −1 belong together"] }, null],
      solution: ["Dividing undoes multiplying. Since multiplying by i is a quarter turn to the left, dividing by i is a quarter turn to the right.", "The arrow 1 points to the right, so a quarter turn to the right makes it point straight down.", "Straight down is −i. You can check it: i × (−i) = −i² = 1."],
      sense: "The conjugate gives you the same thing in one line. Multiply the top and bottom of 1 ÷ i by −i, and the bottom becomes 1 and the top −i.",
    },
    // 2 long at 30 degrees times 3 long at 50 degrees
    qcwsp7: {
      idea: "turn-and-stretch", level: 2, options: [{ mistake: "add-or-multiply", work: ["2 + 3 = 5 for the length"] }, { mistake: "add-or-multiply", work: ["30 × 50 = 1,500 for the angle"] }, null],
      solution: ["Think of what the second number does to the first arrow. It makes it 3 times as long and turns it another 50 degrees.", "Length: 2 × 3 = 6.", "Angle: 30 + 50 = 80 degrees. The angles are powers in e^(iθ), and powers add."],
      sense: "If you multiply by a plain 3, which points at 0 degrees, the arrow just gets 3 times as long. So lengths have to multiply.",
    },
    // x³ + 8: which steps make x³ point against 8?
    "96g4nh": {
      idea: "whole-sheet", level: 2, options: [{ mistake: "along-the-line", work: ["(−2)³ = −8"] }, null, { mistake: "i-as-ordinary", work: ["i² points to the left, so i³ should as well"] }],
      solution: ["The arrow 8 points right, so x³ has to point left. That's an angle of 180 degrees, plus any number of full turns.", "When x turns by some angle, x³ turns by three times that angle.", "3 × 60 = 180, 3 × 180 = 540 = 180 + 360, and 3 × 300 = 900 = 180 + 720. That gives three directions: 60, 180 and 300 degrees.", "So you can step straight to the left, or to the right at 60 degrees above or below the line. After a full turn of x they repeat."],
      sense: "A third power gives three directions, 120 degrees apart. Walk 2 units along any of them, and x³ is −8.",
    },
    // At what value of s has 10^(i s) gone once around?
    bx1pmr: {
      idea: "imaginary-power", level: 2,
      typed: [
        { value: 6.283, why: "That's the angle of a full turn. For the base e, s would be the same, but the base 10 turns 2.3026 times as fast.", mistake: "base-left-out", work: ["s = 2π = 6.283"] },
        { value: 14.47, why: "You multiplied. But an arrow that turns faster gets around sooner, so you have to divide.", mistake: "wrong-way", work: ["6.283 × 2.3026 = 14.47"] },
        { value: 156.3, why: "You measured the full turn in degrees. The 2.3026 goes with radians.", mistake: "two-scales", work: ["360 ÷ 2.3026 = 156.3"] },
        { value: 1.364, why: "That's only half a turn, where the arrow is at −1.", mistake: "not-asked", work: ["3.142 ÷ 2.3026 = 1.364"] },
      ],
      solution: ["For each unit of s, the arrow turns by 2.3026 radians.", "Once around is 2π = 6.283 radians.", "So 2.3026 s = 6.283, and s = 6.283 ÷ 2.3026 = 2.729."],
      sense: "In the lesson we worked out the real parts in steps of 1/8. They reached −1.00 after 11 steps, at 11/8 = 1.375, and twice that is about a full turn.",
    },
    // Why do physicists use complex numbers for vibrations?
    arhzri: {
      idea: "shadow", level: 1, options: [null, { mistake: "tool-for-thing", work: ["the arrow has an imaginary part, so the motion has one"] }, { mistake: "tool-for-thing" }],
      solution: ["A swing goes back and forth like the shadow of an arrow that turns steadily.", "The arrow is easier to handle, because turning is just multiplication, and cosines aren't nearly as easy to multiply.", "So we work with the whole arrow, and at the end we keep its real part. That's the actual position."],
      sense: "The answer is an ordinary number, and it's the same one you'd get with cosines and more work.",
    },
  },
};
