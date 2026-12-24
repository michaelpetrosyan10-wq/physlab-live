import { fromCases, moving, solve, type Case } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, many, num as short, PEOPLE, round } from "../write";

/** Thousands are written to the last whole number, so that a learner with a calculator finds the same: 1,067 and not 1,070. */
const num = (x: number, digits = 3) => { const size = Math.abs(x); return short(x, size >= 1000 && size < 1e6 ? Math.max(digits, Math.floor(Math.log10(size)) + 1) : digits); };

const mistakes: Mistake[] = [
  {
    id: "forgot-the-square", habit: "scaling", name: "Let it go evenly",
    thinking: "Twice as much of one thing, twice as much of the other, or else half as much. Prices work like that, and so do distances at a steady speed. So the head does it before you have looked for a power in the rule.",
    why: [
      "A pizza 40 cm across is twice as wide as one of 20 cm. Is it twice as much to eat? Cut it up, and you find four of the small ones in it: twice as wide, and also twice as long. The one change counts twice.",
      "It works the other way around, too. Hold a small lamp twice as far from a wall, and its light spreads over twice the width and twice the height. That is four times as much wall, so each spot gets a quarter and not a half.",
    ],
    fix: "Look up the power in the rule. Then take the factor of the change to that power: twice becomes four times for a square, and 128 times for a seventh power.",
    always: "Find the power in the rule first. Only then double anything.",
  },
  {
    id: "force-left-over", habit: "everyday", name: "Moving means a force is left over",
    thinking: "What moves must be pushed harder than it is held back, and a curve must cost something. It feels like that when you shove a heavy box. So wherever something moves, a force seems to be left over that drives it on or slows it down.",
    why: [
      "Let a toy parachute drop from a balcony. At first it gets faster, and then it sinks evenly. If its weight were still winning against the air, it would get faster all the way to the ground.",
      "A force that is left over shows itself: in a new speed or a new direction. Where the speed no longer changes, nothing is left over. And where a push has ended, the motion stays as it was at that moment. It does not go on growing.",
    ],
    fix: "Ask whether the velocity is changing. If it is, a force is left over. If it is steady and straight, all the forces add up to zero.",
    always: "Steady and straight means the forces add up to zero.",
  },
  {
    id: "answer-is-fixed", habit: "limits", name: "Took the limit for the force",
    thinking: "A formula with a coefficient in it gives a number, and that number looks like the friction. In the same way it seems that a floor or a table pushes with some fixed strength of its own.",
    why: [
      "Lean on a wall with one finger, then with both hands. It pushes back a little, then a lot. If it always pushed with all it has, it would throw you across the room at the first touch.",
      "Friction at rest is of the same kind. μ N says how much it can give, not how much it does give. And once the thing slides, that limit is history: from then on the smaller coefficient counts.",
    ],
    fix: "Whatever holds something in place gives just what is needed. So find out what is needed, and use the limit only to see whether it can give that much.",
    always: "A limit is not a force. First ask what is needed.",
  },
  {
    id: "still-means-nothing", habit: "everyday", name: "At rest means no force",
    thinking: "Nothing moves, so nothing seems to happen. And a table or a floor is no living thing that could push. So it looks as if no force were at work there.",
    why: [
      "Hold a heavy book on your flat hand. You feel how you push up all the time, though nothing moves. Now slide a table under it and take your hand away. The table has taken over your job.",
      "Without that push the book would have only its weight, and with one force alone it would have to speed up. At rest does not mean that there are no forces. It means that they cancel.",
    ],
    fix: "When something stays put although a force acts on it, look for the second force, equally large and pointing the other way.",
    always: "At rest: look for the second force that cancels the first.",
  },
  {
    id: "touch-by-eye", habit: "picture", name: "Touching all over",
    thinking: "Two flat things lie on each other and there is no gap to be seen, so they seem to touch everywhere. Then it makes sense that a larger face rubs more, and that you can tell from the look of a surface how it will slide or stick.",
    why: [
      "Press a finger on a clean glass and look at the print. Only the tops of the ridges have touched. Press harder, and the lines get wider. Under a strong microscope every surface is like that, even polished steel.",
      "Pull a book over the table with a rubber band, first lying flat and then standing on its long edge. The band gets about equally long. How much truly touches is set by the weight, not by the size of the face.",
    ],
    fix: "Think of two mountain ranges that meet at a few peaks. Ask how hard these peaks are pressed, and what lies between them.",
    always: "Ask what truly touches, not what seems to.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted one of two things",
    thinking: "One thing in the question stands out, and you followed it through. The second one is quieter, and it slipped by: another force, another charge, the air around, a time that changes too, or a surface that gets smaller.",
    why: [
      "Open the tap twice as wide, but for half the time. The tub gets just as much water as before. Whoever looks only at the tap expects twice as much, and whoever looks only at the clock expects half.",
      "It is the same with forces. Nature adds up everything that acts. A skydiver at full speed is still pulled down by all of her weight, and gains no speed at all, because the air is there too.",
    ],
    fix: "Before you calculate, make a list: what acts here, and what has changed? Tick off each item when you use it.",
    always: "List all that acts or changes, and count it off at the end.",
  },
  {
    id: "unit-slip", habit: "units", name: "Let the units slip",
    thinking: "In daily life a bag weighs 5 kg and a spring gets 3 cm longer. Nobody says newtons, and nobody says 0.03 m. So the number went into the formula, or into the answer, just as it stood there.",
    why: [
      "If kilograms were newtons, you could hold up a person of 70 kg with 70 N. But that is only what 7 liters of water in a bucket pull with. The person needs 686 N, because every kilogram is pulled with 9.8 N.",
      "And centimeters: a spring with k = 200 N/m gets 3 cm longer. Put in 3, and you get 600 N, as if a grown person were hanging on it. The 3 cm are 0.03 m, and it is 6 N.",
    ],
    fix: "Turn everything into kilograms, meters, seconds and newtons before the formula, and turn the answer into the unit that is asked for at the very end.",
    always: "Kilograms times 9.8, centimeters into meters, and only then the formula.",
  },
  {
    id: "wrong-part", habit: "direction", name: "Took the wrong part of the weight",
    thinking: "You knew that a ramp splits the weight into a part along it and a part into it. Which is which is easy to swap, because the whole picture stands at a slant, and both parts are made from the same triangle.",
    why: [
      "Lay the ramp flat in your mind. Now nothing pulls the thing along, and all of the weight presses. sin 0° is 0 and cos 0° is 1. So the sine belongs to along, and the cosine to pressing.",
      "Then stand the ramp up like a wall. All of the weight pulls along it, and nothing presses. With the two parts swapped, things would slide best on a level floor.",
    ],
    fix: "Before you use a part, test it on a flat ramp. The part along the ramp must vanish there, and the part into the ramp must be the whole weight.",
    always: "Flat ramp: all of it presses, nothing pulls along.",
  },
  {
    id: "directions-dropped", habit: "adding", name: "Let the directions drop out",
    thinking: "You had the right sizes and put them together like plain numbers, as you would add two prices. In the text a push of 20 N looks the same, whichever way it points.",
    why: [
      "Push a car from behind with 200 N while a friend pushes from the front with 200 N. It stays where it is. As prices the two would make 400. As arrows they make nothing.",
      "At a right angle the result lies in between. Walk 3 tiles east and 4 tiles north: the straight way back is 5 tiles, not 7. And a minus charge turns the arrow of a push around, though its size stays the same.",
    ],
    fix: "Draw an arrow for each force or field. Along one line, give them signs and add. At a right angle, use Pythagoras.",
    always: "Draw every arrow first. Then add.",
  },
  {
    id: "field-is-force", habit: "names", name: "Took the field for the force",
    thinking: "The field and the force belong together and lie along the same line, and both sound like a push at some place. So it is natural to give the one when the other is asked.",
    why: [
      "A job pays 15 dollars an hour. That is not yet what you earn. Work 2 hours and it is 30, work none and it is nothing. A field is such a rate: so many newtons for each coulomb.",
      "Now take the charge away. The field is still there, as the job still pays 15 an hour on your day off. But the force is gone, because nothing is left to be pushed.",
    ],
    fix: "Look at the unit. N/C is the field, and N is the force. To get from the field to the force, multiply by the charge that you put there.",
    always: "N/C is so much for each coulomb. Now multiply by the charge.",
  },
  {
    id: "pseudo-is-real", habit: "viewpoint", name: "Looked for something that threw it",
    thinking: "You have felt it yourself. In a bend you are pressed to the outside, and when the bus brakes you are thrown forward. Something that can be felt so clearly seems to be a push like any other.",
    why: [
      "Ask a friend on the sidewalk what happens to the bag on your seat when your car turns left. The friend sees the bag go nearly straight on, while the seat turns away under it. Nothing had to push the bag for that.",
      "Every real push has a partner. You press on the wall, and the wall presses on you. When you are \"pressed outward\", on whom do you press back? There is nobody. What you do feel is the door, which pushes you inward and turns you along with the car.",
    ],
    fix: "Get out of the car in your mind and watch from the sidewalk. Ask which thing goes straight on, and which one turns, brakes or speeds up around it.",
    always: "Watch it from the sidewalk first. Who really touches it?",
  },
  {
    id: "old-down", habit: "viewpoint", name: "Kept the old down",
    thinking: "Down is down. All your life it has pointed to the floor, and a level stayed level. So in a car that speeds up, things should still hang straight, and water should still lie flat.",
    why: [
      "Next time you ride a train or a bus, let your keys hang from two fingers on a string. While it pulls out of the station, they hang at a slant toward the back. Once it goes at a steady speed they hang straight, however fast it is.",
      "The string shows where down is for you. In a plane that takes off there may be 2 of pull backward for every 10 down. Then everything in the cabin hangs, lies and floats by the new direction.",
    ],
    fix: "Add the two pulls as arrows: g down, and A against the way the car is speeding up. Their sum is the new down. Then ask how things behave toward that.",
    always: "Find the new down first, then see what hangs, lies or floats.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it on the way. It took some work to get there, so it feels like the end.",
    why: [
      "For the skydiver v² = 3,136 looks like an answer. But nobody falls at 3,136 m/s. That is nine times as fast as sound. The root is still missing, and it gives 56 m/s.",
      "Units show it as well. The 98 N that press a crate to the floor are not yet the friction. And a total force of 21 N does not say how quickly the crate speeds up, for that is measured in m/s².",
    ],
    fix: "Say out loud what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Name your number and its unit, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and the right idea, and then a fraction turned over, or something was multiplied that should be divided, or a square landed on the wrong thing. Formulas with three letters invite that.",
    why: [
      "Make one number huge and see where the answer goes. A very stiff spring must hardly stretch. If your way makes it stretch more, a steel beam would hang down like chewing gum.",
      "The same with an electron between two plates. A stronger field must push it farther aside. A faster one must be pushed aside less, because it is gone sooner. If your answer moves the other way, the formula is turned over.",
    ],
    fix: "Before you trust a formula, say in words what should happen: more of this, so more or less of that?",
    always: "Make one number huge and see if the answer moves the right way.",
  },
  {
    id: "name-for-cause", habit: "cause", name: "Took a name for a cause",
    thinking: "The word is a real word, and it fits what happens: inertia, friction, a tendency, a power. With the right word in your hand it feels as if the thing were explained.",
    why: [
      "In an old comedy a doctor is asked why opium makes people sleep. Because there is a sleep-making power in it, he says, and all the others nod. He has only said once more that it makes people sleep.",
      "A cause tells you something new that you can check: what does the pulling, how hard, and what happens when it is taken away. Inertia pulls on nothing. It is our name for the fact that things go on by themselves.",
    ],
    fix: "Cross out the word and see what is left. If you can still say what does it and how to test it, you have a cause.",
    always: "Does this tell me something new that I could check?",
  },
  {
    id: "rule-is-law", habit: "limits", name: "Used a rule outside its place",
    thinking: "The rule was right when you learned it, it is short, and it has worked many times. Nothing in the question says out loud that here it does not hold.",
    why: [
      "Most rules carry a condition in small print. All things fall alike: without air. Friction is as large as your push: while nothing slides. Distance is speed times time: while the speed is steady. Drop a sheet of paper and a coin, and you see the small print at work.",
      "F = μN and F = −k x are such rules too. They sum up what countless atoms do in ordinary cases. Pull a paper clip open, and it stays open. Hooke's law has ended there.",
    ],
    fix: "Say the condition together with the rule, and check that it is met here.",
    always: "Say the condition along with the rule.",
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

/** "1 millionth of a coulomb", "0.5 millionths of a coulomb". */
const micros = (q: number) => `${num(q)} ${q === 1 ? "millionth" : "millionths"} of a coulomb`;
/** "twice as fast", "1.5 times as fast". */
const fold = (k: number) => (k === 2 ? "twice" : `${num(k)} times`);
/** Whole numbers for the sides of a right triangle: across, up, and the long side. */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17], [15, 8, 17], [9, 12, 15], [12, 9, 15]] as const;
/** Speed after a fall from rest against a drag of c v², followed for a long time in small steps. */
const settles = (push: number, c: number, m: number) => { const guess = Math.sqrt(push / c), time = (6 * guess * m) / push; return moving({}, (b) => [(push - c * b.vx * b.vx) / m, 0], (b) => b.t > time, time / 4000).vx; };
/** Friction as the sum over 200 spots that carry very different shares of the load. */
const overSpots = (load: number, mu: number) => { let sum = 0; for (let i = 1; i <= 200; i++) sum += mu * load * (i / 20100); return sum; };

const ideas: Idea[] = [
  {
    id: "drag", name: "The push of the air",
    spot: "Something moves fast through air, or wind blows against it, and the question asks how hard the air pushes, or how fast the thing gets in the end.",
    teach: [
      "Imagine a hall with ping-pong balls hanging on threads everywhere, and walk through it. You hit 10 balls each second and knock each one up to your own speed. Now run at twice the speed. You hit 20 balls each second, and each one is knocked up to twice the speed. Twice the balls, twice the kick: four times the push. At three times the speed it is 3 × 3 = 9 times. The balls are the air, and that is F = c v².",
      "The c holds everything that does not change while you speed up: how wide you are, how smoothly you part the air, how dense the air is. For somebody on a bicycle it is about 0.2.",
      "Now fall. Your weight is the same all the time, but the drag starts at zero and grows. At first the weight wins easily. Then its lead gets smaller and smaller. When the drag has caught up, the total is zero. You do not stop there. You go on at the speed you have, and it no longer changes: c v² = m g.",
    ],
    see: {
      demo: { module: "projectile", params: { angle: 45, speed: 20, airDensity: 1.225 }, sliders: ["speed", "airDensity"] },
      guess: "Look at the air drag at the very start of the flight. At 20 m/s it is 0.51 N. What will it be if the ball starts at 40 m/s: about 1 N, or more?",
      saw: "It is 2.03 N, four times as much for twice the speed. Set it to 10 m/s, and only 0.13 N is left, a quarter of the first value. Then watch the reading during the flight: it follows the speed all the way.",
    },
    plan: [
      "Is c known? Then use F = c v². If not, compare: by what factor does the speed change? Square that factor.",
      "For the fastest speed, list the forces and ask when they add up to zero.",
      "Solve for v². Take the root last.",
      "For any moment before that: total force = weight − drag. Divide it by the mass.",
      "Check: more speed must give more drag, and by more than in proportion.",
    ],
    say: {
      ask: "Why does a skydiver stop getting faster, although gravity never stops pulling?",
      points: ["Her weight stays the same all the way down", "The drag grows with the square of the speed", "At some speed the two are equally large", "Then the total force is zero, and the speed stays as it is"],
      model: "Her weight pulls with the same force the whole time. But the faster she falls, the harder the air pushes back, and it grows with the square of the speed. At about 56 m/s the push of the air is as large as her weight. Then no force is left over, so her speed no longer changes. She does not stop. She keeps falling at just that speed.",
    },
    step: "The drag of the air",
    before: { lesson: "newtons-laws", what: "the total force is what changes the motion, and force is momentum per second" },
    make: (r, level) => {
      if (level === 1) {
        const [who, c, speeds, most] = r.pick([["a cyclist", 0.2, [4, 5, 6, 8], 18], ["a small car", 0.4, [10, 12, 15, 20], 40], ["a van", 1.2, [10, 12, 15], 36], ["a truck", 3.5, [8, 10, 12], 25], ["a speed skater", 0.17, [5, 6, 8, 10], 15], ["a motorcycle with its rider", 0.35, [10, 12, 15, 20], 45]] as const);
        const v = r.pick(speeds), F = c * v * v, k = r.pick([2, 3, 1.5, 0.5]), v2 = k * v;
        const count = (speed: number) => { let sum = 0; for (let i = 0; i < 1000; i++) sum += c * (speed / 1000) * speed; return sum; };
        if (r.chance(0.5)) return v2 > most ? null : typed(
          `At ${v} m/s the air holds ${who} back with ${num(F)} N. The drag goes with the square of the speed. How large is it at ${num(v2)} m/s?`,
          ["N", "By what factor does the speed change? Square that factor."],
          [F * k * k, `The speed is ${fold(k)} as large, so the drag is ${num(k)}² = ${num(k * k)} times as large: ${num(k * k)} × ${num(F)} = ${num(F * k * k)} N.`],
          [
            [F * k, `You let the drag change evenly with the speed. At ${fold(k)} the speed ${who} meets ${fold(k)} the air each second, and also hits it ${fold(k)} as fast.`, "forgot-the-square", `${num(k)} × ${num(F)} = ${num(F * k)} N`],
            [k * k, `${num(k * k)} is the factor. Now take it times the ${num(F)} N.`, "stopped-early", `${num(k)}² = ${num(k * k)}`],
            [F / (k * k), "The factor went in the wrong way around. More speed must give more drag.", "upside-down", `${num(F)} / ${num(k * k)} = ${num(F / (k * k))} N`],
          ],
          [`From ${v} to ${num(v2)} m/s the speed changes by the factor ${num(v2)} / ${v} = ${num(k)}.`, `The drag goes with the square, so its factor is ${num(k)} × ${num(k)} = ${num(k * k)}.`, `${num(k * k)} × ${num(F)} = ${num(F * k * k)} N.`],
          k > 1 ? "More than in proportion, as it must be with a square. This is why fast driving burns so much fuel." : "Half the speed leaves only a quarter of the drag. Slowing down helps a lot.",
          () => count(v2) * (F / count(v)),
        );
        return typed(
          `For ${who} the drag is F = c v² with c = ${c}, when v is in m/s and F in N. How large is the drag at ${v} m/s?`,
          ["N", "Square the speed first. The c stays outside the square."],
          [F, `${c} × ${v}² = ${c} × ${v * v} = ${num(F)} N.`],
          [
            [c * v, "The square is missing. The drag goes with the speed times the speed.", "forgot-the-square", `${c} × ${v} = ${num(c * v)} N`],
            [(c * v) ** 2, `You squared the ${c} as well. In c v² only the v is squared.`, "upside-down", `${c} × ${v} = ${num(c * v)}`, `${num(c * v)}² = ${num((c * v) ** 2)} N`],
            [v * v, `That is v². The ${c}, which holds the size and the shape, is still missing.`, "one-of-two", `${v}² = ${v * v}`],
          ],
          [`Square the speed: ${v}² = ${v * v}.`, `Take it times c: ${c} × ${v * v} = ${num(F)} N.`],
          `That is as hard as ${num(F / g, 2)} kg press down on a table. Here it comes from the front.`,
          () => count(v),
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [who, m, c] = r.pick([["A skydiver", r.pick([60, 65, 70, 75, 80, 85, 90]), r.pick([0.2, 0.22, 0.25, 0.28, 0.3])], ["A jumper under an open parachute", r.pick([70, 80, 90, 100]), r.pick([24, 28, 30, 35])], ["A crate under a cargo parachute", r.pick([200, 300, 500]), r.pick([60, 80, 100])], ["A basketball", 0.6, 0.014], ["A large hailstone", r.pick([0.02, 0.03, 0.05]), 0.0005]] as const);
          const W = m * g, v = Math.sqrt(W / c), below = c < 1e-3 ? `(${num(c)})` : num(c);
          return typed(
            `${who} has a mass of ${m} kg, and its drag is F = c v² with c = ${num(c)}. What is the steady speed at the end of the fall?`,
            ["m/s", "At a steady speed the total force is zero. So the drag is as large as the weight."],
            [v, `At a steady speed c v² = m g. So v² = ${num(W)} / ${below} = ${num(v * v, 4)}, and v = ${num(v)} m/s.`],
            [
              [v * v, "That is v². The root is still missing.", "stopped-early", `${num(W)} / ${below} = ${num(v * v, 4)}`],
              [Math.sqrt(m / c), "You set the kilograms equal to the drag. The drag has to carry the weight, and that is 9.8 N for every kilogram.", "unit-slip", `√(${m} / ${below}) = ${num(Math.sqrt(m / c))} m/s`],
              [Math.sqrt(W * c), "You multiplied by c. A larger c means more drag, so the end speed must be smaller.", "upside-down", `√(${num(W)} × ${num(c)}) = ${num(Math.sqrt(W * c))} m/s`],
            ],
            [`Two forces act: the weight, ${m} × 9.8 = ${num(W)} N down, and the drag up.`, "The speed stops growing when the two are equally large. Then nothing is left over.", `${num(c)} × v² = ${num(W)}, so v² = ${num(W)} / ${below} = ${num(v * v, 4)}.`, `The root is ${num(v)} m/s.`],
            `That is ${num(v * 3.6, 2)} km/h. ${v > 30 ? "Skydivers really fall about so fast." : v < 8 ? "Landing like that is like jumping down from a wall, as it should be with a parachute." : "Without air it would go on getting faster."}`,
            () => settles(W, c, m),
          );
        }
        if (kind === 1) {
          const m = r.pick([60, 70, 80, 90, 100]), c = r.pick([0.2, 0.25, 0.3]), v = r.pick([10, 15, 20, 25, 30, 35, 40]), W = m * g, D = c * v * v, a = (W - D) / m, who = r.pick(PEOPLE);
          if (a < 1.2 || D < 40) return null;
          return typed(
            `${who} has a mass of ${m} kg and jumps from a plane. The drag is F = c v² with c = ${c}. ${who} is now falling at ${v} m/s and still gets faster. By how many m/s every second?`,
            ["m/s²", "Two forces act, the weight down and the drag up. What is left over, for each kilogram?"],
            [a, `The weight is ${num(W)} N and the drag ${c} × ${v}² = ${num(D)} N. The ${num(W - D)} N left over, shared by ${m} kg, give ${num(a)} m/s².`],
            [
              [g, "That is the start of the fall, or a fall without air. By now the drag takes a part of the weight away.", "one-of-two", "9.8 m/s², as for everything that falls"],
              [(W + D) / m, "You added the drag to the weight. It points up, against the fall.", "directions-dropped", `${num(W)} + ${num(D)} = ${num(W + D)} N`, `${num(W + D)} / ${m} = ${num((W + D) / m)}`],
              [(W - c * v) / m, "The square is missing in the drag. So the air came out far too weak.", "forgot-the-square", `${c} × ${v} = ${num(c * v)} N`, `(${num(W)} − ${num(c * v)}) / ${m} = ${num((W - c * v) / m)}`],
              [W - D, `That is the total force in newtons. Now share it among the ${m} kilograms.`, "stopped-early", `${num(W)} − ${num(D)} = ${num(W - D)} N`],
            ],
            [`Weight: ${m} × 9.8 = ${num(W)} N, down.`, `Drag at this speed: ${c} × ${v}² = ${num(D)} N, up.`, `Total: ${num(W)} − ${num(D)} = ${num(W - D)} N, still down.`, `a = F / m = ${num(W - D)} / ${m} = ${num(a)} m/s².`],
            `It lies between 9.8, right after the jump, and 0, at the final speed of ${num(Math.sqrt(W / c), 2)} m/s.`,
            () => (moving({ vx: v }, (b) => [(W - c * b.vx * b.vx) / m, 0], (b) => b.t > 0.0099, 0.0001).vx - v) / 0.01,
          );
        }
        const [thing, A] = r.pick([["a flat billboard", [4, 6, 8, 10]], ["the closed door of a barn", [4, 5, 6]], ["a tent wall", [2, 3, 4]], ["a sail held square to the wind", [5, 8, 10, 12]], ["a sheet of plywood that somebody carries", [1.5, 2, 3]]] as const);
        const area = r.pick(A), v = r.pick([5, 8, 10, 12, 15, 20]), kg = 1.2 * area * v, F = kg * v;
        if (thing.includes("carries") && v > 10) return null;
        return typed(
          `Wind of ${v} m/s blows straight against ${thing}, ${area} square meters large. A cubic meter of air has a mass of 1.2 kg. Say all the air that arrives loses its whole speed there. How hard does the wind push?`,
          ["N", "How many kilograms of air arrive in one second? How much momentum does each of them lose?"],
          [F, `Each second ${num(area * v)} cubic meters arrive, which is ${num(kg)} kg. Each kilogram loses ${v} m/s, so the push is ${num(kg)} × ${v} = ${num(F)} N.`],
          [
            [kg, `${num(kg)} is the mass of the air that arrives each second, in kilograms. What pushes is its momentum, so its speed counts once more.`, "stopped-early", `${area} × ${v} × 1.2 = ${num(kg)}`],
            [area * v * v, "You left out how dense the air is. A cubic meter has 1.2 kg.", "one-of-two", `${area} × ${v} × ${v} = ${num(area * v * v)}`],
            [1.2 * v * v, `That is the push on one square meter. There are ${area} of them.`, "stopped-early", `1.2 × ${v} × ${v} = ${num(1.2 * v * v)} N`],
          ],
          [`In one second a column of air ${v} m long arrives: ${area} × ${v} = ${num(area * v)} cubic meters.`, `Its mass is ${num(area * v)} × 1.2 = ${num(kg)} kg.`, `Each kilogram gives up ${v} kg·m/s of momentum. In one second that is ${num(kg)} × ${v} = ${num(F)} kg·m/s.`, `Momentum per second is force: ${num(F)} N.`],
          `The ${v} came in twice, once for how much air arrives and once for how fast it is. That is the v² of the drag. It feels like a load of ${num(F / g, 2)} kg.`,
          () => { let sum = 0; for (let i = 0; i < 500; i++) sum += 1.2 * area * (v / 500) * v; return sum; },
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const end = r.pick([45, 50, 55, 60]), f = r.pick([0.2, 0.4, 0.5, 0.6, 0.8]), v = round(end * f, 4), a = g * (1 - f * f), who = r.pick(PEOPLE);
        return typed(
          `${who} jumps from a plane and will fall at a steady ${end} m/s in the end. You know neither the mass nor the c of the drag. How quickly is ${who} still gaining speed when falling at ${num(v)} m/s?`,
          ["m/s²", `At ${end} m/s the drag is as large as the weight. What share of the weight is it at ${num(v)} m/s?`],
          [a, `The speed is ${num(f)} of the final one, so the drag is ${num(f)}² = ${num(f * f)} of the weight. The rest, ${num(1 - f * f)} of it, still speeds ${who} up: ${num(1 - f * f)} × 9.8 = ${num(round(a))} m/s².`],
          [
            [g * (1 - f), "You let the drag grow evenly with the speed. It grows with the square, so at a part of the speed it is a much smaller part.", "forgot-the-square", `1 − ${num(f)} = ${num(1 - f)}`, `${num(1 - f)} × 9.8 = ${num(g * (1 - f))}`],
            [g * f * f, "That is what the drag takes away. What is asked is what is left.", "stopped-early", `${num(f * f)} × 9.8 = ${num(g * f * f)}`],
            [g, "That holds without air, or right after the jump. By now the air pushes too.", "one-of-two", "9.8 m/s²"],
          ],
          [`At ${end} m/s the total force is zero, so there the drag is equal to the weight.`, `Now the speed is ${num(v)} / ${end} = ${num(f)} of that. The drag goes with the square: ${num(f)}² = ${num(f * f)} of the weight.`, `So ${num(1 - f * f)} of the weight is left over.`, `All of the weight gives 9.8 m/s², and this share gives ${num(1 - f * f)} × 9.8 = ${num(round(a))} m/s².`],
          "The mass was never needed. One known speed, the final one, holds all there is to know about the drag.",
          // Another way: take a mass, find c from the final speed, and watch a hundredth of a second.
          () => { const m = 75, c = (m * g) / (end * end); return (moving({ vx: v }, (b) => [(m * g - c * b.vx * b.vx) / m, 0], (b) => b.t > 0.0099, 0.0001).vx - v) / 0.01; },
        );
      }
      if (kind === 1) {
        const k = r.pick([1.2, 1.3, 1.4, 1.5]), m = 50, M = round(m * k * k, 4), v = r.pick([4, 4.2, 4.5, 4.8, 5]), a = r.some(PEOPLE, 2);
        return typed(
          `Under the same kind of parachute ${a[0]}, with all the gear ${m} kg, comes down at a steady ${v} m/s. How fast does ${a[1]} come down, with ${num(M)} kg?`,
          ["m/s", "At a steady speed the drag carries the whole weight. How many times as much drag is needed, and what must the speed do for that?"],
          [v * k, `The weight is ${num(M / m)} times as large, so v² has to be, too. The speed is √${num(M / m)} = ${num(k)} times as large: ${num(v * k)} m/s.`],
          [
            [v * k * k, "You let the speed grow evenly with the weight. The drag goes with v², so a smaller change of the speed is enough.", "forgot-the-square", `${v} × ${num(M / m)} = ${num(v * k * k)} m/s`],
            [v, "All things fall alike only when nothing but gravity acts. Here the air decides, and it has more to carry.", "rule-is-law", `Everything falls alike: ${v} m/s`],
            [v / k, "The factor went in the wrong way around. The heavier one needs more push from the air, so more speed.", "upside-down", `${v} / ${num(k)} = ${num(v / k)} m/s`],
          ],
          ["At a steady speed the drag c v² is equal to the weight m g. The c is the same for both.", `The weight is ${num(M)} / ${m} = ${num(M / m)} times as large. So v² must be ${num(M / m)} times as large.`, `v is √${num(M / m)} = ${num(k)} times as large.`, `${v} × ${num(k)} = ${num(v * k)} m/s.`],
          "That is why heavier jumpers get larger parachutes.",
          () => settles(M * g, (m * g) / (v * v), M),
        );
      }
      const v = r.pick([25, 30, 35, 40, 45, 50]), c = r.pick([0.35, 0.4, 0.45, 0.5, 0.6]), tires = r.pick([120, 150, 180, 200, 250]), D = round(c * v * v, 8), push = D + tires;
      if (!Number.isInteger(D)) return null;
      return typed(
        `At full power the road pushes a car forward with ${num(push)} N. The tires hold it back with ${tires} N at any speed, and the air with c v², where c = ${c}. How fast can the car go on a level road?`,
        ["m/s", "At top speed nothing is left over to make it faster. How much of the push is then left for the air?"],
        [v, `At top speed the forces cancel: ${c} × v² = ${num(push)} − ${tires} = ${num(D)}. So v² = ${num(v * v)} and v = ${v} m/s.`],
        [
          [Math.sqrt(push / c), `You forgot the tires. Of the ${num(push)} N they take ${tires} N, and only the rest is left for the air.`, "one-of-two", `√(${num(push)} / ${c}) = ${num(Math.sqrt(push / c))} m/s`],
          [Math.sqrt((push + tires) / c), "You added the drag of the tires to the push. They hold the car back.", "directions-dropped", `${num(push)} + ${tires} = ${num(push + tires)}`, `√(${num(push + tires)} / ${c}) = ${num(Math.sqrt((push + tires) / c))} m/s`],
          [v * v, "That is v². The root is still missing.", "stopped-early", `${num(D)} / ${c} = ${num(v * v)}`],
        ],
        ["At top speed the car no longer gets faster, so the total force is zero.", `Forward: ${num(push)} N. Backward: ${tires} N from the tires, and c v² from the air.`, `So c v² = ${num(push)} − ${tires} = ${num(D)} N.`, `v² = ${num(D)} / ${c} = ${num(v * v)}, and v = ${v} m/s.`],
        `That is ${num(v * 3.6)} km/h. To go twice as fast, the road would have to push the car against four times the drag.`,
        () => { const time = 60 * 60; let s = 0; for (let t = 0; t < time; t += 0.5) s += (0.5 * (push - tires - c * s * s)) / 1200; return s; },
      );
    },
  },
  {
    id: "friction", name: "Friction: first ask whether it slides",
    spot: "Two solid things lie on each other: a crate on the floor, a block on a ramp, a tire on the road. There is a coefficient μ, or two of them.",
    teach: [
      "Friction has two ways of working. As long as nothing slides, it is an answer. You push with 5 N, it pushes back with 5 N. You push with 80 N, it pushes back with 80 N. It is like a friend who holds a door shut against you: no more effort than you make, up to the point where the friend can do no more.",
      "Once things slide, it is a toll. Its size is fixed, whatever you do, and it always points against the sliding. A 20 kg suitcase presses the floor with 196 N. With 0.5 at rest and 0.3 for sliding, it holds against any push up to 98 N. Push with 120 N and it breaks loose, and now friction is only 59 N. The other 61 N speed it up.",
      "On a ramp nobody pushes. The weight does it with one of its parts, and presses with the other. Tilt the ramp, and the part along it grows while the part that presses shrinks. The thing slips when the first divided by the second reaches μ. The mass is in both parts, so it does not matter.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 30, mass: 5, staticFriction: 0.7, kineticFriction: 0.4 }, sliders: ["mass", "staticFriction", "angle"] },
      guess: "The block stays put on this ramp. It is pressed on with 42.5 N, so friction could give up to 0.7 × 42.5 = 29.7 N. Is that what the friction reads? Guess, then look. After that double the mass. Then put it back to 5 kg and lower the coefficient at rest to 0.5.",
      saw: "It reads 24.5 N, exactly what the weight pulls with along the ramp, and not the 29.7 N that it could give. With twice the mass it is twice as much and still holds. At 0.5 the limit is too low: the block slides, and now friction is only 17 N, the toll for sliding.",
    },
    plan: [
      "Find the force that presses the surfaces together: the whole weight on level ground, only a part of it on a ramp.",
      "Find what would make it slide: a push, or the part of the weight along the ramp.",
      "Compare that with μ at rest times the pressing force. Not more? Then it stays, and friction equals the push.",
      "More? Then it slides, and friction is the smaller μ times the pressing force.",
      "Total force divided by mass gives the acceleration.",
    ],
    say: {
      ask: "You lean on a heavy wardrobe and it does not move. How large is the friction, and what changes when you push harder?",
      points: ["It is just as large as your push, in the other direction", "It grows along with your push", "It can grow only up to a limit, μ at rest times the pressing force", "Beyond that the wardrobe slides, and friction drops to a smaller, fixed value"],
      model: "As long as the wardrobe stays put, the friction is exactly as large as my push, only the other way around. If it were larger, the wardrobe would come toward me. When I push harder, it grows with me, up to its limit: μ at rest times the force that presses the wardrobe to the floor. Then the wardrobe breaks loose, and from there on the friction is smaller and always the same, however hard I push.",
    },
    step: "Friction at rest",
    before: { lesson: "vectors", what: "how an arrow like the weight is split into parts along any two directions" },
    make: (r, level) => {
      if (level === 1) {
        const [thing, floor, masses, rest, slide] = r.pick([["wooden crate", "a wooden floor", [10, 15, 20, 30, 40], 0.5, 0.4], ["suitcase", "a carpet", [12, 14, 16, 18, 20], 0.6, 0.5], ["steel toolbox", "a concrete floor", [8, 10, 12, 15], 0.6, 0.45], ["loaded sled", "packed snow", [30, 40, 50, 60, 70], 0.1, 0.06], ["sofa", "a tiled floor", [40, 50, 60], 0.4, 0.3], ["block of ice", "a steel counter", [5, 10, 15, 20], 0.05, 0.03]] as const);
        const m = r.pick(masses), W = m * g;
        if (r.chance(0.45)) return typed(
          `${capital(an(`${m} kg`))} ${thing} is dragged over ${floor}. The coefficient for sliding is ${slide}. How large is the friction?`,
          ["N", "First find how hard it presses down, in newtons."],
          [slide * W, `It presses down with ${m} × 9.8 = ${num(W)} N, and ${slide} of that is ${num(slide * W)} N.`],
          [
            [slide * m, "You used the kilograms. What counts is the force that presses, and each kilogram presses with 9.8 N.", "unit-slip", `${slide} × ${m} = ${num(slide * m)}`],
            [W, `That is how hard it presses down. The friction is only a share of it, ${slide}.`, "stopped-early", `${m} × 9.8 = ${num(W)} N`],
            [W / slide, "You divided. But a larger coefficient must give more friction.", "upside-down", `${num(W)} / ${slide} = ${num(W / slide)} N`],
          ],
          [`On level ground the whole weight presses: ${m} × 9.8 = ${num(W)} N.`, `Friction is the share μ of that: ${slide} × ${num(W)} = ${num(slide * W)} N, against the motion.`],
          `Lifting it would take ${num(W)} N. Dragging is easier, and that is why we drag heavy things.`,
          () => overSpots(W, slide),
        );
        const most = rest * W, push = round(most * r.pick([0.4, 0.5, 0.6, 0.75, 0.85]), 2);
        return typed(
            `${capital(an(`${m} kg`))} ${thing} stands on ${floor}. The coefficient at rest is ${rest}. Somebody pushes it sideways with ${num(push)} N, and it does not move. How large is the friction?`,
            ["N", "It stays at rest. What does that say about the total force?"],
            [push, `It does not speed up, so the forces cancel. Friction is just as large as the push: ${num(push)} N.`],
            [
              [most, `That is the most it could give. If it pushed back with ${num(most)} N against ${num(push)}, the ${thing} would start to move toward the person.`, "answer-is-fixed", `${m} × 9.8 = ${num(W)}`, `${rest} × ${num(W)} = ${num(most)} N`],
              [0, "Then the push would be the only force along the floor, and it would have to speed up.", "still-means-nothing", "Nothing slides, so there is no friction."],
              [most - push, "That is how much more it could take before it slips. It is not a force that acts now.", "answer-is-fixed", `${num(most)} − ${num(push)} = ${num(most - push)} N`],
            ],
            [`The ${thing} stays at rest, so the total force on it is zero.`, `Along the floor there are only the push and the friction. So friction is ${num(push)} N, the other way.`, `Check that it can give so much: at most ${rest} × ${num(W)} = ${num(most)} N. That is enough.`],
            "At rest you never need the coefficient for the size of the friction. You need it only to see whether it holds.",
            () => solve((f) => moving({}, () => [(push - f) / m, 0], (b) => b.t > 0.995, 0.01).vx, -W, 2 * W),
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 2) {
          const [h, b, L] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 48, 52], [6, 8, 10], [9, 40, 41], [28, 45, 53], [12, 35, 37]] as const), k = r.pick([2, 3, 4, 5]), thing = h / b > 0.5 ? r.pick(["an eraser", "a sneaker", "a phone in its rubber case", "a rubber stopper"]) : r.pick(["a book", "a coin", "a wooden block", "a plastic box"]);
          if (L * k > 160 || L * k < 25) return null;
          return choice(
            `You put ${thing} on a board and slowly tilt it. It begins to slide when the upper end is ${h * k} cm higher than the lower one, and ${b * k} cm away from it along the table. What is the coefficient at rest?`,
            (n) => num(n),
            [h / b, `At the slipping point μ = sin θ / cos θ, which is how far up for each step across: ${h * k} / ${b * k} = ${num(h / b)}.`],
            [
              [h / L, `You divided by the length of the board, ${L * k} cm. That gives the sine, the share of the weight along the board. It still has to be compared with the share that presses.`, "wrong-part", `√(${h * k}² + ${b * k}²) = ${L * k}`, `${h * k} / ${L * k} = ${num(h / L)}`],
              [b / h, "The fraction is upside down. A steeper board must mean a larger coefficient.", "upside-down", `${b * k} / ${h * k} = ${num(b / h)}`],
              [b / L, "That is the cosine, the share of the weight that presses. The share along the board is missing.", "wrong-part", `${b * k} / ${L * k} = ${num(b / L)}`],
            ],
            ["The part of the weight along the board is m g sin θ. The part that presses is m g cos θ.", "At the slipping point the pull has just reached the limit: m g sin θ = μ m g cos θ.", "So μ = sin θ / cos θ. The mass has dropped out.", `Up divided by across is ${h * k} / ${b * k} = ${num(h / b)}.`],
            `A heavier thing of the same material would slip at the same tilt. You can check any table of coefficients at home this way.`,
            () => { const steep = Math.atan2(h, b); let mu = 0; while (Math.sin(steep) > mu * Math.cos(steep)) mu += 0.0005; return mu; },
          );
        }
        const [thing, m, rest, slide] = r.pick([["crate", r.pick([10, 15, 20, 25, 30]), 0.5, 0.4], ["desk", r.pick([25, 30, 40]), 0.45, 0.3], ["wardrobe", r.pick([50, 60, 80]), 0.4, 0.3], ["washing machine", r.pick([60, 70]), 0.6, 0.45], ["box of books", r.pick([12, 16, 18]), 0.55, 0.4]] as const);
        const W = m * g, most = rest * W, toll = slide * W, moves = r.chance(0.55), push = 5 * Math.round((most * (moves ? r.pick([1.1, 1.2, 1.35, 1.5]) : r.pick([0.5, 0.65, 0.75, 0.92]))) / 5), a = (push - toll) / m, who = r.pick(PEOPLE);
        if (push > 480 || moves !== push > most * 1.03 || (!moves && push > most * 0.97)) return null;
        const told = `${capital(an(`${m} kg`))} ${thing} stands on a level floor. The coefficient is ${rest} at rest and ${slide} while sliding. ${who} pushes sideways with ${push} N.`;
        const first = [`It presses on the floor with ${m} × 9.8 = ${num(W)} N.`, `Does it slide at all? At rest, friction can give at most ${rest} × ${num(W)} = ${num(most)} N. The push of ${push} N is ${moves ? "more, so it breaks loose" : "less, so it stays put"}.`];
        if (moves && kind === 1) return typed(
          `${told} How quickly does it speed up?`, ["m/s²", "Does it slide? Then take the sliding friction from the push, and share the rest among the kilograms."],
          [a, `It breaks loose. Sliding friction is ${slide} × ${num(W)} = ${num(toll)} N, so ${num(push - toll)} N are left: ${num(push - toll)} / ${m} = ${num(a)} m/s².`],
          [
            [push / m, "You used the push alone. While it slides, friction takes a part of it.", "one-of-two", `${push} / ${m} = ${num(push / m)}`],
            [(push - most) / m, "You took away the limit at rest. Once it slides, the smaller coefficient counts.", "answer-is-fixed", `${push} − ${num(most)} = ${num(push - most)}`, `${num(push - most)} / ${m} = ${num((push - most) / m)}`],
            [push - toll, `That is the total force in newtons. Now divide by the ${m} kg.`, "stopped-early", `${push} − ${num(toll)} = ${num(push - toll)} N`],
          ],
          [...first, `Sliding friction: ${slide} × ${num(W)} = ${num(toll)} N.`, `Total force: ${push} − ${num(toll)} = ${num(push - toll)} N.`, `a = ${num(push - toll)} / ${m} = ${num(a)} m/s².`],
          "Now that it moves, a smaller push would keep it going. The first jerk is the hard part.",
          () => moving({}, () => [(push - overSpots(W, slide)) / m, 0], (b) => b.t > 0.995, 0.01).vx,
        );
        return typed(
          `${told} How large is the friction?`, ["N", "First ask whether it slides. Compare the push with the most that friction can give at rest."],
          moves ? [toll, `The push beats the ${num(most)} N that friction can give at rest. So it slides, and then friction is ${slide} × ${num(W)} = ${num(toll)} N.`] : [push, `At rest friction could give up to ${num(most)} N. That is enough to hold it, so it gives just what is needed: ${push} N.`],
          moves ? [
            [most, "That was the limit while it stood still. It has broken loose, and now the smaller coefficient counts.", "answer-is-fixed", `${rest} × ${num(W)} = ${num(most)} N`],
            [push, "Friction equals the push only as long as nothing slides. If they were equal now, it could not speed up.", "rule-is-law", `It answers with ${push} N`],
            [slide * m, "You used the kilograms. The floor is pressed with 9.8 N for each of them.", "unit-slip", `${slide} × ${m} = ${num(slide * m)}`],
          ] : [
            [most, `That is the most it can give. With ${num(most)} N against ${push}, the ${thing} would move toward ${who}.`, "answer-is-fixed", `${rest} × ${num(W)} = ${num(most)} N`],
            [toll, "That would be the friction while it slides. It does not slide.", "answer-is-fixed", `${slide} × ${num(W)} = ${num(toll)} N`],
            [0, `Without friction the ${thing} would speed up under the push.`, "still-means-nothing", "It does not slide, so there is no friction."],
          ],
          [...first, moves ? `It slides, so take the smaller coefficient: ${slide} × ${num(W)} = ${num(toll)} N.` : `At rest the total force is zero, so friction is as large as the push: ${push} N.`],
          moves ? `The other ${num(push - toll)} N speed it up.` : `To get it moving, ${who} needs a bit more than ${num(round(most, 3))} N, or a friend.`,
          () => (moves ? overSpots(W, slide) : solve((f) => moving({}, () => [(push - f) / m, 0], (b) => b.t > 0.995, 0.01).vx, -W, 3 * W)),
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [h, b, L] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25], [9, 12, 15], [20, 48, 52]] as const), [thing, slope, rubs] = r.pick([["A child on a sled", "a snowy bank", [0.05, 0.08, 0.1, 0.15]], ["A crate", "a wooden chute", [0.25, 0.3, 0.35, 0.4]], ["A block of ice", "a steel chute", [0.02, 0.03, 0.05]], ["A suitcase", "a baggage slide", [0.15, 0.2, 0.25, 0.3]]] as const);
        const mu = r.pick(rubs), a = (g * (h - mu * b)) / L, pull = round((g * h) / L, 4), hold = round((mu * g * b) / L, 4);
        if (a < 0.6) return null;
        return typed(
          `${thing} slides down ${slope} that drops ${h} m for every ${b} m across, which makes ${L} m along the slope. The coefficient for sliding is ${mu}. How large is the acceleration?`,
          ["m/s²", `Of the weight, ${h}/${L} pulls along the slope and ${b}/${L} presses into it.`],
          [a, `Along the slope each kilogram is pulled with 9.8 × ${h}/${L} = ${num(pull, 4)} N. It is pressed with 9.8 × ${b}/${L} = ${num((g * b) / L, 4)} N, so friction takes ${num(hold, 4)} N. That leaves about ${num(round(a))} m/s².`],
          [
            [(g * h) / L, "You left out the friction. That would be the acceleration on a perfectly smooth slope.", "one-of-two", `9.8 × ${h} / ${L} = ${num((g * h) / L)}`],
            [(g * h) / L - mu * g, "You let the whole weight press. On a slope only a part of it does.", "wrong-part", `${mu} × 9.8 = ${num(mu * g)}`, `${num(pull, 4)} − ${num(mu * g, 4)} = ${num((g * h) / L - mu * g)}`],
            [(g * (b - mu * h)) / L, "The two parts have changed places. Test it with a flat slope: nothing may pull along it.", "wrong-part", `9.8 × (${b} − ${mu} × ${h}) / ${L} = ${num((g * (b - mu * h)) / L)}`],
            [(g * (h + mu * b)) / L, "You added the friction. It points up the slope, against the sliding.", "directions-dropped", `${num(pull, 4)} + ${num(hold, 4)} = ${num((g * (h + mu * b)) / L)}`],
          ].filter((w) => (w[0] as number) > 0) as Wrong[],
          [`Take one kilogram. Its weight is 9.8 N, straight down. Along the slope that gives 9.8 × ${h}/${L} = ${num(pull, 4)} N.`, `Into the slope it gives 9.8 × ${b}/${L} = ${num((g * b) / L, 4)} N. Only this part presses.`, `Friction: ${mu} × ${num((g * b) / L, 4)} = ${num(hold, 4)} N, up the slope.`, `Left over: ${num(pull, 4)} − ${num(hold, 4)} = ${num(pull - hold, 4)} N for each kilogram. So a is about ${num(round(a))} m/s².`],
          `The mass was not given, and it is not needed. A heavy one slides down like a light one.`,
          // Another way: energy. Over one length L it drops h, and the ground under it takes μ g for each meter across.
          () => { const gained = g * h - overSpots(g, mu) * b; return gained / L; },
        );
      }
      if (kind === 1) {
        const [thing, m] = r.pick([["a book", r.pick([0.8, 1, 1.2, 1.5, 2])], ["a picture frame", r.pick([1.5, 2, 2.5, 3])], ["a wooden board", r.pick([3, 4, 5, 6])], ["a cork board", r.pick([1.8, 2.4, 2.8])]] as const), mu = r.pick([0.25, 0.3, 0.4, 0.5, 0.6]), W = m * g, who = r.pick(PEOPLE);
        if (W / mu > 200) return null;
        return typed(
          `${who} presses ${thing} of ${m} kg flat against a wall with one hand, straight toward the wall. The coefficient at rest is ${mu} between them and the wall, and the hand itself does not hold up any weight. How hard must ${who} press so that it does not slide down?`,
          ["N", "Here the hand does the pressing and the weight does the pulling. Friction has to be as large as the weight."],
          [W / mu, `Friction must carry the weight of ${num(W)} N, and it is only ${mu} of the press. So the press must be ${num(W)} / ${mu} = ${num(W / mu)} N.`],
          [
            [mu * W, "You let the weight do the pressing, as on a floor. Here the weight pulls along the wall, and the hand presses.", "rule-is-law", `${mu} × ${num(W)} = ${num(mu * W)} N`],
            [W, "Pressing as hard as it weighs is not enough. Only a part of the press comes back as friction.", "stopped-early", `${m} × 9.8 = ${num(W)} N`],
            [m / mu, "You put the kilograms in where the weight in newtons belongs.", "unit-slip", `${m} / ${mu} = ${num(m / mu)}`],
          ],
          ["Down the wall pulls the whole weight. Into the wall presses only the hand.", `To hold it, friction must be ${m} × 9.8 = ${num(W)} N, up.`, `At most friction is ${mu} times the press P. So ${mu} × P must reach ${num(W)} N.`, `P = ${num(W)} / ${mu} = ${num(W / mu)} N.`],
          `That is much more than its weight. On a wall you have to press harder than you would have to lift.`,
          () => solve((P) => overSpots(P, mu) - W, 0, 20 * W),
        );
      }
      const [thing, m] = r.pick([["crate", r.pick([50, 80, 100, 200])], ["refrigerator", r.pick([60, 70, 90])], ["piano", r.pick([200, 250, 300])], ["stack of bricks", r.pick([300, 400, 500])]] as const), mu = r.pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5]), a = mu * g;
        return typed(
          `${capital(an(`${m} kg`))} ${thing} stands loose on the flat bed of a truck. The coefficient at rest is ${mu}. How quickly may the truck speed up at most if the ${thing} is not to slide?`,
          ["m/s²", `What is the only thing that can speed up the ${thing}? How much of that can it get?`],
          [a, `Only friction can take the ${thing} along, and it gives at most ${mu} × m g. Divided by m that is ${mu} × 9.8 = ${num(a)} m/s².`],
          [
            [a * m, `That is the largest friction in newtons. Divide by the ${m} kg to get the acceleration.`, "stopped-early", `${mu} × ${m} × 9.8 = ${num(a * m)} N`],
            [g / mu, "You divided by the coefficient. Then a slippery bed would be better than a rough one.", "upside-down", `9.8 / ${mu} = ${num(g / mu)}`],
            [g, `Only the share ${mu} of the pressing force comes as friction. All 9.8 would need a coefficient of 1.`, "one-of-two", "The whole weight presses: 9.8 m/s²"],
          ],
          [`The ${thing} must speed up with the truck. The only thing that pushes it forward is the friction from the bed.`, `At rest on the bed, friction can give at most ${mu} × ${m} × 9.8 = ${num(a * m)} N.`, `So the largest acceleration is ${num(a * m)} / ${m} = ${num(a)} m/s².`, "The mass has dropped out. It is μ g, for a feather as for a piano."],
          `Here friction pushes forward, along with the motion. It works against the sliding on the bed, not against the truck. Braking harder than this would send the ${thing} into the cab.`,
          () => solve((A) => A * m - overSpots(m * g, mu), 0, 30),
        );
    },
  },
  {
    id: "touching", name: "What touching really means", concept: true,
    spot: "The question is why things rub, stick, squeak or mend, or whether the size, the smoothness or the cleanness of a surface matters.",
    teach: [
      "Walk barefoot over a pebble beach. Your whole weight stands on a few stones, and you feel each of them. Put on a heavy backpack, and your feet sink in until more stones help to carry. Two solid things meet in the same way. The tips of their roughness carry everything, and they are squashed until there is just enough of them for the load.",
      "How much is that? A 10 kg block of steel on a steel plate truly touches on something like a twentieth of a square millimeter in all, less than the head of a pin. It hardly matters how large its face is. Twice the load, and it is about twice as much. That is why friction goes with the pressing force and not with the size of the face.",
      "At those tips the atoms hold on to each other just as they do inside a solid. But the pull between atoms reaches only as far as the next atom: twice the distance, and it is 128 times weaker. So what lies in between decides nearly everything. A film of grease, rust or water, one molecule thick, keeps the two apart. Take it away, and they grab.",
    ],
    see: {
      demo: { plot: "atompull" },
      guess: "Below zero the two atoms pull on each other. The pull is strongest, −1.00, at a distance of 1.11. Read off how much is left at 2.22, twice as far. About half? A quarter? Guess first.",
      saw: "Only −0.02 is left, almost nothing. Two atoms have to come nearly as close as neighbors inside a solid before they hold each other. A gap of one more atom is enough to lose the grip.",
    },
    plan: [
      "Picture the two surfaces as mountains that meet at a few peaks.",
      "Ask how hard they are pressed. That sets how much truly touches.",
      "Ask what lies between the peaks: grease, rust, water, air, or nothing at all.",
      "Remember how short the reach is. Only atoms that are as near as neighbors in a solid hold each other.",
    ],
    say: {
      ask: "If all atoms attract each other, why doesn't a broken cup hold when you press the pieces together?",
      points: ["The pull reaches only about one atom far", "The broken faces meet at just a few peaks", "Dust, grease and air have settled on them", "Glue helps because it flows into the valleys and gets near enough everywhere"],
      model: "Atoms hold each other only when they are as close as neighbors in a solid. When I press the pieces together, they meet at a few peaks, and everywhere else there is a gap of many atoms. There the pull is as good as gone. And dust and grease have settled on the break, so even at the peaks few atoms meet. Glue is liquid at first. It flows into the valleys, gets close to both sides, and then hardens.",
    },
    step: "Mountains on a tabletop",
    before: { lesson: "atoms", what: "that everything is made of atoms that attract each other close by and push when squeezed" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, wide, small] = r.pick([["A wooden block", "its large face", "its smallest face"], ["A thick book", "its cover", "its spine"], ["A steel bar", "its broad side", "its narrow side"], ["A domino", "its flat face", "its edge"]] as const);
          return situation(
            `${thing} is pulled slowly over a table, once lying on ${wide} and once standing on ${small}. The friction is about the same. How can that be?`,
            ["The weight, not the face, decides how much truly touches", "They meet only at small spots. The same weight squashes the peaks until the same amount of surface carries it, whichever face is below."],
            [["Friction has nothing to do with the surfaces at all", "It does. On ice it would be much smaller. Only the size of the face does not matter.", "rule-is-law"], [`On ${wide} it is really larger, only too little to notice`, "It would be several times larger if all of the face touched. It is not, because hardly any of it does.", "touch-by-eye"]],
            ["Under a microscope both surfaces are mountains. They meet only at some peaks.", "The peaks are squashed until they can carry the weight.", "The weight is the same both times, so the same amount truly touches, and the friction is the same."],
            "On the small face each spot of the table is pressed harder, but there are fewer spots.",
            "Push the weight up instead of the size: lay a second one on top, and the friction doubles at once.",
          );
        },
        situation(
          "You rub your hands together, and they get warm. Where does the heat come from?",
          ["Your work leaves the atoms at the touching spots jiggling", "The atoms there catch, bend and snap free. So the work of your muscles ends up in their jiggling, and that jiggling is heat."],
          [["Your body is warm, and rubbing brings that warmth out", "It also works with two cold sticks. The heat is new. It comes from the work of your arms.", "one-of-two"], ["Friction is a kind of heat, so where there is friction there is heat", "That only puts one name in the place of another. What happens at the surface is still not said.", "name-for-cause"]],
          ["The skin touches at small peaks. When you move your hands, atoms there catch on each other.", "They bend, snap free and swing back and forth. That is jiggling, and jiggling atoms are what we call heat."],
          "Press harder, and more spots catch. Your hands get warm faster.",
          "Hold them still, pressed together just as hard, and nothing gets warmer. The sliding is needed.",
        ),
        (r) => {
          const thing = r.pick(["cup", "plate", "flower pot", "tile"]);
          return situation(
            `A ${thing} breaks cleanly in two. You press the pieces together again as hard as you can. Why do they not hold?`,
            ["Only a few atoms of the two faces get near enough to hold each other", "The pull between atoms is good for about one atom's distance, and the faces meet only at some peaks."],
            [[`The atoms at the break lost their pull when the ${thing} broke`, "They still have it. Each half holds together as firmly as before.", "name-for-cause"], ["You would have to press just as hard as the blow that broke it", "Pressing harder brings only a few more peaks together. The valleys stay open.", "touch-by-eye"]],
            ["Two atoms pull on each other strongly only when they are as near as neighbors in a solid.", "The two faces look as if they fit. In truth they meet at some peaks, and elsewhere there are gaps many atoms wide."],
            "Glue works because it is a liquid at first and fills the gaps.",
            "Melt the edges, as with glass in a flame, and they do join: now the atoms can flow together everywhere.",
          );
        },
        (r) => {
          const k = r.pick([2, 3, 4, 5]), thing = r.pick(["brick", "crate", "book", "box"]);
          return situation(
            `You pull a ${thing} over the floor. Then you load it until it weighs ${fold(k)} as much, and the friction is ${fold(k)} as large. What has changed at the bottom?`,
            [`About ${fold(k)} as much of the two surfaces truly touches`, "The peaks are squashed until they can carry the load, and that takes more touching surface."],
            [["The same surface touches, because the bottom is as large as before", "The bottom is as large as before. But only its peaks touch, and now more of them do.", "touch-by-eye"], ["The coefficient μ has grown", `The coefficient is the friction for each newton of load. The load is ${fold(k)} as large and the friction too, so μ is the same.`, "one-of-two"]],
            ["The surfaces meet at peaks.", `${capital(fold(k))} the load squashes them until about ${fold(k)} as much surface touches.`, "At each spot the atoms hold on as before, so the friction grows with the load."],
            "That is the whole meaning of F = μN: a fixed share of the load.",
            "Electric tests agree: the more two metal blocks are pressed together, the better a current passes between them, as if through more bridges.",
          );
        },
      ],
      2: [
        (r) => {
          const [what, how] = r.pick([["a drinking glass and a mirror", "washed with soapy water"], ["two plates of steel", "wiped with a strong solvent until no trace of oil is left"], ["a glass bowl and a glass shelf", "scrubbed with dish soap"], ["two copper blocks", "freshly sanded and washed with solvent"]] as const);
          return situation(
            `Somebody slides ${what} over each other. Then both are ${how}. What happens to the friction?`,
            ["It gets larger, because the thin film of grease that kept them apart is gone", "Everything that has been handled wears such a film. Without it, atoms of one side get near those of the other."],
            [["It gets smaller, because clean surfaces are smoother", "To the eye they are. But what they slid on before was the grease, not their own surface.", "touch-by-eye"], ["It stays the same, because the two materials have their fixed coefficient", "That number belongs to the surfaces as they are, with their film. Change the film, and you change the number.", "rule-is-law"]],
            ["Before, a film one molecule thick or more lay between the two.", "The pull between atoms reaches hardly farther than one atom. So the film kept most of them out of reach.", "Now the film is gone. At the peaks, atom meets atom, and they hold on to each other."],
            "Clean glass even squeaks and scratches. A film one molecule thick cuts its friction to about a tenth.",
            "Breathe on the clean surface or touch it with a finger, and it slips more easily again.",
          );
        },
        (r) => {
          const [part, away] = r.pick([["a hinge of a satellite", "its coating has worn off"], ["the lid of a space probe", "the oil on its rim has dried up and gone"], ["a metal pin of a folded antenna", "its coating was rubbed off on the way"]] as const);
          return situation(
            `In space ${part} no longer moves. Engineers think that ${away}. Why does that matter more in space than on the ground?`,
            ["In space the bare metal gets no new skin from the air", "On the ground a rubbed spot gets a new skin of oxide in an instant. In space it stays clean, and clean metal bonds to clean metal."],
            [["Without air there is no friction, so the parts cannot slide properly", "The push of the air on fast things does come from the air. But this friction comes from where the two metals touch.", "rule-is-law"], ["Metal gets sticky in the cold of space", "\"Sticky\" is a name for what happens, not the reason. The reason is what lies between the two metals, or no longer does.", "name-for-cause"]],
            ["In air every metal wears a skin of oxide, grease and water. It keeps the atoms of two parts away from each other.", "Where the skin is rubbed off in space, nothing brings it back.", "Now bare atoms meet, and they hold on as they do inside the metal. The two parts become one."],
            "It is called cold welding. The antenna of the Galileo probe probably jammed in this way in 1991.",
            "The same parts slid well in tests on the ground, where the air kept renewing the skin.",
          );
        },
        (r) => {
          const [pair, book, mine] = r.pick([["steel on steel", 0.6, 0.2], ["copper on copper", 1, 0.4], ["glass on glass", 0.9, 0.2]] as const), who = r.pick(PEOPLE);
          return situation(
            `A table lists a friction coefficient of ${book} for ${pair}. ${who} measures ${mine} on two pieces from the workshop. What is the most likely reason?`,
            ["The pieces wear another skin of oxide, grease or water than those in the table", "The number is mostly about the skin, and that is different on every piece."],
            [[`${who} must have made a mistake, because a coefficient is a fixed number of nature`, "It is not a constant like the G of gravity. It depends on how the two surfaces were treated.", "rule-is-law"], [`${who}'s pieces are smaller than those in the table`, "The size of the face hardly matters. The weight decides how much truly touches.", "touch-by-eye"]],
            ["What rubs are the outermost layers of atoms on both sides.", "On things that have been handled, those are not clean metal or glass but a skin.", "So the number tells about the skin. A trace of oil can cut it to a third."],
            "For real brakes and bearings engineers measure the number on the parts themselves.",
            "Clean the pieces well and measure again: the number jumps up, though the material is the same.",
          );
        },
        (r) => {
          const [thing, days] = r.pick([["A heavy cupboard", "ten years"], ["A crate", "three weeks"], ["A stone slab on a stone floor", "a hundred years"]] as const);
          return situation(
            `${thing} has stood in its place for ${days}. It takes a hard push to get it moving. Once it slides, a smaller push is enough. Why?`,
            ["At rest the touching peaks have time to settle in", "They creep closer and grow together a little. Sliding, each spot touches only for a moment and has no time for that."],
            [["A thing at rest has a force in it that wants to stay at rest", "That gives the fact a name. What holds it are the spots where it touches the floor.", "name-for-cause"], ["Once it moves, its own motion pushes it along", "Motion is no push. The floor holds it back all the time, only less firmly than before.", "force-left-over"]],
            ["At rest, the peaks of both surfaces are pressed into each other. With time they creep closer, and more atoms bond.", "The push must break all these spots loose.", "While it slides, spots form and break all the time, and none of them gets time to settle. So the coefficient for sliding is smaller."],
            "That is why there are two coefficients for each pair of materials.",
            "Stop pushing for a moment, and the first jerk is needed again, though the floor and the weight have not changed.",
          );
        },
        (r) => {
          const k = r.pick([2, 3]), f = k ** 7;
          return situation(
            `The pull between two atoms without charge fades as 1/r⁷. You take them ${k === 2 ? "twice" : "three times"} as far apart. How much of the pull is left?`,
            [`One part in ${num(f)}`, `Seven factors of ${k}, multiplied together, make ${num(f)}.`],
            [[`One part in ${k}`, "That would be an even fading, 1/r. Here the distance comes in seven times.", "forgot-the-square", [`1 / ${k}`]], [`One part in ${k * k}`, "That is the fading of gravity, 1/r². The pull between two atoms dies much sooner.", "rule-is-law", [`1 / ${k}² = 1 / ${k * k}`]], [`One part in ${7 * k}`, `A seventh power is ${k} times itself, seven times over. You took ${k} × 7.`, "upside-down", [`${k} × 7 = ${7 * k}`]]],
            [`At ${fold(k)} the distance each 1/r becomes 1/${k}.`, `There are seven of them: ${Array(7).fill(k).join(" × ")} = ${num(f)}.`, `So 1/${num(f)} of the pull is left.`],
            "This is why a gap of a few atoms is as good as a gap of a meter.",
            "Do it one factor at a time and watch the pull die: after the first two factors you have what gravity would lose, and five more are still to come.",
          );
        },
      ],
      3: [
        situation(
          "Two glass plates are polished perfectly flat and cleaned with great care. Laid on each other, they hold together without any glue, and can hardly be pulled apart. What is different from the pieces of a broken cup?",
          ["Nearly all the atoms of the faces come close enough to hold", "The pull is the same as always. What is new is how many atoms are within its reach."],
          [["Polishing gives the glass a power to stick", "That is only a name for what you see. Polishing takes the mountains away, and that is what counts.", "name-for-cause"], ["Smooth faces have no friction, so nothing pushes them apart", "It is the other way around. With no mountains and no dirt they get closer than ever, and hold on better.", "touch-by-eye"]],
          ["Atoms pull on each other in every piece of matter, but only over about one atom's distance.", "Ordinary faces meet at a few peaks, and dirt keeps the rest apart.", "Take away the peaks and the dirt, and the faces meet nearly everywhere. Then they hold almost like one piece."],
          "Makers of optical instruments join prisms in this way.",
          "One grain of dust between the plates, and they fall apart again. It keeps them only a hair's breadth away, but that is many thousands of atoms.",
        ),
        situation(
          "A gecko runs up a clean window and even hangs from the ceiling. Its toes are dry, and it can do this in a vacuum too. What holds it?",
          ["The pull between atoms of its toes and of the glass", "Its toes carry millions of very fine hairs, and each hair splits into hundreds of tips. They bend into every hill and valley, so a great many atoms come within reach."],
          [["Suction, as with a rubber cup pressed on the glass", "That is how a rubber cup holds, with the air that presses from outside. It could not work in a vacuum.", "rule-is-law"], ["A sticky glue that its toes leave on the glass", "The toes are dry and have no glands that could make a glue. And it would have to let go again at every step.", "name-for-cause"]],
          ["No glue and no suction, so it must be the plain pull between atoms.", "That pull reaches only about one atom far. A stiff foot would touch at a few peaks and fall off.", "The hairs are so fine and soft that their tips lie close against the glass almost everywhere. Many tiny pulls add up to more than its weight."],
          "It lets go by rolling its toes up, so that the tips peel off a few at a time.",
          "On a very rough or dusty wall it slips. There the tips no longer get close enough.",
        ),
        (r) => {
          const [grain, big] = r.pick([["Flour", "rice"], ["Fine dust", "sand"], ["Chalk dust", "coarse salt"]] as const);
          return situation(
            `${grain} clings to a smooth upright wall, while grains of ${big} slide off, though the pull between atoms is the same. A grain of the powder is 100 times smaller across. Why does it stay?`,
            ["Its weight is a million times smaller, and its hold is not", "The weight goes with the volume, 100 × 100 × 100. The hold comes from the few atoms where the grain touches, for a large grain and for a small one."],
            [["Small grains have stronger atoms", "The atoms are of the same kind. The difference is how much weight hangs on the touching ones.", "one-of-two"], ["Its weight is 100 times smaller, and that is just enough", "It is smaller in all three directions: length, width and height. That makes a million.", "forgot-the-square", ["100 times smaller, 100 times lighter"]]],
            ["Each grain touches the wall at some small spots. There a few atoms hold on.", "The weight is all that pulls it off. 100 times smaller across means 100 × 100 × 100 = 1,000,000 times lighter.", "For the powder the hold at the spots is far more than its weight. For the large grain it is far less."],
            "This is also why chalk stays on a board and dust stays on a ceiling.",
            "Let the powder clump together into a pea, and it falls off. The stuff is the same, only the weight for each touching spot has changed.",
          );
        },
        (r) => {
          const [thing, song] = r.pick([["A door hinge", "creaks"], ["A chalk on a board", "squeals"], ["A wet finger on the rim of a wine glass", "makes it sing"], ["A bow on a violin string", "makes a tone"], ["An old train brake", "screeches"]] as const);
          return situation(
            `${thing} ${song}: it holds and slips, hundreds of times each second. Suppose friction were exactly as large while sliding as at rest. What would you hear?`,
            ["Hardly anything, because it would slide on evenly", "The jerks come from the drop. When it breaks loose, friction gets smaller, and it shoots ahead until it catches again."],
            [["The same sound, because rubbing always makes noise", "Rubbing alone makes at most a soft hiss. A tone needs something that starts and stops again and again.", "rule-is-law"], ["A louder one, because there would be more friction", "More friction does not make a tone. What does is the difference between holding and sliding.", "one-of-two"]],
            ["It holds, and the pull on it grows, until the limit at rest is reached.", "It breaks loose. Now friction is smaller than the pull, so it jumps ahead. The pull gets weaker, it stops, and holds again.", "Without a difference between the two frictions there would be no jump. It would slide on steadily."],
            "A drop of oil ends the creaking of a door, because on oil there is hardly a difference left.",
            "Violinists put rosin on the bow. It grips well at rest and slips easily in motion, which makes that difference as large as possible.",
          );
        },
      ],
    }),
  },
  {
    id: "springs", name: "Everything solid is a spring",
    spot: "Something is stretched, squeezed or loaded a little, and the question asks for the force, the stretch or the stiffness k. Or you wonder how a table knows how hard to push.",
    teach: [
      "Lie down on a mattress. It gives way until it carries you, and then it stops. A child sinks in less, and two people sink in more. Nobody tells the mattress how heavy you are: its sinking is the answer. A wooden bench does the same, only a hundred times less, and a concrete floor less still.",
      "Put numbers to it. A shelf sags 2 mm under 10 books. Under 20 books it sags 4 mm, and under 30 it sags 6 mm. The force divided by the sag is always the same number. That is the stiffness k, in newtons for each meter, and F = k x. In −k x the minus only says that the spring pushes back, against the change.",
      "Why does it go so evenly? Think of a marble at the bottom of a round bowl. Move it a little, and the slope pushes it back a little. Any smooth curve looks straight when you come close enough to it. The force between two atoms is such a curve, and it goes through zero where they rest. So close by it is a straight line: twice the change, twice the force. Pull too far, and the curve bends away. There the rule ends.",
    ],
    see: {
      demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.25 }, sliders: ["springConstant", "displacement"] },
      guess: "The spring has k = 20 N/m and is pulled out by 0.25 m. How large is its force at the start? Then double both the stiffness and the stretch. How large will it be now?",
      saw: "It begins with 5 N, and with both doubled it is 20 N, four times as much. Let it swing and watch the force: it is largest at the two ends, and it is zero for a moment each time the block comes through its resting place.",
    },
    plan: [
      "Turn centimeters and millimeters into meters, and kilograms into newtons.",
      "Find the force on this one spring. Do several springs share the load, or does each of them carry all of it?",
      "Use F = k x, solved for what is asked: x = F / k, or k = F / x.",
      "Turn the answer back into the unit that is asked for.",
      "Check: a stiffer spring must stretch less.",
    ],
    say: {
      ask: "How can a lifeless table push up with exactly the weight of whatever you put on it?",
      points: ["The table gives way a tiny bit under the load", "Its atoms are pushed closer together, and they push back", "The more they are squeezed, the harder they push", "It sinks until the push is as large as the weight, and there it stays"],
      model: "The table is like a very stiff spring. When I put a book on it, it sinks a little, far less than I can see. That brings its atoms a bit closer together, and they push back harder the closer they come. It goes on sinking until the push matches the weight. A heavier book needs a bit more sinking. So the table does not know anything. It gives way until it fits.",
    },
    step: "Springs and atoms",
    before: { lesson: "newtons-laws", what: "at rest all the forces on a thing add up to zero" },
    make: (r, level) => {
      if (level === 1) {
        const [thing, k, stretches] = r.pick([["The spring in a luggage scale", 4000, [2, 2.5, 3, 4, 5, 6]], ["A screen door spring", 150, [10, 15, 20, 25, 30, 40]], ["A thin steel spring", 300, [1, 1.2, 1.5, 2, 3]], ["A soft toy spring", 5, [10, 20, 30, 40, 50]], ["A trampoline spring", 5000, [2, 3, 4, 5, 6]], ["The spring of a hanging scale", 1200, [0.5, 1, 1.5, 2, 2.5]], ["A bungee cord", 80, [50, 75, 125, 150, 250]]] as const);
        const cm = r.pick(stretches), x = cm / 100, F = k * x;
        /** Adds up the force that comes with each hundredth of the stretch. */
        const grown = (stiff: number, far: number) => { let f = 0; for (let i = 0; i < 100; i++) f += (stiff * far) / 100; return f; };
        if (r.chance(0.5)) return typed(
          `${thing} has a stiffness of ${num(k)} N/m. How hard does it pull when it is stretched by ${num(cm)} cm?`,
          ["N", "The stiffness counts newtons for each meter. How many meters is the stretch?"],
          [F, `${num(cm)} cm is ${num(x)} m, and ${num(k)} × ${num(x)} = ${num(F)} N.`],
          [
            [k * cm, `You put in ${num(cm)} as if it were meters. It is ${num(x)} m.`, "unit-slip", `${num(k)} × ${num(cm)} = ${num(k * cm)} N`],
            [k / cm, "You divided. More stretch must give more pull.", "upside-down", `${num(k)} / ${num(cm)} = ${num(k / cm)} N`],
            [k, `That is the pull for a whole meter of stretch.`, "stopped-early", `${num(k)} N`],
          ],
          [`The stiffness is in newtons for each meter, so turn the stretch into meters: ${num(cm)} cm = ${num(x)} m.`, `F = k x = ${num(k)} × ${num(x)} = ${num(F)} N, back toward its resting length.`],
          `That is what you need to hold up ${num(F / g, 2)} kg.`,
          () => grown(k, x),
        );
        return typed(
          `${thing} has a stiffness of ${num(k)} N/m. It is pulled with ${num(F)} N. By how many centimeters does it get longer?`,
          ["cm", "x = F / k gives meters. Turn them into centimeters at the end."],
          [cm, `x = ${num(F)} / ${num(k)} = ${num(x)} m, which is ${num(cm)} cm.`],
          [
            [x, `That is the stretch in meters. In centimeters it is 100 times the number.`, "unit-slip", `${num(F)} / ${num(k)} = ${num(x)}`],
            [k / F, "The fraction is upside down. A stiffer spring must stretch less.", "upside-down", `${num(k)} / ${num(F)} = ${num(k / F)}`],
            [cm / 2, "You let the two ends share the pull. But each end is pulled with all of it, one end by you and the other by whatever holds it.", "rule-is-law", `${num(F)} / 2 = ${num(F / 2)} N`, `${num(F / 2)} / ${num(k)} = ${num(x / 2)} m, so ${num(cm / 2)} cm`],
          ],
          [`It gets longer until it pulls back just as hard: k x = ${num(F)} N.`, `x = ${num(F)} / ${num(k)} = ${num(x)} m.`, `In centimeters that is ${num(cm)}.`],
          "Check it the other way: the stiffness times this stretch in meters gives the force again.",
          () => 100 * solve((far) => grown(k, far) - F, 0, 10),
        );
      }
      if (level === 2) {
        if (r.chance(0.4)) {
          const m1 = r.pick([2, 3, 4, 5, 6, 8]), each = r.pick([0.4, 0.5, 0.6, 0.8, 1.2, 1.5]), more = r.not(2, 12, [m1]), sag1 = m1 * each, all = (m1 + more) * each, [thing, load] = r.pick([["A bookshelf", "books"], ["A wooden plank between two chairs", "flower pots"], ["A folding table", "dishes"]] as const);
          return typed(
            `${thing} sags ${num(sag1)} mm when ${m1} kg of ${load} are put on it. Now ${more} kg more are added. How far does it sag in all?`,
            ["mm", "For small changes the sag goes evenly with the whole load."],
            [all, `Each kilogram makes ${num(sag1)} / ${m1} = ${num(each)} mm. In all there are ${m1 + more} kg, so ${m1 + more} × ${num(each)} = ${num(all)} mm.`],
            [
              [more * each, `That is only what the new ${more} kg add. The first ${m1} kg are still there.`, "one-of-two", `${more} × ${num(each)} = ${num(more * each)} mm`],
              [sag1 + more, "You added kilograms to millimeters. First find how many millimeters each kilogram makes.", "unit-slip", `${num(sag1)} + ${more} = ${num(sag1 + more)}`],
              [(sag1 * (m1 + more) ** 2) / m1 ** 2, "You used the square of the load. Close to rest the force is a straight line, so the sag goes evenly.", "rule-is-law", `(${m1 + more} / ${m1})² × ${num(sag1)} = ${num((sag1 * (m1 + more) ** 2) / m1 ** 2)}`],
            ],
            [`It acts like a spring: the sag goes evenly with the load.`, `Each kilogram makes ${num(sag1)} / ${m1} = ${num(each)} mm.`, `The whole load is ${m1} + ${more} = ${m1 + more} kg.`, `${m1 + more} × ${num(each)} = ${num(all)} mm.`],
            "This holds as long as the sag stays small. Load it far too much, and something gives way.",
            () => { let sag = 0; for (let i = 0; i < 10 * (m1 + more); i++) sag += each / 10; return sag; },
          );
        }
        const [thing, k, loads, unit, by] = r.pick([["A tabletop", 200000, [["a laptop", 2], ["a big dictionary", 3], ["a full pot", 5], ["a sewing machine", 8], ["a small aquarium", 20]], "mm", 1000], ["The metal spring of a hanging scale", 2000, [["a bag of apples", 2], ["a melon", 4], ["a fish", 3], ["a sack of potatoes", 5]], "cm", 100], ["A strong rubber band", 60, [["a bunch of keys", 0.2], ["a full mug", 0.5], ["a book", 0.4], ["a bottle of milk", 1]], "cm", 100], ["A steel shelf", 50000, [["a printer", 8], ["a crate of bottles", 15], ["a toolbox", 12], ["a box of paper", 25]], "mm", 1000]] as const);
        const [load, m] = r.pick(loads as readonly (readonly [string, number])[]), W = m * g, x = W / k, stands = thing.includes("top") || thing.includes("shelf");
        return typed(
          `${thing} acts like a spring with k = ${num(k)} N/m. ${capital(load)} of ${num(m)} kg ${stands ? "is put on it" : "hangs on it"}. By how many ${unit === "mm" ? "millimeters" : "centimeters"} does it ${stands ? "sink" : "get longer"}?`,
          [unit, "It gives way until its push or pull is as large as the weight in newtons."],
          [x * by, `The weight is ${num(m)} × 9.8 = ${num(W)} N. So x = ${num(W)} / ${num(k)} = ${num(x)} m, which is ${num(x * by)} ${unit}.`],
          [
            [(m / k) * by, "You used the kilograms. The spring has to match the weight in newtons, 9.8 for each kilogram.", "unit-slip", `${num(m)} / ${num(k)} = ${num(m / k)} m, so ${num((m / k) * by)} ${unit}`],
            [x, `That is in meters. The question asks for ${unit}.`, "unit-slip", `${num(W)} / ${num(k)} = ${num(x)}`],
            [k / W, "The fraction is upside down. A stiffer thing must give way less.", "upside-down", `${num(k)} / ${num(W)} = ${num(k / W)}`],
          ],
          [`It gives way until it carries the whole weight: ${num(m)} × 9.8 = ${num(W)} N.`, `k x = ${num(W)}, so x = ${num(W)} / ${num(k)} = ${num(x)} m.`, `That is ${num(x * by)} ${unit}.`],
          k > 100000 ? `${x < 3e-4 ? "Far too little to see." : "Hardly enough to see."} A sheet of paper is about 0.1 mm thick.` : "Twice the load would make it twice as much.",
          // Another way: let it down in small steps until the push matches.
          () => { let deep = 0; const step = x / 3000; while (k * deep < W) deep += step; return deep * by; },
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [thing, n, k, story, m] = r.pick([["The body of a car", 4, r.pick([20000, 25000, 30000]), "four people get in, together", r.pick([260, 280, 300, 320])], ["The body of a van", 4, r.pick([30000, 40000]), "a load is put in, evenly over the four wheels,", r.pick([400, 500, 600, 800])], ["A garden swing seat", 2, r.pick([2000, 2500, 3000]), "a child sits down,", r.pick([25, 30, 35, 40])], ["A small trampoline", 30, r.pick([400, 500, 600]), "somebody stands still in the middle,", r.pick([50, 60, 70, 80])]] as const);
        const W = m * g, x = W / (n * k);
        return typed(
          `${thing} ${thing.includes("swing") ? "hangs from" : "rests on"} ${n} equal springs side by side, each with k = ${num(k)} N/m along the way it moves. Now ${story} ${m} kg. By how many centimeters does it sink?`,
          ["cm", `The ${n} springs share the load. How much does each one get?`],
          [x * 100, `Each spring carries ${num(W)} / ${n} = ${num(W / n, 4)} N, so each gives way by ${num(W / n, 4)} / ${num(k)} = ${num(x)} m, or ${num(x * 100)} cm.`],
          [
            [x * 100 * n, `You let one spring carry it all. There are ${n}, and they share the load.`, "one-of-two", `${num(W)} / ${num(k)} = ${num(x * n)} m, so ${num(x * n * 100)} cm`],
            [(x * 100) / g, "You used the kilograms as if they were newtons.", "unit-slip", `${m} / (${n} × ${num(k)}) = ${num(x / g)} m, so ${num((x * 100) / g)} cm`],
            [(x * 100) / n, `You divided by ${n} twice. The springs share the load once, and all of them sink by the same amount.`, "rule-is-law", `${num(x * 100)} / ${n} = ${num((x * 100) / n)} cm`],
          ],
          [`The new weight is ${m} × 9.8 = ${num(W)} N.`, `Side by side, all springs give way by the same amount, and their pushes add up. So each carries ${num(W)} / ${n} = ${num(W / n, 4)} N.`, `One spring gives way by ${num(W / n, 4)} / ${num(k)} = ${num(x)} m.`, `That is ${num(x * 100)} cm, and it is how far everything sinks.`],
          `Together they are as stiff as one spring with ${n} × ${num(k)} = ${num(n * k)} N/m. More springs side by side make it stiffer.`,
          () => { let deep = 0; const step = x / 3000; const push = () => { let all = 0; for (let i = 0; i < n; i++) all += k * deep; return all; }; while (push() < W) deep += step; return deep * 100; },
        );
      }
      if (kind === 1) {
        const k1 = r.pick([100, 200, 300, 400]), k2 = r.pick([150, 250, 500, 600]), F = r.pick([6, 9, 12, 15, 18, 24, 30]), x1 = F / k1, x2 = F / k2, x = (x1 + x2) * 100, [hook, load] = r.pick([["the ceiling", "A weight"], ["a beam", "A lamp"], ["a hook", "A flower basket"]] as const);
        return typed(
          `Two springs hang one below the other from ${hook}, with ${k1} N/m and ${k2} N/m. ${load} of ${F} N hangs from the lower one. By how many centimeters do the two get longer together? The springs themselves weigh almost nothing.`,
          ["cm", "What does the upper spring have to hold? And the lower one?"],
          [x, `Each of them pulls with the full ${F} N. That makes ${num(x1 * 100)} cm and ${num(x2 * 100)} cm, together ${num(x)} cm.`],
          [
            [(F / (k1 + k2)) * 100, "You added the two stiffnesses. That holds for springs side by side, which share the load. Here each one carries all of it.", "rule-is-law", `${F} / (${k1} + ${k2}) = ${num(F / (k1 + k2))} m, so ${num((F / (k1 + k2)) * 100)} cm`],
            [x / 2, "You gave each spring half of the load. But the lower one holds the whole weight, and the upper one holds the lower one with the weight on it.", "rule-is-law", `${F} / 2 = ${num(F / 2)} N for each`, `${num(F / 2)} / ${k1} + ${num(F / 2)} / ${k2} = ${num(x / 200)} m, so ${num(x / 2)} cm`],
            [x1 * 100, "That is only the upper spring. The lower one gets longer too.", "one-of-two", `${F} / ${k1} = ${num(x1)} m, so ${num(x1 * 100)} cm`],
            [x2 * 100, "That is only the lower spring. The upper one gets longer too.", "one-of-two", `${F} / ${k2} = ${num(x2)} m, so ${num(x2 * 100)} cm`],
          ],
          [`The lower spring holds the weight, so it pulls with ${F} N. The upper one is pulled down by the lower one with the same ${F} N.`, `Upper: ${F} / ${k1} = ${num(x1)} m. Lower: ${F} / ${k2} = ${num(x2)} m.`, `Both add to the length: ${num(x1)} + ${num(x2)} = ${num(x1 + x2)} m, which is ${num(x)} cm.`],
          "In a row, springs get softer. That is why a long rubber band is easier to stretch than a short piece of it.",
          () => { let a = 0, b = 0; for (let i = 0; i < 20000; i++) { a += 0.1 * (F - k1 * a) / k1; b += 0.1 * (k1 * a - k2 * b) / k2; } return (a + b) * 100; },
        );
      }
      const m = r.pick([0.5, 1, 1.5, 2, 3]), k = r.pick([100, 150, 200, 250, 400]), a = r.pick([1, 1.2, 1.5, 2, 2.5]), up = r.chance(0.6), pull = m * (g + (up ? a : -a)), x = (pull / k) * 100, thing = r.pick(["A fish", "A bag of apples", "A bunch of bananas", "A stone"]);
      return typed(
        `${thing} of ${num(m)} kg hangs on a spring with k = ${k} N/m in an elevator. The elevator sets off ${up ? "upward" : "downward"} and gains speed at ${num(a)} m/s². By how many centimeters is the spring stretched, once it has stopped bobbing?`,
        ["cm", "The spring pulls up, the weight pulls down. Which way must the total point?"],
        [x, `The spring has to pull with ${num(m)} × (9.8 ${up ? "+" : "−"} ${num(a)}) = ${num(pull)} N. So it is stretched by ${num(pull)} / ${k} = ${num(x / 100)} m, or ${num(x)} cm.`],
        [
          [((m * g) / k) * 100, "That is the stretch at rest. But now the spring also has to deal with the change of speed.", "one-of-two", `${num(m)} × 9.8 / ${k} = ${num((m * g) / k)} m, so ${num(((m * g) / k) * 100)} cm`],
          [((m * (g - (up ? a : -a))) / k) * 100, `The ${num(a)} went in with the wrong sign. The total must point ${up ? "up, so the spring pulls harder" : "down, so the spring pulls less"} than the weight.`, "directions-dropped", `${num(m)} × (9.8 ${up ? "−" : "+"} ${num(a)}) / ${k} = ${num((m * (g - (up ? a : -a))) / k)} m, so ${num(((m * (g - (up ? a : -a))) / k) * 100)} cm`],
          [((m * a) / k) * 100, "That is only the total force divided by k. The spring also has to hold up the weight.", "one-of-two", `${num(m)} × ${num(a)} / ${k} = ${num((m * a) / k)} m, so ${num(((m * a) / k) * 100)} cm`],
        ],
        [`Two forces act: the weight, ${num(m)} × 9.8 = ${num(m * g)} N down, and the spring, k x up.`, `The total must be m a, ${num(m * a)} N ${up ? "up" : "down"}. So the spring pulls with ${num(m * g)} ${up ? "+" : "−"} ${num(m * a)} = ${num(pull)} N.`, `x = ${num(pull)} / ${k} = ${num(x / 100)} m, which is ${num(x)} cm.`],
        `A scale marked in kilograms would show ${num(pull / g)} kg instead of ${num(m)}.`,
        // Another way: let the stretch settle with some rubbing inside the moving elevator.
        () => { const w = Math.sqrt(k / m); const b = moving({}, (q) => [0, g + (up ? a : -a) - (k * q.y) / m - 1.4 * w * q.vy], (q) => q.t > 14 / w, 0.02 / w); return b.y * 100; },
      );
    },
  },
  {
    id: "field", name: "The field: so much force for each coulomb",
    spot: "There is an electric field E in newtons per coulomb, or charges that make one, and the question asks for the force on a charge, for the field, or for the sum of several fields.",
    teach: [
      "At the market a tag says: potatoes, 3 dollars a kilo. The tag is there before you come. It does not know how much you will take. You take 2 kilos and pay 6. A field is such a tag, and every point in space has one. It says how many newtons there are for each coulomb, and which way. Bring a charge along, multiply, and you have the force: F = q E.",
      "You have done it with gravity all along. Near the ground the tag says 9.8 newtons for each kilogram, pointing down. Nobody needs to know the mass of the Earth to work out the weight of a bag.",
      "Who prints the tags? The other charges. One charge q₁ makes E = k q₁ / r² around itself. With r in the square, twice the distance leaves a quarter. For a millionth of a coulomb the k q₁ is 9,000, so 3 m away the tag says 9,000 / 9 = 1,000 N/C.",
      "Several charges? Each makes its own arrow, as if it were alone. Lay the arrows tip to tail, and the result is the one tag that counts. An arrow points the way a plus charge would be pushed. A minus charge goes against it.",
    ],
    see: {
      demo: { plot: "shapes" },
      guess: "Look only at the curve called Point. It shows the field of a single charge, set to 1 at distance 1. What will it be at distance 2? And how far do you have to go until only 1 part in 25 is left?",
      saw: "At 2 it is 0.250, a quarter and not a half. At 5 it is 0.040, which is 1 part in 25. Twice as far gives a quarter wherever you begin: from 4 to 8 it goes from about 0.06 to about 0.016.",
    },
    plan: [
      "Which of the two questions is it: what do the others do to this place (E), or what does the place do to my charge (F = q E)?",
      "For the field of one charge: k q / r², away from a plus and toward a minus.",
      "For several charges, find each arrow alone. Then add them as arrows.",
      "Multiply by the charge that you put there. A minus charge turns the arrow around.",
      "Check the unit: N/C is a field, N is a force.",
    ],
    say: {
      ask: "Why speak of a field at all? We could just work out the force between two charges.",
      points: ["The field belongs to the place, not to the charge you bring", "Once you know it, any charge there needs only one multiplication", "You need not know what made it", "When a charge far away is moved, the field between carries the news, and that takes time"],
      model: "The field says what a place does to any charge, before a charge is there. Once I know it, I multiply by whatever charge I bring, and I have the force. I do not need to know which charges made the field, or where they are. And it is more than bookkeeping. If I wiggle a charge here, one far away feels it only later. In between, the change travels through the field.",
    },
    step: "From the force to the field",
    before: { lesson: "gravity", what: "how a pull gets weaker with the square of the distance" },
    make: (r, level) => {
      const micro = "millionths of a newton";
      /** The field of a charge in millionths of a coulomb, and the slope of k q / r as a check on it. */
      const field = (q: number, far: number) => (9000 * q) / far ** 2, check = (q: number, far: number) => (9000 * q) / (far - 1e-5) / 2e-5 - (9000 * q) / (far + 1e-5) / 2e-5;
      if (level === 1) {
        // More than this would not stay on them: beyond 3 million N/C the air begins to spark.
        const [carrier, holds] = r.pick([["A rubbed balloon", [0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.8]], ["A comb pulled through dry hair", [0.01, 0.02, 0.03, 0.05]], ["A sheet of plastic foil", [0.05, 0.1, 0.15, 0.2]], ["A charged ping-pong ball", [0.02, 0.04, 0.05, 0.08]], ["A charged metal ball", [0.1, 0.2, 0.3, 0.4, 0.5]]] as const);
        const q = r.pick(holds), E = r.pick([50, 80, 150, 200, 300, 400, 600]), F = q * E;
        if (r.chance(0.5)) return typed(
          `${carrier} carries ${micros(q)}. It is at a place where the electric field is ${E} N/C. How large is the force on it, in ${micro}?`,
          [micro, "The field is the force for each coulomb. Multiply by the charge."],
          [F, `F = q E = ${q} × ${E} = ${num(F)}, in ${micro}.`],
          [
            [E, "That is the field, the force for one whole coulomb. This charge is much smaller.", "field-is-force", `The field is ${E}, so the force is ${E}.`],
            [E / q, "You divided. A larger charge must feel a larger force.", "upside-down", `${E} / ${q} = ${num(E / q)}`],
          ],
          [`The tag at this place says ${E} newtons for each coulomb.`, `Here are ${micros(q)}, so ${q} × ${E} = ${num(F)} ${micro}.`],
          `That is the weight of about ${many(round(F / 9.8, 2), "milligram")}.`,
          () => { let sum = 0; for (let i = 0; i < 100; i++) sum += (q / 100) * E; return sum; },
        );
        const far = r.pick([0.5, 2, 3, 4, 5, 6, 10]), e = field(q, far);
        return typed(
          `${carrier} holds ${micros(q)}. How strong is its electric field ${num(far)} m away? For one millionth of a coulomb, k q is 9,000 in these units.`,
          ["N/C", "E = k q / r². What is k q here, and what is r²?"],
          [e, `k q = 9,000 × ${q} = ${num(9000 * q)}, and r² = ${num(far * far)}. So E = ${num(9000 * q)} / ${num(far * far)} = ${num(e)} N/C.`],
          [
            [(9000 * q) / far, "The distance comes in with its square.", "forgot-the-square", `${num(9000 * q)} / ${num(far)} = ${num((9000 * q) / far)}`],
            [9000 * q, "That is the field at a distance of 1 m. Now the distance has to come in.", "one-of-two", `9,000 × ${q} = ${num(9000 * q)}`],
            [9000 * q * far * far, "You multiplied by r². Farther away the field must be weaker.", "upside-down", `${num(9000 * q)} × ${num(far * far)} = ${num(9000 * q * far * far)}`],
          ],
          [`k q for this charge is 9,000 × ${q} = ${num(9000 * q)}.`, `r² = ${num(far)}² = ${num(far * far)}.`, `E = ${num(9000 * q)} / ${num(far * far)} = ${num(e)} N/C.`],
          "In dry air sparks fly only at about 3 million N/C. This is far below.",
          () => check(q, far),
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2), q = r.pick([0.2, 0.5, 1.5, 2, 3, 4, 5]);
        if (kind === 0) {
          const [a, b, c] = r.pick(TRIPLES), k = r.pick([5, 10, 20, 30]), x = a * k, y = b * k, E = c * k, F = q * E, [e, n] = r.pick([["east", "north"], ["east", "south"], ["west", "north"], ["right", "up"]] as const);
          return typed(
            `At one place a first charge makes a field of ${x} N/C to the ${e === "right" ? "right" : e}, and a second one makes ${y} N/C ${n === "up" ? "straight up" : `to the ${n}`}. You put ${micros(q)} there. How large is the force on it, in ${micro}?`,
            [micro, "The two fields are arrows at a right angle. Add them first, and then multiply by the charge."],
            [F, `The fields add up to √(${x}² + ${y}²) = ${E} N/C. The force is ${q} × ${E} = ${num(F)} ${micro}.`],
            [
              [q * (x + y), "You added the fields like plain numbers. They stand at a right angle.", "directions-dropped", `${x} + ${y} = ${x + y}`, `${q} × ${x + y} = ${num(q * (x + y))}`],
              [E, `${E} N/C is the field. The force on your charge is that times ${q}.`, "field-is-force", `√(${x}² + ${y}²) = ${E}`],
              [q * Math.max(x, y), "You used the stronger field alone. The other one pushes as well.", "one-of-two", `${q} × ${Math.max(x, y)} = ${num(q * Math.max(x, y))}`],
            ],
            ["Each charge makes its field as if it were alone. The fields add as arrows.", `At a right angle: √(${x}² + ${y}²) = √${num(x * x + y * y)} = ${E} N/C.`, `F = q E = ${q} × ${E} = ${num(F)} ${micro}.`],
            "Work out the two forces first and add those, and you get the same.",
            () => Math.hypot(q * x, q * y),
          );
        }
        if (kind === 1) {
          const near = r.pick([0.5, 1, 2, 3]), k = r.pick([2, 3, 4, 0.5]), base = r.pick([180, 360, 720, 900, 1440]), E = base / (k * k), F = q * E;
          return typed(
            `${num(near)} m from the center of a charged metal ball its electric field is ${num(base)} N/C. You bring ${micros(q)} to a place ${num(near * k)} m from its center. How large is the force on this charge, in ${micro}?`,
            [micro, "By what factor has the distance changed? The field goes with 1/r². Then multiply by the charge."],
            [F, `The distance is ${num(k)} times as large, so the field is ${num(base)} / ${num(k * k)} = ${num(E)} N/C, and ${q} × ${num(E)} = ${num(F)}.`],
            [
              [(q * base) / k, "You let the field change evenly with the distance. It goes with the square.", "forgot-the-square", `${num(base)} / ${num(k)} = ${num(base / k)}`, `${q} × ${num(base / k)} = ${num((q * base) / k)}`],
              [E, "That is the field at the new place. Now multiply by the charge that you brought.", "field-is-force", `${num(base)} / ${num(k * k)} = ${num(E)}`],
              [q * base * k * k, `The factor went in the wrong way around. ${k > 1 ? "Farther away the field is weaker." : "Closer to the ball the field is stronger."}`, "upside-down", `${num(base)} × ${num(k * k)} = ${num(base * k * k)}`, `${q} × ${num(base * k * k)} = ${num(q * base * k * k)}`],
              [q * base, "That would be the force at the old place.", "one-of-two", `${q} × ${num(base)} = ${num(q * base)}`],
            ],
            [`The distance changes by the factor ${num(near * k)} / ${num(near)} = ${num(k)}.`, `The field goes with 1/r², so it is divided by ${num(k)}² = ${num(k * k)}: ${num(base)} / ${num(k * k)} = ${num(E)} N/C.`, `F = q E = ${q} × ${num(E)} = ${num(F)} ${micro}.`],
            "The charge on the ball was never needed. The field at one place tells it.",
            () => q * check((base * near * near) / 9000, near * k),
          );
        }
        const a = r.pick([200, 300, 400, 500, 600, 700]), b = r.pick([100, 150, 250, 350, 450]), net = a - b, minus = r.chance(0.65), F = (minus ? -q : q) * net;
        if (Math.abs(net) < 50) return null;
        return choice(
          `At one place the field of a first charge is ${a} N/C to the right, and the field of a second one is ${b} N/C to the left. You put a charge of ${minus ? "minus " : ""}${micros(q)} there. What is the force on it, in ${micro}? To the right counts as plus.`,
          (n) => `${num(n)}, so to the ${n > 0 ? "right" : "left"}`,
          [F, `The fields add up to ${a} − ${b} = ${num(net)} N/C. ${minus ? `Times −${q}` : `Times ${q}`} that is ${num(F)}.`],
          [
            [-F, minus ? "You left out the minus of the charge. It is pushed against the arrow of the field." : "The sign got turned around. A plus charge is pushed the way the field points.", "directions-dropped", `${q} × ${num(Math.abs(net))} = ${num(q * Math.abs(net))}`],
            [(minus ? -q : q) * (a + b), "You added the two fields. They point opposite ways, so they work against each other.", "directions-dropped", `${a} + ${b} = ${a + b}`, `${minus ? "−" : ""}${q} × ${a + b} = ${num((minus ? -q : q) * (a + b))}`],
            [net, "That is the field at this place, in N/C. The force is the charge times the field.", "field-is-force", `${a} − ${b} = ${num(net)}`],
          ],
          [`Right is plus: the fields are +${a} and −${b} N/C.`, `Together that is ${num(net)} N/C, so the field points to the ${net > 0 ? "right" : "left"}.`, minus ? `The charge is minus, so F = −${q} × ${net < 0 ? `(${num(net)})` : net} = ${num(F)} ${micro}. It is pushed against the field, to the ${F > 0 ? "right" : "left"}.` : `F = ${q} × ${net < 0 ? `(${num(net)})` : net} = ${num(F)} ${micro}, to the ${F > 0 ? "right" : "left"}.`],
          minus ? "The arrow of the field is drawn for a plus charge. A minus charge always goes the other way." : "The stronger field wins, but the weaker one takes its part away.",
          () => { let sum = 0; for (const e of [a, -b]) for (let i = 0; i < 10; i++) sum += ((minus ? -q : q) / 10) * e; return sum; },
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.pick([2, 3, 4]), q = r.pick([0.01, 0.02, 0.03, 0.05, 0.1, 0.2]), D = (k + 1) * r.pick([5, 8, 10, 15, 20, 25, 30]), small = D / (k + 1), sign = r.pick(["plus", "minus"]);
        return typed(
          `Two ${sign} charges are ${D} cm apart, one of ${q} and one of ${num(q * k * k)} millionths of a coulomb. Somewhere between them their fields cancel. How far is that place from the smaller charge?`,
          ["cm", "The two fields must be equally strong. One charge is much larger, so you must be farther from it. By what factor?"],
          [small, `The larger charge is ${k * k} times as strong. At ${k} times the distance its field is ${k}² = ${k * k} times weaker, and they cancel. So divide ${D} cm in the ratio 1 to ${k}: ${num(small)} cm.`],
          [
            [D / (k * k + 1), "You took the distances in the same ratio as the charges. But the field goes with the square of the distance, so a smaller ratio is enough.", "forgot-the-square", `${D} / (1 + ${k * k}) = ${num(D / (k * k + 1))}`],
            [D / 2, "In the middle both are equally far away, but one of them is much stronger there.", "one-of-two", `${D} / 2 = ${num(D / 2)}`],
            [D - small, "That is the distance from the larger charge.", "stopped-early", `${D} − ${num(small)} = ${num(D - small)}`],
          ],
          ["Between two charges of the same sign the two fields point opposite ways. They cancel where they are equally strong.", `Call the distances a and b. Then ${q} / a² = ${num(q * k * k)} / b².`, `So b² / a² = ${k * k}, and b = ${k} a.`, `Together a + ${k} a = ${D} cm, so a = ${D} / ${k + 1} = ${num(small)} cm.`],
          "It lies nearer to the smaller charge, as it must. And it is the same for any charge that you put there, even a minus one.",
          () => solve((far) => check(q, far / 100) - check(q * k * k, (D - far) / 100), 0.02 * D, 0.98 * D),
        );
      }
      if (kind === 1) {
        const n = r.pick([2, 3, 4, 5, 6, 8]), mg = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), m = mg * 1e-15, e = 1.6e-19, E = (m * g) / (n * e);
        return typed(
          `A tiny drop of oil has a mass of ${num(m)} kg and carries ${n} electrons too many. Each has a charge of 1.6 × 10⁻¹⁹ C. How strong must an electric field be to hold the drop up against its weight?`,
          ["N/C", "The force q E must be as large as the weight m g. What is the whole charge?"],
          [E, `The weight is ${num(m)} × 9.8 = ${num(m * g)} N and the charge ${n} × 1.6 × 10⁻¹⁹ = ${num(n * e)} C. Divided, that is ${num(E)} N/C.`],
          [
            [(m * g) / e, `You used one electron. There are ${n} of them, and the field pushes on each.`, "one-of-two", `${num(m * g)} / (1.6 × 10⁻¹⁹) = ${num((m * g) / e)}`],
            [m / (n * e), "You used the mass where the weight in newtons belongs.", "unit-slip", `${num(m)} / (${num(n * e)}) = ${num(m / (n * e))}`],
            [E * n * n, `You multiplied by the number of electrons. With more charge, a weaker field is enough.`, "upside-down", `${num((m * g) / e, 4)} × ${n} = ${num(E * n * n)}`],
          ],
          ["To float, the drop needs a total force of zero. So the push of the field is as large as the weight.", `Weight: ${num(m)} × 9.8 = ${num(m * g)} N.`, `Charge: ${n} × 1.6 × 10⁻¹⁹ = ${num(n * e)} C.`, `From q E = m g follows E = ${num(m * g)} / (${num(n * e)}) = ${num(E)} N/C.`],
          "The electrons are minus, so the field has to point down for the push to point up. In 1909 Robert Millikan began to measure the charge of a single electron with such drops.",
          () => solve((f) => moving({}, () => [0, (n * e * f) / m - g], (b) => b.t > 0.995, 0.01).vy, 0, 1e6),
        );
      }
      const q1 = r.pick([0.5, 1, 2, 4]), q2 = r.pick([0.5, 1, 2, 3, 4]), r1 = r.pick([1, 2, 3]), r2 = r.pick([1, 2, 3, 4]), second = r.pick(["plus", "minus"] as const), E1 = field(q1, r1), E2 = field(q2, r2), s = second === "plus" ? -1 : 1, E = E1 + s * E2;
      if (Math.abs(E) < 0.15 * E1) return null;
      return choice(
        `A plus charge of ${micros(q1)} is ${r1} m to the left of you. A ${second} charge of ${micros(q2)} is ${r2} m to the right of you. What is the field where you are? To the right counts as plus, and for a millionth of a coulomb k q is 9,000.`,
        (n) => `${num(n)} N/C, to the ${n > 0 ? "right" : "left"}`,
        [E, `The first one makes ${num(E1)} N/C away from itself, to the right. The second makes ${num(E2)} N/C ${second === "plus" ? "away from itself, to the left" : "toward itself, also to the right"}. Together ${num(E)} N/C.`],
        [
          [E1 - s * E2, second === "plus" ? "You added the two. But each pushes away from itself, and they stand on opposite sides of you." : "You took one from the other. But a minus charge pulls toward itself, so here both arrows point to the right.", "directions-dropped", `${num(E1)} ${s > 0 ? "−" : "+"} ${num(E2)} = ${num(E1 - s * E2)}`],
          [(9000 * q1) / r1 + (s * 9000 * q2) / r2, "You divided by the distances. They come in with their squares.", "forgot-the-square", `9,000 × ${q1} / ${r1} = ${num((9000 * q1) / r1)}`, `9,000 × ${q2} / ${r2} = ${num((9000 * q2) / r2)}`],
          [E1, "That is the first charge alone. The second one makes its field here as well.", "one-of-two", `9,000 × ${q1} / ${r1 * r1} = ${num(E1)}`],
        ],
        [`First charge: 9,000 × ${q1} / ${r1}² = ${num(E1)} N/C. It is plus, so its field points away from it, to the right.`, `Second charge: 9,000 × ${q2} / ${r2}² = ${num(E2)} N/C.`, second === "plus" ? "It is plus too, and stands on the right. Away from it is to the left, so this one counts as minus." : "It is minus, so its field points toward it, to the right. This one counts as plus.", `Together: ${num(E1)} ${s > 0 ? "+" : "−"} ${num(E2)} = ${num(E)} N/C.`],
        "Put a plus charge there in your mind, and ask of each charge which way it would push it. That settles the signs.",
        () => check(q1, r1) + s * check(q2, r2),
      );
    },
  },
  {
    id: "beam", name: "A charge flying across a field",
    spot: "An electron or another charge flies between two plates or through a magnetic field, and the question asks how far it is pushed aside, how fast it is, or what a change does.",
    teach: [
      "Roll a ball across a long table, and let a fan blow across its path from the side. The ball keeps its speed along the table, because nothing pushes it that way. Meanwhile the wind pushes it aside, faster and faster, as long as it is in the wind. When it has left the wind, it rolls on straight, but now at a slant.",
      "So there are two separate stories, with one clock. Along the way: distance = speed × time. Aside: ½ a t², as for something that falls. Say the wind gives 2 m/s every second. In 1 second the ball is pushed 1 m aside. Send it through twice as fast, and it has only half a second. That makes ½ × 2 × ½ × ½ = ¼ m. Half the time leaves a quarter of the distance.",
      "An electron between two plates does just this. Only the numbers are wild: with 10,000 N/C it gains 1.76 × 10¹⁵ m/s every second, but it has only a few billionths of a second.",
      "A magnetic field is another kind of wind. Its push, q v B, is always at a right angle to the motion, and turns along with it. So it bends the path and never changes the speed.",
    ],
    see: {
      demo: { plot: "speedpick" },
      guess: "Here an electric field pushes a proton up and a magnetic field pushes it down. With 20 thousand N/C and 0.10 T the two cancel at one speed. Which one? And where does that speed go when you halve the magnetic field?",
      saw: "They cancel at 200 km/s, where q E = q v B, so v = E / B. With 0.05 T it is 400 km/s. The electric push is a level line, the same at every speed. The magnetic push is a slanted one: no speed, no push.",
    },
    plan: [
      "Split it: along the flight and across it. Only the time belongs to both.",
      "Along: nothing pushes, so the time in the field is length / speed.",
      "Across: a = q E / m, and the distance aside is ½ a t².",
      "Behind the plates nothing pushes any more. It keeps the slant that it has.",
      "A magnetic push only turns the path. The speed stays the same.",
    ],
    say: {
      ask: "Why is a fast electron pushed aside less than a slow one, when both cross the same field?",
      points: ["The push is the same for both", "The fast one is between the plates for a shorter time", "The distance aside goes with the square of that time", "Twice as fast means a quarter as far aside"],
      model: "Both feel the same push, because the force is the charge times the field, and the speed is not in it. But the fast one is out of the field sooner. It has less time to gain speed sideways, and also less time to move sideways. So the time counts twice. At twice the speed it has half the time, and it ends up only a quarter as far aside.",
    },
    step: "Work one through: a beam between two plates",
    before: { lesson: "newtons-laws", what: "motion across and motion up and down go on side by side, each by itself" },
    make: (r, level) => {
      const e = 1.6e-19, me = 9.1e-31;
      /** Flies through the field, and if wanted on to a screen, in small steps. Gives the distance aside in meters. */
      const fly = (a: number, long: number, v: number, screen = 0) => { const t = (long + screen) / v; return moving({ vx: v }, (b) => [0, b.x < long ? a : 0], (b) => b.t > t * 0.99999, t / 4000).y; };
      if (level === 1) {
        if (r.chance(0.35)) {
          const long = r.pick([2, 3, 4, 5, 6, 8, 10]), v = r.pick([1.5, 2, 2.5, 4, 5]), t = (long / 100 / (v * 1e7)) * 1e9;
          return typed(
            `An electron flies at ${v} × 10⁷ m/s into the space between two plates that are ${long} cm long. How many billionths of a second does it stay there?`,
            ["billionths of a second", "Nothing pushes it forward or back. So the time is length divided by speed, in meters and seconds."],
            [t, `${num(long / 100)} m / (${v} × 10⁷ m/s) = ${num(t)} × 10⁻⁹ s.`],
            [
              [t * 100, `You used ${long} as if it were meters. It is ${num(long / 100)} m.`, "unit-slip", `${long} / (${v} × 10⁷) = ${num(t * 100)} × 10⁻⁹`],
              [100 / t, "The fraction is upside down. A faster electron must be out sooner.", "upside-down", `${v} / ${num(long / 100)} = ${num(100 / t)}`],
              [long * v, "You multiplied. A faster electron must be out sooner, so divide by the speed.", "upside-down", `${long} × ${v} = ${num(long * v)}`],
            ],
            [`Along its way nothing pushes it, so it keeps its ${v} × 10⁷ m/s.`, `t = ${num(long / 100)} / (${v} × 10⁷) = ${num(t)} × 10⁻⁹ s.`],
            `Even light gets only ${num(t * 0.29979, 2)} m far in that time.`,
            () => 1e9 * moving({ vx: v * 1e7 }, () => [0, 0], (b) => b.x >= long / 100, (t * 1e-9) / 5000).t,
          );
        }
        const d = r.pick([1, 1.5, 2, 2.4, 3, 4, 6]), k = r.pick([2, 3]), [change, factor, story, wrongs] = r.pick([
          [`The electrons now come ${fold(k)} as fast`, 1 / (k * k), `The time in the field is ${k} times shorter, and the distance aside goes with its square`, "v"],
          [`The field is made ${fold(k)} as strong`, k, `The push and the acceleration are ${k} times as large, and the time is as before`, "E"],
          [`The plates are replaced by others ${fold(k)} as long`, k * k, `The time in the field is ${k} times as long, and the distance aside goes with its square`, "L"],
        ] as const), now = d * factor;
        return typed(
          `A beam of electrons is ${d} mm aside when it leaves the space between two charged plates. ${change}, and nothing else changes. How many mm aside is the beam now when it leaves?`,
          ["mm", "The distance aside is ½ a t². Which of the two changes, a or t? And by what factor?"],
          [now, `${story}. So it is ${num(now)} mm.`],
          wrongs === "v" ? [
            [d / k, "You let the distance shrink evenly. A shorter time counts twice: less speed to the side, and less time to use it.", "forgot-the-square", `${d} / ${k} = ${num(d / k)}`],
            [d * k, "Faster electrons are out of the field sooner. They must be pushed aside less.", "upside-down", `${d} × ${k} = ${num(d * k)}`],
            [d, "The push is the same, that is true. But it has less time to act.", "one-of-two", `The field is the same: ${d} mm`],
          ] : wrongs === "E" ? [
            [d * k * k, "You squared the factor. It is the time that is squared in ½ a t², and the time has not changed.", "rule-is-law", `${d} × ${k}² = ${num(d * k * k)}`],
            [d / k, "A stronger field must push farther aside.", "upside-down", `${d} / ${k} = ${num(d / k)}`],
          ] : [
            [d * k, "You let the distance grow evenly. More time counts twice: more speed to the side, and more time to use it.", "forgot-the-square", `${d} × ${k} = ${num(d * k)}`],
            [d, "The push is the same, that is true. But it has more time to act.", "one-of-two", `The field is the same: ${d} mm`],
          ],
          [`${story}.`, wrongs === "E" ? `${d} × ${k} = ${num(now)} mm.` : `${k}² = ${k * k}, so ${d} ${factor > 1 ? "×" : "/"} ${k * k} = ${num(now)} mm.`],
          factor > 1 ? "It works both ways: a sensitive tube has long plates and a strong field." : "Fast particles are hard to bend.",
          () => (d * fly(wrongs === "E" ? k : 1, wrongs === "L" ? k : 1, wrongs === "v" ? k : 1)) / fly(1, 1, 1),
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const d = r.pick([2, 3, 3.6, 4, 4.5, 6]), k = r.pick([2, 3, 4, 5]), n = r.pick([2, 3, 1.5]), now = (d * k) / (n * n), [thing, plates] = r.pick([["electrons", "the plates"], ["protons", "the plates"], ["ink droplets of a printer", "the charged plates"]] as const);
          if (Math.abs(now / d - 1) < 0.07) return null;
          return typed(
            `${capital(thing)} are ${d} mm aside when they leave ${plates}. Then the field is made ${fold(k)} as strong, and they come ${fold(n)} as fast. How many mm aside are they now?`,
            ["mm", "Two things change. Take them one after the other: first the push, then the time."],
            [now, `The push makes it ${k} times as much, and the shorter time ${num(n)}² = ${num(n * n)} times less: ${d} × ${k} / ${num(n * n)} = ${num(now)} mm.`],
            [
              [(d * k) / n, `You counted the shorter time only once. The distance goes with t², so it is ${num(n * n)} times less.`, "forgot-the-square", `${d} × ${k} / ${num(n)} = ${num((d * k) / n)}`],
              [d * k, "You counted the stronger field alone. They are also gone sooner.", "one-of-two", `${d} × ${k} = ${num(d * k)}`],
              [d / (n * n), "You counted the higher speed alone. The push has grown, too.", "one-of-two", `${d} / ${num(n * n)} = ${num(d / (n * n))}`],
              [d * k * n * n, "A higher speed means less time in the field, so it must make the distance smaller.", "upside-down", `${d} × ${k} × ${num(n * n)} = ${num(d * k * n * n)}`],
            ],
            [`The distance aside is ½ a t².`, `The field is ${fold(k)} as strong, so a is ${fold(k)} as large.`, `The speed is ${fold(n)} as large, so the time is ${num(n)} times shorter, and t² is ${num(n * n)} times smaller.`, `${d} × ${k} / ${num(n * n)} = ${num(now)} mm.`],
            k > n * n ? "The stronger field wins here." : "The higher speed wins here, though the field got stronger.",
            () => (d * fly(k, 1, n)) / fly(1, 1, 1),
          );
        }
        if (kind === 1) {
          const E = r.pick([4000, 5000, 8000, 10000, 12000, 15000, 20000]), long = r.pick([2, 3, 4, 5]), v = r.pick([1, 1.5, 2, 2.5, 3]) * 1e7, a = round((e * E) / me, 3), t = long / 100 / v, d = 0.5 * a * t * t;
          if (d < 4e-4 || d > 0.012 || Math.abs(round(t) / t - 1) > 1e-9) return null;
          return typed(
            `Between two plates the field gives an electron an acceleration of ${num(a)} m/s² straight across its path. The electron comes in level at ${num(v)} m/s, and the plates are ${long} cm long. How many mm aside is it when it leaves?`,
            ["mm", "Along the plates its speed is steady. How long is it there? Then use ½ a t² across."],
            [d * 1000, `It is there for ${num(long / 100)} / (${num(v)}) = ${num(t)} s. Then ½ a t² = ${num(d)} m, or ${num(d * 1000)} mm.`],
            [
              [a * t * t * 1000, "You took the speed at the end, a t, for the whole time. It began at zero, so the average is only half of that.", "rule-is-law", `a t × t = ${num(a * t * t)} m`],
              [long * 10, "That is how far it gets along the plates in this time. What is asked is how far it is pushed across.", "stopped-early", `${num(v)} × ${num(t)} = ${num(long / 100)} m`],
              [d, "That is in meters. The question asks for millimeters.", "unit-slip", `${num(d)} m`],
            ],
            [`Along: nothing pushes, so t = ${num(long / 100)} / (${num(v)}) = ${num(t)} s.`, "Across: it starts with no speed that way and is pushed steadily, like something that falls.", `½ a t² = ½ × ${num(a)} × (${num(t)})² = ${num(d)} m.`, `That is ${num(d * 1000)} mm.`],
            "The acceleration sounds huge and the time sounds like nothing. Together they make something that you can see.",
            () => fly(a, long / 100, v) * 1000,
          );
        }
        const v = r.pick([1.5, 2, 2.5, 3, 4, 5]), [thing, power] = r.pick([["An electron", "10⁷"], ["A proton", "10⁶"], ["A charged atom", "10⁵"]] as const), full = v * Number(`1e${{ "10⁷": 7, "10⁶": 6, "10⁵": 5 }[power]}`), [turn, share] = r.pick([["a quarter of a circle", 0.25], ["half a circle", 0.5], ["three full circles", 3]] as const);
        return choice(
          `${thing} flies at ${v} × ${power} m/s straight across a magnetic field, with no air and no electric field around. The magnetic push bends its path, and it flies ${turn}. How fast is it now?`,
          (n) => `${num((n * v) / full)} × ${power} m/s`,
          [full, "The magnetic push is always at a right angle to the motion. So it does no work, and only the direction changes."],
          r.pick([["more", "less"], ["more", "double"], ["less", "tenth"]] as const).map((w): Wrong => w === "more" ? [full * (1 + share), "A force does not always mean more speed. This one never points along the motion, not even a little.", "force-left-over", "The force acts all the time, so it gets faster."]
            : w === "double" ? [full * (share + 2), "To gain speed it would need a push along its way. This one is always square to it.", "force-left-over", "It is pushed all along the curve and gains more and more."]
            : w === "less" ? [full / (1 + share), "Nothing works against the motion. The push goes sideways only.", "force-left-over", "The field holds it back on the curve."]
            : [full / 10, "A curve costs no speed. That would need a push against the motion, and there is none.", "force-left-over", "The curve uses up nearly all of its motion."]),
          ["The magnetic push is at a right angle to the motion, at every moment. It turns along with it.", "Work is force along the way. Here nothing of the force lies along the way, so the work is zero.", `The energy of motion stays the same, and with it the speed: ${v} × ${power} m/s.`],
          "To make it faster you need an electric field.",
          () => { const b = moving({ vx: full }, (q) => [-q.vy * 1e6, q.vx * 1e6], (q) => q.t >= (2 * Math.PI * share) / 1e6, 1e-10); return Math.hypot(b.vx, b.vy); },
        );
      }
      if (r.chance(0.5)) {
        const d = r.pick([1.5, 2, 2.5, 3, 4]), long = r.pick([2, 3, 4, 5]), k = r.pick([2, 3, 4, 5, 6]), screen = long * k, slant = (2 * d) / (10 * long), total = d + 10 * screen * slant;
        return typed(
          `Electrons pass between two plates that are ${long} cm long. When they leave, they are ${d} mm aside. The screen stands ${screen} cm behind the end of the plates. How many mm aside do they hit it?`,
          ["mm", `At the end their speed aside is twice the average, for it grew from zero. So how far aside do they go on the next ${long} cm?`],
          [total, `At the end they go aside twice as fast as on average, so each further ${long} cm bring ${num(2 * d)} mm. There are ${k} of those: ${d} + ${k} × ${num(2 * d)} = ${num(total)} mm.`],
          [
            [d * (k + 1), `You let them go on at the average slant, ${d} mm for each ${long} cm. But the path is curved between the plates, and at the end it is twice as steep as that.`, "rule-is-law", `${d} × ${k + 1} = ${num(d * (k + 1))}`],
            [d * (k + 1) ** 2, "You let the push go on behind the plates. There is no field there, so nothing makes the slant any steeper.", "force-left-over", `${k + 1}² × ${d} = ${num(d * (k + 1) ** 2)}`],
            [2 * d * k, `That is only the way behind the plates. The ${d} mm from between them come on top.`, "one-of-two", `${k} × ${num(2 * d)} = ${num(2 * d * k)}`],
            [d, "Nothing pushes them aside any more, that is true. But they keep the speed aside that they have.", "one-of-two", `${d} mm, and from there straight ahead`],
          ],
          ["Between the plates the speed aside grows evenly from zero. So at the end it is twice the average.", `On average they went ${d} mm aside in ${long} cm. At the end they go ${num(2 * d)} mm aside for every ${long} cm.`, "Behind the plates there is no field, so they fly straight on at this slant.", `The screen is ${screen} / ${long} = ${k} such lengths away: ${k} × ${num(2 * d)} = ${num(2 * d * k)} mm.`, `Together with the first ${d} mm that is ${num(total)} mm.`],
          "Seen from the screen, the beam seems to come straight from the middle of the plates. Draw it, and you see why a small push makes a large move of the bright spot.",
          () => (d * fly(1, 1, 1, k)) / fly(1, 1, 1),
        );
      }
      const kms = r.pick([200, 250, 300, 400, 500, 600, 800, 1200]), v = kms * 1000, B = r.pick([0.01, 0.02, 0.05, 0.1, 0.15]), E = v * B;
      return typed(
        `Protons of many speeds fly between two plates. An electric field of ${num(E)} N/C pushes them up, and a magnetic field of ${num(B)} tesla pushes them down with q v B. Only those with one certain speed fly straight through. How many km/s is that?`,
        ["km/s", "For these the two pushes are equally large. Which letter cancels?"],
        [kms, `They fly straight when q E = q v B. So v = E / B = ${num(E)} / ${num(B)} = ${num(v)} m/s, which is ${num(kms)} km/s.`],
        [
          [v, "That is in meters per second. The question asks for km/s.", "unit-slip", `${num(E)} / ${num(B)} = ${num(v)}`],
          [(E * B) / 1000, "You multiplied. With a stronger magnetic field the push down is reached at a lower speed, so divide by B.", "upside-down", `${num(E)} × ${num(B)} = ${num(E * B)} m/s`],
          [Math.sqrt(E / B) / 1000, "You took a root. The speed is in the magnetic push only once, not squared as in the drag of the air.", "rule-is-law", `√(${num(E)} / ${num(B)}) = ${num(Math.sqrt(E / B))} m/s`],
        ],
        ["For the one speed the total push is zero, so the path stays straight.", "Up: q E. Down: q v B. The charge is in both and cancels.", `v = E / B = ${num(E)} / ${num(B)} = ${num(v)} m/s, or ${num(kms)} km/s.`],
        "Slower ones drift up, because their magnetic push is too weak. Faster ones are pushed down. So the plates pick out one speed.",
        () => solve((s) => moving({ vx: s }, () => [0, E - s * B], (q) => q.t > 0.995, 0.01).vy, 0, 1e9) / 1000,
      );
    },
  },
  {
    id: "tilted-down", name: "When down tilts",
    spot: "Something hangs, lies as a liquid, or floats in a car, a train or a plane that speeds up, brakes or takes a bend.",
    teach: [
      "Fill a cup with coffee to just below the rim and set off briskly. The coffee climbs up the side that is toward you and may spill on your hand. The cup was level. What was not level any more is down.",
      "Here is how to see it. In something that speeds up, every loose thing falls behind, just as if it were pulled backward with A. The usual pull g goes down. Put the two arrows together. With g = 10 and A = 2 the sum points 10 down and 2 back. For everybody inside, this is the new down, and it tilts by 2 in 10.",
      "Now everything else follows. What hangs, hangs along the new down. Still water lies square to it, so it stands higher at the back, 2 cm for every 10 cm. And a helium balloon floats away from down, as it always does. So it leans forward.",
      "Braking is the same with A turned around: everything leans forward. In a bend the car is accelerated toward the inside with v² / R, so the extra pull points to the outside. The mass never matters, because it is in both pulls.",
    ],
    see: {
      demo: { module: "circular", params: { speed: 4, radius: 2, mass: 0.5 }, sliders: ["speed", "radius", "mass"] },
      guess: "The ball goes around at 4 m/s on a string of 2 m, and the string pulls it inward with 4 N. A bug that rides on the ball would say that something pulls outward with 4 N as well. How large will that be at 8 m/s? And at 8 m/s on a string of 1 m?",
      saw: "It is 16 N at 8 m/s, four times as much, and 32 N on half the string: m v² / R. For the bug, down points outward along the string. For somebody watching from outside there is only one force here, the pull of the string inward.",
    },
    plan: [
      "Which way does the car itself accelerate? Forward when it speeds up, backward when it brakes, toward the inside in a bend, with v² / R.",
      "Add a pull of the size A the other way, next to g downward. That is the new down.",
      "The slant is A for every g.",
      "Hanging things go along the new down, water lies square to it, and what floats goes against it.",
    ],
    say: {
      ask: "Why does a helium balloon lean forward when the car speeds up, while everything else is thrown back?",
      points: ["Seen from inside, down points back as well as to the floor", "The heavy air follows the new down and crowds at the back", "A balloon always goes away from down, because the air pushes it up", "So it goes up and forward"],
      model: "When the car speeds up, down is tilted for everything in it: it points to the floor and a little to the back. The air is heavier than the helium, so it settles toward the new down, a bit denser at the back. It pushes the light balloon the other way, just as it pushes it up in a parked car. The other way is up and forward.",
    },
    step: "When down has tilted",
    before: { lesson: "vectors", what: "adding two arrows, and that something on a circle accelerates toward the center with v² / R" },
    make: (r, level) => {
      /** How far something that hangs still in the car swings back for each unit it hangs down, found by letting it settle. */
      const slant = (A: number, down = 10) => { const b = moving({ y: -1 }, (q) => { const len = Math.hypot(q.x, q.y), T = 400 * (len - 1); return [-A - (T * q.x) / len - 6 * q.vx, -down - (T * q.y) / len - 6 * q.vy]; }, (q) => q.t > 5, 0.01); return b.x / b.y; };
      if (level === 1) {
        const kind = r.int(0, 2), quick = [1, 1.5, 2, 2.5, 3, 4] as const, gentle = [0.5, 0.8, 1, 1.2, 1.5] as const;
        if (kind === 0) {
          const h = r.pick([10, 15, 20, 25, 30, 40, 50, 60]), [thing, place, rates] = r.pick([["A key on a string", "a car", quick], ["A small toy on a thread", "a van", quick], ["A lamp on its cord", "a train", gentle], ["A small charm on a thread", "a bus", gentle], ["A strap for standing passengers", "a tram", gentle]] as const), A = r.pick(rates), x = (h * A) / 10, brakes = r.chance(0.35);
          return typed(
            `${thing} hangs from the roof of ${place} that ${brakes ? "brakes" : "speeds up"} steadily at ${A} m/s². Its lower end is ${h} cm below the roof. How many cm ${brakes ? "ahead of" : "behind"} the point where it is tied does it hang? Take g = 10 m/s².`,
            ["cm", `Every ${A} of extra pull ${brakes ? "forward" : "backward"} comes with 10 of pull down.`],
            [x, `The new down points ${A} ${brakes ? "forward" : "back"} for every 10 down. For ${h} cm down that is ${h} × ${A} / 10 = ${num(x)} cm.`],
            [
              [A, `That is how much it is for every 10 cm down. It hangs ${h} cm down.`, "stopped-early", `${A} cm for 10 cm`],
              [(h * 10) / A, "The slant is turned over. A quicker change of speed must make it lean more.", "upside-down", `${h} × 10 / ${A} = ${num((h * 10) / A)}`],
              [(h * A) / (10 + A), "You added the two pulls like plain numbers. They stand at a right angle, and the lean compares one with the other.", "directions-dropped", `${h} × ${A} / ${num(10 + A)} = ${num((h * A) / (10 + A))}`],
            ],
            [`Seen from inside, two pulls act on it: 10 down, and ${A} ${brakes ? "forward, because the vehicle is losing speed" : "back, because the vehicle is gaining speed"}, both for each kilogram.`, `It hangs along their sum: ${A} ${brakes ? "ahead" : "back"} for every 10 down.`, `${h} / 10 × ${A} = ${num(x)} cm.`],
            `How heavy it is makes no difference. ${A > 2.5 ? "You feel such a strong change clearly." : A > 1.5 ? "Cars often change their speed about so quickly." : "Trains and buses change their speed about so quickly."}`,
            () => h * slant(A),
          );
        }
        if (kind === 1) {
          const h = r.pick([20, 25, 30, 40, 50, 60, 80]), A = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5]), x = (h * A) / 10;
          return typed(
            `In a train that is ${r.pick(["leaving a station", "gaining speed", "pulling out of a tunnel, faster and faster"])}, a lamp hangs at a slant. Its lower end is ${h} cm below the ceiling and ${num(x)} cm toward the back. How large is the acceleration of the train? Take g = 10 m/s².`,
            ["m/s²", "The slant shows how large the pull backward is, compared with 10 down."],
            [A, `${num(x)} back for ${h} down is ${num(x / h)}. The pull backward is that share of 10: ${A} m/s².`],
            [
              [(10 * h) / x, "The slant is turned over. Straight down must mean no acceleration.", "upside-down", `10 × ${h} / ${num(x)} = ${num((10 * h) / x)}`],
              [x / h, "That is the slant, A divided by g. Now multiply by the 10.", "stopped-early", `${num(x)} / ${h} = ${num(x / h)}`],
              [x / 10, `You divided by 10, but the lamp hangs ${h} cm down, not 10 cm.`, "one-of-two", `${num(x)} / 10 = ${num(x / 10)}`],
            ],
            [`The lamp hangs along the new down. Its slant is A for every g.`, `So A / 10 = ${num(x)} / ${h} = ${num(x / h)}.`, `A = ${num(x / h)} × 10 = ${A} m/s².`],
            "A lamp or a bottle on a string is a measuring device: you can read off how quickly your train speeds up.",
            () => solve((q) => slant(q) - x / h, 0, 12),
          );
        }
        const len = r.pick([20, 30, 40, 50]), [does, sign] = r.pick([["speeds up", 1], ["brakes", -1]] as const), [where, rates] = r.pick([["car", quick], ["van", quick], ["bus", gentle], ["train", gentle]] as const), A = r.pick(rates), x = (len * A) / 10;
        return choice(
          `A helium balloon floats on a thread in a ${where} with all windows shut. The ${where} ${does} at ${A} m/s². The balloon is ${len} cm above the point where it is tied. Where is it, seen along the ${where}? Take g = 10 m/s², and forward as plus.`,
          (n) => (n === 0 ? "Straight above it" : `${num(n)} cm, so ${n > 0 ? "toward the front" : "toward the back"}`),
          [sign * x, `The new down points ${A} ${sign > 0 ? "back" : "forward"} for every 10 down. The balloon goes the opposite way: ${A} ${sign > 0 ? "forward" : "back"} for every 10 up.`],
          [
            [-sign * x, `So a key would lean. The balloon is held up by the air, and the air has the new down as well. It pushes the balloon ${sign > 0 ? "forward" : "back"}.`, "one-of-two", `It is thrown ${sign > 0 ? "back" : "forward"} like all the rest: ${num(x)} cm`],
            [0, "It is light, but it floats on the air, and for the air down has tilted.", "old-down", "It weighs almost nothing, so nothing happens to it."],
            [(sign * len * 10) / A, "The slant is turned over. With no acceleration it must stand straight above its thread.", "upside-down", `${len} × 10 / ${A} = ${num((len * 10) / A)} cm`],
          ],
          [`The ${where} ${does}, so everything in it feels an extra pull of ${A} ${sign > 0 ? "backward" : "forward"}, next to 10 down.`, "Heavy things follow this new down. The balloon goes straight against it, as in a parked car it goes straight up.", `So ${A} ${sign > 0 ? "forward" : "back"} for every 10 up, and for ${len} cm up that is ${num(x)} cm.`],
          `Take a balloon along as a passenger and watch it at the next ${sign > 0 ? "green" : "red"} light.`,
          // Another way: air is about 7 times as heavy as helium, so the balloon goes against each pull, 6 for 1.
          () => { const push = (pull: number) => 7 * -pull - 1 * -pull; return (push(-sign * A) / push(-10)) * len; },
        );
      }
      if (level === 2) {
        const [tank, long] = r.pick([["A fish tank", r.pick([40, 50, 60, 80, 100])], ["A lunch box with soup", r.pick([15, 20, 25])], ["A flat cake pan with water", r.pick([25, 30, 35])], ["A child's bath tub", r.pick([60, 70, 80])], ["A long water tank", r.pick([200, 300, 400])]] as const), on = r.pick(["a van", "a truck", "a train", "a trailer"]), A = r.pick(on === "a train" ? [0.4, 0.5, 0.8, 1, 1.2] : [0.5, 1, 1.5, 2, 2.5, 3]), brakes = r.chance(0.4), rise = (long * A) / 10, end = brakes ? "front" : "back";
        if (rise > 25 || rise < 0.7) return null;
        return typed(
          `${tank}, ${long} cm long, stands on the floor of ${on} that ${brakes ? "brakes" : "speeds up"} steadily at ${A} m/s². How much higher does the liquid stand at the ${end} end than at the other end? Take g = 10 m/s².`,
          ["cm", "The surface lies square to the new down. Its slope is A / g."],
          [rise, `The slope is ${A} / 10 = ${num(A / 10)}, and ${num(A / 10)} × ${long} cm = ${num(rise)} cm.`],
          [
            [rise / 2, "That is how far it rises above the old level. At the other end it sinks by as much, and the question asks from end to end.", "one-of-two", `${num(rise)} / 2 = ${num(rise / 2)} cm`],
            [(long * 10) / A, "The slope is turned over. A gentle start must give a gentle slope.", "upside-down", `${long} × 10 / ${A} = ${num((long * 10) / A)} cm`],
            [A, "That is the rise for every 10 cm. The tank is longer than that.", "stopped-early", `${A} cm for each 10 cm`],
          ],
          [`Inside, the pulls on each kilogram are 10 down and ${A} ${brakes ? "forward" : "back"}.`, "The surface sets itself square to their sum. If it did not, the liquid would flow until it did.", `So its slope is ${A} to 10, higher at the ${end}.`, `Over ${long} cm that makes ${long} × ${A} / 10 = ${num(rise)} cm.`],
          `Which end? The one toward which loose things slide. When a vehicle ${brakes ? "brakes, that is the front" : "speeds up, that is the back"}.`,
          // Another way: water sinks and rises until a drop gains nothing by moving. The column at one end is pushed by A along the whole length.
          () => solve((h) => { let sum = 0; for (let i = 0; i < 100; i++) sum += (long / 100) * A; return h * 10 - sum; }, 0, 1000),
        );
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const [tank, long, free] = r.pick([["An open fish tank", r.pick([40, 50, 60, 80]), r.pick([2, 3, 4, 5])], ["An open tub of water", r.pick([60, 80, 100]), r.pick([5, 6, 8])], ["A baking dish with sauce", r.pick([30, 36, 40]), r.pick([1.5, 2, 3])]] as const), A = (20 * free) / long;
        if (A > 4 || A < 0.4) return null;
        return typed(
          `${tank} is ${long} cm long, and the liquid stands ${num(free)} cm below the rim. It rides in a van. How quickly may the van speed up at most without spilling anything? Take g = 10 m/s², and a steady push, so that nothing sloshes.`,
          ["m/s²", "At the back it rises, and at the front it sinks by just as much. So how large may the difference from end to end be?"],
          [A, `It may rise ${num(free)} cm at the back and then sinks ${num(free)} cm at the front. That is ${num(2 * free)} cm over ${long} cm, a slope of ${num((2 * free) / long)}, so A = ${num(A)} m/s².`],
          [
            [A / 2, `You allowed only ${num(free)} cm from end to end. But the front sinks by as much as the back rises, so the difference may be twice that.`, "one-of-two", `10 × ${num(free)} / ${long} = ${num(A / 2)}`],
            [(10 * long) / (2 * free), "The slope is turned over. Less room below the rim must mean a gentler start.", "upside-down", `10 × ${long} / ${num(2 * free)} = ${num((10 * long) / (2 * free))}`],
            [(2 * free) / long, "That is the slope, A / g. Now multiply by 10.", "stopped-early", `${num(2 * free)} / ${long} = ${num((2 * free) / long)}`],
          ],
          ["No liquid is lost, so what the back gains the front loses. The middle stays at its old height.", `The most it may rise at the back is ${num(free)} cm, and then it is ${num(free)} cm lower at the front.`, `The slope is then ${num(2 * free)} / ${long} = ${num((2 * free) / long)}.`, `The slope is A / g, so A = 10 × ${num((2 * free) / long)} = ${num(A)} m/s².`],
          `At that rate the van needs ${num(50 / 3.6 / A, 2)} seconds to reach 50 km/h. Carry soup, and drive like that.`,
          () => { let q = 0; while (slant(q) * (long / 2) < free) q += A / 150; return q; },
        );
      }
      if (kind === 1) {
        const v = r.pick([8, 10, 12, 15, 18, 20]), R = r.pick([20, 25, 30, 40, 50, 60, 75, 80, 100]), A = (v * v) / R, h = r.pick([20, 25, 30, 40, 50]), x = (h * A) / 10;
        if (A < 0.8 || A > 5) return null;
        return typed(
          `A car takes a bend with a radius of ${R} m at a steady ${v} m/s. A little charm hangs from the mirror, its end ${h} cm below the hook. How many cm to the outside of the bend does it hang? Take g = 10 m/s².`,
          ["cm", "The speed is steady, but the direction changes. How large is the acceleration v² / R, and which way does it point?"],
          [x, `The car accelerates toward the inside with ${v}² / ${R} = ${num(A)} m/s². So down tilts to the outside by ${num(A)} in 10, and ${h} cm down make ${num(x)} cm.`],
          [
            [(h * v) / R / 10, "The speed comes in with its square. At twice the speed it turns twice as fast and has twice as much velocity to turn.", "forgot-the-square", `${v} / ${R} = ${num(v / R)}`, `${h} × ${num(v / R)} / 10 = ${num((h * v) / R / 10)}`],
            [A, `That is the acceleration, or the lean for every 10 cm. It hangs ${h} cm down.`, "stopped-early", `${v}² / ${R} = ${num(A)}`],
            [(h * 10) / A, "The slant is turned over. A sharper bend must make it lean more.", "upside-down", `${h} × 10 / ${num(A)} = ${num((h * 10) / A)}`],
            [(h * R) / (v * v) / 10, "v² / R got turned over. A tight bend, with a small radius, must give more.", "upside-down", `${R} / ${v}² = ${num(R / (v * v))}`],
          ],
          [`On a bend the car accelerates toward the inside, with v² / R = ${v * v} / ${R} = ${num(A)} m/s².`, `For those inside, an equally large pull points outward. So the new down goes ${num(A)} out for every 10 down.`, `${h} / 10 × ${num(A)} = ${num(x)} cm.`],
          A > 4 ? "That is a fast bend, and you would hold on tight." : "You feel such a bend, but you do not slip from the seat.",
          // Another way: from the sidewalk. The thread must pull the charm around its circle, seen by turning the velocity a little.
          () => { const turn = v / R / 1000, across = (v * Math.sin(turn)) * 1000; return (across / 10) * h; },
        );
      }
      if (kind === 2) {
        const [a, b, c, story] = r.pick([[7.5, 10, 12.5, "in a race car that speeds up"], [24, 10, 26, "in a training machine for pilots that whirls the cabin around, at the outside of its circle"], [7.5, 10, 12.5, "in a bend of a roller coaster that lies flat on the ground"], [10.5, 10, 14.5, "in a fairground ride that spins around level"]] as const), m = r.pick([40, 50, 60, 70, 80]), who = r.pick(PEOPLE), W = m * b;
        return typed(
          `${who}, with a mass of ${m} kg, sits ${story}. The acceleration is ${a} m/s², level with the ground. How hard is ${who} pressed into the seat in all? Take g = 10 m/s².`,
          ["N", "Two pulls act at a right angle: one down, one against the acceleration."],
          [m * c, `Down it is ${m} × 10 = ${W} N, and level ${m} × ${a} = ${num(m * a)} N. At a right angle that makes ${num(m * c)} N.`],
          [
            [m * (a + b), "You added the two like plain numbers. They stand at a right angle.", "directions-dropped", `${m} × (10 + ${a}) = ${num(m * (a + b))} N`],
            [W, "That is the weight alone. The seat also has to speed the body up.", "old-down", `${m} × 10 = ${W} N`],
            [m * a, "That is the level part alone. The weight is still there.", "one-of-two", `${m} × ${a} = ${num(m * a)} N`],
          ],
          [`Each kilogram is pulled down with 10 N and to the side with ${a} N.`, `The two are at a right angle: √(10² + ${a}²) = √${num(100 + a * a)} = ${c}, for each kilogram.`, `For ${m} kg that is ${m} × ${c} = ${num(m * c)} N.`],
          `${who} feels ${num(c / 10)} times as heavy as usual, and down has tilted by a lot.`,
          () => { const angle = Math.atan2(a, b); return m * (a * Math.sin(angle) + b * Math.cos(angle)); },
        );
      }
      const deg = r.pick([5, 8, 10, 12, 15, 18, 20, 25, 30]), [cart, slope] = r.pick([["A cart with an open tank of water", "a smooth ramp"], ["A sled with a bowl of soup", "an icy hill"], ["A wagon with a flat tray of water", "a sloping track"], ["A toy truck with a dish of milk", "a tilted board"]] as const);
      return typed(
        `${cart} slides freely down ${slope} that is tilted by ${deg}°. Friction and air hardly matter. When the liquid has calmed down, how many degrees is its surface tilted against the level ground?`,
        ["degrees", "It speeds up along the slope with g sin θ. Split g into two parts and see what is left of it for those inside."],
        [deg, `It speeds up along the slope with g sin ${deg}°. That takes away just the part of g along the slope. What is left points straight into the slope, and the surface lies square to that.`],
        [
          [0, "It would be level if it stood still or moved steadily. But it speeds up, so down is no longer straight to the ground.", "old-down", "Water always lies level: 0°"],
          [2 * deg, "You tilted it once for the ramp and once more for the speeding up. Add the two pulls as arrows, and only one tilt is left.", "directions-dropped", `${deg}° + ${deg}° = ${2 * deg}°`],
          [deg / 2, "It is no compromise between level and ramp. The part of the pull along the slope is gone completely.", "one-of-two", `${deg}° / 2 = ${num(deg / 2)}°`],
        ],
        ["Split g into a part along the slope, g sin θ, and a part into it, g cos θ.", "Nothing holds it back, so it speeds up with exactly g sin θ, down the slope.", "For what is inside, an equal pull points up the slope. The two parts along the slope cancel.", `Only the part into the slope is left. That is the new down, and the surface lies square to it: along the slope, at ${deg}°.`],
        "In a closed cabin that slides like this you would think that the floor is level. You would only feel a bit lighter.",
        () => { const s = (deg * Math.PI) / 180, A = g * Math.sin(s), x = -A * Math.cos(s), y = -g + A * Math.sin(s); return (Math.atan2(-x, -y) * 180) / Math.PI; },
      );
    },
  },
  {
    id: "source", name: "Real forces have a source", concept: true,
    spot: "The question asks who or what makes a force, whether something was really thrown or only seemed to be, whether gravity can be told from speeding up, or which basic force is behind it all.",
    teach: [
      "A window is broken. A detective does not write \"broken by brokenness\" into the report. Somebody or something did it: a ball, a branch, a burglar. F = m a is the detective's rule for motion. Where a velocity changes, look for the one who did it. The rule is worth something because again and again the culprit was found.",
      "A real force can be questioned in three ways. What makes it: a rope, a floor, a charge, a planet? What happens when that is taken away? And on whom does it act back? If you press on the wall, the wall presses on you.",
      "Now question the force that throws you outward in a bend. Nobody makes it, nothing can be taken away, and it acts back on nobody. It is there only because you describe the world from a car that is itself turning. Seen from the sidewalk it is gone. We call it a pseudo force, and its mark is that it goes exactly with the mass, −m A.",
      "Gravity goes exactly with the mass, too. That made Einstein suspicious. The real ones among the everyday forces, from drag to muscles, are all electric in the end. Inside the nucleus a much stronger one takes over, but it reaches only to the nearest neighbors.",
    ],
    see: {
      demo: { plot: "nuclearreach" },
      guess: "Both forces are set to 1 at distance 1. A neighbor in the nucleus is about 2 units away. How much of each force is left there, and how much at 6 units, on the far side of a large nucleus? At 6 units, will the share of the nuclear force be half that of the electric one, or a tenth, or less?",
      saw: "At 2 units 25.0% of the electric force is left and 12.2% of the nuclear one. At 6 units it is 2.8% against 0.08%. The nuclear force holds the neighbors and lets go of the rest, while the electric push reaches right across. That is why very large nuclei fall apart.",
    },
    plan: [
      "Ask of each force: who or what makes it?",
      "If nobody does, step outside. Is it the car, the floor or the box that speeds up, brakes or turns?",
      "Ask whether the force goes with the mass. All pseudo forces do, and so does gravity.",
      "If somebody gives a name instead of a cause, ask what the name tells you that you could check.",
      "For a basic force, ask how far it reaches: across the universe, one atom, or one neighbor in the nucleus.",
    ],
    say: {
      ask: "In a left bend you are pressed against the right door. A friend says: \"There you have it, a force to the right.\" What do you answer?",
      points: ["Your body was going straight on", "The car turned left and the door came to meet you", "The force that you feel is the door pushing you to the left", "Nothing makes a push to the right, and it vanishes when you look from the sidewalk"],
      model: "I was only going straight on. The car turned left under me, and the door came toward me until it touched. What I really feel is the door, and it pushes me to the left. That turns me along with the car. For a push to the right there would have to be something that does it, and there is nothing. From the sidewalk nobody would even think of it.",
    },
    step: "Forces that are not there",
    make: fromCases({
      1: [
        (r) => {
          const [ride, thing, place] = r.pick([["A bus", "a suitcase", "in the aisle"], ["A car", "a ball", "on the back seat"], ["A train", "a bottle", "on the floor"], ["A delivery van", "a box", "on the smooth floor"]] as const), it = thing.replace("a ", "the ");
          return situation(
            `${ride} brakes hard, and ${thing} ${place} shoots forward. Seen from the sidewalk, what happened?`,
            ["It kept its speed, and the vehicle did not", `The brakes slowed the vehicle down around ${it}. Nothing pushed it forward, and hardly anything held it back.`],
            [["The braking gave it a push toward the front", "Braking pushes backward, on the vehicle. Look for something that touches it from behind and pushes: there is nothing.", "pseudo-is-real"], ["Its inertia gave it a push toward the front", "Inertia is not a push. It is the name for the fact that things keep their motion when nothing acts on them.", "name-for-cause"]],
            [`Before, both move at the same speed. Then the brakes slow the vehicle down.`, `On ${it} only a little friction acts, too little to slow it down as well.`, "So it goes on at nearly its old speed. From inside that looks as if it were thrown forward."],
            "A seat belt is there to brake you along with the car.",
            "Film it from the side of the road. In the film it moves evenly from picture to picture, and the vehicle falls behind it.",
          );
        },
        (r) => {
          const [real, who] = r.pick([["the pull of a magnet on a nail", "the magnet"], ["the push of the wind on a sail", "the moving air"], ["the push of a table on a plate", "the squeezed atoms of the table"], ["the pull of the Earth on the Moon", "the Earth"]] as const), [fake, where] = r.pick([["the push that throws you outward on a merry-go-round", "on something that turns"], ["the push that presses you back when a plane takes off", "in something that speeds up"], ["the push that slides your bag sideways in a bend", "in something that turns"]] as const);
          return situation(
            `Three pushes and pulls: ${real}, ${fake}, and the friction that wears out your shoes. Which of them has nothing that makes it?`,
            [capital(fake), `It appears only because you measure from a place ${where}.`],
            [[capital(real), `It comes from ${who}. Without that the force would be gone.`, real.includes("table") ? "still-means-nothing" : "pseudo-is-real"], ["The friction that wears out your shoes", "The atoms of the ground make it, where they catch on those of the sole.", "pseudo-is-real"], ["None, because every force has something that makes it", "Every real force has. This is why the one without a maker is not one of them.", "pseudo-is-real"]],
            ["Ask of each one: who makes it?", `The first one is made by ${who}, and friction by the ground.`, `For the push that remains you find nobody. You are ${where}, and that is all there is to it.`],
            "Seen from the ground this push is not there at all, while everybody agrees on the other two.",
            "Each real force acts back on its maker. Only here there is nothing that could be pushed back.",
          );
        },
        (r) => {
          const [what, claim] = r.pick([["a stone falls", "because it has a tendency to fall"], ["a spring snaps back", "because it is elastic"], ["a sugar cube dissolves", "because it is soluble"], ["a ball rolls on", "because of its inertia"], ["a match burns", "because it can burn"]] as const);
          return situation(
            `Somebody explains that ${what} ${claim}. What is wrong with this as an explanation?`,
            ["It only gives the fact another name", "It says nothing new that you could check. An explanation tells what does it, how strongly, and what would happen without it."],
            [["Nothing, it is the reason in one word", "Try to work something out with it: how fast, how far, how strongly. The word does not tell you.", "name-for-cause"], ["The word is too simple, and a longer scientific name would explain it", "A longer name is still a name. Even Newton had to say how strong gravity is, and what it depends on.", "name-for-cause"]],
            ["Leave the word out and look at what is still said.", `Then only this is left: ${what}, because it does.`, "A cause would let you predict something, and you could test it."],
            "\"The Earth pulls each kilogram with 9.8 N\" is different. You can put that on a scale.",
            "A good explanation can turn out to be wrong. This one cannot, whatever happens, and so it tells you nothing about the world.",
          );
        },
        (r) => {
          const thing = r.pick(["a rope that lifts a bucket", "glue that holds a chair together", "a muscle that bends your arm", "a rubber band that snaps back", "a brake pad that rubs on a wheel", "a nail that holds a picture", "a floor that carries you"]);
          return situation(
            `Think of ${thing}. Which of the basic forces is really at work in it?`,
            ["The electric force, between charges in atoms", "Atoms that are pulled apart or pressed together push and pull on each other through their charges."],
            [["Gravity, as in everything that has mass", "The pull of gravity between such small things is far too weak to notice. It takes a whole planet to feel it.", "rule-is-law"], ["A force of its own, different for each material", "The materials are different, but what holds each of them together is the same thing: charges in atoms.", "name-for-cause"], ["The strong force, because it has to hold so much", "That one works only inside the nucleus. It does not even reach the next atom.", "rule-is-law"]],
            ["All these things are made of atoms, and atoms are made of charges.", "Pull the atoms a little apart, and they pull back. Press them together, and they push.", "The strong and the weak force do not reach from atom to atom, and gravity between them is far too weak. So the electric one is left."],
            "Between two protons the electric force is about 10³⁶ times as strong as gravity.",
            "Cut it apart in your mind until only atoms are left: nothing else is there that could do the holding.",
          );
        },
      ],
      2: [
        (r) => {
          const [side, other] = r.pick([["left", "right"], ["right", "left"]] as const), way = r.chance(0.5);
          return situation(
            `Seen from above, a merry-go-round turns to the ${side}, ${side === "left" ? "against the hands" : "like the hands"} of a clock. You walk on it from ${way ? "the middle straight outward" : "the edge straight toward the middle"} and get pushed off your line, as if by a hand. Which way, and why?`,
            [`To your ${other}, because ${way ? "the floor runs ahead of you" : "you run ahead of the floor"}`, way ? "Farther out the floor moves faster. You bring along the smaller sideways speed from farther in, so the floor runs ahead of you." : "Farther in the floor moves more slowly. You bring along the larger sideways speed from the edge, so you run ahead of the floor."],
            [[`To your ${side}, because the floor takes you along`, way ? "The floor does move that way, but it moves faster out here than you do. So you fall behind it." : "Here that would mean that you fall behind the floor. But you come from the edge, and there it was faster.", "one-of-two"], ["Straight outward only, for nothing pushes sideways", "The outward pull is there as well. But as soon as you walk in or out, the floor under you has another speed than you do.", "one-of-two"]],
            [`The floor under you goes to ${way ? `your ${side}` : `your ${other}`} as you look along your way, and the farther out, the faster.`, way ? "When you step outward, you still have the sideways speed of the place you left. It is too small out here." : "When you step inward, you still have the sideways speed of the place you left. It is too large in here.", `So relative to the floor you drift to your ${other}.`],
            `This pretended push is called the Coriolis force. Large storms on the turning Earth get their swirl from it.`,
            "Seen from the ground you try to go straight, and it is the floor that turns away under your feet.",
          );
        },
        (r) => {
          const [a, b, lift] = r.pick([["a heavy toolbox", "a small notebook", "50"], ["a full suitcase", "a hat", "200"], ["a bowling ball", "a tennis ball", "100"]] as const);
          return situation(
            `A bus brakes. On its very smooth floor ${a} and ${b} start to slide forward. Which one speeds up more, seen from inside the bus?`,
            ["Both alike, because only the bus gets slower", "Nothing pushes either of them. The bus slows down, and it does so under both in the same way."],
            [[`${capital(b.replace("a ", "the "))}, because it is lighter`, "With one and the same push the light one would win. But the pretended force grows with the mass, so it cancels.", "one-of-two"], [`${capital(a.replace("a ", "the "))}, because it is thrown harder`, `The pretended force on it is about ${lift} times as large. But there is also ${lift} times as much to get moving.`, "one-of-two"]],
            ["Inside, each thing feels the extra force m A forward, where A is how quickly the bus loses speed.", "Divide it by the mass to get the acceleration. The m cancels, and A is left.", "So every loose thing gets the same A."],
            "It is just the same with falling. There, too, the mass cancels.",
            "From the sidewalk it is plain: both keep their speed, side by side, and only the bus gets slower.",
          );
        },
        (r) => {
          const [story, before] = r.pick([["A satellite drifts off its computed path by a few meters each day", "gas that leaks out, sunlight that presses on its panels, a trace of air"], ["The outer stars of a galaxy go around far too fast for the matter that we can see", "matter that gives no light"], ["A new planet does not keep to the path that the Sun and the known planets would give it", "another planet that nobody has seen yet"], ["A spacecraft far from the Sun slows down by a tiny bit more than it should", "a force too small to have been counted, such as the push of its own heat rays"]] as const);
          return situation(
            `${story}. How does F = m a help here?`,
            ["It tells how hard something else must push or pull", `The change of motion gives the force. Then you search for its source: ${before}.`],
            [["It does not hold here, so it has to be given up", "That is possible in the end, but it is the last step. So often before, a source was found.", "rule-is-law"], ["It explains it: the thing has a tendency to leave its path", "Then nothing is left to look for, and nothing was explained. A tendency is only a name.", "name-for-cause"]],
            ["From the motion you get the acceleration, and from that the total force.", "Take away all the forces that you know. What is left must have a source.", `You know its size and its direction. So you know where to look: ${before}.`],
            "This is how Neptune was found. In other cases, as with dark matter, the search still goes on.",
            "If the law were only a definition of force, no measurement could ever tell you that something is missing.",
          );
        },
        (r) => {
          const [who, wall] = r.pick([["You stand with your back against the wall of a spinning drum at a fair", "the wall"], ["You sit in the outer seat of a car that takes a sharp bend", "the door"], ["A pilot flies a tight level circle", "the seat"]] as const), you = who.startsWith("A pilot") ? "the pilot" : "you";
          return situation(
            `${who} and ${you === "you" ? "are" : "is"} pressed against ${wall}. Seen from the ground, which forces act level with the ground?`,
            [`Only the push of ${wall}, toward the inside of the curve`, "The path bends inward, so the total force points inward. Nothing outward is needed or found."],
            [["A push outward, because that is what one feels", `What one feels is ${wall}, and it pushes inward. The body only tries to go straight on.`, "pseudo-is-real"], [`Two that cancel: the push of ${wall} inward and an equal one outward`, "If they cancelled, the path would be a straight line. From inside, the pretended force does make the sum zero, but from the ground there is no such force.", "pseudo-is-real"]],
            [`Go through what touches ${you}: level with the ground only ${wall}.`, `${capital(wall)} pushes toward the inside.`, "That one force bends the path into a curve, with m v² / R. It has nothing to cancel it."],
            `If ${wall} gave way, ${you} would fly off straight ahead, not straight outward.`,
            "Take that push away in your mind, and the body goes straight on. So a push inward is all it takes to make the curve, and a second one outward would spoil it.",
          );
        },
      ],
      3: [
        (r) => {
          const [thing, A] = r.pick([["a coin", "9.8"], ["a key", "9.8"], ["a pen", "9.8"]] as const), inSpace = r.chance(0.5);
          return situation(
            inSpace ? `You wake up in a small closed box without windows. You let go of ${thing}, and it hovers beside your hand. What can you conclude?` : `You wake up in a small closed box without windows. You let go of ${thing}, and it goes to the floor with ${A} m/s². What can you conclude?`,
            inSpace ? ["The box is far from everything, or it is falling freely", "In a box that falls, everything falls along together. From inside that looks as if there were no gravity."] : ["Either the box stands on the Earth, or a rocket speeds it up out in space", "In the rocket the floor comes up to meet the things with the same acceleration for all of them."],
            inSpace ? [["The box must be far out in space, where nothing pulls", "A box that falls near the Earth shows just the same. So does a space station, only 400 km up.", "one-of-two"], [`Something must be holding ${thing} up`, "Nothing touches it, and nothing has to. Either nothing pulls on it at all, or it falls along with you and the box.", "rule-is-law"]] : [["The box must stand on the Earth, because only gravity makes things fall", "In a rocket that speeds up at the same rate the floor does the rest. Inside, you see the same.", "one-of-two"], ["Drop a feather as well, and you will know, because only in the rocket do they fall alike", "Without air they fall alike in both cases. That is just what makes gravity so much like a pseudo force.", "rule-is-law"]],
            [`Two forces go exactly with the mass: gravity, and the pretended force in a box that ${inSpace ? "moves faster and faster" : "speeds up"}.`, inSpace ? "In a falling box the two are equally large and opposite, for every single thing in it." : "Each of them gives every loose thing the same acceleration.", "So nothing that you do with small things inside can tell you which case it is."],
            "Einstein built his theory of gravity on this thought.",
            inSpace ? "Astronauts in the Space Station float, though the Earth pulls on them with nearly nine tenths of its strength on the ground." : "Seen from outside the rocket nothing pulls the thing at all: it keeps its speed, and the floor catches up with it.",
          );
        },
        (r) => {
          const [wide, near] = r.pick([["100 km", "1.6 m"], ["10 km", "16 cm"], ["20 km", "30 cm"]] as const);
          return situation(
            `Now the box is ${wide} wide. You let two stones fall 100 m, one at the left wall and one at the right wall, and measure exactly. Can you tell whether the box stands on the Earth or is sped up in empty space?`,
            ["Yes: on the Earth the stones get closer as they fall", "On the Earth both fall toward its center, so their paths are not quite parallel. In a rocket they would be."],
            [["No, nobody can ever tell gravity from speeding up", "That holds for a box so small that down points the same way all through it. This one is too wide.", "rule-is-law"], ["Yes: in the rocket the stones would fall faster", "The rocket can be set to 9.8 m/s² as well. The speed of the fall tells you nothing.", "one-of-two"]],
            ["In the rocket the floor comes up to both stones in the same direction. Their distance stays the same.", "On the Earth down points to the center, and at the two walls that is not quite the same direction.", `So the stones fall on lines that meet at the center of the Earth. On the way they get closer by about ${near}.`],
            "One box that speeds up can take the place of gravity only in a small region. That is why Einstein needed more: curved space and time.",
            "Take the extreme case, a box as wide as the Earth. A stone in Spain and one in New Zealand fall straight toward each other, and no rocket does that.",
          );
        },
        (r) => {
          const [name, Z] = r.pick([["uranium", 92], ["radium", 88], ["thorium", 90], ["californium", 98]] as const);
          return situation(
            `A nucleus of ${name} has ${Z} protons and falls apart sooner or later. A nucleus of carbon with 6 holds for ever. The nuclear force is far stronger than the electric one. Why does it not hold the large nucleus together as well?`,
            ["Each proton is pushed by all others, but held by only a few", `The nuclear force dies out within a neighbor or two. The electric push of all ${Z - 1} others reaches right across the nucleus.`],
            [["In a large nucleus the nuclear force gets weaker", "Between two neighbors it is as strong as ever. But the number of neighbors does not grow, and the number of pushes does.", "one-of-two"], [`Because ${name} is radioactive, and such nuclei fall apart`, "That is the name for nuclei that fall apart. It is what we want to explain.", "name-for-cause"]],
            ["Follow one proton. It touches a few neighbors, in a small nucleus as in a large one. So the hold on it hardly grows.", `The electric force falls only with 1/r². So all ${Z - 1} other protons push on it.`, "With each proton that is added, the push gains on the hold. Beyond lead, with 82 protons, no nucleus lasts for ever."],
            "Neutrons help, because they hold without pushing. Large nuclei have about one and a half times as many neutrons as protons.",
            "Suppose both forces reached equally far. Then the stronger one would always win, and there could be nuclei as large as marbles.",
          );
        },
        situation(
          "A satellite compared how two different metals fall, and found no difference down to a few parts in 10¹⁵. Why does it matter so much that gravity goes exactly with the mass?",
          ["It suggests that gravity is of the same kind as pseudo forces", "Pseudo forces must go with the mass. For an ordinary force it would be a strange accident. For a force that comes from how you move, it cannot be otherwise."],
          [["It shows that heavy metals are pulled just as hard as light ones", "They are not. Twice the mass is pulled twice as hard. What agrees is how quickly they fall.", "one-of-two"], ["It matters little, since every force goes with the mass", "Most do not. A magnet pulls iron and leaves wood alone, and an electric force goes with the charge.", "rule-is-law"]],
          ["Mass has two jobs: it says how hard a thing is pulled, and how hard it is to get moving.", "Nobody knows from Newton's laws why the two should agree exactly. But all things fall alike, so they do.", "In a box that speeds up they agree by themselves, because there nothing pulls at all. The floor comes up to everything.", "This led Einstein to think of gravity not as a pull but as the shape of space and time."],
          "One part in 10¹⁵ is like the width of a hair on the whole way to the Sun.",
          "Electric forces are the counterexample: two balls of equal mass with different charges fly apart quite differently in the same field.",
        ),
        (r) => {
          const [ask, does, like] = r.pick([["a proton in a nucleus", "it has no exact place and no exact velocity", "like a marble in a bowl"], ["an electron in an atom", "it goes on no track that you could draw", "like a planet around the Sun"]] as const);
          return situation(
            `Can you follow ${ask} with F = m a, step by step, as we did with the planets?`,
            ["No, because it has no path that you could follow", `So small a thing does not run along a line: ${does}. Without a path there is no acceleration to speak of, and quantum mechanics takes over.`],
            [["Yes, if only the forces were known well enough", "Knowing the forces would not help. The word acceleration needs a path, and there is none.", "rule-is-law"], [`Yes, it runs around in there ${like}`, "That is a picture and not what is found. It would have to be at one place at each moment, and it is not.", "rule-is-law"]],
            ["For F = m a you need to know where a thing is now, and how fast it moves.", `For ${ask} there is no such thing as an exact place together with an exact velocity.`, "So people ask about energies instead: how much does it take to bring the parts so close together?"],
            "For a ball, a car or a planet, F = m a is as good as exact.",
            "The larger and heavier a thing is, the better it seems to follow a path. A grain of dust already does so to a tiny part of its own size.",
          );
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "kinds-of-force", mistakes, ideas,
  questions: {
    // At 15 m/s the air pushes back on a car with 100 N. What is it at 30 m/s?
    odu88e: {
      idea: "drag", level: 1,
      typed: [
        { value: 200, why: "You doubled the drag along with the speed. But the car now meets twice as much air each second, and also hits it twice as fast.", mistake: "forgot-the-square", work: ["2 × 100 = 200 N"] },
        { value: 4, why: "4 is the factor. Now take it times the 100 N.", mistake: "stopped-early", work: ["2² = 4"] },
        { value: 25, why: "The factor went in the wrong way around. More speed must give more drag.", mistake: "upside-down", work: ["100 / 4 = 25 N"] },
        { value: 900, why: "You squared the new speed itself. In F = c v² the c belongs to it as well, and we do not know it. So compare the two speeds instead.", mistake: "one-of-two", work: ["30² = 900"] },
      ],
      solution: ["From 15 to 30 m/s the speed becomes 2 times as large.", "Each second the car meets twice as much air, and it throws that air aside twice as fast. That makes 2 × 2 = 4.", "So the drag is 4 × 100 = 400 N.", "The long way gives the same: c = 100 / 15² = 0.444, and 0.444 × 30² = 400 N."],
      sense: "From 54 to 108 km/h the air takes four times the push. That is the step from a country road to a highway, and you see it in the fuel.",
    },
    // A box presses on the floor with 50 N. The sliding friction coefficient is 0.4.
    pqdmlf: {
      idea: "friction", level: 1,
      typed: [
        { value: 125, why: "You divided. But the friction is only a share of the force that presses, so it must be smaller than 50 N here.", mistake: "upside-down", work: ["50 / 0.4 = 125 N"] },
        { value: 196, why: "The 50 are newtons already. The 9.8 is needed only when you begin with kilograms.", mistake: "unit-slip", work: ["50 × 9.8 = 490", "0.4 × 490 = 196 N"] },
        { value: 50, why: "That is how hard the box presses on the floor. The friction is a share of it.", mistake: "stopped-early", work: ["50 N"] },
        { value: 30, why: "You took the share away from the 50 N. The share itself is the friction.", mistake: "stopped-early", work: ["50 − 20 = 30 N"] },
      ],
      solution: ["The coefficient says what share of the pressing force you get as friction.", "The box presses with 50 N, and the share is 0.4: 0.4 × 50 = 20 N.", "It points against the sliding."],
      sense: "So it takes 20 N to keep the box going at a steady speed. Lifting it would take 50 N.",
    },
    // Now you lean on the same crate with only 30 N, and it stays put.
    d8h1xm: {
      idea: "friction", level: 2,
      options: [{ mistake: "answer-is-fixed", work: ["0.5 × 98 = 49 N"] }, null, { mistake: "still-means-nothing" }],
      solution: ["The crate stays put, so its velocity does not change, and the total force on it is zero.", "Along the floor only two forces act: your 30 N and the friction.", "So the friction is 30 N, the other way.", "The 49 N tell you only that the floor can do this. 30 is less than 49, so the crate holds."],
      sense: "Push with 10 N, and it is 10. Let go, and it is nothing. Friction at rest always gives just what is needed.",
    },
    // A brick is dragged along a table, first on its large face, then on its narrow side.
    "1ywiozv": {
      idea: "touching", level: 2,
      options: [null, { mistake: "touch-by-eye" }, { mistake: "one-of-two" }],
      solution: ["Under a microscope both surfaces are mountains. They touch only at some peaks.", "The peaks are squashed until they can carry the weight. How much truly touches depends on the weight alone.", "On the narrow side fewer peaks are there, but each is pressed harder. In the end the same amount touches.", "The same contact, the same friction."],
      sense: "Try it with a book and a rubber band. The band stretches about equally, whether the book lies flat or stands on its edge.",
    },
    // You set a book on a table. How does the table know to push up with exactly the book's weight?
    cpkmjn: {
      idea: "springs", level: 2,
      options: [{ mistake: "answer-is-fixed" }, null, { mistake: "still-means-nothing" }],
      solution: ["At first the table pushes hardly at all. So the book sinks a tiny bit.", "That squeezes the atoms of the table closer together, and squeezed atoms push back, like a stiff spring.", "The deeper it sinks, the harder they push, until the push is as large as the weight.", "Now the total force is zero, and the book stays there."],
      sense: "A table with a stiffness of 200,000 N/m sinks by 0.05 mm under a book of 1 kg. Nobody sees that, but a beam of light on a mirror can show it.",
    },
    // One charge makes a field of 30 N/C to the east and another makes 40 N/C to the north.
    zfs0qf: {
      idea: "field", level: 2,
      typed: [
        { value: 140, why: "You added the two fields like plain numbers. They stand at a right angle, so the sum is shorter than that.", mistake: "directions-dropped", work: ["30 + 40 = 70 N/C", "2 × 70 = 140"] },
        { value: 50, why: "50 N/C is the field at this place. The force is that times the charge.", mistake: "field-is-force", work: ["√(30² + 40²) = 50"] },
        { value: 70, why: "You added the fields like plain numbers, and the charge has not come in yet.", mistake: "directions-dropped", work: ["30 + 40 = 70"] },
        { value: 80, why: "You used the stronger field alone. The other charge pushes as well.", mistake: "one-of-two", work: ["2 × 40 = 80"] },
        { value: 25, why: "You divided by the charge. Twice the charge must feel twice the force.", mistake: "upside-down", work: ["√(30² + 40²) = 50", "50 / 2 = 25"] },
      ],
      solution: ["Each charge makes its field as if the other were not there. The two add as arrows.", "They stand at a right angle: √(30² + 40²) = √2,500 = 50 N/C.", "The force is the charge times the field: 2 millionths of a coulomb times 50 N/C is 100 millionths of a newton."],
      sense: "Work out the two forces first, 60 and 80, and add those: √(60² + 80²) = 100. The same.",
    },
    // The field between the plates is made twice as strong, and the electrons come twice as fast.
    "1wpkmah": {
      idea: "beam", level: 2,
      typed: [
        { value: 3.5, why: "You let the two changes cancel. They would if the time came in only once. But the distance aside goes with t², so half the time makes a quarter.", mistake: "forgot-the-square", work: ["3.5 × 2 / 2 = 3.5 mm"] },
        { value: 7, why: "You counted the stronger field and not the shorter time.", mistake: "one-of-two", work: ["3.5 × 2 = 7 mm"] },
        { value: 0.88, why: "You counted the shorter time and not the stronger push.", mistake: "one-of-two", work: ["3.5 / 4 = 0.88 mm"] },
        { value: 28, why: "Faster electrons are out of the field sooner, so the speed must make the distance smaller, not larger.", mistake: "upside-down", work: ["3.5 × 2 × 4 = 28 mm"] },
      ],
      solution: ["The distance aside is ½ a t².", "Twice the field means twice the force, so a is twice as large.", "Twice the speed means half the time between the plates, so t² is a quarter.", "Together: 2 × 1/4 = 1/2. Half of 3.5 mm is about 1.8 mm."],
      sense: "To bring them back to 3.5 mm at twice the speed, the field would have to be four times as strong, not twice.",
    },
    // In a car turning left, your bag slides to the right across the seat.
    "16utcah": {
      idea: "source", level: 1,
      options: [{ mistake: "pseudo-is-real" }, { mistake: "pseudo-is-real" }, null],
      solution: ["Ask who touches the bag. Only the seat does, with a little friction. Nothing pushes it to the right.", "The bag was going straight ahead, and with so little friction it nearly goes on like that.", "The car turns left. So the seat slides away to the left under the bag, and from inside it looks as if the bag slid to the right."],
      sense: "When the bag reaches the door, the door pushes it to the left. That is the first real push of any size, and from then on the bag turns with the car.",
    },
    // A fish tank 40 cm long stands in a van that speeds up steadily at 2.5 m/s².
    "197gifz": {
      idea: "tilted-down", level: 2,
      typed: [
        { value: 160, why: "The slope is turned over. That would be a wall of water, and a slower start would make it even higher.", mistake: "upside-down", work: ["10 / 2.5 = 4", "40 × 4 = 160 cm"] },
        { value: 5, why: "That is how far the water at the back rises above its old level. At the front it sinks by as much, so from end to end it is twice that.", mistake: "one-of-two", work: ["20 × 2.5 / 10 = 5 cm"] },
        { value: 2.5, why: "That is the rise for every 10 cm of length. The tank is 40 cm long.", mistake: "stopped-early", work: ["2.5 cm for each 10 cm"] },
        { value: 0.25, why: "0.25 is the slope. Now take it times the length of the tank.", mistake: "stopped-early", work: ["2.5 / 10 = 0.25"] },
        { value: 8, why: "You added the two pulls like plain numbers. They stand at a right angle, and the slope compares one with the other.", mistake: "directions-dropped", work: ["10 + 2.5 = 12.5", "40 × 2.5 / 12.5 = 8 cm"] },
      ],
      solution: ["Inside the van two pulls act on every kilogram of water: 10 N down, and 2.5 N backward.", "The water lies square to their sum. So its surface rises 2.5 cm for every 10 cm toward the back. That is the slope A / g = 0.25.", "Over 40 cm that makes 0.25 × 40 = 10 cm."],
      sense: "With 5 cm of free glass above the water it just stays in: at the back it rises 5 cm, and at the front it sinks 5 cm.",
    },
    // A helium balloon floats on a string in a car with all windows shut. The car speeds up forward.
    uo5elg: {
      idea: "tilted-down", level: 3,
      options: [{ mistake: "one-of-two" }, { mistake: "old-down" }, null],
      solution: ["Seen from inside, there is an extra pull backward on everything. So down points to the floor and a little to the back.", "The air is heavier than the helium. It follows the new down and crowds together a bit at the back.", "A balloon in air always goes away from down. In the parked car that is up. Now it is up and forward.", "So the balloon leans forward, into the direction in which the car speeds up."],
      sense: "The same thing happens with a bubble in a bottle of water. Push the bottle forward, and the bubble runs ahead.",
    },
  },
};
