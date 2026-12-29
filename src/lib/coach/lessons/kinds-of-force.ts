import { fromCases, moving, solve, type Case } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, G_EARTH as g, many, num as short, PEOPLE, round } from "../write";

/** Thousands are written to the last whole number, so that a learner with a calculator finds the same: 1,067 and not 1,070. */
const num = (x: number, digits = 3) => { const size = Math.abs(x); return short(x, size >= 1000 && size < 1e6 ? Math.max(digits, Math.floor(Math.log10(size)) + 1) : digits); };

const mistakes: Mistake[] = [
  {
    id: "forgot-the-square", habit: "scaling", name: "Let it grow evenly",
    thinking: "Twice as much of one thing, so twice as much of the other, or half as much. Prices work like that, and so does distance at a steady speed. It's such a good habit that you may do it before you've looked for a power in the rule.",
    why: [
      "A 40 cm pizza is twice as wide as a 20 cm one. Is it twice as much to eat? It's four times as much, because it's twice as wide and also twice as long. One change counts twice.",
      "It works in the other direction too. Hold a small lamp twice as far from a wall, and its light spreads over twice the width and twice the height. That's four times as much wall, so each spot gets a quarter of the light, not half.",
    ],
    fix: "Find the power in the rule, then raise the factor to that power. Doubling becomes 4 times for a square, and 128 times for a seventh power.",
    always: "Before you double anything, find the power in the rule.",
  },
  {
    id: "force-left-over", habit: "everyday", name: "Moving means a force is left over",
    thinking: "If something is moving, it feels as if the push must be winning, and as if a curve must cost some speed. That's how it feels to shove a heavy box. So wherever there's motion, you expect a leftover force that drives it on or slows it down.",
    why: [
      "Drop a toy parachute from a balcony. It speeds up at first, and then it sinks at a steady speed. If its weight were still beating the air, it would keep getting faster all the way to the ground.",
      "A leftover force always shows up as a change in speed or direction. If neither one is changing, nothing is left over. And when a push ends, the motion stays the way it was at that moment. It doesn't keep growing.",
    ],
    fix: "Ask whether the velocity is changing. If it is, there's a leftover force. If the motion is steady and straight, the forces add up to zero.",
    always: "Steady and straight means the forces add up to zero.",
  },
  {
    id: "answer-is-fixed", habit: "limits", name: "Took the limit for the force",
    thinking: "A formula with a coefficient in it gives you a number, and that number looks like the friction. In the same way, it seems that a floor or a table should push with some fixed strength of its own.",
    why: [
      "Lean on a wall with one finger, then with both hands. First it pushes back a little, then a lot. If it always pushed as hard as it can, it would throw you across the room at the first touch.",
      "Friction at rest works the same way. μN tells you how much it can give, not how much it's giving. And once the thing slides, that limit doesn't matter anymore, because the smaller coefficient takes over.",
    ],
    fix: "Whatever holds something in place gives only what's needed. So work out what's needed first, and use the limit only to check that it can give that much.",
    always: "A limit isn't a force. Ask first what's needed.",
  },
  {
    id: "still-means-nothing", habit: "everyday", name: "At rest means no force",
    thinking: "Nothing is moving, so nothing seems to be going on. And a table or a floor isn't alive, so how could it push? It looks as if there's no force there at all.",
    why: [
      "Hold a heavy book on your flat hand. You can feel yourself pushing up the whole time, though nothing moves. Now slide a table under it and take your hand away. The table has taken over your job.",
      "Without that push, the only force on the book would be its weight, and it would have to speed up. Being at rest doesn't mean there are no forces. It means they cancel.",
    ],
    fix: "If something stays put even though a force acts on it, look for a second force, just as strong and pointing the other way.",
    always: "If it's at rest, look for the force that cancels the first one.",
  },
  {
    id: "touch-by-eye", habit: "picture", name: "Touching all over",
    thinking: "Two flat things lie on each other with no gap that you can see, so they seem to touch everywhere. Then it makes sense that a larger face rubs more, and that you can tell by looking how a surface will slide or stick.",
    why: [
      "Press a finger on clean glass and look at the print. Only the tops of the ridges touched the glass, and if you press harder, the lines get wider. Under a strong microscope every surface is like that, even polished steel.",
      "Pull a book across a table with a rubber band, first lying flat and then standing on its long edge. The band stretches about the same both times. What sets how much really touches is the weight, not the size of the face.",
    ],
    fix: "Picture two mountain ranges that meet at a few peaks. Then ask how hard those peaks are pressed, and what lies between them.",
    always: "Ask what's really touching, not what seems to be.",
  },
  {
    id: "one-of-two", habit: "part", name: "Counted one of two things",
    thinking: "One thing in the question caught your eye, and you followed it through. The other one is quieter, so it slipped by. It may be another force, another charge, the air, a time that changes too, or a surface that gets smaller.",
    why: [
      "Open the tap twice as far, but for half the time. The tub gets the same amount of water as before. If you only look at the tap you expect twice as much, and if you only look at the clock you expect half.",
      "It's the same with forces, because everything that acts gets added up. A skydiver at full speed is still pulled down by all of her weight, but she isn't getting any faster, because the air is pushing too.",
    ],
    fix: "Before you calculate, list what's acting and what has changed. Then check off each item as you use it.",
    always: "List everything that acts or changes, and use all of it.",
  },
  {
    id: "unit-slip", habit: "units", name: "Let the units slip",
    thinking: "In daily life a bag weighs 5 kg and a spring gets 3 cm longer. Nobody talks about newtons or 0.03 m. So the number went into the formula, or into the answer, just the way it was given.",
    why: [
      "If kilograms were newtons, you could hold up a 70 kg person with 70 N. But that's only the weight of 7 liters of water in a bucket. The person needs 686 N, because gravity pulls on every kilogram with 9.8 N.",
      "It's the same with centimeters. Say a spring with k = 200 N/m gets 3 cm longer. If you put in 3, you get 600 N, as if a grown person were hanging on it. But 3 cm is 0.03 m, so it's really 6 N.",
    ],
    fix: "Before you use the formula, change everything to kilograms, meters, seconds and newtons. At the very end, change the answer to the unit the question asks for.",
    always: "Kilograms times 9.8, centimeters to meters, and only then the formula.",
  },
  {
    id: "wrong-part", habit: "direction", name: "Took the wrong part of the weight",
    thinking: "You knew that a ramp splits the weight into a part along it and a part into it. It's easy to swap the two, because the whole picture is tilted and both parts come from the same triangle.",
    why: [
      "Imagine laying the ramp flat. Now nothing pulls the thing along, and all of its weight presses down. Since sin 0° is 0 and cos 0° is 1, the sine goes with the part along the ramp and the cosine with the part that presses.",
      "Now stand the ramp up like a wall. All of the weight pulls along it and nothing presses. If you swapped the two parts, things would slide best on a level floor.",
    ],
    fix: "Test each part on a flat ramp before you use it. The part along the ramp has to be zero there, and the part into the ramp has to be the whole weight.",
    always: "On a flat ramp, all of it presses and nothing pulls along.",
  },
  {
    id: "directions-dropped", habit: "adding", name: "Lost the directions",
    thinking: "You had the right sizes, and you combined them like plain numbers, the way you'd add two prices. On paper, a push of 20 N looks the same whichever way it points.",
    why: [
      "Push a car from behind with 200 N while a friend pushes from the front with 200 N, and it stays where it is. If those were prices, they'd add up to 400. As arrows, they add up to nothing.",
      "At a right angle, the result is somewhere in between. Walk 3 tiles east and 4 tiles north, and the straight line back is 5 tiles, not 7. And with a minus charge the push has the same size, but its arrow points the other way.",
    ],
    fix: "Draw an arrow for each force or field. If they lie along one line, give them signs and add. If they're at a right angle, use Pythagoras.",
    always: "Draw every arrow first, and only then add.",
  },
  {
    id: "field-is-force", habit: "names", name: "Took the field for the force",
    thinking: "The field and the force belong together and lie along the same line, and both sound like a push at some place. So it's natural to give one when the question asks for the other.",
    why: [
      "Say a job pays 15 dollars an hour. That isn't what you've earned yet. Work 2 hours and it's 30 dollars, work none and it's nothing. A field is a rate like that, so many newtons for each coulomb.",
      "Now take the charge away. The field is still there, just as the job still pays 15 an hour on your day off. But the force is gone, because there's nothing left to push.",
    ],
    fix: "Look at the unit. N/C means a field, and N means a force. To get from the field to the force, multiply by the charge you put there.",
    always: "N/C is newtons for each coulomb, so multiply by the charge.",
  },
  {
    id: "pseudo-is-real", habit: "viewpoint", name: "Looked for something that threw it",
    thinking: "You've felt this yourself. In a turn you get pressed to the outside, and when the bus brakes you get thrown forward. Something you can feel that clearly seems like a push like any other.",
    why: [
      "Ask a friend on the sidewalk what your bag does when your car turns left. The friend sees the bag go nearly straight on while the seat turns away under it. Nothing had to push the bag for that.",
      "Every real push has a partner. When you press on a wall, the wall presses on you. But when you're \"pressed outward\" in a car, what are you pushing back on? There isn't anything. What you really feel is the door, and it pushes you inward and turns you along with the car.",
    ],
    fix: "Imagine getting out of the car and watching from the sidewalk. Ask what keeps going straight, and what is turning, braking or speeding up around it.",
    always: "Watch from the sidewalk first, and ask what's really touching it.",
  },
  {
    id: "old-down", habit: "viewpoint", name: "Kept the old down",
    thinking: "Down is down. All your life it has pointed at the floor, and level things stayed level. So even in a car that's speeding up, you'd expect things to hang straight and water to lie flat.",
    why: [
      "Next time you're on a train or a bus, let your keys hang from a string. While it pulls out of the station they hang at a slant, toward the back. Once the speed is steady they hang straight again, no matter how fast you're going.",
      "The string shows you where down is. In a plane taking off, there may be 2 of pull backward for every 10 down, and then everything in the cabin hangs, lies and floats according to that new direction.",
    ],
    fix: "Add two pulls as arrows: g downward, and A opposite to the car's acceleration. The sum is the new down. Then ask how things behave relative to it.",
    always: "Find the new down first, then see what hangs, lies or floats.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you do need it. It took some work to get there, so it feels like the end.",
    why: [
      "For the skydiver, v² = 3,136 looks like an answer. But nobody falls at 3,136 m/s, which is nine times the speed of sound. You still have to take the root, and that gives 56 m/s.",
      "The units give it away too. The 98 N pressing a crate against the floor isn't the friction yet. And a total force of 21 N doesn't tell you how quickly the crate speeds up, because that's measured in m/s².",
    ],
    fix: "Say out loud what your number is, with its unit. Then compare it with the last sentence of the question.",
    always: "Say what your number is, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and the right idea. Then a fraction got turned over, or you multiplied where you should have divided, or a square ended up on the wrong thing. Formulas with three letters make that easy.",
    why: [
      "Make one number huge and see where the answer goes. A very stiff spring should hardly stretch at all. If your version makes it stretch more, a steel beam would sag like chewing gum.",
      "Try it with an electron between two plates. A stronger field has to push it farther sideways, and a faster electron has to be pushed less far, because it's gone sooner. If your answer goes the other way, something is upside down.",
    ],
    fix: "Before you trust a formula, say in words what should happen. If this gets larger, should the answer go up or down?",
    always: "Make one number huge and see if the answer goes the right way.",
  },
  {
    id: "name-for-cause", habit: "cause", name: "Took a name for a cause",
    thinking: "It's a real word, and it fits what happens: inertia, friction, a tendency, a power. Once you have the right word, it feels as if you've explained the thing.",
    why: [
      "In an old comedy, a doctor is asked why opium makes people sleep. Because it has a sleep-making power, he says, and everyone nods. But all he's done is say again that it makes people sleep.",
      "A cause tells you something new that you can check, such as what does the pulling, how hard, and what happens when you take it away. Inertia doesn't pull on anything. It's our name for the fact that things keep going by themselves.",
    ],
    fix: "Cross out the word and see what's left. If you can still say what does it and how you'd test that, you have a cause.",
    always: "Does this tell me something new that I could check?",
  },
  {
    id: "rule-is-law", habit: "limits", name: "Used a rule where it doesn't hold",
    thinking: "The rule was right when you learned it, it's short, and it has worked many times. And nothing in the question warned you that it doesn't hold here.",
    why: [
      "Most rules come with a condition. Everything falls alike, as long as there's no air. Friction matches your push, as long as nothing slides. Distance is speed times time, as long as the speed is steady. Drop a sheet of paper and a coin, and you'll see why the condition matters.",
      "F = μN and F = −k x are rules like that too. They sum up what a huge number of atoms do in ordinary cases. If you pull a paper clip open, it stays open, so Hooke's law has stopped working there.",
    ],
    fix: "Say the condition along with the rule, and check that it's true here.",
    always: "Never quote a rule without its condition.",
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
    spot: "Something moves fast through air, or wind blows against it. You're asked how hard the air pushes, or how fast the thing ends up going.",
    teach: [
      "Imagine a hall full of ping-pong balls hanging on threads, and walk through it. Say you hit 10 balls each second and knock each one up to your own speed. Now run twice as fast. You hit 20 balls each second, and each one gets knocked up to twice the speed. That's twice the balls and twice the kick, so four times the push. At three times the speed it's 3 × 3 = 9 times. The balls are the air, and that's F = c v².",
      "The c holds everything that doesn't change as you speed up, like how wide you are, how smooth your shape is and how dense the air is. For someone on a bicycle it's about 0.2.",
      "Now suppose you're falling. Your weight stays the same, but the drag starts at zero and grows. At first the weight wins easily, then by less and less, and once the drag has caught up, the total force is zero. That doesn't stop you. You keep falling at the speed you have, and it doesn't change anymore: c v² = m g.",
    ],
    see: {
      demo: { module: "projectile", params: { angle: 45, speed: 20, airDensity: 1.225 }, sliders: ["speed", "airDensity"] },
      guess: "Look at the air drag at the very start of the flight. At 20 m/s it's 0.51 N. What will it be if the ball starts at 40 m/s? About 1 N, or more?",
      saw: "It's 2.03 N, so twice the speed gave four times the drag. At 10 m/s there's only 0.13 N, a quarter of the first value. Now watch the reading during the flight, and you'll see it follow the speed all the way.",
    },
    plan: [
      "If you know c, use F = c v². If you don't, find the factor by which the speed changes and square it.",
      "For the top speed, list the forces and ask when they add up to zero.",
      "Solve for v², and take the root last.",
      "At any moment before that, the total force is weight − drag. Divide it by the mass.",
      "Check that more speed gives more drag, and more than in proportion.",
    ],
    say: {
      ask: "Why does a skydiver stop getting faster, even though gravity never stops pulling?",
      points: ["Her weight stays the same all the way down", "The drag grows with the square of the speed", "At some speed the drag is as big as the weight", "Then the total force is zero, and her speed stays the same"],
      model: "Her weight pulls just as hard the whole time. But the faster she falls, the harder the air pushes back, and that push grows with the square of her speed. At about 56 m/s it's as big as her weight. Then no force is left over, so her speed stops changing. She doesn't stop falling, though. She keeps going down at that same speed.",
    },
    step: "The drag of the air",
    before: { lesson: "newtons-laws", what: "that the total force is what changes the motion, and that force is momentum per second" },
    make: (r, level) => {
      if (level === 1) {
        const [who, c, speeds, most] = r.pick([["a cyclist", 0.2, [4, 5, 6, 8], 18], ["a small car", 0.4, [10, 12, 15, 20], 40], ["a van", 1.2, [10, 12, 15], 36], ["a truck", 3.5, [8, 10, 12], 25], ["a speed skater", 0.17, [5, 6, 8, 10], 15], ["a motorcycle with its rider", 0.35, [10, 12, 15, 20], 45]] as const);
        const v = r.pick(speeds), F = c * v * v, k = r.pick([2, 3, 1.5, 0.5]), v2 = k * v;
        const count = (speed: number) => { let sum = 0; for (let i = 0; i < 1000; i++) sum += c * (speed / 1000) * speed; return sum; };
        if (r.chance(0.5)) return v2 > most ? null : typed(
          `At ${v} m/s the air holds ${who} back with ${num(F)} N. Drag goes with the square of the speed. How large is it at ${num(v2)} m/s?`,
          ["N", "By what factor does the speed change? Square that factor."],
          [F * k * k, `The speed is ${fold(k)} as large, so the drag is ${num(k)}² = ${num(k * k)} times as large: ${num(k * k)} × ${num(F)} = ${num(F * k * k)} N.`],
          [
            [F * k, `You let the drag change evenly with the speed. But at ${fold(k)} the speed, ${who} meets ${fold(k)} as much air each second and also hits it ${fold(k)} as fast.`, "forgot-the-square", `${num(k)} × ${num(F)} = ${num(F * k)} N`],
            [k * k, `${num(k * k)} is the factor. You still have to multiply the ${num(F)} N by it.`, "stopped-early", `${num(k)}² = ${num(k * k)}`],
            [F / (k * k), "You divided by the factor. More speed has to give more drag.", "upside-down", `${num(F)} / ${num(k * k)} = ${num(F / (k * k))} N`],
          ],
          [`From ${v} to ${num(v2)} m/s, the speed changes by a factor of ${num(v2)} / ${v} = ${num(k)}.`, `Drag goes with the square, so its factor is ${num(k)} × ${num(k)} = ${num(k * k)}.`, `${num(k * k)} × ${num(F)} = ${num(F * k * k)} N.`],
          k > 1 ? "It grows more than in proportion, because of the square. That's why driving fast burns so much fuel." : "Half the speed leaves only a quarter of the drag, so slowing down helps a lot.",
          () => count(v2) * (F / count(v)),
        );
        return typed(
          `For ${who} the drag is F = c v² with c = ${c}, where v is in m/s and F is in N. How large is the drag at ${v} m/s?`,
          ["N", "Square the speed first. The c isn't part of the square."],
          [F, `${c} × ${v}² = ${c} × ${v * v} = ${num(F)} N.`],
          [
            [c * v, "The square is missing. Drag goes with the speed times the speed.", "forgot-the-square", `${c} × ${v} = ${num(c * v)} N`],
            [(c * v) ** 2, `You squared the ${c} too. In c v², only the v is squared.`, "upside-down", `${c} × ${v} = ${num(c * v)}`, `${num(c * v)}² = ${num((c * v) ** 2)} N`],
            [v * v, `That's v². You still need the ${c}, which stands for the size and shape.`, "one-of-two", `${v}² = ${v * v}`],
          ],
          [`Square the speed: ${v}² = ${v * v}.`, `Multiply by c: ${c} × ${v * v} = ${num(F)} N.`],
          `That's as hard as ${num(F / g, 2)} kg would press down on a table, except that this push comes from the front.`,
          () => count(v),
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [who, m, c] = r.pick([["A skydiver", r.pick([60, 65, 70, 75, 80, 85, 90]), r.pick([0.2, 0.22, 0.25, 0.28, 0.3])], ["A jumper under an open parachute", r.pick([70, 80, 90, 100]), r.pick([24, 28, 30, 35])], ["A crate under a cargo parachute", r.pick([200, 300, 500]), r.pick([60, 80, 100])], ["A basketball", 0.6, 0.014], ["A large hailstone", r.pick([0.02, 0.03, 0.05]), 0.0005]] as const);
          const W = m * g, v = Math.sqrt(W / c), below = c < 1e-3 ? `(${num(c)})` : num(c);
          return typed(
            `${who} has a mass of ${m} kg, and the drag is F = c v² with c = ${num(c)}. What is the steady speed at the end of the fall?`,
            ["m/s", "When the speed is steady, the total force is zero, so the drag is as big as the weight."],
            [v, `At a steady speed, c v² = m g. So v² = ${num(W)} / ${below} = ${num(v * v, 4)}, and v = ${num(v)} m/s.`],
            [
              [v * v, "That's v². You still have to take the root.", "stopped-early", `${num(W)} / ${below} = ${num(v * v, 4)}`],
              [Math.sqrt(m / c), "You set the kilograms equal to the drag. But the drag has to balance the weight, which is 9.8 N for every kilogram.", "unit-slip", `√(${m} / ${below}) = ${num(Math.sqrt(m / c))} m/s`],
              [Math.sqrt(W * c), "You multiplied by c. A larger c means more drag, so it has to make the final speed smaller.", "upside-down", `√(${num(W)} × ${num(c)}) = ${num(Math.sqrt(W * c))} m/s`],
            ],
            [`Two forces act: the weight, ${m} × 9.8 = ${num(W)} N down, and the drag, up.`, "The speed stops growing when the drag is as big as the weight, because then nothing is left over.", `${num(c)} × v² = ${num(W)}, so v² = ${num(W)} / ${below} = ${num(v * v, 4)}.`, `Take the root: ${num(v)} m/s.`],
            `That's ${num(v * 3.6, 2)} km/h. ${v > 30 ? "Skydivers really do fall about that fast." : v < 8 ? "Landing at that speed is like jumping off a low wall, which is just what a parachute is for." : "Without air it would just keep getting faster."}`,
            () => settles(W, c, m),
          );
        }
        if (kind === 1) {
          const m = r.pick([60, 70, 80, 90, 100]), c = r.pick([0.2, 0.25, 0.3]), v = r.pick([10, 15, 20, 25, 30, 35, 40]), W = m * g, D = c * v * v, a = (W - D) / m, who = r.pick(PEOPLE);
          if (a < 1.2 || D < 40) return null;
          return typed(
            `${who} has a mass of ${m} kg and jumps out of a plane. The drag is F = c v² with c = ${c}. Right now ${who} is falling at ${v} m/s and still speeding up. By how many m/s every second?`,
            ["m/s²", "The weight acts down and the drag acts up. How much is left over for each kilogram?"],
            [a, `The weight is ${num(W)} N and the drag is ${c} × ${v}² = ${num(D)} N. That leaves ${num(W - D)} N for ${m} kg, which gives ${num(a)} m/s².`],
            [
              [g, "That's only true at the very start of the fall, or without air. By now the drag cancels part of the weight.", "one-of-two", "9.8 m/s², like everything that falls"],
              [(W + D) / m, "You added the drag to the weight. But the drag points up, against the fall.", "directions-dropped", `${num(W)} + ${num(D)} = ${num(W + D)} N`, `${num(W + D)} / ${m} = ${num((W + D) / m)}`],
              [(W - c * v) / m, "The square is missing in the drag, so the air came out much too weak.", "forgot-the-square", `${c} × ${v} = ${num(c * v)} N`, `(${num(W)} − ${num(c * v)}) / ${m} = ${num((W - c * v) / m)}`],
              [W - D, `That's the total force in newtons. You still have to divide it by the ${m} kg.`, "stopped-early", `${num(W)} − ${num(D)} = ${num(W - D)} N`],
            ],
            [`Weight: ${m} × 9.8 = ${num(W)} N, down.`, `Drag at this speed: ${c} × ${v}² = ${num(D)} N, up.`, `Total: ${num(W)} − ${num(D)} = ${num(W - D)} N, still down.`, `a = F / m = ${num(W - D)} / ${m} = ${num(a)} m/s².`],
            `It should be between 9.8, right after the jump, and 0, at the final speed of ${num(Math.sqrt(W / c), 2)} m/s. And it is.`,
            () => (moving({ vx: v }, (b) => [(W - c * b.vx * b.vx) / m, 0], (b) => b.t > 0.0099, 0.0001).vx - v) / 0.01,
          );
        }
        const [thing, A] = r.pick([["a flat billboard", [4, 6, 8, 10]], ["a closed barn door", [4, 5, 6]], ["a tent wall", [2, 3, 4]], ["a sail that faces the wind", [5, 8, 10, 12]], ["a sheet of plywood that someone carries", [1.5, 2, 3]]] as const);
        const area = r.pick(A), v = r.pick([5, 8, 10, 12, 15, 20]), kg = 1.2 * area * v, F = kg * v;
        if (thing.includes("carries") && v > 10) return null;
        return typed(
          `Wind of ${v} m/s blows straight against ${thing}. The area is ${area} square meters, and a cubic meter of air has a mass of 1.2 kg. Suppose all the air that arrives there loses its whole speed. How hard does the wind push?`,
          ["N", "How many kilograms of air arrive in one second, and how much momentum does each one lose?"],
          [F, `Each second ${num(area * v)} cubic meters of air arrive, or ${num(kg)} kg. Each kilogram loses ${v} m/s, so the push is ${num(kg)} × ${v} = ${num(F)} N.`],
          [
            [kg, `${num(kg)} is the mass of the air that arrives each second, in kilograms. The push comes from its momentum, so you have to multiply by the speed once more.`, "stopped-early", `${area} × ${v} × 1.2 = ${num(kg)}`],
            [area * v * v, "You left out the density of the air. A cubic meter of it has a mass of 1.2 kg.", "one-of-two", `${area} × ${v} × ${v} = ${num(area * v * v)}`],
            [1.2 * v * v, `That's the push on one square meter, and there are ${area} of them.`, "stopped-early", `1.2 × ${v} × ${v} = ${num(1.2 * v * v)} N`],
          ],
          [`In one second, a column of air ${v} m long arrives: ${area} × ${v} = ${num(area * v)} cubic meters.`, `Its mass is ${num(area * v)} × 1.2 = ${num(kg)} kg.`, `Each kilogram gives up ${v} kg·m/s of momentum, so in one second that's ${num(kg)} × ${v} = ${num(F)} kg·m/s.`, `Force is momentum per second, so it's ${num(F)} N.`],
          `The ${v} came in twice, once for how much air arrives and once for how fast it's moving. That's where the v² in the drag comes from. The push is like the weight of ${num(F / g, 2)} kg.`,
          () => { let sum = 0; for (let i = 0; i < 500; i++) sum += 1.2 * area * (v / 500) * v; return sum; },
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const end = r.pick([45, 50, 55, 60]), f = r.pick([0.2, 0.4, 0.5, 0.6, 0.8]), v = round(end * f, 4), a = g * (1 - f * f), who = r.pick(PEOPLE);
        return typed(
          `${who} jumps out of a plane and will end up falling at a steady ${end} m/s. You don't know the mass, and you don't know the c of the drag. How quickly is ${who} still speeding up when falling at ${num(v)} m/s?`,
          ["m/s²", `At ${end} m/s the drag is as big as the weight. What fraction of the weight is it at ${num(v)} m/s?`],
          [a, `The speed is ${num(f)} of the final one, so the drag is ${num(f)}² = ${num(f * f)} of the weight. The other ${num(1 - f * f)} still speeds ${who} up: ${num(1 - f * f)} × 9.8 = ${num(round(a))} m/s².`],
          [
            [g * (1 - f), "You let the drag grow evenly with the speed. It grows with the square, so below the final speed it's a much smaller fraction of the weight.", "forgot-the-square", `1 − ${num(f)} = ${num(1 - f)}`, `${num(1 - f)} × 9.8 = ${num(g * (1 - f))}`],
            [g * f * f, "That's what the drag takes away. The question asks for what's left.", "stopped-early", `${num(f * f)} × 9.8 = ${num(g * f * f)}`],
            [g, "That's true without air, or right after the jump. By now the air is pushing too.", "one-of-two", "9.8 m/s²"],
          ],
          [`At ${end} m/s the total force is zero, so there the drag is as big as the weight.`, `Now the speed is ${num(v)} / ${end} = ${num(f)} of that. Drag goes with the square, so it's ${num(f)}² = ${num(f * f)} of the weight.`, `That leaves ${num(1 - f * f)} of the weight.`, `The whole weight would give 9.8 m/s², so this fraction gives ${num(1 - f * f)} × 9.8 = ${num(round(a))} m/s².`],
          "We never needed the mass. The final speed alone tells you everything about the drag that you need.",
          // Another way: take a mass, find c from the final speed, and watch a hundredth of a second.
          () => { const m = 75, c = (m * g) / (end * end); return (moving({ vx: v }, (b) => [(m * g - c * b.vx * b.vx) / m, 0], (b) => b.t > 0.0099, 0.0001).vx - v) / 0.01; },
        );
      }
      if (kind === 1) {
        const k = r.pick([1.2, 1.3, 1.4, 1.5]), m = 50, M = round(m * k * k, 4), v = r.pick([4, 4.2, 4.5, 4.8, 5]), a = r.some(PEOPLE, 2);
        return typed(
          `With all the gear, ${a[0]} has a mass of ${m} kg and comes down under a parachute at a steady ${v} m/s. How fast does ${a[1]} come down under the same kind of parachute, with ${num(M)} kg?`,
          ["m/s", "At a steady speed the drag balances the whole weight. How many times as much drag is needed, and what does the speed have to do for that?"],
          [v * k, `The weight is ${num(M / m)} times as large, so v² has to be too. The speed is √${num(M / m)} = ${num(k)} times as large: ${num(v * k)} m/s.`],
          [
            [v * k * k, "You let the speed grow evenly with the weight. Drag goes with v², so a smaller change in speed is enough.", "forgot-the-square", `${v} × ${num(M / m)} = ${num(v * k * k)} m/s`],
            [v, "Everything falls alike only when gravity is the only force. Here the air matters, and it has more weight to balance.", "rule-is-law", `Everything falls alike: ${v} m/s`],
            [v / k, "You divided by the factor. The heavier one needs a harder push from the air, so more speed.", "upside-down", `${v} / ${num(k)} = ${num(v / k)} m/s`],
          ],
          ["At a steady speed the drag c v² is as big as the weight m g, and c is the same for both.", `The weight is ${num(M)} / ${m} = ${num(M / m)} times as large, so v² has to be ${num(M / m)} times as large too.`, `That makes v √${num(M / m)} = ${num(k)} times as large.`, `${v} × ${num(k)} = ${num(v * k)} m/s.`],
          "That's why heavier jumpers get larger parachutes.",
          () => settles(M * g, (m * g) / (v * v), M),
        );
      }
      const v = r.pick([25, 30, 35, 40, 45, 50]), c = r.pick([0.35, 0.4, 0.45, 0.5, 0.6]), tires = r.pick([120, 150, 180, 200, 250]), D = round(c * v * v, 8), push = D + tires;
      if (!Number.isInteger(D)) return null;
      return typed(
        `At full power the road pushes a car forward with ${num(push)} N. The tires hold it back with ${tires} N at any speed, and the air holds it back with c v², where c = ${c}. What's the car's top speed on a level road?`,
        ["m/s", "At top speed nothing is left over to make the car faster. How much of the push goes into fighting the air?"],
        [v, `At top speed the forces cancel: ${c} × v² = ${num(push)} − ${tires} = ${num(D)}. So v² = ${num(v * v)} and v = ${v} m/s.`],
        [
          [Math.sqrt(push / c), `You forgot the tires. They use up ${tires} of the ${num(push)} N, and only the rest is left for the air.`, "one-of-two", `√(${num(push)} / ${c}) = ${num(Math.sqrt(push / c))} m/s`],
          [Math.sqrt((push + tires) / c), "You added the drag of the tires to the push. But they hold the car back.", "directions-dropped", `${num(push)} + ${tires} = ${num(push + tires)}`, `√(${num(push + tires)} / ${c}) = ${num(Math.sqrt((push + tires) / c))} m/s`],
          [v * v, "That's v². You still have to take the root.", "stopped-early", `${num(D)} / ${c} = ${num(v * v)}`],
        ],
        ["At top speed the car isn't getting any faster, so the total force is zero.", `Forward: ${num(push)} N. Backward: ${tires} N from the tires, and c v² from the air.`, `So c v² = ${num(push)} − ${tires} = ${num(D)} N.`, `v² = ${num(D)} / ${c} = ${num(v * v)}, and v = ${v} m/s.`],
        `That's ${num(v * 3.6)} km/h. At twice that speed, the car would have four times as much air drag to overcome.`,
        () => { const time = 60 * 60; let s = 0; for (let t = 0; t < time; t += 0.5) s += (0.5 * (push - tires - c * s * s)) / 1200; return s; },
      );
    },
  },
  {
    id: "friction", name: "Friction: first ask whether it slides",
    spot: "Two solid things are touching, like a crate on the floor, a block on a ramp or a tire on the road, and there's a coefficient μ, or two of them.",
    teach: [
      "Friction works in two ways. As long as nothing slides, it just answers your push. Push with 5 N and it pushes back with 5 N. Push with 80 N and it pushes back with 80 N. It's like a friend holding a door shut against you, who pushes only as hard as you do, until you push harder than they can.",
      "Once things slide, friction has a fixed size no matter what you do, and it points against the sliding. Say a 20 kg suitcase presses on the floor with 196 N, and the coefficients are 0.5 at rest and 0.3 for sliding. It stays put against any push up to 98 N. Push with 120 N and it breaks loose, and then friction is only 59 N. The other 61 N speeds it up.",
      "On a ramp nobody has to push. One part of the weight pulls the thing down the ramp, and the other part presses it on. As you tilt the ramp, the first part grows and the second shrinks, and the thing slips when the first divided by the second reaches μ. The mass is in both parts, so it doesn't matter.",
    ],
    see: {
      demo: { module: "incline", params: { angle: 30, mass: 5, staticFriction: 0.7, kineticFriction: 0.4 }, sliders: ["mass", "staticFriction", "angle"] },
      guess: "The block stays put on this ramp. It's pressed on with 42.5 N, so friction could give up to 0.7 × 42.5 = 29.7 N. Is that what the friction reads? Guess, then look. Next, double the mass. Then go back to 5 kg and lower the coefficient at rest to 0.5.",
      saw: "It reads 24.5 N, exactly what the weight pulls with along the ramp, and not the 29.7 N it could give. With twice the mass it's twice as much, and the block still holds. At 0.5 the limit is too low, so the block slides, and then friction is only 17 N.",
    },
    plan: [
      "Find the force that presses the surfaces together. On level ground it's the whole weight, and on a ramp it's only part of it.",
      "Find what's trying to make it slide: a push, or the part of the weight along the ramp.",
      "Compare that with μ at rest times the pressing force. If it's no more than that, the thing stays put, and friction matches the push.",
      "If it's more, the thing slides, and friction is the smaller μ times the pressing force.",
      "For the acceleration, divide the total force by the mass.",
    ],
    say: {
      ask: "You lean on a heavy wardrobe and it doesn't move. How large is the friction, and what changes when you push harder?",
      points: ["It's as big as your push, in the other direction", "It grows as you push harder", "It has a limit, μ at rest times the pressing force", "Past that the wardrobe slides, and friction drops to a smaller, fixed value"],
      model: "As long as the wardrobe stays put, the friction is exactly as big as my push and points the other way. If it were bigger, the wardrobe would come toward me. When I push harder, friction grows too, up to its limit, which is μ at rest times the force pressing the wardrobe to the floor. Then the wardrobe breaks loose, and from there on friction is smaller and stays the same, however hard I push.",
    },
    step: "Friction at rest",
    before: { lesson: "vectors", what: "how an arrow like the weight is split into two parts at right angles" },
    make: (r, level) => {
      if (level === 1) {
        const [thing, floor, masses, rest, slide] = r.pick([["wooden crate", "a wooden floor", [10, 15, 20, 30, 40], 0.5, 0.4], ["suitcase", "a carpet", [12, 14, 16, 18, 20], 0.6, 0.5], ["steel toolbox", "a concrete floor", [8, 10, 12, 15], 0.6, 0.45], ["loaded sled", "packed snow", [30, 40, 50, 60, 70], 0.1, 0.06], ["sofa", "a tiled floor", [40, 50, 60], 0.4, 0.3], ["block of ice", "a steel counter", [5, 10, 15, 20], 0.05, 0.03]] as const);
        const m = r.pick(masses), W = m * g;
        if (r.chance(0.45)) return typed(
          `${capital(an(`${m} kg`))} ${thing} is dragged across ${floor}. The coefficient for sliding is ${slide}. How large is the friction?`,
          ["N", "First find how hard it presses down, in newtons."],
          [slide * W, `It presses down with ${m} × 9.8 = ${num(W)} N, and ${slide} of that is ${num(slide * W)} N.`],
          [
            [slide * m, "You used the kilograms. What counts is the pressing force, and that's 9.8 N for each kilogram.", "unit-slip", `${slide} × ${m} = ${num(slide * m)}`],
            [W, `That's how hard it presses down. The friction is only a fraction of that, ${slide}.`, "stopped-early", `${m} × 9.8 = ${num(W)} N`],
            [W / slide, "You divided. But a larger coefficient has to give more friction.", "upside-down", `${num(W)} / ${slide} = ${num(W / slide)} N`],
          ],
          [`On level ground the whole weight does the pressing: ${m} × 9.8 = ${num(W)} N.`, `Friction is the fraction μ of that: ${slide} × ${num(W)} = ${num(slide * W)} N, against the motion.`],
          `Lifting it would take ${num(W)} N, which is why we'd rather drag heavy things than carry them.`,
          () => overSpots(W, slide),
        );
        const most = rest * W, push = round(most * r.pick([0.4, 0.5, 0.6, 0.75, 0.85]), 2);
        return typed(
            `${capital(an(`${m} kg`))} ${thing} stands on ${floor}. The coefficient at rest is ${rest}. Someone pushes it sideways with ${num(push)} N, and it doesn't move. How large is the friction?`,
            ["N", "It stays at rest. What does that tell you about the total force?"],
            [push, `It isn't speeding up, so the forces cancel. The friction has to match the push, ${num(push)} N.`],
            [
              [most, `That's the most it could give. If it pushed back with ${num(most)} N against ${num(push)}, the ${thing} would start moving toward the person.`, "answer-is-fixed", `${m} × 9.8 = ${num(W)}`, `${rest} × ${num(W)} = ${num(most)} N`],
              [0, "Then the push would be the only sideways force, and it would get the thing moving.", "still-means-nothing", "Nothing is sliding, so there's no friction."],
              [most - push, "That's how much more it could take before it slips. It isn't a force that's acting now.", "answer-is-fixed", `${num(most)} − ${num(push)} = ${num(most - push)} N`],
            ],
            [`The ${thing} stays at rest, so the total force on it is zero.`, `Sideways there are only the push and the friction, so the friction is ${num(push)} N, the other way.`, `Check that it can give that much. Its limit is ${rest} × ${num(W)} = ${num(most)} N, so it can.`],
            "At rest, the coefficient doesn't tell you how large the friction is. It only tells you whether the friction can hold.",
            () => solve((f) => moving({}, () => [(push - f) / m, 0], (b) => b.t > 0.995, 0.01).vx, -W, 2 * W),
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 2) {
          const [h, b, L] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 48, 52], [6, 8, 10], [9, 40, 41], [28, 45, 53], [12, 35, 37]] as const), k = r.pick([2, 3, 4, 5]), thing = h / b > 0.5 ? r.pick(["an eraser", "a sneaker", "a phone in its rubber case", "a rubber stopper"]) : r.pick(["a book", "a coin", "a wooden block", "a plastic box"]);
          if (L * k > 160 || L * k < 25) return null;
          return choice(
            `You put ${thing} on a board and slowly tilt it. It starts to slide when the upper end is ${h * k} cm higher than the lower one, and ${b * k} cm away from it along the table. What is the coefficient at rest?`,
            (n) => num(n),
            [h / b, `At the slipping point μ = sin θ / cos θ, which is how far the board rises for each centimeter across: ${h * k} / ${b * k} = ${num(h / b)}.`],
            [
              [h / L, `You divided by the length of the board, ${L * k} cm. That's the sine, the fraction of the weight that pulls along the board. You still have to compare it with the fraction that presses.`, "wrong-part", `√(${h * k}² + ${b * k}²) = ${L * k}`, `${h * k} / ${L * k} = ${num(h / L)}`],
              [b / h, "The fraction is upside down. A steeper board has to mean a larger coefficient.", "upside-down", `${b * k} / ${h * k} = ${num(b / h)}`],
              [b / L, "That's the cosine, the fraction of the weight that presses. The part along the board is missing.", "wrong-part", `${b * k} / ${L * k} = ${num(b / L)}`],
            ],
            ["The part of the weight along the board is m g sin θ, and the part that presses is m g cos θ.", "At the slipping point the pull has just reached the limit: m g sin θ = μ m g cos θ.", "So μ = sin θ / cos θ. The mass cancels.", `Up divided by across is ${h * k} / ${b * k} = ${num(h / b)}.`],
            `A heavier thing made of the same material would slip at the same tilt. You can check any table of coefficients this way at home.`,
            () => { const steep = Math.atan2(h, b); let mu = 0; while (Math.sin(steep) > mu * Math.cos(steep)) mu += 0.0005; return mu; },
          );
        }
        const [thing, m, rest, slide] = r.pick([["crate", r.pick([10, 15, 20, 25, 30]), 0.5, 0.4], ["desk", r.pick([25, 30, 40]), 0.45, 0.3], ["wardrobe", r.pick([50, 60, 80]), 0.4, 0.3], ["washing machine", r.pick([60, 70]), 0.6, 0.45], ["box of books", r.pick([12, 16, 18]), 0.55, 0.4]] as const);
        const W = m * g, most = rest * W, toll = slide * W, moves = r.chance(0.55), push = 5 * Math.round((most * (moves ? r.pick([1.1, 1.2, 1.35, 1.5]) : r.pick([0.5, 0.65, 0.75, 0.92]))) / 5), a = (push - toll) / m, who = r.pick(PEOPLE);
        if (push > 480 || moves !== push > most * 1.03 || (!moves && push > most * 0.97)) return null;
        const told = `${capital(an(`${m} kg`))} ${thing} stands on a level floor. The coefficient is ${rest} at rest and ${slide} for sliding. ${who} pushes sideways with ${push} N.`;
        const first = [`It presses on the floor with ${m} × 9.8 = ${num(W)} N.`, `Does it slide at all? At rest, friction can give at most ${rest} × ${num(W)} = ${num(most)} N. The push of ${push} N is ${moves ? "more than that, so it breaks loose" : "less than that, so it stays put"}.`];
        if (moves && kind === 1) return typed(
          `${told} How quickly does it speed up?`, ["m/s²", "Does it slide? If so, subtract the sliding friction from the push, and divide what's left by the mass."],
          [a, `It breaks loose. Sliding friction is ${slide} × ${num(W)} = ${num(toll)} N, which leaves ${num(push - toll)} N: ${num(push - toll)} / ${m} = ${num(a)} m/s².`],
          [
            [push / m, "You used the push alone. While it slides, friction takes away part of it.", "one-of-two", `${push} / ${m} = ${num(push / m)}`],
            [(push - most) / m, "You subtracted the limit at rest. Once it slides, the smaller coefficient takes over.", "answer-is-fixed", `${push} − ${num(most)} = ${num(push - most)}`, `${num(push - most)} / ${m} = ${num((push - most) / m)}`],
            [push - toll, `That's the total force in newtons. You still have to divide by the ${m} kg.`, "stopped-early", `${push} − ${num(toll)} = ${num(push - toll)} N`],
          ],
          [...first, `Sliding friction: ${slide} × ${num(W)} = ${num(toll)} N.`, `Total force: ${push} − ${num(toll)} = ${num(push - toll)} N.`, `a = ${num(push - toll)} / ${m} = ${num(a)} m/s².`],
          "Now that it's moving, a smaller push would keep it going. Getting it started is the hard part.",
          () => moving({}, () => [(push - overSpots(W, slide)) / m, 0], (b) => b.t > 0.995, 0.01).vx,
        );
        return typed(
          `${told} How large is the friction?`, ["N", "First ask whether it slides. Compare the push with the most that friction can give at rest."],
          moves ? [toll, `The push beats the ${num(most)} N that friction can give at rest. So it slides, and then friction is ${slide} × ${num(W)} = ${num(toll)} N.`] : [push, `At rest, friction could give up to ${num(most)} N. That's enough to hold it, so it gives only what's needed, ${push} N.`],
          moves ? [
            [most, "That was the limit while it was at rest. Now it has broken loose, and the smaller coefficient takes over.", "answer-is-fixed", `${rest} × ${num(W)} = ${num(most)} N`],
            [push, "Friction matches the push only as long as nothing slides. If they were equal now, it couldn't speed up.", "rule-is-law", `It pushes back with ${push} N`],
            [slide * m, "You used the kilograms. Each of them presses on the floor with 9.8 N.", "unit-slip", `${slide} × ${m} = ${num(slide * m)}`],
          ] : [
            [most, `That's the most it can give. With ${num(most)} N against ${push}, the ${thing} would move toward ${who}.`, "answer-is-fixed", `${rest} × ${num(W)} = ${num(most)} N`],
            [toll, "That would be the friction if it were sliding, but it isn't.", "answer-is-fixed", `${slide} × ${num(W)} = ${num(toll)} N`],
            [0, `Without friction, the push would make the ${thing} speed up.`, "still-means-nothing", "It isn't sliding, so there's no friction."],
          ],
          [...first, moves ? `It slides, so use the smaller coefficient: ${slide} × ${num(W)} = ${num(toll)} N.` : `At rest the total force is zero, so the friction matches the push: ${push} N.`],
          moves ? `The other ${num(push - toll)} N speeds it up.` : `To get it moving, ${who} needs a bit more than ${num(round(most, 3))} N, or a friend.`,
          () => (moves ? overSpots(W, slide) : solve((f) => moving({}, () => [(push - f) / m, 0], (b) => b.t > 0.995, 0.01).vx, -W, 3 * W)),
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [h, b, L] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25], [9, 12, 15], [20, 48, 52]] as const), [thing, slope, rubs] = r.pick([["A child on a sled", "a snowy bank", [0.05, 0.08, 0.1, 0.15]], ["A crate", "a wooden chute", [0.25, 0.3, 0.35, 0.4]], ["A block of ice", "a steel chute", [0.02, 0.03, 0.05]], ["A suitcase", "a baggage slide", [0.15, 0.2, 0.25, 0.3]]] as const);
        const mu = r.pick(rubs), a = (g * (h - mu * b)) / L, pull = round((g * h) / L, 4), hold = round((mu * g * b) / L, 4);
        if (a < 0.6) return null;
        return typed(
          `${thing} slides down ${slope} that drops ${h} m for every ${b} m across, which makes ${L} m along the slope. The coefficient for sliding is ${mu}. What is the acceleration?`,
          ["m/s²", `${h}/${L} of the weight pulls along the slope, and ${b}/${L} of it presses into the slope.`],
          [a, `Each kilogram is pulled along the slope with 9.8 × ${h}/${L} = ${num(pull, 4)} N. It's pressed on with 9.8 × ${b}/${L} = ${num((g * b) / L, 4)} N, so friction takes away ${num(hold, 4)} N. That leaves about ${num(round(a))} m/s².`],
          [
            [(g * h) / L, "You left out the friction. That would be the acceleration on a perfectly smooth slope.", "one-of-two", `9.8 × ${h} / ${L} = ${num((g * h) / L)}`],
            [(g * h) / L - mu * g, "You let the whole weight do the pressing. On a slope only part of it does.", "wrong-part", `${mu} × 9.8 = ${num(mu * g)}`, `${num(pull, 4)} − ${num(mu * g, 4)} = ${num((g * h) / L - mu * g)}`],
            [(g * (b - mu * h)) / L, "The two parts got swapped. Test them on a flat slope, where nothing should pull along it.", "wrong-part", `9.8 × (${b} − ${mu} × ${h}) / ${L} = ${num((g * (b - mu * h)) / L)}`],
            [(g * (h + mu * b)) / L, "You added the friction. But it points up the slope, against the sliding.", "directions-dropped", `${num(pull, 4)} + ${num(hold, 4)} = ${num((g * (h + mu * b)) / L)}`],
          ].filter((w) => (w[0] as number) > 0) as Wrong[],
          [`Take one kilogram. Its weight is 9.8 N, straight down, and the part along the slope is 9.8 × ${h}/${L} = ${num(pull, 4)} N.`, `The part into the slope is 9.8 × ${b}/${L} = ${num((g * b) / L, 4)} N, and that's the only part that presses.`, `Friction: ${mu} × ${num((g * b) / L, 4)} = ${num(hold, 4)} N, up the slope.`, `That leaves ${num(pull, 4)} − ${num(hold, 4)} = ${num(pull - hold, 4)} N for each kilogram, so a is about ${num(round(a))} m/s².`],
          `You weren't given the mass, and you don't need it. A heavy one slides down just like a light one.`,
          // Another way: energy. Over one length L it drops h, and the ground under it takes μ g for each meter across.
          () => { const gained = g * h - overSpots(g, mu) * b; return gained / L; },
        );
      }
      if (kind === 1) {
        const [thing, m] = r.pick([["a book", r.pick([0.8, 1, 1.2, 1.5, 2])], ["a picture frame", r.pick([1.5, 2, 2.5, 3])], ["a wooden board", r.pick([3, 4, 5, 6])], ["a cork board", r.pick([1.8, 2.4, 2.8])]] as const), mu = r.pick([0.25, 0.3, 0.4, 0.5, 0.6]), W = m * g, who = r.pick(PEOPLE);
        if (W / mu > 200) return null;
        return typed(
          `${who} holds ${thing} with a mass of ${m} kg flat against a wall by pressing straight toward the wall with one hand. The coefficient at rest between it and the wall is ${mu}, and the hand itself doesn't hold up any of the weight. How hard does ${who} have to press to keep it from sliding down?`,
          ["N", "Here the hand does the pressing and the weight does the pulling. The friction has to match the weight."],
          [W / mu, `Friction has to hold up ${num(W)} N, and it's at most ${mu} times the pressing force. So that force has to be ${num(W)} / ${mu} = ${num(W / mu)} N.`],
          [
            [mu * W, "You let the weight do the pressing, as it would on a floor. Here the weight pulls along the wall, and the hand presses.", "rule-is-law", `${mu} × ${num(W)} = ${num(mu * W)} N`],
            [W, "Pressing with a force equal to its weight isn't enough, because only a fraction of it comes back as friction.", "stopped-early", `${m} × 9.8 = ${num(W)} N`],
            [m / mu, "You used the kilograms, but this needs the weight in newtons.", "unit-slip", `${m} / ${mu} = ${num(m / mu)}`],
          ],
          ["The whole weight pulls down along the wall. Only the hand presses into the wall.", `To hold it, the friction has to be ${m} × 9.8 = ${num(W)} N, upward.`, `Friction is at most ${mu} times the pressing force P, so ${mu} × P has to reach ${num(W)} N.`, `P = ${num(W)} / ${mu} = ${num(W / mu)} N.`],
          `That's a lot more than its weight. Holding something against a wall takes more force than lifting it.`,
          () => solve((P) => overSpots(P, mu) - W, 0, 20 * W),
        );
      }
      const [thing, m] = r.pick([["crate", r.pick([50, 80, 100, 200])], ["refrigerator", r.pick([60, 70, 90])], ["piano", r.pick([200, 250, 300])], ["stack of bricks", r.pick([300, 400, 500])]] as const), mu = r.pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5]), a = mu * g;
        return typed(
          `${capital(an(`${m} kg`))} ${thing} stands loose on the flat bed of a truck. The coefficient at rest is ${mu}. What's the largest acceleration the truck can have without the ${thing} sliding?`,
          ["m/s²", `What's the only thing that can speed up the ${thing}? How large can that force get?`],
          [a, `Only friction can take the ${thing} along, and it gives at most ${mu} × m g. Divide by m, and you get ${mu} × 9.8 = ${num(a)} m/s².`],
          [
            [a * m, `That's the most friction can give, in newtons. Divide by the ${m} kg to get the acceleration.`, "stopped-early", `${mu} × ${m} × 9.8 = ${num(a * m)} N`],
            [g / mu, "You divided by the coefficient. Then a slippery bed would be better than a rough one.", "upside-down", `9.8 / ${mu} = ${num(g / mu)}`],
            [g, `Only ${mu} of the pressing force shows up as friction. To get all of the 9.8 you'd need a coefficient of 1.`, "one-of-two", "The whole weight presses: 9.8 m/s²"],
          ],
          [`The ${thing} has to speed up along with the truck, and the only thing pushing it forward is the friction from the bed.`, `At rest, friction can give at most ${mu} × ${m} × 9.8 = ${num(a * m)} N.`, `So the largest acceleration is ${num(a * m)} / ${m} = ${num(a)} m/s².`, "The mass cancels. The answer is μ g, for a feather or for a piano."],
          `Here friction pushes forward, in the direction of the motion. What it works against is sliding on the bed. If the truck brakes harder than this, the ${thing} slides into the cab.`,
          () => solve((A) => A * m - overSpots(m * g, mu), 0, 30),
        );
    },
  },
  {
    id: "touching", name: "What really touches", concept: true,
    spot: "You're asked why things rub, stick, squeak or mend, or whether the size, smoothness or cleanness of a surface matters.",
    teach: [
      "Walk barefoot over a pebble beach. Your whole weight rests on a few stones, and you can feel each one. Put on a heavy backpack, and your feet sink in until more stones help carry you. Two solid things meet the same way. The tips of their roughness carry everything, and they get squashed until there's just enough of them for the load.",
      "How much is that? A 10 kg block of steel on a steel plate really touches over something like a twentieth of a square millimeter in all, less than the head of a pin. The size of its face hardly matters. But put twice the load on it, and about twice as much touches. That's why friction goes with the pressing force and not with the size of the face.",
      "At those tips, the atoms hold on to each other just as they do inside a solid. But the pull between atoms reaches only as far as the next atom. At twice the distance it's 128 times weaker. So what lies in between matters most. A film of grease, rust or water one molecule thick keeps the two surfaces apart, and if you take it away, they grab.",
    ],
    see: {
      demo: { plot: "atompull" },
      guess: "Below zero, the two atoms pull on each other. The pull is strongest, −1.00, at a distance of 1.11. How much is left at 2.22, twice as far? About half? A quarter? Guess first, then read it off.",
      saw: "Only −0.02 is left, which is almost nothing. Two atoms have to come nearly as close as neighbors in a solid before they hold on to each other, so a gap of just one more atom is enough to lose the grip.",
    },
    plan: [
      "Picture the two surfaces as mountains that meet at a few peaks.",
      "Ask how hard they're pressed together, because that sets how much really touches.",
      "Ask what lies between the peaks. It could be grease, rust, water, air or nothing at all.",
      "Remember how short the reach is. Atoms hold on to each other only when they're about as close as neighbors in a solid.",
    ],
    say: {
      ask: "If all atoms attract each other, why doesn't a broken cup hold when you press the pieces together?",
      points: ["The pull reaches only about as far as the next atom", "The broken faces meet at just a few peaks", "Dust, grease and air have settled on them", "Glue helps because it flows into the valleys and gets close enough everywhere"],
      model: "Atoms hold on to each other only when they're as close as neighbors in a solid. When I press the pieces together, they meet at a few peaks, and everywhere else there's a gap many atoms wide, where there's almost no pull at all. Dust and grease have also settled on the break, so even at the peaks few atoms meet. Glue starts out as a liquid, so it can flow into the valleys and get close to both sides before it hardens.",
    },
    step: "Mountains on a tabletop",
    before: { lesson: "atoms", what: "that everything is made of atoms that attract each other close by and push back when squeezed" },
    make: fromCases({
      1: [
        (r) => {
          const [thing, wide, small] = r.pick([["A wooden block", "its large face", "its smallest face"], ["A thick book", "its cover", "its spine"], ["A steel bar", "its broad side", "its narrow side"], ["A domino", "its flat face", "its edge"]] as const);
          return situation(
            `${thing} is pulled slowly across a table, once lying on ${wide} and once standing on ${small}. The friction is about the same. How can that be?`,
            ["The weight, not the face, sets how much really touches", "They meet only at small spots. The same weight squashes the peaks until the same amount of surface carries it, whichever face is on the bottom."],
            [["Friction doesn't depend on the surfaces at all", "It does. On ice it would be much smaller. It's only the size of the face that doesn't matter.", "rule-is-law"], [`Friction really is larger on ${wide}, but too little to notice`, "If the whole face touched, it would be several times larger. It isn't, because hardly any of the face touches.", "touch-by-eye"]],
            ["Under a microscope both surfaces look like mountains, and they meet only at some of the peaks.", "The peaks get squashed until they can carry the weight.", "The weight is the same both times, so the same amount really touches, and the friction is the same."],
            "On the small face, each spot of the table is pressed harder, but there are fewer spots.",
            "Change the weight instead of the face. If you lay a second one on top, the friction doubles right away.",
          );
        },
        situation(
          "You rub your hands together and they get warm. Where does the heat come from?",
          ["Your work leaves the atoms at the touching spots jiggling", "The atoms there catch, bend and snap free. So the work your muscles do ends up as jiggling atoms, and that's what heat is."],
          [["Your body is warm, and rubbing brings that warmth out", "It works with two cold sticks too. The heat is new, and it comes from the work your arms do.", "one-of-two"], ["Friction is a kind of heat, so where there's friction there's heat", "That only swaps one name for another. It doesn't say what's happening at the surface.", "name-for-cause"]],
          ["The skin touches at small peaks. When you move your hands, the atoms there catch on each other.", "They bend, snap free and swing back and forth. That's jiggling, and jiggling atoms are what heat is."],
          "If you press harder, more spots catch, and your hands get warm faster.",
          "Press your hands together just as hard but hold them still, and they don't heat up like that. It takes the sliding.",
        ),
        (r) => {
          const thing = r.pick(["cup", "plate", "flower pot", "tile"]);
          return situation(
            `A ${thing} breaks cleanly in two. You press the pieces together again as hard as you can. Why don't they hold?`,
            ["Only a few atoms of the two faces get close enough to hold on", "The pull between atoms reaches only about as far as the next atom, and the faces meet at just a few peaks."],
            [[`The atoms at the break lost their pull when the ${thing} broke`, "They still have it. Each half holds together as firmly as before.", "name-for-cause"], ["You would have to press as hard as the blow that broke it", "Pressing harder brings only a few more peaks together. The valleys stay open.", "touch-by-eye"]],
            ["Two atoms pull on each other strongly only when they're as close as neighbors in a solid.", "The two faces look as if they fit. But they really meet at just a few peaks, and everywhere else there are gaps many atoms wide."],
            "Glue works because it starts out as a liquid and fills the gaps.",
            "If you melt the edges, the way you can with glass in a flame, they do join, because now the atoms can flow together everywhere.",
          );
        },
        (r) => {
          const k = r.pick([2, 3, 4, 5]), thing = r.pick(["brick", "crate", "book", "box"]);
          return situation(
            `You pull a ${thing} across the floor. Then you load it until it weighs ${fold(k)} as much, and the friction is ${fold(k)} as large. What has changed at the bottom?`,
            [`About ${fold(k)} as much of the two surfaces really touches`, "The peaks get squashed until they can carry the load, and a larger load needs more touching surface."],
            [["The same surface touches, because the bottom is as large as before", "The bottom is as large as before. But only its peaks touch, and now more of them do.", "touch-by-eye"], ["The coefficient μ has grown", `The coefficient is the friction for each newton of load. Both the load and the friction are ${fold(k)} as large, so μ is the same.`, "one-of-two"]],
            ["The surfaces meet only at peaks.", `${capital(fold(k))} the load squashes them until about ${fold(k)} as much surface touches.`, "At each spot the atoms hold on as before, so the friction grows with the load."],
            "That's what F = μN says: friction is a fixed fraction of the load.",
            "Electric tests agree. The harder two metal blocks are pressed together, the better a current passes between them, as if it had more bridges to cross.",
          );
        },
      ],
      2: [
        (r) => {
          const [what, how] = r.pick([["a drinking glass and a mirror", "washed with soapy water"], ["two plates of steel", "wiped with a strong solvent until there's no trace of oil left"], ["a glass bowl and a glass shelf", "scrubbed with dish soap"], ["two copper blocks", "freshly sanded and washed with solvent"]] as const);
          return situation(
            `Someone slides ${what} over each other. Then both are ${how}. What happens to the friction?`,
            ["It gets larger, because the grease that kept them apart is gone", "Anything people have handled has a thin film of grease on it. Without the film, atoms on one side get close to atoms on the other."],
            [["It gets smaller, because clean surfaces are smoother", "They do look smoother. But before, they were sliding on the grease, not on their own surfaces.", "touch-by-eye"], ["It stays the same, because each material has a fixed coefficient", "That number belongs to the surfaces as they are, film included. Change the film, and you change the number.", "rule-is-law"]],
            ["Before, there was a film between them, at least one molecule thick.", "The pull between atoms hardly reaches past the next atom, so the film kept most of them out of reach.", "Now the film is gone. At the peaks, atom meets atom, and they hold on to each other."],
            "Clean glass even squeaks and scratches. A film one molecule thick cuts its friction to about a tenth.",
            "Breathe on the clean surface or touch it with a finger, and it slips more easily again.",
          );
        },
        (r) => {
          const [part, away] = r.pick([["a hinge on a satellite", "its coating has worn off"], ["the lid of a space probe", "the oil on its rim has dried up"], ["a metal pin of a folded antenna", "its coating was rubbed off on the way"]] as const);
          return situation(
            `In space, ${part} no longer moves. Engineers think that ${away}. Why does that matter more in space than on the ground?`,
            ["In space there's no air to give the bare metal a new skin", "On the ground, a rubbed spot gets a new skin of oxide in an instant. In space it stays clean, and clean metal bonds to clean metal."],
            [["Without air there's no friction, so the parts can't slide properly", "Drag does come from the air. But this friction comes from the places where the two metals touch.", "rule-is-law"], ["Metal gets sticky in the cold of space", "\"Sticky\" is a name for what happens, not the reason. What matters is what lies between the two metals, or what's missing there.", "name-for-cause"]],
            ["In air, every metal has a skin of oxide, grease and water, which keeps the atoms of two parts away from each other.", "If that skin gets rubbed off in space, nothing brings it back.", "Now bare atoms meet, and they hold on just as they do inside the metal. The two parts become one."],
            "It's called cold welding. It's probably what jammed the antenna of the Galileo space probe in 1991.",
            "The same parts slid well in tests on the ground, where the air kept renewing the skin.",
          );
        },
        (r) => {
          const [pair, book, mine] = r.pick([["steel on steel", 0.6, 0.2], ["copper on copper", 1, 0.4], ["glass on glass", 0.9, 0.2]] as const), who = r.pick(PEOPLE);
          return situation(
            `A table lists a friction coefficient of ${book} for ${pair}. ${who} measures ${mine} on two pieces from the workshop. What is the most likely reason?`,
            ["The skin of oxide, grease or water on these pieces is different", "The number is mostly about the skin, and that's different on every piece."],
            [[`${who} must have made a mistake, because a coefficient is a fixed number`, "It isn't a constant of nature like the G of gravity. It depends on how the two surfaces were treated.", "rule-is-law"], [`${who}'s pieces are smaller than the ones in the table`, "The size of the face hardly matters. The weight sets how much really touches.", "touch-by-eye"]],
            ["What rubs is the outermost layers of atoms on both sides.", "On things that have been handled, those layers aren't clean metal or glass. They're a skin.", "So the number tells you about the skin. A trace of oil can cut it to a third."],
            "For real brakes and bearings, engineers measure the number on the actual parts.",
            "Clean the pieces well and measure again, and the number jumps up, even though the material is the same.",
          );
        },
        (r) => {
          const [thing, days] = r.pick([["A heavy cupboard", "ten years"], ["A crate", "three weeks"], ["A stone slab on a stone floor", "a hundred years"]] as const);
          return situation(
            `${thing} has stood in the same place for ${days}. It takes a hard push to get it moving, but once it slides, a smaller push is enough. Why?`,
            ["At rest, the touching peaks have time to settle in", "They creep closer and grow together a little. When it slides, each spot touches only for a moment, so there's no time for that."],
            [["A thing at rest has a force in it that wants to stay at rest", "That only gives the fact a name. What holds it are the spots where it touches the floor.", "name-for-cause"], ["Once it moves, its own motion pushes it along", "Motion isn't a push. The floor holds it back the whole time, only less firmly than before.", "force-left-over"]],
            ["At rest, the peaks of both surfaces are pressed into each other. Over time they creep closer, and more atoms bond.", "The push has to break all these spots loose.", "While it slides, spots form and break all the time, and none of them has time to settle. So the coefficient for sliding is smaller."],
            "That's why there are two coefficients for each pair of materials.",
            "If you stop pushing for a moment, it takes the hard push again, though the floor and the weight haven't changed.",
          );
        },
        (r) => {
          const k = r.pick([2, 3]), f = k ** 7;
          return situation(
            `The pull between two atoms with no charge fades as 1/r⁷. You move them ${k === 2 ? "twice" : "three times"} as far apart. How much of the pull is left?`,
            [`One part in ${num(f)}`, `Seven factors of ${k} multiplied together make ${num(f)}.`],
            [[`One part in ${k}`, "That would be 1/r, an even fading. Here the distance comes in seven times.", "forgot-the-square", [`1 / ${k}`]], [`One part in ${k * k}`, "That's how gravity fades, 1/r². The pull between two atoms dies off much sooner.", "rule-is-law", [`1 / ${k}² = 1 / ${k * k}`]], [`One part in ${7 * k}`, `A seventh power means seven factors of ${k} multiplied together. You took ${k} × 7.`, "upside-down", [`${k} × 7 = ${7 * k}`]]],
            [`At ${fold(k)} the distance, each 1/r becomes 1/${k}.`, `There are seven of them: ${Array(7).fill(k).join(" × ")} = ${num(f)}.`, `So 1/${num(f)} of the pull is left.`],
            "That's why a gap of a few atoms might as well be a gap of a meter.",
            "Take it one factor at a time. After the first two you've lost what gravity would lose, and there are still five to go.",
          );
        },
      ],
      3: [
        situation(
          "Two glass plates are polished perfectly flat and cleaned very carefully. When one is laid on the other, they hold together without any glue and can hardly be pulled apart. How are they different from the pieces of a broken cup?",
          ["Nearly all the atoms of the faces come close enough to hold", "The pull is the same as always. What's new is how many atoms are within its reach."],
          [["Polishing gives the glass a special power to stick to other glass", "That's only a name for what you see. What matters is that polishing takes the mountains away.", "name-for-cause"], ["Smooth faces have no friction, so nothing pushes them apart", "It's the other way around. With no mountains and no dirt they get closer than ever, so they hold on better.", "touch-by-eye"]],
          ["Atoms pull on each other in every piece of matter, but only as far as the next atom or so.", "Ordinary faces meet at a few peaks, and dirt keeps the rest apart.", "Take away the peaks and the dirt, and the faces meet nearly everywhere. Then they hold almost like one piece."],
          "Makers of optical instruments join prisms this way.",
          "A single grain of dust between the plates, and they come apart again. It only keeps them a hair's width apart, but that's many thousands of atoms.",
        ),
        situation(
          "A gecko runs up a clean window and even hangs from the ceiling. Its toes are dry, and it can do this in a vacuum too. What holds it?",
          ["The pull between the atoms of its toes and of the glass", "Its toes have millions of very fine hairs, and each one splits into hundreds of tips. They bend into every hill and valley, so a huge number of atoms come within reach."],
          [["Suction, as with a rubber cup pressed on the glass", "A rubber cup is held on by the air pressing from outside, so it wouldn't work in a vacuum.", "rule-is-law"], ["A sticky glue that its toes leave on the glass", "Its toes are dry and have no glands that could make glue. And the glue would have to let go again at every step.", "name-for-cause"]],
          ["There's no glue and no suction, so it has to be the plain pull between atoms.", "That pull reaches only about as far as the next atom. A stiff foot would touch at a few peaks and fall off.", "The hairs are so fine and soft that their tips lie close against the glass almost everywhere. Many tiny pulls add up to more than its weight."],
          "To let go, it rolls its toes up, so that the tips peel off a few at a time.",
          "It slips on a very rough or dusty wall, because there the tips can't get close enough.",
        ),
        (r) => {
          const [grain, big] = r.pick([["Flour", "rice"], ["Fine dust", "sand"], ["Chalk dust", "coarse salt"]] as const);
          return situation(
            `${grain} clings to a smooth upright wall, while grains of ${big} slide off, though the pull between atoms is the same. A grain of the powder is 100 times smaller across. Why does it stay?`,
            ["Its weight is a million times smaller, but its hold isn't", "The weight goes with the volume, 100 × 100 × 100. The hold comes from the few atoms where the grain touches, and that's true for a large grain and a small one."],
            [["Small grains have atoms that hold on better", "The atoms are the same kind. What's different is how much weight hangs on the ones that touch.", "one-of-two"], ["Its weight is 100 times smaller, and that's just enough", "It's smaller in all three directions, length, width and height. That makes a million.", "forgot-the-square", ["100 times smaller, 100 times lighter"]]],
            ["Each grain touches the wall at a few small spots, and a few atoms hold on there.", "Only the weight pulls it off. A grain 100 times smaller across is 100 × 100 × 100 = 1,000,000 times lighter.", "For the powder, the hold is far more than its weight. For the large grain it's far less."],
            "This is also why chalk stays on a board and dust stays on a ceiling.",
            "Let the powder clump together into a pea, and it falls off. It's the same stuff, but now there's much more weight for each touching spot.",
          );
        },
        (r) => {
          const [thing, song] = r.pick([["A door hinge", "creaks"], ["A piece of chalk on a board", "squeals"], ["A wet finger on the rim of a wine glass", "makes it sing"], ["A bow on a violin string", "makes a tone"], ["An old train brake", "screeches"]] as const);
          return situation(
            `${thing} ${song}, because it holds and slips hundreds of times each second. Suppose friction were exactly as large while sliding as it is at rest. What would you hear?`,
            ["Hardly anything, because it would slide on evenly", "The jerks come from the drop in friction. When it breaks loose, friction gets smaller, so it shoots ahead until it catches again."],
            [["The same sound, because rubbing always makes noise", "Rubbing alone makes a soft hiss at most. For a tone, something has to start and stop again and again.", "rule-is-law"], ["A louder sound, because there would be more friction", "More friction doesn't make a tone. It comes from the difference between holding and sliding.", "one-of-two"]],
            ["It holds, and the pull on it grows until it reaches the limit at rest.", "It breaks loose. Now friction is smaller than the pull, so it jumps ahead. The pull gets weaker, it stops, and it holds again.", "If the two frictions were the same, there would be no jump. It would slide on steadily."],
            "A drop of oil stops a door from creaking, because on oil there's hardly any difference left.",
            "Violinists put rosin on the bow. It grips well at rest and slips easily when it moves, which makes the difference as large as possible.",
          );
        },
      ],
    }),
  },
  {
    id: "springs", name: "Everything solid is a spring",
    spot: "Something is stretched, squeezed or loaded a little, and you're asked for the force, the stretch or the stiffness k. Or you wonder how a table knows how hard to push.",
    teach: [
      "Lie down on a mattress. It gives way until it carries you, and then it stops. A child sinks in less, and two people sink in more. Nobody tells the mattress how heavy you are. It finds out by sinking. A wooden bench does the same thing, only maybe a hundred times less, and a concrete floor less still.",
      "Let's put numbers to it. A shelf sags 2 mm under 10 books, 4 mm under 20 books and 6 mm under 30. If you divide the force by the sag, you always get the same number. That's the stiffness k, in newtons per meter, and so F = k x. The minus in −k x only says that the spring pushes back, against the change.",
      "Why is it so even? Think of a marble at the bottom of a round bowl. Move it a little, and the slope pushes it back a little. Any smooth curve looks straight if you zoom in far enough. The force between two atoms is a curve like that, and it goes through zero where they rest. So close to that point it's a straight line, and twice the change gives twice the force. If you pull too far, the curve bends away, and the rule stops working.",
    ],
    see: {
      demo: { module: "oscillator", params: { springConstant: 20, mass: 1, damping: 0, displacement: 0.25 }, sliders: ["springConstant", "displacement"] },
      guess: "The spring has k = 20 N/m and is pulled out by 0.25 m. How large is its force at the start? Now double both the stiffness and the stretch. How large will it be then?",
      saw: "It starts with 5 N, and with both doubled it's 20 N, four times as much. Let it swing and watch the force. It's largest at the two ends, and it's zero for a moment each time the block passes through its resting place.",
    },
    plan: [
      "Change centimeters and millimeters to meters, and kilograms to newtons.",
      "Find the force on this one spring. If there are several springs, do they share the load, or does each one carry all of it?",
      "Solve F = k x for what you're asked: x = F / k, or k = F / x.",
      "Change the answer back to the unit the question asks for.",
      "Check that a stiffer spring stretches less.",
    ],
    say: {
      ask: "How can a lifeless table push up with exactly the weight of whatever you put on it?",
      points: ["The table gives way a tiny bit under the load", "Its atoms get pushed closer together, and they push back", "The more they're squeezed, the harder they push", "It sinks until the push matches the weight, and it stays there"],
      model: "The table is like a very stiff spring. When I put a book on it, it sinks a little, far less than I can see. That brings its atoms a bit closer together, and the closer they get, the harder they push back. It keeps sinking until the push matches the weight. A heavier book has to sink it a bit more. So the table doesn't have to know anything. It just gives way until the forces match.",
    },
    step: "Springs and atoms",
    before: { lesson: "newtons-laws", what: "that all the forces on a thing at rest add up to zero" },
    make: (r, level) => {
      if (level === 1) {
        const [thing, k, stretches] = r.pick([["The spring in a luggage scale", 4000, [2, 2.5, 3, 4, 5, 6]], ["A screen door spring", 150, [10, 15, 20, 25, 30, 40]], ["A thin steel spring", 300, [1, 1.2, 1.5, 2, 3]], ["A soft toy spring", 5, [10, 20, 30, 40, 50]], ["A trampoline spring", 5000, [2, 3, 4, 5, 6]], ["The spring of a hanging scale", 1200, [0.5, 1, 1.5, 2, 2.5]], ["A bungee cord", 80, [50, 75, 125, 150, 250]]] as const);
        const cm = r.pick(stretches), x = cm / 100, F = k * x;
        /** Adds up the force that comes with each hundredth of the stretch. */
        const grown = (stiff: number, far: number) => { let f = 0; for (let i = 0; i < 100; i++) f += (stiff * far) / 100; return f; };
        if (r.chance(0.5)) return typed(
          `${thing} has a stiffness of ${num(k)} N/m. How hard does it pull when it's stretched by ${num(cm)} cm?`,
          ["N", "The stiffness is in newtons per meter. How many meters is the stretch?"],
          [F, `${num(cm)} cm is ${num(x)} m, and ${num(k)} × ${num(x)} = ${num(F)} N.`],
          [
            [k * cm, `You put in ${num(cm)} as if it were meters. The stretch is ${num(x)} m.`, "unit-slip", `${num(k)} × ${num(cm)} = ${num(k * cm)} N`],
            [k / cm, "You divided. But more stretch has to give more pull.", "upside-down", `${num(k)} / ${num(cm)} = ${num(k / cm)} N`],
            [k, `That's the pull for a whole meter of stretch.`, "stopped-early", `${num(k)} N`],
          ],
          [`The stiffness is in newtons per meter, so change the stretch to meters: ${num(cm)} cm = ${num(x)} m.`, `F = k x = ${num(k)} × ${num(x)} = ${num(F)} N, back toward its resting length.`],
          `That's as much as you'd need to hold up ${num(F / g, 2)} kg.`,
          () => grown(k, x),
        );
        return typed(
          `${thing} has a stiffness of ${num(k)} N/m, and it's pulled with ${num(F)} N. How many centimeters longer does it get?`,
          ["cm", "x = F / k gives you meters. Change them to centimeters at the end."],
          [cm, `x = ${num(F)} / ${num(k)} = ${num(x)} m, which is ${num(cm)} cm.`],
          [
            [x, `That's the stretch in meters. In centimeters the number is 100 times as large.`, "unit-slip", `${num(F)} / ${num(k)} = ${num(x)}`],
            [k / F, "The fraction is upside down. A stiffer spring has to stretch less.", "upside-down", `${num(k)} / ${num(F)} = ${num(k / F)}`],
            [cm / 2, "You let the two ends share the pull. But each end gets all of it, one from you and the other from whatever is holding the spring.", "rule-is-law", `${num(F)} / 2 = ${num(F / 2)} N`, `${num(F / 2)} / ${num(k)} = ${num(x / 2)} m, so ${num(cm / 2)} cm`],
          ],
          [`It gets longer until it pulls back just as hard: k x = ${num(F)} N.`, `x = ${num(F)} / ${num(k)} = ${num(x)} m.`, `In centimeters that's ${num(cm)}.`],
          "Check it the other way: the stiffness times this stretch, in meters, gives you the force again.",
          () => 100 * solve((far) => grown(k, far) - F, 0, 10),
        );
      }
      if (level === 2) {
        if (r.chance(0.4)) {
          const m1 = r.pick([2, 3, 4, 5, 6, 8]), each = r.pick([0.4, 0.5, 0.6, 0.8, 1.2, 1.5]), more = r.not(2, 12, [m1]), sag1 = m1 * each, all = (m1 + more) * each, [thing, load] = r.pick([["A bookshelf", "books"], ["A wooden plank between two chairs", "flower pots"], ["A folding table", "dishes"]] as const);
          return typed(
            `${thing} sags ${num(sag1)} mm when you put ${m1} kg of ${load} on it. Now you add another ${more} kg. How far does it sag in all?`,
            ["mm", "For small changes, the sag is proportional to the whole load."],
            [all, `Each kilogram adds ${num(sag1)} / ${m1} = ${num(each)} mm. The whole load is ${m1 + more} kg, so it sags ${m1 + more} × ${num(each)} = ${num(all)} mm.`],
            [
              [more * each, `That's only what the new ${more} kg adds. The first ${m1} kg is still there.`, "one-of-two", `${more} × ${num(each)} = ${num(more * each)} mm`],
              [sag1 + more, "You added kilograms to millimeters. First find how many millimeters each kilogram adds.", "unit-slip", `${num(sag1)} + ${more} = ${num(sag1 + more)}`],
              [(sag1 * (m1 + more) ** 2) / m1 ** 2, "You used the square of the load. But for small changes the force is a straight line, so the sag grows evenly.", "rule-is-law", `(${m1 + more} / ${m1})² × ${num(sag1)} = ${num((sag1 * (m1 + more) ** 2) / m1 ** 2)}`],
            ],
            [`It acts like a spring, so the sag is proportional to the load.`, `Each kilogram adds ${num(sag1)} / ${m1} = ${num(each)} mm.`, `The whole load is ${m1} + ${more} = ${m1 + more} kg.`, `${m1 + more} × ${num(each)} = ${num(all)} mm.`],
            "This works as long as the sag stays small. If you load it far too much, something breaks.",
            () => { let sag = 0; for (let i = 0; i < 10 * (m1 + more); i++) sag += each / 10; return sag; },
          );
        }
        const [thing, k, loads, unit, by] = r.pick([["A tabletop", 200000, [["a laptop", 2], ["a big dictionary", 3], ["a full pot", 5], ["a sewing machine", 8], ["a small aquarium", 20]], "mm", 1000], ["A hanging scale", 2000, [["a bag of apples", 2], ["a melon", 4], ["a fish", 3], ["a sack of potatoes", 5]], "cm", 100], ["A strong rubber band", 60, [["a bunch of keys", 0.2], ["a full mug", 0.5], ["a book", 0.4], ["a bottle of milk", 1]], "cm", 100], ["A steel shelf", 50000, [["a printer", 8], ["a crate of bottles", 15], ["a toolbox", 12], ["a box of paper", 25]], "mm", 1000]] as const);
        const [load, m] = r.pick(loads as readonly (readonly [string, number])[]), W = m * g, x = W / k, stands = thing.includes("top") || thing.includes("shelf");
        return typed(
          `${thing} acts like a spring with k = ${num(k)} N/m. ${capital(load)} with a mass of ${num(m)} kg ${stands ? "is put on it" : "hangs on it"}. How many ${unit === "mm" ? "millimeters" : "centimeters"} ${stands ? "does it sink" : "longer does it get"}?`,
          [unit, "It gives way until its push or pull matches the weight in newtons."],
          [x * by, `The weight is ${num(m)} × 9.8 = ${num(W)} N. So x = ${num(W)} / ${num(k)} = ${num(x)} m, or ${num(x * by)} ${unit}.`],
          [
            [(m / k) * by, "You used the kilograms. The spring has to match the weight in newtons, 9.8 for each kilogram.", "unit-slip", `${num(m)} / ${num(k)} = ${num(m / k)} m, so ${num((m / k) * by)} ${unit}`],
            [x, `That's in meters. The question asks for ${unit}.`, "unit-slip", `${num(W)} / ${num(k)} = ${num(x)}`],
            [k / W, "The fraction is upside down. A stiffer thing has to give way less.", "upside-down", `${num(k)} / ${num(W)} = ${num(k / W)}`],
          ],
          [`It gives way until it carries the whole weight, ${num(m)} × 9.8 = ${num(W)} N.`, `k x = ${num(W)}, so x = ${num(W)} / ${num(k)} = ${num(x)} m.`, `That's ${num(x * by)} ${unit}.`],
          k > 100000 ? `${x < 3e-4 ? "That's far too little to see." : "You could hardly see that."} A sheet of paper is about 0.1 mm thick.` : "Twice the load would move it twice as far.",
          // Another way: let it down in small steps until the push matches.
          () => { let deep = 0; const step = x / 3000; while (k * deep < W) deep += step; return deep * by; },
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [thing, n, k, story, m] = r.pick([["The body of a car", 4, r.pick([20000, 25000, 30000]), "four people get in, with a total mass of", r.pick([260, 280, 300, 320])], ["The body of a van", 4, r.pick([30000, 40000]), "a load is put in, spread evenly over the four wheels, with a mass of", r.pick([400, 500, 600, 800])], ["A garden swing seat", 2, r.pick([2000, 2500, 3000]), "a child sits down, with a mass of", r.pick([25, 30, 35, 40])], ["A small trampoline", 30, r.pick([400, 500, 600]), "someone stands still in the middle, with a mass of", r.pick([50, 60, 70, 80])]] as const);
        const W = m * g, x = W / (n * k);
        return typed(
          `${thing} ${thing.includes("swing") ? "hangs from" : "rests on"} ${n} equal springs side by side, each with k = ${num(k)} N/m in the direction it moves. Now ${story} ${m} kg. How many centimeters does it sink?`,
          ["cm", `The ${n} springs share the load. How much does each one carry?`],
          [x * 100, `Each spring carries ${num(W)} / ${n} = ${num(W / n, 4)} N, so each one gives way by ${num(W / n, 4)} / ${num(k)} = ${num(x)} m, or ${num(x * 100)} cm.`],
          [
            [x * 100 * n, `You let one spring carry it all. There are ${n} of them, and they share the load.`, "one-of-two", `${num(W)} / ${num(k)} = ${num(x * n)} m, so ${num(x * n * 100)} cm`],
            [(x * 100) / g, "You used the kilograms as if they were newtons.", "unit-slip", `${m} / (${n} × ${num(k)}) = ${num(x / g)} m, so ${num((x * 100) / g)} cm`],
            [(x * 100) / n, `You divided by ${n} twice. The springs share the load only once, and they all sink by the same amount.`, "rule-is-law", `${num(x * 100)} / ${n} = ${num((x * 100) / n)} cm`],
          ],
          [`The added weight is ${m} × 9.8 = ${num(W)} N.`, `The springs are side by side, so they all give way by the same amount and their pushes add up. Each one carries ${num(W)} / ${n} = ${num(W / n, 4)} N.`, `One spring gives way by ${num(W / n, 4)} / ${num(k)} = ${num(x)} m.`, `That's ${num(x * 100)} cm, and it's how far the whole thing sinks.`],
          `Together they're as stiff as one spring with ${n} × ${num(k)} = ${num(n * k)} N/m. More springs side by side make it stiffer.`,
          () => { let deep = 0; const step = x / 3000; const push = () => { let all = 0; for (let i = 0; i < n; i++) all += k * deep; return all; }; while (push() < W) deep += step; return deep * 100; },
        );
      }
      if (kind === 1) {
        const k1 = r.pick([100, 200, 300, 400]), k2 = r.pick([150, 250, 500, 600]), F = r.pick([6, 9, 12, 15, 18, 24, 30]), x1 = F / k1, x2 = F / k2, x = (x1 + x2) * 100, [hook, load] = r.pick([["the ceiling", "A weight"], ["a beam", "A lamp"], ["a hook", "A flower basket"]] as const);
        return typed(
          `Two springs hang one below the other from ${hook}, with ${k1} N/m and ${k2} N/m. ${load} of ${F} N hangs from the lower one. How many centimeters longer do the two get in all? The springs themselves weigh almost nothing.`,
          ["cm", "What does the lower spring have to hold up? And what does the upper one?"],
          [x, `Each spring pulls with the full ${F} N. That makes ${num(x1 * 100)} cm and ${num(x2 * 100)} cm, or ${num(x)} cm together.`],
          [
            [(F / (k1 + k2)) * 100, "You added the two stiffnesses. That works for springs side by side, which share the load. Here each one carries all of it.", "rule-is-law", `${F} / (${k1} + ${k2}) = ${num(F / (k1 + k2))} m, so ${num((F / (k1 + k2)) * 100)} cm`],
            [x / 2, "You gave each spring half the load. But the lower one holds the whole weight, and the upper one holds the lower one with the weight on it.", "rule-is-law", `${F} / 2 = ${num(F / 2)} N for each`, `${num(F / 2)} / ${k1} + ${num(F / 2)} / ${k2} = ${num(x / 200)} m, so ${num(x / 2)} cm`],
            [x1 * 100, "That's only the upper spring. The lower one gets longer too.", "one-of-two", `${F} / ${k1} = ${num(x1)} m, so ${num(x1 * 100)} cm`],
            [x2 * 100, "That's only the lower spring. The upper one gets longer too.", "one-of-two", `${F} / ${k2} = ${num(x2)} m, so ${num(x2 * 100)} cm`],
          ],
          [`The lower spring holds the weight, so it pulls with ${F} N. It pulls down on the upper one with the same ${F} N.`, `Upper: ${F} / ${k1} = ${num(x1)} m. Lower: ${F} / ${k2} = ${num(x2)} m.`, `Both add to the length: ${num(x1)} + ${num(x2)} = ${num(x1 + x2)} m, or ${num(x)} cm.`],
          "Springs in a row are softer than one alone. That's why a long rubber band is easier to stretch than a short piece of it.",
          () => { let a = 0, b = 0; for (let i = 0; i < 20000; i++) { a += 0.1 * (F - k1 * a) / k1; b += 0.1 * (k1 * a - k2 * b) / k2; } return (a + b) * 100; },
        );
      }
      const m = r.pick([0.5, 1, 1.5, 2, 3]), k = r.pick([100, 150, 200, 250, 400]), a = r.pick([1, 1.2, 1.5, 2, 2.5]), up = r.chance(0.6), pull = m * (g + (up ? a : -a)), x = (pull / k) * 100, thing = r.pick(["A fish", "A bag of apples", "A bunch of bananas", "A stone"]);
      return typed(
        `${thing} with a mass of ${num(m)} kg hangs on a spring with k = ${k} N/m in an elevator. The elevator starts ${up ? "upward" : "downward"}, gaining speed at ${num(a)} m/s². How many centimeters is the spring stretched, once it has stopped bobbing?`,
        ["cm", "The spring pulls up and the weight pulls down. Which way does the total have to point?"],
        [x, `The spring has to pull with ${num(m)} × (9.8 ${up ? "+" : "−"} ${num(a)}) = ${num(pull)} N. So it's stretched by ${num(pull)} / ${k} = ${num(x / 100)} m, or ${num(x)} cm.`],
        [
          [((m * g) / k) * 100, "That's the stretch at rest. But now the speed is changing too, and that changes how hard the spring has to pull.", "one-of-two", `${num(m)} × 9.8 / ${k} = ${num((m * g) / k)} m, so ${num(((m * g) / k) * 100)} cm`],
          [((m * (g - (up ? a : -a))) / k) * 100, `The ${num(a)} went in with the wrong sign. The total has to point ${up ? "up, so the spring pulls harder" : "down, so the spring pulls less"} than the weight.`, "directions-dropped", `${num(m)} × (9.8 ${up ? "−" : "+"} ${num(a)}) / ${k} = ${num((m * (g - (up ? a : -a))) / k)} m, so ${num(((m * (g - (up ? a : -a))) / k) * 100)} cm`],
          [((m * a) / k) * 100, "That's only the total force divided by k. The spring also has to hold up the weight.", "one-of-two", `${num(m)} × ${num(a)} / ${k} = ${num((m * a) / k)} m, so ${num(((m * a) / k) * 100)} cm`],
        ],
        [`Two forces act: the weight, ${num(m)} × 9.8 = ${num(m * g)} N down, and the spring, k x up.`, `The total has to be m a, ${num(m * a)} N ${up ? "up" : "down"}. So the spring pulls with ${num(m * g)} ${up ? "+" : "−"} ${num(m * a)} = ${num(pull)} N.`, `x = ${num(pull)} / ${k} = ${num(x / 100)} m, or ${num(x)} cm.`],
        `A scale marked in kilograms would show ${num(pull / g)} kg instead of ${num(m)}.`,
        // Another way: let the stretch settle with some rubbing inside the moving elevator.
        () => { const w = Math.sqrt(k / m); const b = moving({}, (q) => [0, g + (up ? a : -a) - (k * q.y) / m - 1.4 * w * q.vy], (q) => q.t > 14 / w, 0.02 / w); return b.y * 100; },
      );
    },
  },
  {
    id: "field", name: "The field: so much force for each coulomb",
    spot: "There's an electric field E in newtons per coulomb, or there are charges that make one. You're asked for the force on a charge, for the field, or for the sum of several fields.",
    teach: [
      "At the market a tag says that potatoes are 3 dollars a kilo. The tag is there before you come, and it doesn't know how much you'll take. If you take 2 kilos, you pay 6 dollars. A field is a tag like that at every point in space. It says how many newtons there are for each coulomb, and in which direction. To get the force, multiply by the charge you bring: F = q E.",
      "You've been doing this with gravity all along. Near the ground the tag says 9.8 newtons for each kilogram, pointing down. You don't need to know the mass of the Earth to work out the weight of a bag.",
      "Who writes the tags? The other charges do. A charge q₁ makes the field E = k q₁ / r² around itself. The r is squared, so at twice the distance only a quarter is left. For a millionth of a coulomb, k q₁ is 9,000, so 3 m away the tag says 9,000 / 9 = 1,000 N/C.",
      "If there are several charges, each one makes its own arrow, as if it were alone. Lay the arrows tip to tail, and the sum is the field. It points the way a plus charge would be pushed. A minus charge gets pushed the opposite way.",
    ],
    see: {
      demo: { plot: "shapes" },
      guess: "Look only at the curve called Point. It shows the field of a single charge, set to 1 at distance 1. What will it be at distance 2? And how far do you have to go until only 1 part in 25 is left?",
      saw: "At 2 it's 0.250, a quarter and not a half. At 5 it's 0.040, which is 1 part in 25. Going twice as far leaves a quarter wherever you start. From 4 to 8, for example, it drops from about 0.06 to about 0.016.",
    },
    plan: [
      "Which question is it? Either you want what the others do to this place (E), or what the place does to your charge (F = q E).",
      "The field of one charge is k q / r², away from a plus and toward a minus.",
      "If there are several charges, find each arrow by itself, then add them as arrows.",
      "Multiply by the charge you put there. A minus charge turns the arrow around.",
      "Check the unit: N/C is a field, and N is a force.",
    ],
    say: {
      ask: "Why do we talk about a field at all? We could just work out the force between two charges.",
      points: ["The field belongs to the place, not to the charge you bring", "Once you know it, one multiplication gives you the force on any charge there", "You don't need to know what made it", "When a charge far away moves, the field in between carries the news, and that takes time"],
      model: "The field says what a place does to any charge, even before there's a charge there. Once I know it, I multiply by whatever charge I bring, and I have the force. I don't need to know which charges made the field, or where they are. And it's more than a handy step in the calculation. If I wiggle a charge here, one far away feels it only later. In the meantime, the change is traveling through the field.",
    },
    step: "From the force to the field",
    before: { lesson: "gravity", what: "that a pull gets weaker with the square of the distance" },
    make: (r, level) => {
      const micro = "millionths of a newton";
      /** The field of a charge in millionths of a coulomb, and the slope of k q / r as a check on it. */
      const field = (q: number, far: number) => (9000 * q) / far ** 2, check = (q: number, far: number) => (9000 * q) / (far - 1e-5) / 2e-5 - (9000 * q) / (far + 1e-5) / 2e-5;
      if (level === 1) {
        // More than this would not stay on them: beyond 3 million N/C the air begins to spark.
        const [carrier, holds] = r.pick([["A rubbed balloon", [0.1, 0.15, 0.2, 0.3, 0.4, 0.5, 0.8]], ["A comb pulled through dry hair", [0.01, 0.02, 0.03, 0.05]], ["A sheet of plastic foil", [0.05, 0.1, 0.15, 0.2]], ["A charged ping-pong ball", [0.02, 0.04, 0.05, 0.08]], ["A charged metal ball", [0.1, 0.2, 0.3, 0.4, 0.5]]] as const);
        const q = r.pick(holds), E = r.pick([50, 80, 150, 200, 300, 400, 600]), F = q * E;
        if (r.chance(0.5)) return typed(
          `${carrier} carries ${micros(q)}. It's at a place where the electric field is ${E} N/C. How large is the force on it, in ${micro}?`,
          [micro, "The field is the force on each coulomb. Multiply it by the charge."],
          [F, `F = q E = ${q} × ${E} = ${num(F)}, in ${micro}.`],
          [
            [E, "That's the field, the force on one whole coulomb. This charge is much smaller.", "field-is-force", `The field is ${E}, so the force is ${E}.`],
            [E / q, "You divided. But a larger charge has to feel a larger force.", "upside-down", `${E} / ${q} = ${num(E / q)}`],
          ],
          [`The field here is ${E} newtons for each coulomb.`, `The charge is ${micros(q)}, so the force is ${q} × ${E} = ${num(F)} ${micro}.`],
          `That's about the weight of ${many(round(F / 9.8, 2), "milligram")}.`,
          () => { let sum = 0; for (let i = 0; i < 100; i++) sum += (q / 100) * E; return sum; },
        );
        const far = r.pick([0.5, 2, 3, 4, 5, 6, 10]), e = field(q, far);
        return typed(
          `${carrier} holds ${micros(q)}. How strong is its electric field ${num(far)} m away? For a millionth of a coulomb, k q is 9,000 in these units.`,
          ["N/C", "E = k q / r². What is k q here, and what is r²?"],
          [e, `k q = 9,000 × ${q} = ${num(9000 * q)}, and r² = ${num(far * far)}. So E = ${num(9000 * q)} / ${num(far * far)} = ${num(e)} N/C.`],
          [
            [(9000 * q) / far, "You divided by the distance. It has to be squared.", "forgot-the-square", `${num(9000 * q)} / ${num(far)} = ${num((9000 * q) / far)}`],
            [9000 * q, "That's the field 1 m away. You still have to bring in the distance.", "one-of-two", `9,000 × ${q} = ${num(9000 * q)}`],
            [9000 * q * far * far, "You multiplied by r². But farther away, the field has to be weaker.", "upside-down", `${num(9000 * q)} × ${num(far * far)} = ${num(9000 * q * far * far)}`],
          ],
          [`For this charge, k q is 9,000 × ${q} = ${num(9000 * q)}.`, `r² = ${num(far)}² = ${num(far * far)}.`, `E = ${num(9000 * q)} / ${num(far * far)} = ${num(e)} N/C.`],
          "In dry air, sparks don't fly until about 3 million N/C, so this is far too weak for that.",
          () => check(q, far),
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2), q = r.pick([0.2, 0.5, 1.5, 2, 3, 4, 5]);
        if (kind === 0) {
          const [a, b, c] = r.pick(TRIPLES), k = r.pick([5, 10, 20, 30]), x = a * k, y = b * k, E = c * k, F = q * E, [e, n] = r.pick([["east", "north"], ["east", "south"], ["west", "north"], ["right", "up"]] as const);
          return typed(
            `At one place, a first charge makes a field of ${x} N/C ${e === "right" ? "to the right" : `to the ${e}`}, and a second one makes ${y} N/C ${n === "up" ? "straight up" : `to the ${n}`}. You put ${micros(q)} there. How large is the force on it, in ${micro}?`,
            [micro, "The two fields are arrows at a right angle. Add them first, then multiply by the charge."],
            [F, `The fields add up to √(${x}² + ${y}²) = ${E} N/C, so the force is ${q} × ${E} = ${num(F)} ${micro}.`],
            [
              [q * (x + y), "You added the fields like plain numbers, but they're at a right angle.", "directions-dropped", `${x} + ${y} = ${x + y}`, `${q} × ${x + y} = ${num(q * (x + y))}`],
              [E, `${E} N/C is the field. To get the force on your charge, multiply that by ${q}.`, "field-is-force", `√(${x}² + ${y}²) = ${E}`],
              [q * Math.max(x, y), "You used only the stronger field. The other one pushes too.", "one-of-two", `${q} × ${Math.max(x, y)} = ${num(q * Math.max(x, y))}`],
            ],
            ["Each charge makes its field as if it were alone, and the fields add as arrows.", `At a right angle: √(${x}² + ${y}²) = √${num(x * x + y * y)} = ${E} N/C.`, `F = q E = ${q} × ${E} = ${num(F)} ${micro}.`],
            "You can also find the two forces first and add those. You get the same answer.",
            () => Math.hypot(q * x, q * y),
          );
        }
        if (kind === 1) {
          const near = r.pick([0.5, 1, 2, 3]), k = r.pick([2, 3, 4, 0.5]), base = r.pick([180, 360, 720, 900, 1440]), E = base / (k * k), F = q * E;
          return typed(
            `The electric field ${num(near)} m from the center of a charged metal ball is ${num(base)} N/C. You put ${micros(q)} at a place ${num(near * k)} m from its center. How large is the force on this charge, in ${micro}?`,
            [micro, "By what factor has the distance changed? The field goes as 1/r². Then multiply by the charge."],
            [F, `The distance is ${num(k)} times as large, so the field is ${num(base)} / ${num(k * k)} = ${num(E)} N/C, and ${q} × ${num(E)} = ${num(F)}.`],
            [
              [(q * base) / k, "You let the field change evenly with the distance. But it goes with the square.", "forgot-the-square", `${num(base)} / ${num(k)} = ${num(base / k)}`, `${q} × ${num(base / k)} = ${num((q * base) / k)}`],
              [E, "That's the field at the new place. You still have to multiply by the charge you put there.", "field-is-force", `${num(base)} / ${num(k * k)} = ${num(E)}`],
              [q * base * k * k, `You multiplied by the factor instead of dividing. ${k > 1 ? "Farther away the field is weaker." : "Closer to the ball the field is stronger."}`, "upside-down", `${num(base)} × ${num(k * k)} = ${num(base * k * k)}`, `${q} × ${num(base * k * k)} = ${num(q * base * k * k)}`],
              [q * base, "That would be the force at the old place.", "one-of-two", `${q} × ${num(base)} = ${num(q * base)}`],
            ],
            [`The distance changes by a factor of ${num(near * k)} / ${num(near)} = ${num(k)}.`, `The field goes as 1/r², so divide it by ${num(k)}² = ${num(k * k)}: ${num(base)} / ${num(k * k)} = ${num(E)} N/C.`, `F = q E = ${q} × ${num(E)} = ${num(F)} ${micro}.`],
            "We never needed the charge on the ball. Knowing the field at one place was enough.",
            () => q * check((base * near * near) / 9000, near * k),
          );
        }
        const a = r.pick([200, 300, 400, 500, 600, 700]), b = r.pick([100, 150, 250, 350, 450]), net = a - b, minus = r.chance(0.65), F = (minus ? -q : q) * net;
        if (Math.abs(net) < 50) return null;
        return choice(
          `At one place, the field of a first charge is ${a} N/C to the right, and the field of a second one is ${b} N/C to the left. You put a charge of ${minus ? "minus " : ""}${micros(q)} there. What is the force on it, in ${micro}? Count right as plus.`,
          (n) => `${num(n)}, so to the ${n > 0 ? "right" : "left"}`,
          [F, `The fields add up to ${a} − ${b} = ${num(net)} N/C. Multiply by ${minus ? `−${q}` : q}, and you get ${num(F)}.`],
          [
            [-F, minus ? "You left out the minus sign of the charge. A minus charge is pushed against the arrow of the field." : "The sign got turned around. A plus charge is pushed the way the field points.", "directions-dropped", `${q} × ${num(Math.abs(net))} = ${num(q * Math.abs(net))}`],
            [(minus ? -q : q) * (a + b), "You added the two fields. But they point in opposite directions, so they work against each other.", "directions-dropped", `${a} + ${b} = ${a + b}`, `${minus ? "−" : ""}${q} × ${a + b} = ${num((minus ? -q : q) * (a + b))}`],
            [net, "That's the field at this place, in N/C. The force is the charge times the field.", "field-is-force", `${a} − ${b} = ${num(net)}`],
          ],
          [`With right as plus, the fields are +${a} and −${b} N/C.`, `Together that's ${num(net)} N/C, so the field points to the ${net > 0 ? "right" : "left"}.`, minus ? `The charge is minus, so F = −${q} × ${net < 0 ? `(${num(net)})` : net} = ${num(F)} ${micro}. It's pushed against the field, to the ${F > 0 ? "right" : "left"}.` : `F = ${q} × ${net < 0 ? `(${num(net)})` : net} = ${num(F)} ${micro}, to the ${F > 0 ? "right" : "left"}.`],
          minus ? "The arrow of the field is drawn for a plus charge, so a minus charge always gets pushed the other way." : "The stronger field wins, but the weaker one takes something away from it.",
          () => { let sum = 0; for (const e of [a, -b]) for (let i = 0; i < 10; i++) sum += ((minus ? -q : q) / 10) * e; return sum; },
        );
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const k = r.pick([2, 3, 4]), q = r.pick([0.01, 0.02, 0.03, 0.05, 0.1, 0.2]), D = (k + 1) * r.pick([5, 8, 10, 15, 20, 25, 30]), small = D / (k + 1), sign = r.pick(["plus", "minus"]);
        return typed(
          `Two ${sign} charges are ${D} cm apart, one of ${q} and one of ${num(q * k * k)} millionths of a coulomb. Somewhere between them, their fields cancel. How far is that place from the smaller charge?`,
          ["cm", "The two fields have to be equally strong. One charge is much larger, so you have to be farther from it. By what factor?"],
          [small, `The larger charge is ${k * k} times as strong. At ${k} times the distance its field is ${k}² = ${k * k} times weaker, so there the two cancel. Divide ${D} cm in the ratio 1 to ${k}: ${num(small)} cm.`],
          [
            [D / (k * k + 1), "You split the distance in the same ratio as the charges. But the field goes with the square of the distance, so a smaller ratio is enough.", "forgot-the-square", `${D} / (1 + ${k * k}) = ${num(D / (k * k + 1))}`],
            [D / 2, "In the middle you're equally far from both, but one of them is much stronger there.", "one-of-two", `${D} / 2 = ${num(D / 2)}`],
            [D - small, "That's the distance from the larger charge.", "stopped-early", `${D} − ${num(small)} = ${num(D - small)}`],
          ],
          ["Between two charges of the same sign, the two fields point in opposite directions. They cancel where they're equally strong.", `Call the distances a and b. Then ${q} / a² = ${num(q * k * k)} / b².`, `So b² / a² = ${k * k}, and b = ${k} a.`, `Together a + ${k} a = ${D} cm, so a = ${D} / ${k + 1} = ${num(small)} cm.`],
          "It's closer to the smaller charge, as it has to be. And it's the same place for any charge you put there, even a minus one.",
          () => solve((far) => check(q, far / 100) - check(q * k * k, (D - far) / 100), 0.02 * D, 0.98 * D),
        );
      }
      if (kind === 1) {
        const n = r.pick([2, 3, 4, 5, 6, 8]), mg = r.pick([1, 1.5, 2, 2.5, 3, 4, 5]), m = mg * 1e-15, e = 1.6e-19, E = (m * g) / (n * e);
        return typed(
          `A tiny drop of oil has a mass of ${num(m)} kg and carries ${n} extra electrons, each with a charge of 1.6 × 10⁻¹⁹ C. How strong does an electric field have to be to hold the drop up against its weight?`,
          ["N/C", "The force q E has to be as big as the weight m g. What is the total charge?"],
          [E, `The weight is ${num(m)} × 9.8 = ${num(m * g)} N, and the charge is ${n} × 1.6 × 10⁻¹⁹ = ${num(n * e)} C. Divide them and you get ${num(E)} N/C.`],
          [
            [(m * g) / e, `You used one electron. There are ${n} of them, and the field pushes on each one.`, "one-of-two", `${num(m * g)} / (1.6 × 10⁻¹⁹) = ${num((m * g) / e)}`],
            [m / (n * e), "You used the mass, but this needs the weight in newtons.", "unit-slip", `${num(m)} / (${num(n * e)}) = ${num(m / (n * e))}`],
            [E * n * n, `You multiplied by the number of electrons. But with more charge, a weaker field is enough.`, "upside-down", `${num((m * g) / e, 4)} × ${n} = ${num(E * n * n)}`],
          ],
          ["For the drop to float, the total force has to be zero, so the push of the field has to match the weight.", `Weight: ${num(m)} × 9.8 = ${num(m * g)} N.`, `Charge: ${n} × 1.6 × 10⁻¹⁹ = ${num(n * e)} C.`, `Since q E = m g, we get E = ${num(m * g)} / (${num(n * e)}) = ${num(E)} N/C.`],
          "Electrons are negative, so the field has to point down for the push to point up. Robert Millikan started using drops like this in 1909 to measure the charge of a single electron.",
          () => solve((f) => moving({}, () => [0, (n * e * f) / m - g], (b) => b.t > 0.995, 0.01).vy, 0, 1e6),
        );
      }
      const q1 = r.pick([0.5, 1, 2, 4]), q2 = r.pick([0.5, 1, 2, 3, 4]), r1 = r.pick([1, 2, 3]), r2 = r.pick([1, 2, 3, 4]), second = r.pick(["plus", "minus"] as const), E1 = field(q1, r1), E2 = field(q2, r2), s = second === "plus" ? -1 : 1, E = E1 + s * E2;
      if (Math.abs(E) < 0.15 * E1) return null;
      return choice(
        `A plus charge of ${micros(q1)} is ${r1} m to your left, and a ${second} charge of ${micros(q2)} is ${r2} m to your right. What is the field where you are? Count right as plus. For a millionth of a coulomb, k q is 9,000.`,
        (n) => `${num(n)} N/C, to the ${n > 0 ? "right" : "left"}`,
        [E, `The first charge makes ${num(E1)} N/C away from itself, to the right. The second makes ${num(E2)} N/C ${second === "plus" ? "away from itself, to the left" : "toward itself, also to the right"}. Together that's ${num(E)} N/C.`],
        [
          [E1 - s * E2, second === "plus" ? "You added the two. But each one pushes away from itself, and they're on opposite sides of you." : "You subtracted one from the other. But a minus charge pulls toward itself, so here both arrows point to the right.", "directions-dropped", `${num(E1)} ${s > 0 ? "−" : "+"} ${num(E2)} = ${num(E1 - s * E2)}`],
          [(9000 * q1) / r1 + (s * 9000 * q2) / r2, "You divided by the distances. They have to be squared.", "forgot-the-square", `9,000 × ${q1} / ${r1} = ${num((9000 * q1) / r1)}`, `9,000 × ${q2} / ${r2} = ${num((9000 * q2) / r2)}`],
          [E1, "That's only the first charge. The second one makes a field here too.", "one-of-two", `9,000 × ${q1} / ${r1 * r1} = ${num(E1)}`],
        ],
        [`First charge: 9,000 × ${q1} / ${r1}² = ${num(E1)} N/C. It's plus, so its field points away from it, to the right.`, `Second charge: 9,000 × ${q2} / ${r2}² = ${num(E2)} N/C.`, second === "plus" ? "It's plus too, and it's on your right. Away from it is to the left, so this one counts as minus." : "It's minus, so its field points toward it, to the right. This one counts as plus.", `Together: ${num(E1)} ${s > 0 ? "+" : "−"} ${num(E2)} = ${num(E)} N/C.`],
        "To check the signs, imagine a plus charge where you are, and ask which way each of the two would push it.",
        () => check(q1, r1) + s * check(q2, r2),
      );
    },
  },
  {
    id: "beam", name: "A charge flying across a field",
    spot: "An electron or some other charge flies between two plates or through a magnetic field. You're asked how far it gets pushed sideways, how fast it is, or what happens when something changes.",
    teach: [
      "Roll a ball across a long table while a fan blows across its path from the side. The ball keeps its speed along the table, because nothing pushes it that way. Meanwhile the wind pushes it sideways, faster and faster, for as long as it's in the wind. Once it's out, it rolls on in a straight line, but now at a slant.",
      "So there are two separate motions on the same clock. Along the table, distance = speed × time. Sideways it's ½ a t², just as for something falling. Say the wind adds 2 m/s every second. In 1 second it pushes the ball 1 m sideways. If the ball goes through twice as fast, it has only half a second, and ½ × 2 × ½ × ½ = ¼ m. Half the time leaves a quarter of the distance.",
      "An electron between two plates does the same thing, only with wild numbers. In a field of 10,000 N/C it gains 1.76 × 10¹⁵ m/s every second, but it has only a few billionths of a second.",
      "A magnetic field is a different kind of wind. Its push, q v B, is always at a right angle to the motion and turns along with it. So it bends the path but never changes the speed.",
    ],
    see: {
      demo: { plot: "speedpick" },
      guess: "Here an electric field pushes a proton up and a magnetic field pushes it down. With 20 thousand N/C and 0.10 T, the two cancel at one speed. Which one? And where does that speed go if you halve the magnetic field?",
      saw: "They cancel at 200 km/s, where q E = q v B, so v = E / B. With 0.05 T it's 400 km/s. The electric push is a horizontal line, because it's the same at every speed. The magnetic push is a slanted line that starts at zero, because without speed there's no push.",
    },
    plan: [
      "Split the motion into along and sideways. Only the time belongs to both.",
      "Along: nothing pushes, so the time in the field is length / speed.",
      "Sideways: a = q E / m, and the distance is ½ a t².",
      "Past the plates nothing pushes anymore, so it keeps the slant it has.",
      "A magnetic push only turns the path. The speed stays the same.",
    ],
    say: {
      ask: "Why does a fast electron get pushed sideways less than a slow one when they cross the same field?",
      points: ["The push is the same for both", "The fast one spends less time between the plates", "The sideways distance goes with the square of that time", "Twice as fast means a quarter of the sideways distance"],
      model: "Both feel the same push, because the force is the charge times the field, and the speed isn't in there. But the fast one gets out of the field sooner. It has less time to pick up sideways speed, and also less time to move sideways, so the time counts twice. At twice the speed it has half the time, and it ends up only a quarter as far off its line.",
    },
    step: "Work one through: a beam between two plates",
    before: { lesson: "newtons-laws", what: "that motion across and motion up and down happen side by side, each on its own" },
    make: (r, level) => {
      const e = 1.6e-19, me = 9.1e-31;
      /** Flies through the field, and if wanted on to a screen, in small steps. Gives the distance aside in meters. */
      const fly = (a: number, long: number, v: number, screen = 0) => { const t = (long + screen) / v; return moving({ vx: v }, (b) => [0, b.x < long ? a : 0], (b) => b.t > t * 0.99999, t / 4000).y; };
      if (level === 1) {
        if (r.chance(0.35)) {
          const long = r.pick([2, 3, 4, 5, 6, 8, 10]), v = r.pick([1.5, 2, 2.5, 4, 5]), t = (long / 100 / (v * 1e7)) * 1e9;
          return typed(
            `An electron flies at ${v} × 10⁷ m/s into the space between two plates that are ${long} cm long. How many billionths of a second does it spend there?`,
            ["billionths of a second", "Nothing pushes it forward or back, so the time is length divided by speed, in meters and seconds."],
            [t, `${num(long / 100)} m / (${v} × 10⁷ m/s) = ${num(t)} × 10⁻⁹ s.`],
            [
              [t * 100, `You used ${long} as if it were meters. The length is ${num(long / 100)} m.`, "unit-slip", `${long} / (${v} × 10⁷) = ${num(t * 100)} × 10⁻⁹`],
              [100 / t, "The fraction is upside down. A faster electron has to get out sooner.", "upside-down", `${v} / ${num(long / 100)} = ${num(100 / t)}`],
              [long * v, "You multiplied. But a faster electron has to get out sooner, so divide by the speed.", "upside-down", `${long} × ${v} = ${num(long * v)}`],
            ],
            [`Nothing pushes it forward or back, so it keeps its ${v} × 10⁷ m/s.`, `t = ${num(long / 100)} / (${v} × 10⁷) = ${num(t)} × 10⁻⁹ s.`],
            `Even light gets only ${num(t * 0.29979, 2)} m in that time.`,
            () => 1e9 * moving({ vx: v * 1e7 }, () => [0, 0], (b) => b.x >= long / 100, (t * 1e-9) / 5000).t,
          );
        }
        const d = r.pick([1, 1.5, 2, 2.4, 3, 4, 6]), k = r.pick([2, 3]), [change, factor, story, wrongs] = r.pick([
          [`The electrons now come in ${fold(k)} as fast`, 1 / (k * k), `The time in the field is ${k} times shorter, and the sideways distance goes with its square`, "v"],
          [`The field is made ${fold(k)} as strong`, k, `The push and the acceleration are ${k} times as large, and the time is the same as before`, "E"],
          [`The plates are replaced by others ${fold(k)} as long`, k * k, `The time in the field is ${k} times as long, and the sideways distance goes with its square`, "L"],
        ] as const), now = d * factor;
        return typed(
          `A beam of electrons is ${d} mm off its line when it leaves the space between two charged plates. ${change}, and nothing else changes. How many mm off its line is the beam now when it leaves?`,
          ["mm", "The sideways distance is ½ a t². Which one changes, a or t, and by what factor?"],
          [now, `${story}. So it's ${num(now)} mm.`],
          wrongs === "v" ? [
            [d / k, "You let the distance shrink evenly. But less time counts twice: there's less sideways speed, and less time to use it.", "forgot-the-square", `${d} / ${k} = ${num(d / k)}`],
            [d * k, "Faster electrons get out of the field sooner, so they have to be pushed sideways less.", "upside-down", `${d} × ${k} = ${num(d * k)}`],
            [d, "You're right that the push is the same. But it has less time to act.", "one-of-two", `The field is the same: ${d} mm`],
          ] : wrongs === "E" ? [
            [d * k * k, "You squared the factor. In ½ a t² it's the time that's squared, and the time hasn't changed.", "rule-is-law", `${d} × ${k}² = ${num(d * k * k)}`],
            [d / k, "A stronger field has to push the beam farther sideways.", "upside-down", `${d} / ${k} = ${num(d / k)}`],
          ] : [
            [d * k, "You let the distance grow evenly. But more time counts twice: there's more sideways speed, and more time to use it.", "forgot-the-square", `${d} × ${k} = ${num(d * k)}`],
            [d, "You're right that the push is the same. But it has more time to act.", "one-of-two", `The field is the same: ${d} mm`],
          ],
          [`${story}.`, wrongs === "E" ? `${d} × ${k} = ${num(now)} mm.` : `${k}² = ${k * k}, so ${d} ${factor > 1 ? "×" : "/"} ${k * k} = ${num(now)} mm.`],
          factor > 1 ? "That's why a sensitive tube has long plates and a strong field." : "This is why fast particles are hard to bend.",
          () => (d * fly(wrongs === "E" ? k : 1, wrongs === "L" ? k : 1, wrongs === "v" ? k : 1)) / fly(1, 1, 1),
        );
      }
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const d = r.pick([2, 3, 3.6, 4, 4.5, 6]), k = r.pick([2, 3, 4, 5]), n = r.pick([2, 3, 1.5]), now = (d * k) / (n * n), [thing, plates] = r.pick([["electrons", "the plates"], ["protons", "the plates"], ["ink droplets in a printer", "the charged plates"]] as const);
          if (Math.abs(now / d - 1) < 0.07) return null;
          return typed(
            `${capital(thing)} are ${d} mm off their line when they leave ${plates}. Then the field is made ${fold(k)} as strong, and they come in ${fold(n)} as fast. How many mm off their line are they now?`,
            ["mm", "Two things change. Take them one at a time, first the push and then the time."],
            [now, `The stronger push makes it ${k} times as much, and the shorter time makes it ${num(n)}² = ${num(n * n)} times less: ${d} × ${k} / ${num(n * n)} = ${num(now)} mm.`],
            [
              [(d * k) / n, `You counted the shorter time only once. The distance goes with t², so it's ${num(n * n)} times less.`, "forgot-the-square", `${d} × ${k} / ${num(n)} = ${num((d * k) / n)}`],
              [d * k, "You counted only the stronger field. They also get out sooner.", "one-of-two", `${d} × ${k} = ${num(d * k)}`],
              [d / (n * n), "You counted only the higher speed. The push has grown too.", "one-of-two", `${d} / ${num(n * n)} = ${num(d / (n * n))}`],
              [d * k * n * n, "A higher speed means less time in the field, so it has to make the distance smaller.", "upside-down", `${d} × ${k} × ${num(n * n)} = ${num(d * k * n * n)}`],
            ],
            [`The sideways distance is ½ a t².`, `The field is ${fold(k)} as strong, so a is ${fold(k)} as large.`, `They're ${fold(n)} as fast, so the time is ${num(n)} times shorter, and t² is ${num(n * n)} times smaller.`, `${d} × ${k} / ${num(n * n)} = ${num(now)} mm.`],
            k > n * n ? "Here the stronger field wins." : "Here the higher speed wins, even though the field got stronger.",
            () => (d * fly(k, 1, n)) / fly(1, 1, 1),
          );
        }
        if (kind === 1) {
          const E = r.pick([4000, 5000, 8000, 10000, 12000, 15000, 20000]), long = r.pick([2, 3, 4, 5]), v = r.pick([1, 1.5, 2, 2.5, 3]) * 1e7, a = round((e * E) / me, 3), t = long / 100 / v, d = 0.5 * a * t * t;
          if (d < 4e-4 || d > 0.012 || Math.abs(round(t) / t - 1) > 1e-9) return null;
          return typed(
            `The field between two plates gives an electron an acceleration of ${num(a)} m/s² at a right angle to its path. The electron comes in level at ${num(v)} m/s, and the plates are ${long} cm long. How many mm off its line is it when it leaves?`,
            ["mm", "Along the plates its speed is steady. How long is it there? Then use ½ a t² for the sideways distance."],
            [d * 1000, `It's there for ${num(long / 100)} / (${num(v)}) = ${num(t)} s. Then ½ a t² = ${num(d)} m, or ${num(d * 1000)} mm.`],
            [
              [a * t * t * 1000, "You used the final sideways speed, a t, for the whole time. It started at zero, so the average is only half of that.", "rule-is-law", `a t × t = ${num(a * t * t)} m`],
              [long * 10, "That's how far it gets along the plates in this time. The question asks how far it gets pushed sideways.", "stopped-early", `${num(v)} × ${num(t)} = ${num(long / 100)} m`],
              [d, "That's in meters. The question asks for millimeters.", "unit-slip", `${num(d)} m`],
            ],
            [`Along: nothing pushes, so t = ${num(long / 100)} / (${num(v)}) = ${num(t)} s.`, "Sideways: it starts with no speed in that direction and gets pushed steadily, like something falling.", `½ a t² = ½ × ${num(a)} × (${num(t)})² = ${num(d)} m.`, `That's ${num(d * 1000)} mm.`],
            "The acceleration sounds huge and the time sounds like nothing, but together they give a distance you can see.",
            () => fly(a, long / 100, v) * 1000,
          );
        }
        const v = r.pick([1.5, 2, 2.5, 3, 4, 5]), [thing, power] = r.pick([["An electron", "10⁷"], ["A proton", "10⁶"], ["A charged atom", "10⁵"]] as const), full = v * Number(`1e${{ "10⁷": 7, "10⁶": 6, "10⁵": 5 }[power]}`), [turn, share] = r.pick([["a quarter of a circle", 0.25], ["half a circle", 0.5], ["three full circles", 3]] as const);
        return choice(
          `${thing} flies at ${v} × ${power} m/s at a right angle to a magnetic field, with no air and no electric field around. The magnetic push bends its path, and it flies ${turn}. How fast is it now?`,
          (n) => `${num((n * v) / full)} × ${power} m/s`,
          [full, "The magnetic push is always at a right angle to the motion. So it does no work, and only the direction changes."],
          r.pick([["more", "less"], ["more", "double"], ["less", "tenth"]] as const).map((w): Wrong => w === "more" ? [full * (1 + share), "A force doesn't always mean more speed. This one never points along the motion, not even a little.", "force-left-over", "The force acts the whole time, so it gets faster."]
            : w === "double" ? [full * (share + 2), "To gain speed it would need a push along its path. This one is always at a right angle to it.", "force-left-over", "It gets pushed all along the curve, so it keeps gaining speed."]
            : w === "less" ? [full / (1 + share), "Nothing works against the motion. The push is only sideways.", "force-left-over", "The field holds it back on the curve."]
            : [full / 10, "A curve doesn't cost any speed. That would take a push against the motion, and there isn't one.", "force-left-over", "The curve uses up nearly all of its motion."]),
          ["The magnetic push is at a right angle to the motion at every moment, because it turns along with it.", "Work is the force along the path times the distance. No part of this force points along the path, so the work is zero.", `The kinetic energy stays the same, and so does the speed: ${v} × ${power} m/s.`],
          "To make it faster you'd need an electric field.",
          () => { const b = moving({ vx: full }, (q) => [-q.vy * 1e6, q.vx * 1e6], (q) => q.t >= (2 * Math.PI * share) / 1e6, 1e-10); return Math.hypot(b.vx, b.vy); },
        );
      }
      if (r.chance(0.5)) {
        const d = r.pick([1.5, 2, 2.5, 3, 4]), long = r.pick([2, 3, 4, 5]), k = r.pick([2, 3, 4, 5, 6]), screen = long * k, slant = (2 * d) / (10 * long), total = d + 10 * screen * slant;
        return typed(
          `Electrons pass between two plates that are ${long} cm long. When they leave, they're ${d} mm off their line. The screen is ${screen} cm past the end of the plates. How many mm off the line do they hit it?`,
          ["mm", `Their sideways speed grew from zero, so at the end it's twice the average. How far sideways do they go in the next ${long} cm?`],
          [total, `At the end they move sideways twice as fast as on average, so every further ${long} cm adds ${num(2 * d)} mm. There are ${k} of those: ${d} + ${k} × ${num(2 * d)} = ${num(total)} mm.`],
          [
            [d * (k + 1), `You let them go on at the average slant, ${d} mm for every ${long} cm. But the path curves between the plates, and at the end it's twice as steep as that.`, "rule-is-law", `${d} × ${k + 1} = ${num(d * (k + 1))}`],
            [d * (k + 1) ** 2, "You let the push go on past the plates. There's no field there, so nothing makes the slant any steeper.", "force-left-over", `${k + 1}² × ${d} = ${num(d * (k + 1) ** 2)}`],
            [2 * d * k, `That's only the distance past the plates. You still have to add the ${d} mm from between them.`, "one-of-two", `${k} × ${num(2 * d)} = ${num(2 * d * k)}`],
            [d, "You're right that nothing pushes them sideways anymore. But they keep the sideways speed they have.", "one-of-two", `${d} mm, and from there straight ahead`],
          ],
          ["Between the plates the sideways speed grows evenly from zero, so at the end it's twice the average.", `On average they moved ${d} mm sideways in ${long} cm. At the end they're moving ${num(2 * d)} mm sideways for every ${long} cm.`, "Past the plates there's no field, so they fly on in a straight line at this slant.", `The screen is ${screen} / ${long} = ${k} of those lengths away, so they move ${k} × ${num(2 * d)} = ${num(2 * d * k)} mm.`, `Add the first ${d} mm, and you get ${num(total)} mm.`],
          "If you trace the final path back, the beam seems to come straight from the middle of the plates. Draw it, and you'll see why a small push moves the bright spot so far.",
          () => (d * fly(1, 1, 1, k)) / fly(1, 1, 1),
        );
      }
      const kms = r.pick([200, 250, 300, 400, 500, 600, 800, 1200]), v = kms * 1000, B = r.pick([0.01, 0.02, 0.05, 0.1, 0.15]), E = v * B;
      return typed(
        `Protons with many different speeds fly between two plates. An electric field of ${num(E)} N/C pushes them up, and a magnetic field of ${num(B)} tesla pushes them down with q v B. Only the ones with one particular speed fly straight through. How many km/s is that?`,
        ["km/s", "For these protons the two pushes are the same size. Which letter cancels?"],
        [kms, `They fly straight when q E = q v B. So v = E / B = ${num(E)} / ${num(B)} = ${num(v)} m/s, or ${num(kms)} km/s.`],
        [
          [v, "That's in meters per second. The question asks for km/s.", "unit-slip", `${num(E)} / ${num(B)} = ${num(v)}`],
          [(E * B) / 1000, "You multiplied. But with a stronger magnetic field, a lower speed is enough to balance the pushes, so divide by B.", "upside-down", `${num(E)} × ${num(B)} = ${num(E * B)} m/s`],
          [Math.sqrt(E / B) / 1000, "You took a root. But the magnetic push has the speed in it only once, not squared like the drag of the air.", "rule-is-law", `√(${num(E)} / ${num(B)}) = ${num(Math.sqrt(E / B))} m/s`],
        ],
        ["At this one speed the total push is zero, so the path stays straight.", "Up: q E. Down: q v B. The charge is in both, so it cancels.", `v = E / B = ${num(E)} / ${num(B)} = ${num(v)} m/s, or ${num(kms)} km/s.`],
        "Slower protons drift up, because their magnetic push is too weak, and faster ones get pushed down. So the plates pick out one speed.",
        () => solve((s) => moving({ vx: s }, () => [0, E - s * B], (q) => q.t > 0.995, 0.01).vy, 0, 1e9) / 1000,
      );
    },
  },
  {
    id: "tilted-down", name: "When down tilts",
    spot: "Something hangs, floats or is liquid in a car, a train or a plane that's speeding up, braking or turning.",
    teach: [
      "Fill a cup with coffee to just below the rim and set off quickly. The coffee climbs up the side closest to you, and it may spill on your hand. You held the cup level the whole time. What tilted was down.",
      "Here's how to see it. When something speeds up, every loose thing in it falls behind, just as if it were being pulled backward with A. The usual pull g points down. Put the two arrows together. With g = 10 and A = 2, the sum points 10 down and 2 back. For everyone inside, that's the new down, and it's tilted by 2 in 10.",
      "Everything else follows from that. Things that hang line up with the new down. Still water lies at a right angle to it, so it's higher at the back, by 2 cm for every 10 cm. And a helium balloon floats away from down, as it always does, so it leans forward.",
      "Braking is the same with A turned around, so everything leans forward. In a turn, the car accelerates toward the inside with v² / R, so the extra pull points to the outside. The mass never matters, because it's in both pulls.",
    ],
    see: {
      demo: { module: "circular", params: { speed: 4, radius: 2, mass: 0.5 }, sliders: ["speed", "radius", "mass"] },
      guess: "The ball goes around at 4 m/s on a string of 2 m, and the string pulls it inward with 4 N. A bug riding on the ball would say that something pulls outward with 4 N as well. How large will that be at 8 m/s? And at 8 m/s on a string of 1 m?",
      saw: "At 8 m/s it's 16 N, four times as much, and on half the string it's 32 N. That's m v² / R. For the bug, down points outward along the string. For someone watching from outside there's only one force here, the string pulling inward.",
    },
    plan: [
      "Which way is the car itself accelerating? Forward when it speeds up, backward when it brakes, and toward the inside in a turn, with v² / R.",
      "Add a pull of size A in the opposite direction to g, which points down. The sum is the new down.",
      "The slant is A for every g.",
      "Things that hang follow the new down, water lies at a right angle to it, and things that float go against it.",
    ],
    say: {
      ask: "Why does a helium balloon lean forward when the car speeds up, while everything else gets thrown back?",
      points: ["Seen from inside, down points to the floor and a little to the back", "The heavier air follows the new down and crowds together at the back", "A balloon always goes away from down, because the air pushes it that way", "So it goes up and forward"],
      model: "When the car speeds up, down tilts for everything inside. It points to the floor and a little to the back. The air is heavier than the helium, so it follows the new down and gets a bit denser at the back. It pushes the light balloon the other way, just as it pushes it up in a parked car. Only now the other way is up and forward.",
    },
    step: "When down has tilted",
    before: { lesson: "vectors", what: "how to add two arrows, and that something on a circle accelerates toward the center with v² / R" },
    make: (r, level) => {
      /** How far something that hangs still in the car swings back for each unit it hangs down, found by letting it settle. */
      const slant = (A: number, down = 10) => { const b = moving({ y: -1 }, (q) => { const len = Math.hypot(q.x, q.y), T = 400 * (len - 1); return [-A - (T * q.x) / len - 6 * q.vx, -down - (T * q.y) / len - 6 * q.vy]; }, (q) => q.t > 5, 0.01); return b.x / b.y; };
      if (level === 1) {
        const kind = r.int(0, 2), quick = [1, 1.5, 2, 2.5, 3, 4] as const, gentle = [0.5, 0.8, 1, 1.2, 1.5] as const;
        if (kind === 0) {
          const h = r.pick([10, 15, 20, 25, 30, 40, 50, 60]), [thing, place, rates] = r.pick([["A key on a string", "a car", quick], ["A small toy on a thread", "a van", quick], ["A lamp on its cord", "a train", gentle], ["A small charm on a thread", "a bus", gentle], ["A strap for standing passengers", "a tram", gentle]] as const), A = r.pick(rates), x = (h * A) / 10, brakes = r.chance(0.35);
          return typed(
            `${thing} hangs from the roof of ${place} that ${brakes ? "brakes" : "speeds up"} steadily at ${A} m/s². Its lower end is ${h} cm below the roof. How many cm ${brakes ? "ahead of" : "behind"} the point where it's tied does it hang? Use g = 10 m/s².`,
            ["cm", `For every 10 of pull down, there's ${A} of extra pull ${brakes ? "forward" : "backward"}.`],
            [x, `The new down points ${A} ${brakes ? "forward" : "back"} for every 10 down. Over ${h} cm that makes ${h} × ${A} / 10 = ${num(x)} cm.`],
            [
              [A, `That's how far it leans for every 10 cm down. It hangs ${h} cm down.`, "stopped-early", `${A} cm for every 10 cm`],
              [(h * 10) / A, "The slant is upside down. A larger acceleration has to make it lean more.", "upside-down", `${h} × 10 / ${A} = ${num((h * 10) / A)}`],
              [(h * A) / (10 + A), "You added the two pulls like plain numbers. They're at a right angle, and the slant compares one with the other.", "directions-dropped", `${h} × ${A} / ${num(10 + A)} = ${num((h * A) / (10 + A))}`],
            ],
            [`Seen from inside, two pulls act on each kilogram: 10 down, and ${A} ${brakes ? "forward, because the vehicle is slowing down" : "back, because the vehicle is speeding up"}.`, `It hangs along their sum, ${A} ${brakes ? "ahead" : "back"} for every 10 down.`, `${h} / 10 × ${A} = ${num(x)} cm.`],
            `It doesn't matter how heavy it is. ${A > 2.5 ? "And you'd clearly feel an acceleration this large." : A > 1.5 ? "This is an ordinary acceleration for a car." : "That's gentle, about what you get in a train or a bus."}`,
            () => h * slant(A),
          );
        }
        if (kind === 1) {
          const h = r.pick([20, 25, 30, 40, 50, 60, 80]), A = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5]), x = (h * A) / 10;
          return typed(
            `In a train that is ${r.pick(["leaving a station", "gaining speed", "pulling out of a tunnel, faster and faster"])}, a lamp hangs at a slant. Its lower end is ${h} cm below the ceiling and ${num(x)} cm toward the back. What is the acceleration of the train? Use g = 10 m/s².`,
            ["m/s²", "The slant tells you how large the backward pull is, compared with 10 down."],
            [A, `${num(x)} back for ${h} down is ${num(x / h)}. The backward pull is that fraction of 10: ${A} m/s².`],
            [
              [(10 * h) / x, "The slant is upside down. A lamp that hangs straight down has to mean no acceleration.", "upside-down", `10 × ${h} / ${num(x)} = ${num((10 * h) / x)}`],
              [x / h, "That's the slant, A divided by g. You still have to multiply by 10.", "stopped-early", `${num(x)} / ${h} = ${num(x / h)}`],
              [x / 10, `You divided by 10, but the lamp hangs ${h} cm down, not 10 cm.`, "one-of-two", `${num(x)} / 10 = ${num(x / 10)}`],
            ],
            [`The lamp hangs along the new down, so its slant is A for every g.`, `So A / 10 = ${num(x)} / ${h} = ${num(x / h)}.`, `A = ${num(x / h)} × 10 = ${A} m/s².`],
            "A lamp or a bottle on a string is a measuring instrument. You can use it to read off how quickly your train is speeding up.",
            () => solve((q) => slant(q) - x / h, 0, 12),
          );
        }
        const len = r.pick([20, 30, 40, 50]), [does, sign] = r.pick([["speeds up", 1], ["brakes", -1]] as const), [where, rates] = r.pick([["car", quick], ["van", quick], ["bus", gentle], ["train", gentle]] as const), A = r.pick(rates), x = (len * A) / 10;
        return choice(
          `A helium balloon floats on a thread in a ${where} with all the windows shut. The ${where} ${does} at ${A} m/s². The balloon is ${len} cm above the point where it's tied. How far forward or back is it? Use g = 10 m/s², and count forward as plus.`,
          (n) => (n === 0 ? "Straight above it" : `${num(n)} cm, so ${n > 0 ? "toward the front" : "toward the back"}`),
          [sign * x, `The new down points ${A} ${sign > 0 ? "back" : "forward"} for every 10 down. The balloon goes the opposite way, ${A} ${sign > 0 ? "forward" : "back"} for every 10 up.`],
          [
            [-sign * x, `That's how a key would lean. But the balloon is held up by the air, and down has tilted for the air too. So the air pushes the balloon ${sign > 0 ? "forward" : "back"}.`, "one-of-two", `It's thrown ${sign > 0 ? "back" : "forward"} like everything else: ${num(x)} cm`],
            [0, "It's light, but it's floating in air, and for the air down has tilted.", "old-down", "It weighs almost nothing, so nothing happens to it."],
            [(sign * len * 10) / A, "The slant is upside down. With no acceleration, the balloon has to be straight above the point where it's tied.", "upside-down", `${len} × 10 / ${A} = ${num((len * 10) / A)} cm`],
          ],
          [`The ${where} ${does}, so everything in it feels an extra pull of ${A} ${sign > 0 ? "backward" : "forward"}, along with 10 down.`, "Heavy things follow this new down. The balloon goes directly against it, which in a parked car means straight up.", `That's ${A} ${sign > 0 ? "forward" : "back"} for every 10 up, so for ${len} cm up it's ${num(x)} cm.`],
          `Take a balloon along when you're a passenger, and watch it at the next ${sign > 0 ? "green" : "red"} light.`,
          // Another way: air is about 7 times as heavy as helium, so the balloon goes against each pull, 6 for 1.
          () => { const push = (pull: number) => 7 * -pull - 1 * -pull; return (push(-sign * A) / push(-10)) * len; },
        );
      }
      if (level === 2) {
        const [tank, long] = r.pick([["A fish tank", r.pick([40, 50, 60, 80, 100])], ["A lunch box with soup", r.pick([15, 20, 25])], ["A flat cake pan with water", r.pick([25, 30, 35])], ["A child's bathtub", r.pick([60, 70, 80])], ["A long water tank", r.pick([200, 300, 400])]] as const), on = r.pick(["a van", "a truck", "a train", "a trailer"]), A = r.pick(on === "a train" ? [0.4, 0.5, 0.8, 1, 1.2] : [0.5, 1, 1.5, 2, 2.5, 3]), brakes = r.chance(0.4), rise = (long * A) / 10, end = brakes ? "front" : "back";
        if (rise > 25 || rise < 0.7) return null;
        return typed(
          `${tank}, ${long} cm long, stands on the floor of ${on} that ${brakes ? "brakes" : "speeds up"} steadily at ${A} m/s². How much higher is the liquid at the ${end} end than at the other end? Use g = 10 m/s².`,
          ["cm", "The surface is at a right angle to the new down, so its slope is A / g."],
          [rise, `The slope is ${A} / 10 = ${num(A / 10)}, and ${num(A / 10)} × ${long} cm = ${num(rise)} cm.`],
          [
            [rise / 2, "That's how far it rises above the old level. It sinks just as far at the other end, and the question asks for the difference between the ends.", "one-of-two", `${num(rise)} / 2 = ${num(rise / 2)} cm`],
            [(long * 10) / A, "The slope is upside down. A gentle acceleration has to give a gentle slope.", "upside-down", `${long} × 10 / ${A} = ${num((long * 10) / A)} cm`],
            [A, "That's the rise for every 10 cm. The container is longer than that.", "stopped-early", `${A} cm for every 10 cm`],
          ],
          [`Seen from inside, the pulls on each kilogram are 10 down and ${A} ${brakes ? "forward" : "back"}.`, "The surface settles at a right angle to their sum. If it weren't, the liquid would keep flowing until it was.", `So its slope is ${A} to 10, higher at the ${end}.`, `Over ${long} cm that makes ${long} × ${A} / 10 = ${num(rise)} cm.`],
          `Which end is higher? The one loose things slide toward. When a vehicle ${brakes ? "brakes, that's the front" : "speeds up, that's the back"}.`,
          // Another way: water sinks and rises until a drop gains nothing by moving. The column at one end is pushed by A along the whole length.
          () => solve((h) => { let sum = 0; for (let i = 0; i < 100; i++) sum += (long / 100) * A; return h * 10 - sum; }, 0, 1000),
        );
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const [tank, long, free] = r.pick([["An open fish tank", r.pick([40, 50, 60, 80]), r.pick([2, 3, 4, 5])], ["An open tub of water", r.pick([60, 80, 100]), r.pick([5, 6, 8])], ["A baking dish with sauce", r.pick([30, 36, 40]), r.pick([1.5, 2, 3])]] as const), A = (20 * free) / long;
        if (A > 4 || A < 0.4) return null;
        return typed(
          `${tank} is ${long} cm long, and the liquid is ${num(free)} cm below the rim. It's riding in a van. What's the largest acceleration the van can have without spilling anything? Use g = 10 m/s², and assume the van speeds up so evenly that nothing sloshes.`,
          ["m/s²", "The liquid rises at the back and sinks just as far at the front. So how large can the difference between the ends be?"],
          [A, `It can rise ${num(free)} cm at the back, and then it sinks ${num(free)} cm at the front. That's ${num(2 * free)} cm over ${long} cm, a slope of ${num((2 * free) / long)}, so A = ${num(A)} m/s².`],
          [
            [A / 2, `You allowed only ${num(free)} cm between the ends. But the front sinks as far as the back rises, so the difference can be twice that.`, "one-of-two", `10 × ${num(free)} / ${long} = ${num(A / 2)}`],
            [(10 * long) / (2 * free), "The slope is upside down. Less room below the rim has to mean a gentler start.", "upside-down", `10 × ${long} / ${num(2 * free)} = ${num((10 * long) / (2 * free))}`],
            [(2 * free) / long, "That's the slope, A / g. You still have to multiply by 10.", "stopped-early", `${num(2 * free)} / ${long} = ${num((2 * free) / long)}`],
          ],
          ["No liquid is lost, so whatever the back gains, the front loses. In the middle the level stays the same.", `It can rise at most ${num(free)} cm at the back, and then it's ${num(free)} cm lower at the front.`, `That makes the slope ${num(2 * free)} / ${long} = ${num((2 * free) / long)}.`, `The slope is A / g, so A = 10 × ${num((2 * free) / long)} = ${num(A)} m/s².`],
          `At that rate, the van takes ${num(50 / 3.6 / A, 2)} seconds to reach 50 km/h. That's how you'd have to drive with soup on board.`,
          () => { let q = 0; while (slant(q) * (long / 2) < free) q += A / 150; return q; },
        );
      }
      if (kind === 1) {
        const v = r.pick([8, 10, 12, 15, 18, 20]), R = r.pick([20, 25, 30, 40, 50, 60, 75, 80, 100]), A = (v * v) / R, h = r.pick([20, 25, 30, 40, 50]), x = (h * A) / 10;
        if (A < 0.8 || A > 5) return null;
        return typed(
          `A car takes a turn with a radius of ${R} m at a steady ${v} m/s. A little charm hangs from the mirror, with its end ${h} cm below the hook. How many cm toward the outside of the turn does it hang? Use g = 10 m/s².`,
          ["cm", "The speed is steady, but the direction is changing. How large is the acceleration v² / R, and which way does it point?"],
          [x, `The car accelerates toward the inside with ${v}² / ${R} = ${num(A)} m/s². So down tilts toward the outside by ${num(A)} in 10, and over ${h} cm that makes ${num(x)} cm.`],
          [
            [(h * v) / R / 10, "The speed has to be squared. At twice the speed, the car turns twice as quickly and also has twice as much velocity to turn.", "forgot-the-square", `${v} / ${R} = ${num(v / R)}`, `${h} × ${num(v / R)} / 10 = ${num((h * v) / R / 10)}`],
            [A, `That's the acceleration, which is also the lean for every 10 cm. The charm hangs ${h} cm down.`, "stopped-early", `${v}² / ${R} = ${num(A)}`],
            [(h * 10) / A, "The slant is upside down. A sharper turn has to make it lean more.", "upside-down", `${h} × 10 / ${num(A)} = ${num((h * 10) / A)}`],
            [(h * R) / (v * v) / 10, "v² / R got turned upside down. A tight turn, with a small radius, has to give more.", "upside-down", `${R} / ${v}² = ${num(R / (v * v))}`],
          ],
          [`In a turn, the car accelerates toward the inside with v² / R = ${v * v} / ${R} = ${num(A)} m/s².`, `For the people inside, an equally large pull points outward. So the new down goes ${num(A)} out for every 10 down.`, `${h} / 10 × ${num(A)} = ${num(x)} cm.`],
          A > 4 ? "That's a fast turn, and you'd be holding on tight." : "You'd feel a turn like this, but you wouldn't slide off the seat.",
          // Another way: from the sidewalk. The thread must pull the charm around its circle, seen by turning the velocity a little.
          () => { const turn = v / R / 1000, across = (v * Math.sin(turn)) * 1000; return (across / 10) * h; },
        );
      }
      if (kind === 2) {
        const [a, b, c, story] = r.pick([[7.5, 10, 12.5, "in a race car that speeds up"], [24, 10, 26, "in the cabin of a pilot training machine that whirls around in a level circle"], [7.5, 10, 12.5, "in a roller coaster car that takes a flat turn"], [10.5, 10, 14.5, "in a fairground ride that spins in a level circle"]] as const), m = r.pick([40, 50, 60, 70, 80]), who = r.pick(PEOPLE), W = m * b;
        return typed(
          `${who}, with a mass of ${m} kg, sits ${story}. The acceleration is ${a} m/s², level with the ground. With what total force is ${who} pressed into the seat? Use g = 10 m/s².`,
          ["N", "Two pulls act at a right angle, one down and one opposite to the acceleration."],
          [m * c, `Down it's ${m} × 10 = ${W} N, and sideways it's ${m} × ${a} = ${num(m * a)} N. At a right angle, that makes ${num(m * c)} N.`],
          [
            [m * (a + b), "You added the two like plain numbers, but they're at a right angle.", "directions-dropped", `${m} × (10 + ${a}) = ${num(m * (a + b))} N`],
            [W, "That's only the weight. The seat also has to accelerate the body.", "old-down", `${m} × 10 = ${W} N`],
            [m * a, "That's only the level part. The weight is still there.", "one-of-two", `${m} × ${a} = ${num(m * a)} N`],
          ],
          [`Each kilogram is pulled down with 10 N and sideways with ${a} N.`, `These are at a right angle, so each kilogram gets √(10² + ${a}²) = √${num(100 + a * a)} = ${c} N.`, `For ${m} kg that's ${m} × ${c} = ${num(m * c)} N.`],
          `${who} feels ${num(c / 10)} times as heavy as usual, and down has tilted a lot.`,
          () => { const angle = Math.atan2(a, b); return m * (a * Math.sin(angle) + b * Math.cos(angle)); },
        );
      }
      const deg = r.pick([5, 8, 10, 12, 15, 18, 20, 25, 30]), [cart, slope] = r.pick([["A cart with an open tank of water", "a smooth ramp"], ["A sled with a bowl of soup", "an icy hill"], ["A wagon with a flat tray of water", "a sloping track"], ["A toy truck with a dish of milk", "a tilted board"]] as const);
      return typed(
        `${cart} slides freely down ${slope} at an angle of ${deg}°. Friction and air hardly matter. Once the liquid has calmed down, how many degrees is its surface tilted from level?`,
        ["degrees", "It accelerates down the slope with g sin θ. Split g into two parts and see what's left of it for someone riding along."],
        [deg, `It accelerates down the slope with g sin ${deg}°, and that takes away exactly the part of g along the slope. What's left points straight into the slope, and the surface is at a right angle to that.`],
        [
          [0, "It would be level if it were standing still or moving steadily. But it's speeding up, so the new down doesn't point straight at the ground.", "old-down", "Water always lies level: 0°"],
          [2 * deg, "You tilted it once for the slope and once more for the speeding up. If you add the two pulls as arrows, only one tilt is left.", "directions-dropped", `${deg}° + ${deg}° = ${2 * deg}°`],
          [deg / 2, "It isn't a compromise between level and the slope. The part of the pull along the slope is completely gone.", "one-of-two", `${deg}° / 2 = ${num(deg / 2)}°`],
        ],
        ["Split g into a part along the slope, g sin θ, and a part into the slope, g cos θ.", "Nothing holds it back, so it accelerates with exactly g sin θ, down the slope.", "For someone riding along, an equal pull points up the slope. The two parts along the slope cancel.", `Only the part into the slope is left. That's the new down, and the surface is at a right angle to it, so it's parallel to the slope, at ${deg}°.`],
        "If you slid down like this in a closed cabin, you'd think the floor was level. You'd only feel a bit lighter.",
        () => { const s = (deg * Math.PI) / 180, A = g * Math.sin(s), x = -A * Math.cos(s), y = -g + A * Math.sin(s); return (Math.atan2(-x, -y) * 180) / Math.PI; },
      );
    },
  },
  {
    id: "source", name: "Real forces have a source", concept: true,
    spot: "You're asked who or what makes a force, or whether something was really thrown or only seemed to be. Or you're asked whether you can tell gravity from speeding up, or which basic force is behind it all.",
    teach: [
      "Say a window is broken. A detective doesn't write \"broken by brokenness\" in the report. Something did it, maybe a ball, a branch or a burglar. F = m a is the detective's rule for motion. When a velocity changes, look for what changed it. The rule is worth something because, again and again, people have found the culprit.",
      "You can question a real force in three ways. What makes it: a rope, a floor, a charge, a planet? What happens if you take that away? And what does it push back on? When you press on a wall, the wall presses on you.",
      "Now question the force that throws you outward in a turn. Nothing makes it, there's nothing to take away, and it pushes back on nothing. It's only there because you're describing the world from a car that is itself turning. Seen from the sidewalk, it's gone. We call it a pseudo force, and you can recognize it because it's always proportional to mass, −m A.",
      "Gravity is proportional to mass too, and that made Einstein suspicious. The other everyday forces, from drag to muscles, are all electric in the end. Inside the nucleus a much stronger force takes over, but it reaches only to the nearest neighbors.",
    ],
    see: {
      demo: { plot: "nuclearreach" },
      guess: "Both forces are set to 1 at distance 1. A neighbor in the nucleus is about 2 units away. How much of each force is left there, and how much at 6 units, on the far side of a large nucleus? At 6 units, will the fraction left of the nuclear force be half that of the electric one, or a tenth, or less?",
      saw: "At 2 units, 25.0% of the electric force is left and 12.2% of the nuclear one. At 6 units it's 2.8% against 0.08%. The nuclear force holds on to the neighbors and lets go of the rest, while the electric push reaches right across. That's why very large nuclei fall apart.",
    },
    plan: [
      "For each force, ask who or what makes it.",
      "If nothing does, step outside. Is it the car, the floor or the box that's speeding up, braking or turning?",
      "Ask whether the force is proportional to mass. All pseudo forces are, and so is gravity.",
      "If someone gives you a name instead of a cause, ask what the name tells you that you could check.",
      "For a basic force, ask how far it reaches: across the universe, or only to the next neighbor in the nucleus.",
    ],
    say: {
      ask: "In a left turn you're pressed against the right door. A friend says, \"There you have it, a force to the right.\" What do you answer?",
      points: ["Your body was going straight", "The car turned left, and the door came toward you", "The force you feel is the door pushing you to the left", "Nothing makes a push to the right, and from the sidewalk there isn't one"],
      model: "I was just going straight. The car turned left under me, and the door came toward me until it touched me. What I really feel is the door, and it's pushing me to the left, which turns me along with the car. If there were a push to the right, something would have to be making it, and there isn't anything. Someone watching from the sidewalk wouldn't even think of it.",
    },
    step: "Forces that are not there",
    make: fromCases({
      1: [
        (r) => {
          const [ride, thing, place] = r.pick([["A bus", "a suitcase", "in the aisle"], ["A car", "a ball", "on the back seat"], ["A train", "a bottle", "on the floor"], ["A delivery van", "a box", "on the smooth floor"]] as const), it = thing.replace("a ", "the ");
          return situation(
            `${ride} brakes hard, and ${thing} ${place} shoots forward. Seen from the sidewalk, what happened?`,
            ["It kept its speed, but the vehicle didn't", `The brakes slowed the vehicle down around ${it}. Nothing pushed it forward, and hardly anything held it back.`],
            [["The braking gave it a push toward the front", "Braking pushes backward, on the vehicle. Look for something behind the loose thing that pushes it. There isn't anything.", "pseudo-is-real"], ["Its inertia gave it a push toward the front", "Inertia isn't a push. It's the name for the fact that things keep their motion when nothing acts on them.", "name-for-cause"]],
            [`Before, both are moving at the same speed. Then the brakes slow the vehicle down.`, `The only force on ${it} is a little friction, which is too weak to slow it down as quickly.`, "So it keeps going at nearly its old speed. From inside, that looks as if it were thrown forward."],
            "That's what a seat belt is for. It slows you down along with the car.",
            "Film it from the side of the road. In the film it moves evenly from frame to frame, and the vehicle falls behind it.",
          );
        },
        (r) => {
          const [real, who] = r.pick([["the pull of a magnet on a nail", "the magnet"], ["the push of the wind on a sail", "the moving air"], ["the push of a table on a plate", "the squeezed atoms of the table"], ["the pull of the Earth on the Moon", "the Earth"]] as const), [fake, where] = r.pick([["the push that throws you outward on a merry-go-round", "on something that's turning"], ["the push that presses you back when a plane takes off", "in something that's speeding up"], ["the push that slides your bag sideways in a turn", "in something that's turning"]] as const);
          return situation(
            `Here are three pushes and pulls: ${real}, ${fake}, and the friction that wears out your shoes. Which of them has nothing that makes it?`,
            [capital(fake), `It appears only because you're ${where}.`],
            [[capital(real), `It comes from ${who}. Without that, the force would be gone.`, real.includes("table") ? "still-means-nothing" : "pseudo-is-real"], ["The friction that wears out your shoes", "The atoms of the ground make it, where they catch on the atoms of the sole.", "pseudo-is-real"], ["None of them, because every force has something that makes it", "Every real force does. That's why the one with nothing making it isn't a real force.", "pseudo-is-real"]],
            ["For each one, ask what makes it.", `The first one is made by ${who}, and the friction is made by the ground.`, `For the push that's left, there's nothing. You're ${where}, and that's all there is to it.`],
            "Seen from the ground, this push isn't there at all, while everyone agrees on the other two.",
            "Each real force pushes back on whatever makes it. Only here is there nothing that could be pushed back.",
          );
        },
        (r) => {
          const [what, claim] = r.pick([["a stone falls", "because it has a tendency to fall"], ["a spring snaps back", "because it's elastic"], ["a sugar cube dissolves", "because it's soluble"], ["a ball rolls on", "because of its inertia"], ["a match burns", "because it can burn"]] as const);
          return situation(
            `Someone explains that ${what} ${claim}. What's wrong with this as an explanation?`,
            ["It only gives the fact another name", "It says nothing new that you could check. An explanation tells you what does it, how strongly, and what would happen without it."],
            [["Nothing, because it gives the reason in one word", "Try to work something out with it, like how fast, how far or how strongly. The word doesn't tell you.", "name-for-cause"], ["The word is too simple, and a longer scientific name would explain it", "A longer name is still a name. Even Newton had to say how strong gravity is and what it depends on.", "name-for-cause"]],
            ["Leave the word out and look at what it still says.", `All that's left is that ${what} because it does.`, "A cause would let you predict something, and then you could test it."],
            "\"The Earth pulls on each kilogram with 9.8 N\" is different, because you can check it with a scale.",
            "A good explanation can turn out to be wrong. This one can't be wrong, whatever happens, so it tells you nothing about the world.",
          );
        },
        (r) => {
          const thing = r.pick(["a rope that lifts a bucket", "glue that holds a chair together", "a muscle that bends your arm", "a rubber band that snaps back", "a brake pad that rubs on a wheel", "a nail that holds a picture", "a floor that carries you"]);
          return situation(
            `Think of ${thing}. Which of the basic forces is really at work there?`,
            ["The electric force, between charges in atoms", "When atoms are pulled apart or pressed together, they pull and push on each other through their charges."],
            [["Gravity, as in everything that has mass", "The pull of gravity between things this small is far too weak to notice. It takes a whole planet before you can feel it.", "rule-is-law"], ["A force of its own, different for each material", "The materials are different, but the same thing holds each of them together, which is charges in atoms.", "name-for-cause"], ["The strong force, because it has to hold so much", "That one works only inside the nucleus. It doesn't even reach the next atom.", "rule-is-law"]],
            ["All these things are made of atoms, and atoms are made of charges.", "If you pull the atoms slightly apart, they pull back. If you press them together, they push.", "The strong and the weak force don't reach from atom to atom, and gravity between atoms is far too weak. That leaves the electric force."],
            "Between two protons, the electric force is about 10³⁶ times as strong as gravity.",
            "Imagine cutting it apart until only atoms are left. There's nothing else in there that could do the holding.",
          );
        },
      ],
      2: [
        (r) => {
          const [side, other] = r.pick([["left", "right"], ["right", "left"]] as const), way = r.chance(0.5);
          return situation(
            `Seen from above, a merry-go-round turns to the ${side}, ${side === "left" ? "counterclockwise" : "clockwise"}. You walk on it from ${way ? "the middle straight outward" : "the edge straight toward the middle"} and get pushed off your line, as if by a hand. Which way, and why?`,
            [`To your ${other}, because ${way ? "the floor gets ahead of you" : "you get ahead of the floor"}`, way ? "Farther out, the floor moves faster. You still have the smaller sideways speed from closer in, so the floor gets ahead of you." : "Closer in, the floor moves more slowly. You still have the larger sideways speed from the edge, so you get ahead of the floor."],
            [[`To your ${side}, because the floor takes you along`, way ? "The floor does move that way, but out here it's moving faster than you are. So you fall behind it." : "For that, you'd have to fall behind the floor. But you come from the edge, where the floor was faster.", "one-of-two"], ["Straight outward only, because nothing pushes sideways", "There is an outward pull too. But as soon as you walk in or out, the floor under you has a different speed than you do.", "one-of-two"]],
            [`As you look ahead, the floor under you is moving to ${way ? `your ${side}` : `your ${other}`}, and it moves faster the farther out you are.`, way ? "When you step outward, you still have the sideways speed of the place you left, and that's too small out here." : "When you step inward, you still have the sideways speed of the place you left, and that's too large in here.", `So compared with the floor, you drift to your ${other}.`],
            `This pretend push is called the Coriolis force. It's what makes large storms swirl on the turning Earth.`,
            "Seen from the ground, you're trying to go straight, and the floor is turning away under your feet.",
          );
        },
        (r) => {
          const [a, b, lift] = r.pick([["a heavy toolbox", "a small notebook", "50"], ["a full suitcase", "a hat", "200"], ["a bowling ball", "a tennis ball", "100"]] as const);
          return situation(
            `A bus brakes. On its very smooth floor, ${a} and ${b} start to slide forward. Which one speeds up more, as seen from inside the bus?`,
            ["Both the same, because only the bus is slowing down", "Nothing pushes either of them. The bus slows down, and it does that under both of them in the same way."],
            [[`${capital(b.replace("a ", "the "))}, because it's lighter`, "If both got the same push, the light one would win. But the pretend force is proportional to mass, so the mass cancels.", "one-of-two"], [`${capital(a.replace("a ", "the "))}, because it's thrown harder`, `The pretend force on it is about ${lift} times as large. But there's also ${lift} times as much to get moving.`, "one-of-two"]],
            ["Seen from inside, each thing feels an extra force m A forward, where A is how quickly the bus loses speed.", "Divide by the mass to get the acceleration. The m cancels, and A is left.", "So every loose thing gets the same A."],
            "It's the same with falling. The mass cancels there too.",
            "From the sidewalk it's easy to see. Both keep their speed, side by side, and only the bus gets slower.",
          );
        },
        (r) => {
          const [story, before] = r.pick([["A satellite drifts off its predicted path by a few meters each day", "gas leaking out, sunlight pressing on its panels, a trace of air"], ["The outer stars of a galaxy go around far too fast for all the matter we can see", "matter that gives off no light"], ["A new planet doesn't stay on the path that the Sun and the known planets should give it", "another planet that nobody has seen yet"], ["A spacecraft far from the Sun slows down by a tiny bit more than it should", "a force too small for anyone to have counted, such as the push of its own heat rays"]] as const);
          return situation(
            `${story}. How does F = m a help here?`,
            ["It tells you how hard something else must be pushing or pulling", `The change in motion gives you the force. Then you look for the source: ${before}.`],
            [["It doesn't, because the law doesn't hold here and has to be given up", "That could turn out to be true, but it's the last thing to try. Again and again, a source was found.", "rule-is-law"], ["It explains it, because the thing has a tendency to leave its path", "Then there's nothing left to look for, and nothing has been explained. A tendency is only a name.", "name-for-cause"]],
            ["The motion gives you the acceleration, and that gives you the total force.", "Subtract all the forces you know. Whatever is left has to have a source.", `You know its size and direction, so you know what to look for: ${before}.`],
            "This is how Neptune was found. In other cases, as with dark matter, the search is still going on.",
            "If the law were only a definition of force, no measurement could ever tell you that something is missing.",
          );
        },
        (r) => {
          const [who, wall] = r.pick([["You stand with your back against the wall of a spinning drum at a fair", "the wall"], ["You sit in the outer seat of a car that takes a sharp turn", "the door"], ["A pilot flies a tight level circle", "the seat"]] as const), you = who.startsWith("A pilot") ? "the pilot" : "you";
          return situation(
            `${who} and ${you === "you" ? "are" : "is"} pressed against ${wall}. Seen from the ground, which forces act in the horizontal direction?`,
            [`Only the push of ${wall}, toward the inside of the curve`, "The path bends inward, so the total force points inward. There's no outward force, and you don't need one."],
            [["A push outward, because that's what you can feel", `What you feel is ${wall}, and it pushes inward. The body is only trying to go straight.`, "pseudo-is-real"], [`Two that cancel: the push of ${wall} inward and an equal one outward`, "If they canceled, the path would be a straight line. Seen from inside, the pretend force does make the total zero, but seen from the ground there's no such force.", "pseudo-is-real"]],
            [`Go through everything that touches ${you}. Only ${wall} pushes horizontally.`, `${capital(wall)} pushes toward the inside.`, "That one force, m v² / R, bends the path into a curve. Nothing cancels it."],
            `If ${wall} gave way, ${you} would fly off straight ahead, not straight outward.`,
            "Imagine that push is gone, and the body goes straight on. So a push inward is all it takes to make the curve, and a second one outward would spoil it.",
          );
        },
      ],
      3: [
        (r) => {
          const [thing, A] = r.pick([["a coin", "9.8"], ["a key", "9.8"], ["a pen", "9.8"]] as const), inSpace = r.chance(0.5);
          return situation(
            inSpace ? `You wake up in a small closed box without windows. You let go of ${thing}, and it floats beside your hand. What can you conclude?` : `You wake up in a small closed box without windows. You let go of ${thing}, and it falls to the floor at ${A} m/s². What can you conclude?`,
            inSpace ? ["The box is far from everything, or it's falling freely", "In a falling box, everything falls along together. From inside, that looks as if there were no gravity."] : ["Either the box is standing on the Earth, or a rocket is speeding it up in space", "In the rocket, the floor comes up to meet everything you let go of, with the same acceleration for all of it."],
            inSpace ? [["The box must be far out in space, where nothing pulls on it", "A box falling near the Earth looks the same from inside. So does a space station, and that's only 400 km up.", "one-of-two"], [`Something you can't see must be holding it up`, "Nothing touches it, and nothing has to. Either nothing is pulling on it at all, or it's falling along with you and the box.", "rule-is-law"]] : [["The box must be standing on the Earth, because only gravity makes things fall", "In a rocket that speeds up at the same rate, the floor comes up to meet the thing. From inside, you see the same.", "one-of-two"], ["Drop a feather too, and you'll know, because only in the rocket do they fall alike", "Without air they fall alike in both cases. That's exactly what makes gravity so much like a pseudo force.", "rule-is-law"]],
            [`Two forces are proportional to mass: gravity, and the pretend force in a box that ${inSpace ? "is falling faster and faster" : "is speeding up"}.`, inSpace ? "In a falling box the two are equally large and opposite, for every single thing inside." : "Each of them gives every loose thing the same acceleration.", "So nothing you do with small things inside can tell you which case it is."],
            "Einstein built his theory of gravity on this idea.",
            inSpace ? "Astronauts in the Space Station float, even though the Earth pulls on them with nearly nine tenths of the force they'd feel on the ground." : "Seen from outside the rocket, nothing pulls on the thing at all. It keeps its speed, and the floor catches up with it.",
          );
        },
        (r) => {
          const [wide, near] = r.pick([["100 km", "1.6 m"], ["10 km", "16 cm"], ["20 km", "30 cm"]] as const);
          return situation(
            `Now the box is ${wide} wide. You let two stones fall 100 m, one at the left wall and one at the right wall, and you measure exactly. Can you tell whether the box is standing on the Earth or speeding up in empty space?`,
            ["Yes, because on the Earth the stones get closer as they fall", "On the Earth both fall toward its center, so their paths aren't quite parallel. In a rocket they would be."],
            [["No, because nobody can ever tell gravity from speeding up", "That's true for a box so small that down points the same way everywhere in it. This one is too wide.", "rule-is-law"], ["Yes, because in the rocket the stones would fall faster", "The rocket can be set to 9.8 m/s² too, so the speed of the fall tells you nothing.", "one-of-two"]],
            ["In the rocket, the floor comes up to both stones in the same direction, so their distance stays the same.", "On the Earth, down points to the center, and that isn't quite the same direction at the two walls.", `So the stones fall along lines that meet at the center of the Earth. On the way down they get closer by about ${near}.`],
            "A single box that speeds up can stand in for gravity only in a small region. That's why Einstein needed more, which was curved space and time.",
            "Take the extreme case, a box as wide as the Earth. A stone in Spain and one in New Zealand fall straight toward each other, and no single rocket could make them do that.",
          );
        },
        (r) => {
          const [name, Z] = r.pick([["uranium", 92], ["radium", 88], ["thorium", 90], ["californium", 98]] as const);
          return situation(
            `A nucleus of ${name} has ${Z} protons and falls apart sooner or later. A nucleus of carbon with 6 lasts forever. The nuclear force is far stronger than the electric one. Why doesn't it hold the large nucleus together too?`,
            ["Each proton is pushed by all the others, but held by only a few", `The nuclear force fades out within a neighbor or two. The electric push of all ${Z - 1} others reaches right across the nucleus.`],
            [["The nuclear force between two neighbors gets weaker in a large nucleus", "Between two neighbors it's as strong as ever. But a proton doesn't get more neighbors in a large nucleus, only more pushes.", "one-of-two"], [`Because ${name} is radioactive, and nuclei like that fall apart`, "That's only the name for nuclei that fall apart, and that's the thing we want to explain.", "name-for-cause"]],
            ["Follow one proton. It touches only a few neighbors, whether the nucleus is small or large, so the hold on it hardly grows.", `The electric force falls only as 1/r², so all ${Z - 1} other protons push on it.`, "With each proton you add, the push gains on the hold. Beyond lead, with 82 protons, no nucleus lasts forever."],
            "Neutrons help, because they hold without pushing. Large nuclei have about one and a half times as many neutrons as protons.",
            "Suppose both forces reached equally far. Then the stronger one would always win, and there could be nuclei as large as marbles.",
          );
        },
        situation(
          "A satellite compared how two different metals fall and found no difference down to a few parts in 10¹⁵. Why does it matter so much that gravity is exactly proportional to mass?",
          ["It suggests that gravity is something like a pseudo force", "A pseudo force has to be proportional to mass, because it comes only from how you're moving. For an ordinary force, that would be a strange coincidence."],
          [["It shows that heavy metals are pulled just as hard as light ones", "They aren't. Twice the mass is pulled twice as hard. What's the same is how quickly they fall.", "one-of-two"], ["It doesn't matter much, because every force is proportional to mass", "Most forces aren't. A magnet pulls on iron and leaves wood alone, and an electric force depends on the charge.", "rule-is-law"]],
          ["Mass does two jobs. It says how hard a thing is pulled, and how hard it is to get moving.", "Newton's laws don't tell us why the two should match exactly. But all things fall alike, so they do.", "In a box that's speeding up they match automatically, because nothing is really pulling. The floor comes up to everything.", "That led Einstein to think of gravity not as a pull but as the shape of space and time."],
          "One part in 10¹⁵ is like the width of a hair compared with the distance to the Sun.",
          "Electric forces show the contrast. Two balls with the same mass but different charges accelerate quite differently in the same field.",
        ),
        (r) => {
          const [ask, does, like] = r.pick([["a proton in a nucleus", "it has no exact place and no exact velocity", "like a marble in a bowl"], ["an electron in an atom", "it doesn't move along a track that you could draw", "like a planet around the Sun"]] as const);
          return situation(
            `Can you follow ${ask} with F = m a, step by step, the way we did with the planets?`,
            ["No, because it has no path that you could follow", `Something that small doesn't behave like a tiny ball, because ${does}. Without a path, acceleration has no meaning, and quantum mechanics takes over.`],
            [["Yes, if only we knew the forces well enough", "Knowing the forces wouldn't help. Acceleration only makes sense for something with a path, and it doesn't have one.", "rule-is-law"], [`Yes, because it runs around in there ${like}`, "That's a nice picture, but it isn't what experiments find. It would have to be at one exact place at each moment, and it isn't.", "rule-is-law"]],
            ["For F = m a you need to know where a thing is now and how fast it's moving.", `But ${ask} doesn't have an exact place and an exact velocity at the same time.`, "So people ask about energy instead: how much does it take to bring the parts this close together?"],
            "For a ball, a car or a planet, F = m a works almost perfectly.",
            "The heavier a thing is, the better it seems to follow a path. Even a grain of dust already does, to within a tiny part of its own size.",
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
        { value: 200, why: "You doubled the drag along with the speed. But the car now meets twice as much air each second, and it also hits that air twice as fast.", mistake: "forgot-the-square", work: ["2 × 100 = 200 N"] },
        { value: 4, why: "4 is the factor. You still have to multiply the 100 N by it.", mistake: "stopped-early", work: ["2² = 4"] },
        { value: 25, why: "You divided by the factor. But more speed has to give more drag.", mistake: "upside-down", work: ["100 / 4 = 25 N"] },
        { value: 900, why: "You squared the new speed itself. F = c v² also has a c in it, and we don't know that. So compare the two speeds instead.", mistake: "one-of-two", work: ["30² = 900"] },
      ],
      solution: ["From 15 to 30 m/s, the speed doubles.", "Each second the car meets twice as much air, and it throws that air forward twice as fast. That makes 2 × 2 = 4 times the drag.", "So the drag is 4 × 100 = 400 N.", "You can also do it the long way: c = 100 / 15² = 0.444, and 0.444 × 30² = 400 N."],
      sense: "Going from 54 to 108 km/h means four times the drag. That's the step from a country road to a highway, and you notice it in the fuel.",
    },
    // A box presses on the floor with 50 N. The sliding friction coefficient is 0.4.
    pqdmlf: {
      idea: "friction", level: 1,
      typed: [
        { value: 125, why: "You divided. But friction is only a fraction of the pressing force, so here it has to be less than 50 N.", mistake: "upside-down", work: ["50 / 0.4 = 125 N"] },
        { value: 196, why: "The 50 is already in newtons. You need the 9.8 only when you start with kilograms.", mistake: "unit-slip", work: ["50 × 9.8 = 490", "0.4 × 490 = 196 N"] },
        { value: 50, why: "That's how hard the box presses on the floor. The friction is only a fraction of it.", mistake: "stopped-early", work: ["50 N"] },
        { value: 30, why: "You subtracted the friction from the 50 N. But the 20 N you took away is the answer.", mistake: "stopped-early", work: ["50 − 20 = 30 N"] },
      ],
      solution: ["The coefficient tells you what fraction of the pressing force shows up as friction.", "The box presses with 50 N and the fraction is 0.4, so the friction is 0.4 × 50 = 20 N.", "It points against the sliding."],
      sense: "So it takes 20 N to keep the box sliding at a steady speed. Lifting it would take 50 N.",
    },
    // Now you lean on the same crate with only 30 N, and it stays put.
    d8h1xm: {
      idea: "friction", level: 2,
      options: [{ mistake: "answer-is-fixed", work: ["0.5 × 98 = 49 N"] }, null, { mistake: "still-means-nothing" }],
      solution: ["The crate stays put, so its velocity isn't changing, and the total force on it is zero.", "Only two forces act along the floor, your 30 N and the friction.", "So the friction is 30 N, in the other direction.", "The 49 N only tells you that friction can manage this. 30 is less than 49, so the crate holds."],
      sense: "Push with 10 N and the friction is 10 N. Let go and it's zero. Friction at rest always gives just what's needed.",
    },
    // A brick is dragged along a table, first on its large face, then on its narrow side.
    "1ywiozv": {
      idea: "touching", level: 2,
      options: [null, { mistake: "touch-by-eye" }, { mistake: "one-of-two" }],
      solution: ["Under a microscope both surfaces look like mountains, and they touch only at some of the peaks.", "The peaks get squashed until they can carry the weight, so how much really touches depends only on the weight.", "On the narrow side there are fewer peaks, but each one is pressed harder. In the end the same amount touches.", "With the same contact, you get the same friction."],
      sense: "Try it with a book and a rubber band. The band stretches about the same whether the book lies flat or stands on its edge.",
    },
    // You set a book on a table. How does the table know to push up with exactly the book's weight?
    cpkmjn: {
      idea: "springs", level: 2,
      options: [{ mistake: "answer-is-fixed" }, null, { mistake: "still-means-nothing" }],
      solution: ["At first the table hardly pushes at all, so the book sinks a tiny bit.", "That squeezes the atoms of the table closer together, and squeezed atoms push back, like a stiff spring.", "The deeper it sinks, the harder they push, until the push matches the weight.", "Now the total force is zero, and the book stays there."],
      sense: "A table with a stiffness of 200,000 N/m sinks 0.05 mm under a 1 kg book. You can't see that, but a beam of light bouncing off a mirror can show it.",
    },
    // One charge makes a field of 30 N/C to the east and another makes 40 N/C to the north.
    zfs0qf: {
      idea: "field", level: 2,
      typed: [
        { value: 140, why: "You added the two fields like plain numbers. But they're at a right angle, so the sum is smaller than that.", mistake: "directions-dropped", work: ["30 + 40 = 70 N/C", "2 × 70 = 140"] },
        { value: 50, why: "50 N/C is the field at this place. To get the force, multiply it by the charge.", mistake: "field-is-force", work: ["√(30² + 40²) = 50"] },
        { value: 70, why: "You added the fields like plain numbers, and you haven't used the charge yet.", mistake: "directions-dropped", work: ["30 + 40 = 70"] },
        { value: 80, why: "You used only the stronger field. The other charge pushes too.", mistake: "one-of-two", work: ["2 × 40 = 80"] },
        { value: 25, why: "You divided by the charge. But twice the charge has to feel twice the force.", mistake: "upside-down", work: ["√(30² + 40²) = 50", "50 / 2 = 25"] },
      ],
      solution: ["Each charge makes its field as if the other weren't there, and the two add as arrows.", "They're at a right angle: √(30² + 40²) = √2,500 = 50 N/C.", "The force is the charge times the field, and 2 millionths of a coulomb times 50 N/C is 100 millionths of a newton."],
      sense: "You can also find the two forces first, 60 and 80, and add those: √(60² + 80²) = 100. It's the same.",
    },
    // The field between the plates is made twice as strong, and the electrons come twice as fast.
    "997skk": {
      idea: "beam", level: 2,
      typed: [
        { value: 3.5, why: "You let the two changes cancel. They would if the time came in only once. But the sideways distance goes with t², so half the time leaves a quarter.", mistake: "forgot-the-square", work: ["3.5 × 2 / 2 = 3.5 mm"] },
        { value: 7, why: "You counted the stronger field but not the shorter time.", mistake: "one-of-two", work: ["3.5 × 2 = 7 mm"] },
        { value: 0.88, why: "You counted the shorter time but not the stronger push.", mistake: "one-of-two", work: ["3.5 / 4 = 0.88 mm"] },
        { value: 28, why: "Faster electrons get out of the field sooner, so the speed has to make the distance smaller, not larger.", mistake: "upside-down", work: ["3.5 × 2 × 4 = 28 mm"] },
      ],
      solution: ["The sideways distance is ½ a t².", "Twice the field means twice the force, so a is twice as large.", "Twice the speed means half the time between the plates, so t² is a quarter.", "Together: 2 × 1/4 = 1/2. Half of 3.5 mm is about 1.8 mm."],
      sense: "To get back to 3.5 mm at twice the speed, the field would have to be four times as strong, not twice.",
    },
    // In a car turning left, your bag slides to the right across the seat.
    "16utcah": {
      idea: "source", level: 1,
      options: [{ mistake: "pseudo-is-real" }, { mistake: "pseudo-is-real" }, null],
      solution: ["Ask what's touching the bag. Only the seat is, with a little friction. Nothing pushes the bag to the right.", "The bag was going straight ahead, and with so little friction it nearly keeps doing that.", "The car turns left, so the seat slides away to the left under the bag. From inside, it looks as if the bag slid to the right."],
      sense: "When the bag reaches the door, the door pushes it to the left. That's the first strong push it gets, and from then on it turns with the car.",
    },
    // A fish tank 40 cm long stands in a van that speeds up steadily at 2.5 m/s².
    "197gifz": {
      idea: "tilted-down", level: 2,
      typed: [
        { value: 160, why: "The slope is upside down. That would be a wall of water, and speeding up less would make it even higher.", mistake: "upside-down", work: ["10 / 2.5 = 4", "40 × 4 = 160 cm"] },
        { value: 5, why: "That's how far the water at the back rises above its old level. It sinks just as far at the front, so the difference between the ends is twice that.", mistake: "one-of-two", work: ["20 × 2.5 / 10 = 5 cm"] },
        { value: 2.5, why: "That's the rise for every 10 cm of length. The tank is 40 cm long.", mistake: "stopped-early", work: ["2.5 cm for every 10 cm"] },
        { value: 0.25, why: "0.25 is the slope. You still have to multiply it by the length of the tank.", mistake: "stopped-early", work: ["2.5 / 10 = 0.25"] },
        { value: 8, why: "You added the two pulls like plain numbers. They're at a right angle, and the slope compares one with the other.", mistake: "directions-dropped", work: ["10 + 2.5 = 12.5", "40 × 2.5 / 12.5 = 8 cm"] },
      ],
      solution: ["Inside the van, two pulls act on every kilogram of water: 10 N down and 2.5 N backward.", "The surface is at a right angle to their sum, so it rises 2.5 cm for every 10 cm toward the back. That's the slope A / g = 0.25.", "Over 40 cm that makes 0.25 × 40 = 10 cm."],
      sense: "With 5 cm of free glass above the water, it just stays in, because it rises 5 cm at the back and sinks 5 cm at the front.",
    },
    // A helium balloon floats on a string in a car with all windows shut. The car speeds up forward.
    uo5elg: {
      idea: "tilted-down", level: 3,
      options: [{ mistake: "one-of-two" }, { mistake: "old-down" }, null],
      solution: ["Seen from inside, there's an extra pull backward on everything, so down points to the floor and a little to the back.", "The air is heavier than the helium. It follows the new down and crowds together a bit at the back.", "A balloon in air always goes away from down. In a parked car that's up, and now it's up and forward.", "So the balloon leans forward, in the direction the car is speeding up."],
      sense: "A bubble in a bottle of water does the same thing. Push the bottle forward, and the bubble runs ahead.",
    },
  },
};
