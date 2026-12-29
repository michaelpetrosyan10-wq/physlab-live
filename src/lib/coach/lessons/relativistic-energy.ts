/** The coach for "Mass and energy". See README.md in the folder above. */
import { tooClose } from "../build";
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE } from "../write";

const mistakes: Mistake[] = [
  {
    id: "all-is-relative", habit: "limits", name: "Called every motion relative",
    thinking: "\"Everything is relative\" is the one line everybody remembers from Einstein. If you take it at its word, you can't find out anything about motion from the inside, and two travelers always have to find the same thing.",
    why: [
      "Sit on a swivel chair, shut your eyes and let a friend spin you. You know it right away, because your arms get pulled outward, and nobody has to tell you what you're spinning compared with. You'd notice a bus braking hard with a blindfold on, too.",
      "The principle only talks about one kind of motion, steady and in a straight line. Spinning, braking and turning back aren't that kind, so you can detect them from the inside.",
    ],
    fix: "First ask what kind of motion it is. Only steady motion in a straight line is hidden from every experiment on board.",
    always: "Steady and straight is hidden. Spinning, braking and turning back aren't.",
  },
  {
    id: "speed-can-be-felt", habit: "everyday", name: "Thought you can detect speed from inside",
    thinking: "In a car or a train you always know you're moving. It hums and shakes, the wind blows, and trees go by. So it seems that speed itself is something you can feel.",
    why: [
      "Think about what you're really noticing. The shaking comes from bumps in the road, the wind comes in through an open window, and the trees are outside. On a smooth flight at night all of that is gone, and at 900 km/h you can pour water into a cup just as you do in your kitchen.",
      "Right now you're riding with the Earth around the Sun at 30 km every second. You've never felt it, and no instrument in a closed room has ever detected it.",
    ],
    fix: "Ask what would happen differently inside. A bump, a curve or a stop does something, but a steady speed does nothing at all.",
    always: "I feel bumps and changes, never the speed itself.",
  },
  {
    id: "one-time-for-all", habit: "everyday", name: "Used one time for everybody",
    thinking: "All your life clocks have agreed, whether it's yours, the one at the station, or a friend's in another city. So it's natural to think that time runs the same for everyone, and that an hour is an hour wherever you spend it.",
    why: [
      "They agree because everything around you is slow. At the speed of an airliner, a clock takes about 90,000 years to fall one second behind, so nobody is going to notice that at the gate.",
      "With fast things you can't miss it. A muon at rest lasts about 2 millionths of a second, but in a ring at 99.94% of light speed muons lasted 29 times longer by the clocks in the hall. Every laboratory with fast particles has to take this into account.",
    ],
    fix: "For each time, say whose clock it's from. The factor between a moving clock and yours is 1/√(1 − v²).",
    always: "Next to every time, write whose clock it is.",
  },
  {
    id: "news-is-late", habit: "viewpoint", name: "Forgot that the news takes time",
    thinking: "In a room you see things the moment they happen, so seeing and happening feel like the same thing. Here you treated something far away as if you could see it right away, too.",
    why: [
      "Watch someone far away hammering a post. You see the hammer come down, and you hear the knock later, because sound takes time. So does light. From the Sun it takes 8 minutes, and from 4 light-years away it takes 4 years.",
      "So when a ship is flying away, its flashes reach us late, and each one is later still because it starts from farther out. And by the time we see the ship turn around, it turned long ago.",
    ],
    fix: "Give every event two times, when it happens and when its light gets here. The second one is a year later for every light-year of distance.",
    always: "We see it one year late for every light-year.",
  },
  {
    id: "plain-adding", habit: "limits", name: "Just added the speeds",
    thinking: "When you walk forward in a moving train, your speed and the train's speed add up. That has always worked, with trains, boats and moving walkways, so you did the same thing here.",
    why: [
      "Shine a lamp forward from a ship at half of light speed. Just adding gives 1.5 for its light. But people have timed the light from particles that were themselves going nearly as fast as light, and it always came at 1.",
      "Just adding assumes that rulers and clocks on board are the same as ours, and they aren't. For a walk in a train the error is about one part in two million billion, so nobody could ever have noticed.",
    ],
    fix: "Add the two speeds, then divide by 1 plus their product.",
    always: "For fast speeds, add them and divide by 1 plus their product.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Got a direction backward",
    thinking: "You had the right pieces, but one of them went in backward, away instead of toward, or forward instead of backward. In words the two look so much alike that a sign flips easily.",
    why: [
      "Try an extreme case. Suppose the crew fires a probe backward exactly as fast as the ship flies forward. For us it has to stand still. If your sign makes it faster than the ship, the sign is backward.",
      "Flashes work the same way. When something is leaving, each flash has farther to go than the last, so they come in rarely. When it's coming toward you, they come in thick and fast.",
    ],
    fix: "Choose which direction is plus, and give every speed its sign before you put it into a formula.",
    always: "Forward is plus, backward is minus, and every speed gets a sign.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One piece of the story caught your eye, and you worked with that. But another piece is just as real and easier to miss, like the trip home, the ship's own motion, the other particle, or the momentum that has to keep going.",
    why: [
      "Throw a ball across a flying ship. It moves across, but it's also moving along with the ship. If it weren't, it would get left behind and hit the back wall right away.",
      "It's the same in a crash. The energy, the momentum and both of the things that hit have to be counted, before and after. If you leave one out, the totals don't match, so that's a good way to check yourself.",
    ],
    fix: "Before you calculate, list everything that takes part. Then make sure each item shows up in your work.",
    always: "List all the pieces first, and check each one off at the end.",
  },
  {
    id: "speed-tells-all", habit: "limits", name: "Went by the speed alone",
    thinking: "With bicycles, balls and cars, speed tells you everything. More energy means more speed, and if the speed stays the same, nothing is growing. That's what the old formulas m v and ½ m v² say, and they've always been good enough.",
    why: [
      "In the 1960s people sped up electrons with more and more volts and then timed them. For 4.5 million volts Newton's formula promises more than 4 times the speed of light. They came in just below 1. But when they were stopped, they gave off all the heat that the 4.5 million volts had paid for.",
      "So near light speed the speed hardly changes anymore, while energy and momentum keep growing without limit. None of the push is lost.",
    ],
    fix: "Work with energy and momentum, which both have the factor 1/√(1 − v²) in them. Find the speed at the very end.",
    always: "Near light speed, follow the energy and momentum, not the speed.",
  },
  {
    id: "rest-energy", habit: "names", name: "Mixed up two energies",
    thinking: "A moving particle has a total energy and a kinetic energy, and the two are easy to confuse. With a ball the kinetic energy is the only one you ever talk about, so one easily ends up in the other's place.",
    why: [
      "An electron has energy even at rest. When it meets its antiparticle and both of them vanish, 0.511 MeV of light comes out for each one, even though neither was moving. That's the store m c².",
      "So a particle with a kinetic energy of 1 m c² has a total of 2 m c². If you take the 1 for the total, you get a particle at rest, when it's really flying at 87% of light speed.",
    ],
    fix: "Write down: total energy = m c² + kinetic energy. Then mark the one you have and the one you're asked for.",
    always: "For every energy, ask whether the m c² is in it.",
  },
  {
    id: "mass-is-stuff", habit: "everyday", name: "Took mass for an amount of stuff",
    thinking: "One kilogram of clay plus another kilogram of clay makes two kilograms. It always works in the kitchen and at the store. So mass seems to count the stuff, and heat, motion and light don't seem to weigh anything.",
    why: [
      "Compare one helium atom with the four hydrogen atoms it can be made from. The helium is 0.7% lighter, and that's been measured very precisely. If mass counted stuff, nothing could be missing.",
      "Your scale can't show you this, because c² is so huge. All the heat in a full bathtub weighs less than a millionth of a gram.",
    ],
    fix: "Think of mass as all the energy a thing has when it's at rest, divided by c². Heat, motion inside and wound-up springs all count.",
    always: "Mass counts all the energy inside, not the pieces.",
  },
  {
    id: "energy-from-nothing", habit: "cause", name: "Let energy appear or vanish",
    thinking: "Something shines, or something loses energy, and you can't see where the energy comes from or where it goes. Then it feels as if it was made on the spot, or used up.",
    why: [
      "People have been keeping track of energy for nearly two hundred years, and it has always added up. Around 1930 a little seemed to be missing when certain atoms decayed. But it wasn't lost. A new particle, the neutrino, was carrying it away.",
      "So when you see a bright light, ask what there's less of now. In the Sun it's mass, 4 million tonnes of it every second.",
    ],
    fix: "Write down everything before and everything after, with m c² for every mass. Then look for what changed.",
    always: "If something gained energy, ask what lost it.",
  },
  {
    id: "power-left-out", habit: "scaling", name: "Left out a square or a root",
    thinking: "You knew what goes into the formula, but a square or a root got lost along the way. In daily life most things grow in step with each other, so the plain number doesn't feel wrong.",
    why: [
      "With c it makes a gigantic difference. c is 3 × 10⁸, and c² is 9 × 10¹⁶. Without the square, a kilogram of anything would hold only 300 million joules, about what you get from ten liters of gasoline.",
      "For clocks, try half of light speed. Its square is 0.25, which leaves 0.75, and the root of that is 0.87. So the clock loses 13%. Without the root it would lose 25%, and without the square too, it would lose half.",
    ],
    fix: "Write down the formula with its squares and its root before you put in any numbers.",
    always: "Square first, then subtract, and take the root last.",
  },
  {
    id: "squares-not-sums", habit: "adding", name: "Added where squares belong",
    thinking: "You had two numbers that belong together, so you added or subtracted them the way you would with prices. For two energies of the same kind that's right, so it felt right here too.",
    why: [
      "Walk 4 steps east and then 3 steps north, and you're 5 steps from where you started, not 7. Things at a right angle combine by Pythagoras.",
      "Rest energy and p c combine the same way. With m c² = 3 and p c = 4, the energy is 5. If it were 7, a bit of momentum would give a slow stone as much energy as it gives to light. But when you give a heavy stone a push, it gets hardly any.",
    ],
    fix: "Square both, add or subtract the squares, and take the root at the end.",
    always: "At a right angle, or for m c² and p c: squares first, root last.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you do need it. But it's a number from halfway through, and after some work any number starts to feel like the answer.",
    why: [
      "Say two lumps of clay make one of 2.5 kg, and half a kilogram of that is heat. Both numbers are right, but they answer different questions.",
      "Or take a traveler at 0.6 of light speed. The factor between the clocks is 1.25, but that isn't a number of years. You have to use it on the 10 years on Earth before it tells you something about her: she ages 8 years.",
    ],
    fix: "Say in words what your number is, with its unit. Then check that against the last sentence of the question.",
    always: "Say what your number is, then read the last sentence again.",
  },
  {
    id: "upside-down", habit: "sums", name: "Flipped the fraction",
    thinking: "You had the right numbers, but you multiplied where you should divide, or the fraction got flipped. Nothing in the formula warns you when that happens.",
    why: [
      "So let the story warn you. A traveler's clock runs slow, so she has to come home with fewer years than her brother, never more. If your factor makes her the older one, it's upside down.",
      "Or try an extreme. Near light speed a traveler hardly ages at all, while the ship's momentum grows without limit. So one answer has to go toward zero and the other has to get huge.",
    ],
    fix: "First say in words whether the answer should come out larger or smaller. Then decide whether to multiply or divide.",
    always: "Decide first if it's larger or smaller, then calculate.",
  },
  {
    id: "lost-units", habit: "units", name: "Lost a unit or some zeros",
    thinking: "Your method was right, but a unit slipped, or a percent went in as a whole number, or a few zeros got lost. Nobody has a feel for numbers like 9 × 10¹⁶, so nothing looked wrong.",
    why: [
      "A gram of mass gives 9 × 10¹³ joules, which is about what a large power plant makes in a day. A kilogram would keep it running for nearly three years. If both come out the same, you've lost a unit.",
      "And a percent is one part in a hundred. So 0.7% of a kilogram is 7 grams, not 0.7 kilograms.",
    ],
    fix: "Turn everything into kilograms, meters, seconds and joules before you start, and keep the power of ten next to each number.",
    always: "Kilograms and joules first, and count the zeros twice.",
  },
];

/** The root √(1 − v²), with v as a share of light speed. */
const S = (v: number) => Math.sqrt(1 - v * v);
const add = (a: number, b: number) => (a + b) / (1 + a * b);
/** How many times rarer the yearly flashes of something come in while it flies away at v. These factors multiply when speeds are put together, which gives a second way to every answer. */
const rare = (v: number) => Math.sqrt((1 + v) / (1 - v));
const fromRare = (k: number) => (k * k - 1) / (k * k + 1);
/** Where and when something is for us, if the ship finds it at X, Y at its time T. */
const ours = (v: number, X: number, Y: number, T: number) => ({ x: (X + v * T) / S(v), y: Y, t: (T + v * X) / S(v) });
const rootLine = (v: number) => `1 − ${num(v)}² = ${num(1 - v * v, 4)}, and the root of that is ${num(S(v), 4)}.`;
/** "1 year", "1.25 years": it goes by the number that is written. */
const of = (n: number, word: string) => `${num(n)} ${num(n) === "1" ? word : `${word}s`}`;
/** Adds up v dp while the momentum grows from p1 to p2, both in units of m c: the energy that the pushing puts in. */
const pushing = (p1: number, p2: number, steps = 4000) => {
  let sum = 0;
  const d = (p2 - p1) / steps;
  for (let i = 0; i < steps; i++) { const p = p1 + (i + 0.5) * d; sum += Math.cos(Math.atan2(1, p)) * d; }
  return sum;
};
const C = 3e8, C2 = 9e16;
/**
 * A problem is no good when its likeliest mistake comes out next to the right answer: somebody who made it would be told "right".
 * Such numbers are thrown away, and new ones are drawn.
 */
const telling = (made: Made | null): made is Made => !!made && !made.wrong.slice(0, 2).some((w) => tooClose(made.right.value, w.value));
/** The wrong work ends in the very number that was typed. Where its last line is still in joules or kilograms, one more line says so. */
const endsAsTyped = (made: Made): Made => {
  if (!made.typed) return made;
  const { unit } = made.typed;
  const say = (n: string) => (unit === "%" ? `${n}%` : unit.startsWith("× ") ? `${n}, in units of ${unit.slice(2)}` : `${n} ${n === "1" ? unit.replace(/s$/, "") : unit}`);
  const has = (line: string, x: number) => [3, 4, 5, 6].some((digits) => new RegExp(`(?<![\\d.,])${num(x, digits).replaceAll(".", "\\.")}(?!\\d)`).test(line));
  return { ...made, wrong: made.wrong.map((w) => (!w.work || w.value === 0 || has(w.work.at(-1)!, w.value as number) ? w : { ...w, work: [...w.work, `That comes to ${say(num(w.value as number))}`] })) };
};

const ideas: Idea[] = [
  {
    id: "from-inside", name: "What you can detect from inside", concept: true,
    spot: "Someone sits in a closed cabin, or two travelers compare themselves. The question is what they can find out without looking outside, or whether the two are really alike.",
    teach: [
      "Carry a full bowl of soup across a room. While you walk steadily, the soup stays level. When you start, it climbs up the back of the bowl, when you stop it climbs up the front, and when you go around a corner it climbs up the outside. The soup can't see the room at all, and still it shows every change in your motion.",
      "What it never shows is how fast you're walking. That's the principle of relativity. Trade the soup for a clock, a magnet or a lamp, and it's still true that nothing in a closed cabin can tell how fast it's gliding. \"How fast?\" doesn't even have an answer until you say compared with what.",
      "This isn't a play on words. You can easily imagine a world with a built-in speedometer, and people have looked for one with better and better instruments. Our world doesn't have one, and we know that from measuring.",
      "So sort the motions. If it's steady and straight, it's hidden, and two people who move like that are alike in every way. If you spin, brake or turn back, you can feel it, and you don't have to find the same thing as someone who didn't.",
    ],
    plan: [
      "Is the motion steady and in a straight line the whole time?",
      "If it is, nothing inside can detect it, and neither of two such travelers is special.",
      "If it spins, curves, brakes or speeds up, look for what that does inside, like a ball that drifts or a lamp that hangs at a slant.",
      "If you're comparing two people, ask whether they both had the same kind of motion.",
    ],
    say: {
      ask: "A friend says: \"Einstein showed that everything is relative, so everything is a matter of opinion.\" What do you say?",
      points: ["Only steady motion in a straight line can't be detected from inside", "Spinning, braking and turning around can be", "When clocks are compared side by side, everyone agrees on the result", "We know this from experiments, not from thinking alone"],
      model: "What he showed is much more precise. If you glide steadily in a straight line, no experiment on board can tell you how fast. But that's only one kind of motion. If you spin or turn around you can feel it, and nobody can argue that away. And when two travelers meet again and compare their clocks, everyone sees the same two numbers. So it's not a matter of opinion at all, and we only know it because people measured it.",
    },
    step: "What the principle really says",
    before: { lesson: "special-relativity", what: "the train with the blinds down, and the two rules that everything else comes from" },
    make: fromCases({
      1: [
        (r) => {
          const [place, v, space] = r.pick([["an airplane flying at 900 km/h", "900 km/h", false], ["a train going 200 km/h with the blinds down", "200 km/h", false], ["a ship drifting between the stars at 30 km a second", "30 km a second", true], ["a ship gliding between the stars at half the speed of light", "half the speed of light", true]] as const);
          const test = r.pick(space ? ["throw a ball to a friend", "let a coin float next to you", "let a weight bounce on a spring", "listen to your own pulse"] : ["pour water into a cup", "drop a coin", "let a pendulum swing", "throw a ball straight up", "watch a candle burn"]);
          return {
            question: `You're in ${place}, moving steadily straight ahead without any shaking. You ${test}. How does that go, compared with the same cabin at rest?`,
            right: ["Exactly the same", "Steady motion in a straight line doesn't change anything that happens inside."],
            wrong: [["A little differently, and a good instrument could read the speed from it", `Everything in the cabin is already going at ${v}, and so are you. Nothing gets left behind, so there's nothing to measure.`, "speed-can-be-felt"], ["Differently, but only if the cabin is very fast", "The principle has no speed limit. Steady motion is hidden no matter how fast it is.", "speed-can-be-felt"]],
            solution: ["First ask what kind of motion this is. It's steady and in a straight line.", "The principle says that no experiment on board can detect that kind of motion.", "So whatever you try, it goes just as it would in a cabin at rest."],
            sense: "On a smooth flight you can play cards just like at home. You only notice the takeoff, the landing and the bumps.",
            because: "The cabin has no speed of its own. Someone flying along next to it would say it's at rest, and what happens inside can't depend on who's looking in.",
          };
        },
        (r) => {
          const [thing, sign] = r.pick([["the ship spins", "a ball you let go drifts over to the wall"], ["the ship fires its engine", "a ball you let go falls toward the tail"], ["the ship is flying around a curve with its engine on", "a ball you let go drifts to one side"]] as const);
          return {
            question: "You wake up in a closed ship, far away from every star. You let go of a ball next to you and watch it. Which of these can it tell you?",
            right: [`Whether ${thing}`, `In that case ${sign}. That isn't steady motion in a straight line, so you can detect it.`],
            wrong: [["How many kilometers the ship goes in a second", "The ball has the same speed as the ship, so it stays next to your hand. You can't detect a steady speed.", "speed-can-be-felt"], ["Nothing about motion at all, because all motion is relative", `That goes too far. If ${thing}, ${sign}. Only steady motion in a straight line is hidden.`, "all-is-relative"]],
            solution: ["Go through the motions one at a time.", "If the ship glides steadily, the ball glides along with it and stays next to you, so you learn nothing.", `But if ${thing}, ${sign}, and you can see that without a window.`],
            sense: "Your own body works like that ball, and that's why you can feel a curve in the dark.",
            because: "On its own, the ball flies straight on. So if it leaves its place next to you, it's the ship that changed its motion.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} wants to sum up the principle of relativity in one sentence. Which one gets it right?`,
            right: [r.pick(["No experiment inside a closed cabin can detect steady motion in a straight line", "In a cabin that glides steadily in a straight line, everything goes as it does at rest"]), "It's precise. It covers one kind of motion and every experiment there is."],
            wrong: [[r.pick(["Everything is relative", "No motion of any kind can be detected from inside"]), "That claims too much. Spinning and braking are easy to detect from inside.", "all-is-relative"], [r.pick(["A steady speed can be detected from inside if your instruments are good enough", "Slow steady motion is hidden, but you can detect a really high speed from inside"]), "People have tried with better and better instruments, and nobody has ever detected a steady speed, not even the Earth's 30 km a second.", "speed-can-be-felt"]],
            solution: ["Test each sentence on an example. You can feel a spinning chair with your eyes shut, so not every motion is hidden.", "On a smooth flight water pours just like at home, at any speed. So steady speed is hidden.", "The right sentence has to get both of these right."],
            sense: "You can test a precise rule, and people have tested this one. You can't test a slogan.",
            because: "It's the only one of these sentences that fits both the swivel chair and the smooth flight.",
          };
        },
        (r) => {
          const [move, feel] = r.pick([["the train brakes", "Your body keeps going at the old speed, and something has to hold you back"], ["the train takes a sharp curve", "Your body keeps going straight, and the wall has to push you around the curve"], ["the train starts moving", "Your body stays where it is until the seat pushes you along"]] as const);
          return {
            question: `You're dozing in a train with the blinds down. How can you tell that ${move}?`,
            right: ["You feel a push, because the velocity is changing", `${feel}. You can detect a change of motion from inside.`],
            wrong: [["You can't tell, because motion is always relative", "Only steady motion in a straight line is hidden, and this isn't that kind of motion.", "all-is-relative"], ["You can feel that the speed is different from before", "Every steady speed feels like every other. You notice the change while it's happening, and nothing afterward.", "speed-can-be-felt"]],
            solution: ["Before and after, the train may be gliding steadily, and then you can't detect anything.", `In between, ${move}, and that's a change in velocity.`, `${feel}. That's what you notice.`],
            sense: "A full cup of tea on the table notices it too, and spills.",
            because: "A lamp on a cord hangs straight down at every steady speed. It only swings to a slant while the velocity is changing.",
          };
        },
      ],
      2: [
        (r) => {
          const [place, what] = r.pick([["At the South Pole", "once around in a day"], ["In a tall hall in Paris", "once around in about a day and a third"], ["In a museum in Chicago", "once around in about a day and a half"]] as const);
          return {
            question: `${place} a heavy ball swings on a very long wire. Nothing pushes it sideways, and yet the line of its swing slowly turns over the floor, ${what}. What does that show?`,
            right: ["The floor is turning under it, and so is the Earth", "Nothing pushes the ball sideways, so it has no reason to turn. It must be the floor."],
            wrong: [["Some force that nobody has found is pushing the ball around", "You don't need a new force. You left out the floor, and it's turning along with the Earth.", "one-part-only"], ["Nothing, because turning is only relative too", "Turning isn't steady motion in a straight line, so you can detect it in a closed hall without looking at the stars.", "all-is-relative"], ["The Earth is flying fast through space", "That motion is very nearly steady, so it does nothing to the pendulum. What you're seeing is the spin.", "speed-can-be-felt"]],
            solution: ["Nothing pushes the ball sideways, so its swing has no reason to turn.", "But the line does turn over the floor, so it must be the floor that's moving.", "The floor is attached to the Earth. So the Earth is spinning, and you can see it in a closed hall."],
            sense: "The first of these pendulums hung in Paris in 1851, and crowds came to see the Earth turn.",
            because: "At the equator the floor gets carried along but doesn't turn around under the ball, and there the line stays where it is.",
          };
        },
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), v = r.pick(["0.3", "0.5", "0.6", "0.9"]);
          return {
            question: `Two ships glide past each other between the stars, engines off, at ${v} of light speed. ${a} in one ship says, "I'm at rest and you're moving." ${b} in the other says the same thing. Who is right?`,
            right: ["Both of them, each as seen from their own ship", "They're both gliding steadily in a straight line, and no experiment can choose between them."],
            wrong: [["Only one of them, and a good experiment on board would show who", "There's no such experiment. Whatever they try on board comes out just as it would at rest.", "speed-can-be-felt"], ["Neither one, because you can't say anything about motion", "You can say quite a lot. Each one is moving compared with the other, and they agree on how fast.", "all-is-relative"]],
            solution: ["Both engines are off, so both ships are moving steadily in a straight line.", "You can't detect that from inside, so each of them can say their own ship is at rest.", `What they agree on is how fast one ship moves compared with the other. Both say ${v} of light speed.`],
            sense: "Maybe you've sat in a train at the station when the one next to it started to move. For a moment you can't tell which one it is.",
            because: "Swap the two ships in the story, and not a word of it changes. So nothing in it can tell them apart.",
          };
        },
        (r) => {
          const [who, sees] = r.pick([["a crew member lets go of an apple near the outer wall", "they see the apple curve away and land on the wall"], ["a crew member throws a ball straight at a friend across the middle", "they see the ball miss and curve off to the side"]] as const);
          return {
            question: `A round space station spins, so people can stand on the inside of its outer wall. In the station ${who}, and on board ${sees}. What does someone outside see, who isn't spinning?`,
            right: ["It flies straight, while the station turns around it", "Nothing is touching it, so it goes straight. It's the walls that turn."],
            wrong: [["It flies along the same curve, because a path is a path", "You only see the curve on board. From a cabin that's turning, even a straight line looks curved.", "all-is-relative"], ["It stays at rest, because in space nothing falls", "It had the speed of the hand that held it, and it keeps that speed. So it flies steadily on in a straight line.", "one-part-only"]],
            solution: ["Once it leaves the hand, nothing pushes or pulls on it.", "So from outside it moves in a straight line at a steady speed.", "The people on board are turning with the station, and that makes the straight line look curved. It's also how they can tell they're spinning."],
            sense: "Try drawing a straight line on a sheet of paper while the paper turns. Your pencil goes straight, but the line on the paper is curved.",
            because: "If it really curved, something would have to pull it sideways, and once it's let go there's nothing that could.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} says, "Of course you can't detect steady motion from inside. You don't need an experiment for that, only logic." What's the best answer?`,
            right: ["Logic also allows a world where you can detect it, so people had to test it", "Space could have been full of something at rest, and then you could measure every speed against it. People looked for it and found nothing."],
            wrong: [["That's right, since motion always means motion compared with something", "That part is just what the word means. But the principle says no experiment at all can detect steady motion, and that could have turned out false.", "all-is-relative"], ["It's wrong anyway, because you can detect very fast motion from inside", "Nobody has ever detected a steady speed from inside, no matter how fast.", "speed-can-be-felt"]],
            solution: ["Imagine that space is full of something at rest, like still air. Then a ship could measure the wind and know how fast it's going.", "There's nothing illogical about a world like that. People even expected ours to be one.", "They used light to look for the wind, very carefully, and there wasn't any. So we believe the principle because of the tests."],
            sense: "The famous test of 1887 could have detected a wind of only a quarter of the Earth's 30 km a second, and it found nothing.",
            because: "If the statement couldn't turn out false, there'd be nothing to test. But people spent decades building instruments to test this one.",
          };
        },
        (r) => {
          const [lean, happened, turned, cause] = r.pick([
            ["toward the front", "The train braked", "The train gained speed", "The ceiling slowed down, and the lamp kept going ahead"],
            ["toward the back", "The train gained speed", "The train braked", "The ceiling sped up, and the lamp got dragged along behind it"],
            ["to the left", "The train went around a curve to the right", "The train went around a curve to the left", "The ceiling turned to the right, and the lamp kept going straight"],
          ] as const), secs = r.pick([10, 20, 30]);
          return {
            question: `In a train with the blinds down, a lamp hangs from the ceiling on a cord. For an hour it hangs straight down. Then it leans ${lean} for ${secs} seconds, and after that it hangs straight again. What happened?`,
            right: [happened, `${cause}. The lamp shows changes in the motion, and nothing else.`],
            wrong: [[`The train went faster than usual for ${secs} seconds`, "At any steady speed the lamp hangs straight. It only leans while the velocity is changing.", "speed-can-be-felt"], ["There's no way to tell without looking outside", "There is. Only steady motion in a straight line is hidden, and while the lamp was leaning, the motion wasn't like that.", "all-is-relative"], [turned, "Then it would lean the other way. The lamp always lags behind the change.", "wrong-way"]],
            solution: ["The lamp hung straight for an hour, so for that hour the motion was steady and in a straight line. The lamp can't tell you how fast it was.", `Then it leaned ${lean}, so the velocity was changing.`, `${cause}. So ${happened.toLowerCase()}.`, "Now it hangs straight again, so the motion is steady once more, but with a new speed or a new direction."],
            sense: "Watch the handles hanging from the ceiling of a bus. They swing when it brakes, turns or starts moving.",
            because: "Try it with a key on a string while you walk. It hangs straight as long as you keep going steadily, and swings away whenever you change something.",
          };
        },
      ],
      3: [
        (r) => {
          const [a, b] = r.some(PEOPLE, 2);
          return {
            question: `${a} flies to a star and back at high speed, while the other twin, ${b}, stays home. ${a} says, "For me it was the Earth that flew away and came back, so ${b} must be the younger one." What's wrong with that?`,
            right: [`${a} turned around on the way and felt it, and ${b} didn't`, "The principle only makes two people alike if they both move steadily in a straight line the whole time."],
            wrong: [["Nothing. Each twin is younger, as seen by the other one", "While they glide, each of them does find that the other's clock runs slow. But when they stand side by side, they can't both be the younger one.", "all-is-relative"], ["They both end up the same age, because all motion is relative", "Then the trip would leave no trace. But clocks that were flown around the world came home with a different reading from the ones that stayed.", "all-is-relative"], [`${b} is younger, because the Earth is so much heavier than the ship`, "It doesn't matter how heavy things are. What counts is who changed their motion.", "one-part-only"]],
            solution: ["The principle makes them alike only if both move steadily in a straight line the whole time.", `${b} did. But ${a} had to stop and head back home, pressed into the seat.`, `So the two stories aren't mirror images, and ${a} is allowed to be younger. In fact, ${a} is.`],
            sense: "People have flown clocks around the world and put them next to clocks that stayed. The readings differ by the amount they should.",
            because: "Count the yearly flashes that each one gets from the other. The traveler gets the slow ones for half of the trip, while the twin at home gets them for much more than half.",
          };
        },
        (r) => {
          const v = r.pick(["0.6", "0.8", "0.9"]), [a, b] = r.some(PEOPLE, 2), T = r.pick([4, 6, 10]);
          return {
            question: `The twins ${a} and ${b} fly off at the same moment in opposite directions, both at ${v} of light speed. After ${T} years by their own clock, each one turns around and flies home just as fast. Who is younger when they meet?`,
            right: ["Neither one, they're the same age", "The two trips are mirror images, so nothing makes one twin different from the other."],
            wrong: [["Each one finds that the other is younger", "While they glide, each of them does find that the other's clock runs slow. But when they're side by side, they're both reading the same two clocks.", "all-is-relative"], [`${a}, because ${b} was moving away from ${a}`, `You could say the same thing with the names swapped, so it can't decide anything.`, "one-part-only"]],
            solution: ["Watch them from the Earth. Both clocks run slow by the same factor, on the way out and on the way back.", "Both trips are equally long and equally fast, so both clocks end up with the same reading.", "Twins only come out different when their trips are different, and here they aren't."],
            sense: "They're both younger than a brother or sister who stayed home the whole time.",
            because: `By their own clocks they were each away for 2 × ${T} = ${2 * T} years, so they've both aged ${2 * T} years.`,
          };
        },
        (r) => {
          const way = r.pick(["everything is painted white, and there's no window", "the blinds are down and the engine is silent", "it's pitch dark"]);
          const v = r.pick([10, 20, 50]);
          return {
            question: `A cabin travels around a large circle at exactly ${v} m/s the whole time. Inside, ${way}. ${r.pick(PEOPLE)} says, "Our speed is steady, so nobody can tell from inside that we're moving." Is that right?`,
            right: ["No, because you can detect the change in direction", "On a circle the direction keeps changing. The principle needs a steady speed and a straight line. If you let go of a ball in this cabin, it drifts outward."],
            wrong: [["Yes, you can never detect a steady speed from inside", "That's only true along a straight line. On a circle the velocity changes even though the speed doesn't.", "one-part-only"], ["Yes, you can't detect any kind of motion from inside", "You can detect turning, because you get pressed against the outer wall.", "all-is-relative"], [`Yes, because ${v} m/s is too slow to notice`, "It isn't about how fast the cabin goes. What you can detect is that its path curves.", "speed-can-be-felt"]],
            solution: ["The principle has two conditions. The motion has to be steady, and it has to be in a straight line.", "Here the speed is steady, but the line isn't straight, so the velocity keeps changing direction.", "So let go of a ball. It flies straight on while the cabin turns, and it ends up at the outer wall."],
            sense: "It's how a merry-go-round feels with your eyes shut.",
            because: "Tie a ball to a string and swing it around at a steady speed. Your hand has to pull the whole time. In the same way, the wall has to keep pushing on everyone in the cabin.",
          };
        },
        (r) => {
          const what = r.pick(["muons", "pions", "unstable nuclei"]);
          return {
            question: `Magnets keep ${what} racing around a ring, and they last much longer than others of their kind at rest next to the ring. Someone objects, "For the ones in the ring it's the others that move, so those should last longer." What's wrong with that?`,
            right: ["The ones in the ring are always turning, so the two groups aren't alike", "They aren't moving in a straight line. They keep coming back to the same spot, like a traveler who has turned around."],
            wrong: [["Nothing. For them it really is the other way around, and nobody can settle it", "It is settled. They pass the ones at rest again and again, and each time you can count side by side how many are left.", "all-is-relative"], ["Things that small have no clock, so this tells you nothing about time", "How long they last on average is a very good clock, and it slows down by the same factor as any other.", "one-time-for-all"]],
            solution: [`The ${what} next to the ring are at rest the whole time.`, "The ones in the ring are being turned by magnets at every moment. They're like the twin who turns around, except that they never stop turning.", "So the principle doesn't make the two groups alike, and the ones in the ring are the ones that stay young."],
            sense: "At CERN, muons did this at 99.94% of light speed and lasted about 29 times longer.",
            because: "Count both groups each time they pass each other. Everyone in the hall reads off the same numbers, so there's only one answer.",
          };
        },
        (r) => {
          const what = r.pick(["The line of a swinging pendulum at the North Pole", "The axis of a very good spinning top, mounted so that nothing twists it,"]);
          return {
            question: `${what} keeps its direction while the Earth turns underneath. What does it stay lined up with, and why?`,
            right: ["The most distant galaxies, and nobody knows for sure why", "That's as well as anyone can measure. Whether the galaxies are the reason is still an open question."],
            wrong: [["Nothing, because a direction is relative and can mean anything", "You can measure the direction, and it always comes out the same way, lined up with the most distant galaxies.", "all-is-relative"], ["The Sun, because the Earth goes around it", "Compared with the Sun it slowly turns, once a year. It's the distant galaxies that it stays lined up with.", "one-part-only"]],
            solution: ["It can't be the ground, which turns underneath. It can't be the Sun either, because the Earth orbits it once a year.", "Careful measurements show that something that isn't spinning stays lined up with the most distant galaxies.", "Is that because the galaxies are there? Nobody can test it, because you'd have to take them away."],
            sense: "It's good to know where our knowledge ends, and this is one of those places.",
            because: "In 2004 the best spinning balls ever made were sent into orbit around the Earth and watched against a distant star. In a year they turned away from it by two thousandths of a degree, which is what Einstein's theory of gravity had predicted.",
          };
        },
        (r) => {
          const v = r.pick(["0.5", "0.6", "0.9"]), who = r.pick(PEOPLE);
          return {
            question: `${who} leaves the Earth at ${v} of light speed and never turns around, so ${who} and a twin on Earth never meet again. Which of them is younger "now"?`,
            right: ["No single answer, because each finds the other's clock slow", "They're both moving steadily in a straight line, so they're alike. And they never stand side by side to compare."],
            wrong: [[`${who}, because the one who travels is always the younger one`, `As long as ${who} just glides, the two are alike, and ${who} could say it's the Earth that's traveling. It takes a turn to make a difference.`, "speed-can-be-felt"], ["They're the same age, because time runs the same everywhere", "Each of them measures that the other clock runs slow, so time doesn't run the same for both.", "one-time-for-all"]],
            solution: ["They both glide the whole time, so neither one is special.", "When they measure carefully, each one finds that the other's clock runs slow by the same factor.", "\"Now\" at a distant place means something different for each of them. If they never meet, there's no single fact to disagree about."],
            sense: "As soon as one of them turns around and comes back, there is an answer, and it's the same for everyone. The one who turned is younger.",
            because: "If the traveler turns around and comes home, the traveler is younger. If the Earth flies after the ship instead, it's the twin. So until one of those happens, nothing is settled.",
          };
        },
      ],
    }),
  },
  {
    id: "traveling-twin", name: "A traveler's clock",
    spot: "Something travels fast for a certain time and comes back, or a fast particle lasts longer, or two people count each other's flashes.",
    teach: [
      "Give each twin a purse full of seconds. While a year goes by at home, the twin who stayed spends a whole year. The traveler spends less, because at 0.6 of light speed a clock ticks only 8 times while ours tick 10. That comes from the root √(1 − v²), which here is √0.64 = 0.8.",
      "Whatever the traveler has spent is how much the traveler has aged, hair, heart and watch alike. The root is the same out and back, because a square has no sign. So multiply the years at home by the root, and to go from board to home, divide by it.",
      "You can check this with flashes, one a year from each clock. While a ship is leaving, each flash starts farther away than the last, and the slow clock adds to that, so the flashes arrive rarely. On the way back each one has a shorter trip, and they come in quickly.",
      "When the twins meet, add up all the flashes one twin has received, and you have the number of birthdays the other one had. You never need to know what time it is \"now\" somewhere else.",
    ],
    see: {
      demo: { widget: "lightclock" },
      guess: "Set the speed to 60% of light speed. When the clock at rest has ticked 10 times, how many times has the moving one ticked? Guess before you count, then try 95%.",
      saw: "It's 8 ticks at 60%, and only 3 at 95%. A traveler's heart slows down right along with the moving clock. So if someone flies like this for ten of our years, they come back only 8 years older, or about 3.",
    },
    plan: [
      "Whose clock is the time in the question from, the one at home or the one on board?",
      "Work out the root √(1 − v²): square, subtract from 1, take the root.",
      "From home to board, multiply by the root. From board to home, divide by it. The traveler always has fewer years.",
      "If you're given a distance, first find the time at home. It's the whole trip, out and back, divided by the speed.",
      "For flashes, ask when each one leaves and how long it takes to arrive.",
    ],
    say: {
      ask: "Your friend asks: \"She was gone for ten years at 0.8 of light speed, and she's only six years older. What happened to the other four?\"",
      points: ["Her clock really counted only six years", "Everything on board slowed down together, so she noticed nothing", "Two clocks that moved differently don't have to show the same time", "Both of them agree on the numbers when they meet"],
      model: "Nothing got lost. Between leaving and coming home, his clock counted ten years and hers counted six. She didn't feel slowed down, because her pulse and her thoughts slowed along with her watch. She lived six full years and has six years of memories. When they stand side by side, they both read the same two numbers off the two clocks. We're used to clocks agreeing, but that's only because we move so slowly.",
    },
    step: "The traveling twin",
    before: { lesson: "special-relativity", what: "the light clock, and where the factor 1/√(1 − v²/c²) comes from" },
    make: (r, level): Made | null => {
      /** Another way: the yearly flashes of the traveler. Going out they come in `rare` times more seldom, until the news of the turning arrives. */
      const agedOut = (home: number, v: number) => (home * (1 + v)) / rare(v);
      if (level === 1) {
        const kind = r.int(0, 2);
        if (kind === 2) {
          const v = r.pick([0.8, 0.9, 0.95, 0.96, 0.98, 0.99, 0.995]), s = S(v);
          const [name, t, unit] = r.pick([["muon", 2.2, "millionths of a second"], ["charged pion", 26, "billionths of a second"], ["charged kaon", 12.4, "billionths of a second"], ["Lambda particle", 0.26, "billionths of a second"]] as const);
          return {
            question: `At rest, a ${name} lasts ${t} ${unit} on average. In a beam it flies at ${v} of light speed. How long does it last on average by the laboratory's clocks?`,
            right: { value: t / s, why: `Its own clock runs slow by the factor 1/${num(s, 4)} = ${num(1 / s)}. So for us it lasts that many times longer, and that makes ${num(t / s)}.` },
            wrong: [
              { value: t * s, why: "You made it shorter. But the particle's clock runs slow, so more time goes by on our clocks before it decays.", mistake: "upside-down", work: [`${t} × ${num(s, 4)} = ${num(t * s)}`] },
              { value: t, why: "That's how long it lasts by its own clock. For us that clock runs slow, so more time goes by on ours.", mistake: "one-time-for-all", work: [`${t} for the particle, ${t} for us`] },
              { value: t / (s * s), why: `You divided by 1 − v². You still need to take its root.`, mistake: "power-left-out", work: [`1 − ${v}² = ${num(s * s, 4)}`, `${t} / ${num(s * s, 4)} = ${num(t / (s * s))}`] },
            ],
            typed: { unit, hint: "Find the factor 1/√(1 − v²) first. Should the answer be longer or shorter than at rest?" },
            solution: [rootLine(v), `So the particle's clock runs slow by a factor of 1/${num(s, 4)} = ${num(1 / s)}.`, `While it counts its ${t}, our clocks count ${t} / ${num(s, 4)} = ${num(t / s)} ${unit}.`],
            sense: `For us it lasts ${num(1 / s, 2)} times longer. By its own clock it lasts as long as ever.`,
            proof: () => solve((lab) => agedOut(lab, v) - t, 0, 1000 * t),
          };
        }
        const v = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.96, 0.98]), s = S(v), T = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 24, 25, 30, 40]), [a, b] = r.some(PEOPLE, 2);
        if (kind === 0) return {
          question: `${a} and ${b} are twins. ${a} flies far out into space and back, always at ${v} of light speed, and is gone for ${T} years by ${b}'s clock. How many years does ${a} age on the trip?`,
          right: { value: T * s, why: `The clock on board runs slow by the root √(1 − ${v}²) = ${num(s, 4)}, and ${T} × ${num(s, 4)} = ${of(T * s, "year")}.` },
          wrong: [
            { value: T / s, why: `Then ${a} would come home older than ${b}. The traveling clock is the slow one, so it counts fewer years.`, mistake: "upside-down", work: [`${T} / ${num(s, 4)} = ${num(T / s)} years`] },
            { value: T, why: `That's the time on ${b}'s clock. The clock on board runs slower than that.`, mistake: "one-time-for-all", work: [`${T} years for both`] },
            { value: T * s * s, why: `You used 1 − v² itself. You still need to take its root.`, mistake: "power-left-out", work: [`1 − ${v}² = ${num(s * s, 4)}`, `${T} × ${num(s * s, 4)} = ${of(T * s * s, "year")}`] },
            { value: T * (1 - v), why: "You took v itself away from 1. It's the square of v that you subtract, and then you take the root.", mistake: "power-left-out", work: [`1 − ${v} = ${num(1 - v)}`, `${T} × ${num(1 - v)} = ${of(T * (1 - v), "year")}`] },
          ],
          typed: { unit: "years", hint: `Should it be more or less than ${T} years? Then work out √(1 − ${v}²).` },
          solution: [`First find how slow the clock on board is. ${rootLine(v)}`, `So for each year at home, the clock on board counts only ${num(s, 4)}.`, `${T} × ${num(s, 4)} = ${num(T * s)} years.`],
          sense: `${a} comes home ${of(T - T * s, "year")} younger than ${b}, even though they were born on the same day.`,
          proof: () => 2 * agedOut(T / 2, v),
        };
        const crew = r.pick(["The crew of a ship", "An astronaut", "A robot on a probe"]);
        return {
          question: `${crew} travels far out into space and back at ${v} of light speed. By the clock on board, ${T} years go by between leaving the Earth and coming home. How many years go by on Earth?`,
          right: { value: T / s, why: `The clock on board runs slow, so more years go by at home: ${T} / ${num(s, 4)} = ${num(T / s)}.` },
          wrong: [
            { value: T * s, why: "That would make the Earth's clocks the slow ones. But it's the ship that turned around.", mistake: "upside-down", work: [`${T} × ${num(s, 4)} = ${num(T * s)} years`] },
            { value: T, why: "That's the time on board. More time than that goes by on Earth.", mistake: "one-time-for-all", work: [`${T} years for both`] },
            { value: T / (s * s), why: "You divided by 1 − v². You still need to take its root.", mistake: "power-left-out", work: [`1 − ${v}² = ${num(s * s, 4)}`, `${T} / ${num(s * s, 4)} = ${num(T / (s * s))} years`] },
          ],
          typed: { unit: "years", hint: `Whose clock runs slow? So should the answer be more or less than ${T}?` },
          solution: [`First find how slow the clock on board is. ${rootLine(v)}`, `For each year at home, the clock on board counts only ${num(s, 4)}. Here we're going from board to home, so we divide.`, `${T} / ${num(s, 4)} = ${num(T / s)} years.`],
          sense: `When the ship comes back, the clocks at home are ${of(T / s - T, "year")} ahead of the one on board.`,
          proof: () => solve((home) => 2 * agedOut(home / 2, v) - T, 0, 100 * T),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 3);
        if (kind === 3) {
          const g = r.pick([5, 8, 10, 12, 15, 20, 25, 29]), [name, t, tight] = r.pick([["muons", 2.2, 1.5], ["muons", 2.2, 1.5], ["charged pions", 0.026, 2]] as const);
          // No magnet can hold them in a smaller ring than this.
          const round = Math.round(tight * g * r.pick([1, 1.3, 1.7, 2.2, 3]));
          const way = 300 * t * g, value = way / round;
          return {
            question: `At rest, ${name} last ${t} millionths of a second on average. In a ring ${round} m around, they fly so fast that their clocks run slow by a factor of ${g}. They're practically as fast as light, which goes 300 m in a millionth of a second. How many times do they go around on average?`,
            right: { value, why: `By our clocks they last ${t} × ${g} = ${num(t * g, 4)} millionths of a second. In that time they fly ${num(way, 4)} m, which is ${num(value)} times around.` },
            wrong: [
              { value: (300 * t) / round, why: "You only gave them the time they last at rest. By the clocks in the hall they last much longer.", mistake: "one-time-for-all", work: [`300 × ${t} = ${num(300 * t)} m`, `${num(300 * t)} / ${round} = ${num((300 * t) / round)}`] },
              { value: way, why: `That's how many meters they fly. You still need to see how many times ${round} m fits into it.`, mistake: "stopped-early", work: [`300 × ${num(t * g, 4)} = ${num(way, 4)}`] },
              { value: (300 * t) / g / round, why: "You divided by the factor. Their clocks run slow, so for us they last longer, not shorter.", mistake: "upside-down", work: [`${t} / ${g} = ${num(t / g)}`, `300 × ${num(t / g)} / ${round} = ${num((300 * t) / g / round)}`] },
            ],
            typed: { unit: "times around", hint: "How long do they last by our clocks, and how far do they get in that time?" },
            solution: [`Their own clocks count ${t} millionths of a second. Ours count ${g} times as much, ${t} × ${g} = ${num(t * g, 4)}.`, `In each millionth of a second they fly 300 m, so altogether they fly 300 × ${num(t * g, 4)} = ${num(way, 4)} m.`, `Once around is ${round} m, so they go around ${num(way, 4)} / ${round} = ${num(value)} times.`],
            sense: `If their clocks didn't run slow, it would be over after ${num((300 * t) / round, 2)} times around.`,
            // In the view of the particle the ring is g times shorter, and it lasts only its usual time.
            proof: () => (300 * t) / (round / g),
          };
        }
        const [star, D] = r.pick([["Proxima Centauri", 4.2], ["Barnard's Star", 6], ["Sirius", 8.6], ["Epsilon Eridani", 10.5], ["Tau Ceti", 12], ["Altair", 16.7], ["Vega", 25]] as const), v = r.pick([0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.96]), s = S(v), home = (2 * D) / v, who = r.pick(PEOPLE);
        if (kind === 2) return {
          question: `${star} is ${D} light-years away. ${who} flies there at ${v} of light speed and turns around at once. How many years after the start do we see the ship turn around, here on Earth?`,
          right: { value: D / v + D, why: `The ship gets there after ${D} / ${v} = ${num(D / v)} years. The light from there needs another ${D} years to reach us.` },
          wrong: [
            { value: D / v, why: `That's when the ship turns around. But the news of it still has ${D} light-years to go.`, mistake: "news-is-late", work: [`${D} / ${v} = ${num(D / v)} years`] },
            { value: (D / v) * s, why: "That's what the clock on board shows at the turn. The question is about our own clock, and about when we see it.", mistake: "news-is-late", work: [`${num(D / v)} × ${num(s, 4)} = ${num((D / v) * s)} years`] },
            { value: D, why: "That's how long the light takes to get back. But first the ship has to get there.", mistake: "one-part-only", work: [`${D} light-years, ${D} years`] },
            { value: D / v + D / v, why: "By then the ship itself is home. Its light goes faster than the ship, so we see the turn earlier.", mistake: "one-part-only", work: [`2 × ${num(D / v)} = ${num(home)} years`] },
          ],
          typed: { unit: "years", hint: "Add two times: the ship's trip out, and the light's trip back to us." },
          solution: [`By our clocks, the ship takes ${D} / ${v} = ${num(D / v)} years to get there.`, `That's when it turns around, but we don't see it until the light reaches us.`, `Light takes ${D} years to cover ${D} light-years. So we see it after ${num(D / v)} + ${D} = ${num(D / v + D)} years.`],
          sense: `The ship is home after ${num(home)} years, so we see its whole trip back squeezed into the last ${num(D / v - D)} years.`,
          // The yearly flashes from the way out come in until that moment, `rare` times more seldom than they were sent.
          proof: () => (D / v) * s * rare(v),
        };
        const age = kind === 0, value = age ? home * s : home * (1 - s);
        return {
          question: `${star} is ${D} light-years away. ${who} flies there at ${v} of light speed, turns around at once and comes back just as fast. ${age ? `How many years does ${who} age on the trip?` : `Afterward, how many years younger is ${who} than a twin who stayed on Earth?`}`,
          right: { value, why: `At home 2 × ${D} / ${v} = ${num(home)} years go by, and on board it's ${num(home)} × ${num(s, 4)} = ${num(home * s)}.${age ? "" : ` The difference is ${num(value)} years.`}` },
          wrong: [
            age ? { value: home, why: "That's the time on Earth. The clock on board runs slow.", mistake: "one-time-for-all", work: [`${num(2 * D)} / ${v} = ${num(home)} years`] } : { value: home * s, why: `That's how much ${who} aged. The question is how much less that is than on Earth.`, mistake: "stopped-early", work: [`${num(home)} × ${num(s, 4)} = ${num(home * s)} years`] },
            { value: value / 2, why: `That's only the trip out. ${who} also has to come back.`, mistake: "one-part-only", work: [`${D} / ${v} = ${num(D / v)} years`, age ? `${num(D / v)} × ${num(s, 4)} = ${num(value / 2)} years` : `${num(D / v)} × (1 − ${num(s, 4)}) = ${num(value / 2)} years`] },
            age ? { value: home / s, why: "You divided by the root. That would make the traveler the older one.", mistake: "upside-down", work: [`${num(home)} / ${num(s, 4)} = ${num(home / s)} years`] } : { value: home / s - home, why: "You divided by the root. That gives the traveler more years than the twin, and it should be fewer.", mistake: "upside-down", work: [`${num(home)} / ${num(s, 4)} = ${num(home / s)}`, `${num(home / s, 5)} − ${num(home, 5)} = ${num(home / s - home)} years`] },
            age ? { value: home * s * s, why: "You used 1 − v² itself and left out the root.", mistake: "power-left-out", work: [`1 − ${v}² = ${num(s * s, 4)}`, `${num(home)} × ${num(s * s, 4)} = ${num(home * s * s)} years`] } : { value: home * v * v, why: "You used 1 − v² itself and left out the root.", mistake: "power-left-out", work: [`${num(home)} × ${num(s * s, 4)} = ${num(home * s * s)}`, `${num(home, 5)} − ${num(home * s * s, 5)} = ${num(home * v * v)} years`] },
          ],
          typed: { unit: "years", hint: "First find the time on Earth for the whole trip, out and back. Then use the slow clock." },
          solution: [
            `The whole trip is 2 × ${D} = ${num(2 * D)} light-years. At ${v} of light speed that takes ${num(2 * D)} / ${v} = ${num(home)} years on Earth.`,
            `The clock on board runs slow. ${rootLine(v)}`,
            `So on board only ${num(home)} × ${num(s, 4)} = ${num(home * s)} years go by.`,
            ...(age ? [] : [`The difference is ${num(home, 5)} − ${num(home * s, 5)} = ${of(value, "year")}.`]),
          ],
          sense: `Light itself takes ${num(2 * D)} years for the round trip.${home * s < 2 * D ? ` By ${who}'s own clock the trip is shorter than that, but no ship ever overtakes light.` : ""}`,
          proof: () => { const aged = 2 * agedOut(D / v, v); return age ? aged : home - aged; },
        };
      }
      const kind = r.int(0, 3), [a, b] = r.some(PEOPLE, 2);
      if (kind === 0) {
        const v = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), g = 1 / S(v), away = r.chance(0.5), sign = away ? 1 : -1, value = g * (1 + sign * v), n = r.pick([1, 2, 5, 10]);
        return {
          question: `A ship flies straight ${away ? "away from" : "toward"} us at ${v} of light speed and sends out one flash every ${n === 1 ? "year" : `${n} years`} by its own clock. How many years apart do the flashes get to us?`,
          right: { value: n * value, why: `Between two flashes our clocks count ${num(n * g)} years. In that time the ship gets ${num(n * g * v)} light-years ${away ? "farther away, so add that many years" : "closer, so subtract that many years"}.` },
          wrong: [
            { value: n * g, why: `That's the time between sending them, by our clocks. But the second one starts out ${away ? "farther away" : "closer to us"}.`, mistake: "news-is-late", work: [`${n} / ${num(S(v), 4)} = ${num(n * g)} years`] },
            { value: n * g * (1 - sign * v), why: `The ship flies ${away ? "away" : "toward us"}, so the second flash has a ${away ? "longer" : "shorter"} trip, not a ${away ? "shorter" : "longer"} one.`, mistake: "wrong-way", work: [`${num(n * g, 5)} ${away ? "−" : "+"} ${num(n * g * v, 5)} = ${of(n * g * (1 - sign * v), "year")}`] },
            { value: n * (1 + sign * v), why: "You got the distance right. But the clock on board runs slow, so more time passes between two flashes on our clocks.", mistake: "one-time-for-all", work: [`${n} × (1 ${away ? "+" : "−"} ${v}) = ${of(n * (1 + sign * v), "year")}`] },
            { value: n, why: "That's how often they're sent by the clock on board. For us that clock runs slow, and the distance also changes from one flash to the next.", mistake: "one-time-for-all", work: [`Sent ${of(n, "year")} apart, so received ${of(n, "year")} apart`] },
          ],
          typed: { unit: "years", hint: "How long is it between two flashes by our clocks? And how much longer or shorter is the second one's trip?" },
          solution: [
            `Start with the slow clock. ${rootLine(v)} So ${n === 1 ? "one year" : `${n} years`} on board ${n === 1 ? "is" : "are"} ${n} / ${num(S(v), 4)} = ${num(n * g, 4)} years for us.`,
            `In that time the ship flies ${v} × ${num(n * g, 4)} = ${num(n * g * v, 4)} light-years.`,
            `So the second flash has a ${away ? "longer" : "shorter"} trip, and it takes ${num(n * g * v, 4)} years ${away ? "more" : "less"} to get here.`,
            `Put the two together: ${num(n * g, 5)} ${away ? "+" : "−"} ${num(n * g * v, 5)} = ${of(n * value, "year")}.`,
          ],
          sense: away ? "They come in less often than they were sent, the way a siren sounds lower when it's driving away." : "They come in more often than they were sent, the way a siren sounds higher when it's coming toward you.",
          // Two flashes placed on the map of the ship, then turned into our places and times.
          proof: () => { const at = (T: number) => { const e = ours(sign * v, 0, 0, T); return e.t + e.x; }; return at(2 * n) - at(n); },
        };
      }
      if (kind === 3) {
        const M = r.pick([10, 20, 25, 30, 40, 50, 60]), N = Math.round(M * r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8])), q = N / M, value = Math.sqrt(1 - q * q);
        return {
          question: `${a} wants to get back after ${M} years on Earth and be only ${N} years older. How fast does ${a} have to fly, out and back at a steady speed? Give it as a fraction of light speed.`,
          right: { value, why: `The root √(1 − v²) has to be ${N} / ${M} = ${num(q, 4)}. So v² = 1 − ${num(q * q, 4)}, and v = ${num(value)}.` },
          wrong: [
            { value: 1 - q, why: "You subtracted the fraction itself. The root is √(1 − v²), so you have to square it first and take a root at the end.", mistake: "power-left-out", work: [`1 − ${num(q, 4)} = ${num(1 - q)}`] },
            { value: q, why: `${num(q, 4)} is what the root √(1 − v²) has to be. You still need to get v from it.`, mistake: "stopped-early", work: [`${N} / ${M} = ${num(q, 4)}`] },
            { value: 1 - q * q, why: "That's v². You still need to take the root.", mistake: "power-left-out", work: [`1 − ${num(q * q, 4)} = ${num(1 - q * q, 4)}`] },
          ],
          typed: { unit: "of light speed", hint: `What does the root √(1 − v²) have to be, to turn ${M} years into ${N}?` },
          solution: [`On board ${N} years go by while ${M} go by at home. So √(1 − v²) = ${N} / ${M} = ${num(q, 4)}.`, `Square both sides: 1 − v² = ${num(q * q, 4)}.`, `So v² = 1 − ${num(q * q, 4)} = ${num(1 - q * q, 4)}, and v = ${num(value)}.`],
          sense: `To lose ${num(100 - 100 * q, 2)}% of the time you have to fly at ${num(100 * value, 2)}% of light speed. No wonder nobody notices this in daily life.`,
          proof: () => solve((v) => -agedOut(M, v) + N, 0, 0.9999),
        };
      }
      const [v, say, k, g, halves] = r.pick([[0.6, "0.6", 2, "1.25", [5, 10, 15, 20]], [0.8, "0.8", 3, "5/3", [5, 10, 15, 20]], [5 / 13, "5/13", 1.5, "13/12", [13, 26]], [12 / 13, "12/13", 5, "13/5", [13, 26]], [0.96, "0.96", 7, "25/7", [25]]] as const);
      const H = r.pick(halves), s = S(v), out = Math.round(H * s), news = H * (1 + v), seldom = `one every ${k} years`, often = `${k} a year`;
      if (kind === 1) {
        const X = r.int(3, 2 * H - 1), late = X > news + 1e-9, value = late ? out + (X - news) * k : X / k;
        if (value < 2 || Math.abs(X - news) < 1e-9 || Math.abs(value - Math.round(value)) > 1e-9 || (!late && X < H && X * s < 3)) return null;
        const naive = X > H ? H / k + (X - H) * k : X * s;
        return {
          question: `${a} flies away at ${say} of light speed, turns around after ${H} years and gets home after ${2 * H}, all by ${b}'s clock on Earth. The ship sends out one flash a year by its own clock. How many flashes has ${b} received ${X} years after the start?`,
          right: { value, why: late ? `News of the turn arrives in year ${num(news)}. Until then ${out} flashes come in, ${seldom}. In the ${of(X - news, "year")} after that, it's ${often}.` : `News of the turn doesn't arrive until year ${num(news)}. Before that, one flash comes in every ${k} years.` },
          wrong: [
            { value: naive, why: X > H ? `You started the quick flashes in year ${H}, when the ship turns. But ${b} doesn't see it turn until year ${num(news)}.` : "That's how many years have gone by on board, but the latest flashes are still on their way.", mistake: "news-is-late", work: X > H ? [`${H} / ${k} = ${num(H / k)}`, `${of(X - H, "year")} with ${often}: ${num((X - H) * k)}`, `Together ${num(naive)}`] : [`${X} × ${num(s, 4)} = ${num(naive)}`] },
            { value: X * s, why: "That's about how many flashes have been sent, but some of them are still on their way.", mistake: "news-is-late", work: [`${X} × ${num(s, 4)} = ${num(X * s)}`] },
            late ? { value: X / k, why: "That would be right if the ship never turned around. Once news of the turn arrives, they come in quickly.", mistake: "one-part-only", work: [`${X} / ${k} = ${num(X / k)}`] } : { value: X * k, why: "They only come in that quickly once the ship is seen coming back.", mistake: "wrong-way", work: [`${X} × ${k} = ${num(X * k)}`] },
            { value: X, why: "One flash a year is what the clock on board says. For us that clock runs slow, and the ship is far away.", mistake: "one-time-for-all", work: ["One each year"] },
          ],
          typed: { unit: "flashes", hint: `How often do flashes come in while ${b} sees the ship leaving? And what year is it when ${b} sees it turn around?` },
          solution: [
            `Start with the ship leaving. Each year on board is ${g} years for ${b}, and in that time the ship gets ${say} × ${g} light-years farther away. ${g} × (1 + ${say}) = ${k}, so one flash arrives every ${k} years.`,
            `The ship turns in year ${H}, ${num(H * v)} light-years away. So ${b} sees it turn ${num(H * v)} years later, in year ${num(news)}.`,
            ...(late ? [`Until year ${num(news)}: ${num(news)} / ${k} = ${out} flashes.`, `Now ${b} sees the ship coming, and the flashes come in at ${often}. In ${num(X - news)} more ${X - news === 1 ? "year" : "years"} that makes ${num((X - news) * k)}.`, `Together: ${out} + ${num((X - news) * k)} = ${num(value)} flashes.`] : [`Year ${X} is ${X > H ? "after the turn, but still " : ""}before the news of it gets here. So only the slow flashes have come in: ${X} / ${k} = ${num(value)}.`]),
          ],
          sense: `By the time they meet, ${b} has received ${2 * out} flashes, and ${a} is ${2 * out} years older.`,
          proof: () => { let n = 0; for (let i = 1; i <= 2 * out; i++) { const t = i / s, x = t <= H ? v * t : v * (2 * H - t); if (t + x <= X + 1e-6) n++; } return n; },
        };
      }
      const Y = r.int(2, 2 * out - 1), back = Y > out, value = back ? out / k + (Y - out) * k : Y / k;
      if (value < 2 || Math.abs(value - Math.round(value)) > 1e-9) return null;
      return {
        question: `${a} flies away at ${say} of light speed, turns around after ${out} years and gets home after ${2 * out}, all by the clock on board. At home, ${b} sends out one flash a year by the Earth's clocks. How many flashes has ${a} received after ${Y} years on board?`,
        right: { value, why: back ? `On the way out one comes in every ${k} years, which makes ${num(out / k)}. After the turn it's ${often}, for ${Y - out} ${Y - out === 1 ? "year" : "years"}.` : `On the way out one flash comes in every ${k} years, and ${Y} / ${k} = ${num(value)}.` },
        wrong: [
          { value: Y * s, why: "You only counted the slow clock. The distance changes too, because the ship keeps moving while the flashes are on their way.", mistake: "news-is-late", work: [`${Y} × ${num(s, 4)} = ${num(Y * s)}`] },
          { value: Y / s, why: `That would be right if light took no time. But the flashes have to catch up with the ship on the way out, and it runs into them on the way back.`, mistake: "news-is-late", work: [`${Y} / ${num(s, 4)} = ${num(Y / s)}`] },
          back ? { value: Y / k, why: "That would be right if the ship kept flying away. After the turn it's flying toward the flashes.", mistake: "one-part-only", work: [`${Y} / ${k} = ${num(Y / k)}`] } : { value: Y * k, why: "They only come in that quickly on the way home, when the ship is flying toward them.", mistake: "wrong-way", work: [`${Y} × ${k} = ${num(Y * k)}`] },
          { value: Y, why: "They're sent once a year by the Earth's clocks. On board they come in at a different rate.", mistake: "one-time-for-all", work: ["One each year"] },
        ],
        typed: { unit: "flashes", hint: "How often do they come in on the way out? And when does that change for the person who turns the ship?" },
        solution: [
          `For ${a} it's the Earth that's moving away at ${say}. Its clocks run slow and its distance keeps growing, which gives ${g} × (1 + ${say}) = ${k}. So on the way out one flash comes in every ${k} years.`,
          back ? `The trip out takes ${out} years on board, and that makes ${out} / ${k} = ${of(out / k, "flash").replace("flashs", "flashes")}.` : `After ${Y} years the ship is still on its way out, since that takes ${out} years.`,
          ...(back ? [`As soon as ${a} turns the ship around, the flashes come in at ${often}. There's no news to wait for.`, `${Y - out} ${Y - out === 1 ? "year" : "years"} of that makes ${num((Y - out) * k)}. Together: ${num(out / k)} + ${num((Y - out) * k)} = ${num(value)} flashes.`] : [`So ${Y} / ${k} = ${num(value)} flashes have come in.`]),
        ],
        sense: `By the time they meet, ${a} has received ${2 * H} flashes, so ${b} is ${2 * H} years older.`,
        proof: () => { let n = 0; for (let i = 1; i <= 2 * H; i++) { const early = i / (1 - v), t = early <= H + 1e-9 ? early : (i + 2 * H * v) / (1 + v); if (t * s <= Y + 1e-6) n++; } return n; },
      };
    },
  },
  {
    id: "adding-speeds", name: "Adding speeds",
    spot: "Something moves, and something else moves on it or away from it along the same line, like a probe fired from a ship, two ships that meet, or light in flowing water.",
    teach: [
      "A speed is a distance divided by a time, and both come from somebody's rulers and clocks. When the crew says 0.6 light-years in one year, those are the crew's light-years and the crew's year. Before you can add anything, their numbers have to be turned into ours.",
      "Three things happen when you do that. For us their rulers are short, their clocks run slow, and clocks at different places along their ship are out of step. Each of these makes the probe pull ahead of the ship more slowly than the crew says. In the end it comes down to one short rule: add the two speeds, and divide by 1 plus their product.",
      "Look at what the division does. For slow things the product is practically zero, so you're dividing by 1, and just adding works fine. For 0.6 and 0.5 you divide by 1.3, which brings 1.1 down to 0.85. And for light it takes off exactly enough: you get 1 + v on top and 1 + v on the bottom, and that's 1.",
      "Backward counts as minus, and the minus goes into the product too. That's all you have to remember.",
    ],
    see: {
      demo: { plot: "addspeeds" },
      guess: "Set the ship to 0.9. What speed do we measure for a probe fired forward at 0.9? And for light sent backward, which is −1 on board? Guess both, then move the second slider.",
      saw: "The probe goes at 0.994, just a little faster than the ship, where plain adding would give 1.8. The light sent backward comes out at exactly −1. Even a ship that fast takes nothing away from it.",
    },
    plan: [
      "Who measured each speed? The rule takes you from the crew's view to ours, or back.",
      "Give each speed a sign. Forward is plus, backward is minus.",
      "Add them on top. On the bottom, put 1 plus their product, with the same signs.",
      "Check the extremes. Slow speeds should nearly add up, and nothing can come out above 1.",
    ],
    say: {
      ask: "A child asks: \"If I run forward in a ship that's almost as fast as light, why don't I go faster than light?\"",
      points: ["Speed is distance divided by time, on somebody's clocks and rulers", "What the crew measures isn't what we measure", "For us the ship's clocks and rulers are different", "We get a result a little closer to light speed, but never above it"],
      model: "On board you run at, say, 5 meters a second, and there's nothing strange about that. But those are the ship's meters and the ship's seconds. For us, the seconds on board last much longer and the meters are shorter. So the way we see it, you hardly get ahead of the ship at all. You're a tiny bit faster than the ship and a tiny bit closer to the speed of light, but still below it.",
    },
    step: "How fast is the probe for us?",
    before: { lesson: "special-relativity", what: "the Lorentz transformation, which turns one observer's place and time into another's" },
    make: (r, level): Made | null => {
      /** Another way: flashes from the one to the other come in rarer by a factor, and factors multiply. */
      const byFlashes = (...speeds: number[]) => fromRare(speeds.reduce((k, v) => k * rare(v), 1));
      const NICE = [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9] as const;
      if (level === 1) {
        const v = r.pick(NICE), w = r.pick(NICE), percent = r.chance(0.35), f = percent ? 100 : 1, say = (x: number) => (percent ? `${num(100 * x)}%` : num(x)), value = add(v, w), P = 1 + v * w;
        const [story, thing] = r.pick([
          [`A ship passes us at ${say(v)} of light speed. It fires a probe straight ahead at ${say(w)}, as measured on board`, "the probe"],
          [`An unstable nucleus flies through a laboratory at ${say(v)} of light speed. It breaks up and sends an electron straight ahead, at ${say(w)} for someone riding along with the nucleus`, "the electron"],
          [`The core of a galaxy throws out a cloud of gas at ${say(v)} of light speed. A clump shoots straight ahead out of the cloud, at ${say(w)} as measured from the cloud`, "the clump"],
          [`A freighter leaves the Earth at ${say(v)} of light speed. It launches a small shuttle straight ahead, at ${say(w)} by its own instruments`, "the shuttle"],
        ] as const);
        const seen = thing === "the electron" ? "in the laboratory" : thing === "the clump" ? "as seen from the core" : thing === "the shuttle" ? "as seen from Earth" : "for us";
        return {
          question: `${story}. How fast is ${thing} ${seen}, ${percent ? "in percent" : "as a fraction"} of light speed?`,
          right: { value: value * f, why: `The two add up to ${num(v + w)}. Divide that by 1 plus their product, 1 + ${num(v * w, 4)}, and you get ${say(value)}.` },
          wrong: [
            { value: (v + w) * f, why: v + w > 1 ? "You just added them, and that's faster than light." : "You just added them. That only works for slow things. At this speed, the moving clocks and rulers are too different from ours.", mistake: "plain-adding", work: [`${num(v)} + ${num(w)} = ${num(v + w)}`] },
            { value: w * f, why: `That's the speed measured where it was launched. For us ${thing} is also carried along by what launched it.`, mistake: "one-part-only", work: [`${say(w)}, as measured there`] },
            { value: (v + w) * P * f, why: "You multiplied by 1 plus the product, but you have to divide by it. That's what keeps the result below light speed.", mistake: "upside-down", work: [`${num(v + w)} × ${num(P, 4)} = ${num((v + w) * P)}`] },
            { value: ((v + w) / (1 - v * w)) * f, why: "You subtracted the product on the bottom. When both speeds point the same way, it's 1 plus the product.", mistake: "wrong-way", work: [`${num(v + w)} / (1 − ${num(v * w, 4)}) = ${num((v + w) / (1 - v * w))}`] },
          ],
          typed: { unit: percent ? "%" : "of light speed", hint: "Add the two speeds. Then divide by 1 plus their product." },
          solution: [`Both speeds point forward, so the top is ${num(v)} + ${num(w)} = ${num(v + w)}.`, `The bottom is 1 plus their product: 1 + ${num(v)} × ${num(w)} = ${num(P, 4)}.`, `${num(v + w)} / ${num(P, 4)} = ${num(value)}${percent ? `, or ${say(value)}` : ""} of light speed.`],
          sense: `It's faster than either one, but still below light speed, just as it should be.`,
          proof: () => byFlashes(v, w) * f,
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), a = r.pick(NICE), b = r.pick(NICE);
        if (kind === 0) {
          if (a === b) return null;
          const value = (a - b) / (1 - a * b), say = (x: number) => `${x > 0 ? "Forward" : "Backward"} at ${num(Math.abs(x))} of light speed`;
          const [who, what] = r.pick([["A ship passes us", "probe"], ["A fast freighter passes the Earth", "container"], ["A comet hunter flies by", "small lander"]] as const);
          return {
            question: `${who} at ${a} of light speed and fires a ${what} straight backward at ${b}, as measured on board. How do we see the ${what} move?`,
            right: { text: say(value), value, why: `Backward counts as minus: (${a} − ${b})/(1 − ${num(a * b, 4)}) = ${num(value)}. ${value > 0 ? "Plus means forward, the same way as the ship." : "Minus means backward, the opposite way from the ship."}` },
            wrong: [
              { text: say(a - b), value: a - b, why: "You just subtracted one from the other. You still need to divide by 1 minus the product.", mistake: "plain-adding", work: [`${a} − ${b} = ${num(a - b)}`] },
              { text: say((a - b) / (1 + a * b)), value: (a - b) / (1 + a * b), why: "The minus goes into the product too, so here the bottom is 1 minus the product.", mistake: "wrong-way", work: [`${num(a - b)} / (1 + ${num(a * b, 4)}) = ${num((a - b) / (1 + a * b))}`] },
              { text: say(add(a, b)), value: add(a, b), why: `That's for a ${what} fired forward. This one is fired against the ship's motion.`, mistake: "wrong-way", work: [`(${a} + ${b}) / (1 + ${num(a * b, 4)}) = ${num(add(a, b))}`] },
              { text: say(-value), value: -value, why: `The size is right, but look at the sign. ${a > b ? "The ship goes forward faster than the shot goes backward" : "The shot goes backward faster than the ship goes forward"}.`, mistake: "wrong-way", work: [`(${b} − ${a}) / (1 − ${num(a * b, 4)}) = ${num(-value)}`] },
            ],
            solution: [`Call forward plus. The ship has +${a}, and the shot has −${b} as measured on board.`, `The top is ${a} − ${b} = ${num(a - b)}.`, `The bottom is 1 plus the product. The product is −${num(a * b, 4)}, so that's 1 − ${num(a * b, 4)} = ${num(1 - a * b, 4)}.`, `${num(a - b)} / ${num(1 - a * b, 4)} = ${num(value)}. ${value > 0 ? "That's above zero, so for us it still flies forward, only more slowly than the ship." : "That's below zero, so for us it flies backward."}`],
            sense: "Fired backward exactly as fast as the ship flies forward, it would stand still for us. If it's slower than that it moves forward, and if it's faster it moves backward.",
            proof: () => byFlashes(a, -b),
          };
        }
        if (kind === 1) {
          const value = add(a, b), [one, two] = r.pick([["a ship from the left", "a ship from the right"], ["a proton from the left", "a proton from the right"], ["a cloud of gas from the left", "a cloud of gas from the right"]] as const);
          return {
            question: `Seen from a station, ${one} comes in at ${a} of light speed and ${two} at ${b}, straight at each other. How fast is the second one approaching, as measured from the first? Give it as a fraction of light speed.`,
            right: { value, why: `Seen from the first one, the station itself is coming closer at ${a}, and the second one is faster still: (${a} + ${b})/(1 + ${num(a * b, 4)}) = ${num(value)}.` },
            wrong: [
              { value: a + b, why: `That's how fast the gap between them shrinks for the station. But nobody measures that as the speed of any object.`, mistake: "plain-adding", work: [`${a} + ${b} = ${num(a + b)}`] },
              { value: Math.abs(a - b) / (1 - a * b), why: "That's for two things flying the same way, one behind the other. These two meet head-on.", mistake: "wrong-way", work: [`(${Math.max(a, b)} − ${Math.min(a, b)}) / (1 − ${num(a * b, 4)}) = ${num(Math.abs(a - b) / (1 - a * b))}`] },
              { value: b, why: "That's its speed for the station. But the first one is flying toward it, too.", mistake: "one-part-only", work: [`Only the ${b} of the second`] },
              { value: (a + b) * (1 + a * b), why: "You multiplied by 1 plus the product, but you have to divide by it.", mistake: "upside-down", work: [`${num(a + b)} × ${num(1 + a * b, 4)} = ${num((a + b) * (1 + a * b))}`] },
            ],
            typed: { unit: "of light speed", hint: "Imagine riding on the first one. The station is coming at you, and it's as if the second one had been fired at you from the station." },
            solution: [`Ride along with the first one. From there, the station is coming closer at ${a}.`, `Compared with the station, the second one is coming at ${b}, in the same direction.`, `So this is the ship and the probe again: (${a} + ${b})/(1 + ${a} × ${b}).`, `${num(a + b)} / ${num(1 + a * b, 4)} = ${num(value)} of light speed.`],
            sense: a + b > 1 ? `For the station the gap shrinks by ${num(a + b)} light-years a year. That doesn't break any rule, because no single object is moving that fast.` : "It's less than you'd get by just adding, as always.",
            proof: () => byFlashes(a, b),
          };
        }
        const [slow, fast] = a < b ? [a, b] : [b, a], value = (fast - slow) / (1 - fast * slow);
        if (fast - slow < 0.09) return null;
        const [ahead, hunter] = r.pick([["a ship", "police ship"], ["a cloud of gas", "faster cloud"], ["an old probe", "newer probe"], ["a freighter", "courier ship"]] as const), first = ahead.replace(/^an? /, "");
        return {
          question: `We see ${ahead} flying away at ${slow} of light speed, and a ${hunter} chasing it in the same direction at ${fast}. How fast is the ${hunter} catching up, as measured from the ${first}? Give it as a fraction of light speed.`,
          right: { value, why: `Seen from the ${first}, we're moving backward at ${slow}, so it's (${fast} − ${slow})/(1 − ${num(fast * slow, 4)}) = ${num(value)}.` },
          wrong: [
            { value: fast - slow, why: "That's how fast the gap shrinks for us. But the one being chased has its own clocks and rulers.", mistake: "plain-adding", work: [`${fast} − ${slow} = ${num(fast - slow)}`] },
            { value: (fast - slow) / (1 + fast * slow), why: "The minus goes into the product too, so the bottom is 1 minus the product.", mistake: "wrong-way", work: [`${num(fast - slow)} / ${num(1 + fast * slow, 4)} = ${num((fast - slow) / (1 + fast * slow))}`] },
            { value: add(fast, slow), why: "That's for two things flying at each other. Here one is flying away from the other.", mistake: "wrong-way", work: [`(${fast} + ${slow}) / (1 + ${num(fast * slow, 4)}) = ${num(add(fast, slow))}`] },
            { value: fast, why: "That's its speed for us. But the thing it's chasing is moving away from it.", mistake: "one-part-only", work: [`Only the ${fast} of the ${hunter}`] },
          ],
          typed: { unit: "of light speed", hint: `Imagine riding on the ${first}. From there we're moving backward, so our speed goes in with a minus.` },
          solution: [`Ride along with the ${first}. From there, we're the ones moving, backward at ${slow}.`, `For us the ${hunter} has +${fast}, so the top is ${fast} − ${slow} = ${num(fast - slow)}.`, `The bottom is 1 plus the product of +${fast} and −${slow}: 1 − ${num(fast * slow, 4)} = ${num(1 - fast * slow, 4)}.`, `${num(fast - slow)} / ${num(1 - fast * slow, 4)} = ${num(value)} of light speed.`],
          sense: `It's more than the ${num(fast - slow)} you get by just subtracting. To check it, combine it with ${slow}, and you get ${fast} back.`,
          proof: () => byFlashes(fast, -slow),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [stuff, w] = r.pick([["water", 0.75], ["alcohol", 0.73], ["glycerin", 0.68], ["sugar syrup", 0.67], ["carbon disulfide, a clear liquid,", 0.61]] as const), v = r.pick([2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20]), against = r.chance(0.4), gain = 1 - w * w, value = v * gain;
        return {
          question: `In ${stuff} light goes at ${w} of its speed in empty space, as long as the liquid is at rest. Now the liquid flows through a pipe at ${v} m/s, and we send light through it ${against ? "against" : "along with"} the flow. By how many meters a second is this light ${against ? "slower" : "faster"} for us than in the liquid at rest?`,
          right: { value, why: `Only a fraction 1 − ${w}² = ${num(gain, 4)} of the flow counts: ${num(gain, 4)} × ${v} = ${num(value)} m/s.` },
          wrong: [
            { value: v, why: `You used the full ${v} m/s, as if speeds just add up. But light is so fast that you can't leave out the product in the rule.`, mistake: "plain-adding", work: [`The whole flow counts: ${v} m/s`] },
            { value: v * w, why: "You took a fraction of the flow, but not the right one. When you multiply out the rule, what's left is 1 minus the square.", mistake: "power-left-out", work: [`${w} × ${v} = ${num(v * w)} m/s`] },
            { value: v * w * w, why: `${num(w * w, 4)} is the fraction the division takes away. The question is about what's left.`, mistake: "stopped-early", work: [`${w}² × ${v} = ${num(v * w * w)} m/s`] },
            { value: v * (1 - w), why: "You left out the square. There's one w on top and another in the product, so you get w².", mistake: "power-left-out", work: [`(1 − ${w}) × ${v} = ${num(v * (1 - w))} m/s`] },
          ],
          typed: { unit: "m/s", hint: `The rule with w = ${w} and a tiny v is (${w} + v)/(1 + ${w} v). What does the division take away?` },
          solution: [
            `The liquid is the ship and the light is the probe: (${w} ${against ? "−" : "+"} v)/(1 ${against ? "−" : "+"} ${w} v). Here v is the flow as a fraction of light speed, which is tiny.`,
            `For a tiny v, dividing by 1 ${against ? "−" : "+"} ${w} v is nearly the same as multiplying by 1 ${against ? "+" : "−"} ${w} v.`,
            `Multiply it out and you get ${w} ${against ? "−" : "+"} v ${against ? "+" : "−"} ${num(w * w, 4)} v, plus a piece with v² that's too tiny to matter.`,
            `So only 1 − ${num(w * w, 4)} = ${num(gain, 4)} of the flow is left. In meters a second that's ${num(gain, 4)} × ${v} = ${num(value)}.`,
          ],
          sense: "Light in there goes about 200 million meters a second, so this is a tiny change. Fizeau managed to measure it with water in 1851, by letting two such beams meet again.",
          proof: () => { const s = 1e-6; return ((against ? -1 : 1) * (add(w, (against ? -1 : 1) * s) - w) * v) / s; },
        };
      }
      const L3 = [0.2, 0.3, 0.4, 0.5, 0.6] as const;
      if (kind === 1) {
        const a = r.pick(L3), b = r.pick(L3), c = r.pick(L3), two = add(a, b), value = add(two, c), [big, small] = r.pick([["ship", "capsule"], ["ship", "drone"], ["carrier rocket", "probe"]] as const);
        return {
          question: `A ${big} leaves us at ${a} of light speed. It launches a boat straight ahead at ${b}, as measured on the ${big}. The boat launches a ${small} straight ahead at ${c}, as measured on the boat. How fast is the ${small} for us, as a fraction of light speed?`,
          right: { value, why: `For us the boat goes at (${a} + ${b})/(1 + ${num(a * b, 4)}) = ${num(two, 4)}. Then add the ${small}: (${num(two, 4)} + ${c})/(1 + ${num(two * c, 4)}) = ${num(value)}.` },
          wrong: [
            { value: a + b + c, why: a + b + c > 1 ? "You just added all three, and that's faster than light." : "You just added all three. At speeds like these, every step needs the division.", mistake: "plain-adding", work: [`${a} + ${b} + ${c} = ${num(a + b + c)}`] },
            { value: two, why: `That's the speed of the boat. The ${small} is faster still.`, mistake: "stopped-early", work: [`(${a} + ${b}) / (1 + ${num(a * b, 4)}) = ${num(two)}`] },
            { value: (a + b + c) / (1 + a * b * c), why: "The rule only works for two speeds at a time, so with three you have to use it twice.", mistake: "one-part-only", work: [`${num(a + b + c)} / (1 + ${num(a * b * c, 4)}) = ${num((a + b + c) / (1 + a * b * c))}`] },
            { value: two + c, why: "Your first step is right. But in the second one you just added.", mistake: "plain-adding", work: [`${num(two, 4)} + ${c} = ${num(two + c)}`] },
          ],
          typed: { unit: "of light speed", hint: "Take it in two steps. First find how fast the boat is for us, then use the same rule again with that result." },
          solution: [`Start with the boat, as we see it: (${a} + ${b})/(1 + ${a} × ${b}) = ${num(a + b)} / ${num(1 + a * b, 4)} = ${num(two, 4)}.`, `Now use the same rule again, going from the boat to the ${small}.`, `(${num(two, 4)} + ${c})/(1 + ${num(two, 4)} × ${c}) = ${num(two + c, 4)} / ${num(1 + two * c, 4)} = ${num(value)} of light speed.`],
          sense: "You can stack as many stages as you like, and each one only closes part of the gap that's left to 1.",
          proof: () => byFlashes(a, b, c),
        };
      }
      const v = r.pick(NICE), u = r.pick([0.5, 0.6, 0.7, 0.75, 0.8, 0.9, 0.95]), value = (u - v) / (1 - u * v);
      if (u - v < 0.09) return null;
      const [ship, shot] = r.pick([["ship", "probe"], ["tanker", "rescue capsule"], ["comet hunter", "camera"]] as const);
      return {
        question: `We see a ${ship} flying at ${v} of light speed. Its crew wants to launch a ${shot} straight ahead so that it goes at ${u} for us. How fast do they have to launch it, by their own instruments? Give it as a fraction of light speed.`,
        right: { value, why: `(${v} + w)/(1 + ${v} w) has to be ${u}. Solve that for w and you get (${u} − ${v})/(1 − ${num(u * v, 4)}) = ${num(value)}.` },
        wrong: [
          { value: u - v, why: `You just subtracted. If they launched it like that, the ${shot} would go at only ${num(add(v, u - v))} for us, because of the division.`, mistake: "plain-adding", work: [`${u} − ${v} = ${num(u - v)}`] },
          { value: (u - v) / (1 + u * v), why: "When you solve for w, the sign of the product flips. Try your number in the rule and you'll see.", mistake: "wrong-way", work: [`${num(u - v)} / (1 + ${num(u * v, 4)}) = ${num((u - v) / (1 + u * v))}`] },
          { value: add(u, v), why: `You put ${u} into the rule as if it were measured on board. But that's the speed we're supposed to see.`, mistake: "wrong-way", work: [`(${u} + ${v}) / (1 + ${num(u * v, 4)}) = ${num(add(u, v))}`] },
          { value: u, why: `That would be ${u} for the crew. For us the ${shot} would go even faster.`, mistake: "one-part-only", work: [`${u} for both`] },
        ],
        typed: { unit: "of light speed", hint: `Call the unknown speed w. Then (${v} + w)/(1 + ${v} w) has to be ${u}. Solve for w.` },
        solution: [`Call the unknown speed on board w. For us that gives (${v} + w)/(1 + ${v} w), and it has to be ${u}.`, `Multiply by the bottom: ${v} + w = ${u} + ${num(u * v, 4)} w.`, `Get the terms with w on one side: w (1 − ${num(u * v, 4)}) = ${u} − ${v}.`, `w = ${num(u - v)} / ${num(1 - u * v, 4)} = ${num(value)} of light speed.`],
        sense: `That's more than the ${num(u - v)} you get by just subtracting. The closer you are to light speed, the harder every little gain gets.`,
        proof: () => byFlashes(u, -v),
      };
    },
  },
  {
    id: "to-the-side", name: "Speeds to the side",
    spot: "On a fast ship something moves straight across, at a right angle to the flight, or at a slant. You're asked for its speed, its time or its direction for us.",
    teach: [
      "Picture a movie of the inside of a fast ship. The cabin looks as wide as ever, because things don't shrink sideways. But the movie runs slow. A ball thrown across the cabin still covers the full width, it just takes longer. So its speed across is the crew's speed times the root √(1 − v²).",
      "That's only half of the motion. The whole cabin is flying along with the ball in it, so for us the ball also has a second speed, v, along the flight. The two are at a right angle, and Pythagoras puts them together.",
      "Try it on light, in a ship at 0.6. Across it goes at 0.8, and along the flight at 0.6. The squares are 0.64 and 0.36, and they add up to 1. So light stays at 1. It just goes at a slant, like rain on the window of a moving car.",
      "If the ball also moves along the ship on board, there's one more thing. Clocks along the ship are out of step for us, so where the ball is changes the time we read. Because of that, both parts get divided by 1 + a v, where a is its speed along the ship for the crew.",
    ],
    see: {
      demo: { widget: "lightclock" },
      guess: "Set the speed to 80%. The light in both clocks is equally fast. In which clock does the dot climb faster from the lower mirror to the upper one, and why?",
      saw: "In the moving clock it climbs at only 0.6 of the pace, because most of its speed goes into keeping up with the mirrors. It's 0.8 along and 0.6 across, and the squares, 0.64 and 0.36, make 1. That's why this clock ticks more slowly.",
    },
    plan: [
      "Split the motion on board into a part along the flight and a part across it.",
      "Across, take the crew's speed times the root √(1 − v²). If there's also a part a along the flight, divide by 1 + a v.",
      "Along, use the rule for adding speeds. Something that only goes across on board moves at v along the flight for us.",
      "For the total speed, square both parts, add them, and take the root.",
      "For light the total has to come out as 1, which is a good way to check yourself.",
    ],
    say: {
      ask: "Why do people on a fast ship seem to move from side to side in slow motion, when their ship hasn't gotten any wider or narrower?",
      points: ["We and the crew agree on sideways distances", "The clocks on board run slow for us", "The same distance takes more of our time", "So the speed across is smaller by the root"],
      model: "We agree with the crew on how wide the ship is, because moving things don't shrink sideways. But for us the clocks on board run slow. If someone crosses the cabin in one second by the ship's clock, more than a second goes by on ours. The same distance in more time means a lower speed. So everything that goes from side to side looks like a movie running in slow motion.",
    },
    step: "Speeds to the side",
    before: { lesson: "special-relativity", what: "why moving things don't shrink sideways, and the slanted path of the light in the light clock" },
    make: (r, level): Made | null => {
      const FAST = [0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.96, 0.98] as const;
      /** The motion for us, from two moments of it placed on the ship's map and turned into our places and times. */
      const track = (v: number, a: number, b: number) => { const p = ours(v, a * 2, b * 2, 2), q = ours(v, a * 5, b * 5, 5); return { along: (q.x - p.x) / (q.t - p.t), across: (q.y - p.y) / (q.t - p.t) }; };
      if (level === 1) {
        const v = r.pick(FAST), s = S(v), kind = r.int(0, 2);
        const [what, W, T] = r.pick([["throws a ball straight across the cabin", 6, 0.5], ["throws a ball straight across the cabin", 10, 2], ["pushes a crate straight across the hold", 12, 8], ["pushes a crate straight across the hold", 15, 10], ["floats straight across the hall", 20, 8], ["floats straight across the hall", 24, 12], ["sends a small cart straight across the deck", 30, 5], ["sends a small cart straight across the deck", 18, 4], ["throws a wrench straight across the workshop", 8, 1], ["throws a wrench straight across the workshop", 9, 2]] as const), w = W / T, who = r.pick(PEOPLE);
        if (kind === 0) return {
          question: `On a ship that flies past us at ${v} of light speed, ${who} ${what}, at a right angle to the flight. By the ship's clock, crossing the ${W} m takes ${T} ${T === 1 ? "second" : "seconds"}. How fast is that crossing for us, in m/s?`,
          right: { value: w * s, why: `For the crew it's ${W} / ${T} = ${num(w)} m/s. For us it's still ${W} m, but it takes longer, so the speed across is ${num(w)} × ${num(s, 4)} = ${num(w * s)} m/s.` },
          wrong: [
            { value: w, why: "That's the speed for the crew. For us their seconds last longer.", mistake: "one-time-for-all", work: [`${W} / ${T} = ${num(w)} m/s`] },
            { value: w / s, why: "You made it faster for us. But the clock on board runs slow, so for us the crossing takes longer.", mistake: "upside-down", work: [`${num(w)} / ${num(s, 4)} = ${num(w / s)} m/s`] },
            { value: w * s * s, why: "You used 1 − v² itself and left out its root. The width doesn't shrink, so there's just one root, from the slow clock.", mistake: "power-left-out", work: [`1 − ${v}² = ${num(s * s, 4)}`, `${num(w)} × ${num(s * s, 4)} = ${num(w * s * s)} m/s`] },
          ],
          typed: { unit: "m/s", hint: "For us, is the width different? Is the time?" },
          solution: [`On board it's ${W} m in ${T} s, or ${num(w)} m/s.`, `We agree on sideways distances, so for us it's also ${W} m.`, `But the ship's clock runs slow for us. ${rootLine(v)} So the crossing takes ${T} / ${num(s, 4)} = ${num(T / s)} s.`, `That makes ${W} / ${num(T / s, 4)} = ${num(w * s)} m/s.`],
          sense: "It looks like a movie running in slow motion.",
          proof: () => track(v, 0, w).across,
        };
        if (kind === 1) return {
          question: `On a ship that flies past us at ${v} of light speed, ${who} ${what}, at a right angle to the flight. By the ship's clock it takes ${T} ${T === 1 ? "second" : "seconds"} to reach the other side, ${W} m away. How many seconds is that by our clocks?`,
          right: { value: T / s, why: `The clocks on board run slow for us, so more of our time goes by: ${T} / ${num(s, 4)} = ${num(T / s)} s.` },
          wrong: [
            { value: T, why: "That's the time on board, and our clocks don't agree with it.", mistake: "one-time-for-all", work: [`${T} s for everyone`] },
            { value: T * s, why: "You made it shorter. But the clock on board is the slow one, so for us it takes longer.", mistake: "upside-down", work: [`${T} × ${num(s, 4)} = ${num(T * s)} s`] },
            { value: T / (s * s), why: "You divided by 1 − v² itself and left out the root.", mistake: "power-left-out", work: [`1 − ${v}² = ${num(s * s, 4)}`, `${T} / ${num(s * s, 4)} = ${num(T / (s * s))} s`] },
          ],
          typed: { unit: "s", hint: "For us, whose clock runs slow? So is our time longer or shorter?" },
          solution: [rootLine(v), "The clock on board runs slow by this root, so more time goes by on ours during the crossing.", `${T} / ${num(s, 4)} = ${num(T / s)} s. We didn't need the ${W} m, which is the same for us and for the crew.`],
          sense: "For us, everything on board that goes from side to side is in slow motion.",
          proof: () => { const y = track(v, 0, w).across; return W / y; },
        };
        const seen = w * s;
        return {
          question: `A ship flies past us at ${v} of light speed. We see ${an(what.includes("ball") ? "ball" : what.includes("crate") ? "crate" : what.includes("cart") ? "cart" : what.includes("wrench") ? "wrench" : "crew member")} cross it from side to side, at a right angle to the flight, and we measure ${num(seen)} m/s across. What speed do the people on board measure?`,
          right: { value: w, why: `For us their clocks run slow, so we see it in slow motion. On board it goes at ${num(seen)} / ${num(s, 4)} = ${num(w)} m/s.` },
          wrong: [
            { value: seen, why: "That's the speed we measure. On board, crossing the same width takes less time.", mistake: "one-time-for-all", work: [`${num(seen)} m/s for both`] },
            { value: seen * s, why: "You slowed it down a second time. What we see is already in slow motion, so here you have to undo that.", mistake: "upside-down", work: [`${num(seen)} × ${num(s, 4)} = ${num(seen * s)} m/s`] },
            { value: seen / (s * s), why: "You divided by 1 − v² itself. You still need to take its root.", mistake: "power-left-out", work: [`${num(seen)} / ${num(s * s, 4)} = ${num(seen / (s * s))} m/s`] },
          ],
          typed: { unit: "m/s", hint: "We're watching in slow motion. How fast does it really go on board?" },
          solution: [`We and the crew agree on the width. ${rootLine(v)}`, `For us, everything that moves across on board is slowed down by this root.`, `So on board it's faster: ${num(seen)} / ${num(s, 4)} = ${num(w)} m/s.`],
          sense: "On board everything goes at its usual pace. It's only for us that it's in slow motion.",
          proof: () => solve((x) => track(v, 0, x).across - seen, 0, 1000),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), v = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), s = S(v);
        if (kind === 0) {
          const w = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), across = w * s, value = Math.hypot(v, across), what = r.pick(["fires a probe", "fires a small rocket", "shoots a beam of electrons", "shoots a beam of protons"]);
          return {
            question: `A ship flies past us at ${v} of light speed. Its crew ${what} straight across the flight, at ${w} of light speed as measured on board. What total speed do we measure for it, as a fraction of light speed?`,
            right: { value, why: `Along the flight it keeps the ship's ${v}. Across it goes at ${w} × ${num(s, 4)} = ${num(across, 4)}. Together that's √(${v}² + ${num(across, 4)}²) = ${num(value)}.` },
            wrong: [
              { value: Math.hypot(v, w), why: `You used ${w} for the part across. That's the crew's number, and for us it crosses in slow motion.`, mistake: "one-time-for-all", work: [`√(${v}² + ${w}²) = ${num(Math.hypot(v, w))}`] },
              { value: v + across, why: "You got both parts right. But they're at a right angle, so you can't just add them.", mistake: "squares-not-sums", work: [`${v} + ${num(across, 4)} = ${num(v + across)}`] },
              { value: across, why: "That's only the part across. It's also flying along with the ship.", mistake: "one-part-only", work: [`${w} × ${num(s, 4)} = ${num(across)}`] },
              { value: add(v, w), why: "That rule is for two speeds along the same line. These two are at a right angle.", mistake: "squares-not-sums", work: [`(${v} + ${w}) / (1 + ${num(v * w, 4)}) = ${num(add(v, w))}`] },
            ],
            typed: { unit: "of light speed", hint: "There are two parts at a right angle. For us, how fast does it go along the flight, and how fast across?" },
            solution: [`Along the flight it moves with the ship: ${v}.`, `Across, we see it in slow motion. ${rootLine(v)} So ${w} × ${num(s, 4)} = ${num(across, 4)}.`, `The two parts are at a right angle, so square and add: ${num(v * v, 4)} + ${num(across * across, 4)} = ${num(value * value, 4)}.`, `The root is ${num(value)} of light speed.`],
            sense: "It's more than either part and less than 1. Without the slow motion across, some shots like this would come out faster than light.",
            // Both sides must agree on t² − x² − y² for one tick of the shot, so on √(1 − speed²) against √(1 − w²)·root.
            proof: () => { const e = ours(v, 0, w, 1); return Math.sqrt(1 - (1 - w * w) / (e.t * e.t)); },
          };
        }
        const ways = kind === 1;
        if (ways) {
          const angle = (Math.acos(v) * 180) / Math.PI;
          return {
            question: `A ship flies past us at ${v} of light speed. Its crew shines a thin beam of light straight across, at 90° to the flight as seen on board. For us, what angle does the beam make with the flight, in degrees?`,
            right: { value: angle, why: `Along the flight the light keeps up with the ship, at ${v}, and its total speed is 1. So the cosine of the angle is ${v}, and the angle is ${num(angle)}°.` },
            wrong: [
              { value: 90, why: "Then the ship would leave the light behind. For the crew it goes straight across, so for us it has to move along with the ship.", mistake: "one-part-only", work: ["Across is across: 90°"] },
              { value: (Math.atan(1 / v) * 180) / Math.PI, why: "You used 1 for the part across, and that makes the total more than light speed. For us, 1 is the total speed.", mistake: "one-time-for-all", work: [`1 across, ${v} along`, `The angle is ${num((Math.atan(1 / v) * 180) / Math.PI)}°`] },
              { value: 90 - angle, why: "That's the angle from the line straight across. The question asks for the angle from the flight.", mistake: "stopped-early", work: [`The sine of the angle is ${v}: ${num(90 - angle)}°`] },
            ],
            typed: { unit: "degrees", hint: "The light's total speed is 1 for us too. How much of that is along the flight?" },
            solution: [`For the crew the beam hits the wall straight across. That wall is moving along with the ship, so for us the light goes at ${v} along the flight.`, `Its total speed is 1, for us as for everyone, and that's the long side of the triangle.`, `The part along the flight is the total times the cosine of the angle. So the cosine is ${v}, and the angle is ${num(angle)}°.`, `That leaves √(1 − ${v}²) = ${num(s, 4)} for the part across, which is just what the slow motion gives.`],
            sense: "The faster the ship, the more its light tilts forward. Very fast things send nearly all of their light ahead of them.",
            proof: () => { const m = track(v, 0, 1); return (Math.atan2(m.across, m.along) * 180) / Math.PI; },
          };
        }
        const across = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]);
        if (across / s > 0.97) return null;
        const value = across / s, whole = Math.hypot(v, across);
        return {
          question: `A ship flies past us at ${v} of light speed and shoots a probe straight across its flight. We measure ${across} of light speed for the part of its motion across the flight. How fast did the crew shoot it, as measured on board? Give it as a fraction of light speed.`,
          right: { value, why: `We see the motion across slowed down by the root ${num(s, 4)}, so on board it was ${across} / ${num(s, 4)} = ${num(value)}.` },
          wrong: [
            { value: across, why: "That's what we measure. On board the probe covers the same distance across in less time.", mistake: "one-time-for-all", work: [`${across} for both`] },
            { value: across * s, why: "You slowed it down a second time. What we see is already in slow motion.", mistake: "upside-down", work: [`${across} × ${num(s, 4)} = ${num(across * s)}`] },
            { value: whole, why: "That's the total speed for us, with the ship's own motion in it. The crew doesn't see that part.", mistake: "stopped-early", work: [`√(${v}² + ${across}²) = ${num(whole)}`] },
            { value: across / (s * s), why: "You divided by 1 − v² itself. You still need to take its root.", mistake: "power-left-out", work: [`${across} / ${num(s * s, 4)} = ${num(across / (s * s))}`] },
          ],
          typed: { unit: "of light speed", hint: "We agree with the crew on distances across. Whose clock counts fewer seconds?" },
          solution: [`We and the crew agree on distances across the flight.`, `But their clock runs slow for us, so our time is longer. ${rootLine(v)}`, `So our speed across is the crew's speed times ${num(s, 4)}. To go back, divide: ${across} / ${num(s, 4)} = ${num(value)} of light speed.`],
          sense: `For us the probe's total speed is √(${v}² + ${across}²) = ${num(whole)}, safely below 1.`,
          proof: () => solve((x) => track(v, 0, x).across - across, 0, 0.99999),
        };
      }
      const [x, y] = r.pick([[0.6, 0.8], [0.8, 0.6]] as const), light = r.chance(0.3), u = light ? 1 : r.pick([0.5, 0.6, 0.8, 0.9]), back = r.chance(0.3), v = r.pick([0.3, 0.4, 0.5, 0.6, 0.8]), s = S(v), a = (back ? -1 : 1) * x * u, b = y * u, below = 1 + a * v, along = (a + v) / below, across = (b * s) / below, whole = Math.hypot(along, across);
      if (Math.abs(along) < 0.1) return null;
      const what = light ? r.pick(["a beam of light", "a flash from a laser"]) : r.pick(["a probe", "a beam of electrons", "a small rocket"]), ask = light ? r.pick(["across", "along"] as const) : r.pick(["across", "whole"] as const), A = a < 0 ? `(${num(a)})` : num(a), value = ask === "across" ? across : ask === "along" ? along : whole;
      if (value < 0.05) return null;
      const plainAlong = a + v, plusMinus = a < 0 ? "−" : "+";
      return {
        question: `A ship flies past us at ${v} of light speed. On board ${what} is sent off at a slant: ${num(Math.abs(a))} of light speed ${back ? "backward" : "forward"} along the ship and ${num(b)} across it, as the crew measures it. ${ask === "across" ? "How fast does it go across the flight for us" : ask === "along" ? "How fast does it go along the flight for us" : "What is its total speed for us"}, as a fraction of light speed?${ask === "along" && back ? " Forward counts as plus." : ""}`,
        right: { value, why: ask === "along" ? `(${num(a)} + ${v})/(1 ${plusMinus} ${num(Math.abs(a * v), 4)}) = ${num(along)}.` : ask === "across" ? `The slow clock gives ${num(b)} × ${num(s, 4)}, and because it also moves along the ship you divide by ${num(below, 4)}. That makes ${num(across)}.` : `It goes at ${num(along, 4)} along the flight and ${num(across, 4)} across. By Pythagoras that makes ${num(whole)}.` },
        wrong: ask === "across" ? [
          { value: b * s, why: `That's for a shot straight across. This one also moves along the ship, which changes the time we read. So divide by ${num(below, 4)} too.`, mistake: "one-part-only", work: [`${num(b)} × ${num(s, 4)} = ${num(b * s)}`] },
          { value: b, why: "That's the crew's number. For us their clocks run slow and are out of step.", mistake: "one-time-for-all", work: [`${num(b)} for both`] },
          { value: b / below, why: "You took care of the motion along the ship. But the root is missing, which comes from the slow clock.", mistake: "one-part-only", work: [`${num(b)} / ${num(below, 4)} = ${num(b / below)}`] },
          { value: (b * s) / (1 - a * v), why: "The product on the bottom has the wrong sign. Forward along the ship is plus, and backward is minus.", mistake: "wrong-way", work: [`${num(b * s)} / ${num(1 - a * v, 4)} = ${num((b * s) / (1 - a * v))}`] },
        ] : ask === "along" ? [
          { value: plainAlong, why: "You just added. You still have to divide by 1 plus the product.", mistake: "plain-adding", work: [`${num(a)} + ${v} = ${num(plainAlong)}`] },
          { value: Math.abs(a), why: "That's the part along the ship for the crew. For us the ship's own motion counts too.", mistake: "one-part-only", work: [`${num(Math.abs(a))} for both`] },
          { value: v, why: "That's for light sent straight across. This light also moves along the ship.", mistake: "one-part-only", work: ["Along with the ship, no more"] },
          { value: (a + v) / (1 - a * v), why: "The product on the bottom has the wrong sign.", mistake: "wrong-way", work: [`${num(plainAlong)} / ${num(1 - a * v, 4)} = ${num((a + v) / (1 - a * v))}`] },
        ] : [
          { value: Math.hypot(plainAlong, b), why: "You just added the ship's speed to the part along, and left the part across alone. At speeds like this both parts change.", mistake: "plain-adding", work: [`√(${num(Math.abs(plainAlong))}² + ${num(b)}²) = ${num(Math.hypot(plainAlong, b))}`] },
          { value: Math.hypot(along, b), why: "You got the part along right. But you used the crew's number for the part across.", mistake: "one-time-for-all", work: [`√(${num(Math.abs(along), 4)}² + ${num(b)}²) = ${num(Math.hypot(along, b))}`] },
          { value: Math.abs(along) + across, why: "You got both parts right, but they're at a right angle, so you can't just add them.", mistake: "squares-not-sums", work: [`${num(Math.abs(along), 4)} + ${num(across, 4)} = ${num(Math.abs(along) + across)}`] },
          { value: u, why: "That's its speed on board. For us the ship's own motion counts too.", mistake: "one-part-only", work: [`√(${num(Math.abs(a))}² + ${num(b)}²) = ${num(u)}`] },
        ],
        typed: { unit: "of light speed", hint: `Along: (a + v)/(1 + a v). Across: b √(1 − v²)/(1 + a v). Here b is the part across the ship and a is the part along it${back ? ", which is minus here because it goes backward" : ""}.` },
        solution: [
          `Call forward plus. Then a = ${num(a)} along the ship, b = ${num(b)} across, and v = ${v}. Both rules have the same bottom, 1 + ${A} × ${v} = ${num(below, 4)}.`,
          ...(ask !== "across" ? [`Along: (${num(a)} + ${v}) / ${num(below, 4)} = ${num(along, 4)}.`] : [`We agree with the crew on distances across, but our time is longer. ${rootLine(v)}`]),
          ...(ask !== "along" ? [`Across: ${num(b)} × ${num(s, 4)} / ${num(below, 4)} = ${num(across, 4)}.`] : ["You don't need the root here. It was on the top and on the bottom, so it canceled."]),
          ...(ask === "whole" ? [`The two are at a right angle, so the total is √(${num(Math.abs(along), 4)}² + ${num(across, 4)}²) = ${num(whole)} of light speed.`] : light ? [`To check, work out the other part too, ${num(ask === "across" ? along : across, 4)}. The two squares add up to ${num(along * along + across * across, 4)}, as they have to for light.`] : [`Along the flight it goes at ${num(along, 4)}, so the total is √(${num(Math.abs(along), 4)}² + ${num(across, 4)}²) = ${num(whole)}. That's below 1, as it should be.`]),
        ],
        sense: light ? "Light goes at 1 for the crew and at 1 for us. Only its direction is different." : `On board its total speed is ${num(u)}, and for us it's ${num(whole)}. ${back ? "It was sent backward, so along the flight the two motions partly cancel." : "The ship's motion helps, but it can't get it past 1."}`,
        proof: () => { const m = track(v, a, b); return ask === "across" ? m.across : ask === "along" ? m.along : Math.hypot(m.along, m.across); },
      };
    },
  },
  {
    id: "push-without-end", name: "Energy keeps growing, speed doesn't",
    spot: "Something is close to light speed, or gets a lot of energy. You're asked for its speed, momentum or energy, or what happens if you keep pushing.",
    teach: [
      "Imagine a road that ends at a wall, and with every step you cover half of the distance that's left. You can walk forever and never touch the wall. Speed is like your place on that road, and it can't get past the wall. Energy and momentum are like the number of steps, which has no limit.",
      "The factor 1/√(1 − v²) tells you how far along you are. At rest it's 1. The total energy of a thing is m c² times this factor, and its momentum is m v times this factor. With an energy of 2 m c² the factor is 2 and the speed is 0.866. With 10 m c² the speed is 0.995, and with 20 it's 0.9987.",
      "So work with the energy. Take the energy the push put in, add the m c² that was there at rest, and divide by m c². That's the factor, and it gives you the speed: v = √(1 − 1/factor²).",
      "Near light speed there's a shortcut. The gap that's left to light speed is c divided by 2 × factor². So if you double the energy, the gap shrinks to a quarter.",
    ],
    see: {
      demo: { plot: "fastmomentum" },
      guess: "Read off the measured momentum at 0.9 of light speed. A speed of 0.99 is only a tenth faster. Is the momentum only a tenth larger there? Guess, then look.",
      saw: "It's 2.06 at 0.9 and 7.02 at 0.99, more than three times as much. Newton's line only goes from 0.90 to 0.99. Close to light speed, a lot of extra momentum gets you very little extra speed.",
    },
    plan: [
      "Find the factor 1/√(1 − v²), either from the speed or from the total energy divided by m c².",
      "Total energy = m c² + kinetic energy. If you're given the kinetic energy, add the m c² first.",
      "The energy is factor × m c², and the momentum is factor × m v.",
      "Find the speed last: v = √(1 − 1/factor²).",
      "Check the result. A bigger push has to give more energy, more momentum, and a speed that's still below 1.",
    ],
    say: {
      ask: "Why do people build bigger and bigger machines for protons, when the protons are already at 99.99% of light speed?",
      points: ["The speed hardly grows anymore", "The energy and the momentum keep growing without limit", "New particles are made from energy, not from speed", "By Newton's rule they would have passed light long ago"],
      model: "It isn't about speed anymore. By Newton's rule the protons would have passed light long ago, but from 99.99% on they gain hardly any speed. Still, every push gives them its full energy and momentum, and there's no limit to those. When two protons collide, it's the energy that can turn into new particles. So a machine that's ten times as strong gives ten times the energy, even though its protons are only a hair faster.",
    },
    step: "Why you cannot catch light",
    before: { lesson: "work", what: "a push does work, force times distance, and that work turns into kinetic energy" },
    make: (r, level): Made | null => {
      const SMALL = [["electron", 0.511], ["muon", 105.7], ["charged pion", 139.6], ["proton", 938.3]] as const;
      if (level === 1) {
        const kind = r.int(0, 3), v = r.pick([0.6, 0.7, 0.75, 0.8, 0.85, 0.9, 0.92, 0.95, 0.96, 0.97, 0.98, 0.99]), s = S(v), g = 1 / s;
        const thing = r.pick(["An electron", "A proton", "A small probe", "A grain of dust from a jet", "A muon"]);
        if (kind === 0) return {
          question: `${thing} flies at ${v} of light speed. What is its total energy, in units of its own m c²?`,
          right: { value: g, why: `The total energy is m c²/√(1 − v²), and 1/${num(s, 4)} = ${num(g)}.` },
          wrong: [
            { value: g - 1, why: "That's only the kinetic energy. The total also includes the m c² it has at rest.", mistake: "rest-energy", work: [`${num(g)} − 1 = ${num(g - 1)}`] },
            { value: 1 + (v * v) / 2, why: "You added Newton's ½ m v² to the m c². At a speed like this, that's not enough.", mistake: "speed-tells-all", work: [`1 + ½ × ${v}² = ${num(1 + (v * v) / 2)}`] },
            { value: g * g, why: "You divided by 1 − v² itself. You still need to take its root.", mistake: "power-left-out", work: [`1 / ${num(s * s, 4)} = ${num(g * g)}`] },
            { value: s, why: "A moving thing has more energy than it has at rest, not less. So divide by the root.", mistake: "upside-down", work: [`√(1 − ${v}²) = ${num(s)}`] },
          ],
          typed: { unit: "× m c²", hint: "The total energy is m c² times the factor 1/√(1 − v²)." },
          solution: [rootLine(v), `The total energy is m c² divided by this root: 1 / ${num(s, 4)} = ${num(g)} times m c².`],
          sense: `It already had 1 of that at rest, and the other ${num(g - 1)} came from being pushed.`,
          proof: () => 1 + pushing(0, v / s),
        };
        if (kind === 1) return {
          question: `${thing} flies at ${v} of light speed. How many times larger is its momentum than Newton's m v?`,
          right: { value: g, why: `The momentum is m v/√(1 − v²), so it's larger by a factor of 1/${num(s, 4)} = ${num(g)}.` },
          wrong: [
            { value: 1, why: "That's only true for slow things. At this speed, experiments find more than m v.", mistake: "speed-tells-all", work: ["Momentum is m v, so the factor is 1"] },
            { value: g * v, why: "That's the momentum in units of m c. Here you're comparing it with m v, so you only need the factor.", mistake: "stopped-early", work: [`${v} × ${num(g, 4)} = ${num(g * v)}`] },
            { value: g * g, why: "You divided by 1 − v² itself. You still need to take its root.", mistake: "power-left-out", work: [`1 / ${num(s * s, 4)} = ${num(g * g)}`] },
            { value: s, why: "That gives a fast thing less momentum than Newton says, and it really has more.", mistake: "upside-down", work: [`√(1 − ${v}²) = ${num(s)}`] },
          ],
          typed: { unit: "times", hint: "Divide p = m v/√(1 − v²) by m v. What's left?" },
          solution: [`The momentum is m v/√(1 − v²), so it's Newton's m v divided by the root.`, rootLine(v), `1 / ${num(s, 4)} = ${num(g)}, so it's that many times as large.`],
          sense: "It has to be more than 1, and it grows without limit as the speed gets close to light speed.",
          // The two equal balls that graze: what the slow one gains across, the fast one must lose, though it goes across in slow motion.
          proof: () => { const w = 1e-4, slowed = ours(v, 0, w, 1); return w / (slowed.y / slowed.t); },
        };
        if (kind === 2) {
          const p = g * v;
          return {
            question: `${thing} flies at ${v} of light speed. What is its momentum, in units of its own m c?`,
            right: { value: p, why: `The momentum is m v/√(1 − v²), and with v = ${v} that gives ${v} / ${num(s, 4)} = ${num(p)} times m c.` },
            wrong: [
              { value: v, why: "That's Newton's m v. You left out the factor 1/√(1 − v²).", mistake: "speed-tells-all", work: [`m v = ${v} m c`] },
              { value: g, why: `${num(g)} is just the factor. You still have to multiply it by the speed.`, mistake: "stopped-early", work: [`1 / ${num(s, 4)} = ${num(g)}`] },
              { value: v * s, why: "You multiplied by the root. The momentum has to come out larger than m v, so divide.", mistake: "upside-down", work: [`${v} × ${num(s, 4)} = ${num(v * s)}`] },
              { value: v * g * g, why: "You divided by 1 − v² itself. You still need to take its root.", mistake: "power-left-out", work: [`${v} / ${num(s * s, 4)} = ${num(v * g * g)}`] },
            ],
            typed: { unit: "× m c", hint: "The momentum is m v times the factor 1/√(1 − v²)." },
            solution: [rootLine(v), `The momentum is m v divided by this root: ${v} / ${num(s, 4)} = ${num(p)} times m c.`],
            sense: `Newton would say ${v}. The real momentum has no upper limit.`,
            proof: () => solve((q) => q / Math.hypot(1, q) - v, 0, 1000),
          };
        }
        const [name, m] = r.pick(SMALL), f = r.pick([1.5, 2, 2.5, 3, 4, 5, 8, 10, 20]);
        return {
          question: `${capital(an(name))} has a rest energy of ${m} MeV. It flies so fast that its factor 1/√(1 − v²) is ${f}. What is its kinetic energy, in MeV?`,
          right: { value: (f - 1) * m, why: `The total is ${f} × ${m} MeV. It had ${m} of that at rest, so the kinetic energy is ${num(f - 1)} × ${m} = ${num((f - 1) * m, 4)} MeV.` },
          wrong: [
            { value: f * m, why: `That's its total energy, and the ${m} MeV it has at rest is still in there.`, mistake: "rest-energy", work: [`${f} × ${m} = ${num(f * m, 4)} MeV`] },
            { value: m, why: "That's what it has at rest, without any motion.", mistake: "rest-energy", work: [`m c² = ${m} MeV`] },
            { value: (m * (1 - 1 / (f * f))) / 2, why: "That's Newton's ½ m v², which only works for slow things.", mistake: "speed-tells-all", work: [`v² = 1 − 1/${f}² = ${num(1 - 1 / (f * f), 4)}`, `½ × ${m} × ${num(1 - 1 / (f * f), 4)} = ${num((m * (1 - 1 / (f * f))) / 2)} MeV`] },
          ],
          typed: { unit: "MeV", hint: "Find the total energy first, then subtract what it has at rest." },
          solution: [`The total energy is the factor times m c²: ${f} × ${m} = ${num(f * m, 5)} MeV.`, `It has ${m} MeV of that even at rest. What's left is the kinetic energy: ${num(f * m, 5)} − ${m} = ${num((f - 1) * m, 4)} MeV.`],
          sense: `So the push had to supply ${num(f - 1)} m c². ${f >= 2 ? "That's at least as much as the thing has at rest." : "That's still less than the thing has at rest."}`,
          proof: () => m * pushing(0, Math.sqrt(f * f - 1)),
        };
      }
      if (level === 2) {
        const [name, m, volts] = r.pick([["electron", 0.511, [0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1]], ["proton", 938, [150, 200, 250, 400, 500, 600, 800, 1000, 1500, 2000]], ["muon", 105.7, [15, 20, 30, 40, 50, 60, 80, 100, 150, 200]]] as const), K = r.pick(volts), f = 1 + K / m, v = Math.sqrt(1 - 1 / (f * f));
        if (r.chance(0.6)) {
          const newton = Math.sqrt((2 * K) / m);
          return {
            question: `${capital(an(name))}, with m c² = ${m} MeV, is sped up from rest until its kinetic energy is ${num(K)} MeV. How fast is it going then, as a fraction of light speed?`,
            right: { value: v, why: `Its total energy is ${num(m + K, 4)} MeV, which is ${num(f, 4)} times m c². So √(1 − v²) = 1/${num(f, 4)}, and v = ${num(v)}.` },
            wrong: [
              { value: newton, why: newton > 1 ? "That comes from Newton's ½ m v², and it's faster than light." : "That comes from Newton's ½ m v². At this energy it gives too much speed.", mistake: "speed-tells-all", work: [`v² = 2 × ${num(K)} / ${m} = ${num((2 * K) / m)}`, `v = ${num(newton)}`] },
              ...(K > 1.02 * m ? [{ value: Math.sqrt(1 - (m / K) ** 2), why: `You used the ${num(K)} MeV as its total energy. You have to add the ${m} MeV it has at rest.`, mistake: "rest-energy", work: [`${num(K)} / ${m} = ${num(K / m, 4)}`, `√(1 − 1/${num(K / m, 4)}²) = ${num(Math.sqrt(1 - (m / K) ** 2))}`] }] : []),
              { value: v * v, why: "That's v². You still need to take the root.", mistake: "power-left-out", work: [`1 − 1/${num(f, 4)}² = ${num(v * v)}`] },
              { value: 1 / f, why: `That's the root √(1 − v²). You still need to get the speed from it.`, mistake: "stopped-early", work: [`${m} / ${num(m + K, 4)} = ${num(1 / f)}`] },
            ],
            typed: { unit: "of light speed", hint: "What's its total energy, and how many times its m c² is that? That number is 1/√(1 − v²)." },
            solution: [`The total energy is ${m} + ${num(K)} = ${num(m + K, 5)} MeV.`, `In units of m c² that's ${num(m + K, 5)} / ${m} = ${num(f, 4)}. So 1/√(1 − v²) = ${num(f, 4)}.`, `Flip it over and square it: 1 − v² = 1/${num(f, 4)}² = ${num(1 / (f * f), 4)}.`, `v² = ${num(v * v, 4)}, and v = ${num(v)} of light speed.`],
            sense: K < m / 3 ? `The kinetic energy is well below m c², so Newton's ${num(newton)} isn't wildly off yet.` : `Newton would say ${num(newton)}. The more energy there is, the further off he gets.`,
            proof: () => { const p = solve((q) => m * pushing(0, q, 800) - K, 0, 50); return p / Math.hypot(1, p); },
          };
        }
        const u = r.pick([0.5, 0.6, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 0.98]), [what, M] = r.pick(SMALL), g = 1 / S(u), value = (g - 1) * M;
        return {
          question: `How much energy does it take to get ${an(what)}, with m c² = ${M} MeV, from rest to ${u} of light speed? Answer in MeV.`,
          right: { value, why: `At ${u} the factor is ${num(g, 4)}. So its total energy is ${num(g, 4)} × ${M} MeV, and ${num(g - 1, 4)} × ${M} = ${num(value)} MeV of that had to be put in.` },
          wrong: [
            { value: g * M, why: `That's its total energy at the end. The ${M} MeV of rest energy was there from the start, so nobody has to pay for that part.`, mistake: "rest-energy", work: [`${num(g, 4)} × ${M} = ${num(g * M)} MeV`] },
            { value: (M * u * u) / 2, why: "That's Newton's ½ m v², which gives too little for fast things.", mistake: "speed-tells-all", work: [`½ × ${M} × ${u}² = ${num((M * u * u) / 2)} MeV`] },
            { value: (g * g - 1) * M, why: "You divided by 1 − v² itself and left out the root.", mistake: "power-left-out", work: [`1 / ${num(1 - u * u, 4)} = ${num(g * g, 4)}`, `${num(g * g - 1, 4)} × ${M} = ${num((g * g - 1) * M)} MeV`] },
            { value: g - 1, why: "That's the answer in units of m c². The question asks for MeV.", mistake: "stopped-early", work: [`${num(g, 4)} − 1 = ${num(g - 1)}`] },
          ],
          typed: { unit: "MeV", hint: "Take the total energy at the end and subtract what it had at the start. It already had m c² then." },
          solution: [rootLine(u), `The factor is 1/${num(S(u), 4)} = ${num(g, 4)}, so at the end its total energy is ${num(g, 4)} × ${M} = ${num(g * M, 4)} MeV.`, `At the start it had ${M} MeV.`, `The difference had to be put in: ${num(g - 1, 4)} × ${M} = ${num(value)} MeV.`],
          sense: `To get it all the way to light speed, no amount of energy would be enough.`,
          proof: () => M * pushing(0, u * g),
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const a = r.pick([5, 8, 10, 15, 20]), m = r.pick([200, 500, 1000, 2000, 5000]), T = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), F = m * a, year = 3.15e7, q = (F * T * year) / (m * C), v = q / Math.hypot(1, q);
        if (q < 0.4 || q > 2.6) return null;
        return {
          question: `${capital(an(m))} kg probe is pushed from rest with a steady ${num(F)} N for ${T === 0.5 ? "half a year" : T === 1 ? "a year" : `${num(T)} years`} by our clocks. How fast is it going then, as a fraction of light speed? A year is 3.15 × 10⁷ s, and c = 3 × 10⁸ m/s.`,
          right: { value: v, why: `The momentum is ${num(q)} m c. So v/√(1 − v²) = ${num(q)}, and v = ${num(q)}/√(1 + ${num(q)}²) = ${num(v)}.` },
          wrong: [
            { value: q, why: `That's what Newton's m v gives${q > 1 ? ", and it's faster than light" : ""}. You got the momentum right, but part of it goes into the factor and not into the speed.`, mistake: "speed-tells-all", work: [`${num(F)} × ${num(T * year)} / (${num(m)} × 3 × 10⁸) = ${num(q)}`] },
            { value: 1 / Math.hypot(1, q), why: "That's the root √(1 − v²), not the speed.", mistake: "stopped-early", work: [`1/√(1 + ${num(q)}²) = ${num(1 / Math.hypot(1, q))}`] },
            { value: q / (1 + q), why: "You divided by 1 plus the momentum. But here it's the squares that add, and then you take the root.", mistake: "squares-not-sums", work: [`${num(q)} / (1 + ${num(q)}) = ${num(q / (1 + q))}`] },
            { value: (q * q) / (1 + q * q), why: "That's v². You still need to take the root.", mistake: "power-left-out", work: [`${num(q * q)} / ${num(1 + q * q)} = ${num((q * q) / (1 + q * q))}`] },
          ],
          typed: { unit: "of light speed", hint: "With a steady force the momentum grows steadily, p = F × time. Compare that with m c, then solve p = m v/√(1 − v²) for v." },
          solution: [
            `A steady force adds momentum at a steady rate: p = ${num(F)} × ${num(T * year)} = ${num(F * T * year)} kg·m/s.`,
            `Compare with m c = ${num(m)} × 3 × 10⁸ = ${num(m * C)}. So p = ${num(q, 4)} m c. With v as a fraction of light speed, that means v/√(1 − v²) = ${num(q, 4)}.`,
            `Square it: v² = ${num(q * q, 4)} (1 − v²), so v² (1 + ${num(q * q, 4)}) = ${num(q * q, 4)}.`,
            `v² = ${num(q * q, 4)} / ${num(1 + q * q, 4)} = ${num(v * v, 4)}, and v = ${num(v)} of light speed.`,
          ],
          sense: `Newton would say ${num(q)}. If you push twice as long the momentum doubles, but the speed only gets to ${num((2 * q) / Math.hypot(1, 2 * q))}.`,
          // The push gives less and less speed: each little bit counts only by the root cubed.
          proof: () => { let now = 0; const n = 4000, d = q / n; for (let i = 0; i < n; i++) { const half = now + (d / 2) * S(now) ** 3; now += d * S(half) ** 3; } return now; },
        };
      }
      if (kind === 1) {
        const gap = r.pick([3, 6, 12, 15, 30, 60]), n = r.pick([2, 3, 4, 5, 10]), v = 1 - (gap * 1000) / C, g = 1 / S(v), value = gap / (n * n), who = r.pick(["An electron", "A proton", "A muon"]);
        return {
          question: `${who} is only ${gap} km/s slower than light. Now a machine makes its total energy ${n === 2 ? "twice" : `${n} times`} as large. How many km/s slower than light is it then?`,
          right: { value, why: `Near light speed the gap goes with 1/energy². ${n} × ${n} = ${n * n}, so ${gap} / ${n * n} = ${num(value)} km/s.` },
          wrong: [
            { value: gap / n, why: "You made the gap shrink in step with the energy. But it goes with the square of the energy.", mistake: "power-left-out", work: [`${gap} / ${n} = ${num(gap / n)} km/s`] },
            { value: gap * n, why: "More energy brings it closer to light speed, so the gap has to get smaller.", mistake: "upside-down", work: [`${gap} × ${n} = ${num(gap * n)} km/s`] },
            { value: gap, why: "The speed does change, though only a little. The energy and the momentum change a lot.", mistake: "speed-tells-all", work: ["It can't get any faster, so nothing changes"] },
          ],
          typed: { unit: "km/s", hint: "The total energy goes with 1/√(1 − v²). Close to light speed, 1 − v² is about twice the gap." },
          solution: [`Call the gap d, as a fraction of light speed, so v = 1 − d. Then 1 − v² = 2 d − d², and since d is tiny, that's practically 2 d.`, `So the total energy is m c²/√(2 d). To make it ${n} times as large, the root has to get ${n} times smaller.`, `For that, d has to get ${n} × ${n} = ${n * n} times smaller.`, `So the gap is ${gap} / ${n * n} = ${num(value)} km/s.`],
          sense: `The speed only went up by ${num(gap - value)} km/s out of 300,000, while the energy went up to ${n === 2 ? "twice" : `${n} times`} what it was.`,
          proof: () => { const e = n * g, p = Math.sqrt(e * e - 1); return ((1 / (e * (e + p))) * C) / 1000; },
        };
      }
      if (kind === 2) {
        const [name, m, energies] = r.pick([["proton", 0.938, [50, 100, 200, 450, 1000, 3500, 6500, 6800, 7000]], ["electron", 0.000511, [0.1, 0.2, 0.5, 1, 2, 3, 5, 6, 8]]] as const), E = r.pick(energies), g = E / m, value = C / (2 * g * g), small = value < 0.9, f = small ? 100 : 1, unit = small ? "cm/s" : "m/s";
        const plain = (x: number) => num(x * f);
        return {
          question: `In a large ring, each ${name} gets a total energy of ${num(E)} GeV. Its m c² is ${m === 0.938 ? "0.938" : "0.000511"} GeV. How much slower than light is it, in ${unit}? Use c = 3 × 10⁸ m/s.`,
          right: { value: value * f, why: `The factor is ${num(E)} / ${m} = ${num(g)}. The gap is c/(2 × ${num(g)}²) = ${plain(value)} ${unit}.` },
          wrong: [
            { value: (C / (g * g)) * f, why: "That's c (1 − v²). The gap in the speed itself is half of that, because just below 1, v² drops twice as fast as v.", mistake: "power-left-out", work: [`c / ${num(g)}² = ${plain(C / (g * g))} ${unit}`] },
            { value: (C / (2 * g)) * f, why: "You have to square the factor, because 1 − v² is 1/factor².", mistake: "power-left-out", work: [`c / (2 × ${num(g)}) = ${plain(C / (2 * g))} ${unit}`] },
            { value: value * f * (small ? 0.01 : 100), why: small ? "That's in meters a second, and the question asks for centimeters." : "That's in centimeters a second, and the question asks for meters.", mistake: "lost-units", work: [`${num(value * (small ? 1 : 100))} ${small ? "m/s" : "cm/s"}`] },
          ],
          typed: { unit, hint: "The factor is the total energy divided by m c². Then 1 − v² = 1/factor², and 1 − v is half of that." },
          solution: [`The factor 1/√(1 − v²) is the total energy in units of m c²: ${num(E)} / ${m} = ${num(g, 4)}.`, `Flip it over and square it: 1 − v² = 1/${num(g, 4)}² = ${num(1 / (g * g))}.`, `Just below 1, squaring a number doubles its gap to 1. For example, 0.999² is 0.998. So 1 − v is half of what we just found, ${num(1 / (2 * g * g))}.`, `Multiply by c: ${num(1 / (2 * g * g))} × 3 × 10⁸ = ${num(value)} m/s${small ? `, or ${plain(value)} cm/s` : ""}.`],
          sense: `Out of 300,000 km/s that's next to nothing, and it's all that's left to gain, however much energy you add.`,
          proof: () => { const p = Math.sqrt(g * g - 1); return (C / (g * (g + p))) * f; },
        };
      }
      const [lo, mid, hi] = r.pick([[0, 0.6, 0.8], [0, 0.5, 0.8], [0, 0.6, 0.96], [0, 0.8, 0.96], [0, 0.5, 0.9], [0, 0.4, 0.8], [0, 0.6, 0.9], [0.6, 0.8, 0.96], [0, 0.8, 0.98], [0.5, 0.7, 0.9], [0.8, 0.9, 0.99], [0.6, 0.9, 0.99]] as const), G = (v: number) => 1 / S(v), first = G(mid) - G(lo), second = G(hi) - G(mid), value = second / first, thing = r.pick(["probe", "proton", "electron", "bunch of protons"]);
      return {
        question: `A machine takes ${an(thing)} from ${lo === 0 ? "rest" : lo} to ${mid} of light speed, and then from ${mid} to ${hi}. How many times as much energy does the second part take as the first?`,
        right: { value, why: `The factor goes from ${num(G(lo), 4)} to ${num(G(mid), 4)} to ${num(G(hi), 4)}. The steps are ${num(first, 4)} and ${num(second, 4)}, and ${num(second, 4)} / ${num(first, 4)} = ${num(value)}.` },
        wrong: [
          { value: (hi * hi - mid * mid) / (mid * mid - lo * lo), why: "You compared the squares of the speeds, as in ½ m v². That isn't enough for speeds this high.", mistake: "speed-tells-all", work: [`${num(hi * hi - mid * mid, 4)} / ${num(mid * mid - lo * lo, 4)} = ${num((hi * hi - mid * mid) / (mid * mid - lo * lo))}`] },
          { value: (hi - mid) / (mid - lo), why: "You compared the gains in speed. But the same gain costs more and more as you get closer to light speed.", mistake: "speed-tells-all", work: [`${num(hi - mid)} / ${num(mid - lo)} = ${num((hi - mid) / (mid - lo))}`] },
          { value: G(hi) / G(mid), why: "You compared the total energies at the end of each part. What a part costs is the energy it adds.", mistake: "rest-energy", work: [`${num(G(hi), 4)} / ${num(G(mid), 4)} = ${num(G(hi) / G(mid))}`] },
          { value: first / second, why: "That's the first part compared with the second. The question asks for the second compared with the first.", mistake: "upside-down", work: [`${num(first, 4)} / ${num(second, 4)} = ${num(first / second)}`] },
        ],
        typed: { unit: "times", hint: "Work out the total energy at each of the three speeds, in units of m c². How much does each part add?" },
        solution: [
          `The total energy is m c² times 1/√(1 − v²). At ${lo === 0 ? "rest" : lo} the factor is ${num(G(lo), 4)}.`,
          `At ${mid}: 1/√${num(1 - mid * mid, 4)} = ${num(G(mid), 4)}. The first part adds ${num(first, 4)} m c².`,
          `At ${hi}: 1/√${num(1 - hi * hi, 4)} = ${num(G(hi), 4)}. The second part adds ${num(second, 4)} m c².`,
          `So the second part takes ${num(second, 4)} / ${num(first, 4)} = ${num(value)} times as much.`,
        ],
        sense: `The speed goes up by ${num(hi - mid)} in the second part and by ${num(mid - lo)} in the first. Close to light speed, every bit of speed is expensive.`,
        proof: () => pushing(mid * G(mid), hi * G(hi)) / pushing(lo * G(lo), mid * G(mid)),
      };
    },
  },
  {
    id: "heat-has-mass", name: "Energy inside a thing has mass",
    spot: "Something gets hotter, gets wound up or charged, or crashes and sticks together. What's its mass then?",
    teach: [
      "Take a closed box that's hard to push. Why is it hard? Because of everything inside. Put in a stone, and it gets harder. Now take out the stone and let something race back and forth in there instead. It has energy, and that makes the box harder to push, too. From outside you can't tell the difference, and we call both of them mass.",
      "The exchange rate is c². One kilogram stands for 9 × 10¹⁶ joules, so one joule adds almost nothing, and for thousands of years nobody noticed. When you charge the battery of an electric car, it gains a few millionths of a gram.",
      "So when two things stick together, don't add their masses. Add their total energies, the m c² at rest and the kinetic energy too. If the lump ends up at rest, that sum divided by c² is its mass.",
      "If the lump is still moving, part of the energy is its own motion. Then you have to take out the momentum first, using squares: M² = E² − p², in units where c is 1.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 2, mass2: 2, velocity1: 3, velocity2: -3, bounciness: 0 }, sliders: ["velocity1", "velocity2", "mass1", "mass2"] },
      guess: "Two carts of 2 kg roll at each other at 3 m/s and stick together. How much kinetic energy is there before the crash, and how much after it? And where did it go?",
      saw: "It's 18 J before and 0 J after. The carts got warmer by exactly those 18 J. So together they now have more mass than 4 kg, by 18 / (9 × 10¹⁶) = 2 × 10⁻¹⁶ kg. That's about as much as one very small bacterium.",
    },
    plan: [
      "Write down the total energy before. For each piece, that's its m c² times its factor 1/√(1 − v²).",
      "Write down the total momentum before, with signs. Is it zero?",
      "If it's zero, the lump is at rest, and M is the total energy divided by c².",
      "If it isn't, the lump keeps moving. Then M = √(E² − p²), with everything in kilograms.",
      "Whatever M has beyond the masses of the pieces at rest is the mass of the heat.",
    ],
    say: {
      ask: "Does a hot potato really have more mass than the same potato when it's cold?",
      points: ["Yes, by the heat divided by c²", "Mass is all the energy a thing has when it's at rest", "c² is so large that no scale can show the difference", "In nuclei and in the Sun the same effect is big enough to measure"],
      model: "Yes. Mass is all the energy a thing has when it's at rest, and heat is part of that. So the hot potato is a little harder to push, and the Earth pulls on it a little harder. But you have to divide the heat by c², which is 9 with sixteen zeros. What you get is about two millionths of a millionth of the potato, and no scale can show that. In atomic nuclei the energies are so large that people can measure the difference.",
    },
    step: "What was added?",
    before: { lesson: "conservation-of-energy", what: "energy changes form, and the total stays the same" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.3)) {
          const n = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), what = r.pick(["the water of a swimming pool", "a large tank of water", "ten tonnes of iron", "the batteries of an electric ferry", "the storage batteries of a wind farm"]);
          return {
            question: `How much energy must go into ${what} so that ${/batteries/.test(what) ? "their" : "its"} mass grows by ${n} millionths of a gram? Answer in units of 10⁷ J. One millionth of a gram is 10⁻⁹ kg.`,
            right: { value: 9 * n, why: `${n} × 10⁻⁹ kg × 9 × 10¹⁶ = ${num(9 * n)} × 10⁷ J.` },
            wrong: [
              { value: n * 0.3 / 1e7, why: "You used c instead of c². The square makes it 300 million times larger.", mistake: "power-left-out", work: [`${n} × 10⁻⁹ × 3 × 10⁸ = ${num(0.3 * n)} J`] },
              { value: 9 * n * 1000, why: "You put in the millionths of a gram as if they were millionths of a kilogram.", mistake: "lost-units", work: [`${n} × 10⁻⁶ × 9 × 10¹⁶ = ${num(9 * n)} × 10¹⁰ J`] },
              { value: 4.5 * n, why: "The ½ comes from ½ m v². There isn't one in E = m c².", mistake: "speed-tells-all", work: [`½ × ${n} × 10⁻⁹ × 9 × 10¹⁶ = ${num(4.5 * n)} × 10⁷ J`] },
            ],
            typed: { unit: "× 10⁷ J", hint: "Energy = extra mass × c², with c² = 9 × 10¹⁶." },
            solution: [`The extra mass is ${n} × 10⁻⁹ kg.`, `Each kilogram stands for c² = 9 × 10¹⁶ joules. So the energy is ${n} × 10⁻⁹ × 9 × 10¹⁶ = ${num(9 * n)} × 10⁷ J.`],
            sense: `You'd get about that much from ${num((90 * n) / 32, 2)} liters of gasoline. That's a lot of energy for a mass nobody could ever feel.`,
            proof: () => solve((e) => (e * 1e7) / 8.988e16 - n * 1e-9, 0, 1e4),
          };
        }
        const k = r.pick([1, 1.2, 1.5, 2, 2.5, 3]), back = r.chance(0.35);
        const [gain, loss, base, unit, kg] = r.pick([
          ["The battery of an electric car is charged with", "The battery of an electric car gives off", 1.44e8, "millionths of a gram", 1e-9],
          ["A tank of water is heated and takes in", "A tank of hot water cools and gives off", 3.6e7, "millionths of a gram", 1e-9],
          ["The water in a swimming pool warms up and takes in", "The water in a swimming pool cools and gives off", 9e8, "millionths of a gram", 1e-9],
          ["A block of steel is heated until it glows and takes in", "A glowing block of steel cools and gives off", 2.7e8, "millionths of a gram", 1e-9],
          ["A kettle of water is heated and takes in", "A kettle of boiling water cools and gives off", 3.6e5, "billionths of a gram", 1e-12],
          ["The battery of a laptop is charged with", "The battery of a laptop gives off", 1.8e5, "billionths of a gram", 1e-12],
          ["The water in a lake warms up over the summer and takes in", "The water in a lake cools in the fall and gives off", 1.8e14, "grams", 1e-3],
        ] as const), E = base * k, value = E / C2 / kg;
        return {
          question: `${back ? loss : gain} ${num(E)} J. By how much does its mass ${back ? "shrink" : "grow"}, in ${unit}? ${unit === "grams" ? "" : `One of those is ${num(kg)} kg.`}`.trim(),
          right: { value, why: `Mass is energy divided by c²: ${num(E)} / (9 × 10¹⁶) = ${num(E / C2)} kg.` },
          wrong: [
            { value: 0, why: "It's true that the atoms are all still there. But the energy inside counts as mass too, and that has changed.", mistake: "mass-is-stuff", work: ["The same atoms, so the same mass"] },
            { value: E / C / kg, why: "You divided by c, and it has to be c². Otherwise everybody would notice.", mistake: "power-left-out", work: [`${num(E)} / (3 × 10⁸) = ${num(E / C)} kg`] },
            { value: value * 1000, why: "That's a thousand times too much. A gram is a thousandth of a kilogram, so watch the zeros.", mistake: "lost-units", work: [`${num(E / C2)} kg read as ${num(value * 1000)} ${unit}`] },
          ],
          typed: { unit, hint: "An energy E has a mass of E/c², with c² = 9 × 10¹⁶. That gives you kilograms." },
          solution: [`Any energy inside a thing counts as mass, and the mass is E/c².`, `${num(E)} / (9 × 10¹⁶) = ${num(E / C2)} kg.`, `${unit === "grams" ? "A gram" : `Each of those ${unit}`} is ${num(kg)} kg, so that's ${num(value)} ${unit}.`],
          sense: unit === "grams" ? "That's all, for a whole lake. It shows you how large c² is." : "No scale in the world could show a difference that small on something that heavy. That's why nobody noticed before Einstein.",
          // Let the energy come in as two flashes of light from opposite sides. For someone who drifts past, both slant a little, and their momentum to the side must turn up in the thing.
          proof: () => { const c = 2.998e8, drift = 1e-3, flash = E / 2 / c; return (2 * flash * Math.sin(Math.asin(drift))) / (drift * c) / kg; },
        };
      }
      const Q = [0.28, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.96] as const;
      if (level === 2) {
        const kind = r.int(0, 3), v = r.pick(Q), g = 1 / S(v), m = r.pick([0.5, 1, 1.5, 2, 3, 4, 5]);
        if (kind === 3) {
          const j = r.pick([0.9, 1.8, 2.7, 3.6, 4.5, 7.2, 9, 18]), e = (j * 1e16) / C2, M = 2 * m + 2 * e;
          return {
            question: `Two lumps of ${num(m)} kg each fly at each other from opposite sides, equally fast. Each one has a kinetic energy of ${num(j)} × 10¹⁶ J. They stick together, and nothing escapes. What is the mass of the lump, in kg?`,
            right: { value: M, why: `Each lump's kinetic energy counts as ${num(j)} × 10¹⁶ / (9 × 10¹⁶) = ${num(e)} kg. Add that twice to the ${num(2 * m)} kg of clay.` },
            wrong: [
              { value: 2 * m, why: "That's only the clay. The kinetic energy turned into heat, and heat has mass.", mistake: "mass-is-stuff", work: [`${num(m)} + ${num(m)} = ${num(2 * m)} kg`] },
              { value: 2 * m + e, why: "You counted the kinetic energy of one lump. But both of them were moving.", mistake: "one-part-only", work: [`${num(2 * m)} + ${num(e)} = ${num(2 * m + e)} kg`] },
              { value: 2 * e, why: "That's what the heat adds. You still need to add the clay itself.", mistake: "stopped-early", work: [`2 × ${num(e)} = ${num(2 * e)} kg`] },
            ],
            typed: { unit: "kg", hint: "How many kilograms does one lump's kinetic energy stand for? Then put everything together." },
            solution: [`They come from opposite sides, equally fast, so the big lump is at rest. All the kinetic energy turned into heat.`, `One lump brings ${num(j)} × 10¹⁶ J of it, and that stands for ${num(j)} / 9 = ${num(e)} kg.`, `The clay is 2 × ${num(m)} = ${num(2 * m)} kg, and the heat is 2 × ${num(e)} = ${num(2 * e)} kg.`, `Together that's ${num(M)} kg.`],
            sense: `That's ${num(2 * j)} × 10¹⁶ J of heat. A large power plant takes ${num((2 * j * 1e16) / 3.15e16, 2)} years to make that much.`,
            proof: () => { const f = 1 + e / m, u = Math.sqrt(1 - 1 / (f * f)); return 2 * Math.hypot(1, u * f) * m; },
          };
        }
        const n = kind === 1 ? 4 : 2, clay = n * m, M = clay * g, heat = M - clay, askHeat = kind === 2;
        const scene = n === 4 ? `Four lumps of ${num(m)} kg each fly toward one point, from the north, the south, the east and the west, each` : r.pick([`Two lumps of ${num(m)} kg each meet head-on, each`, `Two equal balls of putty, ${num(m)} kg each, crash into each other head-on, each`]);
        return {
          question: `${scene} at ${v} of light speed. They stick together, and nothing escapes, not even heat. ${askHeat ? "How many kilograms of the big lump are heat?" : "What is the mass of the big lump, in kg?"}`,
          right: { value: askHeat ? heat : M, why: askHeat ? `The big lump is ${num(clay)} / ${num(S(v), 4)} = ${num(M)} kg. The clay alone is ${num(clay)} kg, so ${num(heat)} kg is heat.` : `Each lump counts for ${num(m)} / ${num(S(v), 4)} = ${num(m * g)} kg, and there are ${n} of them.` },
          wrong: askHeat ? [
            { value: M, why: "That's the whole lump, clay and heat together.", mistake: "stopped-early", work: [`${num(clay)} / ${num(S(v), 4)} = ${num(M)} kg`] },
            { value: heat / 2, why: "That's the heat from one lump. The other one brings just as much.", mistake: "one-part-only", work: [`${num(m * g, 5)} − ${num(m)} = ${num(heat / 2)} kg`] },
            { value: m * v * v, why: "You used Newton's ½ m v² for each lump. The real kinetic energy is larger than that.", mistake: "speed-tells-all", work: [`2 × ½ × ${num(m)} × ${v}² = ${num(m * v * v)} kg`] },
            { value: clay * (g * g - 1), why: "You divided by 1 − v² itself and left out the root.", mistake: "power-left-out", work: [`${num(clay)} / ${num(1 - v * v, 4)} = ${num(clay * g * g, 5)}`, `${num(clay * g * g, 5)} − ${num(clay)} = ${num(clay * (g * g - 1))} kg`] },
          ] : [
            { value: clay, why: "You only counted the clay. But the kinetic energy turned into heat, and heat has mass.", mistake: "mass-is-stuff", work: [`${n} × ${num(m)} = ${num(clay)} kg`] },
            { value: heat, why: `That's what the heat adds. The ${num(clay)} kg of clay is still there too.`, mistake: "stopped-early", work: [`${num(M, 5)} − ${num(clay)} = ${num(heat)} kg`] },
            { value: clay * S(v), why: "You multiplied by the root. But the kinetic energy adds mass, so the lump has to have more than the pieces.", mistake: "upside-down", work: [`${num(clay)} × ${num(S(v), 4)} = ${num(clay * S(v))} kg`] },
            { value: clay * g * g, why: "You divided by 1 − v² itself and left out the root.", mistake: "power-left-out", work: [`${num(clay)} / ${num(1 - v * v, 4)} = ${num(clay * g * g)} kg`] },
          ],
          typed: { unit: "kg", hint: `Each lump counts for m/√(1 − v²)${askHeat ? ". Then subtract the clay that was there from the start" : ""}.` },
          solution: [
            `The momenta cancel, so the big lump is at rest. That means its mass is the total energy divided by c².`,
            rootLine(v),
            `Each lump brings ${num(m)} / ${num(S(v), 4)} = ${num(m * g, 4)} kg, with its kinetic energy included. ${n === 2 ? "Both" : "All four"} together make ${num(M, 4)} kg.`,
            ...(askHeat ? [`The clay alone is ${num(clay)} kg, so ${num(M, 5)} − ${num(clay)} = ${num(heat)} kg is heat.`] : []),
          ],
          sense: askHeat ? "Once the lump has cooled down completely, exactly this much mass has left with the heat." : `That's ${num(heat)} kg more than the clay. Once all the heat has leaked out, you're back to ${num(clay)} kg.`,
          // Drift past slowly and compare the sideways momentum before and after.
          proof: () => { const s = 1e-4, e = ours(s, 0, v, 1), across = e.y / e.t, whole = Math.hypot(s, across); return (n * m * s) / S(whole) / s - (askHeat ? clay : 0); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const v = r.pick([0.5, 0.6, 0.8, 0.9, 0.96]), g = 1 / S(v), m1 = r.pick([1, 2, 3, 4, 5]), m2 = r.pick([1, 2, 3, 4, 6]), E = g * m1 + m2, p = g * m1 * v, M = Math.sqrt(E * E - p * p);
        return {
          question: `A lump of ${m1} kg flies at ${v} of light speed into a lump of ${m2} kg that is at rest. They stick together, and no heat escapes. What is the mass of the big lump, in kg? Remember that it keeps moving.`,
          right: { value: M, why: `In kilograms, the energy is ${num(E, 4)} and the momentum is ${num(p, 4)}. So M = √(${num(E, 4)}² − ${num(p, 4)}²) = ${num(M)} kg.` },
          wrong: [
            { value: E, why: "That's the total energy divided by c². But the lump keeps moving, and part of the energy is that motion. So you have to take out the momentum.", mistake: "one-part-only", work: [`${num(g * m1, 4)} + ${m2} = ${num(E)} kg`] },
            { value: m1 + m2, why: "You only counted the clay. Part of the kinetic energy turned into heat, and heat has mass.", mistake: "mass-is-stuff", work: [`${m1} + ${m2} = ${m1 + m2} kg`] },
            { value: E - p, why: "You just subtracted the momentum. Energy and momentum have to be squared first.", mistake: "squares-not-sums", work: [`${num(E, 4)} − ${num(p, 4)} = ${num(E - p)} kg`] },
            { value: E * E - p * p, why: "That's M². You still need to take the root.", mistake: "power-left-out", work: [`${num(E, 4)}² − ${num(p, 4)}² = ${num(E * E - p * p)}`] },
          ],
          typed: { unit: "kg", hint: "First find the total energy and the total momentum, with c = 1. Then use E² = p² + M² for the big lump." },
          solution: [
            `Set c = 1 and measure everything in kilograms. The factor of the fast lump is 1/${num(S(v), 4)} = ${num(g, 4)}.`,
            `The energy is ${num(g, 4)} × ${m1} + ${m2} = ${num(E, 4)}, because the lump at rest brings its ${m2} too.`,
            `The momentum is ${num(g, 4)} × ${m1} × ${v} = ${num(p, 4)}. Both stay the same in the crash.`,
            `For the big lump E² = p² + M². So M² = ${num(E * E, 4)} − ${num(p * p, 4)} = ${num(M * M, 4)}.`,
            `So M = ${num(M)} kg.`,
          ],
          sense: `It's more than the ${m1 + m2} kg of clay because of the heat, and less than ${num(E)} because the lump keeps moving.`,
          // Ride along with the big lump: there the momenta cancel, and all the energy is its mass.
          proof: () => { const at = (V: number) => { const a = add(v, -V); return { p: (m1 * a) / S(a) - (m2 * V) / S(V), e: m1 / S(a) + m2 / S(V) }; }; return at(solve((V) => at(V).p, 0, v)).e; },
        };
      }
      if (kind === 1) {
        const m = r.pick([1, 1.5, 2, 3, 4, 5]), f = r.pick([1.1, 1.2, 1.25, 1.4, 1.5, 1.6, 1.8, 2, 2.5]), M = 2 * m * f, v = Math.sqrt(1 - 1 / (f * f));
        return {
          question: `Two lumps of ${num(m)} kg each flew at each other, equally fast, and stuck together. The big lump is at rest and has a mass of ${num(M)} kg, with all its heat still inside. How fast was each lump going, as a fraction of light speed?`,
          right: { value: v, why: `Each lump counted for ${num(M / 2)} kg instead of ${num(m)}, so its factor was ${num(f)}, and v = √(1 − 1/${num(f)}²) = ${num(v)}.` },
          wrong: [
            { value: Math.sqrt(2 * (f - 1)), why: "You used ½ m v² for the kinetic energy, and that only works for slow things.", mistake: "speed-tells-all", work: [`½ v² = ${num(f - 1)}`, `v = ${num(Math.sqrt(2 * (f - 1)))}`] },
            { value: 1 / f, why: "That's the root √(1 − v²). You still need to get v from it.", mistake: "stopped-early", work: [`${num(2 * m)} / ${num(M)} = ${num(1 / f)}`] },
            { value: v * v, why: "That's v². You still need to take the root.", mistake: "power-left-out", work: [`1 − ${num(1 / f, 4)}² = ${num(v * v)}`] },
          ],
          typed: { unit: "of light speed", hint: "How many kilograms did each lump count for? Divide that by its mass at rest, and you have its factor 1/√(1 − v²)." },
          solution: [`The big lump is at rest, so its ${num(M)} kg is the total energy, and each lump brought half of that, ${num(M / 2)} kg.`, `At rest each one has ${num(m)} kg, so its factor was ${num(M / 2)} / ${num(m)} = ${num(f)}.`, `1/√(1 − v²) = ${num(f)}, so 1 − v² = 1/${num(f)}² = ${num(1 / (f * f), 4)}.`, `v² = ${num(v * v, 4)}, and v = ${num(v)} of light speed.`],
          sense: `Of the ${num(M)} kg, ${num(M - 2 * m)} kg is heat. At a few hundred meters a second, no scale could find the difference.`,
          proof: () => { const p = solve((q) => m * (1 + pushing(0, q, 600)) - M / 2, 0, 20); return p / Math.hypot(1, p); },
        };
      }
      const [v1, say1, m1, v2, say2, m2] = r.pick([[0.6, "0.6", 16, 0.8, "0.8", 9], [5 / 13, "5/13", 9, 0.6, "0.6", 5], [5 / 13, "5/13", 16, 0.8, "0.8", 5], [0.6, "0.6", 16, 12 / 13, "12/13", 5], [0.8, "0.8", 9, 12 / 13, "12/13", 5], [0.6, "0.6", 32, 0.96, "0.96", 7], [0.8, "0.8", 18, 0.96, "0.96", 7]] as const), k = r.pick([0.1, 0.2, 0.25, 0.5, 1]), turn = r.chance(0.5);
      const [va, sa, a, vb, sb, b] = turn ? [v2, say2, m2 * k, v1, say1, m1 * k] : [v1, say1, m1 * k, v2, say2, m2 * k], E = a / S(va) + b / S(vb), q = (a * va) / S(va) / b;
      if (r.chance(0.5)) return {
        question: `A lump of ${num(a)} kg at ${sa} of light speed and a lump of ${num(b)} kg at ${sb} of light speed meet head-on and stick together. The big lump is at rest, and no heat escapes. How many kilograms of it are heat?`,
        right: { value: E - a - b, why: `The two bring ${num(a / S(va), 4)} kg and ${num(b / S(vb), 4)} kg, which makes ${num(E, 4)} kg. The clay is ${num(a + b)} kg, so ${num(E - a - b)} kg is heat.` },
        wrong: [
          { value: E, why: "That's the whole lump, clay and heat together.", mistake: "stopped-early", work: [`${num(a / S(va), 4)} + ${num(b / S(vb), 4)} = ${num(E)} kg`] },
          { value: (a * va * va + b * vb * vb) / 2, why: "You used Newton's ½ m v² for the kinetic energy, and that only works for slow things.", mistake: "speed-tells-all", work: [`½ × ${num(a)} × ${num(va * va)} + ½ × ${num(b)} × ${num(vb * vb)} = ${num((a * va * va + b * vb * vb) / 2)} kg`] },
          { value: a / S(va) - a, why: `That's the heat from the first lump. The second one brings some too.`, mistake: "one-part-only", work: [`${num(a / S(va), 5)} − ${num(a)} = ${num(a / S(va) - a)} kg`] },
        ],
        typed: { unit: "kg", hint: "Each lump counts for m/√(1 − v²). Add the two and subtract the clay." },
        solution: [`The big lump is at rest, so its mass is the total energy divided by c².`, `For the first lump the root is ${num(S(va), 4)}, so it brings ${num(a)} / ${num(S(va), 4)} = ${num(a / S(va), 4)} kg.`, `For the second lump the root is ${num(S(vb), 4)}, so it brings ${num(b)} / ${num(S(vb), 4)} = ${num(b / S(vb), 4)} kg.`, `Together that's ${num(E, 4)} kg. The clay is ${num(a)} + ${num(b)} = ${num(a + b)} kg.`, `${num(E, 5)} − ${num(a + b, 5)} = ${num(E - a - b)} kg is heat.`],
        sense: "The lighter one had to be faster, or the big lump wouldn't have ended up at rest.",
        proof: () => a * pushing(0, va / S(va)) + b * pushing(0, vb / S(vb)),
      };
      return {
        question: `A lump of ${num(a)} kg flies at ${sa} of light speed. A lump of ${num(b)} kg meets it head-on, they stick together, and the big lump is at rest. How fast was the second one going, as a fraction of light speed?`,
        right: { value: vb, why: `Their momenta had to be equally large. The first one's is ${num(a * va / S(va), 4)}, so for the second v/√(1 − v²) = ${num(q, 4)}, and v = ${num(vb)}.` },
        wrong: [
          { value: (a * va) / b, why: `You used Newton's m v for the momentum${(a * va) / b > 1 ? ", and that comes out faster than light" : ""}. Both need the factor 1/√(1 − v²).`, mistake: "speed-tells-all", work: [`${num(a)} × ${sa} / ${num(b)} = ${num((a * va) / b)}`] },
          { value: q, why: "That's v/√(1 − v²) for the second lump. You still need to get v from it.", mistake: "stopped-early", work: [`${num(a * va / S(va), 4)} / ${num(b)} = ${num(q)}`] },
          { value: va, why: "That works for equal lumps. Here the masses are different, and it's the momenta that have to match.", mistake: "one-part-only", work: ["Both equally fast"] },
          { value: (q * q) / (1 + q * q), why: "That's v². You still need to take the root.", mistake: "power-left-out", work: [`${num(q * q, 4)} / ${num(1 + q * q, 4)} = ${num((q * q) / (1 + q * q))}`] },
        ],
        typed: { unit: "of light speed", hint: "The big lump is at rest, so the two momenta were equally large. Each one is m v/√(1 − v²)." },
        solution: [`The big lump has no momentum, so the two momenta were equal and opposite.`, `The first one's momentum is ${num(a)} × ${sa} / ${num(S(va), 4)} = ${num((a * va) / S(va), 4)}, with c = 1.`, `The second one's is ${num(b)} × v/√(1 − v²), and it has to be the same. So v/√(1 − v²) = ${num(q, 4)}.`, `Square it and solve: v² = ${num(q * q, 4)} / (1 + ${num(q * q, 4)}) = ${num(vb * vb, 4)}, so v = ${num(vb)}.`],
        sense: a > b ? "It's the lighter one, so it had to be faster, and it was." : "It's the heavier one, so it didn't have to be as fast.",
        // Whoever drifts slowly past sees the whole energy drift too. Try speeds until the pushes on both sides are equal.
        proof: () => { const push = (m: number, v: number) => { const n = 2000; let p = 0; for (let i = 0; i < n; i++) p += (v / n) / S(((i + 0.5) * v) / n) ** 3; return m * p; }; return solve((v) => push(b, v) - push(a, va), 0.01, 0.995); },
      };
    },
  },
  {
    id: "weigh-first", name: "Energy from missing mass",
    spot: "Mass disappears and energy comes out, in the Sun, in a power plant, or when nuclei join or split. Or you're asked how many joules a mass stands for.",
    teach: [
      "Think of a store that takes two kinds of money. Joules are the pennies, and kilograms are bills worth 9 × 10¹⁶ pennies each. Tear a tiny scrap off one of those bills and you can trade it for truckloads of pennies. That's why such a small mass gives so much energy.",
      "So how do you find out what a reaction gives? Weigh everything that goes in, and weigh everything that comes out. Whatever is missing has left as energy, and you multiply it by c². You don't need to know anything about what went on inside.",
      "Most of the mass stays. When hydrogen turns into helium, 7 grams of each kilogram go missing. When uranium splits, it's a little less than 1 gram. In burning it's so little that no scale could find it. Only matter and antimatter can turn into light completely.",
    ],
    plan: [
      "Which way are you going, from a mass to joules or from joules to a mass?",
      "Which mass disappeared? Usually it's only a small fraction of the fuel.",
      "Turn it into kilograms, and remember that a percent is one part in a hundred.",
      "Multiply by c² = 9 × 10¹⁶. To go from energy to mass, divide by it.",
      "Compare it with something you know. One gram gives 9 × 10¹³ J, which is about a day of a large power plant.",
    ],
    say: {
      ask: "Someone says, \"The Sun is burning hydrogen.\" How would you correct that?",
      points: ["There's no fire, because nothing is combining with oxygen", "Hydrogen nuclei join and make helium", "The helium has 0.7% less mass than the hydrogen", "The missing mass, times c², is the energy that shines"],
      model: "It isn't a fire. In a fire, fuel combines with oxygen, and a Sun like that would have gone out long before there were any people. In the Sun, hydrogen nuclei join and become helium. If you weigh both, the helium has 0.7% less mass. That missing part turned into light and heat, 9 times ten to the 16 joules for every kilogram that's missing. So the Sun gets lighter as it shines.",
    },
    step: "Weigh first, understand later",
    before: { lesson: "conservation-of-energy", what: "how to keep track of energy, before and after" },
    make: (r, level): Made | null => {
      /** Another way: count electrons. Each of them weighs 9.109 × 10⁻³¹ kg and gives 0.511 MeV when it vanishes. */
      const byCounting = (kg: number) => (kg / 9.109e-31) * 0.511e6 * 1.602e-19;
      const split = (x: number): [number, number] => { const p = Math.floor(Math.log10(x) + 1e-9); return [x / 10 ** p, p]; };
      const ten = (p: number) => num(10 ** p);
      if (level === 1) {
        if (r.chance(0.5)) {
          const [what, g] = r.pick([["a raisin", 1], ["a paper clip", 0.5], ["a grain of rice", 0.02], ["a coin", 5], ["a letter", 20], ["a grain of sugar", 0.0006], ["a pencil", 4], ["an egg", 60], ["a small key", 10], ["a drop of water", 0.05], ["a bar of chocolate", 100], ["a tennis ball", 58], ["a feather", 0.01], ["a cup of tea", 200], ["a match", 0.1], ["a sheet of paper", 5]] as const), kg = g / 1000, E = kg * C2, [front, p] = split(E);
          return {
            question: `How much energy is in the mass of ${what}, which is ${num(g)} ${g === 1 ? "gram" : "grams"}? Answer in units of ${ten(p)} J.`,
            right: { value: front, why: `${num(kg)} kg × 9 × 10¹⁶ = ${num(E)} J.` },
            wrong: [
              { value: front * 1000, why: "You put in the grams as if they were kilograms. That makes it a thousand times too much.", mistake: "lost-units", work: [`${num(g)} × 9 × 10¹⁶ = ${num(g * C2)} J`] },
              { value: front / 2, why: "The ½ comes from ½ m v². There isn't one in E = m c².", mistake: "speed-tells-all", work: [`½ × ${num(kg)} × 9 × 10¹⁶ = ${num(E / 2)} J`] },
              { value: (kg * C) / 10 ** p, why: "You multiplied by c instead of c². The square is what makes the number so huge.", mistake: "power-left-out", work: [`${num(kg)} × 3 × 10⁸ = ${num(kg * C)} J`] },
            ],
            typed: { unit: `× ${ten(p)} J`, hint: "First turn the mass into kilograms. Then use E = m c², with c² = 9 × 10¹⁶." },
            solution: [`${num(g)} ${g === 1 ? "gram is" : "grams are"} ${num(kg)} kg.`, `E = m c² = ${num(kg)} × 9 × 10¹⁶ = ${num(E)} J.`, `In units of ${ten(p)} J that's ${num(front)}.`],
            sense: E > 1.7e14 ? `A large power plant would run for ${num(E / 1e9 / 86400, 2)} days on that, if you could get it all out.` : E > 4e12 ? `A large power plant would run for ${num(E / 1e9 / 3600, 2)} hours on that, if you could get it all out.` : `That's as much as you'd get from ${num(E / 3.2e7, 2)} liters of gasoline. But nobody knows a practical way to get it out.`,
            proof: () => byCounting(kg) / 10 ** p,
          };
        }
        const [what, E, when] = r.pick([["A summer thunderstorm releases", 9e14, "within an hour"], ["A village uses", 3.6e13, "in a year"], ["A small town uses", 5.4e14, "in a year"], ["A city uses", 1.8e16, "in a year"], ["A large power plant makes", 9e13, "in a day"], ["A wind farm makes", 2.7e15, "in a year"], ["A big ship uses", 1.8e14, "on its way around the world"], ["A large volcano gives off", 9e17, "in one eruption"]] as const), k = r.pick([1, 0.5, 2, 1.5, 0.8, 1.2]), e = E * k, kg = e / C2, grams = kg * 1000;
        return {
          question: `${what} ${num(e)} J ${when}. How many grams of mass does that energy stand for?`,
          right: { value: grams, why: `${num(e)} / (9 × 10¹⁶) = ${num(kg)} kg, and that's ${of(grams, "gram")}.` },
          wrong: [
            { value: kg, why: "That's in kilograms, and the question asks for grams.", mistake: "lost-units", work: [`${num(e)} / (9 × 10¹⁶) = ${num(kg)}`] },
            { value: (e / C) * 1000, why: "You divided by c. It has to be c², which is 300 million times larger.", mistake: "power-left-out", work: [`${num(e)} / (3 × 10⁸) = ${num(e / C)} kg`] },
            { value: grams * 2, why: "The ½ from ½ m v² slipped in. There isn't one in E = m c².", mistake: "speed-tells-all", work: [`m = 2 E/c² = ${num(2 * kg)} kg`] },
          ],
          typed: { unit: "grams", hint: "Divide the energy by c² and you get kilograms. How many grams is that?" },
          solution: [`E = m c², so m = E/c².`, `${num(e)} / (9 × 10¹⁶) = ${num(kg)} kg.`, `One kilogram is 1,000 grams, so that's ${of(grams, "gram")}.`],
          sense: "It's amazing how little mass that is, and it shows you how large c² is.",
          proof: () => solve((x) => byCounting(x / 1000) - e, 0, 1e6),
        };
      }
      const REACTIONS = [
        [[["a nucleus of deuterium", 1875.61], ["one of tritium", 2808.92]], [["a helium nucleus", 3727.38], ["a neutron", 939.57]], "This is the reaction people are trying to use for fusion power plants."],
        [[["a nucleus of deuterium", 1875.61], ["another one", 1875.61]], [["a nucleus of light helium", 2808.39], ["a neutron", 939.57]], "There's deuterium in every glass of water. About one in 6,000 hydrogen atoms has a nucleus like that."],
        [[["a nucleus of deuterium", 1875.61], ["another one", 1875.61]], [["a tritium nucleus", 2808.92], ["a proton", 938.27]], "The same two nuclei can also react in another way, and the masses tell you how much energy each way gives."],
        [[["a nucleus of deuterium", 1875.61], ["one of light helium", 2808.39]], [["a helium nucleus", 3727.38], ["a proton", 938.27]], "It gives more than almost any other reaction of light nuclei."],
        [[["a proton", 938.27], ["a neutron", 939.57]], [["a nucleus of deuterium", 1875.61]], "Light with just a little more than this much energy can break the deuterium apart again."],
        [[["a proton", 938.27], ["a nucleus of deuterium", 1875.61]], [["a nucleus of light helium", 2808.39]], "This is one of the steps in the core of the Sun."],
        [[["a proton", 938.27], ["a lithium nucleus", 6533.83]], [["a helium nucleus", 3727.38], ["another one", 3727.38]], "In 1932 this was the first reaction where people measured both the missing mass and the energy, and the two agreed."],
        [[["a neutron", 939.57], ["a light lithium nucleus", 5601.52]], [["a helium nucleus", 3727.38], ["a tritium nucleus", 2808.92]], "This is how tritium can be made."],
        [[["a nucleus of light helium", 2808.39], ["another one", 2808.39]], [["a helium nucleus", 3727.38], ["two protons with", 1876.54]], "In the core of the Sun this is the last step on the way to helium."],
      ] as const;
      const list = (side: readonly (readonly [string, number])[]) => side.map(([name, m]) => `${name}${name.endsWith("with") ? "" : ","} ${num(m, 6)} MeV${name.endsWith("with") ? " together" : ""}`).join(", and ");
      const sum = (side: readonly (readonly [string, number])[]) => side.reduce((t, [, m]) => t + m, 0);
      const terms = (side: readonly (readonly [string, number])[]) => side.map(([, m]) => num(m, 6)).join(" + ");
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [fuel, turn, into, share, text, g] = r.pick([["hydrogen", "turn", " into helium", 0.007, "0.7%", [1, 2, 5, 10, 50, 100, 1000]], ["uranium", "split", "", 0.0009, "0.09%", [1, 5, 10, 100, 500, 1000, 2000]], ["heavy hydrogen", "turn", " into helium and neutrons", 0.0038, "0.38%", [1, 2, 5, 10, 20, 100, 500]]] as const), grams = r.pick(g), kg = grams / 1000, lost = kg * share, E = lost * C2, [front, p] = split(E);
          return {
            question: `${num(grams)} ${grams === 1 ? "gram" : "grams"} of ${fuel} ${turn}${grams === 1 ? "s" : ""}${into}. Afterward, about ${text} of the mass is missing. How much energy comes out, in units of ${ten(p)} J?`,
            right: { value: front, why: `${text} of ${num(kg)} kg is ${num(lost)} kg. Multiply by 9 × 10¹⁶ and you get ${num(E)} J.` },
            wrong: [
              { value: (kg * C2) / 10 ** p, why: "You turned all of the fuel into energy. But nearly all of its mass is still there afterward, in other nuclei.", mistake: "one-part-only", work: [`${num(kg)} × 9 × 10¹⁶ = ${num(kg * C2)} J`] },
              { value: front * 100, why: `${text} is ${num(share)}, not ${num(share * 100)}. A percent is one part in a hundred.`, mistake: "lost-units", work: [`${num(kg)} × ${num(share * 100)} × 9 × 10¹⁶ = ${num(E * 100)} J`] },
              { value: front * 1000, why: "You put in the grams as if they were kilograms.", mistake: "lost-units", work: [`${num(grams)} × ${num(share)} × 9 × 10¹⁶ = ${num(E * 1000)} J`] },
              { value: (kg * (1 - share) * C2) / 10 ** p, why: "That's the part that stays. Only the missing part turned into energy.", mistake: "one-part-only", work: [`${num(kg * (1 - share), 4)} × 9 × 10¹⁶ J`] },
            ],
            typed: { unit: `× ${ten(p)} J`, hint: "How many kilograms are missing? Multiply only those by c²." },
            solution: [`Only the missing mass turns into energy. As a fraction, ${text} is ${num(share)}.`, `${num(grams)} ${grams === 1 ? "gram is" : "grams are"} ${num(kg)} kg, so ${num(kg)} × ${num(share)} = ${num(lost)} kg is missing.`, `E = ${num(lost)} × 9 × 10¹⁶ = ${num(E)} J.`],
            sense: `To get that much from coal, you'd have to burn ${num(E / 3e10, 2)} tonnes of it.`,
            proof: () => (byCounting(kg) - byCounting(kg * (1 - share))) / 10 ** p,
          };
        }
        if (kind === 1) {
          const g = r.pick([0.1, 0.2, 0.5, 1, 1.5, 2, 3, 4, 5, 8, 10]), [fuel, per] = r.pick([["coal", 3e7], ["dry wood", 1.5e7], ["natural gas", 5e7], ["fuel oil", 4.2e7]] as const), E = (g / 1000) * C2, tonnes = E / per / 1000;
          return {
            question: `One kilogram of ${fuel} gives ${num(per)} J when it burns. How many tonnes of it would give as much energy as ${num(g)} ${g === 1 ? "gram" : "grams"} of matter, if all of that mass could be turned into energy?`,
            right: { value: tonnes, why: `The mass gives ${num(g / 1000)} × 9 × 10¹⁶ = ${num(E)} J. Divide that by ${num(per)} J for each kilogram of fuel, and you get ${num(E / per)} kg.` },
            wrong: [
              { value: E / per, why: "That's in kilograms. A tonne is 1,000 of them.", mistake: "lost-units", work: [`${num(E)} / (${num(per)}) = ${num(E / per)}`] },
              { value: tonnes / 2, why: "The ½ comes from ½ m v². There isn't one in E = m c².", mistake: "speed-tells-all", work: [`½ × ${num(g / 1000)} × 9 × 10¹⁶ = ${num(E / 2)} J`] },
              { value: ((g / 1000) * C) / per / 1000, why: "You used c instead of c². Without the square, a gram of anything would only give about as much as a spoonful of fuel.", mistake: "power-left-out", work: [`${num(g / 1000)} × 3 × 10⁸ = ${num((g / 1000) * C)} J`] },
            ],
            typed: { unit: "tonnes", hint: "First find the energy of the mass in joules. Then see how many kilograms of fuel give that much." },
            solution: [`${num(g)} ${g === 1 ? "gram is" : "grams are"} ${num(g / 1000)} kg, so E = ${num(g / 1000)} × 9 × 10¹⁶ = ${num(E)} J.`, `Each kilogram of ${fuel} gives ${num(per)} J. So you need ${num(E)} / (${num(per)}) = ${num(E / per)} kg.`, `That's ${num(tonnes)} tonnes.`],
            sense: `A freight train carries about 3,000 tonnes. So ${num(g)} ${g === 1 ? "gram could replace" : "grams could replace"} ${tonnes < 2500 ? "part of a train" : tonnes < 3600 ? "a whole train" : `${num(tonnes / 3000, 2)} trains`} full of ${fuel}.`,
            proof: () => byCounting(g / 1000) / per / 1000,
          };
        }
        const [before, after, note] = r.pick(REACTIONS), inn = sum(before), out = sum(after), Q = inn - out, each = r.chance(0.25);
        if (each) {
          const value = (100 * Q) / inn;
          return {
            question: `Physicists give the masses of nuclei as energies, m c² in MeV. Two particles meet and react: ${list(before)}. Out ${after.length > 1 ? "come" : "comes"} ${list(after)}. What percent of the mass turned into energy?`,
            right: { value, why: `What's missing is ${num(inn, 6)} − ${num(out, 6)} = ${num(Q, 4)} MeV, and ${num(Q, 4)} / ${num(inn, 6)} is ${num(value)}%.` },
            wrong: [
              { value: Q, why: "That's the missing energy in MeV. You still need to compare it with what went in.", mistake: "stopped-early", work: [`${num(inn, 6)} − ${num(out, 6)} = ${num(Q)}`] },
              { value: value / 100, why: "That's the plain fraction. In percent it's 100 times as large.", mistake: "lost-units", work: [`${num(Q, 4)} / ${num(inn, 6)} = ${num(value / 100)}`] },
              { value: 100 - value, why: "That's the part that stays. The question asks for the part that's missing.", mistake: "one-part-only", work: [`${num(out, 6)} / ${num(inn, 6)} = ${num(100 - value)}%`] },
            ],
            typed: { unit: "%", hint: "How much is missing afterward? Compare that with everything that went in." },
            solution: [`Before: ${terms(before)} = ${num(inn, 6)} MeV.`, `After: ${after.length > 1 ? `${terms(after)} = ` : ""}${num(out, 6)} MeV.`, `So ${num(Q, 4)} MeV is missing. As a fraction that's ${num(Q, 4)} / ${num(inn, 6)} = ${num(value / 100)}, or ${num(value)}%.`],
            sense: `That may not look like much. But when coal burns, the mass only changes by about 3 parts in ten billion.`,
            proof: () => { const kg = (x: number) => (x * 1.602e-13) / 8.988e16; return 100 * (1 - kg(out) / kg(inn)); },
          };
        }
        return {
          question: `Physicists give the masses of nuclei as energies, m c² in MeV. Two particles meet and react: ${list(before)}. Out ${after.length > 1 ? "come" : "comes"} ${list(after)}. How much energy is released, in MeV?`,
          right: { value: Q, why: `It's ${num(inn, 6)} MeV before and ${num(out, 6)} MeV after. The missing ${num(Q, 4)} MeV is released.` },
          wrong: [
            ...(after.length > 1 ? [{ value: inn - after[0][1], why: `You left out the second piece that comes out. Its mass is still there, so it wasn't released.`, mistake: "one-part-only", work: [`${num(inn, 6)} − ${num(after[0][1], 6)} = ${num(inn - after[0][1], 6)}`] }] : []),
            { value: inn, why: "That's everything that went in. Most of it is still there afterward as mass.", mistake: "one-part-only", work: [`${terms(before)} = ${num(inn, 6)}`] },
            { value: Q * 9, why: "You multiplied by c² again. But these masses are already given as m c², in MeV.", mistake: "lost-units", work: [`${num(Q, 4)} × 9 = ${num(Q * 9)}`] },
          ],
          typed: { unit: "MeV", hint: "Add up what goes in and what comes out, and compare the two." },
          solution: [`Before: ${terms(before)} = ${num(inn, 6)} MeV.`, `After: ${after.length > 1 ? `${terms(after)} = ` : ""}${num(out, 6)} MeV.`, `The difference is ${num(inn, 6)} − ${num(out, 6)} = ${num(Q, 4)} MeV. It can't just disappear, so it comes out as motion and light.`],
          sense: `${note} An atom in a fire only gives a few millionths of an MeV.`,
          // Weigh in kilograms, and let the electrons say how much energy a kilogram is.
          proof: () => { const kg = (x: number) => (x / 0.511) * 9.109e-31; return byCounting(kg(inn) - kg(out)) / 1.602e-13; },
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const [star, P] = r.pick([["The Sun", 3.8], ["Sirius", 97], ["Tau Ceti", 1.9], ["Epsilon Eridani", 1.3], ["Altair", 41], ["Procyon", 27], ["Vega", 180], ["Alpha Centauri A", 5.8]] as const), lost = (P * 1e26) / C2 / 1e9, fuel = lost / 0.007, askFuel = r.chance(0.6);
        return {
          question: `${star} shines with ${num(P)} × 10²⁶ joules every second. It turns hydrogen into helium, and 0.7% of the mass goes missing. ${askFuel ? "How many million tonnes of hydrogen does it use up every second?" : "How many million tonnes lighter does it get every second?"} A million tonnes is 10⁹ kg.`,
          right: { value: askFuel ? fuel : lost, why: askFuel ? `The light carries off ${num(P)} × 10²⁶ / (9 × 10¹⁶) kg, which is ${num(lost)} million tonnes. That's 0.7% of the hydrogen, so it used ${num(lost)} / 0.007 = ${num(fuel)}.` : `${num(P)} × 10²⁶ / (9 × 10¹⁶) = ${num(lost * 1e9)} kg, and that's ${num(lost)} million tonnes.` },
          wrong: askFuel ? [
            { value: lost, why: "That's the mass that turned into light. It's only 0.7% of the hydrogen that was used.", mistake: "stopped-early", work: [`${num(P)} × 10²⁶ / (9 × 10¹⁶) = ${num(lost * 1e9)} kg`] },
            { value: lost * 0.007, why: "You took 0.7% of the missing mass. It's the other way around: the missing mass is 0.7% of the fuel.", mistake: "upside-down", work: [`${num(lost)} × 0.007 = ${num(lost * 0.007)}`] },
            { value: lost / 0.7, why: "You divided by 0.7, but 0.7% is 0.007.", mistake: "lost-units", work: [`${num(lost)} / 0.7 = ${num(lost / 0.7)}`] },
          ] : [
            { value: fuel, why: "That's the hydrogen it uses. Most of that stays in the star as helium.", mistake: "one-part-only", work: [`${num(lost)} / 0.007 = ${num(fuel)}`] },
            { value: lost * 0.007, why: "The energy already tells you how much mass is gone. You'd only need the 0.7% to find out how much hydrogen that took.", mistake: "one-part-only", work: [`${num(lost)} × 0.007 = ${num(lost * 0.007)}`] },
            { value: (P * 1e26) / C / 1e9, why: "You divided by c instead of c². If that were right, the star would be gone in no time.", mistake: "power-left-out", work: [`${num(P)} × 10²⁶ / (3 × 10⁸) = ${num((P * 1e26) / C)} kg`] },
          ],
          typed: { unit: "million tonnes", hint: askFuel ? "First find the mass that leaves as light in a second. What is that 0.7% of?" : "Take the energy of one second's light and divide by c². That's the mass that leaves." },
          solution: [`Every second the star gives off ${num(P)} × 10²⁶ J. That stands for ${num(P)} × 10²⁶ / (9 × 10¹⁶) = ${num(lost * 1e9)} kg.`, `So it gets ${num(lost)} million tonnes lighter every second.`, askFuel ? `That's 0.7% of the hydrogen that takes part, so the hydrogen is ${num(lost, 4)} / 0.007 = ${num(fuel)} million tonnes.` : `It uses much more hydrogen than that, ${num(lost, 4)} / 0.007 = ${num(fuel)} million tonnes. But nearly all of that stays, as helium.`],
          sense: "A star has so much mass that it can keep this up for hundreds of millions of years, and many last for billions.",
          proof: () => { const used = solve((x) => byCounting(x * 1e9) - byCounting(x * 1e9 * 0.993) - P * 1e26, 0, 1e7); return askFuel ? used : used - 0.993 * used; },
        };
      }
      if (kind === 1) {
        const P = r.pick([0.5, 0.9, 1, 1.2, 1.4, 1.6]), part = r.pick([0.3, 0.33, 0.35, 0.36]), [span, T] = r.pick([["a year", 3.15e7], ["a month", 2.6e6], ["a week", 6.05e5]] as const), heat = (P * 1e9 * T) / part, grams = (heat / C2) * 1000;
        return {
          question: `A nuclear power plant sends out ${num(P * 1e9)} joules of electric energy every second. Only ${num(part * 100)}% of its heat turns into electric energy. How many grams of mass disappear in its core in ${span}, which is ${num(T)} s?`,
          right: { value: grams, why: `The core makes ${num(P * 1e9)} × ${num(T)} / ${part} = ${num(heat)} J of heat. Divide by 9 × 10¹⁶ and you get ${num(grams / 1000)} kg.` },
          wrong: [
            { value: grams * part, why: `You left out the waste heat. For every joule that goes into the wires, the core has to make ${num(1 / part)} joules of heat.`, mistake: "one-part-only", work: [`${num(P * 1e9)} × ${num(T)} / (9 × 10¹⁶) = ${num((grams * part) / 1000)} kg`] },
            { value: grams / 1000, why: "That's in kilograms, and the question asks for grams.", mistake: "lost-units", work: [`${num(heat)} / (9 × 10¹⁶) = ${num(grams / 1000)}`] },
            { value: grams * part * part, why: `You multiplied by ${part}. There's more heat than electric energy, so divide.`, mistake: "upside-down", work: [`${num(P * 1e9 * T)} × ${part} = ${num(P * 1e9 * T * part)} J`] },
          ],
          typed: { unit: "grams", hint: "How much electric energy is that altogether? How much heat does it take? Then use m = E/c²." },
          solution: [`The electric energy in ${span} is ${num(P * 1e9)} × ${num(T)} = ${num(P * 1e9 * T)} J.`, `That's only ${num(part * 100)}% of the heat, so the core makes ${num(P * 1e9 * T, 4)} / ${part} = ${num(heat)} J.`, `m = ${num(heat, 4)} / (9 × 10¹⁶) = ${num(grams / 1000)} kg, or ${num(grams)} grams.`],
          sense: `About a thousand times as much uranium has to split for that, roughly ${num(grams, 2)} kg. Nearly all of its mass is still there in the used fuel, as lighter atoms.`,
          proof: () => { let mass = 0; const n = 1000; for (let i = 0; i < n; i++) mass += solve((x) => part * byCounting(x) - (P * 1e9 * T) / n, 0, 100); return mass * 1000; },
        };
      }
      if (kind === 2) {
        const mg = r.pick([1, 2, 5, 10, 20, 50]), [what, P, unit, per] = r.pick([["a ship's engine of 3 × 10⁷ watts", 3e7, "hours", 3600], ["a town that uses 2 × 10⁷ watts", 2e7, "hours", 3600], ["a subway network that draws 10⁸ watts", 1e8, "minutes", 60], ["a fast train of 8 × 10⁶ watts", 8e6, "days", 86400]] as const), E = 2 * mg * 1e-6 * C2, value = E / P / per;
        return {
          question: `${num(mg)} ${mg === 1 ? "milligram" : "milligrams"} of antimatter ${mg === 1 ? "meets" : "meet"} ordinary matter, and all of it vanishes along with the matter it meets. For how many ${unit} could that energy run ${what}? A watt is one joule a second.`,
          right: { value, why: `As much matter vanishes as antimatter, so that's 2 × ${num(mg)} mg. It gives ${num(E)} J, and ${num(E)} / (${num(P)}) = ${num(E / P)} seconds.` },
          wrong: [
            { value: value / 2, why: "You only counted the antimatter. Every bit of it takes an equal amount of ordinary matter with it.", mistake: "one-part-only", work: [`${num(mg)} × 10⁻⁶ × 9 × 10¹⁶ = ${num(E / 2)} J`] },
            { value: E / P, why: `That's in seconds, and the question asks for ${unit}.`, mistake: "lost-units", work: [`${num(E)} / (${num(P)}) = ${num(E / P)}`] },
            { value: value * 1000, why: "A milligram is a millionth of a kilogram, not a thousandth.", mistake: "lost-units", work: [`2 × ${num(mg)} × 10⁻³ × 9 × 10¹⁶ = ${num(E * 1000)} J`] },
          ],
          typed: { unit, hint: "When antimatter vanishes, what vanishes along with it? A milligram is 10⁻⁶ kg." },
          solution: [`Each antiparticle vanishes together with a particle of the same mass. So 2 × ${num(mg)} = ${num(2 * mg)} mg of mass is gone.`, `That's ${num(2 * mg)} × 10⁻⁶ kg, and E = ${num(2 * mg)} × 10⁻⁶ × 9 × 10¹⁶ = ${num(E)} J.`, `At ${num(P)} joules every second it lasts ${num(E)} / (${num(P)}) = ${num(E / P)} s.`, `In ${unit} that's ${num(E / P, 4)} / ${num(per)} = ${num(value)}.`],
          sense: "Don't count on it as a fuel, though. Making antimatter takes far more energy than you get back.",
          proof: () => { const pairs = (mg * 1e-6) / 9.109e-31; return (pairs * 2 * 0.511e6 * 1.602e-19) / P / per; },
        };
      }
      const [before, after] = r.pick(REACTIONS), inn = sum(before), Q = inn - sum(after), share = Q / inn, grams = r.pick([1, 2, 5, 10, 50]), E = (share * grams * C2) / 1000, [front, p] = split(E);
      return {
        question: `Two particles meet and react: ${list(before)}. Out ${after.length > 1 ? "come" : "comes"} ${list(after)}. The masses are given as m c². How much energy ${grams === 1 ? "does 1 gram" : `do ${num(grams)} grams`} of this fuel give if all of it reacts? Answer in units of ${ten(p)} J.`,
        right: { value: front, why: `Out of ${num(inn, 6)} MeV, ${num(Q, 4)} MeV is missing, which is a fraction of ${num(share)}. For ${num(grams / 1000)} kg that's ${num((share * grams) / 1000)} kg, and multiplying by 9 × 10¹⁶ gives ${num(E)} J.` },
        wrong: [
          { value: ((grams / 1000) * C2) / 10 ** p, why: "You turned all of the fuel into energy. Only the missing part turns into energy.", mistake: "one-part-only", work: [`${num(grams / 1000)} × 9 × 10¹⁶ = ${num((grams / 1000) * C2)} J`] },
          { value: front * 1000, why: "You put in the grams as if they were kilograms.", mistake: "lost-units", work: [`${num(share)} × ${num(grams)} × 9 × 10¹⁶ = ${num(E * 1000)} J`] },
          { value: front * 100, why: "You used the percent as if it were the plain fraction.", mistake: "lost-units", work: [`The missing part is ${num(share * 100)}%, used as ${num(share * 100)}`] },
        ],
        typed: { unit: `× ${ten(p)} J`, hint: "What fraction of the mass is missing after one reaction? The same fraction goes missing from all of the fuel." },
        solution: [`In one reaction there's ${num(inn, 6)} MeV before and ${num(sum(after), 6)} MeV after, so ${num(Q, 4)} MeV is missing.`, `As a fraction of the fuel that's ${num(Q, 4)} / ${num(inn, 6)} = ${num(share, 4)}.`, `Every pair loses the same fraction, so ${num(grams / 1000)} kg of fuel loses ${num((share * grams) / 1000)} kg.`, `E = ${num((share * grams) / 1000)} × 9 × 10¹⁶ = ${num(E)} J.`],
        sense: `That's as much as ${num(E / 3e10, 2)} tonnes of coal gives you, from ${num(grams)} ${grams === 1 ? "gram" : "grams"}.`,
        // Count the pairs of nuclei in the fuel, and let each of them give its share.
        proof: () => { const pair = (inn / 0.511) * 9.109e-31; return ((grams / 1000 / pair) * Q * 1.602e-13) / 10 ** p; },
      };
    },
  },
  {
    id: "one-line", name: "Energy, momentum and mass in one line",
    spot: "A particle breaks up, two particles crash and make new ones, or something has no mass. The energies and masses are given in MeV or GeV.",
    teach: [
      "Draw a right triangle. One short side is the energy the particle has at rest, m c². The other short side is its momentum times c, p c. The long side is its total energy E. That's all there is to E² = (p c)² + (m c²)².",
      "Now change the shape of the triangle. With no momentum, the long side lies right on the mass side, so E = m c². With a huge momentum, the mass side hardly matters, and E is nearly p c. With no mass at all, the two are the same line, and E = p c. The speed is p c divided by E, so it's always below 1, unless there's no mass.",
      "When something breaks up or crashes, energy and momentum are each conserved separately. If a thing at rest breaks in two, the pieces fly off back to back with equal momentum. If they're identical, they also share the energy evenly. If they aren't, the lighter one gets more of the kinetic energy.",
      "If a crash is supposed to make something heavy, you can only use the energy that doesn't have to keep moving. With two equal beams head-on, that's all of it. With a target at rest, most of the energy has to keep going forward with the momentum.",
    ],
    see: {
      demo: { plot: "massshell" },
      guess: "Set the mass to 3 and the momentum to 4. What will the energy be, and the speed? Then turn the mass down to 0 and leave the momentum alone. Does the particle get slower or faster?",
      saw: "The energy is 5, just like in a triangle with sides 3 and 4, and the speed is 4/5 = 0.8. With mass 0 the energy is 4, the same as the momentum, and the speed is 1. The less mass there is, the closer it gets to light speed, and with no mass it's exactly there.",
    },
    plan: [
      "Write down the energy and the momentum before.",
      "Do the same for afterward, with a letter for whatever you don't know. If it was at rest before, the momenta afterward are equal and opposite.",
      "Use E² = (p c)² + (m c²)² for each particle. If you know two of the three, it gives you the third.",
      "The speed is p c divided by E. The kinetic energy is E minus m c².",
    ],
    say: {
      ask: "How can a particle of light have momentum if it has no mass?",
      points: ["Momentum isn't always mass times speed", "For everything, momentum is energy times speed, divided by c²", "Light has energy, so it has momentum, E/c", "A particle like that can only move at c"],
      model: "Mass times speed is only the rule for slow things. The rule that works for everything says that momentum is energy times speed divided by c². Light has energy and it moves at c, so its momentum is E divided by c. You can even measure it, because sunlight pushes a little on whatever it hits. A particle without mass has nothing but the energy of its motion, and it can never go slower than light.",
    },
    step: "Two lines worth keeping",
    before: { lesson: "momentum", what: "the total momentum stays the same in every crash and every breakup" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 4);
        if (kind === 4) {
          const [who, shares, how] = r.pick([["A photon climbs away from a small, very heavy star and loses", ["a tenth", "a fifth", "a quarter"], "of its energy on the way"], ["A photon from a distant galaxy reaches us with", ["half", "a third", "a quarter", "a tenth"], "of the energy it started with"], ["A photon bounces off an electron at rest and keeps", ["half", "a third", "a quarter", "a tenth"], "of its energy"]] as const), f = r.pick<string>(shares);
          const fast = "It's as fast as before, at the speed of light";
          return {
            question: `${who} ${f} ${how}. What happens to its speed?`,
            right: { text: fast, value: fast, why: "Without mass E = p c, and the speed p c/E is 1 at every energy. What changes is its color." },
            wrong: [
              { text: "It's slower now, because it has less energy", value: "slower", why: "That's how it works for a ball. But a photon has no mass, so less energy only makes it redder.", mistake: "speed-tells-all", work: ["Less energy, less speed"] },
              { text: "It's slower, by the root of what's left", value: "root", why: "That comes from ½ m v². A photon has no m, and that formula doesn't work for light.", mistake: "speed-tells-all", work: ["The energy goes with v², so v goes with the root"] },
              { text: "It has stopped, because it's used up", value: "still", why: "It still has energy, and something without mass can never stop.", mistake: "energy-from-nothing" },
            ],
            solution: ["A photon has no mass. So E² = (p c)² + 0, and E = p c.", "The speed of anything is p c/E, as a fraction of light speed. Here that's 1, no matter what the energy is.", "With less energy it has less momentum and it's redder, but its speed stays the same."],
            sense: "In 2009 a flash of gamma rays reached us after seven billion years. Some of its photons had a million times the energy of others, and they still came in within about a second of each other.",
            proof: () => (Math.abs(Math.hypot(0.5, 0) - 0.5) < 1e-12 && [1, 0.1, 0.3].every((E) => E / Math.hypot(E, 0) === 1) ? fast : "no"),
          };
        }
        const [a, b, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [20, 21, 29], [24, 7, 25]] as const), k = r.pick([1, 2, 3, 5, 10, 20, 30, 50]), rest = a * k, pc = b * k, E = c * k;
        if (E > 1600) return null;
        const thing = r.pick(["A particle", "A piece of an atomic nucleus", "A particle from a crash", "A particle in a beam"]);
        if (kind === 0) return {
          question: `${thing} has a rest energy m c² of ${num(rest)} MeV, and its momentum gives p c = ${num(pc)} MeV. What is its total energy, in MeV?`,
          right: { value: E, why: `The two are the short sides of a right triangle: √(${num(pc)}² + ${num(rest)}²) = ${num(E)} MeV.` },
          wrong: [
            { value: rest + pc, why: "You just added them. But they're the two short sides of a right triangle, so you have to use the squares.", mistake: "squares-not-sums", work: [`${num(rest)} + ${num(pc)} = ${num(rest + pc)} MeV`] },
            { value: E * E, why: "That's E². You still need to take the root.", mistake: "power-left-out", work: [`${num(pc)}² + ${num(rest)}² = ${num(E * E)}`] },
            { value: pc, why: "That works for light, which has no mass. This particle has rest energy too.", mistake: "rest-energy", work: [`E = p c = ${num(pc)} MeV`] },
          ],
          typed: { unit: "MeV", hint: "E² = (p c)² + (m c²)²." },
          solution: [`E² = (p c)² + (m c²)² = ${num(pc * pc)} + ${num(rest * rest)} = ${num(E * E)}.`, `Take the root, and E is ${num(E)} MeV.`],
          sense: `It's more than ${num(Math.max(rest, pc))}, the longer of the two short sides, and less than their sum.`,
          proof: () => rest * (1 + pushing(0, pc / rest)),
        };
        if (kind === 1) return {
          question: `${thing} has a total energy of ${num(E)} MeV. Its rest energy m c² is ${num(rest)} MeV. What is its momentum? Give p c in MeV.`,
          right: { value: pc, why: `(p c)² = ${num(E)}² − ${num(rest)}² = ${num(pc * pc)}, and the root is ${num(pc)}.` },
          wrong: [
            { value: E - rest, why: "That's its kinetic energy. To get the momentum you have to use the squares.", mistake: "squares-not-sums", work: [`${num(E)} − ${num(rest)} = ${num(E - rest)} MeV`] },
            { value: Math.hypot(E, rest), why: "You added the squares. But E is the long side of the triangle, so you have to subtract the square of the rest energy.", mistake: "wrong-way", work: [`√(${num(E)}² + ${num(rest)}²) = ${num(Math.hypot(E, rest))}`] },
            { value: E, why: "That only works for light. Part of this energy is rest energy, so p c has to be smaller than E.", mistake: "rest-energy", work: [`p c = E = ${num(E)} MeV`] },
          ],
          typed: { unit: "MeV", hint: "E² = (p c)² + (m c²)². Which of the three don't you know?" },
          solution: [`E² = (p c)² + (m c²)², so (p c)² = E² − (m c²)².`, `${num(E * E)} − ${num(rest * rest)} = ${num(pc * pc)}, and the root is ${num(pc)} MeV.`],
          sense: `It's less than ${num(E)}, as a short side has to be. Physicists would write p = ${num(pc)} MeV/c.`,
          proof: () => solve((q) => rest * (1 + pushing(0, q / rest, 600)) - E, 0, 2 * E),
        };
        if (kind === 2) return {
          question: `${thing} has a total energy of ${num(E)} MeV, and its momentum gives p c = ${num(pc)} MeV. How fast is it, as a fraction of light speed?`,
          right: { value: pc / E, why: `From p = E v/c², v/c is p c divided by E: ${num(pc)} / ${num(E)} = ${num(pc / E)}.` },
          wrong: [
            { value: E / pc, why: "Your fraction is upside down. This would be faster than light.", mistake: "upside-down", work: [`${num(E)} / ${num(pc)} = ${num(E / pc)}`] },
            { value: rest / E, why: "That's the root √(1 − v²), not the speed.", mistake: "stopped-early", work: [`m c² = ${num(rest)}`, `${num(rest)} / ${num(E)} = ${num(rest / E)}`] },
            { value: (pc / E) ** 2, why: "You squared it. The speed is just p c divided by E.", mistake: "power-left-out", work: [`(${num(pc)} / ${num(E)})² = ${num((pc / E) ** 2)}`] },
          ],
          typed: { unit: "of light speed", hint: "Take p = E v/c² and solve it for v/c." },
          solution: ["Start from p = E v/c². Multiply by c and divide by E, and you get v/c = p c/E.", `That's ${num(pc)} / ${num(E)} = ${num(pc / E)} of light speed.`],
          sense: `The third side of the triangle is its rest energy, ${num(rest)} MeV. With less mass and the same momentum it would be faster.`,
          proof: () => solve((v) => rest / S(v) - E, 0, 0.99999),
        };
        const speed = pc / E;
        return {
          question: `${thing} has a total energy of ${num(E)} MeV and flies at ${num(speed, 4)} of light speed. What is its rest energy m c², in MeV?`,
          right: { value: rest, why: `p c = ${num(speed, 4)} × ${num(E)} = ${num(pc)} MeV. So m c² = √(${num(E)}² − ${num(pc)}²) = ${num(rest)} MeV.` },
          wrong: [
            { value: E - pc, why: "You just subtracted p c. You have to square them first.", mistake: "squares-not-sums", work: [`${num(E)} − ${num(pc)} = ${num(E - pc)} MeV`] },
            { value: pc, why: "That's p c. The rest energy is the other short side of the triangle.", mistake: "stopped-early", work: [`${num(speed, 4)} × ${num(E)} = ${num(pc)}`] },
            { value: E / S(speed), why: "You divided by the root. At rest it has less energy than it has now, not more.", mistake: "upside-down", work: [`${num(E)} / ${num(S(speed), 4)} = ${num(E / S(speed))} MeV`] },
          ],
          typed: { unit: "MeV", hint: "The total energy is m c²/√(1 − v²). Solve that for m c²." },
          solution: [`The total energy is m c² divided by √(1 − v²), so m c² is E times that root.`, `√(1 − ${num(speed, 4)}²) = ${num(S(speed), 4)}, and ${num(E)} × ${num(S(speed), 4)} = ${num(rest)} MeV.`],
          sense: "This is how physicists recognize particles. Measure the energy and the speed, and the mass tells you which particle it is.",
          proof: () => solve((m) => Math.hypot(m, pc) - E, 0, E),
        };
      }
      const TWINS = [["neutral kaon", 498, "pions", 140], ["rho particle", 775, "pions", 140], ["phi particle", 1019, "charged kaons", 494], ["D particle", 1865, "charged kaons", 494], ["D particle", 1865, "pions", 140], ["J/psi particle", 3097, "muons", 106], ["J/psi particle", 3097, "protons, one of them an antiproton,", 938], ["neutral B particle", 5280, "protons, one of them an antiproton,", 938], ["particle called the Upsilon", 9460, "tau particles", 1777], ["heavy form of the J/psi", 3773, "D particles", 1865], ["heavy Upsilon particle", 10579, "B particles", 5280]] as const;
      if (level === 2) {
        if (r.chance(0.2)) {
          const [what, M] = r.pick([["neutral pion", 135], ["eta particle", 548], ["Higgs particle", 125000], ["particle made of an electron and its antiparticle", 1.022]] as const);
          return {
            question: `${capital(an(what))} at rest has ${num(M)} MeV. It breaks up into two photons, which have no mass. What is the momentum of each photon? Give p c in MeV.`,
            right: { value: M / 2, why: `They fly off back to back and share the energy, so each gets ${num(M / 2)} MeV. Without mass, p c is the same as E.` },
            wrong: [
              { value: M, why: "That's the energy of both together. Each one has half of it.", mistake: "one-part-only", work: [`${num(M)} MeV for each`] },
              { value: 0, why: "A photon has no mass, but it does have momentum, and it's E/c.", mistake: "speed-tells-all", work: ["No mass, so m v is 0"] },
              { value: M / 4, why: "The ½ comes from ½ m v². For light, p c is just E.", mistake: "speed-tells-all", work: [`½ × ${num(M / 2)} = ${num(M / 4)}`] },
            ],
            typed: { unit: "MeV", hint: "The momentum was zero before. What does that tell you about the two photons? And what does E² = (p c)² + (m c²)² turn into when m = 0?" },
            solution: [`There was no momentum before, so the two fly off back to back with equal momenta.`, `Without mass, E = p c. So equal momenta mean equal energies, and each one has ${num(M)} / 2 = ${num(M / 2)} MeV.`, `And p c is the same number: ${num(M / 2)} MeV.`],
            sense: `All of the mass turned into light. ${M === 1.022 ? "Hospitals use exactly these photons to look inside the body." : "If you measure the two photons, you can work back to the mass they came from."}`,
            proof: () => solve((q) => 2 * Math.hypot(q, 0) - M, 0, 2 * M),
          };
        }
        if (r.chance(0.4)) {
          const [, whole, kids, m] = r.pick(TWINS), pc = Math.round(Math.sqrt((whole * whole) / 4 - m * m)), E = Math.hypot(pc, m), byMotion = r.chance(0.5), K = Math.round(E - m), one = byMotion ? m + K : E, M = 2 * one;
          if (K < 0.1 * m) return null;
          return {
            question: `In a detector, the tracks of two ${kids} start at the same point and go off in opposite directions. ${byMotion ? `Each one has a kinetic energy of ${num(K)} MeV` : `Each one has p c = ${num(pc)} MeV`} and a rest energy of ${num(m)} MeV. They came from one particle that was at rest. What was its mass, as M c² in MeV?`,
            right: { value: M, why: byMotion ? `Each one has a total of ${num(m)} + ${num(K)} = ${num(one)} MeV. The particle at rest had the energy of both, ${num(M)} MeV.` : `Each one has √(${num(pc)}² + ${num(m)}²) = ${num(one)} MeV. The particle at rest had the energy of both, ${num(M, 4)} MeV.` },
            wrong: [
              { value: 2 * m, why: "You only added their masses. But their kinetic energy came from the particle too.", mistake: "mass-is-stuff", work: [`2 × ${num(m)} = ${num(2 * m)} MeV`] },
              { value: one, why: "That's what one of them carries, and there are two.", mistake: "one-part-only", work: [`${num(one, 4)} MeV`] },
              byMotion ? { value: 2 * K, why: "That's their kinetic energy. But their masses came from the particle too.", mistake: "rest-energy", work: [`2 × ${num(K)} = ${num(2 * K)} MeV`] } : { value: 2 * (pc + m), why: "You just added p c and m c². You have to square them first.", mistake: "squares-not-sums", work: [`2 × (${num(pc)} + ${num(m)}) = ${num(2 * (pc + m))} MeV`] },
            ],
            typed: { unit: "MeV", hint: "What's the total energy of each one? The particle wasn't moving, so all of that energy was its mass." },
            solution: [byMotion ? `Each one carries its rest energy and its kinetic energy: ${num(m)} + ${num(K)} = ${num(one)} MeV.` : `Each one carries E = √((p c)² + (m c²)²) = √(${num(pc)}² + ${num(m)}²) = ${num(one, 4)} MeV.`, `They fly off back to back with equal momenta, so the total momentum is zero, as it was before.`, `So the particle at rest had all of this energy as its mass: 2 × ${num(one, 4)} = ${num(M, 4)} MeV.`],
            sense: "This is how short-lived particles are found. Nobody sees them, but whatever they leave behind tells you their mass.",
            proof: () => 2 * m * (1 + pushing(0, Math.sqrt((one / m) ** 2 - 1))),
          };
        }
        const [what, M, kids, m] = r.pick(TWINS), half = M / 2, K = half - m, pc = Math.sqrt(half * half - m * m), v = pc / half, ask = r.pick(v > 0.92 ? (["motion", "momentum"] as const) : (["motion", "momentum", "speed"] as const)), one = kids.replace(/s\b.*$/, "");
        const value = ask === "motion" ? K : ask === "momentum" ? pc : v;
        return {
          question: `${capital(an(what))} at rest has ${num(M)} MeV. It breaks up into two ${kids} of ${num(m)} MeV each. ${ask === "motion" ? "What is the kinetic energy of each one, in MeV?" : ask === "momentum" ? "What is the momentum of each one? Give p c in MeV." : "How fast do they fly, as a fraction of light speed?"}`,
          right: { value, why: ask === "motion" ? `Each one gets half, ${num(half)} MeV, and ${num(m)} of that is its mass. That leaves ${num(K)} MeV of kinetic energy.` : ask === "momentum" ? `Each one gets half, ${num(half)} MeV, and √(${num(half)}² − ${num(m)}²) = ${num(pc)}.` : `Each one has ${num(half)} MeV and p c = ${num(pc, 4)} MeV, so the speed is ${num(pc, 4)} / ${num(half)} = ${num(v)}.` },
          wrong: ask === "motion" ? [
            { value: half, why: "That's the total energy of each one. Its mass is in there too, and only what's left is kinetic energy.", mistake: "rest-energy", work: [`${num(M)} / 2 = ${num(half)} MeV`] },
            { value: 2 * K, why: "That's for both together. Each one gets half.", mistake: "one-part-only", work: [`${num(M)} − 2 × ${num(m)} = ${num(2 * K)} MeV`] },
            { value: M - m, why: "You only subtracted one of the two masses, and you didn't share what's left.", mistake: "one-part-only", work: [`${num(M)} − ${num(m)} = ${num(M - m)} MeV`] },
          ] : ask === "momentum" ? [
            { value: K, why: "That's the kinetic energy. To get the momentum you have to use the squares.", mistake: "squares-not-sums", work: [`${num(half)} − ${num(m)} = ${num(K)}`] },
            { value: half, why: "That only works for things without mass. Part of this energy is the particle's mass.", mistake: "rest-energy", work: [`p c = E = ${num(half)}`] },
            { value: Math.sqrt(M * M - m * m), why: `You gave all ${num(M)} MeV to one of them, but each one gets half.`, mistake: "one-part-only", work: [`√(${num(M)}² − ${num(m)}²) = ${num(Math.sqrt(M * M - m * m))}`] },
          ] : [
            { value: Math.sqrt((2 * K) / m), why: `That comes from Newton's ½ m v²${(2 * K) / m > 1 ? ", and it's faster than light" : ", which only works for slow things"}.`, mistake: "speed-tells-all", work: [`v² = 2 × ${num(K)} / ${num(m)} = ${num((2 * K) / m)}`, `v = ${num(Math.sqrt((2 * K) / m))}`] },
            { value: m / half, why: "That's the root √(1 − v²), not the speed.", mistake: "stopped-early", work: [`${num(m)} / ${num(half)} = ${num(m / half)}`] },
            { value: v * v, why: "That's v². You still need to take the root.", mistake: "power-left-out", work: [`1 − (${num(m)} / ${num(half)})² = ${num(v * v)}`] },
          ],
          typed: { unit: ask === "speed" ? "of light speed" : "MeV", hint: `They're alike, and they came from something at rest. How much of the ${num(M)} MeV does each one get, and how much of that is its mass?` },
          solution: [
            `There was no momentum before, so the two fly off back to back. They're alike, so each one gets half of the energy: ${num(M)} / 2 = ${num(half)} MeV.`,
            ...(ask === "motion" ? [`Of that, ${num(m)} MeV is the mass of the ${one}.`, `What's left is kinetic energy: ${num(half)} − ${num(m)} = ${num(K)} MeV.`] : [`(p c)² = E² − (m c²)² = ${num(half * half, 6)} − ${num(m * m, 6)} = ${num(pc * pc, 6)}.`, `Take the root, and p c = ${num(pc, 4)} MeV.`]),
            ...(ask === "speed" ? [`v/c = p c/E = ${num(pc, 4)} / ${num(half)} = ${num(v)}.`] : []),
          ],
          sense: ask === "motion" ? `So ${num((100 * 2 * K) / M, 2)}% of the ${num(M)} MeV turned from mass into motion.` : ask === "momentum" ? `To check: √(${num(pc, 4)}² + ${num(m)}²) gives ${num(half)} again.` : v < 0.3 ? "Together the two are nearly as heavy as the particle they came from, so there isn't much left for motion." : "It's below 1, as it has to be for anything with mass.",
          // Give both the same push until the energies add up to what was there.
          proof: () => { const q = solve((x) => 2 * m * (1 + pushing(0, x, 500)) - M, 0, 50); return ask === "motion" ? m * pushing(0, q) : ask === "momentum" ? q * m : q / Math.hypot(1, q); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [what, M, one, m1, two, m2] = r.pick([["charged pion", 139.6, "a muon", 105.7, "a neutrino", 0], ["charged kaon", 493.7, "a muon", 105.7, "a neutrino", 0], ["Lambda particle", 1115.7, "a proton", 938.3, "a pion", 139.6], ["Xi particle", 1321.7, "a Lambda particle", 1115.7, "a pion", 139.6], ["Omega particle", 1672.5, "a Lambda particle", 1115.7, "a kaon", 493.7], ["tau particle", 1776.9, "a pion", 139.6, "a neutrino", 0], ["neutral Sigma particle", 1192.6, "a Lambda particle", 1115.7, "a photon", 0], ["charged D particle", 1869.7, "a neutral kaon", 497.6, "a pion", 139.6], ["charged B particle", 5279, "a J/psi particle", 3097, "a kaon", 493.7]] as const);
        const E1 = (M + (m1 * m1 - m2 * m2) / M) / 2, E2 = M - E1, pc = Math.sqrt(E1 * E1 - m1 * m1), first = r.chance(0.5) || m2 === 0, ask = r.pick(["energy", "motion", "momentum"] as const), E = first ? E1 : E2, m = first ? m1 : m2, name = (first ? one : two).replace(/^a /, "the "), diff = Math.abs(m1 * m1 - m2 * m2) / M, value = ask === "energy" ? E : ask === "motion" ? E - m : pc;
        if (value < 1) return null;
        return {
          question: `${capital(an(what))} at rest has ${num(M, 5)} MeV. It breaks up into ${one}${m1 ? ` of ${num(m1, 5)} MeV` : ""} and ${two}, which has ${m2 ? `${num(m2, 5)} MeV` : two === "a photon" ? "no mass" : "practically no mass"}. ${ask === "energy" ? `What is the total energy of ${name}, in MeV?` : ask === "motion" ? `What is the kinetic energy of ${name}, in MeV?` : "What is the momentum of each one? Give p c in MeV."}`,
          right: { value, why: `The two energies add up to ${num(M, 5)}, and because the momenta are equal, they differ by ${num(diff, 4)}. So ${name} has ${num(E, 5)} MeV${ask === "motion" ? `, and ${num(E - m, 4)} of that is kinetic energy` : ask === "momentum" ? `, and p c = ${num(pc, 4)}` : ""}.` },
          wrong: ask === "energy" ? [
            { value: M / 2, why: "Half each only works when the two are alike. Here the momenta are equal, and that gives the heavier one more energy.", mistake: "one-part-only", work: [`${num(M, 5)} / 2 = ${num(M / 2, 5)} MeV`] },
            { value: E - m, why: "That's its kinetic energy. You still need to add its mass.", mistake: "rest-energy", work: [`${num(E, 6)} − ${num(m, 5)} = ${num(E - m)}`] },
            { value: m + (M - m1 - m2) / 2, why: "You shared the kinetic energy evenly. But then their momenta wouldn't be equal.", mistake: "one-part-only", work: [`(${num(M, 5)} − ${num(m1, 5)}${m2 ? ` − ${num(m2, 5)}` : ""}) / 2 = ${num((M - m1 - m2) / 2)}`, `${num(m, 5)} + ${num((M - m1 - m2) / 2)} = ${num(m + (M - m1 - m2) / 2, 4)} MeV`] },
            { value: M - E, why: "That's what the other one carries.", mistake: "stopped-early", work: [`${num(M, 5)} − ${num(E, 5)} = ${num(M - E, 4)}`] },
          ] : ask === "motion" ? [
            { value: (M - m1 - m2) / 2, why: "You shared it evenly. But the momenta have to be equal, and that gives the lighter one more of the kinetic energy.", mistake: "one-part-only", work: [`(${num(M, 5)} − ${num(m1, 5)}${m2 ? ` − ${num(m2, 5)}` : ""}) / 2 = ${num((M - m1 - m2) / 2)} MeV`] },
            { value: M - m1 - m2, why: "That's the kinetic energy of both together.", mistake: "one-part-only", work: [`${num(M, 5)} − ${num(m1, 5)}${m2 ? ` − ${num(m2, 5)}` : ""} = ${num(M - m1 - m2)} MeV`] },
            { value: E, why: "That's its total energy, with its mass still in there.", mistake: "rest-energy", work: [`${num(E, 5)} MeV total`] },
          ] : [
            { value: (M - m1 - m2) / 2, why: "That's half of the kinetic energy. To get the momentum you have to use the squares.", mistake: "squares-not-sums", work: [`(${num(M, 5)} − ${num(m1, 5)}${m2 ? ` − ${num(m2, 5)}` : ""}) / 2 = ${num((M - m1 - m2) / 2)}`] },
            { value: Math.sqrt(Math.max(0, (M * M) / 4 - m1 * m1)) || M / 2, why: "You gave each of them half of the energy. That only works when the two are alike.", mistake: "one-part-only", work: [`E = ${num(M / 2, 5)} MeV for each`] },
            { value: E - m, why: "That's the kinetic energy. To get the momentum you have to use the squares.", mistake: "squares-not-sums", work: [`${num(E, 6)} − ${num(m, 5)} = ${num(E - m)}`] },
            { value: M - m1 - m2, why: "That's the kinetic energy of both together. To get the momentum you have to use the squares.", mistake: "squares-not-sums", work: [`${num(M, 5)} − ${num(m1, 5)}${m2 ? ` − ${num(m2, 5)}` : ""} = ${num(M - m1 - m2)}`] },
          ],
          typed: { unit: "MeV", hint: "The momenta are equal, so E₁² − m₁² = E₂² − m₂². You also know E₁ + E₂. Use E₁² − E₂² = (E₁ + E₂)(E₁ − E₂)." },
          solution: [
            `Set c = 1. The momenta are equal and opposite, so E₁² − m₁² = E₂² − m₂², which means E₁² − E₂² = m₁² − m₂².`,
            `The left side is (E₁ + E₂)(E₁ − E₂), and E₁ + E₂ = ${num(M, 5)}. So the energies differ by ${m2 ? `(${num(m1, 5)}² − ${num(m2, 5)}²)` : `${num(m1, 5)}²`} / ${num(M, 5)} = ${num(diff, 5)} MeV, and the heavier one has more.`,
            `Now you know the sum and the difference. The heavier one has (${num(M, 5)} + ${num(diff, 5)}) / 2 = ${num(E1, 5)} MeV, and the lighter one has ${num(E2, 5)} MeV.`,
            ...(ask === "motion" ? [`For ${name}, ${num(m, 5)} of the ${num(E, 5)} MeV is its mass. That leaves ${num(E, 6)} − ${num(m, 5)} = ${num(E - m)} MeV of kinetic energy.`] : ask === "momentum" ? [`p c = √(${num(E1, 5)}² − ${num(m1, 5)}²) = ${num(pc)} MeV, the same for both.`] : []),
          ],
          sense: ask === "energy" ? `The lighter one has less total energy, but more of the kinetic energy.` : ask === "motion" ? `Of the ${num(M - m1 - m2)} MeV of kinetic energy, the heavier one gets ${num(E1 - m1, 2)} and the lighter one gets ${num(E2 - m2)}.` : "Both have the same momentum, whatever their masses are. Otherwise the total couldn't stay zero.",
          // Try momenta until the two energies add up to the mass that was there.
          proof: () => { const q = solve((x) => Math.hypot(x, m1) + Math.hypot(x, m2) - M, 0, M); return ask === "energy" ? Math.hypot(q, m) : ask === "motion" ? Math.hypot(q, m) - m : q; },
        };
      }
      const m = 0.938;
      if (kind === 1) {
        const E = r.pick([10, 12, 20, 25, 30, 50, 70, 100, 150, 200, 400, 450, 800, 1000, 7000]), free = Math.sqrt(2 * m * m + 2 * E * m), who = r.pick(["A proton", "An antiproton"]);
        return {
          question: `${who} with a total energy of ${num(E)} GeV hits a proton at rest. Each one has m c² = 0.938 GeV. Suppose everything stuck together in one lump. What would the mass of the lump be, as M c² in GeV? That's all there is to make new particles from.`,
          right: { value: free, why: `The total energy is ${num(E + m, 6)} GeV, but the lump keeps moving with all of the momentum. So M² = E² − p² gives √(2 × 0.938² + 2 × ${num(E)} × 0.938) = ${num(free)} GeV.` },
          wrong: [
            { value: E + m, why: "That would be right if the lump were at rest. But it has to carry the momentum, and that ties up a lot of the energy in its motion.", mistake: "one-part-only", work: [`${num(E)} + 0.938 = ${num(E + m, 4)} GeV`] },
            { value: 2 * m, why: "That's only the mass of the two particles at rest. Part of the kinetic energy can turn into mass too.", mistake: "mass-is-stuff", work: ["0.938 + 0.938 = 1.876 GeV"] },
            { value: free * free, why: "That's M². You still need to take the root.", mistake: "power-left-out", work: [`2 × 0.938² + 2 × ${num(E)} × 0.938 = ${num(free * free)}`] },
            { value: 2 * E, why: "That's for two beams that meet head-on. Here one of the two is at rest.", mistake: "one-part-only", work: [`2 × ${num(E)} = ${num(2 * E)} GeV`] },
          ],
          typed: { unit: "GeV", hint: "You know the total energy and the total momentum. With c = 1, the lump has M² = E² − p², and the fast particle has p² = E² − m²." },
          solution: [
            `Set c = 1. Before the crash the energy is ${num(E)} + 0.938, and all of the momentum is in the fast particle, so p² = ${num(E)}² − 0.938².`,
            `The lump has the same energy and the same momentum, so M² = (${num(E)} + 0.938)² − (${num(E)}² − 0.938²).`,
            `Multiply it out, and the ${num(E)}² cancels: M² = 2 × ${num(E)} × 0.938 + 2 × 0.938² = ${num(free * free, 4)}.`,
            `Take the root, and M = ${num(free)} GeV.`,
          ],
          sense: `With two beams of ${num(E)} GeV head-on, all ${num(2 * E)} GeV would be available. That's why people build colliders.`,
          // Ride along with the point in the middle: there both come equally fast, and all their energy is free.
          proof: () => { const V = solve((u) => { const p = Math.sqrt(E * E - m * m); return (p - u * E) / S(u) - (m * u) / S(u); }, 0, 0.99999999); const p = Math.sqrt(E * E - m * m); return (E - V * p + m) / S(V); },
        };
      }
      const [goal, M] = r.pick([["a new proton and antiproton, on top of the two particles that are already there", 4 * m], ["a lump of 10 GeV", 10], ["a lump of 20 GeV", 20], ["a lump of 30 GeV", 30], ["a Z particle of 91 GeV", 91], ["a Higgs particle of 125 GeV", 125], ["a lump of 200 GeV", 200], ["two top quarks with 346 GeV together", 346], ["a lump with the 1,960 GeV of an older collider", 1960], ["a lump with the 13,600 GeV of the largest collider", 13600], ["a lump of 14 GeV", 14], ["a lump of 60 GeV", 60], ["a lump of 1,000 GeV", 1000], ["a lump of 5,000 GeV", 5000]] as const), mover = r.pick(["proton", "antiproton"]), E = (M * M - 2 * m * m) / (2 * m), collider = r.chance(0.5);
      return collider ? {
        question: `In a ring, protons and antiprotons meet head-on with equal energies, so that M c² = ${num(M, 4)} GeV is available. Suppose you shot one beam at protons at rest instead (0.938 GeV each). How many times as much energy would each particle need as in one of the two beams?`,
        right: { value: E / (M / 2), why: `Head-on, ${num(M / 2, 4)} GeV each is enough. With a target at rest it takes ${num(E, 4)} GeV, because the lump has to keep moving. That's ${num(E / (M / 2))} times as much.` },
        wrong: [
          { value: 2, why: "One beam does have to do the work of two. But it also brings momentum, and to keep that going takes far more energy.", mistake: "one-part-only", work: [`${num(M, 4)} / ${num(M / 2, 4)} = 2`] },
          { value: E, why: "That's the energy itself, in GeV. You still need to compare it with one of the two beams.", mistake: "stopped-early", work: [`(${num(M, 4)}² − 2 × 0.938²) / (2 × 0.938) = ${num(E)}`] },
          { value: E / M, why: "You compared it with both beams together. One beam only has half of that.", mistake: "one-part-only", work: [`${num(E, 4)} / ${num(M, 4)} = ${num(E / M)}`] },
        ],
        typed: { unit: "times", hint: "With a target at rest, M² = 2 E m + 2 m², where c = 1. Solve that for E, then compare it with one beam." },
        solution: [`When equal beams meet head-on, the momenta cancel and all the energy is available. So each particle needs ${num(M, 4)} / 2 = ${num(M / 2, 4)} GeV.`, `With a target at rest, M² = (E + m)² − p², and p² = E² − m². That makes M² = 2 E m + 2 m².`, `So E = (${num(M, 4)}² − 2 × 0.938²) / (2 × 0.938) = ${num(E, 4)} GeV.`, `Compared with one beam, that's ${num(E, 4)} / ${num(M / 2, 4)} = ${num(E / (M / 2))} times as much.`],
        sense: "This number grows in step with the goal. For ten times the mass it's about ten times as large, and that's why people build colliders.",
        proof: () => solve((e) => { const p = Math.sqrt(e * e - m * m), u = p / (e + m); return (e - u * p + m) / S(u) - M; }, m * 1.0001, 1e9) / (M / 2),
      } : {
        question: `A beam of ${mover}s is shot at protons at rest. Each particle has m c² = 0.938 GeV. The crash is supposed to make ${goal}, so M c² has to be ${num(M, 4)} GeV. How much total energy does each ${mover} in the beam need, in GeV?`,
        right: { value: E, why: `M² = 2 E m + 2 m² with c = 1. So E = (${num(M, 4)}² − 2 × 0.938²) / (2 × 0.938) = ${num(E)} GeV.` },
        wrong: [
          { value: M - m, why: "That's enough if you only add up energies. But the lump also has to carry the momentum, and you've left no energy for that motion.", mistake: "one-part-only", work: [`${num(M, 4)} − 0.938 = ${num(M - m, 4)} GeV`] },
          { value: M / 2, why: "That's enough for two beams that meet head-on. Here one side is at rest.", mistake: "one-part-only", work: [`${num(M, 4)} / 2 = ${num(M / 2, 4)} GeV`] },
          { value: (M * M) / m, why: "You left out the 2. When you multiply out (E + m)², you get E m twice.", mistake: "power-left-out", work: [`${num(M, 4)}² / 0.938 = ${num((M * M) / m)} GeV`] },
        ],
        typed: { unit: "GeV", hint: "The lump has M² = (E + m)² − p², with p² = E² − m² for the beam. Multiply it out, and E² cancels." },
        solution: [`The lump gets all the energy, E + m, and all the momentum p that the beam particle brings.`, `So M² = (E + m)² − p², and for the beam particle p² = E² − m².`, `Multiply it out, and E² cancels: M² = 2 E m + 2 m².`, `So E = (${num(M, 4)}² − 2 × 0.938²) / (2 × 0.938) = ${num(E)} GeV.`],
        sense: M < 4 ? "A machine in Berkeley was built to do this, giving each proton a kinetic energy of a little over 6 GeV. In 1955 it found the antiproton." : `Head-on, two beams of ${num(M / 2, 4)} GeV would be enough.`,
        proof: () => solve((e) => { const p = Math.sqrt(e * e - m * m), u = p / (e + m); return (e - u * p + m) / S(u) - M; }, m * 1.0001, 1e9),
      };
    },
  },
];

export const coach: LessonCoach = {
  lesson: "relativistic-energy", mistakes, ideas: ideas.map((i) => ({ ...i, make: (r, level) => { const made = i.make(r, level); return telling(made) ? endsAsTyped(made) : null; } })),
  questions: {
    // You wake up in a sealed ship far from any star.
    wkzm7t: {
      idea: "from-inside", level: 1, options: [{ mistake: "speed-can-be-felt" }, { mistake: "all-is-relative" }, null],
      solution: ["Go through the motions one at a time. If the ship glides steadily in a straight line, a ball you let go glides along next to you. You can't detect anything, no matter how fast the ship is.", "If the ship spins, the ball flies straight on while the ship turns around it. So it drifts away to the wall.", "The principle only hides the first kind of motion. So you can find out about the spin, but not about the speed."],
      sense: "You'd feel it yourself. In a spinning ship, your feet get pressed against the outer wall.",
    },
    // At 80% of light speed clocks run slow by 5/3. A trip takes 10 years by Earth clocks.
    cq2my7: {
      idea: "traveling-twin", level: 1,
      typed: [
        { value: 50 / 3, why: "You multiplied by 5/3. That would make the traveler come home older than everyone else, but the traveling clock is the slow one.", mistake: "upside-down", work: ["10 × 5/3 = 16.7 years"] },
        { value: 10, why: "That's the time on Earth. The clock on board runs slower than that.", mistake: "one-time-for-all", work: ["10 years for both"] },
        { value: 3.6, why: "You used 1 − 0.8² itself. You still need to take its root.", mistake: "power-left-out", work: ["1 − 0.64 = 0.36", "10 × 0.36 = 3.6 years"] },
        { value: 2, why: "You took the 80% straight off the time. It's the square of the speed that you subtract from 1, and then you take the root.", mistake: "power-left-out", work: ["10 × (1 − 0.8) = 2 years"] },
      ],
      solution: ["Slow by 5/3 means that while the clocks at home count 5, the clock on board counts 3.", "So divide the years at home by 5/3, which is the same as multiplying by 3/5.", "10 × 3 / 5 = 6 years."],
      sense: "It has to be less than 10. And when you count the birthday flashes in the lesson, you get 6 too.",
    },
    // A ship passes us at 0.5 of light speed and fires a probe forward at 0.6.
    "11wrctb": {
      idea: "adding-speeds", level: 1,
      typed: [
        { value: 1.1, why: "You just added them, and that's faster than light. The clocks and rulers on board aren't the same as ours.", mistake: "plain-adding", work: ["0.6 + 0.5 = 1.1"] },
        { value: 0.6, why: "That's what the crew measures. For us the probe is also carried along by the ship.", mistake: "one-part-only", work: ["0.6, as on board"] },
        { value: 1.43, why: "You multiplied by 1.3, but you have to divide by it.", mistake: "upside-down", work: ["1.1 × 1.3 = 1.43"] },
        { value: 0.143, why: "You subtracted one from the other. That's for a probe fired backward.", mistake: "wrong-way", work: ["(0.6 − 0.5) / (1 − 0.3) = 0.143"] },
      ],
      solution: ["Both speeds point forward, so both are plus. The top is 0.6 + 0.5 = 1.1.", "The bottom is 1 plus their product: 1 + 0.6 × 0.5 = 1.3.", "1.1 / 1.3 = 0.846 of light speed."],
      sense: "It's faster than the ship and faster than 0.6, and it stays below 1.",
    },
    // The ship flies at speed v, and the crew shines a light straight across it.
    iza1hz: {
      idea: "to-the-side", level: 2, options: [{ mistake: "one-time-for-all", work: ["Across still 1, as on board", "Along v, so the total is √(1 + v²), more than 1"] }, { mistake: "one-part-only", work: ["Across √(1 − v²), and nothing else"] }, null],
      solution: ["Split the light's motion into two parts, as we see it.", "Along the flight it keeps up with the ship, at v.", "Across, everything on board is in slow motion for us, so that part is 1 × √(1 − v²).", "The two are at a right angle, so square and add: v² + (1 − v²) = 1. The root of 1 is 1."],
      sense: "It has to come out that way, because light has the same speed for everyone. Only its direction is different for us.",
    },
    // An electron is already at 99.99% of light speed. You double its energy.
    "3d29lh": {
      idea: "push-without-end", level: 2, options: [{ mistake: "speed-tells-all" }, null, { mistake: "speed-tells-all" }],
      solution: ["The total energy is m c²/√(1 − v²/c²). Doubling the energy means the root gets half as large.", "Half the root means a quarter of 1 − v²/c². And close to light speed, that's about twice the gap that's left.", "So the gap shrinks to a quarter, from 0.01% to 0.0025%.", "The speed goes from 99.99% to 99.9975%, while the momentum has about doubled."],
      sense: "There was only 0.01% left to gain, so the speed couldn't have gone up by more than that.",
    },
    // Two lumps, 1 kg each, meet head-on, each at 0.6 of light speed.
    "3mvsil": {
      idea: "heat-has-mass", level: 2,
      typed: [
        { value: 2, why: "You only counted the clay. But the kinetic energy turned into heat inside the lump, and heat has mass.", mistake: "mass-is-stuff", work: ["1 + 1 = 2 kg"] },
        { value: 1.25, why: "That's what one lump brings, and there are two of them.", mistake: "one-part-only", work: ["1 / 0.8 = 1.25 kg"] },
        { value: 1.6, why: "You multiplied by the root. But the kinetic energy adds mass, so the lump has to have more than 2 kg.", mistake: "upside-down", work: ["2 × 0.8 = 1.6 kg"] },
        { value: 0.5, why: "That's only the mass of the heat. The two kilograms of clay are still there too.", mistake: "stopped-early", work: ["2.5 − 2 = 0.5 kg"] },
        { value: 3.125, why: "You divided by 1 − v²/c², which is 0.64. You need its root, 0.8.", mistake: "power-left-out", work: ["2 / 0.64 = 3.125 kg"] },
      ],
      solution: ["They come from opposite sides, equally fast, so the momenta cancel and the big lump is at rest.", "That means its mass is all the energy that came in, divided by c².", "Each lump brings m/√(1 − v²/c²) = 1 / 0.8 = 1.25 kg, with its kinetic energy included.", "The two of them make 2.5 kg. Two kilograms is clay, and half a kilogram is heat."],
      sense: "It's more than 2 kg because nothing escaped. If the lump cools down, half a kilogram of heat leaves and you're back to 2 kg.",
    },
    // How many joules are in 1 kg of matter?
    bo0212: {
      idea: "weigh-first", level: 1,
      typed: [
        { value: 3, why: "You squared the power of ten but not the 3. When you square 3 × 10⁸, both of them get squared.", mistake: "power-left-out", work: ["(3 × 10⁸)² taken as 3 × 10¹⁶"] },
        { value: 4.5, why: "The ½ comes from ½ m v², the kinetic energy of slow things. There isn't one in E = m c².", mistake: "speed-tells-all", work: ["½ × 1 × 9 × 10¹⁶"] },
        { value: 9e16, why: "You have the right energy. But the 10¹⁶ is already in the unit, so you only need the number in front of it.", mistake: "lost-units", work: ["1 × (300,000,000)² = 9 × 10¹⁶"] },
        { value: 6, why: "You doubled the 3. To square a number, multiply it by itself.", mistake: "power-left-out", work: ["3 × 2 = 6"] },
      ],
      solution: ["Use E = m c², with a mass of 1 kg.", "c² = 300,000,000 × 300,000,000. That's 3 × 3 = 9, followed by 8 + 8 = 16 zeros.", "So E = 1 × 9 × 10¹⁶ J, and in units of 10¹⁶ J that's 9."],
      sense: "All the gasoline a car burns in its whole life, some 20,000 liters, gives less than 10¹² J. That's about a hundred thousand times less.",
    },
    // The Sun shines by turning hydrogen into helium. Where does the light's energy come from?
    "31bhq7": {
      idea: "weigh-first", level: 1, options: [null, { mistake: "mass-is-stuff" }, { mistake: "energy-from-nothing" }],
      solution: ["If something shines, something else must have gotten smaller. So weigh what goes in, and weigh what comes out.", "Four hydrogen nuclei go in, and one helium nucleus comes out. The helium has about 0.7% less mass.", "That missing mass, times c², is the energy. It leaves as light and heat."],
      sense: "A Sun that burned like coal would only last a few thousand years. By turning 0.7% of its hydrogen's mass into energy, it can keep going for billions.",
    },
    // A neutral kaon at rest has 498 MeV. It breaks into two pions of 140 MeV each.
    v825vn: {
      idea: "one-line", level: 2,
      typed: [
        { value: 249, why: "That's the total energy of each pion. 140 of that is its mass, and only what's left is kinetic energy.", mistake: "rest-energy", work: ["498 / 2 = 249 MeV"] },
        { value: 218, why: "That's the kinetic energy of both pions together. Each one gets half.", mistake: "one-part-only", work: ["498 − 280 = 218 MeV"] },
        { value: 140, why: "That's the energy a pion has at rest. The question is how much it gets on top of that.", mistake: "rest-energy", work: ["m c² = 140 MeV"] },
        { value: 179, why: "You only subtracted the mass of one pion. Both of them have to come out of the 498.", mistake: "one-part-only", work: ["(498 − 140) / 2 = 179 MeV"] },
      ],
      solution: ["The kaon was at rest, so the pions fly off back to back with equal momenta. They're alike, so each one gets half of the energy: 498 / 2 = 249 MeV.", "Of those 249 MeV, each pion needs 140 for its own mass.", "What's left is kinetic energy: 249 − 140 = 109 MeV."],
      sense: "Check the total: 2 × 140 + 2 × 109 = 498. Nothing is missing.",
    },
    // To make new heavy particles, physicists smash two beams into each other head-on.
    "9m08wt": {
      idea: "one-line", level: 2, options: [null, { mistake: "plain-adding" }, { mistake: "energy-from-nothing" }],
      solution: ["Look at the momentum before the crash. One beam hitting a block has a lot of it, all pointing forward.", "Momentum is conserved. So whatever comes out of the crash has to keep moving forward, and that takes energy that can't become mass.", "With two equal beams head-on, the momenta cancel. The new particle can be at rest, and all of the energy is free to become its mass."],
      sense: "Think of two cars that crash head-on, and one car that hits a parked one. In the first case everything stops, and in the second the wreck slides on.",
    },
  },
};
