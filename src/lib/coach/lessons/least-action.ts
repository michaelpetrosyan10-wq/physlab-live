import { area, fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, round } from "../write";

const mistakes: Mistake[] = [
  {
    id: "grows-evenly", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, twice as much of the other. That holds for so many things, prices or steady walking, that it feels like the natural rule. In this lesson nearly everything goes with a square or a root.",
    why: [
      "Drop a stone from a bridge. After 1 second it has fallen 5 m, after 2 seconds not 10 m but 20 m. You can hear it in a well: twice the wait means four times the depth.",
      "With small things the square works the other way. A tenth of a bend costs a hundredth, because 0.1 × 0.1 is 0.01. If it grew evenly, no path could ever be the best one, for bending it the other way would always gain something.",
    ],
    fix: "Find the quantity in the formula and see whether it is squared or under a root. Then scale the number with it.",
    always: "Before you double anything, ask: with the square, or with the root?",
  },
  {
    id: "wrong-average", habit: "adding", name: "Took the wrong average",
    thinking: "An average stands for the whole, so it seems to be all you need. For a distance the average speed really is enough. So you worked with a plain middle value here as well.",
    why: [
      "Drive 8 km and choose: 4 km/h for both hours, or 2 and then 6. The average is 4 both times. But 4 × 4 twice is 32, while 2 × 2 and 6 × 6 are 40. As soon as something goes with the square, the uneven trip counts for more.",
      "The same with heights. A thrown ball is slow near the top, so it spends more time high up than low down. Its average height is two thirds of the top, not half.",
    ],
    fix: "First square, then average. And ask for how long each value lasts.",
    always: "Square first, average afterwards.",
  },
  {
    id: "minus-lost", habit: "direction", name: "Lost the minus in front of V",
    thinking: "Energy of motion and energy of height usually stand together as a sum, the one that stays the same. So a plus feels right. In the score there is a minus in front of the potential energy, and it decides everything.",
    why: [
      "Try what a plus would do. Then height would cost something, just as speed does. The cheapest trip would dip far below your hand and come up again. Nobody has ever thrown a ball that did this.",
      "The minus is also what makes things roll downhill. The push is minus the slope of V. Where V rises to the right, the push goes to the left. Without the minus, balls would roll up the hills.",
    ],
    fix: "Write \"motion minus potential\" in words before you put in any numbers.",
    always: "In the score: motion minus potential. Never plus.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you found is true and you need it. But it comes from the middle of the way. It feels like the answer because it took some work to get there.",
    why: [
      "The unit tells. Joules are an energy. The action is in joule-seconds, so the time still has to come in. A book on a shelf has the same energy after one second as after one hour, but not the same score.",
      "With percent it is the same. 1.17 is not yet \"how much too high\". It says that the guess is 1.17 times the truth, and that is 17 percent too high.",
    ],
    fix: "Say what your number is, with its unit. Then read the last sentence of the question again.",
    always: "Name your number and its unit before you call it the answer.",
  },
  {
    id: "whole-for-part", habit: "part", name: "Took the whole for one part",
    thinking: "What you used is true of the whole: of the whole trip, or of everything together. It stood there ready, so you took it as it was. But here only one part counts.",
    why: [
      "A ball that is in the air for 4 seconds goes up for 2 of them and comes down for the other 2. If it fell for all 4 seconds, it would have to start 80 m up, and it would have had no time to get there.",
      "Make a small list: part of the trip, how long it lasts, what it costs. The times in the list must add up to the time of the whole trip. If they come to more, one part got too much.",
    ],
    fix: "Cut the trip into parts and write beside each one how long it lasts.",
    always: "Give each part only its own share of the time.",
  },
  {
    id: "turned-over", habit: "sums", name: "Turned it upside down",
    thinking: "You had the right pieces and put them together the wrong way around: divided where you should multiply, or took the wrong one of the two. When a rule is only half remembered, both ways look equally good.",
    why: [
      "Ask which way it has to go. A clock that travels must show less than the one that stayed. A heavier particle needs a narrower strip. If your number goes the other way, the rule is turned over.",
      "For percent the question is: percent of what? \"Too high\" compares with the truth. So the truth stands below the line, not the guess.",
    ],
    fix: "Say in words whether the answer must be larger or smaller than the number you start with. Then calculate.",
    always: "First larger or smaller, then the sum.",
  },
  {
    id: "units-slip", habit: "units", name: "Lost a power of ten",
    thinking: "The way was right. Somewhere among powers of ten, millimeters and turns of an arrow the wrong unit slipped in, and with numbers like 10⁻³⁴ it does not show at once.",
    why: [
      "Keep one anchor in mind. An extra action of about 10⁻³⁴ joule-seconds turns an arrow by about 1 radian. So 10⁻³³ makes about 10 radians, and that is one turn and a half.",
      "A full turn is 6.28 radians. So the number of turns is always about six times smaller than the number of radians. If yours is larger, the two have changed places.",
    ],
    fix: "Write the powers of ten in a line of their own, and count them before you look at the other digits.",
    always: "Powers of ten first, digits second, and one turn is 6.28.",
  },
  {
    id: "one-example-only", habit: "limits", name: "Tied the rule to one example",
    thinking: "The lesson worked with one example, a ball in the air, and what you saw there stayed with you. So either you kept the rule for that example, or you carried something over from it that belongs only there.",
    why: [
      "Look at what the argument really used: some potential energy V that has a slope, and fixed ends. Whether V came from the Earth, a spring or an electric plate was never asked. We wrote V(x) and left it open.",
      "It is like the rule for the area of a rectangle. You learned it with a table top, and it works for a football field as well, because only length and width come into it.",
    ],
    fix: "Go through the steps and ask at each one: would this still hold with another force?",
    always: "Ask what the proof really used. The rule reaches as far as that.",
  },
  {
    id: "ends-forgotten", habit: "part", name: "Forgot what is held fixed",
    thinking: "All eyes are on the path in between, since that is what we change. That start and end stay in place looks like a side remark, or you took something as fixed that is really free.",
    why: [
      "Let the end go free and see what happens. A ball that may be anywhere after 2 seconds does best to fly up 20 m and to be up there when the time is over, for height is a gain. Nothing brings it back to your hand. The fixed end is half of the question.",
      "What is fixed is only this: here at this moment, there at that moment. The speed at the start is not on the list. It is part of the path, and the best path tells you what it has to be.",
    ],
    fix: "Write down before you begin: fixed are the start and the end, each with its place and its time. All the rest is free.",
    always: "Fixed: two places and two times. Everything else is free.",
  },
  {
    id: "two-laws", habit: "names", name: "Took two ways of saying it for two laws",
    thinking: "One rule speaks about each moment, and the other one about the whole trip. They sound so different that they seem to say different things, and then one of them would have to be more right than the other.",
    why: [
      "\"Never turn\" and \"take the shortest way\" sound different too. The first is an order for each step, the second a judgment on the whole walk. Follow either one across a field, and you leave the same footprints.",
      "In the lesson F = m a came out of the flat score, line by line, with nothing added. A law that comes out of another one cannot contradict it.",
    ],
    fix: "Ask what each of the two says about the same small piece of the path. If they agree there, they agree everywhere.",
    always: "Two sentences, one law: check them on the same small piece.",
  },
  {
    id: "momentum-in-one-piece", habit: "direction", name: "Took momentum as one piece",
    thinking: "You asked whether momentum is kept, as if there were one answer. Then a single push spoils all of it, or a single symmetry saves all of it. But momentum is an arrow, and every direction has its own answer.",
    why: [
      "Roll a marble along a rain gutter. Across the gutter it swings back and forth, so that part of its momentum turns around again and again. Along the gutter it just keeps going. One marble, two answers.",
      "The proof does the same. It shifts the whole motion in one direction and asks whether any energy notices. For another direction you have to ask again.",
    ],
    fix: "Take the directions one by one. Shift everything a little that way, and ask whether V changes.",
    always: "One question for each direction: does V notice a shift that way?",
  },
  {
    id: "one-time-for-all", habit: "everyday", name: "Gave everybody the same time",
    thinking: "Ten years are ten years. All the clocks you have ever seen ran alike, however you carried them about, so there seems to be one time for everybody, and a trip cannot change it.",
    why: [
      "It has been tried. In 1971 very good clocks flew around the world on ordinary airliners. When they came back, they no longer agreed with the clocks that had stayed at home. The difference was less than a millionth of a second, and as much as the theory says. (For these flights one has to count two more things: how high they flew, and that the Earth turns.)",
      "In daily life v/c is tiny, and its square is tinier still. That is why nobody notices. At 0.6 of the speed of light the root √(1 − 0.36) is 0.8, and then nobody could miss it.",
    ],
    fix: "For each traveler work out the own time: the time of the trip, times √(1 − v²/c²).",
    always: "Whose clock is it? Multiply the time by the root for the one that moves.",
  },
  {
    id: "at-rest-no-push", habit: "change", name: "At rest, so nothing can push",
    thinking: "The charge sits still. What you know about magnetism needs a speed, and the piece q v·A has a v in it too. So everything seems to be zero, and nothing is left that could push.",
    why: [
      "A transformer shows that it cannot be so. The electrons in its second coil sit still at first, nobody moves the wire, and yet they are driven around as soon as the current in the first coil changes.",
      "The score does not ask what a piece is on the path. It asks what changes when the path is bent. A bend gives the charge a small speed, and this speed meets A. If A changes meanwhile, something is left over: a push of −q × (rate of change of A).",
    ],
    fix: "Do not only put in the path as it is. Bend it a little and see which pieces of the score notice.",
    always: "Ask what a small bend does, not what the piece is right now.",
  },
  {
    id: "only-one-path", habit: "everyday", name: "Let only the visible path count",
    thinking: "You have watched balls all your life, and each one took one path. So the other paths seem to be only in our heads: never tried, or barred in some way.",
    why: [
      "With electrons it can be tested. Send them one at a time toward two slits, and they arrive in stripes. Close one slit, and the stripes are gone. So the way through the other slit counted, for each single electron.",
      "If the paths beside the best one were blocked for real, light and particles would not run straighter for it. Behind a tiny hole they spread out. It is the neighbors that keep the path sharp, by canceling.",
    ],
    fix: "Give every path an arrow of the same length. Then ask which arrows agree and which ones cancel.",
    always: "All paths count. Ask whose arrows agree.",
  },
  {
    id: "errors-both-ways", habit: "limits", name: "Thought that errors go both ways",
    thinking: "When several people measure a table, one gets a bit too much and another a bit too little. The truth lies in between, and the average is the best you can do. For measurements that is a good rule.",
    why: [
      "But these are not measurements. Each guess for the voltage has an energy, and the true voltage has the least energy of all. So no guess can come out below the truth. They all miss on the same side.",
      "Think of people who look for the bottom of a valley in the fog and call out their heights. The one who calls the lowest number is the closest. Nobody would take the average.",
    ],
    fix: "Ask first whether an error can go both ways. If the truth is a minimum, the lowest guess is the best, and the truth is lower still.",
    always: "At a minimum all errors go up. Take the lowest.",
  },
  {
    id: "name-for-law", habit: "cause", name: "Went by the name",
    thinking: "It is called the principle of least action. That sounds as if something had to be going on, as if nature wanted to save something, and as if the smallest number always won. A name is easy to remember, so it is easy to argue from it.",
    why: [
      "The name is older than the exact law. What the proof needs is only that the score is flat: a small bend changes it by nothing in proportion. Over a short time flat also means least. For a weight on a spring, a trip longer than half of one full back and forth already breaks the \"least\", and F = m a holds all the same.",
      "And \"action\" is only the word for a sum. A stone that lies still on a roof has one too, and it is not zero: minus its energy of height, times the time.",
    ],
    fix: "Go back to the definition: motion minus potential, added up over the time. And the condition: flat for small bends.",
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
    spot: "A path is described by its speeds, heights and times, and its action is asked, or how much more it costs than another path.",
    teach: [
      "Think of a taxi with a strange meter. It runs up while you move, and the faster you go, the more so: twice as fast costs four times as much each second. And it runs down while you are high up. At the end of the ride you read the meter. That is the action S.",
      "So you need three things for each part of the trip: the energy of motion, the energy of height, and how long this part lasts. Motion minus height, times the time. Then add the parts.",
      "Take a 1 kg ball and let g be 10. Going up at a steady 4 m/s for 1 second costs 8 joules of motion. The average height on the way is 2 m, which is 20 joules. So this part adds (8 − 20) × 1 = −12 joule-seconds. Now hold the ball for 3 seconds at the top, 4 m up. No motion, 40 joules of height: (0 − 40) × 3 = −120.",
      "A score below zero is nothing strange. It only says that height won. And if you count heights from another floor, all scores shift by the same amount, so the winner stays the winner.",
    ],
    see: {
      demo: { plot: "action", params: { t: 2 } },
      guess: "Each point on the curve is a smooth throw of a 1 kg ball that lasts 2 seconds. A throw that rises 0 m scores 0. What will a throw that rises 9.8 m score: much less than 0, since it is so high up? Guess, then look.",
      saw: "It comes back to 0. The height counts twice as much as for the best throw, but the speed is twice as large too, and that counts four times. In between lies the lowest point, −32 joule-seconds at 4.9 m. At 3 m the score is only about −27, and at 7 m about −26.",
    },
    plan: [
      "Cut the trip into parts in which the speed is steady, or for which you know the averages.",
      "For each part: the energy of motion, ½ m v². Square the speed before you average.",
      "For each part: the energy of height, m g × average height.",
      "Motion minus height, times how long this part lasts.",
      "Add up the parts. The unit is the joule-second.",
    ],
    say: {
      ask: "Why does a trip at a steady speed have a lower score than one that first dawdles and then hurries, if both cover the same distance in the same time?",
      points: ["Both have the same average speed", "The energy of motion goes with the square of the speed", "Hurrying costs more than dawdling saves", "So the uneven trip has the larger sum"],
      model: "The distance and the time are the same, so the average speed is the same. But the score counts the square of the speed. If I go 1 meter per second slower for a while, I must go 1 faster later, and the faster part costs more than the slower part saves: 3 and 5 give 9 plus 25, which is 34, while 4 and 4 give only 32. So the even trip is the cheapest.",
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
            right: { value: S, why: `The speed is ${v * T} / ${T} = ${v} m/s, so the energy of motion is ½ × ${num(m)} × ${v}² = ${num(E)} J. Times ${T} s that is ${num(S)} J·s.` },
            wrong: [
              { value: E, why: "That is the energy of motion, in joules. The score is this energy, added up over the whole time.", mistake: "stopped-early", work: [`½ × ${num(m)} × ${v}² = ${num(E)} J`] },
              { value: 0.5 * m * v * T, why: "The speed has to be squared. Twice as fast costs four times as much.", mistake: "grows-evenly", work: [`½ × ${num(m)} × ${v} × ${T} = ${num(0.5 * m * v * T)}`] },
              { value: E / T, why: "You divided by the time. The meter runs all the while, so a longer trip adds up to more.", mistake: "turned-over", work: [`${num(E)} / ${T} = ${num(E / T)}`] },
            ],
            typed: { unit: "J·s", hint: "First the speed, then ½ m v². There is no height here. What is still missing?" },
            solution: [`The speed is ${v * T} / ${T} = ${v} m/s.`, `The energy of motion is ½ × ${num(m)} × ${v}² = ${num(E)} J, and the energy of height is 0 on the ice.`, `The difference stays the same for ${T} seconds, so S = ${num(E)} × ${T} = ${num(S)} J·s.`],
            sense: "Any other way to cover this distance in the same time has a larger score.",
            proof: () => actionOf(m, (t) => v * t, T, 0),
          };
        }
        if (kind === 1) {
          const [thing, m, place, hs] = r.pick([["book", 1.5, "on a shelf", [1, 1.5, 2]], ["flowerpot", 4, "on a windowsill", [2, 3, 5, 8]], ["cat", 5, "asleep on a wall", [1.5, 2]], ["stone", 0.5, "on a roof", [4, 6, 8, 10]], ["lamp", 2, "hanging from the ceiling", [2, 2.5, 3]]] as const);
          const h = r.pick(hs), T = r.pick([2, 3, 4, 5, 10, 20, 30]), V = m * G * h, S = -V * T, lies = thing === "cat" ? "is" : thing === "lamp" ? "is" : "lies";
          return {
            question: `${capital(an(m))} kg ${thing} ${lies} ${place}, ${num(h)} m above the ground, and does not move for ${T} seconds. What is its action for this time, with g = 10 and heights counted from the ground?`,
            right: { value: S, why: `No motion, so 0 J there. The energy of height is ${num(m)} × 10 × ${num(h)} = ${num(V)} J and counts as minus. Times ${T} s: ${num(S)}.` },
            wrong: [
              { value: -S, why: "The size is right. But the energy of height stands in the score with a minus in front.", mistake: "minus-lost", work: [`${num(V)} × ${T} = ${num(-S)}`] },
              { value: 0, why: "Action is only the name of a sum. No motion makes the first piece zero, but the energy of height is there all the time.", mistake: "name-for-law", work: ["Nothing moves, so there is no action"] },
              { value: -V, why: `That is the difference of the energies, in joules. It has to be added up over ${T} seconds.`, mistake: "stopped-early", work: [`0 − ${num(V)} = ${num(-V)}`] },
            ],
            typed: { unit: "J·s", hint: "Motion minus height, times the time. What is the energy of motion here? And mind the sign." },
            solution: [`It does not move, so the energy of motion is 0.`, `The energy of height is m g h = ${num(m)} × 10 × ${num(h)} = ${num(V)} J.`, `Motion minus height is 0 − ${num(V)} = ${num(-V)} J, for ${T} seconds: S = ${num(-V)} × ${T} = ${num(S)} J·s.`],
            sense: "A score below zero only says that height counts for more here than motion.",
            proof: () => actionOf(m, () => h, T),
          };
        }
        // A thrown ball always has twice as much height as motion on average. Whatever flies with its own power is free to have any two numbers.
        const [story, thrown] = r.pick([["A ball is thrown up and caught again", true], ["A drone flies a loop above its starting point", false], ["A model plane flies one round over a meadow", false], ["A pigeon flies over a hedge and lands behind it", false], ["A toy helicopter rises from the lawn and comes down again", false]] as const);
        const K = r.pick([6, 8, 10, 12, 15, 20, 25, 30, 40]), V = thrown ? 2 * K : r.pick([5, 8, 10, 12, 16, 18, 20, 24, 30, 35, 50]), T = thrown ? r.pick([2, 3, 4]) : r.pick([2, 3, 4, 5, 6]), S = (K - V) * T;
        if (K === V) return null;
        return {
          question: `${story} in ${T} seconds. On average it has ${K} J of energy of motion and ${V} J of energy of height. What is its action?`,
          right: { text: `${num(S)} J·s`, value: S, why: `Motion minus height is ${K} − ${V} = ${num(K - V)} J on average, for ${T} seconds.` },
          wrong: [
            { text: `${num((K + V) * T)} J·s`, value: (K + V) * T, why: "You added the two energies. That sum is the total energy. In the score the second one is taken away.", mistake: "minus-lost", work: [`(${K} + ${V}) × ${T} = ${num((K + V) * T)}`] },
            { text: `${num(-S)} J·s`, value: -S, why: "You took motion away from height. It goes the other way around: motion minus height.", mistake: "minus-lost", work: [`(${V} − ${K}) × ${T} = ${num(-S)}`] },
            { text: `${num(K - V)} J·s`, value: K - V, why: `That is the average difference in joules. It lasts for ${T} seconds.`, mistake: "stopped-early", work: [`${K} − ${V} = ${num(K - V)}`] },
          ],
          solution: ["The score is the energy of motion minus the energy of height, added up over the time.", `On average the difference is ${K} − ${V} = ${num(K - V)} J.`, `An average times the whole time gives the sum: ${num(K - V)} × ${T} = ${num(S)} J·s.`],
          sense: thrown ? "For a real throw height always counts for twice as much as motion on average. So its score is below zero." : S < 0 ? "Below zero, because height counts for more than motion here." : "Above zero, because motion counts for more than height here.",
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += K * (T / 1000) - V * (T / 1000); return sum; },
        };
      }
      if (level === 2) {
        if (r.chance(0.55)) {
          const [thing, m] = r.pick([["puck", 1], ["puck", 2], ["block of ice", 4], ["curling stone", 20], ["steel ball", 0.5], ["wooden block", 3]] as const), a = r.int(0, 6), b = r.not(1, 9, [a]), t = r.pick([1, 2, 3, 4, 5]), d = (a + b) * t, one = 0.5 * m * a * a, two = 0.5 * m * b * b, S = (one + two) * t, steady = 0.5 * m * ((a + b) / 2) ** 2 * 2 * t;
          if (Math.abs(a - b) < 0.27 * (a + b)) return null;
          return {
            question: `${capital(an(m))} kg ${thing} must get ${num(d)} m across level ice in ${2 * t} seconds. ${a === 0 ? `It waits for the first ${t === 1 ? "second" : `${t} seconds`}` : `For the first ${t === 1 ? "second" : `${t} seconds`} it goes ${a} m/s`}, and for the last ${t === 1 ? "second" : `${t} seconds`} it goes ${b} m/s. What is its action?`,
            right: { value: S, why: `The two halves cost ½ × ${num(m)} × ${a}² = ${num(one)} J and ½ × ${num(m)} × ${b}² = ${num(two)} J, each for ${t} s: (${num(one)} + ${num(two)}) × ${t} = ${num(S)}.` },
            wrong: [
              { value: steady, why: `You used the average speed of ${num((a + b) / 2)} m/s. That is the score of an even trip. The square makes the uneven one cost more.`, mistake: "wrong-average", work: [`½ × ${num(m)} × ${num((a + b) / 2)}² × ${2 * t} = ${num(steady)}`] },
              { value: 2 * S, why: `You let each speed last for all ${2 * t} seconds. Each lasts only for its own ${t}.`, mistake: "whole-for-part", work: [`(${num(one)} + ${num(two)}) × ${2 * t} = ${num(2 * S)}`] },
              { value: one + two, why: `Those are the two energies in joules. Each of them has to be multiplied by its own time, ${many(t, "second")}.`, mistake: "stopped-early", work: [`${num(one)} + ${num(two)} = ${num(one + two)}`] },
            ],
            typed: { unit: "J·s", hint: "Take the two halves one by one: ½ m v² times the time of that half. Then add." },
            solution: [`First half: ½ × ${num(m)} × ${a}² = ${num(one)} J, for ${t} s. That adds ${num(one * t)}.`, `Second half: ½ × ${num(m)} × ${b}² = ${num(two)} J, for ${t} s. That adds ${num(two * t)}.`, `Together S = ${num(one * t)} + ${num(two * t)} = ${num(S)} J·s.`],
            sense: `At a steady ${num((a + b) / 2)} m/s the same trip would score ${num(steady)}. The uneven trip costs more, as it must.`,
            proof: () => actionOf(m, (s) => (s < t ? a * s : a * t + b * (s - t)), 2 * t, 0, 2000),
          };
        }
        const m = r.pick([0.2, 0.5, 1, 2]), H = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), half = r.pick([0.5, 1, 1.5, 2]), v = H / half, K = 0.5 * m * v * v, V = (m * G * H) / 2, S = (K - V) * 2 * half;
        if (Math.abs(S) < 0.4 || v > 12) return null;
        return {
          question: `Give a score to a path that no real ball would take: ${an(m)} kg ball goes straight up ${H} m at a steady speed in ${many(half, "second")}, turns in an instant and comes down just as fast. What is its action, with g = 10 and heights counted from the hand?`,
          right: { text: `${num(S)} J·s`, value: S, why: `Its speed is ${num(v, 4)} m/s, which is ${num(K, 4)} J. Its average height is ${num(H / 2)} m, which is ${num(V, 4)} J. (${num(K, 4)} − ${num(V, 4)}) × ${num(2 * half)} = ${num(S)}.` },
          wrong: [
            ...(r.chance(0.45) ? [{ text: `${num((K - 2 * V) * 2 * half)} J·s`, value: (K - 2 * V) * 2 * half, why: `You let it be ${H} m up all the time. It is there only for an instant. On average it is half as high.`, mistake: "whole-for-part", work: [`(${num(K, 4)} − ${num(2 * V)}) × ${num(2 * half)} = ${num((K - 2 * V) * 2 * half)}`] }] : []),
            { text: `${num((K + V) * 2 * half)} J·s`, value: (K + V) * 2 * half, why: "You added the two energies. In the score the energy of height is taken away.", mistake: "minus-lost", work: [`(${num(K, 4)} + ${num(V, 4)}) × ${num(2 * half)} = ${num((K + V) * 2 * half)}`] },
            { text: `${num(K - V)} J·s`, value: K - V, why: `That is the average difference in joules. It still has to be added up over ${many(2 * half, "second")}.`, mistake: "stopped-early", work: [`${num(K, 4)} − ${num(V, 4)} = ${num(K - V)}`] },
            { text: `${num(-S)} J·s`, value: -S, why: "You took motion away from height. The score is motion minus height.", mistake: "minus-lost", work: [`(${num(V, 4)} − ${num(K, 4)}) × ${num(2 * half)} = ${num(-S)}`] },
          ],
          solution: [`The speed is ${H} / ${num(half)} = ${num(v, 4)} m/s, up and down. The square does not care which: ½ × ${num(m)} × ${num(v, 4)}² = ${num(K, 4)} J all the time.`, `The height climbs evenly from 0 to ${H} m and falls evenly back. On average it is ${num(H / 2)} m, which makes ${num(m)} × 10 × ${num(H / 2)} = ${num(V, 4)} J.`, `The whole trip lasts ${many(2 * half, "second")}: S = (${num(K, 4)} − ${num(V, 4)}) × ${num(2 * half)} = ${num(S)} J·s.`],
          sense: `A ball that stays in the hand scores 0. ${S < 0 ? "This path does better than that." : "This path does worse than that: it pays too much for its speed."}`,
          proof: () => actionOf(m, (t) => (t < half ? v * t : 2 * H - v * t), 2 * half),
        };
      }
      if (r.chance(0.5)) {
        const m = r.pick([0.2, 0.5, 1, 2, 3]), H = r.pick([1, 2, 3, 4, 6, 8, 9, 10, 12, 15]), T = r.pick([1, 2, 3, 4]), top = (4 * H) / T, K = (m * top * top) / 6, V = (2 / 3) * m * G * H, S = (K - V) * T, best = (G * T * T) / 8;
        if (top > 26 || Math.abs(S) < 0.5 || Math.abs(H - best) < 0.01) return null;
        return {
          question: `Somebody proposes a smooth arch for ${an(m)} kg ball: up ${H} m and back into the hand, ${T === 1 ? "in 1 second" : `in ${T} seconds`}. In such an arch the speed goes evenly from ${num(top, 4)} m/s down to 0 and up to ${num(top, 4)} again. So the square of the speed is on average a third of ${num(top, 4)}², and the average height is two thirds of the top. What is its action, with g = 10?`,
          right: { text: `${num(S)} J·s`, value: S, why: `Motion: ½ × ${num(m)} × ${num(top, 4)}² / 3 = ${num(K, 4)} J. Height: ${num(m)} × 10 × ${num((2 * H) / 3, 4)} = ${num(V, 4)} J. The difference times ${T} s is ${num(S)}.` },
          wrong: [
            ...(r.chance(0.5) ? [{ text: `${num((3 * K / 4 - V) * T)} J·s`, value: (3 * K / 4 - V) * T, why: `You squared the average speed of ${num(top / 2)} m/s. But the average of the squares is larger than the square of the average.`, mistake: "wrong-average", work: [`½ × ${num(m)} × ${num(top / 2)}² = ${num((3 * K) / 4, 4)} J`, `(${num((3 * K) / 4, 4)} − ${num(V, 4)}) × ${T} = ${num((3 * K / 4 - V) * T)}`] }] : []),
            { text: `${num((K - (3 * V) / 4) * T)} J·s`, value: (K - (3 * V) / 4) * T, why: "You took half of the top as the average height. The ball is slow up there and stays longer, so the average is two thirds.", mistake: "wrong-average", work: [`${num(m)} × 10 × ${num(H / 2)} = ${num((3 * V) / 4, 4)} J`, `(${num(K, 4)} − ${num((3 * V) / 4, 4)}) × ${T} = ${num((K - (3 * V) / 4) * T)}`] },
            { text: `${num((K + V) * T)} J·s`, value: (K + V) * T, why: "You added the two energies. In the score the energy of height is taken away.", mistake: "minus-lost", work: [`(${num(K, 4)} + ${num(V, 4)}) × ${T} = ${num((K + V) * T)}`] },
            { text: `${num(K - V)} J·s`, value: K - V, why: `That is the average difference in joules. It lasts for ${many(T, "second")}.`, mistake: "stopped-early", work: [`${num(K, 4)} − ${num(V, 4)} = ${num(K - V)}`] },
          ],
          solution: [`Average energy of motion: the square of the speed is on average ${num(top, 4)}² / 3 = ${num((top * top) / 3, 4)}, so ½ × ${num(m)} × ${num((top * top) / 3, 4)} = ${num(K, 4)} J.`, `Average energy of height: two thirds of ${H} m are ${num((2 * H) / 3, 4)} m, so ${num(m)} × 10 × ${num((2 * H) / 3, 4)} = ${num(V, 4)} J.`, `Motion minus height: ${num(K, 4)} − ${num(V, 4)} = ${num(K - V)} J on average.`, `Times ${T} s: S = ${num(S)} J·s.`],
          sense: `Is it the real throw? No. In ${many(T, "second")} a real ball rises ${num(best)} m, and that arch scores ${num((-m * G * G * T ** 3) / 24)}, lower than this one.`,
          proof: () => actionOf(m, (t) => (4 * H * t * (T - t)) / (T * T), T),
        };
      }
      const m = r.pick([1, 2, 5, 10, 50, 60, 80]), v = r.pick([1, 2, 3]), up = r.pick([2, 3, 4, 5]), wait = r.pick([2, 3, 4, 5, 10]), h = v * up, K = 0.5 * m * v * v, S = 2 * K * up - m * G * h * (up + wait), alone = -m * G * h * wait;
      const [thing, ride] = m >= 50 ? ["person", "takes an elevator"] : ["box", "goes up on a hoist"];
      return {
        question: `${capital(an(m))} kg ${thing} ${ride}: ${h} m up at a steady ${v} m/s, a stop of ${wait} seconds at the top, and ${h} m down again at ${v} m/s. What is the action of the whole trip, with g = 10 and heights counted from the bottom?`,
        right: { value: S, why: `Two rides of ${up} s, each with ${num(K)} J of motion and ${num((m * G * h) / 2)} J of height on average, and ${wait} s at the top with ${num(m * G * h)} J.` },
        wrong: [
          { value: 2 * K * up - m * G * h * (2 * up + wait), why: `You counted ${h} m for the rides as well. On the way the average height is only half of that.`, mistake: "whole-for-part", work: [`Height: ${num(m * G * h)} × ${2 * up + wait} = ${num(m * G * h * (2 * up + wait))}`, `${num(2 * K * up)} − ${num(m * G * h * (2 * up + wait))} = ${num(2 * K * up - m * G * h * (2 * up + wait))}`] },
          { value: alone, why: "That is the stop at the top alone. The two rides count too, with their motion and with their height.", mistake: "stopped-early", work: [`−${num(m * G * h)} × ${wait} = ${num(alone)}`] },
          { value: 2 * K * up + m * G * h * (up + wait), why: "The energy of height has to be taken away, not added.", mistake: "minus-lost", work: [`${num(2 * K * up)} + ${num(m * G * h * (up + wait))} = ${num(2 * K * up + m * G * h * (up + wait))}`] },
          { value: -m * G * h * (up + wait), why: "The energy of motion on the two rides was left out.", mistake: "stopped-early", work: [`−${num(m * G * h)} × ${up + wait} = ${num(-m * G * h * (up + wait))}`] },
        ],
        typed: { unit: "J·s", hint: "Three parts: the ride up, the stop, the ride down. On a ride the average height is half of the top. And mind the sign." },
        solution: [`Cut the trip into three parts. Each ride takes ${h} / ${v} = ${up} s, and the stop takes ${wait} s.`, `On a ride: motion ½ × ${m} × ${v}² = ${num(K)} J, height ${m} × 10 × ${num(h / 2)} = ${num((m * G * h) / 2)} J on average. That adds (${num(K)} − ${num((m * G * h) / 2)}) × ${up} = ${num((K - (m * G * h) / 2) * up)}.`, `The ride down adds just as much, because the square of the speed does not care about the direction.`, `At the top: (0 − ${num(m * G * h)}) × ${wait} = ${num(alone)}.`, `Together: 2 × ${below0((K - (m * G * h) / 2) * up)} − ${num(-alone)} = ${num(S, 4)} J·s.`],
        sense: "Height wins by far. At such a gentle speed the energy of motion is small beside that of a few meters of height.",
        proof: () => actionOf(m, (t) => (t < up ? v * t : t < up + wait ? h : h - v * (t - up - wait)), 2 * up + wait, G, 6000),
      };
    },
  },
  {
    id: "best-path", name: "The path that wins",
    spot: "Two ends and a time are given, and you are asked for the path with the least action: how high, how fast, or how much worse another path is.",
    teach: [
      "Imagine a game. Your ball must be back in your hand after 2 seconds, and you pay for speed and get paid for height. Go up a little, and the pay grows quickly while the cost is still small. Go up more, and the cost catches up, because it grows with the square. Somewhere in between is the best deal.",
      "The proof in the lesson says that the best deal is just what F = m a gives. So you never have to try out paths. For half of the time the ball falls from its highest point: with T seconds in the air it falls for T/2, and that is ½ g (T/2)², or g T²/8.",
      "With g = 10: 2 seconds make 5 m, 4 seconds make 20 m, 1 second makes 1.25 m. The mass never comes in, because it stands in front of both energies.",
      "And if the end is higher than the start? Then draw the straight line from start to end and put the same arch on top of it. The straight line is the best path without gravity, and the arch is what gravity adds.",
    ],
    see: {
      demo: { plot: "action", params: { t: 2 } },
      guess: "For 2 seconds the lowest point lies at 4.9 m. Set the time to 3 seconds. Will the lowest point move to one and a half times that height, about 7 m? Then try 1 second.",
      saw: "It moves to about 11 m, more than twice as high, because the height goes with the square of the time: 1.5 × 1.5 is 2.25. For 1 second it is only 1.2 m. The curve is steeper then as well, since a short trip has no time to spare.",
    },
    plan: [
      "Write down what is fixed: both places and both times.",
      "With no force: a straight line at a steady speed, distance divided by time.",
      "With gravity, back at the same height: it falls for half of the time, so the top is at ½ g (T/2)² = g T²/8.",
      "With ends at different heights: the straight line, and the arch of g T²/8 on top of it.",
      "For a path near the best one: the extra action goes with the square of how far off it is.",
    ],
    say: {
      ask: "If all paths are allowed, why does the ball not fly up a hundred meters and collect a lot of height?",
      points: ["Height counts as minus in the score, so it is a gain", "But it has to be up and back in the given time, so it would have to be very fast", "The cost of speed grows with the square, the gain only evenly", "So beyond a certain height the cost wins"],
      model: "Height does lower the score. But the ball has to be back in my hand on time. To get up a hundred meters and down again in 2 seconds it would need an enormous speed, and speed costs with its square. Twice the height brings twice the gain but four times the cost. So going higher pays only up to a certain point, and for 2 seconds that is 5 meters.",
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
            { value: 4 * H, why: `You let it fall for the whole ${many(T, "second")}. It goes up for half of the time and comes down for the other half.`, mistake: "whole-for-part", work: [`½ × ${num(g)} × ${num(T)}² = ${num(4 * H)} m`] },
            { value: 2 * H, why: "The ½ was forgotten. A falling thing starts from rest, so it covers only half of what its last speed would give.", mistake: "stopped-early", work: [`${num(g)} × ${num(T / 2)}² = ${num(2 * H)} m`] },
            { value: (g * T) / 4, why: "The time has to be squared. In twice the time a thing falls four times as far.", mistake: "grows-evenly", work: [`½ × ${num(g)} × ${num(T / 2)} = ${num((g * T) / 4)}`] },
          ],
          typed: { unit: "m", hint: "The winner is the path that F = m a gives. For how long does it fall from its highest point?" },
          solution: ["The path with the least action is the one that F = m a gives.", `Up and down take equally long, so it falls from the top for ${num(T)} / 2 = ${num(T / 2)} s.`, `In that time it falls ½ g t² = ½ × ${num(g)} × ${num(T / 2)}² = ${num(H)} m. So that is how high it was.`],
          sense: g === 10 ? "The mass does not come in. A cherry and a cannonball would rise equally high in this time." : "With the weak pull there, height brings less and a slow trip is enough. The same time makes a much lower arch than on the Earth.",
          proof: proof((h) => h),
        };
        if (kind === 1) return {
          question: `${capital(an(ball))} is thrown straight up${place || ","} rises ${num(H)} m and is caught at the same height. For which time in the air is this the path with the least action${say}?`,
          right: { value: T, why: `From the top it falls ${num(H)} m, which takes √(2 × ${num(H)} / ${num(g)}) = ${num(T / 2)} s. Up takes as long as down: ${num(T)} s.` },
          wrong: [
            { value: T / 2, why: "That is the way down alone. The way up takes just as long.", mistake: "stopped-early", work: [`√(2 × ${num(H)} / ${num(g)}) = ${num(T / 2)} s`] },
            { value: (T * T) / 2, why: "The root is missing. That is the square of the time of the fall, doubled.", mistake: "grows-evenly", work: [`2 × ${num(H)} / ${num(g)} = ${num((T * T) / 4)}`, `2 × ${num((T * T) / 4)} = ${num((T * T) / 2)}`] },
            { value: T / Math.SQRT2, why: "The 2 in 2 H/g was forgotten. A falling thing covers ½ g t², not g t².", mistake: "stopped-early", work: [`√(${num(H)} / ${num(g)}) = ${num(T / (2 * Math.SQRT2))} s`, `Twice that: ${num(T / Math.SQRT2)} s`] },
          ],
          typed: { unit: "s", hint: "How long does it take to fall from the top? And how long is the whole trip?" },
          solution: ["The winner is the path that F = m a gives.", `Falling ${num(H)} m takes √(2 H/g) = √(2 × ${num(H)} / ${num(g)}) = ${num(T / 2)} s.`, `Going up takes just as long, so the whole trip lasts ${num(T)} s.`],
          sense: "Allow more time, and the winner is a higher arch. Allow less, and it is a lower one.",
          proof: () => solve((q) => lowest((h) => actionOf(1, arch(h, q), q, g, 200), 0, 100) - H, 0.05, 20),
        };
        const d = r.pick([6, 9, 12, 15, 18, 20, 24, 30, 36, 40]), t = r.pick([2, 3, 4, 5, 6, 8, 10]), v = d / t, thing = r.pick(["puck on smooth ice", "space probe with its engine off", "sled on smooth level ice", "stone sliding over a frozen lake"]);
        return {
          question: `A ${thing} is at one place now and has to be ${d} m farther on in ${t} seconds. No force acts along its way. Among all the trips that do this, how fast does the one with the least action go halfway there?`,
          right: { value: v, why: `Without a force the best trip is a straight line at a steady speed: ${d} / ${t} = ${num(v)} m/s, all the way.` },
          wrong: [
            { value: 2 * v, why: "That would fit a start from rest that gets faster and faster. But the speed at the start is free, and speeding up only costs more.", mistake: "ends-forgotten", work: [`2 × ${d} / ${t} = ${num(2 * v)} m/s`] },
            { value: d * t, why: "You multiplied. For a longer time it can go more slowly, not faster.", mistake: "turned-over", work: [`${d} × ${t} = ${d * t}`] },
            { value: 0, why: "Standing still halfway saves energy for a moment. But then it has to hurry, and hurrying costs more than resting saves.", mistake: "name-for-law", work: ["Least action, so no motion: 0"] },
          ],
          typed: { unit: "m/s", hint: "With no force the score is only the energy of motion. Is it better to go evenly, or first slowly and then fast?" },
          solution: ["With no force only the energy of motion counts, ½ m v², added up over the time.", "The square makes hurrying cost more than dawdling saves. So the speed must never change.", `A steady speed that covers ${d} m in ${t} s is ${d} / ${t} = ${num(v)} m/s, halfway as everywhere else.`],
          sense: "That is Newton's first law. The mass does not matter.",
          // Another way: let it reach the middle of the way at any time, and look for the cheapest.
          proof: () => { const half = lowest((q) => (0.5 * (d / 2) ** 2) / q + (0.5 * (d / 2) ** 2) / (t - q), 0.01 * t, 0.99 * t); return d / 2 / half; },
        };
      }
      if (level === 2) {
        if (r.chance(0.5)) {
          const T = r.pick([1, 1.5, 2, 3, 4, 5, 6]), k = r.pick([2, 3, 0.5, 1.5, 4]), H = r.pick([0.8, 1, 1.2, 1.6, 2, 2.4, 3.2, 4, 5, 6]), pull = (8 * H) / (T * T), where = pull < 2 ? r.pick(["On an unknown moon", "On a small moon of another planet"]) : r.pick(["On another planet", "In a rocket that speeds up evenly, so that things in it fall as on a planet,"]), back = r.chance(0.35);
          // No moon pulls harder than 2 and hardly any planet harder than 25.
          if (pull > 25) return null;
          if (back) return {
            question: `${where} the path with the least action rises ${num(H)} m when the ball has to be back in the hand after ${many(T, "second")}. How long must the trip last so that the best path rises ${num(H * k * k)} m?`,
            right: { value: T * k, why: `The height goes with the square of the time. It is ${fold(k * k)} as large, so the time is √${num(k * k)} = ${num(k)} times as long: ${num(T * k)} s.` },
            wrong: [
              { value: T * k * k, why: "You let the time grow as much as the height. The height goes with the square of the time, so the time changes less.", mistake: "grows-evenly", work: [`${num(T)} × ${num(k * k)} = ${num(T * k * k)} s`] },
              { value: T / k, why: k > 1 ? "A higher arch needs more time, not less." : "A lower arch needs less time, not more.", mistake: "turned-over", work: [`${num(T)} / ${num(k)} = ${num(T / k)} s`] },
              { value: T * k ** 4, why: "You squared where a root is needed. The time is under the square already.", mistake: "grows-evenly", work: [`${num(T)} × ${num(k * k)}² = ${num(T * k ** 4)} s`] },
            ],
            typed: { unit: "s", hint: "You do not know g, but you do not need it. How does the height of the best arch go with the time?" },
            solution: ["The best path rises g T²/8. So the height goes with the square of the time, whatever g is there.", `The height is to be ${num(H * k * k)} / ${num(H)} = ${num(k * k)} times what it was.`, `So the time must be √${num(k * k)} = ${num(k)} times what it was: ${num(T)} × ${num(k)} = ${num(T * k)} s.`],
            sense: "Nobody had to know how strong gravity is there. The one throw has told us.",
            proof: () => { const gg = (8 * H) / T ** 2; return solve((q) => lowest((h) => actionOf(1, arch(h, q), q, gg, 200), 0, 400) - H * k * k, 0.05, 40); },
          };
          return {
            question: `${where} the path with the least action rises ${num(H)} m when the ball has to be back in the hand after ${many(T, "second")}. How high does it rise when the ball may take ${many(T * k, "second")}?`,
            right: { value: H * k * k, why: `The time is ${fold(k)} as long, and the height goes with its square: ${num(H)} × ${num(k * k)} = ${num(H * k * k)} m.` },
            wrong: [
              { value: H * k, why: "You let the height grow evenly with the time. It goes with the square, as every fall does.", mistake: "grows-evenly", work: [`${num(H)} × ${num(k)} = ${num(H * k)} m`] },
              { value: H, why: "The time is one of the things that are fixed for the contest. With another time another path wins.", mistake: "ends-forgotten", work: [`The best path is the best path: ${num(H)} m`] },
              { value: H / (k * k), why: k > 1 ? "More time makes a higher arch, not a lower one." : "Less time makes a lower arch, not a higher one.", mistake: "turned-over", work: [`${num(H)} / ${num(k * k)} = ${num(H / (k * k))} m`] },
            ],
            typed: { unit: "m", hint: "You do not know g, but you do not need it. For half of the time the ball falls. How does that depth go with the time?" },
            solution: ["The best path is the real one. From its top the ball falls for half of the time, so it rises g T²/8.", "Whatever g is, the height goes with the square of the time.", `The time is ${fold(k)} as long, so the height is ${fold(k * k)} as large: ${num(H)} × ${num(k)}² = ${num(H * k * k)} m.`],
            sense: k > 1 ? "With more time the ball can go high up and still does not have to hurry too much." : "With little time there is no way to get high up and back without hurrying terribly.",
            proof: () => { const gg = (8 * H) / T ** 2; return lowest((h) => actionOf(1, arch(h, T * k), T * k, gg, 300), 0, 400); },
          };
        }
        const T = r.pick([1, 2, 3, 4]), m = r.pick([0.5, 1, 2, 3]), best = (10 * T * T) / 8, off = r.pick([0.5, 1, 2]), k = r.pick([2, 3, 4, 0.5]), cost = ((8 * m) / (3 * T)) * off * off, high = r.chance(0.5), high2 = r.chance(0.5);
        // An arch that is too low must still go up.
        if (off * Math.max(1, k) >= best * 0.98) return null;
        return {
          question: `${capital(an(m))} kg ball is caught ${many(T, "second")} after the throw. The best path rises ${num(best)} m. A smooth arch that is ${num(off)} m too ${high ? "high" : "low"} has ${num(cost)} J·s more action. How much more than the best path has an arch that is ${num(off * k)} m too ${high2 ? "high" : "low"}?`,
          right: { value: cost * k * k, why: `Near the best path the extra action goes with the square of the error. The error is ${fold(k)} as large, so the extra is ${fold(k * k)} as large.` },
          wrong: [
            { value: cost * k, why: "You let the extra grow evenly with the error. At the bottom the curve is flat, and there the square rules.", mistake: "grows-evenly", work: [`${num(cost)} × ${num(k)} = ${num(cost * k)}`] },
            { value: cost, why: k > 1 ? "A path that is farther off has to cost more than that." : "A path that is closer to the best one has to cost less than that.", mistake: "stopped-early", work: [`The extra that is given: ${num(cost)}`] },
            { value: cost / (k * k), why: k > 1 ? "The farther off, the larger the score, not the smaller." : "The closer to the best path, the smaller the extra, not the larger.", mistake: "turned-over", work: [`${num(cost)} / ${num(k * k)} = ${num(cost / (k * k))}`] },
          ],
          typed: { unit: "J·s", hint: "The curve of the action is flat at the bottom. Does the extra go with the error or with its square? And does it matter to which side you are off?" },
          solution: ["At the best path the score is flat. A small error costs nothing in proportion to its size, only in proportion to its square.", "The square does not care about the sign, so too high and too low cost the same.", `The error is ${fold(k)} as large, so the extra is ${fold(k * k)} as large: ${num(cost)} × ${num(k)}² = ${num(cost * k * k)} J·s.`],
          sense: "That is why paths very close to the best one are nearly as good as it is.",
          proof: () => actionOf(m, arch(best + (high2 ? 1 : -1) * off * k, T), T, 10, 3000) - actionOf(m, arch(best, T), T, 10, 3000),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const T = r.pick([1, 1.5, 2, 2.5, 3, 4]), h = r.pick([2, 3, 4, 5, 6, 8, 10, 12, -2, -4, -6, -10]), bump = (10 * T * T) / 8, mid = h / 2 + bump, up = h > 0, [to, from] = up ? r.pick([["a balcony", "the ground"], ["a tree house", "the lawn"], ["the deck of a ship", "a boat"]] as const) : r.pick([["the ground", "a window"], ["a boat", "a bridge"], ["the valley floor", "a rock"]] as const);
        if (mid < 0.5) return null;
        return {
          question: `${who} throws a ball from ${from} so that it is caught exactly ${many(T, "second")} later ${up ? `on ${to}, ${num(h)} m higher` : `on ${to}, ${num(-h)} m lower`}. How high above ${who}'s hand is it at half time, on the path with the least action? Take g = 10.`,
          right: { value: mid, why: `At half time the straight line from start to end is at ${num(h / 2)} m, and gravity adds the arch of g T²/8 = ${num(bump)} m on top.` },
          wrong: [
            { value: bump, why: `That would be right if it were caught at the same height again. Here the end is ${num(Math.abs(h))} m ${up ? "higher" : "lower"}, and the end is part of the question.`, mistake: "ends-forgotten", work: [`10 × ${num(T)}² / 8 = ${num(bump)} m`] },
            { value: h / 2, why: "That is the straight line, the best path without gravity. With gravity it pays to spend time higher up.", mistake: "stopped-early", work: [`${num(h)} / 2 = ${num(h / 2)} m`] },
            { value: h + bump, why: `At half time only half of the ${num(Math.abs(h))} m have been covered by the straight line.`, mistake: "whole-for-part", work: [`${num(h)} + ${num(bump)} = ${num(h + bump)} m`] },
            { value: h / 2 - bump, why: "The arch goes up, not down. Height counts as minus in the score, so it is a gain.", mistake: "minus-lost", work: [`${num(h / 2)} − ${num(bump)} = ${num(h / 2 - bump)} m`] },
          ],
          typed: { unit: "m", hint: "First the best path without gravity: a straight line at a steady speed. Then add the arch that gravity makes, g T²/8 at half time." },
          solution: ["Fixed are the start, the end and the time. Without gravity the best path is a straight line, evenly run.", `At half time this line is at ${num(h)} / 2 = ${num(h / 2)} m.`, `Gravity bends every such path by the same arch, whatever the ends are. At half time it is g T²/8 = 10 × ${num(T * T)} / 8 = ${num(bump)} m.`, `Together ${num(h / 2)} + ${num(bump)} = ${num(mid)} m above the hand.`],
          sense: `Newton says the same: it starts at ${num(h / T + 5 * T, 4)} m/s, and after ${num(T / 2)} s it is at ${num(h / T + 5 * T, 4)} × ${num(T / 2)} − 5 × ${num(T / 2)}² = ${num(mid)} m.`,
          proof: () => { const q = lowest((b) => actionOf(1, (t) => (h * t) / T + (4 * b * t * (T - t)) / (T * T), T, 10, 500), -60, 100); return h / 2 + q; },
        };
      }
      if (kind === 1) {
        const T = r.pick([1, 2, 3, 4, 6]), m = r.pick([0.1, 0.2, 0.3, 0.5, 0.6, 1, 2]), S = (-m * 100 * T ** 3) / 24, H = (10 * T * T) / 8, k = r.pick([2, 3, 0.5]), known = r.chance(0.5);
        if (known) return {
          question: `The path with the least action for ${an(m)} kg ball that is caught after ${many(T, "second")} has the score ${num(S)} J·s. What is the least score when it may take ${many(T * k, "second")}?`,
          right: { text: `${num(S * k ** 3)} J·s`, value: S * k ** 3, why: `Both average energies go with the height, so with the square of the time. The score adds them up over the time, which brings one power more: ${num(k)}³ = ${num(k ** 3)}.` },
          wrong: [
            { text: `${num(S * k)} J·s`, value: S * k, why: "You let the score grow only with the time. But in a longer trip the ball goes higher and faster too.", mistake: "grows-evenly", work: [`${num(S)} × ${num(k)} = ${num(S * k)}`] },
            { text: `${num(S * k * k)} J·s`, value: S * k * k, why: "The energies do go with the square of the time. But they also last longer, and that brings one power more.", mistake: "stopped-early", work: [`${num(S)} × ${num(k)}² = ${num(S * k * k)}`] },
            { text: `${num(S)} J·s`, value: S, why: "The least score depends on the time that is allowed. Another time is another contest.", mistake: "ends-forgotten", work: ["Least is least"] },
          ],
          solution: [`With ${fold(k)} the time the best path rises ${fold(k * k)} as high, because the height goes with the square.`, "The energy of height goes with the height. The energy of motion does too, because at the hand it is just as large as the energy of height at the top.", `So the average difference is ${fold(k * k)} as large, and it lasts ${fold(k)} as long.`, `The score is multiplied by ${num(k * k)} × ${num(k)} = ${num(k ** 3)}: ${num(S)} × ${num(k ** 3)} = ${num(S * k ** 3)} J·s.`],
          sense: "As a formula the least score is −m g² T³/24. For 1 kg, 2 s and g = 10 that is the −33.3 of the lesson.",
          proof: () => { const t = T * k, h = lowest((q) => actionOf(m, arch(q, t), t, 10, 400), 0, 400); return actionOf(m, arch(h, t), t, 10, 3000); },
        };
        return {
          question: `${capital(an(m))} kg ball is thrown up and caught ${many(T, "second")} later. What is the least action it can have, with g = 10? In a smooth arch the average height is two thirds of the top.`,
          right: { text: `${num(S)} J·s`, value: S, why: `The best arch rises ${num(H)} m. Height averages ${num((2 / 3) * m * 10 * H, 4)} J and motion ${num((m * 10 * H) / 3, 4)} J. The difference times ${num(T)} s is ${num(S)}.` },
          wrong: [
            { text: `${num(-m * 10 * H * T)} J·s`, value: -m * 10 * H * T, why: `You let it be at the top, ${num(H)} m up, for the whole time and left out the motion.`, mistake: "whole-for-part", work: [`−${num(m)} × 10 × ${num(H)} × ${num(T)} = ${num(-m * 10 * H * T)}`] },
            { text: `${num(m * 10 * H * T)} J·s`, value: m * 10 * H * T, why: "You added the two energies. That is the total energy, times the time. In the score height is taken away.", mistake: "minus-lost", work: [`${num(m * 10 * H, 4)} J, which stay the same, × ${num(T)}`] },
            { text: "0 J·s", value: 0, why: "Zero is the score of a ball that stays in the hand. Going up does better, because height is a gain.", mistake: "name-for-law", work: ["The least is nothing at all"] },
          ],
          solution: [`The winner is the real throw. It rises g T²/8 = 10 × ${num(T * T)} / 8 = ${num(H)} m.`, `Its total energy is what it has at the top: ${num(m)} × 10 × ${num(H)} = ${num(m * 10 * H, 4)} J.`, `On average two thirds of that are height, ${num((2 / 3) * m * 10 * H, 4)} J, and one third is motion, ${num((m * 10 * H) / 3, 4)} J.`, `S = (${num((m * 10 * H) / 3, 4)} − ${num((2 / 3) * m * 10 * H, 4)}) × ${num(T)} = ${num(S)} J·s.`],
          sense: "It is below zero, so it beats the ball that stays in the hand. Every other path scores more than this.",
          proof: () => { const h = lowest((q) => actionOf(m, arch(q, T), T, 10, 400), 0, 400); return actionOf(m, arch(h, T), T, 10, 3000); },
        };
      }
      const T = r.pick([1, 1.5, 2, 2.5, 3, 4]), H = 5 * T * T, thing = r.pick(["ball", "stone", "toy rocket without fuel", "tennis ball"]);
      return {
        question: `Now only the start is fixed: the ${thing} is in ${who}'s hand at the moment 0. Where it is after ${many(T, "second")} is left open. Then the piece m v η at the end has to vanish for every η, so the speed at the end must be 0. Where is the ${thing} at the end, on the path that makes the action flat? Take g = 10.`,
        right: { value: H, why: `It rises and comes to rest just at the end. Losing 10 m/s in each second it must start at ${num(10 * T)} m/s, and it gets ½ × 10 × ${num(T)}² = ${num(H)} m up.` },
        wrong: [
          { value: 0, why: "Without a fixed end nothing calls it back to the hand. High up is a gain in the score, and it takes that gain.", mistake: "ends-forgotten", work: ["Back in the hand: 0 m"] },
          { value: H / 4, why: "That is the top of a throw that is caught again. There the end was fixed. Here the whole time can be used for going up.", mistake: "ends-forgotten", work: [`10 × ${num(T)}² / 8 = ${num(H / 4)} m`] },
          { value: 2 * H, why: `You let it go up at ${num(10 * T)} m/s all the time. It gets slower and is at rest at the end, so on average it has half of that.`, mistake: "wrong-average", work: [`${num(10 * T)} × ${num(T)} = ${num(2 * H)} m`] },
          { value: -H, why: "Falling would make the score larger: the height goes below zero, and with the minus in front that is a cost.", mistake: "minus-lost", work: [`−½ × 10 × ${num(T)}² = ${num(-H)} m`] },
        ],
        typed: { unit: "m above the hand", hint: "In between F = m a still holds. So its speed upward falls by 10 m/s each second. With which speed must it start to be at rest at the end?" },
        solution: ["In between nothing is new: for bends that are zero at the end the old proof holds, so a = −g.", "Now let the end move by η. The leftover piece is m v η at the end. For the score to be flat it must be zero, so v = 0 there.", `The speed drops by 10 m/s in each second and is 0 after ${num(T)} s. So it started at ${num(10 * T)} m/s.`, `On average it had ${num(5 * T)} m/s, for ${many(T, "second")}: ${num(H)} m up.`],
        sense: `It is four times as high as the throw that has to come back, ${num(H / 4)} m. That shows how much the fixed end decides.`,
        proof: () => lowest((h) => actionOf(1, (t) => h * (1 - (1 - t / T) ** 2), T, 10, 600), -200, 400),
      };
    },
  },
  {
    id: "flat-score", name: "Why a flat score gives F = m a", concept: true,
    spot: "The question is about the proof: what is held fixed, what a small bend does, which pieces drop out, what \"least\" really means, or how the principle and Newton's law belong together.",
    teach: [
      "Stand at the very bottom of a salad bowl, as a tiny ant. One step to the left, one step to the right: you hardly get any higher. Stand on the wall of the bowl instead, and one step up or down makes a real difference. So you can tell the bottom without seeing the bowl. It is the place where a small step makes nearly no difference.",
      "The true path is such a bottom, only that a step is now a bend of the whole path. So the test is: bend it a little, and see whether the score changes in proportion. If it does, it is not the true path, because bending the other way would make the score lower.",
      "Now make the bend as small as you like, not only in size but also in time: a bump that lasts just an instant. Then the test speaks about this one instant. The change in the score has two parts, one from the speed and one from the potential, and they must cancel: m a on the one side, the slope of V on the other. That is F = m a, at this moment. And the bump can sit at any moment.",
      "So the judgment on the whole path and the rule for each moment are one and the same law. You can go from the one to the other and back.",
    ],
    see: {
      demo: { plot: "wobble", params: { n: 1 } },
      guess: "Zero is the true throw. The first curve shows how a bend changes the score through the speed, the second how it changes it through the height. What will the two together look like near zero: a slope, or flat?",
      saw: "Each one alone is a slope, but the two slopes are opposite, so together they are flat at zero. A bend of 1 m costs 1.23 joule-seconds, and one of 0.1 m only 0.0123, a hundred times less. Take two bumps in the bend, and the same size costs four times as much, because the ball has to wiggle faster.",
    },
    plan: [
      "Fixed are the start and the end, each with its place and time. Everything in between may be bent.",
      "Look for the part of the change that goes in proportion to the bend. Squares of small things drop out.",
      "Shift the rate of change from the bend to the momentum. The leftover sits at the two ends and is zero there.",
      "What multiplies the bend must be zero at each moment, because the bend may be a bump at any moment.",
      "For the word \"least\": sure only for short pieces. \"Flat\" is always right.",
    ],
    say: {
      ask: "How can a rule about a whole trip and a rule about each single moment be the same law?",
      points: ["If the whole path is the best, each short piece must be the best between its own ends", "A tiny bump at one moment tests just this moment", "What comes out for this moment is m a = −(slope of V)", "The other way around, a path that obeys this at each moment has a flat score"],
      model: "Take a path with the best score and look at a short piece of it. If that piece could be improved, the whole could be improved, so each piece must be the best between its own ends. For a very short piece, a tiny bump at one moment, the only things that count are the acceleration and the slope of the potential just there, and the condition becomes F = m a. And the other way around: if F = m a holds at each moment, no small bend anywhere changes the score in proportion to its size. So the two rules say the same.",
    },
    step: "Why the score must be flat",
    before: { lesson: "least-time", what: "the same idea for light, which takes a path that hardly changes in time when you bend it a little" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, from, to] = r.pick([["A ball", "leaves your hand at noon", "is back in it 2 seconds later"], ["A space probe", "passes the Earth on 1 May", "passes Mars on 1 December"], ["A puck", "starts at one side of the rink", "touches the other side 3 seconds later"], ["An electron", "leaves the wire at one moment", "arrives at the screen a little later"]] as const);
          return {
            question: `${thing} ${from} and ${to}. For the principle of least action, all paths between are compared. What is free to change from path to path?`,
            right: ["Everything in between, and also the speed at the start", "Fixed are only the two places and the two moments. With which speed it starts belongs to the path."],
            wrong: [["Only the way in between, while the speed at the start is given", "That is how Newton's question goes. Here the end is given instead, and the best path tells you with which speed it has to start.", "ends-forgotten"], ["Also the moment of arrival, as long as the place is right", "With more time or less time another path would win. Both ends are fixed, in place and in time.", "ends-forgotten"]],
            solution: ["Make a list. Fixed: where and when it starts, where and when it ends.", "That is all. So the shape of the way, the speeds along it, and the speed at the very start are free.", "Among all those paths the one with the flat score is the true one."],
            sense: "Newton needs a place and a speed at the start. The principle needs a place at the start and a place at the end. Both are enough to fix one path.",
            because: "If the starting speed were given as well as the end, there would usually be no true path at all that fits, for the starting speed alone already decides where it will be.",
          };
        },
        (r) => {
          const gain = r.pick([0.2, 0.3, 0.4, 0.5, 0.8]), who = r.pick(PEOPLE);
          return {
            question: `${who} bends a path a little, and the score grows by ${gain} J·s. Half of this bend makes it grow by ${num(gain / 2)}, a tenth of it by ${num(gain / 10)}. What follows?`,
            right: ["It was not the true path: the opposite bend would lower the score", `The change goes in proportion to the bend. So turned over, the bend changes the score by −${gain}.`],
            wrong: [["It was the true path, since the bend made the score larger", "That is not enough. Try the same bend turned over. In proportion it makes the score smaller.", "name-for-law"], ["It was the true path, since a small bend changes the score only a little", "On every path a small bend changes little. What counts is how the change shrinks: evenly with the bend, as here, or with its square.", "grows-evenly"]],
            solution: ["Half the bend gives half the change, a tenth gives a tenth. So the change goes in proportion to the bend.", `Then a bend in the other direction changes the score by −${gain}, and a path with a lower score exists.`, "At the true path only changes with the square of the bend are allowed."],
            sense: "It is like standing on a slope. If a step north takes you up, a step south takes you down, so you are not at the bottom.",
            because: "At a lowest point the curve goes up on both sides. A straight slope goes up on one side only.",
          };
        },
        (r) => {
          const what = r.pick(["the path of a comet", "the flight of a golf ball without air", "a swinging pendulum", "the way of a satellite around the Moon", "a bead on a spring"]), [a, b] = r.some(PEOPLE, 2);
          return {
            question: `${a} works out ${what} with F = m a, in many small steps. ${b} looks for the path with the flat score between the same two ends. Both work without mistakes. How do the results compare?`,
            right: ["They are the same", "The flat score gives F = m a at each moment, and F = m a gives a flat score. It is one law, told in two ways."],
            wrong: [[`${b}'s path is a little better, since it is the best one`, "It is the best one, and nature takes just that one. So F = m a leads to it as well.", "two-laws"], [`Only ${a}'s is right, because the principle is made for balls`, "The proof took any potential energy and any fixed ends. It was never only about balls.", "one-example-only"]],
            solution: ["Bend the true path with a bump at one moment. The score is flat only if m a = −(slope of V) at this moment.", "That holds for every moment, so the path with the flat score obeys F = m a all along.", "Read backward, a path that obeys F = m a has a flat score. So both find the same path."],
            sense: `They need different things to begin with. ${a} needs the speed at the start, ${b} the place at the end.`,
            because: "In the lesson the one law was turned into the other line by line, and each line can be read in both directions.",
          };
        },
        (r) => {
          const [other, V] = r.pick([["a weight on a spring", "the energy stored in the spring"], ["a planet near the Sun", "the energy of gravity between the two"], ["an electron near a charged plate", "its charge times the voltage"], ["two magnets that slide on ice", "the energy between the two magnets"]] as const);
          return {
            question: `We found F = m a from the score with a thrown ball in mind. Does the same proof hold for ${other}?`,
            right: ["Yes, if you put the right potential energy in for V", `Here V is ${V}. The proof only used that V has a slope.`],
            wrong: [["No, because V = m g x is true only for a ball near the ground", "Right about m g x, but the proof was done with any V(x). The ball was only put in at the end.", "one-example-only"], ["Yes, but only roughly, since it was found for a ball", "Nothing in it is rough. No step used a property of the ball.", "one-example-only"]],
            solution: ["Go through the steps. The speed term gave −m a times the bend. That is so for every mass.", "The potential gave −(slope of V) times the bend. That is so for every V.", `So m a = −(slope of V), and here V is ${V}.`],
            sense: "One number, V, is enough to hold all the forces on all the parts.",
            because: "If a step had needed gravity, a g would have appeared in the general result. There is none in m a = −(slope of V).",
          };
        },
      ],
      2: [
        (r) => {
          const cost = r.pick([0.5, 0.8, 1.2, 2, 3, 4, 6]), k = r.pick([2, 3, 5, 10]);
          return {
            question: `On a true path, a certain small bend adds ${cost} J·s to the score. What does the same bend add when it is made ${k} times smaller?`,
            right: [`${num(cost / (k * k))} J·s`, `At a flat place the change goes with the square: ${k} × ${k} = ${k * k} times less.`],
            wrong: [[`${num(cost / k)} J·s`, "That would be a change in proportion to the bend. On the true path that part is zero.", "grows-evenly", [`${cost} / ${k} = ${num(cost / k)}`]], ["Nothing at all", "It is very little, but not nothing. Only the part in proportion to the bend is zero, and the square is left.", "name-for-law"]],
            solution: ["At the true path the score is flat, so there is no change in proportion to the bend.", "What is left goes with the square of the bend.", `A bend ${k} times smaller costs ${k}² = ${k * k} times less: ${cost} / ${k * k} = ${num(cost / (k * k))} J·s.`],
            sense: "That is why a guess that is a little wrong is still a very good guess.",
            because: "Turn the bend over, and the extra must stay the same, since both sides go up. The simplest thing that does not notice a sign is a square.",
          };
        },
        (r) => {
          const [m, v, w] = r.pick([[1, 3, 0.1], [2, 5, 0.1], [1, 6, 0.2], [2, 4, 0.01], [4, 2, 0.1], [2, 10, 0.1]] as const);
          return {
            question: `A bend changes the speed at one moment from ${v} to ${num(v + w)} m/s, and m is ${m} kg. The energy of motion becomes ${num(0.5 * m * v * v)} + ${num(m * v * w)} + ${num(0.5 * m * w * w)} J. Which piece belongs in the test for the true path?`,
            right: [`Only ${num(m * v * w)}, the piece m v w`, "It goes in proportion to the bend. The test asks for just this part."],
            wrong: [[`${num(m * v * w)} and ${num(0.5 * m * w * w)}, everything that is new`, "The last piece goes with the square of the bend. Make the bend ten times smaller, and it is a hundred times smaller. It cannot tell a slope from a flat place.", "grows-evenly"], ["All three, since all of them are energy", "The first piece is there without any bend. It is not a change.", "stopped-early"]],
            solution: [`½ m (v + w)² = ½ m v² + m v w + ½ m w². With the numbers: ${num(0.5 * m * v * v)} + ${num(m * v * w)} + ${num(0.5 * m * w * w)}.`, "The first is the old energy, not a change.", "The second goes in proportion to w, the third with its square.", "Flat means: no change in proportion to the bend. So the test looks at the second piece alone."],
            sense: `The third piece will be needed too, but for another question: whether the flat place is a lowest one.`,
            because: "Halve w and look again: the second piece is halved, the third is quartered. The smaller the bend, the more the second one rules.",
          };
        },
        (r) => {
          const what = r.pick(["puck", "marble", "space capsule"]), t = r.pick([2, 3, 4, 5]);
          return {
            question: `At the start a ${what} is at a certain place. No force acts. Where it is after ${t} seconds is left completely open. Which path has the least action now?`,
            right: ["It stays where it is", "With the end free, nothing asks it to go anywhere, and every speed costs something."],
            wrong: [["A straight line at a steady speed to some place", "That is the best way to a given place. If the place is open, the cheapest is not to go at all.", "ends-forgotten"], ["None, the principle does not work without a second end", "It works. The leftover piece m v η at the end must then be zero for every η, and that says v = 0.", "ends-forgotten"]],
            solution: ["The score is only the energy of motion, added up. It is never below zero.", "With both ends fixed it would have to get there, and the steady straight line would be cheapest.", "With the end open it can do still better: no motion at all, score zero.", "In the proof this shows in the piece m v η at the end. It vanishes for a free η only if v is 0."],
            sense: "So the fixed ends are not a side remark. They are half of the question.",
            because: `Any trip that ends d meters away costs at least ½ m (d/${t})² × ${t}, and this is smallest for d = 0.`,
          };
        },
        (r) => {
          const [thing, holder] = r.pick([["a weight on a string", "the string"], ["a bead on a bent wire", "the wire"], ["a skateboard in a half-pipe", "the wall of the pipe"], ["a car on a roller coaster", "the rails"]] as const);
          return {
            question: `For ${thing}, the principle gives the right motion, although the push of ${holder} never appears in V. Why may it be left out?`,
            right: ["It points across the motion, and no path that is compared goes that way", `${capital(holder)} allows only certain places. A bend along them never moves against its push.`],
            wrong: [["It always just cancels the weight", "At rest it may. In motion it is sometimes larger and sometimes smaller, and it points another way. It drops out because it does no work in any allowed bend.", "one-example-only"], ["The principle gives only a rough motion, without such pushes", "The motion comes out exactly. The push shows up in the fact that only allowed paths are compared.", "two-laws"]],
            solution: [`${capital(holder)} allows only certain places. So describe the motion by one number along them, such as an angle.`, "All paths that are compared stay on these places. A small bend goes along them, never across.", `The push of ${holder} points across. So it does no work in any bend and changes no score.`, "What is left is the energy of motion and the energy of height, and that gives the motion."],
            sense: "Newton's way would need two arrows and would have to find that push first.",
            because: "Force times distance along the force is what changes an energy. Here the distance along the force is zero for each allowed bend.",
          };
        },
      ],
      3: [
        (r) => {
          const [P, half] = r.pick([[2, 1], [3, 1.5], [4, 2], [1, 0.5], [6, 3]] as const), long = r.chance(0.5), T = long ? round(half * r.pick([1.4, 1.6, 1.8]), 3) : round(half * r.pick([0.4, 0.6, 0.8]), 3);
          return {
            question: `A weight on a spring needs ${many(P, "second")} for one full back and forth. You look at a piece of its true motion that lasts ${many(T, "second")}. Is the score of this piece the least of all paths between its ends?`,
            right: long ? ["No, some paths score lower, but the score is still flat", `The piece is longer than half of a full swing, ${many(half, "second")}. Flat holds always, least only up to there.`] : ["Yes, it is the least, and flat as well", `The piece is shorter than half of a full swing, ${many(half, "second")}. Up to there the true path has the lowest score.`],
            wrong: [long ? ["Yes, the principle says that the true path always has the least action", "The name says it. What always holds is that the score is flat. For a spring, least ends at half of a full swing.", "name-for-law"] : ["No, for a spring the true path is never the least", "That another path can do better is true of long trips, longer than half of a full swing. For a short piece like this one it is not.", "whole-for-part"], [long ? "No, so F = m a does not hold for such a long piece" : "It is the least only for a thrown ball, not for a spring", long ? "F = m a holds all the time. It comes from the flat score, and flat holds for every length." : "For short enough pieces it is so for every potential energy.", long ? "two-laws" : "one-example-only"]],
            solution: [`Half of one full back and forth is ${many(half, "second")}.`, `The piece lasts ${many(T, "second")}, so it is ${long ? "longer" : "shorter"} than that.`, long ? "On longer trips a bend can gain more from the spring energy, which counts as minus, than its speed costs. So another path scores lower." : "On short trips every bend has to be quick, so its speed costs more than the spring energy can bring.", "Flat it is in both cases, and that is what gives F = m a."],
            sense: "For a bend of one bump the cost of speed goes with 1/T² and the gain of the spring does not. So with enough time the gain wins.",
            because: "After exactly half of one full back and forth all swings of different size, started at the same place, come together again. From there on neighbors of the true path can do as well or better.",
          };
        },
        (r) => {
          const [shift, thing] = r.pick([[5, "ball"], [20, "stone"], [100, "satellite"], [12, "marble"]] as const), who = r.pick(PEOPLE);
          return {
            question: `${who} counts the potential energy of a ${thing} from another zero, so that V is ${shift} J larger everywhere. What happens to the scores and to the winner?`,
            right: ["All scores drop by the same amount, and the same path wins", `Every path loses ${shift} J times the time of the trip, and the time is the same for all of them.`],
            wrong: [["All scores change, so another path wins", "They all change by the same amount. Lower every runner's time by one second, and the same one wins.", "ends-forgotten"], ["All scores grow by the same amount, and the same path wins", `The winner is right. But V stands in the score with a minus, so ${shift} J more of it make every score smaller.`, "minus-lost"]],
            solution: [`V stands in the score with a minus. ${shift} J more in V are ${shift} J less in the difference, at every moment.`, `Over a trip of T seconds each score drops by ${shift} × T.`, "The start and the end are fixed in time, so T is the same for all paths.", "All drop alike, so the winner stays. And the slope of V has not changed, so the force has not either."],
            sense: "It would be bad if the motion depended on whether you count heights from the floor or from the sea.",
            because: "A steady number has no slope, and only the slope of V enters m a = −(slope of V).",
          };
        },
        (r) => {
          const [m1, k] = r.pick([[0.5, 2], [0.2, 10], [1, 5], [0.1, 3], [2, 4]] as const);
          return {
            question: `Two stones are thrown up and caught after the same time. One has a mass of ${num(m1)} kg, the other one of ${num(m1 * k)} kg. What does the principle say about their paths?`,
            right: ["Every score is larger by the same factor for the heavy one, so the same path wins", `The mass stands in both energies. So each path's score is multiplied by ${k}, and the order stays.`],
            wrong: [["The heavy one stays lower, because height costs it more", "Height is a gain, not a cost, and speed costs the heavy one more by the same factor. The two balance at the same place.", "minus-lost"], ["The heavy one goes higher, because height brings it more", `Height brings it ${k} times as much, that is true. But speed costs it ${k} times as much as well.`, "stopped-early"]],
            solution: ["The energy of motion is ½ m v², the energy of height m g x. The mass is in front of both.", `With ${k} times the mass each score is ${k} times as large, for every path.`, "If all scores are multiplied by the same number, the lowest one stays the lowest.", "So both stones take the same path."],
            sense: "That all things fall alike, whatever they weigh, is written into the score.",
            because: "On a spring it would be different. There the mass stands only in front of the motion, and a heavier weight really swings more slowly.",
          };
        },
        (r) => {
          const [thing, back] = r.pick([["a crate that is pushed over a floor", "the floor rubs against the motion"], ["a boat in a lake", "the water drags against the motion"], ["a sled on dry snow", "the snow rubs against the motion"]] as const);
          return {
            question: `For ${thing}, ${back}. Why is there no potential energy V(x) that you could put into the score for this?`,
            right: ["At one and the same place the force points one way or the other, depending on which way it moves", "The slope of V at a place has one direction only. It cannot know which way you are going."],
            wrong: [["There is one: pushing takes work, so V grows with the distance, as it does when you lift a ball", "Lift a ball and let it go, and you get your work back. Push something against friction and let it go, and nothing comes back. The work is not stored.", "one-example-only"], ["Because friction does not obey F = m a", "It does. F = m a holds with friction too. Only the way through a single V(x) is closed.", "two-laws"]],
            solution: ["If the force came from V, it would be minus the slope of V at that place.", "Go east, and friction pushes west. Go west past the same spot, and it pushes east.", "One place, two directions. But a slope at a place has only one.", "So no V(x) exists for it. In the end friction is countless little pushes between atoms, and those do have potential energies."],
            sense: "You can see it in the energy as well. Push something there and back to the same spot: with a V you would get your work back, and with friction you do not.",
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
      "Imagine a huge, perfectly even snowfield in the dark. Somebody carries you and your sled a hundred meters to the east while you sleep. When you wake up, you cannot find out by anything that you see or feel. That is a symmetry: a change that makes no difference.",
      "The proof in the lesson turns this around into something you can use. If a shift to the east makes no difference to any energy, the momentum toward the east stays the same. If the clock makes no difference, the energy stays. If a turn about some axis makes no difference, the angular momentum about this axis stays.",
      "The important word is \"some\". Take a hillside that rises to the north and is even from west to east. A shift to the east makes no difference, a shift to the north does. So of the momentum of a sliding stone only the part toward the east is kept. Toward the north it loses in each second just as much as the slope of V says.",
      "So you never ask \"is momentum kept?\". You ask: which shifts, which turns, which delays does V not notice?",
    ],
    see: {
      demo: { module: "projectile", params: { angle: 60, speed: 30, airDensity: 0 }, sliders: ["angle", "speed"] },
      guess: "A ball flies without air. Shift its whole flight sideways, and no energy changes. Lift it, and the energy of height does. So which of the two parts of its velocity will stay the same all the way? Guess, then look at the graph of the velocity.",
      saw: "The part across stays at 15 m/s from start to end. The part up goes evenly down, by 9.8 m/s in every second, through zero and below. One symmetry is there and one is missing, and each part of the momentum follows its own.",
    },
    plan: [
      "List what stands around: ground, walls, wires, other bodies. They make V.",
      "Shift the moving thing a little in one direction. Does V stay the same, everywhere along its way? Then this part of the momentum stays.",
      "Turn it about an axis. Does V stay the same? Then the angular momentum about this axis stays.",
      "Let it all happen a bit later. Does V stay the same? Then the energy stays.",
      "Where V does notice, that quantity is not kept, and the slope of V says how fast it changes.",
    ],
    say: {
      ask: "Why does a planet keep its angular momentum but not its momentum?",
      points: ["The energy between planet and Sun depends only on the distance", "Turning the whole orbit about the Sun does not change any distance", "Shifting the orbit while the Sun stays does change distances", "So the turn is a symmetry and the shift is not"],
      model: "The energy between the planet and the Sun depends only on how far apart they are. If I turn the whole orbit around the Sun, all distances stay, so nothing notices the turn, and that keeps the angular momentum. If I shift the orbit to one side while the Sun stays in place, the distances change. The shift is noticed, so the momentum of the planet is not kept. It keeps changing its direction as the planet goes around.",
    },
    step: "Going deeper: why a symmetry keeps something the same",
    before: { lesson: "symmetry", what: "which symmetry goes with which conserved quantity" },
    make: fromCases({
      1: [
        (r) => {
          const [scene, right, why] = r.pick([["A stone slides over a wide frozen lake without rubbing", "Its momentum over the ice, in every direction", "Shift the motion any way you like over the level ice: no energy changes."], ["A probe drifts far away from all stars", "Its momentum, in every direction", "Nothing is near. Shift its path anywhere, and no energy changes."], ["An air hockey puck glides over a large level table", "Its momentum over the table, in every direction", "Shift the motion any way you like over the level table: no energy changes."]] as const);
          return {
            question: `${scene}. Because nothing notices a small shift of the whole motion, something stays the same. What?`,
            right: [right, why],
            wrong: [["Nothing, because its place changes all the time", "The place does change, and just as evenly as it can. But no part of its momentum does.", "momentum-in-one-piece"], ["Only its speed, while the direction may change", "Momentum is an arrow. If each of its parts stays, its direction stays as well.", "momentum-in-one-piece"]],
            solution: ["Shift the whole motion a little in one direction. No speed changes, and no potential energy either.", "So the score does not change, and the proof says: m v at the end is m v at the start, in this direction.", "This holds for each direction in which a shift makes no difference."],
            sense: "It is Newton's first law once more, this time as a child of a symmetry.",
            because: "If the momentum did change, something would have to push, and a push is a slope of V. Where a shift changes nothing, V has no slope.",
          };
        },
        (r) => {
          const [planet, star] = r.pick([["The Earth", "the Sun"], ["A comet", "the Sun"], ["A moon", "its planet"], ["A satellite", "the Earth"]] as const);
          return {
            question: `${planet} goes around ${star}. The energy between the two depends only on their distance. Which change of the whole orbit does this energy not notice?`,
            right: [`A turn about ${star}, so the angular momentum stays the same`, `A turn about ${star} changes no distance.`],
            wrong: [[`A shift to one side while ${star} stays, so the momentum stays the same`, `Shifted, some points of the orbit would be nearer to ${star} and others farther away. V notices that at once.`, "momentum-in-one-piece"], [`Both, so momentum and angular momentum stay the same`, `The turn is all right. But a shift changes the distances to ${star}, so the momentum is not kept. It turns around all the time.`, "momentum-in-one-piece"]],
            solution: ["V depends only on the distance. So ask which changes leave all distances as they are.", `Turning the orbit about ${star} does. Shifting it to one side does not.`, "The symmetry under turns keeps the angular momentum: m × (sideways part of v) × r."],
            sense: "That is Kepler's rule of equal areas: far out it is slow, close in it is fast.",
            because: `The pull points straight at ${star}. A pull toward the axis has no lever arm, so it cannot change the angular momentum.`,
          };
        },
        (r) => {
          const [scene, clock] = r.pick([["A pendulum swings while somebody slowly pulls up its string", "The length of the string depends on the time"], ["An electron flies between two plates while the voltage on them is being raised", "The voltage depends on the time"], ["A ball bounces on a spring that somebody is winding tighter", "The strength of the spring depends on the time"]] as const);
          return {
            question: `${scene}. Leave friction out. Is the energy of the moving thing kept?`,
            right: ["No, because V depends on the clock here", `${clock}. The same motion a little later would meet another V.`],
            wrong: [["Yes, energy is always kept", "In total it is. But here somebody outside does work, so the energy of this thing alone changes. The proof shows where: V looks at the clock.", "whole-for-part"], ["Yes, because without friction motion and V only turn into each other", "For a thrown ball that is so, because nobody changes V. Here somebody does, and puts energy in from outside.", "one-example-only"]],
            solution: ["The energy is kept if the same motion could run a little later and nothing would notice.", `${clock}. So a motion that runs late meets another V.`, "This symmetry is missing, and so the energy of the thing is not kept."],
            sense: "Count in the person or the machine that makes the change, and the energy of all together is kept again.",
            because: "The one who makes the change has to push or pull for it, and force times distance is the energy that goes in or comes out.",
          };
        },
        (r) => {
          const [thing, east] = r.pick([["A stone is thrown from a hill toward the east", "east"], ["A bottle falls from a train that runs north", "north"], ["A golf ball flies off toward the west", "west"]] as const);
          return {
            question: `${thing}. Leave the air out. Which part of its momentum stays the same?`,
            right: [`The part toward the ${east}`, "A level shift changes no height, so V does not notice it. A shift upward it does notice."],
            wrong: [["None, because gravity pulls on it", "Gravity changes only the part up and down. A level shift makes no difference to its energy.", "momentum-in-one-piece"], ["All of it, because no air slows it down", "The part up and down changes all the time. V grows with the height, so there the symmetry is missing.", "momentum-in-one-piece"]],
            solution: ["V = m g × height. Shift the whole flight level to one side: no height changes, so V does not notice.", `So the level part of the momentum, toward the ${east}, stays.`, "Lift the flight: every height grows, and V notices. So the part up and down does not stay."],
            sense: "It loses m g of upward momentum in every second, and nothing of the other part.",
            because: "The only force points straight down, and a force can change only that part of the momentum along which it points.",
          };
        },
      ],
      2: [
        (r) => {
          const [thing, place, along, across, higher] = r.pick([
            ["A skater rolls through a long half-pipe that lies level, up one wall and up the other", "the half-pipe", "along the pipe", "from wall to wall", "it is higher or lower on the wall"], ["A marble slides along a long rain gutter that lies level, swinging from side to side", "the gutter", "along the gutter", "from side to side", "it is higher or lower on the side"],
            ["A canoe without a paddle drifts through a long straight canal and bumps softly from bank to bank", "the canal", "along the canal", "from bank to bank", "it runs into the bank"], ["A bobsled glides through a straight level channel of ice and swings up its walls", "the channel", "along the channel", "from wall to wall", "it is higher or lower on the wall"],
          ] as const);
          return {
            question: `${thing}. Nothing rubs. What stays the same?`,
            right: [`The energy, and the momentum ${along}`, `${capital(place)} is the same at all times and all along its length. Across, it is not.`],
            wrong: [[`Only the energy, since ${place} pushes on it`, `It pushes across, never ${along}. So it cannot change that part of the momentum.`, "momentum-in-one-piece"], ["The energy and the whole momentum, since nothing rubs", `Going ${across} it stops and turns back. That part of the momentum changes all the time.`, "momentum-in-one-piece"], ["Nothing, since the direction keeps changing", "The energy stays, and so does one part of the momentum. The other parts do change.", "momentum-in-one-piece"]],
            solution: [`Shift the whole motion a little ${along}. It meets the same shape there, so no energy changes. This part of the momentum stays.`, `Shift it ${across}: now ${higher}. V notices, so that part does not stay.`, `${capital(place)} does not change with time, so the energy stays.`],
            sense: `Seen from above, it moves on evenly ${along}, however wildly it swings across.`,
            because: "A smooth wall pushes at a right angle to its surface, and this surface runs along the way. So no push ever has a part in that direction.",
          };
        },
        (r) => {
          const [thing, bowl] = r.pick([["A marble slides around in a smooth round salad bowl, without rubbing", "the bowl"], ["A coin slides around in one of those big funnels for donations, without rubbing", "the funnel"], ["A cherry slides around in a round wine glass, without rubbing", "the glass"]] as const);
          return {
            question: `${thing}. ${capital(bowl)} stands level on a table. What stays the same besides its energy?`,
            right: ["The angular momentum about the upright line through the middle", `Turn the motion about this line, and ${bowl} looks the same. No height changes.`],
            wrong: [["Its momentum toward the east, as in a gutter", `A gutter is the same all along. But shift this motion to the east, and it meets a higher part of ${bowl}.`, "one-example-only"], ["Nothing, since the wall keeps pushing it", "The wall does push, but always toward the line through the middle or upward. Such a push cannot change the angular momentum about that line.", "momentum-in-one-piece"]],
            solution: ["Try the shifts first: to every side the wall rises, so V notices each of them. No part of the momentum is kept.", `Try the turns: about the upright line through the middle ${bowl} is the same all around.`, "So the angular momentum about this line stays."],
            sense: "That is why it goes around faster whenever it comes closer to the middle.",
            because: "Gravity pulls parallel to that line, and the wall pushes in a plane that contains it. Neither of them has a lever arm that could turn it about the line.",
          };
        },
        (r) => {
          const [slope, even, updown] = r.pick([["rises evenly to the north", "west to east", "north"], ["rises evenly to the east", "north to south", "east"], ["rises evenly to the south", "west to east", "south"]] as const), thing = r.pick(["A stone", "A sled", "A block of ice"]);
          return {
            question: `${thing} slides without rubbing over a wide even slope that ${slope}. Which part of its level momentum stays the same?`,
            right: [`The part from ${even}`, "In this direction the height is the same everywhere, so a shift changes no energy."],
            wrong: [[`The part toward the ${updown}, along which it slides down`, `In this direction the height changes. A shift toward the ${updown} makes V larger, so this part is not kept.`, "turned-over"], ["None, since it gets faster and faster", "It does get faster, but only in the direction of the slope. Across the slope nothing pushes.", "momentum-in-one-piece"]],
            solution: [`Shift the motion a little from ${even}: every height stays as it was, and V notices nothing.`, `Shift it toward the ${updown}: every height grows, and V notices.`, `So only the part from ${even} is kept.`],
            sense: "Its path on the slope is a parabola, like that of a thrown ball, only slower.",
            because: `The ground pushes at a right angle to the slope, and gravity pulls straight down. Neither has a part from ${even}.`,
          };
        },
        (r) => {
          const [a, b] = r.pick([["Two magnets", "slide over smooth level ice and push each other away"], ["Two pucks with a spring between them", "slide over smooth level ice"], ["Two ice skaters", "hold the two ends of a long rubber band and glide over smooth level ice"], ["Two charged pucks", "glide over a level air table and push each other away"]] as const);
          return {
            question: `${a} ${b}. The energy between them depends only on their distance. What about momentum?`,
            right: ["The momentum of both together stays, but not that of each one", "Shift both together, and their distance stays. Shift only one, and it changes."],
            wrong: [["The momentum of each one stays, since the ice does not rub", "The ice does not, but the two act on each other. Shift one alone, and V notices.", "momentum-in-one-piece"], ["No momentum stays, since there are forces between them", "What the one gains the other loses. V does not notice when both are shifted together.", "momentum-in-one-piece"]],
            solution: ["V depends on the distance between the two.", "Shift only one of them: the distance changes, V notices. So its own momentum is not kept.", "Shift both by the same step: the distance stays, V notices nothing. So the sum of the two momenta is kept."],
            sense: "It is Newton's third law in new clothes. The two pushes are equal and opposite because V cares only for the distance.",
            because: "The push on the one is minus the slope of V with its place, and on the other it is the same slope with the opposite sign. In the sum they cancel.",
          };
        },
      ],
      3: [
        (r) => {
          const thing = r.pick(["A bead slides without rubbing on the thread of a huge upright screw", "A child slides without rubbing down a spiral slide around a post", "A drop runs without rubbing down a wire that is wound like a corkscrew"]);
          return {
            question: `${thing}. Leave gravity out for a moment and think of an endless spiral, which allows only certain places. The spiral looks the same neither after a shift along its axis nor after a turn. Is there still a symmetry, and what does it keep?`,
            right: ["Yes, a shift and a turn together, so one mix of momentum along the axis and angular momentum is kept", "Shift the spiral by a tenth of its step and turn it by a tenth of a turn, and it lies on itself again."],
            wrong: [["No, so apart from the energy nothing is kept", "Each of the two alone is noticed. But try both at once, in the right proportion.", "one-example-only"], ["Yes, both are kept, the momentum along the axis and the angular momentum", "For that each change alone would have to go unnoticed. Here only the two together do.", "momentum-in-one-piece"]],
            solution: ["Shift the spiral a little along its axis: it no longer lies on itself. Turn it a little: neither.", "Shift it and turn it, as a screw does when it goes into wood. Now it lies on itself.", "Take this combined step as the bend η in the proof. The score does not change.", "So the combination stays the same: ε times the momentum along the axis, plus the fitting angle times the angular momentum."],
            sense: "The proof never asked for a plain shift. Every small change that V does not notice keeps something.",
            because: "The wall of the spiral pushes both along the axis and around it, always in the same ratio. So a certain mix of the two gains and loses equally much and stays the same.",
          };
        },
        (r) => {
          const m = r.pick([1, 2, 3, 5]), s = r.pick([2, 3, 4, 5, 6]), t = r.pick([2, 3, 4]);
          return {
            question: `${capital(an(m))} kg stone slides without rubbing where V rises by ${s} J on each meter to the east and is the same all along north and south. What does the line with the two ends say about its momentum after ${t} seconds?`,
            right: [`To the east it has ${s * t} kg·m/s less, to the north the same as before`, `A shift ε to the east costs the score ${s} ε in each second, so m v to the east drops by ${s} each second.`],
            wrong: [["It is the same as before in both directions", "To the north it is. But a shift to the east is noticed by V, so there the symmetry is missing.", "momentum-in-one-piece"], [`It has ${s * t} kg·m/s less in both directions`, "V has a slope only to the east. To the north nothing pushes.", "momentum-in-one-piece"], [`To the east it has ${s * t} kg·m/s more, to the north the same as before`, "V rises to the east, and the push goes the way V falls, to the west.", "minus-lost"]],
            solution: ["Shift the whole motion to the north: V stays, so the momentum to the north stays.", `Shift it to the east by ε: V is larger by ${s} ε at each moment, so the score drops by ${s} ε in each second.`, `The line with the two ends: (m v at the end − m v at the start) × ε = −${s} ε × ${t}.`, `So the momentum to the east drops by ${s} × ${t} = ${s * t} kg·m/s.`],
            sense: "Where a symmetry is missing, the proof tells how fast the momentum goes: by the slope of V in each second. That is the force.",
            because: `Newton says the same. The force is minus the slope of V, −${s} N to the east, and momentum is force times time.`,
          };
        },
        (r) => {
          const [crystal, step] = r.pick([["a crystal of salt", "0.56 billionths of a meter"], ["a copper crystal", "0.26 billionths of a meter"], ["a long row of equal bumps in the ice", "exactly one meter"]] as const), thing = crystal.includes("ice") ? "A puck glides" : "An electron flies";
          return {
            question: `${thing} through ${crystal}. The pattern repeats after ${step}, but not after a smaller shift. Is its momentum kept, as it would be in empty space?`,
            right: ["No, because small shifts are noticed", "The proof needs a shift that may be as tiny as you like. This pattern goes unnoticed only for whole steps."],
            wrong: [["Yes, because the pattern looks the same after a shift", "Only after a whole step. For a tiny shift V changes, and the proof rests on tiny shifts.", "one-example-only"], ["Yes, on average the bumps push forward as much as back", "On average perhaps, but at each moment they push, and the momentum goes up and down.", "wrong-average"]],
            solution: ["For the proof we shifted the path by a tiny ε, so tiny that only the part in proportion to ε counts.", "Here a tiny shift brings the thing to places with another V. So the score does change.", "The symmetry with whole steps is there, but it is not enough to keep the momentum itself."],
            sense: "Something weaker is left of it, and you will meet it again with electrons in crystals: the momentum is kept up to certain fixed portions.",
            because: "Between two bumps V has a slope, and a slope is a push. Whatever is pushed does not keep its momentum.",
          };
        },
        (r) => {
          const [source, what] = r.pick([["a very long, straight, charged wire", "wire"], ["a very long, straight, charged copper pipe", "pipe"], ["a very long, straight, charged thread", "thread"]] as const);
          return {
            question: `An electron flies around near ${source}, which stays in place. What is kept?`,
            right: [`Its energy, its momentum along the ${what}, and its angular momentum about it`, `Later, farther along, turned about the ${what}: V notices none of the three.`],
            wrong: [["Only its energy, since the electron is pulled all the time", `The pull points straight toward the ${what}. It has no part along it and no lever arm about it.`, "momentum-in-one-piece"], [`Its energy and its whole momentum, since the ${what} stays in place`, `Toward the ${what} and away from it the pull changes the momentum all the time. Only the part along it is safe.`, "momentum-in-one-piece"]],
            solution: ["Go through the changes one by one.", `A delay: the ${what} stays as it is, so V does not look at the clock. The energy is kept.`, `A shift along the ${what}: it is the same all along. That part of the momentum is kept.`, `A turn about the ${what}: the distance stays. The angular momentum about it is kept.`, "A shift away from it: the distance changes, V notices. That part of the momentum is not kept."],
            sense: "Three symmetries, three things that stay. For a single charged ball there would be no kept momentum, but more axes to turn about.",
            because: `The pull always points straight at the ${what}. So it can speed the electron up only toward it, never along it, and it has nothing to turn it with.`,
          };
        },
      ],
    }),
  },
  {
    id: "own-time", name: "The longest own time",
    spot: "Something moves fast, or for long, and its own clock is asked, or a score of −m c² times its own time.",
    teach: [
      "Give everybody on Earth a stopwatch, and let two friends start theirs together. One stays on the sofa. The other flies off, turns around and comes back. They hold the watches side by side, and the traveler's shows less. Nothing is wrong with either watch. Each one has honestly counted the time along its own path, as a car's meter counts the kilometers along its own road.",
      "How much less? In each bit of time the moving watch counts only the share √(1 − v²/c²). At 0.6 of the speed of light, 0.6² is 0.36, 1 − 0.36 is 0.64, and the root is 0.8. So of 10 years it counts 8.",
      "With roads the straight one is the shortest. With clocks it is the other way around: the straight, even motion has the longest own time, and every detour and every hurry makes it shorter. That is the principle for a free particle. The minus in S = −m c² × own time turns \"longest\" into \"least\".",
      "For slow things the loss is tiny: v²/(2 c²) of the time. But it is this tiny loss, multiplied by the enormous m c², that gives the energy of motion ½ m v² in the score.",
    ],
    see: {
      demo: { plot: "spacetime", params: { v: 0.6 } },
      guess: "Somebody flies past you at 0.6 of the speed of light. When their clock has counted 1 year, how much has yours counted: more, less or the same? Read it off, then set the speed to 0.8.",
      saw: "At 0.6 yours reads 1.25 years, and 1 / 1.25 is 0.8. At 0.8 it reads 1.67 years, and 1 / 1.67 is 0.6. The moving clock always counts less, and the closer to the speed of light, the more is missing.",
    },
    plan: [
      "Cut the trip into parts with a steady speed. For each part: its time by the clock that stayed, and its speed in shares of c.",
      "Square the speed, take it away from 1, and take the root.",
      "Multiply the time of the part by this root. That is its own time.",
      "Add up the parts. The result must be less than the time that has passed at home.",
      "For slow things use the short cut: the clock loses v²/(2 c²) of the time.",
    ],
    say: {
      ask: "Why does a free particle go straight and evenly, if you look at it with its own clock?",
      points: ["The score is −m c² times its own time", "Because of the minus, the least score is the longest own time", "Each speed makes its own clock count less, and high speeds far more so", "A detour or a hurry needs higher speeds, so it loses own time"],
      model: "Its score is minus m c² times what its own clock shows. So the best path is the one on which its clock shows the most. Moving makes the clock count less, and the loss grows quickly with the speed. If it took a detour, or first dawdled and then hurried, it would need higher speeds on the way and would lose own time. So the most is left when it goes straight and at one steady speed.",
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
            right: { value: T, why: `Its clock counts only √(1 − ${num(b)}²) = ${num(g)} of the time at home. So at home it is ${num(t)} / ${num(g)} = ${num(T)} years.` },
            wrong: [
              { value: t * g, why: "You multiplied. But the traveler's clock is the one that counts less, so at home more must have passed.", mistake: "turned-over", work: [`${num(t)} × ${num(g)} = ${num(t * g)}`] },
              { value: t, why: "A clock on a fast trip counts less than one that stays. The two do not agree when they meet again.", mistake: "one-time-for-all", work: [`${many(t, "year")} for everybody`] },
              { value: t / (g * g), why: `The root was forgotten. ${num(g * g)} is 1 − v²/c², and its root is ${num(g)}.`, mistake: "stopped-early", work: [`${num(t)} / ${num(g * g)} = ${num(t / (g * g))}`] },
            ],
            typed: { unit: "years", hint: "Which share of the time at home does the moving clock count? And which of the two clocks is known here?" },
            solution: [`The moving clock counts the share √(1 − v²/c²) = √(1 − ${num(b * b)}) = ${num(g)}.`, `So ${num(t)} = ${num(g)} × (time at home).`, `Time at home: ${num(t)} / ${num(g)} = ${num(T)} years.`],
            sense: "More has passed at home, as it must be: the one who stays shows the most time.",
            proof: () => solve((q) => lightClock(b, q) - t, t, 60 * t),
          };
        }
        const T = r.pick([2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]);
        return {
          question: `${thing} leaves, flies at ${num(b)} of the speed of light all the time, turns around and comes back ${T} years later by the clocks at home. How many years does its own clock show?`,
          right: { value: T * g, why: `The moving clock counts the share √(1 − ${num(b)}²) = ${num(g)}: ${T} × ${num(g)} = ${num(T * g)} years.` },
          wrong: [
            { value: T, why: "Time is not the same for everybody. The clock that travels counts less, and at such speeds much less.", mistake: "one-time-for-all", work: [`${T} years are ${T} years`] },
            { value: T * (1 - b), why: `You took ${num(b)} itself away from 1. It has to be squared first, and at the end comes a root.`, mistake: "grows-evenly", work: [`${T} × (1 − ${num(b)}) = ${num(T * (1 - b))}`] },
            { value: T * (1 - b * b), why: `The root is missing. 1 − ${num(b)}² is ${num(1 - b * b)}, and its root is ${num(g)}.`, mistake: "stopped-early", work: [`${T} × ${num(1 - b * b)} = ${num(T * (1 - b * b))}`] },
            { value: T / g, why: "You divided. The clock that travels must show less, not more.", mistake: "turned-over", work: [`${T} / ${num(g)} = ${num(T / g)}`] },
          ],
          typed: { unit: "years", hint: "Square the speed, take it away from 1, take the root. That is the share that the moving clock counts." },
          solution: [`Square the speed: ${num(b)}² = ${num(b * b)}. Take it away from 1: ${num(1 - b * b)}.`, `The root is ${num(g)}. Out and back alike, the clock counts this share of the time.`, `${T} × ${num(g)} = ${num(T * g)} years.`],
          sense: "Less than at home, but more than zero. Only light itself would show no time at all.",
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
              { value: T, why: "That is the time by the clocks at home. The clock on board counts less.", mistake: "one-time-for-all", work: [`${num(both ? 2 * d : d)} / ${num(b)} = ${num(T)}`] },
              ...(both ? [{ value: (T * g) / 2, why: "That is one way only. The way back takes just as long.", mistake: "stopped-early", work: [`${num(d)} / ${num(b)} × ${num(g)} = ${num((T * g) / 2)}`] }] : []),
              { value: T / g, why: "You divided by the root. The clock on board must show less than ours, not more.", mistake: "turned-over", work: [`${num(T)} / ${num(g)} = ${num(T / g)}`] },
              { value: T * g * g, why: "The root is missing: you multiplied by 1 − v²/c² itself.", mistake: "stopped-early", work: [`${num(T)} × ${num(g * g)} = ${num(T * g * g)}`] },
            ],
            typed: { unit: "years", hint: "First the time by our clocks: distance divided by speed. A light-year divided by the speed of light is one year." },
            solution: [`The way is ${both ? `2 × ${num(d)} = ${num(2 * d)}` : num(d)} light-years. At ${num(b)} of the speed of light that takes ${num(T)} years by our clocks.`, `The clock on board counts √(1 − ${num(b)}²) = ${num(g)} of it.`, `${num(T, 4)} × ${num(g, 4)} = ${num(T * g)} years.`],
            sense: b > 0.72 ? `It counts fewer years than there are light-years, and yet nothing went faster than light. From on board the distance is shorter.` : "Light itself needs one year for each light-year by our clocks, and the ship needs longer.",
            // Another way: seen from on board, the distance is shorter by the same root, and it rushes by at the same speed.
            proof: () => ((both ? 2 : 1) * d * solve((s) => s * s - (1 - b * b), 0, 1)) / b,
          };
        }
        const [thing, v, hours, unit, scale] = r.pick([["An airliner", 250, [5, 8, 10, 12, 14], "nanoseconds", 1e9], ["The space station", 7660, [12, 24, 48, 72], "microseconds", 1e6], ["A satellite of the positioning system", 3870, [12, 24, 48], "microseconds", 1e6], ["A racing car", 90, [2, 3, 4, 24], "nanoseconds", 1e9], ["An express train", 80, [2, 3, 5, 6], "nanoseconds", 1e9], ["A satellite in a high orbit", 3070, [24, 48, 72], "microseconds", 1e6], ["A supersonic airliner", 600, [1, 2, 3], "nanoseconds", 1e9]] as const);
        const h = r.pick(hours), T = h * 3600, loss = (T * v * v) / (2 * 9e16) * scale;
        return {
          question: `${thing} goes at ${num(v)} m/s for ${many(h, "hour")}. How much time does a clock on board lose because of this speed, in ${unit}? For slow things it loses v²/(2 c²) of the time. Take c² = 9 × 10¹⁶.`,
          right: { value: loss, why: `${num(v)}² / (2 × 9 × 10¹⁶) = ${num((v * v) / 1.8e17)}, and that share of ${num(T)} s is ${num(loss)} ${unit}.` },
          wrong: [
            { value: loss * 2, why: "The 2 below the line was forgotten. The root halves such a small change.", mistake: "stopped-early", work: [`${num(v)}² / (9 × 10¹⁶) × ${num(T)} s = ${num(2 * loss)} ${unit}`] },
            { value: loss / 3600, why: "The hours went in without being turned into seconds.", mistake: "units-slip", work: [`${num((v * v) / 1.8e17)} × ${h} = ${num(loss / 3600 / scale)}`, `taken as seconds, that is ${num(loss / 3600)} ${unit}`] },
            { value: loss * 1000, why: `A power of ten slipped. ${unit === "microseconds" ? "There are a million microseconds in a second" : "There are a billion nanoseconds in a second"}.`, mistake: "units-slip", work: [`${num(loss / scale)} s taken as ${num(loss * 1000)}`] },
          ],
          typed: { unit, hint: "First the share v²/(2 c²). Then multiply it by the time in seconds, and change the unit at the end." },
          solution: [`Square the speed: ${num(v)}² = ${num(v * v, 5)}. Divide by 2 c² = 1.8 × 10¹⁷: the share is ${num((v * v) / 1.8e17)}.`, `${many(h, "hour")} are ${num(T)} seconds.`, `${num((v * v) / 1.8e17)} × ${num(T)} = ${num(loss / scale)} s, which is ${num(loss)} ${unit}.`],
          sense: unit === "microseconds" ? "Tiny, but the clocks of satellites notice it. Up there the weaker gravity also makes them run faster, and both are allowed for." : "Nobody on board feels it, but the best clocks can show it.",
          proof: () => { const s = (v * v) / 9e16; let share = 0; for (let k = 1, term = s / 2; k < 4; k++) { share += term; term *= (s * (2 * k - 1)) / (2 * k + 2); } return share * T * scale; },
        };
      }
      if (r.chance(0.55)) {
        const [a, b] = r.pick([[0, 0.6], [0, 0.8], [0.28, 0.96], [0.6, 0.8], [0, 0.96], [0.28, 0.6], [0.28, 0.8], [0.6, 0.96], [0.8, 0.96]] as const), T = r.pick([4, 6, 8, 10, 12, 16, 20]), t = (T / 2) * (own(a) + own(b)), mid = (a + b) / 2, even = T * own(mid), swap = r.chance(0.5), [first, second] = swap ? [b, a] : [a, b], lost = r.chance(0.4), tell = (x: number) => (x ? `flies at ${num(x)} c` : "floats at rest");
        if (Math.abs(even - t) < 0.02 * T) return null;
        return {
          question: `By our clocks a ship has ${T} years to get to a far-off buoy. For the first ${T / 2} years it ${tell(first)}, for the last ${T / 2} years it ${tell(second)}, always straight ahead. ${lost ? "How much less does its own clock count than on the steady trip that takes just as long?" : "How many years does its own clock count?"}`,
          right: { value: lost ? even - t : t, why: `The halves count ${num((T / 2) * own(first))} and ${num((T / 2) * own(second))} years, together ${num(t)}.${lost ? ` A steady trip at ${num(mid)} c counts ${T} × ${num(own(mid))} = ${num(even)}.` : ""}` },
          wrong: lost ? [
            { value: t, why: "That is what its clock counts. The question is how much less that is than on the steady trip.", mistake: "stopped-early", work: [`${num((T / 2) * own(first))} + ${num((T / 2) * own(second))} = ${num(t)}`] },
            { value: T - t, why: "You compared with the clocks that stayed at home. The question compares with the steady trip.", mistake: "turned-over", work: [`${T} − ${num(t)} = ${num(T - t)}`] },
            { value: 0, why: "Both trips have the same average speed. But the loss goes with the square, so the uneven trip loses more.", mistake: "wrong-average", work: [`Average speed ${num(mid)} c both times, so no difference`] },
          ] : [
            { value: even, why: `You used the average speed, ${num(mid)} c. That is the own time of the steady trip, and it is longer.`, mistake: "wrong-average", work: [`${T} × √(1 − ${num(mid)}²) = ${num(even)}`] },
            { value: 2 * t, why: `You let each speed last for all ${T} years. Each lasts for its own ${T / 2}.`, mistake: "whole-for-part", work: [`${T} × ${num(own(first))} + ${T} × ${num(own(second))} = ${num(2 * t)}`] },
            { value: T, why: "The clock on board does not count along with ours. Whenever it moves, it counts less.", mistake: "one-time-for-all", work: [`${T} years are ${T} years`] },
          ],
          typed: { unit: "years", hint: "Take the two halves one by one, each with its own root. Do not average the speeds." },
          solution: [`First half: √(1 − ${num(first * first)}) = ${num(own(first))}, for ${T / 2} years. That counts ${num((T / 2) * own(first))}.`, `Second half: √(1 − ${num(second * second)}) = ${num(own(second))}, for ${T / 2} years. That counts ${num((T / 2) * own(second))}.`, `Together ${num((T / 2) * own(first))} + ${num((T / 2) * own(second))} = ${num(t)} years.`, lost ? `The steady trip at ${num(mid)} c counts ${T} × ${num(own(mid))} = ${num(even)} years. The difference is ${num(even - t)}.` : `For comparison: a steady trip at ${num(mid)} c would count ${num(even)} years, which is more.`],
          sense: "The steady trip has the longest own time. That is why a free particle takes it.",
          proof: () => { const sum = area((q) => Math.sqrt(1 - (q < T / 2 ? first : second) ** 2), 0, T, 2000); return lost ? area(() => Math.sqrt(1 - mid * mid), 0, T, 10) - sum : sum; },
        };
      }
      const [thing, m, vs] = r.pick([["stone", 1, [10, 20, 30]], ["car", 1000, [10, 20, 30]], ["cyclist", 80, [5, 8, 10]], ["bullet", 0.01, [500, 800, 1000]], ["runner", 60, [5, 8]], ["arrow", 0.02, [50, 60]], ["ball", 0.5, [10, 20, 30]]] as const), v = r.pick(vs), T = r.pick([2, 3, 4, 5, 8, 10, 20]), extra = 0.5 * m * v * v * T;
      if (extra > 3e6) return null;
      return {
        question: `The score of a free particle is −m c² × (its own time). ${capital(an(m))} kg ${thing} moves at ${num(v)} m/s for ${T} seconds by our clocks. By how much is its score larger than if it had stayed at rest for these ${T} seconds?`,
        right: { value: extra, why: `Its clock counts v²/(2 c²) of the time less. Times m c² the c² cancels, and ½ m v² × ${T} = ${num(extra)} J·s is left.` },
        wrong: [
          { value: extra / T, why: "That is the energy of motion, in joules. The score adds it up over the time.", mistake: "stopped-early", work: [`½ × ${num(m)} × ${num(v)}² = ${num(extra / T)} J`] },
          { value: 2 * extra, why: "The ½ was lost. The root of 1 − s falls only by s/2 when s is small.", mistake: "grows-evenly", work: [`${num(m)} × ${num(v)}² × ${T} = ${num(2 * extra)}`] },
          { value: 0, why: "Its clock really counts a bit less than ours. The bit is tiny, but m c² in front of it is enormous.", mistake: "one-time-for-all", work: ["Its clock shows the same, so there is no difference"] },
        ],
        typed: { unit: "J·s", hint: "How much less does its clock count? For slow things v²/(2 c²) of the time. Multiply by m c²." },
        solution: [`At rest its clock counts ${T} s, and the score is −m c² × ${T}.`, `In motion it counts v²/(2 c²) × ${T} s less.`, "The score is minus m c² times the own time. Less own time makes it larger, by m c² × v²/(2 c²) × the time.", `c² cancels: ½ m v² × ${T} = ½ × ${num(m)} × ${num(v)}² × ${T} = ${num(extra)} J·s.`],
        sense: "So the old energy of motion is what the slow clock costs. Without the factor m c² nobody would ever notice it.",
        proof: () => { const s = (v / 3e8) ** 2, lossOfTime = (s / (1 + Math.sqrt(1 - s))) * T; return m * 9e16 * lossOfTime; },
      };
    },
  },
  {
    id: "charge-score", name: "Electric and magnetic pushes from one score", concept: true,
    spot: "A charge is at rest or moves where there is a voltage φ or a vector potential A, and you are asked for the push, or for the piece of the score that makes it.",
    teach: [
      "The score of a charge has three pieces, like a bill with three lines. The first is for its motion, −m c² √(1 − v²/c²). The second is for where it is, −q φ. The third is for the way it moves along A, q v·A. A push is always what a small bend of the path does to this bill.",
      "The second line is easy. Move the charge a bit up the voltage hill, and it costs more. So it is pushed downhill, as a ball is.",
      "The third line has a surprise. Let a charge of 1 coulomb sit still. The line shows 0. Now bend its path: move it 1 cm to the east and later back again. On the way out it runs along A and gains, on the way back it runs against A and loses. If A has stayed the same, the two cancel. But if A has grown meanwhile, the way back costs more than the way out has brought. So the score notices the bend, and that is a push, on a charge at rest.",
      "If the charge moves, it can also run into places where A is different. That gives the push across the motion. So the electric field of a transformer and the magnetic push on a moving charge come out of one and the same line, q v·A.",
    ],
    see: {
      demo: { plot: "coilpotential", params: { a: 3 } },
      guess: "A long coil has a radius of 3 cm, and a charge rests 6 cm from its axis. The graph shows B and A at each distance. Is there any B at the charge? Is there any A? What will the charge feel when the current in the coil is switched off?",
      saw: "At 6 cm B is zero, but A is half as large as at the edge of the coil. While the current dies away, A shrinks there, and −q × (rate of change of A) is a push. It drives the charge around the coil, in the direction in which A pointed.",
    },
    plan: [
      "Write down the three pieces: motion, −q φ and q v·A.",
      "Does φ differ from place to place? Then there is a push of −q × (slope of φ).",
      "Does A change with time at the place of the charge? Then there is a push of −q × (rate of change of A), even at rest.",
      "Does the charge move, and does A differ from place to place in the way of a whirl? Then there is a push across the motion, q v × B.",
      "Never ask only how large a piece is. Ask what a small bend does to it.",
    ],
    say: {
      ask: "The piece q v·A is zero for a charge at rest. How can it push such a charge?",
      points: ["A push is what a small bend does to the score", "A bend gives the charge a small speed, out and back again", "If A changes between the way out and the way back, the two do not cancel", "What is left is −q times the rate of change of A"],
      model: "Being zero now does not matter. A push shows in what a small bend does to the score. If I move the charge a little and later bring it back, it has a small speed both times, and that speed goes with A. If A stays the same, out and back cancel. If A grows in between, they do not. What is left is minus q times the rate of change of A, and that is a push.",
    },
    step: "Where the sideways push comes from",
    before: { lesson: "maxwells-equations", what: "E = −(slope of φ) − (rate of change of A), and B as the circling of A" },
    make: fromCases({
      1: [
        (r) => {
          const [scene, verb] = r.pick([["An electron rests beside a coil. The current in the coil is switched on", "grows"], ["A charge rests outside a long coil. The current in the coil is switched off", "shrinks"], ["The electrons in the second coil of a transformer are not drifting yet. The current in the first coil begins to rise", "grows"], ["A charged speck of dust hangs still beside an electromagnet. The magnet is turned off", "shrinks"]] as const);
          return {
            question: `${scene}, so A ${verb} at the place of the charge. φ is zero everywhere. Is the charge pushed?`,
            right: ["Yes, by −q × (rate of change of A), out of the piece q v·A", `A ${verb}. A bend that goes out and comes back meets two different A, and so the score notices it.`],
            wrong: [["No, because q v·A is zero as long as v is zero", "On the path itself it is. But the bend gives the charge a little speed, and that goes with A.", "at-rest-no-push"], ["No, because magnetism pushes only charges that move", "That is so for B. But a changing A is an electric field, and that pushes charges at rest too.", "at-rest-no-push"]],
            solution: ["Bend the path: the charge gets a small speed along A, and q v·A changes by q A × (rate of the bend).", "Shift the rate over from the bend to A. That leaves −q × (rate of change of A) × (bend).", `A ${verb} here, so this is not zero. It is a push, although the charge is at rest.`],
            sense: "Every transformer and every charging pad lives on this push.",
            because: "In the last lesson the same thing was called E = −(rate of change of A). An electric field pushes every charge, whether it moves or not.",
          };
        },
        (r) => {
          const scene = r.pick(["An electron rests between two charged plates", "A charged drop of oil is held between two plates at different voltages", "A proton rests near a charged ball", "A charged grain of pollen rests near a charged flower"]);
          return {
            question: `${scene}. There is no magnet and no current near, and yet the charge is pushed. Which piece of the score makes this push?`,
            right: ["−q φ, because φ is different from place to place", "A small bend brings the charge to another voltage, and the score notices it."],
            wrong: [["q v·A, because that is the piece with the field in it", "There is no A here, for no current runs. φ holds a field too, the one that charges make.", "one-example-only"], ["None, because the charge is at rest", "The piece −q φ needs no speed. It depends on where the charge is, like the energy of height.", "at-rest-no-push"]],
            solution: ["Go through the pieces. No current and no magnet means no A.", "The piece for motion gives m a, as always. It is not a push.", "−q φ changes when the charge is moved to another voltage. So it gives a push of −q × (slope of φ)."],
            sense: "It is the ball on the hill once more, with q φ in the place of m g x.",
            because: "A push on a charge at rest near other charges at rest is Coulomb's push, and that has always come from the slope of the voltage.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} asks why the magnetic piece of the score needs a v in it, while −q φ needs none. What is the best answer?`,
            right: ["Because the magnetic push is zero for a charge that sits in a steady field, and grows with its speed", "A piece without v would push a charge at rest as well, however steady everything is. That is what φ does."],
            wrong: [["Because a magnetic field makes a charge faster", "It never does. It pushes across the motion and only turns it. Making it faster is what an electric field does.", "one-example-only"], ["Because every piece of a score must have a speed in it, as ½ m v² does", "The energy of height has none, and neither has −q φ.", "one-example-only"]],
            solution: ["Think of what you know about the push of a steady magnet: at rest there is none, and twice as fast means twice the push.", "So the piece must grow evenly with v.", "v and A are arrows and the score is a number. The plainest number from two arrows is the dot product, v·A."],
            sense: "Whether the guess is right was then tested: bend the path, and out comes q (E + v × B).",
            because: "Take v out, and the piece would be a second φ. Two pieces of the same kind could never give a push that turns with the motion.",
          };
        },
        (r) => {
          const what = r.pick(["an electron in a television tube at a tenth of the speed of light", "a slow ion in a gas", "a charged drop of rain", "a proton that drifts at 1,000 m/s"]);
          return {
            question: `For ${what} the first piece may be written in the old way. What is the score then, for each bit of time?`,
            right: ["½ m v² − q φ + q v·A", "The energy of motion, minus the potential energy, plus the magnetic piece. The fixed −m c² may be left out."],
            wrong: [["½ m v² + q φ + q v·A", "q φ is a potential energy, and that stands in the score with a minus.", "minus-lost"], ["½ m v² − q φ, because magnetism is only for fast things", "The push q v B is there at every speed. Motors run on electrons that drift more slowly than a snail.", "one-example-only"]],
            solution: ["For slow things −m c² √(1 − v²/c²) is very nearly −m c² + ½ m v².", "−m c² is the same for every path, so it does not change the winner. Leave it out.", "The two other pieces stay as they are: −q φ and + q v·A."],
            sense: "Without charge only ½ m v² is left, the score of the free puck.",
            because: "Bend this score, and you get m a = q (E + v × B), just what slow charges are known to do.",
          };
        },
      ],
      2: [
        (r) => {
          const q = r.pick([1, 2, 3, 4]), rate = r.pick([2, 3, 4, 5]), way = r.pick(["east", "north", "west", "south"] as const), back = { east: "west", west: "east", north: "south", south: "north" }[way], grows = r.chance(0.6), dir = grows ? back : way, wrongDir = grows ? way : back;
          return {
            question: `A charge of +${q} C is at rest. At its place A points ${way} and ${grows ? "grows" : "shrinks"} by ${rate} tesla-meters each second. φ is the same everywhere. What is the push on the charge?`,
            right: [`${q * rate} N to the ${dir}`, `The push is −q × (rate of change of A). ${grows ? `A grows toward the ${way}, so the push goes the other way.` : `A shrinks, so its change points ${back}, and minus that is ${way}.`}`],
            wrong: [[`${q * rate} N to the ${wrongDir}`, "The size is right. But in front of the rate of change of A stands a minus. It came in when the rate was shifted over from the bend.", "minus-lost", [`${q} × ${rate} = ${q * rate}, to the ${wrongDir}`]], ["None, because the charge is at rest", "The bend gives it a small speed, and that is enough for q v·A to notice that A changes.", "at-rest-no-push"]],
            solution: ["φ has no slope, so −q φ makes no push.", "q v·A gives −q × (rate of change of A).", `The rate of change of A is ${rate} each second, pointing ${grows ? way : back}.`, `So the push is ${q} × ${rate} = ${q * rate} N, pointing the opposite way, to the ${dir}.`],
            sense: "The minus is Lenz's rule: the push works against what is being built up or taken away.",
            because: `In the last lesson E was −(slope of φ) − (rate of change of A). That is ${rate} V/m to the ${dir} here, and the force is q E.`,
          };
        },
        (r) => {
          const speed = r.pick(["a million", "ten million", "5,000", "300"]), size = r.pick([2, 5, 10, 40]);
          return {
            question: `In some region A is ${size} tesla-meters everywhere, all arrows alike, and it stays like that. φ is the same everywhere. A charge flies through at ${speed} m/s, along A. What pushes it?`,
            right: ["Nothing at all", "A does not change with time, and it is no different anywhere the charge gets to. So no bend is noticed."],
            wrong: [["A push of q v A forward", "That is the piece itself, not a push. A push is what a bend does to it. Here every detour out and back again cancels.", "stopped-early"], ["A push across its motion, as always in magnetism", "For that A would have to differ from place to place like a whirl. Arrows that are all alike have no B.", "one-example-only"]],
            solution: ["The electric field is −(slope of φ) − (rate of change of A). Both are zero.", "The magnetic field is how much A circles. Arrows that are all alike do not circle.", "So there is neither E nor B, and no push. The charge flies straight on."],
            sense: "A large A alone means nothing. It has to change, in time or from place to place.",
            because: "Added up along the path, q v·A gives q A times the distance along A from start to end. That is the same for every path between the two ends, so it favors none.",
          };
        },
        (r) => {
          const what = r.pick(["A proton", "An electron", "A helium ion"]), slope = r.pick([2, 3, 5]);
          return {
            question: `${what} flies along x. Ax, the part of A along x, grows by ${slope} on each meter along x, but it does not change with time. φ is zero. The charge sees a larger and larger Ax. Does that make it faster or slower?`,
            right: ["Neither: two changes in the score cancel", "Bent forward, the charge meets a larger Ax. But the shifted rate brings the same amount with a minus."],
            wrong: [["Slower, because it sees A grow, and that pushes with −q × (rate of change)", "That is one of two pieces. The other one, from the changed place, is just as large and has a plus.", "stopped-early"], ["Faster, because a magnetic field drives charges forward", "It never does. A steady magnet can only turn a charge, not speed it up.", "one-example-only"]],
            solution: [`Bend the path forward by η. First, the place: Ax is larger there by ${slope} η, which adds q v × ${slope} × η.`, `Second, the speed: shift the rate over. The charge sees Ax grow by v × ${slope} each second, which adds −q v × ${slope} × η.`, "Together they are zero.", "What would be left is only −q × (change of Ax with time), and here A is steady."],
            sense: "So no magnet that stands still can ever make a particle faster. Accelerators need electric fields for that.",
            because: "Such an A has no whirl in it, so there is no B, and nothing changes with time, so there is no E. Without E and B there is no push.",
          };
        },
        (r) => {
          const [b, g] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]] as const);
          return {
            question: `A particle flies at ${b} of the speed of light. Bend the first piece of its score, −m c² √(1 − v²/c²). What stands in the place where m v stood for slow things?`,
            right: [`m v / ${g}, its true momentum`, `The root is √(1 − ${b}²) = ${g}, and it comes in below the line.`],
            wrong: [[`m v × ${g}, because its clock runs slow`, "The root stands in the score itself. But by bending it moves below the line, because the change of a root is divided by the root.", "turned-over"], ["m v, as for a ball", "That is right only for slow things. The score for fast things is another one, so its bend is too.", "one-example-only"]],
            solution: ["v² changes by 2 v w, so the inside of the root falls by 2 v w/c².", "The root falls by that, divided by twice the root.", `Times −m c² this is a gain of m v w / √(1 − v²/c²) = m v w / ${g}.`, `So p = m v / ${g} stands where m v stood.`],
            sense: `It is ${num(1 / g)} times as large as m v. The closer to the speed of light, the harder a particle is to turn.`,
            because: "Experiments with fast electrons in magnets show just this: their paths are straighter than m v alone would allow, by exactly this factor.",
          };
        },
      ],
      3: [
        (r) => {
          const q = r.pick([1, 2, 3]), v = r.pick([2, 3, 4, 5]), s = r.pick([0.5, 1, 2, 3]), grows = r.chance(0.6), F = q * v * s;
          return {
            question: `A charge of +${q} C flies along x at ${v} m/s. Ay, the part of A along y, ${grows ? "grows" : "falls"} by ${num(s)} on each meter along x. Ax and φ are zero, and nothing changes with time. What push does the piece q v·A give?`,
            right: [`${num(F)} N along ${grows ? "−y" : "+y"}`, `The charge sees Ay change by ${v} × ${num(s)} = ${num(v * s)} each second. The push is −q times that, along y.`],
            wrong: [[`${num(F)} N along ${grows ? "+y" : "−y"}`, "The size is right, but the minus from shifting the rate got lost.", "minus-lost", [`${q} × ${v} × ${num(s)} = ${num(F)}`]], ["None, because A does not change with time", "At a fixed place it does not, that is true. But the charge runs into places where A is different, so it does see A change.", "stopped-early"], [`${num(F)} N along x, forward`, "You took the slope of Ay for a slope of V, which pushes along itself. Here it is a bend along y that brings Ay into play. So the push is along y, across the motion.", "one-example-only"]],
            solution: ["Bend the path along y. The charge gets a small speed along y, and that goes with Ay.", "Shift the rate over: the push along y is −q × (rate at which the charge sees Ay change).", `It covers ${v} m each second, and Ay ${grows ? "grows" : "falls"} by ${num(s)} on each meter. So it sees Ay change by ${num(grows ? v * s : -v * s)} each second.`, `The push is −${q} × ${grows ? num(v * s) : `(${num(-v * s)})`} = ${num(grows ? -F : F)} N along y.`],
            sense: `The old rule says the same. B is the whirl of A, ${num(s)} T here, and q v B = ${q} × ${v} × ${num(s)} = ${num(F)} N, across the motion.`,
            because: `Ride along with the charge. For you it is at rest, and Ay changes by ${num(v * s)} each second. A charge at rest is pushed by −q × (rate of change of A).`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["the slope of some landscape ψ that stands still", "the slope of a steady landscape ψ"]);
          return {
            question: `${who} adds to A ${what}. The sum of v·∇ψ over a path is ψ at the end minus ψ at the start. What happens to the scores of all paths between two fixed ends, and to the winner?`,
            right: ["All scores change by the same amount, so the same path wins", "q times (ψ at the end − ψ at the start) knows nothing of the way in between."],
            wrong: [["Each path gets another change, so another path wins", "Slopes added up along a way give the difference between the two ends. The way does not matter.", "ends-forgotten"], ["The winner changes, although B stays the same", "The winner is the path with the right pushes. If E and B stay, the pushes stay, and so does the path.", "two-laws"]],
            solution: ["The new piece is q v·∇ψ, added up over the time. v times a bit of time is a step along the path.", "So it adds up the slope of ψ, step by step. That gives the whole rise, ψ(end) − ψ(start).", "Both ends are fixed, so this is the same number for every path.", "If all scores shift by the same number, the order stays, and so does the winner."],
            sense: "This is the free choice of A from the last lesson, seen from the side of the score.",
            because: "The arrows of quantum mechanics show it as well: all of them turn by the same extra angle, and the length of their sum does not change.",
          };
        },
        (r) => {
          const [what, where] = r.pick([["An electron", "between the poles of a steady magnet"], ["A proton of the solar wind", "through the steady magnetic field of the Earth"], ["A charged particle", "through a cloud chamber with a steady magnetic field"]] as const);
          return {
            question: `${what} flies on a curve ${where}. At the end a mirror sends it exactly back, with the same speed. A thrown ball would now run back along its old path. Will this charge do so too?`,
            right: ["No, it curves off to the other side of its old path", "On the way back v has turned around, and so q v·A has changed its sign. The other pieces have not."],
            wrong: [["Yes, every motion without friction can run backward", "With a V that is so. But the magnetic piece has a plain v in it, and that notices the direction. Only if the current in the magnet were turned around too would it run back.", "one-example-only"], ["Yes, because the score has only the square of the speed in it", "For a ball that is so, and the piece for the motion has the square here too. But the piece q v·A has v itself, and that turns its sign.", "one-example-only"]],
            solution: ["Which pieces of the score notice whether the path is run forward or backward?", "The piece for the motion has v² in it, and −q φ has no v at all. Neither of them notices.", "q v·A has a plain v in it. For the way back it has the opposite sign.", "So the best path back is another one: the charge is again pushed to the same hand as before, and that is the other side of the old curve."],
            sense: "Drive a car with the wheel held to the left. Turn around and drive with the wheel to the left again: you do not come back on your old track.",
            because: "The push is q v × B. With v turned around and B as before the push turns around too, while for running the old curve backward it would have to stay as it was.",
          };
        },
        (r) => {
          const k = r.pick([5, 10, 50, 100]), what = r.pick(["a proton", "an electron", "an ion"]);
          return {
            question: `Somebody counts φ from another zero, so that it is ${k} volts higher everywhere and always. What happens to the path and to the score of ${what}?`,
            right: ["All scores shift by the same amount, and the path stays", `−q × ${k} volts, times the time of the trip. The time is the same for every path.`],
            wrong: [["The path bends, because there is a higher voltage now", `Higher everywhere means no new slope. Only a slope of φ pushes.`, "whole-for-part"], ["The score and the path both stay as they were", "The path does. But the score contains −q φ, and that is another number now.", "stopped-early"]],
            solution: [`−q φ changes by −q × ${k} V at every place and every moment.`, "Added up over the trip that is this number times the time from start to end.", "The time is fixed, so all paths get the same change. The winner stays.", "And a φ that is higher everywhere has the same slopes, so no push has changed."],
            sense: "A bird on a high-voltage line knows it: 100,000 volts everywhere around it do nothing. Only a difference does.",
            because: "In quantum mechanics all arrows would turn by the same extra angle. The chance comes from the length of the sum, and that stays.",
          };
        },
      ],
    }),
  },
  {
    id: "arrows-agree", name: "Whose arrows agree?",
    spot: "Planck's constant comes in: an angle S/ħ, a strip of paths that count, or a chance that comes from several ways.",
    teach: [
      "Imagine a crowd, and everybody holds a clock with one hand. Everyone walks to the same door, each on another way. The hand turns as the action adds up, a full turn for every 6.6 × 10⁻³⁴ joule-seconds. At the door all the hands are laid head to tail. How long the line gets tells the chance.",
      "For a ball the action is about 10³⁵ times ħ. A way that differs by less than the width of an atom already has a hand that points somewhere quite different. So the hands of most walkers point in all directions, and laid head to tail they get nowhere.",
      "Only around one way is it different: where the action is flat. There the neighbors have nearly the same action, so their hands point the same way, and together they make a long line. That strip of ways is what we call \"the path of the ball\".",
      "How wide is the strip? Until the hands are half a turn off, so until the action is larger by π ħ. The extra action goes with the mass and with the square of the distance. So a particle 100 times as heavy has a strip 10 times as narrow.",
    ],
    see: {
      demo: { plot: "actionphase", params: { m: 1 } },
      guess: "For one electron and a flight of 2 seconds the arrows agree out to 16.5 mm on each side. Make the particle four times as heavy. Will the strip be four times narrower?",
      saw: "It goes down to 8.3 mm, so only to half. The extra action goes with the mass and with the square of the distance, and so the width goes with the root of the mass. Far out the arrows flip faster and faster, and the total stops growing.",
    },
    plan: [
      "Find the difference in the action between the two paths, in joule-seconds.",
      "Divide by ħ = 1.05 × 10⁻³⁴. That is the angle in radians. Divide by 6.28 for full turns.",
      "Small against half a turn: the arrows agree. Many turns, different for each neighbor: they cancel.",
      "For a strip: the edge is where the extra action is π ħ. Its width goes with the root of time over mass.",
      "For a chance: lay the arrows head to tail first, and square the length at the end.",
    ],
    say: {
      ask: "If an electron really tries all paths, why does a baseball not do it too?",
      points: ["The baseball does it too: all its paths have arrows", "Its action is enormous compared with ħ", "So paths that differ by next to nothing have arrows in quite different directions, and they cancel", "Only a strip far narrower than an atom is left, and that looks like one path"],
      model: "It does. The rule is the same for both. But the arrow of a path turns by its action divided by h-bar, and for a baseball that is an enormous number. Even two paths that no microscope could tell apart have arrows in quite different directions, so they cancel. Only right around the path with the flat action do they agree, and that strip is so narrow that we see a single line.",
    },
    step: "But how does it know?",
    before: { lesson: "quantum-behavior", what: "that each way has an arrow, and that the chance is the square of the summed arrows" },
    make: (r, level): Made | null => {
      const hbar = 1.05e-34;
      /** Turns an arrow in many small steps and counts how far it has gone. */
      const turned = (extra: number) => { let angle = 0, x = 1, y = 0; const n = 5000, c = Math.cos(extra / hbar / n), s = Math.sin(extra / hbar / n); for (let i = 0; i < n; i++) { const [p, q] = [x * c - y * s, x * s + y * c]; angle += Math.atan2(x * q - y * p, x * p + y * q); [x, y] = [p, q]; } return angle; };
      const particle = r.pick(["an electron", "a neutron", "an atom", "a proton", "a molecule"]);
      if (level === 1) {
        const a = r.pick([0.5, 0.7, 1, 1.4, 2, 2.1, 2.8, 3, 3.5, 4.2, 5, 6.3, 8, 10, 12, 15, 21, 25, 30, 42, 50, 60]), extra = a * 1e-34, angle = extra / hbar, kind = r.int(0, 2), text = `${num(a)} × 10⁻³⁴`;
        if (kind === 0) return {
          question: `Two paths of ${particle} lead from the same start to the same end. Their actions differ by ${text} J·s. By how many radians do their arrows differ? Take ħ = 1.05 × 10⁻³⁴ J·s.`,
          right: { value: angle, why: `The angle is the action divided by ħ: ${num(a)} / 1.05 = ${num(angle)}. The powers of ten cancel.` },
          wrong: [
            { value: angle / (2 * Math.PI), why: "Those are full turns. One turn is 6.28 radians.", mistake: "units-slip", work: [`${num(angle)} / 6.28 = ${num(angle / (2 * Math.PI))}`] },
            { value: a * 1.05, why: "You multiplied by 1.05. The angle is the action divided by ħ.", mistake: "turned-over", work: [`${num(a)} × 1.05 = ${num(a * 1.05)}`] },
            { value: 1.05 / a, why: "Turned over. A larger difference in the action must make a larger angle.", mistake: "turned-over", work: [`1.05 / ${num(a)} = ${num(1.05 / a)}`] },
          ],
          typed: { unit: "radians", hint: "Angle = S/ħ. The same holds for differences: difference of the actions, divided by ħ." },
          solution: ["The angle of an arrow is S/ħ, in radians.", `So the difference of the angles is ${text} / (1.05 × 10⁻³⁴) = ${num(angle)} radians.`],
          sense: `${angle < Math.PI ? "That is less than half a turn, so the two do not cancel yet." : `That is ${num(angle / (2 * Math.PI), 2)} full turns.`}`,
          proof: () => turned(extra),
        };
        if (kind === 1) return {
          question: `The action of one path of ${particle} is larger than that of another by ${text} J·s. By how many full turns is its arrow ahead? Take ħ = 1.05 × 10⁻³⁴ J·s.`,
          right: { value: angle / (2 * Math.PI), why: `The angle is ${num(a)} / 1.05 = ${num(angle)} radians, and one turn is 6.28 of them: ${num(angle / (2 * Math.PI))} turns.` },
          wrong: [
            { value: angle, why: "That is the angle in radians. A full turn is 6.28 of them.", mistake: "units-slip", work: [`${num(a)} / 1.05 = ${num(angle)}`] },
            { value: angle * 2 * Math.PI, why: "You multiplied by 6.28. There are fewer turns than radians, so divide.", mistake: "turned-over", work: [`${num(angle)} × 6.28 = ${num(angle * 2 * Math.PI)}`] },
            { value: angle / Math.PI, why: "3.14 radians are only half a turn. A full one has 6.28.", mistake: "units-slip", work: [`${num(angle)} / 3.14 = ${num(angle / Math.PI)}`] },
          ],
          typed: { unit: "turns", hint: "First the angle in radians, S/ħ. Then: how many radians are one full turn?" },
          solution: [`The angle is ${text} / (1.05 × 10⁻³⁴) = ${num(angle)} radians.`, `One full turn is 2π = 6.28 radians: ${num(angle)} / 6.28 = ${num(angle / (2 * Math.PI))} turns.`],
          sense: "One full turn belongs to 6.6 × 10⁻³⁴ joule-seconds, Planck's constant h itself.",
          proof: () => turned(extra) / (2 * Math.PI),
        };
        const part = r.pick([["a quarter of a turn", 0.25], ["half a turn", 0.5], ["a third of a turn", 1 / 3], ["a full turn", 1], ["two full turns", 2], ["three full turns", 3], ["five full turns", 5], ["one and a half turns", 1.5], ["an eighth of a turn", 0.125], ["ten full turns", 10], ["a sixth of a turn", 1 / 6]] as const), S = part[1] * 2 * Math.PI * 1.05;
        return {
          question: `The arrows of two paths of ${particle} differ by ${part[0]}. How large is the difference of their actions, in units of 10⁻³⁴ J·s? Take ħ = 1.05 × 10⁻³⁴ J·s.`,
          right: { value: S, why: `${num(part[1])} × 6.28 = ${num(part[1] * 2 * Math.PI)} radians, times ħ: ${num(S)} × 10⁻³⁴ J·s.` },
          wrong: [
            { value: part[1] * 1.05, why: "You counted a turn as one radian. A full turn is 6.28 radians.", mistake: "units-slip", work: [`${num(part[1])} × 1.05 = ${num(part[1] * 1.05)}`] },
            { value: (part[1] * 2 * Math.PI) / 1.05, why: "You divided by ħ. The angle is S/ħ, so S is the angle times ħ.", mistake: "turned-over", work: [`${num(part[1] * 2 * Math.PI)} / 1.05 = ${num((part[1] * 2 * Math.PI) / 1.05)}`] },
            { value: part[1] * 360 * 1.05, why: "You used degrees. The rule S/ħ gives radians.", mistake: "units-slip", work: [`${num(part[1] * 360)} × 1.05 = ${num(part[1] * 360 * 1.05)}`] },
          ].filter((w) => Math.abs(w.value - S) > 0.07 * S),
          typed: { unit: "× 10⁻³⁴ J·s", hint: "Turn the angle into radians first. Then solve angle = S/ħ for S." },
          solution: [`${capital(part[0])} is ${num(part[1])} × 2π = ${num(part[1] * 2 * Math.PI)} radians.`, `The angle is S/ħ, so S = ${num(part[1] * 2 * Math.PI)} × 1.05 × 10⁻³⁴ = ${num(S)} × 10⁻³⁴ J·s.`],
          sense: "A flea that jumps has an action some 10²⁵ times larger.",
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
            question: heavy ? `For a certain free ${a} the arrows of neighboring paths agree out to ${w} ${unit} on each side. How far is it for ${an(b)} that is ${num(k)} times as heavy and flies equally long?` : `For a certain free ${a} the arrows of neighboring paths agree out to ${w} ${unit} on each side. How far is it when the same ${b} flies ${num(k)} times as long?`,
            right: { value: out, why: heavy ? `The extra action goes with the mass and with the square of the distance. So the distance goes down by √${num(k)} = ${num(root(k))}.` : `The extra action is 8 m x²/(3 T). With ${num(k)} times the time x² may be ${num(k)} times as large, so x is √${num(k)} = ${num(root(k))} times as large.` },
            wrong: [
              { value: heavy ? w / k : w * k, why: "You let the strip change evenly. The distance stands in the action with its square, so only the root counts.", mistake: "grows-evenly", work: [heavy ? `${w} / ${num(k)} = ${num(w / k)}` : `${w} × ${num(k)} = ${num(w * k)}`] },
              { value: heavy ? w * root(k) : w / root(k), why: heavy ? "The wrong way around. More mass means more action for the same detour, so the arrows part sooner." : "The wrong way around. With more time the same detour is run more slowly and costs less action.", mistake: "turned-over", work: [heavy ? `${w} × ${num(root(k))} = ${num(w * root(k))}` : `${w} / ${num(root(k))} = ${num(w / root(k))}`] },
            ],
            typed: { unit, hint: heavy ? "The edge is where the extra action, 8 m x²/(3 T), has grown to π ħ. If m is larger, how must x change?" : "The edge is where the extra action, 8 m x²/(3 T), has grown to π ħ. If T is larger, how must x change?" },
            solution: ["The arrows agree until the extra action is π ħ. That is a fixed number.", `The extra action of a detour is 8 m x²/(3 T).`, heavy ? `With ${num(k)} times the mass, x² must be ${num(k)} times smaller to give the same.` : `With ${num(k)} times the time, x² may be ${num(k)} times larger for the same.`, `So x changes by √${num(k)} = ${num(root(k))}: ${num(out)} ${unit}.`],
            sense: heavy ? "Go on to a baseball, and the strip becomes narrower than a proton. That is why it has \"a path\"." : "The longer nobody looks, the wider the paths of a free particle spread.",
            proof: () => { const base = strip(1e-29, 1), other = heavy ? strip(1e-29 * k, 1) : strip(1e-29, k); return (w * other) / base; },
          };
        }
        const [say, turn] = r.pick([["a sixth of a turn", 1 / 6], ["a quarter of a turn", 0.25], ["a third of a turn", 1 / 3], ["a full turn", 1], ["one and a quarter turns", 1.25], ["an eighth of a turn", 1 / 8], ["two full turns", 2], ["five sixths of a turn", 5 / 6], ["three eighths of a turn", 3 / 8], ["a twelfth of a turn", 1 / 12]] as const), N = r.pick([50, 60, 80, 100, 120, 150, 200, 250, 300]), S = turn * 2 * Math.PI * 1.05, sum = 2 + 2 * Math.cos(2 * Math.PI * turn), out = N * sum;
        const place = r.pick(["two slits lead to a counter", "two ways through a crystal lead to a counter", "two ways around a hidden wire lead to a counter"]);
        return {
          question: `For electrons ${place}. With only one way open, ${N} of them arrive in a minute, whichever one it is. The actions along the two ways differ by ${num(S)} × 10⁻³⁴ J·s, which turns the arrows apart by ${say}. How many arrive in a minute with both ways open?`,
          right: { value: out, why: `Lay two equal arrows head to tail with ${say} between them. The square of the length is 2 + 2 cos ${num(turn * 360)}° = ${num(sum, 4)}, with 1 for one arrow alone. So ${num(sum, 4)} × ${N} = ${num(out)}.` },
          wrong: [
            { value: 2 * N, why: "You added the numbers, as if each electron took one way and the other did not matter. What adds are the arrows.", mistake: "only-one-path", work: [`${N} + ${N} = ${2 * N}`] },
            { value: 4 * N, why: "That holds when both arrows point the same way. Here they are turned apart.", mistake: "stopped-early", work: [`(1 + 1)² × ${N} = ${4 * N}`] },
            { value: N * root(sum), why: "That goes with the length of the sum. The chance is the square of it.", mistake: "stopped-early", work: [`Length √${num(sum, 4)} = ${num(root(sum))}, times ${N}`] },
            { value: N, why: "Opening the second way changes the number, for the two arrows add.", mistake: "only-one-path", work: ["Each electron takes one way anyhow"] },
          ],
          typed: { unit: "electrons", hint: "Draw one arrow, and at its head the second one, turned by the given angle. How long is the line from the start to the end? Then square." },
          solution: [`The arrows are ${say} apart, which is ${num(turn * 360)} degrees. (Check: ${num(S)} / 1.05 = ${num(S / 1.05)} radians.)`, "Take each arrow as 1 long. The first points along the page, the second has the part cos along it and the part sin across.", `Square of the length: (1 + cos)² + sin² = 2 + 2 cos ${num(turn * 360)}° = ${num(sum, 4)}.`, `One arrow alone stands for ${N}, so both together give ${num(sum, 4)} × ${N} = ${num(out)}.`],
          sense: "It can be anything from 0 to four times as many. Half a turn apart, nobody would arrive at all, with more ways open.",
          proof: () => { const t = 2 * Math.PI * turn; return N * ((1 + Math.cos(t)) ** 2 + Math.sin(t) ** 2); },
        };
      }
      if (r.chance(0.55)) {
        const [thing, m, times, unit, scale] = r.pick([
          ["An electron", 9.11e-31, [1e-9, 4e-9, 1e-8, 2e-8, 5e-8, 1e-7], "micrometers", 1e6], ["A neutron from a reactor", 1.67e-27, [0.001, 0.002, 0.005, 0.01, 0.02], "micrometers", 1e6], ["A sodium atom", 3.8e-26, [0.001, 0.01, 0.1, 0.5], "micrometers", 1e6],
          ["A football molecule of 60 carbon atoms", 1.2e-24, [0.002, 0.005, 0.01, 0.05], "nanometers", 1e9], ["A small virus", 1e-20, [0.01, 0.1, 1], "nanometers", 1e9], ["A grain of dust", 1e-15, [0.1, 1, 10], "nanometers", 1e9],
        ] as const);
        const T = r.pick(times), x = root((3 * Math.PI * hbar * T) / (8 * m)), out = x * scale;
        return {
          question: `${thing} (${num(m)} kg) flies freely for ${T === 1 ? "1 second" : `${num(T)} seconds`}. Out to which distance on each side of the straight path do the arrows still agree, in ${unit}? A smooth detour that reaches x to the side adds 8 m x²/(3 T) to the action, and the edge is where this is π ħ. Take ħ = 1.05 × 10⁻³⁴ J·s.`,
          right: { value: out, why: `x² = 3 π ħ T/(8 m) = ${num(x * x)}, so x = ${num(x)} m, or ${num(out)} ${unit}.` },
          wrong: [
            { value: out / root(Math.PI), why: "You let the arrows be off by only 1 radian. Half a turn is π radians.", mistake: "units-slip", work: [`x² = 3 ħ T/(8 m) = ${num((x * x) / Math.PI)}`, `x = ${num(x / root(Math.PI))} m`] },
            { value: 2 * out, why: "That is the whole strip, both sides together. The question asks for one side.", mistake: "whole-for-part", work: [`2 × ${num(out)} = ${num(2 * out)}`] },
            { value: out * 1000, why: "A power of ten slipped on the way to the small unit.", mistake: "units-slip", work: [`${num(x)} m taken as ${num(out * 1000)} ${unit}`] },
            { value: (out * 8) / 3, why: "The 8 and the 3 changed places somewhere, and then came the root. Solve 8 m x²/(3 T) = π ħ step by step.", mistake: "turned-over", work: [`x² = 8 π ħ T/(3 m) = ${num((x * x * 64) / 9)}`, `x = ${num((x * 8) / 3)} m`] },
          ],
          typed: { unit, hint: "Set 8 m x²/(3 T) = π ħ and solve for x². The root comes last." },
          solution: ["The arrows still agree as long as the extra action is less than π ħ, half a turn.", "At the edge 8 m x²/(3 T) = π ħ, so x² = 3 π ħ T/(8 m).", `x² = 3 × 3.14 × 1.05 × 10⁻³⁴ × ${num(T)} / (8 × ${num(m)}) = ${num(x * x)} square meters.`, `The root is ${num(x)} m, which is ${num(out)} ${unit}.`],
          sense: m > 1e-18 ? "The grain itself is about a thousandth of a millimeter wide, so beside it the strip is next to nothing. Large things have sharp paths." : m > 1e-22 ? "The virus itself is about 25 nanometers wide. So this is somewhere between the electron, whose strip is far wider than itself, and a ball." : "Far wider than the particle itself. That is why such particles can go through two slits at once.",
          proof: () => strip(m, T) * scale,
        };
      }
      const flux = r.pick([0.5, 1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15, 20]), turns = (1.6e-19 * flux * 1e-15) / (2 * Math.PI * hbar), asTurns = r.chance(0.5), angle = turns * 2 * Math.PI;
      return {
        question: `Electrons go around both sides of a hidden coil. Its flux is ${num(flux)} × 10⁻¹⁵ T·m². The piece q v·A of the score adds q times the sum of A along each way, and the two ways together make a loop, around which A adds up to the flux. ${asTurns ? "By how many full turns" : "By how many radians"} does the coil turn the two arrows apart? Take 1.6 × 10⁻¹⁹ C for q and 1.05 × 10⁻³⁴ J·s for ħ.`,
        right: { value: asTurns ? turns : angle, why: `The actions differ by q × flux = ${num(1.6e-19 * flux * 1e-15)} J·s. Divided by ħ that is ${num(angle)} radians${asTurns ? `, or ${num(turns)} turns` : ""}.` },
        wrong: [
          { value: asTurns ? angle : turns, why: asTurns ? "That is the angle in radians. One turn is 6.28 of them." : "Those are full turns. One turn is 6.28 radians.", mistake: "units-slip", work: [asTurns ? `${num(1.6e-19 * flux * 1e-15)} / (1.05 × 10⁻³⁴) = ${num(angle)}` : `${num(angle)} / 6.28 = ${num(turns)}`] },
          { value: 0, why: "The electrons never meet B, that is true. But A is there on both ways, and the score contains A.", mistake: "one-example-only", work: ["No B on their ways, so no difference: 0"] },
          { value: (asTurns ? turns : angle) * 2, why: "You counted the flux once for each way. It belongs to both ways together, for one runs along the loop and the other against it.", mistake: "whole-for-part", work: [`2 × ${num(asTurns ? turns : angle)} = ${num(2 * (asTurns ? turns : angle))}`] },
        ],
        typed: { unit: asTurns ? "turns" : "radians", hint: "The difference of the actions is q times A added up around the whole loop, and that is q times the flux. Then divide by ħ." },
        solution: ["For each way the piece q v·A adds q times the sum of A along that way.", "Take the difference of the two ways. One way there and the other way back make a loop, and around it A adds up to the flux inside.", `So the actions differ by 1.6 × 10⁻¹⁹ × ${num(flux)} × 10⁻¹⁵ = ${num(1.6e-19 * flux * 1e-15)} J·s.`, `Divided by ħ: ${num(angle)} radians.${asTurns ? ` Divided by 6.28: ${num(turns)} turns.` : ""}`],
        sense: "For each full turn the stripes on the screen move over by one whole stripe, though no electron has touched the field.",
        // Another way: walk around the coil on a circle of 1 mm and add up A = flux/(2π r), step by step, turning the arrow as you go.
        proof: () => { const rad = 1e-3, A = (flux * 1e-15) / (2 * Math.PI * rad); let sum = 0; for (let i = 0; i < 1000; i++) sum += (1.602e-19 * A * ((2 * Math.PI * rad) / 1000)) / hbar; return asTurns ? sum / (2 * Math.PI) : sum; },
      };
    },
  },
  {
    id: "good-from-rough", name: "Good answers from rough guesses",
    spot: "A voltage, a current or a drift is only guessed, and the energy or the heat of the guess is compared with the true, lowest value.",
    teach: [
      "Walk around near the lowest point of a wide valley with your eyes closed. You are 10 meters off the right spot, and that is a lot. But your height is off by only a few centimeters, because the ground is so flat there. Who asks for the place gets a poor answer from you. Who asks for the height gets a very good one.",
      "It is the same with fields and currents. The true voltage has the least energy, the true currents make the least heat. Guess the voltage roughly, work out its energy, and the energy is nearly right. In numbers: off by a tenth in the guess, off by about a hundredth in the energy.",
      "And you always know on which side you are. From the lowest point every step leads up. So the energy of a guess is never too small. Of two guesses the one with the lower energy is the better one, and the truth lies lower still, or just there.",
      "Even better: leave a number x open in your guess, work out the energy with x in it, and then choose the x that makes it least. The guess repairs itself.",
    ],
    see: {
      demo: { plot: "capguess", params: { r: 3 } },
      guess: "Two shells, the outer one three times as wide as the inner one. The straight line, at bend 0, is 44% too high. How far down will the best bend bring that: to about 30%, or below 10%?",
      saw: "Down to 5.8%, at a bend of −0.87. One open number has taken away most of the error. And wherever you go along the curve, it never dips below the true value. That is how you can tell that a lower answer is a better one.",
    },
    plan: [
      "What is fixed? The voltages on the metals, or the total current.",
      "Work out the energy or the heat of the guess.",
      "Compare with the lowest value, the true one: guess divided by truth, minus 1, is how much too high.",
      "Remember the two rules: never too low, and the error goes with the square of the error of the guess.",
      "If a number x is open, set the slope in x to zero and find the best one.",
    ],
    say: {
      ask: "Why can a bad guess for the voltage give a good value for the capacitance?",
      points: ["The capacitance is read off the energy", "The true voltage has the least energy, so the energy is flat around it", "A change of the guess changes the energy only by its square", "So a small error becomes a very small one"],
      model: "Because the capacitance comes from the energy, and the energy is lowest for the true voltage. Around a lowest point everything is flat. If my guess is wrong by a bit, the energy does not change in proportion to the bit, only to its square. A tenth of an error in the guess makes about a hundredth in the energy. But the guess must be roughly right. If it is wrong by as much as the thing itself, the square is no help.",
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
              { value: guess / truth, why: `That says how many times the truth it is. Take away the 1 that is the truth itself, and count in hundredths.`, mistake: "stopped-early", work: [`${num(guess)} / ${truth} = ${num(guess / truth, 4)}`] },
              { value: (100 * (guess - truth)) / guess, why: "You divided by the guess. \"Too high\" compares with the truth, so the truth stands below the line.", mistake: "turned-over", work: [`(${num(guess)} − ${truth}) / ${num(guess)} = ${num((guess - truth) / guess)}`] },
              { value: guess - truth, why: `That is the difference in ${unit}. For percent compare it with the true value.`, mistake: "stopped-early", work: [`${num(guess)} − ${truth} = ${num(guess - truth)}`] },
              { value: 100 + p, why: "That is the estimate in percent of the truth. How much too high is only what goes beyond 100.", mistake: "stopped-early", work: [`${num(guess)} / ${truth} = ${num(guess / truth, 4)}, which is ${100 + p} percent`] },
            ],
            typed: { unit: "%", hint: "How large is the difference, compared with the true value?" },
            solution: [`The estimate is ${num(guess)} − ${truth} = ${num(guess - truth)} ${unit} too high.`, `Compared with the true ${truth} that is ${num(guess - truth)} / ${truth} = ${num(p / 100)}, or ${p} percent.`],
            sense: "Too high, and never too low: that is how it must be when the truth is the least.",
            proof: () => solve((q) => truth * (1 + q / 100) - guess, 0, 200),
          };
        }
        const a = r.pick([1, 2, 3, 4, 5, 6, 8, 10]), b = r.not(1, 12, [a]), I = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12]), first = (I * b) / (a + b);
        if (kind === 1) return {
          question: `A current of ${I} A splits between two resistors of ${a} Ω and ${b} Ω that lie side by side. How much goes through the ${a} Ω one, so that the least heat is made?`,
          right: { value: first, why: `At the least heat the voltages are equal: ${a} × I₁ = ${b} × I₂. So the ${a} Ω one gets ${b}/${a + b} of ${I} A.` },
          wrong: [
            { value: I - first, why: `That is the current through the ${b} Ω one. The smaller resistance gets the larger current.`, mistake: "turned-over", work: [`${I} × ${a} / ${a + b} = ${num(I - first)} A`] },
            { value: I / 2, why: "Equal shares do not make the least heat when the resistors differ. The larger one then heats too much.", mistake: "wrong-average", work: [`${I} / 2 = ${num(I / 2)} A`] },
            { value: I, why: "Everything through one resistor makes more heat than a split, because heat goes with the square of the current.", mistake: "grows-evenly", work: [`All ${I} A take the easier way`] },
          ],
          typed: { unit: "A", hint: "At the lowest point a tiny shift of current changes nothing. That happens when R₁ I₁ = R₂ I₂." },
          solution: ["The heat is lowest when moving a tiny current from one to the other changes nothing: R₁ I₁ = R₂ I₂.", `So the currents share like ${b} to ${a}. Of ${a + b} parts, the ${a} Ω one gets ${b}.`, `${I} × ${b} / ${a + b} = ${num(first)} A.`],
          sense: `The other one gets ${num(I - first)} A. The voltages are ${num(a * first)} V on both, and that is how real currents split.`,
          proof: () => lowest((q) => a * q * q + b * (I - q) ** 2, 0, I),
        };
        const x = r.int(0, I), heat = a * x * x + b * (I - x) ** 2;
        if (x === I - x || Math.abs(x - first) < 0.3) return null;
        return {
          question: `${I} A have to go through two resistors side by side, of ${a} Ω and ${b} Ω. Somebody guesses that ${x} A ${x === 1 ? "takes" : "take"} the ${a} Ω one and ${I - x} A the other one. How much heat would this split make each second?`,
          right: { value: heat, why: `R I² for each: ${a} × ${x}² + ${b} × ${I - x}² = ${a * x * x} + ${b * (I - x) ** 2} = ${num(heat)} W.` },
          wrong: [
            { value: a * x + b * (I - x), why: "You added the voltages. The heat needs the square of each current.", mistake: "grows-evenly", work: [`${a} × ${x} + ${b} × ${I - x} = ${a * x + b * (I - x)}`] },
            { value: (a + b) * I * I, why: `You sent all ${I} A through both. They lie side by side, so each gets only its own part.`, mistake: "whole-for-part", work: [`(${a} + ${b}) × ${I}² = ${num((a + b) * I * I)}`] },
            { value: a * x * x, why: "That is the heat in one of them. The other one gets warm too.", mistake: "stopped-early", work: [`${a} × ${x}² = ${a * x * x}`] },
          ],
          typed: { unit: "W", hint: "The heat in a resistor is R I² each second. Work out both and add." },
          solution: [`In the ${a} Ω one: ${a} × ${x}² = ${a * x * x} W.`, `In the ${b} Ω one: ${b} × ${I - x}² = ${b * (I - x) ** 2} W.`, `Together ${num(heat)} W.`],
          sense: `The real split makes ${num(((a * b) / (a + b)) * I * I)} W, which is less. Every other split makes more.`,
          proof: () => { let sum = 0; for (let i = 0; i < 1000; i++) sum += (a * x * x + b * (I - x) * (I - x)) / 1000; return sum; },
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const a = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15]), b = r.pick([1.5, 1.6, 1.8, 2, 2.2, 2.5, 3, 4].map((k) => round(a * k, 4))), guess = (a * a + a * b + b * b) / (3 * (b - a)), truth = (a * b) / (b - a), p = 100 * (guess / truth - 1);
          return {
            question: `Two round metal shells, one inside the other, have radii of ${a} cm and ${num(b)} cm. For the voltage between them you guess a straight line. That gives C/(4π ε₀) = (a² + a b + b²)/(3 (b − a)). The true value is a b/(b − a). By how many percent is your capacitance too high?`,
            right: { value: p, why: `The guess gives ${num(guess, 4)} cm, the truth is ${num(truth, 4)} cm. ${num(guess, 4)} / ${num(truth, 4)} = ${num(guess / truth, 4)}, so it is ${num(p)} percent too high.` },
            wrong: [
              { value: guess / truth, why: "That is how many times the truth it is. How much too high is what goes beyond 1, in hundredths.", mistake: "stopped-early", work: [`${num(guess, 4)} / ${num(truth, 4)} = ${num(guess / truth, 4)}`] },
              { value: 100 * (1 - truth / guess), why: "You compared with the guess. \"Too high\" compares with the truth.", mistake: "turned-over", work: [`(${num(guess, 4)} − ${num(truth, 4)}) / ${num(guess, 4)} = ${num(1 - truth / guess)}`] },
              { value: guess - truth, why: "That is the difference in centimeters, not yet in percent.", mistake: "stopped-early", work: [`${num(guess, 4)} − ${num(truth, 4)} = ${num(guess - truth)}`] },
            ],
            typed: { unit: "%", hint: "Put the radii into both formulas. Then: how large is the difference, compared with the truth?" },
            solution: [`The guess: (${num(a * a)} + ${num(a * b)} + ${num(b * b)}) / (3 × ${num(round(b - a, 5))}) = ${num(guess, 4)} cm.`, `The truth: ${num(a * b)} / ${num(round(b - a, 5))} = ${num(truth, 4)} cm.`, `Guess over truth is ${num(guess / truth, 4)}, so it is ${num(p)} percent too high.`],
            sense: `It is above the truth, as every guess must be. ${p < 12 ? "The closer the two shells are, the better the straight line fits." : "The wider the gap, the worse the straight line fits, for the true voltage falls steeply near the inner shell."}`,
            // Another way: add up the energy of the straight line, shell by shell, and that of the true 1/r.
            proof: () => { const energy = (e: (q: number) => number) => area((q) => e(q) ** 2 * q * q, a, b, 4000); return 100 * (energy(() => 1 / (b - a)) / energy((q) => (a * b) / ((b - a) * q * q)) - 1); },
          };
        }
        if (kind === 1) {
          const k = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 9, 10]), t = r.pick([1, 2, 3, 5]), p = (100 * (k - 1) ** 2) / (4 * k), unit = r.pick(["", " (in units of 10⁻¹⁴ seconds)"]);
          return {
            question: `The electrons of a wire form two groups of equal size. The one keeps its drift for a time ${t}, the other for a time ${num(t * k)}${unit}. You guess that both drift equally fast. The heat goes with v₁²/τ₁ + v₂²/τ₂, and the true sharing is in proportion to τ. By how many percent does your guess make the resistance too high?`,
            right: { value: p, why: `Let the drifts add up to ${num(1 + k)}. True: 1 and ${num(k)}, heat ${num(1 + k)}. Guess: ${num((1 + k) / 2)} each, heat ${num(((1 + k) / 2) ** 2 * (1 + 1 / k))}. That is ${num(p)} percent more.` },
            wrong: [
              { value: 100 + p, why: "That is the heat of the guess in percent of the true heat. How much too high is only what goes beyond 100.", mistake: "stopped-early", work: [`${num(((1 + k) / 2) ** 2 * (1 + 1 / k))} / ${num(1 + k)} = ${num(1 + p / 100, 4)}`] },
              { value: (100 * p) / (100 + p), why: "You compared with the guess. \"Too high\" compares with the truth.", mistake: "turned-over", work: [`(${num(((1 + k) / 2) ** 2 * (1 + 1 / k))} − ${num(1 + k)}) / ${num(((1 + k) / 2) ** 2 * (1 + 1 / k))} = ${num(p / (100 + p))}`] },
              { value: 50 * (k - 1), why: "That is how far the guess for the first group is off. The heat does not go with the error of the guess, but with its square.", mistake: "grows-evenly", work: [`${num((1 + k) / 2)} instead of 1: ${num(50 * (k - 1))} percent`] },
            ],
            typed: { unit: "%", hint: `Call the short time 1 and the long one ${num(k)}, and let the drifts add up to ${num(1 + k)}. Work out the heat for the true sharing and for the guess.` },
            solution: [`Only the ratio of the times counts, so take 1 and ${num(k)}, and drifts that add up to ${num(1 + k)}.`, `True sharing, in proportion to the times: 1 and ${num(k)}. Heat: 1²/1 + ${num(k)}²/${num(k)} = ${num(1 + k)}.`, `The guess: ${num((1 + k) / 2)} and ${num((1 + k) / 2)}. Heat: ${num(((1 + k) / 2) ** 2)} + ${num(((1 + k) / 2) ** 2)} / ${num(k)} = ${num(((1 + k) / 2) ** 2 * (1 + 1 / k))}.`, `Divided: ${num(1 + p / 100, 4)}, so the heat and with it the resistance are ${num(p)} percent too high.`],
            sense: p > 60 ? "Such a guess is wrong for everyone, and then the square does not help either." : `The group with the short time got ${num((1 + k) / 2)} times its true drift, and yet the resistance is off by only ${num(p)} percent.`,
            proof: () => { const heat = (v: number) => (v * v) / t + (1 + k - v) ** 2 / (t * k); return 100 * (heat((1 + k) / 2) / heat(lowest(heat, 0, 1 + k)) - 1); },
          };
        }
        const a = r.pick([1, 2, 3, 4, 5]), b = r.pick([2, 3, 4, 6, 8, 9, 10, 12, 15].filter((q) => q > a)), I = r.pick([4, 6, 8, 10, 12]), heat = ((I * I) / 4) * (a + b), least = (I * I * a * b) / (a + b), p = 100 * (heat / least - 1);
        if (p < 1) return null;
        return {
          question: `${I} A have to go through two resistors side by side, of ${a} Ω and ${b} Ω. Somebody guesses that they split evenly. By how many percent is the heat of this guess larger than the heat of the true split?`,
          right: { value: p, why: `The even split makes ${num(heat, 4)} W. The true one, with equal voltages, makes ${num(least, 4)} W. That is ${num(p)} percent more.` },
          wrong: [
            { value: (100 * (heat - least)) / heat, why: "You divided by the heat of the guess. \"Larger than the true one\" compares with the true one.", mistake: "turned-over", work: [`(${num(heat, 4)} − ${num(least, 4)}) / ${num(heat, 4)} = ${num((heat - least) / heat)}`] },
            { value: heat - least, why: "That is the difference in watts. Percent compares it with the true heat.", mistake: "stopped-early", work: [`${num(heat, 4)} − ${num(least, 4)} = ${num(heat - least)} W`] },
            { value: 100 + p, why: "That is the heat of the guess in percent of the true one. How much larger is only what goes beyond 100.", mistake: "stopped-early", work: [`${num(heat, 4)} / ${num(least, 4)} = ${num(heat / least, 4)}`] },
          ],
          typed: { unit: "%", hint: "Two heats: once with equal currents, once with equal voltages. Add up R I² each time." },
          solution: [`The guess: ${num(I / 2)} A in each. Heat (${a} + ${b}) × ${num(I / 2)}² = ${num(heat, 4)} W.`, `The true split has equal voltages: ${num((I * b) / (a + b))} A through ${a} Ω and ${num((I * a) / (a + b))} A through ${b} Ω.`, `Its heat is the voltage times the whole current: ${num((I * a * b) / (a + b), 4)} × ${I} = ${num(least, 4)} W.`, `${num(heat, 4)} / ${num(least, 4)} = ${num(heat / least, 4)}, so the guess makes ${num(p)} percent more.`],
          sense: "More, as it must be. No split at all makes less heat than the real one.",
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
          question: `A cable has a tube ${num(k)} times as wide as its wire. For the voltage you guess 1 − s + x s (1 − s), with a bend x that is still open. The energy of this guess gives C/(2π ε₀) = ${line}. ${ask === "x" ? "Which x is the best one?" : ask === "low" ? "Which value of C/(2π ε₀) does the best x give?" : `The true value is ${num(truth, 4)}. By how many percent is the value for the best x still too high?`}`,
          right: { value: ask === "x" ? best : ask === "low" ? low : p, why: `The slope in x is ${num(B, 4)} + ${num(2 * C, 4) === "1" ? "" : `${num(2 * C, 4)} `}x. It is zero at x = ${num(best)}, and there the value is ${num(low, 4)}.${ask === "error" ? ` That is ${num(p, 2)} percent above ${num(truth, 4)}.` : ""}` },
          wrong: ask === "x" ? [
            { value: -best, why: "The size is right. But the slope is zero where x is below zero: the best bend sags.", mistake: "minus-lost", work: [`${num(B, 4)} / ${num(2 * C, 4)} = ${num(-best)}`] },
            { value: -B / C, why: `The slope of ${num(C, 4)} x² is twice that times x. You forgot the 2.`, mistake: "grows-evenly", work: [`x = −${num(B, 4)} / ${num(C, 4)} = ${num(-B / C)}`] },
            { value: 0, why: "That is the straight line, the guess before you bent it. A bend can still make the energy smaller.", mistake: "stopped-early", work: ["No bend: x = 0"] },
          ] : ask === "low" ? [
            { value: A, why: "That is the straight line, x = 0. The best bend goes lower.", mistake: "stopped-early", work: [`x = 0: ${num(A, 4)}`] },
            { value: A - B * best + C * best * best, why: `You put in +${num(-best)}. The best x is below zero.`, mistake: "minus-lost", work: [`${num(A, 4)} + ${num(-B * best)} + ${num(C * best * best)} = ${num(A - B * best + C * best * best, 4)}`] },
            { value: best, why: "That is the best x itself. Put it into the formula to get the value.", mistake: "stopped-early", work: [`x = ${num(best)}`] },
          ] : [
            { value: 100 * (A / truth - 1), why: "That is the error of the straight line, x = 0. The best bend does much better.", mistake: "stopped-early", work: [`${num(A, 4)} / ${num(truth, 4)} = ${num(A / truth, 4)}`] },
            { value: 100 + p, why: "That is the value in percent of the truth. How much too high is only what goes beyond 100.", mistake: "stopped-early", work: [`${num(low, 4)} / ${num(truth, 4)} = ${num(low / truth, 4)}`] },
          ],
          typed: { unit: ask === "error" ? "%" : "", hint: `At the lowest point the slope in x is zero. The slope of b x is b, and that of c x² is 2 c x.` },
          solution: [`Every guess is too high, so the best x is the one with the lowest value.`, `At the lowest point the slope in x is zero: ${num(B, 4)} + 2 × ${num(C, 4)} x = 0.`, `So x = −${num(B, 4)} / ${num(2 * C, 4)} = ${num(best)}. The best guess sags.`, ...(ask === "x" ? [] : [`Put it in: ${num(A, 4)} ${num(B * best, 4).replace("−", "− ")} + ${num(C * best * best, 4)} = ${num(low, 4)}.`]), ...(ask === "error" ? [`${num(low, 4)} / ${num(truth, 4)} = ${num(low / truth, 5)}, so it is ${num(p, 2)} percent too high.`] : [])],
          sense: ask === "error" ? `The straight line was ${num(100 * (A / truth - 1), 2)} percent too high. One open number took most of that away.` : `The true value is 1/ln ${num(k)} = ${num(truth, 4)}. The straight line gives ${num(A, 4)}, the best bend ${num(low, 4)}.`,
          proof: () => { const x = lowest(bend, -6, 3); return ask === "x" ? x : ask === "low" ? bend(x) : 100 * (bend(x) * Math.log(k) - 1); },
        };
      }
      if (kind === 1) {
        const p = r.pick([4, 8, 12, 16, 20, 24, 32, 36, 40]), k = r.pick([2, 3, 4, 5, 10, 0.5]), out = p / (k * k), [what, from] = r.pick([["the capacitance of an odd-shaped capacitor", "the least energy of its field"], ["the resistance of a wire", "the least heat"], ["the lowest energy of an electron shut up in a box", "the rule of least energy"], ["the capacitance of a cable", "the least energy of its field"]] as const);
        if (out < 0.1 || out > 90) return null;
        return {
          question: `${who} estimates ${what} from ${from}, with a rough guess, and is ${p} percent too high. A second guess has the same shape of error, but ${k > 1 ? `${num(k)} times smaller` : `${num(1 / k)} times larger`} everywhere. By how many percent is the second estimate too high?`,
          right: { value: out, why: `At a lowest point the error goes with the square of the error of the guess: ${k > 1 ? `${num(k)}² = ${num(k * k)} times less` : `${num(1 / k)}² = ${num(1 / (k * k))} times more`}.` },
          wrong: [
            { value: p / k, why: "You let the error follow the guess evenly. Around the lowest point everything is flat, and only the square counts.", mistake: "grows-evenly", work: [k > 1 ? `${p} / ${num(k)} = ${num(p / k)}` : `${p} × ${num(1 / k)} = ${num(p / k)}`] },
            { value: p * k * k, why: k > 1 ? "A better guess must give a better estimate, not a worse one." : "A worse guess must give a worse estimate, not a better one.", mistake: "turned-over", work: [k > 1 ? `${p} × ${num(k * k)} = ${num(p * k * k)}` : `${p} / ${num(1 / (k * k))} = ${num(p * k * k)}`] },
            { value: -out, why: "It cannot be too low. Every guess has more energy than the truth, on whichever side the guess is off.", mistake: "errors-both-ways", work: ["The next error goes to the other side"] },
          ],
          typed: { unit: "%", hint: "The energy is flat at the true answer. Does its error go with the error of the guess or with the square of it?" },
          solution: ["The truth has the least energy or heat, so around it there is no change in proportion to the error of the guess.", "What is left goes with the square of that error.", `The error of the guess is ${k > 1 ? `${num(k)} times smaller` : `${num(1 / k)} times larger`}, so the estimate is off by ${k > 1 ? `${p} / ${num(k * k)}` : `${p} × ${num(1 / (k * k))}`} = ${num(out)} percent.`],
          sense: k > 1 ? "A better guess pays off twice over." : "A worse guess costs you twice over.",
          proof: () => { const e = 0.3, heat = (w: number) => (1 + w) ** 2 + (3 - w) ** 2 / 3, over = (w: number) => heat(w) / heat(0) - 1; return (p * over(e / k)) / over(e); },
        };
      }
      const k = r.pick([2, 3, 4, 5, 6, 8]), e = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8, 1, 1.2]), p = (100 * e * e) / k, one = 1 + e, two = round(k - e, 5), heat = one * one + (two * two) / k;
      if (two <= 0.2 || p < 0.4) return null;
      return {
        question: `In a metal two equally large groups of electrons keep their drift for the times 1 and ${k}. The drifts have to add up to ${1 + k}. The true sharing is 1 and ${k}. You guess ${num(one)} and ${num(two)}. The heat is v₁²/τ₁ + v₂²/τ₂. By how many percent do you get too much heat?`,
        right: { value: p, why: `True: 1 + ${k * k}/${k} = ${1 + k}. Guess: ${num(one * one)} + ${num(two * two)}/${k} = ${num(heat, 4)}. That is ${num(p)} percent more.` },
        wrong: [
          { value: 100 * e, why: `The drift of the first group is off by ${num(100 * e)} percent. The heat goes with the square of the error, so it is off by much less.`, mistake: "grows-evenly", work: [`${num(one)} instead of 1: ${num(100 * e)} percent`] },
          { value: heat, why: "That is the heat of the guess. Compare it with the heat of the true sharing.", mistake: "stopped-early", work: [`${num(one * one)} + ${num(two * two)} / ${k} = ${num(heat, 4)}`] },
          { value: 100 + p, why: "That is the heat of the guess in percent of the true heat. How much too high is only what goes beyond 100.", mistake: "stopped-early", work: [`${num(heat, 4)} / ${1 + k} = ${num(1 + p / 100, 4)}`] },
          { value: -p, why: "It cannot come out too low. The true sharing makes the least heat of all.", mistake: "errors-both-ways", work: [`${1 + k} is less than ${num(heat, 4)}, so ${num(-p)}`] },
        ],
        typed: { unit: "%", hint: "Work out v₁²/1 + v₂²/τ₂ for both sharings. Then compare the guess with the truth." },
        solution: [`The true sharing: 1²/1 + ${k}²/${k} = ${1 + k}.`, `Your guess: ${num(one)}² = ${num(one * one)}, and ${num(two)}²/${k} = ${num((two * two) / k, 4)}. Together ${num(heat, 4)}.`, `${num(heat, 4)} / ${1 + k} = ${num(heat / (1 + k), 5)}, so it is ${num(p)} percent too much.`],
        sense: `The one drift is off by ${num(100 * e)} percent and the heat by only ${num(p)}. That is what a flat place is good for.`,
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
        { value: 10, why: "You let the height grow evenly with the time. A fall goes with the square of the time, so twice the time makes four times the height.", mistake: "grows-evenly", work: ["Twice the time, twice the height: 2 × 5 = 10 m"] },
        { value: 80, why: "You let the ball fall for all 4 seconds. It goes up for 2 of them and comes down for the other 2.", mistake: "whole-for-part", work: ["½ × 10 × 4² = 80 m"] },
        { value: 40, why: "The ½ was forgotten. A falling thing starts from rest, so it covers only half of what its last speed would give.", mistake: "stopped-early", work: ["10 × 2² = 40 m"] },
        { value: 5, why: "The time is one of the things that are fixed for the contest. With more time another path wins, for the ball can go higher without hurrying so much.", mistake: "ends-forgotten", work: ["The best path is the best path: 5 m"] },
      ],
      solution: ["The path with the least action is the one that F = m a gives. So ask how a real ball flies for 4 seconds.", "Up and down take equally long, so it falls from the top for 2 seconds.", "½ g t² = ½ × 10 × 2² = 20 m. That is how high it goes.", "The other way: twice the time makes 2² = 4 times the height, and 4 × 5 = 20 m."],
      sense: "It leaves the hand at 20 m/s, about 70 km/h. A strong throw can do that.",
    },
    // A 2 kg puck must go 12 m in 4 s.
    losn12: {
      idea: "score-a-path", level: 2,
      typed: [
        { value: 36, why: "That is the score of the steady trip. The average speed is 3 m/s here too, but the square makes the uneven trip cost more.", mistake: "wrong-average", work: ["Average speed (1 + 5) / 2 = 3 m/s", "½ × 2 × 3² × 4 = 36"] },
        { value: 26, why: "Those are the two energies in joules, added. Each of them has to be multiplied by its 2 seconds.", mistake: "stopped-early", work: ["1 + 25 = 26"] },
        { value: 104, why: "You let each speed last for all 4 seconds. Each lasts only for its own 2.", mistake: "whole-for-part", work: ["1 × 4 + 25 × 4 = 104"] },
        { value: 12, why: "You did not square the speeds. Twice as fast costs four times as much.", mistake: "grows-evenly", work: ["½ × 2 × 1 × 2 = 2", "½ × 2 × 5 × 2 = 10", "2 + 10 = 12"] },
      ],
      solution: ["Cut the trip into its two halves. In each one the speed is steady.", "First half: ½ × 2 × 1² = 1 J, for 2 s. That adds 2.", "Second half: ½ × 2 × 5² = 25 J, for 2 s. That adds 50.", "Together S = 2 + 50 = 52 J·s. It covers 1 × 2 + 5 × 2 = 12 m, as it should."],
      sense: "More than the 36 of the steady trip. The 2 seconds of hurrying cost far more than the 2 seconds of dawdling saved.",
    },
    // Where in that argument did we use the fact that both paths start and end together?
    c6g0zv: {
      idea: "flat-score", level: 2, options: [{ mistake: "one-example-only" }, null, { mistake: "ends-forgotten" }],
      solution: ["In the change of the score stands m v × (rate of change of the bend). We wanted the bend itself.", "So we shifted the rate over, from the bend to m v. That leaves a piece at the two ends: m v η at the end minus m v η at the start.", "Both paths start and end together, so η is zero there, and the piece is gone.", "Only then is everything a sum of (−m a − slope of V) × η, and the bracket must be zero."],
      sense: "Let the end be free, and the leftover piece asks for something new: m v must be zero there. It would be another path.",
    },
    // Newton's law goes step by step. What is different about the principle of least action?
    "1k936xq": {
      idea: "flat-score", level: 1, options: [null, { mistake: "two-laws" }, { mistake: "one-example-only" }],
      solution: ["Newton's law asks: here is the force, how does the speed change in the next moment?", "The principle asks: here are both ends, which path between them has the flat score?", "One bends the path at a single moment and gets m a = −(slope of V) there. So the two always give the same motion.", "Any potential energy will do. So it is not about balls."],
      sense: "It is like \"never turn\" and \"take the shortest way\". Both make you walk a straight line.",
    },
    // A small block of ice slides without rubbing in a long, straight gutter that lies level.
    vqs70h: {
      idea: "symmetry-keeps", level: 2, options: [{ mistake: "momentum-in-one-piece" }, null, { mistake: "momentum-in-one-piece" }],
      solution: ["Ask for each direction whether V notices a small shift of the whole motion.", "Along the gutter: it is the same all along, and it is level. No energy changes, so the momentum along the gutter stays.", "Across it: the block would be higher or lower on the side. V notices, so this part does not stay. It turns around again and again.", "A delay: the gutter does not change with time. So the energy stays."],
      sense: "Seen from above, the block weaves from side to side and moves on along the gutter at a perfectly even speed.",
    },
    // Two clocks start together and meet again 10 years later by the first, which just floats along.
    "7fwuqn": {
      idea: "own-time", level: 1,
      typed: [
        { value: 12.5, why: "You divided by the root. The clock that travels must show less than the one that floats, not more.", mistake: "turned-over", work: ["10 / 0.8 = 12.5"] },
        { value: 6.4, why: "The root is missing. 1 − 0.36 is 0.64, and its root is 0.8.", mistake: "stopped-early", work: ["10 × 0.64 = 6.4"] },
        { value: 4, why: "You took 0.6 itself away from 1. It has to be squared first, and at the end comes a root.", mistake: "grows-evenly", work: ["10 × (1 − 0.6) = 4"] },
        { value: 10, why: "Time is not the same for everybody. The clock that travels counts less, and at this speed a good deal less.", mistake: "one-time-for-all", work: ["10 years are 10 years"] },
      ],
      solution: ["In each bit of time the moving clock counts only the share √(1 − v²/c²).", "At 0.6 of the speed of light: 0.6² = 0.36, and 1 − 0.36 = 0.64.", "The root is 0.8. On the way out and on the way back it is the same, because the square does not care about the direction.", "10 × 0.8 = 8 years."],
      sense: "The clock that was left alone shows the most. That is the principle for a free particle: the longest own time.",
    },
    // A charge lies at rest beside a coil, and φ is zero.
    "1w8p4e": {
      idea: "charge-score", level: 2, options: [{ mistake: "at-rest-no-push" }, null, { mistake: "at-rest-no-push" }],
      solution: ["A push is what a small bend does to the score, not how large a piece is on the path.", "The bend gives the charge a small speed. So q v·A changes by q A × (rate of the bend).", "Shift the rate over from the bend to A. That leaves −q × (rate of change of A) × (bend).", "A grows while the current is switched on. So this is not zero, and the charge is pushed."],
      sense: "Once the current is steady, A stands still and the push is over. A transformer needs a current that keeps on changing.",
    },
    // Why do we see the ball follow only one path?
    "1fkk0l4": {
      idea: "arrows-agree", level: 1, options: [{ mistake: "only-one-path" }, { mistake: "only-one-path" }, null],
      solution: ["Every path has an arrow of the same length. Its angle is S/ħ.", "For a ball S/ħ is enormous. Two paths that differ by a tiny bit have arrows in quite different directions, so their sum comes to nothing.", "Only around the path with the flat action do the neighbors have nearly the same S. Their arrows agree and add up.", "So all the others cancel, and what is left looks like one single path."],
      sense: "For an electron S/ħ is much smaller, so the strip of paths that agree is wide, and you can see it in interference.",
    },
    // Two shells have radii of 2 cm and 3 cm.
    "1mqqmw7": {
      idea: "good-from-rough", level: 2,
      typed: [
        { value: 1.056, why: "That is how many times the truth it is. How much too high is what goes beyond 1, in hundredths.", mistake: "stopped-early", work: ["6.33 / 6 = 1.056"] },
        { value: 5.26, why: "You divided by the guess. \"Too high\" compares with the truth, so the 6 belongs below the line.", mistake: "turned-over", work: ["(6.333 − 6) / 6.333 = 0.0526"] },
        { value: 0.333, why: "That is the difference in centimeters. For percent compare it with the true 6.", mistake: "stopped-early", work: ["6.333 − 6 = 0.333"] },
        { value: 105.6, why: "That is the guess in percent of the truth. How much too high is only what goes beyond 100.", mistake: "stopped-early", work: ["6.333 / 6 = 1.056, which is 105.6 percent"] },
      ],
      solution: ["Put a = 2 and b = 3 into the formula of the guess: (4 + 6 + 9) / (3 × 1) = 6.333 cm.", "The true value: 2 × 3 / 1 = 6 cm.", "The guess is 0.333 cm too high. Compared with the true 6 that is 0.333 / 6 = 0.0556, or 5.56 percent."],
      sense: "Too high and not too low, as it must be, because the true field has the least energy.",
    },
    // You estimate a capacitance with two different guesses for the voltage and get 41 and 38 units.
    "3ydzqg": {
      idea: "good-from-rough", level: 2, options: [{ mistake: "errors-both-ways" }, null, { mistake: "errors-both-ways" }],
      solution: ["The capacitance was read off the energy of the guess.", "The true voltage has the least energy of all. So each guess has too much energy and gives too large a value.", "So the truth is not above 41, and not above 38 either. The second is the stronger statement.", "It is 38 or less, and the guess with 38 was the better one."],
      sense: "Find a third guess that gives 37, and you know still more. You close in on the truth from above.",
    },
    // For those who went deeper: again two groups of equal size, but now τ₂ is four times τ₁.
    cnf4ez: {
      idea: "good-from-rough", level: 3,
      typed: [
        { value: 156.25, why: "That is the heat of the guess in percent of the true heat. How much too high is only what goes beyond 100.", mistake: "stopped-early", work: ["7.8125 / 5 = 1.5625"] },
        { value: 36, why: "You compared with the guess. \"Too high\" compares with the truth, so the 5 belongs below the line.", mistake: "turned-over", work: ["(7.8125 − 5) / 7.8125 = 0.36"] },
        { value: 2.8125, why: "That is the difference of the two heats. Compare it with the true one.", mistake: "stopped-early", work: ["7.8125 − 5 = 2.8125"] },
      ],
      solution: ["Only the ratio of the times counts. Take τ₁ = 1 and τ₂ = 4, and let the drifts add up to 5.", "The true sharing goes with τ: 1 and 4. Heat: 1²/1 + 4²/4 = 1 + 4 = 5.", "The guess: 2.5 and 2.5. Heat: 6.25/1 + 6.25/4 = 6.25 + 1.5625 = 7.8125.", "7.8125 / 5 = 1.5625. The current is the same, so the resistance is 56.25 percent too high, like the heat."],
      sense: "With τ₂ three times τ₁ it was 33 percent. The more the groups differ, the worse it is to treat them alike.",
    },
  },
};
