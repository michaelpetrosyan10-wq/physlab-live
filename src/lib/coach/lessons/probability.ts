/** The coach for "Probability". See README.md in the folder above. */
import { area, fromCases, solve } from "../tools";
import type { Random } from "../random";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "evens-out", habit: "cause", name: "Thought something evens things out",
    thinking: "In the long run things do come out even, and you know that. So it seems that something must see to it: after five heads the coin owes you a tail, or the molecules agree among themselves.",
    why: [
      "Where would the coin keep its debt? Put it in your pocket for a week, or lend it to a friend who knows nothing about the five heads. It is the same piece of metal, with two sides as before. Nothing about it has changed.",
      "Yet the share does come out even, and nobody has to help. Suppose you are 5 heads ahead, and then you flip 10,000 more times in the ordinary way. You are still about 5 ahead on average, but 5 in 10,000 is nothing. The early luck is not paid back. It is buried under a crowd.",
    ],
    fix: "Ask what could carry the news from the earlier tries to the next one. If nothing can, the chance is the same as ever.",
    always: "Luck is never paid back. It is only buried under more tries.",
  },
  {
    id: "streak", habit: "everyday", name: "Thought a streak goes on",
    thinking: "Someone who has won five times will probably win again. Among people that is often true, because they have skill, or a good day. So a run of heads looks like a sign, too.",
    why: [
      "With people something lies behind the run: skill is there before the next try as well. A fair coin has no skill and no good day. Behind its run lies nothing at all.",
      "Runs are more common than one thinks. Flip a coin 100 times and write it down. You will most likely find a run of six or more somewhere. Yet right after a run of heads, tails comes as often as heads. Try it.",
    ],
    fix: "Ask what stays the same from one try to the next. Only a cause that lasts can make a streak go on.",
    always: "A run in a fair game is no sign of anything.",
  },
  {
    id: "share-of-place", habit: "names", name: "Read a chance as a piece of something",
    thinking: "A percentage is usually a piece of something you can point at: 30% of a cake, of a city, of the people who are sick. So a chance seems to be a piece of the thing in front of you, and you took the first share that lay there.",
    why: [
      "Look at a coin. Its chance of heads is 50%, and that does not mean that half of the coin will show heads. It shows heads or it does not. The 50% can be seen only when you flip it many times.",
      "With the rain it is the same. Tomorrow it rains at your door, or it does not. Collect a hundred days on which the forecast said 30%, and rain will have come on about thirty of them.",
      "So always ask: a share of what? Three heads in four flips are 75% of the flips. But the chance of that is only 25%, because 4 of the 16 equally likely lists look so.",
    ],
    fix: "Turn the percentage into a sentence that begins with \"Out of a hundred such cases\". Then ask which cases are meant.",
    always: "A chance counts cases. Say: out of a hundred such cases, about so many.",
  },
  {
    id: "chance-is-promise", habit: "names", name: "Took a chance for a promise",
    thinking: "A number like 30%, or \"half of them on average\", sounds like a statement about what will happen. So it gets rounded to a yes, a no, or an exact count.",
    why: [
      "Someone tells you that a die shows a six with a chance of 17%. That is far below half. If you made it a \"no\", you would never expect a six at all, and every board game would prove you wrong within minutes.",
      "The average is no promise either. Flip 4 coins again and again. Two heads is the average, and still you get another number more often than two. Do it ten times, and you will see 1 and 3 on the table as well.",
    ],
    fix: "Leave the number as it is. It says how often something happens in many tries, and nothing certain about one of them.",
    always: "A chance never says yes or no. It says how often.",
  },
  {
    id: "counted-one-way", habit: "part", name: "Counted only one of the ways",
    thinking: "You worked out one case, such as heads first and then tails, and did it right. It feels complete, because it does lead to the result in question. But it is not the only case that does.",
    why: [
      "Two people each flip a coin. What is the chance of one head and one tail? You might say ½ × ½ = ¼. But there are two ways: the first has the head, or the second has it. Together that is a half. Flip two coins twenty times, and you will see a mixed pair about ten times.",
      "With three seeds of which exactly one fails, any of the three can be the one. Each of these cases is just as likely, so there are three of them to add.",
    ],
    fix: "After you have one case, ask: in how many different orders could the same result have come about? Multiply by that number.",
    always: "One order found? Ask how many other orders give the same result.",
  },
  {
    id: "all-results-equal", habit: "names", name: "Gave every result the same chance",
    thinking: "With four coins there can be 0, 1, 2, 3 or 4 heads. That is five results, so each one seems to get a fifth. For the six sides of a die the same thought is right.",
    why: [
      "Roll two dice and add them. There are eleven possible sums, from 2 to 12. But everybody who has played with two dice knows that 7 comes all the time and 12 hardly ever. A 12 needs two sixes. A 7 can come as 1 and 6, 2 and 5, 3 and 4, and the other way around.",
      "What is equally likely are the single lists, such as heads, tails, tails, heads. A result that many lists lead to is more likely than one that only a single list leads to.",
    ],
    fix: "Go down to the smallest cases that are equally likely, the full lists. Count how many of them give your result.",
    always: "Count the lists, not the results.",
  },
  {
    id: "added-chances", habit: "adding", name: "Added where chances multiply",
    thinking: "Two tries, twice the chance: that sounds fair, and for very small chances it is nearly right. So it is tempting to add up the chances of all the tries.",
    why: [
      "Take it one step further. The chance of heads is ½. With two flips you would have ½ + ½ = 1, so at least one head for sure. But two tails happen all the time, once in four tries. With three flips you would even get more than certain.",
      "\"This and also that\" cuts the crowd down twice. Of 100 families, about 50 have a girl first. Of these 50, about 25 have a girl again. So for both together you multiply.",
    ],
    fix: "Say it in words. \"This and then that\" means multiply. \"This way or that way\", when both cannot happen at once, means add.",
    always: "\"And\" multiplies. \"Or\" adds, but only for cases that cannot meet.",
  },
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Three times the steps, three times as far. Ten times the people, ten times as exact. More room, more motion. So many things in daily life grow side by side that it is the first thing anybody would try.",
    why: [
      "A random walk undoes much of its own work. Flip a coin and walk one step right for heads, one step left for tails. After four flips you could be 4 steps away, but only if all four agree. Mostly you are 2 away, or back at the start.",
      "That is why the typical distance goes with the root. 100 steps take you about 10 away, and 400 steps not 40 but 20. To get twice as far, you need four times the steps.",
      "And some pairs go opposite ways. Squeeze the end of a garden hose, and the water shoots out faster, not slower. An electron in a narrower space moves more wildly, not less.",
    ],
    fix: "Ask how the two are tied together. Where random ups and downs add up, it is the root: three times as far takes three times three as many steps. For place and momentum it is the other way around: one narrower, the other wider.",
    always: "Double one thing: does the other double, follow the root, or shrink?",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "Your number is right and belongs to the way. It took some work to get there, and so it feels like the answer. One step was still missing.",
    why: [
      "Give the number its name. \"6 lists have two heads\" is true, but a number of lists is not a chance. \"The average squared miss is 64\" is true, but a squared miss is not a miss.",
      "A quick look at the size helps as well. A player who throws 400 times and hits 320 on average will not usually be off by 64. That would be 256 or 384, a different player altogether.",
    ],
    fix: "Say what your last number is, in words, and compare that with the last sentence of the question.",
    always: "Name your last number. Is it what the question wants?",
  },
  {
    id: "walk-for-count", habit: "names", name: "Mixed the walk with the count",
    thinking: "Two rules look nearly alike, √N and ½√N. One tells how far the walker is from the start, which is heads minus tails. The other tells how far the number of heads is from its middle. You used the one that belongs to the other question.",
    why: [
      "Try it with small numbers. In 10 flips you get 6 heads and 4 tails. The walker is at 6 − 4 = 2. But the number of heads is only 1 more than the 5 you expected.",
      "Each head too many is also a tail too few. So the lead counts every surplus head twice, and the miss in the heads is half of the lead.",
    ],
    fix: "Ask whether the question means the lead, heads minus tails, or the number of heads. The lead is √N, the heads are off by ½√N.",
    always: "Lead: √N. Number of heads: half of that.",
  },
  {
    id: "fair-rule-for-all", habit: "limits", name: "Used a rule where it does not fit",
    thinking: "You used a rule that you know well: ½√N from the fair coin, 1/6 from the die, \"chance has no memory\", or \"many tries make it sure\". Each of them is right in its place. But here something is different, and the rule does not say so by itself.",
    why: [
      "½√N is for a chance of one half. Think of a player who hits every single throw, with a chance of 1. In 400 throws she hits 400, always. But ½√400 would say that she is usually off by 10. The full rule √(N p q) knows better: with q = 0 the miss is 0.",
      "1/6 is for a die about which you know nothing. If a friend peeks and says that it is not a one, only five sides are left. And a bag from which a ball was taken is another bag, though balls remember nothing.",
    ],
    fix: "Ask what the rule takes for granted: a chance of one half, nothing known, nothing changed. If one of these is not so, start from the cases as they are now. For the typical miss, √(N p q) works for every chance.",
    always: "Before you use a rule, ask what it takes for granted.",
  },
  {
    id: "share-or-count", habit: "names", name: "Mixed up the share and the count",
    thinking: "How many, and what share: both belong to the same tries, and one is worked out from the other. So it is easy to say of the one what is true of the other. And 53% looks like 53%, whether it comes from 100 flips or from 10,000.",
    why: [
      "The two go opposite ways. In 100 flips you are typically off by 5 heads, which is 5%. In 10,000 flips you are off by 50 heads, but that is only 0.5%. The count drifts away while the share settles down.",
      "So the same share can mean very different things. Three heads too many in 100 flips happen all the time. Three hundred too many in 10,000 hardly ever happen to a fair coin.",
    ],
    fix: "Write down both, the miss as a number and the miss as a share, and look at which of them the question asks for.",
    always: "More tries: the count strays farther, the share comes closer.",
  },
  {
    id: "height-is-chance", habit: "names", name: "Took the density for a chance",
    thinking: "The curve is high where a place is likely, so its height looks like the chance of being there. Then 1 comes to mind, because the thing must be somewhere, or 0, because no single point has a chance.",
    why: [
      "Look at the unit. A chance is a plain number, but a density is a chance per kilometer or per second. It is like the price of cloth: 5 dollars a meter is not what you pay. You pay 5 times the length you take.",
      "A height may even be larger than 1. If a bus is sure to be on a stretch of 100 m, which is 0.1 km, its density there is 10 per km. No chance is ever 10. But 10 × 0.1 is 1, as it must be.",
    ],
    fix: "Multiply the height by the width of the stretch. Only the area under the curve is a chance, and the whole area is 1.",
    always: "Height times width is the chance. Never read it from the height alone.",
  },
  {
    id: "hidden-cause", habit: "picture", name: "Looked for a hidden cause in the atom",
    thinking: "Behind every coin there is a hand, a spin and a gust of air. If we knew them all, there would be no chance left. So it is natural to think that atoms, too, only hide something from us: a cause, or a track that is too quick to follow.",
    why: [
      "Many people thought so, Einstein among them. But it can be tested. If each particle carried a hidden plan with its answers, two particles that were made together would agree in certain ways more or less often than quantum mechanics says.",
      "The tests have been done with greater and greater care, and the hidden plan lost each time. A better microscope would not help. There seems to be nothing there for it to find, unless influences travel faster than light.",
    ],
    fix: "Keep two kinds of chance apart. With coins and gases we do not know enough. With atoms the chance is a part of the law itself.",
    always: "Coin: we do not know. Atom: there seems to be nothing more to know.",
  },
  {
    id: "anything-goes", habit: "limits", name: "Took chance for lawlessness",
    thinking: "If a single event cannot be predicted, then it seems that nothing can be predicted, and that physics gives up here. In daily talk \"random\" does mean \"anything goes\".",
    why: [
      "Ask an insurance company. Nobody can say whose house will burn this year. How many houses will burn in a large country can be said quite well, and the company lives on that.",
      "Atoms are far more numerous than houses, and their chances are known far better. No one can say when one atom of carbon-14 will change. But that half of them change in 5,700 years is so sure that we date old wood with it.",
    ],
    fix: "Ask what is meant: one single event, or the share of many. The first is open, and the second is often known very exactly.",
    always: "One event is open. The share of many follows a strict law.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, and then divided where you should multiply, or the other way around. With shares below 1 this is easy to miss, because dividing by them makes things larger.",
    why: [
      "Check it with a case you know. A road of 10 km, each place equally likely: the chance per kilometer has to be a tenth, for ten of them must make 1. With 10 per kilometer the whole road would give 100.",
      "Or let one number grow in your head. More people asked must make a poll more exact. If your way makes it worse, turn it over.",
    ],
    fix: "Say it in words before you calculate: if this gets larger, does the answer get larger or smaller?",
    always: "Try it with an easy case whose answer you know already.",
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
      right: { value, why: `The two dice can fall in 6 × 6 = 36 equally likely ways, and ${c} of them make ${s}: ${c} / 36 = ${num(value)}%.` },
      wrong: [
        { value: 100 / 11, why: "You gave each of the 11 sums from 2 to 12 the same chance. The 36 ways to fall are equally likely, and the sums are not.", mistake: "all-results-equal", work: [`1 / 11 = ${num(100 / 11)}%`] },
        { value: (100 * kinds) / 36, why: `You counted ${here[0].join(" + ")} and left out ${[...here[0]].reverse().join(" + ")}. Those are two different ways to fall: imagine a red die and a blue one.`, mistake: "counted-one-way", work: [`${kinds} / 36 = ${num((100 * kinds) / 36)}%`] },
        { value: c, why: `${c} is the number of ways to get ${s}. Divide it by the 36 ways that there are.`, mistake: "stopped-early", work: [`${written}: ${many(c, "way")}`] },
      ],
      typed: { unit: "%", hint: "Imagine a red die and a blue one. In how many ways can the two fall, and how many of these have the right sum?" },
      solution: ["Imagine a red die and a blue one. For each of the 6 sides of the red one the blue one has 6, so there are 6 × 6 = 36 ways to fall, all equally likely.", `The sum ${s} comes from ${written}, with the red die first. That makes ${c}.`, `${c} / 36 = ${num(c / 36)}, which is ${num(value)}%.`],
      sense: s === 7 ? "7 is the most likely sum of all, because every side of the red die has a partner that makes 7." : `The sum 7 has 6 ways, more than any other. ${s} lies ${many(Math.abs(s - 7), "step")} away from it, and each step costs one way.`,
      proof: () => { let hits = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) hits++; return hits / 0.36; },
    };
  }
  const sums = Array.from({ length: 13 - s }, (_, i) => s + i), counts = sums.map((q) => pairsWith(q).length), all = counts.reduce((a, b) => a + b), value = (100 * all) / 36;
  return {
    question: `In a board game ${who} needs a sum of ${s} or more with two dice. What is the chance of that, in percent?`,
    right: { value, why: `The sums ${sums.join(", ")} have ${counts.join(" + ")} = ${all} ways among the 36: ${all} / 36 = ${num(value)}%.` },
    wrong: [
      { value: (100 * c) / 36, why: `That is the chance of exactly ${s}. The larger sums will do as well.`, mistake: "counted-one-way", work: [`${c} / 36 = ${num((100 * c) / 36)}%`] },
      { value: (100 * sums.length) / 11, why: "You gave each of the 11 sums from 2 to 12 the same chance. Sums near 7 come much more often than those at the ends.", mistake: "all-results-equal", work: [`${sums.length} / 11 = ${num((100 * sums.length) / 11)}%`] },
      { value: 100 - value, why: "That is the chance of falling short. Take it from 100%.", mistake: "stopped-early", work: [`${36 - all} / 36 = ${num(100 - value)}%`] },
    ],
    typed: { unit: "%", hint: "Go through the sums that will do. In how many ways can two dice, a red one and a blue one, make each of them?" },
    solution: ["A red die and a blue one can fall in 6 × 6 = 36 ways, all equally likely.", `Count the ways for each sum that will do: ${sums.map((q, i) => `${q} has ${counts[i]}`).join(", ")}.`, `These cases cannot happen together, so add them: ${counts.join(" + ")} = ${all}.`, `${all} / 36 = ${num(all / 36)}, which is ${num(value)}%.`],
    sense: s > 7 ? "The large sums have few ways, so the chance is below one half." : "The middle and the whole upper side belong to it, so the chance is above one half.",
    proof: () => { let hits = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b >= s) hits++; return hits / 0.36; },
  };
}

/** The least spread of the speed, worked out from Heisenberg's rule. */
function leastSpeed(r: Random): Made {
  const [thing, m, places, unit, per, sense] = r.pick([
    ["An electron, 9 × 10⁻³¹ kg,", 9e-31, [5e-11, 1e-10, 2e-10, 5e-10, 1e-9, 5e-9], "km/s", 1000, "A jet makes a quarter of a kilometer in a second. This is why nobody can follow an electron in so small a space along a track."],
    ["A proton, 1.7 × 10⁻²⁷ kg,", 1.7e-27, [5e-12, 1e-11, 2e-11, 5e-11], "m/s", 1, "In the same space the speed of an electron would be about 1,900 times as uncertain, because it is so much lighter."],
    ["A carbon atom, 2 × 10⁻²⁶ kg,", 2e-26, [2e-12, 4e-12, 5e-12, 1e-11], "m/s", 1, "So an atom in a crystal can never be quite still, not even in the deepest cold."],
  ] as const), x = r.pick(places), speed = 0.5e-34 / (m * x), value = speed / per;
  return {
    question: `${thing} is held in a small space, so that its place is uncertain by only ${num(x)} m. By how much is its speed uncertain, at the least? Take ħ = 10⁻³⁴ joules times seconds.`,
    right: { value, why: `Δv is at least ½ ħ / (m Δx) = ½ × 10⁻³⁴ / (${num(m)} × ${num(x)}) = ${num(speed)} m/s${per === 1 ? "" : `, or ${num(value)} km/s`}.` },
    wrong: [
      { value: 2 * value, why: "You used the whole ħ. The smallest product of the two spreads is half of it.", mistake: "stopped-early", work: [`10⁻³⁴ / (${num(m)} × ${num(x)}) = ${num(2 * speed)} m/s`] },
      { value: 0.5e-34 / x, why: "That is the spread of the momentum, in kg·m/s. Divide it by the mass to get the speed.", mistake: "stopped-early", work: [`½ × 10⁻³⁴ / ${num(x).includes("×") ? `(${num(x)})` : num(x)} = ${num(0.5e-34 / x)}`] },
      { value: 1 / speed, why: "You divided the wrong way around. A smaller mass and a smaller space must give a larger spread of the speed.", mistake: "upside-down", work: [`${num(m)} × ${num(x)} / (½ × 10⁻³⁴) = ${num(1 / speed)}`] },
    ],
    typed: { unit, hint: `Δx × Δp is at least ħ / 2, and Δp is m × Δv.${per === 1 ? "" : " The answer is wanted in kilometers per second."}` },
    solution: ["The rule says that Δx × Δp is at least ħ / 2. And momentum is mass times velocity, so Δp = m Δv.", "Divide by m and by Δx: Δv is at least ½ ħ / (m Δx).", `Below the line: ${num(m)} × ${num(x)} = ${num(m * x)}.`, `½ × 10⁻³⁴ / (${num(m * x)}) = ${num(speed)} m/s${per === 1 ? "." : `, which is ${num(value)} km/s.`}`],
    sense,
    proof: () => solve((v) => (x * m * v) / 0.5e-34 - 1, 0, 1e9) / per,
  };
}

/** Situations about chance in the atom, for the last idea. */
const ATOM_CASES = fromCases({
  1: [
    (r) => {
      const [coin, how] = r.pick([["a coin flip", "the push of the thumb, the height and the air"], ["a roll of a die", "the throw, the table and every edge"], ["the drawing of the lottery", "every ball, its path and every bump"], ["a spin of a roulette wheel", "the wheel, the ball and the hand"]] as const), who = r.pick(PEOPLE);
      return {
        question: `${who} compares ${coin} with an atom that will fall apart at some time. Suppose one knew everything there is to know in advance. Which of the two could one predict?`,
        right: [`Only the first. For the atom a chance would remain`, `The one is hard to predict because ${how} are not known well enough. In the atom there seems to be nothing hidden that one could know.`],
        wrong: [["Both, for nothing happens without a cause that one could find", "That sounds natural, and it has been tested with atoms. No hidden plan that could work has been left over.", "hidden-cause"], ["Neither, because chance is chance", `The first follows the ordinary laws of motion. Knowing ${how} exactly, one could work it out.`, "anything-goes"]],
        solution: [`In ${coin} the chance comes from what we do not know: ${how}.`, "Two atoms that are alike in every way can fall apart at quite different times.", "So for the atom the chance stays, even with all the knowledge there is."],
        sense: "There are machines that flip a coin so evenly that it always lands the same way up. Nobody has built one for atoms.",
        because: "Take a thousand atoms made alike. If a hidden cause decided, some way of making them more alike should make them go together. It never does.",
      };
    },
    (r) => {
      const what = r.pick(["an electron in a hydrogen atom", "an electron in a helium atom", "the electron in an atom of heavy hydrogen"]);
      return {
        question: `A picture shows ${what} as a cloud, thick in the middle and thin outside. What does the thickness of the cloud stand for?`,
        right: ["How likely it is to find the electron at each place", "Where the cloud is thick, one would find it often. It is a map of chances."],
        wrong: [["Bits of the electron, which is spread out like smoke", "Whenever it is found, it is found whole, with all its charge at one place. The cloud says where that is likely to happen.", "share-of-place"], ["The path of the electron, blurred because it moves so fast", "Then a very fast camera would show a track. No track is there to be photographed, and only chances can be given.", "hidden-cause"]],
        solution: ["The cloud is a probability density: chance for each bit of room.", "Look for the electron many times in atoms made alike, and mark each find with a dot.", "The dots are dense where the cloud is thick."],
        sense: "Each single dot is a surprise. The picture made of a million dots is not.",
        because: "If it were smoke, half of the cloud would hold half of the charge. No measurement has ever found half an electron.",
      };
    },
    (r) => {
      const [one, many_, n] = r.pick([["when one certain atom of them does", "how many atoms in a gram of radium fall apart in a year", "about 1 in 2,300"], ["where the next one lands", "which share of a million electrons lands on each part of a screen", "the bright and dark stripes"], ["whether the next one does", "which share of a million light particles goes through a half-silvered mirror", "one half"]] as const);
      return {
        question: `Quantum mechanics is a theory of chances. Somebody wants to know two things: first ${many_}, and second ${one}. What can the theory tell?`,
        right: ["The first, but not the second", `Single events are open. The shares follow exact laws, here ${n}.`],
        wrong: [["Neither, because everything is random", "Random does not mean without a law. The shares come out the same each time.", "anything-goes"], ["Both, if the instruments are good enough", "The single event stays open with any instrument. Nothing seems to exist that would tell it in advance.", "hidden-cause"]],
        solution: ["Ask about one event or about many.", "For a single event the theory gives only a chance.", "For a great number the share is as good as certain, for luck shrinks as 1/√N."],
        sense: "The predicted shares have been tested to many digits. Lasers and computer chips are built on them.",
        because: "Do the experiment twice with a million each. The two lists of single events have nothing in common, and the shares agree.",
      };
    },
  ],
  2: [
    (r) => {
      const k = r.pick([2, 3, 5, 10, 100]), who = r.pick(["An electron", "A proton", "An atom"]);
      return {
        question: `${who} sits in a tiny trap. Its place is uncertain by Δx, and its momentum by the least that is possible. Now the trap is made ${times(k)} as wide. What does the least spread of the momentum do?`,
        right: [`It gets ${k} times smaller`, `Δx × Δp has the fixed lower limit ħ / 2. If Δx is ${times(k)} as large, Δp may be ${k} times smaller.`],
        wrong: [[`It gets ${times(k)} as large, because more room means more uncertainty`, "More room means less knowledge about the place. In return the motion can be known better.", "grows-evenly"], ["It stays the same, because ħ / 2 is a fixed number", "That number is fixed, and you need it. But it belongs to the product of both spreads. Change the one, and the least value of the other changes.", "stopped-early"]],
        solution: ["The rule is Δx × Δp ≥ ħ / 2.", `Δx becomes ${times(k)} as large.`, `So the least Δp becomes ħ / 2 divided by a number ${times(k)} as large. It is ${k} times smaller.`],
        sense: "In a very wide trap a particle can be nearly at rest. In an atom it cannot.",
        because: "A long wave train has many crests, and its wavelength is sharp. A short one has few, and its wavelength is vague. The wavelength belongs to the momentum.",
      };
    },
    (r) => {
      const [thing, mass, name] = r.pick([["a grain of sand of a millionth of a kilogram", "10⁻⁶ kg", "grain"], ["a soccer ball of 0.4 kg", "0.4 kg", "ball"], ["a mosquito of two millionths of a kilogram", "2 × 10⁻⁶ kg", "mosquito"], ["a car of 1,000 kg", "1,000 kg", "car"]] as const);
      return {
        question: `The uncertainty rule holds for everything. Why does nobody notice it with ${thing}?`,
        right: [`Because of its large mass the speed is uncertain by far too little to notice`, "Δp = m × Δv. The same small Δp makes a tiny Δv, if m is large."],
        wrong: [[`Its speed is more uncertain than that of an electron, but the size of the ${name} hides it`, "It is less uncertain. The same least Δp gives a heavy thing a much smaller Δv.", "grows-evenly"], [`Because we can measure a ${name} exactly, and an electron not yet`, "Nobody measures anything exactly. And for the electron the limit is not a matter of better instruments.", "hidden-cause"]],
        solution: ["The least spread of the momentum is Δp = ħ / (2 Δx), and ħ is tiny, about 10⁻³⁴.", `Momentum is mass times velocity, so Δv = Δp / m. With m = ${mass} this gets smaller still.`, "What is left is far below anything one could measure.", "An electron has 9 × 10⁻³¹ kg. There the same Δp makes a huge Δv."],
        sense: "Know the place of a soccer ball to the width of an atom, and its speed need be uncertain only by about 10⁻²⁴ m/s.",
        because: "Imagine a series of things, each ten times heavier than the last, from the electron upward. The spread in speed falls ten times at each step, and long before the grain of sand it is out of sight.",
      };
    },
    (r) => {
      const n = r.pick([100, 1000, 10000]), [thing, does, not] = r.pick([["atoms", "have fallen apart", "have not"], ["light particles", "go through a glass plate", "are thrown back"], ["electrons", "land in the left stripe", "land elsewhere"]] as const);
      return {
        question: `${num(n)} ${thing} are prepared in exactly the same way. In the end some ${does}, and the others ${not}. What does this tell us?`,
        right: ["Equal beginnings can have different ends. Only the shares are fixed", "That is the kind of chance that quantum mechanics speaks of."],
        wrong: [["They were not quite equal. Something small must have differed", "That was the natural guess, and Einstein's too. But the experiments that could have shown such hidden differences spoke against them.", "hidden-cause"], ["Nothing. If equal things behave differently, there are no laws", "There is a law, and a strict one. It fixes how large each share is.", "anything-goes"]],
        solution: ["In everyday physics the same beginning leads to the same end.", "With atoms it does not. The same preparation gives now this result, now that one.", "Repeat it with another set, and the shares are the same again. So the law is about the shares."],
        sense: `With ${num(n)} of them the share is off by about ${num(50 / Math.sqrt(n), 2)} percentage points or less, just as with coins.`,
        because: "If a small difference decided, one could sort them by it beforehand. Nobody has ever found a way to sort them.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE);
      return {
        question: `${who} asks: "If an electron is pulled toward the nucleus, why does it not fall in and stay there?" What does the uncertainty rule say?`,
        right: ["Squeezed into so small a space, it would need a huge spread of momentum, and so a lot of energy", "The atom settles at the size where pulling in and spreading out are in balance."],
        wrong: [["It flies around too fast on its track to fall in", "On a track it would give off light and lose its energy at once. There is no neat track.", "hidden-cause"], ["It could fall in at any time. We are only lucky so far", "Every atom in the world would have had billions of years for it. The size of atoms is fixed by law and not by luck.", "anything-goes"]],
        solution: ["Closer to the nucleus means a smaller Δx.", "Then Δp must be larger, so the electron moves more wildly, and that takes energy.", "At some size it costs more to squeeze it further than the pull of the nucleus gives.", "There the atom is stable, about 10⁻¹⁰ m across."],
        sense: "All hydrogen atoms are equally large for this reason, here and in the farthest galaxy.",
        because: "Make ħ zero in your head, and nothing would hold the electron up. All matter would collapse. The size of atoms comes from ħ.",
      };
    },
  ],
  3: [
    (r) => {
      const [heavy, light, ratio] = r.pick([["a proton", "an electron", "1,800"], ["a neutron", "an electron", "1,800"], ["a carbon atom", "a proton", "12"], ["a muon", "an electron", "207"]] as const);
      return {
        question: `${capital(light)} and ${heavy}, about ${ratio} times heavier, are held in traps of the same width. How do the least spreads of their speeds compare?`,
        right: [`The lighter one's is about ${ratio} times as large`, "The least Δp is the same for both, since Δx is the same. The speed is Δp divided by the mass."],
        wrong: [["They are the same, because the traps are equally wide", "The spreads of the momentum are the same. For the speed the mass comes in.", "stopped-early"], [`The heavier one's is about ${ratio} times as large`, "A heavier thing gets less speed from the same momentum, not more.", "upside-down"]],
        solution: ["The same Δx gives the same least Δp = ħ / (2 Δx) for both.", "Momentum is mass times velocity, so Δv = Δp / m.", `The mass differs by a factor of about ${ratio}, so Δv does too, the other way around.`],
        sense: "That is why the nuclei in a molecule sit at fairly definite places, while the electrons around them are clouds.",
        because: "Give a loaded cart and an empty one the same push. The empty one shoots off, and the loaded one hardly moves.",
      };
    },
    (r) => {
      const lo = r.pick([1, 2]);
      return {
        question: `The cloud of the electron in hydrogen is thickest right at the nucleus. Yet the most likely distance from the nucleus is ${lo === 1 ? "not zero, but 0.053 nm" : "0.053 nm, some way out"}. How does this fit together?`,
        right: ["Close in there is hardly any room. A shell farther out is thinner filled, but much larger", "The chance for a distance is the thickness of the cloud times the size of the whole shell there."],
        wrong: [["The electron goes around at that distance and only passes through the middle", "It has no such track. One finds it now here, now there, also much closer and much farther out.", "hidden-cause"], ["One of the two must be wrong, because the thickest place is the most likely one", "It is the most likely place for a tiny box of a given size. But one distance has many such boxes, and near the center only a few.", "height-is-chance"]],
        solution: ["The cloud gives the chance for each little box of room, wherever it is.", "All boxes at the same distance form a shell, and its area grows with the square of the distance.", "At the nucleus the shell has no size at all, so the chance for that distance is zero.", "Farther out the shells grow while the cloud thins out. In between, at 0.053 nm, the product is largest."],
        sense: "Think of people in a round stadium with the crowd thickest around the stage. Most of them still stand well away from it.",
        because: "Throw darts that gather around the bull's eye. Very few hit the exact center, though the holes are densest there.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), item = r.pick(["two light particles", "two electrons"]);
      return {
        question: `${who} has an idea: "Perhaps ${item} that are made together carry hidden notes about how they will answer each measurement." Has this been tested?`,
        right: ["Yes. Such notes would limit how closely the answers can be tied together, and nature goes beyond that limit", "So notes that are fixed in advance and act only on the spot are ruled out."],
        wrong: [["No, because hidden notes can never be tested", "One need not read the notes. It is enough to compare very many pairs of answers, and that has been done.", "hidden-cause"], ["Yes, and the notes were found", "The opposite came out. The answers are tied together more closely than any notes of that kind would allow.", "hidden-cause"]],
        solution: ["If each of the two carried its answers along, one could count how often pairs must agree at different settings.", "John Bell showed in 1964 that this gives a limit.", "Quantum mechanics breaks this limit, and the experiments agree with quantum mechanics.", "Whoever wants hidden causes all the same must let something act faster than light, or give up the free choice of the settings."],
        sense: "The Nobel Prize of 2022 was given for these experiments.",
        because: "Try to write such notes yourself for three settings and two answers. Whatever you write, you cannot get all the measured shares at once.",
      };
    },
    (r) => {
      const [part, wide] = r.pick([["an atom", "10⁻¹⁰ m"], ["a nucleus", "10⁻¹⁴ m"]] as const), nucleus = part === "a nucleus";
      return {
        question: `If an electron were shut into a space as small as ${part}, ${wide} across, what would its ${nucleus ? "motion" : "speed"} be like?`,
        right: [nucleus ? "So wild that it could not be held there" : "Uncertain by about a million meters a second", nucleus ? "The space is ten thousand times narrower than an atom, so the momentum spreads ten thousand times more. The pull of the nucleus is too weak for that." : "Δv = ħ / (2 m Δx). The mass of the electron is so small that a huge spread comes out."],
        wrong: [["Exactly known, because we know so well where it is", "It is just the other way around. A sharp place costs a sharp motion.", "upside-down"], ["Very small, because a small space leaves room only for small motions", "For a marble in a box that sounds right. For a wave the small box means a short wave, and that means a large momentum.", "grows-evenly"]],
        solution: [nucleus ? "Δp is at least ħ / (2 Δx), and that is ten thousand times more than in an atom." : "Δp is at least ħ / (2 Δx).", nucleus ? "Divided by the mass of the electron that would be a speed far above the speed of light. Nothing goes so fast, and the simple rule p = m v no longer holds up there." : "Divide by the mass of the electron, 9 × 10⁻³¹ kg, to get the spread of its speed.", nucleus ? "What it means is an electron at nearly the speed of light, with an enormous energy. The electric pull of the nucleus cannot hold that." : "With Δx of about half of 10⁻¹⁰ m that is ½ × 10⁻³⁴ / (5 × 10⁻¹¹ × 9 × 10⁻³¹), about 10⁶ m/s."],
        sense: nucleus ? "This was a good argument, around 1930, that nuclei hold no electrons. Then the neutron was found." : "That is about a third of a percent of the speed of light. Compared with a jet it is several thousand times as fast.",
        because: "The smaller the box, the shorter the wave that fits in. A short wave belongs to a large momentum, to one side or the other.",
      };
    },
  ],
});

const ideas: Idea[] = [
  {
    id: "what-chance-means", name: "What a chance tells you", concept: true,
    spot: "Somebody gives a chance or an average in words, and the question is what it means, what it does not promise, or for whom it holds.",
    teach: [
      "Think of a baker who has sold rolls for years. She cannot say whether the next customer buys one. But she knows that about seven in ten do, and so she bakes 70 for a hundred customers and is seldom far off. That \"seven in ten\" is a chance. It is no use for one customer, and very good for a hundred.",
      "So translate every chance into a crowd. 30% rain: of a hundred such days, about thirty are wet. The one day tomorrow will be wet or dry, and neither would prove the forecast wrong.",
      "A chance also belongs to somebody who knows certain things. Draw a card and hold it so that only you can see it. For your friend the chance of a heart is still one in four. For you it is 0 or 1. The card is the same. What each of you knows is not.",
      "And \"about\" is a part of the answer. Out of a hundred such days there will be 26 wet ones, or 33, and only now and then exactly 30.",
    ],
    see: {
      demo: { plot: "tosses" },
      guess: "A forecast says 30% on ten different days. Set the number of tries to 10 and the chance to 0.3. How likely is it that exactly 3 of the 10 days are wet? Guess first: nearly sure, about half, or less?",
      saw: "Only about 0.27, or 27%. Three wet days is the most likely number, and still two others beside it, 2 and 4, are nearly as common. The average is the middle of a hill, and not a promise.",
    },
    plan: [
      "Say the chance as a sentence: out of a hundred such cases, about so many.",
      "Ask which cases are meant: which days, which people, which throws.",
      "Ask who is speaking, and what that person knows.",
      "Do not turn it into a yes or a no, and do not expect the average to come out exactly.",
    ],
    say: {
      ask: "The forecast said 80% rain, and it stayed dry. Was the forecast wrong?",
      points: ["80% means about eight in ten such days", "So about two in ten stay dry", "One day cannot show whether the number was good", "Collect many days with 80% and count the wet ones"],
      model: "One dry day does not show that. The forecast said that of ten days like this about eight are wet, so two dry ones are part of the deal. This was perhaps one of them. To test the forecaster I would collect all the days with 80% and count. If about eighty of a hundred were wet, the forecasts are good.",
    },
    step: "Chance is a kind of knowledge",
    make: fromCases({
      1: [
        (r) => {
          const p = r.pick([10, 20, 30, 40, 60, 70, 80, 90]), town = r.pick(["your town", "the mountains", "the coast"]), low = p < 50;
          return {
            question: `The forecast for ${town} says: ${p}% chance of ${r.pick(["rain", "snow", "fog"])} tomorrow. Which sentence says the same?`,
            right: [`Of a hundred days with such a forecast, about ${p} turn out that way`, "A chance is about many such cases. For a single day it only says how sure one can be."],
            wrong: [[`It will happen on ${p}% of the land`, "The number does not cut up the map. At your door it will happen or not.", "share-of-place"], [low ? "It will not happen, because that is less than half" : "It will happen, because that is more than half", low ? `Then the number would be 0%. About ${p} in a hundred such days do turn out that way.` : `Then the number would be 100%. On about ${100 - p} of a hundred such days it does not come.`, "chance-is-promise"]],
            solution: ["Tomorrow comes only once, so nobody can see a percentage in it.", `Collect many days on which the forecast said ${p}%.`, `If the forecasts are good, it happened on about ${p} out of every hundred of them.`],
            sense: "Forecasters are tested in just this way, by going back over thousands of forecasts.",
            because: `Someone who bets on it with fair odds of ${p} to ${100 - p}, again and again on such days, comes out even.`,
          };
        },
        (r) => {
          const p = r.pick([60, 70, 80, 90]), n = r.pick([10, 50, 100, 200]), e = (p * n) / 100, what = r.pick([["A medicine helps P% of all patients.", "patients", "are helped"], ["A vaccine protects P% of all people who get it.", "people", "are protected"], ["Of the seeds of a certain flower, P% sprout.", "seeds", "sprout"], ["Of the batteries of a new kind, P% last five years.", "batteries", "last that long"]] as const);
          return {
            question: `${what[0].replace("P", String(p))} How many of the next ${n} ${what[1]} ${what[2]}?`,
            right: [`About ${e}, give or take a few`, "The chance gives the middle. Luck moves the number a little to one side."],
            wrong: [[`Exactly ${e}`, "That is the average over many groups. A single group misses it more often than it hits it.", "chance-is-promise"], [`All ${n}, since ${p}% is much more than half`, `Then the chance would be 100%. About ${100 - p} in a hundred are left out.`, "chance-is-promise"]],
            solution: [`${p}% of ${n} is ${e}. This is what you expect on average.`, "Each one is a little lottery of its own, so the number changes from group to group.", `Most groups come out near ${e}. But more often than not they miss ${e} itself by a little.`],
            sense: "The larger the group, the closer the share comes to the expected one.",
            because: `Take two groups of ${n}. If both had to come out at exactly ${e}, their members would have to know of each other.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), [thing, chance, number] = r.pick([["rolls a die", "a six", "1/6"], ["draws a card from a full pack", "an ace", "1/13"], ["spins a wheel with ten equal fields", "field 7", "1/10"], ["draws a card from a full pack", "a heart", "1/4"]] as const);
          return {
            question: `${who} ${thing}. The chance of ${chance} is ${number}. What does that number tell ${who}?`,
            right: ["How often it happens, as a share of very many tries", "In a few tries anything can come. In very many the share settles near the chance."],
            wrong: [[`That ${chance} comes exactly once in every ${number.slice(2)} tries`, "On average, yes, but it may come twice in a row, or stay away for a long time.", "chance-is-promise"], ["That it will not come this time, because the number is so small", "Then it could never come at all. Every single time the chance is small, and still it comes now and then.", "chance-is-promise"]],
            solution: ["Imagine the same thing done ten thousand times.", `About ${num(Math.round(10000 / Number(number.slice(2))))} of them give ${chance}.`, "The number says nothing certain about the next one, and it sets no timetable."],
            sense: `Try it at home with a die: 60 rolls give about 10 sixes, often 8 or 13.`,
            because: `If it came exactly once in every ${number.slice(2)} tries, one could sometimes know the next result in advance. But the thing has no counter in it.`,
          };
        },
      ],
      2: [
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), [thing, before, news, after, wrongText] = r.pick([
            ["rolls a die under a cup and peeks. \"It is an even number,\"", "a six was 1/6", "2, 4 and 6 are left", "1/3", "Still 1/6"],
            ["draws a card and looks at it. \"It is red,\"", "a heart was 1/4", "only hearts and diamonds are left", "1/2", "Still 1/4"],
            ["draws one of ten cards with the numbers 1 to 10 and looks at it. \"It is larger than 5,\"", "a 10 was 1/10", "6, 7, 8, 9 and 10 are left", "1/5", "Still 1/10"],
            ["rolls a die under a cup and peeks. \"It is more than 2,\"", "a six was 1/6", "3, 4, 5 and 6 are left", "1/4", "Still 1/6"],
          ] as const);
          return {
            question: `${a} ${thing} ${a} says. Before that, for ${b}, the chance of ${before}. What is it for ${b} now?`,
            right: [after, `Of all the equally likely cases, ${news}. The one in question is one of those that are left.`],
            wrong: [[wrongText, `Nothing about the thing has changed, that is true. But ${b} knows more now, and a chance depends on what one knows.`, "fair-rule-for-all"], ["0 or 1, because it is settled already", `For ${a} that is so. ${b} has not seen it, and has only the hint to go by.`, "chance-is-promise"]],
            solution: ["Write down all the cases that were equally likely at first.", `Cross out those that do not fit the hint: ${news}.`, `They are still equally likely, so the chance is one out of those that are left: ${after}.`],
            sense: "The hint has thrown out cases that did not fit, so the chance of what is left must go up.",
            because: `Play the game a thousand times and look only at the rounds in which ${a} gave this hint. The wanted result is there in a share of ${after} of them.`,
          };
        },
        (r) => {
          const p = r.pick([70, 80, 90]), who = r.pick(["A weather service", "A doctor", "An engineer"]), [say, turn] = who === "A doctor" ? ["you will be well again within a week", "It takes two weeks"] : who === "An engineer" ? ["the old pump will last another year", "It breaks after a month"] : ["it will rain on Sunday", "Sunday stays dry"];
          return {
            question: `${who} says: "With a chance of ${p}%, ${say}." ${turn}. What does this one case show?`,
            right: ["Hardly anything. Such a thing has to happen now and then", `With ${p}%, about ${100 - p} cases out of a hundred go the other way.`],
            wrong: [["The statement was wrong", `It would have been wrong to say 100%. With ${p}% the other outcome was always part of it.`, "chance-is-promise"], [`The true chance must have been below 50%`, "One case cannot tell 80% from 40%. Both allow either outcome.", "chance-is-promise"]],
            solution: [`${p}% means that about ${100 - p} in a hundred such cases go the other way.`, "This may well have been one of them.", "To test the statement, collect many cases with the same percentage and compare the share with the number."],
            sense: `If the other outcome never happened in a hundred such cases, that would be the real reason to doubt the ${p}%.`,
            because: "Turn it around: if it had come out as said, that would not have proven the number either. A single case fits nearly every percentage.",
          };
        },
        (r) => {
          const odds = r.pick([1, 5, 10]), city = r.pick([20, 40, 60]), hits = city / odds;
          return {
            question: `The chance that a certain strange thing happens to a person on a given day is 1 in ${odds === 1 ? "a" : odds} million. A country has ${city} million people. Should we be amazed when the newspaper reports a case?`,
            right: [`No. About ${hits} such cases a day are to be expected there`, `${city} million people, each with a chance of 1 in ${odds === 1 ? "a" : odds} million, make about ${hits} on average.`],
            wrong: [["Yes. With so small a chance it should never happen", "It is small for one given person. But very many people try their luck each day.", "chance-is-promise"], ["Yes, and it proves that the chance is really much larger", "One report proves nothing of the kind. The chance is as small as was said, and the number of tries makes up for it.", "chance-is-promise"]],
            solution: ["Separate two questions: will it happen to you, and will it happen to somebody?", "For you the chance is tiny.", `For somebody it is a matter of counting: ${city} / ${odds} = ${hits} cases a day on average.`],
            sense: "Rare things happen all the time, if the crowd is large. Only the report picks out the one who was hit.",
            because: `If it never happened to anybody in ${city} million, day after day, then the chance would have to be much smaller than was said.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), n = r.pick([12, 24, 30]), got = n / 6;
          return {
            question: `${who} has rolled a die ${n} times and has never seen a six. The die is not bent. What can ${who} say about it?`,
            right: [`On average ${got} sixes come in ${n} rolls, but zero can happen`, "The average says where the middle lies. Now and then a series lies far from it."],
            wrong: [[`That cannot be, because ${got} sixes have to come`, "Nothing has to come. The average is taken over very many series, and some of them have no six.", "chance-is-promise"], ["The next six is now more likely, because it is overdue", "The die does not know how long it has been. The chance stays 1/6.", "evens-out"]],
            solution: [`The chance of no six in one roll is 5/6. For ${n} rolls in a row it is 5/6 multiplied by itself ${n} times.`, `That is about ${num(100 * (5 / 6) ** n, 2)}%. Small, but not zero.`, "So it is unusual and not impossible. And it says nothing about the next roll."],
            sense: `Of a thousand people who try it, about ${num(Math.round(1000 * (5 / 6) ** n))} will see the same.`,
            because: "Every list of numbers is as likely as every other, and the lists without a six are among them.",
          };
        },
      ],
      3: [
        (r) => {
          const [where, what, better] = r.pick([["at the door of a gym", "how many people in the whole country do sports every week", "People who go to a gym do more sports than others."], ["among readers of a car magazine", "how many people in the whole country want new roads", "People who love cars see roads in a special way."], ["by telephone at eleven in the morning", "how many people in the whole country have a job", "Those who are at work do not pick up."], ["on the platform of a train station", "how many people in the whole country like to travel by train", "Those who dislike trains are not there."]] as const), n = r.pick([10000, 50000, 100000]);
          return {
            question: `Somebody asks ${num(n)} people ${where}, to find out ${what}. Is the result reliable, with so many answers?`,
            right: ["No. The people were not picked at random, and more answers do not cure that", `${better} The tilt stays the same, however many are asked.`],
            wrong: [["Yes. With so many answers all errors even out", "Only errors that go both ways even out. This one always goes the same way.", "evens-out"], ["Yes. The more tries, the closer the share is to the truth", "It gets closer to the share among the people who are met there. That is another number.", "fair-rule-for-all"]],
            solution: ["Two kinds of error must be told apart.", "Luck pushes the share up in one series and down in the next. It shrinks with more answers.", `A lopsided choice always pushes the same way. ${better}`, `So ${num(n)} answers give a very exact number for the wrong crowd.`],
            sense: "A thousand people picked by lot are worth more than a million who come by themselves.",
            because: `Ask twice as many ${where}, and you get nearly the same number again. It does not move toward the truth, however long you go on.`,
          };
        },
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), days = r.pick([200, 300, 400]);
          return {
            question: `${a} and ${b} give a rain forecast on each of ${days} days. In their town it rains on 30% of all days. ${a} says "30%" every single day. ${b} says "80%" on some days and "10%" on the others, and it rained on 80% and 10% of these days. Whose forecasts are worth more?`,
            right: [`${b}'s. Both are honest, but ${b}'s tell the days apart`, `${a} is right on average and yet tells you nothing that you did not know. ${b} knows more.`],
            wrong: [[`${a}'s, because the number 30% was exactly right`, "It was right for all the days together. For tomorrow it is no help, since it never changes.", "chance-is-promise"], ["Neither. One of the two must be wrong, because a day has only one chance of rain", "A chance depends on what somebody knows. Two people who know different things can give different numbers, and both may be right.", "fair-rule-for-all"]],
            solution: [`Test both in the same way: of all days with "30%", were about 30% wet? For ${a} yes.`, `Of ${b}'s days with "80%", about 80% were wet, and of those with "10%" about 10%. So ${b} passes as well.`, `But ${b}'s numbers are closer to 0 and to 1. They leave less open.`, "The more somebody knows, the closer the chances move to 0 or 1."],
            sense: `Someone who knew everything would say 0% or 100% each day and be right on all ${days} days.`,
            because: `If you plan a picnic, ${b}'s forecast changes your plan and saves you from getting wet. ${a}'s never does.`,
          };
        },
        (r) => {
          const n = r.pick([600, 1200, 6000]), e = n / 6, miss = Math.sqrt((n * 5) / 36), far = Math.round(e + 5.5 * miss);
          return {
            question: `Three people say that they have rolled a fair die ${num(n)} times. One counted ${num(e)} sixes, one ${num(Math.round(e - 0.8 * miss))}, and one ${num(far)}. Which report would you doubt the most?`,
            right: [`The one with ${num(far)}`, `It is about ${num((far - e) / miss, 2)} typical misses away from the ${num(e)} that one expects. A fair die hardly ever does that.`],
            wrong: [[`The one with exactly ${num(e)}, because nobody hits the average`, "Random does not mean messy. The exact average is the most likely number of all. It is rare, like any single number, but not suspicious.", "anything-goes"], [`Both that are not ${num(e)}, because 1/6 of ${num(n)} is ${num(e)}`, "The average is no promise. A few more or less are the normal case.", "chance-is-promise"]],
            solution: [`On average ${num(n)} / 6 = ${num(e)} sixes come.`, `The typical miss is √(${num(n)} × 1/6 × 5/6) = ${num(miss)}.`, `${num(Math.round(e - 0.8 * miss))} is less than one typical miss away, and that is ordinary.`, `${num(far)} is off by ${num(far - e)}, more than five times the typical miss. There the die, or the counting, deserves a look.`],
            sense: "How far off is normal? That is the question to ask each time, before one believes or doubts.",
            because: "Let a computer roll a fair die that often a thousand times over. Numbers near the average turn up in every other series, and the far one not a single time.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), sick = r.pick([1, 2]), good = 90, false_ = 9, all = 1000, trueHits = (sick * all * good) / 100 / 100, falseHits = ((100 - sick) * all * false_) / 100 / 100;
          return {
            question: `A disease is found in ${sick}% of all people. A test finds ${good}% of the sick, and it also sounds a false alarm in ${false_}% of the healthy. ${who} was picked at random, and the test says "sick". How sure is it that ${who} is sick?`,
            right: [`Not sure at all: only about ${num((100 * trueHits) / (trueHits + falseHits), 2)}%`, `Of ${num(all)} people about ${num(trueHits)} sick ones and ${num(Math.round(falseHits))} healthy ones get the alarm.`],
            wrong: [[`${good}%, because the test finds ${good}% of the sick`, "That is the share of the sick who get an alarm. You need the share of the alarms that come from sick people.", "share-of-place"], [`${100 - false_}%, because only ${false_}% are false alarms`, `It is ${false_}% of all the healthy, and there are very many healthy people.`, "share-of-place"]],
            solution: [`Think of ${num(all)} people. About ${num((sick * all) / 100)} are sick and ${num(all - (sick * all) / 100)} are healthy.`, `The test finds ${good}% of the sick: ${num(trueHits)} alarms.`, `It also sounds in ${false_}% of the healthy: about ${num(Math.round(falseHits))} alarms.`, `So only ${num(trueHits)} of about ${num(Math.round(trueHits + falseHits))} alarms are real.`],
            sense: "That is why a first test is followed by a second one of another kind.",
            because: "Take the extreme: if nobody in the country had the disease, every alarm would be false, however good the test is.",
          };
        },
      ],
    }),
  },
  {
    id: "no-memory", name: "Fair chances have no memory", concept: true,
    spot: "Something happened several times in a row, or has not happened for a long time, and the question is what comes next.",
    teach: [
      "Imagine a coin that you find in the street. Nobody can tell you what it showed in the last hundred years, perhaps ten heads in a row just before you came. Would you ask before you bet on it? Of course not. The coin cannot know, and so you do not need to know.",
      "Your own five heads are no different. They feel like news because you saw them. But the next flip starts from the same coin, the same hand and the same air. What could make tails come more easily now?",
      "The feeling that luck must even out comes from something true. In very many flips the share of heads does settle near one half. It gets there because later flips swamp the early ones, not because they correct them.",
      "Be careful in one case: some games do change as they go. Take a red ball out of a bag and leave it out, and the bag has fewer red balls. There the past matters, because it has left a trace. So always look for the trace.",
    ],
    see: {
      demo: { widget: "coins" },
      guess: "Each press gives the number of heads in 100 flips. Press until you get a high number, 54 or more. Will the next one be below 50 to make up for it? Do this about ten times and keep a tally.",
      saw: "The next number is below 50 about as often as after any other result, a bit less than half of the time. In ten tries that may be 3 times, or 6. Nothing makes up for the high one. It is one block on the pile, and the pile keeps its middle at 50 all the same.",
    },
    plan: [
      "Ask what the next try starts from. Is anything different from before?",
      "If nothing is different, the chance is the same as always, whatever came earlier.",
      "If something was taken away or worn out, count anew what is there now.",
      "If you are not sure that the coin is fair, a long run can tell you something about the coin.",
    ],
    say: {
      ask: "A roulette wheel has shown red eight times in a row. Should I bet on black now?",
      points: ["The wheel has no memory", "Each spin starts from the same wheel and the same ball", "The chance of black is the same as ever", "Eight in a row was unlikely before it began, but now it is over"],
      model: "Black is as likely as on any other spin, no more and no less. The wheel does not know what it has shown. Eight reds in a row were unlikely before they began, that is true. But they have happened already, and what is left is one ordinary spin. The only thing I might wonder about is whether the wheel is fair, and then I would bet on red.",
    },
    step: "Why the middle wins",
    make: fromCases({
      1: [
        (r) => {
          const n = r.pick([4, 5, 6, 7, 8]), [thing, came, other, share, one] = r.pick([["a fair coin", "heads", "tails", "One half", "flip"], ["a fair coin", "tails", "heads", "One half", "flip"], ["a fair wheel that is half red and half black", "red", "black", "One half", "spin"], ["a fair wheel that is half red and half black", "black", "red", "One half", "spin"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} plays with ${thing}. It has just shown ${came} ${n} times in a row. What is the chance of ${came} on the next ${one}?`,
            right: [share, `The next ${one} begins just as all the others did. What came before has left no trace.`],
            wrong: [[`Less than one half, because ${other} is overdue`, "It cannot know what came before. Nothing is owed.", "evens-out"], [`More than one half, because it is on a run of ${came}`, "Behind a run of luck lies nothing that could go on. The next one is as open as ever.", "streak"]],
            solution: [`Ask what could carry the news of the last ${n} results to the next one.`, "It has no memory, and nothing about it has changed.", `So the chance of ${came} is one half, as it was at the first ${one}.`],
            sense: `Of all runs of ${n} times ${came}, about half go on and half end. Look at a long list of flips and count.`,
            because: `There are two lists that begin with ${n} times ${came}: one goes on with ${came}, the other with ${other}. Both are equally likely.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), nums = r.pick([["3, 11, 18, 27, 34 and 45", "1, 2, 3, 4, 5 and 6"], ["7, 12, 19, 25, 38 and 41", "10, 20, 30, 40, 41 and 42"], ["5, 14, 22, 29, 33 and 47", "2, 4, 6, 8, 10 and 12"]] as const);
          return {
            question: `Last week the lottery drew ${nums[0]}. ${who} wants to play. Which numbers have the best chance this week?`,
            right: [`All sets are equally good, also last week's and also ${nums[1]}`, "The machine mixes all the balls anew. Every set of six is one single set among millions."],
            wrong: [["Any set except last week's, because that will not come twice", "It is just as likely as any other single set. The balls do not know what was drawn.", "evens-out"], ["Numbers that have come up often lately", "Behind that lies no skill of the balls. It is luck, and it leaves nothing behind.", "streak"]],
            solution: ["Before every drawing all the balls are back in the machine.", "So each drawing starts in the same way, and every set of six has the same chance.", "What came before, and how pretty a set looks, plays no part."],
            sense: "The one thing you can choose is how many people share the prize. Birthdays are played by many.",
            because: "If some sets were better, careful players would have found out in decades of drawings. The lists show nothing of the kind.",
          };
        },
        (r) => {
          const kids = r.pick([3, 4, 5]), [has, want] = r.pick([["girls", "boy"], ["boys", "girl"]] as const);
          return {
            question: `A family has ${kids} ${has} and no ${want}. Take it that girls and boys are equally likely at each birth. What is the chance that the next child is a ${want}?`,
            right: ["One half", "Each birth is a new start. The children who are there already have no part in it."],
            wrong: [[`Clearly more than one half, for after ${kids} ${has} a ${want} is due`, "Nature keeps no list for this family. Nothing is due.", "evens-out"], [`Clearly less than one half, for this family has ${has}`, "That would need a cause in the parents that lasts. We took it that there is none.", "streak"]],
            solution: ["We took it that each birth is like the flip of a fair coin.", "A coin has no memory, and here nothing remembers either.", `So the chance is one half, as it was before the first child.`],
            sense: `Of families with ${kids} ${has} first, about half have a ${want} next. In reality boys are very slightly more common, about 51 in 100.`,
            because: `Take 1,000 such families. Their next children are 1,000 ordinary births, and of those about 500 are ${want}s.`,
          };
        },
      ],
      2: [
        (r) => {
          const [bag, red, blue] = r.pick([["A bag", 3, 3], ["A box", 4, 4], ["A bag", 5, 5], ["A box", 2, 6]] as const), out = r.int(1, red - 1), left = red - out, total = left + blue, who = r.pick(PEOPLE);
          return {
            question: `${bag} holds ${red} red and ${blue} blue balls. ${who} takes ${out === 1 ? "a red ball" : `${out} red balls`} out and does not put ${out === 1 ? "it" : "them"} back. What is the chance that the next ball is red?`,
            right: [`${left} in ${total}`, `Of the ${total} balls that are left, ${left} ${left === 1 ? "is" : "are"} red. Here the past has left a trace.`],
            wrong: [[`${red} in ${red + blue}, as before, because chance has no memory`, "A coin has no memory. But this bag has changed: what was taken out is missing.", "fair-rule-for-all"], [`More than ${red} in ${red + blue}, because red is on a run`, "Every red ball that is out makes red rarer, and not more common.", "streak"]],
            solution: ["Ask what the next try starts from. Is anything different?", `Yes. ${many(out, "red ball")} ${out === 1 ? "is" : "are"} gone. That leaves ${left} red and ${blue} blue ones, ${total} in all.`, `So the chance is ${left} in ${total}.`],
            sense: "The rule is not \"the past never matters\". It is \"the past matters only if it has left a trace\".",
            because: `Go on in your head until all ${red} red balls are out. Then the chance of red must be zero, so it has to fall on the way.`,
          };
        },
        (r) => {
          const [two, one, first, what] = r.pick([["1/36", "1/6", "a six", "rolls a die"], ["1/4", "1/2", "heads", "flips a coin"], ["1/100", "1/10", "field 7", "spins a wheel with ten equal fields"]] as const), who = r.pick(PEOPLE);
          return {
            question: `The chance of ${first} twice in a row is ${two}. ${who} ${what} once and gets ${first}. What is the chance that the second try gives ${first} as well?`,
            right: [one, `The first one has happened already. Only one ordinary try is left.`],
            wrong: [[two, `That was the chance before the first try. Of all beginnings, only ${one} got as far as this. ${who} is one of them.`, "stopped-early"], [`Less than ${two}, because twice in a row is so rare`, "It was rare to begin with, and half of the rare thing is done. The second try does not know that.", "evens-out"]],
            solution: [`${two} is ${one} × ${one}: the first try has to work, and then the second.`, "The first factor is behind us. It has worked.", `What is left is the second one, ${one}.`],
            sense: "Always ask at which moment a chance is meant: before it all began, or now.",
            because: `Of ${two.slice(2)} people who begin, about ${one.slice(2)} get ${first} at first. Of those ${one.slice(2)}, about one gets it again. That is 1 in ${one.slice(2)}.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), n = r.pick([10, 20]), later = r.pick([100, 1000]);
          return {
            question: `${who} flips a fair coin ${n} times and gets ${n} heads. How will this lead of ${n} heads disappear, as ${who} flips ${num(later)} more times?`,
            right: ["It will not. On average it stays, but as a share it gets tiny", `The new flips bring about ${later / 2} heads and ${later / 2} tails. The ${n} from the start stay on top.`],
            wrong: [["More tails than heads will come until it is even", "The coin knows nothing about the lead. It goes on with one half for each side.", "evens-out"], ["It will keep growing at the same pace, because the coin likes heads", "For a fair coin the lead was luck, and luck does not go on.", "streak"], [`After ${num(later)} flips the numbers of heads and tails are equal`, "The share comes close to one half. The count does not have to: the lead wanders up and down, often farther than before.", "share-or-count"]],
            solution: [`Now it is ${n} heads to 0 tails. Each new flip is fair.`, `So ${num(later)} more bring about ${num(later / 2)} of each, on average.`, `That makes about ${num(later / 2 + n)} heads in ${num(later + n)} flips, a share of ${num((100 * (later / 2 + n)) / (later + n))}%.`, "The lead is still there. It only counts for less and less."],
            sense: "The share settles because the crowd grows, and not because anybody pays back.",
            because: "If the coin did make up for the lead, somebody who knew the past could win money with it. Nobody has ever managed that with a fair coin.",
          };
        },
        (r) => {
          const [atom, half, unit] = r.pick([["carbon-14", "5,700", "years"], ["radium-226", "1,600", "years"], ["iodine-131", "8", "days"], ["cesium-137", "30", "years"]] as const), n = r.pick([3, 5, 10]);
          return {
            question: `The half-life of ${atom} is ${half} ${unit}. One atom of it has already lasted through ${n} half-lives. What is the chance that it falls apart during the next ${half} ${unit}?`,
            right: ["One half", "An atom does not grow old. It is just like one that was made today."],
            wrong: [["Nearly certain, because its time has long been up", "There is no clock in the atom that runs down. Whoever survives has the same chance as before.", "evens-out"], ["Nearly zero, because it seems to be a very stable one", "All atoms of this kind are alike. It lasted by luck, and luck does not make it stronger.", "streak"]],
            solution: ["Half-life means: in every such stretch of time half of the atoms that are there fall apart.", "It does not say \"half of the young ones\". Old and new atoms do the same.", "So for this atom, too, the chance is one half."],
            sense: `Few get that far, only about 1 in ${num(2 ** n)}. But for those who do, the game begins anew.`,
            because: "Mix old atoms with fresh ones. No experiment has ever been able to tell which is which, so they must have the same chance.",
          };
        },
      ],
      3: [
        (r) => {
          const who = r.pick(PEOPLE), n = r.pick([4, 6, 8, 10, 20]), all = 100, more = all - n;
          return {
            question: `${who} is going to flip a fair coin ${all} times. The first ${n} flips are all heads. How many heads should ${who} now expect at the end?`,
            right: [`${n + more / 2}`, `The ${n} are there already. Of the ${more} flips that are left, about half give heads: ${more / 2}.`],
            wrong: [["50", "That was right before the first flip. The coin will not hold back heads to get there.", "evens-out"], [`${all}`, `The run is luck and says nothing about the ${more} flips to come.`, "streak"], [`${more / 2}`, `That is what the remaining flips bring. The ${n} from the start have to be added.`, "stopped-early"]],
            solution: [`${n} heads are certain, because they have happened.`, `${more} flips are left, and each is fair: ${more} / 2 = ${more / 2} more heads on average.`, `Together ${n} + ${more / 2} = ${n + more / 2}.`],
            sense: `The share expected at the end is ${n + more / 2}%, closer to one half than now, and still above it.`,
            because: `Play it in your head a thousand times from this moment on. The average of the final numbers is ${n + more / 2}, for the later flips have an average of ${more / 2}.`,
          };
        },
        (r) => {
          const n = r.pick([14, 15, 16, 17, 18]), who = r.pick(PEOPLE);
          return {
            question: `${who} finds a coin at a magician's table and flips it ${n} times. It shows heads every time. What is the best bet for the next flip?`,
            right: ["Heads, because the coin is probably not fair", `A fair coin does this once in ${num(2 ** n)} tries. A coin with two heads does it every time.`],
            wrong: [["Tails, because after so many heads it is due", "If the coin is fair, nothing is due. If it is not, tails is even less likely.", "evens-out"], ["It makes no difference, because a coin has no memory", "That would be so if you knew that the coin is fair. Here the run tells you something about the coin itself.", "fair-rule-for-all"]],
            solution: ["Two things have to be kept apart: what the coin remembers, and what you learn.", "The coin remembers nothing.", `But you did not know whether it is fair. ${n} heads in a row are very hard to believe for a fair coin, and very easy for a trick coin.`, "So bet on heads."],
            sense: `A chance depends on what you know. With a coin from your own pocket five heads mean nothing. With a magician's coin ${n} mean a lot.`,
            because: `Think of a million tables with such a game. Fair coins bring this run at about ${num(Math.round(1e6 / 2 ** n))} of them. If only one table in a thousand has a trick coin, that makes 1,000 more, and all of those go on with heads.`,
          };
        },
        (r) => {
          const [game, chance, wait] = r.pick([["a six", "1/6", 6], ["a double six with two dice", "1/36", 36], ["field 7 on a wheel with 20 equal fields", "1/20", 20]] as const), gone = wait * r.pick([1, 2]), who = r.pick(PEOPLE);
          return {
            question: `On average it takes ${wait} tries to get ${game}. ${who} has tried ${gone} times without success. How many more tries does it take now, on average?`,
            right: [`Still ${wait}`, `Each try has the chance ${chance}, as at the start. The ${gone} failures have changed nothing.`],
            wrong: [["Hardly any, because the time is up", "There is no time that runs. The game does not know how long it has been going on.", "evens-out"], [`More than ${wait}, because ${who} is having bad luck`, "Bad luck is a name for what has happened. It is no property that goes on.", "streak"]],
            solution: [`At the start: a chance of ${chance} each time, and on average ${wait} tries.`, `Now: the same chance of ${chance} each time. Nothing else is known, and nothing else matters.`, `So the average for the tries still to come is ${wait}, as for anybody who begins now.`],
            sense: "It sounds odd that waiting brings you no closer. It is the same with atoms, and with meteors on a dark night.",
            because: `Let a second player begin at this moment. From here on both do the same thing with the same chance, so they wait equally long on average.`,
          };
        },
        (r) => {
          const p = r.pick([70, 80, 90]), n = r.pick([4, 5, 6]), who = r.pick(PEOPLE);
          return {
            question: `Over many seasons ${who} has made ${p}% of all free throws. Today the last ${n} went in. What is the most sensible guess for the next one?`,
            right: [`About ${p}%, as always`, `The ${p}% come from thousands of throws. ${n} good ones in a row fit them well.`],
            wrong: [["Clearly lower, because a miss is due", `A miss is no debt. The ball does not know about the last ${n}.`, "evens-out"], ["Nearly 100%, because of the hot hand", `People do have good days, so a little more than ${p}% is possible. But ${n} throws say very little against thousands.`, "streak"]],
            solution: [`How unusual are ${n} hits in a row for such a player? The chance is ${p / 100} multiplied by itself ${n} times, ${num(100 * (p / 100) ** n, 2)}%.`, "So it happens all the time and needs no explanation.", `What tells most is the long record: ${p}%.`],
            sense: "People are not coins. Whether a hot hand exists has been argued about for forty years. If it does, it is small.",
            because: "Look through the record of whole seasons. After a run of hits the next throw goes in nearly as often as at any other time.",
          };
        },
      ],
    }),
  },
  {
    id: "count-ways", name: "Count the ways, multiply the chances",
    spot: "Several tries, and the question is how likely a certain number of successes is: exactly 2 heads, 1 six in 3 rolls, at least one hit.",
    teach: [
      "Picture a crowd of 1,000 people who each roll a die twice. One sixth of them, about 167, begin with a six. Of these, five sixths go on with something else, about 139. So \"first a six, then none\" happens to 139 in 1,000, or 1/6 × 5/6. The crowd is cut down once for each try. That is why chances multiply.",
      "But other people reach the same result in another order: first none, then a six. They are another 139. If the question is \"exactly one six\", both groups count, so you add them: 278 in 1,000.",
      "That is all there is to it. Work out one order, then count the orders. With three tries and one six there are 3 places for it. With four tries and two successes there are 6 pairs of places. The triangle 1 4 6 4 1 is a list of these counts.",
      "For a fair coin every order has the same chance, 1/2 for each flip. So there it is enough to count.",
    ],
    see: {
      demo: { plot: "tosses" },
      guess: "Set 5 tries and a chance of 0.8, as for a good player with 5 free throws. Which number of hits is the most likely one? And will it come up in more than half of all series?",
      saw: "Four hits, with a chance of 0.41. All five come in at 0.33, and that needs only one order: hit, hit, hit, hit, hit. Four hits can come in five orders, since any of the five throws may be the miss. Even the most likely number fails more often than not.",
    },
    plan: [
      "Write down one order that gives the result, such as hit, hit, miss.",
      "Multiply the chances along it: p for each success, 1 − p for each failure.",
      "Count in how many orders the successes can sit: C(n,k), from the triangle or the shortcut.",
      "Multiply the two.",
      "For \"at least one\" it is quicker to find the chance of none and take it from 1.",
    ],
    say: {
      ask: "Why do two heads in four flips come up more often than four heads?",
      points: ["All lists of four are equally likely, 16 of them", "Four heads is only one list", "Two heads can be placed in six ways", "So it is six times as likely"],
      model: "Every single list of four flips is as likely as every other, one in sixteen. But only one list is all heads. Two heads can sit in the first and second place, in the first and third, and so on. There are six such lists. So two heads come six times as often as four, and nothing in the coin has to prefer them.",
    },
    step: "Why the middle wins",
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE), order = (n: number, k: number, yes: string, no: string) => Array.from({ length: n }, (_, i) => (i < k ? yes : no)).join(", ");
      if (level === 1) {
        const n = r.pick([2, 3, 4, 5, 6]), k = r.int(0, n), c = ways(n, k), all = 2 ** n, value = (100 * c) / all;
        const [setup, one, ones, things, yes, no] = r.pick([[`${who} flips a fair coin ${n} times`, "head", "heads", "heads and tails", "heads", "tails"], [`A family has ${n} children, and girls and boys are taken to be equally likely`, "girl", "girls", "girls and boys", "girl", "boy"], [`In a pinball machine a ball meets ${n} pins and jumps left or right with equal chance at each`, "jump to the right", "jumps to the right", "jumps to the left and right", "right", "left"], [`${who} answers ${n} yes-or-no questions by guessing`, "right answer", "right answers", "right and wrong answers", "right", "wrong"]] as const), wanted = k === 0 ? `no ${ones} at all` : `exactly ${many(k, one, ones)}`;
        if (n === 2 && k !== 1) return null;
        if (r.chance(0.3) && k > 0 && k < n) return {
          question: `${setup}. Write down every list of ${things} that can come out. How many of these lists have ${wanted}?`,
          right: { value: c, why: `Write out the lists of ${things}: ${c} of the ${all} have ${many(k, one, ones)}. The triangle has this number in the row for ${n}.` },
          wrong: [
            { value: all, why: `That is the number of all lists. Only some of them have ${many(k, one, ones)}.`, mistake: "stopped-early", work: [`${Array(n).fill(2).join(" × ")} = ${all}`] },
            { value: n + 1, why: `That is how many different results there are, from 0 to ${n}. The question is how many lists lead to one of them.`, mistake: "all-results-equal", work: [`0 to ${n}: ${n + 1} results`] },
            ...(k === 2 ? [{ value: n * (n - 1), why: "You counted each pair of places twice, once in each order. First place 1 and then 3 is the same list as first 3 and then 1.", mistake: "stopped-early", work: [`${n} × ${n - 1} = ${n * (n - 1)}`] }] : [{ value: n * k, why: "You multiplied the two numbers. Count the places instead: each list is one choice of places.", mistake: "upside-down", work: [`${n} × ${k} = ${n * k}`] }]),
            { value: 1, why: "That is one list. There are others with the same number.", mistake: "counted-one-way", work: [order(n, k, yes, no)] },
          ],
          typed: { unit: "lists", hint: `Use the triangle. Its row for ${n} begins with 1, ${n}.` },
          solution: [`Each such list is one choice of ${many(k, "place")} among ${n}.`, `The triangle gives the counts for ${n}: ${Array.from({ length: n + 1 }, (_, i) => ways(n, i)).join(" ")}.`, `For ${many(k, one, ones)}, counting from 0, that is ${c}.`],
          sense: `All the counts in that row together make ${all}, and that is the number of all lists. So none is forgotten.`,
          proof: () => { let count = 0; for (let list = 0; list < all; list++) if ([...list.toString(2)].filter((b) => b === "1").length === k) count++; return count; },
        };
        return {
          question: `${setup}. What is the chance of ${wanted}, in percent?`,
          right: { value, why: `${c === 1 ? "Only 1" : c} of the ${all} equally likely lists ${c === 1 ? "has" : "have"} ${wanted}: ${c} / ${all} = ${num(c / all)}, or ${num(value)}%.` },
          wrong: [
            { value: 100 / (n + 1), why: `There are ${n + 1} possible results, from 0 to ${n}, but they are not equally likely. The lists are.`, mistake: "all-results-equal", work: [`1 / ${n + 1} = ${num(100 / (n + 1))}%`] },
            ...(c > 1 ? [{ value: 100 / all, why: `That is the chance of one particular order. There are ${c} orders with ${many(k, one, ones)}.`, mistake: "counted-one-way", work: [`1 / ${all} = ${num(100 / all)}%`] }] : []),
            { value: k === 0 ? 50 : (100 * k) / n, why: k === 0 ? `That is the chance for a single try. Here all ${n} have to go the other way.` : k * 2 === n ? "Half of them is the average. That does not make it a chance of one half: the other numbers come up as well." : `You took ${k} out of ${n}. The chance is a share of all the lists, not a share of the tries.`, mistake: k === 0 ? "stopped-early" : k * 2 === n ? "chance-is-promise" : "share-of-place", work: [k === 0 ? "One half, 50%" : `${k} / ${n} = ${num((100 * k) / n)}%`] },
            { value: c, why: `${c} is the number of lists. Divide it by the ${all} that there are.`, mistake: "stopped-early", work: [`${c} ${c === 1 ? "list" : "lists"}`] },
          ],
          typed: { unit: "%", hint: `How many lists of ${n} are there in all? And how many of them have ${wanted}?` },
          solution: [`Each try has 2 outcomes, so there are ${Array(n).fill(2).join(" × ")} = ${all} lists, all equally likely.`, `The row of the triangle for ${n} is ${Array.from({ length: n + 1 }, (_, i) => ways(n, i)).join(" ")}. For ${many(k, one, ones)}, counting from 0, it says ${c}.`, `${c} / ${all} = ${num(c / all)}, which is ${num(value)}%.`],
          sense: value > 30 ? "Even the most likely number is far from certain." : `About ${num(Math.round(value * 10))} in 1,000 such series turn out like this.`,
          proof: () => 100 * byLists(n, 0.5, (h) => h === k),
        };
      }
      if (r.chance(0.2)) return twoDice(r, level === 3);
      /** What is tried, chance of a success in percent, word for one, for several, and for a failure. */
      const [tries, pct, one, ones, fail, fails, most] = r.pick([
        ["plants N seeds, and each sprouts", r.pick([60, 70, 80, 90]), "sprouting seed", "sprouting seeds", "seed that fails", "seeds that fail", 5], ["throws N free throws and hits each one", r.pick([60, 70, 75, 80, 90]), "hit", "hits", "miss", "misses", 5],
        ["rolls a die N times. A six comes", 100 / 6, "six", "sixes", "other number", "other numbers", 5], ["draws a ball N times from a bag and puts it back each time. It is red", r.pick([20, 25, 30, 40]), "red ball", "red balls", "other ball", "other balls", 5],
        ["spends N days in the mountains. Each day, whatever the day before was like, it rains", r.pick([20, 30, 40]), "rainy day", "rainy days", "dry day", "dry days", 5], ["tries N old lamps, and each one works", r.pick([80, 90, 95]), "working lamp", "working lamps", "broken lamp", "broken lamps", 5],
      ] as const), n = r.int(2, most), p = pct / 100, q = 1 - p, die = one === "six", P = die ? "1/6" : num(p), Q = die ? "5/6" : num(q), setup = `${who} ${tries.replace("N", String(n))} with a chance of ${die ? "1/6" : `${num(pct)}%`}`;
      const power = (x: string, k: number) => (k === 0 ? "" : Array(k).fill(x).join(" × "));
      if (level === 2) {
        const k = r.int(1, n - 1), c = ways(n, k), single = p ** k * q ** (n - k), value = 100 * c * single, line = `${power(P, k)} × ${power(Q, n - k)}`;
        if (value < 1) return null;
        return {
          question: `${setup}. What is the chance of exactly ${many(k, one, ones)}, in percent?`,
          right: { value, why: `One order has the chance ${line} = ${num(single)}. There are ${c} such orders: ${c} × ${num(single)} = ${num(value / 100)}, or ${num(value)}%.` },
          wrong: [
            { value: 100 * single, why: `That is one order, first the ${k === 1 ? one : ones} and then the rest. The ${k === 1 ? one : ones} can also come at other places, ${c} ways in all.`, mistake: "counted-one-way", work: [`${line} = ${num(single)}`] },
            { value: 100 * c * p ** k, why: `You left out the ${n - k === 1 ? `${fail}` : `${n - k} others`}. "Exactly ${k}" also asks that the rest go the other way, with a chance of ${Q} each.`, mistake: "stopped-early", work: [`${c} × ${power(P, k)} = ${num(c * p ** k)}`] },
            { value: 100 / (n + 1), why: `You gave each of the ${n + 1} results from 0 to ${n} the same chance. Some of them come much more often than others.`, mistake: "all-results-equal", work: [`1 / ${n + 1} = ${num(100 / (n + 1))}%`] },
            k === 1 ? { value: 100 * p, why: "That is the chance that one chosen try works out, whatever the others do.", mistake: "counted-one-way", work: [`${P} for one of them`] } : { value: 100 * k * p, why: "You added the chances. That would be more than 100% if you went on long enough. One after the other they multiply.", mistake: "added-chances", work: [`${Array(k).fill(P).join(" + ")} = ${num(k * p)}`] },
          ].filter((w) => w.value < 100),
          typed: { unit: "%", hint: `First one case: the ${k === 1 ? one : ones} first, then the rest. Then ask at which other places they could be.` },
          solution: [`Take one order: ${order(n, k, die ? "six" : "yes", die ? "other" : "no")}. The tries do not affect each other, so the chances multiply.`, `${line} = ${num(single)}.`, `There are ${c} ways to choose which ${k} of the ${n} ${k === 1 ? "it is" : "they are"}, so there are ${c} such orders, all with the same chance.`, `${c} × ${num(single)} = ${num(value / 100)}, which is ${num(value)}%.`],
          sense: `The average is ${n} × ${P} = ${num(n * p)}. ${Math.abs(k - n * p) < 0.75 ? `The number ${k} lies close to that, so it comes up often.` : `The number ${k} lies some way off, so it is rarer.`}`,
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
          right: { value, why: `The opposite is easier: none at all has the chance ${power(M, n)} = ${num(none)}. The rest, 1 − ${num(none)} = ${num(1 - none)}, is at least one.` },
          wrong: [
            { value: 100 * n * hit, why: `You added the chances of the ${n} tries. ${n * hit >= 1 ? "That gives 100% or more, and still it can fail every time." : "That counts the cases with two or more of them several times."}`, mistake: "added-chances", work: [`${Array(n).fill(H).join(" + ")} = ${num(n * hit)}`] },
            { value: 100 * first, why: "That is the chance of exactly one. Two or more are fine as well.", mistake: "counted-one-way", work: [`${n} × ${H} × ${power(M, n - 1)} = ${num(first)}`] },
            { value: 100 * none, why: "That is the chance of none at all. Take it from 100%.", mistake: "stopped-early", work: [`${power(M, n)} = ${num(none)}`] },
            { value: 100 * hit ** n, why: `That is the chance of ${n} out of ${n}. At least one is much easier.`, mistake: "counted-one-way", work: [`${power(H, n)} = ${num(hit ** n)}`] },
          ],
          typed: { unit: "%", hint: "What is the opposite of \"at least one\"? Its chance is easier to find." },
          solution: [...(flip ? [`Each one is a ${it} with a chance of 1 − ${P} = ${H}.`] : []), `"At least one" covers many cases: one, two and so on. Its opposite is a single case: none.`, `None means that each try goes the other way, with a chance of ${M} each time: ${power(M, n)} = ${num(none)}.`, `Everything else has at least one: 1 − ${num(none)} = ${num(1 - none)}, or ${num(value)}%.`],
          sense: `It is more than the ${num(100 * hit)}% of a single try, and it can never reach 100%, however often one tries.`,
          proof: () => 100 * byLists(n, hit, (h) => h > 0),
        };
      }
      const value = 100 * (1 - none - first);
      if (value < 2) return null;
      return {
        question: `${setup}. What is the chance of two or more ${them}, in percent?`,
        right: { value, why: `Take away what does not count: none has ${num(none)}, and exactly one has ${n} × ${H} × ${power(M, n - 1)} = ${num(first)}. What is left is ${num(value / 100)}, or ${num(value)}%.` },
        wrong: [
          { value: 100 * (1 - none), why: "That is the chance of at least one. Exactly one does not count here, so take that away as well.", mistake: "stopped-early", work: [`1 − ${num(none)} = ${num(1 - none)}`] },
          { value: 100 * ways(n, 2) * hit * hit * miss ** (n - 2), why: "That is the chance of exactly two. Three and more belong to it as well.", mistake: "counted-one-way", work: [`${ways(n, 2)} × ${num(hit * hit * miss ** (n - 2))} = ${num(ways(n, 2) * hit * hit * miss ** (n - 2))}`] },
          { value: 100 * (1 - none - hit * miss ** (n - 1)), why: `For "exactly one" you took a single order. The one can come at any of ${n} places.`, mistake: "counted-one-way", work: [`${H} × ${power(M, n - 1)} = ${num(hit * miss ** (n - 1))}`, `1 − ${num(none)} − ${num(hit * miss ** (n - 1))} = ${num(1 - none - hit * miss ** (n - 1))}`] },
          { value: 100 * hit * hit, why: `That is the chance for two tries that you choose beforehand. Among ${n} tries there are more ways to get two.`, mistake: "counted-one-way", work: [`${H} × ${H} = ${num(hit * hit)}`] },
        ],
        typed: { unit: "%", hint: "Which numbers do not count? Find their chances and take them from 1." },
        solution: [`${flip ? `Each one is a ${it} with a chance of 1 − ${P} = ${H}. ` : ""}Two or more is everything except none and exactly one.`, `None: ${power(M, n)} = ${num(none)}.`, `Exactly one, at any of ${n} places: ${n} × ${H} × ${power(M, n - 1)} = ${num(first)}.`, `Left over: 1 − ${num(none, 4)} − ${num(first, 4)} = ${num(value / 100)}, or ${num(value)}%.`],
        sense: "Whenever \"or more\" has many cases, look at the few cases that do not count.",
        proof: () => 100 * byLists(n, hit, (h) => h > 1),
      };
    },
  },
  {
    id: "random-walk", name: "A random walk goes with the root",
    spot: "Many random steps, back and forth or in any direction: a walker, a molecule, a sum of small errors. The question is how far from the start one gets, or how long it takes.",
    teach: [
      "Ten friends pull a sled over ice, and each pulls in a direction of his own choosing. It will not move ten times as fast as with one, for they work against each other. It will not stand still either, for they hardly ever cancel completely. The truth lies in between, and it lies at the root of ten, about three times.",
      "To see why, look at the square of the distance. Say you are 5 steps away. The next step takes you to 6 or to 4. Squared, that is 36 or 16. The average is 26, one more than 25. Try it from any place: each step adds just one to the average square, never more and never less.",
      "So after N steps the average square is N, and the distance itself is about √N. If each step has the length s, it is s √N.",
      "Read it backward for the time. To get 10 times as far takes 100 times as many steps. That is why a smell only creeps across a still room, though each molecule flies about as fast as a jet.",
    ],
    see: {
      demo: { widget: "walk" },
      guess: "Take 100 steps and read off the typical distance, which the dotted ring also shows. How many steps will it take until this number has doubled? Guess before you go on pressing.",
      saw: "It is 10 after 100 steps, and 20 only after 400. Twice as far takes four times the steps. Your own walker may be well inside or outside the ring. The ring tells what is typical.",
    },
    plan: [
      "Find the number of steps N and the length s of one step.",
      "Typical distance: s √N.",
      "If the number of steps is asked, divide the distance by s and square the result.",
      "To compare two walks: k times as far takes k × k times as long.",
      "If two random things come together, add their squares, not their sizes.",
    ],
    say: {
      ask: "On average a random walker is at zero. So why is he not at the start?",
      points: ["Zero is the average of places to the left and to the right", "Left and right cancel in the average, not for one walker", "The square of the distance does not cancel", "It grows by one with each step"],
      model: "The average is zero because as many walkers end on the left as on the right, and that cancels when you add them up. It does not mean that any one of them is at the start. If I ask how far away they are, no matter on which side, I must not let left and right cancel. The square does that for me. It grows by one with each step, so the typical distance is the root of the number of steps.",
    },
    step: "A walk decided by a coin",
    make: (r, level): Made | null => {
      /** The average of the squared distance, added up step after step over all places. */
      const typical = (N: number, s: number) => { if (N <= 100) return 2 * spread(N, 0.5) * s; let square = 0; for (let i = 0; i < Math.min(N, 1e6); i++) square += s * s; return Math.sqrt(square * (N > 1e6 ? N / 1e6 : 1)); };
      const WALKS = [["A child flips a coin before each step on a line, right for heads and left for tails", [0.5, 0.6], "m", 400], ["A robot mower on a wide meadow drives in straight steps and turns in a random direction after each of them", [2, 3], "m", 400], ["A grain of pollen in water is knocked about at random, hop after hop", [0.2, 0.5, 2], "thousandths of a millimeter", 10000], ["A lost ant walks in straight steps and turns in a random direction after each of them", [5, 8, 10], "cm", 900], ["A speck of smoke is filmed through a microscope. From each picture to the next it hops in a random direction", [0.5, 1.5, 2], "thousandths of a millimeter", 10000]] as const;
      if (level === 1) {
        const [story, lengths, unit, most] = r.pick(WALKS), s = r.pick(lengths), root = r.pick([5, 6, 7, 8, 9, 10, 12, 15, 20, 30, 40, 50, 100]), N = root * root, d = round(s * root, 6);
        if (N > most || (d === 1 && unit.startsWith("thousandths"))) return null;
        if (r.chance(0.6)) return {
          question: `${story}. Each step is ${num(s)} ${unit} long. How far from the start is it typically after ${num(N)} steps?`,
          right: { value: d, why: `The typical distance is s √N: ${num(s)} × √${num(N)} = ${num(s)} × ${root} = ${num(d)} ${unit}.` },
          wrong: [
            { value: s * N, why: "That would be right if all steps went the same way. They go in all directions and undo each other for the most part.", mistake: "grows-evenly", work: [`${num(N)} × ${num(s)} = ${num(s * N)}`] },
            { value: root, why: `√${num(N)} = ${root} is the distance counted in steps. One step is ${num(s)} ${unit} long.`, mistake: "stopped-early", work: [`√${num(N)} = ${root}`] },
            { value: (s * N) / 2, why: "You took half of the steps as wasted. Far more is undone: the distance goes only with the root.", mistake: "grows-evenly", work: [`${num(N)} / 2 × ${num(s)} = ${num((s * N) / 2)}`] },
            { value: d / 2, why: "The ½ belongs to the number of heads. The walker's distance is √N steps, without a half.", mistake: "walk-for-count", work: [`½ × ${root} × ${num(s)} = ${num(d / 2)}`] },
          ],
          typed: { unit, hint: "The typical distance is the length of a step times the root of the number of steps." },
          solution: ["Each step adds the same amount to the average square of the distance.", `So after ${num(N)} steps the typical distance is √${num(N)} = ${root} steps.`, `One step is ${num(s)} ${unit}: ${root} × ${num(s)} = ${num(d)} ${unit}.`],
          sense: `The whole path is ${num(s * N)} ${unit} long. Most of it was undone again.`,
          proof: () => typical(N, s),
        };
        return {
          question: `${story}. Each step is ${num(s)} ${unit} long. After how many steps is it typically ${num(d)} ${unit} from the start?`,
          right: { value: N, why: `${num(d)} ${unit} are ${root} step lengths. √N = ${root} means N = ${root} × ${root} = ${num(N)}.` },
          wrong: [
            { value: root, why: `So many steps would do if they all went the same way. A random walk needs the square of that.`, mistake: "grows-evenly", work: [`${num(d)} / ${num(s)} = ${root}`] },
            { value: 2 * root, why: `The square of ${root} is ${root} × ${root}, and not 2 × ${root}. You let the random steps cost only twice as much.`, mistake: "grows-evenly", work: [`2 × ${root} = ${2 * root}`] },
            { value: d * d, why: "You squared the distance without counting it in steps first.", mistake: "stopped-early", work: [`${num(d)}² = ${num(d * d)}`] },
          ],
          typed: { unit: "steps", hint: "How many step lengths is that distance? The typical distance in steps is √N." },
          solution: [`Count the distance in steps: ${num(d)} / ${num(s)} = ${root}.`, `The typical distance after N steps is √N. So √N = ${root}.`, `N = ${root} × ${root} = ${num(N)} steps.`],
          sense: `In a straight line it would take only ${root} steps.`,
          proof: () => { let square = 0, n = 0; while (square < d * d * (1 - 1e-9)) { square += s * s; n++; } return n; },
        };
      }
      if (level === 2) {
        const k = r.pick([2, 3, 4, 5, 6, 10]), [story, t, unit, d, long] = r.pick([["A smell drifts through still air, only by the random flight of its molecules", r.pick([10, 20, 30]), "minutes", r.pick([10, 15, 20]), "cm"], ["A grain of dust in water is seen under a microscope", r.pick([1, 2, 5]), "minutes", r.pick([4, 5, 6, 8]), "thousandths of a millimeter"], ["Ink spreads in perfectly still water", r.pick([1, 2, 3]), "hours", r.pick([2, 3, 4]), "mm"], ["A sleepwalker takes steps in random directions on a wide field", r.pick([2, 5, 10]), "minutes", r.pick([10, 12, 15]), "m"], ["An atom wanders at random through a hot metal", r.pick([1, 2, 4]), "hours", r.pick([0.2, 0.3, 0.5]), "mm"]] as const), later = t * k * k, far = round(d * k, 6), said = `After ${num(t)} ${t === 1 ? unit.slice(0, -1) : unit} the typical distance from the start is ${num(d)} ${long}.`;
        if (r.chance(0.5)) return {
          question: `${story}. ${said} After how many ${unit} is it ${num(far)} ${long}?`,
          right: { value: later, why: `${num(far)} is ${times(k)} as much as ${num(d)}. The distance goes with the root of the time, so it takes ${k} × ${k} = ${k * k} times as long: ${num(later)} ${unit}.` },
          wrong: [
            { value: t * k, why: `You let the distance grow evenly with the time. A random walk undoes much of its work, so ${times(k)} the distance costs ${k * k} times the time.`, mistake: "grows-evenly", work: [`${k} × ${num(t)} = ${num(t * k)} ${unit}`] },
            { value: k * k, why: `${k * k} is how many times as long it takes. Multiply it by the ${num(t)} ${t === 1 ? unit.slice(0, -1) : unit}.`, mistake: "stopped-early", work: [`${k} × ${k} = ${k * k}`] },
            { value: t * Math.sqrt(k), why: "You took the root where a square is needed. The distance is the root of the time, so the time is the square of the distance.", mistake: "upside-down", work: [`√${k} × ${num(t)} = ${num(t * Math.sqrt(k))} ${unit}`] },
          ],
          typed: { unit, hint: "How many times as far? The typical distance goes with the root of the number of steps, and so of the time." },
          solution: [`Compare the distances: ${num(far)} / ${num(d)} = ${k}.`, "More time means more steps, and the typical distance goes with their root.", `So for ${times(k)} the distance it takes ${k} × ${k} = ${k * k} times the time.`, `${k * k} × ${num(t)} = ${num(later)} ${unit}.`],
          sense: "Random motion is quick over tiny distances and hopeless over long ones. That is why your blood has to carry the oxygen, and why one stirs a cup.",
          proof: () => { let square = 0, clock = 0; const dt = t / 100; while (square < far * far * (1 - 1e-9)) { square += (d * d) / 100; clock += dt; } return clock; },
        };
        return {
          question: `${story}. ${said} What is it after ${num(later)} ${unit}?`,
          right: { value: far, why: `The time is ${num(later)} / ${num(t)} = ${k * k} times as long. The distance goes with the root, √${k * k} = ${k}, so ${k} × ${num(d)} = ${num(far)} ${long}.` },
          wrong: [
            { value: d * k * k, why: `You let the distance grow evenly with the time. Random steps undo each other for the most part, so only the root counts.`, mistake: "grows-evenly", work: [`${k * k} × ${num(d)} = ${num(d * k * k)} ${long}`] },
            { value: k, why: `${k} is how many times as far it is. Multiply it by the ${num(d)} ${long}.`, mistake: "stopped-early", work: [`√${k * k} = ${k}`] },
            { value: (d * k * k) / 2, why: `You took half of ${k * k}. The root of ${k * k} is ${k}.`, mistake: "grows-evenly", work: [`${k * k} / 2 × ${num(d)} = ${num((d * k * k) / 2)} ${long}`] },
          ],
          typed: { unit: long, hint: "How many times as long is it? The typical distance goes with the root of that." },
          solution: [`Compare the times: ${num(later)} / ${num(t)} = ${k * k}.`, `The typical distance of a random walk goes with the root of the number of steps, and so with the root of the time.`, `√${k * k} = ${k}, so ${k} × ${num(d)} = ${num(far)} ${long}.`],
          sense: `So ${k * k} times the time brings only ${times(k)} the distance.`,
          proof: () => { let square = 0; for (let i = 0; i < k * k * 100; i++) square += (d * d) / 100; return Math.sqrt(square); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [thing, where, free, speed] = r.pick([["A nitrogen molecule", "in still air", 70, 480], ["A molecule of a perfume", "in still air", 50, 200], ["A helium atom", "in a balloon", 180, 1300], ["A molecule of carbon dioxide", "in still air", 45, 380]] as const), t = r.pick([0.25, 1, 4, 9, 16, 25, 60, 100]), N = (speed * t) / (free * 1e-9), d = Math.sqrt(N) * free * 1e-6;
        const per = speed / (free * 1e-9);
        return {
          question: `${thing} ${where} flies at about ${num(speed)} m/s, but after about every ${free} billionths of a meter it hits another and goes off in a random direction. How far from the start is it typically after ${num(t)} ${t === 1 ? "second" : "seconds"}, in millimeters?`,
          right: { value: d, why: `In that time it makes N = ${num(speed * t)} / (${free} × 10⁻⁹) = ${num(N)} steps. The typical distance is s √N = ${free} × 10⁻⁹ × ${num(Math.sqrt(N))} = ${num(d / 1000)} m, or ${num(d)} mm.` },
          wrong: [
            { value: speed * t * 1000, why: "That is the length of the whole zigzag. The hits send it back and forth, so it gets away from the start far more slowly.", mistake: "grows-evenly", work: [`${num(speed)} × ${num(t)} = ${num(speed * t)} m = ${num(speed * t * 1000)} mm`] },
            { value: Math.sqrt(per) * free * 1e-6 * t, why: `You found the distance for one second and multiplied it by ${num(t)}. The steps of all seconds together go under the root.`, mistake: "grows-evenly", work: [`${num(Math.sqrt(per) * free * 1e-6)} mm in 1 second`, `× ${num(t)} = ${num(Math.sqrt(per) * free * 1e-6 * t)} mm`] },
            { value: Math.sqrt(N), why: "That is the distance counted in steps. Each step is only a tiny part of a millimeter long.", mistake: "stopped-early", work: [`√N = ${num(Math.sqrt(N))}`] },
            { value: d / 2, why: "The ½ belongs to the number of heads in coin flips. The distance of a walk is s √N.", mistake: "walk-for-count", work: [`½ × ${num(d)} = ${num(d / 2)} mm`] },
          ],
          typed: { unit: "mm", hint: "How many steps does it make in that time? Length of all steps together, divided by the length of one. Then s √N." },
          solution: [`All its steps together are ${num(speed)} × ${num(t)} = ${num(speed * t)} m long.`, `One step is ${free} × 10⁻⁹ m, so it makes ${num(speed * t)} / (${free} × 10⁻⁹) = ${num(N)} steps.`, `√N = ${num(Math.sqrt(N))}.`, `The typical distance is ${free} × 10⁻⁹ × ${num(Math.sqrt(N))} = ${num(d / 1000)} m, which is ${num(d)} mm.`],
          sense: `It has flown ${num(speed * t)} m and is typically only ${d > 10 ? `${num(d / 10, 2)} centimeters` : `${num(d, 2)} millimeters`} from the start. Smells cross a room so much faster only because the air moves.`,
          // The exact spread of 100 coin flips, scaled up: the square grows evenly with the number of steps.
          proof: () => 2 * spread(100, 0.5) * free * 1e-6 * Math.sqrt((speed * t) / (free * 1e-9) / 100),
        };
      }
      if (kind === 1) {
        const [story, end, unit, part, sizes, most] = r.pick([["A surveyor lays a rod N times, end to end, to measure a road. Each time it is off by about @ mm, too far or too short by chance", "How large is the error of the whole length, typically?", "mm", "rod", [0.5, 1, 2], 20], ["A row of N tiles is laid. Each tile is off by about @ mm, too wide or too narrow by chance", "How far off is the length of the row, typically?", "mm", "tile", [0.2, 0.5], 12], ["A cashier rounds N prices. Each rounding is off by about @ cents, up or down by chance", "How far off is the total, typically?", "cents", "rounding", [2, 3], 20], ["A baker weighs N spoons of flour into a bowl. Each spoon is off by about @ grams, too much or too little by chance", "How far off is the total, typically?", "grams", "spoon", [0.5, 2, 3], 7]] as const), e = r.pick(sizes), root = r.pick([5, 6, 7, 8, 9, 10, 12, 20].filter((n) => n <= most)), N = root * root, total = round(e * root, 6);
        return {
          question: `${story.replace("N", num(N)).replace("@", num(e))}. ${end}`,
          right: { value: total, why: `The errors go up and down by chance, like the steps of a walk. So they add up to ${num(e)} × √${num(N)} = ${num(e)} × ${root} = ${num(total)} ${unit}.` },
          wrong: [
            { value: e * N, why: "You added them as if all went the same way. That would be right only if the same fault came in every time.", mistake: "grows-evenly", work: [`${num(N)} × ${num(e)} = ${num(e * N)} ${unit}`] },
            { value: 0, why: "Too much and too little cancel on average, but not in a single case. Some of it is always left over, and what is left grows as √N.", mistake: "evens-out", work: ["As many up as down, so 0"] },
            { value: e, why: `That is the error of a single ${part}. With ${num(N)} of them more piles up.`, mistake: "stopped-early" },
            { value: e / root, why: "You divided by the root. That tells how far off the average of all of them is. The sum gets worse, not better.", mistake: "share-or-count", work: [`${num(e)} / ${root} = ${num(e / root)} ${unit}`] },
          ],
          typed: { unit, hint: "Each error is a step to one side or the other. How far does such a walk get?" },
          solution: ["Each error is a small step to one side or to the other, decided by chance.", `${num(N)} such steps are a random walk, so together they come to about √${num(N)} = ${root} steps.`, `${root} × ${num(e)} = ${num(total)} ${unit}.`],
          sense: `If the fault were always on the same side, it would be ${num(e * N)} ${unit}. A steady fault is far worse than a random one.`,
          proof: () => typical(N, e),
        };
      }
      const a = r.pick([3, 5, 6, 8, 9, 12, 20]), [A, B, c] = r.pick([[a, a, a * Math.SQRT2], [3 * a, 4 * a, 5 * a], [5 * a, 12 * a, 13 * a], [6 * a, 8 * a, 10 * a]] as const), [one, two] = r.some(PEOPLE, 2), N1 = A * A, N2 = B * B;
      if (N2 > 4000 || N1 < 25) return null;
      return {
        question: `${one} and ${two} start at the same lamp post. Each walks at random with steps of 1 m, and neither cares what the other does. ${one} takes ${num(N1)} steps and ${two} takes ${num(N2)}. How far apart are they then, typically?`,
        right: { value: c, why: `Seen from ${one}, ${two} has made ${num(N1)} + ${num(N2)} = ${num(N1 + N2)} random steps. The root of that is ${num(c)} m.` },
        wrong: [
          { value: A + B, why: `You added the two typical distances, ${num(A)} and ${num(B)}. That would be right only if they always went in opposite directions.`, mistake: "grows-evenly", work: [`√${num(N1)} + √${num(N2)} = ${num(A)} + ${num(B)} = ${num(A + B)} m`] },
          { value: A === B ? 0 : B - A, why: "You took one distance from the other. That would be right only if both went the same way.", mistake: "evens-out", work: [`${num(B)} − ${num(A)} = ${num(B - A)} m`] },
          { value: B, why: `That is how far ${two} is from the lamp post. ${one} has not stayed there.`, mistake: "stopped-early", work: [`√${num(N2)} = ${num(B)} m`] },
        ],
        typed: { unit: "m", hint: "Stand beside one of the two and watch the other. How many random steps separate you?" },
        solution: [`Undo ${one}'s steps in your head, one by one. That leads from ${one} back to the lamp post, and from there ${two}'s steps lead on.`, `So one long random walk leads from ${one} to ${two}, with ${num(N1)} + ${num(N2)} = ${num(N1 + N2)} steps.`, `Its typical length is √${num(N1 + N2)} = ${num(c)} m.`],
        sense: `More than either of the two distances, ${num(A)} and ${num(B)} m, and less than their sum. The squares add up, as at a right angle.`,
        proof: () => { let square = 0; for (let i = 0; i < N1; i++) square += 1; for (let i = 0; i < N2; i++) square += 1; return Math.sqrt(square); },
      };
    },
  },
  {
    id: "typical-miss", name: "How far off is normal?",
    spot: "Something is tried N times and counted: heads, hits, sixes. You know what to expect on average, and the question is by how much a usual result differs from that.",
    teach: [
      "A cook bakes for 400 guests, and half of them like soup. She expects 200 for soup. Should she be surprised by 207? By 240? To answer that she needs one number: how far off is usual.",
      "Each guest is a small coin flip. One more than expected here, one fewer there, and most of it cancels. What is left over grows with the root of the number of guests, as in a random walk. For fifty-fifty choices the usual miss is ½√N. For 400 that is ½ × 20 = 10. So 207 is nothing, and 240 is four times the usual miss, so it needs a reason.",
      "When the choice is lopsided there is less left to chance. If 9 in 10 like soup, most guests are no surprise. The rule for all cases is √(N p q), where p is the chance of a yes and q the chance of a no. For 400 guests and p = 0.9 it is √36 = 6.",
      "About two results in three lie within one such miss of the middle, and about 95 in a hundred within two.",
    ],
    see: {
      demo: { plot: "tosses" },
      guess: "Set 60 tries. With a chance of 0.5 the count swings around 30. With 0.8 it swings around 48, a larger number. Which of the two swings more? Compare the readout \"Typical miss\" and the width of the hill.",
      saw: "The coin swings more, by 3.9 against 3.1. The hill at 0.8 stands farther to the right, but it is narrower. A chance near 1 leaves less room for luck.",
    },
    plan: [
      "Write down N, p, and q = 1 − p.",
      "The expected number is N × p. That is the middle, not the miss.",
      "Multiply N × p × q, and then take the root. For p = ½ this is ½√N.",
      "Compare a result with that: once the typical miss is ordinary, more than twice is rare, and five times is hardly ever luck.",
    ],
    say: {
      ask: "I flipped 100 coins and got 56 heads. Is my coin bent?",
      points: ["You expect 50, and you missed by 6", "The typical miss for 100 flips is 5", "So a miss of 6 is quite ordinary", "Only something like 15 or more would be suspicious"],
      model: "Nothing speaks for that. In 100 flips you expect 50 heads, but the usual miss is half the root of 100, which is 5. You were off by 6, hardly more than usual. About one series in four is off by that much or more. If you had 70 heads, that would be four times the usual miss, and I would look at the coin.",
    },
    step: "How far off, when the chances are not equal?",
    make: (r, level): Made | null => {
      if (level === 1) {
        const root = r.pick([4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16, 20, 25, 30, 40, 50, 60, 80, 100]), N = root * root, half = N / 2, miss = root / 2;
        const [setup, what, most] = r.pick([["You flip N fair coins", "heads", 10000], ["In a hospital N children are born in a year, and girls and boys are taken to be equally likely", "girls", 6400], ["In a tiny box there are N molecules of gas, each as often in the left half as in the right", "molecules in the left half", 10000], ["N people choose at random between two equal doors", "people at the left door", 3600], ["Somebody guesses all the answers of a test with N yes-or-no questions", "right answers", 256]] as const);
        if (N > most || (N % 2 && !setup.includes("coins")) || (setup.includes("hospital") && N < 400)) return null;
        return {
          question: `${setup.replace("N", num(N))}. The average is ${num(half)} ${what}. By how much is a typical result above or below that?`,
          right: { value: miss, why: `For fifty-fifty the typical miss is ½√N: ½ × √${num(N)} = ½ × ${root} = ${num(miss)}.` },
          wrong: [
            { value: root, why: `√${num(N)} = ${root} is the typical lead of the one side over the other. The number itself is off by half of that.`, mistake: "walk-for-count", work: [`√${num(N)} = ${root}`] },
            { value: N / 4, why: `${num(N / 4)} is the average square of the miss, N × ½ × ½. The root is still missing.`, mistake: "stopped-early", work: [`${num(N)} × ½ × ½ = ${num(N / 4)}`] },
            { value: half, why: "That is the average itself. The question asks how far a result strays from it.", mistake: "stopped-early", work: [`${num(N)} / 2 = ${num(half)}`] },
            { value: 0, why: "The average is no promise. Exactly the average comes up only now and then.", mistake: "chance-is-promise", work: ["Half of them, as expected"] },
          ],
          typed: { unit: what, hint: "Use ½√N." },
          solution: [`Each try is a fair coin flip, so the rule for fifty-fifty holds: ½√N.`, `√${num(N)} = ${root}, and half of that is ${num(miss)}.`],
          sense: `So anything from ${num(half - miss)} to ${num(half + miss)} is quite ordinary.`,
          proof: () => missOf(N, 0.5),
        };
      }
      /** Number of tries, chance of a success, and that chance as it is said. All give a round typical miss. */
      const CASES = [[180, 1 / 6, "1/6"], [720, 1 / 6, "1/6"], [1620, 1 / 6, "1/6"], [100, 0.9, "90%"], [400, 0.9, "90%"], [900, 0.9, "90%"], [1600, 0.9, "90%"], [100, 0.1, "10%"], [400, 0.1, "10%"], [900, 0.1, "10%"], [2500, 0.1, "10%"], [100, 0.2, "20%"], [400, 0.2, "20%"], [625, 0.2, "20%"], [900, 0.2, "20%"], [100, 0.8, "80%"], [225, 0.8, "80%"], [625, 0.8, "80%"], [900, 0.8, "80%"], [1600, 0.8, "80%"], [192, 0.25, "25%"], [300, 0.25, "25%"], [1200, 0.25, "25%"], [192, 0.75, "75%"], [1200, 0.75, "75%"], [2100, 0.3, "30%"], [2100, 0.7, "70%"], [600, 0.4, "40%"], [600, 0.6, "60%"], [2400, 0.6, "60%"], [10000, 0.02, "2%"], [2500, 0.02, "2%"]] as const;
      const [N, p, said] = r.pick(CASES), q = 1 - p, square = N * p * q, miss = Math.sqrt(square), e = N * p, die = said === "1/6";
      const stories = die ? [[`A die is rolled ${num(N)} times`, "sixes"], [`${num(N)} players each roll one die`, "sixes"]] : p >= 0.6 ? [[`A basketball player hits ${said} of all free throws. In a year of training there are ${num(N)} of them`, "hits"], [`A seed sprouts with a chance of ${said}, and ${num(N)} are sown`, "seedlings"], [`A medicine cures with a chance of ${said}, and ${num(N)} people take it`, "cures"], [`A battery lasts a year with a chance of ${said}, and ${num(N)} are sold`, "long-lived batteries"]] : p <= 0.02 ? [[`A light bulb is faulty with a chance of ${said}, and ${num(N)} are made in a day`, "faulty bulbs"], [`A letter gets lost with a chance of ${said}, and ${num(N)} are sent`, "lost letters"]] : [[`A visitor to a shop buys something with a chance of ${said}, and ${num(N)} come in a week`, "buyers"], [`An atom of a certain kind changes within a day with a chance of ${said}, and ${num(N)} of them are watched`, "changed atoms"], [`A shot from far away goes in with a chance of ${said}, and ${num(N)} are tried in a year of training`, "hits"]];
      const [setup, what] = r.pick(stories), P = die ? "1/6" : num(p), Q = die ? "5/6" : num(q), line = `√(${num(N)} × ${P} × ${Q})`;
      if (level === 2) return {
        question: `${setup}. On average that makes ${num(e)} ${what}. By how much is a typical result above or below ${num(e)}?`,
        right: { value: miss, why: `Here p = ${P} and q = ${Q}. The typical miss is ${line} = √${num(square)} = ${num(miss)}.` },
        wrong: [
          { value: Math.sqrt(N) / 2, why: `½√N is the rule for a chance of one half. Here the chance is ${said}, and there is less left to luck.`, mistake: "fair-rule-for-all", work: [`½ × √${num(N)} = ${num(Math.sqrt(N) / 2)}`] },
          { value: square, why: `${num(square)} is the average square of the miss. Take the root.`, mistake: "stopped-early", work: [`${num(N)} × ${P} × ${Q} = ${num(square)}`] },
          { value: Math.sqrt(N), why: "That is the length of a walk with full steps, the lead of a fair coin. It holds neither for a count nor for this chance.", mistake: "walk-for-count", work: [`√${num(N)} = ${num(Math.sqrt(N))}`] },
        ],
        typed: { unit: what, hint: `Here p = ${P}, so q = ${Q}. Use √(N p q).` },
        solution: [`Write down the chances: p = ${P} for a success and q = 1 − ${P} = ${Q} for the other.`, `One try has an average squared miss of p q. For ${num(N)} tries the squares add up: ${num(N)} × ${P} × ${Q} = ${num(square)}.`, `The root of that is the typical miss: ${num(miss)}.`],
        sense: `So ${num(e - miss)} or ${num(e + miss)} ${what} would surprise nobody.`,
        proof: () => missOf(N, p),
      };
      if (r.chance(0.5)) {
        const z = r.pick([0.5, 1.5, 2, 2.5, 3, 4, 5, 6]), up = r.chance(0.5), got = up ? e + z * miss : e - z * miss, off = z * miss;
        if (Math.abs(got - Math.round(got)) > 1e-6 || got < 0 || got > N) return null;
        return {
          question: `${setup}. In the end there were ${num(Math.round(got))} ${what}. How many typical misses away from the average is that?`,
          right: { value: z, why: `The average is ${num(e)}, so it is off by ${num(off)}. The typical miss is ${line} = ${num(miss)}. And ${num(off)} / ${num(miss)} = ${num(z)}.` },
          wrong: [
            { value: off, why: `That is how far off it is as a plain number. Compare it with the typical miss, ${num(miss)}.`, mistake: "stopped-early", work: [`${num(Math.round(Math.max(got, e)))} − ${num(Math.min(got, e))} = ${num(off)}`] },
            { value: off / (Math.sqrt(N) / 2), why: `You compared with ½√N. That is for fifty-fifty, and here the chance is ${said}.`, mistake: "fair-rule-for-all", work: [`½ × √${num(N)} = ${num(Math.sqrt(N) / 2)}`, `${num(off)} / ${num(Math.sqrt(N) / 2)} = ${num(off / (Math.sqrt(N) / 2))}`] },
            { value: off / square, why: "You divided by N p q. That is the square of the typical miss, so the root is missing.", mistake: "stopped-early", work: [`${num(off)} / ${num(square)} = ${num(off / square)}`] },
            { value: miss / off, why: "You divided the wrong way around. A larger miss must give a larger number.", mistake: "upside-down", work: [`${num(miss)} / ${num(off)} = ${num(miss / off)}`] },
          ],
          typed: { unit: "typical misses", hint: "Three numbers: the average, how far off the result is, and how far off is usual." },
          solution: [`The average is ${num(N)} × ${P} = ${num(e)}.`, `The result is off by ${num(off)}.`, `The usual miss is ${line} = √${num(square)} = ${num(miss)}.`, `${num(off)} / ${num(miss)} = ${num(z)}.`],
          sense: z <= 1 ? "That is quite ordinary. Nobody should look for a reason." : z <= 2 ? "A bit more than usual, but still nothing special. About 95 in a hundred results lie within two typical misses." : z <= 3 ? `That is rare. Luck strays so far or farther only about once in ${z === 3 ? 370 : 80} attempts. It is worth a second look.` : "Luck hardly ever does that. Something besides chance is probably at work.",
          proof: () => Math.abs(got - e) / missOf(N, p),
        };
      }
      const upper = r.chance(0.5), value = upper ? e + 2 * miss : e - 2 * miss;
      if (value < 1) return null;
      return {
        question: `${setup}. About 95 of 100 such series lie within two typical misses of the average. What is the ${upper ? "largest" : "smallest"} number of ${what} in that range?`,
        right: { value, why: `The average is ${num(e)} and the typical miss ${line} = ${num(miss)}. Two of them ${upper ? "above" : "below"} the average is ${num(e)} ${upper ? "+" : "−"} ${num(2 * miss)} = ${num(value)}.` },
        wrong: [
          { value: upper ? e + miss : e - miss, why: "That is one typical miss away. Only about two results in three lie within that.", mistake: "stopped-early", work: [`${num(e)} ${upper ? "+" : "−"} ${num(miss)} = ${num(upper ? e + miss : e - miss)}`] },
          { value: upper ? e + Math.sqrt(N) : e - Math.sqrt(N), why: `You used ½√N for the typical miss. That is for a chance of one half.`, mistake: "fair-rule-for-all", work: [`2 × ½ × √${num(N)} = ${num(Math.sqrt(N))}`, `${num(e)} ${upper ? "+" : "−"} ${num(Math.sqrt(N))} = ${num(upper ? e + Math.sqrt(N) : e - Math.sqrt(N))}`] },
          { value: upper ? e + 2 * square : e - 2 * square, why: "The root is missing. N p q is the square of the typical miss.", mistake: "stopped-early", work: [`2 × ${num(square)} = ${num(2 * square)}`, `${num(e)} ${upper ? "+" : "−"} ${num(2 * square)} = ${num(upper ? e + 2 * square : e - 2 * square)}`] },
          { value: 2 * miss, why: `That is how far the range reaches from the average. The average of ${num(e)} still has to come in.`, mistake: "stopped-early", work: [`2 × ${num(miss)} = ${num(2 * miss)}`] },
        ].filter((w) => w.value > 0 && w.value <= N),
        typed: { unit: what, hint: "Find the average and the typical miss first. Then go two misses from the average." },
        solution: [`The average is ${num(N)} × ${P} = ${num(e)}.`, `The typical miss is ${line} = √${num(square)} = ${num(miss)}.`, `Two typical misses are ${num(2 * miss)}, so the range goes from ${num(e - 2 * miss)} to ${num(e + 2 * miss)}.`, `The ${upper ? "largest" : "smallest"} number in it is ${num(value)}.`],
        sense: `Whoever gets ${num((upper && e + 5 * miss <= N) || e < 5 * miss ? e + 5 * miss : e - 5 * miss)}, five typical misses away, should look for a reason.`,
        proof: () => e + (upper ? 2 : -2) * missOf(N, p),
      };
    },
  },
  {
    id: "many-tries", name: "Many tries make it sure",
    spot: "A share or percentage comes from many tries: a poll, a measured chance, the pressure of a gas. The question is how exact it is, how many tries are needed, or whether a difference is real.",
    teach: [
      "Suppose you want to know what share of the peas in a big sack are green. You take out 100 and count 50 green ones. Your friend takes out 10,000 and counts 5,000. Both say 50%. But whose number would you trust?",
      "The count of 100 is usually off by about 5 peas. That is 5 in 100, or 5%. The count of 10,000 is usually off by 50 peas, ten times as many. But 50 in 10,000 is only 0.5%. The miss grew ten times, and the crowd grew a hundred times. So the share got ten times better.",
      "In general the count is off by ½√N, and the share by half of 1/√N. To halve the miss of the share you need four times as many tries. To make it ten times better you need a hundred times as many.",
      "Air shows where this ends. With 10²² molecules the pressure is off by about one part in 100 billion. No one feels that. Out of pure chance comes something as steady as a rock.",
    ],
    see: {
      demo: { plot: "tossshare" },
      guess: "With 100 flips the share is typically off by 5%. You want 2.5%, half as much. How many flips do you need: 200, or more? Guess, then move the slider and watch the second readout.",
      saw: "It takes 400 flips. At 200 the miss is still about 3.5%. And look at the first readout. While the share gets better, the number of heads is off by more, 10 instead of 5.",
    },
    plan: [
      "Is it about a count or a share? The count is off by √(N p q), the share by √(p q / N).",
      "Near fifty-fifty the share is off by 1 / (2√N).",
      "For a k times smaller miss you need k × k times as many tries.",
      "To judge a difference, divide it by the usual miss. Below 2 it may well be luck. At 5 luck is as good as ruled out.",
    ],
    say: {
      ask: "Two polls both say 52%. One asked 100 people, the other 10,000. Are they worth the same?",
      points: ["The share is the same, the evidence is not", "With 100 people the usual miss is 5 points", "With 10,000 it is half a point", "Only the second one shows that more than half agree"],
      model: "No. With 100 people the usual miss is about 5 points, so 52% could just as well be 47% or 57%. It says nothing about who is ahead. With 10,000 people the usual miss is half a point. Then 52% is four times that away from the middle, and one can be quite sure that more than half agree, if the people were picked by lot.",
    },
    step: "Finding a chance you do not know",
    make: (r, level): Made | null => {
      const POLLS = [["In a poll, N people picked by lot answer a question. About half say yes", "By how many percentage points is the share of yes usually off, from the luck of whom one asked?", "people"], ["Somebody flips a fair coin N times and works out the share of heads", "By how many percentage points is it typically off from 50%?", "flips"], ["A particle can break up in two ways, and N of them are watched. About half go each way", "By how many percentage points is the measured share typically off?", "particles"], ["A new medicine is tried on N patients. It helps about half of them", "By how many percentage points is the measured share typically off?", "patients"]] as const;
      if (level === 1) {
        const root = r.pick([10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 200]), N = root * root, [story, end, ones] = r.pick(POLLS), value = 50 / root;
        return {
          question: `${story.replace("N", num(N))}. ${end}`,
          right: { value, why: `The share is off by about 1 / (2√N) = 1 / (2 × ${root}) = ${num(1 / (2 * root))}, which is ${many(value, "point")}.` },
          wrong: [
            { value: root / 2, why: `That is how many ${ones} the count is off. As a share of ${num(N)} it is much smaller.`, mistake: "share-or-count", work: [`½ × √${num(N)} = ${num(root / 2)}`] },
            { value: 100 / root, why: "The half is missing. 1/√N belongs to the lead of the one side over the other.", mistake: "walk-for-count", work: [`100 / ${root} = ${num(100 / root)}`] },
            { value: 0, why: "Over many such series the average is right. A single one is nearly always a little off.", mistake: "chance-is-promise", work: ["Half of them, so exactly 50%"] },
            { value: 50 / N, why: "The root is missing. The miss shrinks with the root of the number, and not with the number itself.", mistake: "grows-evenly", work: [`1 / (2 × ${num(N)}) = ${num(1 / (2 * N))}`, `Times 100 that is ${many(50 / N, "point")}.`] },
          ],
          typed: { unit: "points", hint: "The share is off by about 1 / (2√N). Times 100 it is in percentage points." },
          solution: [`The count is typically off by ½√N = ½ × ${root} = ${num(root / 2)}.`, `As a share of ${num(N)} that is ${num(root / 2)} / ${num(N)} = ${num(1 / (2 * root))}.`, `In percentage points: ${num(value)}.`],
          sense: value > 3 ? "So a single percent more or less means nothing here." : value > 1 ? "That is why good polls ask a thousand people or more." : "That is exact enough to see even small differences.",
          proof: () => (100 * missOf(N, 0.5)) / N,
        };
      }
      if (level === 2) {
        const k = r.pick([2, 3, 4, 5, 10]);
        if (r.chance(0.55)) {
          const N = r.pick([100, 200, 400, 500, 1000, 1600, 2500]), more = N * k * k, now = round(50 / Math.sqrt(N), 2), [who, thing, ones] = r.pick([["A poll", "people", "people"], ["An experiment", "decays", "decays"], ["A test of a new seed", "seeds", "seeds"], ["A study of a new drug", "patients", "patients"]] as const);
          return {
            question: `${who} with ${num(N)} ${thing} gives a share that is off by about ${many(now, "point")}, from luck alone. How many ${ones} would it take to make this ${k} times smaller?`,
            right: { value: more, why: `The miss of a share shrinks with the root of the number. For ${k} times smaller it takes ${k} × ${k} = ${k * k} times as many: ${num(more)}.` },
            wrong: [
              { value: N * k, why: `You took ${times(k)} as many for ${k} times better. Luck gives way only with the root.`, mistake: "grows-evenly", work: [`${k} × ${num(N)} = ${num(k * N)}`] },
              { value: N / (k * k), why: "You turned it over. Fewer tries make the share less exact.", mistake: "upside-down", work: [`${num(N)} / ${k * k} = ${num(N / (k * k))}`] },
              { value: k * k, why: `${k * k} is how many times as many it takes. Multiply it by ${num(N)}.`, mistake: "stopped-early", work: [`${k} × ${k} = ${k * k}`] },
            ],
            typed: { unit: ones, hint: `The miss goes with 1/√N. By which factor must N grow, so that √N grows ${k} times?` },
            solution: ["The share is off by an amount that goes with 1/√N.", `To make it ${k} times smaller, √N must be ${k} times larger.`, `So N must be ${k} × ${k} = ${k * k} times larger: ${k * k} × ${num(N)} = ${num(more)}.`],
            sense: "The last bit of exactness is the most expensive. That is why polls stop at a thousand or two.",
            proof: () => { let n = N; const goal = spread(100, 0.5) / 100 * Math.sqrt(100 / N) / k; while (Math.sqrt(0.25 / n) > goal * (1 + 1e-9)) n += N / 100; return n; },
          };
        }
        const [N, p] = r.pick([[100, 0.1], [100, 0.2], [400, 0.1], [400, 0.2], [900, 0.1], [2500, 0.2], [1600, 0.8], [2500, 0.9], [625, 0.8], [1200, 0.25], [300, 0.75], [2100, 0.3], [600, 0.4], [10000, 0.9], [900, 0.8]] as const), value = 100 * Math.sqrt((p * (1 - p)) / N), what = p > 0.5 ? r.pick([["battery", "batteries", "lasts a year", "last a year"], ["seed", "seeds", "sprouts", "sprout"], ["patient", "patients", "gets well", "get well"]] as const) : r.pick([["visitor", "visitors", "buys something", "buy something"], ["particle", "particles", "breaks up in the rarer way", "break up in the rarer way"], ["bird with a ring", "birds with a ring", "is seen again", "are seen again"]] as const);
        return {
          question: `Of ${num(N)} ${what[1]}, ${num(100 * p)}% ${what[3]}. From this one estimates the chance that a ${what[0]} ${what[2]}. By how many percentage points may this estimate be off, typically?`,
          right: { value, why: `The share is off by √(p q / N) = √(${num(p)} × ${num(round(1 - p, 3))} / ${num(N)}) = ${num(value / 100)}, which is ${many(value, "point")}.` },
          wrong: [
            { value: 50 / Math.sqrt(N), why: `1 / (2√N) is for shares near one half. Here it is ${num(100 * p)}%, and there is less left to luck.`, mistake: "fair-rule-for-all", work: [`50 / ${num(Math.sqrt(N))} = ${num(50 / Math.sqrt(N))}`] },
            { value: Math.sqrt(N * p * (1 - p)), why: `That is by how many ${what[1]} the count is off. The question is about the share.`, mistake: "share-or-count", work: [`√(${num(N)} × ${num(p)} × ${num(round(1 - p, 3))}) = ${num(Math.sqrt(N * p * (1 - p)))}`] },
            { value: 100 * p * (1 - p), why: "You left out the number of tries. With more of them the estimate gets better.", mistake: "stopped-early", work: [`${num(p)} × ${num(round(1 - p, 3))} = ${num(p * (1 - p))}`] },
          ],
          typed: { unit: "points", hint: "The count is off by √(N p q). Divide by N to get the share." },
          solution: [`Take p = ${num(p)} and q = ${num(round(1 - p, 3))}.`, `The count is typically off by √(${num(N)} × ${num(p)} × ${num(round(1 - p, 3))}) = ${num(Math.sqrt(N * p * (1 - p)))}.`, `As a share of ${num(N)} that is ${num(value / 100)}, or ${many(value, "percentage point")}.`],
          sense: `One would write ${num(p)} ± ${num(value / 100, 2)}.`,
          proof: () => (100 * missOf(N, p)) / N,
        };
      }
      if (r.chance(0.5)) {
        const extra = r.pick([0.5, 1, 2, 3, 4, 5]), root = r.pick([10, 20, 30, 40, 50, 60, 80, 100, 150, 200]), N = root * root, z = (extra / 100) * 2 * root, got = N * (0.5 + extra / 100), [setup, ones] = r.pick([["A coin is flipped N times and shows heads G times", "a fair coin"], ["Of N babies, G are boys", "equal chances for boys and girls"], ["In a poll, G of N people picked by lot prefer the first name on the list", "no preference"], ["A wheel that is half red stops on red G times in N spins", "a fair wheel"], ["Of N particles, G fly off upward and the rest downward", "equal chances for up and down"]] as const);
        if (!Number.isInteger(round(got, 6)) || z < 0.4 || z > 16 || z === 1 || (setup.includes("babies") && extra > 1)) return null;
        return {
          question: `${setup.replace("N", num(N)).replace("G", num(Math.round(got)))}, a share of ${num(50 + extra)}%. How many typical misses is that away from what one expects with ${ones}?`,
          right: { value: z, why: `One expects ${num(N / 2)}, and it is off by ${num(got - N / 2)}. The typical miss is ½√${num(N)} = ${num(root / 2)}. So it is ${num(got - N / 2)} / ${num(root / 2)} = ${num(z)} of them.` },
          wrong: [
            { value: extra / 5, why: `You compared the ${many(extra, "point")} with the 5% of 100 tries. With ${num(N)} tries ${N > 100 ? "much less" : "just that"} is usual.`, mistake: "share-or-count", work: [`${num(extra)} / 5 = ${num(extra / 5)}`] },
            { value: got - N / 2, why: "That is how many too many there are. Whether that is much depends on the usual miss.", mistake: "stopped-early", work: [`${num(Math.round(got))} − ${num(N / 2)} = ${num(got - N / 2)}`] },
            { value: z / 2, why: "You divided by √N. For a count the usual miss is half of that.", mistake: "walk-for-count", work: [`${num(got - N / 2)} / ${root} = ${num(z / 2)}`] },
          ],
          typed: { unit: "typical misses", hint: "How many too many are there? And how many too many would be usual?" },
          solution: [`With ${ones} one expects half: ${num(N / 2)}.`, `The result is ${num(got - N / 2)} above that.`, `Usual is ½√${num(N)} = ½ × ${root} = ${num(root / 2)}.`, `${num(got - N / 2)} / ${num(root / 2)} = ${num(z)}.`],
          sense: z < 2 ? "That can well be luck. One could not say anything from this." : z < 4 ? "That is suspicious, but not yet a proof." : "Luck alone hardly ever does that. The difference is real.",
          proof: () => (got - N / 2) / missOf(N, 0.5),
        };
      }
      const tilt = r.pick([1, 2, 2.5, 4, 5, 10]), z = r.pick([2, 4, 5]), root = (z * 50) / tilt, N = root * root, [thing, ones] = r.pick([["A coin is slightly bent and shows heads T of the time", "flips"], ["In a country T of all babies are boys", "births"], ["In a certain decay the particle flies upward T of the time", "decays"], ["A loaded wheel stops on red T of the time", "spins"]] as const);
      if (!Number.isInteger(N) || N < 25 || (ones === "births" && tilt > 1)) return null;
      return {
        question: `${thing.replace("T", `${num(50 + tilt)}%`)}. How many ${ones} must one count, so that the ${num(tilt)} extra ${tilt === 1 ? "point is" : "points are"} ${times(z)} the typical miss?`,
        right: { value: N, why: `The share is typically off by 50/√N points. ${capital(times(z))} that must be ${num(tilt)}, so √N = ${z} × 50 / ${num(tilt)} = ${num(root)}, and N = ${num(N)}.` },
        wrong: [
          { value: root, why: `${num(root)} is √N. Square it to get the number itself.`, mistake: "stopped-early", work: [`${z} × 50 / ${num(tilt)} = ${num(root)}`] },
          { value: N / (z * z), why: `Then the extra points would be just as large as the usual miss. They should be ${times(z)} as large.`, mistake: "stopped-early", work: [`(50 / ${num(tilt)})² = ${num(N / (z * z))}`] },
          { value: N / z, why: `For ${times(z)} the certainty it takes ${z} × ${z} = ${z * z} times as many, and not ${times(z)} as many.`, mistake: "grows-evenly", work: [`(50 / ${num(tilt)})² × ${z} = ${num(N / z)}`] },
          { value: 4 * N, why: "You took 1/√N for the usual miss of a share. It is half of that.", mistake: "walk-for-count", work: [`(${z} × 100 / ${num(tilt)})² = ${num(4 * N)}`] },
        ],
        typed: { unit: ones, hint: `With N tries the share is typically off by 50/√N points. For which N is ${times(z)} that equal to ${num(tilt)}?` },
        solution: [`With N tries the share is typically off by 1 / (2√N), which is 50/√N percentage points.`, `${capital(times(z))} that should be ${many(tilt, "point")}: ${z} × 50 / √N = ${num(tilt)}.`, `So √N = ${num(z * 50)} / ${num(tilt)} = ${num(root)}.`, `N = ${num(root)}² = ${num(N)}.`],
        sense: "The smaller the effect, the more one has to count: half the effect takes four times the tries. That is why experiments on rare things run for years.",
        proof: () => solve((n) => (tilt / 100) * n - z * Math.sqrt(n * 0.25), 1, 1e8),
      };
    },
  },
  {
    id: "density", name: "Chance per meter",
    spot: "Something can be anywhere along a line, a road or a stretch of time. There is a curve, or \"each place equally likely\", and the question is a density or the chance for a stretch.",
    teach: [
      "Roll 1 kg of dough into an even string 10 m long. How much dough is at the point 3.7 m? None, for a point has no width. How much is in one meter? 0.1 kg. So the string has 0.1 kg of dough per meter, and you can cut off as much as you like: 2 m weigh 0.2 kg.",
      "Chance behaves like the dough. There is exactly 1 of it in all, for the thing must be somewhere. The density says how thick it lies at each place, as chance per meter or per second. To get a chance, take a stretch: density times width.",
      "If the string is uneven, it is still 1 kg in all. Where it is thicker, the curve is higher. Push the dough together in the middle and the ends get thin. That is the bell curve. Roll it out to twice the length and each meter must hold half as much.",
      "On a graph, height times width is an area. So chances are areas, and the whole area is 1.",
    ],
    see: {
      demo: { plot: "bell" },
      guess: "With 9 steps the bell stands at 0.133 per meter in the middle. How likely is it to find a walker in the one meter around the start? Then go to 36 steps. The bell gets twice as wide. What must its height do?",
      saw: "The chance for that meter is 0.133 × 1 m, about 13%. With 36 steps the height drops to 0.066, half as much. Twice as wide and half as high: the area stays 1.",
    },
    plan: [
      "What is the whole range, and is every place equally likely?",
      "Use the total: all the area together is 1. For an even spread the density is 1 divided by the length of the range.",
      "Chance for a stretch = density × width of the stretch.",
      "For a bell curve remember the areas: 68% within one σ, about 95% within two.",
      "Check the unit: a density is per meter or per second, a chance has no unit.",
    ],
    say: {
      ask: "If the chance for each exact place is zero, how can the thing be anywhere?",
      points: ["A single point has no width", "Chance belongs to stretches, not to points", "Each stretch has a chance, density times width", "All stretches together make 1"],
      model: "A single point is infinitely thin, so nothing of the chance falls on it alone. The chance lies on stretches. Any stretch, even a very short one, has some chance: the density there times the width. If I add up all the stretches, I get 1, for the thing is somewhere. It is like the weight of a rope. No single point of it weighs anything, and still the rope is heavy.",
    },
    step: "From steps to a smooth curve",
    make: (r, level): Made | null => {
      const EVEN = [["A bus is somewhere along a road of L km, each place equally likely", "km", "km", [4, 5, 8, 10, 12, 16, 20, 25, 40], "to find it in one certain stretch of W km", [0.2, 0.5, 1, 2, 3]], ["A pipe of L m leaks at one place, and each place is equally likely", "m", "m", [20, 40, 50, 80, 100, 200, 250], "that the leak is in one certain piece of W m", [1, 2, 4, 5, 10]], ["A train arrives at some moment in the next L minutes, each moment equally likely", "minute", "minutes", [4, 5, 8, 10, 12, 15, 20, 30], "that it comes within the next W minutes", [1, 2, 3, 4]], ["A spinning pointer stops at any of 360 degrees, all equally likely", "degree", "degrees", [360], "that it stops in a certain sector of W degrees", [18, 30, 36, 45, 60, 72, 90]], ["A meteor lands somewhere on a line of L km between two towns, each place equally likely", "km", "km", [20, 30, 40, 50, 60, 80], "that it lands on a certain stretch of W km", [1, 2, 3, 5, 6]]] as const;
      const [story, unit, units, lengths, asks, widths] = r.pick(EVEN), L = r.pick(lengths), W = r.pick(widths), tell = story.replace("L", num(L));
      if (level === 1) {
        if (W >= L * 0.6) return null;
        if (r.chance(0.4) && unit !== "degree") return {
          question: `${tell}. What is the probability density, per ${unit}?`,
          right: { value: 1 / L, why: `All the chance together is 1, spread evenly over ${num(L)} ${units}. So 1 / ${num(L)} = ${num(1 / L)} per ${unit}.` },
          wrong: [
            { value: 1, why: `Then the whole range would hold 1 × ${num(L)} = ${num(L)}. It is the area that must be 1, and not the height.`, mistake: "height-is-chance", work: ["It must be somewhere, so 1"] },
            { value: L, why: "You put the length on top. A longer range must make the chance per piece smaller.", mistake: "upside-down", work: [`${num(L)} / 1 = ${num(L)}`] },
            { value: 0, why: "The chance of one exact place is zero. The density is the chance per piece of length or time, and that is not zero.", mistake: "height-is-chance", work: ["One point out of endlessly many"] },
          ],
          typed: { unit: `per ${unit}`, hint: "All the chance together is 1. It is spread evenly." },
          solution: [`It must be somewhere in the range, so the whole chance is 1.`, `It is spread evenly over ${num(L)} ${units}: 1 / ${num(L)} = ${num(1 / L)} for each ${unit}.`],
          sense: `Check: ${num(L)} pieces with ${num(1 / L)} each make 1 again.`,
          proof: () => solve((h) => area(() => h, 0, L, 200) - 1, 0, 10),
        };
        return {
          question: `${tell}. What is the chance ${asks.replace("W", num(W)).replace("1 minutes", "minute")}, in percent?`,
          right: { value: (100 * W) / L, why: `The density is 1 / ${num(L)} per ${unit}. Times the width: ${num(W)} / ${num(L)} = ${num(W / L)}, or ${num((100 * W) / L)}%.` },
          wrong: [
            { value: 100 / L, why: `That is the chance for a single ${unit}. The question is about ${many(W, unit, units)}.`, mistake: "height-is-chance", work: [`1 / ${num(L)} = ${num(100 / L)}%`] },
            { value: (100 * L) / W, why: "You divided the wrong way around. A chance can never be more than 100%.", mistake: "upside-down", work: [`${num(L)} / ${num(W)} = ${num(L / W)}, or ${num((100 * L) / W)}%`] },
            { value: 0, why: "One exact point has the chance zero. A stretch has a width, and so it has a chance.", mistake: "height-is-chance", work: ["Any place out of endlessly many"] },
            { value: 50, why: "It is there or it is not, but that does not make it fifty-fifty. It is only a small part of the range.", mistake: "all-results-equal", work: ["There or not there"] },
          ],
          typed: { unit: "%", hint: "How large a part of the whole range is that?" },
          solution: [`The chance is spread evenly: 1 / ${num(L)} for each ${unit}.`, `The part in question has ${many(W, unit, units)}, so its chance is ${num(W)} × 1 / ${num(L)} = ${num(W / L)}.`, `That is ${num((100 * W) / L)}%.`],
          sense: `The whole range is ${num(L / W)} times as large, and it must have 100%.`,
          proof: () => { let hits = 0; for (let i = 0; i < 9000; i++) if (((i + 0.5) / 9000) * L < W) hits++; return hits / 90; },
        };
      }
      const height = (s: number) => 1 / (s * Math.sqrt(2 * Math.PI)), bell = (s: number) => (x: number) => height(s) * Math.exp((-x * x) / (2 * s * s));
      if (level === 2) {
        if (r.chance(0.5)) {
          const N = r.pick([9, 16, 25, 36, 49, 64, 81, 100, 144, 225, 400]), s = Math.sqrt(N), h = height(s), crowd = r.pick([1000, 2000, 5000, 10000]), wide = r.pick([0.5, 1, 2]);
          if (wide > s / 2.5) return null;
          return {
            question: `${num(crowd)} walkers start at zero and take ${N} random steps each, typically 1 m long. Their bell curve then stands at ${num(h)} per meter in the middle. About how many walkers are in the ${num(wide)} m stretch around the start, half of it on each side?`,
            right: { value: crowd * h * wide, why: `The chance for one walker is height × width: ${num(h)} × ${num(wide)} = ${num(h * wide)}. For ${num(crowd)} walkers that makes ${num(crowd * h * wide)}.` },
            wrong: [
              ...(wide === 1 ? [{ value: h, why: `That is the chance for one walker to be in that meter. There are ${num(crowd)} of them.`, mistake: "stopped-early", work: [`${num(h)} × 1 = ${num(h)}`] }] : [{ value: crowd * h, why: `You read the chance from the height alone. The stretch is ${num(wide)} m wide, and not 1 m.`, mistake: "height-is-chance", work: [`${num(crowd)} × ${num(h)} = ${num(crowd * h)}`] }]),
              { value: (crowd * h) / s, why: `You divided by the width of the bell, ${num(s)} m. The width that counts is that of the stretch.`, mistake: "upside-down", work: [`${num(crowd)} × ${num(h)} / ${num(s)} = ${num((crowd * h) / s)}`] },
              { value: 0.68 * crowd, why: `68% are within one σ, and that is ${num(s)} m to each side. The stretch here is much narrower.`, mistake: "fair-rule-for-all", work: [`0.68 × ${num(crowd)} = ${num(0.68 * crowd)}`] },
              { value: 0, why: "On the exact point zero there is nobody. But this is a stretch with a width.", mistake: "height-is-chance", work: ["The chance of one point is zero"] },
            ],
            typed: { unit: "walkers", hint: "Chance = height × width. Then ask how many of the crowd that makes." },
            solution: [`In a narrow stretch around the middle the curve is nearly level, at ${num(h)} per meter.`, `Chance = height × width = ${num(h)} × ${num(wide)} = ${num(h * wide)}.`, `Of ${num(crowd)} walkers that is ${num(crowd * h * wide)}.`],
            sense: `σ is ${num(s)} m here, so most walkers are outside of this narrow stretch.`,
            proof: () => crowd * area(bell(s), -wide / 2, wide / 2, 200),
          };
        }
        const k = r.pick([2, 3, 4, 5]), a = r.pick([2, 3, 4, 5, 6]), b = r.pick([2, 4, 5, 6, 8, 10]), h = 1 / (k * a + b), total = r.chance(0.5), value = total ? 100 * k * a * h : h, [thing, near, far] = r.pick([["A lost dog is on a path", "near the house", "beyond"], ["A bus is on a road", "in the slow traffic of the town", "outside the town"], ["A fault is somewhere in a cable", "under water", "on land"]] as const);
        return {
          question: `${thing}. On the ${many(a, "km")} ${near} each kilometer is ${times(k)} as likely as on the ${many(b, "km")} ${far}. ${total ? `What is the chance that it is on the part ${near}, in percent?` : `What is the density on the part ${far}, per km?`}`.replace(/(\d) kms/g, "$1 km"),
          right: { value, why: `Call the density ${far} h. Then ${k} h × ${a} + h × ${b} = ${k * a + b} h = 1, so h = ${num(h)} per km.${total ? ` The part ${near} has ${k * a} h = ${num(k * a * h)}, or ${num(value)}%.` : ""}` },
          wrong: total ? [
            { value: (100 * a) / (a + b), why: `You went by the length alone. Each kilometer ${near} counts ${times(k)} as much.`, mistake: "all-results-equal", work: [`${a} / ${a + b} = ${num((100 * a) / (a + b))}%`] },
            { value: (100 * k) / (k + 1), why: `You compared one kilometer with one kilometer. The parts are ${a} and ${b} km long, and that counts as well.`, mistake: "height-is-chance", work: [`${k} / ${k + 1} = ${num((100 * k) / (k + 1))}%`] },
            { value: 100 * b * h, why: "That is the chance for the other part.", mistake: "stopped-early", work: [`${b} × ${num(h)} = ${num(100 * b * h)}%`] },
          ] : [
            { value: 1 / (a + b), why: `That would be right if all kilometers were alike. The part ${near} takes more than its share.`, mistake: "all-results-equal", work: [`1 / ${a + b} = ${num(1 / (a + b))}`] },
            { value: k * h, why: `That is the density ${near}. The question asks for the other part.`, mistake: "stopped-early", work: [`${k} × ${num(h)} = ${num(k * h)}`] },
            { value: 1 / (k + 1), why: `You shared the 1 between two heights. It has to be shared by area: height times length.`, mistake: "height-is-chance", work: [`1 / (${k} + 1) = ${num(1 / (k + 1))}`] },
            { value: b * h, why: "That is the chance for the whole part. The density is the chance for a single kilometer.", mistake: "height-is-chance", work: [`${b} × ${num(h)} = ${num(b * h)}`] },
          ],
          typed: { unit: total ? "%" : "per km", hint: "Call the lower density h and write down the whole area. It must be 1." },
          solution: [`Call the density ${far} h. The one ${near} is ${k} h.`, `The whole area is 1: ${k} h × ${a} + h × ${b} = ${k * a} h + ${b} h = ${k * a + b} h = 1.`, `So h = 1 / ${k * a + b} = ${num(h)} per km.`, ...(total ? [`The part ${near} has ${k * a} × ${num(h)} = ${num(k * a * h)}, or ${num(value)}%.`] : [])],
          sense: total ? `By length alone it would be ${num((100 * a) / (a + b))}%. It has to be more, since each of these kilometers is more likely.` : `Check: ${k * a} × ${num(h)} + ${b} × ${num(h)} makes 1.`,
          proof: () => { const low = solve((q) => area((x) => (x < a ? k * q : q), 0, a + b, (a + b) * 20) - 1, 0, 5); return total ? 100 * area(() => k * low, 0, a, 50) : low; },
        };
      }
      if (r.chance(0.35)) {
        const sigma = r.pick([5, 6, 8, 10, 12, 15, 20]), z = r.pick([1, 1, 1.5, 2, 2]), crowd = r.pick([10000, 20000, 50000, 100000]), x = z * sigma, h = height(sigma), fall = Math.exp((-z * z) / 2), value = crowd * h * fall, beyond = z === 1 ? 0.16 : z === 2 ? 0.025 : 0.067;
        return {
          question: `${num(crowd)} walkers start at zero on a line and take many random steps. After that their bell curve has the width σ = ${num(sigma)} m. About how many of them are in the 1 m stretch around the place ${num(x)} m to the right of the start? The bell is p(x) = 1 / (σ √(2π)) × e^(−x² / (2σ²)).`,
          right: { value, why: `The bell is ${num(h)} per meter high in the middle. At x = ${z === 1 ? "" : num(z)}σ it has fallen to e^(−${num((z * z) / 2)}) = ${num(fall)} of that. So ${num(h)} × ${num(fall)} = ${num(h * fall)} per meter, and with ${num(crowd)} walkers that is about ${num(value)} in 1 m.` },
          wrong: [
            { value: crowd * h, why: `That is how many are in the 1 m stretch at the start. At ${num(x)} m the curve is much lower.`, mistake: "all-results-equal", work: [`${num(h)} × ${num(crowd)} = ${num(crowd * h)}`] },
            { value: crowd * beyond, why: `Those are all the walkers beyond ${num(x)} m on that side, about ${num(100 * beyond)}%. The question is about a single meter.`, mistake: "fair-rule-for-all", work: [`${num(100 * beyond)}% of ${num(crowd)} = ${num(crowd * beyond)}`] },
            { value: crowd * h * fall * fall, why: "The 2 below the line was left out. The power is x² divided by twice σ².", mistake: "stopped-early", work: [`e^(−${num(z * z)}) = ${num(fall * fall)}`, `${num(h)} × ${num(fall * fall)} × ${num(crowd)} = ${num(crowd * h * fall * fall)}`] },
            { value: h * fall, why: `That is the chance for one walker. There are ${num(crowd)} of them.`, mistake: "stopped-early", work: [`${num(h)} × ${num(fall)} = ${num(h * fall)}`] },
          ],
          typed: { unit: "walkers", hint: `How many σ is ${num(x)} m? Put that into the formula. The e is about 2.718, and a calculator can do the power.` },
          solution: [`The height in the middle is 1 / (σ √(2π)) = 1 / (${num(sigma)} × 2.507) = ${num(h)} per meter.`, `${num(x)} m is ${z === 1 ? "just one" : num(z)} σ. So x² / (2σ²) = ${num(z * z)} / 2 = ${num((z * z) / 2)}.`, `e^(−${num((z * z) / 2)}) = ${num(fall)}, so at this place the curve is ${num(h)} × ${num(fall)} = ${num(h * fall)} per meter high.`, `Chance = height × width = ${num(h * fall)} × 1. Of ${num(crowd)} walkers that is about ${num(value)}.`],
          sense: `In the middle there are about ${num(crowd * h)} walkers in 1 m, so here there must be fewer.`,
          proof: () => crowd * area(bell(sigma), x - 0.5, x + 0.5, 200),
        };
      }
      if (r.chance(0.5)) {
        const s = r.pick([0.5, 1, 1.5, 2]), root = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), sigma = s * root, crowd = r.pick([400, 1000, 2000, 4000, 10000]), m = r.pick([1, 2]), side = r.chance(0.5), part = m === 1 ? 0.32 : 0.05, share = side ? part / 2 : part, value = crowd * share;
        return {
          question: `${num(crowd)} walkers start at zero on a line. Each takes ${root * root} random steps of typically ${num(s)} m. About how many end up more than ${num(m * sigma)} m ${side ? "to the right of the start" : "from the start, on either side"}? Use 68% within one σ and 95% within two.`,
          right: { value, why: `σ = ${num(s)} × √${root * root} = ${num(sigma)} m, so ${num(m * sigma)} m is ${m === 1 ? "one σ" : "two σ"}. Outside of that are ${num(100 * part)}%${side ? `, half of them on the right: ${num(100 * share)}%` : ""}. That makes ${num(value)}.` },
          wrong: [
            { value: side ? crowd * part : value / 2, why: side ? "That counts both ends of the bell. Only the right one is asked." : "That counts one end of the bell. The question asks for both sides.", mistake: side ? "stopped-early" : "counted-one-way", work: [`${num(100 * (side ? part : part / 2))}% of ${num(crowd)} = ${num(crowd * (side ? part : part / 2))}`] },
            { value: crowd * (1 - part), why: "Those are the ones within that distance. The question asks for the ones beyond.", mistake: "stopped-early", work: [`${num(100 * (1 - part))}% of ${num(crowd)} = ${num(crowd * (1 - part))}`] },
            { value: 0, why: `The typical distance is ${num(sigma)} m, but that is no border. A few always get much farther.`, mistake: "chance-is-promise", work: [`σ = ${num(sigma)} m`] },
          ],
          typed: { unit: "walkers", hint: "First find σ, the typical step times √N. How many σ is that distance? What lies outside?" },
          solution: [`The width of the bell is σ = ${num(s)} × √${root * root} = ${num(s)} × ${root} = ${num(sigma)} m.`, `So ${num(m * sigma)} m is ${m === 1 ? "just one σ" : "two σ"} away.`, `Within that are ${num(100 * (1 - part))}%, so outside are ${num(100 * part)}%.`, `${side ? `The bell is even on both sides, so half of these, ${num(100 * share)}%, are on the right. ` : ""}${num(share)} × ${num(crowd)} = ${num(value)}.`],
          sense: m === 1 ? "Being farther away than the typical distance is quite common. It happens to about one walker in three." : "Being more than twice as far as typical happens to about one walker in twenty.",
          proof: () => { const tail = 1 - 2 * area(bell(1), 0, m, 400), said = m === 1 ? 0.32 / 0.3173 : 0.05 / 0.0455; return crowd * tail * said * (side ? 0.5 : 1); },
        };
      }
      const [thing, R, unit2] = r.pick([["A dart is thrown blindly and hits a round board of 20 cm radius", 20, "cm"], ["A raindrop falls into a round basin of 50 cm radius", 50, "cm"], ["A bird lands somewhere on a round field of 60 m radius", 60, "m"], ["A mushroom grows somewhere on a round clearing of 30 m radius", 30, "m"]] as const), f = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8]), d = R * f, inner = r.chance(0.6), value = 100 * (inner ? f * f : 1 - f * f);
      return {
        question: `${thing}, and every place there is equally likely. What is the chance that it is ${inner ? "closer to" : "farther from"} the center than ${num(d)} ${unit2}, in percent?`,
        right: { value, why: `Chance goes with area here. The inner circle has (${num(d)} / ${R})² = ${num(f)}² = ${num(f * f)} of the whole area${inner ? "" : `, and the ring around it has the rest, ${num(1 - f * f)}`}. That is ${num(value)}%.` },
        wrong: [
          { value: 100 * (inner ? f : 1 - f), why: `You went by the distance alone. But there is much less room close to the center than farther out, so the distances are not equally likely.`, mistake: "all-results-equal", work: [inner ? `${num(d)} / ${R} = ${num(100 * f)}%` : `1 − ${num(d)} / ${R} = ${num(100 * (1 - f))}%`] },
          { value: 100 - value, why: inner ? "That is the chance for the ring outside." : "That is the chance for the circle inside.", mistake: "stopped-early", work: [`100 − ${num(value)} = ${num(100 - value)}%`] },
          { value: 100 * Math.sqrt(f), why: "You took the root where a square is needed. An area goes with the square of the radius.", mistake: "upside-down", work: [`√${num(f)} = ${num(100 * Math.sqrt(f))}%`] },
        ],
        typed: { unit: "%", hint: "The places are equally likely, not the distances. Compare the areas." },
        solution: ["Equally likely places mean that the chance of a part is its share of the area.", `The area of a circle goes with the square of its radius. The inner circle has (${num(d)} / ${R})² = ${num(f * f)} of the whole.`, inner ? `So the chance is ${num(value)}%.` : `The ring outside has 1 − ${num(f * f)} = ${num(1 - f * f)}, so ${num(value)}%.`],
        sense: "It is the same with the electron in hydrogen. The cloud is thickest at the nucleus, but there is hardly any room there.",
        // Add up thin rings, once for the part and once for the whole.
        proof: () => { const rings = (from: number, to: number) => area((q) => 2 * Math.PI * q, from, to, 200); return (100 * (inner ? rings(0, d) : rings(d, R))) / rings(0, R); },
      };
    },
  },
  {
    id: "quantum-chance", name: "Chance in the atom", concept: true,
    spot: "Electrons, atoms or light particles, and the question is what can be predicted about them, what a cloud means, or how sharp place and motion can be.",
    teach: [
      "Two friends play cards. One of them has hidden a tiny camera behind the other's cards, and for him there is no chance any more. The chance came from not knowing. All the chance of daily life is of this kind: coins, dice, the weather.",
      "Now take two atoms of the same kind, made alike down to the last detail. One falls apart now, the other in an hour. As far as anyone can tell, there was no difference between them, nothing that a camera could have seen. Here chance is not a gap in our knowledge. It is how nature works.",
      "Still, it is far from lawless. Which spot on a screen the next electron hits nobody can say. Where a million of them pile up can be worked out very exactly, and so far it has always come out right.",
      "One rule sets the price. Pin a particle down in a narrow place, and its motion must become uncertain: Δx × Δp is never below ħ / 2. For an electron in an atom that is a storm. For a grain of sand it is far too little to see.",
    ],
    see: {
      demo: { plot: "twobells" },
      guess: "One curve shows where a particle may be, the other which momentum it may have. The spread in place is 1. Now make it narrower, 0.5. What will the second curve do? And what will happen to the product of the two spreads?",
      saw: "The momentum curve gets twice as wide, from 0.5 to 1. The product stays at 0.50 ħ, the smallest value there is. Whatever you gain on one side you pay on the other.",
    },
    plan: [
      "Is it about one single event or about the share of many? The first is open, the second can be worked out.",
      "Ask whether more knowledge could remove the chance. For coins yes, for atoms no.",
      "If place and momentum both come up, use Δx × Δp ≥ ħ / 2: one narrower, the other wider.",
      "For the speed divide by the mass. Heavy things hardly show it.",
    ],
    say: {
      ask: "Doesn't \"probability\" only mean that physicists do not know enough about the electron yet?",
      points: ["With coins it does mean that", "With atoms, equal particles in equal conditions do different things", "Experiments have tested for hidden causes, and found none that could work", "The chances themselves are known very exactly"],
      model: "For a coin that would be right. If you knew the push of the thumb and the air, you could work out how it lands. With electrons it is different. Prepare a thousand of them in exactly the same way, and they still end up at different places. People looked for hidden details behind this for decades. The experiments ruled them out, at least all in which nothing acts faster than light. What we do know, and very exactly, is the chance for each result. More does not seem to be there to know.",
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
      solution: ["Tomorrow comes only once. So the 30% cannot be seen in that one day.", "Think of all the days on which the forecast said 30%. A chance is the share of them that you expect to be wet.", "That is about three in ten. Tomorrow may be one of the three, or one of the seven."],
      sense: "Take the umbrella if getting wet would be bad, and leave it if you do not mind. That is what a chance is good for.",
    },
    // You flipped heads five times in a row.
    "1izfc0r": {
      idea: "no-memory", level: 1, options: [{ mistake: "evens-out" }, null, { mistake: "streak" }],
      solution: ["Ask what the next flip starts from: the same coin, the same hand, the same air.", "Nothing in the coin has kept the five heads. So nothing can make tails, or heads, come more easily now.", "The chance is one half, as at the first flip."],
      sense: "Six heads in a row are rare, 1 in 64. But so are five heads and then a tail, 1 in 64 as well. After the five, both are equally open.",
    },
    // You flip 4 fair coins. What is the chance of exactly 2 heads?
    "5lbfhj": {
      idea: "count-ways", level: 1,
      typed: [
        { value: 20, why: "You gave each of the five results, 0 to 4 heads, the same chance. The 16 lists are equally likely, and the results are not.", mistake: "all-results-equal", work: ["1 / 5 = 20%"] },
        { value: 50, why: "Two of four is the average. That does not make it a chance of one half: 1 and 3 heads come up often as well.", mistake: "chance-is-promise", work: ["2 / 4 = 50%"] },
        { value: 6.25, why: "That is the chance of one particular order, such as heads, heads, tails, tails. There are six orders with two heads.", mistake: "counted-one-way", work: ["½ × ½ × ½ × ½ = 1/16 = 6.25%"] },
      ],
      solution: ["Each flip has 2 outcomes, so there are 2 × 2 × 2 × 2 = 16 lists, all equally likely.", "The row of the triangle for 4 flips is 1 4 6 4 1. The third number belongs to 2 heads: 6 lists.", "6 / 16 = 0.375, which is 37.5%."],
      sense: "It is the most likely number of heads, and still it fails five times out of eight.",
    },
    // Each seed in a packet sprouts with chance 0.9. You plant 3.
    ohrz6c: {
      idea: "count-ways", level: 2,
      typed: [
        { value: 8.1, why: "That is one order: the first two sprout and the third fails. The seed that fails could also be the first or the second.", mistake: "counted-one-way", work: ["0.9 × 0.9 × 0.1 = 0.081"] },
        { value: 81, why: "That is the chance that two chosen seeds both sprout. Exactly two also asks that the third one fails.", mistake: "stopped-early", work: ["0.9 × 0.9 = 0.81"] },
        { value: 90, why: "That is the chance for a single seed. The question is about all three together.", mistake: "counted-one-way", work: ["0.9 = 90%"] },
      ],
      solution: ["Take one case: the first two sprout and the third fails. The seeds do not affect each other, so the chances multiply.", "0.9 × 0.9 × 0.1 = 0.081.", "The seed that fails can be the first, the second or the third. These are three cases, each with the same chance.", "They cannot happen together, so add them: 3 × 0.081 = 0.243, or 24.3%."],
      sense: "All three come up with 0.9 × 0.9 × 0.9 = 72.9%. That is the usual result, and so exactly two must be well below a half.",
    },
    // A walker takes one random step of 1 m each second.
    ho420g: {
      idea: "random-walk", level: 2,
      typed: [
        { value: 300, why: "Three times the time brings only √3 times the distance, about 17 m. Random steps undo each other for the most part.", mistake: "grows-evenly", work: ["3 × 100 = 300 s"] },
        { value: 30, why: "30 steps would do if all of them went the same way. For a random walk square the 30.", mistake: "grows-evenly", work: ["30 m, 30 steps, 30 s"] },
        { value: 9, why: "9 is how many times as long it takes. Multiply it by the 100 seconds.", mistake: "stopped-early", work: ["3 × 3 = 9"] },
        { value: 173.2, why: "You took the root where a square is needed. The distance is the root of the time, so the time is the square of the distance.", mistake: "upside-down", work: ["√3 × 100 = 173 s"] },
      ],
      solution: ["After N steps the typical distance is √N. Check: √100 = 10, as given.", "Now √N should be 30.", "So N = 30 × 30 = 900 steps, and at one step a second that is 900 seconds."],
      sense: "Three times as far takes 3 × 3 = 9 times as long. A walker who went straight would be there in 30 seconds.",
    },
    // You flip 400 coins. About how far from 200 heads is a typical result?
    "3tprtn": {
      idea: "typical-miss", level: 1,
      typed: [
        { value: 20, why: "√400 = 20 is the typical lead, heads minus tails. The number of heads is off by half of that.", mistake: "walk-for-count", work: ["√400 = 20"] },
        { value: 100, why: "100 is the average square of the miss, 400 × ½ × ½. The root is still missing.", mistake: "stopped-early", work: ["400 × ½ × ½ = 100"] },
        { value: 200, why: "You let the miss grow with the number of flips. Most of the ups and downs cancel, so it grows only with the root.", mistake: "grows-evenly", work: ["½ × 400 = 200"] },
        { value: 0, why: "200 is the average, and no promise. Exactly 200 heads come up only about once in 25 series.", mistake: "chance-is-promise", work: ["Half of 400, so just 200"] },
      ],
      solution: ["Heads minus tails is a random walk of 400 steps, so it is typically √400 = 20.", "One head too many is also one tail too few. So the number of heads is off by half of that.", "½ × 20 = 10."],
      sense: "190 to 210 is ordinary. 230 would be three typical misses away, and worth a second look.",
    },
    // A breath of air holds about 10²² molecules, each moving at random.
    avs0y7: {
      idea: "many-tries", level: 2, options: [{ mistake: "evens-out" }, { mistake: "evens-out" }, null],
      solution: ["Each molecule does as it likes, and no one keeps order among them.", "But the pressure is made of an enormous number of hits. The number of hits is off by about √N, up or down.", "As a share that is √N / N = 1/√N. For N = 10²² it is 1 / 10¹¹, one part in 100 billion.", "So the pressure is steady just because there are so many, and not because something holds it steady."],
      sense: "With only 100 molecules in the room the pressure would jump up and down by a tenth all the time.",
    },
    // A basketball player makes 80% of her free throws.
    zx8ner: {
      idea: "typical-miss", level: 2,
      typed: [
        { value: 10, why: "½√400 is the rule for a chance of one half. At 80% there is less left to luck.", mistake: "fair-rule-for-all", work: ["½ × √400 = 10"] },
        { value: 64, why: "64 is the average square of the miss. Take the root.", mistake: "stopped-early", work: ["400 × 0.8 × 0.2 = 64"] },
        { value: 80, why: "80 is how many throws miss the basket on average, N times q. The question is how far her number of hits strays from 320.", mistake: "stopped-early", work: ["400 × 0.2 = 80"] },
        { value: 20, why: "√400 is the lead in a walk with full steps. It holds neither for a count nor for this chance.", mistake: "walk-for-count", work: ["√400 = 20"] },
      ],
      solution: ["A throw goes in with p = 0.8 and misses with q = 1 − 0.8 = 0.2.", "One throw has an average squared miss of p q. For 400 throws the squares add up: 400 × 0.8 × 0.2 = 64.", "The root of 64 is 8. So 312 or 328 is an ordinary season."],
      sense: "It must be less than the 10 of a fair coin. A player who never missed would not vary at all.",
    },
    // One coin gives 53 heads in 100 flips. Another gives 5,300 heads in 10,000.
    "80bve1": {
      idea: "many-tries", level: 3, options: [null, { mistake: "share-or-count" }, { mistake: "chance-is-promise" }],
      solution: ["Ask for each coin how far off is usual, and compare.", "100 flips: usual is ½√100 = 5. This coin is off by 3. That is ordinary.", "10,000 flips: usual is ½√10,000 = 50. This coin is off by 300, six times the usual miss.", "Luck hardly ever does that, so the second coin is the one to suspect."],
      sense: "The same share, 53%, means nothing with 100 flips and a great deal with 10,000.",
    },
    // At noon a bus is somewhere along a 10 km road.
    "1dq7p5z": {
      idea: "density", level: 1, options: [{ mistake: "height-is-chance" }, null, { mistake: "height-is-chance" }],
      solution: ["The bus is somewhere on the road, so the whole chance, the area under the curve, is 1.", "Each place is equally likely, so the curve is level.", "Height × 10 km = 1, so the height is 1 / 10 = 0.1 per km."],
      sense: "For a stretch of 2 km the chance is 0.1 × 2 = 0.2, one fifth. And 2 km are one fifth of the road.",
    },
    // What is the difference between the chance in a coin flip and the chance in an atom?
    vzr9ms: {
      idea: "quantum-chance", level: 1, options: [null, { mistake: "hidden-cause" }, { mistake: "anything-goes" }],
      solution: ["A coin follows the ordinary laws of motion. Whoever knew the throw exactly could work out how it lands. Its chance is a gap in our knowledge.", "Two atoms that are alike in every way can still do different things. As far as anyone can tell, there is nothing left to know that would decide it.", "The shares, on the other hand, are fixed by law and known very exactly.", "So the difference lies in where the chance comes from, and not in how well one can work with it."],
      sense: "Tests with pairs of particles have ruled out hidden plans, at least those in which nothing travels faster than light.",
    },
  },
};
