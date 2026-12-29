/** The coach for "Probability". See README.md in the folder above. */
import { area, fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "evens-out", habit: "cause", name: "Thought luck evens itself out",
    thinking: "In the long run things really do even out, and you know that. So it feels as if something has to make it happen: after five heads the coin owes you a tail, or the molecules in a gas come to some agreement.",
    why: [
      "Where would the coin keep track of what it owes you? Put it in your pocket for a week, or lend it to a friend who never heard about the five heads. It's still the same piece of metal with the same two sides.",
      "And yet the fraction of heads does settle down, without any help. Say you're 5 heads ahead and then flip 10,000 more times. On average you'll still be about 5 ahead, but 5 out of 10,000 is nothing. Your early luck never got paid back. It just got buried.",
    ],
    fix: "Ask how the next try could possibly know about the earlier ones. If it can't, the chance is the same as always.",
    always: "Luck never gets paid back. It just gets buried under more tries.",
  },
  {
    id: "streak", habit: "everyday", name: "Thought a streak keeps going",
    thinking: "Someone who has won five times in a row will probably win again. With people that's often true, because they have skill, or they're having a good day. So a run of heads looks like a sign too.",
    why: [
      "When a person keeps winning, there's a reason for it, and that reason is still there on the next try. A fair coin has no skill and no good days, so nothing keeps its streak going.",
      "Streaks are also more common than you'd think. Flip a coin 100 times and write down the results, and you'll most likely find a run of six or more somewhere. But right after a run of heads, tails comes up just as often as heads. Try it.",
    ],
    fix: "Ask what stays the same from one try to the next. A streak can only keep going if it has a lasting cause.",
    always: "In a fair game, a streak doesn't tell you anything.",
  },
  {
    id: "share-of-place", habit: "names", name: "Took a chance for a piece of something",
    thinking: "A percentage is usually a piece of something you can point at, like 30% of a cake or 30% of a city. So it's natural to read a chance as a fraction of whatever is right in front of you.",
    why: [
      "Look at a coin. It has a 50% chance of heads, but that doesn't mean half of the coin will show heads. You get heads or you don't, and the 50% only shows up when you flip it many times.",
      "Rain works the same way. Tomorrow it'll rain at your door or it won't. But if you collect a hundred days when the forecast said 30%, it will have rained on about thirty of them.",
      "So always ask what the percentage is a fraction of. Three heads in four flips is 75% of the flips, but the chance of getting it is only 25%, because just 4 of the 16 equally likely lists have three heads.",
    ],
    fix: "Turn the percentage into a sentence that starts with \"Out of a hundred cases like this, about...\" Then ask which cases you mean.",
    always: "A chance counts cases: out of a hundred like this, about so many.",
  },
  {
    id: "chance-is-promise", habit: "names", name: "Took a chance for a promise",
    thinking: "A number like 30%, or \"half of them on average,\" sounds like it's telling you what will happen. So it's tempting to turn it into a yes, a no, or an exact count.",
    why: [
      "The chance of rolling a six is 17%, which is far below half. If you read that as a \"no,\" you'd never expect a six at all, and any board game would prove you wrong within minutes.",
      "An average isn't a promise either. Flip 4 coins again and again. The average is two heads, but more often than not you'll get some other number. Do it ten times and you'll see plenty of 1s and 3s.",
    ],
    fix: "Leave the number as it is. It tells you how often something happens in many tries, and it can't tell you for sure about any one of them.",
    always: "A chance never says yes or no. It says how often.",
  },
  {
    id: "counted-one-way", habit: "part", name: "Counted only one of the ways",
    thinking: "You worked out one case, like heads first and then tails, and you did it right. It feels complete, because it does give the result you want. But it isn't the only case that does.",
    why: [
      "Two people each flip a coin. What's the chance of one head and one tail? You might say ½ × ½ = ¼. But either person could be the one with the head, so there are two ways, and together they make one half. Flip two coins twenty times and you'll get a mixed pair about ten times.",
      "Or plant three seeds and suppose exactly one fails. It could be any of the three, and each of those cases is just as likely, so you have three cases to add up.",
    ],
    fix: "Once you have one case, ask how many different orders would give the same result. Then multiply by that number.",
    always: "Found one order? Ask how many others give the same result.",
  },
  {
    id: "all-results-equal", habit: "names", name: "Gave every result the same chance",
    thinking: "With four coins you can get 0, 1, 2, 3 or 4 heads. That's five results, so it seems fair to give each one a fifth. For the six sides of a die, that same thinking is right.",
    why: [
      "Roll two dice and add them up. There are eleven possible sums, from 2 to 12, but anyone who has played with dice knows that 7 comes up all the time and 12 hardly ever. To get a 12 you need two sixes. A 7 can be 1 and 6, 2 and 5, 3 and 4, or any of those the other way around.",
      "What's equally likely is each complete list, like heads, tails, tails, heads. If many lists lead to the same result, that result comes up more often.",
    ],
    fix: "Go down to the smallest cases that really are equally likely, which are the complete lists. Then count how many of them give your result.",
    always: "Count the lists, not the results.",
  },
  {
    id: "added-chances", habit: "adding", name: "Added chances that should be multiplied",
    thinking: "Two tries, so twice the chance. That sounds fair, and for very small chances it's nearly right. So it's tempting to just add up the chances of all the tries.",
    why: [
      "Take it one step further. The chance of heads is ½, so two flips would give ½ + ½ = 1, and you'd be sure to get a head. But two tails happen one time in four. With three flips you'd even be more than certain.",
      "When one thing and then another has to happen, you take a fraction of a fraction. Out of 100 families, about 50 have a girl first, and about 25 of those 50 have another girl. So you multiply.",
    ],
    fix: "Say it in words. \"This and then that\" means multiply. \"This way or that way\" means add, as long as both can't happen at once.",
    always: "\"And\" multiplies. \"Or\" adds, but only if both can't happen at once.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it grows in step",
    thinking: "Three times the steps, so three times as far. Ten times the people, so ten times as exact. More room, so more motion. Many things in daily life grow in step like that, so it's the first thing anyone would try.",
    why: [
      "A random walk undoes a lot of its own work. Flip a coin and take one step right for heads and one step left for tails. After four flips you could be 4 steps away, but only if all four agree. Most of the time you're 2 away, or right back at the start.",
      "That's why the typical distance goes with the square root. 100 steps get you about 10 away, and 400 steps get you 20, not 40. To get twice as far you need four times as many steps.",
      "And some things go in opposite directions. If you squeeze the end of a garden hose, the water shoots out faster. In the same way, an electron that's squeezed into less space moves more wildly.",
    ],
    fix: "Ask how the two are connected. If random ups and downs add up, it's the square root, so three times as far takes nine times as many steps. For position and momentum it's the opposite: when one gets narrower, the other gets wider.",
    always: "Double one thing: does the other double, follow the square root, or shrink?",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is right, and you do need it on the way to the answer. It took some work to get there, so it felt like the end. There was just one step left.",
    why: [
      "Try saying what the number is. \"6 lists have two heads\" is true, but a number of lists isn't a chance. \"The average squared miss is 64\" is true too, but a squared miss isn't a miss.",
      "It also helps to look at the size. If a player hits 320 out of 400 on average, she won't usually be off by 64. That would mean 256 one year and 384 the next, which sounds like two different players.",
    ],
    fix: "Say in words what your last number is, and compare that with what the question asks for.",
    always: "Name your last number. Is it what the question asked for?",
  },
  {
    id: "walk-for-count", habit: "names", name: "Mixed up the walk and the count",
    thinking: "You have two rules that look almost alike, √N and ½√N. One is for how far the walker gets, which is heads minus tails, and the other is for how far the number of heads is from the middle. You used the one that answers the other question.",
    why: [
      "Try it with small numbers. Say 10 flips give you 6 heads and 4 tails. The walker is at 6 − 4 = 2, but the number of heads is only 1 more than the 5 you expected.",
      "That's because every extra head is also a missing tail. So heads minus tails counts each miss twice, and the number of heads is off by only half as much.",
    ],
    fix: "Ask whether the question is about heads minus tails or about the number of heads. The first is typically √N, and the second is off by ½√N.",
    always: "Heads minus tails: √N. Number of heads: half of that.",
  },
  {
    id: "fair-rule-for-all", habit: "limits", name: "Used a rule where it doesn't fit",
    thinking: "You used a rule you know well, like ½√N for a fair coin, 1/6 for a die, \"chance has no memory,\" or \"many tries make it sure.\" Every one of those is right where it belongs. But something is different here, and the rule itself doesn't warn you.",
    why: [
      "½√N is for a chance of one half. Think of a player who never misses. In 400 throws she always hits 400, but ½√400 says she's usually off by 10. The full rule √(N p q) gets it right, because with q = 0 the miss is 0.",
      "And 1/6 is for a die you know nothing about. If a friend peeks and tells you it isn't a one, there are only five sides left. Or take a ball out of a bag: the balls don't remember anything, but it isn't the same bag anymore.",
    ],
    fix: "Ask what the rule assumes: a chance of one half, nothing known, nothing changed. If that isn't true here, start from the cases as they are now. For the typical miss, √(N p q) works for any chance.",
    always: "Before you use a rule, ask what it assumes.",
  },
  {
    id: "share-or-count", habit: "names", name: "Mixed up the fraction and the count",
    thinking: "The count and the fraction come from the same tries, and you get one from the other. So it's easy to think that what's true of one is true of the other, and 53% looks like 53% whether it comes from 100 flips or 10,000.",
    why: [
      "But they go in opposite directions. In 100 flips you're typically off by 5 heads, which is 5%. In 10,000 flips you're off by 50 heads, but that's only 0.5%. So the count drifts away while the fraction settles down.",
      "That's why the same fraction can mean very different things. Three extra heads in 100 flips happen all the time. Three hundred extra in 10,000 almost never happen with a fair coin.",
    ],
    fix: "Write down the miss both ways, as a count and as a fraction, and check which one the question is about.",
    always: "With more tries the count drifts off, but the fraction settles down.",
  },
  {
    id: "height-is-chance", habit: "names", name: "Took the density for a chance",
    thinking: "The curve is high where a place is likely, so its height looks like the chance of being there. Or you think of 1, because it has to be somewhere, or of 0, because a single point has no chance at all.",
    why: [
      "Look at the unit. A chance is just a number, but a density is a chance per kilometer or per second. It's like fabric at 5 dollars a meter. You don't pay 5 dollars, you pay 5 times the length you buy.",
      "A density can even be bigger than 1. Say a bus is sure to be somewhere on a stretch of 100 m, which is 0.1 km. The density there is 10 per km. No chance is ever 10, but 10 × 0.1 is 1, just as it should be.",
    ],
    fix: "Multiply the height by the width of the stretch. The chance is the area under the curve, and the whole area is 1.",
    always: "The height alone isn't a chance. Height times width is.",
  },
  {
    id: "hidden-cause", habit: "picture", name: "Looked for a hidden cause in the atom",
    thinking: "Behind every coin flip there's a hand, a spin and some air, and if we knew all of that, there'd be no chance left. So it's natural to think that atoms are hiding something from us too, like a cause, or a path that's too quick to follow.",
    why: [
      "You're in good company, because Einstein thought so too. But it can be tested. If two particles that were made together each carried a hidden plan, there'd be a limit to how well their results could match.",
      "People have done the experiment, more and more carefully, and the results match better than the limit allows. So a better microscope won't help. There seems to be nothing there for it to find, unless something travels faster than light.",
    ],
    fix: "Keep two kinds of chance apart. With coins and gases, we just don't know enough. With atoms, chance is part of the law itself.",
    always: "Coin: we don't know enough. Atom: there seems to be nothing more to know.",
  },
  {
    id: "anything-goes", habit: "limits", name: "Thought random means no rules",
    thinking: "If you can't predict a single event, it seems like you can't predict anything, and physics has to give up. In everyday talk, \"random\" really does mean that anything goes.",
    why: [
      "Think of an insurance company. Nobody can tell whose house will burn down this year, but in a big country you can say pretty well how many will, and that's enough to run a business on.",
      "There are far more atoms than houses, and we know their chances far better. Nobody can say when one carbon-14 atom will fall apart. But we're so sure that half of them do in 5,700 years that we use it to find out how old a piece of wood is.",
    ],
    fix: "Ask whether it's about one event or about the fraction of many. You can't predict the first, but you can often predict the second very precisely.",
    always: "You can't predict one event, but you can predict the fraction of many.",
  },
  {
    id: "upside-down", habit: "sums", name: "Combined the numbers the wrong way",
    thinking: "You had the right numbers, but you divided where you should have multiplied, or the other way around. That's easy to miss when the numbers are below 1, because dividing by them makes things bigger.",
    why: [
      "Check it with a case you know. If a bus is equally likely to be anywhere on a 10 km road, the chance per kilometer has to be a tenth, because ten of them have to add up to 1. With 10 per kilometer, the whole road would give you 100.",
      "Or imagine one of the numbers getting bigger. Asking more people has to make a poll more accurate. If your formula makes it worse, it's upside down.",
    ],
    fix: "Before you calculate, say it in words: if this number gets bigger, does the answer get bigger or smaller?",
    always: "Try it on an easy case where you already know the answer.",
  },
];

/** "twice", "3 times". */
const times = (k: number) => (k === 2 ? "twice" : `${num(k)} times`);
/** In how many ways k things can sit among n places: each row of the triangle from the row above it. */
function ways(n: number, k: number): number {
  let row = [1];
  for (let i = 0; i < n; i++) row = [1, ...row.slice(1).map((c, j) => c + row[j]), 1];
  return row[k] ?? 0;
}
/** Goes through every list of successes and failures one by one and adds up the chances of those that count. */
function byLists(n: number, p: number, counts: (successes: number) => boolean): number {
  let sum = 0;
  for (let list = 0; list < 2 ** n; list++) {
    let chance = 1, hits = 0;
    for (let i = 0; i < n; i++) if ((list >> i) & 1) { chance *= p; hits++; } else chance *= 1 - p;
    if (counts(hits)) sum += chance;
  }
  return sum;
}
/** The typical miss found the slow way: the exact chance of every count, try after try, and then the average squared distance from the middle. */
function spread(n: number, p: number): number {
  let chances = [1];
  for (let i = 0; i < n; i++) {
    const next = new Array<number>(chances.length + 1).fill(0);
    chances.forEach((c, k) => { next[k] += c * (1 - p); next[k + 1] += c * p; });
    chances = next;
  }
  const middle = chances.reduce((sum, c, k) => sum + c * k, 0);
  return Math.sqrt(chances.reduce((sum, c, k) => sum + c * (k - middle) ** 2, 0));
}
/** The same for many tries: the average square of a single miss, added up for each of them. */
const missOf = (n: number, p: number): number => (n <= 400 ? spread(n, p) : spread(100, p) * Math.sqrt(n / 100));

/** All 36 ways in which two dice can fall. */
const PAIRS = Array.from({ length: 36 }, (_, i) => [1 + Math.floor(i / 6), 1 + (i % 6)] as const);
const pairsWith = (sum: number) => PAIRS.filter(([a, b]) => a + b === sum);
/** Two dice added up: one certain sum, or that sum and everything above it. */
function twoDice(r: Random, orMore: boolean): Made {
  const who = r.pick(PEOPLE), s = orMore ? r.int(5, 11) : r.int(3, 11), here = pairsWith(s), c = here.length, written = here.map(([a, b]) => `${a} + ${b}`).join(", ");
  if (!orMore) {
    const kinds = Math.ceil(c / 2), value = (100 * c) / 36;
    return {
      question: `${who} rolls two dice and adds up what they show. What is the chance that the sum is ${s}, in percent?`,
      right: { value, why: `Two dice can land in 6 × 6 = 36 equally likely ways, and ${c} of them add up to ${s}: ${c} / 36 = ${num(value)}%.` },
      wrong: [
        { value: 100 / 11, why: "You gave all 11 sums from 2 to 12 the same chance. It's the 36 ways to land that are equally likely, not the sums.", mistake: "all-results-equal", work: [`1 / 11 = ${num(100 / 11)}%`] },
        { value: (100 * kinds) / 36, why: `You counted ${here[0].join(" + ")} but left out ${[...here[0]].reverse().join(" + ")}. Those are two different ways to land, as you can see if you imagine a red die and a blue one.`, mistake: "counted-one-way", work: [`${kinds} / 36 = ${num((100 * kinds) / 36)}%`] },
        { value: c, why: `${c} is the number of ways to get ${s}. You still have to divide it by all 36 ways.`, mistake: "stopped-early", work: [`${written}: ${many(c, "way")}`] },
      ],
      typed: { unit: "%", hint: "Imagine a red die and a blue one. How many ways can they land, and how many of those give the right sum?" },
      solution: ["Imagine a red die and a blue one. For each of the 6 numbers on the red one, the blue one can show 6 numbers too, so there are 6 × 6 = 36 ways to land, all equally likely.", `You get a sum of ${s} from ${written}, with the red die written first. That's ${c}.`, `${c} / 36 = ${num(c / 36)}, which is ${num(value)}%.`],
      sense: s === 7 ? "7 is the most likely sum of all, because whatever the red die shows, there's a number on the blue one that makes 7." : `The sum 7 has 6 ways, more than any other. ${s} is ${many(Math.abs(s - 7), "step")} away from it, and you lose one way for each step.`,
      proof: () => { let hits = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) hits++; return hits / 0.36; },
    };
  }
  const sums = Array.from({ length: 13 - s }, (_, i) => s + i), counts = sums.map((q) => pairsWith(q).length), all = counts.reduce((a, b) => a + b), value = (100 * all) / 36;
  return {
    question: `In a board game, ${who} needs a sum of ${s} or more with two dice. What is the chance of getting it, in percent?`,
    right: { value, why: `The sums ${sums.join(", ")} have ${counts.join(" + ")} = ${all} of the 36 ways, and ${all} / 36 = ${num(value)}%.` },
    wrong: [
      { value: (100 * c) / 36, why: `That's the chance of exactly ${s}. Larger sums are fine too.`, mistake: "counted-one-way", work: [`${c} / 36 = ${num((100 * c) / 36)}%`] },
      { value: (100 * sums.length) / 11, why: "You gave all 11 sums from 2 to 12 the same chance. But sums near 7 come up much more often than the ones at the ends.", mistake: "all-results-equal", work: [`${sums.length} / 11 = ${num((100 * sums.length) / 11)}%`] },
      { value: 100 - value, why: "That's the chance of falling short. Subtract it from 100%.", mistake: "stopped-early", work: [`${36 - all} / 36 = ${num(100 - value)}%`] },
    ],
    typed: { unit: "%", hint: "Go through the sums that are good enough. How many ways can a red die and a blue one make each of them?" },
    solution: ["A red die and a blue one can land in 6 × 6 = 36 ways, all equally likely.", `Count the ways for each sum that's good enough: ${sums.map((q, i) => `${q} has ${counts[i]}`).join(", ")}.`, `You can only get one of these sums at a time, so add them: ${counts.join(" + ")} = ${all}.`, `${all} / 36 = ${num(all / 36)}, which is ${num(value)}%.`],
    sense: s > 7 ? "There are only a few ways to get the large sums, so the chance is less than one half." : "This includes the 7 in the middle and everything above it, so the chance is more than one half.",
    proof: () => { let hits = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b >= s) hits++; return hits / 0.36; },
  };
}

/** The least spread of the speed, worked out from Heisenberg's rule. */
function leastSpeed(r: Random): Made {
  const [thing, m, places, unit, per, sense] = r.pick([
    ["An electron, 9 × 10⁻³¹ kg,", 9e-31, [5e-11, 1e-10, 2e-10, 5e-10, 1e-9, 5e-9], "km/s", 1000, "A jet flies about a quarter of a kilometer in a second. An electron with so little room can't be followed along a track."],
    ["A proton, 1.7 × 10⁻²⁷ kg,", 1.7e-27, [5e-12, 1e-11, 2e-11, 5e-11], "m/s", 1, "With the same amount of room, an electron's speed would be about 1,900 times as uncertain, because it's so much lighter."],
    ["A carbon atom, 2 × 10⁻²⁶ kg,", 2e-26, [2e-12, 4e-12, 5e-12, 1e-11], "m/s", 1, "That's why an atom in a crystal can never sit completely still, even at the lowest temperatures."],
  ] as const), x = r.pick(places), speed = 0.5e-34 / (m * x), value = speed / per;
  return {
    question: `${thing} is held in such a small space that its position is uncertain by only ${num(x)} m. What is the least its speed can be uncertain by? Take ħ = 10⁻³⁴ joule-seconds.`,
    right: { value, why: `Δv is at least ½ ħ / (m Δx) = ½ × 10⁻³⁴ / (${num(m)} × ${num(x)}) = ${num(speed)} m/s${per === 1 ? "" : `, or ${num(value)} km/s`}.` },
    wrong: [
      { value: 2 * value, why: "You used the whole ħ. The two uncertainties multiplied together can go as low as half of it.", mistake: "stopped-early", work: [`10⁻³⁴ / (${num(m)} × ${num(x)}) = ${num(2 * speed)} m/s`] },
      { value: 0.5e-34 / x, why: "That's the uncertainty of the momentum, in kg·m/s. Divide it by the mass to get the speed.", mistake: "stopped-early", work: [`½ × 10⁻³⁴ / ${num(x).includes("×") ? `(${num(x)})` : num(x)} = ${num(0.5e-34 / x)}`] },
      { value: 1 / speed, why: "You divided the wrong way around. A smaller mass or a smaller space has to make the speed more uncertain.", mistake: "upside-down", work: [`${num(m)} × ${num(x)} / (½ × 10⁻³⁴) = ${num(1 / speed)}`] },
    ],
    typed: { unit, hint: `Δx × Δp is at least ħ / 2, and Δp is m × Δv.${per === 1 ? "" : " Give your answer in kilometers per second."}` },
    solution: ["Heisenberg's law says that Δx × Δp is at least ħ / 2. Momentum is mass times velocity, so Δp = m Δv.", "Divide both sides by m and Δx: Δv is at least ½ ħ / (m Δx).", `On the bottom we have ${num(m)} × ${num(x)} = ${num(m * x)}.`, `½ × 10⁻³⁴ / (${num(m * x)}) = ${num(speed)} m/s${per === 1 ? "." : `, which is ${num(value)} km/s.`}`],
    sense,
    proof: () => solve((v) => (x * m * v) / 0.5e-34 - 1, 0, 1e9) / per,
  };
}

/** Situations about chance in the atom, for the last idea. */
const ATOM_CASES = fromCases({
  1: [
    (r) => {
      const [coin, how] = r.pick([["a coin flip", "how hard the thumb pushes, the height and the air"], ["a roll of a die", "the throw, the table and every edge"], ["a lottery drawing", "every ball, its path and every bounce"], ["a spin of a roulette wheel", "the wheel, the ball and the hand"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} compares ${coin} with an atom that will fall apart sometime. Suppose you knew everything there is to know ahead of time. Which of the two could you predict?`,
        right: [`Only the first. The atom would still be up to chance`, `${capital(coin)} is hard to predict because we don't know enough about ${how}. With the atom, there seems to be nothing we're missing.`],
        wrong: [["Both, because everything has a cause that you could find", "It sounds natural, but it has been tested with atoms. A hidden plan can't explain the results, unless something travels faster than light.", "hidden-cause"], ["Neither, because chance is chance", `The first one follows the ordinary laws of motion. If you knew ${how} exactly, you could work it out.`, "anything-goes"]],
        solution: [`With ${coin}, the chance comes from what we don't know: ${how}.`, "But two atoms that are exactly alike can fall apart at completely different times.", "So the atom is still up to chance, even when you know everything there is to know."],
        sense: "People have built machines that flip a coin so evenly that it always lands the same way up. Nobody has built one for atoms.",
        because: "Take a thousand atoms that were all made the same way. If a hidden cause decided, you should be able to make them so alike that they all fall apart together. Nobody ever has.",
      };
    },
    (r) => {
      const what = r.pick(["an electron in a hydrogen atom", "an electron in a helium atom", "the electron in an atom of heavy hydrogen"]);
      return {
        question: `A picture shows ${what} as a cloud, thick in the middle and thin farther out. What does the thickness of the cloud tell you?`,
        right: ["How likely you are to find the electron at each place", "Where the cloud is thick, you'd find the electron often. It's a map of chances."],
        wrong: [["How the electron is spread out in little bits, like smoke", "Whenever you find the electron, you find all of it, in one place. The cloud tells you where that's likely to happen.", "share-of-place"], ["The path of the electron, blurred because it moves so fast", "Then a fast enough camera would show a track. But there's no track to photograph, only chances.", "hidden-cause"]],
        solution: ["The cloud is a probability density, which here means the chance for each bit of space.", "Take many atoms prepared the same way, look for the electron in each one, and mark where you find it with a dot.", "The dots are crowded where the cloud is thick."],
        sense: "You can't predict any single dot, but you can predict the picture that a million of them make.",
        because: "If it were smoke, half of the cloud would hold half of the charge. No measurement has ever found half an electron.",
      };
    },
    (r) => {
      const [one, many_, n] = r.pick([["when one particular atom of it does", "how many atoms in a gram of radium fall apart in a year", "about 1 in 2,300"], ["where the next one lands", "what fraction of a million electrons lands on each part of a screen", "the bright and dark stripes"], ["whether the next one does", "what fraction of a million particles of light goes through a half-silvered mirror", "one half"]] as const);
      return {
        question: `Quantum mechanics is a theory of chances. Say you want to know two things: first, ${many_}, and second, ${one}. What can the theory tell you?`,
        right: ["The first, but not the second", `It can't tell you about a single event, but the fractions follow exact laws. Here that means ${n}.`],
        wrong: [["Neither, because everything is random", "Random doesn't mean there are no rules. The fractions come out the same every time.", "anything-goes"], ["Both, if the instruments are good enough", "No instrument helps with a single event. There seems to be nothing that would tell you ahead of time.", "hidden-cause"]],
        solution: ["Ask whether it's about one event or about many.", "For a single event, the theory only gives you a chance.", "For a huge number of them, the fraction is almost certain, because luck shrinks as 1/√N."],
        sense: "These fractions have been tested very precisely, and lasers and computer chips depend on them.",
        because: "Do the experiment twice, with a million each time. The two lists of single events look nothing alike, but the fractions agree.",
      };
    },
  ],
  2: [
    (r) => {
      const k = r.pick([2, 3, 5, 10, 100]), who = r.pick(["An electron", "A proton", "An atom"]);
      return {
        question: `${who} sits in a tiny trap. Its position is uncertain by Δx, and its momentum by the least amount possible. Now you make the trap ${times(k)} as wide. What happens to the least uncertainty in the momentum?`,
        right: [`It gets ${k} times smaller`, `Δx × Δp can't go below ħ / 2. If Δx is ${times(k)} as large, Δp can be ${k} times smaller.`],
        wrong: [[`It gets ${times(k)} as large, because more room means more uncertainty`, "With more room, you know less about the position. In return, the momentum can be more certain.", "grows-evenly"], ["It stays the same, because ħ / 2 is a constant", "ħ / 2 is a constant, but it's the limit for the two uncertainties multiplied together. When one changes, the limit for the other does too.", "stopped-early"]],
        solution: ["Heisenberg's law is Δx × Δp ≥ ħ / 2.", `Δx becomes ${times(k)} as large.`, `So the smallest Δp is ħ / 2 divided by something ${times(k)} as large, which makes it ${k} times smaller.`],
        sense: "In a very wide trap, a particle can be almost at rest. Inside an atom it can't.",
        because: "A long wave train has many crests, so its wavelength is sharp. A short one has only a few, so its wavelength is vague. And the wavelength is what sets the momentum.",
      };
    },
    (r) => {
      const [thing, mass, name] = r.pick([["a grain of sand with a mass of a millionth of a kilogram", "10⁻⁶ kg", "grain"], ["a 0.4 kg soccer ball", "0.4 kg", "ball"], ["a mosquito with a mass of two millionths of a kilogram", "2 × 10⁻⁶ kg", "mosquito"], ["a 1,000 kg car", "1,000 kg", "car"]] as const);
      return {
        question: `The uncertainty principle holds for everything. So why does nobody notice it with ${thing}?`,
        right: [`Its mass is so large that the uncertainty in its speed is far too small to notice`, "Δp = m × Δv, so if m is large, the same small Δp gives you a tiny Δv."],
        wrong: [[`Its speed is more uncertain than an electron's, but the ${name} is so big that you can't see it`, "It's less uncertain. For the same least Δp, a heavy thing has a much smaller Δv.", "grows-evenly"], [`We can measure a ${name} exactly, and we can't do that with an electron yet`, "Nobody measures anything exactly. And for the electron, better instruments wouldn't get around the limit.", "hidden-cause"]],
        solution: ["The least uncertainty in the momentum is Δp = ħ / (2 Δx), and ħ is tiny, about 10⁻³⁴.", `Momentum is mass times velocity, so Δv = Δp / m. We divide by m = ${mass}, and what's left is far too small to measure.`, "With an electron it's the other way around.", "Its mass is only 9 × 10⁻³¹ kg, so the same Δp gives it a huge Δv."],
        sense: "If you know the position of a soccer ball to the width of an atom, its speed only has to be uncertain by about 10⁻²⁴ m/s.",
        because: "Imagine a row of things, each ten times as heavy as the one before, starting with the electron. At every step the uncertainty in speed drops to a tenth, and long before you get to a grain of sand, it's too small to see.",
      };
    },
    (r) => {
      const n = r.pick([100, 1000, 10000]), [thing, does, not] = r.pick([["atoms", "have fallen apart", "have not"], ["particles of light", "go through a glass plate", "are thrown back"], ["electrons", "land in the left stripe", "land elsewhere"]] as const);
      return {
        question: `${num(n)} ${thing} are prepared in exactly the same way. In the end some ${does}, and the others ${not}. What does that tell us?`,
        right: ["The same start can end differently, and only the fractions are fixed", "This is the kind of chance that quantum mechanics is about."],
        wrong: [["They weren't really the same. Some small thing must have been different", "That's the natural guess, and Einstein's too. But experiments that could have shown such hidden differences didn't find them.", "hidden-cause"], ["Nothing. If identical things behave differently, there are no laws", "There is a law, and a strict one. It says exactly how large each fraction is.", "anything-goes"]],
        solution: ["In everyday physics, the same start leads to the same end.", "With atoms it doesn't. You prepare them the same way and get one result this time and another the next.", "But if you repeat it with a new set, you get the same fractions again. So the law is about the fractions."],
        sense: `With ${num(n)} of them, the fraction is typically off by ${num(50 / Math.sqrt(n), 2)} percentage points or less, just as with coins.`,
        because: "If some small difference decided it, you could use it to sort them ahead of time. Nobody has ever found a way to do that.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} asks: "If the electron is pulled toward the nucleus, why doesn't it fall in and stay there?" What does the uncertainty principle say?`,
        right: ["In so little space its momentum would be hugely uncertain, and that takes a lot of energy", "The atom settles at the size where the pull inward and the cost of squeezing balance."],
        wrong: [["It's moving around its orbit too fast to fall in, like a planet around the Sun", "On an orbit it would give off light and lose its energy almost at once. And there is no orbit to follow.", "hidden-cause"], ["It could fall in at any time, and we've only been lucky so far", "Atoms have had billions of years to do it. Their size is set by a law, not by luck.", "anything-goes"]],
        solution: ["Closer to the nucleus means a smaller Δx.", "Then Δp has to be larger, so the electron moves more wildly, and that takes energy.", "At some size, squeezing it further costs more energy than the pull of the nucleus provides.", "That's where the atom is stable, at about 10⁻¹⁰ m across."],
        sense: "That's why all hydrogen atoms are the same size, here and in the farthest galaxy.",
        because: "Imagine ħ were zero. Then nothing would keep the electron out, and all matter would collapse. So it's ħ that sets the size of atoms.",
      };
    },
  ],
  3: [
    (r) => {
      const [heavy, light, ratio] = r.pick([["a proton", "an electron", "1,800"], ["a neutron", "an electron", "1,800"], ["a carbon atom", "a proton", "12"], ["a muon", "an electron", "207"]] as const);
      return {
        question: `${capital(light)} and ${heavy}, which is about ${ratio} times as heavy, are held in traps of the same width. How do the least uncertainties in their speeds compare?`,
        right: [`The lighter one's is about ${ratio} times as large`, "The least Δp is the same for both, because Δx is the same. To get the speed, you divide Δp by the mass."],
        wrong: [["They're the same, because the traps are equally wide", "The least uncertainties in momentum are the same. But to get the speed you have to divide by the mass.", "stopped-early"], [`The heavier one's is about ${ratio} times as large`, "For the same momentum, a heavier thing has less speed, not more.", "upside-down"]],
        solution: ["The same Δx gives the same least Δp = ħ / (2 Δx) for both.", "Momentum is mass times velocity, so Δv = Δp / m.", `One mass is about ${ratio} times the other, so the lighter one's Δv is about ${ratio} times as large.`],
        sense: "That's why the nuclei in a molecule have fairly definite positions, while the electrons around them are clouds.",
        because: "Give a loaded cart and an empty one the same push. The empty one shoots off, and the loaded one hardly moves.",
      };
    },
    (r) => {
      const lo = r.pick([1, 2]);
      return {
        question: `The electron cloud in hydrogen is thickest right at the nucleus. Yet the most likely distance from the nucleus is ${lo === 1 ? "not zero, but 0.053 nm" : "0.053 nm, some way out"}. How can both be true?`,
        right: ["There's hardly any room close in. A shell farther out is thinner, but much larger", "The chance for a distance is the thickness of the cloud there times the size of the whole shell."],
        wrong: [["The electron orbits at that distance and only passes through the middle now and then", "It has no orbit. You might find it anywhere, including much closer in and much farther out.", "hidden-cause"], ["They can't both be true, because the thickest place has to be the most likely one", "It's the most likely place for a tiny box of a given size. But there are many such boxes at a larger distance, and only a few near the center.", "height-is-chance"]],
        solution: ["The cloud gives you the chance for each little box of space, wherever it is.", "All the boxes at the same distance form a shell, and its area grows with the square of the distance.", "At the nucleus the shell has no area at all, so the chance for that distance is zero.", "Farther out the shells get larger while the cloud gets thinner. The two multiplied together are largest in between, at 0.053 nm."],
        sense: "Think of a stadium where the crowd is thickest right around the stage. Most people are still standing some distance away from it.",
        because: "Throw darts at a bull's-eye. The holes are closest together at the center, but very few darts hit the exact center.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), item = r.pick(["two particles of light", "two electrons"]);
      return {
        question: `${who} has an idea: "Maybe ${item} that are made together carry hidden notes about how they'll answer each measurement." Has this been tested?`,
        right: ["Yes. Such notes would limit how well the results can match, and they match better than that", "So notes like that are ruled out, unless something travels faster than light."],
        wrong: [["No, because you can never find out about notes that are hidden", "You don't have to read the notes. It's enough to compare the results of very many pairs, and people have done that.", "hidden-cause"], ["Yes, and the experiments showed that the notes are there", "It came out the other way. The results match better than any notes like that would allow.", "hidden-cause"]],
        solution: ["If both particles carried their answers with them, you could work out how often a pair has to agree at different settings.", "In 1964 John Bell showed that this gives you a limit.", "Quantum mechanics says the results go beyond the limit, and in the experiments they do.", "If you still want hidden causes, something has to travel faster than light, or the experimenters aren't really free to choose their settings."],
        sense: "The 2022 Nobel Prize in Physics was awarded for these experiments.",
        because: "Try writing such notes yourself, for three settings with two possible answers each. Whatever you write, you can't match all the measured fractions at once.",
      };
    },
    (r) => {
      const [part, wide] = r.pick([["an atom", "10⁻¹⁰ m"], ["a nucleus", "10⁻¹⁴ m"]] as const), nucleus = part === "a nucleus";
      return {
        question: `If you shut an electron into a space as small as ${part}, ${wide} across, what would its ${nucleus ? "motion" : "speed"} be like?`,
        right: [nucleus ? "So wild that nothing there could hold it" : "Uncertain by about a million meters per second", nucleus ? "The space is ten thousand times narrower than an atom, so the momentum is ten thousand times as uncertain. The pull of the nucleus is too weak to hold that." : "Δv = ħ / (2 m Δx). The electron's mass is so small that you get a huge uncertainty."],
        wrong: [["Known exactly, because we know so well where it is", "It's the other way around. The better you know the position, the less certain the motion.", "upside-down"], ["Very slow, because there's only room for small motions", "That sounds right for a marble in a box. But an electron acts like a wave, and a small box means a short wavelength, which means a large momentum.", "grows-evenly"]],
        solution: [nucleus ? "Δp is at least ħ / (2 Δx), which is ten thousand times as much as in an atom." : "Δp is at least ħ / (2 Δx).", nucleus ? "If you divide by the electron's mass, you get a speed far above the speed of light. Nothing goes that fast, so the simple rule p = m v doesn't work here anymore." : "Divide by the electron's mass, 9 × 10⁻³¹ kg, to get the uncertainty in its speed.", nucleus ? "What it really means is an electron at nearly the speed of light, with an enormous energy. The electric pull of the nucleus can't hold that." : "If Δx is about half of 10⁻¹⁰ m, that's ½ × 10⁻³⁴ / (5 × 10⁻¹¹ × 9 × 10⁻³¹), or about 10⁶ m/s."],
        sense: nucleus ? "Around 1930 this was a good reason to think that there are no electrons inside nuclei. Then the neutron was discovered." : "That's about a third of a percent of the speed of light, and several thousand times as fast as a jet.",
        because: "The smaller the box, the shorter the wave that fits in it. And a short wave means a large momentum, in one direction or the other.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "what-chance-means", name: "What a chance tells you", concept: true,
    spot: "You're given a chance or an average in words, and the question is what it means, what it doesn't promise, or who it's true for.",
    teach: [
      "Think of a baker who has sold rolls for years. She can't tell you if the next customer will buy one. But she knows that about seven in ten do, so she bakes 70 for every hundred customers and is rarely far off. That \"seven in ten\" is a chance. It doesn't tell her much about one customer, but it's very useful for a hundred.",
      "So turn every chance into a crowd. A 30% chance of rain means that out of a hundred days like this, about thirty are wet. Tomorrow is just one day, and it'll be wet or dry. Neither one would prove the forecast wrong.",
      "A chance also depends on what you know. Draw a card and hold it so that only you can see it. For your friend, the chance of a heart is still one in four, but for you it's 0 or 1. It's the same card, and you just know more about it.",
      "And the word \"about\" matters. Out of a hundred days like that, you might get 26 wet ones, or 33, and only now and then exactly 30.",
    ],
    see: {
      demo: { plot: "tosses" },
      guess: "A forecast says 30% on ten different days. Set the number of tries to 10 and the chance to 0.3. How likely is it that exactly 3 of the 10 days are wet? Guess first: almost certain, about half, or less?",
      saw: "It's only about 0.27, or 27%. Three wet days is the most likely number, but 2 and 4 are nearly as common. The average is the middle of a hill, not a promise.",
    },
    plan: [
      "Say the chance as a sentence: out of a hundred cases like this, about so many.",
      "Ask which cases it's about: which days, which people, which throws.",
      "Ask whose chance it is, and what that person knows.",
      "Don't turn it into a yes or a no, and don't expect to get exactly the average.",
    ],
    say: {
      ask: "The forecast said 80% rain, and it stayed dry. Was the forecast wrong?",
      points: ["80% means about eight in ten days like this", "So about two in ten stay dry", "One day can't show whether the number was good", "Collect many days with 80% and count the wet ones"],
      model: "You can't tell from one dry day. The forecast said that out of ten days like this, about eight are wet, so you should expect a couple of dry ones, and maybe this was one. To test the forecaster, I'd collect all the days with an 80% forecast and count. If it rained on about eighty out of a hundred, the forecasts are good.",
    },
    step: "Chance is a kind of knowledge",
    make: fromCases({
      1: [
        (r) => {
          const p = r.pick([10, 20, 30, 40, 60, 70, 80, 90]), town = r.pick(["your town", "the mountains", "the coast"]), low = p < 50;
          return {
            question: `The forecast for ${town} says that the chance of ${r.pick(["rain", "snow", "fog"])} tomorrow is ${p}%. Which sentence means the same thing?`,
            right: [`Out of a hundred days with this forecast, it happens on about ${p}`, "A chance is about many cases like this. For a single day it only says how sure you can be."],
            wrong: [[`It will happen on ${p}% of the land`, "The number doesn't divide up the map. At your door it'll happen or it won't.", "share-of-place"], [low ? "It won't happen, because that's less than half" : "It will happen, because that's more than half", low ? `Then the forecast would say 0%. It does happen on about ${p} out of a hundred days like this.` : `Then the forecast would say 100%. On about ${100 - p} out of a hundred days like this, it doesn't happen.`, "chance-is-promise"]],
            solution: ["Tomorrow only happens once, so you can't see a percentage in it.", `Collect many days when the forecast said ${p}%.`, `If the forecasts are good, it happened on about ${p} out of every hundred of them.`],
            sense: "That's how forecasters are tested: you go back over thousands of their forecasts and count.",
            because: `If you bet on it at odds of ${p} to ${100 - p}, again and again on days like this, you'd come out even in the long run.`,
          };
        },
        (r) => {
          const p = r.pick([60, 70, 80, 90]), n = r.pick([10, 50, 100, 200]), e = (p * n) / 100, what = r.pick([["A medicine helps P% of all patients.", "patients", "are helped"], ["A vaccine protects P% of the people who get it.", "people", "are protected"], ["For a certain flower, P% of the seeds sprout.", "seeds", "sprout"], ["For a new kind of battery, P% last five years.", "batteries", "last that long"]] as const);
          return {
            question: `${what[0].replace("P", String(p))} How many of the next ${n} ${what[1]} ${what[2]}?`,
            right: [`About ${e}, give or take a few`, "The chance tells you the middle. Luck moves the number a little up or down."],
            wrong: [[`Exactly ${e}`, "That's the average over many groups. A single group misses it more often than it hits it.", "chance-is-promise"], [`All ${n}, because ${p}% is much more than half`, `Then the chance would be 100%. About ${100 - p} in a hundred go the other way.`, "chance-is-promise"]],
            solution: [`${p}% of ${n} is ${e}. That's what you expect on average.`, "Each one is its own little lottery, so the number changes from group to group.", `Most groups land near ${e}, but more often than not they miss it by a little.`],
            sense: "The larger the group, the closer the fraction gets to the one you expect.",
            because: `Take two groups of ${n}. If both had to come out at exactly ${e}, the members would somehow have to know about each other.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, chance, number] = r.pick([["rolls a die", "a six", "1/6"], ["draws a card from a full deck", "an ace", "1/13"], ["spins a wheel with ten equal spaces", "space 7", "1/10"], ["draws a card from a full deck", "a heart", "1/4"]] as const);
          return {
            question: `${who} ${thing}. The chance of ${chance} is ${number}. What does that number tell ${who}?`,
            right: ["How often it happens, as a fraction of very many tries", "In a few tries you can get anything. In very many, the fraction settles near the chance."],
            wrong: [[`That ${chance} comes exactly once in every ${number.slice(2)} tries`, "On average it does, but it might come twice in a row, or not for a long time.", "chance-is-promise"], ["That it won't come this time, because the number is so small", "Then it could never come at all. The chance is small every single time, and still it happens now and then.", "chance-is-promise"]],
            solution: ["Imagine doing the same thing ten thousand times.", `You'd get ${chance} about ${num(Math.round(10000 / Number(number.slice(2))))} times.`, "But the number can't tell you for sure about the next try, and it doesn't put it on a schedule."],
            sense: `Try it at home with a die. In 60 rolls you'll get about 10 sixes, and it could easily be 8 or 13.`,
            because: `If it came exactly once in every ${number.slice(2)} tries, you could sometimes know the next result ahead of time. But nothing here is keeping count.`,
          };
        },
      ],
      2: [
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), [thing, before, news, after, wrongText] = r.pick([
            ["rolls a die under a cup and peeks. \"It's an even number,\"", "a six was 1/6", "2, 4 and 6 are left", "1/3", "Still 1/6"],
            ["draws a card and looks at it. \"It's red,\"", "a heart was 1/4", "only hearts and diamonds are left", "1/2", "Still 1/4"],
            ["draws one of ten cards numbered 1 to 10 and looks at it. \"It's higher than 5,\"", "a 10 was 1/10", "6, 7, 8, 9 and 10 are left", "1/5", "Still 1/10"],
            ["rolls a die under a cup and peeks. \"It's more than 2,\"", "a six was 1/6", "3, 4, 5 and 6 are left", "1/4", "Still 1/6"],
          ] as const);
          return {
            question: `${a} ${thing} ${a} says. Before that, for ${b}, the chance of ${before}. What is it for ${b} now?`,
            right: [after, `Out of all the equally likely cases, ${news}. The one we want is one of those.`],
            wrong: [[wrongText, `It's true that nothing has changed about the thing itself. But ${b} knows more now, and a chance depends on what you know.`, "fair-rule-for-all"], ["0 or 1, because it's already settled", `For ${a} that's right. But ${b} hasn't seen it, and only has the hint to go on.`, "chance-is-promise"]],
            solution: ["Write down all the cases that were equally likely at first.", `Cross out the ones that don't fit the hint: ${news}.`, `Those are still equally likely, so the chance is one out of the ones that are left: ${after}.`],
            sense: "The hint ruled out some cases, so the chance of each one that's left has to go up.",
            because: `Play the game a thousand times and look only at the rounds where ${a} gave this hint. In a fraction of ${after} of them, that's what it turns out to be.`,
          };
        },
        (r) => {
          const p = r.pick([70, 80, 90]), who = r.pick(["A weather service", "A doctor", "An engineer"]), [say, turn] = who === "A doctor" ? ["you will be well again within a week", "It takes two weeks"] : who === "An engineer" ? ["the old pump will last another year", "It breaks after a month"] : ["it will rain on Sunday", "Sunday stays dry"];
          return {
            question: `${who} says: "The chance is ${p}% that ${say}." ${turn}. What does this one case tell you?`,
            right: ["Hardly anything, because this has to happen now and then", `With ${p}%, about ${100 - p} cases out of a hundred go the other way.`],
            wrong: [["The statement was wrong", `It would have been wrong if it had said 100%. With ${p}%, this was always one of the things that could happen.`, "chance-is-promise"], [`The true chance must have been below 50%`, "One case can't tell 80% from 40%. It could go either way with both.", "chance-is-promise"]],
            solution: [`${p}% means that about ${100 - p} in a hundred cases like this go the other way.`, "This could easily have been one of them.", "To test the statement, collect many cases with the same percentage and see how often it came true."],
            sense: `If it came true every time in a hundred cases like this, that would be the real reason to doubt the ${p}%.`,
            because: "Turn it around. If it had come true, that wouldn't have proved the number either. A single case fits almost any percentage.",
          };
        },
        (r) => {
          const odds = r.pick([1, 5, 10]), city = r.pick([20, 40, 60]), hits = city / odds;
          return {
            question: `The chance that a certain strange thing happens to you on a given day is 1 in ${odds === 1 ? "a" : odds} million. Your country has ${city} million people. Should you be amazed when the news reports a case?`,
            right: [`No. You should expect about ${hits} cases a day there`, `${city} million people, each with a chance of 1 in ${odds === 1 ? "a" : odds} million, give about ${hits} on average.`],
            wrong: [["Yes. With such a small chance, it should never happen", "The chance is small for any one person. But there are a lot of people it could happen to every day.", "chance-is-promise"], ["Yes, and it shows that the chance is really much larger", "One report doesn't show that. The chance can be as small as they say, because there are so many tries.", "chance-is-promise"]],
            solution: ["These are two different questions: will it happen to you, and will it happen to somebody?", "For you the chance is tiny.", `For somebody, you just have to count: ${city} / ${odds} = ${hits} cases a day on average.`],
            sense: "In a large crowd, rare things happen all the time. The news just picks out the person it happened to.",
            because: `If it never happened to anybody in ${city} million, day after day, the chance would have to be much smaller than they say.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), n = r.pick([12, 24, 30]), got = n / 6;
          return {
            question: `${who} has rolled a die ${n} times and never got a six. There's nothing wrong with the die. What can ${who} say about it?`,
            right: [`You get ${got} sixes in ${n} rolls on average, but you can get none`, "The average tells you where the middle is. Now and then a series ends up far from it."],
            wrong: [[`That can't happen, because ${got} sixes have to come up`, "Nothing has to come up. The average is over very many series, and some of them have no six.", "chance-is-promise"], ["A six is more likely on the next roll, because it's overdue", "The die doesn't know how long it's been. The chance is still 1/6.", "evens-out"]],
            solution: [`The chance of no six in one roll is 5/6. For ${n} rolls in a row, it's 5/6 multiplied by itself ${n} times.`, `That's about ${num(100 * (5 / 6) ** n, 2)}%, which is small but not zero.`, "So it's unusual, but it can happen. And it doesn't tell you anything about the next roll."],
            sense: `If a thousand people try it, about ${num(Math.round(1000 * (5 / 6) ** n))} of them will see the same thing.`,
            because: "Every complete list of rolls is as likely as every other, and some of those lists have no six in them.",
          };
        },
      ],
      3: [
        (r) => {
          const [where, what, better] = r.pick([["at the door of a gym", "how many people in the whole country exercise every week", "People who go to a gym exercise more than other people."], ["who read a car magazine", "how many people in the whole country want new roads", "People who love cars care more about roads than other people do."], ["by phone at eleven in the morning", "how many people in the whole country have a job", "People who are at work don't pick up."], ["on the platform of a train station", "how many people in the whole country like to travel by train", "People who don't like trains aren't there."]] as const), n = r.pick([10000, 50000, 100000]);
          return {
            question: `You ask ${num(n)} people ${where}, to find out ${what}. With so many answers, can you trust the result?`,
            right: ["No. They weren't picked at random, and more answers can't fix that", `${better} The result is tilted the same way, no matter how many you ask.`],
            wrong: [["Yes. With so many answers, all the errors even out", "Only errors that go both ways even out. This one always goes the same way.", "evens-out"], ["Yes. The more tries, the closer the fraction gets to the truth", "It gets closer to the fraction for the people you reach that way, and that's a different number.", "fair-rule-for-all"]],
            solution: ["There are two kinds of error here.", "Luck pushes the fraction up one time and down the next, and with more answers it matters less.", `Asking the wrong people always pushes it the same way. ${better}`, `So ${num(n)} answers give you a very precise number for the wrong crowd.`],
            sense: "A thousand people picked at random are worth more than a million who just happen to be there.",
            because: `If you ask twice as many people ${where}, you'll get nearly the same number again. It won't get any closer to the truth, however long you keep going.`,
          };
        },
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), days = r.pick([200, 300, 400]);
          return {
            question: `${a} and ${b} give a rain forecast on each of ${days} days. In their town it rains on 30% of all days. ${a} says "30%" every single day. ${b} says "80%" on some days and "10%" on the others, and it rained on 80% and 10% of those days. Whose forecasts are more useful?`,
            right: [`${b}'s. Both are honest, but only ${b}'s tell the days apart`, `${a} is right on average but doesn't tell you anything you didn't know. ${b} knows more.`],
            wrong: [[`${a}'s, because the number 30% was exactly right`, "It was right for all the days together. But it never changes, so it doesn't help you with tomorrow.", "chance-is-promise"], ["Neither. One of them must be wrong, because a day has only one chance of rain", "A chance depends on what you know. Two people who know different things can give different numbers, and both can be right.", "fair-rule-for-all"]],
            solution: [`Test them both the same way. Out of all the days when ${a} said "30%", about 30% were wet, so ${a} passes.`, `On the days when ${b} said "80%", about 80% were wet, and for "10%" it was about 10%. So ${b} passes too.`, `But ${b}'s numbers are closer to 0 and 1, so they leave less open.`, "The more you know, the closer your chances get to 0 or 1."],
            sense: `Someone who knew everything would say 0% or 100% every day, and be right on all ${days} days.`,
            because: `If you're planning a picnic, ${b}'s forecast can change your plans and keep you dry. ${a}'s never will.`,
          };
        },
        (r) => {
          const n = r.pick([600, 1200, 6000]), e = n / 6, miss = Math.sqrt((n * 5) / 36), far = Math.round(e + 5.5 * miss);
          return {
            question: `Three people each say they rolled a fair die ${num(n)} times. One counted ${num(e)} sixes, one ${num(Math.round(e - 0.8 * miss))}, and one ${num(far)}. Which report would you doubt the most?`,
            right: [`The one with ${num(far)}`, `It's about ${num((far - e) / miss, 2)} typical misses away from the ${num(e)} you expect. A fair die almost never does that.`],
            wrong: [[`The one with exactly ${num(e)}, because nobody gets exactly the average`, "Random doesn't have to look messy. Exactly the average is rare, like any single number, but it's still the most likely one.", "anything-goes"], [`Both of the ones that aren't ${num(e)}, because 1/6 of ${num(n)} is ${num(e)}`, "The average isn't a promise. Being a little above or below it is normal.", "chance-is-promise"]],
            solution: [`On average you get ${num(n)} / 6 = ${num(e)} sixes.`, `The typical miss is √(${num(n)} × 1/6 × 5/6) = ${num(miss)}.`, `${num(Math.round(e - 0.8 * miss))} is less than one typical miss away, so it's perfectly ordinary.`, `${num(far)} is off by ${num(far - e)}, more than five times the typical miss. Take a good look at that die, or at the counting.`],
            sense: "How far off is normal? Ask that every time, before you believe a number or doubt it.",
            because: "Let a computer roll a fair die that many times, and repeat it a thousand times. You'll get plenty of results near the average, and most likely not one as far off as this.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), sick = r.pick([1, 2]), good = 90, false_ = 9, all = 1000, trueHits = (sick * all * good) / 100 / 100, falseHits = ((100 - sick) * all * false_) / 100 / 100;
          return {
            question: `A disease affects ${sick}% of all people. A test finds ${good}% of the sick, but it also gives a false alarm for ${false_}% of the healthy. ${who} was picked at random, and the test says "sick." How sure can you be that ${who} is sick?`,
            right: [`Not sure at all: only about ${num((100 * trueHits) / (trueHits + falseHits), 2)}%`, `Out of ${num(all)} people, about ${num(trueHits)} sick ones and ${num(Math.round(falseHits))} healthy ones get an alarm.`],
            wrong: [[`${good}%, because the test finds ${good}% of the sick`, "That's the fraction of sick people who get an alarm. You need the fraction of alarms that come from sick people.", "share-of-place"], [`${100 - false_}%, because only ${false_}% are false alarms`, `It's ${false_}% of all the healthy people, and there are a lot of healthy people.`, "share-of-place"]],
            solution: [`Imagine ${num(all)} people. About ${num((sick * all) / 100)} are sick and ${num(all - (sick * all) / 100)} are healthy.`, `The test finds ${good}% of the sick, which gives ${num(trueHits)} alarms.`, `It also goes off for ${false_}% of the healthy, which gives about ${num(Math.round(falseHits))} alarms.`, `So only ${num(trueHits)} out of about ${num(Math.round(trueHits + falseHits))} alarms are real.`],
            sense: "That's why a positive result is usually checked with a second test of a different kind.",
            because: "Take the extreme case. If nobody in the country had the disease, every alarm would be false, no matter how good the test is.",
          };
        },
      ],
    }),
  },
  {
    id: "no-memory", name: "Fair chances have no memory", concept: true,
    spot: "Something has happened several times in a row, or hasn't happened for a long time, and the question is what comes next.",
    teach: [
      "Imagine you find a coin on the street. Nobody can tell you what it showed over the past few years, and maybe it was ten heads in a row just before you came along. Would you ask about that before you bet on it? Of course not. The coin can't know, so you don't need to know either.",
      "Your own five heads are no different. They feel like news because you saw them. But the next flip starts with the same coin, the same hand and the same air. What could make tails come up more easily now?",
      "The feeling that luck has to even out comes from something true. Over very many flips, the fraction of heads does settle near one half. But that's because the later flips bury the early ones, not because they correct them.",
      "There's one thing to watch out for, because some games do change as they go. If you take a red ball out of a bag and leave it out, there are fewer red balls in the bag. There the past matters, because it left something behind. So always check whether anything has changed.",
    ],
    see: {
      demo: { widget: "coins" },
      guess: "Each press gives you the number of heads in 100 flips. Keep pressing until you get a high number, 54 or more. Will the next one be below 50 to make up for it? Do that about ten times and keep score.",
      saw: "The next number is below 50 about as often as after any other result, which is a bit less than half the time. In ten tries that might be 3 times, or 6. Nothing makes up for the high number. It's just one block on the pile, and the middle of the pile stays at 50 anyway.",
    },
    plan: [
      "Ask what the next try starts from. Is anything different from before?",
      "If nothing is different, the chance is the same as always, no matter what came before.",
      "If something was taken away or worn out, count again with what's there now.",
      "If you're not sure the coin is fair, a long streak can tell you something about the coin.",
    ],
    say: {
      ask: "A roulette wheel has shown red eight times in a row. Should I bet on black now?",
      points: ["The wheel has no memory", "Each spin starts with the same wheel and the same ball", "So the chance of black is the same as ever", "Eight in a row was unlikely beforehand, but now it's over"],
      model: "Black is exactly as likely as on any other spin. The wheel doesn't know what it has shown. It's true that eight reds in a row were unlikely before they started, but they've already happened, and what's left is one ordinary spin. The only thing I might wonder is whether the wheel is fair, and in that case I'd bet on red.",
    },
    step: "Why the middle wins",
    make: fromCases({
      1: [
        (r) => {
          const n = r.pick([4, 5, 6, 7, 8]), [thing, came, other, share, one] = r.pick([["a fair coin", "heads", "tails", "One half", "flip"], ["a fair coin", "tails", "heads", "One half", "flip"], ["a fair wheel that is half red and half black", "red", "black", "One half", "spin"], ["a fair wheel that is half red and half black", "black", "red", "One half", "spin"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} is playing with ${thing}, and it has just come up ${came} ${n} times in a row. What is the chance of ${came} on the next ${one}?`,
            right: [share, `The next ${one} starts just like all the others did. What came before hasn't changed anything.`],
            wrong: [[`Less than one half, because ${other} is overdue`, "It can't know what came before, so it doesn't owe you anything.", "evens-out"], [`More than one half, because it's on a streak of ${came}`, "There's nothing behind a lucky streak that could keep it going. The next one is as open as ever.", "streak"]],
            solution: [`Ask how the next ${one} could know about the last ${n} results.`, "It can't, because nothing here has a memory, and nothing has changed.", `So the chance of ${came} is one half, just as it was on the first ${one}.`],
            sense: `When you see ${came} ${n} times in a row, about half the time the streak goes on and half the time it ends. Look through a long list of results and count.`,
            because: `Two equally likely lists begin with ${n} times ${came}. In one the next result is ${came}, and in the other it's ${other}.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), nums = r.pick([["3, 11, 18, 27, 34 and 45", "1, 2, 3, 4, 5 and 6"], ["7, 12, 19, 25, 38 and 41", "10, 20, 30, 40, 41 and 42"], ["5, 14, 22, 29, 33 and 47", "2, 4, 6, 8, 10 and 12"]] as const);
          return {
            question: `Last week the lottery drew ${nums[0]}. ${who} wants to play. Which numbers have the best chance this week?`,
            right: [`All sets are equally good, even last week's, and even ${nums[1]}`, "All the balls get mixed again. Every set of six is just one set among millions."],
            wrong: [["Any set except last week's, because that won't come up twice", "It's just as likely as any other set. The balls don't know what was drawn before.", "evens-out"], ["Numbers that have come up often lately", "The balls aren't any good at being drawn. It was luck, and luck doesn't carry over.", "streak"]],
            solution: ["Before every drawing, all the balls are back in the machine.", "So every drawing starts the same way, and every set of six has the same chance.", "It doesn't matter what was drawn before, or how special a set looks."],
            sense: "What you can influence is how many people you'd share the prize with. A lot of people play birthdays.",
            because: "If some sets were better, careful players would have noticed after decades of drawings. The records don't show anything like that.",
          };
        },
        (r) => {
          const kids = r.pick([3, 4, 5]), [has, want] = r.pick([["girls", "boy"], ["boys", "girl"]] as const);
          return {
            question: `A family has ${kids} ${has} and no ${want}. Assume that girls and boys are equally likely at each birth. What is the chance that the next child is a ${want}?`,
            right: ["One half", "Each birth is a fresh start. The children who are already there have no effect on it."],
            wrong: [[`Clearly more than one half, because after ${kids} ${has} a ${want} is due`, "Nothing keeps score for this family, so nothing is due.", "evens-out"], [`Clearly less than one half, because this family has ${has}`, "That would take some lasting cause in the parents, and we assumed there isn't one.", "streak"]],
            solution: ["We assumed that each birth is like flipping a fair coin.", "A coin has no memory, and nothing here remembers either.", `So the chance is one half, just as it was for the first child.`],
            sense: `Out of families whose first ${kids} are ${has}, about half have a ${want} next. In reality boys are slightly more common, about 51 in 100.`,
            because: `Take 1,000 families like this. Their next children are 1,000 ordinary births, and about 500 of those are ${want}s.`,
          };
        },
      ],
      2: [
        (r) => {
          const [bag, red, blue] = r.pick([["A bag", 3, 3], ["A box", 4, 4], ["A bag", 5, 5], ["A box", 2, 6]] as const), out = r.int(1, red - 1), left = red - out, total = left + blue, who = r.pick(PEOPLE);
          return {
            question: `${bag} holds ${red} red and ${blue} blue balls. ${who} takes ${out === 1 ? "a red ball" : `${out} red balls`} out and doesn't put ${out === 1 ? "it" : "them"} back. What is the chance that the next ball is red?`,
            right: [`${left} in ${total}`, `Of the ${total} balls that are left, ${left} ${left === 1 ? "is" : "are"} red. This time the past has changed something.`],
            wrong: [[`${red} in ${red + blue}, as before, because chance has no memory`, "A coin has no memory. But here something has changed, because there are fewer red balls now.", "fair-rule-for-all"], [`More than ${red} in ${red + blue}, because red is on a streak`, "Every red ball you take out leaves fewer red ones, so red gets less likely.", "streak"]],
            solution: ["Ask what the next try starts from. Is anything different?", `Yes, ${many(out, "red ball")} ${out === 1 ? "is" : "are"} gone. That leaves ${left} red and ${blue} blue, ${total} in all.`, `So the chance is ${left} in ${total}.`],
            sense: "The rule isn't \"the past never matters.\" It's \"the past only matters if it changed something.\"",
            because: `Imagine going on until the last of the ${red} red balls is out. Then the chance of red is zero, so it has to drop along the way.`,
          };
        },
        (r) => {
          const [two, one, first, what] = r.pick([["1/36", "1/6", "a six", "rolls a die"], ["1/4", "1/2", "heads", "flips a coin"], ["1/100", "1/10", "space 7", "spins a wheel with ten equal spaces"]] as const), who = r.pick(PEOPLE);
          return {
            question: `The chance of ${first} twice in a row is ${two}. ${who} ${what} once and gets ${first}. What is the chance that the second try gives ${first} as well?`,
            right: [one, `The first one has already happened. There's only one ordinary try left.`],
            wrong: [[two, `That was the chance before the first try. But ${who} has already got the first one, and that part had the chance ${one}.`, "stopped-early"], [`Less than ${two}, because twice in a row is so rare`, "It was rare beforehand, but half of it is already done, and the second try doesn't know that.", "evens-out"]],
            solution: [`${two} is ${one} × ${one}, because the first try has to work and then the second one does too.`, "The first part is behind us, because it worked.", `All that's left is the second one, ${one}.`],
            sense: "Always ask when the chance is for: before it all started, or now.",
            because: `Out of ${two.slice(2)} people who start, about ${one.slice(2)} get ${first} the first time. Of those ${one.slice(2)}, about one gets it again, and that's 1 in ${one.slice(2)}.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), n = r.pick([10, 20]), later = r.pick([100, 1000]);
          return {
            question: `${who} flips a fair coin ${n} times and gets ${n} heads. What happens to this lead of ${n} heads if ${who} flips ${num(later)} more times?`,
            right: ["On average it stays, but as a fraction it gets tiny", `The new flips give about ${later / 2} heads and ${later / 2} tails, and the ${n} from the start are still there on top.`],
            wrong: [["More tails than heads will come up until it's even", "The coin doesn't know about the lead. Each side keeps its chance of one half.", "evens-out"], ["It will keep growing at the same pace, because the coin likes heads", "With a fair coin the lead was just luck, and luck doesn't keep going.", "streak"], [`After ${num(later)} flips the numbers of heads and tails are equal`, "The fraction gets close to one half, but the count doesn't have to. The lead wanders up and down, and often gets even bigger.", "share-or-count"]],
            solution: [`Right now it's ${n} heads to 0 tails, and every new flip is fair.`, `So ${num(later)} more flips give about ${num(later / 2)} of each, on average.`, `That makes about ${num(later / 2 + n)} heads in ${num(later + n)} flips, or ${num((100 * (later / 2 + n)) / (later + n))}%.`, "The lead is still there. It just matters less and less."],
            sense: "The fraction settles down because there are so many flips, not because anything gets paid back.",
            because: "If the coin did make up for the lead, anyone who kept track could win money with it. Nobody has ever managed that with a fair coin.",
          };
        },
        (r) => {
          const [atom, half, unit] = r.pick([["carbon-14", "5,700", "years"], ["radium-226", "1,600", "years"], ["iodine-131", "8", "days"], ["cesium-137", "30", "years"]] as const), n = r.pick([3, 5, 10]);
          return {
            question: `The half-life of ${atom} is ${half} ${unit}. One atom of it has already lasted ${n} half-lives. What is the chance that it falls apart in the next ${half} ${unit}?`,
            right: ["One half", "Atoms don't get old. This one is just like one that was made today."],
            wrong: [["Nearly certain, because its time was up long ago", "There's no clock running down inside the atom. If it's still there, it has the same chance as before.", "evens-out"], ["Nearly zero, because it seems to be a very stable one", "All atoms of this kind are alike. This one lasted by luck, and luck doesn't make it any stronger.", "streak"]],
            solution: ["A half-life is the time in which half of the atoms that are there fall apart.", "It doesn't say \"half of the young ones.\" It's the same for old atoms and new ones.", "So this atom has a chance of one half too."],
            sense: `Not many get that far, only about 1 in ${num(2 ** n)}. But the ones that do start over with the same chance.`,
            because: "Mix old atoms with fresh ones. No experiment has ever been able to tell which is which, so they must have the same chance.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE), n = r.pick([4, 6, 8, 10, 20]), all = 100, more = all - n;
          return {
            question: `${who} is going to flip a fair coin ${all} times, and the first ${n} flips are all heads. How many heads should ${who} now expect at the end?`,
            right: [`${n + more / 2}`, `The first ${n} are already there. Of the ${more} flips that are left, about half give heads, which is ${more / 2}.`],
            wrong: [["50", "That was right before the first flip. But the coin won't hold back heads to get there.", "evens-out"], [`${all}`, `The streak is luck, and it doesn't tell you anything about the other ${more} flips.`, "streak"], [`${more / 2}`, `That's what the rest of the flips give you. You still have to add the ${n} from the start.`, "stopped-early"]],
            solution: [`${n} heads are certain, because they've already happened.`, `There are ${more} fair flips left, which give ${more} / 2 = ${more / 2} more heads on average.`, `Together that's ${n} + ${more / 2} = ${n + more / 2}.`],
            sense: `The fraction you expect at the end is ${n + more / 2}%. That's closer to one half than now, but still above it.`,
            because: `Imagine starting from this moment a thousand times. The other flips give ${more / 2} heads on average, so the final numbers average ${n + more / 2}.`,
          };
        },
        (r) => {
          const n = r.pick([14, 15, 16, 17, 18]), who = r.pick(PEOPLE);
          return {
            question: `${who} finds a coin on a magician's table and flips it ${n} times. It comes up heads every time. What's the best bet for the next flip?`,
            right: ["Heads, because the coin is probably not fair", `A fair coin does this once in ${num(2 ** n)} tries. A coin with two heads does it every time.`],
            wrong: [["Tails, because after so many heads it's due", "If the coin is fair, nothing is due. If it isn't, tails is even less likely.", "evens-out"], ["It makes no difference, because a coin has no memory", "That would be right if you knew the coin was fair. Here the streak tells you something about the coin itself.", "fair-rule-for-all"]],
            solution: ["There are two different things here: what the coin remembers, and what you learn.", "The coin doesn't remember anything.", `But you didn't know whether it was fair. ${n} heads in a row are very unlikely for a fair coin, and easy for a trick coin.`, "So bet on heads."],
            sense: `A chance depends on what you know. With a coin from your own pocket, five heads don't mean anything. With a magician's coin, ${n} mean a lot.`,
            because: `Imagine a million tables with a game like this. Fair coins do it at about ${num(Math.round(1e6 / 2 ** n))} of them. If just one table in a thousand has a trick coin, that's 1,000 more, and at all of those the next flip is heads.`,
          };
        },
        (r) => {
          const [game, chance, wait] = r.pick([["a six", "1/6", 6], ["a double six with two dice", "1/36", 36], ["space 7 on a wheel with 20 equal spaces", "1/20", 20]] as const), gone = wait * r.pick([1, 2]), who = r.pick(PEOPLE);
          return {
            question: `It takes ${wait} tries on average to get ${game}. ${who} has tried ${gone} times without success. How many more tries does it take now, on average?`,
            right: [`Still ${wait}`, `Each try has a chance of ${chance}, just like at the start. The ${gone} failures haven't changed anything.`],
            wrong: [["Hardly any, because the time is up", "There's no time running out. The game doesn't know how long it's been going on.", "evens-out"], [`More than ${wait}, because ${who} is having bad luck`, "Bad luck is just a name for what already happened. It doesn't carry over to the next try.", "streak"]],
            solution: [`At the start, each try had a chance of ${chance}, and it took ${wait} tries on average.`, `Now each try has the same chance of ${chance}, and nothing else matters.`, `So it takes ${wait} more tries on average, just as it would for anyone starting now.`],
            sense: "It's strange that waiting doesn't get you any closer. The same goes for atoms, and for shooting stars on a dark night.",
            because: `Let a second player start right now. From here on they're both doing the same thing with the same chance, so on average they wait equally long.`,
          };
        },
        (r) => {
          const p = r.pick([70, 80, 90]), n = r.pick([4, 5, 6]), who = r.pick(PEOPLE);
          return {
            question: `Over many seasons, ${who} has made ${p}% of all free throws. Today the last ${n} went in. What's the best guess for the next one?`,
            right: [`About ${p}%, as always`, `The ${p}% comes from thousands of throws, and making ${n} in a row fits with it very well.`],
            wrong: [["Clearly lower, because a miss is due", `Nobody owes a miss. The ball doesn't know about the last ${n}.`, "evens-out"], ["Nearly 100%, because of the hot hand", `People do have good days, so it might be a little more than ${p}%. But ${n} throws don't tell you much next to thousands.`, "streak"]],
            solution: [`How unusual is it for this player to make ${n} in a row? The chance is ${p / 100} multiplied by itself ${n} times, or ${num(100 * (p / 100) ** n, 2)}%.`, "So it happens all the time and doesn't need an explanation.", `The long record tells you the most: ${p}%.`],
            sense: "People aren't coins, and whether the hot hand is real has been argued about for forty years. If it is, the effect is small.",
            because: "Look through the record of whole seasons. Right after a streak, the next throw goes in about as often as at any other time.",
          };
        },
      ],
    }),
  },
  {
    id: "count-ways", name: "Count the ways, multiply the chances",
    spot: "There are several tries, and the question is how likely a certain number of successes is, like exactly 2 heads, 1 six in 3 rolls, or at least one hit.",
    teach: [
      "Picture a crowd of 1,000 people who each roll a die twice. About one sixth of them, 167, start with a six. Of those, five sixths then roll something else, which is about 139. So \"a six first, then something else\" happens to 139 people in 1,000, or 1/6 × 5/6. Each roll keeps only a fraction of the people who were left, and that's why chances multiply.",
      "But other people get the same result in a different order, with something else first and then a six. That's another 139. If the question is \"exactly one six,\" both groups count, so you add them and get 278 in 1,000.",
      "That's really all there is to it. Work out one order, and then count the orders. With three tries and one six, there are 3 places the six can go. With four tries and two successes, there are 6 pairs of places. The row 1 4 6 4 1 of Pascal's triangle is a list of these counts.",
      "With a fair coin, every order has the same chance, because each flip brings a factor of 1/2. So there you only have to count.",
    ],
    see: {
      demo: { plot: "tosses" },
      guess: "Set 5 tries and a chance of 0.8, like a good player taking 5 free throws. Which number of hits is the most likely? And does it happen in more than half of all series?",
      saw: "Four hits, with a chance of 0.41. All five go in with a chance of 0.33, and there's only one order for that. Four hits can come in five orders, because any of the five throws could be the miss. And even the most likely number fails more often than not.",
    },
    plan: [
      "Write down one order that gives the result, like hit, hit, miss.",
      "Multiply the chances along it, p for each success and 1 − p for each failure.",
      "Count how many orders there are: C(n,k), from the triangle or the shortcut.",
      "Multiply the two.",
      "For \"at least one,\" it's quicker to find the chance of none and subtract it from 1.",
    ],
    say: {
      ask: "Why do you get two heads in four flips more often than four heads?",
      points: ["All lists of four are equally likely, 16 of them", "Only one of them has four heads", "Six of them have two heads", "So two heads is six times as likely"],
      model: "Every list of four flips is as likely as every other one, one in sixteen. But only one list is all heads. Two heads could be the first and second flips, or the first and third, and so on, and there are six lists like that. So you get two heads six times as often as four, even though the coin doesn't prefer either one.",
    },
    step: "Why the middle wins",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE), order = (n: number, k: number, yes: string, no: string) => Array.from({ length: n }, (_, i) => (i < k ? yes : no)).join(", ");
      if (level === 1) {
        const n = r.pick([2, 3, 4, 5, 6]), k = r.int(0, n), c = ways(n, k), all = 2 ** n, value = (100 * c) / all;
        const [setup, one, ones, things, yes, no] = r.pick([[`${who} flips a fair coin ${n} times`, "head", "heads", "heads and tails", "heads", "tails"], [`A family has ${n} children, where girls and boys are assumed to be equally likely`, "girl", "girls", "girls and boys", "girl", "boy"], [`In a pinball machine, a ball hits ${n} pins and bounces left or right with equal chance at each one`, "bounce to the right", "bounces to the right", "bounces to the left and right", "right", "left"], [`${who} answers ${n} yes-or-no questions by guessing`, "right answer", "right answers", "right and wrong answers", "right", "wrong"]] as const), wanted = k === 0 ? `no ${ones} at all` : `exactly ${many(k, one, ones)}`;
        if (n === 2 && k !== 1) return null;
        if (r.chance(0.3) && k > 0 && k < n) return {
          question: `${setup}. Imagine writing down every possible list of ${things}. How many of those lists have ${wanted}?`,
          right: { value: c, why: `If you write out all ${all} lists of ${things}, ${c} of them have ${many(k, one, ones)}. It's also in the triangle, in the row for ${n}.` },
          wrong: [
            { value: all, why: `That's the number of all the lists. Only some of them have ${many(k, one, ones)}.`, mistake: "stopped-early", work: [`${Array(n).fill(2).join(" × ")} = ${all}`] },
            { value: n + 1, why: `That's how many different results there are, from 0 to ${n}. The question is how many lists lead to one of them.`, mistake: "all-results-equal", work: [`0 to ${n}: ${n + 1} results`] },
            ...(k === 2 ? [{ value: n * (n - 1), why: "You counted each pair of places twice, once in each order. Picking place 1 and then 3 gives the same list as picking 3 and then 1.", mistake: "stopped-early", work: [`${n} × ${n - 1} = ${n * (n - 1)}`] }] : [{ value: n * k, why: "You multiplied the two numbers. Count the choices of places instead, because each list is one of them.", mistake: "upside-down", work: [`${n} × ${k} = ${n * k}`] }]),
            { value: 1, why: "That's only one of the lists. There are others with the same number.", mistake: "counted-one-way", work: [order(n, k, yes, no)] },
          ],
          typed: { unit: "lists", hint: `Use Pascal's triangle. The row for ${n} starts with 1, ${n}.` },
          solution: [`Each list like this is one way to choose ${many(k, "place")} out of ${n}.`, `The row of the triangle for ${n} is ${Array.from({ length: n + 1 }, (_, i) => ways(n, i)).join(" ")}.`, `For ${many(k, one, ones)}, counting from 0, it says ${c}.`],
          sense: `If you add up all the numbers in that row, you get ${all}, which is the number of all the lists. So we haven't missed any.`,
          proof: () => { let count = 0; for (let list = 0; list < all; list++) if ([...list.toString(2)].filter((b) => b === "1").length === k) count++; return count; },
        };
        return {
          question: `${setup}. What is the chance of ${wanted}, in percent?`,
          right: { value, why: `${c === 1 ? "Only 1" : c} of the ${all} equally likely lists ${c === 1 ? "has" : "have"} ${wanted}, and ${c} / ${all} = ${num(c / all)}, or ${num(value)}%.` },
          wrong: [
            { value: 100 / (n + 1), why: `There are ${n + 1} possible results, from 0 to ${n}, but they aren't equally likely. It's the lists that are.`, mistake: "all-results-equal", work: [`1 / ${n + 1} = ${num(100 / (n + 1))}%`] },
            ...(c > 1 ? [{ value: 100 / all, why: `That's the chance of one particular order. There are ${c} orders with ${many(k, one, ones)}.`, mistake: "counted-one-way", work: [`1 / ${all} = ${num(100 / all)}%`] }] : []),
            { value: k === 0 ? 50 : (100 * k) / n, why: k === 0 ? `That's the chance for a single try. Here all ${n} of them have to go the other way.` : k * 2 === n ? "Half of them is the average, but that doesn't make the chance one half, because you often get other numbers too." : `You took ${k} out of ${n} tries. But the chance is a fraction of all the lists, not of the tries.`, mistake: k === 0 ? "stopped-early" : k * 2 === n ? "chance-is-promise" : "share-of-place", work: [k === 0 ? "One half, 50%" : `${k} / ${n} = ${num((100 * k) / n)}%`] },
            { value: c, why: `${c} is the number of lists. You still have to divide it by all ${all} of them.`, mistake: "stopped-early", work: [`${c} ${c === 1 ? "list" : "lists"}`] },
          ],
          typed: { unit: "%", hint: `How many lists of ${n} are there altogether? And how many of them have ${wanted}?` },
          solution: [`Each try can go 2 ways, so there are ${Array(n).fill(2).join(" × ")} = ${all} lists, all equally likely.`, `The row of the triangle for ${n} is ${Array.from({ length: n + 1 }, (_, i) => ways(n, i)).join(" ")}. For ${many(k, one, ones)}, counting from 0, it says ${c}.`, `${c} / ${all} = ${num(c / all)}, which is ${num(value)}%.`],
          sense: value > 30 ? "Even the most likely number is far from certain." : `About ${num(Math.round(value * 10))} in 1,000 series turn out like this.`,
          proof: () => 100 * byLists(n, 0.5, (h) => h === k),
        };
      }
      if (r.chance(0.2)) return twoDice(r, level === 3);
      /** What is tried, chance of a success in percent, word for one, for several, and for a failure. */
      const [tries, pct, one, ones, fail, fails, most] = r.pick([
        ["plants N seeds, and each one sprouts", r.pick([60, 70, 80, 90]), "sprouting seed", "sprouting seeds", "seed that fails", "seeds that fail", 5], ["takes N free throws and hits each one", r.pick([60, 70, 75, 80, 90]), "hit", "hits", "miss", "misses", 5],
        ["rolls a die N times. Each roll gives a six", 100 / 6, "six", "sixes", "other number", "other numbers", 5], ["draws a ball N times from a bag and puts it back each time. It's red", r.pick([20, 25, 30, 40]), "red ball", "red balls", "other ball", "other balls", 5],
        ["spends N days in the mountains. On each day, whatever the day before was like, it rains", r.pick([20, 30, 40]), "rainy day", "rainy days", "dry day", "dry days", 5], ["tries N old lamps, and each one works", r.pick([80, 90, 95]), "working lamp", "working lamps", "broken lamp", "broken lamps", 5],
      ] as const), n = r.int(2, most), p = pct / 100, q = 1 - p, die = one === "six", P = die ? "1/6" : num(p), Q = die ? "5/6" : num(q), setup = `${who} ${tries.replace("N", String(n))} with a chance of ${die ? "1/6" : `${num(pct)}%`}`;
      const power = (x: string, k: number) => (k === 0 ? "" : Array(k).fill(x).join(" × "));
      if (level === 2) {
        const k = r.int(1, n - 1), c = ways(n, k), single = p ** k * q ** (n - k), value = 100 * c * single, line = `${power(P, k)} × ${power(Q, n - k)}`;
        if (value < 1) return null;
        return {
          question: `${setup}. What is the chance of exactly ${many(k, one, ones)}, in percent?`,
          right: { value, why: `One order has the chance ${line} = ${num(single)}. There are ${c} orders like that, so it's ${c} × ${num(single)} = ${num(value / 100)}, or ${num(value)}%.` },
          wrong: [
            { value: 100 * single, why: `That's one order, with the ${k === 1 ? one : ones} first and then the rest. The ${k === 1 ? one : ones} can also come in other places, and there are ${c} ways in all.`, mistake: "counted-one-way", work: [`${line} = ${num(single)}`] },
            { value: 100 * c * p ** k, why: `You left out the ${n - k === 1 ? `chance of the ${fail}` : `${n - k} others`}. "Exactly ${k}" also means that the rest go the other way, with a chance of ${Q} each.`, mistake: "stopped-early", work: [`${c} × ${power(P, k)} = ${num(c * p ** k)}`] },
            { value: 100 / (n + 1), why: `You gave all ${n + 1} results, from 0 to ${n}, the same chance. Some of them come up much more often than others.`, mistake: "all-results-equal", work: [`1 / ${n + 1} = ${num(100 / (n + 1))}%`] },
            k === 1 ? { value: 100 * p, why: "That's the chance that one particular try works, whatever the others do.", mistake: "counted-one-way", work: [`${P} for one of them`] } : { value: 100 * k * p, why: "You added the chances. If you kept going, that would take you past 100%. When one thing and then another has to happen, you multiply.", mistake: "added-chances", work: [`${Array(k).fill(P).join(" + ")} = ${num(k * p)}`] },
          ].filter((w) => w.value < 100),
          typed: { unit: "%", hint: `Start with one case, where the ${k === 1 ? one : ones} come${k === 1 ? "s" : ""} first and then the rest. Then ask what other places are possible.` },
          solution: [`Take one order: ${order(n, k, die ? "six" : "yes", die ? "other" : "no")}. The tries don't affect each other, so the chances multiply.`, `${line} = ${num(single)}.`, `There are ${c} ways to choose which ${k} of the ${n} ${k === 1 ? "it is" : "they are"}, so there are ${c} orders like this, all with the same chance.`, `${c} × ${num(single)} = ${num(value / 100)}, which is ${num(value)}%.`],
          sense: `The average is ${n} × ${P} = ${num(n * p)}. ${Math.abs(k - n * p) < 0.75 ? `That's not far from ${k}, so ${k} should come up fairly often.` : `That's some way from ${k}, so ${k} comes up less often.`}`,
          proof: () => 100 * byLists(n, p, (h) => h === k),
        };
      }
      // From here on the event is the rarer side: the misses of a good player, the broken ones among good lamps.
      const flip = p > 0.5, hit = flip ? q : p, miss = 1 - hit, H = flip ? Q : P, M = flip ? P : Q, it = flip ? fail : one, them = flip ? fails : ones;
      if (n < 3) return null;
      const none = miss ** n, first = n * hit * none / miss;
      if (r.chance(0.55)) {
        const value = 100 * (1 - none);
        return {
          question: `${setup}. What is the chance of at least one ${it}, in percent?`,
          right: { value, why: `The opposite is easier. The chance of none at all is ${power(M, n)} = ${num(none)}, so the chance of at least one is 1 − ${num(none)} = ${num(1 - none)}.` },
          wrong: [
            { value: 100 * n * hit, why: `You added the chances of the ${n} tries. ${n * hit >= 1 ? "That gives 100% or more, but it can still fail every time." : "That counts the cases with two or more of them several times."}`, mistake: "added-chances", work: [`${Array(n).fill(H).join(" + ")} = ${num(n * hit)}`] },
            { value: 100 * first, why: "That's the chance of exactly one. Two or more are fine too.", mistake: "counted-one-way", work: [`${n} × ${H} × ${power(M, n - 1)} = ${num(first)}`] },
            { value: 100 * none, why: "That's the chance of none at all. Subtract it from 100%.", mistake: "stopped-early", work: [`${power(M, n)} = ${num(none)}`] },
            { value: 100 * hit ** n, why: `That's the chance of ${n} out of ${n}. At least one is much easier to get.`, mistake: "counted-one-way", work: [`${power(H, n)} = ${num(hit ** n)}`] },
          ],
          typed: { unit: "%", hint: "What's the opposite of \"at least one\"? Its chance is easier to find." },
          solution: [...(flip ? [`Each one is a ${it} with a chance of 1 − ${P} = ${H}.`] : []), `"At least one" could be one, two and so on. Its opposite is just a single case, which is none.`, `For none, every try has to go the other way, with a chance of ${M} each time: ${power(M, n)} = ${num(none)}.`, `In every other case there's at least one, so that's 1 − ${num(none)} = ${num(1 - none)}, or ${num(value)}%.`],
          sense: `It has to be more than the ${num(100 * hit)}% for a single try. But it never quite gets to 100%, however often you try.`,
          proof: () => 100 * byLists(n, hit, (h) => h > 0),
        };
      }
      const value = 100 * (1 - none - first);
      if (value < 2) return null;
      return {
        question: `${setup}. What is the chance of two or more ${them}, in percent?`,
        right: { value, why: `Subtract what doesn't count. The chance of none is ${num(none)}, and of exactly one it's ${n} × ${H} × ${power(M, n - 1)} = ${num(first)}. That leaves ${num(value / 100)}, or ${num(value)}%.` },
        wrong: [
          { value: 100 * (1 - none), why: "That's the chance of at least one. Exactly one doesn't count here, so subtract that too.", mistake: "stopped-early", work: [`1 − ${num(none)} = ${num(1 - none)}`] },
          { value: 100 * ways(n, 2) * hit * hit * miss ** (n - 2), why: "That's the chance of exactly two. Three or more count too.", mistake: "counted-one-way", work: [`${ways(n, 2)} × ${num(hit * hit * miss ** (n - 2))} = ${num(ways(n, 2) * hit * hit * miss ** (n - 2))}`] },
          { value: 100 * (1 - none - hit * miss ** (n - 1)), why: `For "exactly one" you took a single order. But the one can come in any of ${n} places.`, mistake: "counted-one-way", work: [`${H} × ${power(M, n - 1)} = ${num(hit * miss ** (n - 1))}`, `1 − ${num(none)} − ${num(hit * miss ** (n - 1))} = ${num(1 - none - hit * miss ** (n - 1))}`] },
          { value: 100 * hit * hit, why: `That's the chance for two particular tries that you pick beforehand. With ${n} tries there are more ways to get two.`, mistake: "counted-one-way", work: [`${H} × ${H} = ${num(hit * hit)}`] },
        ],
        typed: { unit: "%", hint: "Which numbers don't count? Find their chances and subtract them from 1." },
        solution: [`${flip ? `Each one is a ${it} with a chance of 1 − ${P} = ${H}. ` : ""}"Two or more" is everything except none and exactly one.`, `None: ${power(M, n)} = ${num(none)}.`, `Exactly one, in any of ${n} places: ${n} × ${H} × ${power(M, n - 1)} = ${num(first)}.`, `What's left is 1 − ${num(none, 4)} − ${num(first, 4)} = ${num(value / 100)}, or ${num(value)}%.`],
        sense: "When \"or more\" covers a lot of cases, look at the few that don't count instead.",
        proof: () => 100 * byLists(n, hit, (h) => h > 1),
      };
    },
  },
  {
    id: "random-walk", name: "A random walk goes with the square root",
    spot: "Something takes many random steps, back and forth or in any direction. It could be a walker, a molecule, or a sum of small errors. The question is how far it gets, or how long that takes.",
    teach: [
      "Ten friends are pulling a sled across the ice, and each one pulls in a random direction. The sled won't get ten times the pull of one person, because they work against each other. But it won't get zero either, because they almost never cancel completely. The answer is in between, at the square root of ten, or about three times.",
      "To see why, look at the square of the distance. Say you're 5 steps away. Your next step takes you to 6 or to 4, and the squares of those are 36 and 16. Their average is 26, one more than 25. Try it from any other place, and you'll find that a step always adds exactly one to the average square.",
      "So after N steps the average square is N, and the typical distance is √N. If each step has length s, it's s √N.",
      "You can also read it backward to get the time. Getting 10 times as far takes 100 times as many steps. That's why a smell creeps so slowly through still air, even though each molecule flies about as fast as a jet.",
    ],
    see: {
      demo: { widget: "walk" },
      guess: "Take 100 steps and read off the typical distance, which is also shown by the dotted ring. How many steps will it take to double that number? Guess before you keep pressing.",
      saw: "It's 10 after 100 steps, and it only gets to 20 after 400. So twice as far takes four times as many steps. Your own walker may be well inside or outside the ring, because the ring only shows what's typical.",
    },
    plan: [
      "Find the number of steps N and the length s of one step.",
      "The typical distance is s √N.",
      "If you're asked for the number of steps, divide the distance by s and square the result.",
      "To compare two walks, remember that k times as far takes k × k times as long.",
      "If two random things come together, add their squares, not their sizes.",
    ],
    say: {
      ask: "On average a random walker is at zero. So why isn't the walker at the start?",
      points: ["Zero is the average of places to the left and right", "They cancel in the average, but not for one walker", "The square of the distance doesn't cancel", "It grows by one with each step"],
      model: "The average is zero because as many walkers end up on the left as on the right, and they cancel when you add them up. That doesn't mean any one of them is at the start. If I want to know how far away they are, no matter which side they're on, I need something that can't cancel, and the square of the distance can't. It grows by one with each step, so the typical distance is the square root of the number of steps.",
    },
    step: "A walk decided by a coin",
    make: (r, level): Made | null => {
      /** The average of the squared distance, added up step after step over all places. */
      const typical = (N: number, s: number) => { if (N <= 100) return 2 * spread(N, 0.5) * s; let square = 0; for (let i = 0; i < Math.min(N, 1e6); i++) square += s * s; return Math.sqrt(square * (N > 1e6 ? N / 1e6 : 1)); };
      const WALKS = [["A child flips a coin before each step along a line, and goes right for heads and left for tails", [0.5, 0.6], "m", 400], ["A robot mower on a wide meadow drives in straight steps and turns in a random direction after each one", [2, 3], "m", 400], ["A grain of pollen in water gets knocked around at random, hop after hop", [0.2, 0.5, 2], "thousandths of a millimeter", 10000], ["A lost ant walks in straight steps and turns in a random direction after each one", [5, 8, 10], "cm", 900], ["A speck of smoke is filmed through a microscope. It hops in a random direction from each picture to the next", [0.5, 1.5, 2], "thousandths of a millimeter", 10000]] as const;
      if (level === 1) {
        const [story, lengths, unit, most] = r.pick(WALKS), s = r.pick(lengths), root = r.pick([5, 6, 7, 8, 9, 10, 12, 15, 20, 30, 40, 50, 100]), N = root * root, d = round(s * root, 6);
        if (N > most || (d === 1 && unit.startsWith("thousandths"))) return null;
        if (r.chance(0.6)) return {
          question: `${story}. Each step is ${num(s)} ${unit} long. How far from the start is it typically after ${num(N)} steps?`,
          right: { value: d, why: `The typical distance is s √N: ${num(s)} × √${num(N)} = ${num(s)} × ${root} = ${num(d)} ${unit}.` },
          wrong: [
            { value: s * N, why: "That would be right if every step went the same way. But they go in random directions, and mostly undo each other.", mistake: "grows-evenly", work: [`${num(N)} × ${num(s)} = ${num(s * N)}`] },
            { value: root, why: `√${num(N)} = ${root} is the distance in steps. Each step is ${num(s)} ${unit} long.`, mistake: "stopped-early", work: [`√${num(N)} = ${root}`] },
            { value: (s * N) / 2, why: "You assumed that half of the steps are wasted. It's a lot more than that, because the distance only goes with the square root.", mistake: "grows-evenly", work: [`${num(N)} / 2 × ${num(s)} = ${num((s * N) / 2)}`] },
            { value: d / 2, why: "The ½ is for the number of heads. The walker's distance is √N steps, without the half.", mistake: "walk-for-count", work: [`½ × ${root} × ${num(s)} = ${num(d / 2)}`] },
          ],
          typed: { unit, hint: "The typical distance is the length of a step times the square root of the number of steps." },
          solution: ["Each step adds the same amount to the average square of the distance.", `So after ${num(N)} steps, the typical distance is √${num(N)} = ${root} steps.`, `Each step is ${num(s)} ${unit}, so that's ${root} × ${num(s)} = ${num(d)} ${unit}.`],
          sense: `The whole path is ${num(s * N)} ${unit} long, but most of it got undone again.`,
          proof: () => typical(N, s),
        };
        return {
          question: `${story}. Each step is ${num(s)} ${unit} long. After how many steps is it typically ${num(d)} ${unit} from the start?`,
          right: { value: N, why: `The distance ${num(d)} ${unit} is ${root} steps long. √N = ${root} means N = ${root} × ${root} = ${num(N)}.` },
          wrong: [
            { value: root, why: `That would be enough steps if they all went the same way. For a random walk you need the square of that.`, mistake: "grows-evenly", work: [`${num(d)} / ${num(s)} = ${root}`] },
            { value: 2 * root, why: `The square of ${root} is ${root} × ${root}, not 2 × ${root}. A random walk costs you a lot more than twice the steps.`, mistake: "grows-evenly", work: [`2 × ${root} = ${2 * root}`] },
            { value: d * d, why: "You squared the distance before turning it into steps.", mistake: "stopped-early", work: [`${num(d)}² = ${num(d * d)}`] },
          ],
          typed: { unit: "steps", hint: "How many steps long is that distance? The typical distance in steps is √N." },
          solution: [`Turn the distance into steps: ${num(d)} / ${num(s)} = ${root}.`, `The typical distance after N steps is √N, so we need √N = ${root}.`, `N = ${root} × ${root} = ${num(N)} steps.`],
          sense: `In a straight line it would only take ${root} steps.`,
          proof: () => { let square = 0, n = 0; while (square < d * d * (1 - 1e-9)) { square += s * s; n++; } return n; },
        };
      }
      if (level === 2) {
        const k = r.pick([2, 3, 4, 5, 6, 10]), [story, t, unit, d, long] = r.pick([["A smell drifts through still air, just by the random flight of its molecules", r.pick([10, 20, 30]), "minutes", r.pick([10, 15, 20]), "cm"], ["A grain of dust in water is watched under a microscope", r.pick([1, 2, 5]), "minutes", r.pick([4, 5, 6, 8]), "thousandths of a millimeter"], ["Ink spreads in perfectly still water", r.pick([1, 2, 3]), "hours", r.pick([2, 3, 4]), "mm"], ["A sleepwalker takes steps in random directions on a wide field", r.pick([2, 5, 10]), "minutes", r.pick([10, 12, 15]), "m"], ["An atom wanders at random through a hot metal", r.pick([1, 2, 4]), "hours", r.pick([0.2, 0.3, 0.5]), "mm"]] as const), later = t * k * k, far = round(d * k, 6), said = `After ${num(t)} ${t === 1 ? unit.slice(0, -1) : unit} the typical distance from the start is ${num(d)} ${long}.`;
        if (r.chance(0.5)) return {
          question: `${story}. ${said} After how many ${unit} is it ${num(far)} ${long}?`,
          right: { value: later, why: `${num(far)} is ${times(k)} as far as ${num(d)}. The distance goes with the square root of the time, so it takes ${k} × ${k} = ${k * k} times as long: ${num(later)} ${unit}.` },
          wrong: [
            { value: t * k, why: `You let the distance grow in step with the time. A random walk undoes a lot of its own work, so getting ${times(k)} as far takes ${k * k} times as long.`, mistake: "grows-evenly", work: [`${k} × ${num(t)} = ${num(t * k)} ${unit}`] },
            { value: k * k, why: `${k * k} is how many times as long it takes. You still have to multiply it by the ${num(t)} ${t === 1 ? unit.slice(0, -1) : unit}.`, mistake: "stopped-early", work: [`${k} × ${k} = ${k * k}`] },
            { value: t * Math.sqrt(k), why: "You took the square root where you need the square. The distance goes with the square root of the time, so the time goes with the square of the distance.", mistake: "upside-down", work: [`√${k} × ${num(t)} = ${num(t * Math.sqrt(k))} ${unit}`] },
          ],
          typed: { unit, hint: "How many times as far is that? The typical distance goes with the square root of the number of steps, and so of the time." },
          solution: [`Compare the distances: ${num(far)} / ${num(d)} = ${k}.`, "More time means more steps, and the typical distance goes with their square root.", `So getting ${times(k)} as far takes ${k} × ${k} = ${k * k} times as long.`, `${k * k} × ${num(t)} = ${num(later)} ${unit}.`],
          sense: "Random motion is fast over tiny distances and hopeless over long ones. That's why your blood has to carry the oxygen, and why you stir your coffee.",
          proof: () => { let square = 0, clock = 0; const dt = t / 100; while (square < far * far * (1 - 1e-9)) { square += (d * d) / 100; clock += dt; } return clock; },
        };
        return {
          question: `${story}. ${said} What is it after ${num(later)} ${unit}?`,
          right: { value: far, why: `The time is ${num(later)} / ${num(t)} = ${k * k} times as long. The distance goes with the square root, √${k * k} = ${k}, so it's ${k} × ${num(d)} = ${num(far)} ${long}.` },
          wrong: [
            { value: d * k * k, why: `You let the distance grow in step with the time. Random steps mostly undo each other, so only the square root counts.`, mistake: "grows-evenly", work: [`${k * k} × ${num(d)} = ${num(d * k * k)} ${long}`] },
            { value: k, why: `${k} is how many times as far it is. You still have to multiply it by the ${num(d)} ${long}.`, mistake: "stopped-early", work: [`√${k * k} = ${k}`] },
            { value: (d * k * k) / 2, why: `You took half of ${k * k}. The square root of ${k * k} is ${k}.`, mistake: "grows-evenly", work: [`${k * k} / 2 × ${num(d)} = ${num((d * k * k) / 2)} ${long}`] },
          ],
          typed: { unit: long, hint: "How many times as long is it? The typical distance goes with the square root of that." },
          solution: [`Compare the times: ${num(later)} / ${num(t)} = ${k * k}.`, `The typical distance of a random walk goes with the square root of the number of steps, and so with the square root of the time.`, `√${k * k} = ${k}, so ${k} × ${num(d)} = ${num(far)} ${long}.`],
          sense: `So ${k * k} times as long only gets you ${times(k)} as far.`,
          proof: () => { let square = 0; for (let i = 0; i < k * k * 100; i++) square += (d * d) / 100; return Math.sqrt(square); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [thing, where, free, speed] = r.pick([["A nitrogen molecule", "in still air", 70, 480], ["A molecule of a perfume", "in still air", 50, 200], ["A helium atom", "in a balloon", 180, 1300], ["A molecule of carbon dioxide", "in still air", 45, 380]] as const), t = r.pick([0.25, 1, 4, 9, 16, 25, 60, 100]), N = (speed * t) / (free * 1e-9), d = Math.sqrt(N) * free * 1e-6;
        const per = speed / (free * 1e-9);
        return {
          question: `${thing} ${where} flies at about ${num(speed)} m/s, but about every ${free} billionths of a meter it hits another one and goes off in a random direction. How far from the start is it typically after ${num(t)} ${t === 1 ? "second" : "seconds"}, in millimeters?`,
          right: { value: d, why: `In that time it takes N = ${num(speed * t)} / (${free} × 10⁻⁹) = ${num(N)} steps. The typical distance is s √N = ${free} × 10⁻⁹ × ${num(Math.sqrt(N))} = ${num(d / 1000)} m, or ${num(d)} mm.` },
          wrong: [
            { value: speed * t * 1000, why: "That's the length of the whole zigzag. The collisions send it back and forth, so it gets away from the start much more slowly.", mistake: "grows-evenly", work: [`${num(speed)} × ${num(t)} = ${num(speed * t)} m = ${num(speed * t * 1000)} mm`] },
            { value: Math.sqrt(per) * free * 1e-6 * t, why: `You found the distance for one second and multiplied it by ${num(t)}. But the steps from all the seconds have to go under the square root together.`, mistake: "grows-evenly", work: [`${num(Math.sqrt(per) * free * 1e-6)} mm in 1 second`, `× ${num(t)} = ${num(Math.sqrt(per) * free * 1e-6 * t)} mm`] },
            { value: Math.sqrt(N), why: "That's the distance in steps, and each step is only a tiny part of a millimeter long.", mistake: "stopped-early", work: [`√N = ${num(Math.sqrt(N))}`] },
            { value: d / 2, why: "The ½ is for the number of heads in coin flips. The distance of a walk is s √N.", mistake: "walk-for-count", work: [`½ × ${num(d)} = ${num(d / 2)} mm`] },
          ],
          typed: { unit: "mm", hint: "How many steps does it take in that time? Divide the length of the whole path by the length of one step. Then use s √N." },
          solution: [`Its whole path is ${num(speed)} × ${num(t)} = ${num(speed * t)} m long.`, `Each step is ${free} × 10⁻⁹ m, so it takes ${num(speed * t)} / (${free} × 10⁻⁹) = ${num(N)} steps.`, `√N = ${num(Math.sqrt(N))}.`, `The typical distance is ${free} × 10⁻⁹ × ${num(Math.sqrt(N))} = ${num(d / 1000)} m, which is ${num(d)} mm.`],
          sense: `It flew ${num(speed * t)} m and is typically only ${d > 10 ? `${num(d / 10, 2)} centimeters` : `${num(d, 2)} millimeters`} from the start. Smells cross a room much faster than that, but only because the air moves.`,
          // The exact spread of 100 coin flips, scaled up: the square grows evenly with the number of steps.
          proof: () => 2 * spread(100, 0.5) * free * 1e-6 * Math.sqrt((speed * t) / (free * 1e-9) / 100),
        };
      }
      if (kind === 1) {
        const [story, end, unit, part, sizes, most] = r.pick([["A surveyor lays a rod N times, end to end, to measure a road. Each time it's off by about @ mm, randomly too far or too short", "How far off is the whole length, typically?", "mm", "rod", [0.5, 1, 2], 20], ["A row of N tiles is laid. Each tile is off by about @ mm, randomly too wide or too narrow", "How far off is the length of the row, typically?", "mm", "tile", [0.2, 0.5], 12], ["A cashier rounds N prices. Each rounding is off by about @ cents, randomly up or down", "How far off is the total, typically?", "cents", "rounding", [2, 3], 20], ["A baker measures N spoons of flour into a bowl. Each spoon is off by about @ grams, randomly too much or too little", "How far off is the total, typically?", "grams", "spoon", [0.5, 2, 3], 7]] as const), e = r.pick(sizes), root = r.pick([5, 6, 7, 8, 9, 10, 12, 20].filter((n) => n <= most)), N = root * root, total = round(e * root, 6);
        return {
          question: `${story.replace("N", num(N)).replace("@", num(e))}. ${end}`,
          right: { value: total, why: `The errors go up and down at random, like the steps of a walk. So together they come to ${num(e)} × √${num(N)} = ${num(e)} × ${root} = ${num(total)} ${unit}.` },
          wrong: [
            { value: e * N, why: "You added them as if they all went the same way. That would only be right if the same mistake happened every time.", mistake: "grows-evenly", work: [`${num(N)} × ${num(e)} = ${num(e * N)} ${unit}`] },
            { value: 0, why: "Too much and too little cancel on average, but not in a single case. There's nearly always something left over, and it grows as √N.", mistake: "evens-out", work: ["As many up as down, so 0"] },
            { value: e, why: `That's the error of a single ${part}. With ${num(N)} of them, more builds up.`, mistake: "stopped-early" },
            { value: e / root, why: "You divided by the square root. That tells you how far off their average is. The sum gets worse, not better.", mistake: "share-or-count", work: [`${num(e)} / ${root} = ${num(e / root)} ${unit}`] },
          ],
          typed: { unit, hint: "Each error is a step to one side or the other. How far does a walk like that get?" },
          solution: ["Each error is a small random step to one side or the other.", `${num(N)} steps like that are a random walk, so together they come to about √${num(N)} = ${root} steps.`, `${root} × ${num(e)} = ${num(total)} ${unit}.`],
          sense: `If the error always went the same way, it would come to ${num(e * N)} ${unit}. So a steady error is far worse than a random one.`,
          proof: () => typical(N, e),
        };
      }
      const a = r.pick([3, 5, 6, 8, 9, 12, 20]), [A, B, c] = r.pick([[a, a, a * Math.SQRT2], [3 * a, 4 * a, 5 * a], [5 * a, 12 * a, 13 * a], [6 * a, 8 * a, 10 * a]] as const), [one, two] = r.some(PEOPLE, 2), N1 = A * A, N2 = B * B;
      if (N2 > 4000 || N1 < 25) return null;
      return {
        question: `${one} and ${two} start at the same lamppost. They each walk at random with steps of 1 m, without paying attention to each other. ${one} takes ${num(N1)} steps and ${two} takes ${num(N2)}. How far apart are they then, typically?`,
        right: { value: c, why: `Seen from ${one}, ${two} has taken ${num(N1)} + ${num(N2)} = ${num(N1 + N2)} random steps. The square root of that is ${num(c)}, so they're ${num(c)} m apart.` },
        wrong: [
          { value: A + B, why: `You added the two typical distances, ${num(A)} and ${num(B)}. That would only be right if they always went in opposite directions.`, mistake: "grows-evenly", work: [`√${num(N1)} + √${num(N2)} = ${num(A)} + ${num(B)} = ${num(A + B)} m`] },
          { value: A === B ? 0 : B - A, why: "You subtracted one distance from the other. That would only be right if they both went the same way.", mistake: "evens-out", work: [`${num(B)} − ${num(A)} = ${num(B - A)} m`] },
          { value: B, why: `That's how far ${two} is from the lamppost. But ${one} didn't stay there.`, mistake: "stopped-early", work: [`√${num(N2)} = ${num(B)} m`] },
        ],
        typed: { unit: "m", hint: "Imagine standing next to one of them and watching the other. How many random steps are there between you?" },
        solution: [`In your head, undo ${one}'s steps one by one. That takes you from ${one} back to the lamppost, and from there ${two}'s steps take you on.`, `So a single random walk leads from ${one} to ${two}, with ${num(N1)} + ${num(N2)} = ${num(N1 + N2)} steps.`, `Its typical distance is √${num(N1 + N2)} = ${num(c)} m.`],
        sense: `It's more than either distance alone, ${num(A)} and ${num(B)} m, but less than their sum. The squares add up, as in the Pythagorean theorem.`,
        proof: () => { let square = 0; for (let i = 0; i < N1; i++) square += 1; for (let i = 0; i < N2; i++) square += 1; return Math.sqrt(square); },
      };
    },
  },
  {
    id: "typical-miss", name: "How far off is normal?",
    spot: "You try something N times and count the heads, hits or sixes. You know what to expect on average, and the question is how far from that a typical result is.",
    teach: [
      "A cook is serving 400 guests, and each guest has a 50% chance of wanting soup. So she expects 200 orders for soup. Should 207 surprise her? What about 240? To answer that, she needs to know how far off is normal.",
      "Each guest is like a coin flip. You get one more than expected here and one fewer there, and most of it cancels. What's left over grows with the square root of the number of guests, as in a random walk. For fifty-fifty choices the typical miss is ½√N, so for 400 it's ½ × 20 = 10. That means 207 is nothing special, but 240 is four typical misses away, so there's almost certainly a reason.",
      "If the choice is lopsided, less is left to chance. When 9 in 10 want soup, most guests are no surprise. The rule for every case is √(N p q), where p is the chance of a yes and q is the chance of a no. For 400 guests and p = 0.9 that's √36 = 6.",
      "About two results in three are within one typical miss of the middle, and about 95 in a hundred are within two.",
    ],
    see: {
      demo: { plot: "tosses" },
      guess: "Set 60 tries. With a chance of 0.5, the count varies around 30. With 0.8 it varies around 48, which is a bigger number. Which of the two varies more? Compare the \"Typical miss\" readout and the width of the hill.",
      saw: "The coin varies more, by 3.9 compared with 3.1. The hill for 0.8 is farther to the right, but it's narrower. A chance near 1 leaves less room for luck.",
    },
    plan: [
      "Write down N, p, and q = 1 − p.",
      "The number you expect is N × p. That's the middle, not the miss.",
      "Multiply N × p × q, and then take the square root. For p = ½ that's ½√N.",
      "Compare your result with that. One typical miss is ordinary, more than two is rare, and five is almost never luck.",
    ],
    say: {
      ask: "I flipped 100 coins and got 56 heads. Are my coins bent?",
      points: ["You expect 50, so you're off by 6", "The typical miss for 100 flips is 5", "So being off by 6 is quite ordinary", "Only something like 15 or more would be suspicious"],
      model: "There's no sign of that. In 100 flips you expect 50 heads, and the typical miss is half the square root of 100, which is 5. You were off by 6, which is hardly more than that. About one series in four is off by that much or more. If you'd gotten 70 heads, that would be four typical misses, and I'd take a good look at the coins.",
    },
    step: "How far off, when the chances are not equal?",
    make: (r, level): Made | null => {
      if (level === 1) {
        const root = r.pick([4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 20, 25, 30, 40, 50, 60, 80, 100]), N = root * root, half = N / 2, miss = root / 2;
        const [setup, what, most] = r.pick([["You flip N fair coins", "heads", 10000], ["In a hospital N children are born in a year, and girls and boys are assumed to be equally likely", "girls", 6400], ["A tiny box holds N molecules of gas, and each is as likely to be in the left half as in the right", "molecules in the left half", 10000], ["N people choose at random between two identical doors", "people at the left door", 3600], ["A student guesses every answer on a test with N yes-or-no questions", "right answers", 256]] as const);
        if (N > most || (N % 2 && !setup.includes("coins")) || (setup.includes("hospital") && N < 400)) return null;
        return {
          question: `${setup.replace("N", num(N))}. The average is ${num(half)} ${what}. How far above or below that is a typical result?`,
          right: { value: miss, why: `For a fifty-fifty chance the typical miss is ½√N, so it's ½ × √${num(N)} = ½ × ${root} = ${num(miss)}.` },
          wrong: [
            { value: root, why: `√${num(N)} = ${root} is typically how far one side is ahead of the other. The number itself is off by half of that.`, mistake: "walk-for-count", work: [`√${num(N)} = ${root}`] },
            { value: N / 4, why: `${num(N / 4)} is the average squared miss, N × ½ × ½. You still have to take the square root.`, mistake: "stopped-early", work: [`${num(N)} × ½ × ½ = ${num(N / 4)}`] },
            { value: half, why: "That's the average itself. The question is how far a result is from it.", mistake: "stopped-early", work: [`${num(N)} / 2 = ${num(half)}`] },
            { value: 0, why: "The average isn't a promise. You only get exactly the average now and then.", mistake: "chance-is-promise", work: ["Half of them, as expected"] },
          ],
          typed: { unit: what, hint: "Use ½√N." },
          solution: [`Each one is like a fair coin flip, so we can use the rule for fifty-fifty: ½√N.`, `√${num(N)} = ${root}, and half of that is ${num(miss)}.`],
          sense: `So anything from ${num(half - miss)} to ${num(half + miss)} is perfectly ordinary.`,
          proof: () => missOf(N, 0.5),
        };
      }
      /** Number of tries, chance of a success, and that chance as it is said. All give a round typical miss. */
      const CASES = [[180, 1 / 6, "1/6"], [720, 1 / 6, "1/6"], [1620, 1 / 6, "1/6"], [100, 0.9, "90%"], [400, 0.9, "90%"], [900, 0.9, "90%"], [1600, 0.9, "90%"], [100, 0.1, "10%"], [400, 0.1, "10%"], [900, 0.1, "10%"], [2500, 0.1, "10%"], [100, 0.2, "20%"], [400, 0.2, "20%"], [625, 0.2, "20%"], [900, 0.2, "20%"], [100, 0.8, "80%"], [225, 0.8, "80%"], [625, 0.8, "80%"], [900, 0.8, "80%"], [1600, 0.8, "80%"], [192, 0.25, "25%"], [300, 0.25, "25%"], [1200, 0.25, "25%"], [192, 0.75, "75%"], [1200, 0.75, "75%"], [2100, 0.3, "30%"], [2100, 0.7, "70%"], [600, 0.4, "40%"], [600, 0.6, "60%"], [2400, 0.6, "60%"], [10000, 0.02, "2%"], [2500, 0.02, "2%"]] as const;
      const [N, p, said] = r.pick(CASES), q = 1 - p, square = N * p * q, miss = Math.sqrt(square), e = N * p, die = said === "1/6";
      const stories = die ? [[`A die is rolled ${num(N)} times`, "sixes"], [`${num(N)} players each roll one die`, "sixes"]] : p >= 0.6 ? [[`A basketball player makes ${said} of all free throws, and takes ${num(N)} of them in a year of training`, "hits"], [`A seed sprouts with a chance of ${said}, and ${num(N)} are planted`, "seedlings"], [`A medicine cures with a chance of ${said}, and ${num(N)} people take it`, "cures"], [`A battery lasts a year with a chance of ${said}, and ${num(N)} are sold`, "long-lived batteries"]] : p <= 0.02 ? [[`A light bulb is faulty with a chance of ${said}, and ${num(N)} are made in a day`, "faulty bulbs"], [`A letter gets lost with a chance of ${said}, and ${num(N)} are mailed`, "lost letters"]] : [[`A visitor to a store buys something with a chance of ${said}, and ${num(N)} come in during a week`, "buyers"], [`A certain kind of atom falls apart within a day with a chance of ${said}, and ${num(N)} of them are watched`, "atoms that fall apart"], [`A shot from far away goes in with a chance of ${said}, and a player takes ${num(N)} of them in a year of training`, "hits"]];
      const [setup, what] = r.pick(stories), P = die ? "1/6" : num(p), Q = die ? "5/6" : num(q), line = `√(${num(N)} × ${P} × ${Q})`;
      if (level === 2) return {
        question: `${setup}. On average that gives ${num(e)} ${what}. How far above or below ${num(e)} is a typical result?`,
        right: { value: miss, why: `Here p = ${P} and q = ${Q}, so the typical miss is ${line} = √${num(square)} = ${num(miss)}.` },
        wrong: [
          { value: Math.sqrt(N) / 2, why: `½√N is the rule for a chance of one half. Here the chance is ${said}, which leaves less to luck.`, mistake: "fair-rule-for-all", work: [`½ × √${num(N)} = ${num(Math.sqrt(N) / 2)}`] },
          { value: square, why: `${num(square)} is the average squared miss. Take the square root.`, mistake: "stopped-early", work: [`${num(N)} × ${P} × ${Q} = ${num(square)}`] },
          { value: Math.sqrt(N), why: "That's how far a walk with full steps gets, which is heads minus tails for a fair coin. Here you need the miss of a count, and the chance isn't one half.", mistake: "walk-for-count", work: [`√${num(N)} = ${num(Math.sqrt(N))}`] },
        ],
        typed: { unit: what, hint: `Here p = ${P}, so q = ${Q}. Use √(N p q).` },
        solution: [`Write down the chances: p = ${P} for a success and q = 1 − ${P} = ${Q} for a failure.`, `One try has an average squared miss of p q. For ${num(N)} tries they add up: ${num(N)} × ${P} × ${Q} = ${num(square)}.`, `The typical miss is the square root of that, ${num(miss)}.`],
        sense: `So it wouldn't surprise anyone to see ${num(e - miss)} or ${num(e + miss)} ${what}.`,
        proof: () => missOf(N, p),
      };
      if (r.chance(0.5)) {
        const z = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5, 6]), up = r.chance(0.5), got = up ? e + z * miss : e - z * miss, off = z * miss;
        if (Math.abs(got - Math.round(got)) > 1e-6 || got < 0 || got > N) return null;
        return {
          question: `${setup}. In the end there were ${num(Math.round(got))} ${what}. How many typical misses away from the average is that?`,
          right: { value: z, why: `The average is ${num(e)}, so this is off by ${num(off)}. The typical miss is ${line} = ${num(miss)}, and ${num(off)} / ${num(miss)} = ${num(z)}.` },
          wrong: [
            { value: off, why: `That's how far off it is as a plain number. Compare it with the typical miss, ${num(miss)}.`, mistake: "stopped-early", work: [`${num(Math.round(Math.max(got, e)))} − ${num(Math.min(got, e))} = ${num(off)}`] },
            { value: off / (Math.sqrt(N) / 2), why: `You compared it with ½√N. That's for fifty-fifty, and here the chance is ${said}.`, mistake: "fair-rule-for-all", work: [`½ × √${num(N)} = ${num(Math.sqrt(N) / 2)}`, `${num(off)} / ${num(Math.sqrt(N) / 2)} = ${num(off / (Math.sqrt(N) / 2))}`] },
            { value: off / square, why: "You divided by N p q, which is the square of the typical miss. Take the square root first.", mistake: "stopped-early", work: [`${num(off)} / ${num(square)} = ${num(off / square)}`] },
            { value: miss / off, why: "You divided the wrong way around. A result that's farther off has to give a larger number.", mistake: "upside-down", work: [`${num(miss)} / ${num(off)} = ${num(miss / off)}`] },
          ],
          typed: { unit: "typical misses", hint: "You need three numbers: the average, how far off the result is, and how far off is normal." },
          solution: [`The average is ${num(N)} × ${P} = ${num(e)}.`, `The result is off by ${num(off)}.`, `The typical miss is ${line} = √${num(square)} = ${num(miss)}.`, `${num(off)} / ${num(miss)} = ${num(z)}.`],
          sense: z <= 1 ? "That's perfectly ordinary, so there's no need to look for a reason." : z <= 2 ? "That's a bit more than usual, but nothing special. About 95 in a hundred results are within two typical misses." : z <= 3 ? `That's rare. Luck only takes you that far or farther about once in ${z === 3 ? 370 : 80} tries, so it's worth a second look.` : "Luck almost never does that. There's probably something besides chance at work.",
          proof: () => Math.abs(got - e) / missOf(N, p),
        };
      }
      const upper = r.chance(0.5), value = upper ? e + 2 * miss : e - 2 * miss;
      if (value < 1) return null;
      return {
        question: `${setup}. About 95 out of 100 series like this end up within two typical misses of the average. What is the ${upper ? "largest" : "smallest"} number of ${what} in that range?`,
        right: { value, why: `The average is ${num(e)} and the typical miss is ${line} = ${num(miss)}. Going two of them ${upper ? "above" : "below"} the average gives ${num(e)} ${upper ? "+" : "−"} ${num(2 * miss)} = ${num(value)}.` },
        wrong: [
          { value: upper ? e + miss : e - miss, why: "That's one typical miss away. Only about two results in three are within that.", mistake: "stopped-early", work: [`${num(e)} ${upper ? "+" : "−"} ${num(miss)} = ${num(upper ? e + miss : e - miss)}`] },
          { value: upper ? e + Math.sqrt(N) : e - Math.sqrt(N), why: `You used ½√N for the typical miss. That's for a chance of one half.`, mistake: "fair-rule-for-all", work: [`2 × ½ × √${num(N)} = ${num(Math.sqrt(N))}`, `${num(e)} ${upper ? "+" : "−"} ${num(Math.sqrt(N))} = ${num(upper ? e + Math.sqrt(N) : e - Math.sqrt(N))}`] },
          { value: upper ? e + 2 * square : e - 2 * square, why: "N p q is the square of the typical miss. You still have to take the square root.", mistake: "stopped-early", work: [`2 × ${num(square)} = ${num(2 * square)}`, `${num(e)} ${upper ? "+" : "−"} ${num(2 * square)} = ${num(upper ? e + 2 * square : e - 2 * square)}`] },
          { value: 2 * miss, why: `That's how far the range reaches on each side. You still have to start from the average, ${num(e)}.`, mistake: "stopped-early", work: [`2 × ${num(miss)} = ${num(2 * miss)}`] },
        ].filter((w) => w.value > 0 && w.value <= N),
        typed: { unit: what, hint: "Find the average and the typical miss first. Then go two typical misses from the average." },
        solution: [`The average is ${num(N)} × ${P} = ${num(e)}.`, `The typical miss is ${line} = √${num(square)} = ${num(miss)}.`, `Two typical misses are ${num(2 * miss)}, so the range goes from ${num(e - 2 * miss)} to ${num(e + 2 * miss)}.`, `The ${upper ? "largest" : "smallest"} number in it is ${num(value)}.`],
        sense: `If you got ${num((upper && e + 5 * miss <= N) || e < 5 * miss ? e + 5 * miss : e - 5 * miss)}, which is five typical misses away, you should look for a reason.`,
        proof: () => e + (upper ? 2 : -2) * missOf(N, p),
      };
    },
  },
  {
    id: "many-tries", name: "Many tries make it certain",
    spot: "You get a fraction or a percentage from many tries: a poll, a measured chance, the pressure of a gas. The question is how accurate it is, how many tries you need, or whether a difference is real.",
    teach: [
      "Say you want to know what fraction of the peas in a big sack are green. You take out 100 and count 50 green ones. Your friend takes out 10,000 and counts 5,000. You both say 50%, but whose number would you trust?",
      "Your count is typically off by about 5 peas, which is 5 in 100, or 5%. Your friend's count is typically off by 50 peas, ten times as many. But 50 in 10,000 is only 0.5%. The miss is ten times as big, but there are a hundred times as many peas, so the fraction is ten times as accurate.",
      "In general, near fifty-fifty, the count is off by ½√N and the fraction by 1 / (2√N). To cut the error of the fraction in half, you need four times as many tries, and to make it ten times smaller, you need a hundred times as many.",
      "Now go all the way to the air around you. With 10²² molecules, the pressure is off by about one part in 100 billion, and nobody can feel that. Pure chance gives you something that's steady as a rock.",
    ],
    see: {
      demo: { plot: "tossshare" },
      guess: "With 100 flips, the fraction is typically off by 5%. You want to get that down to 2.5%, half as much. Do you need 200 flips, or more? Guess first, then move the slider and watch the second readout.",
      saw: "It takes 400 flips. At 200 you're still off by about 3.5%. Look at the first readout too: while the fraction gets better, the number of heads is off by more, 10 instead of 5.",
    },
    plan: [
      "Is it about a count or a fraction? The count is off by √(N p q), and the fraction by √(p q / N).",
      "Near fifty-fifty, the fraction is off by 1 / (2√N).",
      "To make the miss k times smaller, you need k × k times as many tries.",
      "To judge a difference, divide it by the typical miss. Below 2 it may well be luck, and at 5 you can almost rule luck out.",
    ],
    say: {
      ask: "Two polls both say 52%. One asked 100 people, the other 10,000. Are they worth the same?",
      points: ["They have the same fraction, but not the same evidence", "With 100 people the typical miss is 5 points", "With 10,000 it's half a point", "So only the second one shows that more than half agree"],
      model: "No. With 100 people the typical miss is about 5 points, so when you get 52%, the truth could easily be 47% or 57%, and you can't tell who's ahead. With 10,000 people the typical miss is only half a point. Then 52% is four typical misses above one half, so you can be quite sure that more than half agree, as long as the people were picked at random.",
    },
    step: "Finding a chance you do not know",
    make: (r, level): Made | null => {
      const POLLS = [["In a poll, N people picked at random answer a question. About half say yes", "By how many percentage points is the result typically off, just because of who was asked?", "people"], ["You flip a fair coin N times and work out the fraction of heads", "How many percentage points is it typically off from 50%?", "flips"], ["A kind of particle can fall apart in two ways, and N of them are watched. About half go each way", "By how many percentage points is the measured fraction typically off?", "particles"], ["A new medicine is tested on N patients. It helps about half of them", "By how many percentage points is the measured fraction typically off?", "patients"]] as const;
      if (level === 1) {
        const root = r.pick([10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 200]), N = root * root, [story, end, ones] = r.pick(POLLS), value = 50 / root;
        return {
          question: `${story.replace("N", num(N))}. ${end}`,
          right: { value, why: `The fraction is off by about 1 / (2√N) = 1 / (2 × ${root}) = ${num(1 / (2 * root))}, which is ${many(value, "percentage point")}.` },
          wrong: [
            { value: root / 2, why: `That's how many ${ones} the count is off by. As a fraction of ${num(N)} it's much smaller.`, mistake: "share-or-count", work: [`½ × √${num(N)} = ${num(root / 2)}`] },
            { value: 100 / root, why: "You left out the ½. 1/√N is for how far one side is ahead of the other.", mistake: "walk-for-count", work: [`100 / ${root} = ${num(100 / root)}`] },
            { value: 0, why: "The average over many series like this is right. But any single one is almost always a little off.", mistake: "chance-is-promise", work: ["Half of them, so exactly 50%"] },
            { value: 50 / N, why: "You left out the square root. The miss shrinks with the square root of the number, not with the number itself.", mistake: "grows-evenly", work: [`1 / (2 × ${num(N)}) = ${num(1 / (2 * N))}`, `Times 100, that's ${many(50 / N, "point")}.`] },
          ],
          typed: { unit: "points", hint: "The fraction is off by about 1 / (2√N). Multiply by 100 to get percentage points." },
          solution: [`The count is typically off by ½√N = ½ × ${root} = ${num(root / 2)}.`, `As a fraction of ${num(N)}, that's ${num(root / 2)} / ${num(N)} = ${num(1 / (2 * root))}.`, `In percentage points, that's ${num(value)}.`],
          sense: value > 3 ? "So one percentage point more or less doesn't mean anything here." : value > 1 ? "That's why good polls ask a thousand people or more." : "That's accurate enough to see even small differences.",
          proof: () => (100 * missOf(N, 0.5)) / N,
        };
      }
      if (level === 2) {
        const k = r.pick([2, 3, 4, 5, 10]);
        if (r.chance(0.55)) {
          const N = r.pick([100, 200, 400, 500, 1000, 1600, 2500]), more = N * k * k, now = round(50 / Math.sqrt(N), 2), [who, thing, ones] = r.pick([["A poll", "people", "people"], ["An experiment", "particles", "particles"], ["A test of a new seed", "seeds", "seeds"], ["A study of a new drug", "patients", "patients"]] as const);
          return {
            question: `${who} with ${num(N)} ${thing} gives a fraction that's off by about ${many(now, "percentage point")}, just from luck. How many ${ones} would it take to make this ${k} times smaller?`,
            right: { value: more, why: `The miss of a fraction shrinks with the square root of the number. To make it ${k} times smaller, you need ${k} × ${k} = ${k * k} times as many: ${num(more)}.` },
            wrong: [
              { value: N * k, why: `You took ${times(k)} as many to get ${k} times better. But luck only shrinks with the square root.`, mistake: "grows-evenly", work: [`${k} × ${num(N)} = ${num(k * N)}`] },
              { value: N / (k * k), why: "You turned it upside down. Fewer tries make the fraction less accurate.", mistake: "upside-down", work: [`${num(N)} / ${k * k} = ${num(N / (k * k))}`] },
              { value: k * k, why: `${k * k} is how many times as many you need. You still have to multiply it by ${num(N)}.`, mistake: "stopped-early", work: [`${k} × ${k} = ${k * k}`] },
            ],
            typed: { unit: ones, hint: `The miss goes with 1/√N. How many times larger does N have to be to make √N ${k} times larger?` },
            solution: ["The fraction is off by an amount that goes with 1/√N.", `To make that ${k} times smaller, √N has to be ${k} times larger.`, `So N has to be ${k} × ${k} = ${k * k} times larger, which is ${k * k} × ${num(N)} = ${num(more)}.`],
            sense: "The last bit of accuracy costs the most. That's why most polls stop at a thousand people or two.",
            proof: () => { let n = N; const goal = spread(100, 0.5) / 100 * Math.sqrt(100 / N) / k; while (Math.sqrt(0.25 / n) > goal * (1 + 1e-9)) n += N / 100; return n; },
          };
        }
        const [N, p] = r.pick([[100, 0.1], [100, 0.2], [400, 0.1], [400, 0.2], [900, 0.1], [2500, 0.2], [1600, 0.8], [2500, 0.9], [625, 0.8], [1200, 0.25], [300, 0.75], [2100, 0.3], [600, 0.4], [10000, 0.9], [900, 0.8]] as const), value = 100 * Math.sqrt((p * (1 - p)) / N), what = p > 0.5 ? r.pick([["battery", "batteries", "lasts a year", "last a year"], ["seed", "seeds", "sprouts", "sprout"], ["patient", "patients", "gets well", "get well"]] as const) : r.pick([["visitor", "visitors", "buys something", "buy something"], ["particle", "particles", "falls apart in the rarer way", "fall apart in the rarer way"], ["bird with a ring", "birds with a ring", "is seen again", "are seen again"]] as const);
        return {
          question: `Of ${num(N)} ${what[1]}, ${num(100 * p)}% ${what[3]}. You use this to estimate the chance that a ${what[0]} ${what[2]}. By how many percentage points is the estimate typically off?`,
          right: { value, why: `The fraction is off by √(p q / N) = √(${num(p)} × ${num(round(1 - p, 3))} / ${num(N)}) = ${num(value / 100)}, which is ${many(value, "percentage point")}.` },
          wrong: [
            { value: 50 / Math.sqrt(N), why: `1 / (2√N) is for fractions near one half. Here it's ${num(100 * p)}%, which leaves less to luck.`, mistake: "fair-rule-for-all", work: [`50 / ${num(Math.sqrt(N))} = ${num(50 / Math.sqrt(N))}`] },
            { value: Math.sqrt(N * p * (1 - p)), why: `That's how many ${what[1]} the count is off by. The question is about the fraction.`, mistake: "share-or-count", work: [`√(${num(N)} × ${num(p)} × ${num(round(1 - p, 3))}) = ${num(Math.sqrt(N * p * (1 - p)))}`] },
            { value: 100 * p * (1 - p), why: "You left out the number of tries. The more of them you have, the better the estimate gets.", mistake: "stopped-early", work: [`${num(p)} × ${num(round(1 - p, 3))} = ${num(p * (1 - p))}`] },
          ],
          typed: { unit: "points", hint: "The count is off by √(N p q). Divide by N to get the fraction." },
          solution: [`Take p = ${num(p)} and q = ${num(round(1 - p, 3))}.`, `The count is typically off by √(${num(N)} × ${num(p)} × ${num(round(1 - p, 3))}) = ${num(Math.sqrt(N * p * (1 - p)))}.`, `As a fraction of ${num(N)}, that's ${num(value / 100)}, or ${many(value, "percentage point")}.`],
          sense: `You'd write this as ${num(p)} ± ${num(value / 100, 2)}.`,
          proof: () => (100 * missOf(N, p)) / N,
        };
      }
      if (r.chance(0.5)) {
        const extra = r.pick([0.5, 1, 2, 3, 4, 5]), root = r.pick([10, 20, 30, 40, 50, 60, 80, 100, 150, 200]), N = root * root, z = (extra / 100) * 2 * root, got = N * (0.5 + extra / 100), [setup, ones] = r.pick([["A coin is flipped N times and shows heads G times", "a fair coin"], ["Of N babies, G are boys", "equal chances for boys and girls"], ["In a poll, G of N people picked at random prefer the first name on the list", "no preference"], ["A wheel that is half red stops on red G times in N spins", "a fair wheel"], ["Of N particles, G fly off upward and the others downward", "equal chances for up and down"]] as const);
        if (!Number.isInteger(round(got, 6)) || z < 0.4 || z > 16 || z === 1 || (setup.includes("babies") && extra > 1)) return null;
        return {
          question: `${setup.replace("N", num(N)).replace("G", num(Math.round(got)))}, which is ${num(50 + extra)}%. With ${ones}, how many typical misses is that from what you'd expect?`,
          right: { value: z, why: `You'd expect ${num(N / 2)}, so it's off by ${num(got - N / 2)}. The typical miss is ½√${num(N)} = ${num(root / 2)}, and ${num(got - N / 2)} / ${num(root / 2)} = ${num(z)}.` },
          wrong: [
            { value: extra / 5, why: `You compared the ${many(extra, "percentage point")} with the 5% for 100 tries. With ${num(N)} tries, the typical miss is ${N > 100 ? "much smaller" : "just that"}.`, mistake: "share-or-count", work: [`${num(extra)} / 5 = ${num(extra / 5)}`] },
            { value: got - N / 2, why: "That's how many extra there are. Whether that's a lot depends on the typical miss.", mistake: "stopped-early", work: [`${num(Math.round(got))} − ${num(N / 2)} = ${num(got - N / 2)}`] },
            { value: z / 2, why: "You divided by √N. For a count, the typical miss is half of that.", mistake: "walk-for-count", work: [`${num(got - N / 2)} / ${root} = ${num(z / 2)}`] },
          ],
          typed: { unit: "typical misses", hint: "How many more are there than you'd expect? And how many more would be normal?" },
          solution: [`With ${ones} you'd expect half, which is ${num(N / 2)}.`, `The result is ${num(got - N / 2)} above that.`, `The typical miss is ½√${num(N)} = ½ × ${root} = ${num(root / 2)}.`, `${num(got - N / 2)} / ${num(root / 2)} = ${num(z)}.`],
          sense: z < 2 ? "That could easily be luck, so you can't conclude anything from it." : z < 4 ? "That's suspicious, but it's not proof yet." : "Luck alone almost never does that, so the difference is probably real.",
          proof: () => (got - N / 2) / missOf(N, 0.5),
        };
      }
      const tilt = r.pick([1, 2, 2.5, 4, 5, 10]), z = r.pick([2, 4, 5]), root = (z * 50) / tilt, N = root * root, [thing, ones] = r.pick([["A coin is slightly bent and shows heads T of the time", "flips"], ["In one country T of all babies are boys", "births"], ["When a certain particle falls apart, one piece flies upward T of the time", "particles"], ["A loaded wheel stops on red T of the time", "spins"]] as const);
      if (!Number.isInteger(N) || N < 25 || (ones === "births" && tilt > 1)) return null;
      return {
        question: `${thing.replace("T", `${num(50 + tilt)}%`)}. How many ${ones} do you have to count to make the ${num(tilt)} extra percentage ${tilt === 1 ? "point" : "points"} ${times(z)} the typical miss?`,
        right: { value: N, why: `The fraction is typically off by 50/√N points. ${capital(times(z))} that has to be ${num(tilt)}, so √N = ${z} × 50 / ${num(tilt)} = ${num(root)}, and N = ${num(N)}.` },
        wrong: [
          { value: root, why: `${num(root)} is √N. Square it to get N itself.`, mistake: "stopped-early", work: [`${z} × 50 / ${num(tilt)} = ${num(root)}`] },
          { value: N / (z * z), why: `Then the extra points would only be as large as the typical miss. They have to be ${times(z)} as large.`, mistake: "stopped-early", work: [`(50 / ${num(tilt)})² = ${num(N / (z * z))}`] },
          { value: N / z, why: `To be ${times(z)} as sure, you need ${z} × ${z} = ${z * z} times as many, not ${times(z)} as many.`, mistake: "grows-evenly", work: [`(50 / ${num(tilt)})² × ${z} = ${num(N / z)}`] },
          { value: 4 * N, why: "You used 1/√N for the typical miss of a fraction. It's half of that.", mistake: "walk-for-count", work: [`(${z} × 100 / ${num(tilt)})² = ${num(4 * N)}`] },
        ],
        typed: { unit: ones, hint: `With N tries, the fraction is typically off by 50/√N points. For which N is ${times(z)} that equal to ${num(tilt)}?` },
        solution: [`With N tries, the fraction is typically off by 1 / (2√N), which is 50/√N percentage points.`, `${capital(times(z))} that has to be ${many(tilt, "point")}, so ${z} × 50 / √N = ${num(tilt)}.`, `That gives √N = ${num(z * 50)} / ${num(tilt)} = ${num(root)}.`, `N = ${num(root)}² = ${num(N)}.`],
        sense: "The smaller the effect, the more you have to count, and half the effect takes four times as many tries. That's why experiments on rare things run for years.",
        proof: () => solve((n) => (tilt / 100) * n - z * Math.sqrt(n * 0.25), 1, 1e8),
      };
    },
  },
  {
    id: "density", name: "Chance per meter",
    spot: "Something can be anywhere along a line, a road or a stretch of time. You're given a curve, or told that every place is equally likely, and the question is about the density or the chance for some stretch.",
    teach: [
      "Roll 1 kg of dough into an even rope 10 m long. How much dough is there exactly at 3.7 m? None, because a point has no width. How much is there in one meter? 0.1 kg. So the rope has 0.1 kg of dough per meter, and if you cut off 2 m, you get 0.2 kg.",
      "Chance works like the dough. There's exactly 1 of it altogether, because the thing has to be somewhere. The density tells you how thick it is at each place, as a chance per meter or per second. To get a chance, take a stretch and multiply its density by its width.",
      "If the rope is uneven, it's still 1 kg in all, and the curve is higher where the rope is thicker. Push the dough toward the middle and the ends get thin, and you have the bell curve. If you roll it out to twice the length, each meter has only half as much.",
      "On a graph, height times width is an area. So chances are areas, and the whole area is 1.",
    ],
    see: {
      demo: { plot: "bell" },
      guess: "After 9 steps, the bell is 0.133 per meter high in the middle. How likely are you to find a walker in the one-meter stretch around the start? Then go to 36 steps. The bell gets twice as wide, so what has to happen to its height?",
      saw: "The chance for that meter is 0.133 × 1, or about 13%. With 36 steps the height drops to 0.066, which is half as much. The bell is twice as wide and half as high, so the area is still 1.",
    },
    plan: [
      "What's the whole range, and is every place equally likely?",
      "Use the total, because the whole area is 1. If every place is equally likely, the density is 1 divided by the length of the range.",
      "The chance for a stretch is the density times its width.",
      "For a bell curve, remember the areas: 68% within one σ and about 95% within two.",
      "Check the unit. A density is per meter or per second, but a chance has no unit.",
    ],
    say: {
      ask: "If the chance for every exact place is zero, how can the thing be anywhere?",
      points: ["A single point has no width", "Stretches have a chance, points don't", "For a small stretch it's the density times the width", "All the stretches together add up to 1"],
      model: "A single point has no width, so it doesn't get any of the chance by itself. But any stretch, even a very short one, has some chance, which is the density there times the width. If I add up all the stretches I get 1, because the thing has to be somewhere. It's like the weight of a rope. No single point of it weighs anything, but the whole rope is still heavy.",
    },
    step: "From steps to a smooth curve",
    make: (r, level): Made | null => {
      const EVEN = [["A bus is somewhere along a road of L km, each place equally likely", "km", "km", [4, 5, 8, 10, 12, 16, 20, 25, 40], "that it's in one particular stretch of W km", [0.2, 0.5, 1, 2, 3]], ["A pipe of L m has a leak at one place, each place equally likely", "m", "m", [20, 40, 50, 80, 100, 200, 250], "that the leak is in one particular piece of W m", [1, 2, 4, 5, 10]], ["A train arrives sometime in the next L minutes, each moment equally likely", "minute", "minutes", [4, 5, 8, 10, 12, 15, 20, 30], "that it comes within the next W minutes", [1, 2, 3, 4]], ["A spinning pointer stops at any of 360 degrees, each equally likely", "degree", "degrees", [360], "that it stops in one particular sector of W degrees", [18, 30, 36, 45, 60, 72, 90]], ["A meteor lands somewhere on a line of L km between two towns, each place equally likely", "km", "km", [20, 30, 40, 50, 60, 80], "that it lands on one particular stretch of W km", [1, 2, 3, 5, 6]]] as const;
      const [story, unit, units, lengths, asks, widths] = r.pick(EVEN), L = r.pick(lengths), W = r.pick(widths), tell = story.replace("L", num(L));
      if (level === 1) {
        if (W >= L * 0.6) return null;
        if (r.chance(0.4) && unit !== "degree") return {
          question: `${tell}. What is the probability density, per ${unit}?`,
          right: { value: 1 / L, why: `The whole chance is 1, spread evenly over ${num(L)} ${units}. So the density is 1 / ${num(L)} = ${num(1 / L)} per ${unit}.` },
          wrong: [
            { value: 1, why: `Then the whole range would have an area of 1 × ${num(L)} = ${num(L)}. It's the area that has to be 1, not the height.`, mistake: "height-is-chance", work: ["It must be somewhere, so 1"] },
            { value: L, why: "You put the length on top. But a longer range has to make the chance per piece smaller.", mistake: "upside-down", work: [`${num(L)} / 1 = ${num(L)}`] },
            { value: 0, why: "The chance of one exact place is zero. But the density is the chance per piece of length or time, and that isn't zero.", mistake: "height-is-chance", work: ["One point out of infinitely many"] },
          ],
          typed: { unit: `per ${unit}`, hint: "The whole chance is 1, and it's spread out evenly." },
          solution: [`It has to be somewhere in the range, so the whole chance is 1.`, `That's spread evenly over ${num(L)} ${units}, so the density is 1 / ${num(L)} = ${num(1 / L)} per ${unit}.`],
          sense: `To check, multiply back: ${num(L)} × ${num(1 / L)} makes 1 again.`,
          proof: () => solve((h) => area(() => h, 0, L, 200) - 1, 0, 10),
        };
        return {
          question: `${tell}. What is the chance ${asks.replace("W", num(W)).replace("1 minutes", "minute")}, in percent?`,
          right: { value: (100 * W) / L, why: `The density is 1 / ${num(L)} per ${unit}. Multiply it by the width and you get ${num(W)} / ${num(L)} = ${num(W / L)}, or ${num((100 * W) / L)}%.` },
          wrong: [
            { value: 100 / L, why: `That's the chance for a single ${unit}. The question is about ${many(W, unit, units)}.`, mistake: "height-is-chance", work: [`1 / ${num(L)} = ${num(100 / L)}%`] },
            { value: (100 * L) / W, why: "You divided the wrong way around. A chance can never be more than 100%.", mistake: "upside-down", work: [`${num(L)} / ${num(W)} = ${num(L / W)}, or ${num((100 * L) / W)}%`] },
            { value: 0, why: "One exact point has zero chance. But a stretch has a width, so it does have a chance.", mistake: "height-is-chance", work: ["One place out of infinitely many"] },
            { value: 50, why: "It's there or it isn't, but that doesn't make it fifty-fifty. This is only a small part of the range.", mistake: "all-results-equal", work: ["There or not there"] },
          ],
          typed: { unit: "%", hint: "What fraction of the whole range is that?" },
          solution: [`The chance is spread evenly: 1 / ${num(L)} for each ${unit}.`, `This part is ${many(W, unit, units)} wide, so its chance is ${num(W)} × 1 / ${num(L)} = ${num(W / L)}.`, `That's ${num((100 * W) / L)}%.`],
          sense: `The whole range is ${num(L / W)} times as large, and it has to come to 100%.`,
          proof: () => { let hits = 0; for (let i = 0; i < 9000; i++) if (((i + 0.5) / 9000) * L < W) hits++; return hits / 90; },
        };
      }
      const height = (s: number) => 1 / (s * Math.sqrt(2 * Math.PI)), bell = (s: number) => (x: number) => height(s) * Math.exp((-x * x) / (2 * s * s));
      if (level === 2) {
        if (r.chance(0.5)) {
          const N = r.pick([9, 16, 25, 36, 49, 64, 81, 100, 144, 225, 400]), s = Math.sqrt(N), h = height(s), crowd = r.pick([1000, 2000, 5000, 10000]), wide = r.pick([0.5, 1, 2]);
          if (wide > s / 2.5) return null;
          return {
            question: `${num(crowd)} walkers start at zero and take ${N} random steps each, typically 1 m long. Their bell curve is then ${num(h)} per meter high in the middle. About how many walkers are in the ${num(wide)} m stretch around the start, half of it on each side?`,
            right: { value: crowd * h * wide, why: `The chance for one walker is height × width, or ${num(h)} × ${num(wide)} = ${num(h * wide)}. For ${num(crowd)} walkers that makes ${num(crowd * h * wide)}.` },
            wrong: [
              ...(wide === 1 ? [{ value: h, why: `That's the chance for one walker to be in that meter. There are ${num(crowd)} of them.`, mistake: "stopped-early", work: [`${num(h)} × 1 = ${num(h)}`] }] : [{ value: crowd * h, why: `You read the chance from the height alone. But the stretch is ${num(wide)} m wide, not 1 m.`, mistake: "height-is-chance", work: [`${num(crowd)} × ${num(h)} = ${num(crowd * h)}`] }]),
              { value: (crowd * h) / s, why: `You divided by the width of the bell, ${num(s)} m. What you need is the width of the stretch.`, mistake: "upside-down", work: [`${num(crowd)} × ${num(h)} / ${num(s)} = ${num((crowd * h) / s)}`] },
              { value: 0.68 * crowd, why: `68% are within one σ, which is ${num(s)} m to each side. This stretch is much narrower.`, mistake: "fair-rule-for-all", work: [`0.68 × ${num(crowd)} = ${num(0.68 * crowd)}`] },
              { value: 0, why: "There's nobody at exactly zero. But this is a stretch with a width.", mistake: "height-is-chance", work: ["The chance of one point is zero"] },
            ],
            typed: { unit: "walkers", hint: "Chance = height × width. Then work out how many of the crowd that is." },
            solution: [`In a narrow stretch around the middle, the curve is nearly flat, at ${num(h)} per meter.`, `Chance = height × width = ${num(h)} × ${num(wide)} = ${num(h * wide)}.`, `For ${num(crowd)} walkers that's ${num(crowd * h * wide)}.`],
            sense: `Here σ is ${num(s)} m, so most walkers are outside this narrow stretch.`,
            proof: () => crowd * area(bell(s), -wide / 2, wide / 2, 200),
          };
        }
        const k = r.pick([2, 3, 4, 5]), a = r.pick([2, 3, 4, 5, 6]), b = r.pick([2, 4, 5, 6, 8, 10]), h = 1 / (k * a + b), total = r.chance(0.5), value = total ? 100 * k * a * h : h, [thing, near, far] = r.pick([["A lost dog is somewhere on a path", "near the house", "farther away"], ["A bus is somewhere on a road", "in town", "outside town"], ["There is a break somewhere in a cable", "under water", "on land"]] as const);
        return {
          question: `${thing}. On the ${many(a, "km")} ${near}, each kilometer is ${times(k)} as likely as on the ${many(b, "km")} ${far}. ${total ? `What is the chance that it is on the part ${near}, in percent?` : `What is the density on the part ${far}, per km?`}`.replace(/(\d) kms/g, "$1 km"),
          right: { value, why: `Let h be the density ${far}. Then ${k} h × ${a} + h × ${b} = ${k * a + b} h = 1, so h = ${num(h)} per km.${total ? ` The part ${near} has ${k * a} h = ${num(k * a * h)}, or ${num(value)}%.` : ""}` },
          wrong: total ? [
            { value: (100 * a) / (a + b), why: `You only used the lengths. But each kilometer ${near} counts ${times(k)} as much.`, mistake: "all-results-equal", work: [`${a} / ${a + b} = ${num((100 * a) / (a + b))}%`] },
            { value: (100 * k) / (k + 1), why: `You compared one kilometer with one kilometer. But the parts are ${a} and ${b} km long, and that counts too.`, mistake: "height-is-chance", work: [`${k} / ${k + 1} = ${num((100 * k) / (k + 1))}%`] },
            { value: 100 * b * h, why: "That's the chance for the other part.", mistake: "stopped-early", work: [`${b} × ${num(h)} = ${num(100 * b * h)}%`] },
          ] : [
            { value: 1 / (a + b), why: `That would be right if every kilometer were equally likely. But the part ${near} takes more than its share.`, mistake: "all-results-equal", work: [`1 / ${a + b} = ${num(1 / (a + b))}`] },
            { value: k * h, why: `That's the density ${near}. The question is about the other part.`, mistake: "stopped-early", work: [`${k} × ${num(h)} = ${num(k * h)}`] },
            { value: 1 / (k + 1), why: `You divided the 1 between two heights. But it has to be divided by area, which is height times length.`, mistake: "height-is-chance", work: [`1 / (${k} + 1) = ${num(1 / (k + 1))}`] },
            { value: b * h, why: "That's the chance for the whole part. The density is the chance for a single kilometer.", mistake: "height-is-chance", work: [`${b} × ${num(h)} = ${num(b * h)}`] },
          ],
          typed: { unit: total ? "%" : "per km", hint: "Call the lower density h and write down the whole area. It has to be 1." },
          solution: [`Let h be the density ${far}. Then the density ${near} is ${k} h.`, `The whole area is 1: ${k} h × ${a} + h × ${b} = ${k * a} h + ${b} h = ${k * a + b} h = 1.`, `So h = 1 / ${k * a + b} = ${num(h)} per km.`, ...(total ? [`The part ${near} has ${k * a} × ${num(h)} = ${num(k * a * h)}, or ${num(value)}%.`] : [])],
          sense: total ? `By length alone it would be ${num((100 * a) / (a + b))}%. It has to be more, because each of these kilometers is more likely.` : `To check, add the two parts: ${k * a} × ${num(h)} + ${b} × ${num(h)} makes 1.`,
          proof: () => { const low = solve((q) => area((x) => (x < a ? k * q : q), 0, a + b, (a + b) * 20) - 1, 0, 5); return total ? 100 * area(() => k * low, 0, a, 50) : low; },
        };
      }
      if (r.chance(0.35)) {
        const sigma = r.pick([5, 6, 8, 10, 12, 15, 20]), z = r.pick([1, 1, 1.5, 2, 2]), crowd = r.pick([10000, 20000, 50000, 100000]), x = z * sigma, h = height(sigma), fall = Math.exp((-z * z) / 2), value = crowd * h * fall, beyond = z === 1 ? 0.16 : z === 2 ? 0.025 : 0.067;
        return {
          question: `${num(crowd)} walkers start at zero on a line and take many random steps, until their bell curve has a width of σ = ${num(sigma)} m. About how many of them are in the 1 m stretch around the point ${num(x)} m to the right of the start? The bell is p(x) = 1 / (σ √(2π)) × e^(−x² / (2σ²)).`,
          right: { value, why: `The bell is ${num(h)} per meter high in the middle. At x = ${z === 1 ? "" : num(z)}σ it's down to e^(−${num((z * z) / 2)}) = ${num(fall)} of that, so it's ${num(h)} × ${num(fall)} = ${num(h * fall)} per meter. With ${num(crowd)} walkers, that's about ${num(value)} in 1 m.` },
          wrong: [
            { value: crowd * h, why: `That's how many are in the 1 m stretch around the start. At ${num(x)} m the curve is much lower.`, mistake: "all-results-equal", work: [`${num(h)} × ${num(crowd)} = ${num(crowd * h)}`] },
            { value: crowd * beyond, why: `That's all the walkers beyond ${num(x)} m on that side, about ${num(100 * beyond)}%. The question is about a single meter.`, mistake: "fair-rule-for-all", work: [`${num(100 * beyond)}% of ${num(crowd)} = ${num(crowd * beyond)}`] },
            { value: crowd * h * fall * fall, why: "You left out the 2 on the bottom. The power is x² divided by twice σ².", mistake: "stopped-early", work: [`e^(−${num(z * z)}) = ${num(fall * fall)}`, `${num(h)} × ${num(fall * fall)} × ${num(crowd)} = ${num(crowd * h * fall * fall)}`] },
            { value: h * fall, why: `That's the chance for one walker. There are ${num(crowd)} of them.`, mistake: "stopped-early", work: [`${num(h)} × ${num(fall)} = ${num(h * fall)}`] },
          ],
          typed: { unit: "walkers", hint: `How many σ is ${num(x)} m? Put that into the formula. The e is about 2.718, and a calculator can do the power for you.` },
          solution: [`The height in the middle is 1 / (σ √(2π)) = 1 / (${num(sigma)} × 2.507) = ${num(h)} per meter.`, `${num(x)} m is ${z === 1 ? "exactly one" : num(z)} σ, so x² / (2σ²) = ${num(z * z)} / 2 = ${num((z * z) / 2)}.`, `e^(−${num((z * z) / 2)}) = ${num(fall)}, so the curve here is ${num(h)} × ${num(fall)} = ${num(h * fall)} per meter high.`, `Chance = height × width = ${num(h * fall)} × 1. For ${num(crowd)} walkers that's about ${num(value)}.`],
          sense: `In the middle there are about ${num(crowd * h)} walkers in 1 m, so there have to be fewer here.`,
          proof: () => crowd * area(bell(sigma), x - 0.5, x + 0.5, 200),
        };
      }
      if (r.chance(0.5)) {
        const s = r.pick([0.5, 1, 1.5, 2]), root = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), sigma = s * root, crowd = r.pick([400, 1000, 2000, 4000, 10000]), m = r.pick([1, 2]), side = r.chance(0.5), part = m === 1 ? 0.32 : 0.05, share = side ? part / 2 : part, value = crowd * share;
        return {
          question: `${num(crowd)} walkers start at zero on a line. Each takes ${root * root} random steps of typically ${num(s)} m. About how many end up more than ${num(m * sigma)} m ${side ? "to the right of the start" : "from the start, on either side"}? Use 68% within one σ and 95% within two.`,
          right: { value, why: `σ = ${num(s)} × √${root * root} = ${num(sigma)} m, so ${num(m * sigma)} m is ${m === 1 ? "one σ" : "two σ"}. That leaves ${num(100 * part)}% outside${side ? `, and half of them, ${num(100 * share)}%, are on the right` : ""}, which makes ${num(value)}.` },
          wrong: [
            { value: side ? crowd * part : value / 2, why: side ? "That counts both ends of the bell. The question is only about the right one." : "That counts one end of the bell. The question is about both sides.", mistake: side ? "stopped-early" : "counted-one-way", work: [`${num(100 * (side ? part : part / 2))}% of ${num(crowd)} = ${num(crowd * (side ? part : part / 2))}`] },
            { value: crowd * (1 - part), why: "Those are the ones within that distance. The question is about the ones beyond it.", mistake: "stopped-early", work: [`${num(100 * (1 - part))}% of ${num(crowd)} = ${num(crowd * (1 - part))}`] },
            { value: 0, why: `The typical distance is ${num(sigma)} m, but that's not a limit. A few always get much farther.`, mistake: "chance-is-promise", work: [`σ = ${num(sigma)} m`] },
          ],
          typed: { unit: "walkers", hint: "First find σ, which is the typical step times √N. How many σ is that distance? And what's left outside?" },
          solution: [`The width of the bell is σ = ${num(s)} × √${root * root} = ${num(s)} × ${root} = ${num(sigma)} m.`, `So ${num(m * sigma)} m is ${m === 1 ? "exactly one σ" : "two σ"} away.`, `${num(100 * (1 - part))}% are within that, so ${num(100 * part)}% are outside.`, `${side ? `The bell is the same on both sides, so half of these, ${num(100 * share)}%, are on the right. ` : ""}${num(share)} × ${num(crowd)} = ${num(value)}.`],
          sense: m === 1 ? "It's quite common to be farther away than the typical distance. It happens to about one walker in three." : "Only about one walker in twenty gets more than twice as far as the typical distance.",
          proof: () => { const tail = 1 - 2 * area(bell(1), 0, m, 400), said = m === 1 ? 0.32 / 0.3173 : 0.05 / 0.0455; return crowd * tail * said * (side ? 0.5 : 1); },
        };
      }
      const [thing, R, unit2] = r.pick([["A dart is thrown blindly and hits a round board with a radius of 20 cm", 20, "cm"], ["A raindrop falls into a round basin with a radius of 50 cm", 50, "cm"], ["A bird lands somewhere on a round field with a radius of 60 m", 60, "m"], ["A mushroom grows somewhere in a round clearing with a radius of 30 m", 30, "m"]] as const), f = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8]), d = R * f, inner = r.chance(0.6), value = 100 * (inner ? f * f : 1 - f * f);
      return {
        question: `${thing}, and every place there is equally likely. What is the chance that it is ${inner ? "closer to" : "farther from"} the center than ${num(d)} ${unit2}, in percent?`,
        right: { value, why: `Here the chance goes with the area. The inner circle has (${num(d)} / ${R})² = ${num(f)}² = ${num(f * f)} of the whole area${inner ? "" : `, and the ring around it has the rest, ${num(1 - f * f)}`}. That's ${num(value)}%.` },
        wrong: [
          { value: 100 * (inner ? f : 1 - f), why: `You only used the distance. But there's much less room close to the center than farther out, so the distances aren't equally likely.`, mistake: "all-results-equal", work: [inner ? `${num(d)} / ${R} = ${num(100 * f)}%` : `1 − ${num(d)} / ${R} = ${num(100 * (1 - f))}%`] },
          { value: 100 - value, why: inner ? "That's the chance for the ring outside." : "That's the chance for the circle inside.", mistake: "stopped-early", work: [`100 − ${num(value)} = ${num(100 - value)}%`] },
          { value: 100 * Math.sqrt(f), why: "You took the square root where you need the square. An area goes with the square of the radius.", mistake: "upside-down", work: [`√${num(f)} = ${num(100 * Math.sqrt(f))}%`] },
        ],
        typed: { unit: "%", hint: "It's the places that are equally likely, not the distances. Compare the areas." },
        solution: ["If all places are equally likely, the chance of a part is its fraction of the area.", `A circle's area goes with the square of its radius, so the inner circle has (${num(d)} / ${R})² = ${num(f * f)} of the whole.`, inner ? `So the chance is ${num(value)}%.` : `The ring outside has 1 − ${num(f * f)} = ${num(1 - f * f)}, so the chance is ${num(value)}%.`],
        sense: "It's the same with the electron in hydrogen. The cloud is thickest at the nucleus, but there's hardly any room there.",
        // Add up thin rings, once for the part and once for the whole.
        proof: () => { const rings = (from: number, to: number) => area((q) => 2 * Math.PI * q, from, to, 200); return (100 * (inner ? rings(0, d) : rings(d, R))) / rings(0, R); },
      };
    },
  },
  {
    id: "quantum-chance", name: "Chance in the atom", concept: true,
    spot: "It's about electrons, atoms or particles of light, and the question is what you can predict about them, what a cloud means, or how precisely position and motion can be fixed.",
    teach: [
      "Two friends are playing cards, and one of them has hidden a tiny camera behind the other's cards. For him, there's no chance left in what the other one is holding, because it only came from not knowing. All the chance in daily life is like that, with coins, dice and the weather.",
      "Now take two atoms of the same kind, exactly alike down to the last detail. One falls apart now, and the other in an hour. As far as anyone can tell, there was no difference between them, nothing a camera could have seen. So here chance isn't a gap in what we know. It's how nature works.",
      "That doesn't mean there are no rules. Nobody can say where on a screen the next electron will hit. But you can work out very precisely where a million of them will pile up, and so far that has always come out right.",
      "There's one more law. If you hold a particle in a narrow space, its momentum has to become uncertain, because Δx × Δp is never below ħ / 2. For an electron in an atom that's a huge effect. For a grain of sand it's far too small to see.",
    ],
    see: {
      demo: { plot: "twobells" },
      guess: "One curve shows where a particle might be, and the other shows what momentum it might have. The uncertainty in position is 1. Now make it narrower, 0.5. What will the second curve do? And what happens when you multiply the two uncertainties?",
      saw: "The momentum curve gets twice as wide, from 0.5 to 1. Multiplied together, the two still give 0.50 ħ, which is the smallest value there is. Whatever you gain on one side, you pay for on the other.",
    },
    plan: [
      "Is it about one event or about the fraction of many? You can't predict the first, but you can work out the second.",
      "Ask whether knowing more could remove the chance. For coins it could, for atoms it couldn't.",
      "If position and momentum both come up, use Δx × Δp ≥ ħ / 2. When one gets narrower, the other gets wider.",
      "To get the speed, divide by the mass. That's why you hardly notice it with heavy things.",
    ],
    say: {
      ask: "Doesn't \"probability\" just mean that physicists don't know enough about the electron yet?",
      points: ["For coins it does mean that", "But identical atoms in identical conditions do different things", "Experiments have looked for hidden causes and ruled out the ordinary kind", "The chances themselves are known very precisely"],
      model: "For a coin that would be right. If you knew the push of the thumb and the air, you could work out how it lands. Electrons are different. You can prepare a thousand of them in exactly the same way, and they still end up in different places. People looked for hidden details behind that for decades, and experiments have ruled them out, at least if nothing travels faster than light. What we do know, very precisely, is the chance for each result. There doesn't seem to be anything more to know.",
    },
    step: "Chance all the way down",
    before: { lesson: "what-physics-is-about", what: "the uncertainty principle, and why quantum physics gives only chances" },
    make: (r, level) => (level === 3 && r.chance(0.35) ? leastSpeed(r) : ATOM_CASES(r, level)),
  },
];

export const coach: LessonCoach = {
  lesson: "probability", mistakes, ideas,
  questions: {
    // The forecast says: 30% chance of rain tomorrow.
    eq3ijc: {
      idea: "what-chance-means", level: 1, options: [{ mistake: "share-of-place" }, { mistake: "chance-is-promise" }, null],
      solution: ["Tomorrow only happens once, so you can't see the 30% in that one day.", "Think of all the days when the forecast said 30%. The chance is the fraction of them that you expect to be wet.", "That's about three in ten. Tomorrow could be one of the three, or one of the seven."],
      sense: "Take an umbrella if getting wet would be bad, and leave it at home if you don't mind. That's what a chance is good for.",
    },
    // You flipped heads five times in a row.
    "1izfc0r": {
      idea: "no-memory", level: 1, options: [{ mistake: "evens-out" }, null, { mistake: "streak" }],
      solution: ["Ask what the next flip starts from. It's the same coin, the same hand and the same air.", "Nothing in the coin has kept track of the five heads, so nothing can make tails, or heads, come up more easily now.", "So the chance is one half, just as on the first flip."],
      sense: "Six heads in a row are rare, 1 in 64. But five heads and then a tail are just as rare, also 1 in 64. So after the five, either one is equally likely.",
    },
    // You flip 4 fair coins. What is the chance of exactly 2 heads?
    "5lbfhj": {
      idea: "count-ways", level: 1,
      typed: [
        { value: 20, why: "You gave all five results, 0 to 4 heads, the same chance. But it's the 16 lists that are equally likely, not the results.", mistake: "all-results-equal", work: ["1 / 5 = 20%"] },
        { value: 50, why: "Two out of four is the average, but that doesn't make the chance one half. You often get 1 or 3 heads too.", mistake: "chance-is-promise", work: ["2 / 4 = 50%"] },
        { value: 6.25, why: "That's the chance of one particular order, like heads, heads, tails, tails. There are six orders with two heads.", mistake: "counted-one-way", work: ["½ × ½ × ½ × ½ = 1/16 = 6.25%"] },
      ],
      solution: ["Each flip can go 2 ways, so there are 2 × 2 × 2 × 2 = 16 lists, all equally likely.", "The row of the triangle for 4 flips is 1 4 6 4 1. Counting from 0 heads, the third number is for 2 heads, so there are 6 lists.", "6 / 16 = 0.375, or 37.5%."],
      sense: "It's the most likely number of heads, and it still fails five times out of eight.",
    },
    // Each seed in a packet sprouts with chance 0.9. You plant 3.
    ohrz6c: {
      idea: "count-ways", level: 2,
      typed: [
        { value: 8.1, why: "That's one order, where the first two sprout and the third one fails. But the seed that fails could also be the first or the second.", mistake: "counted-one-way", work: ["0.9 × 0.9 × 0.1 = 0.081"] },
        { value: 81, why: "That's the chance that two particular seeds both sprout. \"Exactly two\" also means that the third one fails.", mistake: "stopped-early", work: ["0.9 × 0.9 = 0.81"] },
        { value: 90, why: "That's the chance for a single seed. The question is about all three together.", mistake: "counted-one-way", work: ["0.9 = 90%"] },
      ],
      solution: ["Start with one case, where the first two sprout and the third one fails. The seeds don't affect each other, so the chances multiply.", "0.9 × 0.9 × 0.1 = 0.081.", "The seed that fails could be the first, the second or the third. That's three cases, each with the same chance.", "Only one of them can happen at a time, so you add them: 3 × 0.081 = 0.243, or 24.3%."],
      sense: "All three sprout with a chance of 0.9 × 0.9 × 0.9 = 72.9%. That's the usual result, so exactly two has to be well below half.",
    },
    // A walker takes one random step of 1 m each second.
    ho420g: {
      idea: "random-walk", level: 2,
      typed: [
        { value: 300, why: "With three times the time you only get √3 times as far, about 17 m, because random steps mostly undo each other.", mistake: "grows-evenly", work: ["3 × 100 = 300 s"] },
        { value: 30, why: "30 steps would be enough if they all went the same way. For a random walk you have to square the 30.", mistake: "grows-evenly", work: ["30 m, 30 steps, 30 s"] },
        { value: 9, why: "9 is how many times as long it takes. You still have to multiply it by the 100 seconds.", mistake: "stopped-early", work: ["3 × 3 = 9"] },
        { value: 173.2, why: "You took the square root where you need the square. The distance goes with the square root of the time, so the time goes with the square of the distance.", mistake: "upside-down", work: ["√3 × 100 = 173 s"] },
      ],
      solution: ["After N steps the typical distance is √N. That fits what we're told, because √100 = 10.", "Now √N has to be 30.", "So N = 30 × 30 = 900 steps, and with one step a second, that's 900 seconds."],
      sense: "Getting three times as far takes 3 × 3 = 9 times as long. If the walker went straight, it would only take 30 seconds.",
    },
    // You flip 400 coins. About how far from 200 heads is a typical result?
    "3tprtn": {
      idea: "typical-miss", level: 1,
      typed: [
        { value: 20, why: "√400 = 20 is what you typically get for heads minus tails. The number of heads is off by half of that.", mistake: "walk-for-count", work: ["√400 = 20"] },
        { value: 100, why: "100 is the average squared miss, 400 × ½ × ½. You still have to take the square root.", mistake: "stopped-early", work: ["400 × ½ × ½ = 100"] },
        { value: 200, why: "You let the miss grow in step with the number of flips. Most of the ups and downs cancel, so it only grows with the square root.", mistake: "grows-evenly", work: ["½ × 400 = 200"] },
        { value: 0, why: "200 is the average, not a promise. You get exactly 200 heads only about once in 25 tries.", mistake: "chance-is-promise", work: ["Half of 400, so exactly 200"] },
      ],
      solution: ["Heads minus tails is a random walk of 400 steps, so it's typically √400 = 20.", "Every extra head is also a missing tail, so the number of heads is off by only half of that.", "½ × 20 = 10."],
      sense: "Anything from 190 to 210 is ordinary. 230 would be three typical misses away, and worth a second look.",
    },
    // A breath of air holds about 10²² molecules, each moving at random.
    avs0y7: {
      idea: "many-tries", level: 2, options: [{ mistake: "evens-out" }, { mistake: "evens-out" }, null],
      solution: ["Each molecule moves at random, and nothing keeps order among them.", "But the pressure comes from an enormous number of hits, and that number is typically off by about √N, up or down.", "As a fraction that's √N / N = 1/√N. For N = 10²² it's 1 / 10¹¹, or one part in 100 billion.", "So the pressure is steady because there are so many molecules, not because something holds it steady."],
      sense: "With only 100 molecules in the room, the pressure would be jumping up and down by a tenth all the time.",
    },
    // A basketball player makes 80% of her free throws.
    zx8ner: {
      idea: "typical-miss", level: 2,
      typed: [
        { value: 10, why: "½√400 is the rule for a chance of one half. A chance of 80% leaves less to luck.", mistake: "fair-rule-for-all", work: ["½ × √400 = 10"] },
        { value: 64, why: "64 is the average squared miss. Take the square root.", mistake: "stopped-early", work: ["400 × 0.8 × 0.2 = 64"] },
        { value: 80, why: "80 is how many throws she misses on average, N times q. The question is how far her number of hits is from 320.", mistake: "stopped-early", work: ["400 × 0.2 = 80"] },
        { value: 20, why: "√400 is how far a walk with full steps gets, which is heads minus tails for a fair coin. Here you need the miss of a count, and the chance isn't one half.", mistake: "walk-for-count", work: ["√400 = 20"] },
      ],
      solution: ["A throw goes in with p = 0.8 and misses with q = 1 − 0.8 = 0.2.", "One throw has an average squared miss of p q. For 400 throws they add up: 400 × 0.8 × 0.2 = 64.", "The square root of 64 is 8, so 312 or 328 would be a perfectly ordinary season."],
      sense: "It has to be less than the 10 you'd get for a fair coin. A player who never missed wouldn't vary at all.",
    },
    // One coin gives 53 heads in 100 flips. Another gives 5,300 heads in 10,000.
    "80bve1": {
      idea: "many-tries", level: 3, options: [null, { mistake: "share-or-count" }, { mistake: "chance-is-promise" }],
      solution: ["For each coin, ask how far off is normal, and compare.", "For 100 flips the typical miss is ½√100 = 5. This coin is off by 3, so that's ordinary.", "For 10,000 flips the typical miss is ½√10,000 = 50. This coin is off by 300, which is six typical misses.", "Luck almost never does that, so the second coin is the one to suspect."],
      sense: "The same 53% means nothing in 100 flips and a lot in 10,000.",
    },
    // At noon a bus is somewhere along a 10 km road.
    "1dq7p5z": {
      idea: "density", level: 1, options: [{ mistake: "height-is-chance" }, null, { mistake: "height-is-chance" }],
      solution: ["The bus has to be somewhere on the road, so the whole chance, which is the area under the curve, is 1.", "Every place is equally likely, so the curve is flat.", "That means height × 10 km = 1, so the height is 1 / 10 = 0.1 per km."],
      sense: "For a stretch of 2 km, the chance is 0.1 × 2 = 0.2, or one fifth. That makes sense, because 2 km is one fifth of the road.",
    },
    // What is the difference between the chance in a coin flip and the chance in an atom?
    vzr9ms: {
      idea: "quantum-chance", level: 1, options: [null, { mistake: "hidden-cause" }, { mistake: "anything-goes" }],
      solution: ["A coin follows the ordinary laws of motion. If you knew exactly how it was thrown, you could work out how it lands. So its chance is a gap in what we know.", "Two atoms that are exactly alike can still do different things. As far as anyone can tell, there's nothing left to know that would decide it.", "But the fractions follow a law, and we know them very precisely.", "So the difference is where the chance comes from, not how well you can work with it."],
      sense: "Experiments with pairs of particles have ruled out hidden plans, unless something travels faster than light.",
    },
  },
};
