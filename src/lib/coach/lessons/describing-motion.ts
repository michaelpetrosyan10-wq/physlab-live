/** What the coach knows about the lesson on describing motion. */
import { area, fromCases, moving, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { capital, num, PEOPLE, plus, raised, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "graph-is-a-picture", habit: "picture", name: "Read the graph as a picture",
    thinking: "You looked at the graph the way you'd look at a photo or a map. Then a line going down looks like a hill, and dots close together look like something quick.",
    why: [
      "Walk back and forth on a flat floor while a friend graphs where you are. The line on the graph goes up and down, even though the floor was flat the whole time.",
      "Going up on the paper only means a bigger number on the vertical axis. If that axis shows position, up means farther from the start, and if it shows speed, up means faster. The road itself isn't on the paper at all.",
    ],
    fix: "Read the labels on both axes first. Then pick one point on the line and say what it tells you: at this time, it was this far away, or going this fast.",
    always: "Read both axes before you look at the line.",
  },
  {
    id: "place-for-speed", habit: "change", name: "Mixed up how much and how fast it changes",
    thinking: "Where something is, how fast it's moving and how quickly that changes all describe the same motion, so they're easy to swap. It's the same with a tank: how much is in it, and how fast it's filling. You found one of these, but the question was about another.",
    why: [
      "A truck is parked at kilometer 300 of a highway while a sports car races past kilometer 5. The truck has the bigger position, but its speed is zero. So how far something has gotten tells you nothing about how fast it's going now.",
      "The units help you keep them apart: position is in meters, speed in meters per second. On a position graph, the speed isn't the height of the line but its steepness.",
    ],
    fix: "Ask which one the question wants: how much there is, or how quickly that's changing. A rate of change is always a difference divided by a time.",
    always: "Meters tell you where. Meters per second tell you how fast.",
  },
  {
    id: "average-for-now", habit: "change", name: "Used the average for this moment",
    thinking: "Speed is distance divided by time, so you divided the total by the total time. That does give you a real rate, but it's the average for the whole stretch, not the rate at one moment.",
    why: [
      "Say you drive through town for an hour and cover 20 km. Your average is 20 km/h, but you were doing 0 at the red lights and 50 on the open road. The average doesn't tell you about any of those moments.",
      "If something starts from rest and speeds up evenly, its average is only half of its final speed. A stone that has been falling for 3 seconds has averaged 14.7 m/s, but by then it's going 29.4 m/s.",
    ],
    fix: "To get the speed at one moment, look at a very short time around it. If you have a formula, use the rule for its rate of change.",
    always: "Total distance over total time is the average, not the speed right now.",
  },
  {
    id: "velocity-for-change", habit: "change", name: "Mixed up velocity and its change",
    thinking: "In everyday talk, accelerating means stepping on the gas. So it seems that something at rest can't be accelerating, that something fast must be accelerating a lot, and that braking is something else entirely.",
    why: [
      "Think of a ball a tenth of a second before it reaches the top. It's still rising at about 1 m/s, and a tenth of a second after the top it's falling at about 1 m/s. So its velocity was changing the whole time. If the acceleration became zero at the top and stayed zero, the ball would just hang there.",
      "Now the other way around. In an airplane cruising at 900 km/h you can calmly pour a cup of tea, because the velocity is huge but it isn't changing.",
    ],
    fix: "Don't ask how big the velocity is. Ask what it was a moment before and what it is a moment after, because acceleration is about the difference.",
    always: "Compare a moment before with a moment after.",
  },
  {
    id: "lost-sign", habit: "direction", name: "Lost or misplaced a minus sign",
    thinking: "Something here points backward, shrinks or has to be subtracted. The problem gives you plain numbers, so it's easy to drop the minus sign or put it in the wrong place.",
    why: [
      "A car braking from 20 m/s is still moving forward, but its velocity is changing in the backward direction. So the motion and its change can point opposite ways, and each one needs its own sign.",
      "A ball comes in at 10 m/s and bounces back at 10 m/s. Without signs it looks as if nothing changed. But it lost all 10 and then gained 10 the other way, so its velocity changed by 20 m/s.",
    ],
    fix: "Decide which way is plus and write it down. Then give every velocity, acceleration and change its sign before you start calculating.",
    always: "Choose which way is plus, then put a sign on everything.",
  },
  {
    id: "still-pushed", habit: "everyday", name: "Thought the push was still in it",
    thinking: "It's moving that way, so it feels as if something must be pushing it that way. When you throw a ball, it's natural to think some of your push is still in it.",
    why: [
      "Throw a ball straight up and watch it. It starts slowing down the moment it leaves your hand. If something were still pushing it upward, it would speed up instead.",
      "The ball keeps its motion, and motion doesn't need a push to continue. The only thing changing it in the air is gravity, which points down on the way up, at the top and on the way down.",
    ],
    fix: "Ask how the velocity is changing, not where the object is headed. Slowing down on the way up and speeding up on the way down are both a change downward.",
    always: "Acceleration shows how the motion is changing, not where it's going.",
  },
  {
    id: "power-halfway", habit: "part", name: "Used only part of the power rule",
    thinking: "You knew the rule for powers. But it has more than one step, and every piece of the formula needs its own turn. Somewhere along the way one step got skipped or went to the wrong piece.",
    why: [
      "Test the rule where you already know the answer. If s = 5 t, the speed is always 5. If s = 5 t + 7 it's still 5, because a head start of 7 m doesn't make you any faster. So the 7 disappears, and the 5 stays without its t.",
      "Or try t³ at t = 10, where it's 1,000. A thousandth of a second later it's 1,000.3, so it's growing at a rate of 300. That's 3 × 10², with the power brought down and also lowered by one. With 3 × 10³ you'd be ten times too high.",
    ],
    fix: "Take one piece at a time. Bring the power down in front, lower it by one, and keep the number that was already there. A number standing alone gives nothing.",
    always: "Bring the power down, lower it by one, and do it for every piece.",
  },
  {
    id: "multiply-changes", habit: "adding", name: "Multiplied changes instead of adding them",
    thinking: "The quantities are multiplied together, so it seems natural to multiply their changes or their percentages too.",
    why: [
      "Take a garden that's 10 by 20 meters and make each side 1 meter longer. You gain a strip of 20, a strip of 10, and one square meter in the corner. Nearly all of those 31 square meters come from adding the two strips. Multiplying the changes gives you only the corner.",
      "Percentages work the same way. If both sides grow by 1%, each one adds a strip worth 1% of the garden, so the area grows by 2%, not by 1 × 1.",
    ],
    fix: "Let one factor change while the others stay put. Do that for each factor in turn, and add up the results.",
    always: "Each factor adds its own strip, so add the strips.",
  },
  {
    id: "in-step", habit: "scaling", name: "Assumed they change in step",
    thinking: "Twice as much of one thing, twice as much of the other. Prices and recipes work that way, and so does a lot of everyday life, so it's the first thing that comes to mind.",
    why: [
      "Make a square twice as wide and twice as tall. Now four of the old squares fit inside it, not two, because two things doubled at once.",
      "Braking from twice the speed works the same way. It takes twice as long to stop, and the average speed during that time is also twice as high. Double both and the distance is four times as long.",
    ],
    fix: "Count how many times the changing quantity appears as a factor. If it's there once, the two change in step. If it's there twice, you get the square, and a small percentage counts double.",
    always: "Ask how many times it appears, because every time counts.",
  },
  {
    id: "full-speed-all-the-way", habit: "change", name: "Used the top speed the whole time",
    thinking: "Distance is speed times time, and the highest speed is the number that stands out. So you used it for more of the time than it really lasted.",
    why: [
      "A train that starts from rest and reaches 20 m/s after a minute was going slower than that for the whole minute. It can't have gone as far as a train that was doing 20 m/s from the beginning.",
      "Draw the speed against time. The real distance is the triangle under the slanted line. If you use the final speed for the whole time, you get the full rectangle, which is twice as big.",
    ],
    fix: "Ask whether the speed stays the same. If it changes evenly, use the average, which is halfway between the first speed and the last.",
    always: "If the speed changes evenly, use the average of first and last.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only part of it",
    thinking: "Several things matter here, such as a start and a gain, two stretches, two directions, or a speed and which way it points. You took care of some of them, but not all.",
    why: [
      "A car that's already doing 10 m/s speeds up by 5 m/s. Now it's going 15, not 5, because the speed it had before is still there.",
      "A trip with three parts is as long as all three together. And a ball that flies sideways while it falls is doing both at once, so if you leave one out, you're describing a different motion.",
    ],
    fix: "Before you calculate, count the parts and give each one its own line. Then put them together.",
    always: "Count the parts first, and make sure you use them all.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is correct, and you do need it. After all that work, a number from the middle can easily feel like the final answer.",
    why: [
      "Say the number with its unit. If you get 4 seconds, that's how long the car brakes. When the question asks how far it goes, 4 seconds can't be the answer, because it isn't a distance.",
      "The square of a speed isn't a speed either. If you get 625, you still have to take the square root to find 25 m/s. Nothing on the road does 625 m/s.",
    ],
    fix: "Say what your number is, with its unit, and compare that with what the question asks for.",
    always: "Name your number and its unit. Is that what they asked for?",
  },
  {
    id: "arrows-as-numbers", habit: "adding", name: "Added two directions like plain numbers",
    thinking: "You had two speeds or two distances, so you added them the way you'd add two prices. That even works when both point the same way.",
    why: [
      "Walk 3 steps forward and then 4 steps to the side. You've walked 7 steps, but you're only 5 steps from where you started. You can try it on a tiled floor.",
      "Speeds work the same way. When they're at right angles, neither one points fully along the other, so the total is bigger than each of them but smaller than their sum.",
    ],
    fix: "Draw both as arrows, one starting where the other ends. If they're at right angles, square them, add, and take the square root.",
    always: "At right angles: square, add, take the square root.",
  },
  {
    id: "sideways-holds-up", habit: "direction", name: "Mixed the sideways motion with the fall",
    thinking: "A ball thrown hard seems to stay in the air longer, and a longer path seems to need more time. So it's natural to think that the sideways motion and the fall affect each other.",
    why: [
      "Put two coins at the edge of a table. Flick one off sideways and nudge the other over the edge at the same moment. You'll hear a single click, because they land together.",
      "Gravity pulls straight down, so it changes only the up-and-down motion. And moving sideways can't hold anything up or push it down.",
    ],
    fix: "Make two lists, one for sideways and one for up and down. The only thing they share is the time.",
    always: "Sideways and down are two separate motions that share only the time.",
  },
  {
    id: "upside-down", habit: "sums", name: "Divided the wrong way around",
    thinking: "You had the right numbers, but one of them ended up on the wrong side. You divided the other way around, or multiplied where you needed to divide.",
    why: [
      "Try an easy case. If you run 100 m in 10 s, you're doing 10 m/s, because you cover 10 meters in each second. The other way around you'd get 10 / 100 = 0.1, which is closer to a snail.",
      "The units can tell you too. Meters per second means meters divided by seconds, so if you end up with seconds per meter, your fraction is upside down.",
    ],
    fix: "Say the unit of the answer in words, like “meters per second”, and then divide in that order.",
    always: "The unit tells you what to divide by what.",
  },
  {
    id: "mixed-units", habit: "units", name: "Mixed two kinds of units",
    thinking: "Your method is fine, but a unit slipped by. Maybe km/h got mixed with meters and seconds, or you gave meters when the question wanted centimeters.",
    why: [
      "72 km/h looks bigger than 20 m/s, but they're the same speed. If you use 72 where the formula needs 20, the speed is 3.6 times too big, and its square is 13 times too big.",
      "A kilometer is 1,000 m and an hour is 3,600 s, so to turn km/h into m/s you divide by 3.6.",
    ],
    fix: "Before you start, write everything in meters and seconds. If the question wants another unit, convert at the end.",
    always: "Divide km/h by 3.6 to get m/s, and do it first.",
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
  id: "read-motion", name: "Reading motion from a graph or from dots", concept: true,
  spot: "You're given a graph, a table or a row of dots, and you're asked what the object was doing.",
  teach: [
    "Walk along a wall with a piece of chalk while a friend calls out every second, and make a dot at each call. If you stroll, the dots are evenly spaced. If you run, they're far apart, and if you stand still, they all land on the same spot. So the gap between two dots is how far you went in one second, and that's your speed.",
    "Now turn this into a graph, with time going to the right and your distance along the wall going up. If you stand still, the line is level, because time goes by but your position stays the same. Strolling gives you a slanted line, and running a steeper one. When you walk back, the line comes down, even though the wall was level the whole time. So the graph isn't a picture of your path.",
    "You can put a number on the steepness. If the line goes from 3 m at 2 seconds to 15 m at 5 seconds, it climbs 12 m in 3 s, so you were going 4 m/s.",
    "A graph of speed is different. There a horizontal line means a steady speed, and you're standing still only when the line is at zero. That's why you should always check the axes first.",
  ],
  see: {
    demo: { module: "motion", params: { velocity: 8, acceleration: -2, time: 8 }, sliders: ["velocity", "acceleration", "time"] },
    guess: "This cart starts at 8 m/s and loses 2 m/s every second. Before you run it, take a guess: what will the gaps between the dots do, where will it turn around, and where will it be after 8 seconds?",
    saw: "The gaps shrink from 7 m in the first second to 1 m in the fourth. At 4 seconds the cart stops for an instant, 16 m from the start. Then it goes backward with growing gaps, and after 8 seconds it's back where it began. A graph of its position would look like an arch, even though the track is straight and level.",
  },
  plan: [
    "Check the axes: does up mean position or speed?",
    "If you have dots, look at the gaps. Each gap is the distance covered in the same amount of time.",
    "On a position graph, the steepness is the speed: the change in position divided by the time it took.",
    "If the line climbs, the object is moving away from the start, and if it falls, it's coming back. A steeper line means a higher speed.",
  ],
  say: {
    ask: "A friend looks at a position graph that goes up, stays level for a while and then comes down. \"So it drove over a hill,\" your friend says. What would you answer?",
    points: ["Up on this graph means farther from the start, not higher", "Going up: it's moving away", "Level: it's standing still while time goes by", "Going down: it's coming back"],
    model: "The graph doesn't show the road. Its height tells you how far the object is from the start. So first it moved away, then it stood still for a while, because time went by and its position didn't change, and after that it came back. All of this could have happened on a perfectly flat road. If you want to know how fast it was going, look at how steep the line is.",
  },
  step: "Read the ride",
  before: { lesson: "time-and-distance", what: "a ball rolling down a ramp, with its position marked at equal time intervals" },
  make: (r, level): Made | null => {
    if (level === 1 && r.chance(0.35)) {
      const t1 = r.int(1, 6), dt = r.pick([2, 3, 4, 5, 6, 8]), v = r.pick([1.5, 2, 2.5, 3, 4, 5, 6]), x1 = r.int(1, 12), t2 = t1 + dt, x2 = x1 + v * dt, who = lower(r.pick(MOVERS));
      return {
        question: `On a graph of position against time, the line for ${who} is straight. It goes through ${num(x1)} m at ${secs(t1)} and ${num(x2)} m at ${secs(t2)}. How fast is ${who.replace(/^an? /, "the ")} moving?`,
        right: { value: v, why: `It covers ${num(x2)} − ${num(x1)} = ${num(x2 - x1)} m in ${t2} − ${t1} = ${dt} s, and ${num(x2 - x1)} / ${dt} = ${num(v)} m/s.` },
        wrong: [
          { value: x2 / t2, why: `You divided the last position by the last time. That also counts the ${num(x1)} m and the ${secs(t1)} from before the first point.`, mistake: "average-for-now", work: [`${num(x2)} / ${t2} = ${num(x2 / t2)} m/s`] },
          { value: x2 - x1, why: `${num(x2 - x1)} m is how far it went. That took ${dt} seconds, so you still need to divide.`, mistake: "stopped-early", work: [`${num(x2)} − ${num(x1)} = ${num(x2 - x1)}`] },
          { value: dt / (x2 - x1), why: "You divided the time by the distance. Speed is how many meters it covers in each second.", mistake: "upside-down", work: [`${dt} / ${num(x2 - x1)} = ${num(dt / (x2 - x1))}`] },
        ],
        typed: { unit: "m/s", hint: "How far does it go between the two points, and how long does that take?" },
        solution: [`Between the two points it goes from ${num(x1)} m to ${num(x2)} m, so it covers ${num(x2 - x1)} m.`, `That takes ${t2} − ${t1} = ${dt} seconds.`, `Speed is distance divided by time: ${num(x2 - x1)} / ${dt} = ${num(v)} m/s. That's how steep the line is.`],
        sense: `Check it backward: at ${num(v)} m every second, it covers ${num(v * dt)} m in ${dt} seconds.`,
        proof: () => slope((t) => x1 + ((x2 - x1) * (t - t1)) / (t2 - t1), t1 + dt / 3),
      };
    }
    if (level === 2 && r.chance(0.3)) {
      const step = r.pick([10, 20, 30]), a = r.int(4, 12) * 10, b = r.int(3, 14) * 10, table = [0, a, 2 * a, 2 * a, 2 * a + b], times = table.map((_, i) => i * step), ask = r.pick([1, 3]), v = (table[ask + 1] - table[ask]) / step, who = lower(r.pick(["A bus", "A tram", "A garbage truck", "A taxi"]));
      return {
        question: `Someone writes down how far ${who} has gone. At ${times.map((t) => num(t)).join(", ")} seconds it's at ${table.map((x) => num(x)).join(", ")} meters. What was its average speed between ${times[ask]} and ${times[ask + 1]} seconds?`,
        right: { value: v, why: `In these ${step} seconds it went from ${num(table[ask])} to ${num(table[ask + 1])} m, so its average speed was ${num(table[ask + 1] - table[ask])} / ${step} = ${num(v)} m/s.` },
        wrong: [
          { value: table[ask + 1] / times[ask + 1], why: "That's the average since the very beginning. The question asks only about this one part of the trip.", mistake: "average-for-now", work: [`${num(table[ask + 1])} / ${times[ask + 1]} = ${num(table[ask + 1] / times[ask + 1])} m/s`] },
          { value: table[ask + 1] / step, why: "You used the position instead of the change in position. Some of those meters were covered earlier.", mistake: "place-for-speed", work: [`${num(table[ask + 1])} / ${step} = ${num(table[ask + 1] / step)} m/s`] },
          { value: table[ask + 1] - table[ask], why: `That's how many meters it went. It took ${step} seconds, so you still need to divide.`, mistake: "stopped-early", work: [`${num(table[ask + 1])} − ${num(table[ask])} = ${num(table[ask + 1] - table[ask])}`] },
        ],
        typed: { unit: "m/s", hint: "Find where it was at the start and at the end of this part. You only need the difference." },
        solution: [`At ${times[ask]} s it's at ${num(table[ask])} m, and at ${times[ask + 1]} s it's at ${num(table[ask + 1])} m.`, `So it covered ${num(table[ask + 1])} − ${num(table[ask])} = ${num(table[ask + 1] - table[ask])} m, and that took ${step} s.`, `${num(table[ask + 1] - table[ask])} / ${step} = ${num(v)} m/s.`],
        sense: `Between ${times[2]} and ${times[3]} seconds the position doesn't change, so it was standing still.`,
        proof: () => { let sum = 0; for (let i = 0; i < 500; i++) sum += (table[ask + 1] - table[ask]) / 500; return sum / (times[ask + 1] - times[ask]); },
      };
    }
    if (level === 3 && r.chance(0.55)) {
      const [slow, fast, u, v, d] = r.pick([["a walker", "A cyclist", [1.2, 1.5, 2], [5, 6, 7, 8], [100, 150, 200, 300]], ["a truck", "A car", [15, 20], [25, 30, 35], [100, 200, 300, 400]], ["a tortoise", "A hare", [0.1, 0.2], [5, 8, 10], [50, 100, 200]], ["a swimmer", "A rowboat", [1, 1.5], [3, 4, 5], [40, 60, 90]], ["a jogger", "A dog", [2.5, 3], [8, 10, 12], [60, 80, 120]]] as const), a = r.pick(u), b = r.pick(v), gap = r.pick(d), t = gap / (b - a), where = r.chance(0.4), answer = where ? b * t : t, unit = where ? "m" : "s", T = mid(t, (q) => b * q);
      const the = (x: string) => lower(x).replace(/^an? /, "the ");
      return {
        question: `${capital(slow)} is moving at ${num(a)} m/s. ${fast} follows at ${num(b)} m/s, ${num(gap)} m behind. ${where ? `How many meters does ${the(fast)} have to go to catch up?` : `After how many seconds does ${the(fast)} catch up?`}`,
        right: { value: answer, why: `The gap shrinks by ${num(b)} − ${num(a)} = ${num(b - a)} m every second, so it's gone after ${num(gap)} / ${num(b - a)} = ${T} s.${where ? ` In that time ${the(fast)} goes ${num(b)} × ${T} = ${num(b * t)} m.` : ""}` },
        wrong: where ? [
          { value: gap, why: `After ${num(gap)} m ${the(fast)} is only where ${the(slow)} was at the beginning, and ${the(slow)} has moved on since then.`, mistake: "one-part-only", work: [`${num(gap)} m behind, so ${num(gap)} m to go`] },
          { value: t, why: `${num(t)} is the time in seconds. The question asks how far ${the(fast)} goes in that time.`, mistake: "stopped-early", work: [`${num(gap)} / ${num(b - a)} = ${num(t)}`] },
          { value: (b * gap) / (a + b), why: "You added the two speeds. That works when they're coming toward each other, but here they're both moving the same way.", mistake: "lost-sign", work: [`${num(gap)} / ${num(a + b)} = ${num(gap / (a + b))} s`, `${num(b)} × ${mid(gap / (a + b), (q) => b * q)} = ${num((b * gap) / (a + b))} m`] },
        ] : [
          { value: gap / b, why: `By then ${the(fast)} is only where ${the(slow)} was at the beginning, and ${the(slow)} has moved on since then.`, mistake: "one-part-only", work: [`${num(gap)} / ${num(b)} = ${num(gap / b)} s`] },
          { value: gap / (a + b), why: "You added the two speeds. That works when they're coming toward each other, but here they're both moving the same way.", mistake: "lost-sign", work: [`${num(gap)} / ${num(a + b)} = ${num(gap / (a + b))} s`] },
          { value: (b * gap) / (b - a), why: `That's how far ${the(fast)} goes. The question asks how long it takes.`, mistake: "stopped-early", work: [`${num(b)} × ${T} = ${num(b * t)} m`] },
        ],
        typed: { unit, hint: "By how many meters does the gap between them shrink every second?" },
        solution: [`Watch the gap. Every second ${the(fast)} covers ${num(b)} m and ${the(slow)} covers ${num(a)} m, so the gap shrinks by ${num(b - a)} m.`, `It starts out at ${num(gap)} m, so it's gone after ${num(gap)} / ${num(b - a)} = ${T} seconds.`, where ? `In that time ${the(fast)} goes ${num(b)} × ${T} = ${num(b * t)} m.` : "On a position graph, that's where the steeper line meets the other one."],
        sense: `Zeno would chop this into endlessly many stages, but together they take only ${num(t)} seconds.`,
        // Zeno's way: stage after stage, until the rest is nothing.
        proof: () => { let left = gap as number, time = 0; for (let i = 0; i < 400 && left > 1e-12; i++) { const stage = left / b; time += stage; left = a * stage; } return where ? b * time : time; },
      };
    }
    return graphCases(r, level);
  },
};

const LINES = [
  ["stays level", "It was standing still", "Time went by, but the position didn't change."],
  ["climbs in a straight line", "It moved away from the start at a steady speed", "The position grew by the same amount every second."],
  ["comes down in a straight line", "It came back toward the start at a steady speed", "The position shrank by the same amount every second."],
  ["climbs and gets steeper and steeper", "It moved away and got faster and faster", "Each second the position grew by more than it did the second before."],
  ["climbs and gets flatter and flatter", "It moved away and got slower and slower", "Each second the position grew by less than it did the second before."],
] as const;
const GAPS = [["get bigger and bigger", "It's speeding up", "It covers more ground each time."], ["get smaller and smaller", "It's slowing down", "It covers less ground each time."], ["are all equal", "It's moving at a steady speed", "It covers the same distance each time."]] as const;

const graphCases = fromCases({
  1: [
    (r) => {
      const at = r.int(0, 4), [line, right, why] = LINES[at], other = LINES[[1, 0, 4, 1, 3][at]], who = r.pick(MOVERS), picture = ["It was moving along level ground", "It went up a hill", "It went down a hill", "It went up a mountain that got steeper", "It was getting close to the top of a hill"][at];
      return {
        question: `${who} moves along a straight track. On a graph of its position against time, part of the line ${line}. What was it doing during that time?`,
        right: [right, why],
        wrong: [[picture, "Going up on this graph means getting farther from the start, not higher. The track could be flat the whole way.", "graph-is-a-picture"], [other[1], `Then the line would look different: it ${other[0]}. The steepness shows how fast it's going, and up or down shows which way.`, "place-for-speed"]],
        solution: ["The vertical axis shows position, so the height of the line tells you how far it is from the start.", `This part of the line ${line}.`, `${why} So ${lower(right)}.`],
        sense: "Run your finger along the line at a steady pace and say where the object is as you go.",
        because: `Make up a position for each second, like ${["40, 40, 40", "10, 20, 30", "30, 20, 10", "1, 4, 9", "10, 16, 19"][at]} meters. The differences between them tell you the same thing.`,
      };
    },
    (r) => {
      const at = r.int(0, 2), [gaps, right, why] = GAPS[at], [thing, mark] = r.pick([["A car leaks oil and leaves a drop on the road every second", "drops"], ["A camera catches a rolling ball every tenth of a second, all in one picture", "images of the ball"], ["A cart prints a dot on a strip of paper every second", "dots"], ["A horse is filmed, and its position is marked in every tenth frame", "marks"]] as const);
      return {
        question: `${thing}. The gaps between the ${mark} ${gaps}. What does that tell you?`,
        right: [right, why],
        wrong: at === 0 ? [["It's slowing down", `The ${mark} are more spread out, but the time between them is always the same. Covering more distance in the same time means it's faster.`, "graph-is-a-picture"], ["It's moving at a steady speed", "Then all the gaps would be equal, because the time between them is.", "place-for-speed"]] : at === 1 ? [["It's speeding up", `Close together may look quick, but the time between the ${mark} is always the same. Covering less distance in the same time means it's slower.`, "graph-is-a-picture"], ["It's moving backward", "It's still moving forward, just less each time. It's the change in its velocity that points backward.", "lost-sign"]] : [["It's standing still", `Then all the ${mark} would be in the same spot.`, "place-for-speed"], ["It's speeding up, because it keeps getting farther away", "It does keep getting farther away, but by the same amount each time, and that's a steady speed.", "place-for-speed"]],
        solution: [`The time between any two ${mark} is always the same.`, "So the size of each gap shows how much distance was covered in that time, and that tells you the speed.", `The gaps ${gaps}. ${why}`],
        sense: "Trackers read footprints the same way. If the prints are far apart, the animal was running.",
        because: `Say the gaps were ${["1, 2, 3, 4", "4, 3, 2, 1", "2, 2, 2, 2"][at]} m and each one took a second. Then those numbers would be the speeds in m/s.`,
      };
    },
  ],
  2: [
    (r) => {
      const [a, b] = r.some(PEOPLE, 2), kind = r.int(0, 2), who = kind === 2 ? "Neither. They're at the same place at that moment" : `${a} is faster`;
      return {
        question: `The walks of ${a} and ${b} are drawn on one graph of position against time. ${kind === 0 ? `At 20 seconds ${b}'s line is higher, but ${a}'s line is steeper.` : kind === 1 ? `At 20 seconds the two lines cross, and ${a}'s line is steeper.` : "At 20 seconds the two lines cross."} ${kind === 2 ? "What does the crossing tell you?" : "Who is faster at that moment?"}`,
        right: kind === 2 ? ["They're at the same place at that moment", "Equal height on this graph means equal position. To see how fast each of them is, you'd look at the steepness."] : [who, "The steepness of a position graph is the speed. The height only tells you where someone is."],
        wrong: kind === 0 ? [[`${b} is faster`, `${b} is farther from the start, but that doesn't tell you anything about speed.`, "place-for-speed"], ["They're equally fast", "Then the two lines would be equally steep.", "place-for-speed"]] : kind === 1 ? [["They're equally fast, because the lines meet", "Where the lines meet, they're at the same place. Their speeds are the steepness of the lines, and those are different.", "place-for-speed"], [`${b} is faster`, `A flatter line covers less distance in the same time, so ${b} is actually slower.`, "graph-is-a-picture"]] : [["They have the same speed at that moment", "Equal speeds would show up as equally steep lines, not as a crossing.", "place-for-speed"], ["Their paths on the ground cross there", "The lines aren't paths. They could be walking along the same street, with one passing the other.", "graph-is-a-picture"]],
        solution: ["On this graph, height means position and steepness means speed.", kind === 0 ? `${b}'s line is higher, so ${b} is farther along.` : "The lines meet, so they're both at the same place at that time.", kind === 2 ? "To see whether they're equally fast, you'd have to compare how steep the lines are." : `${a}'s line is steeper, so ${a} covers more distance each second.`],
        sense: "A truck far ahead of you on the highway can still be going slower than you are.",
        because: kind === 2 ? "Read both positions off the graph at 20 seconds and you get the same number twice. That's all a crossing tells you." : "Look one second later. The steeper line has climbed more, so that person covered more ground in that second.",
      };
    },
    (r) => {
      const [what, right, why] = r.pick([["stays level, well above zero", "It moved at a steady speed", "Up means faster on this graph, and a horizontal line means that the speed didn't change."], ["runs along the zero line", "It stood still", "The speed was zero the whole time."], ["comes down in a straight line, but stays above zero", "It moved forward and got slower", "The speed got smaller but never reached zero."]] as const), who = r.pick(MOVERS), still = right === "It stood still";
      return {
        question: `A graph shows the speed of ${lower(who)} against time, not its position. Part of the line ${what}. What was it doing?`,
        right: [right, why],
        wrong: [right.startsWith("It moved forward") ? ["It came back toward the start", "On a position graph that would be right. But this line shows the speed, and as long as that's above zero, it's still moving forward.", "place-for-speed"] : still ? ["It moved at a steady speed", "The line is level, so the speed is steady, but its steady value is zero.", "place-for-speed"] : ["It stood still", "On a position graph that would be right. But this line shows the speed, and the speed isn't zero.", "place-for-speed"], [right.startsWith("It moved forward") ? "It rolled down a slope" : "It moved along level ground", "The line doesn't show the road or how high it is. It shows how fast the object was going.", "graph-is-a-picture"]],
        solution: ["Check the axis: up means faster here, and the line at the bottom means a speed of zero.", `This part of the line ${what}.`, `${why} So ${lower(right)}.`],
        sense: "The same line means different things on different axes, so always check the axes first.",
        because: "Imagine reading a speedometer out loud every few seconds. The numbers you'd call out are the heights of this line.",
      };
    },
  ],
  3: [
    (r) => {
      const hill = r.chance(0.5), [who, slope1] = hill ? r.pick([["A cyclist coasts over a hill without pedaling", "hill"], ["A car coasts over a hill with its engine off", "hill"], ["A roller coaster car goes over a hump with no motor", "hump"]] as const) : r.pick([["A skateboarder rolls through a dip without pushing", "dip"], ["A ball rolls down into a hollow and up the other side", "hollow"], ["A sled glides through a valley", "valley"]] as const);
      return {
        question: `${who}. What does the graph of speed against time look like?`,
        right: hill ? ["It goes down first and then back up", "The speed drops going uphill and grows going downhill."] : ["It goes up first and then back down", "The speed grows on the way down and drops on the way up."],
        wrong: [hill ? ["It goes up first and then down, just like the road", `That's the shape of the ${slope1}. This graph shows speed, and the speed drops on the way up.`, "graph-is-a-picture"] : ["It goes down first and then up, just like the ground", `That's the shape of the ${slope1}. This graph shows speed, and the speed grows on the way down.`, "graph-is-a-picture"], ["It's a horizontal line", "That would mean a steady speed, but the slope keeps changing the speed.", "place-for-speed"]],
        solution: ["The vertical axis shows the speed, not the height of the ground.", hill ? "The speed drops on the way up, so the line comes down. At the very top it's slowest." : "The speed grows on the way down, so the line climbs. It's highest at the lowest point.", hill ? "On the other side the speed grows again, and the line climbs." : "Going up the other side, the speed drops again, and the line comes down."],
        sense: "The speed graph looks a bit like the ground turned upside down, because height is gained by giving up speed.",
        because: "Energy gives the same answer. Higher up, more of the energy is energy of height, so less is left for the motion.",
      };
    },
    (r) => {
      const [thing, forth, back] = r.pick([["a cart on a track", "to the right", "to the left"], ["an elevator", "upward", "downward"], ["a train", "northward", "southward"], ["the print head of a printer", "to the right", "to the left"]] as const), closer = r.chance(0.5);
      return {
        question: `A graph shows the velocity of ${thing}, where plus means ${forth}. For ten seconds the line ${closer ? "is below zero and climbs toward zero in a straight line" : "stays level at a value below zero"}. What was it doing?`,
        right: closer ? [`It moved ${back} and slowed down`, `Below zero means ${back}, and getting closer to zero means slowing down.`] : [`It moved ${back} at a steady speed`, `Below zero means ${back}, and a horizontal line means that the velocity didn't change.`],
        wrong: [closer ? [`It moved ${forth} and sped up`, `The line climbs, but it's still below zero. So it's moving ${back}, just more and more slowly.`, "lost-sign"] : [`It got slower and slower`, "A velocity below zero doesn't mean slowing down. The minus only gives the direction, and the horizontal line says that nothing changed.", "lost-sign"], [closer ? "It climbed up a slope" : `It stood still, ${forth === "upward" ? "low down" : "behind the start"}`, "The line doesn't show a slope or a place. It shows the velocity, and the velocity wasn't zero.", closer ? "graph-is-a-picture" : "place-for-speed"]],
        solution: [`Plus is ${forth}, so a velocity below zero means it's moving ${back}.`, closer ? "The line climbs toward zero, so the velocity goes from, say, −6 to −1 m/s." : "The line is level, so the velocity is the same at every moment.", closer ? `So it's still moving ${back}, but more and more slowly.` : `So it moves ${back} at a steady speed.`],
        sense: closer ? "The acceleration is above zero here, and still it slows down. Plus and minus tell you directions, not faster and slower." : "A minus sign in front of a velocity just tells you the direction, like left or down.",
        because: `Work out where it is, second by second. It keeps moving ${back}, ${closer ? "but by smaller and smaller steps" : "and by the same amount each time"}.`,
      };
    },
  ],
});

/** What starts from rest and speeds up evenly: how it is told, and c in s = c t². */
const EVENLY = [["A stone falls from a cliff on Earth", 4.9, "fallen"], ["A stone falls from a cliff on Mars", 1.86, "fallen"], ["A hammer falls on the Moon", 0.81, "fallen"], ["A ball rolls down a long ramp", 0.3, "rolled"], ["A sled glides down a slope", 1.2, "gone"], ["A train starts from rest", 0.4, "gone"], ["A sports car starts from rest", 2.5, "gone"], ["A ball rolls down a gentle ramp", 0.2, "rolled"], ["A soapbox car rolls down a hill", 0.6, "gone"], ["A bobsled starts from rest", 1.5, "gone"], ["A drone climbs straight up", 0.8, "climbed"]] as const;

const rightNow: Idea = {
  id: "right-now", name: "The speed at one moment",
  spot: "A formula or a rule tells you how far something has gone by a certain time, and you're asked how fast it's going at one moment.",
  teach: [
    "How do the police know your speed at one spot on the road? They can paint two lines 5 meters apart and time you. If you take 0.25 seconds to get from one to the other, you were doing 20 m/s, and nobody had to wait an hour. The closer the lines are, the less your speed can change between them, and the better the answer fits that spot.",
    "You can do the same with a formula. Say something goes 5 t² meters in t seconds. How fast is it going at 3 seconds? At 3 s it's at 45 m and at 4 s it's at 80 m, which gives 35 m/s. At 3.1 s it's at 48.05 m, and 3.05 / 0.1 = 30.5 m/s. At 3.01 s it's at 45.3005 m, and that gives 30.05 m/s. You can see where this is heading: to 30, which is 2 × 5 × 3.",
    "Look at how much was left over above 30: first 5, then 0.5, then 0.05. It's always 5 times the short time, so you can make it as small as you like. That's all we mean by \"at this moment\". The short time never has to be zero.",
    "If you divide 45 m by 3 seconds, you get 15 m/s, but that answers a different question. It's the average since the start, and because this thing started from rest and sped up evenly, the average is only half of its speed now.",
  ],
  see: {
    demo: { plot: "chord" },
    guess: "The line goes through the stone's position at 2 seconds and its position a little later. Set that extra time to 2 seconds, so that it reaches to 4 seconds, and read off what the division gives. The stone keeps speeding up, so at which moment is it really going at this speed?",
    saw: "You get 29.4 m/s, and that's 9.8 × 3, so the stone has this speed at 3 seconds, exactly in the middle. With an extra time of 1 second you get 24.5, which is 9.8 × 2.5, the middle again. When something speeds up evenly, its average speed over a stretch of time is the speed it has halfway through that time.",
  },
  plan: [
    "Do they want the speed at one moment, or the average over a stretch of time?",
    "For an average, divide the distance covered in that stretch by the time it took.",
    "For one moment, take a very short stretch, or use the rule: if s = c t², then v = 2 c t.",
    "Put in the time. Then check: with s = c t², the speed now is twice the average so far.",
  ],
  say: {
    ask: "Your speedometer says 80 km/h, but you've only been driving for five minutes. What does the 80 mean if you haven't gone 80 kilometers?",
    points: ["It isn't a distance you've covered", "Take a very short time and the short distance you cover in it", "Divide the distance by the time", "As the time gets shorter, the result settles on one number"],
    model: "The 80 isn't a distance I've covered, it's a rate. Take a very short moment, say a hundredth of a second, and the bit of road I cover in it, about 22 centimeters. Divide the distance by the time and convert to kilometers per hour. The shorter I make the moment, the less my speed can change during it, so the result settles on one number. That number is my speed right now.",
  },
  step: "How fast, right now?",
  make: (r, level): Made | null => {
    const [story, c, done] = r.pick(EVENLY), [what] = story.split(/ (?=falls|rolls|glides|sets|starts|climbs)/), it = lower(what).replace(/^an? /, "the ");
    if (level === 1) {
      const t = r.pick([2, 3, 4, 5, 6, 8, 10]), v = 2 * c * t, s = c * t * t;
      if (s > (c > 4 ? 200 : 300) || (done === "rolled" && s > 40)) return null;
      return {
        question: `${story}. After t seconds it has ${done} ${num(c)} t² meters. How fast is it going after ${t} seconds?`,
        right: { value: v, why: `If s = ${num(c)} t², then v = 2 × ${num(c)} × t, and at ${t} s that's ${num(v)} m/s.` },
        wrong: [
          { value: s / t, why: `You divided the total distance by the total time. That's the average since the start, and by now ${it} is going faster than that.`, mistake: "average-for-now", work: [`${num(c)} × ${t}² = ${num(s)} m`, `${num(s)} / ${t} = ${num(s / t)} m/s`] },
          { value: s, why: `${num(s)} is how many meters it has ${done}. The question asks how fast it's going.`, mistake: "place-for-speed", work: [`${num(c)} × ${t}² = ${num(s)}`] },
          { value: 2 * c, why: `${num(2 * c)} m/s is what it gains every second. After ${t} seconds it has gained that ${t} times.`, mistake: "stopped-early", work: [`2 × ${num(c)} = ${num(2 * c)}`] },
        ],
        typed: { unit: "m/s", hint: "The speed is how fast the distance is growing. How do you get that from c t²?" },
        solution: [`The distance is s = ${num(c)} t². In a short extra time Δt it grows by 2 × ${num(c)} × t × Δt, plus a piece with (Δt)² that fades away.`, `Divide by Δt: v = 2 × ${num(c)} × t = ${num(2 * c)} t.`, `At t = ${t}: ${num(2 * c)} × ${t} = ${num(v)} m/s.`],
        sense: `It has ${done} ${num(s)} m, so its average speed was ${num(s / t)} m/s. It started from rest and sped up evenly, so its speed now is twice that.`,
        proof: () => slope((q) => c * q * q, t, 1e-4),
      };
    }
    if (level === 2) {
      const t = r.pick([1, 2, 3, 4, 5]), d = r.pick([0.1, 0.5, 1, 1.5, 2, 3]), s1 = c * t * t, s2 = c * (t + d) ** 2, mean = (s2 - s1) / d, now = 2 * c * t, gone = mid(s2 - s1, (q) => q / d);
      if (s2 > (c > 4 ? 200 : 300) || (done === "rolled" && s2 > 40)) return null;
      return {
        question: `${story}. After t seconds it has ${done} ${num(c)} t² meters. What's its average speed between ${num(t)} and ${num(t + d)} seconds?`,
        right: { value: mean, why: `It goes from ${num(s1, 6)} m to ${num(s2, 6)} m in ${num(d)} s, and ${gone} / ${num(d)} = ${num(mean)} m/s.` },
        wrong: [
          { value: now, why: `That's its speed right at ${secs(t)}. After that it keeps speeding up, so the average over this stretch is higher.`, mistake: "one-part-only", work: [`2 × ${num(c)} × ${t} = ${num(now)} m/s`] },
          { value: s2 / (t + d), why: "That's the average since the start. The question asks only about the time between these two moments.", mistake: "average-for-now", work: [`${num(s2, 6)} / ${num(t + d)} = ${num(s2 / (t + d))} m/s`] },
          { value: c * d, why: `You put the short time into the formula, as if it started from rest at ${secs(t)}. But by then it was already going ${num(now)} m/s.`, mistake: "one-part-only", work: [`${num(c)} × ${num(d)}² = ${num(c * d * d)} m`, `${num(c * d * d)} / ${num(d)} = ${num(c * d)} m/s`] },
          { value: s2 - s1, why: `That's how far it goes during this time. You still need to divide by the time, ${num(d)} s.`, mistake: "stopped-early", work: [`${num(s2, 6)} − ${num(s1, 6)} = ${num(s2 - s1)}`] },
        ],
        typed: { unit: "m/s", hint: "Where is it at the first moment, and where at the second?" },
        solution: [`At ${num(t)} s it has ${done} ${num(c)} × ${t}² = ${num(s1, 6)} m, and at ${num(t + d)} s it's ${num(c)} × ${num(t + d)}² = ${num(s2, 6)} m.`, `In between it covers ${gone} m, and that takes ${num(d)} s.`, `${gone} / ${num(d)} = ${num(mean)} m/s.`, `You can also split it into two pieces: 2 × ${num(c)} × ${t} + ${num(c)} × ${num(d)} = ${num(mean)}. If you make the ${num(d)} s shorter, the second piece fades away.`],
        sense: `At ${num(t)} s it's going ${num(now)} m/s, and at ${num(t + d)} s it's going ${num(2 * c * (t + d))} m/s. The average is right in the middle.`,
        proof: () => area((q) => 2 * c * q, t, t + d) / d,
      };
    }
    if (r.chance(0.5)) {
      const v0 = r.pick([5, 8, 10, 12, 15, 20, 25, 30]), [world, k] = r.pick([["", 4.9], ["", 4.9], [" on Mars", 1.86], [" on the Moon", 0.81]] as const), top = v0 / (2 * k), ask = r.chance(0.5), high = v0 * top - k * top * top, who = r.pick(PEOPLE);
      if (high > 200) return null;
      return {
        question: `${who} throws a ball straight up${world}. After t seconds its height above the hand is ${v0} t − ${num(k)} t² meters, ignoring any air. ${ask ? "How high does it get?" : "After how many seconds does it reach its highest point?"}`,
        right: { value: ask ? high : top, why: `Its upward speed is ${v0} − ${num(2 * k)} t. At the top that's zero, so it gets there after ${v0} / ${num(2 * k)} = ${num(top)} s.${ask ? ` By then it's ${num(high)} m high.` : ""}` },
        wrong: ask ? [
          { value: v0 * top, why: `That's how high it would get if nothing slowed it down. You still need to subtract the ${num(k)} t².`, mistake: "one-part-only", work: [`${v0} × ${mid(top, (q) => v0 * q)} = ${num(v0 * top)} m`] },
          { value: top, why: `${num(top)} s is when it reaches the top. Now put that time into the formula for the height.`, mistake: "stopped-early", work: [`${v0} / ${num(2 * k)} = ${num(top)}`] },
          { value: (v0 - k) * top, why: `You subtracted ${num(k)} t, but the formula says ${num(k)} t², so the time has to be squared there.`, mistake: "in-step", work: [`${v0} × ${num(top, 4)} − ${num(k)} × ${num(top, 4)} = ${num((v0 - k) * top)} m`] },
        ] : [
          { value: v0 / k, why: "At that time the height is zero, so the ball is back in the hand. At the top it's the speed that's zero, not the height.", mistake: "place-for-speed", work: [`${v0} t = ${num(k)} t²`, `t = ${v0} / ${num(k)} = ${num(v0 / k)} s`] },
          { value: v0 - 2 * k, why: `That's its speed after one second. You want the time when ${v0} − ${num(2 * k)} t is zero.`, mistake: "stopped-early", work: [`${v0} − ${num(2 * k)} = ${num(v0 - 2 * k)}`] },
          { value: (2 * k) / v0, why: "You divided the wrong way around. A faster throw has to take longer to reach the top, not less time.", mistake: "upside-down", work: [`${num(2 * k)} / ${v0} = ${num((2 * k) / v0)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: ask ? "m" : "s", hint: "At the highest point it isn't rising or falling. What does that tell you about its speed? Get the speed from the formula first." },
        solution: [`The upward speed is how fast the height is growing: v = ${v0} − 2 × ${num(k)} t = ${v0} − ${num(2 * k)} t.`, "At the highest point it has stopped rising and hasn't started falling yet, so v = 0 there.", `${v0} = ${num(2 * k)} t, so t = ${v0} / ${num(2 * k)} = ${num(top, 4)} seconds.`, ...(ask ? [`The height at that time is ${v0} × ${num(top, 4)} − ${num(k)} × ${num(top, 4)}² = ${num(high)} m.`] : [])],
        sense: ask ? `Its average speed going up was half of ${v0} m/s, and ${num(v0 / 2)} × ${mid(top, (q) => (v0 / 2) * q)} gives the same ${num((v0 / 2) * top)} m.` : "It takes just as long to come back down.",
        proof: () => { const b = moving({ vy: v0 }, () => [0, -2 * k], (q) => q.vy <= 0, top / 5000); return ask ? b.y : b.t; },
      };
    }
    const V = 2 * c * r.pick([1.5, 2, 2.5, 3, 4, 5, 6]), t = V / (2 * c), way = c * t * t, ask = r.chance(0.5);
    if (way > (c > 4 ? 200 : 300) || (done === "rolled" && way > 40)) return null;
    return {
      question: `${story}. After t seconds it has ${done} ${num(c)} t² meters. ${ask ? `How many meters has it ${done} when it reaches ${num(V)} m/s?` : `After how many seconds does it reach ${num(V)} m/s?`}`,
      right: { value: ask ? way : t, why: `v = ${num(2 * c)} t, so it reaches ${num(V)} m/s after ${num(V)} / ${num(2 * c)} = ${num(t)} s.${ask ? ` By then it has ${done} ${num(c)} × ${num(t)}² = ${num(way)} m.` : ""}` },
      wrong: ask ? [
        { value: V * t, why: `It was going ${num(V)} m/s only at the end. Before that it was slower.`, mistake: "full-speed-all-the-way", work: [`${num(V)} × ${num(t)} = ${num(V * t)} m`] },
        { value: t, why: `${num(t)} s is when it gets this fast. The question asks how far it has ${done} by then.`, mistake: "stopped-early", work: [`${num(V)} / ${num(2 * c)} = ${num(t)}`] },
        { value: c * V * V, why: "You put the speed where the time belongs. First find out when it reaches that speed.", mistake: "place-for-speed", work: [`${num(c)} × ${num(V)}² = ${num(c * V * V)}`] },
      ] : [
        { value: V / c, why: `You divided by ${num(c)}, but that would be for the average speed. The speed at one moment grows by ${num(2 * c)} m/s every second.`, mistake: "average-for-now", work: [`${num(V)} / ${num(c)} = ${num(V / c)} s`] },
        { value: Math.sqrt(V / c), why: `You set the distance equal to ${num(V)}. But ${num(V)} m/s is a speed, and this formula gives you meters.`, mistake: "place-for-speed", work: [`${num(c)} t² = ${num(V)}`, `t = ${num(Math.sqrt(V / c))} s`] },
        { value: way, why: `That's how far it has ${done} by then. The question asks for the time.`, mistake: "place-for-speed", work: [`${num(c)} × ${num(t)}² = ${num(way)} m`] },
      ],
      typed: { unit: ask ? "m" : "s", hint: "First turn the formula for the distance into one for the speed. When does that give you the speed you want?" },
      solution: [`If s = ${num(c)} t², the speed is v = 2 × ${num(c)} × t = ${num(2 * c)} t.`, `We want ${num(V)} m/s, so t = ${num(V)} / ${num(2 * c)} = ${num(t)} seconds.`, ask ? `By then it has ${done} ${num(c)} × ${num(t)}² = ${num(way)} m.` : `Check: ${num(2 * c)} × ${num(t)} = ${num(V)} m/s.`],
      sense: `Up to then its average speed is half of that, ${num(V / 2)} m/s, and in ${secs(t)} that takes it ${num(way)} m.`,
      proof: () => { const b = moving({}, () => [2 * c, 0], (q) => q.vx >= V, t / 5000); return ask ? b.x : b.t; },
    };
  },
};

/** t², t³ or just t. */
const pow = (n: number): string => (n === 1 ? "t" : `t${["", "", "²", "³", "⁴"][n]}`);
/** What grows by a formula in t: the sentence, the unit, the question about the rate, the unit of the rate, what one of t is called, and the largest rate that is still believable. */
const GROWING = [["The height of a model rocket in its first seconds is", "meters", "How fast is it rising", "m/s", "second", 100], ["The distance of a drone from its pilot is", "meters", "How fast is it flying", "m/s", "second", 30], ["The amount of water in a tank that is being filled is", "liters", "How fast is the water flowing in", "liters per second", "second", 50], ["The area of a spreading oil spill is", "square meters", "How fast is it growing", "m² per minute", "minute", 100], ["The area of a patch of mold is", "square centimeters", "How fast is it growing", "cm² per day", "day", 40]] as const;

const powerRule: Idea = {
  id: "power-rule", name: "From a formula to its rate of change",
  spot: "You have a formula with powers of t, and you're asked how fast something is changing at a certain moment.",
  teach: [
    "Picture a cube of ice with sides t centimeters long, so its volume is t³. Now a thin layer freezes onto three of its faces, the front, one side and the top. Each face has area t², so the volume grows by 3 t² times the thickness of the layer. The layers leave tiny gaps along the edges and at one corner, but those are so small that they fade away. That's the whole rule for t³: it grows at the rate 3 t².",
    "A square gains two strips, each t long, so t² grows at the rate 2 t. Do you see the pattern? The number of strips or layers comes down in front, and the power that's left is one lower.",
    "Most formulas are sums of pieces, so take them one at a time. Say s = 0.5 t³ + 4 t + 9. The 0.5 t³ gives 0.5 × 3 t² = 1.5 t². The 4 t gives 4, because if you cover 4 m every second, you're going 4 m/s. The 9 gives nothing, because a head start doesn't make you any faster. Altogether the rate is 1.5 t² + 4.",
    "If two changing things are multiplied, let one change at a time: x y grows by x times the rate of y, plus y times the rate of x.",
  ],
  see: {
    demo: { plot: "tramtrip" },
    guess: "For its first 20 seconds the tram is at 0.4 t² meters. Use the rule to work out how fast it's going at 5, 10 and 15 seconds. From 20 to 40 seconds it's at 16 t − 160. What does the rule say there? Then move the slider and compare.",
    saw: "At 5, 10 and 15 seconds the steepness is 4, 8 and 12 m/s, just as 0.8 t says. From 20 to 40 seconds it's 16 m/s the whole time. The −160 has no effect on the steepness, because it only moves the whole line down.",
  },
  plan: [
    "Split the formula into pieces at every + and −.",
    "For each piece, bring the power down in front and lower it by one. Any number already in front stays.",
    "A piece with a plain t leaves just its number. A number standing alone leaves nothing.",
    "If two factors are both changing, let one change at a time and add the results.",
    "Put in the time last.",
  ],
  say: {
    ask: "Why doesn't the 7 in s = 5 t + 7 make any difference to the speed?",
    points: ["The 7 tells you where it was at time zero", "It's the same at every moment", "Speed is about how the position changes", "Something that never changes adds nothing to a change"],
    model: "The 7 says that it started 7 meters ahead. Those 7 meters are there at every moment, both now and a second later. To find how far it went in that second, I subtract the two positions, and the 7 drops out. That leaves 5 meters every second. Where you start has nothing to do with how fast you go.",
  },
  step: "Rules that save work",
  make: (r, level): Made | null => {
    const [story, unit, ask, rate, one, most] = r.pick(GROWING);
    if (level === 1) {
      const n = r.pick([2, 3, 3, 4]), c = r.pick(n === 2 ? [0.5, 1.5, 2, 3, 4, 5] : n === 3 ? [0.1, 0.2, 0.5, 2] : [0.1, 0.05, 0.02]), t = r.pick(n === 4 ? [2, 3] : [2, 3, 4, 5]), v = n * c * t ** (n - 1), s = c * t ** n, high = n > 2 ? n - 1 : 1, alone = n * c === 1, lead = alone ? pow(n - 1) : `${num(n * c)} ${pow(n - 1)}`;
      if (v > most) return null;
      return {
        question: `${story} ${num(c)} ${pow(n)} ${unit} after t ${one}s. ${ask} at t = ${t}?`,
        right: { value: v, why: `Bring the ${n} down and lower the power by one: ${n} × ${num(c)} ${pow(n - 1)} = ${lead}. At t = ${t} that's ${num(v)}.` },
        wrong: [
          { value: s, why: `${num(s)} is the amount at that moment, in ${unit}. The question asks how fast it's changing.`, mistake: "place-for-speed", work: [`${num(c)} × ${t}${raised(n)} = ${num(s)}`] },
          { value: n * c * t ** n, why: `You brought the ${n} down, but the power stayed at ${n}. It has to go down by one.`, mistake: "power-halfway", work: [`${n} × ${num(c)} × ${t}${raised(n)} = ${num(n * c * t ** n)}`] },
          { value: c * t ** (n - 1), why: `You lowered the power, but the ${n} got lost. It has to come down in front.`, mistake: "power-halfway", work: [`${num(c)} × ${t}${high > 1 ? raised(high) : ""} = ${num(c * t ** (n - 1))}`] },
        ],
        typed: { unit: rate, hint: `For c ${pow(n)} the rate is ${n} c ${pow(n - 1)}. Put in the time last.` },
        solution: [`Use the power rule: the ${n} comes down in front, and the power goes down by one. The ${num(c)} stays.`, `So the rate is ${n} × ${num(c)} ${pow(n - 1)} = ${lead}.`, alone && n === 2 ? `At t = ${t} that's ${num(v)} ${rate}.` : `At t = ${t}: ${alone ? "" : `${num(n * c)} × `}${n === 2 ? t : `${t}${raised(n - 1)}`} = ${num(v)} ${rate}.`],
        sense: `So far it has grown by ${num(s / t)} per ${one} on average. The rate keeps growing, so by now it's ${n} times the average, and that ${n} is just the power.`,
        proof: () => slope((q) => c * q ** n, t, 1e-4),
      };
    }
    if (level === 2) {
      const n = r.pick([2, 2, 3]), a = r.pick(n === 2 ? [0.5, 1.5, 2, 3, 4] : [0.2, 0.5, 1, 2]), b = r.pick([2, 3, 4, 5, 6, 8]), d = r.pick([0, 3, 5, 6, 10, 12]), t = r.pick([1, 2, 3, 4]), first = n * a * t ** (n - 1), v = first + b, s = a * t ** n + b * t + d, front = a === 1 ? "" : `${num(a)} `, lead = n * a === 1 ? pow(n - 1) : `${num(n * a)} ${pow(n - 1)}`, times = n * a === 1 ? "" : `${num(n * a)} × `, now = `${times}${n === 2 ? t : `${t}²`}`;
      if (v > most) return null;
      return {
        question: `${story} ${front}${pow(n)} + ${b} t${d ? ` + ${d}` : ""} ${unit} after t ${one}s. ${ask} at t = ${t}?`,
        right: { value: v, why: `The rate is ${lead} + ${b}. At t = ${t} that's ${num(first)} + ${b} = ${num(v)}.` },
        wrong: [
          { value: s, why: `${num(s)} is the amount at that moment. The question asks how fast it's changing.`, mistake: "place-for-speed", work: [`${num(a * t ** n)} + ${b * t}${d ? ` + ${d}` : ""} = ${num(s)}`] },
          { value: first, why: `You left out the ${b} t. It's growing too, by ${b} every ${one}.`, mistake: "power-halfway", work: [`${times ? `${now} = ` : ""}${num(first)}, and nothing for ${b} t`] },
          { value: first + b * t, why: `The rate of ${b} t is just ${b}, without the t. It grows by ${b} every ${one}, no matter what time it is.`, mistake: "power-halfway", work: [`${num(first)} + ${b} × ${t} = ${num(first + b * t)}`] },
          ...(d ? [{ value: v + d, why: `You kept the ${d}. It's the same at every moment, so it adds nothing to the rate.`, mistake: "power-halfway", work: [`${num(first)} + ${b} + ${d} = ${num(v + d)}`] }] : []),
        ],
        typed: { unit: rate, hint: "Take one piece at a time. How fast is each one changing?" },
        solution: [`${front}${pow(n)}: bring the ${n} down and lower the power by one. That gives ${lead}.`, `${b} t grows by ${b} every ${one}, so it gives ${b}.`, ...(d ? [`The ${d} never changes, so it gives nothing.`] : []), `Altogether the rate is ${lead} + ${b}. At t = ${t} that's ${now} + ${b} = ${num(v)} ${rate}.`],
        sense: `At t = 0 the rate was only ${b}, and it has been growing ever since.`,
        proof: () => slope((q) => a * q ** n + b * q + d, t, 1e-4),
      };
    }
    if (r.chance(0.6)) {
      const [thing, len, x0, y0] = r.pick([["A picture on a screen is being enlarged", "cm", [10, 12, 15, 20], [8, 10, 25, 30]], ["A piece of dough is being rolled out", "cm", [10, 12, 15], [15, 20, 25]], ["An oil film on a lake is roughly a rectangle, and it's spreading", "m", [4, 6, 10], [8, 12, 15]], ["Someone is mowing a meadow, and the mown rectangle is growing on two sides", "m", [10, 20, 30], [15, 25, 40]]] as const), a = r.pick(x0), b = r.pick(y0), p = r.pick([1, 2, 3, 4, 5]), q = r.pick([1, 2, 3, 4, 6]), t = r.pick([1, 2, 3, 4, 5]), x = a + p * t, y = b + q * t, v = x * q + y * p;
      const minutes = len === "m" ? "minute" : "second", [long, length] = thing.startsWith("A picture") ? ["high", "height"] : ["long", "length"];
      return {
        question: `${thing}. After t ${minutes}s it's ${a} + ${p === 1 ? "" : `${p} `}t ${len} wide and ${b} + ${q === 1 ? "" : `${q} `}t ${len} ${long}. How fast is its area growing at t = ${t}?`,
        right: { value: v, why: `At t = ${t} it's ${x} by ${y} ${len}. The two strips add ${x} × ${q} and ${y} × ${p}, which makes ${v}.` },
        wrong: [
          { value: p * q, why: "You multiplied the two rates. That only gives the tiny corner where the new strips meet, and the corner fades away.", mistake: "multiply-changes", work: [`${p} × ${q} = ${p * q}`] },
          { value: x * q, why: `That's only one of the two strips. The width is growing too, along the whole ${length} of ${y} ${len}.`, mistake: "one-part-only", work: [`${x} × ${q} = ${x * q}`] },
          { value: x * y, why: `That's the area itself at this moment. The question asks how fast it's growing.`, mistake: "place-for-speed", work: [`${x} × ${y} = ${num(x * y)}`] },
          { value: (x * y) / t, why: "You divided the area by the time. But the area didn't start at zero, and it isn't growing evenly.", mistake: "average-for-now", work: [`${num(x * y)} / ${t} = ${num((x * y) / t)}`] },
        ],
        typed: { unit: `${len}² per ${minutes}`, hint: "Let one side grow at a time. Each one adds a strip along the other side. How much area do the two strips add?" },
        solution: [`At t = ${t} the width is ${a} + ${p === 1 ? "" : `${p} × `}${t} = ${x} ${len}, and the ${length} is ${b} + ${q === 1 ? "" : `${q} × `}${t} = ${y} ${len}.`, `The width grows by ${p} ${len} per ${minutes}, which adds a strip along the ${length}: ${y} × ${p} = ${y * p}.`, `The ${length} grows by ${q} ${len} per ${minutes}, which adds a strip along the width: ${x} × ${q} = ${x * q}.`, `The corner where they meet fades away, so altogether we get ${y * p} + ${x * q} = ${v} ${len}² per ${minutes}.`],
        sense: "You can also multiply out the two brackets and use the power rule. It gives you the same answer.",
        proof: () => slope((u) => (a + p * u) * (b + q * u), t, 1e-4),
      };
    }
    const [story2, c, t, u2, per, does] = r.pick([["After t days of steady frost, the ice on a lake is c √t centimeters thick", r.pick([2, 2.4, 3, 3.5]), r.pick([4, 9, 16, 25, 36]), "cm per day", "day", "is it getting thicker"], ["A stain is creeping through a paper towel. After t seconds it has gone c √t millimeters", r.pick([4, 5, 6, 8]), r.pick([4, 9, 16, 25, 49]), "mm per second", "second", "is it moving"], ["Damp is creeping up an old wall. After t days it has climbed c √t millimeters", r.pick([12, 15, 20, 30]), r.pick([4, 9, 16, 25, 36]), "mm per day", "day", "is it climbing"]] as const), root = Math.sqrt(t), v = c / (2 * root);
    return {
      question: `${story2.replace("c √t", `${num(c)} √t`)}. How fast ${does} at t = ${t}?`,
      right: { value: v, why: `The rate of √t is 1 / (2√t), so we get ${num(c)} / (2 × ${root}) = ${num(v)} ${u2}.` },
      wrong: [
        { value: c * root, why: `That's the total so far. The question asks how much is being added per ${per} right now.`, mistake: "place-for-speed", work: [`${num(c)} × √${t} = ${num(c * root)}`] },
        { value: c / root, why: `That's the average since the beginning. It grew quickly at first and more slowly later, so the rate now is only half of that.`, mistake: "average-for-now", work: [`${num(c * root)} / ${t} = ${num(c / root)}`] },
        { value: (c * root) / 2, why: "You brought the ½ down but didn't lower the power. It has to go from ½ to −½, which means dividing by the root.", mistake: "power-halfway", work: [`½ × ${num(c)} × √${t} = ${num((c * root) / 2)}`] },
      ],
      typed: { unit: u2, hint: "√t is t to the power ½. Bring the ½ down and lower the power by one. What does a power of −½ mean?" },
      solution: ["√t is t to the power ½, and the power rule works for that too.", "Bring the ½ down, and the power drops to −½, which means one divided by the root. So the rate of √t is 1 / (2√t).", `The ${num(c)} in front stays, so we have ${num(c)} / (2√t).`, `At t = ${t}: ${num(c)} / (2 × ${root}) = ${num(v)} ${u2}.`],
      sense: "It keeps slowing down but never quite stops. Getting twice as much takes four times as long.",
      proof: () => slope((q) => c * Math.sqrt(q), t, 1e-4),
    };
  },
};

/** Something made of one thing that comes in several times: what is said, the whole and the part when it is told backward, what is asked, the power, why, and in which time it changes by a few percent. */
const POWERS = [
  ["The side of a square grows", "The area of a square", "its side", "the area", 2, "The area is side × side, so the side appears twice.", "per second"],
  ["The edge of an ice cube shrinks", "The volume of an ice cube", "its edge", "the volume", 3, "The volume is edge × edge × edge, so the edge appears three times.", "per minute"],
  ["The radius of a round oil spill grows", "The area of a round oil spill", "its radius", "the area", 2, "The area is π r², so r appears twice. The π is fixed.", "per hour"],
  ["The radius of a snowball grows", "The volume of a snowball", "its radius", "the volume", 3, "The volume is (4/3) π r³, so r appears three times. The rest is fixed.", "per minute"],
  ["The radius of a soap bubble grows", "The surface area of a soap bubble", "its radius", "the surface area", 2, "The surface area is 4 π r², so r appears twice. The 4 π is fixed.", "per second"],
  ["The speed of a train grows", "The energy of motion of a train", "its speed", "its energy of motion", 2, "The energy is ½ m v², so v appears twice. The ½ and the m are fixed.", "per second"],
  ["The speed of the wind grows", "The power that a wind turbine can get", "the speed of the wind", "the power that a wind turbine can get from it", 3, "The power goes as v³, so v appears three times.", "per minute"],
  ["The radius of a tree trunk grows", "The cross-sectional area of a tree trunk", "its radius", "its cross-sectional area", 2, "The area is π r², so r appears twice. The π is fixed.", "per year"],
] as const;
/** Two things that both change: story with two gaps, what is asked, and the powers of the two. */
const PAIRS = [
  ["Someone is reshaping a cylinder on a screen. Its radius r grows by A% per second and its height h shrinks by B% per second", "its volume π r² h", 2, 1, 1, -1, "r", "h"],
  ["A truck speeds up while it loses sand. Its speed grows by A% per second and its mass shrinks by B% per second", "its energy of motion ½ m v²", 2, 1, 1, -1, "v", "m"],
  ["A gust hits a sail that is being pulled in. The speed of the wind grows by A% per second and the area of the sail shrinks by B% per second", "the force, which goes as A v²", 2, 1, 1, -1, "v", "A"],
  ["A car speeds up in a curve that gets gentler. Its speed grows by A% per second and the radius of the curve grows by B% per second", "the acceleration toward the center, v² / r", 2, -1, 1, 1, "v", "r"],
  ["A shop lowers its price and sells more. The number sold grows by A% a month and the price falls by B% a month", "the income, number × price", 1, 1, 1, -1, "the number", "the price"],
  ["A gas is being heated and squeezed. Its absolute temperature grows by A% per minute and its volume shrinks by B% per minute", "its pressure, which goes as T / V", 1, -1, 1, -1, "T", "V"],
  ["A star swallows gas and swells up. Its mass grows by A% in a million years and its radius by B%", "the pull at its surface, which goes as M / R²", 1, -2, 1, 1, "M", "R"],
] as const;
/** Powers that are no whole numbers, or below zero. */
const ODD = [
  ["The time for one swing of a pendulum goes as the square root of its length", "the length", "the time for one swing", 0.5, ""], ["The speed of a satellite goes as 1 / √r, where r is its distance from the center of the Earth", "the distance", "its speed", -0.5, "per day"],
  ["The time for one orbit around a planet goes as r^(3/2), where r is the size of the orbit", "the size of the orbit", "the time for one orbit", 1.5, "per year"], ["The Sun's pull on a comet goes as 1 / r², where r is the distance between them", "the distance", "the Sun's pull", -2, "per day"],
  ["The tides that a moon raises go as 1 / r³", "its distance r", "the height of the tides", -3, "in a million years"], ["The time to fall from a height h goes as √h", "the height", "the time to fall", 0.5, ""],
  ["The light given off by a hot object goes as T⁴, where T is its absolute temperature", "the temperature", "the light", 4, "per minute"],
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
  spot: "Everything is given in percent. One thing changes by so many percent, and another is made from it by multiplying, dividing or taking powers.",
  teach: [
    "A shop sells 100 jars at 10 dollars each and takes in 1,000 dollars. Now the price goes up by 2% and the number of jars by 3%, so it sells 103 jars at 10.20 and takes in 1,050.60 dollars. That's 5.06% more. The 5 is the two percentages added together. The 0.06 comes from the corner, 2% of 3%, and for small changes it's too small to matter.",
    "Now let the same thing appear several times. The volume of a cube is edge × edge × edge. If the edge grows by 1%, each of the three factors adds its own 1%, so the volume grows by 3%. The power tells you how many times to count the percentage. A fixed number like π or ½ never changes, so it adds nothing.",
    "Anything you divide by counts with a minus sign. If the distance grows by 5% and the time by 2%, the speed grows by 3%.",
    "This works for every power, even ½ or −2. With a square root, only half of the percentage gets passed on. With 1/r², a distance that's 1% larger makes the pull 2% weaker. And you never need to know how big anything is.",
  ],
  see: {
    demo: { plot: "keplerthird" },
    guess: "The time for one orbit goes as the distance to the power 3/2. Set the distance to 10 and read off the years. If you then go to 9.9, which is 1% closer in, by what percent will the time get shorter?",
    saw: "It drops from 31.62 to 31.15 years. That's 0.47 less, or 1.5%, one and a half times the 1%. Try going from 5 to 4.9 as well: the distance is 2% smaller, and the time is 3% shorter.",
  },
  plan: [
    "Write the formula as factors. What gets multiplied, what gets divided, and what are the powers?",
    "Write down the percentage change of each factor, with a minus sign if it shrinks.",
    "Multiply each percentage by that factor's power. If you divide by the factor, its power counts as negative.",
    "Add them up. Fixed numbers add nothing.",
  ],
  say: {
    ask: "The radius of a balloon grows by 1%. Why does its volume grow by 3% and not by 1%?",
    points: ["The volume is made of radius × radius × radius", "Each of those three factors grows by 1%", "For small changes, the percentages add", "The fixed (4/3) π makes no difference"],
    model: "The volume goes as radius times radius times radius. When the radius grows by 1%, the balloon gets 1% wider, 1% taller and 1% deeper. Each of those makes the volume 1% bigger, and they all happen together, so it grows by 3%. The (4/3) π in front is the same before and after, so it doesn't matter. And I didn't even have to know how big the balloon is.",
  },
  step: "A shortcut for products",
  make: (r, level): Made | null => {
    /** The share of a product of powers, measured with real small steps. */
    const measured = (parts: [share: number, power: number][]) => { const e = 1e-6; return (parts.reduce((all, [share, power]) => all * (1 + (share / 100) * e) ** power, 1) - 1) / e * 100; };
    if (level === 1) {
      const [story, whole, part, what, p, why, per] = r.pick(POWERS), x = r.pick([0.2, 0.3, 0.4, 0.5, 1, 1.5, 2, 2.5, 3, 4]), back = r.chance(0.3), shrinks = story.endsWith("shrinks"), verb = shrinks ? "shrink" : "grow", thing = lower(story).replace(/ (grows|shrinks)$/, "");
      return {
        question: back ? `${whole} ${verb}s by ${percent(p * x)} ${per}. By what percent does ${part} ${verb}?` : `${story} by ${percent(x)} ${per}. By what percent does ${what} ${verb}?`,
        right: { value: back ? x : p * x, why: `${why} That means its percentage counts ${p === 2 ? "twice" : "three times"}: ${back ? `${percent(p * x)} / ${p} = ${percent(x)}` : `${p} × ${percent(x)} = ${percent(p * x)}`}.` },
        wrong: [
          { value: back ? p * x : x, why: "You assumed that both change in step. But one of them appears as a factor more than once.", mistake: "in-step", work: [back ? `${percent(p * x)}, as before` : `${percent(x)}, the same`] },
          { value: back ? p * p * x : x ** p, why: back ? "You multiplied by the power. That's for going from one factor to the whole. Here you're going back, so you have to divide." : `You took the ${p === 2 ? "square" : "cube"} of the percentage. The factors' percentages get added, not multiplied.`, mistake: back ? "upside-down" : "multiply-changes", work: [back ? `${p} × ${percent(p * x)} = ${percent(p * p * x)}` : `${Array(p).fill(num(x)).join(" × ")} = ${num(x ** p)}`] },
          { value: back ? p * x - 1 : (p + 1) * x, why: back ? "You subtracted one, the way you lower a power. But a percentage has to be divided by the number of times the factor appears." : "You counted one factor too many. Fixed numbers don't add any percentage.", mistake: "power-halfway", work: [back ? `${num(p * x)} − 1 = ${num(p * x - 1)}` : `${p + 1} × ${percent(x)} = ${percent((p + 1) * x)}`] },
        ].filter((w) => w.value > 0),
        typed: { unit: `% ${per}`, hint: `How many times does ${back ? part : thing} appear as a factor? Each time adds its own percentage.` },
        solution: [why, "The percentages of the factors add up, and fixed numbers add nothing.", back ? `So ${percent(p * x)} is ${p} times the percentage we're looking for: ${num(p * x)} / ${p} = ${num(x)}.` : `So ${Array(p).fill(num(x)).join(" + ")} = ${num(p * x)}.`],
        sense: "The actual size doesn't matter. Big or small, it changes by the same percentage.",
        proof: () => (back ? solve((q) => measured([[q, p]]) - p * x, 0, 50) : measured([[x, p]])),
      };
    }
    if (level === 2) {
      const [story, what, pa, pb, sa, sb, one, two] = r.pick(PAIRS), a = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), b = r.pick([0.5, 1, 1.5, 2, 3, 4, 6]), first = pa * a * sa, second = pb * b * sb, sum = first + second, once = Math.sign(pb) * b * sb, per = story.includes("million years") ? "in a million years" : story.includes("month") ? "each month" : story.includes("minute") ? "each minute" : "each second";
      if (Math.abs(sum) < 0.5) return null;
      const say = (x: number) => (Math.abs(x) < 1e-9 ? "It stays the same" : `It ${x > 0 ? "grows" : "shrinks"} by ${num(Math.abs(x))}%`), show = (x: number) => ({ text: say(x), value: say(x) });
      return {
        question: `${story.replace("A%", percent(a)).replace("B%", percent(b))}. How does this change ${what}, ${per}?`,
        right: { ...show(sum), why: `${upper(one)} adds ${signed(first)}% and ${two} adds ${signed(second)}%. Together that's ${signed(sum)}%.` },
        wrong: [
          { ...show(a * sa + once), why: `You counted each percentage only once. ${upper(pa === 2 ? one : two)} is squared, so its percentage counts twice.`, mistake: "in-step", work: [`${num(a * sa)} ${plus(once)} = ${num(a * sa + once)}`] },
          { ...show(first - second), why: `You gave ${two} the wrong sign. ${pb < 0 ? `We divide by it, so when it ${sb > 0 ? "grows, the result gets smaller" : "shrinks, the result gets bigger"}.` : "It's shrinking, and that makes the result smaller."}`, mistake: "lost-sign", work: [`${num(first)} ${plus(-second)} = ${num(first - second)}`] },
          { ...show(first), why: `You left out ${two}, but that's changing too.`, mistake: "one-part-only", work: [`Only ${one}: ${signed(first)}%`] },
          { ...show((first * second) / 1), why: "You multiplied the percentages. They have to be added.", mistake: "multiply-changes", work: [`${num(first)} × ${second < 0 ? `(${num(second)})` : num(second)} = ${num(first * second)}`] },
        ],
        solution: [`Look at how ${what.split(",")[0].replace(/^its /, "the ")} is put together, and ask what each factor adds.`, `${upper(one)} changes by ${signed(a * sa)}%, and its power is ${num(pa)}. That adds ${signed(first)}%.`, `${upper(two)} changes by ${signed(b * sb)}%, and its power is ${num(pb)}${pb < 0 ? ", because we divide by it" : ""}. That adds ${signed(second)}%.`, `Fixed numbers add nothing. ${num(first)} ${plus(second)} = ${num(sum)}, so it gets ${num(Math.abs(sum))}% ${sum > 0 ? "larger" : "smaller"}.`],
        sense: first * second > 0 ? "Both push in the same direction here, so together they do more than either one alone." : `The two work against each other, and ${sum > 0 === first > 0 ? one : two} wins.`,
        proof: () => say(round(measured([[a * sa, pa], [b * sb, pb]]))),
      };
    }
    const [story, name, what, p, time] = r.pick(ODD), per = time && ` ${time}`, x = r.pick([0.2, 0.4, 0.5, 1, 1.5, 2, 3]), up = r.chance(0.5), back = r.chance(0.35), change = p * x * (up ? 1 : -1), way = change > 0 ? "grow" : "shrink", size = Math.abs(p) * x;
    const opposite = p < 0 ? "Because we divide by it, one grows when the other shrinks." : "";
    return {
      question: back ? `${story}. Now ${what} ${way}s by ${percent(size)}${per}. By what percent does ${name} ${up ? "grow" : "shrink"}?` : `${story}. Now ${name} ${up ? "grows" : "shrinks"} by ${percent(x)}${per}. By what percent does ${what} ${way}?`,
      right: { value: back ? x : size, why: `The power is ${powerName(p)}, and it tells you how many times the percentage counts: ${back ? `${num(size)} / ${num(Math.abs(p))} = ${num(x)}` : `${num(Math.abs(p))} × ${num(x)} = ${num(size)}`}%. ${opposite}`.trim() },
      wrong: [
        { value: back ? size : x, why: `They don't change in step, because of the power ${powerName(p)}.`, mistake: "in-step", work: [`${percent(back ? size : x)}, the same`] },
        { value: back ? size * Math.abs(p) : x / Math.abs(p), why: back ? "You multiplied by the power. Here you're going back from the result to the thing inside it, so you have to divide." : "You divided by the power. The percentage of the thing inside gets multiplied by it.", mistake: "upside-down", work: [back ? `${num(Math.abs(p))} × ${num(size)} = ${num(size * Math.abs(p))}` : `${num(x)} / ${num(Math.abs(p))} = ${num(x / Math.abs(p))}`] },
        { value: back ? size ** (1 / Math.abs(p)) : x ** Math.abs(p), why: "You raised the percentage itself to a power. It has to be multiplied by the power instead.", mistake: "multiply-changes", work: [back ? `${num(size)} to the power 1/${num(Math.abs(p))} is ${num(size ** (1 / Math.abs(p)))}` : `${num(x)} to the power ${num(Math.abs(p))} is ${num(x ** Math.abs(p))}`] },
      ],
      typed: { unit: `%${per}`, hint: "The power tells you how a percentage change gets passed on." },
      solution: [`${capital(what)} depends on one thing that changes, with the power ${powerName(p)}. ${opposite}`.trim(), "The power tells you how many times the percentage counts. That works for halves and for negative powers just as it does for 2 and 3.", back ? `So ${num(size)}% is ${num(Math.abs(p))} times the percentage we're looking for: ${num(size)} / ${num(Math.abs(p))} = ${num(x)}%.` : `${num(Math.abs(p))} × ${num(x)} = ${num(size)}%, so it ${way}s by that much.`],
      sense: Math.abs(p) < 1 ? "With a square root, the result always changes by a smaller percentage than the thing under it." : p < 0 ? `The ${-p} tells you how many times bigger the percentage change is. The minus only says that one grows while the other shrinks.` : "With a power above 1, the result always changes by a bigger percentage than the thing itself.",
      proof: () => { const one = Math.abs(measured([[up ? x : -x, p]])); return back ? (x * size) / one : one; },
    };
  },
};

const RIDES = [["A tram", 0.5, 1.2, 8, 16], ["A subway train", 0.8, 1.3, 12, 24], ["A car", 1, 3, 10, 30], ["An elevator", 0.5, 1.2, 1.5, 5], ["A bicycle", 0.4, 1, 4, 10], ["A bus", 0.6, 1.2, 8, 14]] as const;

const areaUnderSpeed: Idea = {
  id: "area-under-speed", name: "From the speed back to the distance",
  spot: "You know the speed at every moment, from a graph, a formula or a story with several stretches, and you're asked for the distance.",
  teach: [
    "Picture water running from a tap into a tub. At a steady 6 liters a minute, 10 minutes gives you 60 liters. If someone keeps turning the tap, you can write down the flow every few seconds, work out the little bit that came in each time, and add up the bits. A speedometer shows a flow like that. It tells you how many meters are coming in each second.",
    "On a graph of speed against time, each little bit is a thin strip, as tall as the speed and as wide as the short time. Side by side, the strips fill the area under the line, so the distance is that area. Height times width is meters per second times seconds, and that gives you meters.",
    "That makes many trips easy. A steady speed gives a rectangle. Speeding up evenly from rest gives a triangle, which is half of its rectangle, and braking evenly to a stop gives a triangle too.",
    "If the speed is given by a formula, there's a second way: look for a formula whose rate of change is that speed. For v = 6 t² it's 2 t³, because 2 × 3 t² is 6 t². You're using the power rule backward, so raise the power by one and divide by the new power.",
  ],
  see: {
    demo: { plot: "speedstrips" },
    guess: "With 4 strips the sum is 14.7 m, which is 4.9 m too little. Now use 8 strips. Will the missing part shrink to a half or to a quarter? Think about the little triangles above the steps.",
    saw: "With 8 strips you get 17.15 m, so 2.45 m is missing, half as much as before. Each little triangle is half as wide and half as tall, so it has a quarter of the area, but there are twice as many of them.",
  },
  plan: [
    "Sketch the speed against time, with numbers on both axes.",
    "Split the area into simple shapes: rectangles where the speed is steady, triangles where it climbs from zero or falls to zero evenly.",
    "Find the area of each one. A triangle is half of width × height.",
    "Add them up. If it was already moving at the start, count that part too.",
    "If you have a formula, look for one whose rate of change is the speed, and test it with the power rule.",
  ],
  say: {
    ask: "Why is the distance the area under the speed graph? An area is in square meters, and a distance isn't.",
    points: ["In a short time it goes speed × time", "On the graph that's a strip, as tall as the speed and as wide as the time", "All the strips together make up the area", "One side is in meters per second and the other in seconds, so the area comes out in meters"],
    model: "Take a moment so short that the speed hardly changes. The distance covered in it is speed times time. On the graph that's a thin strip, as tall as the speed and as wide as the moment. The whole trip is all the strips together, and they fill the area under the line. It isn't an area of land, though. The height is in meters per second and the width is in seconds, so when you multiply them you get meters.",
  },
  step: "Backwards: from speed to distance",
  make: (r, level): Made | null => {
    const [who, slowest, fastest, v0, v1] = r.pick(RIDES), it = lower(who).replace(/^an? /, "the "), fine = v1 < 6 ? 2 : 1, v = r.int(v0 * fine, v1 * fine) / fine;
    const pick = (low: number, high: number) => { const good = [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 24, 25, 30].filter((t) => v / t >= low && v / t <= high); return good.length ? r.pick(good) : 0; };
    if (level === 1) {
      const t = pick(slowest, fastest), down = r.chance(0.35);
      if (!t) return null;
      return {
        question: down ? `${who} is moving at ${num(v)} m/s and brakes evenly to a stop in ${t} seconds. How far does it go in those ${t} seconds?` : `${who} starts from rest, and its speed climbs evenly to ${num(v)} m/s in ${t} seconds. How far does it go in those ${t} seconds?`,
        right: { value: (v * t) / 2, why: `On the graph this is a triangle ${t} wide and ${num(v)} tall, so ½ × ${t} × ${num(v)} = ${num((v * t) / 2)} m.` },
        wrong: [
          { value: v * t, why: `Going ${num(v)} m/s for all ${t} seconds would give you the whole rectangle. It had that speed only at the ${down ? "beginning" : "end"}.`, mistake: "full-speed-all-the-way", work: [`${num(v)} × ${t} = ${num(v * t)} m`] },
          { value: v / t, why: `That's how much its speed changes every second. The question asks for the distance.`, mistake: "place-for-speed", work: [`${num(v)} / ${t} = ${num(v / t)}`] },
          { value: v / 2, why: `${num(v / 2)} m/s is the average speed. On average it goes that many meters in each of the ${t} seconds.`, mistake: "stopped-early", work: [`${num(v)} / 2 = ${num(v / 2)}`] },
        ],
        typed: { unit: "m", hint: "Draw the speed against time. What shape is the area under the line?" },
        solution: [`The speed goes evenly from ${down ? num(v) : 0} to ${down ? 0 : num(v)} m/s. On a graph of speed against time that's a slanted line with a triangle under it.`, `The triangle is ${t} s wide and ${num(v)} m/s tall, which is half of the rectangle ${t} × ${num(v)} = ${num(t * v)}.`, `So the distance is ${num((v * t) / 2)} m.`],
        sense: `The average speed is ${num(v / 2)} m/s, halfway between 0 and ${num(v)}. For ${t} seconds that gives you the same distance.`,
        proof: () => area((q) => (down ? v - (v * q) / t : (v * q) / t), 0, t),
      };
    }
    if (level === 2) {
      const t1 = pick(slowest, fastest), t2 = r.pick([5, 10, 15, 20, 30, 40]), stop = r.chance(0.45), t3 = stop ? pick(slowest, fastest) : 0, road = who === "A car" && r.chance(0.5), kmh = r.pick([36, 54, 72, 90, 108]), u = road ? kmh / 3.6 : v;
      if (!t1 || (stop && !t3) || (road && (u / t1 > 4 || u / t1 < 1 || (stop && u / t3 > 7)))) return null;
      const A = (u * t1) / 2, B = u * t2, C = (u * t3) / 2, all = A + B + C, says = road ? `${kmh} km/h` : `${num(v)} m/s`, last = stop ? `, and then brakes evenly to a stop in ${t3} seconds` : "";
      return {
        question: `${who} starts from rest. Its speed climbs evenly to ${says} in ${t1} seconds. It keeps that speed for ${t2} seconds${last}. How far does it go in all?`,
        right: { value: all, why: `${road ? `${kmh} km/h is ${num(u)} m/s. ` : ""}The areas under the graph are ½ × ${t1} × ${num(u)} = ${num(A)} m${stop ? "," : " and"} ${t2} × ${num(u)} = ${num(B)} m${stop ? ` and ½ × ${t3} × ${num(u)} = ${num(C)} m` : ""}, which makes ${num(all, 4)} m.` },
        wrong: [
          ...(road ? [{ value: all * 3.6, why: "You used the km/h as if they were m/s. Divide by 3.6 first.", mistake: "mixed-units", work: [`½ × ${t1} × ${kmh} = ${num((kmh * t1) / 2)}`, `${t2} × ${kmh} = ${num(t2 * kmh)}`, ...(stop ? [`½ × ${t3} × ${kmh} = ${num((kmh * t3) / 2)}`] : []), `Together ${num(all * 3.6, 5)}`] }] : []),
          { value: u * (t1 + t2 + t3), why: `You used ${num(u)} m/s for the whole trip. But while its speed ${stop ? "climbs or falls" : "climbs"}, it's going slower than that.`, mistake: "full-speed-all-the-way", work: [`${t1} + ${t2}${stop ? ` + ${t3}` : ""} = ${t1 + t2 + t3} s`, `${num(u)} × ${t1 + t2 + t3} = ${num(u * (t1 + t2 + t3))} m`] },
          { value: B, why: "That's only the stretch at a steady speed. It's also moving while it speeds up" + (stop ? " and while it brakes." : "."), mistake: "one-part-only", work: [`${num(u)} × ${t2} = ${num(B)} m`] },
          { value: (u * (t1 + t2 + t3)) / 2, why: "You halved the whole thing. The half belongs only to the triangles, where the speed is changing. In between it stays at its top speed.", mistake: "one-part-only", work: [`½ × ${t1 + t2 + t3} × ${num(u)} = ${num((u * (t1 + t2 + t3)) / 2)} m`] },
        ],
        typed: { unit: "m", hint: `${road ? "First convert the km/h to m/s. " : ""}Sketch the speed against time. What shapes are under the line?` },
        solution: [...(road ? [`${kmh} km/h is ${kmh} / 3.6 = ${num(u)} m/s.`] : []), `Speeding up gives a triangle: ½ × ${t1} × ${num(u)} = ${num(A)} m.`, `The steady speed gives a rectangle: ${t2} × ${num(u)} = ${num(B)} m.`, ...(stop ? [`Braking gives another triangle: ½ × ${t3} × ${num(u)} = ${num(C)} m.`] : []), `Altogether that's ${num(A)} + ${num(B)}${stop ? ` + ${num(C)}` : ""} = ${num(all, 5)} m.`],
        sense: `Going at top speed the whole time, it would cover ${num(u * (t1 + t2 + t3), 4)} m. The real distance has to be less, and it is.`,
        proof: () => area((q) => (q < t1 ? (u * q) / t1 : q < t1 + t2 ? u : u - (u * (q - t1 - t2)) / t3), 0, t1 + t2 + t3, 20000),
      };
    }
    const kind = r.int(0, 1);
    if (kind === 0) {
      const n = r.pick([1, 2, 2, 3]), k = r.pick(n === 1 ? [0.6, 0.8, 1.2, 2] : n === 2 ? [0.3, 0.6, 1.2, 1.5, 3] : [0.2, 0.4, 0.8]), b = r.pick(n === 1 ? [2, 3, 5, 8] : [0, 0, 2, 3, 5, 8]), t = r.pick([2, 3, 4, 5, 6]), end = k * t ** n + b, whole = (k * t ** (n + 1)) / (n + 1), all = whole + b * t;
      const [story, most] = r.pick([["A model rocket climbs", 60], ["A drone flies faster and faster", 25], ["A sled is being pulled faster and faster", 15], ["A race car speeds up", 60]] as const), way = `${num(k)} ${pow(n)}${b ? ` + ${b}` : ""}`, c = k / (n + 1), plain = Math.abs(c - 1) < 1e-9, found = `${plain ? "" : `${num(c)} `}${pow(n + 1)}`;
      if (end > most) return null;
      return {
        question: `${story}. After t seconds its speed is ${way}, in m/s. How far does it go in the first ${t} seconds?`,
        right: { value: all, why: `The formula whose rate of change is ${way} is ${found}${b ? ` + ${b} t` : ""}. At t = ${t} that's ${num(all)} m.` },
        wrong: [
          { value: end * t, why: `${num(end)} m/s is its speed at the end. Before that it was going slower.`, mistake: "full-speed-all-the-way", work: [`${num(k)} × ${t}${n > 1 ? raised(n) : ""}${b ? ` + ${b}` : ""} = ${num(end)} m/s`, `${num(end)} × ${t} = ${num(end * t)} m`] },
          ...(n > 1 ? [{ value: ((end + b) * t) / 2, why: "Halfway between the first and last speed is the average only when the speed climbs evenly. Here it climbs slowly at first and quickly later, so the area is smaller than under a straight line.", mistake: "in-step", work: [`½ × ${t} × (${b} + ${num(end)}) = ${num(((end + b) * t) / 2)} m`] }] : []),
          { value: n * k * t ** (n - 1), why: "You went the other way and found how fast the speed is changing. Going from speed to distance, the power goes up.", mistake: "place-for-speed", work: [`${n} × ${num(k)}${n > 1 ? ` × ${t}${n > 2 ? raised(n - 1) : ""}` : ""} = ${num(n * k * t ** (n - 1))}`] },
          ...(b ? [{ value: whole, why: `You left out the ${b}. It's there for all ${t} seconds, so it adds ${b} × ${t} m.`, mistake: "one-part-only", work: [`${plain ? "" : `${num(c)} × `}${t}${raised(n + 1)} = ${num(whole)} m`] }] : []),
        ],
        typed: { unit: "m", hint: "Which formula for the distance has this speed as its rate of change? Raise the power by one, and see what number you need in front." },
        solution: [`The distance is the area under the speed, ∫ v dt, so we look for a formula whose rate of change is ${way}.`, `The rate of ${pow(n + 1)} is ${n + 1} ${pow(n)}. So ${num(k)} ${pow(n)} comes from ${found}, because the number in front has to be ${num(k)} / ${n + 1} = ${num(c)}.`, ...(b ? [`A steady ${b} m/s comes from ${b} t.`] : []), `So s = ${found}${b ? ` + ${b} t` : ""}. At t = ${t}: ${plain ? "" : `${num(c)} × `}${num(t ** (n + 1))}${b ? ` + ${b} × ${t}` : ""} = ${num(all)} m.`],
        sense: `At its final speed the whole time, it would go ${num(end * t)} m. The real distance is shorter.`,
        proof: () => area((q) => k * q ** n + b, 0, t),
      };
    }
    // How long at the top speed, when the whole distance is known?
    const t1 = pick(slowest, fastest), t3 = pick(slowest, fastest), hold = r.pick([10, 20, 30, 40, 50, 60]), way = v * hold + (v * (t1 + t3)) / 2;
    if (!t1 || !t3 || who === "An elevator") return null;
    return {
      question: `${who} goes from one ${who === "A car" || who === "A bicycle" ? "traffic light" : "stop"} to the next, ${num(way)} m away. It speeds up evenly to ${num(v)} m/s in ${t1} seconds, keeps that speed for a while, and then brakes evenly to a stop in ${t3} seconds. For how many seconds does it stay at ${num(v)} m/s?`,
      right: { value: hold, why: `The two triangles cover ${num((v * (t1 + t3)) / 2)} m. That leaves ${num(v * hold)} m at ${num(v)} m/s, which takes ${hold} s.` },
      wrong: [
        { value: way / v, why: `That would be right if it went the whole distance at ${num(v)} m/s. But it covers part of it while speeding up and braking.`, mistake: "one-part-only", work: [`${num(way)} / ${num(v)} = ${num(way / v)} s`] },
        { value: (way - v * (t1 + t3)) / v, why: "You counted the two ends at full speed. But the speed is climbing or falling there, so they cover only half as much.", mistake: "full-speed-all-the-way", work: [`${num(v)} × ${t1 + t3} = ${num(v * (t1 + t3))} m for the two ends`, `${num(way - v * (t1 + t3))} / ${num(v)} = ${num((way - v * (t1 + t3)) / v)} s`] },
        { value: v * hold, why: `${num(v * hold)} m is how far it goes at ${num(v)} m/s. The question asks how long that takes.`, mistake: "stopped-early", work: [`${num(way)} − ${num((v * (t1 + t3)) / 2)} = ${num(v * hold)}`] },
      ].filter((w) => w.value > 0),
      typed: { unit: "s", hint: "How far does it go while speeding up and while braking? It covers the rest at the steady speed." },
      solution: [`Speeding up gives a triangle: ½ × ${t1} × ${num(v)} = ${num((v * t1) / 2)} m.`, `Braking gives another one: ½ × ${t3} × ${num(v)} = ${num((v * t3) / 2)} m.`, `That leaves ${num(way)} − ${num((v * t1) / 2)} − ${num((v * t3) / 2)} = ${num(v * hold)} m for the steady stretch.`, `At ${num(v)} m/s, ${it} needs ${num(v * hold)} / ${num(v)} = ${hold} seconds for that.`],
      sense: `The whole trip takes ${t1} + ${hold} + ${t3} = ${t1 + hold + t3} seconds. That's ${num((t1 + t3) / 2)} s longer than at full speed all the way.`,
      proof: () => solve((q) => area((u) => (u < t1 ? (v * u) / t1 : u < t1 + q ? v : v - (v * (u - t1 - q)) / t3), 0, t1 + q + t3, 4000) - way, 0, 200),
    };
  },
};

const changeOfVelocity: Idea = {
  id: "change-of-velocity", name: "Acceleration is how the velocity changes", concept: true,
  spot: "You're given velocities at two moments and a time, or you're asked about the acceleration while something turns around, brakes or goes around a curve.",
  teach: [
    "Think of a bank account. The velocity is how much is in it, and the acceleration is how much is paid in or taken out every second. You can be rich while you're losing money, and you can have nothing at the very moment a payment comes in. So how much there is and how it's changing are two separate questions.",
    "Let's use some numbers. A bus is going 5 m/s, and four seconds later it's going 11 m/s. It gained 6 m/s, which is 1.5 m/s every second, and that's what 1.5 m/s² means. The 5 m/s it had at the beginning doesn't count, because it didn't gain that.",
    "Now throw a ball straight up at 20 m/s and call up plus. After a second it's going about 10 m/s, then 0, then −10, then −20. It loses about 10 m/s every second, on the way up, at the top and on the way down. The 0 isn't a pause. It's just a number the velocity passes through on its way from plus to minus.",
    "Velocity has a direction too. If you take a curve at a steady 50 km/h, the speedometer doesn't move, but the velocity arrow turns. That's also a change, so you're accelerating.",
  ],
  see: {
    demo: { module: "motion", params: { velocity: 10, acceleration: -5, time: 4 }, sliders: ["velocity", "acceleration", "time"] },
    guess: "This cart starts at 10 m/s with an acceleration of −5 m/s². At some moment it stops and turns around. What will its velocity be after 1, 2, 3 and 4 seconds? And does anything special happen to the acceleration at the turning point?",
    saw: "The velocity reads 5, 0, −5 and −10 m/s. It drops by 5 every second, even while it's passing through zero. The acceleration stays at −5 the whole time, and nothing special happens to it at the turning point.",
  },
  plan: [
    "Choose which way is plus.",
    "Write down the velocity before and after, each with its sign.",
    "Subtract before from after to get the change, and divide it by the time.",
    "Look at the sign. It tells you which way the change points, not which way the object is moving.",
    "If it's on a curve, its direction is changing, so it's accelerating even at a steady speed.",
  ],
  say: {
    ask: "How can something be standing still and accelerating at the same time?",
    points: ["Acceleration is about how the velocity is changing, not how big it is", "A ball at the top of its flight has zero velocity", "Just before that it was moving up, and just after it's moving down", "So its velocity is changing at that very moment"],
    model: "Standing still means that the velocity is zero right now. Accelerating means that the velocity is changing. At the top of its flight a ball has zero velocity, but a moment earlier it was moving up, and a moment later it's moving down. So its velocity is changing from up to down, by nearly 10 m/s every second, just like during the rest of the flight. If it stopped changing, the ball would stay up there.",
  },
  step: "Acceleration",
  make: (r, level): Made | null => {
    const [who, , fastest, v0, v1] = r.pick(RIDES.filter((x) => x[0] !== "An elevator"));
    if (level === 1 && r.chance(0.5)) {
      const from = r.int(0, v0), a = r.pick([0.5, 0.8, 1, 1.2, 1.5, 2, 2.5]), t = r.pick([2, 3, 4, 5, 6, 8, 10]), to = from + a * t;
      if (from === 1 || to > v1 + 5 || a > fastest + 0.3) return null;
      return {
        question: `${who} goes ${from ? `from ${from} m/s` : "from rest"} to ${num(to)} m/s in ${t} seconds, speeding up evenly. What is its acceleration?`,
        right: { value: a, why: `Its velocity changes by ${num(to)} − ${from} = ${num(a * t)} m/s in ${t} s, which is ${num(a)} m/s every second.` },
        wrong: [
          { value: to / t, why: `You divided the final speed by the time. But it was already going ${from} m/s at the beginning, so it didn't gain all of that.`, mistake: "one-part-only", work: [`${num(to)} / ${t} = ${num(to / t)} m/s²`] },
          { value: a * t, why: `${num(a * t)} m/s is the total gain. It took ${t} seconds, so you still need to divide.`, mistake: "stopped-early", work: [`${num(to)} − ${from} = ${num(a * t)}`] },
          { value: (to + from) / t, why: "You added the two speeds. The change is their difference.", mistake: "lost-sign", work: [`${num(to)} + ${from} = ${num(to + from)}`, `${num(to + from)} / ${t} = ${num((to + from) / t)} m/s²`] },
          { value: t / (a * t), why: "You divided the time by the change. Acceleration is how much the velocity changes every second.", mistake: "upside-down", work: [`${t} / ${num(a * t)} = ${num(1 / a)}`] },
        ],
        typed: { unit: "m/s²", hint: "How much does the velocity change? And how much of that happens each second?" },
        solution: [`The change is its velocity at the end minus its velocity at the beginning: ${num(to)} − ${from} = ${num(a * t)} m/s.`, `That took ${t} seconds, so each second it gained ${num(a * t)} / ${t} = ${num(a)} m/s.`, `So its acceleration is ${num(a)} m/s².`],
        sense: "A falling stone gains 9.8 m/s every second. Things on wheels usually gain a lot less.",
        proof: () => solve((q) => moving({ vx: from }, () => [q, 0], (b) => b.t > t - 0.005, 0.01).vx - to, -20, 20),
      };
    }
    if (level === 2 && r.chance(0.55)) {
      const bounce = r.chance(0.5), t = bounce ? r.pick([0.01, 0.02, 0.04, 0.05]) : r.pick([2, 3, 4, 5, 6]), v = bounce ? r.pick([4, 5, 6, 8, 10, 12, 15]) : r.pick([10, 12, 15, 18, 20, 25, 30]), w = bounce ? round(v * r.pick([0.5, 0.6, 0.8, 1]), 3) : r.pick([0, 0, 5, 6, 8]), after = bounce ? -w : w, a = (after - v) / t;
      if (!bounce && (w >= v || Math.abs(a) > 9)) return null;
      const [story, plusWay] = bounce ? r.pick([[`A ball flies to the right at ${v} m/s, hits a wall and bounces back to the left at ${num(w)} m/s. It touches the wall for ${t} seconds`, "right"], [`A hockey puck slides to the right at ${v} m/s, hits the boards and bounces back at ${num(w)} m/s. It touches the boards for ${t} seconds`, "right"]] as const) : r.pick([[`A car is moving forward at ${v} m/s and brakes evenly to ${w ? `${w} m/s` : "a stop"} in ${t} seconds`, "forward"], [`A motorcycle is moving forward at ${v} m/s and brakes evenly to ${w ? `${w} m/s` : "a stop"} in ${t} seconds`, "forward"]] as const);
      const show = (x: number) => ({ text: `${num(x)} m/s²`, value: x });
      return {
        question: `${story}. If ${plusWay} is plus, what is its average acceleration${bounce ? " during the hit" : ""}?`,
        right: { ...show(a), why: `After minus before is ${num(after)} − ${v} = ${num(after - v)} m/s, and that happens in ${t} s. So the acceleration is ${num(a)} m/s².` },
        wrong: [
          { ...show(-a), why: `The size is right. But the change points ${bounce ? "to the left" : "backward"}, so it needs a minus sign.`, mistake: "lost-sign", work: [`${v} ${plus(-after)} = ${num(v - after)}`, `${num(v - after)} / ${t} = ${num(-a)} m/s²`] },
          ...(bounce ? [{ ...show((w - v) / t), why: "It turned around, so its velocity afterward is negative. You counted it as if it had kept going the same way, only slower.", mistake: "lost-sign", work: [`${num(w)} − ${v} = ${num(w - v)}`, `${num(w - v)} / ${t} = ${num((w - v) / t)} m/s²`] }] : [{ ...show(-v / t), why: `It's still going ${w} m/s at the end, so it hasn't lost all of its ${v}.`, mistake: "one-part-only", work: [`−${v} / ${t} = ${num(-v / t)}`] }]),
          { ...show((after - v) * t), why: "You multiplied by the time. But the same change in less time means a larger acceleration, so you have to divide.", mistake: "upside-down", work: [`${num(after - v)} × ${t} = ${num((after - v) * t)}`] },
          { ...show(after - v), why: `That's the change in velocity, in m/s. It took ${t} seconds, so you still need to divide.`, mistake: "stopped-early", work: [`${num(after)} − ${v} = ${num(after - v)}`] },
        ],
        solution: [`Let ${plusWay} be plus. Before, the velocity is ${v} m/s, and after, it's ${num(after)} m/s.${bounce ? " The minus sign says that it's now going the other way." : ""}`, `The change is after minus before: ${num(after)} − ${v} = ${num(after - v)} m/s.`, `That takes ${t} s, so the acceleration is ${num(after - v)} / ${t} = ${num(a)} m/s².`],
        sense: bounce ? "A hit like this is over in a flash. That's why the number is so large even though the speeds aren't." : `That's ${num(Math.abs(a) / 9.8, 2)} times the 9.8 m/s² of a falling stone, ${Math.abs(a) > 6 ? "which is hard braking." : Math.abs(a) > 3 ? "which is a firm stop." : "which is gentle braking."}`,
        proof: () => solve((q) => moving({ vx: v }, () => [q, 0], (b) => b.t > t * 0.9995, t / 1000).vx - after, -5000, 5000),
      };
    }
    if (level === 3 && r.chance(0.55)) {
      const half = r.chance(0.4), story = r.pick(half ? ["A car takes a hairpin bend", "A boat goes around a buoy", "A skater turns back in a wide curve", "A cyclist makes a U-turn"] : ["A car takes a bend", "A cyclist turns a corner", "A boat goes around a buoy", "A runner turns into a side street"]), v = story.startsWith("A car") ? r.pick([10, 12, 15]) : r.pick([3, 4, 5, 6]), t = r.pick([2, 3, 4, 5, 6]), change = half ? 2 * v : v * Math.SQRT2, a = change / t, C = mid(change, (q) => q / t);
      // How hard the turn is. Tires and feet do not hold in a harder one.
      if ((v * Math.PI) / (half ? t : 2 * t) > (story.startsWith("A car") ? 7 : 5)) return null;
      return {
        question: `${story} at a steady ${v} m/s. ${t} seconds later the direction of motion is ${half ? "exactly opposite" : "at a right angle to what it was"}, and the speed is still ${v} m/s. How large is the average acceleration during these ${t} seconds?`,
        right: { value: a, why: `${half ? `It lost ${v} m/s one way and gained ${v} the other way, a change of ${2 * v} m/s.` : `The change is the arrow between two arrows of ${v} at a right angle: √(${v}² + ${v}²) = ${C} m/s.`} In ${t} s that makes ${num(a)} m/s².` },
        wrong: [
          { value: 0, why: "The speed is steady, but the direction isn't. The velocity is an arrow, and that arrow has turned.", mistake: "one-part-only", work: [`${v} − ${v} = 0`] },
          { value: v / t, why: half ? `That would only bring it to a stop. It also had to get up to ${v} m/s the other way.` : `That's only one of the two parts. It lost ${v} m/s in the old direction and gained ${v} in the new one.`, mistake: "one-part-only", work: [`${v} / ${t} = ${num(v / t)} m/s²`] },
          { value: half ? change : (2 * v) / t, why: half ? `${2 * v} m/s is the total change. It took ${t} seconds, so you still need to divide.` : `The two parts of ${v} m/s are at right angles, so you can't just add them like plain numbers.`, mistake: half ? "stopped-early" : "arrows-as-numbers", work: [`${v} + ${v} = ${2 * v} m/s`, ...(half ? [] : [`${2 * v} / ${t} = ${num((2 * v) / t)} m/s²`])] },
        ],
        typed: { unit: "m/s²", hint: "Draw the velocities before and after as two arrows starting at the same point. What do you have to add to the first to get the second?" },
        solution: [`Draw both velocities as arrows from the same point, each ${v} long, ${half ? "one to the right and one to the left" : "one to the right and one up"}.`, half ? `To get from the first to the second, it has to lose ${v} m/s and then gain ${v} m/s the other way. That's ${2 * v} m/s.` : `To get from the tip of the first to the tip of the second, you go ${v} back and ${v} up. That's √(${v}² + ${v}²) = ${C} m/s.`, `That change took ${t} seconds, so the acceleration is ${C} / ${t} = ${num(a)} m/s².`],
        sense: "The speed never changed, but if you were turning like this, you'd certainly feel it.",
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
      const [thing, turn, g] = r.pick([["A ball is thrown straight up", "at its highest point", "9.8 m/s² downward"], ["An apple is tossed straight up and caught again", "at the top", "9.8 m/s² downward"], ["A firework shell keeps coasting upward after its push is over", "at its highest point", "9.8 m/s² downward"], ["On the Moon, an astronaut throws a stone straight up", "at the top", "1.62 m/s² downward"], ["A cart rolls up a ramp without friction, stops and rolls back. On the way up its acceleration is 2 m/s² down the ramp", "at the highest point", "2 m/s² down the ramp"]] as const), ramp = thing.startsWith("A cart");
      return {
        question: `${thing}. What is its acceleration ${turn}?`,
        right: [g, `Its velocity is changing from ${ramp ? "up the ramp to down the ramp" : "up to down"}, just as quickly as at any other moment.`],
        wrong: [["Zero, because it stops for an instant", "Its velocity is zero there. But it isn't zero a moment before or a moment after, so it's changing.", "velocity-for-change"], [ramp ? "2 m/s² up the ramp" : g.replace("downward", "upward"), "Nothing is pushing it upward anymore. It still had some upward motion left from the push, and it has been losing that all the way up.", "still-pushed"]],
        solution: ["Compare a moment before with a moment after.", `Before, it's moving ${ramp ? "up the ramp" : "up"} a little, and after, it's moving down a little. So the change points ${ramp ? "down the ramp" : "down"}.`, `It changes at the same rate as during the rest of the motion: ${g}.`],
        sense: "If the acceleration became zero there and stayed zero, the object would never come back down.",
        because: `Gravity doesn't care how fast the object is moving. It pulls ${ramp ? "it down the ramp" : "downward"} just the same before, during and after the turnaround.`,
      };
    },
    (r) => {
      const way = r.chance(0.5), thing = r.pick(["A ball is thrown", "An arrow is shot", "A stone is thrown", "A tennis ball is hit"]);
      return {
        question: `${thing} straight up. ${way ? "It's still on its way up" : "It's on its way down again"}. Ignore the air. Which way does its acceleration point?`,
        right: ["Downward", way ? "It's rising more and more slowly, so its velocity is changing downward." : "It's falling faster and faster, so its velocity is changing downward."],
        wrong: way ? [["Upward, because it's moving up", "Then it would speed up on the way up, but it's slowing down.", "still-pushed"], ["It has none until it starts to fall", "It's losing 9.8 m/s every second on the way up, and that's a change too.", "velocity-for-change"]] : [["Upward, because it was sent upward", "That push is over. If something were pushing it up now, it wouldn't gain the full 9.8 m/s downward every second.", "still-pushed"], ["It has none, because falling is natural", "Its speed grows by 9.8 m/s every second. Any change in velocity is an acceleration, whatever causes it.", "velocity-for-change"]],
        solution: ["Let up be plus, and compare two velocities a second apart.", way ? "On the way up it might be going 25 m/s and then 15.2. The change is −9.8, so it points down." : "On the way down it might be going −5 m/s and then −14.8. The change is −9.8, so it points down.", "Acceleration points the way the velocity is changing, and that's down."],
        sense: "It's 9.8 m/s² downward for the whole flight: on the way up, at the top and on the way down.",
        because: "Film the flight and play it backward, and it still looks like a normal throw. So the change each second must be the same on both halves.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, moves, change, right] = r.pick([["A car is rolling backward out of a garage and brakes", "backward", "it gets slower", "Forward"], ["An elevator is going down and slows for the next floor", "down", "it gets slower", "Upward"], ["A train is moving to the left and speeds up", "to the left", "it gets faster", "To the left"], ["A diver is sinking and is slowed down by the water", "down", "it gets slower", "Upward"], ["A skater is gliding to the right and brakes", "to the right", "it gets slower", "To the left"]] as const), faster = change === "it gets faster";
      return {
        question: `${thing}. Which way does the acceleration point?`,
        right: [right, faster ? `The motion is ${moves} and getting faster, so the change points the same way.` : `The motion is ${moves} and getting slower, so the change points the other way.`],
        wrong: [[faster ? "To the right" : capital(moves), faster ? "Then the speed would be dropping, but it's growing." : "That's the direction of the motion. If the change pointed that way too, the speed would grow.", faster ? "lost-sign" : "still-pushed"], [faster ? "Nowhere, because the motion is in a straight line" : "Nowhere: braking is the opposite of accelerating", faster ? "The direction stays the same, but the speed doesn't, and that's a change in velocity." : "In physics any change in velocity is an acceleration, and that includes braking. It just points a different way.", faster ? "one-part-only" : "velocity-for-change"]],
        solution: [`First look at the motion: it's going ${moves}.`, `Then look at the change: ${change}.`, `${faster ? "When something speeds up, the change points the same way as the motion" : "When something slows down, the change points against the motion"}: ${right.charAt(0).toLowerCase() + right.slice(1)}.`],
        sense: "Ask two separate questions. Which way is the motion, and which way is it changing?",
        because: `Try some numbers, with ${moves} as minus: ${faster ? "from −10 to −15 m/s the change is −5, so it points the same way" : "from −10 to −4 m/s the change is +6, so it points the other way"}.`,
      };
    },
  ],
  3: [
    (r) => {
      const right = r.pick([["A car drives around a roundabout at a steady 30 km/h", "Its speed stays the same, but the direction of its velocity keeps changing."], ["The Moon orbits the Earth at an almost steady 1 km/s", "Its speed hardly changes, but the direction of its velocity keeps changing."], ["A cyclist rides over the top of a round hill at a steady speed", "As it goes over the top, its velocity turns from slanting up to slanting down."], ["A child is riding a merry-go-round that turns steadily", "The speed stays the same, but the direction of the velocity keeps changing."]] as const);
      const wrong = r.some([["A train rolls along a straight track at a steady 200 km/h", "It's fast, but neither its speed nor its direction is changing, so it isn't accelerating."], ["An airplane flies straight and level at 900 km/h", "It's fast, but its velocity stays the same, so it isn't accelerating."], ["A stone sinks straight down through deep water at a steady 1 m/s", "Moving downward isn't enough. Its velocity isn't changing, so it isn't accelerating."], ["An elevator goes up at a steady speed between the third and tenth floors", "Moving up isn't a change by itself. Its speed and direction stay the same here."]] as const, 2);
      return {
        question: `Which of these is accelerating? ${r.pick(["Think about what the word means in physics.", "Remember that velocity has a direction.", "Look for a velocity that's changing."])}`,
        right: [right[0], right[1]],
        wrong: wrong.map(([text, why]) => [text, why, "velocity-for-change"]),
        solution: ["Accelerating means that the velocity is changing, either its size or its direction.", "It doesn't matter how fast something is or whether it's going up or down. If it moves along a straight line at a steady speed, it isn't accelerating.", `Only one of these velocities is changing. ${right[1]}`],
        sense: "On a smooth train at 200 km/h you can calmly drink your tea. On a merry-go-round you have to hold on.",
        because: "Close your eyes and ask whether you'd feel anything. You can't feel a steady velocity, no matter how fast it is, but you can feel a turn.",
      };
    },
    (r) => {
      const [u, a, t] = r.pick([[12, 4, 5], [10, 2, 8], [15, 5, 4], [8, 2, 6], [20, 5, 6], [6, 3, 4]] as const), now = u - a * t, stop = u / a;
      return {
        question: `A cart rolls to the right at ${u} m/s. Its acceleration is a steady ${a} m/s² to the left. What is it doing after ${t} seconds?`,
        right: [`It's moving to the left at ${-now} m/s`, `${u} − ${a} × ${t} = ${num(now)} m/s. The minus sign says that it has turned around, which happened after ${num(stop)} seconds.`],
        wrong: [["It's standing still, because it has been stopped", `It stood still only for an instant, after ${num(stop)} seconds. Its velocity keeps changing, so it doesn't stay at rest.`, "velocity-for-change"], [`It's moving to the right at ${-now} m/s`, "The size is right. But the velocity has passed through zero, so the cart is now going the other way.", "lost-sign"], [`It's moving to the right at ${u + a * t} m/s`, "For that, the acceleration would have to point to the right, the same way as the motion.", "still-pushed"]],
        solution: ["Let right be plus. Then the velocity starts at +" + u + " and changes by −" + a + " m/s every second.", `In ${t} seconds it changes by −${a * t} m/s.`, `${u} − ${a * t} = ${num(now)} m/s. Below zero means it's going to the left.`],
        sense: `It was at rest for an instant after ${num(stop)} seconds, and since then it has been speeding up to the left.`,
        because: `Count second by second: ${Array.from({ length: Math.min(t, 6) + 1 }, (_, i) => num(u - a * i)).join(", ")}${t > 6 ? " and so on" : ""}. The numbers go straight through zero.`,
      };
    },
  ],
});

const steadyAcceleration: Idea = {
  id: "steady-acceleration", name: "Distances with steady acceleration",
  spot: "Something falls freely, speeds up evenly or brakes evenly, and you're asked for a time, a distance or a speed.",
  teach: [
    "Everything here comes from one idea. If the speed climbs or falls evenly, the average is halfway between the first speed and the last. The distance is that average times the time.",
    "Say a bicycle is going 6 m/s and loses 2 m/s every second. After 1, 2 and 3 seconds it's going 4, 2 and 0. So it takes 3 seconds to stop, and with an average of 3 m/s it goes 9 m. Now let it come down a hill at 12 m/s. It takes 6 seconds to stop, and the average is 6 m/s, so it goes 36 m. Twice the time at twice the average speed is four times the distance.",
    "If it starts from rest, you get the same picture the other way around. After t seconds the speed is a t, the average is half of that, and the distance is ½ a t × t = ½ a t². If it already had a speed v₀, that alone would take it v₀ t. Speeding up adds ½ a t² to that, and braking takes it away.",
    "There's a useful shortcut for braking to a stop. The time is v / a and the average speed is v / 2, so the distance is v² / 2a.",
  ],
  see: {
    demo: { module: "motion", params: { velocity: 10, acceleration: -5, time: 2 }, sliders: ["velocity", "acceleration", "time"] },
    guess: "This cart brakes from 10 m/s, losing 5 m/s every second, so it stops after 2 seconds. How far does it get? Then start it at 20 m/s with the same brakes. How long do you have to let it run, and will it go twice as far?",
    saw: "From 10 m/s it stops after 10 m. From 20 m/s it needs 4 seconds and goes 40 m, four times as far. That's why going just a little too fast matters so much on the road.",
  },
  plan: [
    "Let the direction of motion be plus. Write down v₀ and a with their signs, in meters and seconds.",
    "If you don't know the time, find it first, for example from v = v₀ + a t with v = 0 at the stop.",
    "Then find the distance: s = v₀ t + ½ a t². If it starts from rest, only the second part is left.",
    "Check it with the average: halfway between the first and last speed, times the time.",
  ],
  say: {
    ask: "Why does a car need four times the distance to stop when it's going only twice as fast?",
    points: ["The brakes take away the same amount of speed every second", "Losing twice the speed takes twice as long", "During that time, the average speed is also twice as high", "Twice the time at twice the average speed is four times the distance"],
    model: "The brakes take away the same amount of speed every second, so from twice the speed it takes twice as long to stop. During that time the car's average speed is also twice as high. Distance is average speed times time, and both of them have doubled, so it goes four times as far. From three times the speed it would go nine times as far.",
  },
  step: "Steady acceleration, start to finish",
  before: { lesson: "time-and-distance", what: "Galileo's 1, 4, 9 and 16, which come from the same rule" },
  make: (r, level): Made | null => {
    if (level === 1) {
      const [story, a, what, ts, from] = r.pick([["A stone is dropped into a well", 9.8, "deep is the well", [1, 1.5, 2, 2.5, 3], " H m deep"], ["A stone is dropped from a bridge", 9.8, "high is the bridge", [1, 1.2, 1.5, 1.8, 2, 2.4, 3], " H m high"], ["On the Moon, an astronaut drops a hammer from a cliff", 1.62, "high is the cliff", [2, 3, 4, 5, 6], " H m high"], ["On Mars a probe drops a stone from a cliff", 3.71, "high is the cliff", [2, 3, 4, 5], " H m high"], ["A nut falls from a tree", 9.8, "high did it hang", [0.8, 1, 1.2, 1.4, 1.6, 2], ", from a height of H m"]] as const), t = r.pick(ts), falls = r.chance(0.6), car = r.pick([1.5, 2, 2.5, 3, 4]), t2 = r.pick([2, 3, 4, 5, 6, 8]);
      const acc = falls ? a : car, time = falls ? t : t2, s = 0.5 * acc * time * time, back = r.chance(0.35), given = round(s);
      const [who] = r.pick([["A car"], ["A motorcycle"], ["A sports car"], ["A sled on a steep slope"]] as const);
      const right = back ? Math.sqrt((2 * given) / acc) : s;
      return {
        question: falls ? (back ? `${story}${from.replace("H", num(given))}. Falling things gain ${acc} m/s every second${acc < 9 ? " there" : ""}. Ignoring any air, how many seconds does it take to land?` : `${story}. It lands after ${num(time)} ${time === 1 ? "second" : "seconds"}. Falling things gain ${acc} m/s every second${acc < 9 ? " there" : ""}. How ${what}? Ignore any air.`) : back ? `${who} starts from rest and gains ${acc} m/s every second. How many seconds does it take to cover the first ${num(given)} m?` : `${who} starts from rest and gains ${acc} m/s every second. How far does it get in ${time} seconds?`,
        right: { value: right, why: back ? `From s = ½ a t² we get t² = 2 × ${num(given)} / ${acc} = ${num((2 * given) / acc)}, and the square root of that is ${num(right)} s.` : `½ × ${acc} × ${num(time)}² = ${num(s)} m.` },
        wrong: back ? [
          { value: (2 * given) / acc, why: "That's the square of the time. You still need to take the square root.", mistake: "stopped-early", work: [`2 × ${num(given)} / ${acc} = ${num((2 * given) / acc)}`] },
          { value: given / acc, why: `You divided the distance by ${acc}, as if that were a steady speed. But it's how much speed it gains every second.`, mistake: "place-for-speed", work: [`${num(given)} / ${acc} = ${num(given / acc)}`] },
          { value: Math.sqrt(given / acc), why: "You left out the ½. That would be right only if it had its final speed from the start.", mistake: "full-speed-all-the-way", work: [`√(${num(given)} / ${acc}) = ${num(Math.sqrt(given / acc))} s`] },
        ] : [
          { value: acc * time * time, why: `You left out the ½. ${num(acc * time)} m/s is its final speed, and it didn't have that from the start.`, mistake: "full-speed-all-the-way", work: [`${acc} × ${num(time)} = ${num(acc * time)} m/s`, `${num(acc * time)} × ${num(time)} = ${num(acc * time * time)} m`] },
          { value: 0.5 * acc * time, why: "The time has to be squared. With more time there are more seconds, and in the later ones it's also going faster.", mistake: "in-step", work: [`½ × ${acc} × ${num(time)} = ${num(0.5 * acc * time)}`] },
          { value: acc * time, why: `${num(acc * time)} m/s is how fast it's going at the end. The question asks for the distance.`, mistake: "place-for-speed", work: [`${acc} × ${num(time)} = ${num(acc * time)}`] },
        ],
        typed: { unit: back ? "s" : "m", hint: "It starts from rest and speeds up evenly, so you can use s = ½ a t²." },
        solution: back ? ["It starts from rest and speeds up evenly, so s = ½ a t².", `Solve for the time: t² = 2 s / a = 2 × ${num(given)} / ${acc} = ${num((2 * given) / acc)}.`, `The square root of that is ${secs(right)}.`] : ["It starts from rest and speeds up evenly, so its average speed is half of its final speed.", `Its final speed is ${acc} × ${num(time)} = ${num(acc * time)} m/s, so the average is ${num((acc * time) / 2)} m/s.`, `In ${num(time)} s that takes it ${num((acc * time) / 2)} × ${num(time)} = ${num(s)} m. This is what ½ a t² says.`],
        sense: back ? `At the end it's going ${num(acc * right)} m/s, so its average speed is ${num((acc * right) / 2)} m/s, and that fits with ${num(given)} m.` : `In half the time it would get only a quarter as far, ${num(s / 4)} m.`,
        proof: () => { const b = moving({}, () => [acc, 0], (q) => (back ? q.x >= given : q.t >= time - time / 20000), time / 10000); return back ? b.t : b.x; },
      };
    }
    if (level === 2) {
      const a = r.pick([4, 5, 6, 7, 8]), road = r.chance(0.5), v = road ? r.pick([36, 54, 72, 90, 108]) / 3.6 : r.pick([10, 12, 15, 20, 25, 30]), says = road ? `${num(v * 3.6)} km/h` : `${v} m/s`, kind = r.int(0, 3), who = r.pick(["A car", "A van", "A motorcycle"]);
      if (kind === 0) {
        const k = r.pick([1.5, 2, 3, 4]), s0 = r.pick([6, 8, 10, 12, 15, 20, 25]), times = k === 1.5 ? "one and a half times" : k === 2 ? "twice" : `${k} times`;
        return {
          question: `${who} brakes from a certain speed and stops after ${s0} m. With the same brakes, how many meters does it need from ${times} that speed?`,
          right: { value: s0 * k * k, why: `It takes ${num(k)} times as long, and its average speed is ${num(k)} times as high. So it goes ${num(k * k)} times as far, ${num(s0 * k * k)} m.` },
          wrong: [
            { value: s0 * k, why: `It does take ${num(k)} times as long to stop. But it also covers more ground in each of those seconds.`, mistake: "in-step", work: [`${s0} × ${num(k)} = ${num(s0 * k)} m`] },
            { value: s0, why: "The brakes are the same, that's true, but now there's more speed to get rid of.", mistake: "one-part-only" },
            { value: k * k, why: `${num(k * k)} is how many times as far it goes. The question asks for the distance in meters.`, mistake: "stopped-early", work: [`${num(k)} × ${num(k)} = ${num(k * k)}`] },
          ],
          typed: { unit: "m", hint: "How many times as long does it brake? And how many times as high is its average speed during that time?" },
          solution: ["The brakes take away the same amount of speed every second.", `So from ${num(k)} times the speed, it takes ${num(k)} times as long to stop.`, `Its average speed is also ${num(k)} times as high. Distance is average speed times time, so it goes ${num(k)} × ${num(k)} = ${num(k * k)} times as far.`, `${num(k * k)} × ${s0} = ${num(s0 * k * k)} m.`],
          sense: "Going a little too fast makes the stopping distance a lot longer.",
          proof: () => { const run = (u: number) => moving({ vx: u }, () => [-1, 0], (b) => b.vx <= 0, 0.01).x; return s0 * (run(10 * k) / run(10)); },
        };
      }
      if (kind === 1) {
        const u = r.pick([4, 5, 8, 10, 12, 15]), gain = r.pick([0.5, 1, 1.5, 2, 2.5]), t = r.pick([2, 4, 5, 6, 8, 10]), s = u * t + 0.5 * gain * t * t;
        if (u + gain * t > 35) return null;
        return {
          question: `${who} is already going ${u} m/s when it starts to speed up evenly, by ${gain} m/s every second. How far does it go in the next ${t} seconds?`,
          right: { value: s, why: `It would have gone ${u} × ${t} = ${u * t} m anyway, and speeding up adds ½ × ${gain} × ${t}² = ${num(0.5 * gain * t * t)} m. That makes ${num(s)} m.` },
          wrong: [
            { value: 0.5 * gain * t * t, why: `That's only the extra distance from speeding up. It was already going ${u} m/s at the beginning.`, mistake: "one-part-only", work: [`½ × ${gain} × ${t}² = ${num(0.5 * gain * t * t)} m`] },
            { value: (u + gain * t) * t, why: "You used the final speed for the whole time, but it only got there at the end.", mistake: "full-speed-all-the-way", work: [`${u} + ${gain} × ${t} = ${num(u + gain * t)} m/s`, `${num(u + gain * t)} × ${t} = ${num((u + gain * t) * t)} m`] },
            { value: u + gain * t, why: `${num(u + gain * t)} m/s is its speed at the end. The question asks for the distance.`, mistake: "place-for-speed", work: [`${u} + ${num(gain * t)} = ${num(u + gain * t)}`] },
          ],
          typed: { unit: "m", hint: "How far would it go without speeding up? And how much does speeding up add?" },
          solution: [`Without speeding up it would go ${u} × ${t} = ${u * t} m.`, `Speeding up adds ½ a t² = ½ × ${gain} × ${t}² = ${num(0.5 * gain * t * t)} m.`, `Together that's ${num(s)} m.`, `We can check that. It ends up at ${num(u + gain * t)} m/s, so its average speed is ${num(u + (gain * t) / 2)} m/s, and ${num(u + (gain * t) / 2)} × ${t} = ${num(s)}.`],
          sense: `It has to be more than ${u * t} m, because it sped up, and less than ${num((u + gain * t) * t)} m, because it wasn't going that fast the whole time.`,
          proof: () => area((q) => u + gain * q, 0, t),
        };
      }
      const t = v / a, s = (v * v) / (2 * a), raw = v * 3.6, T = mid(t, (q) => (v / 2) * q);
      return {
        question: `${who} is going ${says} when it brakes, losing ${a} m/s every second. How many meters does it need to stop?`,
        right: { value: s, why: `${road ? `${says} is ${num(v)} m/s. ` : ""}It stops after ${num(v)} / ${a} = ${T} s, and its average speed is ${num(v / 2)} m/s, so it goes ${num(s)} m.` },
        wrong: [
          ...(road ? [{ value: (raw * raw) / (2 * a), why: "You used the km/h as if they were m/s. Divide by 3.6 first.", mistake: "mixed-units", work: [`${num(raw)} / ${a} = ${mid(raw / a, (q) => 0.5 * raw * q)} s`, `½ × ${num(raw)} × ${mid(raw / a, (q) => 0.5 * raw * q)} = ${num((raw * raw) / (2 * a))} m`] }] : []),
          { value: v * t, why: `It was going ${num(v)} m/s only at the first moment. Its average speed is half of that.`, mistake: "full-speed-all-the-way", work: [`${num(v)} / ${a} = ${mid(t, (q) => v * q)} s`, `${num(v)} × ${mid(t, (q) => v * q)} = ${num(v * t)} m`] },
          { value: t, why: `${num(t)} s is the time it takes to stop. How far does it go in that time?`, mistake: "stopped-early", work: [`${num(v)} / ${a} = ${num(t)}`] },
          { value: v * t + 0.5 * a * t * t, why: "The brakes work against the motion, so you have to subtract their part.", mistake: "lost-sign", work: [`${num(v * t, 5)} + ${num(0.5 * a * t * t, 5)} = ${num(v * t + 0.5 * a * t * t)} m`] },
        ],
        typed: { unit: "m", hint: `${road ? "First convert the km/h to m/s. " : ""}When does the speed reach zero? And what's the average speed until then?` },
        solution: [...(road ? [`${says} is ${num(raw)} / 3.6 = ${num(v)} m/s.`] : []), `It loses ${a} m/s every second, so it stops after ${num(v)} / ${a} = ${T} seconds.`, `Its speed falls evenly from ${num(v)} to 0, so the average is ${num(v / 2)} m/s.`, `${num(v / 2)} × ${T} = ${num(s)} m. With the formula: ${num(v)} × ${T} − ½ × ${a} × ${T}² gives the same.`],
        sense: a <= 5 ? "That's about as hard as you can brake on a wet road." : "That's a hard stop on a dry road.",
        proof: () => moving({ vx: v }, () => [-a, 0], (b) => b.vx <= 0, t / 10000).x,
      };
    }
    const kind = r.int(0, 2);
    if (kind === 0) {
      const v = r.pick([10, 15, 20, 25, 30]), lag = r.pick([0.6, 0.8, 1, 1.2, 1.5, 2]), a = r.pick([5, 6, 7, 8]), roll = v * lag, brake = (v * v) / (2 * a), kmh = v * 3.6, who = r.pick([...(v > 15 ? [] : ["a child runs into the road"]), "a deer steps onto the road", "a tree falls across the road", "the truck ahead loses a box"]), phone = lag >= 1.5;
      return {
        question: `You're driving at ${num(kmh)} km/h when ${who}. It takes ${lag === 1 ? "one second" : `${lag} seconds`} until your foot is on the brake${phone ? ", because you were looking at your phone" : ""}. Then the car loses ${a} m/s every second. How many meters does it go in all, from the moment you could have seen the danger?`,
        right: { value: roll + brake, why: `${num(kmh)} km/h is ${v} m/s. Before you brake, the car goes ${v} × ${lag} = ${num(roll)} m, and braking adds ${v}² / (2 × ${a}) = ${num(brake)} m.` },
        wrong: [
          { value: brake, why: `That's only the braking. Before that, the car kept going at full speed for ${secs(lag)}.`, mistake: "one-part-only", work: [`${v}² / (2 × ${a}) = ${num(brake)} m`] },
          { value: (v * (lag + v / a)) / 2, why: `The average speed is ${num(v / 2)} m/s only while you're braking. Before that, the car is going the full ${v} m/s.`, mistake: "one-part-only", work: [`${num(v / 2)} × (${lag} + ${mid(v / a, (q) => (v / 2) * (lag + q))}) = ${num((v * (lag + v / a)) / 2)} m`] },
          { value: v * (lag + v / a), why: "You used the full speed for the whole time. But while you're braking, it drops to zero.", mistake: "full-speed-all-the-way", work: [`${v} × (${lag} + ${mid(v / a, (q) => v * (lag + q))}) = ${num(v * (lag + v / a))} m`] },
          { value: kmh * lag + (kmh * kmh) / (2 * a), why: "You used the km/h as if they were m/s. Divide by 3.6 first.", mistake: "mixed-units", work: [`${num(kmh)} × ${lag} = ${num(kmh * lag)}`, `${num(kmh)}² / (2 × ${a}) = ${num((kmh * kmh) / (2 * a))}`, `Together ${num(kmh * lag + (kmh * kmh) / (2 * a))}`] },
        ],
        typed: { unit: "m", hint: "There are two stretches, first at full speed and then braking. Work out each one and add them." },
        solution: [`${num(kmh)} km/h is ${v} m/s.`, `At first nothing slows the car down, so it goes ${v} × ${lag} = ${num(roll)} m.`, `Then it brakes and stops after ${v} / ${a} = ${num(v / a)} s, with an average speed of ${num(v / 2)} m/s. That's ${num(brake)} m.`, `Altogether it's ${num(roll)} + ${num(brake)} = ${num(roll + brake)} m.`],
        sense: `${num((100 * roll) / (roll + brake), 2)}% of that distance is gone before the brakes even start to work.`,
        proof: () => { const b = moving({ vx: v }, (q) => [q.t < lag ? 0 : -a, 0], (q) => q.vx <= 0, 0.0005); return b.x; },
      };
    }
    if (kind === 1) {
      const a = r.pick([1.5, 2, 2.5, 3, 4]), ask = r.chance(0.5), [slow, quick] = r.pick([["a truck", "a car"], ["a bus", "a motorcycle"], ["a cyclist", "a car"]] as const), u = slow === "a cyclist" ? r.pick([6, 7, 8, 9]) : r.pick([10, 11, 12, 13, 14, 15]), T = (2 * u) / a, second = quick.replace("a ", "the ");
      return {
        question: `At a green light ${slow} passes at a steady ${u} m/s. At the same moment ${quick} starts from rest right beside it and gains ${a} m/s every second. ${ask ? `How fast is ${second} going when it catches up?` : `After how many seconds does ${second} catch up?`}`,
        right: { value: ask ? 2 * u : T, why: `They've gone equally far when ${u} t = ½ × ${a} t². That's after ${num(T)} s, and by then ${second} is going ${a} × ${num(T)} = ${2 * u} m/s.` },
        wrong: ask ? [
          { value: u, why: `At ${u} m/s it's only as fast as the other one. It was slower the whole time before that, so it's still behind.`, mistake: "place-for-speed", work: [`${u} m/s, as fast as the other`] },
          { value: T, why: `${num(T)} s is when it catches up. The question asks for its speed.`, mistake: "stopped-early", work: [`2 × ${u} / ${a} = ${num(T)}`] },
          { value: u + a, why: "It speeds up for more than one second before it catches up. First find out when they've gone equally far.", mistake: "one-part-only", work: [`${u} + ${a} = ${num(u + a)}`] },
        ] : [
          { value: u / a, why: `After ${num(u / a)} s they're equally fast. But ${second} was slower until then, so it's still behind.`, mistake: "place-for-speed", work: [`${u} / ${a} = ${num(u / a)} s`] },
          { value: 2 * u, why: `${2 * u} m/s is how fast it's going by then. The question asks for the time.`, mistake: "stopped-early", work: [`${a} × ${num(T)} = ${2 * u}`] },
          { value: a / u, why: "You divided the wrong way around. If it speeds up more quickly, it should catch up sooner.", mistake: "upside-down", work: [`${a} / ${u} = ${num(a / u)}`] },
        ],
        typed: { unit: ask ? "m/s" : "s", hint: "Catching up means they've gone equally far, not that they're equally fast. Write down both distances after t seconds." },
        solution: [`In t seconds ${slow.replace("a ", "the ")} goes ${u} t meters, and ${second} goes ½ × ${a} t² meters.`, `They're side by side again when ${u} t = ½ × ${a} t².`, `Divide by t: ${u} = ${a === 2 ? "" : `${num(a / 2)} `}t, so t = ${num(T)} seconds.`, `By then ${second} is going ${a} × ${num(T)} = ${2 * u} m/s.`],
        sense: "It has to be going exactly twice as fast at that moment. It started from rest, so its average is half of its final speed, and the two averages have to be equal.",
        proof: () => { const b = moving({}, () => [a, 0], (q) => q.t > 0.01 && q.x >= u * q.t, T / 10000); return ask ? b.vx : b.t; },
      };
    }
    const [thing, place, speeds, ways] = r.pick([["A train reaches the end of its line", "runs into a buffer", [3, 4, 5, 6], [2, 3, 4, 5, 6]], ["A plane lands on a carrier", "is caught by a cable", [55, 60, 65, 70], [90, 100, 110]], ["A car drives", "brakes hard", [10, 15, 20, 25, 30], [10, 15, 20, 25, 30, 40, 50, 60, 70, 80]], ["A sled reaches the end of its run", "is slowed down by snow", [15, 20, 25, 30], [30, 40, 50, 60, 80]]] as const), v = r.pick(speeds), s = r.pick(ways), a = (v * v) / (2 * s), g = a / 9.8, T = mid((2 * s) / v, (q) => v / q);
    if (a > 30 || a < 1.5 || (thing === "A car drives" && (a > 9 || a < 5))) return null;
    return {
      question: `${thing} at ${v} m/s, ${place}, and stops within ${s} m. If it slows down evenly, how much speed does it lose every second?`,
      right: { value: a, why: `Its average speed is ${num(v / 2)} m/s, so it takes ${T} s to cover the ${s} m. In that time it loses ${v} m/s, which is ${num(a)} m/s every second.` },
      wrong: [
        { value: (v * v) / s, why: `You used ${v} m/s all the way to the end. Its average speed is only half of that, so it takes twice as long.`, mistake: "full-speed-all-the-way", work: [`${s} / ${v} = ${mid(s / v, (q) => v / q)} s`, `${v} / ${mid(s / v, (q) => v / q)} = ${num((v * v) / s)} m/s²`] },
        { value: (2 * s) / v, why: `${num((2 * s) / v)} s is how long it takes. In that time it loses all of its ${v} m/s.`, mistake: "stopped-early", work: [`${s} / ${num(v / 2)} = ${num((2 * s) / v)}`] },
        { value: v / s, why: `You divided by the meters. But the question asks how much it loses every second, not every meter.`, mistake: "place-for-speed", work: [`${v} / ${s} = ${num(v / s)}`] },
      ],
      typed: { unit: "m/s²", hint: "What's its average speed while it's stopping? With that and the distance, you can find the time." },
      solution: [`Its speed falls evenly from ${v} to 0, so its average speed is ${num(v / 2)} m/s.`, `At ${num(v / 2)} m/s, ${s} m takes ${s} / ${num(v / 2)} = ${T} s.`, `It loses ${v} m/s in that time, so every second it loses ${v} / ${T} = ${num(a)} m/s.`],
      sense: `${Math.abs(g - 1) < 0.06 ? "That's about as much as a falling stone gains." : `That's ${num(g, 2)} times as much as a falling stone gains.`} ${g > 1 ? "It's a very hard stop." : "You'd have to hold on."}`,
      proof: () => solve((q) => moving({ vx: v }, () => [-q, 0], (b) => b.vx <= 0, v / q / 2000).x - s, 0.5, 200),
    };
  },
};

const twoMotions: Idea = {
  id: "two-motions", name: "Sideways and down at the same time", concept: true,
  spot: "Something flies off sideways or gets thrown, and you're asked when it lands, how far it gets, how fast it's going or what its path looks like.",
  teach: [
    "Imagine filming a ball that rolls off a table while the Sun is straight overhead. The first time you watch, look only at its shadow on the floor. The shadow moves along steadily, just as fast as the ball was rolling on the table. The second time, look only at how high the ball is. It drops exactly like a stone you let go of. So there are two simple motions here, and neither one affects the other.",
    "So make two lists. Sideways, the speed u stays the same, so x = u t. Downward, it starts from rest and gains 9.8 m/s every second, so the drop is 4.9 t². The only number that appears in both lists is the time.",
    "At any moment the ball has both velocities at once. If it's going 8 m/s sideways and 15 m/s down, it's moving along a slanted line at √(8² + 15²) = 17 m/s.",
    "So what does the path look like? Mark off equal steps sideways. They take equal times, so the drops go as 1, 4, 9, 16, and that's a parabola. You can also take the time from the first list, t = x / u, and put it into the second, which gives a drop of 4.9 x² / u². So if the ball goes twice as fast, it has dropped only a quarter as much at the same distance.",
  ],
  see: {
    demo: { module: "projectile", params: { angle: 60, speed: 20, airDensity: 0 }, sliders: ["angle", "speed"] },
    guess: "There's no air here. At 60° and 20 m/s, how far does the ball go, and how long is it in the air? Now launch it at 30°, just as fast. Which of the two goes farther, and which one stays up longer?",
    saw: "Both land 35.3 m away. But the steep one is in the air for 3.5 seconds, and the flat one for only 2. The steep one has more time but less sideways speed, the flat one has less time but more sideways speed, and it balances out exactly.",
  },
  plan: [
    "Make two lists, sideways and down, and put every number in one of them.",
    "Sideways nothing changes: x = u t.",
    "Downward it starts from rest and speeds up: v = g t, and the drop is ½ g t².",
    "Find the time from whichever list tells you enough, and use it in the other one.",
    "For the overall speed, combine the two parts: square, add, take the square root.",
  ],
  say: {
    ask: "You throw a ball perfectly level and very hard. Why doesn't it stay up longer than one you just let go of?",
    points: ["Both start with no downward speed", "Gravity adds the same downward speed to both every second", "No part of the sideways speed points up", "Both reach the floor at the same moment, far apart"],
    model: "To stay up longer, it would need something to hold it up, and sideways speed doesn't do that. Both balls start with no downward speed, and gravity gives each of them another 9.8 m/s every second. So at every moment they're at the same height, and they reach the floor together. Throwing it hard only means that it gets farther away while it falls.",
  },
  step: "Two motions at once",
  make: (r, level): Made | null => {
    const low = level === 1 && r.chance(0.5), [thing, place, fall] = low ? r.pick([["A marble", "a table", [0.38, 0.4]], ["A toy car", "a shelf", [0.5, 0.6]], ["A pea", "a tray", [0.4, 0.5]], ["A coin", "a counter", [0.42, 0.45]]] as const) : r.pick([["A stone", "a cliff", [1, 1.5, 2, 2.5, 3, 4]], ["A ball", "a tower", [1, 1.5, 2, 2.5, 3]], ["A pebble", "a bridge", [1, 1.5, 2, 2.5]], ["A sandbag", "a drifting balloon", [1.5, 2, 2.5, 3, 4]], ["A snowball", "a ridge", [1, 1.5, 2, 3]]] as const);
    if (level === 1 && r.chance(0.5)) {
      const u = low ? r.pick([0.5, 0.8, 1, 1.5, 2, 3]) : r.pick([4, 5, 6, 8, 10, 12, 15]), t = r.pick(fall), across = r.chance(0.5), x = u * t, drop = 4.9 * t * t, answer = across ? x : drop;
      return {
        question: `${thing} leaves ${place} exactly sideways at ${num(u)} m/s and lands ${t === 1 ? "1 second" : `${num(t)} seconds`} later. ${across ? "How far sideways does it go" : "How far does it fall"} in that time, if we ignore the air?`,
        right: { value: answer, why: across ? `Nothing changes its sideways speed, so it goes ${num(u)} × ${num(t)} = ${num(x)} m.` : `Downward it starts from rest, so it falls ½ × 9.8 × ${num(t)}² = ${num(drop)} m. The ${num(u)} m/s makes no difference to that.` },
        wrong: across ? [
          { value: drop, why: `That's how far it falls. Sideways it moves at a steady ${num(u)} m/s.`, mistake: "sideways-holds-up", work: [`½ × 9.8 × ${num(t)}² = ${num(drop)} m`] },
          { value: x / 2, why: `The ½ belongs to the fall, where the speed grows from zero. Sideways it's going ${num(u)} m/s from beginning to end.`, mistake: "sideways-holds-up", work: [`½ × ${num(u)} × ${num(t)} = ${num(x / 2)} m`] },
          { value: x + drop, why: "You added the distance down to the distance sideways. They point in different directions, and the question asks only for the sideways one.", mistake: "arrows-as-numbers", work: [`${num(x)} + ${num(drop)} = ${num(x + drop)} m`] },
        ] : [
          { value: x, why: `That's how far it goes sideways. Downward it starts with no speed at all and gains 9.8 m/s every second.`, mistake: "sideways-holds-up", work: [`${num(u)} × ${num(t)} = ${num(x)} m`] },
          { value: 2 * drop, why: `You left out the ½. It's going ${num(9.8 * t)} m/s downward at the end, but not the whole time.`, mistake: "full-speed-all-the-way", work: [`9.8 × ${num(t)}² = ${num(2 * drop)} m`] },
          { value: x + drop, why: `You included the ${num(u)} m/s. But that points sideways, so it doesn't take it any lower.`, mistake: "sideways-holds-up", work: [`${num(u)} × ${num(t)} + ${num(drop)} = ${num(x + drop)} m`] },
        ],
        typed: { unit: "m", hint: `${across ? "Does anything speed it up or slow it down sideways?" : "How far would a stone fall in this time if you just let it go?"}` },
        solution: [`Make two lists. Sideways it's going ${num(u)} m/s, and nothing changes that. Downward it starts from rest and gains 9.8 m/s every second.`, across ? `The question is about the first list: distance = speed × time.` : `The question is about the second list: drop = ½ g t².`, across ? `${num(u)} × ${num(t)} = ${num(x)} m.` : `½ × 9.8 × ${num(t)}² = 4.9 × ${num(t * t)} = ${num(drop)} m.`],
        sense: across ? `Meanwhile it falls ${num(drop)} m, no matter how fast it's going sideways.` : `If you had just let it go, it would have fallen exactly as far in this time.`,
        proof: () => { const b = moving({ vx: u }, () => [0, -9.8], (q) => q.t >= t - t / 20000, t / 10000); return across ? b.x : -b.y; },
      };
    }
    if (level === 2 && r.chance(0.65)) {
      const [u, w, v] = r.pick(([[15, 20, 25], [5, 12, 13], [20, 15, 25], [8, 15, 17], [10, 24, 26], [12, 16, 20], [21, 20, 29], [6, 8, 10], [9, 12, 15], [24, 10, 26], [16, 12, 20], [7, 24, 25], [30, 40, 50]] as const).filter(([across]) => across <= (thing === "A sandbag" ? 12 : 30))), exact = r.chance(0.5), t = exact ? w / 10 : r.pick([0.5, 1, 1.5, 2, 2.5, 3]), g = exact ? 10 : 9.8, down = g * t, speed = exact ? v : Math.hypot(u, down);
      return {
        question: `${thing} leaves ${place} exactly sideways at ${u} m/s. Use g = ${g} m/s² and ignore the air. How fast is it going after ${t === 1 ? "one second" : `${num(t)} seconds`}, while it's still falling?`,
        right: { value: speed, why: `It's still going ${u} m/s sideways, and it has gained ${g} × ${num(t)} = ${num(down)} m/s downward. √(${u}² + ${num(down)}²) = ${num(speed)} m/s.` },
        wrong: [
          { value: u + down, why: "The two speeds are at right angles, so you can't just add them like plain numbers.", mistake: "arrows-as-numbers", work: [`${u} + ${num(down)} = ${num(u + down)} m/s`] },
          { value: down, why: `That's only the downward part. It's still going ${u} m/s sideways as well.`, mistake: "one-part-only", work: [`${g} × ${num(t)} = ${num(down)} m/s`] },
          { value: u, why: "It's true that the sideways part hasn't changed, but it has gained downward speed as well.", mistake: "one-part-only", work: [`Still ${u} m/s`] },
          { value: speed * speed, why: `${num(speed * speed)} is the square of the speed. You still need to take the square root.`, mistake: "stopped-early", work: [`${u}² + ${num(down)}² = ${num(speed * speed)}`] },
        ],
        typed: { unit: "m/s", hint: "How fast is it going sideways now, and how fast downward? How do you combine two speeds at right angles?" },
        solution: [`Nothing pushes it sideways, so that part is still ${u} m/s.`, `Downward it started from zero and gained ${g} m/s every second: ${g} × ${num(t)} = ${num(down)} m/s.`, `The two are at right angles, so we square and add: ${u}² + ${num(down)}² = ${num(speed * speed)}.`, `The square root of that is ${num(speed)} m/s.`],
        sense: `It has to be more than each of the two parts and less than their sum, ${num(u + down)}.`,
        // Another way: energy. What it has lost in height has gone into the square of the speed.
        proof: () => { const b = moving({ vx: u }, () => [0, -g], (q) => q.t >= t - t / 20000, t / 10000); return Math.sqrt(u * u - 2 * g * b.y); },
      };
    }
    if (level === 3 && r.chance(0.85)) {
      if (r.chance(0.5)) {
        // All of these arrive less than a meter lower, so that nothing hits the ground on the way.
        const [who, d, us] = r.pick([["A dart is thrown at a board", 2.4, [10, 12, 14, 16, 18]], ["An arrow is shot at a target", 18, [45, 50, 55, 60, 65]], ["An arrow is shot at a target", 25, [60, 65, 70]], ["A ball is thrown at a tin can on a wall", 6, [15, 18, 20, 25]], ["A hockey puck flies toward the goal", 8, [30, 35, 40]], ["A tennis ball is hit at a mark on a wall", 12, [30, 35, 40, 45]], ["A paintball flies toward a post", 25, [60, 70, 80, 90]]] as const), u = r.pick(us), t = d / u, drop = 4.9 * t * t, T = mid(t, (q) => 4.9 * q * q);
        return {
          question: `${who} ${num(d)} m away. It starts out exactly level at ${u} m/s, aimed straight at the middle. How many centimeters below the middle does it arrive? Ignore the air.`,
          right: { value: drop * 100, why: `It takes ${num(d)} / ${u} = ${T} s to get there, and in that time it falls 4.9 × ${T}² = ${num(drop)} m. That's ${num(drop * 100)} cm.` },
          wrong: [
            { value: 200 * drop, why: "You left out the ½. It starts with no downward speed, so it's slower than its final downward speed the whole way.", mistake: "full-speed-all-the-way", work: [`9.8 × ${mid(t, (q) => 9.8 * q * q)}² = ${num(2 * drop)} m, or ${num(200 * drop)} cm`] },
            { value: 490 * t, why: "The time has to be squared. In twice the time, things fall four times as far.", mistake: "in-step", work: [`4.9 × ${mid(t, (q) => 4.9 * q)} = ${num(4.9 * t)} m, or ${num(490 * t)} cm`] },
            { value: 490 * d, why: "You put the distance where the time belongs. First find out how long it takes to get there.", mistake: "place-for-speed", work: [`4.9 × ${num(d)} = ${num(4.9 * d)} m, or ${num(490 * d)} cm`] },
            { value: drop, why: "That's in meters. The question asks for centimeters.", mistake: "mixed-units", work: [`4.9 × ${T}² = ${num(drop)} m`] },
          ],
          typed: { unit: "cm", hint: "The sideways list gives you the time. The downward list then tells you how far it falls in that time." },
          solution: [`Sideways: at a steady ${u} m/s, ${num(d)} m takes ${num(d)} / ${u} = ${T} s.`, `Down: starting from rest, it falls ½ × 9.8 × t² = 4.9 × ${T}² = ${num(drop)} m.`, `In centimeters that's ${num(drop * 100)}.`, "You can also do it in one line: the drop is g x² / (2 u²), and that's the parabola."],
          sense: "That's why you aim a little high. At twice the speed it would drop only a quarter as much.",
          proof: () => -moving({ vx: u }, () => [0, -9.8], (b) => b.x >= d, t / 5000).y * 100,
        };
      }
      const [who, gap, h] = r.pick([["A motorcyclist wants to jump over a ditch", 8, 1.5], ["A stunt driver wants to jump over a river", 12, 2.5], ["A skater wants to jump over a gap", 3, 1.2], ["A deer jumps over a brook", 4, 0.8], ["A cyclist wants to jump over a trench", 5, 1], ["Someone wants to throw a stone across a moat", 15, 6]] as const), d = gap + r.pick([0, 0.5, 1]), drop = round(h * r.pick([0.8, 1, 1.2, 1.5]), 3), t = Math.sqrt((2 * drop) / 9.8), u = d / t, T = mid(t, (q) => d / q, 4);
      return {
        question: `${who} that is ${num(d)} m wide. The other side is ${num(drop)} m lower, and the motion starts exactly level. What's the lowest speed that works? Ignore the air.`,
        right: { value: u, why: `Falling ${num(drop)} m takes √(2 × ${num(drop)} / 9.8) = ${T} s. To cover ${num(d)} m in that time, the speed has to be ${num(d)} / ${T} = ${num(u)} m/s.` },
        wrong: [
          { value: Math.sqrt(2 * 9.8 * drop), why: "That's the downward speed at the end of the fall. The question asks for the sideways speed.", mistake: "sideways-holds-up", work: [`√(2 × 9.8 × ${num(drop)}) = ${num(Math.sqrt(2 * 9.8 * drop))} m/s`] },
          { value: t, why: `${num(t)} s is the time in the air. What speed does it take to get across in that time?`, mistake: "stopped-early", work: [`√(2 × ${num(drop)} / 9.8) = ${num(t)}`] },
          { value: d / ((2 * drop) / 9.8), why: "You left out the square root, so the time came out wrong. The drop grows with the square of the time.", mistake: "in-step", work: [`2 × ${num(drop)} / 9.8 = ${mid((2 * drop) / 9.8, (q) => d / q)}`, `${num(d)} / ${mid((2 * drop) / 9.8, (q) => d / q)} = ${num(round(d / ((2 * drop) / 9.8)))} m/s`] },
          { value: d / Math.sqrt(drop / 9.8), why: "You left out the ½ in ½ g t², so the time in the air came out too short.", mistake: "full-speed-all-the-way", work: [`√(${num(drop)} / 9.8) = ${mid(Math.sqrt(drop / 9.8), (q) => d / q, 4)} s`, `${num(d)} / ${mid(Math.sqrt(drop / 9.8), (q) => d / q, 4)} = ${num(d / Math.sqrt(drop / 9.8))} m/s`] },
        ],
        typed: { unit: "m/s", hint: "How long does it take to fall that far? That's all the time there is to get across." },
        solution: [`Down: ${num(drop)} = ½ × 9.8 × t², so t² = 2 × ${num(drop)} / 9.8 = ${num((2 * drop) / 9.8, 4)} and t = ${T} s.`, `Sideways: that leaves ${T} s to cover ${num(d)} m at a steady speed.`, `${num(d)} / ${T} = ${num(u)} m/s.`],
        sense: `That's ${num(u * 3.6, 2)} km/h. In real life you'd start out slightly upward, which gives you more time.`,
        proof: () => solve((q) => moving({ vx: q }, () => [0, -9.8], (b) => b.x >= d, d / q / 2000).y + drop, u / 4, u * 4),
      };
    }
    return flightCases(r, level);
  },
};

const flightCases = fromCases({
  1: [
    (r) => {
      const [a, b, how] = r.pick([["a bullet that is fired level", "a bullet that is dropped right beside the barrel", "from the same height at the same moment"], ["a ball that is flicked off a table", "a ball that is nudged just over the edge", "at the same moment"], ["a stone that is thrown level from a tower", "a stone that is dropped right beside it", "at the same moment"], ["a skateboard that shoots off a ledge", "a cap that slips off the same ledge", "at the same moment"]] as const);
      return {
        question: `Compare ${a} with ${b}. Both start ${how}. The ground is level, and we ignore the air. Which one reaches the ground first?`,
        right: ["Both at the same time", "Both start with no downward speed and gain it at the same rate. Moving sideways doesn't change that."],
        wrong: [["The second one, because its path is shorter", "Its path is shorter, but the first one also moves faster along its path. If you compare only their heights, they're equal at every moment.", "sideways-holds-up"], ["The first one, because it's faster", "It's faster sideways, but that doesn't get it to the ground any sooner.", "sideways-holds-up"]],
        solution: ["Look only at the downward motion. At the start, neither one has any downward speed.", "Gravity gives each of them another 9.8 m/s downward every second.", "So they're at the same height at every moment, and they land together."],
        sense: "You can try it with two coins at the edge of a table. You'll hear a single click.",
        because: "Imagine moving along beside the first one, just as fast as it goes sideways. From there you'd see it fall straight down, just like the second one.",
      };
    },
    (r) => {
      const k = r.pick([2, 3, 5]), times = k === 2 ? "twice" : `${k} times`, [thing, from] = r.pick([["a marble", "a table"], ["a ball", "a flat roof"], ["a stone", "a cliff"], ["a toy car", "a shelf"]] as const);
      return {
        question: `You roll ${thing} off ${from} ${times} as fast as before. What happens to the time in the air and to how far it goes sideways, if we ignore the air?`,
        right: [`The time stays the same, and it goes ${times} as far`, "The fall takes as long as before, and in that time it covers more ground."],
        wrong: [[`Both are ${times} as large as before`, "You're right about the distance. But moving sideways can't make a fall last any longer.", "sideways-holds-up"], [`The time gets shorter, and it goes just as far as before`, "Going faster sideways doesn't make it fall any faster. And in the same time it gets farther.", "sideways-holds-up"]],
        solution: ["Down: it starts from rest at the same height, so the fall takes just as long as before.", `Sideways: it's going ${times} as fast for the same time.`, `So it goes ${times} as far.`],
        sense: "It gets so far that it seems to stay up longer, but a stopwatch would show the same time.",
        because: "The formula for the drop, ½ g t², doesn't contain the sideways speed at all. So the same drop takes the same time.",
      };
    },
  ],
  2: [
    (r) => {
      const [thing, how] = r.pick([["A ball", "is thrown upward at an angle"], ["A stream of water", "shoots out of a hose, upward at an angle"], ["A football", "is kicked upward at an angle"], ["A frog", "jumps upward at an angle"]] as const);
      return {
        question: `${thing} ${how}. Ignore the air. What is true at the highest point?`,
        right: ["It's still moving sideways, and its acceleration points down", "Only the up-and-down part of its velocity is zero there. The sideways part never changed, and gravity never paused."],
        wrong: [["It's standing still for an instant", "That's true only for something thrown straight up. Here it's still moving sideways.", "one-part-only"], ["It's still moving sideways, but its acceleration is zero there", "Its path is just bending over from up to down, so its velocity is changing.", "velocity-for-change"]],
        solution: ["There are two motions. Up and down, it rises, stops rising and starts to fall, so that part of its velocity is zero at the top.", "Nothing pushes it sideways, so that part is as large as it was at the start.", "Gravity acts the whole time, so its acceleration is 9.8 m/s² downward, even at the top."],
        sense: "It's slowest at the top, but it doesn't stand still there.",
        because: "If it stopped at the top, it would fall straight down from there. Instead it comes down along the other half of the arch.",
      };
    },
    (r) => {
      const who = r.pick(PEOPLE), [ride, v] = r.pick([["on a train", "30 m/s"], ["on a ship", "8 m/s"], ["in an open car", "15 m/s"], ["on a skateboard", "4 m/s"]] as const);
      return {
        question: `${who} is ${ride} moving at a steady ${v} and drops a ball. Someone else is standing still, watching from the side. Ignore the air. What path does each of them see?`,
        right: [`${who} sees it fall straight down, and the other sees a curve`, `The ball keeps the ${v} it already had. ${who} only sees it fall, but from the side it's also moving forward.`],
        wrong: [["Both see it fall straight down", `Seen from the side, the ball was already moving forward at ${v} before ${who} let go, and nothing took that away.`, "one-part-only"], [`${who} sees it fall behind, and the other sees it fall straight down`, "For that, it would have to lose its forward motion the moment it's let go, and nothing makes it do that.", "sideways-holds-up"]],
        solution: [`Before the drop, the ball is moving forward at ${v}, just like ${who}.`, "Letting go doesn't change that. It only adds the fall.", `So the ball stays beside ${who} and falls straight down there. From the side you see it move forward and fall at the same time, and that makes a parabola.`],
        sense: "If you drop your keys on a smooth train, they land at your feet.",
        because: "Take two pictures from the side, a moment apart. In both of them the ball is straight below the hand, and the hand has moved forward. So the ball has moved forward too.",
      };
    },
  ],
  3: [
    (r) => {
      const [shooter, prize, start] = r.pick([["A researcher aims a blowpipe straight at a monkey on a branch", "the monkey", "lets go of the branch"], ["At a fair, a toy gun is aimed straight at a tin can held by a magnet", "the can", "is released by the magnet"], ["An archer aims straight at an apple on a tree", "the apple", "comes loose"]] as const);
      return {
        question: `${shooter}. At the exact moment of the shot, ${prize} ${start} and falls. If we ignore the air, where does the shot go?`,
        right: [`It hits ${prize}`, "In the same time, both fall the same distance below the line of aim, so they meet."],
        wrong: [[`It goes over ${prize}, which has fallen out of the way`, `The shot falls too. At every moment it's just as far below the line of aim as ${prize} is below its old place.`, "one-part-only"], [`It goes under ${prize}, because the shot falls faster`, "Going fast sideways doesn't mean falling fast. Both gain the same downward speed every second.", "sideways-holds-up"]],
        solution: ["Without gravity, the shot would fly along the line of aim and hit the spot it was aimed at.", "With gravity, the shot falls ½ g t² below that line in the time t.", `In the same time, ${prize} falls ½ g t² below its old place.`, "So when the shot has gone that far, they're both at the same point, no matter how fast the shot is."],
        sense: "The only way they don't meet in the air is if the shot is so slow that they reach the ground first.",
        because: `Imagine letting go at the same moment and falling along with them. From there ${prize} seems to float in place, and the shot comes straight at it.`,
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
      solution: ["Check the axes first. Time goes to the right, and position goes up.", "Along a level stretch, time goes by but the position stays the same.", "If it's in the same place at every moment, it's standing still."],
      sense: "If the vertical axis showed speed instead, the same horizontal line would mean a steady speed. That's why you check the axes.",
    },
    // How fast is the falling stone going after 3 seconds?
    t4yfx: {
      idea: "right-now", level: 1,
      typed: [
        { value: 14.7, why: "You divided the whole fall by the whole time. That's its average speed since it was dropped, and by now it's going faster.", mistake: "average-for-now", work: ["4.9 × 3² = 44.1 m", "44.1 / 3 = 14.7 m/s"] },
        { value: 44.1, why: "44.1 is how many meters it has fallen. The question asks how fast it's going.", mistake: "place-for-speed", work: ["4.9 × 3² = 44.1"] },
        { value: 9.8, why: "9.8 m/s is what it gains in one second. It has been falling for three.", mistake: "stopped-early", work: ["9.8 m/s every second"] },
        { value: 88.2, why: "You brought the 2 down but kept the power. It has to go from t² to t.", mistake: "power-halfway", work: ["9.8 × 3² = 88.2"] },
      ],
      solution: ["After t seconds the stone has fallen 4.9 t² meters.", "Its speed is how fast that distance is growing. In a short time Δt it falls another 9.8 t Δt, plus a tiny piece that fades away.", "Divide by Δt: v = 9.8 t.", "At 3 seconds: 9.8 × 3 = 29.4 m/s."],
      sense: "It gains 9.8 m/s every second: 9.8, 19.6, 29.4. Because it started from rest, its average speed so far is half of that, 14.7 m/s.",
    },
    // A model rocket's height is s = 2 t³ + 5 t.
    kh6u5n: {
      idea: "power-rule", level: 2,
      typed: [
        { value: 26, why: "26 m is how high the rocket is at 2 seconds. The question asks how fast it's rising.", mistake: "place-for-speed", work: ["2 × 8 + 5 × 2 = 26"] },
        { value: 24, why: "You left out the 5 t. It makes the rocket rise another 5 m every second, on top of the rest.", mistake: "power-halfway", work: ["6 × 2² = 24"] },
        { value: 34, why: "The rate of 5 t is just 5, without the t.", mistake: "power-halfway", work: ["6 × 2² + 5 × 2 = 34"] },
        { value: 53, why: "You brought the 3 down, but the power stayed at 3. It has to go down to 2.", mistake: "power-halfway", work: ["6 × 2³ + 5 = 53"] },
        { value: 13, why: "You divided the height by the time. That's the average speed during the first 2 seconds.", mistake: "average-for-now", work: ["26 / 2 = 13 m/s"] },
      ],
      solution: ["The speed is the rate of change of s, so take the pieces one at a time.", "2 t³: bring the 3 down and lower the power to 2. That gives 6 t².", "5 t grows by 5 every second, so it gives 5.", "So v = 6 t² + 5. At t = 2 that's 6 × 4 + 5 = 29 m/s."],
      sense: "So far it has averaged 13 m/s. Its speed has been growing quickly, so by now it has to be well above that.",
    },
    // You blow up a round balloon, and its radius is growing by 2% each second.
    "18xu3ga": {
      idea: "shares", level: 1,
      typed: [
        { value: 8, why: "You multiplied the percentages. They have to be added, one for each factor.", mistake: "multiply-changes", work: ["2 × 2 × 2 = 8"] },
        { value: 2, why: "You assumed that the volume grows in step with the radius. But the radius appears three times.", mistake: "in-step", work: ["2%, the same as the radius"] },
        { value: 4, why: "You counted two of the three factors. That would be right for the surface of the balloon, 4 π r², but not for its volume.", mistake: "one-part-only", work: ["2% + 2% = 4%"] },
      ],
      solution: ["The volume is (4/3) π × r × r × r.", "The (4/3) π is fixed, so it adds nothing.", "Each of the three r's adds its own 2%.", "2% + 2% + 2% = 6% each second."],
      sense: "You can check it with numbers: 1.02 × 1.02 × 1.02 = 1.0612. That's about 6%, and the little bit extra comes from the corners.",
    },
    // Thin air drags on a low satellite, and its orbit shrinks by 0.2% each day.
    "1v6q0og": {
      idea: "shares", level: 3,
      typed: [
        { value: 0.2, why: "You assumed that the time shrinks in step with the size. But the power 3/2 makes the percentage count one and a half times.", mistake: "in-step", work: ["0.2%, the same"] },
        { value: 0.133, why: "You divided by 3/2. The percentage for a counts one and a half times, so you have to multiply.", mistake: "upside-down", work: ["0.2 / 1.5 = 0.133"] },
        { value: 0.0894, why: "You raised the 0.2 to the power 3/2. The percentage has to be multiplied by the power instead.", mistake: "multiply-changes", work: ["0.2 × √0.2 = 0.0894"] },
      ],
      solution: ["The time goes as a^(3/2). The power tells you how many times the percentage for a counts, even when it isn't a whole number.", "3/2 × 0.2% = 0.3%.", "Both are shrinking, so each orbit takes 0.3% less time every day.", "There's another way to see it. The distance around gets 0.2% shorter, and on a smaller orbit the satellite is 0.1% faster. Together that's 0.3%."],
      sense: "A low orbit takes about 92 minutes, or 5,520 seconds. 0.3% of that is about 17 seconds, which is easy to measure.",
    },
    // A car starts from rest. Its speed climbs evenly to 12 m/s in 6 seconds, and then it holds 12 m/s for 10 seconds more.
    "1yufi3v": {
      idea: "area-under-speed", level: 2,
      typed: [
        { value: 192, why: "You used 12 m/s for all 16 seconds. During the first 6 seconds it was going slower than that.", mistake: "full-speed-all-the-way", work: ["12 × 16 = 192 m"] },
        { value: 120, why: "That's only the stretch at a steady speed. It was also moving while it sped up.", mistake: "one-part-only", work: ["12 × 10 = 120 m"] },
        { value: 36, why: "That's only the first stretch, while it was speeding up. There are another 10 seconds after that.", mistake: "one-part-only", work: ["½ × 6 × 12 = 36 m"] },
        { value: 96, why: "You halved everything. The half belongs only to the triangle, where the speed is climbing.", mistake: "one-part-only", work: ["½ × 16 × 12 = 96 m"] },
      ],
      solution: ["The distance is the area under the speed graph.", "The first 6 seconds give a triangle, 6 wide and 12 tall: ½ × 6 × 12 = 36 m.", "The next 10 seconds give a rectangle, 10 wide and 12 tall: 10 × 12 = 120 m.", "Together that's 36 + 120 = 156 m."],
      sense: "At 12 m/s the whole time it would have gone 192 m. Getting up to speed cost it 36 m of that.",
    },
    // A bike goes from 2 m/s to 8 m/s in 3 seconds.
    "7yozq2": {
      idea: "change-of-velocity", level: 1,
      typed: [
        { value: 2.667, why: "You divided the final speed by the time. But the bike was already going 2 m/s, so it didn't gain all of that.", mistake: "one-part-only", work: ["8 / 3 = 2.67 m/s²"] },
        { value: 6, why: "6 m/s is the total gain. It took 3 seconds, so you still need to divide.", mistake: "stopped-early", work: ["8 − 2 = 6"] },
        { value: 3.333, why: "You added the two speeds. The change is their difference.", mistake: "lost-sign", work: ["8 + 2 = 10", "10 / 3 = 3.33 m/s²"] },
        { value: 0.5, why: "You divided the time by the change. Acceleration is how much the velocity changes every second.", mistake: "upside-down", work: ["3 / 6 = 0.5"] },
      ],
      solution: ["The velocity goes from 2 to 8 m/s, so it changes by 8 − 2 = 6 m/s.", "That takes 3 seconds, so each second it gains 6 / 3 = 2 m/s.", "Gaining 2 m/s every second is an acceleration of 2 m/s²."],
      sense: "You can count along: it's going 2, 4, 6 and 8 m/s after 0, 1, 2 and 3 seconds. It fits.",
    },
    // The gaps between the dots get smaller and smaller.
    sfteh8: {
      idea: "read-motion", level: 1, options: [{ mistake: "lost-sign" }, null, { mistake: "graph-is-a-picture" }],
      solution: ["The time between one dot and the next is always one second.", "So each gap is how far the cart goes in one second, and that's its speed.", "Smaller gaps mean that it's covering less distance each second, so the cart is slowing down."],
      sense: "It's still moving forward, because each new dot is farther along than the last one. It could turn around only after the gaps have shrunk to nothing.",
    },
    // The same car brakes just as hard from 40 m/s, twice as fast.
    "1d7rzak": {
      idea: "steady-acceleration", level: 2, options: [{ mistake: "in-step", work: ["Twice as fast, so twice as far: 2 × 40 = 80 m"] }, null, { mistake: "one-part-only" }],
      solution: ["The brakes take away 5 m/s every second. From 40 m/s that takes 40 / 5 = 8 seconds, twice as long as before.", "The speed falls evenly from 40 to 0, so the average is 20 m/s, twice as high as before.", "Average speed times time is 20 × 8 = 160 m, four times the 40 m from before."],
      sense: "From three times the speed it would go nine times as far, because the distance grows with the square of the speed.",
    },
    // You drop a stone into a well and hear it land after 2 seconds.
    e45px6: {
      idea: "steady-acceleration", level: 1,
      typed: [
        { value: 39.2, why: "You left out the ½. 19.6 m/s is its speed at the end, and it wasn't going that fast the whole time.", mistake: "full-speed-all-the-way", work: ["9.8 × 2 = 19.6 m/s", "19.6 × 2 = 39.2 m"] },
        { value: 9.8, why: "The time has to be squared, because the stone falls much farther in the second second than in the first.", mistake: "in-step", work: ["½ × 9.8 × 2 = 9.8 m"] },
        { value: 4.9, why: "That's how far it falls in the first second alone.", mistake: "one-part-only", work: ["½ × 9.8 × 1² = 4.9 m"] },
      ],
      solution: ["The stone starts from rest and gains 9.8 m/s every second. After 2 seconds it's going 19.6 m/s.", "Its average speed is half of that, 9.8 m/s.", "At 9.8 m/s for 2 seconds it goes 19.6 m. The formula agrees: ½ × 9.8 × 2² = 19.6 m."],
      sense: "It falls 4.9 m in the first second and 14.7 m in the next, which makes 19.6 m. A six-story building would just about fit into this well.",
    },
    // You throw a ball straight up. At the very top, what is its acceleration?
    "1di3d3j": {
      idea: "change-of-velocity", level: 2, options: [{ mistake: "velocity-for-change" }, { mistake: "still-pushed" }, null],
      solution: ["Acceleration is about how the velocity is changing, so compare a moment before the top with a moment after it.", "Before, the ball is moving up a little, and after, it's moving down a little. So its velocity is changing downward.", "Gravity causes that change, 9.8 m/s every second, on the way up, at the top and on the way down."],
      sense: "The velocity is zero there for an instant, but the acceleration isn't. If it were zero from then on, the ball would stay up there.",
    },
    // One ball is dropped from a table. At the same moment another is shot off sideways.
    "6eldel": {
      idea: "two-motions", level: 1, options: [null, { mistake: "sideways-holds-up" }, { mistake: "sideways-holds-up" }],
      solution: ["To find out when they land, look only at the downward motion.", "Both start at the same height with no downward speed.", "Gravity adds the same downward speed to both every second, so they're at the same height at every moment.", "They reach the floor together, just in different places."],
      sense: "The one shot sideways has a longer path, but it also moves faster along it, and the two balance out exactly.",
    },
    // A ball leaves a cliff at 15 m/s, exactly sideways.
    "8bcjre": {
      idea: "two-motions", level: 2,
      typed: [
        { value: 35, why: "You added the two speeds. They're at right angles, so you can't just add them like plain numbers.", mistake: "arrows-as-numbers", work: ["15 + 20 = 35 m/s"] },
        { value: 20, why: "That's only the downward speed. The ball is still going 15 m/s sideways as well.", mistake: "one-part-only", work: ["10 × 2 = 20 m/s"] },
        { value: 15, why: "It's true that the sideways speed is still 15 m/s, but the ball has gained downward speed as well.", mistake: "one-part-only", work: ["Still 15 m/s"] },
        { value: 625, why: "625 is the square of the speed. You still need to take the square root.", mistake: "stopped-early", work: ["15² + 20² = 625"] },
      ],
      solution: ["Nothing pushes the ball sideways, so that part is still 15 m/s.", "Downward it started from zero and gained 10 m/s in each of the 2 seconds, so that part is 20 m/s.", "The two are at right angles, so we square and add: 15² + 20² = 225 + 400 = 625.", "The square root of 625 is 25 m/s."],
      sense: "It's more than 20, because the sideways part adds something, but less than 35, because the two don't point the same way.",
    },
  },
};
