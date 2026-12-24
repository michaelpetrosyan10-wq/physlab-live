import { fromCases, slope, solve } from "../tools";
import type { Idea, LessonCoach, Made, Mistake } from "../types";
import { an, capital, many, num, PEOPLE, plus, round } from "../write";

const { sqrt, abs, PI } = Math;
/** √(1 − v²), with v as a share of the speed of light. */
const rootAt = (v: number) => sqrt(1 - v * v);

const mistakes: Mistake[] = [
  {
    id: "wrong-clock", habit: "viewpoint", name: "Took the wrong clock",
    thinking: "Time is time, one would think, and so it should not matter which clock it comes from. For cars and airplanes that is right, for there all clocks agree. Here two are in play, yours and the one that flies along, and the wrong one slipped in.",
    why: [
      "Muons are made high up in the air, and by their own clock they live about two millionths of a second. Even at the speed of light that is enough for only 660 m. And yet they arrive here, through 10 km of air. By our clock they live much longer.",
      "So there are two questions. How much of our road in a second of ours? That stays below light speed. How much of our road in a second of its own? That has no upper end. Only the second one gives a package, for everybody agrees on what the thing's own clock shows.",
    ],
    fix: "For the four-velocity divide your distance and your time by the time on the clock that flies along. For an ordinary speed, or a way across your laboratory, take your own clock and ruler from beginning to end.",
    always: "Four-velocity: my meters and my seconds, for each second of its own.",
  },
  {
    id: "forgot-root", habit: "part", name: "Left out the root",
    thinking: "You mixed the two numbers as they must be mixed, and stopped there. That is how one has always reckoned with trains and rivers, and with slow things the missing step does not show.",
    why: [
      "Take a case you can check. Someone flies past at 0.6 of light speed. When your clock shows 10 seconds, the flyer is 6 light-seconds away. Mix, and you get 10 − 0.6 × 6 = 6.4. But a clock that goes along shows 8, and experiments with fast particles agree. Only 6.4 / 0.8 gives 8.",
      "The product tells the same story. 10² − 6² is 64, and that is 8². With 6.4 the two of you would not agree on it.",
    ],
    fix: "Mix first: this part, less v times its partner. Then divide by √(1 − v²). It is needed for the time part and for the space part.",
    always: "Mix first, then divide by the root.",
  },
  {
    id: "plus-for-minus", habit: "adding", name: "Measured like on paper",
    thinking: "Two parts that belong together, so you added their products or their squares, as for the long side of a triangle. On paper and in a room that is just right.",
    why: [
      "Send off a flash of light. After 5 seconds it is 5 light-seconds away. Someone who flies after it at 0.6 of light speed finds 2.5 and 2.5 instead. With a plus the two of you get 50 and 12.5. With a minus both get 0.",
      "When you turn a stick on paper, one part grows while the other shrinks. So the sum of the squares can stay the same. When you start to move, both parts grow together or shrink together. So here it is the difference that stays.",
    ],
    fix: "Multiply the time parts, and take away the products of the space parts. A plus belongs only between the space parts themselves.",
    always: "Time times time, minus space times space.",
  },
  {
    id: "root-without-square", habit: "scaling", name: "Lost a square under the root",
    thinking: "√(1 − v) looks so much like √(1 − v²) that the small 2 gets lost. Or one takes two numbers from each other plainly, where their squares belong. The answer still looks reasonable.",
    why: [
      "In 1971 very good clocks were flown around the world in airplanes, at less than a millionth of light speed. Without the square they would have been off by several hundredths of a second. The real difference was about a ten-millionth of a second. That is the work of the square.",
      "And without it the direction would count. Fly at −0.6 instead of 0.6, and √(1 − v) becomes more than 1. A clock would run slow on the way out and fast on the way home. The square forgets the direction, as it should.",
    ],
    fix: "Say it aloud while you write: one, minus v times v, and then the root of all that.",
    always: "Square v first, then subtract from 1, then take the root.",
  },
  {
    id: "only-new-mass", habit: "part", name: "Paid only for the new particles",
    thinking: "Energy turns into mass, so two new particles should cost two masses. You buy two things and pay for two. What is missing is hard to see, because it is not a thing.",
    why: [
      "Throw a snowball at another one that lies on smooth ice. They stick together and slide on. They cannot help it, for the push of your throw must stay. So part of your energy goes into the sliding, and less is left for squeezing the snow.",
      "With fast particles it is worse. To add a proton and an antiproton with a target at rest, the machine must supply 6 masses' worth. Only 2 of them become new matter. The other 4 carry the crowd forward.",
    ],
    fix: "Let the invariant do the counting. The square of all the energy, less the square of all the momentum, is the same before and after.",
    always: "With a target at rest, much of the energy has to fly on.",
  },
  {
    id: "mixed-views", habit: "viewpoint", name: "Mixed the numbers of two people",
    thinking: "Each of the numbers was right, but one belongs to you and the other to someone who moves past. On paper they look alike, and nothing is written on them that says whose they are.",
    why: [
      "A flying rod has 3 units of charge on each of its 5 meters, says the one who rides on it. You find 5 units on each of 3 meters. Both of you count 15 in all. Take your 5 for each meter and the rider's 5 meters, and you get 25, a charge that nobody has ever counted.",
      "An invariant may be worked out by anyone. But every time all its numbers must come from one and the same person.",
    ],
    fix: "Make two columns, one for you and one for the other. Take all the numbers for one calculation from one column.",
    always: "One calculation, one observer.",
  },
  {
    id: "charge-changes", habit: "names", name: "Let the charge itself change",
    thinking: "Lengths shrink, clocks run slow, energies grow. When so much changes with the speed, charge should change too. And the charge on each meter really does, so the two are easily taken for one.",
    why: [
      "Heat a copper pan. Its light electrons get faster, and its heavy atoms hardly do. If charge grew with the speed, every hot pan would be charged, and your hair would stand on end at the stove.",
      "Watch a train go by and count the people in it. They sit closer together for you, since the train is shorter. But nobody gets on or off. The number on each meter is larger, and the number in all is the same.",
    ],
    fix: "Keep two things apart: the charge, which is counted, and the charge in each meter or cubic meter, which needs a ruler.",
    always: "Charge is counted and stays. Density needs a ruler and changes.",
  },
  {
    id: "one-field-only", habit: "part", name: "Kept only one of the two fields",
    thinking: "Charges make an electric field, currents make a magnetic one. So it seems to be either the one or the other, and when you begin to run, the first should turn into the second.",
    why: [
      "Lay a charged comb on the table and run past it. For you its charge moves, so there is a current and a magnetic field. But scraps of paper on the table are still pulled to the comb, for you as for everyone. The electric field has not gone. It has even grown a little.",
      "It is like walking around a house. From one spot you see only its front. A few steps on, you see the front and the side together. The house is one thing, and how much you see of each depends on where you are.",
    ],
    fix: "Ask two questions each time. Is there charge for this person? Is there a current for this person? Each one makes its own field.",
    always: "Ask twice: any charge for me, any current for me?",
  },
  {
    id: "one-is-right", habit: "viewpoint", name: "Looked for the one who is right",
    thinking: "Two people tell different stories about the same thing. In daily life one of them has then overlooked something, and whoever stands still seems to know best.",
    why: [
      "In an airplane the coffee falls straight down into your cup. From the ground the same coffee flies forward at 250 meters a second while it falls. Neither story is wrong, and in both of them the cup gets full.",
      "And who stands still? The Earth itself runs around the Sun at 30 km a second. If only someone at rest could be right, nobody on Earth ever has been.",
    ],
    fix: "Let each of them use the same laws with their own numbers. Then look at what both must agree on: what a meter shows, whether a lamp lights, how many charges there are.",
    always: "Stories may differ. What happens may not.",
  },
  {
    id: "my-view-for-all", habit: "viewpoint", name: "Took your own view for everyone's",
    thinking: "You find no charge on the wire, no change in the air, or a certain density. What is so for you seems to be so, and for someone who moves past it should be the same.",
    why: [
      "Rain falls straight down on a bus stop. A car drives through it, and the rain comes at its front window. No motion sideways for the one, a lot of it for the other. A zero is a number like any other, and it can change.",
      "So with a slope. The air is warmer in the south, and at no place does it change. Whoever drives south still sees the thermometer climb.",
    ],
    fix: "Put your numbers into the rule, a zero too. If its partner is not zero, something will come out.",
    always: "My zero need not be a zero for you.",
  },
  {
    id: "all-directions-mix", habit: "direction", name: "Let every direction mix",
    thinking: "The other person moves, and motion mixes the parts of a package. So it seems that any motion mixes any part with the time part.",
    why: [
      "Hold a stick upright beside a fast track. For those who fly past it is as long as for you. Only what lies along the motion gets shorter. In the same way time mixes with the distance along the motion, and what lies across is left alone.",
      "The parts of A and of j behave like the parts of a distance. If the arrow stands across the motion, its part along the motion is zero, and there is nothing to mix in.",
    ],
    fix: "Split the arrow into its part along the motion and the rest. Only the first one goes into the rule, together with the time part.",
    always: "Only the part along the motion mixes.",
  },
  {
    id: "lost-direction", habit: "direction", name: "Lost a sign",
    thinking: "There are many minus signs here: in the rule of mixing, in the product, in the four-gradient. Each is easily lost, and the size of the answer looks fine without it.",
    why: [
      "Test it with something you know. Drive toward the warm end of the road, and it has to get warmer. If your line says colder, a sign is gone.",
      "Or take a thing that flies along beside the runner. For the runner it is at rest, so its momentum must come out as zero: p − v E, with p = v E. Put a plus there, and the thing would race away from someone who keeps pace with it.",
    ],
    fix: "Before you trust a sign, try a case whose direction you know from life.",
    always: "Check the sign with a case you have seen yourself.",
  },
  {
    id: "part-of-package", habit: "part", name: "Trusted one part alone",
    thinking: "One part of the whole stood right in front of you: the time part alone, one of several particles, the plus charge, the change that the motion brings. You used it correctly, and nothing in it says that more belongs to it. Or the parts all looked alike, as if they were one number.",
    why: [
      "\"The tower is 3 km north of here.\" Turn the map a little, and it is 2.9 km north and 0.8 km east. The first sentence was true for one way of holding the map. \"The tower is 3 km away\" is true however you hold it.",
      "The time part is like that north. Someone who moves past holds the map of space and time in another way, and the parts mix. Only whole packages and full products stay true.",
      "With sums it is the same. A wire has plus and minus charge in it, two particles crash, a thermometer changes with time and with the place. Each part is true, but the rule holds only for all of them together.",
    ],
    fix: "Ask what else belongs to it: the other parts of the package, the other particle, the other charge. A law needs whole packages on both sides, or a full product that equals a number.",
    always: "What else belongs to it? Only whole packages and full sums obey the rules.",
  },
  {
    id: "short-is-deep", habit: "cause", name: "Took short for deep or for easy",
    thinking: "Great laws are often short, and this one fits on a stamp. So its shortness seems to be what is great about it, or it should at least save work.",
    why: [
      "In your phone a long number hides behind one name. Calling got shorter, but the number has as many digits as before, and the person did not become more important by it.",
      "Take the short line to a real coil, and you must open it up again into four equations with slopes in four directions. What it shows at a glance is something else: on both sides stands a package, so it holds for everyone who moves steadily.",
    ],
    fix: "Do not ask how short it is. Ask what stays true when somebody moves past.",
    always: "Not how short a law is, but for whom it holds.",
  },
  {
    id: "stopped-early", habit: "reading", name: "Stopped one step early",
    thinking: "What you worked out is true, and you need it. It is a number from the middle of the way, or the partner of the one that was asked for, and it took some work to get there.",
    why: [
      "The invariant of a crowd may be 16. That is the mass squared, and the mass is 4. The time part may be 1.25, and the question was about the space part.",
      "In matching units a time, a place, an energy and a momentum are all plain numbers of about the same size. So the unit does not warn you. Only the words of the question do.",
    ],
    fix: "Give your number a name, such as \"the new voltage\", and compare the name with the last sentence of the question.",
    always: "Name your number, then read the question once more.",
  },
  {
    id: "upside-down", habit: "sums", name: "Put the numbers together the wrong way",
    thinking: "You had the right numbers and multiplied where you should divide, or took one rule for another. With a root that is less than 1 it is easy to miss that the answer went the wrong way.",
    why: [
      "Ask which way it has to go. A rod that flies past is shorter, so its charge sits closer together, and there must be more on each meter. If you find less, turn the division over.",
      "The root is always less than 1. Divide by it, and a number grows. That is right for the energy of a moving thing, for our time and for a density. Multiply by it, and a number shrinks. That is right for a length.",
    ],
    fix: "Say first whether the answer must be larger or smaller than the number you began with. Then calculate.",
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
    spot: "Time and place, energy and momentum, or a four-velocity are given for one person, and you are asked what somebody else finds, or how far something gets on its own clock.",
    teach: [
      "A truck driver keeps a log. For every hour on the watch at his own wrist he writes down two numbers: how far the road signs say he has come, and how much the clocks along the road have moved on. For a truck the second number is always 1. For something nearly as fast as light it is not. In one hour of its own, 1.25 hours may go by along the road, and it may get 0.75 light-hours ahead. These two numbers are its four-velocity.",
      "Notice that the first one, the distance, may grow beyond every limit. At 0.96 of light speed it is 3.43 already. That is no contradiction, for we divided our distance by its time. Our distance divided by our time is still 0.96.",
      "Now square them and subtract: 1.25² − 0.75² = 1. For any speed you get 1. It must be so, for the one who rides along finds the pair 1 and 0, and the product is the same for everybody.",
      "That is the use of a package. You know what one person finds, and you need only the rule of mixing, or the product, to know what another one finds. You never have to ask what happened.",
    ],
    see: {
      demo: { plot: "spacetime" },
      guess: "A traveler leaves you at 0.5 of light speed. When the clock on board reads 1 year, the ship is 0.58 light-years away from you. Now set the speed to 0.8. How far away will it be when its clock reads 1 year, less than 1 light-year or more?",
      saw: "It is 1.33 light-years away, and your own clock reads 1.67 years. These two numbers are the four-velocity at 0.8. Still nothing outran light, for 1.33 / 1.67 is 0.8. And at every speed the point lies on the same curve: your time squared minus the distance squared is 1.",
    },
    plan: [
      "Write down the pair for one person: time part and space part.",
      "Find the root √(1 − v²) first.",
      "Mix: this part, less v times its partner. Then divide by the root.",
      "Or use the product: time times time, minus space times space, is the same for both.",
      "Check with someone who rides along: nothing moves there, so the space part is 0.",
    ],
    say: {
      ask: "Nothing goes faster than light. So how can the space part of a four-velocity be 3?",
      points: ["Ordinary speed is our distance divided by our time", "The four-velocity divides our distance by the time on the thing's own clock", "That clock runs slow, so little time passes on it", "Then more than one light-second can go by for each of its seconds"],
      model: "It is not a speed in the usual sense. Speed is our distance divided by our time, and that stays below 1. For the four-velocity I divide our distance by the time that passes on the clock of the thing itself. That clock runs slow, so a long way of ours fits into one second of its own. We do it because everybody agrees on what that clock shows, and so the result is a proper package.",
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
            question: `${capital(an(thing))} flies past you at ${v} of light speed. ${space ? "What is the space part of its four-velocity?" : "What is the time part of its four-velocity? That is how many of your seconds go by while its own clock ticks one."}`,
            right: { value, why: `The root is ${mid(q)}, and ${space ? num(v) : 1} / ${mid(q)} = ${num(value)}.` },
            wrong: [
              { value: space ? v : 1, why: space ? "That is the ordinary speed, your distance divided by your time. Here the time on its own clock counts." : "Then its clock would run like yours. It flies past, so it runs slow for you.", mistake: space ? "wrong-clock" : "my-view-for-all" },
              { value: space ? v * q : q, why: "You multiplied by the root. Its clock runs slow, so more of your time and more of your road go into one of its seconds, not less.", mistake: "upside-down", work: [`${space ? v : 1} × ${mid(q)} = ${num(space ? v * q : q)}`] },
              { value: space ? 1 / q : v / q, why: space ? "That is the time part. The space part has the speed on top." : "That is the space part. The time part has a 1 on top.", mistake: "stopped-early", work: [`${space ? 1 : v} / ${mid(q)} = ${num(space ? 1 / q : v / q)}`] },
              { value: (space ? v : 1) / sqrt(1 - v), why: `You took √(1 − ${v}). The speed has to be squared under the root.`, mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
            ],
            typed: { unit: space ? "light-seconds for each second of its own" : "seconds", hint: `While its clock ticks one second, 1/√(1 − v²) seconds go by for you.` },
            solution: [root, `While its own clock ticks one second, 1 / ${mid(q)} = ${mid(1 / q)} seconds go by for you.`, ...(space ? [`In that time it gets ${v} × ${mid(1 / q)} = ${num(value)} light-seconds ahead. That is the space part.`] : [])],
            sense: space ? `The time part is ${mid(1 / q)}, and ${mid(1 / q)}² − ${mid(value)}² gives 1, up to rounding.` : "Always 1 or more. For slow things it is so close to 1 that no one notices.",
            proof: () => mixed(1, 0, -v)[space ? 1 : 0],
          };
        }
        const [T, unit, word] = r.pick([[2, "year", "light-years"], [3, "year", "light-years"], [5, "year", "light-years"], [10, "year", "light-years"], [4, "month", "light-months"], [6, "month", "light-months"], [10, "day", "light-days"], [20, "day", "light-days"], [30, "minute", "light-minutes"], [15, "minute", "light-minutes"]] as const), who = r.pick(PEOPLE);
        const far = (T * v) / q;
        if (kind === 2) return {
          question: `${who} leaves the Earth at ${v} of light speed and flies on for ${T} ${unit}s, by the clock on board. How far from the Earth is the ship then, measured from the Earth?`,
          right: { value: far, why: `On the Earth ${T} / ${mid(q)} = ${mid(T / q)} ${unit}s go by, and in that time the ship gets ${v} × ${mid(T / q)} = ${num(far)} ${word} away.` },
          wrong: [
            { value: v * T, why: `You multiplied the speed by the time on board. The speed ${v} belongs to the clocks and rulers of the Earth, and there more time goes by.`, mistake: "mixed-views", work: [`${v} × ${T} = ${num(v * T)}`] },
            { value: v * T * q, why: "You let less time go by on the Earth. The clock that flies along is the slow one.", mistake: "upside-down", work: [`${T} × ${mid(q)} = ${num(T * q)} ${unit}s`] },
            { value: T / q, why: `That is the time that goes by on the Earth, in ${unit}s. The distance needs the speed as well.`, mistake: "stopped-early", work: [`${T} / ${mid(q)} = ${mid(T / q)}`] },
            { value: (v * T) / sqrt(1 - v), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
          ],
          typed: { unit: word, hint: `How much time goes by on the Earth while the clock on board shows ${T} ${unit}s?` },
          solution: [root, `The clock on board runs slow for the Earth. While it shows ${T} ${unit}s, ${T} / ${mid(q)} = ${mid(T / q)} ${unit}s go by there.`, `At ${v} of light speed that makes ${v} × ${mid(T / q)} = ${num(far)} ${word}.`],
          sense: `For each ${unit} on board the ship gets ${mid(v / q)} ${word} ahead. That is the space part of its four-velocity.`,
          proof: () => mixed(T, 0, -v)[1],
        };
        const t = r.pick([4, 5, 6, 8, 10, 12, 15, 20]), own = t * q;
        return {
          question: `${who} flies past you at ${v} of light speed, and both of you set your clocks to 0 at that moment. When your own clocks show ${t} seconds, what does the clock in ${who}'s ship show, as you find it?`,
          right: { value: own, why: `The ship is then ${num(v * t)} light-seconds away, and (${t} − ${v} × ${num(v * t)}) / ${mid(q)} = ${num(own)}.` },
          wrong: [
            { value: t - v * v * t, why: "You mixed correctly and left out the last step. The mixture still has to be divided by the root.", mistake: "forgot-root", work: [`${t} − ${v} × ${num(v * t)} = ${num(t - v * v * t)}`] },
            { value: t / q, why: "You let the moving clock run fast. For you it runs slow.", mistake: "upside-down", work: [`${t} / ${mid(q)} = ${num(t / q)}`] },
            { value: t, why: "That is your own time. A clock that moves past you runs slow.", mistake: "my-view-for-all" },
            { value: t * sqrt(1 - v), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`${t} × √(1 − ${v}) = ${num(t * sqrt(1 - v))}`] },
          ],
          typed: { unit: "seconds", hint: `Where is the ship at ${t} seconds? Put time and place into new t = (t − v x)/√(1 − v²).` },
          solution: [`After ${t} seconds the ship is ${v} × ${t} = ${num(v * t)} light-seconds away.`, `Put both into the rule: new t = (${t} − ${v} × ${num(v * t)}) / ${mid(q)} = ${num(t - v * v * t)} / ${mid(q)} = ${num(own)}.`],
          sense: `It is ${t} × ${mid(q)}, the well-known slow clock. The rule of mixing contains it.`,
          // The clock on board marks off its own time. How much of it must pass until yours shows t?
          proof: () => solve((T0) => mixed(T0, 0, -v)[0] - t, 0, t),
        };
      }
      if (level === 2) {
        const kind = r.int(1, 3);
        if (kind === 1) {
          const [name, life, where] = r.pick([["A pion", 26, "in the beam of an accelerator"], ["A kaon with a charge", 12.4, "in the beam of an accelerator"], ["A lambda particle", 0.263, "after a collision"], ["A short-lived kaon", 0.0895, "after a collision"], ["A muon", 2197, "high up in the air"]] as const), w = r.pick([0.8, 0.9, 0.95, 0.98, 0.99]), k = rootAt(w), d = (0.3 * w * life) / k;
          return {
            question: `${name} lives ${num(life)} ns on average by its own clock. It flies at ${w} of light speed, ${where}. How many meters does it get on average? In 1 ns light goes 0.3 m.`,
            right: { value: d, why: `For us it lives ${num(life)} / ${mid(k)} = ${mid(life / k)} ns, and in each of them it goes ${num(0.3 * w)} m.` },
            wrong: [
              { value: 0.3 * w * life, why: "You used the time on its own clock with a speed that belongs to our clocks. For us it lives longer.", mistake: "wrong-clock", work: [`${num(life)} × ${num(0.3 * w)} = ${num(round(0.3 * w * life))} m`] },
              { value: 0.3 * w * life * k, why: "You shortened its life. A moving clock runs slow, so for us it lives longer, not shorter.", mistake: "upside-down", work: [`${num(life)} × ${mid(k)} = ${num(life * k)} ns`] },
              { value: (0.3 * w * life) / sqrt(1 - w), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${w}) = ${mid(sqrt(1 - w))}`] },
              { value: life / k, why: "That is its life for us, in ns. Now find how far it flies in that time.", mistake: "stopped-early", work: [`${num(life)} / ${mid(k)} = ${mid(life / k)} ns`] },
            ],
            typed: { unit: "m", hint: "How long does it live by our clocks? Then use our clocks and our rulers for the rest." },
            solution: [`The root: √(1 − ${w}²) = ${mid(k)}.`, `By our clocks it lives ${num(life)} / ${mid(k)} = ${mid(life / k)} ns.`, `At ${w} of light speed it goes ${w} × 0.3 = ${num(0.3 * w)} m in each ns.`, `${mid(life / k)} × ${num(0.3 * w)} = ${num(d)} m.`],
            sense: `With no slow clock it would get only ${num(round(0.3 * w * life))} m. People who build accelerators count on the longer way every day.`,
            // Seen by the particle: its life is short, but the road that rushes by is shortened.
            proof: () => 0.3 * w * life / solve((s) => mixed(s, 0, -w)[0] - 1, 0, 1),
          };
        }
        if (kind === 2) {
          const u = r.pick([0.5, 0.6, 0.75, 0.8, 1, 1.2, 1.5, 2, 2.4, 3, 4, 5]), speed = u / sqrt(1 + u * u), what = r.pick(["proton", "electron", "muon", "spaceship"]);
          return {
            question: `The space part of the four-velocity of ${an(what)} is ${u}: so many of our light-seconds it gets ahead in one second of its own. What is its ordinary speed, as a share of light speed?`,
            right: { value: speed, why: `The time part is √(1 + ${u}²) = ${mid(sqrt(1 + u * u))}, for time squared minus space squared is 1. The speed is ${u} / ${mid(sqrt(1 + u * u))} = ${num(speed)}.` },
            wrong: [
              { value: u, why: `That is measured with its own clock. Ordinary speed uses our clocks${u >= 1 ? ", and it must stay below 1" : ""}.`, mistake: "wrong-clock" },
              { value: u / (1 + u), why: "You found the time part without squares. It is the squares that differ by 1.", mistake: "root-without-square", work: [`${u} / (1 + ${u}) = ${num(u / (1 + u))}`] },
              { value: sqrt(1 + u * u), why: "That is the time part. The speed is the space part divided by it.", mistake: "stopped-early", work: [`√(1 + ${u}²) = ${mid(sqrt(1 + u * u))}`] },
              ...(u < 1 ? [{ value: u / sqrt(1 - u * u), why: `You used ${u} as if it were the speed and went on from there. The way back needs a plus: the time part squared is 1 + ${u}².`, mistake: "upside-down", work: [`${u} / √(1 − ${u}²) = ${num(u / sqrt(1 - u * u))}`] }] : []),
            ],
            typed: { unit: "of light speed", hint: "The square of the time part, minus the square of the space part, is 1. And speed is our distance divided by our time." },
            solution: ["For every four-velocity, time part squared minus space part squared is 1.", `So the time part is √(1 + ${u}²) = ${mid(sqrt(1 + u * u))}. So many of our seconds go by for one of its own.`, `Our distance divided by our time: ${u} / ${mid(sqrt(1 + u * u))} = ${num(speed)}.`],
            sense: "Below 1, as every ordinary speed has to be, however large the space part is.",
            proof: () => solve((x) => mixed(1, 0, -x)[1] - u, 0, 0.999),
          };
        }
        const t = r.int(3, 12), x = r.not(-9, 9, [0]), w = r.pick([0.6, 0.8, 0.28, -0.6, -0.8, 0.5]), k = rootAt(w), wantT = r.chance(0.5), nt = (t - w * x) / k, nx = (x - w * t) / k, out = wantT ? nt : nx;
        if (abs(out) < 0.3 || abs(abs(nt) - abs(nx)) < 0.2 || abs(w * (wantT ? x : t)) < 0.5 || unchanged(out, wantT ? t : x)) return null;
        const [me, partner] = wantT ? [t, x] : [x, t];
        return {
          question: `For you a flash happens at time ${t} and at place ${num(x)}, in seconds and light-seconds. Someone moves past at speed ${num(w)}${w < 0 ? ", that is, toward minus x" : ""}, and both of you call the moment and place of passing 0. ${wantT ? "At what time" : "At what place"} is the flash for this person?`,
          right: { value: out, why: `${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}, divided by the root ${mid(k)}.` },
          wrong: [
            { value: me - w * partner, why: "You mixed correctly but did not divide by the root.", mistake: "forgot-root", work: [`${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}`] },
            { value: (me + w * partner) / k, why: "A sign got lost. The rule takes away v times the partner.", mistake: "lost-direction", work: [`(${num(me)} + ${inside(w)} × ${inside(partner)}) / ${mid(k)} = ${num((me + w * partner) / k)}`] },
            { value: me, why: "That is your own number. For someone who moves past, time and place mix.", mistake: "my-view-for-all" },
            { value: wantT ? nx : nt, why: `That is the ${wantT ? "place" : "time"}. The question asks for the ${wantT ? "time" : "place"}.`, mistake: "stopped-early" },
          ].filter((m) => abs(m.value) > 0.05),
          typed: { unit: wantT ? "seconds" : "light-seconds", hint: wantT ? "new t = (t − v x)/√(1 − v²). Mind the signs of v and x." : "new x = (x − v t)/√(1 − v²). Mind the signs of v and x." },
          solution: [`The root: √(1 − ${num(abs(w))}²) = ${mid(k)}.`, wantT ? `Time takes in a piece of the distance: ${t} − ${inside(w)} × ${inside(x)} = ${num(t - w * x)}.` : `The place takes in a piece of the time: ${num(x)} − ${inside(w)} × ${t} = ${num(x - w * t)}.`, `Divide by the root: ${num(me - w * partner)} / ${mid(k)} = ${num(out)}.`],
          sense: `Check with the product: ${t}² − ${inside(x)}² = ${num(t * t - x * x)}, and for the other person ${mid(nt)}² − ${inside(nx)}² gives the same, up to rounding.`,
          proof: () => mixed(t, x, w)[wantT ? 0 : 1],
        };
      }
      if (r.chance(0.55)) {
        const [E, p, m] = r.pick([[5, 3, 4], [5, 4, 3], [13, 5, 12], [13, 12, 5], [10, 6, 8], [10, 8, 6], [17, 8, 15], [25, 24, 7], [4, 4, 0], [6, 6, 0], [9, 9, 0]] as const), chase = r.chance(0.5), sign = chase ? 1 : -1, k = q, other = (E - sign * v * p) / k, light = m === 0;
        if (unchanged(other, E)) return null;
        const what = light ? "A flash of light" : `A particle of mass ${m}`;
        return {
          question: `${what} has the energy ${E} and the momentum ${p} for you, in matching units. A ship flies ${chase ? "after it, the same way," : "toward it"} at ${v} of light speed. What energy does the crew find?`,
          right: { value: other, why: `Energy mixes with momentum as time does with place: (${E} ${chase ? "−" : "+"} ${v} × ${p}) / ${mid(k)} = ${num(other)}.` },
          wrong: [
            { value: (E + sign * v * p) / k, why: chase ? "You let them meet head on. The ship runs after it, and the crew finds less energy than that." : "You let the ship run after it. They meet head on, and the crew finds more energy than that.", mistake: "lost-direction", work: [`(${E} ${chase ? "+" : "−"} ${v} × ${p}) / ${mid(k)} = ${num((E + sign * v * p) / k)}`] },
            { value: E - sign * v * p, why: "You mixed correctly but did not divide by the root.", mistake: "forgot-root", work: [`${E} ${chase ? "−" : "+"} ${v} × ${p} = ${num(E - sign * v * p)}`] },
            ...(light ? [] : [{ value: m, why: "That is what someone finds who flies along with it. The crew has another speed.", mistake: "mixed-views", work: [`√(${E}² − ${p}²) = ${m}`] }]),
            { value: E, why: "That is the energy you find. Energy is a time part, and it mixes with the momentum.", mistake: "my-view-for-all" },
          ],
          typed: { unit: "units of energy", hint: "Energy is the time part and momentum the space part. Mix them as you mix t and x, and mind the direction." },
          solution: [root, `Energy and momentum are a package, so new E = (E − v p)/√(1 − v²), with v counted along the momentum.`, chase ? `The ship flies the same way, so v = ${v}: ${E} − ${v} × ${p} = ${num(E - v * p)}.` : `The ship comes the other way, so v = −${v}: ${E} + ${v} × ${p} = ${num(E + v * p)}.`, `Divide by the root: ${num(E - sign * v * p)} / ${mid(k)} = ${num(other)}.`],
          sense: light ? (chase ? "Running after light, you find it redder and weaker. It never comes to rest." : "Light that comes to meet you is bluer and stronger.") : `It cannot be less than ${m}, the energy it has for someone who flies along with it.`,
          proof: () => mixed(E, p, sign * v)[0],
        };
      }
      const w = r.pick([0.6, 0.8, 0.5, 0.28, 0.9]), kw = rootAt(w), meet = r.chance(0.6), g = (1 + (meet ? 1 : -1) * v * w) / (q * kw), [a, b] = r.some(PEOPLE, 2);
      if (g < 1.06) return null;
      return {
        question: `${a} flies past you at ${v} of light speed, and ${b} at ${w}, ${meet ? "the opposite way" : "the same way"}. How many seconds go by for ${a} while the clock in ${b}'s ship ticks one second?`,
        right: { value: g, why: `It is the product of the two four-velocities: (1/${mid(q)}) × (1/${mid(kw)}) × (1 ${meet ? "+" : "−"} ${v} × ${w}) = ${num(g)}.` },
        wrong: [
          { value: 1 / (q * kw), why: "You multiplied only the time parts. The product has a space part too.", mistake: "part-of-package", work: [`${mid(1 / q)} × ${mid(1 / kw)} = ${mid(1 / (q * kw))}`] },
          { value: (1 - (meet ? 1 : -1) * v * w) / (q * kw), why: meet ? "They fly opposite ways, so one space part is minus. Minus times minus makes a plus." : "They fly the same way, so both space parts have the same sign, and the product stays with its minus.", mistake: "lost-direction", work: [`1 ${meet ? "−" : "+"} ${v} × ${w} = ${num(1 - (meet ? 1 : -1) * v * w)}`] },
          { value: 1 / kw, why: `That is what you find for ${b}'s clock. ${a} moves as well.`, mistake: "mixed-views", work: [`1 / ${mid(kw)} = ${mid(1 / kw)}`] },
        ],
        typed: { unit: "seconds", hint: `For ${a}, the four-velocity of ${a}'s own ship is just 1 and 0. So the product of the two is the time part of ${b}'s, as ${a} finds it.` },
        solution: [
          `Four-velocity of ${a}: 1/${mid(q)} = ${mid(1 / q)} and ${v}/${mid(q)} = ${mid(v / q)}. Of ${b}: ${mid(1 / kw)} and ${meet ? "−" : ""}${mid(w / kw)}.`,
          `For ${a} the first one is 1 and 0. So for ${a} the product is just the time part of ${b}, and that is what we want.`,
          `The product is the same for everyone, so work it out with your own numbers: ${mid(1 / q)} × ${mid(1 / kw)} ${meet ? "+" : "−"} ${mid(v / q)} × ${mid(w / kw)}.`,
          `That is ${mid(1 / (q * kw))} ${meet ? "+" : "−"} ${mid((v * w) / (q * kw))} = ${num(g)}.`,
        ],
        sense: meet ? "They pass each other faster than each passes you, so the clock runs slower still for them." : `Flying the same way, they pass each other more slowly than if they met head on. Then it would be ${num((1 + v * w) / (q * kw))}.`,
        proof: () => { const [t, x] = mixed(1, 0, meet ? w : -w); return mixed(t, x, v)[0]; },
      };
    },
  },
  {
    id: "new-matter", name: "One number, worked out twice",
    spot: "Particles crash and new ones are to come out. You are asked for the energy that is needed, or for the mass that can be made.",
    teach: [
      "Two equal cars meet head on, equally fast, and stop dead. Everything they had goes into bent metal. Now let one of them stand at a red light instead. After the crash both roll on together, and their rolling keeps a part of the energy that would have bent metal. With a target at rest, a part always rolls on.",
      "How much rolls on? You could find the speed afterward, with all the roots. There is a shorter way. Add up the energies of all that comes in, add up the momenta, square both and subtract. Everybody gets the same number for this, before the crash and after it. And for someone who rolls along with the crowd it is just the square of its energy at rest, its mass M. So M² tells you at once how much can be made.",
      "Try it. A proton with the energy 7 hits one at rest with the energy 1, all in proton masses. The energy is 8. The momentum squared of the fast one is 7² − 1² = 48. So M² = 64 − 48 = 16, and M = 4. Of 8 units of energy only 4 can become mass.",
      "Two beams head on have no momentum together. Then M is all of the energy, and nothing rolls on.",
    ],
    see: {
      demo: { plot: "threshold" },
      guess: "You want 4 proton masses at the end. A target at rest needs a beam of 7, two beams need 2 each. Now ask for 5 masses, only one more. How much more will each of the two ways need?",
      saw: "The two beams go from 2 to 2.5 each. The beam on a target at rest must go from 7 to 11.5. The mass grows only as the root of the energy there, so every further bit of mass costs more than the one before.",
    },
    plan: [
      "List everything that must come out at the least, and add up its mass: that is M.",
      "Add up the energy and the momentum of everything that goes in.",
      "Set energy squared minus momentum squared equal to M².",
      "Use E² − p² = m² for each particle to get rid of p.",
      "Check: never less than the simple sum of masses would ask for.",
    ],
    say: {
      ask: "Why do the largest machines shoot two beams at each other, though it is so much harder to hit anything?",
      points: ["With a target at rest the new particles must keep the momentum of the beam", "So most of the energy goes on as motion", "Two equal beams have no momentum together", "Then all of the energy can turn into mass"],
      model: "If a fast particle hits one at rest, what comes out has to fly on, because the momentum stays. That motion holds most of the energy, and it is lost for making new things. When two equal beams meet head on, their momenta cancel. Nothing has to fly on, and all of the energy can turn into new particles. That is worth the trouble of aiming.",
    },
    step: "Set the two equal",
    before: { lesson: "space-time", what: "energy and momentum as a pair, and E² − p² = m²" },
    make: (r, level): Made | null => {
      if (level === 1) {
        const kind = r.int(1, 3);
        if (kind === 1) {
          const E = r.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 20, 50, 100]);
          return {
            question: `Two proton beams meet head on. Each proton has a total energy of ${E} proton masses. How much mass can come out of one hit at most, the two protons included?`,
            right: { value: 2 * E, why: `The two momenta cancel, so nothing has to fly on. All of the energy can become mass: ${E} + ${E} = ${num(2 * E)}.` },
            wrong: [
              { value: sqrt(2 + 2 * E), why: "That is the rule for a beam on a proton at rest. Here both move, and nothing has to fly on.", mistake: "upside-down", work: [`√(2 + 2 × ${E}) = ${num(sqrt(2 + 2 * E))}`] },
              { value: 2 * E - 2, why: "You took off the mass of the two protons. That is what is new. The question counts them in.", mistake: "stopped-early", work: [`${num(2 * E)} − 2 = ${num(2 * E - 2)}`] },
              { value: E, why: "That is what one proton brings. The other one brings just as much.", mistake: "part-of-package", work: [`E = ${E}`] },
            ],
            typed: { unit: "proton masses", hint: "What is the total momentum of two equal beams that meet head on?" },
            solution: ["The two momenta are equally large and opposite, so together they are zero.", "With no momentum to keep, everything that comes out may be at rest.", `So all of the energy can be mass: 2 × ${E} = ${num(2 * E)} proton masses.`],
            sense: `With a target at rest a beam of ${E} would make only ${num(sqrt(2 + 2 * E))}.`,
            proof: () => { const p = sqrt(E * E - 1); return crowdAtRest([[E, p], [E, -p]]); },
          };
        }
        const M = r.pick([2.4, 2.6, 3, 3.2, 3.5, 3.6, 4, 4.4, 5, 5.5, 6, 7, 8, 9, 10, 12]), E = (M * M) / 2 - 1;
        if (kind === 2) return {
          question: `A proton with a total energy of ${num(E)} proton masses hits a proton at rest. How much mass can come out at most, the two protons included?`,
          right: { value: M, why: `M² = 2 + 2 × ${num(E)} = ${mid(M * M)}, and its root is ${mid(M)}.` },
          wrong: [
            { value: E + 1, why: `You turned all of the energy into mass, ${num(E)} and the 1 of the target. But what comes out has to keep the momentum of the beam, so it flies on.`, mistake: "only-new-mass", work: [`${num(E)} + 1 = ${mid(E + 1)}`] },
            { value: M * M, why: "That is the invariant, the square of the mass. Take the root.", mistake: "stopped-early", work: [`2 + 2 × ${num(E)} = ${mid(M * M)}`] },
            { value: 2 * E, why: "That would be right for two such beams head on. Here one proton is at rest.", mistake: "upside-down", work: [`2 × ${num(E)} = ${num(2 * E)}`] },
          ],
          typed: { unit: "proton masses", hint: "With m = 1, the invariant before the hit is 2 + 2 E. After it, for someone who flies along, it is M²." },
          solution: [`Energy before the hit: ${num(E)} + 1. Momentum squared: ${num(E)}² − 1.`, `The invariant: (${num(E)} + 1)² − (${num(E)}² − 1) = 2 + 2 × ${num(E)} = ${mid(M * M)}.`, `For someone who flies along with the crowd it is M². So M = √${mid(M * M)} = ${mid(M)}.`],
          sense: `There were ${mid(E + 1)} units of energy in all, and ${num(E + 1 - M)} of them had to go on as motion.`,
          proof: () => crowdAtRest([[E, sqrt(E * E - 1)], [1, 0]]),
        };
        const N = r.int(3, 12), beams = r.chance(0.5), value = beams ? N / 2 : (N * N) / 2 - 1;
        return {
          question: `You want ${N} particles as heavy as a proton to come out of one hit of two protons. ${beams ? "Two equal beams meet head on. What total energy must each proton have at least, in proton masses?" : "One of them is at rest. What total energy must the other one have at least, in proton masses?"}`,
          right: { value, why: beams ? `Nothing has to fly on, so ${N} masses take ${N} units of energy, half of them from each side.` : `The invariant must be ${N}² = ${N * N}, and before the hit it is 2 + 2 E.` },
          wrong: [
            { value: beams ? (N * N) / 2 - 1 : N - 1, why: beams ? "That is the energy for a target at rest. Two beams do far better." : `You counted ${N} masses and took off the 1 of the target. But the new crowd must keep the momentum, and its motion costs energy too.`, mistake: beams ? "upside-down" : "only-new-mass", work: [beams ? `${N}² / 2 − 1 = ${num((N * N) / 2 - 1)}` : `${N} − 1 = ${N - 1}`] },
            { value: beams ? N : (N * N) / 2, why: beams ? "That is the energy of both together. Each brings half." : "You left out the 2 that the two proton masses put into the invariant.", mistake: "stopped-early", work: [beams ? `${N} masses` : `${N * N} / 2 = ${num((N * N) / 2)}`] },
            { value: beams ? (N - 2) / 2 : N / 2, why: beams ? "You paid only for what is new. The total energy holds the mass of the beam protons too." : "That is enough for two beams head on. With a target at rest much of the energy flies on.", mistake: beams ? "only-new-mass" : "upside-down", work: [beams ? `(${N} − 2) / 2 = ${num((N - 2) / 2)}` : `${N} / 2 = ${num(N / 2)}`] },
          ],
          typed: { unit: "proton masses", hint: beams ? "The momenta cancel. So all of the energy may become mass." : `Before the hit the invariant is 2 + 2 E. After it, it is ${N}².` },
          solution: beams ? ["Two equal beams head on have no momentum together.", `So the ${N} particles may be at rest, and they need ${N} units of energy.`, `Each beam brings half: ${num(N / 2)}.`] : [`At the lowest energy the ${N} particles fly on together. For someone who flies along, their energy is ${N} and their momentum 0, so the invariant is ${N * N}.`, "Before the hit it is (E + 1)² − p² = 2 + 2 E, since E² − p² = 1.", `2 + 2 E = ${N * N}, so E = ${num(value)}.`],
          sense: beams ? `With a target at rest it would take ${num((N * N) / 2 - 1)}.` : `Two beams head on would need only ${num(N / 2)} each.`,
          proof: () => solve((x) => { const p = sqrt(x * x - 1); return crowdAtRest(beams ? [[x, p], [x, -p]] : [[x, p], [1, 0]]) - N; }, 1.0001, N * N),
        };
      }
      if (level === 2) {
        const [what, m] = r.pick([["a neutral pion", 0.144], ["an eta particle", 0.584], ["a neutral rho particle", 0.826], ["a phi particle", 1.087], ["a J/psi particle", 3.3], ["an upsilon particle", 10.08], ["an antiproton with its extra proton", 2], ["two antiprotons with their two extra protons", 4], ["three antiprotons with their three extra protons", 6], ["a deuteron and its antiparticle", 4], ["a neutral pion and a phi particle", 1.231], ["two J/psi particles", 6.6], ["two phi particles", 2.174], ["a Higgs particle", 133.3], ["a Z particle", 97.2]] as const);
        const M = 2 + m, E = (M * M) / 2 - 1, machine = r.chance(0.5), value = machine ? E - 1 : E, pay = r.chance(0.3) && m < 12;
        if (pay) return {
          question: `A beam of protons hits protons at rest and is to make ${what}, with ${num(m)} proton masses of new matter. The beam has just enough energy. What percent of the energy that the machine gave to the proton becomes new matter?`,
          right: { value: (100 * m) / (E - 1), why: `The machine must give ${mid(E - 1)} proton masses, and ${num(m)} of them become new matter.` },
          wrong: [
            { value: (100 * m) / (E + 1), why: "You divided by all of the energy, with the masses of both protons in it. Those were there before anyone pushed.", mistake: "stopped-early", work: [`${num(m)} / ${mid(E + 1)} = ${num(m / (E + 1))}`] },
            { value: 100, why: "It cannot all become matter. What comes out must keep the momentum of the beam and flies on.", mistake: "only-new-mass" },
            { value: (100 * M) / (E + 1), why: "You counted the two old protons as new matter, and took all of the energy instead of what the machine gave.", mistake: "stopped-early", work: [`${mid(M)} / ${mid(E + 1)} = ${num(M / (E + 1))}`] },
          ],
          typed: { unit: "%", hint: "First the total energy of the beam proton, from 2 + 2 E = M². One mass of it is its own." },
          solution: [`Two protons and the new matter must come out: M = 2 + ${num(m)} = ${mid(M)}.`, `2 + 2 E = ${mid(M)}², so E = ${mid(M * M)} / 2 − 1 = ${mid(E)}.`, `One of this is the proton's own mass, so the machine gives ${mid(E - 1)}.`, `${num(m)} / ${mid(E - 1)} = ${num(m / (E - 1))}, or ${num((100 * m) / (E - 1))}%.`],
          sense: "The rest flies on. For heavy particles the share becomes tiny, and then one takes two beams.",
          proof: () => { const e = solve((x) => crowdAtRest([[x, sqrt(x * x - 1)], [1, 0]]) - M, 1.0001, 400); return (100 * m) / (e - 1); },
        };
        return {
          question: `Protons hit protons at rest and are to make ${what}, with ${num(m)} proton masses of new matter. The two protons stay as they are. ${machine ? "How much energy must the machine give to a proton at least, in proton masses?" : "What total energy must a beam proton have at least, in proton masses?"}`,
          right: { value, why: `M = ${mid(M)} must come out, so 2 + 2 E = ${mid(M * M)} and E = ${mid(E)}.${machine ? ` One of that is the proton's own mass, so the machine gives ${mid(E - 1)}.` : ""}` },
          wrong: [
            { value: machine ? m : 1 + m, why: `You paid only for the new matter${machine ? "" : " and the proton's own mass"}. But what comes out has to keep the momentum, so it flies on, and that costs energy.`, mistake: "only-new-mass", work: [machine ? `${num(m)} masses of new matter` : `1 + ${num(m)} = ${num(1 + m)}`] },
            { value: machine ? E : E - 1, why: machine ? "That is the total energy of the beam proton. One mass of it was there before the machine did anything." : "That is what the machine must give. The total energy has the proton's own mass in it as well.", mistake: "stopped-early", work: [machine ? `${mid(M * M)} / 2 − 1 = ${mid(E)}` : `${mid(E)} − 1 = ${mid(E - 1)}`] },
            { value: machine ? M / 2 - 1 : M / 2, why: "That is enough for two beams head on. With a target at rest the crowd has to fly on.", mistake: "upside-down", work: [machine ? `${mid(M)} / 2 − 1 = ${num(M / 2 - 1)}` : `${mid(M)} / 2 = ${num(M / 2)}`] },
            ...(m > 2 ? [{ value: (m * m) / 2 - 1, why: "You forgot the two protons. They come out as well and fly on with the rest.", mistake: "part-of-package", work: [`${num(m)}² / 2 − 1 = ${num((m * m) / 2 - 1)}`] }] : []),
          ],
          typed: { unit: "proton masses", hint: "What must come out in all? Then set 2 + 2 E equal to the square of that." },
          solution: [`At the least, two protons and the new matter come out and fly on together: M = 2 + ${num(m)} = ${mid(M)}.`, `For someone who flies along the invariant is M² = ${mid(M * M)}. Before the hit it was (E + 1)² − p² = 2 + 2 E.`, `So E = ${mid(M * M)} / 2 − 1 = ${mid(E)}.`, ...(machine ? [`One proton mass of this is the proton itself. The machine gives ${mid(E - 1)}.`] : [])],
          sense: `One proton mass is 0.938 billion electron volts, so ${machine ? "the machine gives" : "that is"} ${num(value * 0.938)} billion electron volts.`,
          proof: () => solve((x) => crowdAtRest([[x, sqrt(x * x - 1)], [1, 0]]) - M, 1.0001, 40000) - (machine ? 1 : 0),
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const [hit, before, out, after] = r.pick([["a proton", 938.3, "a proton and a neutral pion", 938.3 + 135], ["a proton", 938.3, "a neutron and a positive pion", 939.6 + 139.6], ["a proton", 938.3, "a proton and an eta particle", 938.3 + 547.9], ["a proton", 938.3, "a lambda particle and a kaon", 1115.7 + 493.7], ["a proton", 938.3, "a proton and two neutral pions", 938.3 + 270], ["an electron", 0.511, "the electron and a new pair, electron and positron,", 3 * 0.511], ["an electron", 0.511, "the electron and two new pairs, each of electron and positron,", 5 * 0.511], ["a deuteron", 1875.6, "a deuteron and a neutral pion", 1875.6 + 135], ["a helium nucleus", 3727.4, "a helium nucleus and a neutral pion", 3727.4 + 135], ["a proton", 938.3, "a proton and a phi particle", 938.3 + 1019.5]] as const);
        const E = (after * after - before * before) / (2 * before), naive = after - before, extra = r.chance(0.5);
        return {
          question: `A flash of gamma light hits ${hit} at rest, and ${out} come out. ${capital(hit)} has a mass of ${num(before, 4)} MeV, and what comes out has ${num(after, 4)} MeV together. ${extra ? "How much energy must the light have beyond the mass that is newly made, in MeV?" : "What energy must the light have at least, in MeV?"} (Light has as much momentum as energy.${extra ? " Keep five digits on the way." : ""})`,
          right: { value: extra ? E - naive : E, why: `The invariant before is (E + m)² − E² = m² + 2 m E, and it must be M². So E = (M² − m²)/(2 m) = ${num(E, 4)} MeV${extra ? `, and ${num(naive, 4)} of it are new mass` : ""}.` },
          wrong: [
            { value: extra ? E : naive, why: extra ? "That is all of its energy. A part of it does become new mass." : "You paid only for the new mass. But the light brings momentum, so what comes out must fly on.", mistake: extra ? "stopped-early" : "only-new-mass", work: [extra ? `E = ${num(E, 4)} MeV` : `${num(after, 4)} − ${num(before, 4)} = ${num(naive, 4)} MeV`] },
            { value: (after * after) / (2 * before) - before - (extra ? naive : 0), why: "That is the rule for a beam of the same kind of particle. Light has no mass, so the invariant before the hit is m² + 2 m E.", mistake: "upside-down" },
            { value: extra ? naive : after, why: extra ? "That is the new mass. Asked is what is needed beyond it." : "That is the mass of all that comes out. The target brings its own mass along.", mistake: "stopped-early" },
          ].filter((w) => w.value > 0),
          typed: { unit: "MeV", hint: "Before the hit: energy E + m, momentum E. After it, for someone who flies along: energy M, momentum 0." },
          solution: [`Before the hit the energy is E + m and the momentum E, for light has E = p.`, "The invariant is (E + m)² − E² = m² + 2 m E. The square of E has dropped out.", `After the hit, for someone who flies along, it is M². So E = (M² − m²)/(2 m).`, `(${num(after, 4)}² − ${num(before, 4)}²) / (2 × ${num(before, 4)}) = ${num(E, 4)} MeV.`, ...(extra ? [`New mass: ${num(after, 4)} − ${num(before, 4)} = ${num(naive, 4)} MeV. Beyond it: ${num(E - naive)} MeV.`] : [])],
          sense: before < 1 ? "One new pair has two electron masses and costs four. A target that weighs so little flies off fast." : "The heavier the target is beside what is made, the less is lost to motion.",
          proof: () => solve((x) => crowdAtRest([[x, x], [before, 0]]) - after, naive * 0.5, naive * 6) - (extra ? naive : 0),
        };
      }
      if (kind === 2) {
        const [first, E1, second, E2] = r.pick([["Electrons", 9, "positrons", 3.1], ["Electrons", 8, "positrons", 3.5], ["Electrons", 7, "positrons", 4], ["Electrons", 27.5, "protons", 920], ["Electrons", 18, "protons", 275], ["Electrons", 10, "protons", 100], ["Electrons", 60, "protons", 7000], ["Electrons", 5, "protons", 41], ["Positrons", 27.5, "protons", 820], ["Electrons", 10, "protons", 275], ["Electrons", 18, "protons", 100], ["Electrons", 50, "protons", 7000]] as const), M = 2 * sqrt(E1 * E2);
        const flip = r.chance(0.35);
        return {
          question: flip ? `${first} of ${num(E1)} GeV are to meet ${second} head on, so that ${num(M, 4)} GeV can become mass. What energy must the ${second} have? All of them are so fast that energy and momentum are equal.` : `${first} of ${num(E1)} GeV meet ${second} of ${num(E2)} GeV head on. How much energy can become mass at most? All of them are so fast that energy and momentum are equal.`,
          right: { value: flip ? E2 : M, why: `M² = (E₁ + E₂)² − (E₁ − E₂)² = 4 E₁ E₂, so ${flip ? `E₂ = ${num(M, 4)}² / (4 × ${num(E1)}) = ${num(E2)}` : `M = 2 √(${num(E1)} × ${num(E2)}) = ${mid(M)}`} GeV.` },
          wrong: [
            { value: flip ? M - E1 : E1 + E2, why: "You let all of the energy become mass. That is right only for two equal beams. Here momentum is left over, and the crowd flies on.", mistake: "only-new-mass", work: [flip ? `${num(M, 4)} − ${num(E1)} = ${num(M - E1)}` : `${num(E1)} + ${num(E2)} = ${num(E1 + E2)}`] },
            { value: flip ? (M * M) / E1 : 4 * E1 * E2, why: flip ? "You left out the 4. The invariant is 4 E₁ E₂." : "That is M². Take the root.", mistake: "stopped-early", work: [flip ? `${num(M, 4)}² / ${num(E1)} = ${num((M * M) / E1)}` : `4 × ${num(E1)} × ${num(E2)} = ${num(4 * E1 * E2)}`] },
            flip ? { value: M / 2, why: "That is right only if both beams are equal.", mistake: "upside-down", work: [`${num(M, 4)} / 2 = ${num(M / 2)}`] }
              : { value: Math.hypot(E1 + E2, E1 - E2), why: "You added the square of the momentum. It has to be taken away.", mistake: "plus-for-minus", work: [`√(${num(E1 + E2)}² + (${num(E1 - E2)})²) = ${num(Math.hypot(E1 + E2, E1 - E2))}`] },
            ...(flip ? [] : [{ value: sqrt(E1 * E2), why: "The 2 is missing. For two equal beams this would give the energy of one of them only.", mistake: "stopped-early", work: [`√(${num(E1)} × ${num(E2)}) = ${num(sqrt(E1 * E2))}`] }]),
          ],
          typed: { unit: "GeV", hint: "Head on, the energies add and the momenta subtract. Then energy squared minus momentum squared is M²." },
          solution: [`The energies add up: E₁ + E₂. The momenta point against each other, so E₁ − E₂ is left.`, "M² = (E₁ + E₂)² − (E₁ − E₂)². Multiplied out, only 4 E₁ E₂ remains.", flip ? `So E₂ = M² / (4 E₁) = ${num(M * M, 4)} / ${num(4 * E1)} = ${num(E2)} GeV.` : `M² = 4 × ${num(E1)} × ${num(E2)} = ${num(4 * E1 * E2)}, and its root is ${mid(M)} GeV.`],
          sense: `All together there are ${num(E1 + E2)} GeV. The rest, ${num(E1 + E2 - M)} GeV, goes on as motion. ${E2 < 12 ? "That is on purpose: the new particles fly far enough to show how long they live." : "Such machines look into protons."}`,
          proof: () => (flip ? solve((x) => crowdAtRest([[E1, E1], [x, -x]]) - M, 0.5, 9000) : crowdAtRest([[E1, E1], [E2, -E2]])),
        };
      }
      const m = r.pick([206.8, 273.1, 966, 3478]), name = { 206.8: "muons", 273.1: "charged pions", 966: "charged kaons", 3478: "tau particles" }[m]!, M = 2 * m, E = (M * M) / 2 - 1, gev = (E * 0.511) / 1e3, both = r.chance(0.5);
      return {
        question: both ? `A positron hits an electron at rest, and a pair of ${name} is to come out of the two. Each of these has ${num(m, 4)} electron masses, and an electron mass is 0.000511 GeV. How many GeV must the positron have?` : `A pair of ${name}, each ${num(m, 4)} electron masses heavy, is to come out of a positron and an electron. You can hit electrons at rest, or let two equal beams meet head on. How many times as much energy does the positron need in the first case?`,
        right: { value: both ? gev : E / m, why: `At rest: E = ${num(M, 4)}² / 2 − 1 = ${num(E)} electron masses. ${both ? `Times 0.000511 GeV that is ${num(gev)} GeV.` : `Head on each beam needs only ${num(m, 4)}.`}` },
        wrong: [
          { value: both ? (M * 0.511) / 1000 : 2, why: both ? "You paid only for the two new particles. The crowd must keep the positron's momentum, and nearly all of the energy flies on." : "You let one beam do the work of two and forgot that the crowd must fly on.", mistake: "only-new-mass", work: [both ? `${num(M, 4)} × 0.000511 = ${num((M * 0.511) / 1000)} GeV` : "one beam in the place of two"] },
          { value: both ? gev * 2 : (E / m) * 2, why: "You forgot to halve. The invariant before the hit is 2 + 2 E.", mistake: "stopped-early", work: [`2 E = ${num(M, 4)}²`] },
          { value: both ? gev / 4 : E / m / 4, why: "You used the mass of one of the two particles. Both have to come out.", mistake: "part-of-package", work: [`${num(m, 4)}² / 2 = ${num((m * m) / 2)}`] },
        ],
        typed: { unit: both ? "GeV" : "times", hint: "In electron masses the invariant before the hit is 2 + 2 E, as it is for two protons in proton masses." },
        solution: [`A positron is as heavy as an electron. So in electron masses the invariant before the hit is 2 + 2 E.`, `The pair has 2 × ${num(m, 4)} = ${num(M, 4)}, so it must be ${num(M, 4)}² = ${mid(M * M)}.`, `E = ${mid(M * M)} / 2 − 1 = ${num(E)} electron masses.`, both ? `${num(E)} × 0.000511 = ${num(gev)} GeV.` : `Head on, each of the two brings ${num(m, 4)}. So it is ${num(E)} / ${num(m, 4)} = ${num(E / m)} times as much.`],
        sense: `Head on, ${num((m * 0.511) / 1000)} GeV in each beam would do. A target that weighs so little is a very bad one.`,
        // Too fast for small steps: test the claimed answer with the total momentum instead.
        proof: () => { const e = solve((x) => { const p = sqrt(x * x - 1), all = x + 1; return sqrt((all - p) * (all + p)) - M; }, 1, 1e9); return both ? (e / 1957) : e / m; },
      };
    },
  },
  {
    id: "charge-current", name: "Charge and current as one pair",
    spot: "A rod, a block, a beam or a wire with charge in it goes past somebody, and you are asked how much charge there is on each meter, or how large the current is.",
    teach: [
      "Stand by a road. On each kilometer there are 20 cars, and all of them drive at 60 km an hour, so 1,200 cars pass you in an hour. Now drive along with them. There are cars around you as before, but none passes you. So how many pass depends on your own motion: take away your speed times the cars on each kilometer. That is the lower line of the rule of mixing, new j = j − v ρ, and there is nothing strange about it.",
      "The upper line is the surprise: new ρ = ρ − v j. How can a flow change the number on each meter? To count what is on a meter, you must look at both ends of it at the same moment. Two people who move past each other do not agree on \"the same moment\". If the charges are on their way, then in between a few come in or go out. So the current slips into the count.",
      "Nobody adds or loses a charge by that. It is only shared out over the meters in another way. The root below the line puts the lengths right.",
      "A wire shows it best. For you it has as much plus as minus, ρ = 0, and a current j = 4. For someone who runs along at 0.6, ρ is (0 − 2.4)/0.8 = −3.",
    ],
    see: {
      demo: { plot: "wiredensity" },
      guess: "Here is the charge on each meter of a wire whose electrons run at half the speed of light. When you stand still, plus and minus are equal. Now run along with the electrons, at 0.5. Will the wire still be neutral for you? And which kind of charge will win?",
      saw: "At 0.5 the electrons have thinned out to 0.87 on each meter, and the atoms are packed up to 1.15. The wire carries a net charge of 0.29, and it is plus. A runner the other way would find minus.",
    },
    plan: [
      "Ask who finds the numbers that are given: someone at rest with the charge, or someone it flies past?",
      "Write the pair for one person: ρ for the time part, j along the motion for the space part.",
      "At rest with the charge j is 0. For the other one ρ gets larger by 1/√(1 − v²), and j is ρ times v.",
      "For several kinds of charge add up the pairs first.",
      "Check: ρ² − j² must be the same for both, and the charge in all as well.",
    ],
    say: {
      ask: "Does a flying rod carry more charge than the same rod at rest?",
      points: ["The charge in all is counted, and it is the same for everyone", "The rod is shorter for the one it flies past", "So the same charge sits on fewer meters", "The charge on each meter is larger"],
      model: "No. Charge is counted, and nobody gets on or off the rod because it moves. But for me the flying rod is shorter than for someone who rides on it. The same charge sits on fewer meters, so I find more on each of them. If I multiply my charge for each meter by my length of the rod, I get the same total as the rider.",
    },
    step: "Run past the block",
    before: { lesson: "special-relativity", what: "why a thing that flies past is shorter, though not for the one who rides on it" },
    make: (r, level): Made | null => {
      const v = r.pick(SPEEDS), q = rootAt(v);
      if (level === 1) {
        const [thing, unit, sizes] = r.pick([["rod", "microcoulombs", [2, 3, 4, 5, 8, 10]], ["plastic pipe", "microcoulombs", [4, 5, 6, 10]], ["charged thread", "nanocoulombs", [2, 4, 5, 8, 20]], ["row of charged beads", "nanocoulombs", [3, 5, 6, 10]]] as const), L = r.pick(sizes), each = r.pick([1.5, 2, 3, 4, 5, 6, 7.5, 9, 12]), kind = r.int(1, 3), Q = each * L;
        if (kind === 1) return {
          question: `${capital(an(thing))} is ${L} m long for someone who rides on it, and it carries ${num(Q)} ${unit}, spread evenly. It flies past you lengthwise at ${v} of light speed. How many ${unit} do you find on each meter?`,
          right: { value: each / q, why: `For you it is ${L} × ${mid(q)} = ${mid(L * q)} m long, and ${num(Q)} / ${mid(L * q)} = ${mid(each / q)}.` },
          wrong: [
            { value: each, why: "That is what the rider finds. For you it is shorter, and the same charge sits closer together.", mistake: "my-view-for-all", work: [`${num(Q)} / ${L} = ${num(each)}`] },
            { value: each * q, why: "You spread the charge out. A thing that flies past is shorter, so there is more on each meter.", mistake: "upside-down", work: [`${num(each)} × ${mid(q)} = ${num(each * q)}`] },
            { value: each / (q * q), why: "You let the charge grow as well. Only the length has changed.", mistake: "charge-changes", work: [`${num(Q)} / ${mid(q)} = ${mid(Q / q)}`, `${mid(Q / q)} / ${mid(L * q)} = ${num(each / (q * q))}`] },
            { value: each / sqrt(1 - v), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
          ],
          typed: { unit, hint: "How long is it for you? The charge in all is the same." },
          solution: [`Moving things are shorter: √(1 − ${v}²) = ${mid(q)}, so it is ${L} × ${mid(q)} = ${mid(L * q)} m long for you.`, `The charge is counted, not measured with a ruler. It is ${num(Q)} ${unit} for you too.`, `On each meter: ${num(Q)} / ${mid(L * q)} = ${mid(each / q)}.`],
          sense: `The rider finds only ${num(each)} on each meter. Same charge, more meters.`,
          proof: () => mixed(each, 0, -v)[0],
        };
        if (kind === 2) return {
          question: `${capital(an(thing))} flies past you lengthwise at ${v} of light speed. You find ${num(each)} ${unit} on each meter of it. How many does someone find who rides on it?`,
          right: { value: each * q, why: `For the rider it is longer, so the charge is spread over more meters: ${num(each)} × ${mid(q)} = ${num(each * q)}.` },
          wrong: [
            { value: each / q, why: "You went the wrong way. The rider is at rest with it and finds it longest, so there is least on each meter.", mistake: "upside-down", work: [`${num(each)} / ${mid(q)} = ${mid(each / q)}`] },
            { value: each, why: "The two of you agree on the charge in all, but not on the length. So you cannot agree on this.", mistake: "my-view-for-all" },
            { value: each * sqrt(1 - v), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
          ],
          typed: { unit, hint: "Who finds it longer, you or the rider?" },
          solution: [`Each meter that you measure is ${mid(1 / q)} m for the rider, for the root is ${mid(q)}.`, `The charge on it is the same for both, so the rider finds ${num(each)} × ${mid(q)} = ${num(each * q)} on a meter.`],
          sense: "Nobody finds less on a meter than the one who rides along.",
          proof: () => solve((x) => mixed(x, 0, -v)[0] - each, 0, each),
        };
        return {
          question: `Someone rides on ${an(thing)}, finds it ${L} m long, and finds ${num(each)} ${unit} on each meter. It flies past you lengthwise at ${v} of light speed. How many ${unit} do you count on it in all?`,
          right: { value: Q, why: `Charge is counted, and everyone counts the same: ${L} × ${num(each)} = ${num(Q)}.` },
          wrong: [
            { value: Q / q, why: `You took your own ${mid(each / q)} for each meter, but the rider's ${L} meters. For you it has fewer meters.`, mistake: "mixed-views", work: [`${mid(each / q)} × ${L} = ${mid(Q / q)}`] },
            { value: Q * q, why: "You shortened it and kept the rider's charge for each meter. For you there is more on each.", mistake: "mixed-views", work: [`${num(each)} × ${mid(L * q)} = ${num(Q * q)}`] },
            { value: each / q, why: "That is what you find on each meter. The question asks for all of it.", mistake: "stopped-early", work: [`${num(each)} / ${mid(q)} = ${mid(each / q)}`] },
          ],
          typed: { unit, hint: "Does anyone add or take away a charge because the thing moves?" },
          solution: ["The charge in all is a number that you count, and counting does not depend on motion.", `The rider counts ${L} × ${num(each)} = ${num(Q)}, so you do too.`],
          sense: `With your own numbers: ${mid(L * q)} m with ${mid(each / q)} on each, and that is ${num(Q)} again.`,
          proof: () => L * solve((x) => 1 - mixed(x, 0, -v)[0], 0, 1) * mixed(each, 0, -v)[0],
        };
      }
      if (level === 2) {
        const p0 = r.pick([1.5, 2, 3, 4, 5, 6, 8, 10, 12]), rho = p0 / q, j = rho * v, kind = r.int(1, 3), what = r.pick(["A cloud of charge", "A charged block", "A bunch of protons", "A puff of charged dust"]);
        if (kind === 1) return {
          question: `${what} has ${num(p0)} units of charge in each cubic meter for someone who moves along with it. It flies past you at ${v} of light speed. How large is the current through each square meter for you, in matching units?`,
          right: { value: j, why: `You find ${num(p0)} / ${mid(q)} = ${mid(rho)} units in each cubic meter, and they move at ${v}: ${mid(rho)} × ${v} = ${num(j)}.` },
          wrong: [
            { value: p0 * v, why: "You used the density that the companion finds with the speed that you find. For you it is packed more closely.", mistake: "mixed-views", work: [`${num(p0)} × ${v} = ${num(p0 * v)}`] },
            { value: rho, why: "That is the charge in each cubic meter. The current is this times the speed.", mistake: "stopped-early", work: [`${num(p0)} / ${mid(q)} = ${num(rho)}`] },
            { value: p0 * v * q, why: "You multiplied by the root. For you it is squeezed together, so there is more charge in a cubic meter, not less.", mistake: "upside-down", work: [`${num(p0)} × ${mid(q)} × ${v} = ${num(p0 * v * q)}`] },
            { value: (p0 * v) / sqrt(1 - v), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
          ],
          typed: { unit: "units", hint: "First the charge in each cubic meter as you find it. Then times the speed." },
          solution: [`The root: √(1 − ${v}²) = ${mid(q)}.`, `It is shorter for you, so each cubic meter holds more: ${num(p0)} / ${mid(q)} = ${mid(rho)} units.`, `In each second a piece of length ${v} goes by, with all its charge: j = ${mid(rho)} × ${v} = ${num(j)}.`],
          sense: `Check with the product: ${mid(rho)}² − ${mid(j)}² gives ${num(p0 * p0)}, which is ${num(p0)}², up to rounding.`,
          proof: () => mixed(p0, 0, -v)[1],
        };
        if (kind === 2) {
          // Numbers that come out even: with rounded ones, two nearly equal squares would spoil the answer.
          const size = r.pick([0.2, 0.4, 0.5, 1, 2, 3]), [mine, flow, own] = r.pick([[5, 3, 4], [5, 4, 3], [13, 5, 12], [13, 12, 5], [25, 7, 24], [25, 24, 7], [17, 8, 15], [17, 15, 8], [29, 21, 20], [29, 20, 21]] as const).map((x) => round(x * size, 4));
          return {
            question: `${what} flies past. You find a charge density of ${num(mine)} and a current density of ${num(flow)}, in matching units. What charge density does someone find who moves along with it?`,
            right: { value: own, why: `For the companion there is no current, so the product is just the square of the density: ${num(mine)}² − ${num(flow)}² = ${num(own * own)}. The root of that is ${num(own)}.` },
            wrong: [
              { value: Math.hypot(mine, flow), why: "You added the squares. In this product the space part is taken away.", mistake: "plus-for-minus", work: [`√(${num(mine)}² + ${num(flow)}²) = ${num(Math.hypot(mine, flow))}`] },
              { value: mine - flow, why: "You took one from the other without squares.", mistake: "root-without-square", work: [`${num(mine)} − ${num(flow)} = ${num(mine - flow)}`] },
              { value: mine, why: "That is your own density. For the companion the charge is spread over a longer piece.", mistake: "my-view-for-all" },
              { value: own * own, why: "That is the invariant, the square of the density. Take the root.", mistake: "stopped-early", work: [`${num(mine)}² − ${num(flow)}² = ${num(own * own)}`] },
            ],
            typed: { unit: "units", hint: "What current does the companion find? And which number do both of you agree on?" },
            solution: ["ρ and j are a package, so ρ² − j² is the same for everyone.", `For you it is ${num(mine)}² − ${num(flow)}² = ${num(own * own)}.`, "For the companion nothing moves, so j is 0 and the product is ρ₀² alone.", `ρ₀ = √${num(own * own)} = ${num(own)}.`],
            sense: "It is less than you find, for nobody finds the charge packed more loosely than the one who goes along.",
            proof: () => mixed(mine, flow, solve((x) => x * mine - flow, 0, 0.9999))[0],
          };
        }
        const n = r.pick([2, 3, 4, 5, 6, 8, 10]);
        const net = (n * v * v) / q;
        return {
          question: `A thick wire holds ${n} units of plus charge in each cubic meter, at rest, and ${n} units of minus charge that moves along the wire at ${v} of light speed. For you it is neutral. Someone rides along with the minus charge. What charge density does this person find in all?`,
          right: { value: net, why: `For the rider the plus is packed up to ${mid(n / q)} and the minus has thinned out to ${mid(n * q)}. The rest is ${num(net)}, and it is plus.` },
          wrong: [
            { value: -net, why: "The size is right, but for the rider it is the plus charge that moves and is packed more closely.", mistake: "lost-direction", work: [`${mid(n * q)} − ${mid(n / q)} = ${num(-net)}`] },
            { value: n / q - n, why: "You squeezed the plus and left the minus as it was. For the rider the minus is at rest, so it is spread out more loosely than for you.", mistake: "mixed-views", work: [`${mid(n / q)} − ${n} = ${num(n / q - n)}`] },
            { value: n * v * v, why: "You mixed correctly but did not divide by the root.", mistake: "forgot-root", work: [`${v} × ${num(n * v)} = ${num(n * v * v)}`] },
            { value: n / q, why: "That is the plus charge alone. The minus is still there.", mistake: "part-of-package", work: [`${n} / ${mid(q)} = ${mid(n / q)}`] },
          ],
          typed: { unit: "units", hint: "Take the plus and the minus one by one. Which of the two moves for the rider?" },
          solution: [`Plus charge: at rest for you, moving for the rider. So it is packed more closely: ${n} / ${mid(q)} = ${mid(n / q)}.`, `Minus charge: moving for you, at rest for the rider. So the rider finds it more loosely spread than you: ${n} × ${mid(q)} = ${mid(n * q)}.`, `In all: ${mid(n / q)} − ${mid(n * q)} = ${num(net)}, and it is plus.`],
          sense: `The rule says the same: ρ = 0 and j = −${num(n * v)} for you, so new ρ = (0 + ${v} × ${num(n * v)}) / ${mid(q)} = ${num(net)}.`,
          proof: () => mixed(0, -n * v, v)[0],
        };
      }
      const kind = r.int(1, 3), dir = r.sign(), w = dir * v;
      if (kind === 1) {
        const rho = r.pick([0, 0, 1, 2, 3, 5, -2, -3]), j = r.not(-9, 9, [0, 1, -1]), nr = (rho - w * j) / q, nj = (j - w * rho) / q, wantRho = r.chance(0.65), out = wantRho ? nr : nj;
        if (abs(out) < 0.3 || (!wantRho && rho === 0) || unchanged(out, wantRho ? rho : j)) return null;
        const [me, partner] = wantRho ? [rho, j] : [j, rho];
        return {
          question: `In a thick wire along x the charge density is ${num(rho)} and the current density ${num(j)}, in matching units. Someone runs along the wire at ${v} of light speed, ${dir > 0 ? "toward plus x" : "toward minus x"}. What ${wantRho ? "charge" : "current"} density does the runner find?`,
          right: { value: out, why: `${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}, divided by the root ${mid(q)}.` },
          wrong: [
            { value: (me + w * partner) / q, why: "A sign got lost. Compare the direction of the run with the direction of the current.", mistake: "lost-direction", work: [`(${num(me)} + ${inside(w)} × ${inside(partner)}) / ${mid(q)} = ${num((me + w * partner) / q)}`] },
            { value: me - w * partner, why: "You mixed correctly but did not divide by the root.", mistake: "forgot-root", work: [`${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}`] },
            { value: me, why: me === 0 ? "It is neutral for you. For the runner a piece of the current slips into the count." : "That is what you find. Charge density and current density mix for someone who runs along.", mistake: "my-view-for-all" },
          ],
          typed: { unit: "units", hint: `${wantRho ? "new ρ = (ρ − v j)/√(1 − v²)" : "new j = (j − v ρ)/√(1 − v²)"}. Toward minus x means that v is negative.` },
          solution: ["Charge density is the time part and current density the space part of one package.", `The root: √(1 − ${v}²) = ${mid(q)}. The runner's speed along x is ${num(w)}.`, `Mix: ${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}.`, `Divide by the root: ${num(me - w * partner)} / ${mid(q)} = ${num(out)}.`],
          sense: `Check: ${inside(rho)}² − ${inside(j)}² = ${num(rho * rho - j * j)}, and the runner's ${mid(nr)} and ${mid(nj)} give the same, up to rounding.`,
          proof: () => mixed(rho, j, w)[wantRho ? 0 : 1],
        };
      }
      if (kind === 2) {
        const more = r.pick([3, 4, 5, 6, 8, 10]), less = r.pick([1, 1.5, 2, 2.5, 3, 4]), noCurrent = r.chance(0.5);
        if (less >= more * 0.95) return null;
        const [rho, j] = noCurrent ? [more, less] : [less, more], best = less / more, left = sqrt(more * more - less * less);
        return {
          question: `Along a beam pipe several kinds of charge move at different speeds. For you the charge density is ${num(rho)} and the current density ${num(j)}, in matching units. How fast must someone move along the pipe to find no ${noCurrent ? "current" : "charge"} at all, as a share of light speed?`,
          right: { value: best, why: noCurrent ? `new j is zero when j = v ρ: v = ${num(j)} / ${num(rho)} = ${mid(best)}.` : `new ρ is zero when ρ = v j: v = ${num(rho)} / ${num(j)} = ${mid(best)}.` },
          wrong: [
            { value: 1 / best, why: "Nobody can move faster than light. The division is turned over.", mistake: "upside-down", work: [`${num(more)} / ${num(less)} = ${num(1 / best)}`] },
            { value: best / sqrt(1 - best * best), why: "The root does not matter here. For the result to be zero, only the part above the line must be zero.", mistake: "upside-down", work: [`${mid(best)} / ${num(sqrt(1 - best * best))} = ${num(best / sqrt(1 - best * best))}`] },
            { value: sqrt(1 - best * best), why: "That is the root that belongs to this speed. The question asks for the speed itself.", mistake: "stopped-early", work: [`√(1 − ${mid(best)}²) = ${num(sqrt(1 - best * best))}`] },
          ],
          typed: { unit: "of light speed", hint: noCurrent ? "new j = (j − v ρ)/√(1 − v²). When is it zero?" : "new ρ = (ρ − v j)/√(1 − v²). When is it zero?" },
          solution: [noCurrent ? "The rule for the space part: new j = (j − v ρ)/√(1 − v²)." : "The rule for the time part: new ρ = (ρ − v j)/√(1 − v²).", `It is zero when the part above the line is zero: ${noCurrent ? `${num(j)} = v × ${num(rho)}` : `${num(rho)} = v × ${num(j)}`}.`, `So v = ${num(less)} / ${num(more)} = ${mid(best)}.`],
          sense: `This person finds only ${noCurrent ? "charge" : "current"}, ${num(left)} units, for the product ${num(rho)}² − ${num(j)}² is the same for all. The other one, ${noCurrent ? "no charge" : "no current"}, can never be reached here.`,
          proof: () => solve((x) => mixed(rho, j, x)[noCurrent ? 1 : 0], 0, 0.999),
        };
      }
      const len = r.pick([2, 5, 10, 20, 50, 100]), n = r.pick([2, 3, 4, 5, 6, 8]), extra = (n * v * v) / q, all = extra * len * q;
      return {
        question: `A straight wire has ${n} units of plus charge on each meter, at rest, and as much minus charge that moves along it at ${v} of light speed. For you a piece of ${len} m is neutral. Someone rides along with the minus charge and looks at this piece, from the first atom of it to the last, at one moment of their own. How many units of charge are on it for them in all?`,
        right: { value: all, why: `On each meter the rider finds ${mid(n / q)} − ${mid(n * q)} = ${mid(extra)}, and the piece is ${len} × ${mid(q)} = ${mid(len * q)} m long for them.` },
        wrong: [
          { value: 0, why: "Each electron and each atom is counted by both. But the rider looks at both ends at one moment of their own, and at that moment there are not the same electrons between the ends.", mistake: "my-view-for-all" },
          { value: extra * len, why: `You took the rider's charge for each meter, but your own ${len} meters.`, mistake: "mixed-views", work: [`${mid(extra)} × ${len} = ${num(extra * len)}`] },
          { value: extra, why: "That is the charge on one meter. The question asks for the whole piece.", mistake: "stopped-early", work: [`${mid(n / q)} − ${mid(n * q)} = ${mid(extra)}`] },
          { value: -all, why: "The size is right. For the rider the plus is packed more closely and the minus more loosely, so plus is left over.", mistake: "lost-direction" },
        ],
        typed: { unit: "units", hint: "What does the rider find on each meter? And how long is the piece for the rider?" },
        solution: [
          `For the rider the atoms move, so there are ${n} / ${mid(q)} = ${mid(n / q)} on each meter.`,
          `The minus charge is at rest for the rider and more loosely spread: ${n} × ${mid(q)} = ${mid(n * q)}.`,
          `That leaves ${mid(n / q)} − ${mid(n * q)} = ${mid(extra)} units of plus on each meter.`,
          `The piece is shorter for the rider, ${len} × ${mid(q)} = ${mid(len * q)} m. So ${mid(extra)} × ${mid(len * q)} = ${num(all)} units in all.`,
        ],
        sense: "In a closed circuit nothing is won: on the way back the current runs the other way, and there the rider finds just as much minus left over.",
        // Count: the rider's moment is no single moment for you. From one end to the other your clocks differ by v × length, and in that time electrons move out of the piece.
        proof: () => { const late = v * len, moved = v * late; return n * moved; },
      };
    },
  },
  {
    id: "slopes", name: "A slope in space is a change in time",
    spot: "Something differs from place to place, and somebody moves through it. Or a field, a density and a current change along x and in time, and you must put the slopes together.",
    teach: [
      "Hold a depth meter over the side of a boat. The bottom of the lake falls away gently, by 2 m on every 100 m. Nothing in the lake changes. Yet in a boat that goes 5 m each second the reading climbs by 0.1 m each second. You turned a slope into a change by moving through it. How much? Your speed times the slope.",
      "If the lake is also being filled up at the same time, both changes come in: how fast it changes at this place, plus your speed times the slope.",
      "Near the speed of light the root comes in too, for your clock and your ruler are not those of the lake. new change in time = (change in time + v × slope)/√(1 − v²). This is the rule of mixing, but with a plus. The rule has a minus. So the thing that mixes properly is minus the slope, and the four-gradient is (∂/∂t, −∂/∂x, −∂/∂y, −∂/∂z).",
      "Multiply it by the pair of charge and current. Two minus signs meet and give a plus: ∂ρ/∂t + ∇ · j. What gathers at a place, plus what flows out of it. It is zero, because charge does not get lost, and everybody agrees on that zero.",
    ],
    plan: [
      "Write down two numbers: how fast it changes at one fixed place, and the slope along the way.",
      "For someone who moves: change at the place, plus speed times slope. The sign of the speed counts.",
      "Near light speed divide by √(1 − v²).",
      "In a product with the four-gradient, two minus signs make a plus.",
      "Test the sign: toward the warm end it must get warmer.",
    ],
    say: {
      ask: "At no place on the road does the air get warmer or colder. So why does my thermometer rise while I drive?",
      points: ["For each fixed place there is no change in time", "You are not at a fixed place", "The temperature has a slope along the road", "Your speed times the slope is the change you find each second"],
      model: "Each house along the road keeps its own temperature. But you do not stay at one house. Every minute you are at another one, and each is a little warmer than the last. So for you the temperature changes in time. How fast depends on how steep the slope is and on how fast you drive. What is only a slope for the houses is also a change in time for you.",
    },
    step: "Slopes in space-time",
    before: { lesson: "fields", what: "slopes of a field, and what the divergence says" },
    make: (r, level): Made | null => {
      const unitOf = (x: number, unit: string) => (num(abs(x)) === "1" ? unit.replace("grams", "gram") : unit);
      const show = (x: number, unit: string) => ({ text: `${x > 0 ? "It rises by" : x < 0 ? "It falls by" : "It does not change,"} ${x === 0 ? `0 ${unit}` : `${num(abs(x))} ${unitOf(x, unit)}`}`, value: x });
      if (level === 1) {
        const [who, what, slopes, su, speeds, vu, per, out] = r.pick([
          ["drives along a road", "The air gets warmer toward the south", [0.5, 1, 1.5, 2, 2.5], "°C on every 100 km", [60, 80, 90, 100, 120], "km/h", 100, "°C each hour"],
          ["rides a bicycle through a valley", "The air gets warmer toward the south", [1, 1.5, 2, 3, 4], "°C on every 10 km", [15, 18, 20, 25], "km/h", 10, "°C each hour"],
          ["rows across a lake", "The lake gets deeper toward the south", [1, 2, 3, 4, 5], "m on every 100 m", [1, 1.5, 2, 2.5], "m/s", 100, "m each second"],
          ["flies a small airplane", "The ground gets higher toward the south", [2, 4, 5, 8, 10], "m on every 100 m", [40, 50, 60, 70], "m/s", 100, "m each second"],
          ["walks along a river", "The water gets saltier toward the south", [0.2, 0.4, 0.5, 0.8, 1], "grams per liter on every km", [3, 4, 5, 6], "km/h", 1, "grams per liter each hour"],
        ] as const);
        const s = r.pick<number>(slopes), v = r.pick<number>(speeds), south = r.chance(0.55), rate = ((south ? 1 : -1) * v * s) / per, name = r.pick(PEOPLE), thing = what.startsWith("The air") ? "temperature" : what.startsWith("The lake") ? "depth" : what.startsWith("The ground") ? "height of the ground" : "salt content";
        return {
          question: `${what}, by ${s} ${unitOf(s, su)}. At no place does it change in time. ${name} ${who} toward the ${south ? "south" : "north"} at ${v} ${vu} and watches the ${thing} just there. What does ${name} find?`,
          right: { ...show(rate, out), why: `${v} ${vu} times ${s} ${unitOf(s, su).replace("on every", "for each")} make ${num(abs(rate))} ${unitOf(rate, out)}, and toward the ${south ? "south" : "north"} it goes ${south ? "up" : "down"}.` },
          wrong: [
            { ...show(0, out), why: `At each fixed place nothing changes. But ${name} is at another place at every moment.`, mistake: "my-view-for-all" },
            { ...show(-rate, out), why: `The size is right. But the way goes toward the ${south ? "south, where there is more of it" : "north, where there is less of it"}.`, mistake: "lost-direction", work: [`${v} × ${s}${per === 1 ? "" : ` / ${per}`} = ${num(abs(rate))}`] },
            { ...show((south ? 1 : -1) * v * s, out), why: `The slope is given for ${per === 1 ? "each km" : `${per} ${vu === "km/h" ? "km" : "m"}, not for one`}.`, mistake: "stopped-early", work: [`${v} × ${s} = ${num(v * s)}`] },
          ],
          solution: [`How far does ${name} get? ${v} ${vu === "km/h" ? "km in an hour" : "m in a second"}.`, `On ${per === 1 ? "each km" : `every ${per} ${vu === "km/h" ? "km" : "m"}`} it changes by ${s}, so on this way by ${v} × ${s}${per === 1 ? "" : ` / ${per}`} = ${num(abs(rate))}.`, `The way goes toward the ${south ? "larger" : "smaller"} values, so it ${south ? "rises" : "falls"}.`],
          sense: `Someone who stands still finds no change at all. Both are right.`,
          // Look at the place of each moment, one after the other.
          proof: () => { const at = (x: number) => 50 + (s / per) * x; let x = 0; const first = at(x); for (let i = 0; i < 1000; i++) x += ((south ? 1 : -1) * v) / 1000; return at(x) - first; },
        };
      }
      if (level === 2) {
        if (r.chance(0.6)) {
          const [place, what, fast, fu, slopes, su, speeds, vu, per, out] = r.pick([
            ["At every place on the plain the air", "temperature", [-3, -2, -1, 1, 2, 3], "°C each hour", [1, 2, 3, 4], "°C on every 100 km", [50, 60, 80, 100, 120], "km/h", 100, "°C each hour"],
            ["At every place along the coast the water", "depth", [-2, -1, -0.5, 0.5, 1, 2], "m each hour", [1, 2, 3], "m on every km", [1, 2, 3, 4], "km/h", 1, "m each hour"],
            ["At every place in the tunnel the air", "smoke", [-6, -4, -2, 2, 4, 6], "mg per cubic meter each minute", [1, 2, 3], "mg per cubic meter on every 100 m", [50, 80, 100, 150], "m/min", 100, "mg per cubic meter each minute"],
          ] as const);
          const f = r.pick<number>(fast), s = r.pick<number>(slopes), v = r.pick<number>(speeds), up = r.chance(0.5), move = ((up ? 1 : -1) * v * s) / per, all = f + move, name = r.pick(PEOPLE);
          if (abs(all) < 0.05 || abs(all - f) < 0.05) return null;
          const verb = { temperature: f > 0 ? "gets warmer" : "gets colder", depth: f > 0 ? "rises" : "falls", smoke: f > 0 ? "gets smokier" : "gets clearer" }[what];
          return {
            question: `${place} ${verb}, by ${num(abs(f))} ${fu}. And at any moment the ${what} is ${{ temperature: "higher", depth: "greater", smoke: "thicker" }[what]} toward the east, by ${s} ${su}. ${name} moves toward the ${up ? "east" : "west"} at ${v} ${vu}. How does the ${what} change for ${name}?`,
            right: { ...show(all, out), why: `At each place ${f > 0 ? "+" : "−"}${num(abs(f))}, and through the motion ${move > 0 ? "+" : "−"}${num(abs(move))}. Together ${num(all)}.` },
            wrong: [
              { ...show(f, out), why: `That is what someone finds who stands still. ${name} also moves through the slope.`, mistake: "my-view-for-all" },
              { ...show(f - move, out), why: `${name} moves toward the ${up ? "larger" : "smaller"} values. You let the motion work the other way.`, mistake: "lost-direction", work: [`${num(f)} ${plus(-move)} = ${num(f - move)}`] },
              { ...show(move, out), why: "That is only what the motion does. The place itself changes too.", mistake: "part-of-package", work: [`${v} × ${s}${per === 1 ? "" : ` / ${per}`} = ${num(abs(move))}`] },
            ],
            solution: [`At a fixed place it changes by ${num(f)} ${fu}.`, `Through the motion comes speed times slope: ${v} × ${s}${per === 1 ? "" : ` / ${per}`} = ${num(abs(move))}, and toward the ${up ? "east that is plus" : "west that is minus"}.`, `Together: ${num(f)} ${plus(move)} = ${num(all)}.`],
            sense: f * move < 0 ? "The two work against each other. At just the right speed they would cancel, and nothing would change on the way." : "Both work the same way, so it goes faster than at any fixed place.",
            proof: () => { const at = (time: number, x: number) => 20 + f * time + (s / per) * x; return slope((time) => at(time, (up ? 1 : -1) * v * time), 1); },
          };
        }
        const V = r.pick([0.001, 0.002, 0.004, 0.005, 0.01]), I1 = r.pick([0.2, 0.3, 0.5, 0.6, 0.8, 1, 1.5]), I2 = r.pick([0.1, 0.2, 0.4, 0.5, 0.7, 0.9, 1.2]), rate = round((I1 - I2) / V, 8);
        if (abs(I1 - I2) < 0.05) return null;
        const say = (x: number) => ({ text: `It ${x > 0 ? "grows" : "falls"} by ${many(round(abs(x), 6), "nanocoulomb")} per cubic meter each second`, value: x });
        return {
          question: `Into a small box of ${V} cubic meters runs a current of ${I1} nA, and out of it one of ${I2} nA. (1 nA brings 1 nanocoulomb each second.) What happens to the charge density in the box?`,
          right: { ...say(rate), why: `Each second the box ${rate > 0 ? "gains" : "loses"} ${many(round(abs(I1 - I2)), "nanocoulomb")}, and it has ${V} cubic meters.` },
          wrong: [
            { ...say(-rate), why: `You turned it around. More runs ${rate > 0 ? "in than out, so charge gathers" : "out than in, so charge is lost from the box"}.`, mistake: "lost-direction", work: [`(${I2} − ${I1}) / ${V} = ${num(-rate)}`] },
            { ...say(rate * V), why: "That is the charge in nanocoulombs each second. For the density divide by the size of the box.", mistake: "stopped-early", work: [`${I1} − ${I2} = ${num(I1 - I2)}`] },
            { ...say((I1 + I2) / V), why: "You added the two. What runs out does not stay in the box, so it counts as minus.", mistake: "lost-direction", work: [`(${I1} + ${I2}) / ${V} = ${num((I1 + I2) / V)}`] },
          ],
          solution: ["Charge cannot be made or lost. What comes in and does not go out stays in the box.", `Each second that is ${I1} − ${I2} = ${many(round(I1 - I2), "nanocoulomb")}.`, `For each cubic meter: ${num(I1 - I2)} / ${V} = ${num(rate)}.`],
          sense: "This is ∂ρ/∂t + ∇ · j = 0 in numbers. The net flow out, for each cubic meter, is the second term.",
          proof: () => { let q = 0; for (let i = 0; i < 1000; i++) q += I1 / 1000 - I2 / 1000; return q / V; },
        };
      }
      const v = r.pick([0.6, 0.8, 0.28, 0.5, 0.6, 0.8]), q = rootAt(v), kind = r.int(1, 3);
      if (kind === 1) {
        const f = r.pick([0, 0, 2, 3, 4, -2, -3, 5]), s = r.not(-8, 9, [0, 1, -1]), wantTime = f === 0 ? r.chance(0.6) : true, nt = (f + v * s) / q, ns = (s + v * f) / q, out = wantTime ? nt : ns, me = wantTime ? f : s, other = wantTime ? s : f;
        if (abs(out) < 0.3 || unchanged(out, me)) return null;
        return {
          question: `A field has the slope ${num(s)} along x, and ${f === 0 ? "at no place does it change in time" : `at every place it changes by ${num(f)} each second`}, in matching units. Someone runs toward plus x at ${v} of light speed. ${wantTime ? "How fast does it change in time for the runner?" : "What slope along x does the runner find?"}`,
          right: { value: out, why: wantTime ? `(${num(f)} + ${v} × ${inside(s)}) / ${mid(q)} = ${num(out)}.` : `The pattern flies past the runner and is shorter, so it is steeper: ${num(s)} / ${mid(q)} = ${num(out)}.` },
          wrong: [
            { value: (me - v * other) / q, why: "You put the slope in with its own sign. The rule has a minus, and the package holds minus the slope. Together that makes a plus.", mistake: "lost-direction", work: [`(${num(me)} − ${v} × ${inside(other)}) / ${mid(q)} = ${num((me - v * other) / q)}`] },
            { value: me + v * other, why: "You mixed correctly but did not divide by the root.", mistake: "forgot-root", work: [`${num(me)} + ${v} × ${inside(other)} = ${num(me + v * other)}`] },
            !wantTime ? { value: s * q, why: "You multiplied by the root. The pattern is shorter for the runner, so it is steeper.", mistake: "upside-down", work: [`${num(s)} × ${mid(q)} = ${num(s * q)}`] }
              : f === 0 ? { value: s / q, why: "That is the slope the runner finds. How fast the view changes is this times the speed.", mistake: "stopped-early", work: [`${num(s)} / ${mid(q)} = ${num(s / q)}`] }
              : { value: (v * s) / q, why: "That is only what the motion adds. The field also changes at every place by itself.", mistake: "part-of-package", work: [`${v} × ${inside(s)} / ${mid(q)} = ${num((v * s) / q)}`] },
            { value: me, why: "That is what someone finds who stands still.", mistake: "my-view-for-all" },
          ].filter((w) => w.value !== 0 || me === 0),
          typed: { unit: "each " + (wantTime ? "second" : "light-second"), hint: "Speed times slope is what the motion adds. Then divide by the root, because the runner's clock and ruler are different." },
          solution: [`The root: √(1 − ${v}²) = ${mid(q)}.`, "The four-gradient holds minus the slope: (∂/∂t, −∂/∂x). So the two minus signs give a plus.", wantTime ? `new change in time = (${num(f)} + ${v} × ${inside(s)}) / ${mid(q)} = ${num(f + v * s)} / ${mid(q)} = ${num(out)}.` : `new slope = (${num(s)} + ${v} × ${num(f)}) / ${mid(q)} = ${num(out)}.`],
          sense: wantTime ? `Slowly moving, one would find just ${num(f)} + ${v} × ${inside(s)} = ${num(f + v * s)}. The root is what relativity adds.` : `And in time the runner finds a change of ${num(nt)}, where you find none.`,
          // Walk along with the runner's own clock and ruler, and look at the field itself.
          proof: () => { const field = (t: number, x: number) => f * t + s * x, seen = (t1: number, x1: number) => { const [t, x] = mixed(t1, x1, -v); return field(t, x); }; return wantTime ? seen(1, 0) - seen(0, 0) : seen(0, 1) - seen(0, 0); },
        };
      }
      if (kind === 2) {
        const s = r.pick([2, 3, 4, 5, 6, 8, 10, 12]), chase = r.chance(0.5), k = sqrt((1 - v) / (1 + v)), out = chase ? s * k : s / k;
        return {
          question: `A wave runs toward plus x at the speed of light, without changing its shape. At one place it has the slope ${s} along x, and there it changes by −${s} each second, in matching units. Someone moves ${chase ? "after it" : "toward it"} at ${v} of light speed. How steep is the wave for this person at that place?`,
          right: { value: out, why: `new slope = (${s} ${chase ? "+ " : "− "}${v} × (−${s})) / ${mid(q)} = ${num(out)}.` },
          wrong: [
            { value: chase ? s / k : s * k, why: `That is for someone who moves ${chase ? "toward the wave" : "after the wave"}.`, mistake: "lost-direction", work: [`${s} × ${num(chase ? 1 + v : 1 - v)} / ${mid(q)} = ${num(chase ? s / k : s * k)}`] },
            { value: s / q, why: "That would be right for a pattern that stands still for you. This one also changes in time, and that part mixes in.", mistake: "part-of-package", work: [`${s} / ${mid(q)} = ${num(s / q)}`] },
            { value: chase ? s * (1 - v) : s * (1 + v), why: "You mixed correctly but did not divide by the root.", mistake: "forgot-root", work: [`${s} × ${num(chase ? 1 - v : 1 + v)} = ${num(chase ? s * (1 - v) : s * (1 + v))}`] },
            { value: s, why: "The speed of the wave is the same for everyone, but its slope is not.", mistake: "my-view-for-all" },
          ],
          typed: { unit: "each light-second", hint: "new slope = (slope + v × change in time)/√(1 − v²), with v along plus x." },
          solution: [
            `The slope is ${s} and the change in time −${s}. The person's speed along x is ${chase ? v : `−${v}`}.`,
            `new slope = (slope + v × change in time)/√(1 − v²).`,
            `${s} ${chase ? "+" : "−"} ${v} × (−${s}) = ${num(chase ? s * (1 - v) : s * (1 + v))}, and divided by ${mid(q)} that is ${num(out)}.`,
            `In time this person finds −${num(out)}, the same number again. So it is a wave at the speed of light for this person too.`,
          ],
          sense: chase ? "Someone who runs after light finds the waves stretched, so they are less steep." : "Someone who meets the light finds the waves pressed together, so they are steeper.",
          proof: () => { const wave = (t: number, x: number) => s * (x - t), w = chase ? v : -v, seen = (x1: number) => { const [t, x] = mixed(0, x1, -w); return wave(t, x); }; return seen(1) - seen(0); },
        };
      }
      const dt = r.int(3, 12), dx = r.not(-6, 8, [0]), f = r.pick([-2, -1, 1, 2, 3]), s = r.not(-4, 5, [0]), all = f * dt + s * dx, [T, X] = [(dt - v * dx) / q, (dx - v * dt) / q], S = (s + v * f) / q, F = (f + v * s) / q;
      if (abs(F) < 0.2 || T < 0.5 || abs(T - 1) < 0.01 || abs(S) < 0.1 || abs(X) < 0.1 || abs(S * X) < 0.3 || abs(all - S * X) < 0.12 * abs(S * X)) return null;
      return {
        question: `Between two events a field changes by ${num(all)}, and everyone agrees on that. Someone who moves past finds the second event ${num(T, 4)} seconds later and ${num(abs(X), 4)} light-seconds ${X > 0 ? "farther along x" : "back along x"}. The slope along x is ${num(S, 4)} for this person. How fast does the field change in time for them?`,
        right: { value: F, why: `Slope times way is ${mid(S * X)}. The rest, ${mid(all - S * X)}, came in ${mid(T)} seconds, and that is ${num(F)} each second.` },
        wrong: [
          { value: all / T, why: "You let all of the change come from the waiting. A part of it comes from the way along x.", mistake: "part-of-package", work: [`${num(all)} / ${mid(T)} = ${num(all / T)}`] },
          { value: (all + S * X) / T, why: "You took the part along x with the wrong sign. The two parts of the change add up, one from waiting and one from walking.", mistake: "lost-direction", work: [`(${num(all)} ${plus(S * X, 4)}) / ${mid(T)} = ${num((all + S * X) / T)}`] },
          { value: all - S * X, why: "That is the change from the waiting alone. Divide it by the time.", mistake: "stopped-early", work: [`${num(all)} ${plus(-S * X, 4)} = ${mid(all - S * X)}`] },
        ].filter((w) => abs(w.value) > 0.02),
        typed: { unit: "each second", hint: "change = (change each second) × time + (slope) × way. Everything but the first is known." },
        solution: ["Go from the first event to the second by waiting and by walking. The two changes add up.", `Walking: ${mid(S)} × ${inside(X)} = ${mid(S * X)}.`, `So waiting must bring ${num(all)} ${plus(-S * X, 4)} = ${mid(all - S * X)}.`, `It takes ${mid(T)} seconds: ${mid(all - S * X)} / ${inside(T)} = ${num(F)} each second.`],
        sense: "This sum has a plus, and the product of two packages has a minus. That is why the space part of the four-gradient must be minus the slope.",
        proof: () => { const seen = (t1: number) => { const [t, x] = mixed(t1, 0, -v); return f * t + s * x; }; return seen(1) - seen(0); },
      };
    },
  },
  {
    id: "four-potential", name: "Voltage and vector potential as one pair",
    spot: "At some place one person finds a voltage φ and a vector potential A, and you are asked what somebody finds who moves past, or what pull that makes.",
    teach: [
      "Lay a charged ball on the table. Around it there is a voltage, 100 units at your finger, and no vector potential, for nothing moves. Now somebody flies past at 0.6 of light speed. For this person the ball itself flies past, and a flying charge is a current. So there must be an A, and it points the way the ball goes. The rule gives its size: 0.6 × 100 / 0.8 = 75. The voltage has grown to 100 / 0.8 = 125.",
      "Two new numbers, and yet nothing has happened to the ball. Check: 125² − 75² = 10,000, and 100² is the same.",
      "It goes the other way too. A wire with a current and no charge has an A and no φ. For someone who runs along it, a piece of A slips into the voltage: new φ = (0 − v A)/√(1 − v²). A voltage that differs from place to place is an electric field. So the runner finds a pull where you find none, and what you call the magnetic force is that pull, seen by you.",
      "Mind the direction. Only the part of A along the motion takes part. Whoever runs straight away from the wire finds no voltage.",
    ],
    see: {
      demo: { plot: "fieldmix" },
      guess: "Set E to 1 and B to 0: only charges at rest. Which fields does someone find who moves past at 0.6? And will the electric field get weaker, since a magnetic one appears?",
      saw: "At 0.6 the runner finds B of the size 0.75. And E has grown to 1.25, it has not shrunk. The square of the one minus the square of the other stays 1 at every speed. The fields do here what the potentials do too.",
    },
    plan: [
      "Write down φ and the part of A along the motion. Leave the parts across alone.",
      "Mix: new φ = (φ − v A)/√(1 − v²), new A = (A − v φ)/√(1 − v²).",
      "Check with φ² − A², which everyone finds the same.",
      "For a pull look at how the new φ changes from place to place.",
      "Test the direction: the charges move past the runner, backward.",
    ],
    say: {
      ask: "Your friend flies past a charged ball and says that there is a vector potential around it. You sit beside the ball and find none. Has one of you made a mistake?",
      points: ["For you the ball is at rest, so there is only a voltage", "For your friend the ball moves, and moving charge is a current", "A current makes a vector potential", "φ and A are parts of one package, and φ² − A² is the same for both"],
      model: "No, we are both right. For me the ball is at rest, so I find only a voltage. For my friend the ball flies past, and a moving charge is a current, which makes a vector potential. The voltage and the vector potential are two parts of one package, like time and distance. My friend finds a larger voltage than I do, and the squares, one minus the other, come out the same.",
    },
    step: "Test the package on a wire",
    before: { lesson: "vector-potential", what: "what A is, and how B and E come from A and φ" },
    make: (r, level): Made | null => {
      const v = r.pick(SPEEDS), q = rootAt(v), root = `The root: √(1 − ${v}²) = ${mid(q)}.`;
      if (level === 1) {
        const phi = r.pick([20, 40, 60, 80, 100, 120, 150, 200, 240, 300]), wantA = r.chance(0.6), out = wantA ? (v * phi) / q : phi / q, near = r.pick(["Near a charged ball at rest", "Beside a charged comb on a table", "At one place near some charges at rest", "Close to a charged balloon that lies still"]);
        return {
          question: `${near} the voltage is ${phi} units, and there is no vector potential. Someone flies past at ${v} of light speed. ${wantA ? "How large is the vector potential that this person finds there, leaving out the sign?" : "What voltage does this person find there?"}`,
          right: { value: out, why: `${wantA ? `new A has the size ${v} × ${phi}` : `new φ = (${phi} − ${v} × 0)`} / ${mid(q)} = ${num(out)}.` },
          wrong: [
            wantA ? { value: v * phi, why: "You mixed correctly but did not divide by the root.", mistake: "forgot-root", work: [`${v} × ${phi} = ${num(v * phi)}`] } : { value: phi, why: "That is the voltage for someone at rest. It is a time part, and it changes when one moves past.", mistake: "my-view-for-all" },
            wantA ? { value: phi / q, why: "That is the new voltage. The vector potential has the speed on top as well.", mistake: "stopped-early", work: [`${phi} / ${mid(q)} = ${num(phi / q)}`] } : { value: (v * phi) / q, why: "That is the size of the new vector potential. The voltage is asked for.", mistake: "stopped-early", work: [`${v} × ${phi} / ${mid(q)} = ${num((v * phi) / q)}`] },
            { value: out * q * q, why: "You multiplied by the root. The parts of a package grow when what was at rest moves.", mistake: "upside-down", work: [`${wantA ? `${v} × ` : ""}${phi} × ${mid(q)} = ${num(out * q * q)}`] },
            { value: (out * q) / sqrt(1 - v), why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
          ],
          typed: { unit: "units", hint: wantA ? "Use the rule for x, with φ in the place of t and A in the place of x." : "Use the rule for t, with φ in the place of t and A in the place of x." },
          solution: [root, "φ is the time part and A the space part of one package.", wantA ? `new A = (0 − ${v} × ${phi}) / ${mid(q)} = −${num(out)}. Its size is ${num(out)}, and the minus says that it points backward.` : `new φ = (${phi} − ${v} × 0) / ${mid(q)} = ${num(out)}.`],
          sense: `Check: ${mid(phi / q)}² − ${mid((v * phi) / q)}² gives ${num(phi * phi)}, and that is ${phi}², up to rounding.`,
          proof: () => abs(mixed(phi, 0, v)[wantA ? 1 : 0]),
        };
      }
      if (level === 2) {
        const phi = r.pick([10, 20, 30, 40, 50, 60, 80, 100]), A = r.not(-9, 9, [0, 1, -1]) * 10, across = r.chance(0.3), dir = r.sign(), w = dir * v, wantPhi = across || r.chance(0.6), mix = across ? 0 : A;
        const nPhi = (phi - w * mix) / q, nA = (A - w * phi) / q, out = wantPhi ? nPhi : nA, [me, partner] = wantPhi ? [phi, A] : [A, phi];
        if (abs(out) < 4 || unchanged(out, me)) return null;
        return {
          question: `At one place you find the voltage ${phi} and a vector potential of ${num(abs(A))} units that points along ${A > 0 ? "plus" : "minus"} ${across ? "y" : "x"}. Someone flies past there at ${v} of light speed along ${dir > 0 ? "plus" : "minus"} x. What ${wantPhi ? "voltage" : "part of A along x"} does this person find, in the same units?`,
          right: { value: out, why: across ? `A stands across the motion, so only φ counts: ${phi} / ${mid(q)} = ${num(out)}.` : `${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}, divided by the root ${mid(q)}.` },
          wrong: [
            ...(across ? [
              { value: (phi - w * A) / q, why: "You mixed in an A that stands across the motion. Its part along the motion is zero.", mistake: "all-directions-mix", work: [`(${phi} − ${inside(w)} × ${inside(A)}) / ${mid(q)} = ${num((phi - w * A) / q)}`] },
              { value: phi, why: "A does not take part here, but the root is still there. For this person the charges move past.", mistake: "my-view-for-all" },
              { value: phi * q, why: "You multiplied by the root. The voltage grows for someone who moves past.", mistake: "upside-down", work: [`${phi} × ${mid(q)} = ${num(phi * q)}`] },
            ] : [
              { value: (me + w * partner) / q, why: "A sign got lost. Compare the direction of A with the direction of the flight.", mistake: "lost-direction", work: [`(${num(me)} + ${inside(w)} × ${inside(partner)}) / ${mid(q)} = ${num((me + w * partner) / q)}`] },
              { value: me - w * partner, why: "You mixed correctly but did not divide by the root.", mistake: "forgot-root", work: [`${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}`] },
              { value: me, why: "That is what you find. The two parts mix for someone who moves past.", mistake: "my-view-for-all" },
              { value: wantPhi ? nA : nPhi, why: wantPhi ? "That is the new vector potential. The voltage is asked for." : "That is the new voltage. The vector potential is asked for.", mistake: "stopped-early" },
            ]),
          ].filter((m) => abs(m.value) > 0.5),
          typed: { unit: "units", hint: across ? "Which part of A lies along the motion?" : `${wantPhi ? "new φ = (φ − v A)/√(1 − v²)" : "new A = (A − v φ)/√(1 − v²)"}. Along minus x, v and A count as negative.` },
          solution: across ? [root, `The flight goes along x, and A points along y. Its part along x is zero, so nothing mixes in.`, `new φ = (${phi} − ${inside(w)} × 0) / ${mid(q)} = ${num(out)}.`] : [root, `Only the part of A along the motion mixes with φ. Here all of it does: A = ${num(A)}, and v = ${num(w)}.`, `${wantPhi ? "new φ" : "new A"}: ${num(me)} − ${inside(w)} × ${inside(partner)} = ${num(me - w * partner)}, and divided by ${mid(q)} that is ${num(out)}.`],
          sense: across ? "The part of A along y stays as it is, like a distance across the motion." : `Check: ${phi}² − ${inside(A)}² = ${num(phi * phi - A * A)}, and the new pair, ${mid(nPhi)} and ${mid(nA)}, gives the same, up to rounding.`,
          proof: () => mixed(phi, mix, w)[wantPhi ? 0 : 1],
        };
      }
      const kind = r.int(1, 3);
      if (kind === 1) {
        const I = r.pick([2, 5, 10, 15, 20, 50, 100]), cm = r.pick([1, 2, 3, 4, 5, 8, 10]), B = (2e-7 * I) / (cm / 100), E = (v * 3e8 * B) / q, ask = r.chance(0.35);
        if (ask) {
          const t = r.pick([1, 2, 4, 5, 10]), F = r.pick([2, 3, 4, 5, 8, 10]);
          return {
            question: `An electron flies along a neutral wire with a current, at ${v} of light speed. For you a sideways pull of ${F} units acts on it for ${t} billionths of a second. Someone flies along with the electron. How large a pull does this person find, in the same units?`,
            right: { value: F / q, why: `Their clock shows only ${mid(t * q)} billionths of a second, and the sideways momentum must come out the same: ${F} × ${t} / ${mid(t * q)} = ${num(F / q)}.` },
            wrong: [
              { value: F, why: "Then the electron would gain less sideways momentum for this person than for you. But across the motion momentum does not mix, so you must agree.", mistake: "my-view-for-all" },
              { value: F * q, why: "You made the pull weaker. In the shorter time it must be stronger to do the same.", mistake: "upside-down", work: [`${F} × ${mid(q)} = ${num(F * q)}`] },
              { value: F * t, why: "That is the sideways momentum. Now divide it by the time that passes for this person.", mistake: "stopped-early", work: [`${F} × ${t} = ${num(F * t)}`] },
            ],
            typed: { unit: "units", hint: "Force times time is the sideways momentum gained. Which of the two do both of you agree on?" },
            solution: [root, `The clock that flies along runs slow: it shows ${t} × ${mid(q)} = ${mid(t * q)} billionths of a second.`, `The sideways momentum is force times time, ${F} × ${t} = ${num(F * t)}, and it is the same for both, because it lies across the motion.`, `So the pull is ${num(F * t)} / ${mid(t * q)} = ${num(F / q)} units.`],
            sense: "You call the pull magnetic, and the companion calls it electric, for a charge at rest feels no magnetic force. It is one and the same push.",
            proof: () => solve((x) => { let mine = 0, theirs = 0; const own = solve((s) => mixed(s, 0, -v)[0] - t, 0, t); for (let i = 0; i < 1000; i++) { mine += (F * t) / 1000; theirs += (x * own) / 1000; } return theirs - mine; }, 0, F * 100),
          };
        }
        return {
          question: `A long straight wire carries ${I} A and is neutral. Someone flies along it at ${v} of light speed, ${cm} cm away. How strong is the electric field for this person, in thousand volts per meter? Take B = 2 × 10⁻⁷ × I/r and c = 3 × 10⁸ m/s.`,
          right: { value: E / 1000, why: `Their voltage comes from A alone, and its slope gives E = v B/√(1 − v²) = ${num(v * 3e8)} × ${mid(B)} / ${mid(q)} = ${num(E)} V/m.` },
          wrong: [
            { value: (E * q) / 1000, why: "You used v B without the root. The new voltage is −v A divided by the root, so its slope has the root too.", mistake: "forgot-root", work: [`${num(v * 3e8)} × ${mid(B)} = ${num(E * q)} V/m`] },
            { value: (E * q * q) / 1000, why: "You multiplied by the root. For someone who flies past, the wire is charged more strongly than v B alone would say.", mistake: "upside-down", work: [`${num(E * q)} × ${mid(q)} = ${num(E * q * q)} V/m`] },
            { value: (3e8 * B) / 1000, why: "You left out how fast this person flies. Without motion no piece of A gets into the voltage.", mistake: "stopped-early", work: [`3 × 10⁸ × ${mid(B)} = ${num(3e8 * B)} V/m`] },
            { value: (E * q) / sqrt(1 - v) / 1000, why: "You forgot to square the speed under the root.", mistake: "root-without-square", work: [`√(1 − ${v}) = ${mid(sqrt(1 - v))}`] },
          ],
          typed: { unit: "thousand V/m", hint: "new φ = −v A/√(1 − v²). The slope of A across the wire has the size of B." },
          solution: [
            `For you φ = 0, and B = 2 × 10⁻⁷ × ${I} / ${num(cm / 100)} = ${mid(B)} teslas.`,
            "For the one who flies along, new φ = −v A/√(1 − v²). The distance from the wire stays the same, so nothing changes in time, and E is only the slope of this φ.",
            "Away from the wire A changes by B for each meter. So E = v B/√(1 − v²).",
            `v is ${v} × 3 × 10⁸ = ${num(v * 3e8)} m/s: ${num(v * 3e8)} × ${mid(B)} / ${mid(q)} = ${num(E)} V/m, or ${num(E / 1000)} thousand.`,
          ],
          sense: "Real electrons in wires creep, and we never fly at such speeds. But a weak pull of this kind, on very many charges, is what turns every motor.",
          // Count charge instead: the wire holds v I/c² of charge on each meter for this person, divided by the root. Then Gauss.
          proof: () => { const each = mixed(0, I / 3e8, v)[0]; return abs(each) / (2 * PI * (1 / (4 * PI * 1e-7 * 9e16)) * (cm / 100)) / 1000; },
        };
      }
      const big = r.pick([50, 60, 80, 100, 120, 150, 200]), small = r.pick([10, 15, 20, 30, 40, 45, 60, 75, 90]);
      if (small > 0.9 * big) return null;
      if (kind === 2) {
        const noA = r.chance(0.5), [phi, A] = noA ? [big, small] : [small, big], best = small / big, left = sqrt(big * big - small * small);
        return {
          question: `At one place you find the voltage ${phi} and a vector potential of ${A} units along x. Someone moves along x just so fast that ${noA ? "no vector potential" : "no voltage"} is left there. How large is the ${noA ? "voltage" : "vector potential"} for this person?`,
          right: { value: left, why: `The product is the same for both: ${big}² − ${small}² = ${num(left * left)}, and its root is ${num(left)}.` },
          wrong: [
            { value: big, why: "The other part does not just disappear and leave this one as it was. When one of the two changes, the other changes with it.", mistake: "my-view-for-all" },
            { value: Math.hypot(big, small), why: "You added the squares. Here it is the difference that everyone agrees on.", mistake: "plus-for-minus", work: [`√(${big}² + ${small}²) = ${num(Math.hypot(big, small))}`] },
            { value: big - small, why: "You took one from the other without squares.", mistake: "root-without-square", work: [`${big} − ${small} = ${big - small}`] },
            { value: best, why: "That is how fast this person must move. The question asks for what is left.", mistake: "stopped-early", work: [`${small} / ${big} = ${mid(best)}`] },
          ],
          typed: { unit: "units", hint: "φ² − A² is the same for both. And one of the two is zero for this person." },
          solution: ["φ and A along x are a pair, so φ² − A² is the same for everyone.", `For you it is ${phi}² − ${A}² = ${num(phi * phi - A * A)}.`, noA ? `For this person A is zero, so φ² is ${num(left * left)}.` : `For this person φ is zero, so −A² is ${num(phi * phi - A * A)}, and A² is ${num(left * left)}.`, `The root is ${num(left)}.`],
          sense: `It takes a speed of ${small}/${big} = ${mid(best)} of light speed. ${noA ? "To find no voltage instead is impossible here, for the product is above zero for everyone." : "To find no vector potential instead is impossible here, for the product is below zero for everyone."}`,
          proof: () => { const speed = solve((x) => mixed(phi, A, x)[noA ? 1 : 0], 0, 0.99); return abs(mixed(phi, A, speed)[noA ? 0 : 1]); },
        };
      }
      const A0 = r.pick([10, 20, 30, 40, 50, 60]), phi0 = r.pick([10, 20, 30, 40, 50, 60, 80]), w = r.pick([0.6, 0.8, 0.28, 0.5]), k = rootAt(w), p1 = (phi0 + w * A0) / k, a1 = (A0 + w * phi0) / k;
      if (abs(phi0 - A0) < 5) return null;
      return {
        question: `At one place you find the voltage ${phi0} and a vector potential of ${A0} units along x. Someone who flies past along x finds the voltage ${num(p1, 4)} there. How large is the vector potential along x for this person?`,
        right: { value: a1, why: `φ² − A² is the same for both: ${phi0}² − ${A0}² = ${num(phi0 * phi0 - A0 * A0)}. So A² = ${num(p1, 4)}² ${plus(A0 * A0 - phi0 * phi0)} = ${mid(a1 * a1)}.` },
        wrong: [
          { value: A0 + (p1 - phi0), why: "You let both grow by the same amount. It is the difference of the squares that stays, not the difference.", mistake: "root-without-square", work: [`${A0} + ${num(p1 - phi0)} = ${num(A0 + p1 - phi0)}`] },
          { value: (A0 * p1) / phi0, why: "You let both grow by the same factor. Then φ² − A² would grow too, and it must stay.", mistake: "upside-down", work: [`${A0} × ${num(p1 / phi0)} = ${num((A0 * p1) / phi0)}`] },
          { value: A0, why: "If the voltage is another one for this person, the vector potential must be another one too.", mistake: "my-view-for-all" },
          { value: a1 * a1, why: "That is the square of it. Take the root.", mistake: "stopped-early", work: [`${num(p1, 4)}² ${plus(A0 * A0 - phi0 * phi0)} = ${mid(a1 * a1)}`] },
        ],
        typed: { unit: "units", hint: "You need not know the speed. Which number do both of you find?" },
        solution: ["The speed is not given, and it is not needed. φ² − A² is the same for both.", `For you: ${phi0}² − ${A0}² = ${num(phi0 * phi0 - A0 * A0)}.`, `For the other person: ${num(p1, 4)}² − A² must be the same, so A² = ${mid(p1 * p1)} ${plus(A0 * A0 - phi0 * phi0)} = ${mid(a1 * a1)}.`, `A = ${num(a1)} units.`],
        sense: "With the speed one would find the same, by the long way around.",
        proof: () => { const speed = solve((x) => mixed(phi0, A0, -x)[0] - p1, 0, 0.95); return mixed(phi0, A0, -speed)[1]; },
      };
    },
  },
  {
    id: "both-views", name: "Electric or magnetic? It depends who looks", concept: true,
    spot: "Two people move past each other and look at the same charges, wires or magnets. Asked is which fields each of them finds, or who explains it correctly.",
    teach: [
      "Two people sit at a table with a cylinder standing on it, a can of beans, say. One looks from above and says: a circle. The other one looks from the side and says: a rectangle. Nobody argues about it. There is one can, and what you see depends on where you look from.",
      "With electric and magnetic fields it is your motion that decides, and not your seat. If you are at rest beside a charge, you find only an electric field. If you move past it, you find an electric field and a magnetic one. The thing out there is one field.",
      "So you need no new laws for each person. Take the charges as this person finds them, resting or moving. Resting charges make E, moving ones make E and B. Then let the fields push, E on every charge, B only on those that move.",
      "What happens must be the same for all. If a lamp lights, a meter turns, or two beams drift apart, everyone sees it. They may differ only in what they call electric and what they call magnetic. And no motion turns a field of resting charges into a purely magnetic one, for E² − B², in matching units, is the same for everyone.",
    ],
    see: {
      demo: { plot: "fieldmix" },
      guess: "For someone at rest E is 1 and B is 2, straight across your path. Can you run so that the electric field is gone for you? And can you find a speed at which the magnetic one is gone?",
      saw: "At half the speed of light E is zero, and B is 1.73. But B never becomes zero, however you run. Whichever field is larger for one person stays the larger one for all, and E² − B² is −3 at every speed.",
    },
    plan: [
      "Pick one person and stay with this person.",
      "Which charges are at rest for them, and which move? Resting ones make E, moving ones make E and B.",
      "Which charge is being pushed, and does it move for them? B pushes only what moves.",
      "Do the same for the other person.",
      "Compare what happens. That must agree, though the words do not.",
    ],
    say: {
      ask: "Is the force between two wires with currents magnetic or electric?",
      points: ["For someone at rest beside the wires they are neutral, so the force is magnetic", "For someone who runs along, the wires carry charge", "Then part of the force, or all of it, is electric", "The wires pull together for both"],
      model: "That depends on who describes it. If I stand beside the wires, they are neutral for me, and I call the pull magnetic. For somebody who runs along with the electrons, these electrons are at rest, so a magnetic field cannot pull them. But the other wire carries charge for this person, and its electric field pulls them. We both see the wires move together. How much we call electric and how much magnetic depends on how we move.",
    },
    step: "A magnet and a coil",
    before: { lesson: "magnetostatics", what: "the wire with a current, and the charge that runs along beside it" },
    make: fromCases({
      1: [
        (r) => {
          const what = r.pick(["a beam of electrons in a long empty tube", "a beam of protons in an accelerator", "a jet of charged dust in a paint shop", "a swarm of charged particles from the Sun"]);
          return {
            question: `You fly along beside ${what}, just as fast as the particles. Which fields do you find around them?`,
            right: ["Only an electric field, since the beam is at rest for you", "Charges at rest make no magnetic field."],
            wrong: [
              ["Only a magnetic field, for the beam is a current", "It is a current for someone who stands still. For you nothing moves, and the charges are still charges.", "my-view-for-all"],
              ["An electric and a magnetic field, for so it is with every beam", "So it is for someone who stands still. A current is charge that moves past you, and none does.", "my-view-for-all"],
            ],
            solution: ["Stay with one person: yourself, flying along.", "For you the particles are at rest. So there is charge, but no current.", "Charge makes an electric field. Without a current and without change there is no magnetic one."],
            sense: "Somebody on the ground finds both. Nobody has made a mistake.",
            because: "For you ρ has a value and j is zero. In the pair of charge and current the space part is gone, and that part is what a steady magnetic field comes from.",
          };
        },
        (r) => {
          const [thing, still, mover] = r.pick([["A charged balloon lies on a table", "an ant that sits beside it", "a fly that whizzes past"], ["A charged comb lies on a bench", "a boy who sits next to it", "a cyclist who rides by"], ["A charged metal ball stands in a hall", "a visitor who looks at it", "a child who runs past it"], ["A charged satellite drifts in space", "an astronaut who floats beside it", "a probe that shoots past"]] as const), [sits, passes] = [still, mover].map((x) => x.replace(/^an? /, "the "));
          return {
            question: `${thing}. Two are near it: ${still}, and ${mover}. For whom is there a magnetic field?`,
            right: [`Only for ${passes}`, "For this one the charge moves past, and a moving charge is a current."],
            wrong: [
              ["For neither of them, for charge at rest makes no magnetic field", `It is at rest for ${sits}, but not for ${passes}.`, "my-view-for-all"],
              ["For both, or else one would be wrong", "They may differ here. How much of the field is magnetic depends on how one moves.", "one-is-right"],
            ],
            solution: [`Take them one by one. For ${sits} the charge is at rest: only an electric field.`, `For ${passes} the charge moves, so there is a current as well.`, "A current makes a magnetic field. So this one finds both kinds."],
            sense: "At everyday speeds the magnetic part is tiny, but good instruments can find it.",
            because: "A row of charges and a current differ only in whether they pass you. Hang charges on a turning wheel, and a compass needle beside it does turn. That was tried long ago.",
          };
        },
        (r) => {
          const [way, other] = r.pick([["You push a magnet into a coil that lies still", "you leave the magnet where it is and push the coil over it, just as fast"], ["You push a coil over a magnet that lies still", "you leave the coil where it is and push the magnet into it, just as fast"]] as const), what = r.pick(["a lamp at the coil lights up for a moment", "a meter at the coil shows 3 mA for a moment"]);
          return {
            question: `${way}, and ${what}. Now ${other}. What happens?`,
            right: ["The same as before, for they meet just as fast", "Only the motion of the one relative to the other counts. Nothing in the coil can tell which of the two you call moving."],
            wrong: [
              ["Nothing, for now the wrong one of the two moves", "Then you could tell who is really moving. But all steady views are equally good, and the same laws hold in each.", "one-is-right"],
              ["The same current, but only half as strong", "Half of what would be missing? The motion past each other is the same, and the magnet and the coil are the same.", "one-is-right"],
            ],
            solution: ["Ask how fast the two move past each other. That is the same in both cases.", "Ride along with the coil in the second case. For you it is at rest and the magnet comes, so it is the first case again.", "The laws are the same for every steady observer, so the coil does the same."],
            sense: "Einstein began his paper of 1905 with this very thing.",
            because: "Do both at once: let each of them move halfway to meet the other. Somebody could call the one moving, or the other, or both, and the meter has only one reading for all of them.",
          };
        },
        (r) => {
          const what = r.pick(["You heat a copper pan until it glows", "You heat a steel nail in a flame", "You pull a cold piece of silver out of liquid air, and it warms up", "You heat the wire of a lamp to 2,500 °C"]);
          return {
            question: `${what}. Its electrons become faster, its heavy atoms hardly do. Does the piece get an electric charge by that?`,
            right: ["No, it stays neutral, since speed does not change charge", "As many electrons as before balance the atoms as before."],
            wrong: [
              ["Yes, it becomes negative, since fast charges count for more", "Then every stove would give you a shock. This has been looked for with great care and never found.", "charge-changes"],
              ["Yes, it becomes positive, since moving things shrink", "Lengths shrink. Charge is not a length, it is counted.", "charge-changes"],
            ],
            solution: ["Ask whether an electron carries another charge when it moves faster.", "If it did, the balance of plus and minus would tip when something is heated.", "Hot things are not charged by being hot. So the charge of a particle is the same at any speed."],
            sense: "Very hot metal does lose some electrons into the space around it. Then it is short of electrons that have left, which is quite another thing.",
            because: "A helium atom and a hydrogen molecule both have two protons and two electrons. In helium the electrons are much faster, and still both gases are neutral, to better than one part in a billion billion.",
          };
        },
      ],
      2: [
        (r) => {
          const who = r.pick(PEOPLE), what = r.pick(["a small ball with a positive charge", "a proton"]);
          return {
            question: `For ${who}, who stands beside it, a wire with a current is neutral, and ${what} flies along it, the way the current goes. ${who} says: the magnetic field pulls it to the wire. What does someone say who flies along with it?`,
            right: ["For me the wire is charged and pulls electrically", "For this person the charge is at rest, so a magnetic field cannot push it. But the wire is no longer neutral."],
            wrong: [
              ["For me there is no force, since the charge is at rest", "Then it would stay beside the wire for the one and hit it for the other. That cannot be.", "one-field-only"],
              [`${who} is right, the force is magnetic for me too`, "A magnetic field pushes only what moves. For this person the charge is at rest.", "my-view-for-all"],
            ],
            solution: ["Stay with the person who flies along. The charge is at rest for them, so B does nothing to it.", "But it is drawn to the wire, and both see that. So there must be an electric field.", "It comes from the wire. A piece of the current slips into the charge density: new ρ = (0 − v j)/√(1 − v²). That is minus, and it pulls plus."],
            sense: "One and the same pull, with two names.",
            because: "The voltage tells the same: for you there is only an A along the wire. For the one who flies along, new φ = −v A/√(1 − v²), and it differs from place to place. That is an electric field.",
          };
        },
        (r) => {
          const metal = r.pick(["gold", "mercury", "lead", "platinum"]), n = { gold: 79, mercury: 80, lead: 82, platinum: 78 }[metal];
          return {
            question: `In a ${metal} atom the innermost electrons fly around at more than half the speed of light, while the nucleus rests. The atom has ${n} electrons, and ${n} protons in its nucleus. Is it charged?`,
            right: ["No, charge is counted, and there are as many of the one as of the other", "A charge that moves is just as large as one that rests."],
            wrong: [
              ["Yes, a little negative, for the fast electrons have more charge", "Energy grows with speed. Charge does not, or no heavy atom would be neutral.", "charge-changes"],
              ["Yes, a little positive, for the electrons shrink and with them their charge", "A length gets shorter. A number that is counted does not.", "charge-changes"],
            ],
            solution: [`Count: ${n} times plus, ${n} times minus.`, "Speed changes lengths, times and energies. The charge of an electron is not among them.", "So the sum is zero, however fast the electrons are."],
            sense: "Atoms with slow electrons and atoms with fast ones are neutral to the same amazing precision.",
            because: `If charge changed with speed, ${metal} and hydrogen could not both be neutral. A block of ${metal} would push another block away with a huge force, and they lie side by side in peace.`,
          };
        },
        (r) => {
          const lights = r.pick(["The lamp at the coil lights up", "The meter at the coil shows a current", "A bell at the coil rings"]);
          return {
            question: `A train carries a strong magnet past a coil beside the track. ${lights}. A passenger says: a coil came past my magnet, and the magnetic field pushed the electrons in it. A man beside the track says: a magnetic field changed here, and that made an electric field in the coil. Whom do you believe?`,
            right: ["Both, for each uses the same laws in his own view", "For the passenger the coil moves, for the man the magnet does. Both get the same current."],
            wrong: [
              ["The man, for he and the coil are really at rest", "The track turns with the Earth and flies around the Sun. No view is the one at rest.", "one-is-right"],
              ["The passenger, for only the magnet makes the field", "Where the field comes from does not make his view better. In the coil the electrons are pushed for both.", "one-is-right"],
            ],
            solution: ["For the passenger the magnet rests, so B does not change. The coil moves, and v × B pushes its electrons.", "For the man the coil rests, so B cannot push its electrons. But B changes, and a changing B makes an E.", `Both find the same push on the electrons, up to the root that belongs to their clocks. ${lights} for both.`],
            sense: "Only a story that ended without a current would be wrong.",
            because: "Swap them: put the coil on the train and the magnet beside the track. Then the two men swap their explanations word for word, and nothing else changes.",
          };
        },
        {
          question: "Two electrons fly side by side, as in a beam. Someone beside the beam says: they push each other apart electrically, but as two currents side by side they also pull each other together a little. What does someone say who flies along with them?",
          right: ["There is only the electric push, and no pull", "For this person the two are at rest. At rest there is no current and no magnetic force."],
          wrong: [
            ["The same: an electric push and a magnetic pull", "The pull needs charges that move. For someone who flies along they are at rest.", "my-view-for-all"],
            ["There is only the magnetic pull, since the two are a current", "Two charges at rest are no current. And if they came together for one person, they would have to for the other as well.", "one-field-only"],
          ],
          solution: ["Stay with the one who flies along. The electrons are at rest.", "Charges at rest push each other apart, and that is all.", "Both see the two drift apart. For the one beside the beam it goes more slowly, and he says: the magnetic pull holds them back. The one who flies along says: no, my clock runs slow for you, and with it everything that happens here."],
          sense: "That is why fast beams spread so little. In an accelerator the push is nearly undone.",
          because: "The electrons must drift apart for everyone. In the view where they rest nothing but the push is left, so the pull can never win, for anybody.",
        },
        (r) => {
          const which = r.pick(["the poles of a loudspeaker magnet", "the poles of a large horseshoe magnet", "the coils of a scanner in a hospital"]);
          return {
            question: `Between ${which} there is a strong magnetic field and no electric one, for someone who stands beside it. A fast proton shoots through, across the lines. What does someone find who flies along with the proton?`,
            right: ["Both fields, and it is the electric one that pushes the proton", "For this person the proton is at rest. It is pushed all the same, and only E can do that."],
            wrong: [
              ["Only the magnetic field, and it pushes the proton sideways", "A magnetic field pushes only what moves. For this person the proton is at rest.", "my-view-for-all"],
              ["Only an electric field, for the magnetic one has turned into it", "The magnetic field stays, and even grows. An electric one comes in addition.", "one-field-only"],
            ],
            solution: ["The proton's path bends, and everybody sees that. So for the one who flies along something must push it.", "It is at rest for this person, so it cannot be B. There must be an electric field.", "The magnet itself flies past this person, and so its field comes as a mixture of both kinds."],
            sense: "In matching units the size of the new E is v B/√(1 − v²), and it is always smaller than the new B.",
            because: "E² − B² is the same for all. Beside the magnet it is 0 − B², less than zero. So it is less than zero for everyone, and no one can find B gone.",
          };
        },
      ],
      3: [
        (r) => {
          const what = r.pick(["a charged ball", "a long charged rod", "a charged cloud"]);
          return {
            question: `Around ${what} at rest there is only an electric field. Someone wants to run so fast that only a magnetic field is left. Can that work?`,
            right: ["No, for E² − B² is above zero for one person, and so it is for all", "The runner finds a magnetic field too, but the electric one is always the larger."],
            wrong: [
              ["Yes, close to the speed of light the electric field has turned into a magnetic one", "The one does not turn into the other. Both grow together, and their squares keep the same difference.", "one-field-only"],
              ["Yes, by running fast enough the other way", "The direction of the run only turns B around. It does not make E any smaller.", "lost-direction"],
            ],
            solution: ["At rest B is zero, so E² − B² is above zero.", "This number is the same for every steady observer, in matching units.", "If E were zero for someone, it would be below zero for this person. So nobody finds that."],
            sense: "It is the same with time and distance: two flashes at one place, one after the other, are never at the same moment for anybody.",
            because: "For the runner all of the charge is still there. By Gauss's law electric lines come out of every charge, whether it rests or moves. So they cannot be gone.",
          };
        },
        {
          question: "Two beams of electrons fly side by side at the same speed. Beside them the magnetic pull between them grows with the speed. Could it become stronger than the electric push, so that the beams run together?",
          right: ["No, for whoever flies along sees that the beams only drift apart", "In that view there is only the electric push. And whether they meet or not must be the same in every view."],
          wrong: [
            ["Yes, if they are fast enough, for two currents side by side attract each other", "They do. But the beams are charged as well, and charge pushes charge away. Near the speed of light the pull comes close to this push, but it never reaches it.", "one-field-only"],
            ["Yes for someone beside them, and no for someone who flies along", "Stories may differ. But whether two beams meet on a screen is something that happens, and everyone must agree on it.", "one-is-right"],
          ],
          solution: ["Look for the view in which it is easiest. Fly along with the beams.", "There all electrons are at rest, and only the electric push is there. The beams drift apart.", "Whether they drift apart or meet is something that happens. So it is the same for the one who stands beside them.", "In that view the push must always win, though less and less clearly the faster they go."],
          sense: "Worked out, the pull is v² times the push. At 0.6 it undoes 36% of it, and it reaches all of it only at the speed of light.",
          because: "Let the beams leave two marks on a screen. The distance between the marks lies across the motion, and that nobody finds changed. So it is larger than at the start for all.",
        },
        (r) => {
          const [v, q] = r.pick([[0.6, 0.8], [0.8, 0.6], [0.96, 0.28], [0.28, 0.96]] as const);
          return {
            question: `Beside a wire you see a charge drawn in by a force of 1 unit, for 1 second. Someone who flies along with it at ${v} of light speed finds a force of ${mid(1 / q)} units, for ${q} seconds. On what do the two of you agree?`,
            right: ["On the momentum toward the wire that the charge gains", `Force times time: 1 × 1 for you, and ${mid(1 / q)} × ${q} = 1 for the other one. Across the motion momentum does not mix.`],
            wrong: [
              ["On the force, for one of the two measured it wrongly", "Both have measured well. Force is momentum for each second, and their seconds differ.", "one-is-right"],
              ["On the time, for both watched it from the same beginning to the same end", "The moving clock runs slow. The same two events lie closer together on it.", "my-view-for-all"],
            ],
            solution: ["Momentum along the motion mixes with the energy. Momentum across it stays as it is.", "The pull points at the wire, across the motion. So the gain is the same for both.", `Check: 1 × 1 = 1 and ${mid(1 / q)} × ${q} = 1.`],
            sense: "So the two forces must differ. If they were equal, the gains would not be.",
            because: "Let the charge hit the wire. How deep a dent it makes sideways cannot depend on who tells the story, and the dent comes from its momentum toward the wire.",
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `A neutral wire with a current lies along x. ${who} does not run along it, but straight away from it. You find φ = 0 everywhere, and ${who} does too. Is there an electric field for ${who}?`,
            right: [`Yes, along the wire, as A changes in time for ${who}`, `Around ${who} A gets weaker and weaker. E has two sources: the slope of φ, and the change of A in time.`],
            wrong: [
              ["No, without a voltage there is no electric field", "That is true only as long as A does not change. Here it does.", "part-of-package"],
              ["Yes, toward the wire, as for someone who runs along it", "For that the voltage would have to differ from place to place. Here it is zero everywhere.", "all-directions-mix"],
            ],
            solution: ["Only the part of A along the motion mixes into φ. A lies along the wire, and the motion goes across it. So φ stays zero.", `But A is weaker farther out. ${who} comes to places with a smaller and smaller A, so for ${who} A changes in time.`, "E = −∇φ − ∂A/∂t. The first part is zero, the second is not, and it points along the wire."],
            sense: "You would say: a charge that moves away from the wire is pushed by v × B, and that points along the wire. It fits.",
            because: "Let a charge run away from the wire. You see it turned aside, along the wire. For someone who goes with it, it is at rest, so only an E along the wire can do that.",
          };
        },
        {
          question: "An airplane flies through the magnetic field of the Earth. On the ground they say: v × B pushes the electrons in the wings toward one tip, until a voltage of about a volt holds against it. The pilot joins the two wing tips with a wire and a voltmeter inside the airplane. What does it show?",
          right: ["Nothing, for the electrons in the wire are pushed just as much", "Wire and wings move together. Around the closed loop the pushes cancel."],
          wrong: [
            ["About a volt, just as the people on the ground have worked it out", "They worked out the push in the wings. For the pilot the wire of the meter flies through the same field, and the same push acts in it. Nothing is left over to drive a current around.", "my-view-for-all"],
            ["Nothing, for in an airplane there is no magnetic field", "The field of the Earth is there too. The pilot's compass finds it.", "one-field-only"],
          ],
          solution: ["Take the view of the pilot. The airplane is at rest, and the magnetic field of the Earth rushes past. So there is an electric field from tip to tip.", "It moves the electrons in the wings until their own field cancels it. In the wire of the meter just the same happens.", "Around the loop, over the wing and back through the wire, nothing is left over. The meter shows nothing."],
          sense: "If it did show something, the pilot could read off the speed over the ground from a closed box. No steady motion can be found in that way.",
          because: "Draw the loop of wing and wire. As the airplane flies on, just as many magnetic lines go through it as before. Without a change of the lines through a loop there is no voltage around it.",
        },
      ],
    }),
  },
  {
    id: "same-for-all", name: "Laws that are true for everyone", concept: true,
    spot: "A law, a product or a short formula with labels stands there, and you are asked whether everyone who moves steadily can agree on it, what it says, or what it is good for.",
    teach: [
      "Two cooks write down a cake. One writes: the bowl stands 30 cm left of the oven. The other one writes: twice as much flour as sugar. In another kitchen the first line is useless and the second is as good as before. A law of nature should be like the second line. It must not hang on where you stand, or on how you move.",
      "How do you see that at a glance? By the way it is put together. When someone moves past, the four parts of a package mix by one rule. If a whole package equals a whole package, both sides mix alike, and the equal sign stays true. If a full product equals a number, the number is the same for all. An equation between single parts has no such protection.",
      "The labels do the bookkeeping. A label that stands once, as in A_μ, means a package with four parts. A label that stands twice, as in ∇_μ j_μ, means a full product, one number: time times time, minus the three space products. On both sides of a law the same label must be left over.",
      "Maxwell's equations pass this test: □² A_μ = j_μ/ε₀. So whatever you try with magnets, coils and light in a closed cabin that moves steadily, it goes as it does at rest.",
    ],
    see: {
      demo: { plot: "addspeeds" },
      guess: "A ship flies at half the speed of light. Something runs forward on board at 0.6 of light speed, and we outside measure 0.846 for it. Now move the speed on board up to 1, so that it is a flash of light. What will we measure? And will it matter how fast the ship flies?",
      saw: "We measure 1, whatever the speed of the ship. No other speed has this. A wave at 0.6 on board is one at 0.846 for us, so the two of us write down different equations for it. A wave at the speed of light has the same equation for everyone, and this is why □² may stand in a law for all.",
    },
    plan: [
      "Look for labels that stand once: they must be the same on both sides.",
      "A label that stands twice is used up. It makes one number for everyone.",
      "Single parts, or time alone, or space alone: true for one observer only.",
      "To open the short form, put t, x, y and z in the place of the label, one after the other.",
    ],
    say: {
      ask: "What does □² A_μ = j_μ/ε₀ say that the four long equations do not say?",
      points: ["It says the same about the fields", "But it shows that both sides are packages", "So if it is true for one steady observer, it is true for all", "And so no electric experiment can show a steady speed"],
      model: "About the fields it says just the same as the long ones, and to calculate something I have to open it up again. But it shows one thing at a glance. On both sides stands a whole package, and packages change together when somebody moves past. So the law is true for every steady observer, if it is true for one. That is why nobody in a closed cabin can find out how fast it moves.",
    },
    step: "Labels that check your work",
    before: { lesson: "space-time", what: "the product time times time minus space times space, and why it is the same for all" },
    make: fromCases({
      1: [
        (r) => {
          const [good, goodWhy] = r.pick([["How many electrons a rod has", "It is counted, and nobody gets on or off."], ["E² − p² for a flying particle", "It is the product of a package with itself, and its value is m²."], ["t² − x² between two flashes", "It is the product of a package with itself."], ["ρ² − j² for a charged cloud", "It is the product of a package with itself, and its value is ρ₀²."], ["Whether a lamp ever lights up", "That is something that happens or does not, and it is so for everyone. Only when it happens may differ."]] as const);
          const bad = r.some([["The energy of a flying particle", "Energy is a time part. For someone who flies along it is only the mass."], ["The time between two flashes", "Time is a time part. It mixes with the distance between the flashes."], ["The length of a flying rod", "It is longest for someone who rides along with it."], ["The voltage at a point", "The voltage is a time part, and it mixes with the vector potential."], ["The charge on each meter of a wire", "Density is a time part, and it mixes with the current."]] as const, 2);
          return {
            question: `Several people fly past each other, each steadily, at different speeds. On which of these will all of them agree: ${[good, ...bad.map((b) => b[0])].toSorted().map((x) => x.charAt(0).toLowerCase() + x.slice(1)).map((x) => (/^e² /.test(x) ? x.replace("e²", "E²") : x)).join("; ")}?`,
            right: [good, goodWhy],
            wrong: bad.map(([text, why]) => [text, why, "part-of-package"]),
            solution: ["Ask of each one: is it a single part of a package, or a full product, or something that is counted?", `${bad[0][0]}: ${bad[0][1].charAt(0).toLowerCase()}${bad[0][1].slice(1)}`, `${good}: ${goodWhy.charAt(0).toLowerCase()}${goodWhy.slice(1)}`],
            sense: "Parts depend on who looks. Products and counts do not.",
            because: "Take someone who rides along with the thing. For this person the single parts have their simplest values, and those differ from what others find. Only what stays the same in this step can be common to all.",
          };
        },
        (r) => {
          const [cabin, speed] = r.pick([["A ship's cabin without windows glides over a perfectly smooth sea", "20 km/h"], ["A closed laboratory flies through empty space with its engines off", "half the speed of light"], ["A closed railroad car rolls without the slightest shaking", "300 km/h"], ["A space capsule with covered windows coasts between two planets", "30 km/s"]] as const);
          return {
            question: `${cabin}, straight ahead at a steady ${speed}. With which experiment inside can one find out how fast it goes?`,
            right: ["With none: in there all laws are the same as in a room at rest", "They are the same at every steady speed, so every experiment comes out as it does at rest."],
            wrong: [
              ["With light: the time from wall to wall and back must be longer along the motion", "Inside, light runs at c in every direction, for the laws of light are the same in there. This has been tried many times.", "one-is-right"],
              ["With a magnet and a coil: a current flows, because the coil moves", "The magnet moves along with the coil. Only the motion of the one relative to the other could make a current.", "one-is-right"],
            ],
            solution: ["What comes out of an experiment follows from the laws.", "The laws of electricity and light are the same for all steady observers. They can be written with whole packages.", "So nothing in the result can depend on the steady speed, and nothing can show it."],
            sense: "Speeding up, braking and turning are different. Those one does feel.",
            because: "Imagine that one experiment showed the speed. Then there would be one very special cabin in the world, in which it shows zero. Nobody has ever found it.",
          };
        },
        (r) => {
          const [form, one, name] = r.pick([["∇_μ j_μ", true, "the slopes times the pair of charge and current"], ["A_μ", false, "voltage and vector potential"], ["p_μ p_μ", true, "energy and momentum, multiplied by themselves"], ["□² A_μ", false, "the wave operation on voltage and vector potential"], ["∇_μ A_μ", true, "the slopes times voltage and vector potential"], ["j_μ", false, "charge and current"], ["a_μ b_μ", true, "two packages multiplied"]] as const);
          const single = "One number, which stays when someone moves past", four = "Four numbers, which mix when someone moves past", sixteen = "Sixteen numbers, one for each pair of labels";
          return {
            question: `In the short notation you find ${form}, ${name}. What stands there?`,
            right: one ? [single, "The label stands twice, so it means the full product: time times time, minus the three space products."] : [four, "The label stands only once. In its place come t, x, y and z, one after the other."],
            wrong: one ? [
              [four, "So it would be if the label stood only once. Here it stands twice and is used up.", "part-of-package"],
              [sixteen, "Not each with each. Only t with t, x with x, y with y and z with z, and then all are put together.", "part-of-package"],
            ] : [
              [single, "For that the label would have to stand twice. Here it is left over.", "part-of-package"],
              ["Only the time part, for the others are zero", "The label stands in turn for all four parts. None of them is left out.", "part-of-package"],
            ],
            solution: ["Count how often the label μ stands there.", one ? "Twice: that means time times time, minus x times x, minus y times y, minus z times z." : "Once: that means a package, with one number each for t, x, y and z.", one ? "One number is left, and it is the same for every steady observer." : "Someone who moves past finds four other numbers, mixed by the rule."],
            sense: one ? "Such a product may stand alone in a law and be equal to a plain number." : "In a law such a package must be equal to another package.",
            because: one ? "Put in a case: for a particle at rest the pair is m and 0, so p_μ p_μ is m². That is one number." : "A label that is left over still asks: which part do you mean? As long as it asks, there are four answers.",
          };
        },
      ],
      2: [
        (r) => {
          const [right, why, w1, y1, w2, y2, talk] = r.pick([
            ["a_μ = 3 b_μ", "On both sides stands a whole package, and both mix by the same rule.", "a_t = 3 b_t, and for the space parts something else", "The time parts alone do not keep this. For someone who moves past, the space parts mix in.", "a_μ = 3", "The four parts would all have to be 3 for everyone. But they mix and change.", "how two packages a and b belong together"],
            ["∇_μ b_μ = 0", "The label is used up. It is one number, and a zero is a zero for all.", "∂b_t/∂t = 0", "That is only one piece of the product. For someone who moves past, slopes along x come in.", "∇_μ b_μ = b_μ", "On the left the label is used up, and on the right it is left over. One number cannot equal four.", "how something with the package b is conserved"],
            ["□² f = 0", "The wave operation is the same for all, and so is the plain number f.", "∂²f/∂t² = 0", "That is only the time piece of the operation. It mixes with the space pieces.", "∇²f = 0", "These are only the space pieces of the operation. For someone who moves past, the time piece comes in.", "how a plain number f spreads in empty space"],
            ["p_μ p_μ = m²", "A full product stands on the left, and a number for all on the right.", "p_t = m", "That is right only for someone who flies along with the particle.", "p_μ = m", "Four numbers cannot all equal the mass. At rest the three space parts are zero.", "how energy and momentum depend on the mass"],
            ["□² B_μ = 5 b_μ", "On both sides a package is left over, and the operation is the same for all.", "∇²B_t = 5 b_t", "Two pieces are missing: the slopes in time and the other three parts of the package.", "□² B_μ = 5 b_μ b_μ", "On the left a label is left over, on the right it is used up. The sides do not fit.", "how a package b makes a field B"],
          ] as const);
          return {
            question: `Three people propose a law for ${talk}. All numbers are in matching units. Which one can hold for every steady observer?`,
            right: [right, why], wrong: [[w1, y1, "part-of-package"], [w2, y2, "part-of-package"]],
            solution: ["Go through the labels. What stands twice is used up, what stands once is left over.", "The same must be left over on both sides: a whole package, or nothing.", `Only ${right} fits. ${why}`],
            sense: "The test does not say that the law is true. That only an experiment can do. It says that the law has a chance.",
            because: "Try the other two with someone who moves past. Mix the parts by the rule, and the equation no longer holds for this person, though the same law should be good for all.",
          };
        },
        (r) => {
          const [mu, left, right] = r.pick([["t", "φ", "ρ"], ["x", "A_x", "j_x"], ["y", "A_y", "j_y"], ["z", "A_z", "j_z"]] as const);
          return {
            question: `Open the short line □² A_μ = j_μ/ε₀ for μ = ${mu}. What does it say? The speed of light is 1.`,
            right: [`∂²${left}/∂t² − ∇²${left} = ${right}/ε₀`, `A_${mu} is ${mu === "t" ? "the voltage φ" : `the part of A along ${mu}`}, and □² is the time piece minus the three space pieces.`],
            wrong: [
              [`∂²${left}/∂t² + ∇²${left} = ${right}/ε₀`, "The wave operation is a product of the four-gradient with itself, and in this product the space part is taken away.", "plus-for-minus"],
              [mu === "t" ? "∂²φ/∂t² = ρ/ε₀" : `−∂²A_${mu}/∂${mu}² = j_${mu}/ε₀`, `The label μ chooses the part of A and of j. The operation □² has no label left, and all four of its pieces stay.`, "part-of-package"],
            ],
            solution: [`Put ${mu} in the place of μ, on both sides: A_${mu} ${mu === "t" ? "is φ" : "stays as it is"}, and j_${mu} ${mu === "t" ? "is ρ" : "too"}.`, "□² is short for ∇_μ ∇_μ: the time piece ∂²/∂t², minus the three space pieces, together ∇².", `So ∂²${left}/∂t² − ∇²${left} = ${right}/ε₀.`],
            sense: `Where there is no ${mu === "t" ? "charge" : "current"}, the right side is zero, and it is a wave at speed 1, the speed of light.`,
            because: mu === "t" ? "Let nothing change in time. Then −∇²φ = ρ/ε₀ is left, and that is the old law for charges at rest." : `Let nothing change in time. Then −∇²A_${mu} = j_${mu}/ε₀ is left, the old law for steady currents.`,
          };
        },
        (r) => {
          const [thing, medium, resting] = r.pick([["Sound in air", "the air", "in the air"], ["The sound of a whale under water", "the water", "in the water"], ["A knock that runs along a steel rail", "the rail", "beside the rail"], ["A small hump on a stretched rope", "the rope", "beside the rope"]] as const), short = `${thing.charAt(0).toLowerCase()}${thing.slice(1)}`;
          return {
            question: `${thing} obeys a wave equation too, ∂²f/∂t² = v² ∇²f, with a speed v of its own. The equation of light in empty space has the same form, with c in the place of v. Does the equation of ${short} hold for every steady observer, as that of light does?`,
            right: [`No, only for someone at rest ${resting}`, `The waves run at v past ${medium}. For someone who moves along with some of them, they run faster one way than the other.`],
            wrong: [
              ["Yes, for any wave equation is the same for all", "Only with c in it, for that speed alone is the same for everyone.", "my-view-for-all"],
              ["Yes, for the two equations look the same", "The form alone does not decide it. In the package with the slopes stands c, and here another speed is in its place.", "short-is-deep"],
            ],
            solution: ["The product of the four-gradient with itself has the speed of light in it. It is the same for everyone.", "With another speed in its place it is no longer this product.", `There is something special here: ${medium}. Whoever moves past it finds other speeds forward and backward.`],
            sense: "Run after such a wave fast enough, and you catch up with it. You cannot do that with light.",
            because: `With such waves one can find out how fast one moves past ${medium}. With light nobody has ever managed that, for there is nothing in empty space to move through.`,
          };
        },
        (r) => {
          const who = r.pick(PEOPLE);
          return {
            question: `${who} has checked with great care that charge is conserved in the laboratory: ∂ρ/∂t + ∇ · j = 0. Someone flies past at 0.9 of light speed. Is charge conserved for this person too?`,
            right: ["Yes, for this sum is zero for everyone if it is for one", "It is a full product of two packages, and that is the same for all. New slopes, new ρ, new j, and yet the same sum: zero."],
            wrong: [
              ["That has to be checked anew, for ρ and j are different ones", "They are different, and so are the slopes. But the product of two packages comes out the same.", "part-of-package"],
              ["No, for the density grows with the speed, and so charge comes into being", "The density grows because lengths shrink. The number of charges stays.", "charge-changes"],
            ],
            solution: ["∂ρ/∂t + ∇ · j is the product of the four-gradient with the pair of ρ and j. The two minus signs have made a plus.", "Such a product is the same number for every steady observer.", "It is zero in the laboratory, so it is zero for everyone."],
            sense: "One careful experiment in one laboratory is enough for all of them.",
            because: "Count instead: put a thought box around the charges. How many go in and how many come out is counted, and counting does not depend on motion.",
          };
        },
      ],
      3: [
        {
          question: "Someone would like to do without the magnetic field and proposes: every charge is pushed only by F = q E, for everyone. With E they mean what each person finds, by the usual laws. What is wrong with it?",
          right: ["It cannot be true for everyone, for E mixes with B", "E alone is not a whole package. When somebody moves past, a piece of it goes over into B, and this person finds part of the push as a magnetic one."],
          wrong: [
            ["Nothing. The magnetic field is only a way of speaking", "It is as real as E. Beside a neutral wire a moving charge is pushed, and there E is zero for you.", "one-field-only"],
            ["It is wrong because it is too short for a law of nature", "Short or long does not decide it. What counts is whether it holds for everyone who moves steadily.", "short-is-deep"],
          ],
          solution: ["Take a neutral wire with a current and a charge that flies along it. For you E = 0, and yet the charge is drawn in.", "So the law fails for you, though it is right for someone who flies along with the charge.", "A law that is true for one and false for another cannot be the whole law. It needs the second piece, q v × B."],
          sense: "If you know only the electric force and insist that all steady observers are equal, you are led to magnetism.",
          because: "Look at the labels. A force belongs to a package with four parts. E has three numbers and no time part, and it mixes with three others, those of B. So it can never fit on the right side by itself.",
        },
        {
          question: "For a lamp cord somebody uses the condition ∇ · A = 0 instead of ∂φ/∂t + ∇ · A = 0, and still gets the right E and B. Is that allowed, and what is lost?",
          right: ["It is allowed, but the condition does not hold for everyone", "Many different A give the same fields. But ∇ · A is only a piece of a product. The full product keeps its form for all, a piece does not."],
          wrong: [
            ["It is not allowed, for only one A is the right one", "E and B are what pushes the charges. Many pairs of φ and A give the same E and B.", "one-is-right"],
            ["It is allowed, and nothing is lost, since a zero is a zero for all", "That is true for a full product. Here a piece is missing, and for someone who moves past, slopes in time come in.", "part-of-package"],
          ],
          solution: ["φ and A are a means to find E and B. We may choose among many that give the same fields.", "∂φ/∂t + ∇ · A is the four-gradient times the four-potential, a full product. If it is zero for one, it is zero for all.", "∇ · A alone is only its space piece. Zero for one, it is not zero for someone who moves past.", "So this choice does its work, but everyone has to choose anew, and the equations lose their even form."],
          sense: "Many books do use it, where nobody moves past and the sums get easier.",
          because: "Try it on a charge at rest: φ depends only on the place and A is zero, so both conditions hold. For someone who flies past, A is not zero, and it differs from place to place along x. So ∇ · A is not zero for this person, but the full sum still comes out as zero.",
        },
        {
          question: "Of the four laws of electricity and magnetism only two seem to stand in □² A_μ = j_μ/ε₀. Where are ∇ · B = 0 and the law that a changing B makes E go around in circles?",
          right: ["They are built in, because B and E are made from A and φ", "A circling field never flows out of anywhere, and in E = −∇φ − ∂A/∂t only the part with A can circle."],
          wrong: [
            ["They were left out, for they follow from the other two", "They do not follow from the other two. They were used at the start, when we wrote the fields with the help of φ and A.", "short-is-deep"],
            ["They hold only for one observer, so they do not fit into the short form", "They hold for every steady observer, like the others.", "one-is-right"],
          ],
          solution: ["B = ∇ × A. A field that is a circling has no flow out of any point: ∇ · B = 0 by itself.", "E = −∇φ − ∂A/∂t. A slope does not circle, so only −∂A/∂t can. The circling of A is B.", "So the circling of E is −∂B/∂t, again by itself.", "Whoever writes the fields with φ and A has already put these two laws in."],
          sense: "It is like giving a rectangle by its length and width. That its angles are right need not be said any more.",
          because: "Count: E and B have six numbers at each point, φ and A only four. So the E and the B that are made from them cannot be just anything. They are tied to each other, and these ties are the two laws.",
        },
        (r) => {
          const [a, b] = r.some(PEOPLE, 2);
          return {
            question: `${a} writes Q for everything that is known about cooking, and says: cooking is one short law, do Q. ${b} says: that is no better or worse than □² A_μ = j_μ/ε₀, for both are only abbreviations. What is the difference?`,
            right: ["The packages in Maxwell's line were known from space and time", "They were not made for this law, and that it fits into them says something about nature. The same rule of mixing serves time and place, energy and momentum. Q serves nothing but itself."],
            wrong: [
              ["Maxwell's line is still shorter to write when it is opened up", "Opened up, it is as long as ever. Shortness is not what counts.", "short-is-deep"],
              ["There is none, for one must open up both of them to calculate", "One must, that is true. But before you open it, Maxwell's line already tells you that it holds for everyone who moves steadily.", "short-is-deep"],
            ],
            solution: ["Anything can be made short by giving it a name. So shortness alone is worth nothing.", "In Maxwell's line stand packages that were known already, from space and time themselves.", "That the law can be put together from them alone is not a matter of course. It shows that the law holds for every steady observer.", "Q shows nothing. A wrong recipe could be hidden in it just as well."],
            sense: "The test can fail, and that makes it worth something. The old law of motion F = m a did not pass and had to be changed.",
            because: "Change one sign or drop one term in Maxwell's equations, and they no longer fit into the packages. Change a recipe, and Q is still Q.",
          };
        },
        (r) => {
          const what = r.pick(["charge density ρ alone: ∂²φ/∂t² − ∇²φ = ρ/ε₀, and there is no vector potential", "charge density ρ alone. The current does nothing, and A is not needed"]);
          return {
            question: `Someone proposes a world in which fields come from the ${what}. The proposal should hold for every steady observer. What goes wrong?`,
            right: ["It cannot keep its form, for ρ mixes with j and φ with A", "φ and ρ are only time parts, and for someone who moves past they have mixed with the other parts. A law for the time parts alone holds for one observer at most."],
            wrong: [
              ["Nothing, for the wave operation is the same for everyone", "The operation is, but ρ and φ are not. They are single parts of packages.", "part-of-package"],
              ["It would be right for charges at rest, and all charges can be seen at rest", "Only if they all move alike. In a wire some rest and some move, and nobody sees all of them at rest.", "my-view-for-all"],
            ],
            solution: ["Look at the labels. φ is A_t and ρ is j_t, so the proposal is the law for μ = t alone.", "For someone who moves past, new ρ = (ρ − v j)/√(1 − v²), and φ mixes in the same way.", "This person needs j and A to write down the same law. So the other three equations must come along.", "Whoever begins with charges at rest and wants a law for everyone ends up with currents and A."],
            sense: "This is how magnetism follows from electricity and relativity.",
            because: "Test it on a neutral wire with a current. ρ is zero for you, so there would be no field at all. For a runner the wire is charged, so there would be one. A compass beside it cannot obey both.",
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
        { value: 0.6, why: "That is the ordinary speed, our distance divided by our time. For the four-velocity the time on the particle's own clock counts.", mistake: "wrong-clock", work: ["Space part = speed = 0.6"] },
        { value: 0.48, why: "You multiplied by the root. While its clock ticks one second, more than one of ours goes by, so it gets farther, not less far.", mistake: "upside-down", work: ["0.6 × 0.8 = 0.48"] },
        { value: 1.25, why: "That is the time part. The space part has the speed on top.", mistake: "stopped-early", work: ["1 / 0.8 = 1.25"] },
        { value: 0.949, why: "You took √(1 − 0.6). The speed has to be squared first.", mistake: "root-without-square", work: ["√0.4 = 0.632", "0.6 / 0.632 = 0.949"] },
      ],
      solution: ["Follow the particle while its own clock ticks one second.", "That clock runs slow, so for us 1 / 0.8 = 1.25 seconds go by.", "In this time it gets 0.6 × 1.25 = 0.75 light-seconds ahead.", "So the space part is 0.6 / 0.8 = 0.75."],
      sense: "Time part and space part: 1.25² − 0.75² = 1.5625 − 0.5625 = 1. It comes out as 1 for every speed.",
    },
    // Now you want two proton-antiproton pairs from one hit on a proton at rest.
    "1mdw0q4": {
      idea: "new-matter", level: 2,
      typed: [
        { value: 5, why: "You counted six masses and took off the one of the target. But the six must keep the momentum of the beam, and their motion costs energy too.", mistake: "only-new-mass", work: ["6 − 1 = 5"] },
        { value: 4, why: "You paid only for the four new particles. All six have to fly on together.", mistake: "only-new-mass", work: ["2 pairs = 4 masses"] },
        { value: 18, why: "The 2 is missing. The two protons bring m² each into the invariant: 2 + 2 E = 36.", mistake: "stopped-early", work: ["2 E = 36"] },
        { value: 16, why: "That is what the machine must give. The question asks for the total energy, with the proton's own mass.", mistake: "stopped-early", work: ["17 − 1 = 16"] },
        { value: 3, why: "That is enough for each of two beams that meet head on. Here one proton is at rest.", mistake: "upside-down", work: ["6 / 2 = 3"] },
      ],
      solution: ["At the least, the two old protons and two pairs come out: six masses.", "At the lowest energy they fly on together. For someone who flies along, their energy is 6 and their momentum 0. The invariant is 36.", "Before the hit the energy is E + 1 and the momentum p. (E + 1)² − p² = 2 + 2 E, for E² − p² = 1.", "2 + 2 E = 36, so E = 17."],
      sense: "One pair needs 7, two pairs need 17. The second pair is more expensive than the first, because more has to fly on.",
    },
    // A row of charges is at rest. You run past it. What do you find?
    "1rz5z9u": {
      idea: "both-views", level: 1, options: [{ mistake: "my-view-for-all", work: ["Charges at rest make only an electric field.", "So I find only that one too."] }, { mistake: "one-field-only", work: ["For me the row is a current,", "and a current makes a magnetic field."] }, null],
      solution: ["Stay with the runner. For the runner the row of charges moves past.", "The charges are still charges, so there is an electric field.", "Moving charges are a current, so there is a magnetic field too.", "For someone who sits beside the row there is only the electric one. Both are right."],
      sense: "When you walk, the magnetic part is far too small to notice. In fast beams it is nearly as strong as the electric one.",
    },
    // A 5 m rod carries 15 microcoulombs of charge. It flies past you lengthwise at 80% of light speed.
    "1ygh4p5": {
      idea: "charge-current", level: 1,
      typed: [
        { value: 3, why: "That is what someone finds who rides on the rod. For you it is shorter.", mistake: "my-view-for-all", work: ["15 / 5 = 3"] },
        { value: 1.8, why: "You made it less. But the same charge sits on a shorter rod, so there is more on each meter.", mistake: "upside-down", work: ["3 × 0.6 = 1.8"] },
        { value: 8.33, why: "You let the charge grow along with it. Charge is counted, and it stays 15.", mistake: "charge-changes", work: ["15 / 0.6 = 25", "25 / 3 = 8.33"] },
      ],
      solution: ["The rod is shorter for you: 5 × 0.6 = 3 m.", "The charge on it is counted, and you count the same 15 microcoulombs as everyone.", "On each meter there are 15 / 3 = 5 microcoulombs."],
      sense: "5 on 3 m, or 3 on 5 m: both make 15. You and the rider agree on the sum.",
    },
    // Does the charge of a particle depend on how fast it moves?
    "5umzt8": {
      idea: "charge-current", level: 1, options: [null, { mistake: "charge-changes", work: ["Energy grows with speed,", "so charge should grow too."] }, { mistake: "charge-changes", work: ["Lengths shrink with speed,", "so charge should shrink too."] }],
      solution: ["Think of something that is full of fast and slow charges: a piece of metal. Its electrons are fast, its nuclei nearly at rest.", "If charge depended on speed, the two could be in balance at one temperature only. Heated, the piece would be charged.", "Nobody has ever seen that, though it would be easy to see.", "So the charge is the same at every speed. Only how closely it is packed depends on who looks."],
      sense: "In heavy atoms some electrons fly at more than half the speed of light, and these atoms are as neutral as hydrogen.",
    },
    // Along a straight road the air gets steadily warmer toward the south. You drive south.
    "1effv9t": {
      idea: "slopes", level: 1, options: [{ mistake: "my-view-for-all", work: ["At each place the temperature stays as it is,", "so my thermometer stays as it is."] }, null, { mistake: "lost-direction", work: ["There is a slope along the road,", "and I go down the slope."] }],
      solution: ["At each house along the road the temperature stays the same all day.", "But you are at another house every minute, and each one farther south is a little warmer.", "So your thermometer rises. It rises by your speed times the slope along the road."],
      sense: "With 1 °C on every 100 km and 100 km/h it is 1 °C each hour. Drive back north, and it falls just as fast.",
    },
    // Near some charges at rest the voltage is 100 units, and there is no vector potential.
    td0azz: {
      idea: "four-potential", level: 2,
      typed: [
        { value: 60, why: "You mixed correctly but did not divide by the root 0.8.", mistake: "forgot-root", work: ["0.6 × 100 = 60"] },
        { value: 125, why: "That is the new voltage. The vector potential has the speed on top as well.", mistake: "stopped-early", work: ["100 / 0.8 = 125"] },
        { value: 48, why: "You multiplied by the root. The new part must be divided by it.", mistake: "upside-down", work: ["0.6 × 100 × 0.8 = 48"] },
        { value: 100, why: "That is the voltage you find at rest. How much of it shows up as A depends on the speed.", mistake: "my-view-for-all" },
      ],
      solution: ["φ is the time part and A the space part of one package. So use the rule for x: new x = (x − v t)/√(1 − v²).", "Put φ in the place of t and A in the place of x: new A = (0 − 0.6 × 100)/0.8.", "That is −60 / 0.8 = −75. The size is 75 units.", "The minus says that it points backward, the way in which the charges move past you."],
      sense: "The new voltage is 125, and 125² − 75² = 10,000 = 100². The product has stayed.",
    },
    // The same wire lies along x, and for you φ = 0. Now a runner goes straight away from the wire, along y.
    yswe5o: {
      idea: "four-potential", level: 3, options: [{ mistake: "all-directions-mix", work: ["The runner has a speed v,", "so new φ = −v A/√(1 − v²)."] }, null, { mistake: "part-of-package", work: ["φ alone is zero, and A alone points another way.", "So neither of them tells me anything about the runner."] }],
      solution: ["The rule mixes φ with the part of A along the motion, and only with that one.", "Here A points along the wire, along x. The runner goes along y. The part of A along y is zero.", "So new φ = (0 − v × 0)/√(1 − v²) = 0.", "There is an electric field all the same. The runner gets to places with a smaller A, so A changes in time, and E contains −∂A/∂t."],
      sense: "You would say that v × B pushes a charge that runs along with this person. It points along the wire, and so does this E.",
    },
    // Three people each propose a new law. Which one could be true for every steady observer?
    yvx6b0: {
      idea: "same-for-all", level: 2, options: [{ mistake: "part-of-package", work: ["5 is 5 for everyone,", "so all four parts may be 5."] }, null, { mistake: "part-of-package", work: ["The time parts belong to the packages,", "so their product should be the same for all."] }],
      solution: ["Look at the labels. In a_μ b_μ the label stands twice, so it is the full product: time times time, minus the three space products.", "This number is the same for every steady observer. So it may be equal to 5 for all of them.", "In a_μ = 5 the label is left over on one side only. The four parts mix when someone moves past, and they do not stay at 5.", "And a_t b_t is only one piece of the product. It changes too."],
      sense: "Try it: a = b = (√5, 0) has a_t b_t = 5 for one person. For someone who flies past at 0.6 it is 5 / 0.64 = 7.8, while the full product is still 5.",
    },
    // A magnet passes a coil, and a current flows in the coil. You ride on the magnet, a friend sits on the coil.
    "1hw9lvj": {
      idea: "both-views", level: 2, options: [null, { mistake: "one-is-right", work: ["The current flows in the coil,", "so whoever sits there must know better."] }, { mistake: "one-is-right", work: ["The field belongs to the magnet,", "so whoever rides on it sees what is real."] }],
      solution: ["For you the magnet is at rest, so its field does not change. The coil comes by, and v × B pushes the electrons in it.", "For your friend the coil is at rest, so a magnetic field cannot push its electrons. But B changes, and that makes an electric field, which does.", "Both of you use the same laws and find the same current.", "So neither has a better right to be believed. Only the motion of the one relative to the other counts."],
      sense: "A generator works like this. In some the coil turns, in others the magnet does, and the lamp at home does not know which.",
    },
    // What is the best reason to like the short form of Maxwell's equations?
    "1623xsz": {
      idea: "same-for-all", level: 2, options: [{ mistake: "short-is-deep", work: ["The greatest laws are short,", "so a shorter one must be a greater one."] }, null, { mistake: "short-is-deep", work: ["One line instead of four,", "so there is less to calculate."] }],
      solution: ["Anything can be made short by giving it a name. That alone is worth nothing.", "In □² A_μ = j_μ/ε₀ stand packages that come from space and time themselves.", "On both sides stands a whole package. So if the law is true for one steady observer, it is true for all.", "To calculate something real you open the line up again, and then it is as long as before."],
      sense: "The same test is put to every new law that somebody proposes, long before there is an experiment.",
    },
  },
};
