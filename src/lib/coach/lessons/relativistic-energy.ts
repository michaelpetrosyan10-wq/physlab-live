/** The coach for "Mass and energy". See README.md in the folder above. */
import { tooClose } from "../build";
import { fromCases, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, num, PEOPLE } from "../write";

const mistakes: Mistake[] = [
  {
    id: "all-is-relative", habit: "limits", name: "Called every motion relative",
    thinking: "\"Everything is relative\" is the one sentence people remember of Einstein. From there it is a short step to say that nothing about motion can be found out from inside, or that two travelers must always find the same.",
    why: [
      "Sit on a swivel chair, shut your eyes and let a friend turn it. You know at once, and your arms are drawn outward. Nobody has to tell you what you are turning compared with. When a bus brakes hard, you know it blindfolded as well.",
      "The principle speaks about one kind of motion only: steady, and in a straight line. Spinning, braking and turning back are not of this kind. They leave marks inside.",
    ],
    fix: "Ask first what kind of motion it is. Only steady motion in a straight line hides from every experiment on board.",
    always: "Steady and straight: hidden. Spinning, braking, turning back: it shows.",
  },
  {
    id: "speed-can-be-felt", habit: "everyday", name: "Thought that speed shows from inside",
    thinking: "In a car or a train you always know that you are moving. It hums and shakes, the wind blows, and trees go by. So speed itself seems to be something that you can feel.",
    why: [
      "Go through what you really notice. The shaking comes from the bumps in the road, the wind from an open window, and the trees are outside. Take these away one by one. On a smooth flight at night you pour water into a cup at 900 km/h, and it falls straight down as in your kitchen.",
      "At this moment you are riding with the Earth around the Sun at 30 km every second. You have never felt it, and no instrument in a closed room has ever shown it.",
    ],
    fix: "Ask what would go differently inside. A bump, a curve or a stop does something. A steady speed does nothing at all.",
    always: "What I feel is bumps and changes, never the speed itself.",
  },
  {
    id: "one-time-for-all", habit: "everyday", name: "Took one time for everybody",
    thinking: "All your life clocks have agreed: yours, the one at the station, a friend's in another city. So time seems to run on by itself, the same for everyone, and one hour seems to be one hour wherever it is spent.",
    why: [
      "They agree because everything you meet is slow. The speed of an airliner holds a clock back by one second in about 90,000 years. Nobody could notice that at the gate.",
      "Fast things show it. A muon at rest lasts about 2 millionths of a second. In a ring at 99.94% of light speed muons lasted 29 times longer by the clocks in the hall. Every laboratory with fast particles has to reckon with this, day after day.",
    ],
    fix: "Say whose clock each time belongs to. Between a moving clock and yours stands the factor 1/√(1 − v²).",
    always: "Write beside every time whose clock it is.",
  },
  {
    id: "news-is-late", habit: "viewpoint", name: "Forgot that the news takes time",
    thinking: "In a room you see things at the moment when they happen, so seeing and happening feel like one and the same. You treated something far away as if it were seen at once.",
    why: [
      "Stand far from someone who hammers a post. You see the hammer come down, and the knock comes later. Sound needs time, and light does too. It takes 8 minutes from the Sun, and 4 years for 4 light-years.",
      "So the flashes of a ship that flies away come late, and each one comes later than the last, because it starts from farther away. We see such a ship turn around long after it has turned.",
    ],
    fix: "Keep two times for every event: when it happens, and when its light arrives. The second is later by one year for each light-year.",
    always: "Seen = happened + one year for every light-year.",
  },
  {
    id: "plain-adding", habit: "limits", name: "Added the speeds plainly",
    thinking: "Walk forward in a moving train, and your speed and the speed of the train add up. That has always worked, for trains, boats and moving walkways, so you did the same here.",
    why: [
      "Shine a lamp forward from a ship at half of light speed. Plain adding says 1.5 for its light. But the light from fast particles has been timed, and some of them were nearly as fast as light themselves. It always came at 1.",
      "The plain rule takes for granted that rulers and clocks on board are the same as ours. They are not. For a walk in a train the mistake is one part in two thousand million million, so nobody could ever have noticed.",
    ],
    fix: "Add the two speeds, and then divide by 1 plus their product.",
    always: "Fast speeds: add them, then divide by 1 plus their product.",
  },
  {
    id: "wrong-way", habit: "direction", name: "Turned a direction around",
    thinking: "You had the right pieces, and one of them went in the wrong way around: toward instead of away, or forward instead of backward. In words the two differ so little that a sign slips easily.",
    why: [
      "Take an extreme. The crew fires a probe backward exactly as fast as the ship flies forward. For us it must stand still. If your sign makes it faster than the ship, the sign has turned over.",
      "It is the same with flashes. From a thing that leaves, each flash has a longer way than the last, so they come in seldom. From a thing that comes at you, they come in thick and fast.",
    ],
    fix: "Choose which way counts as plus, and give every speed its sign before you put it into a rule.",
    always: "A sign before every speed: forward plus, backward minus.",
  },
  {
    id: "one-part-only", habit: "part", name: "Counted only one part",
    thinking: "One piece of the story stands out, and you worked with that one. Another piece is just as real and easier to overlook: the way home, the ship's own motion, the second partner, or the momentum that has to go on.",
    why: [
      "Throw a ball across a flying ship. It moves across, and it also goes along with the ship. If it did only the first, it would be left behind and hit the back wall at once.",
      "In a crash it is the same. The energy, the momentum and both partners have to be in the books, before and after. Leave one out and the books do not balance. That is a handy test.",
    ],
    fix: "Before you calculate, write a list of everything that takes part. Then see to it that each item turns up in your sum.",
    always: "List every piece first, and tick each one off at the end.",
  },
  {
    id: "speed-tells-all", habit: "limits", name: "Let the speed tell the whole story",
    thinking: "With bicycles, balls and cars the speed tells you everything. More energy shows as more speed, and when the speed stays the same, nothing seems to grow. The old rules m v and ½ m v² say just that, and they were always good enough.",
    why: [
      "In the 1960s electrons were sped up with more and more volts and then timed. With 4.5 million volts Newton's rule promises more than 4 times the speed of light. They came in a hair below 1. But where they were stopped, they gave off all the heat that the 4.5 million volts had paid for.",
      "So near light speed the speed hardly moves any more, while energy and momentum go on growing without limit. Nothing of the push is lost.",
    ],
    fix: "Count in energy and momentum, with the factor 1/√(1 − v²) in both. Work out the speed only at the very end.",
    always: "Near light speed count energy and momentum. The speed hardly tells.",
  },
  {
    id: "rest-energy", habit: "names", name: "Mixed up two energies",
    thinking: "A moving particle has two energies that go by nearly the same name: all that it has, and the part that comes from its motion. With a ball you only ever meet the second, so one easily lands in the place of the other.",
    why: [
      "An electron at rest is not without energy. When it meets its partner and both vanish, 0.511 MeV of light come out for each of them, though neither was moving. That is the store m c².",
      "So a particle with 1 m c² of motion has 2 m c² in all. If you take the 1 for everything it has, you find a particle at rest. In truth it flies at 87% of light speed.",
    ],
    fix: "Write one line: all the energy = m c² + the energy of motion. Mark the one you have and the one that is asked for.",
    always: "Ask of every energy: with or without the m c² at rest?",
  },
  {
    id: "mass-is-stuff", habit: "everyday", name: "Took mass for an amount of stuff",
    thinking: "One kilogram of clay and another kilogram of clay make two kilograms. In the kitchen and in the shop it is always so. So mass seems to count the stuff, and heat, motion and light seem to weigh nothing.",
    why: [
      "Weigh one helium atom against the four hydrogen atoms that it can be made from. The helium is 0.7% lighter. This has been measured to many digits. If mass counted stuff, nothing could be missing.",
      "Your scales cannot show it, because c² is so huge. All the heat in a full bathtub has less than a millionth of a gram.",
    ],
    fix: "Take mass as all the energy that a thing has while it sits still, divided by c². Heat, motion inside and wound springs all count.",
    always: "Mass counts all the energy inside, not the pieces.",
  },
  {
    id: "energy-from-nothing", habit: "cause", name: "Let energy appear or vanish",
    thinking: "Something shines, or an effort leads to nothing, and no source and no goal is in sight. Then it feels as if the energy were made on the spot, or used up.",
    why: [
      "People have counted energy for nearly two hundred years, and the books have always balanced. Around 1930 a little was missing when certain atoms decayed. It was not lost. A new particle carried it away, the neutrino.",
      "So take a bright light as a question: what has become less? In the Sun it is the mass, by 4 million tonnes every second.",
    ],
    fix: "Write down everything before and everything after, with m c² for every mass. Then look for what has changed.",
    always: "Something gained energy? Ask what has lost it.",
  },
  {
    id: "power-left-out", habit: "scaling", name: "Left out a square or a root",
    thinking: "You knew what belongs into the formula. But one number had to be squared, or a root had to be taken, and that small sign got lost on the way. Most things in daily life go in step, so the plain number feels right.",
    why: [
      "With c it makes a giant difference. c is 3 × 10⁸ and c² is 9 × 10¹⁶. Without the square a kilogram of anything would hold 300 million joules, and that is only what about ten liters of gasoline give.",
      "With clocks, test half of light speed. Its square is 0.25, so 0.75 is left, and the root of that is 0.87. Such a clock loses 13%. Without the root it would lose 25%, and without the square as well it would be half.",
    ],
    fix: "Write the formula down with its squares and its root before you put in a number.",
    always: "Square first, then subtract, and take the root last.",
  },
  {
    id: "squares-not-sums", habit: "adding", name: "Added where squares belong",
    thinking: "Two numbers belong together, so you added them, or took one from the other, as you would with prices. For energies of one kind that is right, and so it feels right here too.",
    why: [
      "Walk 4 steps east and 3 steps north. You are 5 steps from where you began, not 7. Things that stand at a right angle go together by Pythagoras.",
      "Rest energy and p c go together in the same way. With m c² = 3 and p c = 4 the energy is 5. If it were 7, every bit of momentum would bring a slow stone as much energy as it brings to light. But when you give a heavy stone a push, it hardly gets any.",
    ],
    fix: "Square both, add or subtract the squares, and take the root at the end.",
    always: "Right angle, or m c² with p c: squares first, root last.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. But it lies in the middle of the way, and after some work any number begins to feel like the end.",
    why: [
      "Take two lumps of clay that make one of 2.5 kg. Half a kilogram of it is heat. Both numbers are right, and each of them answers another question.",
      "Or take a traveler at 0.6 of light speed. 1.25 is the factor between the clocks. It is not a number of years. Only together with the 10 years on Earth does it say something about her: 8 years.",
    ],
    fix: "Say in words what your number is, with its unit. Then hold it against the last sentence of the question.",
    always: "Name your number, then read the last sentence once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Turned the fraction over",
    thinking: "You had the right numbers, and you multiplied where you should divide, or put the fraction on its head. Nothing in a formula warns you when that happens.",
    why: [
      "Let the story warn you. A traveler's clock runs slow, so she must come home with fewer years than her brother, never with more. A factor that makes her the older one stands on its head.",
      "Or take an extreme. Near light speed a traveler hardly ages at all, and the momentum of the ship grows without limit. The one must go toward zero and the other toward something huge.",
    ],
    fix: "Say first, in words, whether the answer must come out larger or smaller. Then choose between multiplying and dividing.",
    always: "Larger or smaller? Decide that first, then calculate.",
  },
  {
    id: "lost-units", habit: "units", name: "Lost a unit or some zeros",
    thinking: "Your way was right, but a gram went in as a kilogram, a percent as a whole number, or a few zeros fell away. Nobody has a feeling for numbers like 9 × 10¹⁶, so nothing looked wrong.",
    why: [
      "A gram that vanishes gives 9 × 10¹³ joules, enough for a large power plant for about a day. A kilogram keeps the same plant running for nearly three years. If both come out alike, a unit has been lost.",
      "And a percent is one part in a hundred. 0.7% of a kilogram is 7 grams, and not 0.7 kilograms.",
    ],
    fix: "Turn everything into kilograms, meters, seconds and joules before you start, and keep the power of ten beside each number.",
    always: "Kilograms and joules first. Count the zeros twice.",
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
    id: "from-inside", name: "What shows from inside", concept: true,
    spot: "Somebody sits in a closed cabin, or two travelers compare themselves. The question is what can be found out without looking outside, or whether two people are alike.",
    teach: [
      "Carry a full bowl of soup across the room. While you walk steadily, the soup stays level. Set off, and it climbs up at the back. Stop, and it climbs up in front. Walk around a corner, and it climbs on the outside. The soup is blind and knows nothing of the room, and still it shows every change of your motion.",
      "What it never shows is how fast you walk. That is the principle. Take a clock, a magnet or a lamp in place of the soup: nothing in a closed cabin tells how fast it glides. \"How fast?\" has no answer until you say \"compared with what\".",
      "This is not a play on words. One can well imagine a world with a built-in speedometer, and people have looked for it with finer and finer instruments. Our world has none. That was found by measuring.",
      "So sort the motions. Steady and straight is hidden, and two people who move like that are alike in everything. Whoever spins, brakes or turns back can feel it, and need not find the same as someone who did not.",
    ],
    plan: [
      "Is the motion steady and along a straight line all the time?",
      "If yes, nothing inside can show it, and neither of two such travelers is special.",
      "If it spins, curves, brakes or speeds up, look for what this does inside: a ball that drifts, a lamp that hangs at a slant.",
      "If two people are compared, ask whether both had the same kind of motion.",
    ],
    say: {
      ask: "A friend says: \"Einstein showed that everything is relative, so everything is a matter of opinion.\" What do you answer?",
      points: ["Only steady motion in a straight line cannot be found out from inside", "Spinning, braking and turning around do show", "Whoever compares clocks side by side gets one answer that everyone agrees on", "It was found by experiments and not by thinking alone"],
      model: "He showed something much more exact. If you glide steadily and straight, no experiment on board tells you how fast. That is one kind of motion. If you spin or turn around, you can feel it, and nobody can argue it away. And when two travelers meet again and compare their clocks, everyone sees the same two numbers. It is no matter of opinion at all, and it had to be measured.",
    },
    step: "What the principle really says",
    before: { lesson: "special-relativity", what: "the train with the blinds down, and the two rules that everything follows from" },
    make: fromCases({
      1: [
        (r) => {
          const [place, v, space] = r.pick([["an airplane that flies at 900 km/h", "900 km/h", false], ["a train with closed blinds that runs at 200 km/h", "200 km/h", false], ["a ship that drifts between the stars at 30 km a second", "30 km a second", true], ["a ship that glides between the stars at half the speed of light", "half the speed of light", true]] as const);
          const test = r.pick(space ? ["throw a ball to a friend", "let a coin float beside you", "swing a weight on a spring", "listen to your own pulse"] : ["pour water into a cup", "drop a coin", "let a pendulum swing", "throw a ball straight up", "watch a candle burn"]);
          return {
            question: `You are in ${place}, steadily and straight ahead, without the least shaking. You ${test}. How does it go, compared with the same cabin at rest?`,
            right: ["Exactly the same", "Steady motion in a straight line changes nothing that happens inside."],
            wrong: [["A little different, and with a good instrument you could read off the speed", `Everything in the cabin has the ${v} already, you included. So nothing is left behind, and there is nothing to measure.`, "speed-can-be-felt"], ["Different only if the cabin is very fast", "The principle has no limit of speed. Steady motion is hidden at any speed whatever.", "speed-can-be-felt"]],
            solution: ["What kind of motion is it? Steady, and in a straight line.", "The principle says: this kind of motion shows in no experiment on board.", "So it goes just as in a cabin at rest, whatever you try."],
            sense: "On a smooth flight you can play cards as at home. You notice only the start, the landing and the bumps.",
            because: "The cabin has no speed of its own. Somebody who flies along beside it would call it at rest, and what happens inside cannot depend on who looks in.",
          };
        },
        (r) => {
          const [thing, sign] = r.pick([["the ship spins", "a ball that you let go drifts off to the wall"], ["the ship fires its engine", "a ball that you let go falls toward the tail"], ["the ship is flying around a curve with its engine on", "a ball that you let go drifts to one side"]] as const);
          return {
            question: "You wake up in a closed ship, far away from every star. You let go of a ball beside you and watch it. Which of these can it tell you?",
            right: [`Whether ${thing}`, `Then ${sign}. This is no steady motion in a straight line, so it does show.`],
            wrong: [["How many kilometers the ship makes in a second", "The ball has the same speed as the ship and stays beside your hand. A steady speed does not show.", "speed-can-be-felt"], ["Nothing about motion at all, because all motion is relative", `If ${thing}, then ${sign}. Only steady motion in a straight line is hidden.`, "all-is-relative"]],
            solution: ["Go through the motions one by one.", "Steady gliding: the ball glides along and hangs beside you. That tells nothing.", `But if ${thing}, then ${sign}. That can be seen without a window.`],
            sense: "Your own body is such a ball. That is why you feel a curve in the dark.",
            because: "The ball flies straight on by itself. If it leaves its place beside you, it is the ship that has changed its motion.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} sums up the principle of relativity in one sentence. Which one gets it right?`,
            right: [r.pick(["No experiment inside a closed cabin can show its steady motion in a straight line", "In a cabin that glides steadily and straight, everything goes as in a cabin at rest"]), "It is exact: one kind of motion, and every experiment there is."],
            wrong: [[r.pick(["Everything is relative", "No motion of any kind can be found out from inside"]), "That claims too much. Spinning and braking are found out from inside with ease.", "all-is-relative"], [r.pick(["A steady speed can be found out from inside if the instruments are good enough", "Slow motion is hidden, but a really high speed shows itself"]), "Better and better instruments have been tried. No steady speed has ever shown up, not even the 30 km a second of the Earth.", "speed-can-be-felt"]],
            solution: ["Test each sentence with a case. A spinning chair: you feel it with your eyes shut. So not every motion is hidden.", "A smooth flight: water pours as at home, at any speed. So steady speed is hidden.", "The right sentence must let the first show and hide the second."],
            sense: "An exact rule can be tested, and this one has been. A slogan cannot.",
            because: "It is the only one of the sentences that fits both the swivel chair and the smooth airplane.",
          };
        },
        (r) => {
          const [move, feel] = r.pick([["the train brakes", "Your body wants to go on at the old speed, and the seat holds you back"], ["the train takes a sharp curve", "Your body wants to go straight on, and the wall pushes you around the curve"], ["the train sets off", "Your body wants to stay, and the seat pushes you along"]] as const);
          return {
            question: `You doze in a train with the blinds down. How can you know that ${move}?`,
            right: ["You feel a push, because the velocity changes", `${feel}. A change of motion shows from inside.`],
            wrong: [["You cannot know it, since motion is always relative", "Only steady motion in a straight line hides. This one is not steady and straight.", "all-is-relative"], ["You feel that the speed is different from before", "Each steady speed feels the same as any other. You notice the change while it lasts, and nothing after it.", "speed-can-be-felt"]],
            solution: ["Before and after, the train may glide steadily, and then nothing shows.", `In between, ${move}, and that is a change of velocity.`, `${feel}. That is what you notice.`],
            sense: "A cup of tea on the table notices it as well and spills over.",
            because: "A lamp on a cord hangs straight down at every steady speed and swings to a slant only while the velocity changes.",
          };
        },
      ],
      2: [
        (r) => {
          const [place, what] = r.pick([["At the South Pole", "once around in a day"], ["In a tall hall in Paris", "around in about a day and a third"], ["In a museum in Chicago", "around in about a day and a half"]] as const);
          return {
            question: `${place} a heavy ball swings on a very long wire. Nothing pushes it sideways. Yet the line of its swing slowly turns on the floor, ${what}. What does that show?`,
            right: ["The floor turns under it, and so does the Earth", "The ball keeps its line, since nothing pushes it sideways. The floor is what turns."],
            wrong: [["The ball is pushed around by some force that nobody has found", "Look first for the simple reason. The ball keeps its line, and the floor below it moves.", "one-part-only"], ["Nothing, since turning is only relative too", "Turning is not steady motion in a straight line. It shows in a closed hall, without a look at the stars.", "all-is-relative"], ["That the Earth flies fast through space", "That motion is steady, or nearly so, and it does nothing to the pendulum. Only the spin shows.", "speed-can-be-felt"]],
            solution: ["Nothing pushes the ball to the side, so it keeps to its line of swing.", "Yet the line moves over the floor. So it must be the floor that moves.", "The floor is fixed to the Earth. So the Earth spins, and this can be seen in a closed hall."],
            sense: "The first of these pendulums hung in Paris in 1851, and people came in crowds to see the Earth turn.",
            because: "On the equator, where the floor is carried along but does not turn around under the ball, the line stays where it is.",
          };
        },
        (r) => {
          const [a, b] = r.some(PEOPLE, 2), v = r.pick(["0.3", "0.5", "0.6", "0.9"]);
          return {
            question: `Two ships glide past each other between the stars, engines off, at ${v} of light speed. ${a} in the one says: "I am at rest and you are moving." ${b} in the other says the same. Who is right?`,
            right: ["Both, each as seen from their own ship", "Both glide steadily and straight. No experiment can choose between them."],
            wrong: [["Only one, and a good experiment on board would show who", "Each finds on board exactly what one finds at rest. There is no such experiment.", "speed-can-be-felt"], ["Neither, because nothing can be said about motion", "Quite a lot can be said. Each moves compared with the other, and both agree on how fast.", "all-is-relative"]],
            solution: ["Both engines are off, so both motions are steady and straight.", "Such motion does not show from inside. Each may call their own ship at rest.", `What they share is the speed of the one compared with the other: ${v} of light speed for both.`],
            sense: "Sit in a train at the station when the one beside it begins to move. For a moment you cannot tell which it is.",
            because: "Exchange the two ships in the story, and not a single word of it changes. So nothing in it can tell them apart.",
          };
        },
        (r) => {
          const [who, sees] = r.pick([["a crew member lets go of an apple near the outer wall", "the apple curves off and lands on the wall"], ["a crew member throws a ball straight at a friend across the middle", "the ball misses and seems to bend to the side"]] as const);
          return {
            question: `A round space station spins, so that people can stand on the inside of its outer wall. In it ${who}, and on board ${sees}. What does someone outside see, who does not spin?`,
            right: ["The thing flies in a straight line, and the station turns around it", "Nothing touches it, so it goes straight on. The walls are what turns."],
            wrong: [["The same curve, because a path is a path", "The curve belongs to the view on board. From a cabin that turns, even a straight line looks bent.", "all-is-relative"], ["The thing at rest, because in space nothing falls", "It had the speed of the hand that held it, and keeps it. So it flies on, straight and steadily.", "one-part-only"]],
            solution: ["After it leaves the hand nothing pushes or pulls the thing.", "So from outside it moves along a straight line at a steady speed.", "People on board turn with the station. Their own turning makes the straight line look curved, and in this way they can tell that they spin."],
            sense: "Draw a line along a ruler on a turning sheet of paper. The pencil goes straight, and the line on the paper is bent.",
            because: "If the thing really curved, something would have to pull it to the side, and there is nothing out there that could.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} says: "That steady motion cannot be found out from inside is clear. You need no experiment for it, only logic." What is the answer to that?`,
            right: ["Logic would also allow a world where it shows, so people had to test it", "One can think of a world with something at rest everywhere, against which every speed shows. People looked for it and found none."],
            wrong: [["That is right, since motion always means motion compared with something", "That much is a matter of words. The principle claims more: that no experiment at all shows steady motion. That could have turned out false.", "all-is-relative"], ["It is wrong anyway, because very fast motion does show from inside", "No speed has ever shown from inside, however fast.", "speed-can-be-felt"]],
            solution: ["Imagine space filled with something at rest, like still air. Then a ship could measure the wind, and would know how fast it goes.", "Such a world is not nonsense. People even expected it to be ours.", "They looked for the wind with light, very carefully, and found none. So we believe the principle because of the tests."],
            sense: "The famous test of 1887 could have shown a wind of a quarter of the Earth's 30 km a second. There was nothing.",
            because: "A statement that could not turn out false would need no test, and this one made people build instruments for decades.",
          };
        },
        (r) => {
          const [lean, happened, turned, cause] = r.pick([
            ["toward the front", "The train braked", "The train gained speed", "The ceiling got slower, and the lamp wanted to go on ahead"],
            ["toward the back", "The train gained speed", "The train braked", "The ceiling got faster and dragged the lamp along behind it"],
            ["to the left", "The train went around a curve to the right", "The train went around a curve to the left", "The ceiling was turned to the right, and the lamp wanted to go straight on"],
          ] as const), secs = r.pick([10, 20, 30]);
          return {
            question: `In a train with its blinds down a lamp hangs from the ceiling on a cord. For an hour it hangs straight down. Then it leans ${lean} for ${secs} seconds, and after that it hangs straight again. What happened?`,
            right: [happened, `${cause}. A lamp shows changes of the motion, and nothing else.`],
            wrong: [[`The train went faster than usual for ${secs} seconds`, "At any steady speed the lamp hangs straight. It leans only while the velocity changes.", "speed-can-be-felt"], ["That cannot be found out without looking outside", "It can. Only steady motion in a straight line is hidden, and this was not steady and straight.", "all-is-relative"], [turned, "That would make it lean the other way. The lamp lags behind the change.", "wrong-way"]],
            solution: ["For an hour the lamp hangs straight, so for an hour the motion was steady and straight. How fast it was, the lamp does not tell.", `Then it leans ${lean}, so the velocity changed.`, `${cause}. So: ${happened.toLowerCase()}.`, "It hangs straight again, so the motion is steady once more, at a speed or in a direction that is new."],
            sense: "Watch the handles that hang from the ceiling of a bus. They tell of braking, of curves and of setting off.",
            because: "Try it with a key on a string while you walk: it hangs straight as long as you go steadily, and swings out whenever you change something.",
          };
        },
      ],
      3: [
        (r) => {
          const [a, b] = r.some(PEOPLE, 2);
          return {
            question: `${a} flies to a star and back at high speed, and the twin ${b} stays at home. ${a} says: "For me the Earth flew away and came back. So ${b} must be the younger one." Where does this go wrong?`,
            right: [`${a} turned around on the way and felt it, and ${b} did not`, "The principle makes only those people alike who move steadily and straight all the time."],
            wrong: [["Nowhere. Each one is younger as the other one sees it", "While they glide, each does find the other's clock slow. But when they stand side by side, they cannot both be the younger one.", "all-is-relative"], ["Both end up equally old, because all motion is relative", "Then the motion would leave no trace. But clocks that were flown around the world did come home with another reading than those that stayed.", "all-is-relative"], [`${b} is younger, because the Earth is so much heavier than the ship`, "How heavy things are has no part in it. What counts is who changed the motion.", "one-part-only"]],
            solution: ["For the principle to make them alike, both would have to move steadily and straight all the time.", `${b} did. ${a} had to stop and set off again for home, pressed into the seat.`, `So the two stories are not mirror images, and ${a} may be the younger one. ${a} is.`],
            sense: "Clocks have been flown around the world and brought back beside those that stayed. The numbers differ as they should.",
            because: "Count the yearly flashes that each receives from the other, and the traveler gets the rare ones for half of the trip, while the twin at home gets them for much more than half.",
          };
        },
        (r) => {
          const v = r.pick(["0.6", "0.8", "0.9"]), [a, b] = r.some(PEOPLE, 2), T = r.pick([4, 6, 10]);
          return {
            question: `The twins ${a} and ${b} fly off at the same moment in opposite directions, both at ${v} of light speed. After ${T} years by the clock on board each turns around and flies home as fast. Who is younger when they meet?`,
            right: ["Neither, they are equally old", "The two trips are mirror images. Nothing tells them apart."],
            wrong: [["Each finds that the other one is younger", "While they glide, each does find the other's clock slow. But side by side they read the same two clocks.", "all-is-relative"], [`${a}, because ${b} was moving away from ${a}`, `One can say the same words with the names exchanged. So they cannot decide it.`, "one-part-only"]],
            solution: ["Look at them from the Earth. Both clocks run slow by the same factor, both ways.", "Both trips take equally long and are equally fast. So both clocks end up at the same reading.", "What makes a difference between twins is a difference between their trips, and here there is none."],
            sense: "Both are younger than a third brother or sister who stayed at home.",
            because: `By their own clocks each was away for 2 × ${T} = ${2 * T} years, so both have aged ${2 * T} years.`,
          };
        },
        (r) => {
          const way = r.pick(["walls, floor and ceiling are painted white, and there is no window", "the blinds are down and the engine is silent", "it is pitch dark"]);
          const v = r.pick([10, 20, 50]);
          return {
            question: `A cabin runs around a large circle at exactly ${v} m/s all the time. Inside ${way}. ${r.pick(PEOPLE)} says: "The speed is steady, so nobody can find out from inside that we move." Is that so?`,
            right: ["No, on a circle the direction changes all the time, and that shows", "The principle needs a steady speed and a straight line. A ball let go in this cabin drifts outward."],
            wrong: [["Yes, a steady speed never shows from inside", "That holds only along a straight line. On a circle the velocity changes though the speed does not.", "one-part-only"], ["Yes, no motion of any kind shows from inside", "Turning does show. You are pressed against the outer wall.", "all-is-relative"], [`Yes, because ${v} m/s is too slow to notice`, "How fast it goes is not the point. It is the bending of the path that shows.", "speed-can-be-felt"]],
            solution: ["The principle has two conditions: steady, and in a straight line.", "The first one holds here, and the second does not. The velocity turns all the time.", "So let go of a ball. It flies straight on while the cabin turns away, and it lands at the outer wall."],
            sense: "It is the feeling in a merry-go-round with your eyes shut.",
            because: "Tie a ball to a string and swing it at a steady speed. Your hand has to pull all the time. In the same way the wall has to push on everyone in the cabin.",
          };
        },
        (r) => {
          const what = r.pick(["muons", "pions", "unstable nuclei"]);
          return {
            question: `In a ring magnet ${what} race round and round, and they decay much later than others of their kind that lie still beside the ring. Somebody objects: "For the ones in the ring it is the others that move. So those should last longer." What is wrong with that?`,
            right: ["Those in the ring are turned all the time, so the two groups are not alike", "Their motion is not steady and straight. They come back past the same spot like a traveler who has turned around."],
            wrong: [["Nothing. For them it really is the other way around, and nobody can settle it", "It is settled. They come past the ones at rest again and again, and there one can count side by side how many are left.", "all-is-relative"], ["Such small things have no clock, so it says nothing about time", "How long they last on average is a very good clock. And it slows down by the same factor as every other.", "one-time-for-all"]],
            solution: [`The ${what} beside the ring stay at rest all the time.`, "Those in the ring are bent by magnets at every moment. They are like the twin who turns around, only without a pause.", "So the principle does not make the two groups alike, and the ones in the ring are the ones who stay young."],
            sense: "The muons at CERN did it at 99.94% of light speed and lasted about 29 times longer.",
            because: "Count both groups each time the ring brings them together. Everyone in the hall reads off the same numbers, so there is only one answer.",
          };
        },
        (r) => {
          const what = r.pick(["The line of a swinging pendulum at the North Pole", "The axis of a very good spinning top, hung so that nothing twists it,"]);
          return {
            question: `${what} keeps its direction while the Earth turns below. What does it keep its direction compared with, and why just that?`,
            right: ["The most distant galaxies, as well as anyone can measure, and nobody knows for certain why", "The measurement is clear. Whether the galaxies are the reason is an open question."],
            wrong: [["Nothing, since a direction is relative and can mean anything", "The direction is a fact that can be measured, and it always comes out the same: at rest against the most distant galaxies.", "all-is-relative"], ["The Sun, because the Earth goes around it", "Against the Sun it slowly turns, once in a year. It is the far galaxies that it stays with.", "one-part-only"]],
            solution: ["The ground is out: it turns below. The Sun is out as well, for the Earth goes around it in a year.", "Careful measurements show that a thing that does not spin keeps still against the most distant galaxies.", "Whether it does so because they are there, nobody can test. One would have to take the galaxies away."],
            sense: "It is good to know where knowledge ends. This is such a place.",
            because: "In 2004 the best spinning balls ever made were flown around the Earth and watched against a distant star. In a year they turned away from it by two thousandths of a degree, and Einstein's theory of gravity had foretold just that.",
          };
        },
        (r) => {
          const v = r.pick(["0.5", "0.6", "0.9"]), who = r.pick(PEOPLE);
          return {
            question: `${who} leaves the Earth at ${v} of light speed and never turns around. ${who} and a twin on the Earth never meet again. Who of them is younger "now"?`,
            right: ["There is no answer that holds for both, since each finds the other's clock slow", "Both move steadily and straight, so they are alike. And they never stand side by side to compare."],
            wrong: [[`${who}, because the one who travels is always younger`, `As long as ${who} only glides, both are alike, and ${who} may call the Earth the traveler. It takes a turn to make a difference.`, "speed-can-be-felt"], ["Both are equally old, because time runs the same everywhere", "Each measures that the other clock runs slow. Time does not run the same for the two.", "one-time-for-all"]],
            solution: ["Both glide all the time, so neither is special.", "Each finds, by careful measurement, that the other's clock runs slow by the same factor.", "\"Now\" at a distant place means something else for each of them. Without a meeting there is no single fact to disagree about."],
            sense: "As soon as one of them turns around and comes back, there is an answer, and it holds for everyone: the one who turned is younger.",
            because: "Let the traveler turn around and come home, and the traveler is younger. Let the Earth fly after the ship instead, and it is the twin. So before that nothing can be settled.",
          };
        },
      ],
    }),
  },
  {
    id: "traveling-twin", name: "The clock of a traveler",
    spot: "Something travels fast for a certain time and comes back, or a fast particle lasts longer. Or two people count each other's flashes.",
    teach: [
      "Give each of the two a purse full of seconds. While a year goes by, the one at home spends a whole year. The one who travels spends less, because at 0.6 of light speed a clock takes only 8 ticks where ours take 10. The factor is the root √(1 − v²), and here it is √0.64 = 0.8.",
      "What the traveler has spent is what the traveler has aged: hair, heart and watch alike. There and back make no difference to the root, because a square has no sign. So take the years at home times the root. From board to home, divide by it.",
      "You can check it with flashes, one a year from each clock. While a ship leaves, each flash starts farther away than the last. The slow clock and the longer way work together, and they arrive seldom. While it comes back, each one has a shorter way, and they arrive in quick succession.",
      "Add up the flashes that one twin has received at the meeting, and you have the birthdays of the other. No talk about \"now at the other place\" is needed.",
    ],
    see: {
      demo: { widget: "lightclock" },
      guess: "Set the speed to 60% of light speed. When the still clock has made 10 ticks, how many has the moving one made? Guess before you count. Then try 95%.",
      saw: "8 ticks at 60%, and only 3 at 95%. A traveler's heart slows down together with the moving clock. Someone who flies about like this for ten years of ours is 8 years older, or only about 3.",
    },
    plan: [
      "Which clock is the time in the question read from: home or board?",
      "Work out the root √(1 − v²): square, subtract from 1, take the root.",
      "From home to board multiply by the root, from board to home divide by it. The traveler always has fewer years.",
      "If distances are given, first find the time at home: the whole way, there and back, divided by the speed.",
      "For flashes, ask for each one when it sets out and how long it is on its way.",
    ],
    say: {
      ask: "Your friend asks: \"She flew for ten years at 0.8 of light speed and is only six years older. What happened to the other four?\"",
      points: ["Her clock really counted only six years", "Everything on board went slow together, so she noticed nothing", "The times of two clocks that moved differently need not be equal", "Both agree on the numbers when they meet"],
      model: "Nothing got lost. Between leaving and coming home, his clock ran through ten years and hers through six. She did not feel slowed down, for her pulse and her thoughts went along with her watch. She lived six full years and has six years of memories. When they stand side by side, both read the same two numbers off the two clocks. We are used to all clocks agreeing, but they do so only because we move so slowly.",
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
            question: `At rest a ${name} lasts ${t} ${unit} on average. In a beam it flies at ${v} of light speed. How long does it last on average by the clocks of the laboratory?`,
            right: { value: t / s, why: `Its own clock runs slow by the factor 1/${num(s, 4)} = ${num(1 / s)}. So for us it lasts that many times longer: ${num(t / s)}.` },
            wrong: [
              { value: t * s, why: "You made it shorter. The clock of the particle runs slow, so by our clocks more time goes by before it is over.", mistake: "upside-down", work: [`${t} × ${num(s, 4)} = ${num(t * s)}`] },
              { value: t, why: "That is its life by its own clock. Our clocks run faster than that one.", mistake: "one-time-for-all", work: [`${t} for the particle, ${t} for us`] },
              { value: t / (s * s), why: `You divided by 1 − v². The root of it is still missing.`, mistake: "power-left-out", work: [`1 − ${v}² = ${num(s * s, 4)}`, `${t} / ${num(s * s, 4)} = ${num(t / (s * s))}`] },
            ],
            typed: { unit, hint: "Find the factor 1/√(1 − v²) first. Must the answer be longer or shorter than at rest?" },
            solution: [rootLine(v), `So the particle's clock runs slow by the factor 1/${num(s, 4)} = ${num(1 / s)}.`, `While it counts its ${t}, our clocks count ${t} / ${num(s, 4)} = ${num(t / s)} ${unit}.`],
            sense: `It lives ${num(1 / s, 2)} times longer for us. For itself it lasts as long as ever.`,
            proof: () => solve((lab) => agedOut(lab, v) - t, 0, 1000 * t),
          };
        }
        const v = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.96, 0.98]), s = S(v), T = r.pick([4, 5, 6, 8, 10, 12, 15, 20, 24, 25, 30, 40]), [a, b] = r.some(PEOPLE, 2);
        if (kind === 0) return {
          question: `${a} and ${b} are twins. ${a} flies far out into space and back, always at ${v} of light speed, and is away for ${T} years by ${b}'s clock. How many years has ${a} aged on the trip?`,
          right: { value: T * s, why: `The clock on board runs slow by the root √(1 − ${v}²) = ${num(s, 4)}. And ${T} × ${num(s, 4)} = ${of(T * s, "year")}.` },
          wrong: [
            { value: T / s, why: `Then ${a} would come home older than ${b}. The clock that travels is the slow one, so it counts fewer years.`, mistake: "upside-down", work: [`${T} / ${num(s, 4)} = ${num(T / s)} years`] },
            { value: T, why: `That is ${b}'s time. The clock on board does not keep up with it.`, mistake: "one-time-for-all", work: [`${T} years for both`] },
            { value: T * s * s, why: `You used 1 − v² itself. Its root is still missing.`, mistake: "power-left-out", work: [`1 − ${v}² = ${num(s * s, 4)}`, `${T} × ${num(s * s, 4)} = ${of(T * s * s, "year")}`] },
            { value: T * (1 - v), why: "You took the share v away from the time. It is the square of v that is taken from 1, and then comes the root.", mistake: "power-left-out", work: [`1 − ${v} = ${num(1 - v)}`, `${T} × ${num(1 - v)} = ${of(T * (1 - v), "year")}`] },
          ],
          typed: { unit: "years", hint: `Must it be more or less than ${T} years? Then work out √(1 − ${v}²).` },
          solution: [`Find the factor between the two clocks. ${rootLine(v)}`, `So of each year at home the clock on board counts only ${num(s, 4)}.`, `${T} × ${num(s, 4)} = ${num(T * s)} years.`],
          sense: `${a} comes home ${of(T - T * s, "year")} younger than ${b}, though they were born on the same day.`,
          proof: () => 2 * agedOut(T / 2, v),
        };
        const crew = r.pick(["The crew of a ship", "An astronaut", "A robot on a probe"]);
        return {
          question: `${crew} travels far out into space and back at ${v} of light speed. By the clock on board ${T} years go by between leaving the Earth and coming home. How many years have gone by on the Earth?`,
          right: { value: T / s, why: `The clock on board runs slow, so more years go by at home: ${T} / ${num(s, 4)} = ${num(T / s)}.` },
          wrong: [
            { value: T * s, why: "That would make the clocks on the Earth the slow ones. But it is the ship that turned around.", mistake: "upside-down", work: [`${T} × ${num(s, 4)} = ${num(T * s)} years`] },
            { value: T, why: "That is the time on board. The Earth does not share it.", mistake: "one-time-for-all", work: [`${T} years for both`] },
            { value: T / (s * s), why: "You divided by 1 − v². The root of it is still missing.", mistake: "power-left-out", work: [`1 − ${v}² = ${num(s * s, 4)}`, `${T} / ${num(s * s, 4)} = ${num(T / (s * s))} years`] },
          ],
          typed: { unit: "years", hint: `Whose clock runs slow? So must it be more or less than ${T}?` },
          solution: [`Find the factor between the clocks. ${rootLine(v)}`, `The clock on board counts only ${num(s, 4)} of each year at home. Here we go the other way, from board to home, so we divide.`, `${T} / ${num(s, 4)} = ${num(T / s)} years.`],
          sense: `Whoever comes back finds that ${of(T / s - T, "year")} more ${num(T / s - T) === "1" ? "has" : "have"} gone by at home than on board.`,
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
            question: `At rest ${name} last ${t} millionths of a second on average. In a ring ${round} m around they fly so fast that their clocks run slow by a factor of ${g}. They are practically as fast as light, 300 m in a millionth of a second. How many times do they go around on average?`,
            right: { value, why: `By our clocks they last ${t} × ${g} = ${num(t * g, 4)} millionths of a second. In that time they fly ${num(way, 4)} m, which is ${num(value)} times around.` },
            wrong: [
              { value: (300 * t) / round, why: "You gave them only the time they last at rest. By the clocks in the hall they last much longer.", mistake: "one-time-for-all", work: [`300 × ${t} = ${num(300 * t)} m`, `${num(300 * t)} / ${round} = ${num((300 * t) / round)}`] },
              { value: way, why: `That is how many meters they fly. Now see how many times ${round} m go into it.`, mistake: "stopped-early", work: [`300 × ${num(t * g, 4)} = ${num(way, 4)}`] },
              { value: (300 * t) / g / round, why: "You divided by the factor. Their clock is slow, so for us they last longer, not shorter.", mistake: "upside-down", work: [`${t} / ${g} = ${num(t / g)}`, `300 × ${num(t / g)} / ${round} = ${num((300 * t) / g / round)}`] },
            ],
            typed: { unit: "times around", hint: "How long do they last by our clocks? How far do they get in that time?" },
            solution: [`Their own clock counts ${t} millionths of a second. Ours count ${g} times as much: ${t} × ${g} = ${num(t * g, 4)}.`, `In each millionth of a second they fly 300 m. Together that is 300 × ${num(t * g, 4)} = ${num(way, 4)} m.`, `One round is ${round} m, so they make ${num(way, 4)} / ${round} = ${num(value)} rounds.`],
            sense: `Without the slow clocks it would be over after ${num((300 * t) / round, 2)} rounds.`,
            // In the view of the particle the ring is g times shorter, and it lasts only its usual time.
            proof: () => (300 * t) / (round / g),
          };
        }
        const [star, D] = r.pick([["Proxima Centauri", 4.2], ["Barnard's Star", 6], ["Sirius", 8.6], ["Epsilon Eridani", 10.5], ["Tau Ceti", 12], ["Altair", 16.7], ["Vega", 25]] as const), v = r.pick([0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.96]), s = S(v), home = (2 * D) / v, who = r.pick(PEOPLE);
        if (kind === 2) return {
          question: `${star} is ${D} light-years away. ${who} flies there at ${v} of light speed and turns around at once. How many years after the start do we on the Earth see the ship turn around?`,
          right: { value: D / v + D, why: `The ship gets there after ${D} / ${v} = ${num(D / v)} years. The light of the turning needs ${D} years more to reach us.` },
          wrong: [
            { value: D / v, why: `That is when the ship turns around. The news of it is still ${D} light-years away from us.`, mistake: "news-is-late", work: [`${D} / ${v} = ${num(D / v)} years`] },
            { value: (D / v) * s, why: "That is what the clock on board shows at the turn. We asked for our own clock, and for the moment when we see it.", mistake: "news-is-late", work: [`${num(D / v)} × ${num(s, 4)} = ${num((D / v) * s)} years`] },
            { value: D, why: "Light needs that long for the way back. But first the ship has to get there.", mistake: "one-part-only", work: [`${D} light-years, ${D} years`] },
            { value: D / v + D / v, why: "By then the ship is home itself. Its light travels faster than the ship.", mistake: "one-part-only", work: [`2 × ${num(D / v)} = ${num(home)} years`] },
          ],
          typed: { unit: "years", hint: "Two times add up: the ship's way out, and the way of the light back to us." },
          solution: [`The ship needs ${D} / ${v} = ${num(D / v)} years for the way out, by our clocks.`, `There it turns around. We see that only when the light of it reaches us.`, `Light needs ${D} years for ${D} light-years. So we see it after ${num(D / v)} + ${D} = ${num(D / v + D)} years.`],
          sense: `The ship is home after ${num(home)} years. So we see the whole way back within the last ${num(D / v - D)} years.`,
          // The yearly flashes from the way out come in until that moment, `rare` times more seldom than they were sent.
          proof: () => (D / v) * s * rare(v),
        };
        const age = kind === 0, value = age ? home * s : home * (1 - s);
        return {
          question: `${star} is ${D} light-years away. ${who} flies there at ${v} of light speed, turns around at once and comes back just as fast. ${age ? `How many years older is ${who} on coming home?` : `How many years younger than a twin on the Earth is ${who} afterward?`}`,
          right: { value, why: `At home 2 × ${D} / ${v} = ${num(home)} years go by, and on board ${num(home)} × ${num(s, 4)} = ${num(home * s)}.${age ? "" : ` The difference is ${num(value)} years.`}` },
          wrong: [
            age ? { value: home, why: "That is the time on the Earth. The clock on board runs slow.", mistake: "one-time-for-all", work: [`${num(2 * D)} / ${v} = ${num(home)} years`] } : { value: home * s, why: `That is how much ${who} has aged. The question is how much less that is than on the Earth.`, mistake: "stopped-early", work: [`${num(home)} × ${num(s, 4)} = ${num(home * s)} years`] },
            { value: value / 2, why: `That is only the way out. ${who} also has to come back.`, mistake: "one-part-only", work: [`${D} / ${v} = ${num(D / v)} years`, age ? `${num(D / v)} × ${num(s, 4)} = ${num(value / 2)} years` : `${num(D / v)} × (1 − ${num(s, 4)}) = ${num(value / 2)} years`] },
            age ? { value: home / s, why: "You divided by the root. Then the traveler would be the older one.", mistake: "upside-down", work: [`${num(home)} / ${num(s, 4)} = ${num(home / s)} years`] } : { value: home / s - home, why: "You divided by the root. That gives the traveler more years than the twin, and it is the other way around.", mistake: "upside-down", work: [`${num(home)} / ${num(s, 4)} = ${num(home / s)}`, `${num(home / s, 5)} − ${num(home, 5)} = ${num(home / s - home)} years`] },
            age ? { value: home * s * s, why: "You used 1 − v² and left out the root.", mistake: "power-left-out", work: [`1 − ${v}² = ${num(s * s, 4)}`, `${num(home)} × ${num(s * s, 4)} = ${num(home * s * s)} years`] } : { value: home * v * v, why: "You used 1 − v² and left out the root.", mistake: "power-left-out", work: [`${num(home)} × ${num(s * s, 4)} = ${num(home * s * s)}`, `${num(home, 5)} − ${num(home * s * s, 5)} = ${num(home * v * v)} years`] },
          ],
          typed: { unit: "years", hint: "First the time on the Earth for the whole way, there and back. Then the slow clock." },
          solution: [
            `The whole way is 2 × ${D} = ${num(2 * D)} light-years. At ${v} of light speed that takes ${num(2 * D)} / ${v} = ${num(home)} years on the Earth.`,
            `Now the clock on board. ${rootLine(v)}`,
            `On board only ${num(home)} × ${num(s, 4)} = ${num(home * s)} years go by.`,
            ...(age ? [] : [`The difference is ${num(home, 5)} − ${num(home * s, 5)} = ${of(value, "year")}.`]),
          ],
          sense: `Light itself needs ${num(2 * D)} years for the way there and back.${home * s < 2 * D ? ` By ${who}'s own clock it takes less, but nobody who watches ever sees a ship overtake light.` : ""}`,
          proof: () => { const aged = 2 * agedOut(D / v, v); return age ? aged : home - aged; },
        };
      }
      const kind = r.int(0, 3), [a, b] = r.some(PEOPLE, 2);
      if (kind === 0) {
        const v = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), g = 1 / S(v), away = r.chance(0.5), sign = away ? 1 : -1, value = g * (1 + sign * v), n = r.pick([1, 2, 5, 10]);
        return {
          question: `A ship flies straight ${away ? "away from" : "toward"} us at ${v} of light speed and sends out one flash every ${n === 1 ? "year" : `${n} years`} by its own clock. How many years apart do the flashes reach us?`,
          right: { value: n * value, why: `Between two flashes our clocks count ${num(n * g)} years. In that time the ship gets ${num(n * g * v)} light-years ${away ? "farther away, which comes on top" : "nearer, which comes off"}.` },
          wrong: [
            { value: n * g, why: `That is how far apart they are sent, by our clocks. But the second one starts from ${away ? "farther away" : "nearer to us"}.`, mistake: "news-is-late", work: [`${n} / ${num(S(v), 4)} = ${num(n * g)} years`] },
            { value: n * g * (1 - sign * v), why: `The ship flies ${away ? "away" : "toward us"}, so the second flash has a ${away ? "longer" : "shorter"} way, not a ${away ? "shorter" : "longer"} one.`, mistake: "wrong-way", work: [`${num(n * g, 5)} ${away ? "−" : "+"} ${num(n * g * v, 5)} = ${of(n * g * (1 - sign * v), "year")}`] },
            { value: n * (1 + sign * v), why: "The way is right. But the clock on board runs slow, so by our clocks more time passes between two flashes.", mistake: "one-time-for-all", work: [`${n} × (1 ${away ? "+" : "−"} ${v}) = ${of(n * (1 + sign * v), "year")}`] },
            { value: n, why: "They are sent at that rate by the clock on board. For us that clock is slow, and besides, the way changes from flash to flash.", mistake: "one-time-for-all", work: [`Sent every ${of(n, "year")}, so received every ${of(n, "year")}`] },
          ],
          typed: { unit: "years", hint: "Two questions: how long is it between two flashes by our clocks? And how much longer or shorter is the way of the second one?" },
          solution: [
            `First the slow clock. ${rootLine(v)} So ${n === 1 ? "one year" : `${n} years`} on board ${n === 1 ? "is" : "are"} ${n} / ${num(S(v), 4)} = ${num(n * g, 4)} years for us.`,
            `In that time the ship flies ${v} × ${num(n * g, 4)} = ${num(n * g * v, 4)} light-years.`,
            `So the second flash has a ${away ? "longer" : "shorter"} way, and light needs ${num(n * g * v, 4)} years ${away ? "more" : "less"} for it.`,
            `Together: ${num(n * g, 5)} ${away ? "+" : "−"} ${num(n * g * v, 5)} = ${of(n * value, "year")}.`,
          ],
          sense: away ? "They come in more seldom than they were sent, as with a siren that drives away and sounds lower." : "They come in more often than they were sent, as with a siren that comes at you and sounds higher.",
          // Two flashes placed on the map of the ship, then turned into our places and times.
          proof: () => { const at = (T: number) => { const e = ours(sign * v, 0, 0, T); return e.t + e.x; }; return at(2 * n) - at(n); },
        };
      }
      if (kind === 3) {
        const M = r.pick([10, 20, 25, 30, 40, 50, 60]), N = Math.round(M * r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8])), q = N / M, value = Math.sqrt(1 - q * q);
        return {
          question: `${a} wants to be back after ${M} years on the Earth and to have aged only ${N} years. At what steady speed must ${a} fly, there and back? Give it as a share of light speed.`,
          right: { value, why: `The root √(1 − v²) must be ${N} / ${M} = ${num(q, 4)}. So v² = 1 − ${num(q * q, 4)}, and v = ${num(value)}.` },
          wrong: [
            { value: 1 - q, why: "The clock does not lose the same share as the speed. It goes by the square of the speed, and with a root.", mistake: "power-left-out", work: [`1 − ${num(q, 4)} = ${num(1 - q)}`] },
            { value: q, why: `${num(q, 4)} is what the root √(1 − v²) must be. From it you still have to find v.`, mistake: "stopped-early", work: [`${N} / ${M} = ${num(q, 4)}`] },
            { value: 1 - q * q, why: "That is v². The root is still missing.", mistake: "power-left-out", work: [`1 − ${num(q * q, 4)} = ${num(1 - q * q, 4)}`] },
          ],
          typed: { unit: "of light speed", hint: `Which value must the root √(1 − v²) have, so that ${M} years become ${N}?` },
          solution: [`On board ${N} years go by while there are ${M} at home. So √(1 − v²) = ${N} / ${M} = ${num(q, 4)}.`, `Square both sides: 1 − v² = ${num(q * q, 4)}.`, `So v² = 1 − ${num(q * q, 4)} = ${num(1 - q * q, 4)}, and v = ${num(value)}.`],
          sense: `To lose ${num(100 - 100 * q, 2)}% of the time you must fly at ${num(100 * value, 2)}% of light speed. That is why nobody notices it in daily life.`,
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
          question: `${a} flies away at ${say} of light speed, turns around after ${H} years and comes home after ${2 * H}, all by ${b}'s clock on the Earth. The ship sends out one flash a year by its own clock. How many flashes has ${b} received ${X} years after the start?`,
          right: { value, why: late ? `The news of the turning arrives in year ${num(news)}. Until then ${out} flashes come in, ${seldom}, and in the ${of(X - news, "year")} after it ${often}.` : `The news of the turning arrives only in year ${num(news)}. Until then one flash comes in every ${k} years.` },
          wrong: [
            { value: naive, why: X > H ? `You let the quick flashes begin in year ${H}, when the ship turns. ${b} sees it turn only in year ${num(news)}.` : "That many years have gone by on board, but the last flashes are still on their way.", mistake: "news-is-late", work: X > H ? [`${H} / ${k} = ${num(H / k)}`, `${of(X - H, "year")} with ${often}: ${num((X - H) * k)}`, `Together ${num(naive)}`] : [`${X} × ${num(s, 4)} = ${num(naive)}`] },
            { value: X * s, why: "That is about how many have been sent. Some of them are still on their way.", mistake: "news-is-late", work: [`${X} × ${num(s, 4)} = ${num(X * s)}`] },
            late ? { value: X / k, why: "That goes for a ship that never turns around. Since the news of the turning, they come in quickly.", mistake: "one-part-only", work: [`${X} / ${k} = ${num(X / k)}`] } : { value: X * k, why: "They come in that quickly only from a ship that flies toward us.", mistake: "wrong-way", work: [`${X} × ${k} = ${num(X * k)}`] },
            { value: X, why: "One flash a year goes by the clock on board. That clock runs slow for us, and the ship is far away.", mistake: "one-time-for-all", work: ["One each year"] },
          ],
          typed: { unit: "flashes", hint: `How often do flashes come in while ${b} sees the ship leaving? And in which year does ${b} see it turn around?` },
          solution: [
            `While ${b} sees the ship leaving: the slow clock makes ${g} years out of each year on board, and the way gets longer by ${say} of that. ${g} × (1 + ${say}) = ${k}, so one flash arrives every ${k} years.`,
            `The ship turns in year ${H}, ${num(H * v)} light-years away. ${b} sees it turn ${num(H * v)} years later, in year ${num(news)}.`,
            ...(late ? [`Until year ${num(news)}: ${num(news)} / ${k} = ${out} flashes.`, `Now the ship is seen coming, and the flashes arrive ${k} times as often as they are sent: ${often}. In ${num(X - news)} more ${X - news === 1 ? "year" : "years"} that is ${num((X - news) * k)}.`, `Together: ${out} + ${num((X - news) * k)} = ${num(value)} flashes.`] : [`Year ${X} is ${X > H ? "after the turning, but still " : ""}before this news. So only slow flashes have come in: ${X} / ${k} = ${num(value)}.`]),
          ],
          sense: `At the meeting ${b} has received ${2 * out} flashes, and ${a} is ${2 * out} years older.`,
          proof: () => { let n = 0; for (let i = 1; i <= 2 * out; i++) { const t = i / s, x = t <= H ? v * t : v * (2 * H - t); if (t + x <= X + 1e-6) n++; } return n; },
        };
      }
      const Y = r.int(2, 2 * out - 1), back = Y > out, value = back ? out / k + (Y - out) * k : Y / k;
      if (value < 2 || Math.abs(value - Math.round(value)) > 1e-9) return null;
      return {
        question: `${a} flies away at ${say} of light speed, turns around after ${out} years and comes home after ${2 * out}, all by the clock on board. At home ${b} sends out one flash a year by the clock on the Earth. How many flashes has ${a} received after ${Y} years of the trip, by the clock on board?`,
        right: { value, why: back ? `On the way out one comes in every ${k} years, which makes ${num(out / k)}. From the turn on it is ${often}, for ${Y - out} ${Y - out === 1 ? "year" : "years"}.` : `On the way out one flash comes in every ${k} years, and ${Y} / ${k} = ${num(value)}.` },
        wrong: [
          { value: Y * s, why: "You counted only the slow clock. The way of the flashes changes as well, because the ship flies on while they come after it.", mistake: "news-is-late", work: [`${Y} × ${num(s, 4)} = ${num(Y * s)}`] },
          { value: Y / s, why: `That is what one would say if light needed no time. But the flashes have to catch up with the ship, or are met by it.`, mistake: "news-is-late", work: [`${Y} / ${num(s, 4)} = ${num(Y / s)}`] },
          back ? { value: Y / k, why: "That goes for a ship that flies away all the time. From the turn on it flies toward the flashes.", mistake: "one-part-only", work: [`${Y} / ${k} = ${num(Y / k)}`] } : { value: Y * k, why: "They come in that quickly only on the way home, when the ship flies toward them.", mistake: "wrong-way", work: [`${Y} × ${k} = ${num(Y * k)}`] },
          { value: Y, why: "They are sent once a year by the clock on the Earth. On board they come in at another rate.", mistake: "one-time-for-all", work: ["One each year"] },
        ],
        typed: { unit: "flashes", hint: "How often do they come in on the way out? When does that change for the one who turns the ship?" },
        solution: [
          `For ${a} it is the Earth that moves away at ${say}, with a slow clock and a growing distance: ${g} × (1 + ${say}) = ${k}. So on the way out one flash comes in every ${k} years.`,
          back ? `The way out lasts ${out} years on board: ${out} / ${k} = ${of(out / k, "flash").replace("flashs", "flashes")}.` : `After ${Y} years the ship is still on its way out, which lasts ${out} years.`,
          ...(back ? [`${a} turns the ship and meets the flashes at once ${k} times as often as they are sent, ${often}. There is no news to wait for.`, `${Y - out} ${Y - out === 1 ? "year" : "years"} of that make ${num((Y - out) * k)}. Together: ${num(out / k)} + ${num((Y - out) * k)} = ${num(value)} flashes.`] : [`So ${Y} / ${k} = ${num(value)} flashes have come in.`]),
        ],
        sense: `At the meeting ${a} has received ${2 * H} flashes, so ${b} is ${2 * H} years older.`,
        proof: () => { let n = 0; for (let i = 1; i <= 2 * H; i++) { const early = i / (1 - v), t = early <= H + 1e-9 ? early : (i + 2 * H * v) / (1 + v); if (t * s <= Y + 1e-6) n++; } return n; },
      };
    },
  },
  {
    id: "adding-speeds", name: "Putting two speeds together",
    spot: "One thing moves, and something else moves on it or away from it along the same line: a probe from a ship, two ships that meet, light in flowing water.",
    teach: [
      "A speed is a distance divided by a time, and both are read off somebody's rulers and clocks. The crew says: 0.6 light-years in one year. But those are the crew's light-years and the crew's year. Before you may add anything, their numbers have to become ours.",
      "Three things happen to them on the way. Their rulers are short for us, their clocks run slow, and the clocks along their ship are set differently for us. Each of the three lets the probe pull away from the ship more slowly than the crew say. The result is short: add the two speeds, and divide by 1 plus their product.",
      "Look at what this division does. For slow things the product is as good as zero, you divide by 1, and plain adding stands. For 0.6 and 0.5 you divide by 1.3, which takes 1.1 down to 0.85. For light it takes off just enough: 1 + v on top, 1 + v below, and out comes 1.",
      "Backward counts as minus, and the minus also goes into the product. That is all there is to remember.",
    ],
    see: {
      demo: { plot: "addspeeds" },
      guess: "Set the ship to 0.9. What do we measure for a probe that is fired forward at 0.9? And for light that is sent backward, so −1 on board? Guess both, then move the second slider.",
      saw: "The probe comes to 0.994, a little faster than the ship. Plain adding would say 1.8. The light sent backward comes out at exactly −1. The ship's great speed takes nothing away from it.",
    },
    plan: [
      "Whose measurement is each speed? The rule leads from the view on board to ours, or back.",
      "Give each speed a sign: forward plus, backward minus.",
      "Add them on top. Below comes 1 plus their product, with the same signs.",
      "Check the ends: slow speeds must nearly add, and nothing may come out above 1.",
    ],
    say: {
      ask: "A child asks: \"If I run forward in a ship that is almost as fast as light, why am I not faster than light?\"",
      points: ["Speed is distance divided by time, on somebody's clocks and rulers", "What the crew measures is not what we measure", "For us the clocks and rulers of the ship are different", "Our result is a little nearer to light speed, and never above it"],
      model: "On board you run at, say, 5 meters a second, and nothing is strange about it. But those are the ship's meters and the ship's seconds. For us the seconds on board last much longer and the meters are shorter. So for us you hardly get ahead of the ship. You are a tiny bit faster than the ship, and a tiny bit closer to the speed of light, but still below it.",
    },
    step: "How fast is the probe for us?",
    before: { lesson: "special-relativity", what: "the Lorentz rule, which turns the place and time of one observer into those of another" },
    make: (r, level): Made | null => {
      /** Another way: flashes from the one to the other come in rarer by a factor, and factors multiply. */
      const byFlashes = (...speeds: number[]) => fromRare(speeds.reduce((k, v) => k * rare(v), 1));
      const NICE = [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9] as const;
      if (level === 1) {
        const v = r.pick(NICE), w = r.pick(NICE), percent = r.chance(0.35), f = percent ? 100 : 1, say = (x: number) => (percent ? `${num(100 * x)}%` : num(x)), value = add(v, w), P = 1 + v * w;
        const [story, thing] = r.pick([
          [`A ship passes us at ${say(v)} of light speed. It fires a probe straight ahead at ${say(w)}, as measured on board`, "the probe"],
          [`An unstable nucleus flies through a laboratory at ${say(v)} of light speed. It breaks up and sends an electron straight ahead, at ${say(w)} for somebody who rides along with the nucleus`, "the electron"],
          [`The core of a galaxy throws out a cloud of gas at ${say(v)} of light speed. From the cloud a clump shoots out straight ahead, at ${say(w)} as measured from the cloud`, "the clump"],
          [`A freighter leaves the Earth at ${say(v)} of light speed. It launches a small shuttle straight ahead, at ${say(w)} by its own instruments`, "the shuttle"],
        ] as const);
        const seen = thing === "the electron" ? "in the laboratory" : thing === "the clump" ? "as seen from the core" : thing === "the shuttle" ? "as seen from the Earth" : "for us";
        return {
          question: `${story}. How fast is ${thing} ${seen}, ${percent ? "in percent" : "as a share"} of light speed?`,
          right: { value: value * f, why: `Add the two: ${num(v + w)}. Divide by 1 plus their product, 1 + ${num(v * w, 4)}. That gives ${say(value)}.` },
          wrong: [
            { value: (v + w) * f, why: v + w > 1 ? "You added them plainly, and that is faster than light." : "You added them plainly. That is good only for slow things. Here the clocks and rulers on board are too different from ours.", mistake: "plain-adding", work: [`${num(v)} + ${num(w)} = ${num(v + w)}`] },
            { value: w * f, why: `That is the speed on board. For us ${thing} also has the motion it was fired from.`, mistake: "one-part-only", work: [`${say(w)}, as measured there`] },
            { value: (v + w) * P * f, why: "You multiplied by 1 plus the product. It has to be divided by it. That is what keeps the result below light speed.", mistake: "upside-down", work: [`${num(v + w)} × ${num(P, 4)} = ${num((v + w) * P)}`] },
            { value: ((v + w) / (1 - v * w)) * f, why: "Below the line comes 1 plus the product when both speeds point the same way. You took the product off.", mistake: "wrong-way", work: [`${num(v + w)} / (1 − ${num(v * w, 4)}) = ${num((v + w) / (1 - v * w))}`] },
          ],
          typed: { unit: percent ? "%" : "of light speed", hint: "Add the two speeds. Then divide by 1 plus their product." },
          solution: [`Both speeds point forward, so on top stands ${num(v)} + ${num(w)} = ${num(v + w)}.`, `Below stands 1 plus their product: 1 + ${num(v)} × ${num(w)} = ${num(P, 4)}.`, `${num(v + w)} / ${num(P, 4)} = ${num(value)}${percent ? `, or ${say(value)}` : ""} of light speed.`],
          sense: `It is faster than either of the two, and still below light speed. Both must be so.`,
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
            question: `${who} at ${a} of light speed and fires a ${what} straight backward at ${b}, as measured on board. How does the ${what} move for us?`,
            right: { text: say(value), value, why: `Backward counts as minus: (${a} − ${b})/(1 − ${num(a * b, 4)}) = ${num(value)}. ${value > 0 ? "Plus means forward, along with the ship." : "Minus means backward, against the ship."}` },
            wrong: [
              { text: say(a - b), value: a - b, why: "You took one from the other plainly. The product below is missing.", mistake: "plain-adding", work: [`${a} − ${b} = ${num(a - b)}`] },
              { text: say((a - b) / (1 + a * b)), value: (a - b) / (1 + a * b), why: "The minus belongs into the product as well. Below stands 1 minus the product here.", mistake: "wrong-way", work: [`${num(a - b)} / (1 + ${num(a * b, 4)}) = ${num((a - b) / (1 + a * b))}`] },
              { text: say(add(a, b)), value: add(a, b), why: `That is for a ${what} fired forward. This one goes against the ship's motion.`, mistake: "wrong-way", work: [`(${a} + ${b}) / (1 + ${num(a * b, 4)}) = ${num(add(a, b))}`] },
              { text: say(-value), value: -value, why: `The size is right, but look at the sign. The ${a > b ? "ship is faster forward than the shot is backward" : "shot is faster backward than the ship is forward"}.`, mistake: "wrong-way", work: [`(${b} − ${a}) / (1 − ${num(a * b, 4)}) = ${num(-value)}`] },
            ],
            solution: [`Take forward as plus. The ship has +${a}, and the shot has −${b} as measured on board.`, `On top: ${a} − ${b} = ${num(a - b)}.`, `Below: 1 plus the product, and the product is −${num(a * b, 4)}. So 1 − ${num(a * b, 4)} = ${num(1 - a * b, 4)}.`, `${num(a - b)} / ${num(1 - a * b, 4)} = ${num(value)}. ${value > 0 ? "Above zero, so it still flies forward for us, only more slowly." : "Below zero, so for us it flies backward."}`],
            sense: "Fired backward just as fast as the ship flies forward, it would stand still for us. That case splits forward from backward.",
            proof: () => byFlashes(a, -b),
          };
        }
        if (kind === 1) {
          const value = add(a, b), [one, two] = r.pick([["a ship from the left", "a ship from the right"], ["a proton from the left", "a proton from the right"], ["a cloud of gas from the left", "a cloud of gas from the right"]] as const);
          return {
            question: `Seen from a station, ${one} comes in at ${a} of light speed and ${two} at ${b}, straight at each other. How fast does the second come toward the first, as measured on the first, in shares of light speed?`,
            right: { value, why: `On the first one everything at the station moves backward at ${a}, and the other comes on top of that: (${a} + ${b})/(1 + ${num(a * b, 4)}) = ${num(value)}.` },
            wrong: [
              { value: a + b, why: `That is how fast the gap between them shrinks for the station. It is no speed that anybody measures for a thing.`, mistake: "plain-adding", work: [`${a} + ${b} = ${num(a + b)}`] },
              { value: Math.abs(a - b) / (1 - a * b), why: "That is for two that fly the same way, one behind the other. These two meet head-on.", mistake: "wrong-way", work: [`(${Math.max(a, b)} − ${Math.min(a, b)}) / (1 − ${num(a * b, 4)}) = ${num(Math.abs(a - b) / (1 - a * b))}`] },
              { value: b, why: "That is its speed for the station. The first one flies toward it as well.", mistake: "one-part-only", work: [`Only the ${b} of the second`] },
              { value: (a + b) * (1 + a * b), why: "You multiplied by 1 plus the product. It has to be divided by it.", mistake: "upside-down", work: [`${num(a + b)} × ${num(1 + a * b, 4)} = ${num((a + b) * (1 + a * b))}`] },
            ],
            typed: { unit: "of light speed", hint: "Sit on the first one. For you the station comes at you, and the second one is \"fired\" from the station toward you." },
            solution: [`Change over to the first one. For it the station comes closer at ${a}.`, `From the station the second one comes at ${b}, in the same direction.`, `That is just the case of ship and probe: (${a} + ${b})/(1 + ${a} × ${b}).`, `${num(a + b)} / ${num(1 + a * b, 4)} = ${num(value)} of light speed.`],
            sense: a + b > 1 ? `For the station the gap shrinks by ${num(a + b)} light-years a year. That breaks no rule, for no single thing moves that fast.` : "It is less than the plain sum, as always.",
            proof: () => byFlashes(a, b),
          };
        }
        const [slow, fast] = a < b ? [a, b] : [b, a], value = (fast - slow) / (1 - fast * slow);
        if (fast - slow < 0.09) return null;
        const [ahead, hunter] = r.pick([["a ship", "police ship"], ["a cloud of gas", "faster cloud"], ["an old probe", "newer probe"], ["a freighter", "courier ship"]] as const), first = ahead.replace(/^an? /, "");
        return {
          question: `For us ${ahead} flies off at ${slow} of light speed, and a ${hunter} runs after it in the same direction at ${fast}. How fast does the ${hunter} come up from behind, as measured from the ${first}, in shares of light speed?`,
          right: { value, why: `Seen from the ${first} we move backward at ${slow}, so (${fast} − ${slow})/(1 − ${num(fast * slow, 4)}) = ${num(value)}.` },
          wrong: [
            { value: fast - slow, why: "That is how fast the gap shrinks for us. For those who are being followed other clocks and rulers count.", mistake: "plain-adding", work: [`${fast} − ${slow} = ${num(fast - slow)}`] },
            { value: (fast - slow) / (1 + fast * slow), why: "The minus also goes into the product, so below stands 1 minus the product.", mistake: "wrong-way", work: [`${num(fast - slow)} / ${num(1 + fast * slow, 4)} = ${num((fast - slow) / (1 + fast * slow))}`] },
            { value: add(fast, slow), why: "That is for two that fly at each other. Here one runs away from the other.", mistake: "wrong-way", work: [`(${fast} + ${slow}) / (1 + ${num(fast * slow, 4)}) = ${num(add(fast, slow))}`] },
            { value: fast, why: "That is its speed for us. What it follows is running away from it.", mistake: "one-part-only", work: [`Only the ${fast} of the ${hunter}`] },
          ],
          typed: { unit: "of light speed", hint: `Sit on the ${first}. For you we move backward, so our speed goes in with a minus.` },
          solution: [`Change over to the ${first}. From there we are the ones who move, backward at ${slow}.`, `The ${hunter} has +${fast} for us. So on top stands ${fast} − ${slow} = ${num(fast - slow)}.`, `Below stands 1 plus the product of +${fast} and −${slow}: 1 − ${num(fast * slow, 4)} = ${num(1 - fast * slow, 4)}.`, `${num(fast - slow)} / ${num(1 - fast * slow, 4)} = ${num(value)} of light speed.`],
          sense: `It is more than the plain ${num(fast - slow)}. Put it back into the rule with ${slow}, and you get ${fast} again.`,
          proof: () => byFlashes(fast, -slow),
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const [stuff, w] = r.pick([["water", 0.75], ["alcohol", 0.73], ["glycerin", 0.68], ["sugar syrup", 0.67], ["carbon disulfide, a clear liquid,", 0.61]] as const), v = r.pick([2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20]), against = r.chance(0.4), gain = 1 - w * w, value = v * gain;
        return {
          question: `In ${stuff} light goes at ${w} of its speed in empty space, as long as the liquid is at rest. Now it flows through a pipe at ${v} m/s, and light is sent through it ${against ? "against" : "along with"} the flow. By how many meters a second is this light ${against ? "slower" : "faster"} for us than in the liquid at rest?`,
          right: { value, why: `Only the share 1 − ${w}² = ${num(gain, 4)} of the flow counts: ${num(gain, 4)} × ${v} = ${num(value)} m/s.` },
          wrong: [
            { value: v, why: `That is plain adding, with the full ${v} m/s. But the light is so fast that the product in the rule cannot be left out.`, mistake: "plain-adding", work: [`The whole flow counts: ${v} m/s`] },
            { value: v * w, why: "You took a share of the flow, but the wrong one. Multiply out the rule, and what is left is 1 minus the square.", mistake: "power-left-out", work: [`${w} × ${v} = ${num(v * w)} m/s`] },
            { value: v * w * w, why: `${num(w * w, 4)} is the share that the division takes away. What remains is asked for.`, mistake: "stopped-early", work: [`${w}² × ${v} = ${num(v * w * w)} m/s`] },
            { value: v * (1 - w), why: "The square is missing. Once the w stands on top, and once more in the product.", mistake: "power-left-out", work: [`(1 − ${w}) × ${v} = ${num(v * (1 - w))} m/s`] },
          ],
          typed: { unit: "m/s", hint: `The rule with w = ${w} and a tiny v is (${w} + v)/(1 + ${w} v). What does the division take away?` },
          solution: [
            `The liquid is the ship and the light in it is the probe: (${w} ${against ? "−" : "+"} v)/(1 ${against ? "−" : "+"} ${w} v), with v as a share of light speed. That is tiny here.`,
            `Dividing by 1 ${against ? "−" : "+"} ${w} v is as good as multiplying by 1 ${against ? "+" : "−"} ${w} v.`,
            `Multiply out: ${w} ${against ? "−" : "+"} v ${against ? "+" : "−"} ${num(w * w, 4)} v, and a tiny piece with v² that does not count.`,
            `So of the flow only 1 − ${num(w * w, 4)} = ${num(gain, 4)} is left. In meters a second: ${num(gain, 4)} × ${v} = ${num(value)}.`,
          ],
          sense: "A few meters a second out of about 200 million. Fizeau could measure that in 1851, by letting two such beams meet again.",
          proof: () => { const s = 1e-6; return ((against ? -1 : 1) * (add(w, (against ? -1 : 1) * s) - w) * v) / s; },
        };
      }
      const L3 = [0.2, 0.3, 0.4, 0.5, 0.6] as const;
      if (kind === 1) {
        const a = r.pick(L3), b = r.pick(L3), c = r.pick(L3), two = add(a, b), value = add(two, c), [big, small] = r.pick([["ship", "capsule"], ["ship", "drone"], ["carrier rocket", "probe"]] as const);
        return {
          question: `A ${big} leaves us at ${a} of light speed. It launches a boat straight ahead at ${b}, as measured on the ${big}. The boat launches a ${small} straight ahead at ${c}, as measured on the boat. How fast is the ${small} for us, as a share of light speed?`,
          right: { value, why: `The boat has (${a} + ${b})/(1 + ${num(a * b, 4)}) = ${num(two, 4)} for us. The ${small} on top of that: (${num(two, 4)} + ${c})/(1 + ${num(two * c, 4)}) = ${num(value)}.` },
          wrong: [
            { value: a + b + c, why: a + b + c > 1 ? "You added all three plainly, and that is faster than light." : "You added all three plainly. At such speeds each step needs the division.", mistake: "plain-adding", work: [`${a} + ${b} + ${c} = ${num(a + b + c)}`] },
            { value: two, why: `That is the boat. The ${small} is faster still.`, mistake: "stopped-early", work: [`(${a} + ${b}) / (1 + ${num(a * b, 4)}) = ${num(two)}`] },
            { value: (a + b + c) / (1 + a * b * c), why: "The rule is made for two speeds. With three you have to use it twice.", mistake: "one-part-only", work: [`${num(a + b + c)} / (1 + ${num(a * b * c, 4)}) = ${num((a + b + c) / (1 + a * b * c))}`] },
            { value: two + c, why: "The first step is right. In the second you added plainly.", mistake: "plain-adding", work: [`${num(two, 4)} + ${c} = ${num(two + c)}`] },
          ],
          typed: { unit: "of light speed", hint: "Two steps. First how fast the boat is for us. Then the same rule once more, with that result." },
          solution: [`First the boat, as we see it: (${a} + ${b})/(1 + ${a} × ${b}) = ${num(a + b)} / ${num(1 + a * b, 4)} = ${num(two, 4)}.`, `Now the boat is the "ship" and the ${small} is the "probe".`, `(${num(two, 4)} + ${c})/(1 + ${num(two, 4)} × ${c}) = ${num(two + c, 4)} / ${num(1 + two * c, 4)} = ${num(value)} of light speed.`],
          sense: "However many stages you stack, each one only takes away a part of what is still missing to 1.",
          proof: () => byFlashes(a, b, c),
        };
      }
      const v = r.pick(NICE), u = r.pick([0.5, 0.6, 0.7, 0.75, 0.8, 0.9, 0.95]), value = (u - v) / (1 - u * v);
      if (u - v < 0.09) return null;
      const [ship, shot] = r.pick([["ship", "probe"], ["tanker", "rescue capsule"], ["comet hunter", "camera"]] as const);
      return {
        question: `A ${ship} flies at ${v} of light speed for us. Its crew wants to launch a ${shot} straight ahead so that it flies at ${u} for us. At what share of light speed must they launch it, by their own instruments?`,
        right: { value, why: `(${v} + w)/(1 + ${v} w) must be ${u}. Solved for w, that is (${u} − ${v})/(1 − ${num(u * v, 4)}) = ${num(value)}.` },
        wrong: [
          { value: u - v, why: `That is the plain difference. Launched like this, the ${shot} would fly at only ${num(add(v, u - v))} for us, because of the division.`, mistake: "plain-adding", work: [`${u} − ${v} = ${num(u - v)}`] },
          { value: (u - v) / (1 + u * v), why: "When you solve for w, the sign of the product turns around. Test your number in the rule.", mistake: "wrong-way", work: [`${num(u - v)} / (1 + ${num(u * v, 4)}) = ${num((u - v) / (1 + u * v))}`] },
          { value: add(u, v), why: `You put the ${u} into the rule as if it were measured on board. But it is what we want to see in the end.`, mistake: "wrong-way", work: [`(${u} + ${v}) / (1 + ${num(u * v, 4)}) = ${num(add(u, v))}`] },
          { value: u, why: `Then the ${shot} would do ${u} for the crew. For us it would be faster still.`, mistake: "one-part-only", work: [`${u} for both`] },
        ],
        typed: { unit: "of light speed", hint: `Call the unknown speed w. Then (${v} + w)/(1 + ${v} w) must be ${u}. Solve for w.` },
        solution: [`Call the unknown speed on board w. For us it gives (${v} + w)/(1 + ${v} w), and that must be ${u}.`, `Multiply by the bottom: ${v} + w = ${u} + ${num(u * v, 4)} w.`, `Collect the w on one side: w (1 − ${num(u * v, 4)}) = ${u} − ${v}.`, `w = ${num(u - v)} / ${num(1 - u * v, 4)} = ${num(value)} of light speed.`],
        sense: `More than the plain ${num(u - v)}. The nearer to light speed, the more effort goes into each little gain.`,
        proof: () => byFlashes(u, -v),
      };
    },
  },
  {
    id: "to-the-side", name: "Speeds across the flight",
    spot: "On a fast ship something moves across, at a right angle to the flight, or at a slant. Asked is its speed, its time or its direction for us.",
    teach: [
      "Picture a film of the inside of a fast ship. The picture is as high as ever, since widths to the side do not shrink. But the film runs slow. A ball that crosses the cabin covers the full width, only at a lazy pace. So its speed across is the crew's speed times the root √(1 − v²).",
      "That is only one half of the motion. The whole cabin flies along with the ball in it. So for us the ball has a second speed, v, along the flight. The two stand at a right angle, and Pythagoras puts them together.",
      "Try it on light. Across it does 0.8 on a ship at 0.6, and along it does 0.6. The squares are 0.64 and 0.36, and they add up to 1. Light stays at 1. It only slants, as rain does on the window of a moving car.",
      "If the ball also moves along the ship on board, there is one thing more. Its place along the ship shifts our reading of the time, and both parts get divided by 1 + a v, where a is its speed along the ship for the crew.",
    ],
    see: {
      demo: { widget: "lightclock" },
      guess: "Set the speed to 80%. The light in both clocks is equally fast. In which clock does the dot climb faster from the lower mirror to the upper one, and why?",
      saw: "In the moving clock it climbs at only 0.6 of the pace, because most of its speed goes into keeping up with the mirrors: 0.8 along and 0.6 across. The squares, 0.64 and 0.36, make 1. That is why this clock ticks more slowly.",
    },
    plan: [
      "Split the motion on board into a part along the flight and a part across.",
      "Across: the crew's speed times the root √(1 − v²). If there is a part a along, divide by 1 + a v as well.",
      "Along: the rule for adding speeds. A thing that only goes across on board has v along for us.",
      "For the whole speed square both parts, add, and take the root.",
      "For light the whole must come out as 1. That is a good test.",
    ],
    say: {
      ask: "Why do people on a fast ship seem to move in slow motion from side to side, though the width of their ship has not changed?",
      points: ["We and the crew agree on distances across the flight", "The clocks on board run slow for us", "The same distance takes more of our time", "So the speed across is smaller by the root"],
      model: "We and the crew agree on how wide the ship is, because lengths across the flight do not shrink. But the clocks on board run slow for us. If someone crosses the cabin in one second by the ship's clock, more than a second goes by on ours. The same distance in more time is a smaller speed. So everything that goes from side to side looks like a film that runs too slowly.",
    },
    step: "Speeds to the side",
    before: { lesson: "special-relativity", what: "why widths do not shrink, and the slanted path of the light in the light clock" },
    make: (r, level): Made | null => {
      const FAST = [0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.96, 0.98] as const;
      /** The motion for us, from two moments of it placed on the ship's map and turned into our places and times. */
      const track = (v: number, a: number, b: number) => { const p = ours(v, a * 2, b * 2, 2), q = ours(v, a * 5, b * 5, 5); return { along: (q.x - p.x) / (q.t - p.t), across: (q.y - p.y) / (q.t - p.t) }; };
      if (level === 1) {
        const v = r.pick(FAST), s = S(v), kind = r.int(0, 2);
        const [what, W, T] = r.pick([["throws a ball straight across the cabin", 6, 0.5], ["throws a ball straight across the cabin", 10, 2], ["pushes a crate straight across the hold", 12, 8], ["pushes a crate straight across the hold", 15, 10], ["floats straight across the hall", 20, 8], ["floats straight across the hall", 24, 12], ["sends a small cart straight across the deck", 30, 5], ["sends a small cart straight across the deck", 18, 4], ["throws a wrench straight across the workshop", 8, 1], ["throws a wrench straight across the workshop", 9, 2]] as const), w = W / T, who = r.pick(PEOPLE);
        if (kind === 0) return {
          question: `On a ship that flies past us at ${v} of light speed ${who} ${what}, at a right angle to the flight. It covers ${W} m in ${T} ${T === 1 ? "second" : "seconds"} by the ship's clock. How fast does it go across for us, in m/s?`,
          right: { value: w * s, why: `For the crew it is ${W} / ${T} = ${num(w)} m/s. For us the ${W} m stay, but the time is longer, so the speed across is ${num(w)} × ${num(s, 4)} = ${num(w * s)} m/s.` },
          wrong: [
            { value: w, why: "That is the speed for the crew. For us their seconds last longer.", mistake: "one-time-for-all", work: [`${W} / ${T} = ${num(w)} m/s`] },
            { value: w / s, why: "You let it go faster for us. But the clock on board runs slow, so the crossing takes longer.", mistake: "upside-down", work: [`${num(w)} / ${num(s, 4)} = ${num(w / s)} m/s`] },
            { value: w * s * s, why: "You used 1 − v². The root of it is missing. The width does not shrink either, so one root is all there is.", mistake: "power-left-out", work: [`1 − ${v}² = ${num(s * s, 4)}`, `${num(w)} × ${num(s * s, 4)} = ${num(w * s * s)} m/s`] },
          ],
          typed: { unit: "m/s", hint: "Does the width change for us? Does the time?" },
          solution: [`On board: ${W} m in ${T} s, that is ${num(w)} m/s.`, `Distances across the flight are the same for us: ${W} m.`, `But the ship's clock runs slow. ${rootLine(v)} So for us the crossing takes ${T} / ${num(s, 4)} = ${num(T / s)} s.`, `${W} / ${num(T / s, 4)} = ${num(w * s)} m/s.`],
          sense: "It looks like a film that runs too slowly.",
          proof: () => track(v, 0, w).across,
        };
        if (kind === 1) return {
          question: `On a ship that flies past us at ${v} of light speed ${who} ${what}, at a right angle to the flight. By the ship's clock it takes ${T} ${T === 1 ? "second" : "seconds"} to the other side, ${W} m away. How many seconds is that by our clocks?`,
          right: { value: T / s, why: `The clocks on board run slow for us, so more of our time goes by: ${T} / ${num(s, 4)} = ${num(T / s)} s.` },
          wrong: [
            { value: T, why: "That is the time on board. Our clocks do not agree with it.", mistake: "one-time-for-all", work: [`${T} s for everyone`] },
            { value: T * s, why: "That makes it shorter. The slow clock is the one on board, so we wait longer.", mistake: "upside-down", work: [`${T} × ${num(s, 4)} = ${num(T * s)} s`] },
            { value: T / (s * s), why: "You divided by 1 − v² and left out the root.", mistake: "power-left-out", work: [`1 − ${v}² = ${num(s * s, 4)}`, `${T} / ${num(s * s, 4)} = ${num(T / (s * s))} s`] },
          ],
          typed: { unit: "s", hint: "Whose clock runs slow for us? So is our time longer or shorter?" },
          solution: [rootLine(v), "The clock on board runs slow by this root. So between start and end more of our time goes by.", `${T} / ${num(s, 4)} = ${num(T / s)} s. The ${W} m across are the same for both.`],
          sense: "Everything on board that goes from side to side takes its time, as we see it.",
          proof: () => { const y = track(v, 0, w).across; return W / y; },
        };
        const seen = w * s;
        return {
          question: `A ship flies past us at ${v} of light speed. We see ${an(what.includes("ball") ? "ball" : what.includes("crate") ? "crate" : what.includes("cart") ? "cart" : what.includes("wrench") ? "wrench" : "crew member")} cross it from side to side, at a right angle to the flight, and measure ${num(seen)} m/s across. What do people on board measure?`,
          right: { value: w, why: `For us their clocks run slow, so we see a slowed picture. On board it goes at ${num(seen)} / ${num(s, 4)} = ${num(w)} m/s.` },
          wrong: [
            { value: seen, why: "That is our speed. On board the same width takes less time.", mistake: "one-time-for-all", work: [`${num(seen)} m/s for both`] },
            { value: seen * s, why: "You slowed it down once more. Our picture is the slow one already, so here you have to go back.", mistake: "upside-down", work: [`${num(seen)} × ${num(s, 4)} = ${num(seen * s)} m/s`] },
            { value: seen / (s * s), why: "You divided by 1 − v². The root of it is missing.", mistake: "power-left-out", work: [`${num(seen)} / ${num(s * s, 4)} = ${num(seen / (s * s))} m/s`] },
          ],
          typed: { unit: "m/s", hint: "We see the slowed film. How fast does it run on board?" },
          solution: [`We and the crew agree on the width. ${rootLine(v)}`, `For us everything that goes across on board is slowed by this root.`, `So on board it is faster: ${num(seen)} / ${num(s, 4)} = ${num(w)} m/s.`],
          sense: "On board everything goes at its usual pace. Only our view of it is slow.",
          proof: () => solve((x) => track(v, 0, x).across - seen, 0, 1000),
        };
      }
      if (level === 2) {
        const kind = r.int(0, 2), v = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), s = S(v);
        if (kind === 0) {
          const w = r.pick([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]), across = w * s, value = Math.hypot(v, across), what = r.pick(["fires a probe", "fires a small rocket", "shoots a beam of electrons", "shoots a beam of protons"]);
          return {
            question: `A ship flies past us at ${v} of light speed. Its crew ${what} straight across the flight, at ${w} of light speed as measured on board. What whole speed do we measure for it, as a share of light speed?`,
            right: { value, why: `Along the flight it keeps the ship's ${v}. Across it has ${w} × ${num(s, 4)} = ${num(across, 4)}. Together √(${v}² + ${num(across, 4)}²) = ${num(value)}.` },
            wrong: [
              { value: Math.hypot(v, w), why: `You used ${w} for the part across. That is the crew's number. For us it goes across in slow motion.`, mistake: "one-time-for-all", work: [`√(${v}² + ${w}²) = ${num(Math.hypot(v, w))}`] },
              { value: v + across, why: "Both parts are right. But they stand at a right angle, so they do not add up plainly.", mistake: "squares-not-sums", work: [`${v} + ${num(across, 4)} = ${num(v + across)}`] },
              { value: across, why: "That is only the part across. It also flies along with the ship.", mistake: "one-part-only", work: [`${w} × ${num(s, 4)} = ${num(across)}`] },
              { value: add(v, w), why: "That rule is for two speeds along one line. Here they stand at a right angle.", mistake: "squares-not-sums", work: [`(${v} + ${w}) / (1 + ${num(v * w, 4)}) = ${num(add(v, w))}`] },
            ],
            typed: { unit: "of light speed", hint: "Two parts at a right angle. Which speed does it have along the flight, and which across, for us?" },
            solution: [`Along the flight it moves with the ship: ${v}.`, `Across it moves in slow motion for us. ${rootLine(v)} So ${w} × ${num(s, 4)} = ${num(across, 4)}.`, `The two parts stand at a right angle: ${num(v * v, 4)} + ${num(across * across, 4)} = ${num(value * value, 4)}.`, `The root is ${num(value)} of light speed.`],
            sense: "It is more than either part and less than 1. Without the slow motion across, some such shots would come out faster than light.",
            // Both sides must agree on t² − x² − y² for one tick of the shot, so on √(1 − speed²) against √(1 − w²)·root.
            proof: () => { const e = ours(v, 0, w, 1); return Math.sqrt(1 - (1 - w * w) / (e.t * e.t)); },
          };
        }
        const ways = kind === 1;
        if (ways) {
          const angle = (Math.acos(v) * 180) / Math.PI;
          return {
            question: `A ship flies past us at ${v} of light speed. Its crew shines a thin beam of light straight across, at 90° to the flight as seen on board. At what angle to the flight does the beam go for us, in degrees?`,
            right: { value: angle, why: `Along the flight the light keeps up with the ship: ${v}. Its whole speed is 1. So the cosine of the angle is ${v}, and the angle is ${num(angle)}°.` },
            wrong: [
              { value: 90, why: "Then the light would stay behind the ship. For the crew it goes straight across, so for us it must move along with the ship.", mistake: "one-part-only", work: ["Across is across: 90°"] },
              { value: (Math.atan(1 / v) * 180) / Math.PI, why: "You took 1 for the part across. Then the light would be faster than light. The 1 is its whole speed for us.", mistake: "one-time-for-all", work: [`1 across, ${v} along`, `The angle is ${num((Math.atan(1 / v) * 180) / Math.PI)}°`] },
              { value: 90 - angle, why: "That is the angle to the line straight across. The question asks for the angle to the flight.", mistake: "stopped-early", work: [`The sine of the angle is ${v}: ${num(90 - angle)}°`] },
            ],
            typed: { unit: "degrees", hint: "The whole speed of the light is 1 for us as well. How much of it lies along the flight?" },
            solution: [`For the crew the beam hits the wall straight across. The wall moves along with the ship, so for us the light has the speed ${v} along the flight.`, `Its whole speed is 1, for us as for everyone. That is the long side of the triangle.`, `The part along is the whole times the cosine of the angle. So the cosine is ${v}, and the angle is ${num(angle)}°.`, `Across there is √(1 − ${v}²) = ${num(s, 4)} left, as the slow motion says.`],
            sense: "The faster the ship, the more its light leans forward. Very fast things throw nearly all their light ahead.",
            proof: () => { const m = track(v, 0, 1); return (Math.atan2(m.across, m.along) * 180) / Math.PI; },
          };
        }
        const across = r.pick([0.2, 0.3, 0.4, 0.5, 0.6]);
        if (across / s > 0.97) return null;
        const value = across / s, whole = Math.hypot(v, across);
        return {
          question: `A ship flies past us at ${v} of light speed and shoots a probe straight across its flight. We measure ${across} of light speed for the part of its motion across the flight. At what speed did the crew shoot it, as measured on board, in shares of light speed?`,
          right: { value, why: `We see the motion across slowed by the root ${num(s, 4)}. So on board it was ${across} / ${num(s, 4)} = ${num(value)}.` },
          wrong: [
            { value: across, why: "That is our number. On board the probe crosses the same width in less time.", mistake: "one-time-for-all", work: [`${across} for both`] },
            { value: across * s, why: "You slowed it once more. Our picture is the slowed one already.", mistake: "upside-down", work: [`${across} × ${num(s, 4)} = ${num(across * s)}`] },
            { value: whole, why: "That is the whole speed for us, the flight of the ship included. The crew does not have that.", mistake: "stopped-early", work: [`√(${v}² + ${across}²) = ${num(whole)}`] },
            { value: across / (s * s), why: "You divided by 1 − v². The root of it is missing.", mistake: "power-left-out", work: [`${across} / ${num(s * s, 4)} = ${num(across / (s * s))}`] },
          ],
          typed: { unit: "of light speed", hint: "The width is the same for both. Whose clock counts fewer seconds?" },
          solution: [`Widths across the flight are the same for us and for the crew.`, `Our time is longer, by the slow clock. ${rootLine(v)}`, `So for us the speed across is the crew's speed times ${num(s, 4)}. Going back: ${across} / ${num(s, 4)} = ${num(value)} of light speed.`],
          sense: `Our whole speed for the probe is √(${v}² + ${across}²) = ${num(whole)}, safely below 1.`,
          proof: () => solve((x) => track(v, 0, x).across - across, 0, 0.99999),
        };
      }
      const [x, y] = r.pick([[0.6, 0.8], [0.8, 0.6]] as const), light = r.chance(0.3), u = light ? 1 : r.pick([0.5, 0.6, 0.8, 0.9]), back = r.chance(0.3), v = r.pick([0.3, 0.4, 0.5, 0.6, 0.8]), s = S(v), a = (back ? -1 : 1) * x * u, b = y * u, below = 1 + a * v, along = (a + v) / below, across = (b * s) / below, whole = Math.hypot(along, across);
      if (Math.abs(along) < 0.1) return null;
      const what = light ? r.pick(["a beam of light", "a flash from a laser"]) : r.pick(["a probe", "a beam of electrons", "a small rocket"]), ask = light ? r.pick(["across", "along"] as const) : r.pick(["across", "whole"] as const), A = a < 0 ? `(${num(a)})` : num(a), value = ask === "across" ? across : ask === "along" ? along : whole;
      if (value < 0.05) return null;
      const plainAlong = a + v, plusMinus = a < 0 ? "−" : "+";
      return {
        question: `A ship flies past us at ${v} of light speed. On board ${what} is sent off at a slant: ${num(Math.abs(a))} of light speed ${back ? "backward" : "forward"} along the ship and ${num(b)} across it, as the crew measures. ${ask === "across" ? "How large is the part across for us" : ask === "along" ? "How large is the part along the flight for us" : "How fast is it for us in all"}, as a share of light speed?${ask === "along" && back ? " Forward counts as plus." : ""}`,
        right: { value, why: ask === "along" ? `(${num(a)} + ${v})/(1 ${plusMinus} ${num(Math.abs(a * v), 4)}) = ${num(along)}.` : ask === "across" ? `The slow clock gives ${num(b)} × ${num(s, 4)}, and the place along the ship divides by ${num(below, 4)}: ${num(across)}.` : `Along it has ${num(along, 4)} and across ${num(across, 4)}. Pythagoras makes ${num(whole)} of them.` },
        wrong: ask === "across" ? [
          { value: b * s, why: `That is for a shot straight across. This one also moves along the ship, and that shifts our reading of the time. Divide by ${num(below, 4)} too.`, mistake: "one-part-only", work: [`${num(b)} × ${num(s, 4)} = ${num(b * s)}`] },
          { value: b, why: "That is the crew's number. For us their clocks are slow and set differently.", mistake: "one-time-for-all", work: [`${num(b)} for both`] },
          { value: b / below, why: "The place along the ship is taken care of. The slow clock, the root, is missing.", mistake: "one-part-only", work: [`${num(b)} / ${num(below, 4)} = ${num(b / below)}`] },
          { value: (b * s) / (1 - a * v), why: "The product below has the wrong sign. Forward along the ship is plus, backward is minus.", mistake: "wrong-way", work: [`${num(b * s)} / ${num(1 - a * v, 4)} = ${num((b * s) / (1 - a * v))}`] },
        ] : ask === "along" ? [
          { value: plainAlong, why: "You added plainly. It has to be divided by 1 plus the product.", mistake: "plain-adding", work: [`${num(a)} + ${v} = ${num(plainAlong)}`] },
          { value: Math.abs(a), why: "That is the part along for the crew. For us the ship's motion comes in.", mistake: "one-part-only", work: [`${num(Math.abs(a))} for both`] },
          { value: v, why: "That would be for light sent straight across. This beam also moves along the ship.", mistake: "one-part-only", work: ["Along with the ship, no more"] },
          { value: (a + v) / (1 - a * v), why: "The product below has the wrong sign.", mistake: "wrong-way", work: [`${num(plainAlong)} / ${num(1 - a * v, 4)} = ${num((a + v) / (1 - a * v))}`] },
        ] : [
          { value: Math.hypot(plainAlong, b), why: "You added the ship's speed to the part along, plainly, and left the part across as it was. Both need the rules for fast ships.", mistake: "plain-adding", work: [`√(${num(Math.abs(plainAlong))}² + ${num(b)}²) = ${num(Math.hypot(plainAlong, b))}`] },
          { value: Math.hypot(along, b), why: "The part along is right. The part across you left as the crew has it.", mistake: "one-time-for-all", work: [`√(${num(Math.abs(along), 4)}² + ${num(b)}²) = ${num(Math.hypot(along, b))}`] },
          { value: Math.abs(along) + across, why: "Both parts are right, but they stand at a right angle.", mistake: "squares-not-sums", work: [`${num(Math.abs(along), 4)} + ${num(across, 4)} = ${num(Math.abs(along) + across)}`] },
          { value: u, why: "That is its speed on board. For us the ship's motion comes in.", mistake: "one-part-only", work: [`√(${num(Math.abs(a))}² + ${num(b)}²) = ${num(u)}`] },
        ],
        typed: { unit: "of light speed", hint: `Along: (a + v)/(1 + a v). Across: b √(1 − v²)/(1 + a v). ${back ? "Backward makes a minus." : "Here a is the part along the ship."}` },
        solution: [
          `Take forward as plus: a = ${num(a)} along the ship, b = ${num(b)} across, v = ${v}. The bottom of both rules is 1 + ${A} × ${v} = ${num(below, 4)}.`,
          ...(ask !== "across" ? [`Along: (${num(a)} + ${v}) / ${num(below, 4)} = ${num(along, 4)}.`] : [`Across the widths agree, but our time is longer. ${rootLine(v)}`]),
          ...(ask !== "along" ? [`Across: ${num(b)} × ${num(s, 4)} / ${num(below, 4)} = ${num(across, 4)}.`] : ["The slow clocks are in there already: the roots above and below have canceled."]),
          ...(ask === "whole" ? [`The two stand at a right angle: √(${num(Math.abs(along), 4)}² + ${num(across, 4)}²) = ${num(whole)} of light speed.`] : light ? [`Test with the other part, ${num(ask === "across" ? along : across, 4)}: the squares add up to ${num(along * along + across * across, 4)}, as they must for light.`] : [`Along it does ${num(along, 4)}, so in all √(${num(Math.abs(along), 4)}² + ${num(across, 4)}²) = ${num(whole)}. That is below 1.`]),
        ],
        sense: light ? "Light is at 1 for the crew and at 1 for us. Only its direction differs." : `On board it does ${num(u)} in all, for us ${num(whole)}. ${back ? "It was sent backward, so the ship's motion works against it." : "The ship's motion helps, but never past 1."}`,
        proof: () => { const m = track(v, a, b); return ask === "across" ? m.across : ask === "along" ? m.along : Math.hypot(m.along, m.across); },
      };
    },
  },
  {
    id: "push-without-end", name: "Energy grows, speed does not",
    spot: "Something is close to light speed, or gets a lot of energy. Asked is its speed, its momentum or its energy, or what more pushing does.",
    teach: [
      "Imagine a road that ends at a wall, and a rule for walking: with each step you go half of what is left. You walk for ever and never touch the wall. Speed is like the place on that road. Energy and momentum are like the number of steps, and they have no end.",
      "The factor 1/√(1 − v²) counts how far you have come. At rest it is 1. All the energy a thing has is m c² times this factor, and its momentum is m v times it. With an energy of 2 m c² the factor is 2 and the speed 0.866. With 10 m c² the speed is 0.995. With 20 it is 0.9987.",
      "So go through the energy. Add what the push has paid for to the m c² that was there at rest, divide by m c², and you have the factor. From the factor you get the speed: v = √(1 − 1/factor²).",
      "Near light speed there is a short way. The gap that is left to light speed is c divided by 2 × factor². Double the energy, and the gap is a quarter.",
    ],
    see: {
      demo: { plot: "fastmomentum" },
      guess: "Read off the measured momentum at 0.9 of light speed. The speed 0.99 is only a tenth faster. Is the momentum a tenth larger there? Guess, then look.",
      saw: "At 0.9 it is 2.06 and at 0.99 it is 7.02, more than three times as much. Newton's line gets only from 0.90 to 0.99. Close to light speed a great deal of momentum goes into very little speed.",
    },
    plan: [
      "Find the factor 1/√(1 − v²): from the speed, or from all the energy divided by m c².",
      "All the energy = m c² + the energy of motion. If the energy of motion is given, add the m c² first.",
      "Energy is factor × m c², and momentum is factor × m v.",
      "The speed comes last: v = √(1 − 1/factor²).",
      "Test the end: more push must give more energy, more momentum, and a speed still below 1.",
    ],
    say: {
      ask: "Why build larger and larger machines for protons, when they are at 99.99% of light speed already?",
      points: ["The speed hardly grows any more", "The energy and the momentum still grow without limit", "New particles are made from energy and not from speed", "Newton's rule would have promised speeds above light"],
      model: "It is not about speed any more. By Newton's rule they would long be faster than light, but from 99.99% on they gain hardly any speed. And yet every push still gives them its full energy and momentum, and there is no limit to these. When two protons hit, it is the energy that can turn into new particles. So a machine ten times as strong gives ten times the energy, though its protons are ahead by only a hair.",
    },
    step: "Why you cannot catch light",
    before: { lesson: "work", what: "a push does work, force times distance, and this becomes energy of motion" },
    make: (r, level): Made | null => {
      const SMALL = [["electron", 0.511], ["muon", 105.7], ["charged pion", 139.6], ["proton", 938.3]] as const;
      if (level === 1) {
        const kind = r.int(0, 3), v = r.pick([0.6, 0.7, 0.75, 0.8, 0.85, 0.9, 0.92, 0.95, 0.96, 0.97, 0.98, 0.99]), s = S(v), g = 1 / s;
        const thing = r.pick(["An electron", "A proton", "A small probe", "A grain of dust from a jet", "A muon"]);
        if (kind === 0) return {
          question: `${thing} flies at ${v} of light speed. How large is all of its energy, counted in units of its own m c²?`,
          right: { value: g, why: `All the energy is m c²/√(1 − v²), and 1/${num(s, 4)} = ${num(g)}.` },
          wrong: [
            { value: g - 1, why: "That is the energy of motion alone. The m c² that it has at rest belongs to all of its energy.", mistake: "rest-energy", work: [`${num(g)} − 1 = ${num(g - 1)}`] },
            { value: 1 + (v * v) / 2, why: "You added Newton's ½ m v² to the m c². At such a speed it falls far short.", mistake: "speed-tells-all", work: [`1 + ½ × ${v}² = ${num(1 + (v * v) / 2)}`] },
            { value: g * g, why: "You divided by 1 − v². The root of it is missing.", mistake: "power-left-out", work: [`1 / ${num(s * s, 4)} = ${num(g * g)}`] },
            { value: s, why: "A moving thing has more energy than at rest, not less. Divide by the root.", mistake: "upside-down", work: [`√(1 − ${v}²) = ${num(s)}`] },
          ],
          typed: { unit: "× m c²", hint: "All the energy is m c² times the factor 1/√(1 − v²)." },
          solution: [rootLine(v), `All the energy is m c² divided by this root: 1 / ${num(s, 4)} = ${num(g)} times m c².`],
          sense: `Of this, 1 was there at rest, and ${num(g - 1)} has come by pushing.`,
          proof: () => 1 + pushing(0, v / s),
        };
        if (kind === 1) return {
          question: `${thing} flies at ${v} of light speed. How many times larger is its momentum than Newton's m v?`,
          right: { value: g, why: `The momentum is m v/√(1 − v²), so it is larger by 1/${num(s, 4)} = ${num(g)}.` },
          wrong: [
            { value: 1, why: "That holds only for slow things. At this speed experiments show much more than m v.", mistake: "speed-tells-all", work: ["Momentum is m v, so the factor is 1"] },
            { value: g * v, why: "That is the momentum in units of m c. Compared with m v, only the factor is asked for.", mistake: "stopped-early", work: [`${v} × ${num(g, 4)} = ${num(g * v)}`] },
            { value: g * g, why: "You divided by 1 − v². The root of it is missing.", mistake: "power-left-out", work: [`1 / ${num(s * s, 4)} = ${num(g * g)}`] },
            { value: s, why: "Then a fast thing would have less momentum than Newton says. It has more.", mistake: "upside-down", work: [`√(1 − ${v}²) = ${num(s)}`] },
          ],
          typed: { unit: "times", hint: "Compare p = m v/√(1 − v²) with m v. What is left over?" },
          solution: [`The momentum is m v/√(1 − v²), so it is Newton's m v divided by the root.`, rootLine(v), `1 / ${num(s, 4)} = ${num(g)} times as large.`],
          sense: "It must be more than 1, and it grows without limit as the speed comes near that of light.",
          // The two equal balls that graze: what the slow one gains across, the fast one must lose, though it goes across in slow motion.
          proof: () => { const w = 1e-4, slowed = ours(v, 0, w, 1); return w / (slowed.y / slowed.t); },
        };
        if (kind === 2) {
          const p = g * v;
          return {
            question: `${thing} flies at ${v} of light speed. How large is its momentum, in units of its own m c?`,
            right: { value: p, why: `m v/√(1 − v²) with v = ${v} gives ${v} / ${num(s, 4)} = ${num(p)} times m c.` },
            wrong: [
              { value: v, why: "That is Newton's m v. The factor 1/√(1 − v²) is missing.", mistake: "speed-tells-all", work: [`m v = ${v} m c`] },
              { value: g, why: `${num(g)} is the factor alone. It still has to be multiplied by the speed.`, mistake: "stopped-early", work: [`1 / ${num(s, 4)} = ${num(g)}`] },
              { value: v * s, why: "You multiplied by the root. The momentum must come out larger than m v, so divide.", mistake: "upside-down", work: [`${v} × ${num(s, 4)} = ${num(v * s)}`] },
              { value: v * g * g, why: "You divided by 1 − v². The root of it is missing.", mistake: "power-left-out", work: [`${v} / ${num(s * s, 4)} = ${num(v * g * g)}`] },
            ],
            typed: { unit: "× m c", hint: "The momentum is m v times the factor 1/√(1 − v²)." },
            solution: [rootLine(v), `The momentum is m v divided by this root: ${v} / ${num(s, 4)} = ${num(p)} times m c.`],
            sense: `Newton would say ${v}. The real momentum has no upper limit.`,
            proof: () => solve((q) => q / Math.hypot(1, q) - v, 0, 1000),
          };
        }
        const [name, m] = r.pick(SMALL), f = r.pick([1.5, 2, 2.5, 3, 4, 5, 8, 10, 20]);
        return {
          question: `${capital(an(name))} has the rest energy ${m} MeV. It flies so fast that its factor 1/√(1 − v²) is ${f}. How much energy of motion does it have, in MeV?`,
          right: { value: (f - 1) * m, why: `In all it has ${f} × ${m} MeV. One ${m} of it was there at rest, so ${num(f - 1)} × ${m} = ${num((f - 1) * m, 4)} MeV come from the motion.` },
          wrong: [
            { value: f * m, why: `That is all its energy. The ${m} MeV that it has at rest are in it.`, mistake: "rest-energy", work: [`${f} × ${m} = ${num(f * m, 4)} MeV`] },
            { value: m, why: "That is what it has at rest, without any motion.", mistake: "rest-energy", work: [`m c² = ${m} MeV`] },
            { value: (m * (1 - 1 / (f * f))) / 2, why: "That is Newton's ½ m v². It holds only for slow things.", mistake: "speed-tells-all", work: [`v² = 1 − 1/${f}² = ${num(1 - 1 / (f * f), 4)}`, `½ × ${m} × ${num(1 - 1 / (f * f), 4)} = ${num((m * (1 - 1 / (f * f))) / 2)} MeV`] },
          ],
          typed: { unit: "MeV", hint: "First all the energy. Then take off what it has at rest." },
          solution: [`All the energy is the factor times m c²: ${f} × ${m} = ${num(f * m, 5)} MeV.`, `At rest it already has ${m} MeV. The energy of motion is the rest: ${num(f * m, 5)} − ${m} = ${num((f - 1) * m, 4)} MeV.`],
          sense: `So the pushing had to pay ${num(f - 1)} m c². ${f >= 2 ? "The motion now holds at least as much as the mass itself." : "That is still less than the mass itself holds."}`,
          proof: () => m * pushing(0, Math.sqrt(f * f - 1)),
        };
      }
      if (level === 2) {
        const [name, m, volts] = r.pick([["electron", 0.511, [0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8, 1]], ["proton", 938, [150, 200, 250, 400, 500, 600, 800, 1000, 1500, 2000]], ["muon", 105.7, [15, 20, 30, 40, 50, 60, 80, 100, 150, 200]]] as const), K = r.pick(volts), f = 1 + K / m, v = Math.sqrt(1 - 1 / (f * f));
        if (r.chance(0.6)) {
          const newton = Math.sqrt((2 * K) / m);
          return {
            question: `${capital(an(name))}, with m c² = ${m} MeV, is sped up from rest until it has ${num(K)} MeV of energy of motion. How fast is it then, as a share of light speed?`,
            right: { value: v, why: `In all it has ${num(m + K, 4)} MeV, which is ${num(f, 4)} times m c². So √(1 − v²) = 1/${num(f, 4)}, and v = ${num(v)}.` },
            wrong: [
              { value: newton, why: newton > 1 ? "That is Newton's ½ m v², and it leads past the speed of light." : "That is Newton's ½ m v². At such a speed it gives too much.", mistake: "speed-tells-all", work: [`v² = 2 × ${num(K)} / ${m} = ${num((2 * K) / m)}`, `v = ${num(newton)}`] },
              ...(K > 1.02 * m ? [{ value: Math.sqrt(1 - (m / K) ** 2), why: `You took the ${num(K)} MeV for all its energy. The ${m} MeV that it has at rest come on top.`, mistake: "rest-energy", work: [`${num(K)} / ${m} = ${num(K / m, 4)}`, `√(1 − 1/${num(K / m, 4)}²) = ${num(Math.sqrt(1 - (m / K) ** 2))}`] }] : []),
              { value: v * v, why: "That is v². The root is still missing.", mistake: "power-left-out", work: [`1 − 1/${num(f, 4)}² = ${num(v * v)}`] },
              { value: 1 / f, why: `That is the root √(1 − v²), not yet the speed.`, mistake: "stopped-early", work: [`${m} / ${num(m + K, 4)} = ${num(1 / f)}`] },
            ],
            typed: { unit: "of light speed", hint: "How much energy does it have in all? How many times its m c² is that? This number is 1/√(1 − v²)." },
            solution: [`All its energy: ${m} + ${num(K)} = ${num(m + K, 5)} MeV.`, `In units of m c² that is ${num(m + K, 5)} / ${m} = ${num(f, 4)}. So 1/√(1 − v²) = ${num(f, 4)}.`, `Turn it over and square: 1 − v² = 1/${num(f, 4)}² = ${num(1 / (f * f), 4)}.`, `v² = ${num(v * v, 4)}, and v = ${num(v)} of light speed.`],
            sense: K < m / 3 ? `The energy of motion is well below m c², so Newton's ${num(newton)} is not far off.` : `Newton would say ${num(newton)}. The more energy, the farther he is off.`,
            proof: () => { const p = solve((q) => m * pushing(0, q, 800) - K, 0, 50); return p / Math.hypot(1, p); },
          };
        }
        const u = r.pick([0.5, 0.6, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 0.98]), [what, M] = r.pick(SMALL), g = 1 / S(u), value = (g - 1) * M;
        return {
          question: `How much energy does it take to bring ${an(what)}, with m c² = ${M} MeV, from rest to ${u} of light speed? Answer in MeV.`,
          right: { value, why: `At ${u} the factor is ${num(g, 4)}. So it has ${num(g, 4)} × ${M} MeV in all, and ${num(g - 1, 4)} × ${M} = ${num(value)} MeV of that had to be brought in.` },
          wrong: [
            { value: g * M, why: `That is all it has in the end. The ${M} MeV of its rest energy were there from the beginning, and nobody has to pay for them.`, mistake: "rest-energy", work: [`${num(g, 4)} × ${M} = ${num(g * M)} MeV`] },
            { value: (M * u * u) / 2, why: "That is Newton's ½ m v². It gives too little for fast things.", mistake: "speed-tells-all", work: [`½ × ${M} × ${u}² = ${num((M * u * u) / 2)} MeV`] },
            { value: (g * g - 1) * M, why: "You divided by 1 − v² and left out the root.", mistake: "power-left-out", work: [`1 / ${num(1 - u * u, 4)} = ${num(g * g, 4)}`, `${num(g * g - 1, 4)} × ${M} = ${num((g * g - 1) * M)} MeV`] },
            { value: g - 1, why: "That is the answer in units of m c². MeV were asked for.", mistake: "stopped-early", work: [`${num(g, 4)} − 1 = ${num(g - 1)}`] },
          ],
          typed: { unit: "MeV", hint: "All the energy at the end, less what it had at the start. At the start it already had m c²." },
          solution: [rootLine(u), `The factor is 1/${num(S(u), 4)} = ${num(g, 4)}, so at the end it has ${num(g, 4)} × ${M} = ${num(g * M, 4)} MeV in all.`, `At the start it had ${M} MeV.`, `The difference had to be brought in: ${num(g - 1, 4)} × ${M} = ${num(value)} MeV.`],
          sense: `For the last stretch, up to light speed itself, no amount of energy would be enough.`,
          proof: () => M * pushing(0, u * g),
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const a = r.pick([5, 8, 10, 15, 20]), m = r.pick([200, 500, 1000, 2000, 5000]), T = r.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), F = m * a, year = 3.15e7, q = (F * T * year) / (m * C), v = q / Math.hypot(1, q);
        if (q < 0.4 || q > 2.6) return null;
        return {
          question: `${capital(an(m))} kg probe is pushed from rest with a steady ${num(F)} N for ${T === 0.5 ? "half a year" : T === 1 ? "a year" : `${num(T)} years`} by our clocks. How fast is it then, as a share of light speed? A year has 3.15 × 10⁷ s, and c = 3 × 10⁸ m/s.`,
          right: { value: v, why: `The momentum is ${num(q)} m c. So v/√(1 − v²) = ${num(q)}, and v = ${num(q)}/√(1 + ${num(q)}²) = ${num(v)}.` },
          wrong: [
            { value: q, why: `That is what Newton's m v would give${q > 1 ? ", and it is faster than light" : ""}. The momentum is right, but part of it goes into the factor and not into speed.`, mistake: "speed-tells-all", work: [`${num(F)} × ${num(T * year)} / (${num(m)} × 3 × 10⁸) = ${num(q)}`] },
            { value: 1 / Math.hypot(1, q), why: "That is the root √(1 − v²), not the speed.", mistake: "stopped-early", work: [`1/√(1 + ${num(q)}²) = ${num(1 / Math.hypot(1, q))}`] },
            { value: q / (1 + q), why: "You divided by 1 plus the momentum. It is the squares that add up, with a root around them.", mistake: "squares-not-sums", work: [`${num(q)} / (1 + ${num(q)}) = ${num(q / (1 + q))}`] },
            { value: (q * q) / (1 + q * q), why: "That is v². The root is missing.", mistake: "power-left-out", work: [`${num(q * q)} / ${num(1 + q * q)} = ${num((q * q) / (1 + q * q))}`] },
          ],
          typed: { unit: "of light speed", hint: "A steady force makes the momentum grow steadily: p = F × time. Compare it with m c. Then solve p = m v/√(1 − v²) for v." },
          solution: [
            `The force brings momentum steadily: p = ${num(F)} × ${num(T * year)} = ${num(F * T * year)} kg·m/s.`,
            `Compare with m c = ${num(m)} × 3 × 10⁸ = ${num(m * C)}. So p = ${num(q, 4)} m c, or v/√(1 − v²) = ${num(q, 4)} with v as a share of light speed.`,
            `Square it: v² = ${num(q * q, 4)} (1 − v²), so v² (1 + ${num(q * q, 4)}) = ${num(q * q, 4)}.`,
            `v² = ${num(q * q, 4)} / ${num(1 + q * q, 4)} = ${num(v * v, 4)}, and v = ${num(v)} of light speed.`,
          ],
          sense: `Newton would say ${num(q)}. Push twice as long, and the momentum doubles, but the speed only gets to ${num((2 * q) / Math.hypot(1, 2 * q))}.`,
          // The push gives less and less speed: each little bit counts only by the root cubed.
          proof: () => { let now = 0; const n = 4000, d = q / n; for (let i = 0; i < n; i++) { const half = now + (d / 2) * S(now) ** 3; now += d * S(half) ** 3; } return now; },
        };
      }
      if (kind === 1) {
        const gap = r.pick([3, 6, 12, 15, 30, 60]), n = r.pick([2, 3, 4, 5, 10]), v = 1 - (gap * 1000) / C, g = 1 / S(v), value = gap / (n * n), who = r.pick(["An electron", "A proton", "A muon"]);
        return {
          question: `${who} is slower than light by only ${gap} km/s. Now a machine makes all its energy ${n === 2 ? "twice" : `${n} times`} as large as it was. By how many km/s is it slower than light then?`,
          right: { value, why: `Near light speed the gap goes with 1/energy². ${n} × ${n} = ${n * n}, so ${gap} / ${n * n} = ${num(value)} km/s.` },
          wrong: [
            { value: gap / n, why: "You let the gap shrink in step with the energy. It shrinks with the square.", mistake: "power-left-out", work: [`${gap} / ${n} = ${num(gap / n)} km/s`] },
            { value: gap * n, why: "More energy brings it closer to light speed, so the gap must get smaller.", mistake: "upside-down", work: [`${gap} × ${n} = ${num(gap * n)} km/s`] },
            { value: gap, why: "The speed does change, though only by a little. And energy and momentum change by a lot.", mistake: "speed-tells-all", work: ["It cannot get any faster, so nothing changes"] },
          ],
          typed: { unit: "km/s", hint: "All the energy goes with 1/√(1 − v²). Close to light speed, 1 − v² is about twice the gap." },
          solution: [`Let d be the gap as a share of light speed, so v = 1 − d. Then 1 − v² = 2 d − d², and since d is tiny, that is 2 d.`, `All the energy is m c²/√(2 d). To make it ${n} times as large, the root must become ${n} times smaller.`, `So d must become ${n} × ${n} = ${n * n} times smaller.`, `${gap} / ${n * n} = ${num(value)} km/s.`],
          sense: `The speed goes up by only ${num(gap - value)} km/s out of 300,000. The energy went up ${n === 2 ? "to double" : `to ${n} times`} what it was.`,
          proof: () => { const e = n * g, p = Math.sqrt(e * e - 1); return ((1 / (e * (e + p))) * C) / 1000; },
        };
      }
      if (kind === 2) {
        const [name, m, energies] = r.pick([["proton", 0.938, [50, 100, 200, 450, 1000, 3500, 6500, 6800, 7000]], ["electron", 0.000511, [0.1, 0.2, 0.5, 1, 2, 3, 5, 6, 8]]] as const), E = r.pick(energies), g = E / m, value = C / (2 * g * g), small = value < 0.9, f = small ? 100 : 1, unit = small ? "cm/s" : "m/s";
        const plain = (x: number) => num(x * f);
        return {
          question: `In a large ring each ${name} is brought to ${num(E)} GeV in all. Its m c² is ${m === 0.938 ? "0.938" : "0.000511"} GeV. By how much is it slower than light, in ${unit}? Take c = 3 × 10⁸ m/s.`,
          right: { value: value * f, why: `The factor is ${num(E)} / ${m} = ${num(g)}. The gap is c/(2 × ${num(g)}²) = ${plain(value)} ${unit}.` },
          wrong: [
            { value: (C / (g * g)) * f, why: "That is c (1 − v²). For the gap of the speed itself take half of it, because v² falls behind twice as fast as v.", mistake: "power-left-out", work: [`c / ${num(g)}² = ${plain(C / (g * g))} ${unit}`] },
            { value: (C / (2 * g)) * f, why: "The factor has to be squared. 1 − v² is 1/factor².", mistake: "power-left-out", work: [`c / (2 × ${num(g)}) = ${plain(C / (2 * g))} ${unit}`] },
            { value: value * f * (small ? 0.01 : 100), why: small ? "That is in meters a second. It was asked in centimeters." : "That is in centimeters a second. It was asked in meters.", mistake: "lost-units", work: [`${num(value * (small ? 1 : 100))} ${small ? "m/s" : "cm/s"}`] },
          ],
          typed: { unit, hint: "The factor is all the energy divided by m c². Then 1 − v² = 1/factor², and v itself falls behind by half of that." },
          solution: [`The factor 1/√(1 − v²) is all the energy in units of m c²: ${num(E)} / ${m} = ${num(g, 4)}.`, `Turn it over and square: 1 − v² = 1/${num(g, 4)}² = ${num(1 / (g * g))}.`, `Close to 1, a square falls behind twice as fast as the number itself: 0.999² is 0.998. So 1 − v is half of that, ${num(1 / (2 * g * g))}.`, `Times c: ${num(1 / (2 * g * g))} × 3 × 10⁸ = ${num(value)} m/s${small ? `, or ${plain(value)} cm/s` : ""}.`],
          sense: `Out of 300,000 km/s that is next to nothing. More energy can only eat into this rest.`,
          proof: () => { const p = Math.sqrt(g * g - 1); return (C / (g * (g + p))) * f; },
        };
      }
      const [lo, mid, hi] = r.pick([[0, 0.6, 0.8], [0, 0.5, 0.8], [0, 0.6, 0.96], [0, 0.8, 0.96], [0, 0.5, 0.9], [0, 0.4, 0.8], [0, 0.6, 0.9], [0.6, 0.8, 0.96], [0, 0.8, 0.98], [0.5, 0.7, 0.9], [0.8, 0.9, 0.99], [0.6, 0.9, 0.99]] as const), G = (v: number) => 1 / S(v), first = G(mid) - G(lo), second = G(hi) - G(mid), value = second / first, thing = r.pick(["probe", "proton", "electron", "bunch of protons"]);
      return {
        question: `A machine brings ${an(thing)} from ${lo === 0 ? "rest" : lo} to ${mid} of light speed, and then from ${mid} to ${hi}. How many times as much energy does the second part take as the first?`,
        right: { value, why: `The factor goes ${num(G(lo), 4)}, ${num(G(mid), 4)}, ${num(G(hi), 4)}. The steps are ${num(first, 4)} and ${num(second, 4)}, and ${num(second, 4)} / ${num(first, 4)} = ${num(value)}.` },
        wrong: [
          { value: (hi * hi - mid * mid) / (mid * mid - lo * lo), why: "You compared the squares of the speeds, as in ½ m v². Near light speed that falls far short.", mistake: "speed-tells-all", work: [`${num(hi * hi - mid * mid, 4)} / ${num(mid * mid - lo * lo, 4)} = ${num((hi * hi - mid * mid) / (mid * mid - lo * lo))}`] },
          { value: (hi - mid) / (mid - lo), why: "You compared the gains in speed. The same gain costs more and more, the closer to light speed.", mistake: "speed-tells-all", work: [`${num(hi - mid)} / ${num(mid - lo)} = ${num((hi - mid) / (mid - lo))}`] },
          { value: G(hi) / G(mid), why: "You compared all the energy at the end of the two parts. What each part costs is the difference.", mistake: "rest-energy", work: [`${num(G(hi), 4)} / ${num(G(mid), 4)} = ${num(G(hi) / G(mid))}`] },
          { value: first / second, why: "That is the first part compared with the second. It was asked the other way around.", mistake: "upside-down", work: [`${num(first, 4)} / ${num(second, 4)} = ${num(first / second)}`] },
        ],
        typed: { unit: "times", hint: "Work out all the energy in units of m c² at each of the three speeds. What does each part add?" },
        solution: [
          `All the energy is m c² times 1/√(1 − v²). At ${lo === 0 ? "rest" : lo} the factor is ${num(G(lo), 4)}.`,
          `At ${mid}: 1/√${num(1 - mid * mid, 4)} = ${num(G(mid), 4)}. The first part adds ${num(first, 4)} m c².`,
          `At ${hi}: 1/√${num(1 - hi * hi, 4)} = ${num(G(hi), 4)}. The second part adds ${num(second, 4)} m c².`,
          `${num(second, 4)} / ${num(first, 4)} = ${num(value)} times as much.`,
        ],
        sense: `The speed grows by ${num(hi - mid)} in the second part and by ${num(mid - lo)} in the first. Close to light speed, speed is dear.`,
        proof: () => pushing(mid * G(mid), hi * G(hi)) / pushing(lo * G(lo), mid * G(mid)),
      };
    },
  },
  {
    id: "heat-has-mass", name: "Energy inside has mass",
    spot: "Something gets hotter, is wound up, charged, or crashes and sticks. How much mass does it have then?",
    teach: [
      "Take a closed box that is hard to push. Why is it hard? Because of everything that is in it. Put in a stone, and it gets harder. Now leave the stones out and let something race about inside, back and forth. It has energy, and this too makes the box harder to push. From outside you cannot tell the two apart. Both are called mass.",
      "The exchange rate is c². One kilogram stands for 9 × 10¹⁶ joules. So a joule adds next to nothing, and nobody noticed for thousands of years. The charged battery of an electric car has a few millionths of a gram more than an empty one.",
      "So when two things stick together, do not add their masses. Add their energies, all of them, the m c² at rest and the motion. If the lump stands still, that sum divided by c² is its mass.",
      "If the lump is still moving, a part of the energy is its own flight. Then take out the momentum first, with squares: M² = E² − p², in units where c is 1.",
    ],
    see: {
      demo: { module: "collision", params: { mass1: 2, mass2: 2, velocity1: 3, velocity2: -3, bounciness: 0 }, sliders: ["velocity1", "velocity2", "mass1", "mass2"] },
      guess: "Two carts of 2 kg roll at each other at 3 m/s and stick. How much movement energy is there before the crash, and how much after it? And where has it gone?",
      saw: "Before it is 18 J, and after it 0 J. The carts have become warmer by just these 18 J. So the pair has more mass than 4 kg: by 18 / (9 × 10¹⁶) = 2 × 10⁻¹⁶ kg. That is about as much as one very small bacterium.",
    },
    plan: [
      "Write down the total energy before: for each piece its m c² times its factor 1/√(1 − v²).",
      "Write down the total momentum before, with signs. Is it zero?",
      "If it is zero, the lump stands still, and M is the total energy divided by c².",
      "If not, the lump flies on. Then M = √(E² − p²), with everything in kilograms.",
      "What M has more than the pieces had at rest is the mass of the heat.",
    ],
    say: {
      ask: "Does a hot potato really have more mass than the same potato cold?",
      points: ["Yes, by the heat divided by c²", "Mass is all the energy a thing has while it sits still", "c² is so large that no scale can show it", "In nuclei and in the Sun the same effect is large enough to be weighed"],
      model: "Yes. Mass is all the energy that a thing has when it sits still, and the heat is a part of that. So the hot potato is a little harder to push, and it is pulled a little harder by the Earth. But you have to divide the heat by c², which is 9 with sixteen zeros. What comes out is about two millionths of a millionth of the potato, and no scale can show that. In atomic nuclei the energies are so large that one can weigh the difference.",
    },
    step: "What was added?",
    before: { lesson: "conservation-of-energy", what: "energy changes its form, and the total stays the same" },
    make: (r, level): Made | null => {
      if (level === 1) {
        if (r.chance(0.3)) {
          const n = r.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50]), what = r.pick(["the water of a swimming pool", "a large tank of water", "ten tonnes of iron", "the batteries of an electric ferry", "the storage batteries of a wind farm"]);
          return {
            question: `How much energy must go into ${what} so that ${/batteries/.test(what) ? "their" : "its"} mass grows by ${n} millionths of a gram? Give it in units of 10⁷ J. One millionth of a gram is 10⁻⁹ kg.`,
            right: { value: 9 * n, why: `${n} × 10⁻⁹ kg × 9 × 10¹⁶ = ${num(9 * n)} × 10⁷ J.` },
            wrong: [
              { value: n * 0.3 / 1e7, why: "You used c and not c². The square makes it 300 million times larger.", mistake: "power-left-out", work: [`${n} × 10⁻⁹ × 3 × 10⁸ = ${num(0.3 * n)} J`] },
              { value: 9 * n * 1000, why: "The millionths of a gram went in as if they were millionths of a kilogram.", mistake: "lost-units", work: [`${n} × 10⁻⁶ × 9 × 10¹⁶ = ${num(9 * n)} × 10¹⁰ J`] },
              { value: 4.5 * n, why: "The ½ belongs to ½ m v². In E = m c² there is none.", mistake: "speed-tells-all", work: [`½ × ${n} × 10⁻⁹ × 9 × 10¹⁶ = ${num(4.5 * n)} × 10⁷ J`] },
            ],
            typed: { unit: "× 10⁷ J", hint: "Energy = extra mass × c², with c² = 9 × 10¹⁶." },
            solution: [`The extra mass is ${n} × 10⁻⁹ kg.`, `Each kilogram stands for c² = 9 × 10¹⁶ joules. So the energy is ${n} × 10⁻⁹ × 9 × 10¹⁶ = ${num(9 * n)} × 10⁷ J.`],
            sense: `That is about what ${num((90 * n) / 32, 2)} liters of gasoline give. A lot of energy for a mass that nobody can feel.`,
            proof: () => solve((e) => (e * 1e7) / 8.988e16 - n * 1e-9, 0, 1e4),
          };
        }
        const k = r.pick([1, 1.2, 1.5, 2, 2.5, 3]), back = r.chance(0.35);
        const [gain, loss, base, unit, kg] = r.pick([
          ["The battery of an electric car is charged with", "The battery of an electric car gives off", 1.44e8, "millionths of a gram", 1e-9],
          ["A tank of water is heated and takes in", "A tank of hot water cools and gives off", 3.6e7, "millionths of a gram", 1e-9],
          ["The water of a swimming pool is warmed up and takes in", "The water of a swimming pool cools and gives off", 9e8, "millionths of a gram", 1e-9],
          ["A block of steel is heated until it glows and takes in", "A glowing block of steel cools and gives off", 2.7e8, "millionths of a gram", 1e-9],
          ["A kettle of water is heated and takes in", "A kettle of boiling water cools and gives off", 3.6e5, "billionths of a gram", 1e-12],
          ["The battery of a laptop is charged with", "The battery of a laptop gives off", 1.8e5, "billionths of a gram", 1e-12],
          ["The water of a lake is warmed by the summer and takes in", "The water of a lake cools in the fall and gives off", 1.8e14, "grams", 1e-3],
        ] as const), E = base * k, value = E / C2 / kg;
        return {
          question: `${back ? loss : gain} ${num(E)} J. By how much does its mass ${back ? "shrink" : "grow"}, in ${unit}? ${unit === "grams" ? "" : `One of them is ${num(kg)} kg.`}`.trim(),
          right: { value, why: `Mass is energy divided by c²: ${num(E)} / (9 × 10¹⁶) = ${num(E / C2)} kg.` },
          wrong: [
            { value: 0, why: "It is true that nothing has come or gone that you could touch. But the energy inside counts as mass, and it has changed.", mistake: "mass-is-stuff", work: ["The same atoms, so the same mass"] },
            { value: E / C / kg, why: "You divided by c. It must be divided by c², or everybody would notice it.", mistake: "power-left-out", work: [`${num(E)} / (3 × 10⁸) = ${num(E / C)} kg`] },
            { value: value * 1000, why: "That is a thousand times too much. A gram is a thousandth of a kilogram, so watch the zeros.", mistake: "lost-units", work: [`${num(E / C2)} kg read as ${num(value * 1000)} ${unit}`] },
          ],
          typed: { unit, hint: "The mass that goes with an energy is E/c², with c² = 9 × 10¹⁶. That gives kilograms." },
          solution: [`Every energy inside a thing counts as mass: E/c².`, `${num(E)} / (9 × 10¹⁶) = ${num(E / C2)} kg.`, `${unit === "grams" ? "A gram" : `One of the ${unit}`} is ${num(kg)} kg, so that is ${num(value)} ${unit}.`],
          sense: unit === "grams" ? "A whole lake, and only this much. That is how large c² is." : "No scale in the world shows such a difference on something so heavy. That is why nobody noticed before Einstein.",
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
            question: `Two lumps of ${num(m)} kg each fly at each other from opposite sides, equally fast. Each of them has ${num(j)} × 10¹⁶ J of energy of motion. They stick, and nothing escapes. What is the mass of the lump, in kg?`,
            right: { value: M, why: `Each energy of motion counts as ${num(j)} × 10¹⁶ / (9 × 10¹⁶) = ${num(e)} kg. Two of them come on top of ${num(2 * m)} kg.` },
            wrong: [
              { value: 2 * m, why: "That is the clay alone. The motion has become heat, and heat has mass.", mistake: "mass-is-stuff", work: [`${num(m)} + ${num(m)} = ${num(2 * m)} kg`] },
              { value: 2 * m + e, why: "You counted the motion of one lump. Both came flying.", mistake: "one-part-only", work: [`${num(2 * m)} + ${num(e)} = ${num(2 * m + e)} kg`] },
              { value: 2 * e, why: "That is what the heat adds. The clay itself is still missing.", mistake: "stopped-early", work: [`2 × ${num(e)} = ${num(2 * e)} kg`] },
            ],
            typed: { unit: "kg", hint: "How many kilograms does the energy of one lump stand for? Then put everything together." },
            solution: [`They come from opposite sides, equally fast, so the big lump stands still. All the motion has become heat.`, `One lump brings ${num(j)} × 10¹⁶ J, and that stands for ${num(j)} / 9 = ${num(e)} kg.`, `The clay has 2 × ${num(m)} = ${num(2 * m)} kg, and the heat 2 × ${num(e)} = ${num(2 * e)} kg.`, `Together ${num(M)} kg.`],
            sense: `The heat would be ${num(2 * j)} × 10¹⁶ J. A large power plant needs ${num((2 * j * 1e16) / 3.15e16, 2)} years to make that much.`,
            proof: () => { const f = 1 + e / m, u = Math.sqrt(1 - 1 / (f * f)); return 2 * Math.hypot(1, u * f) * m; },
          };
        }
        const n = kind === 1 ? 4 : 2, clay = n * m, M = clay * g, heat = M - clay, askHeat = kind === 2;
        const scene = n === 4 ? `Four lumps of ${num(m)} kg each fly toward one point, from the north, the south, the east and the west, each` : r.pick([`Two lumps of ${num(m)} kg each meet head-on, each`, `Two equal balls of putty, ${num(m)} kg each, crash into each other head-on, each`]);
        return {
          question: `${scene} at ${v} of light speed. They stick together, and not even heat escapes. ${askHeat ? "How many kilograms of the big lump are heat?" : "What is the mass of the big lump, in kg?"}`,
          right: { value: askHeat ? heat : M, why: askHeat ? `The big lump has ${num(clay)} / ${num(S(v), 4)} = ${num(M)} kg. The clay alone has ${num(clay)} kg, so the heat makes up ${num(heat)} kg.` : `Each lump counts for ${num(m)} / ${num(S(v), 4)} = ${num(m * g)} kg, and there are ${n}.` },
          wrong: askHeat ? [
            { value: M, why: "That is the whole lump, clay and heat together.", mistake: "stopped-early", work: [`${num(clay)} / ${num(S(v), 4)} = ${num(M)} kg`] },
            { value: heat / 2, why: "That is the heat from one lump. The other one brings just as much.", mistake: "one-part-only", work: [`${num(m * g, 5)} − ${num(m)} = ${num(heat / 2)} kg`] },
            { value: m * v * v, why: "You took Newton's ½ m v² for each lump. At this speed there is much more energy in the motion.", mistake: "speed-tells-all", work: [`2 × ½ × ${num(m)} × ${v}² = ${num(m * v * v)} kg`] },
            { value: clay * (g * g - 1), why: "You divided by 1 − v² and left out the root.", mistake: "power-left-out", work: [`${num(clay)} / ${num(1 - v * v, 4)} = ${num(clay * g * g, 5)}`, `${num(clay * g * g, 5)} − ${num(clay)} = ${num(clay * (g * g - 1))} kg`] },
          ] : [
            { value: clay, why: "You counted the clay. But the motion has become heat, and heat has mass.", mistake: "mass-is-stuff", work: [`${n} × ${num(m)} = ${num(clay)} kg`] },
            { value: heat, why: `That is what the heat adds. The clay itself, ${num(clay)} kg, is still there.`, mistake: "stopped-early", work: [`${num(M, 5)} − ${num(clay)} = ${num(heat)} kg`] },
            { value: clay * S(v), why: "You multiplied by the root. The energy of the motion comes on top, so the lump must have more than the pieces.", mistake: "upside-down", work: [`${num(clay)} × ${num(S(v), 4)} = ${num(clay * S(v))} kg`] },
            { value: clay * g * g, why: "You divided by 1 − v² and left out the root.", mistake: "power-left-out", work: [`${num(clay)} / ${num(1 - v * v, 4)} = ${num(clay * g * g)} kg`] },
          ],
          typed: { unit: "kg", hint: `Each lump counts for m/√(1 − v²)${askHeat ? ". What was clay from the beginning is no heat" : ""}.` },
          solution: [
            `The momenta cancel, so the big lump stands still. Then its mass is all the energy, divided by c².`,
            rootLine(v),
            `Each lump brings ${num(m)} / ${num(S(v), 4)} = ${num(m * g, 4)} kg, motion included. ${n === 2 ? "Both" : "All four"} together: ${num(M, 4)} kg.`,
            ...(askHeat ? [`The clay alone has ${num(clay)} kg. So ${num(M, 5)} − ${num(clay)} = ${num(heat)} kg are heat.`] : []),
          ],
          sense: askHeat ? "Once the lump has cooled down completely, just this much mass has gone away with the heat." : `It has ${num(heat)} kg more than the clay. When all the heat has leaked out, only the clay is left, ${num(clay)} kg.`,
          // Drift past slowly and compare the sideways momentum before and after.
          proof: () => { const s = 1e-4, e = ours(s, 0, v, 1), across = e.y / e.t, whole = Math.hypot(s, across); return (n * m * s) / S(whole) / s - (askHeat ? clay : 0); },
        };
      }
      const kind = r.int(0, 2);
      if (kind === 0) {
        const v = r.pick([0.5, 0.6, 0.8, 0.9, 0.96]), g = 1 / S(v), m1 = r.pick([1, 2, 3, 4, 5]), m2 = r.pick([1, 2, 3, 4, 6]), E = g * m1 + m2, p = g * m1 * v, M = Math.sqrt(E * E - p * p);
        return {
          question: `A lump of ${m1} kg flies at ${v} of light speed into a lump of ${m2} kg that is at rest. They stick, and no heat escapes. What is the mass of the big lump, in kg? Mind that it flies on.`,
          right: { value: M, why: `In units of kg the energy is ${num(E, 4)} and the momentum ${num(p, 4)}. So M = √(${num(E, 4)}² − ${num(p, 4)}²) = ${num(M)} kg.` },
          wrong: [
            { value: E, why: "That is all the energy, divided by c². But the lump flies on, and a part of the energy is its flight. Take out the momentum.", mistake: "one-part-only", work: [`${num(g * m1, 4)} + ${m2} = ${num(E)} kg`] },
            { value: m1 + m2, why: "You counted the clay alone. A part of the motion has become heat, and heat has mass.", mistake: "mass-is-stuff", work: [`${m1} + ${m2} = ${m1 + m2} kg`] },
            { value: E - p, why: "You took the momentum off plainly. Energy and momentum go together with their squares.", mistake: "squares-not-sums", work: [`${num(E, 4)} − ${num(p, 4)} = ${num(E - p)} kg`] },
            { value: E * E - p * p, why: "That is M². The root is still missing.", mistake: "power-left-out", work: [`${num(E, 4)}² − ${num(p, 4)}² = ${num(E * E - p * p)}`] },
          ],
          typed: { unit: "kg", hint: "Find the total energy and the total momentum first, with c = 1. Then E² = p² + M² for the big lump." },
          solution: [
            `Set c = 1 and count everything in kilograms. The factor of the fast lump is 1/${num(S(v), 4)} = ${num(g, 4)}.`,
            `Energy: ${num(g, 4)} × ${m1} + ${m2} = ${num(E, 4)}. The lump at rest brings its ${m2} as well.`,
            `Momentum: ${num(g, 4)} × ${m1} × ${v} = ${num(p, 4)}. Both stay the same in the crash.`,
            `For the big lump E² = p² + M². So M² = ${num(E * E, 4)} − ${num(p * p, 4)} = ${num(M * M, 4)}.`,
            `M = ${num(M)} kg.`,
          ],
          sense: `More than the ${m1 + m2} kg of clay, because of the heat, and less than ${num(E)}, because the lump flies on.`,
          // Ride along with the big lump: there the momenta cancel, and all the energy is its mass.
          proof: () => { const at = (V: number) => { const a = add(v, -V); return { p: (m1 * a) / S(a) - (m2 * V) / S(V), e: m1 / S(a) + m2 / S(V) }; }; return at(solve((V) => at(V).p, 0, v)).e; },
        };
      }
      if (kind === 1) {
        const m = r.pick([1, 1.5, 2, 3, 4, 5]), f = r.pick([1.1, 1.2, 1.25, 1.4, 1.5, 1.6, 1.8, 2, 2.5]), M = 2 * m * f, v = Math.sqrt(1 - 1 / (f * f));
        return {
          question: `Two lumps of ${num(m)} kg each flew at each other, equally fast, and stuck. The big lump stands still and has ${num(M)} kg, with all its heat inside. How fast did each one come, as a share of light speed?`,
          right: { value: v, why: `Each lump counted for ${num(M / 2)} kg instead of ${num(m)}, so its factor was ${num(f)}. And v = √(1 − 1/${num(f)}²) = ${num(v)}.` },
          wrong: [
            { value: Math.sqrt(2 * (f - 1)), why: "You used ½ m v² for the energy of motion. That is the rule for slow things.", mistake: "speed-tells-all", work: [`½ v² = ${num(f - 1)}`, `v = ${num(Math.sqrt(2 * (f - 1)))}`] },
            { value: 1 / f, why: "That is the root √(1 − v²). From it you still have to find v.", mistake: "stopped-early", work: [`${num(2 * m)} / ${num(M)} = ${num(1 / f)}`] },
            { value: v * v, why: "That is v². The root is missing.", mistake: "power-left-out", work: [`1 − ${num(1 / f, 4)}² = ${num(v * v)}`] },
          ],
          typed: { unit: "of light speed", hint: "How many kilograms did each lump count for? Compare that with its mass at rest. This is its factor 1/√(1 − v²)." },
          solution: [`The big lump stands still, so ${num(M)} kg is all the energy, and each lump brought half of it: ${num(M / 2)} kg.`, `At rest each has ${num(m)} kg. So its factor was ${num(M / 2)} / ${num(m)} = ${num(f)}.`, `1/√(1 − v²) = ${num(f)}, so 1 − v² = 1/${num(f)}² = ${num(1 / (f * f), 4)}.`, `v² = ${num(v * v, 4)}, and v = ${num(v)} of light speed.`],
          sense: `${num(M - 2 * m)} kg of the ${num(M)} kg are heat. At usual speeds of a few hundred meters a second, no scale would find a difference.`,
          proof: () => { const p = solve((q) => m * (1 + pushing(0, q, 600)) - M / 2, 0, 20); return p / Math.hypot(1, p); },
        };
      }
      const [v1, say1, m1, v2, say2, m2] = r.pick([[0.6, "0.6", 16, 0.8, "0.8", 9], [5 / 13, "5/13", 9, 0.6, "0.6", 5], [5 / 13, "5/13", 16, 0.8, "0.8", 5], [0.6, "0.6", 16, 12 / 13, "12/13", 5], [0.8, "0.8", 9, 12 / 13, "12/13", 5], [0.6, "0.6", 32, 0.96, "0.96", 7], [0.8, "0.8", 18, 0.96, "0.96", 7]] as const), k = r.pick([0.1, 0.2, 0.25, 0.5, 1]), turn = r.chance(0.5);
      const [va, sa, a, vb, sb, b] = turn ? [v2, say2, m2 * k, v1, say1, m1 * k] : [v1, say1, m1 * k, v2, say2, m2 * k], E = a / S(va) + b / S(vb), q = (a * va) / S(va) / b;
      if (r.chance(0.5)) return {
        question: `A lump of ${num(a)} kg at ${sa} of light speed and a lump of ${num(b)} kg at ${sb} of light speed meet head-on and stick. The big lump stands still, and no heat escapes. How many kilograms of it are heat?`,
        right: { value: E - a - b, why: `The two bring ${num(a / S(va), 4)} and ${num(b / S(vb), 4)} kg, together ${num(E, 4)}. The clay has ${num(a + b)}, so ${num(E - a - b)} kg are heat.` },
        wrong: [
          { value: E, why: "That is the whole lump, clay and heat together.", mistake: "stopped-early", work: [`${num(a / S(va), 4)} + ${num(b / S(vb), 4)} = ${num(E)} kg`] },
          { value: (a * va * va + b * vb * vb) / 2, why: "You used Newton's ½ m v² for the energy of motion.", mistake: "speed-tells-all", work: [`½ × ${num(a)} × ${num(va * va)} + ½ × ${num(b)} × ${num(vb * vb)} = ${num((a * va * va + b * vb * vb) / 2)} kg`] },
          { value: a / S(va) - a, why: `That is the heat from the first lump. The second one brings some as well.`, mistake: "one-part-only", work: [`${num(a / S(va), 5)} − ${num(a)} = ${num(a / S(va) - a)} kg`] },
        ],
        typed: { unit: "kg", hint: "Each lump counts for m/√(1 − v²). Add the two, and take away the clay." },
        solution: [`The big lump stands still, so its mass is all the energy divided by c².`, `First lump: the root is ${num(S(va), 4)}, so it brings ${num(a)} / ${num(S(va), 4)} = ${num(a / S(va), 4)} kg.`, `Second lump: the root is ${num(S(vb), 4)}, so it brings ${num(b)} / ${num(S(vb), 4)} = ${num(b / S(vb), 4)} kg.`, `Together ${num(E, 4)} kg. The clay has ${num(a)} + ${num(b)} = ${num(a + b)} kg.`, `${num(E, 5)} − ${num(a + b, 5)} = ${num(E - a - b)} kg are heat.`],
        sense: "The lighter one had to come faster, or the big lump would not stand still.",
        proof: () => a * pushing(0, va / S(va)) + b * pushing(0, vb / S(vb)),
      };
      return {
        question: `A lump of ${num(a)} kg flies at ${sa} of light speed. A lump of ${num(b)} kg meets it head-on, they stick, and the big lump stands still. How fast did the second one come, as a share of light speed?`,
        right: { value: vb, why: `Their momenta were equally large. The first has ${num(a * va / S(va), 4)}, so the second has v/√(1 − v²) = ${num(q, 4)}, and that makes v = ${num(vb)}.` },
        wrong: [
          { value: (a * va) / b, why: `You used Newton's m v for the momentum${(a * va) / b > 1 ? ", and that leads past light speed" : ""}. Both need the factor 1/√(1 − v²).`, mistake: "speed-tells-all", work: [`${num(a)} × ${sa} / ${num(b)} = ${num((a * va) / b)}`] },
          { value: q, why: "That is v/√(1 − v²) of the second lump. From it you still have to find v.", mistake: "stopped-early", work: [`${num(a * va / S(va), 4)} / ${num(b)} = ${num(q)}`] },
          { value: va, why: "Equal speeds would do for equal lumps. Here the masses differ, and it is the momenta that must match.", mistake: "one-part-only", work: ["Both equally fast"] },
          { value: (q * q) / (1 + q * q), why: "That is v². The root is missing.", mistake: "power-left-out", work: [`${num(q * q, 4)} / ${num(1 + q * q, 4)} = ${num((q * q) / (1 + q * q))}`] },
        ],
        typed: { unit: "of light speed", hint: "The big lump stands still, so the two momenta were equally large. Each is m v/√(1 − v²)." },
        solution: [`The big lump has no momentum. So the two had equal momenta, one from each side.`, `First: ${num(a)} × ${sa} / ${num(S(va), 4)} = ${num((a * va) / S(va), 4)}, with c = 1.`, `Second: ${num(b)} × v/√(1 − v²) must be the same, so v/√(1 − v²) = ${num(q, 4)}.`, `Square it and solve: v² = ${num(q * q, 4)} / (1 + ${num(q * q, 4)}) = ${num(vb * vb, 4)}, so v = ${num(vb)}.`],
        sense: a > b ? "It is the lighter one, so it had to come faster. It did." : "It is the heavier one, so a smaller speed was enough.",
        // Whoever drifts slowly past sees the whole energy drift too. Try speeds until the pushes on both sides are equal.
        proof: () => { const push = (m: number, v: number) => { const n = 2000; let p = 0; for (let i = 0; i < n; i++) p += (v / n) / S(((i + 0.5) * v) / n) ** 3; return m * p; }; return solve((v) => push(b, v) - push(a, va), 0.01, 0.995); },
      };
    },
  },
  {
    id: "weigh-first", name: "Energy from missing mass",
    spot: "Mass vanishes and energy comes out, in the Sun, in a power plant or when nuclei join or split. Or it is asked how many joules a mass stands for.",
    teach: [
      "Think of a shop that takes only two kinds of money. Joules are the pennies, and kilograms are banknotes, each worth 9 × 10¹⁶ pennies. When a tiny scrap is torn from a banknote, a truckload of pennies comes out. That is why so little mass gives so much energy.",
      "How do you find out what a reaction gives? Weigh everything that goes in. Weigh everything that comes out. What is missing has left as energy, and you multiply it by c². You need to know nothing about what went on inside.",
      "Most of the mass stays. When hydrogen turns into helium, 7 grams of each kilogram are missing. When uranium splits, it is a little less than 1 gram. In burning it is so little that no scale finds it. Only matter and antimatter turn into light completely.",
    ],
    plan: [
      "What is asked: joules from a mass, or a mass from joules?",
      "Which mass has vanished? Usually it is only a small share of the fuel.",
      "Turn it into kilograms. A percent is one part in a hundred.",
      "Multiply by c² = 9 × 10¹⁶. From energy to mass, divide by it.",
      "Compare with something known: one gram gives 9 × 10¹³ J, a large power plant for a day.",
    ],
    say: {
      ask: "Someone says: \"In the Sun, hydrogen burns.\" What would you put right?",
      points: ["There is no fire, for nothing joins with oxygen", "Hydrogen nuclei join and make helium", "The helium has 0.7% less mass than the hydrogen", "The missing mass, times c², is the energy that shines"],
      model: "It is no fire. A fire joins fuel with oxygen, and such a Sun would have gone out long before there were any people. In the Sun, nuclei of hydrogen join and become helium. If you weigh both, the helium has 0.7% less mass. That missing part has become light and heat, 9 times ten to the 16 joules for each kilogram. So the Sun gets lighter as it shines.",
    },
    step: "Weigh first, understand later",
    before: { lesson: "conservation-of-energy", what: "how to do the bookkeeping of energy, before and after" },
    make: (r, level): Made | null => {
      /** Another way: count electrons. Each of them weighs 9.109 × 10⁻³¹ kg and gives 0.511 MeV when it vanishes. */
      const byCounting = (kg: number) => (kg / 9.109e-31) * 0.511e6 * 1.602e-19;
      const split = (x: number): [number, number] => { const p = Math.floor(Math.log10(x) + 1e-9); return [x / 10 ** p, p]; };
      const ten = (p: number) => num(10 ** p);
      if (level === 1) {
        if (r.chance(0.5)) {
          const [what, g] = r.pick([["a raisin", 1], ["a paper clip", 0.5], ["a grain of rice", 0.02], ["a coin", 5], ["a letter", 20], ["a grain of sugar", 0.0006], ["a pencil", 4], ["an egg", 60], ["a small key", 10], ["a drop of water", 0.05], ["a bar of chocolate", 100], ["a tennis ball", 58], ["a feather", 0.01], ["a cup of tea", 200], ["a match", 0.1], ["a sheet of paper", 5]] as const), kg = g / 1000, E = kg * C2, [front, p] = split(E);
          return {
            question: `How much energy is in the mass of ${what}, ${num(g)} ${g === 1 ? "gram" : "grams"}? Give it in units of ${ten(p)} J.`,
            right: { value: front, why: `${num(kg)} kg × 9 × 10¹⁶ = ${num(E)} J.` },
            wrong: [
              { value: front * 1000, why: "The grams went in as kilograms. That makes it a thousand times too much.", mistake: "lost-units", work: [`${num(g)} × 9 × 10¹⁶ = ${num(g * C2)} J`] },
              { value: front / 2, why: "The ½ belongs to ½ m v². In E = m c² there is none.", mistake: "speed-tells-all", work: [`½ × ${num(kg)} × 9 × 10¹⁶ = ${num(E / 2)} J`] },
              { value: (kg * C) / 10 ** p, why: "You multiplied by c and not by c². The square is what makes the number so huge.", mistake: "power-left-out", work: [`${num(kg)} × 3 × 10⁸ = ${num(kg * C)} J`] },
            ],
            typed: { unit: `× ${ten(p)} J`, hint: "First the mass in kilograms. Then E = m c², with c² = 9 × 10¹⁶." },
            solution: [`${num(g)} ${g === 1 ? "gram is" : "grams are"} ${num(kg)} kg.`, `E = m c² = ${num(kg)} × 9 × 10¹⁶ = ${num(E)} J.`, `In units of ${ten(p)} J that is ${num(front)}.`],
            sense: E > 1.7e14 ? `A large power plant would run for ${num(E / 1e9 / 86400, 2)} days on it, if one could get it all out.` : E > 4e12 ? `A large power plant would run for ${num(E / 1e9 / 3600, 2)} hours on it, if one could get it all out.` : `That is as much as ${num(E / 3.2e7, 2)} liters of gasoline give. Yet nobody knows a practical way to get it out.`,
            proof: () => byCounting(kg) / 10 ** p,
          };
        }
        const [what, E, when] = r.pick([["A summer thunderstorm sets free", 9e14, "within an hour"], ["A village uses", 3.6e13, "in a year"], ["A small town uses", 5.4e14, "in a year"], ["A city uses", 1.8e16, "in a year"], ["A large power plant makes", 9e13, "in a day"], ["A wind farm makes", 2.7e15, "in a year"], ["A big ship burns up", 1.8e14, "on its way around the world"], ["A large volcano gives off", 9e17, "in one eruption"]] as const), k = r.pick([1, 0.5, 2, 1.5, 0.8, 1.2]), e = E * k, kg = e / C2, grams = kg * 1000;
        return {
          question: `${what} ${num(e)} J ${when}. How many grams of mass does this energy stand for?`,
          right: { value: grams, why: `${num(e)} / (9 × 10¹⁶) = ${num(kg)} kg, and that is ${of(grams, "gram")}.` },
          wrong: [
            { value: kg, why: "That is the number of kilograms. The question asks for grams.", mistake: "lost-units", work: [`${num(e)} / (9 × 10¹⁶) = ${num(kg)}`] },
            { value: (e / C) * 1000, why: "You divided by c. It must be c², which is 300 million times larger.", mistake: "power-left-out", work: [`${num(e)} / (3 × 10⁸) = ${num(e / C)} kg`] },
            { value: grams * 2, why: "The ½ of ½ m v² has slipped in. In E = m c² there is none.", mistake: "speed-tells-all", work: [`m = 2 E/c² = ${num(2 * kg)} kg`] },
          ],
          typed: { unit: "grams", hint: "Energy divided by c² gives kilograms." },
          solution: [`E = m c², so m = E/c².`, `${num(e)} / (9 × 10¹⁶) = ${num(kg)} kg.`, `One kilogram has 1,000 grams, so that is ${of(grams, "gram")}.`],
          sense: "It looks like nothing at all. That is how large c² is.",
          proof: () => solve((x) => byCounting(x / 1000) - e, 0, 1e6),
        };
      }
      const REACTIONS = [
        [[["a nucleus of deuterium", 1875.61], ["one of tritium", 2808.92]], [["a helium nucleus", 3727.38], ["a neutron", 939.57]], "This is the reaction that people try to use in fusion power plants."],
        [[["a nucleus of deuterium", 1875.61], ["another one", 1875.61]], [["a nucleus of light helium", 2808.39], ["a neutron", 939.57]], "Deuterium is found in every glass of water, in about one of 6,000 hydrogen atoms."],
        [[["a nucleus of deuterium", 1875.61], ["another one", 1875.61]], [["a tritium nucleus", 2808.92], ["a proton", 938.27]], "The same two nuclei can end in more than one way. The masses decide what each way gives."],
        [[["a nucleus of deuterium", 1875.61], ["one of light helium", 2808.39]], [["a helium nucleus", 3727.38], ["a proton", 938.27]], "It gives more than almost any other reaction of light nuclei."],
        [[["a proton", 938.27], ["a neutron", 939.57]], [["a nucleus of deuterium", 1875.61]], "Just this much energy, as light, can break deuterium apart again."],
        [[["a proton", 938.27], ["a nucleus of deuterium", 1875.61]], [["a nucleus of light helium", 2808.39]], "This is one of the steps in the core of the Sun."],
        [[["a proton", 938.27], ["a lithium nucleus", 6533.83]], [["a helium nucleus", 3727.38], ["another one", 3727.38]], "In 1932 this was the first reaction in which people measured both the missing mass and the energy. The two agreed."],
        [[["a neutron", 939.57], ["a light lithium nucleus", 5601.52]], [["a helium nucleus", 3727.38], ["a tritium nucleus", 2808.92]], "This is how tritium can be made."],
        [[["a nucleus of light helium", 2808.39], ["another one", 2808.39]], [["a helium nucleus", 3727.38], ["two protons with", 1876.54]], "It is the last step of what goes on in the core of the Sun."],
      ] as const;
      const list = (side: readonly (readonly [string, number])[]) => side.map(([name, m]) => `${name}${name.endsWith("with") ? "" : ","} ${num(m, 6)} MeV${name.endsWith("with") ? " together" : ""}`).join(", and ");
      const sum = (side: readonly (readonly [string, number])[]) => side.reduce((t, [, m]) => t + m, 0);
      const terms = (side: readonly (readonly [string, number])[]) => side.map(([, m]) => num(m, 6)).join(" + ");
      if (level === 2) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const [fuel, turn, into, share, text, g] = r.pick([["hydrogen", "turn", " into helium", 0.007, "0.7%", [1, 2, 5, 10, 50, 100, 1000]], ["uranium", "split", "", 0.0009, "0.09%", [1, 5, 10, 100, 500, 1000, 2000]], ["heavy hydrogen", "turn", " into helium and neutrons", 0.0038, "0.38%", [1, 2, 5, 10, 20, 100, 500]]] as const), grams = r.pick(g), kg = grams / 1000, lost = kg * share, E = lost * C2, [front, p] = split(E);
          return {
            question: `${num(grams)} ${grams === 1 ? "gram" : "grams"} of ${fuel} ${turn}${grams === 1 ? "s" : ""}${into}. About ${text} of the mass is missing afterward. How much energy comes out, in units of ${ten(p)} J?`,
            right: { value: front, why: `${text} of ${num(kg)} kg is ${num(lost)} kg. Times 9 × 10¹⁶ that is ${num(E)} J.` },
            wrong: [
              { value: (kg * C2) / 10 ** p, why: "You turned the whole fuel into energy. Nearly all of it is still there afterward, as another kind of nucleus.", mistake: "one-part-only", work: [`${num(kg)} × 9 × 10¹⁶ = ${num(kg * C2)} J`] },
              { value: front * 100, why: `${text} is ${num(share)}, not ${num(share * 100)}. A percent is one part in a hundred.`, mistake: "lost-units", work: [`${num(kg)} × ${num(share * 100)} × 9 × 10¹⁶ = ${num(E * 100)} J`] },
              { value: front * 1000, why: "The grams went in as kilograms.", mistake: "lost-units", work: [`${num(grams)} × ${num(share)} × 9 × 10¹⁶ = ${num(E * 1000)} J`] },
              { value: (kg * (1 - share) * C2) / 10 ** p, why: "That is the part that stays. Only the missing part has become energy.", mistake: "one-part-only", work: [`${num(kg * (1 - share), 4)} × 9 × 10¹⁶ J`] },
            ],
            typed: { unit: `× ${ten(p)} J`, hint: "How many kilograms are missing? Only these count, times c²." },
            solution: [`Only the missing mass becomes energy. ${text} means ${num(share)} of the whole.`, `${num(grams)} ${grams === 1 ? "gram is" : "grams are"} ${num(kg)} kg, and ${num(kg)} × ${num(share)} = ${num(lost)} kg are missing.`, `E = ${num(lost)} × 9 × 10¹⁶ = ${num(E)} J.`],
            sense: `To get as much from coal, one would have to burn ${num(E / 3e10, 2)} tonnes of it.`,
            proof: () => (byCounting(kg) - byCounting(kg * (1 - share))) / 10 ** p,
          };
        }
        if (kind === 1) {
          const g = r.pick([0.1, 0.2, 0.5, 1, 1.5, 2, 3, 4, 5, 8, 10]), [fuel, per] = r.pick([["coal", 3e7], ["dry wood", 1.5e7], ["natural gas", 5e7], ["fuel oil", 4.2e7]] as const), E = (g / 1000) * C2, tonnes = E / per / 1000;
          return {
            question: `One kilogram of ${fuel} gives ${num(per)} J when it burns. How many tonnes of it give as much energy as ${num(g)} ${g === 1 ? "gram" : "grams"} of matter, if all its mass could be set free?`,
            right: { value: tonnes, why: `The mass gives ${num(g / 1000)} × 9 × 10¹⁶ = ${num(E)} J. Divided by ${num(per)} J for each kilogram, that is ${num(E / per)} kg.` },
            wrong: [
              { value: E / per, why: "That is in kilograms. A tonne is 1,000 of them.", mistake: "lost-units", work: [`${num(E)} / (${num(per)}) = ${num(E / per)}`] },
              { value: tonnes / 2, why: "The ½ belongs to ½ m v². In E = m c² there is none.", mistake: "speed-tells-all", work: [`½ × ${num(g / 1000)} × 9 × 10¹⁶ = ${num(E / 2)} J`] },
              { value: ((g / 1000) * C) / per / 1000, why: "You used c and not c². Without the square, a gram of anything would give less than a spoonful of fuel.", mistake: "power-left-out", work: [`${num(g / 1000)} × 3 × 10⁸ = ${num((g / 1000) * C)} J`] },
            ],
            typed: { unit: "tonnes", hint: "First the energy of the vanished mass in joules. Then see how many kilograms of fuel that takes." },
            solution: [`${num(g)} ${g === 1 ? "gram is" : "grams are"} ${num(g / 1000)} kg, so E = ${num(g / 1000)} × 9 × 10¹⁶ = ${num(E)} J.`, `Each kilogram of ${fuel} gives ${num(per)} J. So ${num(E)} / (${num(per)}) = ${num(E / per)} kg are needed.`, `That is ${num(tonnes)} tonnes.`],
            sense: `A freight train carries about 3,000 tonnes. So here ${num(g)} ${g === 1 ? "gram stands" : "grams stand"} against ${tonnes < 2500 ? "a part of a train" : tonnes < 3600 ? "a whole train" : `${num(tonnes / 3000, 2)} trains`} full of ${fuel}.`,
            proof: () => byCounting(g / 1000) / per / 1000,
          };
        }
        const [before, after, note] = r.pick(REACTIONS), inn = sum(before), out = sum(after), Q = inn - out, each = r.chance(0.25);
        if (each) {
          const value = (100 * Q) / inn;
          return {
            question: `Physicists give the masses of nuclei as energies, m c² in MeV. Two particles meet and react: ${list(before)}. Out ${after.length > 1 ? "come" : "comes"} ${list(after)}. What percent of the mass has become energy?`,
            right: { value, why: `Missing are ${num(inn, 6)} − ${num(out, 6)} = ${num(Q, 4)} MeV, and ${num(Q, 4)} / ${num(inn, 6)} is ${num(value)}%.` },
            wrong: [
              { value: Q, why: "That is the missing energy in MeV. Now compare it with what went in.", mistake: "stopped-early", work: [`${num(inn, 6)} − ${num(out, 6)} = ${num(Q)}`] },
              { value: value / 100, why: "That is the share as a plain number. In percent it is 100 times as large.", mistake: "lost-units", work: [`${num(Q, 4)} / ${num(inn, 6)} = ${num(value / 100)}`] },
              { value: 100 - value, why: "That is what stays. The missing part was asked for.", mistake: "one-part-only", work: [`${num(out, 6)} / ${num(inn, 6)} = ${num(100 - value)}%`] },
            ],
            typed: { unit: "%", hint: "What is missing between before and after? Compare that with everything before." },
            solution: [`Before: ${terms(before)} = ${num(inn, 6)} MeV.`, `After: ${after.length > 1 ? `${terms(after)} = ` : ""}${num(out, 6)} MeV.`, `Missing: ${num(Q, 4)} MeV. That share is ${num(Q, 4)} / ${num(inn, 6)} = ${num(value / 100)}, or ${num(value)}%.`],
            sense: `It looks like little. Burning coal changes the mass by only about 3 parts in ten thousand million.`,
            proof: () => { const kg = (x: number) => (x * 1.602e-13) / 8.988e16; return 100 * (1 - kg(out) / kg(inn)); },
          };
        }
        return {
          question: `Physicists give the masses of nuclei as energies, m c² in MeV. Two particles meet and react: ${list(before)}. Out ${after.length > 1 ? "come" : "comes"} ${list(after)}. How much energy is set free, in MeV?`,
          right: { value: Q, why: `Before ${num(inn, 6)}, after ${num(out, 6)}. The missing ${num(Q, 4)} MeV have become energy.` },
          wrong: [
            ...(after.length > 1 ? [{ value: inn - after[0][1], why: `You left out the second piece that comes out. Its mass is still there, so it has not become energy.`, mistake: "one-part-only", work: [`${num(inn, 6)} − ${num(after[0][1], 6)} = ${num(inn - after[0][1], 6)}`] }] : []),
            { value: inn, why: "That is everything that went in. Most of it is still there afterward as mass.", mistake: "one-part-only", work: [`${terms(before)} = ${num(inn, 6)}`] },
            { value: Q * 9, why: "You multiplied by c² once more. The masses are given as m c² already, in MeV.", mistake: "lost-units", work: [`${num(Q, 4)} × 9 = ${num(Q * 9)}`] },
          ],
          typed: { unit: "MeV", hint: "Add up what goes in, add up what comes out, and compare." },
          solution: [`Before: ${terms(before)} = ${num(inn, 6)} MeV.`, `After: ${after.length > 1 ? `${terms(after)} = ` : ""}${num(out, 6)} MeV.`, `The difference is ${num(inn, 6)} − ${num(out, 6)} = ${num(Q, 4)} MeV. It cannot vanish, so it goes into motion and light.`],
          sense: `${note} An atom in a fire gives only a few millionths of an MeV.`,
          // Weigh in kilograms, and let the electrons say how much energy a kilogram is.
          proof: () => { const kg = (x: number) => (x / 0.511) * 9.109e-31; return byCounting(kg(inn) - kg(out)) / 1.602e-13; },
        };
      }
      const kind = r.int(0, 3);
      if (kind === 0) {
        const [star, P] = r.pick([["The Sun", 3.8], ["Sirius", 97], ["Tau Ceti", 1.9], ["Epsilon Eridani", 1.3], ["Altair", 41], ["Procyon", 27], ["Vega", 180], ["Alpha Centauri A", 5.8]] as const), lost = (P * 1e26) / C2 / 1e9, fuel = lost / 0.007, askFuel = r.chance(0.6);
        return {
          question: `${star} shines with ${num(P)} × 10²⁶ joules every second. It turns hydrogen into helium, and 0.7% of the mass goes missing on the way. ${askFuel ? "How many million tonnes of hydrogen does it use up every second?" : "By how many million tonnes does it get lighter every second?"} A million tonnes is 10⁹ kg.`,
          right: { value: askFuel ? fuel : lost, why: askFuel ? `The light carries off ${num(P)} × 10²⁶ / (9 × 10¹⁶) kg, which is ${num(lost)} million tonnes. That is 0.7% of the hydrogen: ${num(lost)} / 0.007 = ${num(fuel)}.` : `${num(P)} × 10²⁶ / (9 × 10¹⁶) = ${num(lost * 1e9)} kg, and that is ${num(lost)} million tonnes.` },
          wrong: askFuel ? [
            { value: lost, why: "That is the mass that has become light. It is only 0.7% of the hydrogen that was used.", mistake: "stopped-early", work: [`${num(P)} × 10²⁶ / (9 × 10¹⁶) = ${num(lost * 1e9)} kg`] },
            { value: lost * 0.007, why: "You took 0.7% of the missing mass. It is the other way around: the missing mass is 0.7% of the fuel.", mistake: "upside-down", work: [`${num(lost)} × 0.007 = ${num(lost * 0.007)}`] },
            { value: lost / 0.7, why: "0.7% is 0.007. You divided by 0.7.", mistake: "lost-units", work: [`${num(lost)} / 0.7 = ${num(lost / 0.7)}`] },
          ] : [
            { value: fuel, why: "That is the hydrogen that is used. Most of it stays in the star as helium.", mistake: "one-part-only", work: [`${num(lost)} / 0.007 = ${num(fuel)}`] },
            { value: lost * 0.007, why: "The energy tells at once how much mass is gone. The 0.7% belongs to the question how much hydrogen that took.", mistake: "one-part-only", work: [`${num(lost)} × 0.007 = ${num(lost * 0.007)}`] },
            { value: (P * 1e26) / C / 1e9, why: "You divided by c and not by c². Then the star would be gone in no time.", mistake: "power-left-out", work: [`${num(P)} × 10²⁶ / (3 × 10⁸) = ${num((P * 1e26) / C)} kg`] },
          ],
          typed: { unit: "million tonnes", hint: askFuel ? "First the mass that goes off as light in a second. Of what is it 0.7%?" : "The light of one second, divided by c², is the mass that leaves." },
          solution: [`In each second the star gives off ${num(P)} × 10²⁶ J. That energy stands for ${num(P)} × 10²⁶ / (9 × 10¹⁶) = ${num(lost * 1e9)} kg.`, `So it gets ${num(lost)} million tonnes lighter every second.`, askFuel ? `This is 0.7% of the hydrogen that takes part, so that was ${num(lost, 4)} / 0.007 = ${num(fuel)} million tonnes.` : `The hydrogen that takes part is much more, ${num(lost, 4)} / 0.007 = ${num(fuel)} million tonnes. Nearly all of it stays, as helium.`],
          sense: "A star is so heavy that it can afford this for billions of years.",
          proof: () => { const used = solve((x) => byCounting(x * 1e9) - byCounting(x * 1e9 * 0.993) - P * 1e26, 0, 1e7); return askFuel ? used : used - 0.993 * used; },
        };
      }
      if (kind === 1) {
        const P = r.pick([0.5, 0.9, 1, 1.2, 1.4, 1.6]), part = r.pick([0.3, 0.33, 0.35, 0.36]), [span, T] = r.pick([["a year", 3.15e7], ["a month", 2.6e6], ["a week", 6.05e5]] as const), heat = (P * 1e9 * T) / part, grams = (heat / C2) * 1000;
        return {
          question: `A nuclear power plant sends out ${num(P * 1e9)} joules of electric energy every second. Only ${num(part * 100)}% of the heat becomes electric energy. How many grams of mass vanish in its core in ${span}, which has ${num(T)} s?`,
          right: { value: grams, why: `The core makes ${num(P * 1e9)} × ${num(T)} / ${part} = ${num(heat)} J of heat. Divided by 9 × 10¹⁶ that is ${num(grams / 1000)} kg.` },
          wrong: [
            { value: grams * part, why: `You left out the waste heat. For each joule that goes into the wires, the core has to make ${num(1 / part)}.`, mistake: "one-part-only", work: [`${num(P * 1e9)} × ${num(T)} / (9 × 10¹⁶) = ${num((grams * part) / 1000)} kg`] },
            { value: grams / 1000, why: "That is in kilograms. Grams were asked for.", mistake: "lost-units", work: [`${num(heat)} / (9 × 10¹⁶) = ${num(grams / 1000)}`] },
            { value: grams * part * part, why: `You multiplied by ${part}. The heat is more than the electric energy, so divide.`, mistake: "upside-down", work: [`${num(P * 1e9 * T)} × ${part} = ${num(P * 1e9 * T * part)} J`] },
          ],
          typed: { unit: "grams", hint: "How much electric energy in all? How much heat does that take? Then m = E/c²." },
          solution: [`Electric energy in ${span}: ${num(P * 1e9)} × ${num(T)} = ${num(P * 1e9 * T)} J.`, `That is only ${num(part * 100)}% of the heat. So the core makes ${num(P * 1e9 * T, 4)} / ${part} = ${num(heat)} J.`, `m = ${num(heat, 4)} / (9 × 10¹⁶) = ${num(grams / 1000)} kg, or ${num(grams)} grams.`],
          sense: `About a thousand times as much uranium has to split for that: roughly ${num(grams, 2)} kg. Nearly all of it is still there in the used fuel, as lighter atoms.`,
          proof: () => { let mass = 0; const n = 1000; for (let i = 0; i < n; i++) mass += solve((x) => part * byCounting(x) - (P * 1e9 * T) / n, 0, 100); return mass * 1000; },
        };
      }
      if (kind === 2) {
        const mg = r.pick([1, 2, 5, 10, 20, 50]), [what, P, unit, per] = r.pick([["a ship's engine of 3 × 10⁷ watts", 3e7, "hours", 3600], ["a town that uses 2 × 10⁷ watts", 2e7, "hours", 3600], ["a subway network that draws 10⁸ watts", 1e8, "minutes", 60], ["a fast train of 8 × 10⁶ watts", 8e6, "days", 86400]] as const), E = 2 * mg * 1e-6 * C2, value = E / P / per;
        return {
          question: `${num(mg)} ${mg === 1 ? "milligram" : "milligrams"} of antimatter ${mg === 1 ? "meets" : "meet"} ordinary matter, and everything that can vanish does. For how many ${unit} could that energy run ${what}? A watt is one joule a second.`,
          right: { value, why: `As much matter vanishes as antimatter, so 2 × ${num(mg)} mg. That is ${num(E)} J, and ${num(E)} / (${num(P)}) = ${num(E / P)} seconds.` },
          wrong: [
            { value: value / 2, why: "You counted the antimatter alone. Each piece of it takes an equal piece of ordinary matter with it.", mistake: "one-part-only", work: [`${num(mg)} × 10⁻⁶ × 9 × 10¹⁶ = ${num(E / 2)} J`] },
            { value: E / P, why: `That is in seconds. The question asks for ${unit}.`, mistake: "lost-units", work: [`${num(E)} / (${num(P)}) = ${num(E / P)}`] },
            { value: value * 1000, why: "A milligram is a millionth of a kilogram, not a thousandth.", mistake: "lost-units", work: [`2 × ${num(mg)} × 10⁻³ × 9 × 10¹⁶ = ${num(E * 1000)} J`] },
          ],
          typed: { unit, hint: "Who takes part when antimatter vanishes? A milligram is 10⁻⁶ kg." },
          solution: [`Each antiparticle vanishes together with a particle of the same mass. So 2 × ${num(mg)} = ${num(2 * mg)} mg of mass are gone.`, `That is ${num(2 * mg)} × 10⁻⁶ kg, and E = ${num(2 * mg)} × 10⁻⁶ × 9 × 10¹⁶ = ${num(E)} J.`, `At ${num(P)} joules every second it lasts ${num(E)} / (${num(P)}) = ${num(E / P)} s.`, `In ${unit}: ${num(E / P, 4)} / ${num(per)} = ${num(value)}.`],
          sense: "Do not hope for it as a fuel. To make antimatter takes far more energy than it gives back.",
          proof: () => { const pairs = (mg * 1e-6) / 9.109e-31; return (pairs * 2 * 0.511e6 * 1.602e-19) / P / per; },
        };
      }
      const [before, after] = r.pick(REACTIONS), inn = sum(before), Q = inn - sum(after), share = Q / inn, grams = r.pick([1, 2, 5, 10, 50]), E = (share * grams * C2) / 1000, [front, p] = split(E);
      return {
        question: `Two particles meet and react: ${list(before)}. Out ${after.length > 1 ? "come" : "comes"} ${list(after)}. The masses are given as m c². How much energy ${grams === 1 ? "does 1 gram" : `do ${num(grams)} grams`} of this fuel give, if all of it reacts? Answer in units of ${ten(p)} J.`,
        right: { value: front, why: `Of ${num(inn, 6)} MeV ${num(Q, 4)} are missing, a share of ${num(share)}. Of ${num(grams / 1000)} kg that is ${num((share * grams) / 1000)} kg, and times 9 × 10¹⁶ it gives ${num(E)} J.` },
        wrong: [
          { value: ((grams / 1000) * C2) / 10 ** p, why: "That is the whole fuel turned into energy. Only the missing share becomes energy.", mistake: "one-part-only", work: [`${num(grams / 1000)} × 9 × 10¹⁶ = ${num((grams / 1000) * C2)} J`] },
          { value: front * 1000, why: "The grams went in as kilograms.", mistake: "lost-units", work: [`${num(share)} × ${num(grams)} × 9 × 10¹⁶ = ${num(E * 1000)} J`] },
          { value: front * 100, why: "You took the percent as a plain number.", mistake: "lost-units", work: [`The share is ${num(share * 100)}%, taken as ${num(share * 100)}`] },
        ],
        typed: { unit: `× ${ten(p)} J`, hint: "Which share of the mass is missing after one reaction? The same share is missing of the whole fuel." },
        solution: [`One reaction: before ${num(inn, 6)} MeV, after ${num(sum(after), 6)} MeV. Missing are ${num(Q, 4)} MeV.`, `As a share of the fuel: ${num(Q, 4)} / ${num(inn, 6)} = ${num(share, 4)}.`, `Every pair loses the same share, so of ${num(grams / 1000)} kg of fuel ${num((share * grams) / 1000)} kg are missing.`, `E = ${num((share * grams) / 1000)} × 9 × 10¹⁶ = ${num(E)} J.`],
        sense: `That is as much as ${num(E / 3e10, 2)} tonnes of coal, from ${num(grams)} ${grams === 1 ? "gram" : "grams"}.`,
        // Count the pairs of nuclei in the fuel, and let each of them give its share.
        proof: () => { const pair = (inn / 0.511) * 9.109e-31; return ((grams / 1000 / pair) * Q * 1.602e-13) / 10 ** p; },
      };
    },
  },
  {
    id: "one-line", name: "Energy, momentum and mass in one line",
    spot: "A particle breaks up, two particles crash and make new ones, or something has no mass. Energies and masses are given in MeV or GeV.",
    teach: [
      "Draw a right triangle. One short side is what the particle has at rest, m c². The other short side is its momentum, p c. The long side is all its energy E. That is the whole of E² = (p c)² + (m c²)².",
      "Lay the triangle down in your mind. With no momentum, the long side falls onto the mass: E = m c². With a huge momentum, the mass side is a tiny step at the end, and E is nearly p c. With no mass at all, both are the same line, and E = p c. The speed is p c divided by E, so it is always below 1, unless there is no mass.",
      "For everything that breaks up or crashes there are two books, energy and momentum. Each must balance by itself. A thing at rest that breaks into two sends them off back to back with equal momentum. Equal twins then share the energy evenly. Unequal ones do not: the lighter one takes more of the motion.",
      "When a crash is to make something heavy, only the energy that need not fly on is free for it. Head-on, with equal beams, that is everything. On a target at rest, most of it has to go on forward with the momentum.",
    ],
    see: {
      demo: { plot: "massshell" },
      guess: "Set the mass to 3 and the momentum to 4. What will the energy be, and the speed? Then lower the mass to 0 at the same momentum. Does the particle get slower or faster?",
      saw: "The energy is 5, as in a triangle with sides 3 and 4, and the speed is 4/5 = 0.8. With mass 0 the energy is 4, the same as the momentum, and the speed is 1. The less mass, the closer to light speed, and with none it is light speed itself.",
    },
    plan: [
      "Write down the energy before and the momentum before.",
      "Write the same for afterward, with a letter for what you do not know. At rest before means equal and opposite momenta after.",
      "Use E² = (p c)² + (m c²)² for each particle. It leads from any two of the three to the third.",
      "Speed is p c divided by E. The energy of motion is E less m c².",
    ],
    say: {
      ask: "How can a particle of light have momentum, if it has no mass?",
      points: ["Momentum is not only mass times speed", "For everything, momentum is energy times speed, divided by c²", "Light has energy, so it has momentum, E/c", "Such a thing can only fly at c"],
      model: "Mass times speed is only the rule for slow things. The rule that holds for everything says that momentum is energy times speed divided by c². Light has energy, and it flies at c, so its momentum is E divided by c. One can measure it: sunlight pushes a little on whatever it hits. A thing without mass has all its energy in its motion, and it can never be slower than light.",
    },
    step: "Two lines worth keeping",
    before: { lesson: "momentum", what: "the total momentum stays the same in every crash and in every breakup" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(0, 4);
        if (kind === 4) {
          const [who, shares, how] = r.pick([["A photon climbs away from a star that is small and very heavy, and loses", ["a tenth", "a fifth", "a quarter"], "of its energy on the way"], ["A photon from a far galaxy reaches us with", ["half", "a third", "a quarter", "a tenth"], "of the energy that it had at the start"], ["A photon bounces off an electron that was at rest, and keeps", ["half", "a third", "a quarter", "a tenth"], "of its energy"]] as const), f = r.pick<string>(shares);
          const fast = "It is as fast as before, at the speed of light";
          return {
            question: `${who} ${f} ${how}. What about its speed?`,
            right: { text: fast, value: fast, why: "Without mass E = p c, and the speed p c/E is 1 at every energy. What changes is the color." },
            wrong: [
              { text: "It is slower now, because it has less energy", value: "slower", why: "That is so for a ball. A photon has no mass, and then less energy only means a redder color.", mistake: "speed-tells-all", work: ["Less energy, less speed"] },
              { text: "It is slower, by the root of what is left", value: "root", why: "That comes from ½ m v². There is no m here, and the rule does not hold for light.", mistake: "speed-tells-all", work: ["The energy goes with v², so v goes with the root"] },
              { text: "It stands still, because it is used up", value: "still", why: "It has energy left, and a thing without mass can never stand still.", mistake: "energy-from-nothing" },
            ],
            solution: ["A photon has no mass. So E² = (p c)² + 0, and E = p c.", "The speed of anything is p c/E in units of light speed. Here that is 1, whatever the energy is.", "With less energy its momentum is smaller and its color is redder. Its speed stays."],
            sense: "In 2009 a flash of gamma rays reached us after seven billion years. Photons with a million times the energy of others came in within a second of them.",
            proof: () => (Math.abs(Math.hypot(0.5, 0) - 0.5) < 1e-12 && [1, 0.1, 0.3].every((E) => E / Math.hypot(E, 0) === 1) ? fast : "no"),
          };
        }
        const [a, b, c] = r.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [20, 21, 29], [24, 7, 25]] as const), k = r.pick([1, 2, 3, 5, 10, 20, 30, 50]), rest = a * k, pc = b * k, E = c * k;
        if (E > 1600) return null;
        const thing = r.pick(["A particle", "A piece of an atomic nucleus", "A particle from a crash", "A particle in a beam"]);
        if (kind === 0) return {
          question: `${thing} has the rest energy m c² = ${num(rest)} MeV, and its momentum gives p c = ${num(pc)} MeV. How large is all of its energy, in MeV?`,
          right: { value: E, why: `The two go together with their squares: √(${num(pc)}² + ${num(rest)}²) = ${num(E)} MeV.` },
          wrong: [
            { value: rest + pc, why: "You added them plainly. They are the two short sides of a right triangle.", mistake: "squares-not-sums", work: [`${num(rest)} + ${num(pc)} = ${num(rest + pc)} MeV`] },
            { value: E * E, why: "That is E². The root is still missing.", mistake: "power-left-out", work: [`${num(pc)}² + ${num(rest)}² = ${num(E * E)}`] },
            { value: pc, why: "That would do for light, which has no mass. Here the rest energy belongs to it as well.", mistake: "rest-energy", work: [`E = p c = ${num(pc)} MeV`] },
          ],
          typed: { unit: "MeV", hint: "E² = (p c)² + (m c²)²." },
          solution: [`E² = (p c)² + (m c²)² = ${num(pc * pc)} + ${num(rest * rest)} = ${num(E * E)}.`, `The root is ${num(E)} MeV.`],
          sense: `More than ${num(Math.max(rest, pc))}, the longer of the two sides, and less than their sum.`,
          proof: () => rest * (1 + pushing(0, pc / rest)),
        };
        if (kind === 1) return {
          question: `${thing} has ${num(E)} MeV in all. Its rest energy m c² is ${num(rest)} MeV. How large is its momentum? Give p c in MeV.`,
          right: { value: pc, why: `(p c)² = ${num(E)}² − ${num(rest)}² = ${num(pc * pc)}, and the root is ${num(pc)}.` },
          wrong: [
            { value: E - rest, why: "That is its energy of motion. The momentum is found with the squares.", mistake: "squares-not-sums", work: [`${num(E)} − ${num(rest)} = ${num(E - rest)} MeV`] },
            { value: Math.hypot(E, rest), why: "You added the squares. E is the long side of the triangle, so the square of the rest energy has to be taken off.", mistake: "wrong-way", work: [`√(${num(E)}² + ${num(rest)}²) = ${num(Math.hypot(E, rest))}`] },
            { value: E, why: "That holds only for light. A part of this energy is the mass at rest, and it brings no momentum.", mistake: "rest-energy", work: [`p c = E = ${num(E)} MeV`] },
          ],
          typed: { unit: "MeV", hint: "E² = (p c)² + (m c²)². Which of the three is missing?" },
          solution: [`E² = (p c)² + (m c²)², so (p c)² = E² − (m c²)².`, `${num(E * E)} − ${num(rest * rest)} = ${num(pc * pc)}, and the root is ${num(pc)} MeV.`],
          sense: `It is less than ${num(E)}, as a short side must be. Physicists would write p = ${num(pc)} MeV/c.`,
          proof: () => solve((q) => rest * (1 + pushing(0, q / rest, 600)) - E, 0, 2 * E),
        };
        if (kind === 2) return {
          question: `${thing} has ${num(E)} MeV in all, and its momentum gives p c = ${num(pc)} MeV. How fast is it, as a share of light speed?`,
          right: { value: pc / E, why: `p = E v/c² says that v/c is p c divided by E: ${num(pc)} / ${num(E)} = ${num(pc / E)}.` },
          wrong: [
            { value: E / pc, why: "The fraction is upside down. This would be faster than light.", mistake: "upside-down", work: [`${num(E)} / ${num(pc)} = ${num(E / pc)}`] },
            { value: rest / E, why: "That is the root √(1 − v²), not the speed.", mistake: "stopped-early", work: [`m c² = ${num(rest)}`, `${num(rest)} / ${num(E)} = ${num(rest / E)}`] },
            { value: (pc / E) ** 2, why: "You squared it. The speed is the plain ratio of the two.", mistake: "power-left-out", work: [`(${num(pc)} / ${num(E)})² = ${num((pc / E) ** 2)}`] },
          ],
          typed: { unit: "of light speed", hint: "The second line, p = E v/c², solved for v/c." },
          solution: ["p = E v/c². Multiply by c and divide by E: v/c = p c/E.", `${num(pc)} / ${num(E)} = ${num(pc / E)} of light speed.`],
          sense: `Its mass is the third side of the triangle, ${num(rest)} MeV. With less mass and the same momentum it would be faster.`,
          proof: () => solve((v) => rest / S(v) - E, 0, 0.99999),
        };
        const speed = pc / E;
        return {
          question: `${thing} has ${num(E)} MeV in all and flies at ${num(speed, 4)} of light speed. How large is its rest energy m c², in MeV?`,
          right: { value: rest, why: `p c = ${num(speed, 4)} × ${num(E)} = ${num(pc)} MeV. So m c² = √(${num(E)}² − ${num(pc)}²) = ${num(rest)} MeV.` },
          wrong: [
            { value: E - pc, why: "You took the momentum off plainly. The two go together with their squares.", mistake: "squares-not-sums", work: [`${num(E)} − ${num(pc)} = ${num(E - pc)} MeV`] },
            { value: pc, why: "That is p c. The rest energy is the other short side of the triangle.", mistake: "stopped-early", work: [`${num(speed, 4)} × ${num(E)} = ${num(pc)}`] },
            { value: E / S(speed), why: "You divided by the root. At rest it has less energy than now, not more.", mistake: "upside-down", work: [`${num(E)} / ${num(S(speed), 4)} = ${num(E / S(speed))} MeV`] },
          ],
          typed: { unit: "MeV", hint: "All the energy is m c²/√(1 − v²). Solve for m c²." },
          solution: [`All the energy is m c² divided by √(1 − v²). So m c² is E times that root.`, `√(1 − ${num(speed, 4)}²) = ${num(S(speed), 4)}, and ${num(E)} × ${num(S(speed), 4)} = ${num(rest)} MeV.`],
          sense: "This is how particles are recognized: measure the energy and the speed, and the mass tells which one it is.",
          proof: () => solve((m) => Math.hypot(m, pc) - E, 0, E),
        };
      }
      const TWINS = [["neutral kaon", 498, "pions", 140], ["rho particle", 775, "pions", 140], ["phi particle", 1019, "charged kaons", 494], ["D particle", 1865, "charged kaons", 494], ["D particle", 1865, "pions", 140], ["J/psi particle", 3097, "muons", 106], ["J/psi particle", 3097, "protons, one of them an antiproton,", 938], ["neutral B particle", 5280, "protons, one of them an antiproton,", 938], ["Upsilon particle", 9460, "tau particles", 1777], ["heavy form of the J/psi", 3773, "D particles", 1865], ["heavy Upsilon particle", 10579, "B particles", 5280]] as const;
      if (level === 2) {
        if (r.chance(0.2)) {
          const [what, M] = r.pick([["neutral pion", 135], ["eta particle", 548], ["Higgs particle", 125000], ["particle made of an electron and its partner", 1.022]] as const);
          return {
            question: `${capital(an(what))} at rest has ${num(M)} MeV. It breaks up into two photons, which have no mass. How large is the momentum of each photon? Give p c in MeV.`,
            right: { value: M / 2, why: `They fly off back to back and share the energy: ${num(M / 2)} MeV each. Without mass p c is the same as E.` },
            wrong: [
              { value: M, why: "That is the energy of both together. Each has half of it.", mistake: "one-part-only", work: [`${num(M)} MeV for each`] },
              { value: 0, why: "A photon has no mass, but it does have momentum. It is E/c.", mistake: "speed-tells-all", work: ["No mass, so m v is 0"] },
              { value: M / 4, why: "The ½ belongs to ½ m v². For light p c is E itself.", mistake: "speed-tells-all", work: [`½ × ${num(M / 2)} = ${num(M / 4)}`] },
            ],
            typed: { unit: "MeV", hint: "Momentum was zero before. What does this say about the two photons? And what is E² = (p c)² + (m c²)² for m = 0?" },
            solution: [`Before there is no momentum, so the two fly off back to back with equal momenta.`, `Without mass E = p c. Equal momenta mean equal energies, so each has ${num(M)} / 2 = ${num(M / 2)} MeV.`, `And p c is the same number: ${num(M / 2)} MeV.`],
            sense: `The mass has turned into light completely. ${M === 1.022 ? "Hospitals use just these photons to look into the body." : "From the two photons one can work back to the mass that they came from."}`,
            proof: () => solve((q) => 2 * Math.hypot(q, 0) - M, 0, 2 * M),
          };
        }
        if (r.chance(0.4)) {
          const [, whole, kids, m] = r.pick(TWINS), pc = Math.round(Math.sqrt((whole * whole) / 4 - m * m)), E = Math.hypot(pc, m), byMotion = r.chance(0.5), K = Math.round(E - m), one = byMotion ? m + K : E, M = 2 * one;
          if (K < 0.1 * m) return null;
          return {
            question: `In a detector the tracks of two ${kids} start at one point and lead off in opposite directions. ${byMotion ? `Each has ${num(K)} MeV of energy of motion` : `For each of them p c is ${num(pc)} MeV`}, and each has a rest energy of ${num(m)} MeV. They come from one particle that was at rest. What was its mass, as M c² in MeV?`,
            right: { value: M, why: byMotion ? `Each has ${num(m)} + ${num(K)} = ${num(one)} MeV in all. The particle at rest had the energy of both: ${num(M)} MeV.` : `Each has √(${num(pc)}² + ${num(m)}²) = ${num(one)} MeV. The particle at rest had the energy of both: ${num(M, 4)} MeV.` },
            wrong: [
              { value: 2 * m, why: "You added the masses at rest. But their motion was paid for by the particle as well.", mistake: "mass-is-stuff", work: [`2 × ${num(m)} = ${num(2 * m)} MeV`] },
              { value: one, why: "That is what one of them carries. There are two.", mistake: "one-part-only", work: [`${num(one, 4)} MeV`] },
              byMotion ? { value: 2 * K, why: "That is their motion. Their masses came out of the particle too.", mistake: "rest-energy", work: [`2 × ${num(K)} = ${num(2 * K)} MeV`] } : { value: 2 * (pc + m), why: "You added p c and m c² plainly. They go together with their squares.", mistake: "squares-not-sums", work: [`2 × (${num(pc)} + ${num(m)}) = ${num(2 * (pc + m))} MeV`] },
            ],
            typed: { unit: "MeV", hint: "How much energy does each one carry in all? The particle had no motion, so all that energy was its mass." },
            solution: [byMotion ? `Each carries its mass and its motion: ${num(m)} + ${num(K)} = ${num(one)} MeV.` : `Each carries E = √((p c)² + (m c²)²) = √(${num(pc)}² + ${num(m)}²) = ${num(one, 4)} MeV.`, `They fly off back to back with equal momenta, so the total momentum is zero, as it was before.`, `The particle at rest had all this energy as its mass: 2 × ${num(one, 4)} = ${num(M, 4)} MeV.`],
            sense: "This is how short-lived particles are found. Nobody sees them, but what they leave behind tells their mass.",
            proof: () => 2 * m * (1 + pushing(0, Math.sqrt((one / m) ** 2 - 1))),
          };
        }
        const [what, M, kids, m] = r.pick(TWINS), half = M / 2, K = half - m, pc = Math.sqrt(half * half - m * m), v = pc / half, ask = r.pick(v > 0.92 ? (["motion", "momentum"] as const) : (["motion", "momentum", "speed"] as const)), one = kids.replace(/s\b.*$/, "");
        const value = ask === "motion" ? K : ask === "momentum" ? pc : v;
        return {
          question: `${capital(an(what))} at rest has ${num(M)} MeV. It breaks up into two ${kids} of ${num(m)} MeV each. ${ask === "motion" ? "How much energy of motion does each of them get, in MeV?" : ask === "momentum" ? "How large is the momentum of each? Give p c in MeV." : "How fast do they fly, as a share of light speed?"}`,
          right: { value, why: ask === "motion" ? `Each gets half, ${num(half)} MeV, and ${num(m)} of that is its mass. ${num(K)} MeV are left for motion.` : ask === "momentum" ? `Each gets half, ${num(half)} MeV, and √(${num(half)}² − ${num(m)}²) = ${num(pc)}.` : `Each has ${num(half)} MeV and p c = ${num(pc, 4)} MeV. The speed is ${num(pc, 4)} / ${num(half)} = ${num(v)}.` },
          wrong: ask === "motion" ? [
            { value: half, why: "That is all the energy of each. Its own mass is in it, and only the rest is motion.", mistake: "rest-energy", work: [`${num(M)} / 2 = ${num(half)} MeV`] },
            { value: 2 * K, why: "That is for both together. Share it out.", mistake: "one-part-only", work: [`${num(M)} − 2 × ${num(m)} = ${num(2 * K)} MeV`] },
            { value: M - m, why: "You took off only one mass, and you did not share.", mistake: "one-part-only", work: [`${num(M)} − ${num(m)} = ${num(M - m)} MeV`] },
          ] : ask === "momentum" ? [
            { value: K, why: "That is the energy of motion. Momentum goes with the squares.", mistake: "squares-not-sums", work: [`${num(half)} − ${num(m)} = ${num(K)}`] },
            { value: half, why: "That holds only for things without mass. A part of the energy is the mass of the particle.", mistake: "rest-energy", work: [`p c = E = ${num(half)}`] },
            { value: Math.sqrt(M * M - m * m), why: `You gave all ${num(M)} MeV to one of them. Each gets half.`, mistake: "one-part-only", work: [`√(${num(M)}² − ${num(m)}²) = ${num(Math.sqrt(M * M - m * m))}`] },
          ] : [
            { value: Math.sqrt((2 * K) / m), why: `That is Newton's ½ m v²${(2 * K) / m > 1 ? ", and it leads past light speed" : ""}.`, mistake: "speed-tells-all", work: [`v² = 2 × ${num(K)} / ${num(m)} = ${num((2 * K) / m)}`, `v = ${num(Math.sqrt((2 * K) / m))}`] },
            { value: m / half, why: "That is the root √(1 − v²), not the speed.", mistake: "stopped-early", work: [`${num(m)} / ${num(half)} = ${num(m / half)}`] },
            { value: v * v, why: "That is v². The root is missing.", mistake: "power-left-out", work: [`1 − (${num(m)} / ${num(half)})² = ${num(v * v)}`] },
          ],
          typed: { unit: ask === "speed" ? "of light speed" : "MeV", hint: `Equal twins from something at rest: how much of the ${num(M)} MeV does each get? How much of that is its mass?` },
          solution: [
            `Before there is no momentum. So the two fly off back to back, and as they are alike, each takes half of the energy: ${num(M)} / 2 = ${num(half)} MeV.`,
            ...(ask === "motion" ? [`Of this, ${num(m)} MeV are the mass of the ${one}.`, `The rest is motion: ${num(half)} − ${num(m)} = ${num(K)} MeV.`] : [`(p c)² = E² − (m c²)² = ${num(half * half, 6)} − ${num(m * m, 6)} = ${num(pc * pc, 6)}.`, `The root is p c = ${num(pc, 4)} MeV.`]),
            ...(ask === "speed" ? [`v/c = p c/E = ${num(pc, 4)} / ${num(half)} = ${num(v)}.`] : []),
          ],
          sense: ask === "motion" ? `Of the ${num(M)} MeV, ${num((100 * 2 * K) / M, 2)}% have turned from mass into motion.` : ask === "momentum" ? `A little check: √(${num(pc, 4)}² + ${num(m)}²) gives ${num(half)} again.` : v < 0.3 ? "The two are nearly as heavy as the thing they came from, so little is left for motion." : "It is below 1, as it must be for anything with mass.",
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
          question: `${capital(an(what))} at rest has ${num(M, 5)} MeV. It breaks up into ${one}${m1 ? ` of ${num(m1, 5)} MeV` : ""} and ${two}, which has ${m2 ? `${num(m2, 5)} MeV` : two === "a photon" ? "no mass" : "as good as no mass"}. ${ask === "energy" ? `How much energy does ${name} carry in all, in MeV?` : ask === "motion" ? `How much energy of motion does ${name} get, in MeV?` : "How large is the momentum of each? Give p c in MeV."}`,
          right: { value, why: `The two energies add up to ${num(M, 5)}, and because the momenta are equal, they differ by ${num(diff, 4)}. So ${name} has ${num(E, 5)} MeV${ask === "motion" ? `, and ${num(E - m, 4)} of that is motion` : ask === "momentum" ? `, and p c = ${num(pc, 4)}` : ""}.` },
          wrong: ask === "energy" ? [
            { value: M / 2, why: "Half each is right only for equal twins. Here equal momenta give the heavier one more energy.", mistake: "one-part-only", work: [`${num(M, 5)} / 2 = ${num(M / 2, 5)} MeV`] },
            { value: E - m, why: "That is its energy of motion. Its mass comes on top.", mistake: "rest-energy", work: [`${num(E, 6)} − ${num(m, 5)} = ${num(E - m)}`] },
            { value: m + (M - m1 - m2) / 2, why: "You shared the energy of motion evenly. Then the momenta would not be equal.", mistake: "one-part-only", work: [`(${num(M, 5)} − ${num(m1, 5)}${m2 ? ` − ${num(m2, 5)}` : ""}) / 2 = ${num((M - m1 - m2) / 2)}`, `${num(m, 5)} + ${num((M - m1 - m2) / 2)} = ${num(m + (M - m1 - m2) / 2, 4)} MeV`] },
            { value: M - E, why: "That is what the other one carries.", mistake: "stopped-early", work: [`${num(M, 5)} − ${num(E, 5)} = ${num(M - E, 4)}`] },
          ] : ask === "motion" ? [
            { value: (M - m1 - m2) / 2, why: "You shared it evenly. But the momenta must be equal, and then the lighter one gets more of the motion.", mistake: "one-part-only", work: [`(${num(M, 5)} − ${num(m1, 5)}${m2 ? ` − ${num(m2, 5)}` : ""}) / 2 = ${num((M - m1 - m2) / 2)} MeV`] },
            { value: M - m1 - m2, why: "That is the motion of both together.", mistake: "one-part-only", work: [`${num(M, 5)} − ${num(m1, 5)}${m2 ? ` − ${num(m2, 5)}` : ""} = ${num(M - m1 - m2)} MeV`] },
            { value: E, why: "That is all its energy, with the mass in it.", mistake: "rest-energy", work: [`${num(E, 5)} MeV in all`] },
          ] : [
            { value: (M - m1 - m2) / 2, why: "That is half of the energy of motion. Momentum goes with squares.", mistake: "squares-not-sums", work: [`(${num(M, 5)} − ${num(m1, 5)}${m2 ? ` − ${num(m2, 5)}` : ""}) / 2 = ${num((M - m1 - m2) / 2)}`] },
            { value: Math.sqrt(Math.max(0, (M * M) / 4 - m1 * m1)) || M / 2, why: "You gave each of them half of the energy. That is right only for equal twins.", mistake: "one-part-only", work: [`E = ${num(M / 2, 5)} MeV for each`] },
            { value: E - m, why: "That is the energy of motion. Momentum goes with squares.", mistake: "squares-not-sums", work: [`${num(E, 6)} − ${num(m, 5)} = ${num(E - m)}`] },
            { value: M - m1 - m2, why: "That is the energy of motion of both together. Momentum goes with squares.", mistake: "squares-not-sums", work: [`${num(M, 5)} − ${num(m1, 5)}${m2 ? ` − ${num(m2, 5)}` : ""} = ${num(M - m1 - m2)}`] },
          ],
          typed: { unit: "MeV", hint: "The momenta are equal, so E₁² − m₁² = E₂² − m₂². And E₁ + E₂ is known. Use E₁² − E₂² = (E₁ + E₂)(E₁ − E₂)." },
          solution: [
            `Leave out c. The momenta are equal and opposite, so E₁² − m₁² = E₂² − m₂². That means E₁² − E₂² = m₁² − m₂².`,
            `The left side is (E₁ + E₂)(E₁ − E₂), and E₁ + E₂ = ${num(M, 5)}. So the energies differ by ${m2 ? `(${num(m1, 5)}² − ${num(m2, 5)}²)` : `${num(m1, 5)}²`} / ${num(M, 5)} = ${num(diff, 5)} MeV, and the heavier one has more.`,
            `Sum and difference are known. The heavier one has (${num(M, 5)} + ${num(diff, 5)}) / 2 = ${num(E1, 5)} MeV, and the lighter one ${num(E2, 5)}.`,
            ...(ask === "motion" ? [`Of the ${num(E, 5)} MeV of ${name}, ${num(m, 5)} are its mass. ${num(E, 6)} − ${num(m, 5)} = ${num(E - m)} MeV are motion.`] : ask === "momentum" ? [`p c = √(${num(E1, 5)}² − ${num(m1, 5)}²) = ${num(pc)} MeV, for both alike.`] : []),
          ],
          sense: ask === "energy" ? `The lighter one has less energy in all, but more of the motion.` : ask === "motion" ? `Of ${num(M - m1 - m2)} MeV of motion in all, the heavier one gets ${num(E1 - m1, 2)} and the lighter one ${num(E2 - m2)}.` : "Both have the same momentum, whatever their masses. Without that the total could not stay zero.",
          // Try momenta until the two energies add up to the mass that was there.
          proof: () => { const q = solve((x) => Math.hypot(x, m1) + Math.hypot(x, m2) - M, 0, M); return ask === "energy" ? Math.hypot(q, m) : ask === "motion" ? Math.hypot(q, m) - m : q; },
        };
      }
      const m = 0.938;
      if (kind === 1) {
        const E = r.pick([10, 12, 20, 25, 30, 50, 70, 100, 150, 200, 400, 450, 800, 1000, 7000]), free = Math.sqrt(2 * m * m + 2 * E * m), who = r.pick(["A proton", "An antiproton"]);
        return {
          question: `${who} with ${num(E)} GeV in all hits a proton at rest. Each has m c² = 0.938 GeV. Suppose everything stuck together in one lump. How large would the mass of the lump be, as M c² in GeV? This is all that new particles can be made of.`,
          right: { value: free, why: `All the energy is ${num(E + m, 6)} GeV, but the lump flies on with the whole momentum. M² = E² − p² gives √(2 × 0.938² + 2 × ${num(E)} × 0.938) = ${num(free)} GeV.` },
          wrong: [
            { value: E + m, why: "That would be right if the lump stood still. But it must carry on the momentum, and most of the energy is tied up in its flight.", mistake: "one-part-only", work: [`${num(E)} + 0.938 = ${num(E + m, 4)} GeV`] },
            { value: 2 * m, why: "That is only the mass of the two protons. The motion can turn into mass as well.", mistake: "mass-is-stuff", work: ["0.938 + 0.938 = 1.876 GeV"] },
            { value: free * free, why: "That is M². The root is still missing.", mistake: "power-left-out", work: [`2 × 0.938² + 2 × ${num(E)} × 0.938 = ${num(free * free)}`] },
            { value: 2 * E, why: "That is for two beams that meet head-on. Here one of the two is at rest.", mistake: "one-part-only", work: [`2 × ${num(E)} = ${num(2 * E)} GeV`] },
          ],
          typed: { unit: "GeV", hint: "Total energy and total momentum are known. The lump has M² = E² − p², in units with c = 1. For the fast proton p² = E² − m²." },
          solution: [
            `Leave out c. Before the crash the energy is ${num(E)} + 0.938, and the momentum is that of the fast proton, p² = ${num(E)}² − 0.938².`,
            `The lump has the same energy and the same momentum. So M² = (${num(E)} + 0.938)² − (${num(E)}² − 0.938²).`,
            `Multiply out. The ${num(E)}² cancels: M² = 2 × ${num(E)} × 0.938 + 2 × 0.938² = ${num(free * free, 4)}.`,
            `M = ${num(free)} GeV.`,
          ],
          sense: `Two beams of ${num(E)} GeV head-on would have ${num(2 * E)} GeV free. That is why colliders are built.`,
          // Ride along with the point in the middle: there both come equally fast, and all their energy is free.
          proof: () => { const V = solve((u) => { const p = Math.sqrt(E * E - m * m); return (p - u * E) / S(u) - (m * u) / S(u); }, 0, 0.99999999); const p = Math.sqrt(E * E - m * m); return (E - V * p + m) / S(V); },
        };
      }
      const [goal, M] = r.pick([["a pair of protons, one an antiproton, on top of the two that are there", 4 * m], ["something of 10 GeV in all", 10], ["a lump of 20 GeV", 20], ["a lump of 30 GeV", 30], ["the 91 GeV of a Z particle", 91], ["the 125 GeV of a Higgs particle", 125], ["a lump of 200 GeV", 200], ["the 346 GeV of two top quarks", 346], ["the 1,960 GeV of an older collider", 1960], ["the 13,600 GeV of the largest collider", 13600], ["something of 14 GeV in all", 14], ["a lump of 60 GeV", 60], ["a lump of 1,000 GeV", 1000], ["a lump of 5,000 GeV", 5000]] as const), mover = r.pick(["proton", "antiproton"]), E = (M * M - 2 * m * m) / (2 * m), collider = r.chance(0.5);
      return collider ? {
        question: `A ring lets protons and antiprotons meet head-on with equal energies, to have M c² = ${num(M, 4)} GeV free. Instead one could shoot one beam at protons at rest (0.938 GeV). How many times the energy of one of the two beams would its particles need?`,
        right: { value: E / (M / 2), why: `Head-on ${num(M / 2, 4)} GeV for each are enough. On a target at rest it takes ${num(E, 4)} GeV, because the lump has to fly on. That is ${num(E / (M / 2))} times as much.` },
        wrong: [
          { value: 2, why: "One beam does have to bring the energy of two. But it also brings momentum, and to carry it on takes far more.", mistake: "one-part-only", work: [`${num(M, 4)} / ${num(M / 2, 4)} = 2`] },
          { value: E, why: "That is the energy itself, in GeV. Compare it with one of the two beams.", mistake: "stopped-early", work: [`(${num(M, 4)}² − 2 × 0.938²) / (2 × 0.938) = ${num(E)}`] },
          { value: E / M, why: "You compared with both beams together. One of them has only half of that.", mistake: "one-part-only", work: [`${num(E, 4)} / ${num(M, 4)} = ${num(E / M)}`] },
        ],
        typed: { unit: "times", hint: "For the target at rest: M² = 2 E m + 2 m², with c = 1. Solve for E, then compare with one beam." },
        solution: [`Head-on with equal beams the momenta cancel. All the energy is free, so each particle needs ${num(M, 4)} / 2 = ${num(M / 2, 4)} GeV.`, `On a target at rest: M² = (E + m)² − p², and p² = E² − m². So M² = 2 E m + 2 m².`, `E = (${num(M, 4)}² − 2 × 0.938²) / (2 × 0.938) = ${num(E, 4)} GeV.`, `Compared with one beam: ${num(E, 4)} / ${num(M / 2, 4)} = ${num(E / (M / 2))} times.`],
        sense: "This number grows in step with the goal. For ten times the mass it is ten times as large, and that is why colliders are built.",
        proof: () => solve((e) => { const p = Math.sqrt(e * e - m * m), u = p / (e + m); return (e - u * p + m) / S(u) - M; }, m * 1.0001, 1e9) / (M / 2),
      } : {
        question: `A beam of ${mover}s is shot at protons at rest, 0.938 GeV each. The crash is to make ${goal}, so M c² must be ${num(M, 4)} GeV. How much energy must each ${mover} in the beam have in all, in GeV?`,
        right: { value: E, why: `M² = 2 E m + 2 m² with c = 1. So E = (${num(M, 4)}² − 2 × 0.938²) / (2 × 0.938) = ${num(E)} GeV.` },
        wrong: [
          { value: M - m, why: "The energies do add up so. But then nothing is left for the flight, and the lump has to carry on the momentum.", mistake: "one-part-only", work: [`${num(M, 4)} − 0.938 = ${num(M - m, 4)} GeV`] },
          { value: M / 2, why: "That is enough for two beams that meet head-on. Here one side is at rest.", mistake: "one-part-only", work: [`${num(M, 4)} / 2 = ${num(M / 2, 4)} GeV`] },
          { value: (M * M) / m, why: "The 2 is missing. In (E + m)² the piece 2 E m comes up twice.", mistake: "power-left-out", work: [`${num(M, 4)}² / 0.938 = ${num((M * M) / m)} GeV`] },
        ],
        typed: { unit: "GeV", hint: "The lump has M² = (E + m)² − p², with p² = E² − m² for the beam. Multiply out, and E² cancels." },
        solution: [`The lump takes over all the energy, E + m, and all the momentum p of the beam.`, `So M² = (E + m)² − p². For the beam p² = E² − m².`, `Multiply out, and E² cancels: M² = 2 E m + 2 m².`, `E = (${num(M, 4)}² − 2 × 0.938²) / (2 × 0.938) = ${num(E)} GeV.`],
        sense: M < 4 ? "A machine in Berkeley was built for just this, with a little over 6 GeV of motion for each proton. In 1955 it found the antiproton." : `Head-on, two beams of ${num(M / 2, 4)} GeV would do.`,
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
      solution: ["Go through the motions. Gliding steadily and straight: a ball that you let go glides along beside you. Nothing shows, at any speed.", "Spinning: the ball flies straight on, and the ship turns around it. So it drifts away to the wall.", "The principle hides only the first kind. So the spin can be found out, and the speed cannot."],
      sense: "You would feel it yourself. In a ship that spins, your feet are pressed against the outer wall.",
    },
    // At 80% of light speed clocks run slow by 5/3. A trip takes 10 years by Earth clocks.
    cq2my7: {
      idea: "traveling-twin", level: 1,
      typed: [
        { value: 50 / 3, why: "You multiplied by 5/3. Then the traveler would come home older than everyone else. The clock that travels is the slow one.", mistake: "upside-down", work: ["10 × 5/3 = 16.7 years"] },
        { value: 10, why: "That is the time on the Earth. The clock on board does not keep up with it.", mistake: "one-time-for-all", work: ["10 years for both"] },
        { value: 3.6, why: "You used 1 − 0.8² itself. The root of it is missing.", mistake: "power-left-out", work: ["1 − 0.64 = 0.36", "10 × 0.36 = 3.6 years"] },
        { value: 2, why: "You took the 80% away from the time. It is the square of the speed that is taken from 1, and then comes the root.", mistake: "power-left-out", work: ["10 × (1 − 0.8) = 2 years"] },
      ],
      solution: ["Slow by 5/3 means: while the clocks at home count 5, the clock on board counts 3.", "So the years at home have to be divided by 5/3, and that is the same as times 3/5.", "10 × 3 / 5 = 6 years."],
      sense: "It must be less than 10. The counting of the birthday flashes in the lesson gives 6 as well.",
    },
    // A ship passes us at 0.5 of light speed and fires a probe forward at 0.6.
    "8wq398": {
      idea: "adding-speeds", level: 1,
      typed: [
        { value: 1.1, why: "You added them plainly, and that is faster than light. The clocks and rulers on board are not ours.", mistake: "plain-adding", work: ["0.6 + 0.5 = 1.1"] },
        { value: 0.6, why: "That is what the crew measures. For us the probe also has the ship's motion.", mistake: "one-part-only", work: ["0.6, as on board"] },
        { value: 1.43, why: "You multiplied by 1.3. It has to be divided by it.", mistake: "upside-down", work: ["1.1 × 1.3 = 1.43"] },
        { value: 0.143, why: "You took one from the other. That is for a probe fired backward.", mistake: "wrong-way", work: ["(0.6 − 0.5) / (1 − 0.3) = 0.143"] },
      ],
      solution: ["Both speeds point forward, so both are plus. On top stands 0.6 + 0.5 = 1.1.", "Below stands 1 plus their product: 1 + 0.6 × 0.5 = 1.3.", "1.1 / 1.3 = 0.846 of light speed."],
      sense: "It is faster than the ship and faster than 0.6, and it stays below 1.",
    },
    // The ship flies at speed v, and the crew shines a light straight across it.
    d5yz2x: {
      idea: "to-the-side", level: 2, options: [{ mistake: "one-time-for-all", work: ["Across still 1, as on board", "Along v, so √(1 + v²) in all, more than 1"] }, { mistake: "one-part-only", work: ["Across √(1 − v²), and nothing else"] }, null],
      solution: ["Split the motion of the light into two parts, as we see it.", "Along the flight it keeps up with the ship: v.", "Across, everything on board goes in slow motion for us: 1 × √(1 − v²).", "The two stand at a right angle, so square and add: v² + (1 − v²) = 1. The root of 1 is 1."],
      sense: "It has to come out so, for light has one speed for everybody. Only the direction is another one for us.",
    },
    // An electron is already at 99.99% of light speed. You double its energy.
    "3d29lh": {
      idea: "push-without-end", level: 2, options: [{ mistake: "speed-tells-all" }, null, { mistake: "speed-tells-all" }],
      solution: ["All the energy is m c²/√(1 − v²/c²). Double the energy means: the root becomes half as large.", "Half the root means a quarter of 1 − v²/c². And close to light speed this is about twice the gap that is left.", "So the gap shrinks to a quarter: from 0.01% to 0.0025%.", "The speed goes from 99.99% to 99.9975%. The momentum, meanwhile, has doubled."],
      sense: "There was only 0.01% left to gain, so the speed could not have grown by more than that.",
    },
    // Two lumps, 1 kg each, meet head-on, each at 0.6 of light speed.
    "146xbzw": {
      idea: "heat-has-mass", level: 2,
      typed: [
        { value: 2, why: "You counted the clay. But their motion has become heat inside the lump, and heat has mass.", mistake: "mass-is-stuff", work: ["1 + 1 = 2 kg"] },
        { value: 1.25, why: "That is what one lump brings. There are two of them.", mistake: "one-part-only", work: ["1 / 0.8 = 1.25 kg"] },
        { value: 1.6, why: "You multiplied by the root. The energy of the motion comes on top, so the lump must have more than 2 kg.", mistake: "upside-down", work: ["2 × 0.8 = 1.6 kg"] },
        { value: 0.5, why: "That is the mass of the heat alone. The two kilograms of clay are there as well.", mistake: "stopped-early", work: ["2.5 − 2 = 0.5 kg"] },
        { value: 3.125, why: "You divided by 1 − v²/c², which is 0.64. It is the root, 0.8, that belongs there.", mistake: "power-left-out", work: ["2 / 0.64 = 3.125 kg"] },
      ],
      solution: ["They come from opposite sides, equally fast, so the momenta cancel, and the big lump stands still.", "Then its mass is all the energy that came in, divided by c².", "Each lump brings m/√(1 − v²/c²) = 1 / 0.8 = 1.25 kg, with its motion included.", "Two of them make 2.5 kg. Two kilograms are clay, and half a kilogram is heat."],
      sense: "More than 2 kg, because nothing escaped. If the lump cools down, half a kilogram of heat leaves, and 2 kg stay.",
    },
    // How many joules are in 1 kg of matter?
    bo0212: {
      idea: "weigh-first", level: 1,
      typed: [
        { value: 3, why: "You used c and forgot to square the 3. In 3 × 10⁸ both the 3 and the power of ten get squared.", mistake: "power-left-out", work: ["(3 × 10⁸)² taken as 3 × 10¹⁶"] },
        { value: 4.5, why: "The ½ belongs to ½ m v², the energy of slow motion. In E = m c² there is none.", mistake: "speed-tells-all", work: ["½ × 1 × 9 × 10¹⁶"] },
        { value: 9e16, why: "The size is right. But the 10¹⁶ is in the unit already, so only the number in front of it is asked for.", mistake: "lost-units", work: ["1 × (300,000,000)² = 9 × 10¹⁶"] },
        { value: 6, why: "You doubled the 3. A square is the number times itself.", mistake: "power-left-out", work: ["3 × 2 = 6"] },
      ],
      solution: ["E = m c². The mass is 1 kg.", "c² = 300,000,000 × 300,000,000. That is 3 × 3 = 9, with 8 + 8 = 16 zeros behind it.", "So E = 1 × 9 × 10¹⁶ J, and in units of 10¹⁶ J it is 9."],
      sense: "All the gasoline of a car's whole life, some 20,000 liters, gives less than 10¹² J. That is about a hundred thousand times less.",
    },
    // The Sun shines by turning hydrogen into helium. Where does the light's energy come from?
    "31bhq7": {
      idea: "weigh-first", level: 1, options: [null, { mistake: "mass-is-stuff" }, { mistake: "energy-from-nothing" }],
      solution: ["Something shines, so something else must have become less. Weigh what goes in, and weigh what comes out.", "Four hydrogen nuclei go in, and one helium nucleus comes out. The helium has about 0.7% less mass.", "That missing mass, times c², is the energy. It leaves as light and heat."],
      sense: "A Sun that burned like coal would last only some thousands of years. With 0.7% of its hydrogen it can go on for billions.",
    },
    // A neutral kaon at rest has 498 MeV. It breaks into two pions of 140 MeV each.
    "12rv9q6": {
      idea: "one-line", level: 2,
      typed: [
        { value: 249, why: "That is all the energy of each pion. 140 of it are its own mass, and only the rest is motion.", mistake: "rest-energy", work: ["498 / 2 = 249 MeV"] },
        { value: 218, why: "That is the energy of motion of both pions together. Each gets half.", mistake: "one-part-only", work: ["498 − 280 = 218 MeV"] },
        { value: 140, why: "That is the energy that a pion has at rest. The question is what it gets on top of that.", mistake: "rest-energy", work: ["m c² = 140 MeV"] },
        { value: 179, why: "You took off the mass of one pion only. Both have to be made from the 498.", mistake: "one-part-only", work: ["(498 − 140) / 2 = 179 MeV"] },
      ],
      solution: ["The kaon was at rest, so the pions fly off back to back with equal momenta. They are alike, so each takes half of the energy: 498 / 2 = 249 MeV.", "Of its 249 MeV each pion needs 140 for its own mass.", "The rest is motion: 249 − 140 = 109 MeV."],
      sense: "Check the sum: 2 × 140 + 2 × 109 = 498. Nothing is missing.",
    },
    // To make new heavy particles, physicists smash two beams into each other head-on.
    "9m08wt": {
      idea: "one-line", level: 2, options: [null, { mistake: "plain-adding" }, { mistake: "energy-from-nothing" }],
      solution: ["Look at the momentum before the crash. One beam on a block: there is a lot of it, all forward.", "Momentum stays. So everything after the crash must go on flying forward, and flying takes energy. That part cannot become mass.", "Two equal beams head-on: the momenta cancel. The new particle may stand still, and all of the energy is free to become its mass."],
      sense: "It is like two cars that meet head-on and one that hits a parked car. In the first case everything stops, and in the second the wreck slides on.",
    },
  },
};
