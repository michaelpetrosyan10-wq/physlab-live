import { area, fromCases, moving, solve, type Case } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, num as short, PEOPLE, round } from "../write";

/** Thousands are written to the last whole number, so that a learner with a calculator finds the same: 1,067 and not 1,070. */
const num = (x: number, digits = 3) => { const size = Math.abs(x); return short(x, size >= 1000 && size < 1e6 ? Math.max(digits, Math.floor(Math.log10(size)) + 1) : digits); };

const mistakes: Mistake[] = [
  {
    id: "effort-is-work", habit: "everyday", name: "Effort means work",
    thinking: "Holding, waiting and straining all make you tired, and the longer it goes on, the worse it gets. In everyday life that's exactly what we call work. So it felt right to count the time, or the effort.",
    why: [
      "Hang a heavy bag on a hook and come back next year. The bag hasn't gained any energy, and the hook hasn't spent any. If time alone gave energy, the bag would be full of it by now.",
      "Your arm is different. To hold still, its fibers have to keep firing, many times every second, and each one does a little work inside your arm. That's what you feel, but the bag gets none of it.",
    ],
    fix: "Ask what the thing itself has gained. Did it move along the force? If not, no work was done on it.",
    always: "No distance along the force, no work, no matter how tired you are.",
  },
  {
    id: "whole-pull", habit: "direction", name: "Counted a part that does nothing",
    thinking: "The question gives you a number for the force or the distance, so you used all of it. That's natural, because nothing warns you that only part of it lies in the direction that counts.",
    why: [
      "Pull on a sled with a rope that goes straight up. You can pull with 100 N, and the sled won't move forward at all. With a level rope all 100 N count, so with a slanted one it has to be something in between.",
      "A long ramp works the same way. If you push a wheelchair up a 12 m ramp that rises 1 m, gravity only charges you for the 1 m. If it charged for all 12, ramps wouldn't help anybody.",
    ],
    fix: "Draw the force and the step as two arrows, and count only the part of one that lies along the other.",
    always: "Only the part of the force along the motion counts.",
  },
  {
    id: "wrong-place", habit: "sums", name: "Put a number in the wrong place",
    thinking: "You had the right numbers and the right idea, but one of them ended up in the wrong place. Maybe you multiplied instead of dividing, used a sine for a cosine, or turned a fraction upside down.",
    why: [
      "An extreme case shows you where a number goes. To stop a car in almost no distance, the force would have to be enormous, so you have to divide by the distance. If you multiplied, hitting a wall would be gentler than braking on a long road.",
      "You can test a slanted rope the same way. Let it lie flat, and all of the pull has to count. The cosine of 0° is 1 and the sine is 0, so here it has to be the cosine.",
    ],
    fix: "Make one number huge, or zero, and ask what should happen. Then see if your formula agrees.",
    always: "Test your formula with a huge number and with zero.",
  },
  {
    id: "lost-minus", habit: "direction", name: "Lost a minus sign",
    thinking: "The sizes were fine, but a direction slipped by. That happens easily, because on paper a friction of 20 N looks just like a push of 20 N, and climbing looks just like falling. The numbers don't tell you whether energy goes in or comes out.",
    why: [
      "Slide a book across a table. Friction pushes back while the book goes forward, and the book slows down. If friction put energy in, the book would speed up, and rough roads would be the best ones.",
      "Climbing is similar. A ball going up slows down, because gravity pulls against the motion, and on the way down it gets the same amount back. So one of the two has to be negative.",
    ],
    fix: "For each force, ask if it points along the motion or against it. Along puts energy in, and against takes it out.",
    always: "Along the motion is plus, against it is minus.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted one of two things",
    thinking: "One force, one energy or one change stands out, and you followed it all the way. The other one was easy to miss, like friction, the weight, a speed it already had, an edge coming into view, or a mass that shrinks along with the distance.",
    why: [
      "Lift a box at a steady speed. You do 100 J of work on it, and yet it doesn't get any faster. That's only possible because gravity takes out 100 J at the same time.",
      "It's like a bank account. If you only look at your paychecks, you'd think the money must grow every month, but the rent comes out of the same account.",
    ],
    fix: "Before you calculate, list every force, every energy and everything that changes. Then check them off one by one.",
    always: "List every force and every energy first, then add.",
  },
  {
    id: "evenly", habit: "scaling", name: "Assumed it grows evenly",
    thinking: "Twice as fast, so twice as much. Twice the stretch, so twice as much. That works for a lot of things, and nothing in the question warns you that there's a square or a cube in the rule.",
    why: [
      "Drop a stone from 1 m and then from 4 m. It has four times the energy when it lands, but it isn't four times as fast. The longer fall takes only twice as long, about 0.9 seconds, so the stone is only twice as fast.",
      "It's the same with a spring. The second centimeter pulls harder than the first, so it costs more. If you stretch the spring twice as far, you pull over twice the distance with twice the average force, and that's four times the work.",
    ],
    fix: "Find the power in the rule: a square for speed and stretch, a cube for the power you need against the air. Then raise the factor to that power.",
    always: "Speed and stretch are squared, so doubling them gives four times the energy.",
  },
  {
    id: "last-value", habit: "change", name: "Used the last value for the whole trip",
    thinking: "The value at the end is the one you know, so you used it for the whole trip. Or a ½ got dropped, because it looks like a small detail. But along the way the value was different, or it kept changing.",
    why: [
      "Imagine putting 1 coin in a jar on the first day, 2 on the next, then 3, and so on up to 10. You end up with 55 coins, not 10 × 10, because every day before the last one brought less.",
      "Pull on a spring slowly and feel it. It's easy at first, and only at the very end is it as hard as the last number says. If the force grows evenly from zero, it's half of that on average, and that's where the ½ comes from.",
    ],
    fix: "Ask whether the force stays the same the whole time. If it grows evenly, use the average of the first and last values.",
    always: "If it changes along the way, use the average, not the end.",
  },
  {
    id: "power-is-energy", habit: "names", name: "Mixed up power and energy",
    thinking: "Watts and joules both come up whenever something runs on energy, and the bill even mixes kilowatts with hours. So it's easy to divide where you should multiply, or to give one instead of the other.",
    why: [
      "Think of driving. 100 km/h tells you how fast you're going, not how far. After one second you've gone 28 m, and after three hours 300 km. Watts are like the speed, and joules are like the distance you've covered.",
      "A camera flash has a power of thousands of watts, more than your oven. But it only lasts about a thousandth of a second, so all its energy wouldn't warm a sip of tea by one degree.",
    ],
    fix: "Watts are joules per second. So energy is power times time, and power is energy divided by time.",
    always: "Watts tell you how fast, joules tell you how much.",
  },
  {
    id: "near-ground-rule", habit: "limits", name: "Used m g h far from the ground",
    thinking: "Weight times height has worked for every stone, every ladder and every hill. The formula doesn't tell you that it was only made for places close to the ground.",
    why: [
      "In m g h the pull is the same at every height. But at twice the distance from the center it's only a quarter as strong. So each extra meter costs less, while m g h charges full price for all of them.",
      "If m g h were right all the way out, nothing could ever leave the Earth, because the cost would keep growing forever. But the Voyager probes are far beyond the planets. The true cost has a limit.",
    ],
    fix: "Compare the height with the Earth's radius, 6,400 km. For a few kilometers use m g h, and for much more use −G M m / r.",
    always: "Use m g h only if the height is small next to 6,400 km.",
  },
  {
    id: "from-the-ground", habit: "viewpoint", name: "Measured from the ground, not the center",
    thinking: "We stand on the ground, and that's where we measure heights from. So it seems natural that the height, or the depth of a shaft, is the distance that goes into the formula.",
    why: [
      "On the ground your height is zero. If gravity went by height, 1/r² would make it infinite there. But it's an ordinary 9.8, because the distance that counts is the one to the center, one Earth radius away.",
      "At a height of one Earth radius, you're two radii from the center, so the pull is a quarter of what it is on the ground. And three quarters of the way down a shaft, you're a quarter of a radius from the center.",
    ],
    fix: "Add the planet's radius to every height, and subtract every depth from it. Write r = R + h before you do anything else.",
    always: "The r in the formula starts at the center.",
  },
  {
    id: "point-rule", habit: "limits", name: "Used 1/r² everywhere",
    thinking: "Gravity gets weaker with the square of the distance. It's one of the first things you learn about it, and it's true for planets. So it seemed safe to use it here too.",
    why: [
      "That's the rule for a point, or for a ball seen from outside. If you step back from an endless sheet, more of it comes into view. That exactly makes up for the distance, so the pull stays the same.",
      "Inside a ball, the rule would make the pull infinite at the center. But at the center of the Earth you'd float, because the rock pulls equally in every direction. And potential energy goes as 1/r, not 1/r², because it's the force added up along the way.",
    ],
    fix: "First ask what's pulling and where you are: outside a ball, in front of a sheet, or inside something. Then ask whether you need the force or the energy.",
    always: "1/r² is the force of a point or a ball, seen from outside.",
  },
  {
    id: "counted-twice", habit: "adding", name: "Counted something twice",
    thinking: "Each body has partners, and every partner pulls. So you went from body to body and counted everything each one takes part in, and along the way some things got counted a second time.",
    why: [
      "Four friends meet, and everybody shakes hands with everybody. Each of them shakes 3 hands, but there aren't 12 handshakes in the room. There are only 6, because each one belongs to two people.",
      "A spring between two carts holds its energy once, not once for each cart. The pull between two stars works the same way. There's one gap between them, so there's one potential energy.",
    ],
    fix: "List the pairs one by one: 1 with 2, 1 with 3, 2 with 3. Or count from every body and take half.",
    always: "One gap, one term. Count handshakes, not hands.",
  },
  {
    id: "heavier-is-different", habit: "everyday", name: "Thought heavy things need another speed",
    thinking: "Heavy things hit harder and are harder to throw. So it seems they should also fall faster, or need more speed to climb as high or to escape.",
    why: [
      "Drop a coin and a full bottle side by side onto a cushion. They land together. The bottle gets more energy from the fall, but it also needs more to reach the same speed, by exactly the same factor.",
      "In ½ m v² = m g h the mass is on both sides, and it's the same when you escape from a planet. Think of a rocket as a thousand pebbles flying side by side. Why would they need a different speed just because they're bolted together?",
    ],
    fix: "Write the energies on both sides before you put in the mass. If every term has an m, cross it out.",
    always: "If every term has an m, the mass doesn't affect the speed.",
  },
  {
    id: "debt-misread", habit: "viewpoint", name: "Misread the numbers below zero",
    thinking: "20 is less than 60, and energy sounds like a kind of stuff you can have more or less of. So a minus sign in front of it is confusing, or even looks like a mistake.",
    why: [
      "Think of money. If you owe 60 dollars, you're worse off than somebody who owes 20. Going from −60 to −20 is a step up, and it took 40 dollars to get there.",
      "We choose where zero is, just like the floors of a building. The second floor below the street is number −2, and nobody finds that strange. For gravity we put zero very far away, so everything closer is below it.",
    ],
    fix: "Draw a vertical line with zero at the top. Mark both numbers on it and see which one is higher.",
    always: "Closer to zero is higher up and farther out.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you do need it. It took some work to get there, so it feels like the answer, but there's one more step.",
    why: [
      "The unit gives it away. 200,000 joules is what a car has to lose, but a braking force is in newtons. And v² = 98 isn't a speed. A stone that falls off a balcony isn't as fast as a race car.",
      "Usually only one short step is missing, like a division, a square root or a final times 4. You've already done the hard part, so it would be a shame to lose the answer there.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again and compare.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "unit-slip", habit: "units", name: "Let the units slip",
    thinking: "The numbers looked ready to use, so they went in just as they were: kilograms for a weight, or centimeters, minutes or kilometers. On paper, 60 kg and 60 N look the same.",
    why: [
      "One joule is one newton times one meter, and a kilogram isn't a newton. Near the ground each kilogram is pulled down with 9.8 N. If you forget that, carrying yourself up the stairs looks as easy as carrying a cat.",
      "Squares make it worse. 10 cm is 0.1 m, and squared that's 0.01. If you leave it at 10, the square is 100, which is ten thousand times too much.",
    ],
    fix: "Turn everything into kilograms, meters, seconds and newtons before you start, and change to the unit the question wants at the very end.",
    always: "Convert to meters, kilograms, seconds and newtons first, then calculate.",
  },
];

type Wrong = [value: number, why: string, mistake: string, ...work: string[]];
/** A problem whose answer is typed. The values and reasons stand in one line each, to keep this file small. */
const typed = (question: string, [unit, hint]: [string, string], [value, why]: [number, string], wrong: Wrong[], solution: string[], sense: string, proof: () => number): Made => ({
  question, typed: { unit, hint }, right: { value, why }, solution, sense, proof,
  wrong: wrong.map(([v, w, mistake, ...work]) => ({ value: v, why: w, mistake, ...(work.length > 0 ? { work } : {}) })),
});
/** The same with choices. `write` turns a value into the text of a choice. */
const choice = (question: string, write: (n: number) => string, [value, why]: [number, string], wrong: Wrong[], solution: string[], sense: string, proof: () => number): Made => ({
  question, right: { text: write(value), value, why }, solution, sense, proof,
  wrong: wrong.map(([v, w, mistake, ...work]) => ({ text: write(v), value: v, why: w, mistake, ...(work.length > 0 ? { work } : {}) })),
});
const situation = (question: string, right: Case["right"], wrong: Case["wrong"], solution: string[], sense: string, because: string): Case => ({ question, right, wrong, solution, sense, because });
/** "twice as fast", "1.5 times as fast". */
const fold = (k: number) => (k === 2 ? "twice" : `${num(k)} times`);

/** Whole numbers for the sides of a right triangle: across, up, and the long side. */
const TRIPLES = [[4, 3, 5], [12, 5, 13], [8, 6, 10], [15, 8, 17], [12, 9, 15], [3, 4, 5], [24, 7, 25]] as const;
/** The speed after a way under a steady total force, found by moving in small steps. */
const speedAfter = (force: number, mass: number, way: number, start = 0) => { const time = (2 * way) / (start + Math.sqrt(Math.max(0, start * start + (2 * force * way) / mass))); return moving({ vx: start }, () => [force / mass, 0], (b) => b.x >= way, time / 4000).vx; };
/** Work as a sum over many small steps, step arrow times force arrow. */
const walked = (fx: number, fy: number, x: number, y: number) => { let sum = 0; for (let i = 0; i < 500; i++) sum += fx * (x / 500) + fy * (y / 500); return sum; };
/** G M / R of the Earth, in million joules for each kilogram. */
const DEBT = 62.6;

const ideas: Idea[] = [
  {
    id: "along", name: "Work: only the part along the motion",
    spot: "A force acts while something moves, and the question asks how much work it does. The force may be slanted, or point against the motion.",
    teach: [
      "Work is a bit like a taxi meter. The meter doesn't care how hard the driver grips the wheel, only how far the car goes. For work two things count: how hard you push, and how far the thing moves in the direction you're pushing. If you double either one, the price doubles, so we multiply them: W = F d.",
      "What if you pull at a slant? Imagine a light straight above, so the arrow of your pull casts a shadow on the ground. A rope that rises 3 m for every 4 m forward is 5 m long, and its shadow is 4 of those 5. So if you pull with 50 N, 40 N of it goes forward. That share is the cosine, which gives W = F d cos θ.",
      "There's also a sign. A force along the motion puts energy in, and a force against it takes energy out, so its work is negative. At right angles the share is zero, and no energy changes hands. If you know the parts of both arrows, it's even quicker: x part times x part, plus the same for y.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "You know this graph from the lesson on vectors. Think of the arrow as your pull, read the meters as newtons, and set its north part to 0. Now you're pulling with 4 N straight east. The first number, x′, is how much of that lies along a direction turned by the angle. Read it at 0°. What do you think is left at 60°, at 90° and at 120°?",
      saw: "At 0° you get all 4 N. At 60° x′ is 2.00, so half is left, even though the direction has turned by two thirds of a right angle. At 90° nothing is left. At 120° it's −2.00, so the pull is holding back and its work is negative. The curve is the pull times cos θ.",
    },
    plan: [
      "Which force is the question about? And how far does the thing move, and in which direction?",
      "Draw both arrows from the same point. What share of the force lies along the motion?",
      "Multiply: force × share × distance.",
      "Give it a sign: plus along the motion, minus against it.",
      "If there are several forces, do this for each one and add at the end.",
    ],
    say: {
      ask: "You pull a suitcase on wheels by its slanted handle. Why doesn't all of your pull count as work?",
      points: ["The suitcase only moves along the floor", "Your slanted pull does the same as a forward pull and an upward pull together", "The upward part takes some weight off the wheels but doesn't lift anything", "Only the forward part, F cos θ, acts over a distance"],
      model: "The suitcase moves forward, not up. My slanted pull does the same thing as two pulls together, one straight forward and one straight up. The upward one takes a little weight off the wheels, but nothing goes up, so it gives no energy. The forward one acts over the whole distance. So only that share counts, and it's the cosine of the angle.",
    },
    step: "How much of a slanted pull counts?",
    before: { lesson: "vectors", what: "splitting an arrow into parts, and the dot product of two arrows" },
    make: (r, level) => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.5)) {
          const [thing, m, forces] = r.pick([["a shopping cart", 25, [15, 20, 30]], ["a stroller", 18, [12, 15, 20]], ["a stalled car", 1100, [250, 300, 400]], ["a crate on wheels", 60, [40, 50, 80]], ["a wheelbarrow", 45, [30, 40, 60]]] as const), F = r.pick(forces), d = r.pick([3, 4, 5, 6, 8, 12, 15]), t = r.pick([5, 7, 9, 10, 14, 20]);
          if (d / t > 1.6 || d / t < 0.25) return null;
          return typed(
            `${who} pushes ${thing} with a mass of ${num(m)} kg straight ahead on level ground with a steady ${F} N. It goes ${d} m in ${t} seconds. How much work does ${who} do on it?`,
            ["J", "Which two of these numbers do you need for work: the mass, the force, the distance or the time?"],
            [F * d, `The push of ${F} N acts over the whole ${d} m, so ${F} × ${d} = ${num(F * d)} J.`],
            [
              [F * t, "You multiplied by the time. Work depends on how far it goes, not on how long that takes.", "effort-is-work", `${F} × ${t} = ${num(F * t)}`],
              [m * g * d, "You used the weight. It points straight down, at right angles to the motion, so it does no work here.", "whole-pull", `${num(m)} × 9.8 × ${d} = ${num(m * g * d)}`],
              [F / d, "You divided. But going twice as far has to cost twice as much.", "wrong-place", `${F} / ${d} = ${num(F / d)}`],
            ],
            ["Work is the force times the distance moved along the force.", `The push and the motion both point forward, so all of the push counts: ${F} × ${d} = ${num(F * d)} J.`],
            `It would be the same in half the time. You don't need the mass or the ${t} seconds for this.`,
            () => walked(F, 0, d, 0),
          );
        }
        const [thing, m, hs] = r.pick([["a bag of potatoes", r.pick([5, 10]), [0.8, 1, 1.2, 1.5]], ["a small child", r.pick([12, 15, 18]), [0.8, 1, 1.2, 1.5]], ["a box of tiles", r.pick([20, 25]), [0.8, 1, 1.2]], ["a suitcase", r.pick([14, 18, 22]), [0.8, 1.2, 1.5, 1.8]], ["a bucket of water", r.pick([8, 10, 12]), [2, 2.5, 3, 4, 5, 6]], ["a tool bag", r.pick([6, 9, 15]), [2.5, 3, 4, 5, 8]]] as const), h = r.pick(hs), W = m * g * h;
        return typed(
          `${who} lifts ${thing} with a mass of ${m} kg ${h >= 2 ? "on a rope, " : ""}slowly and steadily, straight up by ${num(h)} m. How much work does ${who} do on it?`,
          ["J", "How many newtons does it take to lift it?"],
          [W, `The force has to match the weight, ${m} × 9.8 = ${num(m * g)} N, and it acts over ${num(h)} m. That makes ${num(W)} J.`],
          [
            [m * h, "You used the kilograms as a force. It takes 9.8 N to lift each kilogram.", "unit-slip", `${m} × ${num(h)} = ${num(m * h)}`],
            [m * g, "That's the force, in newtons. You still need the distance.", "stopped-early", `${m} × 9.8 = ${num(m * g)} N`],
            [(m * g) / h, "You divided by the height. But lifting it higher has to cost more.", "wrong-place", `${num(m * g)} / ${num(h)} = ${num((m * g) / h)}`],
          ],
          [`To lift it steadily, you need a force equal to its weight: ${m} × 9.8 = ${num(m * g)} N.`, `It moves ${num(h)} m along this force, so the work is ${num(m * g)} × ${num(h)} = ${num(W)} J.`],
          "A joule is about what it takes to lift a small apple by a meter.",
          () => solve((e) => e - walked(0, m * g, 0, h), 0, 1e5),
        );
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const [a, b, c] = r.pick(TRIPLES), F = c * r.pick([2, 3, 4, 5, 6, 8, 10]), d = r.pick([5, 8, 10, 12, 20, 25, 30]), sixty = r.chance(0.35), along = sixty ? F / 2 : (F * a) / c, up = sixty ? F * Math.sqrt(0.75) : (F * b) / c;
          if (F < 20 || F > 200) return null;
          const [thing, tie, most] = r.pick([["a sled over level snow", "rope", 200], ["a toy wagon over a level yard", "handle", 60], ["a suitcase through a level hall", "handle", 80], ["a small boat along a straight canal, walking on the bank", "rope", 200]] as const), water = thing.includes("boat");
          if (F > most) return null;
          return typed(
            `${who} pulls ${thing}. The ${tie} pulls with ${F} N ${sixty ? `at an angle of 60° to the motion` : water ? `and slants ${b} m to the side for every ${a} m forward` : `and rises ${b} cm for every ${a} cm forward`}. How much work does ${who} do over ${d} m?`,
            ["J", sixty ? "The cosine of 60° is ½. So what share of the pull is along the motion?" : `How long is a ${tie} that goes ${a} forward and ${b} ${water ? "to the side" : "up"}? What share of that is forward?`],
            [along * d, `The part along the motion is ${sixty ? `½ × ${F}` : `${F} × ${a}/${c}`} = ${num(along)} N, and ${num(along)} × ${d} = ${num(along * d)} J.`],
            [
              [F * d, "You counted the whole pull. Part of it points at right angles to the motion and does no work.", "whole-pull", `${F} × ${d} = ${num(F * d)} J`],
              [up * d, `That's the part that points ${water ? "to the side" : "up"}. You want the other one, along the motion.`, "wrong-place", `${sixty ? `${F} × 0.866` : `${F} × ${b}/${c}`} = ${num(up, 4)} N`, `${num(up, 4)} × ${d} = ${num(up * d)}`],
              [along, "That's the part of the force along the motion, in newtons. Now multiply it by the distance.", "stopped-early", `${num(along)} N`],
              ...(sixty ? [] : [[(F * a * d) / (a + b), `You divided by ${a} + ${b}. But by Pythagoras the slanted line is only ${c} long.`, "wrong-place", `${F} × ${a}/${a + b} × ${d} = ${num((F * a * d) / (a + b))}`] as Wrong]),
            ],
            [sixty ? "At 60° the share along the motion is cos 60° = ½." : `A line that goes ${a} forward and ${b} ${water ? "to the side" : "up"} is √(${a}² + ${b}²) = ${c} long, so ${a}/${c} of the pull is along the motion.`, `The part along the motion is ${sixty ? `½ × ${F}` : `${F} × ${a}/${c}`} = ${num(along)} N.`, `The work is ${num(along)} × ${d} = ${num(along * d)} J.`],
            `That's less than the ${num(F * d)} J you'd do by pulling straight along the motion.`,
            () => walked(along, up, d, 0),
          );
        }
        const down = r.chance(0.5), [thing, F, ds] = down ? r.pick([["a crate", 150, [0.8, 1, 1.5]], ["a full bucket", 90, [1, 2, 3]], ["a stack of plates", 60, [0.5, 0.8, 1.2]], ["a sleeping child", 140, [0.5, 0.6, 0.9]]] as const) : r.pick([["a wooden box", 25, [2, 3, 4, 5]], ["a wooden tray", 6, [2, 3, 4]], ["a heavy book", 4, [1.5, 2, 3]], ["a loaded sled", 30, [4, 6, 8, 10]]] as const), d = r.pick(ds), W = -F * d;
        return typed(
          down ? `${who} gently lowers ${thing} by ${num(d)} m at a steady speed. It weighs ${F} N. How much work does ${who} do on it? Include the sign.` : `${capital(thing)} slides ${num(d)} m across the floor until it stops. The friction is a steady ${F} N. How much work does friction do on it? Include the sign.`,
          ["J", "Does this force point along the motion or against it?"],
          [W, down ? `The hands push up while the motion is down, so the work is ${F} × ${num(d)} with a minus sign.` : `Friction points straight back, against the motion, so it's ${F} × ${num(d)} with a minus sign.`],
          [
            [-W, down ? "The hands push up while it goes down. They don't put energy in, they take it out." : "Friction points against the motion. It takes energy out, or the thing would speed up.", "lost-minus", `${F} × ${num(d)} = ${num(-W)} J`],
            [0, down ? "It does move, and the hands push on it the whole time, so energy does change hands." : "It does move, and friction acts over the whole distance.", down ? "effort-is-work" : "lost-minus", down ? "Lowering takes no effort, so no work." : "Friction gives nothing, so 0 J."],
            [-F, "That's the force with a minus sign. You still need the distance.", "stopped-early", `−${F}`],
          ],
          [down ? `At a steady speed the hands push up as hard as the weight pulls down: ${F} N.` : `The friction of ${F} N points back while the motion is forward.`, "The force and the motion point in opposite directions, and the cosine of 180° is −1.", `W = −${F} × ${num(d)} = ${num(W)} J.`],
          down ? "This energy ends up as heat in the muscles. Gravity puts in the same amount, which is why the speed stays the same." : "That's why it stops. The energy ends up as heat in the floor and in the thing itself.",
          () => (down ? walked(0, F, 0, -d) : walked(-F, 0, d, 0)),
        );
      }
      if (r.chance(0.3)) {
        const steep = [[1, 4], [1, 5], [1.2, 6], [1.5, 5], [2, 8], [0.6, 3]] as const, [thing, m, f, ramps] = r.pick([["a crate", r.pick([30, 40, 50]), r.pick([40, 50, 60]), steep], ["a wheelchair with its rider", r.pick([80, 90, 100]), r.pick([15, 20, 25]), [[0.5, 6], [0.75, 9], [1, 12], [0.4, 5]]], ["a loaded cart", r.pick([40, 50, 60]), r.pick([20, 30]), steep], ["a barrel", r.pick([50, 70]), r.pick([10, 15]), steep]] as const);
        const [h, L] = r.pick(ramps as readonly (readonly [number, number])[]), lift = m * g * h, rub = f * L;
        return typed(
          `${who} pushes ${thing} with a mass of ${m} kg steadily up a ramp that is ${num(L)} m long and rises ${num(h)} m. Friction holds it back with ${f} N. How much work does ${who} do in all?`,
          ["J", "You have to pay for the height, and for the friction along the ramp. Which distance goes with which?"],
          [lift + rub, `The height costs ${m} × 9.8 × ${num(h)} = ${num(lift)} J and the friction costs ${f} × ${num(L)} = ${num(rub)} J, so together it's ${num(lift + rub)} J.`],
          [
            [m * g * L + rub, "You used the whole length of the ramp for the weight. Gravity pulls straight down, so only the height counts.", "whole-pull", `${m} × 9.8 × ${num(L)} = ${num(m * g * L)}`, `${num(m * g * L)} + ${num(rub)} = ${num(m * g * L + rub)}`],
            [lift, "That's what the height costs. You also have to pay for the friction.", "one-of-two", `${m} × 9.8 × ${num(h)} = ${num(lift)} J`],
            [lift - rub, `You subtracted the friction. It takes energy out, and ${who} has to make up for that.`, "lost-minus", `${num(lift)} − ${num(rub)} = ${num(lift - rub)}`],
          ].filter((w) => (w[0] as number) > 0) as Wrong[],
          ["The speed is steady, so all the works add up to zero. The push has to supply whatever the other forces take out.", `Gravity pulls straight down, so only the height counts: ${m} × 9.8 × ${num(h)} = ${num(lift)} J.`, `Friction points back along the ramp the whole time: ${f} × ${num(L)} = ${num(rub)} J.`, `Together that's ${num(lift)} + ${num(rub)} = ${num(lift + rub)} J.`],
          `The push along the ramp is only ${num((lift + rub) / L)} N, much less than the ${num(m * g)} N you'd need to lift it. Less force over more distance is what ramps are for.`,
          // Another way: find the push from the forces along the slope, and let it act over the length.
          () => { const slope = Math.asin(h / L), push = solve((p) => p - m * g * Math.sin(slope) - f, 0, 5000); return walked(push * Math.cos(slope), push * Math.sin(slope), L * Math.cos(slope), h); },
        );
      }
      const fx = r.not(-12, 12, [-1, 0, 1]), fy = r.not(-12, 12, [-1, 0, 1]), x = r.not(-8, 8, [-1, 0, 1]), y = r.not(-8, 8, [-1, 0, 1]), W = fx * x + fy * y, size = Math.hypot(fx, fy) * Math.hypot(x, y);
      if (Math.abs(W) < 0.15 * size || Math.abs(W) > 0.93 * size) return null;
      const [thing, force] = r.pick([["A drone", "The wind pushes on it"], ["A puck", "A magnet pulls on it"], ["A swimmer", "The current pushes"], ["A kite", "The wind pushes on it"]] as const), where = (n: number, plus: string, minus: string, unit: string) => `${Math.abs(n)} ${unit} to the ${n > 0 ? plus : minus}`, times = (p: number, q: number) => `${num(p)} × ${q < 0 ? `(${num(q)})` : q}`;
      return typed(
        `${thing} moves in a straight line ${where(x, "east", "west", "m")} and ${where(y, "north", "south", "m")}. ${force} the whole time with a force of ${where(fx, "east", "west", "N")} and ${where(fy, "north", "south", "N")}. How much work does this force do? Include the sign.`,
        ["J", "Take each direction separately: part of the force times part of the step. East and north are plus."],
        [W, `East and west give ${times(fx, x)} = ${num(fx * x)}, and north and south give ${times(fy, y)} = ${num(fy * y)}. Together that's ${num(W)} J.`],
        [
          [size, "You multiplied the full lengths. But the two arrows don't point the same way, so only a share counts.", "whole-pull", `√(${fx * fx} + ${fy * fy}) × √(${x * x} + ${y * y}) = ${num(size)}`],
          [Math.abs(fx * x) + Math.abs(fy * y), "You left out the signs. Where the force and the step point opposite ways, energy is taken out.", "lost-minus", `${Math.abs(fx * x)} + ${Math.abs(fy * y)} = ${Math.abs(fx * x) + Math.abs(fy * y)}`],
          [fx * x, "That's only the east and west part. North and south count too.", "one-of-two", `${times(fx, x)} = ${num(fx * x)}`],
          [fx * y + fy * x, "You paired them crosswise. A push to the east does nothing for a step to the north.", "wrong-place", `${times(fx, y)} = ${num(fx * y)} and ${times(fy, x)} = ${num(fy * x)}`, `Together ${num(fx * y + fy * x)}`],
        ],
        [`Take east and north as plus. Then the force is (${num(fx)}, ${num(fy)}) N and the step is (${num(x)}, ${num(y)}) m.`, `Take each direction separately: ${times(fx, x)} = ${num(fx * x)} J, and ${times(fy, y)} = ${num(fy * y)} J.`, `Add them: ${num(W)} J.`],
        W > 0 ? "It's positive, so overall this force helps the motion along." : "It's negative, so overall this force holds the motion back.",
        // Another way: the two lengths and the angle between the arrows.
        () => size * Math.cos(Math.atan2(fy, fx) - Math.atan2(y, x)),
      );
    },
  },
  {
    id: "no-work", name: "Which forces give energy, take it, or do neither", concept: true,
    spot: "Someone holds, carries or lowers something, or a thing moves in a circle. The question is whether a force does any work, with which sign, or where the energy goes.",
    teach: [
      "A moving thing has a certain amount of energy, and every force on it can do one of three things: put some in, take some out, or leave it alone. Which one it is depends only on where the force points compared with the motion.",
      "If you push a swing along just as it's moving away from you, you put energy in. When a goalkeeper stops a ball, the hands push against the motion and take energy out. And when a ball rolls across a level floor, the floor holds it up the whole way without giving it anything, because that push is at right angles to the motion.",
      "If the thing doesn't move at all, no energy changes hands, no matter how strong the force is. Your arm still burns food, because inside it thousands of fibers keep firing. But that energy stays in your body and never gets to the box.",
      "In the end only the total matters. When you lift a bag at a steady speed, you put in 100 J while gravity takes out 100 J, so the speed stays the same. Your 100 J isn't lost. It's now the bag's potential energy, m g h.",
    ],
    see: {
      demo: { module: "circular", params: { speed: 6, radius: 2, mass: 0.5 }, sliders: ["speed", "radius"] },
      guess: "The string pulls on this ball with 9 N the whole time. After a few laps, will the ball be faster, slower or the same? Make a guess, then run it and watch the velocity arrow. Does it get longer? Then shorten the string, so that it pulls harder.",
      saw: "The arrow keeps turning but never gets longer, so the ball does the same 6 m/s lap after lap. At half the length the pull is 18 N, twice as hard, and the speed still doesn't change. The pull is always at right angles to the motion, so it turns the ball without giving it any energy.",
    },
    plan: [
      "Name the one force and the one thing the question is about.",
      "Does the thing move? If not, this force does no work on it.",
      "A force along the motion puts energy in, against it takes energy out, and at right angles does neither.",
      "Add up all the forces. Only the total work changes the speed.",
      "If energy went in and the speed didn't change, find out where it's stored or what took it out.",
    ],
    say: {
      ask: "A friend carries a heavy backpack across a flat schoolyard and says: \"I did a lot of work on it.\" Is that true?",
      points: ["The shoulders push straight up", "The backpack moves straight forward", "A force at right angles to the motion does no work", "The effort is real, but its energy ends up as heat in the muscles"],
      model: "Not on the backpack. The shoulders push up while it moves forward, so the push is at right angles to the motion and does no work. The backpack arrives just as high and just as fast as before. The effort is real, though. The muscles have to keep firing to hold the load, and that uses energy from food. But that energy stays in the body and ends up as heat.",
    },
    step: "When work is below zero",
    make: fromCases({
      1: [
        (r) => {
          const who = r.pick(PEOPLE), [thing, time, place] = r.pick([["a 15 kg suitcase", "ten minutes", "waiting for a bus"], ["a sleeping child", "half an hour", "standing at a window"], ["a heavy shelf board", "five minutes", "while a friend looks for the screws"], ["a full bucket", "three minutes", "waiting at a locked door"]] as const);
          return situation(
            `${who} holds ${thing} completely still for ${time}, ${place}. How much work does ${who} do on it?`,
            ["None", "It doesn't move, so there's no distance to go with the force. It has the same energy at the end as at the start."],
            [["Its weight times the time", "Time doesn't come into it. A hook could hold it for a year without spending any energy.", "effort-is-work"], ["Its weight times its height above the ground", "That's what it took to lift it up there. Holding it there adds nothing.", "effort-is-work"]],
            ["Work is the force times the distance moved along the force.", "There is a force, but the distance is zero, so the work is zero."],
            `${who} gets tired anyway, because muscle fibers have to keep firing to hold still.`,
            "Compare it before and after. It's just as high, just as fast and just as warm, so it hasn't been given any energy.",
          );
        },
        (r) => {
          const [who, thing, place] = r.pick([["A waiter", "a tray full of glasses", "across a level dining room"], ["A traveler", "a suitcase", "along a level platform"], ["A mover", "a box of books", "down a long level hall"], ["A student", "a pile of folders", "along a level corridor"]] as const);
          return situation(
            `${who} carries ${thing} ${place} at a steady speed. How much work does the force holding it up do?`,
            ["None, because the motion is level", "That force points up, at right angles to the motion, so it doesn't pass on any energy."],
            [["Its weight times the distance across", "The weight and the distance are both there, but they're at right angles. Only a force along the motion counts.", "whole-pull"], ["Its weight times the time it takes", "Work depends on the distance along the force, not on the time.", "effort-is-work"]],
            ["The force holding it up points straight up.", "The motion is level, so no part of the force lies along it, and the work is zero."],
            "On a cart with good wheels, the same load would roll across almost by itself.",
            "It arrives at the same height and the same speed. So it has no more energy than before, and nobody can have given it any.",
          );
        },
        (r) => {
          const [story, one, two, three] = r.pick([["A box slides across a rough floor and slows down", "friction", "the upward push of the floor", "its weight"], ["A cyclist rolls along a level road without pedaling and slows down", "the push of the air", "the upward push of the road", "the weight"], ["A puck slides across rough ice and comes to rest", "friction", "the upward push of the ice", "its weight"]] as const);
          return situation(
            `${story}. Which force takes the energy out?`,
            [capital(one), "It points against the motion, so its work is negative."],
            [[`${capital(three)}`, "The weight points down and the motion is level. They're at right angles, so it does no work.", "whole-pull"], [`${capital(two)}`, "This one is at right angles to the motion. It holds things up, but it doesn't give or take energy.", "whole-pull"], ["None, because a force can't take energy out", "It can. A force against the motion does negative work, and that's exactly what happens here.", "lost-minus"]],
            ["Go through the forces and compare each one with the motion.", `${capital(three)} and ${two} are at right angles to it. ${capital(one)} points back, so it's the only one that does work, and that work is negative.`],
            "The energy isn't lost. It warms the surfaces and the air a little.",
            "Without that one force, the motion would go on forever. So it must be the one taking the energy.",
          );
        },
        (r) => {
          const [ball, way] = r.pick([["A bowling ball", "along a level lane"], ["A marble", "across a level glass table"], ["A train car", "along a level track"], ["A billiard ball", "across a level table"]] as const);
          return situation(
            `${ball} rolls ${way}. Gravity pulls on it the whole time. How much work does gravity do?`,
            ["None, because it pulls straight down", "The motion is level, so no part of the pull lies along it. The height doesn't change, so m g h doesn't either."],
            [["Its weight times the distance it rolls", "Only the part of the force along the motion counts, and here that's zero.", "whole-pull"], ["Its weight times the time, since it never stops pulling", "Pulling isn't enough. Something has to move along the pull.", "effort-is-work"]],
            ["Work needs a distance along the force.", "The force points down and the motion is level, so none of the force counts."],
            "If the path sloped downhill, gravity would start putting energy in right away.",
            "If gravity did work here, the ball would speed up on a level surface all by itself.",
          );
        },
      ],
      2: [
        (r) => {
          const [who, thing] = r.pick([["A crane", "a steel beam"], ["A mover", "a piano on a rope"], ["You", "a heavy box from a shelf"], ["A firefighter", "a hose from a window"]] as const), own = who === "You" ? "Your" : "Its", it = who === "You" ? "your" : "the holding";
          return situation(
            `${who} ${who === "You" ? "lower" : "lowers"} ${thing} slowly, at a steady speed. What kind of work does the ${who === "You" ? "push of your hands" : "holding force"} do on it?`,
            ["Negative work, because it takes out the energy gravity puts in", `${own === "Your" ? "Your push" : "The holding force"} points up while the motion is down, so energy comes out.`],
            [["Positive work, because there's both a force and a distance", "Both are there, but they point in opposite directions, so the sign is a minus.", "lost-minus"], ["None, because going down needs no force", `Without ${it} force it would drop faster and faster. The force is there, and it acts over the whole distance.`, "effort-is-work"]],
            ["Gravity points along the motion, so it puts in m g h.", "The speed stays the same, so overall nothing is gained.", "That means the holding force takes out just as much. It points up while the thing goes down, so its work is negative."],
            "The energy ends up as heat, in the brakes of a crane or the muscles of an arm. Some cranes turn it back into electricity.",
            "Compare the start and the end. It's lower and no faster, so it has lost m g h, and only the holding force can have taken it.",
          );
        },
        (r) => {
          const [thing, force] = r.pick([["A stone is whirled around on a string at a steady speed, on smooth level ice", "the pull of the string"], ["A little car on a carousel goes around at a steady speed", "the pull of its arm"], ["A satellite orbits the Earth in a perfect circle", "the Earth's gravity"], ["A proton moves in a circle in a magnetic field", "the magnetic force"]] as const);
          return situation(
            `${thing}. What keeps it on the circle is ${force}, which acts the whole time. Why doesn't the speed change?`,
            ["The force is always at right angles to the motion, so it does no work", "It bends the path. To change the speed, part of it would have to lie along the motion."],
            [["An outward force cancels it", "Seen from outside there's no such force. If the pull were canceled, the path would be a straight line.", "one-of-two"], ["It does positive work on one half of the circle and negative work on the other", "On both halves it points to the center, at right angles to the motion. Its work is zero at every moment.", "lost-minus"]],
            ["On a circle the motion is always along the edge and the pull points to the center. That's a right angle.", "So at every moment, the part of the force along the motion is zero.", "No work means no change in ½ m v², so the speed stays the same."],
            "That's why a motion like this can go on without an engine or a battery.",
            "Draw the velocity arrow and add a tiny piece to its tip at a right angle. It turns, and by Pythagoras its length hardly changes at all.",
          );
        },
        (r) => {
          const W = r.pick([40, 60, 80, 120, 200]), h = r.pick([2, 3, 5]);
          return situation(
            `A crane lifts a load of ${W} N by ${h} m at a steady speed. It does ${W * h} J of work on the load, but the load is no faster at the end. Where is the energy?`,
            [`In its height, because m g h has grown by ${W * h} J`, "Gravity took out what the crane put in, so the speed stayed the same. The energy is stored, and you get it back when the load falls."],
            [["It was used up by holding the load", "Holding costs nothing. And the energy isn't used up, because if you let the load fall, it all comes back.", "effort-is-work"], [`Nowhere, so the crane didn't really do ${W * h} J`, `It did. But gravity did −${W * h} J at the same time, so you have to count both.`, "one-of-two"]],
            ["The work done by all the forces together equals the change in ½ m v².", `The crane puts in ${W} × ${h} = ${W * h} J, and gravity takes out the same amount.`, "The total is zero, so the speed doesn't change.", `The energy is stored as potential energy: m g h = ${W * h} J.`],
            `If you cut the rope, the load lands with ${W * h} J of kinetic energy.`,
            "Picture two loads hanging still, one lifted high and one just above the ground. If you cut both ropes, only the high one makes a hole in the ground.",
          );
        },
        (r) => {
          const [thing, wall] = r.pick([["a parked truck with its brakes on", "the truck"], ["the wall of a house", "the wall"], ["a locked door", "the door"], ["a huge rock", "the rock"]] as const), who = r.pick(PEOPLE);
          return situation(
            `For a minute, ${who} pushes as hard as possible against ${thing}. It doesn't move, and ${who} is sweating. Where did the energy from breakfast go?`,
            [`Into heat inside ${who}'s muscles`, "The fibers do lots of small bits of work inside the arm, and that turns into heat. Outside nothing moves, so nothing is passed on."],
            [[`Into ${wall}, which now stores it`, "Then you'd get it back when the push ends, and nothing like that happens.", "effort-is-work"], ["Nowhere, because it was used up", "Energy is never used up. Feel the skin, and you'll notice that it has turned into heat.", "one-of-two"]],
            [`To do work on ${wall} you need a distance, and there isn't one. So ${wall} gets nothing.`, "Inside a muscle, the fibers grab, pull and let go over and over, and each time they do a tiny bit of work.", "When a fiber lets go, its bit of energy turns into heat. That's where the breakfast went."],
            "A person at rest gives off about 100 watts of heat, and someone pushing this hard gives off several times as much.",
            "Prop a wooden beam against it instead. The beam can push just as hard for years, and it never needs breakfast.",
          );
        },
        (r) => {
          const [lift, floor, box] = r.pick([["an elevator that goes up with you at a steady speed", "floor", "you"], ["a forklift that steadily raises a pallet", "fork", "the pallet"], ["a chairlift that carries a skier up a slope at a steady speed", "chair", "the skier"]] as const);
          return situation(
            `Think of ${lift}. Does the ${floor} under ${box} do work on ${box}?`,
            ["Yes, because the motion goes up too", "The push and the rise go the same way, so the work is positive. Everything m g h gains comes from this push."],
            [["No, because a floor only holds things up", "That's true for a floor that stays put. This one moves along its own push, so it puts energy in.", "one-of-two"], ["No, because the speed doesn't change", "The speed doesn't change because gravity takes out as much as the push puts in. Neither one is zero.", "one-of-two"]],
            ["The push points up, and at least part of the motion does too.", "So part of the push is along the motion, and its work is positive.", "Gravity does the same amount of negative work, so the speed stays the same while the height grows."],
            "In the end the energy comes from the motor, through a cable or a chain.",
            "At the top there's more m g h than before. Something must have supplied it, and apart from gravity this push is the only force there is.",
          );
        },
      ],
      3: [
        situation(
          "You walk up a flight of stairs and gain 1,500 J of potential energy. The step under your foot pushes you up. How much work do the steps do on you?",
          ["None, because the step doesn't move while it pushes on your foot", "The point where it pushes stays at rest. The 1,500 J comes from your own muscles, which straighten your legs."],
          [["1,500 J, because the push of the steps goes up and so do you", "An escalator would do that, because its steps move up while they push. A stone step stays where it is and does no work.", "whole-pull"], ["−1,500 J, because the steps hold you back the whole way up", "The steps push up, not down. It's gravity that takes out 1,500 J here.", "lost-minus"]],
          ["Ask where the force acts, and whether that point moves while it does. The step pushes on the sole of your foot, and the sole is at rest on the step.", "No distance means no work. A stone staircase has no energy to give you.", "Inside your leg, the muscles pull over a real distance and straighten your knee. They supply the 1,500 J from your food."],
          "Climb for an hour and you'll be hungry, but the stairs will be exactly as they were.",
          "Compare it with an escalator, where you can stand still and still go up. That needs a motor, and it has to work harder for every extra passenger.",
        ),
        (r) => {
          const [load, on] = r.pick([["A crate", "the bed of a truck"], ["A suitcase", "the floor of a bus"], ["A box", "a conveyor belt"]] as const);
          return situation(
            `${load} sits loose on ${on}. When that starts moving and speeds up, the load goes along without sliding. Seen from the ground, what does friction do to the load?`,
            ["It does positive work, because the load moves forward too", "Friction keeps the load from sliding back, so it pushes forward, the way the load is going. It's the only force that speeds the load up."],
            [["It does negative work, because friction always takes energy out", "That's true for something sliding across a floor at rest. Here the floor itself moves and takes the load along.", "lost-minus"], ["It does no work, because the load doesn't slide", "It doesn't slide on the floor. But seen from the ground both are moving, and the force points along that motion.", "one-of-two"]],
            ["The load speeds up, so ½ m v² grows. Something must be putting energy in.", "The only force on it that isn't up or down is the friction from the floor under it.", "Friction points forward and the load moves forward, so its work is positive."],
            "The energy comes from the engine or motor. Friction just passes it on.",
            "On a perfectly smooth floor the load would stay behind, so it must be friction that gives it the speed.",
          );
        },
        (r) => {
          const [thing, near] = r.pick([["A comet", "the Sun"], ["A satellite in a long, thin orbit", "the Earth"], ["A small moon in a long, thin orbit", "its planet"]] as const);
          return situation(
            `${thing} is on its way in toward ${near}. What kind of work does gravity do on it now, and then on its way back out?`,
            ["Positive on the way in, negative on the way out", "The two amounts are equal. On the way in, part of the pull is along the motion, and on the way out, part of it is against the motion."],
            [["None at all, because gravity only bends the path", "That's true on a circle. Here the distance changes, so part of the pull lies along the motion.", "one-of-two"], ["Positive both times, because gravity always pulls", "On the way out it pulls back, against the motion, and that takes energy out.", "lost-minus"]],
            ["Split the pull into a part along the motion and a part at right angles. The second part only bends the path.", "On the way in the first part points forward, so the speed grows. On the way out it points back, so the speed drops.", "At the same distance the speed is always the same, so whatever goes in comes out again."],
            "Halley's comet races past the Sun at 54 km/s, but far out it crawls along at less than 1 km/s.",
            "If more went in than came out, it would be faster after every trip. But Kepler's orbits repeat for thousands of years.",
          );
        },
        (r) => {
          const [swing, holds] = r.pick([["A child goes back and forth on a swing", "the chains"], ["A lamp swings on its cord", "the cord"], ["A wrecking ball swings on its cable", "the cable"], ["A gymnast swings on a rope", "the rope"]] as const);
          return situation(
            `${swing}. At the bottom, the pull of ${holds} is larger than the weight. Why can you ignore it when you work out the speed there?`,
            ["It does no work, because it's at right angles to the motion", "It points toward the pivot, always at a right angle to the path. All the energy comes from gravity, which puts in m g times the drop in height."],
            [["It does work, but the weight balances it, so the two cancel", "At the bottom it's larger than the weight, or the path wouldn't curve upward. You can ignore it because it does no work.", "one-of-two"], ["Its work on the way down is undone on the way up", "Its work is zero at every moment, on both sides. It's the work of gravity that changes sign.", "lost-minus"]],
            [`${capital(holds)} can only pull toward the pivot at the top.`, "The motion follows the arc, and that's always at a right angle to the line to the pivot.", "So this pull does no work. Only gravity does, m g for each meter of height."],
            "So at the bottom a swing is as fast as something that slides down a smooth ramp of the same height.",
            "You could use a stiff rod, a chain, or a curved track that holds it up from below. The forces are different, but the speed at the bottom is always the same.",
          );
        },
        situation(
          "You're on a train going smoothly at 30 m/s, and you push your bag 1 m forward across the smooth seat with 10 N. You say: I did 10 J of work. Someone on the platform says: in that time the bag went 31 m. Who is right?",
          ["Both of you, because work depends on who is watching", "For the person on the platform the work is larger, but so is the gain in ½ m v². Each view works out by itself."],
          [["Only you, because the train has nothing to do with it", "Seen from the platform, the bag really moves 31 m along your push. That view is different, but it's just as right.", "one-of-two"], ["Only the platform, because the train is really moving", "There's no such thing as the real motion. The laws work just as well on a steady train as on the ground.", "one-of-two"]],
          ["Work is force times distance, and the two of you see different distances. So you get different works, 10 J and 310 J.", "You also see different gains in ½ m v², because v starts at 30 m/s for one of you and at zero for the other.", "In each view, the total work equals the gain in ½ m v², and that's all the rule says."],
          "Seen from the platform, the extra 300 J comes through your body, which pushes back on the train while you push the bag. In the end the engine pays for it.",
          "Try it with numbers. For you, a 5 kg bag goes from 0 to 2 m/s, which is 10 J. For the platform it goes from 30 to 32 m/s, and ½ × 5 × (1,024 − 900) = 310 J.",
        ),
      ],
    }),
  },
  {
    id: "energy-rule", name: "All the work becomes ½ m v²",
    spot: "Something speeds up, brakes or falls over a known distance, and the question asks for a speed, a force or a distance. Nobody asks about the time.",
    teach: [
      "Think of ½ m v² as the balance of a bank account for motion. Only forces can change it. Each one puts in or takes out its force times the distance. So if you know the old balance and everything that went in and out, you know the new balance, and that gives you the speed. You don't need to know what happened along the way or how long it took.",
      "Let's try it. A 10 kg cart is standing still. You push it with 30 N over 6 m, so 180 J go in, and friction holds it back with 10 N, so 60 J come out. That leaves 120 J. If ½ × 10 × v² = 120, then v² = 24, and the cart is going almost 5 m/s.",
      "It works backward too. When a car stops, its balance has to go down to zero, and the brakes take out their force times the distance. So the distance is ½ m v² divided by the force. At twice the speed there's four times as much energy, so the car needs four times the distance.",
      "When something falls, gravity puts in m g for every meter. The mass is then on both sides and cancels, so v = √(2 g h) for a pebble and a piano alike. If it was already moving at the start, that energy goes into the old balance, whatever direction it was moving in.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 0, mass: 5, staticFriction: 0, kineticFriction: 0, appliedForce: 10 }, sliders: ["appliedForce", "mass"] },
      guess: "The track is level and has no friction. A push of 10 N acts on the 5 kg block for 5 m, to the end of the track, and the block arrives at 4.47 m/s. How hard do you have to push to get twice that speed? Is 20 N enough?",
      saw: "With 20 N it arrives at 6.32 m/s, not 8.94. It takes 40 N to double the speed. The work is the force times 5 m, and it goes into ½ m v², so you need four times the push for twice the speed.",
    },
    plan: [
      "Write down the energy at the start: ½ m v², or zero for something at rest.",
      "List all the forces. For each one, find the force × the distance along it, with its sign.",
      "Energy at the end = energy at the start + the work of all the forces.",
      "Set ½ m v² equal to that and solve for the speed, or for the force or distance you're missing.",
      "Does the mass cancel? And is the speed you got believable?",
    ],
    say: {
      ask: "Why does a car need four times the distance to stop from twice the speed, with the same brakes?",
      points: ["The brakes have to take out all of ½ m v²", "At twice the speed that's four times as much", "What the brakes take out is force times distance", "With the same force, that takes four times the distance"],
      model: "To stop the car, the brakes have to take out all of its ½ m v². The speed is squared, so at twice the speed there's four times as much to take out. What the brakes take out is their force times the distance, so if the force is the same, they need four times the distance. You can also see it another way: stopping takes twice as long, and the car is going twice as fast on average.",
    },
    step: "Count all the forces",
    before: { lesson: "newtons-laws", what: "F = m a, and that F is the total of all the forces" },
    make: (r, level) => {
      if (level === 1) {
        const [thing, m, speeds] = r.pick([["a soccer ball", 0.45, [10, 12, 16, 20]], ["a runner", 70, [4, 5, 6, 8]], ["a car", 1200, [5, 10, 15, 20]], ["a bike with its rider", 90, [4, 5, 6, 8, 10]], ["a tennis ball", 0.06, [20, 30, 40]], ["a loaded truck", 10000, [5, 10, 15, 20]], ["a skateboarder", 50, [2, 3, 4, 6]]] as const), v = r.pick(speeds), T = 0.5 * m * v * v;
        if (r.chance(0.55)) return typed(
          `What is the kinetic energy of ${thing} with a mass of ${num(m)} kg and a speed of ${v} m/s?`,
          ["J", "Use ½ m v², and square the speed first."],
          [T, `½ × ${num(m)} × ${v}² = ½ × ${num(m)} × ${v * v} = ${num(T)} J.`],
          [
            [2 * T, "The ½ is missing. On the way up to this speed, the average speed was only half of it.", "last-value", `${num(m)} × ${v * v} = ${num(2 * T)}`],
            [0.5 * m * v, "You didn't square the speed. Twice as fast means four times the energy, not twice.", "evenly", `½ × ${num(m)} × ${v} = ${num(0.5 * m * v)}`],
            [0.5 * (m * v) ** 2, "You squared the mass too. Only the speed is squared.", "wrong-place", `½ × (${num(m)} × ${v})² = ${num(0.5 * (m * v) ** 2)}`],
          ],
          [`Square the speed: ${v}² = ${v * v}.`, `Then multiply by half the mass: ½ × ${num(m)} × ${v * v} = ${num(T)} J.`],
          `That's the work it takes to get from rest to this speed. A fall of ${num((v * v) / (2 * g), 2)} m would do it too.`,
          // Another way: push it with a steady force and count the work until it has the speed.
          () => { const F = m * 3, b = moving({}, () => [F / m, 0], (q) => q.vx >= v, v / 60000); return F * b.x; },
        );
        return typed(
          `${capital(thing)} has a mass of ${num(m)} kg and a kinetic energy of ${num(T)} J. What is the speed?`,
          ["m/s", "Solve ½ m v² for v² first. The square root comes last."],
          [v, `v² = 2 × ${num(T)} / ${num(m)} = ${v * v}, so v = ${v} m/s.`],
          [
            [v * v, "That's v². You still have to take the square root.", "stopped-early", `2 × ${num(T)} / ${num(m)} = ${v * v}`],
            [Math.sqrt(T / m), "You left out the ½. From ½ m v² = T you get v² = 2 T / m.", "last-value", `√(${num(T)} / ${num(m)}) = ${num(Math.sqrt(T / m))}`],
            [(2 * T) / (m * 2), "You took half of v² instead of its square root.", "wrong-place", `${v * v} / 2 = ${num((v * v) / 2)}`],
          ],
          [`½ × ${num(m)} × v² = ${num(T)}, so v² = 2 × ${num(T)} / ${num(m)} = ${v * v}.`, `The square root of ${v * v} is ${v}, so v = ${v} m/s.`],
          `That's ${num(v * 3.6)} km/h.`,
          () => { const F = m * 3; return speedAfter(F, m, T / F); },
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [thing, m, v, d] = r.pick([["car", r.pick([900, 1000, 1200, 1500]), r.pick([10, 15, 20, 25]), r.pick([20, 25, 30, 40, 50])], ["train", r.pick([200000, 300000, 400000]), r.pick([20, 25, 30]), r.pick([400, 500, 800])], ["bicycle and rider", r.pick([80, 90, 100]), r.pick([5, 6, 8]), r.pick([4, 5, 8, 10])], ["baseball", 0.15, r.pick([30, 36, 40]), r.pick([0.15, 0.2, 0.3])]] as const), T = 0.5 * m * v * v, F = T / d, ball = thing === "baseball", a = (v * v) / (2 * d);
          if (!ball && (a < 0.4 || a > (thing === "car" ? 8 : thing === "train" ? 1.2 : 5.5))) return null;
          return typed(
            `${capital(an(`${num(m)} kg`))} ${thing} going at ${v} m/s ${ball ? `is caught, and the glove gives way by ${num(d)} m` : `brakes evenly to a stop in ${num(d)} m`}. How large is the average force on it?`,
            ["N", "All of ½ m v² has to be taken out, and that's force times distance."],
            [F, `½ × ${num(m)} × ${v}² = ${num(T)} J, and ${num(T)} / ${num(d)} = ${num(F)} N.`],
            [
              [2 * F, `The ½ is missing. The speed drops evenly, so on average it's only half of ${v} m/s.`, "last-value", `${num(m)} × ${v}² / ${num(d)} = ${num(2 * F)}`],
              [T, "That's the energy that has to be taken out, in joules. Now divide it by the distance.", "stopped-early", `½ × ${num(m)} × ${v}² = ${num(T)} J`],
              [(0.5 * m * v) / d, "You didn't square the speed. At twice the speed there's four times as much to take out, not twice.", "evenly", `½ × ${num(m)} × ${v} / ${num(d)} = ${num((0.5 * m * v) / d)}`],
              [T * d, "You multiplied by the distance. But a longer stopping distance has to mean a gentler force.", "wrong-place", `${num(T)} × ${num(d)} = ${num(T * d)}`],
            ],
            [`At the start it has ½ × ${num(m)} × ${v}² = ${num(T)} J.`, "At the end it has none, so the force has to take out all of it.", `Force × ${num(d)} m = ${num(T)} J, so the force is ${num(F)} N, against the motion.`],
            `That's ${num(F / (m * g), 2)} times its weight. ${ball ? "That's why you let your hand move back with the ball." : thing === "train" ? (a > 0.9 ? "For a train, that's a hard stop." : "That's a normal stop for a train.") : a > 6 ? "That's hard braking, close to what tires can do." : a > 3.5 ? "That's a firm stop." : "That's a gentle stop."}`,
            () => solve((f) => { const t = (2 * d) / v; return moving({ vx: v }, () => [-f / m, 0], (b) => b.vx <= 0 || b.t > 40 * t, t / 2000).x - d; }, F / 20, F * 20),
          );
        }
        if (kind === 1) {
          const h = r.pick([1, 1.5, 2, 3, 5, 8, 10, 15, 20, 30]), v = Math.sqrt(2 * g * h), [thing, m, place] = h > 4 ? r.pick([["A stone", 0.5, "a bridge"], ["A roof tile", 3, "a roof"], ["A full bucket", 12, "a scaffold"]] as const) : r.pick([["A flower pot", 2, "a window sill"], ["A coconut", 1.5, "a low palm"], ["A bowling ball", 6, "a wall"]] as const);
          return typed(
            `${thing} with a mass of ${m} kg falls ${num(h)} m from ${place}. Ignoring the air, how fast is it going when it lands?`,
            ["m/s", "What gravity puts in, m g h, becomes ½ m v². What cancels?"],
            [v, `½ m v² = m g h gives v = √(2 × 9.8 × ${num(h)}) = √${num(2 * g * h)} = ${num(v)} m/s.`],
            [
              [2 * g * h, "That's v². You still have to take the square root.", "stopped-early", `2 × 9.8 × ${num(h)} = ${num(2 * g * h)}`],
              [Math.sqrt(g * h), "The 2 is missing. It comes from the ½ in ½ m v².", "last-value", `√(9.8 × ${num(h)}) = ${num(Math.sqrt(g * h))}`],
              [Math.sqrt(2 * g * h * m), "You kept the mass. It's on both sides, so it cancels, and heavy and light things land equally fast.", "heavier-is-different", `√(2 × ${m} × 9.8 × ${num(h)}) = ${num(Math.sqrt(2 * g * h * m))}`],
              [g * h, "A falling thing gains 9.8 m/s every second, not every meter.", "evenly", `9.8 × ${num(h)} = ${num(g * h)}`],
            ],
            [`Gravity does the work m g h on the way down.`, "All of that becomes ½ m v². So ½ m v² = m g h, and the mass cancels.", `v² = 2 g h = 2 × 9.8 × ${num(h)} = ${num(2 * g * h)}.`, `The square root gives ${num(v)} m/s.`],
            `That's ${num(v * 3.6, 2)} km/h. From four times the height it would land twice as fast.`,
            () => -moving({ y: h }, () => [0, -g], (b) => b.y <= 0, v / g / 5000).vy,
          );
        }
        const [thing, m, F, f] = r.pick([["sled", r.pick([20, 25, 40]), r.pick([50, 60, 80]), r.pick([15, 20, 30])], ["cart", r.pick([10, 15, 30]), r.pick([30, 40, 45]), r.pick([5, 10, 15])], ["stalled car", r.pick([900, 1000, 1200]), r.pick([400, 450, 500]), r.pick([150, 200, 250])], ["curling stone", 20, r.pick([25, 30, 40]), r.pick([2, 3, 4])]] as const), d = r.pick([2, 3, 4, 5, 6, 8]), net = (F - f) * d, v = Math.sqrt((2 * net) / m), who = r.pick(PEOPLE);
        return typed(
          `${capital(an(`${num(m)} kg`))} ${thing} is standing still. ${who} pushes it straight forward with ${F} N over ${d} m, while friction holds it back with ${f} N. How fast is it going at the end?`,
          ["m/s", "What goes in, and what comes out? Whatever is left is ½ m v²."],
          [v, `The push puts in ${F} × ${d} = ${F * d} J, and friction takes out ${f} × ${d} = ${f * d} J. The ${net} J left over is ½ × ${num(m)} × v², so v = ${num(v)} m/s.`],
          [
            [Math.sqrt((2 * F * d) / m), "You only counted the push. Friction takes some of the energy out again.", "one-of-two", `√(2 × ${F * d} / ${num(m)}) = ${num(Math.sqrt((2 * F * d) / m))}`],
            [Math.sqrt((2 * (F + f) * d) / m), "You added the work of friction. It points against the motion, so it takes energy out.", "lost-minus", `${F * d} + ${f * d} = ${(F + f) * d} J`, `√(2 × ${(F + f) * d} / ${num(m)}) = ${num(Math.sqrt((2 * (F + f) * d) / m))}`],
            [v * v, "That's v². You still have to take the square root.", "stopped-early", `2 × ${net} / ${num(m)} = ${num(v * v)}`],
            [Math.sqrt(net / m), "The ½ is missing, so your v² came out only half as large as it should be.", "last-value", `√(${net} / ${num(m)}) = ${num(Math.sqrt(net / m))}`],
          ],
          [`The push puts in ${F} × ${d} = ${F * d} J.`, `Friction takes out ${f} × ${d} = ${f * d} J. The weight and the push of the ground do no work.`, `That leaves ${net} J, and it started at rest, so ½ × ${num(m)} × v² = ${net}.`, `v² = ${num(v * v)}, and v = ${num(v)} m/s.`],
          `F = m a gives the same answer, with ${num((F - f) / m)} m/s gained every second.`,
          () => speedAfter(F - f, m, d),
        );
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const h = r.pick([5, 8, 10, 15, 20, 25, 30, 40]), v0 = r.pick([6, 8, 10, 12, 15, 20]), up = r.pick(["straight up", "straight down", "level", "at a slant upward"]), v = Math.sqrt(v0 * v0 + 2 * g * h), fall = Math.sqrt(2 * g * h), who = r.pick(PEOPLE);
        return typed(
          `${who} stands on a tower and throws a stone at ${v0} m/s, ${up === "level" ? "horizontally" : up === "at a slant upward" ? "upward at a slant" : up}. The ground is ${h} m below. Ignoring the air, how fast is the stone going when it lands?`,
          ["m/s", "The stone already has some ½ m v² when it leaves the hand. Gravity adds m g h."],
          [v, `v² = ${v0}² + 2 × 9.8 × ${h} = ${v0 * v0} + ${num(2 * g * h)} = ${num(v * v, 5)}, so v = ${num(v)} m/s.`],
          [
            [fall + v0, "You added the two speeds. It's the energies that add up, and they go as the square of the speed.", "evenly", `√(2 × 9.8 × ${h}) = ${num(fall)}`, `${num(fall)} + ${v0} = ${num(fall + v0)}`],
            [fall, "That's the speed after a fall from rest. The stone already had some energy from the throw.", "one-of-two", `√(2 × 9.8 × ${h}) = ${num(fall)}`],
            ...(v0 * v0 < 2 * g * h ? [[Math.sqrt(2 * g * h - v0 * v0), "You subtracted the energy of the throw. The stone has it from the start, whichever way it flies.", "lost-minus", `√(${num(2 * g * h)} − ${v0 * v0}) = ${num(Math.sqrt(2 * g * h - v0 * v0))}`] as Wrong] : []),
            [v * v, "That's v². You still have to take the square root.", "stopped-early", `${v0 * v0} + ${num(2 * g * h)} = ${num(v * v, 5)}`],
          ],
          [`At the start, each kilogram has ½ × ${v0}² = ${num((v0 * v0) / 2)} J of kinetic energy.`, `By the time it lands, gravity has put in 9.8 × ${h} = ${num(g * h)} J per kilogram. If the stone goes up first, gravity gives back on the way down whatever it took out.`, `Together that's ½ v² = ${num((v0 * v0) / 2 + g * h, 5)}, so v² = ${num(v * v, 5)}.`, `v = ${num(v)} m/s.`],
          `Whether you throw it up, down or sideways, it lands at the same speed. Only the time and the place are different.`,
          () => { const [dx, dy] = up === "level" ? [1, 0] : up === "straight up" ? [0, 1] : up === "straight down" ? [0, -1] : [Math.SQRT1_2, Math.SQRT1_2]; const b = moving({ y: h, vx: v0 * dx, vy: v0 * dy }, () => [0, -g], (q) => q.y <= 0, 0.0005); return Math.hypot(b.vx, b.vy); },
        );
      }
      if (kind === 1) {
        const [road, mu] = r.pick([["dry asphalt", 0.7], ["dry concrete", 0.8], ["wet asphalt", 0.5], ["wet leaves", 0.3], ["packed snow", 0.2], ["ice", 0.1]] as const), v = r.pick([8, 10, 12, 14, 15, 18, 20, 25]), m = r.pick([900, 1100, 1300, 1600]), d = (v * v) / (2 * mu * g);
        return typed(
          `The wheels of ${an(`${num(m)} kg`)} car lock at ${v} m/s, and it slides on ${road} with a friction coefficient of ${mu}. How far does it slide?`,
          ["m", `Friction is ${mu} × m g. Over what distance does it take out all of ½ m v²?`],
          [d, `${mu} × m × 9.8 × d = ½ × m × ${v}². The mass cancels: d = ${v * v} / (2 × ${mu} × 9.8) = ${num(d)} m.`],
          [
            [2 * d, "The ½ is missing, so it looked as if there was twice as much energy to take out.", "last-value", `${v * v} / (${mu} × 9.8) = ${num(2 * d)}`],
            [v / (2 * mu * g), "You didn't square the speed. At twice the speed it slides four times as far.", "evenly", `${v} / (2 × ${mu} × 9.8) = ${num(v / (2 * mu * g))}`],
            [(v * v) / (2 * g), "You let the whole weight hold the car back. Friction is only a fraction of the weight.", "one-of-two", `${v * v} / (2 × 9.8) = ${num((v * v) / (2 * g))}`],
            [(v * v) / (2 * mu), "The 9.8 is missing. Each kilogram presses on the road with 9.8 N.", "unit-slip", `${v * v} / (2 × ${mu}) = ${num((v * v) / (2 * mu))}`],
          ],
          [`Friction takes out ${mu} × m g for every meter, and it has to take out all of ½ m v².`, `${mu} × m × 9.8 × d = ½ × m × ${v}². The mass is on both sides and cancels.`, `${num(mu * g)} × d = ${num((v * v) / 2)}.`, `d = ${num((v * v) / 2)} / ${num(mu * g)} = ${num(d)} m.`],
          "The police use this in reverse. From the length of the skid marks, they work out how fast a car was going.",
          () => moving({ vx: v }, () => [-mu * g, 0], (b) => b.vx <= 0, v / (mu * g) / 4000).x,
        );
      }
      if (kind === 2) {
        const h1 = r.pick([12, 15, 18, 20, 25, 30]), h2 = r.pick([3, 4, 5, 8, 10]), m = r.pick([400, 500, 600, 800]), share = r.pick([0, 0.1, 0.2]), kept = 1 - share, v = Math.sqrt(2 * g * (h1 - h2) * kept);
        if (h1 - h2 < 7) return null;
        return typed(
          `A roller coaster car with a mass of ${m} kg starts almost from rest at the top of a hill that is ${h1} m high. ${share ? `By the top of the next hill, ${h2} m high, friction and air have taken ${share * 100}% of the energy from the drop.` : `The next hill is ${h2} m high. Ignore friction and air.`} How fast is the car going at the top of the second hill?`,
          ["m/s", "How far down has it come overall? How much energy does gravity put in for that?"],
          [v, `It has come down by ${h1} − ${h2} = ${h1 - h2} m. ${share ? `Of the energy, ${num(kept)} is left. ` : ""}v = √(2 × 9.8 × ${h1 - h2}${share ? ` × ${num(kept)}` : ""}) = ${num(v)} m/s.`],
          [
            [Math.sqrt(2 * g * h1 * kept), "You counted the whole first hill. But climbing the second one takes part of that back.", "one-of-two", `√(2 × 9.8 × ${h1}${share ? ` × ${num(kept)}` : ""}) = ${num(Math.sqrt(2 * g * h1 * kept))}`],
            [Math.sqrt(2 * g * (h1 + h2) * kept), "You added the two heights. But climbing the second hill takes energy out.", "lost-minus", `√(2 × 9.8 × ${h1 + h2}${share ? ` × ${num(kept)}` : ""}) = ${num(Math.sqrt(2 * g * (h1 + h2) * kept))}`],
            ...(share ? [[Math.sqrt(2 * g * (h1 - h2)), "You forgot what friction and air have taken.", "one-of-two", `√(2 × 9.8 × ${h1 - h2}) = ${num(Math.sqrt(2 * g * (h1 - h2)))}`] as Wrong] : []),
            [v * v, "That's v². You still have to take the square root.", "stopped-early", `2 × 9.8 × ${h1 - h2}${share ? ` × ${num(kept)}` : ""} = ${num(v * v)}`],
          ],
          [`From the first top to the second it comes down by ${h1} − ${h2} = ${h1 - h2} m. The shape of the track in between doesn't matter.`, `Gravity puts in 9.8 × ${h1 - h2} = ${num(g * (h1 - h2))} J per kilogram.${share ? ` Of that, ${num(kept)} is left, or ${num(g * (h1 - h2) * kept)} J.` : ""}`, `½ v² = ${num(g * (h1 - h2) * kept)}, so v² = ${num(v * v)}.`, `v = ${num(v)} m/s. We didn't need the ${m} kg.`],
          `That's ${num(v * 3.6, 2)} km/h. The push of the track does no work, because it's always at right angles to the motion.`,
          // Another way: down the first hill and up the second, on two straight slopes, in small steps.
          () => { const slope = (rise: number, start: number, down: boolean) => { const L = 60, a = ((down ? 1 : -1) * g * rise * kept) / L; return moving({ vx: start }, () => [a, 0], (b) => b.x >= L, 0.0005).vx; }; return slope(h2, slope(h1, 0, true), false); },
        );
      }
      const k = r.pick([1.5, 2, 2.5, 3]), [thing, v, most] = r.pick([["A cyclist", r.pick([10, 12, 14]), 36], ["A driver", r.pick([20, 30, 40, 50]), 130], ["A motorcyclist", r.pick([20, 30, 40]), 120]] as const), d = r.pick([1.5, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), fast = v * k, a = (v / 3.6) ** 2 / (2 * d);
      if (fast > most || a < 2 || a > 7.5) return null;
      return typed(
        `${thing} stops from ${v} km/h within ${d} m. The next time the speed is ${num(fast)} km/h, on the same road and with the same braking force. How many meters does it take now, once the brakes are on?`,
        ["m", "How many times as much energy do the brakes have to take out?"],
        [d * k * k, `The speed is ${fold(k)} as large, so ½ m v² is ${num(k)}² = ${num(k * k)} times as large, and so is the distance: ${num(k * k)} × ${d} = ${num(d * k * k)} m.`],
        [
          [d * k, "You let the distance grow evenly with the speed. But the energy goes as the square.", "evenly", `${num(k)} × ${d} = ${num(d * k)} m`],
          [k * k, "That's the factor. Now multiply it by the old distance.", "stopped-early", `${num(k)}² = ${num(k * k)}`],
          [d, "The brakes are the same, but they have much more energy to take out.", "one-of-two", `The same brakes, so the same ${d} m`],
        ],
        [`The brakes have to take out ½ m v², and what they take out is force times distance.`, `At ${fold(k)} the speed, there's ${num(k)}² = ${num(k * k)} times as much to take out.`, "The force is the same, so the distance has to grow by this factor.", `${num(k * k)} × ${d} = ${num(d * k * k)} m.`],
        "That's only the braking. While you're still reacting, you keep going at full speed.",
        () => { const stop = (s: number) => moving({ vx: s }, () => [-1, 0], (b) => b.vx <= 0, s / 4000).x; return (d * stop(fast)) / stop(v); },
      );
    },
  },
  {
    id: "power", name: "Power: how fast you pay",
    spot: "There are watts, kilowatts or kilowatt-hours, someone does work in a given time, or something is pushed along at a given speed.",
    teach: [
      "A big kettle and a tiny travel heater can both boil a cup of water. The kettle takes less than a minute, and the travel heater takes about ten. The water needs the same energy both times, but it gets it at a different rate. That rate is the power, in joules per second, and we call one joule per second a watt. The kettle gives about 2,000 joules every second, the little heater maybe 150.",
      "So if you multiply power by time, you get the energy back. A 60 watt bulb that's on for 100 seconds uses 6,000 joules. The electricity company sells energy in bigger portions: 1,000 watts for one hour, which is 1,000 × 3,600 = 3.6 million joules. That's one kilowatt-hour. The two are multiplied, so it isn't kilowatts per hour.",
      "Now push something along against a force F. It moves v meters every second, so every second costs F × v joules. That's P = F v. The force of the air itself grows as v², so the power grows as v × v × v. At twice the speed you need eight times the power, although each kilometer only costs four times the energy.",
    ],
    see: {
      demo: { plot: "pushpower" },
      guess: "Someone pushes a swing back and forth. At every moment, the power is the push times the speed. When the two are in step, the average power is 100%. How much of it is left when the speed lags by 60°? And by 90°?",
      saw: "At 60° half of it is left, and at 90° nothing. Look at the power curve. It's below zero whenever the push and the speed point opposite ways, because then the swing is giving energy back. At 90° it gives back everything it got.",
    },
    plan: [
      "Does the question ask for energy in joules, or power in watts?",
      "For work done over a time, use P = W / t, in joules and seconds. Lifting costs m g h.",
      "For something pushed along at a steady speed, use P = F v.",
      "For kilowatt-hours, multiply kilowatts by hours.",
      "If the speed changes, does the force change too? Then count both.",
    ],
    say: {
      ask: "A salesman says: \"This heater only uses 2 kilowatts per hour.\" What's wrong with that?",
      points: ["A kilowatt already means joules per second", "It tells you how fast energy is being used at any moment", "In one hour it uses 2 kilowatts times 1 hour, which is 2 kilowatt-hours", "\"Per hour\" would divide by time once more"],
      model: "A kilowatt already has the \"per second\" in it, because it's a thousand joules every second. So the heater uses 2 kilowatts, and that's all you need to say. How much energy it uses depends on how long it runs, and for that you multiply. After one hour it's 2 kilowatt-hours, and after three hours it's 6. Kilowatts per hour would be something else, a power that keeps growing.",
    },
    step: "Power: how fast you pay",
    before: { lesson: "conservation-of-energy", what: "m g h, and that energy is never lost but only changes its form" },
    make: (r, level) => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.55)) {
          const [what, m, h, t] = r.pick([["climbs a rope", r.pick([50, 60, 70]), r.pick([3, 4, 5]), r.pick([6, 8, 10, 12])], ["runs up a flight of stairs", r.pick([50, 55, 65, 70, 80]), r.pick([2.5, 3, 4]), r.pick([3, 4, 5, 6])], ["climbs a ladder", r.pick([60, 70, 80]), r.pick([2, 3, 4]), r.pick([5, 8, 10])], ["hikes up a hill", r.pick([60, 70, 80]), r.pick([100, 150, 200]), r.pick([600, 900, 1200])]] as const), W = m * 10 * h, P = W / t;
          return typed(
            `${who}, with a mass of ${m} kg, ${what} and gains ${num(h)} m of height in ${num(t)} seconds. With g = 10 m/s², how much power does that take?`,
            ["W", "Find the work first, m g h. Then divide it by the time."],
            [P, `${m} × 10 × ${num(h)} = ${num(W)} J, and ${num(W)} / ${num(t)} = ${num(P)} W.`],
            [
              [W, "That's the work in joules. Power is how much of it is done each second.", "power-is-energy", `${m} × 10 × ${num(h)} = ${num(W)} J`],
              [W * t, "You multiplied by the time. If the same climb takes longer, it needs less power, not more.", "wrong-place", `${num(W)} × ${num(t)} = ${num(W * t)}`],
              [(m * h) / t, "You used the kilograms as a force. It takes 10 N to lift each of them.", "unit-slip", `${m} × ${num(h)} / ${num(t)} = ${num((m * h) / t)}`],
            ],
            [`The work goes into height: m g h = ${m} × 10 × ${num(h)} = ${num(W)} J.`, `It's done in ${num(t)} seconds, so that's ${num(W)} / ${num(t)} = ${num(P)} J every second, or ${num(P)} W.`],
            P > 500 ? "Nobody can keep that up for long. A trained cyclist manages about 300 W for an hour." : P > 180 ? "That's hard work. Most people can keep up 100 W or a bit more for hours, but not this." : "Most people can keep up 100 W or a bit more for hours.",
            () => { let lifted = 0; for (let s = 0; s < 1000; s++) lifted += m * 10 * (h / 1000); return lifted / t; },
          );
        }
        const [thing, P, time] = r.pick([["An 8 W desk lamp", 8, [5, 10, 30]], ["A 900 W microwave oven", 900, [2, 3, 5]], ["A 2,000 W kettle", 2000, [2, 3, 4]], ["A 1,500 W hair dryer", 1500, [4, 5, 10]], ["A 40 W laptop", 40, [10, 30, 45]], ["A 700 W vacuum cleaner", 700, [6, 10, 15]]] as const), t = r.pick(time), E = (P * t * 60) / 1000;
        return typed(
          `${thing} runs for ${t} minutes. How many kilojoules does it use? A kilojoule is 1,000 joules.`,
          ["kJ", "A watt is one joule every second. How many seconds are there?"],
          [E, `It uses ${num(P)} joules in each of ${t} × 60 = ${num(t * 60)} seconds. That's ${num(P * t * 60)} J, or ${num(E)} kJ.`],
          [
            [(P * t) / 1000, "You multiplied by the minutes. But a watt is a joule per second.", "unit-slip", `${num(P)} × ${t} = ${num(P * t)} J`],
            [P / (t * 60), "You divided by the time. The longer it runs, the more it uses.", "power-is-energy", `${num(P)} / ${num(t * 60)} = ${num(P / (t * 60))}`],
            [P, "That's the power. The energy depends on how long it runs.", "power-is-energy", `${num(P)} W`],
          ],
          [`${t} minutes is ${t} × 60 = ${num(t * 60)} seconds.`, `It uses ${num(P)} J every second: ${num(P)} × ${num(t * 60)} = ${num(P * t * 60)} J.`, `That's ${num(E)} kJ.`],
          `That much work could lift a 60 kg person by ${num((E * 1000) / (60 * g), 2)} m.`,
          () => { let sum = 0; for (let s = 0; s < t * 60; s++) sum += P; return sum / 1000; },
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [thing, F, v] = r.pick([["A car", r.pick([300, 400, 500, 600]), r.pick([20, 25, 30])], ["A cyclist", r.pick([10, 15, 20, 25]), r.pick([5, 6, 8, 10])], ["A tractor pulling a plow", r.pick([8000, 10000, 12000]), r.pick([1.5, 2, 2.5])], ["A freight train", r.pick([100000, 150000]), r.pick([15, 20, 25])], ["A motorboat", r.pick([600, 800, 1500]), r.pick([5, 8, 10])]] as const), d = v * 60, P = F * v;
          return typed(
            `${thing} moves at a steady ${num(v)} m/s, without climbing, against a total drag of ${num(F)} N. How much power does that take?`,
            ["W", "How many meters does it go in one second? What does each meter cost?"],
            [P, `Every second it goes ${num(v)} m against ${num(F)} N, so the power is ${num(F)} × ${num(v)} = ${num(P)} W.`],
            [
              [F / v, "You divided by the speed. But going faster covers more meters every second, so it takes more power.", "wrong-place", `${num(F)} / ${num(v)} = ${num(F / v)}`],
              [P / 2, "You used half the speed, as an average. But the speed is steady here, so all of it counts.", "wrong-place", `${num(F)} × ½ × ${num(v)} = ${num(P / 2)}`],
              [F * d, "That's the energy for one minute, in joules. Power is what one second takes.", "power-is-energy", `${num(F)} × ${num(d)} = ${num(F * d)} J`],
            ],
            ["The speed is steady, so the forward push is as large as the drag.", `It goes ${num(v)} m every second, so every second costs ${num(F)} × ${num(v)} = ${num(P)} J.`, `Joules per second are watts, so that's ${num(P)} W.`],
            `That's ${num(P / 1000)} kW, and all of it ends up as heat in the surroundings.`,
            () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += F * (v / 1000); return sum; },
          );
        }
        if (kind === 1) {
          const [thing, W, hours] = r.pick([["An electric heater", r.pick([1000, 1500, 2000]), r.pick([2, 3, 4, 5, 6])], ["On average, a refrigerator", r.pick([30, 40, 50]), 24 * 30], ["An old light bulb", 60, r.pick([50, 100, 200, 500])], ["An oven", r.pick([2000, 2500, 3000]), r.pick([0.5, 1.5, 2])], ["A computer", r.pick([150, 200, 300]), r.pick([10, 20, 40])]] as const), kwh = (W / 1000) * hours;
          return typed(
            `${thing} uses ${num(W)} watts and runs for ${num(hours)} hours${hours === 720 ? ", which is a month" : ""}. How many kilowatt-hours does that add to the bill?`,
            ["kWh", "Multiply kilowatts by hours. Turn the watts into kilowatts first."],
            [kwh, `${num(W)} W is ${num(W / 1000)} kW, and ${num(W / 1000)} × ${num(hours)} = ${num(kwh)} kWh.`],
            [
              [W / 1000 / hours, "You divided by the hours. A kilowatt-hour is a kilowatt times an hour.", "power-is-energy", `${num(W / 1000)} / ${num(hours)} = ${num(W / 1000 / hours)}`],
              [W * hours, "That's in watt-hours. A kilowatt-hour is a thousand times as much.", "unit-slip", `${num(W)} × ${num(hours)} = ${num(W * hours)}`],
              [W / 1000, "That's the power in kilowatts. You still need the hours.", "power-is-energy", `${num(W)} / 1,000 = ${num(W / 1000)}`],
              [kwh * 3.6, "That's in millions of joules. One kilowatt-hour is 3.6 of them.", "stopped-early", `${num(W)} × ${num(hours * 3600)} s = ${num(kwh * 3.6)} million J`],
            ],
            [`The bill counts kilowatts times hours.`, `${num(W)} W = ${num(W / 1000)} kW.`, `${num(W / 1000)} × ${num(hours)} = ${num(kwh)} kWh.`],
            `That's ${num(kwh * 3.6)} million joules. Pedaling at 100 W, you'd need ${num(kwh * 10)} hours to make that much.`,
            () => { let joules = 0; for (let i = 0; i < 1000; i++) joules += W * ((hours * 3600) / 1000); return joules / 3.6e6; },
          );
        }
        const [thing, P1, v1, most] = r.pick([["A cyclist", r.pick([12, 14, 16]), 4, 13], ["A cyclist", r.pick([24, 26, 30]), 5, 13], ["A car", r.pick([1500, 2000, 2500]), 15, 45], ["A small plane", r.pick([20000, 25000]), 40, 80], ["A speed skater", r.pick([30, 40, 50]), 6, 14]] as const), k = r.pick([1.5, 2, 2.5, 3]);
        if (k * v1 > most) return null;
        return typed(
          `${thing} needs ${num(P1)} W to keep up ${v1} m/s against the air. The drag grows as the square of the speed. How much power does it take at ${num(k * v1)} m/s?`,
          ["W", "Power is force times speed. By what factor does each of them grow?"],
          [P1 * k ** 3, `The force is ${num(k)}² = ${num(k * k)} times as large, and the distance covered every second is ${fold(k)} as long. Together that's ${num(k ** 3)} times: ${num(P1 * k ** 3)} W.`],
          [
            [P1 * k * k, "You counted the larger drag. But there are also more meters to push through every second.", "one-of-two", `${num(k * k)} × ${num(P1)} = ${num(P1 * k * k)}`],
            [P1 * k, "You let the power grow evenly with the speed. But the drag has grown too.", "evenly", `${num(k)} × ${num(P1)} = ${num(P1 * k)}`],
            [k ** 3, "That's the factor. Now multiply it by the old power.", "stopped-early", `${num(k)}³ = ${num(k ** 3)}`],
          ],
          [`P = F v, and the speed is ${fold(k)} as large.`, `The drag goes as the square of the speed, so F is ${num(k * k)} times as large.`, `So P is ${num(k * k)} × ${num(k)} = ${num(k ** 3)} times as large.`, `${num(k ** 3)} × ${num(P1)} = ${num(P1 * k ** 3)} W.`],
          "The energy for each kilometer depends only on the force, so it only grows as the square of the speed.",
          () => { const c = P1 / v1 ** 3; let sum = 0; for (let i = 0; i < 1000; i++) sum += c * (k * v1) ** 2 * ((k * v1) / 1000); return sum; },
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.pick([70, 75, 80, 85, 90]), v = r.pick([2, 2.5, 3, 4, 5]), steep = r.pick([3, 4, 5, 6, 8, 10]), c = 0.2, climb = m * g * v * (steep / 100), air = c * v ** 3, P = climb + air;
        if (P > 420 || air < 0.08 * P) return null;
        return typed(
          `${who} rides a bicycle at a steady ${num(v)} m/s up a road that rises ${steep} m for every 100 m of road. Together, rider and bicycle have a mass of ${m} kg, and the air holds them back with F = c v², with c = 0.2. How much power does that take?`,
          ["W", "There are two things to pay for every second: how many meters up, and how many meters against the air?"],
          [P, `Every second, climbing ${num(v * steep / 100)} m costs ${num(climb)} J, and going ${num(v)} m against ${num(c * v * v)} N of air costs ${num(air)} J. Together that's ${num(P)} W.`],
          [
            [climb, "That's only the climb. You also have to pay for the air.", "one-of-two", `${m} × 9.8 × ${num((v * steep) / 100)} = ${num(climb)} W`],
            [air, "That's only the air. The rider also gets higher every second.", "one-of-two", `0.2 × ${num(v)}² × ${num(v)} = ${num(air)} W`],
            [m * g * v + air, `You used the full speed for the climb. But only ${steep} m of every 100 m goes up.`, "whole-pull", `${m} × 9.8 × ${num(v)} = ${num(m * g * v)} W`, `With ${num(air)} W for the air: ${num(m * g * v + air)} W`],
          ],
          [`In one second they go ${num(v)} m along the road, so ${num(v)} × ${steep} / 100 = ${num((v * steep) / 100)} m up.`, `That costs m g h = ${m} × 9.8 × ${num((v * steep) / 100)} = ${num(climb)} J every second.`, `The air pushes back with 0.2 × ${num(v)}² = ${num(c * v * v)} N. Over ${num(v)} m, that's ${num(air)} J every second.`, `Together that's ${num(climb)} + ${num(air)} = ${num(P)} W.`],
          P > 250 ? "That's hard work, and only trained riders can keep it up for long." : "Most people can keep that up for a while.",
          () => { const slope = Math.asin(steep / 100); let sum = 0; for (let i = 0; i < 1000; i++) sum += (m * g * Math.sin(slope) + c * v * v) * (v / 1000); return sum; },
        );
      }
      if (kind === 1) {
        const [thing, c, speeds] = r.pick([["A cyclist", r.pick([0.2, 0.22, 0.25]), [7, 8, 9, 10]], ["A small car", r.pick([0.35, 0.4, 0.45]), [30, 35, 40, 45]], ["A race car", r.pick([0.8, 0.9, 1.1]), [60, 65, 70]], ["A solar car", r.pick([0.06, 0.08, 0.1]), [18, 20, 24, 28]], ["A speed skater", r.pick([0.15, 0.17]), [11, 12, 13]], ["A motorcycle", r.pick([0.3, 0.35]), [40, 45, 50]]] as const), v = r.pick(speeds), P = c * v ** 3, brings = num(P, 6), cube = num(v ** 3);
        return typed(
          `${thing} can bring at most ${brings} W to the road. The air holds it back with F = c v², where c = ${c}, and other friction hardly matters. What top speed does that give on a level road?`,
          ["m/s", "At top speed the power is F v, and F is c v². Which power of v do you get?"],
          [v, `P = c v² × v = c v³. So v³ = ${brings} / ${c} = ${cube}, and v = ${v} m/s.`],
          [
            [Math.sqrt(P / c), "You set the power equal to the force. Power is force times speed, so there's one more v.", "power-is-energy", `√(${brings} / ${c}) = ${num(Math.sqrt(P / c))}`],
            [v ** 3, "That's v³. Which number gives this when you multiply three of them together?", "stopped-early", `${brings} / ${c} = ${cube}`],
            [v ** 3 / 3, "You divided by 3. You need the cube root, the number that gives this when you multiply three of them together.", "wrong-place", `${cube} / 3 = ${num(v ** 3 / 3)}`],
          ],
          ["At top speed all the power goes into pushing against the air.", "Every second it goes v meters against c v² newtons, so P = c v³.", `v³ = ${brings} / ${c} = ${cube}.`, `The cube root is ${v}, because ${v} × ${v} × ${v} = ${cube}. So v = ${v} m/s.`],
          `That's ${num(v * 3.6)} km/h. Doubling the power would only add about a quarter to that.`,
          () => solve((s) => { let sum = 0; for (let i = 0; i < 100; i++) sum += c * s * s * (s / 100); return sum - P; }, 0.1, 200),
        );
      }
      const [thing, flow, h] = r.pick([["A well pump lifts water", r.pick([0.5, 1, 2, 3]), r.pick([8, 10, 15, 20, 30])], ["An escalator lifts people", r.pick([75, 100, 150]), r.pick([4, 5, 6, 8])], ["A conveyor belt lifts coal", r.pick([20, 40, 60, 80]), r.pick([5, 10, 12, 15])], ["A garden pump lifts water", r.pick([0.2, 0.4, 0.5]), r.pick([3, 4, 5, 6])]] as const), min = r.chance(0.5), useful = flow * g * h, good = r.pick([0.5, 0.6, 0.7, 0.8]), P = useful / good;
      return typed(
        `${thing} by ${h} m, ${min ? `${num(flow * 60)} kg every minute` : `${num(flow)} kg every second`}. Only ${good * 100}% of the motor's power goes into the lifting. How much power does the motor need?`,
        ["W", "What does it cost to lift one second's worth of kilograms? And that's only part of what the motor uses."],
        [P, `In one second, ${num(flow)} kg goes up by ${h} m, which takes ${num(flow)} × 9.8 × ${h} = ${num(useful)} J. That's ${good * 100}% of the motor's power, so it needs ${num(useful)} / ${good} = ${num(P)} W.`],
        [
          [useful, "That's what the lifting itself takes. The motor needs more, because some is lost.", "one-of-two", `${num(flow)} × 9.8 × ${h} = ${num(useful)} W`],
          [useful * good, "You took a fraction of the useful power. But the motor needs more than that, not less, so divide.", "wrong-place", `${num(useful)} × ${good} = ${num(useful * good)}`],
          ...(min ? [[P * 60, "That's for a whole minute. Power is the work of one second.", "power-is-energy", `${num(flow * 60)} × 9.8 × ${h} / ${good} = ${num(P * 60)}`] as Wrong] : [[P / g, "You used the kilograms as a force. It takes 9.8 N to lift each of them.", "unit-slip", `${num(flow)} × ${h} / ${good} = ${num(P / g)}`] as Wrong]),
        ],
        [`${min ? `In one second, ${num(flow * 60)} / 60 = ${num(flow)} kg is lifted.` : `Look at one second, in which ${num(flow)} kg is lifted.`}`, `Lifting it costs m g h = ${num(flow)} × 9.8 × ${h} = ${num(useful)} J every second, so ${num(useful)} W.`, `That's ${good * 100}% of what the motor uses, so ${good} × P = ${num(useful)}.`, `P = ${num(useful)} / ${good} = ${num(P)} W.`],
        "There's no single thing to follow here, only a steady stream, so it helps to look at just one second of it.",
        () => solve((p) => { let left = p * 100 * good; for (let i = 0; i < 1000; i++) left -= (flow * 100 * g * h) / 1000; return left; }, 0, 1e6),
      );
    },
  },
  {
    id: "chop", name: "Adding up a force that changes",
    spot: "A spring is stretched, a rope gets lighter as it comes up, or a force grows or fades along the way. So there's no single force you could multiply by the distance.",
    teach: [
      "Suppose you're shoveling sand out of a pit that gets deeper and deeper. The first bucket comes up half a meter, the last one three meters. How much should you be paid? You can't use the last bucket for all of them, and you can't use the first one either. You have to add them up, bucket by bucket. That's all an integral is, patient adding.",
      "It helps to draw it. Put the distance along the bottom and the force going up. One small step is then a narrow strip, as wide as the step and as high as the force there, so its area is force times distance, the work for that step. All the strips together make the area under the curve.",
      "For a spring, the curve is a straight line starting at zero. The area is a triangle, half of the rectangle: ½ × k x × x = ½ k x². If the spring is already stretched when you begin, a small triangle is missing at the start, and you get ½ k x₂² − ½ k x₁².",
      "For any other force that changes evenly, take the average of the first and last values and multiply it by the distance. If it doesn't change evenly, you're back to the strips, unless you can find some quantity that changes, in every step, by exactly the work of that step.",
    ],
    see: {
      demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.4 }, sliders: ["displacement", "springConstant"] },
      guess: "Pulled out by 0.4 m, this spring stores ½ × 20 × 0.4² = 1.6 J, and the block passes through the middle at 1.79 m/s. Now pull it out by 0.8 m. How fast will it go through the middle, and how much energy is that?",
      saw: "It goes through at 3.58 m/s, twice as fast, and twice the speed means four times the energy, 6.4 J. You stretched the spring twice as far, with twice the force on average, so you put in four times the work and got four times the energy back.",
    },
    plan: [
      "How does the force change along the way? Is it steady, growing evenly, or something else? Sketch it.",
      "Turn centimeters into meters.",
      "If it grows evenly from zero, take half of the last force times the distance. For a spring that's ½ k x².",
      "If it changes evenly between two values, take their average times the distance.",
      "Otherwise use strips. Check that the result lies between the smallest and the largest force times the distance.",
    ],
    say: {
      ask: "I need 20 N to hold a spring at 10 cm. Why didn't it take 20 N × 0.1 m = 2 J to stretch it that far?",
      points: ["The force was 20 N only at the very end", "It was zero at the beginning and grew evenly", "So on average it was 10 N", "10 N × 0.1 m is 1 J, and that's ½ k x²"],
      model: "Because I didn't pull with 20 N the whole way. At first the spring hardly pulls at all, and I only need the full 20 N at the very end. The force grows evenly from zero to 20, so on average it was 10 N, and over 0.1 m that's 1 J. On the graph it's the triangle under the line, half of the rectangle.",
    },
    step: "Stretch a spring in four steps",
    before: { lesson: "describing-motion", what: "adding up many small steps, and the area under a curve" },
    make: (r, level) => {
      const [thing, k, ways] = r.pick([["The spring of a toy gun", 400, [4, 5, 6, 8]], ["A screen door spring", 150, [10, 20, 30, 40]], ["A trampoline spring", 5000, [2, 4, 5, 6]], ["The spring of a pinball machine", 250, [4, 6, 8, 10]], ["A bungee cord", 80, [50, 100, 150]], ["An exercise band", 200, [20, 30, 40, 50]], ["A car spring", 30000, [2, 3, 4, 5]]] as const), cm = r.pick(ways), x = cm / 100;
      const strips = (from: number, to: number) => area((s) => k * s, from, to);
      if (level === 1) {
        const E = 0.5 * k * x * x;
        if (r.chance(0.6)) return typed(
          `${thing} has a stiffness of ${num(k)} N/m. How much energy does it store when it's stretched or squeezed by ${cm} cm?`,
          ["J", "Use ½ k x², with x in meters."],
          [E, `${cm} cm is ${num(x)} m. ½ × ${num(k)} × ${num(x)}² = ${num(E)} J.`],
          [
            [2 * E, "You used the final force for the whole distance. It started at zero, so on average it was half of that.", "last-value", `${num(k)} × ${num(x)} = ${num(k * x)} N`, `${num(k * x)} × ${num(x)} = ${num(2 * E)}`],
            [k * x, "That's the force at the end, in newtons. The energy is what adds up along the way.", "stopped-early", `${num(k)} × ${num(x)} = ${num(k * x)} N`],
            [0.5 * k * x, "You didn't square the stretch. It counts twice, once for the distance and once for how strong the force gets.", "evenly", `½ × ${num(k)} × ${num(x)} = ${num(0.5 * k * x)}`],
            [0.5 * k * cm * cm, `You left the ${cm} in centimeters. Once it's squared, that's 10,000 times too much.`, "unit-slip", `½ × ${num(k)} × ${cm}² = ${num(0.5 * k * cm * cm)}`],
          ],
          [`First change to meters: ${cm} cm = ${num(x)} m.`, `At the end the force is ${num(k)} × ${num(x)} = ${num(k * x)} N, so on average it's half of that, ${num((k * x) / 2)} N.`, `Multiply by the distance: ${num((k * x) / 2)} × ${num(x)} = ${num(E)} J.`],
          `That would lift a small apple by ${num(E, 2)} m.`,
          () => strips(0, x),
        );
        const n = r.pick([2, 3, 4]);
        return typed(
          `It took ${num(E)} J to stretch a spring by ${cm} cm. How much does it take to stretch the same spring by ${cm * n} cm, starting relaxed again?`,
          ["J", `The distance is ${n} times as long. What about the force?`],
          [E * n * n, `The energy goes as the square of the stretch: ${n}² = ${n * n}, and ${n * n} × ${num(E)} = ${num(E * n * n)} J.`],
          [
            [E * n, "You let the energy grow evenly. But the farther you pull, the harder it gets.", "evenly", `${n} × ${num(E)} = ${num(E * n)}`],
            [n * n, "That's the factor. Now multiply it by the first energy.", "stopped-early", `${n}² = ${n * n}`],
            [E * (n * n - 1), `That's only the extra work after the first ${cm} cm. The question asks for all of it, starting relaxed.`, "one-of-two", `${num(E * n * n)} − ${num(E)} = ${num(E * (n * n - 1))}`],
          ],
          [`The distance is ${n} times as long, and the average force is ${n} times as large.`, `Together that's ${n} × ${n} = ${n * n} times the work: ${num(E * n * n)} J.`],
          "On the graph, the triangle gets both wider and taller.",
          () => (E * strips(0, n * x)) / strips(0, x),
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const more = r.pick(ways), x2 = x + more / 100, W = 0.5 * k * (x2 * x2 - x * x);
          return typed(
            `${thing} with k = ${num(k)} N/m is already stretched or squeezed by ${cm} cm. How much work does it take to go on to ${cm + more} cm?`,
            ["J", "At the start it already holds ½ k x². How much does it hold at the end?"],
            [W, `½ × ${num(k)} × ${num(x2)}² − ½ × ${num(k)} × ${num(x)}² = ${num(0.5 * k * x2 * x2)} − ${num(0.5 * k * x * x)} = ${num(W)} J.`],
            [
              [0.5 * k * (more / 100) ** 2, `You counted the ${more} cm as if the spring were relaxed at the start. But it already pulls hard there.`, "one-of-two", `½ × ${num(k)} × ${num(more / 100)}² = ${num(0.5 * k * (more / 100) ** 2)}`],
              [0.5 * k * x2 * x2, `That's the work for the whole distance, starting relaxed. The first ${cm} cm had already been done.`, "one-of-two", `½ × ${num(k)} × ${num(x2)}² = ${num(0.5 * k * x2 * x2)}`],
              [(k * x2 * more) / 100, "You used the largest force for the whole distance. It was smaller at the beginning.", "last-value", `${num(k * x2)} × ${num(more / 100)} = ${num((k * x2 * more) / 100)}`],
              [(k * x * more) / 100, "You used the starting force for the whole distance. But it grows as you go on.", "last-value", `${num(k * x)} × ${num(more / 100)} = ${num((k * x * more) / 100)}`],
            ],
            [`At ${cm} cm it holds ½ × ${num(k)} × ${num(x)}² = ${num(0.5 * k * x * x)} J.`, `At ${cm + more} cm it holds ½ × ${num(k)} × ${num(x2)}² = ${num(0.5 * k * x2 * x2)} J.`, `The work is the difference: ${num(W)} J.`, `You can also use the average force: (${num(k * x)} + ${num(k * x2)}) / 2 × ${num(more / 100)} = ${num(W)} J.`],
            "Each extra centimeter costs more than the one before.",
            () => strips(x, x2),
          );
        }
        if (kind === 1) {
          const [what, m1, m2, h] = r.pick([["A leaky bucket is pulled up out of a well. At the bottom, the bucket and its water have a mass of", r.pick([12, 14, 15]), r.pick([6, 8, 10]), r.pick([8, 10, 12, 15])], ["A sack of sand with a hole in it is hoisted to a roof. At the bottom it has a mass of", r.pick([20, 25, 30]), r.pick([12, 15, 18]), r.pick([5, 6, 8, 10])], ["A hot-air balloon lifts a basket and drops sand evenly on the way up. At the start, the basket and the sand have a mass of", r.pick([400, 450]), r.pick([300, 350]), r.pick([20, 30, 50])]] as const), W = ((m1 + m2) / 2) * g * h;
          return typed(
            `${what} ${m1} kg, and ${h} m higher only ${m2} kg is left. The mass drops evenly on the way up. How much work did it take to lift it?`,
            ["J", "The force drops evenly from the first value to the last. What is it on average?"],
            [W, `On average ${num((m1 + m2) / 2)} kg is lifted: ${num((m1 + m2) / 2)} × 9.8 × ${h} = ${num(W)} J.`],
            [
              [m1 * g * h, "You lifted the full load the whole way. But it got lighter as it went up.", "last-value", `${m1} × 9.8 × ${h} = ${num(m1 * g * h)}`],
              [m2 * g * h, "You used what was left at the top. Lower down it was heavier.", "last-value", `${m2} × 9.8 × ${h} = ${num(m2 * g * h)}`],
              [((m1 + m2) / 2) * h, "You used the kilograms as a force. It takes 9.8 N to lift each of them.", "unit-slip", `${num((m1 + m2) / 2)} × ${h} = ${num(((m1 + m2) / 2) * h)}`],
              [(m1 + m2) * g * h, "You added the two loads but didn't take half of the sum.", "last-value", `${m1 + m2} × 9.8 × ${h} = ${num((m1 + m2) * g * h)}`],
            ],
            [`At the bottom it takes ${m1} × 9.8 = ${num(m1 * g)} N, and at the top ${m2} × 9.8 = ${num(m2 * g)} N.`, `The force drops evenly, so on average it's (${num(m1 * g)} + ${num(m2 * g)}) / 2 = ${num(((m1 + m2) / 2) * g)} N.`, `Multiply by ${h} m, and you get ${num(W)} J.`],
            "On the graph this is a rectangle with a slanted top. Its area is the average height times the width.",
            () => area((y) => (m1 + ((m2 - m1) * y) / h) * g, 0, h),
          );
        }
        const n = r.pick([4, 5, 8, 10]), far = r.pick([0.2, 0.4, 0.5, 1, 2]), stiff = r.pick([50, 100, 200, 400]), low = r.chance(0.5), step = far / n, exact = 0.5 * stiff * far * far, sum = exact * (1 + (low ? -1 : 1) / n);
        return typed(
          `A spring with k = ${stiff} N/m is stretched by ${num(far)} m. You add up the work in ${n} equal steps, and for each step you use the force at its ${low ? "start" : "end"}. What do you get?`,
          ["J", `Each step is ${num(step)} m long. Write down the ${n} forces and add them up.`],
          [sum, `The forces grow by ${num(stiff * step)} N from step to step. ${low ? "Starting from 0" : `Starting from ${num(stiff * step)}`}, they add up to ${num(sum / step)} N, and times ${num(step)} m that's ${num(sum)} J.`],
          [
            [exact, `That's the true work. With ${n} steps you get a bit ${low ? "less" : "more"}, because you're using the ${low ? "smallest" : "largest"} force in each step.`, "stopped-early", `½ × ${stiff} × ${num(far)}² = ${num(exact)}`],
            [exact * (1 + (low ? 1 : -1) / n), `You used the force at the ${low ? "end" : "start"} of each step.`, "last-value", `${num(exact * (1 + (low ? 1 : -1) / n))} J`],
            [stiff * far * far, "You used the last force for all the steps.", "last-value", `${num(stiff * far)} × ${num(far)} = ${num(stiff * far * far)}`],
          ],
          [`One step is ${num(far)} / ${n} = ${num(step)} m, and the force grows by ${stiff} × ${num(step)} = ${num(stiff * step)} N from each step to the next.`, `At the ${low ? "start" : "end"} of the steps it's ${num(low ? 0 : stiff * step)}, ${num((low ? 1 : 2) * stiff * step)}, ${num((low ? 2 : 3) * stiff * step)} and so on, up to ${num((low ? n - 1 : n) * stiff * step)} N.`, `These add up to ${num(sum / step)} N, and times ${num(step)} m that's ${num(sum)} J.`],
          `The true work is ${num(exact)} J. With ten times as many steps, you'd only be off by a tenth as much.`,
          () => { let total = 0; for (let i = 0; i < n; i++) total += stiff * (i + (low ? 0 : 1)) * step * step; return total; },
        );
      }
      const kind = r.pick([0, 0, 1, 1, 2]);
      if (kind === 0) {
        const [gun, stiff, m, press] = r.pick([["A toy gun shoots a foam ball", 400, r.pick([0.01, 0.02, 0.025]), r.pick([3, 4, 5, 6])], ["A pinball machine shoots its steel ball", 250, 0.08, r.pick([4, 5, 6, 8])], ["On a level track, a spring launches a cart", r.pick([100, 200, 400]), r.pick([0.25, 0.5, 1]), r.pick([5, 10, 15])], ["A slingshot shoots a pebble", r.pick([300, 400]), r.pick([0.01, 0.015, 0.02]), r.pick([15, 20])]] as const), s = press / 100, v = s * Math.sqrt(stiff / m), E = 0.5 * stiff * s * s;
        return typed(
          `${gun} with a mass of ${num(m)} kg. The spring or band has k = ${stiff} N/m and is drawn back by ${press} cm. If all of its energy goes into the shot, how fast does it leave?`,
          ["m/s", "What the spring holds, ½ k x², becomes ½ m v²."],
          [v, `It holds ½ × ${stiff} × ${num(s)}² = ${num(E)} J. So ½ × ${num(m)} × v² = ${num(E)}, which gives v = ${num(v)} m/s.`],
          [
            [v * v, "That's v². You still have to take the square root.", "stopped-early", `2 × ${num(E)} / ${num(m)} = ${num(v * v)}`],
            [v * Math.SQRT2, "You used the largest force for the whole distance. But the force fades to zero as the spring lets go.", "last-value", `${num(stiff * s)} × ${num(s)} = ${num(2 * E)} J`, `√(2 × ${num(2 * E)} / ${num(m)}) = ${num(v * Math.SQRT2)}`],
            [v / Math.SQRT2, "The ½ in ½ m v² is missing.", "last-value", `√(${num(E)} / ${num(m)}) = ${num(v / Math.SQRT2)}`],
            [(stiff * s) / m, "That's the acceleration at the first moment, force divided by mass. It isn't a speed.", "stopped-early", `${num(stiff * s)} / ${num(m)} = ${num((stiff * s) / m)}`],
          ],
          [`Drawn back by ${num(s)} m, it holds ½ × ${stiff} × ${num(s)}² = ${num(E)} J.`, `All of that becomes ½ m v², so ½ × ${num(m)} × v² = ${num(E)}.`, `v² = 2 × ${num(E)} / ${num(m)} = ${num(v * v)}.`, `v = ${num(v)} m/s.`],
          `If you draw it back twice as far, the shot leaves twice as fast.`,
          () => { const w = Math.sqrt(stiff / m); return moving({ x: -s }, (b) => [(-stiff * b.x) / m, 0], (b) => b.x >= 0, 1 / (w * 3000)).vx; },
        );
      }
      if (kind === 1) {
        const m = r.pick([50, 60, 70, 80]), h = r.pick([0.5, 0.7, 0.8, 1, 1.2, 1.5, 2]), s = r.pick([0.4, 0.5, 0.6, 0.7, 0.8]), k2 = (2 * m * g * (h + s)) / (s * s), who = r.pick(PEOPLE);
        // A longer fall onto so stiff a cloth would press harder than anybody could stand.
        if (h > 2.6 * s) return null;
        return typed(
          `${who} has a mass of ${m} kg, drops ${num(h)} m onto a trampoline and pushes it down by ${num(s)} m before stopping for an instant. Treat the trampoline as one spring. What is its stiffness k?`,
          ["N/m", "At the lowest point, where has all of m g × (total drop) gone? And how long is the total drop?"],
          [k2, `The total drop is ${num(h)} + ${num(s)} = ${num(h + s)} m. So ½ k × ${num(s)}² = ${m} × 9.8 × ${num(h + s)} = ${num(m * g * (h + s))} J, and k = ${num(k2)} N/m.`],
          [
            [(2 * m * g * h) / (s * s), `You ended the fall at the surface. While it gives way, gravity keeps putting in energy for another ${num(s)} m.`, "one-of-two", `${m} × 9.8 × ${num(h)} = ${num(m * g * h)} J`, `2 × ${num(m * g * h)} / ${num(s)}² = ${num((2 * m * g * h) / (s * s))}`],
            [k2 / 2, "The ½ is missing. The trampoline pushes hardest only at the end, so on average it's half as hard.", "last-value", `${num(m * g * (h + s))} / ${num(s)}² = ${num(k2 / 2)}`],
            [(m * g) / s, "You set the push equal to the weight. But at the lowest point it's much larger, or it couldn't throw anyone back up.", "one-of-two", `${m} × 9.8 / ${num(s)} = ${num((m * g) / s)}`],
          ],
          [`At the top and at the lowest point the speed is zero, so all of the m g h has gone into the spring.`, `The total drop is ${num(h)} + ${num(s)} = ${num(h + s)} m, which gives ${m} × 9.8 × ${num(h + s)} = ${num(m * g * (h + s))} J.`, `½ × k × ${num(s)}² = ${num(m * g * (h + s))}, and ½ × ${num(s)}² = ${num((s * s) / 2)}.`, `k = ${num(m * g * (h + s))} / ${num((s * s) / 2)} = ${num(k2)} N/m.`],
          `At the lowest point it pushes with ${num(k2 * s, 2)} N, ${num((k2 * s) / (m * g), 2)} times the weight.`,
          // Another way: fall in small steps and look for the stiffness that stops the fall at the right depth.
          () => solve((q) => { const b = moving({ vy: Math.sqrt(2 * g * h) }, (p) => [0, g - (q * p.y) / m], (p) => p.vy <= 0, 0.0002); return s - b.y; }, k2 / 5, k2 * 5),
        );
      }
      const c = r.pick([2, 3, 5, 6, 10, 12, 20, 30]), far = r.pick([2, 3, 4, 5, 6]), end = c * far * far, W = (c * far ** 3) / 3;
      return typed(
        `A force that holds something back grows as the square of the distance: F = ${c} x², in newtons and meters. How much work does it take to push the thing from x = 0 to x = ${far} m? You can add up strips by hand, or look for a quantity whose slope is ${c} x².`,
        ["J", `The slope of x³ is 3 x². So what has the slope ${c} x²?`],
        [W, `The slope of ${c} x³ / 3 is ${c} x². At the end it's ${c} × ${far ** 3} / 3 = ${num(W)}, and at the start it's zero.`],
        [
          [(c * far ** 3) / 2, "You used half of the last force as the average. That only works if the force grows evenly, and this one stays small for a long time and then shoots up.", "last-value", `½ × ${end} × ${far} = ${num((c * far ** 3) / 2)}`],
          [c * far ** 3, "You used the last force for the whole distance.", "last-value", `${end} × ${far} = ${num(c * far ** 3)}`],
          [end, "That's the force at the end, in newtons. It isn't the work.", "stopped-early", `${c} × ${far}² = ${end}`],
          [2 * c * far, "You took the slope of the force. Adding up goes the other way, so the force has to be the slope.", "wrong-place", `2 × ${c} × ${far} = ${2 * c * far}`],
        ],
        ["The force changes, and not evenly. So neither the last value nor half of it will work.", `We need a quantity that grows, in each small step, by exactly ${c} x² times the step. So its slope has to be ${c} x².`, `The slope of x³ is 3 x², so ${c} x³ / 3 is what we need.`, `The work is how much this quantity changes: ${c} × ${far ** 3} / 3 − 0 = ${num(W)} J.`],
        `A steady ${end} N would do ${num(c * far ** 3)} J of work. The area under this curve is exactly a third of that rectangle.`,
        () => area((q) => c * q * q, 0, far),
      );
    },
  },
  {
    id: "debt", name: "The debt of gravity, pair by pair",
    spot: "Something climbs far from a planet or falls in from far away, a potential energy is below zero, the question asks for an escape speed, or several bodies pull on each other.",
    teach: [
      "Imagine a well that gets wider and flatter toward the top. Deep down, every step up is hard, and near the rim you hardly notice the climb. Every kilogram on the ground sits at the bottom of a well like that, and getting it all the way out costs 62.6 million joules. So we say it owes that much, and we write U = −62.6. Zero is the rim, very far away.",
      "At twice the distance from the center the debt is half as large, and at ten times the distance it's a tenth: U = −G M m / r. It's 1/r and not 1/r², because we've taken the pull, which goes as 1/r², and added it up along the way. A climb costs you the difference between the two debts.",
      "Motion can pay the debt. If you throw a stone, each kilogram gets ½ v². If that's less than it owes, the stone climbs until it has used it all up, and then falls back. If it's exactly 62.6 million joules, the stone just barely gets away, and that takes 11.2 km/s. With more than that, it still has some speed left at the end.",
      "The debt belongs to the gap between two bodies, not to either one of them. Three bodies have three gaps, and four have six. So count the pairs, not the bodies.",
    ],
    see: {
      demo: { plot: "escape" },
      guess: "At 8 km/s a stone turns back at 2.0 Earth radii from the center. At 10 km/s it's a quarter faster. Will it get a quarter farther, or how far do you think? Then try 11 and 11.3 km/s.",
      saw: "At 10 km/s it gets out to 5.0 Earth radii, and at 11 km/s to about 30. At 11.3 it never comes back. The closer the total energy is to zero, the farther out the stone turns around, so near escape speed a little extra speed makes a huge difference.",
    },
    plan: [
      "Measure every distance from the center, so add the radius to the height above the ground.",
      "Write down the debt at the start and at the end. For the Earth, U is −62.6 million J per kilogram divided by r in Earth radii.",
      "½ v² + U stays the same the whole way, as long as there's no engine and no air.",
      "For an escape, set the total to zero. The mass cancels.",
      "For several bodies, write down each pair once, with its own distance.",
    ],
    say: {
      ask: "How can you keep climbing away from the Earth forever, when the whole climb only costs a finite amount of energy?",
      points: ["The pull gets weaker with the square of the distance", "So each extra kilometer costs less than the one before", "All the costs together get closer and closer to a fixed total", "For each kilogram on the ground, that's about 63 million joules"],
      model: "The higher I get, the weaker the pull is, and it fades quickly, with the square of the distance. So each extra kilometer costs less than the last one, and very far out even a million kilometers cost almost nothing. If I add up all the costs, the total gets closer and closer to 63 million joules for each kilogram, but it never goes past that. So if I start with that much, I never have to come back.",
    },
    step: "Below zero: a debt",
    before: { lesson: "gravity", what: "the pull G M m / r², measured from the center" },
    make: (r, level) => {
      /** The work against a pull that fades as 1/r², in small steps, for one kilogram. In million joules, distances in Earth radii. */
      const climb = (from: number, to: number) => area((s) => DEBT / (s * s), from, to, 4000);
      const thing = r.pick(["a space probe", "a satellite", "a spacecraft", "a lost rocket stage"]);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const n = r.pick([3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20]), what = r.pick(["stars in a cluster", "asteroids in a small swarm", "galaxies in a group", "pebbles in a small cloud far from any planet"]);
          return typed(
            `There are ${n} ${what}, and each one pulls on all the others. How many terms −G m₁ m₂ / r are there in the potential energy?`,
            ["terms", "There's one term for each pair. How many partners does each one have, and how often does that count each pair?"],
            [(n * (n - 1)) / 2, `Each one has ${n - 1} partners. ${n} × ${n - 1} = ${n * (n - 1)} counts every pair twice, so there are ${(n * (n - 1)) / 2}.`],
            [
              [n * (n - 1), "You counted every pair from both ends. But there's only one gap between two bodies.", "counted-twice", `${n} × ${n - 1} = ${n * (n - 1)}`],
              [n, "You used one term for each body. But the energy belongs to the gaps between them.", "one-of-two", `${n} bodies, ${n} terms`],
              [n * n, "You let each one pull on itself too, and you counted the pairs twice.", "counted-twice", `${n} × ${n} = ${n * n}`],
              [n - 1, "Those are the partners of just one of them. The others also form pairs with each other.", "stopped-early", `${n} − 1 = ${n - 1}`],
            ],
            [`Each of the ${n} has ${n - 1} partners. That makes ${n} × ${n - 1} = ${n * (n - 1)}.`, `But the pair A and B was counted once for A and once for B. So take half: ${(n * (n - 1)) / 2}.`],
            "It's like counting handshakes in a room where everybody greets everybody.",
            () => { let pairs = 0; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) pairs++; return pairs; },
          );
        }
        const n = r.pick([2, 4, 5, 8, 10, 20]), U = -DEBT / n;
        if (kind === 1) return typed(
          `On the ground, every kilogram has a potential energy of −62.6 million J, if we put zero very far away. How large is it for a kilogram ${n} Earth radii from the center of the Earth? Include the sign.`,
          ["million J", "U = −G M m / r. By what factor has r changed?"],
          [U, `The distance is ${n} times as large, so the debt is only 1/${n} of what it was: −62.6 / ${n} = ${num(U)} million J.`],
          [
            [-U, "The size is right. But it's still in the well and owes this much, so U is below zero.", "lost-minus", `62.6 / ${n} = ${num(-U)}`],
            [-DEBT / (n * n), "You squared the distance. The force goes as 1/r², but the energy is that force added up along the way, and it goes as 1/r.", "point-rule", `−62.6 / ${n}² = ${num(-DEBT / (n * n))}`],
            [-DEBT * n, "You multiplied. But farther out the debt has to be smaller.", "wrong-place", `−62.6 × ${n} = ${num(-DEBT * n)}`],
          ],
          [`U = −G M m / r. On the ground, r is one Earth radius, and that gives −62.6.`, `At ${n} radii it's −62.6 / ${n} = ${num(U)} million J.`],
          "That's higher than on the ground, because it's closer to zero.",
          () => -DEBT + climb(1, n),
        );
        const pairs = r.pick([[-62.6, -31.3], [-62.6, -12.5], [-60, -20], [-31, -10], [-20, -5], [-40, -8], [-15, -3], [-50, -30]] as const), out = r.chance(0.5), [a, b] = out ? pairs : [pairs[1], pairs[0]], gain = round(b - a, 4);
        return choice(
          `The potential energy of each kilogram of ${thing} goes from ${num(a)} to ${num(b)} million J. What has happened? Zero is very far away.`,
          (q) => `It's ${q > 0 ? "farther out" : "closer in"}, and U has ${q > 0 ? "risen" : "fallen"} by ${num(Math.abs(q))} million J`,
          [gain, `${num(b)} is ${out ? "closer to zero, so it's higher up" : "farther below zero, so it's deeper down"}. The difference is ${num(b)} − (${num(a)}) = ${num(gain)}.`],
          [
            [-gain, `You compared the numbers without their minus signs. Owing ${num(Math.abs(b))} is ${out ? "better" : "worse"} than owing ${num(Math.abs(a))}.`, "debt-misread", `${num(Math.abs(b))} is ${out ? "less" : "more"} than ${num(Math.abs(a))}.`],
            [Math.sign(gain) * round(Math.abs(a) + Math.abs(b), 4), "The direction is right. But both numbers are on the same side of zero, so the step between them is their difference.", "lost-minus", `${num(Math.abs(a))} + ${num(Math.abs(b))} = ${num(Math.abs(a) + Math.abs(b))}`],
            [-Math.sign(gain) * round(Math.abs(a) + Math.abs(b), 4), "Mark both numbers on a vertical line with zero at the top, and look at the step between them.", "debt-misread", `${num(Math.abs(a))} + ${num(Math.abs(b))} = ${num(Math.abs(a) + Math.abs(b))}`],
          ],
          [`Draw a vertical line with zero at the top. ${num(a)} and ${num(b)} are both below it, and ${num(b)} is ${out ? "higher" : "lower"}.`, `The step is ${num(b)} − (${num(a)}) = ${num(gain)} million J. ${out ? "Up means farther out." : "Down means closer in."}`],
          out ? "Something had to pay for that, either an engine or its own motion." : "What it lost in potential energy, it may have gained in speed.",
          () => { const far = (u: number) => DEBT / -u; return climb(far(a), far(b)); },
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const h = r.pick([0.25, 0.5, 1, 1.5, 2, 3, 4, 5, 9]), n = 1 + h, W = DEBT * (1 - 1 / n), high = r.pick(["A research rocket", "A probe", "A capsule"]);
          return typed(
            `${high} has to climb from the ground to a height of ${num(h)} Earth radi${h === 1 ? "us" : "i"} above the ground. How much does that cost for each kilogram, with no air and no speed left at the end? On the ground, each kilogram owes 62.6 million J.`,
            ["million J", "How far is it from the center at the end? How large is the debt there?"],
            [W, `At the end it's ${num(n)} radii from the center and owes 62.6 / ${num(n)} = ${num(DEBT / n)}. The climb costs the difference, ${num(W)} million J.`],
            [
              [DEBT * h, "That's m g h with the full pull all the way up. But the pull fades quickly along the way.", "near-ground-rule", `62.6 × ${num(h)} = ${num(DEBT * h)}`],
              ...(h > 1 ? [[DEBT * (1 - 1 / h), `You used the height as the distance. But the distance is measured from the center, so it's ${num(n)} radii.`, "from-the-ground", `62.6 − 62.6 / ${num(h)} = ${num(DEBT * (1 - 1 / h))}`] as Wrong] : [[DEBT * h / (n * n), "You used the weak pull at the top for the whole climb. Lower down it was stronger.", "last-value", `62.6 × ${num(h)} / ${num(n)}² = ${num((DEBT * h) / (n * n))}`] as Wrong]),
              [DEBT / n, "That's what it still owes up there. The climb costs what it has paid off.", "stopped-early", `62.6 / ${num(n)} = ${num(DEBT / n)}`],
            ],
            [`At the end it's ${num(n)} Earth radii from the center, because the ground is already one radius out.`, `There it owes 62.6 / ${num(n)} = ${num(DEBT / n)} million J.`, `So it has paid off 62.6 − ${num(DEBT / n)} = ${num(W)} million J.`],
            "Even if it climbed forever, it would never cost more than 62.6.",
            () => climb(1, n),
          );
        }
        if (kind === 1) {
          const v = r.pick([4, 5, 6, 7, 8, 9, 9.5, 10, 10.5, 11]), T = (v * v) / 2, left = DEBT - T, far = DEBT / left;
          return typed(
            `A stone is thrown straight up from the ground at ${num(v)} km/s. Ignoring the air, how far from the center of the Earth does it turn back, in Earth radii? On the ground, each kilogram owes 62.6 million J.`,
            ["Earth radii", "At the highest point it stops for an instant, so all of its energy is U there."],
            [far, `Each kilogram starts with ½ × ${num(v * 1000)}² = ${num(T)} million J of kinetic energy. The total is ${num(T)} − 62.6 = −${num(left)}, and 62.6 / ${num(left)} = ${num(far, 4)}.`],
            [
              [T / 9.8 / 6.371, "That's m g h with the full pull all the way, counted from the ground. The pull gets weaker, so the stone gets farther.", "near-ground-rule", `${num(T)} million / 9.8 = ${num(T / 9.8)} million m, or ${num(T / 9.8 / 6.371)} Earth radii`],
              [far - 1, "That's how high it gets above the ground. The question asks for the distance from the center.", "from-the-ground", `${num(far, 4)} − 1 = ${num(far - 1)}`],
              [DEBT / T, "You divided by the kinetic energy at the start. At the top, it's the total energy that counts.", "wrong-place", `62.6 / ${num(T)} = ${num(DEBT / T)}`],
              [left, "That's what each kilogram still owes at the top. Now find the distance where the debt is that large.", "stopped-early", `62.6 − ${num(T)} = ${num(left)}`],
            ],
            [`At the start, ½ v² = ½ × ${num(v * 1000)}² = ${num(T)} million J, and U = −62.6 million J.`, `The total is ${num(T)} − 62.6 = −${num(left)} million J, the whole way up.`, `At the top it stops for an instant, so U is −${num(left)} there.`, `U is −62.6 divided by the distance in radii, so the distance is 62.6 / ${num(left)} = ${num(far, 4)} Earth radii.`],
            v > 9.9 ? "Just below 11.2 km/s, a little extra speed takes it much farther." : `That's ${num((far - 1) * 6371, 2)} km above the ground.`,
            () => solve((q) => climb(1, q) - T, 1.0001, 100),
          );
        }
        const [body, gg, R] = r.pick([["the Moon", 1.62, 1.74], ["Mars", 3.7, 3.39], ["Mercury", 3.7, 2.44], ["Venus", 8.9, 6.05], ["Saturn's moon Titan", 1.35, 2.57], ["Jupiter's moon Io", 1.8, 1.82], ["Jupiter's moon Europa", 1.31, 1.56], ["Uranus", 8.7, 25.6]] as const), v = Math.sqrt(2 * gg * R), rock = r.pick([["A 0.1 kg pebble", 0.1], ["A 500 kg probe", 500], ["A 20,000 kg rocket", 20000]] as const);
        return typed(
          `${rock[0]} is supposed to leave ${body} for good. Gravity at the surface is ${num(gg)} m/s², and the radius is ${num(R)} million m. How fast does it have to start, in km/s? Ignore any air.`,
          ["km/s", "The total energy has to be exactly zero, so ½ m v² = m g R."],
          [v, `v = √(2 g R) = √(2 × ${num(gg)} × ${num(R)} million) = ${num(v * 1000)} m/s, or ${num(v)} km/s.`],
          [
            [Math.sqrt(gg * R), "The 2 is missing. That's the speed for a circular orbit close to the ground, and it isn't enough to get away.", "last-value", `√(${num(gg)} × ${num(R)} million) = ${num(Math.sqrt(gg * R) * 1000)} m/s`],
            [2 * gg * R, "That's v², in millions. You still have to take the square root.", "stopped-early", `2 × ${num(gg)} × ${num(R)} = ${num(2 * gg * R)}`],
            [Math.sqrt((2 * gg) / R), "You divided by the radius. But a larger world with the same g is harder to leave, because its pull reaches farther out.", "wrong-place", `√(2 × ${num(gg)} / ${num(R)}) = ${num(Math.sqrt((2 * gg) / R))}`],
          ],
          [`To leave for good, the total energy has to be zero: ½ m v² = G M m / R.`, `G M / R² is the g of ${body}, so G M / R is g R. The mass cancels.`, `v² = 2 × ${num(gg)} × ${num(R)} million = ${num(2 * gg * R)} million.`, `The square root is ${num(v * 1000)} m/s, or ${num(v)} km/s.`],
          `A pebble and a rocket need the same speed. ${v < 11.2 ? "It's less than the Earth's 11.2 km/s." : "It's more than the Earth's 11.2 km/s."}`,
          () => { const bill = area((q) => gg * (R / q) ** 2, R, 2000 * R, 200000); return solve((s) => (s * s) / 2 - bill, 0.1, 100); },
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const near = r.pick([0.5, 0.6, 0.8, 1.2]), far = near * r.pick([2, 4, 5, 10]), esc = Math.sqrt((2 * 887) / near), v1 = Math.round(esc * r.pick([0.95, 0.97, 0.99])), v2 = v1 * v1 - 2 * 887 * (1 / near - 1 / far), v = Math.sqrt(v2);
        if (!(v2 > 9)) return null;
        return typed(
          `A comet is going ${v1} km/s when it's ${num(near)} Earth distances from the Sun. How fast is it going when it's ${num(far)} Earth distances away? At one Earth distance, each kilogram owes the Sun G M / r = 887 million J.`,
          ["km/s", "½ v² + U is the same at both places. If v is in km/s, ½ v² comes out in million joules per kilogram."],
          [v, `½ v² = ½ × ${v1}² − 887 / ${num(near)} + 887 / ${num(far)} = ${num(v2 / 2)}, so v = ${num(v)} km/s.`],
          [
            [(v1 * near) / far, "You let the speed shrink evenly with the distance. But it's the energies that have to balance.", "evenly", `${v1} × ${num(near)} / ${num(far)} = ${num((v1 * near) / far)}`],
            [Math.sqrt(v1 * v1 + 2 * 887 * (1 / near - 1 / far)), "You added the difference. On the way out gravity pulls back, and the comet loses speed.", "lost-minus", `√(${v1}² + 2 × 887 × (1 / ${num(near)} − 1 / ${num(far)})) = ${num(Math.sqrt(v1 * v1 + 2 * 887 * (1 / near - 1 / far)))}`],
            [v2 / 2, "That's ½ v² at the far place. Double it, then take the square root.", "stopped-early", `½ v² = ${num(v2 / 2)}`],
          ],
          [`At ${num(near)} Earth distances, ½ v² is ½ × ${v1}² = ${num((v1 * v1) / 2)} and U is −887 / ${num(near)} = ${num(-887 / near, 4)}, in million J.`, `At ${num(far)} Earth distances, U is −887 / ${num(far)} = ${num(-887 / far, 4)}. It has risen by ${num(887 / near - 887 / far, 4)}.`, `So ½ v² must have dropped by the same amount: ${num((v1 * v1) / 2)} − ${num(887 / near - 887 / far, 4)} = ${num(v2 / 2, 4)}.`, `v² = ${num(v2, 4)}, and v = ${num(v)} km/s.`],
          "The direction it's flying doesn't matter here. Only the distance from the Sun counts.",
          // Another way: let it fly straight out in small steps. In km/s and Earth distances the pull is 887 / r².
          () => moving({ x: near, vx: v1 }, (b) => [-887 / (b.x * b.x), 0], (b) => b.x >= far, near / v1 / 2000).vx,
        );
      }
      if (kind === 1) {
        const E = r.pick([6, 12, 24, 30, 60]), [count, shape, gaps] = r.pick([[3, "at the corners of a triangle with equal sides", [1, 1, 1]], [3, "in a straight row with equal gaps", [1, 1, 2]], [4, "in a straight row with equal gaps", [1, 1, 1, 2, 2, 3]], [4, "at the corners of a pyramid whose edges are all the same length", [1, 1, 1, 1, 1, 1]]] as const), total = gaps.reduce<number>((a, q) => a + 1 / q, 0) * E, next = gaps.filter((q) => q === 1).length;
        return typed(
          `${count === 3 ? "Three" : "Four"} equal lumps of rock float in space, ${shape}. With no others around, it takes ${E} J to pull two neighbors apart, all the way out. How much does it take to scatter all ${count} of them, each far away from all the others?`,
          ["J", "List every pair with its distance. At twice the distance, a pair costs half as much."],
          [total, `The ${gaps.length} pairs cost ${gaps.map((q) => num(E / q)).join(" + ")} = ${num(total)} J.`],
          [
            [2 * total, "You counted every pair from both ends. But there's only one gap between two lumps.", "counted-twice", `2 × ${num(total)} = ${num(2 * total)}`],
            ...(next * E !== total ? [[next * E, "You only counted the neighbors. The ones farther apart pull on each other too.", "one-of-two", `${next} × ${E} = ${next * E}`] as Wrong, [gaps.length * E, "You counted all the pairs at full price. The ones farther apart cost less.", "evenly", `${gaps.length} × ${E} = ${gaps.length * E}`] as Wrong] : [[count * E, "You used one price for each lump. But the energy belongs to the gaps between them.", "one-of-two", `${count} × ${E} = ${count * E}`] as Wrong]),
            [gaps.reduce<number>((a, q) => a + 1 / (q * q), 0) * E, "You let the price drop with the square of the distance. That's how the force goes, but the energy goes as 1/r.", "point-rule", `${gaps.map((q) => num(E / (q * q))).join(" + ")}`],
          ],
          [`Each pair has its own debt, −G m₁ m₂ / r, and there are ${count} × ${count - 1} / 2 = ${gaps.length} pairs.`, next === gaps.length ? `They're all equally far apart, so each one costs ${E} J.` : `Neighbors cost ${E} J. At twice the distance a pair costs half${gaps.some((q) => (q as number) === 3) ? ", and at three times the distance a third" : ""}.`, `${gaps.map((q) => num(E / q)).join(" + ")} = ${num(total)} J.`],
          "You can also take them away one at a time. The first one costs the most, but the total is the same.",
          // Another way: take the lumps away one by one, each against the pull of those that are left.
          () => { const at: [number, number, number][] = shape.includes("triangle") ? [[0, 0, 0], [1, 0, 0], [0.5, Math.sqrt(0.75), 0]] : shape.includes("pyramid") ? [[0, 0, 0], [1, 0, 0], [0.5, Math.sqrt(0.75), 0], [0.5, Math.sqrt(1 / 12), Math.sqrt(2 / 3)]] : Array.from({ length: count }, (_, i) => [i, 0, 0]); let sum = 0; while (at.length > 1) { const [x, y, z] = at.pop()!; for (const [a, b, c] of at) sum += E / Math.hypot(x - a, y - b, z - c); } return sum; },
        );
      }
      const v = r.pick([11.6, 12, 12.5, 13, 14, 15, 16, 17, 18, 20]), rest = Math.sqrt(v * v - 2 * DEBT);
      return typed(
        `${capital(thing)} leaves the Earth at ${num(v)} km/s, with its engine off from then on. On the ground each kilogram owes 62.6 million J, which is why it takes 11.2 km/s to get away. How fast is it still going very far from the Earth? Ignore the Sun and the air.`,
        ["km/s", "Work with energies, not speeds. What's left of ½ v² once the debt is paid?"],
        [rest, `Subtract the energies: ½ × ${num(v)}² − 62.6 = ${num((v * v) / 2)} − 62.6 = ${num((rest * rest) / 2)} million J. So v² = ${num(rest * rest)}, and that leaves ${num(rest)} km/s.`],
        [
          [v - 11.2, "You subtracted the speeds. The debt is an energy, and energies go as the square of the speed.", "evenly", `${num(v)} − 11.2 = ${num(v - 11.2)}`],
          [rest * rest, "That's v². You still have to take the square root.", "stopped-early", `${num(v * v)} − ${num(2 * DEBT)} = ${num(rest * rest)}`],
          [v, "It's true that no engine changes the speed anymore. But gravity pulls back the whole way out and slows it down.", "one-of-two", `Nothing slows it down: ${num(v)}`],
          [Math.sqrt(v * v + 2 * DEBT), "You added the debt. On the way out it has to be paid.", "lost-minus", `√(${num(v * v)} + ${num(2 * DEBT)}) = ${num(Math.sqrt(v * v + 2 * DEBT))}`],
        ],
        [`At the start, each kilogram has ½ × ${num(v)}² = ${num((v * v) / 2)} million J of kinetic energy, with v in km/s.`, "It owes 62.6 million J and pays that on the way out.", `That leaves ${num((v * v) / 2)} − 62.6 = ${num((rest * rest) / 2)} million J.`, `v² = ${num(rest * rest)}, so v = ${num(rest)} km/s.`],
        v < 13.2 ? "Starting just a little above escape speed leaves you with a lot at the end." : "It keeps much more speed than you'd expect from subtracting the two speeds.",
        // Another way: fly out in small steps to where next to nothing of the pull is left, and take off the last bit of debt.
        () => { const b = moving({ x: 1, vx: v }, (q) => [-DEBT / (q.x * q.x), 0], (q) => q.x >= 40, 0.0004); return Math.sqrt(b.vx * b.vx - (2 * DEBT) / b.x); },
      );
    },
  },
  {
    id: "sheet", name: "Adding up the pull of a flat sheet",
    spot: "Something wide and flat is pulling: an endless sheet, a round disc, a layer of rock, or two sheets side by side.",
    teach: [
      "Look at a large, evenly lit poster through a paper tube. You see a round patch of it. If you step back to twice the distance, the patch is twice as wide and twice as high, so there's four times as much poster in it. But the light from each bit of it is four times weaker when it reaches you, so the poster looks just as bright. That's why a white wall doesn't get darker when you step back.",
      "Gravity goes as 1/r², just like light. So an endless sheet pulls equally hard at every distance, with 2π G σ on each kilogram, where σ is the mass of each square meter. It doesn't matter how far away you are, only how much mass there is on each square meter.",
      "A real sheet has an edge, and then you miss everything beyond the rim. If you're at a height h above the middle and the rim is a distance D from you, you feel the share 1 − h/D. Very close to the middle, h/D is almost nothing, so the sheet seems endless. Far away, h and D are almost equal, and there's hardly any pull left.",
      "What about several sheets? Each one pulls as if it were alone, and you add the arrows. Between two equal sheets the pulls cancel, and outside they add up to twice as much.",
    ],
    see: {
      demo: { plot: "shapes" },
      guess: "The curves show an electric field, but gravity also goes as 1/r², so the shapes are the same. At distance 1 they all have the value 1. Now go to distance 4. How much is left for the point, for the long wire and for the flat sheet?",
      saw: "The point has a sixteenth left, about 0.06, the wire has a quarter, 0.250, and the sheet has all of it, 1.000. The more something stretches out sideways, the more of it comes into view when you step back.",
    },
    plan: [
      "How large does the thing look from where you are? If it fills half of your view, treat it as endless.",
      "For an endless sheet the pull is 2π G σ, at any distance.",
      "Above the middle of a round disc, use Pythagoras to find D, the distance to the rim. The share is 1 − h/D.",
      "If there's a hole in the middle, subtract the disc that would fill it.",
      "If there are several sheets, add the arrows, each with its direction.",
    ],
    say: {
      ask: "How can the pull stay the same when you go twice as far away from a flat sheet?",
      points: ["From twice the distance, each kilogram of the sheet pulls only a quarter as hard", "But through the same narrow cone you now see four times as much of the sheet", "Four times a quarter is one", "It stops being true when the edge of the sheet comes into view"],
      model: "Each bit of rock does pull more weakly from farther away, only a quarter as hard at twice the distance. But think of looking at the sheet through a narrow cone. At twice the distance, that cone covers four times as much of the sheet. With four times the rock and each kilogram pulling a quarter as hard, the pull comes out the same. That works as long as there's more sheet to come into view, so as long as I can't see the edge.",
    },
    step: "The pull of a big flat sheet",
    before: { lesson: "gravity", what: "how the pull of a point gets weaker with the square of the distance" },
    make: (r, level) => {
      /** The pull straight toward a round disc, as a share of an endless sheet, added up ring by ring. */
      const rings = (h: number, from: number, to: number) => area((q) => (h * q) / (h * h + q * q) ** 1.5, from, to, 5000);
      const stuff = r.pick(["rock", "ice", "dust and stones", "sand"]);
      if (level === 1) {
        if (r.chance(0.5)) {
          const near = r.pick([10, 20, 30, 50, 100]), k = r.pick([2, 3, 4, 5]), away = r.chance(0.6), P = r.pick([0.2, 0.3, 0.5, 0.8, 1.2, 2, 3]);
          const [from, to] = away ? [near, near * k] : [near * k, near], other = away ? P / (k * k) : P * k * k, even = away ? P / k : P * k;
          return choice(
            `A flat sheet of ${stuff}, thousands of kilometers wide, floats in space. At ${from} m above its middle, it pulls each kilogram with ${num(P)} millinewtons. How hard does it pull at ${to} m above the middle?`,
            (n) => `${num(n)} millinewtons`,
            [P, `Both distances are tiny compared with the width, so the sheet looks endless and its pull doesn't depend on the distance.`],
            [
              [other, `That's the rule for a point. Here ${away ? "stepping back brings more of the sheet into view" : "coming closer takes some of the sheet out of view"}, and that exactly makes up for the distance.`, "point-rule", `${num(P)} ${away ? "/" : "×"} ${k}² = ${num(other)}`],
              [even, `The pull doesn't change at all. From ${fold(k)} the distance, ${k * k} times as much of the sheet is in view, and each bit pulls only 1/${k * k} as hard.`, "evenly", `${num(P)} ${away ? "/" : "×"} ${k} = ${num(even)}`],
            ],
            [`From ${fold(k)} the distance, each bit pulls only 1/${k * k} as hard.`, `But the same cone of your view then covers ${k * k} times as much of the sheet.`, `The two cancel, so it's ${num(P)} millinewtons in both places.`],
            "The Earth isn't a sheet, but close to the ground it almost acts like one. Ten meters up, your weight is the same to within a few parts in a million.",
            () => { const R = 5e6, p = (h: number) => 1 - h / Math.hypot(h, R); return (P * p(to)) / p(from); },
          );
        }
        const a = r.pick([20, 30, 50, 60, 80]), k = r.pick([2, 3, 4]), b = a * k, place = r.pick(["between", "outside", "outside"]), P = r.pick([2, 3, 4, 5, 6]), Q = P + r.pick([1, 2, 3, 4]), W = place === "between" ? Q - P : Q + P;
        return typed(
          `Two very wide flat sheets stand side by side in space. Alone, the left one would pull each kilogram with ${P} units, and the right one with ${Q}. You're floating ${place === "between" ? `between them, ${a} m from the left one and ${b} m from the right one` : `to the right of both, ${a} m from the nearer one and ${b} m from the other`}. How many units is the total pull on each kilogram?`,
          ["units", "Does the distance matter for a wide sheet? And which way does each one pull you?"],
          [W, place === "between" ? `The distances don't matter. The two pull in opposite directions, so it's ${Q} − ${P} = ${W}.` : `The distances don't matter. Both sheets are to your left, so both pull to the left: ${P} + ${Q} = ${W}.`],
          [
            [place === "between" ? Q + P : Q - P, place === "between" ? "You're between them, so one pulls to the left and the other to the right." : "Both sheets are on the same side of you, so their pulls add up.", "lost-minus", place === "between" ? `${P} + ${Q} = ${P + Q}` : `${Q} − ${P} = ${Q - P}`],
            [Q, "That's only the stronger one. The other one pulls too, whether it's near or far.", "one-of-two", `${Q}`],
            [P, "That's only the weaker one. The other one pulls too, whether it's near or far.", "one-of-two", `${P}`],
          ],
          ["A sheet that looks endless pulls equally hard at any distance, so you don't need the meters.", place === "between" ? `One pulls to the left and the other to the right: ${Q} − ${P} = ${W}, toward the right one.` : `Both pull to the left: ${P} + ${Q} = ${W}.`],
          "Between two equal sheets, you'd feel no pull at all.",
          () => { const R = 1e7, p = (h: number) => 1 - h / Math.hypot(h, R); const l = P * p(place === "between" ? a : b), q = Q * p(place === "between" ? b : a); return place === "between" ? q - l : q + l; },
        );
      }
      const [w, u, D] = r.pick([[4, 3, 5], [3, 4, 5], [12, 5, 13], [5, 12, 13], [15, 8, 17], [8, 15, 17], [24, 7, 25], [20, 21, 29], [21, 20, 29], [40, 9, 41], [35, 12, 37], [12, 35, 37]] as const);
      if (level === 2) {
        if (r.chance(0.6)) {
          const k = r.pick([1, 2, 3, 5, 10]), share = 100 * (1 - u / D), unit = r.pick(["km", "m"]);
          return typed(
            `You're floating ${num(u * k)} ${unit} above the middle of a flat round disc of ${stuff} with a radius of ${num(w * k)} ${unit}. What percent of the pull of an endless sheet do you feel?`,
            ["%", "Use Pythagoras to find the distance D to the rim. Then work out 1 − h/D."],
            [share, `D = √(${num(u * k)}² + ${num(w * k)}²) = ${num(D * k)} ${unit}, and 1 − ${num(u * k)}/${num(D * k)} = ${num(share / 100)}, or ${num(share)}%.`],
            [
              [100 - share, "That's h/D, the part that's missing because the disc has an edge.", "stopped-early", `${num(u * k)} / ${num(D * k)} = ${num(u / D)}`],
              [100 * (1 - w / D), "You put the radius on top. Above the middle, it's the height you compare with the distance to the rim.", "wrong-place", `1 − ${num(w * k)} / ${num(D * k)} = ${num(1 - w / D)}`],
              ...(u < w ? [[100 * (1 - u / w), "You compared the height with the radius. It has to be the slanted distance to the rim.", "wrong-place", `1 − ${num(u * k)} / ${num(w * k)} = ${num(1 - u / w)}`] as Wrong] : []),
              [100, "The disc has an edge, and from here you can see it. So part of the pull is missing.", "one-of-two", "A flat thing pulls equally hard at any distance, so 100%"],
            ],
            [`The rim is √(${num(u * k)}² + ${num(w * k)}²) = ${num(D * k)} ${unit} away from you.`, `Adding up the rings gives the share 1 − h/D.`, `1 − ${num(u * k)} / ${num(D * k)} = 1 − ${num(u / D)} = ${num(1 - u / D)}.`, `That's ${num(share)}%.`],
            share > 60 ? "You're close to the middle, so the disc fills most of the view below you." : "From here the disc fills only part of your view, so a lot of the pull is missing.",
            () => 100 * rings(u, 0, w),
          );
        }
        const [rock, dens] = r.pick([["granite", 2.7], ["ice", 0.92], ["salt", 2.2], ["iron ore", 5], ["sandstone", 2.3]] as const), km = r.pick([0.5, 1, 2, 3, 4, 5]), sigma = dens * km, G = 6.67, P = (2 * Math.PI * G * sigma) / 100;
        return typed(
          `A wide flat layer of ${rock} is ${num(km)} km thick. Each cubic meter has a mass of ${num(dens)} tons, so there are ${num(sigma)} million kg on each square meter. How hard does the layer pull on 1 kg close to it, in millinewtons? G is 6.67 × 10⁻¹¹.`,
          ["millinewtons", "Use 2π G σ. A millinewton is a thousandth of a newton."],
          [P, `2π × 6.67 × 10⁻¹¹ × ${num(sigma)} × 10⁶ = ${num(P / 1000)} N, which is ${num(P)} millinewtons.`],
          [
            [P / (2 * Math.PI), "The 2π is missing. It comes from all the directions in which you see the sheet, which is half of a ball.", "one-of-two", `6.67 × 10⁻¹¹ × ${num(sigma)} × 10⁶ = ${num(P / 2 / Math.PI / 1000)} N`],
            [2 * P, "That would be 4π G σ, for two sheets on the same side of you.", "wrong-place", `4π × 6.67 × 10⁻¹¹ × ${num(sigma)} × 10⁶ = ${num((2 * P) / 1000)} N`],
            [P / 1000, "That's in newtons. The question asks for millinewtons.", "unit-slip", `${num(P / 1000)} N`],
          ],
          [`Each square meter has a mass of σ = ${num(sigma)} × 10⁶ kg.`, `A sheet that looks endless pulls each kilogram with 2π G σ.`, `2π × 6.67 × 10⁻¹¹ × ${num(sigma)} × 10⁶ = ${num(P / 1000)} N = ${num(P)} millinewtons.`],
          `The Earth pulls with 9,800 millinewtons, ${num(9800 / P, 2)} times as much. Even so, people find ore and salt underground by measuring small differences like this.`,
          // Another way: a real disc, 1000 km in radius, seen from 1 m, ring by ring with rings that get wider outward.
          () => { let sum = 0; const n = 6000, top = Math.log(1e6), low = Math.log(1e-3); for (let i = 0; i < n; i++) { const q = Math.exp(low + ((i + 0.5) * (top - low)) / n), wide = (q * (top - low)) / n; sum += (G * 1e-11 * sigma * 1e6 * 2 * Math.PI * q * wide) / (1 + q * q) ** 1.5; } return sum * 1000; },
        );
      }
      if (r.chance(0.6)) {
        const [h, one, two] = r.pick([[12, [5, 13], [9, 15]], [12, [5, 13], [16, 20]], [12, [9, 15], [16, 20]], [12, [9, 15], [35, 37]], [12, [16, 20], [35, 37]], [8, [6, 10], [15, 17]], [15, [8, 17], [20, 25]], [15, [8, 17], [36, 39]], [24, [7, 25], [10, 26]], [24, [10, 26], [32, 40]], [24, [18, 30], [32, 40]]] as const), share = 100 * (h / one[1] - h / two[1]), k = r.pick([1, 2, 5]), unit = r.pick(["km", "m"]);
        if (share < 5) return null;
        return typed(
          `A flat round ring of ${stuff} floats in space, like a disc with a hole in the middle. The hole has a radius of ${one[0] * k} ${unit}, and the ring reaches out to ${two[0] * k} ${unit}. You're ${h * k} ${unit} above the middle. What percent of the pull of an endless sheet do you feel?`,
          ["%", "Think of a full disc, and subtract the disc that would fill the hole. Or add up the drops in 1/r from the inner rim to the outer one."],
          [share, `The full disc would give 1 − ${h * k}/${two[1] * k}, and the missing one 1 − ${h * k}/${one[1] * k}. The difference is ${h * k}/${one[1] * k} − ${h * k}/${two[1] * k} = ${num(share / 100)}.`],
          [
            [100 * (1 - h / two[1]), "That's the full disc, without a hole.", "one-of-two", `1 − ${h * k}/${two[1] * k} = ${num(1 - h / two[1])}`],
            [100 * (1 - h / one[1]), "That's the disc that isn't there, the one that would fill the hole.", "one-of-two", `1 − ${h * k}/${one[1] * k} = ${num(1 - h / one[1])}`],
            [100 * (2 - h / two[1] - h / one[1]), "You added the hole. It has to be subtracted from the full disc.", "lost-minus", `${num(1 - h / two[1])} + ${num(1 - h / one[1])} = ${num(2 - h / two[1] - h / one[1])}`],
          ],
          [`The outer rim is √(${h * k}² + ${two[0] * k}²) = ${two[1] * k} ${unit} away. A full disc would pull with the share 1 − ${h * k}/${two[1] * k} = ${num(1 - h / two[1])}.`, `The inner rim is √(${h * k}² + ${one[0] * k}²) = ${one[1] * k} ${unit} away. The disc that would fill the hole has the share 1 − ${h * k}/${one[1] * k} = ${num(1 - h / one[1])}.`, `Subtract what isn't there: ${num(1 - h / two[1])} − ${num(1 - h / one[1])} = ${num(share / 100)}.`, `That's ${num(share)}%.`],
          "If you went down to the very center of the ring, you'd feel nothing, because all the pulls cancel there.",
          () => 100 * rings(h, one[0], two[0]),
        );
      }
      const R = r.pick([10, 20, 30, 40, 50, 60, 80, 100, 200]), part = r.pick([0.5, 0.2, 0.4]), c = 1 - part, h = (R * c) / Math.sqrt(1 - c * c), unit = r.pick(["km", "m"]), who = r.pick(PEOPLE);
      return typed(
        `${who} floats above the middle of a flat round disc of ${stuff} with a radius of ${R} ${unit}, first very close to it and then slowly moving farther out. At what height has the pull dropped to ${part * 100}% of what it was close up, in ${unit}?`,
        [unit, `The share is 1 − h/D. So how large is h/D now? Then use Pythagoras.`],
        [h, `1 − h/D = ${part}, so h = ${num(c)} D. Since D² = h² + ${R}², that gives h = ${R} × ${num(c)} / √(1 − ${num(c)}²) = ${num(h)} ${unit}.`],
        [
          [R * c, "You used the radius as the distance to the rim. But that distance is slanted, so it's longer.", "wrong-place", `${num(c)} × ${R} = ${num(R * c)}`],
          [R * Math.sqrt(1 / part - 1), "You used a rule for points, with the square of the distance. But close to a disc, the pull fades differently.", "point-rule", `${R} × √(1 / ${part} − 1) = ${num(R * Math.sqrt(1 / part - 1))}`],
          [R * part, `You let the pull drop evenly with the height. But it follows 1 − h/D, and D changes too.`, "evenly", `${part} × ${R} = ${num(R * part)}`],
        ],
        [`Close to the middle the disc seems endless, so the pull there is 100%.`, `At the height h the share is 1 − h/D = ${part}, so h/D = ${num(c)}.`, `D² = h² + ${R}², and h² = ${num(c * c)} D². So D² (1 − ${num(c * c)}) = ${num(R * R)}, and D = ${num(R / Math.sqrt(1 - c * c), 4)} ${unit}.`, `h = ${num(c)} × ${num(R / Math.sqrt(1 - c * c), 4)} = ${num(h)} ${unit}.`],
        `When your height equals the radius, h/D is 1 / √2, and only about 29% is left. A disc looks endless only from much closer than that.`,
        () => solve((q) => rings(q, 0, R) - part, R / 50, R * 20),
      );
    },
  },
  {
    id: "shell", name: "Inside and outside a ball",
    spot: "You're inside a planet, in a shaft, in a hollow ball, or above the ground, and the question asks how strong gravity is there, or which part of the mass counts.",
    teach: [
      "Think of a planet as an onion. Wherever you are, some layers are below your feet, and others are around and above you. There's a simple rule for each layer. If you're outside of it, it pulls as if all of its mass were at the center. If you're inside it, it doesn't pull at all.",
      "Why not at all? Imagine you're in a hollow ball, close to one wall, and look through a narrow cone in two opposite directions. The near wall is close, but the cone covers only a little of it. If the far wall is twice as far away, the cone covers four times as much of it, but each bit pulls only a quarter as hard. The two cancel, and that works in every direction.",
      "Now go down a shaft in an Earth that's equally dense all through, until you're at a quarter of the radius from the center. Only the ball below you counts, and it holds ¼ × ¼ × ¼ = 1/64 of the mass. But you're four times as close to the center, so each kilogram pulls 16 times as hard, and 16/64 is a quarter. It always works out like that: inside, gravity grows evenly with the distance from the center.",
      "Above the ground, every layer is below you. Then the ball acts just like a point, and 1/r² holds, with r counted from the center.",
    ],
    see: {
      demo: { plot: "sphere" },
      guess: "The curves show the field of a ball of charge, but gravity has the same shape. The ball has a radius of 1.5. Where is the pull strongest: at the center, at the surface or far outside? And what does the other curve show, where everything sits on the surface?",
      saw: "It grows evenly from zero at the center to 1 at the surface, and outside it falls off as 1/r², so it's strongest right at the surface. With everything on the surface there's nothing at all inside, and outside you can't tell the two curves apart.",
    },
    plan: [
      "Measure from the center: r = R + height, or r = R − depth.",
      "Which layers are you outside of? Only their mass counts.",
      "Treat that mass as a point at the center: G M m / r².",
      "In an evenly dense ball, the fraction of the mass that counts is (r / R)³, and gravity comes out as g × r / R.",
      "Check it: zero at the center, and the usual g at the surface.",
    ],
    say: {
      ask: "At the center of the Earth there's rock all around you. Why would you weigh nothing there?",
      points: ["All the layers of the Earth are around you, and none of them is below you", "A layer pulls on things outside it, but not on things inside", "The pulls from opposite sides cancel in every direction", "The pressure of the rock would still be enormous"],
      model: "At the center I'm inside all the layers at once. For every piece of rock pulling me one way, there's a matching piece on the opposite side pulling me back. So nothing is left over, and I'd float. That doesn't mean it would be comfortable. The rock farther up still has weight where it is, and all of it together presses on the center.",
    },
    step: "Gravity at any depth",
    before: { lesson: "gravity", what: "the law of gravity, and how g at the surface depends on the mass of the Earth" },
    make: (r, level) => {
      /** The pull of a hollow ball of mass 1 and radius a on 1 kg at distance R from its center, from 4,000 rings of equal mass, with G = 1. */
      const hollow = (a: number, R: number) => { let sum = 0; const n = 4000; for (let i = 0; i < n; i++) { const x = -a + ((i + 0.5) * 2 * a) / n, far = Math.sqrt(Math.max(1e-12, a * a + R * R - 2 * R * x)); sum += (R - x) / far ** 3 / n; } return sum; };
      /** An evenly dense ball of mass 1 and radius 1, as 400 hollow balls one in the other. */
      const solid = (R: number) => { let sum = 0; const n = 400; for (let i = 0; i < n; i++) { const a = (i + 0.5) / n; if (Math.abs(a - R) < 0.4 / n) continue; sum += (((i + 1) / n) ** 3 - (i / n) ** 3) * (a < R ? 1 / (R * R) : 0); } return sum; };
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [name, gg] = r.pick([["the Earth", 9.8], ["the Moon", 1.6], ["Mars", 3.7], ["a planet", 12], ["a large moon", 2.4]] as const), f = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.6, 0.75, 0.8]), P = gg * f;
          return typed(
            `Suppose ${name} were equally dense all through. At the surface, gravity is ${gg} m/s². How strong is it in a shaft, where your distance to the center is ${f} of the radius?`,
            ["m/s²", "Which part of the ball still counts, and how much closer are you to the center?"],
            [P, `Only the ball below you counts. Inside, gravity grows evenly with the distance from the center: ${f} × ${gg} = ${num(P)} m/s².`],
            [
              [gg / (f * f), "That would be right if all of the mass were at the center. But the layers above you don't pull anymore.", "point-rule", `${gg} / ${f}² = ${num(gg / (f * f))}`],
              [gg * (1 - f), `You used the depth. What counts is how far you are from the center, ${f} of the radius.`, "from-the-ground", `${num(1 - f)} × ${gg} = ${num(gg * (1 - f))}`],
              [gg * f ** 3, "You only counted the smaller mass. But you're also closer to it, and that makes the pull stronger.", "one-of-two", `${f}³ × ${gg} = ${num(gg * f ** 3)}`],
            ],
            [`The ball below you has ${f}³ of the mass. You're closer to its center, so each kilogram pulls 1/${f}² times as hard.`, `Together that's ${f}³ / ${f}² = ${f}, so gravity is ${f} × ${gg} = ${num(P)} m/s².`],
            "It's zero at the center, it has the usual value at the surface, and in between it grows evenly.",
            () => gg * solid(f),
          );
        }
        if (kind === 1) {
          const [body, gg, R, unit] = r.pick([["the Earth", 9.8, 6400, "km"], ["the Moon", 1.62, 1740, "km"], ["Mars", 3.7, 3400, "km"]] as const), n = r.pick([0.5, 1, 1.5, 2, 3, 4]), h = R * n, P = gg / (1 + n) ** 2;
          return typed(
            `${capital(body)} has a radius of ${num(R)} ${unit}, and gravity at its surface is ${gg} m/s². How strong is gravity ${num(h)} ${unit} above the ground?`,
            ["m/s²", "How far is that from the center, counted in radii?"],
            [P, `From the center it's ${num(R)} + ${num(h)} = ${num(R + h)} ${unit}, or ${num(1 + n)} times the radius. So gravity is ${gg} / ${num(1 + n)}² = ${num(P)} m/s².`],
            [
              ...(n !== 1 ? [[gg / (n * n), `You used the height as the distance. But the ground is already one radius away from the center.`, "from-the-ground", `${gg} / ${num(n)}² = ${num(gg / (n * n))}`] as Wrong] : [[gg, "You used the height as the distance, which makes it one radius, just like on the ground. But up there it's two.", "from-the-ground", `${gg} / 1² = ${gg}`] as Wrong]),
              [gg / (1 + n), "The distance is right, but it has to be squared.", "evenly", `${gg} / ${num(1 + n)} = ${num(gg / (1 + n))}`],
            ],
            [`From outside, a round body pulls as if all its mass were at the center. So count from there: ${num(R + h)} ${unit} is ${num(1 + n)} radii.`, `Gravity goes as 1/r², so it's ${gg} / ${num((1 + n) ** 2)} = ${num(P)} m/s².`],
            "Gravity isn't gone up there. For something in orbit, it's this pull that bends the path.",
            () => gg * hollow(1, 1 + n),
          );
        }
        const [thing, skin, a, s] = r.pick([["An orange", "peel", r.pick([4, 5]), r.pick([0.5, 1, 2])], ["A round loaf of bread", "crust", r.pick([10, 12]), r.pick([1, 2, 3])], ["A round cheese", "rind", r.pick([5, 6, 8]), r.pick([1, 2])], ["A watermelon", "skin", r.pick([10, 12, 15]), r.pick([2, 3, 4])]] as const), where = r.pick(["right at one end", "from the middle", "close to one end"]), share = (100 * s) / (2 * a);
        if (!Number.isInteger((2 * a) / s)) return null;
        return typed(
          `${thing} is a ball with a radius of ${a} cm. You cut it into parallel slices, each ${num(s)} cm thick. What percent of all the ${skin} is on a slice ${where}?`,
          ["%", `How many of these slices fit into the whole width of ${2 * a} cm? Do slices near the ends have less ${skin}?`],
          [share, `Every slice of the same thickness has the same amount of ${skin}. ${s} of the ${2 * a} cm is ${num(share)}%.`],
          [
            [(100 * s) / a, "You divided by the radius. From end to end, the ball measures twice that.", "one-of-two", `${s} / ${a} = ${num(s / a)}`],
            [where === "from the middle" ? 1.5 * share : share / 2, where === "from the middle" ? `The slice in the middle is larger around. But its strip of ${skin} is narrower, because the surface hardly slopes there.` : `A slice there is smaller around. But its strip of ${skin} is wider, because the surface slopes there.`, "one-of-two", `A guess by eye: about ${num(where === "from the middle" ? 1.5 * share : share / 2)}%`],
          ],
          [`A ring near the end is smaller around, but it slopes more, so its strip of ${skin} is wider. The two cancel exactly: 2π b × s × a / b = 2π a s.`, `So only the thickness counts: ${s} / ${2 * a} = ${num(share / 100)}, or ${num(share)}%.`],
          "It's hard to believe, but you can check it. Slice an orange, peel the slices and weigh the pieces of peel.",
          // Another way: add up the strips of a slice, each as long as its ring and as wide as the slanted piece.
          () => { const x0 = where === "from the middle" ? -s / 2 : where === "close to one end" ? a - 1.25 * s : a - s; let sum = 0; const n = 20000; for (let i = 0; i < n; i++) { const p = x0 + (i * s) / n, q = p + s / n, b = (z: number) => Math.sqrt(Math.max(0, a * a - z * z)); sum += 2 * Math.PI * ((b(p) + b(q)) / 2) * Math.hypot(s / n, b(p) - b(q)); } return (100 * sum) / (4 * Math.PI * a * a); },
        );
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const M1 = r.pick([1, 2, 3, 4, 6]), M2 = r.not(1, 8, [M1]), [a, at, b] = r.pick([[1, 2, 3], [2, 3, 5], [1, 2, 4], [2, 4, 5], [3, 4, 6]] as const), P = M1 / (at * at) * 100;
          return typed(
            `Two thin hollow balls sit one inside the other, with the same center. The inner one has a radius of ${a} m. If all of its mass were at the center, it would pull each kilogram with ${100 * M1} units at a distance of 1 m. The outer one has a radius of ${b} m, and for it that number is ${100 * M2}. You're floating between the two, ${at} m from the center. How many units do you feel?`,
            ["units", "Which of the two balls are you outside of?"],
            [P, `You're inside the outer ball, so it does nothing. The inner one acts like a point: ${100 * M1} / ${at}² = ${num(P)}.`],
            [
              [((M1 + M2) / (at * at)) * 100, "You counted both. But you're inside the outer one, and there its pulls cancel in every direction.", "point-rule", `(${100 * M1} + ${100 * M2}) / ${at}² = ${num(((M1 + M2) / (at * at)) * 100)}`],
              [(M2 / (at * at)) * 100, "You counted the wrong one. The ball around you does nothing, and the one below you pulls.", "one-of-two", `${100 * M2} / ${at}² = ${num((M2 / (at * at)) * 100)}`],
              [(M1 * 100) / at, "The distance has to be squared.", "evenly", `${100 * M1} / ${at} = ${num((M1 * 100) / at)}`],
              [(M1 / (at - a) ** 2) * 100, "You measured from the wall of the inner ball. From outside, it pulls as if all of its mass were at the center.", "from-the-ground", `${100 * M1} / (${at} − ${a})² = ${num((M1 / (at - a) ** 2) * 100)}`],
            ],
            [`The outer ball, with a radius of ${b} m, is all around you. Inside a hollow ball the pulls cancel, so this one does nothing.`, `You're outside the inner ball, so it pulls as if all of its mass were at the center, ${at} m away.`, `That makes ${100 * M1} / ${at}² = ${num(P)} units, toward the center.`],
            "If you went outside both of them, both would count.",
            () => 100 * (M1 * hollow(a, at) + M2 * hollow(b, at)),
          );
        }
        const [body, gg, R] = r.pick([["the Earth", 9.8, 6400], ["the Moon", 1.62, 1740], ["Mars", 3.7, 3400], ["an icy moon", 0.8, 1200]] as const), deep = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), m = r.pick([50, 60, 70, 80]), who = r.pick(PEOPLE), P = m * gg * (1 - deep);
        return typed(
          `Suppose ${body} were equally dense all through, with a radius of ${num(R)} km and gravity of ${gg} m/s² at the surface. ${who}, with a mass of ${m} kg, goes down a shaft to a depth of ${num(R * deep)} km. How hard is ${who} pulled down there?`,
          ["N", "How far is that from the center? Inside, gravity grows evenly with that distance."],
          [P, `From the center it's ${num(R)} − ${num(R * deep)} = ${num(R * (1 - deep))} km, or ${num(1 - deep)} of the radius. So the pull is ${m} × ${gg} × ${num(1 - deep)} = ${num(P)} N.`],
          [
            ...(deep !== 0.5 ? [[m * gg * deep, "You used the depth as the distance from the center.", "from-the-ground", `${m} × ${gg} × ${num(deep)} = ${num(m * gg * deep)}`] as Wrong] : []),
            [(m * gg) / (1 - deep) ** 2, "You used 1/r² as if all the mass were at the center. The layers above don't pull anymore.", "point-rule", `${m} × ${gg} / ${num(1 - deep)}² = ${num((m * gg) / (1 - deep) ** 2)}`],
            [m * gg, "That's the weight at the surface. Down there, less of the mass pulls.", "one-of-two", `${m} × ${gg} = ${num(m * gg)}`],
            [gg * (1 - deep), "That's the acceleration down there. The question asks for the force.", "stopped-early", `${gg} × ${num(1 - deep)} = ${num(gg * (1 - deep))}`],
          ],
          [`The distance to the center is ${num(R)} − ${num(R * deep)} = ${num(R * (1 - deep))} km, which is ${num(1 - deep)} of the radius.`, `The ball below has ${num(1 - deep)}³ of the mass. It's also closer by the same factor, which makes the pull 1/${num(1 - deep)}² times as strong. Together that's ${num(1 - deep)}.`, `So gravity there is ${num(1 - deep)} × ${gg} = ${num(gg * (1 - deep))} m/s².`, `The pull is ${m} × ${num(gg * (1 - deep))} = ${num(P)} N.`],
          "The real Earth has a heavy iron core, so its gravity stays almost the same for the first half of the way down.",
          () => m * gg * solid(1 - deep),
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const share = r.pick([0.2, 0.25, 0.3, 0.32, 0.4, 0.5, 0.6]), core = r.pick([0.4, 0.5, 0.55, 0.6]), gg = r.pick([9.8, 3.7, 1.62, 8.9, 1.35]), at = r.pick([core, core / 2]), P = at === core ? (gg * share) / (core * core) : (gg * share * at) / core ** 3;
        if (share <= core ** 3 * 1.1) return null;
        return typed(
          `A planet has a dense core that reaches out to ${core} of its radius. The core holds ${num(share * 100)}% of the planet's mass, spread evenly. At the surface, gravity is ${gg} m/s². How strong is it ${at === core ? "right at the edge of the core" : "inside the core, halfway between its edge and the center"}?`,
          ["m/s²", "Only the mass below you counts. How much is that, and how far away is its center?"],
          [P, at === core ? `Below you is ${num(share)} of the mass, at ${core} of the distance: ${gg} × ${num(share)} / ${core}² = ${num(P)} m/s².` : `At the edge of the core it's ${gg} × ${num(share)} / ${core}² = ${num((gg * share) / core ** 2)} m/s². Inside the core it grows evenly with the distance from the center, so halfway it's half of that: ${num(P)} m/s².`],
          [
            [gg * at, "That works for a planet that's equally dense all through. This one has a dense core.", "one-of-two", `${gg} × ${num(at)} = ${num(gg * at)}`],
            [gg / (at * at), "You counted the whole mass. The layers above you don't pull.", "point-rule", `${gg} / ${num(at)}² = ${num(gg / (at * at))}`],
            [gg * share, "You only counted the smaller mass. But you're also closer to it.", "one-of-two", `${gg} × ${num(share)} = ${num(gg * share)}`],
          ],
          [`The layers above you do nothing. At the edge of the core, ${num(share)} of the mass is below you.`, `Your distance to the center is ${core} of the radius, so each kilogram pulls 1/${core}² = ${num(1 / core ** 2)} times as hard.`, `At the edge that gives ${gg} × ${num(share)} × ${num(1 / core ** 2)} = ${num((gg * share) / core ** 2)} m/s².`, ...(at === core ? [] : [`Inside the evenly dense core, gravity grows evenly with the distance from the center, so halfway it's ${num(P)} m/s².`])],
          `${P > gg ? "That's even more than at the surface." : "That's less than at the surface."} In an evenly dense planet it would be ${num(gg * at)} here.`,
          () => { const n = 600; let sum = 0; for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * core; if (a < at) sum += (((i + 1) / n) ** 3 - (i / n) ** 3) * share; } return (gg * sum) / (at * at); },
        );
      }
      if (kind === 1) {
        const [body, gg, R] = r.pick([["the Earth", 9.8, 6.4], ["the Moon", 1.62, 1.74], ["Mars", 3.7, 3.4], ["the dwarf planet Ceres", 0.28, 0.47], ["Mercury", 3.7, 2.44], ["Saturn's moon Titan", 1.35, 2.57], ["Jupiter's moon Io", 1.8, 1.82]] as const), v = Math.sqrt(gg * R), thing = r.pick(["a stone", "a key", "a ball", "a coin"]);
        return typed(
          `Suppose ${body} were equally dense all through, with a straight, empty shaft from one side through the center to the other. The radius is ${num(R)} million m, and gravity at the surface is ${gg} m/s². You let ${thing} fall in. How fast is it going at the center, in km/s?`,
          ["km/s", "The pull drops evenly from m g at the surface to zero at the center. How much work does it do on the way?"],
          [v, `On average the pull is ½ m g. So ½ m v² = ½ m g R, and v = √(g R) = √(${gg} × ${num(R)} million) = ${num(v)} km/s.`],
          [
            [Math.sqrt(2 * gg * R), "You kept the pull at full strength all the way down. But it fades to zero toward the center.", "last-value", `√(2 × ${gg} × ${num(R)} million) = ${num(Math.sqrt(2 * gg * R) * 1000)} m/s`],
            [gg * R, "That's v², in millions. You still have to take the square root.", "stopped-early", `${gg} × ${num(R)} = ${num(gg * R)}`],
            [Math.sqrt((gg * R) / 2), "You have the ½ from the average pull, but you dropped the one in ½ m v². The two cancel.", "one-of-two", `√(½ × ${gg} × ${num(R)} million) = ${num(Math.sqrt((gg * R) / 2) * 1000)} m/s`],
          ],
          [`Inside, the pull grows evenly with the distance from the center, from zero up to m g at the surface.`, `So on average it's ½ m g, and over the distance R it does the work ½ m g R.`, `That becomes ½ m v². The m and both halves cancel, so v² = g R = ${gg} × ${num(R)} million = ${num(gg * R)} million.`, `v = ${num(v * 1000)} m/s, or ${num(v)} km/s.`],
          `That's just as fast as a satellite orbiting right above the ground. ${body === "the Earth" ? "It would reach the other side after 42 minutes and stop there for an instant." : "On the other side it would stop for an instant and fall back."}`,
          () => -moving({ y: R }, (b) => [0, (-gg * b.y) / R], (b) => b.y <= 0, Math.sqrt(R / gg) / 3000).vy,
        );
      }
      const [a, R, x] = r.pick([[3, 5, 1.8], [6, 10, 3.6], [3, 7, 1], [4, 5, 2.5], [5, 13, 1], [5, 7, 2], [2, 6, -1], [4, 9, -1], [5, 8, -1.4], [6, 9, 2], [3, 6, 0], [8, 15, 0], [5, 12, 0]] as const), d = Math.sqrt(a * a + R * R - 2 * R * x), k = r.pick([1, 10]);
      if (Math.abs(d - (R - x)) < 0.07 * d) return null;
      return typed(
        `A thin hollow ball has a radius of ${a * k} m, and you're ${R * k} m away from its center. Imagine it cut into rings, at right angles to the line from you to the center. The middle of one ring ${x === 0 ? "is the center itself" : `is ${num(Math.abs(x) * k)} m from the center, on the side ${x > 0 ? "toward you" : "away from you"}`}. How far from you is every point of this ring?`,
        ["m", "The ring has a radius b, with b² = a² − x². Then use Pythagoras again: along the line, and out to the ring."],
        [d * k, `r² = a² + R² − 2 R x = ${num((a * k) ** 2)} + ${num((R * k) ** 2)} ${x > 0 ? "−" : "+"} ${num(2 * R * Math.abs(x) * k * k)} = ${num((d * k) ** 2)}, so r = ${num(d * k)} m.`],
        [
          [(R - x) * k, "That's the distance to the middle of the ring. Its points are farther out, at a right angle to this line.", "one-of-two", `${num(R * k)} ${x < 0 ? "+" : "−"} ${num(Math.abs(x) * k)} = ${num((R - x) * k)}`],
          ...(x !== 0 ? [[Math.sqrt(a * a + R * R + 2 * R * x) * k, "The position of the ring went in with the wrong sign. A ring on your side has to be closer.", "lost-minus", `√(${num((a * k) ** 2)} + ${num((R * k) ** 2)} ${x > 0 ? "+" : "−"} ${num(2 * R * Math.abs(x) * k * k)}) = ${num(Math.sqrt(a * a + R * R + 2 * R * x) * k)}`] as Wrong] : [[(R - a) * k, "That's the nearest point of the whole ball. This ring is farther back.", "one-of-two", `${num(R * k)} − ${num(a * k)} = ${num((R - a) * k)}`] as Wrong]),
          [d * d * k * k, "That's r². You still have to take the square root.", "stopped-early", `r² = ${num((d * k) ** 2)}`],
        ],
        [`Along the line to you, the middle of the ring is ${num(R * k)} ${x < 0 ? "+" : "−"} ${num(Math.abs(x) * k)} = ${num((R - x) * k)} m away.`, `The ring itself has a radius b, with b² = ${num(a * k)}² − ${num(Math.abs(x) * k)}² = ${num((a * a - x * x) * k * k)}.`, `Pythagoras gives r² = ${num((R - x) * k)}² + ${num((a * a - x * x) * k * k)} = ${num((d * k) ** 2)}.`, `r = ${num(d * k)} m.`],
        `It's between the nearest point, ${num((R - a) * k)} m away, and the farthest, ${num((R + a) * k)} m. The formula r² = a² + R² − 2 R x is the key to proving that a ball pulls like a point.`,
        () => { const t = Math.acos(x / a); return k * Math.hypot(R - a * Math.cos(t), a * Math.sin(t)); },
      );
    },
  },
];

export const coach: LessonCoach = {
  lesson: "work", mistakes, ideas,
  questions: {
    // You push a cart with a steady 50 N for 4 m. How much work do you do?
    "10rzf55": {
      idea: "along", level: 1,
      typed: [
        { value: 12.5, why: "You divided. But going twice as far has to cost twice as much, not half.", mistake: "wrong-place", work: ["50 / 4 = 12.5"] },
        { value: 54, why: "You added newtons and meters. At twice the distance you'd get only 58, even though the push has given twice as much energy.", mistake: "wrong-place", work: ["50 + 4 = 54"] },
        { value: 1960, why: "50 N is already a force. You only need the 9.8 when you start with kilograms.", mistake: "unit-slip", work: ["50 × 9.8 × 4 = 1,960"] },
        { value: 100, why: "The push is a steady 50 N the whole way. Half of it would be right if it grew evenly from zero.", mistake: "wrong-place", work: ["½ × 50 × 4 = 100"] },
      ],
      solution: ["You're pushing the way the cart goes, so the full push counts over the whole distance.", "W = F d = 50 × 4 = 200 J."],
      sense: "With 200 J you could lift a 10 kg bag onto a cupboard 2 m high. A cart on wheels is easier to push, so it takes some distance to put in that much energy.",
    },
    // Holding a heavy box still is exhausting. How much work do you do on the box?
    "1o4agzm": {
      idea: "no-work", level: 1,
      options: [null, { mistake: "effort-is-work" }, { mistake: "effort-is-work" }],
      solution: ["Work is the force times the distance moved along the force.", "You do push, as hard as the box's weight. But the box doesn't move, so the distance is zero.", "Any force times zero is zero. The box is just as high, just as fast and just as warm as before.", "What tires you is work inside your arm. The fibers keep firing, and that energy ends up as heat."],
      sense: "A shelf can do your job for years and never needs a meal.",
    },
    // You pull a sled 20 m along level snow. The rope pulls with 100 N, slanted at 60°.
    "97ar40": {
      idea: "along", level: 2,
      typed: [
        { value: 2000, why: "You counted the whole pull. At 60° only half of it points forward. The upward part does no work, because the sled doesn't go up.", mistake: "whole-pull", work: ["100 × 20 = 2,000 J"] },
        { value: 1732, why: "That's the sine, the share that points up. The share along the snow is the cosine.", mistake: "wrong-place", work: ["100 × 0.866 = 86.6 N", "86.6 × 20 = 1,732 J"] },
        { value: 50, why: "That's the forward part of the pull, in newtons. Now multiply it by the 20 m.", mistake: "stopped-early", work: ["100 × ½ = 50 N"] },
        { value: -1905, why: "Your calculator was set to radians. There, 60 means a completely different angle, and its cosine even comes out negative.", mistake: "unit-slip", work: ["cos(60) = −0.9524", "100 × (−0.9524) × 20 = −1,905"] },
      ],
      solution: ["The sled moves along the snow, so only the part of the pull along the snow counts.", "At 60° this share is cos 60° = ½, so 100 × ½ = 50 N points forward.", "50 N over 20 m makes 50 × 20 = 1,000 J. The upward part does no work, because the sled doesn't get any higher."],
      sense: "With a longer rope the angle would be smaller, and more of the same pull would count.",
    },
    // A 1,000 kg car going at 20 m/s brakes to a stop in 40 m.
    "1u7y6i0": {
      idea: "energy-rule", level: 2,
      typed: [
        { value: 10000, why: "The ½ is missing. The speed drops evenly, so while it brakes the car goes only half of 20 m/s on average.", mistake: "last-value", work: ["1,000 × 20² / 40 = 10,000"] },
        { value: 200000, why: "That's the energy the brakes have to take out, in joules. Now divide it by the 40 m.", mistake: "stopped-early", work: ["½ × 1,000 × 20² = 200,000 J"] },
        { value: 250, why: "You didn't square the speed. At twice the speed there's four times as much to take out, not twice.", mistake: "evenly", work: ["½ × 1,000 × 20 / 40 = 250"] },
        { value: 500, why: "You divided the momentum by the distance. Momentum would help if you knew the braking time. For a distance, you need the energy.", mistake: "evenly", work: ["1,000 × 20 / 40 = 500"] },
        { value: 8000000, why: "You multiplied by the distance. But a longer stopping distance has to mean a gentler force.", mistake: "wrong-place", work: ["200,000 × 40 = 8,000,000"] },
      ],
      solution: ["At the start the car has ½ × 1,000 × 20² = 200,000 J, and at the end it has none.", "The brakes have to take out all of it, and what they take out is force times distance.", "Force × 40 m = 200,000 J, so the force is 200,000 / 40 = 5,000 N, against the motion."],
      sense: "That's about half the car's weight, a firm stop but not an emergency. The car loses 5 m/s every second, so it stops after 4 seconds.",
    },
    // A 60 kg student runs up stairs, rising 3 m in 4 s.
    eq9f0s: {
      idea: "power", level: 1,
      typed: [
        { value: 1800, why: "That's the work in joules. Power is how much of it is done each second, so divide by the 4 seconds.", mistake: "power-is-energy", work: ["60 × 10 × 3 = 1,800 J"] },
        { value: 7200, why: "You multiplied by the time. But if the same stairs take longer, that needs less power.", mistake: "wrong-place", work: ["1,800 × 4 = 7,200"] },
        { value: 45, why: "You used the 60 kg as if they were newtons. It takes 10 N to lift each kilogram.", mistake: "unit-slip", work: ["60 × 3 / 4 = 45"] },
        { value: 600, why: "That's the weight in newtons. You still need the height and the time.", mistake: "stopped-early", work: ["60 × 10 = 600 N"] },
      ],
      solution: ["Going up costs m g h = 60 × 10 × 3 = 1,800 J, whether you walk or run.", "It's done in 4 seconds, so that's 1,800 / 4 = 450 J every second.", "Joules per second are watts, so it's 450 W."],
      sense: "A person can keep up about 100 W all day. 450 W is a sprint, and you feel it when you get to the top.",
    },
    // The Moon goes around the Earth in nearly a circle. How much work does the Earth's gravity do on it?
    "1ehxyev": {
      idea: "no-work", level: 2,
      options: [{ mistake: "whole-pull" }, null, { mistake: "one-of-two" }],
      solution: ["Only the part of a force along the motion does work.", "On a circle, the Moon always moves along the edge while the pull points to the center. That's a right angle.", "So no part of the pull is along the motion, and its work is zero at every moment.", "The real orbit isn't a perfect circle. So gravity puts in a little energy on one half and takes it out again on the other. That's why the answer says \"almost\"."],
      sense: "If gravity kept putting energy in, the Moon would keep getting faster. But it has been going around for more than four billion years.",
    },
    // A spring with k = 200 N/m is stretched 0.1 m. How much energy does it hold?
    "108d1pu": {
      idea: "chop", level: 1,
      typed: [
        { value: 2, why: "You used the final force, 20 N, for the whole distance. It started at zero, so on average it was 10 N.", mistake: "last-value", work: ["200 × 0.1 = 20 N", "20 × 0.1 = 2 J"] },
        { value: 20, why: "That's the force at the end, in newtons. The energy is what adds up along the way.", mistake: "stopped-early", work: ["200 × 0.1 = 20 N"] },
        { value: 10, why: "You didn't square the 0.1. It counts twice, once for the distance and once for how strong the force gets.", mistake: "evenly", work: ["½ × 200 × 0.1 = 10"] },
        { value: 400, why: "You squared the 200 too, and the ½ got lost. Only the stretch is squared.", mistake: "wrong-place", work: ["(200 × 0.1)² = 400"] },
      ],
      solution: ["The pull starts at zero and grows evenly. At the end it's k x = 200 × 0.1 = 20 N.", "So on average it's 10 N, over a distance of 0.1 m.", "That makes 10 × 0.1 = 1 J. In one line: ½ k x² = ½ × 200 × 0.01 = 1 J."],
      sense: "One joule lifts a small apple by a meter. A small spring stretched by the width of your hand can just about do that.",
    },
    // The potential energy of each kilogram of a space probe goes from −60 million J to −20 million J.
    a8bcb7: {
      idea: "debt", level: 2,
      options: [{ mistake: "debt-misread" }, null, { mistake: "debt-misread" }],
      solution: ["Zero is very far away. Being below zero means it still owes that much before it's free.", "−20 is closer to zero than −60. So the debt is smaller now, and that means the probe is farther out.", "U = −G M m / r says the same thing. A third of the debt means three times the distance from the center.", "The step up is −20 − (−60) = 40 million J for each kilogram, and something had to pay for it."],
      sense: "Think of a diver who goes from 60 m to 20 m below the surface. The number gets smaller, but the diver has come up.",
    },
    // At escape speed the total energy is zero ... what is v in km/s?
    "1s5tvrv": {
      idea: "debt", level: 2,
      typed: [
        { value: 7.92, why: "The 2 is missing. That's the speed for a circular orbit close to the ground. Getting away for good takes twice the energy.", mistake: "last-value", work: ["√(9.8 × 6,400,000) = 7,920 m/s"] },
        { value: 11200, why: "That's in meters per second. The question asks for km/s.", mistake: "unit-slip", work: ["√125,440,000 = 11,200 m/s"] },
        { value: 125.44, why: "That's v², in millions. You still have to take the square root.", mistake: "stopped-early", work: ["2 × 9.8 × 6.4 = 125.44"] },
        { value: 0.354, why: "You put the radius in as 6,400, in kilometers. The square root of a thousand is about 32, so moving the decimal point afterward can't fix it. The units have to be right before you take the root.", mistake: "unit-slip", work: ["√(2 × 9.8 × 6,400) = 354 m/s"] },
      ],
      solution: ["To get away for good, the total energy has to be zero, so the stone's kinetic energy just pays its debt.", "½ m v² = G M m / R. The mass cancels, and G M / R is g R.", "v² = 2 g R = 2 × 9.8 × 6,400,000 = 125,440,000.", "The square root is 11,200 m/s, which is 11.2 km/s."],
      sense: "That's 33 times the speed of sound, more than any cannon can do. A rocket doesn't need that speed at the ground, because its engine keeps pushing on the way up.",
    },
    // Five stars move under each other's gravity. How many pair terms go into the potential energy?
    u6ozwb: {
      idea: "debt", level: 1,
      typed: [
        { value: 20, why: "You counted every pair from both ends. But there's only one gap between two stars.", mistake: "counted-twice", work: ["5 × 4 = 20"] },
        { value: 5, why: "You used one term for each star. But the energy belongs to the gaps between them.", mistake: "one-of-two", work: ["5 stars, 5 terms"] },
        { value: 25, why: "You let each star pull on itself too, and you counted the pairs twice.", mistake: "counted-twice", work: ["5 × 5 = 25"] },
        { value: 4, why: "Those are the partners of just one star. The others also form pairs with each other.", mistake: "stopped-early", work: ["5 − 1 = 4"] },
      ],
      solution: ["Each of the 5 stars has 4 partners. That makes 5 × 4 = 20.", "But the pair A and B was counted once for A and again for B, so every pair is in there twice.", "That leaves 20 / 2 = 10 pairs, and each one gives a term −G m₁ m₂ / r."],
      sense: "You can list them: AB, AC, AD, AE, BC, BD, BE, CD, CE, DE. That's ten.",
    },
    // A flat disc of rock is 100 km across, far out in space.
    xf8mzw: {
      idea: "sheet", level: 2,
      options: [{ mistake: "one-of-two" }, null, { mistake: "point-rule" }],
      solution: ["At 10 m and at 20 m the rim is 50 km away. From there the disc fills half of your view, just like an endless sheet.", "So the distance doesn't matter. From twice as far, each bit pulls a quarter as hard, but four times as much rock comes into view.", "From 10,000 km the disc is a small patch in the sky, and stepping back doesn't bring any more rock into view.", "There it acts like a point, and with the square of the distance the pull has almost died away."],
      sense: "1 − h/D says the same thing. At 10 m and 20 m it's 1 to within a few parts in ten thousand, and at 10,000 km it's almost nothing.",
    },
    // You hover 3 km above the middle of a flat round disc of rock with a radius of 4 km.
    rhuk8w: {
      idea: "sheet", level: 2,
      typed: [
        { value: 60, why: "60% is h/D, the part that's missing because the disc has an edge. What you feel is the rest.", mistake: "stopped-early", work: ["3 / 5 = 0.6"] },
        { value: 20, why: "You put the radius on top. Above the middle, it's the height you compare with the distance to the rim.", mistake: "wrong-place", work: ["1 − 4/5 = 0.2"] },
        { value: 25, why: "You compared the height with the radius. It has to be the slanted distance to the rim, which is 5 km.", mistake: "wrong-place", work: ["1 − 3/4 = 0.25"] },
        { value: 100, why: "A flat sheet pulls equally hard at any distance only as long as you can't see its edge. From here you can.", mistake: "one-of-two", work: ["No edge, so 100%"] },
      ],
      solution: ["The rim is D = √(3² + 4²) = 5 km away from you.", "Adding up all the rings gives the share 1 − h/D.", "1 − 3/5 = 0.4, so you feel 40% of the pull of an endless sheet."],
      sense: "If you went down to 30 m, it would be over 99%, and at 30 km it would be under 1%.",
    },
    // Imagine the Earth were equally dense all through, and you go down a shaft to halfway to the center.
    vs7psj: {
      idea: "shell", level: 2,
      options: [{ mistake: "point-rule" }, { mistake: "one-of-two" }, null],
      solution: ["The layers that are now above you pull equally in every direction, so together they do nothing.", "What counts is the ball below you. It has half the radius, so it has ½ × ½ × ½ = 1/8 of the mass.", "You're at half the distance from the center, so each kilogram of it pulls 2 × 2 = 4 times as hard.", "4 × 1/8 = 1/2, so gravity there is half as strong as at the surface."],
      sense: "At the center itself it has to be zero, because there's as much rock on every side. So on the way down it has to get weaker, not stronger.",
    },
  },
};
