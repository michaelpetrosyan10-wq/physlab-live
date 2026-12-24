/** What the coach knows about the lesson on describing motion. */
import { area, fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, plus, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "graph-is-a-picture", habit: "picture", name: "Read the graph as a picture",
    thinking: "You read the drawing by how it looks, as one reads a photo or a map. A line that goes down looks like a slope, and dots close together look like something quick.",
    why: [
      "Walk to and fro on a flat floor and let somebody draw a graph of where you are. The line goes up and down, and the floor was flat all the time.",
      "Up on the paper means a larger number on the axis at the side, nothing else. If that axis says position, up means farther from the start. If it says speed, up means faster. The road itself is nowhere on the paper.",
    ],
    fix: "Read the names of the two axes first. Then say in words what one point of the line tells: at this time, this much.",
    always: "Read both axes before you look at the line.",
  },
  {
    id: "place-for-speed", habit: "change", name: "Mixed up where it is and how fast",
    thinking: "Where something is, how fast it moves and how quickly that changes all belong to one motion. With a tank or an area it is the same: how much there is, and how fast it grows. All of them are numbers that go with the time. You found one of them, and the question was about another.",
    why: [
      "A truck stands at kilometer 300 of a road, and a sports car races past kilometer 5. The truck has the larger position, and its speed is zero. How far something has come says nothing about how fast it is now.",
      "The units keep them apart. A position is in meters, and a speed in meters per second. On a graph of position the speed is not the height of the line but its steepness.",
    ],
    fix: "Ask which one is meant: where it is, or how quickly that changes. The first is read off, the second is a difference divided by a time.",
    always: "Meters say where. Meters per second say how fast.",
  },
  {
    id: "average-for-now", habit: "change", name: "Took the average for this moment",
    thinking: "Speed is distance divided by time, so you divided the whole distance by the whole time. That is a true speed. But it is the speed of the trip as a whole.",
    why: [
      "Drive for an hour through a town and get 20 km. The average is 20 km/h. Yet at the red lights you did 0, and on the open road 50. The average tells about none of these moments.",
      "For something that starts from rest and gets faster evenly, the average is only half of what it reaches at the end. A stone that has fallen for 3 seconds has made 14.7 m/s on average, and goes at 29.4 m/s just then.",
    ],
    fix: "For the speed at a moment take only a short time around that moment. With a formula, use the rule for the rate of change.",
    always: "Whole distance by whole time is the average, not the speed now.",
  },
  {
    id: "velocity-for-change", habit: "change", name: "Took the velocity for its change",
    thinking: "In daily talk accelerating is what a driver does to go faster. So it seems that what stands still or falls by itself has no acceleration, that what is fast must have a lot of it, and that braking is something else altogether.",
    why: [
      "Look at a ball a tenth of a second before its highest point: it still rises at about 1 m/s. A tenth of a second after it, it falls at about 1 m/s. In between the velocity went from up to down without a break. If the acceleration were zero at the top, the ball would hang there for good.",
      "And the other way around: in an airplane at a steady 900 km/h you can pour a cup of tea. The velocity is huge, and nothing about it changes.",
    ],
    fix: "Do not ask how large the velocity is. Ask how it is a moment before and a moment after. The difference is what acceleration is about.",
    always: "Compare a moment before with a moment after.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost or misplaced the minus",
    thinking: "There is a minus in this: something points backward, gets smaller, or has to be taken away. In the text all of them are plain numbers, so the minus gets lost or lands on the wrong one.",
    why: [
      "A car that brakes from 20 m/s changes its velocity backward, and still moves forward until it stands. So the motion and its change can point opposite ways, and each needs a sign of its own.",
      "A ball comes at 10 m/s and flies back at 10 m/s. Without signs nothing would have changed. In truth it lost all of its 10 and then got 10 the other way, a change of 20 m/s.",
    ],
    fix: "Choose which way is plus and write it down. Then give every velocity, every acceleration and every change its sign, before you calculate.",
    always: "Choose plus first. Then a sign in front of every velocity and every change.",
  },
  {
    id: "still-pushed", habit: "everyday", name: "It still carries the push along",
    thinking: "It moves that way, so something seems to drive it that way. After a throw one even feels that some of the push must still be in the ball.",
    why: [
      "Throw a ball up and watch it closely. From the moment it leaves your hand it gets slower. If something still pushed it upward, it would get faster on the way up.",
      "What it keeps is its motion, and motion needs no push to go on. The only thing that changes it in the air is gravity, and that points down on the way up, at the top and on the way down.",
    ],
    fix: "Ask how the velocity changes, not where the thing is going. Slower on the way up and faster on the way down are the same change: downward.",
    always: "The acceleration shows how the motion changes, not where it goes.",
  },
  {
    id: "power-halfway", habit: "part", name: "Did the power rule only in part",
    thinking: "You knew that the power comes down in front. But every piece of the formula needs its own step, and one of these steps was left out or done with the wrong piece.",
    why: [
      "Test the rule where you know the answer. For s = 5 t the speed is 5, whatever the time. For s = 5 t + 7 it is also 5, since a head start of 7 m makes nobody faster. So the 7 goes, and the 5 stays without its t.",
      "For t³ try t = 10. A thousandth of a second later it is 1000.3, so it grows at a rate of 300. That is 3 × 10², with the power brought down and also lowered. 3 × 10³ would be ten times too much.",
    ],
    fix: "Go piece by piece. Bring the power down in front, lower it by one, keep the fixed factor. A fixed number that stands alone gives nothing.",
    always: "Down with the power, lower it by one, and do it for every piece.",
  },
  {
    id: "multiply-changes", habit: "adding", name: "Multiplied changes that have to be added",
    thinking: "The quantities are multiplied with each other, so it seems natural to multiply their changes or their percentages as well.",
    why: [
      "Take a garden of 10 by 20 meters and make each side 1 meter longer. It gets a strip of 20 along one side, a strip of 10 along the other, and one square meter in the corner. That is 31 more, nearly all of it from the two strips, which are added. The product of the changes is only the corner, 1.",
      "The same with shares. If both sides grow by 1%, there are two strips of 1% each. So the garden grows by 2%, and not by 1 × 1.",
    ],
    fix: "Let one factor change while the others stay. Do this for each factor in turn, and add up what comes out.",
    always: "Each factor adds its own strip. Add the strips.",
  },
  {
    id: "in-step", habit: "scaling", name: "Let it change in step",
    thinking: "Twice as fast, twice as far. Two percent wider, two percent more. Much of what we meet every day grows evenly like this, prices and recipes for example. So it is the first thing that comes to mind.",
    why: [
      "Pull a square to twice its width and twice its height. Four of the old squares fit into it, not two. Two things have doubled at once.",
      "It is the same when something brakes from twice the speed. It needs twice as long to stop, and it is also twice as fast on average. Two doublings make four times the distance.",
    ],
    fix: "Count how often the thing that changes comes in. Once: in step. Twice: with the square, so that a small share counts double.",
    always: "Ask how many times it comes in. Each time counts.",
  },
  {
    id: "full-speed-all-the-way", habit: "change", name: "Used the last speed for the whole way",
    thinking: "Distance is speed times time, and the speed at the end is the number that stands out. So you used it for the whole time.",
    why: [
      "A train that starts from rest and reaches 20 m/s after a minute was much slower for most of that minute. It cannot have covered as much as a train that did 20 m/s from the first moment.",
      "Draw the speed against the time. The true way is the triangle under the slanted line. Speed times time with the last speed is the whole rectangle, just twice as large.",
    ],
    fix: "Is the speed the same all along? If it climbs or falls evenly, use the speed in the middle, halfway between the first and the last.",
    always: "Changing speed: average of first and last, times the time.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "Several things count here: a start and a gain, two stretches, two directions, a speed and which way it points, or the brakes and the speed. You worked with one of them, and what you did with it was right.",
    why: [
      "A car already does 10 m/s and then gains 5 m/s more. It does not do 5 m/s now. What was there before is still there.",
      "A trip that has three parts is as long as all three together. And a ball that flies across while it falls does both at the same time. Leave one out, and it is another motion.",
    ],
    fix: "Before you calculate, say how many parts there are, and give each one a line of its own. Then put them together.",
    always: "Count the parts first, and use every one of them.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is right, and you need it on the way. After some work, a number in the middle can feel like the end.",
    why: [
      "Say it with its unit. 4 seconds is how long a car brakes. If the question asks how far it goes, 4 cannot be the answer, for it is no distance.",
      "The square of a speed is not a speed either. 625 is what √ turns into 25, and nothing on a road does 625 m/s.",
    ],
    fix: "Say what your number is, with its unit, and compare it with the last sentence of the question.",
    always: "Name your number and its unit. Is that what was asked?",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added two directions like plain numbers",
    thinking: "Two speeds or two distances, so you added them, as you would add two prices. When both point the same way, that even works.",
    why: [
      "Go 3 steps to the door and 4 steps to the side. You have walked 7 steps, but the straight way back is 5. Try it on a tiled floor.",
      "The same with speeds. At a right angle neither one helps the other fully. The result is longer than each of them and shorter than the sum.",
    ],
    fix: "Draw both as arrows, tip to tail. At a right angle square them, add, and take the root.",
    always: "At a right angle: square, add, take the root.",
  },
  {
    id: "sideways-holds-up", habit: "direction", name: "Let one direction change the other",
    thinking: "A ball thrown fast seems to stay in the air longer, and a longer path seems to need more time. So the motion sideways and the fall seem to have to do with each other.",
    why: [
      "Lay two coins at the edge of a table. Flick one off sideways, and at the same moment push the other just over the edge. Listen: one click. They land together.",
      "Gravity pulls straight down and changes only the motion up and down. Nothing in the motion sideways can hold a thing up or press it down.",
    ],
    fix: "Make two lists, one for across and one for up and down. Only the time belongs to both.",
    always: "Across and down are two motions. Only the time is shared.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the calculation around",
    thinking: "You had the right numbers and put one of them on the wrong side: divided the other way around, or multiplied where it should be divided.",
    why: [
      "Put in an easy case. 100 m in 10 s is 10 m/s, for in each second there are 10 of the meters. 10 / 100 = 0.1 would be a snail.",
      "The units tell it as well. Meters per second means meters divided by seconds. If you get seconds per meter, the fraction stands on its head.",
    ],
    fix: "Say the unit of the answer in words, such as meters for each second. Then divide in that order.",
    always: "The unit tells what is divided by what.",
  },
  {
    id: "mixed-units", habit: "units", name: "Mixed two kinds of units",
    thinking: "The calculation is right, and a unit slipped by unnoticed. Kilometers per hour meet meters and seconds, or meters come out where centimeters are asked.",
    why: [
      "72 km/h sounds like more than 20 m/s, and it is the same speed. If you put in 72 where the seconds and meters want 20, everything after that is 3.6 times too large, and squares are 13 times too large.",
      "A kilometer is 1,000 m and an hour is 3,600 s. So a speed in km/h, divided by 3.6, is the speed in m/s.",
    ],
    fix: "Before you begin, write all numbers in meters and seconds. Turn the answer back at the end if it is asked in other units.",
    always: "km/h divided by 3.6 is m/s. Do it first.",
  },
];

const MOVERS = ["A tram", "A bicycle", "A model car", "A toy train", "A delivery robot", "A freight train"] as const;
/** "one second", "2.5 seconds". */
const secs = (t: number): string => (t === 1 ? "one second" : `${num(t)} seconds`);
/** The number that a reader sees when it is written with `digits`. */
const seen = (x: number, digits: number): number => (Number.isInteger(x) && Math.abs(x) < 1e6 ? x : Math.abs(round(x, 5) - x) <= 1e-10 * Math.abs(x) ? round(x, 5) : round(x, digits));
/** Writes a number in the middle of a sum with just enough digits for the sum to come out right as it is written. */
function mid(x: number, sum: (x: number) => number, from = 3, digits = 3): string {
  const right = sum(x), fits = (now: number) => round(now, digits) === seen(right, digits) || num(now, digits) === num(right, digits);
  for (let d = from; d < (x > 1 ? 7 : 6); d++) if (fits(sum(seen(x, d)))) return num(seen(x, d), 7);
  return num(x, 5);
}
const lower = (text: string): string => text.charAt(0).toLowerCase() + text.slice(1);

const readMotion: Idea = {
  id: "read-motion", name: "Reading a motion from a graph or from dots", concept: true,
  spot: "There is a graph, a table or a row of dots, and the question is what the thing was doing.",
  teach: [
    "Walk along a wall with a piece of chalk, while a friend calls out every second. At each call you make a dot. If you stroll, the dots are evenly spaced, one step apart. If you run, they are far apart. If you stand still, all of them land on one spot. So the gap between two dots is how far you came in one second, and that is your speed.",
    "Now give the time a direction of its own. Draw the seconds to the right, and how far along the wall you are upward. Standing still gives a level line, because time goes on and the place does not change. Strolling gives a slanted line, and running a steeper one. Walk back, and the line comes down. The wall was level all the time. So the graph is no picture of the way.",
    "The steepness has a number. From 3 m at 2 seconds to 15 m at 5 seconds the line climbs 12 m in 3 s. That is 4 m/s.",
    "A graph of the speed is something else. There a level line means a steady speed, and only the line at zero means standing still. So the first look goes to the axes.",
  ],
  see: {
    demo: { module: "motion", params: { velocity: 8, acceleration: -2, time: 8 }, sliders: ["velocity", "acceleration", "time"] },
    guess: "This cart starts at 8 m/s and loses 2 m/s every second. Before you run it: what will the gaps between the dots do, where does it turn around, and where is it after 8 seconds?",
    saw: "The gaps shrink from 7 m in the first second to 1 m in the fourth. At 4 seconds it stands for an instant, 16 m from the start. Then the gaps grow again, backward, and after 8 seconds it is back where it began. On a graph of its position this is an arch, though the track is straight and level.",
  },
  plan: [
    "Read the axes: is it position or speed that goes upward?",
    "For dots, look at the gaps. Each gap is the way covered in one equal piece of time.",
    "On a position graph the steepness is the speed: difference in position, divided by the difference in time.",
    "Climbing means away from the start, falling means back. Getting steeper means getting faster.",
  ],
  say: {
    ask: "Somebody shows you a position graph that goes up, runs level for a while and then goes down. \"So it drove over a hill,\" they say. What do you answer?",
    points: ["Up on this graph means farther from the start, not higher", "Going up: it moves away", "Level: it stands still while time goes on", "Going down: it comes back"],
    model: "The graph does not show the road. Its height tells how far the thing is from the start. So first it moved away, then it stood still for a while, since time went on and the position did not change. After that it came back toward the start. All of this could have happened on a perfectly flat road. How fast it was can be read from how steep the line is.",
  },
  step: "Read the ride",
  before: { lesson: "time-and-distance", what: "a ball on a ramp, whose place was noted at equal beats" },
  make: (r, level): Made | null => {
    if (level === 1 && r.chance(0.35)) {
      const t1 = r.int(1, 6), dt = r.pick([2, 3, 4, 5, 6, 8]), v = r.pick([1.5, 2, 2.5, 3, 4, 5, 6]), x1 = r.int(1, 12), t2 = t1 + dt, x2 = x1 + v * dt, who = lower(r.pick(MOVERS));
      return {
        question: `On a graph of position against time the line of ${who} is straight. It goes through ${num(x1)} m at ${secs(t1)} and through ${num(x2)} m at ${secs(t2)}. How fast does ${who.replace(/^an? /, "the ")} move?`,
        right: { value: v, why: `It covers ${num(x2)} − ${num(x1)} = ${num(x2 - x1)} m in ${t2} − ${t1} = ${dt} s, and ${num(x2 - x1)} / ${dt} = ${num(v)} m/s.` },
        wrong: [
          { value: x2 / t2, why: `You divided the last position by the last time. That counts the ${num(x1)} m and the ${secs(t1)} before the first point as well.`, mistake: "average-for-now", work: [`${num(x2)} / ${t2} = ${num(x2 / t2)} m/s`] },
          { value: x2 - x1, why: `${num(x2 - x1)} m is how far it came. That took ${dt} seconds, so divide.`, mistake: "stopped-early", work: [`${num(x2)} − ${num(x1)} = ${num(x2 - x1)}`] },
          { value: dt / (x2 - x1), why: "You divided the time by the distance. The speed is how many meters there are for each second.", mistake: "upside-down", work: [`${dt} / ${num(x2 - x1)} = ${num(dt / (x2 - x1))}`] },
        ],
        typed: { unit: "m/s", hint: "How far does it come between the two points, and how long does it take?" },
        solution: [`Between the two points it goes from ${num(x1)} m to ${num(x2)} m, which is ${num(x2 - x1)} m.`, `The time between them is ${t2} − ${t1} = ${dt} seconds.`, `Speed is distance for each second: ${num(x2 - x1)} / ${dt} = ${num(v)} m/s. This is the steepness of the line.`],
        sense: `Check it backward: ${num(v)} m in every second for ${dt} seconds makes ${num(v * dt)} m.`,
        proof: () => slope((t) => x1 + ((x2 - x1) * (t - t1)) / (t2 - t1), t1 + dt / 3),
      };
    }
    if (level === 2 && r.chance(0.3)) {
      const step = r.pick([10, 20, 30]), a = r.int(4, 12) * 10, b = r.int(3, 14) * 10, table = [0, a, 2 * a, 2 * a, 2 * a + b], times = table.map((_, i) => i * step), ask = r.pick([1, 3]), v = (table[ask + 1] - table[ask]) / step, who = lower(r.pick(["A bus", "A tram", "A garbage truck", "A taxi"]));
      return {
        question: `Someone writes down how far ${who} has come. At ${times.map((t) => num(t)).join(", ")} seconds it is at ${table.map((x) => num(x)).join(", ")} meters. How fast was it on average between ${times[ask]} and ${times[ask + 1]} seconds?`,
        right: { value: v, why: `In these ${step} seconds it came from ${num(table[ask])} to ${num(table[ask + 1])} m. That is ${num(table[ask + 1] - table[ask])} / ${step} = ${num(v)} m/s.` },
        wrong: [
          { value: table[ask + 1] / times[ask + 1], why: "That is the average since the beginning. The question asks only about this one piece of the trip.", mistake: "average-for-now", work: [`${num(table[ask + 1])} / ${times[ask + 1]} = ${num(table[ask + 1] / times[ask + 1])} m/s`] },
          { value: table[ask + 1] / step, why: "You took the position instead of the change of position. The first meters were covered before.", mistake: "place-for-speed", work: [`${num(table[ask + 1])} / ${step} = ${num(table[ask + 1] / step)} m/s`] },
          { value: table[ask + 1] - table[ask], why: `That is how many meters it came. It took ${step} seconds for them.`, mistake: "stopped-early", work: [`${num(table[ask + 1])} − ${num(table[ask])} = ${num(table[ask + 1] - table[ask])}`] },
        ],
        typed: { unit: "m/s", hint: "Take the two positions at the beginning and the end of this piece, and only their difference." },
        solution: [`At ${times[ask]} s it is at ${num(table[ask])} m, and at ${times[ask + 1]} s at ${num(table[ask + 1])} m.`, `In between it came ${num(table[ask + 1])} − ${num(table[ask])} = ${num(table[ask + 1] - table[ask])} m, and that took ${step} s.`, `${num(table[ask + 1] - table[ask])} / ${step} = ${num(v)} m/s.`],
        sense: `Between ${times[2]} and ${times[3]} seconds the position does not change. There it stood still.`,
        proof: () => { let sum = 0; for (let i = 0; i < 500; i++) sum += (table[ask + 1] - table[ask]) / 500; return sum / (times[ask + 1] - times[ask]); },
      };
    }
    if (level === 3 && r.chance(0.55)) {
      const [slow, fast, u, v, d] = r.pick([["a walker", "A cyclist", [1.2, 1.5, 2], [5, 6, 7, 8], [100, 150, 200, 300]], ["a truck", "A car", [15, 20], [25, 30, 35], [100, 200, 300, 400]], ["a tortoise", "A hare", [0.1, 0.2], [5, 8, 10], [50, 100, 200]], ["a swimmer", "A rowing boat", [1, 1.5], [3, 4, 5], [40, 60, 90]], ["a jogger", "A dog", [2.5, 3], [8, 10, 12], [60, 80, 120]]] as const), a = r.pick(u), b = r.pick(v), gap = r.pick(d), t = gap / (b - a), where = r.chance(0.4), answer = where ? b * t : t, unit = where ? "m" : "s", T = mid(t, (q) => b * q);
      const the = (x: string) => lower(x).replace(/^an? /, "the ");
      return {
        question: `${capital(slow)} moves at ${num(a)} m/s. ${fast} follows at ${num(b)} m/s and is ${num(gap)} m behind. ${where ? `How many meters does ${the(fast)} go until the two are side by side?` : `After how many seconds does ${the(fast)} catch up?`}`,
        right: { value: answer, why: `The gap shrinks by ${num(b)} − ${num(a)} = ${num(b - a)} m every second, so it is gone after ${num(gap)} / ${num(b - a)} = ${T} s.${where ? ` In that time ${the(fast)} goes ${num(b)} × ${T} = ${num(b * t)} m.` : ""}` },
        wrong: where ? [
          { value: gap, why: `When ${the(fast)} has gone ${num(gap)} m, it is where ${the(slow)} was at the beginning. ${capital(the(slow))} has moved on since.`, mistake: "one-part-only", work: [`${num(gap)} m behind, so ${num(gap)} m to go`] },
          { value: t, why: `${num(t)} is the time in seconds. The question asks how far ${the(fast)} goes in it.`, mistake: "stopped-early", work: [`${num(gap)} / ${num(b - a)} = ${num(t)}`] },
          { value: (b * gap) / (a + b), why: "You added the two speeds. That is right when they come toward each other. Here one runs away from the other.", mistake: "lost-sign", work: [`${num(gap)} / ${num(a + b)} = ${num(gap / (a + b))} s`, `${num(b)} × ${mid(gap / (a + b), (q) => b * q)} = ${num((b * gap) / (a + b))} m`] },
        ] : [
          { value: gap / b, why: `By then ${the(fast)} is where ${the(slow)} was at the beginning. ${capital(the(slow))} has moved on since.`, mistake: "one-part-only", work: [`${num(gap)} / ${num(b)} = ${num(gap / b)} s`] },
          { value: gap / (a + b), why: "You added the two speeds. That is right when they come toward each other. Here one runs away from the other.", mistake: "lost-sign", work: [`${num(gap)} / ${num(a + b)} = ${num(gap / (a + b))} s`] },
          { value: (b * gap) / (b - a), why: `That is how far ${the(fast)} goes. The question asks for the time.`, mistake: "stopped-early", work: [`${num(b)} × ${T} = ${num(b * t)} m`] },
        ],
        typed: { unit, hint: "On a position graph both are straight lines. By how many meters does the gap between them shrink every second?" },
        solution: [`Watch the gap. Every second ${the(fast)} covers ${num(b)} m and ${the(slow)} ${num(a)} m, so the gap shrinks by ${num(b - a)} m.`, `It is ${num(gap)} m at the beginning, so it is gone after ${num(gap)} / ${num(b - a)} = ${T} seconds.`, where ? `In that time ${the(fast)} goes ${num(b)} × ${T} = ${num(b * t)} m.` : "On a position graph this is the point where the steeper line meets the other one."],
        sense: `Zeno would cut this into endlessly many stages. They add up to ${num(t)} seconds and no more.`,
        // Zeno's way: stage after stage, until the rest is nothing.
        proof: () => { let left = gap as number, time = 0; for (let i = 0; i < 400 && left > 1e-12; i++) { const stage = left / b; time += stage; left = a * stage; } return where ? b * time : time; },
      };
    }
    return graphCases(r, level);
  },
};

const LINES = [
  ["runs level", "It stood still", "Time went on, and the position did not change."],
  ["climbs in a straight slanted line", "It moved away from the start at a steady speed", "In every second the position grew by the same amount."],
  ["comes down in a straight slanted line", "It came back toward the start at a steady speed", "In every second the position got smaller by the same amount."],
  ["climbs and gets steeper and steeper", "It moved away and got faster and faster", "In every second the position grew by more than in the second before."],
  ["climbs and gets flatter and flatter", "It moved away and got slower and slower", "In every second the position grew by less than in the second before."],
] as const;
const GAPS = [["get larger and larger", "It is getting faster", "It covers more ground each time than the time before."], ["get smaller and smaller", "It is getting slower", "It covers less ground each time than the time before."], ["are all equal", "It moves at a steady speed", "It covers the same distance each time."]] as const;

const graphCases = fromCases({
  1: [
    (r) => {
      const at = r.int(0, 4), [line, right, why] = LINES[at], other = LINES[[1, 0, 4, 1, 3][at]], who = r.pick(MOVERS), picture = ["It moved along level ground", "It went up a hill", "It went down a hill", "It went up a mountain that gets steeper", "It came close to the top of a hill"][at];
      return {
        question: `${who} moves along a straight track. On a graph of its position against time, one piece of the line ${line}. What was it doing then?`,
        right: [right, why],
        wrong: [[picture, "Up on this graph means farther from the start, not higher. The track may be flat all the way.", "graph-is-a-picture"], [other[1], `Then the line would look different: it ${other[0]}. How steep it is tells the speed, and which way it goes tells the direction.`, "place-for-speed"]],
        solution: ["The axis that goes up shows the position. So the height of the line tells how far from the start it is.", `This piece ${line}.`, `${why} So: ${lower(right)}.`],
        sense: "Follow the line with a finger, moving evenly to the right, and say aloud where the thing is.",
        because: `Put in numbers for a few seconds, such as ${["40, 40, 40", "10, 20, 30", "30, 20, 10", "1, 4, 9", "10, 16, 19"][at]} meters. The differences from one to the next tell the same story.`,
      };
    },
    (r) => {
      const at = r.int(0, 2), [gaps, right, why] = GAPS[at], [thing, mark] = r.pick([["A car leaks oil and leaves a drop on the road every second", "drops"], ["A flash photo shows a rolling ball every tenth of a second", "pictures of the ball"], ["A cart prints a dot on a strip of paper every second", "dots"], ["A horse is filmed, and its place is marked in every tenth picture", "marks"]] as const);
      return {
        question: `${thing}. The gaps between the ${mark} ${gaps}. What does this tell?`,
        right: [right, why],
        wrong: at === 0 ? [["It is getting slower", `Larger gaps look like fewer ${mark}, but the time between them is always the same. More distance in the same time is faster.`, "graph-is-a-picture"], ["It moves at a steady speed", "Then all gaps would be equal, because the time between them is.", "place-for-speed"]] : at === 1 ? [["It is getting faster", `Close together looks quick, but the time between the ${mark} is always the same. Less distance in the same time is slower.`, "graph-is-a-picture"], ["It is moving backward", "It still moves forward, only less each time. What points backward is the change of its velocity.", "lost-sign"]] : [["It stands still", `Then all ${mark} would lie on one spot.`, "place-for-speed"], ["It is getting faster, because it gets farther and farther", "It does get farther. But it gets farther by the same amount each time, and that is a steady speed.", "place-for-speed"]],
        solution: [`The time between two ${mark} is always the same.`, "So each gap is the distance covered in one such piece of time, and that is the speed.", `The gaps ${gaps}. ${why}`],
        sense: "Trackers read footprints in just this way. Far apart means that the animal ran.",
        because: `Give the gaps numbers, such as ${["1, 2, 3, 4", "4, 3, 2, 1", "2, 2, 2, 2"][at]} m in each second. These numbers are the speeds.`,
      };
    },
  ],
  2: [
    (r) => {
      const [a, b] = r.some(PEOPLE, 2), kind = r.int(0, 2), who = kind === 2 ? "Neither. At that moment they are at the same place" : `${a} is faster`;
      return {
        question: `The walks of ${a} and ${b} are drawn on one graph of position against time. ${kind === 0 ? `At 20 seconds the line of ${b} is higher, but the line of ${a} is steeper.` : kind === 1 ? `At 20 seconds the two lines cross, and the line of ${a} is the steeper one.` : "At 20 seconds the two lines cross."} ${kind === 2 ? "What does the crossing tell about them?" : "Who is faster at that moment?"}`,
        right: kind === 2 ? ["They are at the same place at that moment", "Same height on the graph means same position. How fast each one is shows in the steepness."] : [who, "The steepness of a position graph is the speed. The height tells only where somebody is."],
        wrong: kind === 0 ? [[`${b} is faster`, `${b} is farther from the start. That says nothing about the speed now.`, "place-for-speed"], ["Both are equally fast", "Then the two lines would be equally steep.", "place-for-speed"]] : kind === 1 ? [["Both are equally fast, because the lines meet", "Where the lines meet, both are at the same place. Their speeds are the steepness of the lines, and those differ.", "place-for-speed"], [`${b} is faster`, `A flatter line covers less distance in the same time. So ${b} is the slower one.`, "graph-is-a-picture"]] : [["They have the same speed at that moment", "Equal speeds would show as equally steep lines, not as a crossing.", "place-for-speed"], ["Their paths on the ground cross there", "The lines are not paths. Both may walk along the same street, and one passes the other.", "graph-is-a-picture"]],
        solution: ["Height on this graph means position. Steepness means speed.", kind === 0 ? `${b}'s line is higher, so ${b} is farther along.` : "The lines meet, so both are at the same place at that time.", kind === 2 ? "Whether they are equally fast can be seen only from how steep the two lines are." : `${a}'s line is steeper, so ${a} covers more distance in each second.`],
        sense: "A truck far ahead on the highway can be slower than the car behind it.",
        because: kind === 2 ? "Read both positions at 20 seconds from the graph: the two numbers are equal. That is all a crossing says." : "Look one second later. The steeper line has climbed by more, so that person has covered more ground in this second.",
      };
    },
    (r) => {
      const [what, right, why] = r.pick([["runs level, well above zero", "It moved at a steady speed", "On this graph up means faster. A level line means that the speed did not change."], ["runs along the zero line", "It stood still", "The speed was zero all that time."], ["comes down in a straight line, but stays above zero", "It moved forward and got slower", "The speed got smaller, but it was not below zero, so it still moved forward."]] as const), who = r.pick(MOVERS), still = right === "It stood still";
      return {
        question: `A graph shows the speed of ${lower(who)} against time, not its position. One piece of the line ${what}. What was it doing?`,
        right: [right, why],
        wrong: [right.startsWith("It moved forward") ? ["It came back toward the start", "On a position graph that would be so. Here the line shows the speed, and a speed above zero means that it still moves forward.", "place-for-speed"] : still ? ["It moved at a steady speed", "The line is level, so the speed is steady. But the steady value is zero.", "place-for-speed"] : ["It stood still", "On a position graph that would be so. Here the line shows the speed, and it is not zero.", "place-for-speed"], [right.startsWith("It moved forward") ? "It rolled down a slope" : "It moved along level ground", "The line shows neither the road nor its height. It shows how fast the thing was.", "graph-is-a-picture"]],
        solution: ["Read the axis: up means faster here, and the line at the bottom means a speed of zero.", `This piece ${what}.`, `${why} So: ${lower(right)}.`],
        sense: "The same line means different things on different axes. That is why the first look goes to the axes.",
        because: "Think of the speedometer and read it aloud every few seconds. The numbers you would call out are the heights of this line.",
      };
    },
  ],
  3: [
    (r) => {
      const hill = r.chance(0.5), [who, slope1] = hill ? r.pick([["A cyclist rides over a hill without pedaling harder", "hill"], ["A car coasts over a hill with its engine off", "hill"], ["A roller coaster car goes over a hump without any motor", "hump"]] as const) : r.pick([["A skateboarder rolls through a dip without pushing", "dip"], ["A ball rolls down into a hollow and up again on the other side", "hollow"], ["A sled glides through a valley", "valley"]] as const);
      return {
        question: `${who}. What does the graph of the speed against time look like?`,
        right: hill ? ["It goes down first and then up again", "Uphill it gets slower, and downhill faster."] : ["It goes up first and then down again", "On the way down it gets faster, and on the way up slower."],
        wrong: [hill ? ["It goes up first and then down again, like the way itself", `That is the shape of the ${slope1}. The graph shows the speed, and on the way up that gets smaller.`, "graph-is-a-picture"] : ["It goes down first and then up again, like the way itself", `That is the shape of the ${slope1}. The graph shows the speed, and on the way down that gets larger.`, "graph-is-a-picture"], ["It is a level line", "That would mean a steady speed. But the slope changes the speed all the time.", "place-for-speed"]],
        solution: ["The axis that goes up shows the speed, not the height of the way.", hill ? "Going up it loses speed, so the line comes down. At the top it is slowest." : "Going down it gains speed, so the line climbs. At the lowest place it is fastest.", hill ? "On the other side it gets faster again, and the line climbs." : "On the way up it loses speed again, and the line comes down."],
        sense: "The graph of the speed is nearly the way turned upside down. That is no accident: height is paid for with speed.",
        because: "Energy says the same. Where it is high, more of the energy is energy of height, and less is left for the motion.",
      };
    },
    (r) => {
      const [thing, forth, back] = r.pick([["a cart on a track", "to the right", "to the left"], ["an elevator", "upward", "downward"], ["a train", "northward", "southward"], ["the print head of a printer", "to the right", "to the left"]] as const), closer = r.chance(0.5);
      return {
        question: `A graph shows the velocity of ${thing}. Plus means ${forth}. For ten seconds the line is ${closer ? "below zero and climbs toward zero in a straight line" : "level, at a value below zero"}. What was it doing?`,
        right: closer ? [`It moved ${back} and got slower`, `Below zero means ${back}. Coming closer to zero means that it got slower.`] : [`It moved ${back} at a steady speed`, `Below zero means ${back}, and a level line means that the velocity did not change.`],
        wrong: [closer ? [`It moved ${forth} and got faster`, `The line climbs, but it is still below zero. That means ${back}, less and less quickly.`, "lost-sign"] : [`It got slower and slower`, "A velocity below zero is no slowing down. The minus tells the direction, and the level line tells that nothing changed.", "lost-sign"], [closer ? "It climbed up a slope" : `It stood still, ${forth === "upward" ? "low down" : "behind the start"}`, "The line shows neither a slope nor a place. It shows the velocity, and that was not zero.", closer ? "graph-is-a-picture" : "place-for-speed"]],
        solution: [`Plus is ${forth}, so a velocity below zero is a motion ${back}.`, closer ? "The line climbs toward zero. So the number gets closer to zero, for example from −6 to −1 m/s." : "The line is level, so the velocity is the same at every moment.", closer ? `So it still moves ${back}, but more and more slowly.` : `So it moves ${back}, evenly.`],
        sense: closer ? "The acceleration is above zero here, and still the thing gets slower. Plus and minus are directions, not faster and slower." : "A minus sign in front of a velocity is a direction, like left or down.",
        because: `Work out where it is, second by second. The place moves ${back} all the time, ${closer ? "by smaller and smaller steps" : "by the same step each time"}.`,
      };
    },
  ],
});

/** What starts from rest and speeds up evenly: how it is told, and c in s = c t². */
const EVENLY = [["A stone falls from a cliff on the Earth", 4.9, "fallen"], ["A stone falls from a cliff on Mars", 1.86, "fallen"], ["A hammer falls on the Moon", 0.81, "fallen"], ["A ball rolls down a long ramp", 0.3, "rolled"], ["A sled glides down a slope", 1.2, "come"], ["A train sets off", 0.4, "come"], ["A sports car sets off", 2.5, "come"], ["A ball rolls down a gentle ramp", 0.2, "rolled"], ["A soapbox car rolls down a hill", 0.6, "come"], ["A bobsled sets off", 1.5, "come"], ["A drone climbs straight up", 0.8, "climbed"]] as const;

const rightNow: Idea = {
  id: "right-now", name: "The speed at one moment",
  spot: "A formula or a rule tells how far something has come by a certain time, and the question is how fast it goes at one moment.",
  teach: [
    "How do the police know your speed at one spot? Two lines on the road, 5 meters apart, and a clock. If you need 0.25 seconds from one to the other, you did 20 m/s. Nobody waited an hour. The closer the lines, the less your speed can change between them, and the better the answer fits that spot.",
    "Do the same with a formula. Let something go 5 t² meters in t seconds. How fast is it at 3 seconds? At 3 s it is at 45 m. At 4 s it is at 80 m, so 35 m/s. At 3.1 s it is at 48.05 m: 3.05 / 0.1 = 30.5 m/s. At 3.01 s it is at 45.3005 m: 30.05 m/s. You see where this is going: to 30, which is 2 × 5 × 3.",
    "The surplus over 30 was 5, then 0.5, then 0.05. It is always 5 times the short time, so it can be made as small as you like. That is all that \"at this moment\" means. The short time is never zero, and it need not be.",
    "And 45 m in 3 seconds is 15 m/s. That is another question: the average since the start. It started from nothing, so the average is only half of what it does now.",
  ],
  see: {
    demo: { plot: "chord" },
    guess: "The line goes through the stone's place at 2 seconds and its place some time later. Set that time to 2 seconds, so it reaches to 4 seconds, and read off the division. The stone gets faster all the time. At which moment does it really go at this speed?",
    saw: "It says 29.4 m/s, and that is 9.8 × 3. So the stone has this speed at 3 seconds, right in the middle. Set the time to 1 second: 24.5 is 9.8 × 2.5, the middle again. When something speeds up evenly, the average over a stretch is the speed in the middle of it.",
  },
  plan: [
    "Is the speed asked at one moment, or the average over a stretch?",
    "Average: distance covered in the stretch, divided by its time.",
    "At a moment: take a very short stretch, or use the rule. For s = c t² it is v = 2 c t.",
    "Put in the time. Then check: from rest, the speed now is twice the average so far.",
  ],
  say: {
    ask: "Your speedometer shows 80 km/h, but you have been driving for only five minutes. What does the 80 mean, if you have not gone 80 kilometers?",
    points: ["It is not a distance you have covered", "Take a very short time and the short way covered in it", "Divide one by the other", "As the time gets shorter, the result settles on one number"],
    model: "It is no distance that I have covered. It is a rate. Take a very short moment, say a hundredth of a second, and the short piece of road I cover in it, about 22 centimeters. Divide the one by the other and turn it into kilometers and hours. The shorter I make the moment, the less my speed can change in it, and the result settles on one number. That number is my speed right now.",
  },
  step: "How fast, right now?",
  make: (r, level): Made | null => {
    const [story, c, done] = r.pick(EVENLY), [what] = story.split(/ (?=falls|rolls|glides|sets|starts|climbs)/), it = lower(what).replace(/^an? /, "the ");
    if (level === 1) {
      const t = r.pick([2, 3, 4, 5, 6, 8, 10]), v = 2 * c * t, s = c * t * t;
      if (s > (c > 4 ? 200 : 300) || (done === "rolled" && s > 40)) return null;
      return {
        question: `${story}. After t seconds it has ${done} ${num(c)} t² meters. How fast is it going after ${t} seconds?`,
        right: { value: v, why: `For s = ${num(c)} t² the speed is v = 2 × ${num(c)} × t, and at ${t} s that is ${num(v)} m/s.` },
        wrong: [
          { value: s / t, why: `You divided the whole way by the whole time. That is the average since the start. By now ${it} is faster than that.`, mistake: "average-for-now", work: [`${num(c)} × ${t}² = ${num(s)} m`, `${num(s)} / ${t} = ${num(s / t)} m/s`] },
          { value: s, why: `${num(s)} is how many meters it has ${done}. The question asks how fast it is.`, mistake: "place-for-speed", work: [`${num(c)} × ${t}² = ${num(s)}`] },
          { value: 2 * c, why: `${num(2 * c)} m/s is what it gains in each second. After ${t} seconds it has gained that ${t} times.`, mistake: "stopped-early", work: [`2 × ${num(c)} = ${num(2 * c)}`] },
        ],
        typed: { unit: "m/s", hint: "The speed is the rate at which the way grows. How do you get it from c t²?" },
        solution: [`The way is s = ${num(c)} t². In a short extra time Δt it grows by 2 × ${num(c)} × t × Δt, and by a piece with (Δt)² that fades.`, `Divide by Δt: v = 2 × ${num(c)} × t = ${num(2 * c)} t.`, `At t = ${t}: ${num(2 * c)} × ${t} = ${num(v)} m/s.`],
        sense: `It has ${done} ${num(s)} m, on average ${num(s / t)} m/s. From rest the speed now is twice that.`,
        proof: () => slope((q) => c * q * q, t, 1e-4),
      };
    }
    if (level === 2) {
      const t = r.pick([1, 2, 3, 4, 5]), d = r.pick([0.1, 0.5, 1, 1.5, 2, 3]), s1 = c * t * t, s2 = c * (t + d) ** 2, mean = (s2 - s1) / d, now = 2 * c * t, gone = mid(s2 - s1, (q) => q / d);
      if (s2 > (c > 4 ? 200 : 300) || (done === "rolled" && s2 > 40)) return null;
      return {
        question: `${story}. After t seconds it has ${done} ${num(c)} t² meters. What is its average speed between ${num(t)} and ${num(t + d)} seconds?`,
        right: { value: mean, why: `It comes from ${num(s1, 6)} m to ${num(s2, 6)} m in ${num(d)} s, and ${gone} / ${num(d)} = ${num(mean)} m/s.` },
        wrong: [
          { value: now, why: `That is the speed right at ${secs(t)}. In the time after that it gets faster, so the average over the stretch is larger.`, mistake: "one-part-only", work: [`2 × ${num(c)} × ${t} = ${num(now)} m/s`] },
          { value: s2 / (t + d), why: "That is the average since the start. The question is only about the stretch between the two moments.", mistake: "average-for-now", work: [`${num(s2, 6)} / ${num(t + d)} = ${num(s2 / (t + d))} m/s`] },
          { value: c * d, why: `You put the short time into the formula, as if it set off from rest at ${secs(t)}. But by then it was already going at ${num(now)} m/s.`, mistake: "one-part-only", work: [`${num(c)} × ${num(d)}² = ${num(c * d * d)} m`, `${num(c * d * d)} / ${num(d)} = ${num(c * d)} m/s`] },
          { value: s2 - s1, why: `That is the distance it covers in this stretch. Divide it by the time, ${num(d)} s.`, mistake: "stopped-early", work: [`${num(s2, 6)} − ${num(s1, 6)} = ${num(s2 - s1)}`] },
        ],
        typed: { unit: "m/s", hint: "Where is it at the beginning of this stretch, and where at the end?" },
        solution: [`At ${num(t)} s it has ${done} ${num(c)} × ${t}² = ${num(s1, 6)} m, and at ${num(t + d)} s ${num(c)} × ${num(t + d)}² = ${num(s2, 6)} m.`, `In between it covers ${gone} m, and that takes ${num(d)} s.`, `${gone} / ${num(d)} = ${num(mean)} m/s.`, `Or in two pieces: 2 × ${num(c)} × ${t} + ${num(c)} × ${num(d)} = ${num(mean)}. Make the stretch of ${num(d)} s shorter, and the second piece fades away.`],
        sense: `Right at ${num(t)} s it goes at ${num(now)} m/s and at ${num(t + d)} s at ${num(2 * c * (t + d))} m/s. The average lies in the middle.`,
        proof: () => area((q) => 2 * c * q, t, t + d) / d,
      };
    }
    if (r.chance(0.5)) {
      const v0 = r.pick([5, 8, 10, 12, 15, 20, 25, 30]), [world, k] = r.pick([["", 4.9], ["", 4.9], [" on Mars", 1.86], [" on the Moon", 0.81]] as const), top = v0 / (2 * k), ask = r.chance(0.5), high = v0 * top - k * top * top, who = r.pick(PEOPLE);
      if (high > 200) return null;
      return {
        question: `${who} throws a ball straight up${world}. After t seconds its height above the hand is ${v0} t − ${num(k)} t² meters, without air. ${ask ? "How high does it get?" : "After how many seconds is it at its highest point?"}`,
        right: { value: ask ? high : top, why: `Its speed upward is ${v0} − ${num(2 * k)} t. At the top that is zero, after ${v0} / ${num(2 * k)} = ${num(top)} s.${ask ? ` By then it is ${num(high)} m high.` : ""}` },
        wrong: ask ? [
          { value: v0 * top, why: `That is how high it would get if nothing slowed it. Take away the ${num(k)} t².`, mistake: "one-part-only", work: [`${v0} × ${mid(top, (q) => v0 * q)} = ${num(v0 * top)} m`] },
          { value: top, why: `${num(top)} s is when it is at the top. Put this time into the formula for the height.`, mistake: "stopped-early", work: [`${v0} / ${num(2 * k)} = ${num(top)}`] },
          { value: (v0 - k) * top, why: `You took away ${num(k)} t. The formula says ${num(k)} t², so the time comes in twice there.`, mistake: "in-step", work: [`${v0} × ${num(top, 4)} − ${num(k)} × ${num(top, 4)} = ${num((v0 - k) * top)} m`] },
        ] : [
          { value: v0 / k, why: "At that time the height is zero, so the ball is back in the hand. The top comes when the speed is zero, not the height.", mistake: "place-for-speed", work: [`${v0} t = ${num(k)} t²`, `t = ${v0} / ${num(k)} = ${num(v0 / k)} s`] },
          { value: v0 - 2 * k, why: `That is its speed after one second. Find the time at which ${v0} − ${num(2 * k)} t is zero.`, mistake: "stopped-early", work: [`${v0} − ${num(2 * k)} = ${num(v0 - 2 * k)}`] },
          { value: (2 * k) / v0, why: "You divided the wrong way around. A faster throw must take longer to reach the top.", mistake: "upside-down", work: [`${num(2 * k)} / ${v0} = ${num((2 * k) / v0)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: ask ? "m" : "s", hint: "At the highest point it is neither rising nor falling. What does that say about its speed? Get the speed from the formula first." },
        solution: [`The speed upward is the rate at which the height grows: v = ${v0} − 2 × ${num(k)} t = ${v0} − ${num(2 * k)} t.`, "At the highest point it has stopped rising and not yet begun to fall. So v = 0 there.", `${v0} = ${num(2 * k)} t, so t = ${v0} / ${num(2 * k)} = ${num(top, 4)} seconds.`, ...(ask ? [`The height at that time: ${v0} × ${num(top, 4)} − ${num(k)} × ${num(top, 4)}² = ${num(high)} m.`] : [])],
        sense: ask ? `On average it rose at half of ${v0} m/s, and ${num(v0 / 2)} × ${mid(top, (q) => (v0 / 2) * q)} is ${num((v0 / 2) * top)} m, the same.` : "It needs just as long to come down again.",
        proof: () => { const b = moving({ vy: v0 }, () => [0, -2 * k], (q) => q.vy <= 0, top / 5000); return ask ? b.y : b.t; },
      };
    }
    const V = 2 * c * r.pick([1.5, 2, 2.5, 3, 4, 5, 6]), t = V / (2 * c), way = c * t * t, ask = r.chance(0.5);
    if (way > (c > 4 ? 200 : 300) || (done === "rolled" && way > 40)) return null;
    return {
      question: `${story}. After t seconds it has ${done} ${num(c)} t² meters. ${ask ? `How many meters has it ${done} when it is going at ${num(V)} m/s?` : `After how many seconds is it going at ${num(V)} m/s?`}`,
      right: { value: ask ? way : t, why: `v = ${num(2 * c)} t, so it goes at ${num(V)} m/s after ${num(V)} / ${num(2 * c)} = ${num(t)} s.${ask ? ` By then it has ${done} ${num(c)} × ${num(t)}² = ${num(way)} m.` : ""}` },
      wrong: ask ? [
        { value: V * t, why: `It had the ${num(V)} m/s only at the end. Before that it was slower.`, mistake: "full-speed-all-the-way", work: [`${num(V)} × ${num(t)} = ${num(V * t)} m`] },
        { value: t, why: `${num(t)} s is when it gets this fast. How far it has come by then is asked.`, mistake: "stopped-early", work: [`${num(V)} / ${num(2 * c)} = ${num(t)}`] },
        { value: c * V * V, why: "You put the speed in the place of the time. First find out when it goes that fast.", mistake: "place-for-speed", work: [`${num(c)} × ${num(V)}² = ${num(c * V * V)}`] },
      ] : [
        { value: V / c, why: `You divided by ${num(c)}, as if the average were asked. The speed at a moment grows by ${num(2 * c)} m/s every second.`, mistake: "average-for-now", work: [`${num(V)} / ${num(c)} = ${num(V / c)} s`] },
        { value: Math.sqrt(V / c), why: `You set the way equal to ${num(V)}. But ${num(V)} m/s is a speed, and the formula gives meters.`, mistake: "place-for-speed", work: [`${num(c)} t² = ${num(V)}`, `t = ${num(Math.sqrt(V / c))} s`] },
        { value: way, why: `That is how far it has ${done} by then. The time is asked.`, mistake: "place-for-speed", work: [`${num(c)} × ${num(t)}² = ${num(way)} m`] },
      ],
      typed: { unit: ask ? "m" : "s", hint: "First turn the formula for the way into one for the speed. When does that give the speed you want?" },
      solution: [`From s = ${num(c)} t² comes the speed v = 2 × ${num(c)} × t = ${num(2 * c)} t.`, `It should be ${num(V)} m/s, so t = ${num(V)} / ${num(2 * c)} = ${num(t)} seconds.`, ask ? `By then it has ${done} ${num(c)} × ${num(t)}² = ${num(way)} m.` : `Check: ${num(2 * c)} × ${num(t)} = ${num(V)} m/s.`],
      sense: `The average up to then is half as large, ${num(V / 2)} m/s, and in ${secs(t)} that makes ${num(way)} m.`,
      proof: () => { const b = moving({}, () => [2 * c, 0], (q) => q.vx >= V, t / 5000); return ask ? b.x : b.t; },
    };
  },
};

/** t², t³ or just t. */
const pow = (n: number): string => (n === 1 ? "t" : `t${["", "", "²", "³", "⁴"][n]}`);
/** What grows by a formula in t: the sentence, the unit, the question about the rate, the unit of the rate, what one of t is called, and the largest rate that is still believable. */
const GROWING = [["The height of a model rocket in its first seconds is", "meters", "How fast does it rise", "m/s", "second", 100], ["The distance of a drone from its pilot is", "meters", "How fast does it fly", "m/s", "second", 30], ["The water in a tank that is being filled is", "liters", "How much runs in each second", "liters per second", "second", 50], ["The surface of a spreading oil spill is", "square meters", "How fast does it grow", "m² per minute", "minute", 100], ["The surface of a patch of mold is", "square centimeters", "How fast does it grow", "cm² per day", "day", 40]] as const;

const powerRule: Idea = {
  id: "power-rule", name: "From a formula to its rate of change",
  spot: "A formula with powers of t is given, and the question is how fast the thing changes at some moment.",
  teach: [
    "Take a cube of ice with an edge of t centimeters. Its volume is t³. Now a thin layer freezes onto three of its faces, the front, the side and the top, and every edge gets longer by a hair. Each face has the area t². So the volume has grown by 3 t² times the thickness of the layer. The thin rods and the tiny corner where the layers meet do not count. That is the whole rule for t³: its rate is 3 t².",
    "A square gets two strips, each t long, so t² grows at the rate 2 t. Do you see the pattern? The number of sides that grow comes down in front, and what is left has one power less.",
    "Most formulas are sums of pieces. For s = 0.5 t³ + 4 t + 9 go through them one by one. 0.5 t³ gives 0.5 × 3 t² = 1.5 t². 4 t gives 4, for whoever goes 4 m each second goes at 4 m/s. The 9 gives nothing: a head start makes nobody faster. Together 1.5 t² + 4.",
    "When two things that both change are multiplied, let one change at a time: x y grows by x times the rate of y, plus y times the rate of x.",
  ],
  see: {
    demo: { plot: "tramtrip" },
    guess: "In its first 20 seconds the tram is at 0.4 t² meters. Work out with the rule how fast it is at 5, 10 and 15 seconds. From 20 to 40 seconds it is at 16 t − 160. What does the rule say there? Then slide and compare.",
    saw: "At 5, 10 and 15 seconds the steepness is 4, 8 and 12 m/s, as 0.8 t says. From 20 to 40 seconds it is 16 m/s at every moment. The −160 does nothing to the steepness: it only moves the whole line down.",
  },
  plan: [
    "Split the formula into its pieces, at every + and −.",
    "In each piece: the power comes down in front, and the power gets one smaller. A fixed factor stays.",
    "A piece with a plain t leaves its factor. A fixed number alone leaves nothing.",
    "Two factors that both change: let one change at a time, and add.",
    "Only now put in the time.",
  ],
  say: {
    ask: "Why does the 7 in s = 5 t + 7 make no difference to the speed?",
    points: ["The 7 tells where it was at time zero", "It is the same at every moment", "The speed is about how the position changes", "Something that never changes adds nothing to a change"],
    model: "The 7 says that it began 7 meters ahead. It has these 7 meters at every moment, now and a second later. When I ask how far it came in that second, I subtract the two positions, and the 7 drops out. What is left is 5 meters in each second. Where somebody started has nothing to do with how fast they are.",
  },
  step: "Rules that save work",
  make: (r, level): Made | null => {
    const [story, unit, ask, rate, one, most] = r.pick(GROWING);
    if (level === 1) {
      const n = r.pick([2, 3, 3, 4]), c = r.pick(n === 2 ? [0.5, 1.5, 2, 3, 4, 5] : n === 3 ? [0.1, 0.2, 0.5, 2] : [0.1, 0.05, 0.02]), t = r.pick(n === 4 ? [2, 3] : [2, 3, 4, 5]), v = n * c * t ** (n - 1), s = c * t ** n, high = n > 2 ? n - 1 : 1, alone = n * c === 1, lead = alone ? pow(n - 1) : `${num(n * c)} ${pow(n - 1)}`;
      if (v > most) return null;
      return {
        question: `${story} ${num(c)} ${pow(n)} ${unit} after t ${one}s. ${ask} at t = ${t}?`,
        right: { value: v, why: `The ${n} comes down and the power gets one smaller: ${n} × ${num(c)} ${pow(n - 1)} = ${lead}. At t = ${t} that is ${num(v)}.` },
        wrong: [
          { value: s, why: `${num(s)} is how much there is at that moment, in ${unit}. The question asks how fast it grows.`, mistake: "place-for-speed", work: [`${num(c)} × ${t}${raised(n)} = ${num(s)}`] },
          { value: n * c * t ** n, why: `You brought the ${n} down, but the power stayed ${n}. It has to get one smaller.`, mistake: "power-halfway", work: [`${n} × ${num(c)} × ${t}${raised(n)} = ${num(n * c * t ** n)}`] },
          { value: c * t ** (n - 1), why: `The power got smaller, but the ${n} was lost. It has to come down in front.`, mistake: "power-halfway", work: [`${num(c)} × ${t}${high > 1 ? raised(high) : ""} = ${num(c * t ** (n - 1))}`] },
        ],
        typed: { unit: rate, hint: `For c ${pow(n)} the rate is ${n} c ${pow(n - 1)}. Put in the time last.` },
        solution: [`The rule for a power: the ${n} comes down in front, and the power gets one smaller. The factor ${num(c)} stays.`, `So the rate is ${n} × ${num(c)} ${pow(n - 1)} = ${lead}.`, alone && n === 2 ? `At t = ${t} that is ${num(v)} ${rate}.` : `At t = ${t}: ${alone ? "" : `${num(n * c)} × `}${n === 2 ? t : `${t}${raised(n - 1)}`} = ${num(v)} ${rate}.`],
        sense: `Up to now it grew by ${num(s / t)} per ${one} on average. The rate grows with time, so now it is larger: ${n} times as large, just the power.`,
        proof: () => slope((q) => c * q ** n, t, 1e-4),
      };
    }
    if (level === 2) {
      const n = r.pick([2, 2, 3]), a = r.pick(n === 2 ? [0.5, 1.5, 2, 3, 4] : [0.2, 0.5, 1, 2]), b = r.pick([2, 3, 4, 5, 6, 8]), d = r.pick([0, 3, 5, 6, 10, 12]), t = r.pick([1, 2, 3, 4]), first = n * a * t ** (n - 1), v = first + b, s = a * t ** n + b * t + d, front = a === 1 ? "" : `${num(a)} `, lead = n * a === 1 ? pow(n - 1) : `${num(n * a)} ${pow(n - 1)}`, times = n * a === 1 ? "" : `${num(n * a)} × `, now = `${times}${n === 2 ? t : `${t}²`}`;
      if (v > most) return null;
      return {
        question: `${story} ${front}${pow(n)} + ${b} t${d ? ` + ${d}` : ""} ${unit} after t ${one}s. ${ask} at t = ${t}?`,
        right: { value: v, why: `The rate is ${lead} + ${b}. At t = ${t} that is ${num(first)} + ${b} = ${num(v)}.` },
        wrong: [
          { value: s, why: `${num(s)} is how much there is at that moment. The question asks how fast it changes.`, mistake: "place-for-speed", work: [`${num(a * t ** n)} + ${b * t}${d ? ` + ${d}` : ""} = ${num(s)}`] },
          { value: first, why: `The piece ${b} t was left out. It grows too, by ${b} in every ${one}.`, mistake: "power-halfway", work: [`${times ? `${now} = ` : ""}${num(first)}, and nothing for ${b} t`] },
          { value: first + b * t, why: `The rate of ${b} t is ${b}, without the t. After one more ${one} there are ${b} more, whatever the time is.`, mistake: "power-halfway", work: [`${num(first)} + ${b} × ${t} = ${num(first + b * t)}`] },
          ...(d ? [{ value: v + d, why: `The ${d} stayed in. It is there at every moment and never changes, so it adds nothing to the rate.`, mistake: "power-halfway", work: [`${num(first)} + ${b} + ${d} = ${num(v + d)}`] }] : []),
        ],
        typed: { unit: rate, hint: "Go piece by piece. What does each one give when you ask how fast it changes?" },
        solution: [`${front}${pow(n)}: the ${n} comes down, the power gets one smaller. That gives ${lead}.`, `${b} t: it grows by ${b} in every ${one}, so it gives ${b}.`, ...(d ? [`${d}: it never changes, so it gives nothing.`] : []), `Together ${lead} + ${b}. At t = ${t}: ${now} + ${b} = ${num(v)} ${rate}.`],
        sense: `At t = 0 the rate was ${b}, and it has been growing since.`,
        proof: () => slope((q) => a * q ** n + b * q + d, t, 1e-4),
      };
    }
    if (r.chance(0.6)) {
      const [thing, len, x0, y0] = r.pick([["A picture on a screen is made larger", "cm", [10, 12, 15, 20], [8, 10, 25, 30]], ["A piece of dough is rolled out", "cm", [10, 12, 15], [15, 20, 25]], ["An oil film on a lake is roughly a rectangle and spreads", "m", [4, 6, 10], [8, 12, 15]], ["The mown part of a meadow gets larger on two sides", "m", [10, 20, 30], [15, 25, 40]]] as const), a = r.pick(x0), b = r.pick(y0), p = r.pick([1, 2, 3, 4, 5]), q = r.pick([1, 2, 3, 4, 6]), t = r.pick([1, 2, 3, 4, 5]), x = a + p * t, y = b + q * t, v = x * q + y * p;
      const minutes = len === "m" ? "minute" : "second", [long, length] = thing.startsWith("A picture") ? ["high", "height"] : ["long", "length"];
      return {
        question: `${thing}. It is ${a} + ${p === 1 ? "" : `${p} `}t ${len} wide and ${b} + ${q === 1 ? "" : `${q} `}t ${len} ${long} after t ${minutes}s. How fast does its area grow at t = ${t}?`,
        right: { value: v, why: `At t = ${t} it is ${x} by ${y} ${len}. The strips are ${x} × ${q} and ${y} × ${p}: together ${v}.` },
        wrong: [
          { value: p * q, why: "You multiplied the two rates. That is only the tiny corner where the two new strips meet, and it fades.", mistake: "multiply-changes", work: [`${p} × ${q} = ${p * q}`] },
          { value: x * q, why: `That is one of the two strips. The width grows as well, along the whole ${length} of ${y} ${len}.`, mistake: "one-part-only", work: [`${x} × ${q} = ${x * q}`] },
          { value: x * y, why: `That is the area itself at this moment. The question asks how fast it grows.`, mistake: "place-for-speed", work: [`${x} × ${y} = ${num(x * y)}`] },
          { value: (x * y) / t, why: "You divided the area by the time. It did not begin at zero, and it does not grow evenly.", mistake: "average-for-now", work: [`${num(x * y)} / ${t} = ${num((x * y) / t)}`] },
        ],
        typed: { unit: `${len}² per ${minutes}`, hint: "Let one side grow at a time. Each makes a strip along the other side. How large are the two strips in one short moment?" },
        solution: [`At t = ${t} the width is ${a} + ${p === 1 ? "" : `${p} × `}${t} = ${x} ${len} and the ${length} ${b} + ${q === 1 ? "" : `${q} × `}${t} = ${y} ${len}.`, `The width grows by ${p} ${len} per ${minutes}. That adds a strip along the ${length}: ${y} × ${p} = ${y * p}.`, `The ${length} grows by ${q} ${len} per ${minutes}. That adds a strip along the width: ${x} × ${q} = ${x * q}.`, `The corner where they meet fades. Together ${y * p} + ${x * q} = ${v} ${len}² per ${minutes}.`],
        sense: "Multiply out the two brackets, and the power rule must give the same. Try it.",
        proof: () => slope((u) => (a + p * u) * (b + q * u), t, 1e-4),
      };
    }
    const [story2, c, t, u2, per, does] = r.pick([["The ice on a lake is c √t centimeters thick after t days of steady frost", r.pick([2, 2.4, 3, 3.5]), r.pick([4, 9, 16, 25, 36]), "cm per day", "day", "does it get thicker"], ["A stain creeps through a paper towel. After t seconds it reaches c √t millimeters", r.pick([4, 5, 6, 8]), r.pick([4, 9, 16, 25, 49]), "mm per second", "second", "does it creep on"], ["Damp creeps up an old wall. After t days it has climbed c √t millimeters", r.pick([12, 15, 20, 30]), r.pick([4, 9, 16, 25, 36]), "mm per day", "day", "does it climb"]] as const), root = Math.sqrt(t), v = c / (2 * root);
    return {
      question: `${story2.replace("c √t", `${num(c)} √t`)}. How fast ${does} at t = ${t}?`,
      right: { value: v, why: `The rate of √t is 1 / (2√t). So it is ${num(c)} / (2 × ${root}) = ${num(v)} ${u2}.` },
      wrong: [
        { value: c * root, why: `That is how far it has come by then. The question asks how much is added per ${per} now.`, mistake: "place-for-speed", work: [`${num(c)} × √${t} = ${num(c * root)}`] },
        { value: c / root, why: `That is the average since the beginning. It grew quickly at first and slowly now, so the rate now is only half of that.`, mistake: "average-for-now", work: [`${num(c * root)} / ${t} = ${num(c / root)}`] },
        { value: (c * root) / 2, why: "The ½ came down, but the power was not lowered. From ½ it goes down to −½, and that means divided by the root.", mistake: "power-halfway", work: [`½ × ${num(c)} × √${t} = ${num((c * root) / 2)}`] },
      ],
      typed: { unit: u2, hint: "√t is t to the power ½. Bring the ½ down and lower the power by one. What does the power −½ mean?" },
      solution: ["√t is t to the power ½. The rule holds for such powers as well.", "The ½ comes down, and the power goes down to −½. That means one divided by the root: the rate of √t is 1 / (2√t).", `The factor ${num(c)} stays: ${num(c)} / (2√t).`, `At t = ${t}: ${num(c)} / (2 × ${root}) = ${num(v)} ${u2}.`],
      sense: "It gets slower and slower, though it never stops. The farther it has come, the longer is the way for whatever follows.",
      proof: () => slope((q) => c * Math.sqrt(q), t, 1e-4),
    };
  },
};

/** Something made of one thing that comes in several times: what is said, the whole and the part when it is told backward, what is asked, the power, why, and in which time it changes by a few percent. */
const POWERS = [
  ["The side of a square grows", "The area of a square", "its side", "the area", 2, "The area is side × side, so the side comes in twice.", "per second"],
  ["The edge of a cube of ice shrinks", "The volume of a cube of ice", "its edge", "the volume", 3, "The volume is edge × edge × edge, so the edge comes in three times.", "per minute"],
  ["The radius of a round oil spill grows", "The area of a round oil spill", "its radius", "the area", 2, "The area is π r², so r comes in twice. The π is fixed.", "per hour"],
  ["The radius of a snowball grows", "The volume of a snowball", "its radius", "the volume", 3, "The volume is (4/3) π r³, so r comes in three times. The rest is fixed.", "per minute"],
  ["The radius of a soap bubble grows", "The surface of a soap bubble", "its radius", "the surface", 2, "The surface is 4 π r², so r comes in twice. The 4 π is fixed.", "per second"],
  ["The speed of a train grows", "The energy of movement of a train", "its speed", "its energy of movement", 2, "The energy is ½ m v², so v comes in twice. The ½ and the m are fixed.", "per second"],
  ["The speed of the wind grows", "The power that a wind turbine can draw", "the speed of the wind", "the power that a wind turbine can draw from it", 3, "The power goes with v³, so v comes in three times.", "per minute"],
  ["The radius of a tree trunk grows", "The cross-section of a tree trunk", "its radius", "its cross-section", 2, "The cross-section is π r², so r comes in twice. The π is fixed.", "per year"],
] as const;
/** Two things that both change: story with two gaps, what is asked, and the powers of the two. */
const PAIRS = [
  ["Somebody pulls at a cylinder on a screen. Its radius r grows by A% per second and its height h shrinks by B% per second", "its volume π r² h", 2, 1, 1, -1, "r", "h"],
  ["A truck loses sand and speeds up. Its speed grows by A% per second and its mass shrinks by B% per second", "its energy of movement ½ m v²", 2, 1, 1, -1, "v", "m"],
  ["A gust pushes on a sail that is being pulled in. The speed of the wind grows by A% per second and the area of the sail shrinks by B% per second", "the force, which goes with A v²", 2, 1, 1, -1, "v", "A"],
  ["A car speeds up in a curve that opens. Its speed grows by A% per second and the radius of the curve grows by B% per second", "the acceleration toward the inside, v² / r", 2, -1, 1, 1, "v", "r"],
  ["A shop sells more and lowers the price. The number sold grows by A% a month and the price falls by B% a month", "the income, number × price", 1, 1, 1, -1, "the number", "the price"],
  ["A gas is heated and squeezed. Its absolute temperature grows by A% per minute and its volume shrinks by B% per minute", "its pressure, which goes as T / V", 1, -1, 1, -1, "T", "V"],
  ["A star swallows gas and swells. Its mass grows by A% in a million years and its radius by B%", "the pull at its surface, which goes as M / R²", 1, -2, 1, 1, "M", "R"],
] as const;
/** Powers that are no whole numbers, or below zero. */
const ODD = [
  ["The time for one swing of a pendulum goes with the root of its length", "the length", "the time of a swing", 0.5, ""], ["The speed of a satellite goes as 1 / √r, where r is its distance from the center of the Earth", "the distance", "its speed", -0.5, "per day"],
  ["The time for one trip around a planet goes as r^(3/2), where r is the distance", "the distance", "the time for one trip", 1.5, "per year"], ["The pull of the Sun goes as 1 / r²", "the distance r of a comet", "the pull of the Sun on the comet", -2, "per day"],
  ["The tides that a moon raises go as 1 / r³", "its distance r", "the height of the tides", -3, "in a million years"], ["The time to fall from a height h goes with √h", "the height", "the time of the fall", 0.5, ""],
  ["The light of a hot body goes with T⁴, where T is its absolute temperature", "the temperature", "the light", 4, "per minute"],
] as const;
/** A sentence begins with a capital, but v stays v. */
const upper = (name: string): string => (name.length > 1 ? capital(name) : name);
/** "+3" or "−3". */
const signed = (x: number): string => `${x < 0 ? "−" : "+"}${num(Math.abs(x))}`;
/** A power written the way the lesson does it. */
const powerName = (p: number): string => ({ "0.5": "½", "-0.5": "−½", "1.5": "3/2" })[String(p)] ?? num(p);
const percent = (x: number): string => `${num(x)}%`;

const shares: Idea = {
  id: "shares", name: "Growth in percent adds up",
  spot: "Everything is told in percent or as a share: one thing changes by so many percent, and another thing is made from it by multiplying, dividing or taking powers.",
  teach: [
    "A shop sells 100 jars at 10 dollars, which makes 1,000 dollars. Now the price goes up by 2% and the number by 3%. That is 103 jars at 10.20, or 1,050.60 dollars. The income has grown by 5.06%. The 5 are the two shares, added. The 0.06 comes from the corner, 2% of 3%, and for small changes it is not worth a thought.",
    "Now let one thing come in several times. A cube has the volume edge × edge × edge. If the edge grows by 1%, each of the three factors brings its 1%, and the volume grows by 3%. So the power tells how often the share counts. A fixed number such as π or ½ never changes, so it brings nothing.",
    "What you divide by works against you. If the way grows by 5% and the time by 2%, the speed grows by 3%.",
    "This holds for every power, also for ½ and for −2. With a root only half of the share comes through. With 1/r², a distance that is 1% larger makes a pull that is 2% smaller. You never need to know how large the things are.",
  ],
  see: {
    demo: { plot: "keplerthird" },
    guess: "The time of an orbit goes with the distance to the power 3/2. Set the distance to 10 and read off the years. Then go to 9.9, which is 1% closer in. By how many percent will the time be shorter?",
    saw: "It goes from 31.62 to 31.15 years. That is 0.47 less, or 1.5%: one and a half times the 1%. Try it from 5 to 4.9 as well. There 2% less distance makes 3% less time.",
  },
  plan: [
    "Write the thing as factors: what is multiplied, what is divided, and with which power.",
    "For each factor write down its share, with a minus if it shrinks.",
    "Multiply each share by the power of that factor. What stands below the line gets a minus.",
    "Add them up. Fixed numbers bring nothing.",
  ],
  say: {
    ask: "A balloon's radius grows by 1%. Why does its volume grow by 3%, and not by 1%?",
    points: ["The volume is made of radius × radius × radius", "Each of the three factors grows by 1%", "For small changes these shares add up", "The fixed (4/3) π plays no part"],
    model: "The volume goes with radius times radius times radius. When the radius gets 1% larger, the balloon gets 1% wider, 1% higher and 1% deeper. Each of these makes the volume 1% larger, and all three happen together, so it is 3%. The (4/3) π in front is the same before and after, so it does not matter. And I did not have to know how big the balloon is.",
  },
  step: "A shortcut for products",
  make: (r, level): Made | null => {
    /** The share of a product of powers, measured with real small steps. */
    const measured = (parts: [share: number, power: number][]) => { const e = 1e-6; return (parts.reduce((all, [share, power]) => all * (1 + (share / 100) * e) ** power, 1) - 1) / e * 100; };
    if (level === 1) {
      const [story, whole, part, what, p, why, per] = r.pick(POWERS), x = r.pick([0.2, 0.3, 0.4, 0.5, 1, 1.5, 2, 2.5, 3, 4]), back = r.chance(0.3), shrinks = story.endsWith("shrinks"), verb = shrinks ? "shrink" : "grow", thing = lower(story).replace(/ (grows|shrinks)$/, "");
      return {
        question: back ? `${whole} ${verb}s by ${percent(p * x)} ${per}. By how many percent does ${part} ${verb}?` : `${story} by ${percent(x)} ${per}. By how many percent does ${what} ${verb}?`,
        right: { value: back ? x : p * x, why: `${why} So the share counts ${p === 2 ? "twice" : "three times"}: ${back ? `${percent(p * x)} / ${p} = ${percent(x)}` : `${p} × ${percent(x)} = ${percent(p * x)}`}.` },
        wrong: [
          { value: back ? p * x : x, why: "You let both change in step. But one of them comes in several times.", mistake: "in-step", work: [back ? `${percent(p * x)}, as before` : `${percent(x)}, the same`] },
          { value: back ? p * p * x : x ** p, why: back ? "You multiplied by the power. Backward, from the whole to one factor, it has to be divided." : `You took the ${p === 2 ? "square" : "cube"} of the percent. The shares of the factors are added, not multiplied.`, mistake: back ? "upside-down" : "multiply-changes", work: [back ? `${p} × ${percent(p * x)} = ${percent(p * p * x)}` : `${Array(p).fill(num(x)).join(" × ")} = ${num(x ** p)}`] },
          { value: back ? p * x - 1 : (p + 1) * x, why: back ? "Percent do not go down by one like a power. Divide the share by how often the factor comes in." : "One factor too many was counted. Fixed numbers bring no share of their own.", mistake: "power-halfway", work: [back ? `${num(p * x)} − 1 = ${num(p * x - 1)}` : `${p + 1} × ${percent(x)} = ${percent((p + 1) * x)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: `% ${per}`, hint: `How many times does ${back ? part : thing} come in as a factor? Each time brings its own share.` },
        solution: [why, "Shares of factors add up, and fixed numbers bring nothing.", back ? `So ${percent(p * x)} is ${p} times the share we look for: ${num(p * x)} / ${p} = ${num(x)}.` : `So ${Array(p).fill(num(x)).join(" + ")} = ${num(p * x)}.`],
        sense: "The size does not matter. A small one and a huge one both change by this many percent.",
        proof: () => (back ? solve((q) => measured([[q, p]]) - p * x, 0, 50) : measured([[x, p]])),
      };
    }
    if (level === 2) {
      const [story, what, pa, pb, sa, sb, one, two] = r.pick(PAIRS), a = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), b = r.pick([0.5, 1, 1.5, 2, 3, 4, 6]), first = pa * a * sa, second = pb * b * sb, sum = first + second, once = Math.sign(pb) * b * sb, per = story.includes("million years") ? "in a million years" : story.includes("month") ? "a month" : story.includes("minute") ? "per minute" : "per second";
      if (Math.abs(sum) < 0.5) return null;
      const say = (x: number) => (Math.abs(x) < 1e-9 ? "It stays the same" : `It ${x > 0 ? "grows" : "shrinks"} by ${num(Math.abs(x))}%`), show = (x: number) => ({ text: say(x), value: say(x) });
      return {
        question: `${story.replace("A%", percent(a)).replace("B%", percent(b))}. How does this change ${what}, ${per}?`,
        right: { ...show(sum), why: `${upper(one)} brings ${signed(first)}% and ${two} ${signed(second)}%. Together that is ${signed(sum)}%.` },
        wrong: [
          { ...show(a * sa + once), why: `You counted each share only once. ${upper(pa === 2 ? one : two)} comes in with a square, so its share counts twice.`, mistake: "in-step", work: [`${num(a * sa)} ${plus(once)} = ${num(a * sa + once)}`] },
          { ...show(first - second), why: `The share of ${two} went in with the wrong sign. ${pb < 0 ? `It stands below the line, so when it ${sb > 0 ? "grows, it makes the whole smaller" : "shrinks, it makes the whole larger"}.` : "It shrinks, and that makes the whole smaller."}`, mistake: "lost-sign", work: [`${num(first)} ${plus(-second)} = ${num(first - second)}`] },
          { ...show(first), why: `You left out ${two}. It changes as well.`, mistake: "one-part-only", work: [`Only ${one}: ${signed(first)}%`] },
          { ...show((first * second) / 1), why: "You multiplied the shares. They have to be added.", mistake: "multiply-changes", work: [`${num(first)} × ${second < 0 ? `(${num(second)})` : num(second)} = ${num(first * second)}`] },
        ],
        solution: [`Look at how ${what.split(",")[0].replace(/^its /, "the ")} is made, and ask what each factor brings.`, `${upper(one)}: the share is ${signed(a * sa)}%, and the power is ${num(pa)}. That brings ${signed(first)}%.`, `${upper(two)}: the share is ${signed(b * sb)}%, and the power is ${num(pb)}${pb < 0 ? ", because it stands below the line" : ""}. That brings ${signed(second)}%.`, `Fixed numbers bring nothing. ${num(first)} ${plus(second)} = ${num(sum)}, so it gets ${num(Math.abs(sum))}% ${sum > 0 ? "larger" : "smaller"}.`],
        sense: first * second > 0 ? "Both push the same way here, so the result is larger than each share alone." : `The two pull against each other, and ${sum > 0 === first > 0 ? one : two} wins.`,
        proof: () => say(round(measured([[a * sa, pa], [b * sb, pb]]))),
      };
    }
    const [story, name, what, p, time] = r.pick(ODD), per = time && ` ${time}`, x = r.pick([0.2, 0.4, 0.5, 1, 1.5, 2, 3]), up = r.chance(0.5), back = r.chance(0.35), change = p * x * (up ? 1 : -1), way = change > 0 ? "larger" : "smaller", size = Math.abs(p) * x;
    const opposite = p < 0 ? "It stands below the line, so it works the other way around." : "";
    return {
      question: back ? `${story}. Now ${what} gets ${percent(size)} ${way}${per}. By how many percent does ${name} ${up ? "grow" : "shrink"}?` : `${story}. Now ${name} ${up ? "grows" : "shrinks"} by ${percent(x)}${per}. By how many percent does ${what} get ${way}?`,
      right: { value: back ? x : size, why: `The power is ${powerName(p)}, and it tells how much of the share comes through: ${back ? `${num(size)} / ${num(Math.abs(p))} = ${num(x)}` : `${num(Math.abs(p))} × ${num(x)} = ${num(size)}`}%. ${opposite}`.trim() },
      wrong: [
        { value: back ? size : x, why: `They do not change in step. The power ${powerName(p)} stands between them.`, mistake: "in-step", work: [`${percent(back ? size : x)}, the same`] },
        { value: back ? size * Math.abs(p) : x / Math.abs(p), why: back ? "You multiplied by the power. Here you go back from the whole to the one thing in it, so divide." : "You divided by the power. The share of the thing inside is multiplied by it.", mistake: "upside-down", work: [back ? `${num(Math.abs(p))} × ${num(size)} = ${num(size * Math.abs(p))}` : `${num(x)} / ${num(Math.abs(p))} = ${num(x / Math.abs(p))}`] },
        { value: back ? size ** (1 / Math.abs(p)) : x ** Math.abs(p), why: "You raised the percent itself to a power. A share is multiplied by the power, never raised to it.", mistake: "multiply-changes", work: [back ? `${num(size)} to the power 1/${num(Math.abs(p))} is ${num(size ** (1 / Math.abs(p)))}` : `${num(x)} to the power ${num(Math.abs(p))} is ${num(x ** Math.abs(p))}`] },
      ],
      typed: { unit: `%${per}`, hint: "The power is the exchange rate between the two shares." },
      solution: [`${capital(what)} is made of one thing that changes, with the power ${powerName(p)}. ${opposite}`.trim(), "The power tells how often the share counts. This holds for halves and for powers below zero just as for 2 and 3.", back ? `So ${num(size)}% is ${num(Math.abs(p))} times the share we look for: ${num(size)} / ${num(Math.abs(p))} = ${num(x)}%.` : `${num(Math.abs(p))} × ${num(x)} = ${num(size)}%, and it gets ${way}.`],
      sense: Math.abs(p) < 1 ? "With a root the result always changes by less than the thing under it." : p < 0 ? `The ${-p} says how many times as large the change is. The minus says only that one grows while the other shrinks.` : "With a power above 1 the result always changes by more than the thing itself.",
      proof: () => { const one = Math.abs(measured([[up ? x : -x, p]])); return back ? (x * size) / one : one; },
    };
  },
};

const RIDES = [["A tram", 0.5, 1.2, 8, 16], ["A subway train", 0.8, 1.3, 12, 24], ["A car", 1, 3, 10, 30], ["An elevator", 0.5, 1.2, 1.5, 5], ["A bicycle", 0.4, 1, 4, 10], ["A bus", 0.6, 1.2, 8, 14]] as const;

const areaUnderSpeed: Idea = {
  id: "area-under-speed", name: "From the speed back to the distance",
  spot: "The speed is known at every moment, as a graph, a formula or a story with several stretches, and the distance is asked.",
  teach: [
    "Water runs from a tap into a tub. If it runs evenly, 6 liters a minute for 10 minutes make 60 liters. If somebody keeps turning the tap, write down the flow every few seconds, work out the little bit that came in each time, and add the bits. A speedometer is such a flow. It tells how many meters come in each second.",
    "On a graph of speed against time a little bit is a thin strip: as tall as the speed and as wide as the short time. All strips side by side fill the area under the line. So the distance is the area. Tall times wide is meters per second times seconds, and that is meters.",
    "This makes many trips easy. A steady speed is a rectangle. Speeding up evenly from rest is a triangle, and a triangle is half of its rectangle. Braking to a stop is a triangle too.",
    "If the speed is a formula, there is a second way. Look for a formula whose rate of change is that speed. For v = 6 t² it is 2 t³, since 2 × 3 t² is 6 t². It is the power rule backward: raise the power by one, and divide by the new power.",
  ],
  see: {
    demo: { plot: "speedstrips" },
    guess: "With 4 strips the sum is 14.7 m, which is 4.9 m too little. Take 8 strips instead. Will the missing part shrink to a half or to a quarter? Think of the little triangles above the steps.",
    saw: "With 8 strips you get 17.15 m, and 2.45 m are missing: half of before. Each little triangle is half as wide and half as high, so it has a quarter of the area. But there are twice as many of them.",
  },
  plan: [
    "Sketch the speed against the time, with the numbers on both axes.",
    "Cut the area into shapes: rectangles for a steady speed, triangles for an even change.",
    "Work out each one. A triangle is half of width × height.",
    "Add them up. Was it moving before the first moment too? Then that part comes on top.",
    "For a formula look for the one whose rate is the speed. Test it with the power rule.",
  ],
  say: {
    ask: "Why is the distance the area under the speed graph? An area is square meters, and a distance is not.",
    points: ["In a short time it goes speed × time", "On the graph that is a strip, as tall as the speed and as wide as the time", "All the strips together are the area", "Here one side is meters per second and the other is seconds, so the area comes out in meters"],
    model: "Take a short moment. In it the speed hardly changes, so the distance is speed times time. On the graph that is a thin strip, as tall as the speed and as wide as the moment. The whole trip is all the strips together, and they fill the area under the line. It is not an area of land. Its height is in meters per second and its width in seconds, so height times width gives meters.",
  },
  step: "Backwards: from speed to distance",
  make: (r, level): Made | null => {
    const [who, slowest, fastest, v0, v1] = r.pick(RIDES), it = lower(who).replace(/^an? /, "the "), fine = v1 < 6 ? 2 : 1, v = r.int(v0 * fine, v1 * fine) / fine;
    const pick = (low: number, high: number) => { const good = [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 25, 30].filter((t) => v / t >= low && v / t <= high); return good.length ? r.pick(good) : 0; };
    if (level === 1) {
      const t = pick(slowest, fastest), down = r.chance(0.35);
      if (!t) return null;
      return {
        question: down ? `${who} moves at ${num(v)} m/s and brakes evenly to a stop in ${t} seconds. How far does it go in these ${t} seconds?` : `${who} starts from rest, and its speed climbs evenly to ${num(v)} m/s in ${t} seconds. How far does it go in these ${t} seconds?`,
        right: { value: (v * t) / 2, why: `On the graph this is a triangle, ${t} wide and ${num(v)} tall: ½ × ${t} × ${num(v)} = ${num((v * t) / 2)} m.` },
        wrong: [
          { value: v * t, why: `${num(v)} m/s for all ${t} seconds would be the whole rectangle. It had this speed only at the ${down ? "beginning" : "end"}.`, mistake: "full-speed-all-the-way", work: [`${num(v)} × ${t} = ${num(v * t)} m`] },
          { value: v / t, why: `That is how much its speed changes in each second. The question asks for the distance.`, mistake: "place-for-speed", work: [`${num(v)} / ${t} = ${num(v / t)}`] },
          { value: v / 2, why: `${num(v / 2)} m/s is the average speed. It goes that far in each of the ${t} seconds.`, mistake: "stopped-early", work: [`${num(v)} / 2 = ${num(v / 2)}`] },
        ],
        typed: { unit: "m", hint: "Draw the speed against the time. What shape is the area under the line?" },
        solution: [`The speed goes evenly from ${down ? num(v) : 0} to ${down ? 0 : num(v)} m/s. On a graph of speed against time that is a slanted line, and below it lies a triangle.`, `The triangle is ${t} s wide and ${num(v)} m/s tall, half of the rectangle ${t} × ${num(v)} = ${num(t * v)}.`, `The distance is ${num((v * t) / 2)} m.`],
        sense: `The average speed is ${num(v / 2)} m/s, halfway between 0 and ${num(v)}. Over ${t} seconds that gives the same.`,
        proof: () => area((q) => (down ? v - (v * q) / t : (v * q) / t), 0, t),
      };
    }
    if (level === 2) {
      const t1 = pick(slowest, fastest), t2 = r.pick([5, 10, 15, 20, 30, 40]), stop = r.chance(0.45), t3 = stop ? pick(slowest, fastest) : 0, road = who === "A car" && r.chance(0.5), kmh = r.pick([36, 54, 72, 90, 108]), u = road ? kmh / 3.6 : v;
      if (!t1 || (stop && !t3) || (road && (u / t1 > 4 || u / t1 < 1 || (stop && u / t3 > 7)))) return null;
      const A = (u * t1) / 2, B = u * t2, C = (u * t3) / 2, all = A + B + C, says = road ? `${kmh} km/h` : `${num(v)} m/s`, last = stop ? `, and then brakes evenly to a stop in ${t3} seconds` : "";
      return {
        question: `${who} starts from rest. Its speed climbs evenly to ${says} in ${t1} seconds. It keeps this speed for ${t2} seconds${last}. How far does it go in all?`,
        right: { value: all, why: `${road ? `${kmh} km/h is ${num(u)} m/s. ` : ""}The parts under the graph are ½ × ${t1} × ${num(u)} = ${num(A)} m${stop ? "," : " and"} ${t2} × ${num(u)} = ${num(B)} m${stop ? ` and ½ × ${t3} × ${num(u)} = ${num(C)} m` : ""}, together ${num(all, 4)} m.` },
        wrong: [
          ...(road ? [{ value: all * 3.6, why: "The km/h went in as if they were m/s. Divide them by 3.6 first.", mistake: "mixed-units", work: [`½ × ${t1} × ${kmh} = ${num((kmh * t1) / 2)}`, `${t2} × ${kmh} = ${num(t2 * kmh)}`, ...(stop ? [`½ × ${t3} × ${kmh} = ${num((kmh * t3) / 2)}`] : []), `Together ${num(all * 3.6, 5)}`] }] : []),
          { value: u * (t1 + t2 + t3), why: `You used the ${num(u)} m/s for the whole trip. While its speed ${stop ? "climbs and falls" : "climbs"}, it is slower.`, mistake: "full-speed-all-the-way", work: [`${t1} + ${t2}${stop ? ` + ${t3}` : ""} = ${t1 + t2 + t3} s`, `${num(u)} × ${t1 + t2 + t3} = ${num(u * (t1 + t2 + t3))} m`] },
          { value: B, why: "That is only the stretch with the steady speed. It also moves while it speeds up" + (stop ? " and while it brakes." : "."), mistake: "one-part-only", work: [`${num(u)} × ${t2} = ${num(B)} m`] },
          { value: (u * (t1 + t2 + t3)) / 2, why: "You halved the whole. The half belongs only to the triangles, where the speed changes. In between it stays at the top.", mistake: "one-part-only", work: [`½ × ${t1 + t2 + t3} × ${num(u)} = ${num((u * (t1 + t2 + t3)) / 2)} m`] },
        ],
        typed: { unit: "m", hint: `${road ? "First turn the km/h into m/s. " : ""}Sketch the speed against the time. Which shapes are under the line?` },
        solution: [...(road ? [`${kmh} km/h is ${kmh} / 3.6 = ${num(u)} m/s.`] : []), `Speeding up: a triangle, ½ × ${t1} × ${num(u)} = ${num(A)} m.`, `Steady: a rectangle, ${t2} × ${num(u)} = ${num(B)} m.`, ...(stop ? [`Braking: another triangle, ½ × ${t3} × ${num(u)} = ${num(C)} m.`] : []), `Together ${num(A)} + ${num(B)}${stop ? ` + ${num(C)}` : ""} = ${num(all, 5)} m.`],
        sense: `At the top speed all the time it would be ${num(u * (t1 + t2 + t3), 4)} m. It must be less, and it is.`,
        proof: () => area((q) => (q < t1 ? (u * q) / t1 : q < t1 + t2 ? u : u - (u * (q - t1 - t2)) / t3), 0, t1 + t2 + t3, 20000),
      };
    }
    const kind = r.int(0, 1);
    if (kind === 0) {
      const n = r.pick([1, 2, 2, 3]), k = r.pick(n === 1 ? [0.6, 0.8, 1.2, 2] : n === 2 ? [0.3, 0.6, 1.2, 1.5, 3] : [0.2, 0.4, 0.8]), b = r.pick(n === 1 ? [2, 3, 5, 8] : [0, 0, 2, 3, 5, 8]), t = r.pick([2, 3, 4, 5, 6]), end = k * t ** n + b, whole = (k * t ** (n + 1)) / (n + 1), all = whole + b * t;
      const [story, most] = r.pick([["A model rocket climbs", 60], ["A drone flies faster and faster", 25], ["A sled is pulled faster and faster", 15], ["A race car speeds up", 60]] as const), way = `${num(k)} ${pow(n)}${b ? ` + ${b}` : ""}`, c = k / (n + 1), plain = Math.abs(c - 1) < 1e-9, found = `${plain ? "" : `${num(c)} `}${pow(n + 1)}`;
      if (end > most) return null;
      return {
        question: `${story}. After t seconds its speed is ${way}, in m/s. How far does it go in the first ${t} seconds?`,
        right: { value: all, why: `The formula whose rate is ${way} is ${found}${b ? ` + ${b} t` : ""}. At t = ${t} that is ${num(all)} m.` },
        wrong: [
          { value: end * t, why: `${num(end)} m/s is its speed at the end. Before that it was slower.`, mistake: "full-speed-all-the-way", work: [`${num(k)} × ${t}${n > 1 ? raised(n) : ""}${b ? ` + ${b}` : ""} = ${num(end)} m/s`, `${num(end)} × ${t} = ${num(end * t)} m`] },
          ...(n > 1 ? [{ value: ((end + b) * t) / 2, why: "Halfway between the first and the last speed is the average only when the speed climbs evenly. Here it climbs slowly at first and then quickly, so the area is less than under a straight line.", mistake: "in-step", work: [`½ × ${t} × (${b} + ${num(end)}) = ${num(((end + b) * t) / 2)} m`] }] : []),
          { value: n * k * t ** (n - 1), why: "You went the other way and found how fast the speed changes. From the speed to the distance the power goes up.", mistake: "place-for-speed", work: [`${n} × ${num(k)}${n > 1 ? ` × ${t}${n > 2 ? raised(n - 1) : ""}` : ""} = ${num(n * k * t ** (n - 1))}`] },
          ...(b ? [{ value: whole, why: `The ${b} was left out. It goes on for all ${t} seconds and adds ${b} × ${t} m.`, mistake: "one-part-only", work: [`${plain ? "" : `${num(c)} × `}${t}${raised(n + 1)} = ${num(whole)} m`] }] : []),
        ],
        typed: { unit: "m", hint: "Which formula for the distance has this speed as its rate? Raise the power by one and see what must stand in front." },
        solution: [`The distance is the area under the speed, ∫ v dt. Look for a formula whose rate of change is ${way}.`, `${pow(n + 1)} has the rate ${n + 1} ${pow(n)}. So ${num(k)} ${pow(n)} comes from ${found}, with ${num(k)} / ${n + 1} = ${num(c)} in front.`, ...(b ? [`A steady ${b} m/s comes from ${b} t.`] : []), `So s = ${found}${b ? ` + ${b} t` : ""}. At t = ${t}: ${plain ? "" : `${num(c)} × `}${num(t ** (n + 1))}${b ? ` + ${b} × ${t}` : ""} = ${num(all)} m.`],
        sense: `At its last speed all the time it would be ${num(end * t)} m. The true way is shorter.`,
        proof: () => area((q) => k * q ** n + b, 0, t),
      };
    }
    // How long at the top speed, when the whole distance is known?
    const t1 = pick(slowest, fastest), t3 = pick(slowest, fastest), hold = r.pick([10, 20, 30, 40, 50, 60]), way = v * hold + (v * (t1 + t3)) / 2;
    if (!t1 || !t3 || who === "An elevator") return null;
    return {
      question: `${who} goes from one ${who === "A car" || who === "A bicycle" ? "traffic light" : "stop"} to the next, ${num(way)} m away. It speeds up evenly to ${num(v)} m/s in ${t1} seconds, keeps that speed for a while, and brakes evenly to a stop in ${t3} seconds. For how many seconds does it keep the ${num(v)} m/s?`,
      right: { value: hold, why: `The two triangles take ${num((v * (t1 + t3)) / 2)} m. The other ${num(v * hold)} m at ${num(v)} m/s take ${hold} s.` },
      wrong: [
        { value: way / v, why: `That would do for the whole way at ${num(v)} m/s. But a part of the way is covered while it speeds up and brakes.`, mistake: "one-part-only", work: [`${num(way)} / ${num(v)} = ${num(way / v)} s`] },
        { value: (way - v * (t1 + t3)) / v, why: "You counted the two ends at full speed. There the speed only climbs or falls, so they cover half as much.", mistake: "full-speed-all-the-way", work: [`${num(v)} × ${t1 + t3} = ${num(v * (t1 + t3))} m for the two ends`, `${num(way - v * (t1 + t3))} / ${num(v)} = ${num((way - v * (t1 + t3)) / v)} s`] },
        { value: v * hold, why: `${num(v * hold)} m is the stretch at ${num(v)} m/s. The question asks how long it takes.`, mistake: "stopped-early", work: [`${num(way)} − ${num((v * (t1 + t3)) / 2)} = ${num(v * hold)}`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "s", hint: "How far does it go while it speeds up and while it brakes? What is left is covered at the steady speed." },
      solution: [`Speeding up is a triangle: ½ × ${t1} × ${num(v)} = ${num((v * t1) / 2)} m.`, `Braking is another one: ½ × ${t3} × ${num(v)} = ${num((v * t3) / 2)} m.`, `For the steady stretch ${num(way)} − ${num((v * t1) / 2)} − ${num((v * t3) / 2)} = ${num(v * hold)} m are left.`, `At ${num(v)} m/s ${it} needs ${num(v * hold)} / ${num(v)} = ${hold} seconds for them.`],
      sense: `The whole trip takes ${t1} + ${hold} + ${t3} = ${t1 + hold + t3} seconds. That is ${num((t1 + t3) / 2)} s more than at full speed all the way.`,
      proof: () => solve((q) => area((u) => (u < t1 ? (v * u) / t1 : u < t1 + q ? v : v - (v * (u - t1 - q)) / t3), 0, t1 + q + t3, 4000) - way, 0, 200),
    };
  },
};

const changeOfVelocity: Idea = {
  id: "change-of-velocity", name: "Acceleration is how the velocity changes", concept: true,
  spot: "Velocities at two moments and a time are given, or the question is what the acceleration does while something turns around, brakes or takes a curve.",
  teach: [
    "Think of a bank account. The velocity is what is in the account, and the acceleration is what is paid in or taken out each second. You can be rich while money goes out, and you can have nothing at all just when a payment comes in. So how much there is and how it changes are two separate questions.",
    "Take numbers. A bus does 5 m/s and four seconds later 11 m/s. It has gained 6 m/s, so 1.5 m/s in each second. That is what 1.5 m/s² means: meters per second, for each second. What it had at the beginning does not count as a gain.",
    "Now throw a ball up at 20 m/s, with up as plus. A second later it does about 10, then 0, then −10, then −20 m/s. Each second about 10 are taken away, on the way up, at the top and on the way down. The 0 in the middle is no pause. It is only a number the velocity passes on its way from plus to minus.",
    "And velocity has a direction. Take a curve at a steady 50 km/h, and the speedometer rests, but the arrow of the velocity turns. That is a change too, so there is an acceleration.",
  ],
  see: {
    demo: { module: "motion", params: { velocity: 10, acceleration: -5, time: 4 }, sliders: ["velocity", "acceleration", "time"] },
    guess: "This cart starts at 10 m/s with an acceleration of −5 m/s². At some moment it stands still and turns around. What is the velocity after 1, 2, 3 and 4 seconds? Does anything special happen to the acceleration at the turning point?",
    saw: "The velocity reads 5, 0, −5 and −10 m/s. It drops by 5 in every second, also in the one where it passes zero. The acceleration is −5 all the time and does not notice the turning point.",
  },
  plan: [
    "Choose which way is plus.",
    "Write the velocity before and after, each with its sign.",
    "After minus before is the change. Divide it by the time.",
    "Read the sign: it tells which way the change points, not which way the thing moves.",
    "Is it on a curve? Then the direction changes, and there is an acceleration even at a steady speed.",
  ],
  say: {
    ask: "How can something stand still and accelerate at the same time?",
    points: ["Acceleration is about how the velocity changes, not how large it is", "A ball at the top of its flight has the velocity zero", "Just before it moved up, just after it moves down", "So its velocity is changing at that very moment"],
    model: "Standing still is about the velocity: right now it is zero. Accelerating is about how the velocity is changing. At the top of its flight a ball has the velocity zero, but a moment before it was moving up, and a moment later it moves down. So its velocity is just changing from up to down, by nearly 10 m/s in every second, as during the whole flight. If it did not change, the ball would stay up there.",
  },
  step: "Acceleration",
  make: (r, level): Made | null => {
    const [who, , fastest, v0, v1] = r.pick(RIDES.filter((x) => x[0] !== "An elevator"));
    if (level === 1 && r.chance(0.5)) {
      const from = r.int(0, v0), a = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5]), t = r.pick([2, 3, 4, 5, 6, 8, 10]), to = from + a * t;
      if (from === 1 || to > v1 + 5 || a > fastest + 0.3) return null;
      return {
        question: `${who} goes ${from ? `from ${from} m/s` : "from rest"} to ${num(to)} m/s in ${t} seconds, evenly. What is its acceleration?`,
        right: { value: a, why: `The velocity changes by ${num(to)} − ${from} = ${num(a * t)} m/s in ${t} s. That is ${num(a)} m/s in each second.` },
        wrong: [
          { value: to / t, why: `You divided the last speed by the time. But it already had ${from} m/s at the beginning, and those were not gained.`, mistake: "one-part-only", work: [`${num(to)} / ${t} = ${num(to / t)} m/s²`] },
          { value: a * t, why: `${num(a * t)} m/s is the whole gain. It came in ${t} seconds, so divide.`, mistake: "stopped-early", work: [`${num(to)} − ${from} = ${num(a * t)}`] },
          { value: (to + from) / t, why: "You added the two speeds. The change is the difference.", mistake: "lost-sign", work: [`${num(to)} + ${from} = ${num(to + from)}`, `${num(to + from)} / ${t} = ${num((to + from) / t)} m/s²`] },
          { value: t / (a * t), why: "You divided the time by the change. Acceleration is the change of velocity for each second.", mistake: "upside-down", work: [`${t} / ${num(a * t)} = ${num(1 / a)}`] },
        ],
        typed: { unit: "m/s²", hint: "By how much does the velocity change? And how much of that comes in each second?" },
        solution: [`The change is what it has at the end, less what it had at the beginning: ${num(to)} − ${from} = ${num(a * t)} m/s.`, `This change took ${t} seconds, so in each second it was ${num(a * t)} / ${t} = ${num(a)} m/s.`, `That is an acceleration of ${num(a)} m/s².`],
        sense: "A falling stone gains 9.8 m/s in each second. Things on wheels usually gain much less.",
        proof: () => solve((q) => moving({ vx: from }, () => [q, 0], (b) => b.t > t - 0.005, 0.01).vx - to, -20, 20),
      };
    }
    if (level === 2 && r.chance(0.55)) {
      const bounce = r.chance(0.5), t = bounce ? r.pick([0.01, 0.02, 0.04, 0.05]) : r.pick([2, 3, 4, 5, 6]), v = bounce ? r.pick([4, 5, 6, 8, 10, 12, 15]) : r.pick([10, 12, 15, 18, 20, 25, 30]), w = bounce ? round(v * r.pick([0.5, 0.6, 0.8, 1]), 3) : r.pick([0, 0, 5, 6, 8]), after = bounce ? -w : w, a = (after - v) / t;
      if (!bounce && (w >= v || Math.abs(a) > 9)) return null;
      const [story, plusWay] = bounce ? r.pick([[`A ball flies to the right at ${v} m/s, hits a wall and flies back to the left at ${num(w)} m/s. It touches the wall for ${t} seconds`, "right"], [`A hockey puck slides to the right at ${v} m/s, hits the board and slides back at ${num(w)} m/s. It touches the board for ${t} seconds`, "right"]] as const) : r.pick([[`A car drives forward at ${v} m/s and brakes evenly to ${w ? `${w} m/s` : "a stop"} in ${t} seconds`, "forward"], [`A motorcycle rides forward at ${v} m/s and brakes evenly to ${w ? `${w} m/s` : "a stop"} in ${t} seconds`, "forward"]] as const);
      const show = (x: number) => ({ text: `${num(x)} m/s²`, value: x });
      return {
        question: `${story}. What is its acceleration${bounce ? " during the touch" : ""}, on average, if ${plusWay} counts as plus?`,
        right: { ...show(a), why: `After minus before: ${num(after)} − ${v} = ${num(after - v)} m/s, in ${t} s. That is ${num(a)} m/s².` },
        wrong: [
          { ...show(-a), why: `The size is right. But the change points ${bounce ? "to the left" : "backward"}, against the plus.`, mistake: "lost-sign", work: [`${v} ${plus(-after)} = ${num(v - after)}`, `${num(v - after)} / ${t} = ${num(-a)} m/s²`] },
          ...(bounce ? [{ ...show((w - v) / t), why: "It turned around, so the velocity afterward has a minus. You counted it as if it went on through the wall, only slower.", mistake: "lost-sign", work: [`${num(w)} − ${v} = ${num(w - v)}`, `${num(w - v)} / ${t} = ${num((w - v) / t)} m/s²`] }] : [{ ...show(-v / t), why: `It still does ${w} m/s at the end, so it has not lost all of its ${v}.`, mistake: "one-part-only", work: [`−${v} / ${t} = ${num(-v / t)}`] }]),
          { ...show((after - v) * t), why: "You multiplied by the time. The same change in less time is a larger acceleration, so it has to be divided.", mistake: "upside-down", work: [`${num(after - v)} × ${t} = ${num((after - v) * t)}`] },
          { ...show(after - v), why: `That is the change of the velocity, in m/s. It took ${t} seconds, so divide.`, mistake: "stopped-early", work: [`${num(after)} − ${v} = ${num(after - v)}`] },
        ],
        solution: [`Take ${plusWay} as plus. Before, the velocity is ${v} m/s, and after it is ${num(after)} m/s.${bounce ? " The minus says that it goes the other way now." : ""}`, `The change is after minus before: ${num(after)} − ${v} = ${num(after - v)} m/s.`, `It takes ${t} s, so the acceleration is ${num(after - v)} / ${t} = ${num(a)} m/s².`],
        sense: bounce ? "Such a hit is over in a flash. That is why the number is so large, though the speeds are not." : `That is ${num(Math.abs(a) / 9.8, 2)} times the 9.8 m/s² of a falling stone. ${Math.abs(a) > 6 ? "That is hard braking." : Math.abs(a) > 3 ? "A firm stop." : "A gentle stop."}`,
        proof: () => solve((q) => moving({ vx: v }, () => [q, 0], (b) => b.t > t * 0.9995, t / 1000).vx - after, -5000, 5000),
      };
    }
    if (level === 3 && r.chance(0.55)) {
      const half = r.chance(0.4), story = r.pick(half ? ["A car takes a hairpin bend", "A boat goes around a buoy", "A skater turns back in a wide curve", "A cyclist turns around on a square"] : ["A car takes a bend", "A cyclist turns a corner", "A boat goes around a buoy", "A runner turns into a side street"]), v = story.startsWith("A car") ? r.pick([10, 12, 15]) : r.pick([3, 4, 5, 6]), t = r.pick([2, 3, 4, 5, 6]), change = half ? 2 * v : v * Math.SQRT2, a = change / t, C = mid(change, (q) => q / t);
      // How hard the turn is. Tires and feet do not hold in a harder one.
      if ((v * Math.PI) / (half ? t : 2 * t) > (story.startsWith("A car") ? 7 : 5)) return null;
      return {
        question: `${story} at a steady ${v} m/s. ${t} seconds later the motion points ${half ? "exactly the opposite way" : "at a right angle to its first direction"}, still at ${v} m/s. How large is the average acceleration in these ${t} seconds?`,
        right: { value: a, why: `${half ? `It lost ${v} m/s one way and got ${v} the other way, a change of ${2 * v} m/s.` : `The change is the arrow between two arrows of ${v} at a right angle: √(${v}² + ${v}²) = ${C} m/s.`} In ${t} s that is ${num(a)} m/s².` },
        wrong: [
          { value: 0, why: "The speed is steady, but the direction is not. The velocity is the arrow, and that has turned.", mistake: "one-part-only", work: [`${v} − ${v} = 0`] },
          { value: v / t, why: half ? `That would only stop it. It also had to get up to ${v} m/s the other way.` : `That is only one of the two parts. It lost ${v} m/s in the first direction and gained ${v} in the new one.`, mistake: "one-part-only", work: [`${v} / ${t} = ${num(v / t)} m/s²`] },
          { value: half ? change : (2 * v) / t, why: half ? `${2 * v} m/s is the whole change. It took ${t} seconds, so divide.` : `The two parts of ${v} m/s stand at a right angle, so they do not add up plainly.`, mistake: half ? "stopped-early" : "arrows-as-numbers", work: [`${v} + ${v} = ${2 * v} m/s`, ...(half ? [] : [`${2 * v} / ${t} = ${num((2 * v) / t)} m/s²`])] },
        ],
        typed: { unit: "m/s²", hint: "Draw the velocity before and after as two arrows from one point. What has to be added to the first to get the second?" },
        solution: [`Draw both velocities as arrows from one point, each ${v} long, ${half ? "one to the right and one to the left" : "one to the right and one up"}.`, half ? `To get from the first to the second, ${v} m/s have to go, and another ${v} m/s the other way have to come. That is ${2 * v} m/s.` : `To get from the tip of the first to the tip of the second, go ${v} back and ${v} up. That is √(${v}² + ${v}²) = ${C} m/s.`, `This change took ${t} seconds: ${C} / ${t} = ${num(a)} m/s².`],
        sense: "The speed never changed, and yet you would feel this pressing you to the side.",
        // Another way: follow the turning arrow through many small steps and add them up.
        proof: () => { const turn = half ? Math.PI : Math.PI / 2; let [x, y] = [0, 0]; for (let i = 0; i < 2000; i++) { const q = ((i + 0.5) * turn) / 2000, dq = turn / 2000; x -= v * Math.sin(q) * dq; y += v * Math.cos(q) * dq; } return Math.hypot(x, y) / t; },
      };
    }
    return velocityCases(r, level);
  },
};

const velocityCases = fromCases({
  1: [
    (r) => {
      const [thing, turn, g] = r.pick([["A ball is thrown straight up", "at its highest point", "9.8 m/s² downward"], ["An apple is tossed up and caught again", "at the top", "9.8 m/s² downward"], ["A firework shell coasts upward after its push is over", "at its highest point", "9.8 m/s² downward"], ["On the Moon an astronaut throws a stone straight up", "at the top", "1.62 m/s² downward"], ["A cart rolls up a ramp, stops and rolls back. Leave out friction. It has an acceleration of 2 m/s² down the ramp on the way up", "at the highest point", "2 m/s² down the ramp"]] as const), ramp = thing.startsWith("A cart");
      return {
        question: `${thing}. What is its acceleration ${turn}?`,
        right: [g, `Its velocity is just changing from ${ramp ? "up the ramp to down the ramp" : "up to down"}, as quickly as at any other moment.`],
        wrong: [["Zero, because it stands still for an instant", "Its velocity is zero there. But a moment before and a moment after it is not, so it is changing.", "velocity-for-change"], [ramp ? "2 m/s² up the ramp" : g.replace("downward", "upward"), "Nothing pushes it upward any more. That it came up is left over from the push, and its velocity has been shrinking ever since.", "still-pushed"]],
        solution: ["Compare a moment before with a moment after.", `Before, it moves ${ramp ? "up the ramp" : "up"} a little. After, it moves down a little. So the change points ${ramp ? "down the ramp" : "down"}.`, `It is the same change per second as during the whole motion: ${g}.`],
        sense: "If the acceleration were zero there and stayed zero, the thing would stay up for good.",
        because: `Gravity does not know how fast the thing moves. It pulls ${ramp ? "along the ramp" : "downward"} in the same way before the turning point, at it and after it.`,
      };
    },
    (r) => {
      const way = r.chance(0.5), thing = r.pick(["A ball is thrown", "An arrow is shot", "A stone is thrown", "A tennis ball is hit"]);
      return {
        question: `${thing} straight up. ${way ? "It is on its way up" : "It is on its way down again"}. Leave out the air. Which way does its acceleration point?`,
        right: ["Downward", way ? "It rises more and more slowly. So the change of its velocity points down." : "It falls faster and faster. So the change of its velocity points down."],
        wrong: way ? [["Upward, because it is moving up", "Then it would get faster on the way up. It gets slower.", "still-pushed"], ["It has none until it begins to fall", "It loses 9.8 m/s in every second on the way up. That is a change too.", "velocity-for-change"]] : [["Upward, because the throw was upward", "The throw ended when it lost touch. If something pushed it up now, it would fall more and more slowly.", "still-pushed"], ["It has none, because falling is its natural motion", "Its velocity grows by 9.8 m/s in every second. A change of velocity is an acceleration, whatever the reason.", "velocity-for-change"]],
        solution: ["Take up as plus, and look at the velocity a second apart.", way ? "On the way up it might be 25 m/s and then 15.2. The change is −9.8, so it points down." : "On the way down it might be −5 m/s and then −14.8. The change is −9.8, so it points down.", "The acceleration points the way the velocity changes: down."],
        sense: "It is 9.8 m/s² down for the whole flight, up, at the top and down.",
        because: "The path seen in slow motion is the same forward and backward. So the change in each second must be the same on both halves.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, moves, change, right] = r.pick([["A car rolls backward out of a garage and brakes", "backward", "it gets slower", "Forward"], ["An elevator goes down and slows for the next floor", "down", "it gets slower", "Upward"], ["A train moves to the left on a map and speeds up", "to the left", "it gets faster", "To the left"], ["A diver sinks and is slowed by the water", "down", "it gets slower", "Upward"], ["A skater glides to the right and brakes", "to the right", "it gets slower", "To the left"]] as const), faster = change === "it gets faster";
      return {
        question: `${thing}. Which way does its acceleration point?`,
        right: [right, faster ? `It moves ${moves} and gets faster, so the change points the same way.` : `It moves ${moves} and loses that motion, so the change points the other way.`],
        wrong: [[faster ? "To the right" : capital(moves), faster ? "Then it would lose its motion to the left. It gains." : "That is the way it moves. If the change pointed there as well, it would get faster.", faster ? "lost-sign" : "still-pushed"], [faster ? "Nowhere, because it moves in a straight line" : "Nowhere: braking is the opposite of accelerating", faster ? "Its direction stays the same, but its speed does not. That is a change of velocity." : "In physics every change of velocity is an acceleration, braking too. Only the direction is different.", faster ? "one-part-only" : "velocity-for-change"]],
        solution: [`First the motion: ${moves}.`, `Then the change: ${change}. So its velocity ${moves} ${faster ? "grows" : "shrinks"}.`, `${faster ? "Growing means that the change points along with the motion" : "Shrinking means that the change points against the motion"}: ${right.charAt(0).toLowerCase() + right.slice(1)}.`],
        sense: "Two questions, two directions: which way does it move, and which way does that change?",
        because: `Give it numbers, with ${moves} as minus: ${faster ? "from −10 to −15 m/s the change is −5, so it points that way too" : "from −10 to −4 m/s the change is +6, so it points the other way"}.`,
      };
    },
  ],
  3: [
    (r) => {
      const right = r.pick([["A car drives around a roundabout at a steady 30 km/h", "The direction of its velocity changes all the time, although the speed does not."], ["The Moon circles the Earth at an almost steady 1 km/s", "The direction of its velocity changes all the time, although the speed does not."], ["A cyclist rides over the top of a round hill at a steady speed", "On the way over the top the velocity turns from slanting up to slanting down."], ["A child sits on a merry-go-round that turns evenly", "The direction of its velocity changes all the time, although the speed does not."]] as const);
      const wrong = r.some([["A train rolls along a straight track at a steady 200 km/h", "It is fast, but neither its speed nor its direction changes. So there is no acceleration."], ["An airplane flies straight and level at 900 km/h", "It is fast, but its velocity stays the same. So there is no acceleration."], ["A stone sinks straight down through deep water at a steady 1 m/s", "Going down is not enough. Its velocity does not change, so there is no acceleration."], ["An elevator goes up evenly between the third and the tenth floor", "Moving up is not a change. Speed and direction stay the same here."]] as const, 2);
      return {
        question: `Which of these is accelerating? ${r.pick(["Think of what the word means in physics.", "Remember that velocity has a direction.", "Look for a velocity that changes."])}`,
        right: [right[0], right[1]],
        wrong: wrong.map(([text, why]) => [text, why, "velocity-for-change"]),
        solution: ["Acceleration means that the velocity changes, its size or its direction.", "How fast something is does not matter, nor whether it goes up or down. Moving evenly along a straight line is no acceleration at any speed.", `Here only one velocity changes. ${right[1]}`],
        sense: "In a smooth train at 200 km/h you can drink tea with your eyes closed. On a merry-go-round you have to hold on.",
        because: "Close your eyes and ask whether you would feel anything. You feel nothing at a steady velocity, however fast. You do feel a turn.",
      };
    },
    (r) => {
      const [u, a, t] = r.pick([[12, 4, 5], [10, 2, 8], [15, 5, 4], [8, 2, 6], [20, 5, 6], [6, 3, 4]] as const), now = u - a * t, stop = u / a;
      return {
        question: `A cart rolls to the right at ${u} m/s. Its acceleration is ${a} m/s² to the left, steadily. What is it doing after ${t} seconds?`,
        right: [`It moves to the left at ${-now} m/s`, `${u} − ${a} × ${t} = ${num(now)} m/s. The minus says that it has turned around, and that happened after ${num(stop)} seconds.`],
        wrong: [["It stands still, because it has been stopped", `It stood still only for an instant, after ${num(stop)} seconds. The change goes on, so it does not stay at rest.`, "velocity-for-change"], [`It moves to the right at ${-now} m/s`, "The size is right. But the velocity has passed zero, so its direction has turned around.", "lost-sign"], [`It moves to the right at ${u + a * t} m/s`, "Then the acceleration would point to the right, along with the motion.", "still-pushed"]],
        solution: ["Take right as plus. Then the velocity begins at +" + u + " and changes by −" + a + " m/s in every second.", `After ${t} seconds it has changed by −${a * t} m/s.`, `${u} − ${a * t} = ${num(now)} m/s. Below zero means to the left.`],
        sense: `It was at rest for an instant after ${num(stop)} seconds and has been gaining speed to the left since then.`,
        because: `Count second by second: ${Array.from({ length: Math.min(t, 6) + 1 }, (_, i) => num(u - a * i)).join(", ")}${t > 6 ? " and so on" : ""}. The numbers run straight through zero.`,
      };
    },
  ],
});

const steadyAcceleration: Idea = {
  id: "steady-acceleration", name: "Distances with a steady acceleration",
  spot: "Something falls freely, sets off or brakes evenly, and a time, a distance or a speed is asked.",
  teach: [
    "Everything here follows from one picture: the speed climbs or falls along a straight line. So on average it is halfway between the first and the last speed. Distance is this average times the time.",
    "Let a bicycle brake from 6 m/s and lose 2 m/s every second. After 1, 2 and 3 seconds it does 4, 2 and 0. So it stops after 3 seconds, and on average it did 3 m/s: 9 m. Now let it come down a hill at 12 m/s. It takes 6 seconds, and the average is 6 m/s: 36 m. Twice as long and twice as fast on average makes four times as far.",
    "From rest it is the same picture turned around. After t seconds the speed is a t, the average is half of that, and the distance is ½ a t × t = ½ a t². If it had a speed v₀ from the beginning, that alone would bring it v₀ t, and the ½ a t² come on top, or go off when it brakes.",
    "A useful shortcut for braking to a stop: the time is v / a and the average is v / 2, so the distance is v² / 2a.",
  ],
  see: {
    demo: { module: "motion", params: { velocity: 10, acceleration: -5, time: 2 }, sliders: ["velocity", "acceleration", "time"] },
    guess: "This cart brakes from 10 m/s, losing 5 m/s every second, and stops after 2 seconds. How far does it get? Now start it at 20 m/s with the same brakes. How long must you let it run, and will it get twice as far?",
    saw: "From 10 m/s it stops after 10 m. From 20 m/s it needs 4 seconds and gets 40 m, four times as far. This is why the last few kilometers per hour matter so much on the road.",
  },
  plan: [
    "Choose plus along the motion. Write down v₀ and a with their signs, in meters and seconds.",
    "Is the time known? If not, get it first, for example from v = v₀ + a t with v = 0 at the stop.",
    "Then the distance: s = v₀ t + ½ a t². From rest only the second part is left.",
    "Check it with the average: halfway between first and last speed, times the time.",
  ],
  say: {
    ask: "Why does a car need four times the distance to stop when it goes only twice as fast?",
    points: ["The brakes take away the same speed in every second", "Twice the speed takes twice as long to lose", "During that time it is also twice as fast on average", "Twice the time at twice the average speed is four times the distance"],
    model: "The brakes take away the same amount of speed in every second. So from twice the speed it takes twice as long to stop. And during that time the car is also twice as fast on average. Distance is average speed times time. Both are doubled, so the distance is four times as long. Three times as fast would make it nine times.",
  },
  step: "Steady acceleration, start to finish",
  before: { lesson: "time-and-distance", what: "Galileo's 1, 4, 9 and 16, which come out of the same rule" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const [story, a, what, ts, from] = r.pick([["A stone is dropped into a well", 9.8, "deep is the well", [1, 1.5, 2, 2.5, 3], " H m deep"], ["A stone is dropped from a bridge", 9.8, "high is the bridge", [1, 1.2, 1.5, 1.8, 2, 2.4, 3], " H m high"], ["An astronaut on the Moon drops a hammer from a cliff", 1.62, "high is the cliff", [2, 3, 4, 5, 6], " H m high"], ["On Mars a probe drops a stone from a cliff", 3.71, "high is the cliff", [2, 3, 4, 5], " H m high"], ["A nut falls off a tree", 9.8, "high did it hang", [0.8, 1, 1.2, 1.4, 1.6, 2], ", from a height of H m"]] as const), t = r.pick(ts), falls = r.chance(0.6), car = r.pick([1.5, 2, 2.5, 3, 4]), t2 = r.pick([2, 3, 4, 5, 6, 8]);
      const acc = falls ? a : car, time = falls ? t : t2, s = 0.5 * acc * time * time, back = r.chance(0.35), given = round(s);
      const [who] = r.pick([["A car"], ["A motorcycle"], ["A sports car"], ["A sled on a steep slope"]] as const);
      const right = back ? Math.sqrt((2 * given) / acc) : s;
      return {
        question: falls ? (back ? `${story}${from.replace("H", num(given))}. Falling things gain ${acc} m/s every second${acc < 9 ? " there" : ""}. After how many seconds does it land? Leave out the air.` : `${story}. It lands after ${num(time)} ${time === 1 ? "second" : "seconds"}. Falling things gain ${acc} m/s every second${acc < 9 ? " there" : ""}. How ${what}? Leave out the air.`) : back ? `${who} sets off from rest and gains ${acc} m/s every second. How many seconds does it need for the first ${num(given)} m?` : `${who} sets off from rest and gains ${acc} m/s every second. How far does it get in ${time} seconds?`,
        right: { value: right, why: back ? `From s = ½ a t² follows t² = 2 × ${num(given)} / ${acc} = ${num((2 * given) / acc)}, and the root is ${num(right)} s.` : `½ × ${acc} × ${num(time)}² = ${num(s)} m.` },
        wrong: back ? [
          { value: (2 * given) / acc, why: "That is the square of the time. The root is still missing.", mistake: "stopped-early", work: [`2 × ${num(given)} / ${acc} = ${num((2 * given) / acc)}`] },
          { value: given / acc, why: `You divided the distance by ${acc}, as if it moved evenly at that many meters per second. But that is what it gains in each second.`, mistake: "place-for-speed", work: [`${num(given)} / ${acc} = ${num(given / acc)}`] },
          { value: Math.sqrt(given / acc), why: "The ½ was left out. That would be right if it had its last speed from the start.", mistake: "full-speed-all-the-way", work: [`√(${num(given)} / ${acc}) = ${num(Math.sqrt(given / acc))} s`] },
        ] : [
          { value: acc * time * time, why: `The ½ is missing. ${num(acc * time)} m/s is its last speed, and it did not have that from the start.`, mistake: "full-speed-all-the-way", work: [`${acc} × ${num(time)} = ${num(acc * time)} m/s`, `${num(acc * time)} × ${num(time)} = ${num(acc * time * time)} m`] },
          { value: 0.5 * acc * time, why: "The time has to be squared. Longer means more seconds, and also faster ones.", mistake: "in-step", work: [`½ × ${acc} × ${num(time)} = ${num(0.5 * acc * time)}`] },
          { value: acc * time, why: `${num(acc * time)} is how fast it is at the end, in m/s. The distance is asked.`, mistake: "place-for-speed", work: [`${acc} × ${num(time)} = ${num(acc * time)}`] },
        ],
        typed: { unit: back ? "s" : "m", hint: "It starts from rest and speeds up evenly: s = ½ a t²." },
        solution: back ? ["It starts from rest and speeds up evenly, so s = ½ a t².", `Solve for the time: t² = 2 s / a = 2 × ${num(given)} / ${acc} = ${num((2 * given) / acc)}.`, `The root of that is ${secs(right)}.`] : ["It starts from rest and speeds up evenly, so its average speed is half of its last speed.", `The last speed is ${acc} × ${num(time)} = ${num(acc * time)} m/s, and the average ${num((acc * time) / 2)} m/s.`, `In ${num(time)} s that makes ${num((acc * time) / 2)} × ${num(time)} = ${num(s)} m. This is ½ a t².`],
        sense: back ? `At the end it does ${num(acc * right)} m/s, so ${num((acc * right) / 2)} m/s on average. That fits ${num(given)} m.` : `In half the time it gets only a quarter as far, ${num(s / 4)} m.`,
        proof: () => { const b = moving({}, () => [acc, 0], (q) => (back ? q.x >= given : q.t >= time - time / 20000), time / 10000); return back ? b.t : b.x; },
      };
    }
    if (level === 2) {
      const a = r.pick([4, 5, 6, 7, 8]), road = r.chance(0.5), v = road ? r.pick([36, 54, 72, 90, 108]) / 3.6 : r.pick([10, 12, 15, 20, 25, 30]), says = road ? `${num(v * 3.6)} km/h` : `${v} m/s`, kind = r.int(0, 3), who = r.pick(["A car", "A van", "A motorcycle"]);
      if (kind === 0) {
        const k = r.pick([1.5, 2, 3, 4]), s0 = r.pick([6, 8, 10, 12, 15, 20, 25]), times = k === 1.5 ? "one and a half times" : k === 2 ? "twice" : `${k} times`;
        return {
          question: `${who} brakes from a certain speed and stops after ${s0} m. How many meters does it need with the same brakes from ${times} the speed?`,
          right: { value: s0 * k * k, why: `It takes ${num(k)} times as long, and it is ${num(k)} times as fast on average. That makes ${num(k * k)} times the distance: ${num(s0 * k * k)} m.` },
          wrong: [
            { value: s0 * k, why: `It does take ${num(k)} times as long to stop. But in each of these seconds it also covers more ground.`, mistake: "in-step", work: [`${s0} × ${num(k)} = ${num(s0 * k)} m`] },
            { value: s0, why: "The brakes are the same, that is true. But there is more speed to take away.", mistake: "one-part-only" },
            { value: k * k, why: `${num(k * k)} is how many times as far it goes. The question asks for the meters.`, mistake: "stopped-early", work: [`${num(k)} × ${num(k)} = ${num(k * k)}`] },
          ],
          typed: { unit: "m", hint: "How many times as long does it brake? And how many times as fast is it on average during that time?" },
          solution: ["The brakes take away the same speed in every second.", `So from ${num(k)} times the speed it takes ${num(k)} times as long.`, `On average it is also ${num(k)} times as fast. Distance is average speed times time, so it is ${num(k)} × ${num(k)} = ${num(k * k)} times as far.`, `${num(k * k)} × ${s0} = ${num(s0 * k * k)} m.`],
          sense: "A little too fast is a lot too far.",
          proof: () => { const run = (u: number) => moving({ vx: u }, () => [-1, 0], (b) => b.vx <= 0, 0.01).x; return s0 * (run(10 * k) / run(10)); },
        };
      }
      if (kind === 1) {
        const u = r.pick([4, 5, 8, 10, 12, 15]), gain = r.pick([0.5, 1, 1.5, 2, 2.5]), t = r.pick([2, 4, 5, 6, 8, 10]), s = u * t + 0.5 * gain * t * t;
        if (u + gain * t > 35) return null;
        return {
          question: `${who} is already moving at ${u} m/s. Then it speeds up evenly by ${gain} m/s every second. How far does it get in the next ${t} seconds?`,
          right: { value: s, why: `${u} × ${t} = ${u * t} m it would have gone anyway, and ½ × ${gain} × ${t}² = ${num(0.5 * gain * t * t)} m come on top: ${num(s)} m.` },
          wrong: [
            { value: 0.5 * gain * t * t, why: `That is only the extra from speeding up. It also had its ${u} m/s from the beginning.`, mistake: "one-part-only", work: [`½ × ${gain} × ${t}² = ${num(0.5 * gain * t * t)} m`] },
            { value: (u + gain * t) * t, why: "You used the last speed for the whole time. It got there only at the end.", mistake: "full-speed-all-the-way", work: [`${u} + ${gain} × ${t} = ${num(u + gain * t)} m/s`, `${num(u + gain * t)} × ${t} = ${num((u + gain * t) * t)} m`] },
            { value: u + gain * t, why: `${num(u + gain * t)} is its speed at the end, in m/s. The distance is asked.`, mistake: "place-for-speed", work: [`${u} + ${num(gain * t)} = ${num(u + gain * t)}`] },
          ],
          typed: { unit: "m", hint: "How far would it go without speeding up? And how much does the speeding up add?" },
          solution: [`Without speeding up it would go ${u} × ${t} = ${u * t} m.`, `Speeding up adds ½ a t² = ½ × ${gain} × ${t}² = ${num(0.5 * gain * t * t)} m.`, `Together ${num(s)} m.`, `Check: it ends at ${num(u + gain * t)} m/s, so on average it did ${num(u + (gain * t) / 2)} m/s, and ${num(u + (gain * t) / 2)} × ${t} = ${num(s)}.`],
          sense: `More than ${u * t} m, because it got faster, and less than ${num((u + gain * t) * t)} m, because it was not that fast all along.`,
          proof: () => area((q) => u + gain * q, 0, t),
        };
      }
      const t = v / a, s = (v * v) / (2 * a), raw = v * 3.6, T = mid(t, (q) => (v / 2) * q);
      return {
        question: `${who} moves at ${says} and brakes. It loses ${a} m/s every second. How many meters does it need to stop?`,
        right: { value: s, why: `${road ? `${says} is ${num(v)} m/s. ` : ""}It stops after ${num(v)} / ${a} = ${T} s, and its average speed is ${num(v / 2)} m/s. That makes ${num(s)} m.` },
        wrong: [
          ...(road ? [{ value: (raw * raw) / (2 * a), why: "The km/h went in as if they were m/s. Divide by 3.6 first.", mistake: "mixed-units", work: [`${num(raw)} / ${a} = ${mid(raw / a, (q) => 0.5 * raw * q)} s`, `½ × ${num(raw)} × ${mid(raw / a, (q) => 0.5 * raw * q)} = ${num((raw * raw) / (2 * a))} m`] }] : []),
          { value: v * t, why: `It did ${num(v)} m/s only at the first moment. On average it was half as fast.`, mistake: "full-speed-all-the-way", work: [`${num(v)} / ${a} = ${mid(t, (q) => v * q)} s`, `${num(v)} × ${mid(t, (q) => v * q)} = ${num(v * t)} m`] },
          { value: t, why: `${num(t)} is the time in seconds. How far does it get in that time?`, mistake: "stopped-early", work: [`${num(v)} / ${a} = ${num(t)}`] },
          { value: v * t + 0.5 * a * t * t, why: "The brakes work against the motion, so their part has to be taken away.", mistake: "lost-sign", work: [`${num(v * t, 5)} + ${num(0.5 * a * t * t, 5)} = ${num(v * t + 0.5 * a * t * t)} m`] },
        ],
        typed: { unit: "m", hint: `${road ? "First turn the km/h into m/s. " : ""}When is the speed zero? And how fast is it on average until then?` },
        solution: [...(road ? [`${says} is ${num(raw)} / 3.6 = ${num(v)} m/s.`] : []), `It loses ${a} m/s every second, so it stops after ${num(v)} / ${a} = ${T} seconds.`, `Its speed falls evenly from ${num(v)} to 0, so the average is ${num(v / 2)} m/s.`, `${num(v / 2)} × ${T} = ${num(s)} m. With the formula: ${num(v)} × ${T} − ½ × ${a} × ${T}² gives the same.`],
        sense: a <= 5 ? "That is about what a wet road allows." : "That is a hard stop on a dry road.",
        proof: () => moving({ vx: v }, () => [-a, 0], (b) => b.vx <= 0, t / 10000).x,
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const v = r.pick([10, 15, 20, 25, 30]), lag = r.pick([0.6, 0.8, 1, 1.2, 1.5, 2]), a = r.pick([5, 6, 7, 8]), roll = v * lag, brake = (v * v) / (2 * a), kmh = v * 3.6, who = r.pick([...(v > 15 ? [] : ["a child runs into the road"]), "a deer stands on the road", "a tree lies across the road", "the truck ahead has lost a box"]), phone = lag >= 1.5;
      return {
        question: `You drive at ${num(kmh)} km/h, and ${who}. It takes ${lag === 1 ? "one second" : `${lag} seconds`} until your foot is on the brake${phone ? ", because you were looking at your phone" : ""}. Then the car loses ${a} m/s every second. How many meters do you need from the moment you could have seen it?`,
        right: { value: roll + brake, why: `${num(kmh)} km/h is ${v} m/s. Before you brake you go ${v} × ${lag} = ${num(roll)} m, and braking takes ${v}² / (2 × ${a}) = ${num(brake)} m more.` },
        wrong: [
          { value: brake, why: `That is the braking alone. Before it the car went on at full speed for ${secs(lag)}.`, mistake: "one-part-only", work: [`${v}² / (2 × ${a}) = ${num(brake)} m`] },
          { value: (v * (lag + v / a)) / 2, why: `The average of ${num(v / 2)} m/s holds only while you brake. Before that the car does its full ${v} m/s.`, mistake: "one-part-only", work: [`${num(v / 2)} × (${lag} + ${mid(v / a, (q) => (v / 2) * (lag + q))}) = ${num((v * (lag + v / a)) / 2)} m`] },
          { value: v * (lag + v / a), why: "You used the full speed for the whole time. While you brake it falls to zero.", mistake: "full-speed-all-the-way", work: [`${v} × (${lag} + ${mid(v / a, (q) => v * (lag + q))}) = ${num(v * (lag + v / a))} m`] },
          { value: kmh * lag + (kmh * kmh) / (2 * a), why: "The km/h went in as if they were m/s. Divide by 3.6 first.", mistake: "mixed-units", work: [`${num(kmh)} × ${lag} = ${num(kmh * lag)}`, `${num(kmh)}² / (2 × ${a}) = ${num((kmh * kmh) / (2 * a))}`, `Together ${num(kmh * lag + (kmh * kmh) / (2 * a))}`] },
        ],
        typed: { unit: "m", hint: "Two stretches: first at full speed, then braking. Work out each one and add." },
        solution: [`${num(kmh)} km/h is ${v} m/s.`, `First stretch: nothing slows the car yet, so it goes ${v} × ${lag} = ${num(roll)} m.`, `Second stretch: it stops after ${v} / ${a} = ${num(v / a)} s, at ${num(v / 2)} m/s on average. That is ${num(brake)} m.`, `Together ${num(roll)} + ${num(brake)} = ${num(roll + brake)} m.`],
        sense: `${num((100 * roll) / (roll + brake), 2)}% of the way is gone before the brakes even touch.`,
        proof: () => { const b = moving({ vx: v }, (q) => [q.t < lag ? 0 : -a, 0], (q) => q.vx <= 0, 0.0005); return b.x; },
      };
    }
    if (kind === 1) {
      const a = r.pick([1.5, 2, 2.5, 3, 4]), ask = r.chance(0.5), [slow, quick] = r.pick([["a truck", "a car"], ["a bus", "a motorcycle"], ["a cyclist", "a car"]] as const), u = slow === "a cyclist" ? r.pick([6, 7, 8, 9]) : r.pick([10, 11, 12, 13, 14, 15]), T = (2 * u) / a, second = quick.replace("a ", "the ");
      return {
        question: `At a green light ${slow} passes at a steady ${u} m/s. At the same moment ${quick} sets off from rest beside it and gains ${a} m/s every second. ${ask ? `How fast is ${second} when it catches up?` : `After how many seconds does ${second} catch up?`}`,
        right: { value: ask ? 2 * u : T, why: `Both have gone equally far when ${u} t = ½ × ${a} t². That is after ${num(T)} s, and then it does ${a} × ${num(T)} = ${2 * u} m/s.` },
        wrong: ask ? [
          { value: u, why: `At ${u} m/s it is only as fast as the other. Until then it was slower all the time, so it is still behind.`, mistake: "place-for-speed", work: [`${u} m/s, as fast as the other`] },
          { value: T, why: `${num(T)} s is when it catches up. The speed is asked.`, mistake: "stopped-early", work: [`2 × ${u} / ${a} = ${num(T)}`] },
          { value: u + a, why: "It gains more than for one second until it catches up. First find out when both have gone equally far.", mistake: "one-part-only", work: [`${u} + ${a} = ${num(u + a)}`] },
        ] : [
          { value: u / a, why: `After ${num(u / a)} s both are equally fast. But until then ${second} was slower, so it is still behind.`, mistake: "place-for-speed", work: [`${u} / ${a} = ${num(u / a)} s`] },
          { value: 2 * u, why: `${2 * u} m/s is how fast it is then. The time is asked.`, mistake: "stopped-early", work: [`${a} × ${num(T)} = ${2 * u}`] },
          { value: a / u, why: "The division stands on its head. A quicker start must take less time to catch up.", mistake: "upside-down", work: [`${a} / ${u} = ${num(a / u)}`] },
        ],
        typed: { unit: ask ? "m/s" : "s", hint: "To catch up means to have gone equally far, not to be equally fast. Write both distances with t." },
        solution: [`In t seconds ${slow.replace("a ", "the ")} goes ${u} t meters. In the same time ${second} goes ½ × ${a} t² meters.`, `They are side by side again when ${u} t = ½ × ${a} t².`, `Divide by t: ${u} = ${a === 2 ? "" : `${num(a / 2)} `}t, so t = ${num(T)} seconds.`, `${capital(second)} then does ${a} × ${num(T)} = ${2 * u} m/s.`],
        sense: "It must be going exactly twice as fast at that moment. From rest its average is half of its last speed, and the averages have to be equal.",
        proof: () => { const b = moving({}, () => [a, 0], (q) => q.t > 0.01 && q.x >= u * q.t, T / 10000); return ask ? b.vx : b.t; },
      };
    }
    const [thing, place, speeds, ways] = r.pick([["A train reaches the end of its line", "runs into a buffer", [3, 4, 5, 6], [2, 3, 4, 5, 6]], ["A plane lands on a carrier", "is caught by a cable", [55, 60, 65, 70], [90, 100, 110]], ["A car drives", "makes an emergency stop", [10, 15, 20, 25, 30], [10, 15, 20, 25, 30, 40, 50, 60, 70, 80]], ["A sled reaches the end of its run", "is braked by snow", [15, 20, 25, 30], [30, 40, 50, 60, 80]]] as const), v = r.pick(speeds), s = r.pick(ways), a = (v * v) / (2 * s), g = a / 9.8, T = mid((2 * s) / v, (q) => v / q);
    if (a > 30 || a < 1.5 || (thing === "A car drives" && (a > 9 || a < 5))) return null;
    return {
      question: `${thing} at ${v} m/s, ${place}, and stops within ${s} m. How much speed does it lose in each second, if it slows evenly?`,
      right: { value: a, why: `Its average speed is ${num(v / 2)} m/s, so ${s} m take ${T} s. In that time it loses ${v} m/s, which is ${num(a)} m/s in each second.` },
      wrong: [
        { value: (v * v) / s, why: `You let it do ${v} m/s until the end. On average it does only half of that, so it takes twice as long.`, mistake: "full-speed-all-the-way", work: [`${s} / ${v} = ${mid(s / v, (q) => v / q)} s`, `${v} / ${mid(s / v, (q) => v / q)} = ${num((v * v) / s)} m/s²`] },
        { value: (2 * s) / v, why: `${num((2 * s) / v)} is the time in seconds. In this time it loses all of its ${v} m/s.`, mistake: "stopped-early", work: [`${s} / ${num(v / 2)} = ${num((2 * s) / v)}`] },
        { value: v / s, why: `You divided by the meters. But the question is about each second, not about each meter.`, mistake: "place-for-speed", work: [`${v} / ${s} = ${num(v / s)}`] },
      ],
      typed: { unit: "m/s²", hint: "How fast is it on average while it stops? With that and the distance you get the time." },
      solution: [`Its speed falls evenly from ${v} to 0, so on average it does ${num(v / 2)} m/s.`, `${s} m at ${num(v / 2)} m/s take ${s} / ${num(v / 2)} = ${T} s.`, `In this time it loses ${v} m/s, so in each second ${v} / ${T} = ${num(a)} m/s.`],
      sense: `${Math.abs(g - 1) < 0.06 ? "That is about what a falling stone gains." : `That is ${num(g, 2)} times what a falling stone gains.`} ${g > 1 ? "That is a very hard stop." : "You would have to hold on."}`,
      proof: () => solve((q) => moving({ vx: v }, () => [-q, 0], (b) => b.vx <= 0, v / q / 2000).x - s, 0.5, 200),
    };
  },
};

const twoMotions: Idea = {
  id: "two-motions", name: "Across and down at the same time", concept: true,
  spot: "Something flies off sideways or is thrown, and the question is when it lands, how far it gets, how fast it is, or what curve it draws.",
  teach: [
    "Film a ball that rolls off a table, and look at the film twice. The first time, cover everything but the shadow on the floor below. The shadow runs on evenly, just as fast as the ball rolled on the table. The second time watch only the shadow on the wall behind. It falls like any stone that is let go. Two plain motions, and each of them minds its own business.",
    "So make two lists. Across: always the same speed u, so x = u t. Down: from rest, 9.8 m/s more in every second, so the drop is 4.9 t². The only number that stands in both lists is the time.",
    "At any moment the ball has both velocities. With 8 m/s across and 15 m/s down it flies along a slanted line at √(8² + 15²) = 17 m/s.",
    "Which curve is it? Take equal steps across. They take equal times, so the drops go as 1, 4, 9, 16. That is a parabola. Get the time from the first list, t = x / u, put it into the second, and the drop is 4.9 x² / u². Twice as fast, and at the same distance it has dropped only a quarter as much.",
  ],
  see: {
    demo: { module: "projectile", params: { angle: 60, speed: 20, airDensity: 0 }, sliders: ["angle", "speed"] },
    guess: "There is no air here. At 60° and 20 m/s, how far does the ball fly and how long? Now throw it at 30°, just as fast. Which of the two flies farther, and which one stays up longer?",
    saw: "Both land 35.3 m away. But the steep throw is in the air for 3.5 seconds and the flat one only for 2. The steep one has more time and less speed across, the flat one less time and more speed across, and the two make up for each other exactly.",
  },
  plan: [
    "Make two lists, across and down. Put every number into one of them.",
    "Across nothing changes: x = u t.",
    "Down it starts from rest and speeds up: v = g t, and the drop is ½ g t².",
    "Get the time from the list that knows enough, and use it in the other one.",
    "For the whole speed put the two parts together: square, add, take the root.",
  ],
  say: {
    ask: "You throw a ball level and very hard. Why does it not stay up longer than one that you let go?",
    points: ["Both start with no speed downward", "Gravity makes both gain the same speed downward in each second", "The speed across has no part that points up", "Both reach the floor at the same moment, far apart"],
    model: "To stay up longer it would need something that holds it up, and speed across does not do that. Both balls start with no speed downward, and gravity gives both the same 9.8 m/s more in every second. So at every moment they are at the same height, and they reach the floor together. The hard throw only means that the ball gets farther while it falls.",
  },
  step: "Two motions at once",
  make: (r, level): Made | null => {
    const low = level === 1 && r.chance(0.5), [thing, place, fall] = low ? r.pick([["A marble", "a table", [0.38, 0.4]], ["A toy car", "a shelf", [0.5, 0.6]], ["A pea", "a tray", [0.4, 0.5]], ["A coin", "a counter", [0.42, 0.45]]] as const) : r.pick([["A stone", "a cliff", [1, 1.5, 2, 2.5, 3, 4]], ["A ball", "a tower", [1, 1.5, 2, 2.5, 3]], ["A pebble", "a bridge", [1, 1.5, 2, 2.5]], ["A sandbag", "a drifting balloon", [1.5, 2, 2.5, 3, 4]], ["A snowball", "a ridge", [1, 1.5, 2, 3]]] as const);
    if (level === 1 && r.chance(0.5)) {
      const u = low ? r.pick([0.5, 0.8, 1, 1.5, 2, 3]) : r.pick([4, 5, 6, 8, 10, 12, 15]), t = r.pick(fall), across = r.chance(0.5), x = u * t, drop = 4.9 * t * t, answer = across ? x : drop;
      return {
        question: `${thing} leaves ${place} exactly sideways at ${num(u)} m/s and lands ${t === 1 ? "1 second" : `${num(t)} seconds`} later. ${across ? "How far across does it get" : "How far does it fall"} in that time, without air?`,
        right: { value: answer, why: across ? `Across nothing changes its speed: ${num(u)} × ${num(t)} = ${num(x)} m.` : `Down it starts from rest: ½ × 9.8 × ${num(t)}² = ${num(drop)} m. The ${num(u)} m/s play no part in it.` },
        wrong: across ? [
          { value: drop, why: `That is how far it falls. Across it moves at its steady ${num(u)} m/s.`, mistake: "sideways-holds-up", work: [`½ × 9.8 × ${num(t)}² = ${num(drop)} m`] },
          { value: x / 2, why: `The half belongs to the fall, where the speed grows from zero. Across it has its ${num(u)} m/s from the first moment to the last.`, mistake: "sideways-holds-up", work: [`½ × ${num(u)} × ${num(t)} = ${num(x / 2)} m`] },
          { value: x + drop, why: "You added the way down to the way across. They point in different directions, and only the one across is asked.", mistake: "arrows-as-numbers", work: [`${num(x)} + ${num(drop)} = ${num(x + drop)} m`] },
        ] : [
          { value: x, why: `That is how far it gets across. Down it starts with no speed at all and gains 9.8 m/s every second.`, mistake: "sideways-holds-up", work: [`${num(u)} × ${num(t)} = ${num(x)} m`] },
          { value: 2 * drop, why: `The half is missing. ${num(9.8 * t)} m/s downward is its speed at the end, not all along.`, mistake: "full-speed-all-the-way", work: [`9.8 × ${num(t)}² = ${num(2 * drop)} m`] },
          { value: x + drop, why: `You counted the ${num(u)} m/s in. They point sideways and bring it no lower.`, mistake: "sideways-holds-up", work: [`${num(u)} × ${num(t)} + ${num(drop)} = ${num(x + drop)} m`] },
        ],
        typed: { unit: "m", hint: `${across ? "Does anything speed it up or slow it down sideways?" : "How far does a stone fall in this time when you just let it go?"}` },
        solution: [`Two lists. Across: ${num(u)} m/s, and nothing changes it. Down: it starts from rest and speeds up by 9.8 m/s every second.`, across ? `The question is about the first list: distance = speed × time.` : `The question is about the second list: drop = ½ g t².`, across ? `${num(u)} × ${num(t)} = ${num(x)} m.` : `½ × 9.8 × ${num(t)}² = 4.9 × ${num(t * t)} = ${num(drop)} m.`],
        sense: across ? `Meanwhile it falls ${num(drop)} m, whatever its speed across is.` : `If it had just been let go, it would have fallen just as far in this time.`,
        proof: () => { const b = moving({ vx: u }, () => [0, -9.8], (q) => q.t >= t - t / 20000, t / 10000); return across ? b.x : -b.y; },
      };
    }
    if (level === 2 && r.chance(0.65)) {
      const [u, w, v] = r.pick(([[15, 20, 25], [5, 12, 13], [20, 15, 25], [8, 15, 17], [10, 24, 26], [12, 16, 20], [21, 20, 29], [6, 8, 10], [9, 12, 15], [24, 10, 26], [16, 12, 20], [7, 24, 25], [30, 40, 50]] as const).filter(([across]) => across <= (thing === "A sandbag" ? 12 : 30))), exact = r.chance(0.5), t = exact ? w / 10 : r.pick([0.5, 1, 1.5, 2, 2.5, 3]), g = exact ? 10 : 9.8, down = g * t, speed = exact ? v : Math.hypot(u, down);
      return {
        question: `${thing} leaves ${place} exactly sideways at ${u} m/s. Use g = ${g} m/s² and leave out the air. How fast is it moving after ${t === 1 ? "one second" : `${num(t)} seconds`}, still on its way down?`,
        right: { value: speed, why: `Across it still has ${u} m/s, and down it has gained ${g} × ${num(t)} = ${num(down)} m/s. √(${u}² + ${num(down)}²) = ${num(speed)} m/s.` },
        wrong: [
          { value: u + down, why: "The two speeds stand at a right angle, so they do not add up plainly.", mistake: "arrows-as-numbers", work: [`${u} + ${num(down)} = ${num(u + down)} m/s`] },
          { value: down, why: `That is only the part downward. It still has its ${u} m/s across as well.`, mistake: "one-part-only", work: [`${g} × ${num(t)} = ${num(down)} m/s`] },
          { value: u, why: "The part across has not changed, that is true. But it has gained speed downward on top.", mistake: "one-part-only", work: [`Still ${u} m/s`] },
          { value: speed * speed, why: `${num(speed * speed)} is the square of the speed. The root is still missing.`, mistake: "stopped-early", work: [`${u}² + ${num(down)}² = ${num(speed * speed)}`] },
        ],
        typed: { unit: "m/s", hint: "What is its speed across now, and what is its speed down? How do two speeds at a right angle go together?" },
        solution: [`Across nothing pushes it, so it still has ${u} m/s.`, `Down it began with nothing and gained ${g} m/s in every second: ${g} × ${num(t)} = ${num(down)} m/s.`, `The two are at a right angle: ${u}² + ${num(down)}² = ${num(speed * speed)}.`, `The root is ${num(speed)} m/s.`],
        sense: `More than each of the two parts, and less than their sum, ${num(u + down)}.`,
        // Another way: energy. What it has lost in height has gone into the square of the speed.
        proof: () => { const b = moving({ vx: u }, () => [0, -g], (q) => q.t >= t - t / 20000, t / 10000); return Math.sqrt(u * u - 2 * g * b.y); },
      };
    }
    if (level === 3 && r.chance(0.85)) {
      if (r.chance(0.5)) {
        // All of these arrive less than a meter lower, so that nothing hits the ground on the way.
        const [who, d, us] = r.pick([["A dart is thrown at a board", 2.4, [10, 12, 14, 16, 18]], ["An arrow is shot at a target", 18, [45, 50, 55, 60, 65]], ["An arrow is shot at a target", 25, [60, 65, 70]], ["A ball is thrown at a tin can on a wall", 6, [15, 18, 20, 25]], ["A hockey puck flies toward the goal", 8, [30, 35, 40]], ["A tennis ball is hit at a mark on a wall", 12, [30, 35, 40, 45]], ["A paintball flies toward a post", 25, [60, 70, 80, 90]]] as const), u = r.pick(us), t = d / u, drop = 4.9 * t * t, T = mid(t, (q) => 4.9 * q * q);
        return {
          question: `${who} ${num(d)} m away. It starts exactly level, straight at the middle, at ${u} m/s. How far below the middle does it arrive, in centimeters? Leave out the air.`,
          right: { value: drop * 100, why: `It needs ${num(d)} / ${u} = ${T} s, and in that time it falls 4.9 × ${T}² = ${num(drop)} m. That is ${num(drop * 100)} cm.` },
          wrong: [
            { value: 200 * drop, why: "The half is missing. It starts with no speed downward and is slower than at the end all the time.", mistake: "full-speed-all-the-way", work: [`9.8 × ${mid(t, (q) => 9.8 * q * q)}² = ${num(2 * drop)} m, or ${num(200 * drop)} cm`] },
            { value: 490 * t, why: "The time has to be squared. In twice the time a thing falls four times as far.", mistake: "in-step", work: [`4.9 × ${mid(t, (q) => 4.9 * q)} = ${num(4.9 * t)} m, or ${num(490 * t)} cm`] },
            { value: 490 * d, why: "You put the distance in the place of the time. First ask how long it is on its way.", mistake: "place-for-speed", work: [`4.9 × ${num(d)} = ${num(4.9 * d)} m, or ${num(490 * d)} cm`] },
            { value: drop, why: "That is in meters. The question asks for centimeters.", mistake: "mixed-units", work: [`4.9 × ${T}² = ${num(drop)} m`] },
          ],
          typed: { unit: "cm", hint: "The list for across gives the time. The list for down tells how far it falls in that time." },
          solution: [`Across: ${num(d)} m at a steady ${u} m/s take ${num(d)} / ${u} = ${T} s.`, `Down: from rest it falls ½ × 9.8 × t² = 4.9 × ${T}² = ${num(drop)} m.`, `In centimeters: ${num(drop * 100)}.`, "In one line: the drop is g x² / (2 u²). That is the parabola."],
          sense: "This is why one aims a little higher. Twice as fast, and it would drop only a quarter as much.",
          proof: () => -moving({ vx: u }, () => [0, -9.8], (b) => b.x >= d, t / 5000).y * 100,
        };
      }
      const [who, gap, h] = r.pick([["A motorcyclist wants to jump over a ditch", 8, 1.5], ["A stunt driver wants to jump over a river", 12, 2.5], ["A skater wants to jump over a row of steps", 3, 1.2], ["A deer jumps over a brook", 4, 0.8], ["A cyclist wants to jump over a trench", 5, 1], ["A stone is to be thrown across a moat", 15, 6]] as const), d = gap + r.pick([0, 0.5, 1]), drop = round(h * r.pick([0.8, 1, 1.2, 1.5]), 3), t = Math.sqrt((2 * drop) / 9.8), u = d / t, T = mid(t, (q) => d / q, 4);
      return {
        question: `${who} that is ${num(d)} m wide. The other side lies ${num(drop)} m lower, and the start is exactly level. What speed does it take at least? Leave out the air.`,
        right: { value: u, why: `A fall of ${num(drop)} m takes √(2 × ${num(drop)} / 9.8) = ${T} s. In that time ${num(d)} m have to be covered: ${num(d)} / ${T} = ${num(u)} m/s.` },
        wrong: [
          { value: Math.sqrt(2 * 9.8 * drop), why: "That is the speed downward at the end of the fall. What is asked is the speed across.", mistake: "sideways-holds-up", work: [`√(2 × 9.8 × ${num(drop)}) = ${num(Math.sqrt(2 * 9.8 * drop))} m/s`] },
          { value: t, why: `${num(t)} s is the time in the air. How fast must one be to get across in that time?`, mistake: "stopped-early", work: [`√(2 × ${num(drop)} / 9.8) = ${num(t)}`] },
          { value: d / ((2 * drop) / 9.8), why: "The root was left out, so the time came out wrong. The drop goes with the square of the time.", mistake: "in-step", work: [`2 × ${num(drop)} / 9.8 = ${mid((2 * drop) / 9.8, (q) => d / q)}`, `${num(d)} / ${mid((2 * drop) / 9.8, (q) => d / q)} = ${num(round(d / ((2 * drop) / 9.8)))} m/s`] },
          { value: d / Math.sqrt(drop / 9.8), why: "The ½ of ½ g t² was left out. So the time in the air came out too short.", mistake: "full-speed-all-the-way", work: [`√(${num(drop)} / 9.8) = ${mid(Math.sqrt(drop / 9.8), (q) => d / q, 4)} s`, `${num(d)} / ${mid(Math.sqrt(drop / 9.8), (q) => d / q, 4)} = ${num(d / Math.sqrt(drop / 9.8))} m/s`] },
        ],
        typed: { unit: "m/s", hint: "How long does it take to fall that far? That is all the time there is to get across." },
        solution: [`Down: ${num(drop)} = ½ × 9.8 × t², so t² = 2 × ${num(drop)} / 9.8 = ${num((2 * drop) / 9.8, 4)} and t = ${T} s.`, `Across: in these ${T} s it has to cover ${num(d)} m at a steady speed.`, `${num(d)} / ${T} = ${num(u)} m/s.`],
        sense: `That is ${num(u * 3.6, 2)} km/h. In real life one starts slightly upward, and that gives more time.`,
        proof: () => solve((q) => moving({ vx: q }, () => [0, -9.8], (b) => b.x >= d, d / q / 2000).y + drop, u / 4, u * 4),
      };
    }
    return flightCases(r, level);
  },
};

const flightCases = fromCases({
  1: [
    (r) => {
      const [a, b, how] = r.pick([["a bullet that is fired level", "a bullet that is let go beside the barrel", "from the same height and at the same moment"], ["a ball that is flicked off a table", "a ball that is nudged just over the edge", "at the same moment"], ["a stone that is thrown level from a tower", "a stone that is dropped beside it", "at the same moment"], ["a skateboard that shoots off a ledge", "a cap that slips off the same ledge", "at the same moment"]] as const);
      return {
        question: `Think of ${a} and ${b}, ${how}. The ground is level and there is no air. Which one reaches the ground first?`,
        right: ["Both at the same time", "Both start with no speed downward and gain it in the same way. The motion across does not change that."],
        wrong: [["The second one, because its way is shorter", "Its path is shorter, but the first one also moves faster along its path. Compare only the heights, and they are equal at every moment.", "sideways-holds-up"], ["The first one, because it is faster", "It is faster across. That brings it no closer to the ground.", "sideways-holds-up"]],
        solution: ["Look only at the motion down. At the start both have no speed downward.", "Gravity gives both 9.8 m/s more in every second.", "So they are at the same height at every moment, and they land together."],
        sense: "You can try it with two coins at the edge of a table. You hear one click.",
        because: "Ride along beside the first one, just as fast as it moves across. From there it falls straight down, like the second one seen from the ground.",
      };
    },
    (r) => {
      const k = r.pick([2, 3, 5]), times = k === 2 ? "twice" : `${k} times`, [thing, from] = r.pick([["a marble", "a table"], ["a ball", "a flat roof"], ["a stone", "a cliff"], ["a toy car", "a shelf"]] as const);
      return {
        question: `You roll ${thing} off ${from} ${times} as fast as before. How do the time in the air and the distance across change, without air?`,
        right: [`The time stays the same, and the distance is ${times} as large`, "The fall takes as long as before. In that time it covers more ground."],
        wrong: [[`Both are ${times} as large`, "The distance is right. But nothing in a motion across can make a fall last longer.", "sideways-holds-up"], [`The time is shorter, and the distance stays the same`, "It does not hurry down because it is faster across. And in the same time it gets farther.", "sideways-holds-up"]],
        solution: ["Down: it starts from rest at the same height, so the fall takes just as long as before.", `Across: ${times} the speed for the same time.`, `So the distance is ${times} as large.`],
        sense: "It looks as if it stayed up longer, because it gets so far. A stopwatch would show the same time.",
        because: "The formula for the drop, ½ g t², does not have the speed across in it at all. So the same drop means the same time.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, how] = r.pick([["A ball", "is thrown up at a slant"], ["A stream of water", "leaves a hose at a slant"], ["A football", "is kicked up at a slant"], ["A frog", "jumps off at a slant"]] as const);
      return {
        question: `${thing} ${how}. Leave out the air. What is true at the highest point?`,
        right: ["It still moves across, as fast as at the start, and its acceleration points down", "Only the part up and down is zero there. The part across never changed, and gravity never paused."],
        wrong: [["It stands still for an instant", "That is so only for something thrown straight up. Here the motion across goes on.", "one-part-only"], ["It moves across, and its acceleration is zero", "Its path is just bending over from up to down. That is a change of the velocity.", "velocity-for-change"]],
        solution: ["Two motions. Up and down: it rises, stops rising and begins to fall, so this part of the velocity is zero at the top.", "Across: nothing pushes that way, so this part is as large as at the start.", "Gravity acts all the time. So the acceleration is 9.8 m/s² down, at the top as well."],
        sense: "It is slowest there, but it does not stand still.",
        because: "If it stood still at the top, it would fall straight down from there. It comes down along the other half of the arch.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [ride, v] = r.pick([["on a train", "30 m/s"], ["on a ship", "8 m/s"], ["in an open car", "15 m/s"], ["on a skateboard", "4 m/s"]] as const);
      return {
        question: `${who} is ${ride} that moves evenly at ${v} and lets a ball drop. Somebody stands beside the way and watches. Leave out the air. What path does each of them see?`,
        right: [`${who} sees a straight fall, the other sees a curve forward`, `The ball keeps the ${v} it had. Beside ${who} it only falls. Seen from the ground it also moves forward.`],
        wrong: [["Both see it fall straight down", `Seen from the ground the ball moved forward at ${v} before it was let go, and nothing took that away.`, "one-part-only"], [`${who} sees it fall behind, the other sees it fall straight down`, "For that it would have to lose its motion forward at the moment it is let go. Nothing does that.", "sideways-holds-up"]],
        solution: [`Before, the ball moves forward at ${v}, like ${who}.`, "Letting go changes nothing about that. Only the fall is added.", `So it stays beside ${who} and falls straight down there. Seen from the ground it moves forward and falls, and that is a parabola.`],
        sense: "In a smooth train you can drop your keys and pick them up at your feet.",
        because: "Take two pictures a moment apart. In both the ball is straight below the hand, and the hand has moved forward. So from the ground the ball has moved forward too.",
      };
    },
  ],
  3: [
    (r) => {
      const [shooter, prize, start] = r.pick([["A researcher aims a blowpipe exactly at a monkey on a branch", "the monkey", "lets go of the branch"], ["At a fair a toy gun is aimed exactly at a tin can on a magnet", "the can", "is let go by the magnet"], ["An archer aims exactly at an apple on a tree", "the apple", "comes loose"]] as const);
      return {
        question: `${shooter}. At the very moment of the shot ${prize} ${start} and falls. Without air, where does the shot go?`,
        right: [`It hits ${prize}`, "Both fall by the same amount below the line of aim in the same time. So they meet."],
        wrong: [[`It goes over ${prize}, which has fallen away under it`, `The shot falls too. After every moment it is just as far below the line of aim as ${prize} is below its old place.`, "one-part-only"], [`It goes under ${prize}, because the shot falls faster`, "Fast across is not fast downward. Both gain the same speed downward in each second.", "sideways-holds-up"]],
        solution: ["Without gravity the shot would fly along the line of aim and hit the old place.", "Gravity makes the shot fall ½ g t² below that line in the time t.", `${capital(prize)} falls ½ g t² below its old place in the same time.`, "So when the shot has come that far across, both are at the same point, however fast the shot is."],
        sense: "Only if the shot is so slow that the ground comes first do the two not meet in the air.",
        because: `Let go together with them and fall along. Beside you ${prize} seems to float in its place, and the shot comes in a straight line, right at it.`,
      };
    },
  ],
});

const ideas: Idea[] = [readMotion, rightNow, powerRule, shares, areaUnderSpeed, changeOfVelocity, steadyAcceleration, twoMotions];

export const coach: LessonCoach = {
  lesson: "describing-motion", mistakes, ideas,
  questions: {
    // On a graph of position against time, one stretch is perfectly level.
    bga2fi: {
      idea: "read-motion", level: 1, options: [null, { mistake: "place-for-speed" }, { mistake: "graph-is-a-picture" }],
      solution: ["Read the axes. To the right goes the time, and upward the position.", "Along a level stretch the time goes on, and the position stays the same.", "The same place at every moment means that it stood still."],
      sense: "If the axis at the side said speed, the same level line would mean a steady speed. So the axes decide.",
    },
    // How fast is the falling stone going after 3 seconds?
    t4yfx: {
      idea: "right-now", level: 1,
      typed: [
        { value: 14.7, why: "You divided the whole fall by the whole time. That is the average since it was let go. By now it is faster.", mistake: "average-for-now", work: ["4.9 × 3² = 44.1 m", "44.1 / 3 = 14.7 m/s"] },
        { value: 44.1, why: "44.1 is how many meters it has fallen. The question asks how fast it is.", mistake: "place-for-speed", work: ["4.9 × 3² = 44.1"] },
        { value: 9.8, why: "9.8 m/s is what it gains in one second. It has been falling for three.", mistake: "stopped-early", work: ["9.8 m/s in each second"] },
        { value: 88.2, why: "The 2 came down, but the power stayed. From t² it goes to t.", mistake: "power-halfway", work: ["9.8 × 3² = 88.2"] },
      ],
      solution: ["The stone has fallen 4.9 t² meters after t seconds.", "The speed is the rate at which this grows. In a short time Δt it falls 9.8 t Δt farther, and a tiny piece more that fades.", "Divide by Δt: v = 9.8 t.", "At 3 seconds: 9.8 × 3 = 29.4 m/s."],
      sense: "It gains 9.8 m/s in every second: 9.8, 19.6, 29.4. The average so far is half of that, 14.7 m/s, because it began at zero.",
    },
    // A model rocket's height is s = 2 t³ + 5 t.
    kh6u5n: {
      idea: "power-rule", level: 2,
      typed: [
        { value: 26, why: "26 m is how high the rocket is at 2 seconds. The question asks how fast it is rising.", mistake: "place-for-speed", work: ["2 × 8 + 5 × 2 = 26"] },
        { value: 24, why: "The piece 5 t was left out. It makes the rocket rise 5 m in every second, on top of the rest.", mistake: "power-halfway", work: ["6 × 2² = 24"] },
        { value: 34, why: "The rate of 5 t is 5, without the t.", mistake: "power-halfway", work: ["6 × 2² + 5 × 2 = 34"] },
        { value: 53, why: "The 3 came down, but the power stayed at 3. It has to go down to 2.", mistake: "power-halfway", work: ["6 × 2³ + 5 = 53"] },
        { value: 13, why: "You divided the height by the time. That is the average speed of the first 2 seconds.", mistake: "average-for-now", work: ["26 / 2 = 13 m/s"] },
      ],
      solution: ["The speed is the rate of change of s. Go through the pieces one by one.", "2 t³: the 3 comes down and the power goes to 2. That gives 6 t².", "5 t: it grows by 5 in every second, so it gives 5.", "v = 6 t² + 5. At t = 2 that is 6 × 4 + 5 = 29 m/s."],
      sense: "On average it did 13 m/s so far. The speed grows quickly, so it must be well above that now.",
    },
    // You blow up a round balloon, and its radius is growing by 2% each second.
    "18xu3ga": {
      idea: "shares", level: 1,
      typed: [
        { value: 8, why: "You multiplied the shares with each other. They have to be added: one strip for each factor.", mistake: "multiply-changes", work: ["2 × 2 × 2 = 8"] },
        { value: 2, why: "You let the volume grow in step with the radius. But the radius comes in three times.", mistake: "in-step", work: ["2%, the same as the radius"] },
        { value: 4, why: "You counted two of the three factors. That is right for the skin of the balloon, 4 π r², but not for its volume.", mistake: "one-part-only", work: ["2% + 2% = 4%"] },
      ],
      solution: ["The volume is (4/3) π × r × r × r.", "The (4/3) π is fixed, so its share is zero.", "Each of the three r brings its own 2%.", "2% + 2% + 2% = 6% each second."],
      sense: "Check it with numbers: 1.02 × 1.02 × 1.02 = 1.0612. That is 6%, and the small rest comes from the corners.",
    },
    // Thin air drags on a low satellite, and its orbit shrinks by 0.2% each day.
    "18ljvsc": {
      idea: "shares", level: 3,
      typed: [
        { value: 0.2, why: "You let the time shrink in step with the size. The power 3/2 stands between them.", mistake: "in-step", work: ["0.2%, the same"] },
        { value: 0.133, why: "You divided by 3/2. The share of a counts one and a half times, so it has to be multiplied.", mistake: "upside-down", work: ["0.2 / 1.5 = 0.133"] },
        { value: 0.0894, why: "You raised the 0.2 to the power 3/2. A share is multiplied by the power, never raised to it.", mistake: "multiply-changes", work: ["0.2 × √0.2 = 0.0894"] },
      ],
      solution: ["The time goes as a^(3/2). The power tells how often the share of a counts, also when it is no whole number.", "3/2 × 0.2% = 0.3%.", "Both get smaller, so the trip takes 0.3% less time each day.", "Another way to see it: the way around gets 0.2% shorter, and on a lower orbit the satellite is 0.1% faster. Together 0.3%."],
      sense: "A low trip takes about 92 minutes, or 5,520 seconds. 0.3% of that is about 17 seconds, easy to measure.",
    },
    // A car starts from rest. Its speed climbs evenly to 12 m/s in 6 seconds, and then it holds 12 m/s for 10 seconds more.
    "1yufi3v": {
      idea: "area-under-speed", level: 2,
      typed: [
        { value: 192, why: "You used 12 m/s for all 16 seconds. In the first 6 seconds it was slower than that.", mistake: "full-speed-all-the-way", work: ["12 × 16 = 192 m"] },
        { value: 120, why: "That is only the stretch at the steady speed. It also moved while it sped up.", mistake: "one-part-only", work: ["12 × 10 = 120 m"] },
        { value: 36, why: "That is only the first stretch, while it sped up. Another 10 seconds follow.", mistake: "one-part-only", work: ["½ × 6 × 12 = 36 m"] },
        { value: 96, why: "You halved everything. The half belongs only to the triangle, where the speed climbs.", mistake: "one-part-only", work: ["½ × 16 × 12 = 96 m"] },
      ],
      solution: ["The distance is the area under the graph of the speed.", "First 6 seconds: a triangle, 6 wide and 12 tall. ½ × 6 × 12 = 36 m.", "Next 10 seconds: a rectangle, 10 wide and 12 tall. 10 × 12 = 120 m.", "Together 36 + 120 = 156 m."],
      sense: "At 12 m/s all the time it would be 192 m. It lost 36 m of that while it was getting up to speed.",
    },
    // A bike goes from 2 m/s to 8 m/s in 3 seconds.
    "7yozq2": {
      idea: "change-of-velocity", level: 1,
      typed: [
        { value: 2.667, why: "You divided the last speed by the time. But the bike had 2 m/s already, and these were not gained.", mistake: "one-part-only", work: ["8 / 3 = 2.67 m/s²"] },
        { value: 6, why: "6 m/s is the whole gain. It came in 3 seconds, so divide.", mistake: "stopped-early", work: ["8 − 2 = 6"] },
        { value: 3.333, why: "You added the two speeds. The change is the difference.", mistake: "lost-sign", work: ["8 + 2 = 10", "10 / 3 = 3.33 m/s²"] },
        { value: 0.5, why: "You divided the time by the change. Acceleration is the change of velocity for each second.", mistake: "upside-down", work: ["3 / 6 = 0.5"] },
      ],
      solution: ["The velocity changes from 2 to 8 m/s, so by 8 − 2 = 6 m/s.", "This takes 3 seconds, so in each second it is 6 / 3 = 2 m/s.", "2 m/s gained in each second: that is 2 m/s²."],
      sense: "Count along: 2, 4, 6, 8 m/s after 0, 1, 2 and 3 seconds. It fits.",
    },
    // The gaps between the dots get smaller and smaller.
    sfteh8: {
      idea: "read-motion", level: 1, options: [{ mistake: "lost-sign" }, null, { mistake: "graph-is-a-picture" }],
      solution: ["The time between two dots is always the same, one second.", "So the gap is how far the cart comes in one second, and that is its speed.", "Smaller gaps mean less distance in each second. The cart gets slower."],
      sense: "It still moves forward, for each new dot lies beyond the last one. Only when the gaps have shrunk to nothing could it turn around.",
    },
    // The same car brakes just as hard from 40 m/s, twice as fast.
    "1d7rzak": {
      idea: "steady-acceleration", level: 2, options: [{ mistake: "in-step", work: ["Twice as fast, so twice as far: 2 × 40 = 80 m"] }, null, { mistake: "one-part-only" }],
      solution: ["The brakes take away 5 m/s in every second. From 40 m/s that takes 40 / 5 = 8 seconds, twice as long as before.", "The speed falls evenly from 40 to 0, so on average the car does 20 m/s, twice as much as before.", "Average times time: 20 × 8 = 160 m. That is four times the 40 m."],
      sense: "Three times as fast would make it nine times as far. The distance goes with the square of the speed.",
    },
    // You drop a stone into a well and hear it land after 2 seconds.
    e45px6: {
      idea: "steady-acceleration", level: 1,
      typed: [
        { value: 39.2, why: "The ½ is missing. 19.6 m/s is its speed at the end, and it did not have that all along.", mistake: "full-speed-all-the-way", work: ["9.8 × 2 = 19.6 m/s", "19.6 × 2 = 39.2 m"] },
        { value: 9.8, why: "The time has to be squared. In the second second it falls much farther than in the first.", mistake: "in-step", work: ["½ × 9.8 × 2 = 9.8 m"] },
        { value: 4.9, why: "That is how far it falls in the first second alone.", mistake: "one-part-only", work: ["½ × 9.8 × 1² = 4.9 m"] },
      ],
      solution: ["The stone starts from rest and gains 9.8 m/s in every second. After 2 seconds it does 19.6 m/s.", "On average it did half of that, 9.8 m/s.", "9.8 m/s for 2 seconds is 19.6 m. With the formula: ½ × 9.8 × 2² = 19.6 m."],
      sense: "It falls 4.9 m in the first second and 14.7 m in the next. Together 19.6 m. A house with six floors would nearly fit into this well.",
    },
    // You throw a ball straight up. At the very top, what is its acceleration?
    "1di3d3j": {
      idea: "change-of-velocity", level: 2, options: [{ mistake: "velocity-for-change" }, { mistake: "still-pushed" }, null],
      solution: ["Acceleration is about how the velocity changes. So look a moment before the top and a moment after it.", "Before, the ball moves up a little. After, it moves down a little. So the velocity changes downward.", "Gravity makes this change, by 9.8 m/s in every second. It does so on the way up, at the top and on the way down."],
      sense: "The velocity is zero there for an instant. The acceleration is not, or the ball would stay up.",
    },
    // One ball is dropped from a table. At the same moment another is shot off sideways.
    "6eldel": {
      idea: "two-motions", level: 1, options: [null, { mistake: "sideways-holds-up" }, { mistake: "sideways-holds-up" }],
      solution: ["To know when they land, look only at the motion down.", "Both start at the same height with no speed downward.", "Gravity gives both the same speed downward in each second, so they are at the same height at every moment.", "They reach the floor together, one of them far away."],
      sense: "The one that flies off covers a longer path, and it is faster along that path. The two just make up for each other.",
    },
    // A ball leaves a cliff at 15 m/s, exactly sideways.
    "12ht9at": {
      idea: "two-motions", level: 2,
      typed: [
        { value: 35, why: "You added the two speeds. They stand at a right angle, so they do not add up plainly.", mistake: "arrows-as-numbers", work: ["15 + 20 = 35 m/s"] },
        { value: 20, why: "That is only the speed downward. The ball still has its 15 m/s across as well.", mistake: "one-part-only", work: ["10 × 2 = 20 m/s"] },
        { value: 15, why: "The speed across is still 15 m/s, that is true. But the ball has gained speed downward on top.", mistake: "one-part-only", work: ["Still 15 m/s"] },
        { value: 625, why: "625 is the square of the speed. The root is still missing.", mistake: "stopped-early", work: ["15² + 20² = 625"] },
      ],
      solution: ["Across: nothing pushes the ball that way, so it still has 15 m/s.", "Down: it began with nothing and gained 10 m/s in each of the 2 seconds, so 20 m/s.", "The two are at a right angle: 15² + 20² = 225 + 400 = 625.", "The root of 625 is 25 m/s."],
      sense: "More than 20, because something is added, and less than 35, because it does not point the same way.",
    },
  },
};
