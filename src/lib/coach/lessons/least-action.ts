import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "grows-evenly", habit: "scaling", name: "Assumed it grows in proportion",
    thinking: "Twice as much of one thing gives twice as much of the other. That works for prices and for walking at a steady speed, so it feels like the natural rule. In this lesson, though, nearly everything goes as a square or a square root.",
    why: [
      "Drop a stone from a bridge. After 1 second it has fallen 5 m, but after 2 seconds it has fallen 20 m, not 10. If you've ever dropped a stone into a well, it's the same: twice the wait means four times the depth.",
      "With small things the square works the other way. A tenth of a bend costs only a hundredth as much, because 0.1 × 0.1 is 0.01. If the cost were proportional, no path could ever be the best one, because bending it the other way would always gain something.",
    ],
    fix: "Find the quantity in the formula and check whether it's squared or under a root. Then scale your number the same way.",
    always: "Before you double anything, ask whether it's squared or under a root.",
  },
  {
    id: "wrong-average", habit: "adding", name: "Took the wrong average",
    thinking: "An average stands for the whole trip, so it seems like all you need. For a distance the average speed really is enough, so you worked with a plain middle value here too.",
    why: [
      "Say you have 8 km to cover in 2 hours. You could go 4 km/h for both hours, or 2 and then 6. The average is 4 either way, but 4 × 4 twice is 32, while 2 × 2 plus 6 × 6 is 40. As soon as something goes as the square, the uneven trip counts for more.",
      "Heights are tricky too. A thrown ball is slow near the top, so it spends more time high up than low down. Its average height is two thirds of the top, not half.",
    ],
    fix: "Square first and average afterwards, and ask how long each value lasts.",
    always: "Square first, then average.",
  },
  {
    id: "minus-lost", habit: "direction", name: "Lost the minus in front of V",
    thinking: "You usually see the energy of motion and the energy of height added together, because that sum stays the same. So a plus feels right. But in the score there's a minus in front of the potential energy, and everything depends on it.",
    why: [
      "See what a plus would do. Height would cost something, just as speed does, so the cheapest trip would dip far below your hand and come back up. Nobody has ever thrown a ball that did that.",
      "The minus is also why things roll downhill. The push is minus the slope of V, so where V rises to the right, the push is to the left. Without the minus, balls would roll up hills.",
    ],
    fix: "Write \"motion minus potential\" in words before you put in any numbers.",
    always: "The score is motion minus potential, never plus.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true, and you need it. But it's a step along the way, and it can feel like the answer because it took some work to get there.",
    why: [
      "The unit gives it away. Joules measure an energy, but the action is in joule-seconds, so the time still has to come in. A book on a shelf has the same energy after an hour as after a second, but not the same score.",
      "Percent works the same way. A ratio of 1.17 isn't \"how much too high\" yet. It says the guess is 1.17 times the truth, and that's 17 percent too high.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Say what your number is, and its unit, before you call it the answer.",
  },
  {
    id: "whole-for-part", habit: "part", name: "Used the whole for one part",
    thinking: "What you used is true of the whole trip, or of everything together. It was right there, so you took it as it was. But here only one part counts.",
    why: [
      "A ball that's in the air for 4 seconds goes up for 2 of them and comes down for the other 2. If it fell for all 4 seconds, it would have to start 80 m up, with no time left to get there.",
      "Make a short list with each part of the trip, how long it lasts and what it costs. The times have to add up to the time of the whole trip. If they come to more, one of the parts got too much.",
    ],
    fix: "Cut the trip into parts and write down how long each one lasts.",
    always: "Give each part only its own share of the time.",
  },
  {
    id: "turned-over", habit: "sums", name: "Turned it upside down",
    thinking: "You had the right pieces but put them together the wrong way around: you divided where you should multiply, or took the wrong one of the two. When you only half remember a rule, both ways look equally good.",
    why: [
      "Ask which way the answer has to go. A clock that travels must show less than the one that stayed, and a heavier particle needs a narrower strip. If your number goes the other way, the rule is upside down.",
      "With percent, ask: percent of what? \"Too high\" means compared with the truth, so you divide by the truth, not by the guess.",
    ],
    fix: "Say in words whether the answer should be larger or smaller than the number you start with. Then calculate.",
    always: "Decide larger or smaller first, then calculate.",
  },
  {
    id: "units-slip", habit: "units", name: "Lost a power of ten",
    thinking: "Your method was right. Somewhere among the powers of ten, the millimeters and the turns of an arrow, a wrong unit slipped in, and with numbers like 10⁻³⁴ you don't notice right away.",
    why: [
      "It helps to remember one case. An extra action of about 10⁻³⁴ joule-seconds turns an arrow by about 1 radian, so 10⁻³³ makes about 10 radians, which is a turn and a half.",
      "A full turn is 6.28 radians, so there are always about six times fewer turns than radians. If you have more turns than radians, the two got swapped.",
    ],
    fix: "Write the powers of ten on a line of their own, and work them out before you look at the other digits.",
    always: "Powers of ten first, digits second, and one turn is 6.28 radians.",
  },
  {
    id: "one-example-only", habit: "limits", name: "Tied the rule to one example",
    thinking: "The lesson worked with one example, a ball in the air, and it stuck with you. So either you kept the rule for that example only, or you brought along something that's true only there.",
    why: [
      "Look at what the argument really used: some potential energy V that has a slope, and fixed ends. It never asked whether V came from the Earth, a spring or an electric plate. We wrote V(x) and left it open.",
      "It's like the area of a rectangle. You may have learned it with a tabletop, but it works for a football field too, because only length and width come into it.",
    ],
    fix: "Go through the steps and ask of each one whether it would still hold with another force.",
    always: "A rule reaches as far as its proof, so ask what the proof really used.",
  },
  {
    id: "ends-forgotten", habit: "part", name: "Forgot what is held fixed",
    thinking: "It's natural to look at the path in between, since that's what we change. Then the fixed start and end seem like a side remark, or something that's really free looks fixed.",
    why: [
      "See what happens if you let the end go free. A ball that may be anywhere after 2 seconds does best to fly 20 m up and be there when time runs out, because height is a gain. Nothing brings it back to your hand, so the fixed end is half of the question.",
      "All that's fixed is that the ball is here at this moment and there at that moment. The starting speed isn't on that list. It's part of the path, and the best path tells you what it has to be.",
    ],
    fix: "Before you begin, write down what's fixed: the start and the end, each with its place and its time. Everything else is free.",
    always: "Two places and two times are fixed. Everything else is free.",
  },
  {
    id: "two-laws", habit: "names", name: "Took two descriptions for two laws",
    thinking: "One rule talks about each moment, and the other about the whole trip. They sound so different that they seem to say different things, and then one of them would have to be more right than the other.",
    why: [
      "\"Never turn\" and \"take the shortest route\" sound different too. The first tells you what to do at each step, and the second judges the whole walk. But follow either one across a field, and you leave the same footprints.",
      "In the lesson, F = m a came out of the flat score, line by line, with nothing added. A law that follows from another one can't contradict it.",
    ],
    fix: "Ask what each of them says about the same small piece of the path. If they agree there, they agree everywhere.",
    always: "It's one law said two ways, so compare them on the same small piece.",
  },
  {
    id: "momentum-in-one-piece", habit: "direction", name: "Treated momentum as one piece",
    thinking: "You asked whether momentum is conserved, as if there were one answer. Then a single push seems to spoil all of it, or a single symmetry seems to save all of it. But momentum is an arrow, and each direction has its own answer.",
    why: [
      "Roll a marble along a rain gutter. Across the gutter it swings back and forth, so that part of its momentum keeps reversing. Along the gutter it just keeps going. So one marble gives you two answers.",
      "The proof works the same way. It shifts the whole motion in one direction and asks whether any energy changes. For another direction you have to ask again.",
    ],
    fix: "Take the directions one at a time. Shift everything a little that way, and ask whether V changes.",
    always: "Ask it for each direction separately: does V notice a shift that way?",
  },
  {
    id: "one-time-for-all", habit: "everyday", name: "Gave everybody the same time",
    thinking: "Ten years are ten years. All the clocks you've ever seen agreed, no matter how you carried them around, so it seems there's one time for everybody and a trip can't change it.",
    why: [
      "People have tried it. In 1971 very good clocks were flown around the world on ordinary airliners, and when they came back they no longer agreed with the clocks at home. The difference was less than a millionth of a second, just about what the theory predicts. (For those flights you also have to count how high they flew and that the Earth turns.)",
      "In daily life v/c is tiny, and its square is tinier still, so nobody notices. But at 0.6 of the speed of light the root √(1 − 0.36) is 0.8, and nobody could miss that.",
    ],
    fix: "For each traveler, work out the time on their own clock: the time of the trip times √(1 − v²/c²).",
    always: "Ask whose clock it is. For the one that moves, multiply the time by the root.",
  },
  {
    id: "at-rest-no-push", habit: "change", name: "At rest, so nothing can push",
    thinking: "The charge is sitting still. The magnetism you know needs a speed, and the piece q v·A has a v in it too. So everything seems to be zero, with nothing left that could push.",
    why: [
      "A transformer shows that this can't be right. The electrons in its second coil aren't going anywhere at first, and nobody moves the wire, yet they get driven around as soon as the current in the first coil changes.",
      "The score doesn't ask what a piece is on the path. It asks what changes when you bend the path. A bend gives the charge a small speed, and that speed multiplies A. If A changes meanwhile, something is left over: a push of −q × (rate of change of A).",
    ],
    fix: "Don't stop after putting in the path as it is. Bend it a little and see which pieces of the score change.",
    always: "Ask what a small bend does, not how big the piece is right now.",
  },
  {
    id: "only-one-path", habit: "everyday", name: "Only the visible path counted",
    thinking: "You've watched balls all your life, and each one took one path. So the other paths seem to be only in our heads, either never tried or blocked somehow.",
    why: [
      "With electrons we can test it. Send them one at a time toward two slits, and they build up stripes. Close one slit, and the stripes are gone. So the path through the other slit mattered for each single electron.",
      "If you really blocked the paths beside the best one, light and particles wouldn't travel any straighter. Behind a tiny hole they spread out. It's the neighboring paths that keep the path sharp, because they cancel.",
    ],
    fix: "Give every path an arrow of the same length. Then ask which arrows agree and which ones cancel.",
    always: "All paths count, so ask whose arrows agree.",
  },
  {
    id: "errors-both-ways", habit: "limits", name: "Thought errors go both ways",
    thinking: "When several people measure a table, some get a bit too much and others a bit too little. The truth is somewhere in between, so the average is a good bet. For measurements that's a sensible rule.",
    why: [
      "But these aren't measurements. Each guess for the voltage has an energy, and the true voltage has the least energy of all. So no guess can come out below the truth, and they all miss on the same side.",
      "Imagine people looking for the bottom of a valley in the fog and calling out their heights. Whoever calls the lowest number is closest to the bottom's height. Nobody would take the average.",
    ],
    fix: "First ask whether an error can go both ways. If the truth is a minimum, the lowest guess is the best one, and the truth is lower still or right there.",
    always: "Near a minimum every error goes up, so take the lowest.",
  },
  {
    id: "name-for-law", habit: "cause", name: "Went by the name",
    thinking: "It's called the principle of least action. That sounds as if something has to be going on, as if nature wants to save something, and as if the smallest number always wins. A name is easy to remember, so it's easy to argue from it.",
    why: [
      "The name is older than the exact law. All the proof needs is that the score is flat, so a small bend doesn't change it in proportion. Over a short time, flat also means least. For a weight on a spring, a trip longer than half of one full back and forth already breaks the \"least\", but F = m a still holds.",
      "And \"action\" is only the word for a sum. A stone lying on a roof has one too, and it isn't zero. It's minus the energy of height, times the time.",
    ],
    fix: "Go back to the definition, motion minus potential added up over the time, and to the condition, flat for small bends.",
    always: "Argue from the definition, not from the name.",
  },
];

const G = 10;
/** The action of a path, height by time: added up in thin slices of time, with the speed read off the path itself. */
const actionOf = (m: number, height: (t: number) => number, T: number, g = G, slices = 1200) => {
  let sum = 0;
  const dt = T / slices;
  for (let i = 0; i < slices; i++) { const a = height(i * dt), b = height((i + 1) * dt), v = (b - a) / dt; sum += (0.5 * m * v * v - (m * g * (a + b)) / 2) * dt; }
  return sum;
};
/** The place of the lowest value between a and b, found by closing in on it from both sides. */
const lowest = (f: (x: number) => number, a: number, b: number) => {
  for (let i = 0; i < 80; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (f(p) < f(q)) b = q; else a = p; }
  return (a + b) / 2;
};
const root = (x: number) => Math.sqrt(x);
/** "twice", "half", "9 times", for the middle of a sentence. */
const fold = (k: number) => (k === 0.5 ? "half" : k === 0.25 ? "a quarter" : k === 2 ? "twice" : `${num(k)} times`);
/** Brackets around a number below zero. */
const below0 = (x: number) => (x < 0 ? `(${num(x)})` : num(x));

const ideas: Idea[] = [
  {
    id: "score-a-path", name: "Give a path its score",
    spot: "You're told the speeds, heights and times of a path, and you're asked for its action, or how much more it costs than another path.",
    teach: [
      "Imagine a taxi with a strange meter. It runs up while you move, and going twice as fast costs four times as much each second. But while you're high up, it runs down. What you read off at the end of the ride is the action S.",
      "So for each part of the trip you need three things: the energy of motion, the energy of height, and how long the part lasts. Take motion minus height, multiply by the time, and add up the parts.",
      "Take a 1 kg ball, with g = 10. Going up at a steady 4 m/s for 1 second takes 8 joules of motion. The average height on the way is 2 m, which is 20 joules. So this part adds (8 − 20) × 1 = −12 joule-seconds. Now hold the ball at the top, 4 m up, for 3 seconds. There's no motion and 40 joules of height, so this part adds (0 − 40) × 3 = −120.",
      "There's nothing strange about a score below zero. It only says that height won. And if you count heights from another floor, all the scores shift by the same amount, so the winner stays the winner.",
    ],
    see: {
      demo: { plot: "action", params: { t: 2 } },
      guess: "Each point on the curve is a smooth throw of a 1 kg ball that lasts 2 seconds. A throw that rises 0 m scores 0. What about one that rises 9.8 m? Will it score far below 0, since it goes so high? Guess, then look.",
      saw: "It comes back to 0. The height counts twice as much as for the best throw, but the ball is also twice as fast, and that counts four times. The lowest point is in between, −32 joule-seconds at 4.9 m. At 3 m the score is only about −27, and at 7 m about −26.",
    },
    plan: [
      "Cut the trip into parts where the speed is steady, or where you know the averages.",
      "For each part, find the energy of motion, ½ m v². Square the speed before you average.",
      "For each part, find the energy of height, m g × average height.",
      "Take motion minus height, times how long the part lasts.",
      "Add up the parts. The unit is the joule-second.",
    ],
    say: {
      ask: "Why does a steady trip have a lower score than one that first dawdles and then hurries, if both cover the same distance in the same time?",
      points: ["Both have the same average speed", "The energy of motion goes as the square of the speed", "Hurrying costs more than dawdling saves", "So the uneven trip has the higher score"],
      model: "The distance and the time are the same, so the average speed is too. But the score counts the square of the speed. If I go 1 meter per second slower for a while, I have to go 1 faster later, and the fast part costs more than the slow part saves. For example, 3 and 5 give 9 plus 25, which is 34, while 4 and 4 give only 32. So the steady trip is the cheapest.",
    },
    step: "Give each path a score",
    before: { lesson: "conservation-of-energy", what: "the energy of motion and the energy of height" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [thing, m] = r.pick([["puck", 0.5], ["puck", 1], ["block of ice", 2], ["curling stone", 20], ["wooden block", 4], ["steel ball", 3], ["sled", 8]] as const), v = r.pick([1, 2, 3, 4, 5, 6]), T = r.pick([2, 3, 4, 5, 6, 8, 10]), E = 0.5 * m * v * v, S = E * T;
          return {
            question: `${who} lets ${an(m)} kg ${thing} glide ${v * T} m over level ice in ${T} seconds, at a steady speed. What is the action of this trip? Count heights from the ice.`,
            right: { value: S, why: `The speed is ${v * T} / ${T} = ${v} m/s, so the energy of motion is ½ × ${num(m)} × ${v}² = ${num(E)} J. Multiply by ${T} s and you get ${num(S)} J·s.` },
            wrong: [
              { value: E, why: "That's the energy of motion, in joules. The score is this energy added up over the whole time.", mistake: "stopped-early", work: [`½ × ${num(m)} × ${v}² = ${num(E)} J`] },
              { value: 0.5 * m * v * T, why: "The speed has to be squared. Going twice as fast costs four times as much.", mistake: "grows-evenly", work: [`½ × ${num(m)} × ${v} × ${T} = ${num(0.5 * m * v * T)}`] },
              { value: E / T, why: "You divided by the time. But the meter keeps running, so a longer trip adds up to more.", mistake: "turned-over", work: [`${num(E)} / ${T} = ${num(E / T)}`] },
            ],
            typed: { unit: "J·s", hint: "First find the speed, then ½ m v². There's no height here. What's still missing?" },
            solution: [`The speed is ${v * T} / ${T} = ${v} m/s.`, `The energy of motion is ½ × ${num(m)} × ${v}² = ${num(E)} J, and on the ice the energy of height is 0.`, `The difference stays the same for all ${T} seconds, so S = ${num(E)} × ${T} = ${num(S)} J·s.`],
            sense: "Any other way to cover this distance in the same time has a higher score.",
            proof: () => actionOf(m, (t) => v * t, T, 0),
          };
        }
        if (kind === 1) {
          const [thing, m, place, hs] = r.pick([["book", 1.5, "on a shelf", [1, 1.5, 2]], ["flowerpot", 4, "on a windowsill", [2, 3, 5, 8]], ["cat", 5, "asleep on a wall", [1.5, 2]], ["stone", 0.5, "on a roof", [4, 6, 8, 10]], ["lamp", 2, "hanging from the ceiling", [2, 2.5, 3]]] as const);
          const h = r.pick(hs), T = r.pick([2, 3, 4, 5, 10, 20, 30]), V = m * G * h, S = -V * T, lies = thing === "cat" ? "is" : thing === "lamp" ? "is" : "lies";
          return {
            question: `${capital(an(m))} kg ${thing} ${lies} ${place}, ${num(h)} m above the ground, and doesn't move for ${T} seconds. What is its action for this time, with g = 10 and heights counted from the ground?`,
            right: { value: S, why: `There's no motion, so that's 0 J. The energy of height is ${num(m)} × 10 × ${num(h)} = ${num(V)} J, and it counts as minus. Over ${T} s that makes ${num(S)} J·s.` },
            wrong: [
              { value: -S, why: "The size is right, but in the score the energy of height has a minus in front.", mistake: "minus-lost", work: [`${num(V)} × ${T} = ${num(-S)}`] },
              { value: 0, why: "Action is only the name of a sum. With no motion the first piece is zero, but the energy of height is there the whole time.", mistake: "name-for-law", work: ["Nothing moves, so there's no action"] },
              { value: -V, why: `That's the difference of the energies, in joules. It still has to be added up over ${T} seconds.`, mistake: "stopped-early", work: [`0 − ${num(V)} = ${num(-V)}`] },
            ],
            typed: { unit: "J·s", hint: "Take motion minus height, times the time. What is the energy of motion here? And watch the sign." },
            solution: [`It isn't moving, so the energy of motion is 0.`, `The energy of height is m g h = ${num(m)} × 10 × ${num(h)} = ${num(V)} J.`, `Motion minus height is 0 − ${num(V)} = ${num(-V)} J, and that lasts ${T} seconds: S = ${num(-V)} × ${T} = ${num(S)} J·s.`],
            sense: "A score below zero only says that height counts for more here than motion.",
            proof: () => actionOf(m, () => h, T),
          };
        }
        // A thrown ball always has twice as much height as motion on average. Whatever flies with its own power is free to have any two numbers.
        const [story, thrown] = r.pick([["A ball is thrown up and caught again", true], ["A drone flies a loop and returns to its starting point", false], ["A model plane flies one lap over a meadow", false], ["A pigeon flies over a hedge and lands behind it", false], ["A toy helicopter takes off from the lawn and lands again", false]] as const);
        const K = r.pick([6, 8, 10, 12, 15, 20, 25, 30, 40]), V = thrown ? 2 * K : r.pick([5, 8, 10, 12, 16, 18, 20, 24, 30, 35, 50]), T = thrown ? r.pick([2, 3, 4]) : r.pick([2, 3, 4, 5, 6]), S = (K - V) * T;
        if (K === V) return null;
        return {
          question: `${story} in ${T} seconds. On average it has ${K} J of energy of motion and ${V} J of energy of height. What is its action?`,
          right: { text: `${num(S)} J·s`, value: S, why: `Motion minus height is ${K} − ${V} = ${num(K - V)} J on average, and that lasts ${T} seconds.` },
          wrong: [
            { text: `${num((K + V) * T)} J·s`, value: (K + V) * T, why: "You added the two energies, which gives the total energy. In the score the second one is subtracted.", mistake: "minus-lost", work: [`(${K} + ${V}) × ${T} = ${num((K + V) * T)}`] },
            { text: `${num(-S)} J·s`, value: -S, why: "You took height minus motion. It's the other way around, motion minus height.", mistake: "minus-lost", work: [`(${V} − ${K}) × ${T} = ${num(-S)}`] },
            { text: `${num(K - V)} J·s`, value: K - V, why: `That's the average difference in joules. It still has to be multiplied by ${T} seconds.`, mistake: "stopped-early", work: [`${K} − ${V} = ${num(K - V)}`] },
          ],
          solution: ["The score is the energy of motion minus the energy of height, added up over the time.", `On average the difference is ${K} − ${V} = ${num(K - V)} J.`, `The average times the whole time gives the sum: ${num(K - V)} × ${T} = ${num(S)} J·s.`],
          sense: thrown ? "In a real throw, the average energy of height is always twice the average energy of motion. So the score is below zero." : S < 0 ? "It's below zero because height counts for more than motion here." : "It's above zero because motion counts for more than height here.",
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += K * (T / 1000) - V * (T / 1000); return sum; },
        };
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const [thing, m] = r.pick([["puck", 1], ["puck", 2], ["block of ice", 4], ["curling stone", 20], ["steel ball", 0.5], ["wooden block", 3]] as const), a = r.int(0, 6), b = r.not(1, 9, [a]), t = r.pick([1, 2, 3, 4, 5]), d = (a + b) * t, one = 0.5 * m * a * a, two = 0.5 * m * b * b, S = (one + two) * t, steady = 0.5 * m * ((a + b) / 2) ** 2 * 2 * t;
          if (Math.abs(a - b) < 0.27 * (a + b)) return null;
          return {
            question: `${capital(an(m))} kg ${thing} must get ${num(d)} m across level ice in ${2 * t} seconds. ${a === 0 ? `It waits for the first ${t === 1 ? "second" : `${t} seconds`}` : `For the first ${t === 1 ? "second" : `${t} seconds`} it goes ${a} m/s`}, and for the last ${t === 1 ? "second" : `${t} seconds`} it goes ${b} m/s. What is its action?`,
            right: { value: S, why: `The two halves take ½ × ${num(m)} × ${a}² = ${num(one)} J and ½ × ${num(m)} × ${b}² = ${num(two)} J, each for ${t} s: (${num(one)} + ${num(two)}) × ${t} = ${num(S)}.` },
            wrong: [
              { value: steady, why: `You used the average speed, ${num((a + b) / 2)} m/s. That gives the score of a steady trip. Because of the square, the uneven trip costs more.`, mistake: "wrong-average", work: [`½ × ${num(m)} × ${num((a + b) / 2)}² × ${2 * t} = ${num(steady)}`] },
              { value: 2 * S, why: `You let each speed last for all ${2 * t} seconds. Each one lasts only for its own ${t}.`, mistake: "whole-for-part", work: [`(${num(one)} + ${num(two)}) × ${2 * t} = ${num(2 * S)}`] },
              { value: one + two, why: `Those are the two energies in joules. Each one has to be multiplied by its own time, ${many(t, "second")}.`, mistake: "stopped-early", work: [`${num(one)} + ${num(two)} = ${num(one + two)}`] },
            ],
            typed: { unit: "J·s", hint: "Take the halves one at a time: ½ m v² times the time of that half. Then add." },
            solution: [`First half: ½ × ${num(m)} × ${a}² = ${num(one)} J, for ${t} s. That adds ${num(one * t)}.`, `Second half: ½ × ${num(m)} × ${b}² = ${num(two)} J, for ${t} s. That adds ${num(two * t)}.`, `Together S = ${num(one * t)} + ${num(two * t)} = ${num(S)} J·s.`],
            sense: `At a steady ${num((a + b) / 2)} m/s the same trip would score ${num(steady)}. The uneven trip costs more, as it must.`,
            proof: () => actionOf(m, (s) => (s < t ? a * s : a * t + b * (s - t)), 2 * t, 0, 2000),
          };
        }
        const m = r.pick([0.2, 0.5, 1, 2]), H = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), half = r.pick([0.5, 1, 1.5, 2]), v = H / half, K = 0.5 * m * v * v, V = (m * G * H) / 2, S = (K - V) * 2 * half;
        if (Math.abs(S) < 0.4 || v > 12) return null;
        return {
          question: `Let's score a path that no real ball would take. ${capital(an(m))} kg ball goes straight up ${H} m at a steady speed in ${many(half, "second")}, turns around in an instant and comes down just as fast. What is its action, with g = 10 and heights counted from the hand?`,
          right: { text: `${num(S)} J·s`, value: S, why: `Its speed is ${num(v, 4)} m/s, which gives ${num(K, 4)} J. Its average height is ${num(H / 2)} m, which gives ${num(V, 4)} J. (${num(K, 4)} − ${num(V, 4)}) × ${num(2 * half)} = ${num(S)}.` },
          wrong: [
            ...(r.chance(0.45) ? [{ text: `${num((K - 2 * V) * 2 * half)} J·s`, value: (K - 2 * V) * 2 * half, why: `You had it ${H} m up the whole time, but it's there only for an instant. On average it's half as high.`, mistake: "whole-for-part", work: [`(${num(K, 4)} − ${num(2 * V)}) × ${num(2 * half)} = ${num((K - 2 * V) * 2 * half)}`] }] : []),
            { text: `${num((K + V) * 2 * half)} J·s`, value: (K + V) * 2 * half, why: "You added the two energies. In the score the energy of height is subtracted.", mistake: "minus-lost", work: [`(${num(K, 4)} + ${num(V, 4)}) × ${num(2 * half)} = ${num((K + V) * 2 * half)}`] },
            { text: `${num(K - V)} J·s`, value: K - V, why: `That's the average difference in joules. It still has to be added up over ${many(2 * half, "second")}.`, mistake: "stopped-early", work: [`${num(K, 4)} − ${num(V, 4)} = ${num(K - V)}`] },
            { text: `${num(-S)} J·s`, value: -S, why: "You took height minus motion. The score is motion minus height.", mistake: "minus-lost", work: [`(${num(V, 4)} − ${num(K, 4)}) × ${num(2 * half)} = ${num(-S)}`] },
          ],
          solution: [`The speed is ${H} / ${num(half)} = ${num(v, 4)} m/s, both up and down. The square doesn't care about the direction, so the energy of motion is ½ × ${num(m)} × ${num(v, 4)}² = ${num(K, 4)} J all the time.`, `The height goes evenly from 0 to ${H} m and back. On average it's ${num(H / 2)} m, which gives ${num(m)} × 10 × ${num(H / 2)} = ${num(V, 4)} J.`, `The whole trip lasts ${many(2 * half, "second")}, so S = (${num(K, 4)} − ${num(V, 4)}) × ${num(2 * half)} = ${num(S)} J·s.`],
          sense: `A ball that stays in your hand scores 0. ${S < 0 ? "This path does better than that." : "This path does worse, because it pays too much for its speed."}`,
          proof: () => actionOf(m, (t) => (t < half ? v * t : 2 * H - v * t), 2 * half),
        };
      }
      if (r.chance(0.5)) {
        const m = r.pick([0.2, 0.5, 1, 2, 3]), H = r.pick([1, 2, 3, 4, 6, 8, 9, 10, 12, 15]), T = r.pick([1, 2, 3, 4]), top = (4 * H) / T, K = (m * top * top) / 6, V = (2 / 3) * m * G * H, S = (K - V) * T, best = (G * T * T) / 8;
        if (top > 26 || Math.abs(S) < 0.5 || Math.abs(H - best) < 0.01) return null;
        return {
          question: `Someone suggests a smooth arch for ${an(m)} kg ball: up ${H} m and back into the hand, ${T === 1 ? "in 1 second" : `in ${T} seconds`}. In such an arch the speed goes evenly from ${num(top, 4)} m/s down to 0 and back up to ${num(top, 4)}. So the average of v² is a third of ${num(top, 4)}², and the average height is two thirds of the top. What is the action, with g = 10?`,
          right: { text: `${num(S)} J·s`, value: S, why: `Motion is ½ × ${num(m)} × ${num(top, 4)}² / 3 = ${num(K, 4)} J, and height is ${num(m)} × 10 × ${num((2 * H) / 3, 4)} = ${num(V, 4)} J. The difference times ${T} s is ${num(S)}.` },
          wrong: [
            ...(r.chance(0.5) ? [{ text: `${num((3 * K / 4 - V) * T)} J·s`, value: (3 * K / 4 - V) * T, why: `You squared the average speed, ${num(top / 2)} m/s. But the average of the squares is larger than the square of the average.`, mistake: "wrong-average", work: [`½ × ${num(m)} × ${num(top / 2)}² = ${num((3 * K) / 4, 4)} J`, `(${num((3 * K) / 4, 4)} − ${num(V, 4)}) × ${T} = ${num((3 * K / 4 - V) * T)}`] }] : []),
            { text: `${num((K - (3 * V) / 4) * T)} J·s`, value: (K - (3 * V) / 4) * T, why: "You took half of the top as the average height. But the ball is slow up there and stays longer, so the average is two thirds.", mistake: "wrong-average", work: [`${num(m)} × 10 × ${num(H / 2)} = ${num((3 * V) / 4, 4)} J`, `(${num(K, 4)} − ${num((3 * V) / 4, 4)}) × ${T} = ${num((K - (3 * V) / 4) * T)}`] },
            { text: `${num((K + V) * T)} J·s`, value: (K + V) * T, why: "You added the two energies. In the score the energy of height is subtracted.", mistake: "minus-lost", work: [`(${num(K, 4)} + ${num(V, 4)}) × ${T} = ${num((K + V) * T)}`] },
            { text: `${num(K - V)} J·s`, value: K - V, why: `That's the average difference in joules. It still has to be multiplied by the time, ${many(T, "second")}.`, mistake: "stopped-early", work: [`${num(K, 4)} − ${num(V, 4)} = ${num(K - V)}`] },
          ],
          solution: [`The average of v² is ${num(top, 4)}² / 3 = ${num((top * top) / 3, 4)}, so the average energy of motion is ½ × ${num(m)} × ${num((top * top) / 3, 4)} = ${num(K, 4)} J.`, `The average height is two thirds of ${H} m, which is ${num((2 * H) / 3, 4)} m, so the average energy of height is ${num(m)} × 10 × ${num((2 * H) / 3, 4)} = ${num(V, 4)} J.`, `Motion minus height is ${num(K, 4)} − ${num(V, 4)} = ${num(K - V)} J on average.`, `Multiply by ${T} s, and S = ${num(S)} J·s.`],
          sense: `This isn't the real throw. In ${many(T, "second")} a real ball rises ${num(best)} m, and that arch scores ${num((-m * G * G * T ** 3) / 24)}, lower than this one.`,
          proof: () => actionOf(m, (t) => (4 * H * t * (T - t)) / (T * T), T),
        };
      }
      const m = r.pick([1, 2, 5, 10, 50, 60, 80]), v = r.pick([1, 2, 3]), up = r.pick([2, 3, 4, 5]), wait = r.pick([2, 3, 4, 5, 10]), h = v * up, K = 0.5 * m * v * v, S = 2 * K * up - m * G * h * (up + wait), alone = -m * G * h * wait;
      const [thing, ride] = m >= 50 ? ["person", "takes an elevator"] : ["box", "rides up on a hoist"];
      return {
        question: `${capital(an(m))} kg ${thing} ${ride}: ${h} m up at a steady ${v} m/s, a stop of ${wait} seconds at the top, and ${h} m back down at ${v} m/s. What is the action of the whole trip, with g = 10 and heights counted from the bottom?`,
        right: { value: S, why: `There are two rides of ${up} s, each with ${num(K)} J of motion and ${num((m * G * h) / 2)} J of height on average, and then ${wait} s at the top with ${num(m * G * h)} J of height.` },
        wrong: [
          { value: 2 * K * up - m * G * h * (2 * up + wait), why: `You used ${h} m for the rides too. On a ride the average height is only half of that.`, mistake: "whole-for-part", work: [`Height: ${num(m * G * h)} × ${2 * up + wait} = ${num(m * G * h * (2 * up + wait))}`, `${num(2 * K * up)} − ${num(m * G * h * (2 * up + wait))} = ${num(2 * K * up - m * G * h * (2 * up + wait))}`] },
          { value: alone, why: "That's only the stop at the top. The two rides count too, both their motion and their height.", mistake: "stopped-early", work: [`−${num(m * G * h)} × ${wait} = ${num(alone)}`] },
          { value: 2 * K * up + m * G * h * (up + wait), why: "The energy of height has to be subtracted, not added.", mistake: "minus-lost", work: [`${num(2 * K * up)} + ${num(m * G * h * (up + wait))} = ${num(2 * K * up + m * G * h * (up + wait))}`] },
          { value: -m * G * h * (up + wait), why: "You left out the energy of motion on the two rides.", mistake: "stopped-early", work: [`−${num(m * G * h)} × ${up + wait} = ${num(-m * G * h * (up + wait))}`] },
        ],
        typed: { unit: "J·s", hint: "There are three parts: the ride up, the stop and the ride down. On a ride the average height is half of the top. And watch the sign." },
        solution: [`Cut the trip into three parts. Each ride takes ${h} / ${v} = ${up} s, and the stop takes ${wait} s.`, `On a ride, motion is ½ × ${m} × ${v}² = ${num(K)} J and height is ${m} × 10 × ${num(h / 2)} = ${num((m * G * h) / 2)} J on average. That adds (${num(K)} − ${num((m * G * h) / 2)}) × ${up} = ${num((K - (m * G * h) / 2) * up)}.`, `The ride down adds the same amount, because the square of the speed doesn't care about the direction.`, `The stop at the top adds (0 − ${num(m * G * h)}) × ${wait} = ${num(alone)}.`, `Together: 2 × ${below0((K - (m * G * h) / 2) * up)} − ${num(-alone)} = ${num(S, 4)} J·s.`],
        sense: "Height wins by far. At such a gentle speed the energy of motion is small compared with the energy of a few meters of height.",
        proof: () => actionOf(m, (t) => (t < up ? v * t : t < up + wait ? h : h - v * (t - up - wait)), 2 * up + wait, G, 6000),
      };
    },
  },
  {
    id: "best-path", name: "The path that wins",
    spot: "You're given two ends and a time, and you're asked about the path with the least action: how high it goes, how fast, or how much worse another path is.",
    teach: [
      "Imagine a game. Your ball has to be back in your hand after 2 seconds, and you pay for speed and get paid for height. If you go up a little, the pay grows quickly while the cost is still small. If you go higher, the cost catches up, because it grows as the square. The best deal is somewhere in between.",
      "The proof in the lesson says that the best deal is exactly what F = m a gives, so you never have to try out paths. A ball that's in the air for T seconds falls from its highest point for half of that, T/2. So the height is ½ g (T/2)², or g T²/8.",
      "With g = 10, that's 5 m for 2 seconds, 20 m for 4 seconds and 1.25 m for 1 second. The mass never matters, because it's a factor in both energies.",
      "What if the end is higher than the start? Then draw the straight line from start to end and put the same arch on top of it. The straight line is the best path without gravity, and the arch is what gravity adds.",
    ],
    see: {
      demo: { plot: "action", params: { t: 2 } },
      guess: "For 2 seconds the lowest point is at 4.9 m. Set the time to 3 seconds. Will the lowest point move to one and a half times that height, about 7 m? Then try 1 second.",
      saw: "It moves to about 11 m, more than twice as high, because the height goes as the square of the time, and 1.5 × 1.5 is 2.25. For 1 second it's only 1.2 m. The curve is steeper then too, since a short trip has no time to spare.",
    },
    plan: [
      "Write down what's fixed: both places and both times.",
      "With no force, the best path is a straight line at a steady speed, distance divided by time.",
      "With gravity and both ends at the same height, the ball falls for half of the time, so the top is at ½ g (T/2)² = g T²/8.",
      "With ends at different heights, take the straight line and put the arch of g T²/8 on top of it.",
      "For a path near the best one, the extra action goes as the square of how far off it is.",
    ],
    say: {
      ask: "If all paths are allowed, why doesn't the ball fly up a hundred meters and collect a lot of height?",
      points: ["Height counts as minus in the score, so it's a gain", "But the ball has to be up and back in the given time, so it would need to be very fast", "The cost of speed grows as the square, while the gain only grows in proportion", "So beyond a certain height the cost wins"],
      model: "Height does lower the score. But the ball has to be back in my hand on time. To go up a hundred meters and come down again in 2 seconds it would need an enormous speed, and the cost goes as the square of the speed. Twice the height brings twice the gain but four times the cost. So going higher only pays up to a certain point, and for 2 seconds that's 5 meters.",
    },
    step: "Why a compromise?",
    before: { lesson: "describing-motion", what: "how far something falls in a given time, ½ g t²" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE), arch = (H: number, T: number) => (t: number) => (4 * H * t * (T - t)) / (T * T);
      const [place, g] = r.pick([["", 10], ["", 10], [" on the Moon, where g is 1.6,", 1.6], [" on Mars, where g is 3.7,", 3.7]] as const), say = g === 10 ? ", with g = 10" : "";
      if (level === 1) {
        const T = r.pick(g < 5 ? [2, 3, 4, 5, 6, 8] : [0.6, 0.8, 1, 1.2, 1.4, 1.6, 2, 2.4, 3]), H = (g * T * T) / 8, kind = r.int(0, 2), ball = r.pick(["ball", "stone", "coin", "key", "apple", "tennis ball"]);
        const proof = (f: (h: number) => number) => () => f(lowest((h) => actionOf(1, arch(h, T), T, g, 400), 0, 100));
        if (kind === 0) return {
          question: `${capital(an(ball))} is thrown straight up${place} and caught at the same height ${num(T)} ${T === 1 ? "second" : "seconds"} later. How high does the path with the least action go${say}?`,
          right: { value: H, why: `It falls from the top for ${num(T / 2)} s, and ½ × ${num(g)} × ${num(T / 2)}² = ${num(H)} m.` },
          wrong: [
            { value: 4 * H, why: `You let it fall for the whole ${many(T, "second")}. But it goes up for half of the time and comes down for the other half.`, mistake: "whole-for-part", work: [`½ × ${num(g)} × ${num(T)}² = ${num(4 * H)} m`] },
            { value: 2 * H, why: "The ½ is missing. A falling object starts from rest, so it covers only half of what its final speed would give.", mistake: "stopped-early", work: [`${num(g)} × ${num(T / 2)}² = ${num(2 * H)} m`] },
            { value: (g * T) / 4, why: "The time has to be squared. In twice the time an object falls four times as far.", mistake: "grows-evenly", work: [`½ × ${num(g)} × ${num(T / 2)} = ${num((g * T) / 4)}`] },
          ],
          typed: { unit: "m", hint: "The winner is the path that F = m a gives. For how long does it fall from its highest point?" },
          solution: ["The path with the least action is the one that F = m a gives.", `Going up takes as long as coming down, so it falls from the top for ${num(T)} / 2 = ${num(T / 2)} s.`, `In that time it falls ½ g t² = ½ × ${num(g)} × ${num(T / 2)}² = ${num(H)} m, so that's how high it was.`],
          sense: g === 10 ? "The mass doesn't matter. A cherry and a cannonball would rise equally high in this time." : "With such weak gravity, height is worth less, so a slow trip is enough. The same time gives a much lower arch than on the Earth.",
          proof: proof((h) => h),
        };
        if (kind === 1) return {
          question: `${capital(an(ball))} is thrown straight up${place || ","} rises ${num(H)} m and is caught at the same height. For what time in the air is this the path with the least action${say}?`,
          right: { value: T, why: `From the top it falls ${num(H)} m, which takes √(2 × ${num(H)} / ${num(g)}) = ${num(T / 2)} s. Going up takes just as long, so that's ${num(T)} s in all.` },
          wrong: [
            { value: T / 2, why: "That's only the way down. The way up takes just as long.", mistake: "stopped-early", work: [`√(2 × ${num(H)} / ${num(g)}) = ${num(T / 2)} s`] },
            { value: (T * T) / 2, why: "The square root is missing. You doubled the square of the falling time instead of the time itself.", mistake: "grows-evenly", work: [`2 × ${num(H)} / ${num(g)} = ${num((T * T) / 4)}`, `2 × ${num((T * T) / 4)} = ${num((T * T) / 2)}`] },
            { value: T / Math.SQRT2, why: "The 2 in 2 H/g is missing. A falling object covers ½ g t², not g t².", mistake: "stopped-early", work: [`√(${num(H)} / ${num(g)}) = ${num(T / (2 * Math.SQRT2))} s`, `Twice that is ${num(T / Math.SQRT2)} s`] },
          ],
          typed: { unit: "s", hint: "How long does it take to fall from the top? And how long is the whole trip?" },
          solution: ["The winner is the path that F = m a gives.", `Falling ${num(H)} m takes √(2 H/g) = √(2 × ${num(H)} / ${num(g)}) = ${num(T / 2)} s.`, `Going up takes just as long, so the whole trip lasts ${num(T)} s.`],
          sense: "If you allow more time, a higher arch wins. If you allow less, a lower one does.",
          proof: () => solve((q) => lowest((h) => actionOf(1, arch(h, q), q, g, 200), 0, 100) - H, 0.05, 20),
        };
        const d = r.pick([6, 9, 12, 15, 18, 20, 24, 30, 36, 40]), t = r.pick([2, 3, 4, 5, 6, 8, 10]), v = d / t, thing = r.pick(["puck on smooth ice", "space probe with its engine off", "sled on smooth level ice", "stone sliding over a frozen lake"]);
        return {
          question: `A ${thing} is at one place now and has to be ${d} m farther along in ${t} seconds. No force acts along its path. Of all the trips that do this, take the one with the least action. How fast is it going at the halfway point?`,
          right: { value: v, why: `Without a force the best trip is a straight line at a steady speed, so it's ${d} / ${t} = ${num(v)} m/s the whole way.` },
          wrong: [
            { value: 2 * v, why: "That would fit a start from rest with the speed growing all the time. But the starting speed is free, and speeding up only costs more.", mistake: "ends-forgotten", work: [`2 × ${d} / ${t} = ${num(2 * v)} m/s`] },
            { value: d * t, why: "You multiplied. But with more time it can go slower, not faster.", mistake: "turned-over", work: [`${d} × ${t} = ${d * t}`] },
            { value: 0, why: "Standing still halfway saves energy for a moment. But then it has to hurry, and hurrying costs more than resting saves.", mistake: "name-for-law", work: ["Least action, so no motion: 0"] },
          ],
          typed: { unit: "m/s", hint: "With no force the score is only the energy of motion. Is it better to go at a steady speed, or slowly first and then fast?" },
          solution: ["With no force, only the energy of motion counts, ½ m v² added up over the time.", "Because of the square, hurrying costs more than dawdling saves. So the speed must never change.", `A steady speed that covers ${d} m in ${t} s is ${d} / ${t} = ${num(v)} m/s, at the halfway point and everywhere else.`],
          sense: "That's Newton's first law, and the mass doesn't matter.",
          // Another way: let it reach the middle of the way at any time, and look for the cheapest.
          proof: () => { const half = lowest((q) => (0.5 * (d / 2) ** 2) / q + (0.5 * (d / 2) ** 2) / (t - q), 0.01 * t, 0.99 * t); return d / 2 / half; },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const T = r.pick([1, 1.5, 2, 3, 4, 5, 6]), k = r.pick([2, 3, 0.5, 1.5, 4]), H = r.pick([0.8, 1, 1.2, 1.6, 2, 2.4, 3.2, 4, 5, 6]), pull = (8 * H) / (T * T), where = pull < 2 ? r.pick(["On an unknown moon,", "On a small moon of another planet,"]) : r.pick(["On another planet,", "In a rocket that speeds up steadily, so that things in it fall as they do on a planet,"]), back = r.chance(0.35);
          // No moon pulls harder than 2 and hardly any planet harder than 25.
          if (pull > 25) return null;
          if (back) return {
            question: `${where} the path with the least action rises ${num(H)} m when the ball has to be back in the hand after ${many(T, "second")}. How long must the trip last for the best path to rise ${num(H * k * k)} m?`,
            right: { value: T * k, why: `The height goes as the square of the time. It's ${fold(k * k)} as large, so the time is √${num(k * k)} = ${num(k)} times as long, which is ${num(T * k)} s.` },
            wrong: [
              { value: T * k * k, why: "You let the time grow as much as the height. But the height goes as the square of the time, so the time changes less.", mistake: "grows-evenly", work: [`${num(T)} × ${num(k * k)} = ${num(T * k * k)} s`] },
              { value: T / k, why: k > 1 ? "A higher arch needs more time, not less." : "A lower arch needs less time, not more.", mistake: "turned-over", work: [`${num(T)} / ${num(k)} = ${num(T / k)} s`] },
              { value: T * k ** 4, why: "You squared where you need a square root. The time is what gets squared to give the height.", mistake: "grows-evenly", work: [`${num(T)} × ${num(k * k)}² = ${num(T * k ** 4)} s`] },
            ],
            typed: { unit: "s", hint: "You don't know g, but you don't need it. How does the height of the best arch depend on the time?" },
            solution: ["The best path rises g T²/8. So whatever g is, the height goes as the square of the time.", `The new height is ${num(H * k * k)} / ${num(H)} = ${num(k * k)} times the old one.`, `So the time must be √${num(k * k)} = ${num(k)} times the old one: ${num(T)} × ${num(k)} = ${num(T * k)} s.`],
            sense: "You never had to know how strong gravity is there. The one throw told you.",
            proof: () => { const gg = (8 * H) / T ** 2; return solve((q) => lowest((h) => actionOf(1, arch(h, q), q, gg, 200), 0, 400) - H * k * k, 0.05, 40); },
          };
          return {
            question: `${where} the path with the least action rises ${num(H)} m when the ball has to be back in the hand after ${many(T, "second")}. How high does it rise when the ball may take ${many(T * k, "second")}?`,
            right: { value: H * k * k, why: `The time is ${fold(k)} as long, and the height goes as its square: ${num(H)} × ${num(k * k)} = ${num(H * k * k)} m.` },
            wrong: [
              { value: H * k, why: "You scaled the height in proportion to the time. But it goes as the square, as in any fall.", mistake: "grows-evenly", work: [`${num(H)} × ${num(k)} = ${num(H * k)} m`] },
              { value: H, why: "The time is one of the things we fix. With a different time, a different path wins.", mistake: "ends-forgotten", work: [`The best path is the best path: ${num(H)} m`] },
              { value: H / (k * k), why: k > 1 ? "More time makes a higher arch, not a lower one." : "Less time makes a lower arch, not a higher one.", mistake: "turned-over", work: [`${num(H)} / ${num(k * k)} = ${num(H / (k * k))} m`] },
            ],
            typed: { unit: "m", hint: "You don't know g, but you don't need it. The ball falls for half of the time. How does the distance it falls depend on that time?" },
            solution: ["The best path is the real one. The ball falls from its top for half of the time, so it rises g T²/8.", "Whatever g is, the height goes as the square of the time.", `The time is ${fold(k)} as long, so the height is ${fold(k * k)} as large: ${num(H)} × ${num(k)}² = ${num(H * k * k)} m.`],
            sense: k > 1 ? "With more time the ball can go high up and still not have to hurry too much." : "With so little time, the ball can't go high up and be back without a terrible hurry.",
            proof: () => { const gg = (8 * H) / T ** 2; return lowest((h) => actionOf(1, arch(h, T * k), T * k, gg, 300), 0, 400); },
          };
        }
        const T = r.pick([1, 2, 3, 4]), m = r.pick([0.5, 1, 2, 3]), best = (10 * T * T) / 8, off = r.pick([0.5, 1, 2]), k = r.pick([2, 3, 4, 0.5]), cost = ((8 * m) / (3 * T)) * off * off, high = r.chance(0.5), high2 = r.chance(0.5);
        // An arch that is too low must still go up.
        if (off * Math.max(1, k) >= best * 0.98) return null;
        return {
          question: `${capital(an(m))} kg ball is caught ${many(T, "second")} after the throw. The best path rises ${num(best)} m. A smooth arch that is ${num(off)} m too ${high ? "high" : "low"} has ${num(cost)} J·s more action. How much more action than the best path does an arch have that is ${num(off * k)} m too ${high2 ? "high" : "low"}?`,
          right: { value: cost * k * k, why: `Near the best path the extra action goes as the square of the error. The error is ${fold(k)} as large, so the extra is ${fold(k * k)} as large.` },
          wrong: [
            { value: cost * k, why: "You scaled the extra in proportion to the error. But the curve is flat at the bottom, so the extra goes as the square.", mistake: "grows-evenly", work: [`${num(cost)} × ${num(k)} = ${num(cost * k)}`] },
            { value: cost, why: k > 1 ? "A path that's farther off has to cost more than that." : "A path that's closer to the best one has to cost less than that.", mistake: "stopped-early", work: [`The extra from the question: ${num(cost)}`] },
            { value: cost / (k * k), why: k > 1 ? "The farther off a path is, the higher its score, not the lower." : "The closer a path is to the best one, the smaller the extra, not the larger.", mistake: "turned-over", work: [`${num(cost)} / ${num(k * k)} = ${num(cost / (k * k))}`] },
          ],
          typed: { unit: "J·s", hint: "The curve of the action is flat at the bottom. Does the extra go as the error or as its square? And does it matter whether you're too high or too low?" },
          solution: ["At the best path the score is flat. So the cost of a small error isn't proportional to the error, only to its square.", "The square doesn't care about the sign, so too high and too low cost the same.", `The error is ${fold(k)} as large, so the extra is ${fold(k * k)} as large: ${num(cost)} × ${num(k)}² = ${num(cost * k * k)} J·s.`],
          sense: "That's why paths very close to the best one are nearly as good as it is.",
          proof: () => actionOf(m, arch(best + (high2 ? 1 : -1) * off * k, T), T, 10, 3000) - actionOf(m, arch(best, T), T, 10, 3000),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const T = r.pick([1, 1.5, 2, 2.5, 3, 4]), h = r.pick([2, 3, 4, 5, 6, 8, 10, 12, -2, -4, -6, -10]), bump = (10 * T * T) / 8, mid = h / 2 + bump, up = h > 0, [to, from] = up ? r.pick([["a balcony", "the ground"], ["the deck of a tree house", "the lawn"], ["the deck of a ship", "a boat"]] as const) : r.pick([["the ground", "a window"], ["a boat", "a bridge"], ["the valley floor", "a rock"]] as const);
        if (mid < 0.5) return null;
        return {
          question: `${who} throws a ball from ${from} so that it is caught exactly ${many(T, "second")} later ${up ? `on ${to}, ${num(h)} m higher` : `on ${to}, ${num(-h)} m lower`}. On the path with the least action, how high above ${who}'s hand is it when half of the time is over? Take g = 10.`,
          right: { value: mid, why: `At half time the straight line from start to end is at ${num(h / 2)} m, and gravity adds the arch of g T²/8 = ${num(bump)} m on top.` },
          wrong: [
            { value: bump, why: `That would be right if it were caught at the height of the throw. Here the end is ${num(Math.abs(h))} m ${up ? "higher" : "lower"}, and the end is part of the question.`, mistake: "ends-forgotten", work: [`10 × ${num(T)}² / 8 = ${num(bump)} m`] },
            { value: h / 2, why: "That's the straight line, the best path without gravity. With gravity it pays to spend time higher up.", mistake: "stopped-early", work: [`${num(h)} / 2 = ${num(h / 2)} m`] },
            { value: h + bump, why: `At half time the straight line has covered only half of the ${num(Math.abs(h))} m.`, mistake: "whole-for-part", work: [`${num(h)} + ${num(bump)} = ${num(h + bump)} m`] },
            { value: h / 2 - bump, why: "The arch goes up, not down. Height counts as minus in the score, so it's a gain.", mistake: "minus-lost", work: [`${num(h / 2)} − ${num(bump)} = ${num(h / 2 - bump)} m`] },
          ],
          typed: { unit: "m", hint: "Start with the best path without gravity, a straight line at a steady speed. Then add the arch that gravity makes, g T²/8 at half time." },
          solution: ["The start, the end and the time are fixed. Without gravity the best path is a straight line at a steady speed.", `At half time this line is at ${num(h)} / 2 = ${num(h / 2)} m.`, `Gravity adds the same arch to every such path, wherever the ends are. At half time it's g T²/8 = 10 × ${num(T * T)} / 8 = ${num(bump)} m.`, `Together that's ${num(h / 2)} + ${num(bump)} = ${num(mid)} m above the hand.`],
          sense: `Newton agrees. The ball starts at ${num(h / T + 5 * T, 4)} m/s, and after ${num(T / 2)} s it's at ${num(h / T + 5 * T, 4)} × ${num(T / 2)} − 5 × ${num(T / 2)}² = ${num(mid)} m.`,
          proof: () => { const q = lowest((b) => actionOf(1, (t) => (h * t) / T + (4 * b * t * (T - t)) / (T * T), T, 10, 500), -60, 100); return h / 2 + q; },
        };
      }
      if (kind === 1) {
        const T = r.pick([1, 2, 3, 4, 6]), m = r.pick([0.1, 0.2, 0.3, 0.5, 0.6, 1, 2]), S = (-m * 100 * T ** 3) / 24, H = (10 * T * T) / 8, k = r.pick([2, 3, 0.5]), known = r.chance(0.5);
        if (known) return {
          question: `${capital(an(m))} kg ball is caught after ${many(T, "second")}, and the path with the least action scores ${num(S)} J·s. What is the least score when the ball may take ${many(T * k, "second")}?`,
          right: { text: `${num(S * k ** 3)} J·s`, value: S * k ** 3, why: `Both average energies go as the height, so as the square of the time. The score adds them up over the time, which brings one more power: ${num(k)}³ = ${num(k ** 3)}.` },
          wrong: [
            { text: `${num(S * k)} J·s`, value: S * k, why: "You scaled the score only with the time. But when the time changes, the height and the speed of the ball change too.", mistake: "grows-evenly", work: [`${num(S)} × ${num(k)} = ${num(S * k)}`] },
            { text: `${num(S * k * k)} J·s`, value: S * k * k, why: "The energies do go as the square of the time. But the time they last changes too, and that brings one more power.", mistake: "stopped-early", work: [`${num(S)} × ${num(k)}² = ${num(S * k * k)}`] },
            { text: `${num(S)} J·s`, value: S, why: "The least score depends on the time you allow. With a different time, it's a different contest.", mistake: "ends-forgotten", work: ["Least is least"] },
          ],
          solution: [`With ${fold(k)} the time the best path rises ${fold(k * k)} as high, because the height goes as the square.`, "The energy of height goes as the height. So does the energy of motion, because at the hand it's as large as the energy of height is at the top.", `So the average difference is ${fold(k * k)} as large, and it lasts ${fold(k)} as long.`, `The score is multiplied by ${num(k * k)} × ${num(k)} = ${num(k ** 3)}: ${num(S)} × ${num(k ** 3)} = ${num(S * k ** 3)} J·s.`],
          sense: "As a formula, the least score is −m g² T³/24. For 1 kg, 2 s and g = 10 that's the −33.3 from the lesson.",
          proof: () => { const t = T * k, h = lowest((q) => actionOf(m, arch(q, t), t, 10, 400), 0, 400); return actionOf(m, arch(h, t), t, 10, 3000); },
        };
        return {
          question: `${capital(an(m))} kg ball is thrown up and caught ${many(T, "second")} later. What is the least action it can have, with g = 10? In a smooth arch the average height is two thirds of the top.`,
          right: { text: `${num(S)} J·s`, value: S, why: `The best arch rises ${num(H)} m. On average that's ${num((2 / 3) * m * 10 * H, 4)} J of height and ${num((m * 10 * H) / 3, 4)} J of motion. Motion minus height, times ${num(T)} s, is ${num(S)}.` },
          wrong: [
            { text: `${num(-m * 10 * H * T)} J·s`, value: -m * 10 * H * T, why: `You had it at the top, ${num(H)} m up, for the whole time, and you left out the motion.`, mistake: "whole-for-part", work: [`−${num(m)} × 10 × ${num(H)} × ${num(T)} = ${num(-m * 10 * H * T)}`] },
            { text: `${num(m * 10 * H * T)} J·s`, value: m * 10 * H * T, why: "You added the two energies, which gives the total energy times the time. In the score the energy of height is subtracted.", mistake: "minus-lost", work: [`${num(m * 10 * H, 4)} J, which stays the same, × ${num(T)}`] },
            { text: "0 J·s", value: 0, why: "Zero is the score of a ball that stays in the hand. Going up does better, because height is a gain.", mistake: "name-for-law", work: ["The least is nothing at all"] },
          ],
          solution: [`The winner is the real throw. It rises g T²/8 = 10 × ${num(T * T)} / 8 = ${num(H)} m.`, `Its total energy is what it has at the top, ${num(m)} × 10 × ${num(H)} = ${num(m * 10 * H, 4)} J.`, `On average two thirds of that is height, ${num((2 / 3) * m * 10 * H, 4)} J, and one third is motion, ${num((m * 10 * H) / 3, 4)} J.`, `S = (${num((m * 10 * H) / 3, 4)} − ${num((2 / 3) * m * 10 * H, 4)}) × ${num(T)} = ${num(S)} J·s.`],
          sense: "It's below zero, so it beats the ball that stays in the hand. Every other path scores higher than this.",
          proof: () => { const h = lowest((q) => actionOf(m, arch(q, T), T, 10, 400), 0, 400); return actionOf(m, arch(h, T), T, 10, 3000); },
        };
      }
      const T = r.pick([1, 1.5, 2, 2.5, 3, 4]), H = 5 * T * T, thing = r.pick(["ball", "stone", "toy rocket without fuel", "tennis ball"]);
      return {
        question: `This time only the start is fixed: the ${thing} is in ${who}'s hand at time 0. Where it is after ${many(T, "second")} is left open. Then the piece m v η at the end has to vanish for every η, so the speed at the end must be 0. Where is the ${thing} at the end, on the path that makes the action flat? Take g = 10.`,
        right: { value: H, why: `It rises and comes to rest just at the end. It loses 10 m/s each second, so it must start at ${num(10 * T)} m/s, and it climbs ½ × 10 × ${num(T)}² = ${num(H)} m.` },
        wrong: [
          { value: 0, why: "Without a fixed end, nothing brings it back to the hand. Being high up is a gain in the score, so that's where it goes.", mistake: "ends-forgotten", work: ["Back in the hand: 0 m"] },
          { value: H / 4, why: "That's the top of a throw that gets caught again, where the end is fixed. Here the whole time can be used for going up.", mistake: "ends-forgotten", work: [`10 × ${num(T)}² / 8 = ${num(H / 4)} m`] },
          { value: 2 * H, why: `You had it going up at ${num(10 * T)} m/s the whole time. But it slows down to rest at the end, so on average it has half of that.`, mistake: "wrong-average", work: [`${num(10 * T)} × ${num(T)} = ${num(2 * H)} m`] },
          { value: -H, why: "Falling would raise the score. The height goes below zero, and with the minus in front that's a cost.", mistake: "minus-lost", work: [`−½ × 10 × ${num(T)}² = ${num(-H)} m`] },
        ],
        typed: { unit: "m above the hand", hint: "In between, F = m a still holds, so its upward speed falls by 10 m/s each second. How fast must it start to be at rest at the end?" },
        solution: ["In between nothing is new. For bends that are zero at the end the old proof holds, so a = −g.", "Now let the end move by η. The leftover piece is m v η at the end. It must be zero for the score to be flat, so v = 0 there.", `The speed drops by 10 m/s each second and is 0 after ${num(T)} s. So it started at ${num(10 * T)} m/s.`, `Its average speed is ${num(5 * T)} m/s, for ${many(T, "second")}, so it climbs ${num(H)} m.`],
        sense: `That's four times as high as the throw that has to come back, ${num(H / 4)} m. You can see how much the fixed end matters.`,
        proof: () => lowest((h) => actionOf(1, (t) => h * (1 - (1 - t / T) ** 2), T, 10, 600), -200, 400),
      };
    },
  },
  {
    id: "flat-score", name: "Why a flat score gives F = m a", concept: true,
    spot: "The question is about the proof: what is held fixed, what a small bend does, which pieces drop out, what \"least\" really means, or how the principle and Newton's law fit together.",
    teach: [
      "Imagine you're a tiny ant at the very bottom of a salad bowl. One step to the left or right hardly takes you any higher. On the wall of the bowl, though, one step up or down makes a real difference. So you can tell you're at the bottom without seeing the bowl, because it's where a small step makes almost no difference.",
      "The true path is a bottom like that, except that a step is now a bend of the whole path. So bend it a little and see whether the score changes in proportion. If it does, this isn't the true path, because bending it the other way would lower the score.",
      "Now make the bend short as well as small, a bump that lasts just an instant. Then the test is about that one instant. The score changes in two ways, through the speed and through the potential energy, and the two have to cancel: m a on one side, minus the slope of V on the other. That's F = m a at this moment, and you can put the bump at any moment you like.",
      "So judging the whole path and following a rule at each moment are the same law, and you can go from one to the other and back.",
    ],
    see: {
      demo: { plot: "wobble", params: { n: 1 } },
      guess: "Zero is the true throw. The first curve shows how a bend changes the score through the speed, and the second shows how it changes it through the height. What will the two together look like near zero: a slope, or flat?",
      saw: "Each one alone is a slope, but the two slopes are opposite, so together they're flat at zero. A bend of 1 m costs 1.23 joule-seconds, and one of 0.1 m costs only 0.0123, a hundred times less. If the bend has two bumps, the same size costs four times as much, because the ball has to wiggle faster.",
    },
    plan: [
      "The start and the end are fixed, each with its place and time. Everything in between may be bent.",
      "Look for the part of the change that's proportional to the bend. Squares of small things drop out.",
      "Move the rate of change from the bend over to the momentum. What's left over sits at the two ends, and it's zero there.",
      "Whatever multiplies the bend must be zero at each moment, because the bend could be a bump at any moment.",
      "Be careful with \"least\". It's only sure for short pieces, but \"flat\" is always right.",
    ],
    say: {
      ask: "How can a rule about a whole trip and a rule about each single moment be the same law?",
      points: ["If the whole path is the best, each short piece must be the best between its own ends", "A tiny bump at one moment tests only that moment", "For that moment it gives m a = −(slope of V)", "And a path that obeys this at each moment has a flat score"],
      model: "Take the path with the best score and look at a short piece of it. If you could improve that piece, you could improve the whole path, so each piece must be the best between its own ends. For a very short piece, all that counts is the acceleration and the slope of the potential right there, and the condition becomes F = m a. It works backward too: if F = m a holds at each moment, no small bend anywhere changes the score in proportion to its size. So the two rules say the same thing.",
    },
    step: "Why the score must be flat",
    before: { lesson: "least-time", what: "the same idea for light, which takes a path whose time hardly changes when you bend it a little" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, from, to] = r.pick([["A ball", "leaves your hand at noon", "is back in it 2 seconds later"], ["A space probe", "passes the Earth on 1 May", "passes Mars on 1 December"], ["A puck", "starts at one side of the rink", "touches the other side 3 seconds later"], ["An electron", "leaves the wire at one moment", "arrives at the screen a little later"]] as const);
          return {
            question: `${thing} ${from} and ${to}. The principle of least action compares all the paths in between. What is free to change from path to path?`,
            right: ["Everything in between, and also the speed at the start", "Only the two places and the two moments are fixed. The starting speed is part of the path."],
            wrong: [["Only the path in between, while the speed at the start is given", "That's how Newton's question works. Here the end is given instead, and the best path tells you the starting speed.", "ends-forgotten"], ["Also the moment of arrival, as long as the place is right", "With more time or less time a different path would win. Both ends are fixed, in place and in time.", "ends-forgotten"]],
            solution: ["Make a list. What's fixed is where and when it starts, and where and when it ends.", "That's all. So the shape of the path, the speeds along it, and even the speed at the very start are free.", "Among all those paths, the one with the flat score is the true one."],
            sense: "Newton needs a place and a speed at the start. The principle needs a place at the start and a place at the end. Either one is enough to pick out one path.",
            because: "The starting speed alone already decides where it will end up. So if the speed and the end were both given, there would usually be no true path that fits.",
          };
        },
        (r) => {
          const gain = r.pick([0.2, 0.3, 0.4, 0.5, 0.8]), who = r.pick(PEOPLE);
          return {
            question: `${who} bends a path a little, and the score grows by ${gain} J·s. Half of this bend makes it grow by ${num(gain / 2)}, and a tenth of it by ${num(gain / 10)}. What follows?`,
            right: ["It wasn't the true path, since the opposite bend would lower the score", `The change is proportional to the bend. So if you turn the bend over, the score changes by −${gain}.`],
            wrong: [["It was the true path, since the bend made the score larger", "That isn't enough. Try the same bend turned over. Since the change is proportional, it makes the score smaller.", "name-for-law"], ["It was the true path, since a small bend changes the score only a little", "On any path a small bend changes little. What counts is how the change shrinks: in proportion to the bend, as here, or as its square.", "grows-evenly"]],
            solution: ["Half the bend gives half the change, and a tenth gives a tenth. So the change is proportional to the bend.", `Then a bend in the other direction changes the score by −${gain}, so there's a path with a lower score.`, "At the true path, the change may only go as the square of the bend."],
            sense: "It's like standing on a slope. If a step north takes you up, a step south takes you down, so you aren't at the bottom.",
            because: "At a lowest point the curve goes up on both sides. A straight slope goes up on one side only.",
          };
        },
        (r) => {
          const what = r.pick(["the path of a comet", "the flight of a golf ball without air", "the swing of a pendulum", "the orbit of a satellite around the Moon", "the motion of a bead on a spring"]), [a, b] = r.some(PEOPLE, 2);
          return {
            question: `${a} works out ${what} with F = m a, in many small steps. ${b} looks for the path with the flat score between the same two ends. Neither makes a mistake. How do the results compare?`,
            right: ["They are the same", "The flat score gives F = m a at each moment, and F = m a gives a flat score. It's one law said two ways."],
            wrong: [[`${b}'s path is a little better, since it's the best one`, "It is the best one, and it's also the one nature takes. So F = m a leads to it too.", "two-laws"], [`Only ${a}'s is right, because the principle is made for balls`, "The proof used any potential energy and any fixed ends. It was never only about balls.", "one-example-only"]],
            solution: ["Bend the true path with a bump at one moment. The score is flat only if m a = −(slope of V) at that moment.", "That's true for every moment, so the path with the flat score obeys F = m a all along.", "Read it backward, and a path that obeys F = m a has a flat score. So both find the same path."],
            sense: `They start from different things. ${a} needs the speed at the start, and ${b} needs the place at the end.`,
            because: "In the lesson one law turned into the other line by line, and you can read each line in both directions.",
          };
        },
        (r) => {
          const [other, V] = r.pick([["a weight on a spring", "the energy stored in the spring"], ["a planet near the Sun", "the energy of gravity between the two"], ["an electron near a charged plate", "its charge times the voltage"], ["two magnets sliding on ice", "the energy between the two magnets"]] as const);
          return {
            question: `We found F = m a from the score with a thrown ball in mind. Does the same proof hold for ${other}?`,
            right: ["Yes, if you put in the right potential energy for V", `Here V is ${V}. All the proof needed was that V has a slope.`],
            wrong: [["No, because V = m g x is true only for a ball near the ground", "You're right about m g x, but the proof was done with any V(x). The ball was only put in at the end.", "one-example-only"], ["Yes, but only roughly, since it was found for a ball", "Nothing in it is rough. No step used anything special about the ball.", "one-example-only"]],
            solution: ["Go through the steps. The speed part gave −m a times the bend, and that's true for any mass.", "The potential energy gave −(slope of V) times the bend, and that's true for any V.", `So m a = −(slope of V), and here V is ${V}.`],
            sense: "A single quantity, V, holds the forces on all the parts.",
            because: "If a step had needed gravity, there would be a g in the general result. But there's none in m a = −(slope of V).",
          };
        },
      ],
      2: [
        (r) => {
          const cost = r.pick([0.5, 0.8, 1.2, 2, 3, 4, 6]), k = r.pick([2, 3, 5, 10]);
          return {
            question: `On a true path, a certain small bend adds ${cost} J·s to the score. What does the same bend add when it's made ${k} times smaller?`,
            right: [`${num(cost / (k * k))} J·s`, `At a flat place the change goes as the square, so it's ${k} × ${k} = ${k * k} times less.`],
            wrong: [[`${num(cost / k)} J·s`, "That would be a change in proportion to the bend. On the true path that part is zero.", "grows-evenly", [`${cost} / ${k} = ${num(cost / k)}`]], ["Nothing at all", "It's very little, but not nothing. Only the part proportional to the bend is zero, and the square is still there.", "name-for-law"]],
            solution: ["At the true path the score is flat, so nothing changes in proportion to the bend.", "What's left goes as the square of the bend.", `A bend ${k} times smaller costs ${k}² = ${k * k} times less: ${cost} / ${k * k} = ${num(cost / (k * k))} J·s.`],
            sense: "That's why a guess that's a little off is still very good.",
            because: "If you turn the bend over, the extra has to stay the same, since the score goes up on both sides. The simplest thing that ignores the sign is a square.",
          };
        },
        (r) => {
          const [m, v, w] = r.pick([[1, 3, 0.1], [2, 5, 0.1], [1, 6, 0.2], [2, 4, 0.01], [4, 2, 0.1], [2, 10, 0.1]] as const);
          return {
            question: `A bend changes the speed at one moment from ${v} to ${num(v + w)} m/s, and m is ${m} kg. The energy of motion becomes ${num(0.5 * m * v * v)} + ${num(m * v * w)} + ${num(0.5 * m * w * w)} J. Which part belongs in the test for the true path?`,
            right: [`Only ${num(m * v * w)}, the piece m v w`, "It's proportional to the bend, and that's the only part the test asks for."],
            wrong: [[`${num(m * v * w)} and ${num(0.5 * m * w * w)}, everything that is new`, "The last piece goes as the square of the bend. Make the bend ten times smaller, and that piece gets a hundred times smaller, so it can't tell a slope from a flat place.", "grows-evenly"], ["All three, since all of them are energy", "The first piece is there even without a bend, so it isn't a change.", "stopped-early"]],
            solution: [`½ m (v + w)² = ½ m v² + m v w + ½ m w². With the numbers: ${num(0.5 * m * v * v)} + ${num(m * v * w)} + ${num(0.5 * m * w * w)}.`, "The first is the old energy, not a change.", "The second is proportional to w, and the third goes as its square.", "Flat means there's no change in proportion to the bend. So the test looks only at the second piece."],
            sense: `The third piece matters too, but for another question: whether the flat place is a lowest point.`,
            because: "Halve w and look again. The second piece is halved, but the third is quartered. The smaller the bend, the more the second one dominates.",
          };
        },
        (r) => {
          const what = r.pick(["puck", "marble", "space capsule"]), t = r.pick([2, 3, 4, 5]);
          return {
            question: `At the start a ${what} is at a certain place, and no force acts on it. Where it is after ${t} seconds is left completely open. Which path has the least action now?`,
            right: ["It stays where it is", "With the end free, it doesn't have to go anywhere, and any speed costs something."],
            wrong: [["A straight line at a steady speed to some place", "That's the best way to get to a given place. If the place is open, the cheapest thing is not to go at all.", "ends-forgotten"], ["None, because the principle needs a second end", "It still works. The leftover piece m v η at the end must then be zero for every η, and that means v = 0.", "ends-forgotten"]],
            solution: ["The score is only the energy of motion, added up, and that's never below zero.", "If both ends were fixed it would have to get there, and the steady straight line would be cheapest.", "With the end open it can do even better: no motion at all, for a score of zero.", "In the proof you see this in the piece m v η at the end. For a free η it vanishes only if v is 0."],
            sense: "So the fixed ends aren't a side remark. They're half of the question.",
            because: `Any trip that ends d meters away costs at least ½ m (d/${t})² × ${t}, and that's smallest for d = 0.`,
          };
        },
        (r) => {
          const [thing, holder] = r.pick([["a weight on a string", "the string"], ["a bead on a bent wire", "the wire"], ["a skateboard in a half-pipe", "the wall of the pipe"], ["a car on a roller coaster", "the rails"]] as const);
          return {
            question: `For ${thing}, the principle gives the right motion, although the force from ${holder} never appears in V. Why can we leave it out?`,
            right: ["It points across the motion, and none of the paths we compare go that way", `Because of ${holder}, only certain places are possible. A bend along them never moves against that force.`],
            wrong: [["It always just cancels the weight", "At rest it may, but during the motion it's sometimes larger, sometimes smaller, and often points another way. It drops out because it does no work in any allowed bend.", "one-example-only"], ["The principle gives only a rough motion, without such forces", "The motion comes out exactly. That force is already taken into account, because we compare only the allowed paths.", "two-laws"]],
            solution: [`Because of ${holder}, only certain places are possible. So describe the motion by one number along them, such as an angle.`, "All the paths we compare stay on these places. A small bend goes along them, never across.", `The force from ${holder} points across. So it does no work in any bend and changes no score.`, "What's left is the energy of motion and the energy of height, and those give the motion."],
            sense: "With Newton's method you'd need two force arrows, and you'd have to find that force first.",
            because: "An energy changes by the force times the distance along the force. For every allowed bend that distance is zero.",
          };
        },
      ],
      3: [
        (r) => {
          const [P, half] = r.pick([[2, 1], [3, 1.5], [4, 2], [1, 0.5], [6, 3]] as const), long = r.chance(0.5), T = long ? round(half * r.pick([1.4, 1.6, 1.8]), 3) : round(half * r.pick([0.4, 0.6, 0.8]), 3);
          return {
            question: `A weight on a spring needs ${many(P, "second")} for one full back and forth. You look at a piece of its true motion that lasts ${many(T, "second")}. Does this piece have the lowest score of all paths between its ends?`,
            right: long ? ["No, some paths score lower, but the score is still flat", `The piece is longer than half of one full back and forth, ${many(half, "second")}. The score is always flat, but it's only sure to be the least up to there.`] : ["Yes, it's the least, and it's flat as well", `The piece is shorter than half of one full back and forth, ${many(half, "second")}. Up to there the true path has the lowest score.`],
            wrong: [long ? ["Yes, the principle says that the true path always has the least action", "That's what the name says. What's always true is that the score is flat. For a spring, \"least\" ends at half of one full back and forth.", "name-for-law"] : ["No, for a spring the true path is never the least", "Another path can do better only on long trips, longer than half of one full back and forth. This piece is shorter than that.", "whole-for-part"], [long ? "No, so F = m a doesn't hold for such a long piece" : "It's the least only for a thrown ball, not for a spring", long ? "F = m a always holds. It comes from the flat score, and the score is flat for any length." : "For short enough pieces it's true for every potential energy.", long ? "two-laws" : "one-example-only"]],
            solution: [`Half of one full back and forth is ${many(half, "second")}.`, `The piece lasts ${many(T, "second")}, so it's ${long ? "longer" : "shorter"} than that.`, long ? "On longer trips the spring energy counts as minus for so long that a bend can gain more from it than its speed costs. So another path scores lower." : "On short trips every bend has to be quick, so its speed costs more than the spring energy can bring.", "The score is flat in both cases, and that's what gives F = m a."],
            sense: "For a bend with one bump, the cost of the speed goes as 1/T² and the gain from the spring doesn't. So with enough time the gain wins.",
            because: "Start swings of different sizes at the same place. After exactly half of one full back and forth they all come together again. From there on, neighbors of the true path can do as well or better.",
          };
        },
        (r) => {
          const [shift, thing] = r.pick([[5, "ball"], [20, "stone"], [100, "satellite"], [12, "marble"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} counts the potential energy of a ${thing} from another zero, so that V is ${shift} J larger everywhere. What happens to the scores and to the winner?`,
            right: ["All scores drop by the same amount, and the same path wins", `Every path loses ${shift} J times the time of the trip, and all the paths take the same time.`],
            wrong: [["All scores change, so another path wins", "They all change by the same amount. If you take one second off every runner's time, the same runner still wins.", "ends-forgotten"], ["All scores grow by the same amount, and the same path wins", `You're right about the winner. But V has a minus in the score, so ${shift} J more of it makes every score lower.`, "minus-lost"]],
            solution: [`V has a minus in the score. So ${shift} J more in V means ${shift} J less in the difference, at every moment.`, `Over a trip of T seconds each score drops by ${shift} × T.`, "The start and the end are fixed in time, so T is the same for all paths.", "All scores drop by the same amount, so the winner stays. The slope of V hasn't changed either, so the force is the same."],
            sense: "It would be strange if the motion depended on whether you count heights from the floor or from sea level.",
            because: "A constant has no slope, and only the slope of V enters m a = −(slope of V).",
          };
        },
        (r) => {
          const [m1, k] = r.pick([[0.5, 2], [0.2, 10], [1, 5], [0.1, 3], [2, 4]] as const);
          return {
            question: `Two stones are thrown up and caught after the same time. One has a mass of ${num(m1)} kg, the other ${num(m1 * k)} kg. What does the principle say about their paths?`,
            right: ["Every score of the heavy one is larger by the same factor, so the same path wins", `The mass is a factor in both energies. So each path's score is multiplied by ${k}, and their order stays the same.`],
            wrong: [["The heavy one stays lower, because height costs it more", "Height is a gain, not a cost, and speed costs the heavy one more by the same factor. The two balance at the same height.", "minus-lost"], ["The heavy one goes higher, because height brings it more", `It's true that height brings it ${k} times as much. But speed costs it ${k} times as much too.`, "stopped-early"]],
            solution: ["The energy of motion is ½ m v², and the energy of height is m g x. Both have the mass in front.", `With ${k} times the mass, the score of every path is ${k} times as large.`, "If you multiply all the scores by the same number, the lowest one stays the lowest.", "So both stones take the same path."],
            sense: "All things fall alike, whatever they weigh, and you can see it right there in the score.",
            because: "On a spring it's different. There only the energy of motion contains the mass, and a heavier weight really does swing more slowly.",
          };
        },
        (r) => {
          const [thing, back] = r.pick([["a crate being pushed across a floor", "the floor rubs against the motion"], ["a boat in a lake", "the water drags against the motion"], ["a sled on dry snow", "the snow rubs against the motion"]] as const);
          return {
            question: `For ${thing}, ${back}. Why can't you put this into the score as a potential energy V(x)?`,
            right: ["At one and the same place the force can point either way, depending on which way it moves", "At each place V has only one slope, and it can't know which way you're going."],
            wrong: [["You can: pushing takes work, so V grows with the distance, as it does when you lift a ball", "Lift a ball and let it go, and you get your work back. Push something against friction and let it go, and nothing comes back, because the work isn't stored.", "one-example-only"], ["Because friction doesn't obey F = m a", "It does. F = m a holds with friction too. You just can't get this force from a single V(x).", "two-laws"]],
            solution: ["If the force came from V, it would be minus the slope of V at that place.", "If you go east, friction pushes west. If you go west past the same spot, it pushes east.", "That's two directions at one place, but V has only one slope there.", "So there's no V(x) for it. Underneath, friction is countless little pushes between atoms, and those do have potential energies."],
            sense: "You can see it in the energy too. Push something there and back to the same spot. With a V you'd get your work back, but with friction you don't.",
            because: "A round trip through a potential energy costs nothing in total. A round trip with friction always costs something.",
          };
        },
      ],
    }),
  },
  {
    id: "symmetry-keeps", name: "What a symmetry keeps the same", concept: true,
    spot: "Something moves near walls, wires, stars or magnets, and the question is what stays the same: the energy, a part of the momentum, or the angular momentum.",
    teach: [
      "Imagine a huge, perfectly even snowfield in the dark. While you're asleep on your sled, somebody moves you a hundred meters to the east. When you wake up, nothing you can see or feel tells you it happened. That's a symmetry, a change that makes no difference.",
      "The proof in the lesson turns this into something you can use. If a shift to the east makes no difference to any energy, the momentum toward the east is conserved. If it doesn't matter when things happen, the energy is conserved. And if a turn about some axis makes no difference, the angular momentum about that axis is conserved.",
      "You have to check each direction, though. Take a hillside that rises to the north and is level from west to east. A shift to the east makes no difference, but a shift to the north does. So a stone sliding there keeps only the part of its momentum toward the east. Toward the north it loses, in each second, just as much as the slope of V.",
      "So don't ask \"is momentum conserved?\". Ask which shifts, which turns and which delays V doesn't notice.",
    ],
    see: {
      demo: { module: "projectile", params: { angle: 60, speed: 30, airDensity: 0 }, sliders: ["angle", "speed"] },
      guess: "A ball flies without air. If you shift its whole flight sideways, no energy changes. If you lift it, the energy of height does. So which of the two parts of its velocity will stay the same all the way? Guess, then look at the graph of the velocity.",
      saw: "The horizontal part stays at 15 m/s from start to end. The upward part falls steadily, by 9.8 m/s every second, through zero and below. One symmetry is there and one is missing, and each part of the momentum follows its own.",
    },
    plan: [
      "List what's around: ground, walls, wires, other objects. They make V.",
      "Shift the moving object a little in one direction. If V stays the same everywhere along its path, this part of the momentum is conserved.",
      "Turn it about an axis. If V stays the same, the angular momentum about this axis is conserved.",
      "Let it all happen a bit later. If V stays the same, the energy is conserved.",
      "If V does notice the change, that quantity isn't conserved, and the slope of V says how fast it changes.",
    ],
    say: {
      ask: "Why does a planet keep its angular momentum but not its momentum?",
      points: ["The energy between the planet and the Sun depends only on the distance", "Turning the whole orbit about the Sun doesn't change any distance", "Shifting the orbit while the Sun stays put does change distances", "So the turn is a symmetry and the shift isn't"],
      model: "The energy between the planet and the Sun depends only on how far apart they are. If I turn the whole orbit around the Sun, all the distances stay the same, so nothing notices, and that's why the angular momentum is conserved. If I shift the orbit to one side while the Sun stays in place, the distances change. The shift does get noticed, so the planet's momentum isn't conserved. It keeps changing direction as the planet goes around.",
    },
    step: "Going deeper: why a symmetry keeps something the same",
    before: { lesson: "symmetry", what: "which symmetry goes with which conserved quantity" },
    make: fromCases({
      1: [
        (r) => {
          const [scene, right, why] = r.pick([["A stone slides over a wide frozen lake without friction", "Its momentum over the ice, in every direction", "You can shift the motion any way you like over the level ice, and no energy changes."], ["A probe drifts far away from all stars", "Its momentum, in every direction", "There's nothing nearby. You can shift its path anywhere, and no energy changes."], ["An air hockey puck glides over a large level table", "Its momentum over the table, in every direction", "You can shift the motion any way you like over the level table, and no energy changes."]] as const);
          return {
            question: `${scene}. Because nothing notices a small shift of the whole motion, something stays the same. What?`,
            right: [right, why],
            wrong: [["Nothing, because its place changes all the time", "Its place does change, at a perfectly steady rate. But no part of its momentum changes.", "momentum-in-one-piece"], ["Only its speed, while the direction may change", "Momentum is an arrow. If each of its parts stays the same, so does its direction.", "momentum-in-one-piece"]],
            solution: ["Shift the whole motion a little in one direction. No speed changes, and no potential energy does either.", "So the score doesn't change, and the proof says that in this direction m v at the end equals m v at the start.", "That's true for each direction in which a shift makes no difference."],
            sense: "It's Newton's first law again, and this time it comes from a symmetry.",
            because: "For the momentum to change, something would have to push, and a push is a slope of V. Where a shift changes nothing, V has no slope.",
          };
        },
        (r) => {
          const [planet, star] = r.pick([["The Earth", "the Sun"], ["A comet", "the Sun"], ["A moon", "its planet"], ["A satellite", "the Earth"]] as const);
          return {
            question: `${planet} goes around ${star}. The energy between the two depends only on their distance. Which change of the whole orbit does this energy not notice?`,
            right: [`A turn about ${star}, so the angular momentum stays the same`, `A turn about ${star} doesn't change any distance.`],
            wrong: [[`A shift to one side while ${star} stays, so the momentum stays the same`, `After a shift, some points of the orbit would be closer to ${star} and others farther away. V notices that.`, "momentum-in-one-piece"], [`Both, so momentum and angular momentum stay the same`, `You're right about the turn. But a shift changes the distances to ${star}, so the momentum isn't conserved. Its direction keeps changing.`, "momentum-in-one-piece"]],
            solution: ["V depends only on the distance. So ask which changes leave all the distances the same.", `Turning the orbit about ${star} does, but shifting it to one side doesn't.`, "This symmetry keeps the angular momentum the same: m × (sideways part of v) × r."],
            sense: "That's Kepler's rule of equal areas: far out it moves slowly, and close in it moves fast.",
            because: `The pull points straight at ${star}. A pull toward the axis has no lever arm, so it can't change the angular momentum.`,
          };
        },
        (r) => {
          const [scene, clock] = r.pick([["A pendulum swings while somebody slowly pulls up its string", "The length of the string depends on the time"], ["An electron flies between two plates while the voltage on them is being raised", "The voltage depends on the time"], ["A ball bounces on a spring that somebody is winding tighter", "The strength of the spring depends on the time"]] as const);
          return {
            question: `${scene}. Leave friction out. Is the energy of the moving object conserved?`,
            right: ["No, because V depends on the clock here", `${clock}. The same motion a little later would meet a different V.`],
            wrong: [["Yes, energy is always conserved", "In total it is. But here something outside does work, so the energy of this object alone changes. In the proof you see it because V depends on the clock.", "whole-for-part"], ["Yes, because without friction motion and V only turn into each other", "That's true for a thrown ball, because nobody changes V. Here somebody does, and that puts energy in or takes it out.", "one-example-only"]],
            solution: ["The energy is conserved if the same motion could run a little later and nothing would notice.", `${clock}. So a motion that runs late meets a different V.`, "This symmetry is missing, so the energy of the object isn't conserved."],
            sense: "If you count in the person or the machine that makes the change, the total energy is conserved again.",
            because: "Whoever makes the change has to push or pull for it, and force times distance is the energy that goes in or comes out.",
          };
        },
        (r) => {
          const [thing, east] = r.pick([["A stone is thrown from a hill toward the east", "east"], ["A bottle falls from a train that runs north", "north"], ["A golf ball flies off toward the west", "west"]] as const);
          return {
            question: `${thing}. Leave the air out. Which part of its momentum stays the same?`,
            right: [`The part toward the ${east}`, "A level shift changes no height, so V doesn't notice it. But it does notice a shift upward."],
            wrong: [["None, because gravity pulls on it", "Gravity changes only the vertical part. A level shift makes no difference to the energy.", "momentum-in-one-piece"], ["All of it, because no air slows it down", "The vertical part changes all the time. V grows with the height, so there the symmetry is missing.", "momentum-in-one-piece"]],
            solution: ["V = m g × height. If you shift the whole flight sideways, no height changes, so V doesn't notice.", `So the horizontal part of the momentum, toward the ${east}, is conserved.`, "If you lift the flight, every height grows, and V notices. So the vertical part isn't conserved."],
            sense: "Each second it loses m g of upward momentum, and none of the other part.",
            because: "The only force points straight down, and a force can only change the part of the momentum along its own direction.",
          };
        },
      ],
      2: [
        (r) => {
          const [thing, place, along, across, higher] = r.pick([
            ["A skater rolls through a long, level half-pipe, up one wall and up the other", "the half-pipe", "along the pipe", "from wall to wall", "it's higher or lower on the wall"], ["A marble slides along a long, level rain gutter, swinging from side to side", "the gutter", "along the gutter", "from side to side", "it's higher or lower on the side"],
            ["A canoe without a paddle drifts through a long straight canal and bumps softly from bank to bank", "the canal", "along the canal", "from bank to bank", "it runs into the bank"], ["A bobsled glides through a straight, level channel of ice and swings up its walls", "the channel", "along the channel", "from wall to wall", "it's higher or lower on the wall"],
          ] as const);
          return {
            question: `${thing}. There's no friction. What stays the same?`,
            right: [`The energy, and the momentum ${along}`, `${capital(place)} is the same at all times and all along its length, but not across.`],
            wrong: [[`Only the energy, since ${place} pushes on it`, `It pushes across, never ${along}. So it can't change that part of the momentum.`, "momentum-in-one-piece"], ["The energy and the whole momentum, since there's no friction", `Going ${across}, it stops and turns back. That part of the momentum changes all the time.`, "momentum-in-one-piece"], ["Nothing, since the direction keeps changing", "The energy stays the same, and so does one part of the momentum. Only the other parts change.", "momentum-in-one-piece"]],
            solution: [`Shift the whole motion a little ${along}. It meets the same shape there, so no energy changes, and this part of the momentum is conserved.`, `Now shift it ${across}, and ${higher}. V notices, so that part isn't conserved.`, `${capital(place)} doesn't change with time, so the energy is conserved.`],
            sense: `Seen from above, it moves ${along} at a steady speed, no matter how wildly it swings across.`,
            because: "A smooth wall pushes at right angles to its surface, and this surface runs along the direction of travel. So no push ever has a part in that direction.",
          };
        },
        (r) => {
          const [thing, bowl] = r.pick([["A marble slides around in a smooth round salad bowl, without friction", "the bowl"], ["A coin slides around in one of those big donation funnels, without friction", "the funnel"], ["A cherry slides around in a round wine glass, without friction", "the glass"]] as const);
          return {
            question: `${thing}. ${capital(bowl)} stands level on a table. What stays the same besides the energy?`,
            right: ["The angular momentum about the vertical line through the middle", `Turn the motion about this line, and ${bowl} looks the same. No height changes.`],
            wrong: [["Its momentum toward the east, as in a gutter", `A gutter is the same all along its length. But if you shift this motion to the east, it meets a higher part of ${bowl}.`, "one-example-only"], ["Nothing, since the wall keeps pushing on it", "The wall does push, but always inward, toward the line through the middle, and upward. A push like that can't change the angular momentum about the line.", "momentum-in-one-piece"]],
            solution: ["Try the shifts first. The wall rises on every side, so V notices all of them, and no part of the momentum is conserved.", `Now try the turns. About the vertical line through the middle, ${bowl} is the same all the way around.`, "So the angular momentum about this line is conserved."],
            sense: "That's why it goes around faster whenever it comes closer to the middle.",
            because: "Gravity pulls parallel to that line, and the push of the wall points partly toward it and partly up along it. Neither has a lever arm that could turn the object about the line.",
          };
        },
        (r) => {
          const [slope, even, updown] = r.pick([["rises steadily to the north", "west to east", "north"], ["rises steadily to the east", "north to south", "east"], ["rises steadily to the south", "west to east", "south"]] as const), thing = r.pick(["A stone", "A sled", "A block of ice"]);
          return {
            question: `${thing} slides without friction over a wide even slope that ${slope}. Which part of its horizontal momentum stays the same?`,
            right: [`The part from ${even}`, "In this direction the height is the same everywhere, so a shift changes no energy."],
            wrong: [[`The part toward the ${updown}, along which it slides down`, `In this direction the height changes. A shift toward the ${updown} makes V larger, so this part isn't conserved.`, "turned-over"], ["None, since it gets faster and faster", "It does get faster, but only up and down the slope. Nothing pushes it across.", "momentum-in-one-piece"]],
            solution: [`Shift the motion a little from ${even}. Every height stays the same, and V notices nothing.`, `Shift it toward the ${updown}, and every height grows, so V notices.`, `So only the part from ${even} is conserved.`],
            sense: "Its path on the slope is a parabola, like that of a thrown ball, only slower.",
            because: `The ground pushes at right angles to the slope, and gravity pulls straight down. Neither has a part from ${even}.`,
          };
        },
        (r) => {
          const [a, b] = r.pick([["Two magnets", "slide over smooth level ice and push each other away"], ["Two pucks with a spring between them", "slide over smooth level ice"], ["Two ice skaters", "hold the two ends of a long rubber band and glide over smooth level ice"], ["Two charged pucks", "glide over a level air table and push each other away"]] as const);
          return {
            question: `${a} ${b}. The energy between them depends only on their distance. What about momentum?`,
            right: ["The total momentum of both stays the same, but not that of each one", "If you shift both together, their distance stays the same. If you shift only one, it changes."],
            wrong: [["The momentum of each one stays the same, since there's no friction", "There's no friction, but the two act on each other. If you shift one alone, V notices.", "momentum-in-one-piece"], ["No momentum stays the same, since there are forces between them", "What one gains the other loses. V doesn't notice if you shift both together.", "momentum-in-one-piece"]],
            solution: ["V depends on the distance between the two.", "If you shift only one of them, the distance changes and V notices. So its own momentum isn't conserved.", "If you shift both by the same step, the distance stays the same and V notices nothing. So the sum of the two momenta is conserved."],
            sense: "It's Newton's third law again. The two pushes are equal and opposite because V depends only on the distance.",
            because: "The push on each one is minus the slope of V with its own place. The two slopes are equal and opposite, so in the sum the pushes cancel.",
          };
        },
      ],
      3: [
        (r) => {
          const thing = r.pick(["A bead slides without friction on the thread of a huge upright screw", "A child slides without friction down a spiral slide around a post", "A drop runs without friction down a wire wound like a corkscrew"]);
          return {
            question: `${thing}. Leave gravity out for a moment and think of an endless spiral, which allows only certain places. A shift along its axis changes the spiral, and so does a turn. Is there still a symmetry, and what does it keep the same?`,
            right: ["Yes, a shift and a turn together, and it keeps one mix of momentum along the axis and angular momentum", "Shift the spiral by a tenth of the distance between its windings and give it a tenth of a turn, and it fits onto itself again."],
            wrong: [["No, so apart from the energy nothing is conserved", "V notices either change alone. But try both at once, in the right proportion.", "one-example-only"], ["Yes, and it keeps both the momentum along the axis and the angular momentum the same", "For that, each change alone would have to go unnoticed. Here only the two together do.", "momentum-in-one-piece"]],
            solution: ["Shift the spiral a little along its axis, and it no longer fits onto itself. If you only turn it a little, it doesn't either.", "Now shift it and turn it, the way a screw goes into wood. This time it fits onto itself.", "Take this combined step as the bend η in the proof. The score doesn't change.", "So the combination stays the same: ε times the momentum along the axis, plus the matching angle times the angular momentum."],
            sense: "The proof never needed a plain shift. Any small change that V doesn't notice keeps something the same.",
            because: "The wall of the spiral pushes both along the axis and around it, always in the same ratio. So there's a certain mix of the two where the gains and losses cancel.",
          };
        },
        (r) => {
          const m = r.pick([1, 2, 3, 5]), s = r.pick([2, 3, 4, 5, 6]), t = r.pick([2, 3, 4]);
          return {
            question: `${capital(an(m))} kg stone slides without friction where V rises by ${s} J for each meter to the east and doesn't change to the north or south. What does the proof say about its momentum after ${t} seconds?`,
            right: [`To the east it has ${s * t} kg·m/s less, to the north the same as before`, `A shift ε to the east lowers the score by ${s} ε each second, so m v to the east drops by ${s} each second.`],
            wrong: [["It's the same as before in both directions", "To the north it is. But V notices a shift to the east, so there the symmetry is missing.", "momentum-in-one-piece"], [`It has ${s * t} kg·m/s less in both directions`, "V has a slope only to the east. Nothing pushes to the north or south.", "momentum-in-one-piece"], [`To the east it has ${s * t} kg·m/s more, to the north the same as before`, "V rises to the east, and the push goes the way V falls, to the west.", "minus-lost"]],
            solution: ["Shift the whole motion to the north. V stays the same, so the momentum to the north does too.", `Shift it to the east by ε. Now V is larger by ${s} ε at each moment, so the score drops by ${s} ε each second.`, `The line with the two ends says (m v at the end − m v at the start) × ε = −${s} ε × ${t}.`, `So the momentum to the east drops by ${s} × ${t} = ${s * t} kg·m/s.`],
            sense: "Where a symmetry is missing, the proof tells you how fast the momentum changes. Each second it changes by minus the slope of V, and that's the force.",
            because: `Newton says the same. The force is minus the slope of V, −${s} N to the east, and the change of momentum is force times time.`,
          };
        },
        (r) => {
          const [crystal, step] = r.pick([["a crystal of salt", "0.56 billionths of a meter"], ["a copper crystal", "0.26 billionths of a meter"], ["a long row of equal bumps in the ice", "exactly one meter"]] as const), thing = crystal.includes("ice") ? "A puck glides" : "An electron flies";
          return {
            question: `${thing} through ${crystal}. The pattern repeats after ${step}, but not after a smaller shift. Is its momentum conserved, as it would be in empty space?`,
            right: ["No, because V notices small shifts", "The proof needs a shift as tiny as you like. Here only shifts by whole steps go unnoticed."],
            wrong: [["Yes, because the pattern looks the same after a shift", "Only after a whole step. For a tiny shift V changes, and the proof depends on tiny shifts.", "one-example-only"], ["Yes, on average the bumps push forward as much as back", "On average maybe, but at each moment they do push, and the momentum goes up and down.", "wrong-average"]],
            solution: ["For the proof we shifted the path by a tiny ε, so tiny that only the part proportional to ε counts.", "Here even a tiny shift brings it to places with a different V. So the score does change.", "The symmetry with whole steps is there, but it isn't enough to conserve the momentum itself."],
            sense: "Something weaker is left, and you'll meet it again with electrons in crystals: the momentum can change only by certain fixed amounts.",
            because: "Between two bumps V has a slope, and a slope is a push. Anything that gets pushed doesn't keep its momentum.",
          };
        },
        (r) => {
          const [source, what] = r.pick([["a very long, straight, charged wire", "wire"], ["a very long, straight, charged copper pipe", "pipe"], ["a very long, straight, charged thread", "thread"]] as const);
          return {
            question: `An electron flies around near ${source}, which stays in place. What is conserved?`,
            right: [`Its energy, its momentum along the ${what}, and its angular momentum about it`, `You can wait, move along the ${what} or turn about it, and V notices none of the three.`],
            wrong: [["Only its energy, since the electron is being pulled all the time", `The pull points straight toward the ${what}. It has no part along it and no lever arm about it.`, "momentum-in-one-piece"], [`Its energy and its whole momentum, since the ${what} stays in place`, `The pull keeps changing the momentum toward the ${what} and away from it. Only the part along it is conserved.`, "momentum-in-one-piece"]],
            solution: ["Go through the changes one at a time.", `Try a delay. The ${what} stays as it is, so V doesn't depend on the clock, and the energy is conserved.`, `Try a shift along the ${what}. It's the same all along, so that part of the momentum is conserved.`, `Try a turn about the ${what}. The distance stays the same, so the angular momentum about it is conserved.`, "Try a shift away from it. The distance changes and V notices, so that part of the momentum isn't conserved."],
            sense: "Three symmetries give three conserved quantities. Near a single charged ball no part of the momentum would be conserved, but there would be more axes to turn about.",
            because: `The pull always points straight at the ${what}. So it can never speed the electron up along it, and it has no lever arm to turn it with.`,
          };
        },
      ],
    }),
  },
  {
    id: "own-time", name: "The longest own time",
    spot: "Something moves fast, or for a long time, and you're asked what its own clock shows, or for a score of −m c² times its own time.",
    teach: [
      "Let two friends start their stopwatches together. One stays on the sofa, and the other flies off, turns around and comes back. When they compare, the traveler's watch shows less. Nothing is wrong with either watch. Each one has counted the time along its own path, the way a car's odometer counts the kilometers along its own road.",
      "How much less? In each bit of time the moving watch counts only the fraction √(1 − v²/c²). At 0.6 of the speed of light, 0.6² is 0.36, 1 − 0.36 is 0.64, and the root is 0.8. So out of 10 years it counts 8.",
      "With roads the straight one is the shortest. With clocks it's the other way around: a straight trip at a steady speed has the longest own time, also called proper time, and any detour or hurry makes it shorter. That's the principle for a free particle. The minus in S = −m c² × own time turns \"longest\" into \"least\".",
      "For slow things the loss is tiny, only v²/(2 c²) of the time. But multiply that tiny loss by the enormous m c², and you get the energy of motion ½ m v² in the score.",
    ],
    see: {
      demo: { plot: "spacetime", params: { v: 0.6 } },
      guess: "Somebody flies past you at 0.6 of the speed of light. When their clock has counted 1 year, how much has yours counted: more, less or the same? Read it off, then set the speed to 0.8.",
      saw: "At 0.6 yours reads 1.25 years, and 1 / 1.25 is 0.8. At 0.8 it reads 1.67 years, and 1 / 1.67 is 0.6. The moving clock always counts less, and the closer it gets to the speed of light, the more it falls behind.",
    },
    plan: [
      "Cut the trip into parts with a steady speed. For each part, write down the time by the clock that stayed and the speed as a fraction of c.",
      "Square the speed, subtract it from 1, and take the root.",
      "Multiply the time of the part by this root. That's its own time.",
      "Add up the parts. The result must be less than the time that has passed at home.",
      "For slow things there's a shortcut: the clock loses v²/(2 c²) of the time.",
    ],
    say: {
      ask: "Why does a free particle go straight at a steady speed, if you think about its own clock?",
      points: ["The score is −m c² times its own time", "Because of the minus, the least score is the longest own time", "Moving makes its clock count less, and high speeds cost far more than their share", "A detour or a hurry needs higher speeds, so it loses own time"],
      model: "Its score is minus m c² times what its own clock shows. So the best path is the one where its clock shows the most. Moving makes the clock count less, and the loss grows quickly with the speed. If the particle took a detour, or first dawdled and then hurried, it would need higher speeds along the way and would lose own time. So it keeps the most by going straight at one steady speed.",
    },
    step: "The longest own time",
    before: { lesson: "special-relativity", what: "the slow clock and the root √(1 − v²/c²)" },
    make: (r, level): Made | null => {
      const own = (b: number) => Math.sqrt(1 - b * b), BETAS = [0.28, 0.6, 0.8, 0.96, 0.5, 0.7, 0.9, 0.95, 0.99] as const;
      /** What a light clock would show: light runs across a box that moves along, and the way it has to go is counted out. */
      const lightClock = (b: number, T: number) => solve((q) => q * q + (b * T) ** 2 - T * T, 0, T);
      if (level === 1) {
        const b = r.pick(BETAS), g = own(b), thing = r.pick(["A spaceship", "A probe", "A fast rocket", "A capsule with a clock inside"]);
        if (r.chance(0.35)) {
          const t = r.pick([1, 2, 3, 4, 6, 8, 12]), T = t / g;
          return {
            question: `${thing} flies away at ${num(b)} of the speed of light and comes back at the same speed. Its own clock shows ${many(t, "year")}. How many years have passed at home?`,
            right: { value: T, why: `Its clock counts only √(1 − ${num(b)}²) = ${num(g)} of the time at home. So at home it's ${num(t)} / ${num(g)} = ${num(T)} years.` },
            wrong: [
              { value: t * g, why: "You multiplied. But the traveler's clock is the one that counts less, so more time must have passed at home.", mistake: "turned-over", work: [`${num(t)} × ${num(g)} = ${num(t * g)}`] },
              { value: t, why: "A clock on a fast trip counts less than one that stays, so the two don't agree when they meet again.", mistake: "one-time-for-all", work: [`${many(t, "year")} for everybody`] },
              { value: t / (g * g), why: `You didn't take the root. ${num(g * g)} is 1 − v²/c², and its root is ${num(g)}.`, mistake: "stopped-early", work: [`${num(t)} / ${num(g * g)} = ${num(t / (g * g))}`] },
            ],
            typed: { unit: "years", hint: "What fraction of the time at home does the moving clock count? And which of the two clocks do you know here?" },
            solution: [`The moving clock counts the fraction √(1 − v²/c²) = √(1 − ${num(b * b)}) = ${num(g)}.`, `So ${num(t)} = ${num(g)} × (time at home).`, `The time at home is ${num(t)} / ${num(g)} = ${num(T)} years.`],
            sense: "More time has passed at home, as it should, because the clock that stays always shows the most.",
            proof: () => solve((q) => lightClock(b, q) - t, t, 60 * t),
          };
        }
        const T = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]);
        return {
          question: `${thing} leaves, flies at ${num(b)} of the speed of light all the time, turns around and comes back ${T} years later by the clocks at home. How many years does its own clock show?`,
          right: { value: T * g, why: `The moving clock counts the fraction √(1 − ${num(b)}²) = ${num(g)}: ${T} × ${num(g)} = ${num(T * g)} years.` },
          wrong: [
            { value: T, why: "Time isn't the same for everybody. The clock that travels counts less than the ones at home.", mistake: "one-time-for-all", work: [`${T} years are ${T} years`] },
            { value: T * (1 - b), why: `You subtracted ${num(b)} itself from 1. It has to be squared first, and at the end you take the root.`, mistake: "grows-evenly", work: [`${T} × (1 − ${num(b)}) = ${num(T * (1 - b))}`] },
            { value: T * (1 - b * b), why: `The root is missing. 1 − ${num(b)}² is ${num(1 - b * b)}, and its root is ${num(g)}.`, mistake: "stopped-early", work: [`${T} × ${num(1 - b * b)} = ${num(T * (1 - b * b))}`] },
            { value: T / g, why: "You divided. But the clock that travels must show less, not more.", mistake: "turned-over", work: [`${T} / ${num(g)} = ${num(T / g)}`] },
          ],
          typed: { unit: "years", hint: "Square the speed, subtract it from 1, and take the root. That's the fraction the moving clock counts." },
          solution: [`Square the speed: ${num(b)}² = ${num(b * b)}. Subtract it from 1: ${num(1 - b * b)}.`, `The root is ${num(g)}. The clock counts this fraction of the time both on the way out and on the way back.`, `${T} × ${num(g)} = ${num(T * g)} years.`],
          sense: "It's less than at home, but more than zero. Only for light itself would no time pass at all.",
          proof: () => lightClock(b, T),
        };
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const [star, d] = r.pick([["The star Proxima", 4.2], ["The star Sirius", 8.6], ["The star Tau Ceti", 12], ["The star Epsilon Eridani", 10.5], ["The star Procyon", 11.5], ["The star Vega", 25], ["Barnard's Star", 6]] as const), b = r.pick(BETAS), g = own(b), both = r.chance(0.6), T = ((both ? 2 : 1) * d) / b;
          return {
            question: `${star} is ${num(d)} light-years away. A ship flies there at ${num(b)} of the speed of light${both ? ", turns at once and comes back at the same speed" : ""}. How many years does the clock on board count for ${both ? "the whole trip" : "the way there"}?`,
            right: { value: T * g, why: `By our clocks it takes ${num(both ? 2 * d : d)} / ${num(b)} = ${num(T)} years. The clock on board counts ${num(g)} of that.` },
            wrong: [
              { value: T, why: "That's the time by the clocks at home. The clock on board counts less.", mistake: "one-time-for-all", work: [`${num(both ? 2 * d : d)} / ${num(b)} = ${num(T)}`] },
              ...(both ? [{ value: (T * g) / 2, why: "That's only one way. The way back takes just as long.", mistake: "stopped-early", work: [`${num(d)} / ${num(b)} × ${num(g)} = ${num((T * g) / 2)}`] }] : []),
              { value: T / g, why: "You divided by the root. But the clock on board must show less than ours, not more.", mistake: "turned-over", work: [`${num(T)} / ${num(g)} = ${num(T / g)}`] },
              { value: T * g * g, why: "The root is missing. You multiplied by 1 − v²/c² itself.", mistake: "stopped-early", work: [`${num(T)} × ${num(g * g)} = ${num(T * g * g)}`] },
            ],
            typed: { unit: "years", hint: "First find the time by our clocks, distance divided by speed. A light-year divided by the speed of light is one year." },
            solution: [`The distance is ${both ? `2 × ${num(d)} = ${num(2 * d)}` : num(d)} light-years. At ${num(b)} of the speed of light that takes ${num(T)} years by our clocks.`, `The clock on board counts √(1 − ${num(b)}²) = ${num(g)} of it.`, `${num(T, 4)} × ${num(g, 4)} = ${num(T * g)} years.`],
            sense: b > 0.72 ? `It counts fewer years than there are light-years, and yet nothing went faster than light. Seen from on board, the distance is shorter.` : "By our clocks light needs one year for each light-year, and the ship needs longer than that.",
            // Another way: seen from on board, the distance is shorter by the same root, and it rushes by at the same speed.
            proof: () => ((both ? 2 : 1) * d * solve((s) => s * s - (1 - b * b), 0, 1)) / b,
          };
        }
        const [thing, v, hours, unit, scale] = r.pick([["An airliner", 250, [5, 8, 10, 12, 14], "nanoseconds", 1e9], ["The space station", 7660, [12, 24, 48, 72], "microseconds", 1e6], ["A GPS satellite", 3870, [12, 24, 48], "microseconds", 1e6], ["A racing car", 90, [2, 3, 4, 24], "nanoseconds", 1e9], ["An express train", 80, [2, 3, 5, 6], "nanoseconds", 1e9], ["A satellite in a high orbit", 3070, [24, 48, 72], "microseconds", 1e6], ["A supersonic airliner", 600, [1, 2, 3], "nanoseconds", 1e9]] as const);
        const h = r.pick(hours), T = h * 3600, loss = (T * v * v) / (2 * 9e16) * scale;
        return {
          question: `${thing} goes at ${num(v)} m/s for ${many(h, "hour")}. How much time does a clock on board lose because of this speed, in ${unit}? For slow things it loses v²/(2 c²) of the time. Take c² = 9 × 10¹⁶.`,
          right: { value: loss, why: `${num(v)}² / (2 × 9 × 10¹⁶) = ${num((v * v) / 1.8e17)}, and that fraction of ${num(T)} s is ${num(loss)} ${unit}.` },
          wrong: [
            { value: loss * 2, why: "The 2 in the denominator is missing. For such a small change, taking the root cuts it in half.", mistake: "stopped-early", work: [`${num(v)}² / (9 × 10¹⁶) × ${num(T)} s = ${num(2 * loss)} ${unit}`] },
            { value: loss / 3600, why: "You didn't turn the hours into seconds.", mistake: "units-slip", work: [`${num((v * v) / 1.8e17)} × ${h} = ${num(loss / 3600 / scale)}`, `taken as seconds, that's ${num(loss / 3600)} ${unit}`] },
            { value: loss * 1000, why: `A power of ten slipped. ${unit === "microseconds" ? "There are a million microseconds in a second" : "There are a billion nanoseconds in a second"}.`, mistake: "units-slip", work: [`${num(loss / scale)} s taken as ${num(loss * 1000)}`] },
          ],
          typed: { unit, hint: "First find the fraction v²/(2 c²). Then multiply it by the time in seconds, and change the unit at the end." },
          solution: [`Square the speed: ${num(v)}² = ${num(v * v, 5)}. Divide by 2 c² = 1.8 × 10¹⁷, and the fraction is ${num((v * v) / 1.8e17)}.`, `The time is ${many(h, "hour")}, or ${num(T)} seconds.`, `${num((v * v) / 1.8e17)} × ${num(T)} = ${num(loss / scale)} s, which is ${num(loss)} ${unit}.`],
          sense: unit === "microseconds" ? "It's tiny, but it shows in the clocks of satellites. The weaker gravity up there also makes them run faster, and engineers correct for both." : "Nobody on board feels it, but the best clocks can measure it.",
          proof: () => { const s = (v * v) / 9e16; let share = 0; for (let k = 1, term = s / 2; k < 4; k++) { share += term; term *= (s * (2 * k - 1)) / (2 * k + 2); } return share * T * scale; },
        };
      }
      if (r.chance(0.55)) {
        const [a, b] = r.pick([[0, 0.6], [0, 0.8], [0.28, 0.96], [0.6, 0.8], [0, 0.96], [0.28, 0.6], [0.28, 0.8], [0.6, 0.96], [0.8, 0.96]] as const), T = r.pick([4, 6, 8, 10, 12, 16, 20]), t = (T / 2) * (own(a) + own(b)), mid = (a + b) / 2, even = T * own(mid), swap = r.chance(0.5), [first, second] = swap ? [b, a] : [a, b], lost = r.chance(0.4), tell = (x: number) => (x ? `flies at ${num(x)} c` : "floats at rest");
        if (Math.abs(even - t) < 0.02 * T) return null;
        return {
          question: `By our clocks a ship has ${T} years to get to a far-off buoy. For the first ${T / 2} years it ${tell(first)}, for the last ${T / 2} years it ${tell(second)}, always straight ahead. ${lost ? "How much less does its own clock count than on a steady trip that takes just as long?" : "How many years does its own clock count?"}`,
          right: { value: lost ? even - t : t, why: `The halves count ${num((T / 2) * own(first))} and ${num((T / 2) * own(second))} years, which is ${num(t)} together.${lost ? ` A steady trip at ${num(mid)} c counts ${T} × ${num(own(mid))} = ${num(even)}.` : ""}` },
          wrong: lost ? [
            { value: t, why: "That's what its clock counts. The question asks how much less that is than on the steady trip.", mistake: "stopped-early", work: [`${num((T / 2) * own(first))} + ${num((T / 2) * own(second))} = ${num(t)}`] },
            { value: T - t, why: "You compared with the clocks that stayed at home. The question compares with the steady trip.", mistake: "turned-over", work: [`${T} − ${num(t)} = ${num(T - t)}`] },
            { value: 0, why: "Both trips have the same average speed. But high speeds cost far more than their share, so the uneven trip loses more.", mistake: "wrong-average", work: [`Average speed ${num(mid)} c both times, so no difference`] },
          ] : [
            { value: even, why: `You used the average speed, ${num(mid)} c. That gives the own time of the steady trip, which is longer.`, mistake: "wrong-average", work: [`${T} × √(1 − ${num(mid)}²) = ${num(even)}`] },
            { value: 2 * t, why: `You let each speed last for all ${T} years. Each one lasts only for its own ${T / 2}.`, mistake: "whole-for-part", work: [`${T} × ${num(own(first))} + ${T} × ${num(own(second))} = ${num(2 * t)}`] },
            { value: T, why: "The clock on board doesn't keep up with ours. Whenever it moves, it counts less.", mistake: "one-time-for-all", work: [`${T} years are ${T} years`] },
          ],
          typed: { unit: "years", hint: "Take the halves one at a time, each with its own root. Don't average the speeds." },
          solution: [`First half: √(1 − ${num(first * first)}) = ${num(own(first))}, for ${T / 2} years. That counts ${num((T / 2) * own(first))}.`, `Second half: √(1 − ${num(second * second)}) = ${num(own(second))}, for ${T / 2} years. That counts ${num((T / 2) * own(second))}.`, `Together ${num((T / 2) * own(first))} + ${num((T / 2) * own(second))} = ${num(t)} years.`, lost ? `The steady trip at ${num(mid)} c counts ${T} × ${num(own(mid))} = ${num(even)} years. The difference is ${num(even - t)}.` : `For comparison, a steady trip at ${num(mid)} c would count ${num(even)} years, which is more.`],
          sense: "The steady trip has the longest own time, and that's why a free particle takes it.",
          proof: () => { const sum = area((q) => Math.sqrt(1 - (q < T / 2 ? first : second) ** 2), 0, T, 2000); return lost ? area(() => Math.sqrt(1 - mid * mid), 0, T, 10) - sum : sum; },
        };
      }
      const [thing, m, vs] = r.pick([["stone", 1, [10, 20, 30]], ["car", 1000, [10, 20, 30]], ["cyclist", 80, [5, 8, 10]], ["bullet", 0.01, [500, 800, 1000]], ["runner", 60, [5, 8]], ["arrow", 0.02, [50, 60]], ["ball", 0.5, [10, 20, 30]]] as const), v = r.pick(vs), T = r.pick([2, 3, 4, 5, 8, 10, 20]), extra = 0.5 * m * v * v * T;
      if (extra > 3e6) return null;
      return {
        question: `The score of a free particle is −m c² × (its own time). ${capital(an(m))} kg ${thing} moves at ${num(v)} m/s for ${T} seconds by our clocks. How much larger is its score than if it had stayed at rest for these ${T} seconds?`,
        right: { value: extra, why: `Its clock counts less by v²/(2 c²) of the time. When you multiply by m c² the c² cancels, which leaves ½ m v² × ${T} = ${num(extra)} J·s.` },
        wrong: [
          { value: extra / T, why: "That's the energy of motion, in joules. The score adds it up over the time.", mistake: "stopped-early", work: [`½ × ${num(m)} × ${num(v)}² = ${num(extra / T)} J`] },
          { value: 2 * extra, why: "The ½ is missing. When s is small, the root of 1 − s falls only by s/2.", mistake: "grows-evenly", work: [`${num(m)} × ${num(v)}² × ${T} = ${num(2 * extra)}`] },
          { value: 0, why: "Its clock really does count a bit less than ours. The difference is tiny, but m c² in front of it is enormous.", mistake: "one-time-for-all", work: ["Its clock shows the same, so there's no difference"] },
        ],
        typed: { unit: "J·s", hint: "How much less does its clock count? For slow things it's v²/(2 c²) of the time. Multiply that by m c²." },
        solution: [`At rest its clock counts ${T} s, so the score is −m c² × ${T}.`, `When it moves, its clock counts v²/(2 c²) × ${T} s less.`, "The score is minus m c² times the own time. So less own time makes it larger, by m c² × v²/(2 c²) × the time.", `c² cancels: ½ m v² × ${T} = ½ × ${num(m)} × ${num(v)}² × ${T} = ${num(extra)} J·s.`],
        sense: "So the old energy of motion is what the slow clock costs. Without the factor m c² nobody would ever notice it.",
        proof: () => { const s = (v / 3e8) ** 2, lossOfTime = (s / (1 + Math.sqrt(1 - s))) * T; return m * 9e16 * lossOfTime; },
      };
    },
  },
  {
    id: "charge-score", name: "Electric and magnetic pushes from one score", concept: true,
    spot: "A charge is at rest or moves where there's a voltage φ or a vector potential A, and you're asked for the push, or for the piece of the score it comes from.",
    teach: [
      "The score of a charge has three pieces, like a bill with three lines. The first is for its motion, −m c² √(1 − v²/c²). The second is for where it is, −q φ. The third is for how it moves along A, q v·A. To find a push, you always ask what a small bend of the path does to this bill.",
      "The second line is easy. If you move a plus charge a bit up the voltage hill, its potential energy goes up. So it gets pushed downhill, just like a ball.",
      "The third line is the surprising one. Say a charge of 1 coulomb sits still, so the line shows 0. Now bend its path: move it 1 cm to the east, along A, and later back again. On the way out it gains, and on the way back, against A, it loses. If A has stayed the same, the two cancel. But if A has grown meanwhile, the way back costs more than the way out brought in. So the score notices the bend, and that means there's a push on a charge at rest.",
      "A moving charge can also run into places where A is different, and that gives the push across the motion. So the electric field in a transformer and the magnetic push on a moving charge both come from the same line, q v·A.",
    ],
    see: {
      demo: { plot: "coilpotential", params: { a: 3 } },
      guess: "A long coil has a radius of 3 cm, and a charge rests 6 cm from its axis. The graph shows B and A at each distance. Is there any B at the charge? Is there any A? And what will the charge feel when the current in the coil is switched off?",
      saw: "At 6 cm B is zero, but A is half as large as at the edge of the coil. While the current dies away, A shrinks there, and −q × (rate of change of A) is a push. It drives a plus charge around the coil, in the direction A was pointing.",
    },
    plan: [
      "Write down the three pieces: the motion, −q φ and q v·A.",
      "Is φ different from place to place? Then there's a push of −q × (slope of φ).",
      "Does A change with time where the charge is? Then there's a push of −q × (rate of change of A), even at rest.",
      "Is the charge moving, and does A have a curl there? Then there's a push across the motion, q v × B.",
      "Don't stop at how large a piece is. Ask what a small bend does to it.",
    ],
    say: {
      ask: "The piece q v·A is zero for a charge at rest. How can it push a charge like that?",
      points: ["A push is what a small bend does to the score", "A bend gives the charge a small speed, out and back again", "If A changes between the way out and the way back, the two don't cancel", "What's left is −q times the rate of change of A"],
      model: "It doesn't matter that the piece is zero now. A push shows up in what a small bend does to the score. If I move the charge a little and later bring it back, it has a small speed both times, and that speed multiplies A. If A stays the same, out and back cancel. If A grows in between, they don't. What's left is minus q times the rate of change of A, and that's a push.",
    },
    step: "Where the sideways push comes from",
    before: { lesson: "maxwells-equations", what: "E = −(slope of φ) − (rate of change of A), and B as the curl of A" },
    make: fromCases({
      1: [
        (r) => {
          const [scene, verb] = r.pick([["An electron rests beside a coil. The current in the coil is switched on", "grows"], ["A charge rests outside a long coil. The current in the coil is switched off", "shrinks"], ["The electrons in the second coil of a transformer aren't drifting yet. The current in the first coil begins to rise", "grows"], ["A charged speck of dust hangs motionless beside an electromagnet. The magnet is turned off", "shrinks"]] as const);
          return {
            question: `${scene}, so A ${verb} where the charge is. φ is zero everywhere. Is the charge pushed?`,
            right: ["Yes, by −q × (rate of change of A), from the piece q v·A", `A ${verb}, so a bend that goes out and comes back meets two different values of A, and the score notices.`],
            wrong: [["No, because q v·A is zero as long as v is zero", "It's zero on the path itself. But the bend gives the charge a little speed, and that multiplies A.", "at-rest-no-push"], ["No, because magnetism pushes only charges that move", "That's true for B. But a changing A is an electric field, and that pushes charges at rest too.", "at-rest-no-push"]],
            solution: ["Bend the path. The charge gets a small speed along A, and q v·A changes by q A × (rate of the bend).", "Move the rate over from the bend to A. That leaves −q × (rate of change of A) × (bend).", `A ${verb} here, so this isn't zero. There's a push, even though the charge is at rest.`],
            sense: "Every transformer and every wireless charging pad depends on this push.",
            because: "In the last lesson this was E = −(rate of change of A). An electric field pushes every charge, whether it moves or not.",
          };
        },
        (r) => {
          const scene = r.pick(["An electron rests between two charged plates", "A charged drop of oil sits between two plates at different voltages", "A proton rests near a charged ball", "A charged grain of pollen rests near a charged flower"]);
          return {
            question: `${scene}. There's no magnet and no current nearby, and yet the charge is pushed. Which piece of the score gives this push?`,
            right: ["−q φ, because φ is different from place to place", "A small bend takes the charge to a different voltage, and the score notices."],
            wrong: [["q v·A, because that is the piece with the field in it", "There's no A here, because there's no current. φ holds a field too, the one that charges make.", "one-example-only"], ["None, because the charge is at rest", "The piece −q φ doesn't need a speed. It depends on where the charge is, like the energy of height.", "at-rest-no-push"]],
            solution: ["Go through the pieces. No current and no magnet means no A.", "The piece for the motion gives m a, as always. That isn't a push.", "−q φ changes when the charge moves to a different voltage. So it gives a push of −q × (slope of φ)."],
            sense: "It's the ball on the hill again, with q φ in place of m g x.",
            because: "When charges at rest push on each other, that's Coulomb's force, and we've always been able to get it from the slope of the voltage.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} asks why the magnetic piece of the score needs a v in it, while −q φ doesn't. What is the best answer?`,
            right: ["Because a steady magnet doesn't push a charge at rest, and its push grows with the speed", "A piece without v would push a charge at rest too, no matter how steady everything is. That's what φ does."],
            wrong: [["Because a magnetic field makes a charge faster", "It never does. It pushes across the motion and only turns the charge. It takes an electric field to make it faster.", "one-example-only"], ["Because every piece of a score must have a speed in it, as ½ m v² does", "The energy of height doesn't have one, and neither does −q φ.", "one-example-only"]],
            solution: ["Think of what you know about a steady magnet. It doesn't push a charge at rest, and at twice the speed it pushes twice as hard.", "So the piece must be proportional to v.", "v and A are arrows and the score is a number. The simplest number you can make from two arrows is their dot product, v·A."],
            sense: "That was a guess, and then we tested it: bend the path, and out comes q (E + v × B).",
            because: "If you take v out, the piece is just a second φ. And a piece like that could never give a push that turns with the motion.",
          };
        },
        (r) => {
          const what = r.pick(["an electron in an old television tube at a tenth of the speed of light", "a slow ion in a gas", "a charged raindrop", "a proton that drifts at 1,000 m/s"]);
          return {
            question: `For ${what} we can write the first piece in the old way. What is the score then, for each bit of time?`,
            right: ["½ m v² − q φ + q v·A", "It's the energy of motion, minus the potential energy, plus the magnetic piece. The constant −m c² can be left out."],
            wrong: [["½ m v² + q φ + q v·A", "q φ is a potential energy, and that has a minus in the score.", "minus-lost"], ["½ m v² − q φ, because magnetism is only for fast things", "The push q v B is there at any speed. Motors run on electrons that drift more slowly than a snail.", "one-example-only"]],
            solution: ["For slow things −m c² √(1 − v²/c²) is very nearly −m c² + ½ m v².", "−m c² is the same for every path, so it doesn't change the winner, and we can leave it out.", "The other two pieces stay as they are, −q φ and + q v·A."],
            sense: "Without a charge only ½ m v² is left, the score of the free puck.",
            because: "If you bend this score, you get m a = q (E + v × B), just what slow charges are known to do.",
          };
        },
      ],
      2: [
        (r) => {
          const q = r.pick([1, 2, 3, 4]), rate = r.pick([2, 3, 4, 5]), way = r.pick(["east", "north", "west", "south"] as const), back = { east: "west", west: "east", north: "south", south: "north" }[way], grows = r.chance(0.6), dir = grows ? back : way, wrongDir = grows ? way : back;
          return {
            question: `A charge of +${q} C is at rest. Where it is, A points ${way} and ${grows ? "grows" : "shrinks"} by ${rate} tesla-meters each second. φ is the same everywhere. What is the push on the charge?`,
            right: [`${q * rate} N to the ${dir}`, `The push is −q × (rate of change of A). ${grows ? `A grows toward the ${way}, so the push goes the other way.` : `A shrinks, so its change points ${back}, and minus that is ${way}.`}`],
            wrong: [[`${q * rate} N to the ${wrongDir}`, "The size is right, but there's a minus in front of the rate of change of A. It came in when we moved the rate over from the bend.", "minus-lost", [`${q} × ${rate} = ${q * rate}, to the ${wrongDir}`]], ["None, because the charge is at rest", "The bend gives it a small speed, and that's enough for q v·A to notice that A changes.", "at-rest-no-push"]],
            solution: ["φ has no slope, so −q φ gives no push.", "q v·A gives −q × (rate of change of A).", `The rate of change of A is ${rate} each second, pointing ${grows ? way : back}.`, `So the push is ${q} × ${rate} = ${q * rate} N, pointing the opposite way, to the ${dir}.`],
            sense: "The minus is Lenz's rule: the push works against the change.",
            because: `In the last lesson E was −(slope of φ) − (rate of change of A). Here that's ${rate} V/m to the ${dir}, and the force is q E.`,
          };
        },
        (r) => {
          const speed = r.pick(["a million", "ten million", "5,000", "300"]), size = r.pick([2, 5, 10, 40]);
          return {
            question: `In some region A is ${size} tesla-meters everywhere, with all its arrows pointing the same way, and it stays like that. φ is the same everywhere. A charge flies through at ${speed} m/s, along A. What pushes it?`,
            right: ["Nothing at all", "A doesn't change with time, and it's the same everywhere the charge goes. So the score doesn't notice any bend."],
            wrong: [["A push of q v A forward", "That's the piece itself, not a push. A push is what a bend does to it, and here every detour out and back again cancels.", "stopped-early"], ["A push across its motion, as always in magnetism", "For that A would need a curl. If all its arrows are the same, there's no B.", "one-example-only"]],
            solution: ["The electric field is −(slope of φ) − (rate of change of A). Both parts are zero.", "The magnetic field is the curl of A. When all the arrows are the same, the curl is zero.", "So there's no E and no B, and no push. The charge flies straight on."],
            sense: "A large A by itself does nothing. It has to change, in time or from place to place.",
            because: "Added up along the path, q v·A gives q A times the distance along A from start to end. That's the same for every path between the two ends, so it favors none of them.",
          };
        },
        (r) => {
          const what = r.pick(["A proton", "An electron", "A helium ion"]), slope = r.pick([2, 3, 5]);
          return {
            question: `${what} flies along x. Ax, the part of A along x, grows by ${slope} for each meter along x, but it doesn't change with time. φ is zero. So the charge sees a larger and larger Ax. Does that make it faster or slower?`,
            right: ["Neither, because two changes in the score cancel", "If you bend the path forward, the charge meets a larger Ax. But moving the rate over brings in the same amount with a minus."],
            wrong: [["Slower, because it sees A grow, and that pushes with −q × (rate of change)", "That's one of two pieces. The other one, from the change of place, is just as large and has a plus.", "stopped-early"], ["Faster, because a magnetic field drives charges forward", "It never does. A steady magnet can only turn a charge, not speed it up.", "one-example-only"]],
            solution: [`Bend the path forward by η. The place changes first: Ax is larger there by ${slope} η, which adds q v × ${slope} × η.`, `The speed changes too. Move the rate over: the charge sees Ax grow by v × ${slope} each second, which adds −q v × ${slope} × η.`, "Together they're zero.", "The only thing that could be left is −q × (change of Ax with time), and here A is steady."],
            sense: "So a steady magnet can never make a particle faster. That's why accelerators use electric fields for it.",
            because: "An A like this has no curl, so there's no B, and nothing changes with time, so there's no E. Without E and B there's no push.",
          };
        },
        (r) => {
          const [b, g] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const);
          return {
            question: `A particle flies at ${b} of the speed of light. Bend the first piece of its score, −m c² √(1 − v²/c²). What takes the place that m v had for slow things?`,
            right: [`m v / ${g}, its true momentum`, `The root is √(1 − ${b}²) = ${g}, and it ends up in the denominator.`],
            wrong: [[`m v × ${g}, because its clock runs slow`, "In the score itself you multiply by the root. But when you bend the score, the root moves to the denominator, because the change of a root is divided by the root.", "turned-over"], ["m v, as for a ball", "That's right only for slow things. Fast things have a different score, so bending it gives something different too.", "one-example-only"]],
            solution: ["v² changes by 2 v w, so the inside of the root falls by 2 v w/c².", "The root falls by that amount divided by twice the root.", `Times −m c², that's a gain of m v w / √(1 − v²/c²) = m v w / ${g}.`, `So p = m v / ${g} is where m v used to be.`],
            sense: `It's ${num(1 / g)} times as large as m v. The closer a particle gets to the speed of light, the harder it is to turn.`,
            because: "Experiments with fast electrons in magnets show the same thing. Their paths are straighter than m v alone would allow, by exactly this factor.",
          };
        },
      ],
      3: [
        (r) => {
          const q = r.pick([1, 2, 3]), v = r.pick([2, 3, 4, 5]), s = r.pick([0.5, 1, 2, 3]), grows = r.chance(0.6), F = q * v * s;
          return {
            question: `A charge of +${q} C flies along x at ${v} m/s. Ay, the part of A along y, ${grows ? "grows" : "falls"} by ${num(s)} for each meter along x. Ax and φ are zero, and nothing changes with time. What push does the piece q v·A give?`,
            right: [`${num(F)} N along ${grows ? "−y" : "+y"}`, `The charge sees Ay change by ${v} × ${num(s)} = ${num(v * s)} each second. The push is −q times that change, along y.`],
            wrong: [[`${num(F)} N along ${grows ? "+y" : "−y"}`, "The size is right, but you lost the minus that comes from moving the rate over.", "minus-lost", [`${q} × ${v} × ${num(s)} = ${num(F)}`]], ["None, because A doesn't change with time", "It doesn't change at a fixed place, that's true. But the charge runs into places where A is different, so it does see A change.", "stopped-early"], [`${num(F)} N along x, forward`, "You treated the slope of Ay like a slope of V, which pushes along its own direction. But Ay matters only when the path bends along y, so the push is along y, across the motion.", "one-example-only"]],
            solution: ["Bend the path along y. The charge gets a small speed along y, and that multiplies Ay.", "Move the rate over, and the push along y is −q × (rate at which the charge sees Ay change).", `It covers ${v} m each second, and Ay ${grows ? "grows" : "falls"} by ${num(s)} for each meter. So it sees Ay change by ${num(grows ? v * s : -v * s)} each second.`, `The push is −${q} × ${grows ? num(v * s) : `(${num(-v * s)})`} = ${num(grows ? -F : F)} N along y.`],
            sense: `The old rule says the same. B is the curl of A, ${num(s)} T here, and q v B = ${q} × ${v} × ${num(s)} = ${num(F)} N, across the motion.`,
            because: `Ride along with the charge. For you it's at rest, and Ay changes by ${num(v * s)} each second. A charge at rest is pushed by −q × (rate of change of A).`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["the slope of some landscape ψ that never changes", "the slope of a steady landscape ψ"]);
          return {
            question: `${who} adds to A ${what}. The sum of v·∇ψ over a path is ψ at the end minus ψ at the start. What happens to the scores of all paths between two fixed ends, and to the winner?`,
            right: ["All scores change by the same amount, so the same path wins", "q times (ψ at the end − ψ at the start) doesn't depend on the path in between."],
            wrong: [["Each path's score changes by a different amount, so another path wins", "When you add up slopes along a path, you get the difference between the two ends. The path itself doesn't matter.", "ends-forgotten"], ["The winner changes, although B stays the same", "The winner is the path with the right pushes. If E and B stay the same, so do the pushes, and so does the path.", "two-laws"]],
            solution: ["The new piece is q v·∇ψ, added up over the time. And v times a bit of time is a step along the path.", "So it adds up the slope of ψ, step by step. That gives the total rise, ψ(end) − ψ(start).", "Both ends are fixed, so this is the same number for every path.", "If all the scores shift by the same number, their order stays the same, and so does the winner."],
            sense: "This is the free choice of A from the last lesson, seen from the side of the score.",
            because: "You can see it with the quantum arrows too. All of them turn by the same extra angle, so the length of their sum doesn't change.",
          };
        },
        (r) => {
          const [what, where] = r.pick([["An electron", "between the poles of a steady magnet"], ["A proton from the Sun", "through the steady magnetic field of the Earth"], ["A charged particle", "through a cloud chamber with a steady magnetic field"]] as const);
          return {
            question: `${what} flies on a curve ${where}. At the end a mirror sends it exactly back, at the same speed. A thrown ball would now go back along its old path. Will this charge do that too?`,
            right: ["No, it curves off to the other side of its old path", "On the way back v is reversed, so q v·A has changed its sign. The other pieces haven't."],
            wrong: [["Yes, every motion without friction can run backward", "With only a V that's true. But the magnetic piece has a plain v in it, and that notices the direction. The charge would go back only if you reversed the current in the magnet too.", "one-example-only"], ["Yes, because the score has only the square of the speed in it", "That's true for a ball, and the piece for the motion ignores the direction here too. But q v·A has v itself in it, so its sign changes.", "one-example-only"]],
            solution: ["Ask which pieces of the score notice whether the path is run forward or backward.", "The piece for the motion has v² in it, and −q φ has no v at all. Neither of them notices.", "q v·A has a plain v in it. On the way back it has the opposite sign.", "So the best path back is a different one. The charge gets pushed to the same hand as before, left or right, and on the way back that's the other side of the old curve."],
            sense: "It's like driving with the steering wheel held to the left. If you turn around and drive with the wheel to the left again, you don't come back along your old track.",
            because: "The push is q v × B. With v reversed and B as before, the push is reversed too. But to go back along the old curve, the charge would need the same push as before.",
          };
        },
        (r) => {
          const k = r.pick([5, 10, 50, 100]), what = r.pick(["a proton", "an electron", "an ion"]);
          return {
            question: `Somebody counts φ from another zero, so that it's ${k} volts higher everywhere and always. What happens to the path and to the score of ${what}?`,
            right: ["All scores shift by the same amount, and the path stays the same", `Each score changes by −q × ${k} volts, times the time of the trip. The time is the same for every path.`],
            wrong: [["The path bends, because there is a higher voltage now", `If φ is higher everywhere, it has no new slope, and only a slope of φ pushes.`, "whole-for-part"], ["The score and the path both stay as they were", "The path does. But the score contains −q φ, and that's a different number now.", "stopped-early"]],
            solution: [`−q φ changes by −q × ${k} V at every place and every moment.`, "Added up over the trip, that's this number times the time from start to end.", "The time is fixed, so all paths get the same change, and the winner stays the same.", "And if φ is higher by the same amount everywhere, its slopes are the same, so no push has changed."],
            sense: "That's why a bird can sit on a high-voltage line. If its whole body is at 100,000 volts, nothing happens to it. Only a difference does something.",
            because: "In quantum mechanics all the arrows would turn by the same extra angle. The chance comes from the length of their sum, and that stays the same.",
          };
        },
      ],
    }),
  },
  {
    id: "arrows-agree", name: "Whose arrows agree?",
    spot: "Planck's constant comes in: an angle S/ħ, a strip of paths that count, or a chance that comes from several paths.",
    teach: [
      "Imagine a crowd of people walking to the same door, each on a different path and each with a clock that has only one hand. The hand turns as the action adds up, one full turn for every 6.6 × 10⁻³⁴ joule-seconds. At the door we lay all the hands head to tail. The square of the length of that line tells us the chance.",
      "For a ball the action is about 10³⁵ times ħ. Even if two paths differ by less than the width of an atom, their hands can point in quite different directions. So the hands of most walkers point every which way, and laid head to tail they get nowhere.",
      "It's different around one path, the one where the action is flat. The neighbors there have nearly the same action, so their hands point the same way and make a long line together. That strip of paths is what we call \"the path of the ball\".",
      "How wide is the strip? It ends where the hands are half a turn off, which is where the action is larger by π ħ. The extra action goes as the mass times the square of the distance. So for a particle 100 times as heavy, the strip is 10 times narrower.",
    ],
    see: {
      demo: { plot: "actionphase", params: { m: 1 } },
      guess: "For one electron and a flight of 2 seconds, the arrows agree out to 16.5 mm on each side. Make the particle four times as heavy. Will the strip be four times narrower?",
      saw: "It goes down to 8.3 mm, which is only half. The extra action goes as the mass times the square of the distance, so the width shrinks as the square root of the mass. Far out the arrows flip faster and faster, and the total stops growing.",
    },
    plan: [
      "Find the difference in the action between the two paths, in joule-seconds.",
      "Divide by ħ = 1.05 × 10⁻³⁴ to get the angle in radians. Divide that by 6.28 to get full turns.",
      "If the angle is small compared with half a turn, the arrows agree. If it's many turns and different for each neighbor, they cancel.",
      "For a strip, the edge is where the extra action is π ħ. The width goes as the square root of time over mass.",
      "For a chance, lay the arrows head to tail first, and square the length at the end.",
    ],
    say: {
      ask: "If an electron really tries all paths, why doesn't a baseball do it too?",
      points: ["The baseball does it too, and all its paths have arrows", "Its action is enormous compared with ħ", "So paths that hardly differ have arrows in quite different directions, and they cancel", "What's left is a strip far narrower than an atom, and that looks like one path"],
      model: "It does. The rule is the same for both. But the angle of a path's arrow is its action divided by h-bar, and for a baseball that's an enormous number. Even two paths that no microscope could tell apart have arrows in quite different directions, so they cancel. Only right around the path with the flat action do they agree, and that strip is so narrow that we see a single line.",
    },
    step: "But how does it know?",
    before: { lesson: "quantum-behavior", what: "that each path has an arrow, and that the chance is the square of the length of their sum" },
    make: (r, level): Made | null => {
      const hbar = 1.05e-34;
      /** Turns an arrow in many small steps and counts how far it has gone. */
      const turned = (extra: number) => { let angle = 0, x = 1, y = 0; const n = 5000, c = Math.cos(extra / hbar / n), s = Math.sin(extra / hbar / n); for (let i = 0; i < n; i++) { const [p, q] = [x * c - y * s, x * s + y * c]; angle += Math.atan2(x * q - y * p, x * p + y * q); [x, y] = [p, q]; } return angle; };
      const particle = r.pick(["an electron", "a neutron", "an atom", "a proton", "a molecule"]);
      if (level === 1) {
        const a = r.pick([0.5, 0.7, 1, 1.4, 2, 2.1, 2.8, 3, 3.5, 4.2, 5, 6.3, 8, 10, 12, 15, 21, 25, 30, 42, 50, 60]), extra = a * 1e-34, angle = extra / hbar, kind = r.int(0, 2), text = `${num(a)} × 10⁻³⁴`;
        if (kind === 0) return {
          question: `Two paths of ${particle} lead from the same start to the same end. Their actions differ by ${text} J·s. By how many radians do their arrows differ? Take ħ = 1.05 × 10⁻³⁴ J·s.`,
          right: { value: angle, why: `The angle is the action divided by ħ, so it's ${num(a)} / 1.05 = ${num(angle)}. The powers of ten cancel.` },
          wrong: [
            { value: angle / (2 * Math.PI), why: "That's in full turns. One turn is 6.28 radians.", mistake: "units-slip", work: [`${num(angle)} / 6.28 = ${num(angle / (2 * Math.PI))}`] },
            { value: a * 1.05, why: "You multiplied by 1.05. The angle is the action divided by ħ.", mistake: "turned-over", work: [`${num(a)} × 1.05 = ${num(a * 1.05)}`] },
            { value: 1.05 / a, why: "That's upside down. A larger difference in the action must give a larger angle.", mistake: "turned-over", work: [`1.05 / ${num(a)} = ${num(1.05 / a)}`] },
          ],
          typed: { unit: "radians", hint: "The angle is S/ħ. It works for differences too: take the difference of the actions and divide it by ħ." },
          solution: ["The angle of an arrow is S/ħ, in radians.", `So the angles differ by ${text} / (1.05 × 10⁻³⁴) = ${num(angle)} radians.`],
          sense: `${angle < Math.PI ? "That's less than half a turn, so the two don't cancel completely." : `That's ${num(angle / (2 * Math.PI), 2)} full turns.`}`,
          proof: () => turned(extra),
        };
        if (kind === 1) return {
          question: `For ${particle}, the action of one path is larger than that of another by ${text} J·s. By how many full turns is its arrow ahead? Take ħ = 1.05 × 10⁻³⁴ J·s.`,
          right: { value: angle / (2 * Math.PI), why: `The angle is ${num(a)} / 1.05 = ${num(angle)} radians. One turn is 6.28 radians, so that's ${num(angle / (2 * Math.PI))} turns.` },
          wrong: [
            { value: angle, why: "That's the angle in radians. A full turn is 6.28 radians.", mistake: "units-slip", work: [`${num(a)} / 1.05 = ${num(angle)}`] },
            { value: angle * 2 * Math.PI, why: "You multiplied by 6.28. There are fewer turns than radians, so you need to divide.", mistake: "turned-over", work: [`${num(angle)} × 6.28 = ${num(angle * 2 * Math.PI)}`] },
            { value: angle / Math.PI, why: "3.14 radians is only half a turn. A full turn is 6.28.", mistake: "units-slip", work: [`${num(angle)} / 3.14 = ${num(angle / Math.PI)}`] },
          ],
          typed: { unit: "turns", hint: "First find the angle in radians, S/ħ. Then ask how many radians make one full turn." },
          solution: [`The angle is ${text} / (1.05 × 10⁻³⁴) = ${num(angle)} radians.`, `One full turn is 2π = 6.28 radians, so that's ${num(angle)} / 6.28 = ${num(angle / (2 * Math.PI))} turns.`],
          sense: "One full turn takes 6.6 × 10⁻³⁴ joule-seconds, which is Planck's constant h itself.",
          proof: () => turned(extra) / (2 * Math.PI),
        };
        const part = r.pick([["a quarter of a turn", 0.25], ["half a turn", 0.5], ["a third of a turn", 1 / 3], ["a full turn", 1], ["two full turns", 2], ["three full turns", 3], ["five full turns", 5], ["one and a half turns", 1.5], ["an eighth of a turn", 0.125], ["ten full turns", 10], ["a sixth of a turn", 1 / 6]] as const), S = part[1] * 2 * Math.PI * 1.05;
        return {
          question: `The arrows of two paths of ${particle} differ by ${part[0]}. How large is the difference of their actions, in units of 10⁻³⁴ J·s? Take ħ = 1.05 × 10⁻³⁴ J·s.`,
          right: { value: S, why: `The angle is ${num(part[1])} × 6.28 = ${num(part[1] * 2 * Math.PI)} radians. Times ħ, that's ${num(S)} × 10⁻³⁴ J·s.` },
          wrong: [
            { value: part[1] * 1.05, why: "You counted a turn as one radian. A full turn is 6.28 radians.", mistake: "units-slip", work: [`${num(part[1])} × 1.05 = ${num(part[1] * 1.05)}`] },
            { value: (part[1] * 2 * Math.PI) / 1.05, why: "You divided by ħ. But the angle is S/ħ, so S is the angle times ħ.", mistake: "turned-over", work: [`${num(part[1] * 2 * Math.PI)} / 1.05 = ${num((part[1] * 2 * Math.PI) / 1.05)}`] },
            { value: part[1] * 360 * 1.05, why: "You used degrees, but S/ħ gives radians.", mistake: "units-slip", work: [`${num(part[1] * 360)} × 1.05 = ${num(part[1] * 360 * 1.05)}`] },
          ].filter((w) => Math.abs(w.value - S) > 0.07 * S),
          typed: { unit: "× 10⁻³⁴ J·s", hint: "Turn the angle into radians first. Then solve angle = S/ħ for S." },
          solution: [`For ${part[0]}, the angle is ${num(part[1])} × 2π = ${num(part[1] * 2 * Math.PI)} radians.`, `The angle is S/ħ, so S = ${num(part[1] * 2 * Math.PI)} × 1.05 × 10⁻³⁴ = ${num(S)} × 10⁻³⁴ J·s.`],
          sense: "A jumping flea has an action some 10²⁵ times larger.",
          proof: () => solve((q) => turned(q * 1e-34) - part[1] * 2 * Math.PI, 0.05, 90),
        };
      }
      /** Distance to the side at which a free particle's arch has π ħ more action than the straight way, from the path itself. */
      const strip = (m: number, T: number) => solve((x) => m * area((t) => 0.5 * ((8 * x * (T / 2 - t)) / (T * T)) ** 2, 0, T, 400) / (Math.PI * hbar) - 1, 0, 1);
      if (level === 2) {
        if (r.chance(0.5)) {
          const k = r.pick([4, 9, 16, 25, 100, 400, 10000]), w = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 20]), heavy = r.chance(0.6), [a, unit] = r.pick([["particle", "mm"], ["particle", "micrometers"], ["atom", "micrometers"], ["molecule", "micrometers"], ["speck of dust", "nanometers"]] as const), b = a, out = heavy ? w / root(k) : w * root(k);
          // The heaviest atom is some 250 times as heavy as the lightest.
          if (out > 4000 || out < 0.01 || (heavy && a === "atom" && k > 100)) return null;
          return {
            question: heavy ? `For a certain free ${a} the arrows of neighboring paths agree out to ${w} ${unit} on each side. How far do they agree for ${an(b)} that is ${num(k)} times as heavy and flies for the same time?` : `For a certain free ${a} the arrows of neighboring paths agree out to ${w} ${unit} on each side. How far do they agree when the same ${b} flies ${num(k)} times as long?`,
            right: { value: out, why: heavy ? `The extra action goes as the mass times the square of the distance. So the distance goes down by a factor of √${num(k)} = ${num(root(k))}.` : `The extra action is 8 m x²/(3 T). With ${num(k)} times the time, x² may be ${num(k)} times as large, so x is √${num(k)} = ${num(root(k))} times as large.` },
            wrong: [
              { value: heavy ? w / k : w * k, why: "You scaled the strip in proportion. But the distance is squared in the action, so the strip changes only as the square root.", mistake: "grows-evenly", work: [heavy ? `${w} / ${num(k)} = ${num(w / k)}` : `${w} × ${num(k)} = ${num(w * k)}`] },
              { value: heavy ? w * root(k) : w / root(k), why: heavy ? "It's the other way around. More mass means more action for the same detour, so the arrows stop agreeing sooner." : "It's the other way around. With more time the same detour is slower and costs less action.", mistake: "turned-over", work: [heavy ? `${w} × ${num(root(k))} = ${num(w * root(k))}` : `${w} / ${num(root(k))} = ${num(w / root(k))}`] },
            ],
            typed: { unit, hint: heavy ? "The edge is where the extra action, 8 m x²/(3 T), has grown to π ħ. If m is larger, how must x change?" : "The edge is where the extra action, 8 m x²/(3 T), has grown to π ħ. If T is larger, how must x change?" },
            solution: ["The arrows agree until the extra action is π ħ, which is a fixed number.", `The extra action of a detour is 8 m x²/(3 T).`, heavy ? `With ${num(k)} times the mass, x² must be ${num(k)} times smaller to give the same extra action.` : `With ${num(k)} times the time, x² may be ${num(k)} times larger for the same extra action.`, `So x changes by a factor of √${num(k)} = ${num(root(k))}. In ${unit}, that makes it ${num(out)}.`],
            sense: heavy ? "If you go all the way to a baseball, the strip gets narrower than a proton. That's why a baseball seems to have one path." : "The longer a free particle flies, the wider its strip of paths gets.",
            proof: () => { const base = strip(1e-29, 1), other = heavy ? strip(1e-29 * k, 1) : strip(1e-29, k); return (w * other) / base; },
          };
        }
        const [say, turn] = r.pick([["a sixth of a turn", 1 / 6], ["a quarter of a turn", 0.25], ["a third of a turn", 1 / 3], ["a full turn", 1], ["one and a quarter turns", 1.25], ["an eighth of a turn", 1 / 8], ["two full turns", 2], ["five sixths of a turn", 5 / 6], ["three eighths of a turn", 3 / 8], ["a twelfth of a turn", 1 / 12]] as const), N = r.pick([50, 60, 80, 100, 120, 150, 200, 250, 300]), S = turn * 2 * Math.PI * 1.05, sum = 2 + 2 * Math.cos(2 * Math.PI * turn), out = N * sum;
        const place = r.pick(["two slits lead to a counter", "two ways through a crystal lead to a counter", "two ways around a hidden wire lead to a counter"]);
        return {
          question: `In an experiment with electrons, ${place}. With only one way open, ${N} of them arrive in a minute, whichever way it is. The actions along the two ways differ by ${num(S)} × 10⁻³⁴ J·s, so the arrows are ${say} apart. How many arrive in a minute with both ways open?`,
          right: { value: out, why: `Lay two equal arrows head to tail with ${say} between them. If one arrow is 1 long, the square of the total length is 2 + 2 cos ${num(turn * 360)}° = ${num(sum, 4)}. So ${num(sum, 4)} × ${N} = ${num(out)}.` },
          wrong: [
            { value: 2 * N, why: "You added the numbers, as if each electron took one way and the other didn't matter. But it's the arrows that add.", mistake: "only-one-path", work: [`${N} + ${N} = ${2 * N}`] },
            { value: 4 * N, why: "That's true when both arrows point the same way. Here they're turned apart.", mistake: "stopped-early", work: [`(1 + 1)² × ${N} = ${4 * N}`] },
            { value: N * root(sum), why: "You used the length of the sum. The chance is the square of that length.", mistake: "stopped-early", work: [`Length √${num(sum, 4)} = ${num(root(sum))}, times ${N}`] },
            { value: N, why: "Opening the second way changes the number, because the two arrows add.", mistake: "only-one-path", work: ["Each electron takes one way anyway"] },
          ],
          typed: { unit: "electrons", hint: "Draw one arrow, and put the second one at its tip, turned by the given angle. How long is the line from start to end? Then square it." },
          solution: [`The arrows are ${say} apart, which is ${num(turn * 360)} degrees. (Check: ${num(S)} / 1.05 = ${num(S / 1.05)} radians.)`, "Let each arrow be 1 long. If the first points to the right, the second has the part cos to the right and the part sin across.", `The square of the total length is (1 + cos)² + sin² = 2 + 2 cos ${num(turn * 360)}° = ${num(sum, 4)}.`, `One arrow alone stands for ${N}, so both together give ${num(sum, 4)} × ${N} = ${num(out)}.`],
          sense: "The number can be anything from 0 to four times as many. With the arrows half a turn apart, no electrons would arrive at all, even though more ways are open.",
          proof: () => { const t = 2 * Math.PI * turn; return N * ((1 + Math.cos(t)) ** 2 + Math.sin(t) ** 2); },
        };
      }
      if (r.chance(0.55)) {
        const [thing, m, times, unit, scale] = r.pick([
          ["An electron", 9.11e-31, [1e-9, 4e-9, 1e-8, 2e-8, 5e-8, 1e-7], "micrometers", 1e6], ["A neutron from a reactor", 1.67e-27, [0.001, 0.002, 0.005, 0.01, 0.02], "micrometers", 1e6], ["A sodium atom", 3.8e-26, [0.001, 0.01, 0.1, 0.5], "micrometers", 1e6],
          ["A soccer-ball molecule of 60 carbon atoms", 1.2e-24, [0.002, 0.005, 0.01, 0.05], "nanometers", 1e9], ["A small virus", 1e-20, [0.01, 0.1, 1], "nanometers", 1e9], ["A grain of dust", 1e-15, [0.1, 1, 10], "nanometers", 1e9],
        ] as const);
        const T = r.pick(times), x = root((3 * Math.PI * hbar * T) / (8 * m)), out = x * scale;
        return {
          question: `${thing} (${num(m)} kg) flies freely for ${T === 1 ? "1 second" : `${num(T)} seconds`}. How far out on each side of the straight path do the arrows still agree, in ${unit}? A smooth detour that reaches x to the side adds 8 m x²/(3 T) to the action, and the edge is where this is π ħ. Take ħ = 1.05 × 10⁻³⁴ J·s.`,
          right: { value: out, why: `x² = 3 π ħ T/(8 m) = ${num(x * x)}, so x = ${num(x)} m, or ${num(out)} ${unit}.` },
          wrong: [
            { value: out / root(Math.PI), why: "You let the arrows be off by only 1 radian. Half a turn is π radians.", mistake: "units-slip", work: [`x² = 3 ħ T/(8 m) = ${num((x * x) / Math.PI)}`, `x = ${num(x / root(Math.PI))} m`] },
            { value: 2 * out, why: "That's the whole strip, both sides together. The question asks for one side.", mistake: "whole-for-part", work: [`2 × ${num(out)} = ${num(2 * out)}`] },
            { value: out * 1000, why: "A power of ten slipped when you changed to the small unit.", mistake: "units-slip", work: [`${num(x)} m taken as ${num(out * 1000)} ${unit}`] },
            { value: (out * 8) / 3, why: "The 8 and the 3 got swapped before you took the root. Solve 8 m x²/(3 T) = π ħ step by step.", mistake: "turned-over", work: [`x² = 8 π ħ T/(3 m) = ${num((x * x * 64) / 9)}`, `x = ${num((x * 8) / 3)} m`] },
          ],
          typed: { unit, hint: "Set 8 m x²/(3 T) = π ħ and solve for x². Take the root last." },
          solution: ["The arrows still agree as long as the extra action is less than π ħ, half a turn.", "At the edge 8 m x²/(3 T) = π ħ, so x² = 3 π ħ T/(8 m).", `x² = 3 × 3.14 × 1.05 × 10⁻³⁴ × ${num(T)} / (8 × ${num(m)}) = ${num(x * x)} square meters.`, `The root is ${num(x)} m, which is ${num(out)} ${unit}.`],
          sense: m > 1e-18 ? "The grain itself is about a thousandth of a millimeter wide, so the strip is next to nothing compared with it. Large things have sharp paths." : m > 1e-22 ? "The virus itself is about 25 nanometers wide. So a virus is somewhere between a ball and an electron, whose strip is far wider than the electron itself." : "That's far wider than the particle itself, which is why a particle like this can go through two slits at once.",
          proof: () => strip(m, T) * scale,
        };
      }
      const flux = r.pick([0.5, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 20]), turns = (1.6e-19 * flux * 1e-15) / (2 * Math.PI * hbar), asTurns = r.chance(0.5), angle = turns * 2 * Math.PI;
      return {
        question: `Electrons go around both sides of a hidden coil. Its flux is ${num(flux)} × 10⁻¹⁵ T·m². The piece q v·A of the score adds q times the sum of A along each way, and the two ways together make a loop, around which A adds up to the flux. ${asTurns ? "By how many full turns" : "By how many radians"} does the coil turn the two arrows apart? Take 1.6 × 10⁻¹⁹ C for q and 1.05 × 10⁻³⁴ J·s for ħ.`,
        right: { value: asTurns ? turns : angle, why: `The actions differ by q × flux = ${num(1.6e-19 * flux * 1e-15)} J·s. Divided by ħ, that's ${num(angle)} radians${asTurns ? `, or ${num(turns)} turns` : ""}.` },
        wrong: [
          { value: asTurns ? angle : turns, why: asTurns ? "That's the angle in radians. One turn is 6.28 radians." : "That's in full turns. One turn is 6.28 radians.", mistake: "units-slip", work: [asTurns ? `${num(1.6e-19 * flux * 1e-15)} / (1.05 × 10⁻³⁴) = ${num(angle)}` : `${num(angle)} / 6.28 = ${num(turns)}`] },
          { value: 0, why: "It's true that the electrons never meet B. But A is there on both ways, and the score contains A.", mistake: "one-example-only", work: ["No B on either way, so no difference: 0"] },
          { value: (asTurns ? turns : angle) * 2, why: "You counted the flux once for each way. But it belongs to both ways together, because one runs along the loop and the other against it.", mistake: "whole-for-part", work: [`2 × ${num(asTurns ? turns : angle)} = ${num(2 * (asTurns ? turns : angle))}`] },
        ],
        typed: { unit: asTurns ? "turns" : "radians", hint: "The difference of the actions is q times A added up around the whole loop, which is q times the flux. Then divide by ħ." },
        solution: ["On each way the piece q v·A adds q times the sum of A along that way.", "Take the difference of the two ways. Going out one way and back the other makes a loop, and around it A adds up to the flux inside.", `So the actions differ by 1.6 × 10⁻¹⁹ × ${num(flux)} × 10⁻¹⁵ = ${num(1.6e-19 * flux * 1e-15)} J·s.`, `Divided by ħ, that's ${num(angle)} radians.${asTurns ? ` Divided by 6.28, it's ${num(turns)} turns.` : ""}`],
        sense: "For each full turn the stripes on the screen move over by one whole stripe, though no electron ever touched the field.",
        // Another way: walk around the coil on a circle of 1 mm and add up A = flux/(2π r), step by step, turning the arrow as you go.
        proof: () => { const rad = 1e-3, A = (flux * 1e-15) / (2 * Math.PI * rad); let sum = 0; for (let i = 0; i < 1000; i++) sum += (1.602e-19 * A * ((2 * Math.PI * rad) / 1000)) / hbar; return asTurns ? sum / (2 * Math.PI) : sum; },
      };
    },
  },
  {
    id: "good-from-rough", name: "Good answers from rough guesses",
    spot: "You only have a guess for a voltage, a current or a drift, and you compare the energy or the heat of the guess with the true, lowest value.",
    teach: [
      "Imagine walking around with your eyes closed near the lowest point of a wide valley. You may be 10 meters from the right spot, which is a lot. But your height is off by only a few centimeters, because the ground is so flat there. So you're a poor guide to the place and a very good one to the height.",
      "Fields and currents work the same way. The true voltage has the least energy, and the true currents make the least heat. So if you guess the voltage roughly and work out its energy, the energy is nearly right. If the guess is off by about a tenth, the energy is off by only about a hundredth.",
      "And you always know which side you're on. From the lowest point every step leads up, so the energy of a guess is never too small. Of two guesses, the one with the lower energy is better, and the truth is lower still, or right there.",
      "You can do even better. Leave a number x open in your guess, work out the energy with x in it, and then choose the x that makes the energy least. The guess improves itself.",
    ],
    see: {
      demo: { plot: "capguess", params: { r: 3 } },
      guess: "There are two shells, the outer one three times as wide as the inner one. The straight line, at bend 0, is 44% too high. How far down will the best bend bring that: to about 30%, or below 10%?",
      saw: "It goes down to 5.8%, at a bend of −0.87, so one open number took away most of the error. And wherever you go along the curve, it never dips below the true value. That's how you know that a lower answer is a better one.",
    },
    plan: [
      "Ask what's fixed: the voltages on the metals, or the total current.",
      "Work out the energy or the heat of the guess.",
      "Compare it with the lowest value, the true one. Guess divided by truth, minus 1, tells you how much too high it is.",
      "Remember two rules: a guess is never too low, and the error goes as the square of how far off the guess is.",
      "If a number x is still open, set the slope in x to zero to find the best one.",
    ],
    say: {
      ask: "Why can a bad guess for the voltage give a good value for the capacitance?",
      points: ["We get the capacitance from the energy", "The true voltage has the least energy, so the energy is flat around it", "An error in the guess changes the energy only as its square", "So a small error becomes a very small one"],
      model: "Because we get the capacitance from the energy, and the energy is lowest for the true voltage. Around a lowest point everything is flat. So if my guess is off by a bit, the energy doesn't change in proportion to that bit, only as its square. An error of a tenth in the guess makes about a hundredth in the energy. But the guess has to be roughly right. If it's off by as much as the thing itself, squaring doesn't help.",
    },
    step: "Why every guess is too high",
    before: { lesson: "electric-energy", what: "the energy in an electric field, and ½ C V² for a capacitor" },
    make: (r, level): Made | null => {
      const who = r.pick(PEOPLE);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const truth = r.pick([20, 25, 30, 40, 50, 60, 80, 100, 120, 150]), p = r.pick([5, 6, 8, 10, 12, 15, 20, 25, 30, 40]), guess = round(truth * (1 + p / 100), 5), [what, unit] = r.pick([["the capacitance of two odd-shaped plates", "picofarads"], ["the resistance of a bent copper block", "millionths of an ohm"], ["the capacitance of a cable", "picofarads"]] as const);
          return {
            question: `${who} estimates ${what} with a rough guess and gets ${num(guess)} ${unit}. Later it turns out that the true value is ${truth} ${unit}. By how many percent was the estimate too high?`,
            right: { value: p, why: `${num(guess)} / ${truth} = ${num(guess / truth, 4)}, so it was ${p} percent above the truth.` },
            wrong: [
              { value: guess / truth, why: `That says the guess is ${num(guess / truth, 4)} times the truth. Subtract the 1 for the truth itself, and turn the rest into percent.`, mistake: "stopped-early", work: [`${num(guess)} / ${truth} = ${num(guess / truth, 4)}`] },
              { value: (100 * (guess - truth)) / guess, why: "You divided by the guess. \"Too high\" means compared with the truth, so divide by the truth.", mistake: "turned-over", work: [`(${num(guess)} − ${truth}) / ${num(guess)} = ${num((guess - truth) / guess)}`] },
              { value: guess - truth, why: `That's the difference in ${unit}. To get percent, compare it with the true value.`, mistake: "stopped-early", work: [`${num(guess)} − ${truth} = ${num(guess - truth)}`] },
              { value: 100 + p, why: "That's the estimate in percent of the truth. Only the part above 100 is too much.", mistake: "stopped-early", work: [`${num(guess)} / ${truth} = ${num(guess / truth, 4)}, which is ${100 + p} percent`] },
            ],
            typed: { unit: "%", hint: "How large is the difference, compared with the true value?" },
            solution: [`The estimate is ${num(guess)} − ${truth} = ${num(guess - truth)} ${unit} too high.`, `Compared with the true ${truth}, that's ${num(guess - truth)} / ${truth} = ${num(p / 100)}, or ${p} percent.`],
            sense: "It's too high and never too low, as it must be when the truth is the least.",
            proof: () => solve((q) => truth * (1 + q / 100) - guess, 0, 200),
          };
        }
        const a = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), b = r.not(1, 12, [a]), I = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12]), first = (I * b) / (a + b);
        if (kind === 1) return {
          question: `A current of ${I} A splits between two resistors of ${a} Ω and ${b} Ω side by side. How much goes through the ${a} Ω one, if the split makes the least heat?`,
          right: { value: first, why: `At the least heat the voltages are equal, ${a} × I₁ = ${b} × I₂. So the ${a} Ω one gets ${b}/${a + b} of ${I} A.` },
          wrong: [
            { value: I - first, why: `That's the current through the ${b} Ω one. The smaller resistance gets the larger current.`, mistake: "turned-over", work: [`${I} × ${a} / ${a + b} = ${num(I - first)} A`] },
            { value: I / 2, why: "Equal shares don't make the least heat when the resistors differ. The larger one then makes too much.", mistake: "wrong-average", work: [`${I} / 2 = ${num(I / 2)} A`] },
            { value: I, why: "Sending everything through one resistor makes more heat than a split, because heat goes as the square of the current.", mistake: "grows-evenly", work: [`All ${I} A take the easier way`] },
          ],
          typed: { unit: "A", hint: "At the lowest point, shifting a tiny bit of current changes nothing. That happens when R₁ I₁ = R₂ I₂." },
          solution: ["The heat is lowest when moving a tiny current from one to the other changes nothing, which means R₁ I₁ = R₂ I₂.", `So the currents split in the ratio ${b} to ${a}. Out of ${a + b} parts, the ${a} Ω one gets ${b}.`, `${I} × ${b} / ${a + b} = ${num(first)} A.`],
          sense: `The other one gets ${num(I - first)} A. The voltage is ${num(a * first)} V across both, and that's how real currents split.`,
          proof: () => lowest((q) => a * q * q + b * (I - q) ** 2, 0, I),
        };
        const x = r.int(0, I), heat = a * x * x + b * (I - x) ** 2;
        if (x === I - x || Math.abs(x - first) < 0.3) return null;
        return {
          question: `A current of ${I} A flows through two resistors side by side, one of ${a} Ω and one of ${b} Ω. Somebody guesses that ${x} A ${x === 1 ? "takes" : "take"} the ${a} Ω one and ${I - x} A the other one. How much heat would this split make each second?`,
          right: { value: heat, why: `Add R I² for each: ${a} × ${x}² + ${b} × ${I - x}² = ${a * x * x} + ${b * (I - x) ** 2} = ${num(heat)} W.` },
          wrong: [
            { value: a * x + b * (I - x), why: "You added the voltages. For the heat you need the square of each current.", mistake: "grows-evenly", work: [`${a} × ${x} + ${b} × ${I - x} = ${a * x + b * (I - x)}`] },
            { value: (a + b) * I * I, why: `You sent all ${I} A through both. But they're side by side, so each one gets only its own part.`, mistake: "whole-for-part", work: [`(${a} + ${b}) × ${I}² = ${num((a + b) * I * I)}`] },
            { value: a * x * x, why: "That's the heat in only one of them. The other one gets warm too.", mistake: "stopped-early", work: [`${a} × ${x}² = ${a * x * x}`] },
          ],
          typed: { unit: "W", hint: "The heat in a resistor is R I² each second. Work out both and add them." },
          solution: [`In the ${a} Ω one: ${a} × ${x}² = ${a * x * x} W.`, `In the ${b} Ω one: ${b} × ${I - x}² = ${b * (I - x) ** 2} W.`, `Together ${num(heat)} W.`],
          sense: `The real split makes ${num(((a * b) / (a + b)) * I * I)} W, which is less. Any other split makes more.`,
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (a * x * x + b * (I - x) * (I - x)) / 1000; return sum; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const a = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15]), b = r.pick([1.5, 1.6, 1.8, 2, 2.2, 2.5, 3, 4].map((k) => round(a * k, 4))), guess = (a * a + a * b + b * b) / (3 * (b - a)), truth = (a * b) / (b - a), p = 100 * (guess / truth - 1);
          return {
            question: `Two round metal shells, one inside the other, have radii of ${a} cm and ${num(b)} cm. You guess that the voltage between them follows a straight line. That gives C/(4π ε₀) = (a² + a b + b²)/(3 (b − a)). The true value is a b/(b − a). By how many percent is your capacitance too high?`,
            right: { value: p, why: `The guess gives ${num(guess, 4)} cm, and the truth is ${num(truth, 4)} cm. ${num(guess, 4)} / ${num(truth, 4)} = ${num(guess / truth, 4)}, so it's ${num(p)} percent too high.` },
            wrong: [
              { value: guess / truth, why: "That's how many times the truth it is. Only the part above 1 is too much, and you want it in percent.", mistake: "stopped-early", work: [`${num(guess, 4)} / ${num(truth, 4)} = ${num(guess / truth, 4)}`] },
              { value: 100 * (1 - truth / guess), why: "You compared with the guess. \"Too high\" means compared with the truth.", mistake: "turned-over", work: [`(${num(guess, 4)} − ${num(truth, 4)}) / ${num(guess, 4)} = ${num(1 - truth / guess)}`] },
              { value: guess - truth, why: "That's the difference in centimeters, not in percent yet.", mistake: "stopped-early", work: [`${num(guess, 4)} − ${num(truth, 4)} = ${num(guess - truth)}`] },
            ],
            typed: { unit: "%", hint: "Put the radii into both formulas. How large is the difference, compared with the truth?" },
            solution: [`The guess is (${num(a * a)} + ${num(a * b)} + ${num(b * b)}) / (3 × ${num(round(b - a, 5))}) = ${num(guess, 4)} cm.`, `The truth is ${num(a * b)} / ${num(round(b - a, 5))} = ${num(truth, 4)} cm.`, `Guess divided by truth is ${num(guess / truth, 4)}, so it's ${num(p)} percent too high.`],
            sense: `It's above the truth, as every guess must be. ${p < 12 ? "The closer the two shells are, the better the straight line fits." : "The wider the gap, the worse the straight line fits, because the true voltage falls steeply near the inner shell."}`,
            // Another way: add up the energy of the straight line, shell by shell, and that of the true 1/r.
            proof: () => { const energy = (e: (q: number) => number) => area((q) => e(q) ** 2 * q * q, a, b, 4000); return 100 * (energy(() => 1 / (b - a)) / energy((q) => (a * b) / ((b - a) * q * q)) - 1); },
          };
        }
        if (kind === 1) {
          const k = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 9, 10]), t = r.pick([1, 2, 3, 5]), p = (100 * (k - 1) ** 2) / (4 * k), unit = r.pick(["", " (in units of 10⁻¹⁴ seconds)"]);
          return {
            question: `The electrons in a wire form two groups of equal size. One group keeps its drift for a time ${t}, the other for a time ${num(t * k)}${unit}. You guess that both drift equally fast. The heat goes as v₁²/τ₁ + v₂²/τ₂, and the true sharing is in proportion to τ. By how many percent does your guess make the resistance too high?`,
            right: { value: p, why: `Let the drifts add up to ${num(1 + k)}. The true ones are 1 and ${num(k)}, with heat ${num(1 + k)}. The guess is ${num((1 + k) / 2)} each, with heat ${num(((1 + k) / 2) ** 2 * (1 + 1 / k))}. That's ${num(p)} percent more.` },
            wrong: [
              { value: 100 + p, why: "That's the heat of the guess in percent of the true heat. Only the part above 100 is too much.", mistake: "stopped-early", work: [`${num(((1 + k) / 2) ** 2 * (1 + 1 / k))} / ${num(1 + k)} = ${num(1 + p / 100, 4)}`] },
              { value: (100 * p) / (100 + p), why: "You compared with the guess. \"Too high\" means compared with the truth.", mistake: "turned-over", work: [`(${num(((1 + k) / 2) ** 2 * (1 + 1 / k))} − ${num(1 + k)}) / ${num(((1 + k) / 2) ** 2 * (1 + 1 / k))} = ${num(p / (100 + p))}`] },
              { value: 50 * (k - 1), why: "That's how far off the guess is for the first group. But the error of the heat goes as the square of the error of the guess.", mistake: "grows-evenly", work: [`${num((1 + k) / 2)} instead of 1: ${num(50 * (k - 1))} percent`] },
            ],
            typed: { unit: "%", hint: `Call the short time 1 and the long one ${num(k)}, and let the drifts add up to ${num(1 + k)}. Work out the heat for the true sharing and for the guess.` },
            solution: [`Only the ratio of the times matters, so take 1 and ${num(k)}, and drifts that add up to ${num(1 + k)}.`, `The true sharing is in proportion to the times, 1 and ${num(k)}. Its heat is 1²/1 + ${num(k)}²/${num(k)} = ${num(1 + k)}.`, `The guess is ${num((1 + k) / 2)} and ${num((1 + k) / 2)}. Its heat is ${num(((1 + k) / 2) ** 2)} + ${num(((1 + k) / 2) ** 2)} / ${num(k)} = ${num(((1 + k) / 2) ** 2 * (1 + 1 / k))}.`, `Guess divided by truth is ${num(1 + p / 100, 4)}, so the heat is ${num(p)} percent too high, and so is the resistance.`],
            sense: p > 60 ? "A guess like this is far off for both groups, so the square doesn't help either." : `The group with the short time got ${num((1 + k) / 2)} times its true drift, and yet the resistance is off by only ${num(p)} percent.`,
            proof: () => { const heat = (v: number) => (v * v) / t + (1 + k - v) ** 2 / (t * k); return 100 * (heat((1 + k) / 2) / heat(lowest(heat, 0, 1 + k)) - 1); },
          };
        }
        const a = r.pick([1, 2, 3, 4, 5]), b = r.pick([2, 3, 4, 6, 8, 9, 10, 12, 15].filter((q) => q > a)), I = r.pick([4, 6, 8, 10, 12]), heat = ((I * I) / 4) * (a + b), least = (I * I * a * b) / (a + b), p = 100 * (heat / least - 1);
        if (p < 1) return null;
        return {
          question: `A current of ${I} A flows through two resistors side by side, one of ${a} Ω and one of ${b} Ω. Somebody guesses that the current splits evenly. By how many percent is the heat of this guess larger than the heat of the true split?`,
          right: { value: p, why: `The even split makes ${num(heat, 4)} W. The true one, with equal voltages, makes ${num(least, 4)} W. So the guess makes ${num(p)} percent more.` },
          wrong: [
            { value: (100 * (heat - least)) / heat, why: "You divided by the heat of the guess. \"Larger than the true one\" means compared with the true one.", mistake: "turned-over", work: [`(${num(heat, 4)} − ${num(least, 4)}) / ${num(heat, 4)} = ${num((heat - least) / heat)}`] },
            { value: heat - least, why: "That's the difference in watts. To get percent, compare it with the true heat.", mistake: "stopped-early", work: [`${num(heat, 4)} − ${num(least, 4)} = ${num(heat - least)} W`] },
            { value: 100 + p, why: "That's the heat of the guess in percent of the true one. Only the part above 100 is the extra.", mistake: "stopped-early", work: [`${num(heat, 4)} / ${num(least, 4)} = ${num(heat / least, 4)}`] },
          ],
          typed: { unit: "%", hint: "You need two heats, one with equal currents and one with equal voltages. Add up R I² each time." },
          solution: [`The guess sends ${num(I / 2)} A through each, so its heat is (${a} + ${b}) × ${num(I / 2)}² = ${num(heat, 4)} W.`, `The true split has equal voltages: ${num((I * b) / (a + b))} A through ${a} Ω and ${num((I * a) / (a + b))} A through ${b} Ω.`, `Its heat is the voltage times the total current, ${num((I * a * b) / (a + b), 4)} × ${I} = ${num(least, 4)} W.`, `${num(heat, 4)} / ${num(least, 4)} = ${num(heat / least, 4)}, so the guess makes ${num(p)} percent more.`],
          sense: "It's more, as it must be, because no split makes less heat than the real one.",
          proof: () => { const h = (q: number) => a * q * q + b * (I - q) ** 2; return 100 * (h(I / 2) / h(lowest(h, 0, I)) - 1); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.pick([1.5, 2, 2.5, 3, 4, 5, 6]), q = k - 1, A = (1 + q / 2) / q, B = 1 / 3, C = (1 / 3 + q / 6) / q, best = -B / (2 * C), low = A + B * best + C * best * best, truth = 1 / Math.log(k), ask = r.pick(["x", "low", "error"] as const);
        const bend = (x: number) => area((s) => ((1 + q * s) * (1 - x * (1 - 2 * s)) ** 2) / q, 0, 1, 400), p = 100 * (low / truth - 1);
        if ((ask === "error" && p < 0.4) || (ask === "low" && A / low < 1.035)) return null;
        const line = `${num(A, 4)} + ${num(B, 4)} x + ${num(C, 4)} x²`;
        return {
          question: `A cable has a tube ${num(k)} times as wide as its wire. For the voltage you guess 1 − s + x s (1 − s), where the size x of the bend is still open. The energy of this guess gives C/(2π ε₀) = ${line}. ${ask === "x" ? "Which x is the best one?" : ask === "low" ? "Which value of C/(2π ε₀) does the best x give?" : `The true value is ${num(truth, 4)}. By how many percent is the value for the best x still too high?`}`,
          right: { value: ask === "x" ? best : ask === "low" ? low : p, why: `The slope in x is ${num(B, 4)} + ${num(2 * C, 4) === "1" ? "" : `${num(2 * C, 4)} `}x. It's zero at x = ${num(best)}, and there the value is ${num(low, 4)}.${ask === "error" ? ` That's ${num(p, 2)} percent above ${num(truth, 4)}.` : ""}` },
          wrong: ask === "x" ? [
            { value: -best, why: "The size is right, but the slope is zero at an x below zero. The best bend sags.", mistake: "minus-lost", work: [`${num(B, 4)} / ${num(2 * C, 4)} = ${num(-best)}`] },
            { value: -B / C, why: `The slope of ${num(C, 4)} x² is twice that times x. The 2 is missing.`, mistake: "grows-evenly", work: [`x = −${num(B, 4)} / ${num(C, 4)} = ${num(-B / C)}`] },
            { value: 0, why: "That's the straight line, the guess before you bent it. A bend can still lower the energy.", mistake: "stopped-early", work: ["No bend: x = 0"] },
          ] : ask === "low" ? [
            { value: A, why: "That's the straight line, x = 0. The best bend goes lower.", mistake: "stopped-early", work: [`x = 0: ${num(A, 4)}`] },
            { value: A - B * best + C * best * best, why: `You put in +${num(-best)}, but the best x is below zero.`, mistake: "minus-lost", work: [`${num(A, 4)} + ${num(-B * best)} + ${num(C * best * best)} = ${num(A - B * best + C * best * best, 4)}`] },
            { value: best, why: "That's the best x itself. Put it into the formula to get the value.", mistake: "stopped-early", work: [`x = ${num(best)}`] },
          ] : [
            { value: 100 * (A / truth - 1), why: "That's the error of the straight line, x = 0. The best bend does much better.", mistake: "stopped-early", work: [`${num(A, 4)} / ${num(truth, 4)} = ${num(A / truth, 4)}`] },
            { value: 100 + p, why: "That's the value in percent of the truth. Only the part above 100 is too much.", mistake: "stopped-early", work: [`${num(low, 4)} / ${num(truth, 4)} = ${num(low / truth, 4)}`] },
          ],
          typed: { unit: ask === "error" ? "%" : "", hint: `At the lowest point the slope in x is zero. The slope of b x is b, and that of c x² is 2 c x.` },
          solution: [`Every guess is too high, so the best x is the one with the lowest value.`, `At the lowest point the slope in x is zero: ${num(B, 4)} + 2 × ${num(C, 4)} x = 0.`, `So x = −${num(B, 4)} / ${num(2 * C, 4)} = ${num(best)}. The best guess sags.`, ...(ask === "x" ? [] : [`Put that in: ${num(A, 4)} ${num(B * best, 4).replace("−", "− ")} + ${num(C * best * best, 4)} = ${num(low, 4)}.`]), ...(ask === "error" ? [`${num(low, 4)} / ${num(truth, 4)} = ${num(low / truth, 5)}, so it's ${num(p, 2)} percent too high.`] : [])],
          sense: ask === "error" ? `The straight line was ${num(100 * (A / truth - 1), 2)} percent too high. One open number took away most of that.` : `The true value is 1/ln ${num(k)} = ${num(truth, 4)}. The straight line gives ${num(A, 4)}, and the best bend gives ${num(low, 4)}.`,
          proof: () => { const x = lowest(bend, -6, 3); return ask === "x" ? x : ask === "low" ? bend(x) : 100 * (bend(x) * Math.log(k) - 1); },
        };
      }
      if (kind === 1) {
        const p = r.pick([4, 8, 12, 16, 20, 24, 32, 36, 40]), k = r.pick([2, 3, 4, 5, 10, 0.5]), out = p / (k * k), [what, from] = r.pick([["the capacitance of an odd-shaped capacitor", "the least energy of its field"], ["the resistance of a wire", "the least heat"], ["the lowest energy of an electron shut up in a box", "the rule of least energy"], ["the capacitance of a cable", "the least energy of its field"]] as const);
        if (out < 0.1 || out > 90) return null;
        return {
          question: `${who} estimates ${what} from ${from}, with a rough guess, and is ${p} percent too high. A second guess is wrong in the same way, but the error is ${k > 1 ? `${num(k)} times smaller` : `${num(1 / k)} times larger`} everywhere. By how many percent is the second estimate too high?`,
          right: { value: out, why: `Near a lowest point the error of the estimate goes as the square of the error of the guess: ${k > 1 ? `${num(k)}² = ${num(k * k)} times less` : `${num(1 / k)}² = ${num(1 / (k * k))} times more`}.` },
          wrong: [
            { value: p / k, why: "You scaled the error in proportion to the error of the guess. But everything is flat around the lowest point, so it goes as the square.", mistake: "grows-evenly", work: [k > 1 ? `${p} / ${num(k)} = ${num(p / k)}` : `${p} × ${num(1 / k)} = ${num(p / k)}`] },
            { value: p * k * k, why: k > 1 ? "A better guess must give a better estimate, not a worse one." : "A worse guess must give a worse estimate, not a better one.", mistake: "turned-over", work: [k > 1 ? `${p} × ${num(k * k)} = ${num(p * k * k)}` : `${p} / ${num(1 / (k * k))} = ${num(p * k * k)}`] },
            { value: -out, why: "It can't be too low. Every guess has more energy or heat than the truth, no matter which way it's off.", mistake: "errors-both-ways", work: ["The next error goes to the other side"] },
          ],
          typed: { unit: "%", hint: "The energy is flat at the true answer. Does its error go as the error of the guess or as the square of it?" },
          solution: ["The truth has the least energy or heat, so near it nothing changes in proportion to the error of the guess.", "What's left goes as the square of that error.", `The error of the guess is ${k > 1 ? `${num(k)} times smaller` : `${num(1 / k)} times larger`}, so the estimate is off by ${k > 1 ? `${p} / ${num(k * k)}` : `${p} × ${num(1 / (k * k))}`} = ${num(out)} percent.`],
          sense: k > 1 ? "A better guess pays off twice, because its error gets squared." : "A worse guess costs you twice, because its error gets squared.",
          proof: () => { const e = 0.3, heat = (w: number) => (1 + w) ** 2 + (3 - w) ** 2 / 3, over = (w: number) => heat(w) / heat(0) - 1; return (p * over(e / k)) / over(e); },
        };
      }
      const k = r.pick([2, 3, 4, 5, 6, 8]), e = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 1, 1.2]), p = (100 * e * e) / k, one = 1 + e, two = round(k - e, 5), heat = one * one + (two * two) / k;
      if (two <= 0.2 || p < 0.4) return null;
      return {
        question: `In a metal, two groups of electrons of equal size keep their drift for the times 1 and ${k}. The drifts have to add up to ${1 + k}. The true sharing is 1 and ${k}, but you guess ${num(one)} and ${num(two)}. The heat goes as v₁²/τ₁ + v₂²/τ₂. By how many percent is your heat too high?`,
        right: { value: p, why: `The true heat is 1 + ${k * k}/${k} = ${1 + k}. The guess gives ${num(one * one)} + ${num(two * two)}/${k} = ${num(heat, 4)}. That's ${num(p)} percent more.` },
        wrong: [
          { value: 100 * e, why: `The drift of the first group is off by ${num(100 * e)} percent. But the error of the heat goes as the square, so it isn't the same number.`, mistake: "grows-evenly", work: [`${num(one)} instead of 1: ${num(100 * e)} percent`] },
          { value: heat, why: "That's the heat of the guess. Compare it with the heat of the true sharing.", mistake: "stopped-early", work: [`${num(one * one)} + ${num(two * two)} / ${k} = ${num(heat, 4)}`] },
          { value: 100 + p, why: "That's the heat of the guess in percent of the true heat. Only the part above 100 is too much.", mistake: "stopped-early", work: [`${num(heat, 4)} / ${1 + k} = ${num(1 + p / 100, 4)}`] },
          { value: -p, why: "It can't come out too low, because the true sharing makes the least heat of all.", mistake: "errors-both-ways", work: [`${1 + k} is less than ${num(heat, 4)}, so ${num(-p)}`] },
        ],
        typed: { unit: "%", hint: "Work out v₁²/1 + v₂²/τ₂ for both sharings. Then compare the guess with the truth." },
        solution: [`The true sharing gives 1²/1 + ${k}²/${k} = ${1 + k}.`, `Your guess gives ${num(one)}² = ${num(one * one)} and ${num(two)}²/${k} = ${num((two * two) / k, 4)}, which is ${num(heat, 4)} together.`, `${num(heat, 4)} / ${1 + k} = ${num(heat / (1 + k), 5)}, so it's ${num(p)} percent too high.`],
        sense: `The first group's drift is off by ${num(100 * e)} percent, and the heat by ${num(p)}. The error of the heat goes as the square, so small errors hardly matter.`,
        proof: () => { const h = (v: number) => v * v + (1 + k - v) ** 2 / k; return 100 * (h(one) / h(lowest(h, 0, 1 + k)) - 1); },
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "least-action", mistakes, ideas,
  questions: {
    // In 2 seconds the best path rises 5 m. Now give the ball 4 seconds from throw to catch.
    g5wjfl: {
      idea: "best-path", level: 1,
      typed: [
        { value: 10, why: "You scaled the height in proportion to the time. But a fall goes as the square of the time, so twice the time gives four times the height.", mistake: "grows-evenly", work: ["Twice the time, twice the height: 2 × 5 = 10 m"] },
        { value: 80, why: "You let the ball fall for all 4 seconds. But it goes up for 2 of them and comes down for the other 2.", mistake: "whole-for-part", work: ["½ × 10 × 4² = 80 m"] },
        { value: 40, why: "The ½ is missing. A falling object starts from rest, so it covers only half of what its final speed would give.", mistake: "stopped-early", work: ["10 × 2² = 40 m"] },
        { value: 5, why: "The time is one of the things we fix. With more time a different path wins, because the ball can go higher without hurrying so much.", mistake: "ends-forgotten", work: ["The best path is the best path: 5 m"] },
      ],
      solution: ["The path with the least action is the one that F = m a gives. So ask how a real ball flies for 4 seconds.", "Going up takes as long as coming down, so it falls from the top for 2 seconds.", "½ g t² = ½ × 10 × 2² = 20 m, and that's how high it goes.", "You can also scale it: twice the time gives 2² = 4 times the height, and 4 × 5 = 20 m."],
      sense: "It leaves your hand at 20 m/s, about 70 km/h, which a strong throw can do.",
    },
    // A 2 kg puck must go 12 m in 4 s.
    losn12: {
      idea: "score-a-path", level: 2,
      typed: [
        { value: 36, why: "That's the score of the steady trip. The average speed is 3 m/s here too, but because of the square the uneven trip costs more.", mistake: "wrong-average", work: ["Average speed (1 + 5) / 2 = 3 m/s", "½ × 2 × 3² × 4 = 36"] },
        { value: 26, why: "Those are the two energies in joules, added together. Each one has to be multiplied by its 2 seconds.", mistake: "stopped-early", work: ["1 + 25 = 26"] },
        { value: 104, why: "You let each speed last for all 4 seconds. Each one lasts only for its own 2.", mistake: "whole-for-part", work: ["1 × 4 + 25 × 4 = 104"] },
        { value: 12, why: "You didn't square the speeds. Going twice as fast costs four times as much.", mistake: "grows-evenly", work: ["½ × 2 × 1 × 2 = 2", "½ × 2 × 5 × 2 = 10", "2 + 10 = 12"] },
      ],
      solution: ["Cut the trip into its two halves. In each one the speed is steady.", "First half: ½ × 2 × 1² = 1 J, for 2 s. That adds 2.", "Second half: ½ × 2 × 5² = 25 J, for 2 s. That adds 50.", "Together S = 2 + 50 = 52 J·s. And the puck covers 1 × 2 + 5 × 2 = 12 m, as it should."],
      sense: "That's more than the 36 of the steady trip. The 2 seconds of hurrying cost far more than the 2 seconds of dawdling saved.",
    },
    // Where in that argument did we use the fact that both paths start and end together?
    c6g0zv: {
      idea: "flat-score", level: 2, options: [{ mistake: "one-example-only" }, null, { mistake: "ends-forgotten" }],
      solution: ["The change of the score contains m v × (rate of change of the bend). But we wanted the bend itself.", "So we moved the rate over, from the bend to m v. That leaves a piece at the two ends: m v η at the end minus m v η at the start.", "Both paths start and end together, so η is zero there, and that piece is gone.", "Only then is everything a sum of (−m a − slope of V) × η, so the bracket must be zero."],
      sense: "If the end were free, the leftover piece would demand something new: m v must be zero there. That would be a different path.",
    },
    // Newton's law goes step by step. What is different about the principle of least action?
    "1k936xq": {
      idea: "flat-score", level: 1, options: [null, { mistake: "two-laws" }, { mistake: "one-example-only" }],
      solution: ["Newton's law says: here's the force, so here's how the speed changes in the next moment.", "The principle says: here are both ends, so which path between them has the flat score?", "If you bend the path at a single moment, you get m a = −(slope of V) there. So the two always give the same motion.", "Any potential energy will do, so it isn't only about balls."],
      sense: "It's like \"never turn\" and \"take the shortest route\". Both make you walk a straight line.",
    },
    // A small block of ice slides without friction along a straight, level gutter.
    "5rhdeo": {
      idea: "symmetry-keeps", level: 2, options: [{ mistake: "momentum-in-one-piece" }, null, { mistake: "momentum-in-one-piece" }],
      solution: ["For each direction, ask whether V notices a small shift of the whole motion.", "The gutter is level and the same all along its length. A shift along it changes no energy, so the momentum along the gutter is conserved.", "If you shift the block across, it's higher or lower on the side. V notices, so this part isn't conserved. It reverses again and again.", "The gutter doesn't change with time, so a delay makes no difference. That means the energy is conserved."],
      sense: "Seen from above, the block weaves from side to side but moves along the gutter at a perfectly steady speed.",
    },
    // Two clocks start together and meet again 10 years later by the first, which just floats along.
    "7fwuqn": {
      idea: "own-time", level: 1,
      typed: [
        { value: 12.5, why: "You divided by the root. But the clock that travels must show less than the one that floats, not more.", mistake: "turned-over", work: ["10 / 0.8 = 12.5"] },
        { value: 6.4, why: "The root is missing. 1 − 0.36 is 0.64, and its root is 0.8.", mistake: "stopped-early", work: ["10 × 0.64 = 6.4"] },
        { value: 4, why: "You subtracted 0.6 itself from 1. It has to be squared first, and at the end you take the root.", mistake: "grows-evenly", work: ["10 × (1 − 0.6) = 4"] },
        { value: 10, why: "Time isn't the same for everybody. The clock that travels counts less, and at this speed a good deal less.", mistake: "one-time-for-all", work: ["10 years are 10 years"] },
      ],
      solution: ["In each bit of time the moving clock counts only the fraction √(1 − v²/c²).", "At 0.6 of the speed of light: 0.6² = 0.36, and 1 − 0.36 = 0.64.", "The root is 0.8. It's the same on the way out and on the way back, because the square doesn't care about the direction.", "10 × 0.8 = 8 years."],
      sense: "The clock that was left alone shows the most. That's the principle for a free particle: the longest own time.",
    },
    // A charge lies at rest beside a coil, and φ is zero.
    "1w8p4e": {
      idea: "charge-score", level: 2, options: [{ mistake: "at-rest-no-push" }, null, { mistake: "at-rest-no-push" }],
      solution: ["A push is what a small bend does to the score, not how large a piece is on the path.", "The bend gives the charge a small speed. So q v·A changes by q A × (rate of the bend).", "Move the rate over from the bend to A. That leaves −q × (rate of change of A) × (bend).", "A grows while the current is being switched on. So this isn't zero, and the charge gets pushed."],
      sense: "Once the current is steady, A stops changing and the push is over. That's why a transformer needs a current that keeps changing.",
    },
    // Why do we see the ball follow only one path?
    "1fkk0l4": {
      idea: "arrows-agree", level: 1, options: [{ mistake: "only-one-path" }, { mistake: "only-one-path" }, null],
      solution: ["Every path has an arrow of the same length. Its angle is S/ħ.", "For a ball S/ħ is enormous. Two paths that differ by a tiny bit have arrows in quite different directions, so their sum comes to nothing.", "It's different only around the path with the flat action. The neighbors there have nearly the same S, so their arrows agree and add up.", "So all the others cancel, and what's left looks like a single path."],
      sense: "For an electron S/ħ is much smaller, so the strip of paths that agree is wide, and you can see interference.",
    },
    // Two shells have radii of 2 cm and 3 cm.
    "1mqqmw7": {
      idea: "good-from-rough", level: 2,
      typed: [
        { value: 1.056, why: "That's how many times the truth it is. Only the part above 1 is too much, and you want it in percent.", mistake: "stopped-early", work: ["6.33 / 6 = 1.056"] },
        { value: 5.26, why: "You divided by the guess. \"Too high\" means compared with the truth, so divide by 6.", mistake: "turned-over", work: ["(6.333 − 6) / 6.333 = 0.0526"] },
        { value: 0.333, why: "That's the difference in centimeters. To get percent, compare it with the true 6.", mistake: "stopped-early", work: ["6.333 − 6 = 0.333"] },
        { value: 105.6, why: "That's the guess in percent of the truth. Only the part above 100 is too much.", mistake: "stopped-early", work: ["6.333 / 6 = 1.056, which is 105.6 percent"] },
      ],
      solution: ["Put a = 2 and b = 3 into the formula of the guess: (4 + 6 + 9) / (3 × 1) = 6.333 cm.", "The true value is 2 × 3 / 1 = 6 cm.", "The guess is 0.333 cm too high. Compared with the true 6, that's 0.333 / 6 = 0.0556, or 5.56 percent."],
      sense: "It's too high and not too low, as it must be, because the true field has the least energy.",
    },
    // You estimate a capacitance with two different guesses for the voltage and get 41 and 38 units.
    "3ydzqg": {
      idea: "good-from-rough", level: 2, options: [{ mistake: "errors-both-ways" }, null, { mistake: "errors-both-ways" }],
      solution: ["We got the capacitance from the energy of the guess.", "The true voltage has the least energy of all. So each wrong guess has too much energy and gives too large a value.", "So the truth can't be above 41, and it can't be above 38 either. The second statement tells you more.", "It's 38 or less, and the guess that gave 38 was the better one."],
      sense: "If you find a third guess that gives 37, you know even more. You close in on the truth from above.",
    },
    // For those who went deeper: again two groups of equal size, but now τ₂ is four times τ₁.
    cnf4ez: {
      idea: "good-from-rough", level: 3,
      typed: [
        { value: 156.25, why: "That's the heat of the guess in percent of the true heat. Only the part above 100 is too much.", mistake: "stopped-early", work: ["7.8125 / 5 = 1.5625"] },
        { value: 36, why: "You compared with the guess. \"Too high\" means compared with the truth, so divide by 5.", mistake: "turned-over", work: ["(7.8125 − 5) / 7.8125 = 0.36"] },
        { value: 2.8125, why: "That's the difference of the two heats. Compare it with the true one.", mistake: "stopped-early", work: ["7.8125 − 5 = 2.8125"] },
      ],
      solution: ["Only the ratio of the times matters. Take τ₁ = 1 and τ₂ = 4, and let the drifts add up to 5.", "The true sharing is in proportion to τ, 1 and 4. Its heat is 1²/1 + 4²/4 = 1 + 4 = 5.", "The guess is 2.5 and 2.5. Its heat is 6.25/1 + 6.25/4 = 6.25 + 1.5625 = 7.8125.", "7.8125 / 5 = 1.5625. The current is the same, so the resistance is off as much as the heat, 56.25 percent too high."],
      sense: "With τ₂ three times τ₁ it was 33 percent. The more the groups differ, the worse it is to treat them alike.",
    },
  },
};
