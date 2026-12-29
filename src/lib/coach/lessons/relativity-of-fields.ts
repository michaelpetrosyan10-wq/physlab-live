import { fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, plus, round } from "../write";

const { sqrt, abs, PI } = Math;
/** √(1 − v²), with v as a share of the speed of light. */
const rootAt = (v: number) => sqrt(1 - v * v);

const mistakes: Mistake[] = [
  {
    id: "wrong-clock", habit: "viewpoint", name: "Used the wrong clock",
    thinking: "You used a time without asking whose clock it came from. With cars and airplanes you never need to ask, because all the clocks agree. Here there are two, yours and the one the moving object carries, and they don't.",
    why: [
      "Muons are made high up in the air, and by their own clock they live about two millionths of a second. Even at the speed of light that's only enough for 660 m. But they make it down to us, through 10 km of air, because by our clock they live much longer.",
      "So there are two different questions. How much of our distance does it cover in one of our seconds? That always stays below light speed. How much of our distance does it cover in one second of its own? That has no upper limit. Only the second one gives a package, because everyone agrees on what the object's own clock shows.",
    ],
    fix: "For the four-velocity, divide your distance and your time by the time on the object's own clock. For an ordinary speed, or a distance in your laboratory, stick with your own clock and ruler from start to finish.",
    always: "Four-velocity: my meters and my seconds, per second on its own clock.",
  },
  {
    id: "forgot-root", habit: "part", name: "Left out the root",
    thinking: "You mixed the two numbers correctly and stopped there. That's how we've always done it for trains and rivers, and for slow things you'd never notice that a step is missing.",
    why: [
      "Here's a case you can check. Someone flies past at 0.6 of light speed, so when your clock shows 10 seconds, they're 6 light-seconds away. Mixing gives 10 − 0.6 × 6 = 6.4. But their clock shows 8, and experiments with fast particles confirm it. You only get 8 if you divide: 6.4 / 0.8.",
      "The invariant says the same. 10² − 6² is 64, which is 8². With 6.4, the two of you wouldn't agree on it.",
    ],
    fix: "Mix first: this part minus v times its partner. Then divide by √(1 − v²). You need that for the time part and for the space part.",
    always: "Mix first, then divide by the root.",
  },
  {
    id: "plus-for-minus", habit: "adding", name: "Added where you had to subtract",
    thinking: "You had two parts that belong together, so you added their products or their squares, as you would for the long side of a triangle. In ordinary space that's exactly right.",
    why: [
      "Send off a flash of light. After 5 seconds it's 5 light-seconds away. Someone flying after it at 0.6 of light speed finds 2.5 and 2.5 instead. If you add the squares, you get 50 and they get 12.5. If you subtract them, you both get 0.",
      "When you turn a stick on a sheet of paper, one part grows while the other shrinks, so the sum of the squares can stay the same. For that flash of light, both parts shrank together. Then the sum can't stay the same, but the difference can.",
    ],
    fix: "Multiply the time parts, then subtract the products of the space parts. The only plus signs are between the space parts themselves.",
    always: "Time times time, minus space times space.",
  },
  {
    id: "root-without-square", habit: "scaling", name: "Lost a square under the root",
    thinking: "√(1 − v) looks so much like √(1 − v²) that the little 2 is easy to lose. It's just as easy to subtract two numbers when it should be their squares. The answer still looks reasonable, so nothing warns you.",
    why: [
      "In 1971 very good clocks were flown around the world in airplanes, at less than a millionth of light speed. Without the square they would have been off by several hundredths of a second. The real difference was about a ten-millionth of a second, and it's the square that makes it so small.",
      "Without the square, the direction would matter too. Fly at −0.6 instead of 0.6, and √(1 − v) is more than 1, so a clock would run slow on the way out and fast on the way home. Squaring gets rid of the sign, as it should.",
    ],
    fix: "Say it out loud as you write: one, minus v times v, and then the root of all that.",
    always: "Square v first, then subtract from 1, then take the root.",
  },
  {
    id: "only-new-mass", habit: "part", name: "Paid only for the new particles",
    thinking: "Energy turns into mass, so two new particles should cost two masses. You buy two things and pay for two things. There's a hidden cost here, and it's hard to spot because it isn't a particle.",
    why: [
      "Throw a snowball at another one that's lying on smooth ice. They stick together and slide away, and they have to, because momentum is conserved. So part of your energy goes into the sliding, and less is left for squashing the snow.",
      "With fast particles it's worse. To add a proton and an antiproton with a target at rest, the machine has to supply 6 masses' worth of energy. Only 2 of them become new matter, and the other 4 go into flying forward.",
    ],
    fix: "Let the invariant do the counting. Total energy squared minus total momentum squared is the same before and after.",
    always: "With a target at rest, much of the energy has to fly on.",
  },
  {
    id: "mixed-views", habit: "viewpoint", name: "Mixed two people's numbers",
    thinking: "Each number you used was right, but one belongs to you and the other to someone moving past. On paper they look alike, and nothing tells you whose they are.",
    why: [
      "Someone riding on a rod finds 3 units of charge on each of its 5 meters. It flies past you, and you find 5 units on each of 3 meters. You both count 15 in all. But if you take your 5 per meter and the rider's 5 meters, you get 25, a charge that nobody has ever counted.",
      "Anyone can work out an invariant, as long as all the numbers in the calculation come from the same person.",
    ],
    fix: "Make two columns, one for you and one for the other person. For each calculation, take all the numbers from one column.",
    always: "One calculation, one observer.",
  },
  {
    id: "charge-changes", habit: "names", name: "Let the charge itself change",
    thinking: "Lengths shrink, clocks run slow, energies grow. When so much changes with speed, you'd expect charge to change too. And the charge on each meter really does, so it's easy to take one for the other.",
    why: [
      "Heat a copper pan. Its light electrons speed up, while its heavy atoms hardly do. If charge grew with speed, every hot pan would be electrically charged, and your hair would stand on end at the stove.",
      "Watch a very fast train go by and count the people in it. The train is shorter for you, so they sit closer together, but nobody gets on or off. There are more people on each meter and the same number in all.",
    ],
    fix: "Keep two things apart: the charge, which you count, and the charge per meter or per cubic meter, which also needs a ruler.",
    always: "You count charge, so it stays. Density needs a ruler, so it changes.",
  },
  {
    id: "one-field-only", habit: "part", name: "Kept only one of the two fields",
    thinking: "Charges make an electric field and currents make a magnetic one. So it sounds like an either-or, as if the first should turn into the second when you start to run.",
    why: [
      "Put a charged comb on the table and run past it. For you its charge is moving, so there's a current and a magnetic field. But scraps of paper on the table are still pulled to the comb, and you see that too. The electric field hasn't gone away. It has even grown a little.",
      "It's like walking around a house. From one spot you see only the front, and a few steps later you see the front and the side together. It's one house, and how much you see of each depends on where you are.",
    ],
    fix: "Ask two questions each time. Is there charge for this person? Is there a current for this person? Each one makes its own field.",
    always: "Ask twice: any charge for me, any current for me?",
  },
  {
    id: "one-is-right", habit: "viewpoint", name: "Looked for the one who is right",
    thinking: "Two people tell different stories about the same thing. In daily life that usually means one of them missed something, and we tend to trust the one who's standing still.",
    why: [
      "In an airplane, coffee falls straight down into your cup. Seen from the ground, the same coffee is flying forward at 250 meters a second while it falls. Neither story is wrong, and in both of them the cup gets full.",
      "And who's standing still? The Earth itself travels around the Sun at 30 km a second. If you had to be at rest to be right, nobody on Earth would ever have been right.",
    ],
    fix: "Let each of them use the same laws with their own numbers. Then look at what they have to agree on: what a meter shows, whether a lamp lights, how many charges there are.",
    always: "Stories may differ. What happens may not.",
  },
  {
    id: "my-view-for-all", habit: "viewpoint", name: "Took your own view for everyone's",
    thinking: "You find no charge on the wire, no change in the air, or a certain density. It's true for you, so it feels like a plain fact that should be true for someone moving past as well.",
    why: [
      "Rain falls straight down on a bus stop. Drive a car through it, and the rain comes at your windshield. For the person at the bus stop it has no sideways motion, and for you it has a lot. A zero is a number like any other, and it can change.",
      "Slopes work the same way. The air is warmer in the south, and at no place does it change. If you drive south, your thermometer still climbs.",
    ],
    fix: "Put your numbers into the rule, zeros included. If the partner of a zero isn't zero, something will come out.",
    always: "My zero doesn't have to be your zero.",
  },
  {
    id: "all-directions-mix", habit: "direction", name: "Let every direction mix",
    thinking: "The other person is moving, and motion mixes the parts of a package. So it's natural to think that any motion mixes any part with the time part.",
    why: [
      "Hold a stick upright beside a fast track. For people flying past it's just as long as it is for you, because only lengths along the motion shrink. Time works the same way. It mixes with distance along the motion, and distances at right angles to it are left alone.",
      "The parts of A and of j behave like the parts of a distance. If the arrow is at right angles to the motion, its part along the motion is zero, so there's nothing to mix in.",
    ],
    fix: "Split the arrow into its part along the motion and the rest. Only the part along the motion goes into the rule, together with the time part.",
    always: "Only the part along the motion mixes.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost a sign",
    thinking: "There are a lot of minus signs here: in the mixing rule, in the product, in the four-gradient. It's easy to lose one, and the size of the answer looks fine without it.",
    why: [
      "Test it with something you know. If you drive toward the warm end of the road, it has to get warmer. If your formula says colder, there's a sign missing.",
      "Or take an object flying along beside the runner. For the runner it's at rest, so its momentum has to come out as zero: p − v E, with p = v E. With a plus there, it would race away from someone who's keeping pace with it.",
    ],
    fix: "Before you trust a sign, try it on a case where you already know the direction.",
    always: "Check the sign with a case you've seen yourself.",
  },
  {
    id: "part-of-package", habit: "part", name: "Trusted one part alone",
    thinking: "You had one part of the whole right in front of you: just the time part, one of several particles, the plus charge, or the change that comes from moving. You used it correctly, and nothing about it told you there was more. Or the parts looked so alike that you took them for one number.",
    why: [
      "\"The tower is 3 km north of here.\" Turn the map a little, and it's 2.9 km north and 0.8 km east. So that sentence was true only for one way of holding the map. \"The tower is 3 km away\" is true however you hold it.",
      "The time part is like that north. Someone moving past holds the map of space and time a different way, so the parts mix. Only whole packages and full products stay true.",
      "Sums are like that too. A wire has plus and minus charge in it, a collision has two particles, a thermometer reading can change with time and with place. Each part is true by itself, but the rule holds only for all of them together.",
    ],
    fix: "Ask what else belongs to it: the other parts of the package, the other particle, the other charge. A law needs whole packages on both sides, or a full product that equals a number.",
    always: "What else belongs to it? Only whole packages and full sums obey the rules.",
  },
  {
    id: "short-is-deep", habit: "cause", name: "Took short for deep or for easy",
    thinking: "Great laws are often short, and this one would fit on a stamp. So it seems that being short is what makes it great, or that it should at least save you some work.",
    why: [
      "In your phone a long number hides behind one name. Calling got quicker, but the number has as many digits as before, and the person didn't become more important.",
      "To use the short line on a real coil, you have to open it up again into four equations with slopes in four directions. What it does show at a glance is something else: there's a package on both sides, so it holds for everyone who moves steadily.",
    ],
    fix: "Don't ask how short it is. Ask whether it stays true when somebody moves past.",
    always: "What matters isn't how short a law is, but who it's true for.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and it took some work to get there. But it's a number from partway through, or the partner of the one you were asked for.",
    why: [
      "The invariant of a group of particles might be 16. That's the mass squared, so the mass is 4. Or the time part might be 1.25, when the question was about the space part.",
      "In matching units, a time, a place, an energy and a momentum are all plain numbers of about the same size. So the unit won't warn you. Only the words of the question will.",
    ],
    fix: "Give your number a name, such as \"the new voltage\", and compare it with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers, but you multiplied where you should divide, or used one rule in place of another. When the root is less than 1, it's easy to miss that the answer went the wrong way.",
    why: [
      "Ask which way it has to go. A rod flying past is shorter, so its charge is packed closer together, and there must be more on each meter. If you find less, flip the division.",
      "The root is always less than 1. Dividing by it makes a number grow, which is right for the energy of a moving object, for our time and for a density. Multiplying by it makes a number shrink, which is right for a length.",
    ],
    fix: "First say whether the answer has to be larger or smaller than the number you started with. Then calculate.",
    always: "First say larger or smaller, then calculate.",
  },
];

/** What someone who moves past at speed v makes of a time part and a space part: many tiny changes of speed, one after the other, each so small that no root is needed. */
const mixed = (time: number, space: number, v: number): [number, number] => {
  const steps = 20000, small = Math.log((1 + v) / (1 - v)) / 2 / steps;
  let t = time, x = space;
  for (let i = 0; i < steps; i++) { const old = t; t -= small * x; x -= small * old; }
  return [t, x];
};
/** Mass of a crowd of particles, given as energy and momentum. Fly along with it: try speeds until all the momenta together are zero, then add up the energies found there. */
const crowdAtRest = (crowd: [E: number, p: number][]): number => {
  const seen = (v: number) => crowd.reduce(([e, m], [E, p]) => [e + (E - v * p) / rootAt(v), m + (p - v * E) / rootAt(v)], [0, 0]);
  return seen(solve((v) => seen(v)[1], -1 + 1e-9, 1 - 1e-9))[0];
};
/** Speeds with a round root first, then others. */
const SPEEDS = [0.6, 0.8, 0.28, 0.96, 0.6, 0.8, 0.5, 0.7, 0.9, 0.4] as const;
/** A number on the way to the answer keeps one digit more, so that the next line comes out as it is written. */
const mid = (x: number) => num(x, 4);
/** The other person finds nearly what you find. Then somebody who changes nothing would be right by accident. */
const unchanged = (a: number, b: number) => abs(a - b) <= 0.06 * Math.max(abs(a), abs(b));
/** "(−3)" inside a product, "3" as it is. */
const inside = (x: number) => (x < 0 ? `(${mid(x)})` : mid(x));

const ideas: Idea[] = [
  {
    id: "packages", name: "Four numbers that travel together",
    spot: "You're given time and place, energy and momentum, or a four-velocity for one person, and asked what somebody else finds, or how far something gets by its own clock.",
    teach: [
      "A truck driver keeps a log. For every hour on his own watch he writes down two numbers: how far he's come according to the road signs, and how much time has passed on the clocks along the road. For a truck the second number is always 1 hour, but for something nearly as fast as light it isn't. In one hour of its own, 1.25 hours might go by along the road, and it might get 0.75 light-hours farther. Those two numbers are its four-velocity.",
      "Notice that the distance has no upper limit. At 0.96 of light speed it's already 3.43. That doesn't break any law, because we divided our distance by its time. Our distance divided by our time is still 0.96.",
      "Now square them and subtract: 1.25² − 0.75² = 1. You get 1 at any speed. You have to, because for someone riding along the pair is 1 and 0, and the product is the same for everybody.",
      "That's what a package is good for. Once you know what one person finds, the mixing rule or the product tells you what another one finds. You never have to go back and ask what happened.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "A traveler leaves you at 0.5 of light speed. When the clock on board reads 1 year, the ship is 0.58 light-years away from you. Now set the speed to 0.8. When its clock reads 1 year, will it be less than 1 light-year away, or more?",
      saw: "It's 1.33 light-years away, and your own clock reads 1.67 years. Those two numbers are the four-velocity at 0.8. Nothing outran light, because 1.33 / 1.67 is still 0.8. And at every speed the point lies on the same curve, where your time squared minus the distance squared is 1.",
    },
    plan: [
      "Write down the pair for one person: time part and space part.",
      "Work out the root √(1 − v²) first.",
      "Mix: this part minus v times its partner. Then divide by the root.",
      "Or use the product: time times time, minus space times space, is the same for both.",
      "Check with someone riding along: nothing moves for them, so the space part is 0.",
    ],
    say: {
      ask: "Nothing goes faster than light. So how can the space part of a four-velocity be 3?",
      points: ["Ordinary speed is our distance divided by our time", "The four-velocity divides our distance by the time on the object's own clock", "That clock runs slow, so little time passes on it", "So it can cover more than one light-second in each of its own seconds"],
      model: "It isn't a speed in the usual sense. Speed is our distance divided by our time, and that stays below 1. For the four-velocity I divide our distance by the time that passes on the object's own clock. That clock runs slow, so it can cover a lot of our distance in one of its own seconds. We do it this way because everybody agrees on what that clock shows, so the result is a real package.",
    },
    step: "Divide by its own clock",
    before: { lesson: "space-time", what: "how place and time mix for someone who moves past" },
    make: (r, level): Made | null => {
      const v = r.pick(SPEEDS), q = rootAt(v), root = `The root: √(1 − ${v}²) = √${num(1 - v * v)} = ${mid(q)}.`;
      if (level === 1) {
        const kind = r.int(1, 3), thing = r.pick(["proton", "electron", "muon", "spaceship", "space probe"]);
        if (kind === 1) {
          const space = r.chance(0.6), value = space ? v / q : 1 / q;
          return {
            question: `${capital(an(thing))} flies past you at ${v} of light speed. ${space ? "What is the space part of its four-velocity?" : "What is the time part of its four-velocity? That's how many of your seconds go by while its own clock ticks one."}`,
            right: { value, why: `The root is ${mid(q)}, and ${space ? num(v) : 1} / ${mid(q)} = ${num(value)}.` },
            wrong: [
              { value: space ? v : 1, why: space ? "That's the ordinary speed, your distance divided by your time. Here you need the time on its own clock." : "Then its clock would run like yours. It's moving past you, so it runs slow.", mistake: space ? "wrong-clock" : "my-view-for-all" },
              { value: space ? v * q : q, why: "You multiplied by the root. Its clock runs slow, so more of your time and more of your distance fit into one of its seconds, not less.", mistake: "upside-down", work: [`${space ? v : 1} × ${mid(q)} = ${num(space ? v * q : q)}`] },
              { value: space ? 1 / q : v / q, why: space ? "That's the time part. The space part is the speed divided by the root." : "That's the space part. The time part is 1 divided by the root.", mistake: "stopped-early", work: [`${space ? 1 : v} / ${mid(q)} = ${num(space ? 1 / q : v / q)}`] },
              { value: (space ? v : 1) / sqrt(1 - v), why: `You took √(1 − ${v}). The speed has to be squared under the root.`, mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
            ],
            typed: { unit: space ? "light-seconds per second of its own" : "seconds", hint: `While its clock ticks one second, 1/√(1 − v²) seconds go by for you.` },
            solution: [root, `While its own clock ticks one second, 1 / ${mid(q)} = ${mid(1 / q)} seconds go by for you.`, ...(space ? [`In that time it gets ${v} × ${mid(1 / q)} = ${num(value)} light-seconds farther. That's the space part.`] : [])],
            sense: space ? `The time part is ${mid(1 / q)}, and ${mid(1 / q)}² − ${mid(value)}² gives 1, up to rounding.` : "It's always 1 or more. For slow things it's so close to 1 that nobody notices.",
            proof: () => mixed(1, 0, -v)[space ? 1 : 0],
          };
        }
        const [T, unit, word] = r.pick([[2, "year", "light-years"], [3, "year", "light-years"], [5, "year", "light-years"], [10, "year", "light-years"], [4, "month", "light-months"], [6, "month", "light-months"], [10, "day", "light-days"], [20, "day", "light-days"], [30, "minute", "light-minutes"], [15, "minute", "light-minutes"]] as const), who = r.pick(PEOPLE);
        const far = (T * v) / q;
        if (kind === 2) return {
          question: `${who} leaves the Earth at ${v} of light speed and flies for ${T} ${unit}s by the clock on board. How far is the ship from the Earth then, measured from the Earth?`,
          right: { value: far, why: `On the Earth ${T} / ${mid(q)} = ${mid(T / q)} ${unit}s go by, and in that time the ship gets ${v} × ${mid(T / q)} = ${num(far)} ${word} away.` },
          wrong: [
            { value: v * T, why: `You multiplied the speed by the time on board. The speed ${v} was measured with clocks and rulers on the Earth, and more time goes by there.`, mistake: "mixed-views", work: [`${v} × ${T} = ${num(v * T)}`] },
            { value: v * T * q, why: "You let less time go by on the Earth. It's the moving clock that runs slow.", mistake: "upside-down", work: [`${T} × ${mid(q)} = ${num(T * q)} ${unit}s`] },
            { value: T / q, why: `That's the time that goes by on the Earth, in ${unit}s. To get the distance, you still need the speed.`, mistake: "stopped-early", work: [`${T} / ${mid(q)} = ${mid(T / q)}`] },
            { value: (v * T) / sqrt(1 - v), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
          ],
          typed: { unit: word, hint: `How much time goes by on the Earth while the clock on board shows ${T} ${unit}s?` },
          solution: [root, `For the Earth, the clock on board runs slow. While it shows ${T} ${unit}s, ${T} / ${mid(q)} = ${mid(T / q)} ${unit}s go by there.`, `At ${v} of light speed the ship gets ${v} × ${mid(T / q)} = ${num(far)} ${word} away in that time.`],
          sense: `For each ${unit} on board, the ship gets ${mid(v / q)} ${word} farther. That's the space part of its four-velocity.`,
          proof: () => mixed(T, 0, -v)[1],
        };
        const t = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), own = t * q;
        return {
          question: `${who} flies past you at ${v} of light speed, and at that moment you both set your clocks to 0. When your own clocks show ${t} seconds, what do you find on the clock in ${who}'s ship?`,
          right: { value: own, why: `By then the ship is ${num(v * t)} light-seconds away, and (${t} − ${v} × ${num(v * t)}) / ${mid(q)} = ${num(own)}.` },
          wrong: [
            { value: t - v * v * t, why: "You mixed correctly but left out the last step. The mixture still has to be divided by the root.", mistake: "forgot-root", work: [`${t} − ${v} × ${num(v * t)} = ${num(t - v * v * t)}`] },
            { value: t / q, why: "You let the moving clock run fast. For you it runs slow.", mistake: "upside-down", work: [`${t} / ${mid(q)} = ${num(t / q)}`] },
            { value: t, why: "That's your own time. A clock that moves past you runs slow.", mistake: "my-view-for-all" },
            { value: t * sqrt(1 - v), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`${t} × √(1 − ${v}) = ${num(t * sqrt(1 - v))}`] },
          ],
          typed: { unit: "seconds", hint: `Where is the ship at ${t} seconds? Put its time and place into new t = (t − v x)/√(1 − v²).` },
          solution: [`After ${t} seconds the ship is ${v} × ${t} = ${num(v * t)} light-seconds away.`, `Put both into the rule: new t = (${t} − ${v} × ${num(v * t)}) / ${mid(q)} = ${num(t - v * v * t)} / ${mid(q)} = ${num(own)}.`],
          sense: `That's ${t} × ${mid(q)}, the moving clock that runs slow, so the mixing rule already contains it.`,
          // The clock on board marks off its own time. How much of it must pass until yours shows t?
          proof: () => solve((T0) => mixed(T0, 0, -v)[0] - t, 0, t),
        };
      }
      if (level === 2) {
        const kind = r.int(1, 3);
        if (kind === 1) {
          const [name, life, where] = r.pick([["A pion", 26, "in the beam of an accelerator"], ["A charged kaon", 12.4, "in the beam of an accelerator"], ["A lambda particle", 0.263, "away from a collision"], ["A short-lived kaon", 0.0895, "away from a collision"], ["A muon", 2197, "high up in the air"]] as const), w = r.pick([0.8, 0.9, 0.95, 0.98, 0.99]), k = rootAt(w), d = (0.3 * w * life) / k;
          return {
            question: `${name} lives ${num(life)} ns on average by its own clock. It flies ${where} at ${w} of light speed. How many meters does it travel on average? In 1 ns light goes 0.3 m.`,
            right: { value: d, why: `For us it lives ${num(life)} / ${mid(k)} = ${mid(life / k)} ns, and in each of those it goes ${num(0.3 * w)} m.` },
            wrong: [
              { value: 0.3 * w * life, why: "You combined the time on its own clock with a speed measured by our clocks. For us it lives longer.", mistake: "wrong-clock", work: [`${num(life)} × ${num(0.3 * w)} = ${num(round(0.3 * w * life))} m`] },
              { value: 0.3 * w * life * k, why: "You shortened its life. A moving clock runs slow, so for us it lives longer, not shorter.", mistake: "upside-down", work: [`${num(life)} × ${mid(k)} = ${num(life * k)} ns`] },
              { value: (0.3 * w * life) / sqrt(1 - w), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${w}) = ${mid(sqrt(1 - w))}`] },
              { value: life / k, why: "That's how long it lives for us, in ns. Now find how far it flies in that time.", mistake: "stopped-early", work: [`${num(life)} / ${mid(k)} = ${mid(life / k)} ns`] },
            ],
            typed: { unit: "m", hint: "How long does it live by our clocks? After that, use our clocks and our rulers for everything." },
            solution: [`The root: √(1 − ${w}²) = ${mid(k)}.`, `By our clocks it lives ${num(life)} / ${mid(k)} = ${mid(life / k)} ns.`, `At ${w} of light speed it goes ${w} × 0.3 = ${num(0.3 * w)} m in each ns.`, `${mid(life / k)} × ${num(0.3 * w)} = ${num(d)} m.`],
            sense: `If moving clocks didn't run slow, it would travel only ${num(round(0.3 * w * life))} m. People who build accelerators rely on that extra distance every day.`,
            // Seen by the particle: its life is short, but the road that rushes by is shortened.
            proof: () => 0.3 * w * life / solve((s) => mixed(s, 0, -w)[0] - 1, 0, 1),
          };
        }
        if (kind === 2) {
          const u = r.pick([0.5, 0.6, 0.75, 0.8, 1, 1.2, 1.5, 2, 2.4, 3, 4, 5]), speed = u / sqrt(1 + u * u), what = r.pick(["proton", "electron", "muon", "spaceship"]);
          return {
            question: `The space part of the four-velocity of ${an(what)} is ${u}, so it covers ${u} of our light-seconds in one second of its own. What is its ordinary speed, as a fraction of light speed?`,
            right: { value: speed, why: `The time part is √(1 + ${u}²) = ${mid(sqrt(1 + u * u))}, because time squared minus space squared is 1. The speed is ${u} / ${mid(sqrt(1 + u * u))} = ${num(speed)}.` },
            wrong: [
              { value: u, why: `That's measured with its own clock. Ordinary speed uses our clocks${u >= 1 ? ", and it has to stay below 1" : ""}.`, mistake: "wrong-clock" },
              { value: u / (1 + u), why: "You found the time part without squaring. It's the squares that differ by 1.", mistake: "root-without-square", work: [`${u} / (1 + ${u}) = ${num(u / (1 + u))}`] },
              { value: sqrt(1 + u * u), why: "That's the time part. To get the speed, divide the space part by it.", mistake: "stopped-early", work: [`√(1 + ${u}²) = ${mid(sqrt(1 + u * u))}`] },
              ...(u < 1 ? [{ value: u / sqrt(1 - u * u), why: `You treated ${u} as if it were the speed. Going backward needs a plus: the time part squared is 1 + ${u}².`, mistake: "upside-down", work: [`${u} / √(1 − ${u}²) = ${num(u / sqrt(1 - u * u))}`] }] : []),
            ],
            typed: { unit: "of light speed", hint: "The square of the time part minus the square of the space part is 1. And speed is our distance divided by our time." },
            solution: ["For every four-velocity, time part squared minus space part squared is 1.", `So the time part is √(1 + ${u}²) = ${mid(sqrt(1 + u * u))}. That's how many of our seconds go by for one of its own.`, `Our distance divided by our time is ${u} / ${mid(sqrt(1 + u * u))} = ${num(speed)}.`],
            sense: "It's below 1, as every ordinary speed has to be, no matter how large the space part is.",
            proof: () => solve((x) => mixed(1, 0, -x)[1] - u, 0, 0.999),
          };
        }
        const t = r.int(3, 12), x = r.not(-9, 9, [0]), w = r.pick([0.6, 0.8, 0.28, -0.6, -0.8, 0.5]), k = rootAt(w), wantT = r.chance(0.5), nt = (t - w * x) / k, nx = (x - w * t) / k, out = wantT ? nt : nx;
        if (abs(out) < 0.3 || abs(abs(nt) - abs(nx)) < 0.2 || abs(w * (wantT ? x : t)) < 0.5 || unchanged(out, wantT ? t : x)) return null;
        const [me, partner] = wantT ? [t, x] : [x, t];
        return {
          question: `For you a flash happens at time ${t} and at place ${num(x)}, in seconds and light-seconds. Someone moves past at speed ${num(w)}${w < 0 ? ", which means toward minus x" : ""}, and you both set time and place to 0 where you pass. ${wantT ? "At what time" : "At what place"} does this person find the flash?`,
          right: { value: out, why: `${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}, divided by the root ${mid(k)}.` },
          wrong: [
            { value: me - w * partner, why: "You mixed correctly but didn't divide by the root.", mistake: "forgot-root", work: [`${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}`] },
            { value: (me + w * partner) / k, why: "A sign got lost. The rule subtracts v times the partner.", mistake: "lost-direction", work: [`(${num(me)} + ${inside(w)} × ${inside(partner)}) / ${mid(k)} = ${num((me + w * partner) / k)}`] },
            { value: me, why: "That's your own number. For someone who moves past, time and place mix.", mistake: "my-view-for-all" },
            { value: wantT ? nx : nt, why: `That's the ${wantT ? "place" : "time"}. The question asks for the ${wantT ? "time" : "place"}.`, mistake: "stopped-early" },
          ].filter((m) => abs(m.value) > 0.05),
          typed: { unit: wantT ? "seconds" : "light-seconds", hint: wantT ? "new t = (t − v x)/√(1 − v²). Watch the signs of v and x." : "new x = (x − v t)/√(1 − v²). Watch the signs of v and x." },
          solution: [`The root: √(1 − ${num(abs(w))}²) = ${mid(k)}.`, wantT ? `Some of the distance gets mixed into the time: ${t} − ${inside(w)} × ${inside(x)} = ${num(t - w * x)}.` : `Some of the time gets mixed into the place: ${num(x)} − ${inside(w)} × ${t} = ${num(x - w * t)}.`, `Divide by the root: ${num(me - w * partner)} / ${mid(k)} = ${num(out)}.`],
          sense: `Check with the product: ${t}² − ${inside(x)}² = ${num(t * t - x * x)}, and the other person's ${mid(nt)}² − ${inside(nx)}² gives the same, up to rounding.`,
          proof: () => mixed(t, x, w)[wantT ? 0 : 1],
        };
      }
      if (r.chance(0.55)) {
        const [E, p, m] = r.pick([[5, 3, 4], [5, 4, 3], [13, 5, 12], [13, 12, 5], [10, 6, 8], [10, 8, 6], [17, 8, 15], [25, 24, 7], [4, 4, 0], [6, 6, 0], [9, 9, 0]] as const), chase = r.chance(0.5), sign = chase ? 1 : -1, k = q, other = (E - sign * v * p) / k, light = m === 0;
        if (unchanged(other, E)) return null;
        const what = light ? "A flash of light" : `A particle of mass ${m}`;
        return {
          question: `${what} has energy ${E} and momentum ${p} for you, in matching units. A ship flies ${chase ? "after it, in the same direction," : "toward it"} at ${v} of light speed. What energy does the crew find?`,
          right: { value: other, why: `Energy mixes with momentum the way time mixes with place: (${E} ${chase ? "−" : "+"} ${v} × ${p}) / ${mid(k)} = ${num(other)}.` },
          wrong: [
            { value: (E + sign * v * p) / k, why: chase ? "You let them meet head on. The ship is chasing it, so the crew finds less energy than that." : "You let the ship chase it. They meet head on, so the crew finds more energy than that.", mistake: "lost-direction", work: [`(${E} ${chase ? "+" : "−"} ${v} × ${p}) / ${mid(k)} = ${num((E + sign * v * p) / k)}`] },
            { value: E - sign * v * p, why: "You mixed correctly but didn't divide by the root.", mistake: "forgot-root", work: [`${E} ${chase ? "−" : "+"} ${v} × ${p} = ${num(E - sign * v * p)}`] },
            ...(light ? [] : [{ value: m, why: "That's the energy for someone flying along with it. The crew is moving at a different speed.", mistake: "mixed-views", work: [`√(${E}² − ${p}²) = ${m}`] }]),
            { value: E, why: "That's the energy you find. Energy is a time part, and it mixes with the momentum.", mistake: "my-view-for-all" },
          ],
          typed: { unit: "units of energy", hint: "Energy is the time part and momentum is the space part. Mix them the way you mix t and x, and watch the direction." },
          solution: [root, `Energy and momentum are a package, so new E = (E − v p)/√(1 − v²), where v is positive along the momentum.`, chase ? `The ship flies in the same direction, so v = ${v}: ${E} − ${v} × ${p} = ${num(E - v * p)}.` : `The ship comes from the other side, so v = −${v}: ${E} + ${v} × ${p} = ${num(E + v * p)}.`, `Divide by the root: ${num(E - sign * v * p)} / ${mid(k)} = ${num(other)}.`],
          sense: light ? (chase ? "If you chase light, it gets redder and weaker, but it never comes to rest." : "Light that comes toward you is bluer and stronger.") : `It can't be less than ${m}, the energy it has for someone flying along with it.`,
          proof: () => mixed(E, p, sign * v)[0],
        };
      }
      const w = r.pick([0.6, 0.8, 0.5, 0.28, 0.9]), kw = rootAt(w), meet = r.chance(0.6), g = (1 + (meet ? 1 : -1) * v * w) / (q * kw), [a, b] = r.some(PEOPLE, 2);
      if (g < 1.06) return null;
      return {
        question: `${a} flies past you at ${v} of light speed, and ${b} at ${w}, ${meet ? "in the opposite direction" : "in the same direction"}. How many seconds go by for ${a} while the clock in ${b}'s ship ticks one second?`,
        right: { value: g, why: `It's the product of the two four-velocities: (1/${mid(q)}) × (1/${mid(kw)}) × (1 ${meet ? "+" : "−"} ${v} × ${w}) = ${num(g)}.` },
        wrong: [
          { value: 1 / (q * kw), why: "You multiplied only the time parts. The product has a space part too.", mistake: "part-of-package", work: [`${mid(1 / q)} × ${mid(1 / kw)} = ${mid(1 / (q * kw))}`] },
          { value: (1 - (meet ? 1 : -1) * v * w) / (q * kw), why: meet ? "They fly in opposite directions, so one space part is negative. Minus times minus makes a plus." : "They fly in the same direction, so both space parts have the same sign, and the product keeps its minus.", mistake: "lost-direction", work: [`1 ${meet ? "−" : "+"} ${v} × ${w} = ${num(1 - (meet ? 1 : -1) * v * w)}`] },
          { value: 1 / kw, why: `That's what you find for ${b}'s clock. But ${a} is moving too.`, mistake: "mixed-views", work: [`1 / ${mid(kw)} = ${mid(1 / kw)}`] },
        ],
        typed: { unit: "seconds", hint: `For ${a}, the four-velocity of ${a}'s own ship is just 1 and 0. So the product of the two is the time part of ${b}'s, as ${a} finds it.` },
        solution: [
          `${a}'s four-velocity: 1/${mid(q)} = ${mid(1 / q)} and ${v}/${mid(q)} = ${mid(v / q)}. ${b}'s: ${mid(1 / kw)} and ${meet ? "−" : ""}${mid(w / kw)}.`,
          `For ${a}, the first one is 1 and 0. So for ${a} the product is just the time part of ${b}'s, which is what we want.`,
          `The product is the same for everyone, so we can use your numbers: ${mid(1 / q)} × ${mid(1 / kw)} ${meet ? "+" : "−"} ${mid(v / q)} × ${mid(w / kw)}.`,
          `That is ${mid(1 / (q * kw))} ${meet ? "+" : "−"} ${mid((v * w) / (q * kw))} = ${num(g)}.`,
        ],
        sense: meet ? "They pass each other faster than either of them passes you, so for them the clock runs even slower." : `Because they fly in the same direction, they pass each other more slowly than if they met head on. Then it would be ${num((1 + v * w) / (q * kw))}.`,
        proof: () => { const [t, x] = mixed(1, 0, meet ? w : -w); return mixed(t, x, v)[0]; },
      };
    },
  },
  {
    id: "new-matter", name: "One number, worked out twice",
    spot: "Particles collide and new ones should come out. You're asked how much energy that takes, or how much mass can be made.",
    teach: [
      "Two identical cars meet head on at the same speed and stop dead. All their energy goes into bending metal. Now let one of them be standing at a red light instead. After the crash they roll on together, and the rolling keeps some of the energy that would have bent metal. With a target at rest, there's always some energy that has to roll on.",
      "How much? You could find the speed afterward, with roots everywhere, but there's a shorter way. Add up the energies of everything that comes in, add up the momenta, square both totals and subtract. Everybody gets the same number, before the crash and after it. And for someone moving along with everything that comes out, it's just the square of the energy at rest, the mass M. So M² tells you right away how much can be made.",
      "Let's try it. A proton with energy 7 hits one at rest with energy 1, all in proton masses, so the total energy is 8. The fast proton's momentum squared is 7² − 1² = 48. So M² = 64 − 48 = 16, and M = 4. Out of 8 units of energy, only 4 can become mass.",
      "Two equal beams that meet head on have a total momentum of zero. Then M is all of the energy, and nothing has to roll on.",
    ],
    see: {
      demo: { plot: "threshold" },
      guess: "You want 4 proton masses at the end. With a target at rest you need a beam of 7, and with two beams you need 2 each. Now ask for 5 masses, just one more. How much more will each method need?",
      saw: "The two beams go from 2 to 2.5 each, but the single beam has to go from 7 to 11.5. With a target at rest the mass grows only as the root of the energy, so each extra bit of mass costs more than the one before.",
    },
    plan: [
      "List everything that has to come out at the very least, and add up its mass. That's M.",
      "Add up the energy and the momentum of everything that goes in.",
      "Set energy squared minus momentum squared equal to M².",
      "Use E² − p² = m² for each particle to get rid of p.",
      "Check that you never get less energy than just adding up the masses would ask for.",
    ],
    say: {
      ask: "Why do the largest machines shoot two beams at each other, when it's so much harder to hit anything that way?",
      points: ["With a target at rest, the new particles have to keep the beam's momentum", "So most of the energy stays in their motion", "Two equal beams have a total momentum of zero", "Then all of the energy can turn into mass"],
      model: "If a fast particle hits one at rest, whatever comes out has to keep flying, because momentum is conserved. Most of the energy is in that motion, so it can't be used to make new particles. When two equal beams meet head on, their momenta cancel. Nothing has to fly on, and all of the energy can turn into new particles. That's worth the trouble of aiming.",
    },
    step: "Set the two equal",
    before: { lesson: "space-time", what: "energy and momentum as a pair, and E² − p² = m²" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(1, 3);
        if (kind === 1) {
          const E = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 20, 50, 100]);
          return {
            question: `Two proton beams meet head on. Each proton has a total energy of ${E} proton masses. How much mass can come out of one collision at most, counting the two protons?`,
            right: { value: 2 * E, why: `The two momenta cancel, so nothing has to fly on. All of the energy can become mass: ${E} + ${E} = ${num(2 * E)}.` },
            wrong: [
              { value: sqrt(2 + 2 * E), why: "That's the rule for a beam hitting a proton at rest. Here both are moving, and nothing has to fly on.", mistake: "upside-down", work: [`√(2 + 2 × ${E}) = ${num(sqrt(2 + 2 * E))}`] },
              { value: 2 * E - 2, why: "You subtracted the mass of the two protons, so that's only the new mass. The question counts them too.", mistake: "stopped-early", work: [`${num(2 * E)} − 2 = ${num(2 * E - 2)}`] },
              { value: E, why: "That's what one proton brings. The other one brings just as much.", mistake: "part-of-package", work: [`E = ${E}`] },
            ],
            typed: { unit: "proton masses", hint: "What is the total momentum of two equal beams that meet head on?" },
            solution: ["The two momenta are equal and opposite, so together they make zero.", "With no momentum to keep, everything that comes out can be at rest.", `So all of the energy can become mass: 2 × ${E} = ${num(2 * E)} proton masses.`],
            sense: `With a target at rest, a beam of ${E} would make only ${num(sqrt(2 + 2 * E))}.`,
            proof: () => { const p = sqrt(E * E - 1); return crowdAtRest([[E, p], [E, -p]]); },
          };
        }
        const M = r.pick([2.4, 2.6, 3, 3.2, 3.5, 3.6, 4, 4.4, 5, 5.5, 6, 7, 8, 9, 10, 12]), E = (M * M) / 2 - 1;
        if (kind === 2) return {
          question: `A proton with a total energy of ${num(E)} proton masses hits a proton at rest. How much mass can come out at most, counting the two protons?`,
          right: { value: M, why: `M² = 2 + 2 × ${num(E)} = ${mid(M * M)}, and the root of that is ${mid(M)}.` },
          wrong: [
            { value: E + 1, why: `You turned all of the energy into mass, ${num(E)} plus the target's 1. But what comes out has to keep the beam's momentum, so it flies on.`, mistake: "only-new-mass", work: [`${num(E)} + 1 = ${mid(E + 1)}`] },
            { value: M * M, why: "That's the invariant, the square of the mass. You still need to take the root.", mistake: "stopped-early", work: [`2 + 2 × ${num(E)} = ${mid(M * M)}`] },
            { value: 2 * E, why: "That would be right for two beams like this head on. Here one proton is at rest.", mistake: "upside-down", work: [`2 × ${num(E)} = ${num(2 * E)}`] },
          ],
          typed: { unit: "proton masses", hint: "With m = 1, the invariant before the collision is 2 + 2 E. Afterward, for someone flying along, it's M²." },
          solution: [`Energy before the collision: ${num(E)} + 1. Momentum squared: ${num(E)}² − 1.`, `The invariant: (${num(E)} + 1)² − (${num(E)}² − 1) = 2 + 2 × ${num(E)} = ${mid(M * M)}.`, `For someone flying along with everything that comes out, it's M². So M = √${mid(M * M)} = ${mid(M)}.`],
          sense: `There were ${mid(E + 1)} units of energy in all, and ${num(E + 1 - M)} of them had to stay in the motion.`,
          proof: () => crowdAtRest([[E, sqrt(E * E - 1)], [1, 0]]),
        };
        const N = r.int(3, 12), beams = r.chance(0.5), value = beams ? N / 2 : (N * N) / 2 - 1;
        return {
          question: `You want ${N} particles, each as heavy as a proton, to come out of a collision of two protons. ${beams ? "Two equal beams meet head on. What total energy does each proton need at least, in proton masses?" : "One of them is at rest. What total energy does the other one need at least, in proton masses?"}`,
          right: { value, why: beams ? `Nothing has to fly on, so ${N} masses take ${N} units of energy, half of them from each side.` : `The invariant has to be ${N}² = ${N * N}, and before the collision it's 2 + 2 E.` },
          wrong: [
            { value: beams ? (N * N) / 2 - 1 : N - 1, why: beams ? "That's the energy for a target at rest. Two beams do far better." : `You counted ${N} masses and subtracted the target's 1. But what comes out has to keep the momentum, and its motion takes energy too.`, mistake: beams ? "upside-down" : "only-new-mass", work: [beams ? `${N}² / 2 − 1 = ${num((N * N) / 2 - 1)}` : `${N} − 1 = ${N - 1}`] },
            { value: beams ? N : (N * N) / 2, why: beams ? "That's the energy of both together. Each one brings half." : "You left out the 2 that the two proton masses put into the invariant.", mistake: "stopped-early", work: [beams ? `${N} masses` : `${N * N} / 2 = ${num((N * N) / 2)}`] },
            { value: beams ? (N - 2) / 2 : N / 2, why: beams ? "You paid only for what's new. The total energy includes the mass of the beam protons too." : "That's enough for two beams head on. With a target at rest, much of the energy flies on.", mistake: beams ? "only-new-mass" : "upside-down", work: [beams ? `(${N} − 2) / 2 = ${num((N - 2) / 2)}` : `${N} / 2 = ${num(N / 2)}`] },
          ],
          typed: { unit: "proton masses", hint: beams ? "The momenta cancel, so all of the energy can become mass." : `Before the collision the invariant is 2 + 2 E. Afterward it's ${N}².` },
          solution: beams ? ["Two equal beams that meet head on have a total momentum of zero.", `So the ${N} particles can be at rest, and they need ${N} units of energy.`, `Each beam brings half: ${num(N / 2)}.`] : [`At the lowest energy the ${N} particles fly on together. For someone flying along, their energy is ${N} and their momentum is 0, so the invariant is ${N * N}.`, "Before the collision it's (E + 1)² − p² = 2 + 2 E, because E² − p² = 1.", `2 + 2 E = ${N * N}, so E = ${num(value)}.`],
          sense: beams ? `With a target at rest it would take ${num((N * N) / 2 - 1)}.` : `Two beams head on would need only ${num(N / 2)} each.`,
          proof: () => solve((x) => { const p = sqrt(x * x - 1); return crowdAtRest(beams ? [[x, p], [x, -p]] : [[x, p], [1, 0]]) - N; }, 1.0001, N * N),
        };
      }
      if (level === 2) {
        const [what, m] = r.pick([["a neutral pion", 0.144], ["an eta particle", 0.584], ["a neutral rho particle", 0.826], ["a phi particle", 1.087], ["a J/psi particle", 3.3], ["an upsilon particle", 10.08], ["an antiproton with its extra proton", 2], ["two antiprotons with their two extra protons", 4], ["three antiprotons with their three extra protons", 6], ["a deuteron and its antiparticle", 4], ["a neutral pion and a phi particle", 1.231], ["two J/psi particles", 6.6], ["two phi particles", 2.174], ["a Higgs particle", 133.3], ["a Z particle", 97.2]] as const);
        const M = 2 + m, E = (M * M) / 2 - 1, machine = r.chance(0.5), value = machine ? E - 1 : E, pay = r.chance(0.3) && m < 12;
        if (pay) return {
          question: `A beam of protons hits protons at rest to make ${what}, which takes ${num(m)} proton masses of new matter. The beam has just enough energy. What percent of the energy that the machine gave to the proton becomes new matter?`,
          right: { value: (100 * m) / (E - 1), why: `The machine has to supply ${mid(E - 1)} proton masses, and ${num(m)} of them become new matter.` },
          wrong: [
            { value: (100 * m) / (E + 1), why: "You divided by all of the energy, including the masses of both protons. Those were there before anyone pushed.", mistake: "stopped-early", work: [`${num(m)} / ${mid(E + 1)} = ${num(m / (E + 1))}`] },
            { value: 100, why: "It can't all become matter. What comes out has to keep the beam's momentum, so it flies on.", mistake: "only-new-mass" },
            { value: (100 * M) / (E + 1), why: "You counted the two old protons as new matter, and used all of the energy instead of what the machine supplied.", mistake: "stopped-early", work: [`${mid(M)} / ${mid(E + 1)} = ${num(M / (E + 1))}`] },
          ],
          typed: { unit: "%", hint: "First find the total energy of the beam proton from 2 + 2 E = M². One proton mass of that is its own." },
          solution: [`Two protons and the new matter have to come out: M = 2 + ${num(m)} = ${mid(M)}.`, `2 + 2 E = ${mid(M)}², so E = ${mid(M * M)} / 2 − 1 = ${mid(E)}.`, `One proton mass of that is the beam proton itself, so the machine supplies ${mid(E - 1)}.`, `${num(m)} / ${mid(E - 1)} = ${num(m / (E - 1))}, or ${num((100 * m) / (E - 1))}%.`],
          sense: "The rest flies on. For heavy particles the useful fraction gets tiny, and that's when it pays to use two beams.",
          proof: () => { const e = solve((x) => crowdAtRest([[x, sqrt(x * x - 1)], [1, 0]]) - M, 1.0001, 400); return (100 * m) / (e - 1); },
        };
        return {
          question: `Protons hit protons at rest to make ${what}, which takes ${num(m)} proton masses of new matter. The two protons survive. ${machine ? "How much energy does the machine have to give a proton at least, in proton masses?" : "What total energy does a beam proton need at least, in proton masses?"}`,
          right: { value, why: `M = ${mid(M)} has to come out, so 2 + 2 E = ${mid(M * M)} and E = ${mid(E)}.${machine ? ` One proton mass of that is the beam proton itself, so the machine supplies ${mid(E - 1)}.` : ""}` },
          wrong: [
            { value: machine ? m : 1 + m, why: `You paid only for the new matter${machine ? "" : " and the proton's own mass"}. But what comes out has to keep the momentum, so it flies on, and that takes energy.`, mistake: "only-new-mass", work: [machine ? `${num(m)} masses of new matter` : `1 + ${num(m)} = ${num(1 + m)}`] },
            { value: machine ? E : E - 1, why: machine ? "That's the total energy of the beam proton. One mass of it was there before the machine did anything." : "That's what the machine has to supply. The total energy includes the proton's own mass as well.", mistake: "stopped-early", work: [machine ? `${mid(M * M)} / 2 − 1 = ${mid(E)}` : `${mid(E)} − 1 = ${mid(E - 1)}`] },
            { value: machine ? M / 2 - 1 : M / 2, why: "That's enough for two beams head on. With a target at rest, everything that comes out has to fly on.", mistake: "upside-down", work: [machine ? `${mid(M)} / 2 − 1 = ${num(M / 2 - 1)}` : `${mid(M)} / 2 = ${num(M / 2)}`] },
            ...(m > 2 ? [{ value: (m * m) / 2 - 1, why: "You forgot the two protons. They come out as well and fly on with the rest.", mistake: "part-of-package", work: [`${num(m)}² / 2 − 1 = ${num((m * m) / 2 - 1)}`] }] : []),
          ],
          typed: { unit: "proton masses", hint: "How much mass has to come out in all? Set 2 + 2 E equal to the square of that." },
          solution: [`At the very least, two protons and the new matter come out and fly on together: M = 2 + ${num(m)} = ${mid(M)}.`, `For someone flying along, the invariant is M² = ${mid(M * M)}. Before the collision it was (E + 1)² − p² = 2 + 2 E.`, `So E = ${mid(M * M)} / 2 − 1 = ${mid(E)}.`, ...(machine ? [`One proton mass of this is the proton itself, so the machine supplies ${mid(E - 1)}.`] : [])],
          sense: `One proton mass is 0.938 billion electron volts, so ${machine ? "the machine supplies" : "that's"} ${num(value * 0.938)} billion electron volts.`,
          proof: () => solve((x) => crowdAtRest([[x, sqrt(x * x - 1)], [1, 0]]) - M, 1.0001, 40000) - (machine ? 1 : 0),
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const [hit, before, out, after] = r.pick([["a proton", 938.3, "a proton and a neutral pion", 938.3 + 135], ["a proton", 938.3, "a neutron and a positive pion", 939.6 + 139.6], ["a proton", 938.3, "a proton and an eta particle", 938.3 + 547.9], ["a proton", 938.3, "a lambda particle and a kaon", 1115.7 + 493.7], ["a proton", 938.3, "a proton and two neutral pions", 938.3 + 270], ["an electron", 0.511, "the electron and a new electron-positron pair", 3 * 0.511], ["an electron", 0.511, "the electron and two new electron-positron pairs", 5 * 0.511], ["a deuteron", 1875.6, "a deuteron and a neutral pion", 1875.6 + 135], ["a helium nucleus", 3727.4, "a helium nucleus and a neutral pion", 3727.4 + 135], ["a proton", 938.3, "a proton and a phi particle", 938.3 + 1019.5]] as const);
        const E = (after * after - before * before) / (2 * before), naive = after - before, extra = r.chance(0.5);
        return {
          question: `A flash of gamma light hits ${hit} at rest, and ${out} come out. ${capital(hit)} has a mass of ${num(before, 4)} MeV, and what comes out has ${num(after, 4)} MeV together. ${extra ? "How much energy does the light need beyond the newly made mass, in MeV?" : "What energy does the light need at least, in MeV?"} (Light has as much momentum as energy.${extra ? " Keep five digits along the way." : ""})`,
          right: { value: extra ? E - naive : E, why: `The invariant before is (E + m)² − E² = m² + 2 m E, and it has to be M². So E = (M² − m²)/(2 m) = ${num(E, 4)} MeV${extra ? `, and ${num(naive, 4)} of that is new mass` : ""}.` },
          wrong: [
            { value: extra ? E : naive, why: extra ? "That's all of its energy. Part of it does become new mass." : "You paid only for the new mass. But the light brings momentum, so what comes out has to fly on.", mistake: extra ? "stopped-early" : "only-new-mass", work: [extra ? `E = ${num(E, 4)} MeV` : `${num(after, 4)} − ${num(before, 4)} = ${num(naive, 4)} MeV`] },
            { value: (after * after) / (2 * before) - before - (extra ? naive : 0), why: "That's the rule for a beam of the same kind of particle. Light has no mass, so the invariant before the collision is m² + 2 m E.", mistake: "upside-down" },
            { value: extra ? naive : after, why: extra ? "That's the new mass. The question asks what's needed beyond it." : "That's the mass of everything that comes out. The target brings its own mass along.", mistake: "stopped-early" },
          ].filter((w) => w.value > 0),
          typed: { unit: "MeV", hint: "Before the collision: energy E + m, momentum E. Afterward, for someone flying along: energy M, momentum 0." },
          solution: [`Before the collision the energy is E + m and the momentum is E, because light has E = p.`, "The invariant is (E + m)² − E² = m² + 2 m E. The square of E drops out.", `After the collision, for someone flying along, it's M². So E = (M² − m²)/(2 m).`, `(${num(after, 4)}² − ${num(before, 4)}²) / (2 × ${num(before, 4)}) = ${num(E, 4)} MeV.`, ...(extra ? [`New mass: ${num(after, 4)} − ${num(before, 4)} = ${num(naive, 4)} MeV. Beyond it: ${num(E - naive)} MeV.`] : [])],
          sense: before < 1 ? "One new pair has the mass of two electrons but costs four. A target this light gets kicked away fast." : "The heavier the target is compared with what's made, the less energy is lost to motion.",
          proof: () => solve((x) => crowdAtRest([[x, x], [before, 0]]) - after, naive * 0.5, naive * 6) - (extra ? naive : 0),
        };
      }
      if (kind === 2) {
        const [first, E1, second, E2] = r.pick([["Electrons", 9, "positrons", 3.1], ["Electrons", 8, "positrons", 3.5], ["Electrons", 7, "positrons", 4], ["Electrons", 27.5, "protons", 920], ["Electrons", 18, "protons", 275], ["Electrons", 10, "protons", 100], ["Electrons", 60, "protons", 7000], ["Electrons", 5, "protons", 41], ["Positrons", 27.5, "protons", 820], ["Electrons", 10, "protons", 275], ["Electrons", 18, "protons", 100], ["Electrons", 50, "protons", 7000]] as const), M = 2 * sqrt(E1 * E2);
        const flip = r.chance(0.35);
        return {
          question: flip ? `${first} of ${num(E1)} GeV meet ${second} head on, and ${num(M, 4)} GeV should be able to become mass. What energy do the ${second} need? They're all so fast that energy and momentum are equal.` : `${first} of ${num(E1)} GeV meet ${second} of ${num(E2)} GeV head on. How much energy can become mass at most? They're all so fast that energy and momentum are equal.`,
          right: { value: flip ? E2 : M, why: `M² = (E₁ + E₂)² − (E₁ − E₂)² = 4 E₁ E₂, so ${flip ? `E₂ = ${num(M, 4)}² / (4 × ${num(E1)}) = ${num(E2)}` : `M = 2 √(${num(E1)} × ${num(E2)}) = ${mid(M)}`} GeV.` },
          wrong: [
            { value: flip ? M - E1 : E1 + E2, why: "You let all of the energy become mass. That's right only for two equal beams. Here there's momentum left over, so what comes out flies on.", mistake: "only-new-mass", work: [flip ? `${num(M, 4)} − ${num(E1)} = ${num(M - E1)}` : `${num(E1)} + ${num(E2)} = ${num(E1 + E2)}`] },
            { value: flip ? (M * M) / E1 : 4 * E1 * E2, why: flip ? "You left out the 4. The invariant is 4 E₁ E₂." : "That's M². You still need to take the root.", mistake: "stopped-early", work: [flip ? `${num(M, 4)}² / ${num(E1)} = ${num((M * M) / E1)}` : `4 × ${num(E1)} × ${num(E2)} = ${num(4 * E1 * E2)}`] },
            flip ? { value: M / 2, why: "That's right only if both beams are equal.", mistake: "upside-down", work: [`${num(M, 4)} / 2 = ${num(M / 2)}`] }
              : { value: Math.hypot(E1 + E2, E1 - E2), why: "You added the square of the momentum. It has to be subtracted.", mistake: "plus-for-minus", work: [`√(${num(E1 + E2)}² + (${num(E1 - E2)})²) = ${num(Math.hypot(E1 + E2, E1 - E2))}`] },
            ...(flip ? [] : [{ value: sqrt(E1 * E2), why: "The 2 is missing. For two equal beams, this would give the energy of just one of them.", mistake: "stopped-early", work: [`√(${num(E1)} × ${num(E2)}) = ${num(sqrt(E1 * E2))}`] }]),
          ],
          typed: { unit: "GeV", hint: "Head on, the energies add and the momenta subtract. Then energy squared minus momentum squared is M²." },
          solution: [`The energies add up to E₁ + E₂. The momenta point in opposite directions, so E₁ − E₂ is left.`, "M² = (E₁ + E₂)² − (E₁ − E₂)². When you multiply it out, only 4 E₁ E₂ is left.", flip ? `So E₂ = M² / (4 E₁) = ${num(M * M, 4)} / ${num(4 * E1)} = ${num(E2)} GeV.` : `M² = 4 × ${num(E1)} × ${num(E2)} = ${num(4 * E1 * E2)}, and its root is ${mid(M)} GeV.`],
          sense: `There are ${num(E1 + E2)} GeV in all. The rest, ${num(E1 + E2 - M)} GeV, stays in the motion. ${E2 < 12 ? "That's on purpose: the new particles fly far enough to show how long they live." : "Machines like this are used to look inside protons."}`,
          proof: () => (flip ? solve((x) => crowdAtRest([[E1, E1], [x, -x]]) - M, 0.5, 9000) : crowdAtRest([[E1, E1], [E2, -E2]])),
        };
      }
      const m = r.pick([206.8, 273.1, 966, 3478]), name = { 206.8: "muons", 273.1: "charged pions", 966: "charged kaons", 3478: "tau particles" }[m]!, M = 2 * m, E = (M * M) / 2 - 1, gev = (E * 0.511) / 1e3, both = r.chance(0.5);
      return {
        question: both ? `A positron hits an electron at rest, and the two should turn into a pair of ${name}. Each of these has ${num(m, 4)} electron masses, and an electron mass is 0.000511 GeV. How many GeV does the positron need?` : `A positron and an electron should turn into a pair of ${name}, each with ${num(m, 4)} electron masses. You can hit electrons at rest, or let two equal beams meet head on. How many times as much energy does the positron need in the first case?`,
        right: { value: both ? gev : E / m, why: `With the electron at rest: E = ${num(M, 4)}² / 2 − 1 = ${num(E)} electron masses. ${both ? `Times 0.000511 GeV, that's ${num(gev)} GeV.` : `Head on, each beam needs only ${num(m, 4)}.`}` },
        wrong: [
          { value: both ? (M * 0.511) / 1000 : 2, why: both ? "You paid only for the two new particles. They have to keep the positron's momentum, and nearly all of the energy flies on." : "You let one beam do the work of two and forgot that what comes out has to fly on.", mistake: "only-new-mass", work: [both ? `${num(M, 4)} × 0.000511 = ${num((M * 0.511) / 1000)} GeV` : "one beam in place of two"] },
          { value: both ? gev * 2 : (E / m) * 2, why: "You forgot to divide by 2. The invariant before the collision is 2 + 2 E.", mistake: "stopped-early", work: [`2 E = ${num(M, 4)}²`] },
          { value: both ? gev / 4 : E / m / 4, why: "You used the mass of just one of the two particles. Both have to come out.", mistake: "part-of-package", work: [`${num(m, 4)}² / 2 = ${num((m * m) / 2)}`] },
        ],
        typed: { unit: both ? "GeV" : "times", hint: "In electron masses, the invariant before the collision is 2 + 2 E, just as it is for two protons in proton masses." },
        solution: [`A positron has the same mass as an electron. So in electron masses, the invariant before the collision is 2 + 2 E.`, `The pair has 2 × ${num(m, 4)} = ${num(M, 4)}, so the invariant has to be ${num(M, 4)}² = ${mid(M * M)}.`, `E = ${mid(M * M)} / 2 − 1 = ${num(E)} electron masses.`, both ? `${num(E)} × 0.000511 = ${num(gev)} GeV.` : `Head on, each of the two brings ${num(m, 4)}. So it takes ${num(E)} / ${num(m, 4)} = ${num(E / m)} times as much.`],
        sense: `Head on, ${num((m * 0.511) / 1000)} GeV in each beam would do. An electron at rest is so light that it makes a very bad target.`,
        // Too fast for small steps: test the claimed answer with the total momentum instead.
        proof: () => { const e = solve((x) => { const p = sqrt(x * x - 1), all = x + 1; return sqrt((all - p) * (all + p)) - M; }, 1, 1e9); return both ? (e / 1957) : e / m; },
      };
    },
  },
  {
    id: "charge-current", name: "Charge and current as one pair",
    spot: "A rod, a block, a beam or a wire with charge in it moves past somebody, and you're asked how much charge there is on each meter, or how large the current is.",
    teach: [
      "Stand by a road with 20 cars on every kilometer, all driving at 60 km an hour. In an hour, 1,200 cars go past you. Now drive along with them at the same speed. There are as many cars around you as before, but none of them passes you. So how many go past depends on your own motion: you subtract your speed times the number of cars per kilometer. That's the lower line of the mixing rule, new j = j − v ρ, and there's nothing strange about it.",
      "The upper line is the surprise: new ρ = ρ − v j. How can a flow change how many there are on each meter? To count what's on a meter, you have to look at both ends of it at the same moment, and two people moving past each other don't agree on what \"the same moment\" is. If the charges are moving, a few of them come in or go out in between. That's how the current gets into the count.",
      "Nobody adds or loses any charge that way. It's just spread over the meters differently. The root on the bottom takes care of the lengths.",
      "A wire shows it best. For you it has as much plus as minus, so ρ = 0, and it has a current j = 4. For someone running along it at 0.6, ρ is (0 − 2.4)/0.8 = −3.",
    ],
    see: {
      demo: { plot: "wiredensity" },
      guess: "This shows the charge on each meter of a wire whose electrons move at half the speed of light. When you stand still, plus and minus are equal. Now move along with the electrons, at 0.5. Will the wire still be neutral for you? If not, which kind of charge will win?",
      saw: "At 0.5 the electrons have thinned out to 0.87 on each meter, and the atoms are packed up to 1.15. That leaves the wire with a net charge of 0.29, and it's plus. If you ran the other way, you'd find minus.",
    },
    plan: [
      "Ask who measured the numbers you're given: someone moving along with the charge, or someone it flies past?",
      "Write down the pair for one person: ρ is the time part, and j along the motion is the space part.",
      "For someone moving along with the charge, j is 0. For the other person ρ is larger by 1/√(1 − v²), and j is ρ times v.",
      "If there are several kinds of charge, add up their pairs first.",
      "Check: ρ² − j² has to be the same for both, and so does the total charge.",
    ],
    say: {
      ask: "Does a flying rod carry more charge than the same rod at rest?",
      points: ["You count the total charge, and it's the same for everyone", "The rod is shorter for the person it flies past", "So the same charge sits on fewer meters", "The charge on each meter is larger"],
      model: "No. Charge is something you count, and nobody gets on or off the rod because it's moving. But the flying rod is shorter for me than for someone riding on it. The same charge sits on fewer meters, so I find more on each of them. If I multiply my charge per meter by my length of the rod, I get the same total as the rider.",
    },
    step: "Run past the block",
    before: { lesson: "special-relativity", what: "why a thing that flies past is shorter, though not for someone riding on it" },
    make: (r, level): Made | null => {
      const v = r.pick(SPEEDS), q = rootAt(v);
      if (level === 1) {
        const [thing, unit, sizes] = r.pick([["rod", "microcoulombs", [2, 3, 4, 5, 8, 10]], ["plastic pipe", "microcoulombs", [4, 5, 6, 10]], ["charged thread", "nanocoulombs", [2, 4, 5, 8, 20]], ["row of charged beads", "nanocoulombs", [3, 5, 6, 10]]] as const), L = r.pick(sizes), each = r.pick([1.5, 2, 3, 4, 5, 6, 7.5, 9, 12]), kind = r.int(1, 3), Q = each * L;
        if (kind === 1) return {
          question: `${capital(an(thing))} is ${L} m long for someone riding on it, and it carries ${num(Q)} ${unit}, spread evenly. It flies past you lengthwise at ${v} of light speed. How many ${unit} do you find on each meter?`,
          right: { value: each / q, why: `For you it's ${L} × ${mid(q)} = ${mid(L * q)} m long, and ${num(Q)} / ${mid(L * q)} = ${mid(each / q)}.` },
          wrong: [
            { value: each, why: "That's what the rider finds. It's shorter for you, so the same charge is packed closer together.", mistake: "my-view-for-all", work: [`${num(Q)} / ${L} = ${num(each)}`] },
            { value: each * q, why: "You spread the charge out. Something flying past is shorter, so there's more on each meter.", mistake: "upside-down", work: [`${num(each)} × ${mid(q)} = ${num(each * q)}`] },
            { value: each / (q * q), why: "You let the charge grow as well. Only the length has changed.", mistake: "charge-changes", work: [`${num(Q)} / ${mid(q)} = ${mid(Q / q)}`, `${mid(Q / q)} / ${mid(L * q)} = ${num(each / (q * q))}`] },
            { value: each / sqrt(1 - v), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
          ],
          typed: { unit, hint: "How long is it for you? The total charge is the same." },
          solution: [`Moving things are shorter: √(1 − ${v}²) = ${mid(q)}, so for you it's ${L} × ${mid(q)} = ${mid(L * q)} m long.`, `Charge is counted, not measured with a ruler, so you find ${num(Q)} ${unit} too.`, `On each meter: ${num(Q)} / ${mid(L * q)} = ${mid(each / q)}.`],
          sense: `The rider finds only ${num(each)} on each meter, because the same charge is spread over more meters.`,
          proof: () => mixed(each, 0, -v)[0],
        };
        if (kind === 2) return {
          question: `${capital(an(thing))} flies past you lengthwise at ${v} of light speed. You find ${num(each)} ${unit} on each meter of it. How many per meter does someone riding on it find?`,
          right: { value: each * q, why: `It's longer for the rider, so the charge is spread over more meters: ${num(each)} × ${mid(q)} = ${num(each * q)}.` },
          wrong: [
            { value: each / q, why: "You went the wrong way. The rider is at rest with it and finds it longest, so there's less on each meter.", mistake: "upside-down", work: [`${num(each)} / ${mid(q)} = ${mid(each / q)}`] },
            { value: each, why: "You both agree on the total charge, but not on the length. So you can't agree on this.", mistake: "my-view-for-all" },
            { value: each * sqrt(1 - v), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
          ],
          typed: { unit, hint: "Who finds it longer, you or the rider?" },
          solution: [`Each meter you measure is ${mid(1 / q)} m for the rider, because the root is ${mid(q)}.`, `The charge on it is the same for both of you, so the rider finds ${num(each)} × ${mid(q)} = ${num(each * q)} on a meter.`],
          sense: "Nobody finds less on a meter than the person riding along.",
          proof: () => solve((x) => mixed(x, 0, -v)[0] - each, 0, each),
        };
        return {
          question: `Someone riding on ${an(thing)} finds that it's ${L} m long, with ${num(each)} ${unit} on each meter. It flies past you lengthwise at ${v} of light speed. How many ${unit} do you count on it in all?`,
          right: { value: Q, why: `Charge is something you count, and everyone counts the same: ${L} × ${num(each)} = ${num(Q)}.` },
          wrong: [
            { value: Q / q, why: `You used your own ${mid(each / q)} per meter with the rider's ${L} meters. For you it has fewer meters.`, mistake: "mixed-views", work: [`${mid(each / q)} × ${L} = ${mid(Q / q)}`] },
            { value: Q * q, why: "You shortened it but kept the rider's charge per meter. For you there's more on each meter.", mistake: "mixed-views", work: [`${num(each)} × ${mid(L * q)} = ${num(Q * q)}`] },
            { value: each / q, why: "That's what you find on each meter. The question asks for all of it.", mistake: "stopped-early", work: [`${num(each)} / ${mid(q)} = ${mid(each / q)}`] },
          ],
          typed: { unit, hint: "Does anyone add or take away charge because it's moving?" },
          solution: ["The total charge is a number you count, and counting doesn't depend on motion.", `The rider counts ${L} × ${num(each)} = ${num(Q)}, so you do too.`],
          sense: `With your own numbers it's ${mid(L * q)} m with ${mid(each / q)} on each, and that makes ${num(Q)} again.`,
          proof: () => L * solve((x) => 1 - mixed(x, 0, -v)[0], 0, 1) * mixed(each, 0, -v)[0],
        };
      }
      if (level === 2) {
        const p0 = r.pick([1.5, 2, 3, 4, 5, 6, 8, 10, 12]), rho = p0 / q, j = rho * v, kind = r.int(1, 3), what = r.pick(["A cloud of charge", "A charged block", "A bunch of protons", "A puff of charged dust"]);
        if (kind === 1) return {
          question: `${what} has ${num(p0)} units of charge in each cubic meter for someone moving along with it. It flies past you at ${v} of light speed. How large is the current through each square meter for you, in matching units?`,
          right: { value: j, why: `You find ${num(p0)} / ${mid(q)} = ${mid(rho)} units in each cubic meter, and they move at ${v}, so ${mid(rho)} × ${v} = ${num(j)}.` },
          wrong: [
            { value: p0 * v, why: "You took the density from someone moving along with it, and the speed from yourself. For you the charge is packed more closely.", mistake: "mixed-views", work: [`${num(p0)} × ${v} = ${num(p0 * v)}`] },
            { value: rho, why: "That's the charge in each cubic meter. The current is that times the speed.", mistake: "stopped-early", work: [`${num(p0)} / ${mid(q)} = ${num(rho)}`] },
            { value: p0 * v * q, why: "You multiplied by the root. For you it's squeezed together, so there's more charge in a cubic meter, not less.", mistake: "upside-down", work: [`${num(p0)} × ${mid(q)} × ${v} = ${num(p0 * v * q)}`] },
            { value: (p0 * v) / sqrt(1 - v), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
          ],
          typed: { unit: "units", hint: "First find the charge in each cubic meter for you. Then multiply by the speed." },
          solution: [`The root: √(1 − ${v}²) = ${mid(q)}.`, `It's shorter for you, so each cubic meter holds more: ${num(p0)} / ${mid(q)} = ${mid(rho)} units.`, `In each second a piece of length ${v} goes by with all its charge: j = ${mid(rho)} × ${v} = ${num(j)}.`],
          sense: `Check with the product: ${mid(rho)}² − ${mid(j)}² gives ${num(p0 * p0)}, which is ${num(p0)}², up to rounding.`,
          proof: () => mixed(p0, 0, -v)[1],
        };
        if (kind === 2) {
          // Numbers that come out even: with rounded ones, two nearly equal squares would spoil the answer.
          const size = r.pick([0.2, 0.4, 0.5, 1, 2, 3]), [mine, flow, own] = r.pick([[5, 3, 4], [5, 4, 3], [13, 5, 12], [13, 12, 5], [25, 7, 24], [25, 24, 7], [17, 8, 15], [17, 15, 8], [29, 21, 20], [29, 20, 21]] as const).map((x) => round(x * size, 4));
          return {
            question: `${what} flies past. You find a charge density of ${num(mine)} and a current density of ${num(flow)}, in matching units. What charge density does someone moving along with it find?`,
            right: { value: own, why: `For someone moving along with it there's no current, so the product is just the square of the density: ${num(mine)}² − ${num(flow)}² = ${num(own * own)}. The root of that is ${num(own)}.` },
            wrong: [
              { value: Math.hypot(mine, flow), why: "You added the squares. In this product the space part is subtracted.", mistake: "plus-for-minus", work: [`√(${num(mine)}² + ${num(flow)}²) = ${num(Math.hypot(mine, flow))}`] },
              { value: mine - flow, why: "You subtracted the numbers without squaring them.", mistake: "root-without-square", work: [`${num(mine)} − ${num(flow)} = ${num(mine - flow)}`] },
              { value: mine, why: "That's your own density. For someone moving along with it, the charge is spread over a longer piece.", mistake: "my-view-for-all" },
              { value: own * own, why: "That's the invariant, the square of the density. You still need to take the root.", mistake: "stopped-early", work: [`${num(mine)}² − ${num(flow)}² = ${num(own * own)}`] },
            ],
            typed: { unit: "units", hint: "What current does the person moving along with it find? And which number do you both agree on?" },
            solution: ["ρ and j are a package, so ρ² − j² is the same for everyone.", `For you it's ${num(mine)}² − ${num(flow)}² = ${num(own * own)}.`, "For the person moving along with it, nothing moves, so j is 0 and the product is just ρ₀².", `ρ₀ = √${num(own * own)} = ${num(own)}.`],
            sense: "It's less than you find, because the charge is packed most loosely for someone moving along with it.",
            proof: () => mixed(mine, flow, solve((x) => x * mine - flow, 0, 0.9999))[0],
          };
        }
        const n = r.pick([2, 3, 4, 5, 6, 8, 10]);
        const net = (n * v * v) / q;
        return {
          question: `A thick wire has ${n} units of plus charge in each cubic meter, at rest, and ${n} units of minus charge moving along the wire at ${v} of light speed. For you it's neutral. Someone rides along with the minus charge. What total charge density does this rider find?`,
          right: { value: net, why: `For the rider the plus is packed up to ${mid(n / q)} and the minus has thinned out to ${mid(n * q)}. That leaves ${num(net)}, and it's plus.` },
          wrong: [
            { value: -net, why: "The size is right, but for the rider it's the plus charge that moves and gets packed more closely.", mistake: "lost-direction", work: [`${mid(n * q)} − ${mid(n / q)} = ${num(-net)}`] },
            { value: n / q - n, why: "You squeezed the plus and left the minus as it was. For the rider the minus is at rest, so it's spread out more than it is for you.", mistake: "mixed-views", work: [`${mid(n / q)} − ${n} = ${num(n / q - n)}`] },
            { value: n * v * v, why: "You mixed correctly but didn't divide by the root.", mistake: "forgot-root", work: [`${v} × ${num(n * v)} = ${num(n * v * v)}`] },
            { value: n / q, why: "That's the plus charge alone. The minus is still there.", mistake: "part-of-package", work: [`${n} / ${mid(q)} = ${mid(n / q)}`] },
          ],
          typed: { unit: "units", hint: "Take the plus and the minus one at a time. Which of them is moving for the rider?" },
          solution: [`The plus charge is at rest for you and moving for the rider. So it's packed more closely: ${n} / ${mid(q)} = ${mid(n / q)}.`, `The minus charge is moving for you and at rest for the rider. So for the rider it's spread out more: ${n} × ${mid(q)} = ${mid(n * q)}.`, `The total is ${mid(n / q)} − ${mid(n * q)} = ${num(net)}, and it's plus.`],
          sense: `The mixing rule agrees: ρ = 0 and j = −${num(n * v)} for you, so new ρ = (0 + ${v} × ${num(n * v)}) / ${mid(q)} = ${num(net)}.`,
          proof: () => mixed(0, -n * v, v)[0],
        };
      }
      const kind = r.int(1, 3), dir = r.sign(), w = dir * v;
      if (kind === 1) {
        const rho = r.pick([0, 0, 1, 2, 3, 5, -2, -3]), j = r.not(-9, 9, [0, 1, -1]), nr = (rho - w * j) / q, nj = (j - w * rho) / q, wantRho = r.chance(0.65), out = wantRho ? nr : nj;
        if (abs(out) < 0.3 || (!wantRho && rho === 0) || unchanged(out, wantRho ? rho : j)) return null;
        const [me, partner] = wantRho ? [rho, j] : [j, rho];
        return {
          question: `In a thick wire along x the charge density is ${num(rho)} and the current density is ${num(j)}, in matching units. Someone runs along the wire at ${v} of light speed, ${dir > 0 ? "toward plus x" : "toward minus x"}. What ${wantRho ? "charge" : "current"} density does the runner find?`,
          right: { value: out, why: `${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}, divided by the root ${mid(q)}.` },
          wrong: [
            { value: (me + w * partner) / q, why: "A sign got lost. Compare the direction of the run with the direction of the current.", mistake: "lost-direction", work: [`(${num(me)} + ${inside(w)} × ${inside(partner)}) / ${mid(q)} = ${num((me + w * partner) / q)}`] },
            { value: me - w * partner, why: "You mixed correctly but didn't divide by the root.", mistake: "forgot-root", work: [`${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}`] },
            { value: me, why: me === 0 ? "It's neutral for you. For the runner, some of the current gets mixed into the charge density." : "That's what you find. For someone running along, charge density and current density mix.", mistake: "my-view-for-all" },
          ],
          typed: { unit: "units", hint: `${wantRho ? "new ρ = (ρ − v j)/√(1 − v²)" : "new j = (j − v ρ)/√(1 − v²)"}. If the runner goes toward minus x, v is negative.` },
          solution: ["Charge density is the time part and current density is the space part of one package.", `The root: √(1 − ${v}²) = ${mid(q)}. The runner's speed along x is ${num(w)}.`, `Mix: ${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}.`, `Divide by the root: ${num(me - w * partner)} / ${mid(q)} = ${num(out)}.`],
          sense: `Check: ${inside(rho)}² − ${inside(j)}² = ${num(rho * rho - j * j)}, and the runner's ${mid(nr)} and ${mid(nj)} give the same, up to rounding.`,
          proof: () => mixed(rho, j, w)[wantRho ? 0 : 1],
        };
      }
      if (kind === 2) {
        const more = r.pick([3, 4, 5, 6, 8, 10]), less = r.pick([1, 1.5, 2, 2.5, 3, 4]), noCurrent = r.chance(0.5);
        if (less >= more * 0.95) return null;
        const [rho, j] = noCurrent ? [more, less] : [less, more], best = less / more, left = sqrt(more * more - less * less);
        return {
          question: `Several kinds of charge move along a beam pipe at different speeds. For you the charge density is ${num(rho)} and the current density is ${num(j)}, in matching units. How fast does someone have to move along the pipe to find no ${noCurrent ? "current" : "charge"} at all, as a fraction of light speed?`,
          right: { value: best, why: noCurrent ? `new j is zero when j = v ρ: v = ${num(j)} / ${num(rho)} = ${mid(best)}.` : `new ρ is zero when ρ = v j: v = ${num(rho)} / ${num(j)} = ${mid(best)}.` },
          wrong: [
            { value: 1 / best, why: "Nobody can move faster than light. The division is upside down.", mistake: "upside-down", work: [`${num(more)} / ${num(less)} = ${num(1 / best)}`] },
            { value: best / sqrt(1 - best * best), why: "The root doesn't matter here. For the result to be zero, only the top of the fraction has to be zero.", mistake: "upside-down", work: [`${mid(best)} / ${num(sqrt(1 - best * best))} = ${num(best / sqrt(1 - best * best))}`] },
            { value: sqrt(1 - best * best), why: "That's the root that goes with this speed. The question asks for the speed itself.", mistake: "stopped-early", work: [`√(1 − ${mid(best)}²) = ${num(sqrt(1 - best * best))}`] },
          ],
          typed: { unit: "of light speed", hint: noCurrent ? "new j = (j − v ρ)/√(1 − v²). When is it zero?" : "new ρ = (ρ − v j)/√(1 − v²). When is it zero?" },
          solution: [noCurrent ? "The rule for the space part: new j = (j − v ρ)/√(1 − v²)." : "The rule for the time part: new ρ = (ρ − v j)/√(1 − v²).", `It's zero when the top of the fraction is zero: ${noCurrent ? `${num(j)} = v × ${num(rho)}` : `${num(rho)} = v × ${num(j)}`}.`, `So v = ${num(less)} / ${num(more)} = ${mid(best)}.`],
          sense: `This person finds only ${noCurrent ? "charge" : "current"}, ${num(left)} units, because the product ${num(rho)}² − ${num(j)}² is the same for everyone. No speed could make the ${noCurrent ? "charge" : "current"} zero here.`,
          proof: () => solve((x) => mixed(rho, j, x)[noCurrent ? 1 : 0], 0, 0.999),
        };
      }
      const len = r.pick([2, 5, 10, 20, 50, 100]), n = r.pick([2, 3, 4, 5, 6, 8]), extra = (n * v * v) / q, all = extra * len * q;
      return {
        question: `A straight wire has ${n} units of plus charge on each meter, at rest, and as much minus charge moving along it at ${v} of light speed. For you a piece ${len} m long is neutral. Someone rides along with the minus charge and looks at this piece, from its first atom to its last, at one moment of their own. How many units of charge do they find on it in all?`,
        right: { value: all, why: `On each meter the rider finds ${mid(n / q)} − ${mid(n * q)} = ${mid(extra)}, and for them the piece is ${len} × ${mid(q)} = ${mid(len * q)} m long.` },
        wrong: [
          { value: 0, why: "You both count correctly. But the rider looks at both ends at one moment of their own, and at that moment there are fewer electrons between the ends than you count.", mistake: "my-view-for-all" },
          { value: extra * len, why: `You used the rider's charge per meter with your own ${len} meters.`, mistake: "mixed-views", work: [`${mid(extra)} × ${len} = ${num(extra * len)}`] },
          { value: extra, why: "That's the charge on one meter. The question asks for the whole piece.", mistake: "stopped-early", work: [`${mid(n / q)} − ${mid(n * q)} = ${mid(extra)}`] },
          { value: -all, why: "The size is right. For the rider the plus is packed more closely and the minus is spread out more, so there's plus left over.", mistake: "lost-direction" },
        ],
        typed: { unit: "units", hint: "What does the rider find on each meter? And how long is the piece for the rider?" },
        solution: [
          `For the rider the atoms are moving, so there are ${n} / ${mid(q)} = ${mid(n / q)} on each meter.`,
          `The minus charge is at rest for the rider and spread out more: ${n} × ${mid(q)} = ${mid(n * q)}.`,
          `That leaves ${mid(n / q)} − ${mid(n * q)} = ${mid(extra)} units of plus on each meter.`,
          `The piece is shorter for the rider, ${len} × ${mid(q)} = ${mid(len * q)} m. So there are ${mid(extra)} × ${mid(len * q)} = ${num(all)} units in all.`,
        ],
        sense: "In a closed circuit it evens out. On the way back the current runs the other way, and there the rider finds just as much minus left over.",
        // Count: the rider's moment is no single moment for you. From one end to the other your clocks differ by v × length, and in that time electrons move out of the piece.
        proof: () => { const late = v * len, moved = v * late; return n * moved; },
      };
    },
  },
  {
    id: "slopes", name: "A slope in space is a change in time",
    spot: "Something is different from place to place, and somebody moves through it. Or a field, a density and a current change along x and in time, and you have to put the slopes together.",
    teach: [
      "Hold a depth meter over the side of a boat. The bottom of the lake falls away gently, by 2 m for every 100 m. Nothing in the lake is changing. But if the boat goes 5 m each second, the reading climbs by 0.1 m each second. By moving through the slope, you turned it into a change in time. How fast it changes is your speed times the slope.",
      "If the lake is being filled at the same time, both changes count: how fast it changes at one place, plus your speed times the slope.",
      "Near the speed of light the root comes in too, because your clock and your ruler don't agree with those of the lake. new change in time = (change in time + v × slope)/√(1 − v²). That's almost the mixing rule, but with a plus where the rule has a minus. So what really mixes by the rule is minus the slope, and the four-gradient is (∂/∂t, −∂/∂x, −∂/∂y, −∂/∂z).",
      "Multiply it by the pair of charge and current. Two minus signs meet and make a plus: ∂ρ/∂t + ∇ · j. That's how fast charge builds up at a place, plus how much flows out of it. It's zero because charge can't get lost, and everybody agrees on that zero.",
    ],
    plan: [
      "Write down two numbers: how fast it changes at one fixed place, and the slope along the path.",
      "For someone moving, it's the change at the place plus speed times slope. The sign of the speed matters.",
      "Near light speed, divide by √(1 − v²).",
      "In a product with the four-gradient, two minus signs make a plus.",
      "Test the sign: if you move toward the warm end, it has to get warmer.",
    ],
    say: {
      ask: "The air doesn't get warmer or colder anywhere on the road. So why does my thermometer rise while I drive?",
      points: ["At each fixed place there's no change in time", "You aren't at a fixed place", "The temperature has a slope along the road", "Your speed times the slope is how much it changes for you each second"],
      model: "Each house along the road keeps its own temperature, but you don't stay at one house. Every minute you're at a different one, and each is a little warmer than the last. So for you the temperature changes in time. How fast it changes depends on how steep the slope is and how fast you drive. What's only a slope in space for the houses is also a change in time for you.",
    },
    step: "Slopes in space-time",
    before: { lesson: "fields", what: "slopes of a field, and what the divergence means" },
    make: (r, level): Made | null => {
      const unitOf = (x: number, unit: string) => (num(abs(x)) === "1" ? unit.replace("grams", "gram") : unit);
      const show = (x: number, unit: string) => ({ text: `${x > 0 ? "It rises by" : x < 0 ? "It falls by" : "It changes by"} ${x === 0 ? `0 ${unit}` : `${num(abs(x))} ${unitOf(x, unit)}`}`, value: x });
      if (level === 1) {
        const [who, what, slopes, su, speeds, vu, per, out] = r.pick([
          ["drives along a road", "The air gets warmer toward the south", [0.5, 1, 1.5, 2, 2.5], "°C for every 100 km", [60, 80, 90, 100, 120], "km/h", 100, "°C each hour"],
          ["rides a bicycle through a valley", "The air gets warmer toward the south", [1, 1.5, 2, 3, 4], "°C for every 10 km", [15, 18, 20, 25], "km/h", 10, "°C each hour"],
          ["rows across the lake", "The lake gets deeper toward the south", [1, 2, 3, 4, 5], "m for every 100 m", [1, 1.5, 2, 2.5], "m/s", 100, "m each second"],
          ["flies a small airplane", "The ground gets higher toward the south", [2, 4, 5, 8, 10], "m for every 100 m", [40, 50, 60, 70], "m/s", 100, "m each second"],
          ["walks along a river", "The water gets saltier toward the south", [0.2, 0.4, 0.5, 0.8, 1], "grams per liter for every km", [3, 4, 5, 6], "km/h", 1, "grams per liter each hour"],
        ] as const);
        const s = r.pick<number>(slopes), v = r.pick<number>(speeds), south = r.chance(0.55), rate = ((south ? 1 : -1) * v * s) / per, name = r.pick(PEOPLE), thing = what.startsWith("The air") ? "temperature" : what.startsWith("The lake") ? "depth" : what.startsWith("The ground") ? "height of the ground" : "salt content";
        return {
          question: `${what}, by ${s} ${unitOf(s, su)}. Nothing changes over time at any one place. ${name} ${who} toward the ${south ? "south" : "north"} at ${v} ${vu} and keeps track of the ${thing} along the way. How does it change for ${name}?`,
          right: { ...show(rate, out), why: `${v} ${vu} times ${s} ${unitOf(s, su)} makes ${num(abs(rate))} ${unitOf(rate, out)}, and toward the ${south ? "south" : "north"} it goes ${south ? "up" : "down"}.` },
          wrong: [
            { ...show(0, out), why: `Nothing changes at any fixed place. But ${name} is at a different place at every moment.`, mistake: "my-view-for-all" },
            { ...show(-rate, out), why: `The size is right. But the trip goes toward the ${south ? "south, where the values are larger" : "north, where the values are smaller"}.`, mistake: "lost-direction", work: [`${v} × ${s}${per === 1 ? "" : ` / ${per}`} = ${num(abs(rate))}`] },
            { ...show((south ? 1 : -1) * v * s, out), why: `The slope is given for ${per === 1 ? "each km" : `${per} ${vu === "km/h" ? "km" : "m"}, not for one`}.`, mistake: "stopped-early", work: [`${v} × ${s} = ${num(v * s)}`] },
          ],
          solution: [`How far does ${name} get? ${v} ${vu === "km/h" ? "km in an hour" : "m in a second"}.`, `Over ${per === 1 ? "each km" : `every ${per} ${vu === "km/h" ? "km" : "m"}`} it changes by ${s}, so over this distance it changes by ${v} × ${s}${per === 1 ? "" : ` / ${per}`} = ${num(abs(rate))}.`, `${name} is heading for the ${south ? "larger" : "smaller"} values, so it ${south ? "rises" : "falls"}.`],
          sense: `Someone standing still finds no change at all. Both of them are right.`,
          // Look at the place of each moment, one after the other.
          proof: () => { const at = (x: number) => 50 + (s / per) * x; let x = 0; const first = at(x); for (let i = 0; i < 1000; i++) x += ((south ? 1 : -1) * v) / 1000; return at(x) - first; },
        };
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const [place, what, fast, fu, slopes, su, speeds, vu, per, out] = r.pick([
            ["All over the plain the air", "temperature", [-3, -2, -1, 1, 2, 3], "°C each hour", [1, 2, 3, 4], "°C for every 100 km", [50, 60, 80, 100, 120], "km/h", 100, "°C each hour"],
            ["All along the coast the water", "depth", [-2, -1, -0.5, 0.5, 1, 2], "m each hour", [1, 2, 3], "m for every km", [1, 2, 3, 4], "km/h", 1, "m each hour"],
            ["All through the tunnel the air", "smoke", [-6, -4, -2, 2, 4, 6], "mg per cubic meter each minute", [1, 2, 3], "mg per cubic meter for every 100 m", [50, 80, 100, 150], "m/min", 100, "mg per cubic meter each minute"],
          ] as const);
          const f = r.pick<number>(fast), s = r.pick<number>(slopes), v = r.pick<number>(speeds), up = r.chance(0.5), move = ((up ? 1 : -1) * v * s) / per, all = f + move, name = r.pick(PEOPLE);
          if (abs(all) < 0.05 || abs(all - f) < 0.05) return null;
          const verb = { temperature: f > 0 ? "gets warmer" : "gets colder", depth: f > 0 ? "rises" : "falls", smoke: f > 0 ? "gets smokier" : "gets clearer" }[what];
          return {
            question: `${place} ${verb} by ${num(abs(f))} ${fu}. At any moment the ${what} is also ${{ temperature: "higher", depth: "greater", smoke: "thicker" }[what]} toward the east, by ${s} ${su}. ${name} moves toward the ${up ? "east" : "west"} at ${v} ${vu}. How does the ${what} change for ${name}?`,
            right: { ...show(all, out), why: `Each place changes by ${f > 0 ? "+" : "−"}${num(abs(f))}, and the motion adds ${move > 0 ? "+" : "−"}${num(abs(move))}. Together that's ${num(all)}.` },
            wrong: [
              { ...show(f, out), why: `That's what someone standing still finds. ${name} is also moving through the slope.`, mistake: "my-view-for-all" },
              { ...show(f - move, out), why: `${name} is heading for the ${up ? "larger" : "smaller"} values. You let the motion work the other way.`, mistake: "lost-direction", work: [`${num(f)} ${plus(-move)} = ${num(f - move)}`] },
              { ...show(move, out), why: "That's only the part that comes from moving. The place itself changes too.", mistake: "part-of-package", work: [`${v} × ${s}${per === 1 ? "" : ` / ${per}`} = ${num(abs(move))}`] },
            ],
            solution: [`At a fixed place it changes by ${num(f)} ${fu}.`, `Moving adds speed times slope: ${v} × ${s}${per === 1 ? "" : ` / ${per}`} = ${num(abs(move))}, and toward the ${up ? "east that's a plus" : "west that's a minus"}.`, `Together: ${num(f)} ${plus(move)} = ${num(all)}.`],
            sense: f * move < 0 ? "The two work against each other. At just the right speed they would cancel, and nothing would change along the way." : "Both work in the same direction, so it changes faster than at any fixed place.",
            proof: () => { const at = (time: number, x: number) => 20 + f * time + (s / per) * x; return slope((time) => at(time, (up ? 1 : -1) * v * time), 1); },
          };
        }
        const V = r.pick([0.001, 0.002, 0.004, 0.005, 0.01]), I1 = r.pick([0.2, 0.3, 0.5, 0.6, 0.8, 1, 1.5]), I2 = r.pick([0.1, 0.2, 0.4, 0.5, 0.7, 0.9, 1.2]), rate = round((I1 - I2) / V, 8);
        if (abs(I1 - I2) < 0.05) return null;
        const say = (x: number) => ({ text: `It ${x > 0 ? "increases" : "decreases"} by ${many(round(abs(x), 6), "nanocoulomb")} per cubic meter each second`, value: x });
        return {
          question: `A current of ${I1} nA flows into a small box of ${V} cubic meters, and a current of ${I2} nA flows out of it. (1 nA brings 1 nanocoulomb each second.) What happens to the charge density in the box?`,
          right: { ...say(rate), why: `Each second the box ${rate > 0 ? "gains" : "loses"} ${many(round(abs(I1 - I2)), "nanocoulomb")}, and its volume is ${V} cubic meters.` },
          wrong: [
            { ...say(-rate), why: `You turned it around. More flows ${rate > 0 ? "in than out, so charge builds up" : "out than in, so the box loses charge"}.`, mistake: "lost-direction", work: [`(${I2} − ${I1}) / ${V} = ${num(-rate)}`] },
            { ...say(rate * V), why: "That's the change in charge, in nanocoulombs each second. For the density, divide by the volume of the box.", mistake: "stopped-early", work: [`${I1} − ${I2} = ${num(I1 - I2)}`] },
            { ...say((I1 + I2) / V), why: "You added the two. What flows out doesn't stay in the box, so it counts as minus.", mistake: "lost-direction", work: [`(${I1} + ${I2}) / ${V} = ${num((I1 + I2) / V)}`] },
          ],
          solution: ["Charge can't be made or destroyed. Whatever comes in and doesn't go out stays in the box.", `Each second that's ${I1} − ${I2} = ${many(round(I1 - I2), "nanocoulomb")}.`, `For each cubic meter: ${num(I1 - I2)} / ${V} = ${num(rate)}.`],
          sense: "This is ∂ρ/∂t + ∇ · j = 0 in numbers. The second term is the net flow out of each cubic meter.",
          proof: () => { let q = 0; for (let i = 0; i < 1000; i++) q += I1 / 1000 - I2 / 1000; return q / V; },
        };
      }
      const v = r.pick([0.6, 0.8, 0.28, 0.5, 0.6, 0.8]), q = rootAt(v), kind = r.int(1, 3);
      if (kind === 1) {
        const f = r.pick([0, 0, 2, 3, 4, -2, -3, 5]), s = r.not(-8, 9, [0, 1, -1]), wantTime = f === 0 ? r.chance(0.6) : true, nt = (f + v * s) / q, ns = (s + v * f) / q, out = wantTime ? nt : ns, me = wantTime ? f : s, other = wantTime ? s : f;
        if (abs(out) < 0.3 || unchanged(out, me)) return null;
        return {
          question: `A field has the slope ${num(s)} along x, and ${f === 0 ? "it doesn't change in time at any place" : `at every place it changes by ${num(f)} each second`}, in matching units. Someone runs toward plus x at ${v} of light speed. ${wantTime ? "How fast does it change in time for the runner?" : "What slope along x does the runner find?"}`,
          right: { value: out, why: wantTime ? `(${num(f)} + ${v} × ${inside(s)}) / ${mid(q)} = ${num(out)}.` : `The pattern flies past the runner, so it's shorter and steeper: ${num(s)} / ${mid(q)} = ${num(out)}.` },
          wrong: [
            { value: (me - v * other) / q, why: "You put the slope in with its own sign. But the package holds minus the slope, and together with the minus in the rule that makes a plus.", mistake: "lost-direction", work: [`(${num(me)} − ${v} × ${inside(other)}) / ${mid(q)} = ${num((me - v * other) / q)}`] },
            { value: me + v * other, why: "You mixed correctly but didn't divide by the root.", mistake: "forgot-root", work: [`${num(me)} + ${v} × ${inside(other)} = ${num(me + v * other)}`] },
            !wantTime ? { value: s * q, why: "You multiplied by the root. The pattern is shorter for the runner, so it's steeper.", mistake: "upside-down", work: [`${num(s)} × ${mid(q)} = ${num(s * q)}`] }
              : f === 0 ? { value: s / q, why: "That's the slope the runner finds. How fast the field changes is that slope times the speed.", mistake: "stopped-early", work: [`${num(s)} / ${mid(q)} = ${num(s / q)}`] }
              : { value: (v * s) / q, why: "That's only what the motion adds. The field also changes at every place by itself.", mistake: "part-of-package", work: [`${v} × ${inside(s)} / ${mid(q)} = ${num((v * s) / q)}`] },
            { value: me, why: "That's what someone standing still finds.", mistake: "my-view-for-all" },
          ].filter((w) => w.value !== 0 || me === 0),
          typed: { unit: "each " + (wantTime ? "second" : "light-second"), hint: "The motion adds speed times slope. Then divide by the root, because the runner's clock and ruler are different." },
          solution: [`The root: √(1 − ${v}²) = ${mid(q)}.`, "The four-gradient holds minus the slope: (∂/∂t, −∂/∂x). So the two minus signs make a plus.", wantTime ? `new change in time = (${num(f)} + ${v} × ${inside(s)}) / ${mid(q)} = ${num(f + v * s)} / ${mid(q)} = ${num(out)}.` : `new slope = (${num(s)} + ${v} × ${num(f)}) / ${mid(q)} = ${num(out)}.`],
          sense: wantTime ? `At low speeds you'd find just ${num(f)} + ${v} × ${inside(s)} = ${num(f + v * s)}. The root is what relativity adds.` : `The runner also finds a change in time, ${num(nt)}, where you find none.`,
          // Walk along with the runner's own clock and ruler, and look at the field itself.
          proof: () => { const field = (t: number, x: number) => f * t + s * x, seen = (t1: number, x1: number) => { const [t, x] = mixed(t1, x1, -v); return field(t, x); }; return wantTime ? seen(1, 0) - seen(0, 0) : seen(0, 1) - seen(0, 0); },
        };
      }
      if (kind === 2) {
        const s = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), chase = r.chance(0.5), k = sqrt((1 - v) / (1 + v)), out = chase ? s * k : s / k;
        return {
          question: `A wave travels toward plus x at the speed of light without changing its shape. At one place it has the slope ${s} along x, and there it changes by −${s} each second, in matching units. Someone moves ${chase ? "after it" : "toward it"} at ${v} of light speed. How steep is the wave at that place for this person?`,
          right: { value: out, why: `new slope = (${s} ${chase ? "+ " : "− "}${v} × (−${s})) / ${mid(q)} = ${num(out)}.` },
          wrong: [
            { value: chase ? s / k : s * k, why: `That's for someone moving ${chase ? "toward the wave" : "after the wave"}.`, mistake: "lost-direction", work: [`${s} × ${num(chase ? 1 + v : 1 - v)} / ${mid(q)} = ${num(chase ? s / k : s * k)}`] },
            { value: s / q, why: "That would be right for a pattern that stands still for you. This one also changes in time, and that part mixes in.", mistake: "part-of-package", work: [`${s} / ${mid(q)} = ${num(s / q)}`] },
            { value: chase ? s * (1 - v) : s * (1 + v), why: "You mixed correctly but didn't divide by the root.", mistake: "forgot-root", work: [`${s} × ${num(chase ? 1 - v : 1 + v)} = ${num(chase ? s * (1 - v) : s * (1 + v))}`] },
            { value: s, why: "Everyone finds the same speed for the wave, but not the same slope.", mistake: "my-view-for-all" },
          ],
          typed: { unit: "each light-second", hint: "new slope = (slope + v × change in time)/√(1 − v²), with v along plus x." },
          solution: [
            `The slope is ${s} and the change in time −${s}. The person's speed along x is ${chase ? v : `−${v}`}.`,
            `new slope = (slope + v × change in time)/√(1 − v²).`,
            `${s} ${chase ? "+" : "−"} ${v} × (−${s}) = ${num(chase ? s * (1 - v) : s * (1 + v))}, and dividing by ${mid(q)} gives ${num(out)}.`,
            `This person finds a change in time of −${num(out)}, the same number again. So for them too it's a wave at the speed of light.`,
          ],
          sense: chase ? "If you chase light, you find the waves stretched out, so they're less steep." : "If you fly toward light, you find the waves squeezed together, so they're steeper.",
          proof: () => { const wave = (t: number, x: number) => s * (x - t), w = chase ? v : -v, seen = (x1: number) => { const [t, x] = mixed(0, x1, -w); return wave(t, x); }; return seen(1) - seen(0); },
        };
      }
      const dt = r.int(3, 12), dx = r.not(-6, 8, [0]), f = r.pick([-2, -1, 1, 2, 3]), s = r.not(-4, 5, [0]), all = f * dt + s * dx, [T, X] = [(dt - v * dx) / q, (dx - v * dt) / q], S = (s + v * f) / q, F = (f + v * s) / q;
      if (abs(F) < 0.2 || T < 0.5 || abs(T - 1) < 0.01 || abs(S) < 0.1 || abs(X) < 0.1 || abs(S * X) < 0.3 || abs(all - S * X) < 0.12 * abs(S * X)) return null;
      return {
        question: `Between two events a field changes by ${num(all)}, and everyone agrees on that. For someone moving past, the second event is ${num(T, 4)} seconds later and ${num(abs(X), 4)} light-seconds ${X > 0 ? "farther along x" : "back along x"}, and the slope along x is ${num(S, 4)}. How fast does the field change in time for this person?`,
        right: { value: F, why: `Slope times distance is ${mid(S * X)}. The rest, ${mid(all - S * X)}, came in ${mid(T)} seconds, and that's ${num(F)} each second.` },
        wrong: [
          { value: all / T, why: "You let all of the change come from waiting. Part of it comes from the distance along x.", mistake: "part-of-package", work: [`${num(all)} / ${mid(T)} = ${num(all / T)}`] },
          { value: (all + S * X) / T, why: "You used the wrong sign for the part along x. The two parts of the change add up, one from waiting and one from walking.", mistake: "lost-direction", work: [`(${num(all)} ${plus(S * X, 4)}) / ${mid(T)} = ${num((all + S * X) / T)}`] },
          { value: all - S * X, why: "That's the change from waiting alone. You still need to divide it by the time.", mistake: "stopped-early", work: [`${num(all)} ${plus(-S * X, 4)} = ${mid(all - S * X)}`] },
        ].filter((w) => abs(w.value) > 0.02),
        typed: { unit: "each second", hint: "change = (change each second) × time + slope × distance. You know everything but the first part." },
        solution: ["Get from the first event to the second by waiting and then walking. The two changes add up.", `Walking: ${mid(S)} × ${inside(X)} = ${mid(S * X)}.`, `So waiting has to bring ${num(all)} ${plus(-S * X, 4)} = ${mid(all - S * X)}.`, `That takes ${mid(T)} seconds: ${mid(all - S * X)} / ${inside(T)} = ${num(F)} each second.`],
        sense: "This sum has a plus, and the product of two packages has a minus. That's why the space part of the four-gradient has to be minus the slope.",
        proof: () => { const seen = (t1: number) => { const [t, x] = mixed(t1, 0, -v); return f * t + s * x; }; return seen(1) - seen(0); },
      };
    },
  },
  {
    id: "four-potential", name: "Voltage and vector potential as one pair",
    spot: "One person finds a voltage φ and a vector potential A at some place, and you're asked what someone moving past finds there, or what force it leads to.",
    teach: [
      "Put a charged ball on the table. There's a voltage around it, say 100 units at your finger, and no vector potential, because nothing is moving. Now somebody flies past at 0.6 of light speed. For them it's the ball that's flying past, and a moving charge is a current. So there has to be an A, and it points the way the ball is going. The rule gives its size, 0.6 × 100 / 0.8 = 75. And the voltage has grown to 100 / 0.8 = 125.",
      "Those are two new numbers, but nothing has happened to the ball. You can check that they fit: 125² − 75² = 10,000, and 100² is the same.",
      "It works the other way too. A wire with a current and no charge has an A and no φ. For someone running along it, some of the A gets mixed into the voltage: new φ = (0 − v A)/√(1 − v²). A voltage that changes from place to place means an electric field. So the runner finds an electric force where you find a magnetic one, and it's the same pull.",
      "Watch the direction, though. Only the part of A along the motion mixes. Someone running straight away from the wire finds no voltage.",
    ],
    see: {
      demo: { plot: "fieldmix" },
      guess: "Set E to 1 and B to 0, so there are only charges at rest. Which fields does someone moving past at 0.6 find? And does the electric field get weaker, now that there's a magnetic one?",
      saw: "At 0.6 the runner finds a B of size 0.75, and E hasn't shrunk, it has grown to 1.25. The difference of their squares stays 1 at every speed. The fields do the same thing here that the potentials do.",
    },
    plan: [
      "Write down φ and the part of A along the motion. Leave the parts at right angles alone.",
      "Mix: new φ = (φ − v A)/√(1 − v²), new A = (A − v φ)/√(1 − v²).",
      "Check with φ² − A², which is the same for everyone.",
      "To find a force, look at how the new φ changes from place to place.",
      "Test the direction: for the runner, charges at rest move backward.",
    ],
    say: {
      ask: "Your friend flies past a charged ball and says there's a vector potential around it. You're sitting next to the ball and find none. Did one of you make a mistake?",
      points: ["For you the ball is at rest, so there's only a voltage", "For your friend the ball is moving, and moving charge is a current", "A current makes a vector potential", "φ and A are parts of one package, and φ² − A² is the same for both of you"],
      model: "No, we're both right. For me the ball is at rest, so I find only a voltage. For my friend the ball flies past, and a moving charge is a current, which makes a vector potential. Voltage and vector potential are two parts of one package, like time and distance. My friend finds a larger voltage than I do, but φ² − A² comes out the same for both of us.",
    },
    step: "Test the package on a wire",
    before: { lesson: "vector-potential", what: "what A is, and how B and E come from A and φ" },
    make: (r, level): Made | null => {
      const v = r.pick(SPEEDS), q = rootAt(v), root = `The root: √(1 − ${v}²) = ${mid(q)}.`;
      if (level === 1) {
        const phi = r.pick([20, 40, 60, 80, 100, 120, 150, 200, 240, 300]), wantA = r.chance(0.6), out = wantA ? (v * phi) / q : phi / q, near = r.pick(["Near a charged ball at rest", "Beside a charged comb on a table", "At one place near some charges at rest", "Close to a charged balloon that's lying still"]);
        return {
          question: `${near} the voltage is ${phi} units, and there's no vector potential. Someone flies past at ${v} of light speed. ${wantA ? "How large is the vector potential that this person finds there? Leave out the sign." : "What voltage does this person find there?"}`,
          right: { value: out, why: `${wantA ? `new A has the size ${v} × ${phi}` : `new φ = (${phi} − ${v} × 0)`} / ${mid(q)} = ${num(out)}.` },
          wrong: [
            wantA ? { value: v * phi, why: "You mixed correctly but didn't divide by the root.", mistake: "forgot-root", work: [`${v} × ${phi} = ${num(v * phi)}`] } : { value: phi, why: "That's the voltage for someone at rest. It's a time part, so it's different for someone moving past.", mistake: "my-view-for-all" },
            wantA ? { value: phi / q, why: "That's the new voltage. The size of the new vector potential is that times the speed.", mistake: "stopped-early", work: [`${phi} / ${mid(q)} = ${num(phi / q)}`] } : { value: (v * phi) / q, why: "That's the size of the new vector potential. The question asks for the voltage.", mistake: "stopped-early", work: [`${v} × ${phi} / ${mid(q)} = ${num((v * phi) / q)}`] },
            { value: out * q * q, why: "You multiplied by the root. If something is at rest for you, both parts are larger for someone moving past.", mistake: "upside-down", work: [`${wantA ? `${v} × ` : ""}${phi} × ${mid(q)} = ${num(out * q * q)}`] },
            { value: (out * q) / sqrt(1 - v), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
          ],
          typed: { unit: "units", hint: wantA ? "Use the rule for x, with φ in place of t and A in place of x." : "Use the rule for t, with φ in place of t and A in place of x." },
          solution: [root, "φ is the time part and A is the space part of one package.", wantA ? `new A = (0 − ${v} × ${phi}) / ${mid(q)} = −${num(out)}. Its size is ${num(out)}, and the minus sign says it points backward.` : `new φ = (${phi} − ${v} × 0) / ${mid(q)} = ${num(out)}.`],
          sense: `Check: ${mid(phi / q)}² − ${mid((v * phi) / q)}² gives ${num(phi * phi)}, which is ${phi}², up to rounding.`,
          proof: () => abs(mixed(phi, 0, v)[wantA ? 1 : 0]),
        };
      }
      if (level === 2) {
        const phi = r.pick([10, 20, 30, 40, 50, 60, 80, 100]), A = r.not(-9, 9, [0, 1, -1]) * 10, across = r.chance(0.3), dir = r.sign(), w = dir * v, wantPhi = across || r.chance(0.6), mix = across ? 0 : A;
        const nPhi = (phi - w * mix) / q, nA = (A - w * phi) / q, out = wantPhi ? nPhi : nA, [me, partner] = wantPhi ? [phi, A] : [A, phi];
        if (abs(out) < 4 || unchanged(out, me)) return null;
        return {
          question: `At one place you find a voltage of ${phi} and a vector potential of ${num(abs(A))} units that points along ${A > 0 ? "plus" : "minus"} ${across ? "y" : "x"}. Someone flies past at ${v} of light speed along ${dir > 0 ? "plus" : "minus"} x. What ${wantPhi ? "voltage" : "part of A along x"} does this person find there, in the same units?`,
          right: { value: out, why: across ? `A is at right angles to the motion, so only φ counts: ${phi} / ${mid(q)} = ${num(out)}.` : `${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}, divided by the root ${mid(q)}.` },
          wrong: [
            ...(across ? [
              { value: (phi - w * A) / q, why: "You mixed in an A that's at right angles to the motion. Its part along the motion is zero.", mistake: "all-directions-mix", work: [`(${phi} − ${inside(w)} × ${inside(A)}) / ${mid(q)} = ${num((phi - w * A) / q)}`] },
              { value: phi, why: "A doesn't mix in here, but you still need the root, because for this person the charges move past.", mistake: "my-view-for-all" },
              { value: phi * q, why: "You multiplied by the root. The voltage grows for someone moving past.", mistake: "upside-down", work: [`${phi} × ${mid(q)} = ${num(phi * q)}`] },
            ] : [
              { value: (me + w * partner) / q, why: "A sign got lost. Compare the direction of A with the direction of the flight.", mistake: "lost-direction", work: [`(${num(me)} + ${inside(w)} × ${inside(partner)}) / ${mid(q)} = ${num((me + w * partner) / q)}`] },
              { value: me - w * partner, why: "You mixed correctly but didn't divide by the root.", mistake: "forgot-root", work: [`${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}`] },
              { value: me, why: "That's what you find. For someone moving past, the two parts mix.", mistake: "my-view-for-all" },
              { value: wantPhi ? nA : nPhi, why: wantPhi ? "That's the new vector potential. The question asks for the voltage." : "That's the new voltage. The question asks for the vector potential.", mistake: "stopped-early" },
            ]),
          ].filter((m) => abs(m.value) > 0.5),
          typed: { unit: "units", hint: across ? "What part of A lies along the motion?" : `${wantPhi ? "new φ = (φ − v A)/√(1 − v²)" : "new A = (A − v φ)/√(1 − v²)"}. If v or A points along minus x, it's negative.` },
          solution: across ? [root, `The flight is along x, and A points along y. The part of A along x is zero, so nothing mixes in.`, `new φ = (${phi} − ${inside(w)} × 0) / ${mid(q)} = ${num(out)}.`] : [root, `Only the part of A along the motion mixes with φ. Here that's all of it: A = ${num(A)}, and v = ${num(w)}.`, `${wantPhi ? "new φ" : "new A"}: ${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}, and dividing by ${mid(q)} gives ${num(out)}.`],
          sense: across ? "The part of A along y stays as it is, just like a distance at right angles to the motion." : `Check: ${phi}² − ${inside(A)}² = ${num(phi * phi - A * A)}, and the new pair, ${mid(nPhi)} and ${mid(nA)}, gives the same, up to rounding.`,
          proof: () => mixed(phi, mix, w)[wantPhi ? 0 : 1],
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const I = r.pick([2, 5, 10, 15, 20, 50, 100]), cm = r.pick([1, 2, 3, 4, 5, 8, 10]), B = (2e-7 * I) / (cm / 100), E = (v * 3e8 * B) / q, ask = r.chance(0.35);
        if (ask) {
          const t = r.pick([1, 2, 4, 5, 10]), F = r.pick([2, 3, 4, 5, 8, 10]);
          return {
            question: `An electron flies at ${v} of light speed along a neutral wire that carries a current. For you, a sideways force of ${F} units acts on it for ${t} ns (1 ns is a billionth of a second). How large is that force for someone flying along with the electron, in the same units?`,
            right: { value: F / q, why: `Their clock shows only ${mid(t * q)} ns, and the sideways momentum has to come out the same: ${F} × ${t} / ${mid(t * q)} = ${num(F / q)}.` },
            wrong: [
              { value: F, why: "Then the electron would gain less sideways momentum for this person than for you. But sideways momentum doesn't mix, so you have to agree on it.", mistake: "my-view-for-all" },
              { value: F * q, why: "You made the force weaker. It acts for a shorter time, so it has to be stronger to do the same.", mistake: "upside-down", work: [`${F} × ${mid(q)} = ${num(F * q)}`] },
              { value: F * t, why: "That's the sideways momentum. Now divide it by the time that passes for this person.", mistake: "stopped-early", work: [`${F} × ${t} = ${num(F * t)}`] },
            ],
            typed: { unit: "units", hint: "Force times time is the sideways momentum gained. What do you both agree on: the force, the time or the momentum?" },
            solution: [root, `The clock that flies along runs slow, so it shows ${t} × ${mid(q)} = ${mid(t * q)} ns.`, `The sideways momentum is force times time, ${F} × ${t} = ${num(F * t)}. It's at right angles to the motion, so it's the same for both of you.`, `So the force is ${num(F * t)} / ${mid(t * q)} = ${num(F / q)} units.`],
            sense: "You call the force magnetic. For someone flying along, the electron is at rest and can't feel a magnetic force, so they call it electric. It's the same push.",
            proof: () => solve((x) => { let mine = 0, theirs = 0; const own = solve((s) => mixed(s, 0, -v)[0] - t, 0, t); for (let i = 0; i < 1000; i++) { mine += (F * t) / 1000; theirs += (x * own) / 1000; } return theirs - mine; }, 0, F * 100),
          };
        }
        return {
          question: `A long straight wire carries ${I} A and is neutral. Someone flies along it at ${v} of light speed, ${cm} cm away. How strong is the electric field for this person, in thousand volts per meter? Use B = 2 × 10⁻⁷ × I/r and c = 3 × 10⁸ m/s.`,
          right: { value: E / 1000, why: `Their voltage comes from A alone, and its slope gives E = v B/√(1 − v²) = ${num(v * 3e8)} × ${mid(B)} / ${mid(q)} = ${num(E)} V/m.` },
          wrong: [
            { value: (E * q) / 1000, why: "You used v B without the root. The new voltage is −v A divided by the root, so its slope is divided by the root too.", mistake: "forgot-root", work: [`${num(v * 3e8)} × ${mid(B)} = ${num(E * q)} V/m`] },
            { value: (E * q * q) / 1000, why: "You multiplied by the root. For someone flying past, the field is stronger than v B, not weaker.", mistake: "upside-down", work: [`${num(E * q)} × ${mid(q)} = ${num(E * q * q)} V/m`] },
            { value: (3e8 * B) / 1000, why: "You left out how fast this person is flying. Without motion, no A gets mixed into the voltage.", mistake: "stopped-early", work: [`3 × 10⁸ × ${mid(B)} = ${num(3e8 * B)} V/m`] },
            { value: (E * q) / sqrt(1 - v) / 1000, why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
          ],
          typed: { unit: "thousand V/m", hint: "new φ = −v A/√(1 − v²). As you move away from the wire, the slope of A has the size of B." },
          solution: [
            `For you φ = 0, and B = 2 × 10⁻⁷ × ${I} / ${num(cm / 100)} = ${mid(B)} teslas.`,
            "For someone flying along, new φ = −v A/√(1 − v²). Their distance from the wire stays the same, so nothing changes in time, and E is just the slope of this φ.",
            "Going away from the wire, A changes by B for each meter. So E = v B/√(1 − v²).",
            `v is ${v} × 3 × 10⁸ = ${num(v * 3e8)} m/s, so ${num(v * 3e8)} × ${mid(B)} / ${mid(q)} = ${num(E)} V/m, or ${num(E / 1000)} thousand.`,
          ],
          sense: "Real electrons in wires only crawl, and we never fly this fast. But a weak force of this kind, acting on a huge number of charges, is what turns every motor.",
          // Count charge instead: the wire holds v I/c² of charge on each meter for this person, divided by the root. Then Gauss.
          proof: () => { const each = mixed(0, I / 3e8, v)[0]; return abs(each) / (2 * PI * (1 / (4 * PI * 1e-7 * 9e16)) * (cm / 100)) / 1000; },
        };
      }
      const big = r.pick([50, 60, 80, 100, 120, 150, 200]), small = r.pick([10, 15, 20, 30, 40, 45, 60, 75, 90]);
      if (small > 0.9 * big) return null;
      if (kind === 2) {
        const noA = r.chance(0.5), [phi, A] = noA ? [big, small] : [small, big], best = small / big, left = sqrt(big * big - small * small);
        return {
          question: `At one place you find a voltage of ${phi} and a vector potential of ${A} units along x. Someone moves along x at just the speed where ${noA ? "no vector potential" : "no voltage"} is left there. How large is the ${noA ? "voltage" : "vector potential"} for this person?`,
          right: { value: left, why: `The product is the same for both of you: ${big}² − ${small}² = ${num(left * left)}, and the root of that is ${num(left)}.` },
          wrong: [
            { value: big, why: "The other part can't disappear and leave this one as it was. When one of them changes, so does the other.", mistake: "my-view-for-all" },
            { value: Math.hypot(big, small), why: "You added the squares. Here it's the difference that everyone agrees on.", mistake: "plus-for-minus", work: [`√(${big}² + ${small}²) = ${num(Math.hypot(big, small))}`] },
            { value: big - small, why: "You subtracted the numbers without squaring them.", mistake: "root-without-square", work: [`${big} − ${small} = ${big - small}`] },
            { value: best, why: "That's how fast this person has to move. The question asks for what's left.", mistake: "stopped-early", work: [`${small} / ${big} = ${mid(best)}`] },
          ],
          typed: { unit: "units", hint: "φ² − A² is the same for both of you, and one of the two is zero for this person." },
          solution: ["φ and A along x are a pair, so φ² − A² is the same for everyone.", `For you it's ${phi}² − ${A}² = ${num(phi * phi - A * A)}.`, noA ? `For this person A is zero, so φ² is ${num(left * left)}.` : `For this person φ is zero, so −A² is ${num(phi * phi - A * A)}, and A² is ${num(left * left)}.`, `The root of that is ${num(left)}.`],
          sense: `It takes a speed of ${small}/${big} = ${mid(best)} of light speed. ${noA ? "Nobody could find zero voltage here, because the product is above zero for everyone." : "Nobody could find zero vector potential here, because the product is below zero for everyone."}`,
          proof: () => { const speed = solve((x) => mixed(phi, A, x)[noA ? 1 : 0], 0, 0.99); return abs(mixed(phi, A, speed)[noA ? 0 : 1]); },
        };
      }
      const A0 = r.pick([10, 20, 30, 40, 50, 60]), phi0 = r.pick([10, 20, 30, 40, 50, 60, 80]), w = r.pick([0.6, 0.8, 0.28, 0.5]), k = rootAt(w), p1 = (phi0 + w * A0) / k, a1 = (A0 + w * phi0) / k;
      if (abs(phi0 - A0) < 5) return null;
      return {
        question: `At one place you find a voltage of ${phi0} and a vector potential of ${A0} units along x. Someone flying past along x finds a voltage of ${num(p1, 4)} there. How large is the vector potential along x for this person?`,
        right: { value: a1, why: `φ² − A² is the same for both of you: ${phi0}² − ${A0}² = ${num(phi0 * phi0 - A0 * A0)}. So A² = ${num(p1, 4)}² ${plus(A0 * A0 - phi0 * phi0)} = ${mid(a1 * a1)}.` },
        wrong: [
          { value: A0 + (p1 - phi0), why: "You let both grow by the same amount. What stays the same is the difference of the squares, not the plain difference.", mistake: "root-without-square", work: [`${A0} + ${num(p1 - phi0)} = ${num(A0 + p1 - phi0)}`] },
          { value: (A0 * p1) / phi0, why: "You let both grow by the same factor. Then φ² − A² would change too, and it has to stay the same.", mistake: "upside-down", work: [`${A0} × ${num(p1 / phi0)} = ${num((A0 * p1) / phi0)}`] },
          { value: A0, why: "If the voltage is different for this person, the vector potential has to be different too.", mistake: "my-view-for-all" },
          { value: a1 * a1, why: "That's the square of it. You still need to take the root.", mistake: "stopped-early", work: [`${num(p1, 4)}² ${plus(A0 * A0 - phi0 * phi0)} = ${mid(a1 * a1)}`] },
        ],
        typed: { unit: "units", hint: "You don't need to know the speed. Which number do you both agree on?" },
        solution: ["We aren't given the speed, but we don't need it. φ² − A² is the same for both of you.", `For you: ${phi0}² − ${A0}² = ${num(phi0 * phi0 - A0 * A0)}.`, `For the other person ${num(p1, 4)}² − A² has to be the same, so A² = ${mid(p1 * p1)} ${plus(A0 * A0 - phi0 * phi0)} = ${mid(a1 * a1)}.`, `A = ${num(a1)} units.`],
        sense: "You could also work out the speed first and get the same answer, but that takes much longer.",
        proof: () => { const speed = solve((x) => mixed(phi0, A0, -x)[0] - p1, 0, 0.95); return mixed(phi0, A0, -speed)[1]; },
      };
    },
  },
  {
    id: "both-views", name: "Electric or magnetic? It depends on who's looking", concept: true,
    spot: "Two people move past each other and look at the same charges, wires or magnets. You're asked which fields each of them finds, or who explains it correctly.",
    teach: [
      "Two people are sitting at a table with a can of beans on it. One looks down from above and sees a circle. The other looks from the side and sees a rectangle. Nobody argues about it, because there's one can, and what you see depends on where you look from.",
      "With electric and magnetic fields, what matters is how you're moving, not where you're sitting. If you're at rest beside a charge, you find only an electric field. If you move past it, you find an electric field and a magnetic one. But there's only one field out there.",
      "So you don't need new laws for each person. Take the charges the way this person finds them, at rest or moving. Charges at rest make E, and moving charges make E and B. Then let the fields push: E pushes every charge, and B pushes only charges that move.",
      "What happens has to be the same for everyone. If a lamp lights, a meter moves, or two beams drift apart, everybody sees it. People can differ only in what they call electric and what they call magnetic. And no motion can turn the field of charges at rest into a purely magnetic one, because E² − B², in matching units, is the same for everyone.",
    ],
    see: {
      demo: { plot: "fieldmix" },
      guess: "For someone at rest E is 1 and B is 2, at right angles to your path. Can you run so that the electric field is gone for you? And is there a speed where the magnetic one is gone?",
      saw: "At half the speed of light E is zero, and B is 1.73. But B never gets to zero, however you run. Whichever field is larger for one person is larger for everyone, and E² − B² is −3 at every speed.",
    },
    plan: [
      "Pick one person and stick with them.",
      "Which charges are at rest for them, and which are moving? Charges at rest make E, and moving charges make E and B.",
      "Which charge is being pushed, and is it moving for them? B pushes only what moves.",
      "Do the same for the other person.",
      "Compare what happens. That has to agree, even if the explanations don't.",
    ],
    say: {
      ask: "Is the force between two wires with currents magnetic or electric?",
      points: ["For someone at rest beside the wires they're neutral, so the force is magnetic", "For someone running along, the wires are charged", "Then some or all of the force is electric", "Both of them see the wires pulled together"],
      model: "It depends on who's describing it. If I stand beside the wires, they're neutral for me, and I call the pull magnetic. For somebody running along with the electrons, those electrons are at rest, so a magnetic field can't pull on them. But for this person the other wire is charged, and its electric field pulls them. We both see the wires move together. How much of the force we call electric and how much magnetic depends on how we're moving.",
    },
    step: "A magnet and a coil",
    before: { lesson: "magnetostatics", what: "the wire with a current, and the charge moving along beside it" },
    make: fromCases({
      1: [
        (r) => {
          const what = r.pick(["a beam of electrons in a long empty tube", "a beam of protons in an accelerator", "a jet of charged dust in a paint shop", "a swarm of charged particles from the Sun"]);
          return {
            question: `You fly along beside ${what}, exactly as fast as the particles. Which fields do you find around them?`,
            right: ["Only an electric field, because the beam is at rest for you", "Charges at rest make no magnetic field."],
            wrong: [
              ["Only a magnetic field, because the beam is a current", "It's a current for someone standing still. For you nothing is moving, and the charges are still charges.", "my-view-for-all"],
              ["An electric and a magnetic field, as with every beam", "That's true for someone standing still. A current is charge moving past you, and here none does.", "my-view-for-all"],
            ],
            solution: ["Stick with one person: you, flying along.", "For you the particles are at rest. So there's charge, but no current.", "Charge makes an electric field. With no current, and nothing changing, there's no magnetic one."],
            sense: "Somebody on the ground finds both fields, and neither of you is wrong.",
            because: "For you ρ isn't zero but j is. A steady magnetic field comes from j, the space part of that pair, and for you it's gone.",
          };
        },
        (r) => {
          const [thing, still, mover] = r.pick([["A charged balloon lies on a table", "an ant that's sitting beside it", "a fly that whizzes past"], ["A charged comb lies on a bench", "a boy who's sitting next to it", "a cyclist who rides by"], ["A charged metal ball stands in a hall", "a visitor who's looking at it", "a child who runs past it"], ["A charged satellite drifts in space", "an astronaut who's floating beside it", "a probe that shoots past"]] as const), [sits, passes] = [still, mover].map((x) => x.replace(/^an? /, "the "));
          return {
            question: `${thing}. There are two observers nearby: ${still}, and ${mover}. For whom is there a magnetic field?`,
            right: [`Only for ${passes}`, "For this observer the charge moves past, and a moving charge is a current."],
            wrong: [
              ["For neither of them, because charge at rest makes no magnetic field", `It's at rest for ${sits}, but not for ${passes}.`, "my-view-for-all"],
              ["For both, because otherwise one of them would be wrong", "They're allowed to differ here. How much of the field is magnetic depends on how you're moving.", "one-is-right"],
            ],
            solution: [`Take them one at a time. For ${sits} the charge is at rest, so there's only an electric field.`, `For ${passes} the charge is moving, so there's a current as well.`, "A current makes a magnetic field, so this observer finds both kinds."],
            sense: "At everyday speeds the magnetic part is tiny, but good instruments can detect it.",
            because: "A row of charges and a current differ only in whether they move past you. If you put charges on a spinning wheel, a compass needle beside it really does turn. People tried that long ago.",
          };
        },
        (r) => {
          const [way, other] = r.pick([["You push a magnet into a coil that's lying still", "you leave the magnet where it is and push the coil over it just as fast"], ["You push a coil over a magnet that's lying still", "you leave the coil where it is and push the magnet into it just as fast"]] as const), what = r.pick(["a lamp at the coil lights up for a moment", "a meter at the coil shows 3 mA for a moment"]);
          return {
            question: `${way}, and ${what}. Now ${other}. What happens?`,
            right: ["The same as before, because they meet just as fast", "Only their motion relative to each other counts. Nothing in the coil can tell which of the two you call moving."],
            wrong: [
              ["Nothing, because now the wrong one of the two is moving", "Then you could tell who's really moving. But all steady views are equally good, and the same laws hold in each.", "one-is-right"],
              ["The same thing, but only half as strong", "Why would half of it be missing? The magnet and the coil are the same, and so is their motion past each other.", "one-is-right"],
            ],
            solution: ["Ask how fast the two move past each other. That's the same in both cases.", "Imagine riding on the part that's pushed now. For you it's at rest and the other one comes toward you, so it's the first case again.", "The laws are the same for every steady observer, so the coil does the same thing."],
            sense: "Einstein started his paper of 1905 with exactly this example.",
            because: "Now let each of them move halfway to meet the other. You could call one of them moving, or the other, or both, but the coil does only one thing.",
          };
        },
        (r) => {
          const what = r.pick(["You heat a copper pan until it glows", "You heat a steel nail in a flame", "You take a cold piece of silver out of liquid air, and it warms up", "You heat the wire of a lamp to 2,500 °C"]);
          return {
            question: `${what}. Its electrons speed up, while its heavy atoms hardly do. Does that give the metal an electric charge?`,
            right: ["No, it stays neutral, because speed doesn't change charge", "There are as many electrons as before, and they still balance the same nuclei."],
            wrong: [
              ["Yes, it becomes negative, because fast charges count for more", "Then every stove would give you a shock. People have looked for this very carefully and never found it.", "charge-changes"],
              ["Yes, it becomes positive, because moving things shrink", "Lengths shrink. Charge isn't a length, it's something you count.", "charge-changes"],
            ],
            solution: ["Ask whether an electron has a different charge when it moves faster.", "If it did, plus and minus would get out of balance whenever something is heated.", "Things don't become charged just by being hot. So the charge of a particle is the same at any speed."],
            sense: "Very hot metal does lose some electrons to the space around it. But then it's missing electrons that have left, which is a different thing entirely.",
            because: "A helium atom and a hydrogen molecule both have two protons and two electrons. In helium the electrons are much faster, but both gases are neutral, to better than one part in a billion billion.",
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["a small ball with a positive charge", "a proton"]);
          return {
            question: `${who} is standing beside a wire with a current. For ${who} the wire is neutral, and ${what} flies along it in the direction of the current. ${who} says the magnetic field pulls it toward the wire. What does someone flying along with it say?`,
            right: ["For me the wire is charged, so the pull is electric", "For this person the charge is at rest, so a magnetic field can't push it. But the wire is no longer neutral."],
            wrong: [
              ["For me there's no force, because the charge is at rest", "Then it would stay beside the wire for one person and hit it for the other. That can't be.", "one-field-only"],
              [`${who} is right, and the force is magnetic for me too`, "A magnetic field pushes only what moves. For this person the charge is at rest.", "my-view-for-all"],
            ],
            solution: ["Stick with the person flying along. For them the charge is at rest, so B does nothing to it.", "But it gets pulled to the wire, and both of them see that. So there has to be an electric field.", "It comes from the wire. Some of the current gets mixed into the charge density: new ρ = (0 − v j)/√(1 − v²). That's negative, and it attracts plus."],
            sense: "It's the same pull with two different names.",
            because: "The voltage says the same. For the person standing still there's only an A along the wire. For someone flying along, new φ = −v A/√(1 − v²), which changes from place to place, and that means an electric field.",
          };
        },
        (r) => {
          const metal = r.pick(["gold", "mercury", "lead", "platinum"]), n = { gold: 79, mercury: 80, lead: 82, platinum: 78 }[metal];
          return {
            question: `In ${an(metal)} atom the innermost electrons move at more than half the speed of light, while the nucleus is at rest. The atom has ${n} electrons, and ${n} protons in its nucleus. Is it charged?`,
            right: ["No, you count charge, and there are as many plus as minus", "A moving charge is exactly as large as one at rest."],
            wrong: [
              ["Yes, a little negative, because the fast electrons have more charge", "Energy grows with speed. Charge doesn't, or no heavy atom would be neutral.", "charge-changes"],
              ["Yes, a little positive, because the electrons shrink and their charge does too", "A length gets shorter. A number that you count doesn't.", "charge-changes"],
            ],
            solution: [`Count them: ${n} plus charges and ${n} minus charges.`, "Speed changes lengths, times and energies, but not the charge of an electron.", "So the total is zero, however fast the electrons are."],
            sense: "Atoms with slow electrons and atoms with fast ones are neutral to the same amazing precision.",
            because: `If charge changed with speed, ${metal} and hydrogen couldn't both be neutral. One block of ${metal} would push another away with a huge force, but you can put two of them side by side and nothing happens.`,
          };
        },
        (r) => {
          const lights = r.pick(["The lamp at the coil lights up", "The meter at the coil shows a current", "A bell at the coil rings"]);
          return {
            question: `A train carries a strong magnet past a coil beside the track. ${lights}. A passenger says: a coil came past my magnet, and the magnetic field pushed the electrons in it. A man beside the track says: the magnetic field changed here, and that made an electric field in the coil. Who do you believe?`,
            right: ["Both, because each uses the same laws in their own view", "For the passenger the coil is moving, and for the man it's the magnet. Both get the same current."],
            wrong: [
              ["The man, because he and the coil are really at rest", "The track turns with the Earth and flies around the Sun. No view is the one that's at rest.", "one-is-right"],
              ["The passenger, because only the magnet makes the field", "It doesn't matter where the field comes from. The electrons in the coil get pushed in both views.", "one-is-right"],
            ],
            solution: ["For the passenger the magnet is at rest, so B doesn't change. The coil moves, and v × B pushes its electrons.", "For the man the coil is at rest, so B can't push its electrons. But B is changing, and a changing B makes an E.", `Both find the same push on the electrons, except for the root that belongs to their clocks. ${lights} for both.`],
            sense: "The only wrong story would be one that ends without a current.",
            because: "Now swap things around and put the coil on the train and the magnet beside the track. The two people swap explanations word for word, and nothing else changes.",
          };
        },
        {
          question: "Two electrons fly side by side, as in a beam. Someone standing beside the beam says: they push each other apart electrically, but as two currents side by side they also pull each other together a little. What does someone flying along with them say?",
          right: ["There's only the electric push, and no pull", "For this person both electrons are at rest, so there's no current and no magnetic force."],
          wrong: [
            ["The same thing: an electric push and a magnetic pull", "The pull needs moving charges. For someone flying along they're at rest.", "my-view-for-all"],
            ["There's only the magnetic pull, because the two are a current", "Two charges at rest aren't a current. And if they came together for one person, they'd have to come together for the other as well.", "one-field-only"],
          ],
          solution: ["Stick with the person flying along. The electrons are at rest.", "Charges at rest push each other apart, and that's all that happens.", "Both people see the two drift apart. For the one beside the beam it goes more slowly, and he says it's because the magnetic pull holds them back. The one flying along says: no, for you my clock runs slow, and so does everything else that happens here."],
          sense: "That's why fast beams spread so little. In an accelerator the push is almost canceled.",
          because: "The electrons have to drift apart for everyone. In the view where they're at rest there's only the push, so the pull can't win for anybody.",
        },
        (r) => {
          const which = r.pick(["the poles of a loudspeaker magnet", "the poles of a large horseshoe magnet", "the coils of a hospital scanner"]);
          return {
            question: `For someone standing beside it, there's a strong magnetic field between ${which} and no electric one. A fast proton shoots through, at right angles to the field lines. What does someone flying along with the proton find?`,
            right: ["Both fields, and the electric one pushes the proton", "For this person the proton is at rest. It still gets pushed, and only E can do that."],
            wrong: [
              ["Only the magnetic field, and it pushes the proton sideways", "A magnetic field pushes only what moves. For this person the proton is at rest.", "my-view-for-all"],
              ["Only an electric field, because the magnetic one has turned into it", "The magnetic field is still there, and it has even grown. The electric one is there as well.", "one-field-only"],
            ],
            solution: ["The proton's path bends, and everybody sees that. So for the person flying along, something has to push it.", "It's at rest for them, so it can't be B. There has to be an electric field.", "For this person the magnet itself is flying past, and its field is a mixture of both kinds."],
            sense: "In matching units the new E has the size v B/√(1 − v²), which is always smaller than the new B.",
            because: "E² − B² is the same for everyone. Beside the magnet it's 0 − B², which is less than zero. So it's less than zero for everybody, and nobody can find that B is gone.",
          };
        },
      ],
      3: [
        (r) => {
          const what = r.pick(["a charged ball", "a long charged rod", "a charged cloud"]);
          return {
            question: `There's only an electric field around ${what} at rest. Someone wants to run so fast that only a magnetic field is left. Can that work?`,
            right: ["No, because E² − B² is above zero for one person, so it is for everyone", "The runner finds a magnetic field too, but the electric one is always larger."],
            wrong: [
              ["Yes, close to the speed of light the electric field has turned into a magnetic one", "One doesn't turn into the other. Both grow together, and the difference of their squares stays the same.", "one-field-only"],
              ["Yes, by running fast enough in the opposite direction", "Running the other way only turns B around. It doesn't make E any smaller.", "lost-direction"],
            ],
            solution: ["At rest B is zero, so E² − B² is above zero.", "In matching units, every steady observer gets the same number for this.", "If E were zero for someone, the number would be below zero for them. So nobody can find that."],
            sense: "Time and distance work the same way. If two flashes happen at one place, one after the other, nobody can find them happening at the same moment.",
            because: "For the runner all of the charge is still there. By Gauss's law, electric field lines come out of every charge, whether it's at rest or moving. So they can't be gone.",
          };
        },
        {
          question: "Two beams of electrons fly side by side at the same speed. For someone standing beside them, the magnetic pull between them grows with the speed. Could it become stronger than the electric push, so that the beams run together?",
          right: ["No, because someone flying along sees the beams only drift apart", "In that view there's only the electric push. And whether the beams meet has to be the same in every view."],
          wrong: [
            ["Yes, if they're fast enough, because two currents side by side attract each other", "They do. But the beams are charged as well, and charges of the same kind repel. Near the speed of light the pull gets close to the push, but it never reaches it.", "one-field-only"],
            ["Yes for someone standing beside them, and no for someone flying along", "Stories may differ. But whether two beams meet on a screen is something that happens, and everyone has to agree on it.", "one-is-right"],
          ],
          solution: ["Look for the view where it's easiest, and fly along with the beams.", "There all the electrons are at rest, and there's only the electric push. The beams drift apart.", "Whether they drift apart or meet is something that happens. So it's the same for someone standing beside them.", "In that view the push always has to win too, though by less and less as the beams get faster."],
          sense: "If you work it out, the pull is v² times the push. At 0.6 it cancels 36% of it, and only at the speed of light would it cancel all of it.",
          because: "Let the beams leave two marks on a screen. The distance between the marks is at right angles to the motion, so everybody measures the same. If it's larger than at the start for one person, it's larger for all of them.",
        },
        (r) => {
          const [v, q] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.96, 0.28], [0.28, 0.96]] as const);
          return {
            question: `You see a charge beside a wire pulled in by a force of 1 unit for 1 second. Someone flying along with it at ${v} of light speed finds a force of ${mid(1 / q)} units for ${q} seconds. What do the two of you agree on?`,
            right: ["The momentum toward the wire that the charge gains", `Force times time is 1 × 1 for you, and ${mid(1 / q)} × ${q} = 1 for the other person. Momentum at right angles to the motion doesn't mix.`],
            wrong: [
              ["The force, because one of the two measured it wrong", "You both measured correctly. Force is momentum per second, and your seconds differ.", "one-is-right"],
              ["The time, because you both watched from the same start to the same finish", "The moving clock runs slow, so less time passes on it between the same two events.", "my-view-for-all"],
            ],
            solution: ["Momentum along the motion mixes with the energy. Momentum at right angles to it stays as it is.", "The force points at the wire, at right angles to the motion. So the gain is the same for both of you.", `Check: 1 × 1 = 1 and ${mid(1 / q)} × ${q} = 1.`],
            sense: "So the two forces have to differ. If they were equal, the gains in momentum wouldn't be.",
            because: "Let the charge hit the wire. How deep a dent it makes can't depend on who tells the story, and the dent comes from its momentum toward the wire.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `A neutral wire with a current lies along x. ${who} doesn't run along it, but straight away from it. You find φ = 0 everywhere, and so does ${who}. Is there an electric field for ${who}?`,
            right: [`Yes, along the wire, because A changes in time for ${who}`, `Around ${who}, A gets weaker and weaker. E has two sources: the slope of φ, and the change of A in time.`],
            wrong: [
              ["No, because without a voltage there's no electric field", "That's true only as long as A doesn't change. Here it does.", "part-of-package"],
              ["Yes, toward the wire, just as for someone running along it", "For that, the voltage would have to change from place to place. Here it's zero everywhere.", "all-directions-mix"],
            ],
            solution: ["Only the part of A along the motion mixes into φ. A lies along the wire, and the motion is at right angles to it. So φ stays zero.", `But A is weaker farther out. ${who} keeps getting to places with a smaller A, so for ${who} A changes in time.`, "E = −∇φ − ∂A/∂t. The first part is zero but the second isn't, and it points along the wire."],
            sense: "You'd say that a charge moving away from the wire is pushed by v × B, which points along the wire. So the two fit together.",
            because: "Let a charge run away from the wire. You see its path bend along the wire. For someone going with it, it's at rest, so only an E along the wire can do that.",
          };
        },
        {
          question: "An airplane flies through the Earth's magnetic field. People on the ground say: v × B pushes the electrons in the wings toward one tip, until a voltage of about a volt holds them back. The pilot connects the two wing tips with a wire and a voltmeter inside the airplane. What does it show?",
          right: ["Nothing, because the electrons in the wire are pushed just as much", "The wire and the wings move together. Around the closed loop, the pushes cancel."],
          wrong: [
            ["About a volt, just as the people on the ground worked it out", "They worked out the push in the wings. But the wire of the meter flies through the same field, so the same push acts in it. Nothing is left over to drive a current around.", "my-view-for-all"],
            ["Nothing, because there's no magnetic field in an airplane", "The Earth's field is there too. The pilot's compass detects it.", "one-field-only"],
          ],
          solution: ["Take the pilot's view. The airplane is at rest, and the Earth's magnetic field is rushing past. So there's an electric field from tip to tip.", "It moves the electrons in the wings until their own field cancels it. Exactly the same happens in the wire of the meter.", "Around the loop, over the wing and back through the wire, nothing is left over. The meter shows nothing."],
          sense: "If it did show something, the pilot could read off the speed over the ground without looking outside. There's no way to detect steady motion like that.",
          because: "Draw the loop of wing and wire. As the airplane flies along, the number of magnetic field lines through it stays the same. Unless that number changes, there's no voltage around the loop.",
        },
      ],
    }),
  },
  {
    id: "same-for-all", name: "Laws that are true for everyone", concept: true,
    spot: "You're shown a law, a product or a short formula with labels, and asked whether everyone who moves steadily can agree on it, what it says, or what it's good for.",
    teach: [
      "Two cooks write down a recipe for a cake. One writes: put the bowl 30 cm left of the oven. The other writes: use twice as much flour as sugar. In another kitchen the first line is useless, while the second works as well as before. A law of nature should be like the second line. It can't depend on where you're standing, or on how you're moving.",
      "You can see at a glance whether a law is like that, by the way it's put together. When someone moves past, the four parts of a package mix by one rule. If one whole package equals another, both sides mix the same way, and they stay equal. If a full product equals a number, that number is the same for everyone. An equation between single parts has no such protection.",
      "The labels do the bookkeeping. A label that appears once, as in A_μ, means a package with four parts. A label that appears twice, as in ∇_μ j_μ, means a full product, which is one number: time times time, minus the three space products. In a law, the same label has to be left over on both sides.",
      "Maxwell's equations pass this test: □² A_μ = j_μ/ε₀. So whatever you try with magnets, coils and light in a closed cabin that moves steadily, it works just as it does at rest.",
    ],
    see: {
      demo: { plot: "addspeeds" },
      guess: "A ship flies at half the speed of light. Something on board runs forward at 0.6 of light speed, and from outside we measure 0.846 for it. Now raise the speed on board to 1, so that it's a flash of light. What will we measure? And will it matter how fast the ship is flying?",
      saw: "We measure 1, whatever the speed of the ship. No other speed does that. A wave that goes 0.6 on board goes 0.846 for us, so the crew and we write down different equations for it. A wave at the speed of light has the same equation for everyone, which is why □² can appear in a law for everyone.",
    },
    plan: [
      "Look for labels that appear once. They have to be the same on both sides.",
      "A label that appears twice is used up. It makes one number that everyone agrees on.",
      "Single parts, or only time, or only space: that's true for one observer only.",
      "To open the short form, put t, x, y and z in place of the label, one after the other.",
    ],
    say: {
      ask: "What does □² A_μ = j_μ/ε₀ tell us that the four long equations don't?",
      points: ["It says the same thing about the fields", "But it shows that both sides are packages", "So if it's true for one steady observer, it's true for all of them", "And so no electrical experiment can show a steady speed"],
      model: "About the fields it says exactly the same as the long ones, and to calculate something I have to open it up again. But it shows one thing at a glance. There's a whole package on each side, and packages change together when somebody moves past. So if the law is true for one steady observer, it's true for every one of them. That's why nobody in a closed cabin can find out how fast it's moving.",
    },
    step: "Labels that check your work",
    before: { lesson: "space-time", what: "the product time times time minus space times space, and why it's the same for everyone" },
    make: fromCases({
      1: [
        (r) => {
          const [good, goodWhy] = r.pick([["How many electrons a rod has", "You count them, and nobody gets on or off."], ["E² − p² for a flying particle", "It's the product of a package with itself, and its value is m²."], ["t² − x² between two flashes", "It's the product of a package with itself."], ["ρ² − j² for a charged cloud", "It's the product of a package with itself, and its value is ρ₀²."], ["Whether a lamp ever lights up", "Either it happens or it doesn't, and that's the same for everyone. Only the time when it happens can differ."]] as const);
          const bad = r.some([["The energy of a flying particle", "Energy is a time part. For someone flying along with it, it's only the mass."], ["The time between two flashes", "It's a time part, and it mixes with the distance between the flashes."], ["The length of a flying rod", "It's longest for someone riding along with it."], ["The voltage at a point", "Voltage is a time part, and it mixes with the vector potential."], ["The charge on each meter of a wire", "Charge density is a time part, and it mixes with the current."]] as const, 2);
          return {
            question: `Several people fly past each other, each at a different steady speed. Which of these will they all agree on: ${[good, ...bad.map((b) => b[0])].toSorted().map((x) => x.charAt(0).toLowerCase() + x.slice(1)).map((x) => (/^e² /.test(x) ? x.replace("e²", "E²") : x)).join("; ")}?`,
            right: [good, goodWhy],
            wrong: bad.map(([text, why]) => [text, why, "part-of-package"]),
            solution: ["For each one ask: is it a single part of a package, a full product, or something you count?", `${bad[0][0]}: ${bad[0][1].charAt(0).toLowerCase()}${bad[0][1].slice(1)}`, `${good}: ${goodWhy.charAt(0).toLowerCase()}${goodWhy.slice(1)}`],
            sense: "Parts depend on who's looking. Products and counts don't.",
            because: "Take someone riding along with the object. For this person the single parts have their simplest values, and those differ from what others find. Only something that doesn't change when you switch to this view can be the same for everyone.",
          };
        },
        (r) => {
          const [cabin, speed] = r.pick([["A ship's cabin without windows glides across a perfectly smooth sea", "20 km/h"], ["A closed laboratory flies through empty space with its engines off", "half the speed of light"], ["A closed railroad car rolls along without the slightest shaking", "300 km/h"], ["A space capsule with covered windows coasts between two planets", "30 km/s"]] as const);
          return {
            question: `${cabin}, straight ahead at a steady ${speed}. What experiment inside can tell you how fast it's going?`,
            right: ["None: all the laws in there are the same as in a room at rest", "They're the same at every steady speed, so every experiment comes out the way it does at rest."],
            wrong: [
              ["One with light: the time from wall to wall and back must be longer along the motion", "Inside, light travels at c in every direction, because the laws of light are the same in there. This has been tested many times.", "one-is-right"],
              ["One with a magnet and a coil: a current flows, because the coil is moving", "The magnet is moving along with the coil. Only motion of one relative to the other could make a current.", "one-is-right"],
            ],
            solution: ["The laws decide what comes out of an experiment.", "The laws of electricity and light are the same for all steady observers, because they can be written with whole packages.", "So nothing in the result can depend on the steady speed, and nothing can reveal it."],
            sense: "Speeding up, braking and turning are different. You do feel those.",
            because: "Suppose one experiment did show the speed. Then there would be one very special cabin in the world, where it shows zero. Nobody has ever found it.",
          };
        },
        (r) => {
          const [form, one, name] = r.pick([["∇_μ j_μ", true, "the slopes times the package of charge and current"], ["A_μ", false, "voltage and vector potential"], ["p_μ p_μ", true, "energy and momentum multiplied by themselves"], ["□² A_μ", false, "the wave operation on the voltage and the vector potential"], ["∇_μ A_μ", true, "the slopes times the voltage and the vector potential"], ["j_μ", false, "charge and current"], ["a_μ b_μ", true, "two packages multiplied"]] as const);
          const single = "One number, which everyone moving past agrees on", four = "Four numbers, which mix for someone moving past", sixteen = "Sixteen numbers, one for each pair of labels";
          return {
            question: `In the short notation you find ${form}, ${name}. What does it stand for?`,
            right: one ? [single, "The label appears twice, so it's the full product: time times time, minus the three space products."] : [four, "The label appears only once. You put t, x, y and z in its place, one after the other."],
            wrong: one ? [
              [four, "That would be right if the label appeared only once. Here it appears twice and is used up.", "part-of-package"],
              [sixteen, "You don't multiply each part with every other. It's only t with t, x with x, y with y and z with z, and then you combine them into one number.", "part-of-package"],
            ] : [
              [single, "For that the label would have to appear twice. Here it's left over.", "part-of-package"],
              ["Only the time part, because the others are zero", "The label stands for all four parts in turn. None of them is left out.", "part-of-package"],
            ],
            solution: ["Count how many times the label μ appears.", one ? "It appears twice, which means time times time, minus x times x, minus y times y, minus z times z." : "It appears once, which means a package, with one number each for t, x, y and z.", one ? "One number is left, and it's the same for every steady observer." : "Someone moving past finds four different numbers, mixed by the rule."],
            sense: one ? "In a law, a product like this can equal a plain number." : "In a law, a package like this has to equal another package.",
            because: one ? "Try an example. For a particle at rest the pair is m and 0, so p_μ p_μ is m². That's one number." : "A label that's left over is still asking which part you mean. As long as it's asking, there are four answers.",
          };
        },
      ],
      2: [
        (r) => {
          const [right, why, w1, y1, w2, y2, talk] = r.pick([
            ["a_μ = 3 b_μ", "There's a whole package on each side, and both mix by the same rule.", "a_t = 3 b_t, and something else for the space parts", "The time parts can't stay like this by themselves. For someone moving past, the space parts mix in.", "a_μ = 3", "All four parts would have to be 3 for everyone. But they mix, so they change.", "how two packages a and b are related"],
            ["∇_μ b_μ = 0", "The label is used up, so this is one number, and if it's zero for one person, it's zero for everyone.", "∂b_t/∂t = 0", "That's only one piece of the product. For someone moving past, slopes along x come in.", "∇_μ b_μ = b_μ", "On the left the label is used up, and on the right it's left over. One number can't equal four.", "how something described by a package b is conserved"],
            ["□² f = 0", "The wave operation is the same for everyone, and so is the plain number f.", "∂²f/∂t² = 0", "That's only the time piece of the operation. It mixes with the space pieces.", "∇²f = 0", "These are only the space pieces of the operation. For someone moving past, the time piece comes in.", "how a field f, one plain number at each point, spreads in empty space"],
            ["p_μ p_μ = m²", "There's a full product on the left and a plain number on the right, and everyone agrees on both.", "p_t = m", "That's right only for someone flying along with the particle.", "p_μ = m", "Four numbers can't all equal the mass. At rest the three space parts are zero.", "how energy and momentum depend on the mass"],
            ["□² B_μ = 5 b_μ", "There's a package left over on each side, and the operation is the same for everyone.", "∇²B_t = 5 b_t", "Two things are missing: the slope in time, and the other three parts of the package.", "□² B_μ = 5 b_μ b_μ", "On the left a label is left over, and on the right it's used up. The two sides don't match.", "how a package b makes a field B"],
          ] as const);
          return {
            question: `Three people each propose a law for ${talk}. All numbers are in matching units. Which one could hold for every steady observer?`,
            right: [right, why], wrong: [[w1, y1, "part-of-package"], [w2, y2, "part-of-package"]],
            solution: ["Go through the labels. If one appears twice, it's used up, and if it appears once, it's left over.", "The same thing has to be left over on both sides: a whole package, or nothing.", `Only ${right} fits. ${why}`],
            sense: "The test doesn't say that the law is true. Only an experiment can do that. It says that the law has a chance.",
            because: "Try the other two with someone moving past. If you mix the parts by the rule, the equation no longer holds for this person, although it's supposed to hold for everyone.",
          };
        },
        (r) => {
          const [mu, left, right] = r.pick([["t", "φ", "ρ"], ["x", "A_x", "j_x"], ["y", "A_y", "j_y"], ["z", "A_z", "j_z"]] as const);
          return {
            question: `Open up the short line □² A_μ = j_μ/ε₀ for μ = ${mu}. What does it say? The speed of light is 1.`,
            right: [`∂²${left}/∂t² − ∇²${left} = ${right}/ε₀`, `A_${mu} is ${mu === "t" ? "the voltage φ" : `the part of A along ${mu}`}, and □² is the time piece minus the three space pieces.`],
            wrong: [
              [`∂²${left}/∂t² + ∇²${left} = ${right}/ε₀`, "The wave operation is the product of the four-gradient with itself, and in that product the space part is subtracted.", "plus-for-minus"],
              [mu === "t" ? "∂²φ/∂t² = ρ/ε₀" : `−∂²A_${mu}/∂${mu}² = j_${mu}/ε₀`, `The label μ picks out the part of A and of j. The operation □² has no label left over, so all four of its pieces stay.`, "part-of-package"],
            ],
            solution: [`Put ${mu} in place of μ on both sides: A_${mu} ${mu === "t" ? "is φ" : "stays as it is"}, and ${mu === "t" ? "j_t is ρ" : `so does j_${mu}`}.`, "□² is short for ∇_μ ∇_μ, which is the time piece ∂²/∂t² minus the three space pieces, written together as ∇².", `So ∂²${left}/∂t² − ∇²${left} = ${right}/ε₀.`],
            sense: `Where there's no ${mu === "t" ? "charge" : "current"}, the right side is zero, and it describes a wave at speed 1, the speed of light.`,
            because: mu === "t" ? "If nothing changes in time, −∇²φ = ρ/ε₀ is left, and that's the old law for charges at rest." : `If nothing changes in time, −∇²A_${mu} = j_${mu}/ε₀ is left, and that's the old law for steady currents.`,
          };
        },
        (r) => {
          const [thing, medium, resting] = r.pick([["Sound in air", "the air", "in the air"], ["A whale's song under water", "the water", "in the water"], ["A knock traveling along a steel rail", "the rail", "beside the rail"], ["A small hump traveling along a stretched rope", "the rope", "beside the rope"]] as const), short = `${thing.charAt(0).toLowerCase()}${thing.slice(1)}`;
          return {
            question: `${thing} obeys a wave equation too, ∂²f/∂t² = v² ∇²f, with a speed v of its own. The equation of light in empty space looks the same, with c in place of v. Does the equation of ${short} hold for every steady observer, the way the one for light does?`,
            right: [`No, only for someone at rest ${resting}`, `The waves travel at v relative to ${medium}. For someone moving past ${medium}, they go faster one way than the other.`],
            wrong: [
              ["Yes, because any wave equation is the same for everyone", "Only if it has c in it, because that's the only speed everyone agrees on.", "my-view-for-all"],
              ["Yes, because the two equations look the same", "Looking the same isn't enough. The four-gradient times itself has c in it, and here there's a different speed in its place.", "short-is-deep"],
            ],
            solution: ["The product of the four-gradient with itself contains the speed of light, and it's the same for everyone.", "If you put another speed in its place, it's no longer this product.", `There's something special here: ${medium}. Anyone moving past it finds different speeds forward and backward.`],
            sense: "If you run after a wave like this fast enough, you catch up with it. You can't do that with light.",
            because: `With waves like these you can find out how fast you're moving past ${medium}. Nobody has ever managed that with light, because in empty space there's nothing to move past.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} has checked very carefully that charge is conserved in the laboratory: ∂ρ/∂t + ∇ · j = 0. Someone flies past at 0.9 of light speed. Is charge conserved for this person too?`,
            right: ["Yes, because if this sum is zero for one, it's zero for everyone", "It's the full product of two packages, and that's the same for everyone. The slopes, ρ and j are all different, but the sum is still zero."],
            wrong: [
              ["You'd have to check again, because ρ and j are different now", "They're different, and so are the slopes. But the product of the two packages comes out the same.", "part-of-package"],
              ["No, because the density grows with speed, so new charge is being made", "The density grows because lengths shrink. The number of charges stays the same.", "charge-changes"],
            ],
            solution: ["∂ρ/∂t + ∇ · j is the product of the four-gradient with the package of ρ and j. The two minus signs have made a plus.", "A product like that is the same number for every steady observer.", "It's zero in the laboratory, so it's zero for everyone."],
            sense: "One careful experiment in one laboratory is enough for all of them.",
            because: "You can also count. Imagine a box around the charges, and count how many go in and how many come out. Counting doesn't depend on motion.",
          };
        },
      ],
      3: [
        {
          question: "Someone wants to do without the magnetic field and proposes that every charge is pushed only by F = q E, for everyone. Here E is what each person finds by the usual laws. What's wrong with that?",
          right: ["It can't be true for everyone, because E mixes with B", "E alone isn't a whole package. When somebody moves past, some of it turns up as B, and this person finds that part of the push is magnetic."],
          wrong: [
            ["Nothing. The magnetic field is only a way of talking", "It's as real as E. Beside a neutral wire with a current, a moving charge is pushed even though E is zero for you.", "one-field-only"],
            ["It's wrong because it's too short for a law of nature", "Length doesn't decide it. What counts is whether the law holds for everyone who moves steadily.", "short-is-deep"],
          ],
          solution: ["Take a neutral wire with a current, and a charge flying along it. For you E = 0, but the charge still gets pulled in.", "So the law fails for you, even though it's right for someone flying along with the charge.", "A law that's true for one person and false for another can't be the whole law. It needs the second piece, q v × B."],
          sense: "If you knew only the electric force and insisted that all steady observers are equal, you'd be led to magnetism.",
          because: "Force belongs to a package with four parts. E has three numbers and no time part, and it mixes with three others, those of B. So it can never fit on the right side by itself.",
        },
        {
          question: "To work out the fields of a lamp cord, somebody uses the condition ∇ · A = 0 instead of ∂φ/∂t + ∇ · A = 0, and still gets the right E and B. Is that allowed, and do you lose anything?",
          right: ["It's allowed, but the condition doesn't hold for everyone", "Many different A give the same fields. But ∇ · A is only a piece of a product. The full product has the same form for everyone, and a piece of it doesn't."],
          wrong: [
            ["It isn't allowed, because only one A is the right one", "What pushes the charges is E and B, and many pairs of φ and A give the same E and B.", "one-is-right"],
            ["It's allowed, and nothing is lost, because a zero is a zero for everyone", "That's true for a full product. Here a piece is missing, and for someone moving past, slopes in time come in.", "part-of-package"],
          ],
          solution: ["We use φ and A to find E and B, and we're free to choose among many that give the same fields.", "∂φ/∂t + ∇ · A is the four-gradient times the four-potential, a full product. If it's zero for one person, it's zero for everyone.", "∇ · A alone is only the space piece. It can be zero for one person and not for someone moving past.", "So this choice works, but everyone has to choose again for themselves, and the equations lose their simple form."],
          sense: "Many books do use it, when nobody is moving past and it makes the calculation easier.",
          because: "Try it on a charge at rest. φ depends only on the place and A is zero, so both conditions hold. For someone flying past, A isn't zero, and it changes from place to place along x. So for this person ∇ · A isn't zero, but the full sum still is.",
        },
        {
          question: "Of the four laws of electricity and magnetism, only two seem to be in □² A_μ = j_μ/ε₀. Where are ∇ · B = 0 and the law that a changing B makes E circulate?",
          right: ["They're built in, because B and E are made from A and φ", "The curl of A never has a net flow out of a point, and in E = −∇φ − ∂A/∂t only the part with A can circulate."],
          wrong: [
            ["They were left out, because they follow from the other two", "They don't follow from the other two. We used them at the start, when we wrote the fields in terms of φ and A.", "short-is-deep"],
            ["They hold only for one observer, so they don't fit into the short form", "They hold for every steady observer, just like the others.", "one-is-right"],
          ],
          solution: ["B = ∇ × A. A curl has no net flow out of any point, so ∇ · B = 0 automatically.", "E = −∇φ − ∂A/∂t. A slope like ∇φ can't circulate, so only −∂A/∂t can, and the curl of A is B.", "So the curl of E is −∂B/∂t, again automatically.", "If you write the fields with φ and A, you've already put these two laws in."],
          sense: "It's like describing a rectangle by its length and width. You don't need to add that its angles are right angles.",
          because: "Count the numbers. E and B are six at each point, and φ and A are only four. So the E and B you make from them can't be just anything. They're tied to each other, and those ties are the two laws.",
        },
        (r) => {
          const [a, b] = r.some(PEOPLE, 2);
          return {
            question: `${a} lets Q stand for everything that's known about cooking, and says: cooking is one short law, do Q. ${b} says: that's no better or worse than □² A_μ = j_μ/ε₀, because both are only abbreviations. What's the difference?`,
            right: ["The packages in Maxwell's line come from space and time", "They weren't made for this law, so the fact that it fits into them tells us something about nature. The same mixing rule works for time and place, and for energy and momentum. Q is good for nothing but itself."],
            wrong: [
              ["Maxwell's line is still shorter to write when you open it up", "Opened up, it's as long as ever. Being short isn't what counts.", "short-is-deep"],
              ["There isn't one, because you have to open up both of them to calculate", "You do have to. But even before you open it, Maxwell's line tells you that it holds for everyone who moves steadily.", "short-is-deep"],
            ],
            solution: ["You can make anything short by giving it a name, so being short is worth nothing by itself.", "Maxwell's line is made of packages we already knew, from space and time themselves.", "There was no guarantee that the law could be built from those alone. Because it can, it holds for every steady observer.", "Q doesn't show anything. There could be a wrong recipe hidden in it, and you wouldn't notice."],
            sense: "A law can fail this test, and that's why the test is worth something. The old law of motion F = m a didn't pass and had to be changed.",
            because: "Change one sign or drop one term in Maxwell's equations, and they no longer fit into the packages. Change a recipe, and Q is still Q.",
          };
        },
        (r) => {
          const what = r.pick(["charge density ρ alone: ∂²φ/∂t² − ∇²φ = ρ/ε₀, and there's no vector potential", "charge density ρ alone, while the current does nothing and A isn't needed"]);
          return {
            question: `Someone proposes a world where fields come from the ${what}. The proposal is supposed to hold for every steady observer. What goes wrong?`,
            right: ["It can't keep its form, because ρ mixes with j and φ with A", "φ and ρ are only time parts, and for someone moving past they're mixed with the other parts. A law for the time parts alone holds for one observer at most."],
            wrong: [
              ["Nothing, because the wave operation is the same for everyone", "The operation is, but ρ and φ aren't. They're single parts of packages.", "part-of-package"],
              ["It would be right for charges at rest, and you can always find a view where all charges are at rest", "Only if they all move together. In a wire some are at rest and some are moving, and nobody finds all of them at rest.", "my-view-for-all"],
            ],
            solution: ["Look at the labels. φ is A_t and ρ is j_t, so the proposal is just the law for μ = t.", "For someone moving past, new ρ = (ρ − v j)/√(1 − v²), and φ mixes the same way.", "This person needs j and A to write down the same law. So the other three equations have to come along.", "If you start with charges at rest and want a law for everyone, you end up with currents and A."],
            sense: "This is how magnetism follows from electricity and relativity.",
            because: "Test it on a neutral wire with a current. For you ρ is zero, so there would be no field at all. For a runner the wire is charged, so there would be one. A charge placed beside the wire can't both be pushed and not be pushed.",
          };
        },
      ],
    }),
  },
];

export const coach: LessonCoach = {
  lesson: "relativity-of-fields", mistakes, ideas,
  questions: {
    // A particle flies at 0.6 of light speed. What is the space part of its four-velocity?
    "12nn7f7": {
      idea: "packages", level: 1,
      typed: [
        { value: 0.6, why: "That's the ordinary speed, our distance divided by our time. For the four-velocity you need the time on the particle's own clock.", mistake: "wrong-clock", work: ["Space part = speed = 0.6"] },
        { value: 0.48, why: "You multiplied by the root. While its clock ticks one second, more than one of ours goes by, so it gets farther, not less far.", mistake: "upside-down", work: ["0.6 × 0.8 = 0.48"] },
        { value: 1.25, why: "That's the time part. The space part is the speed divided by the root.", mistake: "stopped-early", work: ["1 / 0.8 = 1.25"] },
        { value: 0.949, why: "You took √(1 − 0.6). The speed has to be squared first.", mistake: "root-without-square", work: ["√0.4 = 0.632", "0.6 / 0.632 = 0.949"] },
      ],
      solution: ["Follow the particle while its own clock ticks one second.", "That clock runs slow, so for us 1 / 0.8 = 1.25 seconds go by.", "In that time it gets 0.6 × 1.25 = 0.75 light-seconds farther.", "So the space part is 0.6 / 0.8 = 0.75."],
      sense: "Check the time part and the space part: 1.25² − 0.75² = 1.5625 − 0.5625 = 1. It comes out as 1 at every speed.",
    },
    // Now you want two proton-antiproton pairs from one hit on a proton at rest.
    "1mdw0q4": {
      idea: "new-matter", level: 2,
      typed: [
        { value: 5, why: "You counted six masses and subtracted the target's one. But the six have to keep the beam's momentum, and their motion takes energy too.", mistake: "only-new-mass", work: ["6 − 1 = 5"] },
        { value: 4, why: "You paid only for the four new particles. But all six have to fly on together.", mistake: "only-new-mass", work: ["2 pairs = 4 masses"] },
        { value: 18, why: "The 2 is missing. The two protons bring m² each into the invariant: 2 + 2 E = 36.", mistake: "stopped-early", work: ["2 E = 36"] },
        { value: 16, why: "That's what the machine has to supply. The question asks for the total energy, including the proton's own mass.", mistake: "stopped-early", work: ["17 − 1 = 16"] },
        { value: 3, why: "That's enough for each of two beams that meet head on. Here one proton is at rest.", mistake: "upside-down", work: ["6 / 2 = 3"] },
      ],
      solution: ["At the very least, the two old protons and two pairs come out, which makes six masses.", "At the lowest energy they fly on together. For someone flying along, their energy is 6 and their momentum is 0, so the invariant is 36.", "Before the collision the energy is E + 1 and the momentum is p. (E + 1)² − p² = 2 + 2 E, because E² − p² = 1.", "2 + 2 E = 36, so E = 17."],
      sense: "One pair needs 7, and two pairs need 17. The second pair costs more than the first, because more has to fly on.",
    },
    // A row of charges is at rest. You run past it. What do you find?
    "1rz5z9u": {
      idea: "both-views", level: 1, options: [{ mistake: "my-view-for-all", work: ["Charges at rest make only an electric field.", "So that's the only one I find too."] }, { mistake: "one-field-only", work: ["For me the row is a current,", "and a current makes a magnetic field."] }, null],
      solution: ["Stick with the runner. For the runner the row of charges is moving past.", "The charges are still charges, so there's an electric field.", "Moving charges are a current, so there's a magnetic field too.", "For someone sitting beside the row there's only the electric one. Both of them are right."],
      sense: "At walking speed the magnetic part is far too small to notice. In fast beams it's nearly as strong as the electric one.",
    },
    // A 5 m rod carries 15 microcoulombs of charge. It flies past you lengthwise at 80% of light speed.
    "1ygh4p5": {
      idea: "charge-current", level: 1,
      typed: [
        { value: 3, why: "That's what someone riding on the rod finds. It's shorter for you.", mistake: "my-view-for-all", work: ["15 / 5 = 3"] },
        { value: 1.8, why: "You made it smaller. But the same charge sits on a shorter rod, so there's more on each meter.", mistake: "upside-down", work: ["3 × 0.6 = 1.8"] },
        { value: 8.33, why: "You let the charge grow as well. Charge is counted, and it stays 15.", mistake: "charge-changes", work: ["15 / 0.6 = 25", "25 / 3 = 8.33"] },
      ],
      solution: ["The rod is shorter for you: 5 × 0.6 = 3 m.", "Charge is something you count, and you count the same 15 microcoulombs as everyone else.", "On each meter there are 15 / 3 = 5 microcoulombs."],
      sense: "5 on each of 3 m, or 3 on each of 5 m: both make 15. You and the rider agree on the total.",
    },
    // Does the charge of a particle depend on how fast it moves?
    "5umzt8": {
      idea: "charge-current", level: 1, options: [null, { mistake: "charge-changes", work: ["Energy grows with speed,", "so charge should grow too."] }, { mistake: "charge-changes", work: ["Lengths shrink with speed,", "so charge should shrink too."] }],
      solution: ["Think of something full of fast and slow charges, like a piece of metal. Its electrons are fast, and its nuclei are nearly at rest.", "If charge depended on speed, the two could be balanced at only one temperature. If you heated the metal, it would become charged.", "That would be easy to notice, and nobody has ever seen it.", "So the charge is the same at every speed. Only how closely it's packed depends on who's looking."],
      sense: "In heavy atoms some electrons move at more than half the speed of light, and those atoms are as neutral as hydrogen.",
    },
    // Along a straight road the air gets steadily warmer toward the south. You drive south.
    "1effv9t": {
      idea: "slopes", level: 1, options: [{ mistake: "my-view-for-all", work: ["The temperature at each place stays the same,", "so my thermometer stays the same."] }, null, { mistake: "lost-direction", work: ["There's a slope along the road,", "and I'm going down the slope."] }],
      solution: ["At each house along the road the temperature stays the same all day.", "But every minute you're at a different house, and each one farther south is a little warmer.", "So your thermometer rises. How fast it rises is your speed times the slope along the road."],
      sense: "With 1 °C for every 100 km, at 100 km/h it rises 1 °C each hour. Drive back north, and it falls just as fast.",
    },
    // Near some charges at rest the voltage is 100 units, and there is no vector potential.
    td0azz: {
      idea: "four-potential", level: 2,
      typed: [
        { value: 60, why: "You mixed correctly but didn't divide by the root 0.8.", mistake: "forgot-root", work: ["0.6 × 100 = 60"] },
        { value: 125, why: "That's the new voltage. The size of the new vector potential is that times the speed.", mistake: "stopped-early", work: ["100 / 0.8 = 125"] },
        { value: 48, why: "You multiplied by the root. You need to divide by it.", mistake: "upside-down", work: ["0.6 × 100 × 0.8 = 48"] },
        { value: 100, why: "That's the voltage you find at rest. How much of it shows up as A depends on the speed.", mistake: "my-view-for-all" },
      ],
      solution: ["φ is the time part and A is the space part of one package. So use the rule for x: new x = (x − v t)/√(1 − v²).", "Put φ in place of t and A in place of x: new A = (0 − 0.6 × 100)/0.8.", "That's −60 / 0.8 = −75. The size is 75 units.", "The minus sign says that it points backward, which is the way the charges are moving past you."],
      sense: "The new voltage is 125, and 125² − 75² = 10,000 = 100². So the product has stayed the same.",
    },
    // The same wire lies along x, and for you φ = 0. Now a runner goes straight away from the wire, along y.
    yswe5o: {
      idea: "four-potential", level: 3, options: [{ mistake: "all-directions-mix", work: ["The runner has a speed v,", "so new φ = −v A/√(1 − v²)."] }, null, { mistake: "part-of-package", work: ["φ alone is zero, and A alone points another way.", "So neither of them tells me anything about the runner."] }],
      solution: ["The rule mixes φ only with the part of A along the motion.", "Here A points along the wire, which is x. The runner goes along y, and the part of A along y is zero.", "So new φ = (0 − v × 0)/√(1 − v²) = 0.", "There's still an electric field. The runner keeps getting to places with a smaller A, so A changes in time, and E contains −∂A/∂t."],
      sense: "You'd say that v × B pushes a charge that runs along with this person. That push points along the wire, and so does this E.",
    },
    // Three people each propose a new law. Which one could be true for every steady observer?
    yvx6b0: {
      idea: "same-for-all", level: 2, options: [{ mistake: "part-of-package", work: ["5 is 5 for everyone,", "so all four parts can be 5."] }, null, { mistake: "part-of-package", work: ["The time parts belong to the packages,", "so their product should be the same for everyone."] }],
      solution: ["Look at the labels. In a_μ b_μ the label appears twice, so it's the full product: time times time, minus the three space products.", "This number is the same for every steady observer, so it can equal 5 for all of them.", "In a_μ = 5 the label is left over on one side only. The four parts mix for someone moving past, so they don't stay at 5.", "And a_t b_t is only one piece of the product, so it changes too."],
      sense: "Try it: a = b = (√5, 0) has a_t b_t = 5 for one person. For someone flying past at 0.6 it's 5 / 0.64 = 7.8, but the full product is still 5.",
    },
    // A magnet passes a coil, and a current flows in the coil. You ride on the magnet, a friend sits on the coil.
    "1hw9lvj": {
      idea: "both-views", level: 2, options: [null, { mistake: "one-is-right", work: ["The current flows in the coil,", "so the person sitting there must know better."] }, { mistake: "one-is-right", work: ["The field belongs to the magnet,", "so the person riding on it sees what's real."] }],
      solution: ["For you the magnet is at rest, so its field doesn't change. The coil moves past, and v × B pushes the electrons in it.", "For your friend the coil is at rest, so a magnetic field can't push its electrons. But B is changing, and that makes an electric field, which can.", "You both use the same laws and find the same current.", "So neither explanation is better than the other. Only the motion of the magnet and the coil relative to each other counts."],
      sense: "Generators work like this. In some the coil turns and in others the magnet does, and the lamp at home can't tell the difference.",
    },
    // What is the best reason to like the short form of Maxwell's equations?
    "1623xsz": {
      idea: "same-for-all", level: 2, options: [{ mistake: "short-is-deep", work: ["The greatest laws are short,", "so a shorter one must be greater."] }, null, { mistake: "short-is-deep", work: ["One line instead of four,", "so there's less to calculate."] }],
      solution: ["You can make anything short by giving it a name. That's worth nothing by itself.", "□² A_μ = j_μ/ε₀ is made of packages that come from space and time themselves.", "There's a whole package on each side. So if the law is true for one steady observer, it's true for all of them.", "To calculate something real you open the line up again, and then it's as long as before."],
      sense: "Every new law that somebody proposes gets the same test, long before anyone does an experiment.",
    },
  },
};
