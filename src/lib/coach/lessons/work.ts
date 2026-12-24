import { area, fromCases, moving, solve, type Case } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, num as short, PEOPLE, round } from "../write";

/** Thousands are written to the last whole number, so that a learner with a calculator finds the same: 1,067 and not 1,070. */
const num = (x: number, digits = 3) => { const size = Math.abs(x); return short(x, size >= 1000 && size < 1e6 ? Math.max(digits, Math.floor(Math.log10(size)) + 1) : digits); };

const mistakes: Mistake[] = [
  {
    id: "effort-is-work", habit: "everyday", name: "Effort means work",
    thinking: "Holding, waiting and straining all make you tired, and the longer it lasts, the more tired you are. In daily life that is what work means. So the time, or the effort, went into the answer.",
    why: [
      "Hang a heavy bag on a hook and come back next year. The bag has gained nothing, and the hook has paid nothing. If time alone gave energy, the bag would be full of it by now.",
      "Your arm is another matter. To hold still, its fibers twitch hundreds of times a minute, and each twitch is a little work inside your arm. That is what you feel. The bag gets none of it.",
    ],
    fix: "Ask what the thing itself has gained: has it moved along the force? No distance along the force, no work.",
    always: "No distance along the force, no work, however tired you are.",
  },
  {
    id: "whole-pull", habit: "direction", name: "Counted a part that does nothing",
    thinking: "The number for the force, or for the distance, stands there in the question, so it went in as a whole. Nothing says that only a share of it lies in the direction that counts.",
    why: [
      "Pull a sled with a rope that goes straight up. You can pull with 100 N, and the sled does not move forward at all. With a level rope all of the 100 N count. With a slanted one it must be something in between.",
      "The same with a long ramp. Push a wheelchair up 1 m by a ramp of 12 m, and gravity asks only for the 1 m. If it asked for the 12, ramps would be of no use to anybody.",
    ],
    fix: "Draw the force and the step as two arrows. Count only the part of the one that lies along the other.",
    always: "How much of the force lies along the way? Only that counts.",
  },
  {
    id: "wrong-place", habit: "sums", name: "Put a number in the wrong place",
    thinking: "You had the right numbers and the right idea. Then one of them landed in the wrong place: multiplied instead of divided, a sine where the cosine belongs, or a fraction turned over.",
    why: [
      "An extreme case shows it. If the braking distance were zero, the force would have to be enormous. So the distance stands below. Multiply by it, and a wall would stop a car more gently than a long road.",
      "The same with a slanted rope. Let it lie flat, and all of the pull must count. The cosine of 0° is 1, and the sine is 0. So here it is the cosine.",
    ],
    fix: "Make one number huge, or zero, and ask what must happen. Then see whether your formula does it.",
    always: "Test the formula with a huge number and with zero.",
  },
  {
    id: "lost-minus", habit: "direction", name: "Lost a minus sign",
    thinking: "It slipped by which way this one counts. That happens quickly, because in the text a friction of 20 N looks just like a push of 20 N, and a climb looks like a fall. The numbers do not say by themselves whether they pay in or take out.",
    why: [
      "Slide a book over the table. The friction pushes back while the book goes forward, and the book gets slower. If friction put energy in, the book would get faster and faster, and rough roads would be the best ones.",
      "It is the same with climbing. A ball going up gets slower, because gravity pulls against the motion. On the way down it gives the same amount back. One of the two has to be a minus.",
    ],
    fix: "For each force ask: does it point along the motion or against it? Along puts energy in, and against takes it out.",
    always: "Along the motion is plus, against it is minus.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted one of two things",
    thinking: "One force, one energy or one change stands out, and you followed it to the end. The other one is quieter and slipped by: the friction, the weight, the speed it had already, a direction, an edge that comes into view, or a mass that shrinks along with the distance.",
    why: [
      "Lift a box at a steady speed. You do 100 J of work on it, and it does not get any faster. That is only possible because gravity takes out 100 J at the same time.",
      "It is like a bank account. Whoever looks only at the wages thinks the money must grow every month. The rent goes out from the same account.",
    ],
    fix: "Make a list before you calculate: every force, every energy, everything that changes. Tick each one off.",
    always: "List every force and every energy first. Then add.",
  },
  {
    id: "evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as fast, twice as much. Twice the stretch, twice as much. That is right for many things, and nothing in the question warns you that there is a square or a cube in the rule.",
    why: [
      "Drop a stone from 1 m and from 2 m. Twice the height gives twice the energy, but not twice the speed. Time it: from 4 m it falls about 0.9 seconds, only twice as long as from 1 m. So after four times the height it is twice as fast.",
      "With a spring it is the same. The second centimeter pulls harder than the first, so it costs more. Stretch it twice as far, and you pull over twice the distance, with twice the force on average. That is four times the work.",
    ],
    fix: "Find the power in the rule: a square for speed and stretch, a cube for the power against the air. Then take the factor to that power.",
    always: "Speed and stretch go in squared. Double them, and it is four times.",
  },
  {
    id: "last-value", habit: "change", name: "Took the last value for the whole way",
    thinking: "The value at the end is the one you know, so it went in for the whole way. Or a ½ was dropped, because it looks like a small detail. But on the way there the value was another one, or it was changing all the time.",
    why: [
      "Fill a jar that gets a coin more each day: 1, 2, 3, up to 10. In the end there are 55 coins in it, not 10 × 10. The last day was the best one, and all the others brought less.",
      "Pull a spring slowly, and feel it. At first it is easy, and only at the end is it as hard as the last number says. So on average it is half of that, if the force grows evenly from zero. That is where the ½ comes from.",
    ],
    fix: "Ask whether the force stays the same all the way. If it grows evenly, use the average of the first and the last value.",
    always: "Does it change on the way? Then use the average, not the end.",
  },
  {
    id: "power-is-energy", habit: "names", name: "Mixed up power and energy",
    thinking: "Watts and joules both turn up when something runs on energy, and the bill speaks of kilowatts and hours. So it is easy to divide where one should multiply, or to give one for the other.",
    why: [
      "Think of driving. 100 km/h says how fast you go, and not how far. After one second you have come 28 m, after three hours 300 km. Watts are like the speed, and joules are like the way that comes together.",
      "A flash of a camera has a power of thousands of watts, more than your oven. But it lasts a thousandth of a second, and all its energy would not warm a sip of tea by one degree.",
    ],
    fix: "Watts are joules in each second. Energy is power times time. Power is energy divided by time.",
    always: "Watts say how fast, joules say how much.",
  },
  {
    id: "near-ground-rule", habit: "limits", name: "Used m g h far from the ground",
    thinking: "Weight times height has worked for every stone, every ladder and every hill. It does not say in the formula that it was made for places close to the ground.",
    why: [
      "In m g h the pull is the same at every height. At twice the distance from the center it is only a quarter. So each further meter costs less, and m g h counts them all at the full price.",
      "With m g h no stone could ever leave the Earth, however fast it was thrown, for the bill would go on growing for ever. But the Voyager probes are far beyond the planets. The true bill comes to an end.",
    ],
    fix: "Compare the height with the 6,400 km of the Earth's radius. A few kilometers: m g h. Much more: −G M m / r.",
    always: "Is the height small next to 6,400 km? Only then m g h.",
  },
  {
    id: "from-the-ground", habit: "viewpoint", name: "Measured from the ground, not from the center",
    thinking: "Heights are measured from the ground, and that is where we stand. So the height, or the depth of a shaft, seems to be the distance that the formula wants.",
    why: [
      "On the ground your height is zero. If gravity went by the height, 1/r² would make it endless there. It is an ordinary 9.8, because the distance that counts is the one to the center, one Earth radius.",
      "At a height of one Earth radius you are two radii from the center. So the pull is a quarter, and not the same as below. And three quarters of the way down a shaft you are a quarter of the radius away from the center.",
    ],
    fix: "Add the radius of the planet to every height, and take every depth away from it. Write r = R + h before anything else.",
    always: "The r in the formula starts at the center.",
  },
  {
    id: "point-rule", habit: "limits", name: "Put 1/r² everywhere",
    thinking: "Gravity gets weaker with the square of the distance. That is one of the first things one learns about it, and it is true for planets. So it went in here as well.",
    why: [
      "It is the rule for a point, or for a ball seen from outside. Step back from an endless sheet, and more of the sheet comes into your view. That makes up exactly for the distance, and the pull stays as it is.",
      "Inside a ball it would make the pull endless at the center. But at the center of the Earth you would float, because the rock pulls equally in all directions. And the energy goes with 1/r, not with 1/r², because it is the force added up along the way.",
    ],
    fix: "First ask what is doing the pulling and where you are: outside a ball, in front of a sheet, or inside. And ask whether it is the force or the energy.",
    always: "1/r² is the force of a point or ball, seen from outside.",
  },
  {
    id: "counted-twice", habit: "adding", name: "Counted something twice",
    thinking: "Each body has partners, and each partner pulls. So you went from body to body and counted everything that each one takes part in. Along the way some things came up a second time.",
    why: [
      "Four friends meet, and everybody shakes hands with everybody. Each of them shakes 3 hands. But there are not 12 handshakes in the room, only 6, for each one belongs to two people.",
      "A spring between two carts holds its energy once, not once for each cart. It is the same with the pull between two stars. There is one gap between them, and so one stored energy.",
    ],
    fix: "Write down the pairs one by one: 1 with 2, 1 with 3, 2 with 3. Or count from each body and halve the result.",
    always: "One gap, one term. Count handshakes, not hands.",
  },
  {
    id: "heavier-is-different", habit: "everyday", name: "Heavy things need another speed",
    thinking: "Heavy things hit harder and are harder to throw. So it seems that they must also fall faster, or need more speed to climb as high or to get away.",
    why: [
      "Drop a coin and a full bottle side by side onto a cushion. They land together. The bottle gets more energy from the fall, but it also needs more for the same speed, by the same factor.",
      "In ½ m v² = m g h the mass stands on both sides, and so it does in the escape from a planet. Think of a rocket as a thousand pebbles that fly side by side. Why should they need another speed because they are bolted together?",
    ],
    fix: "Write the energies on both sides before you use the mass. If the m stands in every term, cross it out.",
    always: "If every term has the m, the speed does not know the mass.",
  },
  {
    id: "debt-misread", habit: "viewpoint", name: "Misread the numbers below zero",
    thinking: "20 is less than 60, and energy sounds like a stuff of which there is more or less. So a minus in front of it is confusing, or it seems to be a mistake.",
    why: [
      "Think of money. Whoever owes 60 dollars is worse off than somebody who owes 20. From −60 to −20 is a step up, and it took 40 dollars to get there.",
      "Where the zero lies is our choice, as with the floors of a building. The second floor below the street is number −2, and nobody finds that impossible. For gravity we put the zero very far away, so everything nearer is below it.",
    ],
    fix: "Draw an upright line with zero at the top. Mark both numbers on it, and see which one is higher.",
    always: "Closer to zero is higher up and farther out.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and it is needed on the way. It took some work to get there, so it feels like the end.",
    why: [
      "A unit gives it away. 200,000 joules is what a car has to lose, but a braking force is in newtons. And v² = 98 is no speed: a stone that falls from a balcony is not as fast as a racing car.",
      "Often only one short step is missing: a division, a root, or the times 4 at the end. The hard part is done already, and it would be a pity to lose the answer there.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again and compare.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "unit-slip", habit: "units", name: "Let the units slip",
    thinking: "The numbers stood there ready to be used, and they went in as they were: kilograms for a weight, centimeters, minutes or kilometers. On paper 60 kg and 60 N look the same.",
    why: [
      "One joule is one newton over one meter. A kilogram is not a newton: near the ground each one is pulled with 9.8 N. Forget that, and lifting yourself up a flight of stairs would take no more than lifting a cat.",
      "With squares it gets worse. 10 cm is 0.1 m, and squared that is 0.01. Leave it at 10, and the square is 100, which is ten thousand times too much.",
    ],
    fix: "Turn everything into kilograms, meters, seconds and newtons before the first line. Turn the result into the wanted unit in the last.",
    always: "Meters, kilograms, seconds and newtons first. Only then calculate.",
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
    id: "along", name: "Work: only the part along the way",
    spot: "A force acts while something moves, and the question asks how much work it does. The force may be slanted, or point against the motion.",
    teach: [
      "Think of paying a taxi. The meter does not care how long you sit there or how hard the driver grips the wheel. It counts how far the car gets. Work is such a meter, but it wants two things at once: how hard you push, and how far the thing goes in the direction of your push. Double either one, and the price doubles. So multiply: W = F d.",
      "What if the push is at a slant? Shine a lamp from straight above and look at the shadow of the arrow on the ground. A rope that rises 3 m for every 4 m forward is 5 m long. Its shadow is 4 of the 5. So of a pull of 50 N along this rope, 40 N go forward. The other direction gives nothing. That share is what the cosine stands for: W = F d cos θ.",
      "And there is a sign. A force that points along the motion pays in. One that points against it takes out, and its work is negative. Straight across, the share is zero, and nothing changes hands. With two arrows given by their parts it goes even faster: part along x times step along x, plus the same for y.",
    ],
    see: {
      demo: { plot: "turnaxes" },
      guess: "You know this graph from the lesson on arrows. Take the arrow as your pull, read the meters as newtons, and set its part north to 0. Now it is a pull of 4 N straight east. The first number, x′, is how much of it lies along a way that is turned by the angle. Read it off at 0°. What will be left at 60°, at 90° and at 120°?",
      saw: "At 0° it is all of the 4 N. At 60° x′ is 2.00, just half, though the way has turned by two thirds of a right angle. At 90° nothing is left. At 120° it is −2.00: such a pull holds back, and its work is negative. The curve is the pull times cos θ.",
    },
    plan: [
      "Which force is asked about? And what is the step, how far and in which direction?",
      "Draw both arrows from one point. What share of the force lies along the step?",
      "Multiply: force × share × distance.",
      "Give it a sign: plus along the motion, minus against it.",
      "If several forces act, do this for each one and add at the end.",
    ],
    say: {
      ask: "You pull a suitcase on wheels by its slanted handle. Why does not all of your pull count as work?",
      points: ["The suitcase moves along the floor only", "Your slanted pull is a pull forward and a pull upward together", "The part upward makes the case lighter on its wheels but moves nothing up", "Only the part forward, F cos θ, goes over a distance"],
      model: "The case moves forward and not upward. My slanted pull is the same as two pulls together, one straight forward and one straight up. The one straight up takes a bit of the weight off the wheels, but nothing goes up, so it hands over no energy. The forward one goes along the whole way. So only that share, the cosine of the angle, counts.",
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
            `${who} pushes ${thing} of ${num(m)} kg along level ground with a steady ${F} N, straight forward. In ${t} seconds it goes ${d} m. How much work does ${who} do on it?`,
            ["J", "Which two of these numbers make work: the mass, the force, the distance, the time?"],
            [F * d, `The push of ${F} N goes along the whole way of ${d} m: ${F} × ${d} = ${num(F * d)} J.`],
            [
              [F * t, "You multiplied by the time. Work goes with the distance, not with how long it lasts.", "effort-is-work", `${F} × ${t} = ${num(F * t)}`],
              [m * g * d, "You used the weight. It points straight down, across the motion, so it does no work here.", "whole-pull", `${num(m)} × 9.8 × ${d} = ${num(m * g * d)}`],
              [F / d, "You divided. But twice the distance must cost twice as much.", "wrong-place", `${F} / ${d} = ${num(F / d)}`],
            ],
            ["Work is the force times the distance along the force.", `The push points forward, and so does the motion. So all of it counts: ${F} × ${d} = ${num(F * d)} J.`],
            `It would be the same in half the time. The mass and the ${t} seconds are not needed for this.`,
            () => walked(F, 0, d, 0),
          );
        }
        const [thing, m, hs] = r.pick([["a bag of potatoes", r.pick([5, 10]), [0.8, 1, 1.2, 1.5]], ["a small child", r.pick([12, 15, 18]), [0.8, 1, 1.2, 1.5]], ["a box of tiles", r.pick([20, 25]), [0.8, 1, 1.2]], ["a suitcase", r.pick([14, 18, 22]), [0.8, 1.2, 1.5, 1.8]], ["a bucket of water", r.pick([8, 10, 12]), [2, 2.5, 3, 4, 5, 6]], ["a tool bag", r.pick([6, 9, 15]), [2.5, 3, 4, 5, 8]]] as const), h = r.pick(hs), W = m * g * h;
        return typed(
          `${who} lifts ${thing} of ${m} kg ${h >= 2 ? "on a rope, " : ""}slowly and steadily, straight up by ${num(h)} m. How much work does ${who} do on it?`,
          ["J", "How many newtons does it take to lift it?"],
          [W, `It takes a force as large as the weight, ${m} × 9.8 = ${num(m * g)} N, and that over ${num(h)} m: ${num(W)} J.`],
          [
            [m * h, "You used the kilograms as a force. Each kilogram has to be lifted with 9.8 N.", "unit-slip", `${m} × ${num(h)} = ${num(m * h)}`],
            [m * g, "That is the force, in newtons. The distance has not come in yet.", "stopped-early", `${m} × 9.8 = ${num(m * g)} N`],
            [(m * g) / h, "You divided by the height. To lift it higher must cost more.", "wrong-place", `${num(m * g)} / ${num(h)} = ${num((m * g) / h)}`],
          ],
          [`To lift it steadily takes a force as large as its weight: ${m} × 9.8 = ${num(m * g)} N.`, `It moves ${num(h)} m along this force: ${num(m * g)} × ${num(h)} = ${num(W)} J.`],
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
            `${who} pulls ${thing}. The ${tie} pulls with ${F} N ${sixty ? `at an angle of 60° to the way it moves` : water ? `and slants ${b} m to the side for every ${a} m forward` : `and rises ${b} cm for every ${a} cm forward`}. How much work does ${who} do over ${d} m?`,
            ["J", sixty ? "The cosine of 60° is ½. What share of the pull points along the way?" : `How long is a ${tie} that goes ${a} forward and ${b} ${water ? "to the side" : "up"}? What share of that is forward?`],
            [along * d, `Along the way there are ${sixty ? `½ × ${F}` : `${F} × ${a}/${c}`} = ${num(along)} N, and ${num(along)} × ${d} = ${num(along * d)} J.`],
            [
              [F * d, "You counted the whole pull. A part of it points across the way and does nothing.", "whole-pull", `${F} × ${d} = ${num(F * d)} J`],
              [up * d, `That is the part that points ${water ? "to the side" : "up"}. The part along the way is the other one.`, "wrong-place", `${sixty ? `${F} × 0.866` : `${F} × ${b}/${c}`} = ${num(up, 4)} N`, `${num(up, 4)} × ${d} = ${num(up * d)}`],
              [along, "That is the part of the force along the way, in newtons. Now multiply by the distance.", "stopped-early", `${num(along)} N`],
              ...(sixty ? [] : [[(F * a * d) / (a + b), `You divided by ${a} + ${b}. But the slanted line is only ${c} long, by Pythagoras.`, "wrong-place", `${F} × ${a}/${a + b} × ${d} = ${num((F * a * d) / (a + b))}`] as Wrong]),
            ],
            [sixty ? "At 60° the share along the way is cos 60° = ½." : `A line that goes ${a} forward and ${b} ${water ? "to the side" : "up"} is √(${a}² + ${b}²) = ${c} long. So ${a}/${c} of the pull points along the way.`, `Along the way: ${sixty ? `½ × ${F}` : `${F} × ${a}/${c}`} = ${num(along)} N.`, `Work: ${num(along)} × ${d} = ${num(along * d)} J.`],
            `It is less than ${num(F * d)} J, which a pull straight along the way would give.`,
            () => walked(along, up, d, 0),
          );
        }
        const down = r.chance(0.5), [thing, F, ds] = down ? r.pick([["a crate", 150, [0.8, 1, 1.5]], ["a full bucket", 90, [1, 2, 3]], ["a stack of plates", 60, [0.5, 0.8, 1.2]], ["a sleeping child", 140, [0.5, 0.6, 0.9]]] as const) : r.pick([["a wooden box", 25, [2, 3, 4, 5]], ["a wooden tray", 6, [2, 3, 4]], ["a heavy book", 4, [1.5, 2, 3]], ["a loaded sled", 30, [4, 6, 8, 10]]] as const), d = r.pick(ds), W = -F * d;
        return typed(
          down ? `${who} lowers ${thing} gently by ${num(d)} m, at a steady speed. It weighs ${F} N. How much work does ${who} do on it? Give it with its sign.` : `${capital(thing)} slides ${num(d)} m over the floor until it stops. The friction is a steady ${F} N. How much work does the friction do on it? Give it with its sign.`,
          ["J", "Does this force point along the motion or against it?"],
          [W, down ? `The push of the hands points up, and the thing goes down. So the work is ${F} × ${num(d)} with a minus.` : `The friction points straight back, against the motion: ${F} × ${num(d)} with a minus.`],
          [
            [-W, down ? "The hands push up while it goes down. They do not put energy in, they take it out." : "Friction points against the motion. It takes energy out, or the thing would get faster.", "lost-minus", `${F} × ${num(d)} = ${num(-W)} J`],
            [0, down ? "It does move, and the hands push on it all the way. So energy does change hands." : "It does move, and the friction acts along the whole way.", down ? "effort-is-work" : "lost-minus", down ? "Lowering is no effort, so no work." : "Friction gives nothing, so 0 J."],
            [-F, "That is the force with a minus. The distance is missing.", "stopped-early", `−${F}`],
          ],
          [down ? `At a steady speed the hands push up as hard as the weight pulls down: ${F} N.` : `The friction of ${F} N points back, while it goes forward.`, "Force and motion point in opposite directions. The cosine of 180° is −1.", `W = −${F} × ${num(d)} = ${num(W)} J.`],
          down ? "These joules end as heat in the muscles. Gravity puts in the same amount, so the speed stays as it is." : "This is what stops it. The energy ends as heat in the floor and in the thing.",
          () => (down ? walked(0, F, 0, -d) : walked(-F, 0, d, 0)),
        );
      }
      if (r.chance(0.3)) {
        const steep = [[1, 4], [1, 5], [1.2, 6], [1.5, 5], [2, 8], [0.6, 3]] as const, [thing, m, f, ramps] = r.pick([["a crate", r.pick([30, 40, 50]), r.pick([40, 50, 60]), steep], ["a wheelchair with its rider", r.pick([80, 90, 100]), r.pick([15, 20, 25]), [[0.5, 6], [0.75, 9], [1, 12], [0.4, 5]]], ["a loaded cart", r.pick([40, 50, 60]), r.pick([20, 30]), steep], ["a barrel", r.pick([50, 70]), r.pick([10, 15]), steep]] as const);
        const [h, L] = r.pick(ramps as readonly (readonly [number, number])[]), lift = m * g * h, rub = f * L;
        return typed(
          `${who} pushes ${thing} of ${m} kg steadily up a ramp. The ramp is ${num(L)} m long and rises ${num(h)} m. Friction holds back with ${f} N. How much work does ${who} do in all?`,
          ["J", "Two things have to be paid: the height, and the friction along the ramp. Which distance belongs to which?"],
          [lift + rub, `The height costs ${m} × 9.8 × ${num(h)} = ${num(lift)} J, and the friction ${f} × ${num(L)} = ${num(rub)} J. Together ${num(lift + rub)} J.`],
          [
            [m * g * L + rub, "You counted the whole length of the ramp for the weight. Gravity pulls straight down, so it asks only for the height.", "whole-pull", `${m} × 9.8 × ${num(L)} = ${num(m * g * L)}`, `${num(m * g * L)} + ${num(rub)} = ${num(m * g * L + rub)}`],
            [lift, "That is what the height costs. The friction has to be paid on top.", "one-of-two", `${m} × 9.8 × ${num(h)} = ${num(lift)} J`],
            [lift - rub, `You took the friction away. It does negative work on the thing, and ${who} has to make up for that.`, "lost-minus", `${num(lift)} − ${num(rub)} = ${num(lift - rub)}`],
          ].filter((w) => (w[0] as number) > 0) as Wrong[],
          ["The speed is steady, so all the works together make zero. The push pays for whatever the others take out.", `Gravity: only the height counts, for it pulls straight down. ${m} × 9.8 × ${num(h)} = ${num(lift)} J.`, `Friction: it points back along the ramp, all the way. ${f} × ${num(L)} = ${num(rub)} J.`, `Together ${num(lift)} + ${num(rub)} = ${num(lift + rub)} J.`],
          `The push needed is ${num((lift + rub) / L)} N along the ramp, much less than the ${num(m * g)} N for lifting. Less force, more way: that is what ramps are for.`,
          // Another way: find the push from the forces along the slope, and let it act over the length.
          () => { const slope = Math.asin(h / L), push = solve((p) => p - m * g * Math.sin(slope) - f, 0, 5000); return walked(push * Math.cos(slope), push * Math.sin(slope), L * Math.cos(slope), h); },
        );
      }
      const fx = r.not(-12, 12, [-1, 0, 1]), fy = r.not(-12, 12, [-1, 0, 1]), x = r.not(-8, 8, [-1, 0, 1]), y = r.not(-8, 8, [-1, 0, 1]), W = fx * x + fy * y, size = Math.hypot(fx, fy) * Math.hypot(x, y);
      if (Math.abs(W) < 0.15 * size || Math.abs(W) > 0.93 * size) return null;
      const [thing, force] = r.pick([["A drone", "The wind pushes on it"], ["A puck", "A magnet pulls on it"], ["A swimmer", "The current pushes"], ["A kite", "The wind pushes on it"]] as const), where = (n: number, plus: string, minus: string, unit: string) => `${Math.abs(n)} ${unit} to the ${n > 0 ? plus : minus}`, times = (p: number, q: number) => `${num(p)} × ${q < 0 ? `(${num(q)})` : q}`;
      return typed(
        `${thing} moves in a straight line ${where(x, "east", "west", "m")} and ${where(y, "north", "south", "m")}. ${force} the whole time with a force of ${where(fx, "east", "west", "N")} and ${where(fy, "north", "south", "N")}. How much work does this force do, with its sign?`,
        ["J", "Count each direction by itself: part of the force times part of the step. East and north are plus."],
        [W, `East and west: ${times(fx, x)} = ${num(fx * x)}. North and south: ${times(fy, y)} = ${num(fy * y)}. Together ${num(W)} J.`],
        [
          [size, "You multiplied the two whole lengths. The two arrows do not point the same way, so only a share counts.", "whole-pull", `√(${fx * fx} + ${fy * fy}) × √(${x * x} + ${y * y}) = ${num(size)}`],
          [Math.abs(fx * x) + Math.abs(fy * y), "You left out the signs. Where force and step point opposite ways, energy is taken out.", "lost-minus", `${Math.abs(fx * x)} + ${Math.abs(fy * y)} = ${Math.abs(fx * x) + Math.abs(fy * y)}`],
          [fx * x, "That is only the part along east and west. North and south count as well.", "one-of-two", `${times(fx, x)} = ${num(fx * x)}`],
          [fx * y + fy * x, "You paired them crosswise. A push to the east does nothing for a step to the north.", "wrong-place", `${times(fx, y)} = ${num(fx * y)} and ${times(fy, x)} = ${num(fy * x)}`, `Together ${num(fx * y + fy * x)}`],
        ],
        [`Take east and north as plus. The force is (${num(fx)}, ${num(fy)}) N, and the step is (${num(x)}, ${num(y)}) m.`, `Each direction by itself: ${times(fx, x)} = ${num(fx * x)} J, and ${times(fy, y)} = ${num(fy * y)} J.`, `Add them: ${num(W)} J.`],
        W > 0 ? "It is above zero, so on the whole this force helps the motion along." : "It is below zero, so on the whole this force holds the motion back.",
        // Another way: the two lengths and the angle between the arrows.
        () => size * Math.cos(Math.atan2(fy, fx) - Math.atan2(y, x)),
      );
    },
  },
  {
    id: "no-work", name: "Who pays in, who takes out, who does nothing", concept: true,
    spot: "Somebody holds, carries or lowers something, or a thing goes around in a circle, and the question is whether a force does work at all, with which sign, or where the energy goes.",
    teach: [
      "Imagine that every force has a hand in the till of a moving thing. There are only three things that this hand can do. It can put money in, take money out, or lie still. Which one it is depends only on where the force points, compared with the motion.",
      "Along the motion: it pays in. You push a swing at the right moment. Against the motion: it takes out. A goalkeeper stops a ball, and the hands move back a little under the push. Straight across: it lies still. The floor carries a rolling ball all the way across the room and gives it nothing.",
      "If the thing does not move at all, nobody pays, however large the force is. Your arm still burns food, because inside it thousands of fibers keep twitching. That is a bill of your body and not of the box.",
      "In the end only the sum counts. You lift a bag at a steady speed and pay in 100 J, while gravity takes out 100 J. The speed stays as it was. All your joules went through the bag and into the store that we call m g h.",
    ],
    see: {
      demo: { module: "circular", params: { speed: 6, radius: 2, mass: 0.5 }, sliders: ["speed", "radius"] },
      guess: "The string pulls on this ball with 9 N all the time. After a few laps, will the ball be faster, slower, or as fast as before? Guess, then run it and watch the arrow of the velocity: does it get longer? Then make the string shorter, so that it pulls harder.",
      saw: "The arrow turns and turns, but it never gets longer. The ball keeps its 6 m/s, lap after lap. At half the length the pull is 18 N, twice as hard, and still the speed does not change. The pull always points across the motion. It turns the ball and gives it nothing.",
    },
    plan: [
      "Name the one force and the one thing that the question is about.",
      "Does the thing move? If not, this force does no work on it.",
      "Along the motion: energy goes in. Against: it comes out. Straight across: nothing.",
      "Add up all the forces. Only the total changes the speed.",
      "If energy went in and the speed did not change, look for where it is kept, or who took it out.",
    ],
    say: {
      ask: "A friend carries a heavy backpack across a flat schoolyard and says: \"I have done a lot of work on it.\" Is that so?",
      points: ["The shoulders push straight up", "The backpack moves straight forward", "A force across the motion does no work", "The effort is real, but its energy ends as heat in the muscles"],
      model: "Not on the backpack. The shoulders push up, and it moves forward, so the push lies straight across the motion and gives it nothing. It arrives as high and as fast as it was. The effort is real all the same. The muscles have to twitch all the time to hold the load, and that uses food. But that energy stays in the body and ends as heat.",
    },
    step: "When work is below zero",
    make: fromCases({
      1: [
        (r) => {
          const who = r.pick(PEOPLE), [thing, time, place] = r.pick([["a 15 kg suitcase", "ten minutes", "waiting for a bus"], ["a sleeping child", "half an hour", "standing at a window"], ["a heavy shelf board", "five minutes", "while a friend looks for the screws"], ["a full bucket", "three minutes", "waiting at a locked door"]] as const);
          return situation(
            `${who} holds ${thing} quite still for ${time}, ${place}. How much work does ${who} do on it?`,
            ["None", "It does not move, so no distance goes with the force. It has no more energy at the end than at the start."],
            [["Its weight times the time", "Time is not part of it. A hook could hold it for a year without paying anything.", "effort-is-work"], ["Its weight times its height above the ground", "That much it took to lift it. Holding it there costs nothing more.", "effort-is-work"]],
            ["Work is force times the distance along the force.", "The force is there, but the distance is zero. So the work is zero."],
            `${who} gets tired all the same, because the fibers of a muscle must twitch all the time to hold still.`,
            "Compare it before and after: it is as high as before, as fast as before and as warm as before. Nothing has been handed over.",
          );
        },
        (r) => {
          const [who, thing, place] = r.pick([["A waiter", "a tray full of glasses", "across a level dining room"], ["A traveler", "a suitcase", "along a level platform"], ["A mover", "a box of books", "down a long level hall"], ["A student", "a pile of folders", "along a level corridor"]] as const);
          return situation(
            `${who} carries ${thing} ${place} at a steady speed. How much work does the force that holds it up do?`,
            ["None, for the motion is level", "The force points up, straight across the motion. Such a force hands over no energy."],
            [["Its weight times the way across", "The weight and the way are both there, but they stand at a right angle. Only a force along the way counts.", "whole-pull"], ["Its weight times the time it takes", "Work goes with the distance along the force, not with the time.", "effort-is-work"]],
            ["The holding force points straight up.", "The motion is level. So nothing of the force lies along it, and its work is zero."],
            "On an old cart with good wheels the same thing would roll across almost by itself.",
            "It arrives at the same height and with the same speed. So it has no more energy than before, and nobody has given it any.",
          );
        },
        (r) => {
          const [story, one, two, three] = r.pick([["A box slides over a rough floor and gets slower", "the friction", "the push of the floor upward", "the weight"], ["A cyclist rolls along a level road without pedaling and gets slower", "the push of the air", "the push of the road upward", "the weight"], ["A puck slides over rough ice and comes to rest", "the friction", "the push of the ice upward", "the weight"]] as const);
          return situation(
            `${story}. Which force takes the energy out?`,
            [capital(one), "It points against the motion, so its work is negative."],
            [[`${capital(three)}`, "The weight points down, and the motion is level. It lies straight across and does nothing.", "whole-pull"], [`${capital(two)}`, "This one is at a right angle to the motion. It carries, but it neither gives nor takes.", "whole-pull"], ["None, because taking energy out is not possible for a force", "It is. A force against the motion does negative work, and that is just this.", "lost-minus"]],
            ["Go through the forces and compare each one with the motion.", `${capital(three)} and ${two} are straight across. ${capital(one)} points back. So only this one does work, and it is negative.`],
            "The energy is not lost. It warms the surfaces and the air a little.",
            "Take that one force away in your mind, and it would go on for ever. So it must be the one that takes the energy.",
          );
        },
        (r) => {
          const [ball, way] = r.pick([["A bowling ball", "along a level lane"], ["A marble", "over a level glass table"], ["A train car", "along a level track"], ["A billiard ball", "over a level table"]] as const);
          return situation(
            `${ball} rolls ${way}. Gravity pulls on it all the time. How much work does gravity do?`,
            ["None, for it pulls straight down", "The motion is level, so nothing of the pull lies along it. The height does not change, so neither does the store m g h."],
            [["Its weight times the way it rolls", "Only the part of the force along the way counts, and here that is zero.", "whole-pull"], ["Its weight times the time, since it pulls all the time", "Pulling is not enough. Something has to move along the pull.", "effort-is-work"]],
            ["Work needs a distance along the force.", "The force points down, the motion is level. So the share is zero."],
            "Let the track go downhill, and gravity begins to pay in at once.",
            "If gravity did work here, the ball would get faster on a level lane all by itself.",
          );
        },
      ],
      2: [
        (r) => {
          const [who, thing] = r.pick([["A crane", "a steel beam"], ["A mover", "a piano on a rope"], ["You", "a heavy box from a shelf"], ["A firefighter", "a hose from a window"]] as const), own = who === "You" ? "Your" : "Its", it = who === "You" ? "your" : "the holding";
          return situation(
            `${who} ${who === "You" ? "lower" : "lowers"} ${thing} slowly, at a steady speed. What kind of work does the ${who === "You" ? "push of your hands" : "holding force"} do on it?`,
            ["Negative work: it takes out the energy that gravity puts in", `${own === "Your" ? "Your push" : "The holding force"} points up, and the motion is downward. So energy comes out.`],
            [["Positive work, because a force and a distance are both there", "Both are there, but they point in opposite directions. Then the sign is a minus.", "lost-minus"], ["None, because going down needs no force", `Without ${it} force it would drop faster and faster. The force is there, and it acts along the whole way.`, "effort-is-work"]],
            ["Gravity points along the motion and pays in, m g h.", "The speed stays the same, so nothing is left over in the end.", "So the holding force takes out just as much. It points up while the thing goes down, and its work is negative."],
            "The energy ends as heat, in the brakes of a crane or in the muscles of an arm. Some cranes turn it back into electricity.",
            "Compare the start and the end: it is lower and no faster. It has lost m g h, and only the holding force can have taken it.",
          );
        },
        (r) => {
          const [thing, force] = r.pick([["A stone is whirled around on a string at a steady speed, on smooth level ice", "the pull of the string"], ["A little car on a carousel goes around at a steady speed", "the pull of its arm"], ["A satellite goes around the Earth in a perfect circle", "the Earth's gravity"], ["A proton goes around in a circle in a magnetic field", "the magnetic push"]] as const);
          return situation(
            `${thing}. What keeps it on its circle is ${force}, and it acts all the time. Why does the speed not change?`,
            ["The force always points straight across the motion, so it does no work", "It bends the path. For a gain in speed, a part of it would have to lie along the motion."],
            [["Because a force outward cancels it", "Seen from outside there is no such force. If the pull were cancelled, the path would be a straight line.", "one-of-two"], ["Because it does positive work on one half of the circle and negative work on the other", "On both halves it points to the center, straight across the motion. It is zero at every single moment.", "lost-minus"]],
            ["On a circle the motion is always along the edge, and the pull goes to the center. That is a right angle.", "So at every moment the part of the force along the motion is zero.", "No work, no change of ½ m v², and the speed stays."],
            "That is why such a motion can go on without an engine or a battery.",
            "Draw the velocity arrow and add a tiny piece at a right angle to its tip. It turns, and by Pythagoras its length hardly changes at all.",
          );
        },
        (r) => {
          const W = r.pick([40, 60, 80, 120, 200]), h = r.pick([2, 3, 5]);
          return situation(
            `A crane lifts a load of ${W} N by ${h} m at a steady speed. It does ${W * h} J of work on the load. Yet the load is no faster at the end. Where is the energy?`,
            [`In its height: m g h has grown by ${W * h} J`, "Gravity took out what the crane paid in. The two works add up to zero, so the speed stays. The energy is in store, and it comes back when the load falls."],
            [["It was used up by holding the load", "Holding costs nothing. And this energy is not used up: let the load fall, and it is all there again.", "effort-is-work"], [`Nowhere, so the crane did not really do ${W * h} J`, `It did. But gravity did −${W * h} J at the same time. Count both.`, "one-of-two"]],
            ["The rule says: the work of all the forces together is the change of ½ m v².", `The crane pays in ${W} × ${h} = ${W * h} J. Gravity takes out the same.`, "The sum is zero, so the speed does not change.", `What gravity took out is kept as height, m g h = ${W * h} J.`],
            `Cut the rope, and the load lands with ${W * h} J of motion.`,
            "Two loads show it. One is lifted, one is not, and both hang still. Cut the ropes, and only the lifted one makes a hole in the ground.",
          );
        },
        (r) => {
          const [thing, wall] = r.pick([["a parked truck with its brakes on", "the truck"], ["the wall of a house", "the wall"], ["a locked door", "the door"], ["a huge rock", "the rock"]] as const), who = r.pick(PEOPLE);
          return situation(
            `${who} pushes against ${thing} for a minute with all possible strength. It does not move. ${who} is sweating. Where did the energy from breakfast go?`,
            [`Into heat inside ${who}'s muscles`, "The fibers do small works inside the arm and lose them as heat. On the other side nothing moves, so nothing is handed over."],
            [[`Into ${wall}, which now stores it`, "Then it would give it back when the push ends. Nothing like that happens.", "effort-is-work"], ["Nowhere, it was used up", "Energy is never used up. Feel the skin: it has turned into heat.", "one-of-two"]],
            [`Work on ${wall} needs a distance, and there is none. So ${wall} gets nothing.`, "Inside a muscle the fibers grab, pull and let go, again and again. Each of these is a tiny work.", "When a fiber lets go, its bit of energy ends as heat. That is where the breakfast went."],
            "A person at rest gives off about 100 watts of heat, and somebody who strains gives off several times as much.",
            "Prop a wooden beam against it instead. It can push just as hard for years, and it does not need any breakfast.",
          );
        },
        (r) => {
          const [lift, floor, box] = r.pick([["an elevator that goes up with you at a steady speed", "floor", "you"], ["a forklift that raises a pallet steadily", "fork", "the pallet"], ["a chairlift that carries a skier up a slope at a steady speed", "chair", "the skier"]] as const);
          return situation(
            `Think of ${lift}. Does the ${floor} under ${box} do work on ${box}?`,
            ["Yes, because the motion goes up too", "The push and the rise go the same way, so the work is positive. All of what m g h gains comes through this push."],
            [["No, because a floor only carries", "A floor that stays put only carries. This one moves along its own push, and so it pays in.", "one-of-two"], ["No, because the speed does not change", "The speed does not change because gravity takes out as much as the push pays in. Each of the two works is not zero.", "one-of-two"]],
            ["The push goes up, and a part of the motion or all of it goes up too.", "So the push has a share along the motion, and its work is positive.", "Gravity does the same amount of negative work. The speed stays, and the height grows."],
            "In the end the energy comes from the motor, through the cable or the chain.",
            "At the top there is more m g h than before. Somebody has paid for it, and the only thing that touches is this push.",
          );
        },
      ],
      3: [
        situation(
          "You walk up a flight of stairs and gain 1,500 J of height. The step under your foot pushes you up. How much work do the steps do on you?",
          ["None: the step pushes on your foot, but it does not move", "The point where it pushes stays at rest. The 1,500 J come from your own muscles, which stretch your legs."],
          [["1,500 J, because the push of the steps goes up and so do you", "An escalator would do that, because its steps move up while they push. A stone step stays where it is and pays nothing.", "whole-pull"], ["−1,500 J, because the steps hold you back", "The steps push up, not down. It is gravity that takes out 1,500 J here.", "lost-minus"]],
          ["Ask where the force acts and whether that point moves while it acts. The step pushes on the sole of the foot, and the sole rests on the step.", "No distance, no work. A staircase is made of stone and has no energy to give.", "Inside your leg the muscles pull over a real distance and straighten the knee. They pay the 1,500 J from your food."],
          "Climb for an hour, and you are hungry. The stairs are just as they were.",
          "Compare with the escalator, where you can stand still and still get higher. There a motor has to run, and its power goes up with every passenger.",
        ),
        (r) => {
          const [load, on] = r.pick([["A crate", "the bed of a truck"], ["A suitcase", "the floor of a bus"], ["A box", "a conveyor belt"]] as const);
          return situation(
            `${load} stands loose on ${on}. It sets off and gains speed, and the load goes along without sliding. What does friction do to the load, seen from the ground?`,
            ["It does positive work, because the load moves forward too", "Friction pushes the load forward, the way it goes, and it is the only force that speeds the load up. It works against the sliding, and here that means forward."],
            [["It does negative work, because friction always takes energy out", "That holds for something that slides over a floor at rest. Here the floor itself moves and takes the load along.", "lost-minus"], ["It does no work, because the load does not slide", "It does not slide on the floor. But seen from the ground both move, and the force lies along that way.", "one-of-two"]],
            ["The load gets faster, so ½ m v² grows. Somebody must pay in.", "The only force on it that is not up or down is friction from the floor under it.", "It points forward and the load moves forward. So its work is positive."],
            "The energy comes from the engine. Friction only hands it on.",
            "On a perfectly smooth floor the load would stay behind. So it is the friction that gives it the speed.",
          );
        },
        (r) => {
          const [thing, near] = r.pick([["A comet", "the Sun"], ["A satellite on a long thin orbit", "the Earth"], ["A small moon on a long thin orbit", "its planet"]] as const);
          return situation(
            `${thing} is on its way in toward ${near}. What work does gravity do on it now, and on its way out again?`,
            ["Positive on the way in, negative on the way out", "The two amounts are equal. Coming in, the pull has a part along the motion. Going out, it has a part against it."],
            [["None at all, because gravity only bends the path", "That is so on a circle. Here the distance changes, so a part of the pull lies along the motion.", "one-of-two"], ["Positive both times, because gravity always pulls", "On the way out it pulls back, against the motion. That takes energy out.", "lost-minus"]],
            ["Split the pull into a part along the motion and a part across. The part across only bends the path.", "On the way in the other part points forward, so the speed grows. On the way out it points back, so the speed goes down.", "At the same distance the speed is always the same, so what comes in is what goes out."],
            "Halley's comet rushes past the Sun at 54 km/s and crawls at less than 1 km/s when it is far out.",
            "If more came in than went out, it would be faster after each trip. Kepler's orbits repeat for thousands of years.",
          );
        },
        (r) => {
          const [swing, holds] = r.pick([["A child goes back and forth on a swing", "the chains"], ["A lamp swings on its cord", "the cord"], ["A wrecking ball swings on its cable", "the cable"], ["A gymnast swings on a rope", "the rope"]] as const);
          return situation(
            `${swing}. At the bottom the pull of ${holds} is larger than the weight. Why can you forget it when you work out the speed there?`,
            ["It does no work, because it pulls across the motion", "It points along the line to the pivot, at a right angle to the path at every moment. All of the energy comes from gravity, and that is m g times the drop in height."],
            [["It is balanced by the weight, so the two cancel", "At the bottom it is larger than the weight, or the path would not bend upward. It drops out because it does no work.", "one-of-two"], ["Its work going down is taken back going up", "It is zero on both sides, at every moment. It is gravity whose work changes its sign.", "lost-minus"]],
            [`${capital(holds)} can pull only toward the pivot, where the top end hangs.`, "The motion runs along the arc. That is always at a right angle to the line to the pivot.", "So this pull does no work. Only gravity does, m g for each meter of height."],
            "So a swing has the same speed at the bottom as something that slides down a smooth ramp of the same height.",
            "Use a stiff rod, a chain or a curved track that carries it from below. The forces differ, and the speed at the bottom is the same each time.",
          );
        },
        situation(
          "You sit in a train that goes smoothly at 30 m/s and push your bag 1 m forward over the smooth seat, with 10 N. You say: I did 10 J of work. Somebody on the platform says: in that time the bag went 31 m. Who is right?",
          ["Both of you, because work depends on who is watching", "For the platform the work is larger, and so is the gain in ½ m v². Each account comes out right by itself."],
          [["Only you, because the train has nothing to do with it", "For the platform the bag really moves 31 m along your push. Its account is another one, and it is right as well.", "one-of-two"], ["Only the platform, because the train is really moving", "No smooth motion is the real one. The laws hold in a steady train as well as on the ground.", "one-of-two"]],
          ["Work is force times distance, and the distance is different for the two. So the works differ: 10 J and 310 J.", "The gain in ½ m v² differs too, because v is about 30 m/s for one of them and starts at zero for the other.", "For each of them the work of the total force is the gain in ½ m v². That is all the rule says."],
          "The extra 300 J on the platform's account come through your feet, which push back on the train while you push the bag. In the end its engine pays.",
          "Try it with numbers. A bag of 5 kg goes from 0 to 2 m/s for you, which is 10 J. For the platform it goes from 30 to 32 m/s, and ½ × 5 × (1,024 − 900) = 310 J.",
        ),
      ],
    }),
  },
  {
    id: "energy-rule", name: "All the work becomes ½ m v²",
    spot: "Something gets faster, brakes or falls over a known distance, and the question asks for a speed, a force or a distance. Nobody asks about the time.",
    teach: [
      "Think of a bank account for motion. Its balance is ½ m v². The forces are the only ones who can change it. Each of them pays in or takes out its force times the distance. If you know the old balance and all the payments, you know the new balance, and from it the speed. You need not know what happened on the way, or how long it took.",
      "Try it. A 10 kg cart stands still. Push it with 30 N over 6 m, and 180 J go in. Friction holds back with 10 N, so 60 J go out. The balance is 120 J. Now ½ × 10 × v² = 120 gives v² = 24, so it goes nearly 5 m/s.",
      "It works backward just as well. A car has a balance that must go down to zero. The brakes take out their force times the way. So the way is ½ m v² divided by the force. Twice the speed is four times the balance, and four times the way.",
      "With falling, gravity pays in m g for every meter. Then the mass stands on both sides and drops out, and v = √(2 g h) for a pebble as for a piano. And a speed that was there already goes into the old balance, whatever its direction.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 0, mass: 5, staticFriction: 0, kineticFriction: 0, appliedForce: 10 }, sliders: ["appliedForce", "mass"] },
      guess: "The track is level and has no friction. A push of 10 N acts on the 5 kg block over 5 m, to the end of the track. It arrives with 4.47 m/s. How hard must you push for twice that speed: with 20 N?",
      saw: "With 20 N it arrives with 6.32 m/s, not with 8.94. It takes 40 N for twice the speed. The work is force times 5 m, and it goes into ½ m v². So four times the push gives twice the speed.",
    },
    plan: [
      "Write down the balance at the start: ½ m v², and zero for something at rest.",
      "List all the forces. For each one: force × distance along it, with its sign.",
      "Balance at the end = balance at the start + all the works.",
      "Solve ½ m v² = balance for v, or the balance for the force or the distance.",
      "Does the mass cancel? And is the result a speed you can believe?",
    ],
    say: {
      ask: "Why does a car need four times the distance to stop from twice the speed, with the same brakes?",
      points: ["The brakes must take out all of ½ m v²", "At twice the speed that is four times as much", "The brakes take out force times distance", "With the same force it takes four times the distance"],
      model: "Before it stands still, the brakes must take out all of its ½ m v². The speed comes in squared, so at twice the speed there is four times as much to take out. The brakes take out their force for every meter of road. If the force is the same, they need four times as many meters. Another way to see it: it takes twice as long, and it goes twice as fast on average.",
    },
    step: "Count all the forces",
    before: { lesson: "newtons-laws", what: "F = m a, and that F is the total of all the forces" },
    make: (r, level) => {
      if (level === 1) {
        const [thing, m, speeds] = r.pick([["a soccer ball", 0.45, [10, 12, 16, 20]], ["a runner", 70, [4, 5, 6, 8]], ["a car", 1200, [5, 10, 15, 20]], ["a cyclist with the bicycle", 90, [4, 5, 6, 8, 10]], ["a tennis ball", 0.06, [20, 30, 40]], ["a loaded truck", 10000, [5, 10, 15, 20]], ["a skateboarder", 50, [2, 3, 4, 6]]] as const), v = r.pick(speeds), T = 0.5 * m * v * v;
        if (r.chance(0.55)) return typed(
          `How much kinetic energy does ${thing} have, with a mass of ${num(m)} kg and a speed of ${v} m/s?`,
          ["J", "½ m v². Square the speed first."],
          [T, `½ × ${num(m)} × ${v}² = ½ × ${num(m)} × ${v * v} = ${num(T)} J.`],
          [
            [2 * T, "The ½ is missing. On the way up to this speed the average speed was only half of it.", "last-value", `${num(m)} × ${v * v} = ${num(2 * T)}`],
            [0.5 * m * v, "The speed was not squared. Twice as fast is four times the energy, not twice.", "evenly", `½ × ${num(m)} × ${v} = ${num(0.5 * m * v)}`],
            [0.5 * (m * v) ** 2, "You squared the mass as well. Only the speed carries the square.", "wrong-place", `½ × (${num(m)} × ${v})² = ${num(0.5 * (m * v) ** 2)}`],
          ],
          [`Square the speed: ${v}² = ${v * v}.`, `Half the mass times that: ½ × ${num(m)} × ${v * v} = ${num(T)} J.`],
          `That is the work it takes to get to this speed from rest. A fall of ${num((v * v) / (2 * g), 2)} m would do it as well.`,
          // Another way: push it with a steady force and count the work until it has the speed.
          () => { const F = m * 3, b = moving({}, () => [F / m, 0], (q) => q.vx >= v, v / 60000); return F * b.x; },
        );
        return typed(
          `${capital(thing)} has a mass of ${num(m)} kg and a kinetic energy of ${num(T)} J. How fast is that?`,
          ["m/s", "Solve ½ m v² for v². The root comes last."],
          [v, `v² = 2 × ${num(T)} / ${num(m)} = ${v * v}, so v = ${v} m/s.`],
          [
            [v * v, "That is v². The root is still missing.", "stopped-early", `2 × ${num(T)} / ${num(m)} = ${v * v}`],
            [Math.sqrt(T / m), "You left out the ½. From ½ m v² you get v² = 2 T / m.", "last-value", `√(${num(T)} / ${num(m)}) = ${num(Math.sqrt(T / m))}`],
            [(2 * T) / (m * 2), "You took half of v² instead of its root.", "wrong-place", `${v * v} / 2 = ${num((v * v) / 2)}`],
          ],
          [`½ × ${num(m)} × v² = ${num(T)}, so v² = 2 × ${num(T)} / ${num(m)} = ${v * v}.`, `The root of ${v * v} is ${v}, so v = ${v} m/s.`],
          `That is ${num(v * 3.6)} km/h.`,
          () => { const F = m * 3; return speedAfter(F, m, T / F); },
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [thing, m, v, d] = r.pick([["car", r.pick([900, 1000, 1200, 1500]), r.pick([10, 15, 20, 25]), r.pick([20, 25, 30, 40, 50])], ["train", r.pick([200000, 300000, 400000]), r.pick([20, 25, 30]), r.pick([400, 500, 800])], ["bicycle with its rider", r.pick([80, 90, 100]), r.pick([5, 6, 8]), r.pick([4, 5, 8, 10])], ["baseball", 0.15, r.pick([30, 36, 40]), r.pick([0.15, 0.2, 0.3])]] as const), T = 0.5 * m * v * v, F = T / d, ball = thing === "baseball", a = (v * v) / (2 * d);
          if (!ball && (a < 0.4 || a > (thing === "car" ? 8 : thing === "train" ? 1.2 : 5.5))) return null;
          return typed(
            `${capital(an(`${num(m)} kg`))} ${thing} going at ${v} m/s ${ball ? `is caught. The glove gives way by ${num(d)} m` : `brakes evenly to a stop in ${num(d)} m`}. How large is the average force on it?`,
            ["N", "All of ½ m v² has to be taken out, and that is force times distance."],
            [F, `½ × ${num(m)} × ${v}² = ${num(T)} J, and ${num(T)} / ${num(d)} = ${num(F)} N.`],
            [
              [2 * F, `The ½ is missing. The speed goes down evenly, so on average it is only half of ${v} m/s.`, "last-value", `${num(m)} × ${v}² / ${num(d)} = ${num(2 * F)}`],
              [T, "That is the energy that has to go, in joules. Now divide by the distance.", "stopped-early", `½ × ${num(m)} × ${v}² = ${num(T)} J`],
              [(0.5 * m * v) / d, "The speed was not squared. At twice the speed there is four times as much to take out, not twice.", "evenly", `½ × ${num(m)} × ${v} / ${num(d)} = ${num((0.5 * m * v) / d)}`],
              [T * d, "You multiplied by the distance. A longer way to stop must mean a gentler force.", "wrong-place", `${num(T)} × ${num(d)} = ${num(T * d)}`],
            ],
            [`At the start there are ½ × ${num(m)} × ${v}² = ${num(T)} J.`, "At the end there are none. So the force has to take out all of it.", `Force × ${num(d)} m = ${num(T)} J, so the force is ${num(F)} N, against the motion.`],
            `That is ${num(F / (m * g), 2)} times its weight. ${ball ? "So one lets the hand go along with the ball." : thing === "train" ? (a > 0.9 ? "For a train that is a hard stop." : "A normal stop for a train.") : a > 6 ? "Hard braking, close to what tires can do." : a > 3.5 ? "A firm stop." : "A gentle stop."}`,
            () => solve((f) => { const t = (2 * d) / v; return moving({ vx: v }, () => [-f / m, 0], (b) => b.vx <= 0 || b.t > 40 * t, t / 2000).x - d; }, F / 20, F * 20),
          );
        }
        if (kind === 1) {
          const h = r.pick([1, 1.5, 2, 3, 5, 8, 10, 15, 20, 30]), v = Math.sqrt(2 * g * h), [thing, m, place] = h > 4 ? r.pick([["A stone", 0.5, "a bridge"], ["A roof tile", 3, "a roof"], ["A full bucket", 12, "a scaffold"]] as const) : r.pick([["A flower pot", 2, "a window sill"], ["A coconut", 1.5, "a low palm"], ["A bowling ball", 6, "a wall"]] as const);
          return typed(
            `${thing} of ${m} kg falls from ${place}, ${num(h)} m down. Leave the air out. How fast is it when it lands?`,
            ["m/s", "What gravity pays in, m g h, becomes ½ m v². What cancels?"],
            [v, `½ m v² = m g h gives v = √(2 × 9.8 × ${num(h)}) = √${num(2 * g * h)} = ${num(v)} m/s.`],
            [
              [2 * g * h, "That is v². The root is still missing.", "stopped-early", `2 × 9.8 × ${num(h)} = ${num(2 * g * h)}`],
              [Math.sqrt(g * h), "The 2 is missing. It comes from the ½ in ½ m v².", "last-value", `√(9.8 × ${num(h)}) = ${num(Math.sqrt(g * h))}`],
              [Math.sqrt(2 * g * h * m), "You kept the mass. It stands on both sides, so it cancels, and heavy and light arrive alike.", "heavier-is-different", `√(2 × ${m} × 9.8 × ${num(h)}) = ${num(Math.sqrt(2 * g * h * m))}`],
              [g * h, "9.8 m/s are gained in every second, not in every meter.", "evenly", `9.8 × ${num(h)} = ${num(g * h)}`],
            ],
            [`Gravity does the work m g h on the way down.`, "All of it becomes ½ m v². So ½ m v² = m g h, and the mass cancels.", `v² = 2 g h = 2 × 9.8 × ${num(h)} = ${num(2 * g * h)}.`, `The root is ${num(v)} m/s.`],
            `That is ${num(v * 3.6, 2)} km/h. From four times the height it would be twice as fast.`,
            () => -moving({ y: h }, () => [0, -g], (b) => b.y <= 0, v / g / 5000).vy,
          );
        }
        const [thing, m, F, f] = r.pick([["sled", r.pick([20, 25, 40]), r.pick([50, 60, 80]), r.pick([15, 20, 30])], ["cart", r.pick([10, 15, 30]), r.pick([30, 40, 45]), r.pick([5, 10, 15])], ["stalled car", r.pick([900, 1000, 1200]), r.pick([400, 450, 500]), r.pick([150, 200, 250])], ["curling stone", 20, r.pick([25, 30, 40]), r.pick([2, 3, 4])]] as const), d = r.pick([2, 3, 4, 5, 6, 8]), net = (F - f) * d, v = Math.sqrt((2 * net) / m), who = r.pick(PEOPLE);
        return typed(
          `${capital(an(`${num(m)} kg`))} ${thing} stands still. ${who} pushes it straight forward with ${F} N over ${d} m, while friction holds it back with ${f} N. How fast is it then?`,
          ["m/s", "What goes in, and what comes out? The rest is ½ m v²."],
          [v, `In go ${F} × ${d} = ${F * d} J, out come ${f} × ${d} = ${f * d} J. The ${net} J left are ½ × ${num(m)} × v², so v = ${num(v)} m/s.`],
          [
            [Math.sqrt((2 * F * d) / m), "You counted the push alone. Friction takes a part of the energy out again.", "one-of-two", `√(2 × ${F * d} / ${num(m)}) = ${num(Math.sqrt((2 * F * d) / m))}`],
            [Math.sqrt((2 * (F + f) * d) / m), "You added the work of the friction. It points against the motion, so it takes energy out.", "lost-minus", `${F * d} + ${f * d} = ${(F + f) * d} J`, `√(2 × ${(F + f) * d} / ${num(m)}) = ${num(Math.sqrt((2 * (F + f) * d) / m))}`],
            [v * v, "That is v². The root is still missing.", "stopped-early", `2 × ${net} / ${num(m)} = ${num(v * v)}`],
            [Math.sqrt(net / m), "The ½ is missing. So v² came out only half as large as it is.", "last-value", `√(${net} / ${num(m)}) = ${num(Math.sqrt(net / m))}`],
          ],
          [`The push pays in ${F} × ${d} = ${F * d} J.`, `Friction takes out ${f} × ${d} = ${f * d} J. The weight and the push of the ground do nothing.`, `What is left is ${net} J, and it was at rest before. So ½ × ${num(m)} × v² = ${net}.`, `v² = ${num(v * v)}, and v = ${num(v)} m/s.`],
          `With F = m a it is the same: ${num((F - f) / m)} m/s gained every second.`,
          () => speedAfter(F - f, m, d),
        );
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const h = r.pick([5, 8, 10, 15, 20, 25, 30, 40]), v0 = r.pick([6, 8, 10, 12, 15, 20]), up = r.pick(["straight up", "straight down", "level", "at a slant upward"]), v = Math.sqrt(v0 * v0 + 2 * g * h), fall = Math.sqrt(2 * g * h), who = r.pick(PEOPLE);
        return typed(
          `${who} stands on a tower and throws a stone ${up} at ${v0} m/s. The ground is ${h} m below. Leave the air out. How fast is the stone when it lands?`,
          ["m/s", "The stone has some ½ m v² already when it leaves the hand. Gravity adds m g h."],
          [v, `v² = ${v0}² + 2 × 9.8 × ${h} = ${v0 * v0} + ${num(2 * g * h)} = ${num(v * v, 5)}, so v = ${num(v)} m/s.`],
          [
            [fall + v0, "You added the two speeds. It is the energies that add up, and they go with the squares.", "evenly", `√(2 × 9.8 × ${h}) = ${num(fall)}`, `${num(fall)} + ${v0} = ${num(fall + v0)}`],
            [fall, "That is the speed after a fall from rest. The stone had some energy from the throw already.", "one-of-two", `√(2 × 9.8 × ${h}) = ${num(fall)}`],
            ...(v0 * v0 < 2 * g * h ? [[Math.sqrt(2 * g * h - v0 * v0), "You took the energy of the throw away. It is there at the start, whichever way the stone flies.", "lost-minus", `√(${num(2 * g * h)} − ${v0 * v0}) = ${num(Math.sqrt(2 * g * h - v0 * v0))}`] as Wrong] : []),
            [v * v, "That is v². The root is still missing.", "stopped-early", `${v0 * v0} + ${num(2 * g * h)} = ${num(v * v, 5)}`],
          ],
          [`At the start each kilogram has ½ × ${v0}² = ${num((v0 * v0) / 2)} J of motion.`, `On the way to the ground gravity pays in 9.8 × ${h} = ${num(g * h)} J for each kilogram. What it takes out on a way up, it gives back on the way down.`, `Together ½ v² = ${num((v0 * v0) / 2 + g * h, 5)}, so v² = ${num(v * v, 5)}.`, `v = ${num(v)} m/s.`],
          `Straight up, level or straight down: it lands with the same speed each time. Only the time and the place differ.`,
          () => { const [dx, dy] = up === "level" ? [1, 0] : up === "straight up" ? [0, 1] : up === "straight down" ? [0, -1] : [Math.SQRT1_2, Math.SQRT1_2]; const b = moving({ y: h, vx: v0 * dx, vy: v0 * dy }, () => [0, -g], (q) => q.y <= 0, 0.0005); return Math.hypot(b.vx, b.vy); },
        );
      }
      if (kind === 1) {
        const [road, mu] = r.pick([["dry asphalt", 0.7], ["dry concrete", 0.8], ["wet asphalt", 0.5], ["wet leaves", 0.3], ["packed snow", 0.2], ["ice", 0.1]] as const), v = r.pick([8, 10, 12, 14, 15, 18, 20, 25]), m = r.pick([900, 1100, 1300, 1600]), d = (v * v) / (2 * mu * g);
        return typed(
          `The wheels of ${an(`${num(m)} kg`)} car lock at ${v} m/s, and it slides over ${road} with a friction coefficient of ${mu}. How far does it slide?`,
          ["m", `Friction is ${mu} × m g. Over which distance does it take out all of ½ m v²?`],
          [d, `${mu} × m × 9.8 × d = ½ × m × ${v}². The mass cancels: d = ${v * v} / (2 × ${mu} × 9.8) = ${num(d)} m.`],
          [
            [2 * d, "The ½ is missing. So there seemed to be twice as much energy to take out.", "last-value", `${v * v} / (${mu} × 9.8) = ${num(2 * d)}`],
            [v / (2 * mu * g), "The speed was not squared. At twice the speed it slides four times as far.", "evenly", `${v} / (2 × ${mu} × 9.8) = ${num(v / (2 * mu * g))}`],
            [(v * v) / (2 * g), "You let the whole weight hold it back. Only a share of it comes as friction.", "one-of-two", `${v * v} / (2 × 9.8) = ${num((v * v) / (2 * g))}`],
            [(v * v) / (2 * mu), "The 9.8 is missing. Each kilogram presses on the road with 9.8 N.", "unit-slip", `${v * v} / (2 × ${mu}) = ${num((v * v) / (2 * mu))}`],
          ],
          [`Friction takes out ${mu} × m g for every meter. It must take out all of ½ m v².`, `${mu} × m × 9.8 × d = ½ × m × ${v}². The mass stands on both sides and cancels.`, `${num(mu * g)} × d = ${num((v * v) / 2)}.`, `d = ${num((v * v) / 2)} / ${num(mu * g)} = ${num(d)} m.`],
          "The police use this the other way around: from the length of the skid marks they work out how fast a car was.",
          () => moving({ vx: v }, () => [-mu * g, 0], (b) => b.vx <= 0, v / (mu * g) / 4000).x,
        );
      }
      if (kind === 2) {
        const h1 = r.pick([12, 15, 18, 20, 25, 30]), h2 = r.pick([3, 4, 5, 8, 10]), m = r.pick([400, 500, 600, 800]), share = r.pick([0, 0.1, 0.2]), kept = 1 - share, v = Math.sqrt(2 * g * (h1 - h2) * kept);
        if (h1 - h2 < 7) return null;
        return typed(
          `A roller coaster car of ${m} kg starts almost from rest at the top of a hill, ${h1} m high. ${share ? `By the top of the next hill, ${h2} m high, friction and air have taken ${share * 100}% of the energy that the drop set free.` : `The next hill is ${h2} m high. Leave friction and air out.`} How fast is the car at the top of the second hill?`,
          ["m/s", "How far down has it come in all? What does gravity pay in for that?"],
          [v, `It has come down by ${h1} − ${h2} = ${h1 - h2} m. ${share ? `Of the energy ${num(kept)} is left. ` : ""}v = √(2 × 9.8 × ${h1 - h2}${share ? ` × ${num(kept)}` : ""}) = ${num(v)} m/s.`],
          [
            [Math.sqrt(2 * g * h1 * kept), "You counted the whole first hill. But the second one takes a part of that back.", "one-of-two", `√(2 × 9.8 × ${h1}${share ? ` × ${num(kept)}` : ""}) = ${num(Math.sqrt(2 * g * h1 * kept))}`],
            [Math.sqrt(2 * g * (h1 + h2) * kept), "You added the two heights. Climbing the second hill takes energy out.", "lost-minus", `√(2 × 9.8 × ${h1 + h2}${share ? ` × ${num(kept)}` : ""}) = ${num(Math.sqrt(2 * g * (h1 + h2) * kept))}`],
            ...(share ? [[Math.sqrt(2 * g * (h1 - h2)), "You forgot what friction and air have taken.", "one-of-two", `√(2 × 9.8 × ${h1 - h2}) = ${num(Math.sqrt(2 * g * (h1 - h2)))}`] as Wrong] : []),
            [v * v, "That is v². The root is still missing.", "stopped-early", `2 × 9.8 × ${h1 - h2}${share ? ` × ${num(kept)}` : ""} = ${num(v * v)}`],
          ],
          [`From the first top to the second it comes down by ${h1} − ${h2} = ${h1 - h2} m. The shape of the track between them does not matter.`, `Gravity pays in 9.8 × ${h1 - h2} = ${num(g * (h1 - h2))} J for each kilogram.${share ? ` Of that ${num(kept)} is left, ${num(g * (h1 - h2) * kept)} J.` : ""}`, `½ v² = ${num(g * (h1 - h2) * kept)}, so v² = ${num(v * v)}.`, `v = ${num(v)} m/s. The ${m} kg were not needed.`],
          `The push of the track does no work, for it is always straight across the motion. That is ${num(v * 3.6, 2)} km/h.`,
          // Another way: down the first hill and up the second, on two straight slopes, in small steps.
          () => { const slope = (rise: number, start: number, down: boolean) => { const L = 60, a = ((down ? 1 : -1) * g * rise * kept) / L; return moving({ vx: start }, () => [a, 0], (b) => b.x >= L, 0.0005).vx; }; return slope(h2, slope(h1, 0, true), false); },
        );
      }
      const k = r.pick([1.5, 2, 2.5, 3]), [thing, v, most] = r.pick([["A cyclist", r.pick([10, 12, 14]), 36], ["A driver", r.pick([20, 30, 40, 50]), 130], ["A motorcyclist", r.pick([20, 30, 40]), 120]] as const), d = r.pick([1.5, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]), fast = v * k, a = (v / 3.6) ** 2 / (2 * d);
      if (fast > most || a < 2 || a > 7.5) return null;
      return typed(
        `${thing} stops from ${v} km/h within ${d} m. The next time the speed is ${num(fast)} km/h, on the same road and with the same force of the brakes. How many meters does it take now, once the brakes are on?`,
        ["m", "How many times as much energy must the brakes take out?"],
        [d * k * k, `The speed is ${fold(k)} as large, so ½ m v² is ${num(k)}² = ${num(k * k)} times as large, and so is the way: ${num(k * k)} × ${d} = ${num(d * k * k)} m.`],
        [
          [d * k, "You let the way grow evenly with the speed. The energy goes with the square.", "evenly", `${num(k)} × ${d} = ${num(d * k)} m`],
          [k * k, "That is the factor. Now take it times the old distance.", "stopped-early", `${num(k)}² = ${num(k * k)}`],
          [d, "The brakes are the same, that is true. But they have much more to take out.", "one-of-two", `The same brakes, the same ${d} m`],
        ],
        [`The brakes must take out ½ m v², and they do it with force times distance.`, `At ${fold(k)} the speed there is ${num(k)}² = ${num(k * k)} times as much to take out.`, "The force is the same, so the distance has to be longer by this factor.", `${num(k * k)} × ${d} = ${num(d * k * k)} m.`],
        "The time until you react comes on top, and in that time you go on at full speed.",
        () => { const stop = (s: number) => moving({ vx: s }, () => [-1, 0], (b) => b.vx <= 0, s / 4000).x; return (d * stop(fast)) / stop(v); },
      );
    },
  },
  {
    id: "power", name: "Power: how fast you pay",
    spot: "There are watts, kilowatts or kilowatt-hours, or somebody does work in a given time, or something is pushed along at a given speed.",
    teach: [
      "A big kettle and a tiny travel heater can both bring a cup of water to a boil. The kettle takes less than a minute, and the travel heater about ten. The water needs the same energy both times. What differs is how fast it comes. That is power: joules per second, called watts. The kettle gives about 2,000 joules in every second, the little heater perhaps 150.",
      "So power times time gives the energy back. A 60 watt bulb that burns for 100 seconds uses 6,000 joules. The electricity company takes larger portions: 1,000 watts for one hour, which is 1,000 × 3,600 = 3.6 million joules. That is one kilowatt-hour. It is a times, and not a per.",
      "Now push something along against a force F. In each second it goes v meters, so each second costs F × v. That is P = F v. Against the air the force itself goes with v². So the power goes with v × v × v. At twice the speed you need eight times the power, though each kilometer costs only four times the energy.",
    ],
    see: {
      demo: { plot: "pushpower" },
      guess: "Somebody pushes a swing back and forth. The power is push times speed at every moment. When the two are in step, the average power is 100%. What will be left of it when the speed lags by 60°? And by 90°?",
      saw: "At 60° half of it is left, and at 90° nothing. Look at the curve of the power: it is below zero whenever push and speed point opposite ways. Then the swing gives energy back. At 90° it gives back all that it got.",
    },
    plan: [
      "What is asked: energy in joules, or power in watts?",
      "Work over a time: P = W / t, in joules and seconds. Lifting costs m g h.",
      "Something that is pushed along at a steady speed: P = F v.",
      "Kilowatt-hours: kilowatts times hours.",
      "If the speed changes, does the force change too? Then count both.",
    ],
    say: {
      ask: "A salesman says: \"This heater needs only 2 kilowatts per hour.\" What is wrong with that?",
      points: ["A kilowatt already means joules per second", "It says how fast energy is used, at every moment", "In one hour it uses 2 kilowatts times 1 hour, which is 2 kilowatt-hours", "\"Per hour\" would divide by the time once more"],
      model: "A kilowatt already has the \"per second\" in it: a thousand joules in each second. So the heater needs 2 kilowatts, and that is all. How much it uses depends on how long it runs, and there you multiply: after one hour it is 2 kilowatt-hours, after three hours 6. Kilowatts per hour would be something else, a power that keeps growing.",
    },
    step: "Power: how fast you pay",
    before: { lesson: "conservation-of-energy", what: "m g h, and that energy is never lost but only changes its form" },
    make: (r, level) => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        if (r.chance(0.55)) {
          const [what, m, h, t] = r.pick([["climbs a rope", r.pick([50, 60, 70]), r.pick([3, 4, 5]), r.pick([6, 8, 10, 12])], ["runs up a flight of stairs", r.pick([50, 55, 65, 70, 80]), r.pick([2.5, 3, 4]), r.pick([3, 4, 5, 6])], ["climbs a ladder", r.pick([60, 70, 80]), r.pick([2, 3, 4]), r.pick([5, 8, 10])], ["hikes up a hill", r.pick([60, 70, 80]), r.pick([100, 150, 200]), r.pick([600, 900, 1200])]] as const), W = m * 10 * h, P = W / t;
          return typed(
            `${who}, with a mass of ${m} kg, ${what} and gets ${num(h)} m higher in ${num(t)} seconds. With g = 10 m/s², how much power is that?`,
            ["W", "First the work, m g h. Then share it out among the seconds."],
            [P, `${m} × 10 × ${num(h)} = ${num(W)} J, and ${num(W)} / ${num(t)} = ${num(P)} W.`],
            [
              [W, "That is the work in joules. Power is how much of it is done in each second.", "power-is-energy", `${m} × 10 × ${num(h)} = ${num(W)} J`],
              [W * t, "You multiplied by the time. The same climb in a longer time takes less power, not more.", "wrong-place", `${num(W)} × ${num(t)} = ${num(W * t)}`],
              [(m * h) / t, "You used the kilograms as a force. Each of them has to be lifted with 10 N.", "unit-slip", `${m} × ${num(h)} / ${num(t)} = ${num((m * h) / t)}`],
            ],
            [`The work goes into height: m g h = ${m} × 10 × ${num(h)} = ${num(W)} J.`, `It is done in ${num(t)} seconds, so ${num(W)} / ${num(t)} = ${num(P)} J in each second. That is ${num(P)} W.`],
            P > 500 ? "Nobody keeps that up for long. A trained cyclist manages about 300 W for an hour." : P > 180 ? "That is hard work. Most people can keep up 100 W or a bit more for hours, but not this." : "People can keep up 100 W or a bit more for hours.",
            () => { let lifted = 0; for (let s = 0; s < 1000; s++) lifted += m * 10 * (h / 1000); return lifted / t; },
          );
        }
        const [thing, P, time] = r.pick([["A desk lamp of 8 W", 8, [5, 10, 30]], ["A microwave oven of 900 W", 900, [2, 3, 5]], ["A kettle of 2,000 W", 2000, [2, 3, 4]], ["A hair dryer of 1,500 W", 1500, [4, 5, 10]], ["A laptop of 40 W", 40, [10, 30, 45]], ["A vacuum cleaner of 700 W", 700, [6, 10, 15]]] as const), t = r.pick(time), E = (P * t * 60) / 1000;
        return typed(
          `${thing} runs for ${t} minutes. How many kilojoules does it use? A kilojoule is 1,000 joules.`,
          ["kJ", "A watt is one joule in each second. How many seconds are there?"],
          [E, `${num(P)} joules in each of ${t} × 60 = ${num(t * 60)} seconds make ${num(P * t * 60)} J, or ${num(E)} kJ.`],
          [
            [(P * t) / 1000, "You multiplied by the minutes. A watt is a joule in each second.", "unit-slip", `${num(P)} × ${t} = ${num(P * t)} J`],
            [P / (t * 60), "You divided by the time. The longer it runs, the more it uses.", "power-is-energy", `${num(P)} / ${num(t * 60)} = ${num(P / (t * 60))}`],
            [P, "That is the power. The energy depends on how long it runs.", "power-is-energy", `${num(P)} W`],
          ],
          [`${t} minutes are ${t} × 60 = ${num(t * 60)} seconds.`, `In each of them it uses ${num(P)} J: ${num(P)} × ${num(t * 60)} = ${num(P * t * 60)} J.`, `That is ${num(E)} kJ.`],
          `As work it would lift a person of 60 kg by ${num((E * 1000) / (60 * g), 2)} m.`,
          () => { let sum = 0; for (let s = 0; s < t * 60; s++) sum += P; return sum / 1000; },
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [thing, F, v] = r.pick([["A car", r.pick([300, 400, 500, 600]), r.pick([20, 25, 30])], ["A cyclist", r.pick([10, 15, 20, 25]), r.pick([5, 6, 8, 10])], ["A tractor pulling a plow", r.pick([8000, 10000, 12000]), r.pick([1.5, 2, 2.5])], ["A freight train", r.pick([100000, 150000]), r.pick([15, 20, 25])], ["A motorboat", r.pick([600, 800, 1500]), r.pick([5, 8, 10])]] as const), d = v * 60, P = F * v;
          return typed(
            `${thing} moves at a steady ${num(v)} m/s on the level, against a total drag of ${num(F)} N. How much power does that take?`,
            ["W", "How many meters does it go in one second? What does each meter cost?"],
            [P, `Each second it goes ${num(v)} m against ${num(F)} N: ${num(F)} × ${num(v)} = ${num(P)} W.`],
            [
              [F / v, "You divided by the speed. A faster one covers more meters each second, so it needs more power.", "wrong-place", `${num(F)} / ${num(v)} = ${num(F / v)}`],
              [P / 2, "You took half of the speed as an average. But the speed is steady here, so it counts in full.", "wrong-place", `${num(F)} × ½ × ${num(v)} = ${num(P / 2)}`],
              [F * d, "That is the energy for one minute, in joules. Power is what one second takes.", "power-is-energy", `${num(F)} × ${num(d)} = ${num(F * d)} J`],
            ],
            ["The speed is steady, so the push forward is as large as the drag.", `In each second it goes ${num(v)} m. So each second costs ${num(F)} × ${num(v)} = ${num(P)} J.`, `Joules in each second are watts: ${num(P)} W.`],
            `That is ${num(P / 1000)} kilowatts. All of it goes into stirring and warming what it moves through.`,
            () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += F * (v / 1000); return sum; },
          );
        }
        if (kind === 1) {
          const [thing, W, hours] = r.pick([["An electric heater", r.pick([1000, 1500, 2000]), r.pick([2, 3, 4, 5, 6])], ["On average a refrigerator", r.pick([30, 40, 50]), 24 * 30], ["An old light bulb", 60, r.pick([50, 100, 200, 500])], ["An oven", r.pick([2000, 2500, 3000]), r.pick([0.5, 1.5, 2])], ["A computer", r.pick([150, 200, 300]), r.pick([10, 20, 40])]] as const), kwh = (W / 1000) * hours;
          return typed(
            `${thing} takes ${num(W)} watts and runs for ${num(hours)} hours${hours === 720 ? ", which is a month" : ""}. How many kilowatt-hours does the bill show?`,
            ["kWh", "Kilowatts times hours. First turn the watts into kilowatts."],
            [kwh, `${num(W)} W are ${num(W / 1000)} kW, and ${num(W / 1000)} × ${num(hours)} = ${num(kwh)} kWh.`],
            [
              [W / 1000 / hours, "You divided by the hours. A kilowatt-hour is a kilowatt times an hour.", "power-is-energy", `${num(W / 1000)} / ${num(hours)} = ${num(W / 1000 / hours)}`],
              [W * hours, "Those are watt-hours. A kilowatt-hour is a thousand times as much.", "unit-slip", `${num(W)} × ${num(hours)} = ${num(W * hours)}`],
              [W / 1000, "That is the power in kilowatts. The hours have not come in yet.", "power-is-energy", `${num(W)} / 1,000 = ${num(W / 1000)}`],
              [kwh * 3.6, "Those are millions of joules. One kilowatt-hour is 3.6 of them.", "stopped-early", `${num(W)} × ${num(hours * 3600)} s = ${num(kwh * 3.6)} million J`],
            ],
            [`The bill counts kilowatts times hours.`, `${num(W)} W = ${num(W / 1000)} kW.`, `${num(W / 1000)} × ${num(hours)} = ${num(kwh)} kWh.`],
            `That is ${num(kwh * 3.6)} million joules. A person who pedals with 100 W would need ${num(kwh * 10)} hours for it.`,
            () => { let joules = 0; for (let i = 0; i < 1000; i++) joules += W * ((hours * 3600) / 1000); return joules / 3.6e6; },
          );
        }
        const [thing, P1, v1, most] = r.pick([["A cyclist", r.pick([12, 14, 16]), 4, 13], ["A cyclist", r.pick([24, 26, 30]), 5, 13], ["A car", r.pick([1500, 2000, 2500]), 15, 45], ["A small plane", r.pick([20000, 25000]), 40, 80], ["A speed skater", r.pick([30, 40, 50]), 6, 14]] as const), k = r.pick([1.5, 2, 2.5, 3]);
        if (k * v1 > most) return null;
        return typed(
          `${thing} needs ${num(P1)} W to keep up ${v1} m/s against the air. The drag goes with the square of the speed. How much power does it take at ${num(k * v1)} m/s?`,
          ["W", "Power is force times speed. By what factor does each of the two grow?"],
          [P1 * k ** 3, `The force is ${num(k)}² = ${num(k * k)} times as large, and the way in each second is ${fold(k)} as long. Together ${num(k ** 3)} times: ${num(P1 * k ** 3)} W.`],
          [
            [P1 * k * k, "You counted the larger drag. But each second there are also more meters to push through.", "one-of-two", `${num(k * k)} × ${num(P1)} = ${num(P1 * k * k)}`],
            [P1 * k, "You let the power grow evenly with the speed. The drag has grown, too.", "evenly", `${num(k)} × ${num(P1)} = ${num(P1 * k)}`],
            [k ** 3, "That is the factor. Now take it times the old power.", "stopped-early", `${num(k)}³ = ${num(k ** 3)}`],
          ],
          [`P = F v. The speed is ${fold(k)} as large.`, `The drag goes with the square, so F is ${num(k * k)} times as large.`, `P is ${num(k * k)} × ${num(k)} = ${num(k ** 3)} times as large.`, `${num(k ** 3)} × ${num(P1)} = ${num(P1 * k ** 3)} W.`],
          "For each kilometer it is only the force that counts, so there the factor is the square.",
          () => { const c = P1 / v1 ** 3; let sum = 0; for (let i = 0; i < 1000; i++) sum += c * (k * v1) ** 2 * ((k * v1) / 1000); return sum; },
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const m = r.pick([70, 75, 80, 85, 90]), v = r.pick([2, 2.5, 3, 4, 5]), steep = r.pick([3, 4, 5, 6, 8, 10]), c = 0.2, climb = m * g * v * (steep / 100), air = c * v ** 3, P = climb + air;
        if (P > 420 || air < 0.08 * P) return null;
        return typed(
          `${who} rides a bicycle up a road that rises ${steep} m for every 100 m of road, at a steady ${num(v)} m/s. Rider and bicycle have ${m} kg together, and the air holds them back with F = c v², with c = 0.2. How much power does that take?`,
          ["W", "Two bills in each second: how many meters of height, and how many meters against the air?"],
          [P, `Each second ${num(v * steep / 100)} m of height cost ${num(climb)} J, and ${num(v)} m against ${num(c * v * v)} N of air cost ${num(air)} J. Together ${num(P)} W.`],
          [
            [climb, "That is the climb alone. The air has to be paid as well.", "one-of-two", `${m} × 9.8 × ${num((v * steep) / 100)} = ${num(climb)} W`],
            [air, "That is the air alone. The rider also gets higher every second.", "one-of-two", `0.2 × ${num(v)}² × ${num(v)} = ${num(air)} W`],
            [m * g * v + air, `You let the whole speed go upward. Only ${steep} m of every 100 m do.`, "whole-pull", `${m} × 9.8 × ${num(v)} = ${num(m * g * v)} W`, `With ${num(air)} W for the air: ${num(m * g * v + air)} W`],
          ],
          [`In one second they go ${num(v)} m along the road, and so ${num(v)} × ${steep} / 100 = ${num((v * steep) / 100)} m up.`, `That costs m g h = ${m} × 9.8 × ${num((v * steep) / 100)} = ${num(climb)} J in each second.`, `The air pushes back with 0.2 × ${num(v)}² = ${num(c * v * v)} N. Over ${num(v)} m that is ${num(air)} J in each second.`, `Together ${num(climb)} + ${num(air)} = ${num(P)} W.`],
          P > 250 ? "That is hard work, and only trained riders keep it up for long." : "Most people can keep that up for a while.",
          () => { const slope = Math.asin(steep / 100); let sum = 0; for (let i = 0; i < 1000; i++) sum += (m * g * Math.sin(slope) + c * v * v) * (v / 1000); return sum; },
        );
      }
      if (kind === 1) {
        const [thing, c, speeds] = r.pick([["A cyclist", r.pick([0.2, 0.22, 0.25]), [7, 8, 9, 10]], ["A small car", r.pick([0.35, 0.4, 0.45]), [30, 35, 40, 45]], ["A racing car", r.pick([0.8, 0.9, 1.1]), [60, 65, 70]], ["A solar car", r.pick([0.06, 0.08, 0.1]), [18, 20, 24, 28]], ["A speed skater", r.pick([0.15, 0.17]), [11, 12, 13]], ["A motorcycle", r.pick([0.3, 0.35]), [40, 45, 50]]] as const), v = r.pick(speeds), P = c * v ** 3, brings = num(P, 6), cube = num(v ** 3);
        return typed(
          `${thing} can bring ${brings} W to the road at most. The air holds it back with F = c v², where c = ${c}, and the rest of the friction hardly counts. What top speed does that give on a level road?`,
          ["m/s", "At top speed the power is F v, and F is c v². Which power of v comes out?"],
          [v, `P = c v² × v = c v³. So v³ = ${brings} / ${c} = ${cube}, and v = ${v} m/s.`],
          [
            [Math.sqrt(P / c), "You set the power equal to the force. Power is force times speed, so there is one more v.", "power-is-energy", `√(${brings} / ${c}) = ${num(Math.sqrt(P / c))}`],
            [v ** 3, "That is v³. Which number gives this when three of it are multiplied together?", "stopped-early", `${brings} / ${c} = ${cube}`],
            [v ** 3 / 3, "You divided by 3. The third root is asked: the number that gives this when three of it are multiplied together.", "wrong-place", `${cube} / 3 = ${num(v ** 3 / 3)}`],
          ],
          ["At top speed all the power goes against the air.", "In each second it goes v meters against c v² newtons. So P = c v³.", `v³ = ${brings} / ${c} = ${cube}.`, `The third root is ${v}: ${v} × ${v} × ${v} = ${cube}. So v = ${v} m/s.`],
          `That is ${num(v * 3.6)} km/h. Twice the power would add only about a quarter to that.`,
          () => solve((s) => { let sum = 0; for (let i = 0; i < 100; i++) sum += c * s * s * (s / 100); return sum - P; }, 0.1, 200),
        );
      }
      const [thing, flow, h] = r.pick([["A pump lifts water from a well", r.pick([0.5, 1, 2, 3]), r.pick([8, 10, 15, 20, 30])], ["An escalator lifts people", r.pick([75, 100, 150]), r.pick([4, 5, 6, 8])], ["A conveyor belt lifts coal", r.pick([20, 40, 60, 80]), r.pick([5, 10, 12, 15])], ["A garden pump lifts water into a tank", r.pick([0.2, 0.4, 0.5]), r.pick([3, 4, 5, 6])]] as const), min = r.chance(0.5), useful = flow * g * h, good = r.pick([0.5, 0.6, 0.7, 0.8]), P = useful / good;
      return typed(
        `${thing} by ${h} m, ${min ? `${num(flow * 60)} kg in every minute` : `${num(flow)} kg in every second`}. Only ${good * 100}% of the power of its motor goes into the lifting. How much power does the motor need?`,
        ["W", "What does it cost to lift the kilograms of one second? And that is only a part of what the motor takes."],
        [P, `In one second ${num(flow)} kg go up by ${h} m: ${num(flow)} × 9.8 × ${h} = ${num(useful)} J. That is ${good * 100}% of the motor's power, so it needs ${num(useful)} / ${good} = ${num(P)} W.`],
        [
          [useful, "That is what the lifting itself takes. The motor needs more, for a part is lost.", "one-of-two", `${num(flow)} × 9.8 × ${h} = ${num(useful)} W`],
          [useful * good, "You took a share of the useful power. The motor must have more than that, not less, so divide.", "wrong-place", `${num(useful)} × ${good} = ${num(useful * good)}`],
          ...(min ? [[P * 60, "That is for a whole minute. Power is the work of one second.", "power-is-energy", `${num(flow * 60)} × 9.8 × ${h} / ${good} = ${num(P * 60)}`] as Wrong] : [[P / g, "You used the kilograms as a force. Each of them has to be lifted with 9.8 N.", "unit-slip", `${num(flow)} × ${h} / ${good} = ${num(P / g)}`] as Wrong]),
        ],
        [`${min ? `In one second ${num(flow * 60)} / 60 = ${num(flow)} kg are lifted.` : `Follow one second: ${num(flow)} kg are lifted.`}`, `Their height costs m g h = ${num(flow)} × 9.8 × ${h} = ${num(useful)} J in each second, so ${num(useful)} W.`, `That is ${good * 100}% of what the motor takes: ${good} × P = ${num(useful)}.`, `P = ${num(useful)} / ${good} = ${num(P)} W.`],
        "There is no single thing to follow here, only a stream. So follow one second of it.",
        () => solve((p) => { let left = p * 100 * good; for (let i = 0; i < 1000; i++) left -= (flow * 100 * g * h) / 1000; return left; }, 0, 1e6),
      );
    },
  },
  {
    id: "chop", name: "Adding up a force that changes",
    spot: "A spring is stretched, a rope gets lighter as it comes up, or a force grows or fades along the way. Force times distance does not say which force.",
    teach: [
      "You shovel sand out of a pit that gets deeper and deeper. The first bucket comes up half a meter, the last one three meters. What do you ask for in payment? Not the last bucket times their number, and not the first one. You add up bucket after bucket. That is all an integral is: patient adding.",
      "Put it on squared paper. Along the bottom goes the way, and upward goes the force. One small step is a narrow strip, as wide as the step and as high as the force there. Its area is force times distance, the work of this step. All the strips together are the area under the curve.",
      "For a spring the curve is a straight line that starts at zero. The area is a triangle, half of the rectangle: ½ × k x × x = ½ k x². If the spring is already stretched when you begin, a small triangle is missing at the start: ½ k x₂² − ½ k x₁².",
      "For any other force that changes evenly, take the average of the first and the last value, times the way. When it does not change evenly, nothing helps but the strips, or a clever number whose change is just the work of each step.",
    ],
    see: {
      demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.4 }, sliders: ["displacement", "springConstant"] },
      guess: "Pulled out by 0.4 m, this spring stores ½ × 20 × 0.4² = 1.6 J, and the block comes through the middle at 1.79 m/s. Pull it out by 0.8 m. How fast will it be in the middle, and how much energy is that?",
      saw: "It comes through at 3.58 m/s, twice as fast. Twice the speed is four times the energy, 6.4 J. The spring was stretched twice as far with twice the force on average. Four times the work went in, and four times the energy came out.",
    },
    plan: [
      "How does the force go along the way: steady, evenly growing, or otherwise? Sketch it.",
      "Turn centimeters into meters.",
      "Evenly from zero: half of the last force times the way, which for a spring is ½ k x².",
      "Evenly between two values: their average times the way.",
      "Otherwise: strips. Check that the result lies between the smallest and the largest force times the way.",
    ],
    say: {
      ask: "To hold a spring at 10 cm I need 20 N. Why did it not take 20 N × 0.1 m = 2 J to stretch it that far?",
      points: ["The force was 20 N only at the very end", "At the beginning it was zero, and it grew evenly", "So on average it was 10 N", "10 N × 0.1 m makes 1 J, and that is ½ k x²"],
      model: "Because I did not pull with 20 N all the way. At the beginning the spring hardly pulls at all, and only at the last moment do I need the whole 20 N. The force grows evenly from nothing to 20, so on average it was 10 N. Over 0.1 m that is 1 J. In the graph it is the triangle under the line, half of the rectangle.",
    },
    step: "Stretch a spring in four steps",
    before: { lesson: "describing-motion", what: "adding up many small steps, and the area under a curve" },
    make: (r, level) => {
      const [thing, k, ways] = r.pick([["The spring of a toy gun", 400, [4, 5, 6, 8]], ["A screen door spring", 150, [10, 20, 30, 40]], ["A trampoline spring", 5000, [2, 4, 5, 6]], ["The spring of a pinball machine", 250, [4, 6, 8, 10]], ["A bungee cord", 80, [50, 100, 150]], ["An exercise band", 200, [20, 30, 40, 50]], ["A car spring", 30000, [2, 3, 4, 5]]] as const), cm = r.pick(ways), x = cm / 100;
      const strips = (from: number, to: number) => area((s) => k * s, from, to);
      if (level === 1) {
        const E = 0.5 * k * x * x;
        if (r.chance(0.6)) return typed(
          `${thing} has a stiffness of ${num(k)} N/m. How much energy does it store when it is stretched or pressed by ${cm} cm?`,
          ["J", "½ k x², with x in meters."],
          [E, `${cm} cm is ${num(x)} m. ½ × ${num(k)} × ${num(x)}² = ${num(E)} J.`],
          [
            [2 * E, "You used the force at the end for the whole way. It began at zero, so on average it was half of that.", "last-value", `${num(k)} × ${num(x)} = ${num(k * x)} N`, `${num(k * x)} × ${num(x)} = ${num(2 * E)}`],
            [k * x, "That is the force at the end, in newtons. The energy is what adds up along the way.", "stopped-early", `${num(k)} × ${num(x)} = ${num(k * x)} N`],
            [0.5 * k * x, "The stretch was not squared. It counts twice: for the way, and for how strong the force becomes.", "evenly", `½ × ${num(k)} × ${num(x)} = ${num(0.5 * k * x)}`],
            [0.5 * k * cm * cm, `You left the ${cm} in centimeters. Squared, that is 10,000 times too much.`, "unit-slip", `½ × ${num(k)} × ${cm}² = ${num(0.5 * k * cm * cm)}`],
          ],
          [`Turn the way into meters: ${cm} cm = ${num(x)} m.`, `At the end it pulls with ${num(k)} × ${num(x)} = ${num(k * x)} N, and on average with half of that, ${num((k * x) / 2)} N.`, `Times the way: ${num((k * x) / 2)} × ${num(x)} = ${num(E)} J.`],
          `That would lift a small apple by ${num(E, 2)} m.`,
          () => strips(0, x),
        );
        const n = r.pick([2, 3, 4]);
        return typed(
          `To stretch a spring by ${cm} cm took ${num(E)} J. How much does it take to stretch the same spring by ${cm * n} cm, from rest?`,
          ["J", `The way is ${n} times as long. And the force?`],
          [E * n * n, `The energy goes with the square of the stretch: ${n}² = ${n * n}, and ${n * n} × ${num(E)} = ${num(E * n * n)} J.`],
          [
            [E * n, "You let the energy grow evenly. But the farther you pull, the harder it gets.", "evenly", `${n} × ${num(E)} = ${num(E * n)}`],
            [n * n, "That is the factor. Now take it times the first energy.", "stopped-early", `${n}² = ${n * n}`],
            [E * (n * n - 1), `That is only what comes on top of the first ${cm} cm. Asked is the whole way from rest.`, "one-of-two", `${num(E * n * n)} − ${num(E)} = ${num(E * (n * n - 1))}`],
          ],
          [`The way is ${n} times as long, and the average force is ${n} times as large.`, `Together ${n} × ${n} = ${n * n} times the work: ${num(E * n * n)} J.`],
          "In the graph the triangle gets larger in both directions.",
          () => (E * strips(0, n * x)) / strips(0, x),
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const more = r.pick(ways), x2 = x + more / 100, W = 0.5 * k * (x2 * x2 - x * x);
          return typed(
            `${thing} with k = ${num(k)} N/m is already stretched or pressed by ${cm} cm. How much work does it take to go on to ${cm + more} cm?`,
            ["J", "At the start it holds ½ k x² already. How much does it hold at the end?"],
            [W, `½ × ${num(k)} × ${num(x2)}² − ½ × ${num(k)} × ${num(x)}² = ${num(0.5 * k * x2 * x2)} − ${num(0.5 * k * x * x)} = ${num(W)} J.`],
            [
              [0.5 * k * (more / 100) ** 2, `You counted the ${more} cm as if they began at rest. But the spring pulls hard from the first moment.`, "one-of-two", `½ × ${num(k)} × ${num(more / 100)}² = ${num(0.5 * k * (more / 100) ** 2)}`],
              [0.5 * k * x2 * x2, `That is the work for the whole way from rest. The first ${cm} cm are paid already.`, "one-of-two", `½ × ${num(k)} × ${num(x2)}² = ${num(0.5 * k * x2 * x2)}`],
              [(k * x2 * more) / 100, "You used the largest force for the whole way. It was smaller at the beginning.", "last-value", `${num(k * x2)} × ${num(more / 100)} = ${num((k * x2 * more) / 100)}`],
              [(k * x * more) / 100, "You used the force at the start for the whole way. It grows while you go on.", "last-value", `${num(k * x)} × ${num(more / 100)} = ${num((k * x * more) / 100)}`],
            ],
            [`At ${cm} cm it holds ½ × ${num(k)} × ${num(x)}² = ${num(0.5 * k * x * x)} J.`, `At ${cm + more} cm it holds ½ × ${num(k)} × ${num(x2)}² = ${num(0.5 * k * x2 * x2)} J.`, `The difference is the work: ${num(W)} J.`, `Or with the average force: (${num(k * x)} + ${num(k * x2)}) / 2 × ${num(more / 100)} = ${num(W)} J.`],
            "Each further centimeter costs more than the one before.",
            () => strips(x, x2),
          );
        }
        if (kind === 1) {
          const [what, m1, m2, h] = r.pick([["A bucket leaks while it is pulled up out of a well. At the bottom it holds, with the bucket itself,", r.pick([12, 14, 15]), r.pick([6, 8, 10]), r.pick([8, 10, 12, 15])], ["A sack of sand has a hole while it is hoisted to a roof. At the bottom it weighs in at", r.pick([20, 25, 30]), r.pick([12, 15, 18]), r.pick([5, 6, 8, 10])], ["A hot-air balloon lifts a basket and drops sand evenly on the way. At the start basket and sand are", r.pick([400, 450]), r.pick([300, 350]), r.pick([20, 30, 50])]] as const), W = ((m1 + m2) / 2) * g * h;
          return typed(
            `${what} ${m1} kg, and ${h} m higher only ${m2} kg are left. It gets lighter evenly on the way. How much work did it take to lift it?`,
            ["J", "The force falls evenly from the first value to the last. What is it on average?"],
            [W, `On average ${num((m1 + m2) / 2)} kg are lifted: ${num((m1 + m2) / 2)} × 9.8 × ${h} = ${num(W)} J.`],
            [
              [m1 * g * h, "You lifted the full load all the way. On the way it got lighter.", "last-value", `${m1} × 9.8 × ${h} = ${num(m1 * g * h)}`],
              [m2 * g * h, "You used what arrived at the top. Lower down it was heavier.", "last-value", `${m2} × 9.8 × ${h} = ${num(m2 * g * h)}`],
              [((m1 + m2) / 2) * h, "You used the kilograms as a force. Each of them takes 9.8 N.", "unit-slip", `${num((m1 + m2) / 2)} × ${h} = ${num(((m1 + m2) / 2) * h)}`],
              [(m1 + m2) * g * h, "You added the two loads and did not halve the sum.", "last-value", `${m1 + m2} × 9.8 × ${h} = ${num((m1 + m2) * g * h)}`],
            ],
            [`At the bottom it takes ${m1} × 9.8 = ${num(m1 * g)} N, at the top ${m2} × 9.8 = ${num(m2 * g)} N.`, `The force falls evenly, so on average it is (${num(m1 * g)} + ${num(m2 * g)}) / 2 = ${num(((m1 + m2) / 2) * g)} N.`, `Times ${h} m: ${num(W)} J.`],
            "In the graph this is a rectangle with a slanted roof. Its area is the average height times the width.",
            () => area((y) => (m1 + ((m2 - m1) * y) / h) * g, 0, h),
          );
        }
        const n = r.pick([4, 5, 8, 10]), far = r.pick([0.2, 0.4, 0.5, 1, 2]), stiff = r.pick([50, 100, 200, 400]), low = r.chance(0.5), step = far / n, exact = 0.5 * stiff * far * far, sum = exact * (1 + (low ? -1 : 1) / n);
        return typed(
          `A spring with k = ${stiff} N/m is stretched by ${num(far)} m. You add up the work in ${n} equal steps, and in each step you take the force at its ${low ? "start" : "end"}. What do you get?`,
          ["J", `Each step is ${num(step)} m long. Write down the ${n} forces and add them.`],
          [sum, `The forces go up by ${num(stiff * step)} N from step to step. ${low ? "From 0" : `From ${num(stiff * step)}`} on they add up to ${num(sum / step)} N, and times ${num(step)} m that is ${num(sum)} J.`],
          [
            [exact, `That is the true work. With ${n} steps you get a bit ${low ? "less" : "more"}, because each step has the ${low ? "smallest" : "largest"} force it can have.`, "stopped-early", `½ × ${stiff} × ${num(far)}² = ${num(exact)}`],
            [exact * (1 + (low ? 1 : -1) / n), `You took the force at the ${low ? "end" : "start"} of each step.`, "last-value", `${num(exact * (1 + (low ? 1 : -1) / n))} J`],
            [stiff * far * far, "You took the last force for all of the steps.", "last-value", `${num(stiff * far)} × ${num(far)} = ${num(stiff * far * far)}`],
          ],
          [`One step is ${num(far)} / ${n} = ${num(step)} m, and from one to the next the force grows by ${stiff} × ${num(step)} = ${num(stiff * step)} N.`, `At the ${low ? "start" : "end"} of the steps it is ${num(low ? 0 : stiff * step)}, ${num((low ? 1 : 2) * stiff * step)}, ${num((low ? 2 : 3) * stiff * step)} and so on, up to ${num((low ? n - 1 : n) * stiff * step)} N.`, `Added up that is ${num(sum / step)} N. Times ${num(step)} m: ${num(sum)} J.`],
          `The truth is ${num(exact)} J. With ten times as many steps, only a tenth of this error would be left.`,
          () => { let total = 0; for (let i = 0; i < n; i++) total += stiff * (i + (low ? 0 : 1)) * step * step; return total; },
        );
      }
      const kind = r.pick([0, 0, 1, 1, 2]);
      if (kind === 0) {
        const [gun, stiff, m, press] = r.pick([["A toy gun shoots a foam ball", 400, r.pick([0.01, 0.02, 0.025]), r.pick([3, 4, 5, 6])], ["A pinball machine shoots its steel ball", 250, 0.08, r.pick([4, 5, 6, 8])], ["On a level track a spring shoots off a cart", r.pick([100, 200, 400]), r.pick([0.25, 0.5, 1]), r.pick([5, 10, 15])], ["A slingshot shoots a pebble", r.pick([300, 400]), r.pick([0.01, 0.015, 0.02]), r.pick([15, 20])]] as const), s = press / 100, v = s * Math.sqrt(stiff / m), E = 0.5 * stiff * s * s;
        return typed(
          `${gun} of ${num(m)} kg. Its spring or band has k = ${stiff} N/m and is drawn back by ${press} cm. All of its energy goes into the shot. With what speed does the shot leave?`,
          ["m/s", "What the spring holds, ½ k x², becomes ½ m v²."],
          [v, `It holds ½ × ${stiff} × ${num(s)}² = ${num(E)} J. From ½ × ${num(m)} × v² = ${num(E)} follows v = ${num(v)} m/s.`],
          [
            [v * v, "That is v². The root is still missing.", "stopped-early", `2 × ${num(E)} / ${num(m)} = ${num(v * v)}`],
            [v * Math.SQRT2, "You used the largest force of the spring for the whole way. It fades to zero while the spring lets go.", "last-value", `${num(stiff * s)} × ${num(s)} = ${num(2 * E)} J`, `√(2 × ${num(2 * E)} / ${num(m)}) = ${num(v * Math.SQRT2)}`],
            [v / Math.SQRT2, "The ½ in ½ m v² is missing.", "last-value", `√(${num(E)} / ${num(m)}) = ${num(v / Math.SQRT2)}`],
            [(stiff * s) / m, "That is the acceleration at the first moment, force divided by mass. It is no speed.", "stopped-early", `${num(stiff * s)} / ${num(m)} = ${num((stiff * s) / m)}`],
          ],
          [`Drawn back by ${num(s)} m, it holds ½ × ${stiff} × ${num(s)}² = ${num(E)} J.`, `All of that becomes ½ m v²: ½ × ${num(m)} × v² = ${num(E)}.`, `v² = 2 × ${num(E)} / ${num(m)} = ${num(v * v)}.`, `v = ${num(v)} m/s.`],
          `Draw it back twice as far, and it flies off twice as fast.`,
          () => { const w = Math.sqrt(stiff / m); return moving({ x: -s }, (b) => [(-stiff * b.x) / m, 0], (b) => b.x >= 0, 1 / (w * 3000)).vx; },
        );
      }
      if (kind === 1) {
        const m = r.pick([50, 60, 70, 80]), h = r.pick([0.5, 0.7, 0.8, 1, 1.2, 1.5, 2]), s = r.pick([0.4, 0.5, 0.6, 0.7, 0.8]), k2 = (2 * m * g * (h + s)) / (s * s), who = r.pick(PEOPLE);
        // A longer fall onto so stiff a cloth would press harder than anybody could stand.
        if (h > 2.6 * s) return null;
        return typed(
          `${who}, ${m} kg, drops ${num(h)} m onto a trampoline and pushes it down by ${num(s)} m before coming to rest for an instant. Think of the trampoline as one spring. How large is its stiffness k?`,
          ["N/m", "Where has all of m g × (whole way down) gone at the lowest point? And how long is the whole way?"],
          [k2, `Down to the lowest point it is ${num(h)} + ${num(s)} = ${num(h + s)} m. So ½ k × ${num(s)}² = ${m} × 9.8 × ${num(h + s)} = ${num(m * g * (h + s))} J, and k = ${num(k2)} N/m.`],
          [
            [(2 * m * g * h) / (s * s), `You stopped the fall at the cloth. While it gives way, gravity goes on paying for ${num(s)} m more.`, "one-of-two", `${m} × 9.8 × ${num(h)} = ${num(m * g * h)} J`, `2 × ${num(m * g * h)} / ${num(s)}² = ${num((2 * m * g * h) / (s * s))}`],
            [k2 / 2, "The ½ is missing. The trampoline pushes hard only at the end, so on average half as hard.", "last-value", `${num(m * g * (h + s))} / ${num(s)}² = ${num(k2 / 2)}`],
            [(m * g) / s, "You set the push equal to the weight. But at the lowest point it is much larger, or it could not throw anybody up again.", "one-of-two", `${m} × 9.8 / ${num(s)} = ${num((m * g) / s)}`],
          ],
          [`At the top and at the lowest point the speed is zero. So all the m g h has gone into the spring.`, `The whole way down is ${num(h)} + ${num(s)} = ${num(h + s)} m: ${m} × 9.8 × ${num(h + s)} = ${num(m * g * (h + s))} J.`, `½ × k × ${num(s)}² = ${num(m * g * (h + s))}, and ½ × ${num(s)}² = ${num((s * s) / 2)}.`, `k = ${num(m * g * (h + s))} / ${num((s * s) / 2)} = ${num(k2)} N/m.`],
          `At the lowest point it pushes with ${num(k2 * s, 2)} N, ${num((k2 * s) / (m * g), 2)} times the weight.`,
          // Another way: fall in small steps and look for the stiffness that stops the fall at the right depth.
          () => solve((q) => { const b = moving({ vy: Math.sqrt(2 * g * h) }, (p) => [0, g - (q * p.y) / m], (p) => p.vy <= 0, 0.0002); return s - b.y; }, k2 / 5, k2 * 5),
        );
      }
      const c = r.pick([2, 3, 5, 6, 10, 12, 20, 30]), far = r.pick([2, 3, 4, 5, 6]), end = c * far * far, W = (c * far ** 3) / 3;
      return typed(
        `The force that holds something back grows with the square of the way: F = ${c} x², in newtons and meters. How much work does it take to push it from x = 0 to x = ${far} m? You can add up strips by hand, or look for a number whose slope is ${c} x².`,
        ["J", `The slope of x³ is 3 x². So which number has the slope ${c} x²?`],
        [W, `The number ${c} x³ / 3 has the slope ${c} x². At the end it is ${c} × ${far ** 3} / 3 = ${num(W)}, and at the start zero.`],
        [
          [(c * far ** 3) / 2, "You took half of the last force as the average. That holds only if the force grows evenly. This one stays small for a long time and then shoots up.", "last-value", `½ × ${end} × ${far} = ${num((c * far ** 3) / 2)}`],
          [c * far ** 3, "You used the last force for the whole way.", "last-value", `${end} × ${far} = ${num(c * far ** 3)}`],
          [end, "That is the force at the end, in newtons, and not the work.", "stopped-early", `${c} × ${far}² = ${end}`],
          [2 * c * far, "You took the slope of the force. Adding up goes the other way: the force must be the slope.", "wrong-place", `2 × ${c} × ${far} = ${2 * c * far}`],
        ],
        ["The force changes, and not evenly. So neither the last value nor half of it will do.", `Look for a number that grows in each small step by just ${c} x² times the step. Its slope has to be ${c} x².`, `The slope of x³ is 3 x². So ${c} x³ / 3 does it.`, `The work is the change of this number: ${c} × ${far ** 3} / 3 − 0 = ${num(W)} J.`],
        `Compare: a steady ${end} N would make ${num(c * far ** 3)} J. Under this curve lies exactly a third of that rectangle.`,
        () => area((q) => c * q * q, 0, far),
      );
    },
  },
  {
    id: "debt", name: "The debt of gravity, pair by pair",
    spot: "Something climbs far from a planet or falls in from far away, a stored energy is below zero, an escape speed is asked for, or several bodies pull on each other.",
    teach: [
      "Imagine a well that gets wider and flatter toward the top. Deep down each step up is hard, and near the rim you hardly feel the climb. Every kilogram on the ground stands at the bottom of such a well. To get all the way out costs 62.6 million joules. So we say that it owes this much, and write U = −62.6. The rim, very far away, is the zero.",
      "Go to twice the distance from the center, and the debt is half. At ten times it is a tenth: U = −G M m / r. It is 1/r and not 1/r², because it is the pull, 1/r², added up along the way. For a climb you pay the difference between the two debts.",
      "Motion can pay. Give a stone ½ v² for each kilogram. If that is less than its debt, it climbs until the money is gone, and falls back. If it is exactly 62.6 million, it just gets out, and that takes 11.2 km/s. If it is more, some speed is left over at the end.",
      "The debt belongs to the gap between two bodies, and not to one of them. With three bodies there are three gaps, with four there are six. Count the pairs, not the bodies.",
    ],
    see: {
      demo: { plot: "escape" },
      guess: "At 8 km/s a stone turns back at 2.0 Earth radii from the center. At 10 km/s it has a quarter more speed. Will it get a quarter farther, or how far? Then try 11 and 11.3 km/s.",
      saw: "At 10 km/s it gets out to 5.0 Earth radii, and at 11 km/s to about 30. At 11.3 it never comes back. The closer the total energy comes to zero, the farther out lies the point where it turns. A small gain in speed makes a huge difference there.",
    },
    plan: [
      "Measure every distance from the center. Height above the ground plus radius.",
      "Write down the debt at the start and at the end: −62.6 million J per kilogram for the Earth, divided by r in Earth radii.",
      "½ v² + U is the same all the way, if no engine runs and there is no air.",
      "For an escape set the total to zero. The mass cancels.",
      "For several bodies write down each pair once, with its own distance.",
    ],
    say: {
      ask: "How can it be that you can climb away from the Earth for ever, but the whole climb costs only a finite amount?",
      points: ["The pull gets weaker with the square of the distance", "So each further kilometer costs less than the one before", "All the costs together come closer and closer to a fixed sum", "For each kilogram on the ground that is about 63 million joules"],
      model: "The higher I get, the weaker the pull, and it fades quickly, with the square of the distance. So each new kilometer costs less than the last one. Far out, a million kilometers cost almost nothing. When I add them all up, the sum comes closer and closer to 63 million joules for each kilogram, but never goes beyond. If I have that much at the start, I never have to come back.",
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
            `There are ${n} ${what}, and each one pulls on every other. How many terms −G m₁ m₂ / r are there in the stored energy?`,
            ["terms", "One term for each pair. How many partners does each one have, and how often does each pair come up?"],
            [(n * (n - 1)) / 2, `Each has ${n - 1} partners. ${n} × ${n - 1} = ${n * (n - 1)} counts every pair twice, so there are ${(n * (n - 1)) / 2}.`],
            [
              [n * (n - 1), "You counted every pair from both of its ends. There is only one gap between two bodies.", "counted-twice", `${n} × ${n - 1} = ${n * (n - 1)}`],
              [n, "You took one term for each body. But the energy belongs to the gaps between them.", "one-of-two", `${n} bodies, ${n} terms`],
              [n * n, "You also let each one pull on itself, and you counted the pairs twice.", "counted-twice", `${n} × ${n} = ${n * n}`],
              [n - 1, "Those are the partners of a single one. The others have pairs among themselves as well.", "stopped-early", `${n} − 1 = ${n - 1}`],
            ],
            [`Each of the ${n} has ${n - 1} partners. That makes ${n} × ${n - 1} = ${n * (n - 1)}.`, `But the pair of A and B was counted once at A and once at B. So halve it: ${(n * (n - 1)) / 2}.`],
            "It is the same as handshakes in a room, when everybody greets everybody.",
            () => { let pairs = 0; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) pairs++; return pairs; },
          );
        }
        const n = r.pick([2, 4, 5, 8, 10, 20]), U = -DEBT / n;
        if (kind === 1) return typed(
          `On the ground every kilogram has the stored energy −62.6 million J, if we count zero very far away. How large is it for a kilogram ${n} Earth radii from the center of the Earth? Give it with its sign.`,
          ["million J", "U = −G M m / r. By what factor has r changed?"],
          [U, `The distance is ${n} times as large, so the debt is ${n} times smaller: −62.6 / ${n} = ${num(U)} million J.`],
          [
            [-U, "The size is right. But it is still in the well and owes this much, so it is below zero.", "lost-minus", `62.6 / ${n} = ${num(-U)}`],
            [-DEBT / (n * n), "You used the square. The force goes with 1/r², but the energy is that force added up along the way, and it goes with 1/r.", "point-rule", `−62.6 / ${n}² = ${num(-DEBT / (n * n))}`],
            [-DEBT * n, "You multiplied. Farther out the debt must be smaller.", "wrong-place", `−62.6 × ${n} = ${num(-DEBT * n)}`],
          ],
          [`U = −G M m / r. On the ground r is one Earth radius, and that gives −62.6.`, `At ${n} radii it is −62.6 / ${n} = ${num(U)} million J.`],
          "It is higher than on the ground, because it is closer to zero.",
          () => -DEBT + climb(1, n),
        );
        const pairs = r.pick([[-62.6, -31.3], [-62.6, -12.5], [-60, -20], [-31, -10], [-20, -5], [-40, -8], [-15, -3], [-50, -30]] as const), out = r.chance(0.5), [a, b] = out ? pairs : [pairs[1], pairs[0]], gain = round(b - a, 4);
        return choice(
          `The stored energy of each kilogram of ${thing} goes from ${num(a)} to ${num(b)} million J. What has happened? The numbers count from zero very far away.`,
          (q) => `It is ${q > 0 ? "farther out" : "closer in"}, and U has ${q > 0 ? "risen" : "fallen"} by ${num(Math.abs(q))} million J`,
          [gain, `${num(b)} is ${out ? "closer to zero, so higher up" : "farther below zero, so deeper down"}. The difference is ${num(b)} − (${num(a)}) = ${num(gain)}.`],
          [
            [-gain, `You compared the numbers without their minus. Owing ${num(Math.abs(b))} is ${out ? "better" : "worse"} than owing ${num(Math.abs(a))}.`, "debt-misread", `${num(Math.abs(b))} is ${out ? "less" : "more"} than ${num(Math.abs(a))}.`],
            [Math.sign(gain) * round(Math.abs(a) + Math.abs(b), 4), "The direction is right. But both numbers are on the same side of zero, so the step between them is their difference.", "lost-minus", `${num(Math.abs(a))} + ${num(Math.abs(b))} = ${num(Math.abs(a) + Math.abs(b))}`],
            [-Math.sign(gain) * round(Math.abs(a) + Math.abs(b), 4), "Mark both numbers on an upright line with zero at the top, and look at the step between them.", "debt-misread", `${num(Math.abs(a))} + ${num(Math.abs(b))} = ${num(Math.abs(a) + Math.abs(b))}`],
          ],
          [`Draw an upright line, zero at the top. ${num(a)} and ${num(b)} are both below it, and ${num(b)} is ${out ? "higher" : "lower"}.`, `The step is ${num(b)} − (${num(a)}) = ${num(gain)} million J. ${out ? "Up means farther out." : "Down means closer in."}`],
          out ? "Somebody had to pay for that: an engine, or its own motion." : "What it lost in height it may have gained in speed.",
          () => { const far = (u: number) => DEBT / -u; return climb(far(a), far(b)); },
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const h = r.pick([0.25, 0.5, 1, 1.5, 2, 3, 4, 5, 9]), n = 1 + h, W = DEBT * (1 - 1 / n), high = r.pick(["A research rocket", "A probe", "A capsule"]);
          return typed(
            `${high} is to climb from the ground to a height of ${num(h)} Earth radi${h === 1 ? "us" : "i"} above the ground. How much does that cost for each kilogram, without air and without any speed at the end? On the ground each kilogram owes 62.6 million J.`,
            ["million J", "How far is it from the center at the end? How large is the debt there?"],
            [W, `At the end it is ${num(n)} radii from the center and owes 62.6 / ${num(n)} = ${num(DEBT / n)}. The climb costs the difference, ${num(W)} million J.`],
            [
              [DEBT * h, "That is m g h with the full pull all the way up. But the pull fades quickly on the way.", "near-ground-rule", `62.6 × ${num(h)} = ${num(DEBT * h)}`],
              ...(h > 1 ? [[DEBT * (1 - 1 / h), `You took the height for the distance. The distance counts from the center, so it is ${num(n)} radii.`, "from-the-ground", `62.6 − 62.6 / ${num(h)} = ${num(DEBT * (1 - 1 / h))}`] as Wrong] : [[DEBT * h / (n * n), "You took the weak pull at the top for the whole way. Lower down it was stronger.", "last-value", `62.6 × ${num(h)} / ${num(n)}² = ${num((DEBT * h) / (n * n))}`] as Wrong]),
              [DEBT / n, "That is what it still owes up there. The climb is what it has paid off.", "stopped-early", `62.6 / ${num(n)} = ${num(DEBT / n)}`],
            ],
            [`From the center it is ${num(n)} Earth radii at the end, since the ground is already one radius out.`, `There it owes 62.6 / ${num(n)} = ${num(DEBT / n)} million J.`, `Paid off: 62.6 − ${num(DEBT / n)} = ${num(W)} million J.`],
            "Even a climb without end costs no more than 62.6.",
            () => climb(1, n),
          );
        }
        if (kind === 1) {
          const v = r.pick([4, 5, 6, 7, 8, 9, 9.5, 10, 10.5, 11]), T = (v * v) / 2, left = DEBT - T, far = DEBT / left;
          return typed(
            `A stone is thrown straight up from the ground at ${num(v)} km/s. Leave the air out. How far from the center of the Earth does it turn back, in Earth radii? Each kilogram owes 62.6 million J on the ground.`,
            ["Earth radii", "At the highest point it stands still, so all of its energy is U there."],
            [far, `Each kilogram starts with ½ × ${num(v * 1000)}² = ${num(T)} million J of motion. The total is ${num(T)} − 62.6 = −${num(left)}, and 62.6 / ${num(left)} = ${num(far, 4)}.`],
            [
              [T / 9.8 / 6.371, "That is m g h with the full pull all the way, and counted from the ground. The pull gets weaker, so it gets farther.", "near-ground-rule", `${num(T)} million / 9.8 = ${num(T / 9.8)} million m, or ${num(T / 9.8 / 6.371)} Earth radii`],
              [far - 1, "That is how high it gets above the ground. The question asks for the distance from the center.", "from-the-ground", `${num(far, 4)} − 1 = ${num(far - 1)}`],
              [DEBT / T, "You divided by the energy of motion at the start. At the top the total energy counts.", "wrong-place", `62.6 / ${num(T)} = ${num(DEBT / T)}`],
              [left, "That is what each kilogram still owes at the top. Now ask at which distance the debt is that large.", "stopped-early", `62.6 − ${num(T)} = ${num(left)}`],
            ],
            [`Start: ½ v² = ½ × ${num(v * 1000)}² = ${num(T)} million J, and U = −62.6 million J.`, `The total is ${num(T)} − 62.6 = −${num(left)} million J, all the way up.`, `At the top it stands still for an instant. There U is −${num(left)}.`, `U is −62.6 divided by the distance in radii. So the distance is 62.6 / ${num(left)} = ${num(far, 4)} Earth radii.`],
            v > 9.9 ? "Just below 11.2 km/s a little more speed carries it very much farther." : `That is ${num((far - 1) * 6371, 2)} km above the ground.`,
            () => solve((q) => climb(1, q) - T, 1.0001, 100),
          );
        }
        const [body, gg, R] = r.pick([["the Moon", 1.62, 1.74], ["Mars", 3.7, 3.39], ["Mercury", 3.7, 2.44], ["Venus", 8.9, 6.05], ["Saturn's moon Titan", 1.35, 2.57], ["Jupiter's moon Io", 1.8, 1.82], ["Jupiter's moon Europa", 1.31, 1.56], ["Uranus", 8.7, 25.6]] as const), v = Math.sqrt(2 * gg * R), rock = r.pick([["A pebble of 0.1 kg", 0.1], ["A probe of 500 kg", 500], ["A rocket of 20,000 kg", 20000]] as const);
        return typed(
          `${rock[0]} is to leave ${body} for good. The gravity at the surface is ${num(gg)} m/s², and the radius is ${num(R)} million m. How fast must it start, in km/s? Leave out any air.`,
          ["km/s", "The total energy must be just zero: ½ m v² = m g R."],
          [v, `v = √(2 g R) = √(2 × ${num(gg)} × ${num(R)} million) = ${num(v * 1000)} m/s, or ${num(v)} km/s.`],
          [
            [Math.sqrt(gg * R), "The 2 is missing. That is the speed for a circle close to the ground, and it is not enough to get away.", "last-value", `√(${num(gg)} × ${num(R)} million) = ${num(Math.sqrt(gg * R) * 1000)} m/s`],
            [2 * gg * R, "That is v², in millions. The root is still missing.", "stopped-early", `2 × ${num(gg)} × ${num(R)} = ${num(2 * gg * R)}`],
            [Math.sqrt((2 * gg) / R), "You divided by the radius. But a larger world with the same g is harder to leave, for its pull reaches farther out.", "wrong-place", `√(2 × ${num(gg)} / ${num(R)}) = ${num(Math.sqrt((2 * gg) / R))}`],
          ],
          [`To leave for good, the total energy must be zero: ½ m v² = G M m / R.`, `G M / R² is the g of ${body}, so G M / R is g R. The mass cancels.`, `v² = 2 × ${num(gg)} × ${num(R)} million = ${num(2 * gg * R)} million.`, `The root is ${num(v * 1000)} m/s, or ${num(v)} km/s.`],
          `A pebble and a rocket need the same speed. ${v < 11.2 ? "It is less than the 11.2 km/s of the Earth." : "It is more than the 11.2 km/s of the Earth."}`,
          () => { const bill = area((q) => gg * (R / q) ** 2, R, 2000 * R, 200000); return solve((s) => (s * s) / 2 - bill, 0.1, 100); },
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const near = r.pick([0.5, 0.6, 0.8, 1.2]), far = near * r.pick([2, 4, 5, 10]), esc = Math.sqrt((2 * 887) / near), v1 = Math.round(esc * r.pick([0.95, 0.97, 0.99])), v2 = v1 * v1 - 2 * 887 * (1 / near - 1 / far), v = Math.sqrt(v2);
        if (!(v2 > 9)) return null;
        return typed(
          `A comet goes ${v1} km/s when it is ${num(near)} Earth distances from the Sun. How fast is it when it is ${num(far)} Earth distances away? At one Earth distance, each kilogram owes the Sun G M / r = 887 million J.`,
          ["km/s", "½ v² + U is the same at both places. With v in km/s, ½ v² comes out in million joules for each kilogram."],
          [v, `½ v² = ½ × ${v1}² − 887 / ${num(near)} + 887 / ${num(far)} = ${num(v2 / 2)}, so v = ${num(v)} km/s.`],
          [
            [(v1 * near) / far, "You let the speed shrink evenly with the distance. It is the energies that have to balance.", "evenly", `${v1} × ${num(near)} / ${num(far)} = ${num((v1 * near) / far)}`],
            [Math.sqrt(v1 * v1 + 2 * 887 * (1 / near - 1 / far)), "You added the difference. Going out, gravity pulls back, and the comet pays with its speed.", "lost-minus", `√(${v1}² + 2 × 887 × (1 / ${num(near)} − 1 / ${num(far)})) = ${num(Math.sqrt(v1 * v1 + 2 * 887 * (1 / near - 1 / far)))}`],
            [v2 / 2, "That is ½ v² at the far place. Twice that, and then the root.", "stopped-early", `½ v² = ${num(v2 / 2)}`],
          ],
          [`At ${num(near)} Earth distances: ½ × ${v1}² = ${num((v1 * v1) / 2)}, and U = −887 / ${num(near)} = ${num(-887 / near, 4)}, in million J.`, `At ${num(far)} Earth distances U is −887 / ${num(far)} = ${num(-887 / far, 4)}. It has risen by ${num(887 / near - 887 / far, 4)}.`, `So ½ v² must have fallen by as much: ${num((v1 * v1) / 2)} − ${num(887 / near - 887 / far, 4)} = ${num(v2 / 2, 4)}.`, `v² = ${num(v2, 4)}, and v = ${num(v)} km/s.`],
          "Which way it flies does not matter for this. Only the distance from the Sun counts.",
          // Another way: let it fly straight out in small steps. In km/s and Earth distances the pull is 887 / r².
          () => moving({ x: near, vx: v1 }, (b) => [-887 / (b.x * b.x), 0], (b) => b.x >= far, near / v1 / 2000).vx,
        );
      }
      if (kind === 1) {
        const E = r.pick([6, 12, 24, 30, 60]), [count, shape, gaps] = r.pick([[3, "at the corners of a triangle with equal sides", [1, 1, 1]], [3, "in a straight row with equal gaps", [1, 1, 2]], [4, "in a straight row with equal gaps", [1, 1, 1, 2, 2, 3]], [4, "at the corners of a pyramid whose edges are all equally long", [1, 1, 1, 1, 1, 1]]] as const), total = gaps.reduce<number>((a, q) => a + 1 / q, 0) * E, next = gaps.filter((q) => q === 1).length;
        return typed(
          `${count === 3 ? "Three" : "Four"} equal lumps of rock float in space, ${shape}. To pull two neighbors apart, all the way out, takes ${E} J if no others are there. How much does it take to scatter all ${count} of them, each far away from all the others?`,
          ["J", "Write down every pair with its distance. At twice the distance a pair costs half."],
          [total, `The ${gaps.length} pairs cost ${gaps.map((q) => num(E / q)).join(" + ")} = ${num(total)} J.`],
          [
            [2 * total, "You counted every pair from both of its ends. There is only one gap between two lumps.", "counted-twice", `2 × ${num(total)} = ${num(2 * total)}`],
            ...(next * E !== total ? [[next * E, "You counted only the neighbors. The ones farther apart pull on each other as well.", "one-of-two", `${next} × ${E} = ${next * E}`] as Wrong, [gaps.length * E, "You counted all pairs at the full price. Those that are farther apart cost less.", "evenly", `${gaps.length} × ${E} = ${gaps.length * E}`] as Wrong] : [[count * E, "You took one price for each lump. But the energy belongs to the gaps between them.", "one-of-two", `${count} × ${E} = ${count * E}`] as Wrong]),
            [gaps.reduce<number>((a, q) => a + 1 / (q * q), 0) * E, "You let the price fall with the square of the distance. That is the force. The energy goes with 1/r.", "point-rule", `${gaps.map((q) => num(E / (q * q))).join(" + ")}`],
          ],
          [`Each pair has its own debt, −G m₁ m₂ / r. There are ${count} × ${count - 1} / 2 = ${gaps.length} pairs.`, next === gaps.length ? `All of them are equally far apart, so each costs ${E} J.` : `Neighbors cost ${E} J. At twice the gap a pair costs half${gaps.some((q) => (q as number) === 3) ? ", and at three times the gap a third" : ""}.`, `${gaps.map((q) => num(E / q)).join(" + ")} = ${num(total)} J.`],
          "Take them away one after the other, and it comes to the same. The first one costs the most.",
          // Another way: take the lumps away one by one, each against the pull of those that are left.
          () => { const at: [number, number, number][] = shape.includes("triangle") ? [[0, 0, 0], [1, 0, 0], [0.5, Math.sqrt(0.75), 0]] : shape.includes("pyramid") ? [[0, 0, 0], [1, 0, 0], [0.5, Math.sqrt(0.75), 0], [0.5, Math.sqrt(1 / 12), Math.sqrt(2 / 3)]] : Array.from({ length: count }, (_, i) => [i, 0, 0]); let sum = 0; while (at.length > 1) { const [x, y, z] = at.pop()!; for (const [a, b, c] of at) sum += E / Math.hypot(x - a, y - b, z - c); } return sum; },
        );
      }
      const v = r.pick([11.6, 12, 12.5, 13, 14, 15, 16, 17, 18, 20]), rest = Math.sqrt(v * v - 2 * DEBT);
      return typed(
        `${capital(thing)} leaves the Earth at ${num(v)} km/s, with its engine off from then on. Each kilogram owes 62.6 million J on the ground, and that is why it takes 11.2 km/s to get away. How fast is it still, very far from the Earth? Leave the Sun and the air out.`,
        ["km/s", "Work with energies, not with speeds. What is left of ½ v² when the debt is paid?"],
        [rest, `The energies are subtracted: ½ × ${num(v)}² − 62.6 = ${num((v * v) / 2)} − 62.6 = ${num((rest * rest) / 2)} million J. So v² = ${num(rest * rest)}, and ${num(rest)} km/s are left.`],
        [
          [v - 11.2, "You subtracted the speeds. The debt is an energy, and energies go with the square of the speed.", "evenly", `${num(v)} − 11.2 = ${num(v - 11.2)}`],
          [rest * rest, "That is v². The root is still missing.", "stopped-early", `${num(v * v)} − ${num(2 * DEBT)} = ${num(rest * rest)}`],
          [v, "No engine changes the speed any more, that is true. But gravity pulls back all the way out and takes its share.", "one-of-two", `Nothing slows it down: ${num(v)}`],
          [Math.sqrt(v * v + 2 * DEBT), "You added the debt. On the way out it has to be paid.", "lost-minus", `√(${num(v * v)} + ${num(2 * DEBT)}) = ${num(Math.sqrt(v * v + 2 * DEBT))}`],
        ],
        [`At the start each kilogram has ½ × ${num(v)}² = ${num((v * v) / 2)} million J of motion, with v in km/s.`, "It owes 62.6 million J, and pays that on the way out.", `Left: ${num((v * v) / 2)} − 62.6 = ${num((rest * rest) / 2)} million J.`, `v² = ${num(rest * rest)}, so v = ${num(rest)} km/s.`],
        v < 13.2 ? "A little more than the escape speed at the start leaves a lot at the end." : "It keeps much more than you might think from the difference of the two speeds.",
        // Another way: fly out in small steps to where next to nothing of the pull is left, and take off the last bit of debt.
        () => { const b = moving({ x: 1, vx: v }, (q) => [-DEBT / (q.x * q.x), 0], (q) => q.x >= 40, 0.0004); return Math.sqrt(b.vx * b.vx - (2 * DEBT) / b.x); },
      );
    },
  },
  {
    id: "sheet", name: "Adding up the pull of a flat sheet",
    spot: "Something wide and flat does the pulling: an endless sheet, a round disc, a layer of rock, or two sheets side by side.",
    teach: [
      "Hold your hand in front of a large poster that is lit evenly, and look at it through a paper tube. You see a round patch. Step back to twice the distance. The patch you see is twice as wide and twice as high, so it holds four times the poster. But light from each bit of it reaches you four times weaker. So the poster looks just as bright. That is why a white wall does not get darker when you step back.",
      "Gravity goes with 1/r² as light does. So an endless sheet pulls equally hard at every distance: 2π G σ on each kilogram, where σ is the mass on each square meter. Near or far makes no difference. Only how much is on each square meter counts.",
      "A real sheet ends somewhere. Then the rim is what you lose. If you are h above the middle and D away from the rim, you feel the share 1 − h/D. Very close to the middle, h/D is almost nothing and the sheet seems endless. Far away h and D are almost equal, and next to nothing is left.",
      "Several sheets? Each pulls as if it were alone, and the arrows add. Between two equal sheets they cancel. Outside they add up to twice as much.",
    ],
    see: {
      demo: { plot: "shapes" },
      guess: "The curves show an electric field, but gravity follows the same 1/r², so the shapes are the same. At distance 1 they all have the value 1. Go to distance 4. What is left for the point, for the long wire and for the flat sheet?",
      saw: "The point has a sixteenth left, about 0.06, the wire a quarter, 0.250, and the sheet all of it, 1.000. The more the thing stretches out sideways, the more of it comes into view when you step back.",
    },
    plan: [
      "How large does the thing look from where you are? If it fills half of the view, treat it as endless.",
      "Endless: 2π G σ, at any distance.",
      "A round disc, over its middle: find D, the way to the rim, by Pythagoras. The share is 1 − h/D.",
      "A hole in the middle: take away the disc that would fill the hole.",
      "Several sheets: add the arrows, each with its direction.",
    ],
    say: {
      ask: "How can the pull stay the same when you go twice as far away from a flat sheet?",
      points: ["Each kilogram of the sheet pulls only a quarter as hard from twice the distance", "But through the same narrow cone you now see four times as much of the sheet", "Four times a quarter is one", "It stops being true when the edge of the sheet comes into view"],
      model: "Each bit of rock does pull more weakly from farther away, a quarter as hard at twice the distance. But I look at the sheet through some narrow cone. At twice the distance this cone covers four times as much of the sheet. Four times the rock, each kilogram a quarter as strong: that comes out the same. It works as long as there is more sheet to come into view, so as long as I do not see the edge.",
    },
    step: "The pull of a big flat sheet",
    before: { lesson: "gravity", what: "how the pull of a point falls off with the square of the distance" },
    make: (r, level) => {
      /** The pull straight toward a round disc, as a share of an endless sheet, added up ring by ring. */
      const rings = (h: number, from: number, to: number) => area((q) => (h * q) / (h * h + q * q) ** 1.5, from, to, 5000);
      const stuff = r.pick(["rock", "ice", "dust and stones", "sand"]);
      if (level === 1) {
        if (r.chance(0.5)) {
          const near = r.pick([10, 20, 30, 50, 100]), k = r.pick([2, 3, 4, 5]), away = r.chance(0.6), P = r.pick([0.2, 0.3, 0.5, 0.8, 1.2, 2, 3]);
          const [from, to] = away ? [near, near * k] : [near * k, near], other = away ? P / (k * k) : P * k * k, even = away ? P / k : P * k;
          return choice(
            `A flat sheet of ${stuff}, thousands of kilometers wide, floats in space. ${from} m above its middle it pulls each kilogram with ${num(P)} millinewtons. How hard does it pull ${to} m above the middle?`,
            (n) => `${num(n)} millinewtons`,
            [P, `Next to its width both distances are nothing, so the sheet looks endless, and its pull does not depend on the distance.`],
            [
              [other, `That is the rule for a point. Here ${away ? "stepping back brings more of the sheet into view" : "coming closer takes a part of the sheet out of view"}, and that makes up for the distance exactly.`, "point-rule", `${num(P)} ${away ? "/" : "×"} ${k}² = ${num(other)}`],
              [even, `There is no change at all. At ${fold(k)} the distance ${k * k} times as much of the sheet is in view, and each bit pulls ${k * k} times more weakly.`, "evenly", `${num(P)} ${away ? "/" : "×"} ${k} = ${num(even)}`],
            ],
            [`From ${fold(k)} the distance each bit pulls ${k * k} times more weakly.`, `But the same cone of your view then takes in ${k * k} times as much of the sheet.`, `The two cancel. It is ${num(P)} millinewtons in both places.`],
            "The Earth is no sheet, but close to the ground it is almost the same: ten meters up, your weight is the same to a few parts in a million.",
            () => { const R = 5e6, p = (h: number) => 1 - h / Math.hypot(h, R); return (P * p(to)) / p(from); },
          );
        }
        const a = r.pick([20, 30, 50, 60, 80]), k = r.pick([2, 3, 4]), b = a * k, place = r.pick(["between", "outside", "outside"]), P = r.pick([2, 3, 4, 5, 6]), Q = P + r.pick([1, 2, 3, 4]), W = place === "between" ? Q - P : Q + P;
        return typed(
          `Two very wide flat sheets stand side by side in space. Alone, the left one pulls each kilogram with ${P} units, and the right one with ${Q}. You float ${place === "between" ? `between them, ${a} m from the left one and ${b} m from the right one` : `to the right of both, ${a} m from the nearer one and ${b} m from the other`}. How many units is the total pull on each kilogram?`,
          ["units", "Does the distance matter for a wide sheet? And which way does each of them pull you?"],
          [W, place === "between" ? `The distances do not matter. The two pull in opposite directions: ${Q} − ${P} = ${W}.` : `The distances do not matter. Both are on your left, so both pull to the left: ${P} + ${Q} = ${W}.`],
          [
            [place === "between" ? Q + P : Q - P, place === "between" ? "You stand between them, so one pulls to the left and the other to the right." : "Both sheets are on the same side of you, so their pulls add up.", "lost-minus", place === "between" ? `${P} + ${Q} = ${P + Q}` : `${Q} − ${P} = ${Q - P}`],
            [Q, "That is the stronger one alone. The other one pulls as well, near or far.", "one-of-two", `${Q}`],
            [P, "That is the weaker one alone. The other one pulls as well, near or far.", "one-of-two", `${P}`],
          ],
          ["A sheet that looks endless pulls equally hard at any distance. So the meters are of no use here.", place === "between" ? `One pulls to the left, the other to the right: ${Q} − ${P} = ${W}, toward the right one.` : `Both pull to the left: ${P} + ${Q} = ${W}.`],
          "Two equal sheets would leave you floating between them.",
          () => { const R = 1e7, p = (h: number) => 1 - h / Math.hypot(h, R); const l = P * p(place === "between" ? a : b), q = Q * p(place === "between" ? b : a); return place === "between" ? q - l : q + l; },
        );
      }
      const [w, u, D] = r.pick([[4, 3, 5], [3, 4, 5], [12, 5, 13], [5, 12, 13], [15, 8, 17], [8, 15, 17], [24, 7, 25], [20, 21, 29], [21, 20, 29], [40, 9, 41], [35, 12, 37], [12, 35, 37]] as const);
      if (level === 2) {
        if (r.chance(0.6)) {
          const k = r.pick([1, 2, 3, 5, 10]), share = 100 * (1 - u / D), unit = r.pick(["km", "m"]);
          return typed(
            `You float ${num(u * k)} ${unit} above the middle of a flat round disc of ${stuff} with a radius of ${num(w * k)} ${unit}. What percent of the pull of an endless sheet do you feel?`,
            ["%", "First the distance D to the rim, by Pythagoras. Then 1 − h/D."],
            [share, `D = √(${num(u * k)}² + ${num(w * k)}²) = ${num(D * k)} ${unit}, and 1 − ${num(u * k)}/${num(D * k)} = ${num(share / 100)}, or ${num(share)}%.`],
            [
              [100 - share, "That is h/D, the part that is missing because the disc ends.", "stopped-early", `${num(u * k)} / ${num(D * k)} = ${num(u / D)}`],
              [100 * (1 - w / D), "You put the radius on top. Over the middle it is the height that is compared with the way to the rim.", "wrong-place", `1 − ${num(w * k)} / ${num(D * k)} = ${num(1 - w / D)}`],
              ...(u < w ? [[100 * (1 - u / w), "You compared the height with the radius. It has to be the slanted way to the rim.", "wrong-place", `1 − ${num(u * k)} / ${num(w * k)} = ${num(1 - u / w)}`] as Wrong] : []),
              [100, "The disc ends, and from here you see that it ends. So a part of the pull is missing.", "one-of-two", "A flat thing pulls equally hard at any distance: 100%"],
            ],
            [`The rim is √(${num(u * k)}² + ${num(w * k)}²) = ${num(D * k)} ${unit} away from you.`, `Adding up the rings gives the share 1 − h/D.`, `1 − ${num(u * k)} / ${num(D * k)} = 1 − ${num(u / D)} = ${num(1 - u / D)}.`, `That is ${num(share)}%.`],
            share > 60 ? "You are close to the middle, so the disc still looks nearly endless." : "From here the disc takes up only a part of your view, so much of the pull is missing.",
            () => 100 * rings(u, 0, w),
          );
        }
        const [rock, dens] = r.pick([["granite", 2.7], ["ice", 0.92], ["salt", 2.2], ["iron ore", 5], ["sandstone", 2.3]] as const), km = r.pick([0.5, 1, 2, 3, 4, 5]), sigma = dens * km, G = 6.67, P = (2 * Math.PI * G * sigma) / 100;
        return typed(
          `A wide flat layer of ${rock} is ${num(km)} km thick. Each cubic meter has ${num(dens)} tons, so there are ${num(sigma)} million kg on each square meter. How hard does the layer pull on 1 kg close to it, in millinewtons? G is 6.67 × 10⁻¹¹.`,
          ["millinewtons", "2π G σ. A millinewton is a thousandth of a newton."],
          [P, `2π × 6.67 × 10⁻¹¹ × ${num(sigma)} × 10⁶ = ${num(P / 1000)} N, which is ${num(P)} millinewtons.`],
          [
            [P / (2 * Math.PI), "The 2π is missing. It comes from all the directions in which you see the sheet, half a ball of them.", "one-of-two", `6.67 × 10⁻¹¹ × ${num(sigma)} × 10⁶ = ${num(P / 2 / Math.PI / 1000)} N`],
            [2 * P, "That would be 4π G σ, two sheets on the same side of you.", "wrong-place", `4π × 6.67 × 10⁻¹¹ × ${num(sigma)} × 10⁶ = ${num((2 * P) / 1000)} N`],
            [P / 1000, "That is in newtons. The question asks for millinewtons.", "unit-slip", `${num(P / 1000)} N`],
          ],
          [`On each square meter lie σ = ${num(sigma)} × 10⁶ kg.`, `A sheet that looks endless pulls each kilogram with 2π G σ.`, `2π × 6.67 × 10⁻¹¹ × ${num(sigma)} × 10⁶ = ${num(P / 1000)} N = ${num(P)} millinewtons.`],
          `The Earth pulls with 9,800 millinewtons, ${num(9800 / P, 2)} times as much. Still, people find ore and salt under the ground by such small differences.`,
          // Another way: a real disc, 1000 km in radius, seen from 1 m, ring by ring with rings that get wider outward.
          () => { let sum = 0; const n = 6000, top = Math.log(1e6), low = Math.log(1e-3); for (let i = 0; i < n; i++) { const q = Math.exp(low + ((i + 0.5) * (top - low)) / n), wide = (q * (top - low)) / n; sum += (G * 1e-11 * sigma * 1e6 * 2 * Math.PI * q * wide) / (1 + q * q) ** 1.5; } return sum * 1000; },
        );
      }
      if (r.chance(0.6)) {
        const [h, one, two] = r.pick([[12, [5, 13], [9, 15]], [12, [5, 13], [16, 20]], [12, [9, 15], [16, 20]], [12, [9, 15], [35, 37]], [12, [16, 20], [35, 37]], [8, [6, 10], [15, 17]], [15, [8, 17], [20, 25]], [15, [8, 17], [36, 39]], [24, [7, 25], [10, 26]], [24, [10, 26], [32, 40]], [24, [18, 30], [32, 40]]] as const), share = 100 * (h / one[1] - h / two[1]), k = r.pick([1, 2, 5]), unit = r.pick(["km", "m"]);
        if (share < 5) return null;
        return typed(
          `A flat round ring of ${stuff} floats in space, a disc with a hole in the middle. The hole has a radius of ${one[0] * k} ${unit}, the ring reaches out to ${two[0] * k} ${unit}. You are ${h * k} ${unit} above the middle. What percent of the pull of an endless sheet do you feel?`,
          ["%", "Think of a full disc, and take away the disc that would fill the hole. Or add up the drops of 1/r from the inner rim to the outer one."],
          [share, `The full disc would give 1 − ${h * k}/${two[1] * k}, and the missing one 1 − ${h * k}/${one[1] * k}. The difference is ${h * k}/${one[1] * k} − ${h * k}/${two[1] * k} = ${num(share / 100)}.`],
          [
            [100 * (1 - h / two[1]), "That is the full disc, without a hole.", "one-of-two", `1 − ${h * k}/${two[1] * k} = ${num(1 - h / two[1])}`],
            [100 * (1 - h / one[1]), "That is the disc that is not there, the one that would fill the hole.", "one-of-two", `1 − ${h * k}/${one[1] * k} = ${num(1 - h / one[1])}`],
            [100 * (2 - h / two[1] - h / one[1]), "You added the hole. It has to be taken away from the full disc.", "lost-minus", `${num(1 - h / two[1])} + ${num(1 - h / one[1])} = ${num(2 - h / two[1] - h / one[1])}`],
          ],
          [`To the outer rim it is √(${h * k}² + ${two[0] * k}²) = ${two[1] * k} ${unit}. A full disc would pull with the share 1 − ${h * k}/${two[1] * k} = ${num(1 - h / two[1])}.`, `To the inner rim it is √(${h * k}² + ${one[0] * k}²) = ${one[1] * k} ${unit}. The disc in the hole would have 1 − ${h * k}/${one[1] * k} = ${num(1 - h / one[1])}.`, `Take away what is not there: ${num(1 - h / two[1])} − ${num(1 - h / one[1])} = ${num(share / 100)}.`, `That is ${num(share)}%.`],
          "In the middle of the ring itself, at height zero, you would feel nothing: all the pulls cancel there.",
          () => 100 * rings(h, one[0], two[0]),
        );
      }
      const R = r.pick([10, 20, 30, 40, 50, 60, 80, 100, 200]), part = r.pick([0.5, 0.2, 0.4]), c = 1 - part, h = (R * c) / Math.sqrt(1 - c * c), unit = r.pick(["km", "m"]), who = r.pick(PEOPLE);
      return typed(
        `${who} floats above the middle of a flat round disc of ${stuff} with a radius of ${R} ${unit}, first very close to it and then slowly farther and farther out. At what height has the pull fallen to ${part * 100}% of what it was close up, in ${unit}?`,
        [unit, `The share is 1 − h/D. So how large is h/D now? Then Pythagoras.`],
        [h, `1 − h/D = ${part}, so h = ${num(c)} D. With D² = h² + ${R}² that gives h = ${R} × ${num(c)} / √(1 − ${num(c)}²) = ${num(h)} ${unit}.`],
        [
          [R * c, "You took the radius for the way to the rim. That way is slanted, and so it is longer.", "wrong-place", `${num(c)} × ${R} = ${num(R * c)}`],
          [R * Math.sqrt(1 / part - 1), "You used a rule for points, with the square of the distance. A disc looked at from nearby fades in another way.", "point-rule", `${R} × √(1 / ${part} − 1) = ${num(R * Math.sqrt(1 / part - 1))}`],
          [R * part, `You let the pull fall evenly with the height. It follows 1 − h/D, and the D changes too.`, "evenly", `${part} × ${R} = ${num(R * part)}`],
        ],
        [`Close to the middle the disc seems endless, so the pull there is 100%.`, `At the height h the share is 1 − h/D = ${part}. So h/D = ${num(c)}.`, `D² = h² + ${R}², and h² = ${num(c * c)} D². So D² (1 − ${num(c * c)}) = ${num(R * R)}, and D = ${num(R / Math.sqrt(1 - c * c), 4)} ${unit}.`, `h = ${num(c)} × ${num(R / Math.sqrt(1 - c * c), 4)} = ${num(h)} ${unit}.`],
        `As high above the middle as the radius is long, h/D is 1 / √2, and only about 29% is left. Such a disc looks endless only from much closer.`,
        () => solve((q) => rings(q, 0, R) - part, R / 50, R * 20),
      );
    },
  },
  {
    id: "shell", name: "Inside and outside a ball",
    spot: "You are inside a planet, in a shaft, in a hollow ball, or above the ground, and the question asks how strong gravity is there, or which part of the mass counts.",
    teach: [
      "Think of a planet as an onion. Wherever you are, some layers are below your feet and some are around and above you. The layers have a simple rule. A layer that you are outside of pulls as if all of its mass sat at the center. A layer that you are inside of does not pull at all.",
      "Why not at all? Stand inside a hollow ball, close to one wall. That wall is near, but there is only a little of it. On the other side the wall is far, but there is much more of it. Through the same double cone you see four times the area at twice the distance, and each bit pulls a quarter as hard. The two cancel, for every direction.",
      "So go down a shaft in an Earth that is equally dense all through. At a quarter of the radius from the center only the ball below you counts. It holds ¼ × ¼ × ¼ = 1/64 of the mass. But you are four times as close to the center, which makes each kilogram pull 16 times as hard. 16/64 is a quarter. It always comes out like that: gravity inside goes evenly with the distance from the center.",
      "Above the ground every layer is below you. Then the ball is as good as a point, and 1/r² holds, with r counted from the center.",
    ],
    see: {
      demo: { plot: "sphere" },
      guess: "The curves show the field of a ball of charge, but gravity has just the same shape. The ball has a radius of 1.5. Where is the pull strongest: at the center, at the surface or far outside? And what does the other curve show, with everything sitting on the surface?",
      saw: "It grows evenly from zero at the center to 1 at the surface, and outside it falls with 1/r². So it is strongest right at the surface. With everything on the surface there is nothing at all inside, and outside the two curves cannot be told apart.",
    },
    plan: [
      "Measure from the center: r = R + height, or r = R − depth.",
      "Which layers are you outside of? Only their mass counts.",
      "Take that mass as a point at the center: G M m / r².",
      "In an evenly dense ball the counting mass is the share (r / R)³, and gravity comes out as g × r / R.",
      "Test it: at the center nothing, at the surface the usual g.",
    ],
    say: {
      ask: "At the center of the Earth there is rock all around you. Why would you weigh nothing there?",
      points: ["All the layers of the Earth are around you, and none is below you", "A layer pulls on things outside of it, but not on things inside", "The pulls of opposite sides cancel in every direction", "The pressure of the rock would still be enormous"],
      model: "At the center I am inside all the layers at once. For every piece of rock that pulls me one way there is a matching piece on the opposite side that pulls me back. So nothing is left over, and I would float. That does not mean that it is comfortable there. The rock above still weighs something at its own place, and all of it together presses on the center.",
    },
    step: "Gravity at any depth",
    before: { lesson: "gravity", what: "the law of gravity, and what g at the surface has to do with the mass of the Earth" },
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
            `Suppose ${name} were equally dense all through. At the surface gravity is ${gg} m/s². How strong is it in a shaft, where the distance to the center is ${f} of the radius?`,
            ["m/s²", "Which part of the ball still counts, and how much closer are you to the center?"],
            [P, `Only the ball below counts. Gravity goes evenly with the distance from the center: ${f} × ${gg} = ${num(P)} m/s².`],
            [
              [gg / (f * f), "That would be right if all of the mass sat at the center. But the layers above you no longer pull.", "point-rule", `${gg} / ${f}² = ${num(gg / (f * f))}`],
              [gg * (1 - f), `You used the depth. What counts is how far you are from the center, ${f} of the radius.`, "from-the-ground", `${num(1 - f)} × ${gg} = ${num(gg * (1 - f))}`],
              [gg * f ** 3, "You counted the smaller mass only. But you are closer to it as well, and that makes it stronger again.", "one-of-two", `${f}³ × ${gg} = ${num(gg * f ** 3)}`],
            ],
            [`The ball below you holds the share ${f}³ of the mass. You are closer to its center, so each kilogram pulls 1/${f}² times as hard.`, `Together ${f}³ / ${f}² = ${f}. So gravity is ${f} × ${gg} = ${num(P)} m/s².`],
            "At the center it would be zero, and at the surface it is the usual value. In between it goes evenly.",
            () => gg * solid(f),
          );
        }
        if (kind === 1) {
          const [body, gg, R, unit] = r.pick([["the Earth", 9.8, 6400, "km"], ["the Moon", 1.62, 1740, "km"], ["Mars", 3.7, 3400, "km"]] as const), n = r.pick([0.5, 1, 1.5, 2, 3, 4]), h = R * n, P = gg / (1 + n) ** 2;
          return typed(
            `${capital(body)} has a radius of ${num(R)} ${unit}, and gravity at its surface is ${gg} m/s². How strong is it at a height of ${num(h)} ${unit} above the ground?`,
            ["m/s²", "How far is that from the center, counted in radii?"],
            [P, `From the center it is ${num(R)} + ${num(h)} = ${num(R + h)} ${unit}, ${num(1 + n)} times the radius. So ${gg} / ${num(1 + n)}² = ${num(P)} m/s².`],
            [
              ...(n !== 1 ? [[gg / (n * n), `You took the height for the distance. The ground is already one radius away from the center.`, "from-the-ground", `${gg} / ${num(n)}² = ${num(gg / (n * n))}`] as Wrong] : [[gg, "You took the height for the distance, and that is one radius, as on the ground. But up there it is two.", "from-the-ground", `${gg} / 1² = ${gg}`] as Wrong]),
              [gg / (1 + n), "The distance is right, but it comes in with its square.", "evenly", `${gg} / ${num(1 + n)} = ${num(gg / (1 + n))}`],
            ],
            [`From outside a round body pulls as if all its mass were at the center. So count from there: ${num(R + h)} ${unit} are ${num(1 + n)} radii.`, `Gravity goes with 1/r²: ${gg} / ${num((1 + n) ** 2)} = ${num(P)} m/s².`],
            "For something in orbit this pull bends the path. It is not gone up there.",
            () => gg * hollow(1, 1 + n),
          );
        }
        const [thing, skin, a, s] = r.pick([["An orange", "peel", r.pick([4, 5]), r.pick([0.5, 1, 2])], ["A round loaf of bread", "crust", r.pick([10, 12]), r.pick([1, 2, 3])], ["A round cheese", "rind", r.pick([5, 6, 8]), r.pick([1, 2])], ["A watermelon", "skin", r.pick([10, 12, 15]), r.pick([2, 3, 4])]] as const), where = r.pick(["right at one end", "from the middle", "close to one end"]), share = (100 * s) / (2 * a);
        if (!Number.isInteger((2 * a) / s)) return null;
        return typed(
          `${thing} is a ball with a radius of ${a} cm. You cut it into parallel slices, each ${num(s)} cm thick. What percent of all the ${skin} is on a slice ${where}?`,
          ["%", `How many such slices make up the whole width of ${2 * a} cm? Do slices near the ends carry less ${skin}?`],
          [share, `Every slice of the same thickness carries the same amount of ${skin}. ${s} of the ${2 * a} cm make ${num(share)}%.`],
          [
            [(100 * s) / a, "You divided by the radius. From end to end the ball measures twice that.", "one-of-two", `${s} / ${a} = ${num(s / a)}`],
            [where === "from the middle" ? 1.5 * share : share / 2, where === "from the middle" ? `The slice in the middle is larger around. But its strip of ${skin} is narrow, because the surface stands upright there.` : `Such a slice is smaller around. But its strip of ${skin} is wider, because the surface slopes there.`, "one-of-two", `A guess by eye: about ${num(where === "from the middle" ? 1.5 * share : share / 2)}%`],
          ],
          [`A ring near the end is shorter, but it slopes more, so its strip of ${skin} is wider. The two cancel exactly: 2π b × s × a / b = 2π a s.`, `So only the thickness counts: ${s} / ${2 * a} = ${num(share / 100)}, or ${num(share)}%.`],
          "It is hard to believe. Peel an orange that you have sliced, and weigh the pieces.",
          // Another way: add up the strips of a slice, each as long as its ring and as wide as the slanted piece.
          () => { const x0 = where === "from the middle" ? -s / 2 : where === "close to one end" ? a - 1.25 * s : a - s; let sum = 0; const n = 20000; for (let i = 0; i < n; i++) { const p = x0 + (i * s) / n, q = p + s / n, b = (z: number) => Math.sqrt(Math.max(0, a * a - z * z)); sum += 2 * Math.PI * ((b(p) + b(q)) / 2) * Math.hypot(s / n, b(p) - b(q)); } return (100 * sum) / (4 * Math.PI * a * a); },
        );
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const M1 = r.pick([1, 2, 3, 4, 6]), M2 = r.not(1, 8, [M1]), [a, at, b] = r.pick([[1, 2, 3], [2, 3, 5], [1, 2, 4], [2, 4, 5], [3, 4, 6]] as const), P = M1 / (at * at) * 100;
          return typed(
            `Two thin round hollow balls sit one inside the other, with the same center. The inner one has a radius of ${a} m. If all of its mass sat at the center, it would pull each kilogram with ${100 * M1} units at a distance of 1 m. The outer one has a radius of ${b} m, and for it that number is ${100 * M2}. You float between the two, ${at} m from the center. How many units do you feel?`,
            ["units", "Which of the two balls are you outside of?"],
            [P, `You are inside the outer ball, so it does nothing. The inner one acts like a point: ${100 * M1} / ${at}² = ${num(P)}.`],
            [
              [((M1 + M2) / (at * at)) * 100, "You counted both. But you are inside the outer one, and its pulls cancel there in every direction.", "point-rule", `(${100 * M1} + ${100 * M2}) / ${at}² = ${num(((M1 + M2) / (at * at)) * 100)}`],
              [(M2 / (at * at)) * 100, "You counted the wrong one. The ball around you does nothing, the one below you pulls.", "one-of-two", `${100 * M2} / ${at}² = ${num((M2 / (at * at)) * 100)}`],
              [(M1 * 100) / at, "The distance comes in with its square.", "evenly", `${100 * M1} / ${at} = ${num((M1 * 100) / at)}`],
              [(M1 / (at - a) ** 2) * 100, "You measured from the wall of the inner ball. From outside, it pulls as if everything sat at its center.", "from-the-ground", `${100 * M1} / (${at} − ${a})² = ${num((M1 / (at - a) ** 2) * 100)}`],
            ],
            [`The outer ball with ${b} m is all around you. Inside a hollow ball the pulls cancel: nothing from this one.`, `You are outside the inner ball. It pulls as if all of its mass were at the center, ${at} m away.`, `${100 * M1} / ${at}² = ${num(P)} units, toward the center.`],
            "Go out beyond both, and both count.",
            () => 100 * (M1 * hollow(a, at) + M2 * hollow(b, at)),
          );
        }
        const [body, gg, R] = r.pick([["the Earth", 9.8, 6400], ["the Moon", 1.62, 1740], ["Mars", 3.7, 3400], ["an icy moon", 0.8, 1200]] as const), deep = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), m = r.pick([50, 60, 70, 80]), who = r.pick(PEOPLE), P = m * gg * (1 - deep);
        return typed(
          `Suppose ${body} were equally dense all through, with a radius of ${num(R)} km and ${gg} m/s² at the surface. ${who}, with a mass of ${m} kg, goes down a shaft to a depth of ${num(R * deep)} km. How hard is ${who} pulled down there?`,
          ["N", "How far is that from the center? Gravity goes evenly with this distance."],
          [P, `From the center it is ${num(R)} − ${num(R * deep)} = ${num(R * (1 - deep))} km, ${num(1 - deep)} of the radius. So ${m} × ${gg} × ${num(1 - deep)} = ${num(P)} N.`],
          [
            ...(deep !== 0.5 ? [[m * gg * deep, "You took the depth for the distance from the center.", "from-the-ground", `${m} × ${gg} × ${num(deep)} = ${num(m * gg * deep)}`] as Wrong] : []),
            [(m * gg) / (1 - deep) ** 2, "You used 1/r² as if everything sat at the center. The layers above do not pull any more.", "point-rule", `${m} × ${gg} / ${num(1 - deep)}² = ${num((m * gg) / (1 - deep) ** 2)}`],
            [m * gg, "That is the weight at the surface. Down there less of the mass pulls.", "one-of-two", `${m} × ${gg} = ${num(m * gg)}`],
            [gg * (1 - deep), "That is the acceleration down there. The question asks for the force.", "stopped-early", `${gg} × ${num(1 - deep)} = ${num(gg * (1 - deep))}`],
          ],
          [`Distance to the center: ${num(R)} − ${num(R * deep)} = ${num(R * (1 - deep))} km. That is ${num(1 - deep)} of the radius.`, `The ball below holds ${num(1 - deep)}³ of the mass, and it is closer by the same factor, which makes 1/${num(1 - deep)}². Together ${num(1 - deep)}.`, `Gravity there: ${num(1 - deep)} × ${gg} = ${num(gg * (1 - deep))} m/s².`, `The pull: ${m} × ${num(gg * (1 - deep))} = ${num(P)} N.`],
          "The real Earth has a heavy core of iron. There gravity stays almost the same for the first half of the way down.",
          () => m * gg * solid(1 - deep),
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const share = r.pick([0.2, 0.25, 0.3, 0.32, 0.4, 0.5, 0.6]), core = r.pick([0.4, 0.5, 0.55, 0.6]), gg = r.pick([9.8, 3.7, 1.62, 8.9, 1.35]), at = r.pick([core, core / 2]), P = at === core ? (gg * share) / (core * core) : (gg * share * at) / core ** 3;
        if (share <= core ** 3 * 1.1) return null;
        return typed(
          `A planet has a dense core that reaches out to ${core} of its radius and holds ${num(share * 100)}% of its mass, evenly spread in it. At the surface gravity is ${gg} m/s². How strong is it ${at === core ? "right at the edge of the core" : "inside the core, halfway between its edge and the center"}?`,
          ["m/s²", "Only the mass below you counts. How much is that, and how far is its center?"],
          [P, at === core ? `Below you is ${num(share)} of the mass, at ${core} of the distance: ${gg} × ${num(share)} / ${core}² = ${num(P)} m/s².` : `At the edge of the core it is ${gg} × ${num(share)} / ${core}² = ${num((gg * share) / core ** 2)} m/s². Inside it goes evenly with the distance, so halfway it is half of that: ${num(P)} m/s².`],
          [
            [gg * at, "That holds for a planet that is equally dense all through. This one has a dense core.", "one-of-two", `${gg} × ${num(at)} = ${num(gg * at)}`],
            [gg / (at * at), "You counted the whole mass. The layers above you do not pull.", "point-rule", `${gg} / ${num(at)}² = ${num(gg / (at * at))}`],
            [gg * share, "You counted the smaller mass only. But you are closer to it as well.", "one-of-two", `${gg} × ${num(share)} = ${num(gg * share)}`],
          ],
          [`The layers above you do nothing. At the edge of the core ${num(share)} of the mass is below you.`, `The distance to the center is ${core} of the radius, so each kilogram pulls 1/${core}² = ${num(1 / core ** 2)} times as hard.`, `At the edge: ${gg} × ${num(share)} × ${num(1 / core ** 2)} = ${num((gg * share) / core ** 2)} m/s².`, ...(at === core ? [] : [`Inside the evenly dense core it goes evenly with the distance from the center. Halfway: ${num(P)} m/s².`])],
          `${P > gg ? "That is even more than at the surface." : "That is less than at the surface."} In an evenly dense planet it would be ${num(gg * at)} here.`,
          () => { const n = 600; let sum = 0; for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * core; if (a < at) sum += (((i + 1) / n) ** 3 - (i / n) ** 3) * share; } return (gg * sum) / (at * at); },
        );
      }
      if (kind === 1) {
        const [body, gg, R] = r.pick([["the Earth", 9.8, 6.4], ["the Moon", 1.62, 1.74], ["Mars", 3.7, 3.4], ["the dwarf planet Ceres", 0.28, 0.47], ["Mercury", 3.7, 2.44], ["Saturn's moon Titan", 1.35, 2.57], ["Jupiter's moon Io", 1.8, 1.82]] as const), v = Math.sqrt(gg * R), thing = r.pick(["a stone", "a key", "a ball", "a coin"]);
        return typed(
          `Suppose ${body} were equally dense all through, with a straight, empty shaft from one side through the center to the other. The radius is ${num(R)} million m, and gravity at the surface is ${gg} m/s². You let ${thing} fall in. How fast is it at the center, in km/s?`,
          ["km/s", "The pull falls evenly from m g at the surface to zero at the center. How much work does it do on the way?"],
          [v, `On average the pull is ½ m g. So ½ m v² = ½ m g R, and v = √(g R) = √(${gg} × ${num(R)} million) = ${num(v)} km/s.`],
          [
            [Math.sqrt(2 * gg * R), "You let the pull stay at its full strength all the way down. It fades to zero toward the center.", "last-value", `√(2 × ${gg} × ${num(R)} million) = ${num(Math.sqrt(2 * gg * R) * 1000)} m/s`],
            [gg * R, "That is v², in millions. The root is still missing.", "stopped-early", `${gg} × ${num(R)} = ${num(gg * R)}`],
            [Math.sqrt((gg * R) / 2), "The ½ of the average pull is there, but you dropped the one in ½ m v². The two cancel.", "one-of-two", `√(½ × ${gg} × ${num(R)} million) = ${num(Math.sqrt((gg * R) / 2) * 1000)} m/s`],
          ],
          [`Inside, the pull goes evenly with the distance from the center: from m g at the surface to zero.`, `So on average it is ½ m g. Over the way R that is the work ½ m g R.`, `It becomes ½ m v². The m and both halves cancel: v² = g R = ${gg} × ${num(R)} million = ${num(gg * R)} million.`, `v = ${num(v * 1000)} m/s, or ${num(v)} km/s.`],
          `That is just as fast as a satellite that circles right above the ground. ${body === "the Earth" ? "On the other side it would arrive after 42 minutes, and stop there for an instant." : "On the other side it would stop for an instant and fall back."}`,
          () => -moving({ y: R }, (b) => [0, (-gg * b.y) / R], (b) => b.y <= 0, Math.sqrt(R / gg) / 3000).vy,
        );
      }
      const [a, R, x] = r.pick([[3, 5, 1.8], [6, 10, 3.6], [3, 7, 1], [4, 5, 2.5], [5, 13, 1], [5, 7, 2], [2, 6, -1], [4, 9, -1], [5, 8, -1.4], [6, 9, 2], [3, 6, 0], [8, 15, 0], [5, 12, 0]] as const), d = Math.sqrt(a * a + R * R - 2 * R * x), k = r.pick([1, 10]);
      if (Math.abs(d - (R - x)) < 0.07 * d) return null;
      return typed(
        `A thin hollow ball has a radius of ${a * k} m, and you are ${R * k} m away from its center. Think of it as cut into rings, straight across the line from you to the center. The middle of one ring ${x === 0 ? "is the center itself" : `lies ${num(Math.abs(x) * k)} m from the center, on the side ${x > 0 ? "toward you" : "away from you"}`}. How far is every point of this ring from you?`,
        ["m", "The ring has the radius b with b² = a² − x². Then Pythagoras once more: along the line, and out to the ring."],
        [d * k, `r² = a² + R² − 2 R x = ${num((a * k) ** 2)} + ${num((R * k) ** 2)} ${x > 0 ? "−" : "+"} ${num(2 * R * Math.abs(x) * k * k)} = ${num((d * k) ** 2)}, so r = ${num(d * k)} m.`],
        [
          [(R - x) * k, "That is the way to the middle of the ring. Its points lie farther out, at a right angle to this line.", "one-of-two", `${num(R * k)} ${x < 0 ? "+" : "−"} ${num(Math.abs(x) * k)} = ${num((R - x) * k)}`],
          ...(x !== 0 ? [[Math.sqrt(a * a + R * R + 2 * R * x) * k, "The place of the ring went in with the wrong sign. A ring on your side must be closer.", "lost-minus", `√(${num((a * k) ** 2)} + ${num((R * k) ** 2)} ${x > 0 ? "+" : "−"} ${num(2 * R * Math.abs(x) * k * k)}) = ${num(Math.sqrt(a * a + R * R + 2 * R * x) * k)}`] as Wrong] : [[(R - a) * k, "That is the nearest point of the whole ball. This ring sits farther back.", "one-of-two", `${num(R * k)} − ${num(a * k)} = ${num((R - a) * k)}`] as Wrong]),
          [d * d * k * k, "That is r². The root is still missing.", "stopped-early", `r² = ${num((d * k) ** 2)}`],
        ],
        [`Along the line to you the middle of the ring is ${num(R * k)} ${x < 0 ? "+" : "−"} ${num(Math.abs(x) * k)} = ${num((R - x) * k)} m away.`, `The ring itself has a radius b with b² = ${num(a * k)}² − ${num(Math.abs(x) * k)}² = ${num((a * a - x * x) * k * k)}.`, `Pythagoras: r² = ${num((R - x) * k)}² + ${num((a * a - x * x) * k * k)} = ${num((d * k) ** 2)}.`, `r = ${num(d * k)} m.`],
        `It lies between the nearest point, ${num((R - a) * k)} m away, and the farthest, ${num((R + a) * k)} m. This one line, r² = a² + R² − 2 R x, is all it takes to prove that a ball pulls like a point.`,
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
        { value: 12.5, why: "You divided. But twice the distance must cost twice as much, not half.", mistake: "wrong-place", work: ["50 / 4 = 12.5"] },
        { value: 54, why: "You added newtons and meters. With twice the distance you would get only 58, although the push has given twice as much.", mistake: "wrong-place", work: ["50 + 4 = 54"] },
        { value: 1960, why: "50 N is a force already. The 9.8 is needed only when you begin with kilograms.", mistake: "unit-slip", work: ["50 × 9.8 × 4 = 1,960"] },
        { value: 100, why: "The push is a steady 50 N all the way. Half of it would be right if it grew evenly from zero.", mistake: "wrong-place", work: ["½ × 50 × 4 = 100"] },
      ],
      solution: ["The push points the way the cart goes. So all of it counts, over all of the way.", "W = F d = 50 × 4 = 200 J."],
      sense: "With 200 J you could lift a 10 kg bag onto a cupboard 2 m high. Pushing on wheels is easy, so it takes a while to give as much.",
    },
    // Holding a heavy box still is exhausting. How much work do you do on the box?
    "1o4agzm": {
      idea: "no-work", level: 1,
      options: [null, { mistake: "effort-is-work" }, { mistake: "effort-is-work" }],
      solution: ["Work is force times the distance moved along the force.", "Your push is there, as large as the weight. But the box does not move, so the distance is zero.", "Force times zero is zero. The box is as high, as fast and as warm as before.", "What tires you is work inside your arm: the fibers twitch, and each twitch ends as heat."],
      sense: "A shelf does your job for years and never needs a meal.",
    },
    // You pull a sled 20 m along level snow. The rope pulls with 100 N, slanted at 60°.
    "97ar40": {
      idea: "along", level: 2,
      typed: [
        { value: 2000, why: "You counted the whole pull. At 60° only half of it points forward, and the rest pulls upward, where nothing moves.", mistake: "whole-pull", work: ["100 × 20 = 2,000 J"] },
        { value: 1732, why: "That is the sine, the share that points up. The share along the snow is the cosine.", mistake: "wrong-place", work: ["100 × 0.866 = 86.6 N", "86.6 × 20 = 1,732 J"] },
        { value: 50, why: "That is the forward part of the pull, in newtons. Now multiply it by the 20 m.", mistake: "stopped-early", work: ["100 × ½ = 50 N"] },
        { value: -1905, why: "The calculator was set to radians. There 60 means something else, and the cosine even comes out below zero.", mistake: "unit-slip", work: ["cos(60) = −0.9524", "100 × (−0.9524) × 20 = −1,905"] },
      ],
      solution: ["The sled moves along the snow. So only the part of the pull along the snow counts.", "At 60° this share is cos 60° = ½, so 100 × ½ = 50 N point forward.", "50 N over 20 m make 50 × 20 = 1,000 J. The part upward does no work, since the sled gains no height."],
      sense: "With a longer rope the angle gets smaller, and more of the same pull counts.",
    },
    // A 1,000 kg car going at 20 m/s brakes to a stop in 40 m.
    "1u7y6i0": {
      idea: "energy-rule", level: 2,
      typed: [
        { value: 10000, why: "The ½ is missing. The speed goes down evenly, so on average the car goes only half of 20 m/s while it brakes.", mistake: "last-value", work: ["1,000 × 20² / 40 = 10,000"] },
        { value: 200000, why: "That is the energy the brakes must take out, in joules. Now divide it by the 40 m.", mistake: "stopped-early", work: ["½ × 1,000 × 20² = 200,000 J"] },
        { value: 250, why: "The speed was not squared. At twice the speed there is four times as much to take out, not twice.", mistake: "evenly", work: ["½ × 1,000 × 20 / 40 = 250"] },
        { value: 500, why: "You divided the momentum by the distance. Momentum goes with the time of braking. With a distance it is the energy that you need.", mistake: "evenly", work: ["1,000 × 20 / 40 = 500"] },
        { value: 8000000, why: "You multiplied by the distance. A longer way to stop must mean a gentler force.", mistake: "wrong-place", work: ["200,000 × 40 = 8,000,000"] },
      ],
      solution: ["At the start the car has ½ × 1,000 × 20² = 200,000 J. At the end it has none.", "The brakes must take out all of it, and they do it with force times distance.", "Force × 40 m = 200,000 J, so the force is 200,000 / 40 = 5,000 N, against the motion."],
      sense: "That is about half of the car's weight, a firm stop but no emergency. The car loses 5 m/s every second, and so it stands after 4 seconds.",
    },
    // A 60 kg student runs up stairs, rising 3 m in 4 s.
    eq9f0s: {
      idea: "power", level: 1,
      typed: [
        { value: 1800, why: "That is the work in joules. Power is how much of it is done in each second, so divide by the 4 seconds.", mistake: "power-is-energy", work: ["60 × 10 × 3 = 1,800 J"] },
        { value: 7200, why: "You multiplied by the time. The same stairs in a longer time must take less power.", mistake: "wrong-place", work: ["1,800 × 4 = 7,200"] },
        { value: 45, why: "You used the 60 kg as if they were newtons. Each kilogram has to be lifted with 10 N.", mistake: "unit-slip", work: ["60 × 3 / 4 = 45"] },
        { value: 600, why: "That is the weight in newtons. The height and the time have not come in yet.", mistake: "stopped-early", work: ["60 × 10 = 600 N"] },
      ],
      solution: ["Going up costs m g h = 60 × 10 × 3 = 1,800 J, whether you walk or run.", "It is done in 4 seconds, so 1,800 / 4 = 450 J in each second.", "Joules in each second are watts: 450 W."],
      sense: "A person can keep up about 100 W all day. 450 W is a sprint, and you feel it at the top.",
    },
    // The Moon goes around the Earth in nearly a circle. How much work does the Earth's gravity do on it?
    "1ehxyev": {
      idea: "no-work", level: 2,
      options: [{ mistake: "whole-pull" }, null, { mistake: "one-of-two" }],
      solution: ["Only the part of a force along the motion does work.", "On a circle the Moon always moves along the edge, while the pull goes to the center. That is a right angle.", "So nothing of the pull lies along the motion, and its work is zero, at every moment.", "The orbit is not a perfect circle. So gravity pays in a little on one half and takes it out again on the other. That is the \"almost\"."],
      sense: "If gravity did pay in all the time, the Moon would get faster and faster. It has been going around for more than four billion years.",
    },
    // A spring with k = 200 N/m is stretched 0.1 m. How much energy does it hold?
    "108d1pu": {
      idea: "chop", level: 1,
      typed: [
        { value: 2, why: "You used the last force, 20 N, for the whole way. It began at zero, so on average it was 10 N.", mistake: "last-value", work: ["200 × 0.1 = 20 N", "20 × 0.1 = 2 J"] },
        { value: 20, why: "That is the force at the end, in newtons. The energy is what adds up along the way.", mistake: "stopped-early", work: ["200 × 0.1 = 20 N"] },
        { value: 10, why: "The 0.1 was not squared. It counts twice: for the way, and for how strong the force has become.", mistake: "evenly", work: ["½ × 200 × 0.1 = 10"] },
        { value: 400, why: "You squared the 200 and the ½ went astray. Only the stretch carries the square.", mistake: "wrong-place", work: ["(200 × 0.1)² = 400"] },
      ],
      solution: ["The pull begins at zero and grows evenly. At the end it is k x = 200 × 0.1 = 20 N.", "So on average it is 10 N, over a way of 0.1 m.", "10 × 0.1 = 1 J. In one line: ½ k x² = ½ × 200 × 0.01 = 1 J."],
      sense: "One joule lifts a small apple by a meter. A small spring that is drawn out by a hand's width can just about do that.",
    },
    // The potential energy of each kilogram of a space probe goes from −60 million J to −20 million J.
    a8bcb7: {
      idea: "debt", level: 2,
      options: [{ mistake: "debt-misread" }, null, { mistake: "debt-misread" }],
      solution: ["Zero is very far away. Below zero means: so much is still owed before it is free.", "−20 is closer to zero than −60. So the debt is smaller now, and that is so farther out.", "U = −G M m / r says the same. A third of the debt means three times the distance from the center.", "The step up is −20 − (−60) = 40 million J for each kilogram. Something had to pay for it."],
      sense: "Think of a diver who goes from 60 m to 20 m below the surface. The number gets smaller, and the diver has come up.",
    },
    // At escape speed the total energy is zero ... what is v in km/s?
    "1s5tvrv": {
      idea: "debt", level: 2,
      typed: [
        { value: 7.92, why: "The 2 is missing. That is the speed for a circle close to the ground. To get away for good it takes twice the energy.", mistake: "last-value", work: ["√(9.8 × 6,400,000) = 7,920 m/s"] },
        { value: 11200, why: "That is in meters per second. The question asks for km/s.", mistake: "unit-slip", work: ["√125,440,000 = 11,200 m/s"] },
        { value: 125.44, why: "That is v², in millions. The root is still missing.", mistake: "stopped-early", work: ["2 × 9.8 × 6.4 = 125.44"] },
        { value: 0.354, why: "The radius went in as 6,400, so in kilometers. The root of a thousand is about 32, so afterward it cannot be repaired by moving the point. The units have to be right before the root.", mistake: "unit-slip", work: ["√(2 × 9.8 × 6,400) = 354 m/s"] },
      ],
      solution: ["To get away for good, the total energy must be zero: what the stone has in motion just pays its debt.", "½ m v² = G M m / R. The mass cancels, and G M / R is g R.", "v² = 2 g R = 2 × 9.8 × 6,400,000 = 125,440,000.", "The root is 11,200 m/s, which is 11.2 km/s."],
      sense: "That is 33 times the speed of sound. No cannon can do that. A rocket need not have it at the ground, for it keeps pushing on the way.",
    },
    // Five stars move under each other's gravity. How many pair terms go into the potential energy?
    u6ozwb: {
      idea: "debt", level: 1,
      typed: [
        { value: 20, why: "You counted every pair from both of its ends. There is only one gap between two stars.", mistake: "counted-twice", work: ["5 × 4 = 20"] },
        { value: 5, why: "You took one term for each star. But the energy belongs to the gaps between them.", mistake: "one-of-two", work: ["5 stars, 5 terms"] },
        { value: 25, why: "You also let each star pull on itself, and you counted the pairs twice.", mistake: "counted-twice", work: ["5 × 5 = 25"] },
        { value: 4, why: "Those are the partners of a single star. The others have pairs among themselves as well.", mistake: "stopped-early", work: ["5 − 1 = 4"] },
      ],
      solution: ["Each of the 5 stars has 4 partners. That makes 5 × 4 = 20.", "But the pair of A and B was counted at A and again at B. So every pair is in there twice.", "20 / 2 = 10 pairs, and each gives one term −G m₁ m₂ / r."],
      sense: "Write them down: AB, AC, AD, AE, BC, BD, BE, CD, CE, DE. Ten.",
    },
    // A flat disc of rock is 100 km across, far out in space.
    xf8mzw: {
      idea: "sheet", level: 2,
      options: [{ mistake: "one-of-two" }, null, { mistake: "point-rule" }],
      solution: ["At 10 m and at 20 m the rim is 50 km away. From there the disc fills half of your view, as an endless sheet does.", "Then the pull does not depend on the distance: from twice as far each bit pulls a quarter as hard, and four times as much of the rock comes into view.", "From 10,000 km the disc is a small patch in the sky. Stepping back brings no more rock into view.", "There it acts like a point, and the pull has nearly died away with the square of the distance."],
      sense: "1 − h/D says the same: at 10 m and 20 m it is 1 to a few parts in ten thousand, and at 10,000 km it is next to nothing.",
    },
    // You hover 3 km above the middle of a flat round disc of rock with a radius of 4 km.
    rhuk8w: {
      idea: "sheet", level: 2,
      typed: [
        { value: 60, why: "60% is h/D, the part that is missing because the disc ends. What you feel is the rest.", mistake: "stopped-early", work: ["3 / 5 = 0.6"] },
        { value: 20, why: "You put the radius on top. Over the middle it is the height that is compared with the way to the rim.", mistake: "wrong-place", work: ["1 − 4/5 = 0.2"] },
        { value: 25, why: "You compared the height with the radius. It has to be the slanted way to the rim, which is 5 km.", mistake: "wrong-place", work: ["1 − 3/4 = 0.25"] },
        { value: 100, why: "A flat sheet pulls equally hard at any distance only as long as you do not see its end. From here you do.", mistake: "one-of-two", work: ["No edge, so 100%"] },
      ],
      solution: ["The rim is D = √(3² + 4²) = 5 km away from you.", "Adding up all the rings gives the share 1 − h/D.", "1 − 3/5 = 0.4. So you feel 40% of what an endless sheet would do."],
      sense: "Go down to 30 m, and it is over 99%. Go up to 30 km, and it is under 1%.",
    },
    // Imagine the Earth were equally dense all through, and you go down a shaft to halfway to the center.
    vs7psj: {
      idea: "shell", level: 2,
      options: [{ mistake: "point-rule" }, { mistake: "one-of-two" }, null],
      solution: ["All the layers that are now above you pull equally in every direction. Together they do nothing.", "What counts is the ball below you. It has half the radius, so ½ × ½ × ½ = 1/8 of the mass.", "You are at half the distance from the center, so each kilogram of it pulls 2 × 2 = 4 times as hard.", "4 × 1/8 = 1/2. Gravity there is half as strong as at the surface."],
      sense: "At the center itself it must be zero, for there is as much rock on every side. So on the way down it has to get weaker, not stronger.",
    },
  },
};
